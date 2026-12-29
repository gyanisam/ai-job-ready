import base64
import json
import mimetypes
import sys

from google import genai

SCHEMA = {
    "type": "object",
    "properties": {
        "shop": {"type": "string"},
        "items": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "amount": {"type": "number"},
                },
                "required": ["name", "amount"],
            },
        },
        "total": {"type": "number"},
        "unclear": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["shop", "items", "total", "unclear"],
}


def read_bill(path):
    with open(path, "rb") as file:
        photo = base64.b64encode(file.read()).decode()
    reply = genai.Client().interactions.create(
        model="gemini-3.5-flash-lite",
        input=[
            {
                "type": "text",
                "text": "Read this bill. List every charge as an item, with tax and "
                "discounts too. Do not guess. Put anything you cannot read in 'unclear'.",
            },
            {
                "type": "image",
                "data": photo,
                "mime_type": mimetypes.guess_type(path)[0],
            },
        ],
        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": SCHEMA,
        },
    )
    return json.loads(reply.output_text)


def needs_person(bill):
    """The model reads. Code does the arithmetic."""
    added = sum(item["amount"] for item in bill["items"])
    return bool(bill["unclear"]) or abs(added - bill["total"]) > 1


if __name__ == "__main__":
    bill = read_bill(sys.argv[1])
    print(json.dumps(bill, indent=2, ensure_ascii=False))
    print("Send to a person" if needs_person(bill) else "The total adds up")

import json

from google import genai

SCHEMA = {
    "type": "object",
    "properties": {
        "topic": {"type": "string", "enum": ["refund", "delivery", "other"]},
        "urgent": {"type": "boolean"},
    },
    "required": ["topic", "urgent"],
}

client = genai.Client()
reply = client.interactions.create(
    model="gemini-3.5-flash-lite",
    input="Sort this message: My parcel is 10 days late and I leave tomorrow!",
    response_format={
        "type": "text",
        "mime_type": "application/json",
        "schema": SCHEMA,
    },
)
ticket = json.loads(reply.output_text)
print(ticket["topic"], ticket["urgent"])

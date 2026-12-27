from google import genai

MODEL = "gemini-3.5-flash-lite"
ORDERS = {"A101": "Out for delivery", "A102": "Delivered on Monday"}


def order_status(order_id):
    return ORDERS.get(order_id, "No order with that number")


TOOL = {
    "type": "function",
    "name": "order_status",
    "description": "Look up the delivery status of one order.",
    "parameters": {
        "type": "object",
        "properties": {"order_id": {"type": "string"}},
        "required": ["order_id"],
    },
}

client = genai.Client()
turn = client.interactions.create(
    model=MODEL, tools=[TOOL], input="Where is my order A101?"
)

for _ in range(3):  # never let an agent loop forever
    calls = [step for step in turn.steps if step.type == "function_call"]
    if not calls:
        break
    results = [
        {
            "type": "function_result",
            "name": call.name,
            "call_id": call.id,
            "result": order_status(**call.arguments),
        }
        for call in calls
    ]
    turn = client.interactions.create(
        model=MODEL, tools=[TOOL], previous_interaction_id=turn.id, input=results
    )

print(turn.output_text)

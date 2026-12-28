from google import genai

from shop import POLICIES

KEEP = 6  # messages to remember: three questions and three answers

# The part that never changes goes first, so that the provider can cache it.
RULES = "You are the support assistant for a small shop. Use only these policies.\n" + "\n".join(
    POLICIES.values()
)


def build_input(history, question):
    """Send the recent messages, not the whole life story."""
    recent = "\n".join(f"{who}: {text}" for who, text in history[-KEEP:])
    return f"Recent conversation:\n{recent or '(none)'}\n\nCustomer: {question}"


def reply(client, history, question):
    stream = client.interactions.create(
        model="gemini-3.5-flash-lite",
        system_instruction=RULES,
        input=build_input(history, question),
        stream=True,
    )
    answer = ""
    for event in stream:
        if event.event_type == "step.delta" and event.delta.type == "text":
            print(event.delta.text, end="", flush=True)
            answer += event.delta.text
        elif event.event_type == "interaction.completed":
            usage = event.interaction.usage
            print(f"\n[{usage.total_input_tokens} tokens in, {usage.total_cached_tokens or 0} cached]")
    history += [("Customer", question), ("Shop", answer)]


if __name__ == "__main__":
    client = genai.Client()
    history = []
    while question := input("\nYou (Enter to stop): "):
        reply(client, history, question)

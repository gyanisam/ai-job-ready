import anthropic

from shop import POLICIES

RULES = """You are the support assistant for a small shop.
Customers read your reply on a phone, so use at most two short sentences.
Answer from the policies. If they do not cover the question, say that
a person will call back, because a wrong promise costs the shop money."""

# Long material first, the question last. Tags keep the two apart.
PROMPT = """<policies>
{policies}
</policies>

<examples>
<example>
Customer: Do you repair phones?
Reply: Our policies do not cover repairs. A person will call you back.
</example>
</examples>

<question>
{question}
</question>

Find the policy that fits, then reply to the customer."""

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from your environment


def ask(question):
    policies = "\n".join(f"{name}: {text}" for name, text in POLICIES.items())
    reply = client.messages.create(
        model="claude-haiku-5-5",  # small and cheap, enough for this job
        max_tokens=4000,  # Claude's thinking counts towards this too
        system=RULES,
        messages=[{"role": "user", "content": PROMPT.format(policies=policies, question=question)}],
    )
    if reply.stop_reason != "end_turn":
        return f"No complete answer ({reply.stop_reason}). Pass this one to a person."
    return "".join(block.text for block in reply.content if block.type == "text")


print(ask("The cup arrived broken. What now?"))
print(ask("Can you gift-wrap it?"))

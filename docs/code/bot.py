from google import genai

from shop import MIN_SCORE, POLICIES, find_policy

RULES = """You are the support assistant for a small shop.
Answer only from the policy text you are given.
If the answer is not in that text, reply exactly: I don't know.
Use at most two sentences."""


def answer(question):
    name, score = find_policy(question)
    if score < MIN_SCORE:
        return "I don't know. Let me connect you to a person."

    client = genai.Client()
    reply = client.interactions.create(
        model="gemini-3.5-flash-lite",
        system_instruction=RULES,
        input=f"Policy text:\n{POLICIES[name]}\n\nCustomer question:\n{question}",
    )
    return reply.output_text


if __name__ == "__main__":
    print(answer(input("Ask the shop: ")))

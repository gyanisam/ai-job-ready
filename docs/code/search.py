from google import genai
from google.genai import types

from shop import POLICIES

MODEL = "gemini-embedding-2"
client = genai.Client()


def embed(texts):
    """Turn each text into a list of numbers. Wrap each one, or you get one shared list."""
    parts = [types.Content(parts=[types.Part(text=text)]) for text in texts]
    reply = client.models.embed_content(model=MODEL, contents=parts)
    return [item.values for item in reply.embeddings]


NAMES = list(POLICIES)
VECTORS = embed(f"title: {name} | text: {POLICIES[name]}" for name in NAMES)


def find_by_meaning(question):
    """Return (name, score). A higher score means a closer meaning."""
    [asked] = embed([f"task: search result | query: {question}"])
    scores = [sum(a * b for a, b in zip(asked, vector)) for vector in VECTORS]
    best = max(range(len(NAMES)), key=scores.__getitem__)
    return NAMES[best], scores[best]


if __name__ == "__main__":
    for question in ["Can I get my money back?", "Is UPI ok?", "Do you sell laptops?"]:
        name, score = find_by_meaning(question)
        print(f"{score:.2f} {name:10} {question}")

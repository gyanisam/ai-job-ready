from google import genai

client = genai.Client()  # reads GEMINI_API_KEY from your environment

reply = client.interactions.create(
    model="gemini-3.5-flash-lite",
    input="Explain what a token is in one short sentence.",
)
print(reply.output_text)

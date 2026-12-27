title: Python and your first API call
lead: An app talks to a model through an API: you send text, you get text back. Your first call takes about ten lines.

@shift I open a chat window every time I need this. | If I do it every week, it becomes a small program that runs without me.

## The Python you need first

You do not need all of Python. Start with these:

- Variables, strings, lists and dictionaries.
- `if`, `for` and functions.
- Reading a file and reading an error message from the bottom up.
- Installing a package with `pip`.

If those are new, spend a week or two on them with the [official Python tutorial](https://docs.python.org/3/tutorial/) and then come back. The rest of this site will wait.

## Get set up

We use Google's Gemini API because several of its models had a free tier when we checked in December 2026. The ideas carry over to OpenAI, Anthropic and others.

1. Create a key in [Google AI Studio](https://aistudio.google.com/api-keys).
2. Install the library: `pip install -U google-genai`
3. Put the key in your environment. On Mac or Linux: `export GEMINI_API_KEY="your-key"`. In Windows PowerShell: `$env:GEMINI_API_KEY="your-key"`

Two warnings:

- **Never put the key in your code.** Anyone who sees it can spend your quota.
- **Never send private data on the free tier.** Google says it uses free-tier content to improve its products.

## Make the call

@code hello.py

Run it with `python hello.py`. If you see one sentence, you have built an AI app. A tiny, useless one, but everybody starts there.

## When it fails

- **An error about an API key:** the variable is not set in this terminal window. Set it again.
- **Error 429:** you hit the rate limit. Wait, then retry less often.
- **Model not found:** models get retired. Pick a current name from the [model and price list](https://ai.google.dev/pricing).

@try
Change the `input` to ask for the explanation in Hindi. Then run the same prompt three times and compare the answers. They may differ, and you know why from lesson {{how-llms-work}}.
@end

? Where should the API key live?
- In the code, with the comment "do not steal" | Thieves are famously respectful of comments.
* In an environment variable, outside the code | Correct. The code can be public. The key cannot.
- In the README, so teammates can find it | So can everyone else on the internet.

? You get error 429. What does it mean?
* Too many requests, so slow down and retry | Correct. Wait a little longer after each failure.
- The model is angry | It has no feelings. It has a quota.
- Your Python is broken, so reinstall everything | Put the laptop down. Read the message first.

? A customer list needs summarising. Can you send it on the free tier?
- Yes, it is only names and phone numbers | That sentence has started many legal careers.
- Yes, if you ask the model to forget it | It will politely agree, and that means nothing.
* No, free-tier content may be used to improve the product | Correct. Check the data terms before you send anything personal.

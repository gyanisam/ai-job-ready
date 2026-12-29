title: Context, memory and speed
lead: A model knows only what you put in front of it right now. Choosing what goes in, and what stays out, decides the quality, the bill and the waiting time.

@shift The window is huge, so I paste in everything. | I send the smallest set of facts that is enough for this answer.

## The model has no memory

A model forgets you after every call. When a chat seems to remember, the app has sent the old messages again. That is why long chats get slow and costly.

So everything competes for the same space:

- Your rules.
- The documents that you found.
- The conversation so far.
- The results from tools.

Choosing this mix is called **context engineering**. Bigger is not always better. Anthropic describes **context rot**: as the text grows, models recall details from it less reliably.

## Four habits that help

1. **Trim.** Send the last few messages, not the whole life story.
2. **Summarise.** When a chat gets long, replace the old part with a short summary. Keep names, numbers and decisions.
3. **Write notes outside.** Save facts such as the order number in your database, and fetch them when needed.
4. **Fetch late.** Give an agent a way to look things up, instead of pasting all of it at the start.

## Caching: do not pay full price twice

If many calls start with the same long text, a provider can reuse the work and charge less for that part. This is **prompt caching**. Two rules cover most of it:

- **Put what never changes first.** Rules and policies at the top, today's question at the end.
- **Do not put the time or the customer's name at the top.** One changed word there, and the match is lost.

It usually starts only above a minimum length. For recent Gemini Flash models that was 4,096 tokens when we checked, so our small bot is too short to benefit. Look at the cached tokens in the reply, and do not assume.

Saving whole answers is a different thing. "What are your hours?" can be answered from your own store, with no model at all. Never do that with answers that contain one person's details.

## Streaming: show it as it comes

**Streaming** prints the words as the model writes them. The full answer takes just as long, but nobody stares at an empty screen. There is one catch: you cannot check an answer that the customer has already read. If the check matters, wait for the full text.

@code chat.py

@try
Run `chat.py` and tell it your name. Then ask four more questions, and ask for your name again. It has forgotten, because `KEEP` is 6. Decide how you would fix that without sending every old message.
@end

## Sources

- [Anthropic: effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Google: caching in the Gemini API](https://ai.google.dev/gemini-api/docs/interactions/caching)

? How does a chatbot remember what you said five minutes ago?
- It thinks about you between messages | Sweet. It does not even know that you left.
* The app sends the earlier messages again | Correct. Memory is something that you build, and pay for.
- It is stored in the model's weights | Your lunch order has not changed a billion numbers.

? What goes at the start of the prompt, if you want caching to work?
* The rules and documents that stay the same | Correct. The same beginning can be reused.
- The exact time, down to the second | You have built a cache that expires faster than milk outside the fridge.
- A fresh joke for every customer | They will not laugh. Neither will finance.

? The window fits a million tokens. Should you fill it?
- Yes, I paid for it | You pay again on every call. That is the point.
- Yes, more is always clearer | Says the person who has never read their own terms and conditions.
* No, send what the answer needs | Correct. Extra text costs money and can bury the fact that matters.

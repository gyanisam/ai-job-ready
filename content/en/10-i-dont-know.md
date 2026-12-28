title: Teach it to say "I don't know"
lead: A bot that admits it does not know loses one answer. A bot that bluffs loses the customer.

@shift The bot must answer everything. | The bot answers what it can support, and hands over the rest with the facts attached.

## Why it bluffs

A model is built to continue text, so silence does not come naturally. If you do not give it a way out, it will find you an answer. Any answer.

## Three layers of "I don't know"

1. **Before the model.** If the search finds nothing good enough, do not call the model at all. This is cheap and dependable.
2. **In the prompt.** Tell it exactly what to say when the text does not contain the answer.
3. **After the model.** Show the source with the answer, so that people can check it, and offer a human when it fails.

## How strict should it be?

The first layer needs a number: how good must a match be before the bot may answer? Move the slider and watch what happens to six real-sounding questions.

@demo strict

At 1 and at 2 the bot gets four out of six. The score is equal, but the mistakes are not:

- At 1 it gives a delivery policy to someone asking about a weekend job. That is a **wrong answer**.
- At 2 it refuses someone who asked a fair question about UPI. That is a **missed answer**.

For refunds, medicine or money, a missed answer is usually the cheaper mistake. For film suggestions, it hardly matters. Deciding this is part of your job, and no model will decide it for you.

## The code

@code bot.py

@try
Pick a bot you have used, such as a bank's or a food app's. Ask it something it cannot know. Does it admit it, bluff, or send you in circles? Write one sentence on what it should have said.
@end

? The search finds nothing relevant. What should the bot do?
- Answer anyway, with confidence | Congratulations, you have built an uncle at a wedding.
* Say it doesn't know and offer a person | Correct. It is honest, and the customer still gets help.
- Send an apology of 300 words | Nobody has read past the first line since 2009.

? You made the bot stricter. What do you expect?
* Fewer wrong answers and more missed answers | Correct. It is a trade, not a free win.
- Fewer mistakes of every kind | If only. Something always pays for strictness.
- A bot that refuses nothing | That is the other end of the slider.

? Is writing "never hallucinate" in the prompt enough?
- Yes, it is an order | So is "no parking". Look outside.
- Yes, if you add three exclamation marks | The third one is where the magic lives, clearly.
* No, it needs checks in the code as well | Correct. Prompts ask. Code enforces.

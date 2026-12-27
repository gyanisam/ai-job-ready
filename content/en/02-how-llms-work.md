title: How an LLM works
lead: A large language model does one thing: it predicts the next piece of text. Once you understand that, its strange behaviour stops being strange.

@shift It answered confidently, so it must know. | It produced likely text. What did it have in front of it, and how do I check?

## Tokens

A model does not read words. It reads **tokens**, which are small chunks of text. A token can be a whole word, part of a word or a punctuation mark.

Tokens matter for three practical reasons:

- You pay per token, for what you send and for what you get back.
- Each model can only read a limited number at once. That limit is the **context window**.
- The same sentence often needs more tokens in Hindi than in English, so it can cost more.

## One token at a time

The model looks at the text so far and gives every possible next token a probability. One is picked and added to the text. Then the whole thing repeats.

**Temperature** controls how adventurous the pick is. Low temperature nearly always takes the favourite. High temperature gives the outsiders a chance.

Try it below. The probabilities are invented for teaching, but the arithmetic is real.

@demo next

## Why it makes things up

Look at that demo again. Nothing in it checked the shop's actual policy. "7" won because it sounds normal, not because it is true.

That is a **hallucination**: fluent text that is false. The model is not lying, because lying needs knowing the truth. It is completing a pattern.

- Models are good at things that appeared often in training, such as grammar, common facts and popular code.
- They are risky on private, recent or rare facts, such as your shop's refund rule.
- They sound equally confident in both cases. Confidence is style, not evidence.

@try
Ask any chatbot about something only your family or your town would know. Notice how it sounds when it has no idea. That tone is the reason the rest of this course exists.
@end

? What is a token?
- A crypto coin the model earns | Please close that Telegram group.
* A small chunk of text that the model reads and writes | Correct. It may be a word, part of a word or punctuation.
- Always exactly one word | Close, but long words are often split into several.

? Why did the demo say "7 days"?
- It looked up the shop's policy | There was no policy to look up. It guessed in a nice shirt.
- It was programmed to lie | Lying needs knowing the truth. It never had it.
* "7" was the most likely continuation | Correct. Likely and true are different things.

? You set the temperature very low. What have you fixed?
- Hallucinations | No. Now it repeats the same wrong answer every time. Consistency is not honesty.
* Mostly the variety of the answers | Correct. Low temperature makes answers steadier, not truer.
- The refund policy | The refund policy is unaware of your settings.

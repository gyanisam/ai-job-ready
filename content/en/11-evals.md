title: Evals: prove that it works
lead: "I tried it and it looked good" is not testing. Evals are how you find out whether your AI works, and whether today's change made it worse.

@shift Build it, show it, and fix what people complain about. | Write down what good looks like first. Then build until the score says so.

## What an eval is

An **eval** is a set of test questions, each with a known good result, that you run again after every change. It turns "I feel it is better" into "it went from 31 to 38 out of 50".

You need three things:

- **Cases.** Real questions, including the rude, the vague and the impossible.
- **A check.** A rule that decides pass or fail.
- **A habit.** Run it after every change, not once before the demo.

## Choose the cheapest check that works

- **Code check.** Did it pick the right policy? Is the JSON valid? This is fast, free and exact.
- **Human check.** A person reads and marks the answers. This is slow, but it sets the standard.
- **LLM as judge.** Another model marks the answers with your rules. It scales well, but compare it with human marks first, because a judge can also be wrong.

## Test the parts separately

For a RAG bot, ask two questions, not one:

1. Did the search find the right text?
2. Did the answer stick to that text?

If you only test the final answer, you will know that it is broken but not where.

## Our bot's report card

This file tests the search and the refusals. It needs no API key, so run it now. Keep it in the same folder as `shop.py`.

@code evals.py

It prints `4/6 passed`. That is supposed to happen. The two failures are "Is UPI ok?" and "Can I get my money back?", and each one tells you what to improve.

A test set that always scores 100% is usually too easy. Start with 20 to 50 cases, and add a new one each time a real user finds a problem.

@try
Get the score to 6/6 by changing `shop.py`, without touching the test cases. One hint: a customer's word for something and the shop's word for it can both be written in the policy. Then add two new cases that break it again.
@end

? You changed the prompt and the answers "feel better". What next?
- Ship it, vibes are data | Vibes are data the way horoscopes are forecasts.
* Run the same test set and compare the scores | Correct. Same questions, before and after.
- Ask the model if it has improved | It says yes. It always says yes.

? Which questions belong in the test set?
- Only the ones it already gets right | That is not a test. That is a birthday party.
- Only the ones from your demo | Your users have not seen the script.
* Real ones, including ones it should refuse | Correct. Refusing correctly is also a pass.

? You use a second model as the judge. What must you do first?
* Compare its marks with a human's on a sample | Correct. Trust the judge after checking the judge.
- Nothing, models do not make mistakes | Please reread lesson {{how-llms-work}}, slowly.
- Tell it to be nice | Generous marking is how we got here.

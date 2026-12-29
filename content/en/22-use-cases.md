title: From business problem to use case
lead: Nobody buys a LoRA. They buy fewer lost orders, faster answers or lower costs. This lesson shows you how to get from the problem to the right kind of AI, or to no AI at all.

@shift We have LoRA. Where can we use it? | Which repeated task costs us the most, and what exactly is failing in it?

## The six steps

1. **Find a task that repeats and hurts.** Multiply how often it happens by what each one costs. Listen for "every day", "we always have to" and "we are waiting for".
2. **Measure today.** Note the time, cost and error rate now. Without this, no result will mean anything.
3. **Name what is failing.** Is it facts, behaviour, cost, or a fixed rule? This step chooses the technique.
4. **Pick the smallest fix that could work.** Go down the list only when the step above fails your test.
5. **Decide who checks.** What does a mistake cost, and who catches it?
6. **Estimate the value, and set a stop rule.** Write down the result that would make you cancel the project.

## Step 3 chooses the technique

@demo route

The usual order is code, then prompt, then retrieval, and then LoRA. Each step costs more to build and to maintain. They also combine: a LoRA for the style, with retrieval for the facts.

## When a LoRA earns its place

These five patterns turn up again and again. Look for them in any business:

- **Same format, huge volume.** The output must look the same every time, thousands of times.
- **One narrow decision.** Sorting, tagging or routing by your own rules, which are easier to show than to explain.
- **A small model in place of a big one.** The big model already works, but it is too slow or too costly at your volume.
- **Data that may not leave.** You must run a small model on your own machines, and it needs help with this one job.
- **Many clients, one base.** Each client gets a small adapter, not a model of their own.

If none of these fits, you probably do not need one.

## Four worked examples

These are invented, to practise the method. Decide for yourself first, and then open the card.

@card A clinic's phone staff keep answering the same questions about timings, doctors and test preparation.
**Failing:** facts, and staff time. **Choice:** retrieval from the clinic's own approved pages, with no LoRA. **Check:** anything about symptoms goes straight to a person. **Measure:** calls resolved without staff, and wrong answers per 100.
@end

@card An online seller writes 3,000 product descriptions a month in Hindi, in one house style. Prompts get the style right only about 70% of the time.
**Failing:** behaviour, at high volume. **Choice:** a LoRA trained on approved descriptions, with the product facts put into each prompt. **Check:** code compares size, price and material with the product record, and a person samples 5%. **Measure:** editing minutes per description.
@end

@card A company sorts 500,000 support messages a month with a strong API model. Quality is fine, and the bill is not.
**Failing:** cost. **Choice:** a small model with a LoRA, trained on past messages whose labels people have checked. **Check:** run both side by side, and send low-confidence messages to the strong model. **Measure:** cost per 1,000 messages at the same accuracy, including the cost of the servers.
@end

@card An accounts team wants AI to calculate the tax on every invoice.
**Failing:** a fixed rule. **Choice:** ordinary code for the calculation. AI may help to read the scanned invoice. **Check:** totals must match, and mismatches go to a person. **Measure:** invoices corrected later. The best AI decision here is to use less AI.
@end

## Is it worth doing?

Put in honest numbers. Do not forget the time that people spend checking.

@demo value

Saved time becomes money only if somebody uses it for something else. Ask what the team will do with those hours. And if halving your estimate kills the project, it was never strong.

## The same method in code

This file takes a problem through the six steps and prints a decision. It covers the four examples above, and adds two that end in "no". Run it with `python use_case.py`, then replace one problem with yours.

@code use_case.py

The law office is the one to study. The AI works, and the project still loses money, because checking takes longer than doing the work.

## What every code file here is worth

A client never asks for `evals.py`. This is what you would be selling:

@uses

## Pitch it in five lines

`Problem: who suffers, how often, and what it costs today.`
`Change: how the work will run instead.`
`Why this technique: what is failing, and why the simpler fix is not enough.`
`Proof: the test, the score to beat, and who checks.`
`Value and stop rule: the saving we expect, and the result at which we stop.`

@try
Interview one person who runs a shop, clinic, office or class. Ask only this: "Which task do you repeat every week and dislike?" Take the answer through all six steps, and write the five-line pitch. If the right answer is "no AI", write that. It is a very strong interview story.
@end

? A manager says, "We need a LoRA." What do you ask first?
- "Which rank?" | You are choosing the curtains before you know whether there is a house.
* "Which task is failing, and how does it fail?" | Correct. The failure picks the technique, not the meeting.
- "Which GPU?" | The supplier will adore you.

? Replies have the right facts, but the format is wrong in 3 of 10, even with a good prompt. The volume is huge. What fits?
- Retrieval | The facts were already right. You are bandaging the healthy leg.
- A bigger office | For the people who fix the format by hand, presumably.
* A LoRA trained on correctly formatted replies | Correct. It is a behaviour problem at volume, and you tried the prompt first.

? The project saves 200 hours a month, but needs 220 hours of checking. What is it?
* A loss, until the checking gets cheaper | Correct. Count the checking, always.
- A success, it uses AI | It also uses electricity and patience.
- A rounding error | It is 20 hours a month. Somebody's evenings are in there.

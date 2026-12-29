title: Build proof
lead: One finished project that you can defend beats ten tutorials that you copied. Now you turn the shop bot into yours.

@shift I built a chatbot. | I changed how a piece of work gets done, and here are the numbers before and after.

## Choose a real problem

Start from the sheet that you filled in for lesson {{redesign}}. If you skipped it, go back. It is the difference between a project and a toy.

Pick one user with one annoying question that keeps coming back. Some ideas:

- A bot that answers questions about your college's exam rules.
- A helper that sorts a small shop's WhatsApp orders into a sheet.
- A Hindi and English assistant for one government scheme, with a source for every answer.

If a real person uses it even for a week, you will have better stories than most candidates.

## The build order

1. Collect 20 real questions, with correct answers. This is your eval set, so do it first.
2. Make the simplest version work from start to finish.
3. Run the evals and write down the score.
4. Fix the biggest cause of failure. Run them again.
5. Add refusals, limits and logs.
6. Put it online, and let five people try to break it. Lesson {{ship}} shows how.

Lesson {{capstone}} turns this order into a plan with seven gates.

## The README that gets read

A reviewer may give you one minute. Put these at the top:

- The problem, in one sentence.
- A link to try it, and a screenshot.
- How the work was done before and how it runs now, with the time or errors saved.
- A small table with the eval score before and after your main changes.
- Which steps you kept for people or plain code, and why.
- What it still gets wrong, and what you would do next.
- The cost per 100 questions.

Admitting a weakness is not a weakness here. It shows that you tested.

## Before you make it public

- Search the code and its history for API keys. If one ever got in, cancel it and make a new one.
- Remove private data from examples, logs and screenshots.
- Set a spending limit or a daily quota, because strangers will press the button.
- Say clearly if you used AI to write parts of the code, and make sure you can explain every line.

@try
Write the README first, today, with blanks for the numbers. If you cannot fill in the first sentence, the problem is not clear yet. Fix that before you write any code.
@end

? Which project impresses more?
- Ten copied chatbots with ten different logos | The interviewer has seen all ten. This morning.
* One small tool with users, test scores and known limits | Correct. It gives you something true to talk about.
- A plan for an app that will replace Google | Good luck. Start with the README.

? You find your API key in an old commit. What do you do?
- Delete the line and commit again | The history remembers. History always remembers.
- Hope | A strategy with a long record of failure.
* Cancel the key and create a new one | Correct. Treat a leaked key as already used.

? What should you build first?
* The test questions with correct answers | Correct. Otherwise, how will you know that it works?
- The logo | It is always the logo. Every time.
- The login page | For your zero users. Very secure.

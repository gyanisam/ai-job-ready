title: Prompt Claude well
lead: Lesson {{prompting}} gave you the brief. This one adds what Anthropic itself recommends for Claude, with prompts for you to repair.

@shift I tell Claude what to do, louder each time. | I tell Claude why, show it examples, and keep my material apart from my instructions.

## The colleague test

Anthropic suggests thinking of Claude as a brilliant new employee who knows nothing about your workplace. Show your prompt to a colleague who does not know the task. If they would be confused, Claude will be too.

## Eight habits that work

1. **Give the reason.** `Never use ellipses` is a rule. `This will be read aloud by a machine that cannot pronounce ellipses` lets Claude work out the other cases as well.
2. **Show 3 to 5 examples.** Keep them close to the real job, and include an odd case. Put each one inside `<example>` tags.
3. **Put tags around each part.** `<policies>`, `<question>` and similar tags stop your material from being read as instructions. No name is magic, so pick clear ones and use them the same way everywhere.
4. **Long material first, question last.** Anthropic saw up to 30% better answers this way in its tests, mostly with several long documents.
5. **Ask for quotes first.** With a long document, have Claude copy out the relevant lines, then answer from them.
6. **Say what to do, not only what to avoid.** `Write in flowing paragraphs` works better than `No bullet points`.
7. **Ask for the action.** `Can you suggest changes?` gets you suggestions. `Change this function` gets you changes.
8. **Give one line of role.** `You are the support assistant for a small shop` is enough. A page of praise is not needed.

## All of it in one file

@code claude.py

This uses the same shop as the rest of the course, so keep it beside `shop.py`. Run `pip install anthropic` first. The Claude API is paid, so set a small spending limit. You can also paste the prompt into the Claude app and learn the same thing.

## Old advice to drop

Many Claude tips online were written for older models. Current ones differ:

- **Shouting.** `CRITICAL: ALWAYS use the search tool` was a cure for lazy models. Newer ones can overdo it, so say when the tool helps.
- **Writing the first words of Claude's reply.** The API has refused this since the Claude 4.6 models. Use structured output instead.
- **Scripting every step of its thinking.** A general request to think carefully often beats your own ten-step plan. Depth is now a setting called **effort**.
- **Asking it to print its private reasoning.** Some models may decline. Ask for a short explanation of the answer instead.

Each Claude model also has its own page of advice, linked below. Read it when you change models, and run your evals again.

## Repair these prompts

Write your own version first. Then open the card.

@card `Summarise this contract. DO NOT MISS ANYTHING!!!`
**What is wrong:** no reader, no purpose, and shouting in place of detail.
`I run a small shop and must decide by Friday whether to sign this. First copy the lines about payment, ending the contract and penalties into <quotes> tags. Then explain each one in a plain sentence, and list what I should ask a lawyer.`
The contract itself goes above all this, inside `<contract>` tags.
@end

@card `Don't be formal. Don't be long. Don't use difficult words.`
**What is wrong:** three things to avoid and nothing to aim for.
`Write as you would speak to a neighbour, in two or three short sentences. Our customers read this on a phone between other jobs.`
@end

@card `Can you look at this product description?`
**What is wrong:** "look at" is not a task. You may get compliments.
`Rewrite this description for parents buying a first school bag. Keep the size and price exactly as they are. Return only the new description.`
@end

@card `Classify this message as refund, delivery or other.` It gets mixed messages wrong.
**What is wrong:** the difficult case is never shown.
Add examples, with the difficult one included: `<example>Message: It came late, so I want my money back. Label: refund. Reason: the customer is asking for money, and the delay only explains why.</example>` Then test it on messages that are not in your examples.
@end

@try
Take a real document of three pages or more. Ask Claude the same question twice: once with the question above the document, and once with the document in tags, the question below it and a request for quotes. Check both answers against the page. Write down which was right, not which sounded better.
@end

## Sources

- [Anthropic: prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Anthropic: advice for Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)

? You have a 40-page report and one question. How do you arrange the prompt?
- Question first, then the report, then "please" | Polite. The question is now 40 pages away.
* The report in tags, then the question at the end | Correct. Long material first, question last.
- Only the question, since Claude is clever | Clever, yes. Psychic, no.

? Which instruction will Claude apply best to cases you did not think of?
* "Keep it under 40 words, because it is shown on a watch" | Correct. The reason covers cases that the rule forgot.
- "KEEP IT SHORT!!!" | Now it is short and slightly frightened.
- "Be concise but detailed yet brief" | You have described a horoscope.

? A 2024 blog says to write the first words of Claude's reply for it. You use a current model. What now?
- Do it, blogs are forever | The API will answer with an error, which is also forever.
- Do it in capitals | An error, but louder.
* Use structured output or a clear format instruction | Correct. Old tricks expire. Check the official page.

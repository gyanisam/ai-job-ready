title: Prompts that hold up
lead: A good prompt is not a magic phrase. It is a clear brief, the kind you would give a smart colleague on their first day.

@shift I look for the perfect magic prompt. | I give a clear brief, test it on real cases, and save the version that wins.

## What to include

- **The task.** Say what you want done, in one sentence.
- **The context.** Give the facts the model cannot know.
- **The limits.** Say what to avoid, and what to do when unsure.
- **The format.** Say how the answer should look.
- **An example.** One good sample often beats three paragraphs of rules.

## Weak and strong

Weak: `Reply to this customer.`

Strong: `Reply to this customer in at most three sentences. Use only the policy below. If the policy does not cover it, say a person will call back. Do not promise a date.`

The strong one is not cleverer. It has simply stopped expecting the model to read minds.

## Rules and input are different things

Most APIs let you send **system instructions** apart from the user's message. Put your permanent rules there and the customer's words in the normal input. This keeps your code tidy, though it does not make the rules unbreakable. Lesson {{safety-cost}} shows why.

## Ask for data, not prose

When code reads the answer, ask for **structured output**. You supply a JSON schema, which is a description of the fields you expect, and the API returns data in that shape.

@code sort.py

The shape will be right. The content can still be wrong, so check it like any other input.

@try
Take a prompt you used this week. Add one limit and one output format, then run both versions on the same three inputs. Keep the better one because of the results, not because it is longer.
@end

? What usually improves a weak prompt the most?
- Writing "you are a genius with 200 IQ" | Flattery works on uncles. It does not supply missing facts.
* Adding the missing facts, limits and format | Correct. Most bad answers begin as bad briefs.
- WRITING IT IN CAPITALS | The model heard you. It still does not know your policy.

? Your code needs a topic and a yes or no from the model. What do you ask for?
- A friendly paragraph, and then you search it for the word "yes" | "Yes, I am not sure" is waiting for you in production.
- An answer in the style of a poem | Lovely. Now parse it.
* Structured output that follows a JSON schema | Correct. Your code gets named fields instead of prose.

? The JSON came back in perfect shape. Is the content right?
* Not necessarily | Correct. A schema checks the shape, not the truth.
- Yes, JSON cannot lie | A form can be filled in neatly and still be nonsense.
- Yes, if the brackets match | The brackets are not the ones who will be audited.

title: One brief, every model
lead: Employers use Claude, GPT, Gemini and open models, often side by side. A good brief travels between them. Only the packing changes.

@shift I collect magic prompts for each model. | I keep one brief and one test set, and adjust the packing for each model.

## What works everywhere

The official guides agree on these. Learn them once:

- A clear task, with the facts the model needs.
- Examples that show the output you want.
- Clearly separated sections, using tags or headings.
- No contradictions. Two rules that disagree will be obeyed at random.
- Measurable words. `At most 40 words` means something. `Not too long` does not.
- Structured output when code reads the answer.
- A test set, run again whenever the prompt or the model changes.

## Try the packing

Fill in the brief once. Then switch the model and watch what moves.

@demo prompt

## GPT, from OpenAI

- **Rules go in the developer message.** The usual order is identity, instructions, examples, then context near the end.
- **Say each thing once.** OpenAI reports better scores from leaner prompts. When you move to a new model, remove broad old rules one at a time and test after each.
- **Say what finished looks like.** Give the goal, the proof you expect, and when to stop and ask.
- **Use the settings.** Reasoning effort controls thinking, and verbosity controls the usual length. Start effort at `medium` and test one level lower.
- **Pin the version.** In a live product, name an exact model version, so that the behaviour does not change overnight.

## Gemini, from Google

- **Always include examples.** Google recommends a few in every prompt, all in the same format. Too many, and the model copies them too closely.
- **Key rules first, question last.** Put role, limits and format in the system instruction. Then give all the context, and end with the question, starting with `Based on the information above`.
- **Ask for detail if you want it.** Gemini 3 answers briefly by default.
- **Leave temperature alone.** Models from Gemini 3.6 ignore it, and Google says to keep the default on earlier Gemini 3 models.

## Open models: Llama, Qwen, Mistral, DeepSeek

You may run these yourself, so more of the work is yours.

- **Use the chat template.** Each model expects its own hidden markers around messages. With the wrong ones, quality falls sharply. In Transformers, `apply_chat_template` adds the right ones.
- **Read the model card for settings.** Qwen3, for example, lists different settings for thinking on and off. DeepSeek accepts a temperature in thinking mode, and then ignores it.
- **Do not feed old thinking back** unless the card says so. Qwen3 wants only the final answers in the history. DeepSeek needs the thinking returned when tools are in use.
- **Do the counting yourself.** Mistral advises giving the model a number, such as a word count, and not asking it to count. It also prefers ratings in words, such as low, medium and high.
- **Give small models one small job.** This one is our advice, not a vendor's: with an 8B model, split the task and add examples before you blame the model.

## Moving a prompt to another model

1. Run your eval set on the old model and save the score.
2. Move the brief without changes. Run it again.
3. Read the failures. Change one thing at a time, using the new model's guide.
4. Compare quality, speed and cost. Keep the winner, and note the date and the model version.

This is a real job task, because models are retired and prices change. Someone who can do it calmly is useful.

@try
Take the prompt you repaired in lesson {{claude}}. Run it on two different models with the same five inputs. Make a small table: right or wrong, length, and what you had to change. Put the table in your portfolio. "I moved it and measured it" is a better line than "I know prompting".
@end

## Sources

- [OpenAI: prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) and [using the latest GPT model](https://developers.openai.com/api/docs/guides/latest-model)
- [Google: prompt design strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)
- [Hugging Face: chat templates](https://huggingface.co/docs/transformers/chat_templating) and [the Qwen3 model card](https://huggingface.co/Qwen/Qwen3-8B)
- [Mistral: prompting](https://docs.mistral.ai/models/best-practices/prompt-engineering) and [DeepSeek: thinking mode](https://api-docs.deepseek.com/guides/thinking_mode/)

? Your prompt scores 27/30 on one model. The company switches to another. First step?
- Rewrite everything from scratch | You threw away 27 correct answers in one afternoon.
- Assume 27/30 again | Models are not siblings. Even siblings disagree.
* Run the same test set on the new model without changes | Correct. Measure first, then adjust.

? An open model gives you nonsense, though its demo page was fine. What do you check first?
* The chat template | Correct. Wrong markers make a good model look drunk.
- Its horoscope | Mercury is innocent. Your template is not.
- Whether to buy a bigger GPU | You would get the same nonsense, faster.

? Your prompt says "be brief" at the top and "explain in full detail" at the bottom. What happens?
- The model takes the average | It is not a committee. Although it may write like one.
* Unpredictable results until you remove one of them | Correct. Contradictions are bugs. Fix them like bugs.
- The longer sentence wins | A charming theory. It is not in any guide.

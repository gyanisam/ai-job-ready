title: Train your first LoRA
lead: The training code is thirty lines. The real work is the examples you feed it, and the test that shows whether it helped.

@shift Collect all our data and train on it. | Pick one habit, write clean examples of exactly that habit, and set aside a test before training.

## Pick one habit

Our shop wants every reply in the same style: two short lines in Hinglish, where the second line is always the next step. That is **behaviour**, not facts, so it suits a LoRA.

Try a prompt with three examples first, and score it. That score is the one to beat.

## Prepare the examples

Each line of the file is one example, with the input and the exact reply that you want:

@code train.jsonl

These 12 lines show the format. They are too few for a good result. For real work:

- Start with a few hundred clean examples. Quality and variety matter more than quantity.
- Cover the odd cases too: angry, vague, off-topic, thank you.
- Remove private data. A model can repeat what it was trained on.
- Set aside at least 50 examples that training **never** sees. That is your test.
- If another AI writes the examples, have a person check them, and check that its terms allow this use.

## Train

You need a GPU. Google Colab usually offers one for free, with limits. Upload the two files, and install the tools with `pip install -U trl peft transformers datasets`.

@code train_lora.py

What the settings mean:

- `r` is the rank. Start at 16, and change it only if the test tells you to.
- `lora_alpha` is the strength of the add-on. Setting it equal to `r` keeps things simple.
- `target_modules` says which layers get an add-on. Use `all-linear`, because tests by Thinking Machines found that covering only the attention layers does worse.
- `learning_rate` is the step size. LoRA usually wants about ten times the rate of full fine-tuning.
- `num_train_epochs` is the number of passes over the data. Too many, and it learns your examples by heart.

## Compare before and after

@code compare_lora.py

It asks the same question with the adapter off and then on. Read a few answers yourself, and then run your whole test set on three versions:

1. The base model with a good prompt.
2. The base model with your adapter.
3. A strong API model with a good prompt.

If version 2 does not clearly beat version 1, you have saved yourself a lot of maintenance. Delete it without tears.

## When it goes wrong

- **Great on training examples, poor on new ones.** It has learned them by heart, which is called **overfitting**. Use fewer passes or more varied examples.
- **The style is right but the facts are invented.** Expected. Add retrieval.
- **It became worse at everything else.** Lower the learning rate or the number of passes, and test ordinary questions too.
- **It runs out of memory.** Use a smaller batch, a smaller model or QLoRA.
- **Nothing changed.** Check that the adapter is really loaded, and that your examples are consistent.

@try
Write 20 examples of one habit that you know well, such as how your teacher marks answers or how your shop replies. Give 10 to a friend and ask what the rule is. If the friend cannot tell, a model cannot learn it either.
@end

## Sources

- [Thinking Machines: LoRA Without Regret](https://thinkingmachines.ai/blog/lora/)
- [Hugging Face TRL: LoRA settings](https://huggingface.co/docs/trl/main/en/lora_without_regret)

? What should you do before any training?
* Score a good prompt on a test set | Correct. Otherwise you will never know whether the training helped.
- Buy a GPU | You have solved the problem of having money.
- Name the model after yourself | The interview question will be "and is it better?". Your name is not an answer.

? The training score is superb, and new questions go badly. What happened?
- The model is lazy | It worked very hard, on the wrong thing.
* It learned the examples by heart | Correct. It is that student who fails when the numbers in the sum change.
- The customers are asking it wrong | Naturally. All of them.

? Your examples contradict each other. What will the model learn?
- The better half | It cannot tell which half that is. Neither could you, evidently.
- To ask you which one is right | Very mature. It will not.
* A confused mix of both | Correct. A LoRA copies your data, including your indecision.

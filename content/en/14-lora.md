title: LoRA, step by step
lead: LoRA lets you teach a big model a new habit by training a tiny add-on, and leaving the model itself untouched.

@shift Our AI does not sound like us. Let us train our own model. | Try a better prompt with examples first. If the habit still does not stick, train a small add-on and prove that it helped.

## The problem it solves

**Fine-tuning** means training a finished model a little more, on your own examples. Full fine-tuning changes every weight. That needs a lot of memory, and leaves you with another full-size copy for every task.

**LoRA** stands for low-rank adaptation. It **freezes** the original weights and trains a small set of new ones beside them.

## The trick

Think of a printed textbook. Full fine-tuning reprints the whole book. LoRA puts sticky notes on the pages. The book stays the same, and you can take the notes off.

In numbers, one layer of a model holds a big square table of weights, **W**.

1. Training wants to change W by some amount. Call the change **D**. It is as big as W.
2. LoRA bets that a useful change is simple, and can be built from two thin tables: **D = B × A**.
3. The width of those thin tables is the **rank**, written **r**. It is a small number, such as 8 or 16.
4. When the model runs, it uses `W + B × A × (alpha / r)`. **Alpha** is a volume knob for the add-on.

Move the rank and count what is left to train:

@demo lora

The original LoRA paper reported about 10,000 times fewer trained numbers than full fine-tuning on GPT-3.

## See it work, without a GPU

This file makes a tiny "model" from one table, and then trains only B and A. It needs only NumPy: `pip install numpy`.

@code lora_math.py

It prints this:

- Full training would change 4096 numbers, and the error starts at 2.290.
- **Rank 1** trains 128 numbers, and the error falls only to 0.734. Too thin for this change.
- **Rank 2** trains 256 numbers, and the error falls to 0.000.
- **Rank 4** trains 512 numbers and gains nothing more.

I built the wanted change with rank 2, so rank 2 is enough. With a real model you do not know that number. You try a few and let your evals choose.

B starts at zero, so at the first step the model behaves exactly as before.

## QLoRA

**QLoRA** does the same, but keeps the frozen model in 4 bits while the add-on trains. That saves a lot of memory. Its authors tuned a model with 65 billion weights on a single 48 GB GPU.

## Many habits, one model

The trained add-on is called an **adapter**. It is a small file, so you can:

- Keep one base model and load a different adapter for each customer or task.
- Remove the adapter, and get the original model back.
- **Merge** it into the weights, if you only ever need that one.

An adapter fits only the base model that it was trained on.

## What LoRA is good and bad at

- **Good:** a fixed style or format, a narrow job such as sorting messages, or getting a small model to do one thing that needed a big one.
- **Bad:** facts that change, such as prices and policies. Use retrieval, as in lesson {{retrieval}}.
- **Bad:** anything a clear prompt with three examples already does.

@try
Change the `2` in `lora_math.py` that sets the rank of the wanted change to `6`, in both places. Guess which ranks will now be enough, add them to the last loop, and run it.
@end

## Sources

- [LoRA, the original paper](https://arxiv.org/abs/2106.09685)
- [QLoRA paper](https://arxiv.org/abs/2305.14314)

? What does LoRA do to the original weights?
- Deletes the ones it does not like | That is not training. That is a grudge.
* Leaves them frozen, and trains small new ones beside them | Correct. The book stays. The notes change.
- Makes them all slightly better | That is full fine-tuning, along with its bill.

? What does a higher rank give you?
* More room for a complex change, and more numbers to train | Correct. Raise it when evals ask for it, not when your ego does.
- A better position in the company | Different rank. Nice try.
- A model that knows more facts about the world | It gets more room to change. It does not get an education.

? The shop's prices change every week. Should you train a LoRA on them?
- Yes, every week, for ever | You have invented a subscription to regret.
- Yes, but with a high rank | Now it is confidently out of date, at higher quality.
* No, look the prices up when they are needed | Correct. Changing facts belong in retrieval, not in weights.

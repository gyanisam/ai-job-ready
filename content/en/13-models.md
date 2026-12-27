title: Inside a model
lead: A model is a very large file of numbers, plus a recipe for using them. Knowing what the numbers are for lets you choose a model instead of following the crowd.

@shift Which model is the best? | Which is the smallest model that passes my tests, at a cost and risk I can accept?

## What is in the file

- **Weights**, also called parameters, are the numbers learned in training. "7B" means about 7 billion of them.
- The **architecture** is the recipe that says how the numbers are combined. Nearly all LLMs use one called the **transformer**.

Your text goes through it like this:

1. Each token becomes a list of numbers.
2. The list passes through many layers. In each one, **attention** lets a token look at the other tokens, so that "bank" is read differently near "river" and near "loan".
3. The second part of each layer, the **MLP**, processes each token further. Much of what the model has learned sits in these weights.
4. The last step turns the result into a probability for every possible next token.

## How a model is made

1. **Pretraining.** It predicts the next token over a huge amount of text. The result is a **base model**. It continues text, but does not follow instructions well.
2. **Instruction tuning.** It learns from good question and answer examples. Now it behaves like an assistant.
3. **Preference and reward training.** It is pushed towards answers that people or tests score higher. Many **reasoning models**, which work through steps before answering, get extra training here.

For an app, choose an instruct or chat version, not a base one.

## Will it fit on my computer?

Weights take space. Normally each one uses 16 bits. **Quantization** stores them with fewer bits, such as 8 or 4. The model gets smaller, and usually a little less accurate.

@demo memory

Running it needs more than this, because the conversation takes memory too. Leave spare room.

## Open or behind an API

- **API model:** nothing to install and often the strongest. You pay per token, and your data goes to the provider.
- **Open-weight model:** you download it, and can run it privately and change it. You also own the servers, the updates and the 3 a.m. problems.

"Open" is not one licence. Read the licence of the exact model before you use it in a business.

## Read a model's name

Take an invented name, `Mango-8B-Instruct-Q4`:

- `Mango` is the family.
- `8B` is the size, 8 billion weights.
- `Instruct` means it follows instructions.
- `Q4` means it is stored in about 4 bits per weight.

You may also see **MoE**, mixture of experts. Such a model uses only some of its weights for each token. It runs faster than its size suggests, but the whole file must still fit in memory.

## How to choose

1. Prove the idea with a strong model. If that fails, a small one is unlikely to save you.
2. Write your eval set, as in lesson {{evals}}.
3. Try smaller and cheaper models until the score drops too far.
4. Take the one just above that line. If it nearly passes, a LoRA may close the gap. That is the next lesson.

Public leaderboards are a way to make a shortlist. They have never met your customers.

@try
Find three models of different sizes on a site such as Hugging Face. For each, write down its size, licence, instruct or base, and the memory it needs in 4 bits, using the tool above.
@end

? A model has 8 billion weights at 4 bits each. How big are the weights?
- 32 GB | You multiplied and then forgot that a byte has 8 bits.
* About 4 GB | Correct. 8 billion times 4 bits is 32 billion bits, and 8 bits make a byte.
- 8 GB, it says 8B | That would be at 8 bits. The name counts weights, not gigabytes.

? A base model ignores your question and writes three more questions. Why?
- It is shy | It has read half the internet. It is not shy.
- The download is broken | The file is fine. The choice of file was not.
* It was trained to continue text, not to follow instructions | Correct. Use the instruct version.

? A leaderboard has a new number one. What do you do?
* Run it on your own eval set before deciding | Correct. Your test, your customers, your decision.
- Move everything to it tonight | See you at the next number one, on Thursday.
- Put its name on your resume | You have known each other for four minutes.

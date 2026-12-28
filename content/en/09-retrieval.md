title: Give it the facts (RAG)
lead: If a model does not know your refund policy, a bigger model does not know it either. Give it the policy.

@shift The model should know our business. | We keep our knowledge clean and findable, and hand over the right page at the right moment.

## The idea

**RAG** stands for retrieval-augmented generation. The name is heavy, but the idea is light. It is an open-book exam:

1. **Retrieve.** Search your own documents for the parts that match the question.
2. **Augment.** Paste those parts into the prompt.
3. **Generate.** Ask the model to answer from those parts only.

Using supplied facts in this way is also called **grounding**.

## Try the search

This is the search step of our shop bot. It counts how many words the question shares with each policy.

@demo retrieve

Ask "How many days for a refund?" and it works. Now ask "Can I get my money back?" It finds nothing, because no policy contains those words.

## Searching by meaning

Real systems fix that with **embeddings**. An embedding model turns text into a list of numbers, so that texts with similar meanings get similar numbers. "Money back" then lands near "refund".

- A **vector database** stores those numbers and finds the nearest ones quickly.
- Long documents are first cut into **chunks**, so that you send a paragraph and not the whole manual.
- Many systems combine word search and meaning search, because product codes and names need exact matches.

## The code

@code shop.py

And here is the version that searches by meaning:

@code search.py

It prints a score for each question. The best match always has some score, even for laptops that the shop does not sell. So look at the scores of your own test questions, and choose the limit from them, not from a blog.

## Where RAG goes wrong

- The search brings back the wrong part, so the answer is wrong too. Check the search before you blame the model.
- The document is out of date. The bot will now quote last year's policy with great confidence.
- The answer is not in any document. That is the next lesson.

@try
Download `shop.py` and replace the five policies with five facts from a real shop, college or club that you know. Then ask ten questions the way real people talk. Write down every one that the search misses.
@end

? A chatbot keeps inventing refund policies. What is the first fix?
- Use a better model | A better model will invent better-written policies. It still has not seen yours.
- Lower the temperature | Now it invents the same policy every time. Progress, of a sort.
* Give it the real policy and tell it to answer from that | Correct. Facts first, cleverness later.

? The bot's answer is wrong. What do you check first?
* Whether the search found the right text | Correct. If the wrong page was open, the exam was lost before the writing began.
- Whether the prompt says "please" | Manners are free, but they are not a debugging method.
- Whether it is Mercury retrograde | It is not. It is your search step.

? Why use embeddings?
- They make the answer longer | Nobody has ever wanted that.
* They match by meaning, not only by exact words | Correct. "Money back" can find "refund".
- Interviewers like the word | They do. Then they ask you what it means.

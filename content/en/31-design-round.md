title: The system design round
lead: "Design a support assistant for 10,000 customers." There is no single right answer. They want to watch you think, out loud, in a sensible order.

@shift I draw every box I know: vector database, agents, Kubernetes. | I ask what it must do, start with the smallest design, and add a box only when a number demands it.

## Seven steps for any question

1. **Ask.** Who uses it, for what, how many, in which languages, and what does a mistake cost?
2. **Define good.** Two or three numbers: right answers, seconds, cost per question.
3. **Do the sums.** Rough ones, aloud.
4. **Draw the simplest path** from question to answer.
5. **Find what breaks first,** and add one part for it.
6. **Say how you test and watch it.**
7. **Name the trade-off** and what you would do next.

In a 45-minute round, spend about ten minutes on the first three. Most people spend zero.

## A worked answer

**Ask.** "Customers ask about orders and policies, in Hindi and English. A wrong refund promise is costly. A slow answer is only annoying."

**Define good.** "At most 2 wrong answers in 100. First words within 2 seconds. Anything unsure goes to a person."

**Do the sums.** These are our assumptions, so say them:

- 10,000 customers, and 1 in 10 asks something each day: 1,000 questions a day.
- A quarter of them arrive in the busiest hour: 250, or about 4 a minute. One small server is plenty.
- 2,000 tokens in and 200 out for each question: 60 million in and 6 million out in a month.

Put the last line into the calculator in lesson {{safety-cost}}. Now you are discussing money, and few beginners do that.

**The simplest path:**

1. Code recognises an order number and asks the order system. No model is needed for the lookup.
2. For policy questions, search finds the right paragraphs.
3. If the match is weak, a person takes over with the full conversation.
4. Otherwise a small model answers from those paragraphs, and shows the source.
5. Everything is logged without personal details.

**What breaks first?**

- **Privacy:** one customer sees another's order. So your code checks the login, never the prompt.
- **The provider is down:** try again once, then show the help page and take a message.
- **Old policies:** each document has an owner and a date, and the search index updates when it changes.
- **Tricks:** the bot can read orders, but it cannot change them.

**Test and watch.** "100 real questions, including 20 that it should refuse. We launch to 5% of customers. Every week we read a sample, and we count wrong, refused and passed-on answers."

**Trade-off.** "I refuse more than necessary at first, because a wrong promise costs more than a call. With a month of logs, I would loosen that."

## Practise with these

@card A tool that reads 5,000 supplier bills a month
Ask how they arrive and who corrects them today. AI reads into fixed fields, code checks sums and duplicates, and a person sees the doubtful ones. The number to watch is corrections per 100 bills. Speed hardly matters, so run them overnight, when it may be cheaper.
@end

@card Search over 200,000 internal documents
Start with permissions: people may find only what they may open, and that filter runs before the model sees anything. Combine word search and meaning search. Test the search on its own. Old and duplicate files are the real enemy, not the model.
@end

@card A bot that helps a sales team write emails
A person sends every email, so mistakes are cheap. Keep it simple: customer notes, three good examples and one prompt. Measure how much people change before sending. If they rewrite everything, it is not helping, however nice it sounds.
@end

## What loses marks

- Starting with a tool's name instead of a question.
- An agent where three steps would do.
- No word about wrong answers.
- Silence. They cannot mark what they cannot hear.

@try
Take one practice question, a sheet of paper and a timer for 30 minutes. Speak aloud and record it. Then check it against the seven steps. The one you skipped is the one they will ask about.
@end

? "Design a chatbot for a bank." What is your first sentence?
- "I would use a multi-agent architecture with a vector database" | For what? You have prescribed surgery over the phone.
* "Who will use it, and what must it never get wrong?" | Correct. The design follows from the answer.
- "Which bank?", and then silence | Halfway to a good question. Keep going.

? Who makes sure that a customer sees only their own orders?
* Your code, using the login | Correct. Permissions are never a matter of prompting.
- The prompt: "show only their own orders, please" | It said please. The lawyers will be touched.
- The customer's good manners | Have you met the internet?

? 1,000 questions a day. How many servers do you propose?
- Twelve, in three regions, to be safe | The bill is now the most intelligent part of the system.
- It is serverless, so zero | Cute. Somebody else's servers, then.
* One small one, because the sums say a few questions a minute | Correct. Sums first, boxes second.

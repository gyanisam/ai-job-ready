title: The question bank
lead: Forty more interview questions, by topic and then by role, each with a short answer. Lesson {{interview}} has the nine you are most likely to meet, so do those first.

@shift I memorise model answers. | I know the idea, and I answer with something from my own project.

## How to practise

Say your answer aloud before you open the card. Then add one sentence that only you could say, from your own project. That sentence is what people remember. These questions come from the course topics and from what each role does. They are not leaked from any company.

@demo mock

## Basics

@card What is a token, and why should a business care?
A token is a piece of text, often part of a word. Models read and write in tokens, and you pay per token. Long prompts therefore cost more and take longer. Hindi often uses more tokens than English for the same meaning, so I measure with real text.
@end

@card What is a context window?
It is the most text that a model can take in at once, including the prompt, the documents, the history and the reply. A large window is not a reason to fill it. Irrelevant text costs money and can hide the part that matters.
@end

@card What does temperature do?
It changes how adventurous the choice of the next token is. Low is steadier, and high is more varied. It does not make answers true. Some newer models ignore it, so I check the documentation.
@end

@card What is an embedding?
A list of numbers that stands for the meaning of a text. Texts with similar meanings get similar lists. That lets a search find "money back" when the page says "refund".
@end

@card What is the difference between AI, machine learning and an LLM?
AI is the broad goal. Machine learning is one way to get there, by learning from data. An LLM is a machine learning model trained on huge amounts of text to predict the next token.
@end

## Prompting

@card What makes a good prompt?
A clear task, the facts, the limits, the format and a few examples. Then a test on real inputs, because a prompt that reads well can still fail.
@end

@card How would you move a prompt from one model to another?
I run the same test set on both without changes. Then I read the failures and adjust one thing at a time with the new model's guide. I compare quality, speed and cost, and record the exact model version.
@end

@card The model ignores one of your instructions. What do you do?
I look for a contradiction, or a rule buried under others. I give the reason for the rule and add an example. If it must never break, I enforce it in code, because a prompt is a request and not a lock.
@end

@card How do you get reliable JSON from a model?
I use structured output with a schema, not a polite request. My code still checks the values, and handles a refusal or a reply that was cut off.
@end

## Retrieval

@card Explain RAG in simple words.
It is an open-book exam. The system finds the right page, gives it to the model, and the model answers from that page.
@end

@card How do you split documents for retrieval?
Along their natural parts, such as headings or clauses, so that each piece makes sense alone. I keep the title and source with every piece. Then I try different sizes on my test questions, since no size is right for everything.
@end

@card A RAG bot gives a wrong answer. Where do you look first?
At the text that was retrieved. If the right passage is missing, I fix the search. If it is there, I fix the prompt or the model. Mixing up the two wastes days.
@end

@card Keyword search or meaning-based search?
Keywords are good for exact things, such as order codes and names. Meaning is good when people use different words. Many systems use both and then rank the results. My test set decides.
@end

@card How do you stop a bot from showing one customer another customer's data?
I check permissions before the search, in code, so that the model never receives text the user may not see. Telling the model to keep a secret is not access control.
@end

## Testing

@card How do you build a test set from nothing?
I collect real questions from emails, chats or the people who answer them. I write the correct answers with an expert, and include questions that should be refused. Thirty good cases are enough to start. Each new failure joins the set.
@end

@card What is an LLM judge, and what can go wrong?
It is a model that marks another model's answers. It is quick, but it can prefer long or confident answers. I mark a sample by hand and see how often the judge agrees with me before I trust it.
@end

@card Your score rose from 80 to 84 on 50 questions. Is the new version better?
Perhaps. That is two questions. I look at which ones changed, run it again, and add more cases before I claim anything.
@end

@card What do you watch after launch?
Wrong answers, refusals, hand-overs to people, cost, speed and complaints. I read a sample of real conversations every week, because averages hide disasters.
@end

## Agents and safety

@card What is a tool call?
The model asks for an action by naming a tool and its inputs. My code decides whether to run it, runs it and returns the result. The model itself runs nothing.
@end

@card What is MCP?
The Model Context Protocol is an open standard for connecting AI apps to tools and data. You build a connection once, and any app that supports the standard can use it. Permissions and trust are still your job.
@end

@card What is prompt injection?
Text in an email, page or file that tries to give the model orders, such as "ignore your rules". No prompt stops it completely. I limit what the model can do, treat outside text as data, and ask a person before risky actions.
@end

@card An agent keeps repeating the same step. What do you do?
I set a limit on steps and spending, so that it stops. Then I read the log. Often the tool returned an unclear error, and the agent had no way to know what to change.
@end

@card What data would you never send to an AI service?
Passwords and keys, never. Personal or client data only when the law, the contract and the company's rules allow it, and then as little as possible.
@end

## Models and LoRA

@card How do you choose a model?
I start with a strong one to see whether the task is possible. Then I try smaller ones on the same test set, and take the cheapest that passes. Privacy, speed and language can overrule price.
@end

@card What is quantization?
Storing the weights with fewer bits, for example 4 in place of 16. The model needs much less memory and loses a little quality. I check the loss on my own test, not on somebody's chart.
@end

@card What does the rank of a LoRA control?
The size of the change it can learn. A higher rank means more trainable numbers, more memory and more risk of memorising a small data set. I start low and raise it only if the test improves.
@end

@card Your LoRA does well on training data and badly on new data. Why?
It has memorised. I add more varied examples, remove duplicates, train for less time or lower the rank. I also check that the test data was kept apart.
@end

## Business and working life

@card How do you decide whether an AI project is worth it?
Hours saved, less checking time and running cost, compared with the cost of building it. I also run the numbers with half the benefit I hope for. If that loses money, I say so.
@end

@card The model is good but nobody uses the tool. What now?
I sit with the people who should be using it. Often it adds a step, sits in the wrong place, or they do not trust it. That is usually a workflow problem, not a model problem.
@end

@card Your manager wants to launch, and your tests say it is not ready. What do you do?
I show two or three real failures and what each would cost. Then I offer something smaller that is safe, such as drafts that a person approves, and name the score at which we open it up.
@end

@card How do you keep up with AI?
I follow a few official sources and ignore most of the noise. When something looks useful, I run it on my own test set. Name one thing you tried recently, and what you decided.
@end

## By role

@card AI engineer: how would you make a slow, costly AI feature cheaper?
First I measure where the time and tokens go. Then I shorten the prompt, reuse repeated parts through caching, send easy cases to a smaller model and show the reply as it is written. I run the evals after each change.
@end

@card AI engineer: design a support assistant for 10,000 customers.
I ask what they write about, what a mistake costs and which systems hold the answers. Then: permission check, search, answer from sources, refuse when unsure, hand over to a person. Around it go logs, evals, limits and a way to switch it off.
@end

@card Machine learning engineer: when would you train or tune a model at all?
When a good prompt and retrieval fail the test, the gap is in behaviour, and I have enough clean examples. I also need a plan for updating it, because a trained model ages.
@end

@card Data analyst: how do you use AI on data without being fooled?
I ask it to write the query or code, and I read and run that myself. I check totals against a number I already trust. I do not accept a figure that it simply states.
@end

@card AI product manager: how do you write requirements for something that is sometimes wrong?
I define the acceptable error for each kind of mistake, and what the user sees when it happens. The test set becomes part of the requirements, together with the score needed for launch.
@end

@card AI tester: how is testing AI different from testing normal software?
The same input can give different outputs, and many answers can be right. So I score many cases with clear marking rules, watch the rate and not just one result, and test refusals and attacks too.
@end

@card Automation developer: a client wants an agent for a process with six fixed steps. What do you say?
Fixed steps suit a normal script, with AI only where text must be understood. It is cheaper, easier to test, and it does not have ideas of its own at 2 am.
@end

@card Solutions or support engineer: explain a hallucination to an angry client.
I start with the harm and what we have done about it. Then: "The system writes likely text, and here it had no source to rely on. From today it answers only from your documents, and passes the rest to a person." No jargon, no excuses.
@end

@card Freelancer: a client asks for "a ChatGPT for our company". What do you ask?
Who will use it on Monday morning, for which task, and what do they do today? Then I offer one small paid trial with a clear measure, not a platform.
@end

## Questions for you to ask them

- How do you know that your AI feature is working?
- What went wrong last time, and what changed afterwards?
- What would you want from me in the first three months?

Their answer to the first one tells you a lot. If the room goes quiet, you may be the person they need, or you may want to run.

@try
Press the button above and answer five questions aloud, 60 seconds each. For each one, write a single line: the example from your own project that you used. If you had none, that is tomorrow's work.
@end

? What makes an answer memorable?
- The words "synergy" and "cutting-edge" | Memorable, yes. In the staff room.
* One true detail from your own project | Correct. Nobody else in the queue has it.
- Speaking for nine minutes | They remember you. They also remember lunch, which they missed.

? The score moved from 40/50 to 42/50. What do you say?
* Promising, but it is two questions, so I would test more | Correct. Interviewers love a candidate who can doubt a number.
- We achieved a breakthrough | Two questions. You achieved two questions.
- The model has become conscious | Please step away from the evals.

? How do you stop a bot from revealing another customer's data?
- Tell it firmly in the prompt | A strongly worded letter is not a lock.
- Trust it, it seems nice | So did the last one.
* Check permissions in code before the text reaches the model | Correct. It cannot leak what it never saw.

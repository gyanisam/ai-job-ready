title: The interview
lead: You have done the work. Now say it clearly, without the word "passionate".

@shift I list the AI tools that I have used. | I explain what I handed to AI, what I kept, and how I knew that it was right.

## Your 90-second story

Most interviews open with "Tell me about yourself" or "Tell me about your project". Prepare one answer for both:

1. The problem, and who had it.
2. How the work was done before.
3. What you handed to AI, and what you kept.
4. How you tested it, with the number.
5. What still goes wrong.

Your resume from lesson {{resume}} makes the claims. This story proves them.

## Questions to practise

These nine come first. Answer aloud, then open the card. Lesson {{questions}} has forty more, by topic and by role.

@card Why do LLMs hallucinate, and what do you do about it?
They predict likely text and do not check facts. I supply the facts through retrieval, tell the model to answer only from them, refuse when the match is weak, and measure all of it with evals.
@end

@card When would you use RAG, and when fine-tuning?
RAG is for facts, especially facts that change or are private. Fine-tuning is for behaviour, such as a fixed style or a narrow task with many examples. I start with a good prompt, add RAG if facts are missing, and fine-tune only if evals show a gap that is left.
@end

@card Explain LoRA to a manager in 30 seconds.
The model is a printed textbook. Reprinting it for each client is expensive. LoRA adds sticky notes: a small file that teaches one habit, while the book stays the same. It suits a fixed style or a narrow job at high volume. It does not suit facts that change, because those are looked up.
@end

@card A client says, "We want AI." What do you do first?
I ask which repeated task hurts, and measure what it costs today. Then I find out what is failing: facts, behaviour, cost or a fixed rule. That picks the smallest fix, which is sometimes no AI. I agree the test and the stop rule before I build.
@end

@card How do you use AI in your own work, and where do you refuse to?
Give one real example of each. Say what you handed over, how you checked it, and what you kept because a mistake would be costly or because you must be able to answer for it.
@end

@card Your bot gave a customer a wrong answer. Walk me through it.
First I limit the harm and correct it with the customer. Then I read the log: which text did the search find, and what did the model do with it? I fix that part, add the case to the eval set, and run the whole set again before release.
@end

@card How do you know that your AI feature is good?
I have a test set of real questions, including ones it should refuse. I track right, wrong and missed answers separately, because they cost different amounts. After launch I also watch user feedback and cost.
@end

@card Agent or simple script?
A script if the steps are fixed. An agent if the path depends on what it finds along the way. Then I add step limits, narrow permissions and human approval for anything that cannot be undone.
@end

@card Tell me about something you got wrong.
Use a real one from your project. Say what you believed, what the evals or a user showed you, and what you do differently now. "I am a perfectionist" is not an answer. It is a yawn.
@end

## A simple search routine

1. Choose 10 suitable jobs a week, not 100 random ones.
2. For each one, change the top third of your resume to match the ad.
3. Write to someone on the team with one useful sentence and your project link.
4. After each interview, write down the questions you fumbled. Those are next week's lessons.

Look at nearby titles too: support engineer, automation developer, data analyst or QA for an AI product. Many people enter through the side door, and it leads into the same building.

@try
Record yourself explaining your project in 90 seconds. Listen to it once. It will hurt. Then record it again.
@end

? The interviewer asks something you do not know. What do you do?
- Produce a confident answer from thin air | You have become the hallucination.
* Say so, then explain how you would find out | Correct. You taught a bot to do this in lesson {{i-dont-know}}. Your turn.
- Blame the Wi-Fi | It is an in-person interview.

? "Tell me about your project." How do you begin?
- With the history of artificial intelligence, from 1950 | They have a meeting at four. In this century.
- With the list of libraries | Your shopping list is noted. What did you make?
* With the problem and the person who had it | Correct. The technology makes sense only after that.

? The interviewer says your project has a weakness. What do you do?
* Agree if it is true, and say what you would change | Correct. They are testing how you take feedback, not your pride.
- Defend it to the end | You won the argument. Someone else won the job.
- Say that AI wrote that part | Then perhaps they should interview the AI.

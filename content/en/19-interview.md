title: Resume and interview
lead: You have done the work. Now say it clearly, without the word "passionate".

@shift I list the AI tools that I have used. | I explain what I handed to AI, what I kept, and how I knew that it was right.

## Fix the resume

Describe what you built, how you measured it and what changed.

Weak: `Worked on AI chatbot using latest technologies.`

Strong: `Built a support bot for a 5-policy shop using RAG. Raised the eval score from 4/6 to 28/30 and added refusals for questions outside the policies.`

Use your own true numbers. You will be asked how you got them.

- Keep it to one page if you are starting out.
- Put the project link near the top, and check it on your phone.
- Use the words from the job ad where they are honestly true of you.
- Remove every tool that you could not discuss for two minutes.

## Questions to practise

Answer aloud first. Then open the card.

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

? Which line belongs on the resume?
- Passionate AI enthusiast and visionary | So is everyone in the pile. It is a very visionary pile.
- Skills: AI, ML, DL, NLP, CV, GenAI, MS Word | One of those is true, and it is MS Word.
* Raised the eval score from 4/6 to 28/30 by adding meaning-based search | Correct, as long as it is true and you can explain it.

? You apply to 200 jobs with one resume and hear nothing. What now?
* Send fewer, adapt each one, and lead with the project | Correct. Aim before you fire.
- Send 400 | The definition of a training loop that is not learning.
- Add a photo in sunglasses | Now they remember you. Not helpfully.

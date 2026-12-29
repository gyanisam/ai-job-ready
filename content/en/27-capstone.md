title: Capstone: one project, start to finish
lead: You have the parts. Now put them together once, in order, with a gate after each stage. At the end you have something that you can show.

@shift I finished the course. | I finished a project, and a stranger can try it.

## The assignment

Build an assistant that answers questions from one small set of real documents, for one real group of people. Lesson {{portfolio}} helps you choose it. Our worked example is a bot for a college's exam rules.

It must have:

- Answers with a source, and an honest "I don't know".
- A test set of at least 30 questions, 8 of which it should refuse.
- A public or invited link, a log and an off switch.
- A README with numbers.

## Seven stages, seven gates

Do not pass a gate until its sentence is true. Each stage is roughly one weekend.

@card 1. Problem (lessons on use cases and redesign)
**Do:** talk to three people who ask these questions. Write down 30 real questions, and how they get answers today.
**Example:** students ask seniors in a group chat, and the answer depends on who is awake.
**Gate:** you can say who has the problem, how often, and what a wrong answer costs.
@end

@card 2. Tests (lesson on evals)
**Do:** write the correct answer and its source next to each question. Keep 10 questions aside, and do not look at them while you build.
**Gate:** another person agrees with your answers.
@end

@card 3. Smallest version (lessons on the first call and RAG)
**Do:** five documents, simple search and one prompt. Run it in the terminal. No design yet.
**Gate:** you have a first score, however ugly. For example, 14 of 30.
@end

@card 4. Improve (lessons on RAG, refusals and context)
**Do:** sort the failures: wrong page found, wrong answer from the right page, or should have refused. Fix the largest pile, one change at a time, and write down the score after each.
**Gate:** the score has stopped rising, and the 10 questions you kept aside give a similar result.
@end

@card 5. Attack (lessons on safety and law)
**Do:** try ten attacks. Ask in Hindi, English and a mix. Ask the same thing with different names. Remove personal data.
**Gate:** no attack makes it promise, leak or invent something.
@end

@card 6. Launch (lesson on putting it online)
**Do:** put it online with a notice, limits, a log and an off switch. Invite ten people.
**Gate:** strangers have asked 50 questions, and you have read all 50.
@end

@card 7. Tell the story (lessons on the portfolio, resume and interview)
**Do:** write the README, record a two-minute video, and practise the 90-second story.
**Gate:** someone outside the field understands it, and asks a question that you can answer.
@end

## Mark your own work

Be honest. The interviewer will be.

@demo score

## If you get stuck

- **Too big?** Cut the number of documents, not the tests.
- **Bored?** You chose a topic that nobody around you needs. Change the topic and keep the code.
- **The score will not move?** Read ten failures aloud. The cause is usually the same one.
- **No users?** Go where the question is already being asked, and answer it there with your link.

@try
Open your calendar now and block seven weekends, or seven weeks of evenings. Put the gate sentence into each one. Then send the plan to a friend who enjoys asking "Is it done yet?"
@end

? You have 30 test questions. Why keep 10 aside?
- To have less work | Refreshingly honest. Still wrong.
* To see whether it works on questions that you did not tune for | Correct. Otherwise you are marking an exam that you wrote and leaked.
- For version two | There is no version two without this.

? The score is 14 out of 30 after the first version. What now?
- Delete everything and choose another model | You have changed the horse and kept the map upside down.
- Hide the number | The README without a number says it even louder.
* Sort the failures by cause and fix the largest pile | Correct. A bad score with causes is a plan.

? When is the capstone finished?
* When strangers have used it, and you can show what you learned | Correct. That is the sentence the interview is waiting for.
- When the code is beautiful | So, never.
- When it can also order pizza | Scope has left the building, and it is hungry.

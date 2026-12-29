title: Build your own app with AI
lead: You do not need to be a developer to build a small tool. You need to know exactly what hurts, which a program manager already does.

@shift I ask IT for a tool and wait until next year. | I build a small one this week, test it on facts that I know, and ask IT when it starts to matter.

## Choose something small

Good first apps share four qualities, a version of a test used for internal tools:

- **If it breaks, little happens.** It shows and suggests. It does not send, pay or delete.
- **A few people use it.** You, or your own team.
- **You could throw it away.** If it lives for months, it needs an owner.
- **No personal or secret data.** Start with invented data, always.

If one of these is not true, bring in a developer before you go on.

Real program people do this already. One project manager at an AI consultancy built an assistant that listens to a summary of the day and writes the report. An Amazon manager built a planning dashboard, and then a new feature wiped out about half of it. Getting it back took four hours. So read the part about saving below twice.

## Write the brief, not the code

You can give this to a chat assistant that makes apps, or to a coding agent. This is the brief for the watermelon check that you have just used:

`Build a one-page app that works on a phone. I enter pieces of work with: name, owner, days needed, what it must wait for, reported colour, finished or not, last update.`
`Show a list of contradictions: late but not Red; Green but waiting for late or Red work; no owner; no update for 14 days. Next to each one, show one polite question for the owner.`
`Use plain rules for this, and no AI. Save only in the browser. Send nothing anywhere.`
`Start with invented data that includes one example of every contradiction. First show me your plan and ask what is unclear.`

Look at what it contains: the inputs, the rules, the limits, the test data and permission to ask.

## Decide who does what

- **Rules, dates and sums:** code.
- **Reading messy text and changing the wording:** AI.
- **Checking the AI:** code again, where possible. Does the quote exist? Is the number in the facts?
- **Deciding and sending:** you.

Tell the builder this split. Otherwise it may ask an AI to count days, and the AI will do it with great charm.

## Test it like a meeting

1. **Use a plan whose answers you know.** Work out one delay on paper, and compare.
2. **Be difficult.** No items. No owner. A name in Hindi. A date in the past. Two pieces of work that wait for each other.
3. **Try it on your phone,** because that is where you will need it.
4. **Give it to one colleague and say nothing.** Every place where they stop is your next change.

This finds real bugs. In the desk that you just used, newly added work was at first shown as 25 days late, because the app thought it should have started with the program. The code looked fine. Pressing "Add work" once showed the problem.

## Save before you change

- Ask for one change at a time, and check it before the next one.
- Keep a copy of every version that works. Lesson {{ship}} shows Git, and a dated copy of the file is still better than nothing.
- After each change, run the same known plan again. New features like to break old ones.

## Next ideas

@card Decision log
What was decided, by whom, why, and what we said no to. The app shows the decisions that are open for more than a week. No AI is needed.
@end

@card Change request sorter
Paste a request. AI pulls out what is wanted and why. The delay simulator shows what it would move. You answer with a date, and not with a sigh.
@end

@card Handover pack
AI turns your plan, open actions and decisions into two pages for the person who takes over. It lists what is missing as questions, and it does not fill the gaps.
@end

@card Lessons learned finder
Search old project reviews by meaning, as in lesson {{retrieval}}, so that the next team can make new mistakes and not the same ones.
@end

@try
Write the brief for one small annoyance of your week, with the five parts above. Build it with invented data. If it saves you ten minutes twice, keep it. If not, delete it without a ceremony. Both results belong in your interview stories.
@end

## Sources

- [Six apps built by project managers, June 2026](https://thedigitalprojectmanager.com/productivity/vibecoded-projects-by-project-managers/)
- [A four-part test for AI-built internal tools](https://redwerk.com/blog/internal-tools-vibe-coding-fit-test/)

? Which app is a good first one?
- One that approves supplier payments | Your first bug will have a bank account.
* One that lists open decisions from data you type in | Correct. Useful, small, and boring when it breaks.
- A replacement for the company's project system | See you in 2031.

? The app works. You ask for a new feature, and half of it disappears. What saves you?
* The copy of the last version that worked | Correct. One minute, and nobody ever knows.
- Asking the AI to remember how it was | It remembers beautifully, and differently.
- A strong letter to the AI | It will apologise. The feature will still be gone.

? Your small app is now used by 60 people, with client names in it. What next?
- Celebrate and add a logo | The logo will look good in the incident report.
- Stop answering messages | A bold support model.
* Bring in IT for security, backup and an owner | Correct. Success is exactly when it stops being a toy.

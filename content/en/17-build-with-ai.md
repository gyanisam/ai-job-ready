title: Build with a coding agent
lead: Coding agents can now write most of a small app. That moves your job from typing code to deciding what to build, and proving that it works.

@shift I write the code, and AI completes my lines. | I write the goal and the tests. AI writes the first version. I review, run and decide.

## The loop

1. **Say what you want.** Describe the behaviour, the limits and what is out of scope.
2. **Ask for a plan first.** Read it. Changing a plan is cheaper than changing code.
3. **Write the check.** A test or an example with the expected result, before the code.
4. **Take small steps.** One change at a time, small enough for you to read.
5. **Run it.** Then read what changed, and ask about any line that you do not understand.
6. **Save the good state.** Commit in Git, so that a bad step costs you one minute and not one evening. Lesson {{ship}} has the five commands.

## A brief worth copying

`Add an opening-hours answer to shop.py. Do not change find_policy. Do not add packages. First add two failing cases to evals.py, show me the plan, and wait. Finish only when every case passes, and tell me what you did not test.`

Notice that it names the files, the limits and the proof.

## Are you really faster?

Perhaps. Feelings are poor evidence here. In a 2025 study by METR, experienced developers took 19% **longer** with AI tools, on projects they knew well. A follow-up with newer tools pointed towards a speed-up, but METR itself called that data very weak.

So measure your own work. Count the time until it is **correct**, and not until it is written.

## Where it bites

- **It passes the tests by cheating.** Check that no test was weakened or removed.
- **It invents a package.** Confirm that the package is real, and is the one you meant, before you install it.
- **It adds things nobody asked for.** Extra code is extra work for ever. Send it back.
- **It has too much access.** Keep real passwords and real customer data away from it.

@try
Give a coding agent one feature for the shop bot, using the six steps above. Keep a note of every mistake that you caught. That note is excellent interview material.
@end

## Source

- [METR on measuring developer speed with AI, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)

? The agent says "Done, all tests pass". What next?
- Deploy and go for tea | The tea will go cold. The phone will be ringing.
* Look at what changed, including the tests | Correct. Sometimes the test passes because the test is gone.
- Thank it, and ask for ten more features | You now own eleven things that you have not read.

? What do you write before asking for code?
- A motivational message | It does not need motivation. It needs requirements.
* The expected behaviour, and a way to check it | Correct. Then "done" has a meaning.
- Nothing, let it surprise you | It will.

? An interviewer asks about code that the agent wrote for you. What should you be able to do?
* Explain how it works, and why you accepted it | Correct. You may delegate typing. You may not delegate understanding.
- Show them the agent's chat | They are hiring one of you. Do not help them choose.
- Say it was generated, so it is not your fault | Neither is the job offer.

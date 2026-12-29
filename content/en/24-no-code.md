title: Automate without much code
lead: A lot of paid AI work is not an app. It is five tools that finally talk to each other. Tools such as n8n, Zapier and Make do that with boxes and arrows.

@shift I copy from the email to the sheet to WhatsApp, every morning. | The boring path runs by itself, and I see only the cases that need a decision.

## How they work

Every automation has the same parts:

1. **Trigger.** Something happens: a form, an email, a time of day.
2. **Steps.** Fetch, change, decide, send.
3. **AI step.** A model reads messy text and returns fixed fields.
4. **Approval.** A person says yes before anything that is hard to undo.
5. **Failure path.** What happens when a step breaks, and who hears about it.

## Which one?

- **Zapier:** easiest to start, with a very long list of apps. It counts each successful action as a task, so many steps at high volume get expensive.
- **n8n:** more control. Its cloud plans count each run of a workflow, and not each step. You can also host it yourself for free. The licence allows client work, but you may not sell n8n itself as a service where clients build their own flows.
- **Make:** a visual builder in the same family. Compare its current prices with the other two for your own volume.
- **Python:** best when the logic is complex, must be tested, or runs very often.

Learn one of them properly. The ideas carry over in an afternoon.

## Build this one

The shop receives orders in free text. Before: someone reads each message and types it into a sheet. After:

1. **Trigger:** a new email or form entry arrives.
2. **AI step:** return `name`, `item`, `quantity` and `unclear`, as in lesson {{prompting}}.
3. **Check:** is the item in the price list, and is the quantity between 1 and 20? This is a plain rule, and not AI.
4. **Good rows** go to the sheet. **All others** go to a person, with the original text.
5. **Reply:** a draft waits for approval in the first two weeks.
6. **Every evening:** a message with the counts of done, passed on and failed.

Step 3 is what separates a professional from a demo.

## Mistakes that cost money

- **Loops.** The bot answers an email, which triggers the bot. Exclude your own address first.
- **Doing it twice.** The same order arrives again after a retry. Save an ID, and skip the ones you have seen.
- **Too much access.** Connect an account that can do only this job.
- **No owner.** Six months later nobody knows why it runs. Write one page: what, why, who and how to stop it.

@try
Build the flow above in the free version of any tool, with ten invented messages. Make two of them nonsense, and send one twice. Count how many reach the sheet correctly. That number and a screenshot are already a portfolio item.
@end

## Sources

- [n8n: what the licence allows](https://docs.n8n.io/n8n-community-license/community-license/license-faq)
- [n8n: plans, counted by execution](https://n8n.io/pricing/)
- [Zapier: how tasks are counted](https://zapier.com/blog/zapier-pricing/)

? The AI step says that the customer wants 5,000 cups. What should happen?
* A plain rule stops it, and a person looks | Correct. The model reads. The rule protects.
- Order them, the customer is king | The king wanted 5. Enjoy the cups.
- Ask the AI to be more careful | It is now carefully wrong.

? Your bot replies to an email, and that reply triggers the bot. What have you built?
- Artificial general intelligence | Two of you, being polite to each other for ever.
- A great engagement metric | 40,000 messages before breakfast. All yours.
* A loop, so exclude your own messages | Correct. Check this before the first live run, and not after the first bill.

? When is plain Python the better choice?
- Always, boxes are for beginners | The client does not pay extra for your suffering.
* When the logic is complex, needs tests or runs very often | Correct. Pick by the job, not by pride.
- Never, code is dead | Then what is that box called "Code" doing in every one of these tools?

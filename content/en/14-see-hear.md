title: Images, PDFs and voice
lead: Half of a company's information is a photo of a bill, a scanned form or a voice note. Models can read those too, with a confidence that you should not share.

@shift Someone types the bills into a sheet, and AI helps with the text afterwards. | AI reads the photo, code checks the sums, and a person sees only the doubtful ones.

## One idea, more kinds of input

A **multimodal** model accepts images, PDFs or audio as well as text. You still write a brief, and you still ask for structured output. Only the input changes.

Good first uses:

- Read bills, receipts and forms into a table.
- Sort photos of damaged goods before a person decides.
- Turn a voice note into text, with a short summary and the next step.
- Answer questions about a scanned manual.

## Read a bill, and do not trust it

@code look.py

Two lines do the real work:

- **The `unclear` field.** It gives the model an honest way out, as in lesson {{i-dont-know}}.
- **The sum.** The model reads, and code adds. If the items do not add up to the total, a person looks.

The sum does not catch everything. A wrong shop name still adds up perfectly. So test on 20 real photos, including the crumpled one.

## What goes wrong

- **Small or blurred text.** The model may guess a digit instead of stopping. Ask for a clearer photo.
- **Counting and exact positions.** Do not rely on it for stock counts without a test.
- **Hidden instructions.** Text inside an image can be an attack too. Lesson {{safety-cost}} explains it.
- **Private photos.** An ID card or a prescription is sensitive data. Do not send it to a free tier.

## Voice

There are two ways to build it:

1. **In steps.** Speech becomes text, the model answers, and text becomes speech. You can read and test each step, so start here.
2. **Live.** One model listens and speaks. It feels more natural, and it is harder to test and control.

Audio also becomes tokens. In the Gemini API, one second counted as 32 tokens when we checked, so one minute is 1,920.

Test with real voices: a noisy street, a mix of Hindi and English, names and order numbers. Repeat important details back to the caller, "You said A101, right?" And always say that they are talking to an AI.

@try
Take a clear photo and a bad photo of the same bill. Cover any names and numbers that are private. Run `look.py` on both, and count the wrong fields. Then add one more check in code, such as "the date is not in the future".
@end

## Sources

- [Google: image understanding](https://ai.google.dev/gemini-api/docs/image-understanding)
- [Google: audio understanding](https://ai.google.dev/gemini-api/docs/audio)

? The model read a bill and gave a neat table. What next?
- Pay it | You have just paid 8,000 for tea. It said 80.
* Check the sums in code, and send mismatches to a person | Correct. Reading is a guess. Arithmetic is not.
- Ask the model if it is sure | It is always sure. That is the whole problem.

? A photo is too blurred to read. What should the app do?
* Say so, and ask for a clearer one | Correct. One more photo is cheaper than one wrong number.
- Fill in the average bill | Congratulations, you have invented accounting fiction.
- Make the photo bigger | Now it is a large blur.

? You are building your first voice bot. How do you start?
- Clone the boss's voice | HR would like a word. In the boss's real voice.
- Live, on the main customer number | Brave. The customers will be recording too.
* In steps, so that each part can be tested | Correct. First see where it breaks. Then make it smooth.

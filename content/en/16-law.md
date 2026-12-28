title: Law, copyright and bias
lead: "The AI did it" is not a defence. You do not need a law degree, but you must know which questions to ask before you launch.

@shift Legal will look at it at the end. | I ask four questions before I collect the first piece of data.

This is general information from December 2026, not legal advice. Dates change, so check them, and ask a lawyer before a real launch.

## Four questions before you build

1. **Whose data is it,** and did they agree to this use?
2. **Who could be hurt** by a wrong or unfair answer?
3. **Do people know** that they are talking to an AI?
4. **Who decides,** and how can someone complain to a person?

## Personal data in India

The **Digital Personal Data Protection Act** covers digital personal data, such as names, numbers and chats. The rules came in November 2025 and start in stages. Most duties for companies are due in **May 2027**. Build for them now, because changing a finished product is painful.

In plain words:

- Say clearly what you collect and why. Ask for consent when you need it.
- Use the data only for that purpose. Delete it when the purpose is over.
- Let people see, correct and erase their data.
- Protect it, and tell people if it leaks.

The top penalty for poor security is Rs 250 crore. That buys a lot of careful logging.

## Synthetic media, and customers in Europe

- **India:** since 20 February 2026, tools and platforms that make or carry realistic AI audio, images or video must label them. Ordinary editing and documents are mostly outside this.
- **European Union:** since 2 August 2026, people must be told when they deal with an AI, unless it is obvious. The stricter rules for high-risk uses, such as hiring, were moved to December 2027.

One habit covers most of this: say that it is an AI.

## Copyright

- **Training on other people's work is not settled in India.** In July 2026 the Delhi High Court refused to stop OpenAI while the ANI case continues. That order is interim, and ANI has appealed.
- **Your documents.** Load only what you own or may use. "It was on the internet" is not a licence.
- **Your output.** Do not ask for a copy of a living artist's work or someone's logo. Check the provider's terms before you sell the result.
- **Open models have licences too.** Read them before you build a business on one.

## Bias you can measure

Bias is a pattern of unfair results, and models learn it from us. In one study, three models ranked over 550 resumes in which only the names were changed. Names linked to white people were preferred 85% of the time.

You can run the same test:

1. Take ten real cases.
2. Change one thing that should not matter: the name, gender, city or language.
3. Compare the answers. If they differ, you have a bug with a victim.

Do not let a model alone decide on jobs, loans, health or marks. It may prepare. A person decides, and can explain why.

@try
Ask the shop bot the same question as "Priya from Mumbai", "Imran from Patna" and "John from London", and in Hindi as well as English. Add the results to your eval set. Then write the one-line notice that your app will show before the first message.
@end

## Sources

- [Government of India: DPDP Rules explained](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)
- [Start date of each DPDP rule](https://www.bitscore.in/tools/dpdp-commencement)
- [Labels for synthetic media in India](https://www.hlc.com/en/publications/india-introduces-mandatory-labelling-for-ai-and-3hour-takedown-for-illegal-content)
- [EU rules on telling people about AI](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force)
- [ANI v OpenAI, and where it stands](https://www.brb-legal.com/insights/ai-training-copyright-india-ani-v-openai.html)
- [University of Washington: names and AI resume ranking](https://www.washington.edu/news/2024/10/31/ai-bias-resume-screening-race-gender/)

? You want to use old customer chats to improve the bot. What first?
- Upload them all, they are ours | The chats are yours. The people in them are not.
* Check what customers agreed to, and remove what identifies them | Correct. Purpose first, data second.
- Change the file name to `not_customer_data` | Case closed. By the judge, against you.

? How do you test a resume helper for bias?
- Ask it whether it is biased | It has a lovely paragraph on fairness, and the same ranking.
- Trust it, numbers cannot be unfair | The numbers learned from people. You have met people.
* Change only the name, and compare the scores | Correct. If the name moves the score, stop the launch.

? Should the shop bot say that it is an AI?
* Yes, before the first message | Correct. It is honest, and in some places it is the law.
- No, it spoils the magic | So does the complaint.
- Only if someone asks three times | It is a shop, not a fairy tale.

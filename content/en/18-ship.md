title: Put it online, then watch it
lead: A bot on your laptop has one user, and that user is biased. Today it gets a page, a link and a logbook.

@shift It works on my machine, so it is finished. | It is finished when strangers use it, and I can see where it fails.

## Git in ten minutes

**Git** saves versions of your project. **GitHub** keeps a copy online, and employers look there. These commands cover most days:

- `git init` starts it, once per project.
- `git status` shows what changed. Read it before every commit.
- `git add shop.py` picks a file for the next save.
- `git commit -m "Refuse weak matches"` saves, with a reason.
- `git push` sends it to GitHub.

First create a file named `.gitignore` with these lines, so that secrets and logs never leave your laptop:

`.env`
`.streamlit/secrets.toml`
`log.jsonl`

## Give it a face

**Streamlit** turns a Python file into a web page. Put `app.py` next to `shop.py` and `bot.py`.

@code app.py

Run it with `pip install streamlit` and then `streamlit run app.py`. Look at what is there besides the chat: a notice, a length limit, a daily limit, an error message for humans, and a log without phone numbers.

## Put it online

Streamlit Community Cloud hosts small apps for free.

1. Add a `requirements.txt` with one line: `google-genai`
2. Push the project to GitHub.
3. On [share.streamlit.io](https://share.streamlit.io), choose **Create app**, then your repository and `app.py`.
4. Under **Advanced settings**, paste your key into **Secrets**: `GEMINI_API_KEY = "your-key"`
5. Open the link on your phone, and ask the rudest question that you can think of.

An app from a private repository starts private. You can invite people, or make it public in the settings. Before that, set a spending limit with your model provider. The daily limit in the code starts again whenever the app restarts, so it is only a speed bump.

## Watch it

Software breaks loudly. AI fails politely, in full sentences. So look every week:

- **Refused:** suddenly higher? People ask something new, or the search broke.
- **Errors and slow answers:** the provider, or your code.
- **Cost per question:** creeping up means that your prompts are getting fat.
- **Twenty real answers, read by you.** No number replaces this.

@code watch.py

Files on a free host can vanish when the app restarts. For anything serious, send the log to a database.

## When it goes wrong

- **Keep the last good version.** Going back must take one minute.
- **Have an off switch.** The page then shows a phone number instead of the bot.
- **Run the evals before every release.** Models get replaced too, so run them again on that day.
- **Turn each failure into a test case.** Then it can only surprise you once.

@try
Put your bot online and send it to five people without any instructions. After two days, run `watch.py`. Fix the most common refusal, add it to `evals.py`, and release again. You have just done the whole job once.
@end

## Sources

- [Streamlit: deploy your app](https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/deploy)
- [Streamlit: share your app](https://docs.streamlit.io/deploy/streamlit-community-cloud/share-your-app)

? The bot has been online for a week with no complaints. What do you know?
- It is perfect | Or everyone left after the first answer. Silence is not applause.
* Very little, until you read the logs | Correct. Unhappy users rarely write. They just go.
- Time to add blockchain | Please step away from the keyboard.

? Where does the API key go when the app is online?
* In the host's secrets settings | Correct. Never in the repository, not even "just for now".
- In `app.py`, it is a small project | Small project. Large bill.
- In the commit message, for safety | You have invented the public safe.

? A new version gives worse answers. What is the first step?
- Rewrite the prompt on the live site while customers watch | Theatre, not engineering.
- Wait, perhaps it learns | It does not learn from being live. You do.
* Go back to the last good version | Correct. Stop the harm first. Find the cause second.

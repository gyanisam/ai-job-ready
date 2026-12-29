# Make me job ready for AI

A free applied AI course in English and Hindi. Thirty-five lessons on AI-first thinking, prompting every major model, building and launching a bot, law and bias, LoRA, automation, business use cases, researching a business idea, running a one-person company, a capstone project, getting hired and apps for program managers, with working Python code and a quiz that roasts wrong answers. Plus a 12-week plan and a glossary.

- `content/en` and `content/hi`: the lessons. Edit these.
- `pages/en` and `pages/hi`: the study plan, the glossary and the program manager's desk. `desk.json` holds the words of the desk, and `docs/assets/desk.js` is its code.
- `docs/`: the finished site that GitHub Pages serves.
- `docs/code`: the Python files that the lessons show.

Every file in `docs/code` needs a line in `USES` in `build.mjs`, saying what it is worth to a business.

After editing a lesson, rebuild with `node build.mjs` (Node 18 or later, nothing to install).

To preview: `cd docs && python3 -m http.server`, then open http://localhost:8000.

To publish: Settings, Pages, Deploy from a branch, `main`, `/docs`. Pages from a private repository needs a paid GitHub plan.

Fonts: Mukta and Kalam, under the SIL Open Font License (see `docs/assets/fonts`).

Lesson text can use `{{slug}}` for another lesson's number, `@shift old | new`, `@demo name`, `@code file`, `@uses`, `@try`, `@card`, `@desk`, and `@term word | meaning | slug`.

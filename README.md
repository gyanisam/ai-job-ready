# Make me job ready for AI

A free applied AI course in English and Hindi. Twenty-four lessons on AI-first thinking, prompting every major model, building, LoRA, business use cases, running a one-person company, and getting hired, with working Python code and a quiz that roasts wrong answers.

- `content/en` and `content/hi`: the lessons. Edit these.
- `docs/`: the finished site that GitHub Pages serves.
- `docs/code`: the Python files that the lessons show.

Every file in `docs/code` needs a line in `USES` in `build.mjs`, saying what it is worth to a business.

After editing a lesson, rebuild with `node build.mjs` (Node 18 or later, nothing to install).

To preview: `cd docs && python3 -m http.server`, then open http://localhost:8000.

To publish: Settings, Pages, Deploy from a branch, `main`, `/docs`. Pages from a private repository needs a paid GitHub plan.

Fonts: Mukta and Kalam, under the SIL Open Font License (see `docs/assets/fonts`).

Lesson text can use `{{slug}}` for another lesson's number, `@shift old | new`, `@demo name`, `@code file`, `@uses`, `@try`, and `@card`.

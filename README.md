# Make me job ready for AI

A free applied AI course in English and Hindi. Eleven lessons, working Python code, and a quiz that roasts wrong answers.

- `content/en` and `content/hi`: the lessons. Edit these.
- `docs/`: the finished site that GitHub Pages serves.
- `docs/code`: the Python files that the lessons show.

After editing a lesson, rebuild with `node build.mjs` (Node 18 or later, nothing to install).

To preview: `cd docs && python3 -m http.server`, then open http://localhost:8000.

To publish: Settings, Pages, Deploy from a branch, `main`, `/docs`.

Fonts: Mukta and Kalam, under the SIL Open Font License (see `docs/assets/fonts`).

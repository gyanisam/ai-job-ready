"use strict";
const { ui, demo, shop } = JSON.parse(document.getElementById("data").textContent);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const fill = (text, values) => text.replace(/\{(\w)\}/g, (_, key) => values[key]);

/* Saved state. The site still works if the browser blocks storage. */
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* not saved */ } },
};
let answers = {};
try { answers = JSON.parse(store.get("answers")) || {}; } catch { /* start fresh */ }

store.set("lang", document.body.dataset.lang);

/* Quiz. answers[lesson][question] is 1 or 0 for the first choice. */
const QUESTIONS = 3;
const marksOf = (slug) => {
  const given = Object.values(answers[slug] || {});
  return { done: given.length === QUESTIONS, score: given.reduce((a, b) => a + b, 0) };
};

function showMarks() {
  for (const cell of $$("[data-marks]")) {
    const { done, score } = marksOf(cell.dataset.marks);
    cell.textContent = done ? `${score}/${QUESTIONS}` : "";
  }
}

function mark(question, option) {
  for (const other of $$(".opt", question)) other.setAttribute("aria-pressed", other === option);
  option.classList.add("seen");
  const pen = $(".pen", question);
  pen.replaceChildren(option.dataset.note);
  // The cross is only visible, so say it for screen readers too.
  if (option.dataset.right === "0") pen.prepend(el("span", { className: "sr", textContent: `${ui.wrong}. ` }));
}

function showTotal(sheet) {
  const { done, score } = marksOf(sheet.dataset.quiz);
  $("[data-total]", sheet).textContent = done ? ui[`s${score}`] : "";
  $("[data-clear]", sheet).hidden = !answers[sheet.dataset.quiz];
}

for (const question of $$(".q")) {
  question.addEventListener("click", (event) => {
    const option = event.target.closest(".opt");
    if (!option) return;
    mark(question, option);
    const sheet = question.closest("[data-quiz]");
    if (!sheet) return;
    const given = (answers[sheet.dataset.quiz] ??= {});
    given[question.dataset.q] ??= Number(option.dataset.right);
    store.set("answers", JSON.stringify(answers));
    showTotal(sheet);
    showMarks();
  });
}

for (const sheet of $$("[data-quiz]")) {
  showTotal(sheet);
  $("[data-clear]", sheet).addEventListener("click", () => {
    delete answers[sheet.dataset.quiz];
    store.set("answers", JSON.stringify(answers));
    for (const option of $$(".opt", sheet)) { option.classList.remove("seen"); option.removeAttribute("aria-pressed"); }
    for (const pen of $$(".pen", sheet)) pen.textContent = "";
    showTotal(sheet);
    showMarks();
    $(".opt", sheet).focus();
  });
}
showMarks();

/* The home button continues at the first unfinished lesson. */
const go = $("#go");
if (go) {
  const lessons = $$(".ledger li").map((li) => li.dataset.lesson);
  const at = lessons.findIndex((slug) => !marksOf(slug).done);
  if (at > 0) { go.href = `${lessons[at]}.html`; go.textContent = `${ui.resume} ${at + 1}`; }
}

/* On small screens the lesson list starts closed. */
const side = $(".side details");
if (side && !matchMedia("(min-width:62rem)").matches) side.open = false;

for (const button of $$("[data-copy]")) {
  if (!navigator.clipboard) continue;
  button.hidden = false;
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("code", button.closest("figure")).textContent); } catch { return; }
    button.textContent = ui.copied;
    setTimeout(() => { button.textContent = label; }, 1800);
  });
}

/* Demos. The search follows docs/code/shop.py line by line. */
const words = (text) => new Set((text.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !shop.common.includes(w)));
function search(question) {
  const asked = words(question);
  const scores = Object.entries(shop.policies).map(([name, text]) => {
    const has = words(text);
    return { name, text, score: [...asked].filter((w) => has.has(w)).length };
  });
  return { scores, best: scores.reduce((a, b) => (b.score > a.score ? b : a)) };
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const demos = {
  next(root, t) {
    const base = [["7", 0.46], ["30", 0.24], ["14", 0.17], ["15", 0.09], ["90", 0.04]];
    let probs = [];
    const say = el("p", { className: "say" });
    say.setAttribute("aria-live", "polite");
    const speak = (token) => say.replaceChildren(`${t.stem} `, el("b", { textContent: token }), ` ${t.unit}`);
    const bars = el("div");
    const value = el("span");
    const range = el("input", { type: "range", min: 0.1, max: 2, step: 0.1, value: 1, id: "temp" });
    const draw = () => {
      const heat = Number(range.value);
      const raw = base.map(([, p]) => p ** (1 / heat));
      const sum = raw.reduce((a, b) => a + b);
      probs = raw.map((p) => p / sum);
      value.textContent = heat.toFixed(1);
      bars.replaceChildren(...base.map(([token], i) => {
        const bar = el("i");
        bar.style.width = `${probs[i] * 100}%`;
        return el("div", { className: "prob" }, el("span", { textContent: token }), bar, el("b", { textContent: `${Math.round(probs[i] * 100)}%` }));
      }));
    };
    range.addEventListener("input", draw);
    const button = el("button", { type: "button", textContent: t.go });
    button.addEventListener("click", () => {
      let dice = Math.random();
      const i = probs.findIndex((p) => (dice -= p) < 0);
      speak(base[i < 0 ? 0 : i][0]);
    });
    root.append(say, bars, el("label", { htmlFor: "temp" }, `${t.temp}: `, value), range, button, el("small", { textContent: t.note }));
    speak("___");
    draw();
  },

  retrieve(root, t) {
    const input = el("input", { type: "text", id: "ask", value: t.value, lang: "en", autocomplete: "off" });
    const list = el("ul");
    const result = el("p");
    result.setAttribute("aria-live", "polite");
    const run = () => {
      const { scores, best } = search(input.value);
      list.replaceChildren(...scores.map((s) => el("li", { className: best.score && s === best ? "best" : "" }, `${s.name} (${t.score}: ${s.score})`, el("span", { textContent: s.text, lang: "en" }))));
      result.replaceChildren(...(best.score ? [el("b", { textContent: `${t.found}: ` }), best.text] : [t.none]));
      result.className = best.score ? "" : "bad";
    };
    input.addEventListener("input", run);
    const tries = el("div", { className: "tries", lang: "en" }, ...t.tries.map((text) => {
      const button = el("button", { type: "button", textContent: text });
      button.addEventListener("click", () => { input.value = text; run(); });
      return button;
    }));
    root.append(el("label", { htmlFor: "ask", textContent: t.label }), input, tries, result, list);
    run();
  },

  strict(root, t) {
    const range = el("input", { type: "range", min: 0, max: 3, step: 1, value: 0, id: "strict" });
    const value = el("span");
    const total = el("p", { className: "say" });
    total.setAttribute("aria-live", "polite");
    const list = el("ul");
    const draw = () => {
      const min = Number(range.value);
      const count = { r: 0, w: 0, m: 0 };
      value.textContent = min;
      list.replaceChildren(...shop.cases.map(([question, expected]) => {
        const { best } = search(question);
        const got = best.score >= min ? best.name : null;
        const kind = got === expected ? "r" : got ? "w" : "m";
        count[kind]++;
        const label = { r: ["ok", t.ok], w: ["bad", t.bad], m: ["miss", t.miss] }[kind];
        return el("li", {}, el("div", { textContent: question, lang: "en" }), el("b", { className: label[0], textContent: label[1] }), el("span", { textContent: got ? `${t.answered} ${got}` : t.refused }));
      }));
      total.textContent = fill(t.sum, count);
    };
    range.addEventListener("input", draw);
    root.append(el("label", { htmlFor: "strict" }, `${t.label}: `, value), range, total, list);
    draw();
  },

  cost(root, t) {
    const start = { q: 500, i: 1500, o: 200, pi: 0.5, po: 2 };
    const inputs = {};
    const out = el("p", { className: "say" });
    out.setAttribute("aria-live", "polite");
    const draw = () => {
      const v = Object.fromEntries(Object.keys(start).map((k) => [k, Math.max(0, Number(inputs[k].value) || 0)]));
      const cost = (v.q * 30 * (v.i * v.pi + v.o * v.po)) / 1e6;
      out.replaceChildren(`${t.out}: `, el("b", { textContent: cost.toLocaleString("en-IN", { maximumFractionDigits: 2 }) }));
    };
    const fields = el("div", { className: "fields" }, ...Object.keys(start).map((k) => {
      inputs[k] = el("input", { type: "number", min: 0, step: "any", value: start[k], id: `cost-${k}`, inputMode: "decimal" });
      inputs[k].addEventListener("input", draw);
      return el("div", {}, el("label", { htmlFor: `cost-${k}`, textContent: t[k] }), inputs[k]);
    }));
    root.append(fields, out, el("small", { textContent: t.note }));
    draw();
  },
};
for (const root of $$("[data-demo]")) demos[root.dataset.demo](root, demo[root.dataset.demo]);

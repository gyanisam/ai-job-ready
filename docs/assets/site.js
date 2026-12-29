"use strict";
const { ui, demo, shop } = JSON.parse(document.getElementById("data").textContent);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const LOCALE = document.body.dataset.lang === "hi" ? "en-IN" : "en-US";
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
  const lessons = $$(".ledger [data-lesson]").map((li) => li.dataset.lesson);
  const at = lessons.findIndex((slug) => !marksOf(slug).done);
  if (at > 0) { go.href = `${lessons[at]}.html`; go.textContent = `${ui.resume} ${at + 1}`; }
}

/* On small screens the lesson list starts closed. */
const side = $(".side details");
if (side && !matchMedia("(min-width:62rem)").matches) side.open = false;

/* On large screens the list scrolls by itself, so show the current lesson in it. */
const here = $(".side [aria-current]");
if (side?.open && here) {
  const box = side.parentElement;
  box.scrollTop = here.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2;
}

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
  prompt(root, t) {
    const boxes = Object.fromEntries(t.fields.map(([key]) => [key, el("textarea", { id: `prompt-${key}`, rows: 2, value: t.start[key] })]));
    const tag = (name, text) => text && `<${name}>\n${text}\n</${name}>`;
    const head = (name, text) => text && `# ${name}\n${text}`;
    const join = (...parts) => parts.filter(Boolean).join("\n\n");
    const lines = (...parts) => parts.filter(Boolean).join("\n");
    // Each family gets a list of [message, text].
    const pack = {
      claude: (v) => [["system", v.role], ["user", join(tag("facts", v.facts), v.example && tag("examples", tag("example", v.example)), tag("rules", lines(v.limits, v.format)), v.task)]],
      gpt: (v) => [["developer", join(head("Identity", v.role), head("Instructions", lines(v.limits, v.format)), head("Examples", v.example), head("Context", v.facts))], ["user", v.task]],
      gemini: (v) => [["system instruction", join(lines(v.role, v.limits, v.format), tag("example", v.example))], ["user", join(tag("context", v.facts), v.task && lines(v.facts && t.above, v.task))]],
      open: (v) => [["system", join(v.role, v.facts, lines(v.limits, v.format), v.example)], ["user", v.task]],
    };
    const out = el("pre", { tabIndex: 0 });
    const why = el("p", { className: "say" });
    const missing = el("p", { className: "bad" });
    missing.setAttribute("aria-live", "polite");
    let family = "claude";
    const draw = () => {
      const v = Object.fromEntries(Object.entries(boxes).map(([key, box]) => [key, box.value.trim()]));
      const messages = pack[family](v).filter(([, text]) => text);
      out.textContent = family === "open"
        ? `messages = ${JSON.stringify(messages.map(([role, content]) => ({ role, content })), null, 2)}\ntokenizer.apply_chat_template(messages, add_generation_prompt=True)`
        : messages.map(([role, text]) => `[${role}]\n${text}`).join("\n\n");
      why.textContent = t.why[family];
      missing.replaceChildren(...t.fields.filter(([key]) => !v[key]).map(([key, label]) => el("span", { textContent: `${t.missing}: ${label}. (${t.costs[key]})` })));
      missing.hidden = !missing.childElementCount;
      for (const button of buttons) button.setAttribute("aria-pressed", button.dataset.family === family);
    };
    const buttons = Object.entries(t.families).map(([key, name]) => {
      const button = el("button", { type: "button", textContent: name });
      button.dataset.family = key;
      button.addEventListener("click", () => { family = key; draw(); });
      return button;
    });
    const fields = t.fields.map(([key, label]) => {
      boxes[key].addEventListener("input", draw);
      return el("div", {}, el("label", { htmlFor: boxes[key].id, textContent: label }), boxes[key]);
    });
    const copy = el("button", { type: "button", textContent: t.copy, hidden: !navigator.clipboard });
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(out.textContent); } catch { return; }
      copy.textContent = t.copied;
      setTimeout(() => { copy.textContent = t.copy; }, 1800);
    });
    root.append(el("div", { className: "fields" }, ...fields), el("p", { className: "label", textContent: t.family }), el("div", { className: "tries" }, ...buttons), why, missing, out, copy);
    draw();
  },

  solo(root, t) {
    const start = { clients: 4, price: 8000, hours: 14, other: 50, tools: 4000 };
    const inputs = {};
    const out = el("ul");
    out.setAttribute("aria-live", "polite");
    const busy = el("p", { className: "bad", textContent: t.busy });
    const money = (x) => Math.round(x).toLocaleString(LOCALE);
    const draw = () => {
      const v = Object.fromEntries(Object.keys(start).map((k) => [k, Math.max(0, Number(inputs[k].value) || 0)]));
      const left = v.clients * v.price - v.tools;
      const lose = Math.max(0, v.clients - 1) * v.price - v.tools;
      const hours = v.clients * v.hours + v.other;
      const line = (label, value, bad) => el("li", {}, `${label}: `, el("b", { textContent: value, className: bad ? "bad" : "" }));
      out.replaceChildren(
        line(t.left, money(left), left <= 0),
        line(t.total, Math.round(hours)),
        line(t.perHour, hours ? money(left / hours) : "0", left <= 0),
        line(t.lose, money(lose), lose <= 0),
      );
      busy.hidden = hours <= 180;
    };
    const fields = el("div", { className: "fields" }, ...Object.keys(start).map((k) => {
      inputs[k] = el("input", { type: "number", min: 0, step: "any", value: start[k], id: `solo-${k}`, inputMode: "decimal" });
      inputs[k].addEventListener("input", draw);
      return el("div", {}, el("label", { htmlFor: `solo-${k}`, textContent: t[k] }), inputs[k]);
    }));
    root.append(fields, out, busy, el("small", { textContent: t.note }));
    draw();
  },

  mock(root, t) {
    const cards = $$("article details");
    let queue = [];
    let card;
    const ask = el("p", { className: "say" });
    ask.setAttribute("aria-live", "polite");
    const show = el("button", { type: "button", textContent: t.show, hidden: true });
    const go = el("button", { type: "button", textContent: t.go });
    go.addEventListener("click", () => {
      // Every question comes once before any comes again.
      if (!queue.length) queue = cards.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(([, c]) => c);
      card = queue.pop();
      card.open = false;
      ask.textContent = $("summary", card).textContent;
      go.textContent = t.again;
      show.hidden = false;
    });
    show.addEventListener("click", () => {
      card.open = true;
      $("summary", card).focus();
      card.scrollIntoView({ block: "center" });
    });
    root.append(el("p", { className: "label", textContent: t.label }), ask, el("div", { className: "tries" }, go, show));
  },

  fit(root, t) {
    const answers = [null, null, null, null];
    const verdict = el("p", { className: "say" });
    const why = el("p");
    const out = el("div", { className: "verdict" }, verdict, why);
    out.setAttribute("aria-live", "polite");
    const draw = () => {
      const [rule, facts, check, cheap] = answers;
      // The first question that settles the matter wins, so later ones may stay open.
      const key = rule ? "rule" : rule === null || facts === null ? null : !facts ? "facts" : check === null ? null : !check ? "check" : cheap === null ? null : cheap ? "full" : "draft";
      verdict.textContent = key ? t.out[key][0] : "";
      why.textContent = key ? t.out[key][1] : "";
      out.hidden = !key;
    };
    const rows = t.qs.map((q, i) => el("fieldset", {}, el("legend", { textContent: q }), ...[[true, t.yes], [false, t.no]].map(([value, label]) => {
      const input = el("input", { type: "radio", name: `fit${i}`, id: `fit${i}${value}` });
      input.addEventListener("change", () => { answers[i] = value; draw(); });
      return el("label", { htmlFor: input.id }, input, ` ${label}`);
    })));
    root.append(el("label", { htmlFor: "fit-name", textContent: t.name }), el("input", { type: "text", id: "fit-name", placeholder: t.ph, autocomplete: "off" }), ...rows, out);
    draw();
  },

  memory(root, t) {
    const size = el("input", { type: "range", min: 1, max: 70, step: 1, value: 8, id: "mem-size" });
    const shown = el("span");
    const bits = el("select", { id: "mem-bits" }, ...[16, 8, 4].map((b) => el("option", { value: b, textContent: b })));
    bits.value = "4";
    const out = el("p", { className: "say" });
    out.setAttribute("aria-live", "polite");
    const draw = () => {
      shown.textContent = `${size.value}B`;
      const gb = (size.value * bits.value) / 8;
      out.replaceChildren(`${t.out} `, el("b", { textContent: `${Number(gb.toFixed(1))} GB` }));
    };
    size.addEventListener("input", draw);
    bits.addEventListener("change", draw);
    root.append(el("label", { htmlFor: "mem-size" }, `${t.size}: `, shown), size, el("label", { htmlFor: "mem-bits", textContent: t.bits }), bits, out, el("small", { textContent: t.note }));
    draw();
  },

  lora(root, t) {
    const ranks = [1, 2, 4, 8, 16, 32, 64, 128];
    const width = el("select", { id: "lora-width" }, ...[1024, 2048, 4096].map((w) => el("option", { value: w, textContent: `${w} × ${w}` })));
    width.value = "4096";
    const rank = el("input", { type: "range", min: 0, max: ranks.length - 1, step: 1, value: 4, id: "lora-rank" });
    const shown = el("span");
    const out = el("div");
    out.setAttribute("aria-live", "polite");
    const line = (label, count, share) => {
      const bar = el("i");
      bar.style.width = `${share}%`;
      return el("div", { className: "count" }, el("span", { textContent: label }), el("b", { textContent: count.toLocaleString(LOCALE) }), bar);
    };
    const draw = () => {
      const d = Number(width.value);
      const r = ranks[rank.value];
      const share = (2 * d * r * 100) / (d * d);
      shown.textContent = r;
      out.replaceChildren(line(t.full, d * d, 100), line(`${t.lora} (${Number(share.toFixed(2))}% ${t.share})`, 2 * d * r, share));
    };
    width.addEventListener("change", draw);
    rank.addEventListener("input", draw);
    root.append(el("label", { htmlFor: "lora-width", textContent: t.width }), width, el("label", { htmlFor: "lora-rank" }, `${t.rank}: `, shown), rank, out, el("small", { textContent: t.note }));
    draw();
  },

  route(root, t) {
    const out = el("div", { className: "verdict", hidden: true });
    out.setAttribute("aria-live", "polite");
    const buttons = t.opts.map(([problem, fix, why]) => {
      const button = el("button", { type: "button", textContent: problem });
      button.addEventListener("click", () => {
        for (const other of buttons) other.setAttribute("aria-pressed", other === button);
        out.hidden = false;
        out.replaceChildren(el("p", { className: "say", textContent: fix }), el("p", { textContent: why }));
      });
      return button;
    });
    root.append(el("p", { className: "label", textContent: t.ask }), el("div", { className: "choices" }, ...buttons), out);
  },

  value(root, t) {
    const start = { n: 2000, min: 6, rate: 300, share: 60, check: 1, run: 3000, setup: 60000 };
    const inputs = {};
    const out = el("ul");
    out.setAttribute("aria-live", "polite");
    const money = (x) => Math.round(x).toLocaleString(LOCALE);
    const draw = () => {
      const v = Object.fromEntries(Object.keys(start).map((k) => [k, Math.max(0, Number(inputs[k].value) || 0)]));
      const today = (v.n * v.min * v.rate) / 60;
      const cost = (percent) => {
        const share = Math.min(percent, 100) / 100;
        return (v.n * (share * v.check + (1 - share) * v.min) * v.rate) / 60 + v.run;
      };
      const gain = today - cost(v.share);
      const half = today - cost(Math.min(v.share, 100) / 2);
      const line = (label, value, bad) => el("li", {}, `${label}: `, el("b", { textContent: value, className: bad ? "bad" : "" }));
      out.replaceChildren(
        line(t.today, money(today)),
        line(t.after, money(cost(v.share))),
        line(t.gain, money(gain), gain <= 0),
        line(t.back, gain > 0 ? (v.setup / gain).toFixed(1) : t.never, gain <= 0),
        line(t.half, money(half), half <= 0),
      );
    };
    const fields = el("div", { className: "fields" }, ...Object.keys(start).map((k) => {
      inputs[k] = el("input", { type: "number", min: 0, step: "any", value: start[k], id: `value-${k}`, inputMode: "decimal" });
      inputs[k].addEventListener("input", draw);
      return el("div", {}, el("label", { htmlFor: `value-${k}`, textContent: t[k] }), inputs[k]);
    }));
    root.append(fields, out, el("small", { textContent: t.note }));
    draw();
  },

  research(root, t) {
    const boxes = Object.fromEntries(t.fields.map(([key, , value]) => [key, el("textarea", { id: `research-${key}`, rows: 2, value })]));
    const out = el("pre", { tabIndex: 0 });
    let step = 0;
    const draw = () => {
      out.textContent = t.prompts[step][1].replace(/\{(\w+)\}/g, (_, key) => boxes[key].value.trim() || "...");
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === step));
    };
    const buttons = t.prompts.map(([name], i) => {
      const button = el("button", { type: "button", textContent: name });
      button.addEventListener("click", () => { step = i; draw(); });
      return button;
    });
    const fields = t.fields.map(([key, label]) => {
      boxes[key].addEventListener("input", draw);
      return el("div", {}, el("label", { htmlFor: boxes[key].id, textContent: label }), boxes[key]);
    });
    const copy = el("button", { type: "button", textContent: t.copy, hidden: !navigator.clipboard });
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(out.textContent); } catch { return; }
      copy.textContent = t.copied;
      setTimeout(() => { copy.textContent = t.copy; }, 1800);
    });
    root.append(el("div", { className: "fields" }, ...fields), el("p", { className: "label", textContent: t.steps }), el("div", { className: "tries" }, ...buttons), out, copy);
    draw();
  },

  canvas(root, t) {
    let saved = {};
    try { saved = JSON.parse(store.get("canvas")) || {}; } catch { /* start empty */ }
    const boxes = t.fields.map(([key, label]) => {
      const box = el("textarea", { id: `canvas-${key}`, rows: 3, value: saved[key] || "" });
      box.addEventListener("input", () => { saved[key] = box.value; store.set("canvas", JSON.stringify(saved)); });
      return el("div", {}, el("label", { htmlFor: box.id, textContent: label }), box);
    });
    root.append(...boxes);
    if (!navigator.clipboard) return;
    const button = el("button", { type: "button", textContent: t.copy });
    button.addEventListener("click", async () => {
      const text = [t.title, ...t.fields.map(([key, label]) => `${label}\n${saved[key] || ""}`)].join("\n\n");
      try { await navigator.clipboard.writeText(text); } catch { return; }
      button.textContent = t.copied;
      setTimeout(() => { button.textContent = t.copy; }, 1800);
    });
    root.append(button);
  },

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

  score(root, t) {
    let saved = [];
    try { saved = JSON.parse(store.get("score")) || []; } catch { /* start empty */ }
    const out = el("p", { className: "say" });
    out.setAttribute("aria-live", "polite");
    const draw = () => {
      const got = t.items.filter((_, i) => saved[i]).length;
      const step = got === t.items.length ? 4 : Math.min(3, Math.floor(got / 3));
      out.replaceChildren(`${t.out}: `, el("b", { textContent: `${got}/${t.items.length}` }), ` ${t.notes[step]}`);
    };
    const rows = t.items.map((text, i) => {
      const box = el("input", { type: "checkbox", checked: Boolean(saved[i]) });
      box.addEventListener("change", () => { saved[i] = box.checked; store.set("score", JSON.stringify(saved)); draw(); });
      return el("li", {}, el("label", { className: "tick-row" }, box, el("span", { textContent: text })));
    });
    root.append(el("ul", {}, ...rows), out, el("small", { textContent: t.note }));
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
      out.replaceChildren(`${t.out}: `, el("b", { textContent: cost.toLocaleString(LOCALE, { maximumFractionDigits: 2 }) }));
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

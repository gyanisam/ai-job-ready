"use strict";
/* The program manager's desk: one plan and five small apps. Loaded after site.js, only on desk.html.
   Rules, dates and checks are plain code. AI only writes or reads text, and its answers are checked here. */
{
const t = JSON.parse($("#desk-data").textContent);
const root = $("#desk");
const DAY = 864e5;
const put = (text, values = {}) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all).replace(/\b1 days\b/g, "1 day");

/* Dates are whole days, kept as a number of days since 1970, so time zones cannot shift them. */
const now = new Date();
const TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;
const iso = (day) => new Date(day * DAY).toISOString().slice(0, 10);
const dayOf = (text) => { const ms = Date.parse(text); return Number.isNaN(ms) ? TODAY : ms / DAY; };
const nice = (day) => new Date(day * DAY).toLocaleDateString(document.body.dataset.lang === "hi" ? "hi-IN-u-nu-latn" : "en-GB", { day: "numeric", month: document.body.dataset.lang === "hi" ? "long" : "short", timeZone: "UTC" });

/* The plan */
const samplePlan = () => ({
  name: t.sample.name, start: TODAY - 30, target: TODAY + 24,
  items: t.sample.items.map(([id, name, owner, days, after, colour, done, updated]) => ({ id, name, owner, days, after, colour, done, updated: TODAY - updated })),
});
let plan;
try { plan = JSON.parse(store.get("desk")); } catch { /* use the sample */ }
if (!plan?.items) plan = samplePlan();
const save = () => store.set("desk", JSON.stringify(plan));
const find = (id) => plan.items.find((item) => item.id === id);
const nameOf = (item) => item.name.trim() || t.noName;

/** Start and end of every item. `from` is the earliest start of one item, if it has one. Work that is not done cannot end before today. `slips` adds days: {id: days}. */
function schedule(slips = {}, honest = true) {
  const dates = {};
  const visit = (item) => {
    if (dates[item.id]) return dates[item.id];
    const before = item.after.map(find).filter(Boolean).map((other) => visit(other).end);
    const start = Math.max(plan.start, item.from ?? plan.start, ...before);
    let end = start + item.days;
    if (honest) end = item.done ? Math.min(end, Math.max(TODAY, start)) : Math.max(end, TODAY);
    return (dates[item.id] = { start, end: end + (item.done ? 0 : slips[item.id] || 0) });
  };
  plan.items.forEach(visit);
  return dates;
}
const finish = (dates) => Math.max(plan.start, ...Object.values(dates).map((d) => d.end));
const dependsOn = (item, id) => item.after.some((other) => other === id || (find(other) && dependsOn(find(other), id)));

/** What the facts say, whatever the colour says. */
function problems() {
  const planned = schedule({}, false);
  const late = (item) => (item.done ? 0 : Math.max(0, TODAY - planned[item.id].end));
  const found = [];
  for (const item of plan.items.filter((i) => !i.done)) {
    const add = (kind, values) => found.push({ kind, item, n: values.n, text: put(t.problem[kind], { name: nameOf(item), ...values }), ask: put(t.ask[kind], { name: nameOf(item), ...values }) });
    if (late(item) && item.colour !== "red") add("late", { n: late(item), colour: t.colours[item.colour] });
    const blocker = item.after.map(find).find((other) => other && !other.done && (late(other) || other.colour === "red"));
    if (blocker && item.colour === "green") add("blocked", { other: nameOf(blocker) });
    if (!item.owner.trim()) add("owner", {});
    if (TODAY - item.updated >= 14) add("silent", { n: TODAY - item.updated });
  }
  const over = finish(schedule()) - plan.target;
  if (over > 0) found.unshift({ kind: "target", text: put(t.problem.target, { n: over }), ask: put(t.ask.target, { n: over, date: nice(plan.target) }) });
  return found;
}

/* AI. In the Claude preview the page around this one can ask Claude. Everywhere else, people copy and paste. */
let live = false;
const waiting = new Map();
addEventListener("message", (event) => {
  if (event.source !== parent || parent === window || !event.data?.ai) return;
  if (event.data.ai === "ready") { live = true; for (const button of $$("[data-ai]", root)) button.hidden = false; return; }
  const wait = waiting.get(event.data.id);
  waiting.delete(event.data.id);
  if (event.data.text) wait?.resolve(event.data.text); else wait?.reject(new Error(event.data.error || "failed"));
});
if (parent !== window) parent.postMessage({ ai: "hello" }, "*");
let calls = 0;
const askClaude = (prompt) => new Promise((resolve, reject) => {
  const id = ++calls;
  waiting.set(id, { resolve, reject });
  parent.postMessage({ ai: "ask", id, prompt }, "*");
});

const button = (text, onclick, props = {}) => el("button", { type: "button", textContent: text, onclick, ...props });
function copyButton(getText, label = t.copy) {
  const node = button(label, async () => {
    try { await navigator.clipboard.writeText(getText()); } catch { node.textContent = t.copyFailed; return; }
    node.textContent = t.copied;
    setTimeout(() => { node.textContent = label; }, 1800);
  });
  return node;
}
const field = (label, control) => el("label", { className: "f" }, el("span", { textContent: label }), control);
const pick = (options, value, onchange) => {
  const node = el("select", {}, ...options.map(([v, text]) => el("option", { value: v, textContent: text })));
  node.value = value;
  node.addEventListener("change", () => onchange(node.value));
  return node;
};
const say = (text, className = "say") => el("p", { className, textContent: text });

/** One button that asks Claude, plus copy and paste for any other assistant. `use(text)` may throw if the answer is unusable. */
function aiBox(label, makePrompt, use) {
  const status = el("p", { className: "status" });
  status.setAttribute("aria-live", "polite");
  const take = (text) => { try { use(text); status.textContent = ""; } catch { status.textContent = t.ai.unusable; } };
  const ask = button(label, async () => {
    const prompt = makePrompt();
    if (!prompt) { status.textContent = t.ai.empty; return; }
    ask.disabled = true;
    status.textContent = t.ai.thinking;
    try { take(await askClaude(prompt)); } catch (error) {
      status.textContent = error.message === "rate_limited" ? t.ai.limit : t.ai.failed;
    }
    ask.disabled = false;
  }, { className: "main", hidden: !live });
  ask.dataset.ai = "";
  const answer = el("textarea", { rows: 3 });
  const other = el("details", { className: "other" }, el("summary", { textContent: t.ai.other }),
    el("p", { textContent: t.ai.how }), copyButton(() => makePrompt() || t.ai.empty, t.ai.copyPrompt),
    field(t.ai.paste, answer), button(t.ai.use, () => { if (answer.value.trim()) take(answer.value); }));
  return el("div", { className: "ai" }, ask, status, other, el("small", { textContent: t.ai.privacy }));
}
function readJson(text) {
  const from = text.search(/[[{]/);
  const to = Math.max(text.lastIndexOf("]"), text.lastIndexOf("}"));
  return JSON.parse(text.slice(from, to + 1));
}

/* Facts in words. The weekly update and the tough room both start from here. */
function facts(forClient = false) {
  const dates = schedule();
  const planned = schedule({}, false);
  const end = finish(dates);
  const lines = [put(t.facts.head, { name: plan.name, today: nice(TODAY) }), put(t.facts.finish, { date: nice(end), target: nice(plan.target) })];
  const row = (item) => `- ${nameOf(item)}${forClient || !item.owner.trim() ? "" : ` (${item.owner.trim()})`}`;
  const done = plan.items.filter((i) => i.done);
  const open = plan.items.filter((i) => !i.done);
  const running = open.filter((i) => dates[i.id].start <= TODAY);
  const next = open.filter((i) => dates[i.id].start > TODAY);
  if (done.length) lines.push("", t.facts.done, ...done.map(row));
  if (running.length) lines.push("", t.facts.running, ...running.map((i) => `${row(i)}: ${planned[i.id].end < TODAY ? put(t.facts.due, { date: nice(planned[i.id].end) }) : put(t.facts.until, { date: nice(dates[i.id].end) })}`));
  if (next.length) lines.push("", t.facts.next, ...next.map((i) => `${row(i)}: ${put(t.facts.from, { date: nice(dates[i.id].start) })}`));
  const trouble = problems().filter((p) => !forClient || p.kind === "late" || p.kind === "target");
  if (trouble.length) lines.push("", t.facts.trouble, ...trouble.map((p) => `- ${forClient && p.item ? put(t.facts.lateClient, { name: nameOf(p.item), n: p.n }) : p.text}`));
  return lines.join("\n");
}
const latin = (text) => text.replace(/[०-९]/g, (d) => "०१२३४५६७८९".indexOf(d));
const numbersIn = (text) => new Set((latin(text).match(/\d+/g) || []).map(Number));

const apps = {
  plan(box) {
    const date = (key) => {
      const node = el("input", { type: "date", value: iso(plan[key]) });
      node.addEventListener("change", () => { if (node.value) { plan[key] = dayOf(node.value); save(); } });
      return node;
    };
    const title = el("input", { type: "text", value: plan.name });
    title.addEventListener("input", () => { plan.name = title.value; save(); });
    const list = el("div");
    const drawList = (openId) => list.replaceChildren(...plan.items.map((item) => {
      const heading = el("summary");
      const label = () => { heading.replaceChildren(el("i", { className: `dot ${item.done ? "done" : item.colour}` }), el("span", { textContent: nameOf(item) }), el("small", { textContent: item.done ? t.done : t.colours[item.colour] })); };
      label();
      const text = (key) => { const node = el("input", { type: "text", value: item[key] }); node.addEventListener("input", () => { item[key] = node.value; label(); save(); }); return node; };
      const days = el("input", { type: "number", min: 1, max: 999, value: item.days, inputMode: "numeric" });
      days.addEventListener("input", () => { item.days = Math.min(999, Math.max(1, Math.round(Number(days.value)) || 1)); save(); });
      const updated = el("input", { type: "date", value: iso(item.updated), max: iso(TODAY) });
      updated.addEventListener("change", () => { if (updated.value) { item.updated = dayOf(updated.value); save(); } });
      const from = el("input", { type: "date", value: iso(item.from ?? plan.start) });
      from.addEventListener("change", () => { if (from.value) { item.from = dayOf(from.value); save(); } });
      const done = el("input", { type: "checkbox", checked: item.done });
      done.addEventListener("change", () => { item.done = done.checked; label(); save(); });
      const others = plan.items.filter((other) => other !== item && !dependsOn(other, item.id));
      const after = el("fieldset", {}, el("legend", { textContent: t.plan.after }), ...others.map((other) => {
        const tick = el("input", { type: "checkbox", checked: item.after.includes(other.id) });
        // Redraw, because this changes what the other items may wait for without going in a circle.
        tick.addEventListener("change", () => { item.after = tick.checked ? [...item.after, other.id] : item.after.filter((id) => id !== other.id); save(); drawList(item.id); });
        return el("label", { className: "tick-row" }, tick, el("span", { textContent: nameOf(other) }));
      }));
      const remove = button(t.plan.remove, () => { const was = schedule({}, false); plan.items = plan.items.filter((other) => other !== item); 
        // Work that waited for this one keeps its dates, and now waits for whatever this one was waiting for.
        for (const other of plan.items) if (other.after.includes(item.id)) { other.from = was[other.id].start; other.after = [...new Set([...other.after.filter((id) => id !== item.id), ...item.after])]; }
         save(); drawList(); }, { className: "quiet" });
      return el("details", { className: "item", open: item.id === openId }, heading, el("div", { className: "fields" },
        field(t.plan.item, text("name")), field(t.plan.owner, text("owner")), field(t.plan.days, days), field(t.plan.from, from),
        field(t.plan.colour, pick(Object.entries(t.colours), item.colour, (v) => { item.colour = v; label(); save(); })), field(t.plan.updated, updated)),
      el("label", { className: "tick-row" }, done, el("span", { textContent: t.plan.isDone })), after, remove);
    }));
    drawList();
    box.append(el("div", { className: "fields" }, field(t.plan.name, title), field(t.plan.start, date("start")), field(t.plan.target, date("target"))), list,
      el("div", { className: "row" }, button(t.plan.add, () => {
        const id = `n${Date.now()}`;
        plan.items.push({ id, name: "", owner: "", days: 5, after: [], colour: "green", done: false, updated: TODAY, from: Math.max(plan.start, TODAY) });
        save(); drawList(id);
        $("details[open] input", list)?.focus();
      }), button(t.plan.sample, (event) => {
        // The first press asks, the second one replaces the plan.
        if (!event.target.dataset.sure) { event.target.dataset.sure = 1; event.target.textContent = t.plan.sure; return; }
        plan = samplePlan(); store.set("desk", ""); open("plan");
      }, { className: "quiet" })));
  },

  slip(box) {
    const open = plan.items.filter((item) => !item.done);
    if (!open.length) { box.append(say(t.slip.nothing)); return; }
    const base = schedule();
    let id = open[0].id;
    const range = el("input", { type: "range", min: 0, max: 30, value: 5 });
    const value = el("b");
    const result = el("p", { className: "say" });
    result.setAttribute("aria-live", "polite");
    const why = el("p");
    const chart = el("div", { className: "chart" });
    const draw = () => {
      const n = Number(range.value);
      const dates = schedule({ [id]: n });
      const moved = finish(dates) - finish(base);
      let slack = 0;
      while (slack < 400 && finish(schedule({ [id]: slack + 1 })) === finish(base)) slack++;
      value.textContent = put(t.slip.days, { n });
      result.textContent = moved ? put(t.slip.moves, { n: moved, date: nice(finish(dates)) }) : put(t.slip.safe, { date: nice(finish(dates)) });
      result.classList.toggle("bad", moved > 0);
      why.textContent = slack ? put(t.slip.slack, { n: slack }) : t.slip.noSlack;
      const from = Math.min(...plan.items.map((i) => dates[i.id].start));
      const width = Math.max(1, finish(dates) - from);
      chart.replaceChildren(...plan.items.map((item) => {
        const d = dates[item.id];
        const change = d.end - base[item.id].end;
        const bar = el("i", { className: item.done ? "done" : change ? "moved" : "" });
        bar.style.marginInlineStart = `${((d.start - from) / width) * 100}%`;
        bar.style.width = `${Math.max(1, ((d.end - d.start) / width) * 100)}%`;
        return el("div", {}, el("span", { textContent: nameOf(item) }), el("small", { textContent: `${nice(d.end)}${change ? ` (+${change})` : ""}` }), bar);
      }));
    };
    range.addEventListener("input", draw);
    box.append(field(t.slip.which, pick(open.map((i) => [i.id, nameOf(i)]), id, (v) => { id = v; draw(); })),
      el("label", { className: "f" }, el("span", {}, `${t.slip.by} `, value), range), result, why, chart, el("small", { textContent: t.slip.note }));
    draw();
  },

  melon(box) {
    const found = problems();
    const open = plan.items.filter((i) => !i.done);
    const green = open.filter((i) => i.colour === "green");
    const doubtful = new Set(found.filter((p) => p.item?.colour === "green").map((p) => p.item.id));
    box.append(say(green.length ? put(t.melon.sum, { green: green.length, bad: doubtful.size }) : t.melon.noGreen, doubtful.size ? "say bad" : "say"));
    if (!found.length) { box.append(el("p", { textContent: t.melon.clean })); return; }
    box.append(el("ul", { className: "found" }, ...found.map((p) => el("li", {}, el("b", { textContent: p.text }), el("span", { textContent: p.ask })))),
      copyButton(() => found.map((p) => `- ${p.text} ${p.ask}`).join("\n"), t.melon.copy), el("small", { textContent: t.melon.note }));
  },

  update(box) {
    let reader = "boss";
    const out = el("textarea", { rows: 14 });
    const check = el("p");
    check.setAttribute("aria-live", "polite");
    const reset = () => { out.value = facts(reader === "client"); check.textContent = t.update.draft; check.className = ""; };
    const prompt = () => [put(t.update.prompt, { reader: t.update.readers[reader] }), "<facts>", facts(reader === "client"), "</facts>"].join("\n");
    const use = (text) => {
      out.value = text.trim();
      const known = numbersIn(facts(reader === "client"));
      const strange = [...numbersIn(text)].filter((n) => !known.has(n));
      check.textContent = strange.length ? put(t.update.strange, { list: strange.join(", ") }) : t.update.fine;
      check.className = strange.length ? "bad" : "";
    };
    reset();
    box.append(field(t.update.reader, pick(Object.entries(t.update.readers), reader, (v) => { reader = v; reset(); })), aiBox(t.update.go, prompt, use), check, field(t.update.out, out),
      el("div", { className: "row" }, copyButton(() => out.value), button(t.update.back, reset, { className: "quiet" })));
  },

  notes(box) {
    const input = el("textarea", { rows: 8, value: t.notes.sample });
    const result = el("div");
    result.setAttribute("aria-live", "polite");
    const plain = (text) => String(text ?? "").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
    const show = (text, example) => {
      const rows = readJson(text);
      if (!Array.isArray(rows) || rows.some((r) => typeof r?.what !== "string")) throw new Error("shape");
      const notes = plain(input.value);
      const list = rows.map((r) => {
        const who = String(r.who || "").trim(), when = String(r.when || "").trim();
        const doubts = [];
        if (!who) doubts.push(t.notes.noWho); else if (!notes.includes(plain(who))) doubts.push(put(t.notes.strangeWho, { who }));
        if (!when) doubts.push(t.notes.noWhen);
        if (!plain(r.quote) || !notes.includes(plain(r.quote))) doubts.push(t.notes.noQuote);
        return { what: r.what, who, when, doubts };
      });
      result.replaceChildren(...(example ? [el("p", { textContent: t.notes.example })] : []),
        say(put(t.notes.sum, { n: list.length, bad: list.filter((r) => r.doubts.length).length })),
        el("ul", { className: "found" }, ...list.map((r) => el("li", {}, el("b", { textContent: r.what }), el("span", { textContent: `${r.who || "?"} · ${r.when || "?"}` }), ...r.doubts.map((d) => el("span", { className: "bad", textContent: d }))))),
        copyButton(() => list.map((r) => `- ${r.what} | ${r.who || "?"} | ${r.when || "?"}`).join("\n"), t.notes.copy));
    };
    box.append(field(t.notes.input, input), aiBox(t.notes.go, () => input.value.trim() && `${t.notes.prompt}\n<notes>\n${input.value}\n</notes>`, (text) => show(text)),
      button(t.notes.demo, () => { input.value = t.notes.sample; show(JSON.stringify(t.notes.answer), true); }, { className: "quiet" }), result);
  },

  room(box) {
    let who = "finance", at = 0;
    const questions = () => [...problems().map((p) => `${p.text} ${p.ask}`), ...t.room.always];
    const question = el("p", { className: "say" });
    question.setAttribute("aria-live", "polite");
    const answer = el("textarea", { rows: 4 });
    const result = el("div");
    result.setAttribute("aria-live", "polite");
    const draw = () => { const all = questions(); question.textContent = all[at % all.length]; answer.value = ""; result.replaceChildren(); };
    const prompt = () => answer.value.trim() && [put(t.room.prompt, { who: t.room.people[who] }), "<facts>", facts(), "</facts>", "<question>", question.textContent, "</question>", "<answer>", answer.value, "</answer>"].join("\n");
    const use = (text) => {
      const r = readJson(text);
      const score = Math.round(Number(r.score));
      if (!(score >= 0 && score <= 10) || typeof r.better !== "string") throw new Error("shape");
      result.replaceChildren(el("p", { className: "say" }, el("b", { textContent: `${score}/10 ` }), String(r.roast || "")), el("p", {}, el("b", { textContent: `${t.room.better}: ` }), r.better));
    };
    box.append(field(t.room.who, pick(Object.entries(t.room.people), who, (v) => { who = v; result.replaceChildren(); })), question, field(t.room.answer, answer), aiBox(t.room.go, prompt, use), result,
      button(t.room.next, () => { at++; draw(); }, { className: "quiet" }), el("small", { textContent: t.room.note }));
    draw();
  },
};

const tabs = el("div", { className: "desk-tabs", role: "group", ariaLabel: t.tabsLabel });
const panel = el("section", { className: "demo desk-panel" });
function open(name) {
  for (const tab of tabs.children) tab.setAttribute("aria-pressed", tab.dataset.app === name);
  panel.replaceChildren(el("h2", { textContent: t.apps[name].title }), el("p", { textContent: t.apps[name].lead }));
  apps[name](panel);
}
for (const name of ["melon", "slip", "update", "notes", "room", "plan"]) {
  const tab = button(t.apps[name].tab, () => open(name));
  tab.dataset.app = name;
  tabs.append(tab);
}
root.append(tabs, panel);
open("melon");
}

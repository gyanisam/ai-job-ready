// Builds docs/ from content/. No packages needed: node build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const UI = {
  en: {
    site: "Make me job ready for AI",
    other: "हिन्दी", otherLang: "hi", otherLabel: "Read this page in Hindi",
    description: "A free, beginner-friendly course in applied AI, in English and Hindi, with working code and a quiz that marks you honestly.",
    intro: "Eleven short lessons in English and Hindi. You build one support bot, break it, test it, and learn to talk about it in an interview.",
    start: "Start lesson 1", resume: "Continue with lesson",
    heroQ: "A shop's chatbot keeps inventing refund policies. How would you fix it?",
    heroPick: "Choose an answer. It will be marked.",
    index: "Index", indexNote: "Do them in order. Each lesson improves the same bot.",
    no: "No.", lesson: "Lesson", marks: "Marks",
    needs: "What you need", needsList: ["A phone is enough for reading and for the quizzes.", "A computer with Python for the code, from lesson 3 onwards.", "No maths degree and no paid account."],
    test: "Test yourself", testNote: "Your marks count the first answer. After that you can try the others.",
    clear: "Clear this test", tryIt: "Your turn", copy: "Copy", copied: "Copied", download: "Download",
    prev: "Previous", next: "Next", lessons: "Lessons", skip: "Skip to the lesson",
    footer: "Prices, models and job figures were checked in December 2026. They change quickly, so check again before you rely on them.",
    saved: "Your marks are saved only in this browser.",
    js: { wrong: "Wrong", s0: "0 out of 3. The page is not angry, just disappointed. Read it again.", s1: "1 out of 3. That is also what guessing gets you.", s2: "2 out of 3. Respectable. Your aunt will still ask about the missing mark.", s3: "3 out of 3. Fine. Very good. Do not let it go to your head." },
  },
  hi: {
    site: "मुझे AI की नौकरी के लिए तैयार करो",
    other: "English", otherLang: "en", otherLabel: "यह page अंग्रेज़ी में पढ़ें",
    description: "Applied AI का मुफ़्त course, हिंदी और अंग्रेज़ी में, चलने वाले code और ईमानदारी से number देने वाले quiz के साथ।",
    intro: "ग्यारह छोटे lessons, हिंदी और अंग्रेज़ी में। आप एक support bot बनाएँगे, उसे तोड़ेंगे, जाँचेंगे और interview में उस पर बात करना सीखेंगे।",
    start: "Lesson 1 शुरू करें", resume: "यहाँ से आगे बढ़ें: lesson",
    heroQ: "एक दुकान का chatbot बार-बार refund policy गढ़ रहा है। आप इसे कैसे ठीक करेंगे?",
    heroPick: "एक जवाब चुनिए। Copy जाँची जाएगी।",
    index: "अनुक्रमणिका", indexNote: "क्रम से पढ़िए। हर lesson उसी bot को बेहतर बनाता है।",
    no: "क्र.", lesson: "Lesson", marks: "अंक",
    needs: "क्या-क्या चाहिए", needsList: ["पढ़ने और quiz के लिए phone काफ़ी है।", "Lesson 3 से code के लिए Python वाला computer।", "न maths की degree चाहिए, न paid account।"],
    test: "अपनी जाँच कीजिए", testNote: "अंक पहले जवाब पर मिलते हैं। उसके बाद बाकी विकल्प भी आज़मा सकते हैं।",
    clear: "यह test मिटाएँ", tryIt: "अब आपकी बारी", copy: "Copy करें", copied: "Copy हो गया", download: "Download करें",
    prev: "पिछला", next: "अगला", lessons: "सभी lessons", skip: "सीधे lesson पर जाएँ",
    footer: "Prices, models और नौकरियों के आँकड़े दिसंबर 2026 में जाँचे गए थे। ये जल्दी बदलते हैं, इसलिए भरोसा करने से पहले दोबारा देख लीजिए।",
    saved: "आपके अंक सिर्फ़ इसी browser में save होते हैं।",
    js: { wrong: "गलत", s0: "3 में से 0। यह page नाराज़ नहीं है, बस निराश है। दोबारा पढ़िए।", s1: "3 में से 1। इतने तो तुक्के से भी आ जाते हैं।", s2: "3 में से 2। इज़्ज़त बच गई। मौसी फिर भी पूछेंगी कि एक नंबर कहाँ गया।", s3: "3 में से 3। ठीक है, बहुत बढ़िया। अब हवा में मत उड़िए।" },
  },
};

const DEMO = {
  en: {
    next: { stem: "Refund is possible within", unit: "days.", temp: "Temperature", go: "Pick the next token", got: "Picked", note: "Invented starting probabilities. The temperature arithmetic is real." },
    retrieve: { label: "Ask the shop", value: "How many days for a refund?", tries: ["How many days for a refund?", "Can I get my money back?", "Is delivery free?"], score: "shared words", found: "Text sent to the model", none: "No policy shares a word with this question. A bot without a safety net would now make something up." },
    strict: { label: "Shared words needed before the bot may answer", ok: "Right", bad: "Wrong answer", miss: "Missed answer", refused: "Says it doesn't know", answered: "Answers from", sum: "{r} right, {w} wrong, {m} missed" },
    cost: { q: "Questions per day", i: "Input tokens per question", o: "Output tokens per question", pi: "Price per million input tokens", po: "Price per million output tokens", out: "Cost for 30 days", note: "The prices above are examples, not a quote. The result is in the same currency as your prices." },
  },
  hi: {
    next: { stem: "Refund मिल सकता है, बस", unit: "दिन के अंदर।", temp: "Temperature", go: "अगला token चुनें", got: "चुना गया", note: "शुरुआती probabilities काल्पनिक हैं। Temperature का हिसाब असली है।" },
    retrieve: { label: "दुकान से पूछिए", value: "How many days for a refund?", tries: ["How many days for a refund?", "Can I get my money back?", "Is delivery free?"], score: "एक जैसे शब्द", found: "Model को भेजा गया text", none: "इस सवाल का कोई शब्द किसी policy में नहीं है। जिस bot में बचाव का इंतज़ाम नहीं, वह अब कुछ गढ़ देगा।" },
    strict: { label: "जवाब देने से पहले कितने शब्द मिलने चाहिए", ok: "सही", bad: "गलत जवाब", miss: "छूटा हुआ जवाब", refused: "कहता है कि नहीं पता", answered: "यहाँ से जवाब देता है:", sum: "{r} सही, {w} गलत, {m} छूटे" },
    cost: { q: "रोज़ कितने सवाल", i: "हर सवाल में input tokens", o: "हर सवाल में output tokens", pi: "दस लाख input tokens का price", po: "दस लाख output tokens का price", out: "30 दिन का खर्च", note: "ऊपर के prices सिर्फ़ उदाहरण हैं। नतीजा उसी currency में है जिसमें आपने prices लिखे।" },
  },
};

// The demos use the same data as the Python files, so the two cannot drift apart.
const shopPy = read("docs/code/shop.py");
const SHOP = {
  policies: Object.fromEntries([...shopPy.matchAll(/^ {4}"(\w+)": "(.+)",$/gm)].map((m) => [m[1], m[2]])),
  common: shopPy.match(/COMMON = set\("(.+?)"/)[1].split(" "),
  cases: [...read("docs/code/evals.py").matchAll(/^ {4}\("(.+)", (?:"(\w+)"|None)\),$/gm)].map((m) => [m[1], m[2] ?? null]),
};

const inline = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2">$1</a>');

function blocks(lines, ui) {
  const out = [];
  let list = null;
  const close = () => { if (list) out.push(`</${list}>`); list = null; };
  const item = (tag, text) => {
    if (list !== tag) { close(); out.push(`<${tag}>`); list = tag; }
    out.push(`<li>${inline(text)}</li>`);
  };
  const until = (i) => { const end = lines.indexOf("@end", i); if (end < 0) throw new Error("Missing @end"); return end; };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    if (!line.trim()) { continue; }
    if ((m = line.match(/^- (.+)/))) { item("ul", m[1]); continue; }
    if ((m = line.match(/^\d+\. (.+)/))) { item("ol", m[1]); continue; }
    close();
    if ((m = line.match(/^## (.+)/))) out.push(`<h2>${inline(m[1])}</h2>`);
    else if ((m = line.match(/^@demo (\w+)/))) out.push(`<div class="demo" data-demo="${m[1]}"></div>`);
    else if ((m = line.match(/^@code ([\w.]+)/))) {
      out.push(`<figure class="code"><figcaption><span>${m[1]}</span><button type="button" data-copy hidden>${ui.copy}</button><a href="../code/${m[1]}" download>${ui.download}</a></figcaption><pre tabindex="0" lang="en"><code>${esc(read(`docs/code/${m[1]}`).trimEnd())}</code></pre></figure>`);
    } else if ((m = line.match(/^@bars (.+)/))) {
      const rows = m[1].split(" | ").map((r) => r.split("=")).sort((a, b) => b[1] - a[1]);
      out.push(`<ul class="bars">${rows.map(([k, v]) => `<li><span>${esc(k)}</span><b>${v}%</b><i style="width:${v}%"></i></li>`).join("")}</ul>`);
    } else if (line === "@try") {
      const end = until(i);
      out.push(`<aside class="try"><h2>${ui.tryIt}</h2>${blocks(lines.slice(i + 1, end), ui)}</aside>`);
      i = end;
    } else if ((m = line.match(/^@card (.+)/))) {
      const end = until(i);
      out.push(`<details><summary>${inline(m[1])}</summary>${blocks(lines.slice(i + 1, end), ui)}</details>`);
      i = end;
    } else if (line.startsWith("@")) throw new Error(`Unknown block: ${line}`);
    else out.push(`<p>${inline(line)}</p>`);
  }
  close();
  return out.join("\n");
}

function parse(lang, file) {
  const [head, ...rest] = read(`content/${lang}/${file}`).split(/^(?=\? )/m);
  const lines = head.split("\n");
  const field = (name) => {
    const at = lines.findIndex((l) => l.startsWith(`${name}: `));
    return lines.splice(at, 1)[0].slice(name.length + 2);
  };
  const title = field("title");
  const lead = field("lead");
  const quiz = rest.map((q) => {
    const [ask, ...options] = q.trim().split("\n");
    const parsed = options.map((o) => {
      const m = o.match(/^([*-]) (.+?) \| (.+)$/);
      if (!m) throw new Error(`${lang}/${file}: bad option: ${o}`);
      return { right: m[1] === "*", text: m[2], note: m[3] };
    });
    if (parsed.length !== 3 || parsed.filter((o) => o.right).length !== 1) throw new Error(`${lang}/${file}: ${ask}`);
    return { ask: ask.slice(2), options: parsed };
  });
  return { file, slug: file.slice(3, -3), title, lead, lines, quiz };
}

const TICK = '<svg class="tick" viewBox="0 0 32 32" aria-hidden="true"><path pathLength="1" d="M4 18 L12 27 L29 5"/></svg>';
const CROSS = '<svg class="cross" viewBox="0 0 32 32" aria-hidden="true"><path pathLength="1" d="M6 6 L27 27 M26 5 L5 28"/></svg>';

const question = (q, id, tag = "h3") => `<div class="q" data-q="${id}" role="group" aria-labelledby="q${id}">
<${tag} class="ask" id="q${id}">${inline(q.ask)}</${tag}>
${q.options.map((o) => `<button type="button" class="opt" data-right="${o.right ? 1 : 0}" data-note="${esc(o.note)}"><span>${inline(o.text)}</span>${o.right ? TICK : CROSS}</button>`).join("\n")}
<p class="pen" aria-live="polite"></p>
</div>`;

function page({ lang, title, description, body, path, slug = "" }) {
  const ui = UI[lang];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#cfa172">
<link rel="icon" href="../assets/icon.svg" type="image/svg+xml">
<link rel="alternate" hreflang="${ui.otherLang}" href="../${ui.otherLang}/${path}">
<link rel="stylesheet" href="../assets/site.css">
</head>
<body data-lang="${lang}" data-slug="${slug}">
<a class="skip" href="#main">${ui.skip}</a>
<header class="top">
<a class="brand" href="./">${ui.site}</a>
<a class="lang" href="../${ui.otherLang}/${path}" lang="${ui.otherLang}" hreflang="${ui.otherLang}" data-setlang="${ui.otherLang}" title="${ui.otherLabel}">${ui.other}</a>
</header>
${body}
<footer class="foot"><p>${ui.footer}</p><p>${ui.saved}</p></footer>
<script type="application/json" id="data">${JSON.stringify({ ui: { ...ui.js, copied: ui.copied, resume: ui.resume }, demo: DEMO[lang], shop: SHOP }).replace(/</g, "\\u003c")}</script>
<script src="../assets/site.js" defer></script>
</body>
</html>
`;
}

const files = readdirSync("content/en").sort();
if (files.join() !== readdirSync("content/hi").sort().join()) throw new Error("English and Hindi lessons do not match");

for (const lang of ["en", "hi"]) {
  const ui = UI[lang];
  const lessons = files.map((f) => parse(lang, f));
  mkdirSync(`docs/${lang}`, { recursive: true });

  const row = (l, i) => `<li data-lesson="${l.slug}"><a href="${l.slug}.html"><span class="n">${i + 1}</span><span class="t">${inline(l.title)}</span></a><span class="m" data-marks="${l.slug}"></span></li>`;

  const hero = lessons.find((l) => l.slug === "retrieval").quiz[0];
  writeFileSync(`docs/${lang}/index.html`, page({
    lang, title: ui.site, description: ui.description, path: "",
    body: `<main id="main">
<section class="cover"><div class="wrap">
<div class="intro"><h1>${ui.site}</h1><p>${ui.intro}</p><a class="go" id="go" href="${lessons[0].slug}.html">${ui.start}</a></div>
<div class="sheet hero" data-hero><p class="hint">${ui.heroPick}</p>${question({ ...hero, ask: ui.heroQ }, "h", "h2")}</div>
</div></section>
<section class="wrap contents">
<div><h2>${ui.index}</h2><p>${ui.indexNote}</p>
<div class="ledger"><div class="ledger-head" aria-hidden="true"><span>${ui.no}</span><span>${ui.lesson}</span><span>${ui.marks}</span></div>
<ol>${lessons.map(row).join("\n")}</ol></div></div>
<div class="needs"><h2>${ui.needs}</h2><ul>${ui.needsList.map((n) => `<li>${n}</li>`).join("")}</ul></div>
</section>
</main>`,
  }));

  lessons.forEach((l, i) => {
    const prev = lessons[i - 1], next = lessons[i + 1];
    writeFileSync(`docs/${lang}/${l.slug}.html`, page({
      lang, title: `${l.title} | ${ui.site}`, description: l.lead, path: `${l.slug}.html`, slug: l.slug,
      body: `<div class="lesson wrap">
<nav class="side" aria-label="${ui.lessons}"><details open><summary>${ui.lessons}</summary><ol>${lessons.map(row).join("\n").replace(`<a href="${l.slug}.html">`, `<a href="${l.slug}.html" aria-current="page">`)}</ol></details></nav>
<main id="main"><article>
<h1>${inline(l.title)}</h1>
<p class="lead">${inline(l.lead)}</p>
${blocks(l.lines, ui)}
</article>
<section class="test"><h2>${ui.test}</h2><p>${ui.testNote}</p>
<div class="sheet" data-quiz="${l.slug}">
${l.quiz.map((q, n) => question(q, n)).join("\n")}
<div class="total"><p class="pen" data-total aria-live="polite"></p><button type="button" data-clear hidden>${ui.clear}</button></div>
</div></section>
<nav class="pager">${prev ? `<a href="${prev.slug}.html" rel="prev"><small>${ui.prev}</small>${inline(prev.title)}</a>` : "<span></span>"}${next ? `<a href="${next.slug}.html" rel="next"><small>${ui.next}</small>${inline(next.title)}</a>` : ""}</nav>
</main></div>`,
    }));
  });
}
console.log(`Built ${files.length} lessons in 2 languages`);

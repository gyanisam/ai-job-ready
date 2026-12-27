// Builds docs/ from content/. No packages needed: node build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const UI = {
  en: {
    site: "Make me job ready for AI",
    other: "हिन्दी", otherLang: "hi", otherLabel: "Read this page in Hindi",
    description: "A free, beginner-friendly course in applied AI, in English and Hindi, with working code and a quiz that marks you honestly.",
    intro: "Learn to think AI-first, build and test a real support bot, understand models and LoRA, and turn all of it into something a business would pay for. In English and Hindi.",
    start: "Start lesson 1", resume: "Continue with lesson",
    old: "Old habit", first: "AI-first", parts: ["Change how you think", "Build and test the bot", "Models and LoRA", "Turn it into value"],
    hero: { ask: "Your team spends 3 hours a day answering the same customer emails. What is the AI-first move?", options: [
      { text: "Use AI to make the replies sound nicer", note: "Still 3 hours, now with better adjectives. That is AI as lipstick." },
      { text: "Replace the whole team with a bot by Friday", note: "On Monday the bot will promise someone a free fridge. Who will notice?" },
      { text: "Find out why people write, remove those reasons, and let AI draft the rest", right: true, note: "Correct. Redesign the work first. Then hand over the parts that suit AI." }] },
    heroPick: "Choose an answer. It will be marked.",
    index: "Index", indexNote: "Do them in order. Lesson 5 is where the code starts.",
    no: "No.", lesson: "Lesson", marks: "Marks",
    needs: "What you need", needsList: ["A phone is enough for reading and for the quizzes.", "A computer with Python for the code, from lesson 5 onwards.", "No maths degree and no paid account."],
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
    intro: "AI-first सोचना सीखिए, एक असली support bot बनाकर जाँचिए, models और LoRA को समझिए, और इस सब को ऐसी चीज़ में बदलिए जिसके लिए कोई business पैसे दे। हिंदी और अंग्रेज़ी में।",
    start: "Lesson 1 शुरू करें", resume: "यहाँ से आगे बढ़ें: lesson",
    old: "पुरानी आदत", first: "AI-first", parts: ["सोच बदलिए", "Bot बनाइए और जाँचिए", "Models और LoRA", "इसे फ़ायदे में बदलिए"],
    hero: { ask: "आपकी team रोज़ 3 घंटे customers के एक जैसे emails का जवाब देती है। AI-first क़दम क्या है?", options: [
      { text: "AI से जवाबों की भाषा सुंदर करवाना", note: "घंटे अब भी 3, बस विशेषण बेहतर। यह AI नहीं, lipstick है।" },
      { text: "शुक्रवार तक पूरी team की जगह bot लगा देना", note: "सोमवार को bot किसी को मुफ़्त fridge का वादा कर देगा। पकड़ेगा कौन?" },
      { text: "पता करना कि लोग लिखते क्यों हैं, वे वजहें हटाना, और बाकी का draft AI से बनवाना", right: true, note: "सही। पहले काम दोबारा बनाइए। फिर जो हिस्सा AI के लायक हो, वह सौंपिए।" }] },
    heroPick: "एक जवाब चुनिए। Copy जाँची जाएगी।",
    index: "अनुक्रमणिका", indexNote: "क्रम से पढ़िए। Code lesson 5 से शुरू होता है।",
    no: "क्र.", lesson: "Lesson", marks: "अंक",
    needs: "क्या-क्या चाहिए", needsList: ["पढ़ने और quiz के लिए phone काफ़ी है।", "Lesson 5 से code के लिए Python वाला computer।", "न maths की degree चाहिए, न paid account।"],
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
    fit: { name: "Your task", ph: "For example: reply to customer reviews", qs: ["A fixed rule or formula fully decides the answer", "I can give the AI all the facts it needs", "I can check the result faster than doing it myself", "A mistake is cheap and easy to undo"], yes: "Yes", no: "No",
      out: { rule: ["Use plain code or a spreadsheet.", "A rule that never changes does not need a model that guesses."], facts: ["Collect the facts first.", "Without them the AI will fill the gaps with confident fiction."], check: ["Keep the work. Use AI for ideas and questions only.", "If you cannot check it, you cannot sign it."], draft: ["AI drafts, and you approve each one.", "You can check it quickly, but a mistake would hurt."], full: ["Hand it over, and check a sample.", "Mistakes are cheap and visible. Read some every week, because cheap is not the same as never."] } },
    memory: { size: "Weights, in billions", bits: "Bits per weight", out: "The weights alone need about", note: "Billions of weights × bits ÷ 8 = GB. Real files in 4-bit formats are often a little larger." },
    lora: { width: "Table size (width of the model)", rank: "Rank", full: "Full fine-tuning trains", lora: "LoRA trains", share: "of the table", note: "For one square table of weights. A model has many of these." },
    route: { ask: "What is failing?", opts: [["A fixed rule is applied by hand", "Plain code", "If you can write the rule down completely, write it as code. It is exact, cheap and easy to test."], ["Answers lack our facts, or use old ones", "Retrieval (RAG)", "The model needs the right page at the right moment. Training would freeze today's facts into the weights."], ["The facts are right, but the style, format or labels are not", "A better prompt with examples, then a LoRA", "Behaviour can be shown. If a good prompt still fails your test, and the volume is high, train a LoRA on correct examples."], ["Quality is good, but it is too slow or costly", "Less text and a smaller model, then a LoRA", "Trim the prompt and try smaller models first. If a small one nearly passes, a LoRA may lift it over the line."], ["It takes many steps in several systems", "A script, or an agent with limits", "Use a script if the steps are fixed. Use an agent if the path varies, with approval for anything that cannot be undone."], ["We are not sure, people just want AI", "Stop, and watch the work", "Sit with the people who do it for an hour. There is no technique for a problem that nobody can name."]] },
    value: { n: "Tasks per month", min: "Minutes per task today", rate: "Cost of one hour of work", share: "Share the AI handles, in %", check: "Minutes to check each AI result", run: "Running cost per month", setup: "Cost to build it", today: "Cost today, per month", after: "Cost after, per month", gain: "Monthly gain", back: "Months to earn back the build cost", never: "Never, with these numbers", half: "Monthly gain if the AI handles only half of that share", note: "All numbers are examples. Use one currency everywhere." },
    canvas: { fields: [["result", "What result does someone need, and who?"], ["today", "How is it done today? Steps, time and errors"], ["remove", "Which steps can disappear completely?"], ["ai", "What will AI do, with which facts?"], ["people", "What stays with people or plain code, and why?"], ["fail", "What happens when the AI is wrong or unsure?"], ["proof", "How will we test it, and what makes us stop?"]], copy: "Copy the sheet", copied: "Copied", title: "AI-first workflow sheet" },
    next: { stem: "Refund is possible within", unit: "days.", temp: "Temperature", go: "Pick the next token", got: "Picked", note: "Invented starting probabilities. The temperature arithmetic is real." },
    retrieve: { label: "Ask the shop", value: "How many days for a refund?", tries: ["How many days for a refund?", "Can I get my money back?", "Is delivery free?"], score: "shared words", found: "Text sent to the model", none: "No policy shares a word with this question. A bot without a safety net would now make something up." },
    strict: { label: "Shared words needed before the bot may answer", ok: "Right", bad: "Wrong answer", miss: "Missed answer", refused: "Says it doesn't know", answered: "Answers from", sum: "{r} right, {w} wrong, {m} missed" },
    cost: { q: "Questions per day", i: "Input tokens per question", o: "Output tokens per question", pi: "Price per million input tokens", po: "Price per million output tokens", out: "Cost for 30 days", note: "The prices above are examples, not a quote. The result is in the same currency as your prices." },
  },
  hi: {
    fit: { name: "आपका काम", ph: "जैसे: customers के reviews का जवाब देना", qs: ["जवाब पूरी तरह किसी तय नियम या formula से निकलता है", "AI को सारी ज़रूरी जानकारी दी जा सकती है", "ख़ुद करने से जल्दी नतीजा जाँचा जा सकता है", "गलती सस्ती है और आसानी से सुधर सकती है"], yes: "हाँ", no: "नहीं",
      out: { rule: ["सीधा code या spreadsheet लीजिए।", "जो नियम कभी नहीं बदलता, उसे अंदाज़ा लगाने वाला model नहीं चाहिए।"], facts: ["पहले जानकारी जुटाइए।", "उसके बिना AI ख़ाली जगह को पूरे भरोसे से कहानी से भर देगा।"], check: ["काम अपने पास रखिए। AI से सिर्फ़ ideas और सवाल लीजिए।", "जिसे जाँच नहीं सकते, उस पर दस्तख़त भी नहीं कर सकते।"], draft: ["Draft AI बनाए, हर एक को मंज़ूरी आप दें।", "जाँचना जल्दी हो जाता है, पर गलती चुभेगी।"], full: ["सौंप दीजिए, और कुछ नमूने जाँचते रहिए।", "गलती सस्ती है और दिख जाती है। फिर भी हर हफ़्ते कुछ पढ़िए, क्योंकि सस्ती का मतलब कभी नहीं, यह नहीं होता।"] } },
    memory: { size: "Weights, अरब में", bits: "हर weight के bits", out: "सिर्फ़ weights के लिए चाहिए क़रीब", note: "अरब weights × bits ÷ 8 = GB। 4-bit वाली असली files अक्सर थोड़ी बड़ी होती हैं।" },
    lora: { width: "Table का size (model की चौड़ाई)", rank: "Rank", full: "Full fine-tuning train करता है", lora: "LoRA train करता है", share: "table का", note: "यह weights की एक चौकोर table का हिसाब है। Model में ऐसी बहुत सारी होती हैं।" },
    route: { ask: "बिगड़ क्या रहा है?", opts: [["कोई तय नियम हाथ से लागू हो रहा है", "सीधा code", "नियम पूरा लिखा जा सकता है, तो उसे code में लिखिए। वह सटीक, सस्ता और जाँचने में आसान है।"], ["जवाब में हमारी जानकारी नहीं है, या पुरानी है", "Retrieval (RAG)", "Model को सही समय पर सही पन्ना चाहिए। Training से आज की जानकारी weights में जम जाएगी।"], ["जानकारी सही है, पर अंदाज़, format या label गलत है", "उदाहरणों वाला बेहतर prompt, फिर LoRA", "बर्ताव दिखाकर सिखाया जा सकता है। अच्छा prompt भी test में fail हो और मात्रा ज़्यादा हो, तो सही उदाहरणों पर LoRA train कीजिए।"], ["Quality अच्छी है, पर धीमा या महँगा है", "कम text और छोटा model, फिर LoRA", "पहले prompt छोटा कीजिए और छोटे models आज़माइए। छोटा model ज़रा-सा चूके, तो LoRA उसे पार करा सकता है।"], ["कई systems में कई steps करने पड़ते हैं", "Script, या सीमाओं वाला agent", "Steps तय हैं तो script। रास्ता बदलता रहता है तो agent, और जो वापस न हो सके उस पर इंसान की मंज़ूरी।"], ["पक्का नहीं, बस सबको AI चाहिए", "रुकिए, और काम होते हुए देखिए", "जो लोग यह काम करते हैं, उनके साथ एक घंटा बैठिए। जिस समस्या का नाम ही न पता हो, उसकी कोई तकनीक नहीं होती।"]] },
    value: { n: "महीने में कितने काम", min: "आज हर काम में minutes", rate: "एक घंटे के काम का खर्च", share: "AI कितना हिस्सा सँभालेगा, % में", check: "AI का हर नतीजा जाँचने में minutes", run: "चलाने का महीने का खर्च", setup: "बनाने का खर्च", today: "आज का खर्च, हर महीने", after: "बाद का खर्च, हर महीने", gain: "हर महीने फ़ायदा", back: "बनाने का खर्च कितने महीनों में निकलेगा", never: "इन numbers पर कभी नहीं", half: "AI उसका आधा ही सँभाले, तो हर महीने फ़ायदा", note: "सारे numbers उदाहरण हैं। हर जगह एक ही currency रखिए।" },
    canvas: { fields: [["result", "किसे, कौन-सा नतीजा चाहिए?"], ["today", "आज कैसे होता है? Steps, समय और गलतियाँ"], ["remove", "कौन-से steps पूरी तरह हट सकते हैं?"], ["ai", "AI क्या करेगा, और किस जानकारी से?"], ["people", "इंसान या सीधे code के पास क्या रहेगा, और क्यों?"], ["fail", "AI गलत हो या पक्का न हो, तब क्या होगा?"], ["proof", "जाँचेंगे कैसे, और किस बात पर रुक जाएँगे?"]], copy: "Sheet copy करें", copied: "Copy हो गई", title: "AI-first workflow sheet" },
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

const SLUGS = readdirSync("content/en").sort().map((f) => f.slice(3, -3));
const lessonNumber = (slug) => {
  if (!SLUGS.includes(slug)) throw new Error(`Unknown lesson: ${slug}`);
  return SLUGS.indexOf(slug) + 1;
};
// {{slug}} in the text becomes a link that shows that lesson's number.
const inline = (s) =>
  esc(s)
    .replace(/\{\{([\w-]+)\}\}/g, (_, slug) => `<a href="${slug}.html">${lessonNumber(slug)}</a>`)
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
    else if ((m = line.match(/^@shift (.+?) \| (.+)/))) {
      out.push(`<dl class="shift"><div><dt>${ui.old}</dt><dd>${inline(m[1])}</dd></div><div><dt>${ui.first}</dt><dd>${inline(m[2])}</dd></div></dl>`);
    } else if ((m = line.match(/^@demo (\w+)/))) out.push(`<div class="demo" data-demo="${m[1]}"></div>`);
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
${q.options.map((o) => `<button type="button" class="opt" data-right="${o.right ? 1 : 0}" data-note="${esc(o.note.replace(/\{\{([\w-]+)\}\}/g, (_, slug) => lessonNumber(slug)))}"><span>${inline(o.text)}</span>${o.right ? TICK : CROSS}</button>`).join("\n")}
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

// The first lesson of each part. The names are in UI.parts.
const PARTS = ["the-job", "first-call", "models", "use-cases"];

const files = readdirSync("content/en").sort();
if (files.join() !== readdirSync("content/hi").sort().join()) throw new Error("English and Hindi lessons do not match");

for (const lang of ["en", "hi"]) {
  const ui = UI[lang];
  const lessons = files.map((f) => parse(lang, f));
  mkdirSync(`docs/${lang}`, { recursive: true });

  const row = (l, i) => `<li data-lesson="${l.slug}"><a href="${l.slug}.html"><span class="n">${i + 1}</span><span class="t">${inline(l.title)}</span></a><span class="m" data-marks="${l.slug}"></span></li>`;

  const list = PARTS.map((start, i) => {
    const from = lessonNumber(start) - 1;
    const to = PARTS[i + 1] ? lessonNumber(PARTS[i + 1]) - 1 : lessons.length;
    return `<li class="part"><h3>${ui.parts[i]}</h3><ol>${lessons.slice(from, to).map((l, n) => row(l, from + n)).join("\n")}</ol></li>`;
  }).join("\n");
  writeFileSync(`docs/${lang}/index.html`, page({
    lang, title: ui.site, description: ui.description, path: "",
    body: `<main id="main">
<section class="cover"><div class="wrap">
<div class="intro"><h1>${ui.site}</h1><p>${ui.intro}</p><a class="go" id="go" href="${lessons[0].slug}.html">${ui.start}</a></div>
<div class="sheet hero" data-hero><p class="hint">${ui.heroPick}</p>${question(ui.hero, "h", "h2")}</div>
</div></section>
<section class="wrap contents">
<div><h2>${ui.index}</h2><p>${ui.indexNote}</p>
<div class="ledger"><div class="ledger-head" aria-hidden="true"><span>${ui.no}</span><span>${ui.lesson}</span><span>${ui.marks}</span></div>
<ol>${list}</ol></div></div>
<div class="needs"><h2>${ui.needs}</h2><ul>${ui.needsList.map((n) => `<li>${n}</li>`).join("")}</ul></div>
</section>
</main>`,
  }));

  lessons.forEach((l, i) => {
    const prev = lessons[i - 1], next = lessons[i + 1];
    writeFileSync(`docs/${lang}/${l.slug}.html`, page({
      lang, title: `${l.title} | ${ui.site}`, description: l.lead, path: `${l.slug}.html`, slug: l.slug,
      body: `<div class="lesson wrap">
<nav class="side" aria-label="${ui.lessons}"><details open><summary>${ui.lessons}</summary><ol>${list.replace(`<a href="${l.slug}.html">`, `<a href="${l.slug}.html" aria-current="page">`)}</ol></details></nav>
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

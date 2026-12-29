// Builds docs/ from content/. No packages needed: node build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const UI = {
  en: {
    site: "Make me job ready for AI",
    other: "हिन्दी", otherLang: "hi", otherLabel: "Read this page in Hindi",
    description: "A free, beginner-friendly course in applied AI, in English and Hindi, with working code and a quiz that marks you honestly.",
    intro: "Learn to think AI-first, build a real support bot and put it online, learn to prompt every major model, understand LoRA, and turn all of it into a job or a one-person business. In English and Hindi.",
    start: "Start lesson 1", resume: "Continue with lesson",
    old: "Old habit", first: "AI-first", parts: ["Change how you think", "Build it, test it, launch it", "Models and LoRA", "Turn it into value", "For program managers"],
    hero: { ask: "Your team spends 3 hours a day answering the same customer emails. What is the AI-first move?", options: [
      { text: "Use AI to make the replies sound nicer", note: "Still 3 hours, now with better adjectives. That is AI as lipstick." },
      { text: "Replace the whole team with a bot by Friday", note: "On Monday the bot will promise someone a free fridge. Who will notice?" },
      { text: "Find out why people write, remove those reasons, and let AI draft the rest", right: true, note: "Correct. Redesign the work first. Then hand over the parts that suit AI." }] },
    heroPick: "Choose an answer. It will be marked.",
    index: "Index", indexNote: "Do them in order. Lesson 5 is where the code starts.",
    no: "No.", lesson: "Lesson", marks: "Marks",
    needs: "What you need", needsList: ["A phone is enough for reading and for the quizzes.", "A computer with Python for the code, from lesson 5 onwards.", "No maths degree and no paid account."],
    test: "Test yourself", testNote: "Your marks count the first answer. After that you can try the others.",
    clear: "Clear this test", tryIt: "Your turn", use: "Business use", copy: "Copy", copied: "Copied", download: "Download",
    prev: "Previous", next: "Next", lessons: "Lessons", skip: "Skip to the lesson",
    footer: "Prices, models and job figures were checked in December 2026. They change quickly, so check again before you rely on them.",
    saved: "Your marks are saved only in this browser.", extras: "Keep these open",
    js: { wrong: "Wrong", s0: "0 out of 3. The page is not angry, just disappointed. Read it again.", s1: "1 out of 3. That is also what guessing gets you.", s2: "2 out of 3. Respectable. Your aunt will still ask about the missing mark.", s3: "3 out of 3. Fine. Very good. Do not let it go to your head." },
  },
  hi: {
    site: "मुझे AI की नौकरी के लिए तैयार करो",
    other: "English", otherLang: "en", otherLabel: "यह page अंग्रेज़ी में पढ़ें",
    description: "Applied AI का मुफ़्त course, हिंदी और अंग्रेज़ी में, चलने वाले code और ईमानदारी से number देने वाले quiz के साथ।",
    intro: "AI-first सोचना सीखिए, एक असली support bot बनाकर online डालिए, हर बड़े model को prompt करना सीखिए, LoRA को समझिए, और इस सब को नौकरी या एक इंसान के business में बदलिए। हिंदी और अंग्रेज़ी में।",
    start: "Lesson 1 शुरू करें", resume: "यहाँ से आगे बढ़ें: lesson",
    old: "पुरानी आदत", first: "AI-first", parts: ["सोच बदलिए", "बनाइए, जाँचिए, online डालिए", "Models और LoRA", "इसे फ़ायदे में बदलिए", "Program managers के लिए"],
    hero: { ask: "आपकी team रोज़ 3 घंटे customers के एक जैसे emails का जवाब देती है। AI-first क़दम क्या है?", options: [
      { text: "AI से जवाबों की भाषा सुंदर करवाना", note: "घंटे अब भी 3, बस विशेषण बेहतर। यह AI नहीं, lipstick है।" },
      { text: "शुक्रवार तक पूरी team की जगह bot लगा देना", note: "सोमवार को bot किसी को मुफ़्त fridge का वादा कर देगा। पकड़ेगा कौन?" },
      { text: "पता करना कि लोग लिखते क्यों हैं, वे वजहें हटाना, और बाकी का draft AI से बनवाना", right: true, note: "सही। पहले काम दोबारा बनाइए। फिर जो हिस्सा AI के लायक हो, वह सौंपिए।" }] },
    heroPick: "एक जवाब चुनिए। Copy जाँची जाएगी।",
    index: "अनुक्रमणिका", indexNote: "क्रम से पढ़िए। Code lesson 5 से शुरू होता है।",
    no: "क्र.", lesson: "Lesson", marks: "अंक",
    needs: "क्या-क्या चाहिए", needsList: ["पढ़ने और quiz के लिए phone काफ़ी है।", "Lesson 5 से code के लिए Python वाला computer।", "न maths की degree चाहिए, न paid account।"],
    test: "अपनी जाँच कीजिए", testNote: "अंक पहले जवाब पर मिलते हैं। उसके बाद बाकी विकल्प भी आज़मा सकते हैं।",
    clear: "यह test मिटाएँ", tryIt: "अब आपकी बारी", use: "Business में इस्तेमाल", copy: "Copy करें", copied: "Copy हो गया", download: "Download करें",
    prev: "पिछला", next: "अगला", lessons: "सभी lessons", skip: "सीधे lesson पर जाएँ",
    footer: "Prices, models और नौकरियों के आँकड़े दिसंबर 2026 में जाँचे गए थे। ये जल्दी बदलते हैं, इसलिए भरोसा करने से पहले दोबारा देख लीजिए।",
    saved: "आपके अंक सिर्फ़ इसी browser में save होते हैं।", extras: "इन्हें पास रखिए",
    js: { wrong: "गलत", s0: "3 में से 0। यह page नाराज़ नहीं है, बस निराश है। दोबारा पढ़िए।", s1: "3 में से 1। इतने तो तुक्के से भी आ जाते हैं।", s2: "3 में से 2। इज़्ज़त बच गई। मौसी फिर भी पूछेंगी कि एक नंबर कहाँ गया।", s3: "3 में से 3। ठीक है, बहुत बढ़िया। अब हवा में मत उड़िए।" },
  },
};

const DEMO = {
  en: {
    prompt: { family: "Model family", families: { claude: "Claude", gpt: "GPT", gemini: "Gemini", open: "Open models" },
      fields: [["role", "Role, in one line"], ["task", "Task"], ["facts", "Facts"], ["limits", "Limits, and what to do when unsure"], ["format", "Format"], ["example", "One example"]],
      start: { role: "You are the support assistant for a small shop.", task: "Reply to this customer: The cup arrived broken. What now?", facts: "A damaged item can be exchanged for free within 15 days of delivery.", limits: "Use only the facts given. If they do not cover it, say that a person will call back.", format: "At most two short sentences.", example: "Customer: Do you repair phones?\nReply: Our policies do not cover repairs. A person will call you back." },
      why: { claude: "Tags around each part, long material first, the task last.", gpt: "Headings in the developer message: identity, instructions, examples, then context. The task goes in the user message.", gemini: "Role, limits and format first. Then the facts, and the question at the very end.", open: "Plain messages. The model's own chat template adds the hidden markers." },
      missing: "Still empty", costs: { role: "the model will guess who it is", task: "the model will guess what you want", facts: "the model will invent them", limits: "it will not know when to stop", format: "you will get whatever shape it likes", example: "it has never seen what good looks like" }, above: "Based on the information above:", copy: "Copy the prompt", copied: "Copied" },
    score: { items: ["I talked to people who have this problem", "I have 30 real questions with correct answers", "At least 8 of them should be refused, and are", "I know my score before and after each big change", "Every answer shows its source", "It is online, with a notice and a limit", "I have read 50 real questions from strangers", "Someone else can run it from the README", "I can name three things that it still gets wrong", "I can explain every line, also the ones that AI wrote"], out: "Your marks", notes: ["A dream with a folder name.", "A start. The folder now has files in it.", "It works on your laptop, and in your heart.", "Close. The missing ones are exactly what they will ask about.", "Ready to show. Go and send the link."], note: "Saved only in this browser." },
    solo: { clients: "Customers", price: "Price per customer, per month", hours: "Hours of work per customer, per month", other: "Hours for selling, support and admin, per month", tools: "Tools and other costs, per month", left: "Left before tax", perHour: "Left per hour worked", total: "Hours worked in the month", lose: "Left if your biggest customer leaves", busy: "That is more than 180 hours. You have hired yourself twice.", note: "All numbers are examples, not a forecast. Customers are counted as equal. Use one currency everywhere." },
    mock: { go: "Ask me a question", again: "Next question", show: "Show the answer", label: "Question for you" },
    fit: { name: "Your task", ph: "For example: reply to customer reviews", qs: ["A fixed rule or formula fully decides the answer", "I can give the AI all the facts it needs", "I can check the result faster than doing it myself", "A mistake is cheap and easy to undo"], yes: "Yes", no: "No",
      out: { rule: ["Use plain code or a spreadsheet.", "A rule that never changes does not need a model that guesses."], facts: ["Collect the facts first.", "Without them the AI will fill the gaps with confident fiction."], check: ["Keep the work. Use AI for ideas and questions only.", "If you cannot check it, you cannot sign it."], draft: ["AI drafts, and you approve each one.", "You can check it quickly, but a mistake would hurt."], full: ["Hand it over, and check a sample.", "Mistakes are cheap and visible. Read some every week, because cheap is not the same as never."] } },
    memory: { size: "Weights, in billions", bits: "Bits per weight", out: "The weights alone need about", note: "Billions of weights × bits ÷ 8 = GB. Real files in 4-bit formats are often a little larger." },
    lora: { width: "Table size (width of the model)", rank: "Rank", full: "Full fine-tuning trains", lora: "LoRA trains", share: "of the table", note: "For one square table of weights. A model has many of these." },
    route: { ask: "What is failing?", opts: [["A fixed rule is applied by hand", "Plain code", "If you can write the rule down completely, write it as code. It is exact, cheap and easy to test."], ["Answers lack our facts, or use old ones", "Retrieval (RAG)", "The model needs the right page at the right moment. Training would freeze today's facts into the weights."], ["The facts are right, but the style, format or labels are not", "A better prompt with examples, then a LoRA", "Behaviour can be shown. If a good prompt still fails your test, and the volume is high, train a LoRA on correct examples."], ["Quality is good, but it is too slow or costly", "Less text and a smaller model, then a LoRA", "Trim the prompt and try smaller models first. If a small one nearly passes, a LoRA may lift it over the line."], ["It takes many steps in several systems", "A script, or an agent with limits", "Use a script if the steps are fixed. Use an agent if the path varies, with approval for anything that cannot be undone."], ["We are not sure, people just want AI", "Stop, and watch the work", "Sit with the people who do it for an hour. There is no technique for a problem that nobody can name."]] },
    value: { n: "Tasks per month", min: "Minutes per task today", rate: "Cost of one hour of work", share: "Share the AI handles, in %", check: "Minutes to check each AI result", run: "Running cost per month", setup: "Cost to build it", today: "Cost today, per month", after: "Cost after, per month", gain: "Monthly gain", back: "Months to earn back the build cost", never: "Never, with these numbers", half: "Monthly gain if the AI handles only half of that share", note: "All numbers are examples. Use one currency everywhere." },
    research: { fields: [["who", "Who has the problem?", "small suppliers in Pune"], ["problem", "What is the problem?", "customers pay their bills months late"], ["idea", "Your idea, in one line", "keep the proof ready so that they can claim quickly"]], steps: "Choose a step", copy: "Copy the prompt", copied: "Copied",
      prompts: [["1. Problem", "I am looking for business problems among {who}. I think this is one: {problem}. Do not suggest solutions yet. List who suffers, how often, what it costs them in money or hours, and how they cope today. Mark each point as sourced or as a guess. Finish with what you could not find."], ["2. Proof", "Search the web for evidence that this problem is real for {who}: {problem}. Use sources from the last two years, and official data where it exists. Make a table: claim, figure, source link, date, and whether the source sells something related. Include evidence that the problem is small or shrinking. If you cannot find something, write: not found."], ["3. Competitors", "Search the web. Who already helps {who} with this: {problem}? Include apps, consultants, government services and doing it by hand. For each, give the price, the customer, the most common complaint and a link. Then say who is served badly, and why."], ["4. The case against", "Here is my idea for {who}: {idea}. The problem is: {problem}. Argue against it as a careful investor would. Give the five strongest reasons that it fails, with links where possible. Check whether a free service, a law or a big company already makes it pointless. Name the one fact that would end the idea, and the cheapest way to check it this week."], ["5. Interview", "I will speak to five of these people: {who}. I want to learn about this problem: {problem}. Write eight short questions about what they did the last time it happened, what it cost and what they tried. Do not mention my idea, do not ask whether they would buy, and avoid leading questions."]] },
    canvas: { fields: [["result", "What result does someone need, and who?"], ["today", "How is it done today? Steps, time and errors"], ["remove", "Which steps can disappear completely?"], ["ai", "What will AI do, with which facts?"], ["people", "What stays with people or plain code, and why?"], ["fail", "What happens when the AI is wrong or unsure?"], ["proof", "How will we test it, and what makes us stop?"]], copy: "Copy the sheet", copied: "Copied", title: "AI-first workflow sheet" },
    next: { stem: "Refund is possible within", unit: "days.", temp: "Temperature", go: "Pick the next token", got: "Picked", note: "Invented starting probabilities. The temperature arithmetic is real." },
    retrieve: { label: "Ask the shop", value: "How many days for a refund?", tries: ["How many days for a refund?", "Can I get my money back?", "Is delivery free?"], score: "shared words", found: "Text sent to the model", none: "No policy shares a word with this question. A bot without a safety net would now make something up." },
    strict: { label: "Shared words needed before the bot may answer", ok: "Right", bad: "Wrong answer", miss: "Missed answer", refused: "Says it doesn't know", answered: "Answers from", sum: "{r} right, {w} wrong, {m} missed" },
    cost: { q: "Questions per day", i: "Input tokens per question", o: "Output tokens per question", pi: "Price per million input tokens", po: "Price per million output tokens", out: "Cost for 30 days", note: "The prices above are examples, not a quote. The result is in the same currency as your prices." },
  },
  hi: {
    prompt: { family: "Model का परिवार", families: { claude: "Claude", gpt: "GPT", gemini: "Gemini", open: "Open models" },
      fields: [["role", "भूमिका, एक line में"], ["task", "काम"], ["facts", "जानकारी"], ["limits", "सीमाएँ, और पक्का न हो तो क्या करना है"], ["format", "Format"], ["example", "एक उदाहरण"]],
      start: { role: "आप एक छोटी दुकान के support assistant हैं।", task: "इस customer को जवाब दीजिए: Cup टूटा हुआ आया है। अब क्या करें?", facts: "टूटा या ख़राब सामान delivery के 15 दिन के अंदर मुफ़्त बदला जा सकता है।", limits: "सिर्फ़ दी गई जानकारी इस्तेमाल कीजिए। उसमें बात न हो, तो कहिए कि हमारी team call करेगी।", format: "ज़्यादा से ज़्यादा दो छोटे वाक्य।", example: "Customer: क्या आप phone ठीक करते हैं?\nजवाब: हमारी policy में repair शामिल नहीं है। हमारी team आपको call करेगी।" },
      why: { claude: "हर हिस्सा tags में, लंबी सामग्री पहले, काम सबसे आख़िर में।", gpt: "Developer message में headings: पहचान, निर्देश, उदाहरण, फिर संदर्भ। काम user message में जाता है।", gemini: "भूमिका, सीमाएँ और format पहले। फिर जानकारी, और सवाल सबसे आख़िर में।", open: "सीधे-सादे messages। छिपे हुए निशान model का अपना chat template लगाता है।" },
      missing: "अभी ख़ाली है", costs: { role: "model अंदाज़ा लगाएगा कि वह कौन है", task: "model अंदाज़ा लगाएगा कि आपको क्या चाहिए", facts: "model इसे गढ़ लेगा", limits: "उसे पता नहीं होगा कि कहाँ रुकना है", format: "जैसा उसका मन, वैसा जवाब", example: "उसने देखा ही नहीं कि अच्छा जवाब कैसा होता है" }, above: "ऊपर दी गई जानकारी के आधार पर:", copy: "Prompt copy करें", copied: "Copy हो गया" },
    score: { items: ["जिन लोगों की यह समस्या है, उनसे बात हो चुकी है", "सही जवाबों के साथ 30 असली सवाल तैयार हैं", "उनमें कम से कम 8 टालने वाले हैं, और bot उन्हें टालता है", "हर बड़े बदलाव से पहले और बाद का score पता है", "हर जवाब के साथ स्रोत दिखता है", "Online है, सूचना और सीमा के साथ", "अजनबियों के 50 असली सवाल पढ़े जा चुके हैं", "कोई और इसे README पढ़कर चला सकता है", "यह अब भी जो तीन चीज़ें गलत करता है, वे पता हैं", "हर line समझाई जा सकती है, AI की लिखी हुई भी"], out: "आपके अंक", notes: ["एक सपना, जिसका folder बन चुका है।", "शुरुआत हुई। अब folder में files भी हैं।", "आपके laptop पर चलता है, और आपके दिल में।", "बस थोड़ा और। जो छूटा है, interview में वही पूछेंगे।", "दिखाने को तैयार। जाइए, link भेजिए।"], note: "सिर्फ़ इसी browser में save होता है।" },
    solo: { clients: "Customers", price: "हर customer से महीने की क़ीमत", hours: "हर customer पर महीने में काम के घंटे", other: "Sales, support और दफ़्तरी काम के घंटे, महीने में", tools: "Tools और बाकी खर्च, महीने में", left: "Tax से पहले बचा", perHour: "काम के हर घंटे पर बचा", total: "महीने में काम के घंटे", lose: "सबसे बड़ा customer चला जाए, तो बचेगा", busy: "यह 180 घंटे से ज़्यादा है। आपने ख़ुद को दो बार नौकरी पर रख लिया है।", note: "सारे numbers उदाहरण हैं, अनुमान नहीं। सभी customers बराबर माने गए हैं। हर जगह एक ही currency रखिए।" },
    mock: { go: "मुझसे सवाल पूछो", again: "अगला सवाल", show: "जवाब दिखाओ", label: "आपके लिए सवाल" },
    fit: { name: "आपका काम", ph: "जैसे: customers के reviews का जवाब देना", qs: ["जवाब पूरी तरह किसी तय नियम या formula से निकलता है", "AI को सारी ज़रूरी जानकारी दी जा सकती है", "ख़ुद करने से जल्दी नतीजा जाँचा जा सकता है", "गलती सस्ती है और आसानी से सुधर सकती है"], yes: "हाँ", no: "नहीं",
      out: { rule: ["सीधा code या spreadsheet लीजिए।", "जो नियम कभी नहीं बदलता, उसे अंदाज़ा लगाने वाला model नहीं चाहिए।"], facts: ["पहले जानकारी जुटाइए।", "उसके बिना AI ख़ाली जगह को पूरे भरोसे से कहानी से भर देगा।"], check: ["काम अपने पास रखिए। AI से सिर्फ़ ideas और सवाल लीजिए।", "जिसे जाँच नहीं सकते, उस पर दस्तख़त भी नहीं कर सकते।"], draft: ["Draft AI बनाए, हर एक को मंज़ूरी आप दें।", "जाँचना जल्दी हो जाता है, पर गलती चुभेगी।"], full: ["सौंप दीजिए, और कुछ नमूने जाँचते रहिए।", "गलती सस्ती है और दिख जाती है। फिर भी हर हफ़्ते कुछ पढ़िए, क्योंकि सस्ती का मतलब कभी नहीं, यह नहीं होता।"] } },
    memory: { size: "Weights, अरब में", bits: "हर weight के bits", out: "सिर्फ़ weights के लिए चाहिए क़रीब", note: "अरब weights × bits ÷ 8 = GB। 4-bit वाली असली files अक्सर थोड़ी बड़ी होती हैं।" },
    lora: { width: "Table का size (model की चौड़ाई)", rank: "Rank", full: "Full fine-tuning train करता है", lora: "LoRA train करता है", share: "table का", note: "यह weights की एक चौकोर table का हिसाब है। Model में ऐसी बहुत सारी होती हैं।" },
    route: { ask: "बिगड़ क्या रहा है?", opts: [["कोई तय नियम हाथ से लागू हो रहा है", "सीधा code", "नियम पूरा लिखा जा सकता है, तो उसे code में लिखिए। वह सटीक, सस्ता और जाँचने में आसान है।"], ["जवाब में हमारी जानकारी नहीं है, या पुरानी है", "Retrieval (RAG)", "Model को सही समय पर सही पन्ना चाहिए। Training से आज की जानकारी weights में जम जाएगी।"], ["जानकारी सही है, पर अंदाज़, format या label गलत है", "उदाहरणों वाला बेहतर prompt, फिर LoRA", "बर्ताव दिखाकर सिखाया जा सकता है। अच्छा prompt भी test में fail हो और मात्रा ज़्यादा हो, तो सही उदाहरणों पर LoRA train कीजिए।"], ["Quality अच्छी है, पर धीमा या महँगा है", "कम text और छोटा model, फिर LoRA", "पहले prompt छोटा कीजिए और छोटे models आज़माइए। छोटा model ज़रा-सा चूके, तो LoRA उसे पार करा सकता है।"], ["कई systems में कई steps करने पड़ते हैं", "Script, या सीमाओं वाला agent", "Steps तय हैं तो script। रास्ता बदलता रहता है तो agent, और जो वापस न हो सके उस पर इंसान की मंज़ूरी।"], ["पक्का नहीं, बस सबको AI चाहिए", "रुकिए, और काम होते हुए देखिए", "जो लोग यह काम करते हैं, उनके साथ एक घंटा बैठिए। जिस समस्या का नाम ही न पता हो, उसकी कोई तकनीक नहीं होती।"]] },
    value: { n: "महीने में कितने काम", min: "आज हर काम में minutes", rate: "एक घंटे के काम का खर्च", share: "AI कितना हिस्सा सँभालेगा, % में", check: "AI का हर नतीजा जाँचने में minutes", run: "चलाने का महीने का खर्च", setup: "बनाने का खर्च", today: "आज का खर्च, हर महीने", after: "बाद का खर्च, हर महीने", gain: "हर महीने फ़ायदा", back: "बनाने का खर्च कितने महीनों में निकलेगा", never: "इन numbers पर कभी नहीं", half: "AI उसका आधा ही सँभाले, तो हर महीने फ़ायदा", note: "सारे numbers उदाहरण हैं। हर जगह एक ही currency रखिए।" },
    research: { fields: [["who", "समस्या किसकी है?", "पुणे के छोटे suppliers"], ["problem", "समस्या क्या है?", "ग्राहक bill के पैसे महीनों देर से देते हैं"], ["idea", "आपका idea, एक line में", "सबूत पहले से तैयार रखना, ताकि वे जल्दी दावा कर सकें"]], steps: "एक step चुनिए", copy: "Prompt copy करें", copied: "Copy हो गया",
      prompts: [["1. समस्या", "मुझे इन लोगों की business समस्याएँ समझनी हैं: {who}। मेरे हिसाब से एक समस्या यह है: {problem}। अभी कोई हल मत सुझाइए। बताइए कि परेशानी किसे होती है, कितनी बार, पैसे या घंटों में कितना नुक़सान होता है, और आज वे काम कैसे चलाते हैं। हर बात पर लिखिए कि उसका source है या वह अंदाज़ा है। आख़िर में बताइए कि क्या नहीं मिला।"], ["2. सबूत", "Web पर search कीजिए। इन लोगों के लिए: {who}, क्या यह समस्या असली है: {problem}? पिछले दो साल के sources लीजिए, और जहाँ हो सके सरकारी आँकड़े। एक table बनाइए: दावा, आँकड़ा, source का link, तारीख़, और क्या source इससे जुड़ी कोई चीज़ बेचता है। वे सबूत भी दीजिए जो दिखाएँ कि समस्या छोटी है या घट रही है। कुछ न मिले, तो लिखिए: नहीं मिला।"], ["3. Competitors", "Web पर search कीजिए। इन लोगों की: {who}, इस समस्या में मदद पहले से कौन कर रहा है: {problem}? Apps, consultants, सरकारी सेवाएँ और हाथ से काम चलाना, सब शामिल कीजिए। हर एक की क़ीमत, customer, सबसे आम शिकायत और link दीजिए। फिर बताइए कि किसे ठीक सेवा नहीं मिल रही, और क्यों।"], ["4. ख़िलाफ़ में दलील", "मेरा idea इन लोगों के लिए है: {who}। Idea: {idea}। समस्या: {problem}। एक सावधान investor की तरह इसके ख़िलाफ़ बहस कीजिए। इसके fail होने की पाँच सबसे मज़बूत वजहें दीजिए, जहाँ हो सके link के साथ। देखिए कि कोई मुफ़्त सेवा, क़ानून या बड़ी company इसे पहले से बेकार तो नहीं कर देती। वह एक बात बताइए जो इस idea को ख़त्म कर दे, और इसी हफ़्ते उसे जाँचने का सबसे सस्ता तरीक़ा।"], ["5. बातचीत", "मुझे इनमें से पाँच लोगों से बात करनी है: {who}। मुझे इस समस्या को समझना है: {problem}। आठ छोटे सवाल लिखिए: पिछली बार ऐसा हुआ तो उन्होंने क्या किया, कितना नुक़सान हुआ, और क्या-क्या आज़माया। मेरे idea का ज़िक्र मत कीजिए, यह मत पूछिए कि वे ख़रीदेंगे या नहीं, और ऐसे सवाल मत लिखिए जिनमें जवाब छिपा हो।"]] },
    canvas: { fields: [["result", "किसे, कौन-सा नतीजा चाहिए?"], ["today", "आज कैसे होता है? Steps, समय और गलतियाँ"], ["remove", "कौन-से steps पूरी तरह हट सकते हैं?"], ["ai", "AI क्या करेगा, और किस जानकारी से?"], ["people", "इंसान या सीधे code के पास क्या रहेगा, और क्यों?"], ["fail", "AI गलत हो या पक्का न हो, तब क्या होगा?"], ["proof", "जाँचेंगे कैसे, और किस बात पर रुक जाएँगे?"]], copy: "Sheet copy करें", copied: "Copy हो गई", title: "AI-first workflow sheet" },
    next: { stem: "Refund मिल सकता है, बस", unit: "दिन के अंदर।", temp: "Temperature", go: "अगला token चुनें", got: "चुना गया", note: "शुरुआती probabilities काल्पनिक हैं। Temperature का हिसाब असली है।" },
    retrieve: { label: "दुकान से पूछिए", value: "How many days for a refund?", tries: ["How many days for a refund?", "Can I get my money back?", "Is delivery free?"], score: "एक जैसे शब्द", found: "Model को भेजा गया text", none: "इस सवाल का कोई शब्द किसी policy में नहीं है। जिस bot में बचाव का इंतज़ाम नहीं, वह अब कुछ गढ़ देगा।" },
    strict: { label: "जवाब देने से पहले कितने शब्द मिलने चाहिए", ok: "सही", bad: "गलत जवाब", miss: "छूटा हुआ जवाब", refused: "कहता है कि नहीं पता", answered: "यहाँ से जवाब देता है:", sum: "{r} सही, {w} गलत, {m} छूटे" },
    cost: { q: "रोज़ कितने सवाल", i: "हर सवाल में input tokens", o: "हर सवाल में output tokens", pi: "दस लाख input tokens का price", po: "दस लाख output tokens का price", out: "30 दिन का खर्च", note: "ऊपर के prices सिर्फ़ उदाहरण हैं। नतीजा उसी currency में है जिसमें आपने prices लिखे।" },
  },
};

// What each code file is worth to a business. Shown under the code, and as a list by @uses.
const USES = {
  en: {
    "hello.py": "The first call. Any text job that a person repeats: a summary, a translation, a first draft.",
    "sort.py": "Send each message to the right team, urgent ones first. Measure the minutes until someone picks it up.",
    "claude.py": "First-line customer replies that stay inside your policy. Measure how many need no change.",
    "shop.py": "Find the right policy or page in seconds. Suits help desks, HR rules and course handbooks.",
    "bot.py": "Answer routine questions day and night, and pass on the rest. Measure questions settled without staff, and wrong answers per 100.",
    "evals.py": "Know before launch whether a change helped. It protects every other use case on this list.",
    "agent.py": "Look things up in a company system, such as an order status. Measure the calls and emails avoided.",
    "lora_math.py": "No direct business use. It lets you explain to a client why a LoRA is small and cheap to store.",
    "train.jsonl": "Your approved past work, such as replies that staff have checked. This is what the business really owns.",
    "train_lora.py": "One fixed style or label set at high volume, on a small model you control. Measure edits per 100 results.",
    "compare_lora.py": "The proof for the person who pays: the same questions, before and after training.",
    "search.py": "Customers find the right page in their own words. Measure searches that end without an answer.",
    "mcp_server.py": "Connect one company system to several AI apps, once. Measure the connectors that you no longer write twice.",
    "chat.py": "Longer conversations that stay quick and affordable. Measure tokens per question and seconds until the first word.",
    "look.py": "Bills, receipts and forms into a table. Measure corrections per 100 documents.",
    "app.py": "A page that staff or customers can really open. Nothing earns money on your laptop.",
    "watch.py": "See trouble before customers complain. Measure refusals, errors and waiting time every week.",
    "use_case.py": "Decide what to build, and what not to. Measure money saved after checking time.",
  },
  hi: {
    "hello.py": "पहली call। Text का कोई भी काम जो कोई बार-बार करता है: सार, अनुवाद, पहला draft।",
    "sort.py": "हर message सही team तक, ज़रूरी वाले पहले। नापिए कि किसी के उठाने तक कितने minutes लगे।",
    "claude.py": "Customers को पहला जवाब, जो आपकी policy के अंदर रहे। नापिए कि कितने जवाब बिना बदले भेजे गए।",
    "shop.py": "सही policy या page कुछ seconds में। Help desk, HR के नियम और course की handbook के लिए।",
    "bot.py": "रोज़ के सवालों का दिन-रात जवाब, बाकी इंसान को। नापिए कि कितने सवाल staff के बिना निपटे, और हर 100 में कितने जवाब गलत थे।",
    "evals.py": "Launch से पहले पता चले कि बदलाव से फ़ायदा हुआ या नहीं। इस list का हर दूसरा use case इसी के भरोसे है।",
    "agent.py": "Company के system में कुछ देखना, जैसे order का status। नापिए कि कितनी calls और emails बचीं।",
    "lora_math.py": "सीधा business इस्तेमाल नहीं। इससे आप client को समझा सकते हैं कि LoRA छोटा और रखने में सस्ता क्यों है।",
    "train.jsonl": "आपका मंज़ूर किया हुआ पुराना काम, जैसे staff के जाँचे हुए जवाब। Business की असली पूँजी यही है।",
    "train_lora.py": "एक तय अंदाज़ या label, भारी मात्रा में, अपने छोटे model पर। नापिए कि हर 100 नतीजों में कितने सुधारने पड़े।",
    "compare_lora.py": "पैसे देने वाले के लिए सबूत: वही सवाल, training से पहले और बाद।",
    "search.py": "Customer अपने शब्दों में पूछे, और सही page मिले। नापिए कि कितनी खोजें बिना जवाब के ख़त्म हुईं।",
    "mcp_server.py": "Company के एक system को कई AI apps से एक ही बार में जोड़ना। नापिए कि कितने connectors दो बार लिखने से बचे।",
    "chat.py": "लंबी बातचीत, जो तेज़ और सस्ती रहे। नापिए कि हर सवाल में कितने tokens लगे और पहला शब्द कितने seconds में आया।",
    "look.py": "Bills, रसीदें और forms सीधे table में। नापिए कि हर 100 documents में कितने सुधार करने पड़े।",
    "app.py": "ऐसा page जिसे staff या customers सच में खोल सकें। Laptop पर पड़ी चीज़ से कमाई नहीं होती।",
    "watch.py": "Customers की शिकायत से पहले गड़बड़ दिखे। हर हफ़्ते टाले हुए जवाब, errors और इंतज़ार नापिए।",
    "use_case.py": "तय कीजिए कि क्या बनाना है और क्या नहीं। नापिए कि जाँच का समय घटाकर कितना पैसा बचा।",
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
    .replace(/\[([^\]]+)\]\((https:[^)]+|[\w-]+\.html)\)/g, '<a href="$2">$1</a>');

function blocks(lines, ui) {
  const uses = USES[ui.otherLang === "hi" ? "en" : "hi"];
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
      out.push(`<figure class="code"><figcaption><span>${m[1]}</span><button type="button" data-copy hidden>${ui.copy}</button><a href="../code/${m[1]}" download>${ui.download}</a></figcaption><pre tabindex="0" lang="en"><code>${esc(read(`docs/code/${m[1]}`).trimEnd())}</code></pre><p class="use"><b>${ui.use}:</b> ${inline(uses[m[1]])}</p></figure>`);
    } else if (line === "@desk") {
      const words = JSON.parse(read(`pages/${ui.otherLang === "hi" ? "en" : "hi"}/desk.json`));
      out.push(`<div id="desk"></div><script type="application/json" id="desk-data">${JSON.stringify(words).replace(/</g, "\\u003c")}</script>`);
    } else if (line === "@uses") {
      out.push(`<dl class="uses">${Object.entries(uses).map(([file, use]) => `<div><dt lang="en"><code>${file}</code></dt><dd>${inline(use)}</dd></div>`).join("")}</dl>`);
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
    } else if (line.startsWith("@term ")) {
      const terms = [];
      for (; lines[i]?.startsWith("@term "); i++) {
        const [word, meaning, slug] = lines[i].slice(6).split(" | ");
        terms.push(`<div><dt>${inline(word)}</dt><dd>${inline(meaning)} <a href="${slug}.html" aria-label="${ui.lesson} ${lessonNumber(slug)}">${lessonNumber(slug)}</a></dd></div>`);
      }
      i--;
      out.push(`<dl class="uses">${terms.join("")}</dl>`);
    } else if (line.startsWith("@")) throw new Error(`Unknown block: ${line}`);
    else out.push(`<p>${inline(line)}</p>`);
  }
  close();
  return out.join("\n");
}

function parse(lang, file, dir = "content") {
  const [head, ...rest] = read(`${dir}/${lang}/${file}`).split(/^(?=\? )/m);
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
  return { file, slug: file.replace(/^\d+-|\.md$/g, ""), title, lead, lines, quiz };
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
<script src="../assets/site.js" defer></script>${body.includes('id="desk"') ? '\n<script src="../assets/desk.js" defer></script>' : ""}
</body>
</html>
`;
}

// The first lesson of each part. The names are in UI.parts.
const PARTS = ["the-job", "first-call", "models", "use-cases", "pm-apps"];

const samples = readdirSync("docs/code").filter((f) => /\.(py|jsonl)$/.test(f)).sort().join();
for (const lang of ["en", "hi"]) if (Object.keys(USES[lang]).sort().join() !== samples) throw new Error(`${lang}: every code file needs a business use`);

const files = readdirSync("content/en").sort();
if (files.join() !== readdirSync("content/hi").sort().join()) throw new Error("English and Hindi lessons do not match");

// Pages without a number or a quiz.
const EXTRAS = ["desk.md", "plan.md", "glossary.md"];

for (const lang of ["en", "hi"]) {
  const ui = UI[lang];
  const extras = EXTRAS.map((f) => parse(lang, f, "pages"));
  const extraLinks = (current) => `<h2>${ui.extras}</h2><ul>${extras.map((e) => `<li><a href="${e.slug}.html"${e.slug === current ? ' aria-current="page"' : ""}>${inline(e.title)}</a></li>`).join("")}</ul>`;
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
<div class="needs">${extraLinks()}<h2>${ui.needs}</h2><ul>${ui.needsList.map((n) => `<li>${n}</li>`).join("")}</ul></div>
</section>
</main>`,
  }));

  for (const e of extras) {
    writeFileSync(`docs/${lang}/${e.slug}.html`, page({
      lang, title: `${e.title} | ${ui.site}`, description: e.lead, path: `${e.slug}.html`,
      body: `<div class="lesson wrap">
<nav class="side" aria-label="${ui.lessons}"><details open><summary>${ui.lessons}</summary><ol>${list}</ol><div class="extras">${extraLinks(e.slug)}</div></details></nav>
<main id="main"><article>
<h1>${inline(e.title)}</h1>
<p class="lead">${inline(e.lead)}</p>
${blocks(e.lines, ui)}
</article></main></div>`,
    }));
  }

  lessons.forEach((l, i) => {
    const prev = lessons[i - 1], next = lessons[i + 1];
    writeFileSync(`docs/${lang}/${l.slug}.html`, page({
      lang, title: `${l.title} | ${ui.site}`, description: l.lead, path: `${l.slug}.html`, slug: l.slug,
      body: `<div class="lesson wrap">
<nav class="side" aria-label="${ui.lessons}"><details open><summary>${ui.lessons}</summary><ol>${list.replace(`<a href="${l.slug}.html">`, `<a href="${l.slug}.html" aria-current="page">`)}</ol><div class="extras">${extraLinks()}</div></details></nav>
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

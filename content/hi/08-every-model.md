title: एक brief, हर model
lead: कंपनियाँ Claude, GPT, Gemini और open models चलाती हैं, अक्सर साथ-साथ। अच्छा brief सबके बीच सफ़र कर लेता है। बदलती है सिर्फ़ packing।

@shift हर model के जादुई prompts जमा करना। | एक brief और एक test set रखना, और हर model के हिसाब से packing बदलना।

## जो हर जगह चलता है

Official guides इन बातों पर एकमत हैं। इन्हें एक बार सीख लीजिए:

- साफ़ काम, और साथ में वह जानकारी जो model को चाहिए।
- उदाहरण, जो दिखाएँ कि नतीजा कैसा चाहिए।
- Tags या headings से साफ़ अलग किए हुए हिस्से।
- आपस में टकराने वाले नियम नहीं। दो नियम उलटे हों, तो कौन-सा माना जाएगा, यह क़िस्मत पर है।
- नापने लायक शब्द। `ज़्यादा से ज़्यादा 40 शब्द` का मतलब होता है। `बहुत लंबा नहीं` का नहीं।
- जवाब code पढ़ेगा, तो structured output।
- एक test set, जो prompt या model बदलते ही दोबारा चले।

## Packing आज़माइए

Brief एक बार भरिए। फिर model बदलिए और देखिए कि क्या कहाँ खिसकता है।

@demo prompt

## GPT, OpenAI का

- **नियम developer message में।** आम क्रम है: पहचान, निर्देश, उदाहरण, और फिर अंत के पास संदर्भ।
- **हर बात एक ही बार कहिए।** OpenAI के मुताबिक़ छोटे prompts से scores बेहतर हुए। नए model पर जाएँ, तो पुराने मोटे-मोटे नियम एक-एक करके हटाइए और हर बार जाँचिए।
- **बताइए कि "हो गया" किसे कहेंगे।** लक्ष्य, कैसा सबूत चाहिए, और कब रुककर पूछना है।
- **Settings इस्तेमाल कीजिए।** Reasoning effort से सोचना तय होता है, verbosity से जवाब की आम लंबाई। Effort `medium` से शुरू कीजिए और एक level नीचे भी जाँचिए।
- **Version पक्का कीजिए।** चालू product में model का पूरा version लिखिए, ताकि बर्ताव रातोंरात न बदले।

## Gemini, Google का

- **उदाहरण हमेशा दीजिए।** Google हर prompt में कुछ उदाहरण देने को कहता है, सब एक ही format में। बहुत ज़्यादा दिए, तो model उन्हीं की नक़ल करने लगता है।
- **ज़रूरी नियम पहले, सवाल आख़िर में।** भूमिका, सीमाएँ और format system instruction में रखिए। फिर सारा संदर्भ, और अंत में सवाल, जो `ऊपर दी गई जानकारी के आधार पर` से शुरू हो।
- **विस्तार चाहिए तो माँगिए।** Gemini 3 अपने आप छोटा जवाब देता है।
- **Temperature मत छेड़िए।** Gemini 3.6 और उसके बाद के models उसे मानते ही नहीं, और उससे पहले के Gemini 3 models पर Google default रखने को कहता है।

## Open models: Llama, Qwen, Mistral, DeepSeek

इन्हें आप ख़ुद भी चला सकते हैं, इसलिए ज़्यादा काम आपका है।

- **Chat template लगाइए।** हर model messages के आसपास अपने छिपे हुए निशान चाहता है। गलत निशान लगे, तो quality बुरी तरह गिरती है। Transformers में `apply_chat_template` सही निशान लगा देता है।
- **Settings model card से लीजिए।** जैसे Qwen3 में thinking चालू और बंद की settings अलग हैं। DeepSeek thinking mode में temperature ले तो लेता है, पर मानता नहीं।
- **पुरानी सोच वापस मत भेजिए,** जब तक card न कहे। Qwen3 को history में सिर्फ़ आख़िरी जवाब चाहिए। DeepSeek में tools चल रहे हों, तो सोच वापस भेजनी पड़ती है।
- **गिनती ख़ुद कीजिए।** Mistral की सलाह है कि शब्दों की गिनती जैसा number आप दीजिए, model से मत गिनवाइए। Rating भी शब्दों में बेहतर है, जैसे कम, मध्यम, ज़्यादा।
- **छोटे model को एक छोटा काम दीजिए।** यह हमारी सलाह है, किसी कंपनी की नहीं: 8B model हो, तो उसे कोसने से पहले काम को बाँटिए और उदाहरण जोड़िए।

## Prompt को दूसरे model पर ले जाना

1. पुराने model पर eval set चलाइए और score लिख लीजिए।
2. Brief को बिना बदले ले जाइए। फिर चलाइए।
3. जो fail हुए, उन्हें पढ़िए। नए model की guide देखकर एक बार में एक ही चीज़ बदलिए।
4. Quality, speed और खर्च की तुलना कीजिए। जो जीते उसे रखिए, और तारीख़ व model का version लिख लीजिए।

यह नौकरी का असली काम है, क्योंकि models बंद होते हैं और prices बदलते हैं। जो इसे बिना घबराए कर ले, वह काम का इंसान है।

@try
Lesson {{claude}} में ठीक किया हुआ prompt लीजिए। उसे दो अलग models पर, उन्हीं पाँच inputs के साथ चलाइए। छोटी table बनाइए: सही या गलत, लंबाई, और क्या बदलना पड़ा। Table portfolio में डालिए। "मुझे prompting आती है" से बेहतर line है "मैंने इसे दूसरे model पर ले जाकर नापा"।
@end

## स्रोत

- [OpenAI: prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) और [सबसे नए GPT model की guide](https://developers.openai.com/api/docs/guides/latest-model)
- [Google: prompt design strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)
- [Hugging Face: chat templates](https://huggingface.co/docs/transformers/chat_templating) और [Qwen3 का model card](https://huggingface.co/Qwen/Qwen3-8B)
- [Mistral: prompting](https://docs.mistral.ai/models/best-practices/prompt-engineering) और [DeepSeek: thinking mode](https://api-docs.deepseek.com/guides/thinking_mode/)

? आपके prompt का score एक model पर 27/30 है। कंपनी दूसरे model पर जा रही है। पहला क़दम?
- सब कुछ नए सिरे से लिखना | एक ही दोपहर में 27 सही जवाब कूड़े में।
- मान लेना कि यहाँ भी 27/30 आएगा | Models सगे भाई-बहन नहीं हैं। और सगों की भी कहाँ बनती है।
* वही test set नए model पर बिना बदलाव चलाना | सही। पहले नापिए, फिर बदलिए।

? एक open model बकवास कर रहा है, जबकि उसका demo अच्छा था। सबसे पहले क्या देखेंगे?
* Chat template | सही। गलत निशान लगें, तो अच्छा model भी नशे में लगता है।
- उसकी कुंडली | शनि बेक़सूर है। Template नहीं।
- बड़ा GPU ख़रीदें या नहीं | वही बकवास मिलेगी, बस जल्दी।

? Prompt में ऊपर लिखा है "छोटा रखो" और नीचे "पूरे विस्तार से समझाओ"। क्या होगा?
- Model बीच का रास्ता निकालेगा | वह पंचायत नहीं है।
* जब तक एक नहीं हटाते, नतीजे का भरोसा नहीं | सही। टकराते नियम bug हैं। Bug की तरह ठीक कीजिए।
- जो वाक्य लंबा है, वह जीतेगा | प्यारी theory है। किसी guide में नहीं है।

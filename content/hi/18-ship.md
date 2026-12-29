title: Online डालिए, फिर नज़र रखिए
lead: Laptop वाले bot का एक ही user है, और वह आपका ही पक्ष लेता है। आज उसे एक page, एक link और एक log मिलेगा।

@shift मेरे laptop पर चलता है, यानी बन गया। | बना तब, जब अजनबी चलाएँ और दिखे कि कहाँ fail होता है।

## दस minute में Git

**Git** आपके project के versions save करता है। **GitHub** उसकी copy online रखता है, और नौकरी देने वाले वहीं देखते हैं। ज़्यादातर दिन इतने commands काफ़ी हैं:

- `git init` से शुरुआत, हर project में एक बार।
- `git status` बताता है कि क्या बदला। हर commit से पहले पढ़िए।
- `git add shop.py` अगले save के लिए file चुनता है।
- `git commit -m "Refuse weak matches"` वजह के साथ save करता है।
- `git push` उसे GitHub पर भेजता है।

सबसे पहले `.gitignore` नाम की file बनाकर ये lines लिखिए, ताकि secrets और logs आपके laptop से बाहर न जाएँ:

`.env`
`.streamlit/secrets.toml`
`log.jsonl`

## इसे चेहरा दीजिए

**Streamlit** एक Python file को web page बना देता है। `app.py` को `shop.py` और `bot.py` के साथ रखिए।

@code app.py

पहले `pip install streamlit`, फिर `streamlit run app.py`। Chat के अलावा क्या-क्या है, यह देखिए: एक सूचना, लंबाई की सीमा, रोज़ की सीमा, इंसानों वाली भाषा में error, और ऐसा log जिसमें phone number नहीं हैं।

## Online डालिए

Streamlit Community Cloud छोटे apps मुफ़्त में चलाता है।

1. `requirements.txt` बनाइए, जिसमें एक line हो: `google-genai`
2. Project को GitHub पर push कीजिए।
3. [share.streamlit.io](https://share.streamlit.io) पर **Create app** चुनिए, फिर अपनी repository और `app.py`।
4. **Advanced settings** में **Secrets** के अंदर अपनी key डालिए: `GEMINI_API_KEY = "your-key"`
5. Link अपने phone पर खोलिए और सबसे बदतमीज़ सवाल पूछिए जो सूझे।

Private repository वाला app private ही शुरू होता है। आप लोगों को बुला सकते हैं, या settings में उसे public कर सकते हैं। उससे पहले model provider के पास खर्च की सीमा लगाइए। Code वाली रोज़ की सीमा app के restart होते ही फिर शून्य से शुरू होती है, इसलिए वह बस speed breaker है।

## नज़र रखिए

Software शोर मचाकर टूटता है। AI तमीज़ से fail होता है, पूरे-पूरे वाक्यों में। इसलिए हर हफ़्ते देखिए:

- **कितने जवाब टाले:** अचानक बढ़ गए? लोग कुछ नया पूछ रहे हैं, या खोज टूट गई है।
- **Errors और धीमे जवाब:** provider की दिक़्क़त है, या आपके code की।
- **हर सवाल का खर्च:** धीरे-धीरे बढ़ रहा है, यानी आपके prompts मोटे हो रहे हैं।
- **बीस असली जवाब, जो आप ख़ुद पढ़ें।** इसकी जगह कोई number नहीं ले सकता।

@code watch.py

मुफ़्त host पर app के restart होते ही files ग़ायब हो सकती हैं। काम गंभीर हो, तो log को database में भेजिए।

## जब बिगड़ जाए

- **पिछला अच्छा version बचाकर रखिए।** वापस जाने में एक minute लगना चाहिए।
- **बंद करने का button रखिए।** तब page पर bot की जगह phone number दिखे।
- **हर release से पहले evals चलाइए।** Models भी बदले जाते हैं, तो उस दिन फिर चलाइए।
- **हर गलती को test case बनाइए।** फिर वह आपको एक ही बार चौंका पाएगी।

@try
अपना bot online डालिए और बिना कुछ समझाए पाँच लोगों को भेजिए। दो दिन बाद `watch.py` चलाइए। जो सवाल सबसे ज़्यादा टला, उसे ठीक कीजिए, `evals.py` में जोड़िए, और दोबारा release कीजिए। पूरी नौकरी आपने एक बार कर ली।
@end

## स्रोत

- [Streamlit: app online डालना (अंग्रेज़ी)](https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/deploy)
- [Streamlit: app share करना (अंग्रेज़ी)](https://docs.streamlit.io/deploy/streamlit-community-cloud/share-your-app)

? Bot एक हफ़्ते से online है और कोई शिकायत नहीं आई। इससे क्या पता चला?
- वह perfect है | या सब पहले जवाब के बाद ही चले गए। चुप्पी तालियाँ नहीं होती।
* लगभग कुछ नहीं, जब तक logs न पढ़ें | सही। नाराज़ users कम ही लिखते हैं। बस चले जाते हैं।
- अब blockchain जोड़ने का समय है | कृपया keyboard से दूर हो जाइए।

? App online है। API key कहाँ रहेगी?
* Host की secrets settings में | सही। Repository में कभी नहीं, "बस अभी के लिए" भी नहीं।
- `app.py` में, छोटा-सा project है | Project छोटा। Bill बड़ा।
- Commit message में, सुरक्षा के लिए | आपने ऐसी तिजोरी बनाई है जो चौराहे पर खुली है।

? नए version के जवाब पहले से ख़राब हैं। पहला क़दम?
- Live site पर ही prompt बदलते रहें, customers के सामने | यह नाटक है, engineering नहीं।
- रुकें, शायद सीख जाए | Live रहने से वह नहीं सीखता। आप सीखते हैं।
* पिछले अच्छे version पर लौटें | सही। पहले नुकसान रोकिए। वजह बाद में ढूँढिए।

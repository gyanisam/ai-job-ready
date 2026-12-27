title: Python और पहली API call
lead: App और model की बातचीत API से होती है: आप text भेजते हैं, text वापस आता है। पहली call में क़रीब दस lines लगती हैं।

@shift जब भी ज़रूरत हो, chat window खोलो। | हर हफ़्ते करना पड़ता है, तो यह एक छोटा program बने जो मेरे बिना चले।

## पहले कितनी Python चाहिए

पूरी Python नहीं चाहिए। इतने से शुरू कीजिए:

- Variables, strings, lists और dictionaries।
- `if`, `for` और functions।
- File पढ़ना, और error message को नीचे से ऊपर पढ़ना।
- `pip` से package install करना।

अगर यह सब नया है, तो एक-दो हफ़्ते [Python के official tutorial](https://docs.python.org/3/tutorial/) को दीजिए और फिर लौटिए। यह site कहीं नहीं जा रही।

## तैयारी

हम Google का Gemini API ले रहे हैं, क्योंकि दिसंबर 2026 में जाँचने पर उसके कई models का free tier था। यही बातें OpenAI, Anthropic और बाकी सब पर भी लागू होती हैं।

1. [Google AI Studio](https://aistudio.google.com/api-keys) में एक key बनाइए।
2. Library install कीजिए: `pip install -U google-genai`
3. Key को environment में रखिए। Mac या Linux पर: `export GEMINI_API_KEY="your-key"`। Windows PowerShell में: `$env:GEMINI_API_KEY="your-key"`

दो चेतावनियाँ:

- **Key को code में कभी मत लिखिए।** जो देखेगा, वह आपका quota खर्च कर सकता है।
- **Free tier पर निजी data कभी मत भेजिए।** Google बताता है कि free tier का content उसके products सुधारने में इस्तेमाल होता है।

## Call कीजिए

@code hello.py

इसे `python hello.py` से चलाइए। एक वाक्य दिख गया, तो आपने AI app बना लिया। छोटा और बेकार है, पर शुरुआत सबकी यहीं से होती है।

## जब न चले

- **API key का error:** इस terminal में variable set नहीं है। दोबारा set कीजिए।
- **Error 429:** आप rate limit पार कर गए। रुकिए, फिर थोड़ा धीरे कोशिश कीजिए।
- **Model not found:** पुराने models हटते रहते हैं। [Model और price की list](https://ai.google.dev/pricing) से मौजूदा नाम लीजिए।

@try
`input` बदलकर वही बात हिंदी में समझाने को कहिए। फिर वही prompt तीन बार चलाइए और जवाब मिलाइए। वे अलग हो सकते हैं, और क्यों, यह आपको lesson {{how-llms-work}} से पता है।
@end

? API key कहाँ रखनी चाहिए?
- Code में, साथ में comment "कृपया चोरी न करें" | चोर comments का बड़ा सम्मान करते हैं।
* Environment variable में, code से बाहर | सही। Code सबको दिख सकता है, key नहीं।
- README में, ताकि team को मिल जाए | Team के साथ पूरे internet को भी मिल जाएगी।

? Error 429 आया। मतलब?
* बहुत ज़्यादा requests हो गईं, धीरे होकर दोबारा कोशिश करें | सही। हर बार fail होने पर थोड़ा और रुकिए।
- Model नाराज़ है | उसकी भावनाएँ नहीं हैं। उसका quota है।
- Python ख़राब है, सब कुछ दोबारा install करें | Laptop नीचे रखिए। पहले message पढ़िए।

? Customers की list का सार निकालना है। Free tier पर भेज दें?
- हाँ, बस नाम और phone number ही तो हैं | इसी वाक्य से कई वकीलों के घर चलते हैं।
- हाँ, अगर model से कह दें कि भूल जाना | वह प्यार से हाँ बोलेगा, और उस हाँ का कोई मतलब नहीं।
* नहीं, free tier का content product सुधारने में लग सकता है | सही। निजी जानकारी भेजने से पहले data की शर्तें पढ़िए।

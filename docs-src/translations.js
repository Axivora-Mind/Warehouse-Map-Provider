/* Translated page bodies for the languages that are not complete yet. A page that is missing here opens in English with a note.
 * Add a page by adding  pageId: '<html>'  - the same HTML structure as the English page (code blocks stay as they are). */
export const BODIES = {
  ta: {
    overview: `<p class="lead">உங்கள் பக்கத்தில் சேர்க்கக்கூடிய கிடங்கு வரைபடம் (எளிய JavaScript, சார்புகள் இல்லை) மற்றும் நேரடித் தரவை உருவகப்படுத்தும் சிறிய Node.js server. இது JSON-இலிருந்து racks, bays, shelves, bins ஆகியவற்றை வரைகிறது; ஊழியர்கள், forklifts, robots, hand carts ஆகியவை உண்மையான சாலைகளில் நகர்வதைக் காட்டுகிறது; picking மற்றும் packing-ஐ இயக்குகிறது; ஒவ்வொரு bay-யையும் இருப்பு அளவுக்கு ஏற்ப வண்ணமிடுகிறது.</p>
<div class="grid">
<div class="card"><b>JSON-இலிருந்து வரைபடம்</b>3 மாதிரிக் கிடங்குகள்: வெவ்வேறு அளவுகள், வடிவங்கள் (செவ்வகம், L-வடிவம்) மற்றும் rack வடிவமைப்புகள்.</div>
<div class="card"><b>நேரடித் தரவு</b>Server-Sent Events stream, REST API, அல்லது நீங்களே POST செய்யும் தரவு.</div>
<div class="card"><b>உண்மையான போக்குவரத்து விதிகள்</b>Go மற்றும் come சாலைகள், நாட்டுக்கு ஏற்ப இடது / வலது, junction வரிசை, parking.</div>
<div class="card"><b>Route line மற்றும் drive mode</b>ஒரு forklift, robot அல்லது ஊழியரைக் click செய்தால் அடுத்த pick-க்கான பாதை தெரியும்; Drive அழுத்தினால் Google Maps போல வரைபடம் திரும்பும்.</div>
</div>
<div class="warn"><b>மாதிரித் தரவு உருவகப்படுத்தப்பட்டது.</b> உங்கள் சொந்தத் தரவை அனுப்பும் வரை ஊழியர்கள், forklifts, robots, இருப்பு அளவுகள் மற்றும் gate எண்ணிக்கைகளை server உருவாக்குகிறது. <code>MODE=external</code> மூலம் உங்கள் தரவை மட்டுமே காட்டலாம்.</div>`,
    quickstart: `<p><b>தேவை:</b> Node.js 18 அல்லது அதற்கு மேல். எதையும் install செய்ய வேண்டியதில்லை (<code>npm install</code> தேவையில்லை).</p>
<pre data-lang="term"><code>> cd warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<table><tr><th>URL</th><th>என்ன தெரியும்</th></tr>
<tr><td><code>http://127.0.0.1:5173/</code></td><td>வரைபடம் மட்டும்</td></tr>
<tr><td><code>http://127.0.0.1:5173/viewer/console.html</code></td><td>Admin console: ஊழியர் / வாகன எண்ணிக்கை, பெயர் மாற்றம், gates, picks, show/hide, theme</td></tr>
<tr><td><code>http://127.0.0.1:5173/designer/</code></td><td>Warehouse designer: அளவுகளை மாற்றினால் வடிவமைப்பு உடனே மாறும்</td></tr>
<tr><td><code>http://127.0.0.1:5173/docs/</code></td><td>இந்த ஆவணம்</td></tr></table>
<h3>கட்டளைகள்</h3>
<table><tr><th>கட்டளை</th><th>பயன்</th></tr>
<tr><td><code>npm start</code></td><td>Server-ஐத் தொடங்கும் (வரைபடம், API, admin console, docs).</td></tr>
<tr><td><code>npm run validate</code></td><td>எல்லா JSON தரவையும் சரிபார்க்கும்.</td></tr>
<tr><td><code>npm test</code></td><td>தானியங்கி சோதனைகளை இயக்கும் (30).</td></tr>
<tr><td><code>node scripts/generate-data.js</code></td><td>Layout spec-இலிருந்து மாதிரித் தரவை மீண்டும் உருவாக்கும்.</td></tr></table>`,
    navigation: `<p class="lead">வரைபடத்தில் ஒரு <b>forklift, robot அல்லது ஊழியரை</b> click செய்யுங்கள். வரைபடம் அவரது <b>route line</b>-ஐ (Google Maps போல நீல நிறத்தில்) எடுக்கப்போகும் பொருட்களுக்கான எண் நிறுத்தங்களுடன் வரைகிறது; ஒரு அட்டை <b>அடுத்த pick</b>, அதற்குப் பிறகு எத்தனை, தூரம் மற்றும் நேரத்தைக் காட்டுகிறது. <b>Drive</b> அழுத்தினால் camera அந்த marker-ஐப் பின்தொடரும்; marker எப்போதும் "மேலே" செல்லும்படி <b>வரைபடம் திரும்பும்</b>.</p>
<h3>யாருக்கு இயக்குவது</h3>
<p><code>routeLine</code> மற்றும் <code>drive</code> ஆகிய இரு option-களும் <code>true</code> (அனைவருக்கும்), <code>false</code> (யாருக்கும் இல்லை), ஒரு வகை (<code>'employee'</code>, <code>'forklift'</code>, <code>'robot'</code>) அல்லது வகைகளின் <b>பட்டியல்</b> (ஏதேனும் இரண்டு அல்லது மூன்றும்) ஏற்கும்.</p>
<pre data-lang="js" data-file="navigation.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  routeLine: true,                    // அனைவருக்கும் route line
  drive: ['employee', 'robot']        // ஊழியர்களும் robots-ம் மட்டும் drive செய்யலாம்
}).then(map => {
  map.setNavigation({ drive: 'forklift' });   // forklifts மட்டும், இயங்கும்போது மாற்றலாம்
});</code></pre>
<h3>Batch picking</h3>
<p>ஒரு picker இனி ஒரு bay-க்குச் சென்று திரும்புவதில்லை. ஒரு ஆர்டர் ஒதுக்கப்படும்போது, அருகில் உள்ள <b>இன்னும் 2 ஆர்டர்கள் வரை</b> அதே picker எடுத்துக்கொள்கிறார், ஒன்றன்பின் ஒன்றாகச் சேகரித்து, பிறகு அனைத்தையும் சேர்த்து ஒப்படைக்கிறார். Route line-இல் 1, 2, 3 நிறுத்தங்களாகத் தெரியும். அமைப்புகள்: <code>data/rules.json</code> → <code>picking.batch</code> (<code>maxItems</code>, <code>maxDistanceM</code>).</p>`
  },
  hi: {
    overview: `<p class="lead">आपके पेज में जोड़ा जा सकने वाला गोदाम का नक्शा (सादा JavaScript, कोई dependency नहीं) और लाइव डेटा का अनुकरण करने वाला छोटा Node.js server। यह JSON से racks, bays, shelves और bins बनाता है; कर्मचारी, forklifts, robots और hand carts को असली सड़कों पर चलते दिखाता है; picking और packing चलाता है; और हर bay को स्टॉक के स्तर के अनुसार रंगता है।</p>
<div class="grid">
<div class="card"><b>JSON से नक्शा</b>3 नमूना गोदाम: अलग-अलग आकार, आकृतियाँ (आयताकार, L-आकार) और rack डिज़ाइन।</div>
<div class="card"><b>लाइव डेटा</b>Server-Sent Events stream, REST API, या आपके अपने POST किए डेटा।</div>
<div class="card"><b>असली यातायात नियम</b>Go और come सड़कें, देश के अनुसार बाएँ / दाएँ, junction की कतार, parking।</div>
<div class="card"><b>Route line और drive mode</b>किसी forklift, robot या कर्मचारी पर click करें तो अगले pick का रास्ता दिखता है; Drive दबाने पर Google Maps की तरह नक्शा घूमता है।</div>
</div>
<div class="warn"><b>नमूना डेटा अनुकरण है।</b> जब तक आप अपना डेटा नहीं भेजते, कर्मचारी, forklifts, robots, स्टॉक की मात्रा और gate की गिनती server बनाता है। <code>MODE=external</code> से केवल आपका डेटा दिखाया जा सकता है।</div>`,
    quickstart: `<p><b>आवश्यकता:</b> Node.js 18 या नया। कुछ install करने की ज़रूरत नहीं (<code>npm install</code> नहीं चाहिए)।</p>
<pre data-lang="term"><code>> cd warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<table><tr><th>URL</th><th>क्या दिखता है</th></tr>
<tr><td><code>http://127.0.0.1:5173/</code></td><td>सिर्फ़ नक्शा</td></tr>
<tr><td><code>http://127.0.0.1:5173/viewer/console.html</code></td><td>Admin console: कर्मचारी / वाहनों की गिनती, नाम बदलना, gates, picks, show/hide, theme</td></tr>
<tr><td><code>http://127.0.0.1:5173/designer/</code></td><td>Warehouse designer: आकार बदलते ही डिज़ाइन तुरंत बदलता है</td></tr>
<tr><td><code>http://127.0.0.1:5173/docs/</code></td><td>यह दस्तावेज़</td></tr></table>
<h3>कमांड</h3>
<table><tr><th>कमांड</th><th>काम</th></tr>
<tr><td><code>npm start</code></td><td>Server शुरू करता है (नक्शा, API, admin console, docs)।</td></tr>
<tr><td><code>npm run validate</code></td><td>सारा JSON डेटा जाँचता है।</td></tr>
<tr><td><code>npm test</code></td><td>स्वचालित परीक्षण चलाता है (30)।</td></tr>
<tr><td><code>node scripts/generate-data.js</code></td><td>Layout spec से नमूना डेटा फिर से बनाता है।</td></tr></table>`,
    navigation: `<p class="lead">नक्शे पर किसी <b>forklift, robot या कर्मचारी</b> पर click करें। नक्शा उसकी <b>route line</b> (Google Maps की तरह नीली) उठाई जाने वाली वस्तुओं के क्रमांकित पड़ावों के साथ खींचता है, और एक कार्ड <b>अगला pick</b>, उसके बाद कितने हैं, दूरी और समय दिखाता है। <b>Drive</b> दबाएँ: camera उस marker के पीछे चलता है और <b>नक्शा घूमता है</b> ताकि marker हमेशा "ऊपर" की ओर चले।</p>
<h3>किसके लिए चालू करें</h3>
<p><code>routeLine</code> और <code>drive</code> दोनों options <code>true</code> (सबके लिए), <code>false</code> (किसी के लिए नहीं), एक प्रकार (<code>'employee'</code>, <code>'forklift'</code>, <code>'robot'</code>) या प्रकारों की <b>सूची</b> (कोई दो या तीनों) लेते हैं।</p>
<pre data-lang="js" data-file="navigation.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  routeLine: true,                    // सबको route line
  drive: ['employee', 'robot']        // सिर्फ़ कर्मचारी और robots drive कर सकते हैं
}).then(map => {
  map.setNavigation({ drive: 'forklift' });   // सिर्फ़ forklifts, चलते समय बदला जा सकता है
});</code></pre>
<h3>Batch picking</h3>
<p>अब picker एक bay तक जाकर लौटता नहीं है। ऑर्डर सौंपे जाने पर वही picker पास के <b>2 और ऑर्डर तक</b> ले लेता है, एक-एक करके इकट्ठा करता है और फिर सबको साथ में सौंपता है। Route line पर ये 1, 2, 3 पड़ाव के रूप में दिखते हैं। सेटिंग: <code>data/rules.json</code> → <code>picking.batch</code> (<code>maxItems</code>, <code>maxDistanceM</code>)।</p>`
  }
};

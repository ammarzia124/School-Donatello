/* Knowledge base — 23 intents × 4 text versions
   en: English display HTML   ur: Roman Urdu display HTML
   urSpeak: Urdu script TTS   hiSpeak: Devanagari TTS fallback */
const KB = [
  {
    keys: ['salam','hi','hello','hey','asalam','assalam','greet','start'],
    keysUr: ['salam','salaam','assalam','hello','hi','shuru','السلام'],
    en: `Assalam o Alaikum! 👋 I'm the Donatello Assistant. Ask me anything in <strong>Urdu or English</strong> about our school, programs, admission, or location!`,
    ur: `السلام علیکم! 👋 میں ڈوناٹیلو اسسٹنٹ ہوں۔ <strong>اردو یا انگریزی</strong> میں کچھ بھی پوچھیں — پروگرامز، داخلہ، لوکیشن!`,
    urSpeak: `السلام علیکم! میں ڈوناٹیلو اسسٹنٹ ہوں۔ آپ اردو یا انگریزی میں کچھ بھی پوچھ سکتے ہیں!`,
    hiSpeak: `अस्सलाम-अलैकुम! मैं डोनाटेलो असिस्टेंट हूँ। आप उर्दू या अंग्रेज़ी में कुछ भी पूछ सकते हैं!`
  },
  {
    keys: ['thank','thanks','thankyou'],
    keysUr: ['shukriya','shukria','meherbani','shukar'],
    en: `You're most welcome! 😊 Feel free to ask anything else or reach us on WhatsApp: <a href="https://wa.me/923701892995" target="_blank">+92 370 1892995</a>`,
    ur: `بہت شکریہ! 😊 کچھ اور پوچھنا ہو تو ضرور بتائیں۔ واٹس ایپ: <a href="https://wa.me/923701892995" target="_blank">+92 370 1892995</a>`,
    urSpeak: `بہت شکریہ! کچھ اور پوچھنا ہو تو ضرور بتائیں۔`,
    hiSpeak: `बहुत शुक्रिया! कुछ और पूछना हो तो ज़रूर बताएं।`
  },
  {
    keys: ['about','who are you','who started','founded','volunteer','origin','what is school'],
    keysUr: ['bare mein','kaun hain','volunteer','shuru kiya','kya hai'],
    en: `School Donatello was started — and is still powered — by <strong>hard-working volunteers</strong> in Peshawar. Our mission: free STEM, digital and vocational education for underprivileged and out-of-school children in KPK. 💙`,
    ur: `اسکول ڈوناٹیلو پشاور میں <strong>رضاکاروں</strong> نے شروع کیا۔ ہمارا مشن: محروم اور اسکول سے باہر بچوں کو مفت STEM، ڈیجیٹل اور پیشہ ورانہ تعلیم دینا۔ 💙`,
    urSpeak: `اسکول ڈوناٹیلو پشاور میں رضاکاروں نے شروع کیا ہے۔ یہ غریب بچوں کو مفت تعلیم دیتا ہے۔`,
    hiSpeak: `स्कूल डोनाटेलो पेशावर में वॉलंटियर्स ने शुरू किया। यह ग़रीब बच्चों को मुफ़्त तालीम देता है।`
  },
  {
    keys: ['everything','tell me all','full detail','overview','summary','introduction','intro','poora','sara','sab kuch','tell me about'],
    keysUr: ['sab batao','sari cheezen','poora batao','sara batao','sab kuch batao','kya kya','overview','sari maloomat'],
    en: `🏫 <strong>School Donatello</strong> is a volunteer-run free school in Peshawar.<br><br>📚 <strong>3 Programs:</strong><br>1️⃣ STEM &amp; Digital Learning — AI, coding, digital literacy<br>2️⃣ Vocational Training — 5 trades: Computer Hardware, Mobile Repair, Tailoring, Beauty &amp; Cosmetology, Junk Arts<br>3️⃣ Community Outreach — out-of-school children, teacher training, entrepreneurship<br><br>📞 <strong>Admission:</strong> <a href="https://wa.me/923701892995" target="_blank">WhatsApp +92 370 1892995</a> — it's free!`,
    ur: `🏫 <strong>اسکول ڈوناٹیلو</strong> پشاور میں رضاکاروں کا مفت اسکول ہے۔<br><br>📚 <strong>3 پروگرام:</strong><br>1️⃣ STEM اور ڈیجیٹل لرننگ — اے آئی، کوڈنگ، ڈیجیٹل خواندگی<br>2️⃣ پیشہ ورانہ تربیت — 5 شعبے: کمپیوٹر ہارڈ ویئر، موبائل مرمت، سلائی، بیوٹی، جنک آرٹس<br>3️⃣ کمیونٹی آؤٹ ریچ — بچوں کا داخلہ، استاد تربیت، کاروبار<br><br>📞 <strong>داخلہ:</strong> <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ +92 370 1892995</a> — مفت!`,
    urSpeak: `اسکول ڈوناٹیلو پشاور میں رضاکاروں کا مفت اسکول ہے۔ ہم STEM تعلیم، پانچ پیشہ ورانہ شعبے اور کمیونٹی آؤٹ ریچ فراہم کرتے ہیں۔ پیشہ ورانہ شعبوں میں کمپیوٹر ہارڈ ویئر، موبائل مرمت، سلائی، بیوٹی اور جنک آرٹس شامل ہیں۔ داخلے کے لیے 03701892995 پر رابطہ کریں۔`,
    hiSpeak: `स्कूल डोनाटेलो पेशावर में वॉलंटियर्स का मुफ़्त स्कूल है। हम STEM तालीम, पाँच वोकेशनल ट्रेड और कम्युनिटी आउटरीच चलाते हैं। दाख़िले के लिए 03701892995 पर संपर्क करें।`
  },
  {
    keys: ['program','course','learn','study','subject','offer','kya sikhate'],
    keysUr: ['program','course','parhna','seekhna','kya karte'],
    en: `We offer <strong>3 programs</strong>:<br>1️⃣ <strong>STEM &amp; Digital Learning</strong> — AI, coding &amp; digital literacy<br>2️⃣ <strong>Vocational Training</strong> — 5 practical trades<br>3️⃣ <strong>Community &amp; Outreach</strong> — out-of-school children, teacher training &amp; entrepreneurship<br><br>Which one would you like to know more about?`,
    ur: `ہم <strong>3 پروگرام</strong> چلاتے ہیں:<br>1️⃣ <strong>STEM اور ڈیجیٹل لرننگ</strong> — اے آئی، کوڈنگ، ڈیجیٹل<br>2️⃣ <strong>پیشہ ورانہ تربیت</strong> — 5 عملی شعبے<br>3️⃣ <strong>کمیونٹی آؤٹ ریچ</strong> — داخلہ، استاد تربیت<br><br>کس کے بارے میں جاننا چاہتے ہیں؟`,
    urSpeak: `ہم تین پروگرام چلاتے ہیں: اسٹیم اور ڈیجیٹل سیکھنا، پیشہ ورانہ تربیت، اور کمیونٹی آؤٹ ریچ۔`,
    hiSpeak: `हम तीन प्रोग्राम चलाते हैं: STEM और डिजिटल लर्निंग, वोकेशनल ट्रेनिंग, और कम्युनिटी आउटरीच।`
  },
  {
    keys: ['stem','ai','digital','tech','coding','code','computer science','artificial','technology'],
    keysUr: ['stem','technology','coding','digital','ai'],
    en: `💡 Our <strong>STEM &amp; Digital Learning</strong> program includes interactive digital courses, AI-focused sessions and hands-on STEM projects. No prior experience needed — open to all learners!`,
    ur: `💡 ہمارے <strong>STEM اور ڈیجیٹل لرننگ</strong> پروگرام میں انٹرایکٹو کورسز، اے آئی سیشنز اور پروجیکٹس شامل ہیں۔ پہلے سے تجربے کی ضرورت نہیں!`,
    urSpeak: `اسٹیم اور ڈیجیٹل لرننگ میں انٹرایکٹو کورسز، اے آئی سیشنز اور ہینڈز آن پروجیکٹس شامل ہیں۔`,
    hiSpeak: `STEM और डिजिटल लर्निंग में इंटरेक्टिव कोर्सेज़, AI सेशन और हैंड्स-ऑन प्रोजेक्ट्स शामिल हैं।`
  },
  {
    keys: ['vocational','trade','skill','practical','hands','hunarmand','hunar'],
    keysUr: ['vocational','trade','skill','hunar','hunarmandi'],
    en: `🔧 Our <strong>Vocational Training</strong> covers 5 trades:<br>🖥️ Computer Hardware<br>📱 Mobile Repair<br>✂️ Tailoring &amp; Fashion Design<br>💄 Beauty &amp; Cosmetology<br>♻️ Junk Arts<br><br>These skills lead directly to employment or self-employment!`,
    ur: `🔧 <strong>پیشہ ورانہ تربیت</strong> میں 5 شعبے ہیں:<br>🖥️ کمپیوٹر ہارڈ ویئر<br>📱 موبائل مرمت<br>✂️ سلائی اور فیشن ڈیزائن<br>💄 بیوٹی اور کاسمیٹولوجی<br>♻️ جنک آرٹس<br><br>یہ مہارتیں سیدھی روزگار کی طرف لے جاتی ہیں!`,
    urSpeak: `پیشہ ورانہ تربیت میں پانچ شعبے ہیں: کمپیوٹر ہارڈ ویئر، موبائل مرمت، سلائی، بیوٹی اور جنک آرٹس۔`,
    hiSpeak: `वोकेशनल ट्रेनिंग में पाँच ट्रेड हैं: कंप्यूटर हार्डवेयर, मोबाइल रिपेयर, टेलरिंग, ब्यूटी और जंक आर्ट्स।`
  },
  {
    keys: ['hardware','computer repair','pc','laptop','cpu','motherboard'],
    keysUr: ['hardware','computer repair','pc','computer'],
    en: `🖥️ <strong>Computer Hardware</strong> — Learn to build, maintain and repair computer systems. A skill in constant demand for homes and businesses!`,
    ur: `🖥️ <strong>کمپیوٹر ہارڈ ویئر</strong> — کمپیوٹر بنانا، برقرار رکھنا اور ٹھیک کرنا سیکھیں۔ ہمیشہ مانگ رہتی ہے!`,
    urSpeak: `کمپیوٹر ہارڈ ویئر میں کمپیوٹر بنانا، برقرار رکھنا اور مرمت کرنا سکھاتے ہیں۔`,
    hiSpeak: `कंप्यूटर हार्डवेयर में कंप्यूटर बनाना, मेंटेन करना और रिपेयर करना सिखाते हैं।`
  },
  {
    keys: ['mobile','phone repair','smartphone','tablet','android','iphone'],
    keysUr: ['mobile','phone repair','smartphone'],
    en: `📱 <strong>Mobile Repair</strong> — Diagnose and fix smartphones and tablets. A highly in-demand skill in Pakistan's growing tech market!`,
    ur: `📱 <strong>موبائل مرمت</strong> — اسمارٹ فون اور ٹیبلیٹ ٹھیک کرنا سیکھیں۔ پاکستان کی بڑھتی ٹیک مارکیٹ میں بہت مانگ!`,
    urSpeak: `موبائل مرمت میں اسمارٹ فون اور ٹیبلیٹ ٹھیک کرنا سکھاتے ہیں۔ پاکستان میں یہ بہت مانگ والی مہارت ہے۔`,
    hiSpeak: `मोबाइल रिपेयर में स्मार्टफोन और टैबलेट ठीक करना सिखाते हैं। पाकिस्तान में यह बहुत माँग वाली स्किल है।`
  },
  {
    keys: ['tailoring','fashion','sewing','stitching','silai','design','cloth','dress'],
    keysUr: ['silai','tailoring','fashion','kapra','design'],
    en: `✂️ <strong>Tailoring &amp; Fashion Design</strong> — From stitching basics to entrepreneurship for creative minds. Perfect for starting your own fashion business!`,
    ur: `✂️ <strong>سلائی اور فیشن ڈیزائن</strong> — سلائی کی بنیادوں سے لے کر اپنا کاروبار شروع کرنے تک۔ تخلیقی ذہنوں کے لیے بہترین!`,
    urSpeak: `سلائی اور فیشن ڈیزائن میں سلائی سے لے کر فیشن کاروبار تک سب سکھاتے ہیں۔`,
    hiSpeak: `टेलरिंग और फैशन डिज़ाइन में सिलाई से लेकर फैशन बिज़नेस तक सब सिखाते हैं।`
  },
  {
    keys: ['beauty','cosmetology','salon','grooming','makeup','skincare','parlour'],
    keysUr: ['beauty','salon','makeup','grooming'],
    en: `💄 <strong>Beauty &amp; Cosmetology</strong> — Professional grooming, skincare and salon skills for a thriving career in Pakistan's growing beauty industry!`,
    ur: `💄 <strong>بیوٹی اور کاسمیٹولوجی</strong> — پروفیشنل گرومنگ، اسکن کیئر اور سیلون مہارتیں۔ پاکستان کی بڑھتی بیوٹی انڈسٹری میں کامیاب کیریئر!`,
    urSpeak: `بیوٹی اور کاسمیٹولوجی میں پروفیشنل گرومنگ اور سیلون مہارتیں سکھاتے ہیں۔`,
    hiSpeak: `ब्यूटी और कॉस्मेटोलॉजी में प्रोफेशनल ग्रूमिंग और सैलून स्किल्स सिखाते हैं।`
  },
  {
    keys: ['junk','arts','recycle','craft','creative','waste','material'],
    keysUr: ['junk arts','recycle','craft','creative'],
    en: `♻️ <strong>Junk Arts</strong> — Turn discarded materials into beautiful, sellable products. Great for creative minds and sustainable enterprise!`,
    ur: `♻️ <strong>جنک آرٹس</strong> — بیکار چیزوں کو خوبصورت، قابل فروخت مصنوعات میں بدلیں۔ تخلیقی اذہان اور پائیدار کاروبار کے لیے!`,
    urSpeak: `جنک آرٹس میں بیکار چیزوں کو خوبصورت پروڈکٹس میں بدلنا سکھاتے ہیں۔`,
    hiSpeak: `जंक आर्ट्स में बेकार चीज़ें सुंदर प्रोडक्ट्स में बदलना सिखाते हैं।`
  },
  {
    keys: ['admission','enroll','join','register','apply','dakhla','entry'],
    keysUr: ['dakhla','admission','enroll','apply','register'],
    en: `To enroll, contact us:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> (Primary)<br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp us here</a><br><br>It's <strong>free and straightforward</strong>!`,
    ur: `داخلے کے لیے:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a><br>💬 <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ</a><br><br><strong>مفت اور آسان</strong> عمل!`,
    urSpeak: `داخلے کے لیے 03701892995 پر کال یا واٹس ایپ کریں۔ عمل آزاد اور آسان ہے۔`,
    hiSpeak: `दाख़िले के लिए 03701892995 पर कॉल या WhatsApp करें। प्रक्रिया मुफ़्त और आसान है।`
  },
  {
    keys: ['fee','cost','price','pay','money','paid','free','charges','faiz','kitne','muft'],
    keysUr: ['fees','faiz','muft','free','kitne paise','kitna'],
    en: `School Donatello is committed to <strong>free and accessible education</strong>. Contact us for details:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> or <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>`,
    ur: `اسکول ڈوناٹیلو <strong>مفت تعلیم</strong> کا عزم رکھتا ہے۔ تفصیل کے لیے:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> یا <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ</a>`,
    urSpeak: `اسکول ڈوناٹیلو غریب بچوں کو مفت تعلیم دیتا ہے۔ تفصیل کے لیے 03701892995 پر رابطہ کریں۔`,
    hiSpeak: `स्कूल डोनाटेलो ग़रीब बच्चों को मुफ़्त तालीम देता है। जानकारी के लिए 03701892995 पर संपर्क करें।`
  },
  {
    keys: ['outreach','rural','out-of-school','village','community','remote','gaon'],
    keysUr: ['outreach','gaon','community','rural','enrollment'],
    en: `🌍 Our <strong>Community &amp; Outreach</strong> program identifies and enrolls out-of-school children from rural and peri-urban Peshawar. We go where the need is greatest!`,
    ur: `🌍 ہمارا <strong>کمیونٹی آؤٹ ریچ</strong> پروگرام دیہی اور نیم شہری پشاور کے اسکول سے باہر بچوں کو تلاش کر کے داخل کرتا ہے۔`,
    urSpeak: `کمیونٹی آؤٹ ریچ میں دیہاتوں کے بچوں کو اسکول سے جوڑتے ہیں۔ استاد تربیت اور کاروبار ورکشاپس بھی ہیں۔`,
    hiSpeak: `कम्युनिटी आउटरीच में गाँव के बच्चों को स्कूल से जोड़ते हैं। टीचर ट्रेनिंग और बिज़नेस वर्कशॉप भी हैं।`
  },
  {
    keys: ['teacher','training','educator','tutor','mentor','ustad','ustani'],
    keysUr: ['teacher training','ustad','ustani','tarbiyat'],
    en: `📚 We run <strong>Teacher Training</strong> programs to build local educator capacity in modern, inclusive methods. We also hold <strong>Entrepreneurship Workshops</strong> for the community!`,
    ur: `📚 ہم <strong>استاد تربیت</strong> پروگرام چلاتے ہیں اور <strong>کاروباری ورکشاپس</strong> بھی کرتے ہیں۔`,
    urSpeak: `ہم استاد تربیت پروگرام اور کاروبار ورکشاپس بھی چلاتے ہیں۔`,
    hiSpeak: `हम टीचर ट्रेनिंग और बिज़नेस वर्कशॉप भी चलाते हैं।`
  },
  {
    keys: ['event','paint','future','upcoming','activity','facebook event'],
    keysUr: ['event','paint the future','upcoming','activity'],
    en: `🎨 Our upcoming event is <strong>"Paint The Future"</strong> — a community event that brings together creativity, colour and hope!<br><br>👉 <a href="https://www.facebook.com/events/956145683624188/" target="_blank">View on Facebook</a>`,
    ur: `🎨 ہمارا آنے والا ایونٹ <strong>"Paint The Future"</strong> ہے — تخلیق، رنگ اور امید کو یکجا کرنے والا کمیونٹی ایونٹ!<br><br>👉 <a href="https://www.facebook.com/events/956145683624188/" target="_blank">فیس بک پر دیکھیں</a>`,
    urSpeak: `ہمارا آنے والا ایونٹ پینٹ دی فیوچر ہے، ایک کمیونٹی ایونٹ! تفصیل فیس بک پر دیکھیں۔`,
    hiSpeak: `हमारा आगामी इवेंट पेंट द फ्यूचर है, एक कम्युनिटी इवेंट! डिटेल फेसबुक पर देखें।`
  },
  {
    keys: ['location','address','where','find','directions','map','kahan','jagah'],
    keysUr: ['location','address','kahan','jagah','pata'],
    en: `📍 Two locations in Peshawar:<br><br><strong>Emerald Lodges:</strong><br>Street 01, House 09, Warsak Road<br><br><strong>Town Iqra:</strong><br>Bilal Market, Town Iqra<br><br><a href="https://maps.google.com/maps?q=Emerald+Lodges,+Warsak+Road,+Peshawar" target="_blank">📌 Google Maps</a>`,
    ur: `📍 پشاور میں دو مقامات:<br><br><strong>ایمرلڈ لاجز:</strong><br>سٹریٹ 01، گھر 09، وارسک روڈ<br><br><strong>ٹاؤن اقراء:</strong><br>بلال مارکیٹ، ٹاؤن اقراء<br><br><a href="https://maps.google.com/maps?q=Emerald+Lodges,+Warsak+Road,+Peshawar" target="_blank">📌 گوگل میپس</a>`,
    urSpeak: `ہمارے دو مقامات ہیں: وارسک روڈ پر ایمرلڈ لاجز اور ٹاؤن اقراء میں بلال مارکیٹ، پشاور۔`,
    hiSpeak: `हमारे दो ठिकाने हैं: वारसक रोड पर एमरल्ड लॉजेज़ और टाउन इक़रा में बिलाल मार्केट, पेशावर।`
  },
  {
    keys: ['contact','phone','number','whatsapp','email','reach','call','rabta'],
    keysUr: ['contact','phone','number','whatsapp','email','rabta'],
    en: `You can reach us:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> (Primary &amp; WhatsApp)<br>📞 <a href="tel:+923339155393">0333 9155393</a><br>✉️ <a href="mailto:Ammargulkhan21@gmail.com">Ammargulkhan21@gmail.com</a><br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>`,
    ur: `ہم سے رابطہ:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> (WhatsApp)<br>📞 <a href="tel:+923339155393">0333 9155393</a><br>✉️ <a href="mailto:Ammargulkhan21@gmail.com">Ammargulkhan21@gmail.com</a>`,
    urSpeak: `ہم سے رابطہ کریں: 03701892995 واٹس ایپ، 03339155393، یا Ammargulkhan21@gmail.com`,
    hiSpeak: `हमसे संपर्क करें: 03701892995 WhatsApp, 03339155393, या Ammargulkhan21@gmail.com`
  },
  {
    keys: ['facebook','instagram','social','fb','insta','media','follow'],
    keysUr: ['facebook','instagram','social','fb','follow'],
    en: `📱 Follow us:<br>👉 <a href="https://www.facebook.com/SchoolDonatelloPeshawar/" target="_blank">Facebook: SchoolDonatelloPeshawar</a><br>👉 <a href="https://www.instagram.com/schooldonatellopeshawar/" target="_blank">Instagram: @schooldonatellopeshawar</a>`,
    ur: `📱 ہمیں فالو کریں:<br>👉 <a href="https://www.facebook.com/SchoolDonatelloPeshawar/" target="_blank">فیس بک: SchoolDonatelloPeshawar</a><br>👉 <a href="https://www.instagram.com/schooldonatellopeshawar/" target="_blank">انسٹاگرام: @schooldonatellopeshawar</a>`,
    urSpeak: `ہمیں فالو کریں: فیس بک SchoolDonatelloPeshawar اور انسٹاگرام schooldonatellopeshawar۔`,
    hiSpeak: `हमें फ़ॉलो करें: Facebook SchoolDonatelloPeshawar और Instagram schooldonatellopeshawar।`
  },
  {
    keys: ['volunteer','madad','help','assist','join team','contribute'],
    keysUr: ['volunteer','madad','help','join','contribute'],
    en: `🤝 Want to <strong>volunteer</strong> with us? We welcome anyone who shares our passion for education!<br><br>📞 <a href="tel:+923701892995">+92 370 1892995</a> or <a href="https://wa.me/923701892995" target="_blank">WhatsApp us</a>`,
    ur: `🤝 <strong>رضاکار</strong> بننا چاہتے ہیں؟ ہم ہر اس شخص کا خیرمقدم کرتے ہیں جو تعلیم سے محبت رکھتا ہو!<br><br>📞 <a href="tel:+923701892995">+92 370 1892995</a> یا <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ</a>`,
    urSpeak: `رضاکار بننا چاہتے ہیں؟ 03701892995 پر کال یا واٹس ایپ کریں۔`,
    hiSpeak: `वॉलंटियर बनना चाहते हैं? 03701892995 पर कॉल या WhatsApp करें।`
  },
  {
    keys: ['donate','partner','fund','sponsor','support','charity','contribution'],
    keysUr: ['donate','partner','fund','support','chanda','madad karna'],
    en: `💙 Support School Donatello! We welcome <strong>partnerships, donations and sponsorships</strong>.<br><br>📞 <a href="tel:+923701892995">+92 370 1892995</a> or <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>`,
    ur: `💙 اسکول ڈوناٹیلو کو سپورٹ کریں! ہم <strong>پارٹنرشپ، عطیات اور اسپانسرشپ</strong> کا خیرمقدم کرتے ہیں۔<br><br>📞 <a href="tel:+923701892995">+92 370 1892995</a> یا <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ</a>`,
    urSpeak: `اسکول ڈوناٹیلو کو سپورٹ کریں۔ ہم پارٹنرشپ اور عطیات کا خیرمقدم کرتے ہیں۔ 03701892995 پر رابطہ کریں۔`,
    hiSpeak: `स्कूल डोनाटेलो को सपोर्ट करें। हम पार्टनरशिप और डोनेशन का स्वागत करते हैं। 03701892995 पर संपर्क करें।`
  },
  {
    keys: ['timing','schedule','waqt','time','hours','class time','kab','when'],
    keysUr: ['timing','schedule','waqt','time','kab','class kab'],
    en: `🕐 For current class timings, please contact us:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> or <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>`,
    ur: `🕐 کلاس ٹائمنگ کے لیے ہم سے رابطہ کریں:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> یا <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ</a>`,
    urSpeak: `کلاس ٹائمنگ کے لیے ہم سے رابطہ کریں: 03701892995`,
    hiSpeak: `क्लास टाइमिंग के लिए हमसे संपर्क करें: 03701892995`
  }
];

const FALLBACK = {
  en: `I'm not sure about that, but our team can help! 😊<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> · <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a><br><br><small style="color:var(--muted)">Seedha hamare team se rabta karen!</small>`,
  ur: `مجھے یقین سے نہیں معلوم، لیکن ہماری ٹیم ضرور مدد کرے گی! 😊<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> · <a href="https://wa.me/923701892995" target="_blank">واٹس ایپ</a>`,
  urSpeak: `مجھے یقین سے نہیں معلوم، لیکن ہماری ٹیم ضرور مدد کرے گی۔ 03701892995 پر واٹس ایپ کریں۔`,
  hiSpeak: `मुझे यक़ीन से नहीं पता, लेकिन हमारी टीम ज़रूर मदद करेगी। 03701892995 पर WhatsApp करें।`
};

export function getReply(text, lang = 'en') {
  const lower = text.toLowerCase().replace(/[^\w\s؀-ۿऀ-ॿ]/g, ' ');
  let best = { score: 0, entry: null };

  for (const entry of KB) {
    const allKeys = lang === 'ur'
      ? [...entry.keys, ...entry.keysUr]
      : entry.keys;
    let score = 0;
    for (const k of allKeys) {
      if (lower.includes(k.toLowerCase())) score++;
    }
    if (score > best.score) best = { score, entry };
  }

  const e = best.entry || FALLBACK;
  return {
    display:   lang === 'ur' ? e.ur      : e.en,
    speak:     lang === 'ur' ? e.urSpeak : e.en.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(),
    speakAlt:  lang === 'ur' ? e.hiSpeak : null,
    speakLang: lang,
    ttsMode:   lang === 'ur' ? 'urdu' : 'english'
  };
}

// Bilingual FAQ data, organized by category id (matches categories.items ids in translations.js)
export const faqData = {
  en: {
    property: [
      {
        q: 'How do I check if a property is legally registered?',
        a: 'Visit your local Sub-Registrar office or the state land records portal to check the registered sale deed, mutation entry, and encumbrance certificate. Always verify the seller\'s title documents before purchase.',
      },
      {
        q: 'What is a mutation entry and why is it important?',
        a: 'Mutation (dakhil-kharij) records the change of ownership in revenue records after a sale, inheritance, or gift. It is important for paying property tax and proving possession, though it does not itself confer ownership title.',
      },
      {
        q: 'Can a tenant be evicted without notice?',
        a: 'No. Landlords must generally follow the notice period stated in the rental agreement or state Rent Control Act, and in most cases must approach a court or Rent Controller — self-help eviction without due process is illegal.',
      },
    ],
    family: [
      {
        q: 'What are the grounds for divorce in India?',
        a: 'Common grounds include cruelty, desertion (2+ years), adultery, conversion, mental disorder, and mutual consent. Specific grounds vary by the personal law (Hindu, Muslim, Christian, or Special Marriage Act) applicable to the couple.',
      },
      {
        q: 'How is child custody decided?',
        a: 'Courts decide custody based on the "best interest of the child," considering the child\'s age, welfare, education, and emotional bond with each parent. Mothers are often preferred for very young children, but this is not absolute.',
      },
      {
        q: 'Do daughters have equal inheritance rights?',
        a: 'Yes. Under the Hindu Succession (Amendment) Act, 2005, daughters have equal coparcenary rights in ancestral property, same as sons.',
      },
    ],
    consumer: [
      {
        q: 'How do I file a consumer complaint?',
        a: 'You can file a complaint online at the National Consumer Helpline (NCH) portal (consumerhelpline.gov.in) or the e-Daakhil portal, or approach the District Consumer Disputes Redressal Commission for claims within its pecuniary limit.',
      },
      {
        q: 'What is the time limit to file a consumer complaint?',
        a: 'Generally, a consumer complaint must be filed within 2 years from the date the cause of action arose (e.g., date of purchase or defect discovery).',
      },
      {
        q: 'Can I get a refund for a defective online purchase?',
        a: 'Yes. Under the Consumer Protection (E-Commerce) Rules, 2020, e-commerce platforms must have a grievance redressal mechanism, and you are entitled to replacement, repair, or refund for defective goods within the warranty/return period.',
      },
    ],
    employment: [
      {
        q: 'Can my employer terminate me without notice?',
        a: 'Notice requirements depend on your employment contract, company policy, and applicable law (e.g., Industrial Disputes Act for workmen). Abrupt termination without cause or notice may be challenged as illegal, especially for workmen under labour law.',
      },
      {
        q: 'What can I do about workplace harassment?',
        a: 'Under the POSH Act, 2013, every workplace with 10+ employees must have an Internal Complaints Committee (ICC). You can file a written complaint with the ICC within 3 months of the incident (extendable).',
      },
      {
        q: 'Is it legal for my employer to withhold my salary?',
        a: 'No, unauthorized withholding of earned wages is illegal under the Payment of Wages Act. You can file a complaint with the labour commissioner\'s office in your state.',
      },
    ],
    criminal: [
      {
        q: 'How do I file an FIR?',
        a: 'Go to the police station having jurisdiction over the offence location and give an oral or written complaint. The police must register a First Information Report (FIR) free of cost for cognizable offences and give you a copy. You can also file it online in many states via the e-FIR portal.',
      },
      {
        q: 'What are my rights if I am arrested?',
        a: 'You have the right to know the grounds of arrest, to inform a relative/friend, to be produced before a magistrate within 24 hours, to consult a lawyer of your choice, and to free legal aid if you cannot afford one.',
      },
      {
        q: 'What is the difference between bailable and non-bailable offences?',
        a: 'In bailable offences, bail is a matter of right and can usually be granted by the police or court. In non-bailable offences, bail is at the discretion of the court and requires a formal bail application.',
      },
    ],
    cyber: [
      {
        q: 'Where do I report online fraud or cybercrime?',
        a: 'Report immediately at cybercrime.gov.in or call the national Cyber Crime Helpline 1930. For financial fraud, report within the "golden hour" to increase the chance of recovering funds.',
      },
      {
        q: 'What should I do if my social media account is hacked?',
        a: 'Immediately change passwords where possible, enable two-factor authentication, report the incident to the platform, and file a complaint at cybercrime.gov.in, especially if impersonation or financial loss is involved.',
      },
      {
        q: 'Is online harassment or stalking a crime?',
        a: 'Yes. Cyberstalking, morphing images, and online harassment are punishable under the Bharatiya Nyaya Sanhita and the Information Technology Act. You can file a complaint at your local police station or cybercrime.gov.in.',
      },
    ],
    women: [
      {
        q: 'What protection is available against domestic violence?',
        a: 'The Protection of Women from Domestic Violence Act, 2005 allows a woman to seek protection orders, residence orders, and monetary relief. Complaints can be filed with a Protection Officer, police, or directly in court.',
      },
      {
        q: 'What is the helpline number for women in distress?',
        a: 'You can call the Women Helpline at 1091 (or 112 for general emergencies) for immediate assistance anywhere in India.',
      },
      {
        q: 'Can a woman claim maintenance from her husband?',
        a: 'Yes, under Section 144 of the Bharatiya Nagarik Suraksha Sanhita (earlier Section 125 CrPC) and personal laws, a wife (and children/parents in some cases) can claim maintenance if she is unable to support herself.',
      },
    ],
    rti: [
      {
        q: 'How do I file an RTI application?',
        a: 'Write an application addressed to the Public Information Officer (PIO) of the relevant department, pay the prescribed fee (usually ₹10), and submit it in person, by post, or online via rtionline.gov.in for central government bodies.',
      },
      {
        q: 'How long does a department have to respond to an RTI?',
        a: 'Generally within 30 days of receipt. If the request concerns life or liberty of a person, the response must come within 48 hours.',
      },
      {
        q: 'What can I do if my RTI is rejected or ignored?',
        a: 'You can file a first appeal with the appellate authority within the same department within 30 days, and if unsatisfied, a second appeal with the State/Central Information Commission.',
      },
    ],
  },

  hi: {
    property: [
      {
        q: 'मैं कैसे जानूं कि कोई संपत्ति कानूनी रूप से पंजीकृत है?',
        a: 'पंजीकृत बिक्री विलेख, म्यूटेशन प्रविष्टि और भार प्रमाणपत्र की जांच के लिए अपने स्थानीय उप-पंजीयक कार्यालय या राज्य भूमि रिकॉर्ड पोर्टल पर जाएं। खरीद से पहले हमेशा विक्रेता के स्वामित्व दस्तावेज़ों की पुष्टि करें।',
      },
      {
        q: 'म्यूटेशन (दाखिल-खारिज) प्रविष्टि क्या है और यह क्यों महत्वपूर्ण है?',
        a: 'म्यूटेशन बिक्री, उत्तराधिकार या उपहार के बाद राजस्व रिकॉर्ड में स्वामित्व परिवर्तन दर्ज करता है। यह संपत्ति कर भुगतान और कब्ज़ा साबित करने के लिए महत्वपूर्ण है, हालांकि यह स्वयं स्वामित्व अधिकार प्रदान नहीं करता।',
      },
      {
        q: 'क्या किरायेदार को बिना नोटिस के बेदखल किया जा सकता है?',
        a: 'नहीं। मकान मालिकों को आमतौर पर किराया समझौते या राज्य किराया नियंत्रण अधिनियम में उल्लिखित नोटिस अवधि का पालन करना होगा, और अधिकांश मामलों में अदालत या किराया नियंत्रक से संपर्क करना होगा — उचित प्रक्रिया के बिना बेदखली अवैध है।',
      },
    ],
    family: [
      {
        q: 'भारत में तलाक के आधार क्या हैं?',
        a: 'सामान्य आधारों में क्रूरता, परित्याग (2+ वर्ष), व्यभिचार, धर्म परिवर्तन, मानसिक विकार और आपसी सहमति शामिल हैं। विशिष्ट आधार दंपति पर लागू व्यक्तिगत कानून (हिंदू, मुस्लिम, ईसाई, या विशेष विवाह अधिनियम) के अनुसार भिन्न होते हैं।',
      },
      {
        q: 'बच्चे की अभिरक्षा (कस्टडी) कैसे तय होती है?',
        a: 'अदालतें "बच्चे के सर्वोत्तम हित" के आधार पर अभिरक्षा तय करती हैं, जिसमें बच्चे की उम्र, कल्याण, शिक्षा और प्रत्येक माता-पिता के साथ भावनात्मक जुड़ाव को ध्यान में रखा जाता है। बहुत छोटे बच्चों के लिए अक्सर माँ को प्राथमिकता दी जाती है, लेकिन यह पूर्ण नियम नहीं है।',
      },
      {
        q: 'क्या बेटियों को समान उत्तराधिकार अधिकार हैं?',
        a: 'हाँ। हिंदू उत्तराधिकार (संशोधन) अधिनियम, 2005 के तहत, बेटियों को पैतृक संपत्ति में बेटों के समान सहभागी अधिकार प्राप्त हैं।',
      },
    ],
    consumer: [
      {
        q: 'मैं उपभोक्ता शिकायत कैसे दर्ज करूं?',
        a: 'आप राष्ट्रीय उपभोक्ता हेल्पलाइन (NCH) पोर्टल (consumerhelpline.gov.in) या ई-दाखिल पोर्टल पर ऑनलाइन शिकायत दर्ज कर सकते हैं, या अपनी दावा राशि की सीमा के अनुसार जिला उपभोक्ता विवाद निवारण आयोग से संपर्क कर सकते हैं।',
      },
      {
        q: 'उपभोक्ता शिकायत दर्ज करने की समय सीमा क्या है?',
        a: 'आमतौर पर, कारण उत्पन्न होने की तारीख (जैसे खरीद की तारीख या दोष का पता चलने की तारीख) से 2 वर्ष के भीतर उपभोक्ता शिकायत दर्ज करनी होती है।',
      },
      {
        q: 'क्या मुझे ऑनलाइन खरीदी गई खराब वस्तु का रिफंड मिल सकता है?',
        a: 'हाँ। उपभोक्ता संरक्षण (ई-कॉमर्स) नियम, 2020 के तहत, ई-कॉमर्स प्लेटफॉर्म के पास शिकायत निवारण तंत्र होना चाहिए, और वारंटी/रिटर्न अवधि के भीतर दोषपूर्ण सामान के लिए आप बदलाव, मरम्मत या रिफंड के हकदार हैं।',
      },
    ],
    employment: [
      {
        q: 'क्या मेरा नियोक्ता मुझे बिना नोटिस के नौकरी से निकाल सकता है?',
        a: 'नोटिस की आवश्यकता आपके रोज़गार अनुबंध, कंपनी नीति और लागू कानून (जैसे कामगारों के लिए औद्योगिक विवाद अधिनियम) पर निर्भर करती है। बिना कारण या नोटिस के अचानक बर्खास्तगी को श्रम कानून के तहत चुनौती दी जा सकती है।',
      },
      {
        q: 'कार्यस्थल पर उत्पीड़न के बारे में मैं क्या कर सकता/सकती हूं?',
        a: 'POSH अधिनियम, 2013 के तहत, 10+ कर्मचारियों वाले हर कार्यस्थल पर एक आंतरिक शिकायत समिति (ICC) होनी चाहिए। आप घटना के 3 महीने के भीतर (बढ़ाया जा सकता है) ICC के पास लिखित शिकायत दर्ज कर सकते हैं।',
      },
      {
        q: 'क्या मेरे नियोक्ता के लिए मेरा वेतन रोकना कानूनी है?',
        a: 'नहीं, अर्जित वेतन को अनधिकृत रूप से रोकना वेतन भुगतान अधिनियम के तहत अवैध है। आप अपने राज्य के श्रम आयुक्त कार्यालय में शिकायत दर्ज कर सकते हैं।',
      },
    ],
    criminal: [
      {
        q: 'मैं एफआईआर कैसे दर्ज करूं?',
        a: 'अपराध स्थल के अधिकार क्षेत्र वाले पुलिस थाने जाएं और मौखिक या लिखित शिकायत दें। संज्ञेय अपराधों के लिए पुलिस को निःशुल्क प्राथमिकी (FIR) दर्ज करनी होगी और आपको एक प्रति देनी होगी। कई राज्यों में आप ई-एफआईआर पोर्टल के माध्यम से ऑनलाइन भी दर्ज कर सकते हैं।',
      },
      {
        q: 'गिरफ्तार होने पर मेरे क्या अधिकार हैं?',
        a: 'आपको गिरफ्तारी के आधार जानने, किसी रिश्तेदार/मित्र को सूचित करने, 24 घंटे के भीतर मजिस्ट्रेट के सामने पेश किए जाने, अपनी पसंद के वकील से परामर्श करने, और यदि आप वहन नहीं कर सकते तो निःशुल्क कानूनी सहायता पाने का अधिकार है।',
      },
      {
        q: 'जमानती और गैर-जमानती अपराधों में क्या अंतर है?',
        a: 'जमानती अपराधों में, जमानत एक अधिकार का मामला है और आमतौर पर पुलिस या अदालत द्वारा दी जा सकती है। गैर-जमानती अपराधों में, जमानत अदालत के विवेक पर होती है और औपचारिक जमानत आवेदन की आवश्यकता होती है।',
      },
    ],
    cyber: [
      {
        q: 'मैं ऑनलाइन धोखाधड़ी या साइबर अपराध की रिपोर्ट कहां करूं?',
        a: 'तुरंत cybercrime.gov.in पर रिपोर्ट करें या राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें। वित्तीय धोखाधड़ी के लिए, धन वापसी की संभावना बढ़ाने हेतु "गोल्डन ऑवर" के भीतर रिपोर्ट करें।',
      },
      {
        q: 'अगर मेरा सोशल मीडिया अकाउंट हैक हो जाए तो क्या करूं?',
        a: 'जहां संभव हो तुरंत पासवर्ड बदलें, टू-फैक्टर ऑथेंटिकेशन सक्षम करें, घटना की सूचना प्लेटफॉर्म को दें, और cybercrime.gov.in पर शिकायत दर्ज करें, विशेष रूप से यदि प्रतिरूपण या वित्तीय नुकसान शामिल हो।',
      },
      {
        q: 'क्या ऑनलाइन उत्पीड़न या पीछा करना अपराध है?',
        a: 'हाँ। साइबरस्टॉकिंग, छवियों को बदलना (मॉर्फिंग), और ऑनलाइन उत्पीड़न भारतीय न्याय संहिता और सूचना प्रौद्योगिकी अधिनियम के तहत दंडनीय हैं। आप अपने स्थानीय पुलिस थाने या cybercrime.gov.in पर शिकायत दर्ज कर सकते हैं।',
      },
    ],
    women: [
      {
        q: 'घरेलू हिंसा के खिलाफ क्या सुरक्षा उपलब्ध है?',
        a: 'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005 एक महिला को सुरक्षा आदेश, निवास आदेश और आर्थिक राहत मांगने की अनुमति देता है। शिकायतें संरक्षण अधिकारी, पुलिस, या सीधे अदालत में दर्ज की जा सकती हैं।',
      },
      {
        q: 'संकट में महिलाओं के लिए हेल्पलाइन नंबर क्या है?',
        a: 'भारत में कहीं भी तत्काल सहायता के लिए आप महिला हेल्पलाइन 1091 (या सामान्य आपात स्थिति के लिए 112) पर कॉल कर सकती हैं।',
      },
      {
        q: 'क्या एक महिला अपने पति से गुज़ारा भत्ता (मेंटेनेंस) का दावा कर सकती है?',
        a: 'हाँ, भारतीय नागरिक सुरक्षा संहिता की धारा 144 (पूर्व में सीआरपीसी धारा 125) और व्यक्तिगत कानूनों के तहत, एक पत्नी (और कुछ मामलों में बच्चे/माता-पिता) गुज़ारा भत्ता का दावा कर सकती है यदि वह स्वयं का भरण-पोषण करने में असमर्थ है।',
      },
    ],
    rti: [
      {
        q: 'मैं आरटीआई आवेदन कैसे दाखिल करूं?',
        a: 'संबंधित विभाग के जन सूचना अधिकारी (PIO) को संबोधित एक आवेदन लिखें, निर्धारित शुल्क (आमतौर पर ₹10) का भुगतान करें, और इसे व्यक्तिगत रूप से, डाक द्वारा, या केंद्र सरकार निकायों के लिए rtionline.gov.in के माध्यम से ऑनलाइन जमा करें।',
      },
      {
        q: 'किसी विभाग को आरटीआई का जवाब देने में कितना समय लगता है?',
        a: 'आमतौर पर प्राप्ति के 30 दिनों के भीतर। यदि अनुरोध किसी व्यक्ति के जीवन या स्वतंत्रता से संबंधित है, तो जवाब 48 घंटों के भीतर आना चाहिए।',
      },
      {
        q: 'अगर मेरी आरटीआई अस्वीकार या अनदेखी कर दी जाए तो मैं क्या कर सकता/सकती हूं?',
        a: 'आप उसी विभाग में अपीलीय प्राधिकारी के पास 30 दिनों के भीतर पहली अपील दायर कर सकते हैं, और यदि संतुष्ट न हों, तो राज्य/केंद्रीय सूचना आयोग के पास दूसरी अपील दायर कर सकते हैं।',
      },
    ],
  },
}

// Official government helplines (numbers are universal; labels are bilingual)
export const helplineData = [
  { id: 'police', number: '100', en: 'Police Emergency', hi: 'पुलिस आपातकाल' },
  { id: 'emergency', number: '112', en: 'National Emergency Number', hi: 'राष्ट्रीय आपातकालीन नंबर' },
  { id: 'women', number: '1091', en: 'Women Helpline', hi: 'महिला हेल्पलाइन' },
  { id: 'child', number: '1098', en: 'Child Helpline', hi: 'चाइल्ड हेल्पलाइन' },
  { id: 'legalaid', number: '15100', en: 'NALSA Free Legal Aid', hi: 'नाल्सा निःशुल्क कानूनी सहायता' },
  { id: 'cyber', number: '1930', en: 'Cyber Crime Helpline', hi: 'साइबर क्राइम हेल्पलाइन' },
  { id: 'senior', number: '14567', en: 'Senior Citizen Helpline', hi: 'वरिष्ठ नागरिक हेल्पलाइन' },
  { id: 'labour', number: '14434', en: 'Shram Suvidha (Labour) Helpline', hi: 'श्रम सुविधा हेल्पलाइन' },
]

// Keyword -> category map used by the rule-based chat assistant.
// Each entry lists trigger keywords (checked in lowercase, English + Hindi/Hinglish terms).
export const chatKeywordMap = [
  { category: 'criminal', keywords: ['fir', 'police', 'arrest', 'bail', 'gिरफ्तार', 'जमानत', 'एफआईआर', 'पुलिस', 'thana', 'थाना'] },
  { category: 'women', keywords: ['domestic violence', 'women helpline', 'maintenance', 'महिला', 'घरेलू हिंसा', 'दहेज', 'dowry', '1091'] },
  { category: 'cyber', keywords: ['cyber', 'hack', 'online fraud', 'phishing', 'साइबर', 'हैक', 'otp fraud', 'upi fraud'] },
  { category: 'employment', keywords: ['salary', 'job', 'termination', 'employer', 'harassment at work', 'नौकरी', 'वेतन', 'बर्खास्त'] },
  { category: 'consumer', keywords: ['refund', 'warranty', 'consumer', 'defective', 'रिफंड', 'उपभोक्ता', 'शिकायत'] },
  { category: 'family', keywords: ['divorce', 'custody', 'marriage', 'inheritance', 'तलाक', 'विवाह', 'उत्तराधिकार', 'शादी'] },
  { category: 'property', keywords: ['property', 'land', 'tenant', 'rent', 'registration', 'संपत्ति', 'ज़मीन', 'किराया', 'मकान'] },
  { category: 'rti', keywords: ['rti', 'right to information', 'आरटीआई', 'सूचना का अधिकार'] },
]

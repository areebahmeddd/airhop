import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "मुख्यपृष्ठावर परत",
  "common.last_updated": "शेवटचे अपडेट: {date}",
  "common.swipe": "पाहण्यासाठी स्वाइप करा",

  "nav.aria": "मुख्य",
  "nav.home": "Airhop मुख्यपृष्ठ",
  "nav.skip": "मजकुरावर जा",
  "nav.architecture": "आर्किटेक्चर",
  "nav.whitepaper": "व्हाइटपेपर",
  "nav.faq": "नेहमीचे प्रश्न",

  "footer.aria": "तळभाग",
  "footer.tagline": "खाजगी मेश संवाद",
  "footer.group.download": "डाउनलोड",
  "footer.group.resources": "संसाधने",
  "footer.group.social": "सोशल मीडिया",
  "footer.group.legal": "कायदेशीर",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "आर्किटेक्चर",
  "footer.link.brand": "ब्रँड किट",
  "footer.link.blog": "ब्लॉग",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "सेवा अटी",
  "footer.link.privacy": "गोपनीयता धोरण",
  "footer.link.license": "प्रकल्प परवाना",
  "footer.credit": "© {author} यांनी {heart} सह बनवले",

  "settings.language.label": "भाषा",
  "settings.language.suggestion": "हे पान मराठीत पहा",
  "settings.language.dismiss": "बंद करा",
  "settings.theme.group": "रंग थीम",
  "settings.theme.light": "फिकट थीम",
  "settings.theme.dark": "गडद थीम",

  "home.hero.release": "नवीनतम आवृत्ती",
  "home.hero.title": "इंटरनेटशिवाय चालणारे संदेशवहन.",
  "home.hero.body":
    "जवळपासचे फोन मिळून Bluetooth मेश तयार करतात आणि तुमचे संदेश पुढे पाठवतात, एंड-टू-एंड एन्क्रिप्ट केलेले. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "सर्व्हर नाहीत",
  "home.hero.body.no_accounts": "खाती नाहीत",
  "home.hero.body.no_tracking": "ट्रॅकिंग नाही",
  "home.hero.download": "ॲप डाउनलोड करा",
  "home.hero.group.mobile": "मोबाइल",
  "home.hero.group.other": "इतर",
  "home.hero.option.zapstore": "Nostr वर स्वाक्षरी केलेले",
  "home.hero.option.apk": "थेट डाउनलोड",
  "home.hero.option.soon": "लवकरच येत आहे",
  "home.hero.option.relay": "रेडिओ नोड",
  "home.hero.badges": "MIT परवाना · मोफत आणि ओपन सोर्स · bitchat सोबत चालते",

  "home.about.eyebrow": "Airhop म्हणजे काय",
  "home.about.title": "बहुतेक ॲप्स एका केंद्रीय सर्व्हरवर अवलंबून असतात.",
  "home.about.sub":
    "सर्व्हरवर पाळत ठेवता येते, तो बंद करता येतो किंवा ब्लॉक करता येतो. Airhop कडे सर्व्हरच नाही, त्यामुळे दबाव आणण्यासाठी कोणतीही कंपनी नाही आणि बंद करण्यासाठी कोणतीही सेवा नाही.",
  "home.about.card": "तांत्रिक आढावा",
  "home.about.link.mesh": "Bluetooth Low Energy मेश",
  "home.about.link.wire_protocol": "वायर प्रोटोकॉल",
  "home.about.link.security_model": "सुरक्षा मॉडेल",
  "home.about.body.built":
    "Airhop हे एक ओपन-सोर्स, क्रॉस-प्लॅटफॉर्म ॲप आहे, जे {mesh} वर एन्क्रिप्ट केलेले पीअर-टू-पीअर संदेशवहन देते. ते {bitchat} च्या पायावर उभारलेले आहे आणि त्याचा {wire_protocol} व {security_model} पुन्हा वापरते. ते इंटरनेटशिवाय पूर्णपणे काम करते, आणि संदेश जवळपासच्या डिव्हाइसमधून आपोआप पुढे जातात (घरात प्रति टप्पा साधारण 30 ते 50 मीटर, मोकळ्या जागेत त्याहून जास्त), 7 टप्प्यांपर्यंत.",
  "home.about.body.identity":
    "तुमची ओळख ही तुमच्या डिव्हाइसवर तयार झालेली {ed25519} की जोडी आहे, जी {ios_keychain} किंवा {android_keystore} मध्ये साठवली जाते. खाती नाहीत, नोंदणी नाही, आणि कोणत्याही सर्व्हरला स्पर्श करणारे काहीच नाही, त्यामुळे ॲप हटवल्यानंतर तुमच्यापर्यंत पोहोचवणारे काहीही मागे उरत नाही.",
  "home.about.body.crypto":
    "प्रत्येक सत्र प्रमाणित हँडशेकसाठी {noise} प्रोटोकॉल वापरते. लाइव्ह थेट संदेश {ratchet} अल्गोरिदम वापरतात, त्यामुळे नंतर एखादी एन्क्रिप्शन की लीक झाली तरी आधी पाठवलेले संदेश उघडता येत नाहीत. आपत्कालीन मिटवणे एका सेकंदापेक्षा कमी वेळात सर्व की आणि संदेश नष्ट करते.",
  "home.about.body.internet":
    "तुम्ही आणि तुमचा संपर्क Bluetooth रेंजच्या बाहेर असता, तेव्हा {nostr} रिले इंटरनेट ब्रिज म्हणून काम करतात आणि {nip17} प्रकारचे gift-wrap केलेले थेट संदेश वापरतात, त्यामुळे तुम्ही दोघे ऑनलाइन असाल तेव्हा मेश जगभर पसरते. {tor} सपोर्ट iOS आणि Android दोन्हींवर {arti} द्वारे उपलब्ध आहे, आणि Tor ब्लॉक करणाऱ्या नेटवर्कसाठी {obfs4}, {snowflake} आणि {webtunnel} ब्रिज आहेत.",
  "home.about.optional.title":
    "Airhop मध्ये काही पर्यायी सुविधा आहेत, ज्या तुम्ही सुरू करू शकता:",
  "home.about.optional.payments.label": "ऑफलाइन पेमेंट:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} प्रोटोकॉल वापरून मेशवर पेमेंट पाठवा आणि प्राप्त करा.",
  "home.about.body.compatible":
    "Airhop हे प्रोटोकॉल स्तरावर bitchat शी सुसंगत आहे. एकाच मेशवरील Airhop डिव्हाइस आणि bitchat डिव्हाइस एकमेकांना आपोआप शोधतात आणि कोणत्याही कॉन्फिगरेशनशिवाय संदेशांची देवाणघेवाण करू शकतात.",

  "home.situations.eyebrow": "कधी गरज पडते",
  "home.situations.title": "नेटवर्क बंद पडेल त्या दिवसासाठी.",
  "home.situations.sub":
    "नैसर्गिक आपत्ती, इंटरनेट बंदी, मोठी आंदोलने, किंवा रेंजबाहेर घालवलेला एखादा साधा शनिवार-रविवार.",
  "home.situations.disaster.label": "आपत्ती",
  "home.situations.disaster.line":
    "टॉवर बंद पडले आहेत. फलकावरील नोटीस तिथून जाणाऱ्या प्रत्येकापर्यंत पोहोचते.",
  "home.situations.offgrid.label": "नेटवर्कबाहेर",
  "home.situations.offgrid.line":
    "पायवाटेवर दुसरा दिवस. सिग्नलची शेवटची रेषा कालच गेली.",
  "home.situations.protest.label": "आंदोलन",
  "home.situations.protest.line":
    "पत्रकावरील एक QR कोड मोर्चासाठी एन्क्रिप्ट केलेले चॅनेल उघडतो.",
  "home.situations.festival.label": "उत्सव",
  "home.situations.festival.line":
    "मैदानावर सिग्नल नाही. संदेश अनोळखी लोकांच्या फोनमधून पुढे जातात.",

  "home.showcase.eyebrow": "ॲप पहा",
  "home.showcase.title": "एक साधा मेसेंजर, ऑफलाइन.",
  "home.showcase.sub":
    "चॅट्स, चॅनेल, वॉलेट आणि ओळख. वरून ओळखीचे, आणि खाली मेश सगळे काम करत असते.",
  "home.showcase.mesh.title": "मेश",
  "home.showcase.mesh.caption":
    "रेंजमधील सगळे लोक, ते किती जवळ आहेत त्यानुसार मांडलेले. आधी कोणालाही जोडावे लागत नाही.",
  "home.showcase.mesh.alt":
    "Airhop ॲपची “मेश” स्क्रीन, ज्यात जवळपासच्या चार व्यक्ती सिग्नलच्या ताकदीनुसार रडारवर मांडलेल्या दिसतात.",
  "home.showcase.chats.title": "चॅट्स",
  "home.showcase.chats.caption":
    "साध्या गप्पा. प्रत्येक संदेश पुढे नेणारे फोन तो उघडू शकत नाहीत.",
  "home.showcase.chats.alt":
    "वीज गेलेली असताना Airhop मधील एक थेट चॅट, जी तीन फोनमधून पुढे पोहोचली.",
  "home.showcase.channels.title": "चॅनेल",
  "home.showcase.channels.caption":
    "एका गल्लीइतकी लहान किंवा एका प्रदेशाइतकी मोठी सार्वजनिक चॅनेल, तिथे असलेल्या कोणासाठीही खुली.",
  "home.showcase.channels.alt":
    "Airhop ॲपची “चॅट्स” स्क्रीन, ज्यात गल्ली, परिसर, शहर आणि प्रदेश यांच्यापुरती सार्वजनिक चॅनेल दिसतात.",
  "home.showcase.wallet.title": "वॉलेट",
  "home.showcase.wallet.caption":
    "शेजारच्या व्यक्तीला Bluetooth द्वारे ecash द्या, दोन्ही फोन ऑफलाइन असतानाही.",
  "home.showcase.wallet.alt":
    "Airhop ॲपची वॉलेट स्क्रीन, ज्यात Bluetooth द्वारे पाठवता येणारी ecash शिल्लक दिसते.",
  "home.showcase.identity.title": "ओळख",
  "home.showcase.identity.caption":
    "साइन अप नाही, फोन नंबर नाही, ईमेल नाही. फक्त तुमच्या फोनवरच राहणारी एक एन्क्रिप्शन की.",
  "home.showcase.identity.alt":
    "Airhop ॲपची प्रोफाइल स्क्रीन, ज्यात खात्याशिवाय डिव्हाइसवर तयार झालेली ओळख दिसते.",

  "home.how.eyebrow": "हे कसे काम करते",
  "home.how.title": "मेश आपोआप तयार होते.",
  "home.how.sub":
    "जवळपासचे नोड Bluetooth वर स्वतःहून दुरुस्त होणारे मेश तयार करतात. इंटरनेट असताना Nostr रिले ते आणखी पुढे नेतात, आणि कोणाच्याही नियंत्रणातील पायाभूत सुविधा लागत नाहीत.",
  "home.how.discover.title": "शोध",
  "home.how.discover.line":
    "Airhop किंवा bitchat चालवणारे फोन Bluetooth वर एकमेकांना आपोआप शोधतात. पेअरिंग नाही, सेटअप नाही.",
  "home.how.relay.title": "पुढे पाठवणे",
  "home.how.relay.line":
    "संदेश फोनकडून फोनकडे जातो, 7 टप्प्यांपर्यंत. मधले फोन ते काय वाहून नेत आहेत ते कधीच पाहू शकत नाहीत.",
  "home.how.reach.title": "आणखी दूर",
  "home.how.reach.line":
    "इंटरनेट असताना Nostr रिले तेच संभाषण आणखी दूर नेतात, हवे असल्यास Tor मधून.",
  "home.how.diagram": "BLE मेश · स्थानिक पीअर-टू-पीअर नेटवर्क",
  "home.how.legend.node": "BLE मेश नोड (ऑफलाइन)",
  "home.how.legend.relay": "अनेक टप्प्यांत पुढे पाठवणे (Noise XX एन्क्रिप्शन)",
  "home.how.legend.bitchat": "त्याच मेशवर bitchat सुसंगत",
  "home.how.legend.nostr": "Nostr ब्रिज (इंटरनेट, ऑनलाइन असताना)",

  "home.map.aria": "Nostr रिले ठिकाणांचा जागतिक नकाशा",
  "home.map.summary": "Nostr ब्रिज · {relays}, जगभरातील {locations}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "हे काय करते",
  "home.features.title": "खरा मेसेंजर, डेमो नाही.",
  "home.features.sub":
    "चॅट, ओळख, नेटवर्किंग आणि पैसे. सगळे काही सिग्नलशिवाय, खात्याशिवाय आणि मध्ये कोणीही नसताना चालण्यासाठी बनवलेले.",

  "home.features.messaging.title": "संदेशवहन",
  "home.features.messaging.summary":
    "मेसेंजरमध्ये असणारे सगळे, मागे कोणत्याही पायाभूत सुविधेशिवाय.",
  "home.features.messaging.dms.name": "थेट संदेश",
  "home.features.messaging.dms.line":
    "एंड-टू-एंड एन्क्रिप्ट केलेले, पोहोचल्याच्या आणि वाचल्याच्या पावत्यांसह.",
  "home.features.messaging.groups.name": "खाजगी चॅनेल आणि गट",
  "home.features.messaging.groups.line":
    "चॅनेलसाठी आमंत्रण लिंक, किंवा 64 सदस्यांपर्यंतची स्वाक्षरी केलेली यादी.",
  "home.features.messaging.location.name": "स्थान चॅनेल",
  "home.features.messaging.location.line":
    "एखाद्या ठिकाणाशी जोडलेली चॅनेल, एका गल्लीपासून प्रदेशापर्यंत.",
  "home.features.messaging.board.name": "नोटीस फलक",
  "home.features.messaging.board.line":
    "एखाद्या भागात 7 दिवसांपर्यंत लावलेल्या नोटिसा.",
  "home.features.messaging.files.name": "फोटो, व्हिडिओ आणि फाइल",
  "home.features.messaging.files.line":
    "कोणताही फॉरमॅट, 1 MiB पर्यंत, सिग्नलची गरज नाही.",
  "home.features.messaging.notes.name": "व्हॉइस नोट",
  "home.features.messaging.notes.line":
    "रेकॉर्ड केलेला आवाज, रस्ता टाइप करण्यापेक्षा जलद.",
  "home.features.messaging.voice.name": "लाइव्ह आवाज आणि व्हिडिओ",
  "home.features.messaging.voice.line":
    "बोलण्यासाठी माइक दाबून ठेवा, किंवा लाइव्ह व्हिडिओ प्रसारित करा, रेंजमधील कोणासाठीही.",
  "home.features.messaging.ring.name": "घंटी",
  "home.features.messaging.ring.line":
    "जवळच्या संपर्काच्या फोनची घंटी वाजवा, म्हणजे ते त्यांचे संदेश पाहतील.",
  "home.features.messaging.forward.name": "साठवून पोहोचवणे",
  "home.features.messaging.forward.line":
    "सील करून जवळच्या फोनद्वारे वाहून नेले जाते, ते त्यांच्यापर्यंत पोहोचेपर्यंत.",

  "home.features.identity.title": "ओळख",
  "home.features.identity.summary":
    "नोंदणी करण्यासारखे काही नाही, जप्त करण्यासारखे काही नाही.",
  "home.features.identity.keys.name": "की जोडीवर आधारित ओळख",
  "home.features.identity.keys.line":
    "याच फोनवर तयार केलेली, OS कीचेनमध्ये साठवलेली.",
  "home.features.identity.names.name": "वाचता येणारी नावे",
  "home.features.identity.names.line":
    "तुमच्या कीवरून तयार होतात, कधीही निवडली किंवा नोंदवली जात नाहीत.",
  "home.features.identity.qr.name": "QR संपर्क",
  "home.features.identity.qr.line": "एका स्कॅनमध्ये त्यांच्या की येतात, फक्त नाव नाही.",
  "home.features.identity.forward.name": "फॉरवर्ड सिक्रसी",
  "home.features.identity.forward.line": "लीक झालेली की जुने संदेश उघडू शकत नाही.",
  "home.features.identity.move.name": "नवीन फोनवर हस्तांतरण",
  "home.features.identity.move.line":
    "चॅट्स आणि वॉलेट नव्या फोनवर जातात, मग जुना फोन स्वतःला मिटवतो.",
  "home.features.identity.panic.name": "आपत्कालीन मिटवणे",
  "home.features.identity.panic.line":
    "प्रत्येक की आणि संदेश एका सेकंदापेक्षा कमी वेळात नष्ट.",

  "home.features.networking.title": "नेटवर्किंग",
  "home.features.networking.summary": "फोन हेच नेटवर्क आहेत.",
  "home.features.networking.mesh.name": "Bluetooth मेश",
  "home.features.networking.mesh.line":
    "इंटरनेट नाही, राउटर नाही, लोकांकडे आधीच असलेल्या फोनवर.",
  "home.features.networking.hops.name": "अनेक टप्प्यांत पुढे पाठवणे",
  "home.features.networking.hops.line": "प्रत्येक फोन संदेश पुढे पाठवतो, 7 टप्प्यांपर्यंत.",
  "home.features.networking.wifi.name": "Wi-Fi जलद मार्ग",
  "home.features.networking.wifi.line":
    "दोन Android किंवा दोन iPhone मध्ये जलद हस्तांतरण.",
  "home.features.networking.lan.name": "स्थानिक नेटवर्क",
  "home.features.networking.lan.line":
    "एकच Wi-Fi किंवा हॉटस्पॉट, iPhone आणि Android एकत्र.",
  "home.features.networking.bridge.name": "मेश ब्रिज",
  "home.features.networking.bridge.line":
    "तुमची सार्वजनिक चॅट रेंजबाहेरच्या लोकांशी इंटरनेटद्वारे जोडते.",
  "home.features.networking.bitchat.name": "bitchat सुसंगत",
  "home.features.networking.bitchat.line":
    "दोन्ही ॲप्स कोणत्याही सेटअपशिवाय एकाच मेशमध्ये सामील होतात.",

  "home.features.internet.title": "इंटरनेट",
  "home.features.internet.summary": "एक विस्तार, कधीही अट नाही.",
  "home.features.internet.nostr.name": "Nostr पर्याय",
  "home.features.internet.nostr.line":
    "थेट संदेश आणि स्थान चॅनेल रेडिओ रेंजच्या पलीकडेही सुरू राहतात.",
  "home.features.internet.relays.name": "स्थानानुसार रिले शोध",
  "home.features.internet.relays.line":
    "300+ स्वतंत्र सार्वजनिक रिले, त्यातला एकही आमचा नाही.",
  "home.features.internet.gateway.name": "इंटरनेट गेटवे",
  "home.features.internet.gateway.line":
    "तुमचे कनेक्शन उसने द्या, म्हणजे जवळचा ऑफलाइन फोन स्थान चॅनेलपर्यंत पोहोचू शकेल.",
  "home.features.internet.tor.name": "Tor एकत्रीकरण",
  "home.features.internet.tor.line":
    "दोन्ही प्लॅटफॉर्मवर Tor मधून मार्ग, त्यामुळे रिलेंना तुमचा IP कधीच दिसत नाही.",

  "home.features.optional.title": "पर्यायी",
  "home.features.optional.summary": "डीफॉल्टनुसार बंद. हवे तेव्हा सुरू.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "शेजारच्या व्यक्तीला पैसे द्या, दोन्ही फोन ऑफलाइन असतानाही.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning नेटवर्कवर bitcoin मध्ये टॉप अप करा किंवा पैसे काढा.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Nostr संपर्काला पैसे द्या, त्यांच्या कीशी लॉक करून, म्हणजे फक्त तेच ते खर्च करू शकतील.",
  "home.features.optional.recovery.name": "वॉलेट रिकव्हरी",
  "home.features.optional.recovery.line":
    "12 शब्द नवीन फोनवर तुमची शिल्लक पुन्हा उभी करतात.",

  "home.compare.eyebrow": "तुलना",
  "home.compare.title": "ऑफलाइन, अतिरिक्त हार्डवेअरशिवाय, आणि खुले.",
  "home.compare.sub":
    "इथले प्रत्येक ॲप कशात तरी चांगले आहे. पण नेटवर्क चालत नसताना त्यांपैकी काहीच चालतात.",
  "home.compare.col.project": "प्रकल्प",
  "home.compare.col.transport": "ट्रान्सपोर्ट",
  "home.compare.col.encryption": "एन्क्रिप्शन",
  "home.compare.col.offline": "ऑफलाइन चालते",
  "home.compare.col.hardware_free": "अतिरिक्त हार्डवेअर नाही",
  "home.compare.col.open_source": "ओपन सोर्स",
  "home.compare.mark.yes": "हो",
  "home.compare.mark.no": "नाही",
  "home.compare.mark.partial": "अंशतः, क्लायंट ओपन सोर्स आहेत, सर्व्हर नाहीत",
  "home.compare.mark.partial_hint": "क्लायंट ओपन सोर्स आहेत, सर्व्हर नाहीत",
  "home.compare.transport.servers": "केंद्रीकृत सर्व्हर",
  "home.compare.transport.onion": "ओनियन राउटिंग (सर्व्हिस नोड)",
  "home.compare.transport.nostr": "Nostr रिले",
  "home.compare.transport.lora": "LoRa रेडिओ",
  "home.compare.transport.sub_ghz": "मालकीचा सब-GHz रेडिओ",

  "home.explore.eyebrow": "खुले आणि प्रामाणिक",
  "home.explore.title": "इथला प्रत्येक दावा तपासता येतो.",
  "home.explore.sub":
    "कोड, प्रोटोकॉल आणि योजना सार्वजनिक आहेत. मर्यादाही. आमच्या शब्दावर विश्वास ठेवण्याआधी स्वतः तपासा.",
  "home.explore.audit.chip": "ऑडिट बाकी",
  "home.explore.audit.headline":
    "Airhop चे अद्याप कोणतेही बाह्य सुरक्षा ऑडिट झालेले नाही.",
  "home.explore.audit.body":
    "{headline} सर्व कोड वैयक्तिकरीत्या तपासला जातो आणि रिलीजपूर्वी {review} मधून जातो, आणि हे वापरत असलेली क्रिप्टोग्राफिक लायब्ररी Cure53 कडून ऑडिट झालेली आहे, पण ते ॲपच्याच औपचारिक ऑडिटची जागा घेऊ शकत नाही. {version} साठी एक ऑडिट नियोजित आहे. तोपर्यंत संवेदनशील कामांसाठी यावर अवलंबून राहू नका.",
  "home.explore.audit.link.review": "सुरक्षा पुनरावलोकन एजंट",
  "home.explore.source.title": "सोर्स कोड",
  "home.explore.source.desc":
    "सगळे काही GitHub वर MIT अंतर्गत. इश्यू, पुल रिक्वेस्ट आणि चर्चा खुल्या आहेत.",
  "home.explore.protocol.title": "प्रोटोकॉल तपशील",
  "home.explore.protocol.desc":
    "नेमका वायर फॉरमॅट, BLE UUID आणि स्थिरांक, bitchat सोबत सामायिक.",
  "home.explore.architecture.title": "आर्किटेक्चर",
  "home.explore.architecture.desc":
    "संपूर्ण तांत्रिक तपशील, पाठवा दाबण्यापासून रेडिओवरील बाइट्सपर्यंत.",
  "home.explore.roadmap.title": "रोडमॅप",
  "home.explore.roadmap.desc":
    "v0.5.0 ते v2.0.0 पर्यंतची आवृत्ती उद्दिष्टे, नियोजित ऑडिटसह.",
  "home.explore.vision.title": "दृष्टिकोन",
  "home.explore.vision.desc":
    "Airhop का अस्तित्वात आहे, आणि दबावाखालीही न बदलणारी तत्त्वे.",
  "home.explore.brand.title": "ब्रँड किट",
  "home.explore.brand.desc":
    "पिक्सेल पक्षी, रंग आणि टायपोग्राफीचे नियम, प्रेस साहित्य आणि तयार मजकूर.",

  "home.contribute.eyebrow": "या प्रकल्पाला पाठिंबा द्या",
  "home.contribute.title": "स्वतंत्र, आणि सर्वांसमोर.",
  "home.contribute.sub":
    "कोणतेही गुंतवणूकदार नाहीत, जाहिराती नाहीत, आणि सशुल्क योजना नाही. प्रत्येक सुविधा कोणत्याही परिस्थितीत मोफत राहते, आणि हे काम ज्यांना ते उपयुक्त वाटते त्या लोकांच्या पाठिंब्यावर चालते.",
  "home.contribute.sponsor.donate": "एकदाच देणगी द्या",
  "home.contribute.sponsor.github": "GitHub वर प्रायोजक व्हा",

  "page.architecture.eyebrow": "दस्तऐवजीकरण",
  "page.architecture.title": "आर्किटेक्चर",
  "page.architecture.toc": "या पानावर",

  "page.blog.title": "ब्लॉग",
  "page.blog.meta": "नेटवर्क, एन्क्रिप्शन, ऑफलाइन पेमेंट आणि रेडिओ यांवरील लेख.",
  "page.blog.back": "ब्लॉगवर परत",

  "page.faq.eyebrow": "नेहमीचे प्रश्न",
  "page.faq.title": "वारंवार विचारले जाणारे प्रश्न",
  "page.faq.meta": "Airhop बद्दलचे सामान्य प्रश्न.",
  "page.faq.contact":
    "ज्या प्रश्नांची उत्तरे इथे नाहीत, ते {email} वर पाठवता येतात किंवा {github} वर चर्चा सुरू करून विचारता येतात.",

  "page.brand.eyebrow": "ब्रँड",
  "page.brand.title": "ब्रँड किट",
  "page.brand.meta":
    "लेख, स्टोअर लिस्टिंग, भाषण किंवा README मध्ये Airhop दाखवण्यासाठी साहित्य आणि नियम. संदर्भ आणि प्रेससाठी मोफत वापरता येईल.",

  "page.legal.eyebrow": "कायदेशीर",
  "page.privacy.title": "गोपनीयता धोरण",
  "page.terms.title": "सेवा अटी",

  "page.notfound.title": "पान सापडले नाही",
  "page.notfound.body": "तुम्ही शोधत असलेले पान अस्तित्वात नाही किंवा हलवले गेले आहे.",

  "page.english_only": "हे पान फक्त इंग्रजीत उपलब्ध आहे.",

  "seo.breadcrumb.home": "मुख्यपृष्ठ",

  "seo.home.title": "Airhop — खाजगी, ऑफलाइन-फर्स्ट मेसेंजर",
  "seo.home.description":
    "iOS आणि Android साठी खाजगी पीअर-टू-पीअर संदेशवहन. इंटरनेट नाही, सर्व्हर नाहीत, खाती नाहीत. कुठेही Bluetooth मेशवर संवाद साधा.",

  "seo.architecture.title": "आर्किटेक्चर — Airhop",
  "seo.architecture.description":
    "Airhop वरपासून खालपर्यंत कसे काम करते: ओळख, ट्रान्सपोर्ट निवड, Bluetooth मेश, एन्क्रिप्शन, इंटरनेट स्तर, Tor, ऑफलाइन ecash, आणि bitchat सुसंगत वायर फॉरमॅट.",
  "seo.architecture.breadcrumb": "आर्किटेक्चर",
  "seo.architecture.headline": "Airhop आर्किटेक्चर",
  "seo.architecture.summary":
    "Airhop चा संपूर्ण तांत्रिक तपशील: ओळख, ट्रान्सपोर्ट, Bluetooth मेश, एन्क्रिप्शन, Nostr इंटरनेट स्तर, Tor, Cashu वॉलेट, आणि वायर फॉरमॅट.",

  "seo.blog.title": "ब्लॉग — Airhop",
  "seo.faq.title": "वारंवार विचारले जाणारे प्रश्न — Airhop",
  "seo.faq.description":
    "Airhop चे Bluetooth मेश संदेशवहन, एन्क्रिप्शन, ऑफलाइन पेमेंट, Nostr इंटरनेट स्तर आणि bitchat सुसंगतता यांबद्दल उत्तरे.",
  "seo.faq.breadcrumb": "नेहमीचे प्रश्न",

  "seo.brand.title": "ब्रँड किट — Airhop",
  "seo.brand.description":
    "Airhop ब्रँड किट: पिक्सेल पक्षी चिन्ह, वर्डमार्क, रंग आणि टायपोग्राफीचे नियम, प्रेस साहित्य आणि तयार मजकूर.",
  "seo.brand.breadcrumb": "ब्रँड किट",

  "seo.privacy.title": "गोपनीयता धोरण — Airhop",
  "seo.privacy.description":
    "Airhop डेटा कसा हाताळते: खाती नाहीत, सर्व्हर नाहीत, ट्रॅकिंग नाही. तुमची ओळख आणि संदेश तुमच्या डिव्हाइसवरच राहतात.",
  "seo.privacy.breadcrumb": "गोपनीयता धोरण",

  "seo.terms.title": "सेवा अटी — Airhop",
  "seo.terms.description": "Airhop ॲप आणि वेबसाइटच्या वापरासंबंधीच्या अटी.",
  "seo.terms.breadcrumb": "सेवा अटी",

  "seo.notfound.title": "पान सापडले नाही — Airhop",
  "seo.notfound.description":
    "तुम्ही शोधत असलेले पान अस्तित्वात नाही किंवा हलवले गेले आहे.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} रिले",
    other: "{count} रिले",
  },
  "home.map.locations": {
    one: "{count} ठिकाण",
    other: "{count} ठिकाणे",
  },
};

export const locale: Locale = { strings, plurals };

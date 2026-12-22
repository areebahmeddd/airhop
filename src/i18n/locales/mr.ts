// mr: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "मागे",
  "common.close": "बंद करा",
  "common.cancel": "रद्द करा",
  "common.ok": "ठीक आहे",
  "common.done": "पूर्ण झाले",
  "common.continue": "सुरू ठेवा",
  "common.try_again": "पुन्हा प्रयत्न करा",
  "common.camera_failed": "कॅमेरा उघडता आला नाही",
  "common.add": "जोडा",
  "common.remove": "काढा",
  "common.delete": "हटवा",
  "common.copy": "कॉपी करा",
  "common.copied": "कॉपी केले",
  "common.share": "शेअर करा",
  "common.settings": "सेटिंग्ज",
  "common.on": "सुरू",
  "common.off": "बंद",

  // ---- Dates ----
  "format.today": "आज",
  "format.yesterday": "काल",
  "format.just_now": "आत्ताच",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "चॅट्स",
  "nav.tab.mesh": "मेश",
  "nav.tab.wallet": "वॉलेट",
  "nav.tab.profile": "तुम्ही",
  "a11y.tab.new_peers": "{label}, जवळपास कोणीतरी नवीन",
  "nav.notifications": "सूचना",
  "chat.subtab.channels": "चॅनेल",
  "chat.subtab.direct": "थेट",
  "chat.subtab.dms": "थेट संदेश",
  "chat.search.placeholder": "चॅट शोधा…",
  "chat.search.a11y": "चॅट आणि संदेश शोधा",
  "chat.search.close": "शोध बंद करा",
  "chat.search.clear": "शोध साफ करा",
  "chat.filter.a11y": "चॅट फिल्टर करा",
  "chat.filter.all": "सर्व",
  "chat.filter.unread": "न वाचलेले",
  "chat.filter.groups": "गट",
  "chat.filter.verified": "पडताळलेले",
  "chat.filter.nearby": "जवळपास",
  "chat.filter.private": "खाजगी",
  "chat.filter.none": "या फिल्टरशी जुळणारे कोणतेही चॅट नाही",
  "mesh.view.radar": "रडार दृश्य",
  "mesh.view.list": "सूची दृश्य",
  "mesh.view.radar_short": "रडार",
  "mesh.view.list_short": "सूची",

  // ---- Legal document names ----
  "legal.last_updated": "अखेरचे अपडेट: {date}",
  "legal.terms": "सेवा अटी",
  "legal.privacy": "गोपनीयता धोरण",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "खाजगी मेश संवाद",
  "onboarding.welcome.cta": "सुरू करा",
  "onboarding.welcome.cta_hint": "सुरू ठेवण्यासाठी खालील अटींना सहमती द्या",
  "onboarding.welcome.consent_a11y": "सेवा अटी आणि गोपनीयता धोरणाला सहमती द्या",
  "onboarding.welcome.open_terms": "सेवा अटी उघडा",
  "onboarding.welcome.open_privacy": "गोपनीयता धोरण उघडा",
  "onboarding.welcome.consent":
    "{cta} वर टॅप करून, तुम्ही आमच्या {terms} आणि {privacy} यांना सहमती देता.",
  "onboarding.welcome.transfer": "दुसऱ्या फोनवरून हस्तांतरित करा",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "तुमची ओळख तयार होत आहे",
  "onboarding.identity.body":
    "या डिव्हाइसवर तुमच्या क्रिप्टोग्राफिक की तयार होत आहेत.\nकाहीही कुठेही पाठवले जात नाही.",
  "onboarding.identity.failed_heading": "तुमच्या की तयार करता आल्या नाहीत",
  "onboarding.identity.failed_body":
    "या डिव्हाइसने Airhop ला त्या सुरक्षितपणे साठवू दिल्या नाहीत. पुन्हा प्रयत्न करा, किंवा फोन रीस्टार्ट करून Airhop पुन्हा उघडा.",
  "onboarding.identity.steps_list_a11y":
    "पायऱ्या: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519 स्थिर की जोडी तयार होत आहे",
  "onboarding.identity.step.ed25519": "Ed25519 स्वाक्षरी की जोडी तयार होत आहे",
  "onboarding.identity.step.keychain": "तुमच्या की OS कीचेनमध्ये साठवत आहे",
  "onboarding.identity.step.peer_id": "पीअर ID तयार होत आहे",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "मेशवरील तुमचे नाव",
  "onboarding.username.peer_id": "पीअर ID",
  "onboarding.username.card_full_a11y":
    "मेशवरील तुमचे नाव {username} आहे. पीअर ID {peerID}. अल्गोरिदम: {algorithm}. स्टोरेज: {storage}. खाते आवश्यक: {account}.",
  "onboarding.username.explanation":
    "हे वापरकर्तानाव तुमच्या सार्वजनिक कीवरून निश्चित पद्धतीने तयार होते. तुमचा पीअर ID पाहणाऱ्या प्रत्येक डिव्हाइसवर ते सारखेच असते.",
  "onboarding.username.cta": "Airhop मध्ये प्रवेश करा",
  "onboarding.username.prop.algorithm": "अल्गोरिदम",
  "onboarding.username.prop.storage": "स्टोरेज",
  "onboarding.username.prop.storage_value": "फक्त OS कीचेन",
  "onboarding.username.prop.account": "खाते आवश्यक",
  "onboarding.username.prop.account_value": "नाही",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "दुसऱ्या फोनवरून हस्तांतरित करा",
  "onboarding.transfer.preparing": "तयारी सुरू आहे",
  "onboarding.transfer.scan_heading": "हा कोड तुमच्या जुन्या फोनने स्कॅन करा",
  "onboarding.transfer.step_open": "तुमच्या जुन्या फोनवर Airhop उघडा",
  "onboarding.transfer.step_go": "{tab} वर जा, नंतर {row}",
  "onboarding.transfer.step_scan": "तो या कोडकडे धरा",
  "onboarding.transfer.network_note":
    "दोन्ही फोन एकाच वाय-फायवर किंवा हॉटस्पॉटवर असणे आवश्यक आहे. काहीही इंटरनेटवरून जात नाही.",
  "onboarding.transfer.qr_a11y":
    "हस्तांतरण कोड. तो तुमच्या जुन्या फोनवरील Airhop ने स्कॅन करा.",
  "onboarding.transfer.offline_title": "वाय-फायशी कनेक्ट करा",
  "onboarding.transfer.offline_body":
    "दोन्ही फोन एकाच वाय-फायवर ठेवा, किंवा एका फोनवर हॉटस्पॉट सुरू करून दुसऱ्याने त्याला जोडा. इंटरनेटची गरज नाही.",
  "onboarding.transfer.incoming": "{name} हस्तांतरित करत आहे",
  "onboarding.transfer.confirm_title": "तुमचा जुना फोन तपासा",
  "onboarding.transfer.confirm_body":
    "तुमच्या जुन्या फोनवर हेच शब्द दिसायला हवेत. वेगळे शब्द दिसले, किंवा काहीच दिसले नाही, तर रद्द करा.",
  "onboarding.transfer.confirm_cta": "जुळतात",
  "onboarding.transfer.waiting_old": "तुमच्या जुन्या फोनवर {action} वर टॅप करा",
  "onboarding.transfer.receiving": "प्राप्त होत आहे {percent}%",
  "onboarding.transfer.saving": "या फोनवर जतन करत आहे",
  "onboarding.transfer.releasing": "तुमच्या जुन्या फोनवर पूर्ण करत आहे",
  "onboarding.transfer.keep_open": "हे पूर्ण होईपर्यंत दोन्ही फोनवर ॲप उघडे ठेवा.",
  "onboarding.transfer.check_title": "तुमचा जुना फोन तपासा",
  "onboarding.transfer.check_body":
    "सर्व काही या फोनवर आले आहे. पुढे जाण्यापूर्वी, तुमच्या जुन्या फोनवर तो मिटवला गेल्याचे दिसत असल्याची खात्री करा, किंवा त्यावर “हा फोन मिटवा” निवडा.",
  "onboarding.transfer.failed_title": "हस्तांतरण पूर्ण झाले नाही",
  "onboarding.transfer.failed_canceled":
    "तुमच्या जुन्या फोनवर हस्तांतरण रद्द केले गेले. येथे काहीही जतन झाले नाही.",
  "onboarding.transfer.failed_interrupted":
    "कनेक्शन तुटले. येथे काहीही जतन झाले नाही.",
  "onboarding.transfer.failed_storage":
    "आलेले या फोनला जतन करता आले नाही, म्हणून काहीही ठेवले गेले नाही.",
  "onboarding.transfer.failed_incompatible":
    "तुमच्या जुन्या फोनवर Airhop ची नवीन आवृत्ती आहे. हा फोन अपडेट करा, नंतर पुन्हा प्रयत्न करा.",
  "onboarding.transfer.failed_unavailable":
    "हा फोन लोकल नेटवर्क कनेक्शन उघडू शकत नाही.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop मध्ये स्वागत आहे!",
  "onboarding.hello.p1":
    "Airhop हा bitchat वर आधारित एक स्वतंत्र, ओपन सोर्स साइड प्रोजेक्ट आहे. तो bitchat प्रकल्पाशी संलग्न नाही किंवा त्याने मान्यता दिलेला नाही, आणि कोणत्याही विद्यमान ॲपची किंवा सेवेची नक्कल नाही, फक्त असे काहीतरी जे बनवायला आणि समुदायासोबत शेअर करायला मला आवडते.",
  "onboarding.hello.p2":
    "ही पहिली iOS आणि Android आवृत्ती आहे, त्यामुळे मी मित्रांसोबत चाचणी केली असली तरी तुम्हाला काही बग आढळण्याची शक्यता आहे. तसे झाल्यास, किंवा एखाद्या वैशिष्ट्याची कल्पना असल्यास, मला तुमच्याकडून ऐकायला आवडेल. {github} वर इश्यू उघडा किंवा मला {email} वर ईमेल पाठवा.",
  "onboarding.hello.p3":
    "Airhop तुम्हाला उपयोगी वाटत असल्यास, {github} वर स्टार द्या किंवा {store} वर पुनरावलोकन लिहा. त्यामुळे अधिक लोकांना हा प्रकल्प सापडतो. वापरून पाहिल्याबद्दल धन्यवाद!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "तुमचा फोन विचारण्यापूर्वी",
  "onboarding.primer.lede": "प्रत्येक परवानगी काय करते, आणि काय करत नाही, ते येथे आहे.",
  "onboarding.primer.bluetooth.title": "ब्लूटूथ",
  "onboarding.primer.bluetooth.body":
    "जवळपासची डिव्हाइस शोधते आणि त्यांच्यामध्ये संदेश पुढे पाठवते. यातून मेश तयार होते आणि ते इंटरनेट कनेक्शनशिवाय काम करते.",
  "onboarding.primer.location.title": "स्थान",
  "onboarding.primer.location.body":
    "तुम्हाला गल्लीपासून प्रदेशापर्यंत जवळच्या भागांच्या चॅनेलमध्ये ठेवते. Airhop तुम्हाला कधीही ट्रॅक करत नाही, आणि तुमचे अचूक स्थान तुमच्या डिव्हाइसबाहेर कधीही जात नाही.",
  "onboarding.primer.notifications.title": "सूचना",
  "onboarding.primer.notifications.body":
    "ॲप बंद असतानाही नवीन संदेशांच्या सूचना मिळवा. सूचना तुमच्या डिव्हाइसवरच तयार होतात, कोणत्याही सर्व्हरशिवाय.",
  "onboarding.primer.footnote":
    "तुम्ही नकार देऊ शकता. संदेश तरीही इंटरनेटवरून जातात, आणि तुम्ही नंतर सेटिंग्जमध्ये तुमचा निर्णय बदलू शकता.",
  "onboarding.primer.cta_a11y": "परवानगी विनंत्यांकडे पुढे जा",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ब्लूटूथ ॲक्सेस",
  "permission.bluetooth.purpose": "मेशद्वारे जवळपासची डिव्हाइस शोधणे",
  "permission.location.label": "स्थान ॲक्सेस",
  "permission.location.purpose": "ब्लूटूथ रेंजपलीकडील स्थान चॅनेलपर्यंत पोहोचणे",
  "permission.open_settings": "सेटिंग्ज उघडा",
  "permission.not_now": "आता नाही",
  "permission.blocked_title": "{label} बंद आहे",
  "permission.blocked_body": "{purpose} यासाठी सेटिंग्जमध्ये ते सुरू करा.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "काहीतरी चुकले",
  "error.boundary.body":
    "Airhop ला एक अनपेक्षित समस्या आली आणि जे दाखवत होते ते थांबवावे लागले.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "तुमच्या की उघडता येत नाहीत",
  "launch.keys_unreadable_body":
    "तुमच्या फोनने Airhop च्या की अनलॉक केल्या नाहीत. फोन अनलॉक करा, नंतर पुन्हा प्रयत्न करा.",
  "launch.start_over": "मिटवा आणि नव्याने सुरू करा",
  "launch.start_over_confirm_title": "हा फोन मिटवायचा?",
  "launch.start_over_confirm_body":
    "या फोनवरील तुमची ओळख, संदेश, संपर्क आणि वॉलेट नष्ट होतात, आणि तुम्ही नवीन व्यक्ती म्हणून पुन्हा सुरुवात करता. हे पूर्ववत करता येणार नाही.",

  // ---- App lock ----
  "lock.title": "Airhop लॉक आहे",
  "lock.body": "तुमच्या फोनच्या स्क्रीन लॉकने ते अनलॉक करा.",
  "lock.unlock": "अनलॉक करा",
  "lock.auth_prompt": "Airhop उघडण्यासाठी हे तुम्हीच आहात याची खात्री करा",

  // ---- Chats: channel list ----
  "chat.channels.default": "डीफॉल्ट चॅनेल",
  "chat.channels.yours": "तुमचे चॅनेल",
  "chat.channels.none": "अद्याप कोणतेही चॅनेल नाही",
  "chat.channels.none_hint":
    "चॅनेलमध्ये सामील होण्यासाठी किंवा नवीन तयार करण्यासाठी वरील {plus} वर टॅप करा.",
  "chat.channels.none_desc":
    "अद्याप कोणतेही चॅनेल नाही. सामील होण्यासाठी किंवा नवीन तयार करण्यासाठी शीर्षभागातील जोडा बटण वापरा.",
  "chat.channels.show_fewer": "कमी डीफॉल्ट चॅनेल दाखवा",
  "chat.channels.show_less": "कमी दाखवा",
  "chat.channels.info": "चॅनेल माहिती",
  "chat.channels.pin": "चॅनेल पिन करा",
  "chat.channels.unpin": "चॅनेल अनपिन करा",
  "chat.channels.mute": "चॅनेल म्यूट करा",
  "chat.channels.unmute": "चॅनेल अनम्यूट करा",
  "chat.channels.leave": "चॅनेल सोडा",
  "chat.channels.leave_confirm": "सोडा",
  "chat.channels.clear_body":
    "{name} मधील सर्व संदेश हटवायचे? हे पूर्ववत करता येणार नाही.",
  "chat.channels.leave_body":
    "{name} सोडायचे? तुम्हाला त्याचे संदेश मिळणे बंद होईल, आणि त्याचा इतिहास या डिव्हाइसवरून काढला जाईल.",
  "chat.channels.more_options": "{name} साठी अधिक पर्याय",
  "chat.channels.row_hint": "अधिक पर्यायांसाठी दोनदा टॅप करून धरून ठेवा",
  "chat.channels.teleported_tag": "{level}  ·  दुरून",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "चॅट साफ करा",
  "chat.dm.remove_contact": "संपर्क काढा",
  "chat.dm.block": "या व्यक्तीला ब्लॉक करा",
  "chat.dm.block_confirm": "ब्लॉक करा",
  "chat.dm.delete": "चॅट हटवा",
  "chat.dm.delete_body":
    "हे संभाषण तुमच्या सूचीतून काढते आणि त्यातील संदेश हटवते. संपर्क ठेवला जातो, आणि त्यांच्याकडून नवीन संदेश आल्यास नवीन चॅट सुरू होते.",
  "chat.dm.in_range": "रेंजमध्ये",
  "chat.dm.row_hint": "अधिक पर्यायांसाठी दोनदा टॅप करून धरून ठेवा",
  "chat.dm.none": "कोणतेही थेट संदेश नाहीत",
  "chat.dm.none_desc":
    "एन्क्रिप्ट केलेले थेट चॅट सुरू करण्यासाठी “मेश” टॅबवर जा आणि एखाद्या व्यक्तीवर टॅप करा.",
  "chat.dm.contact_info": "संपर्क माहिती",
  "chat.group.info": "गट माहिती",
  "chat.dm.pin": "चॅट पिन करा",
  "chat.dm.unpin": "चॅट अनपिन करा",
  "chat.dm.mute": "चॅट म्यूट करा",
  "chat.dm.unmute": "चॅट अनम्यूट करा",
  "chat.dm.clear_body":
    "{name} यांच्यासोबतचे सर्व संदेश हटवायचे? हे पूर्ववत करता येणार नाही.",
  "chat.dm.remove_contact_body":
    "{name} यांना काढायचे? यामुळे संभाषण हटवले जाते आणि संपर्क विसरला जातो. त्यांनी पुन्हा संदेश पाठवल्यास ते तरीही तुमच्यापर्यंत पोहोचू शकतात.",
  "chat.dm.block_body":
    "{name} यांना ब्लॉक करायचे? ते जवळपास असले तरी “मेश” टॅबवर ते तुम्हाला दिसणार नाहीत आणि त्यांच्याकडून तुम्हाला संदेश मिळणार नाहीत.",
  "chat.dm.more_options": "{name} यांच्यासाठी अधिक पर्याय",
  "chat.dm.remove_contact_short": "संपर्क काढा",
  "chat.dm.block_short": "संपर्क ब्लॉक करा",
  "chat.dm.signing_key_refused":
    "कोणीतरी {name} यांच्यासाठी वेगळी की सादर केली, आणि Airhop ने ती नाकारली. हे चॅट आधीपासून असलेली की कायम ठेवते.",
  "chat.dm.delete_short": "चॅट हटवा",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "संदेश साफ करा",
  "chat.clear_confirm": "साफ करा",
  "chat.group_badge": "गट",
  "chat.more": "अधिक",
  "chat.no_messages": "अद्याप कोणतेही संदेश नाहीत",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "मसुदा: {draft}",
  "chat.presence.nearby_none": "जवळपास कोणी नाही",
  "chat.presence.active_none": "कोणी सक्रिय नाही",
  "chat.you": "तुम्ही",
  "chat.a11y.channel": "चॅनेल {name}",
  "chat.a11y.group": "गट {name}",
  "chat.a11y.muted": "म्यूट केलेले",
  "chat.a11y.pinned": "पिन केलेले",
  "chat.pin_limit": "तुम्ही जास्तीत जास्त {max} चॅट पिन करू शकता",
  "chat.pin_limit_body": "जागा करण्यासाठी एक अनपिन करा.",

  // ---- Chats: start something new ----
  "chat.new.title": "काहीतरी नवीन सुरू करा",
  "chat.new.channel": "खाजगी चॅनेल तयार करा",
  "chat.new.channel_label": "खाजगी चॅनेल",
  "chat.new.channel_desc":
    "लिंक असलेले कोणीही सामील होऊ शकेल असे चॅनेल. नवीन तयार करा, किंवा तुम्हाला पाठवलेल्या लिंकने सामील व्हा.",
  "chat.new.group": "खाजगी गट तयार करा",
  "chat.new.group_label": "खाजगी गट",
  "chat.new.group_desc":
    "ठरावीक लोक निवडा. जास्तीत जास्त 64. ब्लूटूथद्वारे, आणि इंटरनेट सुरू असताना इंटरनेटद्वारे.",
  "chat.new.place": "geohash द्वारे एखाद्या ठिकाणी जा",
  "chat.new.place_label": "एखाद्या ठिकाणी जा",
  "chat.new.place_desc": "कोणत्याही ठिकाणचे स्थान चॅनेल त्याच्या geohash द्वारे उघडा.",
  "chat.new.reach": "पोहोच",
  "chat.new.reach_internet": "सदस्यांपर्यंत ब्लूटूथ आणि इंटरनेटद्वारे पोहोचते.",
  "chat.new.reach_mesh": "ब्लूटूथ रेंजमध्ये काम करते, इंटरनेटवरून नाही.",
  "chat.new.reach_internet_desc":
    "सदस्यांपर्यंत इंटरनेटद्वारेही पोहोचते. चॅनेल सक्रिय आहे हे रिले पाहू शकतात, पण त्याचे संदेश किंवा त्यात कोण आहे हे कधीही नाही.",
  "chat.new.reach_mesh_desc":
    "स्थानिक मेशवरच राहते. सर्वात खाजगी, काहीही ब्लूटूथ रेंजबाहेर जात नाही.",
  "chat.new.join_link": "आमंत्रण लिंकने खाजगी चॅनेलमध्ये सामील व्हा",
  "chat.new.back_to_chooser": "निवडीकडे परत जा",
  "chat.new.create_channel": "चॅनेल तयार करा",
  "chat.new.name_required": "आधी चॅनेलचे नाव लिहा",
  "chat.new.name_taken": "ते नाव आधीच घेतले आहे",
  "chat.new.create": "तयार करा",
  "chat.new.e2ee": "एंड-टू-एंड एन्क्रिप्ट केलेले. फक्त सदस्य संदेश वाचू शकतात.",
  "chat.new.invite_only":
    "फक्त आमंत्रणाने. तुम्ही ज्यांच्यासोबत लिंक शेअर कराल ते कोणीही सामील होऊ शकतात. इतर सर्वांपासून, जवळपासच्या लोकांपासूनही, ते लपलेले राहते.",
  "chat.new.name_exists": "या नावाचे चॅनेल आधीच अस्तित्वात आहे.",
  "chat.new.reach_bluetooth_chip": "फक्त ब्लूटूथ",
  "chat.new.reach_internet_chip": "ब्लूटूथ + इंटरनेट",
  "chat.new.have_link": "आमंत्रण लिंकने सामील व्हा",

  // ---- Chats: join by link ----
  "chat.join.title": "लिंकने सामील व्हा",
  "chat.join.not_airhop": "ती Airhop लिंक नाही.",
  "chat.join.reach_internet": "सदस्यांपर्यंत ब्लूटूथ आणि इंटरनेटद्वारे पोहोचते.",
  "chat.join.reach_mesh": "ब्लूटूथ रेंजमध्येच राहते.",
  "chat.join.contact_card": "संपर्क कोड. त्यांना तुमच्या संपर्कांमध्ये जोडते आणि चॅट उघडते.",
  "chat.join.unverified": "ती लिंक पडताळता आली नाही",
  "chat.join.unverified_body":
    "संपर्क कोड त्याच्याच कीशी जुळत नाही, म्हणून तो जोडला गेला नाही. त्यांना नवीन कोड पाठवायला सांगा.",
  "chat.join.paste": "क्लिपबोर्डवरून पेस्ट करा",
  "chat.join.join": "सामील व्हा",
  "chat.join.public_channel": "सार्वजनिक चॅनेल {name}. जवळपासचे कोणीही ते वाचू शकते.",
  "chat.join.private_channel": "खाजगी चॅनेल {name}. {reach}",
  "chat.join.dm_with": "{name} यांच्याशी थेट संदेश.",
  "chat.join.joined_as": "{name} म्हणून सामील झालात",
  "chat.join.name_clash_body":
    "तुम्ही आधीच वेगळ्या {name} मध्ये आहात. चॅनेलची नावे फक्त लेबले असतात, म्हणून या आमंत्रणाने स्वतःचे चॅनेल उघडले आणि तुम्ही असलेल्या चॅनेलला काहीही झालेले नाही.",
  "chat.join.paste_hint":
    "Airhop लिंक airhop:// ने सुरू होते. येथे एखादी पेस्ट करा, किंवा टॅप केलेल्या लिंकने भरलेली लिंक तपासा.",
  "chat.join.key_note":
    "खाजगी चॅनेलच्या आमंत्रणात एन्क्रिप्शन की असते, त्यामुळे सामील होणे लगेच होते आणि इतर कोणाकडूनही काहीही मागितले जात नाही.",
  "chat.join.offline_note":
    "ऑफलाइन काम करते. लिंक या डिव्हाइसवरच वाचली जाते, आणि चॅनेल त्याच्या निर्मात्याने ठरवल्याप्रमाणे पोहोचते.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ते क्षेत्र उघडता आले नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.",
  "chat.jump.title": "एखाद्या ठिकाणी जा",
  "chat.jump.globe": "पृथ्वीगोलावर निवडा",
  "chat.jump.globe_note": "कोणत्याही ठिकाणी फिरवा. ऑफलाइन काम करते.",
  "chat.jump.saved": "जतन केलेली ठिकाणे",
  "chat.jump.nearby": "जवळपास",
  "chat.jump.anywhere": "कोठेही सार्वजनिक स्थान चॅनेल उघडा, तुम्ही नसलेल्या ठिकाणीसुद्धा.",
  "chat.jump.geohash_note":
    "त्याचा geohash लिहा. ज्यांचे स्थान त्या क्षेत्रात येते ते सर्व हे चॅनेल शेअर करतात.",
  "chat.jump.teleport_note":
    "तुम्ही जवळून नव्हे, दुरून दिसता. ते फक्त इंटरनेटद्वारे पोहोचते.",
  "chat.jump.level_cell": "{level} क्षेत्र",
  "chat.jump.already_here": "तुम्ही आधीच येथे आहात. “जा” तुमचे {name} चॅनेल उघडते.",
  "chat.jump.dir.n": "उ",
  "chat.jump.dir.ne": "उ-पू",
  "chat.jump.dir.e": "पू",
  "chat.jump.dir.se": "द-पू",
  "chat.jump.dir.s": "द",
  "chat.jump.dir.sw": "द-प",
  "chat.jump.dir.w": "प",
  "chat.jump.dir.nw": "उ-प",
  "chat.jump.open_n": "उत्तरेकडील क्षेत्र उघडा",
  "chat.jump.open_ne": "ईशान्येकडील क्षेत्र उघडा",
  "chat.jump.open_e": "पूर्वेकडील क्षेत्र उघडा",
  "chat.jump.open_se": "आग्नेयेकडील क्षेत्र उघडा",
  "chat.jump.open_s": "दक्षिणेकडील क्षेत्र उघडा",
  "chat.jump.open_sw": "नैऋत्येकडील क्षेत्र उघडा",
  "chat.jump.open_w": "पश्चिमेकडील क्षेत्र उघडा",
  "chat.jump.open_nw": "वायव्येकडील क्षेत्र उघडा",
  "chat.jump.open_place": "{name} उघडा",
  "chat.jump.remove_place": "{name} जतन केलेल्या ठिकाणांमधून काढा",
  "chat.jump.go": "जा",
  "chat.jump.how":
    "geohash शोधण्यासाठी: स्थान चॅनेल उघडा > त्याच्या नावावर टॅप करा > तेथून तो कॉपी करा.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "फिरवण्यासाठी ओढा · झूम करण्यासाठी पिंच करा · लक्ष केंद्रित करण्यासाठी टॅप करा",
  "chat.globe.zoom_in": "क्षेत्र निवडण्यासाठी झूम इन करा",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} वर जा",
  "chat.globe.larger": "मोठे क्षेत्र",
  "chat.globe.smaller": "लहान क्षेत्र",
  "chat.globe.label": "पृथ्वीगोल, {cell} वर केंद्रित",
  "chat.globe.adjust": "क्षेत्राचा आकार बदलण्यासाठी वर किंवा खाली स्वाइप करा",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "प्रत्येक सदस्यापर्यंत पोहोचता आले नाही. ते जवळपास असताना पुन्हा प्रयत्न करा.",
  "chat.group.you_were_added": "तुम्हाला {name} मध्ये जोडले गेले.",
  "chat.timer.you_set_1": "तुम्ही नाहीसे होणारे संदेश 1 दिवसावर सेट केले",
  "chat.timer.you_set_7": "तुम्ही नाहीसे होणारे संदेश 7 दिवसांवर सेट केले",
  "chat.timer.you_set_30": "तुम्ही नाहीसे होणारे संदेश 30 दिवसांवर सेट केले",
  "chat.timer.you_off": "तुम्ही नाहीसे होणारे संदेश बंद केले",
  "chat.timer.you_set_local_1": "तुम्ही या फोनवर नाहीसे होणारे संदेश 1 दिवसावर सेट केले",
  "chat.timer.you_set_local_7": "तुम्ही या फोनवर नाहीसे होणारे संदेश 7 दिवसांवर सेट केले",
  "chat.timer.you_set_local_30":
    "तुम्ही या फोनवर नाहीसे होणारे संदेश 30 दिवसांवर सेट केले",
  "chat.timer.you_off_local": "तुम्ही या फोनवर नाहीसे होणारे संदेश बंद केले",
  "chat.timer.peer_set_1": "{name} यांनी नाहीसे होणारे संदेश 1 दिवसावर सेट केले",
  "chat.timer.peer_set_7": "{name} यांनी नाहीसे होणारे संदेश 7 दिवसांवर सेट केले",
  "chat.timer.peer_set_30": "{name} यांनी नाहीसे होणारे संदेश 30 दिवसांवर सेट केले",
  "chat.timer.peer_off": "{name} यांनी नाहीसे होणारे संदेश बंद केले",
  "chat.timer.sheet_shared":
    "आतापासून पाठवलेल्या संदेशांसाठी, दोन्ही फोनवर. प्रत्येक संदेशाची उलटगणती पाठवणाऱ्याच्या फोनवर तो पाठवल्यापासून, आणि दुसऱ्या फोनवर तो पहिल्यांदा वाचल्यापासून सुरू होते. स्क्रीनशॉट रोखता येत नाहीत.",
  "chat.timer.sheet_pending":
    "या फोनवर सेट केले. तुम्ही पुढच्या वेळी कनेक्ट असाल तेव्हा ते {name} यांच्यापर्यंत पोहोचेल, नंतर दोन्ही फोनवर लागू होईल.",
  "chat.timer.sheet_bitchat":
    "फक्त या फोनवर. {name} यांचे ॲप सामायिक टायमरला सपोर्ट करत नाही.",
  "chat.timer.sheet_local":
    "सध्या फक्त या फोनवर. {name} यांचे ॲप सामायिक टायमरला सपोर्ट करत असल्यास, तुम्ही पुढच्या वेळी कनेक्ट व्हाल तेव्हा ते त्यांच्यापर्यंत पोहोचेल.",
  "chat.group.invited": "तुम्हाला {name} मध्ये आमंत्रित केले आहे.",
  "chat.group.invited_you": "तुम्हाला {name} मध्ये आमंत्रित केले",
  "chat.group.decline": "नकार द्या",
  "chat.group.decline_title": "{name} साठीचे आमंत्रण नाकारायचे?",
  "chat.group.decline_body":
    "{name} तुमच्या संपर्कांमध्ये नाहीत. त्यांना ब्लॉकही करा, म्हणजे त्यांच्याकडून तुम्हाला पुन्हा आमंत्रणे किंवा संदेश मिळणार नाहीत.",
  "chat.group.decline_block": "नकार द्या आणि ब्लॉक करा",
  "chat.group.you_were_removed":
    "तुम्हाला {name} मधून काढले गेले. तुम्ही आता येथे संदेश वाचू किंवा पाठवू शकत नाही.",
  "chat.group.removed_you": "तुम्हाला {name} मधून काढले",
  "chat.group.add_failed": "त्यांना जोडता आले नाही",
  "chat.group.add_failed_body":
    "काहीही बदलले नाही. एकतर ते सध्या पोहोचण्याजोगे नाहीत, गट 64 सदस्यांनी भरलेला आहे, किंवा तुम्ही त्याचे निर्माते नाही.",
  "chat.group.remove_failed": "त्यांना काढता आले नाही",
  "chat.group.remove_failed_body":
    "काहीही बदलले नाही. गट तयार करणारी व्यक्तीच त्यात कोण आहे हे बदलू शकते.",
  "chat.group.leave_creator_body":
    "{name} सोडायचा? हा गट तुम्ही तयार केला आहे, आणि फक्त निर्माताच सदस्य जोडू किंवा काढू शकतो, त्यामुळे तुम्ही सोडल्यानंतर कोणालाही ते करता येणार नाही. त्याचा इतिहास या डिव्हाइसवरून काढला जाईल.",
  "chat.group.e2ee": "एंड-टू-एंड एन्क्रिप्ट केलेले. फक्त सदस्य संदेश वाचू शकतात.",
  "chat.group.cap":
    "तुम्ही निवडलेले जास्तीत जास्त 64 लोक. आमंत्रण लिंक नाही, त्यामुळे कोणीही फॉरवर्ड केलेल्या लिंकने सामील होत नाही.",
  "chat.group.reach":
    "ब्लूटूथ रेंजमधील सदस्यांना संदेश थेट मिळतात. इतरांना ते इंटरनेट सुरू असताना इंटरनेटद्वारे, किंवा ते पुन्हा रेंजमध्ये आल्यावर मिळतात.",
  "chat.group.members_label": "सदस्य",
  "chat.group.none_in_range":
    "रेंजमध्ये कोणी नाही. गट तयार करताना सदस्य जवळपास असणे आवश्यक आहे.",
  "chat.group.create_title": "गट तयार करा",
  "chat.group.name_placeholder": "गटाचे नाव",
  "chat.group.create": "तयार करा",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "स्थानिक मेश · फक्त ब्लूटूथ",
  "chat.scope.mesh_desc":
    "ब्लूटूथ रेंजमधील (सुमारे 10 ते 100 मीटर) डिव्हाइसपर्यंत पोहोचते. इंटरनेटची गरज नाही. स्थानिक समन्वयासाठी योग्य.",
  "chat.scope.block": "गल्ली · ~100m",
  "chat.scope.block_desc":
    "गल्लीएवढी व्याप्ती. संदेश इंटरनेटद्वारे ब्रिज केले जातात, त्यामुळे ब्लूटूथ रेंजबाहेरील पण जवळचे लोकही सहभागी होऊ शकतात.",
  "chat.scope.neighborhood": "परिसर · ~1km",
  "chat.scope.neighborhood_desc":
    "परिसराएवढी व्याप्ती. रिलेच्या मदतीने, त्यामुळे थेट ब्लूटूथ जोडणी नसतानाही भागातील लोकांपर्यंत पोहोचता येते.",
  "chat.scope.city": "शहर · ~10km",
  "chat.scope.city_desc":
    "संपूर्ण शहराचे चॅनेल. महानगर भागातील लोकांपर्यंत पोहोचण्यासाठी स्थानानुसार निवडलेले इंटरनेट रिले वापरते.",
  "chat.scope.province": "राज्य · ~100km",
  "chat.scope.province_desc":
    "राज्याएवढी व्याप्ती. शेकडो किलोमीटरपर्यंत प्रादेशिक पोहोचीसाठी इंटरनेटद्वारे ब्रिज केलेले.",
  "chat.scope.country": "देश किंवा प्रदेश · ~1000km",
  "chat.scope.country_desc":
    "संपूर्ण देशाएवढी व्याप्ती. प्रदेशातील कोणताही Airhop किंवा bitchat वापरकर्ता सामील होऊन संदेश वाचू शकतो.",
  "chat.transport.bluetooth": "फक्त ब्लूटूथ",
  "chat.transport.both": "ब्लूटूथ + इंटरनेट",
  "chat.transport.internet": "फक्त इंटरनेट",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "आदेश /{cmd}: {hint}",
  "chat.cmd.hug_hint": "उबदार मिठी पाठवा",
  "chat.cmd.slap_hint": "मोठ्या ट्राउट माशाने चापट मारा",
  "chat.cmd.emote_needs_target": "कोणाला ते लिहा, जसे /{command} @नाव",
  "chat.status.sending": "पाठवत आहे…",
  "chat.status.undo_send": "पाठवणे पूर्ववत करा",
  "chat.status.undo": "पूर्ववत करा",
  "chat.status.sent": "पाठवले",
  "chat.status.received": "प्राप्त झाले",
  "chat.status.failed": "अयशस्वी",
  "chat.status.canceled": "रद्द केले",
  "chat.status.waiting": "प्रतीक्षेत",
  "chat.status.sending_short": "पाठवत आहे",
  "chat.status.receiving": "प्राप्त होत आहे",
  "chat.thread.not_available": "येथे उपलब्ध नाही",
  "chat.thread.relay_no_media":
    "रेडिओ नोड संदेश पोहोचवतो पण कोणतेही संलग्नक किंवा व्हॉइस नोट उघडत नाही.",
  "chat.thread.private_channel": "खाजगी चॅनेल",
  "chat.thread.location_channel": "स्थान चॅनेल",
  "chat.thread.public_channel": "सार्वजनिक चॅनेल",
  "chat.thread.notices": "या चॅनेलच्या नोटिसा",
  "chat.thread.invite": "या चॅनेलमध्ये कोणालातरी आमंत्रित करा",
  "chat.thread.location_off": "स्थान बंद · फक्त जवळच्या लोकांपर्यंत पोहोचत आहे",
  "chat.thread.not_in_range": "जवळपास नाहीत. इंटरनेटद्वारे पोहोचवत आहे.",
  "chat.thread.not_nearby":
    "जवळपास नाहीत. ते पुन्हा रेंजमध्ये किंवा ऑनलाइन आल्यावर आम्ही पोहोचवू.",
  "chat.thread.no_keys":
    "त्यांना संदेश पाठवण्यासाठी तुम्हाला ब्लूटूथ रेंजमध्ये असावे लागेल, किंवा त्यांचा कोड स्कॅन करावा लागेल.",
  "chat.geo.card_received":
    "{name} यांनी त्यांचा संपर्क शेअर केला. तुमच्यापैकी कोणीही दुसरीकडे गेल्यानंतरही बोलत राहण्यासाठी तुमचा संपर्क परत शेअर करा.",
  "chat.geo.exchange_complete":
    "संपर्कांची देवाणघेवाण झाली. आता तुम्ही कुठूनही एकमेकांपर्यंत पोहोचू शकता.",
  "chat.geo.keep_person": "ही व्यक्ती ठेवा",
  "chat.geo.keep_person_desc":
    "तुमच्यापैकी कोणीही दुसरीकडे गेल्यानंतरही बोलत राहता यावे म्हणून तुमचा संपर्क शेअर करा. त्यांना तुमची कायमची ओळख कळेल.",
  "chat.geo.card_sent": "शेअर केले · त्यांच्या संपर्काची प्रतीक्षा",
  "chat.thread.left_cell":
    "तुम्ही हा भाग सोडला आहे, त्यामुळे ते येथे तुमच्यापर्यंत पोहोचू शकत नाहीत. कुठेही बोलत राहण्यासाठी संपर्कांची देवाणघेवाण करा.",
  "chat.thread.no_route":
    "सध्या त्यांच्यापर्यंत पोहोचता येत नाही. मार्ग उपलब्ध झाल्यावर संदेश पाठवला जाईल.",
  "chat.thread.empty": "अद्याप कोणतेही संदेश नाहीत",
  "chat.thread.empty_desc": "एन्क्रिप्ट केलेले संभाषण सुरू करा.",
  "chat.thread.jump_latest": "नवीनतम संदेशावर जा",
  "chat.thread.nostr_key": "Nostr सार्वजनिक की",
  "chat.thread.in_range": "रेंजमध्ये",
  "chat.thread.message": "संदेश",
  "chat.thread.message_placeholder": "संदेश…",
  "chat.thread.length_full": "संदेश पूर्ण भरला आहे",
  "chat.thread.waiting_for": "{name} परत येण्याची प्रतीक्षा करत आहे · {percent}",
  "chat.transfer.progress": "{total} पैकी {done}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} शिल्लक",
  "chat.transfer.title": "{name} {status}",
  "chat.transfer.title_peer": "{name} {status} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "व्यक्ती",
  "chat.thread.cancel_transfer": "{name} रद्द करा",
  "chat.thread.hide_transfer": "प्रगती लपवा",
  "chat.thread.hide_transfer_hint": "फाइल तरीही येईल",
  "chat.thread.bridged": "ब्रिजद्वारे",
  "chat.thread.invite_body":
    "Airhop वर {channel} मध्ये माझ्यासोबत सामील व्हा — इंटरनेटशिवाय चालणारे, खाजगी मेश मेसेजिंग.",
  "chat.thread.view_info": "{name} बद्दल माहिती पहा",
  "chat.board.urgent_one": "{author} यांच्याकडून तातडीची नोटीस · {content}",
  "chat.board.urgent_one_anon": "तातडीची नोटीस · {content}",
  "chat.thread.say_something": "{channel} मध्ये काहीतरी बोला.",
  "chat.thread.unconfirmed_since": "{date} पासून पोहोचल्याची पुष्टी नाही",
  "chat.thread.no_reach": "जवळपास कोणी नाही · अद्याप कोणालाही हे मिळाले नाही",
  "chat.thread.channel_needs_internet":
    "इंटरनेट बंद · हे चॅनेल फक्त ब्लूटूथ रेंजमधील लोकांपर्यंत पोहोचते",
  "chat.thread.cell_needs_internet":
    "इंटरनेट बंद · हे क्षेत्र फक्त इंटरनेटद्वारे पोहोचण्याजोगे आहे",
  "chat.thread.geo_dm_needs_internet":
    "इंटरनेट बंद · हे संभाषण फक्त इंटरनेटद्वारे पोहोचवले जाते",
  "chat.thread.via_gateway":
    "इंटरनेट बंद · जवळचे एक डिव्हाइस तुमच्यासाठी हे ऑनलाइन पोहोचवत आहे",
  "chat.thread.group_queued":
    "या गटातील कोणीही अद्याप जवळपास नाही. ते जवळ आल्यावर हे त्यांच्यापर्यंत पोहोचेल.",
  "chat.thread.no_group_key": "तुम्ही आता या गटात नाही, त्यामुळे हे पाठवता येणार नाही",
  "chat.thread.no_reach_offline":
    "इंटरनेट बंद आणि जवळपास कोणी नाही · अद्याप कोणालाही हे मिळाले नाही",
  "chat.thread.mention": "{name} यांचा उल्लेख करा",
  "chat.thread.someone_talking": "{hold}. {name} बोलत आहेत.",
  "chat.thread.attach_note":
    "व्हिडिओ आणि फाइल फक्त ब्लूटूथ रेंजमध्येच पाठवल्या जातात. तुम्ही ऑनलाइन असताना फोटो आणि व्हॉइस नोट इंटरनेटवरील संपर्कांपर्यंतही पोहोचतात.",
  "chat.thread.media_securing":
    "आधी त्यांच्यासोबत एन्क्रिप्शन सेट करत आहे. थोड्या वेळाने पुन्हा प्रयत्न करा.",
  "chat.thread.media_unsupported":
    "त्यांचे ॲप एन्क्रिप्ट केलेले फोटो किंवा व्हॉइस नोट प्राप्त करू शकत नाही, म्हणून हे पाठवले गेले नाही.",
  "chat.thread.media_tor":
    "Tor सुरू असताना फोटो आणि व्हॉइस नोट इंटरनेटवरून जाऊ शकत नाहीत.",
  "chat.thread.message_peer": "{name} यांना संदेश पाठवा",
  "chat.thread.send": "संदेश पाठवा",
  "chat.thread.group": "गट",
  "chat.bridge.nearby_only": "फक्त जवळपास: हा संदेश मेश ब्रिजपासून दूर ठेवा",
  "chat.bridge.nearby_label": "फक्त जवळपास · ब्लूटूथवरच राहतो",
  "chat.bridge.bridging_label":
    "जवळच्या भागांपर्यंत ब्रिज होत आहे · फक्त जवळपाससाठी टॅप करा",
  "chat.screenshot.you_took": "तुम्ही स्क्रीनशॉट घेतला",
  "chat.screenshot.you_took_private": "तुम्ही स्क्रीनशॉट घेतला · कोणालाही कळवले नाही",
  "chat.screenshot.peer_took": "{name} यांनी स्क्रीनशॉट घेतला",
  "chat.screenshot.notified_dm":
    "तुम्ही या संभाषणाचा स्क्रीनशॉट घेतल्याचे {name} यांना कळवले गेले.",
  "chat.screenshot.notified": "तुम्ही स्क्रीनशॉट घेतल्याचे या चॅनेलमधील सर्वांना कळवले गेले.",
  "chat.screenshot.not_notified":
    "कोणालाही कळवले नाही. हे चॅनेल सार्वजनिक आहे, त्यामुळे स्क्रीनशॉटची घोषणा केल्यास तुम्ही येथे होता याची नोंद होईल.",
  "chat.thread.error": "त्रुटी",
  "chat.thread.go_back": "मागे जा",
  "chat.bubble.via_bridge": "मेश ब्रिजद्वारे",
  "chat.bubble.view_profile": "{name} यांचे प्रोफाइल पहा",
  "chat.bubble.forwarded": "फॉरवर्ड केलेले",
  "chat.bubble.attachment": "संलग्नक",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "अधिक पर्यायांसाठी दोनदा टॅप करून धरून ठेवा",
  "chat.bubble.more_options": "अधिक पर्याय",
  "chat.bubble.open_link": "{link} उघडा",
  "chat.bubble.link_confirm_body":
    "Airhop च्या बाहेर, तुमच्या ब्राउझरमध्ये उघडते. साइटला तुमचा IP पत्ता दिसू शकतो.",
  "chat.bubble.link_confirm_open": "उघडा",
  "chat.bubble.status_delivered": "पोहोचले",
  "chat.bubble.status_read": "वाचले",
  "chat.bubble.failed_retry": "पाठवता आले नाही. पुन्हा प्रयत्न करण्यासाठी टॅप करा.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "संदेश माहिती",
  "chat.info.delivered_to": "{name} यांच्यापर्यंत पोहोचले",
  "chat.info.read_by": "{name} यांनी वाचले",
  "chat.info.group_reach_desc": "आता पोहोचण्याजोगे, पोहोचल्याची पुष्टी नाही",
  "chat.info.group_alone": "इतर कोणतेही सदस्य नाहीत",
  "chat.info.today_at": "आज {time}",
  "chat.info.sending": "पाठवत आहे…",
  "chat.info.failed": "पाठवता आले नाही",
  "chat.info.courier": "मित्राच्या फोनमार्फत पोहोचवला जात आहे",
  "chat.info.courier_desc": "शक्य तितक्या प्रयत्नाने पोहोचवण्यासाठी मेशकडे सोपवला",
  "chat.info.sent": "पाठवले",
  "chat.info.queued": "पाठवण्याच्या प्रतीक्षेत",
  "chat.info.queued_desc": "त्यांच्यापर्यंत मार्ग मिळेपर्यंत या फोनवर ठेवला आहे",
  "chat.info.waiting": "प्रतीक्षेत…",
  "chat.info.reclaimed": "परत घेतले",
  "chat.info.reclaimed_desc":
    "तुम्ही हे पेमेंट तुमच्या वॉलेटमध्ये परत घेतले, त्यामुळे ते पोहोचवले जाणार नाही",
  "chat.action.info": "संदेश माहिती",
  "chat.action.save_photos": "फोटोंमध्ये जतन करा",
  "chat.action.save_copy": "प्रत जतन करा",
  "chat.action.forward": "फॉरवर्ड करा",
  "chat.action.select": "निवडा",
  "chat.select.cancel": "निवड रद्द करा",
  "chat.action.reply": "उत्तर द्या",
  "chat.action.react": "{emoji} ने प्रतिक्रिया द्या",
  "chat.reply.replying_to": "{name} यांना उत्तर देत आहे",
  "chat.reply.cancel": "उत्तर रद्द करा",
  "chat.reply.a11y": "{name} यांना उत्तर ({snippet}): {body}",
  "chat.reply.show_quoted": "उद्धृत संदेश दाखवा",
  "chat.reaction.chip": "{emoji} प्रतिक्रिया",
  "chat.preview.reaction": "{emoji} प्रतिक्रिया दिली",
  "chat.preview.ecash": "ecash",
  "chat.remote_media.body": "bitchat वरून शेअर केले. Airhop ते उघडू शकत नाही.",
  "chat.remote_media.tap_load": "लोड करण्यासाठी टॅप करा",
  "chat.remote_media.loading": "लोड होत आहे…",
  "chat.remote_media.failed": "लोड करता आले नाही. पुन्हा प्रयत्न करण्यासाठी टॅप करा.",
  "chat.remote_media.internet_off": "इंटरनेट बंद आहे",
  "chat.remote_media.tor_paused": "Tor सुरू असताना थांबवले आहे",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "कॅमेरा",
  "chat.attach.camera_desc": "फोटो किंवा व्हिडिओ घ्या",
  "chat.attach.camera_desc_photo": "फोटो घ्या",
  "chat.attach.video": "व्हिडिओ रेकॉर्ड करा",
  "chat.attach.video_desc": "छोटी क्लिप रेकॉर्ड करा",
  "chat.attach.library": "फोटो गॅलरी",
  "chat.attach.library_desc": "तुमच्या गॅलरीतून निवडा",
  "chat.attach.document": "दस्तऐवज",
  "chat.attach.document_desc": "कोणतीही फाइल किंवा PDF पाठवा",
  "chat.attach.voice": "व्हॉइस नोट",
  "chat.attach.voice_desc": "व्हॉइस नोट रेकॉर्ड करून पाठवा",
  "chat.attach.ecash": "ecash पाठवा",
  "chat.attach.ecash_desc": "तुमच्या वॉलेटमधून Cashu sats पाठवा",
  "chat.attach.location": "स्थान",
  "chat.attach.location_desc": "तुम्ही आत्ता जिथे आहात ते पाठवा",
  "chat.attach.live": "लाइव्ह जा",
  "chat.attach.live_desc": "तुमचा कॅमेरा जवळच्या लोकांना लाइव्ह दाखवा",
  "chat.attach.title": "संलग्न करा",
  "chat.attach.send_anyway": "तरीही पाठवा",
  "chat.attach.bitchat_unopenable": "त्यांना हे कदाचित उघडता येणार नाही",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat वापरतात, जे फोटो आणि व्हॉइस नोट दाखवते पण इतर काहीही न उघडता येणारी फाइल म्हणून दाखवते. ते पोहोचेल, फक्त त्यांना ते पाहता येणार नाही असे होऊ शकते.",
  "chat.attach.file": "फाइल संलग्न करा",
  "chat.attach.unavailable": "येथे संलग्नक उपलब्ध नाहीत",
  "chat.attach.not_sent": "संलग्नक पाठवले नाही",
  "chat.attach.empty_file": "ती फाइल रिकामी आहे, त्यामुळे पाठवण्यासारखे काहीही नाही.",
  "chat.attach.read_failed":
    "ती फाइल वाचताना काहीतरी चुकले. दुसरी फाइल वापरून पहा.",
  "chat.attach.caption": "कॅप्शन जोडा…",
  "chat.attach.send": "संलग्नक पाठवा",
  "chat.attach.generic": "संलग्नक",
  "chat.video_prep.preparing": "व्हिडिओ तयार करत आहे",
  "chat.video_prep.retrying": "तो लहान करत आहे",
  "chat.video_prep.waiting": "व्हिडिओ तयार करण्याच्या प्रतीक्षेत",
  "chat.video_prep.cancel": "हा व्हिडिओ तयार करणे थांबवा",
  "chat.video_prep.too_large": "हा व्हिडिओ पाठवण्याइतका लहान करता आला नाही.",
  "chat.video_prep.unreadable": "हा व्हिडिओ उघडता आला नाही. दुसरा वापरून पहा.",
  "chat.video_prep.failed":
    "तो व्हिडिओ तयार करताना काहीतरी चुकले. पुन्हा प्रयत्न करा.",
  "chat.video_prep.interrupted":
    "व्हिडिओ तयार होण्यापूर्वी तुम्ही Airhop मधून बाहेर पडलात. तो पुन्हा पाठवून पहा.",
  "chat.trim.play": "पूर्वावलोकन प्ले करा",
  "chat.trim.pause": "पूर्वावलोकन थांबवा",
  "chat.trim.start": "क्लिपची सुरुवात",
  "chat.trim.end": "क्लिपचा शेवट",
  "chat.media.view_full": "फोटो पूर्ण स्क्रीनवर पहा",
  "chat.media.gone_photo": "फोटो या डिव्हाइसवर नाही",
  "chat.media.gone_video": "व्हिडिओ या डिव्हाइसवर नाही",
  "chat.media.gone_voice": "व्हॉइस नोट या डिव्हाइसवर नाही",
  "chat.media.gone_file": "फाइल या डिव्हाइसवर नाही",
  "chat.media.gone_note":
    "या फोनवरून साफ केले, किंवा तुमच्या जुन्या फोनवरून आणले गेले नाही",
  "chat.media.ask_resend": "पुन्हा मागा",
  "chat.media.resend_draft": "{kind} पुन्हा पाठवू शकाल का?",
  "chat.media.kind_photo": "फोटो",
  "chat.media.kind_video": "व्हिडिओ",
  "chat.media.kind_voice": "व्हॉइस नोट",
  "chat.media.kind_file": "फाइल",
  "chat.media.pause_voice": "व्हॉइस नोट थांबवा",
  "chat.media.play_voice": "व्हॉइस नोट प्ले करा",
  "chat.media.pause_video": "व्हिडिओ थांबवा",
  "chat.media.play_video": "व्हिडिओ प्ले करा",
  "chat.media.voice_back": "5 सेकंद मागे",
  "chat.media.voice_forward": "5 सेकंद पुढे",
  "chat.media.image": "प्रतिमा",
  "chat.media.tap_load_photo": "फोटो लोड करण्यासाठी टॅप करा",
  "chat.media.tap_load_voice": "व्हॉइस नोट लोड करण्यासाठी टॅप करा",
  "chat.media.open_document": "{name} उघडा",
  "chat.media.document": "दस्तऐवज",
  "chat.media.tap_load_video": "व्हिडिओ लोड करण्यासाठी टॅप करा",
  "chat.media.video": "व्हिडिओ",
  "chat.media.photo": "फोटो",
  "chat.media.close_photo": "फोटो बंद करा",
  "chat.media.save_photo": "फोटो तुमच्या फोटोंमध्ये जतन करा",
  "chat.media.share_photo": "फोटो शेअर करा",
  "chat.media.saved_videos": "तुमच्या व्हिडिओंमध्ये जतन केले",
  "chat.media.saved_photos": "तुमच्या फोटोंमध्ये जतन केले",
  "chat.media.not_saved": "जतन केले नाही",
  "chat.media.cant_open": "फाइल उघडता येत नाही",
  "chat.media.no_app":
    "ही फाइल उघडण्यासाठी किंवा शेअर करण्यासाठी या डिव्हाइसवर कोणतेही ॲप उपलब्ध नाही.",
  "chat.media.open_failed": "फाइल उघडता आली नाही. ती कॅशेमधून साफ झाली असू शकते.",
  "media.blocked.nostr_only":
    "तुम्ही या व्यक्तीला फक्त रिलेद्वारे ओळखता. फक्त मजकूर उपलब्ध आहे. फोटो, फाइल आणि व्हॉइस नोटसाठी ब्लूटूथ आवश्यक आहे.",
  "media.blocked.private_channel":
    "प्रसारित संलग्नकावर स्वाक्षरी असते पण ते एन्क्रिप्ट केलेले नसते, त्यामुळे ते खाजगी चॅनेलमध्ये पाठवल्यास येथील मजकूर एन्क्रिप्ट केलेला राहत असताना ते एन्क्रिप्शनशिवाय जाईल.",
  "media.blocked.private_group":
    "प्रसारित संलग्नकावर स्वाक्षरी असते पण ते एन्क्रिप्ट केलेले नसते, त्यामुळे ते खाजगी गटात पाठवल्यास येथील मजकूर एन्क्रिप्ट केलेला राहत असताना ते एन्क्रिप्शनशिवाय जाईल.",
  "media.blocked.group_voice":
    "लाइव्ह आवाज ब्लूटूथ रेंजमधील गट सदस्यांपर्यंत पोहोचतो. या गटातील कोणीही सध्या रेंजमध्ये नाही. गटाला व्हॉइस नोट पाठवण्यासाठी इंटरनेट आवश्यक आहे.",
  "media.blocked.group_voice_tor":
    "लाइव्ह आवाज ब्लूटूथ रेंजमधील गट सदस्यांपर्यंत पोहोचतो. या गटातील कोणीही सध्या रेंजमध्ये नाही. Tor सुरू असताना व्हॉइस नोट इंटरनेटवरून जाऊ शकत नाही.",
  "media.blocked.group_voice_off":
    "गटात बोलण्यासाठी लाइव्ह आवाज वापरला जातो, जो बंद आहे. ब्लूटूथ रेंजमधील सदस्यांपर्यंत पोहोचण्यासाठी तो सेटिंग्जमध्ये सुरू करा.",
  "media.blocked.location_channel":
    "स्थान चॅनेल लोकांपर्यंत इंटरनेटद्वारे पोहोचते, आणि फोटो, फाइल आणि व्हॉइस नोट ब्लूटूथद्वारे जातात, त्यामुळे ते कधीच पोहोचणार नाहीत.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "स्थान शेअर केले",
  "chat.location.received_summary": "त्यांचे स्थान शेअर केले",
  "chat.location.title": "स्थान",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "नकाशात उघडा",
  "chat.location.no_forward": "स्थाने फॉरवर्ड केली जात नाहीत",
  "chat.location.no_forward_body":
    "स्थान एकाच व्यक्तीला पाठवले जाते. दुसऱ्या कोणाला ते हवे असल्यास त्याऐवजी तुमचे स्वतःचे स्थान शेअर करा.",
  "chat.location.no_fix": "हे किती दूर आहे ते पाहण्यासाठी स्थानाला अनुमती द्या",
  "chat.location.send_title": "तुमचे स्थान पाठवा",
  "chat.location.send_body":
    "{name} यांना एकच बिंदू दिसेल: तुम्ही आत्ता जिथे आहात ते. ते सतत अपडेट होत नाही.",
  "chat.location.send": "स्थान पाठवा",
  "chat.location.finding": "तुमचे स्थान शोधत आहे…",
  "chat.location.no_location": "तुमचे स्थान मिळवता आले नाही",
  "chat.location.no_location_body":
    "स्थान ॲक्सेसला अनुमती द्या आणि स्थान सेवा सुरू असल्याची खात्री करा, नंतर पुन्हा प्रयत्न करा.",
  "chat.location.not_delivered": "तुमचे स्थान पाठवता आले नाही",
  "chat.location.not_delivered_body":
    "स्थान ताजे असतानाच ते पाठवण्यात अर्थ असतो, त्यामुळे ते नंतरसाठी रांगेत ठेवले जात नाही. {name} पोहोचण्याजोगे असताना पुन्हा प्रयत्न करा.",
  "chat.location.direction.n": "उत्तरेला",
  "chat.location.direction.ne": "ईशान्येला",
  "chat.location.direction.e": "पूर्वेला",
  "chat.location.direction.se": "आग्नेयेला",
  "chat.location.direction.s": "दक्षिणेला",
  "chat.location.direction.sw": "नैऋत्येला",
  "chat.location.direction.w": "पश्चिमेला",
  "chat.location.direction.nw": "वायव्येला",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "घंटी पाठवली",
  "chat.ring.received_summary": "घंटी वाजवली",
  "chat.ring.alert.title": "{sender} घंटी वाजवत आहेत",
  "chat.ring.alert.body": "तुमचे संदेश तपासा",
  "chat.ring.alert.open": "उघडा",
  "chat.ring.alert.snooze": "1 तासासाठी स्नूझ करा",
  "chat.ring.sent_snoozed": "घंटी पाठवली · स्नूझ केलेले",
  "chat.ring.sent_too_soon": "घंटी पाठवली · खूप लवकर",
  "chat.ring.sent_not_allowed": "घंटी पाठवली · अनुमती नाही",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "येथे व्हॉइस नोट उपलब्ध नाहीत",
  "chat.voice.hold_live": "लाइव्ह बोलण्यासाठी दाबून ठेवा",
  "chat.voice.hold_record": "व्हॉइस नोट रेकॉर्ड करण्यासाठी दाबून ठेवा",
  "chat.voice.cancel_recording": "रेकॉर्डिंग रद्द करा",
  "chat.voice.slide_cancel": "रद्द करण्यासाठी सरकवा",
  "chat.voice.release_cancel": "रद्द करण्यासाठी सोडा",
  "chat.voice.a11y_toggle": "बोलणे सुरू किंवा बंद करण्यासाठी दोनदा टॅप करा.",
  "chat.voice.limit_reached": "दोन मिनिटांची मर्यादा गाठली, पाठवण्यासाठी सोडा",
  "chat.voice.limit_sent": "दोन मिनिटांची मर्यादा गाठली, नोट पाठवली",
  "chat.voice.stop_send": "रेकॉर्डिंग थांबवा आणि पाठवा",
  "chat.voice.not_recorded": "व्हॉइस नोट रेकॉर्ड झाली नाही",
  "chat.video_note.hold": "व्हिडिओ नोट रेकॉर्ड करण्यासाठी दाबून ठेवा",
  "chat.video_note.a11y_toggle": "रेकॉर्डिंग सुरू किंवा बंद करण्यासाठी दोनदा टॅप करा.",
  "chat.video_note.not_recorded": "व्हिडिओ नोट रेकॉर्ड झाली नाही",
  "chat.video_note.limit_sent": "वेळ संपली, व्हिडिओ नोट पाठवली",
  "chat.video_note.a11y": "व्हिडिओ नोट, आवाजासाठी दोनदा टॅप करा",
  "chat.video_note.sound_on": "आवाज सुरू करा",
  "chat.video_note.sound_off": "आवाज बंद करा",
  "chat.live_video.preview": "लाइव्ह व्हिडिओ",
  "chat.live_video.badge": "लाइव्ह",
  "chat.live_video.reconnecting": "पुन्हा कनेक्ट करत आहे…",
  "chat.live_video.a11y": "{name} लाइव्ह आहेत. पाहण्यासाठी दोनदा टॅप करा.",
  "chat.live_video.live_from": "{name} लाइव्ह आहेत",
  "chat.live_video.sound": "आवाज",
  "chat.live_video.ended": "स्ट्रीम संपला",
  "chat.live_video.title": "लाइव्ह व्हिडिओ",
  "chat.live_video.go_live": "लाइव्ह जा",
  "chat.live_video.end": "संपवा",
  "chat.live_video.ending": "संपवत आहे…",
  "chat.live_video.end_title": "लाइव्ह व्हिडिओ संपवायचा?",
  "chat.live_video.end_body":
    "संपवल्यास रेकॉर्डिंग या चॅटमध्ये राहते. टाकून दिल्यास पाहणाऱ्या सर्वांना ते काढून टाकायला सांगितले जाते.",
  "chat.live_video.discard": "टाकून द्या",
  "chat.live_video.keep": "स्ट्रीमिंग सुरू ठेवा",
  "chat.live_video.audience_room": "ब्लूटूथ रेंजमधील प्रत्येकजण पाहू शकतो.",
  "chat.live_video.audience_dm": "फक्त {name} पाहू शकतात.",
  "chat.live_video.nobody": "सध्या पाहण्यासाठी रेंजमध्ये कोणी नाही.",
  "chat.live_video.signal_good": "व्यवस्थित चालू आहे",
  "chat.live_video.signal_weak": "मागे पडत आहे",
  "chat.live_video.signal_poor": "व्हिडिओसाठी खूप धीमे, फक्त आवाज पाठवत आहे",
  "chat.live_video.mic": "मायक्रोफोन",
  "chat.live_video.no_sound": "आवाज नाही",
  "chat.live_video.flip": "कॅमेरा बदला",
  "chat.live_video.camera_lost": "कॅमेरा थांबला, त्यामुळे स्ट्रीम संपला",
  "chat.live_video.failed": "लाइव्ह जाता आले नाही",
  "chat.live_video.kept_here":
    "फाइल म्हणून पाठवण्यासाठी खूप मोठे. पाहिलेल्या प्रत्येकाकडे त्यांची स्वतःची प्रत राहते.",
  "chat.voice.lift_lock": "हात न वापरता रेकॉर्ड करण्यासाठी वर सरकवा",
  "chat.voice.live_speaking": "{name} बोलत आहेत",
  "chat.voice.live_ended": "संपले",
  "chat.voice.live_stopped": "लाइव्ह आवाज संपला",
  "voice.unavailable": "लाइव्ह आवाज उपलब्ध नाही",
  "voice.recording_stopped": "रेकॉर्डिंग थांबले",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "कॅमेरा ॲक्सेस",
  "chat.perm.camera_purpose": "पाठवण्यासाठी फोटो घेणे",
  "chat.perm.photo_label": "फोटो ॲक्सेस",
  "chat.perm.photo_purpose": "पाठवण्यासाठी फोटो किंवा व्हिडिओ निवडणे",
  "chat.perm.photo_save_purpose": "हे तुमच्या फोटोंमध्ये जतन करणे",
  "chat.perm.mic_label": "मायक्रोफोन ॲक्सेस",
  "chat.perm.mic_live_purpose": "जवळच्या लोकांशी बोलणे",
  "chat.perm.mic_note_purpose": "व्हॉइस नोट रेकॉर्ड करणे",
  "chat.perm.video_note_purpose": "व्हिडिओ नोट रेकॉर्ड करणे",
  "chat.perm.live_video_purpose": "लाइव्ह जाणे",
  "chat.perm.recording_stopped": "रेकॉर्डिंग थांबले",
  "chat.perm.record_failed":
    "रेकॉर्डिंग सुरू करता आले नाही. मायक्रोफोन परवानग्या तपासा.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "जमा केले",
  "chat.ecash.reclaimed": "परत घेतले",
  "chat.ecash.locked": "दुसऱ्या कोणासाठी लॉक केलेले",
  "chat.ecash.claiming": "जमा करत आहे…",
  "chat.ecash.claim": "जमा करा",
  "chat.ecash.claim_amount": "{amount} {unit} जमा करा",
  "chat.ecash.already_claimed": "आधीच जमा केले",
  "chat.ecash.already_claimed_body":
    "या टोकनमधील सर्व काही आधीच तुमच्या वॉलेटमध्ये आहे, त्यामुळे काहीही जोडले गेले नाही.",

  // ---- Chats: channel info ----
  "chat.info.about": "माहिती",
  "chat.info.group_desc":
    "खाजगी गट. फक्त त्याचे सदस्य ते ब्लूटूथ किंवा इंटरनेटद्वारे वाचू शकतात.",
  "chat.info.teleported_desc":
    "या geohash क्षेत्राचे सार्वजनिक स्थान चॅनेल. Airhop किंवा bitchat वरील, क्षेत्रातील प्रत्येकजण ते इंटरनेटद्वारे शेअर करतो. तुम्ही येथे प्रत्यक्ष नाही, दुरून आहात.",
  "chat.info.custom_desc":
    "सानुकूल चॅनेल. नाव माहीत असलेले कोणीही कोणत्याही Airhop किंवा bitchat डिव्हाइसवरून सामील होऊ शकते.",
  "chat.info.private_e2ee": "खाजगी · एंड-टू-एंड एन्क्रिप्ट केलेले",
  "chat.info.public_plain": "सार्वजनिक · एन्क्रिप्ट न केलेले",
  "chat.info.teleport_privacy":
    "तुम्ही दुरून गेलेले ठिकाण. हे इंटरनेटद्वारे या क्षेत्रातील प्रत्येकापर्यंत पोहोचते, आणि ब्लूटूथ रेंजमधील कोणापर्यंतही नाही.",
  "chat.info.location_off_privacy":
    "स्थान बंद आहे, त्यामुळे हे चॅनेल जवळच्या डिव्हाइसपर्यंत फक्त ब्लूटूथद्वारे पोहोचते. त्याच्या भागातील क्षेत्रापर्यंत इंटरनेटद्वारे पोहोचण्यासाठी स्थान सुरू करा.",
  "chat.info.invite_privacy":
    "तुम्ही लिंकद्वारे आमंत्रित केलेले लोकच ते वाचू शकतात. इतर सर्वांपासून, जवळपासच्या लोकांपासूनही, ते लपलेले राहते.",
  "chat.info.public_privacy":
    "सामील होणारे कोणीही प्रत्येक संदेश वाचू शकते. खाजगी संभाषणासाठी थेट संदेश वापरा; थेट संदेश एंड-टू-एंड एन्क्रिप्ट केलेले असतात.",
  "chat.info.remove_member": "सदस्य काढा",
  "chat.info.remove_member_body":
    "{name} यांना गटातून काढायचे? गटाची एन्क्रिप्शन की बदलते, त्यामुळे त्यांना नवीन संदेश वाचता येणार नाहीत.",
  "chat.info.message_member": "{name} यांना संदेश पाठवा",
  "chat.info.remove_member_a11y": "{name} यांना काढा",
  "chat.info.no_addable":
    "जोडण्यासाठी पोहोचण्याजोगे कोणी नाही. सदस्य जवळपास असणे आवश्यक आहे.",
  "chat.info.teleported_tag": "{level}  ·  दुरून",
  "chat.info.active": "सक्रिय",
  "chat.info.members": "सदस्य",
  "chat.info.bookmark": "हे ठिकाण बुकमार्क करा",
  "chat.info.remove_bookmark": "बुकमार्क काढा",
  "chat.info.default_notice":
    "डीफॉल्ट चॅनेल सोडता येत नाहीत. ते Airhop मेश प्रोटोकॉलचा भाग आहेत.",
  "chat.info.custom_channel": "सानुकूल चॅनेल",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash कॉपी करा",
  "chat.info.relays": "रिले",
  "chat.info.show_relays": "हे चॅनेल पोहोचवणारे रिले दाखवा",
  "chat.info.relay_custom": "सानुकूल",
  "chat.info.relays_none": "काहीही नाही. हे क्षेत्र सध्या फक्त ब्लूटूथवर आहे.",
  "chat.info.search_members": "सदस्य शोधा",
  "chat.info.search_members_placeholder": "सदस्य शोधा…",
  "chat.info.teleported": "दुरून",
  "chat.info.creator": "निर्माते",
  "chat.info.no_matches": "काहीही जुळत नाही",
  "chat.info.no_one_here": "अद्याप येथे कोणी नाही",
  "chat.info.add_members": "सदस्य जोडा",
  "chat.info.add_selected": "निवडलेले सदस्य जोडा",
  "chat.info.add": "जोडा",
  "chat.info.leave_group": "गट सोडा",
  "chat.info.leave_channel": "चॅनेल सोडा",
  "chat.info.leave": "सोडा",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date} पासून चॅट करत आहात",
  "chat.contact.verified_since": "{date} पासून पडताळलेले",
  "chat.contact.anonymous": "अनामिक",
  "chat.contact.anonymous_desc":
    "पडताळण्यासाठी कायमची ओळख नसलेले geohash तात्पुरते नाव",
  "chat.contact.verified": "पडताळलेले",
  "chat.contact.verified_desc": "त्यांचा QR कोड स्कॅन केला",
  "chat.contact.verified_desc_compared": "त्यांच्यासोबत कोड जुळवून पाहिले",
  "chat.contact.not_verified": "पडताळलेले नाही",
  "chat.contact.not_verified_desc":
    "हे खरोखर तेच आहेत याची खात्री करण्यासाठी त्यांचा कोड स्कॅन करा, किंवा कॉलवर कोड जुळवून पहा",
  "chat.contact.e2ee": "एंड-टू-एंड एन्क्रिप्ट केलेले",
  "chat.contact.e2ee_nostr": "NIP-17 gift-wrap केलेले, त्यामुळे रिले ते वाचू शकत नाहीत",
  "chat.contact.e2ee_mesh": "Noise XX, आणि Airhop डिव्हाइसमध्ये Double Ratchet",
  "chat.contact.copy_nostr": "Nostr सार्वजनिक की कॉपी करा",
  "chat.contact.nostr_key": "Nostr सार्वजनिक की",
  "chat.contact.cell_key_note":
    "ही की तुम्ही भेटलेल्या भागाची आहे. तुमच्यापैकी कोणीही दुसरीकडे गेल्यास ती बदलते, आणि त्यासोबत संभाषणही थांबते. कुठेही बोलत राहण्यासाठी संपर्कांची देवाणघेवाण करा.",
  "chat.contact.peer_name": "मेशवरील नाव",
  "chat.contact.peer_id": "पीअर ID",
  "chat.contact.rename": "नाव बदला",
  "chat.contact.rename_needs_contact":
    "ज्यांच्या की तुमच्याकडे आहेत त्यांचे नाव तुम्ही बदलू शकता. आधी संपर्कांची देवाणघेवाण करा, मग हे फक्त तुम्हाला दिसणारे नाव होईल.",
  "chat.contact.rename_needs_keys":
    "या संपर्काच्या एन्क्रिप्शन की अद्याप नाहीत. त्यांना संदेश पाठवा, किंवा त्यांचा कोड स्कॅन करा, मग तुम्ही त्यांना फक्त तुम्हाला दिसणारे नाव देऊ शकता.",
  "chat.contact.renamed_by_you": "तुम्ही दिलेले नाव",
  "chat.contact.copy_peer_id": "पीअर ID कॉपी करा",
  "chat.contact.verify": "संपर्काची पडताळणी करा",
  "chat.contact.allow_ring": "घंटी सूचनांना अनुमती द्या",
  "chat.contact.allow_ring_desc":
    "तुमचे लक्ष वेधण्यासाठी त्यांना तुमच्या फोनवर घंटी वाजवू द्या, हे संभाषण म्यूट असले तरीही. सायलंट मोड आणि व्यत्यय आणू नका तरीही लागू राहतात.",
  "chat.contact.allow_ring_needs_keys":
    "या संपर्काच्या एन्क्रिप्शन की अद्याप नाहीत. त्यांना घंटी वाजवू देण्यासाठी त्यांना संदेश पाठवा, किंवा त्यांचा कोड स्कॅन करा.",
  "chat.contact.allow_ring_master_off":
    "तुम्ही सेटिंग्जमध्ये “{setting}” सुरू करेपर्यंत कोणीही तुमच्या फोनवर घंटी वाजवू शकत नाही.",
  "chat.contact.ring_action": "घंटी वाजवा",
  "chat.contact.ringing": "घंटी वाजवत आहे…",
  "chat.contact.ring_hint_nearby": "ते जवळपास असतानाच घंटी काम करते",
  "chat.contact.ring_hint_not_allowed":
    "त्यांनी तुम्हाला घंटी वाजवण्याची अनुमती दिलेली नाही",
  "chat.contact.ring_hint_snoozed": "त्यांनी सध्या घंटी स्नूझ केली आहे",
  "chat.contact.ring_hint_too_soon": "त्यांना आत्ताच घंटी वाजवली गेली",
  "chat.contact.ring_hint_again_in": "{time} नंतर पुन्हा घंटी वाजवा",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "नोटिसा",
  "chat.notices.post_area": "या भागासाठी नोटीस लावा",
  "chat.notices.post_mesh": "मेशवर नोटीस लावा",
  "chat.notices.mark_urgent": "तातडीची खूण करा",
  "chat.notices.post": "नोटीस लावा",
  "chat.notices.post_short": "लावा",
  "chat.notices.delete": "नोटीस हटवा",
  "chat.notices.delete_title": "ही नोटीस हटवायची?",
  "chat.notices.delete_body":
    "ज्यांच्याकडे ती आहे त्या सर्वांना ती काढायला सांगितले जाते. तुम्ही हे पूर्ववत करू शकत नाही.",
  "chat.notices.permanent": "कायमची",
  "chat.notices.fades_soon": "लवकरच नाहीशी होईल",
  "chat.notices.1_hour": "1 तास",
  "chat.notices.6_hours": "6 तास",
  "chat.notices.24_hours": "24 तास",
  "chat.notices.7_days": "7 दिवस",
  "chat.notices.fading": "नाहीशी होत आहे",
  "chat.notices.scope_geo": "स्थान",
  "chat.notices.scope_mesh": "मेश",
  "chat.notices.urgent_short": "तातडीची",
  "chat.notices.permanent_warning":
    "कधीही नाहीशी होत नाही. सार्वजनिक आणि या भागाशी जोडलेली, आणि तुम्ही ती परत घेऊ शकत नाही.",
  "chat.notices.none":
    "अद्याप कोणत्याही नोटिसा नाहीत. इतरांसाठी येथे राहील अशी एक नोटीस लावा.",

  // ---- Chats: search results ----
  "chat.search.photos": "फोटो",
  "chat.search.videos": "व्हिडिओ",
  "chat.search.audio": "ऑडिओ",
  "chat.search.documents": "दस्तऐवज",
  "chat.search.links": "लिंक",
  "chat.search.ecash": "ecash",
  "chat.search.filter_by": "{filter} नुसार फिल्टर करा",
  "chat.search.no_photos": "अद्याप फोटो नाहीत",
  "chat.search.no_videos": "अद्याप व्हिडिओ नाहीत",
  "chat.search.no_audio": "अद्याप ऑडिओ नाही",
  "chat.search.no_documents": "अद्याप दस्तऐवज नाहीत",
  "chat.search.no_links": "अद्याप लिंक नाहीत",
  "chat.search.no_ecash": "अद्याप ecash नाही",
  "chat.search.no_photos_matching": "“{query}” शी जुळणारे कोणतेही फोटो नाहीत",
  "chat.search.no_videos_matching": "“{query}” शी जुळणारे कोणतेही व्हिडिओ नाहीत",
  "chat.search.no_audio_matching": "“{query}” शी जुळणारा कोणताही ऑडिओ नाही",
  "chat.search.no_documents_matching": "“{query}” शी जुळणारे कोणतेही दस्तऐवज नाहीत",
  "chat.search.no_links_matching": "“{query}” शी जुळणाऱ्या कोणत्याही लिंक नाहीत",
  "chat.search.no_ecash_matching": "“{query}” शी जुळणारे कोणतेही ecash नाही",
  "chat.search.result_a11y": "{chat}, {sender} यांच्याकडून {kind}",
  "chat.search.result_mine_a11y": "{chat}, तुम्ही पाठवलेले {kind}",
  "chat.search.section_chats": "चॅट्स",
  "chat.search.section_messages": "संदेश",
  "chat.search.section_notices": "नोटिसा",
  "chat.search.hint": "संदेश आणि चॅट शोधा, किंवा वर एखादा फिल्टर निवडा.",
  "chat.search.no_results": "“{query}” साठी कोणतेही परिणाम नाहीत",
  "chat.search.open_chat": "{name} उघडा",
  "chat.search.message_a11y": "{chat}, {sender} यांच्याकडून संदेश: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, तुमचा संदेश: {snippet}",
  "chat.search.notice_a11y": "{chat} मधील {author} यांची नोटीस: {snippet}",
  "chat.search.urgent": "तातडीची ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "सर्व वाचले म्हणून खूण करा",
  "chat.notif.clear_list": "सूची साफ करा",
  "chat.notif.title": "सूचना",
  "chat.notif.clear_short": "साफ करा",
  "chat.notif.close": "सूचना बंद करा",
  "chat.notif.none": "अद्याप कोणत्याही सूचना नाहीत",
  "chat.notif.none_desc":
    "तुमच्या चॅनेल आणि चॅटमधील संदेश, उल्लेख आणि नोटिसा येथे दिसतात.",
  "chat.notif.new": "नवीन",
  "chat.notif.notice_in": "{channel} मधील नोटीस",
  "chat.notif.in_room": "{room} मध्ये",

  // ---- Chats: forward ----
  "chat.forward.title": "फॉरवर्ड करा…",
  "chat.forward.to": "{name} कडे फॉरवर्ड करा",
  "chat.forward.cant_send_here": "येथे फॉरवर्ड करता येत नाही",
  "chat.forward.cant_send_to": "{name} कडे फॉरवर्ड करता येत नाही",
  "chat.forward.too_long_for_dm":
    "थेट संदेशासाठी खूप मोठा. त्याऐवजी तो चॅनेल किंवा गटात फॉरवर्ड करा.",
  "chat.forward.too_long_for_public":
    "सार्वजनिक चॅनेलसाठी खूप मोठा, तेथे तो स्पॅम म्हणून लपवला जाईल. त्याऐवजी तो गटात फॉरवर्ड करा.",
  "chat.forward.channels": "चॅनेल",
  "chat.forward.groups": "गट",
  "chat.forward.locations": "स्थाने",
  "chat.forward.dms": "थेट संदेश",
  "chat.forward.none": "अद्याप इतर कोणतेही चॅट नाहीत",
  "chat.forward.app_row": "फॉरवर्ड केले नाही",
  "chat.forward.app_row_body":
    "ही ओळ Airhop कडून आहे, एखाद्या व्यक्तीकडून नाही, त्यामुळे पुढे पाठवण्यासारखे काहीही नाही.",
  "chat.forward.has_ecash":
    "यात ecash आहे, आणि जो ते आधी जमा करेल त्याला पैसे मिळतात, त्यामुळे ते फॉरवर्ड केले जात नाही.",
  "chat.forward.public_title": "{name} मध्ये फॉरवर्ड करायचा?",
  "chat.forward.public_mesh_body":
    "तेथे जवळपासचे कोणीही तो वाचू शकते, आणि तो परत घेता येणार नाही.",
  "chat.forward.public_geo_body":
    "तेथे या भागातील कोणीही तो वाचू शकते, सार्वजनिक इंटरनेट रिलेवरही, आणि तो परत घेता येणार नाही.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "मेश सुरू करत आहे…",
  "mesh.banner.no_bluetooth": "या डिव्हाइसवर ब्लूटूथ नाही · फक्त इंटरनेट",
  "mesh.banner.bluetooth_off": "ब्लूटूथ बंद · मेश उपलब्ध नाही",
  "mesh.banner.bluetooth_off_wifi": "ब्लूटूथ बंद · मेश वाय-फायवर चालू आहे",
  "mesh.banner.permission_needed": "ब्लूटूथ परवानगी आवश्यक",
  "mesh.banner.blocked": "ब्लूटूथ अवरोधित · सेटिंग्जमध्ये अनुमती द्या",
  "mesh.banner.advertising_unsupported":
    "हा फोन इतरांना पाहू शकतो पण इतरांना तो सापडू शकत नाही",
  "mesh.banner.paused": "मेश थांबवले · तुम्ही दूर आहात",
  "mesh.banner.location_off": "स्थान बंद · स्थान चॅनेल फक्त जवळपास पोहोचतात",
  "mesh.banner.battery_saver": "बॅटरी सेव्हर · कमी वेळा स्कॅन करत आहे",
  "mesh.banner.wipe_incomplete":
    "मिटवणे अपूर्ण राहिले · काही डेटा शिल्लक असू शकतो, पुन्हा उघडल्यावर पुन्हा प्रयत्न होतो",
  "mesh.banner.identity_elsewhere":
    "तुमची ओळख दुसऱ्या फोनवरही आहे · जो वापरत नाही तो मिटवा",
  "mesh.banner.wifi_off": "वाय-फाय बंद · मोठ्या फाइल हळू जातात",
  "mesh.banner.clock_skew": "या फोनचे घड्याळ चुकीचे आहे · तारीख आणि वेळ स्वयंचलित करा",
  "mesh.banner.internet_off": "इंटरनेट बंद · फक्त ब्लूटूथ",
  "mesh.banner.relaying": "जवळपास कोणी नाही · Nostr द्वारे पोहोचवत आहे",
  "mesh.banner.tor": "Tor सुरू · इंटरनेट ट्रॅफिक Tor मधून",
  "mesh.banner.tor_starting": "Tor सुरू होत आहे · कनेक्ट करत आहे",
  "mesh.banner.tor_blocked": "Tor कनेक्ट होऊ शकले नाही · मेश तरीही चालते",
  "mesh.banner.gateway": "इंटरनेट गेटवे सुरू · जवळच्या लोकांचे संदेश पुढे पाठवत आहे",
  "mesh.banner.bridge": "मेश ब्रिज सुरू · सार्वजनिक चॅट जोडलेले",
  "mesh.banner.background_limits": "{brand} बॅकग्राउंडमध्ये मेश थांबवू शकते",
  "mesh.banner.action.turn_on": "सुरू करा",
  "mesh.banner.action.allow": "अनुमती द्या",
  "mesh.banner.action.resume": "पुन्हा सुरू करा",
  "mesh.banner.action.fix": "दुरुस्त करा",
  "mesh.banner.hint.resume": "मेश पुन्हा सुरू करते",
  "mesh.banner.hint.enable_bluetooth": "Android ला ब्लूटूथ सुरू करायला सांगते",
  "mesh.banner.hint.app_settings": "सिस्टम सेटिंग्जमध्ये Airhop च्या परवानग्या उघडते",
  "mesh.banner.hint.battery_settings": "या फोनची बॅकग्राउंड ॲक्टिव्हिटी सेटिंग्ज उघडते",
  "mesh.banner.hint.tor_settings": "Airhop ची Tor सेटिंग्ज उघडते",
  "mesh.banner.hint.enable_location":
    "स्थान ॲक्सेस मागते, किंवा सेटिंग्जमध्ये अनुमती कशी द्यायची ते सांगते",
  "mesh.banner.dismiss": "डिसमिस करा: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ही सूचना कायमची लपवते",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "जवळपासचे लोक शोधत आहे…",
  "mesh.radar.starting": "मेश सुरू करत आहे…",
  "mesh.radar.no_bluetooth": "या डिव्हाइसवर ब्लूटूथ नाही",
  "mesh.radar.bluetooth_off": "ब्लूटूथ बंद · स्कॅन करत नाही",
  "mesh.radar.permission_needed": "ब्लूटूथ परवानगी आवश्यक",
  "mesh.radar.blocked": "ब्लूटूथ अवरोधित",
  "mesh.radar.hint_rings": "वर्तुळे BLE सिग्नलची ताकद दाखवतात, अंतर नाही",
  "mesh.radar.hint_checking": "ब्लूटूथ आणि परवानग्या तपासत आहे",
  "mesh.radar.hint_internet": "संदेश तरीही इंटरनेटवरून जातात",
  "mesh.radar.hint_turn_on": "लोक शोधण्यासाठी ब्लूटूथ सुरू करा",
  "mesh.radar.hint_allow": "लोक शोधण्यासाठी ब्लूटूथला अनुमती द्या",
  "mesh.radar.hint_allow_settings": "लोक शोधण्यासाठी सेटिंग्जमध्ये ब्लूटूथला अनुमती द्या",
  "mesh.radar.signal_strong": "मजबूत",
  "mesh.radar.signal_medium": "मध्यम",
  "mesh.radar.signal_weak": "कमकुवत",
  "mesh.radar.you_center": "तुम्ही, मेशच्या मध्यभागी",
  "mesh.radar.sonar_hint": "सोनार स्वीप वाजवते. स्कॅनिंग आधीच सतत चालू आहे.",
  "mesh.radar.paused": "मेश थांबवले · तुम्ही दूर आहात",
  "mesh.radar.ring_hint": "वर्तुळावरील स्थान सिग्नलची ताकद दाखवते, अंतर नाही",
  "mesh.radar.set_online": "लोक शोधण्यासाठी “तुम्ही” टॅबवर तुमची स्थिती ऑनलाइन करा",
  "mesh.radar.peer_in_range": "{name}, रेंजमध्ये",
  "mesh.radar.peer_recent": "{name}, अलीकडे दिसले",
  "mesh.radar.relay_in_range": "{name}, रेडिओ नोड, रेंजमध्ये",
  "mesh.radar.relay_recent": "{name}, रेडिओ नोड, अलीकडे दिसला",
  "mesh.radar.peer_hint": "या व्यक्तीला संदेश किंवा पेमेंट पाठवण्याचे पर्याय उघडते",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "जवळपास कोणी नाही",
  "mesh.peer.none_desc":
    "ब्लूटूथ रेंजमधील इतर Airhop किंवा bitchat डिव्हाइस येथे दिसतात.",
  "mesh.peer.id_copied": "पीअर ID कॉपी केला",
  "mesh.peer.copy_id": "पीअर ID कॉपी करा",
  "mesh.peer.their_name": "{name} या नावाने ओळखले जातात",
  "mesh.peer.in_range": "रेंजमध्ये",
  "mesh.peer.relay": "रेडिओ नोड",
  "mesh.peer.relay_body":
    "मेश वाढवण्यासाठी कोणीतरी चालू ठेवलेला रेडिओ. तो वाचू न शकणारे संदेश पोहोचवतो. येथे संदेश पाठवण्यासाठी कोणीही नाही.",
  "mesh.peer.relay_firmware": "फर्मवेअर {version}",
  "mesh.peer.relay_named": "{name}, रेडिओ नोड",
  "mesh.peer.send_dm": "थेट संदेश पाठवा",
  "mesh.peer.message": "संदेश",
  "mesh.peer.send_sats": "ecash पाठवा",
  "mesh.peer.view_peer_online": "{name} यांना पहा, ऑनलाइन",
  "mesh.peer.view_relay_online": "{name} पहा, ऑनलाइन, रेडिओ नोड",
  "mesh.peer.last_seen_at": "अखेरचे पाहिले {ago}",
  "mesh.peer.direct": "थेट कनेक्शन",
  "mesh.peer.check_distance": "अंतर तपासा",
  "mesh.peer.checking": "तपासत आहे",
  "mesh.peer.no_reply": "उत्तर नाही",
  "mesh.peer.no_reply_hint":
    "ते कदाचित दुसरीकडे गेले असतील, किंवा त्यांचे ॲप उत्तर देत नसेल",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "प्रदेश",
  "mesh.level.province": "राज्य",
  "mesh.level.city": "शहर",
  "mesh.level.neighborhood": "परिसर",
  "mesh.level.block": "गल्ली",
  "mesh.level.building": "इमारत",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "खर्च करण्यायोग्य",
  "wallet.balance.unit_hint": "सातोशी आणि बिटकॉइन यांच्यात बदलते",
  "wallet.balance.a11y": "शिल्लक {value} {unit}",
  "wallet.balance.locked":
    "वॉलेट स्टोरेज लॉक आहे. तुमचे ecash एका एन्क्रिप्ट केलेल्या फाइलमध्ये ठेवले जाते, जिची एन्क्रिप्शन की डिव्हाइसच्या कीचेनमध्ये असते, आणि ती उघडता आली नाही. तुमचे डिव्हाइस अनलॉक करा आणि Airhop पुन्हा उघडा.",
  "wallet.balance.tor_blocked":
    "Tor सुरू आहे, त्यामुळे टांकसाळीकडे जाणाऱ्या विनंत्या ब्लॉक केल्या आहेत: त्या उघड्या इंटरनेटवरून जातील आणि तुमचा IP तुमच्या ecash शी जोडतील. मेशद्वारे पाठवणे आणि प्राप्त करणे अजूनही चालते. तरीही टांकसाळींपर्यंत पोहोचायचे असल्यास, सेटिंग्जमध्ये “{setting}” सुरू करा.",
  "wallet.balance.offline":
    "ऑफलाइन. तुम्ही तरीही जवळपासच्या लोकांना पेमेंट करू शकता आणि टोकन पाठवू शकता.",
  "wallet.balance.internet_off":
    "इंटरनेट बंद आहे, त्यामुळे वॉलेट फक्त जवळपास चालते. टांकसाळींपर्यंत पोहोचण्यासाठी सेटिंग्जमध्ये “{setting}” सुरू करा.",
  "wallet.balance.unconfirmed_note":
    "{amount} ची टांकसाळीकडून अजून पुष्टी झालेली नाही",
  "wallet.balance.reserved_note": "{amount} सुरू असलेल्या पाठवणीसाठी राखीव",
  "wallet.balance.other_mint_note": "{amount} वेगळ्या टांकसाळ खात्यात",
  "wallet.balance.test_mint_note":
    "यात चाचणी टांकसाळीचे नकली पैसे समाविष्ट आहेत. ते बिटकॉइन नाहीत आणि रोख रकमेत बदलता येत नाहीत.",
  "wallet.token": "टोकन",
  "wallet.action.send_disabled":
    "ecash टोकन पाठवा, शिल्लक शून्य असल्याने उपलब्ध नाही",
  "wallet.action.scan": "स्कॅन करा",
  "wallet.action.scan_a11y": "टोकन, इन्व्हॉइस किंवा npub स्कॅन करा",
  "wallet.choose.paste": "टोकन पेस्ट करा",
  "wallet.choose.paste_desc": "ऑफलाइन चालते",
  "wallet.choose.scan": "QR कोड स्कॅन करा",
  "wallet.choose.scan_desc": "कोणत्याही वॉलेटमधील Cashu टोकन",
  "wallet.choose.topup": "Lightning द्वारे टॉप अप करा",
  "wallet.choose.topup_desc": "कोणत्याही Lightning वॉलेटमधून इन्व्हॉइसचे पेमेंट करा",
  "wallet.choose.token": "टोकन तयार करा",
  "wallet.choose.token_desc": "ते शेअर करा किंवा QR कोड दाखवा, ऑफलाइनही",
  "wallet.choose.zap": "Nostr संपर्काला zap पाठवा",
  "wallet.choose.zap_desc": "त्यांच्या npub वर, इंटरनेटद्वारे",
  "wallet.choose.invoice": "Lightning इन्व्हॉइसचे पेमेंट करा",
  "wallet.choose.invoice_desc": "कोणत्याही Lightning वॉलेटमध्ये पैसे काढा",
  "wallet.choose.tor_paused": "Tor सुरू असताना थांबवले आहे",
  "wallet.choose.offline": "इंटरनेट आवश्यक",
  "wallet.choose.internet_off": "इंटरनेट बंद आहे",
  "wallet.choose.needs_mint": "आधी टांकसाळ जोडा",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "टोकन तयार करता आले नाही",
  "wallet.send.unverified_note":
    "या पेमेंटचा काही भाग असे ecash आहे ज्याची टांकसाळीने अजून पुष्टी केलेली नाही.",
  "wallet.send.title": "ecash पाठवा",
  "wallet.send.amount_in": "{unit} मध्ये रक्कम",
  "wallet.send.body":
    "तुमच्याकडे आधीच असलेल्या ecash मधून ऑफलाइन तयार केले जाते. टोकन पोहोचल्याची तुम्ही पुष्टी करेपर्यंत तुमच्या शिलकीतून काहीही कायमचे जात नाही.",
  "wallet.send.fee_note":
    "तुमच्या शिलकीतून {spend} {unit} जातात; जादा {fee} टांकसाळीचे शुल्क भरतात, जे अन्यथा त्यांना भरावे लागले असते",
  "wallet.send.qr_too_big":
    "हे टोकन इतक्या नाण्यांमध्ये विभागलेले आहे की ते QR कोडमध्ये बसत नाही. त्याऐवजी ते शेअर किंवा कॉपी करा, किंवा नाणी एकत्र करण्यासाठी टांकसाळीत रिफ्रेश करा.",
  "wallet.send.bearer_note":
    "ही स्ट्रिंग ज्याच्याकडे असेल, पैसे त्याचे असतात. नाणी राखीव आहेत, खर्च झालेली नाहीत: ती कोणापर्यंतच पोहोचली नाही तर तुम्ही ती “व्यवहार” मध्ये परत घेऊ शकता.",
  "wallet.send.qr_too_big_short":
    "हे टोकन इतक्या नाण्यांमध्ये विभागलेले आहे की ते QR कोडमध्ये बसत नाही. त्याऐवजी ते शेअर किंवा कॉपी करा.",
  "wallet.send.scan_note":
    "त्यांना हे त्यांच्या वॉलेटमधून स्कॅन करायला सांगा. तुम्ही प्राप्त झाले म्हणून खूण करेपर्यंत ते परत घेता येते.",
  "wallet.send.mesh_note":
    "टोकन मेशद्वारे एन्क्रिप्ट केलेला थेट संदेश म्हणून जाते. इंटरनेटची गरज नाही.",
  "wallet.send.no_peers_note":
    "जवळपासची डिव्हाइस शोधण्यासाठी “मेश” टॅब उघडा, किंवा टोकन दुसऱ्या मार्गाने शेअर करा.",
  "wallet.send.send_to": "{name} यांना पाठवा",
  "wallet.send.memo": "टीप (ऐच्छिक, टोकनसोबत जाते)",
  "wallet.send.building": "तयार करत आहे…",
  "wallet.send.build": "टोकन तयार करा",
  "wallet.send.inexact_body":
    "तुमच्या नाण्यांमधून ऑफलाइन नेमके {amount} {unit} बनू शकत नाहीत. तुम्ही तयार करू शकता ते सर्वात लहान टोकन {spend} {unit} चे आहे, आणि ऑफलाइन उरलेली रक्कम परत मिळत नाही: जादा {extra} {unit} प्राप्तकर्त्याला जातात.",
  "wallet.send.send_amount": "{amount} पाठवा",
  "wallet.send.sent_to": "{amount} {unit} {name} यांना पाठवले",
  "wallet.send.sent_to_body":
    "{route} ते मिळाल्याची तुम्ही पुष्टी करेपर्यंत, किंवा टोकन रिडीम झाल्याचे टांकसाळ कळवेपर्यंत, ते “व्यवहार” मध्ये परत घेता येते.",
  "wallet.send.copy_token": "टोकन कॉपी करा",
  "wallet.send.share_token": "टोकन शेअर करा",
  "wallet.send.open_in_wallet": "हे टोकन दुसऱ्या वॉलेटमध्ये उघडा",
  "wallet.send.open_in_wallet_short": "वॉलेटमध्ये उघडा",
  "wallet.send.to_peer": "टोकन जवळपासच्या व्यक्तीला पाठवा",
  "wallet.send.to_peer_short": "व्यक्तीला पाठवा",
  "wallet.send.mark_delivered": "प्राप्त झाले म्हणून खूण करा",
  "wallet.send.they_got_it": "त्यांना मिळाले",
  "wallet.send.keep_pending": "ही पाठवणी प्रलंबित ठेवा",
  "wallet.send.decide_later": "नंतर ठरवा",
  "wallet.send.no_peers": "रेंजमध्ये कोणीही नाही",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "हे तुमचेच पेमेंट आहे",
  "wallet.receive.own_payment_body":
    "ही नाणी अजूनही तुम्ही पूर्ण न केलेल्या पाठवणीसाठी राखीव आहेत, त्यामुळे जमा करण्यासारखे काहीही नाही. ती थेट तुमच्या शिलकीत परत आणण्यासाठी त्या पेमेंटवर “परत घ्या” वापरा.",
  "wallet.receive.already_have": "आधीच तुमच्या वॉलेटमध्ये आहे",
  "wallet.receive.already_have_body":
    "या टोकनमधील सर्व काही आधीच येथे साठवलेले आहे, त्यामुळे काहीही जोडले गेले नाही. शिल्लक बदललेली नाही.",
  "wallet.receive.claiming": "अजूनही टांकसाळीची प्रतीक्षा आहे",
  "wallet.receive.claiming_body":
    "हे टोकन आधी जमा करण्याच्या प्रयत्नाची टांकसाळीने अजून पुष्टी केलेली नाही, त्यामुळे नवीन काहीही पाठवले गेले नाही. वॉलेट ते आपोआप पूर्ण करते. टांकसाळीने ते कधीच स्वीकारले नसेल, तर तुम्ही ते पुन्हा जमा करू शकता.",
  "wallet.receive.stored_unconfirmed":
    "{mint} मधून साठवले, पण टांकसाळीकडून अजून पुष्टी झालेली नाही ({reason}).",
  "wallet.receive.offline": "ऑफलाइन",
  "wallet.receive.redeemed_here":
    "{mint} येथे रिडीम केले. हे ecash आता फक्त तुमचे आहे: पाठवणाऱ्याकडील प्रत आता चालत नाही.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} येथे रिडीम केले. ते आता सिद्धपणे तुमचे आहे: पाठवणाऱ्याकडील या टोकनची प्रत आता चालत नाही.",
  "wallet.receive.pending_unconfirmed":
    "{mint} मधून साठवले, पण ते अजून खर्च झालेले नाही याची टांकसाळीने पुष्टी केलेली नाही. त्याची स्वाक्षरी बरोबर आहे, त्यामुळे टोकन खरे आहे. तुम्ही ऑनलाइन आल्यावर टांकसाळीकडून त्याची आपोआप पुष्टी केली जाते.",
  "wallet.receive.dleq_ok": "टांकसाळीची स्वाक्षरी बरोबर आहे, त्यामुळे टोकन खरे आहे.",
  "wallet.receive.dleq_warning":
    "ऑनलाइन पुष्टी होईपर्यंत, पाठवणाऱ्याने तत्त्वतः ते इतरत्र खर्च केलेले असू शकते.",
  "wallet.receive.failed": "प्राप्त करता आले नाही",
  "wallet.receive.title": "ecash प्राप्त करा",
  "wallet.receive.body":
    "Cashu टोकन पेस्ट करा. ऑनलाइन असताना ते टांकसाळीत लगेच रिडीम केले जाते; ऑफलाइन असताना ते साठवले जाते आणि तुम्ही पुन्हा ऑनलाइन आल्यावर टांकसाळीकडून त्याची आपोआप पुष्टी केली जाते.",
  "wallet.receive.scan": "ecash QR कोड स्कॅन करा",
  "wallet.receive.receiving": "प्राप्त करत आहे…",
  "wallet.receive.paste": "क्लिपबोर्डवरून पेस्ट करा",
  "wallet.receive.trust_mint_body":
    "{mint} चालवणाऱ्यावर तुमचा विश्वास असेल तरच ती जोडा: तुमच्या ecash मागील बिटकॉइन टांकसाळीकडे असतात. ती जोडण्यासाठी एकदा इंटरनेट लागते; त्यानंतर तिची टोकन ऑफलाइन प्राप्त करता येतात.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… कडून nutzap प्राप्त झाले आणि तुमच्या वॉलेटमध्ये रिडीम केले.",
  "wallet.zap.title": "Nostr ओळखीला zap पाठवा",
  "wallet.zap.not_npub": "npub नाही",
  "wallet.zap.bad_key": "चुकीची की",
  "wallet.zap.invalid_pubkey": "अवैध सार्वजनिक की",
  "wallet.zap.invalid_pubkey_body":
    "npub1… किंवा 64-अक्षरी hex Nostr सार्वजनिक की टाका.",
  "wallet.zap.sent": "Nutzap पाठवले",
  "wallet.zap.body":
    "त्यांनी NIP-61 nutzap माहिती प्रकाशित केली असेल, तर ecash त्यांच्या कीशी लॉक केले जाते, त्यामुळे इतर कोणीही ते खर्च करू शकत नाही, आणि ते परत घेता येत नाही. नसेल, तर ते त्याऐवजी परत घेता येणारे टोकन म्हणून जाते. काय झाले ते तुम्हाला सांगितले जाईल.",
  "wallet.zap.contact": "{name} यांना zap पाठवा",
  "wallet.zap.pubkey_placeholder": "npub1… किंवा 64-अक्षरी hex",
  "wallet.zap.sending": "पाठवत आहे…",
  "wallet.nostr.copied_body":
    "हे कोणाला दिल्यास ते तुम्हाला Airhop किंवा इतर कोणत्याही Nostr वॉलेटमधून zap पाठवू शकतात, ब्लूटूथची गरज नाही.",
  "wallet.nostr.copy_key":
    "लोकांनी तुम्हाला zap पाठवावे यासाठी तुमची Nostr की कॉपी करा",
  "wallet.nostr.your_key": "तुमची Nostr की",

  // ---- Wallet: mints ----
  "wallet.mint.added": "टांकसाळ जोडली",
  "wallet.mint.add_failed": "टांकसाळ जोडता आली नाही",
  "wallet.mint.added_named": "{name} जोडली",
  "wallet.mint.added_body":
    "{mint} {units} जारी करते. तिच्या की या डिव्हाइसवर कॅशे केल्या आहेत, त्यामुळे तिच्याकडील टोकन आता इंटरनेटशिवायही पडताळता येतात.",
  "wallet.mint.remove_plain":
    "{mint} तुमच्या वॉलेटमधून काढायची? तिच्या कॅशे केलेल्या की देखील जातात, त्यामुळे तिच्याकडील टोकन यापुढे ऑफलाइन पडताळता येणार नाहीत.",
  "wallet.mint.remove_holdings":
    "{mint} मध्ये आहे:\n{holdings}\nती काढल्यास हे सर्व या डिव्हाइसवरून हटवले जाते. आधी ते काढून घ्या किंवा पाठवा.",
  "wallet.mint.title": "टांकसाळी",
  "wallet.mint.none_desc":
    "टांकसाळ तुमचे ecash जारी करते आणि रिडीम करते. Lightning द्वारे टॉप अप करण्यासाठी किंवा तिच्याकडील टोकन स्वीकारण्यासाठी एक टांकसाळ जोडा.",
  "wallet.mint.add": "टांकसाळ जोडा",
  "wallet.mint.add_body":
    "तुमच्या ecash मागील बिटकॉइन टांकसाळीकडे असतात, म्हणून तिथे ठेवणार असलेल्या शिलकीबाबत जिच्यावर विश्वास ठेवाल अशी टांकसाळ निवडा. URL जतन करण्यापूर्वी तपासली जाते. कोणावरही विश्वास ठेवायचा नसेल तर Nutshell वापरून स्वतःची टांकसाळ चालवा.",
  "wallet.mint.consolidate_body":
    "एका टोकनमध्ये नेहमी एकच टांकसाळ असू शकते, त्यामुळे अनेक टांकसाळींमध्ये विभागलेली शिल्लक, सर्वात मोठी टांकसाळ धरून असलेल्या रकमेपेक्षा जास्त रकमेचे पेमेंट करू शकत नाही. Airhop ती हलवू शकते: इतर प्रत्येक टांकसाळ तुम्ही निवडलेल्या टांकसाळीने जारी केलेल्या Lightning इन्व्हॉइसचे पेमेंट करते. यासाठी थोडे राउटिंग शुल्क लागते आणि इंटरनेट आवश्यक आहे.",
  "wallet.mint.add_short": "टांकसाळ जोडा",
  "wallet.mint.checking": "तपासत आहे…",
  "wallet.mint.remove_with_balance": "शिल्लक असलेली टांकसाळ काढायची?",
  "wallet.mint.remove": "टांकसाळ काढा",
  "wallet.mint.delete_anyway": "तरीही हटवा",
  "wallet.mint.consolidate": "सर्व शिल्लक एका टांकसाळीत हलवा",
  "wallet.mint.confirm_with": "{mint} कडे शिल्लक तपासा",
  "wallet.mint.available_amount": "{amount} {unit} उपलब्ध",
  "wallet.mint.move_everything_to": "सर्व काही {mint} मध्ये हलवा",
  "wallet.mint.consolidate_title": "एका टांकसाळीत हलवा",
  "wallet.mint.moving": "हलवत आहे…",
  "wallet.mint.move": "हलवा",
  "wallet.mint.moved": "हलवले",
  "wallet.mint.moved_body":
    "Lightning राउटिंग शुल्कापोटी {fees} {unit} गेल्यानंतर, {amount} {unit} आता {mint} मध्ये आहेत.",
  "wallet.mint.nothing_moved": "काहीही हलवले नाही",
  "wallet.mint.move_pending": "वाटेवर आहे",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} मधून निघाले आहेत आणि {target} कडे जात आहेत. हस्तांतरण जमा झाल्यावर ते पोहोचतात, यासाठी वॉलेट पुन्हा पुन्हा प्रयत्न करत राहते.",
  "wallet.mint.destination": "· गंतव्य",
  "wallet.mint.will_move": "· हलवली जाईल",
  "wallet.mint.issued_by": "जारीकर्ता",
  "wallet.mint.test_badge": "चाचणी",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop वॉलेट टॉप-अप",
  "wallet.ln.invoice_failed": "इन्व्हॉइस तयार करता आले नाही",
  "wallet.ln.price_failed": "या इन्व्हॉइसची किंमत ठरवता आली नाही",
  "wallet.ln.paid": "पेमेंट झाले",
  "wallet.ln.deposit_credited":
    "इन्व्हॉइसचे पेमेंट झाले आणि {mint} ने {amount} {unit} जारी केले. या शिलकीची पुष्टी झाली आहे: तुम्ही ती लगेच ऑफलाइन खर्च करू शकता.",
  "wallet.ln.withdrawn":
    "Lightning द्वारे {amount} {unit} चे पेमेंट केले. टांकसाळीने राउटिंग शुल्क म्हणून {fee} {unit} आकारले.",
  "wallet.ln.withdrawn_with_change":
    "Lightning द्वारे {amount} {unit} चे पेमेंट केले. टांकसाळीने राउटिंग शुल्क म्हणून {fee} {unit} आकारले, आणि राखीव रकमेतील {change} {unit} तुमच्या शिलकीत परत केले.",
  "wallet.ln.payment_failed": "पेमेंट अयशस्वी",
  "wallet.ln.deposit_body":
    "टांकसाळ तुम्हाला इन्व्हॉइस देते. कोणत्याही Lightning वॉलेटमधून त्याचे पेमेंट करा, आणि ते sats तुम्ही ऑफलाइन खर्च करू शकता अशा ecash च्या रूपात परत येतात.",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} साठी या इन्व्हॉइसचे पेमेंट करा. वॉलेट पेमेंटवर लक्ष ठेवून आहे आणि तुमचे ecash आपोआप जारी करेल.",
  "wallet.ln.expired_body":
    "हे इन्व्हॉइस कालबाह्य झाले. तुम्ही आधीच पेमेंट केले असल्यास, शिल्लक आपोआप जमा होते.",
  "wallet.ln.waiting_expires": "पेमेंटची प्रतीक्षा · {countdown} मध्ये कालबाह्य",
  "wallet.ln.withdraw_body":
    "bolt11 इन्व्हॉइस पेस्ट करा आणि टांकसाळ तुमच्या ecash मधून त्याचे पेमेंट करते. आधी तुम्हाला राउटिंग राखीव रक्कम सांगितली जाते; राउटिंगसाठी जी वापरली जात नाही ती तुमच्या शिलकीत परत येते.",
  "wallet.ln.up_to": "{amount} {unit} पर्यंत",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} चे पेमेंट करा",
  "wallet.ln.deposit_title": "Lightning द्वारे टॉप अप करा",
  "wallet.ln.amount_placeholder": "sats मध्ये रक्कम",
  "wallet.ln.requesting": "विनंती करत आहे…",
  "wallet.ln.get_invoice": "इन्व्हॉइस मिळवा",
  "wallet.ln.copy_invoice": "इन्व्हॉइस कॉपी करा",
  "wallet.ln.open_wallet": "Lightning वॉलेटमध्ये उघडा",
  "wallet.ln.open_wallet_short": "वॉलेटमध्ये उघडा",
  "wallet.ln.waiting": "पेमेंटची प्रतीक्षा करत आहे…",
  "wallet.ln.new_invoice": "नवीन इन्व्हॉइस तयार करा",
  "wallet.ln.new_invoice_short": "नवीन इन्व्हॉइस",
  "wallet.ln.withdraw_title": "Lightning वर पैसे काढा",
  "wallet.ln.scan_invoice": "Lightning इन्व्हॉइस QR कोड स्कॅन करा",
  "wallet.ln.paid_from": "यातून पेमेंट",
  "wallet.ln.invoice": "इन्व्हॉइस",
  "wallet.ln.routing_reserve": "राउटिंग राखीव रक्कम",
  "wallet.ln.reserved": "शिलकीतून राखीव",
  "wallet.ln.paying": "पेमेंट करत आहे…",
  "wallet.ln.get_quote": "दर मिळवा",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "बॅकअप सेट करता आला नाही",
  "wallet.backup.on": "बॅकअप सुरू",
  "wallet.backup.on_body":
    "तुमची शिल्लक आता त्या बारा शब्दांमधून पुन्हा तयार करता येते.\n\nइतर कोणी तुम्हाला दिलेले काहीही, तुम्ही टांकसाळीत रिफ्रेश करेपर्यंत फ्रेजच्या बाहेर राहते, आणि रिकव्हरीसाठी तुमची टांकसाळींची यादी लागते, म्हणून ती शब्दांसोबतच लिहून ठेवा.",
  "wallet.backup.no_phrase": "कोणतीही फ्रेज साठवलेली नाही",
  "wallet.backup.no_phrase_body":
    "डिव्हाइसच्या कीचेनमधून रिकव्हरी फ्रेज वाचता आली नाही. डिव्हाइस अनलॉक करा आणि पुन्हा प्रयत्न करा.",
  "wallet.backup.replace_title": "तुमची सध्याची फ्रेज बदलायची?",
  "wallet.backup.replace_body":
    "तुमच्याकडे आधीच रिकव्हरी फ्रेज आहे. वेगळी फ्रेज रिस्टोअर केल्यास ती तिची जागा घेते. जुन्या फ्रेजने संरक्षित असलेली नाणी या डिव्हाइसवर खर्च करता येतात, पण ती रिस्टोअर करता येणे थांबते, म्हणून पुढे जाण्यापूर्वी जुने शब्द लिहून ठेवले असल्याची खात्री करा.",
  "wallet.backup.replace": "बदला",
  "wallet.backup.replace_unseen_body":
    "या वॉलेटमध्ये आधीच रिकव्हरी फ्रेज आहे, जी ते सेट करताना तुमच्यासाठी तयार केली गेली, आणि तुमची नाणी तिच्या अंतर्गत तयार झाली. वेगळी फ्रेज रिस्टोअर केल्यास ती कायमची तिची जागा घेते. नाणी या डिव्हाइसवर खर्च करता येत राहतात आणि प्रत्येक टांकसाळ पुढच्या वेळी रिफ्रेश केल्यावर नवीन फ्रेजच्या अंतर्गत जातात.",
  "wallet.backup.invalid_phrase": "ती फ्रेज वैध नाही",
  "wallet.backup.invalid_phrase_body":
    "फ्रेजमध्ये अंगभूत चेकसम असतो आणि ही फ्रेज त्यात उत्तीर्ण होत नाही. चुकीचा टाइप केलेला, गहाळ किंवा जागा बदललेला शब्द तपासा.",
  "wallet.backup.not_bip39": "हे BIP-39 शब्द नाहीत: {words}. स्पेलिंग तपासा.",
  "wallet.backup.add_mint_first": "आधी टांकसाळ जोडा",
  "wallet.backup.add_mint_first_body":
    "रिकव्हरी टांकसाळीला विचारून चालते की तिने तुमच्यासाठी कोणत्या नाण्यांवर स्वाक्षरी केली, त्यामुळे कोणत्या टांकसाळीला विचारायचे हे तिला माहीत असणे आवश्यक आहे. तुम्ही वापरत असलेल्या टांकसाळी जोडा, मग रिस्टोअर करा.",
  "wallet.backup.restore_failed": "रिस्टोअर अयशस्वी",
  "wallet.backup.phrase": "रिकव्हरी फ्रेज",
  "wallet.backup.auth_prompt":
    "तुमची रिकव्हरी फ्रेज दाखवण्यासाठी हे तुम्हीच आहात याची खात्री करा",
  "wallet.backup.state_unconfirmed": "बॅकअप सुरू पण पुष्टी झालेली नाही",
  "wallet.backup.state_off": "बॅकअप बंद",
  "wallet.backup.badge_on": "सुरू",
  "wallet.backup.badge_unconfirmed": "पुष्टी नाही",
  "wallet.backup.badge_off": "बंद",
  "wallet.backup.view": "रिकव्हरी फ्रेज पहा",
  "wallet.backup.setup": "रिकव्हरी फ्रेज सेट करा",
  "wallet.backup.view_short": "फ्रेज पहा",
  "wallet.backup.setup_short": "सेट करा",
  "wallet.backup.restore": "रिकव्हरी फ्रेजमधून वॉलेट रिस्टोअर करा",
  "wallet.backup.restore_short": "रिस्टोअर करा",
  "wallet.backup.setup_title": "रिकव्हरी फ्रेज सेट करा",
  "wallet.backup.on_body_short":
    "तुमची शिल्लक तुमच्या बारा शब्दांमधून नवीन डिव्हाइसवर पुन्हा तयार करता येते.",
  "wallet.backup.unconfirmed_body":
    "तुम्ही लिहून ठेवलेल्या प्रतीची कधीच पुष्टी केली नाही. सध्या हे शब्द फक्त या फोनवर आहेत, आणि बॅकअप नेमका याच फोनच्या नुकसानातून वाचवण्यासाठी असतो. फ्रेज पहा आणि ती लिहून ठेवा.",
  "wallet.backup.not_covered":
    "{amount} अजून संरक्षित नाही. तुम्हाला दिलेल्या नाण्यांमध्ये ती पाठवणाऱ्याची गुपिते असतात, त्यामुळे ती बदलून घेतल्यानंतरच तुमच्या फ्रेजच्या अंतर्गत येतात. ती सुरक्षित करण्यासाठी टांकसाळ रिफ्रेश करा.",
  "wallet.backup.off_body":
    "तुमचे ecash फक्त या फोनवर आहे. तो हरवल्यास, कोणीही ते पैसे परत मिळवू शकत नाही, तुम्हीसुद्धा नाही. रिकव्हरी फ्रेज म्हणजे बारा शब्द, जे तुमची शिल्लक कुठेही पुन्हा तयार करू शकतात.",
  "wallet.backup.about_to_see": "तुम्हाला आता बारा शब्द दिसतील. तेच तुमचे पैसे आहेत.",
  "wallet.backup.exact_order":
    "बारा शब्द, याच क्रमाने. ज्याच्याकडे ते असतील त्याच्याकडे तुमची शिल्लक असते.",
  "wallet.backup.verify_body":
    "कोणीही लिहून न ठेवलेली फ्रेज, फ्रेज नसण्यापेक्षाही वाईट आहे, कारण ती प्रत्यक्षात नसलेल्या सुरक्षा जाळ्यासारखी दिसते. पुष्टी करण्यासाठी दोन शब्द.",
  "wallet.backup.verify_mismatch": "ते जुळत नाही. तुमची लिहून ठेवलेली प्रत तपासा.",
  "wallet.backup.restore_body":
    "बारा शब्द टाका. Airhop तुमची नाणी पुन्हा तयार करते आणि प्रत्येक टांकसाळीला विचारते की तिने त्यापैकी कोणत्यांवर स्वाक्षरी केली, त्यामुळे टांकसाळ ठेवत असलेल्या नोंदींमधून शिल्लक परत येते.",
  "wallet.backup.warn_secret":
    "ते वाचणारा कोणीही तुमची शिल्लक घेऊ शकतो. त्यांचा स्क्रीनशॉट घेऊ नका आणि ते या फोनवर साठवू नका.",
  "wallet.backup.warn_paper":
    "ते कागदावर लिहा आणि कुठेतरी सुरक्षित ठेवा. फोन गेल्यास Airhop ते तुम्हाला पुन्हा दाखवू शकत नाही.",
  "wallet.backup.warn_scope":
    "ते फक्त तुमचे ecash पुन्हा तयार करतात. तुमची ओळख, चॅट आणि संपर्क यात समाविष्ट नाहीत.",
  "wallet.backup.warn_mints":
    "रिकव्हरीसाठी टांकसाळीला विचारावे लागते की तिने कोणत्या नाण्यांवर स्वाक्षरी केली, म्हणून तुमची टांकसाळींची यादी शब्दांसोबतच लिहून ठेवा.",
  "wallet.backup.preparing": "तयारी करत आहे…",
  "wallet.backup.show_phrase": "माझी फ्रेज दाखवा",
  "wallet.backup.your_phrase": "तुमची रिकव्हरी फ्रेज",
  "wallet.backup.write_down": "हे लिहून ठेवा",
  "wallet.backup.copy_phrase": "रिकव्हरी फ्रेज क्लिपबोर्डवर कॉपी करा",
  "wallet.backup.copy_clipboard": "क्लिपबोर्डवर कॉपी करा",
  "wallet.backup.written_down": "मी ते लिहून ठेवले आहेत",
  "wallet.backup.check_copy": "तुमची प्रत तपासा",
  "wallet.backup.confirm": "पुष्टी करा",
  "wallet.backup.restore_title": "फ्रेजमधून रिस्टोअर करा",
  "wallet.backup.phrase_placeholder": "बारा शब्द, स्पेसने वेगळे केलेले",
  "wallet.backup.no_mints_yet":
    "अजून कोणतीही टांकसाळ जोडलेली नाही. रिकव्हरीसाठी विशिष्ट टांकसाळीला विचारावे लागते, म्हणून आधी तुम्ही वापरत असलेल्या टांकसाळी जोडा.",
  "wallet.backup.scanning": "स्कॅन करत आहे…",
  "wallet.backup.restore_progress": "{mint} · कीसेट {step} / {total}",
  "wallet.backup.will_scan":
    "स्कॅन केल्या जातील: {mints}. तुम्ही न जोडलेल्या टांकसाळीला कधीही विचारले जात नाही, त्यामुळे तिच्याकडील शिल्लक दिसत नाही.",
  "wallet.backup.word_n": "शब्द {position}",
  "wallet.backup.unreachable_mints":
    "पोहोचता आले नाही: {mints}. तिथली कोणतीही शिल्लक अजूनही तिथेच आहे. चांगले कनेक्शन मिळाल्यावर पुन्हा प्रयत्न करा.",
  "wallet.backup.nothing_recovered":
    "स्कॅन केलेल्या टांकसाळींमधून काहीही परत मिळाले नाही.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "प्राप्त झाले म्हणून खूण करायची?",
  "wallet.delivered.body":
    "यामुळे {amount} {unit} तुमच्या वॉलेटमधून कायमचे जातात. ते प्रत्यक्षात कधीच पोहोचले नसल्यास, तुम्ही ते परत घेऊ शकणार नाही.",
  "wallet.delivered.body_generic":
    "यामुळे राखीव रक्कम तुमच्या वॉलेटमधून कायमची जाते. ती प्रत्यक्षात कधीच पोहोचली नसल्यास, तुम्ही ती परत घेऊ शकणार नाही.",
  "wallet.delivered.cancel": "अजून नाही",
  "wallet.delivered.confirm": "त्यांना मिळाले",
  "wallet.reclaim.title": "हे टोकन परत घ्यायचे?",
  "wallet.reclaim.body":
    "{amount} {unit} तुमच्या शिलकीत परत जातात, आणि टांकसाळीपर्यंत पोहोचता आल्यावर तुम्ही दिलेले टोकन चालणे बंद होते. त्याआधी त्यांनी ते रिडीम केल्यास, ते त्यांचेच राहते.",
  "wallet.reclaim.keep": "प्रलंबित ठेवा",
  "wallet.reclaim.confirm": "परत घ्या",
  "wallet.reclaim.claimed_title": "त्यांनी ते आधीच जमा केले आहे",
  "wallet.reclaim.claimed_body":
    "टांकसाळ सांगते की हे टोकन आधीच रिडीम झाले आहे, त्यामुळे {amount} {unit} त्यांच्यापर्यंत पोहोचले आणि तुमच्या शिलकीत काहीही परत आले नाही.",
  "wallet.copied.token_body":
    "टोकन तुमच्या क्लिपबोर्डवर आहे. तुम्ही प्राप्त झाले म्हणून खूण करेपर्यंत ते येथे राखीव राहते, त्यामुळे पहिला प्रयत्न अयशस्वी झाल्यास तुम्ही ते पुन्हा पेस्ट करू शकता.",
  "wallet.copied.refused_token_body":
    "टोकन तुमच्या क्लिपबोर्डवर आहे. हे वॉलेट आता ते मोजत नाही, त्यामुळे तुम्ही ते पाठवणाऱ्याला परत देऊ शकता.",
  "wallet.copied.phrase_body":
    "ती पासवर्ड व्यवस्थापकात पेस्ट करा, मग तुमचा क्लिपबोर्ड साफ करा. इतर ॲप्स क्लिपबोर्ड वाचू शकतात, आणि काही सेटअपमध्ये तो तुमच्या इतर डिव्हाइसवर सिंक होतो.",
  "wallet.refresh.failed": "रिफ्रेश अयशस्वी",
  "wallet.refresh.partly": "अंशतः रिफ्रेश केले",
  "wallet.refresh.done": "रिफ्रेश केले",
  "wallet.refresh.unreachable":
    "{mints} पर्यंत पोहोचता आले नाही. बाकी सर्व अद्ययावत आहे.",
  "wallet.refresh.swapped":
    "{amount} {unit} ची पुष्टी झाली आणि ते नवीन ecash मध्ये बदलून घेतले.",
  "wallet.refresh.secured":
    "{amount} {unit} आता तुमच्या रिकव्हरी फ्रेजने संरक्षित आहेत.",
  "wallet.refresh.refused":
    "टांकसाळीने {amount} {unit} नाकारले आणि ते तुमच्या शिलकीतून काढले. टोकन “व्यवहार” मध्ये ठेवलेले आहे.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} अजूनही टांकसाळीच्या प्रतीक्षेत आहेत आणि त्यांची नंतर पुष्टी केली जाईल.",
  "wallet.refresh.all_confirmed":
    "येथील सर्व गोष्टींची टांकसाळीकडून आधीच पुष्टी झाली होती.",
  "wallet.pending.reserved_desc":
    "तयार केले आणि राखीव ठेवले, पोहोचल्याची पुष्टी नाही. नाणी तुमच्या शिलकीबाहेर ठेवली आहेत, जेणेकरून ती दोनदा खर्च होऊ शकत नाहीत.",
  "wallet.pending.locked_desc":
    "प्राप्तकर्त्याच्या कीशी आधीच लॉक केले आहे, त्यामुळे फक्त तेच ते खर्च करू शकतात. ते फक्त अजून त्यांच्यापर्यंत पोहोचलेले नाही. पूर्ण करण्यासाठी टोकन शेअर करा.",
  "wallet.pending.show_qr": "हे टोकन QR कोड म्हणून दाखवा",
  "wallet.pending.copy_again": "टोकन पुन्हा कॉपी करा",
  "wallet.pending.share_again": "टोकन पुन्हा शेअर करा",
  "wallet.pending.mark_delivered": "प्राप्त झाले म्हणून खूण करा",
  "wallet.pending.delivered": "प्राप्त झाले",
  "wallet.pending.reclaim_into": "हे टोकन तुमच्या शिलकीत परत घ्या",
  "wallet.activity.title": "व्यवहार",
  "wallet.activity.none": "अजून काहीही नाही",
  "wallet.activity.none_hint":
    "ecash साठी नवीन आहात? ते कसे चालते हे पाहण्यासाठी वरील {help} वर टॅप करा.",
  "wallet.activity.show_fewer": "कमी पेमेंट दाखवा",
  "wallet.activity.show_less": "कमी दाखवा",
  "wallet.activity.received_unconfirmed": "प्राप्त झाले, पुष्टी नाही",
  "wallet.activity.received": "प्राप्त झाले",
  "wallet.activity.receive_failed": "प्राप्त करणे अयशस्वी",
  "wallet.activity.reclaimed": "परत घेतले",
  "wallet.activity.send_failed": "पाठवणे अयशस्वी",
  "wallet.activity.sent": "पाठवले",
  "wallet.activity.status_pending": "प्रलंबित",
  "wallet.activity.status_failed": "अयशस्वी",
  "wallet.activity.status_reclaimed": "परत घेतले",
  "wallet.activity.status_expired": "कालबाह्य",
  "wallet.activity.ln_deposit": "Lightning टॉप-अप",
  "wallet.activity.ln_withdrawal": "Lightning वर पैसे काढले",
  "wallet.activity.nutzap_received": "Nutzap प्राप्त झाले",
  "wallet.activity.nutzap_claiming": "Nutzap, जमा करत आहे",
  "wallet.activity.spent_removed": "खर्च झालेली नाणी काढली",
  "wallet.activity.refreshed": "टांकसाळीकडे तपासले",
  "wallet.activity.refreshing": "टांकसाळीकडे तपासत आहे",
  "wallet.activity.copy_refused": "नाकारलेले टोकन कॉपी करा",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "मेश ऑफलाइन",
  "wallet.mesh_offline_body":
    "मेश सेवा चालू नाही, त्यामुळे टोकन देण्यासाठी कोणीही नाही. ते “व्यवहार” मध्ये राखीव राहते.",
  "wallet.xfer.route_mesh": "मेशद्वारे थेट त्यांच्या डिव्हाइसला दिले.",
  "wallet.xfer.route_nostr": "ते ब्लूटूथ रेंजबाहेर होते, त्यामुळे ते त्याऐवजी इंटरनेटद्वारे गेले.",
  "wallet.xfer.route_courier":
    "सध्या त्यांच्यापर्यंत कोणताही मार्ग नाही. ते इतर डिव्हाइसद्वारे वाहून नेले जाईल आणि त्यापैकी एखादे त्यांच्यापर्यंत पोहोचल्यावर दिले जाईल.",
  "wallet.xfer.route_queued":
    "ते अजून पोहोचण्याजोगे नाहीत. ते रांगेत आहे आणि ते पोहोचण्याजोगे होताच पाठवले जाईल.",
  "wallet.xfer.route_too_large_airhop":
    "इंटरनेटद्वारे किंवा वाहकाद्वारे पाठवण्यासाठी खूप मोठे. ते पुन्हा रेंजमध्ये आल्यावर ब्लूटूथद्वारे पाठवले जाईल, किंवा आत्ता पेमेंट करण्यासाठी “व्यवहार” मधून टोकन शेअर करा.",
  "wallet.xfer.route_too_large":
    "त्यांच्यापर्यंतच्या कोणत्याही मार्गासाठी खूप मोठे: इतक्या आकाराचे टोकन फक्त ब्लूटूथद्वारे Airhop फोनपर्यंत पोहोचते. त्यांना पेमेंट करण्यासाठी ते “व्यवहार” मधून शेअर करा.",
  "wallet.xfer.mesh_offline_body":
    "मेश सेवा चालू नाही, त्यामुळे टोकन देण्याचा कोणताही मार्ग नाही. काहीही वजा केलेले नाही.",
  "wallet.xfer.could_not_send": "पाठवता आले नाही",
  "wallet.xfer.inexact_body":
    "तुमच्या नाण्यांमधून ऑफलाइन नेमके {amount} {unit} बनू शकत नाहीत. तुम्ही तयार करू शकता ते सर्वात लहान टोकन {spend} {unit} चे आहे, आणि जादा {extra} {unit} त्यांना जातात आणि ते परत मिळवता येत नाहीत.",
  "wallet.xfer.send_amount": "{amount} पाठवा",
  "wallet.xfer.mesh_offline": "मेश ऑफलाइन",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "त्यांच्या कीशी लॉक केले आणि Nostr वर प्रकाशित केले. ते ऑनलाइन असोत वा नसोत, ते त्यांचेच आहे.",
  "wallet.pay.rail_nutzap_dm":
    "त्यांच्या कीशी लॉक केले. रिलेने ते स्वीकारले नाही, त्यामुळे ते त्याऐवजी संदेश म्हणून त्यांच्याकडे गेले.",
  "wallet.pay.rail_nutzap_undelivered":
    "त्यांच्या कीशी लॉक केले, पण अजून काहीही ते पोहोचवू शकले नाही. ते रांगेत आहे, आणि टोकन “व्यवहार” मध्ये आहे.",
  "wallet.pay.final":
    "लॉक केलेली पेमेंट परत घेता येत नाहीत: आता फक्त त्यांची की ही नाणी खर्च करू शकते.",
  "wallet.pay.reclaimable":
    "ते पोहोचल्याची तुम्ही पुष्टी करेपर्यंत ते “व्यवहार” मध्ये परत घेता येते.",
  "wallet.pay.why_no_relay": "रिले कनेक्शन नसल्यामुळे या मार्गाने पाठवले.",
  "wallet.pay.why_no_shared_mint":
    "ते स्वीकारत असलेल्या कोणत्याही टांकसाळीत तुमच्याकडे पुरेशी रक्कम नसल्यामुळे या मार्गाने पाठवले.",
  "wallet.pay.why_no_nutzap_info":
    "प्राप्तकर्त्याने nutzap माहिती (NIP-61 kind 10019) प्रकाशित केलेली नसल्यामुळे या मार्गाने पाठवले.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} {name} यांना",
  "wallet.pay.thread_receipt":
    "तुम्ही {amount} {unit} पाठवले, त्यांच्या कीशी लॉक केलेले.",
  "wallet.pay.title": "ecash पाठवा",
  "wallet.pay.to": "प्रति: {name}",
  "wallet.pay.amount": "sats मध्ये रक्कम",
  "wallet.pay.memo": "टीप (ऐच्छिक, सार्वजनिक)",
  "wallet.pay.send": "पाठवा",
  "wallet.pay.sending": "पाठवत आहे…",
  "wallet.pay.action": "ecash पाठवा",
  "wallet.pay.confirm_title": "{amount} {unit} {name} यांना पाठवायचे?",
  "wallet.pay.confirm_final":
    "ते त्यांच्या कीशी लॉक केलेले आहे. एकदा पाठवल्यानंतर ते परत घेता येत नाही.",
  "wallet.pay.confirm_reclaimable":
    "त्यांनी ते जमा करेपर्यंत तुम्ही ते “व्यवहार” मधून परत घेऊ शकता.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "कॅमेरा ॲक्सेस",
  "wallet.scan.camera_purpose": "ecash QR कोड स्कॅन करणे",
  "wallet.scan.photo_label": "फोटो ॲक्सेस",
  "wallet.scan.photo_purpose": "इमेजमधून ecash QR वाचणे",
  "wallet.scan.no_token": "त्या इमेजमध्ये कोणतेही ecash टोकन सापडले नाही.",
  "wallet.scan.no_invoice": "त्या इमेजमध्ये कोणतेही Lightning इन्व्हॉइस सापडले नाही.",
  "wallet.scan.unreadable": "ती इमेज वाचता आली नाही.",
  "wallet.scan.camera_failed":
    "कॅमेरा सुरू करता आला नाही. इतर कॅमेरा ॲप्स बंद करा आणि पुन्हा प्रयत्न करा.",
  "wallet.scan.close": "स्कॅनर बंद करा",
  "wallet.scan.on_device":
    "ते या डिव्हाइसवरच वाचले जाते; कुठेही काहीही पाठवले जात नाही.",
  "wallet.scan.aim_token": "ecash QR कोडकडे कॅमेरा धरा.",
  "wallet.scan.aim_invoice": "Lightning इन्व्हॉइस QR कोडकडे कॅमेरा धरा.",
  "wallet.scan.title_token": "ecash स्कॅन करा",
  "wallet.scan.title_invoice": "इन्व्हॉइस स्कॅन करा",
  "wallet.scan.title_any": "QR कोड स्कॅन करा",
  "wallet.scan.aim_any": "टोकन, इन्व्हॉइस किंवा npub QR कोडकडे कॅमेरा धरा.",
  "wallet.scan.no_any": "त्या इमेजमध्ये कोणतेही टोकन, इन्व्हॉइस किंवा npub सापडले नाही.",
  "wallet.scan.not_usable": "तो QR कोड Airhop येथे वापरू शकत नाही.",
  "wallet.scan.use_camera_a11y": "कॅमेऱ्याने स्कॅन करा",
  "wallet.scan.use_camera": "कॅमेरा वापरा",
  "wallet.scan.pick_image_a11y": "जतन केलेल्या इमेजमधून QR कोड वाचा",
  "wallet.scan.pick_image": "फोटोमधून निवडा",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu म्हणजे काय?",
  "wallet.explain.intro":
    "Cashu हे बिटकॉइनसाठीचे ecash आहे. टोकन ही एक स्ट्रिंग असते जी तिच्या धारकासाठी पैशांइतकी मौल्यवान असते, आणि टांकसाळ तिच्यावर डोळे झाकून (ब्लाइंड) स्वाक्षरी करते, त्यामुळे कोणी काय खर्च केले हे टांकसाळीला कळू शकत नाही. कोणतीही खाती नाहीत, लॉगिन नाही. Airhop तुमचे पैसे कधीही धरून ठेवत नाही: तुमची नाणी या फोनवर असतात, आणि तुम्ही निवडलेल्या टांकसाळी ती जारी करतात.",
  "wallet.explain.send": "पाठवा",
  "wallet.explain.send_desc":
    "रकमेचे टोकनमध्ये रूपांतर करते, जे तुम्ही ब्लूटूथद्वारे जवळपासच्या व्यक्तीला देऊ शकता किंवा मजकूर म्हणून शेअर करू शकता. इंटरनेटशिवाय चालते. ते पोहोचल्याची तुम्ही पुष्टी करेपर्यंत नाणी राखीव राहतात.",
  "wallet.explain.receive": "प्राप्त करा",
  "wallet.explain.receive_desc":
    "टोकन जोडण्यासाठी ते पेस्ट करा. ऑनलाइन असताना ते टांकसाळीत लगेच बदलून घेतले जाते, ज्यामुळे ते सिद्धपणे तुमचे होते. ऑफलाइन असताना ते पुष्टीशिवाय साठवले जाते आणि तुम्ही पुन्हा ऑनलाइन आल्यावर टांकसाळीकडून त्याची आपोआप पुष्टी केली जाते.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Nostr ओळखीला पेमेंट करते. त्यांनी NIP-61 nutzap माहिती प्रकाशित केली असेल, तर ecash त्यांच्या कीशी लॉक केले जाते, त्यामुळे फक्त तेच ते खर्च करू शकतात. अन्यथा ते एन्क्रिप्ट केलेल्या थेट संदेशाद्वारे जाते. इंटरनेट आवश्यक.",
  "wallet.explain.add_mint": "टांकसाळ जोडा",
  "wallet.explain.add_mint_desc":
    "तुमचे ecash जारी करणारी आणि रिडीम करणारी टांकसाळ जतन करते, आणि तिच्या सार्वजनिक की कॅशे करते, जेणेकरून तिच्याकडील टोकन ऑफलाइन पडताळता येतात. तिथे ठेवणार असलेल्या शिलकीबाबत जिच्यावर विश्वास ठेवाल अशी टांकसाळ निवडा.",
  "wallet.explain.phrase": "रिकव्हरी फ्रेज",
  "wallet.explain.phrase_desc":
    "तुमची नाणी वॉलेटने सुरुवातीला तयार केलेल्या बारा शब्दांमधून बनतात, त्यामुळे तुमच्या टांकसाळींना त्यांनी कोणत्या नाण्यांवर स्वाक्षरी केली हे विचारून नवीन फोन शिल्लक पुन्हा तयार करू शकतो. तुम्ही ते पाहून लिहून ठेवेपर्यंत, ते फक्त या फोनवर असतात.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "वॉलेट लॉक आहे",
  "wallet.err.mint_unreachable": "टांकसाळीपर्यंत पोहोचता येत नाही",
  "wallet.err.tor_blocked": "Tor सुरू असताना ब्लॉक",
  "wallet.err.insufficient": "पुरेशी शिल्लक नाही",
  "wallet.err.exact_amount": "नेमकी ती रक्कम पाठवता येत नाही",
  "wallet.err.no_mint": "टांकसाळ नाही",
  "wallet.err.mint_unsupported": "टांकसाळ हे करू शकत नाही",
  "wallet.err.mint_refused": "टांकसाळीने नाकारले",
  "wallet.err.unreadable": "न वाचता येणारे टोकन",
  "wallet.err.rejected": "टोकन नाकारले",
  "wallet.err.already_spent": "आधीच खर्च झाले",
  "wallet.err.change_pending": "पेमेंट झाले, उरलेली रक्कम प्रलंबित",
  "wallet.svc.mint_unreachable": "टांकसाळीपर्यंत पोहोचता आले नाही.",
  "wallet.svc.mint_http_error": "टांकसाळीने त्रुटीसह उत्तर दिले (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS वर टांकसाळीकडे जाणाऱ्या विनंत्या Tor मधून जात नाहीत.",
  "wallet.svc.tor_ios_body":
    "iOS वर Tor फक्त Nostr ला संरक्षण देते, त्यामुळे ही विनंती उघड्या इंटरनेटवरून टांकसाळीपर्यंत पोहोचेल आणि तुमचा IP या ecash शी जोडेल. सेटिंग्जमध्ये “{setting}” सुरू करा, किंवा आधी Tor बंद करा. मेशद्वारे ecash पाठवणे आणि प्राप्त करणे अजूनही चालते.",
  "wallet.svc.internet_off": "इंटरनेट बंद आहे, त्यामुळे टांकसाळीपर्यंत पोहोचता येत नाही.",
  "wallet.svc.internet_off_body":
    "सेटिंग्जमध्ये “{setting}” सुरू करा. जवळपास ecash पाठवणे आणि प्राप्त करणे अजूनही चालते.",
  "wallet.svc.keys_uncached": "या टांकसाळीच्या की या डिव्हाइसवर कॅशे केलेल्या नाहीत.",
  "wallet.svc.keys_uncached_body":
    "त्या मिळवण्यासाठी ऑनलाइन असताना एकदा वॉलेट उघडा.",
  "wallet.svc.phrase_invalid": "ती रिकव्हरी फ्रेज वैध नाही.",
  "wallet.svc.phrase_invalid_body":
    "चुकीचा टाइप केलेला किंवा गहाळ शब्द तपासा. फ्रेजमध्ये अंगभूत चेकसम असतो, त्यामुळे एकच चुकीचा शब्द संपूर्ण फ्रेज अवैध करतो.",
  "wallet.svc.phrase_unreadable": "तुमची रिकव्हरी फ्रेज या फोनवर वाचता आली नाही.",
  "wallet.svc.phrase_unreadable_body":
    "काहीही बदलले नाही आणि कोणतीही नवीन फ्रेज तयार केली नाही. फोन अनलॉक झाल्यावर पुन्हा प्रयत्न करा. तोपर्यंत तुमचे ecash चालत राहते.",
  "wallet.svc.need_mint": "आधी किमान एक टांकसाळ जोडा.",
  "wallet.svc.need_mint_body":
    "रिकव्हरी टांकसाळीला विचारून चालते की तिने तुमच्यासाठी कोणत्या नाण्यांवर स्वाक्षरी केली, त्यामुळे कोणत्या टांकसाळीला विचारायचे हे तिला माहीत असणे आवश्यक आहे.",
  "wallet.svc.restored": "रिकव्हरी फ्रेजमधून रिस्टोअर केले",
  "wallet.svc.storage_locked": "वॉलेट स्टोरेज लॉक आहे.",
  "wallet.svc.storage_locked_body":
    "Airhop तुमचे ecash एका एन्क्रिप्ट केलेल्या फाइलमध्ये ठेवते, जिची एन्क्रिप्शन की डिव्हाइसच्या कीचेनमध्ये असते. डिव्हाइस अनलॉक करा आणि ॲप पुन्हा उघडा.",
  "wallet.svc.bad_url": "ती वैध URL नाही.",
  "wallet.svc.needs_https": "टांकसाळीची URL https:// ने सुरू व्हायला हवी.",
  "wallet.svc.refuse_http": "साध्या http वरून टांकसाळ वापरण्यास नकार.",
  "wallet.svc.refuse_http_body":
    "नेटवर्क मार्गावरील कोणीही तुमचे ecash वाचू किंवा बदलू शकतो. https:// टांकसाळ वापरा.",
  "wallet.svc.mint_not_saved": "टांकसाळ जतन करता आली नाही.",
  "wallet.svc.unreadable_token": "ते वाचता येणारे Cashu टोकन नाही.",
  "wallet.svc.unreadable_token_body":
    "टोकन cashuA किंवा cashuB ने सुरू होतात. कॉपी करताना काहीही कापले गेले नाही ना हे तपासा.",
  "wallet.svc.keyset_unknown": "हे टोकन त्याच्या टांकसाळीच्या नवीन की वापरते.",
  "wallet.svc.keyset_unknown_body":
    "त्या मिळवण्यासाठी सध्या टांकसाळीपर्यंत पोहोचता येत नाही. काहीही गमावलेले नाही: ऑनलाइन आल्यावर ते पुन्हा प्राप्त करा.",
  "wallet.svc.keyset_rotated": "टांकसाळीने नुकत्याच तिच्या की बदलल्या आहेत.",
  "wallet.svc.keyset_rotated_body":
    "काहीही हलण्यापूर्वीच तिने विनंती नाकारली, त्यामुळे तुमची शिल्लक बदललेली नाही. एका मिनिटात पुन्हा प्रयत्न करा.",
  "wallet.svc.wrong_mint": "हे टोकन त्यात नाव असलेल्या टांकसाळीने स्वाक्षरी केलेले नाही.",
  "wallet.svc.wrong_mint_body":
    "किमान एका नाण्याची स्वाक्षरी टांकसाळीच्या कीशी जुळत नाही. काहीही जोडले नाही.",
  "wallet.svc.unit_mismatch": "या टोकनची नाणी त्यात नमूद केलेल्या चलनात नाहीत.",
  "wallet.svc.unit_mismatch_body":
    "त्यावर {label} असे लेबल आहे, पण त्याची काही नाणी {actual} मध्ये जारी केली गेली. पाठवणाऱ्याकडे नवीन टोकन मागा. काहीही जोडले नाही.",
  "wallet.svc.locked_other": "ही नाणी दुसऱ्या कोणाच्या तरी वॉलेटशी लॉक केलेली आहेत.",
  "wallet.svc.locked_other_body":
    "ती ज्या व्यक्तीशी लॉक केली आहेत तीच ती जमा करू शकते. काहीही जोडले नाही.",
  "wallet.svc.coins_refused":
    "टांकसाळीने ही नाणी नाकारली, त्यामुळे ती यापुढे मोजली जात नाहीत. तुम्हाला ते परत पाठवायचे असल्यास टोकन येथे ठेवलेले आहे.",
  "wallet.svc.coins_unredeemable":
    "ही नाणी या टांकसाळीत रिडीम करता येत नाहीत, त्यामुळे ती यापुढे मोजली जात नाहीत. तुम्हाला ते परत पाठवायचे असल्यास टोकन येथे ठेवलेले आहे.",
  "wallet.svc.reclaim_refused":
    "टांकसाळीने या पाठवणीतील नाणी परत घेतली नाहीत, त्यामुळे ती यापुढे मोजली जात नाहीत. त्यांचे टोकन कॉपी करण्यासाठी येथे ठेवलेले आहे.",
  "wallet.svc.locked_ours_offline": "हे पेमेंट तुमच्या वॉलेटशी लॉक केलेले आहे.",
  "wallet.svc.locked_ours_offline_body":
    "तुम्ही ऑनलाइन आल्यावर ते जमा करा. तोपर्यंत ते इतर कोणीही घेऊ शकत नाही.",
  "wallet.svc.offline_cap":
    "ऑफलाइन, पुष्टी न झालेले ecash प्रत्येक टांकसाळीसाठी {limit} पर्यंत मर्यादित आहे.",
  "wallet.svc.offline_unchecked": "हे ecash ऑफलाइन तपासता येत नाही.",
  "wallet.svc.claim_online_body":
    "तुम्ही ऑनलाइन आल्यावर, टांकसाळ पुष्टी करू शकेल तेव्हा, हे जमा करा.",
  "wallet.svc.already_spent": "हे ecash आधीच खर्च झाले आहे.",
  "wallet.svc.already_spent_body":
    "हे टोकन पाठवणाऱ्याने ते आधी रिडीम केले, किंवा तेच टोकन दुसऱ्या कोणाला पाठवले.",
  "wallet.svc.amount_positive": "शून्यापेक्षा जास्त रक्कम टाका.",
  "wallet.svc.coins_raced": "ती नाणी नुकतीच दुसऱ्या पेमेंटसाठी वापरली गेली.",
  "wallet.svc.coins_raced_body":
    "काहीही वजा केलेले नाही. पुन्हा प्रयत्न करा, वॉलेट नाण्यांचा वेगळा संच निवडेल.",
  "wallet.svc.no_ecash": "अजून ecash नाही.",
  "wallet.svc.no_ecash_body":
    "टांकसाळ जोडा आणि Lightning द्वारे टॉप अप करा, किंवा कोणाकडून तरी टोकन प्राप्त करा.",
  "wallet.svc.split_across_mints": "तुमची शिल्लक अनेक टांकसाळींमध्ये विभागलेली आहे.",
  "wallet.svc.mint_says_spent": "टांकसाळीने हे ecash आधीच खर्च झाल्याचे कळवले.",
  "wallet.svc.issue_against_invoice":
    "Lightning इन्व्हॉइसच्या बदल्यात ecash जारी करणे",
  "wallet.svc.pay_invoice": "Lightning इन्व्हॉइसचे पेमेंट करणे",
  "wallet.svc.unknown_deposit": "अज्ञात टॉप-अप.",
  "wallet.svc.invoice_expired_before": "पेमेंट होण्यापूर्वीच इन्व्हॉइस कालबाह्य झाले.",
  "wallet.svc.invoice_expired": "ते इन्व्हॉइस कालबाह्य झाले.",
  "wallet.svc.invoice_unpaid": "इन्व्हॉइसचे अजून पेमेंट झालेले नाही.",
  "wallet.svc.payment_unknown_after":
    "{reason} पेमेंटची स्थिती अज्ञात; पुढच्या रिफ्रेशला पुन्हा तपासली जाईल.",
  "wallet.svc.melt_change_pending": "तुमच्या इन्व्हॉइसचे पेमेंट झाले.",
  "wallet.svc.melt_change_pending_body":
    "टांकसाळीने न वापरलेले राउटिंग शुल्क अजून परत केलेले नाही. ते पुढच्या रिफ्रेशला आपोआप जमा केले जाते, आणि तोपर्यंत काहीही गमावले जात नाही.",
  "wallet.svc.mint_did_not_pay":
    "टांकसाळीने या इन्व्हॉइसचे पेमेंट केले नाही. तुमची शिल्लक बदललेली नाही.",
  "wallet.svc.not_an_invoice": "ते Lightning इन्व्हॉइस नाही.",
  "wallet.svc.not_an_invoice_body": "lnbc ने सुरू होणारे bolt11 इन्व्हॉइस पेस्ट करा.",
  "wallet.svc.insufficient_for_invoice": "या इन्व्हॉइससाठी पुरेशी शिल्लक नाही.",
  "wallet.svc.coins_raced_invoice_body":
    "काहीही वजा केलेले नाही आणि इन्व्हॉइसचे पेमेंट झालेले नाही. पुन्हा प्रयत्न करा.",
  "wallet.svc.same_mint": "वेगळी गंतव्य टांकसाळ निवडा.",
  "wallet.svc.same_mint_body":
    "स्रोत आणि गंतव्य एकच टांकसाळ आहे, त्यामुळे हलवण्यासारखे काहीही नाही.",
  "wallet.svc.quote_failed_retried":
    "दर मिळवता आला नाही, एकत्रीकरणाचा पुन्हा प्रयत्न केला",
  "wallet.svc.amount_unfit_retried":
    "रक्कम बसली नाही, एकत्रीकरणाचा पुन्हा प्रयत्न केला",
  "wallet.svc.cannot_size": "या हस्तांतरणाची रक्कम ठरवता आली नाही.",
  "wallet.svc.insufficient_at_mint": "{mint} येथे पुरेशी शिल्लक नाही.",
  "wallet.svc.inexact_title":
    "तुमच्या नाण्यांमधून ऑफलाइन नेमके {amount} {unit} बनू शकत नाहीत.",
  "wallet.svc.inexact_detail":
    "तुम्ही पाठवू शकता ते सर्वात लहान टोकन {spend} {unit} चे आहे. ऑफलाइन उरलेली रक्कम परत मिळत नाही, त्यामुळे जादा {extra} {unit} प्राप्तकर्त्याला जातात.",
  "wallet.svc.spend_changed":
    "या पाठवणीसाठी आता {spend} {unit} लागतील, तुम्ही मान्य केलेल्यापेक्षा जास्त.",
  "wallet.svc.spend_changed_body":
    "तुम्ही ठरवत असताना तुमची नाणी बदलली. काहीही पाठवले नाही. नवीन रक्कम पाहण्यासाठी पुन्हा प्रयत्न करा.",
  "wallet.svc.no_single_mint":
    "कोणत्याही एका टांकसाळीकडे {amount} {unit} नाहीत. वेगवेगळ्या टांकसाळींचे ecash एका टोकनमध्ये एकत्र करता येत नाही: आधी एका टांकसाळीत एकत्र करा, किंवा वेगवेगळ्या रकमांमध्ये पाठवा.",
  "wallet.svc.have_tried_send":
    "तुमच्याकडे {total} {unit} आहेत, आणि तुम्ही {amount} पाठवण्याचा प्रयत्न केला.",
  "wallet.svc.invoice_needs":
    "या इन्व्हॉइससाठी राउटिंग राखीव रकमेसह {total} {unit} लागतात, आणि तुमच्याकडे {balance} आहेत.",
  "wallet.svc.nothing_to_move": "{mint} कडे हलवण्यासाठी {unit} नाहीत.",
  "wallet.svc.consolidate_memo": "{mint} मधून एकत्रीकरण",
  "wallet.svc.cannot_size_detail":
    "Lightning राउटिंग शुल्कानंतर, {from} मधून {to} मध्ये उपयोगी रक्कम हलवता येत नाही. त्याऐवजी ठरावीक लहान रक्कम हलवून पहा.",
  "wallet.svc.mint_cannot": "{mint} द्वारे {action} शक्य नाही.",
  "wallet.svc.no_nut": "टांकसाळ NUT-{nut} जाहीर करत नाही.",
  "wallet.svc.unknown_mint": "त्या पेमेंटमध्ये तुम्ही वापरत नसलेल्या टांकसाळीचे नाव आहे.",
  "wallet.svc.unknown_mint_body":
    "तुमचा तिच्यावर विश्वास असेल तर आधी स्वतः ती टांकसाळ जोडा; तुम्ही न निवडलेल्या टांकसाळीतून काहीही रिडीम केले जात नाही.",
  "wallet.svc.locked_undelivered":
    "त्यांच्या कीशी लॉक केले पण अजून पोहोचवलेले नाही. पूर्ण करण्यासाठी या व्यवहारातून टोकन शेअर करा.",
  "wallet.svc.swap_lost":
    "टांकसाळीने ही अदलाबदल कधीच पूर्ण केली नाही, त्यामुळे तिच्या बदल्यात काहीही जारी झाले नाही.",
  "wallet.svc.mint_lost":
    "टांकसाळीने हा टॉप-अप जारी केला, पण त्याची नाणी पुन्हा तयार करता आली नाहीत. तुमच्या रिकव्हरी फ्रेजमधून रिस्टोअर केल्यास ती परत मिळतात.",
  "wallet.svc.swap_unreadable":
    "ही अदलाबदल अशा स्वरूपात जतन केली गेली जी ही आवृत्ती पुन्हा चालवू शकत नाही.",
  "wallet.svc.lock_in_doubt": "हे पेमेंट झाले असेल किंवा नसेलही.",
  "wallet.svc.lock_in_doubt_body":
    "इतर काहीही पाठवले नाही. टांकसाळ निकालाची पुष्टी करेपर्यंत नाणी रोखून ठेवली आहेत. पेमेंट झाले असल्यास, लॉक केलेले टोकन तुम्ही द्यावे यासाठी “व्यवहार” मध्ये दिसते. नसल्यास, नाणी परत येतात.",
  "wallet.svc.send_spent_by_swap":
    "हे टोकन जमा होण्यापूर्वीच ही नाणी बदलून तुमच्या वॉलेटमध्ये परत घेतली गेली, त्यामुळे ते यापुढे जमा करता येत नाही. ती रक्कम तुमच्या शिलकीत आहे.",
  "wallet.svc.payment_in_doubt_body":
    "टांकसाळ निकालाची पुष्टी करेपर्यंत नाणी रोखून ठेवली आहेत, जे पुढच्या रिफ्रेशला पुन्हा तपासले जाते. तोपर्यंत या इन्व्हॉइसचे पुन्हा पेमेंट करू नका.",
  "wallet.svc.mint_removed":
    "तुम्ही ही टांकसाळ काढली, त्यामुळे याचा यापुढे मागोवा घेतला जात नाही.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR द्वारे पडताळलेले",
  "contacts.qr.keys_unverified": "त्यांच्या की मिळाल्या, पडताळणी नाही",
  "contacts.qr.not_verified": "अजून पडताळणी नाही",
  "contacts.qr.message": "संदेश",
  "contacts.qr.add": "संपर्क जोडा",
  "contacts.qr.scan_title": "QR कोड स्कॅन करा",
  "contacts.qr.aim": "तुमचा कॅमेरा त्यांच्या QR कोडकडे धरा",
  "contacts.qr.add_desc": "मेशवर जवळपास नसलेल्या व्यक्तीपर्यंत पोहोचा.",
  "contacts.qr.peer_id_hint":
    "पीअर ID 16 अक्षरांचा असतो. संपर्क कोड airhop: ने सुरू होतो.",
  "contacts.qr.or_scan": "किंवा त्यांचा QR स्कॅन करा",
  "contacts.qr.trust_note":
    "फक्त तुम्ही तुमच्या कॅमेऱ्याने स्कॅन केलेला QR त्यांच्या कीची पडताळणी करतो. पेस्ट केलेल्या कोडमध्ये त्यांच्या की असतात, पण तो त्यांच्याकडूनच आला याचा पुरावा नसतो.",
  "contacts.qr.peer_id": "पीअर ID किंवा संपर्क कोड",
  "contacts.qr.peer_id_placeholder": "ID किंवा संपर्क कोड पेस्ट करा",
  "contacts.qr.scan_camera_a11y": "कॅमेऱ्याने QR कोड स्कॅन करा",
  "contacts.qr.scan_camera_desc": "तुमचा कॅमेरा वापरा",
  "contacts.qr.upload_a11y": "गॅलरीमधून QR इमेज अपलोड करा",
  "contacts.qr.upload": "गॅलरीमधून अपलोड करा",
  "contacts.qr.upload_desc": "जतन केलेली QR इमेज निवडा",
  "contacts.qr.scan_a11y": "QR कोड स्कॅन करून संपर्क जोडा",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16-अक्षरी पीअर ID, airhop://peer/… लिंक किंवा संपर्क कोड पेस्ट करा.",
  "contacts.scan.camera_label": "कॅमेरा ॲक्सेस",
  "contacts.scan.camera_purpose": "संपर्काचा QR कोड स्कॅन करणे",
  "contacts.scan.camera_needed":
    "स्कॅन करण्यासाठी कॅमेरा ॲक्सेस आवश्यक आहे. तुम्ही तरीही पीअर ID द्वारे जोडू शकता.",
  "contacts.scan.camera_failed":
    "कॅमेरा सुरू करता आला नाही. इतर कॅमेरा ॲप्स बंद करा आणि पुन्हा प्रयत्न करा.",
  "contacts.scan.photo_label": "फोटो ॲक्सेस",
  "contacts.scan.photo_purpose": "तुम्ही जतन केलेला QR कोड स्कॅन करणे",
  "contacts.scan.photo_needed":
    "इमेज निवडण्यासाठी फोटो ॲक्सेस आवश्यक आहे. तुम्ही तरीही पीअर ID द्वारे जोडू शकता.",
  "contacts.scan.no_qr": "त्या इमेजमध्ये कोणताही Airhop QR कोड सापडला नाही.",
  "contacts.scan.unreadable": "त्या इमेजमधून QR कोड वाचता आला नाही.",
  "contacts.scan.bitchat_expired":
    "तो bitchat कोड कालबाह्य झाला आहे. त्यांना त्यांचा QR पुन्हा उघडायला सांगा.",
  "contacts.scan.tampered":
    "हा QR कोड अवैध आहे: त्यातील की जुळत नाहीत. त्यात फेरफार केलेला असू शकतो.",
  "contacts.scan.key_conflict":
    "तुमच्याकडे त्यांची वेगळी की आधीच आहे, त्यामुळे काहीही बदलले नाही. ती बदलण्यासाठी प्रत्यक्ष भेटून त्यांचा कोड स्कॅन करा.",
  "contacts.scan.already_added": "आधीच तुमच्या संपर्कांमध्ये आहे",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "कॅमेरा ॲक्सेसची प्रतीक्षा करत आहे…",
  "contacts.verify.camera_off": "कॅमेरा बंद आहे",
  "contacts.verify.open_settings": "सेटिंग्ज उघडा",
  "contacts.verify.verified": "पडताळलेले",
  "contacts.verify.different": "वेगळा संपर्क",
  "contacts.verify.scan_again": "पुन्हा स्कॅन करा",
  "contacts.verify.failed": "पडताळणी करता आली नाही",
  "contacts.verify.done": "पूर्ण झाले",
  "contacts.verify.title": "{name} यांची पडताळणी करा",
  "contacts.verify.aim": "तुमचा कॅमेरा त्यांच्या QR कोडकडे धरा",
  "contacts.verify.camera_off_body":
    "QR द्वारे पडताळणी करण्यासाठी सेटिंग्जमध्ये कॅमेरा ॲक्सेस सुरू करा.",
  "contacts.verify.match_body":
    "{name} यांची की जुळते. तुम्ही या संपर्कावर विश्वास ठेवू शकता.",
  "contacts.verify.different_body":
    "हा QR दुसऱ्या कोणाचा तरी आहे. {name} यांना त्यांचा स्वतःचा कोड दाखवायला सांगा.",
  "contacts.verify.tampered_body":
    "या QR मध्ये फेरफार केलेला दिसतो: त्यातील की जुळत नाहीत.",
  "contacts.verify.choose_title": "तुम्हाला कसे तपासायचे आहे?",
  "contacts.verify.choose_body":
    "दोन्ही पद्धती खात्री करतात की या फोनवरील की खरोखर {name} यांच्याच आहेत.",
  "contacts.verify.method_scan": "त्यांचा कोड स्कॅन करा",
  "contacts.verify.method_scan_sub": "ते तुमच्यासोबत येथे आहेत",
  "contacts.verify.method_compare": "कोड जुळवून पहा",
  "contacts.verify.method_compare_sub": "कॉलवर एकमेकांना वाचून दाखवा",
  "contacts.verify.no_keys":
    "या संपर्काच्या की अजून नाहीत. त्यांना संदेश पाठवा, किंवा भेटल्यावर त्यांचा कोड स्कॅन करा.",
  "contacts.verify.compare_title": "हे एकमेकांना वाचून दाखवा",
  "contacts.verify.compare_body":
    "तुमचा कोड {name} यांना वाचून दाखवा, म्हणजे ते तो त्यांच्या फोनवर तपासतील. मग ते वाचून दाखवत असलेला कोड येथील त्यांच्या कोडशी जुळवून पहा. तुमच्यापैकी प्रत्येकजण आपापल्या फोनवर दुसऱ्याला पडताळलेले म्हणून खूण करतो. bitchat असे शब्द दाखवत नाही, म्हणून त्याऐवजी त्यांचा कोड स्कॅन करा.",
  "contacts.verify.your_code": "तुमचा कोड",
  "contacts.verify.their_code": "त्यांचा कोड",
  "contacts.verify.codes_match": "त्यांचा कोड जुळतो",
  "contacts.verify.codes_differ": "त्यांचा कोड जुळत नाही",
  "contacts.verify.codes_differ_body":
    "या फोनवरील की कदाचित {name} यांच्या नसतील. या चॅटवर विश्वास ठेवण्यापूर्वी प्रत्यक्ष भेटून त्यांचा कोड स्कॅन करा.",
  "contacts.verify.compared_body":
    "{name} यांनी वाचून दाखवलेला कोड जुळतो, त्यामुळे ते या फोनवर पडताळलेले आहेत. ते त्यांच्या फोनवर तुम्हाला पडताळलेले म्हणून खूण करतात.",

  // ---- Settings: shared chrome ----
  "settings.back": "मागे जा",
  "settings.opens_externally": "{label}, ॲपच्या बाहेर उघडते",
  "settings.share_peer_id": "तुमचा पीअर ID शेअर करा",
  "settings.share_id_short": "ID शेअर करा",
  "settings.share_app": "Airhop ॲप शेअर करा",
  "settings.share_app_short": "ॲप शेअर करा",
  "settings.share_app_dialog": "Airhop मिळवा",
  "settings.share_app_unsupported": "हे इंस्टॉल शेअर करता येत नाही",
  "settings.share_app_unsupported_body":
    "Airhop ची ही प्रत अनेक भागांमध्ये इंस्टॉल केलेली आहे आणि एक फाइल म्हणून शेअर करता येत नाही. त्याऐवजी GitHub Releases वरून एका फाइलची आवृत्ती डाउनलोड करा.",
  "settings.peer_id_sheet.title": "तुमचा पीअर ID",
  "settings.peer_id_sheet.copy": "पीअर ID कॉपी करा",
  "settings.peer_id_sheet.note":
    "हे तुम्ही दोघेही ब्लूटूथ रेंजमध्ये असतानाच काम करते. कोणालाही कुठूनही तुम्हाला संदेश पाठवता यावा यासाठी त्याऐवजी तुमचा QR कोड शेअर करा.",

  // ---- Settings: search ----
  "settings.search.placeholder": "सेटिंग्ज शोधा…",
  "settings.search.a11y": "सेटिंग्ज शोधा",
  "settings.search.close": "शोध बंद करा",
  "settings.search.clear": "शोध साफ करा",
  "settings.search.hint": "सेटिंग नावाने शोधा, ती कुठेही असली तरी.",
  "settings.search.no_results": "“{query}” शी जुळणारी कोणतीही सेटिंग नाही",

  // ---- Settings: hub rows ----
  "settings.section.general": "सामान्य",
  "settings.section.general_desc":
    "पर्यायी वैशिष्ट्ये, पाठवणे पूर्ववत करा, मीडिया, रीसेट",
  "settings.section.privacy": "गोपनीयता आणि सुरक्षा",
  "settings.section.privacy_desc": "ॲप लॉक, सूचना, ब्लॉक केलेले लोक",
  "settings.section.network": "नेटवर्क आणि रिले",
  "settings.section.network_desc": "इंटरनेट पर्याय, Nostr रिले, bitchat सुसंगतता",
  "settings.section.storage": "स्टोरेज आणि डेटा",
  "settings.section.storage_desc": "वापर आणि कॅशे",
  "settings.section.permissions": "परवानग्या",
  "settings.section.permissions_desc": "ब्लूटूथ, स्थान, सूचना, कॅमेरा, मायक्रोफोन",
  "settings.section.diagnostics": "तांत्रिक माहिती",
  "settings.section.diagnostics_desc": "कनेक्शनची स्थिती आणि जवळपासची डिव्हाइस",
  "settings.section.appearance": "स्वरूप",
  "settings.section.appearance_desc": "थीम आणि भाषा",
  "settings.section.help": "मदत आणि अभिप्राय",
  "settings.section.help_desc": "आमच्याशी संपर्क साधा, बग नोंदवा किंवा FAQ वाचा",
  "settings.section.support": "पाठिंबा",
  "settings.section.support_desc": "विकास सुरू ठेवण्यास मदत करा",
  "settings.section.about": "माहिती",
  "settings.section.about_desc": "आवृत्ती, बदलांची नोंद आणि सोर्स",

  // ---- Settings: group headings ----
  "settings.group.messages": "संदेश",
  "settings.group.media": "मीडिया",
  "settings.group.reset": "रीसेट",
  "settings.group.always_on": "नेहमी सुरू",
  "settings.group.lock": "ॲप लॉक",
  "settings.group.notifications": "सूचना",
  "settings.group.blocked": "ब्लॉक केलेले",
  "settings.group.internet": "इंटरनेट",
  "settings.group.local": "स्थानिक",
  "settings.group.transports": "माध्यमे",
  "settings.group.nearby": "जवळपास",
  "settings.group.sync": "सिंक",
  "settings.group.theme": "थीम",
  "settings.group.language": "भाषा",

  // ---- Settings: general ----
  "settings.general.undo": "पाठवणे पूर्ववत करा",
  "settings.general.undo_a11y": "पाठवणे पूर्ववत करा: {value}",
  "settings.general.quality_a11y": "अपलोडची गुणवत्ता {value} वर सेट करा",
  "settings.general.undo_desc":
    "पाठवलेला संदेश थोडा वेळ थांबवून ठेवा, म्हणजे तो जाण्यापूर्वी तुम्ही परत घेऊ शकता",
  "settings.general.undo_off_desc": "लगेच पाठवा, पूर्ववत करता येणार नाही",
  "settings.general.undo_2": "2 सेकंद",
  "settings.general.undo_2_desc": "परत घेण्याची छोटी संधी",
  "settings.general.undo_10": "10 सेकंद",
  "settings.general.undo_10_desc": "सर्वात जास्त वेळ",
  "settings.general.quality": "अपलोडची गुणवत्ता",
  "settings.general.quality_desc":
    "तुमच्या कॅमेऱ्यातून किंवा गॅलरीतून पाठवलेल्या फोटोंना लागू होते. कोणताही पर्याय असला तरी प्रत्येक फोटो मेशसाठी योग्य आकारात बसवला जातो.",
  "settings.general.quality_low": "कमी",
  "settings.general.quality_low_desc":
    "सर्वात लहान फोटो, सर्वात लवकर पाठवले जातात",
  "settings.general.quality_medium": "मध्यम",
  "settings.general.quality_medium_desc": "तपशील आणि वेग यांचा समतोल",
  "settings.general.quality_high": "जास्त",
  "settings.general.quality_high_desc": "सर्वाधिक तपशील राखते",
  "settings.general.show_media": "मीडिया आपोआप दाखवा",
  "settings.general.show_media_desc":
    "फोटो आणि व्हिडिओ चॅटमध्ये दिसतात, किंवा टॅप केल्यावरच दिसतात",
  "settings.general.spam_filter": "स्पॅम फिल्टर",
  "settings.general.spam_filter_desc":
    "खूप वेगाने पोस्ट करणाऱ्या, तेच तेच लिहिणाऱ्या किंवा लिंकचा भडिमार करणाऱ्या लोकांचे सार्वजनिक संदेश लपवते. खाजगी संदेश कधीही फिल्टर केले जात नाहीत.",
  "settings.general.reset": "सेटिंग्ज रीसेट करा",
  "settings.general.media_retention": "मीडिया किती काळ ठेवायचा",
  "settings.general.media_retention_desc":
    "निवडलेल्या वेळेनंतर फोटो, व्हिडिओ, व्हॉइस नोट आणि फाइल हटवल्या जातात",
  "settings.general.media_retention_sheet":
    "या डिव्हाइसवर मीडिया किती काळ राहील ते निवडा. हटवलेला मीडिया परत मिळवता येत नाही.",
  "settings.general.retention_7_desc":
    "सर्वात कमी मागे राहते. फोनच धोका असेल तर सर्वोत्तम.",
  "settings.general.retention_14_desc":
    "सिग्नलपासून एक-दोन आठवडे दूर असल्यास मधला पर्याय.",
  "settings.general.retention_30_desc":
    "संभाषणे सर्वात जास्त काळ वाचता येतात, आणि डिस्कवर सर्वाधिक राहते.",
  "settings.general.message_retention": "नाहीसे होणारे संदेश",
  "settings.general.message_retention_default": "नवीन चॅटसाठी डीफॉल्ट टायमर",
  "settings.general.message_retention_default_desc":
    "नवीन थेट संदेशांसाठी, आणि या फोनवरील रूम, चॅनेल आणि गटांसाठी",
  "settings.general.message_retention_default_sheet":
    "नवीन थेट संदेश या टायमरने सुरू होतात, आणि दोघांपैकी कोणीही तो चॅटमध्ये बदलू शकतो. रूम, चॅनेल आणि गट तो फक्त या फोनवर पाळतात, प्रत्येक संदेश आल्यापासून मोजून. स्क्रीनशॉट रोखता येत नाहीत, आणि थेट संदेशात तुम्हाला पाठवलेली पेमेंट तुम्ही जमा करेपर्यंत राहतात.",
  "settings.general.message_retention_off_desc":
    "तुम्ही चॅट साफ करेपर्यंत किंवा सोडेपर्यंत संदेश राहतात",
  "settings.general.message_retention_1_desc":
    "सर्वात कमी मागे राहते, फोनच धोका असेल तर",
  "settings.general.message_retention_7_desc": "वाचण्यासाठी एक आठवडा, नंतर नाहीसे",
  "settings.general.message_retention_30_desc":
    "संभाषणे सर्वात जास्त काळ वाचता येतात",
  "settings.general.message_retention_confirm_title": "जुने संदेश हटवायचे?",
  "settings.general.message_retention_confirm_1":
    "रूम, चॅनेल, गट आणि स्थान चॅनेलमधून सुरू झालेल्या चॅटमधील 1 दिवसापेक्षा जुने संदेश त्यांच्या मीडियासह आत्ता या फोनवरून हटवले जातील. इतर थेट संदेश आपापले टायमर पाळतात. हे पूर्ववत करता येत नाही.",
  "settings.general.message_retention_confirm_7":
    "रूम, चॅनेल, गट आणि स्थान चॅनेलमधून सुरू झालेल्या चॅटमधील 7 दिवसांपेक्षा जुने संदेश त्यांच्या मीडियासह आत्ता या फोनवरून हटवले जातील. इतर थेट संदेश आपापले टायमर पाळतात. हे पूर्ववत करता येत नाही.",
  "settings.general.message_retention_confirm_30":
    "रूम, चॅनेल, गट आणि स्थान चॅनेलमधून सुरू झालेल्या चॅटमधील 30 दिवसांपेक्षा जुने संदेश त्यांच्या मीडियासह आत्ता या फोनवरून हटवले जातील. इतर थेट संदेश आपापले टायमर पाळतात. हे पूर्ववत करता येत नाही.",
  "settings.general.reset_desc":
    "प्राधान्ये डीफॉल्टवर परत आणते, तुमची ओळख, संदेश, संपर्क आणि वॉलेट यांना धक्का लावत नाही",
  "settings.general.reset_title": "सेटिंग्ज रीसेट करायच्या?",
  "settings.general.reset_body":
    "स्वरूप, भाषा, सूचना, पाठवणे पूर्ववत करा आणि कनेक्टिव्हिटी (गेटवे, ब्रिज, रिले) यांसह प्राधान्ये डीफॉल्टवर परत जातात. ॲप लॉक, संदेश आणि मीडिया किती काळ ठेवायचे, इंटरनेट स्विच, Tor आणि त्याचे ब्रिज, आणि तुमची स्थिती जशी सेट केली आहे तशीच राहते. तुमची ओळख, संदेश, संपर्क आणि वॉलेट यांना धक्का लागत नाही.",
  "settings.general.reset_confirm": "रीसेट करा",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "फॉरवर्ड सिक्रसी",
  "settings.security.forward_secrecy_desc":
    "थेट संदेशांसाठी Double Ratchet नेहमी सुरू असते",
  "settings.security.signed_packets": "स्वाक्षरी केलेली पॅकेट",
  "settings.security.signed_packets_desc": "प्रत्येक पॅकेटवर Ed25519 स्वाक्षरी असते",
  "settings.security.hide_previews": "सूचनांचे प्रीव्ह्यू लपवा",
  "settings.security.hide_previews_desc":
    "पाठवणारा आणि संदेश तुमच्या लॉक स्क्रीनवर दिसू देत नाही, जी अनलॉक न करताही ते दाखवते",
  "settings.security.ring_alerts": "घंटी सूचना",
  "settings.security.ring_alerts_desc":
    "घंटीसाठी मुख्य स्विच. बंद असल्यास, तुम्ही वैयक्तिक संपर्कांना काहीही परवानगी दिली असली तरी प्रत्येक घंटी एकाच वेळी नाकारली जाते.",
  "settings.security.background_notice": "बॅकग्राउंड सूचना",
  "settings.security.background_notice_desc":
    "ती शांत करा किंवा लपवा. संदेशांच्या सूचना सुरू राहतात.",
  "settings.security.no_blocked": "कोणीही ब्लॉक केलेले नाही",
  "settings.security.no_blocked_desc":
    "ब्लॉक केलेले लोक तुम्हाला संदेश पाठवू शकत नाहीत किंवा “मेश” टॅबवर दिसू शकत नाहीत",
  "settings.security.unblock_title": "या व्यक्तीला अनब्लॉक करा",
  "settings.security.unblock": "अनब्लॉक करा",
  "settings.security.unblock_peer": "{name} यांना अनब्लॉक करा",
  "settings.security.unblock_body":
    "{name} तुम्हाला पुन्हा संदेश पाठवू शकतील आणि जवळपास असताना पुन्हा “मेश” टॅबवर दिसतील.",
  "settings.security.app_lock": "Airhop लॉक करा",
  "settings.security.app_lock_desc":
    "Airhop उघडण्यासाठी तुमच्या फोनचे स्क्रीन लॉक (Face ID, फिंगरप्रिंट किंवा पासकोड) विचारा. स्क्रीन लॉक कधी काढले गेले, तर तुम्हाला बाहेर अडकवण्याऐवजी हे आपोआप बंद होते.",
  "settings.security.app_lock_auth_prompt":
    "ॲप लॉक सुरू करण्यासाठी हे तुम्हीच आहात याची खात्री करा",
  "settings.security.app_lock_after": "आपोआप लॉक करा",
  "settings.security.app_lock_after_desc":
    "पुन्हा विचारण्यापूर्वी Airhop किती वेळ बॅकग्राउंडमध्ये राहू शकते.",
  "settings.security.lock_immediately": "लगेच",
  "settings.security.lock_after_1m": "1 मिनिटानंतर",
  "settings.security.lock_after_5m": "5 मिनिटांनंतर",
  "settings.security.lock_after_30m": "30 मिनिटांनंतर",
  "settings.security.app_lock_no_screen_lock": "आधी स्क्रीन लॉक सेट करा",
  "settings.security.app_lock_no_screen_lock_body":
    "ॲप लॉक तुमच्या फोनच्या स्वतःच्या स्क्रीन लॉकने Airhop उघडते, आणि या फोनवर ते नाही. फोनच्या सेटिंग्जमध्ये पासकोड, PIN किंवा पॅटर्न जोडा, मग हे सुरू करा.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "इंटरनेट पर्याय",
  "settings.network.internet_desc":
    "मेशमधील लोक रेंजबाहेर असताना Nostr रिलेद्वारे सुरू ठेवा",
  "settings.network.internet_off_title": "इंटरनेट बंद करायचे?",
  "settings.network.internet_off_body":
    "Airhop फक्त ब्लूटूथवर चालेल. ते कोणत्याही Nostr रिलेशी संपर्क थांबवते, आणि इंटरनेट पुन्हा सुरू होईपर्यंत Tor, इंटरनेट गेटवे आणि मेश ब्रिज थांबतात. जवळपासचे ब्लूटूथ चॅट काम करत राहते.",
  "settings.network.turn_off": "बंद करा",
  "settings.network.discovery": "जिओ-रिले शोध",
  "settings.network.discovery_desc":
    "300+ विखुरलेल्या रिलेमधून स्थान क्षेत्रासाठी सर्वात जवळचे रिले आपोआप निवडा",
  "settings.network.discovery_needs_relay": "आधी सानुकूल रिले जोडा",
  "settings.network.discovery_needs_relay_body":
    "आपोआप शोधच Airhop ला सर्वात जवळच्या रिलेकडे निर्देशित करतो. तुम्ही खाली स्वतःचे रिले पिन केल्यावरच तो बंद करण्यात अर्थ आहे, म्हणून आधी किमान एक जोडा.",
  "settings.network.custom_only_title": "फक्त तुमचे सानुकूल रिले वापरायचे?",
  "settings.network.custom_only_body":
    "स्थान चॅनेल आणि मेश ब्रिज सर्वात जवळचे रिले आपोआप निवडणे थांबवतील आणि फक्त तुम्ही जोडलेले रिले वापरतील. यामुळे पोहोच कमी होऊ शकते, आणि सर्वात जवळच्या रिलेवर एकत्र येणारे bitchat वापरकर्ते तुम्हाला भेटणे थांबू शकते.",
  "settings.network.custom": "सानुकूल रिले",
  "settings.network.custom_desc": "स्थान चॅनेल आणि मेश ब्रिजसाठी तुमचे स्वतःचे रिले जोडा",
  "settings.network.dm_relays": "संदेश रिले",
  "settings.network.dm_relays_desc":
    "थेट संदेश आणि खाजगी चॅनेल नेहमी हेच वापरतात. सानुकूल रिले त्यांना बदलत नाहीत.",
  "settings.network.discovery_back_on": "जिओ-रिले शोध पुन्हा सुरू",
  "settings.network.discovery_back_on_body":
    "तो तुमचा शेवटचा सानुकूल रिले होता. स्थान चॅनेलना प्रकाशित करण्यासाठी कुठेतरी जागा हवी, म्हणून Airhop पुन्हा सर्वात जवळचे रिले आपोआप निवडत आहे.",
  "settings.network.add_relay": "रिले जोडा",
  "settings.network.remove_relay": "{url} काढा",
  "settings.network.add_short": "जोडा",
  "settings.network.relay_duplicate": "तो रिले आधीच तुमच्या यादीत आहे.",
  "settings.network.relay_invalid":
    "वैध रिले होस्ट टाका, उदा. relay.example.com. रिले डीफॉल्ट पोर्ट वापरत नसेल तरच पोर्ट लागतो. IP पत्ते आणि स्थानिक नावे वापरता येत नाहीत.",
  "settings.network.lan": "स्थानिक नेटवर्क",
  "settings.network.lan_desc":
    "एकाच वाय-फायवरील लोकांपर्यंत पोहोचा, iPhone आणि Android मध्येही. नेटवर्कवरील इतर डिव्हाइसना तुम्ही Airhop चालवत आहात हे दिसू शकते.",
  "settings.network.lan_searching": "या नेटवर्कवर कोणतेही Airhop डिव्हाइस नाही",
  "settings.network.lan_active": "या नेटवर्कवर कनेक्ट झाले",
  "settings.network.lan_unavailable": "वाय-फाय नेटवर्कवर नाही",
  "settings.network.lan_permission": "Airhop साठी स्थानिक नेटवर्क ॲक्सेस बंद आहे",
  "settings.network.lan_unsupported": "या डिव्हाइसवर उपलब्ध नाही",
  "settings.network.lan_foreground":
    "Airhop बॅकग्राउंडमध्ये असताना थांबते. ब्लूटूथ चालू राहते.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "एकाच प्लॅटफॉर्मवरील दोन फोनमध्ये फोटो आणि फाइल जलद हस्तांतरण. कसेही असले तरी ब्लूटूथ सर्व काही पोहोचवते.",
  "settings.network.wifi_unstable":
    "थांबवले. यामुळे या फोनवरील वाय-फायमध्ये सतत व्यत्यय येत होता. पुन्हा प्रयत्न करण्यासाठी हे बंद करून पुन्हा सुरू करा.",
  "settings.network.wifi_pair": "पेअरिंग",
  "settings.network.wifi_paired": "पेअर केलेली डिव्हाइस",
  "settings.network.wifi_pair_find": "डिव्हाइस शोधा",
  "settings.network.wifi_pair_find_desc":
    "स्वतःला दाखवत असलेला जवळपासचा iPhone शोधा. दोन्ही फोनवर iOS 26 किंवा त्यापुढील आवृत्ती हवी.",
  "settings.network.wifi_pair_show": "हा iPhone दाखवा",
  "settings.network.wifi_pair_show_desc":
    "जवळपासच्या iPhone ला हा शोधू द्या. एकाच वेळी तुमच्यापैकी एक शोधतो, दुसरा दाखवतो.",
  "settings.network.wifi_pair_find_action": "जवळपासचा iPhone निवडा",
  "settings.network.wifi_pair_show_action": "हा iPhone शोधण्यायोग्य करा",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware सध्या उपलब्ध नाही",
  "settings.network.wifi_pair_forget": "सेटिंग्ज ॲपमध्ये पेअरिंग काढा",
  "settings.network.bitchat": "bitchat सुसंगतता",
  "settings.network.bitchat_desc":
    "bitchat सारखेच BLE मेश, पूर्णपणे परस्पर-सुसंगत. हे नेहमी सुरू असते, आणि बंद करता येत नाही.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "बॅकग्राउंडमध्ये चालवा",
  "settings.conn.background_desc": "Airhop बंद असताना मेश चालू ठेवा",
  "settings.conn.background_on_title": "मेश चालू ठेवायचे?",
  "settings.conn.background_on_body":
    "Airhop बंद असतानाही संदेश पुढे पाठवत आणि प्राप्त करत राहते, त्यामुळे तुम्ही दूर असताना संदेश येतात. ते असे करत असताना Android एक सततची सूचना दाखवते.",
  "settings.conn.background_off_title": "Airhop बंद झाल्यावर मेश थांबवायचे?",
  "settings.conn.background_off_body":
    "Airhop उघडे असतानाच संदेश येतील, आणि हा फोन जवळपासच्या लोकांचे संदेश पुढे पाठवणे थांबवतो. सततची सूचना निघून जाते.",
  "settings.conn.autostart": "आपोआप सुरू करा",
  "settings.conn.autostart_desc": "तुमचा फोन रीस्टार्ट झाल्यावर मेश पुन्हा सुरू करा",
  "settings.conn.autostart_on_title": "रीस्टार्टनंतर Airhop सुरू करायचे?",
  "settings.conn.autostart_on_body":
    "पुढच्या वेळी तुमचा फोन रीस्टार्ट झाल्यावर Airhop स्वतः सुरू होते आणि पुन्हा मेशमध्ये सामील होते, ते होईपर्यंत कोणतीही सूचना नसते. काही फोन कंपन्या त्यांच्या स्वतःच्या बॅटरी सेटिंग्जमध्येही तुम्ही परवानगी दिल्याशिवाय हे रोखतात.",
  "settings.conn.autostart_off_title": "रीस्टार्टनंतर सुरू होणे थांबवायचे?",
  "settings.conn.autostart_off_body":
    "तुम्ही स्वतः उघडेपर्यंत, फोन रीस्टार्ट झाल्यावर Airhop बंदच राहते.",
  "settings.conn.live_voice": "लाइव्ह आवाज",
  "settings.conn.live_voice_desc": "वॉकी-टॉकीप्रमाणे जवळपासच्या लोकांशी बोला",
  "settings.conn.live_voice_on_title": "लाइव्ह आवाज सुरू करायचा?",
  "settings.conn.live_voice_on_body":
    "मायक्रोफोन दाबून धरल्यावर तुम्ही बोलत असताना तुमचा आवाज ब्लूटूथ रेंजमधील प्रत्येकाला जातो, आणि त्यांचा आवाज तुमच्या फोनवर वाजतो. तुम्ही सोडल्यावर, तोच ऑडिओ व्हॉइस नोट म्हणूनही पाठवला जातो.",
  "settings.conn.live_voice_off_title": "लाइव्ह आवाज बंद करायचा?",
  "settings.conn.live_voice_off_body":
    "तुम्ही यापुढे लाइव्ह बोलू शकणार नाही, आणि इतरांचा लाइव्ह आवाज वाजणार नाही. तो तरीही व्हॉइस नोट म्हणून येतो.",
  "settings.conn.live_video": "लाइव्ह व्हिडिओ",
  "settings.conn.live_video_desc":
    "तुमचा कॅमेरा जवळपासच्या लोकांना स्ट्रीम करा, आणि त्यांचा पहा",
  "settings.conn.live_video_on_title": "लाइव्ह व्हिडिओ सुरू करायचा?",
  "settings.conn.live_video_on_body":
    "तुम्ही कॅमेऱ्यातून ब्लूटूथ रेंजमधील लोकांसाठी लाइव्ह जाऊ शकता, आणि त्यांचे स्ट्रीम तुमच्या चॅटमध्ये दिसतात आणि या फोनवर रेकॉर्ड होतात.",
  "settings.conn.live_video_off_title": "लाइव्ह व्हिडिओ बंद करायचा?",
  "settings.conn.live_video_off_body":
    "तुम्ही यापुढे लाइव्ह जाऊ शकणार नाही, आणि इतरांचे स्ट्रीम दाखवले किंवा रेकॉर्ड केले जाणार नाहीत. छोटा स्ट्रीम तरीही साधा व्हिडिओ म्हणून येतो.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor राउटिंग",
  "settings.conn.tor_desc": "अधिक गोपनीयतेसाठी Nostr ट्रॅफिक Tor मधून पाठवा",
  "settings.conn.tor_on_title": "Nostr ट्रॅफिक Tor मधून पाठवायचा?",
  "settings.conn.tor_on_body":
    "Nostr रिलेना तुमचा IP पत्ता दिसणे बंद होते. कनेक्ट होण्यास जास्त वेळ लागतो आणि संदेश हळू येतात. ब्लूटूथवर परिणाम होत नाही.",
  "settings.conn.tor_off_title": "Tor राउटिंग बंद करायचे?",
  "settings.conn.tor_off_body":
    "Nostr ट्रॅफिक पुन्हा तुमच्या साध्या कनेक्शनवरून जातो, त्यामुळे रिलेना तुमचा IP पत्ता पुन्हा दिसतो. कसेही असले तरी ब्लूटूथवर परिणाम होत नाही.",
  "settings.conn.tor_unavailable": "या बिल्डमध्ये Tor राउटिंग उपलब्ध नाही.",
  "settings.conn.tor_timeout":
    "Tor अजून कनेक्ट झालेले नाही. ते सुरू राहते आणि प्रयत्न करत राहते. ते राउटिंग करू लागल्यावर, किंवा हे नेटवर्क ते रोखत असल्यास, “मेश” टॅब सांगेल.",
  "settings.conn.tor_failed": "Tor सुरू करता आले नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.",
  "settings.conn.tor_bad_bridges":
    "Tor ला या ब्रिज लाइन वापरता आल्या नाहीत. त्या तपासा, किंवा दुसरे कनेक्शन निवडा.",
  "settings.conn.tor_port_busy":
    "Tor ला हवा असलेला पोर्ट दुसरे ॲप वापरत आहे, बहुतेकदा Tor चालवणारे दुसरे ॲप. ते बंद करा, मग पुन्हा प्रयत्न करा.",
  "settings.tor.status": "Tor ची स्थिती",
  "settings.tor.connection": "कनेक्शन",
  "settings.tor.mode_off": "थेट",
  "settings.tor.mode_off_desc":
    "थेट Tor शी कनेक्ट होते. सर्वात जलद, पण हे नेटवर्क पाहणाऱ्या कोणालाही तुम्ही Tor वापरता हे दिसू शकते.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "तुम्ही Tor वापरता हे लपवते, आणि Tor ब्रिज रोखलेले असतील तिथेही काम करत राहते. कनेक्ट होण्यास सर्वात हळू.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "तुम्ही Tor वापरता हे लपवते. Snowflake पेक्षा जलद, पण हे Tor ब्रिज सार्वजनिक आहेत आणि काही नेटवर्क ते रोखतात.",
  "settings.tor.mode_custom": "सानुकूल Tor ब्रिज",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org वरील obfs4 किंवा WebTunnel ब्रिज लाइन वापरा. इतर अयशस्वी झाल्यास हे वापरून पहा.",
  "settings.tor.custom_placeholder": "प्रत्येक ओळीत एक ब्रिज लाइन पेस्ट करा",
  "settings.tor.custom_apply_hint": "कनेक्ट करण्यासाठी बॉक्सबाहेर टॅप करा.",
  "settings.tor.custom_empty": "आधी किमान एक ब्रिज लाइन जोडा.",
  "settings.tor.recovered":
    "मागच्या वेळी Tor पूर्णपणे सुरू झाले नाही, त्यामुळे इंटरनेट ट्रॅफिक थांबवला आहे. पुन्हा प्रयत्न करा, किंवा Tor शिवाय ऑनलाइन जाण्यासाठी Tor बंद करा.",
  "settings.tor.retry": "पुन्हा प्रयत्न करा",
  "settings.conn.mint_clearnet": "Tor शिवाय टांकसाळ ट्रॅफिकला अनुमती द्या",
  "settings.conn.mint_clearnet_desc":
    "iOS वर Tor फक्त Nostr ला लागू होते. टांकसाळीच्या विनंत्या रोखण्यासाठी बंद ठेवा. कसेही असले तरी मेशवरील ecash काम करत राहते.",
  "settings.conn.gateway": "इंटरनेट गेटवे",
  "settings.conn.gateway_desc":
    "जवळपासच्या ऑफलाइन फोनला तुमचे कनेक्शन वापरू द्या, म्हणजे तो तरीही स्थान चॅनेलपर्यंत पोहोचू शकेल",
  "settings.conn.gateway_on_title": "इंटरनेट गेटवे सुरू करायचा?",
  "settings.conn.gateway_on_body":
    "स्वतःचे कनेक्शन नसलेले जवळपासचे फोन तुमच्या कनेक्शनमधून स्थान चॅनेलचे संदेश पाठवतील आणि प्राप्त करतील. यासाठी तुमचा मोबाइल डेटा आणि बॅटरी वापरली जाते. ते संदेश त्यांच्या लेखकांनी स्वाक्षरी केलेल्या सार्वजनिक पोस्ट आहेत, त्यामुळे तुमच्यामधून जाणारे तुम्ही वाचू शकता पण बदलू शकत नाही.",
  "settings.conn.gateway_off_title": "इंटरनेट गेटवे बंद करायचा?",
  "settings.conn.gateway_off_body":
    "जवळपासचे ऑफलाइन फोन तुमच्या कनेक्शनमधून स्थान चॅनेलपर्यंत पोहोचणे थांबवतात. तुमच्या स्वतःच्या संदेशांवर परिणाम होत नाही.",
  "settings.conn.bridge": "मेश ब्रिज",
  "settings.conn.bridge_desc":
    "या भागातील सार्वजनिक #bluetooth चॅट इंटरनेटद्वारे रेंजबाहेरील दुसऱ्या ब्लूटूथ समूहाशी जोडा",
  "settings.conn.bridge_on_title": "मेश ब्रिज सुरू करायचा?",
  "settings.conn.bridge_on_body":
    "तुमचे सार्वजनिक #bluetooth संदेश इंटरनेटद्वारे तुमच्या परिसरात प्रकाशित केले जातील, म्हणजे ब्लूटूथ रेंजपलीकडील लोक ते वाचू शकतील. तुमचा फोन जवळपासच्या फोनचे ब्रिजद्वारे जाणारे संदेशही तुमच्या डेटावरून पोहोचवतो. खाजगी संदेश कधीही ब्रिजद्वारे पाठवले जात नाहीत, आणि “फक्त जवळपास” कोणताही एक संदेश स्थानिक ठेवते.",
  "settings.conn.bridge_off_title": "मेश ब्रिज बंद करायचा?",
  "settings.conn.bridge_off_body":
    "तुमचे सार्वजनिक #bluetooth संदेश पुन्हा ब्लूटूथ रेंजमध्येच राहतात, आणि तुमचा फोन इतरांसाठी ब्रिजद्वारे जाणारे संदेश पोहोचवणे थांबवतो.",
  "settings.conn.bridge_needs_location": "मेश ब्रिजला स्थान हवे",
  "settings.conn.bridge_needs_location_desc":
    "ते स्थानावरून तुमचा परिसर ओळखते. ब्रिजिंग सुरू करण्यासाठी स्थानाची परवानगी द्या.",
  "settings.conn.grant_location": "स्थानाची परवानगी द्या",
  "settings.conn.grant_short": "परवानगी द्या",
  "settings.conn.internet_off": "इंटरनेट बंद आहे",
  "settings.conn.internet_off_desc":
    "Tor, ब्रिज आणि गेटवे हे सर्व इंटरनेट वापरतात. ते वापरण्यासाठी “नेटवर्क” खाली “इंटरनेट पर्याय” सुरू करा.",
  "settings.conn.turn_on": "सुरू करा",
  "settings.conn.turn_off": "बंद करा",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "मेश ट्रॅफिक",
  "settings.storage.storage_usage": "स्टोरेज वापर",
  "settings.storage.storage_usage_desc": "संदेश, ecash आणि कॅशे केलेली संलग्नके",
  "settings.storage.session_usage":
    "हे सत्र · {sent} पाठवले, {received} प्राप्त झाले",
  "settings.storage.cache": "कॅशे",
  "settings.storage.cache_desc": "{size} संलग्नके",
  "settings.storage.clear_cache": "संलग्नकांचा कॅशे साफ करा",
  "settings.storage.clear": "साफ करा",
  "settings.storage.clear_title": "कॅशे केलेला मीडिया साफ करायचा?",
  "settings.storage.clear_body":
    "पाठवलेले आणि प्राप्त झालेले दोन्ही फोटो, व्हिडिओ, व्हॉइस नोट आणि फाइल या डिव्हाइसवरून काढल्या जातात. त्या पुन्हा डाउनलोड करता येणार नाहीत: त्यांच्या बबलवर तसे लिहिलेले असेल, आणि तुम्ही पाठवणाऱ्याला पुन्हा पाठवायला सांगू शकता. संदेश आणि वॉलेट यांना धक्का लागत नाही.",
  "settings.storage.cleared": "कॅशे साफ केला",
  "settings.storage.freed": "{size} मोकळे केले.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ब्लूटूथ",
  "settings.permissions.bluetooth_desc":
    "जवळपासची डिव्हाइस शोधते आणि त्यांच्यामध्ये संदेश पुढे पाठवते. याशिवाय मेश काम करू शकत नाही.",
  "settings.permissions.location": "स्थान",
  "settings.permissions.location_desc":
    "जवळपासच्या भागांचे चॅनेल उघडते. याशिवाय ते चॅनेल बंद राहतात आणि ब्लूटूथ मेश नेहमीप्रमाणे चालू राहते.",
  "settings.permissions.notifications": "सूचना",
  "settings.permissions.notifications_desc":
    "Airhop स्क्रीनवर नसताना नवीन संदेशांच्या सूचना मिळवा. याशिवाय, तुम्ही Airhop उघडल्यावरच ते दिसतात.",
  "settings.permissions.camera": "कॅमेरा",
  "settings.permissions.camera_desc":
    "QR कोड स्कॅन करा आणि पाठवण्यासाठी फोटो किंवा व्हिडिओ घ्या. याशिवायही तुम्ही गॅलरीतून मीडिया शेअर करू शकता.",
  "settings.permissions.photos": "फोटो",
  "settings.permissions.photos_desc":
    "गॅलरीतून फोटो पाठवा आणि प्राप्त झालेला मीडिया जतन करा. याशिवायही तुम्ही कॅमेऱ्याने नवीन फोटो घेऊन पाठवू शकता.",
  "settings.permissions.microphone": "मायक्रोफोन",
  "settings.permissions.microphone_desc":
    "व्हॉइस नोट रेकॉर्ड करून पाठवा किंवा लाइव्ह आवाज वापरा. याशिवाय व्हॉइस नोट आणि लाइव्ह आवाज काम करणार नाहीत.",
  "settings.permissions.allow": "ही परवानगी द्या",
  "settings.permissions.open_settings":
    "ही परवानगी बदलण्यासाठी सिस्टम सेटिंग्ज उघडा",
  "settings.permissions.system": "सिस्टम",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ब्लूटूथ लिंक",
  "settings.diag.ble_links_desc": "हा फोन थेट कनेक्ट असलेली डिव्हाइस",
  "settings.diag.lan": "स्थानिक नेटवर्क",
  "settings.diag.lan_desc": "एकाच वाय-फाय नेटवर्कवरील फोन",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "राउटरशिवाय फोनवरून फोनवर",
  "settings.diag.wifi_active": "चालू आहे",
  "settings.diag.wifi_unsupported": "या डिव्हाइसवर सपोर्ट नाही",
  "settings.diag.wifi_permission": "परवानगीमुळे रोखले",
  "settings.diag.wifi_unavailable": "सध्या उपलब्ध नाही",
  "settings.diag.wifi_unpaired": "काहीही पेअर केलेले नाही",
  "settings.diag.wifi_unknown": "रेडिओची प्रतीक्षा करत आहे",
  "settings.diag.relays": "Nostr रिले",
  "settings.diag.relays_desc": "स्थान चॅनेल आणि इंटरनेटवरील पोहोचासाठी वापरले जातात",
  "settings.diag.connected": "कनेक्ट झाले",
  "settings.diag.disconnected": "कनेक्ट नाही",
  "settings.diag.peer_direct": "थेट लिंक",
  "settings.diag.peer_relayed": "दुसऱ्या डिव्हाइसमार्फत ऐकले",
  "settings.diag.peer_relay_direct": "रेडिओ नोड · थेट लिंक",
  "settings.diag.peer_relay_relayed": "रेडिओ नोड · दुसऱ्या डिव्हाइसमार्फत ऐकले",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "सिग्नलचे मोजमाप नाही",
  "settings.diag.no_peers": "रेंजमध्ये कोणीही नाही",
  "settings.diag.gcs_size": "फिल्टरचा आकार",
  "settings.diag.gcs_size_desc": "प्रसारित केलेला सर्वात मोठा सिंक फिल्टर",
  "settings.diag.fpr": "चुकीच्या पॉझिटिव्हचा दर",
  "settings.diag.fpr_desc": "आपल्याकडे नसलेले पॅकेट असल्याचा दावा फिल्टर किती वेळा करतो",
  "settings.diag.footnote":
    "येथील काहीही बदलता येत नाही. Airhop bitchat शी सुसंगत राहावे म्हणून ही मूल्ये निश्चित आहेत.",
  "settings.diag.share": "तांत्रिक माहिती शेअर करा",
  "settings.diag.share_desc":
    "बग रिपोर्टसाठी माध्यम आणि सेटिंग्जचा तपशील. संदेश, नावे आणि एन्क्रिप्शन की यात समाविष्ट नाहीत.",
  "settings.diag.share_fallback":
    "शेअरिंग उघडता आले नाही. त्याऐवजी रिपोर्ट कॉपी केला.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "स्वरूप {value} वर सेट करा",
  "settings.theme.light": "फिकट",
  "settings.theme.light_desc": "नेहमी फिकट रंगसंगती वापरा",
  "settings.theme.dark": "गडद",
  "settings.theme.dark_desc": "नेहमी गडद रंगसंगती वापरा",
  "settings.language.en": "इंग्रजी",
  "settings.language.am": "अम्हारिक",
  "settings.language.ar": "अरबी",
  "settings.language.as": "आसामी",
  "settings.language.bn": "बंगाली",
  "settings.language.my": "बर्मी",
  "settings.language.zh_hans": "चीनी (सरलीकृत)",
  "settings.language.zh_hant": "चीनी (पारंपरिक)",
  "settings.language.nl": "डच",
  "settings.language.fil": "फिलिपिनो",
  "settings.language.fr": "फ्रेंच",
  "settings.language.ka": "जॉर्जियन",
  "settings.language.de": "जर्मन",
  "settings.language.el": "ग्रीक",
  "settings.language.gu": "गुजराती",
  "settings.language.ht": "हैतीयन क्रेओल",
  "settings.language.ha": "हौसा",
  "settings.language.hi": "हिंदी",
  "settings.language.id": "इंडोनेशियन",
  "settings.language.it": "इटालियन",
  "settings.language.ja": "जपानी",
  "settings.language.kn": "कन्नड",
  "settings.language.km": "ख्मेर",
  "settings.language.ko": "कोरियन",
  "settings.language.ku": "कुर्दिश (कुरमांजी)",
  "settings.language.ckb": "कुर्दिश (सोरानी)",
  "settings.language.lo": "लाओ",
  "settings.language.mg": "मलागसी",
  "settings.language.ms": "मलय",
  "settings.language.ml": "मल्याळम",
  "settings.language.mr": "मराठी",
  "settings.language.ne": "नेपाळी",
  "settings.language.or": "ओडिया",
  "settings.language.om": "ओरोमो",
  "settings.language.ps": "पश्तो",
  "settings.language.fa": "फारसी",
  "settings.language.pl": "पोलिश",
  "settings.language.pt_br": "पोर्तुगीज (ब्राझील)",
  "settings.language.pt_pt": "पोर्तुगीज (पोर्तुगाल)",
  "settings.language.pa": "पंजाबी",
  "settings.language.ru": "रशियन",
  "settings.language.si": "सिंहला",
  "settings.language.so": "सोमाली",
  "settings.language.es": "स्पॅनिश",
  "settings.language.sw": "स्वाहिली",
  "settings.language.sv": "स्वीडिश",
  "settings.language.ta": "तामिळ",
  "settings.language.te": "तेलगू",
  "settings.language.th": "थाई",
  "settings.language.ti": "तिग्रिन्या",
  "settings.language.tr": "तुर्की",
  "settings.language.uk": "युक्रेनियन",
  "settings.language.ur": "उर्दू",
  "settings.language.vi": "व्हिएतनामी",
  "settings.language.pseudo": "स्यूडोलोकेल",
  "settings.language.soon": "लवकरच येत आहे",
  "settings.language.soon_a11y": "{value}, लवकरच येत आहे",
  "settings.language.set_a11y": "भाषा {value} वर सेट करा",
  "settings.language.pending": "पुढच्या वेळी उघडल्यावर",
  "settings.language.pending_a11y":
    "{value}, पुढच्या वेळी Airhop उघडल्यावर लागू होते",
  "settings.language.phone": "फोनची भाषा",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "आत्ता पुन्हा उघडा",
  "settings.language.rtl_title": "पूर्ण करण्यासाठी Airhop पुन्हा उघडा",
  "settings.language.rtl_body":
    "{value} वर स्विच केल्याने वाचनाची दिशा बदलते, आणि Airhop सुरू होतानाच दिशा बदलू शकते. स्विच पूर्ण करण्यासाठी ते बंद करून पुन्हा उघडा. काहीही गमावले जात नाही, आणि तुम्ही तसे करेपर्यंत तुमचे मेश कनेक्ट राहते.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ऑनलाइन",
  "settings.status.online_desc": "शोधण्यायोग्य, प्रसारित आणि स्कॅन करत आहे",
  "settings.status.away": "दूर",
  "settings.status.away_desc": "मेश थांबवले, स्कॅन किंवा प्रसारण करत नाही",
  "settings.status.invisible": "अदृश्य",
  "settings.status.invisible_desc":
    "ब्लूटूथवर प्रसारित होत नाही, पण ब्लूटूथ किंवा वाय-फायवरून जोडलेल्या फोनना तुम्ही तरीही दिसता",
  "settings.status.title": "स्थिती",
  "settings.status.set_a11y": "स्थिती {value} वर सेट करा",
  "settings.status.edit": "स्थिती संपादित करा",
  "settings.status.desc": "मेशवर तुम्ही किती दिसता ते निवडा.",
  "settings.transfer.identity": "ओळख आणि एन्क्रिप्शन की",
  "settings.transfer.identity_desc": "तुमचा पीअर ID, वापरकर्तानाव आणि संपर्क",
  "settings.transfer.chats": "चॅट आणि इतिहास",
  "settings.transfer.chats_desc": "संभाषणे, गट आणि तुम्ही सामील झालेले चॅनेल",
  "settings.transfer.chats_without": "तुमच्या रूम आणि गट, त्यांच्या संदेशांशिवाय",
  "settings.transfer.wallet": "वॉलेटमधील शिल्लक",
  "settings.transfer.wallet_desc": "ecash आणि व्यवहारांचा इतिहास",
  "settings.transfer.title": "नवीन फोनवर हस्तांतरण",
  "settings.transfer.desc": "तुमची ओळख, चॅट आणि वॉलेट दुसऱ्या डिव्हाइसवर हलवा",
  "settings.transfer.intro":
    "नवीन फोनवर Airhop उघडा आणि “दुसऱ्या फोनवरून हस्तांतरित करा” निवडा. दोन्ही फोनना एकच वाय-फाय किंवा हॉटस्पॉट हवा, इंटरनेट नाही.",
  "settings.transfer.erase_note":
    "नवीन फोनवर सर्व काही आल्यावर हा फोन मिटवला जातो. फोटो आणि फाइल हस्तांतरित होत नाहीत.",
  "settings.transfer.auth_prompt":
    "तुमची ओळख हस्तांतरित करण्यासाठी हे तुम्हीच आहात याची खात्री करा",
  "settings.transfer.scan_title": "तुमच्या नवीन फोनवरील कोड स्कॅन करा",
  "settings.transfer.aim": "कॅमेरा तुमच्या नवीन फोनवरील कोडकडे धरा",
  "settings.transfer.wrong_code":
    "तो संपर्क कोड आहे. तुमच्या नवीन फोनवरील कोड स्कॅन करा.",
  "settings.transfer.camera_off_body":
    "तुमच्या नवीन फोनवरील कोड स्कॅन करण्यासाठी सेटिंग्जमध्ये कॅमेरा ॲक्सेसला अनुमती द्या.",
  "settings.transfer.confirm_title": "या फोनवर हस्तांतरित करायचे?",
  "settings.transfer.verify_body":
    "तुमच्या नवीन फोनवर हेच शब्द दिसायला हवेत. येथील सर्व काही तिथे जाते, मग हा फोन मिटवला जातो.",
  "settings.transfer.confirm_cta": "हस्तांतरित करा",
  "settings.transfer.waiting_confirm": "तुमच्या नवीन फोनवर पुष्टी करा",
  "settings.transfer.connecting": "तुमच्या नवीन फोनशी कनेक्ट करत आहे",
  "settings.transfer.connecting_hint":
    "हा फोन तुमच्या स्थानिक नेटवर्कवरील डिव्हाइस शोधण्याची परवानगी मागत असल्यास, अनुमती द्या.",
  "settings.transfer.sending": "हस्तांतरण {percent}%",
  "settings.transfer.keep_open": "हे पूर्ण होईपर्यंत दोन्ही फोनवर ॲप उघडे ठेवा.",
  "settings.transfer.finishing": "तुमच्या नवीन फोनवर पूर्ण करत आहे",
  "settings.transfer.erasing": "हा फोन मिटवत आहे",
  "settings.transfer.done_title": "हस्तांतरित झाले",
  "settings.transfer.done_body":
    "तुमची ओळख आता तुमच्या नवीन फोनवर आहे, आणि हा फोन मिटवला गेला आहे.",
  "settings.transfer.failed_title": "हस्तांतरण पूर्ण झाले नाही",
  "settings.transfer.failed_unreachable":
    "तुमच्या नवीन फोनपर्यंत पोहोचता आले नाही. दोन्ही फोन एकाच वाय-फायवर ठेवा, किंवा एकावर हॉटस्पॉट सुरू करून दुसऱ्यावरून त्याला जोडा.",
  "settings.transfer.failed_permission":
    "तुमच्या नवीन फोनपर्यंत पोहोचण्यासाठी Airhop ला स्थानिक नेटवर्क ॲक्सेस हवा. सेटिंग्जमध्ये त्याला अनुमती द्या, मग पुन्हा प्रयत्न करा.",
  "settings.transfer.failed_wrong_phone":
    "उत्तर देणारा फोन हा तुम्ही ज्याचा कोड स्कॅन केला तो नाही.",
  "settings.transfer.failed_incompatible":
    "तुमच्या नवीन फोनवर Airhop ची जुनी आवृत्ती आहे. ती अपडेट करा, मग पुन्हा प्रयत्न करा.",
  "settings.transfer.failed_canceled": "तुमच्या नवीन फोनवर हस्तांतरण रद्द केले गेले.",
  "settings.transfer.failed_storage":
    "तुमचा नवीन फोन सर्व काही जतन करू शकला नाही.",
  "settings.transfer.failed_interrupted": "सर्व काही पाठवले जाण्यापूर्वी कनेक्शन तुटले.",
  "settings.transfer.unchanged":
    "काहीही हलवले नाही, आणि हा फोन पूर्वीसारखाच काम करतो.",
  "settings.transfer.unconfirmed_title": "हस्तांतरण पूर्ण झाले का?",
  "settings.transfer.unconfirmed_body":
    "पुष्टी होण्यापूर्वी या फोनचा तुमच्या नवीन फोनशी संपर्क तुटला. तुमच्या नवीन फोनवर तुमचे नाव दिसत असल्यास, हा फोन मिटवा. नसल्यास, हाच फोन वापरत रहा आणि पुन्हा प्रयत्न करा.",
  "settings.transfer.erase_cta": "हा फोन मिटवा",
  "settings.transfer.keep_cta": "हाच फोन वापरत रहा",
  "settings.qr.permission_label": "फोटो ॲक्सेस",
  "settings.qr.permission_purpose": "तुमचा QR कोड जतन करणे",
  "settings.qr.saved": "जतन केले",
  "settings.qr.saved_body": "QR कोड तुमच्या फोटो गॅलरीत जतन केला.",
  "settings.qr.save_failed": "जतन करता आले नाही",
  "settings.qr.save_failed_body": "QR कोड जतन करता आला नाही. पुन्हा प्रयत्न करा.",
  "settings.qr.share_message": "मला Airhop वर जोडा",
  "settings.qr.share_body":
    "मला Airhop वर जोडा — इंटरनेटशिवाय चालणारे, खाजगी मेश मेसेजिंग.",
  "settings.qr.show_short": "QR दाखवा",
  "settings.qr.title": "तुमचा QR कोड",
  "settings.qr.note":
    "यात तुमच्या सार्वजनिक की आहेत, ज्यांमुळे इतर लोक तुम्हाला कुठूनही संदेश पाठवू शकतात. तो फक्त तुमचा विश्वास असलेल्या लोकांसोबत शेअर करा. तुम्ही तुमची ओळख मिटवल्याशिवाय तो बदलणार नाही.",
  "settings.qr.code_label": "संपर्क कोड",
  "settings.qr.copy_code": "संपर्क कोड कॉपी करा",
  "settings.qr.share": "QR कोड शेअर करा",
  "settings.qr.share_short": "QR शेअर करा",
  "settings.qr.download": "QR कोड डाउनलोड करा",
  "settings.qr.download_short": "QR डाउनलोड करा",
  "settings.qr.show": "QR कोड दाखवा",
  "settings.wipe.trigger": "आपत्कालीन मिटवणे सुरू करा",
  "settings.wipe.trigger_desc": "पुष्टी न करता लगेच मिटवण्यासाठी तीनदा टॅप करा",
  "settings.wipe.title": "आपत्कालीन मिटवणे",
  "settings.wipe.now": "आत्ताच मिटवा",
  "settings.wipe.desc": "सर्व एन्क्रिप्शन की, संदेश आणि ecash त्वरित नष्ट करा",
  "settings.wipe.body":
    "यामुळे तुमच्या सर्व की, संदेश आणि ecash त्वरित नष्ट होतील. हे पूर्ववत करता येत नाही. तुम्ही गॅलरीत जतन केलेले फोटो तिथेच राहतात.",
  "settings.wipe.in_progress": "मिटवत आहे",
  "settings.wipe.in_progress_body":
    "तुमच्या की, संदेश आणि फाइल नष्ट करत आहे. याला काही सेकंद लागतात, आणि ॲप बंद झाले तरी हे आपोआप पूर्ण होते.",
  "settings.wipe.keys_failed": "एन्क्रिप्शन की नष्ट करता आल्या नाहीत",
  "settings.wipe.keys_failed_body":
    "तुमचे संदेश, संपर्क आणि वॉलेट नाहीसे झाले आहेत, पण डिव्हाइसने तुमच्या की सोडण्यास नकार दिला. मिटवणे पूर्ण करण्यासाठी डिव्हाइस अनलॉक करा, मग Airhop पुन्हा उघडा.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "आमच्याशी संपर्क साधा",
  "settings.help.contact_a11y": "{address} वर ईमेल करा",
  "settings.help.bug": "बग नोंदवा",
  "settings.help.bug_desc": "GitHub वर इश्यू उघडा",
  "settings.help.bug_a11y": "GitHub वर बग नोंदवा",
  "settings.help.faq": "वारंवार विचारले जाणारे प्रश्न",
  "settings.help.faq_desc": "सामान्य प्रश्नांची उत्तरे",
  "settings.help.faq_a11y": "FAQ उघडा",
  "settings.help.terms_desc": "Airhop कसे वापरता येते",
  "settings.help.terms_a11y": "सेवा अटी उघडा",
  "settings.help.privacy_desc": "आम्ही काय गोळा करत नाही",
  "settings.help.privacy_a11y": "गोपनीयता धोरण उघडा",

  // ---- Settings: support ----
  "settings.support.card": "कार्ड किंवा UPI",
  "settings.support.card_desc": "नेटबँकिंग आणि वॉलेट, जगभरात",
  "settings.support.card_a11y": "कार्ड, UPI, नेटबँकिंग किंवा वॉलेटद्वारे पाठिंबा द्या",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "मासिक किंवा एकदाच, प्लॅटफॉर्म शुल्क नाही",
  "settings.support.sponsors_a11y": "GitHub Sponsors द्वारे पाठिंबा द्या",
  "settings.support.note":
    "मी माझ्या मोकळ्या वेळेत Airhop बनवतो. यात कोणतेही गुंतवणूकदार नाहीत आणि जाहिराती नाहीत. ते तुम्हाला उपयुक्त वाटत असल्यास, तुमचे योगदान विकास सुरू ठेवण्यास खूप मदत करते. कसेही असले तरी प्रत्येक वैशिष्ट्य मोफतच राहते.",

  // ---- Settings: about and version ----
  "settings.about.version": "आवृत्ती",
  "settings.about.version_desc": "सध्याची रिलीज",
  "settings.about.version_a11y": "आवृत्ती पहा आणि अपडेट तपासा",
  "settings.about.release_notes": "रिलीज नोट्स",
  "settings.about.release_notes_desc": "नवीनतम रिलीजमध्ये नवीन काय आहे",
  "settings.about.release_notes_a11y": "GitHub वर नवीनतम रिलीज नोट्स उघडा",
  "settings.about.source": "सोर्स कोड",
  "settings.about.source_a11y": "GitHub वर सोर्स कोड उघडा",
  "settings.about.licenses": "ओपन सोर्स परवाने",
  "settings.about.open_repo": "{name} रिपॉझिटरी उघडा",
  "settings.about.licenses_desc": "तृतीय-पक्ष ओपन सोर्स पॅकेज",
  "settings.about.licenses_a11y": "तृतीय-पक्ष परवाने पहा",
  "settings.version.codename": "सांकेतिक नाव",
  "settings.version.check": "अपडेट तपासा",
  "settings.version.credit": "{author} यांनी {heart} ने बनवले",
  "settings.version.heart_a11y": "प्रेम",
  "settings.version.number": "आवृत्ती {version}",
  "settings.version.released_under": "{license} अंतर्गत प्रकाशित",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} आहे, {cap} मर्यादेपेक्षा जास्त.",
  "transfer.failed.malformed":
    "एक संलग्नक खराब स्थितीत आले आणि उघडता आले नाही. त्यांना ते पुन्हा पाठवायला सांगा.",
  "transfer.failed.unsupported_type":
    "एक संलग्नक या ॲपला उघडता न येणाऱ्या फॉरमॅटमध्ये आले.",
  "transfer.failed.type_mismatch":
    "एक संलग्नक नाकारले गेले: त्यातील मजकूर त्याने दावा केलेल्या फाइल प्रकाराशी जुळत नाही.",
  "transfer.failed.storage":
    "एक संलग्नक आले पण जतन करता आले नाही. तुमची मोकळी जागा तपासा.",
  "transfer.badge.waiting": "प्रतीक्षेत · {name}",
  "transfer.badge.sending": "{name} पाठवत आहे",
  "transfer.badge.receiving": "{name} प्राप्त करत आहे",
  "transfer.kind.photo": "फोटो",
  "transfer.kind.video": "व्हिडिओ",
  "transfer.kind.voice": "व्हॉइस नोट",
  "transfer.this.photo": "हा फोटो",
  "transfer.this.video": "हा व्हिडिओ",
  "transfer.this.voice": "ही व्हॉइस नोट",
  "transfer.this.file": "ही फाइल",
  "transfer.kind.document": "दस्तऐवज",
  "transfer.kind.voice_preview": "व्हॉइस नोट",
  "transfer.kind.photo_preview": "फोटो",
  "transfer.kind.video_preview": "व्हिडिओ",
  "transfer.kind.document_preview": "दस्तऐवज",

  // ---- System notifications ----
  "notif.channel.messages": "संदेश",
  "notif.channel.nearby": "जवळपासचे लोक",
  "notif.channel.nearby_desc":
    "मेशला ब्लूटूथ रेंजमध्ये लोक सापडल्यावर अधूनमधून येणारी सूचना.",
  "notif.channel.ring": "घंटी",
  "notif.channel.ring_desc":
    "तुम्ही घंटी वाजवण्याची परवानगी दिलेल्या संपर्कांकडून येणाऱ्या सूचना.",
  "notif.nearby.body": "आता ब्लूटूथ रेंजमध्ये. मेश उघडण्यासाठी टॅप करा.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "कोणीतरी",
  "notif.notice_urgent": "तातडीची नोटीस · {content}",
  "notif.notice": "नोटीस · {content}",
  "notif.incoming_file": "येणारी फाइल",
  "notif.preview.photo": "📷 फोटो",
  "notif.preview.voice": "🎤 व्हॉइस नोट",
  "notif.preview.video": "🎥 व्हिडिओ",
  "notif.preview.document": "📄 दस्तऐवज",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "नवीन संदेश",
  "notif.hidden.channel": "नवीन हालचाल",
  "notif.hidden.mention": "तुमचा उल्लेख केला गेला",
  "notif.mention.title": "{sender} यांनी तुमचा उल्लेख केला",
  "notif.ring.hidden": "घंटी",
  "notif.ring.title": "{sender} घंटी वाजवत आहेत",
  "notif.ring.body": "तुमचे संदेश तपासा",
  "notif.action.reply": "उत्तर द्या",
  "notif.action.send": "पाठवा",
  "notif.action.mark_read": "वाचले म्हणून खूण करा",
  "notif.reply.failed_title": "पाठवले नाही",
  "notif.reply.failed_body":
    "{chat} मधील तुमचे उत्तर पाठवले गेले नाही. पुन्हा प्रयत्न करण्यासाठी चॅट उघडा.",
  "notif.reply.held_title": "पाठवण्याच्या प्रतीक्षेत",
  "notif.reply.held_body": "Airhop सुरू झाल्यावर {chat} मधील तुमचे उत्तर पाठवले जाईल.",
  "notif.reply.cut_title": "अंशतः पाठवले",
  "notif.reply.cut_body":
    "{chat} मधील तुमचे उत्तर खूप लांब होते, त्यामुळे त्याचा शेवटचा भाग पाठवला गेला नाही.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} मिनिटापूर्वी",
    other: "{count} मिनिटांपूर्वी",
  },
  "format.hours_ago": {
    one: "{count} तासापूर्वी",
    other: "{count} तासांपूर्वी",
  },
  "format.days_ago": {
    one: "{count} दिवसापूर्वी",
    other: "{count} दिवसांपूर्वी",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} न वाचलेला",
    other: "{label}, {count} न वाचलेले",
  },
  "a11y.new_count": {
    one: "{label}, {count} नवीन",
    other: "{label}, {count} नवीन",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "आणखी {count} दाखवा",
    other: "आणखी {count} दाखवा",
  },
  "chat.channels.show_more_a11y": {
    one: "आणखी {count} डीफॉल्ट चॅनेल दाखवा",
    other: "आणखी {count} डीफॉल्ट चॅनेल दाखवा",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} न वाचलेला",
    other: "{count} न वाचलेले",
  },
  "chat.presence.active": {
    one: "{count} सक्रिय",
    other: "{count} सक्रिय",
  },
  "chat.presence.nearby": {
    one: "{count} जवळपास",
    other: "{count} जवळपास",
  },
  "chat.presence.members": {
    one: "{count} सदस्य",
    other: "{count} सदस्य",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "खाजगी गट  ·  {count} सदस्य",
    other: "खाजगी गट  ·  {count} सदस्य",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} शिल्लक",
    other: "{count} शिल्लक",
  },
  "chat.thread.queued_more": {
    one: "आणखी {count} पाठवण्याच्या प्रतीक्षेत",
    other: "आणखी {count} पाठवण्याच्या प्रतीक्षेत",
  },
  "chat.thread.across_bridge": {
    one: "ब्रिजपलीकडे {count} व्यक्ती",
    other: "ब्रिजपलीकडे {count} व्यक्ती",
  },
  "chat.thread.go_back_unread": {
    one: "मागे जा, {count} न वाचलेला",
    other: "मागे जा, {count} न वाचलेले",
  },
  "chat.thread.notices_new": {
    one: "या चॅनेलच्या नोटिसा, {count} नवीन",
    other: "या चॅनेलच्या नोटिसा, {count} नवीन",
  },
  "chat.thread.jump_latest_new": {
    one: "नवीनतम संदेशावर जा, {count} नवीन",
    other: "नवीनतम संदेशावर जा, {count} नवीन",
  },
  "chat.board.urgent_many": {
    one: "{count} नवीन तातडीची नोटीस · “नोटिसा” उघडा",
    other: "{count} नवीन तातडीच्या नोटिसा · “नोटिसा” उघडा",
  },
  "chat.select.count": {
    one: "{count} निवडला",
    other: "{count} निवडले",
  },
  "chat.select.forward": {
    one: "{count} संदेश फॉरवर्ड करा",
    other: "{count} संदेश फॉरवर्ड करा",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{count} पैकी {reachable} सदस्य पोहोचण्याजोगे",
    other: "{count} पैकी {reachable} सदस्य पोहोचण्याजोगे",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} बोलत आहे",
    other: "{count} बोलत आहेत",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} जोडा",
    other: "{count} जोडा",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} तासात नाहीशी होईल",
    other: "{count} तासांत नाहीशी होईल",
  },
  "chat.notices.fades_in_days": {
    one: "{count} दिवसात नाहीशी होईल",
    other: "{count} दिवसांत नाहीशी होईल",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "या यादीत {count} सूचना आहे. साफ केल्याने ती फक्त येथून काढली जाते, आणि संदेश त्याच्या संभाषणात न वाचलेला राहतो. सर्व वाचले म्हणून खूण केल्याने दोन्ही साफ होतात.",
    other:
      "या यादीत {count} सूचना आहेत. साफ केल्याने त्या फक्त येथून काढल्या जातात, आणि संदेश त्यांच्या संभाषणांमध्ये न वाचलेले राहतात. सर्व वाचले म्हणून खूण केल्याने दोन्ही साफ होतात.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} सूचना साफ करा",
    other: "सर्व {count} सूचना साफ करा",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "सार्वजनिक रूम एका व्यक्तीचा सलग फक्त {count} संदेश दाखवते, त्यामुळे बाकीचे गमावले जातील. एका वेळी कमी संदेश फॉरवर्ड करा.",
    other:
      "सार्वजनिक रूम एका व्यक्तीचे सलग फक्त {count} संदेश दाखवते, त्यामुळे बाकीचे गमावले जातील. एका वेळी कमी संदेश फॉरवर्ड करा.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "मेश ब्रिज सुरू · ब्रिजपलीकडे {count} व्यक्ती",
    other: "मेश ब्रिज सुरू · ब्रिजपलीकडे {count} व्यक्ती",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "रेंजमध्ये {count} व्यक्ती",
    other: "रेंजमध्ये {count} व्यक्ती",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} टप्पा दूर",
    other: "{count} टप्पे दूर",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "शुल्क शेवटचे {count} दिवसापूर्वी तपासले होते. त्यानंतर या टांकसाळीने शुल्क वाढवले असल्यास, पाठवण्यासाठी थोडे जास्त लागू शकते.",
    other:
      "शुल्क शेवटचे {count} दिवसांपूर्वी तपासले होते. त्यानंतर या टांकसाळीने शुल्क वाढवले असल्यास, पाठवण्यासाठी थोडे जास्त लागू शकते.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "शिल्लक {count} टांकसाळीत विभागलेली आहे. ती एकाच टांकसाळीत हलवा.",
    other: "शिल्लक {count} टांकसाळींमध्ये विभागलेली आहे. ती एकाच टांकसाळीत हलवा.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} पुष्टी न झालेले",
    other: "{count} पुष्टी न झालेले",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} येथील {count} पेमेंट अजून पूर्ण झालेले नाही. टांकसाळ काढल्यास ते पेमेंट, त्यातून अजून परत येऊ शकणाऱ्या रकमेसह, सोडून दिले जाते.",
    other:
      "{mint} येथील {count} पेमेंट अजून पूर्ण झालेली नाहीत. टांकसाळ काढल्यास ती पेमेंट, त्यांतून अजून परत येऊ शकणाऱ्या रकमेसह, सोडून दिली जातात.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} टॉप-अप पेमेंटच्या प्रतीक्षेत. प्रत्येक वेळी ॲप उघडल्यावर पुन्हा तपासले जाते.",
    other:
      "{count} टॉप-अप पेमेंटच्या प्रतीक्षेत. प्रत्येक वेळी ॲप उघडल्यावर पुन्हा तपासले जातात.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} मधून {count} खर्च न केलेले नाणे परत मिळवले.",
    other: "{mints} मधून {count} खर्च न केलेली नाणी परत मिळवली.",
  },
  "wallet.backup.already_held": {
    one: "सापडलेले {count} नाणे आधीच या वॉलेटमध्ये आहे, त्यामुळे ते पुन्हा मोजले गेले नाही.",
    other:
      "सापडलेली {count} नाणी आधीच या वॉलेटमध्ये आहेत, त्यामुळे ती पुन्हा मोजली गेली नाहीत.",
  },
  "wallet.backup.already_spent": {
    one: "{count} नाणे सापडले पण ते आधीच खर्च झाले होते, त्यामुळे काहीही जमा झाले नाही. हे सामान्य आहे: तुम्ही कधीही खर्च केलेले प्रत्येक नाणे टांकसाळ ठेवत असलेल्या नोंदींमध्ये अजूनही दिसते.",
    other:
      "{count} नाणी सापडली पण ती आधीच खर्च झाली होती, त्यामुळे काहीही जमा झाले नाही. हे सामान्य आहे: तुम्ही कधीही खर्च केलेले प्रत्येक नाणे टांकसाळ ठेवत असलेल्या नोंदींमध्ये अजूनही दिसते.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} नाणे आधीच खर्च झाले होते आणि ते काढले गेले आहे.",
    other: "{count} नाणी आधीच खर्च झाली होती आणि ती काढली गेली आहेत.",
  },
  "wallet.activity.show_more": {
    one: "आणखी {count} दाखवा",
    other: "आणखी {count} दाखवा",
  },
  "wallet.activity.show_more_a11y": {
    one: "आणखी {count} पेमेंट दाखवा",
    other: "आणखी {count} पेमेंट दाखवा",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} सेकंद",
    other: "{count} सेकंद",
  },
  "settings.general.retention_days": {
    one: "{count} दिवस",
    other: "{count} दिवस",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max} पैकी {count} जोडला",
    other: "{max} पैकी {count} जोडले",
  },
  "settings.network.relay_limit": {
    one: "तुम्ही {count} रिले जोडू शकता. दुसरा जोडण्यासाठी तो काढा.",
    other: "तुम्ही {count} रिले जोडू शकता. दुसरा जोडण्यासाठी एक काढा.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} रेडिओ लिंक उघडी",
    other: "{count} रेडिओ लिंक उघड्या",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} हस्तांतरण",
    other: "{count} हस्तांतरणे",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} टक्के. संभाषण उघडा.",
    other: "{label}, {count} टक्के. संभाषण उघडा.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "जवळपास कोणीतरी आहे",
    one: "जवळपास {count} व्यक्ती",
    other: "जवळपास {count} व्यक्ती",
  },
};

export const mr = { strings, plurals };

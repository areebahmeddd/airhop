import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "মূল পৃষ্ঠালৈ উভতি যাওক",
  "common.last_updated": "শেষবাৰ আপডে'ট কৰা হৈছে: {date}",
  "common.swipe": "চাবলৈ ছোৱাইপ কৰক",

  "nav.aria": "মুখ্য",
  "nav.home": "Airhop মূল পৃষ্ঠা",
  "nav.skip": "বিষয়বস্তুলৈ যাওক",
  "nav.architecture": "গাঁথনি",
  "nav.whitepaper": "শ্বেতপত্ৰ",
  "nav.faq": "প্ৰশ্নোত্তৰ",

  "footer.aria": "ফুটাৰ",
  "footer.tagline": "ব্যক্তিগত মেশ্ব যোগাযোগ",
  "footer.group.download": "ডাউনলোড",
  "footer.group.resources": "সম্পদ",
  "footer.group.social": "ছ'চিয়েল মিডিয়া",
  "footer.group.legal": "আইনী",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "গাঁথনি",
  "footer.link.brand": "ব্ৰেণ্ড কিট",
  "footer.link.blog": "ব্লগ",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "সেৱাৰ চৰ্তাৱলী",
  "footer.link.privacy": "গোপনীয়তা নীতি",
  "footer.link.license": "প্ৰকল্পৰ অনুজ্ঞাপত্ৰ",
  "footer.credit": "© {author} দ্বাৰা {heart} সহকাৰে নিৰ্মিত",

  "settings.language.label": "ভাষা",
  "settings.language.suggestion": "এই পৃষ্ঠাটো অসমীয়াত চাওক",
  "settings.language.dismiss": "বাদ দিয়ক",
  "settings.theme.group": "ৰঙৰ থীম",
  "settings.theme.light": "পোহৰ থীম",
  "settings.theme.dark": "আন্ধাৰ থীম",

  "home.hero.release": "শেহতীয়া সংস্কৰণ",
  "home.hero.title": "ইণ্টাৰনেট নোহোৱাকৈ চলা বাৰ্তা আদান-প্ৰদান।",
  "home.hero.body":
    "ওচৰৰ ফ'নবোৰে এটা Bluetooth মেশ্ব গঢ়ি তোলে আৰু আপোনাৰ বাৰ্তা এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰি আগবঢ়াই দিয়ে। {no_servers}, {no_accounts}, {no_tracking}।",
  "home.hero.body.no_servers": "কোনো ছাৰ্ভাৰ নাই",
  "home.hero.body.no_accounts": "কোনো একাউণ্ট নাই",
  "home.hero.body.no_tracking": "কোনো ট্ৰেকিং নাই",
  "home.hero.download": "এপটো ডাউনলোড কৰক",
  "home.hero.group.mobile": "ম'বাইল",
  "home.hero.group.other": "অন্যান্য",
  "home.hero.option.zapstore": "Nostr নেটৱৰ্কত স্বাক্ষৰিত",
  "home.hero.option.apk": "সৰাসৰি ডাউনলোড",
  "home.hero.option.soon": "সোনকালে আহিব",
  "home.hero.option.relay": "ৰেডিঅ' ন'ড",
  "home.hero.badges":
    "MIT অনুজ্ঞাপত্ৰ · বিনামূলীয়া আৰু মুক্ত উৎস · bitchat এপৰ সৈতে চলে",

  "home.about.eyebrow": "Airhop কি",
  "home.about.title": "বেছিভাগ এপ এটা কেন্দ্ৰীয় ছাৰ্ভাৰৰ ওপৰত নিৰ্ভৰশীল।",
  "home.about.sub":
    "এটা ছাৰ্ভাৰৰ ওপৰত নজৰ ৰাখিব পাৰি, ইয়াক বন্ধ কৰিব পাৰি বা অৱৰোধ কৰিব পাৰি। Airhop এপৰ কোনো ছাৰ্ভাৰ নাই, সেয়ে হেঁচা দিবলৈ কোনো কোম্পানী নাই আৰু বন্ধ কৰিবলৈ কোনো সেৱা নাই।",
  "home.about.card": "কাৰিকৰী আভাস",
  "home.about.link.mesh": "Bluetooth Low Energy মেশ্ব",
  "home.about.link.wire_protocol": "যোগাযোগ প্ৰট'কল",
  "home.about.link.security_model": "সুৰক্ষা মডেল",
  "home.about.body.built":
    "Airhop হৈছে {mesh} ব্যৱহাৰ কৰি ডিভাইচৰ পৰা ডিভাইচলৈ এনক্ৰিপ্ট কৰা বাৰ্তা আদান-প্ৰদানৰ বাবে এটা মুক্ত উৎসৰ ক্ৰছ-প্লেটফৰ্ম এপ। ই {bitchat} এপৰ ভেটিত নিৰ্মিত, আৰু ইয়াৰ {wire_protocol} আৰু {security_model} পুনৰ ব্যৱহাৰ কৰে। ই ইণ্টাৰনেট সংযোগ অবিহনেই কাম কৰে, আৰু বাৰ্তাবোৰ ওচৰৰ ডিভাইচৰ মাজেৰে স্বয়ংক্ৰিয়ভাৱে আগবঢ়াই দিয়া হয় (ঘৰৰ ভিতৰত প্ৰতিটো ধাপত প্ৰায় 30ৰ পৰা 50 মিটাৰ, মুকলি ঠাইত তাতোকৈ বেছি), সৰ্বাধিক 7টা ধাপলৈকে।",
  "home.about.body.identity":
    "আপোনাৰ পৰিচয় হৈছে আপোনাৰ ডিভাইচতে সৃষ্টি কৰা এটা {ed25519} কী-যোৰ, যিটো {ios_keychain} বা {android_keystore} ব্যৱস্থাত সংৰক্ষিত হয়। কোনো একাউণ্ট নাই, কোনো পঞ্জীয়ন নাই, আৰু কোনো ছাৰ্ভাৰ স্পৰ্শ কৰা একো নাই, সেয়ে এপটো মচি পেলালে আপোনাৰ লগত সংযোগ থকা একোৱেই নাথাকে।",
  "home.about.body.crypto":
    "প্ৰতিটো ছেছনে প্ৰমাণিত হেণ্ডশ্বেকৰ বাবে {noise} প্ৰট'কল ব্যৱহাৰ কৰে। লাইভ সৰাসৰি বাৰ্তাই {ratchet} এলগৰিদম ব্যৱহাৰ কৰে, সেয়ে পিছত ফাদিল হোৱা কোনো কীয়ে ইতিমধ্যে পঠিওৱা বাৰ্তা খুলিব নোৱাৰে। জৰুৰীকালীন মচি পেলোৱাই এক ছেকেণ্ডতকৈ কম সময়ত সকলো কী আৰু বাৰ্তা ধ্বংস কৰে।",
  "home.about.body.internet":
    "আপুনি আৰু আপোনাৰ সম্পৰ্ক Bluetoothৰ পৰিসৰৰ বাহিৰত থাকিলে {nostr} ৰিলেসমূহে ইণ্টাৰনেট দলং হিচাপে কাম কৰে, {nip17} আৰ্হিৰ উপহাৰৰ দৰে মেৰিওৱা সৰাসৰি বাৰ্তা ব্যৱহাৰ কৰি, সেয়ে আপোনালোক দুয়োজন অনলাইন থাকিলেই মেশ্ব বিশ্বজুৰি বিস্তাৰিত হয়। iOS আৰু Android দুয়োটাতে {arti} ব্যৱহাৰ কৰি {tor} সমৰ্থন উপলব্ধ, Tor অৱৰোধ কৰা নেটৱৰ্কৰ বাবে {obfs4}, {snowflake} আৰু {webtunnel} ব্ৰিজৰ সৈতে।",
  "home.about.optional.title":
    "Airhop এপত আপুনি অন কৰিব পৰা কিছুমান ঐচ্ছিক সুবিধা আছে:",
  "home.about.optional.payments.label": "অফলাইন পৰিশোধ:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} প্ৰট'কল ব্যৱহাৰ কৰি মেশ্বৰ জৰিয়তে ধন পঠিয়াওক আৰু লাভ কৰক।",
  "home.about.body.compatible":
    "Airhop প্ৰট'কলৰ স্তৰত bitchat এপৰ সৈতে সুসংগত। একেটা মেশ্বত থকা এটা Airhop ডিভাইচ আৰু এটা bitchat ডিভাইচে স্বয়ংক্ৰিয়ভাৱে ইটোৱে সিটোক বিচাৰি পায় আৰু কোনো ছেটিং নকৰাকৈয়ে বাৰ্তা আদান-প্ৰদান কৰিব পাৰে।",

  "home.situations.eyebrow": "যেতিয়া আপোনাক লাগে",
  "home.situations.title": "যিদিনা নেটৱৰ্ক বন্ধ হৈ যায়, সেইদিনাৰ বাবে।",
  "home.situations.sub":
    "প্ৰাকৃতিক দুৰ্যোগ, ইণ্টাৰনেট বন্ধ, গণ প্ৰতিবাদ, বা পৰিসৰৰ বাহিৰত এটা সাধাৰণ সপ্তাহান্ত।",
  "home.situations.disaster.label": "দুৰ্যোগ",
  "home.situations.disaster.line":
    "টাৱাৰ বিকল। বিজ্ঞপ্তি ফলকৰ এটা বিজ্ঞপ্তি কাষেৰে যোৱা সকলোৰে ওচৰ পায়।",
  "home.situations.offgrid.label": "নেটৱৰ্কৰ বাহিৰত",
  "home.situations.offgrid.line":
    "পাহাৰীয়া বাটত দুদিন হ'ল। কালি শেষৰ ছিগনেল দণ্ডটোও নোহোৱা হ'ল।",
  "home.situations.protest.label": "প্ৰতিবাদ",
  "home.situations.protest.line":
    "প্ৰচাৰপত্ৰৰ এটা QR ক'ডে শোভাযাত্ৰাৰ বাবে এটা এনক্ৰিপ্ট কৰা চেনেল খোলে।",
  "home.situations.festival.label": "উৎসৱ",
  "home.situations.festival.line":
    "উৎসৱৰ পথাৰত ছিগনেল নাই। বাৰ্তাবোৰ অচিনাকি লোকৰ ফ'নৰ মাজেৰে ধাপে ধাপে আগবাঢ়ে।",

  "home.showcase.eyebrow": "এপটো চাওক",
  "home.showcase.title": "এটা সাধাৰণ মেছেঞ্জাৰ, অফলাইন।",
  "home.showcase.sub":
    "চেট, চেনেল, এটা ৱালেট আৰু এটা পৰিচয়। ওপৰত চিনাকি, তলত মেশ্বে কামটো কৰি থাকে।",
  "home.showcase.mesh.title": "মেশ্ব",
  "home.showcase.mesh.caption":
    "পৰিসৰৰ ভিতৰত থকা সকলো, কিমান ওচৰত আছে সেই অনুসৰি সজোৱা। কাকো আগতে যোগ কৰিব নালাগে।",
  "home.showcase.mesh.alt":
    "Airhop এপৰ মেশ্ব স্ক্ৰীণ, য'ত ছিগনেলৰ শক্তি অনুসৰি ৰেডাৰত সজোৱা ওচৰৰ চাৰিজন লোক দেখুওৱা হৈছে।",
  "home.showcase.chats.title": "চেট",
  "home.showcase.chats.caption":
    "সাধাৰণ কথা-বতৰা। প্ৰতিটো বাৰ্তা আগবঢ়াই দিয়া ফ'নবোৰে সেইটো খুলিব নোৱাৰে।",
  "home.showcase.chats.alt":
    "বিদ্যুৎ বিভ্ৰাটৰ সময়ত Airhop এপত এটা সৰাসৰি বাৰ্তাৰ কথা-বতৰা, তিনিটা ফ'নৰ মাজেৰে আগবঢ়াই দিয়া।",
  "home.showcase.channels.title": "চেনেল",
  "home.showcase.channels.caption":
    "এটা ব্লকৰ সমান সৰু বা এটা অঞ্চলৰ সমান বহল ৰাজহুৱা ৰুম, তাত থকা যিকোনো লোকৰ বাবে মুকলি।",
  "home.showcase.channels.alt":
    "Airhop এপৰ চেট স্ক্ৰীণ, য'ত এটা ব্লক, চুবুৰি, চহৰ আৰু অঞ্চলৰ বাবে সীমিত ৰাজহুৱা চেনেলৰ তালিকা আছে।",
  "home.showcase.wallet.title": "ৱালেট",
  "home.showcase.wallet.caption":
    "কোনো ফ'ন অনলাইন নোহোৱাকৈ Bluetoothৰ জৰিয়তে কাষৰ লোকজনক ecash দিয়ক।",
  "home.showcase.wallet.alt":
    "Airhop এপৰ ৱালেট স্ক্ৰীণ, য'ত Bluetoothৰ জৰিয়তে পঠিয়াব পৰা ecash বেলেঞ্চ দেখুওৱা হৈছে।",
  "home.showcase.identity.title": "পৰিচয়",
  "home.showcase.identity.caption":
    "চাইন আপ নাই, ফ'ন নম্বৰ নাই, ইমেইল নাই। কেৱল এটা কী, যিটো আপোনাৰ ফ'নতহে থাকে।",
  "home.showcase.identity.alt":
    "Airhop এপৰ প্ৰ'ফাইল স্ক্ৰীণ, য'ত কোনো একাউণ্ট নোহোৱাকৈ ডিভাইচতে সৃষ্টি কৰা পৰিচয় দেখুওৱা হৈছে।",

  "home.how.eyebrow": "ই কেনেকৈ কাম কৰে",
  "home.how.title": "মেশ্ব নিজে নিজে গঢ় লৈ উঠে।",
  "home.how.sub":
    "ওচৰৰ ন'ডবোৰে Bluetoothৰ জৰিয়তে নিজে নিজে মেৰামতি হোৱা এটা মেশ্ব গঢ়ে। ইণ্টাৰনেট থাকিলে Nostr ৰিলেসমূহে ইয়াক বিস্তাৰ কৰে, কাৰো নিয়ন্ত্ৰণত থকা আন্তঃগাঁথনি নোহোৱাকৈ।",
  "home.how.discover.title": "বিচাৰি পোৱা",
  "home.how.discover.line":
    "Airhop বা bitchat চলা ফ'নবোৰে Bluetoothৰ জৰিয়তে স্বয়ংক্ৰিয়ভাৱে ইটোৱে সিটোক বিচাৰি পায়। পেয়াৰিং নাই, ছেটআপ নাই।",
  "home.how.relay.title": "আগবঢ়োৱা",
  "home.how.relay.line":
    "এটা বাৰ্তা ফ'নৰ পৰা ফ'নলৈ ধাপে ধাপে যায়, সৰ্বাধিক 7টা ধাপলৈকে। মাজৰ ফ'নবোৰে কি কঢ়িয়াই নিছে কেতিয়াও দেখা নাপায়।",
  "home.how.reach.title": "আৰু দূৰলৈ",
  "home.how.reach.line":
    "ইণ্টাৰনেট থাকিলে Nostr ৰিলেসমূহে একেটা কথা-বতৰাকে আৰু দূৰলৈ কঢ়িয়াই নিয়ে, ইচ্ছা কৰিলে Tor নেটৱৰ্কৰ জৰিয়তে।",
  "home.how.diagram": "BLE মেশ্ব · স্থানীয় ডিভাইচৰ পৰা ডিভাইচলৈ নেটৱৰ্ক",
  "home.how.legend.node": "BLE মেশ্ব ন'ড (অফলাইন)",
  "home.how.legend.relay": "বহু-ধাপৰ আগবঢ়োৱা (Noise XX এনক্ৰিপ্ট কৰা)",
  "home.how.legend.bitchat": "একেটা মেশ্বত bitchat এপৰ সৈতে সুসংগত",
  "home.how.legend.nostr": "Nostr দলং (ইণ্টাৰনেট, অনলাইন থাকিলে)",

  "home.map.aria": "Nostr ৰিলেৰ অৱস্থান দেখুওৱা বিশ্বৰ মানচিত্ৰ",
  "home.map.summary": "Nostr দলং · বিশ্বৰ {locations} জুৰি {relays}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "ই কি কৰে",
  "home.features.title": "এটা প্ৰকৃত মেছেঞ্জাৰ, ডেমো নহয়।",
  "home.features.sub":
    "চেট, পৰিচয়, নেটৱৰ্কিং আৰু ধন। সকলোবোৰ ছিগনেল, একাউণ্ট বা মাজত কোনো নোহোৱাকৈ চলিবলৈ নিৰ্মিত।",

  "home.features.messaging.title": "বাৰ্তা আদান-প্ৰদান",
  "home.features.messaging.summary":
    "এটা মেছেঞ্জাৰত থকা সকলো, পিছফালে কোনো আন্তঃগাঁথনি নোহোৱাকৈ।",
  "home.features.messaging.dms.name": "ব্যক্তিগত সৰাসৰি বাৰ্তা",
  "home.features.messaging.dms.line":
    "এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰা, বাৰ্তা পোৱা আৰু পঢ়াৰ খবৰৰ সৈতে।",
  "home.features.messaging.groups.name": "ব্যক্তিগত চেনেল আৰু গোট",
  "home.features.messaging.groups.line":
    "ৰুমৰ বাবে আমন্ত্ৰণ লিংক, বা সৰ্বাধিক 64 জনৰ স্বাক্ষৰিত তালিকা।",
  "home.features.messaging.location.name": "ঠাইৰ চেনেল",
  "home.features.messaging.location.line":
    "এটা ঠাইৰ সৈতে জড়িত ৰুম, এটা ব্লকৰ পৰা এটা অঞ্চললৈকে।",
  "home.features.messaging.board.name": "বিজ্ঞপ্তি ফলক",
  "home.features.messaging.board.line":
    "এটা এলেকাত সৰ্বাধিক 7 দিনলৈ পিন কৰি ৰখা বিজ্ঞপ্তি।",
  "home.features.messaging.files.name": "ফট', ভিডিঅ' আৰু ফাইল",
  "home.features.messaging.files.line":
    "যিকোনো ফৰ্মেট, সৰ্বাধিক 1 MiB, ছিগনেলৰ প্ৰয়োজন নাই।",
  "home.features.messaging.notes.name": "ভইচ বাৰ্তা",
  "home.features.messaging.notes.line":
    "ৰেকৰ্ড কৰা অডিঅ', বাটৰ নিৰ্দেশনা টাইপ কৰাতকৈ দ্ৰুত।",
  "home.features.messaging.voice.name": "লাইভ কণ্ঠ আৰু ভিডিঅ'",
  "home.features.messaging.voice.line":
    "কথা ক'বলৈ মাইক টিপি ধৰক, বা পৰিসৰৰ ভিতৰত থকা যিকোনো লোকলৈ লাইভ ভিডিঅ' সম্প্ৰচাৰ কৰক।",
  "home.features.messaging.ring.name": "ঘণ্টি বজাওক",
  "home.features.messaging.ring.line":
    "ওচৰৰ সম্পৰ্ক এজনৰ ফ'নত ঘণ্টি বজাওক, যাতে তেওঁ নিজৰ বাৰ্তা চায়।",
  "home.features.messaging.forward.name": "ৰাখি থৈ আগবঢ়োৱা",
  "home.features.messaging.forward.line":
    "ছীল কৰি, তেওঁৰ ওচৰ নোপোৱালৈকে ওচৰৰ এটা ফ'নে কঢ়িয়াই নিয়ে।",

  "home.features.identity.title": "পৰিচয়",
  "home.features.identity.summary":
    "পঞ্জীয়ন কৰিবলগীয়া একো নাই, জব্দ কৰিবলগীয়া একো নাই।",
  "home.features.identity.keys.name": "কী-যোৰৰ পৰিচয়",
  "home.features.identity.keys.line": "এই ফ'নতে সৃষ্টি কৰা, OS কীচেইনত ৰখা।",
  "home.features.identity.names.name": "সহজে পঢ়িব পৰা নাম",
  "home.features.identity.names.line":
    "আপোনাৰ কীৰ পৰা উৎপন্ন, কেতিয়াও বাছি লোৱা বা পঞ্জীয়ন কৰা নহয়।",
  "home.features.identity.qr.name": "QR সম্পৰ্ক",
  "home.features.identity.qr.line": "এবাৰ স্কেন কৰিলেই তেওঁৰ নামেই নহয়, কীও আহে।",
  "home.features.identity.forward.name": "ফৰৱাৰ্ড ছিক্ৰেচি",
  "home.features.identity.forward.line":
    "ফাদিল হোৱা কীয়ে পুৰণি বাৰ্তা খুলিব নোৱাৰে।",
  "home.features.identity.move.name": "নতুন ফ'নলৈ স্থানান্তৰ",
  "home.features.identity.move.line":
    "চেট আৰু ৱালেট নতুন ফ'নলৈ যায়, তাৰ পিছত পুৰণি ফ'নটোৱে নিজকে মচি পেলায়।",
  "home.features.identity.panic.name": "জৰুৰীকালীন মচি পেলোৱা",
  "home.features.identity.panic.line":
    "এক ছেকেণ্ডতকৈ কম সময়ত প্ৰতিটো কী আৰু বাৰ্তা ধ্বংস।",

  "home.features.networking.title": "নেটৱৰ্কিং",
  "home.features.networking.summary": "ফ'নবোৰেই নেটৱৰ্ক।",
  "home.features.networking.mesh.name": "Bluetooth মেশ্ব",
  "home.features.networking.mesh.line":
    "ইণ্টাৰনেট নাই, ৰাউটাৰ নাই, মানুহৰ হাতত থকা ফ'নতে চলে।",
  "home.features.networking.hops.name": "বহু-ধাপৰ আগবঢ়োৱা",
  "home.features.networking.hops.line":
    "প্ৰতিটো ফ'নে বাৰ্তা আগবঢ়াই দিয়ে, সৰ্বাধিক 7টা ধাপলৈকে।",
  "home.features.networking.wifi.name": "Wi-Fi দ্ৰুত পথ",
  "home.features.networking.wifi.line":
    "দুটা Android বা দুটা iPhone ফ'নৰ মাজত দ্ৰুত স্থানান্তৰ।",
  "home.features.networking.lan.name": "স্থানীয় নেটৱৰ্ক",
  "home.features.networking.lan.line":
    "একেটা Wi-Fi বা হটস্পট, iPhone আৰু Android একেলগে।",
  "home.features.networking.bridge.name": "মেশ্ব দলং",
  "home.features.networking.bridge.line":
    "ইণ্টাৰনেটৰ জৰিয়তে আপোনাৰ ৰাজহুৱা চেটক পৰিসৰৰ বাহিৰত থকা লোকৰ সৈতে সংযোগ কৰে।",
  "home.features.networking.bitchat.name": "bitchat এপৰ সৈতে সুসংগত",
  "home.features.networking.bitchat.line":
    "দুয়োটা এপ কোনো ছেটআপ নোহোৱাকৈ একেটা মেশ্বত যোগ দিয়ে।",

  "home.features.internet.title": "ইণ্টাৰনেট",
  "home.features.internet.summary": "এটা সম্প্ৰসাৰণ, কেতিয়াও বাধ্যবাধকতা নহয়।",
  "home.features.internet.nostr.name": "Nostr বিকল্প",
  "home.features.internet.nostr.line":
    "সৰাসৰি বাৰ্তা আৰু ঠাইৰ চেনেল ৰেডিঅ'ৰ পৰিসৰৰ বাহিৰতো চলি থাকে।",
  "home.features.internet.relays.name": "জিঅ'-ৰিলে সন্ধান",
  "home.features.internet.relays.line":
    "300+ স্বতন্ত্ৰ ৰাজহুৱা ৰিলে, তাৰে এটাও আমাৰ নহয়।",
  "home.features.internet.gateway.name": "ইণ্টাৰনেট গেটৱে",
  "home.features.internet.gateway.line":
    "আপোনাৰ সংযোগ ধাৰ দিয়ক, যাতে ওচৰৰ অফলাইন ফ'ন এটাই ঠাইৰ চেনেললৈ যাব পাৰে।",
  "home.features.internet.tor.name": "Tor সংযোজন",
  "home.features.internet.tor.line":
    "দুয়োটা প্লেটফৰ্মত Tor নেটৱৰ্কৰ জৰিয়তে যায়, সেয়ে ৰিলেসমূহে আপোনাৰ IP ঠিকনা কেতিয়াও দেখা নাপায়।",

  "home.features.optional.title": "ঐচ্ছিক",
  "home.features.optional.summary": "ডিফ'ল্টভাৱে অফ। বিচাৰিলে অন।",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "কোনো ফ'ন অনলাইন নোহোৱাকৈ কাষৰ লোকজনক পৰিশোধ কৰক।",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning নেটৱৰ্কেৰে বিটকইনত টপ-আপ কৰক বা ধন উলিয়াওক।",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Nostr সম্পৰ্ক এজনক পৰিশোধ কৰক, তেওঁৰ কীত লক কৰা, যাতে কেৱল তেৱেঁহে খৰচ কৰিব পাৰে।",
  "home.features.optional.recovery.name": "ৱালেট পুনৰুদ্ধাৰ",
  "home.features.optional.recovery.line":
    "12টা শব্দই নতুন ফ'নত আপোনাৰ বেলেঞ্চ পুনৰ গঢ়ি তোলে।",

  "home.compare.eyebrow": "তুলনা",
  "home.compare.title": "অফলাইন, হাৰ্ডৱেৰ নালাগে, আৰু মুকলি।",
  "home.compare.sub":
    "ইয়াত থকা প্ৰতিটো এপ কিবা নহয় কিবাত ভাল। নেটৱৰ্ক নচলিলেও চলে কেৱল কেইটামানহে।",
  "home.compare.col.project": "প্ৰকল্প",
  "home.compare.col.transport": "সংযোগ মাধ্যম",
  "home.compare.col.encryption": "এনক্ৰিপশ্বন",
  "home.compare.col.offline": "অফলাইন চলে",
  "home.compare.col.hardware_free": "হাৰ্ডৱেৰ নালাগে",
  "home.compare.col.open_source": "মুক্ত উৎস",
  "home.compare.mark.yes": "হয়",
  "home.compare.mark.no": "নহয়",
  "home.compare.mark.partial": "আংশিক, ক্লায়েণ্ট মুক্ত উৎস, ছাৰ্ভাৰ নহয়",
  "home.compare.mark.partial_hint": "ক্লায়েণ্ট মুক্ত উৎস, ছাৰ্ভাৰ নহয়",
  "home.compare.transport.servers": "কেন্দ্ৰীভূত ছাৰ্ভাৰ",
  "home.compare.transport.onion": "অনিয়ন ৰাউটিং (ছাৰ্ভিচ ন'ড)",
  "home.compare.transport.nostr": "Nostr ৰিলে",
  "home.compare.transport.lora": "LoRa ৰেডিঅ'",
  "home.compare.transport.sub_ghz": "মালিকানাধীন sub-GHz ৰেডিঅ'",

  "home.explore.eyebrow": "মুকলি আৰু সৎ",
  "home.explore.title": "ইয়াৰ প্ৰতিটো দাবী পৰীক্ষা কৰিব পাৰি।",
  "home.explore.sub":
    "ক'ড, প্ৰট'কল আৰু পৰিকল্পনা ৰাজহুৱা। সীমাবদ্ধতাবোৰো। আমাৰ কথা মানি লোৱাৰ আগতে নিজেই পৰীক্ষা কৰি চাওক।",
  "home.explore.audit.chip": "অডিট বাকী",
  "home.explore.audit.headline":
    "Airhop এপৰ এতিয়ালৈকে কোনো বাহ্যিক সুৰক্ষা অডিট হোৱা নাই।",
  "home.explore.audit.body":
    "{headline} সকলো ক'ড ব্যক্তিগতভাৱে পৰ্যালোচনা কৰা হয় আৰু মুকলি কৰাৰ আগতে এটা {review} দ্বাৰাও পৰীক্ষা কৰোৱা হয়, আৰু ই ব্যৱহাৰ কৰা ক্ৰিপ্ট'গ্ৰাফিক লাইব্ৰেৰীটো Cure53 দ্বাৰা অডিট কৰা, কিন্তু সেয়া এপটোৰ নিজৰ আনুষ্ঠানিক অডিটৰ বিকল্প নহয়। {version} সংস্কৰণৰ বাবে এটা অডিটৰ পৰিকল্পনা আছে। তেতিয়ালৈকে সংবেদনশীল কামত ইয়াৰ ওপৰত নিৰ্ভৰ নকৰিব।",
  "home.explore.audit.link.review": "সুৰক্ষা পৰ্যালোচনা এজেণ্ট",
  "home.explore.source.title": "উৎস ক'ড",
  "home.explore.source.desc":
    "সকলো MIT অনুজ্ঞাপত্ৰৰ অধীনত GitHub পৃষ্ঠাত। সমস্যা, pull request আৰু আলোচনা মুকলি।",
  "home.explore.protocol.title": "প্ৰট'কলৰ বিৱৰণ",
  "home.explore.protocol.desc":
    "সঠিক ডাটা ফৰ্মেট, BLE UUID আৰু ধ্ৰুৱকসমূহ, bitchat এপৰ সৈতে একে।",
  "home.explore.architecture.title": "গাঁথনি",
  "home.explore.architecture.desc":
    "পঠিয়াওক টিপাৰ পৰা ৰেডিঅ'ৰ বাইটলৈকে সম্পূৰ্ণ কাৰিকৰী বিৱৰণ।",
  "home.explore.roadmap.title": "ৰোডমেপ",
  "home.explore.roadmap.desc":
    "v0.5.0 সংস্কৰণৰ পৰা v2.0.0 সংস্কৰণলৈকে লক্ষ্য, পৰিকল্পিত অডিট সমেত।",
  "home.explore.vision.title": "দৃষ্টিভংগী",
  "home.explore.vision.desc":
    "Airhop কিয় আছে, আৰু হেঁচাৰ মুখতো সলনি নোহোৱা নীতিসমূহ।",
  "home.explore.brand.title": "ব্ৰেণ্ড কিট",
  "home.explore.brand.desc":
    "পিক্সেল চৰাই, ৰং আৰু আখৰৰ মান, প্ৰেছৰ সামগ্ৰী আৰু মানক বিৱৰণ।",

  "home.contribute.eyebrow": "এই প্ৰকল্পক সমৰ্থন কৰক",
  "home.contribute.title": "স্বাধীন, আৰু মুকলিকৈ।",
  "home.contribute.sub":
    "কোনো বিনিয়োগকাৰী নাই, বিজ্ঞাপন নাই, আৰু কোনো মাচুলযুক্ত স্তৰ নাই। যিয়েই নহওক প্ৰতিটো সুবিধা বিনামূলীয়া হৈ থাকে, আৰু এই কামৰ পুঁজি যোগায় ইয়াক উপযোগী বুলি পোৱা লোকসকলে।",
  "home.contribute.sponsor.donate": "এবাৰ দান কৰক",
  "home.contribute.sponsor.github": "GitHub পৃষ্ঠাত স্পন্সৰ কৰক",

  "page.architecture.eyebrow": "নথিপত্ৰ",
  "page.architecture.title": "গাঁথনি",
  "page.architecture.toc": "এই পৃষ্ঠাত",

  "page.blog.title": "ব্লগ",
  "page.blog.meta": "নেটৱৰ্ক, এনক্ৰিপশ্বন, অফলাইন পৰিশোধ আৰু ৰেডিঅ'ৰ বিষয়ে লেখা।",
  "page.blog.back": "ব্লগলৈ উভতি যাওক",

  "page.faq.eyebrow": "প্ৰশ্নোত্তৰ",
  "page.faq.title": "সঘনাই সোধা প্ৰশ্ন",
  "page.faq.meta": "Airhop এপৰ বিষয়ে সাধাৰণ প্ৰশ্ন।",
  "page.faq.contact":
    "ইয়াত উত্তৰ নোপোৱা প্ৰশ্ন {email} ঠিকনালৈ পঠিয়াব পাৰে, বা {github} পৃষ্ঠাত আলোচনা আৰম্ভ কৰি সুধিব পাৰে।",

  "page.brand.eyebrow": "ব্ৰেণ্ড",
  "page.brand.title": "ব্ৰেণ্ড কিট",
  "page.brand.meta":
    "প্ৰবন্ধ, ষ্ট'ৰৰ তালিকা, বক্তৃতা বা README ফাইলত Airhop দেখুৱাবলৈ সামগ্ৰী আৰু নিয়ম। উল্লেখ আৰু প্ৰেছৰ বাবে বিনামূলীয়াকৈ ব্যৱহাৰ কৰিব পাৰি।",

  "page.legal.eyebrow": "আইনী",
  "page.privacy.title": "গোপনীয়তা নীতি",
  "page.terms.title": "সেৱাৰ চৰ্তাৱলী",

  "page.notfound.title": "পৃষ্ঠা পোৱা নগ'ল",
  "page.notfound.body": "আপুনি বিচৰা পৃষ্ঠাটো নাই বা আন ঠাইলৈ নিয়া হৈছে।",

  "page.english_only": "এই পৃষ্ঠাটো কেৱল ইংৰাজীত উপলব্ধ।",

  "seo.breadcrumb.home": "মূল পৃষ্ঠা",

  "seo.home.title": "Airhop — ব্যক্তিগত, অফলাইনতো চলা মেছেঞ্জাৰ",
  "seo.home.description":
    "iOS আৰু Android ফ'নৰ বাবে ব্যক্তিগত, ডিভাইচৰ পৰা ডিভাইচলৈ বাৰ্তা আদান-প্ৰদান। ইণ্টাৰনেট নাই, ছাৰ্ভাৰ নাই, একাউণ্ট নাই। যিকোনো ঠাইত Bluetooth মেশ্বৰ জৰিয়তে যোগাযোগ কৰক।",

  "seo.architecture.title": "গাঁথনি — Airhop",
  "seo.architecture.description":
    "Airhop কেনেকৈ কাম কৰে, আদিৰ পৰা অন্তলৈ: পৰিচয়, সংযোগ মাধ্যম বাছনি, Bluetooth মেশ্ব, এনক্ৰিপশ্বন, ইণ্টাৰনেট স্তৰ, Tor, অফলাইন ecash, আৰু bitchat সুসংগত ডাটা ফৰ্মেট।",
  "seo.architecture.breadcrumb": "গাঁথনি",
  "seo.architecture.headline": "Airhop এপৰ গাঁথনি",
  "seo.architecture.summary":
    "Airhop এপৰ সম্পূৰ্ণ কাৰিকৰী বিৱৰণ: পৰিচয়, সংযোগ মাধ্যম, Bluetooth মেশ্ব, এনক্ৰিপশ্বন, Nostr ইণ্টাৰনেট স্তৰ, Tor, Cashu ৱালেট আৰু ডাটা ফৰ্মেট।",

  "seo.blog.title": "ব্লগ — Airhop",
  "seo.faq.title": "সঘনাই সোধা প্ৰশ্ন — Airhop",
  "seo.faq.description":
    "Airhop এপৰ Bluetooth মেশ্ব বাৰ্তা, এনক্ৰিপশ্বন, অফলাইন পৰিশোধ, Nostr ইণ্টাৰনেট স্তৰ আৰু bitchat সুসংগতিৰ বিষয়ে উত্তৰ।",
  "seo.faq.breadcrumb": "প্ৰশ্নোত্তৰ",

  "seo.brand.title": "ব্ৰেণ্ড কিট — Airhop",
  "seo.brand.description":
    "Airhop ব্ৰেণ্ড কিট: পিক্সেল চৰাইৰ চিহ্ন, ৱৰ্ডমাৰ্ক, ৰং আৰু আখৰৰ মান, প্ৰেছৰ সামগ্ৰী আৰু মানক বিৱৰণ।",
  "seo.brand.breadcrumb": "ব্ৰেণ্ড কিট",

  "seo.privacy.title": "গোপনীয়তা নীতি — Airhop",
  "seo.privacy.description":
    "Airhop এপে ডাটা কেনেকৈ চম্ভালে: কোনো একাউণ্ট নাই, ছাৰ্ভাৰ নাই, ট্ৰেকিং নাই। আপোনাৰ পৰিচয় আৰু বাৰ্তা আপোনাৰ ডিভাইচতে থাকে।",
  "seo.privacy.breadcrumb": "গোপনীয়তা নীতি",

  "seo.terms.title": "সেৱাৰ চৰ্তাৱলী — Airhop",
  "seo.terms.description": "Airhop এপ আৰু ৱেবছাইট ব্যৱহাৰৰ চৰ্তাৱলী।",
  "seo.terms.breadcrumb": "সেৱাৰ চৰ্তাৱলী",

  "seo.notfound.title": "পৃষ্ঠা পোৱা নগ'ল — Airhop",
  "seo.notfound.description": "আপুনি বিচৰা পৃষ্ঠাটো নাই বা আন ঠাইলৈ নিয়া হৈছে।",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count}টা ৰিলে",
    other: "{count}টা ৰিলে",
  },
  "home.map.locations": {
    one: "{count}টা ঠাই",
    other: "{count}টা ঠাই",
  },
};

export const locale: Locale = { strings, plurals };

import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "بېرته کور پاڼې ته",
  "common.last_updated": "وروستی ځل تازه شوی: {date}",
  "common.swipe": "د نورو کتلو لپاره ګوته ښویه کړئ",

  "nav.aria": "اصلي لارښود",
  "nav.home": "د Airhop کور پاڼه",
  "nav.skip": "منځپانګې ته ورشئ",
  "nav.architecture": "جوړښت",
  "nav.whitepaper": "سپینه پاڼه",
  "nav.faq": "عامې پوښتنې",

  "footer.aria": "د پاڼې لاندینۍ برخه",
  "footer.tagline": "خصوصي مېش پیغام رسونه",
  "footer.group.download": "ډاونلوډ",
  "footer.group.resources": "سرچینې",
  "footer.group.social": "ټولنیزې شبکې",
  "footer.group.legal": "حقوقي",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "جوړښت",
  "footer.link.brand": "د برانډ کټ",
  "footer.link.blog": "بلاګ",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "د کارونې شرایط",
  "footer.link.privacy": "د محرمیت تګلاره",
  "footer.link.license": "د پروژې لایسنس",
  "footer.credit": "© د {author} لخوا په {heart} جوړ شوی",

  "settings.language.label": "ژبه",
  "settings.language.suggestion": "دا پاڼه په پښتو وګورئ",
  "settings.language.dismiss": "لرې کړئ",
  "settings.theme.group": "د رنګ بڼه",
  "settings.theme.light": "روښانه بڼه",
  "settings.theme.dark": "تیاره بڼه",

  "home.hero.release": "وروستۍ نسخه",
  "home.hero.title": "پیغام رسونه چې بې انټرنېټه کار کوي.",
  "home.hero.body":
    "نږدې تلیفونونه د Bluetooth مېش جوړوي او ستاسو پیغامونه، له سره تر پایه کوډ شوي، تېروي. {no_servers}، {no_accounts}، {no_tracking}.",
  "home.hero.body.no_servers": "سرور نشته",
  "home.hero.body.no_accounts": "حساب نشته",
  "home.hero.body.no_tracking": "تعقیب نشته",
  "home.hero.download": "اپ ډاونلوډ کړئ",
  "home.hero.group.mobile": "ګرځنده",
  "home.hero.group.other": "نور",
  "home.hero.option.zapstore": "په Nostr لاسلیک شوی",
  "home.hero.option.apk": "مستقیم ډاونلوډ",
  "home.hero.option.soon": "ژر راځي",
  "home.hero.option.relay": "تېرونکې وسیله",
  "home.hero.badges":
    "د MIT لایسنس · وړیا او خلاصه سرچینه · له bitchat سره کار کوي",

  "home.about.eyebrow": "Airhop څه دی",
  "home.about.title": "ډېری اپونه په یوه مرکزي سرور پورې تړلي دي.",
  "home.about.sub":
    "سرور څارل کېدای، بندېدای یا پرې بندیز لګېدای شي. Airhop سرور نه لري، نو نه کوم شرکت شته چې فشار پرې راوړل شي او نه کوم خدمت چې بند شي.",
  "home.about.card": "تخنیکي کتنه",
  "home.about.link.mesh": "Bluetooth Low Energy مېش",
  "home.about.link.wire_protocol": "د لېږد پروتوکول",
  "home.about.link.security_model": "امنیتي ماډل",
  "home.about.body.built":
    "Airhop د خلاصې سرچینې یو څو پلیټفارمه اپ دی چې د {mesh} له لارې کوډ شوې کس په کس پیغام رسونه برابروي. دا د {bitchat} پر بنسټ جوړ شوی او د هغه {wire_protocol} او {security_model} کاروي. بې له هېڅ انټرنېټي نښلېدنې کار کوي، او پیغامونه په خپله له نږدې وسیلو تېرېږي (په ودانۍ کې دننه هر پړاو نږدې 30 تر 50 متره، په خلاصه فضا کې لا لرې)، تر 7 پړاوه پورې.",
  "home.about.body.identity":
    "ستاسو هویت د {ed25519} کیلي جوړه ده چې ستاسو په وسیله جوړېږي او په {ios_keychain} یا {android_keystore} کې ساتل کېږي. نه حساب شته، نه نوم لیکنه، او نه داسې څه چې کوم سرور ته ورسېږي، نو د اپ په ړنګولو هېڅ داسې څه نه پاتې کېږي چې تاسو پورې وتړل شي.",
  "home.about.body.crypto":
    "هره ناسته د تصدیق شوي لاس ورکولو لپاره د {noise} پروتوکول کاروي. ژوندي خصوصي پیغامونه د {ratchet} الګوریتم کاروي، نو که وروسته کومه کیلي افشا شي، مخکې لېږل شوي پیغامونه پرې نه شي خلاصېدای. بېړنۍ پاکونه ټولې کیلي او پیغامونه له یوې ثانیې په کمه موده کې له منځه وړي.",
  "home.about.body.internet":
    "کله چې تاسو او ستاسو اړیکه د Bluetooth له حد څخه بهر یاست، د {nostr} ریلې‌ګانې د انټرنېټي پل کار کوي او د {nip17} په بڼه پېچل شوي خصوصي پیغامونه کاروي، نو تر هغو چې دواړه آنلاین یاست، مېش په ټوله نړۍ کې غځېږي. د {tor} ملاتړ په iOS او Android دواړو کې د {arti} له لارې شته، د {obfs4}، {snowflake} او {webtunnel} پلونو سره، د هغو شبکو لپاره چې Tor بندوي.",
  "home.about.optional.title":
    "Airhop اختیاري ځانګړتیاوې لري چې تاسو یې فعالولای شئ:",
  "home.about.optional.payments.label": "آفلاین تادیې:",
  "home.about.optional.payments.body":
    "د {cashu} {ecash} پروتوکول په کارولو د مېش له لارې پیسې ولېږئ او ترلاسه یې کړئ.",
  "home.about.body.compatible":
    "Airhop له bitchat سره د لېږد پروتوکول په کچه سمون لري. په یوه مېش کې یوه Airhop وسیله او یوه bitchat وسیله په خپله یو بل پیدا کوي او بې له هېڅ تنظیم پیغامونه تبادله کولای شي.",

  "home.situations.eyebrow": "کله چې اړتیا ورته لرئ",
  "home.situations.title": "د هغې ورځې لپاره چې شبکه پرېوځي.",
  "home.situations.sub":
    "طبیعي پېښې، د انټرنېټ بندېدل، پراخ لاریونونه، یا له پوښښ بهر یوه عادي اونۍ پای.",
  "home.situations.disaster.label": "ناورین",
  "home.situations.disaster.line":
    "برجونه پرېوتي دي. پر تختې یو اعلان هر هغه چا ته رسېږي چې ترې تېرېږي.",
  "home.situations.offgrid.label": "له شبکې لرې",
  "home.situations.offgrid.line":
    "په لار کې دوه ورځې. د سیګنال وروستۍ کرښه پرون ورکه شوه.",
  "home.situations.protest.label": "لاریون",
  "home.situations.protest.line":
    "د اعلامیې پر مخ یو QR کوډ د لاریون لپاره کوډ شوی چینل پرانیزي.",
  "home.situations.festival.label": "فستیوال",
  "home.situations.festival.line":
    "په میدان کې سیګنال نشته. پیغامونه د ناآشنا خلکو له تلیفونونو تېرېږي.",

  "home.showcase.eyebrow": "اپ وګورئ",
  "home.showcase.title": "یو عادي پیغام رسان، آفلاین.",
  "home.showcase.sub":
    "چټونه، چینلونه، بټوه او هویت. له باندې آشنا، او لاندې یې مېش چې کار کوي.",
  "home.showcase.mesh.title": "مېش",
  "home.showcase.mesh.caption":
    "هر څوک چې په حد کې دی، د نږدېوالي له مخې ځای پر ځای شوی. اړتیا نشته چې څوک مخکې ورزیات کړئ.",
  "home.showcase.mesh.alt":
    "د Airhop اپ د مېش سکرین، چې څلور نږدې وسیلې د سیګنال د ځواک له مخې پر رادار ښيي.",
  "home.showcase.chats.title": "چټونه",
  "home.showcase.chats.caption":
    "عادي خبرې اترې. هغه تلیفونونه چې هر پیغام تېروي، خلاصولای یې نه شي.",
  "home.showcase.chats.alt":
    "د برېښنا د بندېدو پر مهال په Airhop کې یو خصوصي چټ، چې له درېیو تلیفونونو تېر شوی.",
  "home.showcase.channels.title": "چینلونه",
  "home.showcase.channels.caption":
    "عامې خونې، د یوې کوڅې په اندازه کوچنۍ یا د یوې سیمې په اندازه پراخې، هر هغه چا ته خلاصې چې هلته وي.",
  "home.showcase.channels.alt":
    "د Airhop اپ د چټونو سکرین، چې په کوڅه، ګاونډ، ښار او سیمه پورې محدود عام چینلونه ښيي.",
  "home.showcase.wallet.title": "بټوه",
  "home.showcase.wallet.caption":
    "تر څنګ ولاړ کس ته د Bluetooth له لارې ecash ورکړئ، پرته له دې چې کوم تلیفون آنلاین وي.",
  "home.showcase.wallet.alt":
    "د Airhop اپ د بټوې سکرین، چې د ecash موجودي ښيي چې د Bluetooth له لارې لېږل کېدای شي.",
  "home.showcase.identity.title": "هویت",
  "home.showcase.identity.caption":
    "نه نوم لیکنه، نه د تلیفون شمېره، نه برېښنالیک. یوازې یوه کیلي چې یوازې ستاسو په تلیفون کې ده.",
  "home.showcase.identity.alt":
    "د Airhop اپ د پروفایل سکرین، چې په وسیله جوړ شوی هویت پرته له حساب ښيي.",

  "home.how.eyebrow": "څنګه کار کوي",
  "home.how.title": "مېش په خپله جوړېږي.",
  "home.how.sub":
    "نږدې وسیلې د Bluetooth له لارې ځان رغوونکی مېش جوړوي. کله چې انټرنېټ وي، د Nostr ریلې‌ګانې یې غځوي، پرته له داسې زیربنا چې د چا په واک کې وي.",
  "home.how.discover.title": "موندل",
  "home.how.discover.line":
    "هغه تلیفونونه چې Airhop یا bitchat چلوي، د Bluetooth له لارې په خپله یو بل پیدا کوي. نه جوړه کول، نه تنظیم.",
  "home.how.relay.title": "تېرول",
  "home.how.relay.line":
    "پیغام له یوه تلیفون بل ته ځي، تر 7 پړاوه پورې. منځني تلیفونونه هېڅکله نه ویني چې څه وړي.",
  "home.how.reach.title": "لا لرې رسېدل",
  "home.how.reach.line":
    "کله چې انټرنېټ وي، د Nostr ریلې‌ګانې همدا خبرې اترې لا لرې وړي، که وغواړئ د Tor له لارې.",
  "home.how.diagram": "BLE مېش · ځایي کس په کس شبکه",
  "home.how.legend.node": "د BLE مېش وسیله (آفلاین)",
  "home.how.legend.relay": "څو پړاوه تېرول (په Noise XX کوډ شوی)",
  "home.how.legend.bitchat": "په همدې مېش کې له bitchat سره سمون",
  "home.how.legend.nostr": "د Nostr پل (انټرنېټ، کله چې آنلاین وي)",

  "home.map.aria": "د نړۍ نقشه چې د Nostr ریلې‌ګانو ځایونه ښيي",
  "home.map.summary": "د Nostr پل · {relays} په {locations} کې، په ټوله نړۍ کې",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}، {relays}",

  "home.features.eyebrow": "څه کوي",
  "home.features.title": "رښتینی پیغام رسان، نه نمایشي نمونه.",
  "home.features.sub":
    "چټ، هویت، شبکه او پیسې. ټول داسې جوړ شوي چې بې سیګنال، بې حساب او بې منځګړي کار وکړي.",

  "home.features.messaging.title": "پیغام رسونه",
  "home.features.messaging.summary":
    "هر څه چې یو پیغام رسان یې لري، پرته له کومې زیربنا.",
  "home.features.messaging.dms.name": "خصوصي پیغامونه",
  "home.features.messaging.dms.line":
    "له سره تر پایه کوډ شوي، د رسېدو او لوستلو له رسیدونو سره.",
  "home.features.messaging.groups.name": "خصوصي چینلونه او ډلې",
  "home.features.messaging.groups.line":
    "د یوې خونې لپاره د بلنې لینکونه، یا تر 64 کسانو پورې لاسلیک شوی لېست.",
  "home.features.messaging.location.name": "د موقعیت چینلونه",
  "home.features.messaging.location.line":
    "له یوه ځای سره تړلې خونې، له یوې کوڅې تر یوې سیمې.",
  "home.features.messaging.board.name": "د اعلانونو تخته",
  "home.features.messaging.board.line":
    "اعلانونه چې تر 7 ورځو پورې په یوه ساحه کې پن پاتې کېږي.",
  "home.features.messaging.files.name": "عکسونه، ویډیو او فایلونه",
  "home.features.messaging.files.line":
    "هره بڼه، تر 1 MiB پورې، پرته له سیګنال.",
  "home.features.messaging.notes.name": "غږیز پیغامونه",
  "home.features.messaging.notes.line":
    "ثبت شوی غږ، د لارښوونو له ټایپ کولو چټک.",
  "home.features.messaging.voice.name": "ژوندی غږ او ویډیو",
  "home.features.messaging.voice.line":
    "د خبرو لپاره پر مایک ګوته ونیسئ، یا ژوندۍ ویډیو خپره کړئ، په حد کې هر چا ته.",
  "home.features.messaging.ring.name": "زنګ",
  "home.features.messaging.ring.line":
    "د نږدې اړیکې تلیفون ته زنګ ولېږئ چې خپل پیغامونه وګوري.",
  "home.features.messaging.forward.name": "ساتل او وړل",
  "home.features.messaging.forward.line":
    "مهر شوی او د یوه نږدې تلیفون له خوا وړل کېږي، تر هغه وخته چې دوی ته ورسېږي.",

  "home.features.identity.title": "هویت",
  "home.features.identity.summary": "نه نوم لیکنه، نه څه چې ونیول شي.",
  "home.features.identity.keys.name": "د کیلي جوړې هویت",
  "home.features.identity.keys.line":
    "په همدې تلیفون جوړ شوی، د سیسټم د کیلیو په خوندي ځای کې ساتل شوی.",
  "home.features.identity.names.name": "د لوستلو وړ نومونه",
  "home.features.identity.names.line":
    "له ستاسو کیلي اخیستل شوي، هېڅکله نه ټاکل کېږي او نه ثبتېږي.",
  "home.features.identity.qr.name": "QR اړیکې",
  "home.features.identity.qr.line":
    "یو سکن د هغوی کیلي راوړي، نه یوازې نوم یې.",
  "home.features.identity.forward.name": "د مخکېنیو پیغامونو خوندیتوب",
  "home.features.identity.forward.line":
    "افشا شوې کیلي پخواني پیغامونه نه شي خلاصولای.",
  "home.features.identity.move.name": "نوي تلیفون ته لېږد",
  "home.features.identity.move.line":
    "چټونه او بټوه لېږدول کېږي، بیا زوړ تلیفون ځان پاکوي.",
  "home.features.identity.panic.name": "بېړنۍ پاکونه",
  "home.features.identity.panic.line":
    "هره کیلي او هر پیغام له یوې ثانیې په کمه موده کې له منځه ځي.",

  "home.features.networking.title": "شبکه",
  "home.features.networking.summary": "تلیفونونه پخپله شبکه دي.",
  "home.features.networking.mesh.name": "Bluetooth مېش",
  "home.features.networking.mesh.line":
    "نه انټرنېټ، نه روټر، په هغو تلیفونونو چې خلک یې دمخه لري.",
  "home.features.networking.hops.name": "څو پړاوه تېرول",
  "home.features.networking.hops.line":
    "هر تلیفون پیغامونه وړاندې تېروي، تر 7 پړاوه پورې.",
  "home.features.networking.wifi.name": "د Wi-Fi چټکه لار",
  "home.features.networking.wifi.line":
    "د دوو Android یا دوو iPhone ترمنځ چټک لېږد.",
  "home.features.networking.lan.name": "ځایي شبکه",
  "home.features.networking.lan.line":
    "ګډ Wi-Fi یا هاټسپاټ، iPhone او Android یوځای.",
  "home.features.networking.bridge.name": "د مېش پل",
  "home.features.networking.bridge.line":
    "ستاسو عام چټ د انټرنېټ له لارې له هغې ډلې سره نښلوي چې له حد بهر ده.",
  "home.features.networking.bitchat.name": "له bitchat سره سمون",
  "home.features.networking.bitchat.line":
    "دواړه اپونه بې له تنظیم یوه مېش ته ورګډېږي.",

  "home.features.internet.title": "انټرنېټ",
  "home.features.internet.summary": "یوه غځونه، هېڅکله اړتیا نه.",
  "home.features.internet.nostr.name": "Nostr ته اوښتل",
  "home.features.internet.nostr.line":
    "خصوصي پیغامونه او د موقعیت چینلونه د راډیو له حد هاخوا هم روان پاتې کېږي.",
  "home.features.internet.relays.name": "د جغرافیايي ریلې‌ګانو موندل",
  "home.features.internet.relays.line":
    "300+ خپلواکې عامې ریلې‌ګانې، چې یوه هم زموږ نه ده.",
  "home.features.internet.gateway.name": "د انټرنېټ دروازه",
  "home.features.internet.gateway.line":
    "خپله نښلېدنه پور ورکړئ چې یو نږدې آفلاین تلیفون د موقعیت چینلونو ته ورسېږي.",
  "home.features.internet.tor.name": "د Tor ملاتړ",
  "home.features.internet.tor.line":
    "په دواړو پلېټفارمونو د Tor له لارې ځي، نو ریلې‌ګانې هېڅکله ستاسو IP نه ویني.",

  "home.features.optional.title": "اختیاري",
  "home.features.optional.summary": "په اصلي حالت کې بند. کله چې وغواړئ، فعال.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "تر څنګ کس ته پیسې ورکړئ، پرته له دې چې کوم تلیفون آنلاین وي.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "د Lightning شبکې له لارې په بټ کوین پیسې ورزیاتې کړئ یا یې وباسئ.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "د Nostr یوې اړیکې ته پیسې ورکړئ، د هغې په کیلي قفل شوې چې یوازې هغه یې لګولای شي.",
  "home.features.optional.recovery.name": "د بټوې بیارغونه",
  "home.features.optional.recovery.line":
    "12 کلمې ستاسو موجودي په نوي تلیفون کې بېرته جوړوي.",

  "home.compare.eyebrow": "پرتله",
  "home.compare.title": "آفلاین، بې اضافي وسایلو، او خلاص.",
  "home.compare.sub":
    "دلته هر اپ په یو څه کې ښه دی. یوازې ځینې یې هغه وخت هم کار کوي چې شبکه کار نه کوي.",
  "home.compare.col.project": "پروژه",
  "home.compare.col.transport": "د لېږد لار",
  "home.compare.col.encryption": "کوډ کول",
  "home.compare.col.offline": "آفلاین کار",
  "home.compare.col.hardware_free": "بې اضافي وسایلو",
  "home.compare.col.open_source": "خلاصه سرچینه",
  "home.compare.mark.yes": "هو",
  "home.compare.mark.no": "نه",
  "home.compare.mark.partial": "نیمګړی، کلاینټونه خلاصه سرچینه دي، سرورونه نه",
  "home.compare.mark.partial_hint": "کلاینټونه خلاصه سرچینه دي، سرورونه نه",
  "home.compare.transport.servers": "مرکزي سرورونه",
  "home.compare.transport.onion": "پیازي لار (د خدمت وسیلې)",
  "home.compare.transport.nostr": "د Nostr ریلې‌ګانې",
  "home.compare.transport.lora": "LoRa راډیو",
  "home.compare.transport.sub_ghz": "د شرکت ځانګړې sub-GHz راډیو",

  "home.explore.eyebrow": "خلاص او رښتینی",
  "home.explore.title": "دلته هره ادعا د کتنې وړ ده.",
  "home.explore.sub":
    "کوډ، پروتوکول او پلانونه عام دي. محدودیتونه هم. مخکې له دې چې زموږ خبره ومنئ، پخپله یې وګورئ.",
  "home.explore.audit.chip": "پلټنه پاتې ده",
  "home.explore.audit.headline":
    "د Airhop تر اوسه بهرنۍ امنیتي پلټنه نه ده شوې.",
  "home.explore.audit.body":
    "{headline} ټول کوډ په شخصي توګه کتل کېږي او له خپرېدو مخکې د {review} له لارې تېرېږي، او هغه کریپټوګرافیک کتابتون چې کاروي یې د Cure53 لخوا پلټل شوی، خو دا د پخپله اپ د رسمي پلټنې ځای نه نیسي. یوه پلټنه د {version} لپاره پلان شوې. تر هغه وخته د حساسو کارونو لپاره پرې تکیه مه کوئ.",
  "home.explore.audit.link.review": "د امنیتي کتنې اجنټ",
  "home.explore.source.title": "سرچینه کوډ",
  "home.explore.source.desc":
    "ټول څه په GitHub کې د MIT لایسنس لاندې. ستونزې، pull request او بحثونه خلاص دي.",
  "home.explore.protocol.title": "د پروتوکول مشخصات",
  "home.explore.protocol.desc":
    "د لېږد دقیقه بڼه، د BLE UUID او ثابتونه، له bitchat سره شریک.",
  "home.explore.architecture.title": "جوړښت",
  "home.explore.architecture.desc":
    "بشپړ تخنیکي تشریح، د لېږلو له ټک نیولې تر راډیو پورې بایټونو.",
  "home.explore.roadmap.title": "د کار نقشه",
  "home.explore.roadmap.desc":
    "د نسخو موخې له v0.5.0 تر v2.0.0، پلان شوې پلټنه هم پکې.",
  "home.explore.vision.title": "لید",
  "home.explore.vision.desc":
    "Airhop ولې شته، او هغه اصول چې تر فشار لاندې نه بدلېږي.",
  "home.explore.brand.title": "د برانډ کټ",
  "home.explore.brand.desc":
    "پیکسلي مرغۍ، د رنګ او ټایپ ټوکنونه، د رسنیو توکي او چمتو متن.",

  "home.contribute.eyebrow": "له دې پروژې ملاتړ وکړئ",
  "home.contribute.title": "خپلواک، او په ښکاره.",
  "home.contribute.sub":
    "نه پانګه اچوونکي شته، نه تبلیغات، نه پیسې لرونکې کچه. هره ځانګړتیا په هر حال وړیا پاتې کېږي، او دا کار هغه خلک تمویلوي چې ګټور یې ګڼي.",
  "home.contribute.sponsor.donate": "یو ځل مرسته وکړئ",
  "home.contribute.sponsor.github": "په GitHub ملاتړ وکړئ",

  "page.architecture.eyebrow": "اسناد",
  "page.architecture.title": "جوړښت",
  "page.architecture.toc": "په دې پاڼه کې",

  "page.blog.title": "بلاګ",
  "page.blog.meta": "د شبکو، کوډ کولو، آفلاین تادیو او راډیو په اړه لیکنې.",
  "page.blog.back": "بېرته بلاګ ته",

  "page.faq.eyebrow": "عامې پوښتنې",
  "page.faq.title": "ډېرې پوښتل کېدونکې پوښتنې",
  "page.faq.meta": "د Airhop په اړه عامې پوښتنې.",
  "page.faq.contact":
    "هغه پوښتنې چې دلته یې ځواب نه دی ورکړل شوی {email} ته لېږلای شئ، یا یې په {github} کې د یوه بحث په پرانیستلو مطرح کړئ.",

  "page.brand.eyebrow": "برانډ",
  "page.brand.title": "د برانډ کټ",
  "page.brand.meta":
    "په یوه مقاله، د پلورنځي پاڼه، وینا یا README کې د Airhop د راوړلو لپاره توکي او قواعد. د حوالې او رسنیو لپاره وړیا.",

  "page.legal.eyebrow": "حقوقي",
  "page.privacy.title": "د محرمیت تګلاره",
  "page.terms.title": "د کارونې شرایط",

  "page.notfound.title": "پاڼه ونه موندل شوه",
  "page.notfound.body":
    "هغه پاڼه چې تاسو یې لټوئ نشته یا بل ځای ته لېږدول شوې.",

  "page.english_only": "دا پاڼه یوازې په انګلیسي کې شته.",

  "seo.breadcrumb.home": "کور",

  "seo.home.title": "Airhop — خصوصي پیغام رسان چې بې انټرنېټه کار کوي",
  "seo.home.description":
    "د iOS او Android لپاره خصوصي کس په کس پیغام رسونه. نه انټرنېټ، نه سرورونه، نه حسابونه. هر چېرې د Bluetooth مېش له لارې پیغامونه ولېږئ.",

  "seo.architecture.title": "جوړښت — Airhop",
  "seo.architecture.description":
    "Airhop له پورته تر لاندې څنګه کار کوي: هویت، د لېږد لارې ټاکنه، Bluetooth مېش، کوډ کول، د انټرنېټ پوړ، Tor، آفلاین ecash، او له bitchat سره سمه د لېږد بڼه.",
  "seo.architecture.breadcrumb": "جوړښت",
  "seo.architecture.headline": "د Airhop جوړښت",
  "seo.architecture.summary":
    "د Airhop بشپړ تخنیکي تشریح: هویت، د لېږد لارې، Bluetooth مېش، کوډ کول، د Nostr انټرنېټي پوړ، Tor، د Cashu بټوه، او د لېږد بڼه.",

  "seo.blog.title": "بلاګ — Airhop",
  "seo.faq.title": "ډېرې پوښتل کېدونکې پوښتنې — Airhop",
  "seo.faq.description":
    "د Airhop د Bluetooth مېش پیغام رسونې، کوډ کولو، آفلاین تادیو، د Nostr انټرنېټي پوړ او له bitchat سره د سمون په اړه ځوابونه.",
  "seo.faq.breadcrumb": "عامې پوښتنې",

  "seo.brand.title": "د برانډ کټ — Airhop",
  "seo.brand.description":
    "د Airhop د برانډ کټ: د پیکسلي مرغۍ نښه، لیکلی لوګو، د رنګ او ټایپ ټوکنونه، د رسنیو توکي او چمتو متن.",
  "seo.brand.breadcrumb": "د برانډ کټ",

  "seo.privacy.title": "د محرمیت تګلاره — Airhop",
  "seo.privacy.description":
    "Airhop له معلوماتو سره څنګه چلند کوي: نه حسابونه، نه سرورونه، نه تعقیب. ستاسو هویت او پیغامونه ستاسو په وسیله کې پاتې کېږي.",
  "seo.privacy.breadcrumb": "د محرمیت تګلاره",

  "seo.terms.title": "د کارونې شرایط — Airhop",
  "seo.terms.description": "د Airhop اپ او وېب پاڼې د کارونې شرایط.",
  "seo.terms.breadcrumb": "د کارونې شرایط",

  "seo.notfound.title": "پاڼه ونه موندل شوه — Airhop",
  "seo.notfound.description":
    "هغه پاڼه چې تاسو یې لټوئ نشته یا بل ځای ته لېږدول شوې.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} ریلې",
    other: "{count} ریلې‌ګانې",
  },
  "home.map.locations": {
    one: "{count} ځای",
    other: "{count} ځایونه",
  },
};

export const locale: Locale = { strings, plurals };

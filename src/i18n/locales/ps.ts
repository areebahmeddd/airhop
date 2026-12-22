// ps: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "شاته",
  "common.close": "بند کړئ",
  "common.cancel": "لغوه کړئ",
  "common.ok": "سمه ده",
  "common.done": "بشپړ",
  "common.continue": "دوام ورکړئ",
  "common.try_again": "بیا هڅه وکړئ",
  "common.camera_failed": "کمره پرانیستل نه شوه",
  "common.add": "ورزیات کړئ",
  "common.remove": "لرې کړئ",
  "common.delete": "ړنګ کړئ",
  "common.copy": "کاپي کړئ",
  "common.copied": "کاپي شو",
  "common.share": "شریک کړئ",
  "common.settings": "تنظیمات",
  "common.on": "فعال",
  "common.off": "بند",

  // ---- Dates ----
  "format.today": "نن",
  "format.yesterday": "پرون",
  "format.just_now": "همدا اوس",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "چټونه",
  "nav.tab.mesh": "مېش",
  "nav.tab.wallet": "بټوه",
  "nav.tab.profile": "تاسو",
  "a11y.tab.new_peers": "{label}، نږدې یو نوی کس",
  "nav.notifications": "خبرتیاوې",
  "chat.subtab.channels": "چینلونه",
  "chat.subtab.direct": "خصوصي",
  "chat.subtab.dms": "خصوصي پیغامونه",
  "chat.search.placeholder": "په چټونو کې لټون…",
  "chat.search.a11y": "په چټونو او پیغامونو کې ولټوئ",
  "chat.search.close": "لټون بند کړئ",
  "chat.search.clear": "لټون پاک کړئ",
  "chat.filter.a11y": "چټونه فلټر کړئ",
  "chat.filter.all": "ټول",
  "chat.filter.unread": "نالوستي",
  "chat.filter.groups": "ډلې",
  "chat.filter.verified": "تصدیق شوي",
  "chat.filter.nearby": "نږدې",
  "chat.filter.private": "خصوصي چینلونه",
  "chat.filter.none": "له دې فلټر سره هېڅ چټ سمون نه لري",
  "mesh.view.radar": "د رادار بڼه",
  "mesh.view.list": "د لېست بڼه",
  "mesh.view.radar_short": "رادار",
  "mesh.view.list_short": "لېست",

  // ---- Legal document names ----
  "legal.last_updated": "وروستی ځل تازه شوی: {date}",
  "legal.terms": "د خدمت شرطونه",
  "legal.privacy": "د محرمیت تګلاره",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "خصوصي مېش پیغام رسونه",
  "onboarding.welcome.cta": "پیل کړئ",
  "onboarding.welcome.cta_hint": "د دوام لپاره لاندې شرطونه ومنئ",
  "onboarding.welcome.consent_a11y": "د خدمت شرطونه او د محرمیت تګلاره ومنئ",
  "onboarding.welcome.open_terms": "د خدمت شرطونه پرانیزئ",
  "onboarding.welcome.open_privacy": "د محرمیت تګلاره پرانیزئ",
  "onboarding.welcome.consent":
    "په «{cta}» ټک کولو سره، تاسو زموږ له {terms} او {privacy} سره موافقه کوئ.",
  "onboarding.welcome.transfer": "له بل تلیفون څخه لېږد",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "ستاسو هویت جوړېږي",
  "onboarding.identity.body":
    "ستاسو کریپټوګرافیک کیلي په دې وسیله کې جوړېږي.\nهېڅ شی چېرته نه لېږل کېږي.",
  "onboarding.identity.failed_heading": "ستاسو کیلي جوړې نه شوې",
  "onboarding.identity.failed_body":
    "دې وسیلې Airhop ته اجازه ورنه کړه چې کیلي په خوندي ډول وساتي. بیا هڅه وکړئ، یا خپل تلیفون بیا پیل کړئ او Airhop بیا پرانیزئ.",
  "onboarding.identity.steps_list_a11y":
    "ګامونه: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "د X25519 ثابتې کیلي جوړه تولیدېږي",
  "onboarding.identity.step.ed25519": "د Ed25519 د لاسلیک کیلي جوړه تولیدېږي",
  "onboarding.identity.step.keychain":
    "کیلي د وسیلې د کیلیو په خوندي ځای کې ساتل کېږي",
  "onboarding.identity.step.peer_id": "د مېش پېژند جوړېږي",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "په مېش کې ستاسو نوم",
  "onboarding.username.peer_id": "د مېش پېژند",
  "onboarding.username.card_full_a11y":
    "په مېش کې ستاسو نوم {username} دی. د مېش پېژند {peerID}. الګوریتم: {algorithm}. حافظه: {storage}. حساب ته اړتیا: {account}.",
  "onboarding.username.explanation":
    "دا نوم په یوه ټاکلي قاعده ستاسو له عامې کیلي جوړ شوی. په هره هغه وسیله چې ستاسو د مېش پېژند ویني، یو شان دی.",
  "onboarding.username.cta": "Airhop ته ننوځئ",
  "onboarding.username.prop.algorithm": "الګوریتم",
  "onboarding.username.prop.storage": "حافظه",
  "onboarding.username.prop.storage_value": "یوازې د وسیلې د کیلیو خوندي ځای",
  "onboarding.username.prop.account": "حساب ته اړتیا",
  "onboarding.username.prop.account_value": "نشته",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "له بل تلیفون څخه لېږد",
  "onboarding.transfer.preparing": "چمتو کېږي",
  "onboarding.transfer.scan_heading": "دا کوډ په خپل زاړه تلیفون سکن کړئ",
  "onboarding.transfer.step_open": "په خپل زاړه تلیفون کې Airhop پرانیزئ",
  "onboarding.transfer.step_go": "«{tab}» ټب ته لاړ شئ، بیا «{row}» ته",
  "onboarding.transfer.step_scan": "زوړ تلیفون دې کوډ ته ونیسئ",
  "onboarding.transfer.network_note":
    "دواړه تلیفونونه باید په یوه Wi-Fi یا هاټسپاټ وصل وي. هېڅ شی د انټرنېټ له لارې نه ځي.",
  "onboarding.transfer.qr_a11y":
    "د لېږد کوډ. په خپل زاړه تلیفون کې یې په Airhop سکن کړئ.",
  "onboarding.transfer.offline_title": "Wi-Fi ته وصل شئ",
  "onboarding.transfer.offline_body":
    "دواړه تلیفونونه یوه Wi-Fi ته وصل کړئ، یا په یوه کې هاټسپاټ فعال کړئ او له بل څخه ورسره وصل شئ. انټرنېټ ته اړتیا نشته.",
  "onboarding.transfer.incoming": "{name} لېږدول کېږي",
  "onboarding.transfer.confirm_title": "خپل زوړ تلیفون وګورئ",
  "onboarding.transfer.confirm_body":
    "ستاسو زوړ تلیفون باید همدا کلمې وښيي. که بېلې کلمې ښيي، یا هېڅ نه ښيي، لغوه یې کړئ.",
  "onboarding.transfer.confirm_cta": "یو شان دي",
  "onboarding.transfer.waiting_old":
    "په خپل زاړه تلیفون کې په «{action}» ټک وکړئ",
  "onboarding.transfer.receiving": "ترلاسه کېږي {percent}%",
  "onboarding.transfer.saving": "په دې تلیفون کې ساتل کېږي",
  "onboarding.transfer.releasing": "ستاسو په زاړه تلیفون کې بشپړېږي",
  "onboarding.transfer.keep_open":
    "تر هغه دواړه تلیفونونه پرانیستي وساتئ چې دا پای ته ورسېږي.",
  "onboarding.transfer.check_title": "خپل زوړ تلیفون وګورئ",
  "onboarding.transfer.check_body":
    "هر څه په دې تلیفون کې دي. مخکې له دې چې دوام ورکړئ، ډاډ ترلاسه کړئ چې ستاسو زوړ تلیفون وايي چې پاک شو، یا په هغه کې «دا تلیفون پاک کړئ» وټاکئ.",
  "onboarding.transfer.failed_title": "لېږد بشپړ نه شو",
  "onboarding.transfer.failed_canceled":
    "لېږد ستاسو په زاړه تلیفون کې لغوه شو. دلته هېڅ شی ونه ساتل شو.",
  "onboarding.transfer.failed_interrupted":
    "نښلېدنه پرې شوه. دلته هېڅ شی ونه ساتل شو.",
  "onboarding.transfer.failed_storage":
    "دا تلیفون راغلي شیان ونه شو ساتلای، نو هېڅ شی ونه ساتل شو.",
  "onboarding.transfer.failed_incompatible":
    "ستاسو زوړ تلیفون د Airhop نوې نسخه چلوي. دا تلیفون تازه کړئ او بیا هڅه وکړئ.",
  "onboarding.transfer.failed_unavailable":
    "دا تلیفون د ځایي شبکې نښلېدنه نه شي جوړولای.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop ته ښه راغلاست!",
  "onboarding.hello.p1":
    "Airhop د bitchat پر بنسټ جوړه شوې یوه خپلواکه او پرانیستې سرچینه جانبي پروژه ده. دا له bitchat پروژې سره تړاو نه لري او نه یې د هغې تایید ترلاسه کړی، او د کومې موجودې اپ یا خدمت تقلید هم نه دی، یوازې یو څه دی چې زه یې په جوړولو او له ټولنې سره په شریکولو خوند اخلم.",
  "onboarding.hello.p2":
    "دا د iOS او Android لومړۍ نسخه ده، نو که څه هم ما له ملګرو سره ازمویلې ده، ښايي له ځینو تېروتنو سره مخ شئ. که داسې وشول، یا د کومې نوې ځانګړنې لپاره نظر لرئ، خوښ به شم چې له تاسو یې واورم. په {github} کې یوه ستونزه ثبت کړئ، یا ما ته په {email} برېښنالیک ولېږئ.",
  "onboarding.hello.p3":
    "که Airhop ستاسو لپاره ګټور وي، په {github} کې یو ستوری یا په {store} کې یوه بیاکتنه پرېږدئ. دا له ډېرو خلکو سره د پروژې په موندلو کې مرسته کوي. مننه چې یې ازمویئ!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "مخکې له دې چې ستاسو تلیفون وپوښتي",
  "onboarding.primer.lede": "دلته ګورئ چې هر یو څه کوي، او څه نه کوي.",
  "onboarding.primer.bluetooth.title": "بلوتوث",
  "onboarding.primer.bluetooth.body":
    "نږدې وسیلې پیدا کوي او د هغوی ترمنځ پیغامونه تېروي. همدا مېش جوړوي او بې انټرنېټه کار کوي.",
  "onboarding.primer.location.title": "موقعیت",
  "onboarding.primer.location.body":
    "تاسو د خپلې شاوخوا سیمې چینلونو ته ورګډوي، له کوڅې تر سیمې پورې. Airhop هېڅکله ستاسو څارنه نه کوي، او ستاسو دقیق موقعیت هېڅکله ستاسو له وسیلې نه وځي.",
  "onboarding.primer.notifications.title": "خبرتیاوې",
  "onboarding.primer.notifications.body":
    "د نویو پیغامونو خبرتیاوې ترلاسه کړئ، حتی کله چې اپ بند وي. خبرتیاوې ستاسو په وسیله کې جوړېږي، پرته له دې چې کوم سرور پکې ونډه ولري.",
  "onboarding.primer.footnote":
    "تاسو کولای شئ «نه» ووایئ. پیغامونه بیا هم د انټرنېټ له لارې ځي، او وروسته کولای شئ په تنظیماتو کې خپله پرېکړه بدله کړئ.",
  "onboarding.primer.cta_a11y": "د اجازې غوښتنو ته دوام ورکړئ",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "د بلوتوث اجازه",
  "permission.bluetooth.purpose": "د مېش له لارې نږدې وسیلې ومومئ",
  "permission.location.label": "د موقعیت اجازه",
  "permission.location.purpose":
    "د بلوتوث له رسې هاخوا د موقعیت چینلونو ته ورسېږئ",
  "permission.open_settings": "تنظیمات پرانیزئ",
  "permission.not_now": "اوس نه",
  "permission.blocked_title": "{label} بنده ده",
  "permission.blocked_body": "په تنظیماتو کې یې فعال کړئ، تر څو {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "یوه ستونزه پېښه شوه",
  "error.boundary.body":
    "Airhop له یوې ناڅاپي ستونزې سره مخ شو او هغه څه یې ودرول چې ښودل یې.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ستاسو کیلي نه شي پرانیستل کېدای",
  "launch.keys_unreadable_body":
    "ستاسو تلیفون د Airhop کیلي خلاصې نه کړې. تلیفون خلاص کړئ او بیا هڅه وکړئ.",
  "launch.start_over": "پاک کړئ او له سره پیل کړئ",
  "launch.start_over_confirm_title": "دا تلیفون پاک شي؟",
  "launch.start_over_confirm_body":
    "په دې تلیفون کې ستاسو هویت، پیغامونه، اړیکې او بټوه له منځه ځي، او تاسو د یو نوي کس په توګه له سره پیل کوئ. دا کار بېرته نه شي ګرځول کېدای.",

  // ---- App lock ----
  "lock.title": "Airhop قفل دی",
  "lock.body": "د خپل تلیفون د سکرین په قفل یې خلاص کړئ.",
  "lock.unlock": "خلاص کړئ",
  "lock.auth_prompt": "د Airhop د پرانیستلو لپاره تایید کړئ چې تاسو یاست",

  // ---- Chats: channel list ----
  "chat.channels.default": "اصلي چینلونه",
  "chat.channels.yours": "ستاسو چینلونه",
  "chat.channels.none": "تر اوسه هېڅ چینل نشته",
  "chat.channels.none_hint":
    "د یوه چینل د جوړولو یا ورسره د یوځای کېدو لپاره، پورته په {plus} ټک وکړئ.",
  "chat.channels.none_desc":
    "تر اوسه هېڅ چینل نشته. په سرپاڼه کې د ورزیاتولو تڼۍ وکاروئ، تر څو یو چینل جوړ کړئ یا ورسره یوځای شئ.",
  "chat.channels.show_fewer": "لږ اصلي چینلونه وښایئ",
  "chat.channels.show_less": "لږ وښایئ",
  "chat.channels.info": "د چینل معلومات",
  "chat.channels.pin": "چینل پن کړئ",
  "chat.channels.unpin": "د چینل پن لرې کړئ",
  "chat.channels.mute": "چینل چوپ کړئ",
  "chat.channels.unmute": "د چینل چوپتیا لرې کړئ",
  "chat.channels.leave": "چینل پرېږدئ",
  "chat.channels.leave_confirm": "پرېږدئ",
  "chat.channels.clear_body":
    "په {name} کې ټول پیغامونه ړنګ شي؟ دا کار بېرته نه شي ګرځول کېدای.",
  "chat.channels.leave_body":
    "{name} پرېږدئ؟ نور به یې پیغامونه نه ترلاسه کوئ، او تاریخچه یې له دې وسیلې لرې کېږي.",
  "chat.channels.more_options": "د {name} لپاره نور انتخابونه",
  "chat.channels.row_hint":
    "د نورو انتخابونو لپاره دوه ځله ټک وکړئ او ګوته ونیسئ",
  "chat.channels.teleported_tag": "{level}  ·  له لرې",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "چټ پاک کړئ",
  "chat.dm.remove_contact": "اړیکه لرې کړئ",
  "chat.dm.block": "دا کس بلاک کړئ",
  "chat.dm.block_confirm": "بلاک کړئ",
  "chat.dm.delete": "چټ ړنګ کړئ",
  "chat.dm.delete_body":
    "دا کار خبرې اترې ستاسو له لېست څخه لرې کوي او پیغامونه یې ړنګوي. اړیکه ساتل کېږي، او له هغوی څخه نوی پیغام یو نوی چټ پیلوي.",
  "chat.dm.in_range": "په رسه کې",
  "chat.dm.row_hint": "د نورو انتخابونو لپاره دوه ځله ټک وکړئ او ګوته ونیسئ",
  "chat.dm.none": "هېڅ خصوصي پیغام نشته",
  "chat.dm.none_desc":
    "د مېش ټب ته لاړ شئ او په یوه کس ټک وکړئ، تر څو یو کوډ شوی خصوصي پیغام پیل کړئ.",
  "chat.dm.contact_info": "د اړیکې معلومات",
  "chat.group.info": "د ډلې معلومات",
  "chat.dm.pin": "چټ پن کړئ",
  "chat.dm.unpin": "د چټ پن لرې کړئ",
  "chat.dm.mute": "چټ چوپ کړئ",
  "chat.dm.unmute": "د چټ چوپتیا لرې کړئ",
  "chat.dm.clear_body":
    "له {name} سره ټول پیغامونه ړنګ شي؟ دا کار بېرته نه شي ګرځول کېدای.",
  "chat.dm.remove_contact_body":
    "{name} لرې شي؟ دا کار خبرې اترې ړنګوي او اړیکه هېروي. که هغوی بیا پیغام ولېږي، بیا هم تاسو ته رسېدای شي.",
  "chat.dm.block_body":
    "{name} بلاک شي؟ تاسو به یې نه د مېش په ټب کې وینئ او نه به ترې پیغامونه ترلاسه کوئ، حتی که نږدې هم وي.",
  "chat.dm.more_options": "د {name} لپاره نور انتخابونه",
  "chat.dm.remove_contact_short": "اړیکه لرې کړئ",
  "chat.dm.block_short": "اړیکه بلاک کړئ",
  "chat.dm.signing_key_refused":
    "یو چا د {name} لپاره بېله کیلي وړاندې کړه، او Airhop هغه رد کړه. دا چټ هماغه کیلي ساتي چې مخکې یې درلوده.",
  "chat.dm.delete_short": "چټ ړنګ کړئ",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "پیغامونه پاک کړئ",
  "chat.clear_confirm": "پاک کړئ",
  "chat.group_badge": "ډله",
  "chat.more": "نور",
  "chat.no_messages": "تر اوسه هېڅ پیغام نشته",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "مسوده: {draft}",
  "chat.presence.nearby_none": "نږدې هېڅوک نشته",
  "chat.presence.active_none": "هېڅوک فعال نه دی",
  "chat.you": "تاسو",
  "chat.a11y.channel": "چینل {name}",
  "chat.a11y.group": "ډله {name}",
  "chat.a11y.muted": "چوپ شوی",
  "chat.a11y.pinned": "پن شوی",
  "chat.pin_limit": "تر {max} چټونو پورې پن کولای شئ",
  "chat.pin_limit_body": "یو چټ له پن څخه لرې کړئ، تر څو ځای پیدا شي.",

  // ---- Chats: start something new ----
  "chat.new.title": "یو نوی شی پیل کړئ",
  "chat.new.channel": "یو خصوصي چینل جوړ کړئ",
  "chat.new.channel_label": "خصوصي چینل",
  "chat.new.channel_desc":
    "یوه خونه چې هر څوک یې لینک ولري، ورسره یوځای کېدای شي. یو چینل جوړ کړئ، یا په هغه لینک یوځای شئ چې درته لېږل شوی.",
  "chat.new.group": "یوه خصوصي ډله جوړه کړئ",
  "chat.new.group_label": "خصوصي ډله",
  "chat.new.group_desc":
    "ځانګړي کسان وټاکئ. تر 64 پورې. د بلوتوث له لارې، او کله چې انټرنېټ فعال وي، د انټرنېټ له لارې هم.",
  "chat.new.place": "د geohash له لارې یو ځای ته لاړ شئ",
  "chat.new.place_label": "یو ځای ته لاړ شئ",
  "chat.new.place_desc":
    "د هر ځای د موقعیت چینل د هغه د geohash له لارې پرانیزئ.",
  "chat.new.reach": "رسېدنه",
  "chat.new.reach_internet": "غړو ته د بلوتوث او انټرنېټ له لارې رسېږي.",
  "chat.new.reach_mesh": "د بلوتوث په رسه کې کار کوي، د انټرنېټ له لارې نه.",
  "chat.new.reach_internet_desc":
    "غړو ته د انټرنېټ له لارې هم رسېږي. ریلې‌ګانې لیدلای شي چې چینل فعال دی، خو هېڅکله یې پیغامونه نه ویني، او نه دا چې څوک پکې دي.",
  "chat.new.reach_mesh_desc":
    "په ځایي مېش کې پاتې کېږي. تر ټولو خصوصي، هېڅ شی د بلوتوث له رسې بهر نه وځي.",
  "chat.new.join_link": "د بلنې په لینک له یوه خصوصي چینل سره یوځای شئ",
  "chat.new.back_to_chooser": "د انتخاب پاڼې ته بېرته لاړ شئ",
  "chat.new.create_channel": "چینل جوړ کړئ",
  "chat.new.name_required": "لومړی د چینل نوم ولیکئ",
  "chat.new.name_taken": "دا نوم مخکې اخیستل شوی",
  "chat.new.create": "جوړ کړئ",
  "chat.new.e2ee": "له سره تر پایه کوډ شوی. یوازې غړي پیغامونه لوستلای شي.",
  "chat.new.invite_only":
    "یوازې په بلنه. هر څوک چې لینک ورسره شریک کړئ، یوځای کېدای شي. له نورو ټولو پټ پاتې کېږي، حتی له نږدې کسانو.",
  "chat.new.name_exists": "په دې نوم یو چینل مخکې شته.",
  "chat.new.reach_bluetooth_chip": "یوازې بلوتوث",
  "chat.new.reach_internet_chip": "بلوتوث + انټرنېټ",
  "chat.new.have_link": "د بلنې په لینک یوځای شئ",

  // ---- Chats: join by link ----
  "chat.join.title": "په لینک یوځای شئ",
  "chat.join.not_airhop": "دا د Airhop لینک نه دی.",
  "chat.join.reach_internet": "غړو ته د بلوتوث او انټرنېټ له لارې رسېږي.",
  "chat.join.reach_mesh": "د بلوتوث په رسه کې پاتې کېږي.",
  "chat.join.contact_card":
    "د اړیکې کوډ. هغوی ستاسو اړیکو ته ورزیاتېږي او چټ پرانیستل کېږي.",
  "chat.join.unverified": "دا لینک تصدیق نه شو",
  "chat.join.unverified_body":
    "د اړیکې کوډ له خپلو کیلیو سره سمون نه لري، نو ورزیات نه شو. ترې وغواړئ چې یو نوی درولېږي.",
  "chat.join.paste": "له کلیپ بورډ څخه پېسټ کړئ",
  "chat.join.join": "یوځای شئ",
  "chat.join.public_channel": "عام چینل {name}. نږدې هر څوک یې لوستلای شي.",
  "chat.join.private_channel": "خصوصي چینل {name}. {reach}",
  "chat.join.dm_with": "له {name} سره خصوصي پیغام.",
  "chat.join.joined_as": "د {name} په نوم یوځای شوئ",
  "chat.join.name_clash_body":
    "تاسو مخکې په یوه بل {name} کې یاست. د چینل نوم یوازې یوه نښه ده، نو دې بلنې خپل جلا چینل پرانیست، او هغه چې تاسو پکې وئ، بدل شوی نه دی.",
  "chat.join.paste_hint":
    "د Airhop لینک په airhop:// پیلېږي. یو دلته پېسټ کړئ، یا هغه لینک وګورئ چې د یوه ټک شوي لینک له لارې دلته ډک شوی.",
  "chat.join.key_note":
    "د خصوصي چینل بلنه کیلي له ځان سره لري، نو یوځای کېدل سمدستي دي او له بل هېچا څه نه غوښتل کېږي.",
  "chat.join.offline_note":
    "بې انټرنېټه کار کوي. لینک په همدې وسیله کې لوستل کېږي، او چینل هغومره رسېږي څومره چې جوړونکي یې تنظیم کړی.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "هغه خانه پرانیستل نه شوه. یوه شېبه وروسته بیا هڅه وکړئ.",
  "chat.jump.title": "یو ځای ته لاړ شئ",
  "chat.jump.globe": "په ګلوب کې یې وټاکئ",
  "chat.jump.globe_note": "هر ځای ته یې وګرځوئ. بې انټرنېټه کار کوي.",
  "chat.jump.saved": "ساتل شوي ځایونه",
  "chat.jump.nearby": "نږدې",
  "chat.jump.anywhere":
    "په هر ځای کې یو عام د موقعیت چینل پرانیزئ، حتی هغه ځای چې تاسو پکې نه یاست.",
  "chat.jump.geohash_note":
    "د هغه geohash ولیکئ. هر څوک چې موقعیت یې په هغه خانه کې وي، همدا چینل لري.",
  "chat.jump.teleport_note":
    "تاسو له لرې ښکارئ، نه نږدې. یوازې د انټرنېټ له لارې رسېږي.",
  "chat.jump.level_cell": "د {level} خانه",
  "chat.jump.already_here":
    "تاسو همدلته یاست. «لاړ شئ» ستاسو د {name} چینل پرانیزي.",
  "chat.jump.dir.n": "شمال",
  "chat.jump.dir.ne": "شمال ختیځ",
  "chat.jump.dir.e": "ختیځ",
  "chat.jump.dir.se": "سویل ختیځ",
  "chat.jump.dir.s": "سویل",
  "chat.jump.dir.sw": "سویل لوېدیځ",
  "chat.jump.dir.w": "لوېدیځ",
  "chat.jump.dir.nw": "شمال لوېدیځ",
  "chat.jump.open_n": "د شمال لور خانه پرانیزئ",
  "chat.jump.open_ne": "د شمال ختیځ لور خانه پرانیزئ",
  "chat.jump.open_e": "د ختیځ لور خانه پرانیزئ",
  "chat.jump.open_se": "د سویل ختیځ لور خانه پرانیزئ",
  "chat.jump.open_s": "د سویل لور خانه پرانیزئ",
  "chat.jump.open_sw": "د سویل لوېدیځ لور خانه پرانیزئ",
  "chat.jump.open_w": "د لوېدیځ لور خانه پرانیزئ",
  "chat.jump.open_nw": "د شمال لوېدیځ لور خانه پرانیزئ",
  "chat.jump.open_place": "{name} پرانیزئ",
  "chat.jump.remove_place": "{name} له ساتل شویو ځایونو لرې کړئ",
  "chat.jump.go": "لاړ شئ",
  "chat.jump.how":
    "د geohash د موندلو لپاره: د موقعیت یو چینل پرانیزئ > د هغه په نوم ټک وکړئ > له هماغه ځایه یې کاپي کړئ.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "د ګرځولو لپاره کش کړئ · د زوم لپاره دوه ګوتې وکاروئ · د تمرکز لپاره ټک وکړئ",
  "chat.globe.zoom_in": "د خانې د ټاکلو لپاره زوم کړئ",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} ته لاړ شئ",
  "chat.globe.larger": "لویه خانه",
  "chat.globe.smaller": "کوچنۍ خانه",
  "chat.globe.label": "ګلوب، چې مرکز یې {cell} دی",
  "chat.globe.adjust":
    "د خانې د اندازې د بدلولو لپاره ګوته پورته یا ښکته کش کړئ",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "ټولو غړو ته ونه رسېدل شو. کله چې نږدې وي، بیا هڅه وکړئ.",
  "chat.group.you_were_added": "تاسو {name} ته ورزیات شوئ.",
  "chat.timer.you_set_1": "تاسو د ورکېدونکو پیغامونو موده 1 ورځ وټاکله",
  "chat.timer.you_set_7": "تاسو د ورکېدونکو پیغامونو موده 7 ورځې وټاکله",
  "chat.timer.you_set_30": "تاسو د ورکېدونکو پیغامونو موده 30 ورځې وټاکله",
  "chat.timer.you_off": "تاسو ورکېدونکي پیغامونه بند کړل",
  "chat.timer.you_set_local_1":
    "تاسو په دې تلیفون کې د ورکېدونکو پیغامونو موده 1 ورځ وټاکله",
  "chat.timer.you_set_local_7":
    "تاسو په دې تلیفون کې د ورکېدونکو پیغامونو موده 7 ورځې وټاکله",
  "chat.timer.you_set_local_30":
    "تاسو په دې تلیفون کې د ورکېدونکو پیغامونو موده 30 ورځې وټاکله",
  "chat.timer.you_off_local": "تاسو په دې تلیفون کې ورکېدونکي پیغامونه بند کړل",
  "chat.timer.peer_set_1": "{name} د ورکېدونکو پیغامونو موده 1 ورځ وټاکله",
  "chat.timer.peer_set_7": "{name} د ورکېدونکو پیغامونو موده 7 ورځې وټاکله",
  "chat.timer.peer_set_30": "{name} د ورکېدونکو پیغامونو موده 30 ورځې وټاکله",
  "chat.timer.peer_off": "{name} ورکېدونکي پیغامونه بند کړل",
  "chat.timer.sheet_shared":
    "د هغو پیغامونو لپاره چې له اوس وروسته لېږل کېږي، په دواړو تلیفونونو کې. د هر پیغام وخت د لېږونکي په تلیفون کې د لېږلو له شېبې، او په بل تلیفون کې د لومړي ځل لوستلو له شېبې شمېرل کېږي. د سکرین شاټونو مخه نه شي نیول کېدای.",
  "chat.timer.sheet_pending":
    "په دې تلیفون کې وټاکل شو. بل ځل چې سره وصل شئ، {name} ته رسېږي، بیا په دواړو تلیفونونو کې پلي کېږي.",
  "chat.timer.sheet_bitchat":
    "یوازې په دې تلیفون کې. د {name} اپ د ګډو ټایمرونو ملاتړ نه کوي.",
  "chat.timer.sheet_local":
    "اوس مهال یوازې په دې تلیفون کې. که د {name} اپ د ګډو ټایمرونو ملاتړ وکړي، بل ځل چې سره وصل شئ، هغوی ته رسېږي.",
  "chat.group.invited": "تاسو {name} ته بلل شوي یاست.",
  "chat.group.invited_you": "{name} ته یې بلنه درکړه",
  "chat.group.decline": "رد کړئ",
  "chat.group.decline_title": "{name} ته بلنه رد شي؟",
  "chat.group.decline_body":
    "{name} ستاسو په اړیکو کې نشته. هغوی هم بلاک کړئ، او بیا به له هغوی څخه نه بلنې ترلاسه کوئ او نه پیغامونه.",
  "chat.group.decline_block": "رد او بلاک کړئ",
  "chat.group.you_were_removed":
    "تاسو له {name} څخه لرې شوئ. نور نه شئ کولای دلته پیغامونه ولولئ یا ولېږئ.",
  "chat.group.removed_you": "تاسو یې له {name} څخه لرې کړئ",
  "chat.group.add_failed": "هغوی ورزیات نه شول",
  "chat.group.add_failed_body":
    "هېڅ شی بدل نه شو. یا هغوی همدا اوس د رسېدو وړ نه دي، یا ډله په 64 کسانو ډکه ده، یا تاسو یې جوړونکی نه یاست.",
  "chat.group.remove_failed": "هغوی لرې نه شول",
  "chat.group.remove_failed_body":
    "هېڅ شی بدل نه شو. یوازې هغه کس چې ډله یې جوړه کړې، بدلولای شي چې څوک پکې وي.",
  "chat.group.leave_creator_body":
    "{name} پرېږدئ؟ دا ډله تاسو جوړه کړې، او یوازې جوړونکی یې غړي ورزیاتولای یا لرې کولای شي، نو ستاسو له وتلو وروسته به هېڅوک دا کار ونه شي کړای. تاریخچه یې له دې وسیلې لرې کېږي.",
  "chat.group.e2ee": "له سره تر پایه کوډ شوی. یوازې غړي پیغامونه لوستلای شي.",
  "chat.group.cap":
    "تر 64 کسانو پورې، چې تاسو یې ټاکئ. د بلنې لینک نشته، نو هېڅوک د یوه لېږل شوي لینک له لارې نه شي یوځای کېدای.",
  "chat.group.reach":
    "هغه غړي چې د بلوتوث په رسه کې دي، پیغامونه مستقیم ترلاسه کوي. نور یې د انټرنېټ له لارې ترلاسه کوي کله چې انټرنېټ فعال وي، یا کله چې بېرته رسې ته راشي.",
  "chat.group.members_label": "غړي",
  "chat.group.none_in_range":
    "هېڅوک په رسه کې نشته. کله چې ډله جوړوئ، غړي باید نږدې وي.",
  "chat.group.create_title": "ډله جوړه کړئ",
  "chat.group.name_placeholder": "د ډلې نوم",
  "chat.group.create": "جوړ کړئ",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ځایي مېش · یوازې بلوتوث",
  "chat.scope.mesh_desc":
    "د بلوتوث په رسه کې وسیلو ته رسېږي (شاوخوا 10 تر 100 متره). انټرنېټ ته اړتیا نشته. د سیمه ییزې همغږۍ لپاره غوره.",
  "chat.scope.block": "کوڅه · ~100 متره",
  "chat.scope.block_desc":
    "د کوڅې په کچه پوښښ. پیغامونه د انټرنېټ له لارې نښلول کېږي، تر څو هغه کسان چې د بلوتوث له رسې بهر خو نږدې دي، ګډون وکړای شي.",
  "chat.scope.neighborhood": "ګاونډ · ~1 کیلومتر",
  "chat.scope.neighborhood_desc":
    "د ګاونډ په کچه پوښښ. د ریلې‌ګانو په مرسته، نو په ټوله سیمه کې کسانو ته رسېدل کېدای شي، حتی د بلوتوث له مستقیمې نښلېدنې پرته.",
  "chat.scope.city": "ښار · ~10 کیلومتره",
  "chat.scope.city_desc":
    "د ټول ښار چینل. د موقعیت پر بنسټ د انټرنېټ ریلې‌ګانې کاروي، تر څو د ښار په ټوله سیمه کې کسانو ته ورسېږي.",
  "chat.scope.province": "ولایت یا ایالت · ~100 کیلومتره",
  "chat.scope.province_desc":
    "د ولایت یا ایالت په کچه پوښښ. د انټرنېټ له لارې نښلول کېږي، تر څو په سلګونو کیلومترو سیمه کې کسانو ته ورسېږي.",
  "chat.scope.country": "هېواد یا سیمه · ~1000 کیلومتره",
  "chat.scope.country_desc":
    "د ټول هېواد پوښښ. په سیمه کې د Airhop یا bitchat هر کارن کولای شي یوځای شي او پیغامونه ولولي.",
  "chat.transport.bluetooth": "یوازې بلوتوث",
  "chat.transport.both": "بلوتوث + انټرنېټ",
  "chat.transport.internet": "یوازې انټرنېټ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "قومانده /{cmd}: {hint}",
  "chat.cmd.hug_hint": "یوه توده غېږه ولېږئ",
  "chat.cmd.slap_hint": "په یوه لوی کب څپېړه ووهئ",
  "chat.cmd.emote_needs_target": "وښایئ چې چا ته، لکه /{command} @نوم",
  "chat.status.sending": "لېږل کېږي…",
  "chat.status.undo_send": "لېږل لغوه کړئ",
  "chat.status.undo": "لغوه کړئ",
  "chat.status.sent": "ولېږل شو",
  "chat.status.received": "ترلاسه شو",
  "chat.status.failed": "ناکام",
  "chat.status.canceled": "لغوه شو",
  "chat.status.waiting": "په تمه",
  "chat.status.sending_short": "لېږل کېږي",
  "chat.status.receiving": "ترلاسه کېږي",
  "chat.thread.not_available": "دلته شتون نه لري",
  "chat.thread.relay_no_media":
    "تېرونکې وسیله پیغامونه وړي، خو هېڅ ضمیمه یا غږیز پیغام نه پرانیزي.",
  "chat.thread.private_channel": "خصوصي چینل",
  "chat.thread.location_channel": "د موقعیت چینل",
  "chat.thread.public_channel": "عام چینل",
  "chat.thread.notices": "د دې چینل اعلانونه",
  "chat.thread.invite": "یو کس دې چینل ته راوبولئ",
  "chat.thread.location_off": "موقعیت بند دی · یوازې نږدې کسانو ته رسېږي",
  "chat.thread.not_in_range": "نږدې نه دي. د انټرنېټ له لارې لېږل کېږي.",
  "chat.thread.not_nearby":
    "نږدې نه دي. کله چې بېرته رسې ته راشي یا آنلاین شي، پیغام به ورسول شي.",
  "chat.thread.no_keys":
    "هغوی ته د پیغام لېږلو لپاره باید د بلوتوث په رسه کې وئ، یا یې کوډ سکن کړئ.",
  "chat.geo.card_received":
    "{name} خپله اړیکه شریکه کړه. خپله اړیکه هم ورسره شریکه کړئ، تر څو که له تاسو دواړو څخه یو هم ځای بدل کړي، خبرې جاري وساتئ.",
  "chat.geo.exchange_complete":
    "اړیکې تبادله شوې. اوس کولای شئ له هر ځایه یو بل ته ورسېږئ.",
  "chat.geo.keep_person": "دا کس وساتئ",
  "chat.geo.keep_person_desc":
    "خپله اړیکه شریکه کړئ، تر څو که له تاسو دواړو څخه یو هم ځای بدل کړي، خبرې جاري وساتئ. هغوی به ستاسو دایمي هویت وپېژني.",
  "chat.geo.card_sent": "شریک شو · د هغوی په تمه",
  "chat.thread.left_cell":
    "تاسو دا سیمه پرېښې ده، نو هغوی دلته تاسو ته نه شي رسېدای. اړیکې تبادله کړئ، تر څو په هر ځای کې خبرې جاري وساتئ.",
  "chat.thread.no_route":
    "همدا اوس هغوی ته رسېدل ممکن نه دي. کله چې لاره پیدا شي، پیغام به ولېږل شي.",
  "chat.thread.empty": "تر اوسه هېڅ پیغام نشته",
  "chat.thread.empty_desc": "کوډ شوې خبرې اترې پیل کړئ.",
  "chat.thread.jump_latest": "وروستي پیغام ته لاړ شئ",
  "chat.thread.nostr_key": "د Nostr عامه کیلي",
  "chat.thread.in_range": "په رسه کې",
  "chat.thread.message": "پیغام",
  "chat.thread.message_placeholder": "پیغام…",
  "chat.thread.length_full": "پیغام ډک دی",
  "chat.thread.waiting_for": "د {name} د راستنېدو په تمه · {percent}",
  "chat.transfer.progress": "{done} له {total} څخه",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} پاتې",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "کس",
  "chat.thread.cancel_transfer": "{name} لغوه کړئ",
  "chat.thread.hide_transfer": "پرمختګ پټ کړئ",
  "chat.thread.hide_transfer_hint": "فایل بیا هم راځي",
  "chat.thread.bridged": "له پل سره نښتی",
  "chat.thread.invite_body":
    "په Airhop کې په {channel} کې راسره یوځای شئ — خصوصي مېش پیغام رسونه چې په اصل کې بې انټرنېټه کار کوي.",
  "chat.thread.view_info": "د {name} معلومات وګورئ",
  "chat.board.urgent_one": "له {author} څخه بېړنی اعلان · {content}",
  "chat.board.urgent_one_anon": "بېړنی اعلان · {content}",
  "chat.thread.say_something": "په {channel} کې یو څه ووایئ.",
  "chat.thread.unconfirmed_since": "له {date} راهیسې د رسېدو هېڅ تایید نشته",
  "chat.thread.no_reach": "نږدې هېڅ کس نشته · تر اوسه چا دا نه دی ترلاسه کړی",
  "chat.thread.channel_needs_internet":
    "انټرنېټ بند دی · دا چینل یوازې د بلوتوث په رسه کې کسانو ته رسېږي",
  "chat.thread.cell_needs_internet":
    "انټرنېټ بند دی · دې خانې ته یوازې د انټرنېټ له لارې رسېدل کېږي",
  "chat.thread.geo_dm_needs_internet":
    "انټرنېټ بند دی · دا خبرې اترې یوازې د انټرنېټ له لارې وړل کېږي",
  "chat.thread.via_gateway":
    "انټرنېټ بند دی · یوه نږدې وسیله دا ستاسو لپاره آنلاین وړي",
  "chat.thread.group_queued":
    "د دې ډلې هېڅوک تر اوسه نږدې نه دي. کله چې نږدې شي، هغوی ته رسېږي.",
  "chat.thread.no_group_key":
    "تاسو نور په دې ډله کې نه یاست، نو دا نه شي لېږل کېدای",
  "chat.thread.no_reach_offline":
    "انټرنېټ بند دی او نږدې هېڅ کس نشته · تر اوسه چا دا نه دی ترلاسه کړی",
  "chat.thread.mention": "{name} یاد کړئ",
  "chat.thread.someone_talking": "{hold}. {name} خبرې کوي.",
  "chat.thread.attach_note":
    "ویډیوګانې او فایلونه یوازې د بلوتوث په رسه کې لېږل کېږي. انځورونه او غږیز پیغامونه، کله چې آنلاین یاست، د انټرنېټ له لارې اړیکو ته هم رسېږي.",
  "chat.thread.media_securing":
    "لومړی ورسره کوډ کول چمتو کېږي. یوه شېبه وروسته بیا هڅه وکړئ.",
  "chat.thread.media_unsupported":
    "د هغوی اپ کوډ شوي انځورونه یا غږیز پیغامونه نه شي ترلاسه کولای، نو دا ونه لېږل شو.",
  "chat.thread.media_tor":
    "تر هغو چې Tor فعال وي، انځورونه او غږیز پیغامونه د انټرنېټ له لارې نه شي تللای.",
  "chat.thread.message_peer": "{name} ته پیغام ولېږئ",
  "chat.thread.send": "پیغام ولېږئ",
  "chat.thread.group": "ډله",
  "chat.bridge.nearby_only": "یوازې نږدې: دا پیغام د مېش له پل څخه لرې وساتئ",
  "chat.bridge.nearby_label": "یوازې نږدې · په بلوتوث پاتې کېږي",
  "chat.bridge.bridging_label":
    "نږدې سیمو ته نښلول کېږي · د یوازې نږدې لپاره ټک وکړئ",
  "chat.screenshot.you_took": "تاسو سکرین شاټ واخیست",
  "chat.screenshot.you_took_private":
    "تاسو سکرین شاټ واخیست · چا ته خبر ورنه کړل شو",
  "chat.screenshot.peer_took": "{name} سکرین شاټ واخیست",
  "chat.screenshot.notified_dm":
    "{name} ته خبر ورکړل شو چې تاسو د دې خبرو اترو سکرین شاټ اخیستی.",
  "chat.screenshot.notified":
    "د دې چینل ټولو کسانو ته خبر ورکړل شو چې تاسو سکرین شاټ اخیستی.",
  "chat.screenshot.not_notified":
    "چا ته خبر ورنه کړل شو. دا چینل عام دی، نو د سکرین شاټ اعلانول به دا ثبت کړي چې تاسو دلته وئ.",
  "chat.thread.error": "تېروتنه",
  "chat.thread.go_back": "شاته لاړ شئ",
  "chat.bubble.via_bridge": "د مېش پل له لارې",
  "chat.bubble.view_profile": "د {name} پروفایل وګورئ",
  "chat.bubble.forwarded": "فارورډ شوی",
  "chat.bubble.attachment": "ضمیمه",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint":
    "د نورو انتخابونو لپاره دوه ځله ټک وکړئ او ګوته ونیسئ",
  "chat.bubble.more_options": "نور انتخابونه",
  "chat.bubble.open_link": "{link} پرانیزئ",
  "chat.bubble.link_confirm_body":
    "ستاسو په براوزر کې، له Airhop بهر پرانیستل کېږي. ویب پاڼه ستاسو IP پته لیدلای شي.",
  "chat.bubble.link_confirm_open": "پرانیزئ",
  "chat.bubble.status_delivered": "ورسېد",
  "chat.bubble.status_read": "ولوستل شو",
  "chat.bubble.failed_retry": "ونه لېږل شو. د بیا هڅې لپاره ټک وکړئ.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "د پیغام معلومات",
  "chat.info.delivered_to": "{name} ته ورسېد",
  "chat.info.read_by": "{name} ولوست",
  "chat.info.group_reach_desc": "همدا اوس د رسېدو وړ، د رسېدو تایید نه دی",
  "chat.info.group_alone": "نور غړي نشته",
  "chat.info.today_at": "نن {time}",
  "chat.info.sending": "لېږل کېږي…",
  "chat.info.failed": "ونه لېږل شو",
  "chat.info.courier": "یو ملګري یې وړي",
  "chat.info.courier_desc": "مېش ته وسپارل شو، تر وسه وسه رسول کېږي",
  "chat.info.sent": "ولېږل شو",
  "chat.info.queued": "د لېږلو په تمه",
  "chat.info.queued_desc":
    "په دې تلیفون کې ساتل کېږي تر هغو چې هغوی ته لاره پیدا شي",
  "chat.info.waiting": "په تمه…",
  "chat.info.reclaimed": "بېرته واخیستل شو",
  "chat.info.reclaimed_desc":
    "تاسو دا تادیه بېرته خپلې بټوې ته واخیسته، نو نه به رسول کېږي",
  "chat.action.info": "د پیغام معلومات",
  "chat.action.save_photos": "په ګالري کې یې وساتئ",
  "chat.action.save_copy": "یوه کاپي وساتئ",
  "chat.action.forward": "فارورډ کړئ",
  "chat.action.select": "وټاکئ",
  "chat.select.cancel": "ټاکل لغوه کړئ",
  "chat.action.reply": "ځواب ورکړئ",
  "chat.action.react": "په {emoji} غبرګون وښایئ",
  "chat.reply.replying_to": "{name} ته ځواب",
  "chat.reply.cancel": "ځواب لغوه کړئ",
  "chat.reply.a11y": "{name} ته په ځواب کې ({snippet}): {body}",
  "chat.reply.show_quoted": "اصلي پیغام وښایئ",
  "chat.reaction.chip": "د {emoji} غبرګون",
  "chat.preview.reaction": "{emoji} غبرګون یې وښود",
  "chat.preview.ecash": "ecash",
  "chat.remote_media.body":
    "له bitchat څخه شریک شوی. Airhop یې نه شي پرانیستلای.",
  "chat.remote_media.tap_load": "د راوړلو لپاره ټک وکړئ",
  "chat.remote_media.loading": "راوړل کېږي…",
  "chat.remote_media.failed": "راوړل نه شو. د بیا هڅې لپاره ټک وکړئ.",
  "chat.remote_media.internet_off": "انټرنېټ بند دی",
  "chat.remote_media.tor_paused": "تر هغو چې Tor فعال وي، درول شوی",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "کمره",
  "chat.attach.camera_desc": "انځور واخلئ یا ویډیو ثبت کړئ",
  "chat.attach.camera_desc_photo": "انځور واخلئ",
  "chat.attach.video": "ویډیو ثبت کړئ",
  "chat.attach.video_desc": "لنډه ویډیو ثبت کړئ",
  "chat.attach.library": "ګالري",
  "chat.attach.library_desc": "له خپلې ګالري څخه یې وټاکئ",
  "chat.attach.document": "سند",
  "chat.attach.document_desc": "هر فایل یا PDF ولېږئ",
  "chat.attach.voice": "غږیز پیغام",
  "chat.attach.voice_desc": "غږیز پیغام ثبت کړئ او ولېږئ",
  "chat.attach.ecash": "ecash ولېږئ",
  "chat.attach.ecash_desc": "له خپلې بټوې څخه Cashu sats ولېږئ",
  "chat.attach.location": "موقعیت",
  "chat.attach.location_desc": "خپل اوسنی موقعیت ولېږئ",
  "chat.attach.live": "ژوندۍ خپرونه پیل کړئ",
  "chat.attach.live_desc": "خپله کمره نږدې کسانو ته ژوندۍ خپره کړئ",
  "chat.attach.title": "ضمیمه کړئ",
  "chat.attach.send_anyway": "بیا هم یې ولېږئ",
  "chat.attach.bitchat_unopenable": "ښايي هغوی دا پرانیستلای نه شي",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat کاروي، چې انځورونه او غږیز پیغامونه ښيي، خو نور هر څه د داسې فایل په توګه ښيي چې نه یې شي پرانیستلای. دا به ورسېږي، خو ښايي هغوی یې ونه شي لیدلای.",
  "chat.attach.file": "فایل ضمیمه کړئ",
  "chat.attach.unavailable": "دلته ضمیمې شتون نه لري",
  "chat.attach.not_sent": "ضمیمه ونه لېږل شوه",
  "chat.attach.empty_file": "دا فایل تش دی، نو د لېږلو لپاره هېڅ شی نشته.",
  "chat.attach.read_failed":
    "د دې فایل په لوستلو کې ستونزه پېښه شوه. بل فایل وازمویئ.",
  "chat.attach.caption": "یوه تشریح ورزیاته کړئ…",
  "chat.attach.send": "ضمیمه ولېږئ",
  "chat.attach.generic": "ضمیمه",
  "chat.video_prep.preparing": "ویډیو چمتو کېږي",
  "chat.video_prep.retrying": "کوچنۍ کېږي",
  "chat.video_prep.waiting": "د ویډیو د چمتو کولو په تمه",
  "chat.video_prep.cancel": "د دې ویډیو چمتو کول ودروئ",
  "chat.video_prep.too_large": "دا ویډیو دومره کوچنۍ نه شوه چې ولېږل شي.",
  "chat.video_prep.unreadable": "دا ویډیو پرانیستل نه شوه. بله ویډیو وازمویئ.",
  "chat.video_prep.failed":
    "د دې ویډیو په چمتو کولو کې ستونزه پېښه شوه. بیا هڅه وکړئ.",
  "chat.video_prep.interrupted":
    "تاسو مخکې له دې چې ویډیو چمتو شي، له Airhop ووتلئ. بیا یې د لېږلو هڅه وکړئ.",
  "chat.trim.play": "مخکتنه وچلوئ",
  "chat.trim.pause": "مخکتنه ودروئ",
  "chat.trim.start": "د کلیپ پیل",
  "chat.trim.end": "د کلیپ پای",
  "chat.media.view_full": "انځور په بشپړه پرده وګورئ",
  "chat.media.gone_photo": "انځور په دې وسیله کې نشته",
  "chat.media.gone_video": "ویډیو په دې وسیله کې نشته",
  "chat.media.gone_voice": "غږیز پیغام په دې وسیله کې نشته",
  "chat.media.gone_file": "فایل په دې وسیله کې نشته",
  "chat.media.gone_note":
    "له دې تلیفون څخه پاک شوی، یا ستاسو له زاړه تلیفون څخه نه دی راوړل شوی",
  "chat.media.ask_resend": "بیا یې وغواړئ",
  "chat.media.resend_draft": "کولای شئ هغه {kind} بیا ولېږئ؟",
  "chat.media.kind_photo": "انځور",
  "chat.media.kind_video": "ویډیو",
  "chat.media.kind_voice": "غږیز پیغام",
  "chat.media.kind_file": "فایل",
  "chat.media.pause_voice": "غږیز پیغام ودروئ",
  "chat.media.play_voice": "غږیز پیغام وچلوئ",
  "chat.media.pause_video": "ویډیو ودروئ",
  "chat.media.play_video": "ویډیو وچلوئ",
  "chat.media.voice_back": "5 ثانیې شاته",
  "chat.media.voice_forward": "5 ثانیې مخکې",
  "chat.media.image": "انځور",
  "chat.media.tap_load_photo": "د انځور د راوړلو لپاره ټک وکړئ",
  "chat.media.tap_load_voice": "د غږیز پیغام د راوړلو لپاره ټک وکړئ",
  "chat.media.open_document": "{name} پرانیزئ",
  "chat.media.document": "سند",
  "chat.media.tap_load_video": "د ویډیو د راوړلو لپاره ټک وکړئ",
  "chat.media.video": "ویډیو",
  "chat.media.photo": "انځور",
  "chat.media.close_photo": "انځور بند کړئ",
  "chat.media.save_photo": "انځور په ګالري کې وساتئ",
  "chat.media.share_photo": "انځور شریک کړئ",
  "chat.media.saved_videos": "ویډیو په ګالري کې وساتل شوه",
  "chat.media.saved_photos": "انځور په ګالري کې وساتل شو",
  "chat.media.not_saved": "ونه ساتل شو",
  "chat.media.cant_open": "فایل نه شي پرانیستل کېدای",
  "chat.media.no_app":
    "په دې وسیله کې هېڅ داسې اپ نشته چې دا فایل پرانیزي یا شریک کړي.",
  "chat.media.open_failed":
    "فایل پرانیستل نه شو. ښايي له لنډمهاله حافظې څخه پاک شوی وي.",
  "media.blocked.nostr_only":
    "تاسو دا کس یوازې د یوې ریلې له لارې پېژنئ. یوازې متن شتون لري. انځورونه، فایلونه او غږیز پیغامونه بلوتوث ته اړتیا لري.",
  "media.blocked.private_channel":
    "هغه ضمیمه چې ټولو ته خپرېږي لاسلیک شوې وي، خو کوډ شوې نه وي، نو خصوصي چینل ته د داسې ضمیمې لېږل به هغه ښکاره پرېږدي، په داسې حال کې چې دلته متن کوډ شوی پاتې کېږي.",
  "media.blocked.private_group":
    "هغه ضمیمه چې ټولو ته خپرېږي لاسلیک شوې وي، خو کوډ شوې نه وي، نو خصوصي ډلې ته د داسې ضمیمې لېږل به هغه ښکاره پرېږدي، په داسې حال کې چې دلته متن کوډ شوی پاتې کېږي.",
  "media.blocked.group_voice":
    "ژوندی غږ د ډلې هغو غړو ته رسېږي چې د بلوتوث په رسه کې دي. همدا اوس د دې ډلې هېڅوک په رسه کې نشته. ډلې ته غږیز پیغام انټرنېټ ته اړتیا لري.",
  "media.blocked.group_voice_tor":
    "ژوندی غږ د ډلې هغو غړو ته رسېږي چې د بلوتوث په رسه کې دي. همدا اوس د دې ډلې هېڅوک په رسه کې نشته. تر هغو چې Tor فعال وي، غږیز پیغام د انټرنېټ له لارې نه شي تللای.",
  "media.blocked.group_voice_off":
    "په ډله کې خبرې ژوندی غږ کاروي، چې بند دی. په تنظیماتو کې یې فعال کړئ، تر څو د بلوتوث په رسه کې غړو ته ورسېږئ.",
  "media.blocked.location_channel":
    "د موقعیت چینل د انټرنېټ له لارې خلکو ته رسېږي، او انځورونه، فایلونه او غږیز پیغامونه د بلوتوث له لارې ځي، نو هېڅکله به ونه رسېږي.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "موقعیت شریک شو",
  "chat.location.received_summary": "خپل موقعیت یې شریک کړ",
  "chat.location.title": "موقعیت",
  "chat.location.away": "{distance} {direction} ته",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "په نقشه کې یې پرانیزئ",
  "chat.location.no_forward": "موقعیت نه فارورډ کېږي",
  "chat.location.no_forward_body":
    "موقعیت یوازې یوه کس ته لېږل کېږي. که غواړئ بل څوک یې ولري، خپل موقعیت ورسره شریک کړئ.",
  "chat.location.no_fix":
    "د دې لپاره چې وګورئ څومره لرې دی، د موقعیت اجازه ورکړئ",
  "chat.location.send_title": "خپل موقعیت ولېږئ",
  "chat.location.send_body":
    "{name} به یوازې یو ټکی ویني: چېرته چې تاسو اوس یاست. دا وروسته نه تازه کېږي.",
  "chat.location.send": "موقعیت ولېږئ",
  "chat.location.finding": "ستاسو موقعیت موندل کېږي…",
  "chat.location.no_location": "ستاسو موقعیت ونه موندل شو",
  "chat.location.no_location_body":
    "د موقعیت اجازه ورکړئ او ډاډ ترلاسه کړئ چې د موقعیت خدمتونه فعال دي، بیا هڅه وکړئ.",
  "chat.location.not_delivered": "ستاسو موقعیت ونه لېږل شو",
  "chat.location.not_delivered_body":
    "موقعیت یوازې هغه وخت د لېږلو ارزښت لري چې تازه وي، نو د وروسته لپاره نه ساتل کېږي. کله چې {name} ته رسېدل ممکن وي، بیا هڅه وکړئ.",
  "chat.location.direction.n": "شمال",
  "chat.location.direction.ne": "شمال ختیځ",
  "chat.location.direction.e": "ختیځ",
  "chat.location.direction.se": "سویل ختیځ",
  "chat.location.direction.s": "سویل",
  "chat.location.direction.sw": "سویل لوېدیځ",
  "chat.location.direction.w": "لوېدیځ",
  "chat.location.direction.nw": "شمال لوېدیځ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "زنګ ولېږل شو",
  "chat.ring.received_summary": "زنګ یې درولېږه",
  "chat.ring.alert.title": "{sender} زنګ درلېږي",
  "chat.ring.alert.body": "خپل پیغامونه وګورئ",
  "chat.ring.alert.open": "پرانیزئ",
  "chat.ring.alert.snooze": "د 1 ساعت لپاره یې وځنډوئ",
  "chat.ring.sent_snoozed": "زنګ ولېږل شو · ځنډول شوی",
  "chat.ring.sent_too_soon": "زنګ ولېږل شو · ډېر ژر",
  "chat.ring.sent_not_allowed": "زنګ ولېږل شو · اجازه نشته",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "دلته غږیز پیغامونه شتون نه لري",
  "chat.voice.hold_live": "د ژوندیو خبرو لپاره ګوته ونیسئ",
  "chat.voice.hold_record": "د غږیز پیغام د ثبتولو لپاره ګوته ونیسئ",
  "chat.voice.cancel_recording": "ثبتول لغوه کړئ",
  "chat.voice.slide_cancel": "د لغوه کولو لپاره کش کړئ",
  "chat.voice.release_cancel": "د لغوه کولو لپاره ګوته پورته کړئ",
  "chat.voice.a11y_toggle": "د خبرو د پیلولو یا درولو لپاره دوه ځله ټک وکړئ.",
  "chat.voice.limit_reached":
    "د دوو دقیقو حد پوره شو، د لېږلو لپاره ګوته پورته کړئ",
  "chat.voice.limit_sent": "د دوو دقیقو حد پوره شو، پیغام ولېږل شو",
  "chat.voice.stop_send": "ثبتول ودروئ او ولېږئ",
  "chat.voice.not_recorded": "غږیز پیغام ثبت نه شو",
  "chat.video_note.hold": "د ویډیويي پیغام د ثبتولو لپاره ګوته ونیسئ",
  "chat.video_note.a11y_toggle":
    "د ثبتولو د پیلولو یا درولو لپاره دوه ځله ټک وکړئ.",
  "chat.video_note.not_recorded": "ویډیويي پیغام ثبت نه شو",
  "chat.video_note.limit_sent": "وخت پوره شو، ویډیويي پیغام ولېږل شو",
  "chat.video_note.a11y": "ویډیويي پیغام، د غږ لپاره دوه ځله ټک وکړئ",
  "chat.video_note.sound_on": "غږ فعال کړئ",
  "chat.video_note.sound_off": "غږ بند کړئ",
  "chat.live_video.preview": "ژوندۍ ویډیو",
  "chat.live_video.badge": "ژوندی",
  "chat.live_video.reconnecting": "بیا وصلېږي…",
  "chat.live_video.a11y":
    "{name} ژوندۍ خپرونه کوي. د کتلو لپاره دوه ځله ټک وکړئ.",
  "chat.live_video.live_from": "{name} ژوندۍ خپرونه کوي",
  "chat.live_video.sound": "غږ",
  "chat.live_video.ended": "خپرونه پای ته ورسېده",
  "chat.live_video.title": "ژوندۍ ویډیو",
  "chat.live_video.go_live": "ژوندۍ خپرونه پیل کړئ",
  "chat.live_video.end": "پای ته یې ورسوئ",
  "chat.live_video.ending": "پای ته رسېږي…",
  "chat.live_video.end_title": "ژوندۍ ویډیو پای ته ورسېږي؟",
  "chat.live_video.end_body":
    "پای ته رسول ثبت شوې ویډیو په دې چټ کې ساتي. غورځول ټولو لیدونکو ته وايي چې هغه لرې کړي.",
  "chat.live_video.discard": "وغورځوئ",
  "chat.live_video.keep": "خپرونه جاري وساتئ",
  "chat.live_video.audience_room": "د بلوتوث په رسه کې هر څوک یې کتلای شي.",
  "chat.live_video.audience_dm": "یوازې {name} یې کتلای شي.",
  "chat.live_video.nobody": "همدا اوس هېڅوک په رسه کې نشته چې ویې ګوري.",
  "chat.live_video.signal_good": "سم روان دی",
  "chat.live_video.signal_weak": "شاته پاتې کېږي",
  "chat.live_video.signal_poor": "د ویډیو لپاره ډېر ورو، یوازې غږ لېږل کېږي",
  "chat.live_video.mic": "مایکروفون",
  "chat.live_video.no_sound": "غږ نشته",
  "chat.live_video.flip": "کمره بدله کړئ",
  "chat.live_video.camera_lost": "کمره ودرېده، نو خپرونه پای ته ورسېده",
  "chat.live_video.failed": "ژوندۍ خپرونه پیل نه شوه",
  "chat.live_video.kept_here":
    "د فایل په توګه د لېږلو لپاره ډېره اوږده ده. هر چا چې کتلې، خپله کاپي یې ساتي.",
  "chat.voice.lift_lock":
    "پرته له دې چې ګوته ونیسئ د ثبتولو لپاره پورته یې کش کړئ",
  "chat.voice.live_speaking": "{name} خبرې کوي",
  "chat.voice.live_ended": "پای ته ورسېد",
  "chat.voice.live_stopped": "ژوندی غږ پای ته ورسېد",
  "voice.unavailable": "ژوندی غږ شتون نه لري",
  "voice.recording_stopped": "ثبتول ودرېدل",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "د کمرې اجازه",
  "chat.perm.camera_purpose": "د لېږلو لپاره انځور واخلئ",
  "chat.perm.photo_label": "د انځورونو اجازه",
  "chat.perm.photo_purpose": "د لېږلو لپاره انځور یا ویډیو وټاکئ",
  "chat.perm.photo_save_purpose": "دا په خپله ګالري کې وساتئ",
  "chat.perm.mic_label": "د مایکروفون اجازه",
  "chat.perm.mic_live_purpose": "له نږدې کسانو سره خبرې وکړئ",
  "chat.perm.mic_note_purpose": "غږیز پیغام ثبت کړئ",
  "chat.perm.video_note_purpose": "ویډیويي پیغام ثبت کړئ",
  "chat.perm.live_video_purpose": "ژوندۍ خپرونه پیل کړئ",
  "chat.perm.recording_stopped": "ثبتول ودرېدل",
  "chat.perm.record_failed": "ثبتول پیل نه شول. د مایکروفون اجازې وګورئ.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "واخیستل شو",
  "chat.ecash.reclaimed": "بېرته واخیستل شو",
  "chat.ecash.locked": "بل چا ته قفل شوی",
  "chat.ecash.claiming": "اخیستل کېږي…",
  "chat.ecash.claim": "واخلئ",
  "chat.ecash.claim_amount": "{amount} {unit} واخلئ",
  "chat.ecash.already_claimed": "مخکې اخیستل شوی",
  "chat.ecash.already_claimed_body":
    "د دې ټوکن هر څه مخکې ستاسو په بټوه کې دي، نو هېڅ شی ورزیات نه شو.",

  // ---- Chats: channel info ----
  "chat.info.about": "په اړه",
  "chat.info.group_desc":
    "یوه خصوصي ډله. یوازې غړي یې لوستلای شي، د بلوتوث یا انټرنېټ له لارې.",
  "chat.info.teleported_desc":
    "د دې geohash خانې لپاره یو عام د موقعیت چینل. په خانه کې هر څوک، په Airhop یا bitchat، دا د انټرنېټ له لارې شریکوي. تاسو له لرې یاست، په فزیکي ډول دلته نه یاست.",
  "chat.info.custom_desc":
    "یو ځانګړی چینل. هر څوک چې نوم یې پېژني، له هرې Airhop یا bitchat وسیلې ورسره یوځای کېدای شي.",
  "chat.info.private_e2ee": "خصوصي · له سره تر پایه کوډ شوی",
  "chat.info.public_plain": "عام · ناکوډ شوی",
  "chat.info.teleport_privacy":
    "یو ځای چې تاسو له لرې ورته تللي یاست. د انټرنېټ له لارې په دې خانه کې ټولو ته رسېږي، او د بلوتوث په رسه کې هېچا ته نه.",
  "chat.info.location_off_privacy":
    "موقعیت بند دی، نو دا چینل یوازې د بلوتوث له لارې نږدې وسیلو ته رسېږي. موقعیت فعال کړئ، تر څو د انټرنېټ له لارې د خپلې سیمې خانې ته ورسېږي.",
  "chat.info.invite_privacy":
    "یوازې هغه کسان یې لوستلای شي چې تاسو یې د لینک له لارې بلئ. له نورو ټولو پټ پاتې کېږي، حتی له نږدې کسانو.",
  "chat.info.public_privacy":
    "هر څوک چې یوځای شي، هر پیغام لوستلای شي. د خصوصي خبرو لپاره خصوصي پیغام وکاروئ؛ خصوصي پیغامونه له سره تر پایه کوډ شوي دي.",
  "chat.info.remove_member": "غړی لرې کړئ",
  "chat.info.remove_member_body":
    "{name} له ډلې لرې شي؟ د ډلې کیلي بدلېږي، نو هغوی به نور نوي پیغامونه ونه شي لوستلای.",
  "chat.info.message_member": "{name} ته پیغام ولېږئ",
  "chat.info.remove_member_a11y": "{name} لرې کړئ",
  "chat.info.no_addable":
    "د ورزیاتولو لپاره د رسېدو وړ هېڅ کس نشته. غړي باید نږدې وي.",
  "chat.info.teleported_tag": "{level}  ·  له لرې",
  "chat.info.active": "فعال",
  "chat.info.members": "غړي",
  "chat.info.bookmark": "دا ځای وساتئ",
  "chat.info.remove_bookmark": "له ساتل شویو ځایونو لرې کړئ",
  "chat.info.default_notice":
    "اصلي چینلونه نه شي پرېښودل کېدای. هغوی د Airhop د مېش پروتوکول برخه دي.",
  "chat.info.custom_channel": "ځانګړی چینل",
  "chat.info.geohash": "geohash",
  "chat.info.copy_geohash": "geohash کاپي کړئ",
  "chat.info.relays": "ریلې‌ګانې",
  "chat.info.show_relays": "هغه ریلې‌ګانې وښایئ چې دا چینل وړي",
  "chat.info.relay_custom": "خپله",
  "chat.info.relays_none":
    "هېڅ نشته. دا خانه همدا اوس یوازې د بلوتوث له لارې ده.",
  "chat.info.search_members": "غړي ولټوئ",
  "chat.info.search_members_placeholder": "د غړو لټون…",
  "chat.info.teleported": "له لرې",
  "chat.info.creator": "جوړونکی",
  "chat.info.no_matches": "هېڅ پایله نشته",
  "chat.info.no_one_here": "تر اوسه دلته هېڅوک نشته",
  "chat.info.add_members": "غړي ورزیات کړئ",
  "chat.info.add_selected": "ټاکل شوي غړي ورزیات کړئ",
  "chat.info.add": "ورزیات کړئ",
  "chat.info.leave_group": "ډله پرېږدئ",
  "chat.info.leave_channel": "چینل پرېږدئ",
  "chat.info.leave": "پرېږدئ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "له {date} راهیسې په خبرو کې",
  "chat.contact.verified_since": "له {date} راهیسې تصدیق شوی",
  "chat.contact.anonymous": "بې نومه",
  "chat.contact.anonymous_desc":
    "د geohash مستعار نوم، پرته له داسې دایمي هویت چې تصدیق شي",
  "chat.contact.verified": "تصدیق شوی",
  "chat.contact.verified_desc": "د هغوی QR کوډ مو سکن کړ",
  "chat.contact.verified_desc_compared": "له هغوی سره مو کوډونه پرتله کړل",
  "chat.contact.not_verified": "تصدیق شوی نه دی",
  "chat.contact.not_verified_desc":
    "د هغوی کوډ سکن کړئ، یا په تلیفوني خبرو کې یو کوډ پرتله کړئ، تر څو ډاډ ترلاسه کړئ چې رښتیا هم هغوی دي",
  "chat.contact.e2ee": "له سره تر پایه کوډ شوی",
  "chat.contact.e2ee_nostr":
    "د NIP-17 په ډالۍ پوښ کې نغښتی، نو ریلې‌ګانې یې نه شي لوستلای",
  "chat.contact.e2ee_mesh":
    "Noise XX، او د Airhop وسیلو ترمنځ Double Ratchet هم",
  "chat.contact.copy_nostr": "د Nostr عامه کیلي کاپي کړئ",
  "chat.contact.nostr_key": "د Nostr عامه کیلي",
  "chat.contact.cell_key_note":
    "دا کیلي د هغې سیمې ده چې تاسو پکې سره ولیدل. که له تاسو څخه یو هم ځای بدل کړي، کیلي بدلېږي، او خبرې اترې هم ورسره ودرېږي. اړیکې تبادله کړئ، تر څو په هر ځای کې خبرې جاري وساتئ.",
  "chat.contact.peer_name": "په مېش کې نوم",
  "chat.contact.peer_id": "د مېش پېژند",
  "chat.contact.rename": "نوم بدل کړئ",
  "chat.contact.rename_needs_contact":
    "تاسو د هغو کسانو نوم بدلولای شئ چې کیلي یې لرئ. لومړی اړیکې تبادله کړئ، بیا دا داسې نوم کېږي چې یوازې تاسو یې وینئ.",
  "chat.contact.rename_needs_keys":
    "د دې اړیکې لپاره تر اوسه کیلي نشته. هغوی ته پیغام ولېږئ، یا یې کوډ سکن کړئ، بیا کولای شئ داسې نوم ورکړئ چې یوازې تاسو یې وینئ.",
  "chat.contact.renamed_by_you": "ستاسو له خوا ورکړل شوی نوم",
  "chat.contact.copy_peer_id": "د مېش پېژند کاپي کړئ",
  "chat.contact.verify": "اړیکه تصدیق کړئ",
  "chat.contact.allow_ring": "د زنګ خبرتیاوو ته اجازه",
  "chat.contact.allow_ring_desc":
    "هغوی ته اجازه ورکړئ چې ستاسو د پاملرنې لپاره ستاسو تلیفون ته زنګ ولېږي، حتی که دا خبرې اترې چوپ وي. بې غږه حالت او «مه ځوروئ» بیا هم پلي کېږي.",
  "chat.contact.allow_ring_needs_keys":
    "د دې اړیکې لپاره تر اوسه کیلي نشته. هغوی ته پیغام ولېږئ، یا یې کوډ سکن کړئ، تر څو هغوی ته د زنګ لېږلو اجازه ورکړئ.",
  "chat.contact.allow_ring_master_off":
    "تر هغو چې په تنظیماتو کې «{setting}» فعال نه کړئ، هېڅوک ستاسو تلیفون ته زنګ نه شي لېږلای.",
  "chat.contact.ring_action": "زنګ ولېږئ",
  "chat.contact.ringing": "زنګ لېږل کېږي…",
  "chat.contact.ring_hint_nearby": "زنګ یوازې هغه وخت کار کوي چې هغوی نږدې وي",
  "chat.contact.ring_hint_not_allowed":
    "هغوی تاسو ته د زنګ لېږلو اجازه نه ده درکړې",
  "chat.contact.ring_hint_snoozed": "هغوی د اوس لپاره زنګونه ځنډولي دي",
  "chat.contact.ring_hint_too_soon": "یوه شېبه مخکې ورته زنګ لېږل شوی و",
  "chat.contact.ring_hint_again_in": "{time} وروسته بیا زنګ ولېږئ",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "اعلانونه",
  "chat.notices.post_area": "په دې سیمه کې یو اعلان خپور کړئ",
  "chat.notices.post_mesh": "په مېش کې یو اعلان خپور کړئ",
  "chat.notices.mark_urgent": "بېړنی په نښه کړئ",
  "chat.notices.post": "اعلان خپور کړئ",
  "chat.notices.post_short": "خپور کړئ",
  "chat.notices.delete": "اعلان ړنګ کړئ",
  "chat.notices.delete_title": "دا اعلان ړنګ شي؟",
  "chat.notices.delete_body":
    "له هر چا سره چې دا اعلان دی، غوښتنه ترې کېږي چې لرې یې کړي. تاسو دا کار بېرته نه شئ ګرځولای.",
  "chat.notices.permanent": "تل پاتې",
  "chat.notices.fades_soon": "ژر ورکېږي",
  "chat.notices.1_hour": "1 ساعت",
  "chat.notices.6_hours": "6 ساعته",
  "chat.notices.24_hours": "24 ساعته",
  "chat.notices.7_days": "7 ورځې",
  "chat.notices.fading": "ورکېږي",
  "chat.notices.scope_geo": "سیمه",
  "chat.notices.scope_mesh": "مېش",
  "chat.notices.urgent_short": "بېړنی",
  "chat.notices.permanent_warning":
    "هېڅکله نه ورکېږي. عام او له دې سیمې سره تړلی دی، او تاسو یې بېرته نه شئ راګرځولای.",
  "chat.notices.none":
    "تر اوسه هېڅ اعلان نشته. یو خپور کړئ، تر څو دلته د نورو لپاره پاتې شي.",

  // ---- Chats: search results ----
  "chat.search.photos": "انځورونه",
  "chat.search.videos": "ویډیوګانې",
  "chat.search.audio": "غږ",
  "chat.search.documents": "اسناد",
  "chat.search.links": "لینکونه",
  "chat.search.ecash": "ecash",
  "chat.search.filter_by": "د {filter} له مخې فلټر کړئ",
  "chat.search.no_photos": "تر اوسه هېڅ انځور نشته",
  "chat.search.no_videos": "تر اوسه هېڅ ویډیو نشته",
  "chat.search.no_audio": "تر اوسه هېڅ غږ نشته",
  "chat.search.no_documents": "تر اوسه هېڅ سند نشته",
  "chat.search.no_links": "تر اوسه هېڅ لینک نشته",
  "chat.search.no_ecash": "تر اوسه هېڅ ecash نشته",
  "chat.search.no_photos_matching": "د «{query}» لپاره هېڅ انځور ونه موندل شو",
  "chat.search.no_videos_matching": "د «{query}» لپاره هېڅ ویډیو ونه موندل شوه",
  "chat.search.no_audio_matching": "د «{query}» لپاره هېڅ غږ ونه موندل شو",
  "chat.search.no_documents_matching": "د «{query}» لپاره هېڅ سند ونه موندل شو",
  "chat.search.no_links_matching": "د «{query}» لپاره هېڅ لینک ونه موندل شو",
  "chat.search.no_ecash_matching": "د «{query}» لپاره هېڅ ecash ونه موندل شو",
  "chat.search.result_a11y": "{chat}، {kind} له {sender} څخه",
  "chat.search.result_mine_a11y": "{chat}، {kind}، له تاسو څخه",
  "chat.search.section_chats": "چټونه",
  "chat.search.section_messages": "پیغامونه",
  "chat.search.section_notices": "اعلانونه",
  "chat.search.hint": "پیغامونه او چټونه ولټوئ، یا پورته یو فلټر وټاکئ.",
  "chat.search.no_results": "د «{query}» لپاره هېڅ پایله نشته",
  "chat.search.open_chat": "{name} پرانیزئ",
  "chat.search.message_a11y": "{chat}، له {sender} څخه پیغام: {snippet}",
  "chat.search.message_mine_a11y": "{chat}، ستاسو پیغام: {snippet}",
  "chat.search.notice_a11y": "په {chat} کې له {author} څخه اعلان: {snippet}",
  "chat.search.urgent": "بېړنی ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ټول لوستل شوي وګڼئ",
  "chat.notif.clear_list": "لېست پاک کړئ",
  "chat.notif.title": "خبرتیاوې",
  "chat.notif.clear_short": "پاک کړئ",
  "chat.notif.close": "د خبرتیاوو پاڼه بنده کړئ",
  "chat.notif.none": "تر اوسه هېڅ خبرتیا نشته",
  "chat.notif.none_desc":
    "ستاسو د چینلونو او چټونو پیغامونه، یادونې او اعلانونه دلته ښکاري.",
  "chat.notif.new": "نوي",
  "chat.notif.notice_in": "په {channel} کې اعلان",
  "chat.notif.in_room": "په {room} کې",

  // ---- Chats: forward ----
  "chat.forward.title": "چا ته یې فارورډ کړئ…",
  "chat.forward.to": "{name} ته یې فارورډ کړئ",
  "chat.forward.cant_send_here": "دلته فارورډ نه شي کېدای",
  "chat.forward.cant_send_to": "{name} ته فارورډ نه شي کېدای",
  "chat.forward.too_long_for_dm":
    "د خصوصي پیغام لپاره ډېر اوږد دی. پر ځای یې چینل یا ډلې ته فارورډ کړئ.",
  "chat.forward.too_long_for_public":
    "د عامې خونې لپاره ډېر اوږد دی، چې هلته به د سپیم په توګه پټ شي. پر ځای یې ډلې ته فارورډ کړئ.",
  "chat.forward.channels": "چینلونه",
  "chat.forward.groups": "ډلې",
  "chat.forward.locations": "موقعیتونه",
  "chat.forward.dms": "خصوصي پیغامونه",
  "chat.forward.none": "تر اوسه نور چټونه نشته",
  "chat.forward.app_row": "فارورډ نه شو",
  "chat.forward.app_row_body":
    "دا کرښه د Airhop ده، نه د کوم کس، نو د لېږلو لپاره څه نشته.",
  "chat.forward.has_ecash":
    "په دې کې ecash دی، او هر څوک چې لومړی یې واخلي، پیسې ساتي، نو نه فارورډ کېږي.",
  "chat.forward.public_title": "{name} ته فارورډ شي؟",
  "chat.forward.public_mesh_body":
    "هلته نږدې هر څوک یې لوستلای شي، او بېرته نه شي راګرځول کېدای.",
  "chat.forward.public_geo_body":
    "په دې سیمه کې هر څوک یې هلته لوستلای شي، د انټرنېټ په عامو ریلې‌ګانو کې هم، او بېرته نه شي راګرځول کېدای.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "مېش پیلېږي…",
  "mesh.banner.no_bluetooth": "په دې وسیله کې بلوتوث نشته · یوازې انټرنېټ",
  "mesh.banner.bluetooth_off": "بلوتوث بند دی · مېش شتون نه لري",
  "mesh.banner.bluetooth_off_wifi": "بلوتوث بند دی · مېش د Wi-Fi له لارې چلېږي",
  "mesh.banner.permission_needed": "د بلوتوث اجازې ته اړتیا ده",
  "mesh.banner.blocked": "بلوتوث منع شوی · په تنظیماتو کې یې اجازه ورکړئ",
  "mesh.banner.advertising_unsupported":
    "دا تلیفون نور لیدلای شي، خو نور یې نه شي موندلای",
  "mesh.banner.paused": "مېش درول شوی · تاسو «لرې» یاست",
  "mesh.banner.location_off":
    "موقعیت بند دی · د موقعیت چینلونه یوازې نږدې کسانو ته رسېږي",
  "mesh.banner.battery_saver": "د بیټرۍ سپمونه · لږ ځله لټون کېږي",
  "mesh.banner.wipe_incomplete":
    "پاکول بشپړ نه شول · ښايي ځینې معلومات پاتې وي، په بیا پرانیستلو یې بیا هڅه کېږي",
  "mesh.banner.identity_elsewhere":
    "ستاسو هویت په بل تلیفون کې هم دی · هغه یې پاک کړئ چې نه یې کاروئ",
  "mesh.banner.wifi_off": "Wi-Fi بند دی · لوی فایلونه ورو لېږل کېږي",
  "mesh.banner.clock_skew": "د دې تلیفون ساعت غلط دی · نېټه او وخت اتومات کړئ",
  "mesh.banner.internet_off": "انټرنېټ بند دی · یوازې بلوتوث",
  "mesh.banner.relaying": "ځایي کسان نشته · د Nostr له لارې لېږل کېږي",
  "mesh.banner.tor": "Tor فعال دی · انټرنېټي ترافیک له Tor تېرېږي",
  "mesh.banner.tor_starting": "Tor پیلېږي · وصلېږي",
  "mesh.banner.tor_blocked": "Tor وصل نه شو · مېش لا هم کار کوي",
  "mesh.banner.gateway":
    "د انټرنېټ دروازه فعاله ده · د نږدې کسانو پیغامونه تېروي",
  "mesh.banner.bridge": "د مېش پل فعال دی · عام چټ نښلول شوی",
  "mesh.banner.background_limits": "ښايي {brand} په شالید کې مېش ودروي",
  "mesh.banner.action.turn_on": "فعال کړئ",
  "mesh.banner.action.allow": "اجازه ورکړئ",
  "mesh.banner.action.resume": "بیا پیل کړئ",
  "mesh.banner.action.fix": "سم یې کړئ",
  "mesh.banner.hint.resume": "مېش بیا پیلوي",
  "mesh.banner.hint.enable_bluetooth":
    "له Android څخه غواړي چې بلوتوث فعال کړي",
  "mesh.banner.hint.app_settings":
    "د سیسټم په تنظیماتو کې د Airhop اجازې پرانیزي",
  "mesh.banner.hint.battery_settings":
    "د دې تلیفون د شالید فعالیت تنظیمات پرانیزي",
  "mesh.banner.hint.tor_settings": "د Airhop د Tor تنظیمات پرانیزي",
  "mesh.banner.hint.enable_location":
    "د موقعیت اجازه غواړي، یا تشریح کوي چې څنګه یې په تنظیماتو کې ورکړئ",
  "mesh.banner.dismiss": "لرې کړئ: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "دا لیکنه د تل لپاره پټوي",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "نږدې کسان لټول کېږي…",
  "mesh.radar.starting": "مېش پیلېږي…",
  "mesh.radar.no_bluetooth": "په دې وسیله کې بلوتوث نشته",
  "mesh.radar.bluetooth_off": "بلوتوث بند دی · لټون نه کېږي",
  "mesh.radar.permission_needed": "د بلوتوث اجازې ته اړتیا ده",
  "mesh.radar.blocked": "بلوتوث منع شوی",
  "mesh.radar.hint_rings": "کړۍ د BLE د سیګنال ځواک ښيي، نه واټن",
  "mesh.radar.hint_checking": "بلوتوث او اجازې کتل کېږي",
  "mesh.radar.hint_internet": "پیغامونه بیا هم د انټرنېټ له لارې ځي",
  "mesh.radar.hint_turn_on": "د کسانو د موندلو لپاره بلوتوث فعال کړئ",
  "mesh.radar.hint_allow": "د کسانو د موندلو لپاره بلوتوث ته اجازه ورکړئ",
  "mesh.radar.hint_allow_settings":
    "د کسانو د موندلو لپاره په تنظیماتو کې بلوتوث ته اجازه ورکړئ",
  "mesh.radar.signal_strong": "قوي",
  "mesh.radar.signal_medium": "منځنی",
  "mesh.radar.signal_weak": "کمزوری",
  "mesh.radar.you_center": "تاسو، د مېش په منځ کې",
  "mesh.radar.sonar_hint":
    "د سونار یوه څپه غږوي. لټون له مخکې پرله پسې روان دی.",
  "mesh.radar.paused": "مېش درول شوی · تاسو «لرې» یاست",
  "mesh.radar.ring_hint": "د کړۍ ځای د سیګنال ځواک ښيي، نه واټن",
  "mesh.radar.set_online":
    "د کسانو د موندلو لپاره، په «تاسو» ټب کې خپل حالت «آنلاین» کړئ",
  "mesh.radar.peer_in_range": "{name}، په رسه کې",
  "mesh.radar.peer_recent": "{name}، په دې وروستیو کې لیدل شوی",
  "mesh.radar.relay_in_range": "{name}، تېرونکې وسیله، په رسه کې",
  "mesh.radar.relay_recent": "{name}، تېرونکې وسیله، په دې وروستیو کې لیدل شوې",
  "mesh.radar.peer_hint": "د دې کس لپاره د پیغام یا تادیې انتخابونه پرانیزي",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "نږدې هېڅ کس نشته",
  "mesh.peer.none_desc":
    "د بلوتوث په رسه کې د Airhop یا bitchat نورې وسیلې دلته ښکاري.",
  "mesh.peer.id_copied": "د مېش پېژند کاپي شو",
  "mesh.peer.copy_id": "د مېش پېژند کاپي کړئ",
  "mesh.peer.their_name": "د {name} په نوم پېژندل کېږي",
  "mesh.peer.in_range": "په رسه کې",
  "mesh.peer.relay": "تېرونکې وسیله",
  "mesh.peer.relay_body":
    "یوه راډیو چې یو چا د مېش د پراخولو لپاره فعاله پرېښې ده. داسې پیغامونه وړي چې نه یې شي لوستلای. دلته هېڅوک نشته چې پیغام ورته ولېږئ.",
  "mesh.peer.relay_firmware": "فرمویر {version}",
  "mesh.peer.relay_named": "{name}، تېرونکې وسیله",
  "mesh.peer.send_dm": "خصوصي پیغام ولېږئ",
  "mesh.peer.message": "پیغام",
  "mesh.peer.send_sats": "ecash ولېږئ",
  "mesh.peer.view_peer_online": "{name} وګورئ، آنلاین",
  "mesh.peer.view_relay_online": "{name} وګورئ، آنلاین، تېرونکې وسیله",
  "mesh.peer.last_seen_at": "وروستی ځل {ago} لیدل شوی",
  "mesh.peer.direct": "مستقیمه نښلېدنه",
  "mesh.peer.check_distance": "واټن معلوم کړئ",
  "mesh.peer.checking": "کتل کېږي",
  "mesh.peer.no_reply": "ځواب نشته",
  "mesh.peer.no_reply_hint": "ښايي ځای یې بدل کړی وي، یا یې اپ ځواب نه ورکوي",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "سیمه",
  "mesh.level.province": "ولایت",
  "mesh.level.city": "ښار",
  "mesh.level.neighborhood": "ګاونډ",
  "mesh.level.block": "کوڅه",
  "mesh.level.building": "ودانۍ",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "د لګولو وړ",
  "wallet.balance.unit_hint": "د ساتوشي او بټ کوین ترمنځ بدلېږي",
  "wallet.balance.a11y": "بیلانس {value} {unit}",
  "wallet.balance.locked":
    "د بټوې حافظه قفل ده. ستاسو ecash په یوه کوډ شوي فایل کې ساتل کېږي چې کیلي یې د وسیلې د کیلیو په خوندي ځای کې ده، او هغه پرانیستل نه شو. خپله وسیله خلاصه کړئ او Airhop بیا پرانیزئ.",
  "wallet.balance.tor_blocked":
    "Tor فعال دی، نو ضرابخانو ته غوښتنې بندې دي: دا به په ښکاره انټرنېټ ووځي او ستاسو IP به ستاسو له ecash سره وتړي. د مېش له لارې لېږل او ترلاسه کول لا هم کار کوي. که بیا هم غواړئ ضرابخانو ته ورسېږئ، په تنظیماتو کې «{setting}» فعال کړئ.",
  "wallet.balance.offline":
    "آفلاین. تاسو لا هم نږدې کسانو ته پیسې ورکولای او ټوکنونه لېږلای شئ.",
  "wallet.balance.internet_off":
    "انټرنېټ بند دی، نو بټوه یوازې نږدې کار کوي. ضرابخانو ته د رسېدو لپاره په تنظیماتو کې «{setting}» فعال کړئ.",
  "wallet.balance.unconfirmed_note":
    "{amount} لا د ضرابخانې له خوا نه دی تایید شوی",
  "wallet.balance.reserved_note":
    "{amount} د یوه روان لېږلو لپاره جلا ساتل شوی",
  "wallet.balance.other_mint_note":
    "{amount} د یوې بلې ضرابخانې په جلا حساب کې",
  "wallet.balance.test_mint_note":
    "د یوې ازمېښتي ضرابخانې د لوبې پیسې پکې شاملې دي. دا بټ کوین نه دي او نه شي ایستل کېدای.",
  "wallet.token": "ټوکن",
  "wallet.action.send_disabled":
    "د ecash ټوکن ولېږئ، بیلانس تش دی نو شتون نه لري",
  "wallet.action.scan": "سکن کړئ",
  "wallet.action.scan_a11y": "ټوکن، د تادیې غوښتنه یا npub سکن کړئ",
  "wallet.choose.paste": "ټوکن پېسټ کړئ",
  "wallet.choose.paste_desc": "بې انټرنېټه کار کوي",
  "wallet.choose.scan": "QR کوډ سکن کړئ",
  "wallet.choose.scan_desc": "له هرې بټوې یو Cashu ټوکن",
  "wallet.choose.topup": "د Lightning له لارې پیسې ورزیاتې کړئ",
  "wallet.choose.topup_desc": "له هرې Lightning بټوې یوه غوښتنه تادیه کړئ",
  "wallet.choose.token": "ټوکن جوړ کړئ",
  "wallet.choose.token_desc": "شریک یې کړئ یا QR کوډ یې وښایئ، حتی بې انټرنېټه",
  "wallet.choose.zap": "یوې Nostr اړیکې ته zap ولېږئ",
  "wallet.choose.zap_desc": "د هغوی npub ته، د انټرنېټ له لارې",
  "wallet.choose.invoice": "د Lightning غوښتنه تادیه کړئ",
  "wallet.choose.invoice_desc": "هرې Lightning بټوې ته پیسې وباسئ",
  "wallet.choose.tor_paused": "تر هغو چې Tor فعال وي، درول شوی",
  "wallet.choose.offline": "انټرنېټ ته اړتیا لري",
  "wallet.choose.internet_off": "انټرنېټ بند دی",
  "wallet.choose.needs_mint": "لومړی یوه ضرابخانه ورزیاته کړئ",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ټوکن جوړ نه شو",
  "wallet.send.unverified_note":
    "د دې تادیې یوه برخه هغه ecash دی چې ضرابخانې لا نه دی تایید کړی.",
  "wallet.send.title": "د ecash لېږل",
  "wallet.send.amount_in": "اندازه په {unit}",
  "wallet.send.body":
    "له هغه ecash څخه بې انټرنېټه جوړېږي چې دمخه یې لرئ. تر هغه چې تاسو تایید نه کړئ چې ټوکن ورسېد، هېڅ شی د تل لپاره ستاسو له بیلانس نه وځي.",
  "wallet.send.fee_note":
    "{spend} {unit} ستاسو له بیلانس وځي؛ اضافي {fee} د ضرابخانې هغه فیس پوره کوي چې کنه به یې هغوی ورکاوه",
  "wallet.send.qr_too_big":
    "دا ټوکن په ډېرو سکو وېشل شوی او په QR کوډ کې نه ځایېږي. پر ځای یې شریک یا کاپي کړئ، یا یې د یوځای کولو لپاره په ضرابخانه کې تازه کړئ.",
  "wallet.send.bearer_note":
    "هر څوک چې دا متن ولري، پیسې د هغه دي. سکې جلا ساتل شوې، نه لګول شوې: که هېچا ته ونه رسېږي، په «فعالیت» کې یې بېرته اخیستلای شئ.",
  "wallet.send.qr_too_big_short":
    "دا ټوکن په ډېرو سکو وېشل شوی او په QR کوډ کې نه ځایېږي. پر ځای یې شریک یا کاپي کړئ.",
  "wallet.send.scan_note":
    "ورته ووایئ چې دا له خپلې بټوې سکن کړي. تر هغه چې یې ترلاسه شوی ونه ګڼئ، بېرته اخیستل کېدای شي.",
  "wallet.send.mesh_note":
    "ټوکن د مېش له لارې د یوه کوډ شوي خصوصي پیغام په توګه ځي. انټرنېټ ته اړتیا نشته.",
  "wallet.send.no_peers_note":
    "د نږدې وسیلو موندلو لپاره د مېش ټب پرانیزئ، یا ټوکن په بله لاره شریک کړئ.",
  "wallet.send.send_to": "{name} ته ولېږئ",
  "wallet.send.memo": "یادښت (اختیاري، له ټوکن سره ځي)",
  "wallet.send.building": "جوړېږي…",
  "wallet.send.build": "ټوکن جوړ کړئ",
  "wallet.send.inexact_body":
    "ستاسو سکې بې انټرنېټه کټ مټ {amount} {unit} نه شي جوړولای. تر ټولو کوچنی ټوکن چې جوړولای یې شئ {spend} {unit} دی، او بې انټرنېټه پاتې پیسې بېرته نه درکول کېږي: اضافي {extra} {unit} ترلاسه کوونکي ته ځي.",
  "wallet.send.send_amount": "{amount} ولېږئ",
  "wallet.send.sent_to": "{amount} {unit} {name} ته ولېږل شول",
  "wallet.send.sent_to_body":
    "{route} تر هغه چې تاسو تایید کړئ چې هغوی ترلاسه کړ، یا ضرابخانه خبر ورکړي چې ټوکن نغد شو، په «فعالیت» کې بېرته اخیستل کېدای شي.",
  "wallet.send.copy_token": "ټوکن کاپي کړئ",
  "wallet.send.share_token": "ټوکن شریک کړئ",
  "wallet.send.open_in_wallet": "دا ټوکن په بله بټوه کې پرانیزئ",
  "wallet.send.open_in_wallet_short": "په بټوه کې پرانیزئ",
  "wallet.send.to_peer": "ټوکن یوه نږدې کس ته ولېږئ",
  "wallet.send.to_peer_short": "کس ته ولېږئ",
  "wallet.send.mark_delivered": "ترلاسه شوی یې وګڼئ",
  "wallet.send.they_got_it": "ترلاسه یې کړ",
  "wallet.send.keep_pending": "دا لېږل په تمه وساتئ",
  "wallet.send.decide_later": "وروسته پرېکړه وکړئ",
  "wallet.send.no_peers": "په رسه کې هېڅ کس نشته",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "دا ستاسو خپله تادیه ده",
  "wallet.receive.own_payment_body":
    "دا سکې لا هم د هغه لېږلو لپاره جلا ساتل شوې چې تاسو لا نه دی بشپړ کړی، نو د اخیستلو لپاره څه نشته. په هغه تادیه «بېرته یې واخلئ» وکاروئ چې سمدستي ستاسو بیلانس ته راستنې شي.",
  "wallet.receive.already_have": "دمخه ستاسو په بټوه کې دی",
  "wallet.receive.already_have_body":
    "د دې ټوکن هر څه دمخه دلته ساتل شوي، نو هېڅ شی ورزیات نه شو. بیلانسونه نه دي بدل شوي.",
  "wallet.receive.claiming": "لا هم د ضرابخانې په تمه",
  "wallet.receive.claiming_body":
    "د دې ټوکن پخوانی اخیستل لا د ضرابخانې له خوا نه دی تایید شوی، نو هېڅ نوی شی ونه لېږل شو. بټوه یې په خپله حل کوي. که ضرابخانې دا هېڅکله نه وي اخیستی، تاسو یې بیا اخیستلای شئ.",
  "wallet.receive.stored_unconfirmed":
    "له {mint} څخه وساتل شو، خو لا د ضرابخانې له خوا نه دی تایید شوی ({reason}).",
  "wallet.receive.offline": "آفلاین",
  "wallet.receive.redeemed_here":
    "په {mint} کې نغد شو. دا ecash اوس یوازې ستاسو دی: د لېږونکي کاپي نور کار نه کوي.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "په {mint} کې نغد شو. اوس ثابته ده چې دا ستاسو دی: د لېږونکي د دې ټوکن کاپي نور کار نه کوي.",
  "wallet.receive.pending_unconfirmed":
    "له {mint} څخه وساتل شو، خو ضرابخانې لا نه دی تایید کړی چې نه دی لګول شوی. لاسلیک یې سم دی، نو ټوکن اصلي دی. کله چې آنلاین شئ، له ضرابخانې سره په خپله تایید کېږي.",
  "wallet.receive.dleq_ok": "د ضرابخانې لاسلیک سم دی، نو ټوکن اصلي دی.",
  "wallet.receive.dleq_warning":
    "تر هغه چې آنلاین تایید شي، په نظري ډول کېدای شي لېږونکي دا بل ځای لګولی وي.",
  "wallet.receive.failed": "ترلاسه نه شو",
  "wallet.receive.title": "د ecash ترلاسه کول",
  "wallet.receive.body":
    "یو Cashu ټوکن پېسټ کړئ. آنلاین سمدستي په ضرابخانه کې نغدېږي؛ آفلاین ساتل کېږي او کله چې بېرته آنلاین شئ، له ضرابخانې سره په خپله تایید کېږي.",
  "wallet.receive.scan": "د ecash QR کوډ سکن کړئ",
  "wallet.receive.receiving": "ترلاسه کېږي…",
  "wallet.receive.paste": "له کلیپ بورډ څخه پېسټ کړئ",
  "wallet.receive.trust_mint_body":
    "{mint} یوازې هغه وخت ورزیات کړئ چې په چلوونکي یې باور لرئ: ضرابخانه هغه بټ کوین ساتي چې ستاسو ecash پرې ولاړ دی. ورزیاتول یې یو ځل انټرنېټ ته اړتیا لري؛ له هغې وروسته، د هغې ټوکنونه بې انټرنېټه ترلاسه کېدای شي.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "له {from}… څخه nutzap ترلاسه شو او ستاسو په بټوه کې نغد شو.",
  "wallet.zap.title": "Nostr هویت ته zap لېږل",
  "wallet.zap.not_npub": "npub نه دی",
  "wallet.zap.bad_key": "ناسمه کیلي",
  "wallet.zap.invalid_pubkey": "ناسمه عامه کیلي",
  "wallet.zap.invalid_pubkey_body":
    "npub1… یا د Nostr یوه 64 توریزه hex عامه کیلي ولیکئ.",
  "wallet.zap.sent": "Nutzap ولېږل شو",
  "wallet.zap.body":
    "که هغوی د NIP-61 nutzap معلومات خپاره کړي وي، ecash د هغوی په کیلي قفلېږي نو بل هېڅوک یې نه شي لګولای، او بېرته نه شي اخیستل کېدای. که نه، پر ځای یې د یوه بېرته اخیستلو وړ ټوکن په توګه ځي. تاسو ته به وویل شي چې کوم یو وشو.",
  "wallet.zap.contact": "{name} ته zap ولېږئ",
  "wallet.zap.pubkey_placeholder": "npub1… یا 64 توریز hex",
  "wallet.zap.sending": "لېږل کېږي…",
  "wallet.nostr.copied_body":
    "دا چا ته ورکړئ، او هغوی کولای شي له Airhop یا بلې هرې Nostr بټوې تاسو ته zap ولېږي، بلوتوث ته اړتیا نشته.",
  "wallet.nostr.copy_key":
    "خپله Nostr کیلي کاپي کړئ چې خلک تاسو ته zap ولېږلای شي",
  "wallet.nostr.your_key": "ستاسو Nostr کیلي",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ضرابخانه ورزیاته شوه",
  "wallet.mint.add_failed": "ضرابخانه ورزیاته نه شوه",
  "wallet.mint.added_named": "{name} ورزیاته شوه",
  "wallet.mint.added_body":
    "{mint} {units} صادروي. کیلي یې په دې وسیله کې ساتل شوې دي، نو اوس د هغې ټوکنونه حتی بې انټرنېټه تصدیق کېدای شي.",
  "wallet.mint.remove_plain":
    "{mint} له خپلې بټوې لرې شي؟ ساتل شوې کیلي یې هم ځي، نو د هغې ټوکنونه به نور بې انټرنېټه تصدیق نه شي.",
  "wallet.mint.remove_holdings":
    "{mint} دا لري:\n{holdings}\nلرې کول یې دا ټول له دې وسیلې ړنګوي. لومړی یې وباسئ یا یې ولېږئ.",
  "wallet.mint.title": "ضرابخانې",
  "wallet.mint.none_desc":
    "ضرابخانه ستاسو ecash صادروي او نغدوي. یوه ورزیاته کړئ چې د Lightning له لارې پیسې ورزیاتې کړئ یا له هغې ټوکنونه ومنئ.",
  "wallet.mint.add": "ضرابخانه ورزیاته کړئ",
  "wallet.mint.add_body":
    "ضرابخانه هغه بټ کوین ساتي چې ستاسو ecash پرې ولاړ دی، نو داسې یوه وټاکئ چې هغه بیلانس ورته سپارلای شئ چې هلته یې ساتئ. URL د ساتلو مخکې کتل کېږي. که نه غواړئ په چا باور وکړئ، د Nutshell په مرسته خپله ضرابخانه وچلوئ.",
  "wallet.mint.consolidate_body":
    "یو ټوکن تل یوازې یوه ضرابخانه نوموي، نو هغه بیلانس چې په څو ضرابخانو وېشل شوی وي، له هغې اندازې زیاته نه شي ورکولای چې تر ټولو لویه برخه یې لري. Airhop یې لېږدولای شي: هره بله ضرابخانه د Lightning هغه غوښتنه تادیه کوي چې ستاسو ټاکل شوې ضرابخانه یې صادروي. لږ د لارې فیس لري او انټرنېټ ته اړتیا لري.",
  "wallet.mint.add_short": "ضرابخانه ورزیاته کړئ",
  "wallet.mint.checking": "کتل کېږي…",
  "wallet.mint.remove_with_balance": "بیلانس لرونکې ضرابخانه لرې شي؟",
  "wallet.mint.remove": "ضرابخانه لرې کړئ",
  "wallet.mint.delete_anyway": "بیا هم ړنګ یې کړئ",
  "wallet.mint.consolidate": "ټول بیلانسونه یوې ضرابخانې ته ولېږدوئ",
  "wallet.mint.confirm_with": "له {mint} سره بیلانس وګورئ",
  "wallet.mint.available_amount": "{amount} {unit} شته",
  "wallet.mint.move_everything_to": "هر څه {mint} ته ولېږدوئ",
  "wallet.mint.consolidate_title": "یوې ضرابخانې ته لېږدول",
  "wallet.mint.moving": "لېږدول کېږي…",
  "wallet.mint.move": "ولېږدوئ",
  "wallet.mint.moved": "ولېږدول شول",
  "wallet.mint.moved_body":
    "{amount} {unit} اوس په {mint} کې دي، د Lightning د لارې د {fees} {unit} فیس له کمېدو وروسته.",
  "wallet.mint.nothing_moved": "هېڅ ونه لېږدول شو",
  "wallet.mint.move_pending": "په لاره کې دی",
  "wallet.mint.deposit_pending":
    "{amount} {unit} له {mint} څخه ووتل او {target} ته په لاره کې دي. کله چې لېږد واخیستل شي، رسېږي؛ بټوه د اخیستلو هڅه بیا بیا کوي.",
  "wallet.mint.destination": "· منزل",
  "wallet.mint.will_move": "· لېږدول کېږي",
  "wallet.mint.issued_by": "صادروونکې",
  "wallet.mint.test_badge": "ازمېښتي",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "د Airhop بټوې ته پیسې ورزیاتول",
  "wallet.ln.invoice_failed": "د تادیې غوښتنه جوړه نه شوه",
  "wallet.ln.price_failed": "د دې غوښتنې بیه معلومه نه شوه",
  "wallet.ln.paid": "تادیه شوه",
  "wallet.ln.deposit_credited":
    "غوښتنه تادیه شوه او {mint} {amount} {unit} صادر کړل. دا بیلانس تایید شوی: سمدستي یې بې انټرنېټه لګولای شئ.",
  "wallet.ln.withdrawn":
    "{amount} {unit} د Lightning له لارې ورکړل شول. ضرابخانې {fee} {unit} د لارې فیس واخیست.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} د Lightning له لارې ورکړل شول. ضرابخانې {fee} {unit} د لارې فیس واخیست، او د زېرمې {change} {unit} یې ستاسو بیلانس ته بېرته ورکړل.",
  "wallet.ln.payment_failed": "تادیه ناکامه شوه",
  "wallet.ln.deposit_body":
    "ضرابخانه تاسو ته د تادیې غوښتنه درکوي. له هرې Lightning بټوې یې تادیه کړئ او sats بېرته د داسې ecash په توګه راځي چې بې انټرنېټه یې لګولای شئ.",
  "wallet.ln.pay_invoice_for":
    "د دې غوښتنې {amount} {unit} تادیه کړئ. بټوه د تادیې څارنه کوي او ستاسو ecash به په خپله صادر کړي.",
  "wallet.ln.expired_body":
    "د دې غوښتنې موده پای ته ورسېده. که مو دمخه تادیه کړې وي، بیلانس په خپله درته ورزیاتېږي.",
  "wallet.ln.waiting_expires":
    "د تادیې په تمه · موده یې په {countdown} کې پای ته رسېږي",
  "wallet.ln.withdraw_body":
    "د bolt11 د تادیې غوښتنه پېسټ کړئ او ضرابخانه یې ستاسو له ecash تادیه کوي. لومړی تاسو ته د لارې زېرمه ویل کېږي؛ هر څه چې لاره ونه کاروي، بېرته ستاسو بیلانس ته راځي.",
  "wallet.ln.up_to": "تر {amount} {unit} پورې",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} تادیه کړئ",
  "wallet.ln.deposit_title": "د Lightning له لارې پیسې ورزیاتول",
  "wallet.ln.amount_placeholder": "اندازه په sats",
  "wallet.ln.requesting": "غوښتل کېږي…",
  "wallet.ln.get_invoice": "غوښتنه جوړه کړئ",
  "wallet.ln.copy_invoice": "غوښتنه کاپي کړئ",
  "wallet.ln.open_wallet": "په Lightning بټوه کې یې پرانیزئ",
  "wallet.ln.open_wallet_short": "په بټوه کې پرانیزئ",
  "wallet.ln.waiting": "د تادیې په تمه…",
  "wallet.ln.new_invoice": "نوې د تادیې غوښتنه جوړه کړئ",
  "wallet.ln.new_invoice_short": "نوې غوښتنه",
  "wallet.ln.withdraw_title": "Lightning ته پیسې ایستل",
  "wallet.ln.scan_invoice": "د Lightning د تادیې غوښتنې QR کوډ سکن کړئ",
  "wallet.ln.paid_from": "د تادیې سرچینه",
  "wallet.ln.invoice": "د تادیې غوښتنه",
  "wallet.ln.routing_reserve": "د لارې زېرمه",
  "wallet.ln.reserved": "له بیلانس جلا ساتل شوی",
  "wallet.ln.paying": "تادیه کېږي…",
  "wallet.ln.get_quote": "بیه معلومه کړئ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "بیک اپ جوړ نه شو",
  "wallet.backup.on": "بیک اپ فعال دی",
  "wallet.backup.on_body":
    "اوس ستاسو بیلانس له هغو دولسو کلمو بیا جوړېدای شي.\n\nهر څه چې تاسو ته بل چا درکړي، تر هغه د عبارت له پوښښ بهر پاتې کېږي چې په ضرابخانه کې یې تازه کړئ، او بیارغونې ته ستاسو د ضرابخانو لېست اړین دی، نو هغه هم د کلمو تر څنګ لیکلی وساتئ.",
  "wallet.backup.no_phrase": "هېڅ عبارت نه دی ساتل شوی",
  "wallet.backup.no_phrase_body":
    "د بیارغونې عبارت د وسیلې د کیلیو له خوندي ځای څخه ونه لوستل شو. وسیله خلاصه کړئ او بیا هڅه وکړئ.",
  "wallet.backup.replace_title": "اوسنی عبارت مو بدل شي؟",
  "wallet.backup.replace_body":
    "تاسو دمخه د بیارغونې عبارت لرئ. د بل عبارت بیارغونه هغه بدلوي. هغه سکې چې زوړ عبارت یې پوښي، په دې وسیله کې د لګولو وړ پاتې کېږي، خو نور بیا نه شي رغول کېدای، نو مخکې له دې چې دوام ورکړئ، ډاډ ترلاسه کړئ چې زړې کلمې مو لیکلې دي.",
  "wallet.backup.replace": "بدل یې کړئ",
  "wallet.backup.replace_unseen_body":
    "دا بټوه دمخه د بیارغونې عبارت لري چې د جوړېدو پر مهال ستاسو لپاره جوړ شوی، او ستاسو سکې د هغه لاندې جوړې شوې دي. د بل عبارت بیارغونه هغه د تل لپاره بدلوي. سکې په دې وسیله کې د لګولو وړ پاتې کېږي او بل ځل چې هره ضرابخانه تازه شي، د نوي عبارت لاندې ځي.",
  "wallet.backup.invalid_phrase": "دا عبارت سم نه دی",
  "wallet.backup.invalid_phrase_body":
    "عبارت یوه دننه کنټرولي شمېره لري او دا عبارت پرې برابر نه دی. وګورئ چې کومه کلمه غلطه لیکل شوې، پاتې شوې یا ځای یې بدل شوی نه وي.",
  "wallet.backup.not_bip39": "دا BIP-39 کلمې نه دي: {words}. لیکدود یې وګورئ.",
  "wallet.backup.add_mint_first": "لومړی یوه ضرابخانه ورزیاته کړئ",
  "wallet.backup.add_mint_first_body":
    "بیارغونه داسې کار کوي چې له ضرابخانې پوښتي چې کومې سکې یې ستاسو لپاره لاسلیک کړې، نو باید پوه شي چې له کومې ضرابخانې وپوښتي. هغه ضرابخانې ورزیاتې کړئ چې کارولې مو، بیا یې بیا ورغوئ.",
  "wallet.backup.restore_failed": "بیارغونه ناکامه شوه",
  "wallet.backup.phrase": "د بیارغونې عبارت",
  "wallet.backup.auth_prompt":
    "تایید کړئ چې تاسو یاست تر څو د بیارغونې عبارت وښودل شي",
  "wallet.backup.state_unconfirmed": "بیک اپ فعال دی خو تایید شوی نه دی",
  "wallet.backup.state_off": "بیک اپ بند دی",
  "wallet.backup.badge_on": "فعال",
  "wallet.backup.badge_unconfirmed": "ناتایید",
  "wallet.backup.badge_off": "بند",
  "wallet.backup.view": "د بیارغونې عبارت وګورئ",
  "wallet.backup.setup": "د بیارغونې عبارت جوړ کړئ",
  "wallet.backup.view_short": "عبارت وګورئ",
  "wallet.backup.setup_short": "جوړ یې کړئ",
  "wallet.backup.restore": "د بیارغونې له عبارت څخه بټوه بیا ورغوئ",
  "wallet.backup.restore_short": "بیارغونه",
  "wallet.backup.setup_title": "د بیارغونې عبارت جوړول",
  "wallet.backup.on_body_short":
    "ستاسو بیلانس په نوې وسیله کې ستاسو له دولسو کلمو بیا جوړېدای شي.",
  "wallet.backup.unconfirmed_body":
    "تاسو هېڅکله د لیکلې کاپي تایید نه دی کړی. اوس مهال کلمې یوازې په دې تلیفون کې شته، حال دا چې بیک اپ د همدې لپاره دی چې د دې تلیفون له ورکېدو وروسته هم پاتې شي. عبارت وګورئ او ویې لیکئ.",
  "wallet.backup.not_covered":
    "{amount} لا تر پوښښ لاندې نه دی. هغه سکې چې تاسو ته درکړل شوې، د لېږونکي رازونه لري، نو یوازې هغه وخت ستاسو د عبارت لاندې راځي چې بدلې شي. د هغو د خوندي کولو لپاره یوه ضرابخانه تازه کړئ.",
  "wallet.backup.off_body":
    "ستاسو ecash یوازې په دې تلیفون کې شته. که دا ورک شي، هېڅوک پیسې بیا نه شي ترلاسه کولای، تاسو هم نه. د بیارغونې عبارت دولس کلمې دي چې ستاسو بیلانس هر ځای بیا جوړولای شي.",
  "wallet.backup.about_to_see":
    "تاسو به اوس دولس کلمې ووینئ. همدا کلمې پیسې دي.",
  "wallet.backup.exact_order":
    "دولس کلمې، په همدې کټ مټ ترتیب. هر څوک چې دا ولري، ستاسو بیلانس لري.",
  "wallet.backup.verify_body":
    "هغه عبارت چې هېچا نه وي لیکلی، تر دې هم بد دی چې هېڅ عبارت ونه لرئ، ځکه د خوندیتوب جال ښکاري خو په اصل کې نشته. د تایید لپاره دوه کلمې.",
  "wallet.backup.verify_mismatch": "دا سمون نه لري. خپله لیکلې کاپي وګورئ.",
  "wallet.backup.restore_body":
    "دولس کلمې ولیکئ. Airhop ستاسو سکې بیا جوړوي او له هرې ضرابخانې پوښتي چې کومې یې لاسلیک کړې، نو بیلانس د ضرابخانې له ساتل شویو ریکارډونو بېرته راځي.",
  "wallet.backup.warn_secret":
    "هر څوک چې یې ولولي، ستاسو بیلانس اخیستلای شي. سکرین شاټ یې مه اخلئ او په دې تلیفون کې یې مه ساتئ.",
  "wallet.backup.warn_paper":
    "پر کاغذ یې ولیکئ او په یوه خوندي ځای کې یې وساتئ. که تلیفون له منځه ولاړ شي، Airhop یې بیا نه شي درښودلای.",
  "wallet.backup.warn_scope":
    "دا یوازې ستاسو ecash بیا جوړوي. ستاسو هویت، چټونه او اړیکې پکې نه دي شاملې.",
  "wallet.backup.warn_mints":
    "بیارغونه باید له ضرابخانې وپوښتي چې کومې سکې یې لاسلیک کړې، نو د خپلو ضرابخانو لېست د کلمو تر څنګ ولیکئ.",
  "wallet.backup.preparing": "چمتو کېږي…",
  "wallet.backup.show_phrase": "زما عبارت وښایئ",
  "wallet.backup.your_phrase": "ستاسو د بیارغونې عبارت",
  "wallet.backup.write_down": "دا ولیکئ",
  "wallet.backup.copy_phrase": "د بیارغونې عبارت کلیپ بورډ ته کاپي کړئ",
  "wallet.backup.copy_clipboard": "کلیپ بورډ ته کاپي کړئ",
  "wallet.backup.written_down": "ما لیکلې دي",
  "wallet.backup.check_copy": "خپله کاپي وګورئ",
  "wallet.backup.confirm": "تایید کړئ",
  "wallet.backup.restore_title": "له عبارت څخه بیارغونه",
  "wallet.backup.phrase_placeholder": "دولس کلمې، په تشو ځایونو جلا شوې",
  "wallet.backup.no_mints_yet":
    "لا هېڅ ضرابخانه نه ده ورزیاته شوې. بیارغونه باید له یوې ټاکلې ضرابخانې وپوښتي، نو لومړی هغه ورزیاتې کړئ چې کارولې مو.",
  "wallet.backup.scanning": "لټول کېږي…",
  "wallet.backup.restore_progress": "{mint} · د کیلیو ټولګه {step} له {total}",
  "wallet.backup.will_scan":
    "دا به ولټول شي: {mints}. له هغې ضرابخانې چې تاسو نه وي ورزیاته کړې، هېڅکله پوښتنه نه کېږي، نو بیلانس یې پټ پاتې کېږي.",
  "wallet.backup.word_n": "کلمه {position}",
  "wallet.backup.unreachable_mints":
    "دغو ته ونه رسېدل شو: {mints}. هر بیلانس چې هلته وي، لا هم هلته شته. کله چې ښه نښلېدنه ولرئ، بیا هڅه وکړئ.",
  "wallet.backup.nothing_recovered":
    "له لټول شویو ضرابخانو هېڅ شی بېرته ترلاسه نه شو.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ترلاسه شوی وګڼل شي؟",
  "wallet.delivered.body":
    "دا کار {amount} {unit} د تل لپاره خوشې کوي. که په رښتیا نه وي رسېدلي، نو بېرته یې نه شئ اخیستلای.",
  "wallet.delivered.body_generic":
    "دا کار جلا ساتل شوې اندازه د تل لپاره خوشې کوي. که په رښتیا نه وي رسېدلې، نو بېرته یې نه شئ اخیستلای.",
  "wallet.delivered.cancel": "لا نه",
  "wallet.delivered.confirm": "ترلاسه یې کړ",
  "wallet.reclaim.title": "دا ټوکن بېرته واخیستل شي؟",
  "wallet.reclaim.body":
    "{amount} {unit} بېرته ستاسو بیلانس ته ځي، او هغه ټوکن چې تاسو ورکړی، کله چې ضرابخانې ته رسېدل وشي، نور کار نه کوي. که هغوی تر هغه مخکې نغد کړي، د هغوی پاتې کېږي.",
  "wallet.reclaim.keep": "په تمه یې وساتئ",
  "wallet.reclaim.confirm": "بېرته یې واخلئ",
  "wallet.reclaim.claimed_title": "هغوی دمخه اخیستی دی",
  "wallet.reclaim.claimed_body":
    "ضرابخانه وايي چې دا ټوکن دمخه نغد شوی، نو {amount} {unit} هغوی ته رسېدلي او ستاسو بیلانس ته هېڅ بېرته نه دي راغلي.",
  "wallet.copied.token_body":
    "ټوکن ستاسو په کلیپ بورډ کې دی. تر هغه چې یې ترلاسه شوی ونه ګڼئ دلته جلا ساتل کېږي، نو که لومړۍ هڅه ناکامه شي، بیا یې پېسټ کولای شئ.",
  "wallet.copied.refused_token_body":
    "ټوکن ستاسو په کلیپ بورډ کې دی. دا بټوه یې نور نه شمېري، نو هغه چا ته یې بېرته ورکولای شئ چې درلېږلی یې و.",
  "wallet.copied.phrase_body":
    "د پټنومونو په یوه ساتونکي اپ کې یې پېسټ کړئ، بیا خپل کلیپ بورډ پاک کړئ. نور اپونه کلیپ بورډ لوستلای شي، او په ځینو حالتونو کې ستاسو نورو وسیلو ته هم ځي.",
  "wallet.refresh.failed": "تازه کول ناکام شول",
  "wallet.refresh.partly": "یوه برخه تازه شوه",
  "wallet.refresh.done": "تازه شو",
  "wallet.refresh.unreachable": "{mints} ته ونه رسېدل شو. نور هر څه تازه دي.",
  "wallet.refresh.swapped":
    "{amount} {unit} تایید شول او له تازه ecash سره بدل شول.",
  "wallet.refresh.secured":
    "{amount} {unit} اوس ستاسو د بیارغونې عبارت تر پوښښ لاندې دي.",
  "wallet.refresh.refused":
    "{amount} {unit} ضرابخانې رد کړل او ستاسو له بیلانس لرې شول. ټوکن په «فعالیت» کې ساتل کېږي.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} لا هم د ضرابخانې په تمه دي او وروسته به تایید شي.",
  "wallet.refresh.all_confirmed":
    "دلته هر څه دمخه له ضرابخانې سره تایید شوي وو.",
  "wallet.pending.reserved_desc":
    "جوړ او جلا ساتل شوی، رسېدل یې نه دي تایید شوي. سکې ستاسو له بیلانس بهر ساتل کېږي تر څو دوه ځله ونه لګول شي.",
  "wallet.pending.locked_desc":
    "دمخه د ترلاسه کوونکي په کیلي قفل شوی، نو یوازې هغوی یې لګولای شي. بس لا هغوی ته نه دی رسېدلی. د بشپړولو لپاره ټوکن شریک کړئ.",
  "wallet.pending.show_qr": "دا ټوکن د QR کوډ په توګه وښایئ",
  "wallet.pending.copy_again": "ټوکن بیا کاپي کړئ",
  "wallet.pending.share_again": "ټوکن بیا شریک کړئ",
  "wallet.pending.mark_delivered": "ترلاسه شوی یې وګڼئ",
  "wallet.pending.delivered": "ترلاسه شو",
  "wallet.pending.reclaim_into": "دا ټوکن بېرته خپل بیلانس ته واخلئ",
  "wallet.activity.title": "فعالیت",
  "wallet.activity.none": "لا هېڅ نشته",
  "wallet.activity.none_hint":
    "ecash درته نوی دی؟ پورته پر {help} ټک وکړئ چې وګورئ څنګه کار کوي.",
  "wallet.activity.show_fewer": "لږې تادیې وښایئ",
  "wallet.activity.show_less": "لږ وښایئ",
  "wallet.activity.received_unconfirmed": "ترلاسه شو، تایید شوی نه دی",
  "wallet.activity.received": "ترلاسه شو",
  "wallet.activity.receive_failed": "ترلاسه کول ناکام شول",
  "wallet.activity.reclaimed": "بېرته واخیستل شو",
  "wallet.activity.send_failed": "لېږل ناکام شول",
  "wallet.activity.sent": "ولېږل شو",
  "wallet.activity.status_pending": "په تمه",
  "wallet.activity.status_failed": "ناکام",
  "wallet.activity.status_reclaimed": "بېرته اخیستل شوی",
  "wallet.activity.status_expired": "پای ته رسېدلی",
  "wallet.activity.ln_deposit": "د Lightning له لارې پیسې ورزیاتول",
  "wallet.activity.ln_withdrawal": "Lightning ته پیسې ایستل",
  "wallet.activity.nutzap_received": "Nutzap ترلاسه شو",
  "wallet.activity.nutzap_claiming": "Nutzap، اخیستل کېږي",
  "wallet.activity.spent_removed": "لګول شوې سکې لرې شوې",
  "wallet.activity.refreshed": "له ضرابخانې سره وکتل شو",
  "wallet.activity.refreshing": "له ضرابخانې سره کتل کېږي",
  "wallet.activity.copy_refused": "رد شوی ټوکن کاپي کړئ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "مېش آفلاین دی",
  "wallet.mesh_offline_body":
    "د مېش خدمت نه چلېږي، نو ټوکن چا ته نه شي سپارل کېدای. په «فعالیت» کې جلا ساتل کېږي.",
  "wallet.xfer.route_mesh": "د مېش له لارې مستقیم د هغوی وسیلې ته وسپارل شو.",
  "wallet.xfer.route_nostr":
    "هغوی د بلوتوث له رسې بهر وو، نو پر ځای یې د انټرنېټ له لارې ولاړ.",
  "wallet.xfer.route_courier":
    "همدا اوس هغوی ته لاره نشته. نورې وسیلې به یې وړي، او کله چې یوه یې هغوی ته ورسېږي، ورسپارل کېږي.",
  "wallet.xfer.route_queued":
    "هغوی لا د رسېدو وړ نه دي. په کتار کې دی او څنګه چې د رسېدو وړ شي، لېږل کېږي.",
  "wallet.xfer.route_too_large_airhop":
    "د انټرنېټ یا قاصد له لارې د تګ لپاره ډېر لوی دی. کله چې هغوی بېرته په رسه کې شي، د بلوتوث له لارې لېږل کېږي، یا که غواړئ همدا اوس ورته پیسې ورکړئ، ټوکن له «فعالیت» څخه شریک کړئ.",
  "wallet.xfer.route_too_large":
    "هغوی ته د هرې لارې لپاره ډېر لوی دی: دومره لوی ټوکن یوازې د بلوتوث له لارې Airhop لرونکي تلیفون ته رسېږي. د پیسو ورکولو لپاره یې له «فعالیت» څخه شریک کړئ.",
  "wallet.xfer.mesh_offline_body":
    "د مېش خدمت نه چلېږي، نو د ټوکن سپارلو هېڅ لاره نشته. هېڅ شی نه دی کم شوی.",
  "wallet.xfer.could_not_send": "ونه لېږل شو",
  "wallet.xfer.inexact_body":
    "ستاسو سکې بې انټرنېټه کټ مټ {amount} {unit} نه شي جوړولای. تر ټولو کوچنی ټوکن چې جوړولای یې شئ {spend} {unit} دی، او اضافي {extra} {unit} هغوی ته ځي او د بېرته اخیستلو یې هېڅ لاره نشته.",
  "wallet.xfer.send_amount": "{amount} ولېږئ",
  "wallet.xfer.mesh_offline": "مېش آفلاین دی",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "د هغوی په کیلي قفل او Nostr ته خپور شو. که آنلاین وي که نه، د هغوی دی.",
  "wallet.pay.rail_nutzap_dm":
    "د هغوی په کیلي قفل شو. ریلې ونه مانه، نو پر ځای یې د پیغام په توګه هغوی ته ولاړ.",
  "wallet.pay.rail_nutzap_undelivered":
    "د هغوی په کیلي قفل شو، خو لا هېڅ شي یې نه دی وړلی. په کتار کې دی، او ټوکن په «فعالیت» کې دی.",
  "wallet.pay.final":
    "قفل شوې تادیې بېرته نه شي اخیستل کېدای: اوس یوازې د هغوی کیلي دا سکې لګولای شي.",
  "wallet.pay.reclaimable":
    "تر هغه چې تاسو تایید کړئ چې ورسېد، په «فعالیت» کې بېرته اخیستل کېدای شي.",
  "wallet.pay.why_no_relay":
    "په دې ډول ولېږل شو ځکه چې له ریلې سره نښلېدنه نه وه.",
  "wallet.pay.why_no_shared_mint":
    "په دې ډول ولېږل شو ځکه چې په هېڅ داسې ضرابخانه کې کافي پیسې نه لرئ چې هغوی یې مني.",
  "wallet.pay.why_no_nutzap_info":
    "په دې ډول ولېږل شو ځکه چې ترلاسه کوونکي د nutzap معلومات نه دي خپاره کړي (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} {name} ته",
  "wallet.pay.thread_receipt":
    "تاسو {amount} {unit} ولېږل، د هغوی په کیلي قفل.",
  "wallet.pay.title": "د ecash لېږل",
  "wallet.pay.to": "{name} ته",
  "wallet.pay.amount": "اندازه په sats",
  "wallet.pay.memo": "یادښت (اختیاري، عام)",
  "wallet.pay.send": "ولېږئ",
  "wallet.pay.sending": "لېږل کېږي…",
  "wallet.pay.action": "ecash ولېږئ",
  "wallet.pay.confirm_title": "{amount} {unit} {name} ته ولېږل شي؟",
  "wallet.pay.confirm_final":
    "دا د هغوی په کیلي قفلېږي. کله چې ولېږل شي، بېرته نه شي اخیستل کېدای.",
  "wallet.pay.confirm_reclaimable":
    "تر هغه چې هغوی یې نه وي اخیستی، له «فعالیت» څخه یې بېرته اخیستلای شئ.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "د کمرې اجازه",
  "wallet.scan.camera_purpose": "د ecash QR کوډ سکن کړئ",
  "wallet.scan.photo_label": "د انځورونو اجازه",
  "wallet.scan.photo_purpose": "له انځور څخه د ecash QR ولولئ",
  "wallet.scan.no_token": "په هغه انځور کې د ecash ټوکن ونه موندل شو.",
  "wallet.scan.no_invoice":
    "په هغه انځور کې د Lightning د تادیې غوښتنه ونه موندل شوه.",
  "wallet.scan.unreadable": "هغه انځور ونه لوستل شو.",
  "wallet.scan.camera_failed":
    "کمره پیل نه شوه. د کمرې نور اپونه بند کړئ او بیا هڅه وکړئ.",
  "wallet.scan.close": "سکنر بند کړئ",
  "wallet.scan.on_device":
    "په همدې وسیله کې لوستل کېږي؛ هېڅ شی چېرته نه لېږل کېږي.",
  "wallet.scan.aim_token": "کمره د ecash QR کوډ ته ونیسئ.",
  "wallet.scan.aim_invoice": "کمره د Lightning د تادیې غوښتنې QR کوډ ته ونیسئ.",
  "wallet.scan.title_token": "د ecash سکن کول",
  "wallet.scan.title_invoice": "د تادیې غوښتنې سکن کول",
  "wallet.scan.title_any": "د QR کوډ سکن کول",
  "wallet.scan.aim_any": "کمره د ټوکن، د تادیې غوښتنې یا npub QR کوډ ته ونیسئ.",
  "wallet.scan.no_any":
    "په هغه انځور کې ټوکن، د تادیې غوښتنه یا npub ونه موندل شو.",
  "wallet.scan.not_usable": "Airhop دلته دا QR کوډ نه شي کارولای.",
  "wallet.scan.use_camera_a11y": "په کمره سکن کړئ",
  "wallet.scan.use_camera": "کمره وکاروئ",
  "wallet.scan.pick_image_a11y": "له یوه ساتل شوي انځور څخه QR کوډ ولولئ",
  "wallet.scan.pick_image": "له انځورونو وټاکئ",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu څه شی دی؟",
  "wallet.explain.intro":
    "Cashu د بټ کوین لپاره ecash دی. ټوکن یو متن دی چې هر څوک یې ولري، د هغه لپاره پیسې ارزي، او ضرابخانه یې په ړانده ډول لاسلیکوي نو ضرابخانه نه پوهېږي چې چا څه لګولي. نه حساب شته، نه ننوتل. Airhop هېڅکله ستاسو پیسې نه ساتي: ستاسو سکې په دې تلیفون کې دي، او هغه ضرابخانې یې صادروي چې تاسو یې ټاکئ.",
  "wallet.explain.send": "لېږل",
  "wallet.explain.send_desc":
    "یوه اندازه په ټوکن بدلوي چې د بلوتوث له لارې یې نږدې کس ته ورکولای شئ، یا یې د متن په توګه شریکولای شئ. بې انټرنېټه کار کوي. سکې تر هغه جلا ساتل کېږي چې تاسو تایید کړئ چې ورسېد.",
  "wallet.explain.receive": "ترلاسه کول",
  "wallet.explain.receive_desc":
    "د ورزیاتولو لپاره یو ټوکن پېسټ کړئ. آنلاین سمدستي په ضرابخانه کې بدلېږي، چې ثابتوي دا ستاسو دی. آفلاین ناتایید شوی ساتل کېږي او کله چې بېرته آنلاین شئ، له ضرابخانې سره په خپله تایید کېږي.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "یوه Nostr هویت ته پیسې ورکوي. که هغوی د NIP-61 nutzap معلومات خپاره کړي وي، ecash د هغوی په کیلي قفلېږي نو یوازې هغوی یې لګولای شي. کنه د کوډ شوي خصوصي پیغام په توګه ځي. انټرنېټ ته اړتیا لري.",
  "wallet.explain.add_mint": "د ضرابخانې ورزیاتول",
  "wallet.explain.add_mint_desc":
    "هغه ضرابخانه ساتي چې ستاسو ecash صادروي او نغدوي، او د هغې عامه کیلي په لنډمهاله حافظه کې ساتي چې د هغې ټوکنونه بې انټرنېټه تصدیق شي. داسې ضرابخانه وټاکئ چې هغه بیلانس ورته سپارلای شئ چې هلته یې ساتئ.",
  "wallet.explain.phrase": "د بیارغونې عبارت",
  "wallet.explain.phrase_desc":
    "ستاسو سکې له هغو دولسو کلمو جوړېږي چې بټوه یې په پیل کې جوړوي، نو نوی تلیفون کولای شي ستاسو له ضرابخانو په پوښتلو چې کومې سکې یې لاسلیک کړې، بیلانس بیا جوړ کړي. تر هغه چې یې ونه ګورئ او ونه یې لیکئ، یوازې په دې تلیفون کې شته.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "بټوه قفل ده",
  "wallet.err.mint_unreachable": "ضرابخانې ته لاسرسی نشته",
  "wallet.err.tor_blocked": "تر هغو چې Tor فعال وي، بند دی",
  "wallet.err.insufficient": "کافي بیلانس نشته",
  "wallet.err.exact_amount": "دا کټ مټ اندازه نه شي لېږل کېدای",
  "wallet.err.no_mint": "ضرابخانه نشته",
  "wallet.err.mint_unsupported": "ضرابخانه دا کار نه شي کولای",
  "wallet.err.mint_refused": "ضرابخانې رد کړ",
  "wallet.err.unreadable": "ټوکن نه لوستل کېږي",
  "wallet.err.rejected": "ټوکن رد شو",
  "wallet.err.already_spent": "دمخه لګول شوی",
  "wallet.err.change_pending": "تادیه شوه، پاتې پیسې په تمه",
  "wallet.svc.mint_unreachable": "له ضرابخانې سره نښلېدنه ونه شوه.",
  "wallet.svc.mint_http_error": "ضرابخانې د تېروتنې ځواب ورکړ (HTTP {status}).",
  "wallet.svc.tor_ios": "په iOS کې ضرابخانو ته غوښتنې د Tor له لارې نه ځي.",
  "wallet.svc.tor_ios_body":
    "په iOS کې Tor یوازې Nostr پوښي، نو دا غوښتنه به په ښکاره انټرنېټ ضرابخانې ته ورسېږي او ستاسو IP به له دې ecash سره وتړي. په تنظیماتو کې «{setting}» فعال کړئ، یا لومړی Tor بند کړئ. د مېش له لارې د ecash لېږل او ترلاسه کول لا هم کار کوي.",
  "wallet.svc.internet_off":
    "انټرنېټ بند دی، نو ضرابخانې ته رسېدل نه شي کېدای.",
  "wallet.svc.internet_off_body":
    "په تنظیماتو کې «{setting}» فعال کړئ. نږدې د ecash لېږل او ترلاسه کول لا هم کار کوي.",
  "wallet.svc.keys_uncached":
    "د دې ضرابخانې کیلي په دې وسیله کې نه دي ساتل شوې.",
  "wallet.svc.keys_uncached_body":
    "د هغو د راوړلو لپاره یو ځل په آنلاین حالت کې بټوه پرانیزئ.",
  "wallet.svc.phrase_invalid": "دا د بیارغونې عبارت سم نه دی.",
  "wallet.svc.phrase_invalid_body":
    "وګورئ چې کومه کلمه غلطه لیکل شوې یا پاتې شوې نه وي. عبارت یوه دننه کنټرولي شمېره لري، نو یوازې یوه غلطه کلمه ټول عبارت ناسم کوي.",
  "wallet.svc.phrase_unreadable":
    "ستاسو د بیارغونې عبارت په دې تلیفون کې ونه لوستل شو.",
  "wallet.svc.phrase_unreadable_body":
    "هېڅ شی بدل نه شو او نوی عبارت جوړ نه شو. کله چې تلیفون خلاص شي، بیا هڅه وکړئ. تر هغه پورې ستاسو ecash لا هم کار کوي.",
  "wallet.svc.need_mint": "لومړی لږ تر لږه یوه ضرابخانه ورزیاته کړئ.",
  "wallet.svc.need_mint_body":
    "بیارغونه داسې کار کوي چې له ضرابخانې پوښتي چې کومې سکې یې ستاسو لپاره لاسلیک کړې، نو باید پوه شي چې له کومې ضرابخانې وپوښتي.",
  "wallet.svc.restored": "د بیارغونې له عبارت څخه بیا ورغول شو",
  "wallet.svc.storage_locked": "د بټوې حافظه قفل ده.",
  "wallet.svc.storage_locked_body":
    "Airhop ستاسو ecash په یوه کوډ شوي فایل کې ساتي چې کیلي یې د وسیلې د کیلیو په خوندي ځای کې ده. وسیله خلاصه کړئ او اپ بیا پرانیزئ.",
  "wallet.svc.bad_url": "دا سم URL نه دی.",
  "wallet.svc.needs_https": "د ضرابخانې URL باید په https:// پیل شي.",
  "wallet.svc.refuse_http": "د ساده http له لارې د ضرابخانې کارول نه منل کېږي.",
  "wallet.svc.refuse_http_body":
    "د شبکې په لاره کې هر څوک ستاسو ecash لوستلای یا بدلولای شي. د https:// ضرابخانه وکاروئ.",
  "wallet.svc.mint_not_saved": "ضرابخانه ونه ساتل شوه.",
  "wallet.svc.unreadable_token": "دا د لوستلو وړ Cashu ټوکن نه دی.",
  "wallet.svc.unreadable_token_body":
    "ټوکنونه په cashuA یا cashuB پیلېږي. وګورئ چې د کاپي کولو پر مهال څه نه وي پرې شوي.",
  "wallet.svc.keyset_unknown": "دا ټوکن د خپلې ضرابخانې نوې کیلي کاروي.",
  "wallet.svc.keyset_unknown_body":
    "همدا اوس د هغو د راوړلو لپاره ضرابخانې ته رسېدل نه کېږي. هېڅ شی نه دی ورک شوی: کله چې آنلاین شئ، بیا یې ترلاسه کړئ.",
  "wallet.svc.keyset_rotated": "ضرابخانې همدا اوس خپلې کیلي بدلې کړې.",
  "wallet.svc.keyset_rotated_body":
    "مخکې له دې چې څه ولېږدول شي، غوښتنه یې رد کړه، نو ستاسو بیلانس نه دی بدل شوی. یوه دقیقه وروسته بیا هڅه وکړئ.",
  "wallet.svc.wrong_mint":
    "دا ټوکن د هغې ضرابخانې له خوا نه دی لاسلیک شوی چې نوم یې پکې دی.",
  "wallet.svc.wrong_mint_body":
    "لږ تر لږه د یوې سکې لاسلیک د ضرابخانې له کیلیو سره سمون نه لري. هېڅ شی ورزیات نه شو.",
  "wallet.svc.unit_mismatch":
    "د دې ټوکن سکې په هغه پولي واحد کې نه دي چې ټوکن یې نوموي.",
  "wallet.svc.unit_mismatch_body":
    "پر دې {label} لیکل شوی، خو ځینې سکې یې په {actual} کې صادرې شوې دي. له لېږونکي نوی ټوکن وغواړئ. هېڅ شی ورزیات نه شو.",
  "wallet.svc.locked_other": "دا سکې د بل چا په بټوه قفلې دي.",
  "wallet.svc.locked_other_body":
    "یوازې هغه څوک یې اخیستلای شي چې دا ورته قفلې شوې دي. هېڅ شی ورزیات نه شو.",
  "wallet.svc.coins_refused":
    "ضرابخانې دا سکې رد کړې، نو نور نه شمېرل کېږي. ټوکن دلته ساتل کېږي که غواړئ بېرته یې ولېږئ.",
  "wallet.svc.coins_unredeemable":
    "دا سکې په دې ضرابخانه کې نه شي نغدېدای، نو نور نه شمېرل کېږي. ټوکن دلته ساتل کېږي که غواړئ بېرته یې ولېږئ.",
  "wallet.svc.reclaim_refused":
    "ضرابخانې د دې لېږلو سکې بېرته وانه خیستې، نو نور نه شمېرل کېږي. د هغو ټوکن دلته د کاپي کولو لپاره ساتل کېږي.",
  "wallet.svc.locked_ours_offline": "دا تادیه ستاسو په بټوه قفله ده.",
  "wallet.svc.locked_ours_offline_body":
    "کله چې آنلاین شئ، ویې اخلئ. تر هغه پورې بل هېڅوک یې نه شي اخیستلای.",
  "wallet.svc.offline_cap":
    "آفلاین، ناتایید شوی ecash د هرې ضرابخانې لپاره تر {limit} پورې محدود دی.",
  "wallet.svc.offline_unchecked": "دا ecash بې انټرنېټه نه شي کتل کېدای.",
  "wallet.svc.claim_online_body":
    "دا یو هغه وخت واخلئ چې آنلاین شئ او ضرابخانه یې تایید کړای شي.",
  "wallet.svc.already_spent": "دا ecash دمخه لګول شوی.",
  "wallet.svc.already_spent_body":
    "چا چې دا ټوکن لېږلی، لومړی یې په خپله نغد کړی، یا یې همدا ټوکن بل چا ته هم لېږلی.",
  "wallet.svc.amount_positive": "له صفر څخه لویه اندازه ولیکئ.",
  "wallet.svc.coins_raced": "هغه سکې همدا اوس په بله تادیه کې وکارول شوې.",
  "wallet.svc.coins_raced_body":
    "هېڅ شی کم نه شو. بیا هڅه وکړئ او بټوه به بلې سکې وټاکي.",
  "wallet.svc.no_ecash": "لا هېڅ ecash نشته.",
  "wallet.svc.no_ecash_body":
    "یوه ضرابخانه ورزیاته کړئ او د Lightning له لارې پیسې ورزیاتې کړئ، یا له چا یو ټوکن ترلاسه کړئ.",
  "wallet.svc.split_across_mints": "ستاسو بیلانس په څو ضرابخانو وېشل شوی.",
  "wallet.svc.mint_says_spent": "ضرابخانې خبر ورکړ چې دا ecash دمخه لګول شوی.",
  "wallet.svc.issue_against_invoice":
    "د Lightning د تادیې غوښتنې پر وړاندې ecash صادرول",
  "wallet.svc.pay_invoice": "د Lightning د تادیې غوښتنه تادیه کول",
  "wallet.svc.unknown_deposit": "د پیسو نامعلوم ورزیاتول.",
  "wallet.svc.invoice_expired_before":
    "د تادیې غوښتنې موده مخکې له تادیې پای ته ورسېده.",
  "wallet.svc.invoice_expired": "د هغې غوښتنې موده پای ته ورسېده.",
  "wallet.svc.invoice_unpaid": "د تادیې غوښتنه لا نه ده تادیه شوې.",
  "wallet.svc.payment_unknown_after":
    "{reason} د تادیې حالت معلوم نه دی؛ په راتلونکي تازه کولو کې بیا کتل کېږي.",
  "wallet.svc.melt_change_pending": "ستاسو د تادیې غوښتنه تادیه شوه.",
  "wallet.svc.melt_change_pending_body":
    "ضرابخانې لا د لارې ناکارول شوی فیس نه دی بېرته ورکړی. په راتلونکي تازه کولو کې په خپله اخیستل کېږي، او تر هغه پورې هېڅ شی نه ورکېږي.",
  "wallet.svc.mint_did_not_pay":
    "ضرابخانې دا غوښتنه تادیه نه کړه. ستاسو بیلانس نه دی بدل شوی.",
  "wallet.svc.not_an_invoice": "دا د Lightning د تادیې غوښتنه نه ده.",
  "wallet.svc.not_an_invoice_body":
    "د bolt11 داسې غوښتنه پېسټ کړئ چې په lnbc پیلېږي.",
  "wallet.svc.insufficient_for_invoice": "د دې غوښتنې لپاره کافي بیلانس نشته.",
  "wallet.svc.coins_raced_invoice_body":
    "هېڅ شی کم نه شو او غوښتنه تادیه نه شوه. بیا هڅه وکړئ.",
  "wallet.svc.same_mint": "د منزل لپاره بله ضرابخانه وټاکئ.",
  "wallet.svc.same_mint_body":
    "سرچینه او منزل یوه ضرابخانه ده، نو د لېږدولو لپاره څه نشته.",
  "wallet.svc.quote_failed_retried":
    "بیه معلومه نه شوه، د یوځای کولو بیا هڅه وشوه",
  "wallet.svc.amount_unfit_retried":
    "اندازه برابره نه شوه، د یوځای کولو بیا هڅه وشوه",
  "wallet.svc.cannot_size": "د دې لېږد اندازه معلومه نه شوه.",
  "wallet.svc.insufficient_at_mint": "په {mint} کې کافي بیلانس نشته.",
  "wallet.svc.inexact_title":
    "ستاسو سکې بې انټرنېټه کټ مټ {amount} {unit} نه شي جوړولای.",
  "wallet.svc.inexact_detail":
    "تر ټولو کوچنی ټوکن چې لېږلای یې شئ {spend} {unit} دی. بې انټرنېټه پاتې پیسې بېرته نه درکول کېږي، نو اضافي {extra} {unit} ترلاسه کوونکي ته ځي.",
  "wallet.svc.spend_changed":
    "دا لېږل به اوس {spend} {unit} ونیسي، له هغه زیات چې تاسو منلي وو.",
  "wallet.svc.spend_changed_body":
    "کله چې تاسو پرېکړه کوله، ستاسو سکې بدلې شوې. هېڅ شی ونه لېږل شو. د نوې اندازې لیدو لپاره بیا هڅه وکړئ.",
  "wallet.svc.no_single_mint":
    "هېڅ یوه ضرابخانه {amount} {unit} نه لري. د بېلابېلو ضرابخانو ecash په یوه ټوکن کې نه شي یوځای کېدای: لومړی یې په یوه ضرابخانه کې یوځای کړئ، یا یې په جلا اندازو ولېږئ.",
  "wallet.svc.have_tried_send":
    "تاسو {total} {unit} لرئ، او هڅه مو وکړه چې {amount} ولېږئ.",
  "wallet.svc.invoice_needs":
    "دا غوښتنه د لارې د زېرمې په ګډون {total} {unit} ته اړتیا لري، او تاسو {balance} لرئ.",
  "wallet.svc.nothing_to_move": "{mint} د لېږدولو لپاره هېڅ {unit} نه لري.",
  "wallet.svc.consolidate_memo": "له {mint} څخه یوځای کول",
  "wallet.svc.cannot_size_detail":
    "د Lightning د لارې له فیسونو وروسته، {from} نه شي کولای {to} ته د ګټې وړ اندازه ولېږدوي. پر ځای یې د یوې ټاکلې کوچنۍ اندازې لېږدول وازمویئ.",
  "wallet.svc.mint_cannot": "{mint} دا کار نه شي کولای: {action}.",
  "wallet.svc.no_nut": "ضرابخانه د NUT-{nut} ملاتړ نه اعلانوي.",
  "wallet.svc.unknown_mint":
    "په هغه تادیه کې د داسې ضرابخانې نوم دی چې تاسو یې نه کاروئ.",
  "wallet.svc.unknown_mint_body":
    "که په ضرابخانه باور لرئ، لومړی یې په خپله ورزیاته کړئ؛ له هغې ضرابخانې چې تاسو نه وي ټاکلې هېڅ شی نه نغدېږي.",
  "wallet.svc.locked_undelivered":
    "د هغوی په کیلي قفل شوی خو لا نه دی رسېدلی. د بشپړولو لپاره یې د دې راکړې ورکړې ټوکن شریک کړئ.",
  "wallet.svc.swap_lost":
    "ضرابخانې دا بدلون هېڅکله بشپړ نه کړ، نو د هغه پر وړاندې هېڅ شی صادر نه شو.",
  "wallet.svc.mint_lost":
    "ضرابخانې دا ورزیاتې شوې پیسې صادرې کړې، خو سکې یې بیا جوړې نه شوې. د بیارغونې له عبارت څخه بیارغونه یې بېرته راګرځوي.",
  "wallet.svc.swap_unreadable":
    "دا بدلون په داسې بڼه ساتل شوی چې دا نسخه یې بیا نه شي چلولای.",
  "wallet.svc.lock_in_doubt": "معلومه نه ده چې دا تادیه ترسره شوې که نه.",
  "wallet.svc.lock_in_doubt_body":
    "بل هېڅ شی ونه لېږل شو. سکې تر هغه ساتل کېږي چې ضرابخانه پایله تایید کړي. که ترسره شوې وي، قفل شوی ټوکن په «فعالیت» کې ښکاري چې تاسو یې وسپارئ. که نه، سکې بېرته راځي.",
  "wallet.svc.send_spent_by_swap":
    "دا سکې مخکې له دې چې ټوکن واخیستل شي، بېرته ستاسو بټوې ته بدلې شوې، نو نور نه شي اخیستل کېدای. ارزښت یې ستاسو په بیلانس کې دی.",
  "wallet.svc.payment_in_doubt_body":
    "سکې تر هغه ساتل کېږي چې ضرابخانه پایله تایید کړي، چې په راتلونکي تازه کولو کې بیا کتل کېږي. تر هغه پورې دا غوښتنه بیا مه تادیه کوئ.",
  "wallet.svc.mint_removed":
    "تاسو دا ضرابخانه لرې کړې، نو دا نور نه څارل کېږي.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "د QR له لارې تصدیق شوی",
  "contacts.qr.keys_unverified": "کیلي ترلاسه شوې، تصدیق شوې نه دي",
  "contacts.qr.not_verified": "لا تصدیق شوی نه دی",
  "contacts.qr.message": "پیغام ولېږئ",
  "contacts.qr.add": "اړیکه ورزیاته کړئ",
  "contacts.qr.scan_title": "د QR کوډ سکن کول",
  "contacts.qr.aim": "خپله کمره د هغوی QR کوډ ته ونیسئ",
  "contacts.qr.add_desc": "هغه چا ته ورسېږئ چې په مېش کې نږدې نه وي.",
  "contacts.qr.peer_id_hint":
    "د مېش پېژند 16 توري لري. د اړیکې کوډ په airhop: پیلېږي.",
  "contacts.qr.or_scan": "یا د هغوی QR سکن کړئ",
  "contacts.qr.trust_note":
    "یوازې هغه QR چې تاسو یې په خپله کمره سکن کړئ، د هغوی کیلي تصدیقوي. پېسټ شوی کوډ د هغوی کیلي لري، خو دا ثبوت نه لري چې له هغوی راغلی.",
  "contacts.qr.peer_id": "د مېش پېژند یا د اړیکې کوډ",
  "contacts.qr.peer_id_placeholder": "پېژند یا د اړیکې کوډ پېسټ کړئ",
  "contacts.qr.scan_camera_a11y": "QR کوډ په کمره سکن کړئ",
  "contacts.qr.scan_camera_desc": "خپله کمره وکاروئ",
  "contacts.qr.upload_a11y": "له ګالري څخه د QR انځور پورته کړئ",
  "contacts.qr.upload": "له ګالري پورته کړئ",
  "contacts.qr.upload_desc": "یو ساتل شوی QR انځور وټاکئ",
  "contacts.qr.scan_a11y": "د QR کوډ په سکن کولو اړیکه ورزیاته کړئ",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16 توریز د مېش پېژند، airhop://peer/… لینک، یا د اړیکې کوډ پېسټ کړئ.",
  "contacts.scan.camera_label": "د کمرې اجازه",
  "contacts.scan.camera_purpose": "د یوې اړیکې QR کوډ سکن کړئ",
  "contacts.scan.camera_needed":
    "د سکن لپاره د کمرې اجازه اړینه ده. تاسو لا هم د مېش پېژند په مرسته ورزیاتولای شئ.",
  "contacts.scan.camera_failed":
    "کمره پیل نه شوه. د کمرې نور اپونه بند کړئ او بیا هڅه وکړئ.",
  "contacts.scan.photo_label": "د انځورونو اجازه",
  "contacts.scan.photo_purpose": "یو ساتل شوی QR کوډ سکن کړئ",
  "contacts.scan.photo_needed":
    "د انځور ټاکلو لپاره د انځورونو اجازه اړینه ده. تاسو لا هم د مېش پېژند په مرسته ورزیاتولای شئ.",
  "contacts.scan.no_qr": "په هغه انځور کې د Airhop QR کوډ ونه موندل شو.",
  "contacts.scan.unreadable": "له هغه انځور څخه QR کوډ ونه لوستل شو.",
  "contacts.scan.bitchat_expired":
    "د دې bitchat کوډ موده پای ته رسېدلې. ورته ووایئ چې خپل QR بیا پرانیزي.",
  "contacts.scan.tampered":
    "دا QR کوډ ناسم دی: کیلي یې سمې نه دي. کېدای شي لاسوهنه پکې شوې وي.",
  "contacts.scan.key_conflict":
    "تاسو دمخه د هغوی لپاره بله کیلي لرئ، نو هېڅ شی بدل نه شو. د بدلولو لپاره یې د هغوی کوډ مخامخ سکن کړئ.",
  "contacts.scan.already_added": "دمخه ستاسو په اړیکو کې دی",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "د کمرې د اجازې په تمه…",
  "contacts.verify.camera_off": "کمره بنده ده",
  "contacts.verify.open_settings": "تنظیمات پرانیزئ",
  "contacts.verify.verified": "تصدیق شو",
  "contacts.verify.different": "بله اړیکه",
  "contacts.verify.scan_again": "بیا سکن کړئ",
  "contacts.verify.failed": "تصدیق نه شو",
  "contacts.verify.done": "بشپړ",
  "contacts.verify.title": "د {name} تصدیق",
  "contacts.verify.aim": "خپله کمره د هغوی QR کوډ ته ونیسئ",
  "contacts.verify.camera_off_body":
    "د QR له لارې د تصدیق لپاره په تنظیماتو کې د کمرې اجازه ورکړئ.",
  "contacts.verify.match_body":
    "د {name} کیلي سمون لري. په دې اړیکه باور کولای شئ.",
  "contacts.verify.different_body":
    "دا QR د بل چا دی. له {name} وغواړئ چې خپل کوډ وښيي.",
  "contacts.verify.tampered_body":
    "داسې ښکاري چې په دې QR کې لاسوهنه شوې: کیلي یې سمې نه دي.",
  "contacts.verify.choose_title": "غواړئ څنګه یې وګورئ؟",
  "contacts.verify.choose_body":
    "دواړه تاییدوي چې په دې تلیفون کې کیلي په رښتیا د {name} دي.",
  "contacts.verify.method_scan": "د هغوی کوډ سکن کړئ",
  "contacts.verify.method_scan_sub": "هغوی له تاسو سره دلته دي",
  "contacts.verify.method_compare": "کوډ پرتله کړئ",
  "contacts.verify.method_compare_sub": "په تلیفون کې یې یو بل ته ولولئ",
  "contacts.verify.no_keys":
    "د دې اړیکې لپاره لا کیلي نشته. پیغام ورته ولېږئ، یا کله چې سره ووینئ، د هغوی کوډ سکن کړئ.",
  "contacts.verify.compare_title": "دا یو بل ته ولولئ",
  "contacts.verify.compare_body":
    "خپل کوډ {name} ته ولولئ چې په خپل تلیفون کې یې وګوري. بیا هغه کوډ چې هغوی یې لولي، دلته د هغوی له کوډ سره پرتله کړئ. هر یو مو په خپل تلیفون کې بل تصدیق شوی نښه کوي. bitchat داسې کلمې نه ښيي، نو پر ځای یې د هغوی کوډ سکن کړئ.",
  "contacts.verify.your_code": "ستاسو کوډ",
  "contacts.verify.their_code": "د هغوی کوډ",
  "contacts.verify.codes_match": "د هغوی کوډ سمون لري",
  "contacts.verify.codes_differ": "د هغوی کوډ سمون نه لري",
  "contacts.verify.codes_differ_body":
    "کېدای شي په دې تلیفون کې کیلي د {name} نه وي. مخکې له دې چې په دې چټ باور وکړئ، د هغوی کوډ مخامخ سکن کړئ.",
  "contacts.verify.compared_body":
    "هغه کوډ چې {name} ولوست سمون لري، نو هغوی په دې تلیفون کې تصدیق شول. هغوی هم تاسو په خپل تلیفون کې تصدیق شوي نښه کوي.",

  // ---- Settings: shared chrome ----
  "settings.back": "شاته لاړ شئ",
  "settings.opens_externally": "{label}، له اپ څخه بهر پرانیستل کېږي",
  "settings.share_peer_id": "خپل د مېش پېژند شریک کړئ",
  "settings.share_id_short": "پېژند شریک کړئ",
  "settings.share_app": "د Airhop اپ شریک کړئ",
  "settings.share_app_short": "اپ شریک کړئ",
  "settings.share_app_dialog": "Airhop ترلاسه کړئ",
  "settings.share_app_unsupported": "دا نصب شوی اپ نه شي شریکېدای",
  "settings.share_app_unsupported_body":
    "د Airhop دا نسخه په څو برخو کې نصب شوې ده او د یوه فایل په توګه نه شي شریکېدای. پر ځای یې له GitHub Releases څخه هغه نسخه ډاونلوډ کړئ چې یو فایل دی.",
  "settings.peer_id_sheet.title": "ستاسو د مېش پېژند",
  "settings.peer_id_sheet.copy": "د مېش پېژند کاپي کړئ",
  "settings.peer_id_sheet.note":
    "دا یوازې هغه وخت کار کوي چې تاسو دواړه د بلوتوث په رسه کې یاست. که غواړئ څوک له هر ځای څخه تاسو ته پیغام ولېږي، پر ځای یې خپل QR کوډ شریک کړئ.",

  // ---- Settings: search ----
  "settings.search.placeholder": "په تنظیماتو کې لټون…",
  "settings.search.a11y": "په تنظیماتو کې لټون وکړئ",
  "settings.search.close": "لټون بند کړئ",
  "settings.search.clear": "لټون پاک کړئ",
  "settings.search.hint": "یو تنظیم د نوم له مخې ومومئ، هر چېرې چې وي.",
  "settings.search.no_results": "هېڅ تنظیم له «{query}» سره سمون نه لري",

  // ---- Settings: hub rows ----
  "settings.section.general": "عمومي",
  "settings.section.general_desc":
    "اختیاري ځانګړتیاوې، د لېږلو لغوه کول، رسنۍ، بېرته راګرځول",
  "settings.section.privacy": "محرمیت او امنیت",
  "settings.section.privacy_desc": "د اپ قفل، خبرتیاوې، بلاک شوي کسان",
  "settings.section.network": "شبکه او ریلې‌ګانې",
  "settings.section.network_desc":
    "انټرنېټ ته اوښتل، د Nostr ریلې‌ګانې، له bitchat سره سمون",
  "settings.section.storage": "حافظه او ډېټا",
  "settings.section.storage_desc": "کارونه او لنډمهاله حافظه",
  "settings.section.permissions": "اجازې",
  "settings.section.permissions_desc":
    "بلوتوث، موقعیت، خبرتیاوې، کمره، مایکروفون",
  "settings.section.diagnostics": "د ستونزو موندنه",
  "settings.section.diagnostics_desc": "د نښلېدنې حالت او نږدې وسیلې",
  "settings.section.appearance": "ښکارېدنه",
  "settings.section.appearance_desc": "بڼه او ژبه",
  "settings.section.help": "مرسته او نظر",
  "settings.section.help_desc":
    "له موږ سره اړیکه ونیسئ، د تېروتنې راپور ورکړئ، یا عامې پوښتنې ولولئ",
  "settings.section.support": "ملاتړ",
  "settings.section.support_desc": "مرسته وکړئ چې پراختیا روانه پاتې شي",
  "settings.section.about": "په اړه",
  "settings.section.about_desc": "نسخه، د بدلونونو لړلیک، او سرچینه کوډ",

  // ---- Settings: group headings ----
  "settings.group.messages": "پیغامونه",
  "settings.group.media": "رسنۍ",
  "settings.group.reset": "بېرته راګرځول",
  "settings.group.always_on": "تل فعال",
  "settings.group.lock": "د اپ قفل",
  "settings.group.notifications": "خبرتیاوې",
  "settings.group.blocked": "بلاک شوي",
  "settings.group.internet": "انټرنېټ",
  "settings.group.local": "ځایي",
  "settings.group.transports": "د لېږد لارې",
  "settings.group.nearby": "نږدې",
  "settings.group.sync": "همغږي",
  "settings.group.theme": "بڼه",
  "settings.group.language": "ژبه",

  // ---- Settings: general ----
  "settings.general.undo": "د لېږلو لغوه کول",
  "settings.general.undo_a11y": "د لېږلو لغوه کول: {value}",
  "settings.general.quality_a11y": "د لېږلو کیفیت {value} ته واړوئ",
  "settings.general.undo_desc":
    "لېږل شوی پیغام لږ وخت ساتي، تر څو یې له وتلو مخکې لغوه کړای شئ",
  "settings.general.undo_off_desc": "سمدلاسه لېږل، بې له لغوه کولو",
  "settings.general.undo_2": "2 ثانیې",
  "settings.general.undo_2_desc": "د لغوه کولو لنډ فرصت",
  "settings.general.undo_10": "10 ثانیې",
  "settings.general.undo_10_desc": "تر ټولو اوږده موده",
  "settings.general.quality": "د لېږلو کیفیت",
  "settings.general.quality_desc":
    "پر هغو انځورونو پلي کېږي چې له کمرې یا ګالري څخه یې لېږئ. هر انځور په هر حال د مېش لپاره برابرېږي.",
  "settings.general.quality_low": "ټیټ",
  "settings.general.quality_low_desc":
    "تر ټولو کوچني انځورونه، تر ټولو چټک لېږل",
  "settings.general.quality_medium": "منځنی",
  "settings.general.quality_medium_desc": "د جزئیاتو او چټکتیا انډول",
  "settings.general.quality_high": "لوړ",
  "settings.general.quality_high_desc": "تر ټولو ډېر جزئیات ساتي",
  "settings.general.show_media": "د رسنیو خپلکاره ښودل",
  "settings.general.show_media_desc":
    "انځورونه او ویډیوګانې په چټ کې ښکاري، یا تر ټک پورې پټ پاتې کېږي",
  "settings.general.spam_filter": "د سپام فلټر",
  "settings.general.spam_filter_desc":
    "د هغو کسانو عامه پیغامونه پټوي چې ډېر چټک لیکي، خپلې خبرې تکراروي یا ډېر لینکونه خپروي. خصوصي پیغامونه هېڅکله نه فلټر کېږي.",
  "settings.general.reset": "د تنظیماتو بېرته راګرځول",
  "settings.general.media_retention": "د رسنیو د ساتلو موده",
  "settings.general.media_retention_desc":
    "انځورونه، ویډیوګانې، غږیز پیغامونه او فایلونه له ټاکلې مودې وروسته ړنګېږي",
  "settings.general.media_retention_sheet":
    "وټاکئ چې رسنۍ به څومره موده پر دې وسیله پاتې وي. ړنګې شوې رسنۍ بېرته نه شي ترلاسه کېدای.",
  "settings.general.retention_7_desc":
    "تر ټولو لږ څه پاتې کېږي. هغه وخت غوره دی چې خطر پخپله تلیفون وي.",
  "settings.general.retention_14_desc":
    "منځنۍ لاره، که یوه یا دوې اونۍ له سیګنال څخه لرې یاست.",
  "settings.general.retention_30_desc":
    "چټونه تر ټولو ډېره موده د لوستلو وړ ساتي، او تر ټولو ډېر څه په حافظه کې ساتي.",
  "settings.general.message_retention": "ورکېدونکي پیغامونه",
  "settings.general.message_retention_default": "د نویو چټونو اصلي ټایمر",
  "settings.general.message_retention_default_desc":
    "د نویو خصوصي پیغامونو لپاره، او په دې تلیفون کې د خونو، چینلونو او ډلو لپاره",
  "settings.general.message_retention_default_sheet":
    "نوي خصوصي پیغامونه په همدې ټایمر پیلېږي، او هر یو کس یې په چټ کې بدلولای شي. خونې، چینلونه او ډلې یوازې په دې تلیفون کې پرې عمل کوي، او موده د هر پیغام له رارسېدو څخه شمېرل کېږي. د سکرین شاټ مخه نه شي نیول کېدای، او هغه تادیې چې په خصوصي پیغام کې تاسو ته لېږل شوې وي، تر هغه پاتې کېږي چې تاسو یې واخلئ.",
  "settings.general.message_retention_off_desc":
    "پیغامونه تر هغه پاتې کېږي چې چټ پاک کړئ یا یې پرېږدئ",
  "settings.general.message_retention_1_desc":
    "تر ټولو لږ څه پاتې کېږي، که خطر پخپله تلیفون وي",
  "settings.general.message_retention_7_desc":
    "د لوستلو لپاره یوه اونۍ، بیا ورکېږي",
  "settings.general.message_retention_30_desc":
    "چټونه تر ټولو ډېره موده د لوستلو وړ ساتي",
  "settings.general.message_retention_confirm_title": "زاړه پیغامونه ړنګ شي؟",
  "settings.general.message_retention_confirm_1":
    "په خونو، چینلونو، ډلو او هغو چټونو کې چې له یوه د موقعیت چینل څخه پیل شوي، له 1 ورځې زاړه پیغامونه به همدا اوس د خپلو رسنیو سره له دې تلیفون څخه ړنګ شي. نور خصوصي پیغامونه خپل ټایمرونه ساتي. دا بېرته نه شي ګرځول کېدای.",
  "settings.general.message_retention_confirm_7":
    "په خونو، چینلونو، ډلو او هغو چټونو کې چې له یوه د موقعیت چینل څخه پیل شوي، له 7 ورځو زاړه پیغامونه به همدا اوس د خپلو رسنیو سره له دې تلیفون څخه ړنګ شي. نور خصوصي پیغامونه خپل ټایمرونه ساتي. دا بېرته نه شي ګرځول کېدای.",
  "settings.general.message_retention_confirm_30":
    "په خونو، چینلونو، ډلو او هغو چټونو کې چې له یوه د موقعیت چینل څخه پیل شوي، له 30 ورځو زاړه پیغامونه به همدا اوس د خپلو رسنیو سره له دې تلیفون څخه ړنګ شي. نور خصوصي پیغامونه خپل ټایمرونه ساتي. دا بېرته نه شي ګرځول کېدای.",
  "settings.general.reset_desc":
    "خوښې بېرته اصلي حالت ته راګرځوي، او ستاسو هویت، پیغامونه، اړیکې او بټوه نه بدلوي",
  "settings.general.reset_title": "تنظیمات بېرته اصلي حالت ته وګرځول شي؟",
  "settings.general.reset_body":
    "خوښې بېرته اصلي حالت ته ګرځي، په شمول د ښکارېدنې، ژبې، خبرتیاوو، د لېږلو لغوه کولو، او نښلېدنې (دروازه، پل، ریلې‌ګانې). د اپ قفل، د پیغامونو او رسنیو د ساتلو موده، د انټرنېټ سویچ، Tor او د هغه پلونه، او ستاسو حالت لکه څنګه چې ټاکل شوي، پاتې کېږي. ستاسو هویت، پیغامونه، اړیکې او بټوه نه بدلېږي.",
  "settings.general.reset_confirm": "بېرته یې راوګرځوئ",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "د مخکېنیو پیغامونو خوندیتوب",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet د خصوصي پیغامونو لپاره تل فعال دی",
  "settings.security.signed_packets": "لاسلیک شوي پاکټونه",
  "settings.security.signed_packets_desc": "هر پاکټ په Ed25519 لاسلیک شوی دی",
  "settings.security.hide_previews": "د خبرتیاوو د مخکتنې پټول",
  "settings.security.hide_previews_desc":
    "لېږونکی او پیغام ستاسو د قفل له سکرین څخه لرې ساتي، چې پرته له خلاصولو یې ښيي",
  "settings.security.ring_alerts": "د زنګ خبرتیاوې",
  "settings.security.ring_alerts_desc":
    "د زنګ اصلي سویچ. کله چې بند وي، ټول زنګونه په یو ځل ردوي، که څه هم مو ځینو اړیکو ته ځانګړې اجازه ورکړې وي.",
  "settings.security.background_notice": "د شالید خبرتیا",
  "settings.security.background_notice_desc":
    "چوپه یا پټه یې کړئ. د پیغامونو خبرتیاوې فعالې پاتې کېږي.",
  "settings.security.no_blocked": "هېڅ بلاک شوی کس نشته",
  "settings.security.no_blocked_desc":
    "بلاک شوي کسان تاسو ته پیغام نه شي لېږلای او د مېش په ټب کې نه ښکاري",
  "settings.security.unblock_title": "له دې کس څخه بلاک لرې کړئ",
  "settings.security.unblock": "بلاک لرې کړئ",
  "settings.security.unblock_peer": "له {name} څخه بلاک لرې کړئ",
  "settings.security.unblock_body":
    "{name} به بیا تاسو ته پیغام لېږلای شي، او کله چې نږدې وي، د مېش په ټب کې به بیا ښکاري.",
  "settings.security.app_lock": "د Airhop قفل",
  "settings.security.app_lock_desc":
    "د Airhop د پرانیستلو لپاره ستاسو د تلیفون د سکرین قفل (Face ID، د ګوتې نښه یا پټ کوډ) غواړي. که د سکرین قفل کله هم لرې شي، دا پخپله بندېږي، د دې پر ځای چې تاسو له اپ څخه بهر پاتې شئ.",
  "settings.security.app_lock_auth_prompt":
    "د اپ قفل د فعالولو لپاره تایید کړئ چې تاسو یاست",
  "settings.security.app_lock_after": "خپلکاره قفل",
  "settings.security.app_lock_after_desc":
    "Airhop څومره موده په شالید کې پاتې کېدای شي، مخکې له دې چې بیا وپوښتي.",
  "settings.security.lock_immediately": "سمدلاسه",
  "settings.security.lock_after_1m": "له 1 دقیقې وروسته",
  "settings.security.lock_after_5m": "له 5 دقیقو وروسته",
  "settings.security.lock_after_30m": "له 30 دقیقو وروسته",
  "settings.security.app_lock_no_screen_lock": "لومړی د سکرین قفل وټاکئ",
  "settings.security.app_lock_no_screen_lock_body":
    "د اپ قفل Airhop ستاسو د تلیفون په خپل سکرین قفل خلاصوي، او دا تلیفون هېڅ سکرین قفل نه لري. د تلیفون په تنظیماتو کې پټ کوډ، PIN یا نمونه وټاکئ، بیا دا فعال کړئ.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "انټرنېټ ته اوښتل",
  "settings.network.internet_desc":
    "کله چې د مېش کسان له رسې بهر وي، د Nostr ریلې‌ګانو له لارې دوام ورکوي",
  "settings.network.internet_off_title": "انټرنېټ بند شي؟",
  "settings.network.internet_off_body":
    "Airhop به یوازې په بلوتوث چلېږي. د Nostr له هېڅ ریلې سره به نه نښلي، او Tor، د انټرنېټ دروازه او د مېش پل تر هغه درېږي چې انټرنېټ بیا فعال شي. د بلوتوث نږدې چټ کار ته دوام ورکوي.",
  "settings.network.turn_off": "بند کړئ",
  "settings.network.discovery": "د سیمې د ریلې‌ګانو موندنه",
  "settings.network.discovery_desc":
    "د یوې موقعیت خانې لپاره له 300+ خپرو ریلې‌ګانو څخه تر ټولو نږدې ریلې‌ګانې پخپله ټاکي",
  "settings.network.discovery_needs_relay": "لومړی خپله ریلې ورزیاته کړئ",
  "settings.network.discovery_needs_relay_body":
    "خپلکاره موندنه Airhop تر ټولو نږدې ریلې‌ګانو ته برابروي. بندول یې یوازې هغه وخت مانا لري چې تاسو لاندې خپلې ریلې‌ګانې ټاکلې وي، نو لومړی لږ تر لږه یوه ورزیاته کړئ.",
  "settings.network.custom_only_title": "یوازې خپلې ریلې‌ګانې وکارول شي؟",
  "settings.network.custom_only_body":
    "د موقعیت چینلونه او د مېش پل به نور تر ټولو نږدې ریلې‌ګانې پخپله نه ټاکي او یوازې هغه به کاروي چې تاسو ورزیاتې کړې دي. دا کېدای شي رسېدنه کمه کړي، او ښايي نور د bitchat له کاروونکو سره مخ نه شئ، چې تر ټولو نږدې ریلې‌ګانو ته راټولېږي.",
  "settings.network.custom": "خپلې ریلې‌ګانې",
  "settings.network.custom_desc":
    "د موقعیت چینلونو او د مېش پل لپاره خپلې ریلې‌ګانې ورزیاتې کړئ",
  "settings.network.dm_relays": "د پیغامونو ریلې‌ګانې",
  "settings.network.dm_relays_desc":
    "خصوصي پیغامونه او خصوصي چینلونه تل همدا کاروي. خپلې ریلې‌ګانې دا نه بدلوي.",
  "settings.network.discovery_back_on":
    "د سیمې د ریلې‌ګانو موندنه بیا فعاله شوه",
  "settings.network.discovery_back_on_body":
    "دا ستاسو وروستۍ خپله ریلې وه. د موقعیت چینلونه د خپرولو لپاره یو ځای ته اړتیا لري، نو Airhop بیا تر ټولو نږدې ریلې‌ګانې پخپله ټاکي.",
  "settings.network.add_relay": "ریلې ورزیاته کړئ",
  "settings.network.remove_relay": "{url} لرې کړئ",
  "settings.network.add_short": "ورزیات کړئ",
  "settings.network.relay_duplicate": "دا ریلې دمخه ستاسو په لېست کې شته.",
  "settings.network.relay_invalid":
    "د ریلې سم کوربه ولیکئ، لکه relay.example.com. پورټ یوازې هغه وخت پکار دی چې ریلې اصلي پورټ ونه کاروي. IP پتې او ځایي نومونه نه منل کېږي.",
  "settings.network.lan": "ځایي شبکه",
  "settings.network.lan_desc":
    "په ورته Wi-Fi کې کسانو ته رسېږي، د iPhone او Android ترمنځ هم. په شبکه کې نورې وسیلې لیدلای شي چې تاسو Airhop چلوئ.",
  "settings.network.lan_searching": "په دې شبکه کې هېڅ Airhop وسیله نشته",
  "settings.network.lan_active": "په دې شبکه کې وصل",
  "settings.network.lan_unavailable": "پر Wi-Fi شبکه نه یاست",
  "settings.network.lan_permission":
    "د Airhop لپاره ځایي شبکې ته لاسرسی بند دی",
  "settings.network.lan_unsupported": "په دې وسیله کې شتون نه لري",
  "settings.network.lan_foreground":
    "کله چې Airhop په شالید کې وي، درېږي. بلوتوث روان پاتې کېږي.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "د ورته پلاتفورم د دوو تلیفونونو ترمنځ د انځورونو او فایلونو چټک لېږد. بلوتوث په هر حال هر څه رسوي.",
  "settings.network.wifi_unstable":
    "ودرول شو. په دې تلیفون کې یې بیا بیا Wi-Fi ګډوډاوه. د بیا هڅې لپاره یې بند او بیا فعال کړئ.",
  "settings.network.wifi_pair": "جوړه کول",
  "settings.network.wifi_paired": "جوړې شوې وسیلې",
  "settings.network.wifi_pair_find": "وسیله ومومئ",
  "settings.network.wifi_pair_find_desc":
    "یو نږدې iPhone ولټوئ چې ځان ښيي. دواړه تلیفونونه iOS 26 یا وروسته نسخې ته اړتیا لري.",
  "settings.network.wifi_pair_show": "دا iPhone وښایئ",
  "settings.network.wifi_pair_show_desc":
    "پرېږدئ چې یو نږدې iPhone دا ومومي. په یو وخت کې یو یې لټوي، بل یې ځان ښيي.",
  "settings.network.wifi_pair_find_action": "یو نږدې iPhone وټاکئ",
  "settings.network.wifi_pair_show_action": "دا iPhone د موندلو وړ کړئ",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware اوس مهال شتون نه لري",
  "settings.network.wifi_pair_forget": "جوړه د تنظیماتو په اپ کې لرې کړئ",
  "settings.network.bitchat": "له bitchat سره سمون",
  "settings.network.bitchat_desc":
    "د bitchat همغه BLE مېش، په بشپړ ډول ګډ کار کوي. دا تل فعال دی، او نه شي بندېدای.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "په شالید کې چلېدل",
  "settings.conn.background_desc": "کله چې Airhop بند وي، مېش روان ساتي",
  "settings.conn.background_on_title": "مېش روان وساتل شي؟",
  "settings.conn.background_on_body":
    "Airhop کله چې بند وي هم پیغامونه تېروي او ترلاسه کوي، نو پیغامونه هغه وخت هم رسېږي چې تاسو نه یاست. Android د دې کار پر مهال یوه دوامداره خبرتیا ښيي.",
  "settings.conn.background_off_title": "کله چې Airhop بند شي، مېش ودرول شي؟",
  "settings.conn.background_off_body":
    "پیغامونه به یوازې هغه وخت رسېږي چې Airhop پرانیستی وي، او دا تلیفون به نور د نږدې کسانو پیغامونه نه تېروي. دوامداره خبرتیا لرې کېږي.",
  "settings.conn.autostart": "خپلکاره پیلېدل",
  "settings.conn.autostart_desc":
    "ستاسو د تلیفون له بیا پیلېدو وروسته مېش بیا پیلوي",
  "settings.conn.autostart_on_title": "له بیا پیلېدو وروسته Airhop پیل شي؟",
  "settings.conn.autostart_on_body":
    "کله چې ستاسو تلیفون بل ځل بیا پیل شي، Airhop پخپله پیلېږي او بیا له مېش سره یوځای کېږي، او تر هغه وخته هېڅ خبرتیا نه ښکاري. ځینې تلیفون جوړوونکي دا بندوي، مګر دا چې تاسو یې د هغوی په خپلو د بیټرۍ تنظیماتو کې هم اجازه ورکړئ.",
  "settings.conn.autostart_off_title": "له بیا پیلېدو وروسته پیلېدل ودرول شي؟",
  "settings.conn.autostart_off_body":
    "ستاسو د تلیفون له بیا پیلېدو وروسته Airhop تر هغه بند پاتې کېږي چې تاسو یې پخپله پرانیزئ.",
  "settings.conn.live_voice": "ژوندی غږ",
  "settings.conn.live_voice_desc":
    "له نږدې کسانو سره د واکي ټاکي په څېر خبرې وکړئ",
  "settings.conn.live_voice_on_title": "ژوندی غږ فعال شي؟",
  "settings.conn.live_voice_on_body":
    "کله چې مایکروفون ونیسئ، ستاسو غږ د خبرو پر مهال د بلوتوث په رسه کې ټولو ته ځي، او د هغوی غږ ستاسو په تلیفون غږېږي. کله چې یې پرېږدئ، همدا غږ د غږیز پیغام په توګه هم لېږل کېږي.",
  "settings.conn.live_voice_off_title": "ژوندی غږ بند شي؟",
  "settings.conn.live_voice_off_body":
    "نور ژوندۍ خبرې نه شئ کولای، او د نورو ژوندی غږ نه غږېږي. بیا هم د غږیز پیغام په توګه رسېږي.",
  "settings.conn.live_video": "ژوندۍ ویډیو",
  "settings.conn.live_video_desc":
    "خپله کمره نږدې کسانو ته ژوندۍ خپره کړئ، او د هغوی وګورئ",
  "settings.conn.live_video_on_title": "ژوندۍ ویډیو فعاله شي؟",
  "settings.conn.live_video_on_body":
    "تاسو کولای شئ له کمرې څخه د بلوتوث په رسه کې کسانو ته ژوندۍ خپرونه پیل کړئ، او د هغوی خپرونې ستاسو په چټونو کې ښکاري او پر دې تلیفون ثبتېږي.",
  "settings.conn.live_video_off_title": "ژوندۍ ویډیو بنده شي؟",
  "settings.conn.live_video_off_body":
    "نور ژوندۍ خپرونه نه شئ پیلولای، او د نورو خپرونې نه ښودل کېږي او نه ثبتېږي. لنډه خپرونه بیا هم د عادي ویډیو په توګه رسېږي.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "د Tor له لارې لېږد",
  "settings.conn.tor_desc":
    "د Nostr ترافیک د لا ډېر محرمیت لپاره د Tor له لارې لېږي",
  "settings.conn.tor_on_title": "د Nostr ترافیک د Tor له لارې ولېږل شي؟",
  "settings.conn.tor_on_body":
    "د Nostr ریلې‌ګانې نور ستاسو IP پته نه ویني. نښلېدل ډېر وخت نیسي او پیغامونه ورو رسېږي. بلوتوث اغېزمن نه دی.",
  "settings.conn.tor_off_title": "د Tor له لارې لېږد بند شي؟",
  "settings.conn.tor_off_body":
    "د Nostr ترافیک بېرته ستاسو د عادي نښلېدنې له لارې ځي، نو ریلې‌ګانې بیا ستاسو IP پته ویني. بلوتوث په هر حال اغېزمن نه دی.",
  "settings.conn.tor_unavailable":
    "د Tor له لارې لېږد په دې نسخه کې شتون نه لري.",
  "settings.conn.tor_timeout":
    "Tor لا نه دی وصل شوی. فعال پاتې کېږي او هڅې ته دوام ورکوي؛ د مېش ټب به ووايي کله چې ترافیک د Tor له لارې ځي، یا که دا شبکه یې بندوي.",
  "settings.conn.tor_failed": "Tor پیل نه شو. یوه شېبه وروسته بیا هڅه وکړئ.",
  "settings.conn.tor_bad_bridges":
    "Tor دا د پل کرښې نه شي کارولای. وې ګورئ، یا بله نښلېدنه وټاکئ.",
  "settings.conn.tor_port_busy":
    "بل اپ هغه پورټ کاروي چې Tor ورته اړتیا لري، ډېری وخت بل اپ چې Tor چلوي. هغه بند کړئ، بیا بیا هڅه وکړئ.",
  "settings.tor.status": "د Tor حالت",
  "settings.tor.connection": "نښلېدنه",
  "settings.tor.mode_off": "مستقیم",
  "settings.tor.mode_off_desc":
    "په مستقیم ډول Tor ته نښلي. تر ټولو چټک دی، خو هر څوک چې دا شبکه څاري، لیدلای شي چې تاسو Tor کاروئ.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "دا پټوي چې تاسو Tor کاروئ، او هلته هم کار کوي چې د Tor پلونه بند وي. نښلېدل یې تر ټولو ورو دي.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "دا پټوي چې تاسو Tor کاروئ. له Snowflake څخه چټک دی، خو دا پلونه عامه دي او ځینې شبکې یې بندوي.",
  "settings.tor.mode_custom": "خپل پلونه",
  "settings.tor.mode_custom_desc":
    "له bridges.torproject.org څخه د obfs4 یا WebTunnel د پل کرښې وکاروئ. کله چې نور کار ونه کړي، دا وازمویئ.",
  "settings.tor.custom_placeholder": "په هر سطر کې یوه د پل کرښه پېسټ کړئ",
  "settings.tor.custom_apply_hint": "د نښلېدو لپاره له بکس څخه بهر ټک وکړئ.",
  "settings.tor.custom_empty": "لومړی لږ تر لږه یوه د پل کرښه ورزیاته کړئ.",
  "settings.tor.recovered":
    "Tor تېر ځل پوره پیل نه شو، نو د انټرنېټ ترافیک ودرول شوی. بیا هڅه وکړئ، یا Tor بند کړئ چې پرته له هغه آنلاین شئ.",
  "settings.tor.retry": "بیا هڅه وکړئ",
  "settings.conn.mint_clearnet": "په ښکاره انټرنېټ د ضرابخانې ترافیک ته اجازه",
  "settings.conn.mint_clearnet_desc":
    "په iOS کې Tor یوازې Nostr پوښي. د ضرابخانې د ترافیک د بندولو لپاره یې بند پرېږدئ؛ د مېش له لارې ecash په هر حال کار کوي.",
  "settings.conn.gateway": "د انټرنېټ دروازه",
  "settings.conn.gateway_desc":
    "خپله نښلېدنه یوه نږدې آفلاین تلیفون ته په پور ورکړئ، تر څو بیا هم د موقعیت چینلونو ته ورسېږي",
  "settings.conn.gateway_on_title": "د انټرنېټ دروازه فعاله شي؟",
  "settings.conn.gateway_on_body":
    "هغه نږدې تلیفونونه چې خپله نښلېدنه نه لري، د موقعیت چینل پیغامونه به ستاسو د نښلېدنې له لارې لېږي او ترلاسه کوي. دا ستاسو موبایل ډېټا او بیټرۍ کاروي. دا پیغامونه عامه لیکنې دي چې لیکوالو یې لاسلیک کړې، نو تاسو هغه څه لوستلای شئ چې تېرېږي، خو بدلولای یې نه شئ.",
  "settings.conn.gateway_off_title": "د انټرنېټ دروازه بنده شي؟",
  "settings.conn.gateway_off_body":
    "نږدې آفلاین تلیفونونه نور ستاسو د نښلېدنې له لارې د موقعیت چینلونو ته نه رسېږي. ستاسو خپل پیغامونه اغېزمن نه دي.",
  "settings.conn.bridge": "د مېش پل",
  "settings.conn.bridge_desc":
    "د دې سیمې عامه #bluetooth چټ د انټرنېټ له لارې د بلوتوث له رسې بهر د خلکو له بلې ډلې سره نښلوي",
  "settings.conn.bridge_on_title": "د مېش پل فعال شي؟",
  "settings.conn.bridge_on_body":
    "ستاسو عامه #bluetooth پیغامونه به د انټرنېټ له لارې ستاسو ګاونډ ته خپرېږي، تر څو د بلوتوث له رسې بهر کسان یې ولوستلای شي. ستاسو تلیفون د نږدې تلیفونونو هغه پیغامونه هم چې له پل سره نښتي دي، ستاسو د ډېټا له لارې وړي. خصوصي پیغامونه هېڅکله له پل نه تېرېږي، او «یوازې نږدې» هر یو پیغام ځایي ساتي.",
  "settings.conn.bridge_off_title": "د مېش پل بند شي؟",
  "settings.conn.bridge_off_body":
    "ستاسو عامه #bluetooth پیغامونه بیا د بلوتوث په رسه کې پاتې کېږي، او ستاسو تلیفون نور د نورو لپاره له پل سره نښتي پیغامونه نه وړي.",
  "settings.conn.bridge_needs_location": "د مېش پل موقعیت ته اړتیا لري",
  "settings.conn.bridge_needs_location_desc":
    "ستاسو ګاونډ د موقعیت له ټاکنې مومي. د پل د پیلولو لپاره د موقعیت اجازه ورکړئ.",
  "settings.conn.grant_location": "د موقعیت اجازه ورکړئ",
  "settings.conn.grant_short": "اجازه ورکړئ",
  "settings.conn.internet_off": "انټرنېټ بند دی",
  "settings.conn.internet_off_desc":
    "Tor، د مېش پل او دروازه ټول انټرنېټ کاروي. د کارولو لپاره یې د شبکې په برخه کې «انټرنېټ ته اوښتل» فعال کړئ.",
  "settings.conn.turn_on": "فعال کړئ",
  "settings.conn.turn_off": "بند کړئ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "د مېش ترافیک",
  "settings.storage.storage_usage": "د حافظې کارونه",
  "settings.storage.storage_usage_desc":
    "پیغامونه، ecash، او په لنډمهاله حافظه کې ساتل شوې ضمیمې",
  "settings.storage.session_usage":
    "دا ځل · {sent} لېږل شوي، {received} ترلاسه شوي",
  "settings.storage.cache": "لنډمهاله حافظه",
  "settings.storage.cache_desc": "د ضمیمو {size}",
  "settings.storage.clear_cache": "د ضمیمو لنډمهاله حافظه پاکه کړئ",
  "settings.storage.clear": "پاک کړئ",
  "settings.storage.clear_title": "د لنډمهالې حافظې رسنۍ پاکې شي؟",
  "settings.storage.clear_body":
    "انځورونه، ویډیوګانې، غږیز پیغامونه او فایلونه له دې وسیلې لرې کېږي، که لېږل شوي وي که ترلاسه شوي. بیا نه شي ډاونلوډ کېدای: په چټ کې به یې همدا ولیکل شي، او تاسو کولای شئ له لېږونکي وغواړئ چې بیا یې ولېږي. پیغامونه او بټوه نه بدلېږي.",
  "settings.storage.cleared": "لنډمهاله حافظه پاکه شوه",
  "settings.storage.freed": "{size} ځای خالي شو.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "بلوتوث",
  "settings.permissions.bluetooth_desc":
    "نږدې وسیلې مومي او د هغوی ترمنځ پیغامونه تېروي. له دې پرته مېش کار نه شي کولای.",
  "settings.permissions.location": "موقعیت",
  "settings.permissions.location_desc":
    "د نږدې سیمو چینلونه پرانیزي. له دې پرته هغه چینلونه تړلي پاتې کېږي او د بلوتوث مېش په عادي ډول کار ته دوام ورکوي.",
  "settings.permissions.notifications": "خبرتیاوې",
  "settings.permissions.notifications_desc":
    "کله چې Airhop پر سکرین نه وي، د نویو پیغامونو خبرتیاوې ترلاسه کړئ. له دې پرته یې یوازې هغه وخت وینئ چې Airhop پرانیزئ.",
  "settings.permissions.camera": "کمره",
  "settings.permissions.camera_desc":
    "QR کوډونه سکن کړئ او د لېږلو لپاره انځورونه یا ویډیوګانې واخلئ. له دې پرته هم کولای شئ له خپلې ګالري څخه رسنۍ شریکې کړئ.",
  "settings.permissions.photos": "انځورونه",
  "settings.permissions.photos_desc":
    "له خپلې ګالري څخه انځورونه ولېږئ او ترلاسه شوې رسنۍ وساتئ. له دې پرته هم کولای شئ په کمره نوي انځورونه واخلئ او ولېږئ.",
  "settings.permissions.microphone": "مایکروفون",
  "settings.permissions.microphone_desc":
    "غږیز پیغامونه ثبت کړئ او ولېږئ، یا ژوندی غږ وکاروئ. له دې پرته غږیز پیغامونه او ژوندی غږ کار نه کوي.",
  "settings.permissions.allow": "دا اجازه ورکړئ",
  "settings.permissions.open_settings":
    "د دې اجازې د بدلولو لپاره د سیسټم تنظیمات پرانیزئ",
  "settings.permissions.system": "سیسټم",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "د بلوتوث نښلېدنې",
  "settings.diag.ble_links_desc": "هغه وسیلې چې دا تلیفون ورسره مستقیم وصل دی",
  "settings.diag.lan": "ځایي شبکه",
  "settings.diag.lan_desc": "په یوه Wi-Fi شبکه کې تلیفونونه",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "له تلیفون څخه تلیفون ته، بې له روټر",
  "settings.diag.wifi_active": "چلېږي",
  "settings.diag.wifi_unsupported": "په دې وسیله کې ملاتړ نه کېږي",
  "settings.diag.wifi_permission": "د یوې اجازې له امله بند دی",
  "settings.diag.wifi_unavailable": "اوس مهال شتون نه لري",
  "settings.diag.wifi_unpaired": "هېڅ وسیله جوړه شوې نه ده",
  "settings.diag.wifi_unknown": "د راډیو په تمه",
  "settings.diag.relays": "د Nostr ریلې‌ګانې",
  "settings.diag.relays_desc":
    "د موقعیت چینلونو او د انټرنېټ له لارې رسېدو لپاره کارېږي",
  "settings.diag.connected": "وصل",
  "settings.diag.disconnected": "وصل نه دی",
  "settings.diag.peer_direct": "مستقیمه نښلېدنه",
  "settings.diag.peer_relayed": "د بلې وسیلې له لارې اورېدل کېږي",
  "settings.diag.peer_relay_direct": "تېرونکې وسیله · مستقیمه نښلېدنه",
  "settings.diag.peer_relay_relayed":
    "تېرونکې وسیله · د بلې وسیلې له لارې اورېدل کېږي",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "د سیګنال لوستنه نشته",
  "settings.diag.no_peers": "هېڅوک په رسه کې نشته",
  "settings.diag.gcs_size": "د فلټر اندازه",
  "settings.diag.gcs_size_desc": "د همغږۍ تر ټولو لوی فلټر چې خپور شوی",
  "settings.diag.fpr": "د غلطو مثبتو کچه",
  "settings.diag.fpr_desc":
    "فلټر څو ځله وايي چې یو پاکټ لرو، حال دا چې نه یې لرو",
  "settings.diag.footnote":
    "دلته هېڅ شی نه شي بدلېدای. دا ارزښتونه ثابت دي، تر څو Airhop له bitchat سره برابر پاتې شي.",
  "settings.diag.share": "د ستونزو موندنې معلومات شریک کړئ",
  "settings.diag.share_desc":
    "د تېروتنې د راپور لپاره د لېږد لارو او تنظیماتو جزئیات. پیغامونه، نومونه او کیلي پکې نه شاملېږي.",
  "settings.diag.share_fallback":
    "شریکول پرانیستل نه شول. پر ځای یې راپور کاپي شو.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ښکارېدنه {value} ته واړوئ",
  "settings.theme.light": "روښانه",
  "settings.theme.light_desc": "تل روښانه رنګونه کاروي",
  "settings.theme.dark": "تیاره",
  "settings.theme.dark_desc": "تل تیاره رنګونه کاروي",
  "settings.language.en": "انګلیسي",
  "settings.language.am": "امهاري",
  "settings.language.ar": "عربي",
  "settings.language.as": "اسامي",
  "settings.language.bn": "بنګالي",
  "settings.language.my": "برمایي",
  "settings.language.zh_hans": "چیني (ساده)",
  "settings.language.zh_hant": "چیني (دودیز)",
  "settings.language.nl": "هالېنډي",
  "settings.language.fil": "فلیپیني",
  "settings.language.fr": "فرانسوي",
  "settings.language.ka": "جورجیایي",
  "settings.language.de": "الماني",
  "settings.language.el": "یوناني",
  "settings.language.gu": "ګجراتي",
  "settings.language.ht": "هیټي کریول",
  "settings.language.ha": "هوسا",
  "settings.language.hi": "هندي",
  "settings.language.id": "انډونېزي",
  "settings.language.it": "ایټالوي",
  "settings.language.ja": "جاپاني",
  "settings.language.kn": "کناډا",
  "settings.language.km": "خمر",
  "settings.language.ko": "کوریایي",
  "settings.language.ku": "کوردي (کورمانجي)",
  "settings.language.ckb": "کوردي (سوراني)",
  "settings.language.lo": "لاو",
  "settings.language.mg": "ملغاسي",
  "settings.language.ms": "ملایا",
  "settings.language.ml": "مالايالم",
  "settings.language.mr": "مراټهي",
  "settings.language.ne": "نېپالي",
  "settings.language.or": "اوڊيا",
  "settings.language.om": "اورومو",
  "settings.language.ps": "پښتو",
  "settings.language.fa": "فارسي",
  "settings.language.pl": "پولنډي",
  "settings.language.pt_br": "پرتګالي (برازیل)",
  "settings.language.pt_pt": "پرتګالي (پرتګال)",
  "settings.language.pa": "پنجابي",
  "settings.language.ru": "روسي",
  "settings.language.si": "سینهالي",
  "settings.language.so": "سومالي",
  "settings.language.es": "هسپانوي",
  "settings.language.sw": "سواهېلي",
  "settings.language.sv": "سویډني",
  "settings.language.ta": "تامل",
  "settings.language.te": "تېليګو",
  "settings.language.th": "تایلېنډي",
  "settings.language.ti": "تیګریني",
  "settings.language.tr": "ترکي",
  "settings.language.uk": "اوکرایني",
  "settings.language.ur": "اردو",
  "settings.language.vi": "وېتنامي",
  "settings.language.pseudo": "ازمېښتي ژبه",
  "settings.language.soon": "ژر راځي",
  "settings.language.soon_a11y": "{value}، ژر راځي",
  "settings.language.set_a11y": "ژبه {value} ته واړوئ",
  "settings.language.pending": "په راتلونکي پرانیستو",
  "settings.language.pending_a11y":
    "{value}، بل ځل چې Airhop پرانیزئ، پلي کېږي",
  "settings.language.phone": "د تلیفون ژبه",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "اوس یې بیا پرانیزئ",
  "settings.language.rtl_title": "د بشپړولو لپاره Airhop بیا پرانیزئ",
  "settings.language.rtl_body":
    "{value} ته اوښتل د لوستلو لوری بدلوي، او Airhop یوازې د پیلېدو پر مهال لوری بدلولای شي. د اوښتو د بشپړولو لپاره یې بند او بیا پرانیزئ. هېڅ شی نه ورکېږي، او ستاسو مېش تر هغه وخته وصل پاتې کېږي چې دا کار وکړئ.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "آنلاین",
  "settings.status.online_desc": "د موندلو وړ، ځان خپروي او لټون کوي",
  "settings.status.away": "لرې",
  "settings.status.away_desc": "مېش درول شوی، نه لټون کوي او نه ځان خپروي",
  "settings.status.invisible": "پټ",
  "settings.status.invisible_desc":
    "په بلوتوث نه خپرېږي، خو هغه تلیفونونه چې د بلوتوث یا Wi-Fi له لارې ورسره نښلي، لا هم تاسو ویني",
  "settings.status.title": "حالت",
  "settings.status.set_a11y": "حالت {value} ته واړوئ",
  "settings.status.edit": "حالت سم کړئ",
  "settings.status.desc": "وټاکئ چې په مېش کې څومره ښکاره یاست.",
  "settings.transfer.identity": "هویت او کیلي",
  "settings.transfer.identity_desc": "ستاسو د مېش پېژند، نوم، او اړیکې",
  "settings.transfer.chats": "چټونه او تاریخچه",
  "settings.transfer.chats_desc":
    "خبرې اترې، ډلې، او هغه چینلونه چې تاسو ورسره یوځای شوي یاست",
  "settings.transfer.chats_without": "ستاسو خونې او ډلې، پرته له پیغامونو",
  "settings.transfer.wallet": "د بټوې بیلانس",
  "settings.transfer.wallet_desc": "ecash او د راکړې ورکړې تاریخچه",
  "settings.transfer.title": "نوي تلیفون ته لېږد",
  "settings.transfer.desc": "خپل هویت، چټونه او بټوه بلې وسیلې ته ولېږدوئ",
  "settings.transfer.intro":
    "په نوي تلیفون کې Airhop پرانیزئ او «له بل تلیفون څخه لېږد» وټاکئ. دواړه تلیفونونه ورته Wi-Fi یا هاټسپاټ ته اړتیا لري، نه انټرنېټ ته.",
  "settings.transfer.erase_note":
    "کله چې نوی تلیفون هر څه ترلاسه کړي، دا تلیفون پاکېږي. انځورونه او فایلونه نه لېږدول کېږي.",
  "settings.transfer.auth_prompt":
    "د خپل هویت د لېږد لپاره تایید کړئ چې تاسو یاست",
  "settings.transfer.scan_title": "د خپل نوي تلیفون کوډ سکن کړئ",
  "settings.transfer.aim": "کمره د خپل نوي تلیفون کوډ ته ونیسئ",
  "settings.transfer.wrong_code":
    "دا د اړیکې کوډ دی. د خپل نوي تلیفون کوډ سکن کړئ.",
  "settings.transfer.camera_off_body":
    "د خپل نوي تلیفون د کوډ د سکن کولو لپاره په تنظیماتو کې کمرې ته اجازه ورکړئ.",
  "settings.transfer.confirm_title": "دې تلیفون ته ولېږدول شي؟",
  "settings.transfer.verify_body":
    "ستاسو نوی تلیفون باید همدا کلمې وښيي. دلته هر څه هغه ته لېږدول کېږي، بیا دا تلیفون پاکېږي.",
  "settings.transfer.confirm_cta": "ولېږدوئ",
  "settings.transfer.waiting_confirm": "په خپل نوي تلیفون کې تایید کړئ",
  "settings.transfer.connecting": "ستاسو له نوي تلیفون سره نښلېږي",
  "settings.transfer.connecting_hint":
    "که دا تلیفون ستاسو په ځایي شبکه کې د وسیلو د موندلو اجازه وغواړي، اجازه ورکړئ.",
  "settings.transfer.sending": "لېږدول کېږي {percent}%",
  "settings.transfer.keep_open":
    "تر هغه دواړه تلیفونونه پرانیستي وساتئ چې دا پای ته ورسېږي.",
  "settings.transfer.finishing": "ستاسو په نوي تلیفون کې بشپړېږي",
  "settings.transfer.erasing": "دا تلیفون پاکېږي",
  "settings.transfer.done_title": "ولېږدول شو",
  "settings.transfer.done_body":
    "ستاسو هویت اوس ستاسو په نوي تلیفون کې دی، او دا تلیفون پاک شوی دی.",
  "settings.transfer.failed_title": "لېږد بشپړ نه شو",
  "settings.transfer.failed_unreachable":
    "ستاسو نوي تلیفون ته ونه رسېدل شو. دواړه تلیفونونه په ورته Wi-Fi وصل کړئ، یا په یوه کې هاټسپاټ فعال کړئ او له بل څخه ورسره وصل شئ.",
  "settings.transfer.failed_permission":
    "Airhop ستاسو نوي تلیفون ته د رسېدو لپاره ځایي شبکې ته لاسرسي ته اړتیا لري. په تنظیماتو کې یې اجازه ورکړئ، بیا بیا هڅه وکړئ.",
  "settings.transfer.failed_wrong_phone":
    "هغه تلیفون چې ځواب یې ورکړ، هغه نه دی چې تاسو یې کوډ سکن کړ.",
  "settings.transfer.failed_incompatible":
    "ستاسو په نوي تلیفون کې د Airhop زړه نسخه چلېږي. هغه تازه کړئ، بیا بیا هڅه وکړئ.",
  "settings.transfer.failed_canceled": "لېږد ستاسو په نوي تلیفون کې لغوه شو.",
  "settings.transfer.failed_storage":
    "ستاسو په نوي تلیفون کې هر څه ونه ساتل شول.",
  "settings.transfer.failed_interrupted":
    "مخکې له دې چې هر څه ولېږل شي، نښلېدنه پرې شوه.",
  "settings.transfer.unchanged":
    "هېڅ شی ونه لېږدول شو، او دا تلیفون د پخوا په څېر کار کوي.",
  "settings.transfer.unconfirmed_title": "لېږد بشپړ شو؟",
  "settings.transfer.unconfirmed_body":
    "مخکې له دې چې ستاسو نوی تلیفون تایید وکړي، د دې تلیفون نښلېدنه ورسره پرې شوه. که ستاسو نوی تلیفون ستاسو نوم ښيي، دا تلیفون پاک کړئ. که نه، همدا تلیفون وکاروئ او بیا هڅه وکړئ.",
  "settings.transfer.erase_cta": "دا تلیفون پاک کړئ",
  "settings.transfer.keep_cta": "همدا تلیفون وکاروئ",
  "settings.qr.permission_label": "د انځورونو اجازه",
  "settings.qr.permission_purpose": "خپل QR کوډ وساتئ",
  "settings.qr.saved": "وساتل شو",
  "settings.qr.saved_body": "QR کوډ ستاسو په ګالري کې وساتل شو.",
  "settings.qr.save_failed": "ونه ساتل شو",
  "settings.qr.save_failed_body": "QR کوډ ونه ساتل شو. بیا هڅه وکړئ.",
  "settings.qr.share_message": "په Airhop کې ما ورزیات کړئ",
  "settings.qr.share_body":
    "په Airhop کې ما ورزیات کړئ — خصوصي مېش پیغام رسونه چې په اصل کې بې انټرنېټه کار کوي.",
  "settings.qr.show_short": "QR وښایئ",
  "settings.qr.title": "ستاسو QR کوډ",
  "settings.qr.note":
    "دا ستاسو عامه کیلي لري، چې نورو ته اجازه ورکوي له هر ځای څخه تاسو ته پیغام ولېږي. یوازې له هغو کسانو سره یې شریک کړئ چې باور پرې لرئ. تر هغه نه بدلېږي چې خپل هویت پاک نه کړئ.",
  "settings.qr.code_label": "د اړیکې کوډ",
  "settings.qr.copy_code": "د اړیکې کوډ کاپي کړئ",
  "settings.qr.share": "QR کوډ شریک کړئ",
  "settings.qr.share_short": "QR شریک کړئ",
  "settings.qr.download": "QR کوډ ډاونلوډ کړئ",
  "settings.qr.download_short": "QR ډاونلوډ کړئ",
  "settings.qr.show": "QR کوډ وښایئ",
  "settings.wipe.trigger": "بېړنۍ پاکونه پیل کړئ",
  "settings.wipe.trigger_desc":
    "د سمدلاسه پاکولو لپاره، بې له تایید، درې ځله ټک وکړئ",
  "settings.wipe.title": "بېړنۍ پاکونه",
  "settings.wipe.now": "همدا اوس پاک کړئ",
  "settings.wipe.desc": "ټول کیلي، پیغامونه او ecash سمدلاسه له منځه وړي",
  "settings.wipe.body":
    "دا به ستاسو ټول کیلي، پیغامونه او ecash سمدلاسه له منځه یوسي. دا بېرته نه شي ګرځول کېدای. هغه انځورونه چې مو په ګالري کې ساتلي، هلته پاتې کېږي.",
  "settings.wipe.in_progress": "پاکېږي",
  "settings.wipe.in_progress_body":
    "ستاسو کیلي، پیغامونه او فایلونه له منځه وړل کېږي. دا څو ثانیې نیسي، او که اپ بند هم شي، پخپله پای ته رسېږي.",
  "settings.wipe.keys_failed": "کیلي له منځه ونه وړل شوې",
  "settings.wipe.keys_failed_body":
    "ستاسو پیغامونه، اړیکې او بټوه له منځه تللي، خو وسیلې ستاسو کیلي خوشې نه کړې. وسیله خلاصه کړئ، بیا د پاکونې د بشپړولو لپاره Airhop بیا پرانیزئ.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "له موږ سره اړیکه ونیسئ",
  "settings.help.contact_a11y": "{address} ته برېښنالیک ولېږئ",
  "settings.help.bug": "د تېروتنې راپور ورکړئ",
  "settings.help.bug_desc": "په GitHub کې ستونزه ثبت کړئ",
  "settings.help.bug_a11y": "په GitHub کې د تېروتنې راپور ورکړئ",
  "settings.help.faq": "ډېرې پوښتل شوې پوښتنې",
  "settings.help.faq_desc": "عامو پوښتنو ته ځوابونه",
  "settings.help.faq_a11y": "ډېرې پوښتل شوې پوښتنې پرانیزئ",
  "settings.help.terms_desc": "Airhop څنګه کارول کېدای شي",
  "settings.help.terms_a11y": "د خدمت شرطونه پرانیزئ",
  "settings.help.privacy_desc": "هغه څه چې موږ یې نه راټولوو",
  "settings.help.privacy_a11y": "د محرمیت تګلاره پرانیزئ",

  // ---- Settings: support ----
  "settings.support.card": "کارت یا UPI",
  "settings.support.card_desc": "آنلاین بانکداري او بټوې، په ټوله نړۍ کې",
  "settings.support.card_a11y":
    "د کارت، UPI، آنلاین بانکدارۍ یا بټوې له لارې ملاتړ وکړئ",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "میاشتنی یا یو ځلي، د پلاتفورم فیس نشته",
  "settings.support.sponsors_a11y": "د GitHub Sponsors له لارې ملاتړ وکړئ",
  "settings.support.note":
    "زه Airhop په خپل وزګار وخت کې جوړوم. نه پانګوال شته او نه تبلیغات. که دا ستاسو لپاره ګټور وي، ستاسو مرسته د پراختیا په روان ساتلو کې ډېره اغېزمنه ده. هره ځانګړتیا په هر حال وړیا پاتې کېږي.",

  // ---- Settings: about and version ----
  "settings.about.version": "نسخه",
  "settings.about.version_desc": "اوسنۍ نسخه",
  "settings.about.version_a11y": "نسخه وګورئ او تازه نسخې وپلټئ",
  "settings.about.release_notes": "د نسخې یادښتونه",
  "settings.about.release_notes_desc": "په وروستۍ نسخه کې څه نوي دي",
  "settings.about.release_notes_a11y":
    "په GitHub کې د وروستۍ نسخې یادښتونه پرانیزئ",
  "settings.about.source": "سرچینه کوډ",
  "settings.about.source_a11y": "په GitHub کې سرچینه کوډ پرانیزئ",
  "settings.about.licenses": "د خلاصې سرچینې لایسنسونه",
  "settings.about.open_repo": "د {name} ریپازیټوري پرانیزئ",
  "settings.about.licenses_desc": "د درېیمې ډلې د خلاصې سرچینې کڅوړې",
  "settings.about.licenses_a11y": "د درېیمې ډلې لایسنسونه وګورئ",
  "settings.version.codename": "کوډ نوم",
  "settings.version.check": "تازه نسخې وپلټئ",
  "settings.version.credit": "د {author} له خوا په {heart} جوړ شوی",
  "settings.version.heart_a11y": "مینه",
  "settings.version.number": "نسخه {version}",
  "settings.version.released_under": "د {license} لاندې خپور شوی",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large":
    "{kind} د {size} اندازه لري، چې له {cap} حد څخه ډېره ده.",
  "transfer.failed.malformed":
    "یوه ضمیمه خرابه راورسېده او پرانیستل نه شوه. ترې وغواړئ چې بیا یې ولېږي.",
  "transfer.failed.unsupported_type":
    "یوه ضمیمه په داسې بڼه راورسېده چې دا اپ یې نه شي پرانیستلای.",
  "transfer.failed.type_mismatch":
    "یوه ضمیمه رد شوه: منځپانګه یې د هغه فایل له ډول سره سمون نه لري چې ادعا یې کړې وه.",
  "transfer.failed.storage":
    "یوه ضمیمه راورسېده خو ونه ساتل شوه. خپل خالي ځای وګورئ.",
  "transfer.badge.waiting": "په تمه · {name}",
  "transfer.badge.sending": "{name} لېږل کېږي",
  "transfer.badge.receiving": "{name} ترلاسه کېږي",
  "transfer.kind.photo": "انځور",
  "transfer.kind.video": "ویډیو",
  "transfer.kind.voice": "غږیز پیغام",
  "transfer.this.photo": "دا انځور",
  "transfer.this.video": "دا ویډیو",
  "transfer.this.voice": "دا غږیز پیغام",
  "transfer.this.file": "دا فایل",
  "transfer.kind.document": "سند",
  "transfer.kind.voice_preview": "غږیز پیغام",
  "transfer.kind.photo_preview": "انځور",
  "transfer.kind.video_preview": "ویډیو",
  "transfer.kind.document_preview": "سند",

  // ---- System notifications ----
  "notif.channel.messages": "پیغامونه",
  "notif.channel.nearby": "نږدې کسان",
  "notif.channel.nearby_desc":
    "کله ناکله یوه خبرتیا، کله چې مېش د بلوتوث په رسه کې کسان ومومي.",
  "notif.channel.ring": "زنګ",
  "notif.channel.ring_desc":
    "د هغو اړیکو خبرتیاوې چې تاسو اجازه ورکړې چې زنګ درولېږي.",
  "notif.nearby.body":
    "اوس د بلوتوث په رسه کې. د مېش د پرانیستلو لپاره ټک وکړئ.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "یو څوک",
  "notif.notice_urgent": "بېړنی اعلان · {content}",
  "notif.notice": "اعلان · {content}",
  "notif.incoming_file": "راتلونکی فایل",
  "notif.preview.photo": "📷 انځور",
  "notif.preview.voice": "🎤 غږیز پیغام",
  "notif.preview.video": "🎥 ویډیو",
  "notif.preview.document": "📄 سند",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "نوی پیغام",
  "notif.hidden.channel": "نوی فعالیت",
  "notif.hidden.mention": "ستاسو یادونه وشوه",
  "notif.mention.title": "{sender} ستاسو یادونه وکړه",
  "notif.ring.hidden": "زنګ",
  "notif.ring.title": "{sender} زنګ درلېږي",
  "notif.ring.body": "خپل پیغامونه وګورئ",
  "notif.action.reply": "ځواب ورکړئ",
  "notif.action.send": "ولېږئ",
  "notif.action.mark_read": "لوستل شوی یې وګڼئ",
  "notif.reply.failed_title": "ونه لېږل شو",
  "notif.reply.failed_body":
    "{chat} ته ستاسو ځواب ونه لېږل شو. د بیا هڅې لپاره چټ پرانیزئ.",
  "notif.reply.held_title": "د لېږلو په تمه",
  "notif.reply.held_body":
    "{chat} ته ستاسو ځواب به هغه وخت ولېږل شي چې Airhop روان شي.",
  "notif.reply.cut_title": "نیمګړی ولېږل شو",
  "notif.reply.cut_body":
    "{chat} ته ستاسو ځواب ډېر اوږد و، نو پای یې ونه لېږل شو.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} دقیقه مخکې",
    other: "{count} دقیقې مخکې",
  },
  "format.hours_ago": {
    one: "{count} ساعت مخکې",
    other: "{count} ساعته مخکې",
  },
  "format.days_ago": {
    one: "{count} ورځ مخکې",
    other: "{count} ورځې مخکې",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}، {count} نالوستی",
    other: "{label}، {count} نالوستي",
  },
  "a11y.new_count": {
    one: "{label}، {count} نوی",
    other: "{label}، {count} نوي",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "{count} نور وښایئ",
    other: "{count} نور وښایئ",
  },
  "chat.channels.show_more_a11y": {
    one: "{count} نور اصلي چینل وښایئ",
    other: "{count} نور اصلي چینلونه وښایئ",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} نالوستی",
    other: "{count} نالوستي",
  },
  "chat.presence.active": {
    one: "{count} فعال",
    other: "{count} فعال",
  },
  "chat.presence.nearby": {
    one: "{count} نږدې",
    other: "{count} نږدې",
  },
  "chat.presence.members": {
    one: "{count} غړی",
    other: "{count} غړي",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "خصوصي ډله  ·  {count} غړی",
    other: "خصوصي ډله  ·  {count} غړي",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} پاتې",
    other: "{count} پاتې",
  },
  "chat.thread.queued_more": {
    one: "{count} نور د لېږلو په تمه",
    other: "{count} نور د لېږلو په تمه",
  },
  "chat.thread.across_bridge": {
    one: "{count} کس د پل هاخوا",
    other: "{count} کسان د پل هاخوا",
  },
  "chat.thread.go_back_unread": {
    one: "شاته لاړ شئ، {count} نالوستی",
    other: "شاته لاړ شئ، {count} نالوستي",
  },
  "chat.thread.notices_new": {
    one: "د دې چینل اعلانونه، {count} نوی",
    other: "د دې چینل اعلانونه، {count} نوي",
  },
  "chat.thread.jump_latest_new": {
    one: "وروستي پیغام ته لاړ شئ، {count} نوی",
    other: "وروستي پیغام ته لاړ شئ، {count} نوي",
  },
  "chat.board.urgent_many": {
    one: "{count} نوی بېړنی اعلان · اعلانونه پرانیزئ",
    other: "{count} نوي بېړني اعلانونه · اعلانونه پرانیزئ",
  },
  "chat.select.count": {
    one: "{count} ټاکل شوی",
    other: "{count} ټاکل شوي",
  },
  "chat.select.forward": {
    one: "{count} پیغام فارورډ کړئ",
    other: "{count} پیغامونه فارورډ کړئ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "له {count} غړي څخه {reachable} د رسېدو وړ",
    other: "له {count} غړو څخه {reachable} د رسېدو وړ",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} خبرې کوي",
    other: "{count} خبرې کوي",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ورزیات کړئ",
    other: "{count} ورزیات کړئ",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "په {count} ساعت کې ورکېږي",
    other: "په {count} ساعتونو کې ورکېږي",
  },
  "chat.notices.fades_in_days": {
    one: "په {count} ورځ کې ورکېږي",
    other: "په {count} ورځو کې ورکېږي",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "په دې لېست کې {count} خبرتیا ده. پاکول یې یوازې له دې ځایه لرې کوي، او پیغام په خپل چټ کې نالوستی پاتې کېږي. ټول لوستل شوي ګڼل دواړه پاکوي.",
    other:
      "په دې لېست کې {count} خبرتیاوې دي. پاکول یې یوازې له دې ځایه لرې کوي، او پیغامونه په خپلو چټونو کې نالوستي پاتې کېږي. ټول لوستل شوي ګڼل دواړه پاکوي.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} خبرتیا پاکه کړئ",
    other: "ټولې {count} خبرتیاوې پاکې کړئ",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "عامه خونه د یوه کس یوازې {count} پرله پسې پیغام ښيي، نو پاتې به ورک شي. په یو ځل لږ پیغامونه فارورډ کړئ.",
    other:
      "عامه خونه د یوه کس یوازې {count} پرله پسې پیغامونه ښيي، نو پاتې به ورک شي. په یو ځل لږ پیغامونه فارورډ کړئ.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "د مېش پل فعال دی · {count} کس د پل هاخوا",
    other: "د مېش پل فعال دی · {count} کسان د پل هاخوا",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} کس په رسه کې",
    other: "{count} کسان په رسه کې",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} پړاو لرې",
    other: "{count} پړاوه لرې",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "فیسونه وروستی ځل {count} ورځ مخکې وکتل شول. که دې ضرابخانې له هغه راهیسې خپل فیس لوړ کړی وي، لېږل ښايي یو څه ډېر لګښت ولري.",
    other:
      "فیسونه وروستی ځل {count} ورځې مخکې وکتل شول. که دې ضرابخانې له هغه راهیسې خپل فیس لوړ کړی وي، لېږل ښايي یو څه ډېر لګښت ولري.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "بیلانس په {count} ضرابخانه کې وېشل شوی. یوې ته یې ولېږدوئ.",
    other: "بیلانس په {count} ضرابخانو کې وېشل شوی. یوې ته یې ولېږدوئ.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} ناتایید",
    other: "{count} ناتایید",
  },
  "wallet.mint.remove_pending": {
    one: "په {mint} کې {count} تادیه لا نه ده تصفیه شوې. که ضرابخانه لرې کړئ، دا تادیه پرېښودل کېږي، له هر هغه څه سره چې لا به یې بېرته راوړل.",
    other:
      "په {mint} کې {count} تادیې لا نه دي تصفیه شوې. که ضرابخانه لرې کړئ، دا تادیې پرېښودل کېږي، له هر هغه څه سره چې لا به یې بېرته راوړل.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "د پیسو د ورزیاتولو {count} هڅه د تادیې په تمه ده. هر ځل چې اپ پرانیستل شي، بیا کتل کېږي.",
    other:
      "د پیسو د ورزیاتولو {count} هڅې د تادیې په تمه دي. هر ځل چې اپ پرانیستل شي، بیا کتل کېږي.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "له {mints} څخه {count} نه لګول شوې سکه بېرته ترلاسه شوه.",
    other: "له {mints} څخه {count} نه لګول شوې سکې بېرته ترلاسه شوې.",
  },
  "wallet.backup.already_held": {
    one: "{count} موندل شوې سکه دمخه په دې بټوه کې ده، نو بیا ونه شمېرل شوه.",
    other: "{count} موندل شوې سکې دمخه په دې بټوه کې دي، نو بیا ونه شمېرل شوې.",
  },
  "wallet.backup.already_spent": {
    one: "{count} سکه وموندل شوه خو دمخه لګول شوې وه، نو هېڅ شی ورزیات نه شو. دا عادي خبره ده: هره سکه چې تاسو کله هم لګولې، لا هم په هغو ریکارډونو کې ښکاري چې ضرابخانه یې ساتي.",
    other:
      "{count} سکې وموندل شوې خو دمخه لګول شوې وې، نو هېڅ شی ورزیات نه شو. دا عادي خبره ده: هره سکه چې تاسو کله هم لګولې، لا هم په هغو ریکارډونو کې ښکاري چې ضرابخانه یې ساتي.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} سکه دمخه لګول شوې وه او لرې شوه.",
    other: "{count} سکې دمخه لګول شوې وې او لرې شوې.",
  },
  "wallet.activity.show_more": {
    one: "{count} نور وښایئ",
    other: "{count} نور وښایئ",
  },
  "wallet.activity.show_more_a11y": {
    one: "{count} نوره تادیه وښایئ",
    other: "{count} نورې تادیې وښایئ",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ثانیه",
    other: "{count} ثانیې",
  },
  "settings.general.retention_days": {
    one: "{count} ورځ",
    other: "{count} ورځې",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "له {max} څخه {count} ورزیاته شوې",
    other: "له {max} څخه {count} ورزیاتې شوې",
  },
  "settings.network.relay_limit": {
    one: "تاسو کولای شئ {count} ریلې ورزیاته کړئ. د بلې د ورزیاتولو لپاره یې لرې کړئ.",
    other:
      "تاسو کولای شئ {count} ریلې‌ګانې ورزیاتې کړئ. د بلې د ورزیاتولو لپاره یوه لرې کړئ.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} راډیويي نښلېدنه پرانیستې ده",
    other: "{count} راډیويي نښلېدنې پرانیستې دي",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} لېږد",
    other: "{count} لېږدونه",
  },
  "transfer.badge.a11y": {
    one: "{label}، {count} سلنه. چټ پرانیزئ.",
    other: "{label}، {count} سلنه. چټ پرانیزئ.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "یو څوک نږدې دی",
    one: "{count} کس نږدې دی",
    other: "{count} کسان نږدې دي",
  },
};

export const ps = { strings, plurals };

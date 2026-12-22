// ckb: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "گەڕانەوە",
  "common.close": "داخستن",
  "common.cancel": "پاشگەزبوونەوە",
  "common.ok": "باشە",
  "common.done": "تەواو",
  "common.continue": "بەردەوامبوون",
  "common.try_again": "هەوڵدانەوە",
  "common.camera_failed": "نەتوانرا کامێرا بکرێتەوە",
  "common.add": "زیادکردن",
  "common.remove": "لابردن",
  "common.delete": "سڕینەوە",
  "common.copy": "کۆپیکردن",
  "common.copied": "کۆپی کرا",
  "common.share": "هاوبەشکردن",
  "common.settings": "ڕێکخستنەکان",
  "common.on": "چالاک",
  "common.off": "ناچالاک",

  // ---- Dates ----
  "format.today": "ئەمڕۆ",
  "format.yesterday": "دوێنێ",
  "format.just_now": "ئێستا",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "چاتەکان",
  "nav.tab.mesh": "مەش",
  "nav.tab.wallet": "جزدان",
  "nav.tab.profile": "ئێوە",
  "a11y.tab.new_peers": "{label}، کەسێکی نوێ لە نزیکە",
  "nav.notifications": "ئاگادارکردنەوەکان",
  "chat.subtab.channels": "کەناڵەکان",
  "chat.subtab.direct": "چاتی تایبەت",
  "chat.subtab.dms": "چاتە تایبەتەکان",
  "chat.search.placeholder": "گەڕان لە چاتەکان…",
  "chat.search.a11y": "گەڕان لە چات و پەیامەکان",
  "chat.search.close": "داخستنی گەڕان",
  "chat.search.clear": "پاککردنەوەی گەڕان",
  "chat.filter.a11y": "فلتەرکردنی چاتەکان",
  "chat.filter.all": "هەموو",
  "chat.filter.unread": "نەخوێندراوەکان",
  "chat.filter.groups": "گرووپەکان",
  "chat.filter.verified": "پشتڕاستکراوەکان",
  "chat.filter.nearby": "نزیک",
  "chat.filter.private": "کەناڵە تایبەتەکان",
  "chat.filter.none": "هیچ چاتێک لەگەڵ ئەم فلتەرە ناگونجێت",
  "mesh.view.radar": "دیمەنی ڕادار",
  "mesh.view.list": "دیمەنی لیست",
  "mesh.view.radar_short": "ڕادار",
  "mesh.view.list_short": "لیست",

  // ---- Legal document names ----
  "legal.last_updated": "دوایین نوێکردنەوە: {date}",
  "legal.terms": "مەرجەکانی بەکارهێنان",
  "legal.privacy": "سیاسەتی تایبەتێتی",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "پەیوەندیکردنی تایبەت لەسەر مەش",
  "onboarding.welcome.cta": "دەستپێکردن",
  "onboarding.welcome.cta_hint":
    "بۆ بەردەوامبوون، ڕەزامەندی لەسەر مەرجەکانی خوارەوە بدەن",
  "onboarding.welcome.consent_a11y":
    "ڕەزامەندیدان لەسەر مەرجەکانی بەکارهێنان و سیاسەتی تایبەتێتی",
  "onboarding.welcome.open_terms": "کردنەوەی مەرجەکانی بەکارهێنان",
  "onboarding.welcome.open_privacy": "کردنەوەی سیاسەتی تایبەتێتی",
  "onboarding.welcome.consent":
    "بە دەستلێدان لە {cta}، ڕەزامەندی لەسەر {terms} و {privacy} دەدەن.",
  "onboarding.welcome.transfer": "گواستنەوە لە مۆبایلێکی ترەوە",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "دروستکردنی ناسنامەکەتان",
  "onboarding.identity.body":
    "کلیلە کریپتۆگرافییەکانتان لەسەر ئەم ئامێرە دروست دەکرێن.\nهیچ شتێک بۆ هیچ شوێنێک نانێردرێت.",
  "onboarding.identity.failed_heading": "نەتوانرا کلیلەکانتان دروست بکرێن",
  "onboarding.identity.failed_body":
    "ئەم ئامێرە ڕێگەی بە Airhop نەدا بە پارێزراوی هەڵیانبگرێت. هەوڵ بدەنەوە، یان مۆبایلەکەتان دووبارە دەستپێبکەنەوە و Airhop بکەنەوە.",
  "onboarding.identity.steps_list_a11y":
    "قۆناغەکان: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "دروستکردنی جووتە کلیلی جێگیری X25519",
  "onboarding.identity.step.ed25519": "دروستکردنی جووتە کلیلی واژۆی Ed25519",
  "onboarding.identity.step.keychain":
    "پاشەکەوتکردنی کلیلەکان لە کلیلدانی سیستەم",
  "onboarding.identity.step.peer_id": "دەرهێنانی ناسێنەری هاوتا",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "ناوەکەتان لەسەر مەش",
  "onboarding.username.peer_id": "ناسێنەری هاوتا",
  "onboarding.username.card_full_a11y":
    "ناوەکەتان لەسەر مەش: {username}. ناسێنەری هاوتا: {peerID}. ئەلگۆریتم: {algorithm}. شوێنی هەڵگرتن: {storage}. هەژماری پێویست: {account}.",
  "onboarding.username.explanation":
    "ئەم ناوی بەکارهێنەرە بە شێوەیەکی جێگیر لە کلیلی گشتییەکەتانەوە دەردەهێنرێت. لەسەر هەموو ئەو ئامێرانەی ناسێنەری هاوتاکەتان دەبینن، هەمان ناوە.",
  "onboarding.username.cta": "چوونە ناو Airhop",
  "onboarding.username.prop.algorithm": "ئەلگۆریتم",
  "onboarding.username.prop.storage": "شوێنی هەڵگرتن",
  "onboarding.username.prop.storage_value": "تەنها کلیلدانی سیستەم",
  "onboarding.username.prop.account": "هەژماری پێویست",
  "onboarding.username.prop.account_value": "هیچ",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "گواستنەوە لە مۆبایلێکی ترەوە",
  "onboarding.transfer.preparing": "ئامادەکردن",
  "onboarding.transfer.scan_heading": "ئەم کۆدە بە مۆبایلە کۆنەکەتان سکان بکەن",
  "onboarding.transfer.step_open": "Airhop لەسەر مۆبایلە کۆنەکەتان بکەنەوە",
  "onboarding.transfer.step_go": "بچنە {tab}، پاشان {row}",
  "onboarding.transfer.step_scan": "ڕووی بکەنە ئەم کۆدە",
  "onboarding.transfer.network_note":
    "هەردوو مۆبایل پێویستیان بە هەمان وایفای یان هۆتسپۆتێک هەیە. هیچ شتێک بە ئینتەرنێتدا ناڕوات.",
  "onboarding.transfer.qr_a11y":
    "کۆدی گواستنەوە. بە Airhop لەسەر مۆبایلە کۆنەکەتان سکانی بکەن.",
  "onboarding.transfer.offline_title": "پەیوەستبوون بە وایفای",
  "onboarding.transfer.offline_body":
    "هەردوو مۆبایل بە هەمان وایفای پەیوەست بکەن، یان هۆتسپۆت لەسەر یەکێکیان چالاک بکەن و لە ئەوی ترەوە پەیوەستی ببن. پێویستی بە ئینتەرنێت نییە.",
  "onboarding.transfer.incoming": "گواستنەوەی {name}",
  "onboarding.transfer.confirm_title": "پشکنینی مۆبایلە کۆنەکەتان",
  "onboarding.transfer.confirm_body":
    "دەبێت مۆبایلە کۆنەکەتان هەمان ئەم وشانە پیشان بدات. ئەگەر وشەی جیاواز پیشان بدات، یان هیچ وشەیەک، پاشگەز ببنەوە.",
  "onboarding.transfer.confirm_cta": "وەک یەکن",
  "onboarding.transfer.waiting_old":
    "لەسەر مۆبایلە کۆنەکەتان دەست لە {action} بدەن",
  "onboarding.transfer.receiving": "وەرگرتن {percent}%",
  "onboarding.transfer.saving": "پاشەکەوتکردن لەسەر ئەم مۆبایلە",
  "onboarding.transfer.releasing": "تەواوکردن لەسەر مۆبایلە کۆنەکەتان",
  "onboarding.transfer.keep_open":
    "هەردوو مۆبایل کراوە بهێڵنەوە تاوەکو ئەمە تەواو دەبێت.",
  "onboarding.transfer.check_title": "پشکنینی مۆبایلە کۆنەکەتان",
  "onboarding.transfer.check_body":
    "هەموو شتێک لەسەر ئەم مۆبایلەیە. پێش ئەوەی بەردەوام بن، دڵنیا ببنەوە کە مۆبایلە کۆنەکەتان دەڵێت سڕایەوە، یان لەسەری «سڕینەوەی ئەم مۆبایلە» هەڵبژێرن.",
  "onboarding.transfer.failed_title": "گواستنەوە تەواو نەبوو",
  "onboarding.transfer.failed_canceled":
    "گواستنەوەکە لەسەر مۆبایلە کۆنەکەتان هەڵوەشێنرایەوە. هیچ شتێک لێرە پاشەکەوت نەکرا.",
  "onboarding.transfer.failed_interrupted":
    "پەیوەستبوونەکە پچڕا. هیچ شتێک لێرە پاشەکەوت نەکرا.",
  "onboarding.transfer.failed_storage":
    "ئەم مۆبایلە نەیتوانی ئەوەی گەیشت پاشەکەوتی بکات، بۆیە هیچ شتێک هەڵنەگیرا.",
  "onboarding.transfer.failed_incompatible":
    "مۆبایلە کۆنەکەتان وەشانێکی نوێتری Airhop بەکاردەهێنێت. Airhop لەسەر ئەم مۆبایلە نوێ بکەنەوە، پاشان هەوڵ بدەنەوە.",
  "onboarding.transfer.failed_unavailable":
    "ئەم مۆبایلە ناتوانێت پەیوەستبوونی تۆڕی ناوخۆیی بکاتەوە.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "بەخێربێن بۆ Airhop!",
  "onboarding.hello.p1":
    "Airhop لەسەر بنەمای bitchat دروستکراوە، وەک پڕۆژەیەکی لاوەکیی سەربەخۆ و سەرچاوەکراوە. سەر بە پڕۆژەی bitchat نییە و لەلایەن ئەو پڕۆژەیەوە پەسەند نەکراوە، و لاسایی هیچ ئەپ یان خزمەتگوزارییەکی هەبوو ناکاتەوە، تەنها شتێکە کە حەز دەکەم دروستی بکەم و لەگەڵ کۆمەڵگەدا هاوبەشی بکەم.",
  "onboarding.hello.p2":
    "ئەمە یەکەم بڵاوکردنەوەیە بۆ iOS و ئەندرۆید، بۆیە هەرچەندە لەگەڵ هاوڕێکانم تاقیم کردووەتەوە، لەوانەیە چەند هەڵەیەک ببینن. ئەگەر وا بوو، یان بیرۆکەیەکتان بۆ تایبەتمەندییەک هەبوو، زۆر حەز دەکەم گوێم لێتان بێت. لە {github} کێشەیەک تۆمار بکەن یان ئیمەیڵێک بۆ {email} بنێرن.",
  "onboarding.hello.p3":
    "ئەگەر Airhop سوودی بۆتان هەبوو، تکایە ئەستێرەیەک لە {github} یان هەڵسەنگاندنێک لە {store} دابنێن. ئەمە یارمەتی خەڵکی زیاتر دەدات پڕۆژەکە بدۆزنەوە. سوپاس بۆ تاقیکردنەوەی!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "پێش ئەوەی مۆبایلەکەتان بپرسێت",
  "onboarding.primer.lede":
    "ئەمە ئەوەیە کە هەر یەکێکیان دەیکات، و ئەوەی نایکات.",
  "onboarding.primer.bluetooth.title": "بلووتووس",
  "onboarding.primer.bluetooth.body":
    "ئامێرە نزیکەکان دەدۆزێتەوە و پەیامەکان لە نێوانیاندا تێدەپەڕێنێت. ئەمە مەشەکە دروست دەکات و بەبێ پەیوەستبوون بە ئینتەرنێت کار دەکات.",
  "onboarding.primer.location.title": "شوێن",
  "onboarding.primer.location.body":
    "ئێوە دەخاتە ناو کەناڵەکانی ناوچە نزیکەکانەوە، لە کۆڵانێکەوە تا هەرێمێک. Airhop هەرگیز بەدواداچوونتان بۆ ناکات، و شوێنی وردتان هەرگیز ئامێرەکەتان بەجێ ناهێڵێت.",
  "onboarding.primer.notifications.title": "ئاگادارکردنەوەکان",
  "onboarding.primer.notifications.body":
    "ئاگادارکردنەوە بۆ پەیامە نوێیەکان وەربگرن، تەنانەت کاتێک ئەپەکە داخراوە. ئاگادارکردنەوەکان بە شێوەی ناوخۆیی لەسەر ئامێرەکەتان دروست دەکرێن، بەبێ بەشداریی هیچ سێرڤەرێک.",
  "onboarding.primer.footnote":
    "دەتوانن ڕەتی بکەنەوە. پەیامەکان هێشتا بە ئینتەرنێتدا دەڕۆن، و دەتوانن دواتر لە ڕێکخستنەکان بڕیارەکەتان بگۆڕن.",
  "onboarding.primer.cta_a11y": "بەردەوامبوون بۆ داواکارییەکانی مۆڵەت",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "مۆڵەتی بلووتووس",
  "permission.bluetooth.purpose": "دۆزینەوەی ئامێرە نزیکەکان لەسەر مەش",
  "permission.location.label": "مۆڵەتی شوێن",
  "permission.location.purpose":
    "گەیشتن بە کەناڵەکانی شوێن لە دەرەوەی مەودای بلووتووس",
  "permission.open_settings": "کردنەوەی ڕێکخستنەکان",
  "permission.not_now": "ئێستا نا",
  "permission.blocked_title": "{label} ناچالاک کراوە",
  "permission.blocked_body": "بۆ {purpose}، لە ڕێکخستنەکان چالاکی بکەن.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "هەڵەیەک ڕوویدا",
  "error.boundary.body":
    "Airhop تووشی کێشەیەکی چاوەڕواننەکراو بوو و ناچار بوو ئەوەی پیشانی دەدا ڕایبگرێت.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ناتوانرێت کلیلەکانتان بکرێنەوە",
  "launch.keys_unreadable_body":
    "مۆبایلەکەتان قفڵی سەر کلیلەکانی Airhop نەکردەوە. قفڵی مۆبایلەکە بکەنەوە، پاشان هەوڵ بدەنەوە.",
  "launch.start_over": "سڕینەوە و دەستپێکردنەوە",
  "launch.start_over_confirm_title": "ئەم مۆبایلە بسڕدرێتەوە؟",
  "launch.start_over_confirm_body":
    "ناسنامە، پەیامەکان، پەیوەندییەکان و جزدانەکەتان لەسەر ئەم مۆبایلە لەناو دەبرێن، و وەک کەسێکی نوێ لە سەرەتاوە دەست پێ دەکەنەوە. ناتوانرێت ئەم کارە بگەڕێندرێتەوە.",

  // ---- App lock ----
  "lock.title": "Airhop قفڵ کراوە",
  "lock.body": "بە قفڵی شاشەی مۆبایلەکەتان قفڵەکەی بکەنەوە.",
  "lock.unlock": "کردنەوەی قفڵ",
  "lock.auth_prompt": "بۆ کردنەوەی Airhop دڵنیای بکەنەوە کە خۆتانن",

  // ---- Chats: channel list ----
  "chat.channels.default": "کەناڵە بنەڕەتییەکان",
  "chat.channels.yours": "کەناڵەکانتان",
  "chat.channels.none": "هێشتا هیچ کەناڵێک نییە",
  "chat.channels.none_hint":
    "دەست لە {plus} لە سەرەوە بدەن بۆ بەشداربوون لە کەناڵێک یان دروستکردنی یەکێک.",
  "chat.channels.none_desc":
    "هێشتا هیچ کەناڵێک نییە. دوگمەی زیادکردن لە سەرەوەی شاشە بەکاربهێنن بۆ بەشداربوون لە کەناڵێک یان دروستکردنی یەکێک.",
  "chat.channels.show_fewer": "پیشاندانی کەناڵی بنەڕەتیی کەمتر",
  "chat.channels.show_less": "پیشاندانی کەمتر",
  "chat.channels.info": "زانیاریی کەناڵ",
  "chat.channels.pin": "جێگیرکردنی کەناڵ",
  "chat.channels.unpin": "لابردنی جێگیرکردنی کەناڵ",
  "chat.channels.mute": "بێدەنگکردنی کەناڵ",
  "chat.channels.unmute": "لابردنی بێدەنگیی کەناڵ",
  "chat.channels.leave": "جێهێشتنی کەناڵ",
  "chat.channels.leave_confirm": "جێهێشتن",
  "chat.channels.clear_body":
    "هەموو پەیامەکانی ناو {name} بسڕدرێنەوە؟ ناتوانرێت ئەم کارە بگەڕێندرێتەوە.",
  "chat.channels.leave_body":
    "{name} جێدەهێڵن؟ ئیتر پەیامەکانی وەرناگرن، و مێژووەکەی لەم ئامێرە لادەبرێت.",
  "chat.channels.more_options": "هەڵبژاردنی زیاتر بۆ {name}",
  "chat.channels.row_hint":
    "دوو جار دەستی لێ بدەن و پەنجە ڕابگرن بۆ هەڵبژاردنی زیاتر",
  "chat.channels.teleported_tag": "{level}  ·  لە دوورەوە",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "پاککردنەوەی چات",
  "chat.dm.remove_contact": "لابردنی پەیوەندی",
  "chat.dm.block": "بلۆککردنی ئەم هاوتایە",
  "chat.dm.block_confirm": "بلۆککردن",
  "chat.dm.delete": "سڕینەوەی چات",
  "chat.dm.delete_body":
    "ئەمە گفتوگۆکە لە لیستەکەتان لادەبات و پەیامەکانی دەسڕێتەوە. پەیوەندییەکە دەمێنێتەوە، و پەیامێکی نوێ لەو کەسەوە چاتێکی نوێ دەست پێ دەکات.",
  "chat.dm.in_range": "لە مەودادا",
  "chat.dm.row_hint":
    "دوو جار دەستی لێ بدەن و پەنجە ڕابگرن بۆ هەڵبژاردنی زیاتر",
  "chat.dm.none": "هیچ چاتێکی تایبەت نییە",
  "chat.dm.none_desc":
    "بچنە تابی مەش و دەست لە هاوتایەک بدەن بۆ دەستپێکردنی چاتێکی تایبەتی شفرەکراو.",
  "chat.dm.contact_info": "زانیاریی پەیوەندی",
  "chat.group.info": "زانیاریی گرووپ",
  "chat.dm.pin": "جێگیرکردنی چات",
  "chat.dm.unpin": "لابردنی جێگیرکردنی چات",
  "chat.dm.mute": "بێدەنگکردنی چات",
  "chat.dm.unmute": "لابردنی بێدەنگیی چات",
  "chat.dm.clear_body":
    "هەموو پەیامەکان لەگەڵ {name} بسڕدرێنەوە؟ ناتوانرێت ئەم کارە بگەڕێندرێتەوە.",
  "chat.dm.remove_contact_body":
    "{name} لادەبەن؟ ئەمە گفتوگۆکە دەسڕێتەوە و پەیوەندییەکە لەبیر دەکات. ئەگەر دووبارە پەیام بنێرێت، هێشتا پەیامەکەی پێتان دەگات.",
  "chat.dm.block_body":
    "{name} بلۆک دەکەن؟ لە تابی مەش نایبینن و پەیامی لێ وەرناگرن، تەنانەت ئەگەر لە نزیکیشتان بێت.",
  "chat.dm.more_options": "هەڵبژاردنی زیاتر بۆ {name}",
  "chat.dm.remove_contact_short": "لابردنی پەیوەندی",
  "chat.dm.block_short": "بلۆککردنی پەیوەندی",
  "chat.dm.signing_key_refused":
    "کەسێک کلیلێکی جیاوازی بۆ {name} پێشکەش کرد، و Airhop ڕەتی کردەوە. ئەم چاتە ئەو کلیلە دەهێڵێتەوە کە پێشتر هەیبوو.",
  "chat.dm.delete_short": "سڕینەوەی چات",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "پاککردنەوەی پەیامەکان",
  "chat.clear_confirm": "پاککردنەوە",
  "chat.group_badge": "گرووپ",
  "chat.more": "زیاتر",
  "chat.no_messages": "هێشتا هیچ پەیامێک نییە",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ڕەشنووس: {draft}",
  "chat.presence.nearby_none": "کەس لە نزیک نییە",
  "chat.presence.active_none": "کەس چالاک نییە",
  "chat.you": "ئێوە",
  "chat.a11y.channel": "کەناڵی {name}",
  "chat.a11y.group": "گرووپی {name}",
  "chat.a11y.muted": "بێدەنگ کراوە",
  "chat.a11y.pinned": "جێگیر کراوە",
  "chat.pin_limit": "دەتوانن تا {max} چات جێگیر بکەن",
  "chat.pin_limit_body": "جێگیرکردنی یەکێکیان لابەرن بۆ ئەوەی جێگە بکرێتەوە.",

  // ---- Chats: start something new ----
  "chat.new.title": "دەستپێکردنی شتێکی نوێ",
  "chat.new.channel": "دروستکردنی کەناڵێکی تایبەت",
  "chat.new.channel_label": "کەناڵی تایبەت",
  "chat.new.channel_desc":
    "ژوورێک کە هەر کەسێک بەستەرەکەی هەبێت دەتوانێت بەشداری تێدا بکات. یەکێک دروست بکەن، یان بە بەستەرێک کە بۆتان نێردراوە بەشدار ببن.",
  "chat.new.group": "دروستکردنی گرووپێکی تایبەت",
  "chat.new.group_label": "گرووپی تایبەت",
  "chat.new.group_desc":
    "کەسانی دیاریکراو هەڵبژێرن. تا 64 کەس. لە ڕێگەی بلووتووس، و ئینتەرنێت کاتێک چالاکە.",
  "chat.new.place": "چوون بۆ شوێنێک بە geohash",
  "chat.new.place_label": "چوون بۆ شوێنێک",
  "chat.new.place_desc": "کەناڵی شوێن بۆ هەر شوێنێک لە ڕێگەی geohash بکەنەوە.",
  "chat.new.reach": "مەودا",
  "chat.new.reach_internet":
    "لە ڕێگەی بلووتووس و ئینتەرنێتەوە دەگاتە ئەندامان.",
  "chat.new.reach_mesh":
    "لە مەودای بلووتووسدا کار دەکات، نەک لە ڕێگەی ئینتەرنێتەوە.",
  "chat.new.reach_internet_desc":
    "لە ڕێگەی ئینتەرنێتیشەوە دەگاتە ئەندامان. سێرڤەرەکانی Nostr دەتوانن ببینن کە کەناڵەکە چالاکە، بەڵام هەرگیز پەیامەکانی یان کێ تێیدایە نابینن.",
  "chat.new.reach_mesh_desc":
    "لەسەر مەشی ناوخۆیی دەمێنێتەوە. تایبەتترین هەڵبژاردە، هیچ شتێک لە مەودای بلووتووس دەرناچێت.",
  "chat.new.join_link": "بەشداربوون لە کەناڵێکی تایبەت بە بەستەری بانگهێشت",
  "chat.new.back_to_chooser": "گەڕانەوە بۆ هەڵبژاردن",
  "chat.new.create_channel": "دروستکردنی کەناڵ",
  "chat.new.name_required": "سەرەتا ناوێک بۆ کەناڵەکە بنووسن",
  "chat.new.name_taken": "ئەم ناوە پێشتر گیراوە",
  "chat.new.create": "دروستکردن",
  "chat.new.e2ee":
    "شفرەکراوی سەرتاسەری. تەنها ئەندامان دەتوانن پەیامەکان بخوێننەوە.",
  "chat.new.invite_only":
    "تەنها بە بانگهێشت. هەر کەسێک بەستەرەکەی لەگەڵ هاوبەش بکەن دەتوانێت بەشدار بێت. لە هەموو کەسانی تر شاراوە دەمێنێتەوە، تەنانەت کەسانی نزیکیش.",
  "chat.new.name_exists": "کەناڵێک بەم ناوە پێشتر هەیە.",
  "chat.new.reach_bluetooth_chip": "تەنها بلووتووس",
  "chat.new.reach_internet_chip": "بلووتووس + ئینتەرنێت",
  "chat.new.have_link": "بەشداربوون بە بەستەری بانگهێشت",

  // ---- Chats: join by link ----
  "chat.join.title": "بەشداربوون بە بەستەر",
  "chat.join.not_airhop": "ئەمە بەستەرێکی Airhop نییە.",
  "chat.join.reach_internet":
    "لە ڕێگەی بلووتووس و ئینتەرنێتەوە دەگاتە ئەندامان.",
  "chat.join.reach_mesh": "لە مەودای بلووتووسدا دەمێنێتەوە.",
  "chat.join.contact_card":
    "کۆدی پەیوەندی. ئەو کەسە بۆ پەیوەندییەکانتان زیاد دەکات و چاتەکە دەکاتەوە.",
  "chat.join.unverified": "نەتوانرا ئەو بەستەرە پشتڕاست بکرێتەوە",
  "chat.join.unverified_body":
    "کۆدی پەیوەندییەکە لەگەڵ کلیلەکانی خۆی ناگونجێت، بۆیە زیاد نەکرا. داوای لێ بکەن کۆدێکی نوێ بنێرێت.",
  "chat.join.paste": "لکاندن لە کلیپبۆردەوە",
  "chat.join.join": "بەشداربوون",
  "chat.join.public_channel":
    "کەناڵی گشتیی {name}. هەر کەسێک لە نزیک بێت دەتوانێت بیخوێنێتەوە.",
  "chat.join.private_channel": "کەناڵی تایبەتی {name}. {reach}",
  "chat.join.dm_with": "چاتی تایبەت لەگەڵ {name}.",
  "chat.join.joined_as": "وەک {name} بەشدار بوون",
  "chat.join.name_clash_body":
    "ئێوە پێشتر ئەندامی کەناڵێکی ترن بە هەمان ناوی {name}. ناوی کەناڵەکان تەنها ناونیشانن، بۆیە ئەم بانگهێشتە کەناڵێکی تایبەت بە خۆی کردەوە و ئەو کەناڵەی تێیدا بوون دەستکاری نەکراوە.",
  "chat.join.paste_hint":
    "بەستەری Airhop بە airhop:// دەست پێ دەکات. یەکێک لێرە بلکێنن، یان ئەوە بپشکنن کە بەستەرێکی دەستلێدراو پڕی کردووەتەوە.",
  "chat.join.key_note":
    "بانگهێشتی کەناڵی تایبەت کلیلەکە لەگەڵ خۆی دەبات، بۆیە بەشداربوون دەستبەجێیە و هیچ شتێک لە کەسی تر داوا ناکرێت.",
  "chat.join.offline_note":
    "بێ ئینتەرنێت کار دەکات. بەستەرەکە لەسەر ئەم ئامێرە دەخوێندرێتەوە، و کەناڵەکە بەو شێوەیە دەگات کە دروستکەرەکەی ڕێکی خستووە.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "نەتوانرا ئەو خانەیە بکرێتەوە. دوای کەمێک هەوڵ بدەنەوە.",
  "chat.jump.title": "چوون بۆ شوێنێک",
  "chat.jump.globe": "هەڵبژاردن لەسەر گۆی زەوی",
  "chat.jump.globe_note": "بیسووڕێنن بۆ هەر شوێنێک. بێ ئینتەرنێت کار دەکات.",
  "chat.jump.saved": "شوێنە پاشەکەوتکراوەکان",
  "chat.jump.nearby": "نزیک",
  "chat.jump.anywhere":
    "کەناڵێکی گشتیی شوێن لە هەر شوێنێک بکەنەوە، تەنانەت شوێنێک کە خۆتانی لێ نین.",
  "chat.jump.geohash_note":
    "کۆدی geohash بنووسن. هەموو ئەو کەسانەی شوێنەکەیان دەکەوێتە ناو ئەو خانەیەوە، هەمان کەناڵ هاوبەش دەکەن.",
  "chat.jump.teleport_note":
    "وەک «لە دوورەوە» دەردەکەون، نەک نزیک. تەنها لە ڕێگەی ئینتەرنێتەوە دەگات.",
  "chat.jump.level_cell": "خانەی {level}",
  "chat.jump.already_here":
    "ئێوە ئێستا لێرەن. «چوون» کەناڵەکەی خۆتان دەکاتەوە: {name}.",
  "chat.jump.dir.n": "باکوور",
  "chat.jump.dir.ne": "باکووری ڕۆژهەڵات",
  "chat.jump.dir.e": "ڕۆژهەڵات",
  "chat.jump.dir.se": "باشووری ڕۆژهەڵات",
  "chat.jump.dir.s": "باشوور",
  "chat.jump.dir.sw": "باشووری ڕۆژئاوا",
  "chat.jump.dir.w": "ڕۆژئاوا",
  "chat.jump.dir.nw": "باکووری ڕۆژئاوا",
  "chat.jump.open_n": "کردنەوەی خانەی لای باکوور",
  "chat.jump.open_ne": "کردنەوەی خانەی لای باکووری ڕۆژهەڵات",
  "chat.jump.open_e": "کردنەوەی خانەی لای ڕۆژهەڵات",
  "chat.jump.open_se": "کردنەوەی خانەی لای باشووری ڕۆژهەڵات",
  "chat.jump.open_s": "کردنەوەی خانەی لای باشوور",
  "chat.jump.open_sw": "کردنەوەی خانەی لای باشووری ڕۆژئاوا",
  "chat.jump.open_w": "کردنەوەی خانەی لای ڕۆژئاوا",
  "chat.jump.open_nw": "کردنەوەی خانەی لای باکووری ڕۆژئاوا",
  "chat.jump.open_place": "کردنەوەی {name}",
  "chat.jump.remove_place": "لابردنی {name} لە شوێنە پاشەکەوتکراوەکان",
  "chat.jump.go": "چوون",
  "chat.jump.how":
    "بۆ دۆزینەوەی geohash: کەناڵێکی شوێن بکەنەوە > دەست لە ناوەکەی بدەن > لەوێوە کۆپی بکەن.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "ڕاکێشان بۆ سووڕاندن · دوو پەنجە بۆ زوومکردن · دەست لێدان بۆ ناوەندکردن",
  "chat.globe.zoom_in": "بۆ هەڵبژاردنی خانەیەک زووم بکەن",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "چوون بۆ {cell}",
  "chat.globe.larger": "خانەی گەورەتر",
  "chat.globe.smaller": "خانەی بچووکتر",
  "chat.globe.label": "گۆی زەوی، لەسەر {cell} ناوەند کراوە",
  "chat.globe.adjust": "بۆ گۆڕینی قەبارەی خانە، بۆ سەرەوە یان خوارەوە ڕابکێشن",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "نەتوانرا بگاتە هەموو ئەندامان. کاتێک لە نزیکن هەوڵ بدەنەوە.",
  "chat.group.you_were_added": "بۆ {name} زیاد کران.",
  "chat.timer.you_set_1": "ئێوە ماوەی پەیامە خۆسڕەوەکانتان کرد بە 1 ڕۆژ",
  "chat.timer.you_set_7": "ئێوە ماوەی پەیامە خۆسڕەوەکانتان کرد بە 7 ڕۆژ",
  "chat.timer.you_set_30": "ئێوە ماوەی پەیامە خۆسڕەوەکانتان کرد بە 30 ڕۆژ",
  "chat.timer.you_off": "ئێوە پەیامە خۆسڕەوەکانتان ناچالاک کرد",
  "chat.timer.you_set_local_1":
    "ئێوە لەسەر ئەم مۆبایلە ماوەی پەیامە خۆسڕەوەکانتان کرد بە 1 ڕۆژ",
  "chat.timer.you_set_local_7":
    "ئێوە لەسەر ئەم مۆبایلە ماوەی پەیامە خۆسڕەوەکانتان کرد بە 7 ڕۆژ",
  "chat.timer.you_set_local_30":
    "ئێوە لەسەر ئەم مۆبایلە ماوەی پەیامە خۆسڕەوەکانتان کرد بە 30 ڕۆژ",
  "chat.timer.you_off_local":
    "ئێوە پەیامە خۆسڕەوەکانتان لەسەر ئەم مۆبایلە ناچالاک کرد",
  "chat.timer.peer_set_1": "{name} ماوەی پەیامە خۆسڕەوەکانی کرد بە 1 ڕۆژ",
  "chat.timer.peer_set_7": "{name} ماوەی پەیامە خۆسڕەوەکانی کرد بە 7 ڕۆژ",
  "chat.timer.peer_set_30": "{name} ماوەی پەیامە خۆسڕەوەکانی کرد بە 30 ڕۆژ",
  "chat.timer.peer_off": "{name} پەیامە خۆسڕەوەکانی ناچالاک کرد",
  "chat.timer.sheet_shared":
    "بۆ ئەو پەیامانەی لە ئێستاوە دەنێردرێن، لەسەر هەردوو مۆبایل. کاتی هەر پەیامێک لەسەر مۆبایلی نێرەر لەو ساتەوە دەست پێ دەکات کە دەنێردرێت، و لەسەر مۆبایلەکەی تر لەو ساتەوە کە یەکەم جار دەخوێندرێتەوە. ناتوانرێت ڕێگە لە وێنەگرتنی شاشە بگیرێت.",
  "chat.timer.sheet_pending":
    "لەسەر ئەم مۆبایلە دانرا. جاری داهاتوو کە پەیوەست بوون دەگاتە {name}، پاشان لەسەر هەردوو مۆبایل جێبەجێ دەبێت.",
  "chat.timer.sheet_bitchat":
    "تەنها لەسەر ئەم مۆبایلە. ئەپی {name} پشتگیریی کاتی هاوبەش ناکات.",
  "chat.timer.sheet_local":
    "بۆ ئێستا تەنها لەسەر ئەم مۆبایلە. ئەگەر ئەپی {name} پشتگیریی کاتی هاوبەش بکات، جاری داهاتوو کە پەیوەست بوون پێی دەگات.",
  "chat.group.invited": "بۆ {name} بانگهێشت کراون.",
  "chat.group.invited_you": "ئێوەی بۆ {name} بانگهێشت کرد",
  "chat.group.decline": "ڕەتکردنەوە",
  "chat.group.decline_title": "بانگهێشتەکە بۆ {name} ڕەت دەکەنەوە؟",
  "chat.group.decline_body":
    "{name} لە پەیوەندییەکانتاندا نییە. ئەگەر بلۆکیشی بکەن، ئیتر هیچ بانگهێشت یان پەیامێکی لێوە وەرناگرن.",
  "chat.group.decline_block": "ڕەتکردنەوە و بلۆککردن",
  "chat.group.you_were_removed":
    "لە {name} لابران. ئیتر ناتوانن لێرە پەیام بخوێننەوە یان بنێرن.",
  "chat.group.removed_you": "ئێوەی لە {name} لابرد",
  "chat.group.add_failed": "نەتوانرا زیاد بکرێت",
  "chat.group.add_failed_body":
    "هیچ شتێک نەگۆڕا. یان ئەو کەسە ئێستا لە بەردەستدا نییە، یان گرووپەکە بە 64 ئەندام پڕ بووە، یان ئێوە دروستکەری گرووپەکە نین.",
  "chat.group.remove_failed": "نەتوانرا لاببرێت",
  "chat.group.remove_failed_body":
    "هیچ شتێک نەگۆڕا. تەنها ئەو کەسەی گرووپەکەی دروست کردووە دەتوانێت ئەندامەکانی بگۆڕێت.",
  "chat.group.leave_creator_body":
    "{name} جێدەهێڵن؟ ئێوە ئەم گرووپەتان دروست کردووە، و تەنها دروستکەرەکەی دەتوانێت ئەندام زیاد بکات یان لاببات، بۆیە دوای جێهێشتنتان کەس ناتوانێت ئەم کارە بکات. مێژووەکەی لەم ئامێرە لادەبرێت.",
  "chat.group.e2ee":
    "شفرەکراوی سەرتاسەری. تەنها ئەندامان دەتوانن پەیامەکان بخوێننەوە.",
  "chat.group.cap":
    "تا 64 کەس، کە ئێوە هەڵیاندەبژێرن. بەستەری بانگهێشت نییە، بۆیە کەس بە ناردنی بەستەرێک بۆی بەشدار نابێت.",
  "chat.group.reach":
    "ئەو ئەندامانەی لە مەودای بلووتووسدان پەیامەکان ڕاستەوخۆ وەردەگرن. ئەوانی تر لە ڕێگەی ئینتەرنێتەوە وەریان دەگرن کاتێک چالاکە، یان کاتێک دەگەڕێنەوە ناو مەودا.",
  "chat.group.members_label": "ئەندامان",
  "chat.group.none_in_range":
    "کەس لە مەودادا نییە. کاتێک گرووپەکە دروست دەکەن، دەبێت ئەندامان لە نزیک بن.",
  "chat.group.create_title": "دروستکردنی گرووپ",
  "chat.group.name_placeholder": "ناوی گرووپ",
  "chat.group.create": "دروستکردن",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "مەشی ناوخۆیی · تەنها بلووتووس",
  "chat.scope.mesh_desc":
    "دەگاتە ئەو ئامێرانەی لە مەودای بلووتووسدان (نزیکەی 10 تا 100 مەتر). پێویستی بە ئینتەرنێت نییە. گونجاوە بۆ هەماهەنگیی ناوخۆیی.",
  "chat.scope.block": "کۆڵان · ~100 مەتر",
  "chat.scope.block_desc":
    "ڕووبەری ئاستی کۆڵان. پەیامەکان لە ڕێگەی ئینتەرنێتەوە دەگوازرێنەوە، بۆ ئەوەی ئەو کەسانەی لە دەرەوەی مەودای بلووتووسن بەڵام نزیکن بتوانن بەشداری بکەن.",
  "chat.scope.neighborhood": "گەڕەک · ~1 کیلۆمەتر",
  "chat.scope.neighborhood_desc":
    "ڕووبەری گەڕەک. بە یارمەتیی سێرڤەرەکانی Nostr، بۆ ئەوەی بگاتە کەسانی سەرانسەری ناوچەکە، تەنانەت بەبێ پەیوەستبوونی ڕاستەوخۆی بلووتووس.",
  "chat.scope.city": "شار · ~10 کیلۆمەتر",
  "chat.scope.city_desc":
    "کەناڵی سەرانسەری شار. سێرڤەرەکانی Nostr بەپێی شوێن بەکاردەهێنێت بۆ گەیشتن بە کەسانی سەرانسەری شارەکە.",
  "chat.scope.province": "پارێزگا یان ویلایەت · ~100 کیلۆمەتر",
  "chat.scope.province_desc":
    "ڕووبەری پارێزگا یان ویلایەت. لە ڕێگەی ئینتەرنێتەوە دەگوازرێتەوە بۆ گەیشتن بە ناوچەیەکی چەند سەد کیلۆمەتری.",
  "chat.scope.country": "وڵات یان هەرێم · ~1000 کیلۆمەتر",
  "chat.scope.country_desc":
    "ڕووبەری سەرانسەری وڵات. هەر بەکارهێنەرێکی Airhop یان bitchat لە هەرێمەکەدا دەتوانێت بەشدار بێت و پەیامەکان بخوێنێتەوە.",
  "chat.transport.bluetooth": "تەنها بلووتووس",
  "chat.transport.both": "بلووتووس + ئینتەرنێت",
  "chat.transport.internet": "تەنها ئینتەرنێت",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "فەرمانی /{cmd}: {hint}",
  "chat.cmd.hug_hint": "ناردنی باوەشێکی گەرم",
  "chat.cmd.slap_hint": "زللەلێدان بە ماسییەکی گەورە",
  "chat.cmd.emote_needs_target": "بڵێن کێ، وەک /{command} @ناو",
  "chat.status.sending": "دەنێردرێت…",
  "chat.status.undo_send": "هەڵوەشاندنەوەی ناردن",
  "chat.status.undo": "هەڵوەشاندنەوە",
  "chat.status.sent": "نێردرا",
  "chat.status.received": "وەرگیرا",
  "chat.status.failed": "سەرنەکەوت",
  "chat.status.canceled": "هەڵوەشێنرایەوە",
  "chat.status.waiting": "چاوەڕوانە",
  "chat.status.sending_short": "دەنێردرێت",
  "chat.status.receiving": "وەردەگیرێت",
  "chat.thread.not_available": "لێرە بەردەست نییە",
  "chat.thread.relay_no_media":
    "گرێی تێپەڕاندن پەیامەکان تێدەپەڕێنێت بەڵام هیچ هاوپێچ یان پەیامێکی دەنگی ناکاتەوە.",
  "chat.thread.private_channel": "کەناڵی تایبەت",
  "chat.thread.location_channel": "کەناڵی شوێن",
  "chat.thread.public_channel": "کەناڵی گشتی",
  "chat.thread.notices": "ڕاگەیاندنەکانی ئەم کەناڵە",
  "chat.thread.invite": "بانگهێشتکردنی کەسێک بۆ ئەم کەناڵە",
  "chat.thread.location_off": "شوێن ناچالاکە · تەنها دەگاتە کەسانی نزیک",
  "chat.thread.not_in_range":
    "لە نزیک نییە. لە ڕێگەی ئینتەرنێتەوە دەگەیەندرێت.",
  "chat.thread.not_nearby":
    "لە نزیک نییە. کاتێک گەڕایەوە ناو مەودا یان ئۆنلاین بوو، دەگەیەندرێت.",
  "chat.thread.no_keys":
    "بۆ ناردنی پەیام بۆی، دەبێت لە مەودای بلووتووسدا بن، یان کۆدەکەی سکان بکەن.",
  "chat.geo.card_received":
    "{name} کارتی پەیوەندیی خۆی هاوبەش کرد. ئێوەش هی خۆتان هاوبەش بکەن، بۆ ئەوەی دوای ئەوەی هەر یەکێکتان شوێنی گۆڕی، قسەکردن بەردەوام بێت.",
  "chat.geo.exchange_complete":
    "پەیوەندییەکان ئاڵوگۆڕ کران. ئێستا لە هەر شوێنێکەوە دەتوانن پەیام بۆ یەکتر بنێرن.",
  "chat.geo.keep_person": "هێشتنەوەی ئەم کەسە",
  "chat.geo.keep_person_desc":
    "کارتی پەیوەندیی خۆتان هاوبەش بکەن، بۆ ئەوەی دوای ئەوەی هەر یەکێکتان شوێنی گۆڕی، قسەکردن بەردەوام بێت. ئەو کەسە ناسنامە هەمیشەییەکەتان دەزانێت.",
  "chat.geo.card_sent": "هاوبەش کرا · چاوەڕێی کارتی ئەو",
  "chat.thread.left_cell":
    "ئێوە ئەم ناوچەیەتان جێهێشتووە، بۆیە لێرە ناتوانێت پەیامتان پێ بگەیەنێت. پەیوەندی ئاڵوگۆڕ بکەن بۆ ئەوەی لە هەر شوێنێک قسەکردن بەردەوام بێت.",
  "chat.thread.no_route":
    "ئێستا ناتوانرێت پەیامی پێ بگات. پەیامەکە دەنێردرێت کاتێک ڕێگەیەک بەردەست بێت.",
  "chat.thread.empty": "هێشتا هیچ پەیامێک نییە",
  "chat.thread.empty_desc": "گفتوگۆیەکی شفرەکراو دەست پێ بکەن.",
  "chat.thread.jump_latest": "چوون بۆ دوایین پەیام",
  "chat.thread.nostr_key": "کلیلی گشتیی Nostr",
  "chat.thread.in_range": "لە مەودادا",
  "chat.thread.message": "پەیام",
  "chat.thread.message_placeholder": "پەیام…",
  "chat.thread.length_full": "پەیامەکە پڕ بووە",
  "chat.thread.waiting_for": "چاوەڕێی گەڕانەوەی {name} · {percent}",
  "chat.transfer.progress": "{done} لە {total}",
  "chat.transfer.speed": "{size}/چرکە",
  "chat.transfer.left": "{time} ماوە",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "هاوتا",
  "chat.thread.cancel_transfer": "پاشگەزبوونەوە لە {name}",
  "chat.thread.hide_transfer": "شاردنەوەی پێشکەوتن",
  "chat.thread.hide_transfer_hint": "فایلەکە هەر دەگات",
  "chat.thread.bridged": "پردی مەش چالاکە",
  "chat.thread.invite_body":
    "لە {channel} لەسەر Airhop لەگەڵم بن — پەیامناردنی تایبەت لە ڕێگەی مەش، کە بۆ کارکردنی ئۆفلاین دروست کراوە.",
  "chat.thread.view_info": "بینینی زانیاریی {name}",
  "chat.board.urgent_one": "ڕاگەیاندنی بەپەلە لەلایەن {author} · {content}",
  "chat.board.urgent_one_anon": "ڕاگەیاندنی بەپەلە · {content}",
  "chat.thread.say_something": "لە {channel} شتێک بڵێن.",
  "chat.thread.unconfirmed_since":
    "لە {date} بەدواوە هیچ گەیشتنێک دڵنیا نەکراوەتەوە",
  "chat.thread.no_reach": "کەس لە نزیک نییە · هێشتا کەس ئەمەی وەرنەگرتووە",
  "chat.thread.channel_needs_internet":
    "ئینتەرنێت ناچالاکە · ئەم کەناڵە تەنها دەگاتە ئەو کەسانەی لە مەودای بلووتووسدان",
  "chat.thread.cell_needs_internet":
    "ئینتەرنێت ناچالاکە · ئەم خانەیە تەنها لە ڕێگەی ئینتەرنێتەوە بەردەستە",
  "chat.thread.geo_dm_needs_internet":
    "ئینتەرنێت ناچالاکە · ئەم گفتوگۆیە تەنها لە ڕێگەی ئینتەرنێتەوە دەگوازرێتەوە",
  "chat.thread.via_gateway":
    "ئینتەرنێت ناچالاکە · ئامێرێکی نزیک ئەمە بۆتان دەگەیەنێتە ئینتەرنێت",
  "chat.thread.group_queued":
    "هێشتا کەس لەم گرووپە لە نزیک نییە. کاتێک لە نزیک بن پێیان دەگات.",
  "chat.thread.no_group_key":
    "ئیتر ئەندامی ئەم گرووپە نین، بۆیە ناتوانرێت ئەمە بنێردرێت",
  "chat.thread.no_reach_offline":
    "ئینتەرنێت ناچالاکە و کەس لە نزیک نییە · هێشتا کەس ئەمەی وەرنەگرتووە",
  "chat.thread.mention": "ئاماژەدان بە {name}",
  "chat.thread.someone_talking": "{hold}. {name} قسە دەکات.",
  "chat.thread.attach_note":
    "ڤیدیۆ و فایل تەنها لە مەودای بلووتووسدا دەنێردرێن. وێنە و پەیامی دەنگی، کاتێک ئۆنلاین بن، دەگەنە پەیوەندییەکانی ئینتەرنێتیش.",
  "chat.thread.media_securing":
    "سەرەتا شفرەکردن لەگەڵی ئامادە دەکرێت. دوای کەمێک هەوڵ بدەنەوە.",
  "chat.thread.media_unsupported":
    "ئەپەکەی ناتوانێت وێنە یان پەیامی دەنگیی شفرەکراو وەربگرێت، بۆیە ئەمە نەنێردرا.",
  "chat.thread.media_tor":
    "کاتێک Tor چالاکە، وێنە و پەیامی دەنگی ناتوانن بە ئینتەرنێتدا بڕۆن.",
  "chat.thread.message_peer": "پەیامناردن بۆ {name}",
  "chat.thread.send": "ناردنی پەیام",
  "chat.thread.group": "گرووپ",
  "chat.bridge.nearby_only": "تەنها نزیک: ئەم پەیامە بە پردی مەشدا نەڕوات",
  "chat.bridge.nearby_label": "تەنها نزیک · لەسەر بلووتووس دەمێنێتەوە",
  "chat.bridge.bridging_label":
    "دەگاتە ناوچە نزیکەکان · دەست لێ بدەن بۆ تەنها نزیک",
  "chat.screenshot.you_took": "ئێوە وێنەی شاشەتان گرت",
  "chat.screenshot.you_took_private": "ئێوە وێنەی شاشەتان گرت · بە کەس نەوترا",
  "chat.screenshot.peer_took": "{name} وێنەی شاشەی گرت",
  "chat.screenshot.notified_dm":
    "{name} ئاگادار کرایەوە کە ئێوە وێنەی شاشەی ئەم گفتوگۆیەتان گرت.",
  "chat.screenshot.notified":
    "هەموو کەسێک لەم کەناڵەدا ئاگادار کرایەوە کە ئێوە وێنەی شاشەتان گرت.",
  "chat.screenshot.not_notified":
    "کەس ئاگادار نەکرایەوە. ئەم کەناڵە گشتییە، بۆیە ڕاگەیاندنی وێنەی شاشە ئەوە تۆمار دەکات کە ئێوە لێرە بوون.",
  "chat.thread.error": "هەڵە",
  "chat.thread.go_back": "گەڕانەوە",
  "chat.bubble.via_bridge": "لە ڕێگەی پردی مەش",
  "chat.bubble.view_profile": "بینینی پرۆفایلی {name}",
  "chat.bubble.forwarded": "نێردراوەتەوە",
  "chat.bubble.attachment": "هاوپێچ",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint":
    "دوو جار دەستی لێ بدەن و پەنجە ڕابگرن بۆ هەڵبژاردنی زیاتر",
  "chat.bubble.more_options": "هەڵبژاردنی زیاتر",
  "chat.bubble.open_link": "کردنەوەی {link}",
  "chat.bubble.link_confirm_body":
    "لە وێبگەڕەکەتاندا دەکرێتەوە، لە دەرەوەی Airhop. ماڵپەڕەکە دەتوانێت ناونیشانی IP ی ئێوە ببینێت.",
  "chat.bubble.link_confirm_open": "کردنەوە",
  "chat.bubble.status_delivered": "گەیشت",
  "chat.bubble.status_read": "خوێندرایەوە",
  "chat.bubble.failed_retry": "نەنێردرا. دەست لێ بدەن بۆ هەوڵدانەوە.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "زانیاریی پەیام",
  "chat.info.delivered_to": "گەیشتە {name}",
  "chat.info.read_by": "خوێندرایەوە لەلایەن {name}",
  "chat.info.group_reach_desc":
    "ئێستا لە بەردەستن، ئەمە دڵنیاکردنەوەی گەیشتن نییە",
  "chat.info.group_alone": "هیچ ئەندامێکی تر نییە",
  "chat.info.today_at": "ئەمڕۆ {time}",
  "chat.info.sending": "دەنێردرێت…",
  "chat.info.failed": "نەنێردرا",
  "chat.info.courier": "هاوڕێیەک بردی",
  "chat.info.courier_desc": "درایە مەشەکە بۆ گەیاندن بەپێی توانا",
  "chat.info.sent": "نێردرا",
  "chat.info.queued": "چاوەڕێی ناردن",
  "chat.info.queued_desc":
    "لەسەر ئەم مۆبایلە دەمێنێتەوە تا ڕێگەیەک بۆ گەیشتن پێی هەبێت",
  "chat.info.waiting": "چاوەڕوانە…",
  "chat.info.reclaimed": "وەرگیرایەوە",
  "chat.info.reclaimed_desc":
    "ئێوە ئەم پارەیەتان بۆ جزدانەکەتان وەرگرتەوە، بۆیە ناگەیەندرێت",
  "chat.action.info": "زانیاریی پەیام",
  "chat.action.save_photos": "پاشەکەوتکردن لە گەلەریی وێنە",
  "chat.action.save_copy": "پاشەکەوتکردنی کۆپییەک",
  "chat.action.forward": "ناردنەوە",
  "chat.action.select": "هەڵبژاردن",
  "chat.select.cancel": "پاشگەزبوونەوە لە هەڵبژاردن",
  "chat.action.reply": "وەڵامدانەوە",
  "chat.action.react": "کاردانەوە بە {emoji}",
  "chat.reply.replying_to": "وەڵامدانەوەی {name}",
  "chat.reply.cancel": "پاشگەزبوونەوە لە وەڵام",
  "chat.reply.a11y": "لە وەڵامی {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "پیشاندانی پەیامی وەڵامدراو",
  "chat.reaction.chip": "کاردانەوەی {emoji}",
  "chat.preview.reaction": "کاردانەوەی کرد بە {emoji}",
  "chat.preview.ecash": "پارەی ecash",
  "chat.remote_media.body":
    "لە bitchat هاوبەش کراوە. Airhop ناتوانێت بیکاتەوە.",
  "chat.remote_media.tap_load": "دەست لێ بدەن بۆ بارکردن",
  "chat.remote_media.loading": "بار دەکرێت…",
  "chat.remote_media.failed": "نەتوانرا بار بکرێت. دەست لێ بدەن بۆ هەوڵدانەوە.",
  "chat.remote_media.internet_off": "ئینتەرنێت ناچالاکە",
  "chat.remote_media.tor_paused": "ڕاگیراوە کاتێک Tor چالاکە",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "کامێرا",
  "chat.attach.camera_desc": "گرتنی وێنە یان ڤیدیۆ",
  "chat.attach.camera_desc_photo": "گرتنی وێنە",
  "chat.attach.video": "تۆمارکردنی ڤیدیۆ",
  "chat.attach.video_desc": "تۆمارکردنی ڤیدیۆیەکی کورت",
  "chat.attach.library": "گەلەریی وێنە",
  "chat.attach.library_desc": "هەڵبژاردن لە گەلەرییەکەتان",
  "chat.attach.document": "بەڵگەنامە",
  "chat.attach.document_desc": "ناردنی هەر فایلێک یان PDF",
  "chat.attach.voice": "پەیامی دەنگی",
  "chat.attach.voice_desc": "تۆمارکردن و ناردنی پەیامی دەنگی",
  "chat.attach.ecash": "ناردنی ecash",
  "chat.attach.ecash_desc": "ناردنی Cashu sats لە جزدانەکەتانەوە",
  "chat.attach.location": "شوێن",
  "chat.attach.location_desc": "ناردنی شوێنی ئێستاتان",
  "chat.attach.live": "پەخشی ڕاستەوخۆ",
  "chat.attach.live_desc": "پەخشکردنی کامێراکەتان بۆ کەسانی نزیک",
  "chat.attach.title": "هاوپێچکردن",
  "chat.attach.send_anyway": "ناردن بە هەر حاڵ",
  "chat.attach.bitchat_unopenable": "لەوانەیە نەتوانێت ئەمە بکاتەوە",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat بەکاردەهێنێت، کە وێنە و پەیامی دەنگی پیشان دەدات بەڵام هەر شتێکی تر وەک فایلێک پیشان دەدات کە ناتوانێت بیکاتەوە. دەگات، بەڵام لەوانەیە نەتوانێت بیبینێت.",
  "chat.attach.file": "هاوپێچکردنی فایل",
  "chat.attach.unavailable": "هاوپێچ لێرە بەردەست نییە",
  "chat.attach.not_sent": "هاوپێچ نەنێردرا",
  "chat.attach.empty_file": "ئەو فایلە بەتاڵە، بۆیە هیچ شتێک نییە بۆ ناردن.",
  "chat.attach.read_failed":
    "لە خوێندنەوەی ئەو فایلەدا هەڵەیەک ڕوویدا. فایلێکی تر تاقی بکەنەوە.",
  "chat.attach.caption": "ژێرنووسێک زیاد بکەن…",
  "chat.attach.send": "ناردنی هاوپێچ",
  "chat.attach.generic": "هاوپێچ",
  "chat.video_prep.preparing": "ئامادەکردنی ڤیدیۆ",
  "chat.video_prep.retrying": "بچووک دەکرێتەوە",
  "chat.video_prep.waiting": "چاوەڕێی ئامادەکردنی ڤیدیۆ",
  "chat.video_prep.cancel": "ڕاگرتنی ئامادەکردنی ئەم ڤیدیۆیە",
  "chat.video_prep.too_large":
    "نەتوانرا ئەم ڤیدیۆیە بەس بچووک بکرێتەوە بۆ ناردن.",
  "chat.video_prep.unreadable":
    "نەتوانرا ئەم ڤیدیۆیە بکرێتەوە. ڤیدیۆیەکی تر تاقی بکەنەوە.",
  "chat.video_prep.failed":
    "لە ئامادەکردنی ئەو ڤیدیۆیەدا هەڵەیەک ڕوویدا. هەوڵ بدەنەوە.",
  "chat.video_prep.interrupted":
    "پێش ئەوەی ڤیدیۆکە ئامادە بێت لە Airhop دەرچوون. دووبارە هەوڵی ناردنی بدەنەوە.",
  "chat.trim.play": "لێدانی پێشبینین",
  "chat.trim.pause": "وەستاندنی پێشبینین",
  "chat.trim.start": "سەرەتای کلیپەکە",
  "chat.trim.end": "کۆتایی کلیپەکە",
  "chat.media.view_full": "بینینی وێنە بە پڕاوپڕی شاشە",
  "chat.media.gone_photo": "وێنەکە لەسەر ئەم ئامێرە نییە",
  "chat.media.gone_video": "ڤیدیۆکە لەسەر ئەم ئامێرە نییە",
  "chat.media.gone_voice": "پەیامە دەنگییەکە لەسەر ئەم ئامێرە نییە",
  "chat.media.gone_file": "فایلەکە لەسەر ئەم ئامێرە نییە",
  "chat.media.gone_note":
    "لەم مۆبایلە پاک کراوەتەوە، یان لە مۆبایلە کۆنەکەتانەوە نەگوازراوەتەوە",
  "chat.media.ask_resend": "داواکردنەوە",
  "chat.media.resend_draft": "دەتوانن {kind} دووبارە بنێرنەوە؟",
  "chat.media.kind_photo": "وێنەکە",
  "chat.media.kind_video": "ڤیدیۆکە",
  "chat.media.kind_voice": "پەیامە دەنگییەکە",
  "chat.media.kind_file": "فایلەکە",
  "chat.media.pause_voice": "وەستاندنی پەیامی دەنگی",
  "chat.media.play_voice": "لێدانی پەیامی دەنگی",
  "chat.media.pause_video": "وەستاندنی ڤیدیۆ",
  "chat.media.play_video": "لێدانی ڤیدیۆ",
  "chat.media.voice_back": "5 چرکە بۆ دواوە",
  "chat.media.voice_forward": "5 چرکە بۆ پێشەوە",
  "chat.media.image": "وێنە",
  "chat.media.tap_load_photo": "دەست لێ بدەن بۆ بارکردنی وێنە",
  "chat.media.tap_load_voice": "دەست لێ بدەن بۆ بارکردنی پەیامی دەنگی",
  "chat.media.open_document": "کردنەوەی {name}",
  "chat.media.document": "بەڵگەنامە",
  "chat.media.tap_load_video": "دەست لێ بدەن بۆ بارکردنی ڤیدیۆ",
  "chat.media.video": "ڤیدیۆ",
  "chat.media.photo": "وێنە",
  "chat.media.close_photo": "داخستنی وێنە",
  "chat.media.save_photo": "پاشەکەوتکردنی وێنە لە گەلەریی وێنە",
  "chat.media.share_photo": "هاوبەشکردنی وێنە",
  "chat.media.saved_videos": "لە ڤیدیۆکانتان پاشەکەوت کرا",
  "chat.media.saved_photos": "لە گەلەریی وێنە پاشەکەوت کرا",
  "chat.media.not_saved": "پاشەکەوت نەکرا",
  "chat.media.cant_open": "ناتوانرێت فایلەکە بکرێتەوە",
  "chat.media.no_app":
    "ئەم ئامێرە هیچ ئەپێکی نییە بۆ کردنەوە یان هاوبەشکردنی ئەم فایلە.",
  "chat.media.open_failed":
    "نەتوانرا فایلەکە بکرێتەوە. لەوانەیە لە کاش پاک کرابێتەوە.",
  "media.blocked.nostr_only":
    "ئەم کەسە تەنها لە ڕێگەی سێرڤەرێکی Nostr دەناسن. تەنها نووسین بەردەستە. وێنە، فایل و پەیامی دەنگی پێویستیان بە بلووتووس هەیە.",
  "media.blocked.private_channel":
    "هاوپێچی پەخشکراو واژۆ کراوە بەڵام شفرە نەکراوە، بۆیە ناردنی بۆ کەناڵێکی تایبەت بە ئاشکرا دەیخاتە ڕوو، لە کاتێکدا نووسینەکانی ئێرە شفرەکراو دەمێننەوە.",
  "media.blocked.private_group":
    "هاوپێچی پەخشکراو واژۆ کراوە بەڵام شفرە نەکراوە، بۆیە ناردنی بۆ گرووپێکی تایبەت بە ئاشکرا دەیخاتە ڕوو، لە کاتێکدا نووسینەکانی ئێرە شفرەکراو دەمێننەوە.",
  "media.blocked.group_voice":
    "دەنگی ڕاستەوخۆ دەگاتە ئەو ئەندامانەی گرووپ کە لە مەودای بلووتووسدان. ئێستا کەس لەم گرووپە لە مەودادا نییە. پەیامی دەنگی بۆ گرووپ پێویستی بە ئینتەرنێت هەیە.",
  "media.blocked.group_voice_tor":
    "دەنگی ڕاستەوخۆ دەگاتە ئەو ئەندامانەی گرووپ کە لە مەودای بلووتووسدان. ئێستا کەس لەم گرووپە لە مەودادا نییە. کاتێک Tor چالاکە، پەیامی دەنگی ناتوانێت بە ئینتەرنێتدا بڕوات.",
  "media.blocked.group_voice_off":
    "قسەکردن لە گرووپدا دەنگی ڕاستەوخۆ بەکاردەهێنێت، کە ناچالاکە. لە ڕێکخستنەکان چالاکی بکەن بۆ گەیشتن بەو ئەندامانەی لە مەودای بلووتووسدان.",
  "media.blocked.location_channel":
    "کەناڵی شوێن لە ڕێگەی ئینتەرنێتەوە دەگاتە خەڵک، و وێنە، فایل و پەیامی دەنگی بە بلووتووس دەڕۆن، بۆیە هەرگیز ناگەن.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "شوێن هاوبەش کرا",
  "chat.location.received_summary": "شوێنی خۆی هاوبەش کرد",
  "chat.location.title": "شوێن",
  "chat.location.away": "{distance} بەرەو {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "کردنەوە لە نەخشە",
  "chat.location.no_forward": "شوێن نانێردرێتەوە",
  "chat.location.no_forward_body":
    "شوێن تەنها بۆ یەک کەس دەنێردرێت. ئەگەر دەتانەوێت کەسێکی تر هەیبێت، لە جیاتی ئەوە شوێنی خۆتان هاوبەش بکەن.",
  "chat.location.no_fix": "ڕێگە بە شوێن بدەن بۆ ئەوەی ببینن ئەمە چەند دوورە",
  "chat.location.send_title": "ناردنی شوێنەکەتان",
  "chat.location.send_body":
    "{name} تەنها یەک خاڵ دەبینێت: شوێنی ئێستاتان. بەردەوام نوێ ناکرێتەوە.",
  "chat.location.send": "ناردنی شوێن",
  "chat.location.finding": "دۆزینەوەی شوێنەکەتان…",
  "chat.location.no_location": "نەتوانرا شوێنەکەتان وەربگیرێت",
  "chat.location.no_location_body":
    "ڕێگە بە دەستگەیشتن بە شوێن بدەن و دڵنیا ببنەوە کە خزمەتگوزاریی شوێن چالاکە، پاشان هەوڵ بدەنەوە.",
  "chat.location.not_delivered": "نەتوانرا شوێنەکەتان بنێردرێت",
  "chat.location.not_delivered_body":
    "شوێن تەنها کاتێک بەکەڵکە کە نوێ بێت، بۆیە بۆ دواتر هەڵناگیرێت. کاتێک {name} لە بەردەستدا بوو هەوڵ بدەنەوە.",
  "chat.location.direction.n": "باکوور",
  "chat.location.direction.ne": "باکووری ڕۆژهەڵات",
  "chat.location.direction.e": "ڕۆژهەڵات",
  "chat.location.direction.se": "باشووری ڕۆژهەڵات",
  "chat.location.direction.s": "باشوور",
  "chat.location.direction.sw": "باشووری ڕۆژئاوا",
  "chat.location.direction.w": "ڕۆژئاوا",
  "chat.location.direction.nw": "باکووری ڕۆژئاوا",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "زەنگ نێردرا",
  "chat.ring.received_summary": "زەنگی بۆ لێدان",
  "chat.ring.alert.title": "{sender} زەنگ لێدەدات",
  "chat.ring.alert.body": "سەیری پەیامەکانتان بکەن",
  "chat.ring.alert.open": "کردنەوە",
  "chat.ring.alert.snooze": "دواخستن بۆ 1 کاتژمێر",
  "chat.ring.sent_snoozed": "زەنگ نێردرا · دواخراوە",
  "chat.ring.sent_too_soon": "زەنگ نێردرا · زۆر زوو بوو",
  "chat.ring.sent_not_allowed": "زەنگ نێردرا · ڕێگەپێنەدراو",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "پەیامی دەنگی لێرە بەردەست نییە",
  "chat.voice.hold_live": "پەنجە ڕاگرتن بۆ قسەکردنی ڕاستەوخۆ",
  "chat.voice.hold_record": "پەنجە ڕاگرتن بۆ تۆمارکردنی پەیامی دەنگی",
  "chat.voice.cancel_recording": "پاشگەزبوونەوە لە تۆمارکردن",
  "chat.voice.slide_cancel": "ڕاکێشان بۆ پاشگەزبوونەوە",
  "chat.voice.release_cancel": "پەنجە هەڵگرتن بۆ پاشگەزبوونەوە",
  "chat.voice.a11y_toggle":
    "دوو جار دەستی لێ بدەن بۆ دەستپێکردن یان ڕاگرتنی قسەکردن.",
  "chat.voice.limit_reached":
    "سنووری دوو خولەک تەواو بوو، پەنجە هەڵبگرن بۆ ناردن",
  "chat.voice.limit_sent": "سنووری دوو خولەک تەواو بوو، پەیامەکە نێردرا",
  "chat.voice.stop_send": "ڕاگرتنی تۆمارکردن و ناردن",
  "chat.voice.not_recorded": "پەیامی دەنگی تۆمار نەکرا",
  "chat.video_note.hold": "پەنجە ڕاگرتن بۆ تۆمارکردنی پەیامی ڤیدیۆیی",
  "chat.video_note.a11y_toggle":
    "دوو جار دەستی لێ بدەن بۆ دەستپێکردن یان ڕاگرتنی تۆمارکردن.",
  "chat.video_note.not_recorded": "پەیامی ڤیدیۆیی تۆمار نەکرا",
  "chat.video_note.limit_sent": "کات تەواو بوو، پەیامی ڤیدیۆیی نێردرا",
  "chat.video_note.a11y": "پەیامی ڤیدیۆیی، دوو جار دەستی لێ بدەن بۆ دەنگ",
  "chat.video_note.sound_on": "چالاککردنی دەنگ",
  "chat.video_note.sound_off": "ناچالاککردنی دەنگ",
  "chat.live_video.preview": "ڤیدیۆی ڕاستەوخۆ",
  "chat.live_video.badge": "ڕاستەوخۆ",
  "chat.live_video.reconnecting": "دووبارە پەیوەستبوونەوە…",
  "chat.live_video.a11y":
    "{name} ڕاستەوخۆ پەخش دەکات. دوو جار دەستی لێ بدەن بۆ سەیرکردن.",
  "chat.live_video.live_from": "{name} ڕاستەوخۆ پەخش دەکات",
  "chat.live_video.sound": "دەنگ",
  "chat.live_video.ended": "پەخش کۆتایی هات",
  "chat.live_video.title": "ڤیدیۆی ڕاستەوخۆ",
  "chat.live_video.go_live": "پەخشی ڕاستەوخۆ",
  "chat.live_video.end": "کۆتاییهێنان",
  "chat.live_video.ending": "کۆتایی دێت…",
  "chat.live_video.end_title": "پەخشەکە کۆتایی پێ بهێنرێت؟",
  "chat.live_video.end_body":
    "کۆتاییهێنان تۆمارەکە لەم چاتەدا دەهێڵێتەوە. فڕێدان بە هەموو بینەران دەڵێت فڕێی بدەن.",
  "chat.live_video.discard": "فڕێدان",
  "chat.live_video.keep": "بەردەوامبوون لە پەخش",
  "chat.live_video.audience_room":
    "هەموو کەسێک لە مەودای بلووتووسدا دەتوانێت سەیر بکات.",
  "chat.live_video.audience_dm": "تەنها {name} دەتوانێت سەیر بکات.",
  "chat.live_video.nobody": "ئێستا کەس لە مەودادا نییە بۆ سەیرکردن.",
  "chat.live_video.signal_good": "خێرایی گونجاوە",
  "chat.live_video.signal_weak": "دوادەکەوێت",
  "chat.live_video.signal_poor": "زۆر خاوە بۆ ڤیدیۆ، تەنها دەنگ دەنێردرێت",
  "chat.live_video.mic": "مایکرۆفۆن",
  "chat.live_video.no_sound": "بێ دەنگ",
  "chat.live_video.flip": "گۆڕینی کامێرا",
  "chat.live_video.camera_lost": "کامێراکە وەستا، بۆیە پەخشەکە کۆتایی هات",
  "chat.live_video.failed": "پەخش دەستی پێ نەکرد",
  "chat.live_video.kept_here":
    "زۆر درێژە بۆ ئەوەی وەک فایل بنێردرێت. هەر کەسێک سەیری کردبێت کۆپیی خۆی دەهێڵێتەوە.",
  "chat.voice.lift_lock": "ڕاکێشان بۆ سەرەوە بۆ تۆمارکردن بەبێ ڕاگرتنی پەنجە",
  "chat.voice.live_speaking": "{name} قسە دەکات",
  "chat.voice.live_ended": "کۆتایی هات",
  "chat.voice.live_stopped": "دەنگی ڕاستەوخۆ کۆتایی هات",
  "voice.unavailable": "دەنگی ڕاستەوخۆ بەردەست نییە",
  "voice.recording_stopped": "تۆمارکردن ڕاگیرا",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "مۆڵەتی کامێرا",
  "chat.perm.camera_purpose": "گرتنی وێنە بۆ ناردن",
  "chat.perm.photo_label": "مۆڵەتی وێنەکان",
  "chat.perm.photo_purpose": "هەڵبژاردنی وێنە یان ڤیدیۆ بۆ ناردن",
  "chat.perm.photo_save_purpose": "پاشەکەوتکردنی ئەمە لە گەلەریی وێنە",
  "chat.perm.mic_label": "مۆڵەتی مایکرۆفۆن",
  "chat.perm.mic_live_purpose": "قسەکردن لەگەڵ کەسانی نزیک",
  "chat.perm.mic_note_purpose": "تۆمارکردنی پەیامی دەنگی",
  "chat.perm.video_note_purpose": "تۆمارکردنی پەیامی ڤیدیۆیی",
  "chat.perm.live_video_purpose": "پەخشی ڕاستەوخۆ",
  "chat.perm.recording_stopped": "تۆمارکردن ڕاگیرا",
  "chat.perm.record_failed":
    "نەتوانرا تۆمارکردن دەست پێ بکرێت. مۆڵەتەکانی مایکرۆفۆن بپشکنن.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "وەرگیرا",
  "chat.ecash.reclaimed": "وەرگیرایەوە",
  "chat.ecash.locked": "بۆ کەسێکی تر قفڵ کراوە",
  "chat.ecash.claiming": "وەردەگیرێت…",
  "chat.ecash.claim": "وەرگرتن",
  "chat.ecash.claim_amount": "وەرگرتنی {amount} {unit}",
  "chat.ecash.already_claimed": "پێشتر وەرگیراوە",
  "chat.ecash.already_claimed_body":
    "هەموو شتێکی ناو ئەم تۆکنە پێشتر لە جزدانەکەتاندایە، بۆیە هیچ شتێک زیاد نەکرا.",

  // ---- Chats: channel info ----
  "chat.info.about": "دەربارە",
  "chat.info.group_desc":
    "گرووپێکی تایبەت. تەنها ئەندامەکانی دەتوانن بیخوێننەوە، لە ڕێگەی بلووتووس یان ئینتەرنێتەوە.",
  "chat.info.teleported_desc":
    "کەناڵێکی گشتیی شوێن بۆ ئەم خانەیەی geohash. هەر کەسێک لەم خانەیەدا بێت، لەسەر Airhop یان bitchat، لە ڕێگەی ئینتەرنێتەوە هاوبەشی دەکات. ئێوە لە دوورەوەن، بە جەستە لێرە نین.",
  "chat.info.custom_desc":
    "کەناڵێکی خۆکرد. هەر کەسێک ناوەکەی بزانێت دەتوانێت لە ڕێگەی Airhop یان bitchat لە هەر ئامێرێکەوە بەشدار بێت.",
  "chat.info.private_e2ee": "تایبەت · شفرەکراوی سەرتاسەری",
  "chat.info.public_plain": "گشتی · شفرەنەکراو",
  "chat.info.teleport_privacy":
    "شوێنێک کە لە دوورەوە چوونەتە ناوی. لە ڕێگەی ئینتەرنێتەوە دەگاتە هەموو کەسێک لەم خانەیەدا، و ناگاتە هیچ کەسێک لە مەودای بلووتووسدا.",
  "chat.info.location_off_privacy":
    "شوێن ناچالاکە، بۆیە ئەم کەناڵە تەنها لە ڕێگەی بلووتووسەوە دەگاتە ئامێرە نزیکەکان. شوێن چالاک بکەن بۆ گەیشتن بە خانەی ناوچەکەی لە ڕێگەی ئینتەرنێتەوە.",
  "chat.info.invite_privacy":
    "تەنها ئەو کەسانەی بە بەستەرەکە بانگهێشتیان دەکەن دەتوانن بیخوێننەوە. لە هەموو کەسانی تر شاراوە دەمێنێتەوە، تەنانەت کەسانی نزیکیش.",
  "chat.info.public_privacy":
    "هەر کەسێک بەشدار بێت دەتوانێت هەموو پەیامێک بخوێنێتەوە. بۆ گفتوگۆی تایبەت چاتی تایبەت بەکاربهێنن؛ چاتە تایبەتەکان شفرەکراوی سەرتاسەرین.",
  "chat.info.remove_member": "لابردنی ئەندام",
  "chat.info.remove_member_body":
    "{name} لە گرووپەکە لادەبەن؟ کلیلی گرووپەکە دەگۆڕدرێت بۆ ئەوەی ئیتر نەتوانێت پەیامە نوێیەکان بخوێنێتەوە.",
  "chat.info.message_member": "پەیامناردن بۆ {name}",
  "chat.info.remove_member_a11y": "لابردنی {name}",
  "chat.info.no_addable":
    "هیچ هاوتایەکی بەردەست نییە بۆ زیادکردن. ئەندامان دەبێت لە نزیک بن.",
  "chat.info.teleported_tag": "{level}  ·  لە دوورەوە",
  "chat.info.active": "چالاک",
  "chat.info.members": "ئەندامان",
  "chat.info.bookmark": "پاشەکەوتکردنی ئەم شوێنە",
  "chat.info.remove_bookmark": "لابردن لە شوێنە پاشەکەوتکراوەکان",
  "chat.info.default_notice":
    "ناتوانرێت کەناڵە بنەڕەتییەکان جێبهێڵدرێن. بەشێکن لە پرۆتۆکۆڵی مەشی Airhop.",
  "chat.info.custom_channel": "کەناڵی خۆکرد",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "کۆپیکردنی geohash",
  "chat.info.relays": "سێرڤەرەکان",
  "chat.info.show_relays":
    "پیشاندانی ئەو سێرڤەرانەی Nostr کە ئەم کەناڵە دەگوازنەوە",
  "chat.info.relay_custom": "زیادکراو",
  "chat.info.relays_none": "هیچ. ئەم خانەیە ئێستا تەنها بلووتووسە.",
  "chat.info.search_members": "گەڕان لە ئەندامان",
  "chat.info.search_members_placeholder": "گەڕان لە ئەندامان…",
  "chat.info.teleported": "لە دوورەوە",
  "chat.info.creator": "دروستکەر",
  "chat.info.no_matches": "هیچ ئەنجامێک نییە",
  "chat.info.no_one_here": "هێشتا کەس لێرە نییە",
  "chat.info.add_members": "زیادکردنی ئەندام",
  "chat.info.add_selected": "زیادکردنی ئەندامە هەڵبژێردراوەکان",
  "chat.info.add": "زیادکردن",
  "chat.info.leave_group": "جێهێشتنی گرووپ",
  "chat.info.leave_channel": "جێهێشتنی کەناڵ",
  "chat.info.leave": "جێهێشتن",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "لە {date} بەدواوە چات دەکەن",
  "chat.contact.verified_since": "لە {date} بەدواوە پشتڕاستکراوەتەوە",
  "chat.contact.anonymous": "نەناسراو",
  "chat.contact.anonymous_desc":
    "ناوێکی خوازراوی geohash، بەبێ ناسنامەیەکی هەمیشەیی بۆ پشتڕاستکردنەوە",
  "chat.contact.verified": "پشتڕاستکراوە",
  "chat.contact.verified_desc": "کۆدی QR ی ئەوان سکان کرا",
  "chat.contact.verified_desc_compared": "کۆدەکان لەگەڵی بەراورد کران",
  "chat.contact.not_verified": "پشتڕاستنەکراوە",
  "chat.contact.not_verified_desc":
    "کۆدەکەی سکان بکەن، یان لە کاتی قسەکردن بە تەلەفۆن کۆدێک بەراورد بکەن، بۆ دڵنیابوونەوە کە بەڕاستی خۆیەتی",
  "chat.contact.e2ee": "شفرەکراوی سەرتاسەری",
  "chat.contact.e2ee_nostr":
    "بە شێوازی NIP-17 پێچراوە، بۆیە سێرڤەرەکانی Nostr ناتوانن بیخوێننەوە",
  "chat.contact.e2ee_mesh":
    "Noise XX، لەگەڵ Double Ratchet لە نێوان ئامێرەکانی Airhop",
  "chat.contact.copy_nostr": "کۆپیکردنی کلیلی گشتیی Nostr",
  "chat.contact.nostr_key": "کلیلی گشتیی Nostr",
  "chat.contact.cell_key_note":
    "ئەم کلیلە سەر بەو ناوچەیەیە کە تێیدا یەکتان ناسی. ئەگەر هەر یەکێکتان شوێن بگۆڕێت دەگۆڕێت، و گفتوگۆکەش لەگەڵیدا دەوەستێت. پەیوەندی ئاڵوگۆڕ بکەن بۆ ئەوەی لە هەر شوێنێک قسەکردن بەردەوام بێت.",
  "chat.contact.peer_name": "ناوی هاوتا",
  "chat.contact.peer_id": "ناسێنەری هاوتا",
  "chat.contact.rename": "ناوگۆڕین",
  "chat.contact.rename_needs_contact":
    "دەتوانن ناوی ئەو کەسانە بگۆڕن کە کلیلەکانیانتان هەیە. سەرەتا پەیوەندی ئاڵوگۆڕ بکەن، پاشان ئەمە دەبێتە ناوێک کە تەنها ئێوە دەیبینن.",
  "chat.contact.rename_needs_keys":
    "هێشتا هیچ کلیلێک بۆ ئەم پەیوەندییە نییە. پەیامی بۆ بنێرن، یان کۆدەکەی سکان بکەن، ئینجا دەتوانن ناوێکی لێ بنێن کە تەنها ئێوە دەیبینن.",
  "chat.contact.renamed_by_you": "ئەو ناوەی ئێوە بۆیتان داناوە",
  "chat.contact.copy_peer_id": "کۆپیکردنی ناسێنەری هاوتا",
  "chat.contact.verify": "پشتڕاستکردنەوەی پەیوەندی",
  "chat.contact.allow_ring": "ڕێگەدان بە زەنگ",
  "chat.contact.allow_ring_desc":
    "ڕێگەی پێ بدەن زەنگ لە مۆبایلەکەتان بدات بۆ ڕاکێشانی سەرنجتان، تەنانەت ئەگەر ئەم گفتوگۆیە بێدەنگ کرابێت. دۆخی بێدەنگ و «بێزارم مەکە» هێشتا کاریگەریان هەیە.",
  "chat.contact.allow_ring_needs_keys":
    "هێشتا هیچ کلیلێک بۆ ئەم پەیوەندییە نییە. پەیامی بۆ بنێرن، یان کۆدەکەی سکان بکەن، بۆ ئەوەی بتوانێت زەنگتان بۆ لێبدات.",
  "chat.contact.allow_ring_master_off":
    "کەس ناتوانێت زەنگ لە مۆبایلەکەتان بدات تا {setting} لە ڕێکخستنەکان چالاک نەکەن.",
  "chat.contact.ring_action": "زەنگ لێدان",
  "chat.contact.ringing": "زەنگ لێدەدرێت…",
  "chat.contact.ring_hint_nearby": "زەنگ تەنها کاتێک کار دەکات کە لە نزیک بێت",
  "chat.contact.ring_hint_not_allowed": "ڕێگەی پێ نەداون زەنگی بۆ لێبدەن",
  "chat.contact.ring_hint_snoozed": "بۆ ئێستا زەنگەکانی دواخستووە",
  "chat.contact.ring_hint_too_soon": "کەمێک لەمەوبەر زەنگی بۆ لێدرا",
  "chat.contact.ring_hint_again_in": "زەنگ لێدانەوە دوای {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ڕاگەیاندنەکان",
  "chat.notices.post_area": "بڵاوکردنەوەی ڕاگەیاندن بۆ ئەم ناوچەیە",
  "chat.notices.post_mesh": "بڵاوکردنەوەی ڕاگەیاندن لەسەر مەش",
  "chat.notices.mark_urgent": "دیاریکردن وەک بەپەلە",
  "chat.notices.post": "بڵاوکردنەوەی ڕاگەیاندن",
  "chat.notices.post_short": "بڵاوکردنەوە",
  "chat.notices.delete": "سڕینەوەی ڕاگەیاندن",
  "chat.notices.delete_title": "ئەم ڕاگەیاندنە بسڕدرێتەوە؟",
  "chat.notices.delete_body":
    "داوا لە هەموو ئەو کەسانە دەکرێت کە هەیانە لای ببەن. ناتوانن ئەم کارە بگەڕێننەوە.",
  "chat.notices.permanent": "هەمیشەیی",
  "chat.notices.fades_soon": "بەم زووانە دەسڕێتەوە",
  "chat.notices.1_hour": "1 کاتژمێر",
  "chat.notices.6_hours": "6 کاتژمێر",
  "chat.notices.24_hours": "24 کاتژمێر",
  "chat.notices.7_days": "7 ڕۆژ",
  "chat.notices.fading": "لە سڕینەوەدایە",
  "chat.notices.scope_geo": "شوێن",
  "chat.notices.scope_mesh": "مەش",
  "chat.notices.urgent_short": "بەپەلە",
  "chat.notices.permanent_warning":
    "هەرگیز ناسڕێتەوە. گشتییە و بەم ناوچەیەوە بەستراوە، و ناتوانن بیگەڕێننەوە.",
  "chat.notices.none":
    "هێشتا هیچ ڕاگەیاندنێک نییە. یەکێک بڵاو بکەنەوە بۆ ئەوەی لێرە بۆ کەسانی تر بمێنێتەوە.",

  // ---- Chats: search results ----
  "chat.search.photos": "وێنەکان",
  "chat.search.videos": "ڤیدیۆکان",
  "chat.search.audio": "دەنگ",
  "chat.search.documents": "بەڵگەنامەکان",
  "chat.search.links": "بەستەرەکان",
  "chat.search.ecash": "ecash",
  "chat.search.filter_by": "فلتەرکردن بەپێی {filter}",
  "chat.search.no_photos": "هێشتا هیچ وێنەیەک نییە",
  "chat.search.no_videos": "هێشتا هیچ ڤیدیۆیەک نییە",
  "chat.search.no_audio": "هێشتا هیچ دەنگێک نییە",
  "chat.search.no_documents": "هێشتا هیچ بەڵگەنامەیەک نییە",
  "chat.search.no_links": "هێشتا هیچ بەستەرێک نییە",
  "chat.search.no_ecash": "هێشتا هیچ ecash نییە",
  "chat.search.no_photos_matching": "هیچ وێنەیەک بۆ «{query}» نەدۆزرایەوە",
  "chat.search.no_videos_matching": "هیچ ڤیدیۆیەک بۆ «{query}» نەدۆزرایەوە",
  "chat.search.no_audio_matching": "هیچ دەنگێک بۆ «{query}» نەدۆزرایەوە",
  "chat.search.no_documents_matching":
    "هیچ بەڵگەنامەیەک بۆ «{query}» نەدۆزرایەوە",
  "chat.search.no_links_matching": "هیچ بەستەرێک بۆ «{query}» نەدۆزرایەوە",
  "chat.search.no_ecash_matching": "هیچ ecash بۆ «{query}» نەدۆزرایەوە",
  "chat.search.result_a11y": "{chat}، {kind} لەلایەن {sender}",
  "chat.search.result_mine_a11y": "{chat}، {kind} کە ئێوە ناردووتانە",
  "chat.search.section_chats": "چاتەکان",
  "chat.search.section_messages": "پەیامەکان",
  "chat.search.section_notices": "ڕاگەیاندنەکان",
  "chat.search.hint":
    "لە پەیام و چاتەکان بگەڕێن، یان لە سەرەوە فلتەرێک هەڵبژێرن.",
  "chat.search.no_results": "هیچ ئەنجامێک بۆ «{query}» نییە",
  "chat.search.open_chat": "کردنەوەی {name}",
  "chat.search.message_a11y": "{chat}، پەیام لەلایەن {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}، پەیامەکەتان: {snippet}",
  "chat.search.notice_a11y": "ڕاگەیاندن لە {chat} لەلایەن {author}: {snippet}",
  "chat.search.urgent": "بەپەلە ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "دیاریکردنی هەموو وەک خوێندراوە",
  "chat.notif.clear_list": "پاککردنەوەی لیست",
  "chat.notif.title": "ئاگادارکردنەوەکان",
  "chat.notif.clear_short": "پاککردنەوە",
  "chat.notif.close": "داخستنی ئاگادارکردنەوەکان",
  "chat.notif.none": "هێشتا هیچ ئاگادارکردنەوەیەک نییە",
  "chat.notif.none_desc":
    "پەیام، ئاماژە و ڕاگەیاندنەکانی کەناڵ و چاتەکانتان لێرە دەردەکەون.",
  "chat.notif.new": "نوێ",
  "chat.notif.notice_in": "ڕاگەیاندن لە {channel}",
  "chat.notif.in_room": "لە {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "ناردنەوە بۆ…",
  "chat.forward.to": "ناردنەوە بۆ {name}",
  "chat.forward.cant_send_here": "ناتوانرێت لێرە بنێردرێتەوە",
  "chat.forward.cant_send_to": "ناتوانرێت بۆ {name} بنێردرێتەوە",
  "chat.forward.too_long_for_dm":
    "زۆر درێژە بۆ چاتی تایبەت. لە جیاتی ئەوە بۆ کەناڵێک یان گرووپێک بینێرنەوە.",
  "chat.forward.too_long_for_public":
    "زۆر درێژە بۆ ژوورێکی گشتی، کە تێیدا وەک سپام دەشاردرێتەوە. لە جیاتی ئەوە بۆ گرووپێک بینێرنەوە.",
  "chat.forward.channels": "کەناڵەکان",
  "chat.forward.groups": "گرووپەکان",
  "chat.forward.locations": "شوێنەکان",
  "chat.forward.dms": "چاتە تایبەتەکان",
  "chat.forward.none": "هێشتا هیچ چاتێکی تر نییە",
  "chat.forward.app_row": "نانێردرێتەوە",
  "chat.forward.app_row_body":
    "ئەم دێڕە لەلایەن Airhop نووسراوە، نەک کەسێک، بۆیە هیچ شتێک نییە بۆ ناردنەوە.",
  "chat.forward.has_ecash":
    "ئەمە پارەی ecash لەخۆ دەگرێت، و هەر کەسێک یەکەم جار وەری بگرێت پارەکە دەبات، بۆیە نانێردرێتەوە.",
  "chat.forward.public_title": "بۆ {name} بنێردرێتەوە؟",
  "chat.forward.public_mesh_body":
    "لەوێ هەر کەسێک لە نزیک بێت دەتوانێت بیخوێنێتەوە، و ناتوانرێت بگەڕێندرێتەوە.",
  "chat.forward.public_geo_body":
    "لەوێ هەر کەسێک لەم ناوچەیەدا بێت دەتوانێت بیخوێنێتەوە، لەوانەش لەسەر سێرڤەرە گشتییەکانی Nostr لە ئینتەرنێتدا، و ناتوانرێت بگەڕێندرێتەوە.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "دەستپێکردنی مەش…",
  "mesh.banner.no_bluetooth": "ئەم ئامێرە بلووتووسی نییە · تەنها ئینتەرنێت",
  "mesh.banner.bluetooth_off": "بلووتووس ناچالاکە · مەش بەردەست نییە",
  "mesh.banner.bluetooth_off_wifi":
    "بلووتووس ناچالاکە · مەش لە ڕێگەی وایفایەوە کار دەکات",
  "mesh.banner.permission_needed": "مۆڵەتی بلووتووس پێویستە",
  "mesh.banner.blocked":
    "بلووتووس ڕێگەی پێ نەدراوە · لە ڕێکخستنەکان ڕێگەی پێ بدەن",
  "mesh.banner.advertising_unsupported":
    "ئەم مۆبایلە دەتوانێت کەسانی تر ببینێت بەڵام ناتوانرێت بدۆزرێتەوە",
  "mesh.banner.paused": "مەش ڕاگیراوە · ئێوە نائامادەن",
  "mesh.banner.location_off":
    "شوێن ناچالاکە · کەناڵەکانی شوێن تەنها دەگەنە نزیک",
  "mesh.banner.battery_saver": "پاشەکەوتکەری پاتری · کەمتر سکان دەکات",
  "mesh.banner.wipe_incomplete":
    "سڕینەوە تەواو نەبوو · لەوانەیە هەندێک داتا مابێتەوە، کردنەوەی دووبارە هەوڵ دەداتەوە",
  "mesh.banner.identity_elsewhere":
    "ناسنامەکەتان لەسەر مۆبایلێکی تریشە · ئەوەیان بسڕنەوە کە بەکاری ناهێنن",
  "mesh.banner.wifi_off": "وایفای ناچالاکە · فایلە گەورەکان خاوتر دەنێردرێن",
  "mesh.banner.clock_skew":
    "کاتژمێری ئەم مۆبایلە هەڵەیە · بەروار و کات بکەنە خۆکار",
  "mesh.banner.internet_off": "ئینتەرنێت ناچالاکە · تەنها بلووتووس",
  "mesh.banner.relaying": "کەس لە نزیک نییە · پەیامەکان لە ڕێگەی Nostr دەڕۆن",
  "mesh.banner.tor": "Tor چالاکە · هاتوچۆی ئینتەرنێت لە ڕێگەی Tor دەڕوات",
  "mesh.banner.tor_starting": "دەستپێکردنی Tor · پەیوەستبوون",
  "mesh.banner.tor_blocked": "Tor نەیتوانی پەیوەست بێت · مەش هێشتا کار دەکات",
  "mesh.banner.gateway":
    "دەروازەی ئینتەرنێت چالاکە · پەیامی کەسانی نزیک تێدەپەڕێنێت",
  "mesh.banner.bridge": "پردی مەش چالاکە · چاتی گشتی بەستراوە",
  "mesh.banner.background_limits": "لەوانەیە {brand} مەش لە پاشبنەمادا ڕابگرێت",
  "mesh.banner.action.turn_on": "چالاککردن",
  "mesh.banner.action.allow": "ڕێگەدان",
  "mesh.banner.action.resume": "دەستپێکردنەوە",
  "mesh.banner.action.fix": "چاککردن",
  "mesh.banner.hint.resume": "مەش دووبارە دەست پێ دەکاتەوە",
  "mesh.banner.hint.enable_bluetooth":
    "داوا لە ئەندرۆید دەکات بلووتووس چالاک بکات",
  "mesh.banner.hint.app_settings":
    "مۆڵەتەکانی Airhop لە ڕێکخستنەکانی سیستەم دەکاتەوە",
  "mesh.banner.hint.battery_settings":
    "ڕێکخستنەکانی چالاکیی پاشبنەمای ئەم مۆبایلە دەکاتەوە",
  "mesh.banner.hint.tor_settings": "ڕێکخستنەکانی Tor لە Airhop دەکاتەوە",
  "mesh.banner.hint.enable_location":
    "داوای مۆڵەتی شوێن دەکات، یان ڕوون دەکاتەوە چۆن لە ڕێکخستنەکان ڕێگەی پێ بدەن",
  "mesh.banner.dismiss": "لابردن: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ئەم تێبینییە بۆ هەمیشە دەشارێتەوە",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "گەڕان بەدوای کەسانی نزیکدا…",
  "mesh.radar.starting": "دەستپێکردنی مەش…",
  "mesh.radar.no_bluetooth": "ئەم ئامێرە بلووتووسی نییە",
  "mesh.radar.bluetooth_off": "بلووتووس ناچالاکە · سکان ناکات",
  "mesh.radar.permission_needed": "مۆڵەتی بلووتووس پێویستە",
  "mesh.radar.blocked": "بلووتووس ڕێگەی پێ نەدراوە",
  "mesh.radar.hint_rings":
    "بازنەکان بەهێزیی سیگناڵی BLE پیشان دەدەن، نەک دووری",
  "mesh.radar.hint_checking": "پشکنینی بلووتووس و مۆڵەتەکان",
  "mesh.radar.hint_internet": "پەیامەکان هێشتا بە ئینتەرنێتدا دەڕۆن",
  "mesh.radar.hint_turn_on": "بلووتووس چالاک بکەن بۆ دۆزینەوەی کەسانی نزیک",
  "mesh.radar.hint_allow": "ڕێگە بە بلووتووس بدەن بۆ دۆزینەوەی کەسانی نزیک",
  "mesh.radar.hint_allow_settings":
    "لە ڕێکخستنەکان ڕێگە بە بلووتووس بدەن بۆ دۆزینەوەی کەسانی نزیک",
  "mesh.radar.signal_strong": "بەهێز",
  "mesh.radar.signal_medium": "مامناوەند",
  "mesh.radar.signal_weak": "لاواز",
  "mesh.radar.you_center": "ئێوە، لە ناوەڕاستی مەشدا",
  "mesh.radar.sonar_hint": "شەپۆلێکی سۆنار لێدەدات. سکانکردن پێشتر بەردەوامە.",
  "mesh.radar.paused": "مەش ڕاگیراوە · ئێوە نائامادەن",
  "mesh.radar.ring_hint":
    "شوێنی بازنەکان بەهێزیی سیگناڵ پیشان دەدات، نەک دووری",
  "mesh.radar.set_online":
    "لە تابی «ئێوە» دۆخەکەتان بکەنە «ئۆنلاین» بۆ دۆزینەوەی کەسانی نزیک",
  "mesh.radar.peer_in_range": "{name}، لە مەودادا",
  "mesh.radar.peer_recent": "{name}، بەم دواییە بینراوە",
  "mesh.radar.relay_in_range": "{name}، گرێی تێپەڕاندن، لە مەودادا",
  "mesh.radar.relay_recent": "{name}، گرێی تێپەڕاندن، بەم دواییە بینراوە",
  "mesh.radar.peer_hint":
    "هەڵبژاردنەکانی پەیامناردن یان پارەدان بەم هاوتایە دەکاتەوە",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "کەس لە نزیک نییە",
  "mesh.peer.none_desc":
    "ئامێرەکانی تری Airhop یان bitchat لە مەودای بلووتووسدا لێرە دەردەکەون.",
  "mesh.peer.id_copied": "ناسێنەری هاوتا کۆپی کرا",
  "mesh.peer.copy_id": "کۆپیکردنی ناسێنەری هاوتا",
  "mesh.peer.their_name": "بە ناوی {name} دەناسرێت",
  "mesh.peer.in_range": "لە مەودادا",
  "mesh.peer.relay": "گرێی تێپەڕاندن",
  "mesh.peer.relay_body":
    "ڕادیۆیەکە کە کەسێک بە کارکردوویی جێی هێشتووە بۆ فراوانکردنی مەش. ئەو پەیامانە تێدەپەڕێنێت کە ناتوانێت بیانخوێنێتەوە. کەس لێرە نییە بۆ پەیامناردن.",
  "mesh.peer.relay_firmware": "فێرموێر {version}",
  "mesh.peer.relay_named": "{name}، گرێی تێپەڕاندن",
  "mesh.peer.send_dm": "ناردنی پەیامی تایبەت",
  "mesh.peer.message": "پەیام",
  "mesh.peer.send_sats": "ناردنی ecash",
  "mesh.peer.view_peer_online": "بینینی هاوتای {name}، ئۆنلاین",
  "mesh.peer.view_relay_online":
    "بینینی هاوتای {name}، ئۆنلاین، گرێی تێپەڕاندن",
  "mesh.peer.last_seen_at": "دوایین بینین: {ago}",
  "mesh.peer.direct": "پەیوەستبوونی ڕاستەوخۆ",
  "mesh.peer.check_distance": "پشکنینی دووری",
  "mesh.peer.checking": "دەپشکنرێت",
  "mesh.peer.no_reply": "وەڵام نییە",
  "mesh.peer.no_reply_hint":
    "لەوانەیە شوێنی گۆڕیبێت، یان ئەپەکەی وەڵام نەداتەوە",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "هەرێم",
  "mesh.level.province": "پارێزگا",
  "mesh.level.city": "شار",
  "mesh.level.neighborhood": "گەڕەک",
  "mesh.level.block": "کۆڵان",
  "mesh.level.building": "باڵەخانە",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ئامادەی خەرجکردن",
  "wallet.balance.unit_hint": "لە نێوان ساتۆشی و بیتکۆین دەگۆڕێت",
  "wallet.balance.a11y": "باڵانس {value} {unit}",
  "wallet.balance.locked":
    "بیرگەی جزدان قفڵە. پارەی ecash ی ئێوە لە فایلێکی شفرەکراودا هەڵدەگیرێت کە کلیلەکەی لە کلیلدانی ئامێرەکەدایە، و نەتوانرا بکرێتەوە. قفڵی ئامێرەکەتان بکەنەوە و Airhop دووبارە بکەنەوە.",
  "wallet.balance.tor_blocked":
    "Tor چالاکە، بۆیە ڕێگری لە داواکان بۆ دەرکەرەکانی دراو کراوە: بە ئینتەرنێتی ئاشکرادا دەڕۆیشتن و ناونیشانی IP ی ئێوە بە پارەکەتانەوە دەبەستنەوە. ناردن و وەرگرتن لە ڕێگەی مەشەوە هێشتا کار دەکات. بۆ ئەوەی سەرەڕای ئەوەش بگەنە دەرکەرەکانی دراو، {setting} لە ڕێکخستنەکان چالاک بکەن.",
  "wallet.balance.offline":
    "ئۆفلاین. هێشتا دەتوانن پارە بدەن بە کەسانی نزیک و تۆکن بنێرن.",
  "wallet.balance.internet_off":
    "ئینتەرنێت ناچالاکە، بۆیە جزدان تەنها لە نزیکەوە کار دەکات. بۆ گەیشتن بە دەرکەرەکانی دراو، {setting} لە ڕێکخستنەکان چالاک بکەن.",
  "wallet.balance.unconfirmed_note":
    "{amount} هێشتا لەلایەن دەرکەری دراوەوە دڵنیا نەکراوەتەوە",
  "wallet.balance.reserved_note":
    "{amount} تەرخانکراوە بۆ ناردنێک کە لە ڕێدایە",
  "wallet.balance.other_mint_note":
    "{amount} لە هەژمارێکی جیاوازی دەرکەری دراودایە",
  "wallet.balance.test_mint_note":
    "پارەی یاریی تێدایە لە دەرکەرێکی دراوی تاقیکارییەوە. ئەوە بیتکۆین نییە و ناکرێت بکرێتەوە بە پارەی ڕاستەقینە.",
  "wallet.token": "تۆکن",
  "wallet.action.send_disabled":
    "ناردنی تۆکنی ecash، بەردەست نییە چونکە باڵانس بەتاڵە",
  "wallet.action.scan": "سکانکردن",
  "wallet.action.scan_a11y": "سکانکردنی تۆکن، داواکاریی پارەدان یان npub",
  "wallet.choose.paste": "لکاندنی تۆکن",
  "wallet.choose.paste_desc": "بێ ئینتەرنێت کار دەکات",
  "wallet.choose.scan": "سکانکردنی کۆدی QR",
  "wallet.choose.scan_desc": "تۆکنی Cashu لە هەر جزدانێک",
  "wallet.choose.topup": "پڕکردنەوە لە ڕێگەی Lightning",
  "wallet.choose.topup_desc":
    "پارەی داواکارییەک لە هەر جزدانێکی Lightning بدەن",
  "wallet.choose.token": "دروستکردنی تۆکن",
  "wallet.choose.token_desc":
    "هاوبەشی بکەن یان کۆدی QR پیشان بدەن، تەنانەت بێ ئینتەرنێت",
  "wallet.choose.zap": "ناردنی بەخشیش بۆ پەیوەندییەکی Nostr",
  "wallet.choose.zap_desc":
    "بۆ کلیلی گشتیی ئەو کەسە (npub)، لە ڕێگەی ئینتەرنێتەوە",
  "wallet.choose.invoice": "پارەدانی داواکارییەکی Lightning",
  "wallet.choose.invoice_desc": "دەرهێنانی پارە بۆ هەر جزدانێکی Lightning",
  "wallet.choose.tor_paused": "ڕاگیراوە کاتێک Tor چالاکە",
  "wallet.choose.offline": "پێویستی بە ئینتەرنێتە",
  "wallet.choose.internet_off": "ئینتەرنێت ناچالاکە",
  "wallet.choose.needs_mint": "سەرەتا دەرکەرێکی دراو زیاد بکەن",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "نەتوانرا تۆکنەکە دروست بکرێت",
  "wallet.send.unverified_note":
    "بەشێک لەم پارەدانە هێشتا لەلایەن دەرکەری دراوەوە دڵنیا نەکراوەتەوە.",
  "wallet.send.title": "ناردنی ecash",
  "wallet.send.amount_in": "بڕ بە {unit}",
  "wallet.send.body":
    "بێ ئینتەرنێت لەو پارەیە دروست دەکرێت کە پێشتر هەتانە. هیچ شتێک بە یەکجاری لە باڵانسەکەتان دەرناچێت تا دڵنیا نەکەنەوە کە تۆکنەکە گەیشتووە.",
  "wallet.send.fee_note":
    "{spend} {unit} لە باڵانسەکەتان دەردەچێت؛ بڕی زیادەی {fee} کرێی دەرکەری دراو دەگرێتەوە کە ئەگینا وەرگر دەیدا",
  "wallet.send.qr_too_big":
    "ئەم تۆکنە بەسەر ئەوەندە سکەدا دابەش بووە کە ناکرێت بکرێتە کۆدی QR. لەبری ئەوە هاوبەشی بکەن یان کۆپی بکەن، یان لە دەرکەری دراو نوێی بکەنەوە بۆ کۆکردنەوەی سکەکان.",
  "wallet.send.bearer_note":
    "هەر کەسێک ئەم دەقەی هەبێت خاوەنی پارەکەیە. سکەکان تەرخانکراون، خەرج نەکراون: ئەگەر هەرگیز نەگاتە کەس، دەتوانن لە بەشی چالاکییەکان وەریانبگرنەوە.",
  "wallet.send.qr_too_big_short":
    "ئەم تۆکنە بەسەر ئەوەندە سکەدا دابەش بووە کە ناکرێت بکرێتە کۆدی QR. لەبری ئەوە هاوبەشی بکەن یان کۆپی بکەن.",
  "wallet.send.scan_note":
    "با لە جزدانەکەیانەوە ئەمە سکان بکەن. تا وەک گەیشتوو دیاری نەکەن، هێشتا دەتوانن وەری بگرنەوە.",
  "wallet.send.mesh_note":
    "تۆکنەکە وەک پەیامێکی تایبەتی شفرەکراو لە ڕێگەی مەشەوە دەنێردرێت. پێویست بە ئینتەرنێت ناکات.",
  "wallet.send.no_peers_note":
    "تابی مەش بکەنەوە بۆ دۆزینەوەی ئامێرە نزیکەکان، یان تۆکنەکە بە ڕێگەیەکی تر هاوبەش بکەن.",
  "wallet.send.send_to": "ناردن بۆ {name}",
  "wallet.send.memo": "تێبینی (ئارەزوومەندانە، لەگەڵ تۆکنەکە دەڕوات)",
  "wallet.send.building": "دروست دەکرێت…",
  "wallet.send.build": "دروستکردنی تۆکن",
  "wallet.send.inexact_body":
    "سکەکانتان بێ ئینتەرنێت ناتوانن ڕێک {amount} {unit} پێک بهێنن. بچووکترین تۆکنێک کە دەتوانن دروستی بکەن بریتییە لە {spend} {unit}، و بێ ئینتەرنێت باقی ناگەڕێتەوە: بڕی زیادەی {extra} {unit} دەچێت بۆ وەرگر.",
  "wallet.send.send_amount": "ناردنی {amount}",
  "wallet.send.sent_to": "{amount} {unit} نێردرا بۆ {name}",
  "wallet.send.sent_to_body":
    "{route} تا دڵنیا نەکەنەوە کە وەریانگرتووە، یان تا دەرکەری دراو ڕانەگەیەنێت کە تۆکنەکە گۆڕدراوەتەوە، دەتوانن لە بەشی چالاکییەکان وەری بگرنەوە.",
  "wallet.send.copy_token": "کۆپیکردنی تۆکن",
  "wallet.send.share_token": "هاوبەشکردنی تۆکن",
  "wallet.send.open_in_wallet": "کردنەوەی ئەم تۆکنە لە جزدانێکی تر",
  "wallet.send.open_in_wallet_short": "کردنەوە لە جزدان",
  "wallet.send.to_peer": "ناردنی تۆکن بۆ هاوتایەکی نزیک",
  "wallet.send.to_peer_short": "ناردن بۆ هاوتا",
  "wallet.send.mark_delivered": "دیاریکردن وەک گەیشتوو",
  "wallet.send.they_got_it": "وەریانگرت",
  "wallet.send.keep_pending": "هێشتنەوەی ئەم ناردنە بە چاوەڕوانی",
  "wallet.send.decide_later": "دواتر بڕیاردان",
  "wallet.send.no_peers": "کەس لە مەودادا نییە",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ئەمە پارەدانی خۆتانە",
  "wallet.receive.own_payment_body":
    "ئەم سکانە هێشتا بۆ ناردنێک تەرخانکراون کە یەکلاتان نەکردووەتەوە، بۆیە هیچ شتێک نییە بۆ وەرگرتن. لەسەر ئەو پارەدانە «وەرگرتنەوە» بەکاربهێنن بۆ ئەوەی ڕاستەوخۆ بگەڕێنەوە ناو باڵانسەکەتان.",
  "wallet.receive.already_have": "پێشتر لە جزدانەکەتاندایە",
  "wallet.receive.already_have_body":
    "هەموو ئەوەی لەم تۆکنەدایە پێشتر لێرە هەڵگیراوە، بۆیە هیچ شتێک زیاد نەکرا. باڵانسەکان نەگۆڕاون.",
  "wallet.receive.claiming": "هێشتا چاوەڕێی دەرکەری دراوە",
  "wallet.receive.claiming_body":
    "وەرگرتنێکی پێشووی ئەم تۆکنە هێشتا لەلایەن دەرکەری دراوەوە دڵنیا نەکراوەتەوە، بۆیە هیچ شتێکی نوێ نەنێردرا. جزدان خۆکارانە یەکلای دەکاتەوە. ئەگەر دەرکەری دراو هەرگیز وەری نەگرتبێت، دەتوانن دووبارە وەری بگرن.",
  "wallet.receive.stored_unconfirmed":
    "لە {mint} هەڵگیرا، بەڵام هێشتا لەلایەن دەرکەری دراوەوە دڵنیا نەکراوەتەوە ({reason}).",
  "wallet.receive.offline": "ئۆفلاین",
  "wallet.receive.redeemed_here":
    "لە {mint} گۆڕدرایەوە. ئێستا ئەم پارەیە تەنها هی ئێوەیە: کۆپییەکەی نێرەر چیتر کار ناکات.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "لە {mint} گۆڕدرایەوە. ئێستا بە شێوەیەکی سەلمێنراو هی ئێوەیە: کۆپییەکەی نێرەر لەم تۆکنە چیتر کار ناکات.",
  "wallet.receive.pending_unconfirmed":
    "لە {mint} هەڵگیرا، بەڵام دەرکەری دراو هێشتا دڵنیای نەکردووەتەوە کە خەرج نەکراوە. واژۆکەی دروستە، بۆیە تۆکنەکە ڕاستەقینەیە. هەر کە ئۆنلاین بوون، خۆکارانە لەگەڵ دەرکەری دراو دڵنیا دەکرێتەوە.",
  "wallet.receive.dleq_ok":
    "واژۆی دەرکەری دراو دروستە، بۆیە تۆکنەکە ڕاستەقینەیە.",
  "wallet.receive.dleq_warning":
    "تا ئۆنلاین دڵنیا نەکرێتەوە، لە ڕووی تیۆرییەوە نێرەر دەیتوانی لە شوێنێکی تر خەرجی بکات.",
  "wallet.receive.failed": "نەتوانرا وەربگیرێت",
  "wallet.receive.title": "وەرگرتنی ecash",
  "wallet.receive.body":
    "تۆکنێکی Cashu بلکێنن. ئەگەر ئۆنلاین بن، دەستبەجێ لە دەرکەری دراو دەگۆڕدرێتەوە؛ ئەگەر ئۆفلاین بن، هەڵدەگیرێت و کاتێک گەڕانەوە سەر ئینتەرنێت خۆکارانە لەگەڵ دەرکەری دراو دڵنیا دەکرێتەوە.",
  "wallet.receive.scan": "سکانکردنی ecash بە کۆدی QR",
  "wallet.receive.receiving": "وەردەگیرێت…",
  "wallet.receive.paste": "لکاندن لە کلیپبۆردەوە",
  "wallet.receive.trust_mint_body":
    "{mint} تەنها ئەو کاتە زیاد بکەن کە متمانەتان بەو کەسە هەیە کە بەڕێوەی دەبات: دەرکەری دراو ئەو بیتکۆینە هەڵدەگرێت کە پشتیوانی پارەکەتانە. بۆ زیادکردنی تەنها یەک جار پێویستتان بە ئینتەرنێتە؛ دواتر دەتوانن تۆکنەکانی بێ ئینتەرنێت وەربگرن.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "بەخشیشی Cashu لە {from}… وەرگیرا و لە جزدانەکەتاندا گۆڕدرایەوە.",
  "wallet.zap.title": "ناردنی بەخشیش بۆ ناسنامەیەکی Nostr",
  "wallet.zap.not_npub": "npub نییە",
  "wallet.zap.bad_key": "کلیلی هەڵە",
  "wallet.zap.invalid_pubkey": "کلیلی گشتیی نادروست",
  "wallet.zap.invalid_pubkey_body":
    "npub1… یان کلیلێکی گشتیی Nostr بە شێوەی hex (64 پیت) بنووسن.",
  "wallet.zap.sent": "بەخشیشی Cashu نێردرا",
  "wallet.zap.body":
    "ئەگەر زانیاریی بەخشیشی NIP-61 بڵاو بکەنەوە، ecash بە کلیلەکەیانەوە قفڵ دەدرێت بۆ ئەوەی کەسی تر نەتوانێت خەرجی بکات، و ناتوانرێت وەربگیرێتەوە. ئەگەر نا، لەبری ئەوە وەک تۆکنێک دەنێردرێت کە دەتوانن وەری بگرنەوە. پێتان دەوترێت کامیان ڕوویدا.",
  "wallet.zap.contact": "ناردنی بەخشیش بۆ {name}",
  "wallet.zap.pubkey_placeholder": "npub1… یان hex (64 پیت)",
  "wallet.zap.sending": "دەنێردرێت…",
  "wallet.nostr.copied_body":
    "ئەمە بدەن بە کەسێک و ئەو دەتوانێت لە Airhop یان هەر جزدانێکی تری Nostr بەخشیشتان بۆ بنێرێت، بێ ئەوەی پێویستی بە بلووتووس بێت.",
  "wallet.nostr.copy_key":
    "کۆپیکردنی کلیلی Nostr ی ئێوە بۆ ئەوەی خەڵک بەخشیشتان بۆ بنێرن",
  "wallet.nostr.your_key": "کلیلی Nostr ی ئێوە",

  // ---- Wallet: mints ----
  "wallet.mint.added": "دەرکەری دراو زیاد کرا",
  "wallet.mint.add_failed": "نەتوانرا دەرکەری دراو زیاد بکرێت",
  "wallet.mint.added_named": "{name} زیاد کرا",
  "wallet.mint.added_body":
    "{mint} {units} دەردەکات. کلیلەکانی لەسەر ئەم ئامێرە پاشەکەوت کراون، بۆیە ئێستا تۆکنەکانی تەنانەت بێ ئینتەرنێتیش دەتوانرێت پشتڕاست بکرێنەوە.",
  "wallet.mint.remove_plain":
    "{mint} لە جزدانەکەتان لاببرێت؟ کلیلە پاشەکەوتکراوەکانیشی دەسڕدرێنەوە، بۆیە چیتر ناتوانرێت تۆکنەکانی بێ ئینتەرنێت پشتڕاست بکرێنەوە.",
  "wallet.mint.remove_holdings":
    "{mint} ئەمانەی لایە:\n{holdings}\nئەگەر لاببرێت، هەموو ئەمانە لەم ئامێرە دەسڕدرێنەوە. سەرەتا دەریبهێنن یان بینێرن.",
  "wallet.mint.title": "دەرکەرەکانی دراو",
  "wallet.mint.none_desc":
    "دەرکەری دراو پارەی ecash ی ئێوە دەردەکات و دەیگۆڕێتەوە. یەکێک زیاد بکەن بۆ پڕکردنەوە لە ڕێگەی Lightning یان بۆ وەرگرتنی تۆکنەکانی.",
  "wallet.mint.add": "زیادکردنی دەرکەری دراو",
  "wallet.mint.add_body":
    "دەرکەری دراو ئەو بیتکۆینە هەڵدەگرێت کە پشتیوانی پارەکەتانە، بۆیە یەکێک هەڵبژێرن کە متمانەتان پێی هەبێت بۆ ئەو باڵانسەی لای دادەنێن. ناونیشانی URL پێش پاشەکەوتکردن دەپشکنرێت. ئەگەر نەتانەوێت متمانە بە کەس بکەن، دەرکەری دراوی خۆتان بە Nutshell دابمەزرێنن.",
  "wallet.mint.consolidate_body":
    "تۆکنێک هەمیشە تەنها دەتوانێت ناوی یەک دەرکەری دراو بهێنێت، بۆیە باڵانسێک کە بەسەر چەند دەرکەرێکدا دابەش بووە ناتوانێت بڕێک بدات کە لە هی گەورەترینیان زیاتر بێت. Airhop دەتوانێت بیگوازێتەوە: هەر دەرکەرێکی تر داواکاریی پارەدانێکی Lightning دەدات کە ئەو دەرکەرەی هەڵیدەبژێرن دەریکردووە. کرێیەکی کەمی ڕێڕەوی تێدەچێت و پێویستی بە ئینتەرنێتە.",
  "wallet.mint.add_short": "زیادکردنی دەرکەری دراو",
  "wallet.mint.checking": "دەپشکنرێت…",
  "wallet.mint.remove_with_balance": "دەرکەری دراو بە باڵانسەوە لاببرێت؟",
  "wallet.mint.remove": "لابردنی دەرکەری دراو",
  "wallet.mint.delete_anyway": "بە هەر حاڵ سڕینەوە",
  "wallet.mint.consolidate": "گواستنەوەی هەموو باڵانسەکان بۆ یەک دەرکەری دراو",
  "wallet.mint.confirm_with": "پشکنینی باڵانس لەگەڵ {mint}",
  "wallet.mint.available_amount": "{amount} {unit} بەردەستە",
  "wallet.mint.move_everything_to": "گواستنەوەی هەموو شتێک بۆ {mint}",
  "wallet.mint.consolidate_title": "گواستنەوە بۆ یەک دەرکەری دراو",
  "wallet.mint.moving": "دەگوازرێتەوە…",
  "wallet.mint.move": "گواستنەوە",
  "wallet.mint.moved": "گوازرایەوە",
  "wallet.mint.moved_body":
    "ئێستا {amount} {unit} لای {mint} هەیە، دوای {fees} {unit} کرێی ڕێڕەوی Lightning.",
  "wallet.mint.nothing_moved": "هیچ شتێک نەگوازرایەوە",
  "wallet.mint.move_pending": "لە ڕێدایە",
  "wallet.mint.deposit_pending":
    "{amount} {unit} لە {mint} دەرچوو و بەرەو {target} لە ڕێدایە. کاتێک گواستنەوەکە وەرگیرا دەگات، و جزدان بەردەوام هەوڵی بۆ دەداتەوە.",
  "wallet.mint.destination": "· شوێنی مەبەست",
  "wallet.mint.will_move": "· دەگوازرێتەوە",
  "wallet.mint.issued_by": "دەرکەر",
  "wallet.mint.test_badge": "تاقیکاری",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "پڕکردنەوەی جزدانی Airhop",
  "wallet.ln.invoice_failed": "نەتوانرا داواکاریی پارەدان دروست بکرێت",
  "wallet.ln.price_failed": "نەتوانرا نرخی ئەم داواکارییە دیاری بکرێت",
  "wallet.ln.paid": "پارە درا",
  "wallet.ln.deposit_credited":
    "پارەی داواکارییەکە درا و {amount} {unit} لەلایەن {mint} دەرکرا. ئەم باڵانسە دڵنیا کراوەتەوە: دەتوانن دەستبەجێ بێ ئینتەرنێت خەرجی بکەن.",
  "wallet.ln.withdrawn":
    "{amount} {unit} لە ڕێگەی Lightning درا. دەرکەری دراو {fee} {unit} کرێی ڕێڕەوی وەرگرت.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} لە ڕێگەی Lightning درا. دەرکەری دراو {fee} {unit} کرێی ڕێڕەوی وەرگرت، و {change} {unit} لە بڕی تەرخانکراوی گەڕاندەوە بۆ باڵانسەکەتان.",
  "wallet.ln.payment_failed": "پارەدان سەرنەکەوت",
  "wallet.ln.deposit_body":
    "دەرکەری دراو داواکارییەکی پارەدانتان پێ دەدات. لە هەر جزدانێکی Lightning پارەکەی بدەن و sats وەک پارەی ecash دەگەڕێنەوە کە دەتوانن بێ ئینتەرنێت خەرجی بکەن.",
  "wallet.ln.pay_invoice_for":
    "پارەی ئەم داواکارییە بدەن بۆ {amount} {unit}. جزدان چاوەڕێی پارەدانەکەیە و خۆکارانە پارەی ecash بۆتان دەردەکات.",
  "wallet.ln.expired_body":
    "ئەم داواکارییە بەسەرچوو. ئەگەر پێشتر پارەکەتان داوە، بڕەکە خۆکارانە دەخرێتە سەر باڵانسەکەتان.",
  "wallet.ln.waiting_expires": "چاوەڕێی پارەدان · بەسەردەچێت دوای {countdown}",
  "wallet.ln.withdraw_body":
    "داواکارییەکی bolt11 بلکێنن و دەرکەری دراو لە پارەکەتان پارەکەی دەدات. سەرەتا بڕی تەرخانکراوی ڕێڕەوتان پێ دەوترێت؛ هەر بڕێک ڕێڕەو بەکاری نەهێنێت دەگەڕێتەوە بۆ باڵانسەکەتان.",
  "wallet.ln.up_to": "تا {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "پارەدانی {amount} {unit}",
  "wallet.ln.deposit_title": "پڕکردنەوە لە ڕێگەی Lightning",
  "wallet.ln.amount_placeholder": "بڕ بە sats",
  "wallet.ln.requesting": "داوا دەکرێت…",
  "wallet.ln.get_invoice": "وەرگرتنی داواکاری",
  "wallet.ln.copy_invoice": "کۆپیکردنی داواکاری",
  "wallet.ln.open_wallet": "کردنەوە لە جزدانێکی Lightning",
  "wallet.ln.open_wallet_short": "کردنەوە لە جزدان",
  "wallet.ln.waiting": "چاوەڕێی پارەدان…",
  "wallet.ln.new_invoice": "دروستکردنی داواکارییەکی پارەدانی نوێ",
  "wallet.ln.new_invoice_short": "داواکاریی نوێ",
  "wallet.ln.withdraw_title": "دەرهێنان بۆ Lightning",
  "wallet.ln.scan_invoice": "سکانکردنی داواکاریی Lightning بە کۆدی QR",
  "wallet.ln.paid_from": "سەرچاوەی پارەدان",
  "wallet.ln.invoice": "داواکاریی پارەدان",
  "wallet.ln.routing_reserve": "تەرخانکراوی ڕێڕەو",
  "wallet.ln.reserved": "تەرخانکراو لە باڵانس",
  "wallet.ln.paying": "پارە دەدرێت…",
  "wallet.ln.get_quote": "وەرگرتنی نرخ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "نەتوانرا یەدەگ ڕێک بخرێت",
  "wallet.backup.on": "یەدەگ چالاکە",
  "wallet.backup.on_body":
    "ئێستا باڵانسەکەتان دەتوانرێت لەو دوازدە وشەیە دووبارە دروست بکرێتەوە.\n\nهەر شتێک کەسێکی تر پێی داون لە دەرەوەی وشەکان دەمێنێتەوە تا لە دەرکەری دراو نوێی نەکەنەوە، و گەڕاندنەوە پێویستی بە لیستی دەرکەرەکانی دراوتان هەیە، بۆیە لە تەنیشت وشەکان بینووسن.",
  "wallet.backup.no_phrase": "هیچ وشەیەکی گەڕاندنەوە هەڵنەگیراوە",
  "wallet.backup.no_phrase_body":
    "نەتوانرا وشەکانی گەڕاندنەوە لە کلیلدانی ئامێرەکە بخوێنرێنەوە. قفڵی ئامێرەکە بکەنەوە و هەوڵ بدەنەوە.",
  "wallet.backup.replace_title": "وشەکانی ئێستاتان بگۆڕدرێن؟",
  "wallet.backup.replace_body":
    "پێشتر وشەکانی گەڕاندنەوەتان هەیە. گەڕاندنەوە لە وشەی جیاوازەوە جێیان دەگرێتەوە. ئەو سکانەی وشە کۆنەکان دەیانگرتەوە لەم ئامێرەدا هەر دەتوانرێت خەرج بکرێن، بەڵام چیتر ناتوانرێت بگەڕێنرێنەوە، بۆیە پێش بەردەوامبوون دڵنیا بن کە وشە کۆنەکان نووسراونەتەوە.",
  "wallet.backup.replace": "گۆڕین",
  "wallet.backup.replace_unseen_body":
    "ئەم جزدانە پێشتر وشەکانی گەڕاندنەوەی هەیە، کە لە کاتی ڕێکخستنیدا بۆتان دروست کرا، و سکەکانتان لە ژێریدا دروست کران. گەڕاندنەوە لە وشەی جیاوازەوە بۆ هەمیشە جێی دەگرێتەوە. سکەکان لەم ئامێرەدا هەر دەتوانرێت خەرج بکرێن و جاری داهاتوو کە هەر دەرکەرێکی دراو نوێ دەکرێتەوە، دەچنە ژێر وشە نوێیەکانەوە.",
  "wallet.backup.invalid_phrase": "ئەو وشانە دروست نین",
  "wallet.backup.invalid_phrase_body":
    "وشەکانی گەڕاندنەوە پشکنینێکی ناوخۆییان تێدایە و ئەمانە لێی دەرناچن. بپشکنن ئایا وشەیەک بە هەڵە نووسراوە، کەمە یان شوێنی گۆڕاوە.",
  "wallet.backup.not_bip39":
    "ئەمانە وشەی BIP-39 نین: {words}. ڕێنووسەکەیان بپشکنن.",
  "wallet.backup.add_mint_first": "سەرەتا دەرکەرێکی دراو زیاد بکەن",
  "wallet.backup.add_mint_first_body":
    "گەڕاندنەوە بەوە کار دەکات کە لە دەرکەرێکی دراو دەپرسێت کام سکەی بۆ ئێوە واژۆ کردووە، بۆیە پێویستە بزانێت لە کام دەرکەر بپرسێت. ئەو دەرکەرانەی دراو زیاد بکەن کە بەکارتان دەهێنان، پاشان گەڕاندنەوە بکەن.",
  "wallet.backup.restore_failed": "گەڕاندنەوە سەرنەکەوت",
  "wallet.backup.phrase": "وشەکانی گەڕاندنەوە",
  "wallet.backup.auth_prompt":
    "بۆ پیشاندانی وشەکانی گەڕاندنەوە، دڵنیا بکەنەوە کە خۆتانن",
  "wallet.backup.state_unconfirmed": "یەدەگ چالاکە بەڵام دڵنیا نەکراوەتەوە",
  "wallet.backup.state_off": "یەدەگ ناچالاکە",
  "wallet.backup.badge_on": "چالاک",
  "wallet.backup.badge_unconfirmed": "دڵنیانەکراو",
  "wallet.backup.badge_off": "ناچالاک",
  "wallet.backup.view": "پیشاندانی وشەکانی گەڕاندنەوە",
  "wallet.backup.setup": "ڕێکخستنی وشەکانی گەڕاندنەوە",
  "wallet.backup.view_short": "پیشاندانی وشەکان",
  "wallet.backup.setup_short": "ڕێکخستن",
  "wallet.backup.restore": "گەڕاندنەوەی جزدان لە وشەکانی گەڕاندنەوە",
  "wallet.backup.restore_short": "گەڕاندنەوە",
  "wallet.backup.setup_title": "ڕێکخستنی وشەکانی گەڕاندنەوە",
  "wallet.backup.on_body_short":
    "باڵانسەکەتان دەتوانرێت لەسەر ئامێرێکی نوێ لە دوازدە وشەکەتان دووبارە دروست بکرێتەوە.",
  "wallet.backup.unconfirmed_body":
    "هەرگیز دڵنیاتان نەکردەوە کە کۆپییەکی نووسراوتان هەیە. ئێستا وشەکان تەنها لەسەر ئەم مۆبایلە هەن، کە ئەمەش ڕێک ئەو شتەیە یەدەگ دەبێت دوای لەدەستچوونی بمێنێتەوە. وشەکان ببینن و بیاننووسنەوە.",
  "wallet.backup.not_covered":
    "{amount} هێشتا نەچووەتە ژێر وشەکانی گەڕاندنەوە. ئەو سکانەی پێتان دراون نهێنییەکانی نێرەرەکەیان هەڵگرتووە، بۆیە تەنها دوای ئاڵوگۆڕکردنیان دەچنە ژێر وشەکانتانەوە. دەرکەرێکی دراو نوێ بکەنەوە بۆ پاراستنیان.",
  "wallet.backup.off_body":
    "پارەی ecash ی ئێوە تەنها لەسەر ئەم مۆبایلە هەیە. ئەگەر لەدەستی بدەن، کەس ناتوانێت پارەکە بگەڕێنێتەوە، تەنانەت خۆشتان. وشەکانی گەڕاندنەوە دوازدە وشەن کە دەتوانن باڵانسەکەتان لە هەر شوێنێک دووبارە دروست بکەنەوە.",
  "wallet.backup.about_to_see": "خەریکە دوازدە وشە دەبینن. ئەوان خودی پارەکەن.",
  "wallet.backup.exact_order":
    "دوازدە وشە، ڕێک بەم ڕیزبەندییە. هەر کەسێک هەیانبێت، باڵانسەکەتانی هەیە.",
  "wallet.backup.verify_body":
    "وشەی گەڕاندنەوە کە کەس نەینووسیبێتەوە لە نەبوونی خراپترە، چونکە وەک تۆڕی سەلامەتی دەردەکەوێت کە لە ڕاستیدا بوونی نییە. دوو وشە بۆ دڵنیاکردنەوە.",
  "wallet.backup.verify_mismatch":
    "ئەوە یەک ناگرێتەوە. کۆپییە نووسراوەکەتان بپشکنن.",
  "wallet.backup.restore_body":
    "دوازدە وشەکە بنووسن. Airhop سکەکانتان دووبارە دروست دەکاتەوە و لە هەر دەرکەرێکی دراو دەپرسێت کامیانی واژۆ کردووە، بۆیە باڵانسەکە لەو تۆمارانەوە دەگەڕێتەوە کە دەرکەری دراو هەڵیان دەگرێت.",
  "wallet.backup.warn_secret":
    "هەر کەسێک بیانخوێنێتەوە دەتوانێت باڵانسەکەتان ببات. وێنەی شاشەیان لێ مەگرن و لەسەر ئەم مۆبایلە هەڵیان مەگرن.",
  "wallet.backup.warn_paper":
    "لەسەر کاغەز بیاننووسن و لە شوێنێکی پارێزراو دایانبنێن. ئەگەر مۆبایلەکە نەما، Airhop ناتوانێت جارێکی تر پیشانتانیان بداتەوە.",
  "wallet.backup.warn_scope":
    "تەنها پارەی ecash ی ئێوە دووبارە دروست دەکەنەوە. ناسنامە، چات و پەیوەندییەکانتان ناگرنەوە.",
  "wallet.backup.warn_mints":
    "گەڕاندنەوە پێویستە لە دەرکەرێکی دراو بپرسێت کام سکەی واژۆ کردووە، بۆیە لیستی دەرکەرەکانی دراوتان لە تەنیشت وشەکان بنووسن.",
  "wallet.backup.preparing": "ئامادە دەکرێت…",
  "wallet.backup.show_phrase": "پیشاندانی وشەکانم",
  "wallet.backup.your_phrase": "وشەکانی گەڕاندنەوەی ئێوە",
  "wallet.backup.write_down": "ئەمانە بنووسنەوە",
  "wallet.backup.copy_phrase": "کۆپیکردنی وشەکانی گەڕاندنەوە بۆ کلیپبۆرد",
  "wallet.backup.copy_clipboard": "کۆپیکردن بۆ کلیپبۆرد",
  "wallet.backup.written_down": "وشەکانم نووسییەوە",
  "wallet.backup.check_copy": "کۆپییەکەتان بپشکنن",
  "wallet.backup.confirm": "دڵنیاکردنەوە",
  "wallet.backup.restore_title": "گەڕاندنەوە لە وشەکان",
  "wallet.backup.phrase_placeholder": "دوازدە وشە، بە بۆشایی لێک جیاکراونەتەوە",
  "wallet.backup.no_mints_yet":
    "هێشتا هیچ دەرکەرێکی دراو زیاد نەکراوە. گەڕاندنەوە پێویستە لە دەرکەرێکی دیاریکراو بپرسێت، بۆیە سەرەتا ئەوانەی بەکارتان دەهێنان زیاد بکەن.",
  "wallet.backup.scanning": "دەپشکنرێت…",
  "wallet.backup.restore_progress": "{mint} · کۆمەڵە کلیلی {step} لە {total}",
  "wallet.backup.will_scan":
    "دەپشکنرێن: {mints}. هەرگیز لە دەرکەرێکی دراو ناپرسرێت کە زیادتان نەکردبێت، بۆیە باڵانسەکەی نادیار دەمێنێتەوە.",
  "wallet.backup.word_n": "وشەی {position}",
  "wallet.backup.unreachable_mints":
    "بەردەست نەبوون: {mints}. هەر باڵانسێک لەوێ بێت هێشتا هەر ماوە. کاتێک پەیوەستبوونێکی باشترتان هەبوو هەوڵ بدەنەوە.",
  "wallet.backup.nothing_recovered":
    "هیچ شتێک لەو دەرکەرانەی دراو کە پشکنران نەگەڕێنرایەوە.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "وەک گەیشتوو دیاری بکرێت؟",
  "wallet.delivered.body":
    "ئەمە {amount} {unit} بە یەکجاری ئازاد دەکات. ئەگەر لە ڕاستیدا هەرگیز نەگەیشتبێت، ناتوانن وەری بگرنەوە.",
  "wallet.delivered.body_generic":
    "ئەمە بڕی تەرخانکراو بە یەکجاری ئازاد دەکات. ئەگەر لە ڕاستیدا هەرگیز نەگەیشتبێت، ناتوانن وەری بگرنەوە.",
  "wallet.delivered.cancel": "هێشتا نا",
  "wallet.delivered.confirm": "وەریانگرت",
  "wallet.reclaim.title": "ئەم تۆکنە وەربگیرێتەوە؟",
  "wallet.reclaim.body":
    "{amount} {unit} دەگەڕێتەوە ناو باڵانسەکەتان، و ئەو تۆکنەی داوتانە هەر کە دەرکەری دراو بەردەست بوو لە کار دەکەوێت. ئەگەر پێش ئەوە بیگۆڕنەوە، هەر هی ئەوان دەمێنێتەوە.",
  "wallet.reclaim.keep": "هێشتنەوە بە چاوەڕوانی",
  "wallet.reclaim.confirm": "وەرگرتنەوە",
  "wallet.reclaim.claimed_title": "پێشتر وەریانگرتووە",
  "wallet.reclaim.claimed_body":
    "دەرکەری دراو دەڵێت ئەم تۆکنە پێشتر گۆڕدراوەتەوە، بۆیە {amount} {unit} گەیشتە دەستیان و هیچ شتێک نەگەڕایەوە بۆ باڵانسەکەتان.",
  "wallet.copied.token_body":
    "تۆکنەکە لە کلیپبۆردەکەتاندایە. تا وەک گەیشتوو دیاری نەکەن لێرە تەرخانکراو دەمێنێتەوە، بۆیە ئەگەر هەوڵی یەکەم سەرنەکەوت دەتوانن دووبارە بیلکێننەوە.",
  "wallet.copied.refused_token_body":
    "تۆکنەکە لە کلیپبۆردەکەتاندایە. ئەم جزدانە چیتر هەژماری ناکات، بۆیە دەتوانن بیدەنەوە بەو کەسەی ناردوویەتی.",
  "wallet.copied.phrase_body":
    "لە بەڕێوەبەرێکی وشەی نهێنیدا بیلکێنن، پاشان کلیپبۆردەکەتان پاک بکەنەوە. ئەپەکانی تر دەتوانن کلیپبۆرد بخوێننەوە، و لە هەندێک ڕێکخستندا لەگەڵ ئامێرەکانی ترتان هاوکات دەکرێت.",
  "wallet.refresh.failed": "نوێکردنەوە سەرنەکەوت",
  "wallet.refresh.partly": "بەشێکی نوێ کرایەوە",
  "wallet.refresh.done": "نوێ کرایەوە",
  "wallet.refresh.unreachable":
    "{mints} بەردەست نەبوون. هەموو شتەکانی تر نوێن.",
  "wallet.refresh.swapped":
    "{amount} {unit} دڵنیا کرایەوە و بە سکەی نوێ ئاڵوگۆڕ کرا.",
  "wallet.refresh.secured":
    "{amount} {unit} ئێستا چووەتە ژێر وشەکانی گەڕاندنەوەتانەوە.",
  "wallet.refresh.refused":
    "{amount} {unit} لەلایەن دەرکەری دراوەوە ڕەت کرایەوە و لە باڵانسەکەتان لابرا. تۆکنەکە لە بەشی چالاکییەکان دەمێنێتەوە.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} هێشتا چاوەڕێی دەرکەری دراوە و دواتر دڵنیا دەکرێتەوە.",
  "wallet.refresh.all_confirmed":
    "هەموو شتێک لێرە پێشتر لەگەڵ دەرکەری دراو دڵنیا کرابووەوە.",
  "wallet.pending.reserved_desc":
    "دروست کرا و تەرخان کرا، گەیشتن دڵنیا نەکراوەتەوە. سکەکان لە باڵانسەکەتان جیا کراونەتەوە بۆ ئەوەی دوو جار خەرج نەکرێن.",
  "wallet.pending.locked_desc":
    "پێشتر بە کلیلی وەرگرەوە قفڵ دراوە، بۆیە تەنها ئەو دەتوانێت خەرجی بکات. تەنها هێشتا پێی نەگەیشتووە. تۆکنەکە هاوبەش بکەن بۆ تەواوکردنی.",
  "wallet.pending.show_qr": "پیشاندانی ئەم تۆکنە وەک کۆدی QR",
  "wallet.pending.copy_again": "دووبارە کۆپیکردنی تۆکنەکە",
  "wallet.pending.share_again": "دووبارە هاوبەشکردنی تۆکنەکە",
  "wallet.pending.mark_delivered": "دیاریکردن وەک گەیشتوو",
  "wallet.pending.delivered": "گەیشت",
  "wallet.pending.reclaim_into": "وەرگرتنەوەی ئەم تۆکنە بۆ ناو باڵانسەکەتان",
  "wallet.activity.title": "چالاکییەکان",
  "wallet.activity.none": "هێشتا هیچ نییە",
  "wallet.activity.none_hint":
    "تازە ئاشنای ecash دەبن؟ دەست لە {help} لە سەرەوە بدەن بۆ بینینی چۆنیەتیی کارکردنی.",
  "wallet.activity.show_fewer": "پیشاندانی پارەدانی کەمتر",
  "wallet.activity.show_less": "پیشاندانی کەمتر",
  "wallet.activity.received_unconfirmed": "وەرگیرا، دڵنیانەکراو",
  "wallet.activity.received": "وەرگیرا",
  "wallet.activity.receive_failed": "وەرگرتن سەرنەکەوت",
  "wallet.activity.reclaimed": "وەرگیرایەوە",
  "wallet.activity.send_failed": "ناردن سەرنەکەوت",
  "wallet.activity.sent": "نێردرا",
  "wallet.activity.status_pending": "چاوەڕوانە",
  "wallet.activity.status_failed": "سەرنەکەوت",
  "wallet.activity.status_reclaimed": "وەرگیرایەوە",
  "wallet.activity.status_expired": "بەسەرچووە",
  "wallet.activity.ln_deposit": "پڕکردنەوە بە Lightning",
  "wallet.activity.ln_withdrawal": "دەرهێنان بە Lightning",
  "wallet.activity.nutzap_received": "بەخشیشی Cashu وەرگیرا",
  "wallet.activity.nutzap_claiming": "بەخشیشی Cashu، وەردەگیرێت",
  "wallet.activity.spent_removed": "سکە خەرجکراوەکان لابران",
  "wallet.activity.refreshed": "لەگەڵ دەرکەری دراو پشکنرا",
  "wallet.activity.refreshing": "لەگەڵ دەرکەری دراو دەپشکنرێت",
  "wallet.activity.copy_refused": "کۆپیکردنی تۆکنە ڕەتکراوەکە",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "مەش ئۆفلاینە",
  "wallet.mesh_offline_body":
    "خزمەتگوزاریی مەش کار ناکات، بۆیە هیچ شتێک نییە تۆکنەکەی پێ بدرێت. لە بەشی چالاکییەکان تەرخانکراو دەمێنێتەوە.",
  "wallet.xfer.route_mesh": "ڕاستەوخۆ لە ڕێگەی مەشەوە درایە ئامێرەکەیان.",
  "wallet.xfer.route_nostr":
    "لە دەرەوەی مەودای بلووتووس بوون، بۆیە لەبری ئەوە لە ڕێگەی ئینتەرنێتەوە ڕۆیشت.",
  "wallet.xfer.route_courier":
    "ئێستا هیچ ڕێگەیەک بۆ گەیشتن پێیان نییە. ئامێرەکانی تر دەیبەن و کاتێک یەکێکیان پێیان گەیشت دەیگەیەنێت.",
  "wallet.xfer.route_queued":
    "هێشتا دەستیان پێ ناگات. لە ڕیزدایە و هەر کە بەردەست بوون دەنێردرێت.",
  "wallet.xfer.route_too_large_airhop":
    "زۆر گەورەیە بۆ ئەوەی لە ڕێگەی ئینتەرنێت یان لەگەڵ نامەبەرێک بڕوات. کاتێک گەڕانەوە ناو مەودا لە ڕێگەی بلووتووسەوە دەنێردرێت، یان بۆ ئەوەی ئێستا پارەکەیان بدەن، تۆکنەکە لە بەشی چالاکییەکان هاوبەش بکەن.",
  "wallet.xfer.route_too_large":
    "بۆ هەموو ڕێگەکانی گەیشتن پێیان زۆر گەورەیە: تۆکنێکی ئەم قەبارەیە تەنها لە ڕێگەی بلووتووسەوە دەگاتە مۆبایلێکی Airhop. بۆ پارەدان پێیان، لە بەشی چالاکییەکان هاوبەشی بکەن.",
  "wallet.xfer.mesh_offline_body":
    "خزمەتگوزاریی مەش کار ناکات، بۆیە هیچ ڕێگەیەک نییە بۆ دانی تۆکنەکە. هیچ شتێک کەم نەکراوەتەوە.",
  "wallet.xfer.could_not_send": "نەتوانرا بنێردرێت",
  "wallet.xfer.inexact_body":
    "سکەکانتان بێ ئینتەرنێت ناتوانن ڕێک {amount} {unit} پێک بهێنن. بچووکترین تۆکنێک کە دەتوانن دروستی بکەن بریتییە لە {spend} {unit}، و بڕی زیادەی {extra} {unit} بۆ ئەوان دەچێت و هیچ ڕێگەیەک نییە بۆ گەڕاندنەوەی.",
  "wallet.xfer.send_amount": "ناردنی {amount}",
  "wallet.xfer.mesh_offline": "مەش ئۆفلاینە",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "بە کلیلەکەیانەوە قفڵ دراوە و لە Nostr بڵاو کراوەتەوە. هی ئەوانە، ئۆنلاین بن یان نا.",
  "wallet.pay.rail_nutzap_dm":
    "بە کلیلەکەیانەوە قفڵ دراوە. سێرڤەرەکە وەری نەگرت، بۆیە لەبری ئەوە وەک پەیامێک بۆیان چوو.",
  "wallet.pay.rail_nutzap_undelivered":
    "بە کلیلەکەیانەوە قفڵ دراوە، بەڵام هێشتا هیچ شتێک نەیتوانیوە بیبات. لە ڕیزدایە، و تۆکنەکە لە بەشی چالاکییەکاندایە.",
  "wallet.pay.final":
    "پارەدانی قفڵدراو ناتوانرێت وەربگیرێتەوە: ئێستا تەنها کلیلی ئەوان دەتوانێت ئەم سکانە خەرج بکات.",
  "wallet.pay.reclaimable":
    "تا دڵنیا نەکەنەوە کە گەیشتووە، دەتوانن لە بەشی چالاکییەکان وەری بگرنەوە.",
  "wallet.pay.why_no_relay":
    "بەم شێوەیە نێردرا چونکە هیچ پەیوەستبوونێک بە سێرڤەرەوە نەبوو.",
  "wallet.pay.why_no_shared_mint":
    "بەم شێوەیە نێردرا چونکە لە هیچ دەرکەرێکی دراو کە ئەوان قبووڵی دەکەن بڕی پێویستتان نییە.",
  "wallet.pay.why_no_nutzap_info":
    "بەم شێوەیە نێردرا چونکە زانیاریی بەخشیشی Cashu لەلایەن وەرگرەوە بڵاو نەکراوەتەوە (NIP-61، جۆری 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} بۆ {name}",
  "wallet.pay.thread_receipt":
    "{amount} {unit} لە ئێوەوە نێردرا، بە کلیلەکەیانەوە قفڵ دراوە.",
  "wallet.pay.title": "ناردنی ecash",
  "wallet.pay.to": "بۆ {name}",
  "wallet.pay.amount": "بڕ بە sats",
  "wallet.pay.memo": "تێبینی (ئارەزوومەندانە، گشتی)",
  "wallet.pay.send": "ناردن",
  "wallet.pay.sending": "دەنێردرێت…",
  "wallet.pay.action": "ناردنی ecash",
  "wallet.pay.confirm_title": "{amount} {unit} بنێردرێت بۆ {name}؟",
  "wallet.pay.confirm_final":
    "بە کلیلەکەیانەوە قفڵ دەدرێت. دوای ناردن، ناتوانرێت وەربگیرێتەوە.",
  "wallet.pay.confirm_reclaimable":
    "تا ئەوان وەری نەگرن، دەتوانن لە بەشی چالاکییەکان وەری بگرنەوە.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "مۆڵەتی کامێرا",
  "wallet.scan.camera_purpose": "سکانکردنی ecash بە کۆدی QR",
  "wallet.scan.photo_label": "مۆڵەتی وێنەکان",
  "wallet.scan.photo_purpose": "خوێندنەوەی ecash لە وێنەی کۆدی QR",
  "wallet.scan.no_token": "هیچ تۆکنێکی ecash لەو وێنەیەدا نەدۆزرایەوە.",
  "wallet.scan.no_invoice":
    "هیچ داواکارییەکی Lightning لەو وێنەیەدا نەدۆزرایەوە.",
  "wallet.scan.unreadable": "نەتوانرا ئەو وێنەیە بخوێنرێتەوە.",
  "wallet.scan.camera_failed":
    "نەتوانرا کامێرا بکرێتەوە. ئەپەکانی تری کامێرا دابخەن و هەوڵ بدەنەوە.",
  "wallet.scan.close": "داخستنی سکانەر",
  "wallet.scan.on_device":
    "لەسەر ئەم ئامێرە دەخوێنرێتەوە؛ هیچ شتێک بۆ هیچ شوێنێک نانێردرێت.",
  "wallet.scan.aim_token": "کامێرا بەرەو کۆدێکی QR بگرن کە ecash لەخۆ دەگرێت.",
  "wallet.scan.aim_invoice":
    "کامێرا بەرەو کۆدێکی QR بگرن کە داواکارییەکی Lightning لەخۆ دەگرێت.",
  "wallet.scan.title_token": "سکانکردنی ecash",
  "wallet.scan.title_invoice": "سکانکردنی داواکاریی پارەدان",
  "wallet.scan.title_any": "سکانکردنی کۆدی QR",
  "wallet.scan.aim_any":
    "کامێرا بەرەو کۆدێکی QR بگرن کە تۆکن، داواکاریی پارەدان یان npub لەخۆ دەگرێت.",
  "wallet.scan.no_any":
    "هیچ تۆکن، داواکاریی پارەدان یان npub لەو وێنەیەدا نەدۆزرایەوە.",
  "wallet.scan.not_usable": "Airhop ناتوانێت لێرەدا ئەم کۆدە بەکاربهێنێت.",
  "wallet.scan.use_camera_a11y": "سکانکردن بە کامێرا",
  "wallet.scan.use_camera": "بەکارهێنانی کامێرا",
  "wallet.scan.pick_image_a11y": "خوێندنەوەی کۆدی QR لە وێنەیەکی پاشەکەوتکراو",
  "wallet.scan.pick_image": "هەڵبژاردن لە وێنەکان",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu چییە؟",
  "wallet.explain.intro":
    "Cashu جۆرێکە لە ecash بۆ بیتکۆین. تۆکن دەقێکە کە بۆ هەر کەسێک هەیبێت بەهای پارەی هەیە، و دەرکەرێکی دراو بێ ئەوەی ناوەڕۆکەکەی ببینێت واژۆی دەکات، بۆ ئەوەی نەزانێت کێ چی خەرج کردووە. هیچ هەژمارێک نییە، هیچ چوونەژوورەوەیەک نییە. Airhop هەرگیز پارەکەتان هەڵناگرێت: سکەکانتان لەسەر ئەم مۆبایلە هەن، و ئەو دەرکەرانەی دراو کە هەڵیاندەبژێرن دەریان دەکەن.",
  "wallet.explain.send": "ناردن",
  "wallet.explain.send_desc":
    "بڕێک دەکاتە تۆکنێک کە دەتوانن لە ڕێگەی بلووتووسەوە بیدەن بە هاوتایەکی نزیک، یان وەک دەق هاوبەشی بکەن. بێ ئینتەرنێت کار دەکات. سکەکان تەرخانکراو دەمێنن تا دڵنیا نەکەنەوە کە گەیشتووە.",
  "wallet.explain.receive": "وەرگرتن",
  "wallet.explain.receive_desc":
    "تۆکنێک بلکێنن بۆ زیادکردنی. ئەگەر ئۆنلاین بن، دەستبەجێ لە دەرکەری دراو ئاڵوگۆڕ دەکرێت، کە بە شێوەیەکی سەلمێنراو دەیکاتە هی ئێوە. ئەگەر ئۆفلاین بن، بە دڵنیانەکراوی هەڵدەگیرێت و کاتێک گەڕانەوە سەر ئینتەرنێت خۆکارانە لەگەڵ دەرکەری دراو دڵنیا دەکرێتەوە.",
  "wallet.explain.zap": "بەخشیش",
  "wallet.explain.zap_desc":
    "پارە دەدات بە ناسنامەیەکی Nostr. ئەگەر زانیاریی بەخشیشی NIP-61 بڵاو بکەنەوە، ecash بە کلیلەکەیانەوە قفڵ دەدرێت بۆ ئەوەی تەنها خۆیان بتوانن خەرجی بکەن. ئەگینا وەک پەیامێکی تایبەتی شفرەکراو دەنێردرێت. پێویستی بە ئینتەرنێتە.",
  "wallet.explain.add_mint": "زیادکردنی دەرکەری دراو",
  "wallet.explain.add_mint_desc":
    "ئەو دەرکەرەی دراو پاشەکەوت دەکات کە پارەی ecash ی ئێوە دەردەکات و دەیگۆڕێتەوە، و کلیلە گشتییەکانی هەڵدەگرێت بۆ ئەوەی تۆکنەکانی بێ ئینتەرنێت پشتڕاست بکرێنەوە. دەرکەرێکی دراو هەڵبژێرن کە متمانەتان پێی هەبێت بۆ ئەو باڵانسەی لای دادەنێن.",
  "wallet.explain.phrase": "وشەکانی گەڕاندنەوە",
  "wallet.explain.phrase_desc":
    "سکەکانتان لە دوازدە وشە دەردەهێنرێن کە جزدان لە سەرەتادا دروستیان دەکات، بۆیە مۆبایلێکی نوێ دەتوانێت باڵانسەکە دووبارە دروست بکاتەوە بە پرسیارکردن لە دەرکەرەکانی دراوتان کە کام سکەیان واژۆ کردووە. تا نەیانبینن و نەیاننووسنەوە، تەنها لەسەر ئەم مۆبایلە هەن.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "جزدان قفڵە",
  "wallet.err.mint_unreachable": "دەرکەری دراو بەردەست نییە",
  "wallet.err.tor_blocked": "ڕێگری لێ کراوە کاتێک Tor چالاکە",
  "wallet.err.insufficient": "باڵانس بەس نییە",
  "wallet.err.exact_amount": "ناتوانرێت ڕێک ئەو بڕە بنێردرێت",
  "wallet.err.no_mint": "دەرکەری دراو نییە",
  "wallet.err.mint_unsupported": "دەرکەری دراو ناتوانێت ئەوە بکات",
  "wallet.err.mint_refused": "دەرکەری دراو ڕەتی کردەوە",
  "wallet.err.unreadable": "تۆکن ناخوێنرێتەوە",
  "wallet.err.rejected": "تۆکن ڕەت کرایەوە",
  "wallet.err.already_spent": "پێشتر خەرج کراوە",
  "wallet.err.change_pending": "پارە درا، باقی چاوەڕوانە",
  "wallet.svc.mint_unreachable": "دەرکەری دراو بەردەست نەبوو.",
  "wallet.svc.mint_http_error":
    "دەرکەری دراو بە هەڵەیەک وەڵامی دایەوە (HTTP {status}).",
  "wallet.svc.tor_ios": "لە iOS، داواکان بۆ دەرکەری دراو لە ڕێگەی Tor ناڕۆن.",
  "wallet.svc.tor_ios_body":
    "لە iOS، Tor تەنها Nostr دەگرێتەوە، بۆیە ئەم داوایە بە ئینتەرنێتی ئاشکرادا دەگاتە دەرکەری دراو و ناونیشانی IP ی ئێوە بەم پارەیەوە دەبەستێتەوە. {setting} لە ڕێکخستنەکان چالاک بکەن، یان سەرەتا Tor ناچالاک بکەن. ناردن و وەرگرتنی ecash لە ڕێگەی مەشەوە هێشتا کار دەکات.",
  "wallet.svc.internet_off":
    "ئینتەرنێت ناچالاکە، بۆیە دەرکەری دراو بەردەست نییە.",
  "wallet.svc.internet_off_body":
    "{setting} لە ڕێکخستنەکان چالاک بکەن. ناردن و وەرگرتنی ecash لە نزیکەوە هێشتا کار دەکات.",
  "wallet.svc.keys_uncached":
    "کلیلەکانی ئەم دەرکەرەی دراو لەسەر ئەم ئامێرە پاشەکەوت نەکراون.",
  "wallet.svc.keys_uncached_body":
    "جارێک کاتێک ئۆنلاینن جزدانەکە بکەنەوە بۆ ئەوەی کلیلەکان بهێنرێن.",
  "wallet.svc.phrase_invalid": "ئەو وشانەی گەڕاندنەوە دروست نین.",
  "wallet.svc.phrase_invalid_body":
    "بپشکنن ئایا وشەیەک بە هەڵە نووسراوە یان کەمە. وشەکانی گەڕاندنەوە پشکنینێکی ناوخۆییان تێدایە، بۆیە تەنها یەک وشەی هەڵە هەمووی نادروست دەکات.",
  "wallet.svc.phrase_unreadable":
    "نەتوانرا وشەکانی گەڕاندنەوەتان لەسەر ئەم مۆبایلە بخوێنرێنەوە.",
  "wallet.svc.phrase_unreadable_body":
    "هیچ شتێک نەگۆڕا و هیچ وشەیەکی نوێ دروست نەکرا. کاتێک قفڵی مۆبایلەکە کرایەوە هەوڵ بدەنەوە. لەو ماوەیەدا پارەی ecash ی ئێوە هەر کار دەکات.",
  "wallet.svc.need_mint": "سەرەتا لانیکەم یەک دەرکەری دراو زیاد بکەن.",
  "wallet.svc.need_mint_body":
    "گەڕاندنەوە بەوە کار دەکات کە لە دەرکەرێکی دراو دەپرسێت کام سکەی بۆ ئێوە واژۆ کردووە، بۆیە پێویستە بزانێت لە کام دەرکەر بپرسێت.",
  "wallet.svc.restored": "لە وشەکانی گەڕاندنەوە گەڕێنرایەوە",
  "wallet.svc.storage_locked": "بیرگەی جزدان قفڵە.",
  "wallet.svc.storage_locked_body":
    "Airhop پارەی ecash ی ئێوە لە فایلێکی شفرەکراودا هەڵدەگرێت کە کلیلەکەی لە کلیلدانی ئامێرەکەدایە. قفڵی ئامێرەکە بکەنەوە و ئەپەکە دووبارە بکەنەوە.",
  "wallet.svc.bad_url": "ئەم ناونیشانی URL دروست نییە.",
  "wallet.svc.needs_https":
    "ناونیشانی دەرکەری دراو دەبێت بە https:// دەست پێ بکات.",
  "wallet.svc.refuse_http":
    "بەکارهێنانی دەرکەری دراو بە http، کە شفرە نەکراوە، ڕەت دەکرێتەوە.",
  "wallet.svc.refuse_http_body":
    "هەر کەسێک لەسەر ڕێڕەوی تۆڕەکە بێت دەتوانێت پارەکەتان بخوێنێتەوە یان دەستکاری بکات. دەرکەرێکی دراو بە https:// بەکاربهێنن.",
  "wallet.svc.mint_not_saved": "نەتوانرا دەرکەری دراو پاشەکەوت بکرێت.",
  "wallet.svc.unreadable_token": "ئەمە تۆکنێکی Cashu نییە کە بخوێنرێتەوە.",
  "wallet.svc.unreadable_token_body":
    "تۆکنەکان بە cashuA یان cashuB دەست پێ دەکەن. بپشکنن کە لە کاتی کۆپیکردندا هیچ بەشێکی نەبڕاوە.",
  "wallet.svc.keyset_unknown": "ئەم تۆکنە کلیلی نوێی دەرکەرەکەی بەکاردەهێنێت.",
  "wallet.svc.keyset_unknown_body":
    "ئێستا دەرکەری دراو بەردەست نییە بۆ هێنانیان. هیچ شتێک لەدەست نەچووە: کاتێک ئۆنلاین بوون دووبارە وەری بگرن.",
  "wallet.svc.keyset_rotated": "دەرکەری دراو تازە کلیلەکانی گۆڕیوە.",
  "wallet.svc.keyset_rotated_body":
    "پێش ئەوەی هیچ شتێک بجووڵێت داواکەی ڕەت کردەوە، بۆیە باڵانسەکەتان نەگۆڕاوە. دوای خولەکێک هەوڵ بدەنەوە.",
  "wallet.svc.wrong_mint":
    "ئەم تۆکنە لەلایەن ئەو دەرکەرەی دراوەوە واژۆ نەکراوە کە ناوی دەهێنێت.",
  "wallet.svc.wrong_mint_body":
    "واژۆی لانیکەم یەک سکە لەگەڵ کلیلەکانی دەرکەری دراو یەک ناگرێتەوە. هیچ شتێک زیاد نەکرا.",
  "wallet.svc.unit_mismatch":
    "سکەکانی ئەم تۆکنە بەو دراوە نین کە ناوی دەهێنێت.",
  "wallet.svc.unit_mismatch_body":
    "وەک {label} ناونراوە، بەڵام هەندێک لە سکەکانی بە {actual} دەرکراون. داوا لە نێرەر بکەن تۆکنێکی نوێتان بۆ بنێرێت. هیچ شتێک زیاد نەکرا.",
  "wallet.svc.locked_other": "ئەم سکانە بە جزدانی کەسێکی ترەوە قفڵ دراون.",
  "wallet.svc.locked_other_body":
    "تەنها ئەو کەسەی بۆی قفڵ دراون دەتوانێت وەریان بگرێت. هیچ شتێک زیاد نەکرا.",
  "wallet.svc.coins_refused":
    "دەرکەری دراو ئەم سکانەی ڕەت کردەوە، بۆیە چیتر هەژمار ناکرێن. تۆکنەکە لێرە هەڵدەگیرێت ئەگەر بتانەوێت بیگەڕێننەوە.",
  "wallet.svc.coins_unredeemable":
    "ئەم سکانە لەم دەرکەرەی دراو ناگۆڕدرێنەوە، بۆیە چیتر هەژمار ناکرێن. تۆکنەکە لێرە هەڵدەگیرێت ئەگەر بتانەوێت بیگەڕێننەوە.",
  "wallet.svc.reclaim_refused":
    "دەرکەری دراو سکەکانی ئەم ناردنەی وەرنەگرتەوە، بۆیە چیتر هەژمار ناکرێن. تۆکنەکەیان لێرە هەڵدەگیرێت بۆ کۆپیکردن.",
  "wallet.svc.locked_ours_offline": "ئەم پارەدانە بە جزدانەکەتانەوە قفڵ دراوە.",
  "wallet.svc.locked_ours_offline_body":
    "کاتێک ئۆنلاین بوون وەری بگرن. لەو ماوەیەدا کەسی تر ناتوانێت بیبات.",
  "wallet.svc.offline_cap":
    "بێ ئینتەرنێت، بڕی دڵنیانەکراو بۆ هەر دەرکەرێکی دراو سنووردارە بە {limit}.",
  "wallet.svc.offline_unchecked": "ئەم پارەیە بێ ئینتەرنێت ناپشکنرێت.",
  "wallet.svc.claim_online_body":
    "ئەمەیان کاتێک ئۆنلاین بوون وەربگرن، کە دەرکەری دراو دەتوانێت دڵنیای بکاتەوە.",
  "wallet.svc.already_spent": "ئەم پارەیە پێشتر خەرج کراوە.",
  "wallet.svc.already_spent_body":
    "ئەو کەسەی ئەم تۆکنەی ناردووە یەکەمجار خۆی گۆڕیویەتەوە، یان هەمان تۆکنی بۆ کەسێکی تر ناردووە.",
  "wallet.svc.amount_positive": "بڕێک لە سفر زیاتر بنووسن.",
  "wallet.svc.coins_raced": "ئەو سکانە تازە لە پارەدانێکی تردا بەکارهێنران.",
  "wallet.svc.coins_raced_body":
    "هیچ شتێک کەم نەکراوەتەوە. هەوڵ بدەنەوە و جزدان کۆمەڵێکی تری سکە هەڵدەبژێرێت.",
  "wallet.svc.no_ecash": "هێشتا هیچ ecash نییە.",
  "wallet.svc.no_ecash_body":
    "دەرکەرێکی دراو زیاد بکەن و لە ڕێگەی Lightning پڕی بکەنەوە، یان تۆکنێک لە کەسێک وەربگرن.",
  "wallet.svc.split_across_mints":
    "باڵانسەکەتان بەسەر چەند دەرکەرێکی دراودا دابەش بووە.",
  "wallet.svc.mint_says_spent":
    "دەرکەری دراو ڕایگەیاند کە ئەم پارەیە پێشتر خەرج کراوە.",
  "wallet.svc.issue_against_invoice":
    "دەرکردنی ecash لە بەرامبەر داواکارییەکی Lightning",
  "wallet.svc.pay_invoice": "پارەدانی داواکارییەکی Lightning",
  "wallet.svc.unknown_deposit": "پڕکردنەوەی نەناسراو.",
  "wallet.svc.invoice_expired_before":
    "داواکارییەکە پێش ئەوەی پارەکەی بدرێت بەسەرچوو.",
  "wallet.svc.invoice_expired": "ئەو داواکارییە بەسەرچووە.",
  "wallet.svc.invoice_unpaid": "هێشتا پارەی داواکارییەکە نەدراوە.",
  "wallet.svc.payment_unknown_after":
    "{reason} دۆخی پارەدان نەزانراوە؛ لە نوێکردنەوەی داهاتوودا دووبارە دەپشکنرێتەوە.",
  "wallet.svc.melt_change_pending": "پارەی داواکارییەکەتان درا.",
  "wallet.svc.melt_change_pending_body":
    "دەرکەری دراو هێشتا کرێی ڕێڕەوی بەکارنەهاتووی نەگەڕاندووەتەوە. لە نوێکردنەوەی داهاتوودا خۆکارانە وەردەگیرێت، و لەو ماوەیەدا هیچ شتێک لەدەست ناچێت.",
  "wallet.svc.mint_did_not_pay":
    "دەرکەری دراو پارەی ئەم داواکارییەی نەدا. باڵانسەکەتان نەگۆڕاوە.",
  "wallet.svc.not_an_invoice": "ئەوە داواکارییەکی Lightning نییە.",
  "wallet.svc.not_an_invoice_body":
    "داواکارییەکی bolt11 بلکێنن کە بە lnbc دەست پێ دەکات.",
  "wallet.svc.insufficient_for_invoice": "باڵانس بۆ ئەم داواکارییە بەس نییە.",
  "wallet.svc.coins_raced_invoice_body":
    "هیچ شتێک کەم نەکراوەتەوە و پارەی داواکارییەکە نەدرا. هەوڵ بدەنەوە.",
  "wallet.svc.same_mint": "دەرکەرێکی دراوی تر وەک شوێنی مەبەست هەڵبژێرن.",
  "wallet.svc.same_mint_body":
    "سەرچاوە و شوێنی مەبەست هەمان دەرکەری دراون، بۆیە هیچ شتێک نییە بۆ گواستنەوە.",
  "wallet.svc.quote_failed_retried":
    "وەرگرتنی نرخ سەرنەکەوت، کۆکردنەوە دووبارە کرایەوە",
  "wallet.svc.amount_unfit_retried": "بڕەکە نەگونجا، کۆکردنەوە دووبارە کرایەوە",
  "wallet.svc.cannot_size": "نەتوانرا قەبارەی ئەم گواستنەوەیە دیاری بکرێت.",
  "wallet.svc.insufficient_at_mint": "باڵانس لە {mint} بەس نییە.",
  "wallet.svc.inexact_title":
    "سکەکانتان بێ ئینتەرنێت ناتوانن ڕێک {amount} {unit} پێک بهێنن.",
  "wallet.svc.inexact_detail":
    "بچووکترین تۆکنێک کە دەتوانن بینێرن بریتییە لە {spend} {unit}. بێ ئینتەرنێت باقی ناگەڕێتەوە، بۆیە بڕی زیادەی {extra} {unit} دەچێت بۆ وەرگر.",
  "wallet.svc.spend_changed":
    "ئەم ناردنە ئێستا {spend} {unit} دەبات، زیاتر لەوەی ڕازی بوون پێی.",
  "wallet.svc.spend_changed_body":
    "سکەکانتان گۆڕان لە کاتێکدا بڕیارتان دەدا. هیچ شتێک نەنێردرا. هەوڵ بدەنەوە بۆ بینینی بڕە نوێیەکە.",
  "wallet.svc.no_single_mint":
    "هیچ دەرکەرێکی دراو بە تەنها خاوەنی {amount} {unit} نییە. پارەی ecash لە دەرکەرە جیاوازەکانەوە ناتوانرێت لە یەک تۆکندا کۆ بکرێتەوە: سەرەتا لە یەک دەرکەری دراودا کۆی بکەنەوە، یان بە بڕی جیا بینێرن.",
  "wallet.svc.have_tried_send":
    "هەوڵتان دا {amount} بنێرن، بەڵام لە باڵانسەکەتاندا {total} {unit} هەیە.",
  "wallet.svc.invoice_needs":
    "ئەم داواکارییە پێویستی بە {total} {unit} هەیە لەگەڵ بڕی تەرخانکراوی ڕێڕەو، و لە باڵانسەکەتاندا {balance} هەیە.",
  "wallet.svc.nothing_to_move": "لە {mint} هیچ {unit} نییە بۆ گواستنەوە.",
  "wallet.svc.consolidate_memo": "کۆکردنەوە لە {mint}",
  "wallet.svc.cannot_size_detail":
    "دوای کرێی ڕێڕەوی Lightning، {from} ناتوانێت بڕێکی بەسوود بگوازێتەوە بۆ {to}. لەبری ئەوە هەوڵ بدەن بڕێکی دیاریکراوی بچووکتر بگوازنەوە.",
  "wallet.svc.mint_cannot": "{mint} پشتگیری لە {action} ناکات.",
  "wallet.svc.no_nut":
    "دەرکەری دراو ڕانەگەیاندووە کە پشتگیری لە NUT-{nut} دەکات.",
  "wallet.svc.unknown_mint":
    "ئەو پارەدانە ناوی دەرکەرێکی دراو دەهێنێت کە بەکاری ناهێنن.",
  "wallet.svc.unknown_mint_body":
    "ئەگەر متمانەتان پێیەتی، سەرەتا خۆتان ئەو دەرکەرەی دراو زیاد بکەن؛ هیچ شتێک لە دەرکەرێکی دراو کە هەڵتان نەبژاردبێت ناگۆڕدرێتەوە.",
  "wallet.svc.locked_undelivered":
    "بە کلیلەکەیانەوە قفڵ دراوە بەڵام هێشتا نەگەیشتووە. تۆکنەکە لەم مامەڵەیەوە هاوبەش بکەن بۆ تەواوکردنی.",
  "wallet.svc.swap_lost":
    "دەرکەری دراو هەرگیز ئەم ئاڵوگۆڕەی تەواو نەکرد، بۆیە هیچ شتێک لە بەرامبەریدا دەرنەکرا.",
  "wallet.svc.mint_lost":
    "دەرکەری دراو ئەم پڕکردنەوەیەی دەرکرد، بەڵام نەتوانرا سکەکانی دووبارە دروست بکرێنەوە. گەڕاندنەوە لە وشەکانی گەڕاندنەوەتان دەیانگەڕێنێتەوە.",
  "wallet.svc.swap_unreadable":
    "ئەم ئاڵوگۆڕە بە شێوەیەک پاشەکەوت کراوە کە ئەم وەشانە ناتوانێت دووبارەی بکاتەوە.",
  "wallet.svc.lock_in_doubt":
    "لەوانەیە ئەم پارەدانە ئەنجام درابێت، لەوانەشە نا.",
  "wallet.svc.lock_in_doubt_body":
    "هیچ شتێکی تر نەنێردرا. سکەکان ڕاگیراون تا دەرکەری دراو ئەنجامەکە دڵنیا نەکاتەوە. ئەگەر ئەنجام درابوو، تۆکنە قفڵدراوەکە لە بەشی چالاکییەکان دەردەکەوێت بۆ ئەوەی بیدەن. ئەگەر نا، سکەکان دەگەڕێنەوە.",
  "wallet.svc.send_spent_by_swap":
    "ئەم سکانە پێش ئەوەی ئەم تۆکنە وەربگیرێت ئاڵوگۆڕ کران و گەڕانەوە ناو جزدانەکەتان، بۆیە چیتر ناتوانرێت وەربگیرێت. بەهاکەی لە باڵانسەکەتاندایە.",
  "wallet.svc.payment_in_doubt_body":
    "سکەکان ڕاگیراون تا دەرکەری دراو ئەنجامەکە دڵنیا نەکاتەوە، کە لە نوێکردنەوەی داهاتوودا دووبارە دەپشکنرێتەوە. تا ئەو کاتە دووبارە پارەی ئەم داواکارییە مەدەن.",
  "wallet.svc.mint_removed":
    "ئەم دەرکەرەی دراوتان لابرد، بۆیە ئەمە چیتر بەدواداچوونی بۆ ناکرێت.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "پشتڕاستکراوە بە QR",
  "contacts.qr.keys_unverified": "کلیلەکان وەرگیران، پشتڕاست نەکراونەتەوە",
  "contacts.qr.not_verified": "هێشتا پشتڕاست نەکراوەتەوە",
  "contacts.qr.message": "ناردنی پەیام",
  "contacts.qr.add": "زیادکردنی پەیوەندی",
  "contacts.qr.scan_title": "سکانکردنی کۆدی QR",
  "contacts.qr.aim": "کامێراکەتان بەرەو کۆدەکەیان بگرن",
  "contacts.qr.add_desc": "بگەنە کەسێک کە لە مەشدا لە نزیکتان نییە.",
  "contacts.qr.peer_id_hint":
    "ناسێنەری هاوتا 16 پیتە. کۆدی پەیوەندی بە airhop: دەست پێ دەکات.",
  "contacts.qr.or_scan": "یان کۆدی QR ی ئەوان سکان بکەن",
  "contacts.qr.trust_note":
    "تەنها کۆدێکی QR کە بە کامێراکەتان سکانی بکەن کلیلەکەیان پشتڕاست دەکاتەوە. کۆدێکی لکێنراو کلیلەکانیان لەخۆ دەگرێت بەڵام بەڵگە نییە کە لە خۆیانەوە هاتووە.",
  "contacts.qr.peer_id": "ناسێنەری هاوتا یان کۆدی پەیوەندی",
  "contacts.qr.peer_id_placeholder": "ناسێنەر یان کۆدی پەیوەندی بلکێنن",
  "contacts.qr.scan_camera_a11y": "سکانکردنی کۆدی QR بە کامێرا",
  "contacts.qr.scan_camera_desc": "کامێراکەتان بەکاربهێنن",
  "contacts.qr.upload_a11y": "بارکردنی وێنەی کۆدی QR لە گەلەریی وێنە",
  "contacts.qr.upload": "بارکردن لە گەلەریی وێنە",
  "contacts.qr.upload_desc": "وێنەیەکی پاشەکەوتکراوی کۆدی QR هەڵبژێرن",
  "contacts.qr.scan_a11y": "زیادکردنی پەیوەندی بە سکانکردنی کۆدی QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "ناسێنەرێکی هاوتای 16 پیتی، بەستەرێکی airhop://peer/… یان کۆدێکی پەیوەندی بلکێنن.",
  "contacts.scan.camera_label": "مۆڵەتی کامێرا",
  "contacts.scan.camera_purpose": "سکانکردنی کۆدی QR بۆ زیادکردنی پەیوەندی",
  "contacts.scan.camera_needed":
    "بۆ سکانکردن پێویستە مۆڵەتی کامێرا بدەن. هێشتا دەتوانن بە ناسێنەری هاوتا زیادی بکەن.",
  "contacts.scan.camera_failed":
    "نەتوانرا کامێرا بکرێتەوە. ئەپەکانی تری کامێرا دابخەن و هەوڵ بدەنەوە.",
  "contacts.scan.photo_label": "مۆڵەتی وێنەکان",
  "contacts.scan.photo_purpose": "سکانکردنی کۆدێکی QR کە پاشەکەوتتان کردووە",
  "contacts.scan.photo_needed":
    "بۆ هەڵبژاردنی وێنە پێویستە مۆڵەتی وێنەکان بدەن. هێشتا دەتوانن بە ناسێنەری هاوتا زیادی بکەن.",
  "contacts.scan.no_qr":
    "لەو وێنەیەدا هیچ کۆدێکی QR نەدۆزرایەوە کە هی Airhop بێت.",
  "contacts.scan.unreadable": "نەتوانرا کۆدی QR لەو وێنەیە بخوێنرێتەوە.",
  "contacts.scan.bitchat_expired":
    "ئەو کۆدەی bitchat بەسەرچووە. داوایان لێ بکەن دووبارە کۆدی QR ی خۆیان بکەنەوە.",
  "contacts.scan.tampered":
    "ئەم کۆدە نادروستە: کلیلەکانی دروست دەرناچن. لەوانەیە دەستکاری کرابێت.",
  "contacts.scan.key_conflict":
    "پێشتر کلیلێکی جیاوازتان بۆ ئەو کەسە هەیە، بۆیە هیچ شتێک نەگۆڕا. بۆ گۆڕینی، کۆدەکەیان ڕووبەڕوو سکان بکەن.",
  "contacts.scan.already_added": "پێشتر لە پەیوەندییەکانتاندایە",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "چاوەڕێی مۆڵەتی کامێرا…",
  "contacts.verify.camera_off": "کامێرا ناچالاکە",
  "contacts.verify.open_settings": "کردنەوەی ڕێکخستنەکان",
  "contacts.verify.verified": "پشتڕاستکراوە",
  "contacts.verify.different": "پەیوەندییەکی جیاواز",
  "contacts.verify.scan_again": "دووبارە سکانکردن",
  "contacts.verify.failed": "نەتوانرا پشتڕاست بکرێتەوە",
  "contacts.verify.done": "تەواو",
  "contacts.verify.title": "پشتڕاستکردنەوەی {name}",
  "contacts.verify.aim": "کامێراکەتان بەرەو کۆدەکەیان بگرن",
  "contacts.verify.camera_off_body":
    "بۆ پشتڕاستکردنەوە بە QR، مۆڵەتی کامێرا لە ڕێکخستنەکان چالاک بکەن.",
  "contacts.verify.match_body":
    "کلیلی {name} یەک دەگرێتەوە. دەتوانن متمانە بەم پەیوەندییە بکەن.",
  "contacts.verify.different_body":
    "ئەم کۆدە هی کەسێکی ترە. داوا لە {name} بکەن کۆدی خۆی پیشان بدات.",
  "contacts.verify.tampered_body":
    "وا دیارە دەستکاریی ئەم کۆدە کراوە: کلیلەکانی دروست دەرناچن.",
  "contacts.verify.choose_title": "دەتانەوێت چۆن بپشکنن؟",
  "contacts.verify.choose_body":
    "هەردووکیان دڵنیا دەکەنەوە کە بەڕاستی {name} خاوەنی کلیلەکانی سەر ئەم مۆبایلەیە.",
  "contacts.verify.method_scan": "سکانکردنی کۆدەکەیان",
  "contacts.verify.method_scan_sub": "لێرە لەگەڵتانن",
  "contacts.verify.method_compare": "بەراوردکردنی کۆد",
  "contacts.verify.method_compare_sub": "بە تەلەفۆن بۆ یەکتر بخوێننەوە",
  "contacts.verify.no_keys":
    "هێشتا هیچ کلیلێک بۆ ئەم پەیوەندییە نییە. پەیامیان بۆ بنێرن، یان کاتێک یەکتان بینی کۆدەکەیان سکان بکەن.",
  "contacts.verify.compare_title": "ئەمانە بۆ یەکتر بخوێننەوە",
  "contacts.verify.compare_body":
    "کۆدەکەی خۆتان بۆ {name} بخوێننەوە تا لەسەر مۆبایلەکەی خۆی بیپشکنێت. پاشان ئەو کۆدەی ئەو دەیخوێنێتەوە لەگەڵ کۆدەکەی ئەو لێرە بەراورد بکەن. هەریەکەتان لەسەر مۆبایلی خۆی ئەوی تر وەک پشتڕاستکراو دیاری دەکات. bitchat ئەم جۆرە وشانە پیشان نادات، بۆیە لەبری ئەوە کۆدەکەی سکان بکەن.",
  "contacts.verify.your_code": "کۆدی ئێوە",
  "contacts.verify.their_code": "کۆدی ئەوان",
  "contacts.verify.codes_match": "کۆدەکەیان یەک دەگرێتەوە",
  "contacts.verify.codes_differ": "کۆدەکەیان یەک ناگرێتەوە",
  "contacts.verify.codes_differ_body":
    "لەوانەیە کلیلەکانی سەر ئەم مۆبایلە هی {name} نەبن. پێش ئەوەی متمانە بەم چاتە بکەن، کۆدەکەی ڕووبەڕوو سکان بکەن.",
  "contacts.verify.compared_body":
    "ئەو کۆدەی {name} خوێندییەوە یەک دەگرێتەوە، بۆیە لەسەر ئەم مۆبایلە پشتڕاست کرایەوە. ئەویش لەسەر مۆبایلەکەی خۆی ئێوە وەک پشتڕاستکراو دیاری دەکات.",

  // ---- Settings: shared chrome ----
  "settings.back": "گەڕانەوە",
  "settings.opens_externally": "{label}، لە دەرەوەی ئەپەکە دەکرێتەوە",
  "settings.share_peer_id": "هاوبەشکردنی ناسێنەری هاوتای ئێوە",
  "settings.share_id_short": "هاوبەشکردنی ناسێنەر",
  "settings.share_app": "هاوبەشکردنی ئەپی Airhop",
  "settings.share_app_short": "هاوبەشکردنی ئەپ",
  "settings.share_app_dialog": "داگرتنی Airhop",
  "settings.share_app_unsupported": "ئەم دامەزراندنە هاوبەش ناکرێت",
  "settings.share_app_unsupported_body":
    "ئەم کۆپییەی Airhop لە چەند بەشێکدا دامەزراوە و ناتوانرێت وەک یەک فایل هاوبەش بکرێت. لەبری ئەوە، وەشانی تاکە فایل لە GitHub Releases دابگرن.",
  "settings.peer_id_sheet.title": "ناسێنەری هاوتای ئێوە",
  "settings.peer_id_sheet.copy": "کۆپیکردنی ناسێنەری هاوتا",
  "settings.peer_id_sheet.note":
    "ئەمە تەنها کاتێک کار دەکات کە هەردووکتان لە مەودای بلووتووسدا بن. بۆ ئەوەی کەسێک لە هەر شوێنێکەوە پەیامتان بۆ بنێرێت، لەبری ئەوە کۆدی QR ی ئێوە هاوبەش بکەن.",

  // ---- Settings: search ----
  "settings.search.placeholder": "گەڕان لە ڕێکخستنەکان…",
  "settings.search.a11y": "گەڕان لە ڕێکخستنەکان",
  "settings.search.close": "داخستنی گەڕان",
  "settings.search.clear": "پاککردنەوەی گەڕان",
  "settings.search.hint":
    "هەر ڕێکخستنێک بە ناوەکەی بدۆزنەوە، لە هەر شوێنێک بێت.",
  "settings.search.no_results": "هیچ ڕێکخستنێک لەگەڵ «{query}» ناگونجێت",

  // ---- Settings: hub rows ----
  "settings.section.general": "گشتی",
  "settings.section.general_desc":
    "تایبەتمەندییە هەڵبژاردەکان، هەڵوەشاندنەوەی ناردن، میدیا، ڕێکخستنەوە",
  "settings.section.privacy": "تایبەتێتی و پاراستن",
  "settings.section.privacy_desc":
    "قفڵی ئەپ، ئاگادارکردنەوەکان، هاوتا بلۆککراوەکان",
  "settings.section.network": "تۆڕ و سێرڤەرەکان",
  "settings.section.network_desc":
    "ئینتەرنێتی یەدەگ، سێرڤەرەکانی Nostr، گونجان لەگەڵ bitchat",
  "settings.section.storage": "بیرگە و داتا",
  "settings.section.storage_desc": "بەکارهێنان و کاش",
  "settings.section.permissions": "مۆڵەتەکان",
  "settings.section.permissions_desc":
    "بلووتووس، شوێن، ئاگادارکردنەوەکان، کامێرا، مایکرۆفۆن",
  "settings.section.diagnostics": "دەستنیشانکردن",
  "settings.section.diagnostics_desc": "دۆخی پەیوەستبوون و ئامێرە نزیکەکان",
  "settings.section.appearance": "دیمەن",
  "settings.section.appearance_desc": "ڕووکار و زمان",
  "settings.section.help": "یارمەتی و ڕاوبۆچوون",
  "settings.section.help_desc":
    "پەیوەندیکردن بە ئێمە، ڕاپۆرتکردنی هەڵە، یان خوێندنەوەی پرسیارە باوەکان",
  "settings.section.support": "پشتگیری",
  "settings.section.support_desc": "یارمەتی بدەن گەشەپێدان بەردەوام بێت",
  "settings.section.about": "دەربارە",
  "settings.section.about_desc": "وەشان، گۆڕانکارییەکان و کۆدی سەرچاوە",

  // ---- Settings: group headings ----
  "settings.group.messages": "پەیامەکان",
  "settings.group.media": "میدیا",
  "settings.group.reset": "ڕێکخستنەوە",
  "settings.group.always_on": "هەمیشە چالاک",
  "settings.group.lock": "قفڵی ئەپ",
  "settings.group.notifications": "ئاگادارکردنەوەکان",
  "settings.group.blocked": "بلۆککراوەکان",
  "settings.group.internet": "ئینتەرنێت",
  "settings.group.local": "ناوخۆیی",
  "settings.group.transports": "ڕێگاکانی پەیوەستبوون",
  "settings.group.nearby": "نزیک",
  "settings.group.sync": "هاوکاتکردن",
  "settings.group.theme": "ڕووکار",
  "settings.group.language": "زمان",

  // ---- Settings: general ----
  "settings.general.undo": "هەڵوەشاندنەوەی ناردن",
  "settings.general.undo_a11y": "هەڵوەشاندنەوەی ناردن: {value}",
  "settings.general.quality_a11y": "دانانی کوالیتیی ناردن بە {value}",
  "settings.general.undo_desc":
    "پەیامی نێردراو بۆ ماوەیەکی کورت ڕادەگیرێت تا بتوانن پێش ئەوەی بڕوات بیگەڕێننەوە",
  "settings.general.undo_off_desc": "ناردنی دەستبەجێ، بێ هەڵوەشاندنەوە",
  "settings.general.undo_2": "2 چرکە",
  "settings.general.undo_2_desc": "دەرفەتێکی خێرا بۆ گەڕاندنەوەی",
  "settings.general.undo_10": "10 چرکە",
  "settings.general.undo_10_desc": "درێژترین ماوە",
  "settings.general.quality": "کوالیتیی ناردن",
  "settings.general.quality_desc":
    "بۆ ئەو وێنانەیە کە لە کامێرا یان گەلەریی وێنەکانتانەوە دەنێردرێن. لە هەردوو حاڵەتدا هەموو وێنەیەک بۆ مەش دەگونجێنرێت.",
  "settings.general.quality_low": "نزم",
  "settings.general.quality_low_desc": "بچووکترین وێنە، خێراترین ناردن",
  "settings.general.quality_medium": "مامناوەند",
  "settings.general.quality_medium_desc": "هاوسەنگی لە نێوان وردەکاری و خێرایی",
  "settings.general.quality_high": "بەرز",
  "settings.general.quality_high_desc": "زۆرترین وردەکاری دەپارێزێت",
  "settings.general.show_media": "پیشاندانی خۆکاری میدیا",
  "settings.general.show_media_desc":
    "وێنە و ڤیدیۆکان لە چاتەکەدا دەردەکەون، یان تا دەستیان لێ نەدەن شاراوە دەمێننەوە",
  "settings.general.spam_filter": "فلتەری سپام",
  "settings.general.spam_filter_desc":
    "پەیامە گشتییەکانی ئەو کەسانە دەشارێتەوە کە زۆر خێرا دەنووسن، خۆیان دووبارە دەکەنەوە یان بەستەری زۆر دەنێرن. پەیامە تایبەتەکان هەرگیز فلتەر ناکرێن.",
  "settings.general.reset": "ڕێکخستنەوەی ڕێکخستنەکان",
  "settings.general.media_retention": "ماوەی هێشتنەوەی میدیا",
  "settings.general.media_retention_desc":
    "وێنە، ڤیدیۆ، پەیامی دەنگی و فایلەکان دوای ماوەی هەڵبژێردراو دەسڕدرێنەوە",
  "settings.general.media_retention_sheet":
    "هەڵیبژێرن میدیا تا کەی لەسەر ئەم ئامێرە بمێنێتەوە. میدیای سڕاوە ناتوانرێت بگەڕێندرێتەوە.",
  "settings.general.retention_7_desc":
    "کەمترین شت بەجێ دەهێڵێت. باشترینە ئەگەر خودی مۆبایلەکە مەترسی بێت.",
  "settings.general.retention_14_desc":
    "حاڵەتێکی ناوەند بۆ هەفتەیەک یان دوو هەفتە دوور لە هێڵ.",
  "settings.general.retention_30_desc":
    "گفتوگۆکان بۆ درێژترین ماوە دەخوێندرێنەوە، و زۆرترین شتیش لەسەر ئامێرەکە دەمێنێتەوە.",
  "settings.general.message_retention": "پەیامە خۆسڕەوەکان",
  "settings.general.message_retention_default":
    "ماوەی بنەڕەتی بۆ چاتە نوێیەکان",
  "settings.general.message_retention_default_desc":
    "بۆ چاتە تایبەتە نوێیەکان، و بۆ ژوور، کەناڵ و گرووپەکان لەسەر ئەم مۆبایلە",
  "settings.general.message_retention_default_sheet":
    "چاتە تایبەتە نوێیەکان بەم ماوەیە دەست پێ دەکەن، و هەر کام لە دوو کەسەکە دەتوانێت لەناو چاتەکەدا بیگۆڕێت. ژوور، کەناڵ و گرووپەکان تەنها لەسەر ئەم مۆبایلە پەیڕەوی دەکەن، و لە کاتی گەیشتنی هەر پەیامێکەوە دەژمێردرێت. ناتوانرێت ڕێگە لە وێنەگرتنی شاشە بگیرێت، و ئەو پارانەی لە چاتێکی تایبەتدا بۆتان نێردراون دەمێننەوە تا وەریان دەگرن.",
  "settings.general.message_retention_off_desc":
    "پەیامەکان دەمێننەوە تا چاتەکە پاک دەکەنەوە یان جێی دەهێڵن",
  "settings.general.message_retention_1_desc":
    "کەمترین شت بەجێ دەهێڵێت، ئەگەر خودی مۆبایلەکە مەترسی بێت",
  "settings.general.message_retention_7_desc":
    "هەفتەیەک بۆ خوێندنەوە، پاشان نامێنن",
  "settings.general.message_retention_30_desc":
    "گفتوگۆکان بۆ درێژترین ماوە دەخوێندرێنەوە",
  "settings.general.message_retention_confirm_title":
    "پەیامە کۆنترەکان بسڕدرێنەوە؟",
  "settings.general.message_retention_confirm_1":
    "ئەو پەیامانەی لە 1 ڕۆژ کۆنترن لە ژوور، کەناڵ، گرووپ و ئەو چاتانەی لە کەناڵێکی شوێنەوە دەستیان پێکردووە، ئێستا لەگەڵ میدیاکانیان لەم مۆبایلە دەسڕدرێنەوە. چاتە تایبەتەکانی تر ماوەی خۆیان دەپارێزن. ناتوانرێت ئەم کارە بگەڕێندرێتەوە.",
  "settings.general.message_retention_confirm_7":
    "ئەو پەیامانەی لە 7 ڕۆژ کۆنترن لە ژوور، کەناڵ، گرووپ و ئەو چاتانەی لە کەناڵێکی شوێنەوە دەستیان پێکردووە، ئێستا لەگەڵ میدیاکانیان لەم مۆبایلە دەسڕدرێنەوە. چاتە تایبەتەکانی تر ماوەی خۆیان دەپارێزن. ناتوانرێت ئەم کارە بگەڕێندرێتەوە.",
  "settings.general.message_retention_confirm_30":
    "ئەو پەیامانەی لە 30 ڕۆژ کۆنترن لە ژوور، کەناڵ، گرووپ و ئەو چاتانەی لە کەناڵێکی شوێنەوە دەستیان پێکردووە، ئێستا لەگەڵ میدیاکانیان لەم مۆبایلە دەسڕدرێنەوە. چاتە تایبەتەکانی تر ماوەی خۆیان دەپارێزن. ناتوانرێت ئەم کارە بگەڕێندرێتەوە.",
  "settings.general.reset_desc":
    "هەڵبژاردەکان دەگەڕێنێتەوە بۆ بنەڕەت، و ناسنامە، پەیامەکان، پەیوەندییەکان و جزدانەکەتان وەک خۆیان دەمێننەوە",
  "settings.general.reset_title": "ڕێکخستنەکان ڕێک بخرێنەوە؟",
  "settings.general.reset_body":
    "هەڵبژاردەکان دەگەڕێنەوە بۆ بنەڕەت، لەوانە دیمەن، زمان، ئاگادارکردنەوەکان، هەڵوەشاندنەوەی ناردن و پەیوەستبوون (دەروازە، پردی مەش، سێرڤەرەکان). قفڵی ئەپ، ماوەی هێشتنەوەی پەیام و میدیا، سویچی ئینتەرنێت، Tor و پردەکانی، و دۆخەکەتان وەک خۆیان دەمێننەوە. ناسنامە، پەیامەکان، پەیوەندییەکان و جزدانەکەتان دەستکاری ناکرێن.",
  "settings.general.reset_confirm": "ڕێکخستنەوە",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "پاراستنی پەیامە پێشووەکان",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet بۆ چاتە تایبەتەکان هەمیشە چالاکە",
  "settings.security.signed_packets": "پاکێتی واژۆکراو",
  "settings.security.signed_packets_desc":
    "هەموو پاکێتێک بە Ed25519 واژۆ کراوە",
  "settings.security.hide_previews": "شاردنەوەی پێشبینینی ئاگادارکردنەوەکان",
  "settings.security.hide_previews_desc":
    "نێرەر و پەیامەکە لە شاشەی قفڵ دوور دەخاتەوە، کە بەبێ کردنەوەی قفڵ پیشانیان دەدات",
  "settings.security.ring_alerts": "ئاگادارکردنەوەی زەنگ",
  "settings.security.ring_alerts_desc":
    "سویچی سەرەکیی زەنگ. کە ناچالاک بێت، هەموو زەنگێک بەیەکجار ڕەت دەکاتەوە، بێ گوێدانە ئەو مۆڵەتانەی بە پەیوەندییەکانتان داوە.",
  "settings.security.background_notice": "ئاگادارکردنەوەی پاشبنەما",
  "settings.security.background_notice_desc":
    "بێدەنگی بکەن یان بیشارنەوە. ئاگادارکردنەوەی پەیامەکان چالاک دەمێنن.",
  "settings.security.no_blocked": "هیچ هاوتایەکی بلۆککراو نییە",
  "settings.security.no_blocked_desc":
    "هاوتا بلۆککراوەکان ناتوانن پەیامتان بۆ بنێرن یان لە تابی مەش دەربکەون",
  "settings.security.unblock_title": "لابردنی بلۆکی ئەم هاوتایە",
  "settings.security.unblock": "لابردنی بلۆک",
  "settings.security.unblock_peer": "لابردنی بلۆکی {name}",
  "settings.security.unblock_body":
    "{name} دەتوانێت دیسان پەیامتان بۆ بنێرێت و کاتێک نزیک بێت دووبارە لە تابی مەش دەردەکەوێتەوە.",
  "settings.security.app_lock": "قفڵکردنی Airhop",
  "settings.security.app_lock_desc":
    "بۆ کردنەوەی Airhop داوای قفڵی شاشەی مۆبایلەکەتان (Face ID، پەنجەمۆر یان کۆدی نهێنی) دەکات. ئەگەر هەر کاتێک قفڵی شاشە لابرا، ئەمە خۆی ناچالاک دەبێت لەبری ئەوەی ڕێگەتان لێ بگرێت بیکەنەوە.",
  "settings.security.app_lock_auth_prompt":
    "بۆ چالاککردنی قفڵی ئەپ، دڵنیای بکەنەوە کە خۆتانن",
  "settings.security.app_lock_after": "قفڵکردنی خۆکار",
  "settings.security.app_lock_after_desc":
    "Airhop چەند دەتوانێت لە پاشبنەمادا بمێنێتەوە پێش ئەوەی دیسان داوا بکاتەوە.",
  "settings.security.lock_immediately": "دەستبەجێ",
  "settings.security.lock_after_1m": "دوای 1 خولەک",
  "settings.security.lock_after_5m": "دوای 5 خولەک",
  "settings.security.lock_after_30m": "دوای 30 خولەک",
  "settings.security.app_lock_no_screen_lock": "سەرەتا قفڵی شاشە دابنێن",
  "settings.security.app_lock_no_screen_lock_body":
    "قفڵی ئەپ بە قفڵی شاشەی خودی مۆبایلەکەتان Airhop دەکاتەوە، و ئەم مۆبایلە هیچی نییە. لە ڕێکخستنەکانی مۆبایلەکەدا کۆدی نهێنی، PIN یان نەخشەی قفڵ زیاد بکەن، پاشان ئەمە چالاک بکەن.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ئینتەرنێتی یەدەگ",
  "settings.network.internet_desc":
    "کاتێک هاوتاکانی مەش لە مەودادا نین، لە ڕێگەی سێرڤەرەکانی Nostr بەردەوام دەبێت",
  "settings.network.internet_off_title": "ئینتەرنێت ناچالاک بکرێت؟",
  "settings.network.internet_off_body":
    "Airhop تەنها لەسەر بلووتووس کار دەکات. ئیتر بە هیچ سێرڤەرێکی Nostr پەیوەست نابێت، و Tor، دەروازەی ئینتەرنێت و پردی مەش ڕادەگیرێن تا ئینتەرنێت دووبارە چالاک دەبێتەوە. چاتی بلووتووسی نزیک بەردەوام کار دەکات.",
  "settings.network.turn_off": "ناچالاککردن",
  "settings.network.discovery": "دۆزینەوەی سێرڤەری ناوچەیی",
  "settings.network.discovery_desc":
    "هەڵبژاردنی خۆکاری نزیکترین سێرڤەرەکان بۆ خانەیەکی شوێن لە نێوان 300+ سێرڤەری بڵاو",
  "settings.network.discovery_needs_relay": "سەرەتا سێرڤەرێک زیاد بکەن",
  "settings.network.discovery_needs_relay_body":
    "دۆزینەوەی خۆکار ئەوەیە کە Airhop ئاراستەی نزیکترین سێرڤەرەکان دەکات. ناچالاککردنی تەنها دوای ئەوە واتای هەیە کە سێرڤەرەکانی خۆتان لە خوارەوە زیادتان کردبێت، بۆیە سەرەتا لانیکەم یەکێک زیاد بکەن.",
  "settings.network.custom_only_title":
    "تەنها سێرڤەرە زیادکراوەکان بەکاربهێنرێن؟",
  "settings.network.custom_only_body":
    "کەناڵەکانی شوێن و پردی مەش ئیتر نزیکترین سێرڤەرەکان بە خۆکاری هەڵنابژێرن و تەنها ئەوانە بەکاردەهێنن کە زیادتان کردوون. ئەمە دەتوانێت مەودای گەیشتن کەم بکاتەوە، و لەوانەیە ئیتر بەکارهێنەرانی bitchat نەبینن، کە لەسەر نزیکترین سێرڤەرەکان کۆدەبنەوە.",
  "settings.network.custom": "سێرڤەرە زیادکراوەکان",
  "settings.network.custom_desc":
    "سێرڤەرەکانی خۆتان بۆ کەناڵەکانی شوێن و پردی مەش زیاد بکەن",
  "settings.network.dm_relays": "سێرڤەرەکانی پەیام",
  "settings.network.dm_relays_desc":
    "چاتە تایبەتەکان و کەناڵە تایبەتەکان هەمیشە ئەمانە بەکاردەهێنن. سێرڤەرە زیادکراوەکان ئەمانە ناگۆڕن.",
  "settings.network.discovery_back_on":
    "دۆزینەوەی سێرڤەری ناوچەیی دووبارە چالاکە",
  "settings.network.discovery_back_on_body":
    "ئەوە دوایین سێرڤەری زیادکراو بوو. کەناڵەکانی شوێن پێویستیان بە شوێنێک هەیە بۆ بڵاوکردنەوە، بۆیە Airhop دووبارە نزیکترین سێرڤەرەکان بە خۆکاری هەڵدەبژێرێت.",
  "settings.network.add_relay": "زیادکردنی سێرڤەر",
  "settings.network.remove_relay": "لابردنی {url}",
  "settings.network.add_short": "زیادکردن",
  "settings.network.relay_duplicate": "ئەو سێرڤەرە پێشتر لە لیستەکەتاندایە.",
  "settings.network.relay_invalid":
    "ناونیشانی سێرڤەرێکی دروست بنووسن، بۆ نموونە relay.example.com. پۆرت تەنها کاتێک پێویستە کە سێرڤەرەکە پۆرتی بنەڕەتی بەکارنەهێنێت. ناونیشانی IP و ناوی ناوخۆیی ڕێگەپێدراو نین.",
  "settings.network.lan": "تۆڕی ناوخۆیی",
  "settings.network.lan_desc":
    "دەگاتە ئەو کەسانەی هەمان وایفای بەکاردەهێنن، تەنانەت لە نێوان ئایفۆن و ئەندرۆیددا. ئامێرەکانی تری سەر تۆڕەکە دەتوانن ببینن کە Airhop بەکاردەهێنن.",
  "settings.network.lan_searching": "هیچ ئامێرێکی Airhop لەسەر ئەم تۆڕە نییە",
  "settings.network.lan_active": "لەسەر ئەم تۆڕە پەیوەستە",
  "settings.network.lan_unavailable": "لەسەر تۆڕی وایفای نییە",
  "settings.network.lan_permission":
    "دەستگەیشتن بە تۆڕی ناوخۆیی بۆ Airhop ناچالاکە",
  "settings.network.lan_unsupported": "لەسەر ئەم ئامێرە بەردەست نییە",
  "settings.network.lan_foreground":
    "کاتێک Airhop لە پاشبنەمادایە ڕادەگیرێت. بلووتووس بەردەوام کار دەکات.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "گواستنەوەی خێراتری وێنە و فایل لە نێوان دوو مۆبایلی هەمان سیستەم. لە هەردوو حاڵەتدا بلووتووس هەموو شتێک دەگوازێتەوە.",
  "settings.network.wifi_unstable":
    "ڕاگیرا. بەردەوام وایفای ئەم مۆبایلەی تێکدەدا. بۆ هەوڵدانەوە، ناچالاکی بکەن و دووبارە چالاکی بکەنەوە.",
  "settings.network.wifi_pair": "جووتکردن",
  "settings.network.wifi_paired": "ئامێرە جووتکراوەکان",
  "settings.network.wifi_pair_find": "دۆزینەوەی ئامێرێک",
  "settings.network.wifi_pair_find_desc":
    "بگەڕێن بۆ ئایفۆنێکی نزیک کە خۆی پیشان دەدات. هەردوو مۆبایل پێویستیان بە iOS 26 یان نوێتر هەیە.",
  "settings.network.wifi_pair_show": "پیشاندانی ئەم ئایفۆنە",
  "settings.network.wifi_pair_show_desc":
    "ڕێگە بدەن ئایفۆنێکی نزیک ئەم ئایفۆنە بدۆزێتەوە. لە هەمان کاتدا، یەکێکتان دەدۆزێتەوە و ئەوی تر پیشان دەدات.",
  "settings.network.wifi_pair_find_action": "هەڵبژاردنی ئایفۆنێکی نزیک",
  "settings.network.wifi_pair_show_action":
    "ئامادەکردنی ئەم ئایفۆنە بۆ دۆزینەوە",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ئێستا بەردەست نییە",
  "settings.network.wifi_pair_forget": "لابردنی جووتکردن لە ئەپی ڕێکخستنەکان",
  "settings.network.bitchat": "گونجان لەگەڵ bitchat",
  "settings.network.bitchat_desc":
    "هەمان مەشی BLE کە bitchat بەکاری دەهێنێت، بە تەواوی لەگەڵیدا کار دەکات. ئەمە هەمیشە چالاکە و ناتوانرێت ناچالاک بکرێت.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "کارکردن لە پاشبنەمادا",
  "settings.conn.background_desc":
    "هێشتنەوەی مەش لە کاردا کاتێک Airhop داخراوە",
  "settings.conn.background_on_title": "مەش لە کاردا بمێنێتەوە؟",
  "settings.conn.background_on_body":
    "Airhop کاتێک داخراوە بەردەوام پەیامەکان تێدەپەڕێنێت و وەردەگرێت، بۆیە پەیامەکان دەگەن کاتێک ئێوە لێرە نین. ئەندرۆید لەو ماوەیەدا ئاگادارکردنەوەیەکی بەردەوام پیشان دەدات.",
  "settings.conn.background_off_title": "مەش ڕابگیرێت کاتێک Airhop دادەخرێت؟",
  "settings.conn.background_off_body":
    "پەیامەکان تەنها کاتێک دەگەن کە Airhop کراوەیە، و ئەم مۆبایلە ئیتر پەیام بۆ کەسانی نزیک تێناپەڕێنێت. ئاگادارکردنەوە بەردەوامەکە نامێنێت.",
  "settings.conn.autostart": "دەستپێکردنی خۆکار",
  "settings.conn.autostart_desc":
    "دەستپێکردنەوەی مەش دوای دەستپێکردنەوەی مۆبایلەکەتان",
  "settings.conn.autostart_on_title":
    "Airhop دوای دەستپێکردنەوەی مۆبایل خۆی دەست پێ بکات؟",
  "settings.conn.autostart_on_body":
    "جاری داهاتوو کە مۆبایلەکەتان دەست پێ دەکاتەوە، Airhop خۆی دەست پێ دەکات و دووبارە دەچێتەوە ناو مەش، بێ هیچ ئاگادارکردنەوەیەک تا ئەو کاتە. هەندێک دروستکەری مۆبایل ڕێگری لەمە دەکەن، مەگەر ئێوەش لە ڕێکخستنەکانی پاتریی خۆیاندا ڕێگەی پێ بدەن.",
  "settings.conn.autostart_off_title":
    "ئیتر دوای دەستپێکردنەوەی مۆبایل دەست پێ نەکات؟",
  "settings.conn.autostart_off_body":
    "Airhop دوای دەستپێکردنەوەی مۆبایلەکەتان داخراو دەمێنێتەوە، تا خۆتان دەیکەنەوە.",
  "settings.conn.live_voice": "دەنگی ڕاستەوخۆ",
  "settings.conn.live_voice_desc": "وەک بێتەل لەگەڵ کەسانی نزیک قسە بکەن",
  "settings.conn.live_voice_on_title": "دەنگی ڕاستەوخۆ چالاک بکرێت؟",
  "settings.conn.live_voice_on_body":
    "پەنجە ڕاگرتن لەسەر مایکرۆفۆن، لە کاتی قسەکردندا دەنگتان بۆ هەموو ئەو کەسانە دەنێرێت کە لە مەودای بلووتووسدان، و دەنگی ئەوانیش لە مۆبایلەکەتاندا لێ دەدرێت. کاتێک پەنجە هەڵدەگرن، هەمان دەنگ وەک پەیامی دەنگیش دەنێردرێت.",
  "settings.conn.live_voice_off_title": "دەنگی ڕاستەوخۆ ناچالاک بکرێت؟",
  "settings.conn.live_voice_off_body":
    "ئیتر ناتوانن ڕاستەوخۆ قسە بکەن، و دەنگی ڕاستەوخۆی کەسانی تر لێ نادرێت. هێشتا وەک پەیامی دەنگی دەگات.",
  "settings.conn.live_video": "ڤیدیۆی ڕاستەوخۆ",
  "settings.conn.live_video_desc":
    "کامێراکەتان بۆ کەسانی نزیک پەخش بکەن، و هی ئەوانیش ببینن",
  "settings.conn.live_video_on_title": "ڤیدیۆی ڕاستەوخۆ چالاک بکرێت؟",
  "settings.conn.live_video_on_body":
    "دەتوانن لە کامێراوە ڕاستەوخۆ بۆ کەسانی ناو مەودای بلووتووس پەخش بکەن، و پەخشەکانی ئەوانیش لە چاتەکانتاندا دەردەکەون و لەسەر ئەم مۆبایلە تۆمار دەکرێن.",
  "settings.conn.live_video_off_title": "ڤیدیۆی ڕاستەوخۆ ناچالاک بکرێت؟",
  "settings.conn.live_video_off_body":
    "ئیتر ناتوانن پەخشی ڕاستەوخۆ بکەن، و پەخشی کەسانی تر پیشان نادرێت و تۆمار ناکرێت. پەخشێکی کورت هێشتا وەک ڤیدیۆیەکی ئاسایی دەگات.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "ئاراستەکردن لە ڕێگەی Tor",
  "settings.conn.tor_desc":
    "ئاراستەکردنی هاتوچۆی Nostr لە ڕێگەی Tor بۆ تایبەتێتیی زیاتر",
  "settings.conn.tor_on_title": "هاتوچۆی Nostr لە ڕێگەی Tor ئاراستە بکرێت؟",
  "settings.conn.tor_on_body":
    "سێرڤەرەکانی Nostr ئیتر ناونیشانی IP ی ئێوە نابینن. پەیوەستبوون زیاتر دەخایەنێت و پەیامەکان هێواشتر دەگەن. بلووتووس کاری تێ ناکرێت.",
  "settings.conn.tor_off_title": "ئاراستەکردن لە ڕێگەی Tor ناچالاک بکرێت؟",
  "settings.conn.tor_off_body":
    "هاتوچۆی Nostr دەگەڕێتەوە سەر پەیوەستبوونی ئاسایی ئێوە، بۆیە سێرڤەرەکان دووبارە ناونیشانی IP ی ئێوە دەبینن. لە هەردوو حاڵەتدا بلووتووس کاری تێ ناکرێت.",
  "settings.conn.tor_unavailable":
    "ئاراستەکردن لە ڕێگەی Tor لەم وەشانەدا بەردەست نییە.",
  "settings.conn.tor_timeout":
    "Tor هێشتا پەیوەست نەبووە. چالاک دەمێنێتەوە و بەردەوام هەوڵ دەدات؛ تابی مەش پیشان دەدات کەی دەست بە ئاراستەکردن دەکات، یان ئەگەر ئەم تۆڕە ڕێگری لێ بکات.",
  "settings.conn.tor_failed":
    "نەتوانرا Tor دەست پێ بکات. کەمێکی تر هەوڵ بدەنەوە.",
  "settings.conn.tor_bad_bridges":
    "Tor نەیتوانی ئەم هێڵانەی پرد بەکاربهێنێت. بیانپشکنن، یان پەیوەستبوونێکی تر هەڵبژێرن.",
  "settings.conn.tor_port_busy":
    "ئەپێکی تر ئەو پۆرتە بەکاردەهێنێت کە Tor پێویستی پێیەتی، زۆرجار ئەپێکی ترە کە Tor کار پێ دەکات. دایبخەن، پاشان هەوڵ بدەنەوە.",
  "settings.tor.status": "دۆخی Tor",
  "settings.tor.connection": "پەیوەستبوون",
  "settings.tor.mode_off": "ڕاستەوخۆ",
  "settings.tor.mode_off_desc":
    "ڕاستەوخۆ بە Tor پەیوەست دەبێت. خێراترینە، بەڵام هەر کەسێک چاودێری ئەم تۆڕە بکات دەتوانێت ببینێت کە Tor بەکاردەهێنن.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "ئەوە دەشارێتەوە کە Tor بەکاردەهێنن، و لەو شوێنانەش کار دەکات کە پردەکان بلۆک کراون. هێواشترین پەیوەستبوونی هەیە.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "ئەوە دەشارێتەوە کە Tor بەکاردەهێنن. لە Snowflake خێراترە، بەڵام ئەم پردانە گشتین و هەندێک تۆڕ بلۆکیان دەکەن.",
  "settings.tor.mode_custom": "پردی تایبەت",
  "settings.tor.mode_custom_desc":
    "هێڵەکانی پردی obfs4 یان WebTunnel لە bridges.torproject.org بەکاربهێنن. کاتێک ئەوانی تر سەرنەکەوتن، ئەمە تاقی بکەنەوە.",
  "settings.tor.custom_placeholder": "لە هەر دێڕێکدا یەک هێڵی پرد بلکێنن",
  "settings.tor.custom_apply_hint":
    "بۆ پەیوەستبوون، دەست لە دەرەوەی شوێنی نووسینەکە بدەن.",
  "settings.tor.custom_empty": "سەرەتا لانیکەم یەک هێڵی پرد زیاد بکەن.",
  "settings.tor.recovered":
    "جاری پێشوو Tor دەستپێکردنی تەواو نەکرد، بۆیە هاتوچۆی ئینتەرنێت ڕاگیراوە. هەوڵ بدەنەوە، یان Tor ناچالاک بکەن تا بەبێ ئەو ئۆنلاین بن.",
  "settings.tor.retry": "هەوڵدانەوە",
  "settings.conn.mint_clearnet":
    "ڕێگەدان بە هاتوچۆی دەرکەری دراو لە ڕێگەی ئینتەرنێتی ئاشکرا",
  "settings.conn.mint_clearnet_desc":
    "لەسەر iOS، Tor تەنها Nostr دەگرێتەوە. ناچالاکی بهێڵنەوە بۆ ئەوەی داواکارییەکانی دەرکەری دراو بلۆک بکرێن؛ لە هەردوو حاڵەتدا ecash لە ڕێگەی مەش بەردەوام کار دەکات.",
  "settings.conn.gateway": "دەروازەی ئینتەرنێت",
  "settings.conn.gateway_desc":
    "هاوبەشکردنی پەیوەستبوونەکەتان لەگەڵ مۆبایلێکی ئۆفلاینی نزیک، تا هێشتا بگاتە کەناڵەکانی شوێن",
  "settings.conn.gateway_on_title": "دەروازەی ئینتەرنێت چالاک بکرێت؟",
  "settings.conn.gateway_on_body":
    "ئەو مۆبایلە نزیکانەی پەیوەستبوونی خۆیان نییە، پەیامەکانی کەناڵی شوێن لە ڕێگەی هی ئێوەوە دەنێرن و وەردەگرن. ئەمە داتای مۆبایل و پاترییەکەتان بەکاردەهێنێت. ئەو پەیامانە نووسینی گشتین و نووسەرەکانیان واژۆیان کردوون، بۆیە دەتوانن ئەوەی تێدەپەڕێت بخوێننەوە بەڵام ناتوانن بیگۆڕن.",
  "settings.conn.gateway_off_title": "دەروازەی ئینتەرنێت ناچالاک بکرێت؟",
  "settings.conn.gateway_off_body":
    "مۆبایلە ئۆفلاینە نزیکەکان ئیتر لە ڕێگەی هی ئێوەوە ناگەنە کەناڵەکانی شوێن. پەیامەکانی خۆتان کاریان تێ ناکرێت.",
  "settings.conn.bridge": "پردی مەش",
  "settings.conn.bridge_desc":
    "بەستنەوەی چاتی گشتیی #bluetooth لەم ناوچەیە بە کۆمەڵێکی تری بلووتووسی دەرەوەی مەودا، لە ڕێگەی ئینتەرنێت",
  "settings.conn.bridge_on_title": "پردی مەش چالاک بکرێت؟",
  "settings.conn.bridge_on_body":
    "پەیامە گشتییەکانتان لە #bluetooth لە ڕێگەی ئینتەرنێت بۆ گەڕەکەکەتان بڵاو دەکرێنەوە، تا کەسانی دەرەوەی مەودای بلووتووس بتوانن بیانخوێننەوە. مۆبایلەکەتان هەروەها پەیامەکانی مۆبایلە نزیکەکانیش لە ڕێگەی پردی مەشەوە بە داتای ئێوە دەگوازێتەوە. پەیامە تایبەتەکان هەرگیز بە پردی مەشدا ناڕۆن، و «تەنها نزیک» هەر پەیامێک بە جیا لە ناوخۆ دەهێڵێتەوە.",
  "settings.conn.bridge_off_title": "پردی مەش ناچالاک بکرێت؟",
  "settings.conn.bridge_off_body":
    "پەیامە گشتییەکانتان لە #bluetooth دووبارە لە ناو مەودای بلووتووس دەمێننەوە، و مۆبایلەکەتان ئیتر پەیامی پردی مەش بۆ کەسانی تر ناگوازێتەوە.",
  "settings.conn.bridge_needs_location": "پردی مەش پێویستی بە شوێنە",
  "settings.conn.bridge_needs_location_desc":
    "گەڕەکەکەتان لە دیاریکردنی شوێنەوە دەدۆزێتەوە. بۆ ئەوەی پردی مەش دەست بە کار بکات، مۆڵەتی شوێن بدەن.",
  "settings.conn.grant_location": "پێدانی مۆڵەتی شوێن",
  "settings.conn.grant_short": "ڕێگەدان",
  "settings.conn.internet_off": "ئینتەرنێت ناچالاکە",
  "settings.conn.internet_off_desc":
    "Tor، پردی مەش و دەروازە هەموویان ئینتەرنێت بەکاردەهێنن. بۆ بەکارهێنانیان، «ئینتەرنێتی یەدەگ» لە بەشی «تۆڕ و سێرڤەرەکان» چالاک بکەن.",
  "settings.conn.turn_on": "چالاککردن",
  "settings.conn.turn_off": "ناچالاککردن",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "هاتوچۆی مەش",
  "settings.storage.storage_usage": "بەکارهێنانی بیرگە",
  "settings.storage.storage_usage_desc": "پەیام، ecash و هاوپێچە کاشکراوەکان",
  "settings.storage.session_usage":
    "ئەم دانیشتنە · {sent} نێردرا، {received} وەرگیرا",
  "settings.storage.cache": "کاش",
  "settings.storage.cache_desc": "{size} هاوپێچ",
  "settings.storage.clear_cache": "پاککردنەوەی کاشی هاوپێچەکان",
  "settings.storage.clear": "پاککردنەوە",
  "settings.storage.clear_title": "میدیای کاشکراو پاک بکرێتەوە؟",
  "settings.storage.clear_body":
    "وێنە، ڤیدیۆ، پەیامی دەنگی و فایلەکان لەم ئامێرە لادەبرێن، چ نێردراو بن چ وەرگیراو. ناتوانرێت دووبارە دابگیرێنەوە: پەیامەکانیان ئەمە پیشان دەدەن، و دەتوانن داوا لە نێرەر بکەن دووبارە بیاننێرێتەوە. پەیام و جزدان دەستکاری ناکرێن.",
  "settings.storage.cleared": "کاش پاک کرایەوە",
  "settings.storage.freed": "{size} ئازاد کرا.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "بلووتووس",
  "settings.permissions.bluetooth_desc":
    "ئامێرە نزیکەکان دەدۆزێتەوە و پەیامەکان لە نێوانیاندا تێدەپەڕێنێت. بەبێ ئەم مۆڵەتە، مەش ناتوانێت کار بکات.",
  "settings.permissions.location": "شوێن",
  "settings.permissions.location_desc":
    "کەناڵەکانی ناوچە نزیکەکان دەکاتەوە. بەبێ ئەم مۆڵەتە، ئەو کەناڵانە داخراو دەمێننەوە و مەشی بلووتووس وەک ئاسایی بەردەوام دەبێت.",
  "settings.permissions.notifications": "ئاگادارکردنەوەکان",
  "settings.permissions.notifications_desc":
    "کاتێک Airhop لەسەر شاشە نییە، ئاگادارکردنەوە بۆ پەیامە نوێیەکان وەربگرن. بەبێ ئەم مۆڵەتە، تەنها کاتێک دەیانبینن کە Airhop دەکەنەوە.",
  "settings.permissions.camera": "کامێرا",
  "settings.permissions.camera_desc":
    "کۆدی QR سکان بکەن و وێنە یان ڤیدیۆ بگرن بۆ ناردن. بەبێ ئەم مۆڵەتە، هێشتا دەتوانن میدیا لە گەلەریی وێنەکانتانەوە هاوبەش بکەن.",
  "settings.permissions.photos": "وێنەکان",
  "settings.permissions.photos_desc":
    "وێنە لە گەلەریی وێنەکانتانەوە بنێرن و میدیای وەرگیراو پاشەکەوت بکەن. بەبێ ئەم مۆڵەتە، هێشتا دەتوانن بە کامێرا وێنەی نوێ بگرن و بینێرن.",
  "settings.permissions.microphone": "مایکرۆفۆن",
  "settings.permissions.microphone_desc":
    "پەیامی دەنگی تۆمار بکەن و بینێرن، یان دەنگی ڕاستەوخۆ بەکاربهێنن. بەبێ ئەم مۆڵەتە، پەیامی دەنگی و دەنگی ڕاستەوخۆ کار ناکەن.",
  "settings.permissions.allow": "ڕێگەدان بەم مۆڵەتە",
  "settings.permissions.open_settings":
    "کردنەوەی ڕێکخستنەکانی سیستەم بۆ گۆڕینی ئەم مۆڵەتە",
  "settings.permissions.system": "سیستەم",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "پەیوەستبوونەکانی بلووتووس",
  "settings.diag.ble_links_desc":
    "ئەو ئامێرانەی ئەم مۆبایلە ڕاستەوخۆ پێیانەوە پەیوەستە",
  "settings.diag.lan": "تۆڕی ناوخۆیی",
  "settings.diag.lan_desc": "مۆبایلەکانی سەر یەک تۆڕی وایفای",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "مۆبایل بۆ مۆبایل بەبێ ڕاوتەر",
  "settings.diag.wifi_active": "کار دەکات",
  "settings.diag.wifi_unsupported": "لەم ئامێرەدا پشتگیری ناکرێت",
  "settings.diag.wifi_permission": "مۆڵەتێک ڕێگری لێ کردووە",
  "settings.diag.wifi_unavailable": "ئێستا بەردەست نییە",
  "settings.diag.wifi_unpaired": "هیچ ئامێرێک جووت نەکراوە",
  "settings.diag.wifi_unknown": "چاوەڕێی ڕادیۆکەیە",
  "settings.diag.relays": "سێرڤەرەکانی Nostr",
  "settings.diag.relays_desc":
    "بۆ کەناڵەکانی شوێن و گەیشتن لە ڕێگەی ئینتەرنێت بەکاردێت",
  "settings.diag.connected": "پەیوەستە",
  "settings.diag.disconnected": "پەیوەست نییە",
  "settings.diag.peer_direct": "پەیوەستبوونی ڕاستەوخۆ",
  "settings.diag.peer_relayed": "لە ڕێگەی ئامێرێکی ترەوە بیسترا",
  "settings.diag.peer_relay_direct": "گرێی تێپەڕاندن · پەیوەستبوونی ڕاستەوخۆ",
  "settings.diag.peer_relay_relayed":
    "گرێی تێپەڕاندن · لە ڕێگەی ئامێرێکی ترەوە بیسترا",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "هیچ پێوانەیەکی ئاماژە نییە",
  "settings.diag.no_peers": "کەس لە مەودادا نییە",
  "settings.diag.gcs_size": "قەبارەی فلتەر",
  "settings.diag.gcs_size_desc": "گەورەترین فلتەری هاوکاتکردن کە پەخش کراوە",
  "settings.diag.fpr": "ڕێژەی هەڵەی پۆزەتیڤ",
  "settings.diag.fpr_desc":
    "چەند جار فلتەرەکە بە هەڵە دەڵێت پاکێتێکمان هەیە کە لە ڕاستیدا نیمانە",
  "settings.diag.footnote":
    "هیچ شتێک لێرە ناگۆڕدرێت. ئەم بەهایانە نەگۆڕن تا Airhop لەگەڵ bitchat گونجاو بمێنێتەوە.",
  "settings.diag.share": "هاوبەشکردنی دەستنیشانکردن",
  "settings.diag.share_desc":
    "وردەکاریی پەیوەستبوون و ڕێکخستنەکان بۆ ڕاپۆرتی هەڵە. پەیام، ناو و کلیلەکان تێدا نین.",
  "settings.diag.share_fallback":
    "نەتوانرا هاوبەشکردن بکرێتەوە. لەبری ئەوە ڕاپۆرتەکە کۆپی کرا.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "دانانی دیمەن بە {value}",
  "settings.theme.light": "ڕووناک",
  "settings.theme.light_desc": "هەمیشە ڕەنگە ڕووناکەکان بەکاربهێنرێن",
  "settings.theme.dark": "تاریک",
  "settings.theme.dark_desc": "هەمیشە ڕەنگە تاریکەکان بەکاربهێنرێن",
  "settings.language.en": "ئینگلیزی",
  "settings.language.am": "ئەمهەری",
  "settings.language.ar": "عەرەبی",
  "settings.language.as": "ئاسامی",
  "settings.language.bn": "بەنگالی",
  "settings.language.my": "بورمی",
  "settings.language.zh_hans": "چینی (سادەکراو)",
  "settings.language.zh_hant": "چینی (نەریتی)",
  "settings.language.nl": "هۆڵەندی",
  "settings.language.fil": "فیلیپینی",
  "settings.language.fr": "فەڕەنسی",
  "settings.language.ka": "گورجی",
  "settings.language.de": "ئەڵمانی",
  "settings.language.el": "یۆنانی",
  "settings.language.gu": "گوجاراتی",
  "settings.language.ht": "کریۆلی هایتی",
  "settings.language.ha": "هەوسا",
  "settings.language.hi": "هیندی",
  "settings.language.id": "ئیندۆنیزی",
  "settings.language.it": "ئیتاڵی",
  "settings.language.ja": "ژاپۆنی",
  "settings.language.kn": "کاننادا",
  "settings.language.km": "خمێری",
  "settings.language.ko": "کۆری",
  "settings.language.ku": "کوردی (کورمانجی)",
  "settings.language.ckb": "کوردی (سۆرانی)",
  "settings.language.lo": "لائۆیی",
  "settings.language.mg": "مالاگاسی",
  "settings.language.ms": "مالایی",
  "settings.language.ml": "مالایالام",
  "settings.language.mr": "ماراتی",
  "settings.language.ne": "نیپاڵی",
  "settings.language.or": "ئۆدیا",
  "settings.language.om": "ئۆرۆمۆ",
  "settings.language.ps": "پەشتۆ",
  "settings.language.fa": "فارسی",
  "settings.language.pl": "پۆڵەندی",
  "settings.language.pt_br": "پورتوگالی (بەڕازیل)",
  "settings.language.pt_pt": "پورتوگالی (پورتوگال)",
  "settings.language.pa": "پەنجابی",
  "settings.language.ru": "ڕووسی",
  "settings.language.si": "سینهالی",
  "settings.language.so": "سۆمالی",
  "settings.language.es": "ئیسپانی",
  "settings.language.sw": "سواحیلی",
  "settings.language.sv": "سویدی",
  "settings.language.ta": "تامیلی",
  "settings.language.te": "تێلووگوو",
  "settings.language.th": "تایلەندی",
  "settings.language.ti": "تیگرینیا",
  "settings.language.tr": "تورکی",
  "settings.language.uk": "ئۆکراینی",
  "settings.language.ur": "ئوردوو",
  "settings.language.vi": "ڤیەتنامی",
  "settings.language.pseudo": "زمانی تاقیکاری",
  "settings.language.soon": "بەم زووانە",
  "settings.language.soon_a11y": "{value}، بەم زووانە",
  "settings.language.set_a11y": "دانانی زمان بە {value}",
  "settings.language.pending": "لە کردنەوەی داهاتوودا",
  "settings.language.pending_a11y":
    "{value}، جاری داهاتوو کە Airhop دەکەنەوە جێبەجێ دەبێت",
  "settings.language.phone": "زمانی مۆبایل",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ئێستا دووبارە کردنەوە",
  "settings.language.rtl_title": "بۆ تەواوکردن، Airhop دووبارە بکەنەوە",
  "settings.language.rtl_body":
    "گۆڕین بۆ {value} ئاراستەی خوێندنەوە دەگۆڕێت، و Airhop تەنها لە کاتی دەستپێکردندا دەتوانێت ئاراستە بگۆڕێت. بۆ تەواوکردنی گۆڕینەکە، دایبخەن و دووبارە بیکەنەوە. هیچ شتێک لە دەست ناچێت، و مەشەکەتان تا ئەو کاتە پەیوەست دەمێنێت.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ئۆنلاین",
  "settings.status.online_desc": "دەدۆزرێتەوە، ئاماژە دەنێرێت و سکان دەکات",
  "settings.status.away": "نائامادە",
  "settings.status.away_desc": "مەش ڕاگیراوە، سکان ناکات و ئاماژە نانێرێت",
  "settings.status.invisible": "نادیار",
  "settings.status.invisible_desc":
    "لە ڕێگەی بلووتووس ئاماژە نانێرێت، بەڵام ئەو مۆبایلانەی لە ڕێگەی بلووتووس یان وایفایەوە پێیەوە پەیوەستن هێشتا دەتانبینن",
  "settings.status.title": "دۆخ",
  "settings.status.set_a11y": "دانانی دۆخ بە {value}",
  "settings.status.edit": "دەستکاریکردنی دۆخ",
  "settings.status.desc": "هەڵبژێرن تا چەند لەسەر مەش دیار بن.",
  "settings.transfer.identity": "ناسنامە و کلیلەکان",
  "settings.transfer.identity_desc":
    "ناسێنەری هاوتا، ناوی بەکارهێنەر و پەیوەندییەکانتان",
  "settings.transfer.chats": "چاتەکان و مێژوو",
  "settings.transfer.chats_desc":
    "گفتوگۆکان، گرووپەکان و ئەو کەناڵانەی تێیاندا بەشدارن",
  "settings.transfer.chats_without": "ژوور و گرووپەکانتان، بەبێ پەیامەکانیان",
  "settings.transfer.wallet": "باڵانسی جزدان",
  "settings.transfer.wallet_desc": "ecash و مێژووی مامەڵەکان",
  "settings.transfer.title": "گواستنەوە بۆ مۆبایلی نوێ",
  "settings.transfer.desc":
    "گواستنەوەی ناسنامە، چات و جزدانەکەتان بۆ ئامێرێکی تر",
  "settings.transfer.intro":
    "لەسەر مۆبایلە نوێیەکە، Airhop بکەنەوە و «گواستنەوە لە مۆبایلێکی ترەوە» هەڵبژێرن. هەردوو مۆبایل پێویستیان بە هەمان وایفای یان هۆتسپۆتێک هەیە، نەک ئینتەرنێت.",
  "settings.transfer.erase_note":
    "کاتێک هەموو شتێک گەیشتە مۆبایلە نوێیەکە، ئەم مۆبایلە دەسڕدرێتەوە. وێنە و فایلەکان ناگوازرێنەوە.",
  "settings.transfer.auth_prompt":
    "بۆ گواستنەوەی ناسنامەکەتان، دڵنیای بکەنەوە کە خۆتانن",
  "settings.transfer.scan_title": "کۆدەکەی سەر مۆبایلە نوێیەکەتان سکان بکەن",
  "settings.transfer.aim": "کامێرا بەرەو کۆدەکەی سەر مۆبایلە نوێیەکەتان بگرن",
  "settings.transfer.wrong_code":
    "ئەوە کۆدی پەیوەندییە. کۆدەکەی سەر مۆبایلە نوێیەکەتان سکان بکەن.",
  "settings.transfer.camera_off_body":
    "بۆ سکانکردنی کۆدەکەی سەر مۆبایلە نوێیەکەتان، لە ڕێکخستنەکان ڕێگە بە دەستگەیشتن بە کامێرا بدەن.",
  "settings.transfer.confirm_title": "بۆ ئەم مۆبایلە بگوازرێتەوە؟",
  "settings.transfer.verify_body":
    "مۆبایلە نوێیەکەتان دەبێت هەمان ئەم وشانە پیشان بدات. هەموو شتێکی ئێرە بۆی دەگوازرێتەوە، پاشان ئەم مۆبایلە دەسڕدرێتەوە.",
  "settings.transfer.confirm_cta": "گواستنەوە",
  "settings.transfer.waiting_confirm":
    "لەسەر مۆبایلە نوێیەکەتان دڵنیای بکەنەوە",
  "settings.transfer.connecting": "پەیوەستبوون بە مۆبایلە نوێیەکەتانەوە",
  "settings.transfer.connecting_hint":
    "ئەگەر ئەم مۆبایلە داوای دۆزینەوەی ئامێرەکانی سەر تۆڕی ناوخۆییەکەتانی کرد، ڕێگەی پێ بدەن.",
  "settings.transfer.sending": "گواستنەوە {percent}%",
  "settings.transfer.keep_open":
    "هەردوو مۆبایل کراوە بهێڵنەوە تا ئەمە تەواو دەبێت.",
  "settings.transfer.finishing": "تەواوکردن لەسەر مۆبایلە نوێیەکەتان",
  "settings.transfer.erasing": "ئەم مۆبایلە دەسڕدرێتەوە",
  "settings.transfer.done_title": "گوازرایەوە",
  "settings.transfer.done_body":
    "ناسنامەکەتان ئێستا لەسەر مۆبایلە نوێیەکەتانە، و ئەم مۆبایلە سڕایەوە.",
  "settings.transfer.failed_title": "گواستنەوە تەواو نەبوو",
  "settings.transfer.failed_unreachable":
    "پەیوەستبوون بە مۆبایلە نوێیەکەتانەوە سەرنەکەوت. هەردوو مۆبایل بخەنە سەر هەمان وایفای، یان هۆتسپۆت لەسەر یەکێکیان چالاک بکەن و لە ئەوی ترەوە پێیەوە پەیوەست بن.",
  "settings.transfer.failed_permission":
    "Airhop بۆ گەیشتن بە مۆبایلە نوێیەکەتان پێویستی بە دەستگەیشتن بە تۆڕی ناوخۆیی هەیە. لە ڕێکخستنەکان ڕێگەی پێ بدەن، پاشان هەوڵ بدەنەوە.",
  "settings.transfer.failed_wrong_phone":
    "ئەو مۆبایلەی وەڵامی دایەوە ئەوە نییە کە کۆدەکەیتان سکان کرد.",
  "settings.transfer.failed_incompatible":
    "مۆبایلە نوێیەکەتان وەشانێکی کۆنتری Airhop بەکاردەهێنێت. نوێی بکەنەوە، پاشان هەوڵ بدەنەوە.",
  "settings.transfer.failed_canceled":
    "گواستنەوەکە لەسەر مۆبایلە نوێیەکەتان هەڵوەشێنرایەوە.",
  "settings.transfer.failed_storage":
    "مۆبایلە نوێیەکەتان نەیتوانی هەموو شتێک پاشەکەوت بکات.",
  "settings.transfer.failed_interrupted":
    "پەیوەستبوون پچڕا پێش ئەوەی هەموو شتێک بنێردرێت.",
  "settings.transfer.unchanged":
    "هیچ شتێک نەگوازرایەوە، و ئەم مۆبایلە وەک پێشوو کار دەکات.",
  "settings.transfer.unconfirmed_title": "گواستنەوەکە تەواو بوو؟",
  "settings.transfer.unconfirmed_body":
    "پەیوەستبوونی ئەم مۆبایلە بە مۆبایلە نوێیەکەتانەوە پێش دڵنیاکردنەوە پچڕا. ئەگەر مۆبایلە نوێیەکەتان ناوەکەتان پیشان دەدات، ئەم مۆبایلە بسڕنەوە. ئەگەر نا، بەردەوام ئەم مۆبایلە بەکاربهێنن و هەوڵ بدەنەوە.",
  "settings.transfer.erase_cta": "سڕینەوەی ئەم مۆبایلە",
  "settings.transfer.keep_cta": "بەردەوامبوون لەسەر ئەم مۆبایلە",
  "settings.qr.permission_label": "مۆڵەتی وێنەکان",
  "settings.qr.permission_purpose": "پاشەکەوتکردنی کۆدی QR ی ئێوە",
  "settings.qr.saved": "پاشەکەوت کرا",
  "settings.qr.saved_body": "کۆدی QR لە گەلەریی وێنەکانتاندا پاشەکەوت کرا.",
  "settings.qr.save_failed": "پاشەکەوت نەکرا",
  "settings.qr.save_failed_body":
    "نەتوانرا کۆدی QR پاشەکەوت بکرێت. هەوڵ بدەنەوە.",
  "settings.qr.share_message": "لە Airhop زیادم بکەن",
  "settings.qr.share_body":
    "لە Airhop زیادم بکەن — پەیامناردنی تایبەت لە ڕێگەی مەش، کە بۆ کارکردنی ئۆفلاین دروست کراوە.",
  "settings.qr.show_short": "پیشاندانی QR",
  "settings.qr.title": "کۆدی QR ی ئێوە",
  "settings.qr.note":
    "ئەمە کلیلە گشتییەکانتانی تێدایە، کە ڕێگە بە کەسانی تر دەدەن لە هەر شوێنێکەوە پەیامتان بۆ بنێرن. تەنها لەگەڵ ئەو کەسانە هاوبەشی بکەن کە متمانەیان پێ دەکەن. ناگۆڕێت مەگەر ناسنامەکەتان بسڕنەوە.",
  "settings.qr.code_label": "کۆدی پەیوەندی",
  "settings.qr.copy_code": "کۆپیکردنی کۆدی پەیوەندی",
  "settings.qr.share": "هاوبەشکردنی کۆدی QR",
  "settings.qr.share_short": "هاوبەشکردنی QR",
  "settings.qr.download": "داگرتنی کۆدی QR",
  "settings.qr.download_short": "داگرتنی QR",
  "settings.qr.show": "پیشاندانی کۆدی QR",
  "settings.wipe.trigger": "دەستپێکردنی سڕینەوەی بەپەلە",
  "settings.wipe.trigger_desc":
    "سێ جار دەستی لێ بدەن بۆ سڕینەوەی دەستبەجێ بەبێ دڵنیاکردنەوە",
  "settings.wipe.title": "سڕینەوەی بەپەلە",
  "settings.wipe.now": "دەستبەجێ سڕینەوە",
  "settings.wipe.desc":
    "لەناوبردنی دەستبەجێی هەموو کلیلەکان، پەیامەکان و ecash",
  "settings.wipe.body":
    "ئەمە دەستبەجێ هەموو کلیلەکانتان، پەیامەکانتان و ecash ی ئێوە لەناو دەبات. ناتوانرێت ئەم کارە بگەڕێندرێتەوە. ئەو وێنانەی لە گەلەرییەکەتاندا پاشەکەوتتان کردوون لەوێ دەمێننەوە.",
  "settings.wipe.in_progress": "دەسڕدرێتەوە",
  "settings.wipe.in_progress_body":
    "کلیل، پەیام و فایلەکانتان لەناو دەبرێن. ئەمە چەند چرکەیەک دەخایەنێت، و ئەگەر ئەپەکە دابخرێت خۆی تەواو دەبێت.",
  "settings.wipe.keys_failed": "نەتوانرا کلیلەکان لەناو ببرێن",
  "settings.wipe.keys_failed_body":
    "پەیام، پەیوەندی و جزدانەکەتان نەمان، بەڵام ئامێرەکە ڕێگەی نەدا کلیلەکانتان لەناو ببرێن. قفڵی ئامێرەکە بکەنەوە، پاشان Airhop دووبارە بکەنەوە بۆ تەواوکردنی سڕینەوەکە.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "پەیوەندیکردن بە ئێمە",
  "settings.help.contact_a11y": "ناردنی ئیمەیڵ بۆ {address}",
  "settings.help.bug": "ڕاپۆرتکردنی هەڵە",
  "settings.help.bug_desc": "کردنەوەی کێشەیەک لە GitHub",
  "settings.help.bug_a11y": "ڕاپۆرتکردنی هەڵە لە GitHub",
  "settings.help.faq": "پرسیارە باوەکان",
  "settings.help.faq_desc": "وەڵامی پرسیارە باوەکان",
  "settings.help.faq_a11y": "کردنەوەی پرسیارە باوەکان",
  "settings.help.terms_desc": "چۆن دەتوانرێت Airhop بەکاربهێنرێت",
  "settings.help.terms_a11y": "کردنەوەی مەرجەکانی بەکارهێنان",
  "settings.help.privacy_desc": "ئەوەی کۆی ناکەینەوە",
  "settings.help.privacy_a11y": "کردنەوەی سیاسەتی تایبەتێتی",

  // ---- Settings: support ----
  "settings.support.card": "کارت یان UPI",
  "settings.support.card_desc": "بانکی ئینتەرنێتی و جزدانەکان، لە هەموو جیهان",
  "settings.support.card_a11y":
    "پشتگیری بە کارت، UPI، بانکی ئینتەرنێتی یان جزدان",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "مانگانە یان یەکجار، بەبێ کرێی پلاتفۆرم",
  "settings.support.sponsors_a11y": "پشتگیری لە ڕێگەی GitHub Sponsors",
  "settings.support.note":
    "من Airhop لە کاتی بەتاڵی خۆمدا دروست دەکەم. هیچ وەبەرهێنەر و ڕیکلامێک نییە. ئەگەر سوودی بۆتان هەیە، بەشداریکردنێک زۆر یارمەتیدەرە بۆ بەردەوامبوونی گەشەپێدان. لە هەردوو حاڵەتدا هەموو تایبەتمەندییەک بەخۆڕایی دەمێنێتەوە.",

  // ---- Settings: about and version ----
  "settings.about.version": "وەشان",
  "settings.about.version_desc": "وەشانی ئێستا",
  "settings.about.version_a11y": "بینینی وەشان و پشکنین بۆ نوێکردنەوە",
  "settings.about.release_notes": "تێبینییەکانی وەشان",
  "settings.about.release_notes_desc": "چی نوێیە لە دوایین وەشاندا",
  "settings.about.release_notes_a11y":
    "کردنەوەی دوایین تێبینییەکانی وەشان لە GitHub",
  "settings.about.source": "کۆدی سەرچاوە",
  "settings.about.source_a11y": "کردنەوەی کۆدی سەرچاوە لە GitHub",
  "settings.about.licenses": "مۆڵەتنامەکانی سەرچاوەی کراوە",
  "settings.about.open_repo": "کردنەوەی کۆگای {name}",
  "settings.about.licenses_desc": "پاکێجەکانی سەرچاوەی کراوەی لایەنی سێیەم",
  "settings.about.licenses_a11y": "بینینی مۆڵەتنامەکانی لایەنی سێیەم",
  "settings.version.codename": "ناوی کۆد",
  "settings.version.check": "پشکنین بۆ نوێکردنەوە",
  "settings.version.credit": "لەلایەن {author} بە {heart} دروست کراوە",
  "settings.version.heart_a11y": "خۆشەویستی",
  "settings.version.number": "وەشانی {version}",
  "settings.version.released_under": "بە مۆڵەتنامەی {license} بڵاو کراوەتەوە",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large":
    "قەبارەی {kind} گەیشتووەتە {size}، کە لە سنووری {cap} زیاترە.",
  "transfer.failed.malformed":
    "هاوپێچێک بە تێکچوویی گەیشت و نەتوانرا بکرێتەوە. داوایان لێ بکەن دووبارە بینێرنەوە.",
  "transfer.failed.unsupported_type":
    "هاوپێچێک بە شێوازێک گەیشت کە ئەم ئەپە ناتوانێت بیکاتەوە.",
  "transfer.failed.type_mismatch":
    "هاوپێچێک ڕەت کرایەوە: ناوەڕۆکەکەی لەگەڵ ئەو جۆرە فایلەی بانگەشەی بۆ دەکرد ناگونجێت.",
  "transfer.failed.storage":
    "هاوپێچێک گەیشت بەڵام نەتوانرا پاشەکەوت بکرێت. شوێنی بەتاڵی بیرگەکەتان بپشکنن.",
  "transfer.badge.waiting": "چاوەڕوانە · {name}",
  "transfer.badge.sending": "ناردنی {name}",
  "transfer.badge.receiving": "وەرگرتنی {name}",
  "transfer.kind.photo": "وێنە",
  "transfer.kind.video": "ڤیدیۆ",
  "transfer.kind.voice": "پەیامی دەنگی",
  "transfer.this.photo": "ئەم وێنەیە",
  "transfer.this.video": "ئەم ڤیدیۆیە",
  "transfer.this.voice": "ئەم پەیامە دەنگییە",
  "transfer.this.file": "ئەم فایلە",
  "transfer.kind.document": "بەڵگەنامە",
  "transfer.kind.voice_preview": "پەیامی دەنگی",
  "transfer.kind.photo_preview": "وێنە",
  "transfer.kind.video_preview": "ڤیدیۆ",
  "transfer.kind.document_preview": "بەڵگەنامە",

  // ---- System notifications ----
  "notif.channel.messages": "پەیامەکان",
  "notif.channel.nearby": "کەسانی نزیک",
  "notif.channel.nearby_desc":
    "ئاگادارکردنەوەیەکی کاتوبار کاتێک مەش کەسانێک لە مەودای بلووتووسدا دەدۆزێتەوە.",
  "notif.channel.ring": "زەنگ",
  "notif.channel.ring_desc":
    "ئاگادارکردنەوە لەو پەیوەندییانەی ڕێگەتان پێداون زەنگتان بۆ لێ بدەن.",
  "notif.nearby.body":
    "ئێستا لە مەودای بلووتووسدان. دەستی لێ بدەن بۆ کردنەوەی مەش.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "کەسێک",
  "notif.notice_urgent": "ڕاگەیاندنی بەپەلە · {content}",
  "notif.notice": "ڕاگەیاندن · {content}",
  "notif.incoming_file": "فایلی هاتوو",
  "notif.preview.photo": "📷 وێنە",
  "notif.preview.voice": "🎤 پەیامی دەنگی",
  "notif.preview.video": "🎥 ڤیدیۆ",
  "notif.preview.document": "📄 بەڵگەنامە",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "پەیامی نوێ",
  "notif.hidden.channel": "چالاکیی نوێ",
  "notif.hidden.mention": "ناوتان هێنرا",
  "notif.mention.title": "{sender} ناوی ئێوەی هێنا",
  "notif.ring.hidden": "زەنگ",
  "notif.ring.title": "{sender} زەنگتان بۆ لێ دەدات",
  "notif.ring.body": "پەیامەکانتان بپشکنن",
  "notif.action.reply": "وەڵامدانەوە",
  "notif.action.send": "ناردن",
  "notif.action.mark_read": "دیاریکردن وەک خوێندراوە",
  "notif.reply.failed_title": "نەنێردرا",
  "notif.reply.failed_body":
    "وەڵامەکەتان بۆ {chat} نەنێردرا. بۆ هەوڵدانەوە، چاتەکە بکەنەوە.",
  "notif.reply.held_title": "چاوەڕێی ناردنە",
  "notif.reply.held_body":
    "وەڵامەکەتان بۆ {chat} دەنێردرێت هەر کە Airhop کار بکات.",
  "notif.reply.cut_title": "بەشێکی نێردرا",
  "notif.reply.cut_body":
    "وەڵامەکەتان بۆ {chat} زۆر درێژ بوو، بۆیە کۆتاییەکەی نەنێردرا.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} خولەک لەمەوبەر",
    other: "{count} خولەک لەمەوبەر",
  },
  "format.hours_ago": {
    one: "{count} کاتژمێر لەمەوبەر",
    other: "{count} کاتژمێر لەمەوبەر",
  },
  "format.days_ago": {
    one: "{count} ڕۆژ لەمەوبەر",
    other: "{count} ڕۆژ لەمەوبەر",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}، {count} نەخوێندراوە",
    other: "{label}، {count} نەخوێندراوە",
  },
  "a11y.new_count": {
    one: "{label}، {count} نوێ",
    other: "{label}، {count} نوێ",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "پیشاندانی {count} دانەی تر",
    other: "پیشاندانی {count} دانەی تر",
  },
  "chat.channels.show_more_a11y": {
    one: "پیشاندانی {count} کەناڵی بنەڕەتیی تر",
    other: "پیشاندانی {count} کەناڵی بنەڕەتیی تر",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} نەخوێندراوە",
    other: "{count} نەخوێندراوە",
  },
  "chat.presence.active": {
    one: "{count} چالاک",
    other: "{count} چالاک",
  },
  "chat.presence.nearby": {
    one: "{count} لە نزیک",
    other: "{count} لە نزیک",
  },
  "chat.presence.members": {
    one: "{count} ئەندام",
    other: "{count} ئەندام",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "گرووپی تایبەت  ·  {count} ئەندام",
    other: "گرووپی تایبەت  ·  {count} ئەندام",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ماوە",
    other: "{count} ماوە",
  },
  "chat.thread.queued_more": {
    one: "{count} دانەی تر چاوەڕێی ناردنە",
    other: "{count} دانەی تر چاوەڕێی ناردنن",
  },
  "chat.thread.across_bridge": {
    one: "{count} کەس لە ئەودیوی پردی مەش",
    other: "{count} کەس لە ئەودیوی پردی مەش",
  },
  "chat.thread.go_back_unread": {
    one: "گەڕانەوە، {count} نەخوێندراوە",
    other: "گەڕانەوە، {count} نەخوێندراوە",
  },
  "chat.thread.notices_new": {
    one: "ڕاگەیاندنەکانی ئەم کەناڵە، {count} نوێ",
    other: "ڕاگەیاندنەکانی ئەم کەناڵە، {count} نوێ",
  },
  "chat.thread.jump_latest_new": {
    one: "چوون بۆ دوایین پەیام، {count} نوێ",
    other: "چوون بۆ دوایین پەیام، {count} نوێ",
  },
  "chat.board.urgent_many": {
    one: "{count} ڕاگەیاندنی بەپەلەی نوێ · کردنەوەی ڕاگەیاندنەکان",
    other: "{count} ڕاگەیاندنی بەپەلەی نوێ · کردنەوەی ڕاگەیاندنەکان",
  },
  "chat.select.count": {
    one: "{count} هەڵبژێردراو",
    other: "{count} هەڵبژێردراو",
  },
  "chat.select.forward": {
    one: "ناردنەوەی {count} پەیام",
    other: "ناردنەوەی {count} پەیام",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{reachable} لە {count} ئەندام لە بەردەستن",
    other: "{reachable} لە {count} ئەندام لە بەردەستن",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} قسە دەکات",
    other: "{count} قسە دەکەن",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "زیادکردنی {count}",
    other: "زیادکردنی {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "دوای {count} کاتژمێر نامێنێت",
    other: "دوای {count} کاتژمێر نامێنێت",
  },
  "chat.notices.fades_in_days": {
    one: "دوای {count} ڕۆژ نامێنێت",
    other: "دوای {count} ڕۆژ نامێنێت",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} ئاگادارکردنەوە لەم لیستەدایە. پاککردنەوە تەنها لێرە لای دەبات، و پەیامەکە لە گفتوگۆکەیدا وەک نەخوێندراوە دەمێنێتەوە. دیاریکردنی هەمووی وەک خوێندراوە هەردووکیان پاک دەکاتەوە.",
    other:
      "{count} ئاگادارکردنەوە لەم لیستەدان. پاککردنەوە تەنها لێرە لایان دەبات، و پەیامەکان لە گفتوگۆکانیاندا وەک نەخوێندراوە دەمێننەوە. دیاریکردنی هەمووی وەک خوێندراوە هەردووکیان پاک دەکاتەوە.",
  },
  "chat.notif.clear_all_a11y": {
    one: "پاککردنەوەی {count} ئاگادارکردنەوە",
    other: "پاککردنەوەی هەموو {count} ئاگادارکردنەوەکە",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "ژوورێکی گشتی لە یەک کەسەوە تەنها {count} پەیام لە دوای یەک پیشان دەدات، بۆیە ئەوانی تر لە دەست دەچن. ژمارەیەکی کەمتر لە یەک جاردا بنێرنەوە.",
    other:
      "ژوورێکی گشتی لە یەک کەسەوە تەنها {count} پەیام لە دوای یەک پیشان دەدات، بۆیە ئەوانی تر لە دەست دەچن. ژمارەیەکی کەمتر لە یەک جاردا بنێرنەوە.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "پردی مەش چالاکە · {count} کەس لە ئەودیوی پردەکە",
    other: "پردی مەش چالاکە · {count} کەس لە ئەودیوی پردەکە",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} هاوتا لە مەودادا",
    other: "{count} هاوتا لە مەودادا",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} هەنگاو دوورە",
    other: "{count} هەنگاو دوورە",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "کرێکان دوایین جار {count} ڕۆژ لەمەوبەر پشکنران. ئەگەر ئەم دەرکەری دراوە لەو کاتەوە کرێکەی زیاد کردبێت، لەوانەیە ناردنەکە کەمێک زیاتر بکەوێت.",
    other:
      "کرێکان دوایین جار {count} ڕۆژ لەمەوبەر پشکنران. ئەگەر ئەم دەرکەری دراوە لەو کاتەوە کرێکەی زیاد کردبێت، لەوانەیە ناردنەکە کەمێک زیاتر بکەوێت.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "باڵانسەکە بەسەر {count} دەرکەری دراودا دابەش بووە. بیگوازنەوە بۆ یەکێکیان.",
    other:
      "باڵانسەکە بەسەر {count} دەرکەری دراودا دابەش بووە. بیگوازنەوە بۆ یەکێکیان.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} دڵنیانەکراو",
    other: "{count} دڵنیانەکراو",
  },
  "wallet.mint.remove_pending": {
    one: "{count} پارەدان لە {mint} هێشتا یەکلا نەبووەتەوە. لابردنی دەرکەری دراوەکە وازی لێ دەهێنێت، لەگەڵ هەر شتێک کە هێشتا دەیگەڕاندەوە.",
    other:
      "{count} پارەدان لە {mint} هێشتا یەکلا نەبوونەتەوە. لابردنی دەرکەری دراوەکە وازیان لێ دەهێنێت، لەگەڵ هەر شتێک کە هێشتا دەیانگەڕاندەوە.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} پڕکردنەوە چاوەڕێی پارەدانە. هەر جارێک ئەپەکە دەکرێتەوە دووبارە دەپشکنرێتەوە.",
    other:
      "{count} پڕکردنەوە چاوەڕێی پارەدانن. هەر جارێک ئەپەکە دەکرێتەوە دووبارە دەپشکنرێنەوە.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{count} سکەی خەرجنەکراو لە {mints} گەڕێنرایەوە.",
    other: "{count} سکەی خەرجنەکراو لە {mints} گەڕێنرانەوە.",
  },
  "wallet.backup.already_held": {
    one: "{count} سکەی دۆزراوە پێشتر لەم جزدانەدایە، بۆیە دووبارە نەژمێردرا.",
    other: "{count} سکەی دۆزراوە پێشتر لەم جزدانەدان، بۆیە دووبارە نەژمێردران.",
  },
  "wallet.backup.already_spent": {
    one: "{count} سکە دۆزرایەوە بەڵام پێشتر خەرج کرابوو، بۆیە هیچ شتێک زیاد نەکرا. ئەمە ئاساییە: هەر سکەیەک کە تا ئێستا خەرجتان کردبێت هێشتا لەو تۆمارانەدا دەردەکەوێت کە دەرکەری دراو دەیانپارێزێت.",
    other:
      "{count} سکە دۆزرانەوە بەڵام پێشتر خەرج کرابوون، بۆیە هیچ شتێک زیاد نەکرا. ئەمە ئاساییە: هەر سکەیەک کە تا ئێستا خەرجتان کردبێت هێشتا لەو تۆمارانەدا دەردەکەوێت کە دەرکەری دراو دەیانپارێزێت.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} سکە پێشتر خەرج کرابوو و لابرا.",
    other: "{count} سکە پێشتر خەرج کرابوون و لابران.",
  },
  "wallet.activity.show_more": {
    one: "پیشاندانی {count} دانەی تر",
    other: "پیشاندانی {count} دانەی تر",
  },
  "wallet.activity.show_more_a11y": {
    one: "پیشاندانی {count} پارەدانی تر",
    other: "پیشاندانی {count} پارەدانی تر",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} چرکە",
    other: "{count} چرکە",
  },
  "settings.general.retention_days": {
    one: "{count} ڕۆژ",
    other: "{count} ڕۆژ",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} لە {max} زیاد کراوە",
    other: "{count} لە {max} زیاد کراون",
  },
  "settings.network.relay_limit": {
    one: "دەتوانن {count} سێرڤەر زیاد بکەن. بۆ زیادکردنی یەکێکی تر، ئەوە لاببەن.",
    other:
      "دەتوانن {count} سێرڤەر زیاد بکەن. بۆ زیادکردنی یەکێکی تر، یەکێک لاببەن.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} پەیوەستبوونی ڕادیۆیی کراوەیە",
    other: "{count} پەیوەستبوونی ڕادیۆیی کراوەن",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} گواستنەوە",
    other: "{count} گواستنەوە",
  },
  "transfer.badge.a11y": {
    one: "{label}، {count} لە سەد. کردنەوەی گفتوگۆ.",
    other: "{label}، {count} لە سەد. کردنەوەی گفتوگۆ.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "کەسێک لە نزیکە",
    one: "{count} کەس لە نزیکە",
    other: "{count} کەس لە نزیکن",
  },
};

export const ckb = { strings, plurals };

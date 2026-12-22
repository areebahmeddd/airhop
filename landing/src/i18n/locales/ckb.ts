import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "گەڕانەوە بۆ پەڕەی سەرەکی",
  "common.last_updated": "دوایین نوێکردنەوە: {date}",
  "common.swipe": "بۆ بینینی زیاتر ڕابکێشن",

  "nav.aria": "مێنیوی سەرەکی",
  "nav.home": "پەڕەی سەرەکیی Airhop",
  "nav.skip": "پەڕینەوە بۆ ناوەڕۆک",
  "nav.menu.open": "کردنەوەی مێنیو",
  "nav.menu.close": "داخستنی مێنیو",
  "nav.how_it_works": "چۆن کار دەکات",
  "nav.architecture": "پێکهاتە",
  "nav.faq": "پرسیارە باوەکان",

  "footer.aria": "بەشی خوارەوە",
  "footer.tagline": "پەیوەندیکردنی تایبەت لەسەر مەش",
  "footer.group.download": "داگرتن",
  "footer.group.resources": "سەرچاوەکان",
  "footer.group.social": "تۆڕە کۆمەڵایەتییەکان",
  "footer.group.legal": "یاسایی",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "پێکهاتە",
  "footer.link.brand": "کیتی براند",
  "footer.link.faq": "پرسیارە باوەکان",
  "footer.link.x": "X",
  "footer.link.instagram": "Instagram",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "مەرجەکانی خزمەتگوزاری",
  "footer.link.privacy": "سیاسەتی تایبەتێتی",
  "footer.link.license": "مۆڵەتنامەی پڕۆژە",
  "footer.credit": "© دروستکراوە بە {heart} لەلایەن {author}",

  "settings.language.label": "زمان",
  "settings.language.suggestion": "بینینی ئەم پەڕەیە بە کوردی",
  "settings.language.dismiss": "لابردن",
  "settings.theme.group": "ڕووکاری ڕەنگ",
  "settings.theme.light": "ڕووکاری ڕووناک",
  "settings.theme.dark": "ڕووکاری تاریک",

  "home.hero.release": "دوایین وەشان",
  "home.hero.title": "پەیامناردنێک کە بێ ئینتەرنێت کار دەکات.",
  "home.hero.body":
    "مۆبایلە نزیکەکان تۆڕی مەشی Bluetooth دروست دەکەن و پەیامەکانتان بە شفرەکراوی سەرتاسەری تێدەپەڕێنن. {no_servers}، {no_accounts}، {no_tracking}.",
  "home.hero.body.no_servers": "بێ سێرڤەر",
  "home.hero.body.no_accounts": "بێ هەژمار",
  "home.hero.body.no_tracking": "بێ بەدواداچوون",
  "home.hero.download": "داگرتنی ئەپ",
  "home.hero.group.mobile": "مۆبایل",
  "home.hero.group.other": "ئەوانی تر",
  "home.hero.option.zapstore": "واژۆکراو لەسەر Nostr",
  "home.hero.option.apk": "داگرتنی ڕاستەوخۆ",
  "home.hero.option.soon": "بەم زووانە",
  "home.hero.option.relay": "گرێی تێپەڕاندن",
  "home.hero.badges":
    "مۆڵەتی MIT · بەخۆڕایی و سەرچاوەکراوە · لەگەڵ bitchat کار دەکات",

  "home.about.eyebrow": "Airhop چییە",
  "home.about.title": "زۆربەی ئەپەکان پشت بە سێرڤەرێکی ناوەندی دەبەستن.",
  "home.about.sub":
    "سێرڤەر دەکرێت چاودێری بکرێت، دابخرێت یان قەدەغە بکرێت. Airhop هیچ سێرڤەرێکی نییە، بۆیە نە کۆمپانیایەک هەیە فشاری بخرێتە سەر و نە خزمەتگوزارییەک دابخرێت.",
  "home.about.card": "تێڕوانینی تەکنیکی",
  "home.about.link.mesh": "مەشی Bluetooth Low Energy",
  "home.about.link.wire_protocol": "پرۆتۆکۆلی گواستنەوە",
  "home.about.link.security_model": "مۆدێلی پاراستنی",
  "home.about.body.built":
    "Airhop ئەپێکی سەرچاوەکراوەیە بۆ iOS و Android، بۆ پەیامناردنی شفرەکراوی ئامێر بۆ ئامێر لەسەر {mesh}. لەسەر بنەمای {bitchat} دروستکراوە و {wire_protocol} و {security_model} ئەو بەکاردەهێنێتەوە. بەبێ هیچ پەیوەستبوونێک بە ئینتەرنێت کار دەکات، و پەیامەکان خۆکارانە بە ئامێرە نزیکەکاندا تێدەپەڕن (نزیکەی 30 بۆ 50 مەتر بۆ هەر هەنگاوێک لە ناو بینا، زیاتر لە شوێنی کراوە)، تا 7 هەنگاو.",
  "home.about.body.identity":
    "ناسنامەکەتان جووتە کلیلێکە لە جۆری {ed25519}، کە لەسەر ئامێرەکەتان دروست دەکرێت و لە {ios_keychain} یان {android_keystore} هەڵدەگیرێت. هیچ هەژمارێک، هیچ تۆمارکردنێک و هیچ شتێک نییە کە بگاتە سێرڤەرێک، بۆیە سڕینەوەی ئەپەکە هیچ شتێک بەجێ ناهێڵێت کە بە ئێوەوە ببەسترێتەوە.",
  "home.about.body.crypto":
    "هەموو دانیشتنێک پرۆتۆکۆلی {noise} بۆ تەوقەکردنێکی پشتڕاستکراو بەکاردەهێنێت. پەیامە تایبەتە هاوکاتەکان ئەلگۆریتمی {ratchet} بەکاردەهێنن، بۆیە کلیلێک کە دواتر ئاشکرا ببێت ناتوانێت ئەو پەیامانە بکاتەوە کە پێشتر نێردراون. سڕینەوەی بەپەلە هەموو کلیل و پەیامەکان لە کەمتر لە چرکەیەکدا لەناو دەبات.",
  "home.about.body.internet":
    "کاتێک ئێوە و پەیوەندییەکتان لە مەودای Bluetooth دوورن، سێرڤەرەکانی {nostr} وەک پردێکی ئینتەرنێت کار دەکەن، بە پەیامی تایبەتی پێچراو بە شێوەی {nip17}، بۆیە هەر کاتێک هەردووکتان ئۆنلاین بن مەشەکە بە هەموو جیهاندا درێژ دەبێتەوە. پشتگیریی {tor} لەسەر iOS و Android هەیە، بە بەکارهێنانی {arti}، لەگەڵ پردەکانی {obfs4}، {snowflake} و {webtunnel} بۆ ئەو تۆڕانەی Tor قەدەغە دەکەن.",
  "home.about.optional.title":
    "Airhop چەند تایبەتمەندییەکی ئارەزوومەندانەی هەیە کە دەتوانن چالاکیان بکەن:",
  "home.about.optional.payments.label": "پارەدانی ئۆفلاین:",
  "home.about.optional.payments.body":
    "لە ڕێگەی مەشەوە پارە بنێرن و وەربگرن بە پرۆتۆکۆلی {cashu} {ecash}.",
  "home.about.body.compatible":
    "Airhop لە ئاستی پرۆتۆکۆلدا لەگەڵ bitchat گونجاوە. ئامێرێکی Airhop و ئامێرێکی bitchat لەسەر هەمان مەش خۆکارانە یەکتر دەدۆزنەوە و بەبێ هیچ ڕێکخستنێک دەتوانن پەیام ئاڵوگۆڕ بکەن.",

  "home.situations.eyebrow": "کەی پێویستتانە",
  "home.situations.title": "بۆ ئەو ڕۆژەی تۆڕەکە دەکەوێت.",
  "home.situations.sub":
    "کارەساتە سروشتییەکان، بڕانی ئینتەرنێت، خۆپیشاندانی گەورە، یان کۆتایی هەفتەیەکی ئاسایی لە دەرەوەی مەودا.",
  "home.situations.disaster.label": "کارەسات",
  "home.situations.disaster.line":
    "تاوەرەکان کەوتوون. ڕاگەیاندنێک لەسەر تەختەکە دەگاتە هەر کەسێک کە تێدەپەڕێت.",
  "home.situations.offgrid.label": "دوور لە تۆڕ",
  "home.situations.offgrid.line":
    "دوو ڕۆژ لە ڕێگەدا. دوایین هێڵی ئانتێن دوێنێ نەما.",
  "home.situations.protest.label": "خۆپیشاندان",
  "home.situations.protest.line":
    "کۆدێکی QR لەسەر بڵاوکراوەیەک کەناڵێکی شفرەکراو بۆ ڕێپێوانەکە دەکاتەوە.",
  "home.situations.festival.label": "فێستیڤاڵ",
  "home.situations.festival.line":
    "لە شوێنەکە ئانتێن نییە. پەیامەکان بە مۆبایلی خەڵکی نەناسراودا تێدەپەڕن.",

  "home.showcase.eyebrow": "بینینی ئەپەکە",
  "home.showcase.title": "پەیامنێرێکی ئاسایی، ئۆفلاین.",
  "home.showcase.sub":
    "چات، کەناڵ، جزدان و ناسنامە. لە ڕووکەشدا ئاشنا، و مەشێک لە ژێرەوە کارەکە دەکات.",
  "home.showcase.mesh.title": "مەش",
  "home.showcase.mesh.caption":
    "هەموو ئەوانەی لە مەودادان، بەپێی نزیکییان دانراون. پێویست ناکات کەس پێشتر زیاد بکرێت.",
  "home.showcase.mesh.alt":
    "شاشەی مەش لە ئەپی Airhop، کە چوار ئامێری نزیک بەپێی هێزی سیگناڵ لەسەر ڕادارێک نیشان دەدات.",
  "home.showcase.chats.title": "چاتەکان",
  "home.showcase.chats.caption":
    "گفتوگۆی ئاسایی. ئەو مۆبایلانەی هەر پەیامێک دەگوازنەوە ناتوانن بیکەنەوە.",
  "home.showcase.chats.alt":
    "چاتێکی تایبەت لە Airhop لە کاتی بڕانی کارەبادا، کە بە سێ مۆبایلدا تێپەڕێندراوە.",
  "home.showcase.channels.title": "کەناڵەکان",
  "home.showcase.channels.caption":
    "ژووری گشتی بە بچووکیی کۆڵانێک یان بە فراوانیی هەرێمێک، کراوە بۆ هەر کەسێک لەوێ بێت.",
  "home.showcase.channels.alt":
    "شاشەی چاتەکان لە ئەپی Airhop، کە کەناڵە گشتییەکانی سنووردار بە کۆڵان، گەڕەک، شار و هەرێم نیشان دەدات.",
  "home.showcase.wallet.title": "جزدان",
  "home.showcase.wallet.caption":
    "بە Bluetooth پارەی ecash بدەنە ئەو کەسەی لە تەنیشتتانە، بەبێ ئەوەی هیچ مۆبایلێک ئۆنلاین بێت.",
  "home.showcase.wallet.alt":
    "شاشەی جزدان لە ئەپی Airhop، کە باڵانسێکی ecash نیشان دەدات کە دەتوانرێت بە Bluetooth بنێردرێت.",
  "home.showcase.identity.title": "ناسنامە",
  "home.showcase.identity.caption":
    "بێ تۆمارکردن، بێ ژمارەی مۆبایل، بێ ئیمەیڵ. تەنها کلیلێک کە تەنها لەسەر مۆبایلەکەتانە.",
  "home.showcase.identity.alt":
    "شاشەی پرۆفایل لە ئەپی Airhop، کە ناسنامەیەکی دروستکراو لەسەر ئامێرەکە بەبێ هەژمار نیشان دەدات.",

  "home.how.eyebrow": "چۆن کار دەکات",
  "home.how.title": "مەشەکە خۆی دروست دەکات.",
  "home.how.sub":
    "ئامێرە نزیکەکان بە Bluetooth مەشێکی خۆچاککەرەوە دروست دەکەن. کاتێک ئینتەرنێت هەبێت، سێرڤەرەکانی Nostr فراوانی دەکەن، بەبێ هیچ ژێرخانێک کە کەسێک کۆنترۆڵی بکات.",
  "home.how.cta": "خوێندنەوەی پێکهاتە",
  "home.how.paper": "خوێندنەوەی وایتپەیپەر",
  "home.how.discover.title": "دۆزینەوە",
  "home.how.discover.line":
    "ئەو مۆبایلانەی Airhop یان bitchat بەکاردەهێنن خۆکارانە بە Bluetooth یەکتر دەدۆزنەوە. بێ جووتکردن، بێ ڕێکخستن.",
  "home.how.relay.title": "تێپەڕاندن",
  "home.how.relay.line":
    "پەیامێک لە مۆبایلێکەوە بۆ مۆبایلێکی تر دەڕوات، تا 7 هەنگاو. مۆبایلەکانی نێوەڕاست هەرگیز نابینن چی هەڵدەگرن.",
  "home.how.reach.title": "گەیشتنی دوورتر",
  "home.how.reach.line":
    "کاتێک ئینتەرنێت هەبێت، سێرڤەرەکانی Nostr هەمان گفتوگۆ دوورتر دەبەن، بە ئارەزوو لە ڕێگەی Tor.",
  "home.how.diagram": "مەشی BLE · تۆڕی ناوخۆیی ئامێر بۆ ئامێر",
  "home.how.legend.node": "گرێی مەشی BLE (ئۆفلاین)",
  "home.how.legend.relay": "تێپەڕاندنی چەند هەنگاوی (شفرەکراو بە Noise XX)",
  "home.how.legend.bitchat": "گونجاو لەگەڵ bitchat لەسەر هەمان مەش",
  "home.how.legend.nostr": "پردی Nostr (ئینتەرنێت، کاتێک ئۆنلاین بێت)",

  "home.map.aria": "نەخشەی جیهانیی شوێنی سێرڤەرەکانی Nostr",
  "home.map.summary": "پردی Nostr · {relays} لە {locations} لە سەرانسەری جیهان",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}، {relays}",

  "home.features.eyebrow": "چی دەکات",
  "home.features.title": "پەیامنێرێکی ڕاستەقینە، نەک نموونەیەکی نمایشی.",
  "home.features.sub":
    "چات، ناسنامە، تۆڕ و پارە. هەمووی دروستکراوە بۆ ئەوەی بێ سیگناڵ، بێ هەژمار و بێ هیچ ناوەندگیرێک کار بکات.",

  "home.features.messaging.title": "پەیامناردن",
  "home.features.messaging.summary":
    "هەموو ئەوەی پەیامنێرێک هەیەتی، بەبێ هیچ ژێرخانێک لە پشتییەوە.",
  "home.features.messaging.dms.name": "چاتی تایبەت",
  "home.features.messaging.dms.line":
    "شفرەکراوی سەرتاسەری، لەگەڵ ئاگادارکردنەوەی گەیشتن و خوێندنەوە.",
  "home.features.messaging.groups.name": "کەناڵ و گرووپی تایبەت",
  "home.features.messaging.groups.line":
    "بەستەری بانگهێشت بۆ ژوورێک، یان لیستێکی واژۆکراو تا 64 کەس.",
  "home.features.messaging.location.name": "کەناڵەکانی شوێن",
  "home.features.messaging.location.line":
    "ژووری بەستراو بە شوێنێک، لە کۆڵانێکەوە تا هەرێمێک.",
  "home.features.messaging.board.name": "تەختەی ڕاگەیاندن",
  "home.features.messaging.board.line":
    "ڕاگەیاندن کە تا 7 ڕۆژ لە ناوچەیەکدا جێگیر دەکرێن.",
  "home.features.messaging.files.name": "وێنە، ڤیدیۆ و فایل",
  "home.features.messaging.files.line":
    "هەر فۆرماتێک، تا 1 MiB، بێ پێویستی بە سیگناڵ.",
  "home.features.messaging.notes.name": "پەیامی دەنگی",
  "home.features.messaging.notes.line":
    "دەنگی تۆمارکراو، خێراتر لە نووسینی ڕێنمایی.",
  "home.features.messaging.voice.name": "دەنگ و ڤیدیۆی ڕاستەوخۆ",
  "home.features.messaging.voice.line":
    "پەنجە لەسەر مایکەکە ڕابگرن بۆ قسەکردن، یان ڤیدیۆی ڕاستەوخۆ پەخش بکەن، بۆ هەر کەسێک لە مەودادا.",
  "home.features.messaging.ring.name": "زەنگ",
  "home.features.messaging.ring.line":
    "زەنگ بۆ مۆبایلی پەیوەندییەکی نزیک لێبدەن تا سەیری پەیامەکانی بکات.",
  "home.features.messaging.forward.name": "هەڵگرتن و ناردن",
  "home.features.messaging.forward.line":
    "مۆرکراو و لەلایەن مۆبایلێکی نزیکەوە دەبرێت تا دەگاتە دەستیان.",

  "home.features.identity.title": "ناسنامە",
  "home.features.identity.summary":
    "هیچ شتێک بۆ تۆمارکردن، هیچ شتێک بۆ دەستبەسەرداگرتن.",
  "home.features.identity.keys.name": "ناسنامەی جووتە کلیل",
  "home.features.identity.keys.line":
    "لەسەر ئەم مۆبایلە دروستکراوە، لە کلیلدانی سیستەم هەڵگیراوە.",
  "home.features.identity.names.name": "ناوی ئاسان بۆ خوێندنەوە",
  "home.features.identity.names.line":
    "لە کلیلەکەتان وەرگیراوە، هەرگیز هەڵنابژێردرێت و تۆمار ناکرێت.",
  "home.features.identity.qr.name": "پەیوەندی بە QR",
  "home.features.identity.qr.line":
    "یەک سکان کلیلەکانیان دەهێنێت، نەک تەنها ناوەکەیان.",
  "home.features.identity.forward.name": "پاراستنی پەیامە پێشووەکان",
  "home.features.identity.forward.line":
    "کلیلێکی ئاشکرابوو ناتوانێت پەیامە ڕابردووەکان بکاتەوە.",
  "home.features.identity.move.name": "گواستنەوە بۆ مۆبایلی نوێ",
  "home.features.identity.move.line":
    "چات و جزدان دەگوازرێنەوە، پاشان مۆبایلە کۆنەکە خۆی دەسڕێتەوە.",
  "home.features.identity.panic.name": "سڕینەوەی بەپەلە",
  "home.features.identity.panic.line":
    "هەموو کلیل و پەیامێک لە کەمتر لە چرکەیەکدا لەناو دەبرێت.",

  "home.features.networking.title": "تۆڕ",
  "home.features.networking.summary": "مۆبایلەکان خۆیان تۆڕەکەن.",
  "home.features.networking.mesh.name": "مەشی Bluetooth",
  "home.features.networking.mesh.line":
    "بێ ئینتەرنێت، بێ ڕاوتەر، لەسەر ئەو مۆبایلانەی خەڵک پێشتر هەیانە.",
  "home.features.networking.hops.name": "تێپەڕاندنی چەند هەنگاوی",
  "home.features.networking.hops.line":
    "هەموو مۆبایلێک پەیامەکان تێدەپەڕێنێت، تا 7 هەنگاو.",
  "home.features.networking.wifi.name": "ڕێگەی خێرای Wi-Fi",
  "home.features.networking.wifi.line":
    "گواستنەوەی خێراتر لە نێوان دوو Android یان دوو iPhone.",
  "home.features.networking.lan.name": "تۆڕی ناوخۆیی",
  "home.features.networking.lan.line":
    "Wi-Fi ی هاوبەش یان هۆتسپۆت، iPhone و Android پێکەوە.",
  "home.features.networking.bridge.name": "پردی مەش",
  "home.features.networking.bridge.line":
    "لە ڕێگەی ئینتەرنێتەوە چاتی گشتیتان بە کۆمەڵێک خەڵکی دەرەوەی مەودا دەبەستێتەوە.",
  "home.features.networking.bitchat.name": "گونجاو لەگەڵ bitchat",
  "home.features.networking.bitchat.line":
    "هەردوو ئەپ بەبێ ڕێکخستن دەچنە ناو هەمان مەش.",

  "home.features.internet.title": "ئینتەرنێت",
  "home.features.internet.summary": "درێژکراوەیەک، هەرگیز پێداویستییەک نا.",
  "home.features.internet.nostr.name": "Nostr وەک یەدەگ",
  "home.features.internet.nostr.line":
    "چاتی تایبەت و کەناڵەکانی شوێن لە دەرەوەی مەودای ڕادیۆش بەردەوام دەبن.",
  "home.features.internet.relays.name": "دۆزینەوەی سێرڤەری جوگرافی",
  "home.features.internet.relays.line":
    "300+ سێرڤەری گشتیی سەربەخۆ، هیچیان هی ئێمە نییە.",
  "home.features.internet.gateway.name": "دەروازەی ئینتەرنێت",
  "home.features.internet.gateway.line":
    "ئینتەرنێتەکەتان بە قەرز بدەن تا مۆبایلێکی ئۆفلاینی نزیک بگاتە کەناڵەکانی شوێن.",
  "home.features.internet.tor.name": "پشتگیریی Tor",
  "home.features.internet.tor.line":
    "لەسەر هەردوو پلاتفۆرم لە ڕێگەی Tor دەڕوات، بۆیە سێرڤەرەکان هەرگیز ناونیشانی IP ی ئێوە نابینن.",

  "home.features.optional.title": "ئارەزوومەندانە",
  "home.features.optional.summary":
    "لە بنەڕەتدا ناچالاک. چالاک هەر کاتێک بتانەوێت.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "پارە بدەن بەو کەسەی لە تەنیشتتانە، بەبێ ئەوەی هیچ مۆبایلێک ئۆنلاین بێت.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "لە ڕێگەی تۆڕی Lightning بە بیتکۆین جزدانەکەتان پڕبکەنەوە یان پارە دەربهێنن.",
  "home.features.optional.nutzaps.name": "بەخشیشی Cashu",
  "home.features.optional.nutzaps.line":
    "پارە بدەن بە پەیوەندییەکی Nostr، داخراو بە کلیلەکەی تا تەنها خۆی بتوانێت خەرجی بکات.",
  "home.features.optional.recovery.name": "گەڕاندنەوەی جزدان",
  "home.features.optional.recovery.line":
    "12 وشە باڵانسەکەتان لەسەر مۆبایلێکی نوێ دەگەڕێننەوە.",

  "home.compare.eyebrow": "بەراوردکردن",
  "home.compare.title": "ئۆفلاین، بێ ئامێری زیادە، و کراوە.",
  "home.compare.sub":
    "هەموو ئەپێک لێرە لە شتێکدا باشە. تەنها هەندێکیان کار دەکەن کاتێک تۆڕەکە کار ناکات.",
  "home.compare.col.project": "پڕۆژە",
  "home.compare.col.transport": "گواستنەوە",
  "home.compare.col.encryption": "شفرەکردن",
  "home.compare.col.offline": "بێ ئینتەرنێت کار دەکات",
  "home.compare.col.hardware_free": "بێ ئامێری زیادە",
  "home.compare.col.open_source": "سەرچاوەکراوە",
  "home.compare.mark.yes": "بەڵێ",
  "home.compare.mark.no": "نەخێر",
  "home.compare.mark.partial":
    "بەشەکی، کلاینتەکان سەرچاوەکراوەن، بەڵام سێرڤەرەکان نا",
  "home.compare.mark.partial_hint":
    "کلاینتەکان سەرچاوەکراوەن، بەڵام سێرڤەرەکان نا",
  "home.compare.transport.servers": "سێرڤەری ناوەندی",
  "home.compare.transport.onion": "ڕێڕەوی پیازی (گرێی خزمەتگوزاری)",
  "home.compare.transport.nostr": "سێرڤەرەکانی Nostr",
  "home.compare.transport.lora": "ڕادیۆی LoRa",
  "home.compare.transport.sub_ghz": "ڕادیۆی sub-GHz ی تایبەت بە کۆمپانیا",

  "home.explore.eyebrow": "کراوە و ڕاستگۆ",
  "home.explore.title": "هەموو بانگەشەیەک لێرە دەتوانرێت بپشکنرێت.",
  "home.explore.sub":
    "کۆد، پرۆتۆکۆل و پلانەکان گشتین. سنوورەکانیش هەروەها. پێش ئەوەی قسەی ئێمە باوەڕ بکەن، خۆتان بیانپشکنن.",
  "home.explore.audit.chip": "وردبینی چاوەڕوانە",
  "home.explore.audit.headline":
    "هێشتا هیچ وردبینییەکی دەرەکیی پاراستن بۆ Airhop نەکراوە.",
  "home.explore.audit.body":
    "{headline} هەموو کۆدەکە بە کەسی پێداچوونەوەی بۆ دەکرێت و پێش بڵاوکردنەوە لەلایەن {review} دەپشکنرێت، و ئەو کتێبخانەی شفرەکردنەی بەکاری دەهێنێت لەلایەن Cure53 وردبینی بۆ کراوە، بەڵام ئەمە جێگەی وردبینییەکی فەرمیی خودی ئەپەکە ناگرێتەوە. وردبینییەک بۆ {version} پلان کراوە. تا ئەو کاتە بۆ بەکارهێنانی هەستیار پشتی پێ مەبەستن.",
  "home.explore.audit.link.review": "بریکاری پێداچوونەوەی پاراستن",
  "home.explore.source.title": "کۆدی سەرچاوە",
  "home.explore.source.desc":
    "هەمووی لەسەر GitHub بە مۆڵەتی MIT. کێشە، داواکاریی گۆڕانکاری و گفتوگۆکان کراوەن.",
  "home.explore.protocol.title": "وردەکاریی پرۆتۆکۆل",
  "home.explore.protocol.desc":
    "فۆرماتی وردی گواستنەوە، ناسێنەرەکانی UUID ی BLE و نەگۆڕەکان، هاوبەش لەگەڵ bitchat.",
  "home.explore.architecture.title": "پێکهاتە",
  "home.explore.architecture.desc":
    "شیکردنەوەی تەکنیکیی تەواو، لە دەستلێدان لە «ناردن» تا بایتەکانی سەر ڕادیۆ.",
  "home.explore.roadmap.title": "نەخشەڕێگا",
  "home.explore.roadmap.desc":
    "ئامانجی وەشانەکان لە v0.5.0 تا v2.0.0، لەگەڵ وردبینییە پلانکراوەکە.",
  "home.explore.vision.title": "دیدگا",
  "home.explore.vision.desc":
    "بۆچی Airhop هەیە، و ئەو بنەمایانەی لە ژێر فشاردا ناگۆڕێن.",
  "home.explore.brand.title": "کیتی براند",
  "home.explore.brand.desc":
    "باڵندە پیکسڵییەکە، تۆکنەکانی ڕەنگ و فۆنت، کەرەستەی ڕۆژنامەوانی و دەقی ئامادە.",

  "home.contribute.eyebrow": "پشتگیریی ئەم پڕۆژەیە",
  "home.contribute.title": "سەربەخۆ، و بە ئاشکرا.",
  "home.contribute.sub":
    "نە وەبەرهێنەر هەیە، نە ڕیکلام، نە ئاستی پارەدار. هەموو تایبەتمەندییەک لە هەر حاڵەتێکدا بەخۆڕایی دەمێنێتەوە، و پارەی کارەکە ئەو کەسانە دابینی دەکەن کە بە سوودی دەزانن.",
  "home.contribute.sponsor.donate": "بەخشینی یەکجار",
  "home.contribute.sponsor.github": "پشتگیری لەسەر GitHub",

  "page.architecture.eyebrow": "بەڵگەنامەکان",
  "page.architecture.title": "پێکهاتە",
  "page.architecture.toc": "لەم پەڕەیەدا",

  "page.faq.eyebrow": "پرسیارە باوەکان",
  "page.faq.title": "ئەو پرسیارانەی زۆر دەکرێن",
  "page.faq.meta": "پرسیارە باوەکان دەربارەی Airhop.",
  "page.faq.contact":
    "ئەو پرسیارانەی لێرە وەڵام نەدراونەتەوە دەتوانرێت بنێردرێن بۆ {email} یان بە کردنەوەی گفتوگۆیەک لەسەر {github} بخرێنە ڕوو.",

  "page.brand.eyebrow": "براند",
  "page.brand.title": "کیتی براند",
  "page.brand.meta":
    "کەرەستە و ڕێساکان بۆ هێنانی Airhop لە وتارێک، لیستێکی فرۆشگا، وتاردانێک یان README. بەخۆڕایی بۆ ئاماژەپێدان و ڕۆژنامەوانی.",

  "page.legal.eyebrow": "یاسایی",
  "page.privacy.title": "سیاسەتی تایبەتێتی",
  "page.terms.title": "مەرجەکانی خزمەتگوزاری",

  "page.notfound.title": "پەڕەکە نەدۆزرایەوە",
  "page.notfound.body":
    "ئەو پەڕەیەی بەدوایدا دەگەڕێن بوونی نییە یان گوازراوەتەوە.",

  "page.english_only": "ئەم پەڕەیە تەنها بە ئینگلیزی بەردەستە.",

  "seo.breadcrumb.home": "سەرەکی",

  "seo.home.title": "Airhop — پەیامنێری تایبەت کە بێ ئینتەرنێت کار دەکات",
  "seo.home.description":
    "پەیامناردنی تایبەتی ئامێر بۆ ئامێر بۆ iOS و Android. بێ ئینتەرنێت، بێ سێرڤەر، بێ هەژمار. لە هەر شوێنێک لە ڕێگەی مەشی Bluetooth پەیام بگۆڕنەوە.",

  "seo.architecture.title": "پێکهاتە — Airhop",
  "seo.architecture.description":
    "Airhop لە سەرەوە تا خوارەوە چۆن کار دەکات: ناسنامە، هەڵبژاردنی ڕێگەی گواستنەوە، مەشی Bluetooth، شفرەکردن، چینی ئینتەرنێت، Tor، پارەی ecash ی ئۆفلاین، و فۆرماتی گواستنەوەی گونجاو لەگەڵ bitchat.",
  "seo.architecture.breadcrumb": "پێکهاتە",
  "seo.architecture.headline": "پێکهاتەی Airhop",
  "seo.architecture.summary":
    "شیکردنەوەی تەکنیکیی تەواوی Airhop: ناسنامە، ڕێگاکانی گواستنەوە، مەشی Bluetooth، شفرەکردن، چینی ئینتەرنێتی Nostr، Tor، جزدانی Cashu، و فۆرماتی گواستنەوە.",

  "seo.faq.title": "پرسیارە باوەکان — Airhop",
  "seo.faq.description":
    "وەڵام دەربارەی پەیامناردنی مەشی Bluetooth لە Airhop، شفرەکردن، پارەدانی ئۆفلاین، چینی ئینتەرنێتی Nostr و گونجان لەگەڵ bitchat.",
  "seo.faq.breadcrumb": "پرسیارە باوەکان",

  "seo.brand.title": "کیتی براند — Airhop",
  "seo.brand.description":
    "کیتی براندی Airhop: نیشانەی باڵندە پیکسڵییەکە، لۆگۆی ناو، تۆکنەکانی ڕەنگ و فۆنت، کەرەستەی ڕۆژنامەوانی و دەقی ئامادە.",
  "seo.brand.breadcrumb": "کیتی براند",

  "seo.privacy.title": "سیاسەتی تایبەتێتی — Airhop",
  "seo.privacy.description":
    "Airhop چۆن مامەڵە لەگەڵ داتا دەکات: بێ هەژمار، بێ سێرڤەر، بێ بەدواداچوون. ناسنامە و پەیامەکانتان لەسەر ئامێرەکەتان دەمێننەوە.",
  "seo.privacy.breadcrumb": "سیاسەتی تایبەتێتی",

  "seo.terms.title": "مەرجەکانی خزمەتگوزاری — Airhop",
  "seo.terms.description":
    "ئەو مەرجانەی بەکارهێنانی ئەپ و ماڵپەڕی Airhop ڕێکدەخەن.",
  "seo.terms.breadcrumb": "مەرجەکانی خزمەتگوزاری",

  "seo.notfound.title": "پەڕەکە نەدۆزرایەوە — Airhop",
  "seo.notfound.description":
    "ئەو پەڕەیەی بەدوایدا دەگەڕێن بوونی نییە یان گوازراوەتەوە.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} سێرڤەر",
    other: "{count} سێرڤەر",
  },
  "home.map.locations": {
    one: "{count} شوێن",
    other: "{count} شوێن",
  },
};

export const locale: Locale = { strings, plurals };

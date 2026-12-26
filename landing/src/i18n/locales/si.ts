import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "මුල් පිටුවට ආපසු",
  "common.last_updated": "අවසන් වරට යාවත්කාලීන කළේ: {date}",
  "common.swipe": "ගවේෂණය කිරීමට ස්වයිප් කරන්න",

  "nav.aria": "ප්‍රධාන",
  "nav.home": "Airhop මුල් පිටුව",
  "nav.skip": "අන්තර්ගතයට යන්න",
  "nav.architecture": "ව්‍යුහය",
  "nav.whitepaper": "ශ්වේත පත්‍රිකාව",
  "nav.faq": "නිති අසන පැන",

  "footer.aria": "පාදකය",
  "footer.tagline": "පෞද්ගලික මෙෂ් සන්නිවේදනය",
  "footer.group.download": "බාගන්න",
  "footer.group.resources": "සම්පත්",
  "footer.group.social": "සමාජ මාධ්‍ය",
  "footer.group.legal": "නීතිමය",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ව්‍යුහය",
  "footer.link.brand": "සන්නාම කට්ටලය",
  "footer.link.blog": "බ්ලොග්",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "සේවා නියමයන්",
  "footer.link.privacy": "රහස්‍යතා ප්‍රතිපත්තිය",
  "footer.link.license": "ව්‍යාපෘති බලපත්‍රය",
  "footer.credit": "© {heart} සමඟ {author} විසින් නිර්මාණය කරන ලදී",

  "settings.language.label": "භාෂාව",
  "settings.language.suggestion": "මෙම පිටුව සිංහලෙන් බලන්න",
  "settings.language.dismiss": "වසන්න",
  "settings.theme.group": "වර්ණ තේමාව",
  "settings.theme.light": "ආලෝකමත් තේමාව",
  "settings.theme.dark": "අඳුරු තේමාව",

  "home.hero.release": "නවතම නිකුතුව",
  "home.hero.title": "අන්තර්ජාලය නොමැතිව ක්‍රියා කරන පණිවිඩ යැවීම.",
  "home.hero.body":
    "අසල ඇති දුරකථන Bluetooth මෙෂ් ජාලයක් සාදා, ඔබේ පණිවිඩ අන්තයේ සිට අන්තය දක්වා සංකේතනය කර යොමු කරයි. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "සේවාදායක නැත",
  "home.hero.body.no_accounts": "ගිණුම් නැත",
  "home.hero.body.no_tracking": "ලුහුබැඳීම් නැත",
  "home.hero.download": "යෙදුම බාගන්න",
  "home.hero.group.mobile": "ජංගම",
  "home.hero.group.other": "වෙනත්",
  "home.hero.option.zapstore": "Nostr මත අත්සන් කළ",
  "home.hero.option.apk": "සෘජු බාගැනීම",
  "home.hero.option.soon": "ළඟදීම",
  "home.hero.option.relay": "යොමු උපාංගය",
  "home.hero.badges":
    "MIT බලපත්‍රය · නොමිලේ සහ විවෘත මූලාශ්‍ර · bitchat සමඟ ක්‍රියා කරයි",

  "home.about.eyebrow": "Airhop යනු කුමක්ද",
  "home.about.title": "බොහෝ යෙදුම් මධ්‍යම සේවාදායකයක් මත රඳා පවතී.",
  "home.about.sub":
    "සේවාදායකයක් නිරීක්ෂණය කිරීමට, වසා දැමීමට හෝ අවහිර කිරීමට හැක. Airhop හට සේවාදායකයක් නැත, එබැවින් බලපෑම් කිරීමට සමාගමක් හෝ වසා දැමීමට සේවාවක් නැත.",
  "home.about.card": "තාක්ෂණික දළ විශ්ලේෂණය",
  "home.about.link.mesh": "Bluetooth Low Energy මෙෂ් ජාලය",
  "home.about.link.wire_protocol": "සන්නිවේදන ප්‍රොටෝකෝලය",
  "home.about.link.security_model": "ආරක්ෂක ආකෘතිය",
  "home.about.body.built":
    "Airhop යනු {mesh} හරහා සංකේතනය කළ, උපාංගයෙන් උපාංගයට පණිවිඩ යැවීම සඳහා වූ විවෘත මූලාශ්‍ර, බහු-වේදිකා යෙදුමකි. එය {bitchat} හි පදනම මත ගොඩනගා ඇති අතර, එහි {wire_protocol} සහ {security_model} නැවත භාවිත කරයි. එය කිසිදු අන්තර්ජාල සම්බන්ධයක් නොමැතිව ක්‍රියා කරන අතර, පණිවිඩ අසල ඇති උපාංග හරහා ස්වයංක්‍රීයව යොමු වේ (ගෘහස්ථව එක් පියවරකට දළ වශයෙන් මීටර් 30 සිට 50 දක්වා, එළිමහනේ ඊටත් වඩා දුරට), පියවර 7ක් දක්වා.",
  "home.about.body.identity":
    "ඔබේ අනන්‍යතාව ඔබේ උපාංගයේම ජනනය කර {ios_keychain} හෝ {android_keystore} තුළ ගබඩා කරන {ed25519} යතුරු යුගලයකි. ගිණුම් නැත, ලියාපදිංචි කිරීම් නැත, කිසිදු සේවාදායකයක් ස්පර්ශ කරන කිසිවක් ද නැත, එබැවින් යෙදුම මැකූ විට ඔබ වෙත ආපසු සම්බන්ධ වන කිසිවක් ඉතිරි නොවේ.",
  "home.about.body.crypto":
    "සෑම සැසියක්ම සත්‍යාපිත හෑන්ඩ්ෂේක් එකක් සඳහා {noise} ප්‍රොටෝකෝලය භාවිත කරයි. සජීවී සෘජු පණිවිඩ {ratchet} ඇල්ගොරිතමය භාවිත කරන බැවින්, පසුව කාන්දු වන යතුරකට දැනටමත් යැවූ පණිවිඩ විවෘත කළ නොහැක. හදිසි මකා දැමීම තත්පරයකටත් අඩු කාලයකින් සියලු යතුරු සහ පණිවිඩ විනාශ කරයි.",
  "home.about.body.internet":
    "ඔබ සහ සම්බන්ධතාවක් Bluetooth පරාසයෙන් බැහැරව සිටින විට, {nostr} රිලේ අන්තර්ජාල පාලමක් ලෙස සේවය කරයි. ඒවා {nip17} ආකෘතියේ, තෑග්ගක් සේ ඔතන ලද සෘජු පණිවිඩ භාවිත කරන බැවින්, ඔබ දෙදෙනාම සබැඳිව සිටින ඕනෑම විටෙක මෙෂ් ජාලය ලොව පුරා විහිදේ. {arti} භාවිතයෙන් iOS සහ Android යන දෙකෙහිම {tor} සහාය ඇති අතර, Tor අවහිර කරන ජාල සඳහා {obfs4}, {snowflake} සහ {webtunnel} සේතු ද ඇත.",
  "home.about.optional.title":
    "ඔබට ක්‍රියාත්මක කළ හැකි විකල්ප විශේෂාංග Airhop සතුව ඇත:",
  "home.about.optional.payments.label": "අන්තර්ජාලය නොමැතිව ගෙවීම්:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} ප්‍රොටෝකෝලය භාවිතයෙන් මෙෂ් ජාලය හරහා ගෙවීම් යවන්න සහ ලබා ගන්න.",
  "home.about.body.compatible":
    "Airhop ප්‍රොටෝකෝල මට්ටමින් bitchat සමඟ ගැළපේ. එකම මෙෂ් ජාලයේ ඇති Airhop උපාංගයක් සහ bitchat උපාංගයක් ස්වයංක්‍රීයව එකිනෙකා සොයාගෙන, කිසිදු සැකසීමකින් තොරව පණිවිඩ හුවමාරු කර ගත හැක.",

  "home.situations.eyebrow": "ඔබට අවශ්‍ය වන විට",
  "home.situations.title": "ජාලය බිඳ වැටෙන දිනය සඳහා.",
  "home.situations.sub":
    "ස්වාභාවික ආපදා, අන්තර්ජාල විසන්ධි කිරීම්, මහා විරෝධතා, හෝ පරාසයෙන් බැහැර සාමාන්‍ය සති අන්තයක්.",
  "home.situations.disaster.label": "ආපදා",
  "home.situations.disaster.line":
    "කුළුණු බිඳ වැටී ඇත. පුවරුවේ ඇති දැන්වීමක් පසුකර යන ඕනෑම කෙනෙකුට ළඟා වේ.",
  "home.situations.offgrid.label": "ජාලයෙන් බැහැරව",
  "home.situations.offgrid.line":
    "කඳු මඟේ දින දෙකක් ගෙවී ඇත. අවසාන සංඥා තීරුවත් ඊයේ අතුරුදහන් විය.",
  "home.situations.protest.label": "විරෝධතා",
  "home.situations.protest.line":
    "පත්‍රිකාවක ඇති QR කේතයක් පාගමන සඳහා සංකේතනය කළ නාලිකාවක් විවෘත කරයි.",
  "home.situations.festival.label": "උත්සව",
  "home.situations.festival.line":
    "උත්සව භූමියේ සංඥා නැත. පණිවිඩ නාඳුනන අයගේ දුරකථන හරහා පියවරෙන් පියවර ගමන් කරයි.",

  "home.showcase.eyebrow": "යෙදුම බලන්න",
  "home.showcase.title": "සාමාන්‍ය පණිවිඩ යෙදුමක්, අන්තර්ජාලය නොමැතිව.",
  "home.showcase.sub":
    "කතාබස්, නාලිකා, පසුම්බියක් සහ අනන්‍යතාවක්. මතුපිටින් හුරුපුරුදුයි, යටින් මෙෂ් ජාලයක් වැඩ කරයි.",
  "home.showcase.mesh.title": "මෙෂ්",
  "home.showcase.mesh.caption":
    "පරාසය තුළ සිටින සියලු දෙනා, කෙතරම් ළඟින් සිටිනවාද යන්න අනුව පෙන්වයි. කිසිවෙකු මුලින් එක් කළ යුතු නැත.",
  "home.showcase.mesh.alt":
    "Airhop යෙදුමේ මෙෂ් තිරය, සංඥා ප්‍රබලතාව අනුව රේඩාරයක් මත සකසා ඇති අසල සිටින පුද්ගලයන් හතර දෙනෙකු පෙන්වයි.",
  "home.showcase.chats.title": "කතාබස්",
  "home.showcase.chats.caption":
    "සාමාන්‍ය සංවාද. එක් එක් පණිවිඩය ඉදිරියට ගෙන යන දුරකථනවලට එය විවෘත කළ නොහැක.",
  "home.showcase.chats.alt":
    "විදුලිය ඇනහිටීමක් අතරතුර, දුරකථන තුනක් හරහා යොමු කළ Airhop සෘජු පණිවිඩ සංවාදයක්.",
  "home.showcase.channels.title": "නාලිකා",
  "home.showcase.channels.caption":
    "එක් වීදි කොටසක් තරම් කුඩා හෝ කලාපයක් තරම් පුළුල් පොදු කාමර, එහි සිටින ඕනෑම කෙනෙකුට විවෘතයි.",
  "home.showcase.channels.alt":
    "Airhop යෙදුමේ කතාබස් තිරය, වීදි කොටසකට, පෙදෙසකට, නගරයකට සහ කලාපයකට සීමා වූ පොදු නාලිකා ලැයිස්තුගත කරයි.",
  "home.showcase.wallet.title": "පසුම්බිය",
  "home.showcase.wallet.caption":
    "දුරකථන දෙකම සබැඳි නොවී, Bluetooth හරහා ඔබ අසල සිටින කෙනෙකුට ecash දෙන්න.",
  "home.showcase.wallet.alt":
    "Airhop යෙදුමේ පසුම්බි තිරය, Bluetooth හරහා යැවිය හැකි ecash ශේෂයක් පෙන්වයි.",
  "home.showcase.identity.title": "අනන්‍යතාව",
  "home.showcase.identity.caption":
    "ලියාපදිංචියක් නැත, දුරකථන අංකයක් නැත, ඊමේල් නැත. ඔබේ දුරකථනයේ පමණක් පවතින යතුරක් පමණි.",
  "home.showcase.identity.alt":
    "Airhop යෙදුමේ පැතිකඩ තිරය, ගිණුමක් නොමැතිව උපාංගයේ ජනනය කළ අනන්‍යතාවක් පෙන්වයි.",

  "home.how.eyebrow": "ක්‍රියා කරන ආකාරය",
  "home.how.title": "මෙෂ් ජාලය තනිවම සැකසේ.",
  "home.how.sub":
    "අසල ඇති උපාංග Bluetooth හරහා තමන්ම සුවවන මෙෂ් ජාලයක් සාදයි. අන්තර්ජාලය ඇති විට Nostr රිලේ එය විහිදුවයි, කිසිවෙකුගේ පාලනයේ ඇති යටිතල පහසුකම් නොමැතිව.",
  "home.how.discover.title": "සොයාගන්න",
  "home.how.discover.line":
    "Airhop හෝ bitchat ධාවනය වන දුරකථන Bluetooth හරහා ස්වයංක්‍රීයව එකිනෙකා සොයා ගනී. යුගල කිරීමක් නැත, සැකසීමක් නැත.",
  "home.how.relay.title": "යොමු කිරීම",
  "home.how.relay.line":
    "පණිවිඩයක් දුරකථනයෙන් දුරකථනයට, පියවර 7ක් දක්වා ගමන් කරයි. අතරමැද දුරකථනවලට ඒවා රැගෙන යන දේ කිසි විටෙක නොපෙනේ.",
  "home.how.reach.title": "වඩා දුරට ළඟා වන්න",
  "home.how.reach.line":
    "අන්තර්ජාලය ඇති විට, Nostr රිලේ එම සංවාදයම වඩා දුරට රැගෙන යයි, අවශ්‍ය නම් Tor හරහා.",
  "home.how.diagram": "BLE මෙෂ් · ප්‍රාදේශීය උපාංග අතර ජාලය",
  "home.how.legend.node": "BLE මෙෂ් උපාංගය (අන්තර්ජාලය නොමැතිව)",
  "home.how.legend.relay": "බහු-පියවර යොමු කිරීම (Noise XX සංකේතනය කළ)",
  "home.how.legend.bitchat": "එකම මෙෂ් ජාලයේ bitchat සමඟ ගැළපේ",
  "home.how.legend.nostr": "Nostr පාලම (අන්තර්ජාලය, සබැඳි විට)",

  "home.map.aria": "Nostr රිලේ ස්ථාන දැක්වෙන ලෝක සිතියම",
  "home.map.summary": "Nostr පාලම · ලොව පුරා {locations} තුළ {relays}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "එය කරන දේ",
  "home.features.title": "සැබෑ පණිවිඩ යෙදුමක්, නිරූපණයක් නොවේ.",
  "home.features.sub":
    "කතාබහ, අනන්‍යතාව, ජාලකරණය සහ මුදල්. සංඥාවක්, ගිණුමක් හෝ අතරමැදියෙකු නොමැතිව ක්‍රියා කිරීමට ගොඩනගා ඇත.",

  "home.features.messaging.title": "පණිවිඩ යැවීම",
  "home.features.messaging.summary":
    "පණිවිඩ යෙදුමක ඇති සියල්ල, පිටුපසින් කිසිදු යටිතල පහසුකමක් නොමැතිව.",
  "home.features.messaging.dms.name": "පෞද්ගලික සෘජු පණිවිඩ",
  "home.features.messaging.dms.line":
    "අන්තයේ සිට අන්තය දක්වා සංකේතනය කළ, භාරදීමේ සහ කියවීමේ තහවුරු කිරීම් සමඟ.",
  "home.features.messaging.groups.name": "පෞද්ගලික නාලිකා සහ කණ්ඩායම්",
  "home.features.messaging.groups.line":
    "කාමරයකට ආරාධනා සබැඳි, නැතහොත් සාමාජිකයන් 64 දක්වා අත්සන් කළ ලැයිස්තුවක්.",
  "home.features.messaging.location.name": "ස්ථාන නාලිකා",
  "home.features.messaging.location.line":
    "එක් වීදි කොටසක සිට කලාපයක් දක්වා, ස්ථානයකට බැඳුණු කාමර.",
  "home.features.messaging.board.name": "දැන්වීම් පුවරුව",
  "home.features.messaging.board.line": "ප්‍රදේශයකට දින 7ක් දක්වා පළ කළ දැන්වීම්.",
  "home.features.messaging.files.name": "ඡායාරූප, වීඩියෝ සහ ගොනු",
  "home.features.messaging.files.line":
    "ඕනෑම ආකෘතියක්, 1 MiB දක්වා, සංඥාවක් අවශ්‍ය නැත.",
  "home.features.messaging.notes.name": "හඬ සටහන්",
  "home.features.messaging.notes.line":
    "පටිගත කළ හඬ, මඟ පෙන්වීම් ටයිප් කිරීමට වඩා වේගවත්.",
  "home.features.messaging.voice.name": "සජීවී හඬ සහ වීඩියෝ",
  "home.features.messaging.voice.line":
    "කතා කිරීමට මයික් එක ඔබාගෙන සිටින්න, නැතහොත් පරාසය තුළ සිටින ඕනෑම කෙනෙකුට සජීවී වීඩියෝ විකාශය කරන්න.",
  "home.features.messaging.ring.name": "සීනුව නාද කරන්න",
  "home.features.messaging.ring.line":
    "අසල සිටින සම්බන්ධතාවක දුරකථනය නාද කරවන්න, එවිට ඔවුන් තම පණිවිඩ පරීක්ෂා කරයි.",
  "home.features.messaging.forward.name": "ගබඩා කර ඉදිරියට යැවීම",
  "home.features.messaging.forward.line":
    "මුද්‍රා තබා, ලබන්නා වෙත ළඟා වන තෙක් අසල දුරකථනයක් රැගෙන යයි.",

  "home.features.identity.title": "අනන්‍යතාව",
  "home.features.identity.summary":
    "ලියාපදිංචි කිරීමට කිසිවක් නැත, රාජසන්තක කිරීමට කිසිවක් නැත.",
  "home.features.identity.keys.name": "යතුරු යුගල අනන්‍යතාව",
  "home.features.identity.keys.line":
    "මෙම දුරකථනයේම සාදා, මෙහෙයුම් පද්ධතියේ යතුරු දාමයේ ගබඩා කෙරේ.",
  "home.features.identity.names.name": "කියවීමට පහසු නම්",
  "home.features.identity.names.line":
    "ඔබේ යතුරෙන් ව්‍යුත්පන්න වේ, කිසි විටෙක තෝරා ගැනීමක් හෝ ලියාපදිංචි කිරීමක් නැත.",
  "home.features.identity.qr.name": "QR සම්බන්ධතා",
  "home.features.identity.qr.line":
    "එක් ස්කෑන් කිරීමක් ඔවුන්ගේ නම පමණක් නොව, යතුරු ද රැගෙන එයි.",
  "home.features.identity.forward.name": "ඉදිරි රහස්‍යභාවය",
  "home.features.identity.forward.line":
    "කාන්දු වූ යතුරකට පැරණි පණිවිඩ අගුලු හැරිය නොහැක.",
  "home.features.identity.move.name": "නව දුරකථනයකට මාරු කිරීම",
  "home.features.identity.move.line":
    "කතාබස් සහ පසුම්බිය මාරු වේ, ඉන්පසු පැරණි දුරකථනය තමන්ම මුළුමනින් මකා දමයි.",
  "home.features.identity.panic.name": "හදිසි මකා දැමීම",
  "home.features.identity.panic.line":
    "සෑම යතුරක්ම සහ පණිවිඩයක්ම තත්පරයකටත් අඩු කාලයකින් විනාශ වේ.",

  "home.features.networking.title": "ජාලකරණය",
  "home.features.networking.summary": "දුරකථනම ජාලයයි.",
  "home.features.networking.mesh.name": "Bluetooth මෙෂ්",
  "home.features.networking.mesh.line":
    "අන්තර්ජාලයක් නැත, රවුටරයක් නැත, මිනිසුන් සතුව දැනටමත් ඇති දුරකථන මත.",
  "home.features.networking.hops.name": "බහු-පියවර යොමු කිරීම",
  "home.features.networking.hops.line":
    "සෑම දුරකථනයක්ම පියවර 7ක් දක්වා පණිවිඩ තවදුරටත් යොමු කරයි.",
  "home.features.networking.wifi.name": "Wi-Fi වේගවත් මාර්ගය",
  "home.features.networking.wifi.line":
    "Android දුරකථන දෙකක් හෝ iPhone දෙකක් අතර වේගවත් හුවමාරු.",
  "home.features.networking.lan.name": "ප්‍රාදේශීය ජාලය",
  "home.features.networking.lan.line":
    "බෙදාගත් Wi-Fi හෝ හොට්ස්පොට් එකක්, iPhone සහ Android එකට.",
  "home.features.networking.bridge.name": "මෙෂ් පාලම",
  "home.features.networking.bridge.line":
    "අන්තර්ජාලය හරහා, ඔබේ පොදු කතාබහ පරාසයෙන් බැහැර පිරිසක් හා සම්බන්ධ කරයි.",
  "home.features.networking.bitchat.name": "bitchat සමඟ ගැළපේ",
  "home.features.networking.bitchat.line":
    "යෙදුම් දෙකම කිසිදු සැකසීමකින් තොරව එකම මෙෂ් ජාලයට එක් වේ.",

  "home.features.internet.title": "අන්තර්ජාලය",
  "home.features.internet.summary": "දිගුවක් මිස, කිසි විටෙක අවශ්‍යතාවක් නොවේ.",
  "home.features.internet.nostr.name": "Nostr විකල්පය",
  "home.features.internet.nostr.line":
    "සෘජු පණිවිඩ සහ ස්ථාන නාලිකා රේඩියෝ පරාසයෙන් ඔබ්බටද දිගටම ගලා යයි.",
  "home.features.internet.relays.name": "භූ-රිලේ සොයාගැනීම",
  "home.features.internet.relays.line": "ස්වාධීන පොදු රිලේ 300+, ඒ කිසිවක් අපේ නොවේ.",
  "home.features.internet.gateway.name": "අන්තර්ජාල දොරටුව",
  "home.features.internet.gateway.line":
    "අන්තර්ජාලය නොමැති අසල දුරකථනයකට ස්ථාන නාලිකා වෙත ළඟා වීමට ඔබේ සම්බන්ධය ණයට දෙන්න.",
  "home.features.internet.tor.name": "Tor ඒකාබද්ධ කිරීම",
  "home.features.internet.tor.line":
    "වේදිකා දෙකෙහිම Tor හරහා යවන බැවින්, රිලේවලට ඔබේ IP ලිපිනය කිසි විටෙක නොපෙනේ.",

  "home.features.optional.title": "විකල්ප",
  "home.features.optional.summary":
    "පෙරනිමියෙන් ක්‍රියාවිරහිතයි. ඔබට අවශ්‍ය විට ක්‍රියාත්මකයි.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "දුරකථන දෙකම සබැඳි නොවී ඔබ අසල සිටින කෙනාට ගෙවන්න.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning ජාලය හරහා බිට්කොයින් මඟින් මුදල් එක් කරන්න හෝ මුදල් මාරු කරන්න.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Nostr සම්බන්ධතාවකට ගෙවන්න, ඔවුන්ට පමණක් වියදම් කළ හැකි වන සේ ඔවුන්ගේ යතුරට අගුලු දමා.",
  "home.features.optional.recovery.name": "පසුම්බි ප්‍රතිසාධනය",
  "home.features.optional.recovery.line":
    "වචන 12ක් නව දුරකථනයක ඔබේ ශේෂය යළි ගොඩනගයි.",

  "home.compare.eyebrow": "සැසඳීම",
  "home.compare.title": "අන්තර්ජාලය නොමැතිව, අමතර උපකරණ නොමැතිව, විවෘතව.",
  "home.compare.sub":
    "මෙහි ඇති සෑම යෙදුමක්ම යමකට හොඳයි. ජාලය ක්‍රියා නොකරන විටත් ක්‍රියා කරන්නේ ඒවායින් සමහරක් පමණි.",
  "home.compare.col.project": "ව්‍යාපෘතිය",
  "home.compare.col.transport": "සම්ප්‍රේෂණය",
  "home.compare.col.encryption": "සංකේතනය",
  "home.compare.col.offline": "අන්තර්ජාලය නොමැතිව ක්‍රියා කරයි",
  "home.compare.col.hardware_free": "අමතර උපකරණ අවශ්‍ය නැත",
  "home.compare.col.open_source": "විවෘත මූලාශ්‍ර",
  "home.compare.mark.yes": "ඔව්",
  "home.compare.mark.no": "නැත",
  "home.compare.mark.partial":
    "අර්ධ වශයෙන්, සේවාලාභී යෙදුම් විවෘත මූලාශ්‍ර වුවත් සේවාදායක එසේ නොවේ",
  "home.compare.mark.partial_hint":
    "සේවාලාභී යෙදුම් විවෘත මූලාශ්‍ර වුවත් සේවාදායක එසේ නොවේ",
  "home.compare.transport.servers": "මධ්‍යගත සේවාදායක",
  "home.compare.transport.onion": "ඕනියන් මාර්ගගත කිරීම (සේවා නෝඩ්)",
  "home.compare.transport.nostr": "Nostr රිලේ",
  "home.compare.transport.lora": "LoRa රේඩියෝ",
  "home.compare.transport.sub_ghz": "හිමිකාර sub-GHz රේඩියෝ",

  "home.explore.eyebrow": "විවෘත සහ අවංක",
  "home.explore.title": "මෙහි ඇති සෑම ප්‍රකාශයක්ම පරීක්ෂා කළ හැක.",
  "home.explore.sub":
    "කේතය, ප්‍රොටෝකෝලය සහ සැලසුම් පොදුයි. සීමාවන් ද එසේමයි. අපේ වචනය පිළිගැනීමට පෙර ඒවා ඔබම පරීක්ෂා කරන්න.",
  "home.explore.audit.chip": "විගණනය පොරොත්තුවෙන්",
  "home.explore.audit.headline": "Airhop තවමත් බාහිර ආරක්ෂක විගණනයකට ලක් වී නැත.",
  "home.explore.audit.body":
    "{headline} සියලු කේත නිකුත් කිරීමට පෙර පුද්ගලිකව සමාලෝචනය කර {review} හරහා ද පරීක්ෂා කෙරේ, තවද එය භාවිත කරන ගුප්ත ලේඛන පුස්තකාලය Cure53 විසින් විගණනය කර ඇත, නමුත් එය යෙදුමේම විධිමත් විගණනයකට ආදේශකයක් නොවේ. එවැනි විගණනයක් {version} සඳහා සැලසුම් කර ඇත. එතෙක් සංවේදී භාවිතයන් සඳහා එය මත රඳා නොසිටින්න.",
  "home.explore.audit.link.review": "ආරක්ෂක සමාලෝචන නියෝජිතයා",
  "home.explore.source.title": "මූලාශ්‍ර කේතය",
  "home.explore.source.desc":
    "සියල්ල MIT යටතේ GitHub හි. ගැටලු, pull request සහ සාකච්ඡා විවෘතයි.",
  "home.explore.protocol.title": "ප්‍රොටෝකෝල පිරිවිතරය",
  "home.explore.protocol.desc":
    "bitchat සමඟ බෙදා ගන්නා නිශ්චිත සන්නිවේදන ආකෘතිය, BLE UUID සහ නියතයන්.",
  "home.explore.architecture.title": "ව්‍යුහය",
  "home.explore.architecture.desc":
    "යවන්න තට්ටු කිරීමේ සිට රේඩියෝවේ ඇති බයිට් දක්වා, සම්පූර්ණ තාක්ෂණික විස්තරය.",
  "home.explore.roadmap.title": "මාර්ග සිතියම",
  "home.explore.roadmap.desc":
    "v0.5.0 සිට v2.0.0 දක්වා අනුවාද ඉලක්ක, සැලසුම් කළ විගණනය ද ඇතුළුව.",
  "home.explore.vision.title": "දැක්ම",
  "home.explore.vision.desc": "Airhop පවතින්නේ ඇයි, සහ පීඩනය යටතේ වෙනස් නොවන මූලධර්ම.",
  "home.explore.brand.title": "සන්නාම කට්ටලය",
  "home.explore.brand.desc":
    "පික්සල් කුරුල්ලා, වර්ණ සහ අකුරු ටෝකන, මාධ්‍ය වත්කම් සහ සම්මත විස්තරය.",

  "home.contribute.eyebrow": "මෙම ව්‍යාපෘතියට සහාය වන්න",
  "home.contribute.title": "ස්වාධීනව, විවෘතව.",
  "home.contribute.sub":
    "ආයෝජකයන් නැත, වෙළඳ දැන්වීම් නැත, ගෙවිය යුතු මට්ටමක් නැත. කෙසේ වෙතත් සෑම විශේෂාංගයක්ම නොමිලේ පවතින අතර, මෙම කාර්යයට අරමුදල් සපයන්නේ එය ප්‍රයෝජනවත් යැයි දකින අයයි.",
  "home.contribute.sponsor.donate": "එක් වරක් පරිත්‍යාග කරන්න",
  "home.contribute.sponsor.github": "GitHub හි අනුග්‍රහය දක්වන්න",

  "page.architecture.eyebrow": "ලේඛන",
  "page.architecture.title": "ව්‍යුහය",
  "page.architecture.toc": "මෙම පිටුවේ",

  "page.blog.title": "බ්ලොග්",
  "page.blog.meta": "ජාල, සංකේතනය, අන්තර්ජාලය නොමැතිව ගෙවීම් සහ රේඩියෝ පිළිබඳ ලිපි.",
  "page.blog.back": "බ්ලොග් වෙත ආපසු",

  "page.faq.eyebrow": "නිති අසන පැන",
  "page.faq.title": "නිතර අසන ප්‍රශ්න",
  "page.faq.meta": "Airhop පිළිබඳ පොදු ප්‍රශ්න.",
  "page.faq.contact":
    "මෙහි පිළිතුරු නොමැති ප්‍රශ්න {email} වෙත යවන්න, නැතහොත් {github} හි සාකච්ඡාවක් ආරම්භ කරන්න.",

  "page.brand.eyebrow": "සන්නාමය",
  "page.brand.title": "සන්නාම කට්ටලය",
  "page.brand.meta":
    "ලිපියක, ගබඩා ලැයිස්තුවක, දේශනයක හෝ README එකක Airhop යොදා ගැනීම සඳහා වත්කම් සහ නීති. සඳහන් කිරීම් සහ මාධ්‍ය සඳහා නොමිලේ භාවිත කළ හැක.",

  "page.legal.eyebrow": "නීතිමය",
  "page.privacy.title": "රහස්‍යතා ප්‍රතිපත්තිය",
  "page.terms.title": "සේවා නියමයන්",

  "page.notfound.title": "පිටුව හමු නොවීය",
  "page.notfound.body": "ඔබ සොයන පිටුව නොපවතී, නැතහොත් වෙනත් තැනකට ගෙන ගොස් ඇත.",

  "page.english_only": "මෙම පිටුව ඉංග්‍රීසියෙන් පමණක් ලබා ගත හැක.",

  "seo.breadcrumb.home": "මුල් පිටුව",

  "seo.home.title": "Airhop — අන්තර්ජාලය නොමැතිවත් ක්‍රියා කරන පෞද්ගලික පණිවිඩ යෙදුම",
  "seo.home.description":
    "iOS සහ Android සඳහා පෞද්ගලික, උපාංගයෙන් උපාංගයට පණිවිඩ යැවීම. අන්තර්ජාලය නැත, සේවාදායක නැත, ගිණුම් නැත. ඕනෑම තැනක Bluetooth මෙෂ් හරහා සන්නිවේදනය කරන්න.",

  "seo.architecture.title": "ව්‍යුහය — Airhop",
  "seo.architecture.description":
    "Airhop ක්‍රියා කරන ආකාරය, මුල සිට අග දක්වා: අනන්‍යතාව, සම්ප්‍රේෂණ තේරීම, Bluetooth මෙෂ් ජාලය, සංකේතනය, අන්තර්ජාල ස්තරය, Tor, අන්තර්ජාලය නොමැතිව ecash, සහ bitchat සමඟ ගැළපෙන සන්නිවේදන ආකෘතිය.",
  "seo.architecture.breadcrumb": "ව්‍යුහය",
  "seo.architecture.headline": "Airhop ව්‍යුහය",
  "seo.architecture.summary":
    "Airhop හි සම්පූර්ණ තාක්ෂණික විස්තරය: අනන්‍යතාව, සම්ප්‍රේෂණ ක්‍රම, Bluetooth මෙෂ් ජාලය, සංකේතනය, Nostr අන්තර්ජාල ස්තරය, Tor, Cashu පසුම්බිය සහ සන්නිවේදන ආකෘතිය.",

  "seo.blog.title": "බ්ලොග් — Airhop",
  "seo.faq.title": "නිතර අසන ප්‍රශ්න — Airhop",
  "seo.faq.description":
    "Airhop හි Bluetooth මෙෂ් පණිවිඩ යැවීම, සංකේතනය, අන්තර්ජාලය නොමැතිව ගෙවීම්, Nostr අන්තර්ජාල ස්තරය සහ bitchat ගැළපුම පිළිබඳ පිළිතුරු.",
  "seo.faq.breadcrumb": "නිති අසන පැන",

  "seo.brand.title": "සන්නාම කට්ටලය — Airhop",
  "seo.brand.description":
    "Airhop සන්නාම කට්ටලය: පික්සල් කුරුලු සලකුණ, නාම සලකුණ, වර්ණ සහ අකුරු ටෝකන, මාධ්‍ය වත්කම් සහ සම්මත විස්තරය.",
  "seo.brand.breadcrumb": "සන්නාම කට්ටලය",

  "seo.privacy.title": "රහස්‍යතා ප්‍රතිපත්තිය — Airhop",
  "seo.privacy.description":
    "Airhop දත්ත හසුරුවන ආකාරය: ගිණුම් නැත, සේවාදායක නැත, ලුහුබැඳීම් නැත. ඔබේ අනන්‍යතාව සහ පණිවිඩ ඔබේ උපාංගයේම රැඳේ.",
  "seo.privacy.breadcrumb": "රහස්‍යතා ප්‍රතිපත්තිය",

  "seo.terms.title": "සේවා නියමයන් — Airhop",
  "seo.terms.description": "Airhop යෙදුම සහ වෙබ් අඩවිය භාවිතය පාලනය කරන නියමයන්.",
  "seo.terms.breadcrumb": "සේවා නියමයන්",

  "seo.notfound.title": "පිටුව හමු නොවීය — Airhop",
  "seo.notfound.description":
    "ඔබ සොයන පිටුව නොපවතී, නැතහොත් වෙනත් තැනකට ගෙන ගොස් ඇත.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "රිලේ {count}",
    other: "රිලේ {count}",
  },
  "home.map.locations": {
    one: "ස්ථාන {count}",
    other: "ස්ථාන {count}",
  },
};

export const locale: Locale = { strings, plurals };

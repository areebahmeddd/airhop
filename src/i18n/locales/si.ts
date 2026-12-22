// si: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ආපසු",
  "common.close": "වසන්න",
  "common.cancel": "අවලංගු කරන්න",
  "common.ok": "හරි",
  "common.done": "නිමයි",
  "common.continue": "ඉදිරියට යන්න",
  "common.try_again": "නැවත උත්සාහ කරන්න",
  "common.camera_failed": "කැමරාව විවෘත කළ නොහැකි විය",
  "common.add": "එක් කරන්න",
  "common.remove": "ඉවත් කරන්න",
  "common.delete": "මකන්න",
  "common.copy": "පිටපත් කරන්න",
  "common.copied": "පිටපත් කරන ලදී",
  "common.share": "බෙදා ගන්න",
  "common.settings": "සැකසීම්",
  "common.on": "සක්‍රියයි",
  "common.off": "අක්‍රියයි",

  // ---- Dates ----
  "format.today": "අද",
  "format.yesterday": "ඊයේ",
  "format.just_now": "මේ දැන්",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "කතාබස්",
  "nav.tab.mesh": "මෙෂ්",
  "nav.tab.wallet": "පසුම්බිය",
  "nav.tab.profile": "ඔබ",
  "a11y.tab.new_peers": "{label}, අසල අලුත් කෙනෙක්",
  "nav.notifications": "දැනුම්දීම්",
  "chat.subtab.channels": "නාලිකා",
  "chat.subtab.direct": "සෘජු",
  "chat.subtab.dms": "සෘජු පණිවිඩ",
  "chat.search.placeholder": "කතාබස් සොයන්න…",
  "chat.search.a11y": "කතාබස් සහ පණිවිඩ සොයන්න",
  "chat.search.close": "සෙවීම වසන්න",
  "chat.search.clear": "සෙවීම හිස් කරන්න",
  "chat.filter.a11y": "කතාබස් පෙරහන් කරන්න",
  "chat.filter.all": "සියල්ල",
  "chat.filter.unread": "නොකියවූ",
  "chat.filter.groups": "කණ්ඩායම්",
  "chat.filter.verified": "සත්‍යාපිත",
  "chat.filter.nearby": "අසල",
  "chat.filter.private": "පෞද්ගලික",
  "chat.filter.none": "මෙම පෙරහනට ගැළපෙන කතාබස් නැත",
  "mesh.view.radar": "රේඩාර් දසුන",
  "mesh.view.list": "ලැයිස්තු දසුන",
  "mesh.view.radar_short": "රේඩාර්",
  "mesh.view.list_short": "ලැයිස්තුව",

  // ---- Legal document names ----
  "legal.last_updated": "අවසන් වරට යාවත්කාලීන කළේ: {date}",
  "legal.terms": "සේවා නියම",
  "legal.privacy": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "පෞද්ගලික මෙෂ් සන්නිවේදනය",
  "onboarding.welcome.cta": "ආරම්භ කරන්න",
  "onboarding.welcome.cta_hint": "ඉදිරියට යාමට පහත නියමවලට එකඟ වන්න",
  "onboarding.welcome.consent_a11y": "සේවා නියම සහ පෞද්ගලිකත්ව ප්‍රතිපත්තියට එකඟ වන්න",
  "onboarding.welcome.open_terms": "සේවා නියම විවෘත කරන්න",
  "onboarding.welcome.open_privacy": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය විවෘත කරන්න",
  "onboarding.welcome.consent":
    "“{cta}” තට්ටු කිරීමෙන්, ඔබ අපගේ {terms} සහ {privacy} සමඟ එකඟ වේ.",
  "onboarding.welcome.transfer": "වෙනත් දුරකථනයකින් මාරු කරන්න",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "ඔබේ අනන්‍යතාව ජනනය කරමින්",
  "onboarding.identity.body":
    "ඔබේ ගුප්තකේතන යතුරු මෙම උපාංගය මතම සාදමින්.\nකිසිවක් කොතැනකටවත් යවනු නොලැබේ.",
  "onboarding.identity.failed_heading": "ඔබේ යතුරු සෑදිය නොහැකි විය",
  "onboarding.identity.failed_body":
    "මෙම උපාංගය Airhop හට ඒවා ආරක්ෂිතව ගබඩා කිරීමට ඉඩ නොදුන්නේය. නැවත උත්සාහ කරන්න, නැතහොත් ඔබේ දුරකථනය නැවත ආරම්භ කර Airhop නැවත විවෘත කරන්න.",
  "onboarding.identity.steps_list_a11y":
    "අදියර: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519 ස්ථිතික යතුරු යුගලය ජනනය කරමින්",
  "onboarding.identity.step.ed25519": "Ed25519 අත්සන් යතුරු යුගලය ජනනය කරමින්",
  "onboarding.identity.step.keychain": "යතුරු උපාංගයේ යතුරු දාමයේ ගබඩා කරමින්",
  "onboarding.identity.step.peer_id": "පුද්ගල හැඳුනුම ව්‍යුත්පන්න කරමින්",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "මෙෂ් ජාලයේ ඔබේ නම",
  "onboarding.username.peer_id": "පුද්ගල හැඳුනුම",
  "onboarding.username.card_full_a11y":
    "මෙෂ් ජාලයේ ඔබේ නම {username}. පුද්ගල හැඳුනුම {peerID}. ඇල්ගොරිතමය: {algorithm}. ආචයනය: {storage}. අවශ්‍ය ගිණුම: {account}.",
  "onboarding.username.explanation":
    "මෙම පරිශීලක නාමය ඔබේ පොදු යතුරෙන් සෑම විටම එකම ලෙස ව්‍යුත්පන්න කෙරේ. ඔබේ පුද්ගල හැඳුනුම දකින සෑම උපාංගයකම එය එකම වේ.",
  "onboarding.username.cta": "Airhop වෙත පිවිසෙන්න",
  "onboarding.username.prop.algorithm": "ඇල්ගොරිතමය",
  "onboarding.username.prop.storage": "ආචයනය",
  "onboarding.username.prop.storage_value": "උපාංගයේ යතුරු දාමයේ පමණි",
  "onboarding.username.prop.account": "අවශ්‍ය ගිණුම",
  "onboarding.username.prop.account_value": "නැත",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "වෙනත් දුරකථනයකින් මාරු කිරීම",
  "onboarding.transfer.preparing": "සූදානම් වෙමින්",
  "onboarding.transfer.scan_heading": "ඔබේ පැරණි දුරකථනයෙන් මෙම කේතය ස්කෑන් කරන්න",
  "onboarding.transfer.step_open": "ඔබේ පැරණි දුරකථනයේ Airhop විවෘත කරන්න",
  "onboarding.transfer.step_go": "“{tab}” වෙත ගොස්, “{row}” තට්ටු කරන්න",
  "onboarding.transfer.step_scan": "එය මෙම කේතය දෙසට හරවන්න",
  "onboarding.transfer.network_note":
    "දුරකථන දෙකම එකම වයි-ෆයි ජාලයට හෝ හොට්ස්පොට් එකකට සම්බන්ධ විය යුතුය. අන්තර්ජාලය හරහා කිසිවක් නොයයි.",
  "onboarding.transfer.qr_a11y":
    "මාරු කිරීමේ කේතය. ඔබේ පැරණි දුරකථනයේ ඇති Airhop මඟින් එය ස්කෑන් කරන්න.",
  "onboarding.transfer.offline_title": "වයි-ෆයි වෙත සම්බන්ධ වන්න",
  "onboarding.transfer.offline_body":
    "දුරකථන දෙකම එකම වයි-ෆයි ජාලයට සම්බන්ධ කරන්න, නැතහොත් එකක හොට්ස්පොට් ක්‍රියාත්මක කර අනෙකෙන් එයට සම්බන්ධ වන්න. අන්තර්ජාලය අවශ්‍ය නැත.",
  "onboarding.transfer.incoming": "{name} මාරු කරමින්",
  "onboarding.transfer.confirm_title": "ඔබේ පැරණි දුරකථනය පරීක්ෂා කරන්න",
  "onboarding.transfer.confirm_body":
    "ඔබේ පැරණි දුරකථනයේද මෙම වචනම පෙන්විය යුතුය. එහි වෙනස් වචන පෙන්වයි නම්, හෝ කිසිවක් නොපෙන්වයි නම්, අවලංගු කරන්න.",
  "onboarding.transfer.confirm_cta": "ඒවා ගැළපේ",
  "onboarding.transfer.waiting_old": "ඔබේ පැරණි දුරකථනයේ “{action}” තට්ටු කරන්න",
  "onboarding.transfer.receiving": "ලබා ගනිමින් {percent}%",
  "onboarding.transfer.saving": "මෙම දුරකථනයට සුරකිමින්",
  "onboarding.transfer.releasing": "ඔබේ පැරණි දුරකථනයේ අවසන් කරමින්",
  "onboarding.transfer.keep_open": "මෙය අවසන් වන තුරු දුරකථන දෙකම විවෘතව තබන්න.",
  "onboarding.transfer.check_title": "ඔබේ පැරණි දුරකථනය පරීක්ෂා කරන්න",
  "onboarding.transfer.check_body":
    "සියල්ල මෙම දුරකථනයේ ඇත. ඉදිරියට යාමට පෙර, ඔබේ පැරණි දුරකථනය එය මුළුමනින් මකා දැමූ බව පවසයිදැයි තහවුරු කර ගන්න, නැතහොත් එහි “මෙම දුරකථනය මුළුමනින් මකා දමන්න” තෝරන්න.",
  "onboarding.transfer.failed_title": "මාරු කිරීම සම්පූර්ණ නොවීය",
  "onboarding.transfer.failed_canceled":
    "ඔබේ පැරණි දුරකථනයේ මාරු කිරීම අවලංගු කරන ලදී. මෙහි කිසිවක් සුරැකුණේ නැත.",
  "onboarding.transfer.failed_interrupted":
    "සම්බන්ධය බිඳී ගියේය. මෙහි කිසිවක් සුරැකුණේ නැත.",
  "onboarding.transfer.failed_storage":
    "ලැබුණු දේ සුරැකීමට මෙම දුරකථනයට නොහැකි විය, එබැවින් කිසිවක් තබා නොගන්නා ලදී.",
  "onboarding.transfer.failed_incompatible":
    "ඔබේ පැරණි දුරකථනයේ ඇත්තේ Airhop හි වඩා නව අනුවාදයකි. මෙම දුරකථනය යාවත්කාලීන කර, නැවත උත්සාහ කරන්න.",
  "onboarding.transfer.failed_unavailable":
    "මෙම දුරකථනයට ප්‍රාදේශීය ජාල සම්බන්ධයක් විවෘත කළ නොහැක.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop වෙත සාදරයෙන් පිළිගනිමු!",
  "onboarding.hello.p1":
    "Airhop යනු bitchat මත ගොඩනැගූ, ස්වාධීන, විවෘත මූලාශ්‍ර අතුරු ව්‍යාපෘතියකි. එය bitchat ව්‍යාපෘතිය සමඟ අනුබද්ධ නොවන අතර එහි අනුමැතිය ලත් එකක් ද නොවේ. පවතින කිසිදු යෙදුමක් හෝ සේවාවක් ලෙස පෙනී සිටීමක් ද නොවේ. මා ගොඩනැගීමට සහ ප්‍රජාව සමඟ බෙදා ගැනීමට ප්‍රිය කරන දෙයක් පමණි.",
  "onboarding.hello.p2":
    "මෙය පළමු iOS සහ Android නිකුතුවයි. එබැවින් මා එය මිතුරන් සමඟ පරීක්ෂා කළද, ඔබට දෝෂ කිහිපයක් හමු වීමට ඉඩ ඇත. එසේ වුවහොත්, හෝ ඔබට විශේෂාංගයක් පිළිබඳ අදහසක් ඇත්නම්, ඒ ගැන ඔබෙන් අසන්නට ලැබීම මට සතුටකි. {github} හි ගැටලුවක් විවෘත කරන්න, නැතහොත් {email} වෙත මට ඊමේල් එකක් එවන්න.",
  "onboarding.hello.p3":
    "Airhop ඔබට ප්‍රයෝජනවත් නම්, {github} හි තරුවක් හෝ {store} හි සමාලෝචනයක් තැබීම ගැන සලකා බලන්න. එය තවත් අයට මෙම ව්‍යාපෘතිය සොයා ගැනීමට උපකාරී වේ. එය උත්සාහ කර බැලීම ගැන ස්තූතියි!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ඔබේ දුරකථනය විමසීමට පෙර",
  "onboarding.primer.lede": "එක් එක් අවසරය කරන්නේ කුමක්ද, නොකරන්නේ කුමක්ද යන්න මෙන්න.",
  "onboarding.primer.bluetooth.title": "බ්ලූටූත්",
  "onboarding.primer.bluetooth.body":
    "අසල ඇති උපාංග සොයාගෙන ඒවා අතර පණිවිඩ යොමු කරයි. මෙය මෙෂ් ජාලය නිර්මාණය කරන අතර අන්තර්ජාල සම්බන්ධයක් නොමැතිව ක්‍රියා කරයි.",
  "onboarding.primer.location.title": "ස්ථානය",
  "onboarding.primer.location.body":
    "වීදි කොටසක සිට කලාපයක් දක්වා, අසල ප්‍රදේශ නාලිකාවලට ඔබව ඇතුළත් කරයි. Airhop කිසි විටෙක ඔබව ලුහුබඳින්නේ නැත, ඔබේ නිශ්චිත ස්ථානය කිසි විටෙක ඔබේ උපාංගයෙන් පිටතට නොයයි.",
  "onboarding.primer.notifications.title": "දැනුම්දීම්",
  "onboarding.primer.notifications.body":
    "යෙදුම වසා ඇති විටදී පවා නව පණිවිඩ සඳහා ඇඟවීම් ලබා ගන්න. දැනුම්දීම් සාදනු ලබන්නේ ඔබේ උපාංගය මතම ය, කිසිදු සේවාදායකයක මැදිහත්වීමකින් තොරව.",
  "onboarding.primer.footnote":
    "ඔබට ප්‍රතික්ෂේප කළ හැක. පණිවිඩ තවමත් අන්තර්ජාලය හරහා ගමන් කරන අතර, ඔබට පසුව සැකසීම් තුළ ඔබේ තීරණය වෙනස් කළ හැක.",
  "onboarding.primer.cta_a11y": "අවසර විමසීම් වෙත ඉදිරියට යන්න",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "බ්ලූටූත් ප්‍රවේශය",
  "permission.bluetooth.purpose": "මෙෂ් ජාලය හරහා අසල උපාංග සොයා ගැනීම",
  "permission.location.label": "ස්ථාන ප්‍රවේශය",
  "permission.location.purpose": "බ්ලූටූත් පරාසයෙන් ඔබ්බට ස්ථාන නාලිකා වෙත ළඟා වීම",
  "permission.open_settings": "සැකසීම් විවෘත කරන්න",
  "permission.not_now": "දැන් නොවේ",
  "permission.blocked_title": "{label} ක්‍රියාවිරහිතයි",
  "permission.blocked_body": "{purpose} සඳහා සැකසීම් තුළ එය ක්‍රියාත්මක කරන්න.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "යමක් වැරදී ඇත",
  "error.boundary.body":
    "Airhop හට අනපේක්ෂිත ගැටලුවකට මුහුණ දීමට සිදු වූ අතර, එය පෙන්වමින් තිබූ දේ නැවැත්වීමට සිදු විය.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ඔබේ යතුරු විවෘත කළ නොහැක",
  "launch.keys_unreadable_body":
    "ඔබේ දුරකථනය Airhop හි යතුරු අගුලු හැරියේ නැත. දුරකථනය අගුලු හැර, නැවත උත්සාහ කරන්න.",
  "launch.start_over": "මුළුමනින් මකා දමා නැවත අරඹන්න",
  "launch.start_over_confirm_title": "මෙම දුරකථනය මුළුමනින් මකා දමන්නද?",
  "launch.start_over_confirm_body":
    "මෙම දුරකථනයේ ඇති ඔබේ අනන්‍යතාව, පණිවිඩ, සම්බන්ධතා සහ පසුම්බිය විනාශ වන අතර, ඔබ අලුත් කෙනෙකු ලෙස නැවත ආරම්භ කරයි. මෙය අහෝසි කළ නොහැක.",

  // ---- App lock ----
  "lock.title": "Airhop අගුලු දමා ඇත",
  "lock.body": "ඔබේ දුරකථනයේ තිර අගුල භාවිතයෙන් එය අගුලු හරින්න.",
  "lock.unlock": "අගුලු හරින්න",
  "lock.auth_prompt": "Airhop විවෘත කිරීමට මෙය ඔබ බව තහවුරු කරන්න",

  // ---- Chats: channel list ----
  "chat.channels.default": "පෙරනිමි නාලිකා",
  "chat.channels.yours": "ඔබේ නාලිකා",
  "chat.channels.none": "තවම නාලිකා නැත",
  "chat.channels.none_hint": "එකකට එක් වීමට හෝ එකක් සෑදීමට ඉහත {plus} තට්ටු කරන්න.",
  "chat.channels.none_desc":
    "තවම නාලිකා නැත. එකකට එක් වීමට හෝ එකක් සෑදීමට ශීර්ෂයේ ඇති එක් කිරීමේ බොත්තම භාවිත කරන්න.",
  "chat.channels.show_fewer": "පෙරනිමි නාලිකා අඩුවෙන් පෙන්වන්න",
  "chat.channels.show_less": "අඩුවෙන් පෙන්වන්න",
  "chat.channels.info": "නාලිකා තොරතුරු",
  "chat.channels.pin": "නාලිකාව පින් කරන්න",
  "chat.channels.unpin": "නාලිකාව පින් කිරීම ඉවත් කරන්න",
  "chat.channels.mute": "නාලිකාව නිහඬ කරන්න",
  "chat.channels.unmute": "නාලිකාවේ නිහඬ කිරීම ඉවත් කරන්න",
  "chat.channels.leave": "නාලිකාවෙන් ඉවත් වන්න",
  "chat.channels.leave_confirm": "ඉවත් වන්න",
  "chat.channels.clear_body": "{name} හි සියලු පණිවිඩ මකන්නද? මෙය අහෝසි කළ නොහැක.",
  "chat.channels.leave_body":
    "{name} නාලිකාවෙන් ඉවත් වන්නද? ඔබට එහි පණිවිඩ ලැබීම නවතින අතර, එහි ඉතිහාසය මෙම උපාංගයෙන් ඉවත් කෙරේ.",
  "chat.channels.more_options": "{name} සඳහා තවත් විකල්ප",
  "chat.channels.row_hint": "තවත් විකල්ප සඳහා දෙවරක් තට්ටු කර ඔබාගෙන සිටින්න",
  "chat.channels.teleported_tag": "{level}  ·  දුරස්ථව",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "කතාබහ හිස් කරන්න",
  "chat.dm.remove_contact": "සම්බන්ධතාව ඉවත් කරන්න",
  "chat.dm.block": "මෙම පුද්ගලයා අවහිර කරන්න",
  "chat.dm.block_confirm": "අවහිර කරන්න",
  "chat.dm.delete": "කතාබහ මකන්න",
  "chat.dm.delete_body":
    "මෙය ඔබේ ලැයිස්තුවෙන් කතාබහ ඉවත් කර එහි පණිවිඩ මකයි. සම්බන්ධතාව රඳවා තබා ගන්නා අතර, ඔවුන්ගෙන් එන නව පණිවිඩයක් අලුත් කතාබහක් ආරම්භ කරයි.",
  "chat.dm.in_range": "පරාසය තුළ",
  "chat.dm.row_hint": "තවත් විකල්ප සඳහා දෙවරක් තට්ටු කර ඔබාගෙන සිටින්න",
  "chat.dm.none": "සෘජු පණිවිඩ නැත",
  "chat.dm.none_desc":
    "සංකේතනය කළ සෘජු පණිවිඩයක් ආරම්භ කිරීමට “මෙෂ්” ටැබයට ගොස් පුද්ගලයෙකු තට්ටු කරන්න.",
  "chat.dm.contact_info": "සම්බන්ධතා තොරතුරු",
  "chat.group.info": "කණ්ඩායම් තොරතුරු",
  "chat.dm.pin": "කතාබහ පින් කරන්න",
  "chat.dm.unpin": "කතාබහ පින් කිරීම ඉවත් කරන්න",
  "chat.dm.mute": "කතාබහ නිහඬ කරන්න",
  "chat.dm.unmute": "කතාබහේ නිහඬ කිරීම ඉවත් කරන්න",
  "chat.dm.clear_body": "{name} සමඟ ඇති සියලු පණිවිඩ මකන්නද? මෙය අහෝසි කළ නොහැක.",
  "chat.dm.remove_contact_body":
    "{name} ඉවත් කරන්නද? මෙය කතාබහ මකා සම්බන්ධතාව අමතක කරයි. ඔවුන් නැවත පණිවිඩයක් එවුවහොත් තවමත් ඔබට ළඟා විය හැක.",
  "chat.dm.block_body":
    "{name} අවහිර කරන්නද? ඔවුන් අසල සිටියද, ඔබට ඔවුන්ව “මෙෂ්” ටැබයේ නොපෙනෙන අතර ඔවුන්ගෙන් පණිවිඩ ද නොලැබේ.",
  "chat.dm.more_options": "{name} සඳහා තවත් විකල්ප",
  "chat.dm.remove_contact_short": "සම්බන්ධතාව ඉවත් කරන්න",
  "chat.dm.block_short": "සම්බන්ධතාව අවහිර කරන්න",
  "chat.dm.signing_key_refused":
    "කවුරුන් හෝ {name} සඳහා වෙනත් යතුරක් ඉදිරිපත් කළ අතර, Airhop එය ප්‍රතික්ෂේප කළේය. මෙම කතාබහ දැනටමත් තිබූ යතුර තබා ගනී.",
  "chat.dm.delete_short": "කතාබහ මකන්න",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "පණිවිඩ හිස් කරන්න",
  "chat.clear_confirm": "හිස් කරන්න",
  "chat.group_badge": "කණ්ඩායම",
  "chat.more": "තවත්",
  "chat.no_messages": "තවම පණිවිඩ නැත",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "කෙටුම්පත: {draft}",
  "chat.presence.nearby_none": "අසල කිසිවෙකු නැත",
  "chat.presence.active_none": "සක්‍රිය කිසිවෙකු නැත",
  "chat.you": "ඔබ",
  "chat.a11y.channel": "නාලිකාව {name}",
  "chat.a11y.group": "කණ්ඩායම {name}",
  "chat.a11y.muted": "නිහඬ කළ",
  "chat.a11y.pinned": "පින් කළ",
  "chat.pin_limit": "ඔබට කතාබස් {max}ක් දක්වා පින් කළ හැක",
  "chat.pin_limit_body": "ඉඩ සෑදීමට එකක පින් කිරීම ඉවත් කරන්න.",

  // ---- Chats: start something new ----
  "chat.new.title": "අලුත් දෙයක් අරඹන්න",
  "chat.new.channel": "පෞද්ගලික නාලිකාවක් සාදන්න",
  "chat.new.channel_label": "පෞද්ගලික නාලිකාව",
  "chat.new.channel_desc":
    "සබැඳිය ඇති ඕනෑම කෙනෙකුට එක් විය හැකි කාමරයකි. එකක් සාදන්න, නැතහොත් ඔබට එවූ සබැඳියකින් එක් වන්න.",
  "chat.new.group": "පෞද්ගලික කණ්ඩායමක් සාදන්න",
  "chat.new.group_label": "පෞද්ගලික කණ්ඩායම",
  "chat.new.group_desc":
    "නිශ්චිත පුද්ගලයන් තෝරන්න. 64 දෙනෙකු දක්වා. බ්ලූටූත් හරහා, සහ අන්තර්ජාලය ක්‍රියාත්මක විට එය හරහාද.",
  "chat.new.place": "geohash මඟින් ස්ථානයකට යන්න",
  "chat.new.place_label": "ස්ථානයකට යන්න",
  "chat.new.place_desc": "ඕනෑම තැනක ස්ථාන නාලිකාවක් එහි geohash මඟින් විවෘත කරන්න.",
  "chat.new.reach": "ළඟා වීම",
  "chat.new.reach_internet": "බ්ලූටූත් සහ අන්තර්ජාලය හරහා සාමාජිකයන් වෙත ළඟා වේ.",
  "chat.new.reach_mesh": "බ්ලූටූත් පරාසය තුළ ක්‍රියා කරයි, අන්තර්ජාලය හරහා නොවේ.",
  "chat.new.reach_internet_desc":
    "අන්තර්ජාලය හරහාද සාමාජිකයන් වෙත ළඟා වේ. නාලිකාව සක්‍රිය බව රිලේවලට දැකිය හැක, නමුත් කිසි විටෙක එහි පණිවිඩ හෝ එහි සිටින්නේ කවුරුන්ද යන්න නොවේ.",
  "chat.new.reach_mesh_desc":
    "ප්‍රාදේශීය මෙෂ් ජාලය තුළම පවතී. වඩාත්ම පෞද්ගලිකයි, බ්ලූටූත් පරාසයෙන් පිටතට කිසිවක් නොයයි.",
  "chat.new.join_link": "ආරාධනා සබැඳියකින් පෞද්ගලික නාලිකාවකට එක් වන්න",
  "chat.new.back_to_chooser": "තේරීම් තිරයට ආපසු යන්න",
  "chat.new.create_channel": "නාලිකාව සාදන්න",
  "chat.new.name_required": "මුලින්ම නාලිකා නාමයක් ඇතුළත් කරන්න",
  "chat.new.name_taken": "එම නම දැනටමත් භාවිතයේ ඇත",
  "chat.new.create": "සාදන්න",
  "chat.new.e2ee":
    "අන්තයේ සිට අන්තය දක්වා සංකේතනය කර ඇත. පණිවිඩ කියවිය හැක්කේ සාමාජිකයන්ට පමණි.",
  "chat.new.invite_only":
    "ආරාධනාවෙන් පමණි. ඔබ සබැඳිය බෙදා ගන්නා ඕනෑම කෙනෙකුට එක් විය හැක. අසල සිටින අයගෙන් පවා, අන් සියල්ලන්ගෙන් එය සැඟවී පවතී.",
  "chat.new.name_exists": "මෙම නමින් නාලිකාවක් දැනටමත් පවතී.",
  "chat.new.reach_bluetooth_chip": "බ්ලූටූත් පමණි",
  "chat.new.reach_internet_chip": "බ්ලූටූත් + අන්තර්ජාලය",
  "chat.new.have_link": "ආරාධනා සබැඳියකින් එක් වන්න",

  // ---- Chats: join by link ----
  "chat.join.title": "සබැඳියකින් එක් වන්න",
  "chat.join.not_airhop": "එය Airhop සබැඳියක් නොවේ.",
  "chat.join.reach_internet": "බ්ලූටූත් සහ අන්තර්ජාලය හරහා සාමාජිකයන් වෙත ළඟා වේ.",
  "chat.join.reach_mesh": "බ්ලූටූත් පරාසය තුළම පවතී.",
  "chat.join.contact_card":
    "සම්බන්ධතා කේතයකි. ඔවුන්ව ඔබේ සම්බන්ධතාවලට එක් කර කතාබහ විවෘත කරයි.",
  "chat.join.unverified": "එම සබැඳිය සත්‍යාපනය කළ නොහැකි විය",
  "chat.join.unverified_body":
    "සම්බන්ධතා කේතය එහිම යතුරු සමඟ නොගැළපේ, එබැවින් එය එක් නොකරන ලදී. අලුත් එකක් එවන ලෙස ඔවුන්ගෙන් ඉල්ලන්න.",
  "chat.join.paste": "පසුරු පුවරුවෙන් අලවන්න",
  "chat.join.join": "එක් වන්න",
  "chat.join.public_channel": "පොදු නාලිකාව {name}. අසල ඕනෑම කෙනෙකුට එය කියවිය හැක.",
  "chat.join.private_channel": "පෞද්ගලික නාලිකාව {name}. {reach}",
  "chat.join.dm_with": "{name} සමඟ සෘජු පණිවිඩය.",
  "chat.join.joined_as": "{name} ලෙස එක් විය",
  "chat.join.name_clash_body":
    "ඔබ දැනටමත් {name} නමින් වෙනත් නාලිකාවක සිටී. නාලිකා නාම යනු ලේබල පමණි, එබැවින් මෙම ආරාධනාව එයටම අයත් නාලිකාවක් විවෘත කළ අතර, ඔබ සිටි නාලිකාවට කිසිදු වෙනසක් සිදු නොවීය.",
  "chat.join.paste_hint":
    "Airhop සබැඳියක් airhop:// වලින් ආරම්භ වේ. එකක් මෙහි අලවන්න, නැතහොත් තට්ටු කළ සබැඳියක් මඟින් පුරවන ලද එක පරීක්ෂා කරන්න.",
  "chat.join.key_note":
    "පෞද්ගලික නාලිකා ආරාධනාවක් යතුර රැගෙන එයි, එබැවින් එක් වීම ක්ෂණිකයි, වෙන කිසිවෙකුගෙන් කිසිවක් ඉල්ලන්නේ නැත.",
  "chat.join.offline_note":
    "අන්තර්ජාලය නොමැතිව ක්‍රියා කරයි. සබැඳිය කියවනු ලබන්නේ මෙම උපාංගයේය, නාලිකාව ළඟා වන්නේ එය සෑදූ තැනැත්තා සකසා ඇති ආකාරයටය.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "එම කොටුව විවෘත කළ නොහැකි විය. මොහොතකින් නැවත උත්සාහ කරන්න.",
  "chat.jump.title": "ස්ථානයකට යන්න",
  "chat.jump.globe": "ගෝලය මත තෝරන්න",
  "chat.jump.globe_note": "ඕනෑම ස්ථානයකට කරකවන්න. අන්තර්ජාලය නොමැතිව ක්‍රියා කරයි.",
  "chat.jump.saved": "සුරැකි ස්ථාන",
  "chat.jump.nearby": "අසල",
  "chat.jump.anywhere":
    "ඔබ නොසිටින ස්ථානයක පවා, ඕනෑම තැනක පොදු ස්ථාන නාලිකාවක් විවෘත කරන්න.",
  "chat.jump.geohash_note":
    "එහි geohash ඇතුළත් කරන්න. ස්ථානය එම කොටුව තුළ පිහිටි සියලු දෙනා එම නාලිකාව බෙදා ගනී.",
  "chat.jump.teleport_note":
    "ඔබ පෙන්වන්නේ අසල සිටින ලෙස නොව, දුරස්ථව සිටින ලෙසය. එය ළඟා වන්නේ අන්තර්ජාලය හරහා පමණි.",
  "chat.jump.level_cell": "කොටුව: {level}",
  "chat.jump.already_here":
    "ඔබ දැනටමත් මෙහි සිටී. “යන්න” මඟින් ඔබේ {name} නාලිකාව විවෘත වේ.",
  "chat.jump.dir.n": "උතුර",
  "chat.jump.dir.ne": "ඊසාන",
  "chat.jump.dir.e": "නැගෙනහිර",
  "chat.jump.dir.se": "ගිනිකොන",
  "chat.jump.dir.s": "දකුණ",
  "chat.jump.dir.sw": "නිරිත",
  "chat.jump.dir.w": "බටහිර",
  "chat.jump.dir.nw": "වයඹ",
  "chat.jump.open_n": "උතුරු දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_ne": "ඊසාන දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_e": "නැගෙනහිර දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_se": "ගිනිකොන දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_s": "දකුණු දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_sw": "නිරිත දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_w": "බටහිර දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_nw": "වයඹ දෙසින් ඇති කොටුව විවෘත කරන්න",
  "chat.jump.open_place": "{name} විවෘත කරන්න",
  "chat.jump.remove_place": "සුරැකි ස්ථානවලින් {name} ඉවත් කරන්න",
  "chat.jump.go": "යන්න",
  "chat.jump.how":
    "geohash එකක් සොයා ගැනීමට: ස්ථාන නාලිකාවක් විවෘත කරන්න > එහි නම තට්ටු කරන්න > එතැනින් එය පිටපත් කරන්න.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "කරකැවීමට අදින්න · විශාලනයට ඇඟිලි දෙකෙන් අදින්න · නාභිගත කිරීමට තට්ටු කරන්න",
  "chat.globe.zoom_in": "කොටුවක් තේරීමට විශාලනය කරන්න",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} වෙත යන්න",
  "chat.globe.larger": "විශාල කොටුව",
  "chat.globe.smaller": "කුඩා කොටුව",
  "chat.globe.label": "ගෝලය, {cell} මත කේන්ද්‍රගතයි",
  "chat.globe.adjust": "කොටුවේ ප්‍රමාණය වෙනස් කිරීමට ඉහළට හෝ පහළට ස්වයිප් කරන්න",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "සෑම සාමාජිකයෙකු වෙතම ළඟා විය නොහැකි විය. ඔවුන් අසල සිටින අතරතුර නැවත උත්සාහ කරන්න.",
  "chat.group.you_were_added": "ඔබව {name} කණ්ඩායමට එක් කරන ලදී.",
  "chat.timer.you_set_1": "ඔබ අතුරුදහන් වන පණිවිඩ දින 1කට සැකසුවේය",
  "chat.timer.you_set_7": "ඔබ අතුරුදහන් වන පණිවිඩ දින 7කට සැකසුවේය",
  "chat.timer.you_set_30": "ඔබ අතුරුදහන් වන පණිවිඩ දින 30කට සැකසුවේය",
  "chat.timer.you_off": "ඔබ අතුරුදහන් වන පණිවිඩ ක්‍රියාවිරහිත කළේය",
  "chat.timer.you_set_local_1": "ඔබ මෙම දුරකථනයේ අතුරුදහන් වන පණිවිඩ දින 1කට සැකසුවේය",
  "chat.timer.you_set_local_7": "ඔබ මෙම දුරකථනයේ අතුරුදහන් වන පණිවිඩ දින 7කට සැකසුවේය",
  "chat.timer.you_set_local_30":
    "ඔබ මෙම දුරකථනයේ අතුරුදහන් වන පණිවිඩ දින 30කට සැකසුවේය",
  "chat.timer.you_off_local": "ඔබ මෙම දුරකථනයේ අතුරුදහන් වන පණිවිඩ ක්‍රියාවිරහිත කළේය",
  "chat.timer.peer_set_1": "{name} අතුරුදහන් වන පණිවිඩ දින 1කට සැකසුවේය",
  "chat.timer.peer_set_7": "{name} අතුරුදහන් වන පණිවිඩ දින 7කට සැකසුවේය",
  "chat.timer.peer_set_30": "{name} අතුරුදහන් වන පණිවිඩ දින 30කට සැකසුවේය",
  "chat.timer.peer_off": "{name} අතුරුදහන් වන පණිවිඩ ක්‍රියාවිරහිත කළේය",
  "chat.timer.sheet_shared":
    "මෙතැන් සිට යවන පණිවිඩ සඳහා, දුරකථන දෙකෙහිම. එක් එක් පණිවිඩයේ කාලය අඩු වීම ආරම්භ වන්නේ, යවන්නාගේ දුරකථනයේ එය යැවූ මොහොතේ සිට සහ අනෙක් දුරකථනයේ එය පළමුව කියවූ මොහොතේ සිටය. තිර රූ ගැනීම වැළැක්විය නොහැක.",
  "chat.timer.sheet_pending":
    "මෙම දුරකථනයේ සකසා ඇත. ඊළඟ වතාවේ ඔබ සම්බන්ධ වූ විට එය {name} වෙත ළඟා වන අතර, පසුව දුරකථන දෙකෙහිම ක්‍රියාත්මක වේ.",
  "chat.timer.sheet_bitchat":
    "මෙම දුරකථනයේ පමණි. {name} ගේ යෙදුම හවුල් කාල ගණක සඳහා සහාය නොදක්වයි.",
  "chat.timer.sheet_local":
    "දැනට මෙම දුරකථනයේ පමණි. {name} ගේ යෙදුම හවුල් කාල ගණක සඳහා සහාය දක්වයි නම්, ඊළඟ වතාවේ ඔබ සම්බන්ධ වූ විට එය ඔවුන් වෙත ළඟා වේ.",
  "chat.group.invited": "ඔබට {name} කණ්ඩායමට ආරාධනා කර ඇත.",
  "chat.group.invited_you": "ඔබට {name} කණ්ඩායමට ආරාධනා කළේය",
  "chat.group.decline": "ප්‍රතික්ෂේප කරන්න",
  "chat.group.decline_title": "{name} කණ්ඩායමට ආරාධනාව ප්‍රතික්ෂේප කරන්නද?",
  "chat.group.decline_body":
    "{name} ඔබේ සම්බන්ධතාවල නැත. ඔවුන්ව අවහිරද කරන්න, එවිට ඔබට ඔවුන්ගෙන් නැවත ආරාධනා හෝ පණිවිඩ නොලැබේ.",
  "chat.group.decline_block": "ප්‍රතික්ෂේප කර අවහිර කරන්න",
  "chat.group.you_were_removed":
    "ඔබව {name} කණ්ඩායමෙන් ඉවත් කරන ලදී. ඔබට තවදුරටත් මෙහි පණිවිඩ කියවීමට හෝ යැවීමට නොහැක.",
  "chat.group.removed_you": "ඔබව {name} කණ්ඩායමෙන් ඉවත් කළේය",
  "chat.group.add_failed": "ඔවුන්ව එක් කළ නොහැකි විය",
  "chat.group.add_failed_body":
    "කිසිවක් වෙනස් නොවීය. එක්කෝ ඔවුන් වෙත දැන් ළඟා විය නොහැක, කණ්ඩායම 64 දෙනාගෙන් පිරී ඇත, නැතහොත් ඔබ එහි නිර්මාතෘ නොවේ.",
  "chat.group.remove_failed": "ඔවුන්ව ඉවත් කළ නොහැකි විය",
  "chat.group.remove_failed_body":
    "කිසිවක් වෙනස් නොවීය. කණ්ඩායමේ සිටින්නේ කවුරුන්ද යන්න වෙනස් කළ හැක්කේ කණ්ඩායම සෑදූ තැනැත්තාට පමණි.",
  "chat.group.leave_creator_body":
    "{name} කණ්ඩායමෙන් ඉවත් වන්නද? මෙම කණ්ඩායම සෑදුවේ ඔබයි, සාමාජිකයන් එක් කිරීමට හෝ ඉවත් කිරීමට හැක්කේ එහි නිර්මාතෘට පමණි, එබැවින් ඔබ ඉවත් වූ පසු කිසිවෙකුට එය කළ නොහැක. එහි ඉතිහාසය මෙම උපාංගයෙන් ඉවත් කෙරේ.",
  "chat.group.e2ee":
    "අන්තයේ සිට අන්තය දක්වා සංකේතනය කර ඇත. පණිවිඩ කියවිය හැක්කේ සාමාජිකයන්ට පමණි.",
  "chat.group.cap":
    "ඔබ තෝරා ගන්නා පුද්ගලයන් 64 දෙනෙකු දක්වා. ආරාධනා සබැඳියක් නැත, එබැවින් එකක් ඉදිරියට යැවීමෙන් කිසිවෙකුට එක් විය නොහැක.",
  "chat.group.reach":
    "බ්ලූටූත් පරාසය තුළ සිටින සාමාජිකයන්ට පණිවිඩ සෘජුවම ලැබේ. අනෙක් අයට ඒවා ලැබෙන්නේ අන්තර්ජාලය ක්‍රියාත්මක විට එය හරහා, නැතහොත් ඔවුන් නැවත පරාසයට පැමිණි පසුය.",
  "chat.group.members_label": "සාමාජිකයන්",
  "chat.group.none_in_range":
    "පරාසය තුළ කිසිවෙකු නැත. ඔබ කණ්ඩායම සාදන විට සාමාජිකයන් අසල සිටිය යුතුය.",
  "chat.group.create_title": "කණ්ඩායමක් සාදන්න",
  "chat.group.name_placeholder": "කණ්ඩායමේ නම",
  "chat.group.create": "සාදන්න",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ප්‍රාදේශීය මෙෂ් ජාලය · බ්ලූටූත් පමණි",
  "chat.scope.mesh_desc":
    "බ්ලූටූත් පරාසය (දළ වශයෙන් මීටර 10 සිට 100 දක්වා) තුළ ඇති උපාංග වෙත ළඟා වේ. අන්තර්ජාලය අවශ්‍ය නැත. ප්‍රාදේශීය සම්බන්ධීකරණය සඳහා වඩාත් සුදුසුයි.",
  "chat.scope.block": "වීදි කොටස · ~100m",
  "chat.scope.block_desc":
    "වීදි කොටස් මට්ටමේ ආවරණය. බ්ලූටූත් පරාසයෙන් පිටත නමුත් අසල සිටින අයටද සහභාගී විය හැකි වන පරිදි පණිවිඩ අන්තර්ජාලය හරහා පාලම් කෙරේ.",
  "chat.scope.neighborhood": "පෙදෙස · ~1km",
  "chat.scope.neighborhood_desc":
    "පෙදෙස් ආවරණය. රිලේ ආධාරයෙන් ක්‍රියා කරන බැවින්, සෘජු බ්ලූටූත් සම්බන්ධයක් නොමැතිව වුවද ප්‍රදේශය පුරා සිටින අය වෙත ළඟා විය හැක.",
  "chat.scope.city": "නගරය · ~10km",
  "chat.scope.city_desc":
    "නගරය පුරා නාලිකාව. නගර ප්‍රදේශය පුරා සිටින අය වෙත ළඟා වීමට භූ-ස්ථානගත අන්තර්ජාල රිලේ භාවිත කරයි.",
  "chat.scope.province": "පළාත හෝ ප්‍රාන්තය · ~100km",
  "chat.scope.province_desc":
    "පළාත් හෝ ප්‍රාන්ත මට්ටමේ ආවරණය. කිලෝමීටර සිය ගණනක් පුරා කලාපීය ළඟාව සඳහා අන්තර්ජාලය හරහා පාලම් කෙරේ.",
  "chat.scope.country": "රට හෝ කලාපය · ~1000km",
  "chat.scope.country_desc":
    "රට පුරා ආවරණය. කලාපයේ සිටින ඕනෑම Airhop හෝ bitchat පරිශීලකයෙකුට එක් වී පණිවිඩ කියවිය හැක.",
  "chat.transport.bluetooth": "බ්ලූටූත් පමණි",
  "chat.transport.both": "බ්ලූටූත් + අන්තර්ජාලය",
  "chat.transport.internet": "අන්තර්ජාලය පමණි",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "විධානය /{cmd}: {hint}",
  "chat.cmd.hug_hint": "උණුසුම් බදාගැනීමක් යවන්න",
  "chat.cmd.slap_hint": "විශාල ට්‍රවුට් මාළුවෙකුගෙන් ගසන්න",
  "chat.cmd.emote_needs_target": "කාටද යන්න සඳහන් කරන්න, උදා: /{command} @නම",
  "chat.status.sending": "යවමින්…",
  "chat.status.undo_send": "යැවීම අහෝසි කරන්න",
  "chat.status.undo": "අහෝසි කරන්න",
  "chat.status.sent": "යවන ලදී",
  "chat.status.received": "ලැබිණි",
  "chat.status.failed": "අසාර්ථකයි",
  "chat.status.canceled": "අවලංගු කරන ලදී",
  "chat.status.waiting": "පොරොත්තුවෙන්",
  "chat.status.sending_short": "යවමින්",
  "chat.status.receiving": "ලබා ගනිමින්",
  "chat.thread.not_available": "මෙහි ලබා ගත නොහැක",
  "chat.thread.relay_no_media":
    "යොමු උපාංගයක් පණිවිඩ රැගෙන යන නමුත් ඇමුණුම් හෝ හඬ පණිවිඩ විවෘත නොකරයි.",
  "chat.thread.private_channel": "පෞද්ගලික නාලිකාව",
  "chat.thread.location_channel": "ස්ථාන නාලිකාව",
  "chat.thread.public_channel": "පොදු නාලිකාව",
  "chat.thread.notices": "මෙම නාලිකාවේ දැන්වීම්",
  "chat.thread.invite": "මෙම නාලිකාවට කෙනෙකුට ආරාධනා කරන්න",
  "chat.thread.location_off": "ස්ථානය ක්‍රියාවිරහිතයි · අසල සිටින අය වෙත පමණක් ළඟා වේ",
  "chat.thread.not_in_range": "අසල නැත. අන්තර්ජාලය හරහා භාර දෙමින්.",
  "chat.thread.not_nearby":
    "අසල නැත. ඔවුන් නැවත පරාසයට පැමිණි විට හෝ සබැඳි වූ විට භාර දෙනු ඇත.",
  "chat.thread.no_keys":
    "ඔවුන්ට පණිවිඩ යැවීමට, ඔබ බ්ලූටූත් පරාසය තුළ සිටිය යුතුය, නැතහොත් ඔවුන්ගේ කේතය ස්කෑන් කළ යුතුය.",
  "chat.geo.card_received":
    "{name} ඔවුන්ගේ සම්බන්ධතාව බෙදා ගත්තේය. ඔබ දෙදෙනාගෙන් කෙනෙකු වෙනත් තැනකට ගිය පසුවද දිගටම කතා කිරීමට, ඔබේ සම්බන්ධතාවද ආපසු බෙදා ගන්න.",
  "chat.geo.exchange_complete":
    "සම්බන්ධතා හුවමාරු කරන ලදී. ඔබට දැන් ඕනෑම තැනක සිට එකිනෙකා වෙත ළඟා විය හැක.",
  "chat.geo.keep_person": "මෙම පුද්ගලයා තබා ගන්න",
  "chat.geo.keep_person_desc":
    "ඔබ දෙදෙනාගෙන් කෙනෙකු වෙනත් තැනකට ගිය පසුවද දිගටම කතා කිරීමට ඔබේ සම්බන්ධතාව බෙදා ගන්න. ඔවුන් ඔබේ ස්ථිර අනන්‍යතාව දැන ගනු ඇත.",
  "chat.geo.card_sent": "බෙදා ගන්නා ලදී · ඔවුන්ගේ සම්බන්ධතාව එනතුරු පොරොත්තුවෙන්",
  "chat.thread.left_cell":
    "ඔබ මෙම ප්‍රදේශයෙන් ඉවත් වී ඇති බැවින්, ඔවුන්ට ඔබ වෙත මෙහිදී ළඟා විය නොහැක. ඕනෑම තැනක දිගටම කතා කිරීමට සම්බන්ධතා හුවමාරු කරගන්න.",
  "chat.thread.no_route":
    "දැනට ඔවුන් වෙත ළඟා විය නොහැක. මාර්ගයක් ලැබුණු විට පණිවිඩය යැවෙනු ඇත.",
  "chat.thread.empty": "තවම පණිවිඩ නැත",
  "chat.thread.empty_desc": "සංකේතනය කළ කතාබහක් අරඹන්න.",
  "chat.thread.jump_latest": "නවතම පණිවිඩයට යන්න",
  "chat.thread.nostr_key": "Nostr පොදු යතුර",
  "chat.thread.in_range": "පරාසය තුළ",
  "chat.thread.message": "පණිවිඩය",
  "chat.thread.message_placeholder": "පණිවිඩය…",
  "chat.thread.length_full": "පණිවිඩය පිරී ඇත",
  "chat.thread.waiting_for": "{name} නැවත එනතුරු පොරොත්තුවෙන් · {percent}",
  "chat.transfer.progress": "{done} / {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} ඉතිරියි",
  "chat.transfer.title": "{name} {status}",
  "chat.transfer.title_peer": "{name} {status} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "පුද්ගලයා",
  "chat.thread.cancel_transfer": "{name} අවලංගු කරන්න",
  "chat.thread.hide_transfer": "ප්‍රගතිය සඟවන්න",
  "chat.thread.hide_transfer_hint": "ගොනුව තවමත් ලැබෙනු ඇත",
  "chat.thread.bridged": "පාලම හරහා",
  "chat.thread.invite_body":
    "Airhop හි {channel} වෙත මා සමඟ එක් වන්න — අන්තර්ජාලය නොමැතිවම ක්‍රියා කරන, පෞද්ගලික මෙෂ් පණිවිඩ යැවීම.",
  "chat.thread.view_info": "{name} සඳහා තොරතුරු බලන්න",
  "chat.board.urgent_one": "{author} වෙතින් හදිසි දැන්වීම · {content}",
  "chat.board.urgent_one_anon": "හදිසි දැන්වීම · {content}",
  "chat.thread.say_something": "{channel} හි යමක් කියන්න.",
  "chat.thread.unconfirmed_since": "{date} සිට භාරදීමක් තහවුරු වී නැත",
  "chat.thread.no_reach": "අසල කිසිවෙකු නැත · තවම කිසිවෙකුට මෙය ලැබී නැත",
  "chat.thread.channel_needs_internet":
    "අන්තර්ජාලය ක්‍රියාවිරහිතයි · මෙම නාලිකාව ළඟා වන්නේ බ්ලූටූත් පරාසයේ සිටින අය වෙත පමණි",
  "chat.thread.cell_needs_internet":
    "අන්තර්ජාලය ක්‍රියාවිරහිතයි · මෙම කොටුවට ළඟා විය හැක්කේ අන්තර්ජාලය හරහා පමණි",
  "chat.thread.geo_dm_needs_internet":
    "අන්තර්ජාලය ක්‍රියාවිරහිතයි · මෙම කතාබහ ගෙන යනු ලබන්නේ අන්තර්ජාලය හරහා පමණි",
  "chat.thread.via_gateway":
    "අන්තර්ජාලය ක්‍රියාවිරහිතයි · අසල උපාංගයක් ඔබ වෙනුවෙන් මෙය අන්තර්ජාලයට රැගෙන යයි",
  "chat.thread.group_queued":
    "මෙම කණ්ඩායමේ කිසිවෙකු තවම අසල නැත. ඔවුන් අසලට පැමිණි විට මෙය ඔවුන් වෙත ළඟා වේ.",
  "chat.thread.no_group_key": "ඔබ තවදුරටත් මෙම කණ්ඩායමේ නැති බැවින්, මෙය යැවිය නොහැක",
  "chat.thread.no_reach_offline":
    "අන්තර්ජාලය ක්‍රියාවිරහිතයි, අසල කිසිවෙකු නැත · තවම කිසිවෙකුට මෙය ලැබී නැත",
  "chat.thread.mention": "{name} සඳහන් කරන්න",
  "chat.thread.someone_talking": "{hold}. {name} කතා කරමින් සිටී.",
  "chat.thread.attach_note":
    "වීඩියෝ සහ ගොනු යැවෙන්නේ බ්ලූටූත් පරාසය තුළ පමණි. ඔබ සබැඳිව සිටින අතරතුර ඡායාරූප සහ හඬ සටහන් අන්තර්ජාලය හරහා සිටින සම්බන්ධතා වෙතද ළඟා වේ.",
  "chat.thread.media_securing":
    "පළමුව ඔවුන් සමඟ සංකේතනය සකසමින්. මොහොතකින් නැවත උත්සාහ කරන්න.",
  "chat.thread.media_unsupported":
    "ඔවුන්ගේ යෙදුමට සංකේතනය කළ ඡායාරූප හෝ හඬ සටහන් ලැබිය නොහැකි බැවින්, මෙය යවන ලද්දේ නැත.",
  "chat.thread.media_tor":
    "Tor ක්‍රියාත්මක අතරතුර ඡායාරූප සහ හඬ සටහන් අන්තර්ජාලය හරහා යැවිය නොහැක.",
  "chat.thread.message_peer": "{name} වෙත පණිවිඩයක් යවන්න",
  "chat.thread.send": "පණිවිඩය යවන්න",
  "chat.thread.group": "කණ්ඩායම",
  "chat.bridge.nearby_only": "අසලට පමණි: මෙම පණිවිඩය මෙෂ් පාලමෙන් ඉවත තබන්න",
  "chat.bridge.nearby_label": "අසලට පමණි · බ්ලූටූත් තුළම පවතී",
  "chat.bridge.bridging_label":
    "පාලම හරහා අසල ප්‍රදේශවලට යවමින් · අසලට පමණක් කිරීමට තට්ටු කරන්න",
  "chat.screenshot.you_took": "ඔබ තිර රුවක් ගත්තේය",
  "chat.screenshot.you_took_private": "ඔබ තිර රුවක් ගත්තේය · කිසිවෙකුට දැනුම් දුන්නේ නැත",
  "chat.screenshot.peer_took": "{name} තිර රුවක් ගත්තේය",
  "chat.screenshot.notified_dm":
    "ඔබ මෙම කතාබහේ තිර රුවක් ගත් බව {name} හට දැනුම් දෙන ලදී.",
  "chat.screenshot.notified":
    "ඔබ තිර රුවක් ගත් බව මෙම නාලිකාවේ සිටින සියලු දෙනාට දැනුම් දෙන ලදී.",
  "chat.screenshot.not_notified":
    "කිසිවෙකුට දැනුම් දුන්නේ නැත. මෙම නාලිකාව පොදු බැවින්, තිර රුවක් ගැන නිවේදනය කිරීමෙන් ඔබ මෙහි සිටි බව වාර්තා වනු ඇත.",
  "chat.thread.error": "දෝෂය",
  "chat.thread.go_back": "ආපසු යන්න",
  "chat.bubble.via_bridge": "මෙෂ් පාලම හරහා",
  "chat.bubble.view_profile": "{name} ගේ පැතිකඩ බලන්න",
  "chat.bubble.forwarded": "ඉදිරියට යැවූ",
  "chat.bubble.attachment": "ඇමුණුම",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "තවත් විකල්ප සඳහා දෙවරක් තට්ටු කර ඔබාගෙන සිටින්න",
  "chat.bubble.more_options": "තවත් විකල්ප",
  "chat.bubble.open_link": "{link} විවෘත කරන්න",
  "chat.bubble.link_confirm_body":
    "Airhop වලින් පිටත, ඔබේ බ්‍රවුසරයේ විවෘත වේ. එම වෙබ් අඩවියට ඔබේ IP ලිපිනය දැකිය හැක.",
  "chat.bubble.link_confirm_open": "විවෘත කරන්න",
  "chat.bubble.status_delivered": "භාර දෙන ලදී",
  "chat.bubble.status_read": "කියවන ලදී",
  "chat.bubble.failed_retry": "යැවීම අසාර්ථකයි. නැවත උත්සාහ කිරීමට තට්ටු කරන්න.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "පණිවිඩ තොරතුරු",
  "chat.info.delivered_to": "{name} වෙත භාර දෙන ලදී",
  "chat.info.read_by": "{name} විසින් කියවන ලදී",
  "chat.info.group_reach_desc": "දැන් ළඟා විය හැක, භාරදීමේ තහවුරු කිරීමක් නොවේ",
  "chat.info.group_alone": "වෙනත් සාමාජිකයන් නැත",
  "chat.info.today_at": "අද {time}",
  "chat.info.sending": "යවමින්…",
  "chat.info.failed": "යැවීම අසාර්ථකයි",
  "chat.info.courier": "මිතුරෙකු රැගෙන යයි",
  "chat.info.courier_desc": "හැකි පමණින් භාරදීම සඳහා මෙෂ් ජාලයට භාර දෙන ලදී",
  "chat.info.sent": "යවන ලදී",
  "chat.info.queued": "යැවීමට පොරොත්තුවෙන්",
  "chat.info.queued_desc": "ඔවුන් වෙත මාර්ගයක් ලැබෙන තුරු මෙම දුරකථනයේ රඳවා ඇත",
  "chat.info.waiting": "පොරොත්තුවෙන්…",
  "chat.info.reclaimed": "ආපසු හිමිකර ගන්නා ලදී",
  "chat.info.reclaimed_desc":
    "ඔබ මෙම ගෙවීම ඔබේ පසුම්බියට ආපසු ගත් බැවින්, එය භාර දෙනු නොලැබේ",
  "chat.action.info": "පණිවිඩ තොරතුරු",
  "chat.action.save_photos": "ඡායාරූපවලට සුරකින්න",
  "chat.action.save_copy": "පිටපතක් සුරකින්න",
  "chat.action.forward": "ඉදිරියට යවන්න",
  "chat.action.select": "තෝරන්න",
  "chat.select.cancel": "තේරීම අවලංගු කරන්න",
  "chat.action.reply": "පිළිතුරු දෙන්න",
  "chat.action.react": "{emoji} සමඟ ප්‍රතිචාර දක්වන්න",
  "chat.reply.replying_to": "{name} වෙත පිළිතුරු දෙමින්",
  "chat.reply.cancel": "පිළිතුර අවලංගු කරන්න",
  "chat.reply.a11y": "{name} ({snippet}) වෙත පිළිතුරක් ලෙස: {body}",
  "chat.reply.show_quoted": "උපුටා දැක්වූ පණිවිඩය පෙන්වන්න",
  "chat.reaction.chip": "{emoji} ප්‍රතිචාරය",
  "chat.preview.reaction": "{emoji} ප්‍රතිචාරයක් දැක්වීය",
  "chat.preview.ecash": "ecash",
  "chat.remote_media.body":
    "bitchat වෙතින් බෙදා ගන්නා ලදී. Airhop හට එය විවෘත කළ නොහැක.",
  "chat.remote_media.tap_load": "පූරණය කිරීමට තට්ටු කරන්න",
  "chat.remote_media.loading": "පූරණය වෙමින්…",
  "chat.remote_media.failed": "පූරණය කළ නොහැකි විය. නැවත උත්සාහ කිරීමට තට්ටු කරන්න.",
  "chat.remote_media.internet_off": "අන්තර්ජාලය ක්‍රියාවිරහිතයි",
  "chat.remote_media.tor_paused": "Tor ක්‍රියාත්මක අතරතුර විරාම කර ඇත",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "කැමරාව",
  "chat.attach.camera_desc": "ඡායාරූපයක් හෝ වීඩියෝවක් ගන්න",
  "chat.attach.camera_desc_photo": "ඡායාරූපයක් ගන්න",
  "chat.attach.video": "වීඩියෝ පටිගත කරන්න",
  "chat.attach.video_desc": "කෙටි වීඩියෝවක් පටිගත කරන්න",
  "chat.attach.library": "ඡායාරූප පුස්තකාලය",
  "chat.attach.library_desc": "ඔබේ පුස්තකාලයෙන් තෝරන්න",
  "chat.attach.document": "ලේඛනය",
  "chat.attach.document_desc": "ඕනෑම ගොනුවක් හෝ PDF එකක් යවන්න",
  "chat.attach.voice": "හඬ සටහන",
  "chat.attach.voice_desc": "හඬ සටහනක් පටිගත කර යවන්න",
  "chat.attach.ecash": "ecash යවන්න",
  "chat.attach.ecash_desc": "ඔබේ පසුම්බියෙන් Cashu sats යවන්න",
  "chat.attach.location": "ස්ථානය",
  "chat.attach.location_desc": "ඔබ දැන් සිටින තැන යවන්න",
  "chat.attach.live": "සජීවී වන්න",
  "chat.attach.live_desc": "ඔබේ කැමරාව අසල සිටින අයට සජීවීව විකාශය කරන්න",
  "chat.attach.title": "අමුණන්න",
  "chat.attach.send_anyway": "කෙසේ වෙතත් යවන්න",
  "chat.attach.bitchat_unopenable": "ඔවුන්ට මෙය විවෘත කිරීමට නොහැකි විය හැක",
  "chat.attach.bitchat_unopenable_body":
    "{name} සිටින්නේ bitchat මතය. එය ඡායාරූප සහ හඬ සටහන් පෙන්වන නමුත් වෙනත් ඕනෑම දෙයක් විවෘත කළ නොහැකි ගොනුවක් ලෙස ලැයිස්තුගත කරයි. එය ලැබෙනු ඇත, නමුත් ඔවුන්ට එය බැලීමට නොහැකි විය හැක.",
  "chat.attach.file": "ගොනුවක් අමුණන්න",
  "chat.attach.unavailable": "මෙහි ඇමුණුම් ලබා ගත නොහැක",
  "chat.attach.not_sent": "ඇමුණුම යවන ලද්දේ නැත",
  "chat.attach.empty_file": "එම ගොනුව හිස් බැවින්, යැවීමට කිසිවක් නැත.",
  "chat.attach.read_failed":
    "එම ගොනුව කියවීමේදී යමක් වැරදී ගියේය. වෙනත් එකක් උත්සාහ කරන්න.",
  "chat.attach.caption": "සිරස්තලයක් එක් කරන්න…",
  "chat.attach.send": "ඇමුණුම යවන්න",
  "chat.attach.generic": "ඇමුණුම",
  "chat.video_prep.preparing": "වීඩියෝව සූදානම් කරමින්",
  "chat.video_prep.retrying": "එය කුඩා කරමින්",
  "chat.video_prep.waiting": "වීඩියෝව සූදානම් කිරීමට පොරොත්තුවෙන්",
  "chat.video_prep.cancel": "මෙම වීඩියෝව සූදානම් කිරීම නවත්වන්න",
  "chat.video_prep.too_large": "මෙම වීඩියෝව යැවීමට තරම් කුඩා කළ නොහැකි විය.",
  "chat.video_prep.unreadable":
    "මෙම වීඩියෝව විවෘත කළ නොහැකි විය. වෙනත් එකක් උත්සාහ කරන්න.",
  "chat.video_prep.failed":
    "එම වීඩියෝව සූදානම් කිරීමේදී යමක් වැරදී ගියේය. නැවත උත්සාහ කරන්න.",
  "chat.video_prep.interrupted":
    "වීඩියෝව සූදානම් වීමට පෙර ඔබ Airhop වලින් ඉවත් විය. එය නැවත යැවීමට උත්සාහ කරන්න.",
  "chat.trim.play": "පෙරදසුන වාදනය කරන්න",
  "chat.trim.pause": "පෙරදසුන විරාම කරන්න",
  "chat.trim.start": "වීඩියෝ කොටසේ ආරම්භය",
  "chat.trim.end": "වීඩියෝ කොටසේ අවසානය",
  "chat.media.view_full": "ඡායාරූපය පූර්ණ තිරයෙන් බලන්න",
  "chat.media.gone_photo": "ඡායාරූපය මෙම උපාංගයේ නැත",
  "chat.media.gone_video": "වීඩියෝව මෙම උපාංගයේ නැත",
  "chat.media.gone_voice": "හඬ සටහන මෙම උපාංගයේ නැත",
  "chat.media.gone_file": "ගොනුව මෙම උපාංගයේ නැත",
  "chat.media.gone_note":
    "මෙම දුරකථනයෙන් හිස් කර ඇත, නැතහොත් ඔබේ පැරණි දුරකථනයෙන් මාරු කර නැත",
  "chat.media.ask_resend": "නැවත ඉල්ලන්න",
  "chat.media.resend_draft": "එම {kind} නැවත එවිය හැකිද?",
  "chat.media.kind_photo": "ඡායාරූපය",
  "chat.media.kind_video": "වීඩියෝව",
  "chat.media.kind_voice": "හඬ සටහන",
  "chat.media.kind_file": "ගොනුව",
  "chat.media.pause_voice": "හඬ සටහන විරාම කරන්න",
  "chat.media.play_voice": "හඬ සටහන වාදනය කරන්න",
  "chat.media.pause_video": "වීඩියෝව විරාම කරන්න",
  "chat.media.play_video": "වීඩියෝව වාදනය කරන්න",
  "chat.media.voice_back": "තත්පර 5ක් ආපසු",
  "chat.media.voice_forward": "තත්පර 5ක් ඉදිරියට",
  "chat.media.image": "රූපය",
  "chat.media.tap_load_photo": "ඡායාරූපය පූරණය කිරීමට තට්ටු කරන්න",
  "chat.media.tap_load_voice": "හඬ සටහන පූරණය කිරීමට තට්ටු කරන්න",
  "chat.media.open_document": "{name} විවෘත කරන්න",
  "chat.media.document": "ලේඛනය",
  "chat.media.tap_load_video": "වීඩියෝව පූරණය කිරීමට තට්ටු කරන්න",
  "chat.media.video": "වීඩියෝව",
  "chat.media.photo": "ඡායාරූපය",
  "chat.media.close_photo": "ඡායාරූපය වසන්න",
  "chat.media.save_photo": "ඡායාරූපය ඔබේ ඡායාරූපවලට සුරකින්න",
  "chat.media.share_photo": "ඡායාරූපය බෙදා ගන්න",
  "chat.media.saved_videos": "ඔබේ වීඩියෝවලට සුරකින ලදී",
  "chat.media.saved_photos": "ඔබේ ඡායාරූපවලට සුරකින ලදී",
  "chat.media.not_saved": "සුරැකුණේ නැත",
  "chat.media.cant_open": "ගොනුව විවෘත කළ නොහැක",
  "chat.media.no_app":
    "මෙම ගොනුව විවෘත කිරීමට හෝ බෙදා ගැනීමට මෙම උපාංගයේ යෙදුමක් නැත.",
  "chat.media.open_failed": "ගොනුව විවෘත කළ නොහැකි විය. එය හැඹිලියෙන් හිස් කර තිබිය හැක.",
  "media.blocked.nostr_only":
    "ඔබ මෙම පුද්ගලයා දන්නේ රිලේ හරහා පමණි. ලබා ගත හැක්කේ පෙළ පමණි. ඡායාරූප, ගොනු සහ හඬ සටහන් සඳහා බ්ලූටූත් අවශ්‍යයි.",
  "media.blocked.private_channel":
    "විකාශනය කරන ඇමුණුමක් අත්සන් කර ඇතත් සංකේතනය කර නැත. එබැවින් පෞද්ගලික නාලිකාවකට එකක් යැවුවහොත්, මෙහි පෙළ සංකේතනය කර පවතිද්දී, ඇමුණුම සංකේතනයකින් තොරව යනු ඇත.",
  "media.blocked.private_group":
    "විකාශනය කරන ඇමුණුමක් අත්සන් කර ඇතත් සංකේතනය කර නැත. එබැවින් පෞද්ගලික කණ්ඩායමකට එකක් යැවුවහොත්, මෙහි පෙළ සංකේතනය කර පවතිද්දී, ඇමුණුම සංකේතනයකින් තොරව යනු ඇත.",
  "media.blocked.group_voice":
    "සජීවී හඬ බ්ලූටූත් පරාසයේ සිටින කණ්ඩායම් සාමාජිකයන් වෙත ළඟා වේ. මේ මොහොතේ මෙම කණ්ඩායමේ කිසිවෙකු පරාසයේ නැත. කණ්ඩායමකට හඬ සටහනක් යැවීමට අන්තර්ජාලය අවශ්‍යයි.",
  "media.blocked.group_voice_tor":
    "සජීවී හඬ බ්ලූටූත් පරාසයේ සිටින කණ්ඩායම් සාමාජිකයන් වෙත ළඟා වේ. මේ මොහොතේ මෙම කණ්ඩායමේ කිසිවෙකු පරාසයේ නැත. Tor ක්‍රියාත්මක අතරතුර හඬ සටහනකට අන්තර්ජාලය හරහා යා නොහැක.",
  "media.blocked.group_voice_off":
    "කණ්ඩායමක කතා කිරීම සජීවී හඬ භාවිත කරයි, එය ක්‍රියාවිරහිතයි. බ්ලූටූත් පරාසයේ සිටින සාමාජිකයන් වෙත ළඟා වීමට සැකසීම් තුළ එය ක්‍රියාත්මක කරන්න.",
  "media.blocked.location_channel":
    "ස්ථාන නාලිකාවක් අන්තර්ජාලය හරහා පුද්ගලයන් වෙත ළඟා වන අතර, ඡායාරූප, ගොනු සහ හඬ සටහන් ගමන් කරන්නේ බ්ලූටූත් හරහාය, එබැවින් ඒවා කිසි විටෙක ළඟා නොවේ.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "ස්ථානය බෙදා ගන්නා ලදී",
  "chat.location.received_summary": "ඔවුන්ගේ ස්ථානය බෙදා ගත්තේය",
  "chat.location.title": "ස්ථානය",
  "chat.location.away": "{direction} {distance}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "සිතියම් තුළ විවෘත කරන්න",
  "chat.location.no_forward": "ස්ථාන ඉදිරියට යවනු නොලැබේ",
  "chat.location.no_forward_body":
    "ස්ථානයක් යවනු ලබන්නේ එක් පුද්ගලයෙකුට පමණි. වෙනත් කෙනෙකුට එය අවශ්‍ය නම්, ඒ වෙනුවට ඔබේම ස්ථානය බෙදා ගන්න.",
  "chat.location.no_fix": "මෙය කොතරම් දුරින්දැයි බැලීමට ස්ථානයට ඉඩ දෙන්න",
  "chat.location.send_title": "ඔබේ ස්ථානය යවන්න",
  "chat.location.send_body":
    "{name} හට එක් ලක්ෂ්‍යයක් පෙනෙනු ඇත: ඔබ දැන් සිටින තැන. එය දිගටම යාවත්කාලීන නොවේ.",
  "chat.location.send": "ස්ථානය යවන්න",
  "chat.location.finding": "ඔබේ ස්ථානය සොයමින්…",
  "chat.location.no_location": "ඔබේ ස්ථානය ලබා ගත නොහැකි විය",
  "chat.location.no_location_body":
    "ස්ථාන ප්‍රවේශයට ඉඩ දී, ස්ථාන සේවා ක්‍රියාත්මක බව තහවුරු කර, නැවත උත්සාහ කරන්න.",
  "chat.location.not_delivered": "ඔබේ ස්ථානය යැවිය නොහැකි විය",
  "chat.location.not_delivered_body":
    "ස්ථානයක් යැවීම වටින්නේ එය වත්මන් වන අතරතුර පමණි, එබැවින් එය පසුව යැවීමට පෙළගස්වනු නොලැබේ. {name} වෙත ළඟා විය හැකි විට නැවත උත්සාහ කරන්න.",
  "chat.location.direction.n": "උතුරු දෙසින්",
  "chat.location.direction.ne": "ඊසාන දෙසින්",
  "chat.location.direction.e": "නැගෙනහිර දෙසින්",
  "chat.location.direction.se": "ගිනිකොන දෙසින්",
  "chat.location.direction.s": "දකුණු දෙසින්",
  "chat.location.direction.sw": "නිරිත දෙසින්",
  "chat.location.direction.w": "බටහිර දෙසින්",
  "chat.location.direction.nw": "වයඹ දෙසින්",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "සීනුව යවන ලදී",
  "chat.ring.received_summary": "ඔබට සීනුව නාද කළේය",
  "chat.ring.alert.title": "{sender} සීනුව නාද කරයි",
  "chat.ring.alert.body": "ඔබේ පණිවිඩ පරීක්ෂා කරන්න",
  "chat.ring.alert.open": "විවෘත කරන්න",
  "chat.ring.alert.snooze": "පැය 1කට කල් දමන්න",
  "chat.ring.sent_snoozed": "සීනුව යවන ලදී · කල් දමා ඇත",
  "chat.ring.sent_too_soon": "සීනුව යවන ලදී · ඉතා ඉක්මනින්",
  "chat.ring.sent_not_allowed": "සීනුව යවන ලදී · ඉඩ දී නැත",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "මෙහි හඬ සටහන් ලබා ගත නොහැක",
  "chat.voice.hold_live": "සජීවීව කතා කිරීමට ඔබාගෙන සිටින්න",
  "chat.voice.hold_record": "හඬ සටහනක් පටිගත කිරීමට ඔබාගෙන සිටින්න",
  "chat.voice.cancel_recording": "පටිගත කිරීම අවලංගු කරන්න",
  "chat.voice.slide_cancel": "අවලංගු කිරීමට පැත්තට අදින්න",
  "chat.voice.release_cancel": "අවලංගු කිරීමට අතහරින්න",
  "chat.voice.a11y_toggle": "කතා කිරීම ආරම්භ කිරීමට හෝ නැවැත්වීමට දෙවරක් තට්ටු කරන්න.",
  "chat.voice.limit_reached": "විනාඩි දෙකේ සීමාවට ළඟා විය, යැවීමට අතහරින්න",
  "chat.voice.limit_sent": "විනාඩි දෙකේ සීමාවට ළඟා විය, සටහන යවන ලදී",
  "chat.voice.stop_send": "පටිගත කිරීම නවත්වා යවන්න",
  "chat.voice.not_recorded": "හඬ සටහන පටිගත නොවීය",
  "chat.video_note.hold": "වීඩියෝ සටහනක් පටිගත කිරීමට ඔබාගෙන සිටින්න",
  "chat.video_note.a11y_toggle":
    "පටිගත කිරීම ආරම්භ කිරීමට හෝ නැවැත්වීමට දෙවරක් තට්ටු කරන්න.",
  "chat.video_note.not_recorded": "වීඩියෝ සටහන පටිගත නොවීය",
  "chat.video_note.limit_sent": "කාලය අවසන්, වීඩියෝ සටහන යවන ලදී",
  "chat.video_note.a11y": "වීඩියෝ සටහන, ශබ්දය සඳහා දෙවරක් තට්ටු කරන්න",
  "chat.video_note.sound_on": "ශබ්දය ක්‍රියාත්මක කරන්න",
  "chat.video_note.sound_off": "ශබ්දය ක්‍රියාවිරහිත කරන්න",
  "chat.live_video.preview": "සජීවී වීඩියෝව",
  "chat.live_video.badge": "සජීවී",
  "chat.live_video.reconnecting": "නැවත සම්බන්ධ වෙමින්…",
  "chat.live_video.a11y": "{name} සජීවීයි. නැරඹීමට දෙවරක් තට්ටු කරන්න.",
  "chat.live_video.live_from": "{name} සජීවීයි",
  "chat.live_video.sound": "ශබ්දය",
  "chat.live_video.ended": "සජීවී විකාශය අවසන් විය",
  "chat.live_video.title": "සජීවී වීඩියෝව",
  "chat.live_video.go_live": "සජීවී වන්න",
  "chat.live_video.end": "අවසන් කරන්න",
  "chat.live_video.ending": "අවසන් කරමින්…",
  "chat.live_video.end_title": "සජීවී වීඩියෝව අවසන් කරන්නද?",
  "chat.live_video.end_body":
    "අවසන් කිරීමෙන් පටිගත කිරීම මෙම කතාබහේ තබා ගනී. ඉවත දැමීමෙන්, නරඹන සියලු දෙනාට එය ඉවත් කරන ලෙස දන්වයි.",
  "chat.live_video.discard": "ඉවත දමන්න",
  "chat.live_video.keep": "දිගටම විකාශය කරන්න",
  "chat.live_video.audience_room": "බ්ලූටූත් පරාසයේ සිටින සියලු දෙනාට නැරඹිය හැක.",
  "chat.live_video.audience_dm": "නැරඹිය හැක්කේ {name} හට පමණි.",
  "chat.live_video.nobody": "මේ මොහොතේ නැරඹීමට පරාසයේ කිසිවෙකු නැත.",
  "chat.live_video.signal_good": "හොඳින් යයි",
  "chat.live_video.signal_weak": "පමා වෙමින්",
  "chat.live_video.signal_poor": "වීඩියෝවට ඉතා මන්දගාමීයි, ශබ්දය පමණක් යවමින්",
  "chat.live_video.mic": "මයික්‍රොෆෝනය",
  "chat.live_video.no_sound": "ශබ්දය නැත",
  "chat.live_video.flip": "කැමරාව මාරු කරන්න",
  "chat.live_video.camera_lost": "කැමරාව නතර වූ බැවින්, විකාශය අවසන් විය",
  "chat.live_video.failed": "සජීවී විය නොහැකි විය",
  "chat.live_video.kept_here":
    "ගොනුවක් ලෙස යැවීමට දිග වැඩියි. නැරඹූ සියලු දෙනා තමන්ගේම පිටපතක් තබා ගනී.",
  "chat.voice.lift_lock": "අත් රහිතව පටිගත කිරීමට ඉහළට අදින්න",
  "chat.voice.live_speaking": "{name} කතා කරමින්",
  "chat.voice.live_ended": "අවසන් විය",
  "chat.voice.live_stopped": "සජීවී හඬ අවසන් විය",
  "voice.unavailable": "සජීවී හඬ ලබා ගත නොහැක",
  "voice.recording_stopped": "පටිගත කිරීම නතර විය",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "කැමරා ප්‍රවේශය",
  "chat.perm.camera_purpose": "යැවීමට ඡායාරූපයක් ගැනීම",
  "chat.perm.photo_label": "ඡායාරූප ප්‍රවේශය",
  "chat.perm.photo_purpose": "යැවීමට ඡායාරූපයක් හෝ වීඩියෝවක් තෝරා ගැනීම",
  "chat.perm.photo_save_purpose": "මෙය ඔබේ ඡායාරූපවලට සුරැකීම",
  "chat.perm.mic_label": "මයික්‍රොෆෝන ප්‍රවේශය",
  "chat.perm.mic_live_purpose": "අසල සිටින අය සමඟ කතා කිරීම",
  "chat.perm.mic_note_purpose": "හඬ සටහනක් පටිගත කිරීම",
  "chat.perm.video_note_purpose": "වීඩියෝ සටහනක් පටිගත කිරීම",
  "chat.perm.live_video_purpose": "සජීවී විකාශයක් ආරම්භ කිරීම",
  "chat.perm.recording_stopped": "පටිගත කිරීම නතර විය",
  "chat.perm.record_failed":
    "පටිගත කිරීම ආරම්භ කළ නොහැකි විය. මයික්‍රොෆෝන අවසර පරීක්ෂා කරන්න.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "හිමිකර ගන්නා ලදී",
  "chat.ecash.reclaimed": "ආපසු හිමිකර ගන්නා ලදී",
  "chat.ecash.locked": "වෙනත් කෙනෙකුට අගුලු දමා ඇත",
  "chat.ecash.claiming": "හිමිකර ගනිමින්…",
  "chat.ecash.claim": "හිමිකර ගන්න",
  "chat.ecash.claim_amount": "{amount} {unit} හිමිකර ගන්න",
  "chat.ecash.already_claimed": "දැනටමත් හිමිකර ගෙන ඇත",
  "chat.ecash.already_claimed_body":
    "මෙම ටෝකනයේ සියල්ල දැනටමත් ඔබේ පසුම්බියේ ඇති බැවින්, කිසිවක් එක් නොකරන ලදී.",

  // ---- Chats: channel info ----
  "chat.info.about": "විස්තර",
  "chat.info.group_desc":
    "පෞද්ගලික කණ්ඩායමකි. බ්ලූටූත් හෝ අන්තර්ජාලය හරහා, එය කියවිය හැක්කේ එහි සාමාජිකයන්ට පමණි.",
  "chat.info.teleported_desc":
    "මෙම geohash කොටුව සඳහා පොදු ස්ථාන නාලිකාවකි. කොටුවේ සිටින, Airhop හෝ bitchat භාවිත කරන ඕනෑම කෙනෙකු එය අන්තර්ජාලය හරහා බෙදා ගනී. ඔබ දුරස්ථව සිටී, භෞතිකව මෙහි නොවේ.",
  "chat.info.custom_desc":
    "අභිරුචි නාලිකාවකි. නම දන්නා ඕනෑම කෙනෙකුට ඕනෑම Airhop හෝ bitchat උපාංගයකින් එක් විය හැක.",
  "chat.info.private_e2ee": "පෞද්ගලික · අන්තයේ සිට අන්තය දක්වා සංකේතනය කළ",
  "chat.info.public_plain": "පොදු · සංකේතනය නොකළ",
  "chat.info.teleport_privacy":
    "ඔබ දුරස්ථව ගිය ස්ථානයකි. එය අන්තර්ජාලය හරහා මෙම කොටුවේ සියලු දෙනා වෙත ළඟා වන අතර, බ්ලූටූත් පරාසයේ කිසිවෙකු වෙත ළඟා නොවේ.",
  "chat.info.location_off_privacy":
    "ස්ථානය ක්‍රියාවිරහිත බැවින්, මෙම නාලිකාව අසල උපාංග වෙත ළඟා වන්නේ බ්ලූටූත් හරහා පමණි. අන්තර්ජාලය හරහා එහි ප්‍රදේශ කොටුව වෙත ළඟා වීමට ස්ථානය ක්‍රියාත්මක කරන්න.",
  "chat.info.invite_privacy":
    "එය කියවිය හැක්කේ ඔබ සබැඳිය හරහා ආරාධනා කරන අයට පමණි. අසල සිටින අයගෙන් පවා, අන් සියල්ලන්ගෙන් එය සැඟවී පවතී.",
  "chat.info.public_privacy":
    "එක් වන ඕනෑම කෙනෙකුට සෑම පණිවිඩයක්ම කියවිය හැක. පෞද්ගලික කතාබහක් සඳහා සෘජු පණිවිඩයක් භාවිත කරන්න; සෘජු පණිවිඩ අන්තයේ සිට අන්තය දක්වා සංකේතනය කර ඇත.",
  "chat.info.remove_member": "සාමාජිකයා ඉවත් කරන්න",
  "chat.info.remove_member_body":
    "{name} කණ්ඩායමෙන් ඉවත් කරන්නද? ඔවුන්ට තවදුරටත් නව පණිවිඩ කියවිය නොහැකි වන පරිදි කණ්ඩායම් යතුර මාරු වේ.",
  "chat.info.message_member": "{name} වෙත පණිවිඩයක් යවන්න",
  "chat.info.remove_member_a11y": "{name} ඉවත් කරන්න",
  "chat.info.no_addable": "එක් කිරීමට ළඟා විය හැකි කිසිවෙකු නැත. සාමාජිකයන් අසල සිටිය යුතුය.",
  "chat.info.teleported_tag": "{level}  ·  දුරස්ථව",
  "chat.info.active": "සක්‍රිය",
  "chat.info.members": "සාමාජිකයන්",
  "chat.info.bookmark": "මෙම ස්ථානය සුරකින්න",
  "chat.info.remove_bookmark": "සුරැකි ස්ථානවලින් ඉවත් කරන්න",
  "chat.info.default_notice":
    "පෙරනිමි නාලිකාවලින් ඉවත් විය නොහැක. ඒවා Airhop මෙෂ් ප්‍රොටෝකෝලයේ කොටසකි.",
  "chat.info.custom_channel": "අභිරුචි නාලිකාව",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash පිටපත් කරන්න",
  "chat.info.relays": "රිලේ",
  "chat.info.show_relays": "මෙම නාලිකාව රැගෙන යන රිලේ පෙන්වන්න",
  "chat.info.relay_custom": "අභිරුචි",
  "chat.info.relays_none": "නැත. මෙම කොටුව දැනට බ්ලූටූත් පමණි.",
  "chat.info.search_members": "සාමාජිකයන් සොයන්න",
  "chat.info.search_members_placeholder": "සාමාජිකයන් සොයන්න…",
  "chat.info.teleported": "දුරස්ථව",
  "chat.info.creator": "නිර්මාතෘ",
  "chat.info.no_matches": "ගැළපීම් නැත",
  "chat.info.no_one_here": "තවම මෙහි කිසිවෙකු නැත",
  "chat.info.add_members": "සාමාජිකයන් එක් කරන්න",
  "chat.info.add_selected": "තෝරාගත් සාමාජිකයන් එක් කරන්න",
  "chat.info.add": "එක් කරන්න",
  "chat.info.leave_group": "කණ්ඩායමෙන් ඉවත් වන්න",
  "chat.info.leave_channel": "නාලිකාවෙන් ඉවත් වන්න",
  "chat.info.leave": "ඉවත් වන්න",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date} සිට කතාබස් කරයි",
  "chat.contact.verified_since": "{date} සිට සත්‍යාපිතයි",
  "chat.contact.anonymous": "නිර්නාමික",
  "chat.contact.anonymous_desc":
    "සත්‍යාපනය කිරීමට ස්ථිර අනන්‍යතාවක් නොමැති geohash තාවකාලික නාමයකි",
  "chat.contact.verified": "සත්‍යාපිත",
  "chat.contact.verified_desc": "ඔවුන්ගේ QR කේතය ස්කෑන් කරන ලදී",
  "chat.contact.verified_desc_compared": "ඔවුන් සමඟ කේත සසඳන ලදී",
  "chat.contact.not_verified": "සත්‍යාපනය කර නැත",
  "chat.contact.not_verified_desc":
    "මෙය සැබවින්ම ඔවුන් බව තහවුරු කිරීමට, ඔවුන්ගේ කේතය ස්කෑන් කරන්න, නැතහොත් ඇමතුමකදී කේතයක් සසඳන්න",
  "chat.contact.e2ee": "අන්තයේ සිට අන්තය දක්වා සංකේතනය කළ",
  "chat.contact.e2ee_nostr":
    "NIP-17 gift wrap මඟින් ආවරණය කර ඇති බැවින්, රිලේවලට එය කියවිය නොහැක",
  "chat.contact.e2ee_mesh": "Noise XX, සහ Airhop උපාංග අතර Double Ratchet",
  "chat.contact.copy_nostr": "Nostr පොදු යතුර පිටපත් කරන්න",
  "chat.contact.nostr_key": "Nostr පොදු යතුර",
  "chat.contact.cell_key_note":
    "මෙම යතුර අයත් වන්නේ ඔබ හමු වූ ප්‍රදේශයටය. ඔබ දෙදෙනාගෙන් කෙනෙකු වෙනත් තැනකට ගියහොත් එය වෙනස් වන අතර, කතාබහද එය සමඟම නතර වේ. ඕනෑම තැනක දිගටම කතා කිරීමට සම්බන්ධතා හුවමාරු කරගන්න.",
  "chat.contact.peer_name": "පුද්ගලයාගේ නම",
  "chat.contact.peer_id": "පුද්ගල හැඳුනුම",
  "chat.contact.rename": "නම වෙනස් කරන්න",
  "chat.contact.rename_needs_contact":
    "ඔබ යතුරු දරන පුද්ගලයන්ගේ නම් ඔබට වෙනස් කළ හැක. පළමුව සම්බන්ධතා හුවමාරු කරගන්න, එවිට මෙය ඔබට පමණක් පෙනෙන නමක් වේ.",
  "chat.contact.rename_needs_keys":
    "මෙම සම්බන්ධතාව සඳහා තවම යතුරු නැත. ඔවුන්ට පණිවිඩයක් යවන්න, නැතහොත් ඔවුන්ගේ කේතය ස්කෑන් කරන්න, එවිට ඔබට පමණක් පෙනෙන නමක් ඔවුන්ට දිය හැක.",
  "chat.contact.renamed_by_you": "ඔබ ඔවුන්ට දුන් නම",
  "chat.contact.copy_peer_id": "පුද්ගල හැඳුනුම පිටපත් කරන්න",
  "chat.contact.verify": "සම්බන්ධතාව සත්‍යාපනය කරන්න",
  "chat.contact.allow_ring": "සීනු ඇඟවීම්වලට ඉඩ දෙන්න",
  "chat.contact.allow_ring_desc":
    "මෙම කතාබහ නිහඬ කර තිබුණද, ඔබේ අවධානය ලබා ගැනීමට ඔබේ දුරකථනයේ සීනුව නාද කිරීමට ඔවුන්ට ඉඩ දෙන්න. නිහඬ ප්‍රකාරය සහ බාධා නොකරන්න තවමත් අදාළ වේ.",
  "chat.contact.allow_ring_needs_keys":
    "මෙම සම්බන්ධතාව සඳහා තවම යතුරු නැත. ඔවුන්ට ඔබේ සීනුව නාද කිරීමට ඉඩ දීමට, ඔවුන්ට පණිවිඩයක් යවන්න, නැතහොත් ඔවුන්ගේ කේතය ස්කෑන් කරන්න.",
  "chat.contact.allow_ring_master_off":
    "ඔබ සැකසීම් තුළ {setting} ක්‍රියාත්මක කරන තුරු කිසිවෙකුට ඔබේ දුරකථනයේ සීනුව නාද කළ නොහැක.",
  "chat.contact.ring_action": "සීනුව නාද කරන්න",
  "chat.contact.ringing": "සීනුව නාද කරමින්…",
  "chat.contact.ring_hint_nearby": "සීනුව ක්‍රියා කරන්නේ ඔවුන් අසල සිටින අතරතුර පමණි",
  "chat.contact.ring_hint_not_allowed": "ඔවුන්ගේ සීනුව නාද කිරීමට ඔවුන් ඔබට ඉඩ දී නැත",
  "chat.contact.ring_hint_snoozed": "ඔවුන් දැනට සීනු කල් දමා ඇත",
  "chat.contact.ring_hint_too_soon": "මොහොතකට පෙර ඔවුන්ට සීනුව නාද කරන ලදී",
  "chat.contact.ring_hint_again_in": "{time} කින් නැවත සීනුව නාද කරන්න",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "දැන්වීම්",
  "chat.notices.post_area": "මෙම ප්‍රදේශයට දැන්වීමක් පළ කරන්න",
  "chat.notices.post_mesh": "මෙෂ් ජාලයට දැන්වීමක් පළ කරන්න",
  "chat.notices.mark_urgent": "හදිසි ලෙස සලකුණු කරන්න",
  "chat.notices.post": "දැන්වීම පළ කරන්න",
  "chat.notices.post_short": "පළ කරන්න",
  "chat.notices.delete": "දැන්වීම මකන්න",
  "chat.notices.delete_title": "මෙම දැන්වීම මකන්නද?",
  "chat.notices.delete_body":
    "එය ඇති සියලු දෙනාගෙන් එය ඉවත් කරන ලෙස ඉල්ලනු ලැබේ. ඔබට මෙය අහෝසි කළ නොහැක.",
  "chat.notices.permanent": "ස්ථිර",
  "chat.notices.fades_soon": "ඉක්මනින් මැකී යයි",
  "chat.notices.1_hour": "පැය 1",
  "chat.notices.6_hours": "පැය 6",
  "chat.notices.24_hours": "පැය 24",
  "chat.notices.7_days": "දින 7",
  "chat.notices.fading": "මැකී යමින්",
  "chat.notices.scope_geo": "ස්ථානය",
  "chat.notices.scope_mesh": "මෙෂ්",
  "chat.notices.urgent_short": "හදිසි",
  "chat.notices.permanent_warning":
    "කිසි විටෙක මැකී නොයයි. පොදු වන අතර මෙම ප්‍රදේශයට බැඳී ඇත, ඔබට එය ආපසු ගත නොහැක.",
  "chat.notices.none":
    "තවම දැන්වීම් නැත. අන් අය සඳහා මෙහි රැඳී පවතින ලෙස එකක් පළ කරන්න.",

  // ---- Chats: search results ----
  "chat.search.photos": "ඡායාරූප",
  "chat.search.videos": "වීඩියෝ",
  "chat.search.audio": "ශ්‍රව්‍ය",
  "chat.search.documents": "ලේඛන",
  "chat.search.links": "සබැඳි",
  "chat.search.ecash": "ecash",
  "chat.search.filter_by": "{filter} අනුව පෙරහන් කරන්න",
  "chat.search.no_photos": "තවම ඡායාරූප නැත",
  "chat.search.no_videos": "තවම වීඩියෝ නැත",
  "chat.search.no_audio": "තවම ශ්‍රව්‍ය නැත",
  "chat.search.no_documents": "තවම ලේඛන නැත",
  "chat.search.no_links": "තවම සබැඳි නැත",
  "chat.search.no_ecash": "තවම ecash නැත",
  "chat.search.no_photos_matching": "“{query}” හා ගැළපෙන ඡායාරූප නැත",
  "chat.search.no_videos_matching": "“{query}” හා ගැළපෙන වීඩියෝ නැත",
  "chat.search.no_audio_matching": "“{query}” හා ගැළපෙන ශ්‍රව්‍ය නැත",
  "chat.search.no_documents_matching": "“{query}” හා ගැළපෙන ලේඛන නැත",
  "chat.search.no_links_matching": "“{query}” හා ගැළපෙන සබැඳි නැත",
  "chat.search.no_ecash_matching": "“{query}” හා ගැළපෙන ecash නැත",
  "chat.search.result_a11y": "{chat}, {sender} වෙතින් {kind}",
  "chat.search.result_mine_a11y": "{chat}, ඔබ යැවූ {kind}",
  "chat.search.section_chats": "කතාබස්",
  "chat.search.section_messages": "පණිවිඩ",
  "chat.search.section_notices": "දැන්වීම්",
  "chat.search.hint": "පණිවිඩ සහ කතාබස් සොයන්න, නැතහොත් ඉහළින් පෙරහනක් තෝරන්න.",
  "chat.search.no_results": "“{query}” සඳහා ප්‍රතිඵල නැත",
  "chat.search.open_chat": "{name} විවෘත කරන්න",
  "chat.search.message_a11y": "{chat}, {sender} වෙතින් පණිවිඩය: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ඔබේ පණිවිඩය: {snippet}",
  "chat.search.notice_a11y": "{chat} හි {author} වෙතින් දැන්වීම: {snippet}",
  "chat.search.urgent": "හදිසි ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "සියල්ල කියවූ ලෙස සලකුණු කරන්න",
  "chat.notif.clear_list": "ලැයිස්තුව හිස් කරන්න",
  "chat.notif.title": "දැනුම්දීම්",
  "chat.notif.clear_short": "හිස් කරන්න",
  "chat.notif.close": "දැනුම්දීම් වසන්න",
  "chat.notif.none": "තවම දැනුම්දීම් නැත",
  "chat.notif.none_desc":
    "ඔබේ නාලිකා සහ කතාබස්වල පණිවිඩ, සඳහන් කිරීම් සහ දැන්වීම් මෙහි පෙන්වයි.",
  "chat.notif.new": "නව",
  "chat.notif.notice_in": "{channel} හි දැන්වීම",
  "chat.notif.in_room": "{room} හි",

  // ---- Chats: forward ----
  "chat.forward.title": "ඉදිරියට යවන්න…",
  "chat.forward.to": "{name} වෙත ඉදිරියට යවන්න",
  "chat.forward.cant_send_here": "මෙහි ඉදිරියට යැවිය නොහැක",
  "chat.forward.cant_send_to": "{name} වෙත ඉදිරියට යැවිය නොහැක",
  "chat.forward.too_long_for_dm":
    "සෘජු පණිවිඩයකට දිග වැඩියි. ඒ වෙනුවට එය නාලිකාවකට හෝ කණ්ඩායමකට ඉදිරියට යවන්න.",
  "chat.forward.too_long_for_public":
    "පොදු කාමරයකට දිග වැඩියි, එහිදී එය අයාචිත පණිවිඩයක් ලෙස සඟවනු ඇත. ඒ වෙනුවට එය කණ්ඩායමකට ඉදිරියට යවන්න.",
  "chat.forward.channels": "නාලිකා",
  "chat.forward.groups": "කණ්ඩායම්",
  "chat.forward.locations": "ස්ථාන",
  "chat.forward.dms": "සෘජු පණිවිඩ",
  "chat.forward.none": "තවම වෙනත් කතාබස් නැත",
  "chat.forward.app_row": "ඉදිරියට යවනු නොලැබේ",
  "chat.forward.app_row_body":
    "මෙය පුද්ගලයෙකුගෙන් නොව Airhop වෙතින් පැමිණි පේළියකි, එබැවින් ඉදිරියට යැවීමට කිසිවක් නැත.",
  "chat.forward.has_ecash":
    "මෙහි ecash ඇති අතර, එය මුලින්ම හිමිකර ගන්නා අය මුදල් තබා ගන්නා බැවින්, එය ඉදිරියට යවනු නොලැබේ.",
  "chat.forward.public_title": "{name} වෙත ඉදිරියට යවන්නද?",
  "chat.forward.public_mesh_body":
    "අසල සිටින ඕනෑම කෙනෙකුට එහිදී එය කියවිය හැකි අතර, එය ආපසු ගත නොහැක.",
  "chat.forward.public_geo_body":
    "පොදු අන්තර්ජාල රිලේ ඇතුළුව, මෙම ප්‍රදේශයේ ඕනෑම කෙනෙකුට එහිදී එය කියවිය හැකි අතර, එය ආපසු ගත නොහැක.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "මෙෂ් ජාලය ආරම්භ කරමින්…",
  "mesh.banner.no_bluetooth": "මෙම උපාංගයේ බ්ලූටූත් නැත · අන්තර්ජාලය පමණි",
  "mesh.banner.bluetooth_off": "බ්ලූටූත් ක්‍රියාවිරහිතයි · මෙෂ් ලබා ගත නොහැක",
  "mesh.banner.bluetooth_off_wifi":
    "බ්ලූටූත් ක්‍රියාවිරහිතයි · මෙෂ් වයි-ෆයි හරහා ක්‍රියාත්මකයි",
  "mesh.banner.permission_needed": "බ්ලූටූත් අවසරය අවශ්‍යයි",
  "mesh.banner.blocked": "බ්ලූටූත් අවහිරයි · සැකසීම් තුළ එයට ඉඩ දෙන්න",
  "mesh.banner.advertising_unsupported":
    "මෙම දුරකථනයට අන් අය දැකිය හැකි නමුත් එය සොයා ගත නොහැක",
  "mesh.banner.paused": "මෙෂ් විරාම කර ඇත · ඔබ බැහැරව සිටී",
  "mesh.banner.location_off": "ස්ථානය ක්‍රියාවිරහිතයි · ස්ථාන නාලිකා අසලට පමණක් ළඟා වේ",
  "mesh.banner.battery_saver": "බැටරි සුරැකුම · අඩුවෙන් ස්කෑන් කරයි",
  "mesh.banner.wipe_incomplete":
    "මකා දැමීම අසම්පූර්ණයි · සමහර දත්ත ඉතිරි විය හැක, නැවත විවෘත කිරීමෙන් නැවත උත්සාහ කරයි",
  "mesh.banner.identity_elsewhere":
    "ඔබේ අනන්‍යතාව වෙනත් දුරකථනයකද ඇත · ඔබ භාවිත නොකරන එක මුළුමනින් මකා දමන්න",
  "mesh.banner.wifi_off": "වයි-ෆයි ක්‍රියාවිරහිතයි · විශාල ගොනු සෙමින් යැවේ",
  "mesh.banner.clock_skew":
    "මෙම දුරකථනයේ ඔරලෝසුව වැරදියි · දිනය සහ වේලාව ස්වයංක්‍රීය ලෙස සකසන්න",
  "mesh.banner.internet_off": "අන්තර්ජාලය ක්‍රියාවිරහිතයි · බ්ලූටූත් පමණි",
  "mesh.banner.relaying": "අසල කිසිවෙකු නැත · Nostr හරහා යොමු කරමින්",
  "mesh.banner.tor": "Tor ක්‍රියාත්මකයි · අන්තර්ජාල දත්ත Tor හරහා යැවේ",
  "mesh.banner.tor_starting": "Tor ආරම්භ කරමින් · සම්බන්ධ වෙමින්",
  "mesh.banner.tor_blocked": "Tor සම්බන්ධ විය නොහැකි විය · මෙෂ් තවමත් ක්‍රියා කරයි",
  "mesh.banner.gateway": "අන්තර්ජාල දොරටුව ක්‍රියාත්මකයි · අසල සිටින අය සඳහා යොමු කරමින්",
  "mesh.banner.bridge": "මෙෂ් පාලම ක්‍රියාත්මකයි · පොදු කතාබහ සම්බන්ධ කර ඇත",
  "mesh.banner.background_limits": "{brand} පසුබිමේදී මෙෂ් විරාම කළ හැක",
  "mesh.banner.action.turn_on": "සක්‍රිය කරන්න",
  "mesh.banner.action.allow": "ඉඩ දෙන්න",
  "mesh.banner.action.resume": "නැවත අරඹන්න",
  "mesh.banner.action.fix": "නිවැරදි කරන්න",
  "mesh.banner.hint.resume": "මෙෂ් නැවත ආරම්භ කරයි",
  "mesh.banner.hint.enable_bluetooth":
    "බ්ලූටූත් ක්‍රියාත්මක කරන ලෙස Android වෙතින් ඉල්ලයි",
  "mesh.banner.hint.app_settings": "පද්ධති සැකසීම් තුළ Airhop හි අවසර විවෘත කරයි",
  "mesh.banner.hint.battery_settings":
    "මෙම දුරකථනයේ පසුබිම් ක්‍රියාකාරකම් සැකසීම් විවෘත කරයි",
  "mesh.banner.hint.tor_settings": "Airhop හි Tor සැකසීම් විවෘත කරයි",
  "mesh.banner.hint.enable_location":
    "ස්ථාන ප්‍රවේශය ඉල්ලයි, නැතහොත් සැකසීම් තුළ එයට ඉඩ දෙන ආකාරය පැහැදිලි කරයි",
  "mesh.banner.dismiss": "ඉවතලන්න: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "මෙම සටහන ස්ථිරවම සඟවයි",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "අසල සිටින අය සඳහා ස්කෑන් කරමින්…",
  "mesh.radar.starting": "මෙෂ් ජාලය ආරම්භ කරමින්…",
  "mesh.radar.no_bluetooth": "මෙම උපාංගයේ බ්ලූටූත් නැත",
  "mesh.radar.bluetooth_off": "බ්ලූටූත් ක්‍රියාවිරහිතයි · ස්කෑන් නොකරයි",
  "mesh.radar.permission_needed": "බ්ලූටූත් අවසරය අවශ්‍යයි",
  "mesh.radar.blocked": "බ්ලූටූත් අවහිරයි",
  "mesh.radar.hint_rings": "වළලු පෙන්වන්නේ BLE සංඥා ප්‍රබලතාවයි, දුර නොවේ",
  "mesh.radar.hint_checking": "බ්ලූටූත් සහ අවසර පරීක්ෂා කරමින්",
  "mesh.radar.hint_internet": "පණිවිඩ තවමත් අන්තර්ජාලය හරහා ගමන් කරයි",
  "mesh.radar.hint_turn_on": "අසල සිටින අය සොයා ගැනීමට බ්ලූටූත් ක්‍රියාත්මක කරන්න",
  "mesh.radar.hint_allow": "අසල සිටින අය සොයා ගැනීමට බ්ලූටූත් වෙත ඉඩ දෙන්න",
  "mesh.radar.hint_allow_settings":
    "අසල සිටින අය සොයා ගැනීමට සැකසීම් තුළ බ්ලූටූත් වෙත ඉඩ දෙන්න",
  "mesh.radar.signal_strong": "ප්‍රබල",
  "mesh.radar.signal_medium": "මධ්‍යම",
  "mesh.radar.signal_weak": "දුර්වල",
  "mesh.radar.you_center": "ඔබ, මෙෂ් ජාලයේ මධ්‍යයේ",
  "mesh.radar.sonar_hint":
    "සෝනාර් ස්කෑන් හඬක් වාදනය කරයි. ස්කෑන් කිරීම දැනටමත් අඛණ්ඩව සිදු වේ.",
  "mesh.radar.paused": "මෙෂ් විරාම කර ඇත · ඔබ බැහැරව සිටී",
  "mesh.radar.ring_hint": "වළල්ලේ පිහිටීම පෙන්වන්නේ සංඥා ප්‍රබලතාවයි, දුර නොවේ",
  "mesh.radar.set_online":
    "අසල සිටින අය සොයා ගැනීමට “ඔබ” ටැබය තුළ ඔබේ තත්ත්වය “සබැඳි” ලෙස සකසන්න",
  "mesh.radar.peer_in_range": "{name}, පරාසය තුළ",
  "mesh.radar.peer_recent": "{name}, මෑතකදී දැක ඇත",
  "mesh.radar.relay_in_range": "{name}, යොමු උපාංගය, පරාසය තුළ",
  "mesh.radar.relay_recent": "{name}, යොමු උපාංගය, මෑතකදී දැක ඇත",
  "mesh.radar.peer_hint": "මෙම පුද්ගලයාට පණිවිඩ යැවීමට හෝ ගෙවීමට විකල්ප විවෘත කරයි",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "අසල කිසිවෙකු නැත",
  "mesh.peer.none_desc":
    "බ්ලූටූත් පරාසය තුළ ඇති වෙනත් Airhop හෝ bitchat උපාංග මෙහි දිස් වේ.",
  "mesh.peer.id_copied": "පුද්ගල හැඳුනුම පිටපත් කරන ලදී",
  "mesh.peer.copy_id": "පුද්ගල හැඳුනුම පිටපත් කරන්න",
  "mesh.peer.their_name": "{name} ලෙස හැඳින්වේ",
  "mesh.peer.in_range": "පරාසය තුළ",
  "mesh.peer.relay": "යොමු උපාංගය",
  "mesh.peer.relay_body":
    "මෙෂ් ජාලය පුළුල් කිරීමට කවුරුන් හෝ ක්‍රියාත්මකව තැබූ රේඩියෝවකි. එය කියවිය නොහැකි පණිවිඩ රැගෙන යයි. මෙහි පණිවිඩ යැවීමට කිසිවෙකු නැත.",
  "mesh.peer.relay_firmware": "ස්ථිරාංග {version}",
  "mesh.peer.relay_named": "{name}, යොමු උපාංගය",
  "mesh.peer.send_dm": "සෘජු පණිවිඩයක් යවන්න",
  "mesh.peer.message": "පණිවිඩ යවන්න",
  "mesh.peer.send_sats": "ecash යවන්න",
  "mesh.peer.view_peer_online": "{name} බලන්න, සබැඳි",
  "mesh.peer.view_relay_online": "{name} බලන්න, සබැඳි, යොමු උපාංගය",
  "mesh.peer.last_seen_at": "අවසන් වරට දුටුවේ {ago}",
  "mesh.peer.direct": "සෘජු සම්බන්ධය",
  "mesh.peer.check_distance": "දුර පරීක්ෂා කරන්න",
  "mesh.peer.checking": "පරීක්ෂා කරමින්",
  "mesh.peer.no_reply": "පිළිතුරක් නැත",
  "mesh.peer.no_reply_hint":
    "ඔවුන් වෙනත් තැනකට ගොස් තිබිය හැක, නැතහොත් ඔවුන්ගේ යෙදුම පිළිතුරු නොදිය හැක",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "කලාපය",
  "mesh.level.province": "පළාත",
  "mesh.level.city": "නගරය",
  "mesh.level.neighborhood": "පෙදෙස",
  "mesh.level.block": "වීදි කොටස",
  "mesh.level.building": "ගොඩනැගිල්ල",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "වියදම් කළ හැකි",
  "wallet.balance.unit_hint": "සතෝෂි සහ බිට්කොයින් අතර මාරු වේ",
  "wallet.balance.a11y": "ශේෂය {value} {unit}",
  "wallet.balance.locked":
    "පසුම්බි ආචයනය අගුලු දමා ඇත. ඔබේ ecash සංකේතනය කළ ගොනුවක තබා ඇති අතර, එහි යතුර උපාංගයේ යතුරු දාමයේ ඇත; එය විවෘත කළ නොහැකි විය. ඔබේ උපාංගය අගුලු හැර Airhop නැවත විවෘත කරන්න.",
  "wallet.balance.tor_blocked":
    "Tor ක්‍රියාත්මක බැවින් ටංකශාලා ඉල්ලීම් අවහිර කර ඇත: ඒවා සාමාන්‍ය අන්තර්ජාලය හරහා ගොස් ඔබේ IP ලිපිනය ඔබේ ecash සමඟ ගැට ගසනු ඇත. මෙෂ් හරහා යැවීම සහ ලබා ගැනීම තවමත් ක්‍රියා කරයි. කෙසේ හෝ ටංකශාලා වෙත ළඟා වීමට, සැකසීම් තුළ {setting} ක්‍රියාත්මක කරන්න.",
  "wallet.balance.offline":
    "අන්තර්ජාලය නොමැත. ඔබට තවමත් අසල සිටින අයට ගෙවීමට සහ ටෝකන යැවීමට හැක.",
  "wallet.balance.internet_off":
    "අන්තර්ජාලය ක්‍රියාවිරහිත බැවින් පසුම්බිය අසල සිටින අය සමඟ පමණක් ක්‍රියා කරයි. ටංකශාලා වෙත ළඟා වීමට සැකසීම් තුළ {setting} ක්‍රියාත්මක කරන්න.",
  "wallet.balance.unconfirmed_note": "{amount} තවම ටංකශාලාව සමඟ තහවුරු කර නැත",
  "wallet.balance.reserved_note": "{amount} සිදුවෙමින් පවතින යැවීමක් සඳහා වෙන් කර ඇත",
  "wallet.balance.other_mint_note": "{amount} වෙනම ටංකශාලා ගිණුමක ඇත",
  "wallet.balance.test_mint_note":
    "පරීක්ෂණ ටංකශාලාවකින් ලැබුණු සෙල්ලම් මුදල් ඇතුළත් වේ. එය බිට්කොයින් නොවන අතර සැබෑ මුදල් බවට හැරවිය නොහැක.",
  "wallet.token": "ටෝකනය",
  "wallet.action.send_disabled": "ecash ටෝකනය යවන්න, ශේෂය හිස් බැවින් ලබා ගත නොහැක",
  "wallet.action.scan": "ස්කෑන් කරන්න",
  "wallet.action.scan_a11y": "ටෝකනයක්, ඉන්වොයිසියක් හෝ npub එකක් ස්කෑන් කරන්න",
  "wallet.choose.paste": "ටෝකනයක් අලවන්න",
  "wallet.choose.paste_desc": "අන්තර්ජාලය නොමැතිව ක්‍රියා කරයි",
  "wallet.choose.scan": "QR කේතයක් ස්කෑන් කරන්න",
  "wallet.choose.scan_desc": "ඕනෑම පසුම්බියක Cashu ටෝකනයක්",
  "wallet.choose.topup": "Lightning හරහා මුදල් එක් කරන්න",
  "wallet.choose.topup_desc": "ඕනෑම Lightning පසුම්බියකින් ඉන්වොයිසියක් ගෙවන්න",
  "wallet.choose.token": "ටෝකනයක් සාදන්න",
  "wallet.choose.token_desc":
    "අන්තර්ජාලය නොමැතිව වුවද, එය බෙදා ගන්න හෝ QR කේතයක් පෙන්වන්න",
  "wallet.choose.zap": "Nostr සම්බන්ධතාවකට zap එකක් යවන්න",
  "wallet.choose.zap_desc": "අන්තර්ජාලය හරහා, ඔවුන්ගේ npub වෙත",
  "wallet.choose.invoice": "Lightning ඉන්වොයිසියක් ගෙවන්න",
  "wallet.choose.invoice_desc": "ඕනෑම Lightning පසුම්බියකට මුදල් මාරු කරන්න",
  "wallet.choose.tor_paused": "Tor ක්‍රියාත්මක අතරතුර විරාම කර ඇත",
  "wallet.choose.offline": "අන්තර්ජාලය අවශ්‍යයි",
  "wallet.choose.internet_off": "අන්තර්ජාලය ක්‍රියාවිරහිතයි",
  "wallet.choose.needs_mint": "මුලින් ටංකශාලාවක් එක් කරන්න",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ටෝකනය සෑදිය නොහැකි විය",
  "wallet.send.unverified_note":
    "මෙම ගෙවීමේ කොටසක්, ටංකශාලාව තවම තහවුරු නොකළ ecash වේ.",
  "wallet.send.title": "ecash යවන්න",
  "wallet.send.amount_in": "{unit} වලින් මුදල",
  "wallet.send.body":
    "ඔබ දැනටමත් සතු ecash වලින් අන්තර්ජාලය නොමැතිව සාදනු ලැබේ. ටෝකනය භාර දුන් බව ඔබ තහවුරු කරන තුරු ඔබේ ශේෂයෙන් කිසිවක් ස්ථිරවම ඉවත් නොවේ.",
  "wallet.send.fee_note":
    "ඔබේ ශේෂයෙන් {spend} {unit} අඩු වේ; අමතර {fee} මඟින්, නැතිනම් ඔවුන්ට ගෙවීමට සිදුවන ටංකශාලා ගාස්තුව පියවේ",
  "wallet.send.qr_too_big":
    "මෙම ටෝකනය QR කේතයකට ගැළපිය නොහැකි තරම් කාසි ගණනකට බෙදී ඇත. ඒ වෙනුවට එය බෙදා ගන්න හෝ පිටපත් කරන්න, නැතහොත් කාසි ඒකාබද්ධ කිරීමට ටංකශාලාවේ නැවුම් කරන්න.",
  "wallet.send.bearer_note":
    "මෙම පෙළ සතු ඕනෑම අයෙකු එම මුදලේ හිමිකරු වේ. කාසි වෙන් කර ඇත මිස වියදම් කර නැත: එය කිසිවෙකුට නොලැබුණහොත් ඔබට ඒවා “ක්‍රියාකාරකම්” තුළ ආපසු හිමිකර ගත හැක.",
  "wallet.send.qr_too_big_short":
    "මෙම ටෝකනය QR කේතයකට ගැළපිය නොහැකි තරම් කාසි ගණනකට බෙදී ඇත. ඒ වෙනුවට එය බෙදා ගන්න හෝ පිටපත් කරන්න.",
  "wallet.send.scan_note":
    "ඔවුන්ගේ පසුම්බියෙන් මෙය ස්කෑන් කරන්නට සලස්වන්න. ඔබ එය ලැබුණු ලෙස සලකුණු කරන තුරු තවමත් ආපසු හිමිකර ගත හැක.",
  "wallet.send.mesh_note":
    "ටෝකනය මෙෂ් හරහා සංකේතනය කළ සෘජු පණිවිඩයක් ලෙස යවනු ලැබේ. අන්තර්ජාලය අවශ්‍ය නැත.",
  "wallet.send.no_peers_note":
    "අසල උපාංග සොයා ගැනීමට “මෙෂ්” ටැබය විවෘත කරන්න, නැතහොත් ටෝකනය වෙනත් ආකාරයකින් බෙදා ගන්න.",
  "wallet.send.send_to": "{name} වෙත යවන්න",
  "wallet.send.memo": "සටහන (විකල්ප, ටෝකනය සමඟ යයි)",
  "wallet.send.building": "සාදමින්…",
  "wallet.send.build": "ටෝකනය සාදන්න",
  "wallet.send.inexact_body":
    "ඔබේ කාසිවලින් අන්තර්ජාලය නොමැතිව හරියටම {amount} {unit} සෑදිය නොහැක. ඔබට සෑදිය හැකි කුඩාම ටෝකනය {spend} {unit} වන අතර, අන්තර්ජාලය නොමැතිව ඉතිරි මුදලක් ලැබෙන්නේ නැත: අමතර {extra} {unit} ලබන්නාට යයි.",
  "wallet.send.send_amount": "{amount} යවන්න",
  "wallet.send.sent_to": "{amount} {unit} {name} වෙත යවන ලදී",
  "wallet.send.sent_to_body":
    "{route} ඔවුන්ට එය ලැබුණු බව ඔබ තහවුරු කරන තුරු, හෝ ටෝකනය මුදා ගත් බව ටංකශාලාව වාර්තා කරන තුරු, එය “ක්‍රියාකාරකම්” තුළ ආපසු හිමිකර ගත හැකිව පවතී.",
  "wallet.send.copy_token": "ටෝකනය පිටපත් කරන්න",
  "wallet.send.share_token": "ටෝකනය බෙදා ගන්න",
  "wallet.send.open_in_wallet": "මෙම ටෝකනය වෙනත් පසුම්බියක විවෘත කරන්න",
  "wallet.send.open_in_wallet_short": "පසුම්බියේ විවෘත කරන්න",
  "wallet.send.to_peer": "අසල සිටින අයෙකුට ටෝකනය යවන්න",
  "wallet.send.to_peer_short": "අසල අයෙකුට යවන්න",
  "wallet.send.mark_delivered": "ලැබුණු ලෙස සලකුණු කරන්න",
  "wallet.send.they_got_it": "ඔවුන්ට ලැබිණි",
  "wallet.send.keep_pending": "මෙම යැවීම පොරොත්තුවේ තබන්න",
  "wallet.send.decide_later": "පසුව තීරණය කරන්න",
  "wallet.send.no_peers": "පරාසය තුළ කිසිවෙකු නැත",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "මෙය ඔබේම ගෙවීමකි",
  "wallet.receive.own_payment_body":
    "මෙම කාසි ඔබ තවම නිම නොකළ යැවීමක් සඳහා තවමත් වෙන් කර ඇති බැවින්, හිමිකර ගැනීමට කිසිවක් නැත. ඒවා කෙලින්ම ඔබේ ශේෂයට ආපසු දැමීමට, එම ගෙවීමේ “ආපසු හිමිකර ගන්න” භාවිත කරන්න.",
  "wallet.receive.already_have": "දැනටමත් ඔබේ පසුම්බියේ ඇත",
  "wallet.receive.already_have_body":
    "මෙම ටෝකනයේ ඇති සියල්ල දැනටමත් මෙහි ගබඩා කර ඇති බැවින් කිසිවක් එක් නොකෙරිණි. ශේෂයන් නොවෙනස්ව පවතී.",
  "wallet.receive.claiming": "තවමත් ටංකශාලාවේ පිළිතුර එනතුරු පොරොත්තුවෙන්",
  "wallet.receive.claiming_body":
    "මෙම ටෝකනය කලින් හිමිකර ගැනීමට කළ උත්සාහය ටංකශාලාව තවම තහවුරු කර නැති බැවින්, අලුතින් කිසිවක් යවා නැත. පසුම්බිය එය ස්වයංක්‍රීයව අවසන් කරයි. ටංකශාලාව එය කිසිසේත් භාර නොගත්තේ නම්, ඔබට එය නැවත හිමිකර ගත හැක.",
  "wallet.receive.stored_unconfirmed":
    "{mint} වෙතින් ලැබුණු ටෝකනය ගබඩා කරන ලදී, නමුත් තවම ටංකශාලාව සමඟ තහවුරු කර නැත ({reason}).",
  "wallet.receive.offline": "අන්තර්ජාලය නොමැත",
  "wallet.receive.redeemed_here":
    "{mint} හි මුදා ගන්නා ලදී. මෙම ecash දැන් ඔබට පමණක් අයත්‍ය: යවන්නාගේ පිටපත තවදුරටත් ක්‍රියා නොකරයි.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} හි මුදා ගන්නා ලදී. එය දැන් ඔබේ බව සනාථ කළ හැක: මෙම ටෝකනයේ යවන්නාගේ පිටපත තවදුරටත් ක්‍රියා නොකරයි.",
  "wallet.receive.pending_unconfirmed":
    "{mint} වෙතින් ලැබුණු ටෝකනය ගබඩා කරන ලදී, නමුත් එය තවම වියදම් කර නැති බව ටංකශාලාව තහවුරු කර නැත. එහි අත්සන නිවැරදි බැවින් ටෝකනය අව්‍යාජයි. ඔබ අන්තර්ජාලයට සම්බන්ධ වූ පසු එය ටංකශාලාව සමඟ ස්වයංක්‍රීයව තහවුරු කෙරේ.",
  "wallet.receive.dleq_ok": "ටංකශාලාවේ අත්සන නිවැරදි බැවින් ටෝකනය අව්‍යාජයි.",
  "wallet.receive.dleq_warning":
    "එය අන්තර්ජාලය හරහා තහවුරු වන තුරු, න්‍යායාත්මකව යවන්නාට එය වෙනත් තැනක වියදම් කර තිබිය හැක.",
  "wallet.receive.failed": "ලබා ගත නොහැකි විය",
  "wallet.receive.title": "ecash ලබා ගන්න",
  "wallet.receive.body":
    "Cashu ටෝකනයක් අලවන්න. අන්තර්ජාලය ඇති විට එය වහාම ටංකශාලාවේ මුදා ගනු ලැබේ; නැති විට එය ගබඩා කර, ඔබ නැවත අන්තර්ජාලයට සම්බන්ධ වූ පසු ටංකශාලාව සමඟ ස්වයංක්‍රීයව තහවුරු කෙරේ.",
  "wallet.receive.scan": "ecash QR කේතයක් ස්කෑන් කරන්න",
  "wallet.receive.receiving": "ලබා ගනිමින්…",
  "wallet.receive.paste": "පසුරු පුවරුවෙන් අලවන්න",
  "wallet.receive.trust_mint_body":
    "{mint} පවත්වාගෙන යන අය ඔබ විශ්වාස කරන්නේ නම් පමණක් එය එක් කරන්න: ටංකශාලාවක් ඔබේ ecash පිටුපස ඇති බිට්කොයින් රඳවා ගනී. එය එක් කිරීමට එක් වරක් අන්තර්ජාලය අවශ්‍යයි; ඉන් පසු, එහි ටෝකන අන්තර්ජාලය නොමැතිව ලබා ගත හැක.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… වෙතින් nutzap එකක් ලැබී ඔබේ පසුම්බියට මුදා ගන්නා ලදී.",
  "wallet.zap.title": "Nostr අනන්‍යතාවකට zap එකක් යවන්න",
  "wallet.zap.not_npub": "npub එකක් නොවේ",
  "wallet.zap.bad_key": "වැරදි යතුර",
  "wallet.zap.invalid_pubkey": "වලංගු නොවන පොදු යතුර",
  "wallet.zap.invalid_pubkey_body":
    "npub1… හෝ අක්ෂර 64ක hex Nostr පොදු යතුරක් ඇතුළත් කරන්න.",
  "wallet.zap.sent": "Nutzap යවන ලදී",
  "wallet.zap.body":
    "ඔවුන් NIP-61 nutzap තොරතුරු පළ කරන්නේ නම්, ecash ඔවුන්ගේ යතුරට අගුලු දමනු ලබන බැවින් වෙන කිසිවෙකුට එය වියදම් කළ නොහැකි අතර, එය ආපසු ගත නොහැක. එසේ නොවේ නම්, එය ඒ වෙනුවට ආපසු හිමිකර ගත හැකි ටෝකනයක් ලෙස යයි. සිදු වූයේ කුමක්දැයි ඔබට දන්වනු ලැබේ.",
  "wallet.zap.contact": "{name} වෙත zap එකක් යවන්න",
  "wallet.zap.pubkey_placeholder": "npub1… හෝ අක්ෂර 64ක hex",
  "wallet.zap.sending": "යවමින්…",
  "wallet.nostr.copied_body":
    "මෙය යමෙකුට දුන් විට, බ්ලූටූත් අවශ්‍ය නොවී ඔවුන්ට Airhop හෝ වෙනත් ඕනෑම Nostr පසුම්බියකින් ඔබට zap එකක් යැවිය හැක.",
  "wallet.nostr.copy_key":
    "අනෙක් අයට ඔබට zap එකක් යැවිය හැකි වන පරිදි ඔබේ Nostr යතුර පිටපත් කරන්න",
  "wallet.nostr.your_key": "ඔබේ Nostr යතුර",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ටංකශාලාව එක් කරන ලදී",
  "wallet.mint.add_failed": "ටංකශාලාව එක් කළ නොහැකි විය",
  "wallet.mint.added_named": "{name} එක් කරන ලදී",
  "wallet.mint.added_body":
    "{mint} මඟින් {units} නිකුත් කරයි. එහි යතුරු මෙම උපාංගයේ සුරැකී ඇති බැවින්, එයින් ලැබෙන ටෝකන දැන් අන්තර්ජාලය නොමැතිව වුවද සත්‍යාපනය කළ හැක.",
  "wallet.mint.remove_plain":
    "{mint} ඔබේ පසුම්බියෙන් ඉවත් කරන්නද? එහි සුරැකි යතුරු ද ඉවත් වන බැවින්, එයින් ලැබෙන ටෝකන තවදුරටත් අන්තර්ජාලය නොමැතිව සත්‍යාපනය කළ නොහැක.",
  "wallet.mint.remove_holdings":
    "{mint} සතු මුදල්:\n{holdings}\nඑය ඉවත් කිරීමෙන් මේ සියල්ල මෙම උපාංගයෙන් මැකේ. පළමුව එය Lightning වෙත මාරු කරන්න හෝ යවන්න.",
  "wallet.mint.title": "ටංකශාලා",
  "wallet.mint.none_desc":
    "ටංකශාලාවක් ඔබේ ecash නිකුත් කරන අතර එය මුදා ගැනීම ද සිදු කරයි. Lightning හරහා මුදල් එක් කිරීමට හෝ එහි ටෝකන භාර ගැනීමට එකක් එක් කරන්න.",
  "wallet.mint.add": "ටංකශාලාවක් එක් කරන්න",
  "wallet.mint.add_body":
    "ටංකශාලාවක් ඔබේ ecash පිටුපස ඇති බිට්කොයින් රඳවා ගන්නා බැවින්, ඔබ එහි තබන ශේෂය භාර දීමට විශ්වාස කළ හැකි එකක් තෝරන්න. URL එක සුරැකීමට පෙර පරීක්ෂා කෙරේ. කිසිවෙකු විශ්වාස නොකිරීමට කැමති නම්, Nutshell සමඟ ඔබේම ටංකශාලාවක් ධාවනය කරන්න.",
  "wallet.mint.consolidate_body":
    "ටෝකනයකට නම් කළ හැක්කේ එක් ටංකශාලාවක් පමණක් බැවින්, කිහිපයක් අතර විසිරුණු ශේෂයකින් විශාලතම එක සතු මුදලට වඩා වැඩි මුදලක් ගෙවිය නොහැක. Airhop හට එය ගෙන යා හැක: අනෙක් සෑම ටංකශාලාවක්ම ඔබ තෝරන එක නිකුත් කරන Lightning ඉන්වොයිසියක් ගෙවයි. කුඩා මාර්ග ගාස්තුවක් වැය වන අතර අන්තර්ජාලය අවශ්‍යයි.",
  "wallet.mint.add_short": "ටංකශාලාව එක් කරන්න",
  "wallet.mint.checking": "පරීක්ෂා කරමින්…",
  "wallet.mint.remove_with_balance": "ශේෂයක් සහිත ටංකශාලාව ඉවත් කරන්නද?",
  "wallet.mint.remove": "ටංකශාලාව ඉවත් කරන්න",
  "wallet.mint.delete_anyway": "කෙසේ වෙතත් මකන්න",
  "wallet.mint.consolidate": "සියලු ශේෂ එක් ටංකශාලාවකට ගෙන යන්න",
  "wallet.mint.confirm_with": "{mint} සමඟ ශේෂය පරීක්ෂා කරන්න",
  "wallet.mint.available_amount": "{amount} {unit} භාවිතයට ඇත",
  "wallet.mint.move_everything_to": "සියල්ල {mint} වෙත ගෙන යන්න",
  "wallet.mint.consolidate_title": "එක් ටංකශාලාවකට ගෙන යන්න",
  "wallet.mint.moving": "ගෙන යමින්…",
  "wallet.mint.move": "ගෙන යන්න",
  "wallet.mint.moved": "ගෙන යන ලදී",
  "wallet.mint.moved_body":
    "Lightning මාර්ග ගාස්තු ලෙස {fees} {unit} අඩු වූ පසු, {amount} {unit} දැන් {mint} හි ඇත.",
  "wallet.mint.nothing_moved": "කිසිවක් ගෙන ගොස් නැත",
  "wallet.mint.move_pending": "යමින් පවතී",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} වෙතින් පිටව {target} වෙත යමින් පවතී. මාරුව හිමිකර ගත් පසු එය ලැබේ; පසුම්බිය එය දිගටම නැවත උත්සාහ කරයි.",
  "wallet.mint.destination": "· ගමනාන්තය",
  "wallet.mint.will_move": "· ගෙන යනු ලැබේ",
  "wallet.mint.issued_by": "නිකුත් කළේ",
  "wallet.mint.test_badge": "පරීක්ෂණ",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop පසුම්බියට මුදල් එක් කිරීම",
  "wallet.ln.invoice_failed": "ඉන්වොයිසිය සෑදිය නොහැකි විය",
  "wallet.ln.price_failed": "මෙම ඉන්වොයිසියේ මිල ගණනය කළ නොහැකි විය",
  "wallet.ln.paid": "ගෙවන ලදී",
  "wallet.ln.deposit_credited":
    "ඉන්වොයිසිය ගෙවා, {mint} මඟින් {amount} {unit} නිකුත් කරන ලදී. මෙම ශේෂය තහවුරුයි: ඔබට එය වහාම අන්තර්ජාලය නොමැතිව වියදම් කළ හැක.",
  "wallet.ln.withdrawn":
    "Lightning හරහා {amount} {unit} ගෙවන ලදී. ටංකශාලාව මාර්ග ගාස්තු ලෙස {fee} {unit} අය කළේය.",
  "wallet.ln.withdrawn_with_change":
    "Lightning හරහා {amount} {unit} ගෙවන ලදී. ටංකශාලාව මාර්ග ගාස්තු ලෙස {fee} {unit} අය කළ අතර, සංචිතයෙන් {change} {unit} ඔබේ ශේෂයට ආපසු ලබා දුන්නේය.",
  "wallet.ln.payment_failed": "ගෙවීම අසාර්ථකයි",
  "wallet.ln.deposit_body":
    "ටංකශාලාව ඔබට ඉන්වොයිසියක් ලබා දෙයි. ඕනෑම Lightning පසුම්බියකින් එය ගෙවූ විට, sats ඔබට අන්තර්ජාලය නොමැතිව වියදම් කළ හැකි ecash ලෙස ආපසු ලැබේ.",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} සඳහා මෙම ඉන්වොයිසිය ගෙවන්න. පසුම්බිය ගෙවීම නිරීක්ෂණය කරමින් සිටින අතර, ඔබේ ecash ස්වයංක්‍රීයව නිකුත් කරනු ඇත.",
  "wallet.ln.expired_body":
    "මෙම ඉන්වොයිසිය කල් ඉකුත් විය. ඔබ එය දැනටමත් ගෙවා ඇත්නම්, මුදල ස්වයංක්‍රීයව ඔබේ ශේෂයට එක් වේ.",
  "wallet.ln.waiting_expires": "ගෙවීම සඳහා පොරොත්තුවෙන් · {countdown} කින් කල් ඉකුත් වේ",
  "wallet.ln.withdraw_body":
    "bolt11 ඉන්වොයිසියක් අලවන්න, ටංකශාලාව එය ඔබේ ecash වලින් ගෙවයි. මුලින්ම ඔබට මාර්ග සංචිතය දන්වනු ලැබේ; මාර්ග ගාස්තුවට භාවිත නොවන ඕනෑම කොටසක් ඔබේ ශේෂයට ආපසු එයි.",
  "wallet.ln.up_to": "{amount} {unit} දක්වා",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} ගෙවන්න",
  "wallet.ln.deposit_title": "Lightning හරහා මුදල් එක් කරන්න",
  "wallet.ln.amount_placeholder": "sats වලින් මුදල",
  "wallet.ln.requesting": "ඉල්ලමින්…",
  "wallet.ln.get_invoice": "ඉන්වොයිසිය ලබා ගන්න",
  "wallet.ln.copy_invoice": "ඉන්වොයිසිය පිටපත් කරන්න",
  "wallet.ln.open_wallet": "Lightning පසුම්බියක විවෘත කරන්න",
  "wallet.ln.open_wallet_short": "පසුම්බියේ විවෘත කරන්න",
  "wallet.ln.waiting": "ගෙවීම සඳහා පොරොත්තුවෙන්…",
  "wallet.ln.new_invoice": "නව ඉන්වොයිසියක් සාදන්න",
  "wallet.ln.new_invoice_short": "නව ඉන්වොයිසිය",
  "wallet.ln.withdraw_title": "Lightning වෙත මුදල් මාරු කරන්න",
  "wallet.ln.scan_invoice": "Lightning ඉන්වොයිසි QR කේතයක් ස්කෑන් කරන්න",
  "wallet.ln.paid_from": "ගෙවීමේ මූලාශ්‍රය",
  "wallet.ln.invoice": "ඉන්වොයිසිය",
  "wallet.ln.routing_reserve": "මාර්ග සංචිතය",
  "wallet.ln.reserved": "ශේෂයෙන් වෙන් කළ",
  "wallet.ln.paying": "ගෙවමින්…",
  "wallet.ln.get_quote": "මිල ලබා ගන්න",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "උපස්ථය සැකසිය නොහැකි විය",
  "wallet.backup.on": "උපස්ථය ක්‍රියාත්මකයි",
  "wallet.backup.on_body":
    "ඔබේ ශේෂය දැන් එම වචන දොළහෙන් නැවත ගොඩනැගිය හැක.\n\nවෙනත් අයෙකු ඔබට දුන් ඕනෑම දෙයක් ඔබ ටංකශාලාවේ නැවුම් කරන තුරු වචන පෙළෙන් පිටත පවතී. ප්‍රතිසාධනයට ඔබේ ටංකශාලා ලැයිස්තුව ද අවශ්‍ය බැවින්, එය වචන අසලම ලියා තබන්න.",
  "wallet.backup.no_phrase": "වචන පෙළක් ගබඩා කර නැත",
  "wallet.backup.no_phrase_body":
    "උපාංගයේ යතුරු දාමයෙන් ප්‍රතිසාධන වචන පෙළ කියවිය නොහැකි විය. උපාංගය අගුලු හැර නැවත උත්සාහ කරන්න.",
  "wallet.backup.replace_title": "ඔබේ වත්මන් වචන පෙළ ප්‍රතිස්ථාපනය කරන්නද?",
  "wallet.backup.replace_body":
    "ඔබට දැනටමත් ප්‍රතිසාධන වචන පෙළක් ඇත. වෙනත් එකක් ප්‍රතිසාධනය කිරීමෙන් එය ප්‍රතිස්ථාපනය වේ. පැරණි වචන පෙළෙන් දැනටමත් ආවරණය වන කාසි මෙම උපාංගයේ වියදම් කළ හැකිව පවතින නමුත්, ඒවා තවදුරටත් ප්‍රතිසාධනය කළ නොහැක. එබැවින් ඉදිරියට යාමට පෙර පැරණි වචන ලියා තබා ඇති බවට වග බලා ගන්න.",
  "wallet.backup.replace": "ප්‍රතිස්ථාපනය කරන්න",
  "wallet.backup.replace_unseen_body":
    "මෙම පසුම්බියට දැනටමත් ප්‍රතිසාධන වචන පෙළක් ඇත. එය පසුම්බිය සැකසූ විට ඔබ වෙනුවෙන් සාදන ලද අතර, ඔබේ කාසි සෑදුවේ එය යටතේය. වෙනත් වචන පෙළක් ප්‍රතිසාධනය කිරීමෙන් එය ස්ථිරවම ප්‍රතිස්ථාපනය වේ. කාසි මෙම උපාංගයේ වියදම් කළ හැකිව පවතින අතර, එක් එක් ටංකශාලාව ඊළඟ වතාවේ නැවුම් කරන විට නව වචන පෙළ යටතට යයි.",
  "wallet.backup.invalid_phrase": "එම වචන පෙළ වලංගු නොවේ",
  "wallet.backup.invalid_phrase_body":
    "වචන පෙළෙහි ඇතුළත් පිරික්සුම් අගයක් ඇති අතර, මෙය එය සමත් නොවේ. වැරදියට ටයිප් කළ, මඟ හැරුණු හෝ ස්ථාන මාරු වූ වචනයක් තිබේදැයි පරීක්ෂා කරන්න.",
  "wallet.backup.not_bip39":
    "මේවා BIP-39 වචන නොවේ: {words}. අක්ෂර වින්‍යාසය පරීක්ෂා කරන්න.",
  "wallet.backup.add_mint_first": "මුලින් ටංකශාලාවක් එක් කරන්න",
  "wallet.backup.add_mint_first_body":
    "ප්‍රතිසාධනය ක්‍රියා කරන්නේ ඔබ වෙනුවෙන් අත්සන් කළේ කුමන කාසිදැයි ටංකශාලාවකින් විමසීමෙනි. එබැවින් විමසිය යුත්තේ කුමන ටංකශාලාවෙන්දැයි එය දැන සිටිය යුතුය. ඔබ භාවිත කළ ටංකශාලා එක් කර, පසුව ප්‍රතිසාධනය කරන්න.",
  "wallet.backup.restore_failed": "ප්‍රතිසාධනය අසාර්ථකයි",
  "wallet.backup.phrase": "ප්‍රතිසාධන වචන පෙළ",
  "wallet.backup.auth_prompt":
    "ඔබේ ප්‍රතිසාධන වචන පෙළ පෙන්වීමට මෙය ඔබ බව තහවුරු කරන්න",
  "wallet.backup.state_unconfirmed": "උපස්ථය ක්‍රියාත්මකයි, නමුත් තහවුරු කර නැත",
  "wallet.backup.state_off": "උපස්ථය ක්‍රියාවිරහිතයි",
  "wallet.backup.badge_on": "සක්‍රියයි",
  "wallet.backup.badge_unconfirmed": "තහවුරු නොකළ",
  "wallet.backup.badge_off": "අක්‍රියයි",
  "wallet.backup.view": "ප්‍රතිසාධන වචන පෙළ බලන්න",
  "wallet.backup.setup": "ප්‍රතිසාධන වචන පෙළ සකසන්න",
  "wallet.backup.view_short": "වචන පෙළ බලන්න",
  "wallet.backup.setup_short": "සකසන්න",
  "wallet.backup.restore": "ප්‍රතිසාධන වචන පෙළකින් පසුම්බියක් ප්‍රතිසාධනය කරන්න",
  "wallet.backup.restore_short": "ප්‍රතිසාධනය කරන්න",
  "wallet.backup.setup_title": "ප්‍රතිසාධන වචන පෙළක් සකසන්න",
  "wallet.backup.on_body_short":
    "ඔබේ වචන දොළහෙන් නව උපාංගයක ඔබේ ශේෂය නැවත ගොඩනැගිය හැක.",
  "wallet.backup.unconfirmed_body":
    "ඔබ කිසි විටෙක ලිඛිත පිටපතක් තහවුරු කළේ නැත. දැනට මෙම වචන ඇත්තේ මෙම දුරකථනයේ පමණි, නමුත් උපස්ථයක් නොනැසී පැවතිය යුත්තේම මෙම දුරකථනය නැති වූ විටය. වචන පෙළ බලා එය ලියා තබන්න.",
  "wallet.backup.not_covered":
    "{amount} තවම ආවරණය වී නැත. ඔබට ලැබුණු කාසිවල ඒවා යැවූ අයගේ රහස් අඩංගු බැවින්, ඒවා හුවමාරු කළ පසුව පමණක් ඔබේ වචන පෙළ යටතට එයි. ඒවා සුරක්ෂිත කිරීමට ටංකශාලාවක් නැවුම් කරන්න.",
  "wallet.backup.off_body":
    "ඔබේ ecash පවතින්නේ මෙම දුරකථනයේ පමණි. ඔබට එය නැති වුවහොත්, ඔබ ඇතුළුව කිසිවෙකුට එම මුදල් ප්‍රතිසාධනය කළ නොහැක. ප්‍රතිසාධන වචන පෙළක් යනු ඕනෑම තැනක ඔබේ ශේෂය නැවත ගොඩනැගිය හැකි වචන දොළහකි.",
  "wallet.backup.about_to_see": "ඔබ වචන දොළහක් දැකීමට යයි. එම වචනම මුදල් වේ.",
  "wallet.backup.exact_order":
    "මෙම නියම අනුපිළිවෙළින් වචන දොළහක්. ඒවා ඇති ඕනෑම අයෙකුට ඔබේ ශේෂය හිමි වේ.",
  "wallet.backup.verify_body":
    "කිසිවෙකු ලියා නොගත් වචන පෙළක්, වචන පෙළක් නැතිවාට වඩා නරකය, මන්ද එය ඇත්තටම නැති ආරක්ෂාවක් ඇති බවක් පෙන්වන බැවිනි. තහවුරු කිරීමට වචන දෙකක්.",
  "wallet.backup.verify_mismatch": "එය නොගැළපේ. ඔබේ ලිඛිත පිටපත පරීක්ෂා කරන්න.",
  "wallet.backup.restore_body":
    "වචන දොළහ ඇතුළත් කරන්න. Airhop ඔබේ කාසි නැවත ගණනය කර, ඒවායින් අත්සන් කළේ කුමන ඒවාදැයි එක් එක් ටංකශාලාවෙන් විමසන බැවින්, ටංකශාලාව තබා ගන්නා වාර්තාවලින් ශේෂය ආපසු ලැබේ.",
  "wallet.backup.warn_secret":
    "ඒවා කියවන ඕනෑම අයෙකුට ඔබේ ශේෂය ගත හැක. ඒවායේ තිර රුවක් නොගන්න, මෙම දුරකථනයේ ගබඩා නොකරන්න.",
  "wallet.backup.warn_paper":
    "ඒවා කඩදාසියක ලියා ආරක්ෂිත තැනක තබා ගන්න. දුරකථනය නැති වුවහොත් Airhop හට ඒවා ඔබට නැවත පෙන්විය නොහැක.",
  "wallet.backup.warn_scope":
    "ඒවා නැවත ගොඩනඟන්නේ ඔබේ ecash පමණි. ඔබේ අනන්‍යතාව, කතාබස් සහ සම්බන්ධතා ආවරණය නොවේ.",
  "wallet.backup.warn_mints":
    "ප්‍රතිසාධනයේදී අත්සන් කළේ කුමන කාසිදැයි ටංකශාලාවකින් විමසිය යුතු බැවින්, ඔබේ ටංකශාලා ලැයිස්තුව වචන අසලම ලියා තබන්න.",
  "wallet.backup.preparing": "සූදානම් කරමින්…",
  "wallet.backup.show_phrase": "මගේ වචන පෙළ පෙන්වන්න",
  "wallet.backup.your_phrase": "ඔබේ ප්‍රතිසාධන වචන පෙළ",
  "wallet.backup.write_down": "මේවා ලියා තබා ගන්න",
  "wallet.backup.copy_phrase": "ප්‍රතිසාධන වචන පෙළ පසුරු පුවරුවට පිටපත් කරන්න",
  "wallet.backup.copy_clipboard": "පසුරු පුවරුවට පිටපත් කරන්න",
  "wallet.backup.written_down": "මම ඒවා ලියා තබා ඇත",
  "wallet.backup.check_copy": "ඔබේ පිටපත පරීක්ෂා කරන්න",
  "wallet.backup.confirm": "තහවුරු කරන්න",
  "wallet.backup.restore_title": "වචන පෙළකින් ප්‍රතිසාධනය කරන්න",
  "wallet.backup.phrase_placeholder": "හිස්තැන් මඟින් වෙන් කළ වචන දොළහ",
  "wallet.backup.no_mints_yet":
    "තවම ටංකශාලා එක් කර නැත. ප්‍රතිසාධනයේදී නිශ්චිත ටංකශාලාවකින් විමසිය යුතු බැවින්, මුලින්ම ඔබ භාවිත කළ ඒවා එක් කරන්න.",
  "wallet.backup.scanning": "ස්කෑන් කරමින්…",
  "wallet.backup.restore_progress": "{mint} · යතුරු කට්ටල {step}/{total}",
  "wallet.backup.will_scan":
    "ස්කෑන් කරනු ලබන්නේ: {mints}. ඔබ එක් නොකළ ටංකශාලාවකින් කිසි විටෙක විමසනු නොලබන බැවින්, එහි ශේෂය නොපෙනී පවතී.",
  "wallet.backup.word_n": "{position} වන වචනය",
  "wallet.backup.unreachable_mints":
    "ළඟා විය නොහැකි විය: {mints}. එහි ඇති ඕනෑම ශේෂයක් තවමත් එහි පවතී. වඩා හොඳ සම්බන්ධයක් ඇති විට නැවත උත්සාහ කරන්න.",
  "wallet.backup.nothing_recovered": "ස්කෑන් කළ ටංකශාලාවලින් කිසිවක් ප්‍රතිසාධනය නොවීය.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ලැබුණු ලෙස සලකුණු කරන්නද?",
  "wallet.delivered.body":
    "මෙය {amount} {unit} ස්ථිරවම නිදහස් කරයි. එය ඇත්තටම නොලැබුණේ නම්, ඔබට එය ආපසු හිමිකර ගැනීමට නොහැකි වනු ඇත.",
  "wallet.delivered.body_generic":
    "මෙය වෙන් කළ මුදල ස්ථිරවම නිදහස් කරයි. එය ඇත්තටම නොලැබුණේ නම්, ඔබට එය ආපසු හිමිකර ගැනීමට නොහැකි වනු ඇත.",
  "wallet.delivered.cancel": "තවම නැත",
  "wallet.delivered.confirm": "ඔවුන්ට ලැබිණි",
  "wallet.reclaim.title": "මෙම ටෝකනය ආපසු හිමිකර ගන්නද?",
  "wallet.reclaim.body":
    "{amount} {unit} ඔබේ ශේෂයට ආපසු එන අතර, ටංකශාලාවට ළඟා විය හැකි වූ පසු ඔබ දුන් ටෝකනය ක්‍රියා කිරීම නවතී. ඊට පෙර ඔවුන් එය මුදා ගත්තොත්, එය ඔවුන්ගේම වේ.",
  "wallet.reclaim.keep": "පොරොත්තුවේ තබන්න",
  "wallet.reclaim.confirm": "ආපසු හිමිකර ගන්න",
  "wallet.reclaim.claimed_title": "ඔවුන් දැනටමත් එය හිමිකර ගෙන ඇත",
  "wallet.reclaim.claimed_body":
    "මෙම ටෝකනය දැනටමත් මුදා ගෙන ඇති බව ටංකශාලාව පවසන බැවින්, {amount} {unit} ඔවුන්ට ලැබී ඇති අතර ඔබේ ශේෂයට කිසිවක් ආපසු පැමිණියේ නැත.",
  "wallet.copied.token_body":
    "ටෝකනය ඔබේ පසුරු පුවරුවේ ඇත. ඔබ එය ලැබුණු ලෙස සලකුණු කරන තුරු එය මෙහි වෙන් කර තබන බැවින්, පළමු උත්සාහය අසාර්ථක වුවහොත් ඔබට එය නැවත ඇලවිය හැක.",
  "wallet.copied.refused_token_body":
    "ටෝකනය ඔබේ පසුරු පුවරුවේ ඇත. මෙම පසුම්බිය තවදුරටත් එය ගණන් නොගන්නා බැවින්, ඔබට එය යැවූ අයට ආපසු දිය හැක.",
  "wallet.copied.phrase_body":
    "එය මුරපද කළමනාකරුවෙකු තුළ අලවා, පසුව ඔබේ පසුරු පුවරුව හිස් කරන්න. වෙනත් යෙදුම්වලට පසුරු පුවරුව කියවිය හැකි අතර, සමහර අවස්ථාවලදී එය ඔබේ අනෙක් උපාංග සමඟ සමමුහුර්ත වේ.",
  "wallet.refresh.failed": "නැවුම් කිරීම අසාර්ථකයි",
  "wallet.refresh.partly": "අර්ධ වශයෙන් නැවුම් කරන ලදී",
  "wallet.refresh.done": "නැවුම් කරන ලදී",
  "wallet.refresh.unreachable":
    "{mints} වෙත ළඟා විය නොහැකි විය. අනෙක් සියල්ල යාවත්කාලීනයි.",
  "wallet.refresh.swapped":
    "{amount} {unit} තහවුරු කර නව ecash සඳහා හුවමාරු කරන ලදී.",
  "wallet.refresh.secured":
    "{amount} {unit} දැන් ඔබේ ප්‍රතිසාධන වචන පෙළෙන් ආවරණය වේ.",
  "wallet.refresh.refused":
    "ටංකශාලාව {amount} {unit} ප්‍රතික්ෂේප කළ බැවින් එය ඔබේ ශේෂයෙන් ඉවත් කරන ලදී. ටෝකනය “ක්‍රියාකාරකම්” තුළ තබා ඇත.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} තවමත් ටංකශාලාවේ පිළිතුර එනතුරු පොරොත්තුවෙන් සිටින අතර පසුව තහවුරු කෙරේ.",
  "wallet.refresh.all_confirmed": "මෙහි ඇති සියල්ල දැනටමත් ටංකශාලාව සමඟ තහවුරු කර ඇත.",
  "wallet.pending.reserved_desc":
    "සාදා වෙන් කර ඇත, භාර දීම තහවුරු කර නැත. දෙවරක් වියදම් කළ නොහැකි වන පරිදි කාසි ඔබේ ශේෂයෙන් වෙන් කර තබා ඇත.",
  "wallet.pending.locked_desc":
    "දැනටමත් ලබන්නාගේ යතුරට අගුලු දමා ඇති බැවින් එය වියදම් කළ හැක්කේ ඔවුන්ට පමණි. එය තවම ඔවුන් වෙත ළඟා වී නැත, එපමණයි. අවසන් කිරීමට ටෝකනය බෙදා ගන්න.",
  "wallet.pending.show_qr": "මෙම ටෝකනය QR කේතයක් ලෙස පෙන්වන්න",
  "wallet.pending.copy_again": "ටෝකනය නැවත පිටපත් කරන්න",
  "wallet.pending.share_again": "ටෝකනය නැවත බෙදා ගන්න",
  "wallet.pending.mark_delivered": "ලැබුණු ලෙස සලකුණු කරන්න",
  "wallet.pending.delivered": "ලැබිණි",
  "wallet.pending.reclaim_into": "මෙම ටෝකනය ඔබේ ශේෂයට ආපසු හිමිකර ගන්න",
  "wallet.activity.title": "ක්‍රියාකාරකම්",
  "wallet.activity.none": "තවම කිසිවක් නැත",
  "wallet.activity.none_hint":
    "ecash ඔබට අලුත්ද? එය ක්‍රියා කරන ආකාරය බැලීමට ඉහළ ඇති {help} තට්ටු කරන්න.",
  "wallet.activity.show_fewer": "ගෙවීම් අඩුවෙන් පෙන්වන්න",
  "wallet.activity.show_less": "අඩුවෙන් පෙන්වන්න",
  "wallet.activity.received_unconfirmed": "ලැබිණි, තහවුරු කර නැත",
  "wallet.activity.received": "ලැබිණි",
  "wallet.activity.receive_failed": "ලබා ගැනීම අසාර්ථකයි",
  "wallet.activity.reclaimed": "ආපසු හිමිකර ගන්නා ලදී",
  "wallet.activity.send_failed": "යැවීම අසාර්ථකයි",
  "wallet.activity.sent": "යවන ලදී",
  "wallet.activity.status_pending": "පොරොත්තුවෙන්",
  "wallet.activity.status_failed": "අසාර්ථකයි",
  "wallet.activity.status_reclaimed": "ආපසු හිමිකර ගන්නා ලදී",
  "wallet.activity.status_expired": "කල් ඉකුත්",
  "wallet.activity.ln_deposit": "Lightning මුදල් එක් කිරීම",
  "wallet.activity.ln_withdrawal": "Lightning වෙත මුදල් මාරු කිරීම",
  "wallet.activity.nutzap_received": "Nutzap ලැබිණි",
  "wallet.activity.nutzap_claiming": "Nutzap, හිමිකර ගනිමින්",
  "wallet.activity.spent_removed": "වියදම් කළ කාසි ඉවත් කරන ලදී",
  "wallet.activity.refreshed": "ටංකශාලාව සමඟ පරීක්ෂා කරන ලදී",
  "wallet.activity.refreshing": "ටංකශාලාව සමඟ පරීක්ෂා කරමින්",
  "wallet.activity.copy_refused": "ප්‍රතික්ෂේප වූ ටෝකනය පිටපත් කරන්න",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "මෙෂ් ක්‍රියාත්මක නැත",
  "wallet.mesh_offline_body":
    "මෙෂ් සේවාව ධාවනය නොවන බැවින්, ටෝකනය භාර දීමට කිසිවක් නැත. එය “ක්‍රියාකාරකම්” තුළ වෙන් කර පවතී.",
  "wallet.xfer.route_mesh": "මෙෂ් හරහා කෙලින්ම ඔවුන්ගේ උපාංගයට භාර දෙන ලදී.",
  "wallet.xfer.route_nostr":
    "ඔවුන් බ්ලූටූත් පරාසයෙන් පිටත සිටි බැවින්, එය ඒ වෙනුවට අන්තර්ජාලය හරහා ගියේය.",
  "wallet.xfer.route_courier":
    "දැනට ඔවුන් වෙත මාර්ගයක් නැත. එය වෙනත් උපාංග මඟින් රැගෙන ගොස්, එකක් ඔවුන් වෙත ළඟා වූ විට භාර දෙනු ඇත.",
  "wallet.xfer.route_queued":
    "ඔවුන් තවම ළඟා විය නොහැක. එය පෝලිමේ ඇති අතර ඔවුන් ළඟා විය හැකි වූ වහාම යවනු ලැබේ.",
  "wallet.xfer.route_too_large_airhop":
    "අන්තර්ජාලය හරහා හෝ පණිවිඩකරුවෙකු සමඟ යැවීමට එය ඉතා විශාලයි. ඔවුන් නැවත පරාසයට පැමිණි විට එය බ්ලූටූත් හරහා යවනු ලැබේ, නැතහොත් දැන්ම ඔවුන්ට ගෙවීමට “ක්‍රියාකාරකම්” තුළින් ටෝකනය බෙදා ගන්න.",
  "wallet.xfer.route_too_large":
    "ඔවුන් වෙත ඇති කිසිදු මාර්ගයකට එය ඉතා විශාලයි: මෙතරම් විශාල ටෝකනයක් ළඟා වන්නේ බ්ලූටූත් හරහා Airhop දුරකථනයකට පමණි. ඔවුන්ට ගෙවීමට “ක්‍රියාකාරකම්” තුළින් එය බෙදා ගන්න.",
  "wallet.xfer.mesh_offline_body":
    "මෙෂ් සේවාව ධාවනය නොවන බැවින්, ටෝකනය භාර දීමට ක්‍රමයක් නැත. කිසිවක් අඩු කර නැත.",
  "wallet.xfer.could_not_send": "යැවිය නොහැකි විය",
  "wallet.xfer.inexact_body":
    "ඔබේ කාසිවලින් අන්තර්ජාලය නොමැතිව හරියටම {amount} {unit} සෑදිය නොහැක. ඔබට සෑදිය හැකි කුඩාම ටෝකනය {spend} {unit} වන අතර, අමතර {extra} {unit} ආපසු ලබා ගැනීමට ක්‍රමයක් නොමැතිව ඔවුන්ට යයි.",
  "wallet.xfer.send_amount": "{amount} යවන්න",
  "wallet.xfer.mesh_offline": "මෙෂ් ක්‍රියාත්මක නැත",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "ඔවුන්ගේ යතුරට අගුලු දමා Nostr වෙත පළ කරන ලදී. ඔවුන් සබැඳිව සිටියත් නැතත් එය ඔවුන්ගේය.",
  "wallet.pay.rail_nutzap_dm":
    "ඔවුන්ගේ යතුරට අගුලු දමන ලදී. රිලේ එය භාර නොගත් බැවින්, එය ඒ වෙනුවට පණිවිඩයක් ලෙස ඔවුන් වෙත ගියේය.",
  "wallet.pay.rail_nutzap_undelivered":
    "ඔවුන්ගේ යතුරට අගුලු දමා ඇත, නමුත් තවම කිසිවකට එය රැගෙන යා නොහැකි විය. එය පෝලිමේ ඇති අතර, ටෝකනය “ක්‍රියාකාරකම්” තුළ ඇත.",
  "wallet.pay.final":
    "අගුලු දැමූ ගෙවීම් ආපසු හිමිකර ගත නොහැක: දැන් මෙම කාසි වියදම් කළ හැක්කේ ඔවුන්ගේ යතුරට පමණි.",
  "wallet.pay.reclaimable":
    "එය ලැබුණු බව ඔබ තහවුරු කරන තුරු “ක්‍රියාකාරකම්” තුළ ආපසු හිමිකර ගත හැකිව පවතී.",
  "wallet.pay.why_no_relay": "රිලේ සම්බන්ධයක් නොතිබූ බැවින් මේ ආකාරයෙන් යවන ලදී.",
  "wallet.pay.why_no_shared_mint":
    "ඔවුන් පිළිගන්නා කිසිදු ටංකශාලාවක ඔබට ප්‍රමාණවත් මුදලක් නොමැති බැවින් මේ ආකාරයෙන් යවන ලදී.",
  "wallet.pay.why_no_nutzap_info":
    "ලබන්නා nutzap තොරතුරු (NIP-61 kind 10019) පළ කර නොමැති බැවින් මේ ආකාරයෙන් යවන ලදී.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} {name} වෙත",
  "wallet.pay.thread_receipt": "ඔබ ඔවුන්ගේ යතුරට අගුලු දැමූ {amount} {unit} යවා ඇත.",
  "wallet.pay.title": "ecash යවන්න",
  "wallet.pay.to": "{name} වෙත",
  "wallet.pay.amount": "sats වලින් මුදල",
  "wallet.pay.memo": "සටහන (විකල්ප, පොදු)",
  "wallet.pay.send": "යවන්න",
  "wallet.pay.sending": "යවමින්…",
  "wallet.pay.action": "ecash යවන්න",
  "wallet.pay.confirm_title": "{amount} {unit} {name} වෙත යවන්නද?",
  "wallet.pay.confirm_final":
    "එය ඔවුන්ගේ යතුරට අගුලු දමා ඇත. යැවූ පසු, එය ආපසු ගත නොහැක.",
  "wallet.pay.confirm_reclaimable":
    "ඔවුන් එය හිමිකර ගන්නා තුරු ඔබට එය “ක්‍රියාකාරකම්” තුළින් ආපසු හිමිකර ගත හැක.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "කැමරා ප්‍රවේශය",
  "wallet.scan.camera_purpose": "ecash QR කේතයක් ස්කෑන් කිරීම",
  "wallet.scan.photo_label": "ඡායාරූප ප්‍රවේශය",
  "wallet.scan.photo_purpose": "රූපයකින් ecash QR කේතයක් කියවීම",
  "wallet.scan.no_token": "එම රූපයේ ecash ටෝකනයක් හමු නොවීය.",
  "wallet.scan.no_invoice": "එම රූපයේ Lightning ඉන්වොයිසියක් හමු නොවීය.",
  "wallet.scan.unreadable": "එම රූපය කියවිය නොහැකි විය.",
  "wallet.scan.camera_failed":
    "කැමරාව ආරම්භ කළ නොහැකි විය. වෙනත් කැමරා යෙදුම් වසා නැවත උත්සාහ කරන්න.",
  "wallet.scan.close": "ස්කෑනරය වසන්න",
  "wallet.scan.on_device":
    "එය මෙම උපාංගයේම කියවනු ලැබේ; කිසිවක් කොතැනකටවත් යවනු නොලැබේ.",
  "wallet.scan.aim_token": "ecash QR කේතයක් දෙසට කැමරාව හරවන්න.",
  "wallet.scan.aim_invoice": "Lightning ඉන්වොයිසි QR කේතයක් දෙසට කැමරාව හරවන්න.",
  "wallet.scan.title_token": "ecash ස්කෑන් කරන්න",
  "wallet.scan.title_invoice": "ඉන්වොයිසිය ස්කෑන් කරන්න",
  "wallet.scan.title_any": "QR කේතයක් ස්කෑන් කරන්න",
  "wallet.scan.aim_any": "ටෝකන, ඉන්වොයිසි හෝ npub QR කේතයක් දෙසට කැමරාව හරවන්න.",
  "wallet.scan.no_any": "එම රූපයේ ටෝකනයක්, ඉන්වොයිසියක් හෝ npub එකක් හමු නොවීය.",
  "wallet.scan.not_usable": "එම QR කේතය Airhop හට මෙහි භාවිත කළ හැකි එකක් නොවේ.",
  "wallet.scan.use_camera_a11y": "කැමරාවෙන් ස්කෑන් කරන්න",
  "wallet.scan.use_camera": "කැමරාව භාවිත කරන්න",
  "wallet.scan.pick_image_a11y": "සුරැකි රූපයකින් QR කේතයක් කියවන්න",
  "wallet.scan.pick_image": "ඡායාරූපවලින් තෝරන්න",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu යනු කුමක්ද?",
  "wallet.explain.intro":
    "Cashu යනු බිට්කොයින් සඳහා වූ ecash ක්‍රමයකි. ටෝකනයක් යනු එය සතු ඕනෑම අයෙකුට මුදල් වටිනාකමක් ඇති පෙළකි; කවුරු කුමක් වියදම් කළේදැයි ටංකශාලාවට දැනගත නොහැකි වන පරිදි ටංකශාලාව එය අන්ධව අත්සන් කරයි. ගිණුම් නැත, පිවිසුම් නැත. Airhop කිසි විටෙක ඔබේ මුදල් තබා නොගනී: ඔබේ කාසි පවතින්නේ මෙම දුරකථනයේය, ඒවා නිකුත් කරන්නේ ඔබ තෝරන ටංකශාලාය.",
  "wallet.explain.send": "යවන්න",
  "wallet.explain.send_desc":
    "මුදලක් ටෝකනයක් බවට පත් කරයි; ඔබට එය බ්ලූටූත් හරහා අසල සිටින අයෙකුට භාර දිය හැක, නැතහොත් පෙළ ලෙස බෙදා ගත හැක. අන්තර්ජාලය නොමැතිව ක්‍රියා කරයි. එය ළඟා වූ බව ඔබ තහවුරු කරන තුරු කාසි වෙන් කර පවතී.",
  "wallet.explain.receive": "ලබා ගන්න",
  "wallet.explain.receive_desc":
    "ටෝකනයක් එක් කිරීමට එය අලවන්න. අන්තර්ජාලය ඇති විට එය වහාම ටංකශාලාවේ හුවමාරු කෙරෙන අතර, එමඟින් එය ඔබේ බව සනාථ වේ. අන්තර්ජාලය නොමැති විට එය තහවුරු නොකළ ලෙස ගබඩා කර, ඔබ නැවත අන්තර්ජාලයට සම්බන්ධ වූ පසු ටංකශාලාව සමඟ ස්වයංක්‍රීයව තහවුරු කෙරේ.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Nostr අනන්‍යතාවකට ගෙවයි. ඔවුන් NIP-61 nutzap තොරතුරු පළ කරන්නේ නම්, ecash ඔවුන්ගේ යතුරට අගුලු දමනු ලබන බැවින් එය වියදම් කළ හැක්කේ ඔවුන්ට පමණි. එසේ නොමැති නම් එය සංකේතනය කළ සෘජු පණිවිඩයක් ලෙස යයි. අන්තර්ජාලය අවශ්‍යයි.",
  "wallet.explain.add_mint": "ටංකශාලාව එක් කරන්න",
  "wallet.explain.add_mint_desc":
    "ඔබේ ecash නිකුත් කරන සහ මුදා ගන්නා ටංකශාලාව සුරකින අතර, එයින් ලැබෙන ටෝකන අන්තර්ජාලය නොමැතිව සත්‍යාපනය කළ හැකි වන පරිදි එහි පොදු යතුරු ද සුරකියි. ඔබ එහි තබන ශේෂය භාර දීමට විශ්වාස කළ හැකි ටංකශාලාවක් තෝරන්න.",
  "wallet.explain.phrase": "ප්‍රතිසාධන වචන පෙළ",
  "wallet.explain.phrase_desc":
    "ඔබේ කාසි සාදා ඇත්තේ ආරම්භයේදී පසුම්බිය ජනනය කරන වචන දොළහකින් බැවින්, නව දුරකථනයකට ඔබේ ටංකශාලාවලින් ඒවා අත්සන් කළේ කුමන කාසිදැයි විමසා ශේෂය නැවත ගොඩනැගිය හැක. ඔබ ඒවා බලා ලියා තබන තුරු, ඒවා පවතින්නේ මෙම දුරකථනයේ පමණි.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "පසුම්බිය අගුලු දමා ඇත",
  "wallet.err.mint_unreachable": "ටංකශාලාවට ළඟා විය නොහැක",
  "wallet.err.tor_blocked": "Tor ක්‍රියාත්මක විට අවහිරයි",
  "wallet.err.insufficient": "ශේෂය ප්‍රමාණවත් නැත",
  "wallet.err.exact_amount": "එම නිශ්චිත මුදල යැවිය නොහැක",
  "wallet.err.no_mint": "ටංකශාලාවක් නැත",
  "wallet.err.mint_unsupported": "ටංකශාලාවට එය කළ නොහැක",
  "wallet.err.mint_refused": "ටංකශාලාව ප්‍රතික්ෂේප කළේය",
  "wallet.err.unreadable": "කියවිය නොහැකි ටෝකනය",
  "wallet.err.rejected": "ටෝකනය ප්‍රතික්ෂේප විය",
  "wallet.err.already_spent": "දැනටමත් වියදම් කර ඇත",
  "wallet.err.change_pending": "ගෙවා ඇත, ඉතිරි මුදල පොරොත්තුවෙන්",
  "wallet.svc.mint_unreachable": "ටංකශාලාවට ළඟා විය නොහැකි විය.",
  "wallet.svc.mint_http_error": "ටංකශාලාව දෝෂයකින් පිළිතුරු දුන්නේය (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS හි ටංකශාලා ඉල්ලීම් Tor හරහා නොයයි.",
  "wallet.svc.tor_ios_body":
    "iOS හි Tor ආවරණය කරන්නේ Nostr පමණක් බැවින්, මෙම ඉල්ලීම සාමාන්‍ය අන්තර්ජාලය හරහා ටංකශාලාවට ළඟා වී ඔබේ IP ලිපිනය මෙම ecash සමඟ ගැට ගසනු ඇත. සැකසීම් තුළ {setting} ක්‍රියාත්මක කරන්න, නැතහොත් මුලින් Tor ක්‍රියාවිරහිත කරන්න. මෙෂ් හරහා ecash යැවීම සහ ලබා ගැනීම තවමත් ක්‍රියා කරයි.",
  "wallet.svc.internet_off": "අන්තර්ජාලය ක්‍රියාවිරහිත බැවින් ටංකශාලාවට ළඟා විය නොහැක.",
  "wallet.svc.internet_off_body":
    "සැකසීම් තුළ {setting} ක්‍රියාත්මක කරන්න. අසල සිටින අය සමඟ ecash යැවීම සහ ලබා ගැනීම තවමත් ක්‍රියා කරයි.",
  "wallet.svc.keys_uncached": "මෙම ටංකශාලාවේ යතුරු මෙම උපාංගයේ සුරැකී නැත.",
  "wallet.svc.keys_uncached_body":
    "ඒවා ලබා ගැනීමට අන්තර්ජාලය ඇති විට එක් වරක් පසුම්බිය විවෘත කරන්න.",
  "wallet.svc.phrase_invalid": "එම ප්‍රතිසාධන වචන පෙළ වලංගු නොවේ.",
  "wallet.svc.phrase_invalid_body":
    "වැරදියට ටයිප් කළ හෝ මඟ හැරුණු වචනයක් තිබේදැයි පරීක්ෂා කරන්න. වචන පෙළෙහි ඇතුළත් පිරික්සුම් අගයක් ඇති බැවින්, එක් වැරදි වචනයක් නිසා මුළු වචන පෙළම වලංගු නොවේ.",
  "wallet.svc.phrase_unreadable":
    "ඔබේ ප්‍රතිසාධන වචන පෙළ මෙම දුරකථනයේ කියවිය නොහැකි විය.",
  "wallet.svc.phrase_unreadable_body":
    "කිසිවක් වෙනස් කර නැති අතර නව වචන පෙළක් සාදා නැත. දුරකථනය අගුලු හැරිය පසු නැවත උත්සාහ කරන්න. මේ අතරතුර ඔබේ ecash තවමත් ක්‍රියා කරයි.",
  "wallet.svc.need_mint": "මුලින් අවම වශයෙන් එක් ටංකශාලාවක් එක් කරන්න.",
  "wallet.svc.need_mint_body":
    "ප්‍රතිසාධනය ක්‍රියා කරන්නේ ඔබ වෙනුවෙන් අත්සන් කළේ කුමන කාසිදැයි ටංකශාලාවකින් විමසීමෙනි. එබැවින් විමසිය යුත්තේ කුමන ටංකශාලාවෙන්දැයි එය දැන සිටිය යුතුය.",
  "wallet.svc.restored": "ප්‍රතිසාධන වචන පෙළෙන් ප්‍රතිසාධනය කරන ලදී",
  "wallet.svc.storage_locked": "පසුම්බි ආචයනය අගුලු දමා ඇත.",
  "wallet.svc.storage_locked_body":
    "Airhop ඔබේ ecash සංකේතනය කළ ගොනුවක තබා ගන්නා අතර, එහි යතුර උපාංගයේ යතුරු දාමයේ ඇත. උපාංගය අගුලු හැර යෙදුම නැවත විවෘත කරන්න.",
  "wallet.svc.bad_url": "එය වලංගු URL එකක් නොවේ.",
  "wallet.svc.needs_https": "ටංකශාලා URL එකක් https:// වලින් ආරම්භ විය යුතුය.",
  "wallet.svc.refuse_http":
    "සාමාන්‍ය http හරහා ටංකශාලාවක් භාවිත කිරීම ප්‍රතික්ෂේප කෙරේ.",
  "wallet.svc.refuse_http_body":
    "ජාල මාර්ගයේ සිටින ඕනෑම අයෙකුට ඔබේ ecash කියවීමට හෝ වෙනස් කිරීමට හැකි වනු ඇත. https:// ටංකශාලාවක් භාවිත කරන්න.",
  "wallet.svc.mint_not_saved": "ටංකශාලාව සුරැකිය නොහැකි විය.",
  "wallet.svc.unreadable_token": "එය කියවිය හැකි Cashu ටෝකනයක් නොවේ.",
  "wallet.svc.unreadable_token_body":
    "ටෝකන ආරම්භ වන්නේ cashuA හෝ cashuB වලිනි. පිටපත් කරන විට කිසිවක් කැපී නොගියේදැයි පරීක්ෂා කරන්න.",
  "wallet.svc.keyset_unknown": "මෙම ටෝකනය එහි ටංකශාලාවේ නව යතුරු භාවිත කරයි.",
  "wallet.svc.keyset_unknown_body":
    "ඒවා ලබා ගැනීමට දැන් ටංකශාලාවට ළඟා විය නොහැක. කිසිවක් නැති වී නැත: ඔබ අන්තර්ජාලයට සම්බන්ධ වූ පසු එය නැවත ලබා ගන්න.",
  "wallet.svc.keyset_rotated": "ටංකශාලාව මේ දැන් තම යතුරු වෙනස් කළේය.",
  "wallet.svc.keyset_rotated_body":
    "කිසිවක් මාරු වීමට පෙර එය ඉල්ලීම ප්‍රතික්ෂේප කළ බැවින්, ඔබේ ශේෂය නොවෙනස්ව පවතී. මිනිත්තුවකින් නැවත උත්සාහ කරන්න.",
  "wallet.svc.wrong_mint": "මෙම ටෝකනය එහි සඳහන් ටංකශාලාව විසින් අත්සන් කර නැත.",
  "wallet.svc.wrong_mint_body":
    "අවම වශයෙන් එක් කාසියක අත්සන ටංකශාලාවේ යතුරු සමඟ නොගැළපේ. කිසිවක් එක් නොකෙරිණි.",
  "wallet.svc.unit_mismatch": "මෙම ටෝකනයේ කාසි එහි සඳහන් මුදල් ඒකකයෙන් නොවේ.",
  "wallet.svc.unit_mismatch_body":
    "එය {label} ලෙස සලකුණු කර ඇත, නමුත් එහි සමහර කාසි නිකුත් කර ඇත්තේ {actual} වලිනි. යවන්නාගෙන් නව ටෝකනයක් ඉල්ලන්න. කිසිවක් එක් නොකෙරිණි.",
  "wallet.svc.locked_other": "මෙම කාසි වෙනත් අයෙකුගේ පසුම්බියකට අගුලු දමා ඇත.",
  "wallet.svc.locked_other_body":
    "ඒවා හිමිකර ගත හැක්කේ ඒවා අගුලු දැමූ පුද්ගලයාට පමණි. කිසිවක් එක් නොකෙරිණි.",
  "wallet.svc.coins_refused":
    "ටංකශාලාව මෙම කාසි ප්‍රතික්ෂේප කළ බැවින්, ඒවා තවදුරටත් ගණන් නොගැනේ. ඔබට එය ආපසු යැවීමට අවශ්‍ය නම් ටෝකනය මෙහි තබා ඇත.",
  "wallet.svc.coins_unredeemable":
    "මෙම කාසි මෙම ටංකශාලාවේ මුදා ගත නොහැකි බැවින්, ඒවා තවදුරටත් ගණන් නොගැනේ. ඔබට එය ආපසු යැවීමට අවශ්‍ය නම් ටෝකනය මෙහි තබා ඇත.",
  "wallet.svc.reclaim_refused":
    "මෙම යැවීමේ කාසි ආපසු භාර ගැනීමට ටංකශාලාව එකඟ නොවූ බැවින්, ඒවා තවදුරටත් ගණන් නොගැනේ. පිටපත් කිරීම සඳහා ඒවායේ ටෝකනය මෙහි තබා ඇත.",
  "wallet.svc.locked_ours_offline": "මෙම ගෙවීම ඔබේ පසුම්බියට අගුලු දමා ඇත.",
  "wallet.svc.locked_ours_offline_body":
    "ඔබ අන්තර්ජාලයට සම්බන්ධ වූ පසු එය හිමිකර ගන්න. මේ අතරතුර වෙන කිසිවෙකුට එය ගත නොහැක.",
  "wallet.svc.offline_cap":
    "අන්තර්ජාලය නොමැතිව, තහවුරු නොකළ ecash එක් ටංකශාලාවකට {limit} දක්වා සීමා වේ.",
  "wallet.svc.offline_unchecked": "මෙම ecash අන්තර්ජාලය නොමැතිව පරීක්ෂා කළ නොහැක.",
  "wallet.svc.claim_online_body":
    "ටංකශාලාවට එය තහවුරු කළ හැකි වන පරිදි, ඔබ අන්තර්ජාලයට සම්බන්ධ වූ පසු මෙය හිමිකර ගන්න.",
  "wallet.svc.already_spent": "මෙම ecash දැනටමත් වියදම් කර ඇත.",
  "wallet.svc.already_spent_body":
    "මෙම ටෝකනය යැවූ අය එය පළමුව මුදා ගෙන ඇත, නැතහොත් එම ටෝකනයම වෙනත් අයෙකුට ද යවා ඇත.",
  "wallet.svc.amount_positive": "ශුන්‍යයට වඩා වැඩි මුදලක් ඇතුළත් කරන්න.",
  "wallet.svc.coins_raced": "එම කාසි මේ දැන් වෙනත් ගෙවීමකට භාවිත කරන ලදී.",
  "wallet.svc.coins_raced_body":
    "කිසිවක් අඩු කර නැත. නැවත උත්සාහ කරන්න, පසුම්බිය වෙනත් කාසි කට්ටලයක් තෝරා ගනු ඇත.",
  "wallet.svc.no_ecash": "තවම ecash නැත.",
  "wallet.svc.no_ecash_body":
    "ටංකශාලාවක් එක් කර Lightning හරහා මුදල් එක් කරන්න, නැතහොත් යමෙකුගෙන් ටෝකනයක් ලබා ගන්න.",
  "wallet.svc.split_across_mints": "ඔබේ ශේෂය ටංකශාලා කිහිපයක් අතර බෙදී ඇත.",
  "wallet.svc.mint_says_spent":
    "මෙම ecash දැනටමත් වියදම් කර ඇති බව ටංකශාලාව වාර්තා කළේය.",
  "wallet.svc.issue_against_invoice": "Lightning ඉන්වොයිසියක් මත ecash නිකුත් කිරීමට",
  "wallet.svc.pay_invoice": "Lightning ඉන්වොයිසියක් ගෙවීමට",
  "wallet.svc.unknown_deposit": "නොදන්නා මුදල් එක් කිරීමකි.",
  "wallet.svc.invoice_expired_before": "ඉන්වොයිසිය ගෙවීමට පෙර කල් ඉකුත් විය.",
  "wallet.svc.invoice_expired": "එම ඉන්වොයිසිය කල් ඉකුත් විය.",
  "wallet.svc.invoice_unpaid": "ඉන්වොයිසිය තවම ගෙවා නැත.",
  "wallet.svc.payment_unknown_after":
    "{reason} ගෙවීමේ තත්ත්වය නොදනී; ඊළඟ නැවුම් කිරීමේදී නැවත පරීක්ෂා කෙරේ.",
  "wallet.svc.melt_change_pending": "ඔබේ ඉන්වොයිසිය ගෙවන ලදී.",
  "wallet.svc.melt_change_pending_body":
    "භාවිත නොකළ මාර්ග ගාස්තුව ටංකශාලාව තවම ආපසු ලබා දී නැත. එය ඊළඟ නැවුම් කිරීමේදී ස්වයංක්‍රීයව හිමිකර ගන්නා අතර, මේ අතරතුර කිසිවක් නැති නොවේ.",
  "wallet.svc.mint_did_not_pay":
    "ටංකශාලාව මෙම ඉන්වොයිසිය ගෙවූයේ නැත. ඔබේ ශේෂය නොවෙනස්ව පවතී.",
  "wallet.svc.not_an_invoice": "එය Lightning ඉන්වොයිසියක් නොවේ.",
  "wallet.svc.not_an_invoice_body": "lnbc වලින් ආරම්භ වන bolt11 ඉන්වොයිසියක් අලවන්න.",
  "wallet.svc.insufficient_for_invoice": "මෙම ඉන්වොයිසිය සඳහා ශේෂය ප්‍රමාණවත් නැත.",
  "wallet.svc.coins_raced_invoice_body":
    "කිසිවක් අඩු කර නැති අතර ඉන්වොයිසිය ගෙවා නැත. නැවත උත්සාහ කරන්න.",
  "wallet.svc.same_mint": "වෙනත් ගමනාන්ත ටංකශාලාවක් තෝරන්න.",
  "wallet.svc.same_mint_body":
    "මූලාශ්‍රය සහ ගමනාන්තය එකම ටංකශාලාව වන බැවින්, ගෙන යාමට කිසිවක් නැත.",
  "wallet.svc.quote_failed_retried":
    "මිල ලබා ගැනීම අසාර්ථකයි, ඒකාබද්ධ කිරීම නැවත උත්සාහ කරන ලදී",
  "wallet.svc.amount_unfit_retried":
    "මුදල නොගැළපුණි, ඒකාබද්ධ කිරීම නැවත උත්සාහ කරන ලදී",
  "wallet.svc.cannot_size": "මෙම මාරුවේ ප්‍රමාණය තීරණය කළ නොහැකි විය.",
  "wallet.svc.insufficient_at_mint": "{mint} හි ශේෂය ප්‍රමාණවත් නැත.",
  "wallet.svc.inexact_title":
    "ඔබේ කාසිවලින් අන්තර්ජාලය නොමැතිව හරියටම {amount} {unit} සෑදිය නොහැක.",
  "wallet.svc.inexact_detail":
    "ඔබට යැවිය හැකි කුඩාම ටෝකනය {spend} {unit} වේ. අන්තර්ජාලය නොමැතිව ඉතිරි මුදලක් ලැබෙන්නේ නැති බැවින්, අමතර {extra} {unit} ලබන්නාට යයි.",
  "wallet.svc.spend_changed":
    "මෙම යැවීමට දැන් {spend} {unit} ගත වේ, එය ඔබ එකඟ වූවාට වඩා වැඩිය.",
  "wallet.svc.spend_changed_body":
    "ඔබ තීරණය කරමින් සිටියදී ඔබේ කාසි වෙනස් විය. කිසිවක් යවා නැත. නව මුදල බැලීමට නැවත උත්සාහ කරන්න.",
  "wallet.svc.no_single_mint":
    "කිසිදු එක් ටංකශාලාවක {amount} {unit} නැත. විවිධ ටංකශාලාවල ecash එක් ටෝකනයකට ඒකාබද්ධ කළ නොහැක: මුලින් එක් ටංකශාලාවක ඒකාබද්ධ කරන්න, නැතහොත් වෙන් වෙන් මුදල් ලෙස යවන්න.",
  "wallet.svc.have_tried_send":
    "ඔබ සතුව {total} {unit} ඇති අතර, ඔබ {amount} යැවීමට උත්සාහ කළේය.",
  "wallet.svc.invoice_needs":
    "මෙම ඉන්වොයිසියට මාර්ග සංචිතය ද ඇතුළුව {total} {unit} අවශ්‍ය වන අතර, ඔබ සතුව {balance} ඇත.",
  "wallet.svc.nothing_to_move": "{mint} හි ගෙන යාමට {unit} නැත.",
  "wallet.svc.consolidate_memo": "{mint} වෙතින් ඒකාබද්ධ කිරීම",
  "wallet.svc.cannot_size_detail":
    "Lightning මාර්ග ගාස්තුවලින් පසු, {from} හට {to} වෙත ප්‍රයෝජනවත් මුදලක් ගෙන යා නොහැක. ඒ වෙනුවට නිශ්චිත කුඩා මුදලක් ගෙන යාමට උත්සාහ කරන්න.",
  "wallet.svc.mint_cannot": "{mint} හට {action} නොහැක.",
  "wallet.svc.no_nut": "ටංකශාලාව NUT-{nut} සඳහා සහාය දක්වන බව ප්‍රකාශ නොකරයි.",
  "wallet.svc.unknown_mint": "එම ගෙවීමේ සඳහන් වන්නේ ඔබ භාවිත නොකරන ටංකශාලාවකි.",
  "wallet.svc.unknown_mint_body":
    "ඔබ එය විශ්වාස කරන්නේ නම්, මුලින් ඔබම ටංකශාලාව එක් කරන්න; ඔබ තෝරා නොගත් ටංකශාලාවකින් කිසිවක් මුදා නොගැනේ.",
  "wallet.svc.locked_undelivered":
    "ඔවුන්ගේ යතුරට අගුලු දමා ඇත, නමුත් තවම භාර දී නැත. එය සම්පූර්ණ කිරීමට මෙම ගනුදෙනුවෙන් ටෝකනය බෙදා ගන්න.",
  "wallet.svc.swap_lost":
    "ටංකශාලාව කිසි විටෙක මෙම හුවමාරුව සම්පූර්ණ නොකළ බැවින්, ඒ සඳහා කිසිවක් නිකුත් කර නැත.",
  "wallet.svc.mint_lost":
    "ටංකශාලාව මෙම මුදල් එක් කිරීම නිකුත් කළ නමුත්, එහි කාසි නැවත ගොඩනැගිය නොහැකි විය. ඔබේ ප්‍රතිසාධන වචන පෙළෙන් ප්‍රතිසාධනය කිරීමෙන් ඒවා ආපසු ලැබේ.",
  "wallet.svc.swap_unreadable":
    "මෙම හුවමාරුව සුරැකී ඇත්තේ මෙම අනුවාදයට නැවත සිදු කළ නොහැකි ආකාරයකිනි.",
  "wallet.svc.lock_in_doubt": "මෙම ගෙවීම සාර්ථක වූයේද නැද්ද යන්න නිශ්චිත නැත.",
  "wallet.svc.lock_in_doubt_body":
    "වෙන කිසිවක් යවා නැත. ටංකශාලාව ප්‍රතිඵලය තහවුරු කරන තුරු කාසි රඳවා තබා ඇත. එය සාර්ථක වූයේ නම්, ඔබට භාර දීම සඳහා අගුලු දැමූ ටෝකනය “ක්‍රියාකාරකම්” තුළ දිස් වේ. එසේ නොවේ නම්, කාසි ආපසු එයි.",
  "wallet.svc.send_spent_by_swap":
    "මෙම ටෝකනය හිමිකර ගැනීමට පෙර මෙම කාසි නැවත ඔබේ පසුම්බියට හුවමාරු කළ බැවින්, එය තවදුරටත් හිමිකර ගත නොහැක. එහි වටිනාකම ඔබේ ශේෂයේ ඇත.",
  "wallet.svc.payment_in_doubt_body":
    "ටංකශාලාව ප්‍රතිඵලය තහවුරු කරන තුරු කාසි රඳවා තබා ඇති අතර, එය ඊළඟ නැවුම් කිරීමේදී නැවත පරීක්ෂා කෙරේ. එතෙක් මෙම ඉන්වොයිසිය නැවත නොගෙවන්න.",
  "wallet.svc.mint_removed":
    "ඔබ මෙම ටංකශාලාව ඉවත් කළ බැවින්, මෙය තවදුරටත් නිරීක්ෂණය නොකෙරේ.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR මඟින් සත්‍යාපිත",
  "contacts.qr.keys_unverified": "යතුරු ලැබිණි, සත්‍යාපනය කර නැත",
  "contacts.qr.not_verified": "තවම සත්‍යාපනය කර නැත",
  "contacts.qr.message": "පණිවිඩයක් යවන්න",
  "contacts.qr.add": "සම්බන්ධතාව එක් කරන්න",
  "contacts.qr.scan_title": "QR කේතය ස්කෑන් කරන්න",
  "contacts.qr.aim": "ඔබේ කැමරාව ඔවුන්ගේ QR කේතය දෙසට හරවන්න",
  "contacts.qr.add_desc": "මෙෂ් හරහා අසල නොමැති අයෙකු වෙත ළඟා වන්න.",
  "contacts.qr.peer_id_hint":
    "පුද්ගල හැඳුනුමක් අක්ෂර 16කි. සම්බන්ධතා කේතයක් airhop: වලින් ආරම්භ වේ.",
  "contacts.qr.or_scan": "නැතහොත් ඔවුන්ගේ QR ස්කෑන් කරන්න",
  "contacts.qr.trust_note":
    "ඔවුන්ගේ යතුර සත්‍යාපනය කරන්නේ ඔබේ කැමරාවෙන් ස්කෑන් කරන QR එකක් පමණි. අලවන ලද කේතයක ඔවුන්ගේ යතුරු අඩංගු වුවද, එය ඔවුන්ගෙන් පැමිණි බවට සාක්ෂියක් නැත.",
  "contacts.qr.peer_id": "පුද්ගල හැඳුනුම හෝ සම්බන්ධතා කේතය",
  "contacts.qr.peer_id_placeholder": "හැඳුනුමක් හෝ සම්බන්ධතා කේතයක් අලවන්න",
  "contacts.qr.scan_camera_a11y": "කැමරාවෙන් QR කේතය ස්කෑන් කරන්න",
  "contacts.qr.scan_camera_desc": "ඔබේ කැමරාව භාවිත කරන්න",
  "contacts.qr.upload_a11y": "ගැලරියෙන් QR රූපය උඩුගත කරන්න",
  "contacts.qr.upload": "ගැලරියෙන් උඩුගත කරන්න",
  "contacts.qr.upload_desc": "සුරැකි QR රූපයක් තෝරන්න",
  "contacts.qr.scan_a11y": "QR කේතයක් ස්කෑන් කර සම්බන්ධතාව එක් කරන්න",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "අක්ෂර 16ක පුද්ගල හැඳුනුමක්, airhop://peer/… සබැඳියක් හෝ සම්බන්ධතා කේතයක් අලවන්න.",
  "contacts.scan.camera_label": "කැමරා ප්‍රවේශය",
  "contacts.scan.camera_purpose": "සම්බන්ධතාවක QR කේතය ස්කෑන් කිරීම",
  "contacts.scan.camera_needed":
    "ස්කෑන් කිරීමට කැමරා ප්‍රවේශය අවශ්‍යයි. ඔබට තවමත් පුද්ගල හැඳුනුම මඟින් එක් කළ හැක.",
  "contacts.scan.camera_failed":
    "කැමරාව ආරම්භ කළ නොහැකි විය. වෙනත් කැමරා යෙදුම් වසා නැවත උත්සාහ කරන්න.",
  "contacts.scan.photo_label": "ඡායාරූප ප්‍රවේශය",
  "contacts.scan.photo_purpose": "ඔබ සුරැකි QR කේතයක් ස්කෑන් කිරීම",
  "contacts.scan.photo_needed":
    "රූපයක් තේරීමට ඡායාරූප ප්‍රවේශය අවශ්‍යයි. ඔබට තවමත් පුද්ගල හැඳුනුම මඟින් එක් කළ හැක.",
  "contacts.scan.no_qr": "එම රූපයේ Airhop QR කේතයක් හමු නොවීය.",
  "contacts.scan.unreadable": "එම රූපයෙන් QR කේතයක් කියවිය නොහැකි විය.",
  "contacts.scan.bitchat_expired":
    "එම bitchat කේතය කල් ඉකුත් වී ඇත. ඔවුන්ගේ QR නැවත විවෘත කරන ලෙස ඔවුන්ගෙන් ඉල්ලන්න.",
  "contacts.scan.tampered":
    "මෙම QR කේතය වලංගු නොවේ: එහි යතුරු නිවැරදි නොවේ. එය අනවසරයෙන් වෙනස් කර තිබිය හැක.",
  "contacts.scan.key_conflict":
    "ඔබ සතුව ඔවුන් සඳහා දැනටමත් වෙනත් යතුරක් ඇති බැවින්, කිසිවක් වෙනස් නොවීය. එය ප්‍රතිස්ථාපනය කිරීමට ඔවුන් හමු වූ විට ඔවුන්ගේ කේතය ස්කෑන් කරන්න.",
  "contacts.scan.already_added": "දැනටමත් ඔබේ සම්බන්ධතාවල ඇත",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "කැමරා ප්‍රවේශය සඳහා පොරොත්තුවෙන්…",
  "contacts.verify.camera_off": "කැමරාව ක්‍රියාවිරහිතයි",
  "contacts.verify.open_settings": "සැකසීම් විවෘත කරන්න",
  "contacts.verify.verified": "සත්‍යාපිත",
  "contacts.verify.different": "වෙනත් සම්බන්ධතාවක්",
  "contacts.verify.scan_again": "නැවත ස්කෑන් කරන්න",
  "contacts.verify.failed": "සත්‍යාපනය කළ නොහැකි විය",
  "contacts.verify.done": "නිමයි",
  "contacts.verify.title": "{name} සත්‍යාපනය කරන්න",
  "contacts.verify.aim": "ඔබේ කැමරාව ඔවුන්ගේ QR කේතය දෙසට හරවන්න",
  "contacts.verify.camera_off_body":
    "QR මඟින් සත්‍යාපනය කිරීමට සැකසීම් තුළ කැමරා ප්‍රවේශය ක්‍රියාත්මක කරන්න.",
  "contacts.verify.match_body":
    "{name} ගේ යතුර ගැළපේ. ඔබට මෙම සම්බන්ධතාව විශ්වාස කළ හැක.",
  "contacts.verify.different_body":
    "මෙම QR වෙනත් අයෙකුට අයත්‍ය. ඔවුන්ගේම කේතය පෙන්වන ලෙස {name} වෙතින් ඉල්ලන්න.",
  "contacts.verify.tampered_body":
    "මෙම QR අනවසරයෙන් වෙනස් කර ඇති බව පෙනේ: එහි යතුරු නිවැරදි නොවේ.",
  "contacts.verify.choose_title": "ඔබ පරීක්ෂා කරන්නේ කෙසේද?",
  "contacts.verify.choose_body":
    "මෙම දුරකථනයේ ඇති යතුරු ඇත්තටම {name} සතු බව ක්‍රම දෙකම තහවුරු කරයි.",
  "contacts.verify.method_scan": "ඔවුන්ගේ කේතය ස්කෑන් කරන්න",
  "contacts.verify.method_scan_sub": "ඔවුන් ඔබ සමඟ මෙහි සිටී",
  "contacts.verify.method_compare": "කේතයක් සසඳන්න",
  "contacts.verify.method_compare_sub": "ඇමතුමකදී එය එකිනෙකාට කියවන්න",
  "contacts.verify.no_keys":
    "තවම මෙම සම්බන්ධතාව සඳහා යතුරු නැත. ඔවුන්ට පණිවිඩයක් යවන්න, නැතහොත් හමු වූ විට ඔවුන්ගේ කේතය ස්කෑන් කරන්න.",
  "contacts.verify.compare_title": "මේවා එකිනෙකාට කියවන්න",
  "contacts.verify.compare_body":
    "ඔවුන්ගේ දුරකථනයේ පරීක්ෂා කිරීම සඳහා ඔබේ කේතය {name} වෙත කියවන්න. ඉන්පසු ඔවුන් කියවන කේතය මෙහි ඇති ඔවුන්ගේ කේතය සමඟ පරීක්ෂා කරන්න. ඔබ දෙදෙනාම තම තමන්ගේ දුරකථනයේ අනෙකා සත්‍යාපිත ලෙස සලකුණු කරයි. bitchat එවැනි වචන නොපෙන්වන බැවින්, ඒ වෙනුවට ඔවුන්ගේ කේතය ස්කෑන් කරන්න.",
  "contacts.verify.your_code": "ඔබේ කේතය",
  "contacts.verify.their_code": "ඔවුන්ගේ කේතය",
  "contacts.verify.codes_match": "ඔවුන්ගේ කේතය ගැළපේ",
  "contacts.verify.codes_differ": "ඔවුන්ගේ කේතය නොගැළපේ",
  "contacts.verify.codes_differ_body":
    "මෙම දුරකථනයේ ඇති යතුරු {name} සතු නොවිය හැක. මෙම කතාබහ විශ්වාස කිරීමට පෙර, ඔවුන් හමු වී ඔවුන්ගේ කේතය ස්කෑන් කරන්න.",
  "contacts.verify.compared_body":
    "{name} කියවූ කේතය ගැළපෙන බැවින්, ඔවුන් මෙම දුරකථනයේ සත්‍යාපිතයි. ඔවුන් ඔවුන්ගේ දුරකථනයේ ඔබ සත්‍යාපිත ලෙස සලකුණු කරයි.",

  // ---- Settings: shared chrome ----
  "settings.back": "ආපසු යන්න",
  "settings.opens_externally": "{label}, යෙදුමෙන් පිටත විවෘත වේ",
  "settings.share_peer_id": "ඔබේ පුද්ගල හැඳුනුම බෙදා ගන්න",
  "settings.share_id_short": "හැඳුනුම බෙදා ගන්න",
  "settings.share_app": "Airhop යෙදුම බෙදා ගන්න",
  "settings.share_app_short": "යෙදුම බෙදා ගන්න",
  "settings.share_app_dialog": "Airhop ලබා ගන්න",
  "settings.share_app_unsupported": "මෙම ස්ථාපනය බෙදා ගත නොහැක",
  "settings.share_app_unsupported_body":
    "Airhop හි මෙම පිටපත කොටස් කිහිපයකින් ස්ථාපනය කර ඇති බැවින් එක් ගොනුවක් ලෙස බෙදා ගත නොහැක. ඒ වෙනුවට GitHub Releases වෙතින් තනි ගොනු අනුවාදය බාගන්න.",
  "settings.peer_id_sheet.title": "ඔබේ පුද්ගල හැඳුනුම",
  "settings.peer_id_sheet.copy": "පුද්ගල හැඳුනුම පිටපත් කරන්න",
  "settings.peer_id_sheet.note":
    "මෙය ක්‍රියා කරන්නේ ඔබ දෙදෙනාම බ්ලූටූත් පරාසය තුළ සිටින විට පමණි. ඕනෑම තැනක සිට යමෙකුට ඔබට පණිවිඩ යැවීමට ඉඩ දීමට, ඒ වෙනුවට ඔබේ QR කේතය බෙදා ගන්න.",

  // ---- Settings: search ----
  "settings.search.placeholder": "සැකසීම් සොයන්න…",
  "settings.search.a11y": "සැකසීම් සොයන්න",
  "settings.search.close": "සෙවීම වසන්න",
  "settings.search.clear": "සෙවීම හිස් කරන්න",
  "settings.search.hint": "සැකසීමක් කොතැනක තිබුණත්, එහි නමින් එය සොයා ගන්න.",
  "settings.search.no_results": "“{query}” සමඟ ගැළපෙන සැකසීම් නැත",

  // ---- Settings: hub rows ----
  "settings.section.general": "සාමාන්‍ය",
  "settings.section.general_desc":
    "විකල්ප විශේෂාංග, යැවීම අහෝසි කිරීම, මාධ්‍ය, යළි සැකසීම",
  "settings.section.privacy": "පෞද්ගලිකත්වය සහ ආරක්ෂාව",
  "settings.section.privacy_desc": "යෙදුම් අගුල, දැනුම්දීම්, අවහිර කළ අය",
  "settings.section.network": "ජාලය සහ රිලේ",
  "settings.section.network_desc": "අන්තර්ජාල විකල්පය, Nostr රිලේ, bitchat අනුකූලතාව",
  "settings.section.storage": "ආචයනය සහ දත්ත",
  "settings.section.storage_desc": "භාවිතය සහ හැඹිලිය",
  "settings.section.permissions": "අවසර",
  "settings.section.permissions_desc":
    "බ්ලූටූත්, ස්ථානය, දැනුම්දීම්, කැමරාව, මයික්‍රොෆෝනය",
  "settings.section.diagnostics": "තාක්ෂණික තොරතුරු",
  "settings.section.diagnostics_desc": "සම්බන්ධයේ තත්ත්වය සහ අසල උපාංග",
  "settings.section.appearance": "පෙනුම",
  "settings.section.appearance_desc": "තේමාව සහ භාෂාව",
  "settings.section.help": "උදව් සහ ප්‍රතිපෝෂණ",
  "settings.section.help_desc":
    "අප හා සම්බන්ධ වන්න, දෝෂයක් වාර්තා කරන්න, හෝ නිතර අසන ප්‍රශ්න කියවන්න",
  "settings.section.support": "සහාය",
  "settings.section.support_desc": "සංවර්ධනය සක්‍රියව පවත්වා ගැනීමට උදව් කරන්න",
  "settings.section.about": "යෙදුම පිළිබඳ",
  "settings.section.about_desc": "අනුවාදය, වෙනස්කම් ලැයිස්තුව සහ මූලාශ්‍ර කේතය",

  // ---- Settings: group headings ----
  "settings.group.messages": "පණිවිඩ",
  "settings.group.media": "මාධ්‍ය",
  "settings.group.reset": "යළි සැකසීම",
  "settings.group.always_on": "සැමවිටම ක්‍රියාත්මකයි",
  "settings.group.lock": "යෙදුම් අගුල",
  "settings.group.notifications": "දැනුම්දීම්",
  "settings.group.blocked": "අවහිර කළ අය",
  "settings.group.internet": "අන්තර්ජාලය",
  "settings.group.local": "ප්‍රාදේශීය",
  "settings.group.transports": "සම්ප්‍රේෂණ ක්‍රම",
  "settings.group.nearby": "අසල",
  "settings.group.sync": "සමමුහුර්තකරණය",
  "settings.group.theme": "තේමාව",
  "settings.group.language": "භාෂාව",

  // ---- Settings: general ----
  "settings.general.undo": "යැවීම අහෝසි කිරීම",
  "settings.general.undo_a11y": "යැවීම අහෝසි කිරීම: {value}",
  "settings.general.quality_a11y": "උඩුගත කිරීමේ ගුණත්වය {value} ලෙස සකසන්න",
  "settings.general.undo_desc":
    "යැවූ පණිවිඩයක් පිටතට යාමට පෙර ඔබට එය ආපසු ගත හැකි වන පරිදි මොහොතකට රඳවා තබයි",
  "settings.general.undo_off_desc": "වහාම යවයි, අහෝසි කිරීමක් නැත",
  "settings.general.undo_2": "තත්පර 2",
  "settings.general.undo_2_desc": "එය ආපසු ගැනීමට ඉක්මන් අවස්ථාවක්",
  "settings.general.undo_10": "තත්පර 10",
  "settings.general.undo_10_desc": "දීර්ඝතම කාලය",
  "settings.general.quality": "උඩුගත කිරීමේ ගුණත්වය",
  "settings.general.quality_desc":
    "ඔබේ කැමරාවෙන් හෝ පුස්තකාලයෙන් යවන ඡායාරූපවලට අදාළ වේ. කෙසේ වුවත් සෑම ඡායාරූපයක්ම මෙෂ් ජාලයට ගැළපෙන සේ සකසනු ලැබේ.",
  "settings.general.quality_low": "අඩු",
  "settings.general.quality_low_desc": "කුඩාම ඡායාරූප, යැවීමට ඉක්මන්ම",
  "settings.general.quality_medium": "මධ්‍යම",
  "settings.general.quality_medium_desc": "විස්තර සහ වේගය අතර සමබරතාව",
  "settings.general.quality_high": "ඉහළ",
  "settings.general.quality_high_desc": "වැඩිම විස්තර රඳවා ගනී",
  "settings.general.show_media": "මාධ්‍ය ස්වයංක්‍රීයව පෙන්වීම",
  "settings.general.show_media_desc":
    "ඡායාරූප සහ වීඩියෝ කතාබහේ දිස් වේ, නැතහොත් තට්ටු කරන තුරු සැඟවී පවතී",
  "settings.general.spam_filter": "ස්පෑම් පෙරහන",
  "settings.general.spam_filter_desc":
    "ඉතා වේගයෙන් පළ කරන, එකම දේ නැවත නැවත කියන හෝ සබැඳි අධික ලෙස යවන අයගේ පොදු පණිවිඩ සඟවයි. පෞද්ගලික පණිවිඩ කිසිවිටෙක පෙරීමට ලක් නොවේ.",
  "settings.general.reset": "සැකසීම් යළි සකසන්න",
  "settings.general.media_retention": "මාධ්‍ය තබා ගන්නා කාලය",
  "settings.general.media_retention_desc":
    "තෝරාගත් කාලයෙන් පසු ඡායාරූප, වීඩියෝ, හඬ සටහන් සහ ගොනු මකා දමනු ලැබේ",
  "settings.general.media_retention_sheet":
    "මාධ්‍ය මෙම උපාංගයේ කොපමණ කාලයක් රැඳේද යන්න තෝරන්න. මකා දැමූ මාධ්‍ය නැවත ලබා ගත නොහැක.",
  "settings.general.retention_7_desc":
    "ඉතිරි වන්නේ අවම දේය. දුරකථනයම අවදානම නම් හොඳම විකල්පයයි.",
  "settings.general.retention_14_desc":
    "සංඥා නොමැතිව සතියක් හෝ දෙකක් ගත කිරීමට මැද මාවතක්.",
  "settings.general.retention_30_desc":
    "සංවාද වැඩිම කාලයක් කියවිය හැකි ලෙස තබන අතර, උපාංගයේ වැඩිම දේ රඳවා තබයි.",
  "settings.general.message_retention": "අතුරුදහන් වන පණිවිඩ",
  "settings.general.message_retention_default": "නව කතාබස් සඳහා පෙරනිමි කාල සීමාව",
  "settings.general.message_retention_default_desc":
    "නව සෘජු පණිවිඩ සඳහා, සහ මෙම දුරකථනයේ කාමර, නාලිකා සහ කණ්ඩායම් සඳහා",
  "settings.general.message_retention_default_sheet":
    "නව සෘජු පණිවිඩ මෙම කාල සීමාවෙන් ආරම්භ වන අතර, දෙදෙනාගෙන් ඕනෑම අයෙකුට කතාබහ තුළ එය වෙනස් කළ හැක. කාමර, නාලිකා සහ කණ්ඩායම් එය අනුගමනය කරන්නේ මෙම දුරකථනයේ පමණක් වන අතර, එක් එක් පණිවිඩය ලැබුණු වේලාවේ සිට ගණන් කෙරේ. තිර රූ ගැනීම වැළැක්විය නොහැකි අතර, සෘජු පණිවිඩයකින් ඔබට එවන ගෙවීම් ඔබ ඒවා හිමිකර ගන්නා තුරු රැඳේ.",
  "settings.general.message_retention_off_desc":
    "ඔබ කතාබහ හිස් කරන තුරු හෝ එයින් ඉවත් වන තුරු පණිවිඩ රැඳේ",
  "settings.general.message_retention_1_desc":
    "ඉතිරි වන්නේ අවම දේය, දුරකථනයම අවදානම නම්",
  "settings.general.message_retention_7_desc":
    "කියවා අවසන් කිරීමට සතියක්, පසුව මැකී යයි",
  "settings.general.message_retention_30_desc":
    "සංවාද වැඩිම කාලයක් කියවිය හැකි ලෙස තබයි",
  "settings.general.message_retention_confirm_title": "පැරණි පණිවිඩ මකන්නද?",
  "settings.general.message_retention_confirm_1":
    "කාමර, නාලිකා, කණ්ඩායම් සහ ස්ථාන නාලිකාවකින් ආරම්භ කළ කතාබස්වල දින 1කට වඩා පැරණි පණිවිඩ, ඒවායේ මාධ්‍ය සමඟ, දැන් මෙම දුරකථනයෙන් මකා දමනු ලැබේ. අනෙකුත් සෘජු පණිවිඩ ඒවායේම කාල සීමා රඳවා ගනී. මෙය අහෝසි කළ නොහැක.",
  "settings.general.message_retention_confirm_7":
    "කාමර, නාලිකා, කණ්ඩායම් සහ ස්ථාන නාලිකාවකින් ආරම්භ කළ කතාබස්වල දින 7කට වඩා පැරණි පණිවිඩ, ඒවායේ මාධ්‍ය සමඟ, දැන් මෙම දුරකථනයෙන් මකා දමනු ලැබේ. අනෙකුත් සෘජු පණිවිඩ ඒවායේම කාල සීමා රඳවා ගනී. මෙය අහෝසි කළ නොහැක.",
  "settings.general.message_retention_confirm_30":
    "කාමර, නාලිකා, කණ්ඩායම් සහ ස්ථාන නාලිකාවකින් ආරම්භ කළ කතාබස්වල දින 30කට වඩා පැරණි පණිවිඩ, ඒවායේ මාධ්‍ය සමඟ, දැන් මෙම දුරකථනයෙන් මකා දමනු ලැබේ. අනෙකුත් සෘජු පණිවිඩ ඒවායේම කාල සීමා රඳවා ගනී. මෙය අහෝසි කළ නොහැක.",
  "settings.general.reset_desc":
    "ඔබේ අනන්‍යතාව, පණිවිඩ, සම්බන්ධතා සහ පසුම්බිය නොවෙනස්ව තබමින්, මනාපයන් ඒවායේ පෙරනිමි අගයන්ට නැවත සකසයි",
  "settings.general.reset_title": "සැකසීම් යළි සකසන්නද?",
  "settings.general.reset_body":
    "පෙනුම, භාෂාව, දැනුම්දීම්, යැවීම අහෝසි කිරීම සහ සම්බන්ධ වීමේ විකල්ප (දොරටුව, පාලම, රිලේ) ඇතුළුව මනාපයන් ඒවායේ පෙරනිමි අගයන්ට නැවත යයි. යෙදුම් අගුල, පණිවිඩ සහ මාධ්‍ය තබා ගන්නා කාලය, අන්තර්ජාල ස්විචය, Tor සහ එහි සේතු, සහ ඔබේ තත්ත්වය සකසා ඇති පරිදිම පවතී. ඔබේ අනන්‍යතාව, පණිවිඩ, සම්බන්ධතා සහ පසුම්බියට කිසිදු බලපෑමක් නැත.",
  "settings.general.reset_confirm": "යළි සකසන්න",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ඉදිරි රහස්‍යභාවය",
  "settings.security.forward_secrecy_desc":
    "සෘජු පණිවිඩ සඳහා Double Ratchet සැමවිටම ක්‍රියාත්මකයි",
  "settings.security.signed_packets": "අත්සන් කළ පැකට්ටු",
  "settings.security.signed_packets_desc":
    "සෑම පැකට්ටුවක්ම Ed25519 මඟින් අත්සන් කර ඇත",
  "settings.security.hide_previews": "දැනුම්දීම් පෙරදසුන් සැඟවීම",
  "settings.security.hide_previews_desc":
    "අගුලු නොහැර පෙන්වන ඔබේ අගුලු තිරයෙන් යවන්නා සහ පණිවිඩය ඉවත තබයි",
  "settings.security.ring_alerts": "සීනු ඇඟවීම්",
  "settings.security.ring_alerts_desc":
    "සීනුව සඳහා ප්‍රධාන ස්විචය. ක්‍රියාවිරහිත විට, තනි සම්බන්ධතාවලට ඔබ ලබා දී ඇති අවසර කුමක් වුවත්, සෑම සීනුවක්ම එකවර ප්‍රතික්ෂේප කරයි.",
  "settings.security.background_notice": "පසුබිම් දැනුම්දීම",
  "settings.security.background_notice_desc":
    "එය නිහඬ කරන්න හෝ සඟවන්න. පණිවිඩ ඇඟවීම් ක්‍රියාත්මකව පවතී.",
  "settings.security.no_blocked": "අවහිර කළ අය නැත",
  "settings.security.no_blocked_desc":
    "අවහිර කළ අයට ඔබට පණිවිඩ යැවීමට හෝ “මෙෂ්” ටැබයේ පෙනී සිටීමට නොහැක",
  "settings.security.unblock_title": "මෙම පුද්ගලයාගේ අවහිරය ඉවත් කරන්න",
  "settings.security.unblock": "අවහිරය ඉවත් කරන්න",
  "settings.security.unblock_peer": "{name} ගේ අවහිරය ඉවත් කරන්න",
  "settings.security.unblock_body":
    "{name} හට නැවත ඔබට පණිවිඩ යැවිය හැකි වන අතර, අසල සිටින විට “මෙෂ්” ටැබයේ නැවත පෙනී සිටිනු ඇත.",
  "settings.security.app_lock": "Airhop අගුලු දැමීම",
  "settings.security.app_lock_desc":
    "Airhop විවෘත කිරීමට ඔබේ දුරකථනයේ තිර අගුල (Face ID, ඇඟිලි සලකුණ හෝ මුරකේතය) ඉල්ලයි. තිර අගුල කවදා හෝ ඉවත් කළහොත්, ඔබව ඇතුළු වීමෙන් වැළැක්වීම වෙනුවට මෙය ස්වයංක්‍රීයව ක්‍රියාවිරහිත වේ.",
  "settings.security.app_lock_auth_prompt":
    "යෙදුම් අගුල ක්‍රියාත්මක කිරීමට මෙය ඔබ බව තහවුරු කරන්න",
  "settings.security.app_lock_after": "ස්වයංක්‍රීයව අගුලු දැමීම",
  "settings.security.app_lock_after_desc":
    "නැවත ඉල්ලීමට පෙර Airhop හට පසුබිමේ රැඳී සිටිය හැකි කාලය.",
  "settings.security.lock_immediately": "වහාම",
  "settings.security.lock_after_1m": "මිනිත්තු 1කට පසු",
  "settings.security.lock_after_5m": "මිනිත්තු 5කට පසු",
  "settings.security.lock_after_30m": "මිනිත්තු 30කට පසු",
  "settings.security.app_lock_no_screen_lock": "පළමුව තිර අගුලක් සකසන්න",
  "settings.security.app_lock_no_screen_lock_body":
    "යෙදුම් අගුල Airhop විවෘත කරන්නේ ඔබේ දුරකථනයේම තිර අගුලෙනි, නමුත් මෙම දුරකථනයට එකක් නැත. දුරකථන සැකසීම් තුළ මුරකේතයක්, PIN එකක් හෝ රටාවක් එක් කර, පසුව මෙය ක්‍රියාත්මක කරන්න.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "අන්තර්ජාල විකල්පය",
  "settings.network.internet_desc":
    "මෙෂ් ජාලයේ අය පරාසයෙන් බැහැර වූ විට Nostr රිලේ හරහා දිගටම ක්‍රියා කරයි",
  "settings.network.internet_off_title": "අන්තර්ජාලය ක්‍රියාවිරහිත කරන්නද?",
  "settings.network.internet_off_body":
    "Airhop බ්ලූටූත් මත පමණක් ක්‍රියා කරනු ඇත. එය කිසිදු Nostr රිලේ සමඟ සම්බන්ධ වීම නවත්වන අතර, අන්තර්ජාලය නැවත ක්‍රියාත්මක වන තුරු Tor, අන්තර්ජාල දොරටුව සහ මෙෂ් පාලම විරාම වේ. අසල බ්ලූටූත් කතාබහ දිගටම ක්‍රියා කරයි.",
  "settings.network.turn_off": "ක්‍රියාවිරහිත කරන්න",
  "settings.network.discovery": "ස්ථාන රිලේ සොයා ගැනීම",
  "settings.network.discovery_desc":
    "විසිරී ඇති රිලේ 300+ අතරින් ස්ථාන කොටුවක් සඳහා ළඟම රිලේ ස්වයංක්‍රීයව තෝරයි",
  "settings.network.discovery_needs_relay": "පළමුව අභිරුචි රිලේ එකක් එක් කරන්න",
  "settings.network.discovery_needs_relay_body":
    "Airhop ළඟම රිලේ වෙත යොමු කරන්නේ ස්වයංක්‍රීය සොයා ගැනීමයි. එය ක්‍රියාවිරහිත කිරීම අර්ථවත් වන්නේ ඔබ ඔබේම රිලේ පහතින් එක් කළ පසු පමණි, එබැවින් පළමුව අවම වශයෙන් එකක් එක් කරන්න.",
  "settings.network.custom_only_title": "ඔබේ අභිරුචි රිලේ පමණක් භාවිත කරන්නද?",
  "settings.network.custom_only_body":
    "ස්ථාන නාලිකා සහ මෙෂ් පාලම ළඟම රිලේ ස්වයංක්‍රීයව තේරීම නවත්වා, ඔබ එක් කළ ඒවා පමණක් භාවිත කරනු ඇත. මෙමඟින් ඔබට ළඟා විය හැකි පරාසය අඩු විය හැකි අතර, ළඟම රිලේ වෙත එක්‍රැස් වන bitchat පරිශීලකයන් ඔබට හමු නොවීමට ඉඩ ඇත.",
  "settings.network.custom": "අභිරුචි රිලේ",
  "settings.network.custom_desc":
    "ස්ථාන නාලිකා සහ මෙෂ් පාලම සඳහා ඔබේම රිලේ එක් කරන්න",
  "settings.network.dm_relays": "පණිවිඩ රිලේ",
  "settings.network.dm_relays_desc":
    "සෘජු පණිවිඩ සහ පෞද්ගලික නාලිකා සැමවිටම මේවා භාවිත කරයි. අභිරුචි රිලේ මේවා වෙනස් නොකරයි.",
  "settings.network.discovery_back_on": "ස්ථාන රිලේ සොයා ගැනීම නැවත ක්‍රියාත්මකයි",
  "settings.network.discovery_back_on_body":
    "එය ඔබේ අවසාන අභිරුචි රිලේ විය. ස්ථාන නාලිකාවලට පළ කිරීමට තැනක් අවශ්‍ය බැවින්, Airhop නැවතත් ළඟම රිලේ ස්වයංක්‍රීයව තෝරයි.",
  "settings.network.add_relay": "රිලේ එක් කරන්න",
  "settings.network.remove_relay": "{url} ඉවත් කරන්න",
  "settings.network.add_short": "එක් කරන්න",
  "settings.network.relay_duplicate": "එම රිලේ දැනටමත් ඔබේ ලැයිස්තුවේ ඇත.",
  "settings.network.relay_invalid":
    "වලංගු රිලේ ධාරක නාමයක් ඇතුළත් කරන්න, උදාහරණයක් ලෙස relay.example.com. පෝට් අංකයක් අවශ්‍ය වන්නේ රිලේ පෙරනිමි පෝට් අංකය භාවිත නොකරන්නේ නම් පමණි. IP ලිපින සහ ප්‍රාදේශීය නාම භාවිත කළ නොහැක.",
  "settings.network.lan": "ප්‍රාදේශීය ජාලය",
  "settings.network.lan_desc":
    "iPhone සහ Android අතර වුවද, එකම වයි-ෆයි ජාලයේ සිටින අයට ළඟා වේ. ඔබ Airhop ධාවනය කරන බව ජාලයේ ඇති අනෙක් උපාංගවලට දැකිය හැක.",
  "settings.network.lan_searching": "මෙම ජාලයේ Airhop උපාංග නැත",
  "settings.network.lan_active": "මෙම ජාලයේ සම්බන්ධයි",
  "settings.network.lan_unavailable": "වයි-ෆයි ජාලයක නැත",
  "settings.network.lan_permission":
    "Airhop සඳහා ප්‍රාදේශීය ජාල ප්‍රවේශය ක්‍රියාවිරහිතයි",
  "settings.network.lan_unsupported": "මෙම උපාංගයේ ලබා ගත නොහැක",
  "settings.network.lan_foreground":
    "Airhop පසුබිමේ ඇති විට විරාම වේ. බ්ලූටූත් දිගටම ක්‍රියා කරයි.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "එකම වේදිකාවේ ඇති දුරකථන දෙකක් අතර වේගවත් ඡායාරූප සහ ගොනු හුවමාරු. කෙසේ වුවත් බ්ලූටූත් සියල්ල රැගෙන යයි.",
  "settings.network.wifi_unstable":
    "විරාම කර ඇත. එය මෙම දුරකථනයේ වයි-ෆයි වලට නැවත නැවතත් බාධා කළේය. නැවත උත්සාහ කිරීමට එය ක්‍රියාවිරහිත කර නැවත ක්‍රියාත්මක කරන්න.",
  "settings.network.wifi_pair": "යුගල කිරීම",
  "settings.network.wifi_paired": "යුගල කළ උපාංග",
  "settings.network.wifi_pair_find": "උපාංගයක් සොයන්න",
  "settings.network.wifi_pair_find_desc":
    "තමන්ව පෙන්වමින් සිටින අසල iPhone එකක් සොයන්න. දුරකථන දෙකටම iOS 26 හෝ ඊට පසු අනුවාදයක් අවශ්‍යයි.",
  "settings.network.wifi_pair_show": "මෙම iPhone පෙන්වන්න",
  "settings.network.wifi_pair_show_desc":
    "අසල iPhone එකකට මෙය සොයා ගැනීමට ඉඩ දෙන්න. එකම වේලාවේ, ඔබෙන් එක් අයෙක් සොයන අතර අනෙකා පෙන්වයි.",
  "settings.network.wifi_pair_find_action": "අසල iPhone එකක් තෝරන්න",
  "settings.network.wifi_pair_show_action": "මෙම iPhone සොයා ගත හැකි කරන්න",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware දැනට ලබා ගත නොහැක",
  "settings.network.wifi_pair_forget": "සැකසීම් යෙදුමේ යුගල කිරීමක් ඉවත් කරන්න",
  "settings.network.bitchat": "bitchat අනුකූලතාව",
  "settings.network.bitchat_desc":
    "bitchat භාවිත කරන එම BLE මෙෂ් ජාලයම, සම්පූර්ණයෙන්ම එකට ක්‍රියා කරයි. මෙය සැමවිටම ක්‍රියාත්මක වන අතර ක්‍රියාවිරහිත කළ නොහැක.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "පසුබිමේ ධාවනය",
  "settings.conn.background_desc":
    "Airhop වසා ඇති විට මෙෂ් ජාලය දිගටම ක්‍රියාත්මකව තබයි",
  "settings.conn.background_on_title": "මෙෂ් ජාලය දිගටම ක්‍රියාත්මකව තබන්නද?",
  "settings.conn.background_on_body":
    "Airhop වසා ඇති විටද එය යොමු කිරීම සහ ලබා ගැනීම දිගටම කරන බැවින්, ඔබ නොමැති අතරතුරද පණිවිඩ ලැබේ. එසේ කරන අතරතුර Android අඛණ්ඩ දැනුම්දීමක් පෙන්වයි.",
  "settings.conn.background_off_title": "Airhop වසන විට මෙෂ් ජාලය නවත්වන්නද?",
  "settings.conn.background_off_body":
    "පණිවිඩ ලැබෙන්නේ Airhop විවෘතව ඇති විට පමණක් වන අතර, මෙම දුරකථනය අසල සිටින අය සඳහා යොමු කිරීම නවත්වයි. අඛණ්ඩ දැනුම්දීම ඉවත් වේ.",
  "settings.conn.autostart": "ස්වයංක්‍රීයව ආරම්භ කිරීම",
  "settings.conn.autostart_desc":
    "ඔබේ දුරකථනය නැවත ආරම්භ වූ පසු මෙෂ් ජාලය නැවත ආරම්භ කරයි",
  "settings.conn.autostart_on_title": "නැවත ආරම්භ කිරීමෙන් පසු Airhop ආරම්භ කරන්නද?",
  "settings.conn.autostart_on_body":
    "ඊළඟ වතාවේ ඔබේ දුරකථනය නැවත ආරම්භ වූ විට Airhop ස්වයංක්‍රීයව ආරම්භ වී නැවත මෙෂ් ජාලයට එක් වේ, එය සිදු වන තුරු කිසිදු දැනුම්දීමක් නොමැතිව. සමහර දුරකථන නිෂ්පාදකයන් ඔවුන්ගේම බැටරි සැකසීම් තුළද ඔබ එයට ඉඩ නොදුනහොත් මෙය අවහිර කරයි.",
  "settings.conn.autostart_off_title":
    "නැවත ආරම්භ කිරීමෙන් පසු ස්වයංක්‍රීයව ආරම්භ වීම නවත්වන්නද?",
  "settings.conn.autostart_off_body":
    "ඔබේ දුරකථනය නැවත ආරම්භ වූ පසු, ඔබම එය විවෘත කරන තුරු Airhop වසා පවතී.",
  "settings.conn.live_voice": "සජීවී හඬ",
  "settings.conn.live_voice_desc": "වෝකි-ටෝකියක් මෙන් අසල සිටින අය සමඟ කතා කරන්න",
  "settings.conn.live_voice_on_title": "සජීවී හඬ ක්‍රියාත්මක කරන්නද?",
  "settings.conn.live_voice_on_body":
    "මයික් බොත්තම ඔබාගෙන සිටින විට, ඔබ කතා කරන අතරතුරම ඔබේ හඬ බ්ලූටූත් පරාසයේ සිටින සැමට යැවෙන අතර, ඔවුන්ගේ හඬ ඔබේ දුරකථනයේ වාදනය වේ. ඔබ අත හැරිය විට, එම ශ්‍රව්‍යයම හඬ සටහනක් ලෙසද යැවේ.",
  "settings.conn.live_voice_off_title": "සජීවී හඬ ක්‍රියාවිරහිත කරන්නද?",
  "settings.conn.live_voice_off_body":
    "ඔබට තවදුරටත් සජීවීව කතා කළ නොහැකි අතර, අන් අයගේ සජීවී හඬ වාදනය නොවේ. එය තවමත් හඬ සටහනක් ලෙස ලැබේ.",
  "settings.conn.live_video": "සජීවී වීඩියෝව",
  "settings.conn.live_video_desc":
    "ඔබේ කැමරාව අසල සිටින අයට සජීවීව විකාශය කර, ඔවුන්ගේ විකාශන නරඹන්න",
  "settings.conn.live_video_on_title": "සජීවී වීඩියෝව ක්‍රියාත්මක කරන්නද?",
  "settings.conn.live_video_on_body":
    "ඔබට කැමරාවෙන් බ්ලූටූත් පරාසයේ සිටින අයට සජීවී විය හැකි අතර, ඔවුන්ගේ සජීවී විකාශන ඔබේ කතාබස්වල පෙන්වනු ලබන අතර මෙම දුරකථනයේ පටිගත වේ.",
  "settings.conn.live_video_off_title": "සජීවී වීඩියෝව ක්‍රියාවිරහිත කරන්නද?",
  "settings.conn.live_video_off_body":
    "ඔබට තවදුරටත් සජීවී විය නොහැකි අතර, අන් අයගේ සජීවී විකාශන පෙන්වීම හෝ පටිගත කිරීම සිදු නොවේ. කෙටි විකාශනයක් තවමත් සාමාන්‍ය වීඩියෝවක් ලෙස ලැබේ.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor මාර්ගගත කිරීම",
  "settings.conn.tor_desc":
    "අමතර පෞද්ගලිකත්වය සඳහා Nostr දත්ත ප්‍රවාහය Tor හරහා යවයි",
  "settings.conn.tor_on_title": "Nostr දත්ත ප්‍රවාහය Tor හරහා යවන්නද?",
  "settings.conn.tor_on_body":
    "Nostr රිලේවලට තවදුරටත් ඔබේ IP ලිපිනය නොපෙනේ. සම්බන්ධ වීමට වැඩි කාලයක් ගත වන අතර පණිවිඩ ලැබෙන්නේ සෙමිනි. බ්ලූටූත් වෙත බලපෑමක් නැත.",
  "settings.conn.tor_off_title": "Tor මාර්ගගත කිරීම ක්‍රියාවිරහිත කරන්නද?",
  "settings.conn.tor_off_body":
    "Nostr දත්ත ප්‍රවාහය නැවත ඔබේ සාමාන්‍ය සම්බන්ධය හරහා යන බැවින්, රිලේවලට නැවත ඔබේ IP ලිපිනය පෙනේ. කෙසේ වුවත් බ්ලූටූත් වෙත බලපෑමක් නැත.",
  "settings.conn.tor_unavailable":
    "යෙදුමේ මෙම අනුවාදයේ Tor මාර්ගගත කිරීම ලබා ගත නොහැක.",
  "settings.conn.tor_timeout":
    "Tor තවම සම්බන්ධ වී නැත. එය ක්‍රියාත්මකව පවතින අතර දිගටම උත්සාහ කරයි; එය මාර්ගගත කිරීම ආරම්භ කළ විට, හෝ මෙම ජාලය එය අවහිර කරන්නේ නම්, “මෙෂ්” ටැබය එය පවසනු ඇත.",
  "settings.conn.tor_failed": "Tor ආරම්භ කළ නොහැකි විය. මොහොතකින් නැවත උත්සාහ කරන්න.",
  "settings.conn.tor_bad_bridges":
    "Tor හට මෙම සේතු පේළි භාවිත කළ නොහැකි විය. ඒවා පරීක්ෂා කරන්න, නැතහොත් වෙනත් සම්බන්ධයක් තෝරන්න.",
  "settings.conn.tor_port_busy":
    "Tor හට අවශ්‍ය පෝට් අංකය වෙනත් යෙදුමක් භාවිත කරයි, බොහෝ විට Tor ධාවනය කරන වෙනත් යෙදුමක්. එය වසා, පසුව නැවත උත්සාහ කරන්න.",
  "settings.tor.status": "Tor තත්ත්වය",
  "settings.tor.connection": "සම්බන්ධය",
  "settings.tor.mode_off": "සෘජු",
  "settings.tor.mode_off_desc":
    "Tor වෙත කෙලින්ම සම්බන්ධ වේ. වේගවත්ම ක්‍රමය වුවද, මෙම ජාලය නිරීක්ෂණය කරන ඕනෑම අයෙකුට ඔබ Tor භාවිත කරන බව දැකිය හැක.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "ඔබ Tor භාවිත කරන බව සඟවන අතර, සේතු අවහිර කර ඇති තැන්වලද දිගටම ක්‍රියා කරයි. සම්බන්ධ වීමට වැඩිම කාලයක් ගනී.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "ඔබ Tor භාවිත කරන බව සඟවයි. Snowflake හා සසඳන විට වේගවත්, නමුත් මෙම සේතු පොදු බැවින් සමහර ජාල ඒවා අවහිර කරයි.",
  "settings.tor.mode_custom": "අභිරුචි සේතු",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org වෙතින් obfs4 හෝ WebTunnel සේතු පේළි භාවිත කරන්න. අනෙක් ඒවා අසාර්ථක වූ විට මෙය උත්සාහ කරන්න.",
  "settings.tor.custom_placeholder": "පේළියකට එක් සේතු පේළිය බැගින් අලවන්න",
  "settings.tor.custom_apply_hint": "සම්බන්ධ වීමට පෙට්ටියෙන් පිටත තට්ටු කරන්න.",
  "settings.tor.custom_empty": "පළමුව අවම වශයෙන් එක් සේතු පේළියක් එක් කරන්න.",
  "settings.tor.recovered":
    "පසුගිය වතාවේ Tor ආරම්භ වීම අවසන් නොවූ බැවින්, අන්තර්ජාල දත්ත ප්‍රවාහය විරාම කර ඇත. නැවත උත්සාහ කරන්න, නැතහොත් Tor නොමැතිව අන්තර්ජාලයට සම්බන්ධ වීමට එය ක්‍රියාවිරහිත කරන්න.",
  "settings.tor.retry": "නැවත උත්සාහ කරන්න",
  "settings.conn.mint_clearnet":
    "සාමාන්‍ය අන්තර්ජාලය හරහා ටංකශාලා දත්ත ප්‍රවාහයට ඉඩ දීම",
  "settings.conn.mint_clearnet_desc":
    "iOS හි Tor ආවරණය කරන්නේ Nostr පමණි. ටංකශාලා ඉල්ලීම් අවහිර කිරීමට මෙය ක්‍රියාවිරහිතව තබන්න; කෙසේ වුවත් මෙෂ් ජාලය හරහා ecash දිගටම ක්‍රියා කරයි.",
  "settings.conn.gateway": "අන්තර්ජාල දොරටුව",
  "settings.conn.gateway_desc":
    "අන්තර්ජාලය නොමැති අසල දුරකථනයකට තවමත් ස්ථාන නාලිකා වෙත ළඟා විය හැකි වන පරිදි ඔබේ සම්බන්ධය එයට ලබා දෙයි",
  "settings.conn.gateway_on_title": "අන්තර්ජාල දොරටුව ක්‍රියාත්මක කරන්නද?",
  "settings.conn.gateway_on_body":
    "තමන්ගේම සම්බන්ධයක් නොමැති අසල දුරකථන ඔබේ සම්බන්ධය හරහා ස්ථාන නාලිකා පණිවිඩ යවා ලබා ගනු ඇත. එය ඔබේ ජංගම දත්ත සහ බැටරිය භාවිත කරයි. එම පණිවිඩ ඒවායේ කතුවරුන් විසින් අත්සන් කළ පොදු පළ කිරීම් බැවින්, ඔබ හරහා යන දේ ඔබට කියවිය හැකි නමුත් වෙනස් කළ නොහැක.",
  "settings.conn.gateway_off_title": "අන්තර්ජාල දොරටුව ක්‍රියාවිරහිත කරන්නද?",
  "settings.conn.gateway_off_body":
    "අන්තර්ජාලය නොමැති අසල දුරකථනවලට ඔබේ සම්බන්ධය හරහා ස්ථාන නාලිකා වෙත ළඟා වීම නතර වේ. ඔබේම පණිවිඩවලට බලපෑමක් නැත.",
  "settings.conn.bridge": "මෙෂ් පාලම",
  "settings.conn.bridge_desc":
    "මෙම ප්‍රදේශයේ පොදු #bluetooth කතාබහ, පරාසයෙන් බැහැර වෙනත් බ්ලූටූත් සමූහයක් සමඟ අන්තර්ජාලය හරහා සම්බන්ධ කරයි",
  "settings.conn.bridge_on_title": "මෙෂ් පාලම ක්‍රියාත්මක කරන්නද?",
  "settings.conn.bridge_on_body":
    "ඔබේ පොදු #bluetooth පණිවිඩ අන්තර්ජාලය හරහා ඔබේ පෙදෙසට පළ කෙරෙන බැවින්, බ්ලූටූත් පරාසයෙන් ඔබ්බෙහි සිටින අයට ඒවා කියවිය හැක. ඔබේ දුරකථනය ඔබේ දත්ත භාවිතයෙන් අසල දුරකථනවල පාලම හරහා යන පණිවිඩද රැගෙන යයි. පෞද්ගලික පණිවිඩ කිසිවිටෙක පාලම හරහා නොයවන අතර, “අසලට පමණි” මඟින් ඕනෑම තනි පණිවිඩයක් ප්‍රාදේශීයව තබා ගනී.",
  "settings.conn.bridge_off_title": "මෙෂ් පාලම ක්‍රියාවිරහිත කරන්නද?",
  "settings.conn.bridge_off_body":
    "ඔබේ පොදු #bluetooth පණිවිඩ නැවතත් බ්ලූටූත් පරාසය තුළ පමණක් රැඳෙන අතර, ඔබේ දුරකථනය අන් අය සඳහා පාලම හරහා යන පණිවිඩ රැගෙන යාම නවත්වයි.",
  "settings.conn.bridge_needs_location": "මෙෂ් පාලමට ස්ථානය අවශ්‍යයි",
  "settings.conn.bridge_needs_location_desc":
    "එය ස්ථාන නිර්ණයකින් ඔබේ පෙදෙස සොයා ගනී. පාලම ආරම්භ කිරීමට ස්ථාන අවසරය ලබා දෙන්න.",
  "settings.conn.grant_location": "ස්ථාන අවසරය ලබා දෙන්න",
  "settings.conn.grant_short": "ලබා දෙන්න",
  "settings.conn.internet_off": "අන්තර්ජාලය ක්‍රියාවිරහිතයි",
  "settings.conn.internet_off_desc":
    "Tor, පාලම සහ දොරටුව යන සියල්ල අන්තර්ජාලය භාවිත කරයි. ඒවා භාවිත කිරීමට “ජාලය සහ රිලේ” යටතේ “අන්තර්ජාල විකල්පය” ක්‍රියාත්මක කරන්න.",
  "settings.conn.turn_on": "ක්‍රියාත්මක කරන්න",
  "settings.conn.turn_off": "ක්‍රියාවිරහිත කරන්න",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "මෙෂ් දත්ත ප්‍රවාහය",
  "settings.storage.storage_usage": "ආචයන භාවිතය",
  "settings.storage.storage_usage_desc": "පණිවිඩ, ecash සහ හැඹිලිගත ඇමුණුම්",
  "settings.storage.session_usage": "මෙම සැසිය · {sent} යවන ලදී, {received} ලැබිණි",
  "settings.storage.cache": "හැඹිලිය",
  "settings.storage.cache_desc": "ඇමුණුම් {size}",
  "settings.storage.clear_cache": "ඇමුණුම් හැඹිලිය හිස් කරන්න",
  "settings.storage.clear": "හිස් කරන්න",
  "settings.storage.clear_title": "හැඹිලිගත මාධ්‍ය හිස් කරන්නද?",
  "settings.storage.clear_body":
    "යැවූ සහ ලැබුණු සියලු ඡායාරූප, වීඩියෝ, හඬ සටහන් සහ ගොනු මෙම උපාංගයෙන් ඉවත් කෙරේ. ඒවා නැවත බාගත කළ නොහැක: ඒවායේ පණිවිඩ බුබුලු එය පවසන අතර, නැවත යවන ලෙස ඔබට යවන්නාගෙන් ඉල්ලිය හැක. පණිවිඩ සහ පසුම්බියට බලපෑමක් නැත.",
  "settings.storage.cleared": "හැඹිලිය හිස් කරන ලදී",
  "settings.storage.freed": "{size} නිදහස් කරන ලදී.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "බ්ලූටූත්",
  "settings.permissions.bluetooth_desc":
    "අසල උපාංග සොයා ගෙන ඒවා අතර පණිවිඩ යොමු කරයි. එය නොමැතිව, මෙෂ් ජාලය ක්‍රියා කළ නොහැක.",
  "settings.permissions.location": "ස්ථානය",
  "settings.permissions.location_desc":
    "අසල ප්‍රදේශවල ස්ථාන නාලිකා විවෘත කරයි. එය නොමැතිව, එම නාලිකා වසා පවතින අතර බ්ලූටූත් මෙෂ් ජාලය සුපුරුදු පරිදි ක්‍රියා කරයි.",
  "settings.permissions.notifications": "දැනුම්දීම්",
  "settings.permissions.notifications_desc":
    "Airhop තිරයේ නොමැති විට නව පණිවිඩ සඳහා ඇඟවීම් ලබා ගන්න. එය නොමැතිව, ඔබ ඒවා දකින්නේ Airhop විවෘත කළ විට පමණි.",
  "settings.permissions.camera": "කැමරාව",
  "settings.permissions.camera_desc":
    "QR කේත ස්කෑන් කර, යැවීමට ඡායාරූප හෝ වීඩියෝ ගන්න. එය නොමැතිව, ඔබට තවමත් ඔබේ පුස්තකාලයෙන් මාධ්‍ය බෙදා ගත හැක.",
  "settings.permissions.photos": "ඡායාරූප",
  "settings.permissions.photos_desc":
    "ඔබේ පුස්තකාලයෙන් ඡායාරූප යවා, ලැබුණු මාධ්‍ය සුරකින්න. එය නොමැතිව, ඔබට තවමත් කැමරාවෙන් නව ඡායාරූප ගෙන යැවිය හැක.",
  "settings.permissions.microphone": "මයික්‍රොෆෝනය",
  "settings.permissions.microphone_desc":
    "හඬ සටහන් පටිගත කර යවන්න, නැතහොත් සජීවී හඬ භාවිත කරන්න. එය නොමැතිව, හඬ සටහන් සහ සජීවී හඬ ක්‍රියා නොකරයි.",
  "settings.permissions.allow": "මෙම අවසරයට ඉඩ දෙන්න",
  "settings.permissions.open_settings":
    "මෙම අවසරය වෙනස් කිරීමට පද්ධති සැකසීම් විවෘත කරන්න",
  "settings.permissions.system": "පද්ධතිය",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "බ්ලූටූත් සබැඳුම්",
  "settings.diag.ble_links_desc": "මෙම දුරකථනය සෘජුව සම්බන්ධ වී ඇති උපාංග",
  "settings.diag.lan": "ප්‍රාදේශීය ජාලය",
  "settings.diag.lan_desc": "එක් වයි-ෆයි ජාලයක ඇති දුරකථන",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "රවුටරයක් නොමැතිව දුරකථනයෙන් දුරකථනයට",
  "settings.diag.wifi_active": "ක්‍රියාත්මකයි",
  "settings.diag.wifi_unsupported": "මෙම උපාංගයේ සහාය නොදක්වයි",
  "settings.diag.wifi_permission": "අවසරයක් මඟින් අවහිර කර ඇත",
  "settings.diag.wifi_unavailable": "දැනට ලබා ගත නොහැක",
  "settings.diag.wifi_unpaired": "කිසිවක් යුගල කර නැත",
  "settings.diag.wifi_unknown": "රේඩියෝව සඳහා පොරොත්තුවෙන්",
  "settings.diag.relays": "Nostr රිලේ",
  "settings.diag.relays_desc":
    "ස්ථාන නාලිකා සහ අන්තර්ජාලය හරහා ළඟා වීම සඳහා භාවිත වේ",
  "settings.diag.connected": "සම්බන්ධයි",
  "settings.diag.disconnected": "සම්බන්ධ වී නැත",
  "settings.diag.peer_direct": "සෘජු සබැඳුම",
  "settings.diag.peer_relayed": "වෙනත් උපාංගයක් හරහා ලැබුණි",
  "settings.diag.peer_relay_direct": "යොමු උපාංගය · සෘජු සබැඳුම",
  "settings.diag.peer_relay_relayed": "යොමු උපාංගය · වෙනත් උපාංගයක් හරහා ලැබුණි",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "සංඥා කියවීමක් නැත",
  "settings.diag.no_peers": "පරාසය තුළ කිසිවෙකු නැත",
  "settings.diag.gcs_size": "පෙරහන් ප්‍රමාණය",
  "settings.diag.gcs_size_desc": "රේඩියෝ හරහා යැවූ විශාලතම සමමුහුර්ත පෙරහන",
  "settings.diag.fpr": "ව්‍යාජ ධනාත්මක අනුපාතය",
  "settings.diag.fpr_desc":
    "අප සතුව නැති පැකට්ටුවක් ඇති බව පෙරහන කොපමණ වාරයක් පවසයිද යන්න",
  "settings.diag.footnote":
    "මෙහි කිසිවක් වෙනස් කළ නොහැක. Airhop bitchat සමඟ අනුකූලව පවතින පරිදි මෙම අගයන් ස්ථාවර කර ඇත.",
  "settings.diag.share": "තාක්ෂණික තොරතුරු බෙදා ගන්න",
  "settings.diag.share_desc":
    "දෝෂ වාර්තාවක් සඳහා සම්ප්‍රේෂණ ක්‍රම සහ සැකසීම් පිළිබඳ විස්තර. පණිවිඩ, නම් සහ යතුරු ඇතුළත් නොවේ.",
  "settings.diag.share_fallback":
    "බෙදා ගැනීම විවෘත කළ නොහැකි විය. ඒ වෙනුවට වාර්තාව පිටපත් කරන ලදී.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "පෙනුම {value} ලෙස සකසන්න",
  "settings.theme.light": "ආලෝක",
  "settings.theme.light_desc": "සැමවිටම ආලෝක තේමාව භාවිත කරයි",
  "settings.theme.dark": "අඳුරු",
  "settings.theme.dark_desc": "සැමවිටම අඳුරු තේමාව භාවිත කරයි",
  "settings.language.en": "ඉංග්‍රීසි",
  "settings.language.am": "ඇම්හාරික්",
  "settings.language.ar": "අරාබි",
  "settings.language.as": "ඇසෑම්",
  "settings.language.bn": "බෙංගාලි",
  "settings.language.my": "බුරුම",
  "settings.language.zh_hans": "චීන (සරල කළ)",
  "settings.language.zh_hant": "චීන (සාම්ප්‍රදායික)",
  "settings.language.nl": "ලන්දේසි",
  "settings.language.fil": "පිලිපීන",
  "settings.language.fr": "ප්‍රංශ",
  "settings.language.ka": "ජෝර්ජියානු",
  "settings.language.de": "ජර්මන්",
  "settings.language.el": "ග්‍රීක",
  "settings.language.gu": "ගුජරාටි",
  "settings.language.ht": "හයිටි ක්‍රියෝල්",
  "settings.language.ha": "හෝසා",
  "settings.language.hi": "හින්දි",
  "settings.language.id": "ඉන්දුනීසියානු",
  "settings.language.it": "ඉතාලි",
  "settings.language.ja": "ජපන්",
  "settings.language.kn": "කණ්ණඩ",
  "settings.language.km": "කමර්",
  "settings.language.ko": "කොරියානු",
  "settings.language.ku": "කුර්දි (කුර්මාන්ජි)",
  "settings.language.ckb": "කුර්දි (සොරානි)",
  "settings.language.lo": "ලාඕ",
  "settings.language.mg": "මලගාසි",
  "settings.language.ms": "මැලේ",
  "settings.language.ml": "මලයාලම්",
  "settings.language.mr": "මරාති",
  "settings.language.ne": "නේපාල",
  "settings.language.or": "ඔඩියා",
  "settings.language.om": "ඔරොමෝ",
  "settings.language.ps": "පෂ්ටො",
  "settings.language.fa": "පර්සියානු",
  "settings.language.pl": "පෝලන්ත",
  "settings.language.pt_br": "පෘතුගීසි (බ්‍රසීලය)",
  "settings.language.pt_pt": "පෘතුගීසි (පෘතුගාලය)",
  "settings.language.pa": "පන්ජාබි",
  "settings.language.ru": "රුසියානු",
  "settings.language.si": "සිංහල",
  "settings.language.so": "සෝමාලි",
  "settings.language.es": "ස්පාඤ්ඤ",
  "settings.language.sw": "ස්වාහිලි",
  "settings.language.sv": "ස්වීඩන්",
  "settings.language.ta": "දෙමළ",
  "settings.language.te": "තෙළිඟු",
  "settings.language.th": "තායි",
  "settings.language.ti": "ටිග්‍රින්‍යා",
  "settings.language.tr": "තුර්කි",
  "settings.language.uk": "යුක්‍රේනියානු",
  "settings.language.ur": "උර්දු",
  "settings.language.vi": "වියට්නාම්",
  "settings.language.pseudo": "පරීක්ෂණ භාෂාව",
  "settings.language.soon": "ළඟදීම",
  "settings.language.soon_a11y": "{value}, ළඟදීම",
  "settings.language.set_a11y": "භාෂාව {value} ලෙස සකසන්න",
  "settings.language.pending": "ඊළඟ වතාවේ විවෘත කළ විට",
  "settings.language.pending_a11y":
    "{value}, ඊළඟ වතාවේ ඔබ Airhop විවෘත කරන විට යෙදේ",
  "settings.language.phone": "දුරකථන භාෂාව",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "දැන් නැවත විවෘත කරන්න",
  "settings.language.rtl_title": "අවසන් කිරීමට Airhop නැවත විවෘත කරන්න",
  "settings.language.rtl_body":
    "{value} වෙත මාරු වීමෙන් කියවීමේ දිශාව වෙනස් වන අතර, Airhop හට දිශාව වෙනස් කළ හැක්කේ එය ආරම්භ වන විට පමණි. මාරු වීම අවසන් කිරීමට එය වසා නැවත විවෘත කරන්න. කිසිවක් නැති නොවන අතර, ඔබ එසේ කරන තුරු ඔබේ මෙෂ් ජාලය සම්බන්ධව පවතී.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "සබැඳි",
  "settings.status.online_desc": "සොයා ගත හැකියි, විකාශය කරමින් සහ ස්කෑන් කරමින්",
  "settings.status.away": "බැහැරව",
  "settings.status.away_desc": "මෙෂ් ජාලය විරාම කර ඇත, ස්කෑන් කිරීම හෝ විකාශය සිදු නොවේ",
  "settings.status.invisible": "නොපෙනෙන",
  "settings.status.invisible_desc":
    "බ්ලූටූත් හරහා විකාශය නොකෙරේ, නමුත් බ්ලූටූත් හෝ වයි-ෆයි හරහා එය සම්බන්ධ වන දුරකථනවලට තවමත් ඔබව පෙනේ",
  "settings.status.title": "තත්ත්වය",
  "settings.status.set_a11y": "තත්ත්වය {value} ලෙස සකසන්න",
  "settings.status.edit": "තත්ත්වය සංස්කරණය කරන්න",
  "settings.status.desc": "මෙෂ් ජාලයේ ඔබ කෙතරම් පෙනිය යුතුද යන්න තෝරන්න.",
  "settings.transfer.identity": "අනන්‍යතාව සහ යතුරු",
  "settings.transfer.identity_desc": "ඔබේ පුද්ගල හැඳුනුම, පරිශීලක නාමය සහ සම්බන්ධතා",
  "settings.transfer.chats": "කතාබස් සහ ඉතිහාසය",
  "settings.transfer.chats_desc": "සංවාද, කණ්ඩායම් සහ ඔබ එක් වූ නාලිකා",
  "settings.transfer.chats_without": "ඔබේ කාමර සහ කණ්ඩායම්, ඒවායේ පණිවිඩ නොමැතිව",
  "settings.transfer.wallet": "පසුම්බි ශේෂය",
  "settings.transfer.wallet_desc": "ecash සහ ගනුදෙනු ඉතිහාසය",
  "settings.transfer.title": "නව දුරකථනයකට මාරු කිරීම",
  "settings.transfer.desc":
    "ඔබේ අනන්‍යතාව, කතාබස් සහ පසුම්බිය වෙනත් උපාංගයකට ගෙන යන්න",
  "settings.transfer.intro":
    "නව දුරකථනයේ Airhop විවෘත කර “වෙනත් දුරකථනයකින් මාරු කරන්න” තෝරන්න. දුරකථන දෙකටම අවශ්‍ය වන්නේ අන්තර්ජාලය නොව, එකම වයි-ෆයි ජාලය හෝ හොට්ස්පොට් එකකි.",
  "settings.transfer.erase_note":
    "නව දුරකථනයට සියල්ල ලැබුණු පසු, මෙම දුරකථනය මුළුමනින් මකා දමනු ලැබේ. ඡායාරූප සහ ගොනු මාරු නොකෙරේ.",
  "settings.transfer.auth_prompt": "ඔබේ අනන්‍යතාව මාරු කිරීමට මෙය ඔබ බව තහවුරු කරන්න",
  "settings.transfer.scan_title": "ඔබේ නව දුරකථනයේ ඇති කේතය ස්කෑන් කරන්න",
  "settings.transfer.aim": "ඔබේ නව දුරකථනයේ ඇති කේතය දෙසට කැමරාව හරවන්න",
  "settings.transfer.wrong_code":
    "එය සම්බන්ධතා කේතයකි. ඔබේ නව දුරකථනයේ ඇති කේතය ස්කෑන් කරන්න.",
  "settings.transfer.camera_off_body":
    "ඔබේ නව දුරකථනයේ ඇති කේතය ස්කෑන් කිරීමට සැකසීම් තුළ කැමරා ප්‍රවේශයට ඉඩ දෙන්න.",
  "settings.transfer.confirm_title": "ඔබේ නව දුරකථනයට මාරු කරන්නද?",
  "settings.transfer.verify_body":
    "ඔබේ නව දුරකථනයේ මෙම වචනම පෙන්විය යුතුය. මෙහි ඇති සියල්ල එයට ගෙන යන අතර, පසුව මෙම දුරකථනය මුළුමනින් මකා දමනු ලැබේ.",
  "settings.transfer.confirm_cta": "මාරු කරන්න",
  "settings.transfer.waiting_confirm": "ඔබේ නව දුරකථනයේ තහවුරු කරන්න",
  "settings.transfer.connecting": "ඔබේ නව දුරකථනයට සම්බන්ධ වෙමින්",
  "settings.transfer.connecting_hint":
    "ඔබේ ප්‍රාදේශීය ජාලයේ උපාංග සොයා ගැනීමට මෙම දුරකථනය අවසර ඉල්ලුවහොත්, එයට ඉඩ දෙන්න.",
  "settings.transfer.sending": "මාරු කරමින් {percent}%",
  "settings.transfer.keep_open": "මෙය අවසන් වන තුරු දුරකථන දෙකම විවෘතව තබන්න.",
  "settings.transfer.finishing": "ඔබේ නව දුරකථනයේ අවසන් කරමින්",
  "settings.transfer.erasing": "මෙම දුරකථනය මුළුමනින් මකා දමමින්",
  "settings.transfer.done_title": "මාරු කරන ලදී",
  "settings.transfer.done_body":
    "ඔබේ අනන්‍යතාව දැන් ඔබේ නව දුරකථනයේ ඇති අතර, මෙම දුරකථනය මුළුමනින් මකා දමා ඇත.",
  "settings.transfer.failed_title": "මාරු කිරීම අවසන් නොවීය",
  "settings.transfer.failed_unreachable":
    "ඔබේ නව දුරකථනයට ළඟා විය නොහැකි විය. දුරකථන දෙකම එකම වයි-ෆයි ජාලයට සම්බන්ධ කරන්න, නැතහොත් එකක හොට්ස්පොට් ක්‍රියාත්මක කර අනෙකෙන් එයට එක් වන්න.",
  "settings.transfer.failed_permission":
    "ඔබේ නව දුරකථනයට ළඟා වීමට Airhop හට ප්‍රාදේශීය ජාල ප්‍රවේශය අවශ්‍යයි. සැකසීම් තුළ එයට ඉඩ දී, නැවත උත්සාහ කරන්න.",
  "settings.transfer.failed_wrong_phone":
    "පිළිතුරු දුන් දුරකථනය ඔබ ස්කෑන් කළ කේතයට අයත් දුරකථනය නොවේ.",
  "settings.transfer.failed_incompatible":
    "ඔබේ නව දුරකථනයේ ඇත්තේ Airhop හි පැරණි අනුවාදයකි. එය යාවත්කාලීන කර, නැවත උත්සාහ කරන්න.",
  "settings.transfer.failed_canceled": "ඔබේ නව දුරකථනයේදී මාරු කිරීම අවලංගු කරන ලදී.",
  "settings.transfer.failed_storage": "ඔබේ නව දුරකථනයට සියල්ල සුරැකිය නොහැකි විය.",
  "settings.transfer.failed_interrupted": "සියල්ල යැවීමට පෙර සම්බන්ධය බිඳ වැටුණි.",
  "settings.transfer.unchanged":
    "කිසිවක් මාරු නොවූ අතර, මෙම දුරකථනය පෙර පරිදිම ක්‍රියා කරයි.",
  "settings.transfer.unconfirmed_title": "මාරු කිරීම අවසන් වූයේද?",
  "settings.transfer.unconfirmed_body":
    "ඔබේ නව දුරකථනය තහවුරු කිරීමට පෙර මෙම දුරකථනයට එය සමඟ ඇති සම්බන්ධය නැති විය. ඔබේ නව දුරකථනයේ ඔබේ නම පෙන්වන්නේ නම්, මෙම දුරකථනය මුළුමනින් මකා දමන්න. එසේ නොමැති නම්, මෙම දුරකථනයම දිගටම භාවිත කර නැවත උත්සාහ කරන්න.",
  "settings.transfer.erase_cta": "මෙම දුරකථනය මුළුමනින් මකා දමන්න",
  "settings.transfer.keep_cta": "මෙම දුරකථනය දිගටම භාවිත කරන්න",
  "settings.qr.permission_label": "ඡායාරූප ප්‍රවේශය",
  "settings.qr.permission_purpose": "ඔබේ QR කේතය සුරැකීම",
  "settings.qr.saved": "සුරකින ලදී",
  "settings.qr.saved_body": "QR කේතය ඔබේ ඡායාරූප පුස්තකාලයට සුරකින ලදී.",
  "settings.qr.save_failed": "සුරැකිය නොහැකි විය",
  "settings.qr.save_failed_body": "QR කේතය සුරැකිය නොහැකි විය. නැවත උත්සාහ කරන්න.",
  "settings.qr.share_message": "Airhop හි මාව එක් කර ගන්න",
  "settings.qr.share_body":
    "Airhop හි මාව එක් කර ගන්න — අන්තර්ජාලය නොමැතිවම ක්‍රියා කරන, පෞද්ගලික මෙෂ් පණිවිඩ යැවීම.",
  "settings.qr.show_short": "QR පෙන්වන්න",
  "settings.qr.title": "ඔබේ QR කේතය",
  "settings.qr.note":
    "මෙහි ඔබේ පොදු යතුරු අඩංගු වන අතර, ඒවා මඟින් අන් අයට ඕනෑම තැනක සිට ඔබට පණිවිඩ යැවිය හැක. ඔබ විශ්වාස කරන අය සමඟ පමණක් එය බෙදා ගන්න. ඔබ ඔබේ අනන්‍යතාව මුළුමනින් මකා නොදමන්නේ නම් එය වෙනස් නොවේ.",
  "settings.qr.code_label": "සම්බන්ධතා කේතය",
  "settings.qr.copy_code": "සම්බන්ධතා කේතය පිටපත් කරන්න",
  "settings.qr.share": "QR කේතය බෙදා ගන්න",
  "settings.qr.share_short": "QR බෙදා ගන්න",
  "settings.qr.download": "QR කේතය බාගන්න",
  "settings.qr.download_short": "QR බාගන්න",
  "settings.qr.show": "QR කේතය පෙන්වන්න",
  "settings.wipe.trigger": "හදිසි මකා දැමීම ක්‍රියාත්මක කරන්න",
  "settings.wipe.trigger_desc":
    "තහවුරු කිරීමකින් තොරව වහාම මුළුමනින් මකා දැමීමට තුන් වරක් තට්ටු කරන්න",
  "settings.wipe.title": "හදිසි මකා දැමීම",
  "settings.wipe.now": "දැන් මකා දමන්න",
  "settings.wipe.desc": "සියලු යතුරු, පණිවිඩ සහ ecash ක්ෂණිකව විනාශ කරන්න",
  "settings.wipe.body":
    "මෙය ඔබේ සියලු යතුරු, පණිවිඩ සහ ecash ක්ෂණිකව විනාශ කරනු ඇත. මෙය අහෝසි කළ නොහැක. ඔබ ගැලරියට සුරැකූ ඡායාරූප එහි රැඳේ.",
  "settings.wipe.in_progress": "මකා දමමින්",
  "settings.wipe.in_progress_body":
    "ඔබේ යතුරු, පණිවිඩ සහ ගොනු විනාශ කරමින්. මෙයට තත්පර කිහිපයක් ගත වන අතර, යෙදුම වසා දැමුවද එය ස්වයංක්‍රීයව අවසන් වේ.",
  "settings.wipe.keys_failed": "යතුරු විනාශ කළ නොහැකි විය",
  "settings.wipe.keys_failed_body":
    "ඔබේ පණිවිඩ, සම්බන්ධතා සහ පසුම්බිය මකා දමා ඇත, නමුත් උපාංගය ඔබේ යතුරු මුදා හැරීම ප්‍රතික්ෂේප කළේය. උපාංගය අගුලු හැර, මකා දැමීම අවසන් කිරීමට Airhop නැවත විවෘත කරන්න.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "අප හා සම්බන්ධ වන්න",
  "settings.help.contact_a11y": "{address} වෙත ඊමේල් කරන්න",
  "settings.help.bug": "දෝෂයක් වාර්තා කරන්න",
  "settings.help.bug_desc": "GitHub හි ගැටලුවක් විවෘත කරන්න",
  "settings.help.bug_a11y": "GitHub හි දෝෂයක් වාර්තා කරන්න",
  "settings.help.faq": "නිතර අසන ප්‍රශ්න",
  "settings.help.faq_desc": "පොදු ප්‍රශ්නවලට පිළිතුරු",
  "settings.help.faq_a11y": "නිතර අසන ප්‍රශ්න විවෘත කරන්න",
  "settings.help.terms_desc": "Airhop භාවිත කළ හැකි ආකාරය",
  "settings.help.terms_a11y": "සේවා නියම විවෘත කරන්න",
  "settings.help.privacy_desc": "අප එකතු නොකරන දේ",
  "settings.help.privacy_a11y": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය විවෘත කරන්න",

  // ---- Settings: support ----
  "settings.support.card": "කාඩ්පත හෝ UPI",
  "settings.support.card_desc": "අන්තර්ජාල බැංකුකරණය සහ ඩිජිටල් පසුම්බි, ලොව පුරා",
  "settings.support.card_a11y":
    "කාඩ්පත, UPI, අන්තර්ජාල බැංකුකරණය හෝ ඩිජිටල් පසුම්බියක් මඟින් සහාය දෙන්න",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "මාසිකව හෝ එක් වරක්, වේදිකා ගාස්තුවක් නැත",
  "settings.support.sponsors_a11y": "GitHub Sponsors හරහා සහාය දෙන්න",
  "settings.support.note":
    "මම Airhop සාදන්නේ මගේ නිදහස් කාලයේදීය. ආයෝජකයන් හෝ වෙළඳ දැන්වීම් නැත. එය ඔබට ප්‍රයෝජනවත් නම්, දායකත්වයක් සංවර්ධනය සක්‍රියව පවත්වා ගැනීමට බොහෝ සෙයින් උපකාරී වේ. කෙසේ වුවත් සෑම විශේෂාංගයක්ම නොමිලේ පවතී.",

  // ---- Settings: about and version ----
  "settings.about.version": "අනුවාදය",
  "settings.about.version_desc": "වත්මන් නිකුතුව",
  "settings.about.version_a11y": "අනුවාදය බලා යාවත්කාලීන කිරීම් සඳහා පරීක්ෂා කරන්න",
  "settings.about.release_notes": "නිකුතු සටහන්",
  "settings.about.release_notes_desc": "නවතම නිකුතුවේ අලුත් දේ",
  "settings.about.release_notes_a11y": "GitHub හි නවතම නිකුතු සටහන් විවෘත කරන්න",
  "settings.about.source": "මූලාශ්‍ර කේතය",
  "settings.about.source_a11y": "GitHub හි මූලාශ්‍ර කේතය විවෘත කරන්න",
  "settings.about.licenses": "විවෘත මූලාශ්‍ර බලපත්‍ර",
  "settings.about.open_repo": "{name} ගබඩාව විවෘත කරන්න",
  "settings.about.licenses_desc": "තෙවන පාර්ශවීය විවෘත මූලාශ්‍ර පැකේජ",
  "settings.about.licenses_a11y": "තෙවන පාර්ශවීය බලපත්‍ර බලන්න",
  "settings.version.codename": "කේත නාමය",
  "settings.version.check": "යාවත්කාලීන කිරීම් සඳහා පරීක්ෂා කරන්න",
  "settings.version.credit": "{heart} සමඟ {author} විසින් සාදන ලදී",
  "settings.version.heart_a11y": "ආදරය",
  "settings.version.number": "අනුවාදය {version}",
  "settings.version.released_under": "{license} යටතේ නිකුත් කර ඇත",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} වන බැවින්, {cap} සීමාව ඉක්මවයි.",
  "transfer.failed.malformed":
    "ඇමුණුමක් හානි වී ලැබුණු බැවින් විවෘත කළ නොහැකි විය. එය නැවත යවන ලෙස ඔවුන්ගෙන් ඉල්ලන්න.",
  "transfer.failed.unsupported_type":
    "මෙම යෙදුමට විවෘත කළ නොහැකි ආකෘතියකින් ඇමුණුමක් ලැබුණි.",
  "transfer.failed.type_mismatch":
    "ඇමුණුමක් ප්‍රතික්ෂේප කරන ලදී: එහි අන්තර්ගතය එය කියා සිටි ගොනු වර්ගයට නොගැළපේ.",
  "transfer.failed.storage":
    "ඇමුණුමක් ලැබුණු නමුත් සුරැකිය නොහැකි විය. ඔබේ නිදහස් ඉඩ පරීක්ෂා කරන්න.",
  "transfer.badge.waiting": "පොරොත්තුවෙන් · {name}",
  "transfer.badge.sending": "{name} යවමින්",
  "transfer.badge.receiving": "{name} ලබා ගනිමින්",
  "transfer.kind.photo": "ඡායාරූපය",
  "transfer.kind.video": "වීඩියෝව",
  "transfer.kind.voice": "හඬ සටහන",
  "transfer.this.photo": "මෙම ඡායාරූපය",
  "transfer.this.video": "මෙම වීඩියෝව",
  "transfer.this.voice": "මෙම හඬ සටහන",
  "transfer.this.file": "මෙම ගොනුව",
  "transfer.kind.document": "ලේඛනය",
  "transfer.kind.voice_preview": "හඬ සටහන",
  "transfer.kind.photo_preview": "ඡායාරූපය",
  "transfer.kind.video_preview": "වීඩියෝව",
  "transfer.kind.document_preview": "ලේඛනය",

  // ---- System notifications ----
  "notif.channel.messages": "පණිවිඩ",
  "notif.channel.nearby": "අසල සිටින අය",
  "notif.channel.nearby_desc":
    "මෙෂ් ජාලය බ්ලූටූත් පරාසය තුළ පුද්ගලයන් සොයා ගන්නා විට ඉඳහිට දැනුම්දීමක්.",
  "notif.channel.ring": "සීනුව",
  "notif.channel.ring_desc": "ඔබට සීනුව නාද කිරීමට ඔබ ඉඩ දී ඇති සම්බන්ධතාවලින් ඇඟවීම්.",
  "notif.nearby.body": "දැන් බ්ලූටූත් පරාසය තුළ. මෙෂ් ජාලය විවෘත කිරීමට තට්ටු කරන්න.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "යමෙක්",
  "notif.notice_urgent": "හදිසි දැන්වීම · {content}",
  "notif.notice": "දැන්වීම · {content}",
  "notif.incoming_file": "ලැබෙන ගොනුව",
  "notif.preview.photo": "📷 ඡායාරූපය",
  "notif.preview.voice": "🎤 හඬ සටහන",
  "notif.preview.video": "🎥 වීඩියෝව",
  "notif.preview.document": "📄 ලේඛනය",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "නව පණිවිඩයක්",
  "notif.hidden.channel": "නව ක්‍රියාකාරකම්",
  "notif.hidden.mention": "ඔබව සඳහන් කරන ලදී",
  "notif.mention.title": "{sender} ඔබව සඳහන් කළේය",
  "notif.ring.hidden": "සීනුව",
  "notif.ring.title": "{sender} ඔබට සීනුව නාද කරයි",
  "notif.ring.body": "ඔබේ පණිවිඩ පරීක්ෂා කරන්න",
  "notif.action.reply": "පිළිතුරු දෙන්න",
  "notif.action.send": "යවන්න",
  "notif.action.mark_read": "කියවූ ලෙස සලකුණු කරන්න",
  "notif.reply.failed_title": "යවා නැත",
  "notif.reply.failed_body":
    "{chat} වෙත ඔබේ පිළිතුර යැවුණේ නැත. නැවත උත්සාහ කිරීමට කතාබහ විවෘත කරන්න.",
  "notif.reply.held_title": "යැවීමට පොරොත්තුවෙන්",
  "notif.reply.held_body": "Airhop ක්‍රියාත්මක වූ පසු {chat} වෙත ඔබේ පිළිතුර යැවෙනු ඇත.",
  "notif.reply.cut_title": "අර්ධව යවන ලදී",
  "notif.reply.cut_body":
    "{chat} වෙත ඔබේ පිළිතුර දිග වැඩි වූ බැවින්, එහි අවසානය යැවුණේ නැත.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "මිනිත්තු {count}කට පෙර",
    other: "මිනිත්තු {count}කට පෙර",
  },
  "format.hours_ago": {
    one: "පැය {count}කට පෙර",
    other: "පැය {count}කට පෙර",
  },
  "format.days_ago": {
    one: "දින {count}කට පෙර",
    other: "දින {count}කට පෙර",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, නොකියවූ {count}",
    other: "{label}, නොකියවූ {count}",
  },
  "a11y.new_count": {
    one: "{label}, නව {count}",
    other: "{label}, නව {count}",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "තවත් {count}ක් පෙන්වන්න",
    other: "තවත් {count}ක් පෙන්වන්න",
  },
  "chat.channels.show_more_a11y": {
    one: "තවත් පෙරනිමි නාලිකා {count}ක් පෙන්වන්න",
    other: "තවත් පෙරනිමි නාලිකා {count}ක් පෙන්වන්න",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "නොකියවූ {count}",
    other: "නොකියවූ {count}",
  },
  "chat.presence.active": {
    one: "සක්‍රිය {count}",
    other: "සක්‍රිය {count}",
  },
  "chat.presence.nearby": {
    one: "අසල {count}",
    other: "අසල {count}",
  },
  "chat.presence.members": {
    one: "සාමාජිකයන් {count}",
    other: "සාමාජිකයන් {count}",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "පෞද්ගලික කණ්ඩායම  ·  සාමාජිකයන් {count}",
    other: "පෞද්ගලික කණ්ඩායම  ·  සාමාජිකයන් {count}",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "ඉතිරි {count}",
    other: "ඉතිරි {count}",
  },
  "chat.thread.queued_more": {
    one: "තවත් {count}ක් යැවීමට පොරොත්තුවෙන්",
    other: "තවත් {count}ක් යැවීමට පොරොත්තුවෙන්",
  },
  "chat.thread.across_bridge": {
    one: "පාලමෙන් එපිට පුද්ගලයන් {count}",
    other: "පාලමෙන් එපිට පුද්ගලයන් {count}",
  },
  "chat.thread.go_back_unread": {
    one: "ආපසු යන්න, නොකියවූ {count}",
    other: "ආපසු යන්න, නොකියවූ {count}",
  },
  "chat.thread.notices_new": {
    one: "මෙම නාලිකාවේ දැන්වීම්, නව {count}",
    other: "මෙම නාලිකාවේ දැන්වීම්, නව {count}",
  },
  "chat.thread.jump_latest_new": {
    one: "නවතම පණිවිඩයට යන්න, නව {count}",
    other: "නවතම පණිවිඩයට යන්න, නව {count}",
  },
  "chat.board.urgent_many": {
    one: "නව හදිසි දැන්වීම් {count} · දැන්වීම් විවෘත කරන්න",
    other: "නව හදිසි දැන්වීම් {count} · දැන්වීම් විවෘත කරන්න",
  },
  "chat.select.count": {
    one: "තෝරාගත් {count}",
    other: "තෝරාගත් {count}",
  },
  "chat.select.forward": {
    one: "පණිවිඩ {count} ඉදිරියට යවන්න",
    other: "පණිවිඩ {count} ඉදිරියට යවන්න",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "සාමාජිකයන් {count}න් {reachable}කට ළඟා විය හැක",
    other: "සාමාජිකයන් {count}න් {reachable}කට ළඟා විය හැක",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "කතා කරන්නන් {count}",
    other: "කතා කරන්නන් {count}",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count}ක් එක් කරන්න",
    other: "{count}ක් එක් කරන්න",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "පැය {count}කින් මැකී යයි",
    other: "පැය {count}කින් මැකී යයි",
  },
  "chat.notices.fades_in_days": {
    one: "දින {count}කින් මැකී යයි",
    other: "දින {count}කින් මැකී යයි",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "මෙම ලැයිස්තුවේ දැනුම්දීම් {count}ක් ඇත. හිස් කිරීමෙන් ඒවා මෙතැනින් පමණක් ඉවත් වන අතර, පණිවිඩ ඒවායේ සංවාදවල නොකියවූ ලෙස පවතී. සියල්ල කියවූ ලෙස සලකුණු කිරීමෙන් දෙකම හිස් වේ.",
    other:
      "මෙම ලැයිස්තුවේ දැනුම්දීම් {count}ක් ඇත. හිස් කිරීමෙන් ඒවා මෙතැනින් පමණක් ඉවත් වන අතර, පණිවිඩ ඒවායේ සංවාදවල නොකියවූ ලෙස පවතී. සියල්ල කියවූ ලෙස සලකුණු කිරීමෙන් දෙකම හිස් වේ.",
  },
  "chat.notif.clear_all_a11y": {
    one: "දැනුම්දීම් {count} හිස් කරන්න",
    other: "සියලු දැනුම්දීම් {count} හිස් කරන්න",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "පොදු කාමරයක එක් පුද්ගලයෙකුගෙන් අඛණ්ඩව පෙන්වන්නේ පණිවිඩ {count}ක් පමණි, එබැවින් ඉතිරිය නැති වනු ඇත. වරකට අඩුවෙන් ඉදිරියට යවන්න.",
    other:
      "පොදු කාමරයක එක් පුද්ගලයෙකුගෙන් අඛණ්ඩව පෙන්වන්නේ පණිවිඩ {count}ක් පමණි, එබැවින් ඉතිරිය නැති වනු ඇත. වරකට අඩුවෙන් ඉදිරියට යවන්න.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "මෙෂ් පාලම ක්‍රියාත්මකයි · පාලමෙන් එපිට පුද්ගලයන් {count}",
    other: "මෙෂ් පාලම ක්‍රියාත්මකයි · පාලමෙන් එපිට පුද්ගලයන් {count}",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "පරාසය තුළ පුද්ගලයන් {count}",
    other: "පරාසය තුළ පුද්ගලයන් {count}",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "පියවර {count}ක් දුරින්",
    other: "පියවර {count}ක් දුරින්",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "ගාස්තු අවසන් වරට පරීක්ෂා කළේ දින {count}කට පෙරය. එතැන් සිට මෙම ටංකශාලාව එහි ගාස්තුව වැඩි කර ඇත්නම්, යැවීමට තව ටිකක් වැඩි වියදමක් විය හැක.",
    other:
      "ගාස්තු අවසන් වරට පරීක්ෂා කළේ දින {count}කට පෙරය. එතැන් සිට මෙම ටංකශාලාව එහි ගාස්තුව වැඩි කර ඇත්නම්, යැවීමට තව ටිකක් වැඩි වියදමක් විය හැක.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ශේෂය ටංකශාලා {count}ක් අතර බෙදී ඇත. එය එකකට ගෙන යන්න.",
    other: "ශේෂය ටංකශාලා {count}ක් අතර බෙදී ඇත. එය එකකට ගෙන යන්න.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "තහවුරු නොකළ {count}",
    other: "තහවුරු නොකළ {count}",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} හි ගෙවීම් {count}ක් තවම සම්පූර්ණ වී නැත. ටංකශාලාව ඉවත් කිරීමෙන් ඒවා අතහැර දමන අතර, ඒවායින් තවමත් ආපසු ලැබිය හැකි ඕනෑම දෙයක්ද නැති වේ.",
    other:
      "{mint} හි ගෙවීම් {count}ක් තවම සම්පූර්ණ වී නැත. ටංකශාලාව ඉවත් කිරීමෙන් ඒවා අතහැර දමන අතර, ඒවායින් තවමත් ආපසු ලැබිය හැකි ඕනෑම දෙයක්ද නැති වේ.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "මුදල් එක් කිරීම් {count}ක් ගෙවීම සඳහා පොරොත්තුවෙන් පවතී. යෙදුම විවෘත කරන සෑම වරම නැවත පරීක්ෂා කෙරේ.",
    other:
      "මුදල් එක් කිරීම් {count}ක් ගෙවීම සඳහා පොරොත්තුවෙන් පවතී. යෙදුම විවෘත කරන සෑම වරම නැවත පරීක්ෂා කෙරේ.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} වෙතින් වියදම් නොකළ කාසි {count}ක් ප්‍රතිසාධනය කරන ලදී.",
    other: "{mints} වෙතින් වියදම් නොකළ කාසි {count}ක් ප්‍රතිසාධනය කරන ලදී.",
  },
  "wallet.backup.already_held": {
    one: "සොයාගත් කාසි {count}ක් දැනටමත් මෙම පසුම්බියේ ඇති බැවින්, ඒවා නැවත ගණන් නොකෙරිණි.",
    other:
      "සොයාගත් කාසි {count}ක් දැනටමත් මෙම පසුම්බියේ ඇති බැවින්, ඒවා නැවත ගණන් නොකෙරිණි.",
  },
  "wallet.backup.already_spent": {
    one: "කාසි {count}ක් සොයා ගත් නමුත් ඒවා දැනටමත් වියදම් කර ඇති බැවින්, කිසිවක් බැර නොකෙරිණි. එය සාමාන්‍යයි: ඔබ කවදා හෝ වියදම් කළ සෑම කාසියක්ම ටංකශාලාව තබා ගන්නා වාර්තාවල තවමත් දිස් වේ.",
    other:
      "කාසි {count}ක් සොයා ගත් නමුත් ඒවා දැනටමත් වියදම් කර ඇති බැවින්, කිසිවක් බැර නොකෙරිණි. එය සාමාන්‍යයි: ඔබ කවදා හෝ වියදම් කළ සෑම කාසියක්ම ටංකශාලාව තබා ගන්නා වාර්තාවල තවමත් දිස් වේ.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "කාසි {count}ක් දැනටමත් වියදම් කර තිබූ බැවින් ඉවත් කරන ලදී.",
    other: "කාසි {count}ක් දැනටමත් වියදම් කර තිබූ බැවින් ඉවත් කරන ලදී.",
  },
  "wallet.activity.show_more": {
    one: "තවත් {count}ක් පෙන්වන්න",
    other: "තවත් {count}ක් පෙන්වන්න",
  },
  "wallet.activity.show_more_a11y": {
    one: "තවත් ගෙවීම් {count}ක් පෙන්වන්න",
    other: "තවත් ගෙවීම් {count}ක් පෙන්වන්න",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "තත්පර {count}",
    other: "තත්පර {count}",
  },
  "settings.general.retention_days": {
    one: "දින {count}",
    other: "දින {count}",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max}න් {count}ක් එක් කර ඇත",
    other: "{max}න් {count}ක් එක් කර ඇත",
  },
  "settings.network.relay_limit": {
    one: "ඔබට රිලේ {count}ක් එක් කළ හැක. තවත් එකක් එක් කිරීමට එය ඉවත් කරන්න.",
    other: "ඔබට රිලේ {count}ක් එක් කළ හැක. තවත් එකක් එක් කිරීමට එකක් ඉවත් කරන්න.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "රේඩියෝ සබැඳුම් {count}ක් විවෘතයි",
    other: "රේඩියෝ සබැඳුම් {count}ක් විවෘතයි",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "හුවමාරු {count}",
    other: "හුවමාරු {count}",
  },
  "transfer.badge.a11y": {
    one: "{label}, සියයට {count}. සංවාදය විවෘත කරන්න.",
    other: "{label}, සියයට {count}. සංවාදය විවෘත කරන්න.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "අසල කෙනෙක් සිටී",
    one: "අසල පුද්ගලයන් {count}",
    other: "අසල පුද්ගලයන් {count}",
  },
};

export const si = { strings, plurals };

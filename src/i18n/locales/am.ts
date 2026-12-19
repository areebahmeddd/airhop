// am: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ተመለስ",
  "common.close": "ዝጋ",
  "common.cancel": "ሰርዝ",
  "common.ok": "እሺ",
  "common.done": "ተጠናቋል",
  "common.continue": "ቀጥል",
  "common.try_again": "እንደገና ሞክር",
  "common.camera_failed": "ካሜራውን መክፈት አልተቻለም",
  "common.add": "ጨምር",
  "common.remove": "አስወግድ",
  "common.delete": "አጥፋ",
  "common.copy": "ቅዳ",
  "common.copied": "ተቀድቷል",
  "common.share": "አጋራ",
  "common.settings": "ቅንብሮች",
  "common.on": "በርቷል",
  "common.off": "ጠፍቷል",

  // ---- Dates ----
  "format.today": "ዛሬ",
  "format.yesterday": "ትናንት",
  "format.just_now": "አሁን",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ውይይቶች",
  "nav.tab.mesh": "ሜሽ",
  "nav.tab.wallet": "ቦርሳ",
  "nav.tab.profile": "አንተ",
  "a11y.tab.new_peers": "{label}፣ በአቅራቢያ አዲስ ሰው",
  "nav.notifications": "ማሳወቂያዎች",
  "chat.subtab.channels": "ሰርጦች",
  "chat.subtab.direct": "ቀጥተኛ",
  "chat.subtab.dms": "ቀጥተኛ መልእክቶች",
  "chat.search.placeholder": "ውይይቶችን ፈልግ…",
  "chat.search.a11y": "ውይይቶችንና መልእክቶችን ፈልግ",
  "chat.search.close": "ፍለጋን ዝጋ",
  "chat.search.clear": "ፍለጋን አጽዳ",
  "chat.filter.a11y": "ውይይቶችን አጣራ",
  "chat.filter.all": "ሁሉም",
  "chat.filter.unread": "ያልተነበበ",
  "chat.filter.groups": "ቡድኖች",
  "chat.filter.verified": "የተረጋገጠ",
  "chat.filter.nearby": "በአቅራቢያ",
  "chat.filter.private": "የግል",
  "chat.filter.none": "ከዚህ ማጣሪያ ጋር የሚዛመድ ውይይት የለም",
  "mesh.view.radar": "የራዳር እይታ",
  "mesh.view.list": "የዝርዝር እይታ",
  "mesh.view.radar_short": "ራዳር",
  "mesh.view.list_short": "ዝርዝር",

  // ---- Legal document names ----
  "legal.last_updated": "መጨረሻ የተዘመነው፦ {date}",
  "legal.terms": "የአገልግሎት ውሎች",
  "legal.privacy": "የግላዊነት መመሪያ",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "የግል ሜሽ ግንኙነት",
  "onboarding.welcome.cta": "ጀምር",
  "onboarding.welcome.cta_hint": "ለመቀጠል ከታች ያሉትን ውሎች ተቀበል",
  "onboarding.welcome.consent_a11y": "የአገልግሎት ውሎችንና የግላዊነት መመሪያን መቀበል",
  "onboarding.welcome.open_terms": "የአገልግሎት ውሎችን ክፈት",
  "onboarding.welcome.open_privacy": "የግላዊነት መመሪያን ክፈት",
  "onboarding.welcome.consent": "{cta} በመንካት {terms} እና {privacy} ን ተቀብለሃል።",
  "onboarding.welcome.transfer": "ከሌላ ስልክ አስተላልፍ",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "ማንነትህ እየተፈጠረ ነው",
  "onboarding.identity.body":
    "በዚህ መሣሪያ ላይ የምስጠራ ቁልፎችህ እየተፈጠሩ ናቸው።\nምንም ነገር ወደ የትም አይላክም።",
  "onboarding.identity.failed_heading": "ቁልፎችህ ሊፈጠሩ አልቻሉም",
  "onboarding.identity.failed_body":
    "ይህ መሣሪያ Airhop በአስተማማኝ ሁኔታ እንዲያስቀምጣቸው አልፈቀደም። እንደገና ሞክር፣ ወይም ስልክህን አጥፍተህ አብርተህ Airhop ን እንደገና ክፈት።",
  "onboarding.identity.steps_list_a11y":
    "ደረጃዎች፦ {first}። {second}። {third}። {fourth}።",
  "onboarding.identity.step.x25519": "የX25519 ቋሚ ቁልፍ ጥምረት እየተፈጠረ ነው",
  "onboarding.identity.step.ed25519": "የEd25519 መፈረሚያ ቁልፍ ጥምረት እየተፈጠረ ነው",
  "onboarding.identity.step.keychain": "ቁልፎች በስርዓቱ ቁልፍ ማከማቻ ውስጥ እየተቀመጡ ነው",
  "onboarding.identity.step.peer_id": "የአቻ መለያ እየተወሰደ ነው",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "በሜሽ ላይ ያለህ ስም",
  "onboarding.username.peer_id": "የአቻ መለያ",
  "onboarding.username.card_full_a11y":
    "በሜሽ ላይ ያለህ ስም {username} ነው። የአቻ መለያ {peerID}። ስልተ ቀመር፦ {algorithm}። ማከማቻ፦ {storage}። መለያ ያስፈልጋል፦ {account}።",
  "onboarding.username.explanation":
    "ይህ የተጠቃሚ ስም ከይፋዊ ቁልፍህ በተወሰነ ስሌት ይመነጫል። የአቻ መለያህን በሚያይ በእያንዳንዱ መሣሪያ ላይ አንድ አይነት ነው።",
  "onboarding.username.cta": "ወደ Airhop ግባ",
  "onboarding.username.prop.algorithm": "ስልተ ቀመር",
  "onboarding.username.prop.storage": "ማከማቻ",
  "onboarding.username.prop.storage_value": "የስርዓቱ ቁልፍ ማከማቻ ብቻ",
  "onboarding.username.prop.account": "መለያ ያስፈልጋል",
  "onboarding.username.prop.account_value": "አያስፈልግም",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "ከሌላ ስልክ አስተላልፍ",
  "onboarding.transfer.preparing": "በመዘጋጀት ላይ",
  "onboarding.transfer.scan_heading": "ይህን ኮድ በአሮጌው ስልክህ ቃኝ",
  "onboarding.transfer.step_open": "በአሮጌው ስልክህ Airhop ን ክፈት",
  "onboarding.transfer.step_go": "ወደ {tab} ሂድ፣ ከዚያ {row} ን ምረጥ",
  "onboarding.transfer.step_scan": "ወደዚህ ኮድ አነጣጥረው",
  "onboarding.transfer.network_note":
    "ሁለቱም ስልኮች በአንድ Wi-Fi ወይም ሆትስፖት ላይ መሆን አለባቸው። ምንም በኢንተርኔት አያልፍም።",
  "onboarding.transfer.qr_a11y": "የማስተላለፊያ ኮድ። በአሮጌው ስልክህ ላይ ባለው Airhop ቃኘው።",
  "onboarding.transfer.offline_title": "ከWi-Fi ጋር ተገናኝ",
  "onboarding.transfer.offline_body":
    "ሁለቱንም ስልኮች በአንድ Wi-Fi ላይ አድርግ፣ ወይም በአንዱ ላይ ሆትስፖት አብራና ከሌላው ተቀላቀለው። ኢንተርኔት አያስፈልግም።",
  "onboarding.transfer.incoming": "{name} በመተላለፍ ላይ",
  "onboarding.transfer.confirm_title": "አሮጌውን ስልክህን ፈትሽ",
  "onboarding.transfer.confirm_body":
    "አሮጌው ስልክህ እነዚህን ተመሳሳይ ቃላት ማሳየት አለበት። የተለዩ ቃላት ካሳየ ወይም ምንም ካላሳየ ሰርዝ።",
  "onboarding.transfer.confirm_cta": "ይመሳሰላሉ",
  "onboarding.transfer.waiting_old": "በአሮጌው ስልክህ ላይ «{action}» የሚለውን ንካ",
  "onboarding.transfer.receiving": "በመቀበል ላይ {percent}%",
  "onboarding.transfer.saving": "ወደዚህ ስልክ በማስቀመጥ ላይ",
  "onboarding.transfer.releasing": "በአሮጌው ስልክህ ላይ በማጠናቀቅ ላይ",
  "onboarding.transfer.keep_open": "ይህ እስኪጠናቀቅ ድረስ ሁለቱንም ስልኮች ክፍት አድርገህ ያዝ።",
  "onboarding.transfer.check_title": "አሮጌውን ስልክህን ፈትሽ",
  "onboarding.transfer.check_body":
    "ሁሉም ነገር በዚህ ስልክ ላይ ነው። ከመቀጠልህ በፊት አሮጌው ስልክህ መጽዳቱን እንደሚያሳይ አረጋግጥ፣ ወይም በእሱ ላይ ይህን ስልክ አጽዳ የሚለውን ምረጥ።",
  "onboarding.transfer.failed_title": "ማስተላለፉ አልተጠናቀቀም",
  "onboarding.transfer.failed_canceled":
    "ማስተላለፉ በአሮጌው ስልክህ ላይ ተሰርዟል። እዚህ ምንም አልተቀመጠም።",
  "onboarding.transfer.failed_interrupted": "ግንኙነቱ ተቋርጧል። እዚህ ምንም አልተቀመጠም።",
  "onboarding.transfer.failed_storage":
    "ይህ ስልክ የደረሰውን ማስቀመጥ አልቻለም፤ ስለዚህ ምንም አልተያዘም።",
  "onboarding.transfer.failed_incompatible":
    "አሮጌው ስልክህ አዲስ የAirhop ስሪት ይጠቀማል። ይህን ስልክ አዘምንና እንደገና ሞክር።",
  "onboarding.transfer.failed_unavailable":
    "ይህ ስልክ የአካባቢ አውታረ መረብ ግንኙነት መክፈት አይችልም።",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "እንኳን ወደ Airhop በደህና መጣህ!",
  "onboarding.hello.p1":
    "Airhop በbitchat ላይ ተመስርቶ የተሠራ ራሱን የቻለ ክፍት ምንጭ የጎን ፕሮጀክት ነው። ከbitchat ፕሮጀክት ጋር ግንኙነት የለውም፣ በእሱም አልተደገፈም፤ እንዲሁም ነባር መተግበሪያ ወይም አገልግሎትን የመምሰል ነገር አይደለም። መገንባቱንና ከማህበረሰቡ ጋር መጋራቱን የምወደው ነገር ብቻ ነው።",
  "onboarding.hello.p2":
    "ይህ የመጀመሪያው የiOS እና የAndroid ልቀት ነው፤ ስለዚህ ከጓደኞቼ ጋር ብሞክረውም ጥቂት ስህተቶች ልታገኝ ትችላለህ። ካጋጠመህ፣ ወይም ስለ አንድ ባህሪ ሐሳብ ካለህ፣ ብትነግረኝ ደስ ይለኛል። በ{github} ላይ issue ክፈት ወይም በ{email} ኢሜይል ላክልኝ።",
  "onboarding.hello.p3":
    "Airhop ጠቃሚ ሆኖ ካገኘኸው በ{github} ላይ ኮከብ መስጠት ወይም በ{store} ላይ ግምገማ መጻፍ አስብበት። ይህ ብዙ ሰዎች ፕሮጀክቱን እንዲያገኙት ይረዳል። ስለሞከርከው እናመሰግናለን!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ስልክህ ከመጠየቁ በፊት",
  "onboarding.primer.lede": "እያንዳንዱ ምን እንደሚሠራ፣ እና ምን እንደማይሠራ ይኸውልህ።",
  "onboarding.primer.bluetooth.title": "ብሉቱዝ",
  "onboarding.primer.bluetooth.body":
    "በአቅራቢያ ያሉ መሣሪያዎችን ያገኛል፤ በመካከላቸውም መልእክቶችን ያስተላልፋል። ሜሹ የሚፈጠረው በዚህ ነው፤ ያለ ኢንተርኔት ግንኙነትም ይሠራል።",
  "onboarding.primer.location.title": "አካባቢ",
  "onboarding.primer.location.body":
    "ከሰፈር እስከ ክልል ድረስ በአቅራቢያ ባሉ የአካባቢ ሰርጦች ውስጥ ያስገባሃል። Airhop ፈጽሞ አይከታተልህም፤ ትክክለኛ አካባቢህም ከመሣሪያህ ፈጽሞ አይወጣም።",
  "onboarding.primer.notifications.title": "ማሳወቂያዎች",
  "onboarding.primer.notifications.body":
    "መተግበሪያው ተዘግቶም እንኳ ስለ አዲስ መልእክቶች ማሳወቂያ ተቀበል። ማሳወቂያዎች የሚፈጠሩት በመሣሪያህ ውስጥ ነው፤ ምንም አገልጋይ አይሳተፍም።",
  "onboarding.primer.footnote":
    "እምቢ ማለት ትችላለህ። መልእክቶች አሁንም በኢንተርኔት ይተላለፋሉ፤ በኋላም በቅንብሮች ውስጥ ሐሳብህን መቀየር ትችላለህ።",
  "onboarding.primer.cta_a11y": "ወደ የፈቃድ ጥያቄዎች ቀጥል",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "የብሉቱዝ መዳረሻ",
  "permission.bluetooth.purpose": "በሜሽ ላይ በአቅራቢያ ያሉ መሣሪያዎችን ለማግኘት",
  "permission.location.label": "የአካባቢ መዳረሻ",
  "permission.location.purpose": "ከብሉቱዝ ክልል ባሻገር የአካባቢ ሰርጦችን ለመድረስ",
  "permission.open_settings": "ቅንብሮችን ክፈት",
  "permission.not_now": "አሁን አይደለም",
  "permission.blocked_title": "{label} ጠፍቷል",
  "permission.blocked_body": "{purpose} በቅንብሮች ውስጥ አብራው።",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "የሆነ ችግር ተፈጠረ",
  "error.boundary.body": "Airhop ያልተጠበቀ ችግር አጋጠመውና ያሳይ የነበረውን ማቆም ነበረበት።",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ቁልፎችህን መክፈት አልተቻለም",
  "launch.keys_unreadable_body":
    "ስልክህ የAirhop ቁልፎችን አልከፈተም። ስልኩን ክፈትና እንደገና ሞክር።",
  "launch.start_over": "አጽዳና እንደገና ጀምር",
  "launch.start_over_confirm_title": "ይህ ስልክ ይጽዳ?",
  "launch.start_over_confirm_body":
    "በዚህ ስልክ ላይ ያሉት ማንነትህ፣ መልእክቶችህ፣ እውቂያዎችህና ቦርሳህ ይጠፋሉ፤ እንደ አዲስ ሰው እንደገና ትጀምራለህ። ይህ ሊመለስ አይችልም።",

  // ---- App lock ----
  "lock.title": "Airhop ተቆልፏል",
  "lock.body": "በስልክህ የማያ ገጽ መቆለፊያ ክፈተው።",
  "lock.unlock": "ክፈት",
  "lock.auth_prompt": "Airhopን ለመክፈት አንተ መሆንህን አረጋግጥ",

  // ---- Chats: channel list ----
  "chat.channels.default": "ነባሪ ሰርጦች",
  "chat.channels.yours": "የአንተ ሰርጦች",
  "chat.channels.none": "ገና ሰርጦች የሉም",
  "chat.channels.none_hint": "ለመቀላቀል ወይም ለመፍጠር ከላይ {plus} ን ንካ።",
  "chat.channels.none_desc":
    "ገና ሰርጦች የሉም። ለመቀላቀል ወይም ለመፍጠር በራስጌው ላይ ያለውን የመጨመሪያ ቁልፍ ተጠቀም።",
  "chat.channels.show_fewer": "ጥቂት ነባሪ ሰርጦችን አሳይ",
  "chat.channels.show_less": "ጥቂት አሳይ",
  "chat.channels.info": "የሰርጥ መረጃ",
  "chat.channels.pin": "ሰርጥን ሰካ",
  "chat.channels.unpin": "የሰርጥ ሰካታን አንሳ",
  "chat.channels.mute": "ሰርጥን ድምፅ አጥፋ",
  "chat.channels.unmute": "የሰርጥ ድምፅ መልስ",
  "chat.channels.leave": "ሰርጡን ልቀቅ",
  "chat.channels.leave_confirm": "ልቀቅ",
  "chat.channels.clear_body": "በ{name} ውስጥ ያሉ ሁሉም መልእክቶች ይሰረዙ? ይህ ሊመለስ አይችልም።",
  "chat.channels.leave_body":
    "{name} ን ትለቃለህ? መልእክቶቹን መቀበል ታቆማለህ፤ ታሪኩም ከዚህ መሣሪያ ይወገዳል።",
  "chat.channels.more_options": "ለ{name} ተጨማሪ አማራጮች",
  "chat.channels.row_hint": "ለተጨማሪ አማራጮች ሁለቴ ንካና ያዝ",
  "chat.channels.teleported_tag": "{level}  ·  ከርቀት",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ውይይቱን አጽዳ",
  "chat.dm.remove_contact": "እውቂያን አስወግድ",
  "chat.dm.block": "ይህን አቻ አግድ",
  "chat.dm.block_confirm": "አግድ",
  "chat.dm.delete": "ውይይቱን ሰርዝ",
  "chat.dm.delete_body":
    "ይህ ውይይቱን ከዝርዝርህ ያስወግዳል፤ መልእክቶቹንም ይሰርዛል። እውቂያው ይቀራል፤ ከእነሱ የሚመጣ አዲስ መልእክትም አዲስ ውይይት ይጀምራል።",
  "chat.dm.in_range": "በክልል ውስጥ",
  "chat.dm.row_hint": "ለተጨማሪ አማራጮች ሁለቴ ንካና ያዝ",
  "chat.dm.none": "ቀጥተኛ መልእክቶች የሉም",
  "chat.dm.none_desc": "የተመሰጠረ ቀጥተኛ መልእክት ለመጀመር ወደ ሜሽ ትር ሂድና አንድ አቻ ንካ።",
  "chat.dm.contact_info": "የእውቂያ መረጃ",
  "chat.group.info": "የቡድን መረጃ",
  "chat.dm.pin": "ውይይቱን ሰካ",
  "chat.dm.unpin": "የውይይቱን ሰካታ አንሳ",
  "chat.dm.mute": "ውይይቱን ድምፅ አጥፋ",
  "chat.dm.unmute": "የውይይቱን ድምፅ መልስ",
  "chat.dm.clear_body": "ከ{name} ጋር ያሉ ሁሉም መልእክቶች ይሰረዙ? ይህ ሊመለስ አይችልም።",
  "chat.dm.remove_contact_body":
    "{name} ይወገድ? ይህ ውይይቱን ይሰርዛል፤ እውቂያውንም ይረሳል። እንደገና መልእክት ከላኩ አሁንም ሊደርሱህ ይችላሉ።",
  "chat.dm.block_body":
    "{name} ይታገድ? በሜሽ ትር ላይ አታያቸውም፤ ከእነሱም መልእክት አትቀበልም፤ በአቅራቢያ ቢሆኑም እንኳ።",
  "chat.dm.more_options": "ለ{name} ተጨማሪ አማራጮች",
  "chat.dm.remove_contact_short": "እውቂያን አስወግድ",
  "chat.dm.block_short": "እውቂያን አግድ",
  "chat.dm.signing_key_refused":
    "አንድ ሰው ለ{name} የተለየ ቁልፍ አቀረበ፣ Airhop ግን አልተቀበለውም። ይህ ውይይት የነበረውን ቁልፍ ይይዛል።",
  "chat.dm.delete_short": "ውይይቱን ሰርዝ",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "መልእክቶችን አጽዳ",
  "chat.clear_confirm": "አጽዳ",
  "chat.group_badge": "ቡድን",
  "chat.more": "ተጨማሪ",
  "chat.no_messages": "ገና መልእክቶች የሉም",
  "chat.sender_preview": "{sender}፦ {preview}",
  "chat.draft_preview": "ረቂቅ፦ {draft}",
  "chat.presence.nearby_none": "በአቅራቢያ ማንም የለም",
  "chat.presence.active_none": "ንቁ ማንም የለም",
  "chat.you": "አንተ",
  "chat.a11y.channel": "ሰርጥ {name}",
  "chat.a11y.group": "ቡድን {name}",
  "chat.a11y.muted": "ድምፅ ጠፍቷል",
  "chat.a11y.pinned": "ተሰክቷል",
  "chat.pin_limit": "ቢበዛ {max} ውይይቶችን መሰካት ይቻላል",
  "chat.pin_limit_body": "ቦታ ለማግኘት አንዱን ይንቀሉ።",

  // ---- Chats: start something new ----
  "chat.new.title": "አዲስ ነገር ጀምር",
  "chat.new.channel": "የግል ሰርጥ ፍጠር",
  "chat.new.channel_label": "የግል ሰርጥ",
  "chat.new.channel_desc":
    "አገናኙ ያለው ማንኛውም ሰው ሊቀላቀለው የሚችል ክፍል። አንድ ፍጠር፣ ወይም በተላከልህ አገናኝ ተቀላቀል።",
  "chat.new.group": "የግል ቡድን ፍጠር",
  "chat.new.group_label": "የግል ቡድን",
  "chat.new.group_desc": "የተወሰኑ ሰዎችን ይምረጡ። እስከ 64። በብሉቱዝ፣ ኢንተርኔት ሲበራም በእሱ።",
  "chat.new.place": "በጂኦሃሽ ወደ አንድ ቦታ ሂድ",
  "chat.new.place_label": "ወደ አንድ ቦታ ሂድ",
  "chat.new.place_desc": "የየትኛውንም ቦታ የአካባቢ ሰርጥ በጂኦሃሹ ክፈት።",
  "chat.new.reach": "ተደራሽነት",
  "chat.new.reach_internet": "አባላትን በብሉቱዝና በኢንተርኔት ይደርሳል።",
  "chat.new.reach_mesh": "በብሉቱዝ ክልል ውስጥ ይሠራል፤ በኢንተርኔት አይደለም።",
  "chat.new.reach_internet_desc":
    "አባላትን በኢንተርኔትም ይደርሳል። አስተላላፊዎች ሰርጡ ንቁ መሆኑን ማየት ይችላሉ፤ መልእክቶቹን ወይም ማን እንዳለበት ግን ፈጽሞ አያዩም።",
  "chat.new.reach_mesh_desc":
    "በአካባቢው ሜሽ ላይ ይቆያል። በጣም ግላዊ ነው፤ ከብሉቱዝ ክልል ውጭ ምንም አይወጣም።",
  "chat.new.join_link": "በግብዣ አገናኝ የግል ሰርጥ ተቀላቀል",
  "chat.new.back_to_chooser": "ወደ ምርጫው ተመለስ",
  "chat.new.create_channel": "ሰርጥ ፍጠር",
  "chat.new.name_required": "መጀመሪያ የሰርጥ ስም አስገባ",
  "chat.new.name_taken": "ያ ስም አስቀድሞ ተይዟል",
  "chat.new.create": "ፍጠር",
  "chat.new.e2ee": "ከጫፍ እስከ ጫፍ የተመሰጠረ። መልእክቶቹን ማንበብ የሚችሉት አባላት ብቻ ናቸው።",
  "chat.new.invite_only":
    "በግብዣ ብቻ። አገናኙን ያጋራኸው ማንኛውም ሰው ሊቀላቀል ይችላል። ከሌሎች ሁሉ ተደብቆ ይቆያል፤ በአቅራቢያ ካሉ አቻዎችም እንኳ።",
  "chat.new.name_exists": "በዚህ ስም ሰርጥ አስቀድሞ አለ።",
  "chat.new.reach_bluetooth_chip": "ብሉቱዝ ብቻ",
  "chat.new.reach_internet_chip": "ብሉቱዝ + ኢንተርኔት",
  "chat.new.have_link": "በግብዣ አገናኝ ተቀላቀል",

  // ---- Chats: join by link ----
  "chat.join.title": "በአገናኝ ተቀላቀል",
  "chat.join.not_airhop": "ያ የAirhop አገናኝ አይደለም።",
  "chat.join.reach_internet": "አባላትን በብሉቱዝና በኢንተርኔት ይደርሳል።",
  "chat.join.reach_mesh": "በብሉቱዝ ክልል ውስጥ ይቆያል።",
  "chat.join.contact_card": "የእውቂያ ኮድ። ወደ እውቂያዎችህ ይጨምራቸዋል፤ ውይይቱንም ይከፍታል።",
  "chat.join.unverified": "ያ አገናኝ ሊረጋገጥ አልቻለም",
  "chat.join.unverified_body":
    "የእውቂያ ኮዱ ከራሱ ቁልፎች ጋር አይዛመድም፤ ስለዚህ አልተጨመረም። አዲስ እንዲልኩልህ ጠይቃቸው።",
  "chat.join.paste": "ከቅንጥብ ሰሌዳ ለጥፍ",
  "chat.join.join": "ተቀላቀል",
  "chat.join.public_channel": "ይፋዊ ሰርጥ {name}። በአቅራቢያ ያለ ማንኛውም ሰው ሊያነበው ይችላል።",
  "chat.join.private_channel": "የግል ሰርጥ {name}። {reach}",
  "chat.join.dm_with": "ከ{name} ጋር ቀጥተኛ መልእክት።",
  "chat.join.joined_as": "እንደ {name} ተቀላቅለሃል",
  "chat.join.name_clash_body":
    "አስቀድሞ በሌላ {name} ውስጥ ነህ። የሰርጥ ስሞች መለያዎች ብቻ ናቸው፤ ስለዚህ ይህ ግብዣ የራሱን ሰርጥ ከፍቷል፤ አንተ የነበርክበትም አልተነካም።",
  "chat.join.paste_hint":
    "የAirhop አገናኝ በairhop:// ይጀምራል። አንዱን እዚህ ለጥፍ፣ ወይም የተነካ አገናኝ የሞላውን ፈትሽ።",
  "chat.join.key_note":
    "የግል ሰርጥ ግብዣ ቁልፉን ይዞ ይመጣል፤ ስለዚህ መቀላቀሉ ወዲያውኑ ነው፤ ከሌላ ማንም ምንም አይጠየቅም።",
  "chat.join.offline_note":
    "ከመስመር ውጭ ይሠራል። አገናኙ የሚነበበው በዚህ መሣሪያ ላይ ነው፤ ሰርጡም ፈጣሪው እንዳዘጋጀው ያህል ይደርሳል።",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ያ ሕዋስ ሊከፈት አልቻለም። ከጥቂት ጊዜ በኋላ እንደገና ሞክር።",
  "chat.jump.title": "ወደ አንድ ቦታ ሂድ",
  "chat.jump.globe": "በሉሉ ላይ ምረጥ",
  "chat.jump.globe_note": "ወደ የትኛውም ቦታ አሽከርክር። ያለ ኢንተርኔት ይሠራል።",
  "chat.jump.saved": "የተቀመጡ ቦታዎች",
  "chat.jump.nearby": "በአቅራቢያ",
  "chat.jump.anywhere": "የየትኛውንም ቦታ ይፋዊ የአካባቢ ሰርጥ ክፈት፤ አንተ በሌለህበት ቦታም እንኳ።",
  "chat.jump.geohash_note": "ጂኦሃሹን አስገባ። አካባቢው በዚያ ሕዋስ ውስጥ የሚወድቅ ሁሉ ሰርጡን ይጋራል።",
  "chat.jump.teleport_note":
    "በአቅራቢያ ሳይሆን ከርቀት እንደመጣህ ትታያለህ። የሚደርሰው በኢንተርኔት ብቻ ነው።",
  "chat.jump.level_cell": "የ{level} ሕዋስ",
  "chat.jump.already_here": "አስቀድሞ እዚህ ነህ። ሂድ የ{name} ሰርጥህን ይከፍታል።",
  "chat.jump.dir.n": "ሰ",
  "chat.jump.dir.ne": "ሰምሥ",
  "chat.jump.dir.e": "ምሥ",
  "chat.jump.dir.se": "ደምሥ",
  "chat.jump.dir.s": "ደ",
  "chat.jump.dir.sw": "ደምዕ",
  "chat.jump.dir.w": "ምዕ",
  "chat.jump.dir.nw": "ሰምዕ",
  "chat.jump.open_n": "በሰሜን በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_ne": "በሰሜን ምሥራቅ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_e": "በምሥራቅ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_se": "በደቡብ ምሥራቅ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_s": "በደቡብ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_sw": "በደቡብ ምዕራብ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_w": "በምዕራብ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_nw": "በሰሜን ምዕራብ በኩል ያለውን ሕዋስ ክፈት",
  "chat.jump.open_place": "{name} ን ክፈት",
  "chat.jump.remove_place": "{name} ን ከተቀመጡ ቦታዎች አስወግድ",
  "chat.jump.go": "ሂድ",
  "chat.jump.how": "ጂኦሃሽ ለማግኘት፦ የአካባቢ ሰርጥ ክፈት > ስሙን ንካ > ከዚያ ቅዳው።",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ለማሽከርከር ጎትት · ለማጉላት ቆንጥጥ · ለማተኮር መታ አድርግ",
  "chat.globe.zoom_in": "ሕዋስ ለመምረጥ አጉላ",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "ወደ {cell} ሂድ",
  "chat.globe.larger": "ትልቅ ሕዋስ",
  "chat.globe.smaller": "ትንሽ ሕዋስ",
  "chat.globe.label": "ሉል፣ በ{cell} ላይ ያተኮረ",
  "chat.globe.adjust": "የሕዋሱን መጠን ለመቀየር ወደ ላይ ወይም ወደ ታች ጥረግ",

  // ---- Chats: private groups ----
  "chat.group.unreachable": "ሁሉንም አባላት መድረስ አልተቻለም። በአቅራቢያ ሲሆኑ እንደገና ሞክር።",
  "chat.group.you_were_added": "ወደ {name} ተጨምረሃል።",
  "chat.timer.you_set_1": "የሚጠፉ መልእክቶችን ወደ 1 ቀን አቀናብረዋል",
  "chat.timer.you_set_7": "የሚጠፉ መልእክቶችን ወደ 7 ቀናት አቀናብረዋል",
  "chat.timer.you_set_30": "የሚጠፉ መልእክቶችን ወደ 30 ቀናት አቀናብረዋል",
  "chat.timer.you_off": "የሚጠፉ መልእክቶችን አጥፍተዋል",
  "chat.timer.you_set_local_1": "የሚጠፉ መልእክቶችን በዚህ ስልክ ላይ ወደ 1 ቀን አቀናብረዋል",
  "chat.timer.you_set_local_7": "የሚጠፉ መልእክቶችን በዚህ ስልክ ላይ ወደ 7 ቀናት አቀናብረዋል",
  "chat.timer.you_set_local_30": "የሚጠፉ መልእክቶችን በዚህ ስልክ ላይ ወደ 30 ቀናት አቀናብረዋል",
  "chat.timer.you_off_local": "የሚጠፉ መልእክቶችን በዚህ ስልክ ላይ አጥፍተዋል",
  "chat.timer.peer_set_1": "{name} የሚጠፉ መልእክቶችን ወደ 1 ቀን አቀናብሯል",
  "chat.timer.peer_set_7": "{name} የሚጠፉ መልእክቶችን ወደ 7 ቀናት አቀናብሯል",
  "chat.timer.peer_set_30": "{name} የሚጠፉ መልእክቶችን ወደ 30 ቀናት አቀናብሯል",
  "chat.timer.peer_off": "{name} የሚጠፉ መልእክቶችን አጥፍቷል",
  "chat.timer.sheet_shared":
    "ከአሁን በኋላ ለሚላኩ መልእክቶች፣ በሁለቱም ስልኮች። በላኪው ስልክ ላይ እያንዳንዱ ከተላከበት ጊዜ ጀምሮ ይቆጠራል፣ በሌላኛው ስልክ ደግሞ መጀመሪያ ከተነበበበት ጊዜ ጀምሮ። ቅጽበታዊ ገጽ እይታዎችን መከላከል አይቻልም።",
  "chat.timer.sheet_pending":
    "በዚህ ስልክ ላይ ተቀናብሯል። በሚቀጥለው ጊዜ ስትገናኙ {name} ጋር ይደርሳል፣ ከዚያም በሁለቱም ስልኮች ላይ ይተገበራል።",
  "chat.timer.sheet_bitchat": "በዚህ ስልክ ብቻ። የ{name} መተግበሪያ የጋራ ሰዓት ቆጣሪን አይደግፍም።",
  "chat.timer.sheet_local":
    "ለአሁን በዚህ ስልክ ብቻ። የ{name} መተግበሪያ የጋራ ሰዓት ቆጣሪን የሚደግፍ ከሆነ፣ በሚቀጥለው ጊዜ ስትገናኙ ይደርሳቸዋል።",
  "chat.group.invited": "ወደ {name} ተጋብዘሃል።",
  "chat.group.invited_you": "ወደ {name} ጋብዞሃል",
  "chat.group.decline": "አትቀበል",
  "chat.group.decline_title": "ወደ {name} የቀረበውን ግብዣ አትቀበልም?",
  "chat.group.decline_body":
    "{name} በእውቂያዎችህ ውስጥ የለም። ይህንንም ሰው አግድ፤ ከዚያ በኋላ ከዚህ ሰው ግብዣዎችን ወይም መልእክቶችን አትቀበልም።",
  "chat.group.decline_block": "አትቀበል እና አግድ",
  "chat.group.you_were_removed": "ከ{name} ተወግደሃል። ከእንግዲህ እዚህ ማንበብም መላክም አትችልም።",
  "chat.group.removed_you": "ከ{name} አስወግዶሃል",
  "chat.group.add_failed": "እነሱን መጨመር አልተቻለም",
  "chat.group.add_failed_body":
    "ምንም አልተቀየረም። ወይ አሁን ሊደረስባቸው አልተቻለም፣ ወይ ቡድኑ በ64 ሞልቷል፣ ወይም አንተ ፈጣሪው አይደለህም።",
  "chat.group.remove_failed": "እነሱን ማስወገድ አልተቻለም",
  "chat.group.remove_failed_body":
    "ምንም አልተቀየረም። በቡድኑ ውስጥ ማን እንዳለ መቀየር የሚችለው ቡድኑን የፈጠረው ሰው ብቻ ነው።",
  "chat.group.leave_creator_body":
    "{name} ን ትለቃለህ? ይህን ቡድን የፈጠርከው አንተ ነህ፤ አባላትን መጨመርም ሆነ ማስወገድ የሚችለው ፈጣሪው ብቻ ስለሆነ ከለቀቅህ በኋላ ማንም ሊያደርገው አይችልም። ታሪኩም ከዚህ መሣሪያ ይወገዳል።",
  "chat.group.e2ee": "ከጫፍ እስከ ጫፍ የተመሰጠረ። መልእክቶቹን ማንበብ የሚችሉት አባላት ብቻ ናቸው።",
  "chat.group.cap":
    "እስከ 64 ሰዎች፣ በአንተ የተመረጡ። የግብዣ አገናኝ የለም፤ ስለዚህ አገናኝ ተላልፎለት የሚቀላቀል የለም።",
  "chat.group.reach":
    "በብሉቱዝ ክልል ውስጥ ያሉ አባላት መልእክቶቹን በቀጥታ ይቀበላሉ። ሌሎቹ ኢንተርኔት ሲበራ በእሱ፣ አለበለዚያ ወደ ክልል ሲመለሱ ይቀበላሉ።",
  "chat.group.members_label": "አባላት",
  "chat.group.none_in_range":
    "በክልል ውስጥ ማንም የለም። ቡድኑን ስትፈጥር አባላት በአቅራቢያ መሆን አለባቸው።",
  "chat.group.create_title": "ቡድን ፍጠር",
  "chat.group.name_placeholder": "የቡድን ስም",
  "chat.group.create": "ፍጠር",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "የአካባቢ ሜሽ · ብሉቱዝ ብቻ",
  "chat.scope.mesh_desc":
    "በብሉቱዝ ክልል ውስጥ (በግምት ከ10 እስከ 100 ሜትር) ያሉ መሣሪያዎችን ይደርሳል። ኢንተርኔት አያስፈልግም። ለአካባቢያዊ ቅንጅት ተስማሚ ነው።",
  "chat.scope.block": "የከተማ ብሎክ · ~100ሜ",
  "chat.scope.block_desc":
    "የከተማ ብሎክ ደረጃ ሽፋን። ከብሉቱዝ ክልል ውጭ ግን በአቅራቢያ ያሉ አቻዎች መሳተፍ እንዲችሉ መልእክቶች በኢንተርኔት ይሻገራሉ።",
  "chat.scope.neighborhood": "ሰፈር · ~1ኪሜ",
  "chat.scope.neighborhood_desc":
    "የሰፈር ሽፋን። በአስተላላፊ የተደገፈ ስለሆነ በአካባቢው ያሉ አቻዎች ቀጥተኛ የብሉቱዝ አገናኝ ባይኖርም ሊደረሱ ይችላሉ።",
  "chat.scope.city": "ከተማ · ~10ኪሜ",
  "chat.scope.city_desc":
    "የከተማ አቀፍ ሰርጥ። በመላው ከተማ ያሉ አቻዎችን ለመድረስ በአካባቢ የተመሠረቱ የኢንተርኔት አስተላላፊዎችን ይጠቀማል።",
  "chat.scope.province": "ዞን ወይም ክልል · ~100ኪሜ",
  "chat.scope.province_desc":
    "የዞን ወይም የክልል ሽፋን። በመቶዎች የሚቆጠሩ ኪሎሜትሮችን ለመድረስ በኢንተርኔት ይሻገራል።",
  "chat.scope.country": "አገር ወይም ክልል · ~1000ኪሜ",
  "chat.scope.country_desc":
    "የአገር አቀፍ ሽፋን። በአካባቢው ያለ ማንኛውም የAirhop ወይም የbitchat ተጠቃሚ ሊቀላቀልና መልእክቶችን ሊያነብ ይችላል።",
  "chat.transport.bluetooth": "ብሉቱዝ ብቻ",
  "chat.transport.both": "ብሉቱዝ + ኢንተርኔት",
  "chat.transport.internet": "ኢንተርኔት ብቻ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "ትእዛዝ /{cmd}፦ {hint}",
  "chat.cmd.hug_hint": "ሞቅ ያለ እቅፍ ላክ",
  "chat.cmd.slap_hint": "በትልቅ ዓሣ ምታ",
  "chat.cmd.emote_needs_target": "ማንን እንደሆነ ይግለጹ፣ ለምሳሌ /{command} @ስም",
  "chat.status.sending": "እየተላከ…",
  "chat.status.undo_send": "መላክን መልስ",
  "chat.status.undo": "መልስ",
  "chat.status.sent": "ተልኳል",
  "chat.status.received": "ደርሷል",
  "chat.status.failed": "አልተሳካም",
  "chat.status.canceled": "ተሰርዟል",
  "chat.status.waiting": "በመጠባበቅ ላይ",
  "chat.status.sending_short": "እየተላከ",
  "chat.status.receiving": "እየተቀበለ",
  "chat.thread.not_available": "እዚህ አይገኝም",
  "chat.thread.relay_no_media":
    "የማስተላለፊያ ኖድ መልዕክቶችን ያስተላልፋል፣ ነገር ግን ዓባሪዎችን ወይም የድምፅ መልዕክቶችን አይከፍትም።",
  "chat.thread.private_channel": "የግል ሰርጥ",
  "chat.thread.location_channel": "የአካባቢ ሰርጥ",
  "chat.thread.public_channel": "ይፋዊ ሰርጥ",
  "chat.thread.notices": "የዚህ ሰርጥ ማስታወቂያዎች",
  "chat.thread.invite": "አንድ ሰው ወደዚህ ሰርጥ ጋብዝ",
  "chat.thread.location_off": "አካባቢ ጠፍቷል · በአቅራቢያ ያሉ ሰዎችን ብቻ እየደረሰ ነው",
  "chat.thread.not_in_range": "በአቅራቢያ የለም። በኢንተርኔት እየተላከ ነው።",
  "chat.thread.not_nearby":
    "በአቅራቢያ የለም። ወደ ክልል ሲመለሱ ወይም በመስመር ላይ ሲሆኑ እናደርሰዋለን።",
  "chat.thread.no_keys": "መልእክት ለመላክ በብሉቱዝ ክልል ውስጥ መሆን ወይም ኮዳቸውን መቃኘት አለብህ።",
  "chat.geo.card_received":
    "{name} እውቂያውን አጋርቷል። አንዳችሁ ከተንቀሳቀሳችሁ በኋላም ማውራት እንድትቀጥሉ የአንተንም መልሰህ አጋራ።",
  "chat.geo.exchange_complete": "እውቂያዎች ተለዋውጠዋል። አሁን ከየትም ሆናችሁ መደራረስ ትችላላችሁ።",
  "chat.geo.keep_person": "ይህን ሰው አቆይ",
  "chat.geo.keep_person_desc":
    "አንዳችሁ ከተንቀሳቀሳችሁ በኋላም ማውራት እንድትቀጥሉ እውቂያህን አጋራ። ቋሚ ማንነትህን ያውቃሉ።",
  "chat.geo.card_sent": "ተጋርቷል · የእነሱን በመጠባበቅ ላይ",
  "chat.thread.left_cell":
    "ይህን አካባቢ ለቀሃል፤ ስለዚህ እዚህ ሊደርሱህ አይችሉም። ከየትም ሆናችሁ ማውራት ለመቀጠል እውቂያዎችን ተለዋወጡ።",
  "chat.thread.no_route": "አሁን ሊደረስባቸው አልተቻለም። መንገድ ሲገኝ መልእክቱ ይላካል።",
  "chat.thread.empty": "ገና መልእክቶች የሉም",
  "chat.thread.empty_desc": "የተመሰጠረ ውይይት ጀምር።",
  "chat.thread.jump_latest": "ወደ የቅርቡ መልእክት ዝለል",
  "chat.thread.nostr_key": "የNostr ይፋዊ ቁልፍ",
  "chat.thread.in_range": "በክልል ውስጥ",
  "chat.thread.message": "መልእክት",
  "chat.thread.message_placeholder": "መልእክት…",
  "chat.thread.length_full": "መልእክቱ ሞልቷል",
  "chat.thread.waiting_for": "{name} እስኪመለስ በመጠባበቅ ላይ · {percent}",
  "chat.transfer.progress": "{done} ከ{total}",
  "chat.transfer.speed": "{size}/ሰ",
  "chat.transfer.left": "{time} ቀርቷል",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "አቻ",
  "chat.thread.cancel_transfer": "{name} ን ሰርዝ",
  "chat.thread.hide_transfer": "ሂደቱን ደብቅ",
  "chat.thread.hide_transfer_hint": "ፋይሉ አሁንም ይደርሳል",
  "chat.thread.bridged": "በድልድይ የተላከ",
  "chat.thread.invite_body":
    "በAirhop ላይ በ{channel} ውስጥ ተቀላቀለኝ — ከመስመር ውጭ ቅድሚያ የሚሰጥ የግል ሜሽ መልእክት መላላኪያ።",
  "chat.thread.view_info": "የ{name} መረጃን ተመልከት",
  "chat.board.urgent_one": "አስቸኳይ ማስታወቂያ ከ {author} · {content}",
  "chat.board.urgent_one_anon": "አስቸኳይ ማስታወቂያ · {content}",
  "chat.thread.say_something": "በ{channel} ውስጥ የሆነ ነገር ተናገር።",
  "chat.thread.unconfirmed_since": "ከ{date} ጀምሮ የደረሰ ነገር አልተረጋገጠም",
  "chat.thread.no_reach": "በአቅራቢያ አቻዎች የሉም · ይህ ገና ማንም አልደረሰውም",
  "chat.thread.channel_needs_internet":
    "ኢንተርኔት ጠፍቷል · ይህ ሰርጥ የሚደርሰው በብሉቱዝ ክልል ውስጥ ያሉ ሰዎችን ብቻ ነው",
  "chat.thread.cell_needs_internet":
    "ኢንተርኔት ጠፍቷል · ይህ ሕዋስ ሊደረስ የሚችለው በኢንተርኔት ብቻ ነው",
  "chat.thread.geo_dm_needs_internet":
    "ኢንተርኔት ጠፍቷል · ይህ ውይይት የሚተላለፈው በኢንተርኔት ብቻ ነው",
  "chat.thread.via_gateway":
    "ኢንተርኔት ጠፍቷል · በአቅራቢያ ያለ መሣሪያ ይህን ለአንተ በመስመር ላይ እያጓጓዘ ነው",
  "chat.thread.group_queued": "ከዚህ ቡድን ገና በአቅራቢያ ማንም የለም። ሲኖሩ ይደርሳቸዋል።",
  "chat.thread.no_group_key": "ከእንግዲህ በዚህ ቡድን ውስጥ አይደለህም፤ ስለዚህ ይህ ሊላክ አይችልም",
  "chat.thread.no_reach_offline":
    "ኢንተርኔት ጠፍቷል፤ በአቅራቢያም አቻዎች የሉም · ይህ ገና ማንም አልደረሰውም",
  "chat.thread.mention": "{name} ን ጥቀስ",
  "chat.thread.someone_talking": "{hold}። {name} እየተናገረ ነው።",
  "chat.thread.attach_note":
    "ቪዲዮዎችና ፋይሎች የሚላኩት በብሉቱዝ ክልል ውስጥ ብቻ ነው። ፎቶዎችና የድምፅ መልእክቶች መስመር ላይ ሲሆኑ የኢንተርኔት እውቂያዎችንም ይደርሳሉ።",
  "chat.thread.media_securing":
    "መጀመሪያ ከእነሱ ጋር ምስጠራ እየተዘጋጀ ነው። ከጥቂት ጊዜ በኋላ እንደገና ሞክር።",
  "chat.thread.media_unsupported":
    "መተግበሪያቸው የተመሰጠሩ ፎቶዎችን ወይም የድምፅ መልእክቶችን መቀበል አይችልም፤ ስለዚህ ይህ አልተላከም።",
  "chat.thread.media_tor": "Tor ሲበራ ፎቶዎችና የድምፅ መልእክቶች በኢንተርኔት መሄድ አይችሉም።",
  "chat.thread.message_peer": "ለ{name} መልእክት ላክ",
  "chat.thread.send": "መልእክት ላክ",
  "chat.thread.group": "ቡድን",
  "chat.bridge.nearby_only": "በአቅራቢያ ብቻ፦ ይህን መልእክት ከሜሽ ድልድዩ አርቀው",
  "chat.bridge.nearby_label": "በአቅራቢያ ብቻ · በብሉቱዝ ላይ ይቆያል",
  "chat.bridge.bridging_label": "ወደ አቅራቢያ አካባቢዎች እየተሻገረ · ለአቅራቢያ ብቻ ንካ",
  "chat.screenshot.you_took": "ቅጽበታዊ ገጽ እይታ አንስተሃል",
  "chat.screenshot.you_took_private": "ቅጽበታዊ ገጽ እይታ አንስተሃል · ለማንም አልተነገረም",
  "chat.screenshot.peer_took": "{name} ቅጽበታዊ ገጽ እይታ አንስቷል",
  "chat.screenshot.notified_dm":
    "የዚህን ውይይት ቅጽበታዊ ገጽ እይታ እንዳነሳህ ለ{name} ተነግሮታል።",
  "chat.screenshot.notified": "ቅጽበታዊ ገጽ እይታ እንዳነሳህ በዚህ ሰርጥ ውስጥ ላሉ ሁሉ ተነግሯቸዋል።",
  "chat.screenshot.not_notified":
    "ለማንም አልተነገረም። ይህ ሰርጥ ይፋዊ ነው፤ ስለዚህ ቅጽበታዊ ገጽ እይታን ማስታወቅ አንተ እዚህ እንደነበርክ ይመዘግብ ነበር።",
  "chat.thread.error": "ስህተት",
  "chat.thread.go_back": "ተመለስ",
  "chat.bubble.via_bridge": "በሜሽ ድልድዩ በኩል",
  "chat.bubble.view_profile": "የ{name} መገለጫን ተመልከት",
  "chat.bubble.forwarded": "የተላለፈ",
  "chat.bubble.attachment": "አባሪ",
  "chat.bubble.a11y": "{sender}፦ {body}",
  "chat.bubble.a11y_hint": "ለተጨማሪ አማራጮች ሁለቴ ንካና ያዝ",
  "chat.bubble.more_options": "ተጨማሪ አማራጮች",
  "chat.bubble.open_link": "{link} ክፈት",
  "chat.bubble.link_confirm_body":
    "በአሳሽህ ውስጥ ይከፈታል፣ ከAirhop ውጭ። ጣቢያው የIP አድራሻህን ማየት ይችላል።",
  "chat.bubble.link_confirm_open": "ክፈት",
  "chat.bubble.status_delivered": "ደርሷል",
  "chat.bubble.status_read": "ተነቧል",
  "chat.bubble.failed_retry": "መላክ አልተሳካም። እንደገና ለመሞከር ንካ።",

  // ---- Chats: message actions and info ----
  "chat.info.title": "የመልእክት መረጃ",
  "chat.info.delivered_to": "ለ{name} ደርሷል",
  "chat.info.read_by": "በ{name} ተነቧል",
  "chat.info.group_reach_desc": "አሁን ሊደረሱ የሚችሉ፤ የመድረስ ማረጋገጫ አይደለም",
  "chat.info.group_alone": "ሌሎች አባላት የሉም",
  "chat.info.today_at": "ዛሬ {time}",
  "chat.info.sending": "እየተላከ…",
  "chat.info.failed": "መላክ አልተሳካም",
  "chat.info.courier": "በጓደኛ የተጓጓዘ",
  "chat.info.courier_desc": "በተቻለ መጠን እንዲደርስ ለሜሹ ተሰጥቷል",
  "chat.info.sent": "ተልኳል",
  "chat.info.queued": "ለመላክ በመጠባበቅ ላይ",
  "chat.info.queued_desc": "ወደ እነሱ የሚወስድ መንገድ እስኪኖር ድረስ በዚህ ስልክ ላይ ተይዟል",
  "chat.info.waiting": "በመጠባበቅ ላይ…",
  "chat.info.reclaimed": "መልሶ ተገኝቷል",
  "chat.info.reclaimed_desc": "ይህን ክፍያ ወደ ቦርሳህ መልሰኸዋል፤ ስለዚህ አይደርስም",
  "chat.action.info": "የመልእክት መረጃ",
  "chat.action.save_photos": "ወደ ፎቶዎች አስቀምጥ",
  "chat.action.save_copy": "ቅጂ አስቀምጥ",
  "chat.action.forward": "አስተላልፍ",
  "chat.action.select": "ምረጥ",
  "chat.select.cancel": "ምርጫን ሰርዝ",
  "chat.action.reply": "መልስ",
  "chat.action.react": "በ{emoji} ምላሽ ስጥ",
  "chat.reply.replying_to": "ለ{name} መልስ እየሰጡ ነው",
  "chat.reply.cancel": "መልሱን ሰርዝ",
  "chat.reply.a11y": "ለ{name} የተሰጠ መልስ ({snippet})፦ {body}",
  "chat.reply.show_quoted": "የተጠቀሰውን መልእክት አሳይ",
  "chat.reaction.chip": "{emoji} ምላሽ",
  "chat.preview.reaction": "በ{emoji} ምላሽ ሰጥቷል",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "ከ bitchat የተጋራ። Airhop ሊከፍተው አይችልም።",
  "chat.remote_media.tap_load": "ለመጫን ንካ",
  "chat.remote_media.loading": "በመጫን ላይ…",
  "chat.remote_media.failed": "መጫን አልተሳካም። እንደገና ለመሞከር ንካ።",
  "chat.remote_media.internet_off": "ኢንተርኔት ጠፍቷል",
  "chat.remote_media.tor_paused": "Tor ሲበራ ቆሟል",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "ካሜራ",
  "chat.attach.camera_desc": "ፎቶ ወይም ቪዲዮ አንሳ",
  "chat.attach.camera_desc_photo": "ፎቶ ያንሱ",
  "chat.attach.video": "ቪዲዮ ቅዳ",
  "chat.attach.video_desc": "አጭር ቪዲዮ ቅዳ",
  "chat.attach.library": "የፎቶ ቤተ-መጻሕፍት",
  "chat.attach.library_desc": "ከቤተ-መጻሕፍትህ ምረጥ",
  "chat.attach.document": "ሰነድ",
  "chat.attach.document_desc": "ማንኛውንም ፋይል ወይም PDF ላክ",
  "chat.attach.voice": "የድምፅ መልእክት",
  "chat.attach.voice_desc": "የድምፅ መልእክት ቅዳና ላክ",
  "chat.attach.ecash": "ecash ላክ",
  "chat.attach.ecash_desc": "ከቦርሳህ Cashu sats ላክ",
  "chat.attach.location": "አካባቢ",
  "chat.attach.location_desc": "አሁን ያለህበትን ላክ",
  "chat.attach.live": "በቀጥታ ይልቀቁ",
  "chat.attach.live_desc": "ካሜራዎን በአቅራቢያ ላሉ ሰዎች ያሰራጩ",
  "chat.attach.title": "አያይዝ",
  "chat.attach.send_anyway": "ለማንኛውም ላክ",
  "chat.attach.bitchat_unopenable": "ይህን መክፈት ላይችሉ ይችላሉ",
  "chat.attach.bitchat_unopenable_body":
    "{name} በbitchat ላይ ነው፤ እሱ ፎቶዎችንና የድምፅ መልእክቶችን ያሳያል፤ ሌላውን ግን ሊከፍተው እንደማይችል ፋይል ይዘረዝረዋል። ይደርሳል፤ ላያዩት ብቻ ይችላሉ።",
  "chat.attach.file": "ፋይል አያይዝ",
  "chat.attach.unavailable": "እዚህ አባሪዎች አይገኙም",
  "chat.attach.not_sent": "አባሪው አልተላከም",
  "chat.attach.empty_file": "ያ ፋይል ባዶ ነው፣ ስለዚህ የሚላክ ነገር የለም።",
  "chat.attach.read_failed": "ያን ፋይል በማንበብ ላይ ችግር ተፈጠረ። ሌላ ሞክር።",
  "chat.attach.caption": "መግለጫ ጨምር…",
  "chat.attach.send": "አባሪ ላክ",
  "chat.attach.generic": "አባሪ",
  "chat.video_prep.preparing": "ቪዲዮ በማዘጋጀት ላይ",
  "chat.video_prep.retrying": "መጠኑን በማሳነስ ላይ",
  "chat.video_prep.waiting": "ቪዲዮውን ለማዘጋጀት በመጠባበቅ ላይ",
  "chat.video_prep.cancel": "ይህን ቪዲዮ ማዘጋጀት አቁም",
  "chat.video_prep.too_large": "ይህን ቪዲዮ ለመላክ በቂ ማሳነስ አልተቻለም።",
  "chat.video_prep.unreadable": "ይህን ቪዲዮ መክፈት አልተቻለም። ሌላ ሞክር።",
  "chat.video_prep.failed": "ቪዲዮውን በማዘጋጀት ላይ ችግር ተፈጠረ። እንደገና ሞክር።",
  "chat.video_prep.interrupted": "ቪዲዮው ሳይዘጋጅ ከAirhop ወጣህ። እንደገና ለመላክ ሞክር።",
  "chat.trim.play": "ቅድመ እይታ አጫውት",
  "chat.trim.pause": "ቅድመ እይታ ለአፍታ አቁም",
  "chat.trim.start": "የክሊፑ መጀመሪያ",
  "chat.trim.end": "የክሊፑ መጨረሻ",
  "chat.media.view_full": "ፎቶውን በሙሉ ማያ ተመልከት",
  "chat.media.gone_photo": "ፎቶው በዚህ መሣሪያ ላይ የለም",
  "chat.media.gone_video": "ቪዲዮው በዚህ መሣሪያ ላይ የለም",
  "chat.media.gone_voice": "የድምፅ መልእክቱ በዚህ መሣሪያ ላይ የለም",
  "chat.media.gone_file": "ፋይሉ በዚህ መሣሪያ ላይ የለም",
  "chat.media.gone_note": "ከዚህ ስልክ ተሰርዟል፣ ወይም ከአሮጌው ስልክህ አልተላለፈም",
  "chat.media.ask_resend": "እንደገና ጠይቅ",
  "chat.media.resend_draft": "ያንን {kind} እንደገና ልትልክልኝ ትችላለህ?",
  "chat.media.kind_photo": "ፎቶ",
  "chat.media.kind_video": "ቪዲዮ",
  "chat.media.kind_voice": "የድምፅ መልእክት",
  "chat.media.kind_file": "ፋይል",
  "chat.media.pause_voice": "የድምፅ መልእክቱን አቁም",
  "chat.media.play_voice": "የድምፅ መልእክቱን አጫውት",
  "chat.media.pause_video": "ቪዲዮውን አቁም",
  "chat.media.play_video": "ቪዲዮውን አጫውት",
  "chat.media.voice_back": "5 ሰከንድ ወደ ኋላ",
  "chat.media.voice_forward": "5 ሰከንድ ወደ ፊት",
  "chat.media.image": "ምስል",
  "chat.media.tap_load_photo": "ፎቶውን ለመጫን ንካ",
  "chat.media.tap_load_voice": "የድምፅ መልእክቱን ለመጫን ንካ",
  "chat.media.open_document": "{name} ን ክፈት",
  "chat.media.document": "ሰነድ",
  "chat.media.tap_load_video": "ቪዲዮውን ለመጫን ንካ",
  "chat.media.video": "ቪዲዮ",
  "chat.media.photo": "ፎቶ",
  "chat.media.close_photo": "ፎቶውን ዝጋ",
  "chat.media.save_photo": "ፎቶውን ወደ ፎቶዎችህ አስቀምጥ",
  "chat.media.share_photo": "ፎቶውን አጋራ",
  "chat.media.saved_videos": "ወደ ቪዲዮዎችህ ተቀምጧል",
  "chat.media.saved_photos": "ወደ ፎቶዎችህ ተቀምጧል",
  "chat.media.not_saved": "አልተቀመጠም",
  "chat.media.cant_open": "ፋይሉ ሊከፈት አይችልም",
  "chat.media.no_app": "ይህ መሣሪያ ይህን ፋይል የሚከፍት ወይም የሚያጋራ መተግበሪያ የለውም።",
  "chat.media.open_failed": "ፋይሉ ሊከፈት አልቻለም። ከጊዜያዊ ማከማቻው ተጠርጎ ሊሆን ይችላል።",
  "media.blocked.nostr_only":
    "ይህን ሰው የምታውቀው በአስተላላፊ በኩል ብቻ ነው። ጽሑፍ ብቻ ነው የሚቻለው። ፎቶዎች፣ ፋይሎችና የድምፅ መልእክቶች ብሉቱዝ ይፈልጋሉ።",
  "media.blocked.private_channel":
    "የስርጭት አባሪ ይፈረማል እንጂ አይመሰጠርም፤ ስለዚህ ወደ የግል ሰርጥ መላኩ ግልጽ ሆኖ ይተወዋል፤ እዚህ ያለው ጽሑፍ ግን የተመሰጠረ ሆኖ ይቀጥላል።",
  "media.blocked.private_group":
    "የስርጭት አባሪ ይፈረማል እንጂ አይመሰጠርም፤ ስለዚህ ወደ የግል ቡድን መላኩ ግልጽ ሆኖ ይተወዋል፤ እዚህ ያለው ጽሑፍ ግን የተመሰጠረ ሆኖ ይቀጥላል።",
  "media.blocked.group_voice":
    "የቀጥታ ድምፅ በብሉቱዝ ክልል ውስጥ ያሉ የቡድን አባላትን ይደርሳል። አሁን ከዚህ ቡድን በክልል ውስጥ ማንም የለም። ለቡድን የሚላክ የድምፅ መልእክት ኢንተርኔት ያስፈልገዋል።",
  "media.blocked.group_voice_tor":
    "የቀጥታ ድምፅ በብሉቱዝ ክልል ውስጥ ያሉ የቡድን አባላትን ይደርሳል። አሁን ከዚህ ቡድን በክልል ውስጥ ማንም የለም። Tor ሲበራ የድምፅ መልእክት በኢንተርኔት መሄድ አይችልም።",
  "media.blocked.group_voice_off":
    "በቡድን ውስጥ መናገር የቀጥታ ድምፅን ይጠቀማል፣ እሱም ጠፍቷል። በብሉቱዝ ክልል ውስጥ ያሉ አባላትን ለመድረስ በቅንብሮች ውስጥ ያብሩት።",
  "media.blocked.location_channel":
    "የአካባቢ ሰርጥ ሰዎችን የሚደርሰው በኢንተርኔት ነው፤ ፎቶዎች፣ ፋይሎችና የድምፅ መልእክቶች ደግሞ በብሉቱዝ ይጓዛሉ፤ ስለዚህ ፈጽሞ አይደርሱም።",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "አካባቢ ተጋርቷል",
  "chat.location.received_summary": "አካባቢያቸውን አጋርተዋል",
  "chat.location.title": "አካባቢ",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "በMaps ውስጥ ክፈት",
  "chat.location.no_forward": "አካባቢዎች አይተላለፉም",
  "chat.location.no_forward_body":
    "አካባቢ የሚላከው ለአንድ ሰው ነው። ሌላ ሰው እንዲኖረው ከፈለግህ በምትኩ የራስህን አጋራ።",
  "chat.location.no_fix": "ይህ ምን ያህል እንደሚርቅ ለማየት አካባቢን ፍቀድ",
  "chat.location.send_title": "አካባቢህን ላክ",
  "chat.location.send_body": "{name} አንድ ነጥብ ብቻ ያያል፦ አሁን ያለህበትን። መዘመኑን አይቀጥልም።",
  "chat.location.send": "አካባቢ ላክ",
  "chat.location.finding": "አካባቢህ እየተፈለገ…",
  "chat.location.no_location": "አካባቢህ ሊገኝ አልቻለም",
  "chat.location.no_location_body":
    "የአካባቢ መዳረሻን ፍቀድና የአካባቢ አገልግሎቶች መብራታቸውን አረጋግጥ፣ ከዚያ እንደገና ሞክር።",
  "chat.location.not_delivered": "አካባቢህ ሊላክ አልቻለም",
  "chat.location.not_delivered_body":
    "አካባቢ የሚላከው ወቅታዊ ሆኖ ሳለ ብቻ ስለሆነ ለኋላ በተራ ላይ አይቀመጥም። {name} ሊደረስበት ሲችል እንደገና ሞክር።",
  "chat.location.direction.n": "ሰሜን",
  "chat.location.direction.ne": "ሰሜን ምስራቅ",
  "chat.location.direction.e": "ምስራቅ",
  "chat.location.direction.se": "ደቡብ ምስራቅ",
  "chat.location.direction.s": "ደቡብ",
  "chat.location.direction.sw": "ደቡብ ምዕራብ",
  "chat.location.direction.w": "ምዕራብ",
  "chat.location.direction.nw": "ሰሜን ምዕራብ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ደወል ተልኳል",
  "chat.ring.received_summary": "ደውለውልሃል",
  "chat.ring.alert.title": "{sender} እየደወለልህ ነው",
  "chat.ring.alert.body": "መልእክቶችህን አረጋግጥ",
  "chat.ring.alert.open": "ክፈት",
  "chat.ring.alert.snooze": "ለ1 ሰዓት አዘግይ",
  "chat.ring.sent_snoozed": "ደወል ተልኳል · ተላልፏል",
  "chat.ring.sent_too_soon": "ደወል ተልኳል · በጣም ቶሎ",
  "chat.ring.sent_not_allowed": "ደወል ተልኳል · አልተፈቀደም",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "እዚህ የድምፅ መልእክቶች አይገኙም",
  "chat.voice.hold_live": "በቀጥታ ለመናገር ተጭነህ ያዝ",
  "chat.voice.hold_record": "የድምፅ መልእክት ለመቅዳት ተጭነህ ያዝ",
  "chat.voice.cancel_recording": "ቅጂውን ሰርዝ",
  "chat.voice.slide_cancel": "ለመሰረዝ አንሸራትት",
  "chat.voice.release_cancel": "ለመሰረዝ ልቀቅ",
  "chat.voice.a11y_toggle": "መናገር ለመጀመር ወይም ለማቆም ሁለቴ ንካ።",
  "chat.voice.limit_reached": "የሁለት ደቂቃ ገደብ ተደርሷል፤ ለመላክ ልቀቅ",
  "chat.voice.limit_sent": "የሁለት ደቂቃ ገደብ ተደርሶ መልእክቱ ተልኳል",
  "chat.voice.stop_send": "ቅጂውን አቁምና ላክ",
  "chat.voice.not_recorded": "የድምፅ መልእክቱ አልተቀዳም",
  "chat.video_note.hold": "የቪዲዮ ማስታወሻ ለመቅረጽ ይያዙ",
  "chat.video_note.a11y_toggle": "ለመጀመር ወይም ለማቆም ሁለቴ ይንኩ።",
  "chat.video_note.not_recorded": "የቪዲዮ ማስታወሻው አልተቀረጸም",
  "chat.video_note.limit_sent": "ጊዜው አልቋል፣ የቪዲዮ ማስታወሻው ተልኳል",
  "chat.video_note.a11y": "የቪዲዮ ማስታወሻ፣ ለድምፅ ሁለቴ ይንኩ",
  "chat.video_note.sound_on": "ድምፅ አብራ",
  "chat.video_note.sound_off": "ድምፅ አጥፋ",
  "chat.live_video.preview": "ቀጥታ ቪዲዮ",
  "chat.live_video.badge": "ቀጥታ",
  "chat.live_video.reconnecting": "እንደገና በመገናኘት ላይ…",
  "chat.live_video.a11y": "{name} በቀጥታ ላይ ነው። ለመመልከት ሁለቴ መታ ያድርጉ።",
  "chat.live_video.live_from": "{name} በቀጥታ ላይ ነው",
  "chat.live_video.sound": "ድምፅ",
  "chat.live_video.ended": "ስርጭቱ አብቅቷል",
  "chat.live_video.title": "ቀጥታ ቪዲዮ",
  "chat.live_video.go_live": "በቀጥታ ይልቀቁ",
  "chat.live_video.end": "ጨርስ",
  "chat.live_video.ending": "በማብቃት ላይ…",
  "chat.live_video.end_title": "ቀጥታ ቪዲዮውን ይጨርሱ?",
  "chat.live_video.end_body":
    "መጨረስ ቅጂውን በዚህ ውይይት ውስጥ ያስቀምጣል። መሰረዝ የሚመለከቱ ሁሉ እንዲጥሉት ይነግራል።",
  "chat.live_video.discard": "አስወግድ",
  "chat.live_video.keep": "ማሰራጨት ቀጥል",
  "chat.live_video.audience_room": "በብሉቱዝ ክልል ውስጥ ያለ ሁሉ መመልከት ይችላል።",
  "chat.live_video.audience_dm": "{name} ብቻ መመልከት ይችላል።",
  "chat.live_video.nobody": "አሁን ለመመልከት በክልል ውስጥ ማንም የለም።",
  "chat.live_video.quality_low": "ዝቅተኛ",
  "chat.live_video.quality_medium": "መካከለኛ",
  "chat.live_video.quality_high": "ከፍተኛ",
  "chat.live_video.quality_low_hint": "በብሉቱዝ ብዙ ዝላይ ርቀው ያሉ ሰዎችን ይደርሳል",
  "chat.live_video.quality_medium_hint":
    "የበለጠ ጥርት ያለ፣ በWi-Fi Aware ወይም በአንድ Wi-Fi ላይ ላሉ ተመልካቾች",
  "chat.live_video.quality_high_hint":
    "በጣም ጥርት ያለ፣ በWi-Fi Aware ወይም በአንድ Wi-Fi ላይ ላሉ ተመልካቾች",
  "chat.live_video.quality_needs_wifi": "በአቅራቢያ Wi-Fi ያስፈልገዋል",
  "chat.live_video.quality_bluetooth_note":
    "መካከለኛ እና ከፍተኛ በአቅራቢያ Wi-Fi ያስፈልጋቸዋል",
  "chat.live_video.signal_good": "እየተከታተለ ነው",
  "chat.live_video.signal_weak": "ወደ ኋላ እየቀረ ነው",
  "chat.live_video.signal_poor": "ለቪዲዮ በጣም ቀርፋፋ፣ ድምፅ ብቻ እየተላከ ነው",
  "chat.live_video.mic": "ማይክሮፎን",
  "chat.live_video.no_sound": "ድምፅ የለም",
  "chat.live_video.flip": "ካሜራ ቀይር",
  "chat.live_video.camera_lost": "ካሜራው ቆሟል፣ ስለዚህ ስርጭቱ አብቅቷል",
  "chat.live_video.failed": "በቀጥታ መልቀቅ አልተቻለም",
  "chat.live_video.kept_here":
    "እንደ ፋይል ለመላክ በጣም ረጅም ነው። የተመለከቱ ሁሉ የራሳቸውን ቅጂ ይይዛሉ።",
  "chat.voice.lift_lock": "ሳትይዝ ለመቅዳት ወደ ላይ አንሸራትት",
  "chat.voice.live_speaking": "{name} እየተናገረ ነው",
  "chat.voice.live_ended": "አብቅቷል",
  "chat.voice.live_stopped": "የቀጥታ ድምፅ አብቅቷል",
  "voice.unavailable": "ቀጥታ ድምፅ አይገኝም",
  "voice.recording_stopped": "ቅጂ ቆሟል",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "የካሜራ መዳረሻ",
  "chat.perm.camera_purpose": "ለመላክ ፎቶ ለማንሳት",
  "chat.perm.photo_label": "የፎቶ መዳረሻ",
  "chat.perm.photo_purpose": "ለመላክ ፎቶ ወይም ቪዲዮ ለመምረጥ",
  "chat.perm.photo_save_purpose": "ይህን ወደ ፎቶዎችህ ለማስቀመጥ",
  "chat.perm.mic_label": "የማይክሮፎን መዳረሻ",
  "chat.perm.mic_live_purpose": "በአቅራቢያ ካሉ ሰዎች ጋር ለመነጋገር",
  "chat.perm.mic_note_purpose": "የድምፅ መልእክት ለመቅዳት",
  "chat.perm.video_note_purpose": "የቪዲዮ ማስታወሻ ለመቅረጽ",
  "chat.perm.live_video_purpose": "በቀጥታ ለመልቀቅ",
  "chat.perm.recording_stopped": "ቅጂ ቆሟል",
  "chat.perm.record_failed": "ቅጂው ሊጀመር አልቻለም። የማይክሮፎን ፈቃዶችን አረጋግጥ።",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "ተወስዷል",
  "chat.ecash.reclaimed": "መልሶ ተገኝቷል",
  "chat.ecash.locked": "ለሌላ ሰው ተቆልፏል",
  "chat.ecash.claiming": "እየተወሰደ…",
  "chat.ecash.claim": "ውሰድ",
  "chat.ecash.claim_amount": "{amount} {unit} ውሰድ",
  "chat.ecash.already_claimed": "አስቀድሞ ተወስዷል",
  "chat.ecash.already_claimed_body":
    "በዚህ ቶከን ውስጥ ያለው ሁሉ አስቀድሞ በቦርሳህ ውስጥ ነው፤ ስለዚህ ምንም አልተጨመረም።",

  // ---- Chats: channel info ----
  "chat.info.about": "ስለ",
  "chat.info.group_desc": "የግል ቡድን። ማንበብ የሚችሉት አባላቱ ብቻ ናቸው፤ በብሉቱዝም ሆነ በኢንተርኔት።",
  "chat.info.teleported_desc":
    "ለዚህ የጂኦሃሽ ሕዋስ የተዘጋጀ ይፋዊ የአካባቢ ሰርጥ። በሕዋሱ ውስጥ ያለ ማንኛውም ሰው፣ በAirhop ይሁን በbitchat፣ በኢንተርኔት ይጋራዋል። አንተ በአካል እዚህ አይደለህም፤ ከርቀት ነህ።",
  "chat.info.custom_desc":
    "ብጁ ሰርጥ። ስሙን የሚያውቅ ማንኛውም ሰው ከማንኛውም የAirhop ወይም የbitchat መሣሪያ ሊቀላቀል ይችላል።",
  "chat.info.private_e2ee": "የግል · ከጫፍ እስከ ጫፍ የተመሰጠረ",
  "chat.info.public_plain": "ይፋዊ · ያልተመሰጠረ",
  "chat.info.teleport_privacy":
    "ከርቀት የሄድክበት ቦታ። በዚህ ሕዋስ ውስጥ ያሉትን ሁሉ በኢንተርኔት ይደርሳል፤ በብሉቱዝ ክልል ውስጥ ያለን ማንንም ግን አይደርስም።",
  "chat.info.location_off_privacy":
    "አካባቢ ጠፍቷል፤ ስለዚህ ይህ ሰርጥ በአቅራቢያ ያሉ መሣሪያዎችን የሚደርሰው በብሉቱዝ ብቻ ነው። የአካባቢውን ሕዋስ በኢንተርኔት ለመድረስ አካባቢን አብራ።",
  "chat.info.invite_privacy":
    "ማንበብ የሚችሉት በአገናኙ የጋበዝካቸው ሰዎች ብቻ ናቸው። ከሌሎች ሁሉ ተደብቆ ይቆያል፤ በአቅራቢያ ካሉ አቻዎችም እንኳ።",
  "chat.info.public_privacy":
    "የሚቀላቀል ማንኛውም ሰው እያንዳንዱን መልእክት ማንበብ ይችላል። ለግል ውይይት ቀጥተኛ መልእክት ተጠቀም፤ ቀጥተኛ መልእክቶች ከጫፍ እስከ ጫፍ የተመሰጠሩ ናቸው።",
  "chat.info.remove_member": "አባል አስወግድ",
  "chat.info.remove_member_body":
    "{name} ከቡድኑ ይወገድ? የቡድኑ ቁልፍ ስለሚቀየር አዲስ መልእክቶችን ማንበብ አይችሉም።",
  "chat.info.message_member": "ለ{name} መልእክት ላክ",
  "chat.info.remove_member_a11y": "{name} አስወግድ",
  "chat.info.no_addable": "የሚጨመሩ ሊደረሱ የሚችሉ አቻዎች የሉም። አባላት በአቅራቢያ መሆን አለባቸው።",
  "chat.info.teleported_tag": "{level}  ·  ከርቀት",
  "chat.info.active": "ንቁ",
  "chat.info.members": "አባላት",
  "chat.info.bookmark": "ይህን ቦታ ምልክት አድርግ",
  "chat.info.remove_bookmark": "ምልክቱን አስወግድ",
  "chat.info.default_notice": "ነባሪ ሰርጦች ሊለቀቁ አይችሉም። የAirhop የሜሽ ፕሮቶኮል አካል ናቸው።",
  "chat.info.custom_channel": "ብጁ ሰርጥ",
  "chat.info.geohash": "ጂኦሃሽ",
  "chat.info.copy_geohash": "ጂኦሃሹን ቅዳ",
  "chat.info.relays": "አስተላላፊዎች",
  "chat.info.show_relays": "ይህን ሰርጥ የሚያጓጉዙትን አስተላላፊዎች አሳይ",
  "chat.info.relay_custom": "ብጁ",
  "chat.info.relays_none": "ምንም የለም። ይህ ሕዋስ አሁን የብሉቱዝ ብቻ ነው።",
  "chat.info.search_members": "አባላትን ፈልግ",
  "chat.info.search_members_placeholder": "አባላትን ፈልግ…",
  "chat.info.teleported": "ከርቀት",
  "chat.info.creator": "ፈጣሪ",
  "chat.info.no_matches": "የሚዛመድ የለም",
  "chat.info.no_one_here": "ገና እዚህ ማንም የለም",
  "chat.info.add_members": "አባላት ጨምር",
  "chat.info.add_selected": "የተመረጡ አባላትን ጨምር",
  "chat.info.add": "ጨምር",
  "chat.info.leave_group": "ቡድኑን ልቀቅ",
  "chat.info.leave_channel": "ሰርጡን ልቀቅ",
  "chat.info.leave": "ልቀቅ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "ከ{date} ጀምሮ በውይይት ላይ",
  "chat.contact.verified_since": "ከ{date} ጀምሮ የተረጋገጠ",
  "chat.contact.anonymous": "ስመ-አልባ",
  "chat.contact.anonymous_desc": "ሊረጋገጥ የሚችል ዘላቂ ማንነት የሌለው የጂኦሃሽ ቅጽል ስም",
  "chat.contact.verified": "የተረጋገጠ",
  "chat.contact.verified_desc": "የQR ኮዳቸው ተቃኝቷል",
  "chat.contact.verified_desc_compared": "ከእነሱ ጋር ኮዶች ተነጻጽረዋል",
  "chat.contact.not_verified": "አልተረጋገጠም",
  "chat.contact.not_verified_desc":
    "በእውነት እነሱ መሆናቸውን ለማረጋገጥ ኮዳቸውን ቃኝ፣ ወይም በስልክ ጥሪ ላይ ኮድ አነጻጽር",
  "chat.contact.e2ee": "ከጫፍ እስከ ጫፍ የተመሰጠረ",
  "chat.contact.e2ee_nostr": "በNIP-17 በስጦታ የተጠቀለለ፤ ስለዚህ አስተላላፊዎች ሊያነቡት አይችሉም",
  "chat.contact.e2ee_mesh": "Noise XX፤ በAirhop መሣሪያዎች መካከልም Double Ratchet",
  "chat.contact.copy_nostr": "የNostr ይፋዊ ቁልፍን ቅዳ",
  "chat.contact.nostr_key": "የNostr ይፋዊ ቁልፍ",
  "chat.contact.cell_key_note":
    "ይህ ቁልፍ የተገናኛችሁበት አካባቢ ነው። አንዳችሁ ከተንቀሳቀሳችሁ ይቀየራል፤ ውይይቱም ከእሱ ጋር ያበቃል። ከየትም ሆናችሁ ማውራት ለመቀጠል እውቂያዎችን ተለዋወጡ።",
  "chat.contact.peer_name": "የአቻ ስም",
  "chat.contact.peer_id": "የአቻ መለያ",
  "chat.contact.rename": "ስም ቀይር",
  "chat.contact.rename_needs_contact":
    "ስም መቀየር የምትችለው ቁልፎቻቸውን ለያዝካቸው ሰዎች ነው። መጀመሪያ እውቂያዎችን ተለዋወጡ፤ ከዚያ ይህ አንተ ብቻ የምታየው ስም ይሆናል።",
  "chat.contact.rename_needs_keys":
    "ለዚህ እውቂያ ገና ቁልፎች የሉም። መልእክት ላክላቸው ወይም ኮዳቸውን ቃኝ፤ ከዚያ አንተ ብቻ የምታየው ስም ልትሰጣቸው ትችላለህ።",
  "chat.contact.renamed_by_you": "አንተ የሰጠሃቸው ስም",
  "chat.contact.copy_peer_id": "የአቻ መለያን ቅዳ",
  "chat.contact.verify": "እውቂያን አረጋግጥ",
  "chat.contact.allow_ring": "የደወል ማንቂያዎችን ፍቀድ",
  "chat.contact.allow_ring_desc":
    "ይህ ውይይት ጸጥ ቢደረግም እንኳ ትኩረትህን ለመሳብ ስልክህ እንዲደውል ፍቀድላቸው። የጸጥታ ሁነታ እና አትረብሽ አሁንም ይሠራሉ።",
  "chat.contact.allow_ring_needs_keys":
    "ለዚህ እውቂያ ገና ቁልፎች የሉም። እንዲደውሉልህ ለመፍቀድ መልእክት ላክላቸው ወይም ኮዳቸውን ቃኝ።",
  "chat.contact.allow_ring_master_off":
    "በቅንብሮች ውስጥ {setting}ን እስክታበራ ድረስ ማንም ስልክህን ሊያስደውል አይችልም።",
  "chat.contact.ring_action": "ደውል",
  "chat.contact.ringing": "እየደወለ ነው…",
  "chat.contact.ring_hint_nearby": "ደወል የሚሠራው እነሱ በአቅራቢያ ሲሆኑ ብቻ ነው",
  "chat.contact.ring_hint_not_allowed": "እንድትደውልላቸው አልፈቀዱልህም",
  "chat.contact.ring_hint_snoozed": "ደወሎችን ለአሁኑ አዘግይተዋል",
  "chat.contact.ring_hint_too_soon": "ከትንሽ ጊዜ በፊት ተደውሎላቸዋል",
  "chat.contact.ring_hint_again_in": "በ{time} ውስጥ እንደገና ደውል",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ማስታወቂያዎች",
  "chat.notices.post_area": "በዚህ አካባቢ ማስታወቂያ ለጥፍ",
  "chat.notices.post_mesh": "በሜሹ ላይ ማስታወቂያ ለጥፍ",
  "chat.notices.mark_urgent": "እንደ አስቸኳይ ምልክት አድርግ",
  "chat.notices.post": "ማስታወቂያ ለጥፍ",
  "chat.notices.post_short": "ለጥፍ",
  "chat.notices.delete": "ማስታወቂያውን ሰርዝ",
  "chat.notices.delete_title": "ይህ ማስታወቂያ ይሰረዝ?",
  "chat.notices.delete_body":
    "ማስታወቂያው ያለው ሁሉ እንዲያስወግደው ይጠየቃል። ይህን መቀልበስ አትችልም።",
  "chat.notices.permanent": "ቋሚ",
  "chat.notices.fades_soon": "በቅርቡ ይጠፋል",
  "chat.notices.1_hour": "1 ሰዓት",
  "chat.notices.6_hours": "6 ሰዓታት",
  "chat.notices.24_hours": "24 ሰዓታት",
  "chat.notices.7_days": "7 ቀናት",
  "chat.notices.fading": "እየጠፋ",
  "chat.notices.scope_geo": "ጂኦ",
  "chat.notices.scope_mesh": "ሜሽ",
  "chat.notices.urgent_short": "አስቸኳይ",
  "chat.notices.permanent_warning":
    "ፈጽሞ አይጠፋም። ይፋዊ ነው፤ ከዚህ አካባቢ ጋርም የተሳሰረ ነው፤ መልሰህም ልትወስደው አትችልም።",
  "chat.notices.none": "ገና ማስታወቂያዎች የሉም። ለሌሎች እዚህ እንዲቆይ አንድ ለጥፍ።",

  // ---- Chats: search results ----
  "chat.search.photos": "ፎቶዎች",
  "chat.search.videos": "ቪዲዮዎች",
  "chat.search.audio": "ድምፅ",
  "chat.search.documents": "ሰነዶች",
  "chat.search.links": "አገናኞች",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "በ{filter} አጣራ",
  "chat.search.no_photos": "እስካሁን ፎቶዎች የሉም",
  "chat.search.no_videos": "እስካሁን ቪዲዮዎች የሉም",
  "chat.search.no_audio": "እስካሁን ድምፅ የለም",
  "chat.search.no_documents": "እስካሁን ሰነዶች የሉም",
  "chat.search.no_links": "እስካሁን አገናኞች የሉም",
  "chat.search.no_ecash": "እስካሁን ecash የለም",
  "chat.search.no_photos_matching": "ከ«{query}» ጋር የሚዛመዱ ፎቶዎች የሉም",
  "chat.search.no_videos_matching": "ከ«{query}» ጋር የሚዛመዱ ቪዲዮዎች የሉም",
  "chat.search.no_audio_matching": "ከ«{query}» ጋር የሚዛመድ ድምፅ የለም",
  "chat.search.no_documents_matching": "ከ«{query}» ጋር የሚዛመዱ ሰነዶች የሉም",
  "chat.search.no_links_matching": "ከ«{query}» ጋር የሚዛመዱ አገናኞች የሉም",
  "chat.search.no_ecash_matching": "ከ«{query}» ጋር የሚዛመድ ecash የለም",
  "chat.search.result_a11y": "{chat}፣ {kind} ከ{sender}",
  "chat.search.result_mine_a11y": "{chat}፣ አንተ የላክኸው {kind}",
  "chat.search.section_chats": "ውይይቶች",
  "chat.search.section_messages": "መልእክቶች",
  "chat.search.section_notices": "ማስታወቂያዎች",
  "chat.search.hint": "መልእክቶችንና ውይይቶችን ፈልግ፣ ወይም ከላይ አንድ ማጣሪያ ምረጥ።",
  "chat.search.no_results": "ለ«{query}» ውጤት የለም",
  "chat.search.open_chat": "{name} ን ክፈት",
  "chat.search.message_a11y": "{chat}፣ ከ{sender} የመጣ መልእክት፦ {snippet}",
  "chat.search.message_mine_a11y": "{chat}፣ የአንተ መልእክት፦ {snippet}",
  "chat.search.notice_a11y": "በ{chat} ውስጥ ከ{author} የመጣ ማስታወቂያ፦ {snippet}",
  "chat.search.urgent": "አስቸኳይ ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ሁሉንም እንደተነበቡ ምልክት አድርግ",
  "chat.notif.clear_list": "ዝርዝሩን አጽዳ",
  "chat.notif.title": "ማሳወቂያዎች",
  "chat.notif.clear_short": "አጽዳ",
  "chat.notif.close": "ማሳወቂያዎችን ዝጋ",
  "chat.notif.none": "ገና ማሳወቂያዎች የሉም",
  "chat.notif.none_desc":
    "ከሰርጦችህና ከውይይቶችህ የሚመጡ መልእክቶች፣ ጥቅሶችና ማስታወቂያዎች እዚህ ይታያሉ።",
  "chat.notif.new": "አዲስ",
  "chat.notif.notice_in": "በ{channel} ውስጥ ማስታወቂያ",
  "chat.notif.in_room": "በ{room}",

  // ---- Chats: forward ----
  "chat.forward.title": "አስተላልፍ ወደ…",
  "chat.forward.to": "ወደ {name} አስተላልፍ",
  "chat.forward.cant_send_here": "እዚህ ማስተላለፍ አይቻልም",
  "chat.forward.cant_send_to": "ወደ {name} ማስተላለፍ አይቻልም",
  "chat.forward.too_long_for_dm":
    "ለቀጥታ መልእክት በጣም ረጅም ነው። በምትኩ ወደ ቻናል ወይም ቡድን ያስተላልፉት።",
  "chat.forward.too_long_for_public":
    "ለሕዝብ ክፍል በጣም ረጅም ነው፤ እንደ አይፈለጌ ይደበቃል። በምትኩ ወደ ቡድን አስተላልፉት።",
  "chat.forward.channels": "ሰርጦች",
  "chat.forward.groups": "ቡድኖች",
  "chat.forward.locations": "አካባቢዎች",
  "chat.forward.dms": "ቀጥተኛ መልእክቶች",
  "chat.forward.none": "ገና ሌሎች ውይይቶች የሉም",
  "chat.forward.app_row": "አልተላለፈም",
  "chat.forward.app_row_body":
    "ይህ መስመር ከሰው ሳይሆን ከ Airhop የመጣ ነው፣ ስለዚህ የሚተላለፍ ነገር የለም።",
  "chat.forward.has_ecash":
    "ይህ ecash ይዟል፤ መጀመሪያ የወሰደው ሰው ገንዘቡን ያስቀራል፤ ስለዚህ አይተላለፍም።",
  "chat.forward.public_title": "ወደ {name} ይተላለፍ?",
  "chat.forward.public_mesh_body":
    "በአቅራቢያ ያለ ማንኛውም ሰው እዚያ ሊያነበው ይችላል፤ መልሶ መውሰድም አይቻልም።",
  "chat.forward.public_geo_body":
    "በዚህ አካባቢ ያለ ማንኛውም ሰው እዚያ ሊያነበው ይችላል፤ በይፋዊ የኢንተርኔት አስተላላፊዎች ላይም ጭምር፤ መልሶ መውሰድም አይቻልም።",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "ሜሹ እየተጀመረ ነው…",
  "mesh.banner.no_bluetooth": "በዚህ መሣሪያ ላይ ብሉቱዝ የለም · ኢንተርኔት ብቻ",
  "mesh.banner.bluetooth_off": "ብሉቱዝ ጠፍቷል · ሜሽ አይገኝም",
  "mesh.banner.bluetooth_off_wifi": "ብሉቱዝ ጠፍቷል · ሜሽ በWi-Fi ላይ ይሠራል",
  "mesh.banner.permission_needed": "የብሉቱዝ ፈቃድ ያስፈልጋል",
  "mesh.banner.blocked": "ብሉቱዝ ታግዷል · በቅንብሮች ውስጥ ፍቀድለት",
  "mesh.banner.advertising_unsupported": "ይህ ስልክ ሌሎችን ማየት ይችላል ግን ራሱ አይታይም",
  "mesh.banner.paused": "ሜሽ ቆሟል · አንተ ራቅ ብለሃል",
  "mesh.banner.location_off": "አካባቢ ጠፍቷል · የአካባቢ ሰርጦች በአቅራቢያ ብቻ ይደርሳሉ",
  "mesh.banner.battery_saver": "የባትሪ ቆጣቢ · ማሰሱ ቀንሷል",
  "mesh.banner.wipe_incomplete":
    "ማጽዳቱ አልተጠናቀቀም · የተወሰነ መረጃ ሊቀር ይችላል፤ እንደገና ሲከፈት ይሞከራል",
  "mesh.banner.identity_elsewhere": "ማንነትህ በሌላ ስልክም ላይ አለ · የማትጠቀምበትን አጽዳ",
  "mesh.banner.wifi_off": "Wi-Fi ጠፍቷል · ትላልቅ ፋይሎች ቀስ ብለው ይላካሉ",
  "mesh.banner.clock_skew": "የዚህ ስልክ ሰዓት ትክክል አይደለም · ቀኑንና ሰዓቱን ወደ ራስ-ሰር አድርግ",
  "mesh.banner.internet_off": "ኢንተርኔት ጠፍቷል · ብሉቱዝ ብቻ",
  "mesh.banner.relaying": "በአቅራቢያ አቻ የለም · በNostr በኩል እየተላለፈ ነው",
  "mesh.banner.tor": "Tor በርቷል · የኢንተርኔት ትራፊክ ተመርቷል",
  "mesh.banner.tor_starting": "Tor እየተጀመረ ነው · እየተገናኘ",
  "mesh.banner.tor_blocked": "Tor መገናኘት አልቻለም · ሜሹ አሁንም ይሠራል",
  "mesh.banner.gateway": "የኢንተርኔት መተላለፊያ በርቷል · በአቅራቢያ ያሉ አቻዎች እየተላለፉ ነው",
  "mesh.banner.bridge": "የሜሽ ድልድይ በርቷል · የይፋ ውይይት ተገናኝቷል",
  "mesh.banner.background_limits": "{brand} ሜሹን በጀርባ ሊያቆመው ይችላል",
  "mesh.banner.action.turn_on": "አብራ",
  "mesh.banner.action.allow": "ፍቀድ",
  "mesh.banner.action.resume": "ቀጥል",
  "mesh.banner.action.fix": "አስተካክል",
  "mesh.banner.hint.resume": "ሜሹን እንደገና ያስጀምራል",
  "mesh.banner.hint.enable_bluetooth": "Android ብሉቱዝን እንዲያበራ ይጠይቃል",
  "mesh.banner.hint.app_settings": "የAirhop ፈቃዶችን በስርዓት ቅንብሮች ውስጥ ይከፍታል",
  "mesh.banner.hint.battery_settings": "የዚህን ስልክ የጀርባ እንቅስቃሴ ቅንብሮች ይከፍታል",
  "mesh.banner.hint.tor_settings": "የAirhopን የTor ቅንብሮች ይከፍታል",
  "mesh.banner.hint.enable_location":
    "የአካባቢ መዳረሻ ይጠይቃል፣ ወይም በቅንብሮች ውስጥ እንዴት እንደሚፈቀድ ያብራራል",
  "mesh.banner.dismiss": "አስወግድ፦ {label}",
  "mesh.banner.action_a11y": "{action}፦ {banner}",
  "mesh.banner.hint.dismiss": "ይህን ማስታወሻ ለዘለቄታው ይደብቀዋል",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "በአቅራቢያ ያሉ አቻዎች እየተፈለጉ ነው…",
  "mesh.radar.starting": "ሜሹ እየተጀመረ ነው…",
  "mesh.radar.no_bluetooth": "በዚህ መሣሪያ ላይ ብሉቱዝ የለም",
  "mesh.radar.bluetooth_off": "ብሉቱዝ ጠፍቷል · አይታሰስም",
  "mesh.radar.permission_needed": "የብሉቱዝ ፈቃድ ያስፈልጋል",
  "mesh.radar.blocked": "ብሉቱዝ ታግዷል",
  "mesh.radar.hint_rings": "ክቦቹ የBLE ምልክት ጥንካሬን ያሳያሉ እንጂ ርቀትን አይደለም",
  "mesh.radar.hint_checking": "ብሉቱዝና ፈቃዶች እየተመረመሩ ነው",
  "mesh.radar.hint_internet": "መልእክቶች አሁንም በኢንተርኔት ይተላለፋሉ",
  "mesh.radar.hint_turn_on": "አቻዎችን ለማግኘት ብሉቱዝን አብራ",
  "mesh.radar.hint_allow": "አቻዎችን ለማግኘት ብሉቱዝን ፍቀድ",
  "mesh.radar.hint_allow_settings": "አቻዎችን ለማግኘት በቅንብሮች ውስጥ ብሉቱዝን ፍቀድ",
  "mesh.radar.signal_strong": "ጠንካራ",
  "mesh.radar.signal_medium": "መካከለኛ",
  "mesh.radar.signal_weak": "ደካማ",
  "mesh.radar.you_center": "አንተ፣ በሜሹ መሃል",
  "mesh.radar.sonar_hint": "የሶናር ድምፅ ያሰማል። ማሰሱ አስቀድሞ ቀጣይነት ያለው ነው።",
  "mesh.radar.paused": "ሜሽ ቆሟል · አንተ ራቅ ብለሃል",
  "mesh.radar.ring_hint": "የክቡ ቦታ የምልክት ጥንካሬን ያንጸባርቃል እንጂ ርቀትን አይደለም",
  "mesh.radar.set_online": "አቻዎችን ለማግኘት በመገለጫህ ውስጥ ሁኔታህን ወደ ኦንላይን አድርግ",
  "mesh.radar.peer_in_range": "{name}፣ በክልል ውስጥ",
  "mesh.radar.peer_recent": "{name}፣ በቅርቡ የታዩ",
  "mesh.radar.relay_in_range": "{name}፣ የማስተላለፊያ ኖድ፣ በክልል ውስጥ",
  "mesh.radar.relay_recent": "{name}፣ የማስተላለፊያ ኖድ፣ በቅርቡ የታዩ",
  "mesh.radar.peer_hint": "ለዚህ አቻ መልእክት ለመላክ ወይም ለመክፈል አማራጮችን ይከፍታል",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "በአቅራቢያ አቻ የለም",
  "mesh.peer.none_desc":
    "በብሉቱዝ ክልል ውስጥ ያሉ ሌሎች የAirhop ወይም የbitchat መሣሪያዎች እዚህ ይታያሉ።",
  "mesh.peer.id_copied": "የአቻ መለያ ተቀድቷል",
  "mesh.peer.copy_id": "የአቻ መለያን ቅዳ",
  "mesh.peer.their_name": "{name} ተብሎ ይጠራል",
  "mesh.peer.in_range": "በክልል ውስጥ",
  "mesh.peer.relay": "የማስተላለፊያ ኖድ",
  "mesh.peer.relay_body":
    "አንድ ሰው ሜሹን ለማስፋት አብርቶ የተወው ሬዲዮ ነው። ማንበብ የማይችላቸውን መልእክቶች ያጓጉዛል። እዚህ መልእክት የሚላክለት ሰው የለም።",
  "mesh.peer.relay_firmware": "ፈርምዌር {version}",
  "mesh.peer.relay_named": "{name}፣ የማስተላለፊያ ኖድ",
  "mesh.peer.send_dm": "ቀጥተኛ መልእክት ላክ",
  "mesh.peer.message": "መልእክት",
  "mesh.peer.send_sats": "ecash ላክ",
  "mesh.peer.view_peer_online": "አቻ {name} ን ተመልከት፣ ኦንላይን",
  "mesh.peer.view_relay_online": "አቻ {name} ን ተመልከት፣ ኦንላይን፣ የማስተላለፊያ ኖድ",
  "mesh.peer.last_seen_at": "ለመጨረሻ ጊዜ የታየው {ago}",
  "mesh.peer.direct": "ቀጥተኛ ግንኙነት",
  "mesh.peer.check_distance": "ርቀት መርምር",
  "mesh.peer.checking": "እየተመረመረ",
  "mesh.peer.no_reply": "ምላሽ የለም",
  "mesh.peer.no_reply_hint": "ተንቀሳቅሰው ሊሆን ይችላል፣ ወይም መተግበሪያቸው ላይመልስ ይችላል",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "ክልል",
  "mesh.level.province": "ዞን",
  "mesh.level.city": "ከተማ",
  "mesh.level.neighborhood": "ሰፈር",
  "mesh.level.block": "የከተማ ብሎክ",
  "mesh.level.building": "ሕንፃ",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ሊወጣ የሚችል",
  "wallet.balance.unit_hint": "በሳቶሺና በቢትኮይን መካከል ይቀያየራል",
  "wallet.balance.a11y": "ቀሪ ሂሳብ {value} {unit}",
  "wallet.balance.locked":
    "የቦርሳው ማከማቻ ተቆልፏል። ecash ህ ቁልፉ በመሣሪያው ቁልፍ ማከማቻ ውስጥ ባለ የተመሰጠረ ፋይል ውስጥ ይቀመጣል፤ ያ ፋይል ሊከፈት አልቻለም። መሣሪያህን ክፈትና Airhop ን እንደገና ክፈት።",
  "wallet.balance.tor_blocked":
    "Tor በርቷል፤ ስለዚህ የሚንት ጥያቄዎች ታግደዋል፦ በክፍት አውታረ መረብ ላይ ወጥተው የIP አድራሻህን ከecashህ ጋር ያገናኙታል። በሜሽ ላይ መላክና መቀበል አሁንም ይሠራል። ቢሆንም ሚንቶችን ለመድረስ በቅንብሮች ውስጥ {setting}ን አብራ።",
  "wallet.balance.offline":
    "ከመስመር ውጭ ነህ። አሁንም በአቅራቢያ ላሉ ሰዎች መክፈልና ቶከን መላክ ትችላለህ።",
  "wallet.balance.internet_off":
    "ኢንተርኔት ጠፍቷል፣ ስለዚህ ቦርሳው በአቅራቢያ ብቻ ይሰራል። ሚንቶችን ለመድረስ በቅንብሮች ውስጥ {setting}ን አብራ።",
  "wallet.balance.unconfirmed_note": "{amount} ገና ከሚንቱ ጋር አልተረጋገጠም",
  "wallet.balance.reserved_note": "{amount} በመንገድ ላይ ላለ ክፍያ ተይዟል",
  "wallet.balance.other_mint_note": "{amount} በተለየ የሚንት መለያ ውስጥ",
  "wallet.balance.test_mint_note":
    "ከሙከራ ሚንት የመጣ የጨዋታ ገንዘብ ያካትታል። ቢትኮይን አይደለም፤ ሊመነዘርም አይችልም።",
  "wallet.token": "ቶከን",
  "wallet.action.send_disabled": "የecash ቶከን ላክ፤ ቀሪ ሂሳብ ሲኖርህ ብቻ ይገኛል",
  "wallet.action.scan": "ቃኝ",
  "wallet.action.scan_a11y": "ቶከን፣ ደረሰኝ ወይም npub ቃኝ",
  "wallet.choose.paste": "ቶከን ለጥፍ",
  "wallet.choose.paste_desc": "ከመስመር ውጭም ይሰራል",
  "wallet.choose.scan": "QR ኮድ ቃኝ",
  "wallet.choose.scan_desc": "ከማንኛውም ቦርሳ የመጣ የCashu ቶከን",
  "wallet.choose.topup": "በLightning ሙላ",
  "wallet.choose.topup_desc": "ከማንኛውም የLightning ቦርሳ ደረሰኝ ይክፈሉ",
  "wallet.choose.token": "ቶከን ፍጠር",
  "wallet.choose.token_desc": "ያጋሩት ወይም QR ኮድ ያሳዩ፣ ከመስመር ውጭም ቢሆን",
  "wallet.choose.zap": "ለNostr እውቂያ ዛፕ ላክ",
  "wallet.choose.zap_desc": "ወደ npubቸው፣ በኢንተርኔት",
  "wallet.choose.invoice": "የLightning ደረሰኝ ክፈል",
  "wallet.choose.invoice_desc": "ወደ ማንኛውም የLightning ቦርሳ ያውጡ",
  "wallet.choose.tor_paused": "Tor ሲበራ ቆሟል",
  "wallet.choose.offline": "ኢንተርኔት ያስፈልገዋል",
  "wallet.choose.internet_off": "ኢንተርኔት ጠፍቷል",
  "wallet.choose.needs_mint": "መጀመሪያ ሚንት ጨምር",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ቶከኑ ሊገነባ አልቻለም",
  "wallet.send.unverified_note": "የዚህ ክፍያ ከፊሉ ሚንቱ ገና ያላረጋገጠው ecash ነው።",
  "wallet.send.title": "ecash ላክ",
  "wallet.send.amount_in": "መጠን በ{unit}",
  "wallet.send.body":
    "አስቀድሞ ካለህ ecash ከመስመር ውጭ ተገንብቷል። ቶከኑ መድረሱን እስክታረጋግጥ ድረስ ከቀሪ ሂሳብህ ለዘለቄታው የሚወጣ ምንም ነገር የለም።",
  "wallet.send.fee_note":
    "{spend} {unit} ከቀሪ ሂሳብህ ይወጣል፤ ተጨማሪው {fee} እነሱ ሊከፍሉት የነበረውን የሚንት ክፍያ ይሸፍናል",
  "wallet.send.qr_too_big":
    "ይህ ቶከን በጣም በብዙ ሳንቲሞች ተከፋፍሎ በQR ኮድ ውስጥ አይገባም። በምትኩ አጋራው ወይም ቅዳው፤ ወይም አንድ ላይ ለማድረግ በሚንቱ ላይ አድስ።",
  "wallet.send.bearer_note":
    "ይህን ሕብረቁምፊ የያዘ ማንኛውም ሰው የገንዘቡ ባለቤት ነው። ሳንቲሞቹ ተይዘዋል እንጂ አልወጡም፦ ወደ ማንም ካልደረሰ በእንቅስቃሴ ስር መልሰህ ልታገኛቸው ትችላለህ።",
  "wallet.send.qr_too_big_short":
    "ይህ ቶከን በጣም በብዙ ሳንቲሞች ተከፋፍሎ በQR ኮድ ውስጥ አይገባም። በምትኩ አጋራው ወይም ቅዳው።",
  "wallet.send.scan_note":
    "ከቦርሳቸው ይህን እንዲቃኙት አድርግ። እንደደረሰ እስክትመዘግብ ድረስ አሁንም መልሰህ ልታገኘው ትችላለህ።",
  "wallet.send.mesh_note":
    "ቶከኑ በሜሽ ላይ እንደ የተመሰጠረ ቀጥተኛ መልእክት ይወጣል። ኢንተርኔት አያስፈልግም።",
  "wallet.send.no_peers_note":
    "በአቅራቢያ ያሉ መሣሪያዎችን ለማግኘት የሜሽ ትሩን ክፈት፣ ወይም ቶከኑን በሌላ መንገድ አጋራ።",
  "wallet.send.send_to": "ወደ {name} ላክ",
  "wallet.send.memo": "ማስታወሻ (አማራጭ፤ ከቶከኑ ጋር ይጓዛል)",
  "wallet.send.building": "እየተገነባ…",
  "wallet.send.build": "ቶከን ገንባ",
  "wallet.send.inexact_body":
    "ሳንቲሞችህ ከመስመር ውጭ በትክክል {amount} {unit} ሊሠሩ አይችሉም። ልትገነባው የምትችለው ትንሹ ቶከን {spend} {unit} ነው፤ ከመስመር ውጭ ደግሞ መልስ የለም፦ ተጨማሪው {extra} {unit} ወደ ተቀባዩ ይሄዳል።",
  "wallet.send.send_amount": "{amount} ላክ",
  "wallet.send.sent_to": "{amount} {unit} ወደ {name} ተልኳል",
  "wallet.send.sent_to_body":
    "{route} እነሱ መቀበላቸውን እስክታረጋግጥ ድረስ፣ ወይም ሚንቱ ቶከኑ መመንዘሩን እስኪነግረን ድረስ፣ በእንቅስቃሴ ስር መልሶ የሚገኝ ሆኖ ይቆያል።",
  "wallet.send.copy_token": "ቶከኑን ቅዳ",
  "wallet.send.share_token": "ቶከኑን አጋራ",
  "wallet.send.open_in_wallet": "ይህን ቶከን በሌላ ቦርሳ ውስጥ ክፈት",
  "wallet.send.open_in_wallet_short": "በቦርሳ ውስጥ ክፈት",
  "wallet.send.to_peer": "ቶከኑን በአቅራቢያ ላለ አቻ ላክ",
  "wallet.send.to_peer_short": "ለአቻ ላክ",
  "wallet.send.mark_delivered": "እንደደረሰ መዝግብ",
  "wallet.send.they_got_it": "ደርሷቸዋል",
  "wallet.send.keep_pending": "ይህን ክፍያ በመጠባበቅ ላይ አቆይ",
  "wallet.send.decide_later": "በኋላ ወስን",
  "wallet.send.no_peers": "በክልል ውስጥ አቻ የለም",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ይህ የራስህ ክፍያ ነው",
  "wallet.receive.own_payment_body":
    "እነዚህ ሳንቲሞች ገና ላልጨረስከው ክፍያ ተይዘው ስለሆነ የሚጠየቅ ነገር የለም። በቀጥታ ወደ ቀሪ ሂሳብህ ለመመለስ በዚያ ክፍያ ላይ መልሶ ማግኘትን ተጠቀም።",
  "wallet.receive.already_have": "አስቀድሞ በቦርሳህ ውስጥ ነው",
  "wallet.receive.already_have_body":
    "በዚህ ቶከን ውስጥ ያለው ሁሉ አስቀድሞ እዚህ ተከማችቷል፤ ስለዚህ ምንም አልተጨመረም። ቀሪ ሂሳቦች አልተቀየሩም።",
  "wallet.receive.claiming": "አሁንም ሚንቱን በመጠበቅ ላይ",
  "wallet.receive.claiming_body":
    "ይህን ቶከን ቀደም ብሎ የመውሰድ ሙከራ ገና በሚንቱ አልተረጋገጠም፤ ስለዚህ ምንም አዲስ ነገር አልተላከም። ቦርሳው በራሱ ያጠናቅቀዋል። ሚንቱ ፈጽሞ ካልተቀበለው እንደገና ልትወስደው ትችላለህ።",
  "wallet.receive.stored_unconfirmed":
    "ከ{mint} ተከማችቷል፤ ግን ገና ከሚንቱ ጋር አልተረጋገጠም ({reason})።",
  "wallet.receive.offline": "ከመስመር ውጭ",
  "wallet.receive.redeemed_here":
    "በ{mint} ተመንዝሯል። ይህ ecash አሁን የአንተ ብቻ ነው፦ የላኪው ቅጂ ከእንግዲህ አይሠራም።",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "በ{mint} ተመንዝሯል። አሁን በማስረጃ የአንተ ነው፦ የላኪው የዚህ ቶከን ቅጂ ከእንግዲህ አይሠራም።",
  "wallet.receive.pending_unconfirmed":
    "ከ{mint} ተከማችቷል፤ ግን ሚንቱ ገና አለመውጣቱን አላረጋገጠም። ፊርማው ትክክል ነው፤ ስለዚህ ቶከኑ እውነተኛ ነው። በመስመር ላይ ስትሆን ከሚንቱ ጋር በራሱ ይረጋገጣል።",
  "wallet.receive.dleq_ok": "የሚንቱ ፊርማ ትክክል ሆኖ ተገኝቷል፤ ስለዚህ ቶከኑ እውነተኛ ነው።",
  "wallet.receive.dleq_warning":
    "በመስመር ላይ እስኪረጋገጥ ድረስ ላኪው በመርህ ደረጃ ሌላ ቦታ አውጥቶት ሊሆን ይችላል።",
  "wallet.receive.failed": "መቀበል አልተቻለም",
  "wallet.receive.title": "ecash ተቀበል",
  "wallet.receive.body":
    "የCashu ቶከን ለጥፍ። በመስመር ላይ ስትሆን ወዲያውኑ በሚንቱ ይመነዘራል፤ ከመስመር ውጭ ሲሆን ደግሞ ተከማችቶ ወደ መስመር ስትመለስ ከሚንቱ ጋር በራሱ ይረጋገጣል።",
  "wallet.receive.scan": "የecash QR ኮድ ቃኝ",
  "wallet.receive.receiving": "እየተቀበለ…",
  "wallet.receive.paste": "ከቅንጥብ ሰሌዳ ለጥፍ",
  "wallet.receive.trust_mint_body":
    "{mint}ን የምታምነው ከሆነ ብቻ ጨምረው፤ ሚንት የecash ህን የሚደግፈውን Bitcoin ይይዛል። መጨመሩ አንድ ጊዜ ኢንተርኔት ይፈልጋል፤ ከዚያ በኋላ ቶከኖቹን ያለ ኢንተርኔት መቀበል ትችላለህ።",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body": "ከ{from}… Nutzap ደርሶ ወደ ቦርሳህ ተመንዝሯል።",
  "wallet.zap.title": "ለNostr ማንነት zap ላክ",
  "wallet.zap.not_npub": "npub አይደለም",
  "wallet.zap.bad_key": "የተሳሳተ ቁልፍ",
  "wallet.zap.invalid_pubkey": "ልክ ያልሆነ pubkey",
  "wallet.zap.invalid_pubkey_body":
    "npub1… ወይም የ64 ቁምፊ ሄክስ የNostr pubkey አስገባ።",
  "wallet.zap.sent": "Nutzap ተልኳል",
  "wallet.zap.body":
    "የNIP-61 nutzap መረጃ አሳትመው ከሆነ ecash ሌላ ሰው እንዳያወጣው በቁልፋቸው ይቆለፋል፤ መልሶም አይገኝም። ካላሳተሙ ደግሞ በምትኩ መልሶ ሊገኝ በሚችል ቶከን ይሄዳል። የትኛው እንደሆነ ይነገርሃል።",
  "wallet.zap.contact": "ለ{name} zap ላክ",
  "wallet.zap.pubkey_placeholder": "npub1… ወይም የ64 ቁምፊ ሄክስ",
  "wallet.zap.sending": "እየተላከ…",
  "wallet.nostr.copied_body":
    "ይህን ለአንድ ሰው ስጠው፤ ብሉቱዝ ሳያስፈልግ ከAirhop ወይም ከማንኛውም ሌላ የNostr ቦርሳ zap ሊልክልህ ይችላል።",
  "wallet.nostr.copy_key": "ሰዎች zap እንዲልኩልህ የNostr ቁልፍህን ቅዳ",
  "wallet.nostr.your_key": "የአንተ የNostr ቁልፍ",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ሚንት ተጨምሯል",
  "wallet.mint.add_failed": "ሚንቱ ሊጨመር አልቻለም",
  "wallet.mint.added_named": "{name} ተጨምሯል",
  "wallet.mint.added_body":
    "{mint} {units} ያወጣል። ቁልፎቹ በዚህ መሣሪያ ላይ ተከማችተዋል፤ ስለዚህ ከእሱ የሚመጡ ቶከኖች ያለ ኢንተርኔትም ሊረጋገጡ ይችላሉ።",
  "wallet.mint.remove_plain":
    "{mint} ከቦርሳህ ይወገድ? የተከማቹ ቁልፎቹም አብረው ይሄዳሉ፤ ስለዚህ ከእሱ የሚመጡ ቶከኖች ከመስመር ውጭ ሊረጋገጡ አይችሉም።",
  "wallet.mint.remove_holdings":
    "{mint} የያዘው፦\n{holdings}\nማስወገዱ ይህን ሁሉ ከዚህ መሣሪያ ይሰርዘዋል። መጀመሪያ አውጣው ወይም ላከው።",
  "wallet.mint.title": "ሚንቶች",
  "wallet.mint.none_desc":
    "ሚንት የአንተን ecash ያወጣል እንዲሁም ይመልሳል። በLightning ለመሙላት ወይም ከእሱ ቶከኖችን ለመቀበል አንዱን ጨምር።",
  "wallet.mint.add": "ሚንት ጨምር",
  "wallet.mint.add_body":
    "ሚንት የecash ህን የሚደግፈውን Bitcoin ይይዛል፤ ስለዚህ እዚያ ከምታስቀምጠው ቀሪ ሂሳብ ጋር የምታምነውን ምረጥ። አድራሻው ከመቀመጡ በፊት ይመረመራል። ማንንም ማመን ካልፈለግህ በNutshell የራስህን አሂድ።",
  "wallet.mint.consolidate_body":
    "አንድ ቶከን ሁልጊዜ አንድ ሚንት ብቻ ነው መጥቀስ የሚችለው፤ ስለዚህ በበርካታ ሚንቶች የተከፋፈለ ቀሪ ሂሳብ ትልቁ ከያዘው በላይ የሆነ መጠን ሊከፍል አይችልም። Airhop ሊያዘዋውረው ይችላል፦ እያንዳንዱ ሌላ ሚንት አንተ በመረጥከው ሚንት የወጣን የLightning ደረሰኝ ይከፍላል። ትንሽ የመተላለፊያ ክፍያ ያስከፍላል፤ ኢንተርኔትም ይፈልጋል።",
  "wallet.mint.add_short": "ሚንት ጨምር",
  "wallet.mint.checking": "እየተመረመረ…",
  "wallet.mint.remove_with_balance": "ቀሪ ሂሳብ ያለው ሚንት ይወገድ?",
  "wallet.mint.remove": "ሚንት አስወግድ",
  "wallet.mint.delete_anyway": "ለማንኛውም ሰርዝ",
  "wallet.mint.consolidate": "ሁሉንም ቀሪ ሂሳቦች ወደ አንድ ሚንት አዛውር",
  "wallet.mint.confirm_with": "ቀሪ ሂሳብን ከ{mint} ጋር አረጋግጥ",
  "wallet.mint.available_amount": "{amount} {unit} ይገኛል",
  "wallet.mint.move_everything_to": "ሁሉንም ወደ {mint} አዛውር",
  "wallet.mint.consolidate_title": "ወደ አንድ ሚንት አዛውር",
  "wallet.mint.moving": "እየተዛወረ…",
  "wallet.mint.move": "አዛውር",
  "wallet.mint.moved": "ተዛውሯል",
  "wallet.mint.moved_body":
    "{fees} {unit} የLightning መተላለፊያ ክፍያ ከተከፈለ በኋላ አሁን {amount} {unit} በ{mint} ውስጥ ነው።",
  "wallet.mint.nothing_moved": "ምንም አልተዛወረም",
  "wallet.mint.move_pending": "በመንገድ ላይ ነው",
  "wallet.mint.deposit_pending":
    "{amount} {unit} ከ{mint} ወጥቶ ወደ {target} በመንገድ ላይ ነው። ዝውውሩ ሲወሰድ ይደርሳል፣ ቦርሳው ደግሞ መሞከሩን ይቀጥላል።",
  "wallet.mint.destination": "· መድረሻ",
  "wallet.mint.will_move": "· ይዛወራል",
  "wallet.mint.issued_by": "አውጪ",
  "wallet.mint.test_badge": "ሙከራ",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "የAirhop ቦርሳ ሙሌት",
  "wallet.ln.invoice_failed": "ደረሰኙ ሊፈጠር አልቻለም",
  "wallet.ln.price_failed": "የዚህ ደረሰኝ ዋጋ ሊሰላ አልቻለም",
  "wallet.ln.paid": "ተከፍሏል",
  "wallet.ln.deposit_credited":
    "ደረሰኙ ተከፍሎ {mint} {amount} {unit} አውጥቷል። ይህ ቀሪ ሂሳብ ተረጋግጧል፦ ወዲያውኑ ከመስመር ውጭ ልታወጣው ትችላለህ።",
  "wallet.ln.withdrawn":
    "{amount} {unit} በLightning ተከፍሏል። ሚንቱ {fee} {unit} የመተላለፊያ ክፍያ አስከፍሏል።",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} በLightning ተከፍሏል። ሚንቱ {fee} {unit} የመተላለፊያ ክፍያ አስከፍሎ ከተያዘው ውስጥ {change} {unit} ወደ ቀሪ ሂሳብህ መልሷል።",
  "wallet.ln.payment_failed": "ክፍያው አልተሳካም",
  "wallet.ln.deposit_body":
    "ሚንቱ ደረሰኝ ይሰጥሃል። ከማንኛውም የLightning ቦርሳ ክፈለውና sats ከመስመር ውጭ ልታወጣው በምትችለው ecash መልክ ይመለሳል።",
  "wallet.ln.pay_invoice_for":
    "ይህን የ{amount} {unit} ደረሰኝ ክፈል። ቦርሳው ክፍያውን እየተከታተለ ecash ህን በራስ-ሰር ያወጣል።",
  "wallet.ln.expired_body":
    "የዚህ ደረሰኝ ጊዜ አልፎበታል። አስቀድመህ ከፍለኸው ከሆነ ቀሪ ሂሳቡ በራስ-ሰር ይጨመራል።",
  "wallet.ln.waiting_expires": "ክፍያ በመጠባበቅ ላይ · በ{countdown} ውስጥ ጊዜው ያልፋል",
  "wallet.ln.withdraw_body":
    "የbolt11 ደረሰኝ ለጥፍና ሚንቱ ከecash ህ ይከፍለዋል። መጀመሪያ የመተላለፊያ መጠባበቂያው ይነገርሃል፤ መተላለፊያው ያልተጠቀመበት ሁሉ ወደ ቀሪ ሂሳብህ ይመለሳል።",
  "wallet.ln.up_to": "እስከ {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} ክፈል",
  "wallet.ln.deposit_title": "በLightning ሙላ",
  "wallet.ln.amount_placeholder": "መጠን በsats",
  "wallet.ln.requesting": "እየተጠየቀ…",
  "wallet.ln.get_invoice": "ደረሰኝ አግኝ",
  "wallet.ln.copy_invoice": "ደረሰኙን ቅዳ",
  "wallet.ln.open_wallet": "በLightning ቦርሳ ውስጥ ክፈት",
  "wallet.ln.open_wallet_short": "በቦርሳ ውስጥ ክፈት",
  "wallet.ln.waiting": "ክፍያ በመጠባበቅ ላይ…",
  "wallet.ln.new_invoice": "አዲስ ደረሰኝ ፍጠር",
  "wallet.ln.new_invoice_short": "አዲስ ደረሰኝ",
  "wallet.ln.withdraw_title": "ወደ Lightning አውጣ",
  "wallet.ln.scan_invoice": "የLightning ደረሰኝ QR ኮድ ቃኝ",
  "wallet.ln.paid_from": "የተከፈለው ከ",
  "wallet.ln.invoice": "ደረሰኝ",
  "wallet.ln.routing_reserve": "የመተላለፊያ መጠባበቂያ",
  "wallet.ln.reserved": "ከቀሪ ሂሳብ የተያዘ",
  "wallet.ln.paying": "እየተከፈለ…",
  "wallet.ln.get_quote": "ግምት አግኝ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "ምትኬው ሊዘጋጅ አልቻለም",
  "wallet.backup.on": "ምትኬ በርቷል",
  "wallet.backup.on_body":
    "ቀሪ ሂሳብህ አሁን ከእነዚያ አሥራ ሁለት ቃላት እንደገና ሊገነባ ይችላል።\n\nሌላ ሰው የሰጠህ ማንኛውም ነገር በሚንቱ እስክታድስ ድረስ ከሐረጉ ውጭ ይቆያል፤ ማገገሚያውም የሚንት ዝርዝርህን ስለሚፈልግ ከቃላቱ ጎን ጽፈህ አስቀምጠው።",
  "wallet.backup.no_phrase": "የተከማቸ ሐረግ የለም",
  "wallet.backup.no_phrase_body":
    "የማገገሚያ ሐረጉ ከመሣሪያው ቁልፍ ማከማቻ ሊነበብ አልቻለም። መሣሪያውን ክፈትና እንደገና ሞክር።",
  "wallet.backup.replace_title": "አሁን ያለህ ሐረግ ይተካ?",
  "wallet.backup.replace_body":
    "አስቀድሞ የማገገሚያ ሐረግ አለህ። የተለየ ሐረግ መመለስ ያንን ይተካዋል። በአሮጌው ሐረግ የተሸፈኑ ሳንቲሞች በዚህ መሣሪያ ላይ ሊወጡ የሚችሉ ሆነው ይቀጥላሉ፤ ግን ሊመለሱ የሚችሉ መሆናቸው ያበቃል፤ ስለዚህ ከመቀጠልህ በፊት አሮጌዎቹ ቃላት መጻፋቸውን አረጋግጥ።",
  "wallet.backup.replace": "ተካ",
  "wallet.backup.replace_unseen_body":
    "ይህ ቦርሳ ሲዘጋጅ ለአንተ የተሠራ የማገገሚያ ሐረግ አለው፣ ሳንቲሞችህም በእሱ ስር ተፈጥረዋል። ሌላ ሐረግ መመለስ እስከመጨረሻው ይተካዋል። ሳንቲሞቹ በዚህ መሣሪያ ላይ ሊወጡ ይችላሉ፣ እያንዳንዱ ሚንት በሚታደስበት ቀጣይ ጊዜም ወደ አዲሱ ሐረግ ይዛወራሉ።",
  "wallet.backup.invalid_phrase": "ያ ሐረግ ልክ አይደለም",
  "wallet.backup.invalid_phrase_body":
    "ሐረጉ አብሮ የተሠራ የማረጋገጫ ስሌት አለው፤ ይህኛው ግን አላለፈም። በስህተት የተጻፈ፣ የጎደለ ወይም የተለዋወጠ ቃል ፈልግ።",
  "wallet.backup.not_bip39": "እነዚህ የBIP-39 ቃላት አይደሉም፦ {words}። አጻጻፉን አረጋግጥ።",
  "wallet.backup.add_mint_first": "መጀመሪያ ሚንት ጨምር",
  "wallet.backup.add_mint_first_body":
    "ማገገሚያው የሚሠራው አንድን ሚንት ለአንተ የትኞቹን ሳንቲሞች እንደፈረመ በመጠየቅ ነው፤ ስለዚህ የትኛውን መጠየቅ እንዳለበት ማወቅ አለበት። ትጠቀምባቸው የነበሩትን ሚንቶች ጨምርና ከዚያ መልስ።",
  "wallet.backup.restore_failed": "መመለስ አልተሳካም",
  "wallet.backup.phrase": "የማገገሚያ ሐረግ",
  "wallet.backup.auth_prompt": "የማገገሚያ ሐረግህን ለማየት አንተ መሆንህን አረጋግጥ",
  "wallet.backup.state_unconfirmed": "ምትኬ በርቷል ግን አልተረጋገጠም",
  "wallet.backup.state_off": "ምትኬ ጠፍቷል",
  "wallet.backup.badge_on": "በርቷል",
  "wallet.backup.badge_unconfirmed": "ያልተረጋገጠ",
  "wallet.backup.badge_off": "ጠፍቷል",
  "wallet.backup.view": "የማገገሚያ ሐረግን ተመልከት",
  "wallet.backup.setup": "የማገገሚያ ሐረግ አዘጋጅ",
  "wallet.backup.view_short": "ሐረግ ተመልከት",
  "wallet.backup.setup_short": "አዘጋጅ",
  "wallet.backup.restore": "ቦርሳን ከማገገሚያ ሐረግ መልስ",
  "wallet.backup.restore_short": "መልስ",
  "wallet.backup.setup_title": "የማገገሚያ ሐረግ አዘጋጅ",
  "wallet.backup.on_body_short":
    "ቀሪ ሂሳብህ ከአሥራ ሁለቱ ቃላትህ በአዲስ መሣሪያ ላይ እንደገና ሊገነባ ይችላል።",
  "wallet.backup.unconfirmed_body":
    "የተጻፈ ቅጂ እንዳለህ ፈጽሞ አላረጋገጥክም። አሁን ቃላቱ ያሉት በዚህ ስልክ ላይ ብቻ ነው፤ ምትኬ ደግሞ ሊተርፍ የሚገባው ከዚህ ስልክ መጥፋት ነው። ሐረጉን ተመልከትና ጻፈው።",
  "wallet.backup.not_covered":
    "{amount} ገና አልተሸፈነም። የተሰጡህ ሳንቲሞች የላኪያቸውን ሚስጥር ይዘው ስለሚመጡ በሐረግህ ስር የሚገቡት ከተለዋወጡ በኋላ ብቻ ነው። ለማስጠበቅ አንድ ሚንት አድስ።",
  "wallet.backup.off_body":
    "ecash ህ ያለው በዚህ ስልክ ላይ ብቻ ነው። ብታጣው አንተን ጨምሮ ማንም ገንዘቡን ሊያስመልስ አይችልም። የማገገሚያ ሐረግ ቀሪ ሂሳብህን የትም ቦታ እንደገና ሊገነባ የሚችል አሥራ ሁለት ቃላት ነው።",
  "wallet.backup.about_to_see": "አሥራ ሁለት ቃላት ልታይ ነው። እነሱ ራሳቸው ገንዘቡ ናቸው።",
  "wallet.backup.exact_order":
    "አሥራ ሁለት ቃላት፣ በዚሁ ትክክለኛ ቅደም ተከተል። እነሱን የያዘ ማንኛውም ሰው ቀሪ ሂሳብህን ይዟል።",
  "wallet.backup.verify_body":
    "ማንም ያልጻፈው ሐረግ ከሌለ ሐረግ የባሰ ነው፤ ምክንያቱም የሌለ የደህንነት መረብ ስለሚመስል። ለማረጋገጥ ሁለት ቃላት።",
  "wallet.backup.verify_mismatch": "ይህ አይዛመድም። የጻፍከውን ቅጂ አረጋግጥ።",
  "wallet.backup.restore_body":
    "አሥራ ሁለቱን ቃላት አስገባ። Airhop ሳንቲሞችህን እንደገና ያመነጫል፤ እያንዳንዱን ሚንት የትኞቹን እንደፈረመ ይጠይቃል፤ ስለዚህ ቀሪ ሂሳቡ ሚንቱ ከሚይዘው መዝገብ ይመለሳል።",
  "wallet.backup.warn_secret":
    "እነዚህን የሚያነብ ማንኛውም ሰው ቀሪ ሂሳብህን ሊወስድ ይችላል። ቅጽበታዊ ገጽ እይታ አታንሳቸው፤ በዚህ ስልክ ላይም አታስቀምጣቸው።",
  "wallet.backup.warn_paper":
    "በወረቀት ላይ ጻፋቸውና ደህና ቦታ አስቀምጣቸው። ስልኩ ከጠፋ Airhop እንደገና ሊያሳይህ አይችልም።",
  "wallet.backup.warn_scope":
    "እነዚህ የሚገነቡት ecash ህን ብቻ ነው። ማንነትህ፣ ውይይቶችህና እውቂያዎችህ አልተሸፈኑም።",
  "wallet.backup.warn_mints":
    "ማገገሚያው አንድን ሚንት የትኞቹን ሳንቲሞች እንደፈረመ መጠየቅ ስላለበት የሚንት ዝርዝርህን ከቃላቱ ጎን ጻፈው።",
  "wallet.backup.preparing": "እየተዘጋጀ…",
  "wallet.backup.show_phrase": "ሐረጌን አሳየኝ",
  "wallet.backup.your_phrase": "የአንተ የማገገሚያ ሐረግ",
  "wallet.backup.write_down": "እነዚህን ጻፋቸው",
  "wallet.backup.copy_phrase": "የማገገሚያ ሐረግን ወደ ቅንጥብ ሰሌዳ ቅዳ",
  "wallet.backup.copy_clipboard": "ወደ ቅንጥብ ሰሌዳ ቅዳ",
  "wallet.backup.written_down": "ጽፌያቸዋለሁ",
  "wallet.backup.check_copy": "ቅጂህን አረጋግጥ",
  "wallet.backup.confirm": "አረጋግጥ",
  "wallet.backup.restore_title": "ከሐረግ መልስ",
  "wallet.backup.phrase_placeholder": "አሥራ ሁለት ቃላት፣ በክፍተት የተለያዩ",
  "wallet.backup.no_mints_yet":
    "ገና ሚንቶች አልተጨመሩም። ማገገሚያው የተወሰነ ሚንት መጠየቅ ስላለበት መጀመሪያ ትጠቀምባቸው የነበሩትን ጨምር።",
  "wallet.backup.scanning": "እየተፈለገ…",
  "wallet.backup.restore_progress": "{mint} · የቁልፍ ስብስብ {step} ከ{total}",
  "wallet.backup.will_scan":
    "የሚፈለጉት፦ {mints}። ያልጨመርከው ሚንት ፈጽሞ አይጠየቅም፤ ስለዚህ እዚያ ያለው ቀሪ ሂሳብ አይታይም።",
  "wallet.backup.word_n": "ቃል {position}",
  "wallet.backup.unreachable_mints":
    "ሊደረስባቸው አልተቻለም፦ {mints}። እዚያ ያለው ማንኛውም ቀሪ ሂሳብ አሁንም አለ። የተሻለ ግንኙነት ሲኖርህ እንደገና ሞክር።",
  "wallet.backup.nothing_recovered": "ከተፈለጉት ሚንቶች ምንም አልተመለሰም።",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "እንደደረሰ ይመዝገብ?",
  "wallet.delivered.body":
    "ይህ {amount} {unit} ን ለዘለቄታው ይለቅቃል። በእውነት ካልደረሰ መልሰህ ልታገኘው አትችልም።",
  "wallet.delivered.body_generic":
    "ይህ የተያዘውን መጠን ለዘለቄታው ይለቅቃል። በእውነት ካልደረሰ መልሰህ ልታገኘው አትችልም።",
  "wallet.delivered.cancel": "ገና አይደለም",
  "wallet.delivered.confirm": "ደርሷቸዋል",
  "wallet.reclaim.title": "ይህ ቶከን መልሶ ይገኝ?",
  "wallet.reclaim.body":
    "{amount} {unit} ወደ ቀሪ ሂሳብህ ይመለሳል፤ የሰጠኸው ቶከንም ሚንቱ መድረስ እንደተቻለ መሥራት ያቆማል። ከዚያ በፊት ከመነዘሩት ግን የእነሱ ሆኖ ይቀራል።",
  "wallet.reclaim.keep": "በመጠባበቅ ላይ አቆይ",
  "wallet.reclaim.confirm": "መልሰህ አግኝ",
  "wallet.reclaim.claimed_title": "አስቀድመው መንዝረውታል",
  "wallet.reclaim.claimed_body":
    "ሚንቱ ይህ ቶከን አስቀድሞ እንደተመነዘረ ይገልጻል፤ ስለዚህ {amount} {unit} ደርሷቸዋል፣ ወደ ቀሪ ሂሳብህም ምንም አልተመለሰም።",
  "wallet.copied.token_body":
    "ቶከኑ በቅንጥብ ሰሌዳህ ላይ ነው። እንደደረሰ እስክትመዘግብ ድረስ እዚህ ተይዞ ይቆያል፤ ስለዚህ የመጀመሪያው ሙከራ ካልተሳካ እንደገና ልትለጥፈው ትችላለህ።",
  "wallet.copied.refused_token_body":
    "ቶከኑ በቅንጥብ ሰሌዳህ ላይ ነው። ይህ ቦርሳ ከእንግዲህ አይቆጥረውም፤ ስለዚህ ለላከልህ ሰው መመለስ ትችላለህ።",
  "wallet.copied.phrase_body":
    "በይለፍ ቃል አስተዳዳሪ ውስጥ ለጥፈውና ከዚያ ቅንጥብ ሰሌዳህን አጽዳ። ሌሎች መተግበሪያዎች ቅንጥብ ሰሌዳውን ማንበብ ይችላሉ፤ በአንዳንድ ቅንብሮችም ወደ ሌሎች መሣሪያዎችህ ይመሳሰላል።",
  "wallet.refresh.failed": "ማደስ አልተሳካም",
  "wallet.refresh.partly": "በከፊል ታድሷል",
  "wallet.refresh.done": "ታድሷል",
  "wallet.refresh.unreachable": "{mints} ሊደረስባቸው አልተቻለም። ሌላው ሁሉ ወቅታዊ ነው።",
  "wallet.refresh.swapped": "{amount} {unit} ተረጋግጦ በአዲስ ecash ተለውጧል።",
  "wallet.refresh.secured": "አሁን {amount} {unit} በማገገሚያ ሐረግህ ተሸፍኗል።",
  "wallet.refresh.refused":
    "{amount} {unit} በሚንቱ ውድቅ ተደርጎ ከቀሪ ሂሳብህ ተወግዷል። ቶከኑ በእንቅስቃሴ ውስጥ ይቆያል።",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} አሁንም ሚንቱን እየጠበቀ ነው፤ በኋላ ይረጋገጣል።",
  "wallet.refresh.all_confirmed": "እዚህ ያለው ሁሉ አስቀድሞ ከሚንቱ ጋር ተረጋግጦ ነበር።",
  "wallet.pending.reserved_desc":
    "ተገንብቶ ተይዟል፤ መድረሱ አልተረጋገጠም። ሳንቲሞቹ ሁለት ጊዜ እንዳይወጡ ከቀሪ ሂሳብህ ውጭ ተይዘዋል።",
  "wallet.pending.locked_desc":
    "አስቀድሞ በተቀባዩ ቁልፍ ተቆልፏል፤ ስለዚህ እነሱ ብቻ ናቸው ሊያወጡት የሚችሉት። ገና አልደረሳቸውም ብቻ። ለመጨረስ ቶከኑን አጋራ።",
  "wallet.pending.show_qr": "ይህን ቶከን እንደ QR ኮድ አሳይ",
  "wallet.pending.copy_again": "ቶከኑን እንደገና ቅዳ",
  "wallet.pending.share_again": "ቶከኑን እንደገና አጋራ",
  "wallet.pending.mark_delivered": "እንደደረሰ መዝግብ",
  "wallet.pending.delivered": "ደርሷል",
  "wallet.pending.reclaim_into": "ይህን ቶከን ወደ ቀሪ ሂሳብህ መልሰህ አግኝ",
  "wallet.activity.title": "እንቅስቃሴ",
  "wallet.activity.none": "ገና ምንም የለም",
  "wallet.activity.none_hint":
    "ecash አዲስ ነገር ነው? እንዴት እንደሚሰራ ለማየት ከላይ {help} ን ንካ።",
  "wallet.activity.show_fewer": "ጥቂት ክፍያዎችን አሳይ",
  "wallet.activity.show_less": "ጥቂት አሳይ",
  "wallet.activity.received_unconfirmed": "ደርሷል፣ አልተረጋገጠም",
  "wallet.activity.received": "ደርሷል",
  "wallet.activity.receive_failed": "መቀበል አልተሳካም",
  "wallet.activity.reclaimed": "መልሶ ተገኝቷል",
  "wallet.activity.send_failed": "መላክ አልተሳካም",
  "wallet.activity.sent": "ተልኳል",
  "wallet.activity.status_pending": "በመጠባበቅ ላይ",
  "wallet.activity.status_failed": "አልተሳካም",
  "wallet.activity.status_reclaimed": "መልሶ ተገኝቷል",
  "wallet.activity.status_expired": "ጊዜው አልፎበታል",
  "wallet.activity.ln_deposit": "በLightning መሙላት",
  "wallet.activity.ln_withdrawal": "የLightning ወጪ",
  "wallet.activity.nutzap_received": "Nutzap ደርሷል",
  "wallet.activity.nutzap_claiming": "Nutzap፣ እየተወሰደ",
  "wallet.activity.spent_removed": "ወጪ የሆኑ ሳንቲሞች ተወግደዋል",
  "wallet.activity.refreshed": "ከሚንቱ ጋር ተረጋግጧል",
  "wallet.activity.refreshing": "ከሚንቱ ጋር በማረጋገጥ ላይ",
  "wallet.activity.copy_refused": "ውድቅ የተደረገውን ቶከን ቅዳ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "ሜሽ ከመስመር ውጭ",
  "wallet.mesh_offline_body":
    "የሜሽ አገልግሎቱ እየሠራ አይደለም፤ ስለዚህ ቶከኑን የሚሰጠው ነገር የለም። በእንቅስቃሴ ስር ተይዞ ይቆያል።",
  "wallet.xfer.route_mesh": "በሜሽ በኩል በቀጥታ ወደ መሣሪያቸው ተላልፏል።",
  "wallet.xfer.route_nostr": "ከብሉቱዝ ክልል ውጭ ስለነበሩ በምትኩ በኢንተርኔት ሄደ።",
  "wallet.xfer.route_courier":
    "አሁን ወደ እነሱ የሚወስድ መንገድ የለም። ሌሎች መሣሪያዎች ይዘውት ይሄዳሉ፤ አንዱ ሲደርስባቸውም ያደርሱታል።",
  "wallet.xfer.route_queued":
    "ገና ሊደረስባቸው አልተቻለም። በተራ ላይ ነው፤ እንደተገኙም ወዲያውኑ ይላካል።",
  "wallet.xfer.route_too_large_airhop":
    "በኢንተርኔት ለመሄድ ወይም በሌሎች መሣሪያዎች ለመጓጓዝ በጣም ትልቅ ነው። ወደ ክልል ሲመለሱ በብሉቱዝ ይላካል፤ ወይም አሁን ለመክፈል ቶከኑን ከእንቅስቃሴ አጋራ።",
  "wallet.xfer.route_too_large":
    "ወደ እነሱ ለሚወስድ ለማንኛውም መንገድ በጣም ትልቅ ነው፤ የዚህ መጠን ቶከን በብሉቱዝ የሚደርሰው Airhop ያለበትን ስልክ ብቻ ነው። ለመክፈል ከእንቅስቃሴ አጋራው።",
  "wallet.xfer.mesh_offline_body":
    "የሜሽ አገልግሎቱ እየሠራ አይደለም፤ ስለዚህ ቶከኑን የሚያስተላልፍበት መንገድ የለም። ምንም አልተቀነሰም።",
  "wallet.xfer.could_not_send": "መላክ አልተቻለም",
  "wallet.xfer.inexact_body":
    "ሳንቲሞችህ ከመስመር ውጭ በትክክል {amount} {unit} ሊሠሩ አይችሉም። ልትገነባው የምትችለው ትንሹ ቶከን {spend} {unit} ነው፤ ተጨማሪው {extra} {unit} ደግሞ መልሶ የማይገኝ ሆኖ ወደ እነሱ ይሄዳል።",
  "wallet.xfer.send_amount": "{amount} ላክ",
  "wallet.xfer.mesh_offline": "ሜሽ ከመስመር ውጭ",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "በቁልፋቸው ተቆልፎ ወደ Nostr ታትሟል። በመስመር ላይ ይሁኑ አይሁኑ የእነሱ ነው።",
  "wallet.pay.rail_nutzap_dm":
    "በቁልፋቸው ተቆልፏል። አስተላላፊው ስላልተቀበለው በምትኩ እንደ መልእክት ወደ እነሱ ሄደ።",
  "wallet.pay.rail_nutzap_undelivered":
    "በቁልፋቸው ተቆልፏል፤ ግን ገና የሚያጓጉዘው ነገር አልተገኘም። በተራ ላይ ነው፤ ቶከኑም በእንቅስቃሴ ስር ነው።",
  "wallet.pay.final":
    "የተቆለፉ ክፍያዎች መልሰው አይገኙም፦ አሁን እነዚህን ሳንቲሞች ማውጣት የሚችለው ቁልፋቸው ብቻ ነው።",
  "wallet.pay.reclaimable": "መድረሱን እስክታረጋግጥ ድረስ ከእንቅስቃሴ መልሶ የሚገኝ ሆኖ ይቆያል።",
  "wallet.pay.why_no_relay": "በዚህ መንገድ የተላከው የአስተላላፊ ግንኙነት ስላልነበረ ነው።",
  "wallet.pay.why_no_shared_mint":
    "በዚህ መንገድ የተላከው ተቀባዩ ከሚቀበላቸው ሚንቶች በአንዱም በቂ ገንዘብ ስለሌለህ ነው።",
  "wallet.pay.why_no_nutzap_info":
    "በዚህ መንገድ የተላከው ተቀባዩ የnutzap መረጃ ስላላሳተመ ነው (NIP-61 kind 10019)።",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} ወደ {name}",
  "wallet.pay.thread_receipt": "{amount} {unit} በቁልፋቸው ተቆልፎ ልከሃል።",
  "wallet.pay.title": "ecash ላክ",
  "wallet.pay.to": "ወደ {name}",
  "wallet.pay.amount": "መጠን በsats",
  "wallet.pay.memo": "ማስታወሻ (አማራጭ፣ ይፋዊ)",
  "wallet.pay.send": "ላክ",
  "wallet.pay.sending": "እየተላከ…",
  "wallet.pay.action": "ecash ላክ",
  "wallet.pay.confirm_title": "{amount} {unit} ለ{name} ይላክ?",
  "wallet.pay.confirm_final": "በእነሱ ቁልፍ ተቆልፏል። አንዴ ከተላከ መመለስ አይቻልም።",
  "wallet.pay.confirm_reclaimable": "እስኪወስዱት ድረስ ከእንቅስቃሴ መልሰህ መውሰድ ትችላለህ።",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "የካሜራ መዳረሻ",
  "wallet.scan.camera_purpose": "የecash QR ኮድ ለመቃኘት",
  "wallet.scan.photo_label": "የፎቶ መዳረሻ",
  "wallet.scan.photo_purpose": "ከምስል ውስጥ የecash QR ለማንበብ",
  "wallet.scan.no_token": "በዚያ ምስል ውስጥ የecash ቶከን አልተገኘም።",
  "wallet.scan.no_invoice": "በዚያ ምስል ውስጥ የLightning ደረሰኝ አልተገኘም።",
  "wallet.scan.unreadable": "ያ ምስል ሊነበብ አልቻለም።",
  "wallet.scan.camera_failed":
    "ካሜራው ሊጀመር አልቻለም። ሌሎች የካሜራ መተግበሪያዎችን ዝጋና እንደገና ሞክር።",
  "wallet.scan.close": "ቃኚውን ዝጋ",
  "wallet.scan.on_device": "በዚህ መሣሪያ ላይ ይነበባል፤ ምንም ወደ የትም አይላክም።",
  "wallet.scan.aim_token": "ወደ የecash QR ኮድ አነጣጥር።",
  "wallet.scan.aim_invoice": "ወደ የLightning ደረሰኝ QR ኮድ አነጣጥር።",
  "wallet.scan.title_token": "ecash ቃኝ",
  "wallet.scan.title_invoice": "ደረሰኝ ቃኝ",
  "wallet.scan.title_any": "QR ኮድ ቃኝ",
  "wallet.scan.aim_any": "ወደ ቶከን፣ ደረሰኝ ወይም npub QR ኮድ አነጣጥር።",
  "wallet.scan.no_any": "በዚያ ምስል ውስጥ ቶከን፣ ደረሰኝ ወይም npub አልተገኘም።",
  "wallet.scan.not_usable": "ያ የQR ኮድ እዚህ Airhop ሊጠቀምበት የሚችል አይደለም።",
  "wallet.scan.use_camera_a11y": "በካሜራ ቃኝ",
  "wallet.scan.use_camera": "ካሜራ ተጠቀም",
  "wallet.scan.pick_image_a11y": "ከተቀመጠ ምስል የQR ኮድ አንብብ",
  "wallet.scan.pick_image": "ከፎቶዎች ምረጥ",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu ምንድን ነው?",
  "wallet.explain.intro":
    "Cashu ለBitcoin የተዘጋጀ ecash ነው። ቶከን ለያዘው ሰው ገንዘብ የሚያወጣ ሕብረቁምፊ ነው፤ ሚንቱ ማን ምን እንዳወጣ እንዳያውቅ በዓይነ ስውር ፊርማ ይፈረማል። መለያም መግቢያም የለም። Airhop ገንዘብህን በጭራሽ አይይዝም፤ ሳንቲሞችህ በዚህ ስልክ ላይ ናቸው፣ የሚያወጧቸውም የመረጥካቸው ሚንቶች ናቸው።",
  "wallet.explain.send": "ላክ",
  "wallet.explain.send_desc":
    "አንድን መጠን በብሉቱዝ በኩል በአቅራቢያ ላለ አቻ ልታስተላልፈው ወይም እንደ ጽሑፍ ልታጋራው ወደምትችለው ቶከን ይቀይረዋል። ያለ ኢንተርኔት ይሠራል። መድረሱን እስክታረጋግጥ ድረስ ሳንቲሞቹ ተይዘው ይቆያሉ።",
  "wallet.explain.receive": "ተቀበል",
  "wallet.explain.receive_desc":
    "ለመጨመር ቶከን ለጥፍ። በመስመር ላይ ስትሆን ወዲያውኑ በሚንቱ ይለወጣል፤ ይህም በማስረጃ የአንተ ያደርገዋል። ከመስመር ውጭ ሲሆን ሳይረጋገጥ ይከማቻል፤ ወደ መስመር ስትመለስም ከሚንቱ ጋር በራሱ ይረጋገጣል።",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "ለNostr ማንነት ይከፍላል። የNIP-61 nutzap መረጃ አሳትመው ከሆነ ecash እነሱ ብቻ እንዲያወጡት በቁልፋቸው ይቆለፋል። ካልሆነ ወደ የተመሰጠረ ቀጥተኛ መልእክት ይመለሳል። ኢንተርኔት ይፈልጋል።",
  "wallet.explain.add_mint": "ሚንት ጨምር",
  "wallet.explain.add_mint_desc":
    "የecash ህን የሚያወጣውንና የሚመነዝረውን ሚንት ያስቀምጣል፤ ከእሱ የሚመጡ ቶከኖች ከመስመር ውጭ እንዲረጋገጡ ይፋዊ ቁልፎቹንም ያከማቻል። እዚያ ከምታስቀምጠው ቀሪ ሂሳብ ጋር የምታምነውን ሚንት ምረጥ።",
  "wallet.explain.phrase": "የማገገሚያ ሐረግ",
  "wallet.explain.phrase_desc":
    "ሳንቲሞችህ ቦርሳው መጀመሪያ ላይ ካመነጫቸው አሥራ ሁለት ቃላት ይወሰዳሉ፤ ስለዚህ አዲስ ስልክ ሚንቶችህን የትኞቹን ሳንቲሞች እንደፈረሙ በመጠየቅ ቀሪ ሂሳቡን እንደገና ሊገነባ ይችላል። እስክታያቸውና እስክትጽፋቸው ድረስ ያሉት በዚህ ስልክ ላይ ብቻ ነው።",

  // ---- Wallet: failures ----
  "wallet.err.locked": "ቦርሳው ተቆልፏል",
  "wallet.err.mint_unreachable": "ሚንቱ ሊደረስበት አልቻለም",
  "wallet.err.tor_blocked": "Tor በርቶ እያለ ታግዷል",
  "wallet.err.insufficient": "በቂ ቀሪ ሂሳብ የለም",
  "wallet.err.exact_amount": "ያንን ትክክለኛ መጠን መላክ አይቻልም",
  "wallet.err.no_mint": "ሚንት የለም",
  "wallet.err.mint_unsupported": "ሚንቱ ያንን ማድረግ አይችልም",
  "wallet.err.mint_refused": "ሚንቱ አልተቀበለም",
  "wallet.err.unreadable": "ሊነበብ የማይችል ቶከን",
  "wallet.err.rejected": "ቶከኑ ተቀባይነት አላገኘም",
  "wallet.err.already_spent": "አስቀድሞ ወጪ ሆኗል",
  "wallet.err.change_pending": "ተከፍሏል፤ መልሱ በመጠባበቅ ላይ",
  "wallet.svc.mint_unreachable": "ሚንቱ ሊደረስበት አልቻለም።",
  "wallet.svc.mint_http_error": "ሚንቱ በስህተት መለሰ (HTTP {status})።",
  "wallet.svc.tor_ios": "በiOS ላይ የሚንት ጥያቄዎች በTor አያልፉም።",
  "wallet.svc.tor_ios_body":
    "በiOS ላይ Tor የሚሸፍነው Nostr ን ብቻ ነው፤ ስለዚህ ይህ ጥያቄ በክፍት አውታረ መረብ ሚንቱ ላይ ደርሶ የIP አድራሻህን ከዚህ ecash ጋር ያገናኘዋል። በቅንብሮች ውስጥ {setting}ን አብራ፣ ወይም መጀመሪያ Tor ን አጥፋ። በሜሽ ላይ ecash መላክና መቀበል አሁንም ይሠራል።",
  "wallet.svc.internet_off": "ኢንተርኔት ጠፍቷል፣ ስለዚህ ሚንቱን መድረስ አይቻልም።",
  "wallet.svc.internet_off_body":
    "በቅንብሮች ውስጥ {setting}ን አብራ። በአቅራቢያ ecash መላክና መቀበል አሁንም ይሰራል።",
  "wallet.svc.keys_uncached": "የዚህ ሚንት ቁልፎች በዚህ መሣሪያ ላይ አልተከማቹም።",
  "wallet.svc.keys_uncached_body": "እነሱን ለማምጣት በመስመር ላይ ሆነህ ቦርሳውን አንድ ጊዜ ክፈት።",
  "wallet.svc.phrase_invalid": "ያ የማገገሚያ ሐረግ ልክ አይደለም።",
  "wallet.svc.phrase_invalid_body":
    "በስህተት የተጻፈ ወይም የጎደለ ቃል ፈልግ። ሐረጉ አብሮ የተሠራ የማረጋገጫ ስሌት አለው፤ ስለዚህ አንድ የተሳሳተ ቃል ሁሉንም ልክ ያልሆነ ያደርገዋል።",
  "wallet.svc.phrase_unreadable": "የማገገሚያ ሐረግህ በዚህ ስልክ ላይ ሊነበብ አልቻለም።",
  "wallet.svc.phrase_unreadable_body":
    "ምንም አልተለወጠም፤ አዲስ ሐረግም አልተፈጠረም። ስልኩ ሲከፈት እንደገና ሞክር። እስከዚያው ያንተ ecash መስራቱን ይቀጥላል።",
  "wallet.svc.need_mint": "መጀመሪያ ቢያንስ አንድ ሚንት ጨምር።",
  "wallet.svc.need_mint_body":
    "ማገገሚያው የሚሠራው አንድን ሚንት ለአንተ የትኞቹን ሳንቲሞች እንደፈረመ በመጠየቅ ነው፤ ስለዚህ የትኛውን መጠየቅ እንዳለበት ማወቅ አለበት።",
  "wallet.svc.restored": "ከማገገሚያ ሐረግ ተመልሷል",
  "wallet.svc.storage_locked": "የቦርሳው ማከማቻ ተቆልፏል።",
  "wallet.svc.storage_locked_body":
    "Airhop ecash ህን ቁልፉ በመሣሪያው ቁልፍ ማከማቻ ውስጥ ባለ የተመሰጠረ ፋይል ውስጥ ያስቀምጣል። መሣሪያውን ክፈትና መተግበሪያውን እንደገና ክፈት።",
  "wallet.svc.bad_url": "ያ ልክ የሆነ አድራሻ አይደለም።",
  "wallet.svc.needs_https": "የሚንት አድራሻ በhttps:// መጀመር አለበት።",
  "wallet.svc.refuse_http": "ሚንትን በተራ http መጠቀም አይፈቀድም።",
  "wallet.svc.refuse_http_body":
    "በአውታረ መረቡ መንገድ ላይ ያለ ማንኛውም ሰው ecash ህን ሊያነብ ወይም ሊቀይር ይችላል። የhttps:// ሚንት ተጠቀም።",
  "wallet.svc.mint_not_saved": "ሚንቱ ሊቀመጥ አልቻለም።",
  "wallet.svc.unreadable_token": "ያ ሊነበብ የሚችል የCashu ቶከን አይደለም።",
  "wallet.svc.unreadable_token_body":
    "ቶከኖች በcashuA ወይም በcashuB ይጀምራሉ። ሲቀዳ ምንም አለመቆረጡን አረጋግጥ።",
  "wallet.svc.keyset_unknown": "ይህ ቶከን ከሚንቱ አዳዲስ ቁልፎችን ይጠቀማል።",
  "wallet.svc.keyset_unknown_body":
    "እነሱን ለማምጣት ሚንቱ አሁን ሊደረስበት አይችልም። ምንም አልጠፋም፤ መስመር ላይ ሲሆኑ እንደገና ይቀበሉት።",
  "wallet.svc.keyset_rotated": "ሚንቱ አሁን ቁልፎቹን ቀይሯል።",
  "wallet.svc.keyset_rotated_body":
    "ምንም ነገር ከመንቀሳቀሱ በፊት ጥያቄውን ውድቅ አድርጓል፤ ስለዚህ ቀሪ ሂሳብህ አልተቀየረም። ከአንድ ደቂቃ በኋላ እንደገና ሞክር።",
  "wallet.svc.wrong_mint": "ይህ ቶከን በጠቀሰው ሚንት አልተፈረመም።",
  "wallet.svc.wrong_mint_body":
    "ቢያንስ የአንድ ሳንቲም ፊርማ ከሚንቱ ቁልፎች ጋር አይዛመድም። ምንም አልተጨመረም።",
  "wallet.svc.unit_mismatch": "የዚህ ቶከን ሳንቲሞች በሚጠቅሰው የገንዘብ አይነት አይደሉም።",
  "wallet.svc.unit_mismatch_body":
    "{label} የሚል ስያሜ አለው፤ ግን ከሳንቲሞቹ አንዳንዶቹ የወጡት በ{actual} ነው። ላኪውን አዲስ ቶከን ጠይቅ። ምንም አልተጨመረም።",
  "wallet.svc.locked_other": "እነዚህ ሳንቲሞች ለሌላ ሰው ቦርሳ ተቆልፈዋል።",
  "wallet.svc.locked_other_body": "ሊወስዳቸው የሚችለው የተቆለፉለት ሰው ብቻ ነው። ምንም አልተጨመረም።",
  "wallet.svc.coins_refused":
    "ሚንቱ እነዚህን ሳንቲሞች ውድቅ አድርጓል፤ ስለዚህ ከእንግዲህ አይቆጠሩም። መልሰህ መላክ ከፈለግህ ቶከኑ እዚህ ተቀምጧል።",
  "wallet.svc.coins_unredeemable":
    "እነዚህ ሳንቲሞች በዚህ ሚንት ሊመነዘሩ አይችሉም፤ ስለዚህ ከእንግዲህ አይቆጠሩም። መልሰህ መላክ ከፈለግህ ቶከኑ እዚህ ተቀምጧል።",
  "wallet.svc.reclaim_refused":
    "ሚንቱ ከዚህ መላክ የተገኙትን ሳንቲሞች መልሶ ለመውሰድ ፈቃደኛ አልሆነም፤ ስለዚህ ከእንግዲህ አይቆጠሩም። ቶከናቸው እንድትቀዳው እዚህ ተቀምጧል።",
  "wallet.svc.locked_ours_offline": "ይህ ክፍያ ለቦርሳህ ተቆልፏል።",
  "wallet.svc.locked_ours_offline_body":
    "በመስመር ላይ ስትሆን ውሰደው። እስከዚያው ሌላ ማንም ሊወስደው አይችልም።",
  "wallet.svc.offline_cap":
    "ከመስመር ውጭ፣ ያልተረጋገጠ ecash በአንድ ሚንት እስከ {limit} ብቻ ነው።",
  "wallet.svc.offline_unchecked": "ይህ ecash ከመስመር ውጭ ሊረጋገጥ አይችልም።",
  "wallet.svc.claim_online_body": "በመስመር ላይ ስትሆን፣ ሚንቱ ሊያረጋግጠው ሲችል ይህንን ውሰደው።",
  "wallet.svc.already_spent": "ይህ ecash አስቀድሞ ወጪ ሆኗል።",
  "wallet.svc.already_spent_body":
    "ይህን ቶከን የላከው ሰው መጀመሪያ መንዝሮታል፣ ወይም ተመሳሳዩን ቶከን ለሌላ ሰው ልኮታል።",
  "wallet.svc.amount_positive": "ከዜሮ የሚበልጥ መጠን አስገባ።",
  "wallet.svc.coins_raced": "እነዚያ ሳንቲሞች አሁን በሌላ ክፍያ ተጠቅመዋል።",
  "wallet.svc.coins_raced_body":
    "ምንም አልተቀነሰም። እንደገና ሞክር፤ ቦርሳው የተለየ ስብስብ ይመርጣል።",
  "wallet.svc.no_ecash": "ገና ecash የለም።",
  "wallet.svc.no_ecash_body": "ሚንት ጨምርና በLightning ሙላ፣ ወይም ከአንድ ሰው ቶከን ተቀበል።",
  "wallet.svc.split_across_mints": "ቀሪ ሂሳብህ በበርካታ ሚንቶች ተከፋፍሏል።",
  "wallet.svc.mint_says_spent": "ሚንቱ ይህ ecash አስቀድሞ ወጪ እንደሆነ ሪፖርት አድርጓል።",
  "wallet.svc.issue_against_invoice": "በLightning ደረሰኝ ላይ ተመስርቶ ecash ማውጣት",
  "wallet.svc.pay_invoice": "የLightning ደረሰኝ መክፈል",
  "wallet.svc.unknown_deposit": "ያልታወቀ መሙላት።",
  "wallet.svc.invoice_expired_before": "ደረሰኙ ከመከፈሉ በፊት ጊዜው አልፎበታል።",
  "wallet.svc.invoice_expired": "የዚያ ደረሰኝ ጊዜ አልፎበታል።",
  "wallet.svc.invoice_unpaid": "ደረሰኙ ገና አልተከፈለም።",
  "wallet.svc.payment_unknown_after":
    "{reason} የክፍያው ሁኔታ አይታወቅም፤ በሚቀጥለው ማደስ ጊዜ እንደገና ይመረመራል።",
  "wallet.svc.melt_change_pending": "ደረሰኝህ ተከፍሏል።",
  "wallet.svc.melt_change_pending_body":
    "ሚንቱ ያልተጠቀመበትን የመተላለፊያ ክፍያ ገና አልመለሰም። በሚቀጥለው ማደስ ጊዜ በራስ-ሰር ይጠየቃል፤ በዚህ መካከልም ምንም አይጠፋም።",
  "wallet.svc.mint_did_not_pay": "ሚንቱ ይህን ደረሰኝ አልከፈለም። ቀሪ ሂሳብህ አልተቀየረም።",
  "wallet.svc.not_an_invoice": "ያ የLightning ደረሰኝ አይደለም።",
  "wallet.svc.not_an_invoice_body": "በlnbc የሚጀምር የbolt11 ደረሰኝ ለጥፍ።",
  "wallet.svc.insufficient_for_invoice": "ለዚህ ደረሰኝ በቂ ቀሪ ሂሳብ የለም።",
  "wallet.svc.coins_raced_invoice_body":
    "ምንም አልተቀነሰም፤ ደረሰኙም አልተከፈለም። እንደገና ሞክር።",
  "wallet.svc.same_mint": "የተለየ መድረሻ ሚንት ምረጥ።",
  "wallet.svc.same_mint_body": "ምንጩና መድረሻው አንድ ሚንት ናቸው፤ ስለዚህ የሚዛወር ነገር የለም።",
  "wallet.svc.quote_failed_retried": "ግምቱ አልተሳካም፤ ማጠናከሩ እንደገና ተሞክሯል",
  "wallet.svc.amount_unfit_retried": "መጠኑ አልተስማማም፤ ማጠናከሩ እንደገና ተሞክሯል",
  "wallet.svc.cannot_size": "የዚህ ዝውውር መጠን ሊወሰን አልቻለም።",
  "wallet.svc.insufficient_at_mint": "በ{mint} ውስጥ በቂ ቀሪ ሂሳብ የለም።",
  "wallet.svc.inexact_title":
    "ሳንቲሞችህ ከመስመር ውጭ በትክክል {amount} {unit} ሊሠሩ አይችሉም።",
  "wallet.svc.inexact_detail":
    "ልትልከው የምትችለው ትንሹ ቶከን {spend} {unit} ነው። ከመስመር ውጭ መልስ ስለሌለ ተጨማሪው {extra} {unit} ወደ ተቀባዩ ይሄዳል።",
  "wallet.svc.spend_changed":
    "ይህ መላክ አሁን {spend} {unit} ይወስዳል፤ ይህም ከተስማማህበት በላይ ነው።",
  "wallet.svc.spend_changed_body":
    "እየወሰንክ ሳለ ሳንቲሞችህ ተለውጠዋል። ምንም አልተላከም። አዲሱን መጠን ለማየት እንደገና ሞክር።",
  "wallet.svc.no_single_mint":
    "{amount} {unit} የያዘ ነጠላ ሚንት የለም። ከተለያዩ ሚንቶች የመጣ ecash በአንድ ቶከን ውስጥ ሊጣመር አይችልም፦ መጀመሪያ በአንድ ሚንት ላይ አጠናክር፣ ወይም በተለያዩ መጠኖች ላክ።",
  "wallet.svc.have_tried_send": "{total} {unit} አለህ፤ {amount} ለመላክ ሞክረሃል።",
  "wallet.svc.invoice_needs":
    "ይህ ደረሰኝ የመተላለፊያ መጠባበቂያውን ጨምሮ {total} {unit} ይፈልጋል፤ አንተ ደግሞ {balance} አለህ።",
  "wallet.svc.nothing_to_move": "{mint} የሚዛወር {unit} የለውም።",
  "wallet.svc.consolidate_memo": "ከ{mint} ማጠናከር",
  "wallet.svc.cannot_size_detail":
    "የLightning መተላለፊያ ክፍያዎች ከተከፈሉ በኋላ {from} ወደ {to} ጠቃሚ መጠን ሊያዛውር አይችልም። በምትኩ የተወሰነ ትንሽ መጠን ለማዛወር ሞክር።",
  "wallet.svc.mint_cannot": "{mint} {action} አይችልም።",
  "wallet.svc.no_nut": "ሚንቱ NUT-{nut} ን እንደሚደግፍ አላስታወቀም።",
  "wallet.svc.unknown_mint": "ያ ክፍያ አንተ የማትጠቀምበትን ሚንት ይጠቅሳል።",
  "wallet.svc.unknown_mint_body":
    "የምታምነው ከሆነ መጀመሪያ ራስህ ጨምረው፤ ካልመረጥከው ሚንት ምንም አይመነዘርም።",
  "wallet.svc.locked_undelivered":
    "በቁልፋቸው ተቆልፏል ግን ገና አልደረሰም። ለማጠናቀቅ የዚህን ግብይት ቶከን አጋራ።",
  "wallet.svc.swap_lost":
    "ሚንቱ ይህን ልውውጥ ፈጽሞ አላጠናቀቀም፤ ስለዚህ በእሱ ላይ ተመስርቶ ምንም አልወጣም።",
  "wallet.svc.mint_lost":
    "ሚንቱ ለዚህ መሙላት ሳንቲሞችን አውጥቷል፣ ግን ሳንቲሞቹ ሊገነቡ አልቻሉም። ከማገገሚያ ሐረግህ መመለስ ያገኛቸዋል።",
  "wallet.svc.swap_unreadable": "ይህ ልውውጥ ይህ ስሪት እንደገና ሊያሄደው በማይችል መልክ ተቀምጧል።",
  "wallet.svc.lock_in_doubt": "ይህ ክፍያ ሄዶ ሊሆን ወይም ላይሆን ይችላል።",
  "wallet.svc.lock_in_doubt_body":
    "ሌላ ምንም አልተላከም። ሚንቱ ውጤቱን እስኪያረጋግጥ ድረስ ሳንቲሞቹ ተይዘዋል። ከሄደ፣ የተቆለፈው ቶከን እንድታስረክበው በእንቅስቃሴ ስር ይታያል። ካልሄደ ሳንቲሞቹ ይመለሳሉ።",
  "wallet.svc.send_spent_by_swap":
    "ይህ ቶከን ከመወሰዱ በፊት እነዚህ ሳንቲሞች ወደ ቦርሳህ ተመልሰው ተለውጠዋል፣ ስለዚህ ከአሁን በኋላ ሊወሰድ አይችልም። ዋጋው በቀሪ ሂሳብህ ውስጥ ነው።",
  "wallet.svc.payment_in_doubt_body":
    "ሚንቱ ውጤቱን እስኪያረጋግጥ ድረስ ሳንቲሞቹ ተይዘዋል፤ ይህም በሚቀጥለው ማደስ ጊዜ እንደገና ይረጋገጣል። እስከዚያ ድረስ ይህን ደረሰኝ እንደገና አትክፈል።",
  "wallet.svc.mint_removed":
    "ይህን ሚንት አስወግደኸዋል፤ ስለዚህ ይህ ከአሁን በኋላ ክትትል አይደረግበትም።",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "በQR ተረጋግጧል",
  "contacts.qr.keys_unverified": "ቁልፎች ደርሰዋል፣ አልተረጋገጡም",
  "contacts.qr.not_verified": "ገና አልተረጋገጠም",
  "contacts.qr.message": "መልእክት",
  "contacts.qr.add": "እውቂያ ጨምር",
  "contacts.qr.scan_title": "የQR ኮድ ቃኝ",
  "contacts.qr.aim": "ካሜራህን ወደ QR ኮዳቸው አነጣጥር",
  "contacts.qr.add_desc": "በሜሽ ላይ በአቅራቢያ የሌለን ሰው ድረስ።",
  "contacts.qr.peer_id_hint": "የአቻ መለያ 16 ቁምፊ ነው። የእውቂያ ኮድ በairhop: ይጀምራል።",
  "contacts.qr.or_scan": "ወይም QR ኮዳቸውን ቃኝ",
  "contacts.qr.trust_note":
    "ቁልፋቸውን የሚያረጋግጠው በካሜራህ የምትቃኘው QR ብቻ ነው። የተለጠፈ ኮድ ቁልፎቻቸውን ያመጣል እንጂ ከእነሱ መምጣቱን አያረጋግጥም።",
  "contacts.qr.peer_id": "የአቻ መለያ ወይም የእውቂያ ኮድ",
  "contacts.qr.peer_id_placeholder": "መለያ ወይም የእውቂያ ኮድ ለጥፍ",
  "contacts.qr.scan_camera_a11y": "የQR ኮድን በካሜራ ቃኝ",
  "contacts.qr.scan_camera_desc": "ካሜራህን ተጠቀም",
  "contacts.qr.upload_a11y": "የQR ምስልን ከማዕከለ-ስዕላት ጫን",
  "contacts.qr.upload": "ከማዕከለ-ስዕላት ጫን",
  "contacts.qr.upload_desc": "የተቀመጠ የQR ምስል ምረጥ",
  "contacts.qr.scan_a11y": "የQR ኮድ በመቃኘት እውቂያ ጨምር",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "የ16 ቁምፊ የአቻ መለያ፣ የairhop://peer/… አገናኝ፣ ወይም የእውቂያ ኮድ ለጥፍ።",
  "contacts.scan.camera_label": "የካሜራ መዳረሻ",
  "contacts.scan.camera_purpose": "የእውቂያ QR ኮድ ለመቃኘት",
  "contacts.scan.camera_needed":
    "ለመቃኘት የካሜራ መዳረሻ ያስፈልጋል። አሁንም በአቻ መለያ መጨመር ትችላለህ።",
  "contacts.scan.camera_failed":
    "ካሜራው ሊጀመር አልቻለም። ሌሎች የካሜራ መተግበሪያዎችን ዝጋና እንደገና ሞክር።",
  "contacts.scan.photo_label": "የፎቶ መዳረሻ",
  "contacts.scan.photo_purpose": "ያስቀመጥከውን QR ኮድ ለመቃኘት",
  "contacts.scan.photo_needed":
    "ምስል ለመምረጥ የፎቶ መዳረሻ ያስፈልጋል። አሁንም በአቻ መለያ መጨመር ትችላለህ።",
  "contacts.scan.no_qr": "በዚያ ምስል ውስጥ የAirhop QR ኮድ አልተገኘም።",
  "contacts.scan.unreadable": "ከዚያ ምስል የQR ኮድ ሊነበብ አልቻለም።",
  "contacts.scan.bitchat_expired":
    "ያ የbitchat ኮድ ጊዜው አልፎበታል። QR ኮዳቸውን እንደገና እንዲከፍቱ ጠይቃቸው።",
  "contacts.scan.tampered":
    "ይህ QR ኮድ ልክ አይደለም፦ ቁልፎቹ ማረጋገጫን አያልፉም። ተበርዞ ሊሆን ይችላል።",
  "contacts.scan.key_conflict":
    "ለእነሱ የተለየ ቁልፍ አስቀድመህ ይዘሃል፤ ስለዚህ ምንም አልተለወጠም። ለመተካት ኮዳቸውን በአካል ተገናኝተህ ቃኝ።",
  "contacts.scan.already_added": "አስቀድሞ በእውቂያዎችህ ውስጥ ነው",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "የካሜራ መዳረሻ እየተጠበቀ ነው…",
  "contacts.verify.camera_off": "ካሜራው ጠፍቷል",
  "contacts.verify.open_settings": "ቅንብሮችን ክፈት",
  "contacts.verify.verified": "ተረጋግጧል",
  "contacts.verify.different": "የተለየ እውቂያ",
  "contacts.verify.scan_again": "እንደገና ቃኝ",
  "contacts.verify.failed": "ማረጋገጥ አልተቻለም",
  "contacts.verify.done": "ተጠናቋል",
  "contacts.verify.title": "{name} ን አረጋግጥ",
  "contacts.verify.aim": "ካሜራህን ወደ QR ኮዳቸው አነጣጥር",
  "contacts.verify.camera_off_body": "በQR ለማረጋገጥ በቅንብሮች ውስጥ የካሜራ መዳረሻን አብራ።",
  "contacts.verify.match_body": "የ{name} ቁልፍ ይዛመዳል። በዚህ እውቂያ መተማመን ትችላለህ።",
  "contacts.verify.different_body":
    "ይህ QR የሌላ ሰው ነው። {name} የራሱን ኮድ እንዲያሳይህ ጠይቀው።",
  "contacts.verify.tampered_body": "ይህ QR የተበረዘ ይመስላል፦ ቁልፎቹ ማረጋገጫን አያልፉም።",
  "contacts.verify.choose_title": "እንዴት ማረጋገጥ ትፈልጋለህ?",
  "contacts.verify.choose_body":
    "ሁለቱም በዚህ ስልክ ላይ ያሉት ቁልፎች በእውነት የ{name} መሆናቸውን ያረጋግጣሉ።",
  "contacts.verify.method_scan": "ኮዳቸውን ቃኝ",
  "contacts.verify.method_scan_sub": "አብረውህ እዚሁ ናቸው",
  "contacts.verify.method_compare": "ኮድ አወዳድር",
  "contacts.verify.method_compare_sub": "በስልክ ጥሪ ላይ ለየራሳችሁ አንብቡት",
  "contacts.verify.no_keys":
    "ለዚህ እውቂያ ገና ቁልፎች የሉም። መልእክት ላክላቸው፣ ወይም ስትገናኙ ኮዳቸውን ቃኝ።",
  "contacts.verify.compare_title": "እነዚህን ለየራሳችሁ አንብቡ",
  "contacts.verify.compare_body":
    "ኮድህን ለ{name} አንብብ፤ እነሱ በስልካቸው ያረጋግጡታል። ከዚያ ያነበቡትን ኮድ እዚህ ካለው የእነሱ ኮድ ጋር አወዳድር። እያንዳንዳችሁ ሌላውን በራሳችሁ ስልክ ላይ እንደተረጋገጠ ምልክት ታደርጋላችሁ። bitchat እንደዚህ ያሉ ቃላት አያሳይም፤ ስለዚህ በምትኩ ኮዳቸውን ቃኝ።",
  "contacts.verify.your_code": "የአንተ ኮድ",
  "contacts.verify.their_code": "የእነሱ ኮድ",
  "contacts.verify.codes_match": "የእነሱ ኮድ ይዛመዳል",
  "contacts.verify.codes_differ": "የእነሱ ኮድ አይዛመድም",
  "contacts.verify.codes_differ_body":
    "በዚህ ስልክ ያሉት ቁልፎች የ{name} ላይሆኑ ይችላሉ። ይህን ውይይት ከማመንህ በፊት ኮዳቸውን በአካል ቃኝ።",
  "contacts.verify.compared_body":
    "{name} ያነበቡት ኮድ ይዛመዳል፤ ስለዚህ በዚህ ስልክ ላይ ተረጋግጠዋል። እነሱ ደግሞ አንተን በስልካቸው ላይ ያረጋግጣሉ።",

  // ---- Settings: shared chrome ----
  "settings.back": "ተመለስ",
  "settings.opens_externally": "{label}፣ ከመተግበሪያው ውጭ ይከፈታል",
  "settings.share_peer_id": "የአቻ መለያህን አጋራ",
  "settings.share_id_short": "መለያ አጋራ",
  "settings.share_app": "የAirhop መተግበሪያውን አጋራ",
  "settings.share_app_short": "መተግበሪያ አጋራ",
  "settings.share_app_dialog": "Airhop አግኝ",
  "settings.share_app_unsupported": "ይህን ጭነት ማጋራት አይቻልም",
  "settings.share_app_unsupported_body":
    "ይህ የAirhop ቅጂ በበርካታ ክፍሎች ተጭኗል፤ እንደ አንድ ፋይል ሊጋራ አይችልም። በምትኩ ከGitHub Releases የነጠላ ፋይል ስሪቱን አውርድ።",
  "settings.peer_id_sheet.title": "የአንተ የአቻ መለያ",
  "settings.peer_id_sheet.copy": "የአቻ መለያን ቅዳ",
  "settings.peer_id_sheet.note":
    "ይህ የሚሠራው ሁለታችሁም በብሉቱዝ ክልል ውስጥ ስትሆኑ ብቻ ነው። አንድ ሰው ከየትም ሆኖ መልእክት እንዲልክልህ ከፈለግህ በምትኩ QR ኮድህን አጋራ።",

  // ---- Settings: search ----
  "settings.search.placeholder": "ቅንብሮችን ፈልግ…",
  "settings.search.a11y": "ቅንብሮችን ፈልግ",
  "settings.search.close": "ፍለጋን ዝጋ",
  "settings.search.clear": "ፍለጋን አጽዳ",
  "settings.search.hint": "ማንኛውንም ቅንብር በስሙ ፈልግ።",
  "settings.search.no_results": "ለ«{query}» ምንም ቅንብር የለም",

  // ---- Settings: hub rows ----
  "settings.section.general": "አጠቃላይ",
  "settings.section.general_desc": "አማራጭ ባህሪያት፣ መላክን መመለስ፣ ሚዲያ፣ ዳግም ማስጀመር",
  "settings.section.privacy": "ግላዊነትና ደህንነት",
  "settings.section.privacy_desc": "የAirhop ቁልፍ፣ ማሳወቂያዎች፣ የታገዱ አቻዎች",
  "settings.section.network": "አውታረ መረብና አስተላላፊዎች",
  "settings.section.network_desc":
    "የኢንተርኔት አማራጭ፣ የNostr አስተላላፊዎች፣ ከbitchat ጋር ተኳሃኝነት",
  "settings.section.storage": "ማከማቻና መረጃ",
  "settings.section.storage_desc": "አጠቃቀምና ጊዜያዊ ማከማቻ",
  "settings.section.permissions": "ፈቃዶች",
  "settings.section.permissions_desc": "ብሉቱዝ፣ አካባቢ፣ ማሳወቂያዎች፣ ካሜራ፣ ማይክ",
  "settings.section.diagnostics": "ምርመራ",
  "settings.section.diagnostics_desc": "የግንኙነት ሁኔታና በአቅራቢያ ያሉ መሣሪያዎች",
  "settings.section.appearance": "መልክ",
  "settings.section.appearance_desc": "ገጽታ፣ ቅርጸ ቁምፊና ቋንቋ",
  "settings.section.help": "እገዛና አስተያየት",
  "settings.section.help_desc": "አግኙን፣ ችግር ሪፖርት አድርግ፣ ወይም ተደጋጋሚ ጥያቄዎችን አንብብ",
  "settings.section.support": "ድጋፍ",
  "settings.section.support_desc": "ልማቱ እንዲቀጥል እርዳ",
  "settings.section.about": "ስለ",
  "settings.section.about_desc": "ስሪት፣ የለውጥ መዝገብና ምንጭ",

  // ---- Settings: group headings ----
  "settings.group.messages": "መልእክቶች",
  "settings.group.media": "ሚዲያ",
  "settings.group.reset": "ዳግም ማስጀመር",
  "settings.group.always_on": "ሁልጊዜ በርቷል",
  "settings.group.lock": "የመተግበሪያ መቆለፊያ",
  "settings.group.notifications": "ማሳወቂያዎች",
  "settings.group.blocked": "የታገዱ",
  "settings.group.internet": "ኢንተርኔት",
  "settings.group.local": "አካባቢያዊ",
  "settings.group.transports": "የመተላለፊያ መንገዶች",
  "settings.group.nearby": "በአቅራቢያ",
  "settings.group.sync": "ማመሳሰል",
  "settings.group.theme": "ገጽታ",
  "settings.group.font": "ቅርጸ ቁምፊ",
  "settings.group.language": "ቋንቋ",

  // ---- Settings: general ----
  "settings.general.undo": "መላክን መመለስ",
  "settings.general.undo_a11y": "መላክን መመለስ፦ {value}",
  "settings.general.quality_a11y": "የመጫኛ ጥራትን ወደ {value} አዘጋጅ",
  "settings.general.undo_desc":
    "የተላከን መልእክት ለአጭር ጊዜ ይይዘዋል፤ ከመውጣቱ በፊት መመለስ እንድትችል",
  "settings.general.undo_off_desc": "ወዲያውኑ ላክ፤ መመለሻ የለም",
  "settings.general.undo_2": "2 ሰከንድ",
  "settings.general.undo_2_desc": "ለመመለስ ፈጣን ዕድል",
  "settings.general.undo_10": "10 ሰከንድ",
  "settings.general.undo_10_desc": "ረጅሙ ጊዜ",
  "settings.general.quality": "የመጫኛ ጥራት",
  "settings.general.quality_desc":
    "ከካሜራህ ወይም ከቤተ-መጻሕፍትህ በሚላኩ ፎቶዎች ላይ ይሠራል። በሁለቱም መንገድ እያንዳንዱ ፎቶ ለሜሹ እንዲመጥን ይስተካከላል።",
  "settings.general.quality_low": "ዝቅተኛ",
  "settings.general.quality_low_desc": "ትንንሽ ፎቶዎች፣ በፍጥነት የሚላኩ",
  "settings.general.quality_medium": "መካከለኛ",
  "settings.general.quality_medium_desc": "በዝርዝርና በፍጥነት መካከል ሚዛን",
  "settings.general.quality_high": "ከፍተኛ",
  "settings.general.quality_high_desc": "በጣም ብዙ ዝርዝር ይይዛል",
  "settings.general.show_media": "ሚዲያን በራስ-ሰር አሳይ",
  "settings.general.show_media_desc":
    "ፎቶዎችና ቪዲዮዎች በውይይቱ ውስጥ ይታያሉ፣ ወይም ከአንድ ንክኪ በኋላ ይቀራሉ",
  "settings.general.spam_filter": "የአይፈለጌ ማጣሪያ",
  "settings.general.spam_filter_desc":
    "በጣም በፍጥነት የሚለጥፉ፣ ራሳቸውን የሚደግሙ ወይም አገናኞችን የሚያጎርፉ ሰዎችን ይፋዊ መልእክቶች ይደብቃል። የግል መልእክቶች በፍጹም አይጣሩም።",
  "settings.general.reset": "ቅንብሮችን ዳግም አስጀምር",
  "settings.general.media_retention": "ሚዲያን ለዚህን ያህል ጊዜ ያዝ",
  "settings.general.media_retention_desc":
    "ፎቶዎች፣ ቪዲዮዎች፣ የድምፅ መልእክቶችና ፋይሎች ከተመረጠው ጊዜ በኋላ ይሰረዛሉ",
  "settings.general.media_retention_sheet":
    "ሚዲያ በዚህ መሣሪያ ላይ ለምን ያህል ጊዜ እንደሚቆይ ምረጥ። የተሰረዘ ሚዲያ ሊመለስ አይችልም።",
  "settings.general.retention_7_desc":
    "በጣም ትንሽ ዱካ ይተዋል። አደጋው ስልኩ ራሱ ከሆነ የተሻለው ነው።",
  "settings.general.retention_14_desc":
    "ከምልክት ርቀህ ለአንድ ወይም ለሁለት ሳምንት ስትቆይ መካከለኛ አማራጭ።",
  "settings.general.retention_30_desc":
    "ውይይቶችን ረዥሙን ጊዜ ሊነበቡ የሚችሉ ያደርጋቸዋል፤ በዲስክ ላይም በጣም ብዙ ይይዛል።",
  "settings.general.message_retention": "የሚጠፉ መልእክቶች",
  "settings.general.message_retention_default": "ለአዲስ ውይይቶች ነባሪ ሰዓት ቆጣሪ",
  "settings.general.message_retention_default_desc":
    "ለአዲስ ቀጥተኛ መልእክቶች፣ እና በዚህ ስልክ ላይ ላሉ ክፍሎች፣ ቻናሎችና ቡድኖች",
  "settings.general.message_retention_default_sheet":
    "አዲስ ቀጥተኛ መልእክቶች በዚህ ሰዓት ቆጣሪ ይጀምራሉ፣ እና ማንኛውም ሰው በውይይቱ ውስጥ ሊቀይረው ይችላል። ክፍሎች፣ ቻናሎች እና ቡድኖች በዚህ ስልክ ላይ ብቻ ይከተሉታል፣ እያንዳንዱ መልእክት ከደረሰበት ጊዜ ጀምሮ ይቆጠራል። ቅጽበታዊ ገጽ እይታዎችን መከላከል አይቻልም፣ እና በቀጥተኛ መልእክት የተላኩልዎ ክፍያዎች እስኪቀበሏቸው ድረስ ይቆያሉ።",
  "settings.general.message_retention_off_desc":
    "ውይይቱን እስክታጸዳ ወይም እስክትወጣ ድረስ መልእክቶች ይቆያሉ",
  "settings.general.message_retention_1_desc": "ስልኩ ራሱ አደጋ ከሆነ በጣም ጥቂት ይተዋል",
  "settings.general.message_retention_7_desc": "ለመከታተል አንድ ሳምንት፣ ከዚያ ይጠፋሉ",
  "settings.general.message_retention_30_desc":
    "ውይይቶችን ረጅሙን ጊዜ ሊነበቡ የሚችሉ ያደርጋል",
  "settings.general.message_retention_confirm_title": "የቆዩ መልእክቶች ይሰረዙ?",
  "settings.general.message_retention_confirm_1":
    "ከ1 ቀን በላይ የቆዩ የክፍሎች፣ የቻናሎች፣ የቡድኖች እና ከአካባቢ ሰርጥ የተጀመሩ ውይይቶች መልእክቶች ከሚዲያቸው ጋር አሁን ከዚህ ስልክ ይሰረዛሉ። ሌሎች ቀጥተኛ መልእክቶች የራሳቸውን ሰዓት ቆጣሪ ይጠብቃሉ። ይህ ሊቀለበስ አይችልም።",
  "settings.general.message_retention_confirm_7":
    "ከ7 ቀን በላይ የቆዩ የክፍሎች፣ የቻናሎች፣ የቡድኖች እና ከአካባቢ ሰርጥ የተጀመሩ ውይይቶች መልእክቶች ከሚዲያቸው ጋር አሁን ከዚህ ስልክ ይሰረዛሉ። ሌሎች ቀጥተኛ መልእክቶች የራሳቸውን ሰዓት ቆጣሪ ይጠብቃሉ። ይህ ሊቀለበስ አይችልም።",
  "settings.general.message_retention_confirm_30":
    "ከ30 ቀን በላይ የቆዩ የክፍሎች፣ የቻናሎች፣ የቡድኖች እና ከአካባቢ ሰርጥ የተጀመሩ ውይይቶች መልእክቶች ከሚዲያቸው ጋር አሁን ከዚህ ስልክ ይሰረዛሉ። ሌሎች ቀጥተኛ መልእክቶች የራሳቸውን ሰዓት ቆጣሪ ይጠብቃሉ። ይህ ሊቀለበስ አይችልም።",
  "settings.general.reset_desc":
    "ማንነትህን፣ መልእክቶችህን፣ እውቂያዎችህንና ቦርሳህን ሳይነካ ምርጫዎችን ወደ ነባሪያቸው ይመልሳል",
  "settings.general.reset_title": "ቅንብሮች ዳግም ይጀመሩ?",
  "settings.general.reset_body":
    "መልክን፣ ቋንቋን፣ ማሳወቂያዎችን፣ መላክን መመለስን፣ እና ግንኙነትን (መተላለፊያ፣ የሜሽ ድልድይ፣ አስተላላፊዎች) ጨምሮ ምርጫዎች ወደ ነባሪያቸው ይመለሳሉ። የAirhop ቁልፍ፣ መልእክቶችና ሚዲያ የሚቆዩበት ጊዜ፣ የኢንተርኔት ማብሪያ ማጥፊያ፣ Tor እና ድልድዮቹ፣ እንዲሁም ሁኔታህ እንዳስቀመጥካቸው ይቆያሉ። ማንነትህ፣ መልእክቶችህ፣ እውቂያዎችህና ቦርሳህ አይነኩም።",
  "settings.general.reset_confirm": "ዳግም አስጀምር",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ወደፊት ሚስጥራዊነት",
  "settings.security.forward_secrecy_desc":
    "ለቀጥተኛ መልእክቶች Double Ratchet ሁልጊዜ በርቷል",
  "settings.security.signed_packets": "የተፈረሙ ጥቅሎች",
  "settings.security.signed_packets_desc": "እያንዳንዱ ጥቅል በEd25519 ይፈረማል",
  "settings.security.hide_previews": "የማሳወቂያ ቅድመ-እይታዎችን ደብቅ",
  "settings.security.hide_previews_desc":
    "የመቆለፊያ ማያህ ሳይከፈት ስለሚያሳያቸው ላኪውንና መልእክቱን ከዚያ ያርቃል",
  "settings.security.ring_alerts": "የደወል ማንቂያዎች",
  "settings.security.ring_alerts_desc":
    "ለደወል ዋና መቀየሪያ። ማጥፋት ለእያንዳንዱ እውቂያ የፈቀድከውን ሳይለይ ሁሉንም ጥሪ በአንድ ጊዜ ውድቅ ያደርጋል።",
  "settings.security.background_notice": "የጀርባ ማሳወቂያ",
  "settings.security.background_notice_desc":
    "ጸጥ አድርግ ወይም ደብቅ። የመልእክት ማንቂያዎች እንደበሩ ይቆያሉ።",
  "settings.security.no_blocked": "የታገደ አቻ የለም",
  "settings.security.no_blocked_desc":
    "የታገዱ አቻዎች መልእክት ሊልኩልህ አይችሉም፤ በሜሽ ትር ላይም አይታዩም",
  "settings.security.unblock_title": "የዚህን አቻ እገዳ አንሳ",
  "settings.security.unblock": "እገዳ አንሳ",
  "settings.security.unblock_peer": "የ{name} እገዳ አንሳ",
  "settings.security.unblock_body":
    "{name} እንደገና መልእክት ሊልክልህ ይችላል፤ በአቅራቢያ ሲሆንም በሜሽ ትር ላይ እንደገና ይታያል።",
  "settings.security.app_lock": "Airhopን ቆልፍ",
  "settings.security.app_lock_desc":
    "Airhopን ለመክፈት የስልክህን የማያ ገጽ መቆለፊያ (Face ID፣ የጣት አሻራ ወይም የይለፍ ኮድ) ጠይቅ። የማያ ገጽ መቆለፊያው ከተወገደ፣ አንተን ከመቆለፍ ይልቅ ራሱን ያጠፋል።",
  "settings.security.app_lock_auth_prompt":
    "የመተግበሪያ መቆለፊያን ለማብራት አንተ መሆንህን አረጋግጥ",
  "settings.security.app_lock_after": "በራስ-ሰር ቆልፍ",
  "settings.security.app_lock_after_desc":
    "Airhop እንደገና ከመጠየቁ በፊት ከበስተጀርባ ምን ያህል ጊዜ መቆየት እንደሚችል።",
  "settings.security.lock_immediately": "ወዲያውኑ",
  "settings.security.lock_after_1m": "ከ1 ደቂቃ በኋላ",
  "settings.security.lock_after_5m": "ከ5 ደቂቃ በኋላ",
  "settings.security.lock_after_30m": "ከ30 ደቂቃ በኋላ",
  "settings.security.app_lock_no_screen_lock": "መጀመሪያ የማያ ገጽ መቆለፊያ አዘጋጅ",
  "settings.security.app_lock_no_screen_lock_body":
    "የመተግበሪያ መቆለፊያ Airhopን በስልክህ የራሱ የማያ ገጽ መቆለፊያ ይከፍታል፤ ይህ ስልክ ግን የለውም። በስልኩ ቅንብሮች ውስጥ የይለፍ ኮድ፣ ፒን ወይም ስርዓተ-ጥለት ጨምር፣ ከዚያ ይህን አብራ።",

  // ---- Settings: network and relays ----
  "settings.network.internet": "የኢንተርኔት አማራጭ",
  "settings.network.internet_desc":
    "የሜሽ አቻዎች ከክልል ውጭ ሲሆኑ በNostr አስተላላፊዎች በኩል ቀጥል",
  "settings.network.internet_off_title": "ኢንተርኔት ይጥፋ?",
  "settings.network.internet_off_body":
    "Airhop በብሉቱዝ ብቻ ይሠራል። ማንኛውንም የNostr አስተላላፊ ማግኘት ያቆማል፤ Tor፣ የኢንተርኔት መተላለፊያና የሜሽ ድልድይ ኢንተርኔት እስኪመለስ ድረስ ይቆማሉ። በአቅራቢያ ያለው የብሉቱዝ ውይይት መሥራቱን ይቀጥላል።",
  "settings.network.turn_off": "አጥፋ",
  "settings.network.discovery": "የጂኦ አስተላላፊ ፍለጋ",
  "settings.network.discovery_desc":
    "ከ300 በላይ ከተበተኑ አስተላላፊዎች ውስጥ ለአንድ የአካባቢ ሕዋስ በጣም ቅርብ የሆኑትን በራስ-ሰር ምረጥ",
  "settings.network.discovery_needs_relay": "መጀመሪያ የራስህን አስተላላፊ ጨምር",
  "settings.network.discovery_needs_relay_body":
    "Airhop ን ወደ ቅርብ አስተላላፊዎች የሚመራው ራስ-ሰር ፍለጋው ነው። ማጥፋቱ ትርጉም የሚኖረው ከታች የራስህን አስተላላፊዎች ካስቀመጥህ በኋላ ብቻ ነው፤ ስለዚህ መጀመሪያ ቢያንስ አንድ ጨምር።",
  "settings.network.custom_only_title": "የራስህን አስተላላፊዎች ብቻ ትጠቀማለህ?",
  "settings.network.custom_only_body":
    "የአካባቢ ሰርጦችና የሜሽ ድልድዩ ቅርብ አስተላላፊዎችን በራስ-ሰር መምረጥ ያቆማሉ፤ አንተ የጨመርካቸውን ብቻ ይጠቀማሉ። ይህ ተደራሽነትን ሊቀንስ ይችላል፤ ወደ ቅርብ አስተላላፊዎች የሚሰበሰቡትን የbitchat ተጠቃሚዎችም ላታገኛቸው ትችላለህ።",
  "settings.network.custom": "የራስ አስተላላፊዎች",
  "settings.network.custom_desc": "ለአካባቢ ሰርጦችና ለሜሽ ድልድይ የራስህን አስተላላፊዎች ጨምር",
  "settings.network.dm_relays": "የመልእክት አስተላላፊዎች",
  "settings.network.dm_relays_desc":
    "ቀጥተኛ መልእክቶችና የግል ሰርጦች ሁልጊዜ እነዚህን ይጠቀማሉ። የራስ አስተላላፊዎች እነዚህን አይቀይሩም።",
  "settings.network.discovery_back_on": "የጂኦ አስተላላፊ ፍለጋ እንደገና በርቷል",
  "settings.network.discovery_back_on_body":
    "ያ የመጨረሻው የራስህ አስተላላፊ ነበር። የአካባቢ ሰርጦች የሚያሳትሙበት ቦታ ስለሚያስፈልጋቸው Airhop እንደገና ቅርብ አስተላላፊዎችን በራስ-ሰር እየመረጠ ነው።",
  "settings.network.add_relay": "አስተላላፊ ጨምር",
  "settings.network.remove_relay": "{url} አስወግድ",
  "settings.network.add_short": "ጨምር",
  "settings.network.relay_duplicate": "ያ አስተላላፊ አስቀድሞ በዝርዝርህ ውስጥ ነው።",
  "settings.network.relay_invalid":
    "ትክክለኛ የአስተላላፊ አድራሻ አስገባ፤ ለምሳሌ relay.example.com። ወደብ የሚያስፈልገው አስተላላፊው ነባሪውን የማይጠቀም ከሆነ ብቻ ነው። የIP አድራሻዎችና የአካባቢ ስሞች አይፈቀዱም።",
  "settings.network.lan": "የአካባቢ አውታረ መረብ",
  "settings.network.lan_desc":
    "በተመሳሳይ Wi-Fi ላይ ያሉ ሰዎችን አግኝ፣ በiPhone እና Android መካከልም ጭምር። በአውታረ መረቡ ላይ ያሉ ሌሎች መሣሪያዎች Airhop እያሄድክ መሆንህን ማየት ይችላሉ።",
  "settings.network.lan_searching": "በዚህ አውታረ መረብ ላይ ምንም የAirhop መሣሪያ የለም",
  "settings.network.lan_active": "በዚህ አውታረ መረብ ላይ ተገናኝቷል",
  "settings.network.lan_unavailable": "በWi-Fi አውታረ መረብ ላይ አይደለህም",
  "settings.network.lan_permission": "የAirhop የአካባቢ አውታረ መረብ መዳረሻ ጠፍቷል",
  "settings.network.lan_unsupported": "በዚህ መሣሪያ ላይ አይገኝም",
  "settings.network.lan_foreground": "Airhop በጀርባ ሲሆን ይቆማል። ብሉቱዝ መስራቱን ይቀጥላል።",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "በአንድ መድረክ ላይ ባሉ ሁለት ስልኮች መካከል ፈጣን የፎቶና የፋይል ዝውውር። ብሉቱዝ በማንኛውም ሁኔታ ሁሉንም ያደርሳል።",
  "settings.network.wifi_unstable":
    "ቆሟል። በዚህ ስልክ ላይ Wi-Fiን ደጋግሞ አውኳል። እንደገና ለመሞከር አጥፍተህ አብራው።",
  "settings.network.wifi_pair": "ማጣመር",
  "settings.network.wifi_paired": "የተጣመሩ መሣሪያዎች",
  "settings.network.wifi_pair_find": "መሣሪያ ፈልግ",
  "settings.network.wifi_pair_find_desc":
    "ራሱን እያሳየ ያለ በአቅራቢያ ያለ iPhone ፈልግ። ሁለቱም ስልኮች iOS 26 ወይም ከዚያ በኋላ ያስፈልጋቸዋል።",
  "settings.network.wifi_pair_show": "ይህን iPhone አሳይ",
  "settings.network.wifi_pair_show_desc":
    "በአቅራቢያ ያለ iPhone ይህን እንዲያገኘው ፍቀድ። አንዳችሁ ትፈልጋላችሁ፣ ሌላችሁ ታሳያላችሁ፣ በተመሳሳይ ጊዜ።",
  "settings.network.wifi_pair_find_action": "በአቅራቢያ ያለ iPhone ምረጥ",
  "settings.network.wifi_pair_show_action": "ይህ iPhone እንዲገኝ አድርግ",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware አሁን አይገኝም",
  "settings.network.wifi_pair_forget": "በSettings መተግበሪያ ውስጥ ማጣመርን አስወግድ",
  "settings.network.bitchat": "ከbitchat ጋር ተኳሃኝነት",
  "settings.network.bitchat_desc":
    "ከbitchat ጋር አንድ አይነት የBLE ሜሽ፤ ሙሉ በሙሉ አብሮ የሚሠራ። ይህ ሁልጊዜ በርቷል፤ ሊጠፋም አይችልም።",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "በጀርባ አሂድ",
  "settings.conn.background_desc": "Airhop ሲዘጋም ሜሹ እንዲሠራ አድርግ",
  "settings.conn.background_on_title": "ሜሹ መሥራቱን ይቀጥል?",
  "settings.conn.background_on_body":
    "Airhop ተዘግቶም ማስተላለፉንና መቀበሉን ይቀጥላል፤ ስለዚህ አንተ በሌለህበት ጊዜ መልእክቶች ይደርሳሉ። ይህን ሲያደርግ Android ቀጣይ ማሳወቂያ ያሳያል።",
  "settings.conn.background_off_title": "Airhop ሲዘጋ ሜሹ ይቁም?",
  "settings.conn.background_off_body":
    "መልእክቶች የሚደርሱት Airhop ክፍት ሲሆን ብቻ ነው፤ ይህ ስልክ ደግሞ በአቅራቢያ ላሉ ሰዎች ማስተላለፉን ያቆማል። ቀጣዩ ማሳወቂያ ይጠፋል።",
  "settings.conn.autostart": "በራስ-ሰር ጀምር",
  "settings.conn.autostart_desc": "ስልክህ እንደገና ሲጀምር ሜሹን መልሶ ይጀምራል",
  "settings.conn.autostart_on_title": "እንደገና ከተጀመረ በኋላ Airhop ይጀምር?",
  "settings.conn.autostart_on_body":
    "ስልክህ በሚቀጥለው ጊዜ እንደገና ሲጀምር Airhop ራሱ ይጀምርና ወደ ሜሹ መልሶ ይቀላቀላል፣ ይህ እስኪሆን ድረስ ምንም ማንቂያ አይታይም። አንዳንድ የስልክ አምራቾች በራሳቸው የባትሪ ቅንብሮች ውስጥ ካልፈቀድክ በስተቀር ይህን ያግዳሉ።",
  "settings.conn.autostart_off_title": "እንደገና ከተጀመረ በኋላ መጀመርን አቁም?",
  "settings.conn.autostart_off_body":
    "ራስህ እስክትከፍተው ድረስ Airhop ስልክህ እንደገና ከተጀመረ በኋላ ዝግ ሆኖ ይቆያል።",
  "settings.conn.live_voice": "ቀጥታ ድምፅ",
  "settings.conn.live_voice_desc": "በአቅራቢያ ካሉ ሰዎች ጋር እንደ ዋኪ-ቶኪ ተነጋገር",
  "settings.conn.live_voice_on_title": "ቀጥታ ድምፅ ይብራ?",
  "settings.conn.live_voice_on_body":
    "ማይኩን ተጭነህ ስትይዝ ድምፅህ እየተናገርክ ሳለ በብሉቱዝ ክልል ውስጥ ላሉ ሁሉ ይላካል፤ የእነሱም ድምፅ በስልክህ ላይ ይሰማል። ስትለቀው ያው ድምፅ እንደ ድምፅ መልእክትም ይላካል።",
  "settings.conn.live_voice_off_title": "ቀጥታ ድምፅ ይጥፋ?",
  "settings.conn.live_voice_off_body":
    "ማይኩን ተጭነህ ስትይዝ በምትኩ የድምፅ መልእክት ይቀዳል። ስትለቀው ይላካል፤ እስኪያጫውቱትም ማንም አይሰማውም።",
  "settings.conn.live_video": "ቀጥታ ቪዲዮ",
  "settings.conn.live_video_desc": "ካሜራዎን በአቅራቢያ ላሉ ሰዎች ያሰራጩ፣ የእነሱንም ይመልከቱ",
  "settings.conn.live_video_on_title": "ቀጥታ ቪዲዮ ይብራ?",
  "settings.conn.live_video_on_body":
    "ከካሜራው በብሉቱዝ ክልል ውስጥ ላሉ ሰዎች በቀጥታ መልቀቅ ትችላለህ፤ የእነሱም ስርጭቶች በውይይቶችህ ውስጥ ይታያሉ፣ በዚህ ስልክም ይቀዳሉ።",
  "settings.conn.live_video_off_title": "ቀጥታ ቪዲዮ ይጥፋ?",
  "settings.conn.live_video_off_body":
    "ከእንግዲህ በቀጥታ መልቀቅ አትችልም፤ የሌሎች ስርጭቶችም አይታዩም፣ አይቀዱምም። አጭር ስርጭት ግን እንደ ተራ ቪዲዮ ይደርሳል።",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "የTor አቅጣጫ",
  "settings.conn.tor_desc": "ለተጨማሪ ግላዊነት የNostr ትራፊክን በTor በኩል አሳልፍ",
  "settings.conn.tor_on_title": "የNostr ትራፊክ በTor በኩል ይሂድ?",
  "settings.conn.tor_on_body":
    "አስተላላፊዎች የIP አድራሻህን ማየት ያቆማሉ። መገናኘት ረዥም ጊዜ ይወስዳል፤ መልእክቶችም ቀስ ብለው ይደርሳሉ። ብሉቱዝ አይነካም።",
  "settings.conn.tor_off_title": "የTor አቅጣጫ ይጥፋ?",
  "settings.conn.tor_off_body":
    "የNostr ትራፊክ ወደ ተራው ግንኙነትህ ይመለሳል፤ ስለዚህ አስተላላፊዎች እንደገና የIP አድራሻህን ያያሉ። በሁለቱም መንገድ ብሉቱዝ አይነካም።",
  "settings.conn.tor_unavailable": "በዚህ ስሪት ውስጥ የTor አቅጣጫ አይገኝም።",
  "settings.conn.tor_timeout":
    "Tor ገና አልተገናኘም። በርቶ ይቀጥላል፤ መሞከሩንም ይቀጥላል፤ የሜሽ ትሩ መቼ እያመራ እንደሆነ ወይም ይህ አውታረ መረብ እያገደው እንደሆነ ይነግርሃል።",
  "settings.conn.tor_failed": "Tor ማስጀመር አልተቻለም። ከጥቂት ጊዜ በኋላ እንደገና ሞክር።",
  "settings.conn.tor_bad_bridges":
    "Tor እነዚህን የድልድይ መስመሮች መጠቀም አልቻለም። አረጋግጣቸው፣ ወይም ሌላ ግንኙነት ምረጥ።",
  "settings.conn.tor_port_busy":
    "Tor የሚፈልገውን ፖርት ሌላ መተግበሪያ እየተጠቀመበት ነው፤ ብዙ ጊዜ Tor የሚያሄድ ሌላ መተግበሪያ ነው። ዝጋው፣ ከዚያ እንደገና ሞክር።",
  "settings.tor.status": "የTor ሁኔታ",
  "settings.tor.connection": "ግንኙነት",
  "settings.tor.mode_off": "ቀጥታ",
  "settings.tor.mode_off_desc":
    "በቀጥታ ወደ Tor ይገናኛል። በጣም ፈጣን፣ ነገር ግን ይህን አውታረ መረብ የሚከታተል ማንኛውም ሰው Tor እንደምትጠቀም ማየት ይችላል።",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Tor እንደምትጠቀም ይደብቃል፣ እና ድልድዮች በታገዱበት ቦታም ይሠራል። ለመገናኘት በጣም ቀርፋፋ።",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Tor እንደምትጠቀም ይደብቃል። ከ Snowflake ይፈጥናል፣ ግን እነዚህ ድልድዮች ይፋዊ ናቸው እና አንዳንድ አውታረ መረቦች ያግዷቸዋል።",
  "settings.tor.mode_custom": "ብጁ ድልድዮች",
  "settings.tor.mode_custom_desc":
    "ከ bridges.torproject.org የተገኙ የ obfs4 ወይም WebTunnel ድልድይ መስመሮችን ተጠቀም። ሌሎቹ ሲወድቁ ይህን ሞክር።",
  "settings.tor.custom_placeholder": "በአንድ መስመር አንድ የድልድይ መስመር ለጥፍ",
  "settings.tor.custom_apply_hint": "ለመገናኘት ከሳጥኑ ውጭ ንካ።",
  "settings.tor.custom_empty": "መጀመሪያ ቢያንስ አንድ የድልድይ መስመር ጨምር።",
  "settings.tor.recovered":
    "Tor ባለፈው ጊዜ ማስጀመሩን ስላላጠናቀቀ የኢንተርኔት ትራፊክ ቆሟል። እንደገና ሞክር፣ ወይም ያለ Tor በመስመር ላይ ለመሆን Torን አጥፋ።",
  "settings.tor.retry": "እንደገና ሞክር",
  "settings.conn.mint_clearnet": "የሚንት ትራፊክ በክፍት አውታረ መረብ ላይ ይፈቀድ",
  "settings.conn.mint_clearnet_desc":
    "በiOS ላይ Tor የሚሸፍነው Nostr ን ብቻ ነው። የሚንት ጥያቄዎችን ለማገድ አጥፍተህ ተወው፤ በሁለቱም መንገድ በሜሽ ላይ ecash መሥራቱን ይቀጥላል።",
  "settings.conn.gateway": "የኢንተርኔት መተላለፊያ",
  "settings.conn.gateway_desc":
    "በአቅራቢያ ላለ ከመስመር ውጭ ስልክ ግንኙነትህን አበድር፤ የአካባቢ ሰርጦችን መድረስ እንዲችል",
  "settings.conn.gateway_on_title": "የኢንተርኔት መተላለፊያ ይብራ?",
  "settings.conn.gateway_on_body":
    "የራሳቸው ግንኙነት የሌላቸው በአቅራቢያ ያሉ ስልኮች የአካባቢ-ሰርጥ መልእክቶችን በአንተ በኩል ይልካሉ፤ ይቀበላሉም። ይህ የሞባይል ዳታህንና ባትሪህን ይጠቀማል። እነዚህ መልእክቶች በጸሐፊዎቻቸው የተፈረሙ ይፋዊ ልጥፎች ናቸው፤ ስለዚህ የሚያልፈውን ማንበብ ትችላለህ፤ መለወጥ ግን አትችልም።",
  "settings.conn.gateway_off_title": "የኢንተርኔት መተላለፊያ ይጥፋ?",
  "settings.conn.gateway_off_body":
    "በአቅራቢያ ያሉ ከመስመር ውጭ ስልኮች በአንተ በኩል የአካባቢ ሰርጦችን መድረሳቸውን ያቆማሉ። የራስህ መልእክቶች አይነኩም።",
  "settings.conn.bridge": "የሜሽ ድልድይ",
  "settings.conn.bridge_desc":
    "የዚህን አካባቢ ይፋዊ #bluetooth ውይይት በኢንተርኔት በኩል ከክልል ውጭ ካለ ሌላ የብሉቱዝ ስብስብ ጋር አገናኝ",
  "settings.conn.bridge_on_title": "የሜሽ ድልድይ ይብራ?",
  "settings.conn.bridge_on_body":
    "ይፋዊ የ#bluetooth መልእክቶችህ በኢንተርኔት በኩል ወደ ሰፈርህ ይሰራጫሉ፤ ስለዚህ ከብሉቱዝ ክልል ውጭ ያሉ ሰዎችም ሊያነቧቸው ይችላሉ። ስልክህ በአቅራቢያ ላሉ ስልኮችም በድልድይ የሚሻገሩ መልእክቶችን በዳታህ ያደርሳል። የግል መልእክቶች ፈጽሞ በድልድይ አይሻገሩም፤ “በአቅራቢያ ብቻ” ደግሞ ማንኛውንም ነጠላ መልእክት በአካባቢው ያቆየዋል።",
  "settings.conn.bridge_off_title": "የሜሽ ድልድይ ይጥፋ?",
  "settings.conn.bridge_off_body":
    "ይፋዊ የ#bluetooth መልእክቶችህ እንደገና በብሉቱዝ ክልል ውስጥ ይቀራሉ፤ ስልክህም ለሌሎች በድልድይ የሚሻገሩ መልእክቶችን ማድረስ ያቆማል። በአቅራቢያ ያለ ድልድይ በብሉቱዝ የሚያመጣቸው መልእክቶች ግን አሁንም እዚህ ይታያሉ።",
  "settings.conn.bridge_needs_location": "የሜሽ ድልድይ አካባቢ ይፈልጋል",
  "settings.conn.bridge_needs_location_desc":
    "ሰፈርህን ከአካባቢ ንባብ ያገኘዋል። ድልድዩን ለመጀመር የአካባቢ ፈቃድ ስጥ።",
  "settings.conn.grant_location": "የአካባቢ ፈቃድ ስጥ",
  "settings.conn.grant_short": "ፍቀድ",
  "settings.conn.internet_off": "ኢንተርኔት ጠፍቷል",
  "settings.conn.internet_off_desc":
    "Tor፣ ድልድዩና መተላለፊያው ሁሉም ኢንተርኔት ይጠቀማሉ። እነሱን ለመጠቀም በአውታረ መረብ ስር ያለውን የኢንተርኔት አማራጭ አብራ።",
  "settings.conn.turn_on": "አብራ",
  "settings.conn.turn_off": "አጥፋ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "የሜሽ ትራፊክ",
  "settings.storage.storage_usage": "የማከማቻ አጠቃቀም",
  "settings.storage.storage_usage_desc": "መልእክቶች፣ ecash እና የተቀመጡ አባሪዎች",
  "settings.storage.session_usage": "ይህ ክፍለ ጊዜ · {sent} ተልኳል፣ {received} ደርሷል",
  "settings.storage.cache": "ጊዜያዊ ማከማቻ",
  "settings.storage.cache_desc": "{size} አባሪዎች",
  "settings.storage.clear_cache": "የአባሪ ጊዜያዊ ማከማቻን አጽዳ",
  "settings.storage.clear": "አጽዳ",
  "settings.storage.clear_title": "የተቀመጠ ሚዲያ ይጽዳ?",
  "settings.storage.clear_body":
    "ፎቶዎች፣ ቪዲዮዎች፣ የድምፅ መልእክቶችና ፋይሎች ከዚህ መሣሪያ ይወገዳሉ፤ የተላኩትም የደረሱትም። እንደገና ሊወርዱ አይችሉም፦ አረፋዎቻቸው ይህንኑ ይናገራሉ፤ ላኪውንም እንደገና እንዲልክ መጠየቅ ትችላለህ። መልእክቶችና ቦርሳ አይነኩም።",
  "settings.storage.cleared": "ጊዜያዊ ማከማቻው ጸድቷል",
  "settings.storage.freed": "{size} ተለቋል።",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ብሉቱዝ",
  "settings.permissions.bluetooth_desc":
    "በአቅራቢያ ያሉ መሣሪያዎችን ያገኛል፤ በመካከላቸውም መልእክቶችን ያስተላልፋል። ያለሱ ሜሹ ሊሠራ አይችልም።",
  "settings.permissions.location": "አካባቢ",
  "settings.permissions.location_desc":
    "በአቅራቢያ ያሉ የአካባቢ ሰርጦችን ይከፍታል። ያለሱ እነዚያ ሰርጦች ተዘግተው ይቀራሉ፤ የብሉቱዝ ሜሹ ግን እንደተለመደው ይቀጥላል።",
  "settings.permissions.notifications": "ማሳወቂያዎች",
  "settings.permissions.notifications_desc":
    "Airhop በማያ ገጹ ላይ በሌለበት ጊዜ ስለ አዲስ መልእክቶች ማሳወቂያ ተቀበል። ያለሱ የምታያቸው Airhop ን ስትከፍት ብቻ ነው።",
  "settings.permissions.camera": "ካሜራ",
  "settings.permissions.camera_desc":
    "የQR ኮዶችን ቃኝ፤ ለመላክም ፎቶ ወይም ቪዲዮ አንሳ። ያለሱም ከቤተ-መጻሕፍትህ ሚዲያ ማጋራት ትችላለህ።",
  "settings.permissions.photos": "ፎቶዎች",
  "settings.permissions.photos_desc":
    "ከቤተ-መጻሕፍትህ ፎቶዎችን ላክ፤ የደረሰ ሚዲያንም አስቀምጥ። ያለሱም በካሜራ አዳዲስ ፎቶዎችን አንስተህ መላክ ትችላለህ።",
  "settings.permissions.microphone": "ማይክሮፎን",
  "settings.permissions.microphone_desc":
    "የድምፅ መልእክቶችን ቅዳና ላክ ወይም ቀጥታ ድምፅን ተጠቀም። ያለሱ የድምፅ መልእክቶችና ቀጥታ ድምፅ አይሠሩም።",
  "settings.permissions.allow": "ይህን ፈቃድ ፍቀድ",
  "settings.permissions.open_settings": "ይህን ፈቃድ ለመቀየር የስርዓት ቅንብሮችን ክፈት",
  "settings.permissions.system": "ስርዓት",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "የብሉቱዝ አገናኞች",
  "settings.diag.ble_links_desc": "ይህ ስልክ በቀጥታ የተገናኘባቸው መሣሪያዎች",
  "settings.diag.lan": "የአካባቢ አውታረ መረብ",
  "settings.diag.lan_desc": "በአንድ Wi-Fi አውታረ መረብ ላይ ያሉ ስልኮች",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ከስልክ ወደ ስልክ ያለ ራውተር",
  "settings.diag.wifi_active": "እየሠራ ነው",
  "settings.diag.wifi_unsupported": "በዚህ መሣሪያ ላይ አይደገፍም",
  "settings.diag.wifi_permission": "በአንድ ፈቃድ ታግዷል",
  "settings.diag.wifi_unavailable": "አሁን አይገኝም",
  "settings.diag.wifi_unpaired": "ምንም አልተጣመረም",
  "settings.diag.wifi_unknown": "ሬዲዮውን እየጠበቀ",
  "settings.diag.relays": "የNostr አስተላላፊዎች",
  "settings.diag.relays_desc": "ለአካባቢ ሰርጦችና ለኢንተርኔት ተደራሽነት ያገለግላሉ",
  "settings.diag.connected": "ተገናኝቷል",
  "settings.diag.disconnected": "አልተገናኘም",
  "settings.diag.peer_direct": "ቀጥተኛ አገናኝ",
  "settings.diag.peer_relayed": "በሌላ መሣሪያ በኩል የተሰማ",
  "settings.diag.peer_relay_direct": "የማስተላለፊያ ኖድ · ቀጥተኛ አገናኝ",
  "settings.diag.peer_relay_relayed": "የማስተላለፊያ ኖድ · በሌላ መሣሪያ በኩል የተሰማ",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "የምልክት ንባብ የለም",
  "settings.diag.no_peers": "በክልል ውስጥ ማንም የለም",
  "settings.diag.gcs_size": "የማጣሪያ መጠን",
  "settings.diag.gcs_size_desc": "በአየር ላይ የተላከው ትልቁ የማመሳሰያ ማጣሪያ",
  "settings.diag.fpr": "የሐሰት አዎንታዊ መጠን",
  "settings.diag.fpr_desc": "ማጣሪያው የሌለንን ጥቅል አለ የሚልበት ድግግሞሽ",
  "settings.diag.footnote":
    "እዚህ ምንም ሊቀየር አይችልም። Airhop ከbitchat ጋር ተኳሃኝ ሆኖ እንዲቀጥል እነዚህ እሴቶች ቋሚ ናቸው።",
  "settings.diag.share": "የምርመራ መረጃ አጋራ",
  "settings.diag.share_desc":
    "ለስህተት ሪፖርት የመተላለፊያ እና የቅንብር ዝርዝሮች። መልእክቶች፣ ስሞች ወይም ቁልፎች በፍጹም አይካተቱም።",
  "settings.diag.share_fallback": "ማጋራት አልተከፈተም። ሪፖርቱ በምትኩ ተቀድቷል።",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "መልክን ወደ {value} አዘጋጅ",
  "settings.theme.light": "ብሩህ",
  "settings.theme.light_desc": "ሁልጊዜ ብሩህ ቀለሞችን ተጠቀም",
  "settings.theme.dark": "ጨለማ",
  "settings.theme.dark_desc": "ሁልጊዜ ጨለማ ቀለሞችን ተጠቀም",
  "settings.font.set_a11y": "የተስተካከለ ስፋት ቅርጸ ቁምፊን ወደ {value} አዘጋጅ",
  "settings.font.system": "ስርዓት",
  "settings.font.system_desc": "የመሣሪያህን ነባሪ የተስተካከለ ስፋት ቅርጸ ቁምፊ ይጠቀማል",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "ዘመናዊና ለማንበብ ቀላል",
  "settings.language.en": "እንግሊዝኛ",
  "settings.language.am": "አማርኛ",
  "settings.language.ar": "ዓረብኛ",
  "settings.language.bn": "ቤንጋልኛ",
  "settings.language.my": "ቡርማኛ",
  "settings.language.zh_hans": "ቻይንኛ (ቀላል)",
  "settings.language.zh_hant": "ቻይንኛ (ባህላዊ)",
  "settings.language.nl": "ደች",
  "settings.language.fil": "ፊሊፒንኛ",
  "settings.language.fr": "ፈረንሳይኛ",
  "settings.language.ka": "ጆርጂያኛ",
  "settings.language.de": "ጀርመንኛ",
  "settings.language.hi": "ሂንዲ",
  "settings.language.id": "ኢንዶኔዥያኛ",
  "settings.language.it": "ጣልያንኛ",
  "settings.language.ja": "ጃፓንኛ",
  "settings.language.ko": "ኮሪያኛ",
  "settings.language.mg": "ማላጋሲኛ",
  "settings.language.ms": "ማላይኛ",
  "settings.language.ne": "ኔፓልኛ",
  "settings.language.fa": "ፋርስኛ",
  "settings.language.pl": "ፖላንድኛ",
  "settings.language.pt_br": "ፖርቱጋልኛ (ብራዚል)",
  "settings.language.pt_pt": "ፖርቱጋልኛ (ፖርቱጋል)",
  "settings.language.pa": "ፑንጃብኛ",
  "settings.language.ru": "ሩስያኛ",
  "settings.language.es": "ስፓንኛ",
  "settings.language.sw": "ስዋሂሊ",
  "settings.language.sv": "ስዊድንኛ",
  "settings.language.ta": "ታሚልኛ",
  "settings.language.th": "ታይኛ",
  "settings.language.tr": "ቱርክኛ",
  "settings.language.uk": "ዩክሬንኛ",
  "settings.language.ur": "ኡርዱ",
  "settings.language.vi": "ቬትናምኛ",
  "settings.language.pseudo": "ሙከራ ቋንቋ",
  "settings.language.soon": "በቅርቡ ይመጣል",
  "settings.language.soon_a11y": "{value}፣ በቅርቡ ይመጣል",
  "settings.language.set_a11y": "ቋንቋን ወደ {value} አዘጋጅ",
  "settings.language.pending": "በሚቀጥለው ክፍት ጊዜ",
  "settings.language.pending_a11y": "{value}፣ በሚቀጥለው ጊዜ Airhop ን ስትከፍት ይሠራል",
  "settings.language.phone": "የስልክ ቋንቋ",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "አሁን ክፈት",
  "settings.language.rtl_title": "ለማጠናቀቅ Airhop ን እንደገና ክፈት",
  "settings.language.rtl_body":
    "ወደ {value} መቀየር የንባብ አቅጣጫውን ይቀይራል፤ Airhop ደግሞ አቅጣጫውን መቀየር የሚችለው ሲጀምር ብቻ ነው። መቀየሩን ለማጠናቀቅ ዝጋውና እንደገና ክፈተው። ምንም አይጠፋም፤ እስከዚያ ድረስም ሜሽህ ተገናኝቶ ይቆያል።",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ኦንላይን",
  "settings.status.online_desc": "ሊገኝ የሚችል፤ እያስታወቀና እያሰሰ",
  "settings.status.away": "ራቅ ብሏል",
  "settings.status.away_desc": "ሜሽ ቆሟል፤ አያስስም አያስታውቅም",
  "settings.status.invisible": "የማይታይ",
  "settings.status.invisible_desc":
    "በብሉቱዝ አያስታውቅም፤ ግን ይህ ስልክ በብሉቱዝ ወይም በWi-Fi የሚገናኛቸው ስልኮች አሁንም ያዩሃል",
  "settings.status.title": "ሁኔታ",
  "settings.status.set_a11y": "ሁኔታን ወደ {value} አዘጋጅ",
  "settings.status.edit": "ሁኔታን አርትዕ",
  "settings.status.desc": "በሜሹ ላይ ምን ያህል እንደምትታይ ምረጥ።",
  "settings.transfer.identity": "ማንነትና ቁልፎች",
  "settings.transfer.identity_desc": "የአቻ መለያህ፣ የተጠቃሚ ስምህና እውቂያዎችህ",
  "settings.transfer.chats": "ውይይቶችና ታሪክ",
  "settings.transfer.chats_desc": "ውይይቶች፣ ቡድኖችና የተቀላቀልካቸው ሰርጦች",
  "settings.transfer.chats_without": "ሰርጦችህና ቡድኖችህ፣ ያለ መልእክቶቻቸው",
  "settings.transfer.wallet": "የቦርሳ ቀሪ ሂሳብ",
  "settings.transfer.wallet_desc": "Ecash እና የግብይት ታሪክ",
  "settings.transfer.title": "ወደ አዲስ ስልክ አስተላልፍ",
  "settings.transfer.desc": "ማንነትህን፣ ውይይቶችህንና ቦርሳህን ወደ ሌላ መሣሪያ አዛውር",
  "settings.transfer.intro":
    "በአዲሱ ስልክ Airhop ን ክፈትና ከሌላ ስልክ አስተላልፍ የሚለውን ምረጥ። ሁለቱም ስልኮች በአንድ Wi-Fi ወይም ሆትስፖት ላይ መሆን አለባቸው፤ ኢንተርኔት አያስፈልግም።",
  "settings.transfer.erase_note":
    "አዲሱ ስልክ ሁሉንም ነገር ሲቀበል ይህ ስልክ ይጸዳል። ፎቶዎችና ፋይሎች አይተላለፉም።",
  "settings.transfer.auth_prompt": "ማንነትህን ለማስተላለፍ አንተ መሆንህን አረጋግጥ",
  "settings.transfer.scan_title": "በአዲሱ ስልክህ ላይ ያለውን ኮድ ቃኝ",
  "settings.transfer.aim": "ካሜራውን በአዲሱ ስልክህ ላይ ወዳለው ኮድ አነጣጥር",
  "settings.transfer.wrong_code": "ያ የእውቂያ ኮድ ነው። በአዲሱ ስልክህ ላይ ያለውን ኮድ ቃኝ።",
  "settings.transfer.camera_off_body":
    "በአዲሱ ስልክህ ላይ ያለውን ኮድ ለመቃኘት በቅንብሮች ውስጥ የካሜራ መዳረሻን ፍቀድ።",
  "settings.transfer.confirm_title": "ወደዚህ ስልክ ይተላለፍ?",
  "settings.transfer.verify_body":
    "አዲሱ ስልክህ እነዚህን ተመሳሳይ ቃላት ማሳየት አለበት። እዚህ ያለው ሁሉ ወደ እሱ ይሄዳል፤ ከዚያም ይህ ስልክ ይጸዳል።",
  "settings.transfer.confirm_cta": "አስተላልፍ",
  "settings.transfer.waiting_confirm": "በአዲሱ ስልክህ ላይ አረጋግጥ",
  "settings.transfer.connecting": "ከአዲሱ ስልክህ ጋር በመገናኘት ላይ",
  "settings.transfer.connecting_hint":
    "ይህ ስልክ በአካባቢ አውታረ መረብ ላይ መሣሪያዎችን ለማግኘት ፈቃድ ከጠየቀ ፍቀድለት።",
  "settings.transfer.sending": "በማስተላለፍ ላይ {percent}%",
  "settings.transfer.keep_open": "ይህ እስኪጠናቀቅ ድረስ ሁለቱንም ስልኮች ክፍት አድርገህ ያዝ።",
  "settings.transfer.finishing": "በአዲሱ ስልክህ ላይ በማጠናቀቅ ላይ",
  "settings.transfer.erasing": "ይህ ስልክ እየጸዳ ነው",
  "settings.transfer.done_title": "ተላልፏል",
  "settings.transfer.done_body": "ማንነትህ አሁን በአዲሱ ስልክህ ላይ ነው፤ ይህ ስልክም ጸድቷል።",
  "settings.transfer.failed_title": "ማስተላለፉ አልተጠናቀቀም",
  "settings.transfer.failed_unreachable":
    "አዲሱን ስልክህን ማግኘት አልተቻለም። ሁለቱንም ስልኮች በአንድ Wi-Fi ላይ አድርግ፣ ወይም በአንዱ ላይ ሆትስፖት አብራና ከሌላው ተቀላቀለው።",
  "settings.transfer.failed_permission":
    "Airhop አዲሱን ስልክህን ለማግኘት የአካባቢ አውታረ መረብ መዳረሻ ያስፈልገዋል። በቅንብሮች ውስጥ ፍቀድና እንደገና ሞክር።",
  "settings.transfer.failed_wrong_phone": "የመለሰው ስልክ የቃኘኸው ኮድ ባለቤት አይደለም።",
  "settings.transfer.failed_incompatible":
    "አዲሱ ስልክህ የቆየ የAirhop ስሪት ይጠቀማል። አዘምነውና እንደገና ሞክር።",
  "settings.transfer.failed_canceled": "ማስተላለፉ በአዲሱ ስልክህ ላይ ተሰርዟል።",
  "settings.transfer.failed_storage": "አዲሱ ስልክህ ሁሉንም ነገር ማስቀመጥ አልቻለም።",
  "settings.transfer.failed_interrupted": "ሁሉም ነገር ከመላኩ በፊት ግንኙነቱ ተቋርጧል።",
  "settings.transfer.unchanged": "ምንም አልተዛወረም፤ ይህ ስልክም እንደበፊቱ ይሠራል።",
  "settings.transfer.unconfirmed_title": "ማስተላለፉ ተጠናቋል?",
  "settings.transfer.unconfirmed_body":
    "አዲሱ ስልክህ ከማረጋገጡ በፊት ይህ ስልክ ከእሱ ጋር ያለው ግንኙነት ተቋርጧል። አዲሱ ስልክህ ስምህን ካሳየ ይህን ስልክ አጽዳ። ካላሳየ ይህንኑ መጠቀም ቀጥልና እንደገና ሞክር።",
  "settings.transfer.erase_cta": "ይህን ስልክ አጽዳ",
  "settings.transfer.keep_cta": "ይህንኑ ስልክ መጠቀም ቀጥል",
  "settings.qr.permission_label": "የፎቶ መዳረሻ",
  "settings.qr.permission_purpose": "QR ኮድህን ለማስቀመጥ",
  "settings.qr.saved": "ተቀምጧል",
  "settings.qr.saved_body": "QR ኮዱ በፎቶ ቤተ-መጻሕፍትህ ውስጥ ተቀምጧል።",
  "settings.qr.save_failed": "ማስቀመጥ አልተቻለም",
  "settings.qr.save_failed_body": "QR ኮዱ ሊቀመጥ አልቻለም። እንደገና ሞክር።",
  "settings.qr.share_message": "በAirhop ላይ ጨምረኝ",
  "settings.qr.share_body":
    "በAirhop ላይ ጨምረኝ — ከመስመር ውጭ ቅድሚያ የሚሰጥ የግል ሜሽ መልእክት መላላኪያ።",
  "settings.qr.show_short": "QR አሳይ",
  "settings.qr.title": "የአንተ QR ኮድ",
  "settings.qr.note":
    "ይህ ሌሎች ከየትም ሆነው መልእክት እንዲልኩልህ የሚያስችሉ ይፋዊ ቁልፎችህን ይዟል። ከምታምናቸው ሰዎች ጋር ብቻ አጋራው። ማንነትህን እስካልደመሰስክ ድረስ አይቀየርም።",
  "settings.qr.code_label": "የእውቂያ ኮድ",
  "settings.qr.copy_code": "የእውቂያ ኮድን ቅዳ",
  "settings.qr.share": "QR ኮድን አጋራ",
  "settings.qr.share_short": "QR አጋራ",
  "settings.qr.download": "QR ኮድን አውርድ",
  "settings.qr.download_short": "QR አውርድ",
  "settings.qr.show": "QR ኮድን አሳይ",
  "settings.wipe.trigger": "የአስቸኳይ ማጽዳት አስነሳ",
  "settings.wipe.trigger_desc": "ሳታረጋግጥ ወዲያውኑ ለማጽዳት ሦስት ጊዜ ንካ",
  "settings.wipe.title": "አስቸኳይ ማጽዳት",
  "settings.wipe.now": "አሁን አጽዳ",
  "settings.wipe.desc": "ሁሉንም ቁልፎች፣ መልእክቶችና ecash ወዲያውኑ አጥፋ",
  "settings.wipe.body":
    "ይህ ሁሉንም ቁልፎችህን፣ መልእክቶችህንና ecash ህን ወዲያውኑ ያጠፋል። ይህ ሊመለስ አይችልም። ወደ ማዕከለ-ስዕላት ያስቀመጥካቸው ፎቶዎች እዚያው ይቆያሉ።",
  "settings.wipe.in_progress": "እየጸዳ ነው",
  "settings.wipe.in_progress_body":
    "ቁልፎችህ፣ መልእክቶችህና ፋይሎችህ እየጠፉ ናቸው። ጥቂት ሰከንዶች ይወስዳል፤ መተግበሪያው ቢዘጋም በራሱ ይጠናቀቃል።",
  "settings.wipe.keys_failed": "ቁልፎቹ ሊጠፉ አልቻሉም",
  "settings.wipe.keys_failed_body":
    "መልእክቶችህ፣ እውቂያዎችህና ቦርሳህ ጠፍተዋል፤ መሣሪያው ግን ቁልፎችህን ለመልቀቅ ፈቃደኛ አልሆነም። መሣሪያውን ክፈት፣ ከዚያ ማጽዳቱን ለመጨረስ Airhopን እንደገና ክፈት።",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "አግኙን",
  "settings.help.contact_a11y": "ወደ {address} ኢሜይል ላክ",
  "settings.help.bug": "ችግር ሪፖርት አድርግ",
  "settings.help.bug_desc": "በGitHub ላይ issue ክፈት",
  "settings.help.bug_a11y": "በGitHub ላይ ችግር ሪፖርት አድርግ",
  "settings.help.faq": "ተደጋጋሚ ጥያቄዎች",
  "settings.help.faq_desc": "ለተለመዱ ጥያቄዎች መልሶች",
  "settings.help.faq_a11y": "ተደጋጋሚ ጥያቄዎችን ክፈት",
  "settings.help.terms_desc": "Airhop እንዴት መጠቀም እንደሚቻል",
  "settings.help.terms_a11y": "የአገልግሎት ውሎችን ክፈት",
  "settings.help.privacy_desc": "የማንሰበስበው ነገር",
  "settings.help.privacy_a11y": "የግላዊነት መመሪያን ክፈት",

  // ---- Settings: support ----
  "settings.support.card": "ካርድ ወይም UPI",
  "settings.support.card_desc": "የኔትባንኪንግና የቦርሳ ክፍያዎች፣ በዓለም ዙሪያ",
  "settings.support.card_a11y": "በካርድ፣ በUPI፣ በኔትባንኪንግ ወይም በቦርሳ ደግፍ",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ወርሃዊ ወይም አንድ ጊዜ፤ የመድረክ ክፍያ የለም",
  "settings.support.sponsors_a11y": "በGitHub Sponsors በኩል ደግፍ",
  "settings.support.note":
    "Airhop ን የምሠራው በትርፍ ጊዜዬ ነው። ባለሀብቶችም ማስታወቂያዎችም የሉም። ለአንተ ጠቃሚ ከሆነ፣ የምታደርገው አስተዋጽኦ ልማቱ እንዲቀጥል ብዙ ይረዳል። በሁለቱም መንገድ እያንዳንዱ ባህሪ ነፃ ሆኖ ይቀጥላል።",

  // ---- Settings: about and version ----
  "settings.about.version": "ስሪት",
  "settings.about.version_desc": "አሁን ያለው ልቀት",
  "settings.about.version_a11y": "ስሪቱን ተመልከትና ዝመናዎችን መርምር",
  "settings.about.release_notes": "የልቀት ማስታወሻዎች",
  "settings.about.release_notes_desc": "በቅርቡ በወጣው ልቀት ውስጥ ያለው አዲስ ነገር",
  "settings.about.release_notes_a11y": "የቅርቡን የልቀት ማስታወሻዎች በGitHub ላይ ክፈት",
  "settings.about.source": "ምንጭ ኮድ",
  "settings.about.source_a11y": "ምንጭ ኮዱን በGitHub ላይ ክፈት",
  "settings.about.licenses": "የክፍት ምንጭ ፈቃዶች",
  "settings.about.open_repo": "የ{name} ማከማቻን ክፈት",
  "settings.about.licenses_desc": "የሦስተኛ ወገን ክፍት ምንጭ ጥቅሎች",
  "settings.about.licenses_a11y": "የሦስተኛ ወገን ፈቃዶችን ተመልከት",
  "settings.version.codename": "የኮድ ስም",
  "settings.version.checking": "እየተመረመረ",
  "settings.version.check": "ዝመናዎችን መርምር",
  "settings.version.checking_title": "ዝመናዎች እየተመረመሩ ነው",
  "settings.version.up_to_date": "የቅርቡን ስሪት እየተጠቀምክ ነው።",
  "settings.version.release_notes": "የልቀት ማስታወሻዎችን ተመልከት",
  "settings.version.credit": "በ{heart} በ{author} የተሠራ",
  "settings.version.heart_a11y": "ፍቅር",
  "settings.version.number": "ስሪት {version}",
  "settings.version.update_to": "ወደ {version} አዘምን",
  "settings.version.update_to_a11y": "ወደ ስሪት {version} አዘምን",
  "settings.version.released_under": "በ{license} ስር የተለቀቀ",
  "settings.version.notes_a11y": "የስሪት {version} የልቀት ማስታወሻዎችን ተመልከት",
  "settings.version.tor_paused":
    "IP አድራሻህ እንዳይወጣ Tor በርቶ እያለ የዝመና ምርመራ ይቆማል። የልቀት ገጹን በአሳሽ ተመልከት።",
  "settings.version.internet_off":
    "ኢንተርኔት ጠፍቶ እያለ ዝመናዎች ቆመዋል። በቅንብሮች ውስጥ {setting}ን አብራ።",
  "settings.version.check_failed":
    "ዝመናዎችን መመርመር አልተቻለም። ግንኙነትህን አረጋግጥና እንደገና ሞክር።",
  "settings.version.downloading": "በማውረድ ላይ {percent}%",
  "settings.version.install": "ጫን",
  "settings.version.download_failed": "ማውረድ አልተሳካም። ግንኙነትህን አረጋግጥና እንደገና ሞክር።",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} ነው፤ ከ{cap} ገደብ በላይ።",
  "transfer.failed.malformed":
    "አንድ አባሪ ተበላሽቶ ደረሰና ሊከፈት አልቻለም። እንደገና እንዲልኩት ጠይቃቸው።",
  "transfer.failed.unsupported_type": "አንድ አባሪ ይህ መተግበሪያ ሊከፍተው በማይችል ቅርጸት ደረሰ።",
  "transfer.failed.type_mismatch":
    "አንድ አባሪ ተቀባይነት አላገኘም፦ ይዘቱ ካለው የፋይል ዓይነት ጋር አይዛመድም።",
  "transfer.failed.storage": "አንድ አባሪ ደረሰ ግን ሊቀመጥ አልቻለም። ያለህን ነፃ ቦታ አረጋግጥ።",
  "transfer.badge.waiting": "በመጠባበቅ ላይ · {name}",
  "transfer.badge.sending": "{name} እየተላከ ነው",
  "transfer.badge.receiving": "{name} እየተቀበለ ነው",
  "transfer.kind.photo": "ፎቶ",
  "transfer.kind.video": "ቪዲዮ",
  "transfer.kind.voice": "የድምፅ መልእክት",
  "transfer.this.photo": "ይህ ፎቶ",
  "transfer.this.video": "ይህ ቪዲዮ",
  "transfer.this.voice": "ይህ የድምፅ መልእክት",
  "transfer.this.file": "ይህ ፋይል",
  "transfer.kind.document": "ሰነድ",
  "transfer.kind.voice_preview": "የድምፅ መልእክት",
  "transfer.kind.photo_preview": "ፎቶ",
  "transfer.kind.video_preview": "ቪዲዮ",
  "transfer.kind.document_preview": "ሰነድ",

  // ---- System notifications ----
  "notif.channel.messages": "መልእክቶች",
  "notif.channel.nearby": "በአቅራቢያ ያሉ አቻዎች",
  "notif.channel.nearby_desc":
    "ሜሹ በብሉቱዝ ክልል ውስጥ ሰዎችን ሲያገኝ አልፎ አልፎ የሚላክ ማስታወቂያ።",
  "notif.channel.ring": "ደወል",
  "notif.channel.ring_desc": "እንዲደውሉልህ ከፈቀድካቸው እውቂያዎች የሚመጡ ማንቂያዎች።",
  "notif.nearby.body": "አሁን በብሉቱዝ ክልል ውስጥ። ሜሹን ለመክፈት ንካ።",
  "notif.channel_message": "{sender}፦ {preview}",
  "notif.someone": "አንድ ሰው",
  "notif.notice_urgent": "አስቸኳይ ማስታወቂያ · {content}",
  "notif.notice": "ማስታወቂያ · {content}",
  "notif.incoming_file": "የሚገባ ፋይል",
  "notif.preview.photo": "📷 ፎቶ",
  "notif.preview.voice": "🎤 የድምፅ መልእክት",
  "notif.preview.video": "🎥 ቪዲዮ",
  "notif.preview.document": "📄 ሰነድ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "አዲስ መልእክት",
  "notif.hidden.channel": "አዲስ እንቅስቃሴ",
  "notif.hidden.mention": "ተጠቅሰሃል",
  "notif.mention.title": "{sender} ጠቅሶሃል",
  "notif.ring.hidden": "ደወል",
  "notif.ring.title": "{sender} እየደወለልህ ነው",
  "notif.ring.body": "መልእክቶችህን አረጋግጥ",
  "notif.action.reply": "መልስ",
  "notif.action.send": "ላክ",
  "notif.action.mark_read": "እንደተነበበ ምልክት አድርግ",
  "notif.reply.failed_title": "አልተላከም",
  "notif.reply.failed_body": "{chat}፦ መልስህ አልተላከም። እንደገና ለመሞከር ውይይቱን ክፈት።",
  "notif.reply.held_title": "ለመላክ በመጠበቅ ላይ",
  "notif.reply.held_body": "{chat}፦ መልስህ Airhop ሲሰራ ይላካል።",
  "notif.reply.cut_title": "በከፊል ተልኳል",
  "notif.reply.cut_body": "{chat}፦ መልስህ በጣም ረጅም ስለነበር መጨረሻው አልተላከም።",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "ከ{count} ደቂቃ በፊት",
    other: "ከ{count} ደቂቃ በፊት",
  },
  "format.hours_ago": {
    one: "ከ{count} ሰዓት በፊት",
    other: "ከ{count} ሰዓት በፊት",
  },
  "format.days_ago": {
    one: "ከ{count} ቀን በፊት",
    other: "ከ{count} ቀን በፊት",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}፣ {count} ያልተነበበ",
    other: "{label}፣ {count} ያልተነበቡ",
  },
  "a11y.new_count": {
    one: "{label}፣ {count} አዲስ",
    other: "{label}፣ {count} አዲስ",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "{count} ተጨማሪ አሳይ",
    other: "{count} ተጨማሪ አሳይ",
  },
  "chat.channels.show_more_a11y": {
    one: "{count} ተጨማሪ ነባሪ ሰርጥ አሳይ",
    other: "{count} ተጨማሪ ነባሪ ሰርጦች አሳይ",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} ያልተነበበ",
    other: "{count} ያልተነበቡ",
  },
  "chat.presence.active": {
    one: "{count} ንቁ",
    other: "{count} ንቁዎች",
  },
  "chat.presence.nearby": {
    one: "{count} በአቅራቢያ",
    other: "{count} በአቅራቢያ",
  },
  "chat.presence.members": {
    one: "{count} አባል",
    other: "{count} አባላት",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "የግል ቡድን  ·  {count} አባል",
    other: "የግል ቡድን  ·  {count} አባላት",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ቀርቷል",
    other: "{count} ቀርተዋል",
  },
  "chat.thread.queued_more": {
    one: "{count} ተጨማሪ ለመላክ በመጠባበቅ ላይ",
    other: "{count} ተጨማሪ ለመላክ በመጠባበቅ ላይ",
  },
  "chat.thread.across_bridge": {
    one: "{count} ሰው ከድልድዩ ማዶ",
    other: "{count} ሰዎች ከድልድዩ ማዶ",
  },
  "chat.thread.go_back_unread": {
    one: "ተመለስ፣ {count} ያልተነበበ",
    other: "ተመለስ፣ {count} ያልተነበቡ",
  },
  "chat.thread.notices_new": {
    one: "የዚህ ሰርጥ ማስታወቂያዎች፣ {count} አዲስ",
    other: "የዚህ ሰርጥ ማስታወቂያዎች፣ {count} አዲስ",
  },
  "chat.thread.jump_latest_new": {
    one: "ወደ የቅርቡ መልእክት ዝለል፣ {count} አዲስ",
    other: "ወደ የቅርቡ መልእክት ዝለል፣ {count} አዲስ",
  },
  "chat.board.urgent_many": {
    one: "{count} አዲስ አስቸኳይ ማስታወቂያ · ማስታወቂያዎችን ክፈት",
    other: "{count} አዲስ አስቸኳይ ማስታወቂያዎች · ማስታወቂያዎችን ክፈት",
  },
  "chat.select.count": {
    one: "{count} ተመርጧል",
    other: "{count} ተመርጠዋል",
  },
  "chat.select.forward": {
    one: "{count} መልእክት አስተላልፍ",
    other: "{count} መልእክቶች አስተላልፍ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "ከ{count} አባል {reachable} ይደረሳል",
    other: "ከ{count} አባላት {reachable} ይደረሳሉ",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} እየተናገረ ነው",
    other: "{count} እየተናገሩ ናቸው",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ጨምር",
    other: "{count} ጨምር",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "በ{count} ሰዓት ውስጥ ይጠፋል",
    other: "በ{count} ሰዓት ውስጥ ይጠፋል",
  },
  "chat.notices.fades_in_days": {
    one: "በ{count} ቀን ውስጥ ይጠፋል",
    other: "በ{count} ቀን ውስጥ ይጠፋል",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "በዚህ ዝርዝር ውስጥ {count} ማሳወቂያ አለ። ማጽዳት የሚያስወግደው ከዚህ ብቻ ነው፤ መልእክቱም በውይይቱ ውስጥ ያልተነበበ ሆኖ ይቀራል። ሁሉንም እንደተነበቡ ምልክት ማድረግ ሁለቱንም ያጸዳል።",
    other:
      "በዚህ ዝርዝር ውስጥ {count} ማሳወቂያዎች አሉ። ማጽዳት የሚያስወግዳቸው ከዚህ ብቻ ነው፤ መልእክቶቹም በየውይይታቸው ውስጥ ያልተነበቡ ሆነው ይቀራሉ። ሁሉንም እንደተነበቡ ምልክት ማድረግ ሁለቱንም ያጸዳል።",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} ማሳወቂያ አጽዳ",
    other: "ሁሉንም {count} ማሳወቂያዎች አጽዳ",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "የሕዝብ ክፍል ከአንድ ሰው በተከታታይ የሚያሳየው {count} መልእክት ብቻ ነው፤ ስለዚህ የቀሩት ይጠፋሉ። በአንድ ጊዜ ጥቂት አስተላልፍ።",
    other:
      "የሕዝብ ክፍል ከአንድ ሰው በተከታታይ የሚያሳየው {count} መልእክቶች ብቻ ነው፤ ስለዚህ የቀሩት ይጠፋሉ። በአንድ ጊዜ ጥቂት አስተላልፍ።",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "የሜሽ ድልድይ በርቷል · {count} ሰው ከድልድዩ ማዶ",
    other: "የሜሽ ድልድይ በርቷል · {count} ሰዎች ከድልድዩ ማዶ",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} አቻ በክልል ውስጥ",
    other: "{count} አቻዎች በክልል ውስጥ",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} ዝላይ ርቀት",
    other: "{count} ዝላዮች ርቀት",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "ክፍያዎቹ መጨረሻ የተመረመሩት ከ{count} ቀን በፊት ነው። ይህ ሚንት ከዚያ ወዲህ ክፍያውን ጨምሮ ከሆነ መላኩ ትንሽ ተጨማሪ ሊያስከፍል ይችላል።",
    other:
      "ክፍያዎቹ መጨረሻ የተመረመሩት ከ{count} ቀን በፊት ነው። ይህ ሚንት ከዚያ ወዲህ ክፍያውን ጨምሮ ከሆነ መላኩ ትንሽ ተጨማሪ ሊያስከፍል ይችላል።",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ቀሪ ሂሳቡ በ{count} ሚንት ተከፋፍሏል። ወደ አንድ አዛውረው።",
    other: "ቀሪ ሂሳቡ በ{count} ሚንቶች ተከፋፍሏል። ወደ አንድ አዛውረው።",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} ያልተረጋገጠ",
    other: "{count} ያልተረጋገጡ",
  },
  "wallet.mint.remove_pending": {
    one: "በ{mint} ያለ {count} ክፍያ ገና አልተጠናቀቀም። ሚንቱን ማስወገድ ክፍያውን አሁንም ሊመልሰው ከሚችለው ሁሉ ጋር ይተወዋል።",
    other:
      "በ{mint} ያሉ {count} ክፍያዎች ገና አልተጠናቀቁም። ሚንቱን ማስወገድ ክፍያዎቹን አሁንም ሊመልሱት ከሚችሉት ሁሉ ጋር ይተዋቸዋል።",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} የመሙላት ጥያቄ ክፍያ እየጠበቀ ነው። መተግበሪያው በተከፈተ ቁጥር እንደገና ይመረመራል።",
    other: "{count} የመሙላት ጥያቄዎች ክፍያ እየጠበቁ ናቸው። መተግበሪያው በተከፈተ ቁጥር እንደገና ይመረመራሉ።",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{count} ያልወጣ ሳንቲም ከ{mints} ተመልሷል።",
    other: "{count} ያልወጡ ሳንቲሞች ከ{mints} ተመልሰዋል።",
  },
  "wallet.backup.already_held": {
    one: "የተገኘው {count} ሳንቲም አስቀድሞ በዚህ ቦርሳ ውስጥ አለ፤ ስለዚህ እንደገና አልተቆጠረም።",
    other: "የተገኙት {count} ሳንቲሞች አስቀድመው በዚህ ቦርሳ ውስጥ አሉ፤ ስለዚህ እንደገና አልተቆጠሩም።",
  },
  "wallet.backup.already_spent": {
    one: "{count} ሳንቲም ተገኘ ግን አስቀድሞ ወጪ ሆኗል፤ ስለዚህ ምንም አልተጨመረም። ይህ የተለመደ ነው፦ እስካሁን ያወጣኸው እያንዳንዱ ሳንቲም ሚንቱ በሚይዘው መዝገብ ውስጥ ይቀራል።",
    other:
      "{count} ሳንቲሞች ተገኙ ግን አስቀድመው ወጪ ሆነዋል፤ ስለዚህ ምንም አልተጨመረም። ይህ የተለመደ ነው፦ እስካሁን ያወጣኸው እያንዳንዱ ሳንቲም ሚንቱ በሚይዘው መዝገብ ውስጥ ይቀራል።",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} ሳንቲም አስቀድሞ ወጪ ሆኖ ስለነበር ተወግዷል።",
    other: "{count} ሳንቲሞች አስቀድመው ወጪ ሆነው ስለነበር ተወግደዋል።",
  },
  "wallet.activity.show_more": {
    one: "{count} ተጨማሪ አሳይ",
    other: "{count} ተጨማሪ አሳይ",
  },
  "wallet.activity.show_more_a11y": {
    one: "{count} ተጨማሪ ክፍያ አሳይ",
    other: "{count} ተጨማሪ ክፍያዎች አሳይ",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ሰከንድ",
    other: "{count} ሰከንድ",
  },
  "settings.general.retention_days": {
    one: "{count} ቀን",
    other: "{count} ቀናት",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "ከ{max} ውስጥ {count} ተጨምሯል",
    other: "ከ{max} ውስጥ {count} ተጨምሯል",
  },
  "settings.network.relay_limit": {
    one: "{count} አስተላላፊ መጨመር ትችላለህ። ሌላ ለመጨመር እሱን አስወግድ።",
    other: "{count} አስተላላፊዎችን መጨመር ትችላለህ። ሌላ ለመጨመር አንዱን አስወግድ።",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} የሬዲዮ አገናኝ ክፍት ነው",
    other: "{count} የሬዲዮ አገናኞች ክፍት ናቸው",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} ዝውውር",
    other: "{count} ዝውውሮች",
  },
  "transfer.badge.a11y": {
    one: "{label}፣ {count} በመቶ። ውይይቱን ክፈት።",
    other: "{label}፣ {count} በመቶ። ውይይቱን ክፈት።",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "በአቅራቢያህ አንድ ሰው",
    one: "በአቅራቢያህ {count} ሰው",
    other: "በአቅራቢያህ {count} ሰዎች",
  },
};

export const am = { strings, plurals };

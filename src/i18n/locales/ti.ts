// ti: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ንድሕሪት",
  "common.close": "ዕጸው",
  "common.cancel": "ሰርዝ",
  "common.ok": "ሕራይ",
  "common.done": "ተዛዚሙ",
  "common.continue": "ቀጽል",
  "common.try_again": "ዳግማይ ፈትን",
  "common.camera_failed": "ካሜራ ክኽፈት ኣይከኣለን",
  "common.add": "ወስኽ",
  "common.remove": "ኣልግስ",
  "common.delete": "ደምስስ",
  "common.copy": "ቅዳሕ",
  "common.copied": "ተቐዲሑ",
  "common.share": "ኣካፍል",
  "common.settings": "ቅጥዕታት",
  "common.on": "በሪሁ",
  "common.off": "ጠፊኡ",

  // ---- Dates ----
  "format.today": "ሎሚ",
  "format.yesterday": "ትማሊ",
  "format.just_now": "ሕጂ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ዕላላት",
  "nav.tab.mesh": "መርበብ",
  "nav.tab.wallet": "ቦርሳ",
  "nav.tab.profile": "ንስኹም",
  "a11y.tab.new_peers": "{label}፣ ሓድሽ ሰብ ኣብ ቀረባ",
  "nav.notifications": "መፍለጢታት",
  "chat.subtab.channels": "ቻነላት",
  "chat.subtab.direct": "ቀጥታዊ",
  "chat.subtab.dms": "ቀጥታዊ መልእኽትታት",
  "chat.search.placeholder": "ዕላላት ድለ…",
  "chat.search.a11y": "ዕላላትን መልእኽትታትን ድለ",
  "chat.search.close": "ምድላይ ዕጸው",
  "chat.search.clear": "ምድላይ ኣጽሪ",
  "chat.filter.a11y": "ዕላላት ኣጻሪ",
  "chat.filter.all": "ኩሉ",
  "chat.filter.unread": "ዘይተነበ",
  "chat.filter.groups": "ጉጅለታት",
  "chat.filter.verified": "ዝተረጋገጸ",
  "chat.filter.nearby": "ኣብ ቀረባ",
  "chat.filter.private": "ብሕታዊ",
  "chat.filter.none": "ምስዚ መጻረዪ ዝሰማማዕ ዕላል የለን",
  "mesh.view.radar": "ትርኢት ራዳር",
  "mesh.view.list": "ትርኢት ዝርዝር",
  "mesh.view.radar_short": "ራዳር",
  "mesh.view.list_short": "ዝርዝር",

  // ---- Legal document names ----
  "legal.last_updated": "መወዳእታ ዝተሓደሰሉ: {date}",
  "legal.terms": "ውዕል ኣጠቓቕማ",
  "legal.privacy": "ፖሊሲ ብሕትውና",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ብሕታዊ ምርኻብ ብመገዲ መርበብ",
  "onboarding.welcome.cta": "ጀምር",
  "onboarding.welcome.cta_hint": "ንምቕጻል ምስቲ ኣብ ታሕቲ ዘሎ ውዕል ተሰማምዑ",
  "onboarding.welcome.consent_a11y": "ምስ ውዕል ኣጠቓቕማን ፖሊሲ ብሕትውናን ተሰማማዕ",
  "onboarding.welcome.open_terms": "ውዕል ኣጠቓቕማ ክፈት",
  "onboarding.welcome.open_privacy": "ፖሊሲ ብሕትውና ክፈት",
  "onboarding.welcome.consent":
    "ኣብ «{cta}» ብምጥዋቕ፣ ምስ ናትና {terms} ከምኡውን {privacy} ትሰማምዑ።",
  "onboarding.welcome.transfer": "ካብ ካልእ ስልኪ ኣሰጋግር",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "መንነትኩም ይፍጠር ኣሎ",
  "onboarding.identity.body":
    "ናይ ምስጠራ መፍትሕታትኩም ኣብዚ መሳርሒ ይፍጠሩ ኣለዉ።\nናብ ዝኾነ ቦታ ዝስደድ የለን።",
  "onboarding.identity.failed_heading": "መፍትሕታትኩም ክፍጠሩ ኣይከኣሉን",
  "onboarding.identity.failed_body":
    "እዚ መሳርሒ Airhop ነቶም መፍትሕታት ብውሑስ መገዲ ክዕቅቦም ኣይፈቐደሉን። ዳግማይ ፈትኑ፣ ወይ ስልክኹም ዳግማይ ጀምሩ እሞ Airhop ደጊምኩም ክፈቱ።",
  "onboarding.identity.steps_list_a11y":
    "መስርሕ: {first}። {second}። {third}። {fourth}።",
  "onboarding.identity.step.x25519": "ቋሚ ጽምዲ መፍትሕታት X25519 ይፍጠር ኣሎ",
  "onboarding.identity.step.ed25519": "ናይ ክታም ጽምዲ መፍትሕታት Ed25519 ይፍጠር ኣሎ",
  "onboarding.identity.step.keychain":
    "መፍትሕታት ኣብ መኽዘን መፍትሕታት ናይቲ መሳርሒ ይዕቀቡ ኣለዉ",
  "onboarding.identity.step.peer_id": "መለለዪ ኣቻ ይውጻእ ኣሎ",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "ኣብ መርበብ ዘሎ ስምኩም",
  "onboarding.username.peer_id": "መለለዪ ኣቻ",
  "onboarding.username.card_full_a11y":
    "ኣብ መርበብ ዘሎ ስምኩም {username} እዩ። መለለዪ ኣቻ {peerID}። ኣልጎሪዝም: {algorithm}። መኽዘን: {storage}። ዘድሊ ሕሳብ: {account}።",
  "onboarding.username.explanation":
    "እዚ ስም ተጠቃሚ ካብ ህዝባዊ መፍትሕኩም ብዘይለዋወጥ ኣገባብ ዝወጸ እዩ። መለለዪ ኣቻኹም ኣብ ዝርኢ ኩሉ መሳርሒ እቲ ስም ሓደ እዩ።",
  "onboarding.username.cta": "ናብ Airhop እቶ",
  "onboarding.username.prop.algorithm": "ኣልጎሪዝም",
  "onboarding.username.prop.storage": "መኽዘን",
  "onboarding.username.prop.storage_value": "መኽዘን መፍትሕታት ናይቲ መሳርሒ ጥራይ",
  "onboarding.username.prop.account": "ዘድሊ ሕሳብ",
  "onboarding.username.prop.account_value": "የለን",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "ካብ ካልእ ስልኪ ምስግጋር",
  "onboarding.transfer.preparing": "ይዳሎ ኣሎ",
  "onboarding.transfer.scan_heading": "ነዚ ኮድ ብኣረጊት ስልክኹም ኣንብብዎ",
  "onboarding.transfer.step_open": "Airhop ኣብ ኣረጊት ስልክኹም ክፈቱ",
  "onboarding.transfer.step_go": "ናብ ገጽ «{tab}» ኪዱ፣ ድሕሪኡ «{row}»",
  "onboarding.transfer.step_scan": "ናብዚ ኮድ ኣቕንዕዎ",
  "onboarding.transfer.network_note":
    "ክልቲኡ ስልክታት ሓደ Wi-Fi ወይ ሆትስፖት የድልዮም። ዋላ ሓንቲ ብኢንተርነት ኣይሓልፍን።",
  "onboarding.transfer.qr_a11y": "ኮድ ምስግጋር። ኣብ ኣረጊት ስልክኹም ብመገዲ Airhop ኣንብብዎ።",
  "onboarding.transfer.offline_title": "ምስ Wi-Fi ምትእስሳር",
  "onboarding.transfer.offline_body":
    "ክልቲኡ ስልክታት ኣብ ሓደ Wi-Fi ኣራኽብዎም፣ ወይ ኣብ ሓደ ስልኪ ሆትስፖት ኣብሪህኩም ካብቲ ካልእ ተራኸብዎ። ኢንተርነት ኣየድልን።",
  "onboarding.transfer.incoming": "{name} ይሰጋገር ኣሎ",
  "onboarding.transfer.confirm_title": "ኣረጊት ስልክኹም ርኣዩ",
  "onboarding.transfer.confirm_body":
    "ኣረጊት ስልክኹም እዞም ሓደ ዓይነት ቃላት ከርኢ ኣለዎ። ዝተፈለየ ቃላት እንተ ኣርእዩ፣ ወይ ዋላ ሓደ እንተ ዘየርኣየ፣ ሰርዙ።",
  "onboarding.transfer.confirm_cta": "ይሰማምዑ",
  "onboarding.transfer.waiting_old": "ኣብ ኣረጊት ስልክኹም «{action}» ጠውቑ",
  "onboarding.transfer.receiving": "ይቕበል ኣሎ {percent}%",
  "onboarding.transfer.saving": "ኣብዚ ስልኪ ይዕቀብ ኣሎ",
  "onboarding.transfer.releasing": "ኣብ ኣረጊት ስልክኹም ይዛዘም ኣሎ",
  "onboarding.transfer.keep_open": "ክሳብ እዚ ዝዛዘም ክልቲኡ ስልክታት ክፉታት ግደፍዎም።",
  "onboarding.transfer.check_title": "ኣረጊት ስልክኹም ርኣዩ",
  "onboarding.transfer.check_body":
    "ኩሉ ኣብዚ ስልኪ ኣሎ። ቅድሚ ምቕጻልኩም፣ ኣረጊት ስልክኹም ከም ዝተጸርገ ከም ዝሕብር ኣረጋግጹ፣ ወይ ኣብኡ «እዚ ስልኪ ጽረግ» ምረጹ።",
  "onboarding.transfer.failed_title": "ምስግጋር ኣይተዛዘመን",
  "onboarding.transfer.failed_canceled":
    "ምስግጋር ኣብ ኣረጊት ስልክኹም ተሰሪዙ። ኣብዚ ዋላ ሓንቲ ኣይተዓቀበን።",
  "onboarding.transfer.failed_interrupted": "ምትእስሳር ተቋሪጹ። ኣብዚ ዋላ ሓንቲ ኣይተዓቀበን።",
  "onboarding.transfer.failed_storage":
    "እዚ ስልኪ ዝበጽሖ ክዕቅብ ስለ ዘይከኣለ፣ ዋላ ሓንቲ ኣይተዓቀበን።",
  "onboarding.transfer.failed_incompatible":
    "ኣረጊት ስልክኹም ሓድሽ ሕታም Airhop ይጥቀም ኣሎ። ነዚ ስልኪ ኣሐድስዎ፣ ድሕሪኡ ዳግማይ ፈትኑ።",
  "onboarding.transfer.failed_unavailable":
    "እዚ ስልኪ ናይ ከባቢ ኔትዎርክ ምትእስሳር ክኸፍት ኣይክእልን።",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "እንቋዕ ናብ Airhop ብደሓን መጻእኩም!",
  "onboarding.hello.p1":
    "Airhop ኣብ ልዕሊ bitchat ዝተሃንጸ፣ ናጻን ክፉት ምንጭን ዝኾነ ጎድናዊ ፕሮጀክት እዩ። ምስ ፕሮጀክት bitchat ዝተኣሳሰረ ወይ ብኡ ዝተደገፈ ኣይኮነን፣ ናይ ዝኾነ ዘሎ ኣፕ ወይ ኣገልግሎት ምምሳል እውን ኣይኮነን፤ ኣነ ክሰርሖን ምስ ማሕበረሰብ ከካፍሎን ዝሕጐሰሉ ነገር ጥራይ እዩ።",
  "onboarding.hello.p2":
    "እዚ ኣብ iOS ከምኡውን Android ናይ መጀመርታ ዝርጋሐ እዩ፣ ስለዚ ምስ ኣዕሩኽተይ እኳ እንተ ፈተንክዎ፣ ገለ ጌጋታት ክገጥመኩም ይኽእል እዩ። እንተ ገጢሙኩም፣ ወይ ሓሳብ ንሓድሽ ተኽእሎ እንተ ሃልዩኩም፣ ካባኹም ክሰምዕ ደስ ይብለኒ። ኣብ {github} ጸብጻብ ጸገም ክፈቱ ወይ ናብ {email} ኢመይል ስደዱለይ።",
  "onboarding.hello.p3":
    "Airhop ጠቓሚ እንተ ኾይኑኩም፣ ኣብ {github} ኮኾብ ወይ ኣብ {store} ገምጋም ምሕዳግ ሕሰቡሉ። ብዙሓት ሰባት ነዚ ፕሮጀክት ክፈልጥዎ ይሕግዝ። ስለ ዝፈተንኩምዎ የቐንየለይ!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ቅድሚ ስልክኹም ምሕታቱ",
  "onboarding.primer.lede": "ነፍሲ ወከፍ ፍቓድ እንታይ ከም ዝገብርን እንታይ ከም ዘይገብርን እንሆ።",
  "onboarding.primer.bluetooth.title": "ብሉቱዝ",
  "onboarding.primer.bluetooth.body":
    "ኣብ ቀረባ ዘለዉ መሳርሒታት ይረክብን ኣብ መንጎኦም መልእኽትታት የመሓላልፍን። እዚ ነቲ መርበብ ይፈጥር፣ ብዘይ ምትእስሳር ኢንተርነት ድማ ይሰርሕ።",
  "onboarding.primer.location.title": "ኣቀማምጣ",
  "onboarding.primer.location.body":
    "ካብ ጎደና ክሳብ ክልል፣ ናብ ቻነላት ናይ ቀረባ ቦታታት የእትወኩም። Airhop ፈጺሙ ኣይከታተለኩምን፣ ልክዕ ኣቀማምጣኹም ድማ ካብ መሳርሒኹም ፈጺሙ ኣይወጽእን።",
  "onboarding.primer.notifications.title": "መፍለጢታት",
  "onboarding.primer.notifications.body":
    "ኣፕ ዕጹው ኣብ ዝኾነሉ እውን ብዛዕባ ሓደስቲ መልእኽትታት መፍለጢ ተቐበሉ። መፍለጢታት ብዘይ ተሳትፎ ሰርቨር ኣብ መሳርሒኹም ይፍጠሩ።",
  "onboarding.primer.footnote":
    "«ኣይፋል» ክትብሉ ትኽእሉ ኢኹም። መልእኽትታት ሕጂ እውን ብኢንተርነት ይጓዓዙ፣ ድሕሪ ሕጂ ድማ ኣብ ቅጥዕታት ሓሳብኩም ክትቕይሩ ትኽእሉ ኢኹም።",
  "onboarding.primer.cta_a11y": "ናብ ሕቶታት ፍቓድ ቀጽል",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ፍቓድ ብሉቱዝ",
  "permission.bluetooth.purpose": "ብመገዲ መርበብ ኣብ ቀረባ ዘለዉ መሳርሒታት ምርካብ",
  "permission.location.label": "ፍቓድ ኣቀማምጣ",
  "permission.location.purpose": "ካብ ርሕቀት ብሉቱዝ ወጻኢ ዘለዉ ቻነላት ቦታ ምብጻሕ",
  "permission.open_settings": "ቅጥዕታት ክፈት",
  "permission.not_now": "ሕጂ ኣይኮነን",
  "permission.blocked_title": "{label} ጠፊኡ ኣሎ",
  "permission.blocked_body": "{purpose} ንምኽኣል፣ ኣብ ቅጥዕታት ኣብርህዎ።",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "ገለ ጌጋ ተፈጢሩ",
  "error.boundary.body": "Airhop ዘይተጸበዮ ጸገም ስለ ዘጋጠሞ፣ ነቲ የርእዮ ዝነበረ ደው ከብሎ ተገዲዱ።",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "መፍትሕታትኩም ክኽፈቱ ኣይከኣሉን",
  "launch.keys_unreadable_body":
    "ስልክኹም መፍትሕታት ናይ Airhop ኣይከፈተን። ቁልፊ ስልክኹም ክፈትዎ፣ ድሕሪኡ ዳግማይ ፈትኑ።",
  "launch.start_over": "ጽረግ እሞ ሓድሽ ጀምር",
  "launch.start_over_confirm_title": "እዚ ስልኪ ይጽረግ?",
  "launch.start_over_confirm_body":
    "ኣብዚ ስልኪ ዘሎ መንነትኩም፣ መልእኽትታትኩም፣ ርክባትኩምን ቦርሳኹምን ይድምሰሱ፣ ከም ሓድሽ ሰብ ድማ ዳግማይ ትጅምሩ። እዚ ክምለስ ኣይክእልን እዩ።",

  // ---- App lock ----
  "lock.title": "Airhop ተቖሊፉ ኣሎ",
  "lock.body": "ብቁልፊ ስክሪን ስልክኹም ክፈትዎ።",
  "lock.unlock": "ክፈት",
  "lock.auth_prompt": "Airhop ንምኽፋት፣ ንስኹም ምዃንኩም ኣርእዩ",

  // ---- Chats: channel list ----
  "chat.channels.default": "መበገሲ ቻነላት",
  "chat.channels.yours": "ቻነላትኩም",
  "chat.channels.none": "ገና ቻነል የለን",
  "chat.channels.none_hint": "ንምጽንባር ወይ ሓድሽ ንምፍጣር ኣብ ላዕሊ {plus} ጠውቑ።",
  "chat.channels.none_desc":
    "ገና ቻነል የለን። ንምጽንባር ወይ ሓድሽ ንምፍጣር ኣብ ርእሲ ዘሎ መጥወቒ ምውሳኽ ተጠቐሙ።",
  "chat.channels.show_fewer": "ውሑዳት መበገሲ ቻነላት ኣርኢ",
  "chat.channels.show_less": "ውሑድ ኣርኢ",
  "chat.channels.info": "ሓበሬታ ቻነል",
  "chat.channels.pin": "ቻነል ኣብ ላዕሊ ኣጽንሕ",
  "chat.channels.unpin": "ቻነል ካብ ላዕሊ ኣውርድ",
  "chat.channels.mute": "ቻነል ኣህድእ",
  "chat.channels.unmute": "ድምጺ ቻነል ኣምልስ",
  "chat.channels.leave": "ካብ ቻነል ውጻእ",
  "chat.channels.leave_confirm": "ውጻእ",
  "chat.channels.clear_body":
    "ኣብ {name} ዘለዉ ኩሎም መልእኽትታት ይደምሰሱ? እዚ ክምለስ ኣይክእልን እዩ።",
  "chat.channels.leave_body":
    "ካብ {name} ትወጹ? መልእኽትታቱ ምቕባል ከተቋርጹ ኢኹም፣ ታሪኹ ድማ ካብዚ መሳርሒ ይእለ።",
  "chat.channels.more_options": "ተወሳኺ ኣማራጺታት ናይ {name}",
  "chat.channels.row_hint": "ንተወሳኺ ኣማራጺታት ክልተ ሳዕ ጠውቑ እሞ ሓዝዎ",
  "chat.channels.teleported_tag": "{level}  ·  ካብ ርሑቕ",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ዕላል ኣጽሪ",
  "chat.dm.remove_contact": "ርክብ ኣልግስ",
  "chat.dm.block": "ነዚ ሰብ ኣግድ",
  "chat.dm.block_confirm": "ኣግድ",
  "chat.dm.delete": "ዕላል ደምስስ",
  "chat.dm.delete_body":
    "እዚ ነቲ ዕላል ካብ ዝርዝርኩም የልግሶ፣ መልእኽትታቱ ድማ ይድምስስ። እቲ ርክብ ይዕቀብ፣ ካብኦም ዝመጽእ ሓድሽ መልእኽቲ ድማ ሓድሽ ዕላል ይጅምር።",
  "chat.dm.in_range": "ኣብ ውሽጢ ርሕቀት",
  "chat.dm.row_hint": "ንተወሳኺ ኣማራጺታት ክልተ ሳዕ ጠውቑ እሞ ሓዝዎ",
  "chat.dm.none": "ቀጥታዊ መልእኽቲ የለን",
  "chat.dm.none_desc":
    "ናብ ገጽ «መርበብ» ኪዱ እሞ ዝተመስጠረ ቀጥታዊ መልእኽቲ ንምጅማር ኣብ ሓደ ሰብ ጠውቑ።",
  "chat.dm.contact_info": "ሓበሬታ ርክብ",
  "chat.group.info": "ሓበሬታ ጉጅለ",
  "chat.dm.pin": "ዕላል ኣብ ላዕሊ ኣጽንሕ",
  "chat.dm.unpin": "ዕላል ካብ ላዕሊ ኣውርድ",
  "chat.dm.mute": "ዕላል ኣህድእ",
  "chat.dm.unmute": "ድምጺ ዕላል ኣምልስ",
  "chat.dm.clear_body": "ምስ {name} ዘለዉ ኩሎም መልእኽትታት ይደምሰሱ? እዚ ክምለስ ኣይክእልን እዩ።",
  "chat.dm.remove_contact_body":
    "ርክብ {name} ይእለ? እዚ ነቲ ዕላል ይድምስስ፣ ነቲ ርክብ ድማ ይርስዕ። ደጊሞም መልእኽቲ እንተ ሰዲዶም ሕጂ እውን ክረኽቡኹም ይኽእሉ እዮም።",
  "chat.dm.block_body":
    "{name} ይኣገዱ? ኣብ ቀረባ እንተ ሃለዉ እውን፣ ኣብ ገጽ «መርበብ» ኣይክትርእይዎምን፣ ካብኦም ድማ መልእኽቲ ኣይክትቕበሉን ኢኹም።",
  "chat.dm.more_options": "ተወሳኺ ኣማራጺታት ናይ {name}",
  "chat.dm.remove_contact_short": "ርክብ ኣልግስ",
  "chat.dm.block_short": "ርክብ ኣግድ",
  "chat.dm.signing_key_refused":
    "ሓደ ሰብ ብስም {name} ዝተፈለየ መፍትሕ ኣቕሪቡ፣ Airhop ድማ ነጺግዎ። እዚ ዕላል ነቲ ቀደም ዝነበሮ መፍትሕ ሒዙ ይቕጽል።",
  "chat.dm.delete_short": "ዕላል ደምስስ",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "መልእኽትታት ኣጽሪ",
  "chat.clear_confirm": "ኣጽሪ",
  "chat.group_badge": "ጉጅለ",
  "chat.more": "ተወሳኺ",
  "chat.no_messages": "ገና መልእኽቲ የለን",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ንድፊ: {draft}",
  "chat.presence.nearby_none": "ኣብ ቀረባ ሰብ የለን",
  "chat.presence.active_none": "ንጡፍ ሰብ የለን",
  "chat.you": "ንስኹም",
  "chat.a11y.channel": "ቻነል {name}",
  "chat.a11y.group": "ጉጅለ {name}",
  "chat.a11y.muted": "ዝሃድአ",
  "chat.a11y.pinned": "ኣብ ላዕሊ ዝጸንሐ",
  "chat.pin_limit": "ክሳብ {max} ዕላላት ኣብ ላዕሊ ከተጽንሑ ትኽእሉ",
  "chat.pin_limit_body": "ቦታ ንምርካብ ሓደ ካብ ላዕሊ ኣውርዱ።",

  // ---- Chats: start something new ----
  "chat.new.title": "ሓድሽ ምጅማር",
  "chat.new.channel": "ብሕታዊ ቻነል ፍጠር",
  "chat.new.channel_label": "ብሕታዊ ቻነል",
  "chat.new.channel_desc":
    "ሊንክ ዘለዎ ዝኾነ ሰብ ክጽንበሮ ዝኽእል ክፍሊ። ሓደ ፍጠሩ፣ ወይ ብዝተሰደደልኩም ሊንክ ተጸንበሩ።",
  "chat.new.group": "ብሕታዊ ጉጅለ ፍጠር",
  "chat.new.group_label": "ብሕታዊ ጉጅለ",
  "chat.new.group_desc":
    "ፍሉያት ሰባት ምረጹ። ክሳብ 64። ብብሉቱዝ፣ ኢንተርነት ኣብ ዝሰርሓሉ እዋን ድማ ብኢንተርነት።",
  "chat.new.place": "ብመገዲ geohash ናብ ሓደ ቦታ ኪድ",
  "chat.new.place_label": "ናብ ሓደ ቦታ ኪድ",
  "chat.new.place_desc": "ብመገዲ geohash ኣብ ዝኾነ ቦታ ቻነል ቦታ ክፈቱ።",
  "chat.new.reach": "ሽፋን",
  "chat.new.reach_internet": "ኣባላት ብብሉቱዝን ብኢንተርነትን ይበጽሕ።",
  "chat.new.reach_mesh": "ኣብ ውሽጢ ርሕቀት ብሉቱዝ ይሰርሕ፣ ብኢንተርነት ኣይሰርሕን።",
  "chat.new.reach_internet_desc":
    "ኣባላት ብኢንተርነት እውን ይበጽሕ። ሪለያት እቲ ቻነል ንጡፍ ምዃኑ ክርእዩ ይኽእሉ፣ መልእኽትታቱ ወይ ኣብኡ ዘለዉ ሰባት ግን ፈጺሞም ኣይርእዩን።",
  "chat.new.reach_mesh_desc":
    "ኣብ ከባብያዊ መርበብ ይጸንሕ። ኣዝዩ ብሕታዊ፣ ካብ ርሕቀት ብሉቱዝ ዝወጽእ የለን።",
  "chat.new.join_link": "ብሊንክ ዕድመ ናብ ብሕታዊ ቻነል ተጸንበር",
  "chat.new.back_to_chooser": "ናብ መምረጺ ተመለስ",
  "chat.new.create_channel": "ቻነል ፍጠር",
  "chat.new.name_required": "መጀመርታ ስም ቻነል ኣእትዉ",
  "chat.new.name_taken": "እቲ ስም ድሮ ተታሒዙ ኣሎ",
  "chat.new.create": "ፍጠር",
  "chat.new.e2ee": "ካብ ጫፍ ክሳብ ጫፍ ዝተመስጠረ። ነቶም መልእኽትታት ኣባላት ጥራይ እዮም ከንብብዎም ዝኽእሉ።",
  "chat.new.invite_only":
    "ብዕድመ ጥራይ። ሊንክ ዘካፈልኩምዎ ዝኾነ ሰብ ክጽንበር ይኽእል። ካብ ኩሎም ካልኦት፣ ኣብ ቀረባ ዘለዉ ሰባት እውን፣ ሕቡእ ይጸንሕ።",
  "chat.new.name_exists": "እዚ ስም ዘለዎ ቻነል ድሮ ኣሎ።",
  "chat.new.reach_bluetooth_chip": "ብሉቱዝ ጥራይ",
  "chat.new.reach_internet_chip": "ብሉቱዝ + ኢንተርነት",
  "chat.new.have_link": "ብሊንክ ዕድመ ተጸንበር",

  // ---- Chats: join by link ----
  "chat.join.title": "ብሊንክ ምጽንባር",
  "chat.join.not_airhop": "እዚ ናይ Airhop ሊንክ ኣይኮነን።",
  "chat.join.reach_internet": "ኣባላት ብብሉቱዝን ብኢንተርነትን ይበጽሕ።",
  "chat.join.reach_mesh": "ኣብ ውሽጢ ርሕቀት ብሉቱዝ ይጸንሕ።",
  "chat.join.contact_card": "ኮድ ርክብ። ናብ ርክባትኩም ይውስኾም፣ ነቲ ዕላል ድማ ይኸፍት።",
  "chat.join.unverified": "እቲ ሊንክ ክረጋገጽ ኣይከኣለን",
  "chat.join.unverified_body":
    "እቲ ኮድ ርክብ ምስ ናይ ገዛእ ርእሱ መፍትሕታት ስለ ዘይሰማማዕ ኣይተወሰኸን። ሓድሽ ክሰዱልኩም ሕተትዎም።",
  "chat.join.paste": "ካብ ክሊፕቦርድ ለጥፍ",
  "chat.join.join": "ተጸንበር",
  "chat.join.public_channel": "ህዝባዊ ቻነል {name}። ኣብ ቀረባ ዘሎ ዝኾነ ሰብ ከንብቦ ይኽእል።",
  "chat.join.private_channel": "ብሕታዊ ቻነል {name}። {reach}",
  "chat.join.dm_with": "ቀጥታዊ መልእኽቲ ምስ {name}።",
  "chat.join.joined_as": "ከም {name} ተጸንቢርኩም",
  "chat.join.name_clash_body":
    "ድሮ ኣብ ካልእ {name} ኣለኹም። ኣስማት ቻነል ስያመታት ጥራይ ስለ ዝኾኑ፣ እዚ ዕድመ ናይ ገዛእ ርእሱ ቻነል ከፊቱ፣ እቲ ዝነበርኩምዎ ድማ ኣይተተንከፈን።",
  "chat.join.paste_hint":
    "ናይ Airhop ሊንክ ኣብ መጀመርታኡ airhop:// ኣለዎ። ኣብዚ ሓደ ለጥፉ፣ ወይ እቲ ዝጠወቕኩምዎ ሊንክ ዝመልኦ ኣረጋግጹ።",
  "chat.join.key_note":
    "ዕድመ ብሕታዊ ቻነል ነቲ መፍትሕ ሒዙ ስለ ዝመጽእ፣ ምጽንባር ቅጽበታዊ እዩ፣ ካብ ካልእ ሰብ ድማ ዝሕተት የለን።",
  "chat.join.offline_note":
    "ብዘይ ኢንተርነት ይሰርሕ። እቲ ሊንክ ኣብዚ መሳርሒ ይንበብ፣ እቲ ቻነል ድማ ፈጣሪኡ ብዘዳለዎ መገዲ ይበጽሕ።",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "እቲ ክፋል ካርታ ክኽፈት ኣይከኣለን። ድሕሪ ቁሩብ ዳግማይ ፈትኑ።",
  "chat.jump.title": "ናብ ቦታ ምኻድ",
  "chat.jump.globe": "ኣብ ግሎብ ምረጽ",
  "chat.jump.globe_note": "ናብ ዝኾነ ቦታ ኣዙሩ። ብዘይ ኢንተርነት ይሰርሕ።",
  "chat.jump.saved": "ዝተዓቀቡ ቦታታት",
  "chat.jump.nearby": "ኣብ ቀረባ",
  "chat.jump.anywhere": "ኣብ ዝኾነ ቦታ፣ ኣብ ዘይሃለኹምሉ ቦታ እውን፣ ህዝባዊ ቻነል ቦታ ክፈቱ።",
  "chat.jump.geohash_note":
    "geohash ናይቲ ቦታ ኣእትዉ። ኣቀማምጣኡ ኣብቲ ክፋል ካርታ ዝወድቕ ኩሉ ሰብ ነቲ ቻነል ይካፈሎ።",
  "chat.jump.teleport_note": "ኣብ ቀረባ ዘይኮነስ ካብ ርሑቕ ኢኹም ትረኣዩ። ብኢንተርነት ጥራይ ይበጽሕ።",
  "chat.jump.level_cell": "ክፋል {level}",
  "chat.jump.already_here": "ድሮ ኣብዚ ኣለኹም። «ኪድ» ቻነል {name} ናትኩም ይኸፍት።",
  "chat.jump.dir.n": "ሰ",
  "chat.jump.dir.ne": "ሰምብ",
  "chat.jump.dir.e": "ምብ",
  "chat.jump.dir.se": "ደምብ",
  "chat.jump.dir.s": "ደ",
  "chat.jump.dir.sw": "ደምዕ",
  "chat.jump.dir.w": "ምዕ",
  "chat.jump.dir.nw": "ሰምዕ",
  "chat.jump.open_n": "ኣብ ሰሜን ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_ne": "ኣብ ሰሜን ምብራቕ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_e": "ኣብ ምብራቕ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_se": "ኣብ ደቡብ ምብራቕ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_s": "ኣብ ደቡብ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_sw": "ኣብ ደቡብ ምዕራብ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_w": "ኣብ ምዕራብ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_nw": "ኣብ ሰሜን ምዕራብ ዘሎ ክፋል ካርታ ክፈት",
  "chat.jump.open_place": "{name} ክፈት",
  "chat.jump.remove_place": "{name} ካብ ዝተዓቀቡ ቦታታት ኣልግስ",
  "chat.jump.go": "ኪድ",
  "chat.jump.how": "geohash ንምርካብ: ቻነል ቦታ ክፈቱ > ኣብ ስሙ ጠውቑ > ካብኡ ቅድሕዎ።",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ንምዝዋር ስሓቡ · ንምቕራብ ቆንጥጡ · ንምትኳር ጠውቑ",
  "chat.globe.zoom_in": "ክፋል ካርታ ንምምራጽ ኣቕርቡ",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "ናብ {cell} ኪድ",
  "chat.globe.larger": "ዝዓበየ ክፋል",
  "chat.globe.smaller": "ዝነኣሰ ክፋል",
  "chat.globe.label": "ግሎብ፣ ኣብ {cell} ዝተማእከለ",
  "chat.globe.adjust": "ዓቐን ክፋል ካርታ ንምቕያር ናብ ላዕሊ ወይ ናብ ታሕቲ ስሓቡ",

  // ---- Chats: private groups ----
  "chat.group.unreachable": "ንኹሎም ኣባላት ክብጻሕ ኣይተኻእለን። ኣብ ቀረባ ኣብ ዘለዉሉ ዳግማይ ፈትኑ።",
  "chat.group.you_were_added": "ናብ {name} ተወሲኽኩም።",
  "chat.timer.you_set_1": "ዝበንኑ መልእኽትታት ናብ 1 መዓልቲ ኣቐሚጥኩም",
  "chat.timer.you_set_7": "ዝበንኑ መልእኽትታት ናብ 7 መዓልታት ኣቐሚጥኩም",
  "chat.timer.you_set_30": "ዝበንኑ መልእኽትታት ናብ 30 መዓልታት ኣቐሚጥኩም",
  "chat.timer.you_off": "ዝበንኑ መልእኽትታት ኣጥፊእኩም",
  "chat.timer.you_set_local_1": "ኣብዚ ስልኪ ዝበንኑ መልእኽትታት ናብ 1 መዓልቲ ኣቐሚጥኩም",
  "chat.timer.you_set_local_7": "ኣብዚ ስልኪ ዝበንኑ መልእኽትታት ናብ 7 መዓልታት ኣቐሚጥኩም",
  "chat.timer.you_set_local_30": "ኣብዚ ስልኪ ዝበንኑ መልእኽትታት ናብ 30 መዓልታት ኣቐሚጥኩም",
  "chat.timer.you_off_local": "ኣብዚ ስልኪ ዝበንኑ መልእኽትታት ኣጥፊእኩም",
  "chat.timer.peer_set_1": "{name} ዝበንኑ መልእኽትታት ናብ 1 መዓልቲ ኣቐሚጦም",
  "chat.timer.peer_set_7": "{name} ዝበንኑ መልእኽትታት ናብ 7 መዓልታት ኣቐሚጦም",
  "chat.timer.peer_set_30": "{name} ዝበንኑ መልእኽትታት ናብ 30 መዓልታት ኣቐሚጦም",
  "chat.timer.peer_off": "{name} ዝበንኑ መልእኽትታት ኣጥፊኦም",
  "chat.timer.sheet_shared":
    "ካብ ሕጂ ንደሓር ንዝስደዱ መልእኽትታት፣ ኣብ ክልቲኡ ስልክታት። ነፍሲ ወከፍ መልእኽቲ ኣብ ስልኪ ሰዳዲ ካብ ዝተሰደደሉ፣ ኣብቲ ካልእ ስልኪ ድማ ንመጀመርታ ካብ ዝተንበበሉ እዋን ጀሚሩ ግዜኡ ይጎድል። ስክሪንሾት ምውሳድ ክዕገት ኣይክእልን እዩ።",
  "chat.timer.sheet_pending":
    "ኣብዚ ስልኪ ተቐሚጡ። ኣብ ዝቕጽል እትራኸቡሉ እዋን ናብ {name} ይበጽሕ፣ ድሕሪኡ ኣብ ክልቲኡ ስልክታት ይሰርሕ።",
  "chat.timer.sheet_bitchat": "ኣብዚ ስልኪ ጥራይ። ኣፕ ናይ {name} ሓባራዊ ቆጻሪ ግዜ ኣይድግፍን።",
  "chat.timer.sheet_local":
    "ንሕጂ ኣብዚ ስልኪ ጥራይ። ኣፕ ናይ {name} ሓባራዊ ቆጻሪ ግዜ እንተ ደጊፉ፣ ኣብ ዝቕጽል እትራኸቡሉ እዋን ይበጽሖም።",
  "chat.group.invited": "ናብ {name} ተዓዲምኩም።",
  "chat.group.invited_you": "ናብ {name} ዓዲሞምኹም",
  "chat.group.decline": "ኣብይ",
  "chat.group.decline_title": "ዕድመ ናይ {name} ትኣብዩ?",
  "chat.group.decline_body":
    "{name} ኣብ ርክባትኩም የለዉን። ንዓኦም እውን እንተ ኣገድኩም፣ ካብኦም ደጊም ዕድመ ወይ መልእኽቲ ኣይክትቕበሉን ኢኹም።",
  "chat.group.decline_block": "ኣብይ እሞ ኣግድ",
  "chat.group.you_were_removed":
    "ካብ {name} ተኣሊኹም። ኣብዚ ደጊም መልእኽቲ ከተንብቡ ወይ ክትሰዱ ኣይትኽእሉን ኢኹም።",
  "chat.group.removed_you": "ካብ {name} ኣልጊሶምኹም",
  "chat.group.add_failed": "ክውሰኹ ኣይከኣሉን",
  "chat.group.add_failed_body":
    "ዝተቐየረ የለን። ወይ ሕጂ ክብጽሑ ኣይክእሉን፣ ወይ እቲ ጉጅለ 64 ኣባላት መሊኡ ኣሎ፣ ወይ ድማ ንስኹም ፈጣሪኡ ኣይኮንኩምን።",
  "chat.group.remove_failed": "ክእለዩ ኣይከኣሉን",
  "chat.group.remove_failed_body":
    "ዝተቐየረ የለን። ኣባላት ጉጅለ ክቕይር ዝኽእል እቲ ጉጅለ ዝፈጠረ ሰብ ጥራይ እዩ።",
  "chat.group.leave_creator_body":
    "ካብ {name} ትወጹ? ነዚ ጉጅለ ዝፈጠርኩምዎ ንስኹም ኢኹም፣ ኣባላት ክውስኽ ወይ ከልግስ ዝኽእል ድማ ፈጣሪኡ ጥራይ ስለ ዝኾነ፣ ድሕሪ ምውጻእኩም ዋላ ሓደ ክገብሮ ኣይክእልን እዩ። ታሪኹ ካብዚ መሳርሒ ይእለ።",
  "chat.group.e2ee":
    "ካብ ጫፍ ክሳብ ጫፍ ዝተመስጠረ። ነቶም መልእኽትታት ኣባላት ጥራይ እዮም ከንብብዎም ዝኽእሉ።",
  "chat.group.cap":
    "ክሳብ 64 ሰባት፣ ብንስኹም ዝተመርጹ። ሊንክ ዕድመ የለን፣ ስለዚ ዝኾነ ሰብ ሊንክ ስለ ዝተመሓላለፈሉ ጥራይ ክጽንበር ኣይክእልን።",
  "chat.group.reach":
    "ኣብ ውሽጢ ርሕቀት ብሉቱዝ ዘለዉ ኣባላት መልእኽትታት ብቐጥታ ይረኽቡ። እቶም ካልኦት ኢንተርነት ኣብ ዝሰርሓሉ እዋን ብኢንተርነት፣ ወይ ናብ ርሕቀት ምስ ተመለሱ ይረኽብዎም።",
  "chat.group.members_label": "ኣባላት",
  "chat.group.none_in_range":
    "ኣብ ውሽጢ ርሕቀት ዘሎ ሰብ የለን። ጉጅለ ኣብ እትፈጥሩሉ እዋን ኣባላት ኣብ ቀረባ ክህልዉ ኣለዎም።",
  "chat.group.create_title": "ጉጅለ ምፍጣር",
  "chat.group.name_placeholder": "ስም ጉጅለ",
  "chat.group.create": "ፍጠር",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ከባብያዊ መርበብ · ብሉቱዝ ጥራይ",
  "chat.scope.mesh_desc":
    "ኣብ ውሽጢ ርሕቀት ብሉቱዝ (ብግምት ካብ 10 ክሳብ 100 ሜትሮ) ዘለዉ መሳርሒታት ይበጽሕ። ኢንተርነት ኣየድልን። ንከባብያዊ ምውህሃድ ምቹእ።",
  "chat.scope.block": "ጎደና · ~100m",
  "chat.scope.block_desc":
    "ሽፋን ደረጃ ጎደና። መልእኽትታት ብኢንተርነት ብድልድል ስለ ዝራኸቡ፣ ካብ ርሕቀት ብሉቱዝ ወጻኢ ግን ኣብ ቀረባ ዘለዉ ሰባት ክሳተፉ ይኽእሉ።",
  "chat.scope.neighborhood": "ከባቢ · ~1km",
  "chat.scope.neighborhood_desc":
    "ሽፋን ደረጃ ከባቢ። ብሓገዝ ሪለያት ስለ ዝሰርሕ፣ ቀጥታዊ ምትእስሳር ብሉቱዝ እንተ ዘየለ እውን ኣብ መላእ እቲ ከባቢ ዘለዉ ሰባት ይብጽሑ።",
  "chat.scope.city": "ከተማ · ~10km",
  "chat.scope.city_desc":
    "ቻነል መላእ ከተማ። ኣብ መላእ እቲ ከተማ ዘለዉ ሰባት ንምብጻሕ ብቦታ ዝተመደቡ ሪለያት ኢንተርነት ይጥቀም።",
  "chat.scope.province": "ዞባ ወይ ክፍለ ሃገር · ~100km",
  "chat.scope.province_desc":
    "ሽፋን ደረጃ ዞባ። ኣብ ሓያሎ ሚእቲ ኪሎሜተር ንዝዝርጋሕ ዞባዊ ሽፋን ብኢንተርነት ብድልድል ይራኸብ።",
  "chat.scope.country": "ሃገር ወይ ክልል · ~1000km",
  "chat.scope.country_desc":
    "ሽፋን መላእ ሃገር። ኣብቲ ክልል ዘሎ ዝኾነ ተጠቃሚ Airhop ወይ bitchat ክጽንበርን መልእኽትታት ከንብብን ይኽእል።",
  "chat.transport.bluetooth": "ብሉቱዝ ጥራይ",
  "chat.transport.both": "ብሉቱዝ + ኢንተርነት",
  "chat.transport.internet": "ኢንተርነት ጥራይ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "ትእዛዝ /{cmd}: {hint}",
  "chat.cmd.hug_hint": "ውዑይ ሓቝፊ ስደድ",
  "chat.cmd.slap_hint": "ብዓቢ ዓሳ ጽፋዕ",
  "chat.cmd.emote_needs_target": "መን ምዃኑ ግለጹ፣ ንኣብነት /{command} @ስም",
  "chat.status.sending": "ይስደድ ኣሎ…",
  "chat.status.undo_send": "ምስዳድ ሰርዝ",
  "chat.status.undo": "ሰርዝ",
  "chat.status.sent": "ተሰዲዱ",
  "chat.status.received": "ተቐቢሉ",
  "chat.status.failed": "ኣይተዓወተን",
  "chat.status.canceled": "ተሰሪዙ",
  "chat.status.waiting": "ኣብ ምጽባይ",
  "chat.status.sending_short": "ምስዳድ",
  "chat.status.receiving": "ምቕባል",
  "chat.thread.not_available": "ኣብዚ ኣይርከብን",
  "chat.thread.relay_no_media":
    "መመሓላለፊ መሳርሒ መልእኽትታት ይስከም እምበር ተተሓሓዝቲ ወይ መልእኽትታት ድምጺ ኣይኸፍትን።",
  "chat.thread.private_channel": "ብሕታዊ ቻነል",
  "chat.thread.location_channel": "ቻነል ቦታ",
  "chat.thread.public_channel": "ህዝባዊ ቻነል",
  "chat.thread.notices": "ምልክታታት ናይዚ ቻነል",
  "chat.thread.invite": "ሓደ ሰብ ናብዚ ቻነል ዕደም",
  "chat.thread.location_off": "ኣቀማምጣ ጠፊኡ · ኣብ ቀረባ ዘለዉ ሰባት ጥራይ ይበጽሕ",
  "chat.thread.not_in_range": "ኣብ ቀረባ የለዉን። ብኢንተርነት ይበጽሕ ኣሎ።",
  "chat.thread.not_nearby":
    "ኣብ ቀረባ የለዉን። ናብ ርሕቀት ምስ ተመለሱ ወይ ኣብ መስመር ምስ ኮኑ ክበጽሖም እዩ።",
  "chat.thread.no_keys":
    "ንዓኦም መልእኽቲ ንምስዳድ፣ ኣብ ውሽጢ ርሕቀት ብሉቱዝ ክትህልዉ ወይ ኮዶም ከተንብቡ ኣለኩም።",
  "chat.geo.card_received":
    "{name} ርክቦም ኣካፊሎም። ሓደ ካባኹም ምስ ተንቀሳቐሰ እውን ዕላል ንምቕጻል፣ ናትኩም መሊስኩም ኣካፍሉ።",
  "chat.geo.exchange_complete": "ርክባት ተለዋዊጥኩም። ሕጂ ካብ ዝኾነ ቦታ ክትበጻጽሑ ትኽእሉ ኢኹም።",
  "chat.geo.keep_person": "ነዚ ሰብ ዕቀብ",
  "chat.geo.keep_person_desc":
    "ሓደ ካባኹም ምስ ተንቀሳቐሰ እውን ዕላል ክትቕጽሉ ምእንቲ ርክብኩም ኣካፍሉ። ቀዋሚ መንነትኩም ክፈልጡ እዮም።",
  "chat.geo.card_sent": "ተኻፊሉ · ናቶም ኣብ ምጽባይ",
  "chat.thread.left_cell":
    "ካብዚ ቦታ ወጺእኩም ኣለኹም፣ ስለዚ ኣብዚ ክረኽቡኹም ኣይክእሉን። ኣብ ዝኾነ ቦታ ዕላል ንምቕጻል ርክባት ተለዋወጡ።",
  "chat.thread.no_route": "ሕጂ ክትበጽሕዎም ኣይትኽእሉን። መገዲ ምስ ተረኽበ እቲ መልእኽቲ ክስደድ እዩ።",
  "chat.thread.empty": "ገና መልእኽቲ የለን",
  "chat.thread.empty_desc": "ዝተመስጠረ ዕላል ጀምሩ።",
  "chat.thread.jump_latest": "ናብ ናይ መወዳእታ መልእኽቲ ኪድ",
  "chat.thread.nostr_key": "ናይ Nostr ህዝባዊ መፍትሕ",
  "chat.thread.in_range": "ኣብ ውሽጢ ርሕቀት",
  "chat.thread.message": "መልእኽቲ",
  "chat.thread.message_placeholder": "መልእኽቲ…",
  "chat.thread.length_full": "እቲ መልእኽቲ መሊኡ",
  "chat.thread.waiting_for": "{name} ክሳብ ዝምለሱ ኣብ ምጽባይ · {percent}",
  "chat.transfer.progress": "{done} ካብ {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} ተሪፉ",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "ሰብ",
  "chat.thread.cancel_transfer": "{name} ሰርዝ",
  "chat.thread.hide_transfer": "ኣካይዳ ሕባእ",
  "chat.thread.hide_transfer_hint": "እቲ ፋይል ሕጂ እውን ይበጽሕ",
  "chat.thread.bridged": "ብድልድል ተራኺቡ",
  "chat.thread.invite_body":
    "ኣብ Airhop ኣብ {channel} ተጸንበሩኒ — ብዘይ ኢንተርነት ዝሰርሕ፣ ብሕታዊ መልእኽቲ ብመገዲ መርበብ።",
  "chat.thread.view_info": "ሓበሬታ ናይ {name} ርአ",
  "chat.board.urgent_one": "ህጹጽ ምልክታ ካብ {author} · {content}",
  "chat.board.urgent_one_anon": "ህጹጽ ምልክታ · {content}",
  "chat.thread.say_something": "ኣብ {channel} ገለ በሉ።",
  "chat.thread.unconfirmed_since": "ካብ {date} ጀሚሩ ምብጻሕ ኣይተረጋገጸን",
  "chat.thread.no_reach": "ኣብ ቀረባ ሰብ የለን · ገና ዝተቐበሎ የለን",
  "chat.thread.channel_needs_internet":
    "ኢንተርነት ጠፊኡ · እዚ ቻነል ኣብ ውሽጢ ርሕቀት ብሉቱዝ ንዘለዉ ሰባት ጥራይ ይበጽሕ",
  "chat.thread.cell_needs_internet": "ኢንተርነት ጠፊኡ · እዚ ክፋል ካርታ ብኢንተርነት ጥራይ ይብጻሕ",
  "chat.thread.geo_dm_needs_internet": "ኢንተርነት ጠፊኡ · እዚ ዕላል ብኢንተርነት ጥራይ ይስከም",
  "chat.thread.via_gateway":
    "ኢንተርነት ጠፊኡ · ሓደ ኣብ ቀረባ ዘሎ መሳርሒ ነዚ ኣብ ክንዳኹም ናብ ኢንተርነት ይስከሞ ኣሎ",
  "chat.thread.group_queued":
    "ካብዚ ጉጅለ ገና ኣብ ቀረባ ዘሎ ሰብ የለን። ኣብ ቀረባ ምስ መጹ ክበጽሖም እዩ።",
  "chat.thread.no_group_key": "ደጊም ኣብዚ ጉጅለ ስለ ዘየለኹም፣ እዚ ክስደድ ኣይክእልን",
  "chat.thread.no_reach_offline": "ኢንተርነት ጠፊኡ፣ ኣብ ቀረባ ድማ ሰብ የለን · ገና ዝተቐበሎ የለን",
  "chat.thread.mention": "{name} ጥቀስ",
  "chat.thread.someone_talking": "{hold}። {name} ይዛረቡ ኣለዉ።",
  "chat.thread.attach_note":
    "ቪድዮታትን ፋይላትን ኣብ ውሽጢ ርሕቀት ብሉቱዝ ጥራይ ይስደዱ። ስእልታትን መልእኽትታት ድምጺን ድማ ኣብ መስመር ክትህልዉ ከለኹም ናብ ርክባት ኢንተርነት እውን ይበጽሑ።",
  "chat.thread.media_securing": "መጀመርታ ምስኦም ምስጠራ ይዳሎ ኣሎ። ድሕሪ ቁሩብ ዳግማይ ፈትኑ።",
  "chat.thread.media_unsupported":
    "ኣፕ ናቶም ዝተመስጠሩ ስእልታት ወይ መልእኽትታት ድምጺ ክቕበል ስለ ዘይክእል፣ እዚ ኣይተሰደደን።",
  "chat.thread.media_tor": "Tor በሪሁ ከሎ ስእልታትን መልእኽትታት ድምጺን ብኢንተርነት ክኸዱ ኣይክእሉን።",
  "chat.thread.message_peer": "ናብ {name} መልእኽቲ ስደድ",
  "chat.thread.send": "መልእኽቲ ስደድ",
  "chat.thread.group": "ጉጅለ",
  "chat.bridge.nearby_only": "ኣብ ቀረባ ጥራይ: እዚ መልእኽቲ ካብ ድልድል መርበብ ኣርሕቖ",
  "chat.bridge.nearby_label": "ኣብ ቀረባ ጥራይ · ኣብ ብሉቱዝ ይጸንሕ",
  "chat.bridge.bridging_label": "ናብ ጥቓ ቦታታት ብድልድል ይራኸብ · ንኣብ ቀረባ ጥራይ ጠውቑ",
  "chat.screenshot.you_took": "ስክሪንሾት ወሲድኩም",
  "chat.screenshot.you_took_private": "ስክሪንሾት ወሲድኩም · ዝተሓበረ የለን",
  "chat.screenshot.peer_took": "{name} ስክሪንሾት ወሲዶም",
  "chat.screenshot.notified_dm": "{name} ስክሪንሾት ናይዚ ዕላል ከም ዝወሰድኩም ተሓቢሮም።",
  "chat.screenshot.notified": "ኣብዚ ቻነል ዘለዉ ኩሎም ሰባት ስክሪንሾት ከም ዝወሰድኩም ተሓቢሮም።",
  "chat.screenshot.not_notified":
    "ዝተሓበረ የለን። እዚ ቻነል ህዝባዊ ስለ ዝኾነ፣ ስክሪንሾት ምእዋጅ ኣብዚ ከም ዝነበርኩም ክምዝግብ እዩ።",
  "chat.thread.error": "ጌጋ",
  "chat.thread.go_back": "ተመለስ",
  "chat.bubble.via_bridge": "ብመገዲ ድልድል መርበብ",
  "chat.bubble.view_profile": "ፕሮፋይል ናይ {name} ርአ",
  "chat.bubble.forwarded": "ዝተሓለፈ",
  "chat.bubble.attachment": "ተተሓሓዚ",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "ንተወሳኺ ኣማራጺታት ክልተ ሳዕ ጠውቑ እሞ ሓዝዎ",
  "chat.bubble.more_options": "ተወሳኺ ኣማራጺታት",
  "chat.bubble.open_link": "{link} ክፈት",
  "chat.bubble.link_confirm_body":
    "ካብ Airhop ወጻኢ ኣብ ብራውዘርኩም ይኽፈት። እቲ ሳይት ኣድራሻ IP ናትኩም ክርኢ ይኽእል።",
  "chat.bubble.link_confirm_open": "ክፈት",
  "chat.bubble.status_delivered": "በጺሑ",
  "chat.bubble.status_read": "ተነቢቡ",
  "chat.bubble.failed_retry": "ምስዳድ ኣይተዓወተን። ዳግማይ ንምፍታን ጠውቑ።",

  // ---- Chats: message actions and info ----
  "chat.info.title": "ሓበሬታ መልእኽቲ",
  "chat.info.delivered_to": "ናብ {name} በጺሑ",
  "chat.info.read_by": "{name} ኣንቢቦምዎ",
  "chat.info.group_reach_desc": "ሕጂ ክብጻሕ ዝኽእል፣ ምብጻሑ ዘረጋግጽ ኣይኮነን",
  "chat.info.group_alone": "ካልኦት ኣባላት የለዉን",
  "chat.info.today_at": "ሎሚ {time}",
  "chat.info.sending": "ይስደድ ኣሎ…",
  "chat.info.failed": "ምስዳድ ኣይተዓወተን",
  "chat.info.courier": "ብዓርኪ ተሰኪሙ",
  "chat.info.courier_desc": "ብዝከኣል መጠን ክበጽሕ ናብ መርበብ ተዋሂቡ",
  "chat.info.sent": "ተሰዲዱ",
  "chat.info.queued": "ክስደድ ኣብ ምጽባይ",
  "chat.info.queued_desc": "ናብኦም መገዲ ክሳብ ዝርከብ ኣብዚ ስልኪ ተታሒዙ ኣሎ",
  "chat.info.waiting": "ኣብ ምጽባይ…",
  "chat.info.reclaimed": "ተመሊሱ",
  "chat.info.reclaimed_desc": "ነዚ ክፍሊት ናብ ቦርሳኹም መሊስኩም ወሲድኩምዎ፣ ስለዚ ኣይክበጽሕን እዩ",
  "chat.action.info": "ሓበሬታ መልእኽቲ",
  "chat.action.save_photos": "ኣብ መኽዘን ስእልታት ዕቀብ",
  "chat.action.save_copy": "ቅዳሕ ዕቀብ",
  "chat.action.forward": "ኣሕልፍ",
  "chat.action.select": "ምረጽ",
  "chat.select.cancel": "ምርጫ ሰርዝ",
  "chat.action.reply": "መልሲ ሃብ",
  "chat.action.react": "ግብረ መልሲ {emoji} ሃብ",
  "chat.reply.replying_to": "ንመልእኽቲ ናይ {name} ትምልሱ ኣለኹም",
  "chat.reply.cancel": "መልሲ ሰርዝ",
  "chat.reply.a11y": "ንመልእኽቲ ናይ {name} ዝተዋህበ መልሲ ({snippet}): {body}",
  "chat.reply.show_quoted": "ዝተጠቕሰ መልእኽቲ ኣርኢ",
  "chat.reaction.chip": "ግብረ መልሲ {emoji}",
  "chat.preview.reaction": "ግብረ መልሲ ሂቦም {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "ካብ bitchat ዝተኻፈለ። Airhop ክኸፍቶ ኣይክእልን።",
  "chat.remote_media.tap_load": "ንምጽዓን ጠውቑ",
  "chat.remote_media.loading": "ይጽዓን ኣሎ…",
  "chat.remote_media.failed": "ክጽዓን ኣይከኣለን። ዳግማይ ንምፍታን ጠውቑ።",
  "chat.remote_media.internet_off": "ኢንተርነት ጠፊኡ ኣሎ",
  "chat.remote_media.tor_paused": "Tor በሪሁ ከሎ ደው ኢሉ",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "ካሜራ",
  "chat.attach.camera_desc": "ስእሊ ወይ ቪድዮ ኣልዕል",
  "chat.attach.camera_desc_photo": "ስእሊ ኣልዕል",
  "chat.attach.video": "ቪድዮ ቅረጽ",
  "chat.attach.video_desc": "ሓጺር ቪድዮ ቅረጽ",
  "chat.attach.library": "መኽዘን ስእልታት",
  "chat.attach.library_desc": "ካብ መኽዘንኩም ምረጹ",
  "chat.attach.document": "ሰነድ",
  "chat.attach.document_desc": "ዝኾነ ፋይል ወይ PDF ስደዱ",
  "chat.attach.voice": "መልእኽቲ ድምጺ",
  "chat.attach.voice_desc": "መልእኽቲ ድምጺ ቐሪጽኩም ስደዱ",
  "chat.attach.ecash": "ecash ስደድ",
  "chat.attach.ecash_desc": "ካብ ቦርሳኹም Cashu sats ስደዱ",
  "chat.attach.location": "ኣቀማምጣ",
  "chat.attach.location_desc": "ሕጂ ዘለኹምሉ ቦታ ስደዱ",
  "chat.attach.live": "ቀጥታ ጀምር",
  "chat.attach.live_desc": "ካሜራኹም ናብ ኣብ ቀረባ ዘለዉ ሰባት ብቐጥታ ኣመሓላልፉ",
  "chat.attach.title": "ኣተሓሕዝ",
  "chat.attach.send_anyway": "ብዝኾነ ስደድ",
  "chat.attach.bitchat_unopenable": "ነዚ ክኸፍትዎ ዘይክእሉ ይኾኑ",
  "chat.attach.bitchat_unopenable_body":
    "{name} ኣብ bitchat እዮም፣ እዚ ድማ ስእልታትን መልእኽትታት ድምጺን የርኢ፣ ካልእ ዝኾነ ግን ክኽፈት ዘይክእል ፋይል ገይሩ የቐምጦ። ክበጽሕ እዩ፣ ክርእዩዎ ግን ዘይክእሉ ይኾኑ።",
  "chat.attach.file": "ፋይል ኣተሓሕዝ",
  "chat.attach.unavailable": "ኣብዚ ተተሓሓዝቲ ኣይርከቡን",
  "chat.attach.not_sent": "ተተሓሓዚ ኣይተሰደደን",
  "chat.attach.empty_file": "እቲ ፋይል ባዶ ስለ ዝኾነ፣ ዝስደድ የለን።",
  "chat.attach.read_failed": "ነቲ ፋይል ኣብ ምንባብ ገለ ጌጋ ተፈጢሩ። ካልእ ፈትኑ።",
  "chat.attach.caption": "መግለጺ ወስኹ…",
  "chat.attach.send": "ተተሓሓዚ ስደድ",
  "chat.attach.generic": "ተተሓሓዚ",
  "chat.video_prep.preparing": "ቪድዮ ይዳሎ ኣሎ",
  "chat.video_prep.retrying": "ይንእስ ኣሎ",
  "chat.video_prep.waiting": "ቪድዮ ንምድላው ኣብ ምጽባይ",
  "chat.video_prep.cancel": "ምድላው ናይዚ ቪድዮ ኣቋርጽ",
  "chat.video_prep.too_large": "እዚ ቪድዮ ንምስዳድ ዝኣክል ክንእስ ኣይከኣለን።",
  "chat.video_prep.unreadable": "እዚ ቪድዮ ክኽፈት ኣይከኣለን። ካልእ ፈትኑ።",
  "chat.video_prep.failed": "ነቲ ቪድዮ ኣብ ምድላው ገለ ጌጋ ተፈጢሩ። ዳግማይ ፈትኑ።",
  "chat.video_prep.interrupted":
    "እቲ ቪድዮ ቅድሚ ምድላዉ ካብ Airhop ወጺእኩም። ዳግማይ ክትሰድዎ ፈትኑ።",
  "chat.trim.play": "ቅድመ ትርኢት ኣጻውት",
  "chat.trim.pause": "ቅድመ ትርኢት ደው ኣብል",
  "chat.trim.start": "መጀመርታ ናይቲ ቪድዮ",
  "chat.trim.end": "መወዳእታ ናይቲ ቪድዮ",
  "chat.media.view_full": "ስእሊ ብምሉእ ስክሪን ርአ",
  "chat.media.gone_photo": "ስእሊ ኣብዚ መሳርሒ የለን",
  "chat.media.gone_video": "ቪድዮ ኣብዚ መሳርሒ የለን",
  "chat.media.gone_voice": "መልእኽቲ ድምጺ ኣብዚ መሳርሒ የለን",
  "chat.media.gone_file": "ፋይል ኣብዚ መሳርሒ የለን",
  "chat.media.gone_note": "ካብዚ ስልኪ ተጸሪዩ፣ ወይ ካብ ኣረጊት ስልክኹም ኣይተሰጋገረን",
  "chat.media.ask_resend": "ዳግማይ ሕተት",
  "chat.media.resend_draft": "እቲ {kind} ደጊምኩም ክትሰድዎ ትኽእሉ ዶ?",
  "chat.media.kind_photo": "ስእሊ",
  "chat.media.kind_video": "ቪድዮ",
  "chat.media.kind_voice": "መልእኽቲ ድምጺ",
  "chat.media.kind_file": "ፋይል",
  "chat.media.pause_voice": "መልእኽቲ ድምጺ ደው ኣብል",
  "chat.media.play_voice": "መልእኽቲ ድምጺ ኣጻውት",
  "chat.media.pause_video": "ቪድዮ ደው ኣብል",
  "chat.media.play_video": "ቪድዮ ኣጻውት",
  "chat.media.voice_back": "5 ካልኢት ንድሕሪት",
  "chat.media.voice_forward": "5 ካልኢት ንቕድሚት",
  "chat.media.image": "ስእሊ",
  "chat.media.tap_load_photo": "ስእሊ ንምጽዓን ጠውቑ",
  "chat.media.tap_load_voice": "መልእኽቲ ድምጺ ንምጽዓን ጠውቑ",
  "chat.media.open_document": "{name} ክፈት",
  "chat.media.document": "ሰነድ",
  "chat.media.tap_load_video": "ቪድዮ ንምጽዓን ጠውቑ",
  "chat.media.video": "ቪድዮ",
  "chat.media.photo": "ስእሊ",
  "chat.media.close_photo": "ስእሊ ዕጸው",
  "chat.media.save_photo": "ስእሊ ኣብ መኽዘን ስእልታት ዕቀብ",
  "chat.media.share_photo": "ስእሊ ኣካፍል",
  "chat.media.saved_videos": "ኣብ ቪድዮታትኩም ተዓቂቡ",
  "chat.media.saved_photos": "ኣብ ስእልታትኩም ተዓቂቡ",
  "chat.media.not_saved": "ኣይተዓቀበን",
  "chat.media.cant_open": "ፋይል ክኽፈት ኣይክእልን",
  "chat.media.no_app": "ኣብዚ መሳርሒ ነዚ ፋይል ክኸፍቶ ወይ ከካፍሎ ዝኽእል ኣፕ የለን።",
  "chat.media.open_failed": "እቲ ፋይል ክኽፈት ኣይከኣለን። ካብ ግዝያዊ መኽዘን ተጸሪዩ ክኸውን ይኽእል።",
  "media.blocked.nostr_only":
    "ነዚ ሰብ ብመገዲ ሪለይ ጥራይ ኢኹም እትፈልጥዎ። ጽሑፍ ጥራይ እዩ ዝከኣል። ስእልታት፣ ፋይላትን መልእኽትታት ድምጺን ብሉቱዝ የድልዮም።",
  "media.blocked.private_channel":
    "ንኹሉ ዝዝርጋሕ ተተሓሓዚ ዝተኸተመ እምበር ዝተመስጠረ ኣይኮነን፣ ስለዚ ናብ ብሕታዊ ቻነል ምስዳዱ፣ እቲ ኣብዚ ዘሎ ጽሑፍ ዝተመስጠረ ክጸንሕ ከሎ፣ ነቲ ተተሓሓዚ ብዘይ ምስጠራ ምቕላዕ ምዃኑ እዩ።",
  "media.blocked.private_group":
    "ንኹሉ ዝዝርጋሕ ተተሓሓዚ ዝተኸተመ እምበር ዝተመስጠረ ኣይኮነን፣ ስለዚ ናብ ብሕታዊ ጉጅለ ምስዳዱ፣ እቲ ኣብዚ ዘሎ ጽሑፍ ዝተመስጠረ ክጸንሕ ከሎ፣ ነቲ ተተሓሓዚ ብዘይ ምስጠራ ምቕላዕ ምዃኑ እዩ።",
  "media.blocked.group_voice":
    "ቀጥታ ድምጺ ኣብ ውሽጢ ርሕቀት ብሉቱዝ ንዘለዉ ኣባላት ጉጅለ ይበጽሕ። ሕጂ ካብዚ ጉጅለ ኣብ ውሽጢ ርሕቀት ዘሎ ሰብ የለን። ናብ ጉጅለ ዝስደድ መልእኽቲ ድምጺ ኢንተርነት የድልዮ።",
  "media.blocked.group_voice_tor":
    "ቀጥታ ድምጺ ኣብ ውሽጢ ርሕቀት ብሉቱዝ ንዘለዉ ኣባላት ጉጅለ ይበጽሕ። ሕጂ ካብዚ ጉጅለ ኣብ ውሽጢ ርሕቀት ዘሎ ሰብ የለን። Tor በሪሁ ከሎ መልእኽቲ ድምጺ ብኢንተርነት ክኸይድ ኣይክእልን።",
  "media.blocked.group_voice_off":
    "ኣብ ጉጅለ ምዝራብ ቀጥታ ድምጺ ይጥቀም፣ እዚ ድማ ጠፊኡ ኣሎ። ኣብ ውሽጢ ርሕቀት ብሉቱዝ ዘለዉ ኣባላት ንምብጻሕ ኣብ ቅጥዕታት ኣብርህዎ።",
  "media.blocked.location_channel":
    "ቻነል ቦታ ንሰባት ብኢንተርነት ይበጽሖም፣ ስእልታት፣ ፋይላትን መልእኽትታት ድምጺን ድማ ብብሉቱዝ ይጓዓዙ፣ ስለዚ ፈጺሞም ኣይምበጽሑን።",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "ኣቀማምጣ ተኻፊሉ",
  "chat.location.received_summary": "ኣቀማምጦም ኣካፊሎም",
  "chat.location.title": "ኣቀማምጣ",
  "chat.location.away": "{distance} ናብ {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "ኣብ ካርታ ክፈት",
  "chat.location.no_forward": "ኣቀማምጣታት ኣይሕለፉን",
  "chat.location.no_forward_body":
    "ኣቀማምጣ ናብ ሓደ ሰብ እዩ ዝስደድ። ካልእ ሰብ ክረኽቦ እንተ ደሊኹም፣ ኣብ ክንድኡ ናትኩም ኣካፍሉ።",
  "chat.location.no_fix": "እዚ ክንደይ ከም ዝርሕቕ ንምርኣይ ኣቀማምጣ ፍቐዱ",
  "chat.location.send_title": "ኣቀማምጣኹም ምስዳድ",
  "chat.location.send_body":
    "{name} ሓንቲ ነጥቢ ጥራይ ክርእዩ እዮም: ሕጂ ዘለኹምሉ ቦታ። ቀጻሊ ኣይሕደስን።",
  "chat.location.send": "ኣቀማምጣ ስደድ",
  "chat.location.finding": "ኣቀማምጣኹም ይድለ ኣሎ…",
  "chat.location.no_location": "ኣቀማምጣኹም ክርከብ ኣይከኣለን",
  "chat.location.no_location_body":
    "ፍቓድ ኣቀማምጣ ሃቡ፣ ኣገልግሎት ኣቀማምጣ በሪሁ ምህላዉ ኣረጋግጹ፣ ድሕሪኡ ዳግማይ ፈትኑ።",
  "chat.location.not_delivered": "ኣቀማምጣኹም ክስደድ ኣይከኣለን",
  "chat.location.not_delivered_body":
    "ኣቀማምጣ ክስደድ ዝግብኦ ሓድሽ ክሳብ ዘሎ ጥራይ እዩ፣ ስለዚ ንደሓር ኣይዕቀብን። {name} ክብጽሑ ምስ ዝኽእሉ ዳግማይ ፈትኑ።",
  "chat.location.direction.n": "ሰሜን",
  "chat.location.direction.ne": "ሰሜን ምብራቕ",
  "chat.location.direction.e": "ምብራቕ",
  "chat.location.direction.se": "ደቡብ ምብራቕ",
  "chat.location.direction.s": "ደቡብ",
  "chat.location.direction.sw": "ደቡብ ምዕራብ",
  "chat.location.direction.w": "ምዕራብ",
  "chat.location.direction.nw": "ሰሜን ምዕራብ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ቃጭል ተሰዲዱ",
  "chat.ring.received_summary": "ቃጭል ሰዲዶምልኩም",
  "chat.ring.alert.title": "{sender} ቃጭል ይሰዱ ኣለዉ",
  "chat.ring.alert.body": "መልእኽትታትኩም ርኣዩ",
  "chat.ring.alert.open": "ክፈት",
  "chat.ring.alert.snooze": "ንሓደ ሰዓት ደው ኣብል",
  "chat.ring.sent_snoozed": "ቃጭል ተሰዲዱ · ንግዜኡ ደው ኢሉ",
  "chat.ring.sent_too_soon": "ቃጭል ተሰዲዱ · ኣዝዩ ቀልጢፉ",
  "chat.ring.sent_not_allowed": "ቃጭል ተሰዲዱ · ኣይተፈቕደን",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ኣብዚ መልእኽትታት ድምጺ ኣይርከቡን",
  "chat.voice.hold_live": "ብቐጥታ ንምዝራብ ሓዙ",
  "chat.voice.hold_record": "መልእኽቲ ድምጺ ንምቕራጽ ሓዙ",
  "chat.voice.cancel_recording": "ምቕራጽ ሰርዝ",
  "chat.voice.slide_cancel": "ንምስራዝ ኣንሸራትቱ",
  "chat.voice.release_cancel": "ንምስራዝ ግደፉ",
  "chat.voice.a11y_toggle": "ምዝራብ ንምጅማር ወይ ደው ንምባል ክልተ ሳዕ ጠውቑ።",
  "chat.voice.limit_reached": "ደረት ክልተ ደቒቕ በጺሑ፣ ንምስዳድ ግደፉ",
  "chat.voice.limit_sent": "ደረት ክልተ ደቒቕ በጺሑ፣ መልእኽቲ ተሰዲዱ",
  "chat.voice.stop_send": "ምቕራጽ ኣቋርጽ እሞ ስደድ",
  "chat.voice.not_recorded": "መልእኽቲ ድምጺ ኣይተቐረጸን",
  "chat.video_note.hold": "መልእኽቲ ቪድዮ ንምቕራጽ ሓዙ",
  "chat.video_note.a11y_toggle": "ምቕራጽ ንምጅማር ወይ ደው ንምባል ክልተ ሳዕ ጠውቑ።",
  "chat.video_note.not_recorded": "መልእኽቲ ቪድዮ ኣይተቐረጸን",
  "chat.video_note.limit_sent": "ግዜ ተወዲኡ፣ መልእኽቲ ቪድዮ ተሰዲዱ",
  "chat.video_note.a11y": "መልእኽቲ ቪድዮ፣ ንድምጺ ክልተ ሳዕ ጠውቑ",
  "chat.video_note.sound_on": "ድምጺ ኣብርህ",
  "chat.video_note.sound_off": "ድምጺ ኣጥፍእ",
  "chat.live_video.preview": "ቀጥታ ቪድዮ",
  "chat.live_video.badge": "ቀጥታ",
  "chat.live_video.reconnecting": "ዳግማይ ይራኸብ ኣሎ…",
  "chat.live_video.a11y": "{name} ብቐጥታ ኣለዉ። ንምርኣይ ክልተ ሳዕ ጠውቑ።",
  "chat.live_video.live_from": "{name} ብቐጥታ ኣለዉ",
  "chat.live_video.sound": "ድምጺ",
  "chat.live_video.ended": "ስርጭት ተወዲኡ",
  "chat.live_video.title": "ቀጥታ ቪድዮ",
  "chat.live_video.go_live": "ቀጥታ ጀምር",
  "chat.live_video.end": "ወድእ",
  "chat.live_video.ending": "ይውዳእ ኣሎ…",
  "chat.live_video.end_title": "ቀጥታ ቪድዮ ይወዳእ?",
  "chat.live_video.end_body":
    "ምውዳእ ነቲ ቅዳሕ ኣብዚ ዕላል ይዕቅቦ። ምድርባይ ድማ ንኹሎም ዝርእዩ ዘለዉ ክድርብይዎ ይሕብሮም።",
  "chat.live_video.discard": "ደርብይ",
  "chat.live_video.keep": "ስርጭት ቀጽል",
  "chat.live_video.audience_room": "ኣብ ውሽጢ ርሕቀት ብሉቱዝ ዘሎ ኩሉ ሰብ ክርኢ ይኽእል።",
  "chat.live_video.audience_dm": "{name} ጥራይ እዮም ክርእዩ ዝኽእሉ።",
  "chat.live_video.nobody": "ሕጂ ክርኢ ዝኽእል ሰብ ኣብ ውሽጢ ርሕቀት የለን።",
  "chat.live_video.signal_good": "ብግቡእ ይኸይድ ኣሎ",
  "chat.live_video.signal_weak": "ይድንጉ ኣሎ",
  "chat.live_video.signal_poor": "ንቪድዮ ኣዝዩ ደንጓዪ እዩ፣ ድምጺ ጥራይ ይስደድ ኣሎ",
  "chat.live_video.mic": "ማይክሮፎን",
  "chat.live_video.no_sound": "ድምጺ የለን",
  "chat.live_video.flip": "ካሜራ ቀይር",
  "chat.live_video.camera_lost": "ካሜራ ደው ስለ ዝበለ፣ ስርጭት ተወዲኡ",
  "chat.live_video.failed": "ቀጥታ ክጅመር ኣይከኣለን",
  "chat.live_video.kept_here":
    "ከም ፋይል ንምስዳድ ኣዝዩ ነዊሕ እዩ። ዝረኣዩ ኩሎም ናይ ገዛእ ርእሶም ቅዳሕ ይሕዙ።",
  "chat.voice.lift_lock": "ብዘይ ኢድ ንምቕራጽ ናብ ላዕሊ ኣንሸራትቱ",
  "chat.voice.live_speaking": "{name} ይዛረቡ ኣለዉ",
  "chat.voice.live_ended": "ተወዲኡ",
  "chat.voice.live_stopped": "ቀጥታ ድምጺ ተወዲኡ",
  "voice.unavailable": "ቀጥታ ድምጺ ኣይርከብን",
  "voice.recording_stopped": "ምቕራጽ ደው ኢሉ",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "ፍቓድ ካሜራ",
  "chat.perm.camera_purpose": "ዝስደድ ስእሊ ምልዓል",
  "chat.perm.photo_label": "ፍቓድ ስእልታት",
  "chat.perm.photo_purpose": "ዝስደድ ስእሊ ወይ ቪድዮ ምምራጽ",
  "chat.perm.photo_save_purpose": "ነዚ ኣብ መኽዘን ስእልታት ምዕቃብ",
  "chat.perm.mic_label": "ፍቓድ ማይክሮፎን",
  "chat.perm.mic_live_purpose": "ምስ ኣብ ቀረባ ዘለዉ ሰባት ምዝራብ",
  "chat.perm.mic_note_purpose": "መልእኽቲ ድምጺ ምቕራጽ",
  "chat.perm.video_note_purpose": "መልእኽቲ ቪድዮ ምቕራጽ",
  "chat.perm.live_video_purpose": "ቀጥታ ምጅማር",
  "chat.perm.recording_stopped": "ምቕራጽ ደው ኢሉ",
  "chat.perm.record_failed": "ምቕራጽ ክጅመር ኣይከኣለን። ፍቓድ ማይክሮፎን ርኣዩ።",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "ተወሲዱ",
  "chat.ecash.reclaimed": "ተመሊሱ",
  "chat.ecash.locked": "ንኻልእ ሰብ ዝተቖለፈ",
  "chat.ecash.claiming": "ይውሰድ ኣሎ…",
  "chat.ecash.claim": "ውሰድ",
  "chat.ecash.claim_amount": "{amount} {unit} ውሰድ",
  "chat.ecash.already_claimed": "ድሮ ተወሲዱ",
  "chat.ecash.already_claimed_body":
    "ኣብዚ ቶከን ዘሎ ኩሉ ድሮ ኣብ ቦርሳኹም ስለ ዘሎ፣ ዝተወሰኸ የለን።",

  // ---- Chats: channel info ----
  "chat.info.about": "ብዛዕባ",
  "chat.info.group_desc": "ብሕታዊ ጉጅለ። ብብሉቱዝ ወይ ብኢንተርነት ከንብብዎ ዝኽእሉ ኣባላቱ ጥራይ እዮም።",
  "chat.info.teleported_desc":
    "ናይዚ ክፋል ካርታ geohash ህዝባዊ ቻነል ቦታ። ኣብቲ ክፋል ዘሎ ዝኾነ ሰብ፣ ኣብ Airhop ይኹን ኣብ bitchat፣ ብኢንተርነት ይካፈሎ። ንስኹም ካብ ርሑቕ ኢኹም፣ ብኣካል ኣብዚ የለኹምን።",
  "chat.info.custom_desc":
    "ውልቃዊ ቻነል። ነቲ ስም ዝፈልጥ ዝኾነ ሰብ ካብ ዝኾነ መሳርሒ Airhop ወይ bitchat ክጽንበር ይኽእል።",
  "chat.info.private_e2ee": "ብሕታዊ · ካብ ጫፍ ክሳብ ጫፍ ዝተመስጠረ",
  "chat.info.public_plain": "ህዝባዊ · ዘይተመስጠረ",
  "chat.info.teleport_privacy":
    "ካብ ርሑቕ ዝኣተኹምዎ ቦታ። ኣብዚ ክፋል ዘሎ ኩሉ ሰብ ብኢንተርነት ይበጽሕ፣ ኣብ ውሽጢ ርሕቀት ብሉቱዝ ዘሎ ግን ሓደ እውን ኣይበጽሕን።",
  "chat.info.location_off_privacy":
    "ኣቀማምጣ ጠፊኡ ስለ ዘሎ፣ እዚ ቻነል ብብሉቱዝ ጥራይ ንኣብ ቀረባ ዘለዉ መሳርሒታት ይበጽሕ። ክፋል ካርታ ናይቲ ቦታ ብኢንተርነት ንምብጻሕ ኣቀማምጣ ኣብርሁ።",
  "chat.info.invite_privacy":
    "ብሊንክ ዝዓደምኩምዎም ሰባት ጥራይ እዮም ከንብብዎ ዝኽእሉ። ካብ ኩሎም ካልኦት፣ ኣብ ቀረባ ዘለዉ ሰባት እውን፣ ሕቡእ ይጸንሕ።",
  "chat.info.public_privacy":
    "ዝተጸንበረ ዝኾነ ሰብ ኩሉ መልእኽቲ ከንብብ ይኽእል። ንብሕታዊ ዕላል ቀጥታዊ መልእኽቲ ተጠቐሙ፤ ቀጥታዊ መልእኽትታት ካብ ጫፍ ክሳብ ጫፍ ዝተመስጠሩ እዮም።",
  "chat.info.remove_member": "ኣባል ኣልግስ",
  "chat.info.remove_member_body":
    "{name} ካብ ጉጅለ ይእለዩ? ደጊም ሓደስቲ መልእኽትታት ከንብቡ ከይክእሉ መፍትሕ ጉጅለ ይቕየር።",
  "chat.info.message_member": "ናብ {name} መልእኽቲ ስደድ",
  "chat.info.remove_member_a11y": "{name} ኣልግስ",
  "chat.info.no_addable": "ክውሰኹ ዝኽእሉ ሰባት የለዉን። ኣባላት ኣብ ቀረባ ክህልዉ ኣለዎም።",
  "chat.info.teleported_tag": "{level}  ·  ካብ ርሑቕ",
  "chat.info.active": "ንጡፍ",
  "chat.info.members": "ኣባላት",
  "chat.info.bookmark": "ነዚ ቦታ ዕቀብ",
  "chat.info.remove_bookmark": "ዝተዓቀበ ቦታ ኣልግስ",
  "chat.info.default_notice":
    "ካብ መበገሲ ቻነላት ክውጻእ ኣይከኣልን። ክፋል ፕሮቶኮል መርበብ Airhop እዮም።",
  "chat.info.custom_channel": "ውልቃዊ ቻነል",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash ቅዳሕ",
  "chat.info.relays": "ሪለያት",
  "chat.info.show_relays": "ነዚ ቻነል ዝስከሙ ሪለያት ኣርኢ",
  "chat.info.relay_custom": "ውልቃዊ",
  "chat.info.relays_none": "የለን። እዚ ክፋል ካርታ ሕጂ ብሉቱዝ ጥራይ እዩ።",
  "chat.info.search_members": "ኣባላት ድለ",
  "chat.info.search_members_placeholder": "ኣባላት ድለ…",
  "chat.info.teleported": "ካብ ርሑቕ",
  "chat.info.creator": "ፈጣሪ",
  "chat.info.no_matches": "ዝሰማማዕ የለን",
  "chat.info.no_one_here": "ገና ኣብዚ ሰብ የለን",
  "chat.info.add_members": "ኣባላት ወስኽ",
  "chat.info.add_selected": "ዝተመርጹ ኣባላት ወስኽ",
  "chat.info.add": "ወስኽ",
  "chat.info.leave_group": "ካብ ጉጅለ ውጻእ",
  "chat.info.leave_channel": "ካብ ቻነል ውጻእ",
  "chat.info.leave": "ውጻእ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "ካብ {date} ጀሚሩ ትዕልሉ ኣለኹም",
  "chat.contact.verified_since": "ካብ {date} ጀሚሩ ዝተረጋገጸ",
  "chat.contact.anonymous": "ስም ኣልቦ",
  "chat.contact.anonymous_desc": "ክረጋገጽ ዝኽእል ቀዋሚ መንነት ዘይብሉ ግዝያዊ ስም geohash",
  "chat.contact.verified": "ዝተረጋገጸ",
  "chat.contact.verified_desc": "QR ኮዶም ኣንቢብኩም",
  "chat.contact.verified_desc_compared": "ምስኦም ኮድ ኣነጻጺርኩም",
  "chat.contact.not_verified": "ዘይተረጋገጸ",
  "chat.contact.not_verified_desc":
    "ብሓቂ ንሳቶም ምዃኖም ንምርግጋጽ፣ ብካሜራ ኮዶም ኣንብቡ፣ ወይ ብተሌፎን ኮድ ኣነጻጽሩ",
  "chat.contact.e2ee": "ካብ ጫፍ ክሳብ ጫፍ ዝተመስጠረ",
  "chat.contact.e2ee_nostr":
    "ብመገዲ NIP-17 gift wrap ዝተጠቕለለ፣ ስለዚ ሪለያት ከንብብዎ ኣይክእሉን",
  "chat.contact.e2ee_mesh":
    "Noise XX፣ ኣብ መንጎ መሳርሒታት Airhop ድማ ተወሳኺ Double Ratchet",
  "chat.contact.copy_nostr": "ናይ Nostr ህዝባዊ መፍትሕ ቅዳሕ",
  "chat.contact.nostr_key": "ናይ Nostr ህዝባዊ መፍትሕ",
  "chat.contact.cell_key_note":
    "እዚ መፍትሕ ናይቲ ዝተራኸብኩምሉ ቦታ እዩ። ሓደ ካባኹም እንተ ተንቀሳቒሱ ይቕየር፣ እቲ ዕላል ድማ ምስኡ ደው ይብል። ኣብ ዝኾነ ቦታ ዕላል ንምቕጻል ርክባት ተለዋወጡ።",
  "chat.contact.peer_name": "ስም ኣቻ",
  "chat.contact.peer_id": "መለለዪ ኣቻ",
  "chat.contact.rename": "ስም ቀይር",
  "chat.contact.rename_needs_contact":
    "መፍትሖም ዝሓዝኩምዎም ሰባት ስም ክትቕይሩ ትኽእሉ። መጀመርታ ርክባት ተለዋወጡ፣ ድሕሪኡ እዚ ንስኹም ጥራይ እትርእይዎ ስም ይኸውን።",
  "chat.contact.rename_needs_keys":
    "ነዚ ርክብ ገና መፍትሕ የለን። መልእኽቲ ስደዱሎም፣ ወይ ኮዶም ኣንብቡ፣ ድሕሪኡ ንስኹም ጥራይ እትርእይዎ ስም ክትህብዎም ትኽእሉ።",
  "chat.contact.renamed_by_you": "ንዓኦም ዝሃብኩምዎ ስም",
  "chat.contact.copy_peer_id": "መለለዪ ኣቻ ቅዳሕ",
  "chat.contact.verify": "ርክብ ኣረጋግጽ",
  "chat.contact.allow_ring": "ቃጭል ፍቐድ",
  "chat.contact.allow_ring_desc":
    "እዚ ዕላል ዝሃድአ እንተ ኾነ እውን፣ ኣቓልቦኹም ንምርካብ ስልክኹም ቃጭል ክሰዱ ፍቐዱሎም። ኣገባብ ስቕታ ከምኡውን «ኣይትረብሹ» ሕጂ እውን ይሰርሑ።",
  "chat.contact.allow_ring_needs_keys":
    "ነዚ ርክብ ገና መፍትሕ የለን። ቃጭል ክሰዱልኩም ንምፍቓድ፣ መልእኽቲ ስደዱሎም ወይ ኮዶም ኣንብቡ።",
  "chat.contact.allow_ring_master_off":
    "ኣብ ቅጥዕታት «{setting}» ክሳብ እተብርሁ፣ ዋላ ሓደ ሰብ ናብ ስልክኹም ቃጭል ክሰድድ ኣይክእልን።",
  "chat.contact.ring_action": "ቃጭል",
  "chat.contact.ringing": "ቃጭል ይስደድ ኣሎ…",
  "chat.contact.ring_hint_nearby": "ቃጭል ዝሰርሕ ኣብ ቀረባ ክሳብ ዘለዉ ጥራይ እዩ",
  "chat.contact.ring_hint_not_allowed": "ቃጭል ክትሰዱሎም ኣይፈቐዱን",
  "chat.contact.ring_hint_snoozed": "ንግዜኡ ቃጭል ደው ኣቢሎም ኣለዉ",
  "chat.contact.ring_hint_too_soon": "ቅድሚ ቁሩብ ቃጭል ተሰዲዱሎም",
  "chat.contact.ring_hint_again_in": "ድሕሪ {time} ደጊምኩም ቃጭል ስደዱ",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ምልክታታት",
  "chat.notices.post_area": "ናብዚ ቦታ ምልክታ ለጥፍ",
  "chat.notices.post_mesh": "ናብ መርበብ ምልክታ ለጥፍ",
  "chat.notices.mark_urgent": "ከም ህጹጽ ምልክት ግበር",
  "chat.notices.post": "ምልክታ ለጥፍ",
  "chat.notices.post_short": "ለጥፍ",
  "chat.notices.delete": "ምልክታ ደምስስ",
  "chat.notices.delete_title": "እዚ ምልክታ ይደምሰስ?",
  "chat.notices.delete_body": "እዚ ዝሓዘ ኩሉ ሰብ ከልግሶ ይሕተት። ነዚ ክትመልስዎ ኣይትኽእሉን ኢኹም።",
  "chat.notices.permanent": "ቀዋሚ",
  "chat.notices.fades_soon": "ቀልጢፉ ይሃስስ",
  "chat.notices.1_hour": "1 ሰዓት",
  "chat.notices.6_hours": "6 ሰዓታት",
  "chat.notices.24_hours": "24 ሰዓታት",
  "chat.notices.7_days": "7 መዓልታት",
  "chat.notices.fading": "ይሃስስ ኣሎ",
  "chat.notices.scope_geo": "ቦታ",
  "chat.notices.scope_mesh": "መርበብ",
  "chat.notices.urgent_short": "ህጹጽ",
  "chat.notices.permanent_warning":
    "ፈጺሙ ኣይሃስስን። ህዝባዊ፣ ምስዚ ቦታ ዝተኣሳሰረ፣ ክትመልስዎ ድማ ኣይትኽእሉን።",
  "chat.notices.none": "ገና ምልክታ የለን። ንኻልኦት ኣብዚ ክጸንሕ ሓደ ለጥፉ።",

  // ---- Chats: search results ----
  "chat.search.photos": "ስእልታት",
  "chat.search.videos": "ቪድዮታት",
  "chat.search.audio": "ድምጺ",
  "chat.search.documents": "ሰነዳት",
  "chat.search.links": "ሊንክታት",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "መጻረዪ: {filter}",
  "chat.search.no_photos": "ገና ስእሊ የለን",
  "chat.search.no_videos": "ገና ቪድዮ የለን",
  "chat.search.no_audio": "ገና ድምጺ የለን",
  "chat.search.no_documents": "ገና ሰነድ የለን",
  "chat.search.no_links": "ገና ሊንክ የለን",
  "chat.search.no_ecash": "ገና ecash የለን",
  "chat.search.no_photos_matching": "ምስ «{query}» ዝሰማማዕ ስእሊ የለን",
  "chat.search.no_videos_matching": "ምስ «{query}» ዝሰማማዕ ቪድዮ የለን",
  "chat.search.no_audio_matching": "ምስ «{query}» ዝሰማማዕ ድምጺ የለን",
  "chat.search.no_documents_matching": "ምስ «{query}» ዝሰማማዕ ሰነድ የለን",
  "chat.search.no_links_matching": "ምስ «{query}» ዝሰማማዕ ሊንክ የለን",
  "chat.search.no_ecash_matching": "ምስ «{query}» ዝሰማማዕ ecash የለን",
  "chat.search.result_a11y": "{chat}፣ {kind} ካብ {sender}",
  "chat.search.result_mine_a11y": "{chat}፣ ዝሰደድኩምዎ {kind}",
  "chat.search.section_chats": "ዕላላት",
  "chat.search.section_messages": "መልእኽትታት",
  "chat.search.section_notices": "ምልክታታት",
  "chat.search.hint": "መልእኽትታትን ዕላላትን ድለዩ፣ ወይ ኣብ ላዕሊ መጻረዪ ምረጹ።",
  "chat.search.no_results": "ምስ «{query}» ዝሰማማዕ ውጽኢት የለን",
  "chat.search.open_chat": "{name} ክፈት",
  "chat.search.message_a11y": "{chat}፣ መልእኽቲ ካብ {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}፣ መልእኽትኹም: {snippet}",
  "chat.search.notice_a11y": "ምልክታ ኣብ {chat} ካብ {author}: {snippet}",
  "chat.search.urgent": "ህጹጽ ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ኩሉ ከም ዝተነበ ምልክት ግበር",
  "chat.notif.clear_list": "ዝርዝር ኣጽሪ",
  "chat.notif.title": "መፍለጢታት",
  "chat.notif.clear_short": "ኣጽሪ",
  "chat.notif.close": "መፍለጢታት ዕጸው",
  "chat.notif.none": "ገና መፍለጢ የለን",
  "chat.notif.none_desc":
    "ካብ ቻነላትኩምን ዕላላትኩምን ዝመጹ መልእኽትታት፣ ጥቕስታትን ምልክታታትን ኣብዚ ይርኣዩ።",
  "chat.notif.new": "ሓድሽ",
  "chat.notif.notice_in": "ምልክታ ኣብ {channel}",
  "chat.notif.in_room": "ኣብ {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "ኣሕልፍ ናብ…",
  "chat.forward.to": "ናብ {name} ኣሕልፍ",
  "chat.forward.cant_send_here": "ኣብዚ ክሕለፍ ኣይክእልን",
  "chat.forward.cant_send_to": "ናብ {name} ክሕለፍ ኣይክእልን",
  "chat.forward.too_long_for_dm":
    "ንቀጥታዊ መልእኽቲ ኣዝዩ ነዊሕ እዩ። ኣብ ክንድኡ ናብ ቻነል ወይ ጉጅለ ኣሕልፍዎ።",
  "chat.forward.too_long_for_public":
    "ንህዝባዊ ክፍሊ ኣዝዩ ነዊሕ እዩ፣ ኣብኡ ከም ስፓም ክሕባእ እዩ። ኣብ ክንድኡ ናብ ጉጅለ ኣሕልፍዎ።",
  "chat.forward.channels": "ቻነላት",
  "chat.forward.groups": "ጉጅለታት",
  "chat.forward.locations": "ቦታታት",
  "chat.forward.dms": "ቀጥታዊ መልእኽትታት",
  "chat.forward.none": "ገና ካልእ ዕላል የለን",
  "chat.forward.app_row": "ኣይሕለፍን",
  "chat.forward.app_row_body":
    "እዚ መስመር ካብ ሰብ ዘይኮነስ ካብ Airhop እዩ፣ ስለዚ ዝሕለፍ የለን።",
  "chat.forward.has_ecash":
    "እዚ ecash ሒዙ ኣሎ፣ ቀዲሙ ዝወሰዶ ድማ ነቲ ገንዘብ ይወስዶ፣ ስለዚ ኣይሕለፍን።",
  "chat.forward.public_title": "ናብ {name} ይሕለፍ?",
  "chat.forward.public_mesh_body":
    "ኣብኡ ኣብ ቀረባ ዘሎ ዝኾነ ሰብ ከንብቦ ይኽእል፣ ክምለስ ድማ ኣይክእልን።",
  "chat.forward.public_geo_body":
    "ኣብኡ ኣብዚ ቦታ ዘሎ ዝኾነ ሰብ፣ ኣብ ህዝባዊ ሪለያት ኢንተርነት እውን፣ ከንብቦ ይኽእል፣ ክምለስ ድማ ኣይክእልን።",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "መርበብ ይጅመር ኣሎ…",
  "mesh.banner.no_bluetooth": "ኣብዚ መሳርሒ ብሉቱዝ የለን · ኢንተርነት ጥራይ",
  "mesh.banner.bluetooth_off": "ብሉቱዝ ጠፊኡ · መርበብ ኣይሰርሕን",
  "mesh.banner.bluetooth_off_wifi": "ብሉቱዝ ጠፊኡ · መርበብ ብመገዲ Wi-Fi ይሰርሕ ኣሎ",
  "mesh.banner.permission_needed": "ፍቓድ ብሉቱዝ የድሊ",
  "mesh.banner.blocked": "ብሉቱዝ ኣይተፈቕደን · ኣብ ቅጥዕታት ፍቐድዎ",
  "mesh.banner.advertising_unsupported": "እዚ ስልኪ ንኻልኦት ይርኢ፣ ግን ክርከብ ኣይክእልን",
  "mesh.banner.paused": "መርበብ ደው ኢሉ · ኣብ ዕረፍቲ ኢኹም",
  "mesh.banner.location_off": "ኣቀማምጣ ጠፊኡ · ቻነላት ቦታ ኣብ ቀረባ ጥራይ ይበጽሑ",
  "mesh.banner.battery_saver": "ቆጣቢ ባተሪ · ውሑድ ድህሰሳ",
  "mesh.banner.wipe_incomplete":
    "ምጽራግ ኣይተዛዘመን · ገለ ሓበሬታ ተሪፉ ክኸውን ይኽእል፣ ደጊምኩም ምስ ከፈትኩም ዳግማይ ይፍተን",
  "mesh.banner.identity_elsewhere":
    "መንነትኩም ኣብ ካልእ ስልኪ እውን ኣሎ · ነቲ ዘይትጥቀሙሉ ጽረግዎ",
  "mesh.banner.wifi_off": "Wi-Fi ጠፊኡ · ዓበይቲ ፋይላት ዝያዳ ይድንጉዩ",
  "mesh.banner.clock_skew": "ሰዓት ናይዚ ስልኪ ጌጋ እዩ · ዕለትን ሰዓትን ናብ ኣውቶማቲክ ኣቐምጡ",
  "mesh.banner.internet_off": "ኢንተርነት ጠፊኡ · ብሉቱዝ ጥራይ",
  "mesh.banner.relaying": "ኣብ ቀረባ ሰብ የለን · ብመገዲ Nostr ይመሓላለፍ",
  "mesh.banner.tor": "Tor በሪሁ ኣሎ · ትራፊክ ኢንተርነት ብመገዲ Tor ይኸይድ",
  "mesh.banner.tor_starting": "Tor ይጅመር ኣሎ · ይራኸብ ኣሎ",
  "mesh.banner.tor_blocked": "Tor ክራኸብ ኣይከኣለን · መርበብ ግን ይሰርሕ",
  "mesh.banner.gateway": "ኣፍደገ ኢንተርነት በሪሁ ኣሎ · ንኣብ ቀረባ ዘለዉ ሰባት የመሓላልፍ",
  "mesh.banner.bridge": "ድልድል መርበብ በሪሁ ኣሎ · ህዝባዊ ዕላል ተራኺቡ",
  "mesh.banner.background_limits": "{brand} ኣብ ድሕረ ባይታ ንመርበብ ደው ከብሎ ይኽእል",
  "mesh.banner.action.turn_on": "ኣብርህ",
  "mesh.banner.action.allow": "ፍቐድ",
  "mesh.banner.action.resume": "ቀጽል",
  "mesh.banner.action.fix": "ኣዕሪ",
  "mesh.banner.hint.resume": "መርበብ ዳግማይ ይጅምር",
  "mesh.banner.hint.enable_bluetooth": "Android ብሉቱዝ ከብርህ ይሓትት",
  "mesh.banner.hint.app_settings": "ፍቓዳት Airhop ኣብ ቅጥዕታት ስርዓት ይኸፍት",
  "mesh.banner.hint.battery_settings": "ቅጥዕታት ንጥፈት ድሕረ ባይታ ናይዚ ስልኪ ይኸፍት",
  "mesh.banner.hint.tor_settings": "ቅጥዕታት Tor ናይ Airhop ይኸፍት",
  "mesh.banner.hint.enable_location":
    "ፍቓድ ኣቀማምጣ ይሓትት፣ ወይ ኣብ ቅጥዕታት ብኸመይ ከም ዝፍቐድ ይገልጽ",
  "mesh.banner.dismiss": "ኣርሕቕ: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ነዚ መዘኻኸሪ ንሓዋሩ ይሓብኦ",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "ኣብ ቀረባ ዘለዉ ሰባት ይድህሰሱ ኣለዉ…",
  "mesh.radar.starting": "መርበብ ይጅመር ኣሎ…",
  "mesh.radar.no_bluetooth": "ኣብዚ መሳርሒ ብሉቱዝ የለን",
  "mesh.radar.bluetooth_off": "ብሉቱዝ ጠፊኡ · ኣይድህስስን ኣሎ",
  "mesh.radar.permission_needed": "ፍቓድ ብሉቱዝ የድሊ",
  "mesh.radar.blocked": "ብሉቱዝ ኣይተፈቕደን",
  "mesh.radar.hint_rings": "ክቢታት ሓይሊ ምልክት BLE የርእዩ፣ ርሕቀት ኣይኮነን",
  "mesh.radar.hint_checking": "ብሉቱዝን ፍቓዳትን ይረኣዩ ኣለዉ",
  "mesh.radar.hint_internet": "መልእኽትታት ሕጂ እውን ብኢንተርነት ይጓዓዙ",
  "mesh.radar.hint_turn_on": "ሰባት ንምርካብ ብሉቱዝ ኣብርሁ",
  "mesh.radar.hint_allow": "ሰባት ንምርካብ ብሉቱዝ ፍቐዱ",
  "mesh.radar.hint_allow_settings": "ሰባት ንምርካብ ኣብ ቅጥዕታት ብሉቱዝ ፍቐዱ",
  "mesh.radar.signal_strong": "ሓያል",
  "mesh.radar.signal_medium": "ማእከላይ",
  "mesh.radar.signal_weak": "ድኹም",
  "mesh.radar.you_center": "ንስኹም፣ ኣብ ማእከል መርበብ",
  "mesh.radar.sonar_hint": "ድምጺ ሶናር የስምዕ። ድህሰሳ ድሮ ቀጻሊ እዩ።",
  "mesh.radar.paused": "መርበብ ደው ኢሉ · ኣብ ዕረፍቲ ኢኹም",
  "mesh.radar.ring_hint": "ቦታ ክቢ ሓይሊ ምልክት የርኢ፣ ርሕቀት ኣይኮነን",
  "mesh.radar.set_online": "ሰባት ንምርካብ ኣብ ገጽ «ንስኹም» ኩነታትኩም ናብ «ኣብ መስመር» ቀይሩ",
  "mesh.radar.peer_in_range": "{name}፣ ኣብ ውሽጢ ርሕቀት",
  "mesh.radar.peer_recent": "{name}፣ ቅድሚ ሓጺር ግዜ ዝተረኣየ",
  "mesh.radar.relay_in_range": "{name}፣ መመሓላለፊ መሳርሒ፣ ኣብ ውሽጢ ርሕቀት",
  "mesh.radar.relay_recent": "{name}፣ መመሓላለፊ መሳርሒ፣ ቅድሚ ሓጺር ግዜ ዝተረኣየ",
  "mesh.radar.peer_hint": "ነዚ ሰብ መልእኽቲ ንምስዳድ ወይ ንምኽፋል ኣማራጺታት ይኸፍት",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "ኣብ ቀረባ ሰብ የለን",
  "mesh.peer.none_desc":
    "ኣብ ውሽጢ ርሕቀት ብሉቱዝ ዘለዉ ካልኦት መሳርሒታት Airhop ወይ bitchat ኣብዚ ይርኣዩ።",
  "mesh.peer.id_copied": "መለለዪ ኣቻ ተቐዲሑ",
  "mesh.peer.copy_id": "መለለዪ ኣቻ ቅዳሕ",
  "mesh.peer.their_name": "ስሞም {name}",
  "mesh.peer.in_range": "ኣብ ውሽጢ ርሕቀት",
  "mesh.peer.relay": "መመሓላለፊ መሳርሒ",
  "mesh.peer.relay_body":
    "ሓደ ሰብ መርበብ ንምስፋሕ ዝገደፎ ዝሰርሕ ሬድዮ። ከንብቦም ዘይክእል መልእኽትታት ይስከም። ኣብዚ መልእኽቲ ዝስደደሉ ሰብ የለን።",
  "mesh.peer.relay_firmware": "ፈርምዌር {version}",
  "mesh.peer.relay_named": "{name}፣ መመሓላለፊ መሳርሒ",
  "mesh.peer.send_dm": "ቀጥታዊ መልእኽቲ ስደድ",
  "mesh.peer.message": "መልእኽቲ",
  "mesh.peer.send_sats": "ecash ስደድ",
  "mesh.peer.view_peer_online": "ሰብ {name} ርአ፣ ኣብ መስመር",
  "mesh.peer.view_relay_online": "ሰብ {name} ርአ፣ ኣብ መስመር፣ መመሓላለፊ መሳርሒ",
  "mesh.peer.last_seen_at": "መወዳእታ ዝተረኣየሉ: {ago}",
  "mesh.peer.direct": "ቀጥታዊ ምትእስሳር",
  "mesh.peer.check_distance": "ርሕቀት ፈትሽ",
  "mesh.peer.checking": "ይፍተሽ ኣሎ",
  "mesh.peer.no_reply": "መልሲ የለን",
  "mesh.peer.no_reply_hint": "ተንቀሳቒሶም ክኾኑ፣ ወይ ኣፕ ናቶም መልሲ ዘይህብ ክኸውን ይኽእል",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "ክልል",
  "mesh.level.province": "ዞባ",
  "mesh.level.city": "ከተማ",
  "mesh.level.neighborhood": "ከባቢ",
  "mesh.level.block": "ጎደና",
  "mesh.level.building": "ህንጻ",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ንምጥቃም ድሉው",
  "wallet.balance.unit_hint": "ኣብ መንጎ ሳቶሺን ቢትኮይንን የቐያይር",
  "wallet.balance.a11y": "ዘሎ ገንዘብ {value} {unit}",
  "wallet.balance.locked":
    "መኽዘን ቦርሳ ተቖሊፉ ኣሎ። ecash ናትኩም ኣብ ዝተመስጠረ ፋይል እዩ ዝዕቀብ፣ መፍትሑ ድማ ኣብ መኽዘን መፍትሕታት ናይቲ መሳርሒ ይርከብ፤ እቲ ፋይል ግን ክኽፈት ኣይከኣለን። ቁልፊ መሳርሒኹም ክፈቱ እሞ Airhop ዳግማይ ክፈቱ።",
  "wallet.balance.tor_blocked":
    "Tor በሪሁ ስለ ዘሎ፣ ሕቶታት ናብ ሓተምቲ ገንዘብ ተኣጊዶም ኣለዉ: ብልሙድ ኢንተርነት ወጺኦም IP ኣድራሻኹም ምስ ecash ናትኩም ምኣሳሰሩ። ብመገዲ መርበብ ምስዳድን ምቕባልን ገና ይሰርሕ። ብዝኾነ ናብ ሓተምቲ ገንዘብ ክትበጽሑ እንተ ደሊኹም፣ ኣብ ቅጥዕታት {setting} ኣብርሁ።",
  "wallet.balance.offline":
    "ብዘይ ኢንተርነት ኢኹም። ገና ንኣብ ቀረባ ዘለዉ ሰባት ክትከፍሉን ቶከናት ክትሰዱን ትኽእሉ ኢኹም።",
  "wallet.balance.internet_off":
    "ኢንተርነት ጠፊኡ ስለ ዘሎ፣ ቦርሳ ኣብ ቀረባ ጥራይ እዩ ዝሰርሕ። ናብ ሓተምቲ ገንዘብ ንምብጻሕ ኣብ ቅጥዕታት {setting} ኣብርሁ።",
  "wallet.balance.unconfirmed_note": "{amount} ገና ብሓታሚ ገንዘብ ኣይጸደቐን",
  "wallet.balance.reserved_note": "{amount} ኣብ መገዲ ንዘሎ ምስዳድ ተዓቂቡ",
  "wallet.balance.other_mint_note": "{amount} ኣብ ካልእ ሕሳብ ሓታሚ ገንዘብ",
  "wallet.balance.test_mint_note":
    "ካብ ናይ ፈተነ ሓታሚ ገንዘብ ዝመጸ ናይ ጸወታ ገንዘብ የጠቓልል። ቢትኮይን ኣይኮነን፣ ክውጻእ ድማ ኣይክእልን።",
  "wallet.token": "ቶከን",
  "wallet.action.send_disabled": "ecash ቶከን ስደድ፣ ዘሎ ገንዘብ ባዶ ክኸውን ከሎ ኣይርከብን",
  "wallet.action.scan": "ኣንብብ",
  "wallet.action.scan_a11y": "ቶከን፣ ሕቶ ክፍሊት ወይ npub ኣንብብ",
  "wallet.choose.paste": "ቶከን ለጥፍ",
  "wallet.choose.paste_desc": "ብዘይ ኢንተርነት ይሰርሕ",
  "wallet.choose.scan": "QR ኮድ ኣንብብ",
  "wallet.choose.scan_desc": "ካብ ዝኾነ ቦርሳ ዝመጸ ናይ Cashu ቶከን",
  "wallet.choose.topup": "ብመገዲ Lightning ምላእ",
  "wallet.choose.topup_desc": "ካብ ዝኾነ ቦርሳ Lightning ሕቶ ክፍሊት ክፈሉ",
  "wallet.choose.token": "ቶከን ፍጠር",
  "wallet.choose.token_desc": "ኣካፍልዎ ወይ QR ኮድ ኣርእዩ፣ ብዘይ ኢንተርነት እውን",
  "wallet.choose.zap": "ናብ ርክብ Nostr zap ስደድ",
  "wallet.choose.zap_desc": "ናብ npub ናቶም፣ ብመገዲ ኢንተርነት",
  "wallet.choose.invoice": "ሕቶ ክፍሊት Lightning ክፈል",
  "wallet.choose.invoice_desc": "ናብ ዝኾነ ቦርሳ Lightning ኣውጽኡ",
  "wallet.choose.tor_paused": "Tor በሪሁ ከሎ ደው ኢሉ",
  "wallet.choose.offline": "ኢንተርነት የድሊ",
  "wallet.choose.internet_off": "ኢንተርነት ጠፊኡ",
  "wallet.choose.needs_mint": "መጀመርታ ሓታሚ ገንዘብ ወስኽ",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ቶከን ምስራሕ ኣይተኻእለን",
  "wallet.send.unverified_note": "ገለ ካብዚ ክፍሊት ሓታሚ ገንዘብ ገና ዘየጽደቖ ecash እዩ።",
  "wallet.send.title": "ecash ምስዳድ",
  "wallet.send.amount_in": "መጠን ({unit})",
  "wallet.send.body":
    "ካብቲ ድሮ ዘሎኩም ecash ብዘይ ኢንተርነት ይስራሕ። እቲ ቶከን ከም ዝበጽሐ ክሳብ ተጽድቑ፣ ካብ ዘሎኩም ገንዘብ ንሓዋሩ ዝወጽእ የለን።",
  "wallet.send.fee_note":
    "{spend} {unit} ካብ ዘሎኩም ገንዘብ ይወጽእ፤ እቲ ተወሳኺ {fee} ነቲ ብዘይኡ ንሶም ምኸፈልዎ ክፍሊት ሓታሚ ገንዘብ ይሽፍን",
  "wallet.send.qr_too_big":
    "እዚ ቶከን ናብ ኣዝዮም ብዙሓት ሳናቲም ስለ ዝተኸፋፈለ ኣብ QR ኮድ ክኣቱ ኣይክእልን። ኣብ ክንድኡ ኣካፍልዎ ወይ ቅድሕዎ፣ ወይ ንምእካብ ኣብ ሓታሚ ገንዘብ ኣሐድሱ።",
  "wallet.send.bearer_note":
    "ነዚ ጽሑፍ ዝሓዘ ዝኾነ ሰብ ዋና እቲ ገንዘብ እዩ። እቶም ሳናቲም ተዓቂቦም እምበር ኣይወጹን: ናብ ሓደ ሰብ እንተ ዘይበጺሑ ኣብ «ንጥፈታት» መሊስኩም ክትወስድዎም ትኽእሉ።",
  "wallet.send.qr_too_big_short":
    "እዚ ቶከን ናብ ኣዝዮም ብዙሓት ሳናቲም ስለ ዝተኸፋፈለ ኣብ QR ኮድ ክኣቱ ኣይክእልን። ኣብ ክንድኡ ኣካፍልዎ ወይ ቅድሕዎ።",
  "wallet.send.scan_note":
    "ነዚ ብቦርሳኦም ከንብብዎ ሕተትዎም። ከም ዝበጽሐ ክሳብ ተጽድቑ፣ ገና መሊስኩም ክትወስድዎ ትኽእሉ።",
  "wallet.send.mesh_note":
    "እቲ ቶከን ከም ዝተመስጠረ ቀጥታዊ መልእኽቲ ብመገዲ መርበብ ይኸይድ። ኢንተርነት ኣየድልን።",
  "wallet.send.no_peers_note":
    "ኣብ ቀረባ ዘለዉ መሳርሒታት ንምርካብ ገጽ «መርበብ» ክፈቱ፣ ወይ ነቲ ቶከን ብኻልእ መገዲ ኣካፍሉ።",
  "wallet.send.send_to": "ናብ {name} ስደድ",
  "wallet.send.memo": "መዘኻኸሪ (ግዴታ ኣይኮነን፣ ምስቲ ቶከን ይጓዓዝ)",
  "wallet.send.building": "ይስራሕ ኣሎ…",
  "wallet.send.build": "ቶከን ስራሕ",
  "wallet.send.inexact_body":
    "ሳናቲምኩም ብዘይ ኢንተርነት ልክዕ {amount} {unit} ክገብሩ ኣይክእሉን። ክትሰርሕዎ እትኽእሉ ዝነኣሰ ቶከን {spend} {unit} እዩ፣ ብዘይ ኢንተርነት ድማ መልሲ ገንዘብ የለን: እቲ ተወሳኺ {extra} {unit} ናብ ተቐባሊ ይኸይድ።",
  "wallet.send.send_amount": "{amount} ስደድ",
  "wallet.send.sent_to": "{amount} {unit} ናብ {name} ተሰዲዱ",
  "wallet.send.sent_to_body":
    "{route} ከም ዝበጽሖም ክሳብ ተጽድቑ፣ ወይ ሓታሚ ገንዘብ እቲ ቶከን ከም ዝተለወጠ ክሳብ ዝሕብር፣ ካብ «ንጥፈታት» መሊስኩም ክትወስድዎ ትኽእሉ።",
  "wallet.send.copy_token": "ቶከን ቅዳሕ",
  "wallet.send.share_token": "ቶከን ኣካፍል",
  "wallet.send.open_in_wallet": "ነዚ ቶከን ኣብ ካልእ ቦርሳ ክፈት",
  "wallet.send.open_in_wallet_short": "ኣብ ቦርሳ ክፈት",
  "wallet.send.to_peer": "ቶከን ናብ ኣብ ቀረባ ዘሎ ሰብ ስደድ",
  "wallet.send.to_peer_short": "ናብ ሰብ ስደድ",
  "wallet.send.mark_delivered": "ከም ዝበጽሐ ኣጽድቕ",
  "wallet.send.they_got_it": "በጺሕዎም",
  "wallet.send.keep_pending": "ነዚ ምስዳድ ኣብ ምጽባይ ግደፎ",
  "wallet.send.decide_later": "ደሓር ወስን",
  "wallet.send.no_peers": "ኣብ ውሽጢ ርሕቀት ሰብ የለን",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "እዚ ናይ ገዛእ ርእስኹም ክፍሊት እዩ",
  "wallet.receive.own_payment_body":
    "እዞም ሳናቲም ገና ንዘይወዳእኩምዎ ምስዳድ ተዓቂቦም ስለ ዘለዉ፣ ዝውሰድ የለን። ብቐጥታ ናብ ዘሎኩም ገንዘብ ንምምላሶም ኣብቲ ክፍሊት «መሊስካ ውሰድ» ተጠቐሙ።",
  "wallet.receive.already_have": "ድሮ ኣብ ቦርሳኹም ኣሎ",
  "wallet.receive.already_have_body":
    "ኣብዚ ቶከን ዘሎ ኩሉ ድሮ ኣብዚ ተዓቂቡ ስለ ዘሎ፣ ዝተወሰኸ የለን። ዘሎ ገንዘብ ኣይተቐየረን።",
  "wallet.receive.claiming": "ገና ንሓታሚ ገንዘብ ይጽበ ኣሎ",
  "wallet.receive.claiming_body":
    "ቅድም ዝተገብረ ምውሳድ ናይዚ ቶከን ገና ብሓታሚ ገንዘብ ስለ ዘይጸደቐ፣ ሓድሽ ዝተሰደደ የለን። ቦርሳ ባዕሉ ይዛዝሞ። ሓታሚ ገንዘብ ፈጺሙ እንተ ዘይተቐበሎ፣ ደጊምኩም ክትወስድዎ ትኽእሉ።",
  "wallet.receive.stored_unconfirmed":
    "ካብ {mint} ተዓቂቡ፣ ግን ገና ብሓታሚ ገንዘብ ኣይጸደቐን ({reason})።",
  "wallet.receive.offline": "ብዘይ ኢንተርነት",
  "wallet.receive.redeemed_here":
    "ኣብ {mint} ተለዊጡ። እዚ ecash ሕጂ ናትኩም ጥራይ እዩ: ናይ ሰዳዲ ቅዳሕ ድሕሪ ሕጂ ኣይሰርሕን።",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "ኣብ {mint} ተለዊጡ። ሕጂ ብዘይ ጥርጥር ናትኩም እዩ: ናይ ሰዳዲ ቅዳሕ ናይዚ ቶከን ድሕሪ ሕጂ ኣይሰርሕን።",
  "wallet.receive.pending_unconfirmed":
    "ካብ {mint} ተዓቂቡ፣ ግን ሓታሚ ገንዘብ ገና ከም ዘይወጸ ኣየጽደቐን። ክታሙ ቅኑዕ እዩ፣ ስለዚ እቲ ቶከን ሓቀኛ እዩ። ኢንተርነት ምስ ረኸብኩም ብሓታሚ ገንዘብ ባዕሉ ክጸድቕ እዩ።",
  "wallet.receive.dleq_ok": "ክታም ሓታሚ ገንዘብ ቅኑዕ እዩ፣ ስለዚ እቲ ቶከን ሓቀኛ እዩ።",
  "wallet.receive.dleq_warning":
    "ብኢንተርነት ክሳብ ዝጸድቕ፣ ሰዳዲ ብመትከል ኣብ ካልእ ቦታ ተጠቒሙሉ ክኸውን ይኽእል።",
  "wallet.receive.failed": "ምቕባል ኣይተኻእለን",
  "wallet.receive.title": "ecash ምቕባል",
  "wallet.receive.body":
    "ናይ Cashu ቶከን ለጥፉ። ኢንተርነት እንተሎ ብቐጥታ ኣብ ሓታሚ ገንዘብ ይልወጥ፤ ኢንተርነት እንተ ዘየለ ይዕቀብ፣ ኢንተርነት ምስ ረኸብኩም ድማ ብሓታሚ ገንዘብ ባዕሉ ይጸድቕ።",
  "wallet.receive.scan": "ናይ ecash QR ኮድ ኣንብብ",
  "wallet.receive.receiving": "ይቕበል ኣሎ…",
  "wallet.receive.paste": "ካብ ክሊፕቦርድ ለጥፍ",
  "wallet.receive.trust_mint_body":
    "ነቲ ዘካይዶ ኣካል እንተ ኣሚንኩም ጥራይ {mint} ወስኹ: ሓታሚ ገንዘብ ነቲ ecash ናትኩም ዝድግፍ ቢትኮይን ይሕዝ። ንምውሳኹ ሓደ ግዜ ኢንተርነት የድሊ፤ ድሕሪኡ ቶከናቱ ብዘይ ኢንተርነት ክትቕበልዎም ትኽእሉ።",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body": "Nutzap ካብ {from}… በጺሑ፣ ተለዊጡ ድማ ናብ ቦርሳኹም ኣትዩ።",
  "wallet.zap.title": "ናብ መንነት Nostr zap ምስዳድ",
  "wallet.zap.not_npub": "npub ኣይኮነን",
  "wallet.zap.bad_key": "ጌጋ መፍትሕ",
  "wallet.zap.invalid_pubkey": "ዘይቅኑዕ ህዝባዊ መፍትሕ",
  "wallet.zap.invalid_pubkey_body":
    "npub1… ወይ 64 ፊደላት ዘለዎ hex ህዝባዊ መፍትሕ Nostr ኣእትዉ።",
  "wallet.zap.sent": "Nutzap ተሰዲዱ",
  "wallet.zap.body":
    "ሓበሬታ nutzap ናይ NIP-61 እንተ ዘርጊሖም፣ እቲ ecash ካልእ ሰብ ከይጥቀመሉ ኣብ መፍትሖም ይቖለፍ፣ ድሕሪኡ ድማ ክምለስ ኣይክእልን። እንተ ዘይኮይኑ፣ ኣብ ክንድኡ ከም መሊስኩም ክትወስድዎ እትኽእሉ ቶከን ይኸይድ። ኣየናይ ከም ዝተፈጸመ ክሕበረኩም እዩ።",
  "wallet.zap.contact": "ናብ {name} zap ስደድ",
  "wallet.zap.pubkey_placeholder": "npub1… ወይ 64 ፊደላት hex",
  "wallet.zap.sending": "ይስደድ ኣሎ…",
  "wallet.nostr.copied_body":
    "ነዚ ንሓደ ሰብ ሃብዎ፣ ብዘይ ብሉቱዝ ካብ Airhop ወይ ካልእ ዝኾነ ቦርሳ Nostr zap ክሰዱልኩም ይኽእሉ።",
  "wallet.nostr.copy_key": "ሰባት zap ክሰዱልኩም ናይ Nostr መፍትሕኩም ቅዳሕ",
  "wallet.nostr.your_key": "ናይ Nostr መፍትሕኩም",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ሓታሚ ገንዘብ ተወሲኹ",
  "wallet.mint.add_failed": "ሓታሚ ገንዘብ ምውሳኽ ኣይተኻእለን",
  "wallet.mint.added_named": "{name} ተወሲኹ",
  "wallet.mint.added_body":
    "{mint} {units} ይሓትም። መፍትሕታቱ ኣብዚ መሳርሒ ተዓቂቦም ስለ ዘለዉ፣ ካብኡ ዝመጹ ቶከናት ሕጂ ብዘይ ኢንተርነት እውን ክረጋገጹ ይኽእሉ።",
  "wallet.mint.remove_plain":
    "{mint} ካብ ቦርሳኹም ከተልግስዎ ትደልዩ ዶ? ዝተዓቀቡ መፍትሕታቱ እውን ምስኡ ይኸዱ፣ ስለዚ ካብኡ ዝመጹ ቶከናት ድሕሪ ሕጂ ብዘይ ኢንተርነት ክረጋገጹ ኣይክእሉን።",
  "wallet.mint.remove_holdings":
    "{mint} ዝሓዞ:\n{holdings}\nምልጋሱ ነዚ ኩሉ ካብዚ መሳርሒ ይድምስሶ። መጀመርታ ኣውጽእዎ ወይ ስደድዎ።",
  "wallet.mint.title": "ሓተምቲ ገንዘብ",
  "wallet.mint.none_desc":
    "ሓታሚ ገንዘብ ecash ናትኩም ይሓትምን ይልውጥን። ብመገዲ Lightning ንምምላእ ወይ ካብኡ ቶከናት ንምቕባል ሓደ ወስኹ።",
  "wallet.mint.add": "ሓታሚ ገንዘብ ወስኽ",
  "wallet.mint.add_body":
    "ሓታሚ ገንዘብ ነቲ ecash ናትኩም ዝድግፍ ቢትኮይን ይሕዝ፣ ስለዚ ነቲ ኣብኡ እትዕቅብዎ ገንዘብ ክትኣምንዎ እትኽእሉ ሓደ ምረጹ። URL ቅድሚ ምዕቃቡ ይፍተሽ። ንሓደ ሰብ ክትኣምኑ እንተ ዘይደሊኹም፣ ብመገዲ Nutshell ናይ ገዛእ ርእስኹም ኣካይዱ።",
  "wallet.mint.consolidate_body":
    "ሓደ ቶከን ሓደ ሓታሚ ገንዘብ ጥራይ እዩ ክጠቅስ ዝኽእል፣ ስለዚ ኣብ ብዙሓት ዝተኸፋፈለ ገንዘብ፣ እቲ ዝዓበየ ካብ ዝሕዞ ዝበዝሐ መጠን ክኸፍል ኣይክእልን። Airhop ከሰጋግሮ ይኽእል: ነፍሲ ወከፍ ካልእ ሓታሚ ገንዘብ ነቲ እትመርጽዎ ዘውጽኦ ሕቶ ክፍሊት Lightning ይኸፍል። ንእሽቶ ክፍሊት መስመር የኽፍል፣ ኢንተርነት ድማ የድሊ።",
  "wallet.mint.add_short": "ሓታሚ ገንዘብ ወስኽ",
  "wallet.mint.checking": "ይፍተሽ ኣሎ…",
  "wallet.mint.remove_with_balance": "ገንዘብ ዝሓዘ ሓታሚ ገንዘብ ከተልግሱ ትደልዩ?",
  "wallet.mint.remove": "ሓታሚ ገንዘብ ኣልግስ",
  "wallet.mint.delete_anyway": "ብዝኾነ ደምስስ",
  "wallet.mint.consolidate": "ኩሉ ገንዘብ ናብ ሓደ ሓታሚ ገንዘብ ኣሰጋግር",
  "wallet.mint.confirm_with": "ዘሎ ገንዘብ ምስ {mint} ፈትሽ",
  "wallet.mint.available_amount": "{amount} {unit} ይርከብ",
  "wallet.mint.move_everything_to": "ኩሉ ናብ {mint} ኣሰጋግር",
  "wallet.mint.consolidate_title": "ናብ ሓደ ሓታሚ ገንዘብ ምስግጋር",
  "wallet.mint.moving": "የሰጋግር ኣሎ…",
  "wallet.mint.move": "ኣሰጋግር",
  "wallet.mint.moved": "ተሰጋጊሩ",
  "wallet.mint.moved_body":
    "ድሕሪ {fees} {unit} ክፍሊት መስመር Lightning፣ {amount} {unit} ሕጂ ኣብ {mint} ኣሎ።",
  "wallet.mint.nothing_moved": "ዝተሰጋገረ የለን",
  "wallet.mint.move_pending": "ኣብ መገዲ ኣሎ",
  "wallet.mint.deposit_pending":
    "{amount} {unit} ካብ {mint} ወጺኡ ናብ {target} ኣብ መገዲ ኣሎ። እቲ ምስግጋር ምስ ተወስደ ይበጽሕ፣ ቦርሳ ድማ ደጋጊሙ ይፍትኖ ኣሎ።",
  "wallet.mint.destination": "· መብጽሒ",
  "wallet.mint.will_move": "· ክሰጋገር እዩ",
  "wallet.mint.issued_by": "ዝሓተሞ",
  "wallet.mint.test_badge": "ፈተነ",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "ምምላእ ቦርሳ Airhop",
  "wallet.ln.invoice_failed": "ሕቶ ክፍሊት ምፍጣር ኣይተኻእለን",
  "wallet.ln.price_failed": "ዋጋ ናይዚ ሕቶ ክፍሊት ምፍላጥ ኣይተኻእለን",
  "wallet.ln.paid": "ተኸፊሉ",
  "wallet.ln.deposit_credited":
    "ሕቶ ክፍሊት ተኸፊሉ፣ {mint} ድማ {amount} {unit} ሓቲሙ። እዚ ገንዘብ ጸዲቑ እዩ: ብዘይ ኢንተርነት ብቕጽበት ክትጥቀሙሉ ትኽእሉ።",
  "wallet.ln.withdrawn":
    "{amount} {unit} ብመገዲ Lightning ተኸፊሉ። ሓታሚ ገንዘብ {fee} {unit} ክፍሊት መስመር ወሲዱ።",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} ብመገዲ Lightning ተኸፊሉ። ሓታሚ ገንዘብ {fee} {unit} ክፍሊት መስመር ወሲዱ፣ ካብቲ ዝተዓቀበ ድማ {change} {unit} ናብ ዘሎኩም ገንዘብ መሊሱ።",
  "wallet.ln.payment_failed": "ክፍሊት ኣይተዓወተን",
  "wallet.ln.deposit_body":
    "ሓታሚ ገንዘብ ሕቶ ክፍሊት ይህበኩም። ካብ ዝኾነ ቦርሳ Lightning ክፈልዎ፣ እቶም sats ድማ ብዘይ ኢንተርነት ክትጥቀሙሉ እትኽእሉ ecash ኮይኖም ይምለሱ።",
  "wallet.ln.pay_invoice_for":
    "ነዚ ሕቶ ክፍሊት ናይ {amount} {unit} ክፈሉ። ቦርሳ ነቲ ክፍሊት ይከታተል ኣሎ፣ ecash ናትኩም ድማ ባዕሉ ከሕትም እዩ።",
  "wallet.ln.expired_body":
    "ግዜ ናይዚ ሕቶ ክፍሊት ሓሊፉ። ድሮ ከፊልኩምዎ እንተ ኴንኩም፣ እቲ ገንዘብ ባዕሉ ናብ ቦርሳኹም ይኣቱ።",
  "wallet.ln.waiting_expires": "ክፍሊት ይጽበ ኣሎ · ኣብ ውሽጢ {countdown} ግዜኡ ይሓልፍ",
  "wallet.ln.withdraw_body":
    "ናይ bolt11 ሕቶ ክፍሊት ለጥፉ፣ ሓታሚ ገንዘብ ድማ ካብ ecash ናትኩም ይኸፍሎ። መጀመርታ ንክፍሊት መስመር ዝዕቀብ መጠን ይሕበረኩም፤ እቲ መስመር ዘይተጠቐመሉ ዝኾነ ናብ ዘሎኩም ገንዘብ ይምለስ።",
  "wallet.ln.up_to": "ክሳብ {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} ክፈል",
  "wallet.ln.deposit_title": "ብመገዲ Lightning ምምላእ",
  "wallet.ln.amount_placeholder": "መጠን (sats)",
  "wallet.ln.requesting": "ይሕተት ኣሎ…",
  "wallet.ln.get_invoice": "ሕቶ ክፍሊት ውሰድ",
  "wallet.ln.copy_invoice": "ሕቶ ክፍሊት ቅዳሕ",
  "wallet.ln.open_wallet": "ኣብ ቦርሳ Lightning ክፈት",
  "wallet.ln.open_wallet_short": "ኣብ ቦርሳ ክፈት",
  "wallet.ln.waiting": "ክፍሊት ይጽበ ኣሎ…",
  "wallet.ln.new_invoice": "ሓድሽ ሕቶ ክፍሊት ፍጠር",
  "wallet.ln.new_invoice_short": "ሓድሽ ሕቶ ክፍሊት",
  "wallet.ln.withdraw_title": "ናብ Lightning ምውጻእ",
  "wallet.ln.scan_invoice": "QR ኮድ ሕቶ ክፍሊት Lightning ኣንብብ",
  "wallet.ln.paid_from": "ምንጪ ክፍሊት",
  "wallet.ln.invoice": "ሕቶ ክፍሊት",
  "wallet.ln.routing_reserve": "ንክፍሊት መስመር ዝተዓቀበ",
  "wallet.ln.reserved": "ካብ ዘሎ ገንዘብ ዝተዓቀበ",
  "wallet.ln.paying": "ይኸፍል ኣሎ…",
  "wallet.ln.get_quote": "ዋጋ ሕተት",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "ተጠባባቒ ቅዳሕ ምድላው ኣይተኻእለን",
  "wallet.backup.on": "ተጠባባቒ ቅዳሕ በሪሁ",
  "wallet.backup.on_body":
    "ዘሎኩም ገንዘብ ሕጂ ካብተን ዓሰርተው ክልተ ቃላት ዳግማይ ክህነጽ ይኽእል።\n\nካልእ ሰብ ዝሃበኩም ዝኾነ ነገር ኣብ ሓታሚ ገንዘብ ክሳብ ተሐድሱ ካብቲ ሓረግ ወጻኢ ይጸንሕ፣ ምምላስ ድማ ዝርዝር ናይቶም እትጥቀሙሎም ሓተምቲ ገንዘብ የድልዮ፣ ስለዚ ኣብ ጥቓ እተን ቃላት ጽሒፍኩም ሓዝዎ።",
  "wallet.backup.no_phrase": "ዝተዓቀበ ሓረግ የለን",
  "wallet.backup.no_phrase_body":
    "ሓረግ ምምላስ ካብ መኽዘን መፍትሕታት ናይቲ መሳርሒ ክንበብ ኣይከኣለን። ቁልፊ እቲ መሳርሒ ክፈቱ እሞ ዳግማይ ፈትኑ።",
  "wallet.backup.replace_title": "ሕጂ ዘሎ ሓረግኩም ይተካእ?",
  "wallet.backup.replace_body":
    "ድሮ ሓረግ ምምላስ ኣሎኩም። ብኻልእ ሓረግ ምምላስ ነዚ ይትክኦ። ብናይ ቀደም ሓረግ ዝተሸፈኑ ሳናቲም ኣብዚ መሳርሒ ንምጥቃም ድሉዋት ኮይኖም ይጸንሑ፣ ግን ድሕሪ ሕጂ ብሓረግ ክምለሱ ኣይክእሉን፣ ስለዚ ቅድሚ ምቕጻልኩም ነተን ናይ ቀደም ቃላት ጽሒፍኩምወን ምህላውኩም ኣረጋግጹ።",
  "wallet.backup.replace": "ተካእ",
  "wallet.backup.replace_unseen_body":
    "እዚ ቦርሳ ድሮ ሓረግ ምምላስ ኣለዎ፣ ክዳሎ ከሎ ንዓኹም ዝተሰርሐ፣ ሳናቲምኩም ድማ ብእኡ እዮም ተፈጢሮም። ብኻልእ ሓረግ ምምላስ ንሓዋሩ ይትክኦ። እቶም ሳናቲም ኣብዚ መሳርሒ ንምጥቃም ድሉዋት ኮይኖም ይጸንሑ፣ ነፍሲ ወከፍ ሓታሚ ገንዘብ ኣብ ዝሕደሰሉ ዝቕጽል ግዜ ድማ ናብቲ ሓድሽ ሓረግ ይሰጋገሩ።",
  "wallet.backup.invalid_phrase": "እዚ ሓረግ ቅኑዕ ኣይኮነን",
  "wallet.backup.invalid_phrase_body":
    "እቲ ሓረግ ውሽጣዊ መረጋገጺ ኣለዎ፣ እዚ ድማ ኣይሓለፈን። ጌጋ ዝተጻሕፈ፣ ዝጎደለ ወይ ቦታኡ ዝተቐያየረ ቃል እንተሎ ፈትሹ።",
  "wallet.backup.not_bip39": "እዚኦም ናይ BIP-39 ቃላት ኣይኮኑን: {words}። ኣጻሕፋኦም ፈትሹ።",
  "wallet.backup.add_mint_first": "መጀመርታ ሓታሚ ገንዘብ ወስኽ",
  "wallet.backup.add_mint_first_body":
    "ምምላስ ንሓታሚ ገንዘብ ኣየኖት ሳናቲም ንዓኹም ከም ዝኸተመ ብምሕታት እዩ ዝሰርሕ፣ ስለዚ ንኣየናይ ሓታሚ ገንዘብ ከም ዝሓትት ክፈልጥ ኣለዎ። ነቶም እትጥቀሙሎም ዝነበርኩም ሓተምቲ ገንዘብ ወስኹ፣ ድሕሪኡ ኣምልሱ።",
  "wallet.backup.restore_failed": "ምምላስ ኣይተዓወተን",
  "wallet.backup.phrase": "ሓረግ ምምላስ",
  "wallet.backup.auth_prompt": "ሓረግ ምምላስኩም ንምርኣይ ንስኹም ምዃንኩም ኣርእዩ",
  "wallet.backup.state_unconfirmed": "ተጠባባቒ ቅዳሕ በሪሁ፣ ግን ኣይጸደቐን",
  "wallet.backup.state_off": "ተጠባባቒ ቅዳሕ ጠፊኡ",
  "wallet.backup.badge_on": "በሪሁ",
  "wallet.backup.badge_unconfirmed": "ዘይጸደቐ",
  "wallet.backup.badge_off": "ጠፊኡ",
  "wallet.backup.view": "ሓረግ ምምላስ ርአ",
  "wallet.backup.setup": "ሓረግ ምምላስ ኣዳሉ",
  "wallet.backup.view_short": "ሓረግ ርአ",
  "wallet.backup.setup_short": "ኣዳሉ",
  "wallet.backup.restore": "ካብ ሓረግ ምምላስ ቦርሳ ኣምልስ",
  "wallet.backup.restore_short": "ኣምልስ",
  "wallet.backup.setup_title": "ሓረግ ምምላስ ምድላው",
  "wallet.backup.on_body_short":
    "ዘሎኩም ገንዘብ ካብተን ዓሰርተው ክልተ ቃላትኩም ኣብ ሓድሽ መሳርሒ ዳግማይ ክህነጽ ይኽእል።",
  "wallet.backup.unconfirmed_body":
    "ዝተጻሕፈ ቅዳሕ ፈጺምኩም ኣየጽደቕኩምን። ሕጂ እተን ቃላት ኣብዚ ስልኪ ጥራይ እየን ዘለዋ፣ ተጠባባቒ ቅዳሕ ግን እዚ ስልኪ እንተ ጠፍአ ንኽተርፍ እዩ ዝግበር። ነቲ ሓረግ ርኣዩ እሞ ጽሓፍዎ።",
  "wallet.backup.not_covered":
    "{amount} ገና ኣይተሸፈነን። ዝተዋህቡኹም ሳናቲም ምስጢራት ናይቲ ዝሰደዶም ሰብ ስለ ዝሓዙ፣ ምስ ተቐየሩ ጥራይ እዮም ኣብ ትሕቲ ሓረግኩም ዝኣትዉ። ንምውሓሶም ሓደ ሓታሚ ገንዘብ ኣሐድሱ።",
  "wallet.backup.off_body":
    "ecash ናትኩም ኣብዚ ስልኪ ጥራይ እዩ ዘሎ። እዚ ስልኪ እንተ ጠፊኡኩም፣ ንስኹም እውን ከይተረፍኩም፣ ሓደ እኳ ነቲ ገንዘብ ክመልሶ ኣይክእልን። ሓረግ ምምላስ ኣብ ዝኾነ ቦታ ዘሎኩም ገንዘብ ዳግማይ ክሃንጽ ዝኽእል ዓሰርተው ክልተ ቃላት እዩ።",
  "wallet.backup.about_to_see": "ዓሰርተው ክልተ ቃላት ክትርእዩ ኢኹም። ንሳተን እየን እቲ ገንዘብ።",
  "wallet.backup.exact_order":
    "ዓሰርተው ክልተ ቃላት፣ ብልክዕ በዚ ስርዓት። ዝሓዞን ዝኾነ ሰብ ዘሎኩም ገንዘብ ይሕዝ።",
  "wallet.backup.verify_body":
    "ዝጸሓፎ ሰብ ዘየለ ሓረግ ካብ ሓረግ ዘይምህላው ይኸፍእ፣ ምኽንያቱ ዘየሎ ውሕስና ይመስል። ንምጽዳቕ ክልተ ቃላት።",
  "wallet.backup.verify_mismatch": "እዚ ኣይሰማማዕን። ዝጸሓፍኩምዎ ቅዳሕ ፈትሹ።",
  "wallet.backup.restore_body":
    "ነተን ዓሰርተው ክልተ ቃላት ኣእትዉ። Airhop ሳናቲምኩም ዳግማይ ይፈጥሮም እሞ ንነፍሲ ወከፍ ሓታሚ ገንዘብ ካብኣቶም ኣየኖት ከም ዝኸተመ ይሓትት፣ ስለዚ ዘሎኩም ገንዘብ ካብቲ ሓታሚ ገንዘብ ዝዕቅቦ መዛግብቲ ይምለስ።",
  "wallet.backup.warn_secret":
    "ዘንበበን ዝኾነ ሰብ ዘሎኩም ገንዘብ ክወስድ ይኽእል። ስክሪንሾት ኣይትውሰዱለን፣ ኣብዚ ስልኪ ድማ ኣይተቐምጥወን።",
  "wallet.backup.warn_paper":
    "ኣብ ወረቐት ጽሓፍወን እሞ ኣብ ውሑስ ቦታ ኣቐምጥወን። እቲ ስልኪ እንተ ጠፊኡ፣ Airhop ደጊሙ ከርእየኩም ኣይክእልን።",
  "wallet.backup.warn_scope":
    "ecash ናትኩም ጥራይ እየን ዳግማይ ዝሃንጻ። መንነትኩም፣ ዕላላትኩምን ርክባትኩምን ኣይሽፈኑን።",
  "wallet.backup.warn_mints":
    "ምምላስ ንሓታሚ ገንዘብ ኣየኖት ሳናቲም ከም ዝኸተመ ክሓትት ኣለዎ፣ ስለዚ ዝርዝር ናይቶም እትጥቀሙሎም ሓተምቲ ገንዘብ ኣብ ጥቓ እተን ቃላት ጽሓፍዎ።",
  "wallet.backup.preparing": "ይዳሎ ኣሎ…",
  "wallet.backup.show_phrase": "ሓረገይ ኣርእየኒ",
  "wallet.backup.your_phrase": "ሓረግ ምምላስኩም",
  "wallet.backup.write_down": "ነዚአን ጽሓፍወን",
  "wallet.backup.copy_phrase": "ሓረግ ምምላስ ናብ ክሊፕቦርድ ቅዳሕ",
  "wallet.backup.copy_clipboard": "ናብ ክሊፕቦርድ ቅዳሕ",
  "wallet.backup.written_down": "ጽሒፈየን ኣለኹ",
  "wallet.backup.check_copy": "ቅዳሕኩም ፈትሹ",
  "wallet.backup.confirm": "ኣጽድቕ",
  "wallet.backup.restore_title": "ብሓረግ ምምላስ",
  "wallet.backup.phrase_placeholder": "ዓሰርተው ክልተ ቃላት፣ ብባዶ ቦታ ዝተፈላለያ",
  "wallet.backup.no_mints_yet":
    "ገና ዝተወሰኸ ሓታሚ ገንዘብ የለን። ምምላስ ንሓደ ፍሉይ ሓታሚ ገንዘብ ክሓትት ኣለዎ፣ ስለዚ መጀመርታ ነቶም እትጥቀሙሎም ዝነበርኩም ወስኹ።",
  "wallet.backup.scanning": "ይፍተሽ ኣሎ…",
  "wallet.backup.restore_progress": "{mint} · ስብስብ መፍትሕታት {step} ካብ {total}",
  "wallet.backup.will_scan":
    "ዝፍተሹ: {mints}። ዘይወሰኽኩምዎ ሓታሚ ገንዘብ ፈጺሙ ኣይሕተትን፣ ስለዚ ኣብኡ ዘሎ ገንዘብ ዘይርአ ኮይኑ ይጸንሕ።",
  "wallet.backup.word_n": "ቃል {position}",
  "wallet.backup.unreachable_mints":
    "ክብጻሑ ዘይከኣሉ: {mints}። ኣብኡ ዘሎ ዝኾነ ገንዘብ ገና ኣሎ። ዝሓሸ ምትእስሳር ምስ ረኸብኩም ዳግማይ ፈትኑ።",
  "wallet.backup.nothing_recovered": "ካብቶም ዝተፈተሹ ሓተምቲ ገንዘብ ዝተመልሰ የለን።",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ከም ዝበጽሐ ይጽደቕ?",
  "wallet.delivered.body":
    "እዚ {amount} {unit} ንሓዋሩ ይፈትሖ። ብሓቂ እንተ ዘይበጺሑ፣ መሊስኩም ክትወስድዎ ኣይክትክእሉን ኢኹም።",
  "wallet.delivered.body_generic":
    "እዚ ነቲ ዝተዓቀበ መጠን ንሓዋሩ ይፈትሖ። ብሓቂ እንተ ዘይበጺሑ፣ መሊስኩም ክትወስድዎ ኣይክትክእሉን ኢኹም።",
  "wallet.delivered.cancel": "ገና ኣይበጽሖምን",
  "wallet.delivered.confirm": "በጺሕዎም",
  "wallet.reclaim.title": "ነዚ ቶከን መሊስኩም ትወስድዎ?",
  "wallet.reclaim.body":
    "እቲ {amount} {unit} ናብ ዘሎኩም ገንዘብ ይምለስ፣ እቲ ዝሃብኩምዎ ቶከን ድማ ሓታሚ ገንዘብ ክብጻሕ ምስ ከኣለ ምስራሕ የቋርጽ። ቅድሚኡ እንተ ለዊጦምዎ፣ ናቶም ኮይኑ ይተርፍ።",
  "wallet.reclaim.keep": "ኣብ ምጽባይ ግደፍ",
  "wallet.reclaim.confirm": "መሊስካ ውሰድ",
  "wallet.reclaim.claimed_title": "ድሮ ወሲዶምዎ",
  "wallet.reclaim.claimed_body":
    "ሓታሚ ገንዘብ እዚ ቶከን ድሮ ከም ዝተለወጠ ይሕብር፣ ስለዚ እቲ {amount} {unit} በጺሕዎም፣ ናብ ዘሎኩም ገንዘብ ዝተመልሰ ድማ የለን።",
  "wallet.copied.token_body":
    "እቲ ቶከን ኣብ ክሊፕቦርድኩም ኣሎ። ከም ዝበጽሐ ክሳብ ተጽድቑ ኣብዚ ተዓቂቡ ይጸንሕ፣ ስለዚ ቀዳማይ ፈተነ እንተ ፈሺሉ ደጊምኩም ክትለጥፍዎ ትኽእሉ።",
  "wallet.copied.refused_token_body":
    "እቲ ቶከን ኣብ ክሊፕቦርድኩም ኣሎ። እዚ ቦርሳ ድሕሪ ሕጂ ኣይቖጽሮን፣ ስለዚ ናብቲ ዝሰደደልኩም ሰብ ክትመልስዎ ትኽእሉ።",
  "wallet.copied.phrase_body":
    "ናብ መመሓደሪ መሕለፊ ቃላት ለጥፍዎ፣ ድሕሪኡ ክሊፕቦርድኩም ኣጽርዩ። ካልኦት ኣፕታት ክሊፕቦርድ ከንብቡ ይኽእሉ፣ ኣብ ገለ ስርዓታት ድማ ምስ ካልኦት መሳርሒታትኩም ይመሳሰል።",
  "wallet.refresh.failed": "ምሕዳስ ኣይተዓወተን",
  "wallet.refresh.partly": "ብኸፊል ተሓዲሱ",
  "wallet.refresh.done": "ተሓዲሱ",
  "wallet.refresh.unreachable": "ናብ {mints} ምብጻሕ ኣይተኻእለን። ካልእ ኩሉ ተሓዲሱ ኣሎ።",
  "wallet.refresh.swapped": "{amount} {unit} ጸዲቑ ብሓድሽ ecash ተቐይሩ።",
  "wallet.refresh.secured": "{amount} {unit} ሕጂ ብሓረግ ምምላስኩም ተሸፊኑ ኣሎ።",
  "wallet.refresh.refused":
    "{amount} {unit} ብሓታሚ ገንዘብ ተነጺጉ ካብ ዘሎኩም ገንዘብ ተኣልዩ። እቲ ቶከን ኣብ «ንጥፈታት» ይዕቀብ።",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ገና ንሓታሚ ገንዘብ ይጽበ ኣሎ፣ ደሓር ድማ ክጸድቕ እዩ።",
  "wallet.refresh.all_confirmed": "ኣብዚ ዘሎ ኩሉ ድሮ ብሓታሚ ገንዘብ ጸዲቑ ነይሩ።",
  "wallet.pending.reserved_desc":
    "ተሰሪሑን ተዓቂቡን፣ ምብጻሑ ኣይጸደቐን። እቶም ሳናቲም ክልተ ግዜ ከይወጹ ካብ ዘሎኩም ገንዘብ ወጻኢ ተታሒዞም ኣለዉ።",
  "wallet.pending.locked_desc":
    "ድሮ ኣብ መፍትሕ ተቐባሊ ተቖሊፉ ስለ ዘሎ፣ ንሶም ጥራይ ክጥቀሙሉ ይኽእሉ። ገና ግን ኣይበጽሖምን። ንምዝዛም ነቲ ቶከን ኣካፍሉ።",
  "wallet.pending.show_qr": "ነዚ ቶከን ከም QR ኮድ ኣርኢ",
  "wallet.pending.copy_again": "ነቲ ቶከን ዳግማይ ቅዳሕ",
  "wallet.pending.share_again": "ነቲ ቶከን ዳግማይ ኣካፍል",
  "wallet.pending.mark_delivered": "ከም ዝበጽሐ ኣጽድቕ",
  "wallet.pending.delivered": "በጺሑ",
  "wallet.pending.reclaim_into": "ነዚ ቶከን ናብ ዘሎኩም ገንዘብ መሊስካ ውሰድ",
  "wallet.activity.title": "ንጥፈታት",
  "wallet.activity.none": "ገና ዝኾነ የለን",
  "wallet.activity.none_hint":
    "ecash ንዓኹም ሓድሽ ድዩ? ከመይ ከም ዝሰርሕ ንምርኣይ ኣብ ላዕሊ ዘሎ {help} ጠውቑ።",
  "wallet.activity.show_fewer": "ዝወሓዱ ክፍሊታት ኣርኢ",
  "wallet.activity.show_less": "ውሑድ ኣርኢ",
  "wallet.activity.received_unconfirmed": "በጺሑ፣ ኣይጸደቐን",
  "wallet.activity.received": "በጺሑ",
  "wallet.activity.receive_failed": "ምቕባል ኣይተዓወተን",
  "wallet.activity.reclaimed": "ተመሊሱ",
  "wallet.activity.send_failed": "ምስዳድ ኣይተዓወተን",
  "wallet.activity.sent": "ተሰዲዱ",
  "wallet.activity.status_pending": "ኣብ ምጽባይ",
  "wallet.activity.status_failed": "ኣይተዓወተን",
  "wallet.activity.status_reclaimed": "ተመሊሱ",
  "wallet.activity.status_expired": "ግዜኡ ሓሊፉ",
  "wallet.activity.ln_deposit": "ምምላእ ብመገዲ Lightning",
  "wallet.activity.ln_withdrawal": "ምውጻእ ናብ Lightning",
  "wallet.activity.nutzap_received": "Nutzap በጺሑ",
  "wallet.activity.nutzap_claiming": "Nutzap፣ ይውሰድ ኣሎ",
  "wallet.activity.spent_removed": "ዝወጹ ሳናቲም ተኣልዮም",
  "wallet.activity.refreshed": "ምስ ሓታሚ ገንዘብ ተፈቲሹ",
  "wallet.activity.refreshing": "ምስ ሓታሚ ገንዘብ ይፍተሽ ኣሎ",
  "wallet.activity.copy_refused": "ነቲ ዝተነጸገ ቶከን ቅዳሕ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "መርበብ ኣይሰርሕን",
  "wallet.mesh_offline_body":
    "ኣገልግሎት መርበብ ስለ ዘይሰርሕ፣ ነቲ ቶከን ዝወሃቦ የለን። ኣብ «ንጥፈታት» ተዓቂቡ ይጸንሕ።",
  "wallet.xfer.route_mesh": "ብመገዲ መርበብ ብቐጥታ ናብ መሳርሒኦም ተዋሂቡ።",
  "wallet.xfer.route_nostr":
    "ካብ ርሕቀት ብሉቱዝ ወጻኢ ስለ ዝነበሩ፣ ኣብ ክንድኡ ብመገዲ ኢንተርነት ከይዱ።",
  "wallet.xfer.route_courier":
    "ሕጂ ናብኦም ዝበጽሕ መገዲ የለን። ብኻልኦት መሳርሒታት ክስከም እዩ፣ ሓደ ካብኣቶም ምስ በጽሖም ድማ ክበጽሖም እዩ።",
  "wallet.xfer.route_queued":
    "ገና ኣይርከቡን። ኣብ መስርዕ ኣሎ፣ ምስ ተረኽቡ ድማ ብቕጽበት ክስደድ እዩ።",
  "wallet.xfer.route_too_large_airhop":
    "ብመገዲ ኢንተርነት ወይ ብኣብጻሒ ንኽኸይድ ኣዝዩ ዓቢ እዩ። ናብ ርሕቀት ምስ ተመልሱ ብመገዲ ብሉቱዝ ይስደድ፣ ወይ ሕጂ ንምኽፋሎም ካብ «ንጥፈታት» ነቲ ቶከን ኣካፍሉ።",
  "wallet.xfer.route_too_large":
    "ናብኦም ንዝኾነ መገዲ ኣዝዩ ዓቢ እዩ: ከምዚ ዝኣክል ቶከን ብመገዲ ብሉቱዝ ናብ ስልኪ Airhop ጥራይ እዩ ዝበጽሕ። ንምኽፋሎም ካብ «ንጥፈታት» ኣካፍልዎ።",
  "wallet.xfer.mesh_offline_body":
    "ኣገልግሎት መርበብ ስለ ዘይሰርሕ፣ ነቲ ቶከን ዘረክበሉ መገዲ የለን። ካብ ዘሎኩም ገንዘብ ዝተቖርጸ የለን።",
  "wallet.xfer.could_not_send": "ምስዳድ ኣይተኻእለን",
  "wallet.xfer.inexact_body":
    "ሳናቲምኩም ብዘይ ኢንተርነት ልክዕ {amount} {unit} ክገብሩ ኣይክእሉን። ክትሰርሕዎ እትኽእሉ ዝነኣሰ ቶከን {spend} {unit} እዩ፣ እቲ ተወሳኺ {extra} {unit} ድማ ናብኦም ይኸይድ፣ ክምለስ ዝኽእል መገዲ የብሉን።",
  "wallet.xfer.send_amount": "{amount} ስደድ",
  "wallet.xfer.mesh_offline": "መርበብ ኣይሰርሕን",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "ኣብ መፍትሖም ተቖሊፉ ናብ Nostr ተዘርጊሑ። ኣብ መስመር ይሃልዉ ኣይሃልዉ ናቶም እዩ።",
  "wallet.pay.rail_nutzap_dm":
    "ኣብ መፍትሖም ተቖሊፉ። እቲ ሪለይ ስለ ዘይተቐበሎ፣ ኣብ ክንድኡ ከም መልእኽቲ ናብኦም ከይዱ።",
  "wallet.pay.rail_nutzap_undelivered":
    "ኣብ መፍትሖም ተቖሊፉ፣ ግን ገና ዝስከሞ ኣይተረኽበን። ኣብ መስርዕ ኣሎ፣ እቲ ቶከን ድማ ኣብ «ንጥፈታት» ኣሎ።",
  "wallet.pay.final":
    "ዝተቖልፉ ክፍሊታት ክምለሱ ኣይክእሉን: ሕጂ ነዞም ሳናቲም ክጥቀመሎም ዝኽእል መፍትሖም ጥራይ እዩ።",
  "wallet.pay.reclaimable": "ከም ዝበጽሐ ክሳብ ተጽድቑ፣ ካብ «ንጥፈታት» መሊስኩም ክትወስድዎ ትኽእሉ።",
  "wallet.pay.why_no_relay": "ምትእስሳር ምስ ሪለይ ስለ ዘይነበረ በዚ መገዲ ተሰዲዱ።",
  "wallet.pay.why_no_shared_mint":
    "ኣብ ዝኾነ ዝቕበልዎ ሓታሚ ገንዘብ እኹል ገንዘብ ስለ ዘይብልኩም በዚ መገዲ ተሰዲዱ።",
  "wallet.pay.why_no_nutzap_info":
    "ተቐባሊ ሓበሬታ nutzap (NIP-61 ዓይነት 10019) ስለ ዘይዘርግሑ በዚ መገዲ ተሰዲዱ።",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} ናብ {name}",
  "wallet.pay.thread_receipt": "{amount} {unit} ሰዲድኩም፣ ኣብ መፍትሖም ተቖሊፉ።",
  "wallet.pay.title": "ecash ምስዳድ",
  "wallet.pay.to": "ናብ {name}",
  "wallet.pay.amount": "መጠን (sats)",
  "wallet.pay.memo": "መዘኻኸሪ (ግዴታ ኣይኮነን፣ ህዝባዊ)",
  "wallet.pay.send": "ስደድ",
  "wallet.pay.sending": "ይስደድ ኣሎ…",
  "wallet.pay.action": "ecash ስደድ",
  "wallet.pay.confirm_title": "{amount} {unit} ናብ {name} ይሰደድ?",
  "wallet.pay.confirm_final": "ኣብ መፍትሖም ይቖለፍ። ሓንሳብ ምስ ተሰደደ፣ ክምለስ ኣይክእልን።",
  "wallet.pay.confirm_reclaimable": "ክሳብ ዝወስድዎ፣ ካብ «ንጥፈታት» መሊስኩም ክትወስድዎ ትኽእሉ።",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "ፍቓድ ካሜራ",
  "wallet.scan.camera_purpose": "ናይ ecash QR ኮድ ምንባብ",
  "wallet.scan.photo_label": "ፍቓድ ስእልታት",
  "wallet.scan.photo_purpose": "ካብ ስእሊ ናይ ecash QR ምንባብ",
  "wallet.scan.no_token": "ኣብቲ ስእሊ ecash ቶከን ኣይተረኽበን።",
  "wallet.scan.no_invoice": "ኣብቲ ስእሊ ሕቶ ክፍሊት Lightning ኣይተረኽበን።",
  "wallet.scan.unreadable": "እቲ ስእሊ ክንበብ ኣይከኣለን።",
  "wallet.scan.camera_failed":
    "ካሜራ ክኽፈት ኣይከኣለን። ካልኦት ኣፕታት ካሜራ ዕጸዉ እሞ ዳግማይ ፈትኑ።",
  "wallet.scan.close": "መንበቢ ዕጸው",
  "wallet.scan.on_device": "ኣብዚ መሳርሒ እዩ ዝንበብ፤ ናብ ዝኾነ ቦታ ዝስደድ የለን።",
  "wallet.scan.aim_token": "ናብ ናይ ecash QR ኮድ ኣቕንዑ።",
  "wallet.scan.aim_invoice": "ናብ QR ኮድ ሕቶ ክፍሊት Lightning ኣቕንዑ።",
  "wallet.scan.title_token": "ecash ምንባብ",
  "wallet.scan.title_invoice": "ሕቶ ክፍሊት ምንባብ",
  "wallet.scan.title_any": "QR ኮድ ምንባብ",
  "wallet.scan.aim_any": "ናብ QR ኮድ ቶከን፣ ሕቶ ክፍሊት ወይ npub ኣቕንዑ።",
  "wallet.scan.no_any": "ኣብቲ ስእሊ ቶከን፣ ሕቶ ክፍሊት ወይ npub ኣይተረኽበን።",
  "wallet.scan.not_usable": "Airhop ነዚ QR ኮድ ኣብዚ ክጥቀመሉ ኣይክእልን።",
  "wallet.scan.use_camera_a11y": "ብካሜራ ኣንብብ",
  "wallet.scan.use_camera": "ካሜራ ተጠቐም",
  "wallet.scan.pick_image_a11y": "ካብ ዝተዓቀበ ስእሊ QR ኮድ ኣንብብ",
  "wallet.scan.pick_image": "ካብ ስእልታት ምረጽ",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu እንታይ እዩ?",
  "wallet.explain.intro":
    "Cashu ናይ ቢትኮይን ecash እዩ። ቶከን ንዝሓዞ ዝኾነ ሰብ ዋጋ ገንዘብ ዘለዎ ጽሑፍ እዩ፣ ሓታሚ ገንዘብ መን እንታይ ከም ዘውጽአ ክፈልጥ ከይክእል ድማ ብዘይ ምርኣይ ይኽተም። ሕሳብ የለን፣ ምዝገባ የለን። Airhop ፈጺሙ ገንዘብኩም ኣይሕዝን: ሳናቲምኩም ኣብዚ ስልኪ እዮም ዘለዉ፣ እቶም እትመርጽዎም ሓተምቲ ገንዘብ ድማ ይሓትምዎም።",
  "wallet.explain.send": "ምስዳድ",
  "wallet.explain.send_desc":
    "ሓደ መጠን ናብ ቶከን ይቕይሮ፣ ብብሉቱዝ ንኣብ ቀረባ ዘሎ ሰብ ክትህብዎ ወይ ከም ጽሑፍ ከተካፍልዎ ትኽእሉ። ብዘይ ኢንተርነት ይሰርሕ። ከም ዝበጽሐ ክሳብ ተጽድቑ እቶም ሳናቲም ተዓቂቦም ይጸንሑ።",
  "wallet.explain.receive": "ምቕባል",
  "wallet.explain.receive_desc":
    "ንምውሳኽ ቶከን ለጥፉ። ኢንተርነት እንተሎ ብቕጽበት ኣብ ሓታሚ ገንዘብ ይቕየር፣ እዚ ድማ ብዘይ ጥርጥር ናትኩም ይገብሮ። ኢንተርነት እንተ ዘየለ ከይጸደቐ ይዕቀብ፣ ኢንተርነት ምስ ረኸብኩም ድማ ብሓታሚ ገንዘብ ባዕሉ ይጸድቕ።",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "ንመንነት Nostr ይኸፍል። ሓበሬታ nutzap ናይ NIP-61 እንተ ዘርጊሖም፣ እቲ ecash ንሶም ጥራይ ክጥቀሙሉ ኣብ መፍትሖም ይቖለፍ። እንተ ዘይኮይኑ ከም ዝተመስጠረ ቀጥታዊ መልእኽቲ ይኸይድ። ኢንተርነት የድሊ።",
  "wallet.explain.add_mint": "ሓታሚ ገንዘብ ምውሳኽ",
  "wallet.explain.add_mint_desc":
    "ነቲ ecash ናትኩም ዝሓትምን ዝልውጥን ሓታሚ ገንዘብ ይዕቅብ፣ ካብኡ ዝመጹ ቶከናት ብዘይ ኢንተርነት ክረጋገጹ ድማ ህዝባዊ መፍትሕታቱ ይዕቅብ። ነቲ ኣብኡ እትዕቅብዎ ገንዘብ ክትኣምንዎ እትኽእሉ ሓታሚ ገንዘብ ምረጹ።",
  "wallet.explain.phrase": "ሓረግ ምምላስ",
  "wallet.explain.phrase_desc":
    "ሳናቲምኩም ቦርሳ ኣብ መጀመርታ ካብ ዝፈጥረን ዓሰርተው ክልተ ቃላት እዮም ዝፍጠሩ፣ ስለዚ ሓድሽ ስልኪ ነቶም እትጥቀሙሎም ሓተምቲ ገንዘብ ኣየኖት ሳናቲም ከም ዝኸተሙ ብምሕታት ዘሎ ገንዘብ ዳግማይ ክሃንጽ ይኽእል። ክሳብ ትርእይወንን ትጽሕፍወንን፣ ኣብዚ ስልኪ ጥራይ እየን ዘለዋ።",

  // ---- Wallet: failures ----
  "wallet.err.locked": "ቦርሳ ተቖሊፉ",
  "wallet.err.mint_unreachable": "ሓታሚ ገንዘብ ኣይርከብን",
  "wallet.err.tor_blocked": "Tor በሪሁ ከሎ ተኣጊዱ",
  "wallet.err.insufficient": "እኹል ገንዘብ የለን",
  "wallet.err.exact_amount": "ነቲ ልክዕ መጠን ምስዳድ ኣይከኣልን",
  "wallet.err.no_mint": "ሓታሚ ገንዘብ የለን",
  "wallet.err.mint_unsupported": "ሓታሚ ገንዘብ እዚ ክገብር ኣይክእልን",
  "wallet.err.mint_refused": "ሓታሚ ገንዘብ ኣብዩ",
  "wallet.err.unreadable": "ዘይንበብ ቶከን",
  "wallet.err.rejected": "ቶከን ተነጺጉ",
  "wallet.err.already_spent": "ድሮ ወጺኡ",
  "wallet.err.change_pending": "ተኸፊሉ፣ መልሲ ገንዘብ ኣብ ምጽባይ",
  "wallet.svc.mint_unreachable": "ናብ ሓታሚ ገንዘብ ምብጻሕ ኣይተኻእለን።",
  "wallet.svc.mint_http_error": "ሓታሚ ገንዘብ ብጌጋ መሊሱ (HTTP {status})።",
  "wallet.svc.tor_ios": "ኣብ iOS ሕቶታት ናብ ሓታሚ ገንዘብ ብመገዲ Tor ኣይሓልፉን።",
  "wallet.svc.tor_ios_body":
    "ኣብ iOS፣ Tor ዝሽፍኖ Nostr ጥራይ እዩ፣ ስለዚ እዚ ሕቶ ብልሙድ ኢንተርነት ናብ ሓታሚ ገንዘብ ምበጽሐ፣ IP ኣድራሻኹም ድማ ምስዚ ecash ምተኣሳሰረ። ኣብ ቅጥዕታት {setting} ኣብርሁ፣ ወይ መጀመርታ Tor ኣጥፍኡ። ብመገዲ መርበብ ecash ምስዳድን ምቕባልን ገና ይሰርሕ።",
  "wallet.svc.internet_off": "ኢንተርነት ጠፊኡ ስለ ዘሎ፣ ናብ ሓታሚ ገንዘብ ምብጻሕ ኣይከኣልን።",
  "wallet.svc.internet_off_body":
    "ኣብ ቅጥዕታት {setting} ኣብርሁ። ኣብ ቀረባ ecash ምስዳድን ምቕባልን ገና ይሰርሕ።",
  "wallet.svc.keys_uncached": "መፍትሕታት ናይዚ ሓታሚ ገንዘብ ኣብዚ መሳርሒ ኣይተዓቀቡን።",
  "wallet.svc.keys_uncached_body": "ንምምጻኦም ኢንተርነት ከሎ ሓንሳብ ቦርሳ ክፈቱ።",
  "wallet.svc.phrase_invalid": "እዚ ሓረግ ምምላስ ቅኑዕ ኣይኮነን።",
  "wallet.svc.phrase_invalid_body":
    "ጌጋ ዝተጻሕፈ ወይ ዝጎደለ ቃል እንተሎ ፈትሹ። እቲ ሓረግ ውሽጣዊ መረጋገጺ ስለ ዘለዎ፣ ሓንቲ ጌጋ ቃል ንብምሉኡ ሓረግ ዘይቅኑዕ ትገብሮ።",
  "wallet.svc.phrase_unreadable": "ሓረግ ምምላስኩም ኣብዚ ስልኪ ክንበብ ኣይከኣለን።",
  "wallet.svc.phrase_unreadable_body":
    "ዝተቐየረ የለን፣ ሓድሽ ሓረግ ድማ ኣይተሰርሐን። እቲ ስልኪ ምስ ተኸፍተ ዳግማይ ፈትኑ። ክሳብ ሽዑ ecash ናትኩም ይሰርሕ እዩ።",
  "wallet.svc.need_mint": "መጀመርታ እንተ ወሓደ ሓደ ሓታሚ ገንዘብ ወስኹ።",
  "wallet.svc.need_mint_body":
    "ምምላስ ንሓታሚ ገንዘብ ኣየኖት ሳናቲም ንዓኹም ከም ዝኸተመ ብምሕታት እዩ ዝሰርሕ፣ ስለዚ ንኣየናይ ሓታሚ ገንዘብ ከም ዝሓትት ክፈልጥ ኣለዎ።",
  "wallet.svc.restored": "ካብ ሓረግ ምምላስ ተመሊሱ",
  "wallet.svc.storage_locked": "መኽዘን ቦርሳ ተቖሊፉ ኣሎ።",
  "wallet.svc.storage_locked_body":
    "Airhop ecash ናትኩም ኣብ ዝተመስጠረ ፋይል እዩ ዝዕቅቦ፣ መፍትሑ ድማ ኣብ መኽዘን መፍትሕታት ናይቲ መሳርሒ ይርከብ። ቁልፊ እቲ መሳርሒ ክፈቱ እሞ ነቲ ኣፕ ዳግማይ ክፈቱ።",
  "wallet.svc.bad_url": "እዚ ቅኑዕ URL ኣይኮነን።",
  "wallet.svc.needs_https": "URL ሓታሚ ገንዘብ ኣብ መጀመርታኡ https:// ክህልዎ ኣለዎ።",
  "wallet.svc.refuse_http": "ብመገዲ ጥራይ http ሓታሚ ገንዘብ ምጥቃም ኣይፍቀድን።",
  "wallet.svc.refuse_http_body":
    "ኣብ መስመር ኔትዎርክ ዘሎ ዝኾነ ሰብ ecash ናትኩም ከንብቦ ወይ ክቕይሮ ይኽእል። https:// ዝጥቀም ሓታሚ ገንዘብ ተጠቐሙ።",
  "wallet.svc.mint_not_saved": "ሓታሚ ገንዘብ ክዕቀብ ኣይከኣለን።",
  "wallet.svc.unreadable_token": "እዚ ክንበብ ዝኽእል ናይ Cashu ቶከን ኣይኮነን።",
  "wallet.svc.unreadable_token_body":
    "ቶከናት ኣብ መጀመርታኦም cashuA ወይ cashuB ኣለዎም። ክቕዳሕ ከሎ ዝተቖርጸ ከም ዘየለ ኣረጋግጹ።",
  "wallet.svc.keyset_unknown": "እዚ ቶከን ሓታሚ ገንዘብ ዝሃቦ ሓደሽቲ መፍትሕታት ይጥቀም።",
  "wallet.svc.keyset_unknown_body":
    "ንምምጻኦም ሕጂ ናብ ሓታሚ ገንዘብ ምብጻሕ ኣይከኣልን። ዝጠፍአ የለን: ኢንተርነት ምስ ረኸብኩም ደጊምኩም ተቐበልዎ።",
  "wallet.svc.keyset_rotated": "ሓታሚ ገንዘብ ሕጂ መፍትሕታቱ ቀይሩ።",
  "wallet.svc.keyset_rotated_body":
    "ገና ዝኾነ ከይተንቀሳቐሰ ነቲ ሕቶ ስለ ዝኣበዮ፣ ዘሎኩም ገንዘብ ኣይተቐየረን። ድሕሪ ሓንቲ ደቒቕ ዳግማይ ፈትኑ።",
  "wallet.svc.wrong_mint": "እዚ ቶከን ብቲ ዝጠቅሶ ሓታሚ ገንዘብ ኣይተኸተመን።",
  "wallet.svc.wrong_mint_body":
    "እንተ ወሓደ ክታም ሓደ ሳንቲም ምስ መፍትሕታት ሓታሚ ገንዘብ ኣይሰማማዕን። ዝተወሰኸ የለን።",
  "wallet.svc.unit_mismatch": "ሳናቲም ናይዚ ቶከን ብቲ ዝጠቅሶ ባጤራ ኣይኮኑን።",
  "wallet.svc.unit_mismatch_body":
    "ምልክቱ {label} እዩ፣ ገለ ካብ ሳናቲሙ ግን ብባጤራ {actual} እዮም ተሓቲሞም። ካብ ሰዳዲ ሓድሽ ቶከን ሕተቱ። ዝተወሰኸ የለን።",
  "wallet.svc.locked_other": "እዞም ሳናቲም ኣብ ቦርሳ ካልእ ሰብ ተቖሊፎም ኣለዉ።",
  "wallet.svc.locked_other_body": "ክወስዶም ዝኽእል እቲ ዝተቖለፉሉ ሰብ ጥራይ እዩ። ዝተወሰኸ የለን።",
  "wallet.svc.coins_refused":
    "ሓታሚ ገንዘብ ነዞም ሳናቲም ስለ ዝኣበዮም፣ ድሕሪ ሕጂ ኣይቑጸሩን። ክትመልስዎ እንተ ደሊኹም እቲ ቶከን ኣብዚ ይዕቀብ።",
  "wallet.svc.coins_unredeemable":
    "እዞም ሳናቲም ኣብዚ ሓታሚ ገንዘብ ክልወጡ ስለ ዘይክእሉ፣ ድሕሪ ሕጂ ኣይቑጸሩን። ክትመልስዎ እንተ ደሊኹም እቲ ቶከን ኣብዚ ይዕቀብ።",
  "wallet.svc.reclaim_refused":
    "ሓታሚ ገንዘብ ሳናቲም ናይዚ ምስዳድ መሊሱ ክቕበሎም ስለ ዘይፈቐደ፣ ድሕሪ ሕጂ ኣይቑጸሩን። ቶከኖም ንምቕዳሕ ኣብዚ ይዕቀብ።",
  "wallet.svc.locked_ours_offline": "እዚ ክፍሊት ኣብ ቦርሳኹም ተቖሊፉ ኣሎ።",
  "wallet.svc.locked_ours_offline_body":
    "ኢንተርነት ምስ ረኸብኩም ውሰድዎ። ክሳብ ሽዑ ካልእ ሰብ ክወስዶ ኣይክእልን።",
  "wallet.svc.offline_cap":
    "ብዘይ ኢንተርነት፣ ዘይጸደቐ ecash ኣብ ነፍሲ ወከፍ ሓታሚ ገንዘብ ክሳብ {limit} ጥራይ እዩ።",
  "wallet.svc.offline_unchecked": "እዚ ecash ብዘይ ኢንተርነት ክፍተሽ ኣይክእልን።",
  "wallet.svc.claim_online_body":
    "ሓታሚ ገንዘብ ከጽድቖ ምስ ዝኽእል፣ ኢንተርነት ምስ ረኸብኩም ነዚ ውሰድዎ።",
  "wallet.svc.already_spent": "እዚ ecash ድሮ ወጺኡ እዩ።",
  "wallet.svc.already_spent_body":
    "ነዚ ቶከን ዝሰደደ ሰብ ቅድም ለዊጥዎ፣ ወይ ንተመሳሳሊ ቶከን ናብ ካልእ ሰብ ሰዲድዎ።",
  "wallet.svc.amount_positive": "ካብ ዜሮ ዝበዝሐ መጠን ኣእትዉ።",
  "wallet.svc.coins_raced": "እቶም ሳናቲም ሕጂ ንኻልእ ክፍሊት ውዒሎም።",
  "wallet.svc.coins_raced_body":
    "ዝተቖርጸ የለን። ዳግማይ ፈትኑ፣ ቦርሳ ድማ ካልእ ሳናቲም ክመርጽ እዩ።",
  "wallet.svc.no_ecash": "ገና ecash የለን።",
  "wallet.svc.no_ecash_body":
    "ሓታሚ ገንዘብ ወስኹ እሞ ብመገዲ Lightning ምልኡ፣ ወይ ካብ ሓደ ሰብ ቶከን ተቐበሉ።",
  "wallet.svc.split_across_mints": "ዘሎኩም ገንዘብ ኣብ ብዙሓት ሓተምቲ ገንዘብ ተኸፋፊሉ ኣሎ።",
  "wallet.svc.mint_says_spent": "ሓታሚ ገንዘብ እዚ ecash ድሮ ከም ዝወጸ ሓቢሩ።",
  "wallet.svc.issue_against_invoice": "ብሕቶ ክፍሊት Lightning ecash ክሓትም",
  "wallet.svc.pay_invoice": "ሕቶ ክፍሊት Lightning ክኸፍል",
  "wallet.svc.unknown_deposit": "ዘይፍለጥ ምምላእ።",
  "wallet.svc.invoice_expired_before": "እቲ ሕቶ ክፍሊት ቅድሚ ምኽፋሉ ግዜኡ ሓሊፉ።",
  "wallet.svc.invoice_expired": "ግዜ ናይቲ ሕቶ ክፍሊት ሓሊፉ።",
  "wallet.svc.invoice_unpaid": "እቲ ሕቶ ክፍሊት ገና ኣይተኸፍለን።",
  "wallet.svc.payment_unknown_after":
    "{reason} ኩነታት ክፍሊት ኣይፍለጥን፤ ኣብ ዝቕጽል ምሕዳስ ደጊሙ ክፍተሽ እዩ።",
  "wallet.svc.melt_change_pending": "ሕቶ ክፍሊትኩም ተኸፊሉ።",
  "wallet.svc.melt_change_pending_body":
    "ሓታሚ ገንዘብ ነቲ ዘይተጠቐመሉ ክፍሊት መስመር ገና ኣይመለሶን። ኣብ ዝቕጽል ምሕዳስ ባዕሉ ክውሰድ እዩ፣ ክሳብ ሽዑ ድማ ዝጠፍእ የለን።",
  "wallet.svc.mint_did_not_pay":
    "ሓታሚ ገንዘብ ነዚ ሕቶ ክፍሊት ኣይከፈሎን። ዘሎኩም ገንዘብ ኣይተቐየረን።",
  "wallet.svc.not_an_invoice": "እዚ ሕቶ ክፍሊት Lightning ኣይኮነን።",
  "wallet.svc.not_an_invoice_body": "ኣብ መጀመርታኡ lnbc ዘለዎ ናይ bolt11 ሕቶ ክፍሊት ለጥፉ።",
  "wallet.svc.insufficient_for_invoice": "ነዚ ሕቶ ክፍሊት ዝኣክል ገንዘብ የለን።",
  "wallet.svc.coins_raced_invoice_body":
    "ዝተቖርጸ የለን፣ እቲ ሕቶ ክፍሊት ድማ ኣይተኸፍለን። ዳግማይ ፈትኑ።",
  "wallet.svc.same_mint": "ካልእ መብጽሒ ሓታሚ ገንዘብ ምረጹ።",
  "wallet.svc.same_mint_body": "ምንጭን መብጽሕን ሓደ ሓታሚ ገንዘብ ስለ ዝኾኑ፣ ዝሰጋገር የለን።",
  "wallet.svc.quote_failed_retried": "ዋጋ ምሕታት ኣይተዓወተን፣ ምእካብ ደጊሙ ተፈቲኑ",
  "wallet.svc.amount_unfit_retried": "መጠን ኣይሰማማዕን፣ ምእካብ ደጊሙ ተፈቲኑ",
  "wallet.svc.cannot_size": "መጠን ናይዚ ምስግጋር ምውሳን ኣይተኻእለን።",
  "wallet.svc.insufficient_at_mint": "ኣብ {mint} እኹል ገንዘብ የለን።",
  "wallet.svc.inexact_title":
    "ሳናቲምኩም ብዘይ ኢንተርነት ልክዕ {amount} {unit} ክገብሩ ኣይክእሉን።",
  "wallet.svc.inexact_detail":
    "ክትሰዱዎ እትኽእሉ ዝነኣሰ ቶከን {spend} {unit} እዩ። ብዘይ ኢንተርነት መልሲ ገንዘብ ስለ ዘየለ፣ እቲ ተወሳኺ {extra} {unit} ናብ ተቐባሊ ይኸይድ።",
  "wallet.svc.spend_changed":
    "እዚ ምስዳድ ሕጂ {spend} {unit} ምወሰደ፣ ካብቲ ዝተሰማማዕኩምሉ ዝበዝሐ።",
  "wallet.svc.spend_changed_body":
    "ክትውስኑ ከለኹም ሳናቲምኩም ተቐይሮም። ዝተሰደደ የለን። ነቲ ሓድሽ መጠን ንምርኣይ ዳግማይ ፈትኑ።",
  "wallet.svc.no_single_mint":
    "{amount} {unit} ዝሓዘ ሓደ ሓታሚ ገንዘብ የለን። ካብ ዝተፈላለዩ ሓተምቲ ገንዘብ ዝመጸ ecash ናብ ሓደ ቶከን ክጥርነፍ ኣይክእልን: መጀመርታ ኣብ ሓደ ሓታሚ ገንዘብ ኣክብዎ፣ ወይ ብዝተፈላለየ መጠናት ስደድዎ።",
  "wallet.svc.have_tried_send": "{total} {unit} ኣሎኩም፣ {amount} ክትሰዱ ፈቲንኩም።",
  "wallet.svc.invoice_needs":
    "እዚ ሕቶ ክፍሊት ምስቲ ንክፍሊት መስመር ዝዕቀብ ሓቢሩ {total} {unit} የድልዮ፣ ንስኹም ድማ {balance} ኣሎኩም።",
  "wallet.svc.nothing_to_move": "ኣብ {mint} ዝሰጋገር {unit} የለን።",
  "wallet.svc.consolidate_memo": "ካብ {mint} ምእካብ",
  "wallet.svc.cannot_size_detail":
    "ድሕሪ ክፍሊት መስመር Lightning፣ {from} ጠቓሚ መጠን ናብ {to} ከሰጋግር ኣይክእልን። ኣብ ክንድኡ ፍሉይ ዝነኣሰ መጠን ንምስግጋር ፈትኑ።",
  "wallet.svc.mint_cannot": "{mint} {action} ኣይክእልን።",
  "wallet.svc.no_nut": "ሓታሚ ገንዘብ NUT-{nut} ከም ዝድግፍ ኣይሕብርን።",
  "wallet.svc.unknown_mint": "እዚ ክፍሊት ዘይትጥቀሙሉ ሓታሚ ገንዘብ ይጠቅስ።",
  "wallet.svc.unknown_mint_body":
    "እንተ ኣሚንኩምዎ፣ መጀመርታ ባዕልኹም ነቲ ሓታሚ ገንዘብ ወስኹዎ፤ ካብ ዘይመረጽኩምዎ ሓታሚ ገንዘብ ዝልወጥ የለን።",
  "wallet.svc.locked_undelivered":
    "ኣብ መፍትሖም ተቖሊፉ፣ ግን ገና ኣይበጽሐን። ንምዝዛሙ ካብዚ ክፍሊት ነቲ ቶከን ኣካፍሉ።",
  "wallet.svc.swap_lost": "ሓታሚ ገንዘብ ነዚ ምቕያር ፈጺሙ ስለ ዘይዛዘሞ፣ ብእኡ ዝተሓትመ የለን።",
  "wallet.svc.mint_lost":
    "ሓታሚ ገንዘብ ነዚ ምምላእ ሓቲምዎ፣ ሳናቲሙ ግን ዳግማይ ክህነጹ ኣይከኣሉን። ብሓረግ ምምላስኩም እንተ መሊስኩም ክምለሱ እዮም።",
  "wallet.svc.swap_unreadable": "እዚ ምቕያር እዚ ሕታም ደጊሙ ክፍጽሞ ብዘይክእል መልክዕ እዩ ተዓቂቡ።",
  "wallet.svc.lock_in_doubt": "እዚ ክፍሊት ተፈጺሙ ወይ ኣይተፈጸመን ኣይፍለጥን።",
  "wallet.svc.lock_in_doubt_body":
    "ካልእ ዝተሰደደ የለን። ሓታሚ ገንዘብ ውጽኢቱ ክሳብ ዘጽድቕ እቶም ሳናቲም ተታሒዞም ይጸንሑ። እንተ ተፈጺሙ፣ እቲ ዝተቖለፈ ቶከን ክተረክብዎ ኣብ «ንጥፈታት» ክርአ እዩ። እንተ ዘይተፈጺሙ፣ እቶም ሳናቲም ይምለሱ።",
  "wallet.svc.send_spent_by_swap":
    "እዚ ቶከን ቅድሚ ምውሳዱ እዞም ሳናቲም ተቐይሮም ናብ ቦርሳኹም ስለ ዝተመልሱ፣ ድሕሪ ሕጂ ክውሰድ ኣይክእልን። እቲ ዋጋ ኣብ ዘሎኩም ገንዘብ ኣሎ።",
  "wallet.svc.payment_in_doubt_body":
    "ሓታሚ ገንዘብ ውጽኢቱ ክሳብ ዘጽድቕ እቶም ሳናቲም ተታሒዞም ይጸንሑ፣ እዚ ድማ ኣብ ዝቕጽል ምሕዳስ ደጊሙ ይፍተሽ። ክሳብ ሽዑ ነዚ ሕቶ ክፍሊት ደጊምኩም ኣይትኽፈሉ።",
  "wallet.svc.mint_removed": "ነዚ ሓታሚ ገንዘብ ስለ ዘልገስኩምዎ፣ ድሕሪ ሕጂ ክትትል ኣይግበረሉን።",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "ብመገዲ QR ተረጋጊጹ",
  "contacts.qr.keys_unverified": "መፍትሕታት በጺሖም፣ ኣይተረጋገጹን",
  "contacts.qr.not_verified": "ገና ኣይተረጋገጸን",
  "contacts.qr.message": "መልእኽቲ",
  "contacts.qr.add": "ርክብ ወስኽ",
  "contacts.qr.scan_title": "QR ኮድ ምንባብ",
  "contacts.qr.aim": "ካሜራኹም ናብ QR ኮዶም ኣቕንዑ",
  "contacts.qr.add_desc": "ኣብ መርበብ ኣብ ቀረባ ዘየለ ሰብ ብጽሑ።",
  "contacts.qr.peer_id_hint":
    "መለለዪ ኣቻ 16 ፊደላት እዩ። ኮድ ርክብ ኣብ መጀመርታኡ airhop: ኣለዎ።",
  "contacts.qr.or_scan": "ወይ QR ኮዶም ኣንብቡ",
  "contacts.qr.trust_note":
    "መፍትሖም ዘረጋግጽ ብካሜራኹም እተንብብዎ QR ጥራይ እዩ። ዝተለጠፈ ኮድ መፍትሕታቶም ይሕዝ፣ ካብኦም ከም ዝመጸ መረጋገጺ ግን ኣይሕዝን።",
  "contacts.qr.peer_id": "መለለዪ ኣቻ ወይ ኮድ ርክብ",
  "contacts.qr.peer_id_placeholder": "መለለዪ ወይ ኮድ ርክብ ለጥፍ",
  "contacts.qr.scan_camera_a11y": "ብካሜራ QR ኮድ ኣንብብ",
  "contacts.qr.scan_camera_desc": "ካሜራኹም ተጠቐሙ",
  "contacts.qr.upload_a11y": "ካብ መኽዘን ስእልታት ስእሊ QR ኣእቱ",
  "contacts.qr.upload": "ካብ መኽዘን ስእልታት ኣእቱ",
  "contacts.qr.upload_desc": "ዝተዓቀበ ስእሊ QR ምረጹ",
  "contacts.qr.scan_a11y": "QR ኮድ ብምንባብ ርክብ ወስኽ",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16 ፊደላት ዘለዎ መለለዪ ኣቻ፣ ሊንክ airhop://peer/… ወይ ኮድ ርክብ ለጥፉ።",
  "contacts.scan.camera_label": "ፍቓድ ካሜራ",
  "contacts.scan.camera_purpose": "QR ኮድ ናይ ርክብ ምንባብ",
  "contacts.scan.camera_needed": "ንምንባብ ፍቓድ ካሜራ የድሊ። ገና ብመለለዪ ኣቻ ክትውስኹ ትኽእሉ።",
  "contacts.scan.camera_failed":
    "ካሜራ ክኽፈት ኣይከኣለን። ካልኦት ኣፕታት ካሜራ ዕጸዉ እሞ ዳግማይ ፈትኑ።",
  "contacts.scan.photo_label": "ፍቓድ ስእልታት",
  "contacts.scan.photo_purpose": "ዝዓቀብኩምዎ QR ኮድ ምንባብ",
  "contacts.scan.photo_needed":
    "ስእሊ ንምምራጽ ፍቓድ ስእልታት የድሊ። ገና ብመለለዪ ኣቻ ክትውስኹ ትኽእሉ።",
  "contacts.scan.no_qr": "ኣብቲ ስእሊ ናይ Airhop QR ኮድ ኣይተረኽበን።",
  "contacts.scan.unreadable": "ካብቲ ስእሊ QR ኮድ ምንባብ ኣይተኻእለን።",
  "contacts.scan.bitchat_expired":
    "ግዜ ናይቲ ኮድ bitchat ሓሊፉ። QR ኮዶም ደጊሞም ክኸፍቱ ሕተትዎም።",
  "contacts.scan.tampered":
    "እዚ QR ኮድ ቅኑዕ ኣይኮነን: መፍትሕታቱ ቅኑዓት ኣይኮኑን። ብሓደ ሰብ ተቐይሩ ክኸውን ይኽእል።",
  "contacts.scan.key_conflict":
    "ድሮ ናቶም ካልእ መፍትሕ ስለ ዘሎኩም፣ ዝተቐየረ የለን። ንምትካኡ ኮዶም ብኣካል ኣንብቡ።",
  "contacts.scan.already_added": "ድሮ ኣብ ርክባትኩም ኣለዉ",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "ፍቓድ ካሜራ ይጽበ ኣሎ…",
  "contacts.verify.camera_off": "ካሜራ ጠፊኡ",
  "contacts.verify.open_settings": "ቅጥዕታት ክፈት",
  "contacts.verify.verified": "ተረጋጊጹ",
  "contacts.verify.different": "ካልእ ርክብ",
  "contacts.verify.scan_again": "ዳግማይ ኣንብብ",
  "contacts.verify.failed": "ምርግጋጽ ኣይተኻእለን",
  "contacts.verify.done": "ተዛዚሙ",
  "contacts.verify.title": "{name} ኣረጋግጽ",
  "contacts.verify.aim": "ካሜራኹም ናብ QR ኮዶም ኣቕንዑ",
  "contacts.verify.camera_off_body": "ብመገዲ QR ንምርግጋጽ ኣብ ቅጥዕታት ፍቓድ ካሜራ ኣብርሁ።",
  "contacts.verify.match_body": "መፍትሕ ናይ {name} ይሰማማዕ። ነዚ ርክብ ክትኣምንዎ ትኽእሉ።",
  "contacts.verify.different_body":
    "እዚ QR ናይ ካልእ ሰብ እዩ። {name} ናይ ገዛእ ርእሶም ኮድ ከርእዩኹም ሕተትዎም።",
  "contacts.verify.tampered_body":
    "እዚ QR ብሓደ ሰብ ዝተቐየረ ይመስል: መፍትሕታቱ ቅኑዓት ኣይኮኑን።",
  "contacts.verify.choose_title": "ብኸመይ ክተረጋግጹ ትደልዩ?",
  "contacts.verify.choose_body":
    "ክልቲኦም ኣብዚ ስልኪ ዘለዉ መፍትሕታት ብሓቂ ናይ {name} ምዃኖም የረጋግጹ።",
  "contacts.verify.method_scan": "ብካሜራ ኮዶም ኣንብብ",
  "contacts.verify.method_scan_sub": "ምሳኹም ኣብዚ ኣለዉ",
  "contacts.verify.method_compare": "ኮድ ኣነጻጽር",
  "contacts.verify.method_compare_sub": "ብተሌፎን ንሓድሕድኩም ኣንብብዎ",
  "contacts.verify.no_keys":
    "ገና ናይዚ ርክብ መፍትሕታት የለን። መልእኽቲ ስደዱሎም፣ ወይ ምስ ተራኸብኩም ብካሜራ ኮዶም ኣንብቡ።",
  "contacts.verify.compare_title": "ነዚኣቶም ንሓድሕድኩም ኣንብቡ",
  "contacts.verify.compare_body":
    "ኣብ ስልኮም ክፍትሹዎ ኮድኩም ናብ {name} ኣንብቡ። ድሕሪኡ እቲ ዘንበብዎ ኮድ ምስቲ ኣብዚ ዘሎ ኮዶም ኣነጻጽሩ። ነፍሲ ወከፍኩም ነቲ ካልእ ኣብ ናይ ገዛእ ርእስኹም ስልኪ ከም ዝተረጋገጸ ምልክት ትገብሩ። bitchat ከምዚ ዓይነት ቃላት ኣየርእይን፣ ስለዚ ኣብ ክንድኡ ብካሜራ ኮዶም ኣንብቡ።",
  "contacts.verify.your_code": "ኮድኩም",
  "contacts.verify.their_code": "ኮዶም",
  "contacts.verify.codes_match": "ኮዶም ይሰማማዕ",
  "contacts.verify.codes_differ": "ኮዶም ኣይሰማማዕን",
  "contacts.verify.codes_differ_body":
    "ኣብዚ ስልኪ ዘለዉ መፍትሕታት ናይ {name} ዘይኮኑ ክኾኑ ይኽእሉ። ነዚ ዕላል ቅድሚ ምእማንኩም ኮዶም ብኣካል ኣንብቡ።",
  "contacts.verify.compared_body":
    "{name} ዘንበብዎ ኮድ ይሰማማዕ፣ ስለዚ ኣብዚ ስልኪ ተረጋጊጾም ኣለዉ። ንሶም ድማ ኣብ ስልኮም ከም ዝተረጋገጽኩም ምልክት ይገብሩ።",

  // ---- Settings: shared chrome ----
  "settings.back": "ንድሕሪት ተመለስ",
  "settings.opens_externally": "{label}፣ ካብ ኣፕ ወጻኢ ይኽፈት",
  "settings.share_peer_id": "መለለዪ ኣቻ ኣካፍል",
  "settings.share_id_short": "መለለዪ ኣካፍል",
  "settings.share_app": "ኣፕ Airhop ኣካፍል",
  "settings.share_app_short": "ኣፕ ኣካፍል",
  "settings.share_app_dialog": "Airhop ርኸብ",
  "settings.share_app_unsupported": "እዚ ዝተተኽለ ኣፕ ክካፈል ኣይክእልን",
  "settings.share_app_unsupported_body":
    "እዚ ቅዳሕ Airhop ብብዙሓት ክፋላት እዩ ተተኺሉ፣ ስለዚ ከም ሓደ ፋይል ክካፈል ኣይክእልን። ኣብ ክንድኡ ነቲ ሓደ ፋይል ዝኾነ ሕታም ካብ GitHub Releases ኣውርዱ።",
  "settings.peer_id_sheet.title": "መለለዪ ኣቻኹም",
  "settings.peer_id_sheet.copy": "መለለዪ ኣቻ ቅዳሕ",
  "settings.peer_id_sheet.note":
    "እዚ ዝሰርሕ ክልቴኹም ኣብ ውሽጢ ርሕቀት ብሉቱዝ ክትህልዉ ከለኹም ጥራይ እዩ። ሰብ ካብ ዝኾነ ቦታ መልእኽቲ ክሰደልኩም እንተ ደሊኹም፣ ኣብ ክንድኡ QR ኮድኩም ኣካፍሉ።",

  // ---- Settings: search ----
  "settings.search.placeholder": "ቅጥዕታት ድለ…",
  "settings.search.a11y": "ቅጥዕታት ድለ",
  "settings.search.close": "ምድላይ ዕጸው",
  "settings.search.clear": "ምድላይ ኣጽሪ",
  "settings.search.hint": "ኣበይ ይሃሉ ኣበይ፣ ቅጥዒ ብስሙ ርኸቡ።",
  "settings.search.no_results": "ምስ «{query}» ዝሰማማዕ ቅጥዒ የለን",

  // ---- Settings: hub rows ----
  "settings.section.general": "ሓፈሻዊ",
  "settings.section.general_desc": "ኣማራጺ ተግባራት፣ ምስራዝ ምስዳድ፣ ሚድያ፣ ዳግም ምቕማጥ",
  "settings.section.privacy": "ብሕትውናን ድሕንነትን",
  "settings.section.privacy_desc": "ቁልፊ ኣፕ፣ መፍለጢታት፣ ዝተኣገዱ ሰባት",
  "settings.section.network": "ኔትዎርክን ሪለያትን",
  "settings.section.network_desc":
    "ኢንተርነት ከም መተካእታ፣ ናይ Nostr ሪለያት፣ ምስ bitchat ምስምማዕ",
  "settings.section.storage": "መኽዘንን ዳታን",
  "settings.section.storage_desc": "ኣጠቓቕማን ግዝያዊ መኽዘንን",
  "settings.section.permissions": "ፍቓዳት",
  "settings.section.permissions_desc": "ብሉቱዝ፣ ኣቀማምጣ፣ መፍለጢታት፣ ካሜራ፣ ማይክሮፎን",
  "settings.section.diagnostics": "ቴክኒካዊ ሓበሬታ",
  "settings.section.diagnostics_desc": "ኩነታት ምትእስሳርን ኣብ ቀረባ ዘለዉ መሳርሒታትን",
  "settings.section.appearance": "መልክዕ",
  "settings.section.appearance_desc": "ቴማን ቋንቋን",
  "settings.section.help": "ሓገዝን ርእይቶን",
  "settings.section.help_desc": "ተራኸቡና፣ ጌጋ ሓብሩ፣ ወይ ተደጋገምቲ ሕቶታት ኣንብቡ",
  "settings.section.support": "ደገፍ",
  "settings.section.support_desc": "ምምዕባል ንክቕጽል ሓግዙ",
  "settings.section.about": "ብዛዕባ",
  "settings.section.about_desc": "ሕታም፣ ዝርዝር ለውጥታትን ምንጪ ኮድን",

  // ---- Settings: group headings ----
  "settings.group.messages": "መልእኽትታት",
  "settings.group.media": "ሚድያ",
  "settings.group.reset": "ዳግም ምቕማጥ",
  "settings.group.always_on": "ኩሉ ግዜ በሪሁ",
  "settings.group.lock": "ቁልፊ ኣፕ",
  "settings.group.notifications": "መፍለጢታት",
  "settings.group.blocked": "ዝተኣገዱ",
  "settings.group.internet": "ኢንተርነት",
  "settings.group.local": "ከባብያዊ",
  "settings.group.transports": "መራኸቢታት",
  "settings.group.nearby": "ኣብ ቀረባ",
  "settings.group.sync": "ምውህሃድ",
  "settings.group.theme": "ቴማ",
  "settings.group.language": "ቋንቋ",

  // ---- Settings: general ----
  "settings.general.undo": "ምስራዝ ምስዳድ",
  "settings.general.undo_a11y": "ምስራዝ ምስዳድ: {value}",
  "settings.general.quality_a11y": "ጽሬት ምስዳድ ናብ {value} ቀይር",
  "settings.general.undo_desc": "ቅድሚ ምኻዱ ክትስሕብዎ ምእንቲ፣ ዝተሰደደ መልእኽቲ ንሓጺር ግዜ ይሕዞ",
  "settings.general.undo_off_desc": "ብቕጽበት ይስደድ፣ ምስራዝ የለን",
  "settings.general.undo_2": "2 ካልኢታት",
  "settings.general.undo_2_desc": "ንምስሓቡ ቅልጡፍ ዕድል",
  "settings.general.undo_10": "10 ካልኢታት",
  "settings.general.undo_10_desc": "እቲ ዝነውሐ ግዜ",
  "settings.general.quality": "ጽሬት ምስዳድ",
  "settings.general.quality_desc":
    "ካብ ካሜራኹም ወይ መኽዘን ስእልታትኩም ንዝስደዱ ስእልታት ይምልከት። ብዝኾነ፣ ኩሉ ስእሊ ንመርበብ ብዝሰማማዕ መጠን ይቕየር።",
  "settings.general.quality_low": "ትሑት",
  "settings.general.quality_low_desc": "ዝነኣሱ ስእልታት፣ ቀልጢፎም ዝስደዱ",
  "settings.general.quality_medium": "ማእከላይ",
  "settings.general.quality_medium_desc": "ሚዛናዊ ዝርዝርን ቅልጣፈን",
  "settings.general.quality_high": "ልዑል",
  "settings.general.quality_high_desc": "ዝበዝሐ ዝርዝር ይዕቅብ",
  "settings.general.show_media": "ሚድያ ባዕሉ ኣርኢ",
  "settings.general.show_media_desc":
    "ስእልታትን ቪድዮታትን ኣብ ዕላል ይረኣዩ፣ ወይ ክሳብ እትጠውቑ ተሓቢኦም ይጸንሑ",
  "settings.general.spam_filter": "መጻረዪ ስፓም",
  "settings.general.spam_filter_desc":
    "ካብ ኣዝዮም ቀልጢፎም ዝጽሕፉ፣ ዝደጋግሙ ወይ ሊንክታት ዘጥሕሉ ሰባት ዝመጹ ህዝባዊ መልእኽትታት ይሓብእ። ብሕታዊ መልእኽትታት ፈጺሞም ኣይጻረዩን።",
  "settings.general.reset": "ቅጥዕታት ዳግም ኣቐምጥ",
  "settings.general.media_retention": "ሚድያ ዝዕቀበሉ ግዜ",
  "settings.general.media_retention_desc":
    "ስእልታት፣ ቪድዮታት፣ መልእኽትታት ድምጺን ፋይላትን ድሕሪ እቲ ዝተመርጸ ግዜ ይድምሰሱ",
  "settings.general.media_retention_sheet":
    "ሚድያ ኣብዚ መሳርሒ ክንደይ ግዜ ከም ዝጸንሕ ምረጹ። ዝተደምሰሰ ሚድያ ክምለስ ኣይክእልን።",
  "settings.general.retention_7_desc":
    "ዝወሓደ ይተርፍ። እቲ ስልኪ ባዕሉ ሓደጋ እንተኾይኑ እዚ ይበልጽ።",
  "settings.general.retention_14_desc":
    "ኔትዎርክ ኣብ ዘይብሉ ቦታ ንሓደ ወይ ክልተ ሰሙን፣ ማእከላይ ኣማራጺ።",
  "settings.general.retention_30_desc":
    "ዕላላት ንነዊሕ ግዜ ክንበቡ ይገብር፣ ዝበዝሐ ድማ ኣብ መኽዘን ይዕቅብ።",
  "settings.general.message_retention": "ዝበንኑ መልእኽትታት",
  "settings.general.message_retention_default": "መበገሲ ቆጻሪ ግዜ ንሓደሽቲ ዕላላት",
  "settings.general.message_retention_default_desc":
    "ንሓደሽቲ ቀጥታዊ መልእኽትታት፣ ከምኡውን ኣብዚ ስልኪ ንክፍልታት፣ ቻነላትን ጉጅለታትን",
  "settings.general.message_retention_default_sheet":
    "ሓደሽቲ ቀጥታዊ መልእኽትታት በዚ ቆጻሪ ግዜ ይጅምሩ፣ ዝኾነ ካብ ክልቲኦም ሰባት ድማ ኣብቲ ዕላል ክቕይሮ ይኽእል። ክፍልታት፣ ቻነላትን ጉጅለታትን ኣብዚ ስልኪ ጥራይ ይስዕብዎ፣ ነፍሲ ወከፍ መልእኽቲ ካብ ዝኣተወሉ እዋን ተቖጺሩ። ስክሪንሾት ምኽልካል ኣይከኣልን፣ ኣብ ቀጥታዊ መልእኽቲ ዝተሰደደልኩም ክፍሊታት ድማ ክሳብ እትወስድዎ ይጸንሑ።",
  "settings.general.message_retention_off_desc":
    "ነቲ ዕላል ክሳብ እተጽርይዎ ወይ ክሳብ እትወጽእዎ መልእኽትታት ይጸንሑ",
  "settings.general.message_retention_1_desc":
    "ዝወሓደ ይተርፍ፣ እቲ ስልኪ ባዕሉ ሓደጋ እንተኾይኑ",
  "settings.general.message_retention_7_desc": "ንምንባብ ሓደ ሰሙን፣ ድሕሪኡ ይበንኑ",
  "settings.general.message_retention_30_desc": "ዕላላት ንነዊሕ ግዜ ክንበቡ ይገብር",
  "settings.general.message_retention_confirm_title": "ዝቐደሙ መልእኽትታት ይደምሰሱ?",
  "settings.general.message_retention_confirm_1":
    "ኣብ ክፍልታት፣ ቻነላት፣ ጉጅለታትን ካብ ቻነል ቦታ ዝተጀመሩ ዕላላትን ዘለዉ፣ ካብ 1 መዓልቲ ንላዕሊ ዝጸንሑ መልእኽትታት ምስ ሚድያኦም ሕጂ ካብዚ ስልኪ ክድምሰሱ እዮም። ካልኦት ቀጥታዊ መልእኽትታት ናቶም ቆጻሪ ግዜ ይሕዙ። እዚ ክምለስ ኣይክእልን እዩ።",
  "settings.general.message_retention_confirm_7":
    "ኣብ ክፍልታት፣ ቻነላት፣ ጉጅለታትን ካብ ቻነል ቦታ ዝተጀመሩ ዕላላትን ዘለዉ፣ ካብ 7 መዓልታት ንላዕሊ ዝጸንሑ መልእኽትታት ምስ ሚድያኦም ሕጂ ካብዚ ስልኪ ክድምሰሱ እዮም። ካልኦት ቀጥታዊ መልእኽትታት ናቶም ቆጻሪ ግዜ ይሕዙ። እዚ ክምለስ ኣይክእልን እዩ።",
  "settings.general.message_retention_confirm_30":
    "ኣብ ክፍልታት፣ ቻነላት፣ ጉጅለታትን ካብ ቻነል ቦታ ዝተጀመሩ ዕላላትን ዘለዉ፣ ካብ 30 መዓልታት ንላዕሊ ዝጸንሑ መልእኽትታት ምስ ሚድያኦም ሕጂ ካብዚ ስልኪ ክድምሰሱ እዮም። ካልኦት ቀጥታዊ መልእኽትታት ናቶም ቆጻሪ ግዜ ይሕዙ። እዚ ክምለስ ኣይክእልን እዩ።",
  "settings.general.reset_desc":
    "ምርጫታት ናብ መበገሲ ይመልስ፣ መንነትኩም፣ መልእኽትታት፣ ርክባትን ቦርሳን ከይተተንከፉ",
  "settings.general.reset_title": "ቅጥዕታት ዳግም ይቐመጡ?",
  "settings.general.reset_body":
    "ምርጫታት ናብ መበገሲ ይምለሱ፣ መልክዕ፣ ቋንቋ፣ መፍለጢታት፣ ምስራዝ ምስዳድን ምትእስሳርን (ኣፍደገ ኢንተርነት፣ ድልድል መርበብ፣ ሪለያት) ሓዊሱ። ቁልፊ ኣፕ፣ መልእኽትታትን ሚድያን ክንደይ ግዜ ከም ዝዕቀቡ፣ መቐየሪ ኢንተርነት፣ Tor ከምኡውን ድልድላቱ፣ ከምኡውን ኩነታትኩም ከም ዝተቐመጡ ይጸንሑ። መንነትኩም፣ መልእኽትታትኩም፣ ርክባትኩምን ቦርሳኹምን ኣይትንከፉን።",
  "settings.general.reset_confirm": "ዳግም ኣቐምጥ",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ድሕንነት ዝሓለፉ መልእኽትታት",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet ኣብ ቀጥታዊ መልእኽትታት ኩሉ ግዜ በሪሁ ኣሎ",
  "settings.security.signed_packets": "ዝተኸተሙ ፓኬታት",
  "settings.security.signed_packets_desc": "ኩሉ ፓኬት ብመገዲ Ed25519 ዝተኸተመ እዩ",
  "settings.security.hide_previews": "ትሕዝቶ መፍለጢታት ሕባእ",
  "settings.security.hide_previews_desc":
    "ሰዳድን መልእኽትን ኣብ ዝተቖለፈ ስክሪንኩም ከይረኣዩ ይገብር፣ እቲ ስክሪን ከይተኸፍተ የርእዮም እዩ",
  "settings.security.ring_alerts": "መፍለጢታት ቃጭል",
  "settings.security.ring_alerts_desc":
    "ሓፈሻዊ መቐየሪ ናይ ቃጭል። እንተ ጠፊኡ፣ ንውልቀ ርክባት ዝሃብኩምዎ ፍቓድ ብዘየገድስ፣ ኩሉ ቃጭል ብሓንሳብ ይንጸግ።",
  "settings.security.background_notice": "መፍለጢ ድሕረ ባይታ",
  "settings.security.background_notice_desc":
    "ኣህድእዎ ወይ ሕብእዎ። መፍለጢታት መልእኽቲ በሪሆም ይጸንሑ።",
  "settings.security.no_blocked": "ዝተኣገደ ሰብ የለን",
  "settings.security.no_blocked_desc":
    "ዝተኣገዱ ሰባት መልእኽቲ ክሰዱልኩም ወይ ኣብ ገጽ «መርበብ» ክረኣዩ ኣይክእሉን",
  "settings.security.unblock_title": "ዕግድ ናይዚ ሰብ ኣልዕል",
  "settings.security.unblock": "ዕግድ ኣልዕል",
  "settings.security.unblock_peer": "ዕግድ ናይ {name} ኣልዕል",
  "settings.security.unblock_body":
    "{name} ደጊሞም መልእኽቲ ክሰዱልኩም ክኽእሉ እዮም፣ ኣብ ቀረባ ምስ ዝህልዉ ድማ ኣብ ገጽ «መርበብ» ተመሊሶም ክረኣዩ እዮም።",
  "settings.security.app_lock": "Airhop ቆልፍ",
  "settings.security.app_lock_desc":
    "Airhop ንምኽፋት ቁልፊ ስክሪን ስልክኹም (Face ID፣ ኣሰር ኣጻብዕ ወይ መሕለፊ ኮድ) ይሓትት። ቁልፊ ስክሪን ኣብ ዝኾነ እዋን እንተ ተኣልዩ፣ ካብ Airhop ደገ ከይትተርፉ እዚ ቅጥዒ ባዕሉ ይጠፍእ።",
  "settings.security.app_lock_auth_prompt": "ቁልፊ ኣፕ ንምብራህ ንስኹም ምዃንኩም ኣርእዩ",
  "settings.security.app_lock_after": "ባዕሉ ምቑላፍ",
  "settings.security.app_lock_after_desc":
    "Airhop ደጊሙ ቅድሚ ምሕታቱ ኣብ ድሕረ ባይታ ክንደይ ግዜ ክጸንሕ ከም ዝኽእል።",
  "settings.security.lock_immediately": "ብቕጽበት",
  "settings.security.lock_after_1m": "ድሕሪ 1 ደቒቕ",
  "settings.security.lock_after_5m": "ድሕሪ 5 ደቓይቕ",
  "settings.security.lock_after_30m": "ድሕሪ 30 ደቓይቕ",
  "settings.security.app_lock_no_screen_lock": "መጀመርታ ቁልፊ ስክሪን ኣቐምጡ",
  "settings.security.app_lock_no_screen_lock_body":
    "ቁልፊ ኣፕ ነቲ ናይ ስልክኹም ቁልፊ ስክሪን ተጠቒሙ Airhop ይኸፍት፣ እዚ ስልኪ ድማ ቁልፊ ስክሪን የብሉን። ኣብ ቅጥዕታት ስልኪ መሕለፊ ኮድ፣ PIN ወይ ቅዲ ወስኹ፣ ድሕሪኡ እዚ ኣብርሁ።",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ኢንተርነት ከም መተካእታ",
  "settings.network.internet_desc":
    "ሰባት መርበብ ካብ ርሕቀት ወጻኢ ምስ ዝኾኑ፣ ብመገዲ ናይ Nostr ሪለያት ይቕጽል",
  "settings.network.internet_off_title": "ኢንተርነት ይጥፋእ?",
  "settings.network.internet_off_body":
    "Airhop ብብሉቱዝ ጥራይ ክሰርሕ እዩ። ምስ ዝኾነ ናይ Nostr ሪለይ ምርኻብ የቋርጽ፣ Tor፣ ኣፍደገ ኢንተርነትን ድልድል መርበብን ድማ ኢንተርነት ክሳብ ዝምለስ ደው ይብሉ። ኣብ ቀረባ ዘሎ ዕላል ብሉቱዝ ምስራሑ ይቕጽል።",
  "settings.network.turn_off": "ኣጥፍእ",
  "settings.network.discovery": "ምርካብ ሪለያት ብቦታ",
  "settings.network.discovery_desc":
    "ካብ 300+ ዝተዘርግሑ ሪለያት፣ ንሓደ ክፋል ካርታ ዝቐረቡ ሪለያት ባዕሉ ይመርጽ",
  "settings.network.discovery_needs_relay": "መጀመርታ ውልቃዊ ሪለይ ወስኹ",
  "settings.network.discovery_needs_relay_body":
    "Airhop ናብ ዝቐረቡ ሪለያት ዘመርሖ ባዕሉ ምርካብ እዩ። ምጥፋኡ ትርጉም ዘለዎ ኣብ ታሕቲ ናትኩም ሪለያት ምስ ኣቐመጥኩም ጥራይ እዩ፣ ስለዚ መጀመርታ እንተወሓደ ሓደ ወስኹ።",
  "settings.network.custom_only_title": "ውልቃዊ ሪለያትኩም ጥራይ ክትጥቀሙ?",
  "settings.network.custom_only_body":
    "ቻነላት ቦታን ድልድል መርበብን ዝቐረቡ ሪለያት ባዕሎም ምምራጽ ገዲፎም፣ ነቶም ዝወሰኽኩምዎም ጥራይ ክጥቀሙ እዮም። እዚ ሽፋን ከጉድል ይኽእል፣ ኣብ ዝቐረቡ ሪለያት ዝእከቡ ተጠቀምቲ bitchat ድማ ምርኻብ ከተቋርጹ ትኽእሉ ኢኹም።",
  "settings.network.custom": "ውልቃዊ ሪለያት",
  "settings.network.custom_desc": "ንቻነላት ቦታን ንድልድል መርበብን ናትኩም ሪለያት ወስኹ",
  "settings.network.dm_relays": "ሪለያት መልእኽቲ",
  "settings.network.dm_relays_desc":
    "ቀጥታዊ መልእኽትታትን ብሕታዊ ቻነላትን ኩሉ ግዜ ንኣታቶም ይጥቀሙ። ውልቃዊ ሪለያት ኣይቕይርዎምን።",
  "settings.network.discovery_back_on": "ምርካብ ሪለያት ብቦታ ተመሊሱ በሪሁ",
  "settings.network.discovery_back_on_body":
    "እዚ ናይ መወዳእታ ውልቃዊ ሪለይኩም ነይሩ። ቻነላት ቦታ ዝዝርግሕሉ ቦታ የድልዮም፣ ስለዚ Airhop ዝቐረቡ ሪለያት ደጊሙ ባዕሉ ይመርጽ ኣሎ።",
  "settings.network.add_relay": "ሪለይ ወስኽ",
  "settings.network.remove_relay": "{url} ኣልግስ",
  "settings.network.add_short": "ወስኽ",
  "settings.network.relay_duplicate": "እዚ ሪለይ ድሮ ኣብ ዝርዝርኩም ኣሎ።",
  "settings.network.relay_invalid":
    "ቅኑዕ ኣድራሻ ሪለይ ኣእትዉ፣ ንኣብነት relay.example.com። ፖርት ዘድሊ እቲ ሪለይ መበገሲ ፖርት ምስ ዘይጥቀም ጥራይ እዩ። ኣድራሻታት IP ከምኡውን ከባብያዊ ስማት ኣይፍቀዱን።",
  "settings.network.lan": "ከባብያዊ ኔትዎርክ",
  "settings.network.lan_desc":
    "ኣብ ሓደ Wi-Fi ዘለዉ ሰባት ይበጽሕ፣ iPhone ይኹን Android ብዘየገድስ። ኣብቲ ኔትዎርክ ዘለዉ ካልኦት መሳርሒታት Airhop ከም እተስርሑ ክርእዩ ይኽእሉ።",
  "settings.network.lan_searching": "ኣብዚ ኔትዎርክ መሳርሒ Airhop የለን",
  "settings.network.lan_active": "ኣብዚ ኔትዎርክ ተራኺቡ",
  "settings.network.lan_unavailable": "ምስ Wi-Fi ኔትዎርክ ኣይተራኸበን",
  "settings.network.lan_permission": "Airhop ከባብያዊ ኔትዎርክ ክጥቀም ኣይተፈቕደሉን",
  "settings.network.lan_unsupported": "ኣብዚ መሳርሒ ኣይርከብን",
  "settings.network.lan_foreground":
    "Airhop ኣብ ድሕረ ባይታ ምስ ዝኸውን ደው ይብል። ብሉቱዝ ምስራሑ ይቕጽል።",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ሓደ ዓይነት ስርዓት ዘለዎም ክልተ ስልክታት ስእልታትን ፋይላትን ብቕልጡፍ ይለዋወጡ። ብዝኾነ፣ ብሉቱዝ ኩሉ ይስከም።",
  "settings.network.wifi_unstable":
    "ደው ኢሉ። ኣብዚ ስልኪ Wi-Fi ብተደጋጋሚ የዕንቅፍ ነይሩ። ዳግማይ ንምፍታን ኣጥፊእኩም ኣብርሁ።",
  "settings.network.wifi_pair": "ምጽማድ",
  "settings.network.wifi_paired": "ዝተጻመዱ መሳርሒታት",
  "settings.network.wifi_pair_find": "መሳርሒ ርኸብ",
  "settings.network.wifi_pair_find_desc":
    "ኣብ ቀረባ ዘሎን ርእሱ ዘርእን iPhone ድለዩ። ክልቲኦም ስልክታት iOS 26 ወይ ዝሓደሸ የድልዮም።",
  "settings.network.wifi_pair_show": "እዚ iPhone ኣርኢ",
  "settings.network.wifi_pair_show_desc":
    "ኣብ ቀረባ ዘሎ iPhone ነዚ ክረኽቦ ፍቐዱ። ሓደ ካባኹም ይደሊ፣ እቲ ካልእ የርኢ፣ ብሓንሳብ።",
  "settings.network.wifi_pair_find_action": "ኣብ ቀረባ ዘሎ iPhone ምረጽ",
  "settings.network.wifi_pair_show_action": "እዚ iPhone ክርከብ ግበር",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ሕጂ ኣይርከብን",
  "settings.network.wifi_pair_forget": "ምጽማድ ኣብ ኣፕ ቅጥዕታት ኣልግሱ",
  "settings.network.bitchat": "ምስ bitchat ምስምማዕ",
  "settings.network.bitchat_desc":
    "ምስ bitchat ሓደ ዓይነት BLE መርበብ፣ ምሉእ ብምሉእ ይሰማማዕ። እዚ ኩሉ ግዜ በሪሁ እዩ፣ ክጠፍእ ድማ ኣይክእልን።",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "ኣብ ድሕረ ባይታ ምስራሕ",
  "settings.conn.background_desc": "Airhop ዕጹው ከሎ እውን መርበብ ምስራሑ ይቕጽል",
  "settings.conn.background_on_title": "መርበብ ምስራሑ ይቐጽል?",
  "settings.conn.background_on_body":
    "Airhop ዕጹው ከሎ እውን መልእኽትታት ምምሕልላፍን ምቕባልን ይቕጽል፣ ስለዚ ርሒቕኩም ከለኹም እውን መልእኽትታት ይኣትዉ። Android እዚ ኣብ ዝገብረሉ እዋን ቀጻሊ መፍለጢ የርኢ።",
  "settings.conn.background_off_title": "Airhop ምስ ተዓጽወ መርበብ ደው ይበል?",
  "settings.conn.background_off_body":
    "መልእኽትታት ዝኣትዉ Airhop ክፉት ከሎ ጥራይ እዩ፣ እዚ ስልኪ ድማ ንኣብ ቀረባ ዘለዉ ሰባት ምምሕልላፍ የቋርጽ። እቲ ቀጻሊ መፍለጢ ይጠፍእ።",
  "settings.conn.autostart": "ባዕሉ ምጅማር",
  "settings.conn.autostart_desc": "ስልክኹም ዳግም ምስ ጀመረ መርበብ ዳግም ይጅምር",
  "settings.conn.autostart_on_title": "ድሕሪ ዳግም ምጅማር Airhop ይጀምር?",
  "settings.conn.autostart_on_body":
    "ስልክኹም ኣብ ዝቕጽል ዳግም ኣብ ዝጅምረሉ፣ Airhop ባዕሉ ጀሚሩ ናብ መርበብ ይምለስ፣ ክሳብ ዝጅምር ድማ መፍለጢ የለን። ገለ ኣፍረይቲ ስልኪ፣ ኣብ ናይ ባተሪ ቅጥዕታቶም እውን እንተ ዘይፈቒድኩም፣ ነዚ ይዓግትዎ።",
  "settings.conn.autostart_off_title": "ድሕሪ ዳግም ምጅማር ባዕሉ ምጅማር ይቋረጽ?",
  "settings.conn.autostart_off_body":
    "ስልክኹም ዳግም ምስ ጀመረ፣ Airhop ባዕልኹም ክሳብ እትኸፍትዎ ዕጹው ኮይኑ ይጸንሕ።",
  "settings.conn.live_voice": "ቀጥታ ድምጺ",
  "settings.conn.live_voice_desc": "ምስ ኣብ ቀረባ ዘለዉ ሰባት ከም ዎኪ-ቶኪ ተዛረቡ",
  "settings.conn.live_voice_on_title": "ቀጥታ ድምጺ ይብራህ?",
  "settings.conn.live_voice_on_body":
    "ማይክሮፎን ጠዊቕኩም ምስ ሓዝኩም፣ ክትዛረቡ ከለኹም ድምጽኹም ናብ ኩሎም ኣብ ርሕቀት ብሉቱዝ ዘለዉ ይበጽሕ፣ ድምጾም ድማ ኣብ ስልክኹም ይስማዕ። ምስ ገደፍኩም፣ እቲ ሓደ ድምጺ ከም መልእኽቲ ድምጺ እውን ይስደድ።",
  "settings.conn.live_voice_off_title": "ቀጥታ ድምጺ ይጥፋእ?",
  "settings.conn.live_voice_off_body":
    "ድሕሪ ሕጂ ብቐጥታ ክትዛረቡ ኣይትኽእሉን፣ ካብ ካልኦት ዝመጽእ ቀጥታ ድምጺ ድማ ኣይስማዕን። ሕጂ እውን ከም መልእኽቲ ድምጺ ይኣቱ።",
  "settings.conn.live_video": "ቀጥታ ቪድዮ",
  "settings.conn.live_video_desc":
    "ካሜራኹም ናብ ኣብ ቀረባ ዘለዉ ሰባት ብቐጥታ ኣመሓላልፉ፣ ናቶም ድማ ተዓዘቡ",
  "settings.conn.live_video_on_title": "ቀጥታ ቪድዮ ይብራህ?",
  "settings.conn.live_video_on_body":
    "ካብ ካሜራ ናብ ኣብ ርሕቀት ብሉቱዝ ዘለዉ ሰባት ቀጥታ ስርጭት ክትጅምሩ ትኽእሉ ኢኹም፣ ናቶም ስርጭታት ድማ ኣብ ዕላላትኩም ይረኣዩን ኣብዚ ስልኪ ይቕረጹን።",
  "settings.conn.live_video_off_title": "ቀጥታ ቪድዮ ይጥፋእ?",
  "settings.conn.live_video_off_body":
    "ድሕሪ ሕጂ ቀጥታ ስርጭት ክትጅምሩ ኣይትኽእሉን፣ ካብ ካልኦት ዝመጹ ስርጭታት ድማ ኣይረኣዩን ኣይቕረጹን። ሓጺር ስርጭት ግን ከም ልሙድ ቪድዮ ይኣቱ።",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "ብመገዲ Tor ምሕላፍ",
  "settings.conn.tor_desc": "ንተወሳኺ ብሕትውና ናይ Nostr ትራፊክ ብመገዲ Tor የሕልፍ",
  "settings.conn.tor_on_title": "ናይ Nostr ትራፊክ ብመገዲ Tor ይሕለፍ?",
  "settings.conn.tor_on_body":
    "ናይ Nostr ሪለያት ናይ IP ኣድራሻኹም ምርኣይ የቋርጹ። ምትእስሳር ዝያዳ ግዜ ይወስድ፣ መልእኽትታት ድማ ብድንጉይ ይኣትዉ። ብሉቱዝ ኣይትንከፍን።",
  "settings.conn.tor_off_title": "ብመገዲ Tor ምሕላፍ ይጥፋእ?",
  "settings.conn.tor_off_body":
    "ናይ Nostr ትራፊክ ደጊሙ ብልሙድ ምትእስሳርኩም ይሓልፍ፣ ስለዚ ሪለያት ናይ IP ኣድራሻኹም ደጊሞም ይርእዩ። ብዝኾነ ብሉቱዝ ኣይትንከፍን።",
  "settings.conn.tor_unavailable": "ኣብዚ ሕታም ብመገዲ Tor ምሕላፍ ኣይርከብን።",
  "settings.conn.tor_timeout":
    "Tor ገና ኣይተራኸበን። በሪሁ ይጸንሕ ምፍታን ድማ ይቕጽል፤ ብመገዲ Tor ምሕላፍ ምስ ጀመረ፣ ወይ እዚ ኔትዎርክ እንተ ዓጊትዎ፣ ገጽ «መርበብ» ክሕብር እዩ።",
  "settings.conn.tor_failed": "Tor ክጅምር ኣይከኣለን። ድሕሪ ቁሩብ ዳግማይ ፈትኑ።",
  "settings.conn.tor_bad_bridges":
    "Tor ነዞም መስመራት ድልድል ክጥቀመሎም ኣይከኣለን። ፈትሽዎም፣ ወይ ካልእ ምትእስሳር ምረጹ።",
  "settings.conn.tor_port_busy":
    "ካልእ ኣፕ፣ መብዛሕትኡ ግዜ Tor ዘስርሕ ካልእ ኣፕ፣ ነቲ Tor ዘድልዮ ፖርት ይጥቀመሉ ኣሎ። ዕጸውዎ፣ ድሕሪኡ ዳግማይ ፈትኑ።",
  "settings.tor.status": "ኩነታት Tor",
  "settings.tor.connection": "ምትእስሳር",
  "settings.tor.mode_off": "ቀጥታ",
  "settings.tor.mode_off_desc":
    "ብቐጥታ ምስ Tor ይራኸብ። ዝቐልጠፈ እዩ፣ ግን እዚ ኔትዎርክ ዝከታተል ዝኾነ ሰብ Tor ከም እትጥቀሙ ክርኢ ይኽእል።",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Tor ከም እትጥቀሙ ይሓብእ፣ ድልድላት ኣብ ዝተዓገትሉ እውን ምስራሕ ይቕጽል። ንምትእስሳር ዝደንጎየ እዩ።",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Tor ከም እትጥቀሙ ይሓብእ። ካብ Snowflake ይቀልጥፍ፣ ግን እዞም ድልድላት ህዝባውያን እዮም ገለ ኔትዎርካት ድማ ይዓግትዎም።",
  "settings.tor.mode_custom": "ውልቃዊ ድልድላት",
  "settings.tor.mode_custom_desc":
    "ካብ bridges.torproject.org ዝረኸብኩምዎም መስመራት ድልድል obfs4 ወይ WebTunnel ተጠቐሙ። ካልኦት ምስ ዘይሰርሑ እዚ ፈትኑ።",
  "settings.tor.custom_placeholder": "ኣብ ነፍሲ ወከፍ መስመር ሓደ መስመር ድልድል ለጥፉ",
  "settings.tor.custom_apply_hint": "ንምትእስሳር ካብቲ ሳጹን ወጻኢ ጠውቑ።",
  "settings.tor.custom_empty": "መጀመርታ እንተወሓደ ሓደ መስመር ድልድል ወስኹ።",
  "settings.tor.recovered":
    "Tor ዝሓለፈ ግዜ ምጅማሩ ኣይወድአን፣ ስለዚ ትራፊክ ኢንተርነት ደው ኢሉ ኣሎ። ዳግማይ ፈትኑ፣ ወይ ብዘይ Tor ኣብ መስመር ንምእታው Tor ኣጥፍኡ።",
  "settings.tor.retry": "ዳግማይ ፈትን",
  "settings.conn.mint_clearnet": "ትራፊክ ሓታሚ ገንዘብ ብልሙድ ኢንተርነት ፍቐድ",
  "settings.conn.mint_clearnet_desc":
    "ኣብ iOS Tor ዝሽፍኖ Nostr ጥራይ እዩ። ሕቶታት ሓታሚ ገንዘብ ንምዕጋት ጠፊኡ ግደፍዎ፤ ecash ብመገዲ መርበብ ብዝኾነ ምስራሑ ይቕጽል።",
  "settings.conn.gateway": "ኣፍደገ ኢንተርነት",
  "settings.conn.gateway_desc":
    "ኣብ ቀረባ ዘሎ ኢንተርነት ዘይብሉ ስልኪ ናብ ቻነላት ቦታ ክበጽሕ ምእንቲ፣ ምትእስሳርኩም ኣልቅሑ",
  "settings.conn.gateway_on_title": "ኣፍደገ ኢንተርነት ይብራህ?",
  "settings.conn.gateway_on_body":
    "ናይ ገዛእ ርእሶም ምትእስሳር ዘይብሎም ኣብ ቀረባ ዘለዉ ስልክታት፣ መልእኽትታት ቻነል ቦታ ብመገዲ ናትኩም ክሰዱን ክቕበሉን እዮም። ሞባይል ዳታኹምን ባተሪኹምን ይጥቀም። እዞም መልእኽትታት ብደረስቶም ዝተኸተሙ ህዝባውያን ጽሑፋት እዮም፣ ስለዚ ብእኹም ዝሓልፍ ከተንብቡ እምበር ክትቅይሩ ኣይትኽእሉን።",
  "settings.conn.gateway_off_title": "ኣፍደገ ኢንተርነት ይጥፋእ?",
  "settings.conn.gateway_off_body":
    "ኣብ ቀረባ ዘለዉ ኢንተርነት ዘይብሎም ስልክታት ብመገዲ ናትኩም ናብ ቻነላት ቦታ ምብጻሕ የቋርጹ። ናይ ገዛእ ርእስኹም መልእኽትታት ኣይትንከፉን።",
  "settings.conn.bridge": "ድልድል መርበብ",
  "settings.conn.bridge_desc":
    "ህዝባዊ ዕላል #bluetooth ናይዚ ቦታ፣ ብመገዲ ኢንተርነት ምስ ካልኦት ካብ ርሕቀት ወጻኢ ዘለዉ ተጠቀምቲ ብሉቱዝ የራኽብ",
  "settings.conn.bridge_on_title": "ድልድል መርበብ ይብራህ?",
  "settings.conn.bridge_on_body":
    "ህዝባዊ መልእኽትታት #bluetooth ናትኩም ብመገዲ ኢንተርነት ናብ ከባቢኹም ክዝርግሑ እዮም፣ ስለዚ ካብ ርሕቀት ብሉቱዝ ንላዕሊ ዘለዉ ሰባት ከንብብዎም ይኽእሉ። ስልክኹም እውን ናይ ኣብ ቀረባ ዘለዉ ስልክታት ብድልድል ዝተራኸቡ መልእኽትታት ብዳታኹም ይስከም። ብሕታዊ መልእኽትታት ፈጺሞም ብድልድል ኣይሓልፉን፣ «ኣብ ቀረባ ጥራይ» ድማ ዝኾነ ውልቀ መልእኽቲ ኣብ ቀረባ የጽንሖ።",
  "settings.conn.bridge_off_title": "ድልድል መርበብ ይጥፋእ?",
  "settings.conn.bridge_off_body":
    "ህዝባዊ መልእኽትታት #bluetooth ናትኩም ደጊሞም ኣብ ውሽጢ ርሕቀት ብሉቱዝ ይጸንሑ፣ ስልክኹም ድማ ንኻልኦት ብድልድል ዝተራኸቡ መልእኽትታት ምስካም የቋርጽ።",
  "settings.conn.bridge_needs_location": "ድልድል መርበብ ኣቀማምጣ የድልዮ",
  "settings.conn.bridge_needs_location_desc":
    "ብዝተረኽበ ኣቀማምጣ ከባቢኹም ይፈልጥ። ድልድል ንምጅማር ፍቓድ ኣቀማምጣ ሃቡ።",
  "settings.conn.grant_location": "ፍቓድ ኣቀማምጣ ሃብ",
  "settings.conn.grant_short": "ፍቐድ",
  "settings.conn.internet_off": "ኢንተርነት ጠፊኡ ኣሎ",
  "settings.conn.internet_off_desc":
    "Tor፣ ድልድል መርበብን ኣፍደገ ኢንተርነትን ኩሎም ኢንተርነት ይጥቀሙ። ንምጥቃሞም ኣብ ትሕቲ «ኔትዎርክን ሪለያትን» «ኢንተርነት ከም መተካእታ» ኣብርሁ።",
  "settings.conn.turn_on": "ኣብርህ",
  "settings.conn.turn_off": "ኣጥፍእ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "ትራፊክ መርበብ",
  "settings.storage.storage_usage": "ኣጠቓቕማ መኽዘን",
  "settings.storage.storage_usage_desc":
    "መልእኽትታት፣ ecash፣ ከምኡውን ኣብ ግዝያዊ መኽዘን ዘለዉ ተተሓሓዝቲ",
  "settings.storage.session_usage": "እዚ ክፍለ ግዜ · {sent} ተሰዲዱ፣ {received} ኣትዩ",
  "settings.storage.cache": "ግዝያዊ መኽዘን",
  "settings.storage.cache_desc": "{size} ተተሓሓዝቲ",
  "settings.storage.clear_cache": "ግዝያዊ መኽዘን ተተሓሓዝቲ ኣጽሪ",
  "settings.storage.clear": "ኣጽሪ",
  "settings.storage.clear_title": "ኣብ ግዝያዊ መኽዘን ዘሎ ሚድያ ይጽረ?",
  "settings.storage.clear_body":
    "ስእልታት፣ ቪድዮታት፣ መልእኽትታት ድምጺን ፋይላትን፣ ዝተሰደዱን ዝኣተዉን ብሓባር፣ ካብዚ መሳርሒ ይእለዩ። ደጊሞም ክወርዱ ኣይክእሉን: ኣብ መልእኽቶም ከምኡ ክሕበር እዩ፣ ሰዳዲ ደጊሞም ክሰዱልኩም ድማ ክትሓትዎም ትኽእሉ ኢኹም። መልእኽትታትን ቦርሳን ኣይትንከፉን።",
  "settings.storage.cleared": "ግዝያዊ መኽዘን ተጸርዩ",
  "settings.storage.freed": "{size} ተለቒቑ።",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ብሉቱዝ",
  "settings.permissions.bluetooth_desc":
    "ኣብ ቀረባ ዘለዉ መሳርሒታት ይረክብ፣ ኣብ መንጎኦም ድማ መልእኽትታት የመሓላልፍ። ብዘይኡ፣ መርበብ ክሰርሕ ኣይክእልን።",
  "settings.permissions.location": "ኣቀማምጣ",
  "settings.permissions.location_desc":
    "ኣብ ቀረባ ዘለዉ ቻነላት ቦታ ይኸፍት። ብዘይኡ፣ እቶም ቻነላት ዕጹዋት ይጸንሑ፣ መርበብ ብሉቱዝ ድማ ከም ቀደሙ ይቕጽል።",
  "settings.permissions.notifications": "መፍለጢታት",
  "settings.permissions.notifications_desc":
    "Airhop ኣብ ስክሪን ኣብ ዘይብሉ እዋን፣ ንሓደሽቲ መልእኽትታት መፍለጢ ተቐበሉ። ብዘይኡ፣ ዝርእይዎም Airhop ምስ ከፈትኩም ጥራይ እዩ።",
  "settings.permissions.camera": "ካሜራ",
  "settings.permissions.camera_desc":
    "QR ኮዳት ኣንብቡ፣ ንምስዳድ ድማ ስእልታት ወይ ቪድዮታት ቅረጹ። ብዘይኡ፣ ካብ መኽዘን ስእልታትኩም ሚድያ ከተካፍሉ ትኽእሉ ኢኹም።",
  "settings.permissions.photos": "ስእልታት",
  "settings.permissions.photos_desc":
    "ካብ መኽዘን ስእልታትኩም ስእልታት ስደዱ፣ ዝተቐበልኩምዎ ሚድያ ድማ ዕቀቡ። ብዘይኡ፣ ሓደሽቲ ስእልታት ብካሜራ ስኢልኩም ክትሰዱ ትኽእሉ ኢኹም።",
  "settings.permissions.microphone": "ማይክሮፎን",
  "settings.permissions.microphone_desc":
    "መልእኽትታት ድምጺ ቅረጹን ስደዱን፣ ወይ ቀጥታ ድምጺ ተጠቐሙ። ብዘይኡ፣ መልእኽትታት ድምጺን ቀጥታ ድምጽን ኣይሰርሑን።",
  "settings.permissions.allow": "እዚ ፍቓድ ሃብ",
  "settings.permissions.open_settings": "ነዚ ፍቓድ ንምቕያር ቅጥዕታት ስርዓት ክፈት",
  "settings.permissions.system": "ስርዓት",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ምትእስሳራት ብሉቱዝ",
  "settings.diag.ble_links_desc": "እዚ ስልኪ ብቐጥታ ዝተራኸበሎም መሳርሒታት",
  "settings.diag.lan": "ከባብያዊ ኔትዎርክ",
  "settings.diag.lan_desc": "ኣብ ሓደ Wi-Fi ኔትዎርክ ዘለዉ ስልክታት",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ካብ ስልኪ ናብ ስልኪ ብዘይ ራውተር",
  "settings.diag.wifi_active": "ይሰርሕ ኣሎ",
  "settings.diag.wifi_unsupported": "ኣብዚ መሳርሒ ኣይድገፍን",
  "settings.diag.wifi_permission": "ፍቓድ ስለ ዘየለ ተዓጊቱ",
  "settings.diag.wifi_unavailable": "ሕጂ ኣይርከብን",
  "settings.diag.wifi_unpaired": "ዝተጻመደ የለን",
  "settings.diag.wifi_unknown": "ራድዮ ይጽበ ኣሎ",
  "settings.diag.relays": "ናይ Nostr ሪለያት",
  "settings.diag.relays_desc": "ንቻነላት ቦታን ብኢንተርነት ንምብጻሕን ይጥቀመሎም",
  "settings.diag.connected": "ተራኺቡ",
  "settings.diag.disconnected": "ኣይተራኸበን",
  "settings.diag.peer_direct": "ቀጥታ ምትእስሳር",
  "settings.diag.peer_relayed": "ብኻልእ መሳርሒ ተሰሚዑ",
  "settings.diag.peer_relay_direct": "መመሓላለፊ መሳርሒ · ቀጥታ ምትእስሳር",
  "settings.diag.peer_relay_relayed": "መመሓላለፊ መሳርሒ · ብኻልእ መሳርሒ ተሰሚዑ",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "ንባብ ሲግናል የለን",
  "settings.diag.no_peers": "ኣብ ውሽጢ ርሕቀት ሰብ የለን",
  "settings.diag.gcs_size": "ዓቐን መጻረዪ",
  "settings.diag.gcs_size_desc": "ዝዓበየ ዝተሰደደ መጻረዪ ምውህሃድ",
  "settings.diag.fpr": "መጠን ጌጋ ምልላይ",
  "settings.diag.fpr_desc": "እዚ ስልኪ ዘይብሉ ፓኬት መጻረዪ ከም ዘሎ ዝሕብረሉ ድግግም",
  "settings.diag.footnote":
    "ኣብዚ ዘሎ ክቕየር ኣይክእልን። Airhop ምስ bitchat ክሰማማዕ ምእንቲ እዞም ዋጋታት ቀዋሚ እዮም።",
  "settings.diag.share": "ቴክኒካዊ ሓበሬታ ኣካፍል",
  "settings.diag.share_desc":
    "ንጸብጻብ ጌጋ ዝኸውን ዝርዝር መራኸቢታትን ቅጥዕታትን። መልእኽትታት፣ ስማትን መፍትሕታትን ኣይሓውስን።",
  "settings.diag.share_fallback": "ምክፋል ክኽፈት ኣይከኣለን። ኣብ ክንድኡ ጸብጻብ ተቐዲሑ።",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "መልክዕ ናብ {value} ቀይር",
  "settings.theme.light": "ብሩህ",
  "settings.theme.light_desc": "ኩሉ ግዜ ብሩህ ሕብርታት ይጥቀም",
  "settings.theme.dark": "ጸልማት",
  "settings.theme.dark_desc": "ኩሉ ግዜ ጸልማት ሕብርታት ይጥቀም",
  "settings.language.en": "እንግሊዝኛ",
  "settings.language.am": "ኣምሓርኛ",
  "settings.language.ar": "ዓረብኛ",
  "settings.language.as": "ኣሳሜዝኛ",
  "settings.language.bn": "በንጋሊ",
  "settings.language.my": "በርምኛ",
  "settings.language.zh_hans": "ቻይንኛ (ቀሊል)",
  "settings.language.zh_hant": "ቻይንኛ (ባህላዊ)",
  "settings.language.nl": "ዳች",
  "settings.language.fil": "ፊሊፒንኛ",
  "settings.language.fr": "ፈረንሳይኛ",
  "settings.language.ka": "ጆርጅያንኛ",
  "settings.language.de": "ጀርመን",
  "settings.language.el": "ግሪኽኛ",
  "settings.language.gu": "ጉጃራቲ",
  "settings.language.ht": "ክርዮል ሃይትኛ",
  "settings.language.ha": "ሃውሳ",
  "settings.language.hi": "ሂንዲ",
  "settings.language.id": "ኢንዶነዥኛ",
  "settings.language.it": "ጥልያን",
  "settings.language.ja": "ጃፓንኛ",
  "settings.language.kn": "ካንናዳ",
  "settings.language.km": "ክመር",
  "settings.language.ko": "ኮርይኛ",
  "settings.language.ku": "ኩርዲሽ (ኩርማንጂ)",
  "settings.language.ckb": "ኩርዲሽ (ሶራኒ)",
  "settings.language.lo": "ላኦ",
  "settings.language.mg": "ማላጋሲ",
  "settings.language.ms": "ማላይኛ",
  "settings.language.ml": "ማላያላም",
  "settings.language.mr": "ማራቲ",
  "settings.language.ne": "ኔፓሊ",
  "settings.language.or": "ኦድያ",
  "settings.language.om": "ኦሮሞ",
  "settings.language.ps": "ፓሽቶ",
  "settings.language.fa": "ፋርስኛ",
  "settings.language.pl": "ፖሊሽ",
  "settings.language.pt_br": "ፖርቱጊዝኛ (ብራዚል)",
  "settings.language.pt_pt": "ፖርቱጊዝኛ (ፖርቱጋል)",
  "settings.language.pa": "ፑንጃቢ",
  "settings.language.ru": "ሩስኛ",
  "settings.language.si": "ሲንሃላ",
  "settings.language.so": "ሶማሊ",
  "settings.language.es": "ስጳንኛ",
  "settings.language.sw": "ስዋሂሊ",
  "settings.language.sv": "ስዊድንኛ",
  "settings.language.ta": "ታሚል",
  "settings.language.te": "ተሉጉ",
  "settings.language.th": "ታይኛ",
  "settings.language.ti": "ትግርኛ",
  "settings.language.tr": "ቱርክኛ",
  "settings.language.uk": "ዩክረይንኛ",
  "settings.language.ur": "ኡርዱ",
  "settings.language.vi": "ቬትናምኛ",
  "settings.language.pseudo": "ናይ ፈተነ ቋንቋ",
  "settings.language.soon": "ቀልጢፉ ይመጽእ",
  "settings.language.soon_a11y": "{value}፣ ቀልጢፉ ይመጽእ",
  "settings.language.set_a11y": "ቋንቋ ናብ {value} ቀይር",
  "settings.language.pending": "ኣብ ዝቕጽል ምኽፋት",
  "settings.language.pending_a11y": "{value}፣ Airhop ኣብ ዝቕጽል እትኸፍትዎ ይሰርሕ",
  "settings.language.phone": "ቋንቋ ስልኪ",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ሕጂ ዳግም ክፈት",
  "settings.language.rtl_title": "ንምዝዛም Airhop ዳግም ክፈቱ",
  "settings.language.rtl_body":
    "ናብ {value} ምቕያር ኣንፈት ንባብ ይቕይር፣ Airhop ድማ ኣንፈት ክቕይር ዝኽእል ክጅምር ከሎ ጥራይ እዩ። ምቕያር ንምዝዛም ዕጸውዎ ደጊምኩም ድማ ክፈትዎ። ዝጠፍእ የለን፣ ክሳብ እዚ እትገብሩ ድማ መርበብኩም ተራኺቡ ይጸንሕ።",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ኣብ መስመር",
  "settings.status.online_desc": "ዝርከብ፣ ርእሱ የፍልጥን ይድህስስን",
  "settings.status.away": "ኣብ ዕረፍቲ",
  "settings.status.away_desc": "መርበብ ደው ኢሉ፣ ኣይድህስስን ርእሱ ኣየፍልጥን",
  "settings.status.invisible": "ዘይርአ",
  "settings.status.invisible_desc":
    "ብብሉቱዝ ርእሱ ኣየፍልጥን፣ ግን ብብሉቱዝ ወይ Wi-Fi ዝራኸብዎ ስልክታት ሕጂ እውን ይርእዩኹም",
  "settings.status.title": "ኩነታት",
  "settings.status.set_a11y": "ኩነታት ናብ {value} ቀይር",
  "settings.status.edit": "ኩነታት ኣርም",
  "settings.status.desc": "ኣብ መርበብ ክንደይ ከም እትረኣዩ ምረጹ።",
  "settings.transfer.identity": "መንነትን መፍትሕታትን",
  "settings.transfer.identity_desc": "መለለዪ ኣቻኹም፣ ስም ተጠቃሚን ርክባትን",
  "settings.transfer.chats": "ዕላላትን ታሪኽን",
  "settings.transfer.chats_desc": "ዕላላት፣ ጉጅለታትን ዝተጸንበርኩምዎም ቻነላትን",
  "settings.transfer.chats_without": "ክፍልታትኩምን ጉጅለታትኩምን፣ ብዘይ መልእኽትታቶም",
  "settings.transfer.wallet": "ዘሎ ገንዘብ ቦርሳ",
  "settings.transfer.wallet_desc": "ecash ከምኡውን ታሪኽ ክፍሊታት",
  "settings.transfer.title": "ናብ ሓድሽ ስልኪ ምስግጋር",
  "settings.transfer.desc": "መንነትኩም፣ ዕላላትኩምን ቦርሳኹምን ናብ ካልእ መሳርሒ ኣሰጋግሩ",
  "settings.transfer.intro":
    "ኣብቲ ሓድሽ ስልኪ Airhop ከፊትኩም «ካብ ካልእ ስልኪ ኣሰጋግር» ምረጹ። ክልቲኦም ስልክታት ሓደ Wi-Fi ወይ ሆትስፖት የድልዮም፣ ኢንተርነት ኣይኮነን።",
  "settings.transfer.erase_note":
    "ሓድሽ ስልኪ ኩሉ ምስ በጽሖ፣ እዚ ስልኪ ይጽረግ። ስእልታትን ፋይላትን ኣይሰጋገሩን።",
  "settings.transfer.auth_prompt": "መንነትኩም ንምስግጋር ንስኹም ምዃንኩም ኣርእዩ",
  "settings.transfer.scan_title": "ኣብ ሓድሽ ስልክኹም ዘሎ ኮድ ኣንብቡ",
  "settings.transfer.aim": "ካሜራ ናብቲ ኣብ ሓድሽ ስልክኹም ዘሎ ኮድ ኣቕንዑ",
  "settings.transfer.wrong_code": "እዚ ኮድ ርክብ እዩ። ኣብ ሓድሽ ስልክኹም ዘሎ ኮድ ኣንብቡ።",
  "settings.transfer.camera_off_body":
    "ኣብ ሓድሽ ስልክኹም ዘሎ ኮድ ንምንባብ፣ ኣብ ቅጥዕታት ፍቓድ ካሜራ ሃቡ።",
  "settings.transfer.confirm_title": "ናብዚ ስልኪ ይሰጋገር?",
  "settings.transfer.verify_body":
    "ሓድሽ ስልክኹም እዞም ሓደ ዓይነት ቃላት ከርኢ ኣለዎ። ኣብዚ ዘሎ ኩሉ ናብኡ ይሰጋገር፣ ድሕሪኡ እዚ ስልኪ ይጽረግ።",
  "settings.transfer.confirm_cta": "ኣሰጋግር",
  "settings.transfer.waiting_confirm": "ኣብ ሓድሽ ስልክኹም ኣጽድቑ",
  "settings.transfer.connecting": "ምስ ሓድሽ ስልክኹም ይራኸብ ኣሎ",
  "settings.transfer.connecting_hint":
    "እዚ ስልኪ ኣብ ከባብያዊ ኔትዎርክኩም መሳርሒታት ክረክብ እንተ ሓተተ፣ ፍቐድሉ።",
  "settings.transfer.sending": "{percent}% ይሰጋገር ኣሎ",
  "settings.transfer.keep_open": "እዚ ክሳብ ዝዛዘም ክልቲኦም ስልክታት ክፉታት ግደፍዎም።",
  "settings.transfer.finishing": "ኣብ ሓድሽ ስልክኹም ይዛዘም ኣሎ",
  "settings.transfer.erasing": "እዚ ስልኪ ይጽረግ ኣሎ",
  "settings.transfer.done_title": "ተሰጋጊሩ",
  "settings.transfer.done_body": "መንነትኩም ሕጂ ኣብ ሓድሽ ስልክኹም ኣሎ፣ እዚ ስልኪ ድማ ተጸሪጉ።",
  "settings.transfer.failed_title": "ምስግጋር ኣይተዛዘመን",
  "settings.transfer.failed_unreachable":
    "ምስ ሓድሽ ስልክኹም ክራኸብ ኣይከኣለን። ክልቲኦም ስልክታት ኣብ ሓደ Wi-Fi ኣእትውዎም፣ ወይ ኣብ ሓደ ስልኪ ሆትስፖት ኣብሪሕኩም ካብቲ ካልእ ተጸንበርዎ።",
  "settings.transfer.failed_permission":
    "Airhop ናብ ሓድሽ ስልክኹም ንምብጻሕ ፍቓድ ከባብያዊ ኔትዎርክ የድልዮ። ኣብ ቅጥዕታት ፍቐድዎ፣ ድሕሪኡ ዳግማይ ፈትኑ።",
  "settings.transfer.failed_wrong_phone":
    "እቲ ዝመለሰ ስልኪ፣ እቲ ኮዱ ዘንበብኩምዎ ስልኪ ኣይኮነን።",
  "settings.transfer.failed_incompatible":
    "ሓድሽ ስልክኹም ዝኣረገ ሕታም Airhop የስርሕ ኣሎ። ኣሐድስዎ፣ ድሕሪኡ ዳግማይ ፈትኑ።",
  "settings.transfer.failed_canceled": "ምስግጋር ኣብ ሓድሽ ስልክኹም ተሰሪዙ።",
  "settings.transfer.failed_storage": "ሓድሽ ስልክኹም ኩሉ ክዕቅብ ኣይከኣለን።",
  "settings.transfer.failed_interrupted": "ኩሉ ቅድሚ ምስዳዱ ምትእስሳር ተቋሪጹ።",
  "settings.transfer.unchanged": "ዝተሰጋገረ የለን፣ እዚ ስልኪ ድማ ከም ቀደሙ ይሰርሕ።",
  "settings.transfer.unconfirmed_title": "ምስግጋር ተዛዚሙ ድዩ?",
  "settings.transfer.unconfirmed_body":
    "ሓድሽ ስልክኹም ቅድሚ ምጽዳቑ፣ እዚ ስልኪ ምስኡ ዘለዎ ምትእስሳር ተቋሪጹ። ሓድሽ ስልክኹም ስምኩም እንተ ኣርእዩ፣ ነዚ ስልኪ ጽረግዎ። እንተ ዘየርኣየ፣ ነዚ ስልኪ ምጥቃም ቀጽሉ ዳግማይ ድማ ፈትኑ።",
  "settings.transfer.erase_cta": "እዚ ስልኪ ጽረግ",
  "settings.transfer.keep_cta": "እዚ ስልኪ ምጥቃም ቀጽል",
  "settings.qr.permission_label": "ፍቓድ ስእልታት",
  "settings.qr.permission_purpose": "QR ኮድኩም ምዕቃብ",
  "settings.qr.saved": "ተዓቂቡ",
  "settings.qr.saved_body": "QR ኮድ ኣብ መኽዘን ስእልታትኩም ተዓቂቡ።",
  "settings.qr.save_failed": "ክዕቀብ ኣይከኣለን",
  "settings.qr.save_failed_body": "QR ኮድ ክዕቀብ ኣይከኣለን። ዳግማይ ፈትኑ።",
  "settings.qr.share_message": "ኣብ Airhop ወስኹኒ",
  "settings.qr.share_body":
    "ኣብ Airhop ወስኹኒ — ብዘይ ኢንተርነት ዝሰርሕ፣ ብሕታዊ መልእኽቲ ብመርበብ።",
  "settings.qr.show_short": "QR ኣርኢ",
  "settings.qr.title": "QR ኮድኩም",
  "settings.qr.note":
    "እዚ ህዝባዊ መፍትሕታትኩም ዝሓዘ እዩ፣ እዚኦም ድማ ካልኦት ካብ ዝኾነ ቦታ መልእኽቲ ክሰዱልኩም የኽእልዎም። ንእትኣምንዎም ሰባት ጥራይ ኣካፍልዎ። መንነትኩም እንተ ዘይጸረግኩም ኣይቕየርን።",
  "settings.qr.code_label": "ኮድ ርክብ",
  "settings.qr.copy_code": "ኮድ ርክብ ቅዳሕ",
  "settings.qr.share": "QR ኮድ ኣካፍል",
  "settings.qr.share_short": "QR ኣካፍል",
  "settings.qr.download": "QR ኮድ ኣውርድ",
  "settings.qr.download_short": "QR ኣውርድ",
  "settings.qr.show": "QR ኮድ ኣርኢ",
  "settings.wipe.trigger": "ህጹጽ ምጽራግ ጀምር",
  "settings.wipe.trigger_desc": "ከየጽደቕኩም ብቕጽበት ንምጽራግ ሰለስተ ግዜ ጠውቑ",
  "settings.wipe.title": "ህጹጽ ምጽራግ",
  "settings.wipe.now": "ሕጂ ጽረግ",
  "settings.wipe.desc": "ኩሉ መፍትሕታት፣ መልእኽትታት ከምኡውን ecash ብቕጽበት ኣዕኑ",
  "settings.wipe.body":
    "እዚ ኩሉ መፍትሕታትኩም፣ መልእኽትታትኩም ከምኡውን ecash ናትኩም ብቕጽበት ከዕኑ እዩ። እዚ ክምለስ ኣይክእልን እዩ። ኣብ መኽዘን ስእልታትኩም ዝዓቀብኩምዎም ስእልታት ኣብኡ ይጸንሑ።",
  "settings.wipe.in_progress": "ይጽረግ ኣሎ",
  "settings.wipe.in_progress_body":
    "መፍትሕታትኩም፣ መልእኽትታትኩምን ፋይላትኩምን ይዓንዉ ኣለዉ። እዚ ቁሩብ ካልኢታት ይወስድ፣ ኣፕ እንተ ተዓጽወ እውን ባዕሉ ይዛዘም።",
  "settings.wipe.keys_failed": "መፍትሕታት ክዓንዉ ኣይከኣሉን",
  "settings.wipe.keys_failed_body":
    "መልእኽትታትኩም፣ ርክባትኩምን ቦርሳኹምን ተደምሲሶም፣ ግን እቲ መሳርሒ መፍትሕታትኩም ክለቅቕ ኣይፈቐደን። ምጽራግ ንምዝዛም ቁልፊ መሳርሒ ክፈቱ፣ ድሕሪኡ Airhop ደጊምኩም ክፈቱ።",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "ተራኸቡና",
  "settings.help.contact_a11y": "ናብ {address} ኢመይል ስደድ",
  "settings.help.bug": "ጌጋ ሓብር",
  "settings.help.bug_desc": "ኣብ GitHub ጸገም ኣመልክቱ",
  "settings.help.bug_a11y": "ኣብ GitHub ጌጋ ሓብር",
  "settings.help.faq": "ብተደጋጋሚ ዝሕተቱ ሕቶታት",
  "settings.help.faq_desc": "ንልሙዳት ሕቶታት መልሲ",
  "settings.help.faq_a11y": "ተደጋገምቲ ሕቶታት ክፈት",
  "settings.help.terms_desc": "Airhop ብኸመይ ክጥቀሙሉ ከም ዝከኣል",
  "settings.help.terms_a11y": "ውዕል ኣጠቓቕማ ክፈት",
  "settings.help.privacy_desc": "ዘይንእክቦ ሓበሬታ",
  "settings.help.privacy_a11y": "ፖሊሲ ብሕትውና ክፈት",

  // ---- Settings: support ----
  "settings.support.card": "ካርድ ወይ UPI",
  "settings.support.card_desc": "ናይ ኢንተርነት ባንኪን ቦርሳታትን፣ ኣብ መላእ ዓለም",
  "settings.support.card_a11y": "ብካርድ፣ UPI፣ ናይ ኢንተርነት ባንኪ ወይ ቦርሳ ደግፍ",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ወርሓዊ ወይ ሓንሳእ፣ ክፍሊት መድረኽ የለን",
  "settings.support.sponsors_a11y": "ብመገዲ GitHub Sponsors ደግፍ",
  "settings.support.note":
    "Airhop ብናጻ ግዜይ እየ ዝሰርሖ። ኢንቨስተራት የለዉን፣ ረኽላም ድማ የለን። ጠቓሚ እንተኾይኑልኩም፣ ዝኾነ ወፈያ ምምዕባል ንክቕጽል ብዙሕ ይሕግዝ። ብዝኾነ፣ ኩሉ ተግባራት ብናጻ ይጸንሑ።",

  // ---- Settings: about and version ----
  "settings.about.version": "ሕታም",
  "settings.about.version_desc": "ናይ ሕጂ ሕታም",
  "settings.about.version_a11y": "ሕታም ርአ፣ ምሕዳሳት ድለ",
  "settings.about.release_notes": "መግለጺ ሕታም",
  "settings.about.release_notes_desc": "ኣብ ናይ መወዳእታ ሕታም ሓድሽ ዘሎ",
  "settings.about.release_notes_a11y": "ኣብ GitHub ናይ መወዳእታ መግለጺ ሕታም ክፈት",
  "settings.about.source": "ምንጪ ኮድ",
  "settings.about.source_a11y": "ኣብ GitHub ምንጪ ኮድ ክፈት",
  "settings.about.licenses": "ፍቓዳት ክፉት ምንጪ",
  "settings.about.open_repo": "ናይ {name} መኽዘን ኮድ ክፈት",
  "settings.about.licenses_desc": "ናይ ሳልሳይ ወገን ክፉት ምንጪ ፓኬጃት",
  "settings.about.licenses_a11y": "ፍቓዳት ሳልሳይ ወገን ርአ",
  "settings.version.codename": "ስም ሕታም",
  "settings.version.check": "ምሕዳሳት ድለ",
  "settings.version.credit": "{author} ምስ {heart} ዝሰርሕዎ",
  "settings.version.heart_a11y": "ፍቕሪ",
  "settings.version.number": "ሕታም {version}",
  "settings.version.released_under": "ብመሰረት {license} ዝተዘርግሐ",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} እዩ፣ ካብ ደረት {cap} ንላዕሊ።",
  "transfer.failed.malformed":
    "ሓደ ተተሓሓዚ ተበላሺዩ ስለ ዝበጽሐ ክኽፈት ኣይከኣለን። ደጊሞም ክሰዱልኩም ሕተትዎም።",
  "transfer.failed.unsupported_type": "ሓደ ተተሓሓዚ እዚ ኣፕ ክኸፍቶ ብዘይክእል ቅርጺ በጺሑ።",
  "transfer.failed.type_mismatch":
    "ሓደ ተተሓሓዚ ተነጺጉ: ትሕዝቶኡ ምስቲ ዝገለጾ ዓይነት ፋይል ኣይሰማማዕን።",
  "transfer.failed.storage": "ሓደ ተተሓሓዚ በጺሑ ግን ክዕቀብ ኣይከኣለን። ዘሎ ነጻ ቦታ ፈትሹ።",
  "transfer.badge.waiting": "ኣብ ምጽባይ · {name}",
  "transfer.badge.sending": "{name} ይስደድ ኣሎ",
  "transfer.badge.receiving": "{name} ይኣቱ ኣሎ",
  "transfer.kind.photo": "ስእሊ",
  "transfer.kind.video": "ቪድዮ",
  "transfer.kind.voice": "መልእኽቲ ድምጺ",
  "transfer.this.photo": "እዚ ስእሊ",
  "transfer.this.video": "እዚ ቪድዮ",
  "transfer.this.voice": "እዚ መልእኽቲ ድምጺ",
  "transfer.this.file": "እዚ ፋይል",
  "transfer.kind.document": "ሰነድ",
  "transfer.kind.voice_preview": "መልእኽቲ ድምጺ",
  "transfer.kind.photo_preview": "ስእሊ",
  "transfer.kind.video_preview": "ቪድዮ",
  "transfer.kind.document_preview": "ሰነድ",

  // ---- System notifications ----
  "notif.channel.messages": "መልእኽትታት",
  "notif.channel.nearby": "ኣብ ቀረባ ዘለዉ ሰባት",
  "notif.channel.nearby_desc": "መርበብ ኣብ ርሕቀት ብሉቱዝ ሰባት ምስ ረኸበ፣ ሓሓሊፉ ዝመጽእ መፍለጢ።",
  "notif.channel.ring": "ቃጭል",
  "notif.channel.ring_desc": "ቃጭል ክሰዱልኩም ካብ ዝፈቐድኩምሎም ርክባት ዝመጹ መፍለጢታት።",
  "notif.nearby.body": "ሕጂ ኣብ ርሕቀት ብሉቱዝ ኣለዉ። መርበብ ንምኽፋት ጠውቑ።",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ሓደ ሰብ",
  "notif.notice_urgent": "ህጹጽ ምልክታ · {content}",
  "notif.notice": "ምልክታ · {content}",
  "notif.incoming_file": "ዝኣቱ ዘሎ ፋይል",
  "notif.preview.photo": "📷 ስእሊ",
  "notif.preview.voice": "🎤 መልእኽቲ ድምጺ",
  "notif.preview.video": "🎥 ቪድዮ",
  "notif.preview.document": "📄 ሰነድ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "ሓድሽ መልእኽቲ",
  "notif.hidden.channel": "ሓድሽ ንጥፈት",
  "notif.hidden.mention": "ተጠቒስኩም",
  "notif.mention.title": "{sender} ጠቒሶምኹም",
  "notif.ring.hidden": "ቃጭል",
  "notif.ring.title": "{sender} ቃጭል ይሰዱልኩም ኣለዉ",
  "notif.ring.body": "መልእኽትታትኩም ርኣዩ",
  "notif.action.reply": "መልስ",
  "notif.action.send": "ስደድ",
  "notif.action.mark_read": "ከም ዝተነበ ምልክት ግበር",
  "notif.reply.failed_title": "ኣይተሰደደን",
  "notif.reply.failed_body":
    "ናብ {chat} ዝሃብኩምዎ መልሲ ኣይተሰደደን። ዳግማይ ንምፍታን ዕላል ክፈቱ።",
  "notif.reply.held_title": "ንምስዳድ ይጽበ ኣሎ",
  "notif.reply.held_body": "ናብ {chat} ዝሃብኩምዎ መልሲ፣ Airhop ምስ ሰርሐ ክስደድ እዩ።",
  "notif.reply.cut_title": "ብኸፊል ተሰዲዱ",
  "notif.reply.cut_body":
    "ናብ {chat} ዝሃብኩምዎ መልሲ ኣዝዩ ነዊሕ ስለ ዝነበረ፣ መወዳእትኡ ኣይተሰደደን።",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "ቅድሚ {count} ደቒቕ",
    other: "ቅድሚ {count} ደቓይቕ",
  },
  "format.hours_ago": {
    one: "ቅድሚ {count} ሰዓት",
    other: "ቅድሚ {count} ሰዓታት",
  },
  "format.days_ago": {
    one: "ቅድሚ {count} መዓልቲ",
    other: "ቅድሚ {count} መዓልታት",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}፣ {count} ዘይተነበ",
    other: "{label}፣ {count} ዘይተነበቡ",
  },
  "a11y.new_count": {
    one: "{label}፣ {count} ሓድሽ",
    other: "{label}፣ {count} ሓደሽቲ",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "ተወሳኺ {count} ኣርኢ",
    other: "ተወሳኺ {count} ኣርኢ",
  },
  "chat.channels.show_more_a11y": {
    one: "ተወሳኺ {count} መበገሲ ቻነል ኣርኢ",
    other: "ተወሳኺ {count} መበገሲ ቻነላት ኣርኢ",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} ዘይተነበ",
    other: "{count} ዘይተነበቡ",
  },
  "chat.presence.active": {
    one: "{count} ንጡፍ",
    other: "{count} ንጡፋት",
  },
  "chat.presence.nearby": {
    one: "{count} ኣብ ቀረባ",
    other: "{count} ኣብ ቀረባ",
  },
  "chat.presence.members": {
    one: "{count} ኣባል",
    other: "{count} ኣባላት",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "ብሕታዊ ጉጅለ  ·  {count} ኣባል",
    other: "ብሕታዊ ጉጅለ  ·  {count} ኣባላት",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ተሪፉ",
    other: "{count} ተሪፉ",
  },
  "chat.thread.queued_more": {
    one: "ተወሳኺ {count} ንምስዳድ ይጽበ ኣሎ",
    other: "ተወሳኺ {count} ንምስዳድ ይጽበዩ ኣለዉ",
  },
  "chat.thread.across_bridge": {
    one: "ኣብ ስግር ድልድል {count} ሰብ",
    other: "ኣብ ስግር ድልድል {count} ሰባት",
  },
  "chat.thread.go_back_unread": {
    one: "ንድሕሪት ተመለስ፣ {count} ዘይተነበ",
    other: "ንድሕሪት ተመለስ፣ {count} ዘይተነበቡ",
  },
  "chat.thread.notices_new": {
    one: "ምልክታታት ናይዚ ቻነል፣ {count} ሓድሽ",
    other: "ምልክታታት ናይዚ ቻነል፣ {count} ሓደሽቲ",
  },
  "chat.thread.jump_latest_new": {
    one: "ናብ ናይ መወዳእታ መልእኽቲ ኪድ፣ {count} ሓድሽ",
    other: "ናብ ናይ መወዳእታ መልእኽቲ ኪድ፣ {count} ሓደሽቲ",
  },
  "chat.board.urgent_many": {
    one: "{count} ሓድሽ ህጹጽ ምልክታ · ምልክታታት ክፈት",
    other: "{count} ሓደሽቲ ህጹጻት ምልክታታት · ምልክታታት ክፈት",
  },
  "chat.select.count": {
    one: "{count} ተመሪጹ",
    other: "{count} ተመሪጾም",
  },
  "chat.select.forward": {
    one: "{count} መልእኽቲ ኣሕልፍ",
    other: "{count} መልእኽትታት ኣሕልፍ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "ካብ {count} ኣባል {reachable} ይርከቡ",
    other: "ካብ {count} ኣባላት {reachable} ይርከቡ",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} ይዛረብ ኣሎ",
    other: "{count} ይዛረቡ ኣለዉ",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ወስኽ",
    other: "{count} ወስኽ",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "ድሕሪ {count} ሰዓት ይበንን",
    other: "ድሕሪ {count} ሰዓታት ይበንን",
  },
  "chat.notices.fades_in_days": {
    one: "ድሕሪ {count} መዓልቲ ይበንን",
    other: "ድሕሪ {count} መዓልታት ይበንን",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "ኣብዚ ዝርዝር {count} መፍለጢ ኣሎ። ምጽራይ ካብዚ ጥራይ የልግሶ፣ እቲ መልእኽቲ ድማ ኣብ ዕላሉ ዘይተነበ ኮይኑ ይጸንሕ። ኩሉ ከም ዝተነበ ምምልካት ንኽልቲኡ የጽሪ።",
    other:
      "ኣብዚ ዝርዝር {count} መፍለጢታት ኣለዉ። ምጽራይ ካብዚ ጥራይ የልግሶም፣ እቶም መልእኽትታት ድማ ኣብ ዕላላቶም ዘይተነበቡ ኮይኖም ይጸንሑ። ኩሉ ከም ዝተነበ ምምልካት ንኽልቲኡ የጽሪ።",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} መፍለጢ ኣጽሪ",
    other: "ኩሉ {count} መፍለጢታት ኣጽሪ",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "ህዝባዊ ክፍሊ ካብ ሓደ ሰብ ብተኸታታሊ {count} መልእኽቲ ጥራይ የርኢ፣ ስለዚ እቲ ዝተረፈ ክጠፍእ እዩ። ብሓንሳብ ዝወሓደ ኣሕልፉ።",
    other:
      "ህዝባዊ ክፍሊ ካብ ሓደ ሰብ ብተኸታታሊ {count} መልእኽትታት ጥራይ የርኢ፣ ስለዚ እቲ ዝተረፈ ክጠፍእ እዩ። ብሓንሳብ ዝወሓደ ኣሕልፉ።",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "ድልድል መርበብ በሪሁ ኣሎ · ኣብ ስግር ድልድል {count} ሰብ",
    other: "ድልድል መርበብ በሪሁ ኣሎ · ኣብ ስግር ድልድል {count} ሰባት",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "ኣብ ውሽጢ ርሕቀት {count} ሰብ",
    other: "ኣብ ውሽጢ ርሕቀት {count} ሰባት",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} ስጉምቲ ርሒቑ",
    other: "{count} ስጉምትታት ርሒቑ",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "ክፍሊታት ናይ መወዳእታ ዝተፈተሹ ቅድሚ {count} መዓልቲ እዩ። እዚ ሓታሚ ገንዘብ ካብ ሽዑ ክፍሊቱ እንተ ወሰኸ፣ እቲ ምስዳድ ቁሩብ ዝያዳ ክኽፍል ይኽእል።",
    other:
      "ክፍሊታት ናይ መወዳእታ ዝተፈተሹ ቅድሚ {count} መዓልታት እዩ። እዚ ሓታሚ ገንዘብ ካብ ሽዑ ክፍሊቱ እንተ ወሰኸ፣ እቲ ምስዳድ ቁሩብ ዝያዳ ክኽፍል ይኽእል።",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ዘሎ ገንዘብ ኣብ {count} ሓታሚ ገንዘብ ተማቒሉ ኣሎ። ናብ ሓደ ኣሰጋግርዎ።",
    other: "ዘሎ ገንዘብ ኣብ {count} ሓተምቲ ገንዘብ ተማቒሉ ኣሎ። ናብ ሓደ ኣሰጋግርዎ።",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} ዘይጸደቐ",
    other: "{count} ዘይጸደቑ",
  },
  "wallet.mint.remove_pending": {
    one: "ኣብ {mint} {count} ክፍሊት ገና ኣይተዛዘመን። ነቲ ሓታሚ ገንዘብ ምእላይ ነዚ ክፍሊት ይሓድጎ፣ ምስቲ ገና ዘምጽኦ ዝነበረ ዘበለ።",
    other:
      "ኣብ {mint} {count} ክፍሊታት ገና ኣይተዛዘሙን። ነቲ ሓታሚ ገንዘብ ምእላይ ነዞም ክፍሊታት ይሓድጎም፣ ምስቲ ገና ዘምጽእዎ ዝነበሩ ዘበለ።",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} ምምላእ ክፍሊት ይጽበ ኣሎ። ኣፕ ኣብ ዝኽፈተሉ ግዜ ኩሉ ደጊሙ ይፍተሽ።",
    other: "{count} ምምላኣት ክፍሊት ይጽበዩ ኣለዉ። ኣፕ ኣብ ዝኽፈተሉ ግዜ ኩሉ ደጊሞም ይፍተሹ።",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "ካብ {mints} {count} ዘይወጸ ሳንቲም ተመሊሱ።",
    other: "ካብ {mints} {count} ዘይወጹ ሳናቲም ተመሊሶም።",
  },
  "wallet.backup.already_held": {
    one: "ዝተረኽበ {count} ሳንቲም ድሮ ኣብዚ ቦርሳ ስለ ዘሎ፣ ደጊሙ ኣይተቖጽረን።",
    other: "ዝተረኽቡ {count} ሳናቲም ድሮ ኣብዚ ቦርሳ ስለ ዘለዉ፣ ደጊሞም ኣይተቖጽሩን።",
  },
  "wallet.backup.already_spent": {
    one: "{count} ሳንቲም ተረኺቡ ግን ድሮ ወጺኡ ስለ ዝነበረ፣ ዝተወሰኸ የለን። እዚ ንቡር እዩ: ዝኾነ ዘውጻእኩምዎ ሳንቲም ኣብቲ ሓታሚ ገንዘብ ዝሕዞ መዝገብ ሕጂ እውን ይርከብ።",
    other:
      "{count} ሳናቲም ተረኺቦም ግን ድሮ ወጺኦም ስለ ዝነበሩ፣ ዝተወሰኸ የለን። እዚ ንቡር እዩ: ዝኾነ ዘውጻእኩምዎ ሳንቲም ኣብቲ ሓታሚ ገንዘብ ዝሕዞ መዝገብ ሕጂ እውን ይርከብ።",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} ሳንቲም ድሮ ወጺኡ ስለ ዝነበረ ተኣልዩ።",
    other: "{count} ሳናቲም ድሮ ወጺኦም ስለ ዝነበሩ ተኣልዮም።",
  },
  "wallet.activity.show_more": {
    one: "ተወሳኺ {count} ኣርኢ",
    other: "ተወሳኺ {count} ኣርኢ",
  },
  "wallet.activity.show_more_a11y": {
    one: "ተወሳኺ {count} ክፍሊት ኣርኢ",
    other: "ተወሳኺ {count} ክፍሊታት ኣርኢ",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ካልኢት",
    other: "{count} ካልኢታት",
  },
  "settings.general.retention_days": {
    one: "{count} መዓልቲ",
    other: "{count} መዓልታት",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "ካብ {max} {count} ተወሲኹ",
    other: "ካብ {max} {count} ተወሲኾም",
  },
  "settings.network.relay_limit": {
    one: "{count} ሪለይ ክትውስኹ ትኽእሉ። ካልእ ንምውሳኽ ነቲ ሪለይ ኣልግስዎ።",
    other: "{count} ሪለያት ክትውስኹ ትኽእሉ። ካልእ ንምውሳኽ ሓደ ኣልግሱ።",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} ምትእስሳር ራድዮ ክፉት",
    other: "{count} ምትእስሳራት ራድዮ ክፉታት",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} ምስግጋር",
    other: "{count} ምስግጋራት",
  },
  "transfer.badge.a11y": {
    one: "{label}፣ {count} ሚእታዊት። ዕላል ክፈት።",
    other: "{label}፣ {count} ሚእታዊት። ዕላል ክፈት።",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "ሓደ ሰብ ኣብ ቀረባ ኣሎ",
    one: "{count} ሰብ ኣብ ቀረባ ኣሎ",
    other: "{count} ሰባት ኣብ ቀረባ ኣለዉ",
  },
};

export const ti = { strings, plurals };

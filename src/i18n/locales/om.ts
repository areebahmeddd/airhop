// om: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Duubatti",
  "common.close": "Cufi",
  "common.cancel": "Dhiisi",
  "common.ok": "Tole",
  "common.done": "Xumuri",
  "common.continue": "Itti fufi",
  "common.try_again": "Irra deebi'ii yaali",
  "common.camera_failed": "Kaameraa banuu hin dandeenye",
  "common.add": "Dabali",
  "common.remove": "Baasi",
  "common.delete": "Haqi",
  "common.copy": "Garagalchi",
  "common.copied": "Garagalchame",
  "common.share": "Qoodi",
  "common.settings": "Qindaa'ina",
  "common.on": "Banaa",
  "common.off": "Cufaa",

  // ---- Dates ----
  "format.today": "Har'a",
  "format.yesterday": "Kaleessa",
  "format.just_now": "ammuma",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Haasawwan",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Boorsaa",
  "nav.tab.profile": "Ati",
  "a11y.tab.new_peers": "{label}, nama haaraa dhiyoo jira",
  "nav.notifications": "Beeksisoota",
  "chat.subtab.channels": "Chaanaaliiwwan",
  "chat.subtab.direct": "Kallattii",
  "chat.subtab.dms": "Ergaawwan kallattii",
  "chat.search.placeholder": "Haasawwan barbaadi…",
  "chat.search.a11y": "Haasawwanii fi ergaawwan barbaadi",
  "chat.search.close": "Barbaacha cufi",
  "chat.search.clear": "Barbaacha qulqulleessi",
  "chat.filter.a11y": "Haasawwan calali",
  "chat.filter.all": "Hunda",
  "chat.filter.unread": "Hin dubbifamne",
  "chat.filter.groups": "Gareewwan",
  "chat.filter.verified": "Mirkanaa'e",
  "chat.filter.nearby": "Dhiyoo",
  "chat.filter.private": "Dhuunfaa",
  "chat.filter.none": "Haasawni calaltuu kana wajjin walsimu hin jiru",
  "mesh.view.radar": "Mul'ata raadaarii",
  "mesh.view.list": "Mul'ata tarree",
  "mesh.view.radar_short": "Raadaarii",
  "mesh.view.list_short": "Tarree",

  // ---- Legal document names ----
  "legal.last_updated": "Yeroo dhumaaf haaromfame: {date}",
  "legal.terms": "Haalota tajaajilaa",
  "legal.privacy": "Imaammata iccitii",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Walqunnamtii mesh dhuunfaa",
  "onboarding.welcome.cta": "Jalqabi",
  "onboarding.welcome.cta_hint": "Itti fufuuf haalota armaan gadii fudhadhu",
  "onboarding.welcome.consent_a11y":
    "Haalota tajaajilaa fi Imaammata iccitii fudhadhu",
  "onboarding.welcome.open_terms": "Haalota tajaajilaa bani",
  "onboarding.welcome.open_privacy": "Imaammata iccitii bani",
  "onboarding.welcome.consent":
    "{cta} tuquudhaan, {terms} fi {privacy} keenya ni fudhatta.",
  "onboarding.welcome.transfer": "Bilbila biraa irraa ce'i",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Eenyummaan kee uumamaa jira",
  "onboarding.identity.body":
    "Furtuuwwan kriptoograafii kee meeshaa kana irratti uumamaa jiru.\nWanti tokkollee bakka kamittuu hin ergamu.",
  "onboarding.identity.failed_heading": "Furtuuwwan kee uumuu hin dandeenye",
  "onboarding.identity.failed_body":
    "Meeshaan kun akka Airhop isaan nageenyaan kuusu hin eeyyamne. Irra deebi'ii yaali, ykn bilbila kee irra deebi'ii kaasiitii Airhop irra deebi'ii bani.",
  "onboarding.identity.steps_list_a11y":
    "Adeemsa: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Cimdii furtuu dhaabbataa X25519 uumaa jira",
  "onboarding.identity.step.ed25519":
    "Cimdii furtuu mallattoo Ed25519 uumaa jira",
  "onboarding.identity.step.keychain":
    "Furtuuwwan Keychain OS keessa kaa'aa jira",
  "onboarding.identity.step.peer_id": "ID mesh baasaa jira",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Maqaa kee mesh irratti",
  "onboarding.username.peer_id": "ID mesh",
  "onboarding.username.card_full_a11y":
    "Maqaan kee mesh irratti {username} dha. ID mesh {peerID}. Algoorizimii: {algorithm}. Kuusaa: {storage}. Akkaawuntii barbaachisaa: {account}.",
  "onboarding.username.explanation":
    "Maqaan fayyadamaa kun furtuu uummataa kee irraa haala murtaa'aa ta'een argama. Meeshaa ID mesh kee argu hunda irratti tokkuma.",
  "onboarding.username.cta": "Airhop seeni",
  "onboarding.username.prop.algorithm": "Algoorizimii",
  "onboarding.username.prop.storage": "Kuusaa",
  "onboarding.username.prop.storage_value": "Keychain OS qofa",
  "onboarding.username.prop.account": "Akkaawuntii barbaachisaa",
  "onboarding.username.prop.account_value": "Hin jiru",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Bilbila biraa irraa ce'i",
  "onboarding.transfer.preparing": "Qophaa'aa jira",
  "onboarding.transfer.scan_heading":
    "Koodii kana bilbila kee moofaatiin sakatta'i",
  "onboarding.transfer.step_open": "Bilbila kee moofaa irratti Airhop bani",
  "onboarding.transfer.step_go": "Gara “{tab}” deemi, achiis “{row}” tuqi",
  "onboarding.transfer.step_scan": "Koodii kana irratti qajeelchi",
  "onboarding.transfer.network_note":
    "Bilbilli lamaanuu Wi-Fi tokko ykn hotspot tokko irra jiraachuu qabu. Wanti tokkollee karaa interneetii hin darbu.",
  "onboarding.transfer.qr_a11y":
    "Koodii ce'iinsaa. Bilbila kee moofaa irratti Airhop fayyadamuun sakatta'i.",
  "onboarding.transfer.offline_title": "Wi-Fi waliin walqabsiisi",
  "onboarding.transfer.offline_body":
    "Bilbiloota lamaanuu Wi-Fi tokko irra kaa'i, ykn bilbila tokko irratti hotspot banii isa kaan irraa itti makami. Interneetiin hin barbaachisu.",
  "onboarding.transfer.incoming": "{name} ce'aa jira",
  "onboarding.transfer.confirm_title": "Bilbila kee moofaa ilaali",
  "onboarding.transfer.confirm_body":
    "Bilbilli kee moofaan jechoota kanneenuma agarsiisuu qaba. Jechoota adda ta'an yoo agarsiise, ykn homaa yoo hin agarsiisin, dhiisi.",
  "onboarding.transfer.confirm_cta": "Wal simu",
  "onboarding.transfer.waiting_old": "Bilbila kee moofaa irratti {action} tuqi",
  "onboarding.transfer.receiving": "Fudhachaa jira {percent}%",
  "onboarding.transfer.saving": "Bilbila kana irratti olkaa'aa jira",
  "onboarding.transfer.releasing": "Bilbila kee moofaa irratti xumuraa jira",
  "onboarding.transfer.keep_open":
    "Hanga kun xumuramutti bilbiloota lamaanuu banaa godhi.",
  "onboarding.transfer.check_title": "Bilbila kee moofaa ilaali",
  "onboarding.transfer.check_body":
    "Wanti hundi bilbila kana irra jira. Osoo itti hin fufin, bilbilli kee moofaan akka balleeffame agarsiisuu isaa ilaali, ykn achi irratti “Bilbila kana balleessi” filadhu.",
  "onboarding.transfer.failed_title": "Ce'iinsi hin xumuramne",
  "onboarding.transfer.failed_canceled":
    "Ce'iinsi bilbila kee moofaa irratti dhiifame. Wanti tokkollee asitti hin olkaa'amne.",
  "onboarding.transfer.failed_interrupted":
    "Hidhanni cite. Wanti tokkollee asitti hin olkaa'amne.",
  "onboarding.transfer.failed_storage":
    "Bilbilli kun waan dhufe olkaa'uu hin dandeenye, kanaaf homtuu hin hafne.",
  "onboarding.transfer.failed_incompatible":
    "Bilbilli kee moofaan vershinii Airhop haaraa fayyadama. Bilbila kana haaromsiitii irra deebi'ii yaali.",
  "onboarding.transfer.failed_unavailable":
    "Bilbilli kun hidhata neetworkii naannoo banuu hin danda'u.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Baga gara Airhop dhufte!",
  "onboarding.hello.p1":
    "Airhop pirojektii cinaa walabaa fi madda banaa ta'ee bitchat irratti ijaarame. Pirojektii bitchat waliin hidhata hin qabu, isaan irraas deeggarsa hin arganne, akkasumas appii ykn tajaajila jiru kamiyyuu fakkeessuu miti; waan ani ijaaruu fi hawaasa waliin qooduu jaalladhu qofa.",
  "onboarding.hello.p2":
    "Kun gadhiisa iOS fi Android isa jalqabaati, kanaaf hiriyoota waliin yoon qore illee, dogoggora muraasa ni argatta ta'a. Yoo argatte, ykn yaada amala haaraa yoo qabaatte, sirraa dhagahuu nan jaalladha. {github} irratti issue bani ykn {email} irratti imeelii naaf ergi.",
  "onboarding.hello.p3":
    "Airhop yoo si fayyade, {github} irratti urjii tokko ykn {store} irratti madaallii tokko kennuu yaadi. Kun namoonni baay'een pirojektii kana akka argatan gargaara. Waan yaalteef galatoomi!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Osoo bilbilli kee hin gaafatin",
  "onboarding.primer.lede":
    "Tokkoon tokkoon isaanii maal akka hojjetu, maal akka hin hojjenne kunooti.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Meeshaalee dhiyoo jiran argatee ergaawwan gidduu isaaniitti dabarsa. Kun mesh uuma, hidhata interneetii malees ni hojjeta.",
  "onboarding.primer.location.title": "Iddoo",
  "onboarding.primer.location.body":
    "Chaanaaliiwwan naannoo dhiyoo, daandii tokko irraa hanga biyyaatti, keessa si galcha. Airhop gonkumaa si hin hordofu, iddoon kee inni sirriin meeshaa kee irraa gonkumaa hin ba'u.",
  "onboarding.primer.notifications.title": "Beeksisoota",
  "onboarding.primer.notifications.body":
    "Appiin cufaa ta'ee illee ergaawwan haaraaf beeksisa ni argatta. Beeksisoonni meeshaa kee irratti achumatti uumamu, sarvariin tokkollee itti hin hirmaatu.",
  "onboarding.primer.footnote":
    "Didu ni dandeessa. Ergaawwan ammas karaa interneetii ni deemu, booda immoo Qindaa'ina keessatti yaada kee jijjiiruu dandeessa.",
  "onboarding.primer.cta_a11y": "Gara gaaffii hayyamaatti itti fufi",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Hayyama Bluetooth",
  "permission.bluetooth.purpose": "meeshaalee dhiyoo karaa mesh argachuuf",
  "permission.location.label": "Hayyama iddoo",
  "permission.location.purpose":
    "daangaa Bluetooth ala chaanaalii iddoo bira ga'uuf",
  "permission.open_settings": "Qindaa'ina bani",
  "permission.not_now": "Amma miti",
  "permission.blocked_title": "{label} cufaa dha",
  "permission.blocked_body": "Kana {purpose} Qindaa'ina keessatti bani.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Rakkoon uumame",
  "error.boundary.body":
    "Airhop rakkoo hin eegamne keessa seenee waan agarsiisaa ture dhaabuu qabe.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Furtuuwwan kee banuu hin danda'amu",
  "launch.keys_unreadable_body":
    "Bilbilli kee furtuuwwan Airhop hin banne. Bilbila kee bani, achiis irra deebi'ii yaali.",
  "launch.start_over": "Balleessii haaraatti jalqabi",
  "launch.start_over_confirm_title": "Bilbila kana balleessitaa?",
  "launch.start_over_confirm_body":
    "Eenyummaan, ergaawwan, qunnamtiiwwanii fi boorsaan kee bilbila kana irra jiran ni balleeffamu, ati immoo akka nama haaraatti irra deebitee jalqabda. Kana deebisuun hin danda'amu.",

  // ---- App lock ----
  "lock.title": "Airhop cufaa dha",
  "lock.body": "Cufiinsa iskiriinii bilbila keetiin bani.",
  "lock.unlock": "Bani",
  "lock.auth_prompt": "Airhop banuuf ati ta'uu kee raggaasisi",

  // ---- Chats: channel list ----
  "chat.channels.default": "Chaanaaliiwwan durtii",
  "chat.channels.yours": "Chaanaaliiwwan kee",
  "chat.channels.none": "Ammaaf chaanaaliin hin jiru",
  "chat.channels.none_hint":
    "Tokkotti makamuuf ykn uumuuf {plus} gubbaa jiru tuqi.",
  "chat.channels.none_desc":
    "Ammaaf chaanaaliin hin jiru. Tokkotti makamuuf ykn uumuuf qabduu dabaluu gubbaa irra jiru fayyadami.",
  "chat.channels.show_fewer": "Chaanaaliiwwan durtii muraasa agarsiisi",
  "chat.channels.show_less": "Muraasa agarsiisi",
  "chat.channels.info": "Odeeffannoo chaanaalii",
  "chat.channels.pin": "Chaanaalii qabsiisi",
  "chat.channels.unpin": "Qabsiisa chaanaalii kaasi",
  "chat.channels.mute": "Chaanaalii callisi",
  "chat.channels.unmute": "Sagalee chaanaalii bani",
  "chat.channels.leave": "Chaanaalii keessaa ba'i",
  "chat.channels.leave_confirm": "Ba'i",
  "chat.channels.clear_body":
    "Ergaawwan {name} keessa jiran hunda haqxaa? Kana deebisuun hin danda'amu.",
  "chat.channels.leave_body":
    "{name} keessaa baataa? Ergaawwan isaa fudhachuu ni dhaabda, seenaan isaas meeshaa kana irraa ni haqama.",
  "chat.channels.more_options": "Filannoowwan dabalataa {name}",
  "chat.channels.row_hint": "Filannoowwan dabalataaf al lama tuqii qabadhu",
  "chat.channels.teleported_tag": "{level}  ·  fagootii",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Haasawa qulqulleessi",
  "chat.dm.remove_contact": "Qunnamtii baasi",
  "chat.dm.block": "Nama kana dhorki",
  "chat.dm.block_confirm": "Dhorki",
  "chat.dm.delete": "Haasawa haqi",
  "chat.dm.delete_body":
    "Kun haasawa tarree kee irraa baasee ergaawwan isaa haqa. Qunnamtiin ni hafa, ergaan haaraan isaan irraa dhufu immoo haasawa haaraa jalqaba.",
  "chat.dm.in_range": "daangaa keessa",
  "chat.dm.row_hint": "Filannoowwan dabalataaf al lama tuqii qabadhu",
  "chat.dm.none": "Ergaan kallattii hin jiru",
  "chat.dm.none_desc":
    "Ergaa kallattii iccitiin eegame jalqabuuf gara fuula Mesh deemiitii nama tokko tuqi.",
  "chat.dm.contact_info": "Odeeffannoo qunnamtii",
  "chat.group.info": "Odeeffannoo garee",
  "chat.dm.pin": "Haasawa qabsiisi",
  "chat.dm.unpin": "Qabsiisa haasawaa kaasi",
  "chat.dm.mute": "Haasawa callisi",
  "chat.dm.unmute": "Sagalee haasawaa bani",
  "chat.dm.clear_body":
    "Ergaawwan {name} waliin qabdu hunda haqxaa? Kana deebisuun hin danda'amu.",
  "chat.dm.remove_contact_body":
    "{name} baastaa? Kun haasawa haqee qunnamtii sana irraanfata. Yoo ammas ergaa siif ergan si qunnamuu ni danda'u.",
  "chat.dm.block_body":
    "{name} dhorkitaa? Dhiyoo yoo jiraatan illee, fuula Mesh irratti isaan hin argitu, ergaas isaan irraa hin fudhattu.",
  "chat.dm.more_options": "Filannoowwan dabalataa {name}",
  "chat.dm.remove_contact_short": "Qunnamtii baasi",
  "chat.dm.block_short": "Qunnamtii dhorki",
  "chat.dm.signing_key_refused":
    "Namni tokko furtuu {name} jedhee furtuu biraa dhiyeesse, Airhop immoo ni dide. Haasawni kun furtuu duraan qabu ittuma fufa.",
  "chat.dm.delete_short": "Haasawa haqi",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Ergaawwan qulqulleessi",
  "chat.clear_confirm": "Qulqulleessi",
  "chat.group_badge": "Garee",
  "chat.more": "Kan biroo",
  "chat.no_messages": "Ammaaf ergaan hin jiru",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Wixinee: {draft}",
  "chat.presence.nearby_none": "Namni dhiyoo jiru hin jiru",
  "chat.presence.active_none": "Namni hojii irra hin jiru",
  "chat.you": "Ati",
  "chat.a11y.channel": "Chaanaalii {name}",
  "chat.a11y.group": "Garee {name}",
  "chat.a11y.muted": "callifame",
  "chat.a11y.pinned": "qabsiifame",
  "chat.pin_limit": "Haasawa hanga {max} qofa qabsiisuu dandeessa",
  "chat.pin_limit_body": "Iddoo argachuuf qabsiisa tokkoo kaasi.",

  // ---- Chats: start something new ----
  "chat.new.title": "Waan haaraa jalqabi",
  "chat.new.channel": "Chaanaalii dhuunfaa uumi",
  "chat.new.channel_label": "Chaanaalii dhuunfaa",
  "chat.new.channel_desc":
    "Iddoo haasawaa namni liinkii qabu kamiyyuu itti makamuu danda'u. Tokko uumi, ykn liinkii siif ergameen itti makami.",
  "chat.new.group": "Garee dhuunfaa uumi",
  "chat.new.group_label": "Garee dhuunfaa",
  "chat.new.group_desc":
    "Namoota murtaa'an filadhu. Hanga 64. Karaa Bluetooth, interneetiin yoo banaa ta'e immoo karaa interneetiis.",
  "chat.new.place": "Geohash fayyadamuun gara iddoo tokkoo deemi",
  "chat.new.place_label": "Gara iddoo tokkoo deemi",
  "chat.new.place_desc":
    "Geohash isaa fayyadamuun bakka kamittuu chaanaalii iddoo bani.",
  "chat.new.reach": "Ga'iinsa",
  "chat.new.reach_internet":
    "Miseensota karaa Bluetooth fi interneetii bira ga'a.",
  "chat.new.reach_mesh":
    "Daangaa Bluetooth keessatti hojjeta, karaa interneetii miti.",
  "chat.new.reach_internet_desc":
    "Miseensota karaa interneetiis bira ga'a. Riileeyiiwwan chaanaaliin sochii irra jiraachuu isaa arguu danda'u, garuu ergaawwan isaa ykn eenyu akka keessa jiru gonkumaa hin argan.",
  "chat.new.reach_mesh_desc":
    "Mesh naannoo irra hafa. Baay'ee dhuunfaa, wanti tokkollee daangaa Bluetooth hin darbu.",
  "chat.new.join_link":
    "Liinkii affeerraatiin chaanaalii dhuunfaa tokkotti makami",
  "chat.new.back_to_chooser": "Gara filannootti deebi'i",
  "chat.new.create_channel": "Chaanaalii uumi",
  "chat.new.name_required": "Dura maqaa chaanaalii galchi",
  "chat.new.name_taken": "Maqaan sun duraanuu qabameera",
  "chat.new.create": "Uumi",
  "chat.new.e2ee":
    "Jalqabaa hanga dhumaatti iccitiin eegame. Miseensota qofatu ergaawwan dubbisuu danda'a.",
  "chat.new.invite_only":
    "Affeerraa qofa. Namni liinkii itti qoodde kamiyyuu itti makamuu danda'a. Nama biraa hundumaa irraa, namoota dhiyoo jiranis dabalatee, dhokataa ta'ee hafa.",
  "chat.new.name_exists": "Chaanaaliin maqaa kanaan duraanuu jira.",
  "chat.new.reach_bluetooth_chip": "Bluetooth qofa",
  "chat.new.reach_internet_chip": "Bluetooth + Interneetii",
  "chat.new.have_link": "Liinkii affeerraatiin itti makami",

  // ---- Chats: join by link ----
  "chat.join.title": "Liinkiin itti makami",
  "chat.join.not_airhop": "Sun liinkii Airhop miti.",
  "chat.join.reach_internet":
    "Miseensota karaa Bluetooth fi interneetii bira ga'a.",
  "chat.join.reach_mesh": "Daangaa Bluetooth keessa hafa.",
  "chat.join.contact_card":
    "Koodii qunnamtii. Qunnamtiiwwan kee keessatti isaan dabalee haasawa bana.",
  "chat.join.unverified": "Liinkiin sun mirkanaa'uu hin dandeenye",
  "chat.join.unverified_body":
    "Koodiin qunnamtii furtuuwwan ofii isaa wajjin wal hin simu, kanaaf hin dabalamne. Kan haaraa akka siif ergan gaafadhu.",
  "chat.join.paste": "Kilippiboordii irraa maxxansi",
  "chat.join.join": "Itti makami",
  "chat.join.public_channel":
    "Chaanaalii uummataa {name}. Namni dhiyoo jiru kamiyyuu dubbisuu danda'a.",
  "chat.join.private_channel": "Chaanaalii dhuunfaa {name}. {reach}",
  "chat.join.dm_with": "Ergaa kallattii {name} waliin.",
  "chat.join.joined_as": "Maqaa {name} jedhuun itti makamte",
  "chat.join.name_clash_body":
    "Ati duraanuu {name} kan biraa keessa jirta. Maqaaleen chaanaalii moggaasa qofa, kanaaf affeerraan kun chaanaalii mataa isaa bane, inni ati keessa turte immoo hin tuqamne.",
  "chat.join.paste_hint":
    "Liinkiin Airhop airhop:// jedhee jalqaba. Tokko asitti maxxansi, ykn kan liinkiin tuqame guute ilaali.",
  "chat.join.key_note":
    "Affeerraan chaanaalii dhuunfaa furtuu ni qabata, kanaaf itti makamuun battalumatti ta'a, namni biraas homaa hin gaafatamu.",
  "chat.join.offline_note":
    "Interneetii malee hojjeta. Liinkiin meeshaa kana irratti dubbifama, chaanaaliinis akkuma uumaan isaa qindeessetti namoota bira ga'a.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Kutaa sana banuu hin dandeenye. Yeroo muraasa booda irra deebi'ii yaali.",
  "chat.jump.title": "Gara iddoo tokkoo deemi",
  "chat.jump.globe": "Gilooba irratti filadhu",
  "chat.jump.globe_note":
    "Gara iddoo kamiyyuu naannessi. Interneetii malee hojjeta.",
  "chat.jump.saved": "Iddoowwan olkaa'aman",
  "chat.jump.nearby": "Dhiyoo",
  "chat.jump.anywhere":
    "Bakka kamittuu chaanaalii iddoo uummataa bani, iddoo ati hin jirre illee.",
  "chat.jump.geohash_note":
    "Geohash isaa galchi. Namni iddoon isaa kutaa sana keessa jiru hundi chaanaalii sana ni qooda.",
  "chat.jump.teleport_note":
    "Fagootii akka jirtu mul'atta, dhiyoo miti. Karaa interneetii qofa namoota bira ga'a.",
  "chat.jump.level_cell": "Kutaa {level}",
  "chat.jump.already_here":
    "Ati duraanuu asi jirta. “Deemi” chaanaalii {name} kee bana.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "Kutaa gara kaabaa jiru bani",
  "chat.jump.open_ne": "Kutaa gara kaaba bahaa jiru bani",
  "chat.jump.open_e": "Kutaa gara bahaa jiru bani",
  "chat.jump.open_se": "Kutaa gara kibba bahaa jiru bani",
  "chat.jump.open_s": "Kutaa gara kibbaa jiru bani",
  "chat.jump.open_sw": "Kutaa gara kibba lixaa jiru bani",
  "chat.jump.open_w": "Kutaa gara lixaa jiru bani",
  "chat.jump.open_nw": "Kutaa gara kaaba lixaa jiru bani",
  "chat.jump.open_place": "{name} bani",
  "chat.jump.remove_place": "{name} iddoowwan olkaa'aman keessaa baasi",
  "chat.jump.go": "Deemi",
  "chat.jump.how":
    "Geohash argachuuf: chaanaalii iddoo bani > maqaa isaa tuqi > achi irraa garagalchi.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Naannessuuf harkisi · guddisuuf quba lamaan bal'isi · filachuuf tuqi",
  "chat.globe.zoom_in": "Kutaa filachuuf guddisi",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Gara {cell} deemi",
  "chat.globe.larger": "Kutaa guddaa",
  "chat.globe.smaller": "Kutaa xiqqaa",
  "chat.globe.label": "Gilooba, {cell} irratti xiyyeeffate",
  "chat.globe.adjust": "Hamma kutaa jijjiiruuf gara olii ykn gadii harkisi",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Miseensota hunda bira ga'uu hin dandeenye. Yeroo isaan dhiyoo jiranitti irra deebi'ii yaali.",
  "chat.group.you_were_added": "{name} keessatti dabalamte.",
  "chat.timer.you_set_1":
    "Ergaawwan ofumaan badan guyyaa 1 irratti qindeessite",
  "chat.timer.you_set_7":
    "Ergaawwan ofumaan badan guyyaa 7 irratti qindeessite",
  "chat.timer.you_set_30":
    "Ergaawwan ofumaan badan guyyaa 30 irratti qindeessite",
  "chat.timer.you_off": "Ergaawwan ofumaan badan cufte",
  "chat.timer.you_set_local_1":
    "Bilbila kana irratti ergaawwan ofumaan badan guyyaa 1 irratti qindeessite",
  "chat.timer.you_set_local_7":
    "Bilbila kana irratti ergaawwan ofumaan badan guyyaa 7 irratti qindeessite",
  "chat.timer.you_set_local_30":
    "Bilbila kana irratti ergaawwan ofumaan badan guyyaa 30 irratti qindeessite",
  "chat.timer.you_off_local":
    "Bilbila kana irratti ergaawwan ofumaan badan cufte",
  "chat.timer.peer_set_1":
    "{name} ergaawwan ofumaan badan guyyaa 1 irratti qindeesse",
  "chat.timer.peer_set_7":
    "{name} ergaawwan ofumaan badan guyyaa 7 irratti qindeesse",
  "chat.timer.peer_set_30":
    "{name} ergaawwan ofumaan badan guyyaa 30 irratti qindeesse",
  "chat.timer.peer_off": "{name} ergaawwan ofumaan badan cufe",
  "chat.timer.sheet_shared":
    "Ergaawwan amma booda ergamaniif, bilbiloota lamaanuu irratti. Tokkoon tokkoon isaanii bilbila nama erge irratti yeroo ergamee kaasee, bilbila isa kaan irratti immoo yeroo jalqabaaf dubbifamee kaasee gad lakkaa'a. Suuraa iskiriinii kaasuu ittisuun hin danda'amu.",
  "chat.timer.sheet_pending":
    "Bilbila kana irratti qindaa'e. Yeroo itti aanu wal qunnamtanitti {name} bira ga'a, achiis bilbiloota lamaanuu irratti hojii irra oola.",
  "chat.timer.sheet_bitchat":
    "Bilbila kana qofa irratti. Appiin {name} lakkaa'aa yeroo waloo hin deeggaru.",
  "chat.timer.sheet_local":
    "Ammaaf bilbila kana qofa irratti. Appiin {name} lakkaa'aa yeroo waloo yoo deeggare, yeroo itti aanu wal qunnamtanitti isaan bira ga'a.",
  "chat.group.invited": "Gara {name} affeeramte.",
  "chat.group.invited_you": "Gara {name} si affeere",
  "chat.group.decline": "Didi",
  "chat.group.decline_title": "Affeerraa gara {name} diddaa?",
  "chat.group.decline_body":
    "{name} qunnamtiiwwan kee keessa hin jiru. Isaanis dhorki, achiis isaan irraa affeerraa ykn ergaa lammata hin argattu.",
  "chat.group.decline_block": "Didii dhorki",
  "chat.group.you_were_removed":
    "{name} keessaa baafamte. Kana booda asitti ergaa dubbisuu ykn erguu hin dandeessu.",
  "chat.group.removed_you": "{name} keessaa si baase",
  "chat.group.add_failed": "Isaan dabaluu hin dandeenye",
  "chat.group.add_failed_body":
    "Homtuu hin jijjiiramne. Yookiin amma isaan bira ga'uun hin danda'amu, yookiin gareen hanga 64 guuteera, yookiin ati uumaa isaa miti.",
  "chat.group.remove_failed": "Isaan baasuu hin dandeenye",
  "chat.group.remove_failed_body":
    "Homtuu hin jijjiiramne. Nama garee uume qofatu eenyu akka keessa jiru jijjiiruu danda'a.",
  "chat.group.leave_creator_body":
    "{name} keessaa baataa? Garee kana kan uumte ati, miseensota dabaluu ykn baasuu kan danda'u immoo uumaa isaa qofa, kanaaf erga ati baatee booda namni kana gochuu danda'u hin jiru. Seenaan isaa meeshaa kana irraa ni haqama.",
  "chat.group.e2ee":
    "Jalqabaa hanga dhumaatti iccitiin eegame. Miseensota qofatu ergaawwan dubbisuu danda'a.",
  "chat.group.cap":
    "Hanga nama 64, kan ati filatte. Liinkiin affeerraa hin jiru, kanaaf namni liinkii itti ergameen itti makamu hin jiru.",
  "chat.group.reach":
    "Miseensonni daangaa Bluetooth keessa jiran ergaawwan kallattiin argatu. Warri hafan yeroo interneetiin banaa ta'e karaa interneetii, ykn yeroo gara daangaatti deebi'an argatu.",
  "chat.group.members_label": "Miseensota",
  "chat.group.none_in_range":
    "Namni daangaa keessa hin jiru. Yeroo garee uumtu miseensonni dhiyoo jiraachuu qabu.",
  "chat.group.create_title": "Garee uumi",
  "chat.group.name_placeholder": "Maqaa garee",
  "chat.group.create": "Uumi",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Mesh naannoo · Bluetooth qofa",
  "chat.scope.mesh_desc":
    "Meeshaalee daangaa Bluetooth keessa jiran (gara meetira 10 hanga 100) bira ga'a. Interneetiin hin barbaachisu. Qindoomina naannootiif baay'ee mijataa.",
  "chat.scope.block": "Daandii · ~100m",
  "chat.scope.block_desc":
    "Bal'ina sadarkaa daandii. Ergaawwan karaa interneetii walqabsiifamu, kanaaf namoonni daangaa Bluetooth ala garuu dhiyoo jiran hirmaachuu danda'u.",
  "chat.scope.neighborhood": "Ollaa · ~1km",
  "chat.scope.neighborhood_desc":
    "Bal'ina ollaa. Riileeyiiwwan gargaaru, kanaaf namoonni naannoo sana guutuu jiran hidhata Bluetooth kallattii malee illee bira ga'amuu danda'u.",
  "chat.scope.city": "Magaalaa · ~10km",
  "chat.scope.city_desc":
    "Chaanaalii magaalaa guutuu. Namoota magaalaa fi naannoo ishee guutuu bira ga'uuf riileeyiiwwan interneetii iddoo irratti hundaa'an fayyadama.",
  "chat.scope.province": "Naannoo ykn isteetii · ~100km",
  "chat.scope.province_desc":
    "Bal'ina naannoo ykn isteetii. Kiiloomeetira dhibbootaan lakkaa'aman irra ga'uuf karaa interneetii walqabsiifama.",
  "chat.scope.country": "Biyya ykn naannoo bal'aa · ~1000km",
  "chat.scope.country_desc":
    "Bal'ina biyya guutuu. Fayyadamaan Airhop ykn bitchat naannoo sana keessa jiru kamiyyuu itti makamee ergaawwan dubbisuu danda'a.",
  "chat.transport.bluetooth": "Bluetooth qofa",
  "chat.transport.both": "Bluetooth + Interneetii",
  "chat.transport.internet": "Interneetii qofa",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Ajaja /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Hammachuu ho'aa ergi",
  "chat.cmd.slap_hint": "Qurxummii guddaadhaan rukuti",
  "chat.cmd.emote_needs_target":
    "Eenyu akka ta'e ibsi, fakkeenyaaf /{command} @maqaa",
  "chat.status.sending": "Ergamaa jira…",
  "chat.status.undo_send": "Erguu dhiisi",
  "chat.status.undo": "Deebisi",
  "chat.status.sent": "Ergame",
  "chat.status.received": "Fudhatame",
  "chat.status.failed": "Hin milkoofne",
  "chat.status.canceled": "Dhiifame",
  "chat.status.waiting": "Eegaa jira",
  "chat.status.sending_short": "Ergamaa jira",
  "chat.status.receiving": "Fudhachaa jira",
  "chat.thread.not_available": "Asitti hin argamu",
  "chat.thread.relay_no_media":
    "Meeshaan dabarsaa ergaawwan ni dabarsa, garuu dabalata ykn ergaa sagalee tokkollee hin banu.",
  "chat.thread.private_channel": "Chaanaalii dhuunfaa",
  "chat.thread.location_channel": "Chaanaalii iddoo",
  "chat.thread.public_channel": "Chaanaalii uummataa",
  "chat.thread.notices": "Hubachiisota chaanaalii kanaa",
  "chat.thread.invite": "Nama tokko gara chaanaalii kanaatti affeeri",
  "chat.thread.location_off":
    "Iddoon cufaa dha · namoota dhiyoo qofa bira ga'a",
  "chat.thread.not_in_range":
    "Dhiyoo hin jiran. Karaa interneetii ergamaa jira.",
  "chat.thread.not_nearby":
    "Dhiyoo hin jiran. Yeroo gara daangaatti deebi'an ykn sarara irra ta'an ni ga'a.",
  "chat.thread.no_keys":
    "Ergaa isaaniif erguuf, daangaa Bluetooth keessa jiraachuu ykn koodii isaanii sakatta'uu qabda.",
  "chat.geo.card_received":
    "{name} qunnamtii isaanii siif qoodan. Isin keessaa tokko iddoo jijjiiree booda illee haasa'uu itti fufuuf, kan kee deebisii qoodi.",
  "chat.geo.exchange_complete":
    "Qunnamtiiwwan wal jijjiiramaniiru. Amma bakka kamirraayyuu wal qunnamuu dandeessu.",
  "chat.geo.keep_person": "Nama kana qabadhu",
  "chat.geo.keep_person_desc":
    "Isin keessaa tokko iddoo jijjiiree booda illee haasa'uu akka itti fuftaniif qunnamtii kee qoodi. Eenyummaa kee isa dhaabbataa ni beeku.",
  "chat.geo.card_sent": "Qoodame · kan isaanii eegaa jira",
  "chat.thread.left_cell":
    "Naannoo kana keessaa baateetta, kanaaf asitti si bira ga'uu hin danda'an. Bakka kamittuu haasa'uu itti fufuuf qunnamtii wal jijjiiri.",
  "chat.thread.no_route":
    "Amma isaan bira ga'uun hin danda'amu. Karaan yeroo argamu ergaan ni ergama.",
  "chat.thread.empty": "Ammaaf ergaan hin jiru",
  "chat.thread.empty_desc": "Haasawa iccitiin eegame jalqabi.",
  "chat.thread.jump_latest": "Gara ergaa isa dhumaatti deemi",
  "chat.thread.nostr_key": "Furtuu uummataa Nostr",
  "chat.thread.in_range": "Daangaa keessa",
  "chat.thread.message": "Ergaa",
  "chat.thread.message_placeholder": "Ergaa…",
  "chat.thread.length_full": "Ergaan guuteera",
  "chat.thread.waiting_for": "Hanga {name} deebi'utti eegaa jira · {percent}",
  "chat.transfer.progress": "{total} keessaa {done}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} hafe",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "nama",
  "chat.thread.cancel_transfer": "{name} dhiisi",
  "chat.thread.hide_transfer": "Adeemsa dhoksi",
  "chat.thread.hide_transfer_hint": "Faayiliin ammas ni ga'a",
  "chat.thread.bridged": "riqichaan",
  "chat.thread.invite_body":
    "Airhop irratti {channel} keessatti natti makami — ergaa mesh dhuunfaa, interneetii malee hojjetu.",
  "chat.thread.view_info": "Odeeffannoo {name} ilaali",
  "chat.board.urgent_one": "Hubachiisa hatattamaa {author} irraa · {content}",
  "chat.board.urgent_one_anon": "Hubachiisa hatattamaa · {content}",
  "chat.thread.say_something": "{channel} keessatti waan tokko jedhi.",
  "chat.thread.unconfirmed_since":
    "Erga {date} as ga'uun ergaa hin raggaasifamne",
  "chat.thread.no_reach":
    "Namni dhiyoo hin jiru · ammaaf namni kana hin fudhanne",
  "chat.thread.channel_needs_internet":
    "Interneetiin cufaa dha · chaanaaliin kun namoota daangaa Bluetooth keessa jiran qofa bira ga'a",
  "chat.thread.cell_needs_internet":
    "Interneetiin cufaa dha · kutaa kana bira kan ga'amu karaa interneetii qofa",
  "chat.thread.geo_dm_needs_internet":
    "Interneetiin cufaa dha · haasawni kun karaa interneetii qofa darba",
  "chat.thread.via_gateway":
    "Interneetiin cufaa dha · meeshaan dhiyoo jiru tokko kana siif karaa interneetii dabarsaa jira",
  "chat.thread.group_queued":
    "Ammaaf garee kana keessaa namni dhiyoo jiru hin jiru. Yeroo isaan dhiyaatan isaan bira ga'a.",
  "chat.thread.no_group_key":
    "Ati kana booda garee kana keessa hin jirtu, kanaaf kun ergamuu hin danda'u",
  "chat.thread.no_reach_offline":
    "Interneetiin cufaa dha, namni dhiyoo hin jiru · ammaaf namni kana hin fudhanne",
  "chat.thread.mention": "Maqaa {name} kaasi",
  "chat.thread.someone_talking": "{hold}. {name} dubbachaa jira.",
  "chat.thread.attach_note":
    "Viidiyoo fi faayiliiwwan daangaa Bluetooth keessatti qofa ergamu. Suuraa fi ergaawwan sagalee immoo yeroo ati sarara irra jirtu qunnamtiiwwan interneetiis bira ga'u.",
  "chat.thread.media_securing":
    "Jalqaba isaan waliin iccitii qopheessaa jira. Yeroo muraasa booda irra deebi'ii yaali.",
  "chat.thread.media_unsupported":
    "Appiin isaanii suuraa ykn ergaa sagalee iccitiin eegame fudhachuu hin danda'u, kanaaf kun hin ergamne.",
  "chat.thread.media_tor":
    "Yeroo Tor banaa ta'etti suuraa fi ergaawwan sagalee karaa interneetii darbuu hin danda'an.",
  "chat.thread.message_peer": "Gara {name} ergaa ergi",
  "chat.thread.send": "Ergaa ergi",
  "chat.thread.group": "Garee",
  "chat.bridge.nearby_only":
    "Dhiyoo qofa: ergaa kana riqicha mesh irraa fageessi",
  "chat.bridge.nearby_label": "Dhiyoo qofa · Bluetooth irra hafa",
  "chat.bridge.bridging_label":
    "Naannoowwan dhiyootti riqichaan darbaa jira · dhiyoo qofaaf tuqi",
  "chat.screenshot.you_took": "Suuraa iskiriinii kaafte",
  "chat.screenshot.you_took_private":
    "Suuraa iskiriinii kaafte · namni tokkollee hin beeksifamne",
  "chat.screenshot.peer_took": "{name} suuraa iskiriinii kaase",
  "chat.screenshot.notified_dm":
    "{name} akka ati suuraa iskiriinii haasawa kanaa kaafte beeksifame.",
  "chat.screenshot.notified":
    "Namoonni chaanaalii kana keessa jiran hundi akka ati suuraa iskiriinii kaafte beeksifaman.",
  "chat.screenshot.not_notified":
    "Namni tokkollee hin beeksifamne. Chaanaaliin kun kan uummataati, kanaaf suuraa iskiriinii beeksisuun akka ati asi turte galmeessa.",
  "chat.thread.error": "Dogoggora",
  "chat.thread.go_back": "Duubatti deebi'i",
  "chat.bubble.via_bridge": "karaa riqicha mesh",
  "chat.bubble.view_profile": "Piroofaayilii {name} ilaali",
  "chat.bubble.forwarded": "Gara biraatti ergame",
  "chat.bubble.attachment": "dabalata",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Filannoowwan dabalataaf al lama tuqii qabadhu",
  "chat.bubble.more_options": "Filannoowwan dabalataa",
  "chat.bubble.open_link": "{link} bani",
  "chat.bubble.link_confirm_body":
    "Brawuzara kee keessatti, Airhop ala bana. Marsariitiin sun teessoo IP kee arguu danda'a.",
  "chat.bubble.link_confirm_open": "Bani",
  "chat.bubble.status_delivered": "Ga'e",
  "chat.bubble.status_read": "Dubbifame",
  "chat.bubble.failed_retry": "Erguun hin milkoofne. Irra deebi'uuf tuqi.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Odeeffannoo ergaa",
  "chat.info.delivered_to": "{name} bira ga'e",
  "chat.info.read_by": "Kan dubbise: {name}",
  "chat.info.group_reach_desc":
    "Amma bira ga'amuu danda'a, raggaasisa ga'iinsaa miti",
  "chat.info.group_alone": "Miseensonni biroo hin jiran",
  "chat.info.today_at": "Har'a {time}",
  "chat.info.sending": "Ergamaa jira…",
  "chat.info.failed": "Erguun hin milkoofne",
  "chat.info.courier": "Hiriyyaan geessa",
  "chat.info.courier_desc": "Akka danda'ametti akka ga'uuf gara mesh ergame",
  "chat.info.sent": "Ergame",
  "chat.info.queued": "Erguuf eegaa jira",
  "chat.info.queued_desc":
    "Hanga karaan isaan bira ga'u argamutti bilbila kana irra tursiifame",
  "chat.info.waiting": "Eegaa jira…",
  "chat.info.reclaimed": "Deebifatame",
  "chat.info.reclaimed_desc":
    "Kaffaltii kana boorsaa keetti deebifatte, kanaaf isaan bira hin ga'u",
  "chat.action.info": "Odeeffannoo ergaa",
  "chat.action.save_photos": "Suuraalee keessatti olkaa'i",
  "chat.action.save_copy": "Garagalcha olkaa'i",
  "chat.action.forward": "Gara biraatti ergi",
  "chat.action.select": "Filadhu",
  "chat.select.cancel": "Filannoo dhiisi",
  "chat.action.reply": "Deebii kenni",
  "chat.action.react": "{emoji} itti dabali",
  "chat.reply.replying_to": "Gara {name} deebii kennaa jirta",
  "chat.reply.cancel": "Deebii dhiisi",
  "chat.reply.a11y": "Deebii gara {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Ergaa caqasame agarsiisi",
  "chat.reaction.chip": "Miira {emoji}",
  "chat.preview.reaction": "{emoji} itti dabale",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "bitchat irraa qoodame. Airhop banuu hin danda'u.",
  "chat.remote_media.tap_load": "Fe'uuf tuqi",
  "chat.remote_media.loading": "Fe'aa jira…",
  "chat.remote_media.failed": "Fe'uu hin dandeenye. Irra deebi'uuf tuqi.",
  "chat.remote_media.internet_off": "Interneetiin cufaa dha",
  "chat.remote_media.tor_paused": "Yeroo Tor banaa ta'etti dhaabbata",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Kaameraa",
  "chat.attach.camera_desc": "Suuraa ykn viidiyoo kaasi",
  "chat.attach.camera_desc_photo": "Suuraa kaasi",
  "chat.attach.video": "Viidiyoo waraabi",
  "chat.attach.video_desc": "Kilippii gabaabaa waraabi",
  "chat.attach.library": "Kuusaa suuraa",
  "chat.attach.library_desc": "Kuusaa kee keessaa filadhu",
  "chat.attach.document": "Sanada",
  "chat.attach.document_desc": "Faayilii ykn PDF kamiyyuu ergi",
  "chat.attach.voice": "Ergaa sagalee",
  "chat.attach.voice_desc": "Ergaa sagalee waraabiitii ergi",
  "chat.attach.ecash": "Ecash ergi",
  "chat.attach.ecash_desc": "Boorsaa kee irraa sats Cashu ergi",
  "chat.attach.location": "Iddoo",
  "chat.attach.location_desc": "Iddoo amma jirtu ergi",
  "chat.attach.live": "Tamsaasi",
  "chat.attach.live_desc": "Kaameraa kee namoota dhiyoo jiraniif tamsaasi",
  "chat.attach.title": "Dabalata",
  "chat.attach.send_anyway": "Ta'us ergi",
  "chat.attach.bitchat_unopenable": "Tarii isaan kana banuu hin danda'an",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat irra jira; bitchat suuraa fi ergaa sagalee ni agarsiisa, kan biraa garuu akka faayilii banuu hin dandeenyeetti tarreessa. Ni ga'a, garuu tarii isaan ilaaluu hin danda'an.",
  "chat.attach.file": "Faayilii dabali",
  "chat.attach.unavailable": "Asitti dabalata erguun hin danda'amu",
  "chat.attach.not_sent": "Dabalanni hin ergamne",
  "chat.attach.empty_file":
    "Faayiliin sun duwwaa dha, kanaaf wanti ergamu hin jiru.",
  "chat.attach.read_failed":
    "Faayilii sana dubbisuun rakkoon uumame. Kan biraa yaali.",
  "chat.attach.caption": "Ibsa itti dabali…",
  "chat.attach.send": "Dabalata ergi",
  "chat.attach.generic": "Dabalata",
  "chat.video_prep.preparing": "Viidiyoo qopheessaa jira",
  "chat.video_prep.retrying": "Xiqqeessaa jira",
  "chat.video_prep.waiting": "Viidiyoo qopheessuuf eegaa jira",
  "chat.video_prep.cancel": "Viidiyoo kana qopheessuu dhaabi",
  "chat.video_prep.too_large":
    "Viidiyoo kana hamma ergamuu danda'utti xiqqeessuun hin danda'amne.",
  "chat.video_prep.unreadable":
    "Viidiyoon kun banamuu hin dandeenye. Kan biraa yaali.",
  "chat.video_prep.failed":
    "Viidiyoo sana qopheessuun rakkoon uumame. Irra deebi'ii yaali.",
  "chat.video_prep.interrupted":
    "Osoo viidiyoon hin qophaa'in Airhop keessaa baate. Irra deebi'ii erguu yaali.",
  "chat.trim.play": "Agarsiisa taphachiisi",
  "chat.trim.pause": "Agarsiisa yeroof dhaabi",
  "chat.trim.start": "Jalqaba kilippii",
  "chat.trim.end": "Dhuma kilippii",
  "chat.media.view_full": "Suuraa iskiriinii guutuun ilaali",
  "chat.media.gone_photo": "Suuraan meeshaa kana irra hin jiru",
  "chat.media.gone_video": "Viidiyoon meeshaa kana irra hin jiru",
  "chat.media.gone_voice": "Ergaan sagalee meeshaa kana irra hin jiru",
  "chat.media.gone_file": "Faayiliin meeshaa kana irra hin jiru",
  "chat.media.gone_note":
    "Bilbila kana irraa qulqulleeffame, ykn bilbila kee moofaa irraa hin ceene",
  "chat.media.ask_resend": "Ammas gaafadhu",
  "chat.media.resend_draft": "{kind} sana irra deebitee naaf erguu dandeessaa?",
  "chat.media.kind_photo": "suuraa",
  "chat.media.kind_video": "viidiyoo",
  "chat.media.kind_voice": "ergaa sagalee",
  "chat.media.kind_file": "faayilii",
  "chat.media.pause_voice": "Ergaa sagalee yeroof dhaabi",
  "chat.media.play_voice": "Ergaa sagalee taphachiisi",
  "chat.media.pause_video": "Viidiyoo yeroof dhaabi",
  "chat.media.play_video": "Viidiyoo taphachiisi",
  "chat.media.voice_back": "Sekondii 5 duubatti",
  "chat.media.voice_forward": "Sekondii 5 fuulduratti",
  "chat.media.image": "Suuraa",
  "chat.media.tap_load_photo": "Suuraa fe'uuf tuqi",
  "chat.media.tap_load_voice": "Ergaa sagalee fe'uuf tuqi",
  "chat.media.open_document": "{name} bani",
  "chat.media.document": "sanada",
  "chat.media.tap_load_video": "Viidiyoo fe'uuf tuqi",
  "chat.media.video": "Viidiyoo",
  "chat.media.photo": "Suuraa",
  "chat.media.close_photo": "Suuraa cufi",
  "chat.media.save_photo": "Suuraa suuraalee kee keessatti olkaa'i",
  "chat.media.share_photo": "Suuraa qoodi",
  "chat.media.saved_videos": "Viidiyoowwan kee keessatti olkaa'ame",
  "chat.media.saved_photos": "Suuraalee kee keessatti olkaa'ame",
  "chat.media.not_saved": "Hin olkaa'amne",
  "chat.media.cant_open": "Faayilii banuu hin danda'amu",
  "chat.media.no_app":
    "Meeshaan kun faayilii kana banuuf ykn qooduuf appii hin qabu.",
  "chat.media.open_failed":
    "Faayiliin banamuu hin dandeenye. Kuusaa yeroo irraa qulqulleeffamee ta'uu danda'a.",
  "media.blocked.nostr_only":
    "Nama kana karaa riileeyii qofa beekta. Barreeffama qofatu jira. Suuraa, faayilii fi ergaawwan sagalee Bluetooth barbaadu.",
  "media.blocked.private_channel":
    "Dabalanni hundaaf ergamu ni mallatteeffama, garuu iccitiin hin eegamu; kanaaf chaanaalii dhuunfaatti erguun, barreeffamni asii iccitiin eegamaa osoo jiruu, dabalata sana ifatti baasa.",
  "media.blocked.private_group":
    "Dabalanni hundaaf ergamu ni mallatteeffama, garuu iccitiin hin eegamu; kanaaf garee dhuunfaatti erguun, barreeffamni asii iccitiin eegamaa osoo jiruu, dabalata sana ifatti baasa.",
  "media.blocked.group_voice":
    "Sagaleen battalaa miseensota garee daangaa Bluetooth keessa jiran bira ga'a. Amma garee kana keessaa namni daangaa keessa jiru hin jiru. Ergaan sagalee gareef ergamu interneetii barbaada.",
  "media.blocked.group_voice_tor":
    "Sagaleen battalaa miseensota garee daangaa Bluetooth keessa jiran bira ga'a. Amma garee kana keessaa namni daangaa keessa jiru hin jiru. Yeroo Tor banaa ta'etti ergaan sagalee karaa interneetii darbuu hin danda'u.",
  "media.blocked.group_voice_off":
    "Garee keessatti dubbachuun sagalee battalaa fayyadama, innis cufaa dha. Miseensota daangaa Bluetooth keessa jiran bira ga'uuf Qindaa'ina keessatti bani.",
  "media.blocked.location_channel":
    "Chaanaaliin iddoo namoota karaa interneetii bira ga'a, suuraa, faayilii fi ergaawwan sagalee immoo karaa Bluetooth deemu, kanaaf gonkumaa hin ga'an.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Iddoon qoodame",
  "chat.location.received_summary": "Iddoo isaanii qoodan",
  "chat.location.title": "Iddoo",
  "chat.location.away": "{distance} gara {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Kaartaa keessatti bani",
  "chat.location.no_forward": "Iddoon gara biraatti hin ergamu",
  "chat.location.no_forward_body":
    "Iddoon nama tokkoof ergama. Namni biraa akka qabaatu yoo barbaadde, iddoo mataa keetii qoodi.",
  "chat.location.no_fix": "Hammam akka fagaatu arguuf iddoof hayyami",
  "chat.location.send_title": "Iddoo kee ergi",
  "chat.location.send_body":
    "{name} qabxii tokko qofa arga: iddoo amma jirtu. Itti fufee hin haaromfamu.",
  "chat.location.send": "Iddoo ergi",
  "chat.location.finding": "Iddoo kee barbaadaa jira…",
  "chat.location.no_location": "Iddoo kee argachuu hin dandeenye",
  "chat.location.no_location_body":
    "Iddoof hayyami, tajaajilli iddoo banaa ta'uu isaas mirkaneeffadhu, achiis irra deebi'ii yaali.",
  "chat.location.not_delivered": "Iddoo kee erguu hin dandeenye",
  "chat.location.not_delivered_body":
    "Iddoon kan ergamuuf yeroo haaraa ta'e qofa, kanaaf booda ergamuuf hin eegu. Yeroo {name} bira ga'amuu danda'utti irra deebi'ii yaali.",
  "chat.location.direction.n": "kaabaa",
  "chat.location.direction.ne": "kaaba bahaa",
  "chat.location.direction.e": "bahaa",
  "chat.location.direction.se": "kibba bahaa",
  "chat.location.direction.s": "kibbaa",
  "chat.location.direction.sw": "kibba lixaa",
  "chat.location.direction.w": "lixaa",
  "chat.location.direction.nw": "kaaba lixaa",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Akeekkachiisni ergame",
  "chat.ring.received_summary": "Si akeekkachiise",
  "chat.ring.alert.title": "{sender} si akeekkachiisaa jira",
  "chat.ring.alert.body": "Ergaawwan kee ilaali",
  "chat.ring.alert.open": "Bani",
  "chat.ring.alert.snooze": "Sa'aatii tokkoof callisi",
  "chat.ring.sent_snoozed": "Akeekkachiisni ergame · callifame",
  "chat.ring.sent_too_soon": "Akeekkachiisni ergame · baay'ee dafe",
  "chat.ring.sent_not_allowed": "Akeekkachiisni ergame · hin hayyamamne",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Ergaan sagalee asitti hin argamu",
  "chat.voice.hold_live": "Qabadhuu battalumatti dubbadhu",
  "chat.voice.hold_record": "Ergaa sagalee waraabuuf qabadhu",
  "chat.voice.cancel_recording": "Waraabbii dhiisi",
  "chat.voice.slide_cancel": "Dhiisuuf harkisi",
  "chat.voice.release_cancel": "Dhiisuuf gadi lakkisi",
  "chat.voice.a11y_toggle": "Dubbachuu jalqabuuf ykn dhaabuuf al lama tuqi.",
  "chat.voice.limit_reached":
    "Daangaan daqiiqaa lamaa ga'eera, erguuf gadi lakkisi",
  "chat.voice.limit_sent":
    "Daangaan daqiiqaa lamaa ga'eera, ergaan sagalee ergameera",
  "chat.voice.stop_send": "Waraabbii dhaabiitii ergi",
  "chat.voice.not_recorded": "Ergaan sagalee hin waraabamne",
  "chat.video_note.hold": "Ergaa viidiyoo waraabuuf qabadhu",
  "chat.video_note.a11y_toggle":
    "Waraabuu jalqabuuf ykn dhaabuuf al lama tuqi.",
  "chat.video_note.not_recorded": "Ergaan viidiyoo hin waraabamne",
  "chat.video_note.limit_sent": "Yeroon xumurame, ergaan viidiyoo ergameera",
  "chat.video_note.a11y": "Ergaa viidiyoo, sagaleef al lama tuqi",
  "chat.video_note.sound_on": "Sagalee bani",
  "chat.video_note.sound_off": "Sagalee cufi",
  "chat.live_video.preview": "Viidiyoo tamsaasaa",
  "chat.live_video.badge": "Tamsaasa",
  "chat.live_video.reconnecting": "Irra deebi'ee walqabsiisaa jira…",
  "chat.live_video.a11y": "{name} tamsaasaa jira. Ilaaluuf al lama tuqi.",
  "chat.live_video.live_from": "{name} tamsaasaa jira",
  "chat.live_video.sound": "Sagalee",
  "chat.live_video.ended": "Tamsaasni xumurame",
  "chat.live_video.title": "Viidiyoo tamsaasaa",
  "chat.live_video.go_live": "Tamsaasi",
  "chat.live_video.end": "Xumuri",
  "chat.live_video.ending": "Xumuraa jira…",
  "chat.live_video.end_title": "Viidiyoo tamsaasaa xumurtaa?",
  "chat.live_video.end_body":
    "Xumuruun waraabbii haasawa kana keessatti hambisa. Gatuun immoo warri ilaalaa jiran hundi akka isa haqan itti hima.",
  "chat.live_video.discard": "Gati",
  "chat.live_video.keep": "Tamsaasa itti fufi",
  "chat.live_video.audience_room":
    "Namni daangaa Bluetooth keessa jiru hundi ilaaluu danda'a.",
  "chat.live_video.audience_dm": "{name} qofatu ilaaluu danda'a.",
  "chat.live_video.nobody": "Amma namni ilaaluuf daangaa keessa jiru hin jiru.",
  "chat.live_video.signal_good": "Saffisni gaarii dha",
  "chat.live_video.signal_weak": "Duubatti hafaa jira",
  "chat.live_video.signal_poor":
    "Viidiyoof baay'ee suuta, sagalee qofa ergaa jira",
  "chat.live_video.mic": "Maayikiroofoonii",
  "chat.live_video.no_sound": "Sagaleen hin jiru",
  "chat.live_video.flip": "Kaameraa jijjiiri",
  "chat.live_video.camera_lost":
    "Kaameraan dhaabbate, kanaaf tamsaasni xumurame",
  "chat.live_video.failed": "Tamsaasuu hin dandeenye",
  "chat.live_video.kept_here":
    "Akka faayiliitti erguuf baay'ee dheeraa dha. Namni ilaale hundi garagalcha mataa isaa qabata.",
  "chat.voice.lift_lock": "Harka malee waraabuuf ol harkisi",
  "chat.voice.live_speaking": "{name} dubbachaa jira",
  "chat.voice.live_ended": "Xumurame",
  "chat.voice.live_stopped": "Sagaleen battalaa xumurame",
  "voice.unavailable": "Sagaleen battalaa hin argamu",
  "voice.recording_stopped": "Waraabbiin dhaabbate",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Hayyama kaameraa",
  "chat.perm.camera_purpose": "suuraa ergitu kaasuuf",
  "chat.perm.photo_label": "Hayyama suuraa",
  "chat.perm.photo_purpose": "suuraa ykn viidiyoo ergitu filachuuf",
  "chat.perm.photo_save_purpose": "kana suuraalee kee keessatti olkaa'uuf",
  "chat.perm.mic_label": "Hayyama maayikiroofoonii",
  "chat.perm.mic_live_purpose": "namoota dhiyoo jiran waliin dubbachuuf",
  "chat.perm.mic_note_purpose": "ergaa sagalee waraabuuf",
  "chat.perm.video_note_purpose": "ergaa viidiyoo waraabuuf",
  "chat.perm.live_video_purpose": "tamsaasuuf",
  "chat.perm.recording_stopped": "Waraabbiin dhaabbate",
  "chat.perm.record_failed":
    "Waraabuu jalqabuu hin dandeenye. Hayyama maayikiroofoonii ilaali.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Kaasatame",
  "chat.ecash.reclaimed": "Deebifatame",
  "chat.ecash.locked": "Nama biraaf cufame",
  "chat.ecash.claiming": "Kaasachaa jira…",
  "chat.ecash.claim": "Kaasadhu",
  "chat.ecash.claim_amount": "{amount} {unit} kaasadhu",
  "chat.ecash.already_claimed": "Duraanuu kaasatame",
  "chat.ecash.already_claimed_body":
    "Tookenii kana keessa wanti jiru hundi duraanuu boorsaa kee keessa jira, kanaaf homtuu hin dabalamne.",

  // ---- Chats: channel info ----
  "chat.info.about": "Waa'ee",
  "chat.info.group_desc":
    "Garee dhuunfaa. Miseensota isaa qofatu karaa Bluetooth ykn interneetii dubbisuu danda'a.",
  "chat.info.teleported_desc":
    "Chaanaalii iddoo uummataa kutaa geohash kanaa. Namni kutaa kana keessa jiru kamiyyuu, Airhop ykn bitchat irra, karaa interneetii ni qooda. Ati fagootii jirta, qaamaan asi hin jirtu.",
  "chat.info.custom_desc":
    "Chaanaalii ofiin uumame. Namni maqaa isaa beeku kamiyyuu meeshaa Airhop ykn bitchat kamirraayyuu itti makamuu danda'a.",
  "chat.info.private_e2ee":
    "Dhuunfaa · jalqabaa hanga dhumaatti iccitiin eegame",
  "chat.info.public_plain": "Uummataa · iccitiin hin eegamne",
  "chat.info.teleport_privacy":
    "Iddoo ati fagootii itti seente. Karaa interneetii nama kutaa kana keessa jiru hunda bira ga'a, nama daangaa Bluetooth keessa jiru tokkollee bira hin ga'u.",
  "chat.info.location_off_privacy":
    "Iddoon cufaa waan ta'eef, chaanaaliin kun meeshaalee dhiyoo karaa Bluetooth qofa bira ga'a. Kutaa naannoo isaa karaa interneetii bira ga'uuf iddoo bani.",
  "chat.info.invite_privacy":
    "Namoota ati liinkiidhaan affeerte qofatu dubbisuu danda'a. Nama biraa hundumaa irraa, namoota dhiyoo jiranis dabalatee, dhokataa ta'ee hafa.",
  "chat.info.public_privacy":
    "Namni itti makamu kamiyyuu ergaa hunda dubbisuu danda'a. Haasawa dhuunfaaf ergaa kallattii fayyadami; ergaawwan kallattii jalqabaa hanga dhumaatti iccitiin eegamu.",
  "chat.info.remove_member": "Miseensa baasi",
  "chat.info.remove_member_body":
    "{name} garee keessaa baastaa? Furtuun garee ni jijjiirama, kanaaf ergaawwan haaraa dubbisuu hin danda'an.",
  "chat.info.message_member": "Gara {name} ergaa ergi",
  "chat.info.remove_member_a11y": "{name} baasi",
  "chat.info.no_addable":
    "Namni dabalamuu danda'u kan bira ga'amu hin jiru. Miseensonni dhiyoo jiraachuu qabu.",
  "chat.info.teleported_tag": "{level}  ·  fagootii",
  "chat.info.active": "Hojii irra",
  "chat.info.members": "Miseensota",
  "chat.info.bookmark": "Iddoo kana olkaa'i",
  "chat.info.remove_bookmark": "Olkaa'insa iddoo kaasi",
  "chat.info.default_notice":
    "Chaanaaliiwwan durtii keessaa ba'uun hin danda'amu. Pirotokoolii mesh Airhop keessatti hammataman.",
  "chat.info.custom_channel": "Chaanaalii ofiin uumame",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Geohash garagalchi",
  "chat.info.relays": "Riileeyiiwwan",
  "chat.info.show_relays": "Riileeyiiwwan chaanaalii kana geessan agarsiisi",
  "chat.info.relay_custom": "ofii",
  "chat.info.relays_none": "Hin jiru. Kutaan kun amma Bluetooth qofa.",
  "chat.info.search_members": "Miseensota barbaadi",
  "chat.info.search_members_placeholder": "Miseensota barbaadi…",
  "chat.info.teleported": "Fagootii",
  "chat.info.creator": "Uumaa",
  "chat.info.no_matches": "Kan walsimu hin jiru",
  "chat.info.no_one_here": "Ammaaf namni asi hin jiru",
  "chat.info.add_members": "Miseensota dabali",
  "chat.info.add_selected": "Miseensota filataman dabali",
  "chat.info.add": "Dabali",
  "chat.info.leave_group": "Garee keessaa ba'i",
  "chat.info.leave_channel": "Chaanaalii keessaa ba'i",
  "chat.info.leave": "Ba'i",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Erga {date} haasawaa jirtu",
  "chat.contact.verified_since": "Erga {date} mirkanaa'e",
  "chat.contact.anonymous": "Maqaa malee",
  "chat.contact.anonymous_desc":
    "Maqaa yeroo geohash, eenyummaa dhaabbataa mirkanaa'uu danda'u hin qabne",
  "chat.contact.verified": "Mirkanaa'e",
  "chat.contact.verified_desc": "Koodii QR isaanii sakatta'te",
  "chat.contact.verified_desc_compared": "Isaan waliin koodii wal bira qabdan",
  "chat.contact.not_verified": "Hin mirkanoofne",
  "chat.contact.not_verified_desc":
    "Dhugumaan isaan ta'uu isaanii raggaasisuuf koodii isaanii sakatta'i, ykn bilbilaan koodii wal bira qabi",
  "chat.contact.e2ee": "Jalqabaa hanga dhumaatti iccitiin eegame",
  "chat.contact.e2ee_nostr":
    "NIP-17 gift-wrap, kanaaf riileeyiiwwan dubbisuu hin danda'an",
  "chat.contact.e2ee_mesh":
    "Noise XX, akkasumas meeshaalee Airhop gidduutti Double Ratchet",
  "chat.contact.copy_nostr": "Furtuu uummataa Nostr garagalchi",
  "chat.contact.nostr_key": "Furtuu uummataa Nostr",
  "chat.contact.cell_key_note":
    "Furtuun kun kan naannoo itti wal argitaniiti. Isin keessaa tokko yoo iddoo jijjiire ni jijjiirama, haasawnis isaan waliin ni dhaabbata. Bakka kamittuu haasa'uu itti fufuuf qunnamtii wal jijjiiri.",
  "chat.contact.peer_name": "Maqaa namaa",
  "chat.contact.peer_id": "ID mesh",
  "chat.contact.rename": "Maqaa jijjiiri",
  "chat.contact.rename_needs_contact":
    "Namoota furtuuwwan isaanii qabdu qofa maqaa jijjiiruu dandeessa. Dura qunnamtii wal jijjiiri, achiis kun maqaa ati qofti argitu ta'a.",
  "chat.contact.rename_needs_keys":
    "Ammaaf qunnamtii kanaaf furtuun hin jiru. Ergaa isaaniif ergi, ykn koodii isaanii sakatta'i, achiis maqaa ati qofti argitu kennuufii dandeessa.",
  "chat.contact.renamed_by_you": "Maqaa ati isaaniif kennite",
  "chat.contact.copy_peer_id": "ID mesh garagalchi",
  "chat.contact.verify": "Qunnamtii mirkaneessi",
  "chat.contact.allow_ring": "Akeekkachiisaaf hayyami",
  "chat.contact.allow_ring_desc":
    "Haasawni kun callifamee illee, xiyyeeffannaa kee argachuuf bilbila kee akka akeekkachiisan hayyamiif. Haalli callisaa fi “Na hin jeeqin” ammas ni hojjetu.",
  "chat.contact.allow_ring_needs_keys":
    "Ammaaf qunnamtii kanaaf furtuun hin jiru. Akka si akeekkachiisan hayyamuuf, ergaa isaaniif ergi ykn koodii isaanii sakatta'i.",
  "chat.contact.allow_ring_master_off":
    "Hanga ati Qindaa'ina keessatti {setting} bantutti namni tokkollee bilbila kee akeekkachiisuu hin danda'u.",
  "chat.contact.ring_action": "Akeekkachiisi",
  "chat.contact.ringing": "Akeekkachiisaa jira…",
  "chat.contact.ring_hint_nearby":
    "Akeekkachiisni yeroo isaan dhiyoo jiran qofa hojjeta",
  "chat.contact.ring_hint_not_allowed":
    "Akka isaan akeekkachiiftu siif hin hayyamne",
  "chat.contact.ring_hint_snoozed": "Ammaaf akeekkachiisa callisaniiru",
  "chat.contact.ring_hint_too_soon": "Yeroo muraasa dura akeekkachiifamaniiru",
  "chat.contact.ring_hint_again_in": "{time} booda irra deebi'ii akeekkachiisi",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Hubachiisota",
  "chat.notices.post_area": "Naannoo kanaaf hubachiisa kaa'i",
  "chat.notices.post_mesh": "Mesh irratti hubachiisa kaa'i",
  "chat.notices.mark_urgent": "Hatattamaa godhi",
  "chat.notices.post": "Hubachiisa kaa'i",
  "chat.notices.post_short": "Kaa'i",
  "chat.notices.delete": "Hubachiisa haqi",
  "chat.notices.delete_title": "Hubachiisa kana haqxaa?",
  "chat.notices.delete_body":
    "Namni hubachiisa kana qabu hundi akka haqu ni gaafatama. Kana deebisuu hin dandeessu.",
  "chat.notices.permanent": "Dhaabbataa",
  "chat.notices.fades_soon": "dhiyootti bada",
  "chat.notices.1_hour": "Sa'aatii 1",
  "chat.notices.6_hours": "Sa'aatii 6",
  "chat.notices.24_hours": "Sa'aatii 24",
  "chat.notices.7_days": "Guyyaa 7",
  "chat.notices.fading": "badaa jira",
  "chat.notices.scope_geo": "Iddoo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Hatattamaa",
  "chat.notices.permanent_warning":
    "Gonkumaa hin badu. Uummataaf ifa, naannoo kanaan walqabata, booda kaasuus hin dandeessu.",
  "chat.notices.none":
    "Ammaaf hubachiisni hin jiru. Akka namoota biroof asitti hafuuf tokko kaa'i.",

  // ---- Chats: search results ----
  "chat.search.photos": "Suuraalee",
  "chat.search.videos": "Viidiyoowwan",
  "chat.search.audio": "Sagalee",
  "chat.search.documents": "Sanadoota",
  "chat.search.links": "Liinkiiwwan",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Calaltuu {filter} fayyadami",
  "chat.search.no_photos": "Ammaaf suuraan hin jiru",
  "chat.search.no_videos": "Ammaaf viidiyoon hin jiru",
  "chat.search.no_audio": "Ammaaf sagaleen hin jiru",
  "chat.search.no_documents": "Ammaaf sanadni hin jiru",
  "chat.search.no_links": "Ammaaf liinkiin hin jiru",
  "chat.search.no_ecash": "Ammaaf ecash hin jiru",
  "chat.search.no_photos_matching": "Suuraan “{query}” wajjin walsimu hin jiru",
  "chat.search.no_videos_matching":
    "Viidiyoon “{query}” wajjin walsimu hin jiru",
  "chat.search.no_audio_matching": "Sagaleen “{query}” wajjin walsimu hin jiru",
  "chat.search.no_documents_matching":
    "Sanadni “{query}” wajjin walsimu hin jiru",
  "chat.search.no_links_matching": "Liinkiin “{query}” wajjin walsimu hin jiru",
  "chat.search.no_ecash_matching": "Ecash “{query}” wajjin walsimu hin jiru",
  "chat.search.result_a11y": "{chat}, {kind} {sender} irraa",
  "chat.search.result_mine_a11y": "{chat}, {kind} ati ergite",
  "chat.search.section_chats": "Haasawwan",
  "chat.search.section_messages": "Ergaawwan",
  "chat.search.section_notices": "Hubachiisota",
  "chat.search.hint":
    "Ergaawwanii fi haasawwan barbaadi, ykn calaltuu olii filadhu.",
  "chat.search.no_results": "Bu'aan “{query}” hin argamne",
  "chat.search.open_chat": "{name} bani",
  "chat.search.message_a11y": "{chat}, ergaa {sender} irraa: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ergaa kee: {snippet}",
  "chat.search.notice_a11y":
    "Hubachiisa {chat} keessaa {author} irraa: {snippet}",
  "chat.search.urgent": "Hatattamaa ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Hunda dubbifame godhi",
  "chat.notif.clear_list": "Tarree qulqulleessi",
  "chat.notif.title": "Beeksisoota",
  "chat.notif.clear_short": "Qulqulleessi",
  "chat.notif.close": "Beeksisoota cufi",
  "chat.notif.none": "Ammaaf beeksisni hin jiru",
  "chat.notif.none_desc":
    "Ergaawwan, yeroo maqaan kee kaafamu, akkasumas hubachiisonni chaanaaliiwwanii fi haasawwan kee irraa asitti mul'atu.",
  "chat.notif.new": "Haaraa",
  "chat.notif.notice_in": "hubachiisa {channel} keessaa",
  "chat.notif.in_room": "{room} keessatti",

  // ---- Chats: forward ----
  "chat.forward.title": "Gara biraatti ergi…",
  "chat.forward.to": "Gara {name} ergi",
  "chat.forward.cant_send_here": "Asitti erguun hin danda'amu",
  "chat.forward.cant_send_to": "Gara {name} erguun hin danda'amu",
  "chat.forward.too_long_for_dm":
    "Ergaa kallattiif baay'ee dheeraa dha. Kanaa mannaa chaanaalii ykn gareetti ergi.",
  "chat.forward.too_long_for_public":
    "Iddoo haasawaa uummataaf baay'ee dheeraa dha; achitti akka ispaamiitti dhokfama. Kanaa mannaa gareetti ergi.",
  "chat.forward.channels": "Chaanaaliiwwan",
  "chat.forward.groups": "Gareewwan",
  "chat.forward.locations": "Iddoowwan",
  "chat.forward.dms": "Ergaawwan kallattii",
  "chat.forward.none": "Ammaaf haasawni biraa hin jiru",
  "chat.forward.app_row": "Gara biraatti hin ergamu",
  "chat.forward.app_row_body":
    "Sararri kun Airhop irraa dhufe malee nama irraa miti, kanaaf wanti gara biraatti ergamu hin jiru.",
  "chat.forward.has_ecash":
    "Kun ecash qaba, namni dursee kaasate immoo maallaqa sana fudhata, kanaaf gara biraatti hin ergamu.",
  "chat.forward.public_title": "Gara {name} ergitaa?",
  "chat.forward.public_mesh_body":
    "Namni dhiyoo jiru kamiyyuu achitti dubbisuu danda'a, booda kaasuunis hin danda'amu.",
  "chat.forward.public_geo_body":
    "Namni naannoo kana keessa jiru kamiyyuu, riileeyiiwwan interneetii uummataa irrattis, achitti dubbisuu danda'a, booda kaasuunis hin danda'amu.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Mesh jalqabaa jira…",
  "mesh.banner.no_bluetooth":
    "Meeshaa kana irra Bluetooth hin jiru · interneetii qofa",
  "mesh.banner.bluetooth_off": "Bluetooth cufaa dha · mesh hin hojjetu",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth cufaa dha · mesh karaa Wi-Fi hojjetaa jira",
  "mesh.banner.permission_needed": "Hayyamni Bluetooth barbaachisa",
  "mesh.banner.blocked": "Bluetooth dhorkame · Qindaa'ina keessatti hayyami",
  "mesh.banner.advertising_unsupported":
    "Bilbilli kun namoota biroo arguu danda'a, garuu argamuu hin danda'u",
  "mesh.banner.paused": "Mesh dhaabbate · haalli kee “Hin jiru”",
  "mesh.banner.location_off":
    "Iddoon cufaa dha · chaanaaliiwwan iddoo dhiyoo qofa bira ga'u",
  "mesh.banner.battery_saver": "Qusataa baatirii · xiqqeessee sakatta'a",
  "mesh.banner.wipe_incomplete":
    "Balleessi hin xumuramne · daataan tokko tokko hafee jiraachuu danda'a, yeroo irra deebitee bantu ni yaalama",
  "mesh.banner.identity_elsewhere":
    "Eenyummaan kee bilbila biraa irras jira · isa hin fayyadamne balleessi",
  "mesh.banner.wifi_off":
    "Wi-Fi cufaa dha · faayiliiwwan gurguddaan suuta ergamu",
  "mesh.banner.clock_skew":
    "Sa'aatiin bilbila kanaa dogoggora · guyyaa fi sa'aatii ofumaan godhi",
  "mesh.banner.internet_off": "Interneetiin cufaa dha · Bluetooth qofa",
  "mesh.banner.relaying": "Namni naannoo hin jiru · karaa Nostr dabarsaa jira",
  "mesh.banner.tor": "Tor banaa dha · sochiin interneetii karaa Tor darba",
  "mesh.banner.tor_starting": "Tor jalqabaa jira · walqabsiisaa jira",
  "mesh.banner.tor_blocked":
    "Tor walqabachuu hin dandeenye · mesh ammas ni hojjeta",
  "mesh.banner.gateway":
    "Karra interneetii banaa dha · namoota dhiyoof dabarsaa jira",
  "mesh.banner.bridge": "Riqichi mesh banaa dha · haasawni uummataa walqabate",
  "mesh.banner.background_limits":
    "{brand} mesh duubaan hojjetu dhaabuu danda'a",
  "mesh.banner.action.turn_on": "Bani",
  "mesh.banner.action.allow": "Hayyami",
  "mesh.banner.action.resume": "Itti fufi",
  "mesh.banner.action.fix": "Sirreessi",
  "mesh.banner.hint.resume": "Mesh irra deebi'ee jalqabsiisa",
  "mesh.banner.hint.enable_bluetooth": "Akka Android Bluetooth banu gaafata",
  "mesh.banner.hint.app_settings":
    "Hayyamoota Airhop Qindaa'ina bilbilaa keessatti bana",
  "mesh.banner.hint.battery_settings":
    "Qindaa'ina sochii duubaa bilbila kanaa bana",
  "mesh.banner.hint.tor_settings": "Qindaa'ina Tor Airhop keessaa bana",
  "mesh.banner.hint.enable_location":
    "Hayyama iddoo gaafata, ykn Qindaa'ina keessatti akkamitti akka hayyamtu ibsa",
  "mesh.banner.dismiss": "Dhoksi: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Yaadannoo kana yeroo hundaaf dhoksa",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Namoota dhiyoo barbaadaa jira…",
  "mesh.radar.starting": "Mesh jalqabaa jira…",
  "mesh.radar.no_bluetooth": "Meeshaa kana irra Bluetooth hin jiru",
  "mesh.radar.bluetooth_off": "Bluetooth cufaa dha · hin sakatta'u",
  "mesh.radar.permission_needed": "Hayyamni Bluetooth barbaachisa",
  "mesh.radar.blocked": "Bluetooth dhorkame",
  "mesh.radar.hint_rings":
    "Geengoowwan cimina siginaalaa BLE agarsiisu, fageenya miti",
  "mesh.radar.hint_checking": "Bluetooth fi hayyamoota ilaalaa jira",
  "mesh.radar.hint_internet": "Ergaawwan ammas karaa interneetii ni deemu",
  "mesh.radar.hint_turn_on": "Namoota argachuuf Bluetooth bani",
  "mesh.radar.hint_allow": "Namoota argachuuf Bluetooth hayyami",
  "mesh.radar.hint_allow_settings":
    "Namoota argachuuf Qindaa'ina keessatti Bluetooth hayyami",
  "mesh.radar.signal_strong": "Cimaa",
  "mesh.radar.signal_medium": "Giddugaleessa",
  "mesh.radar.signal_weak": "Laafaa",
  "mesh.radar.you_center": "Ati, wiirtuu mesh irratti",
  "mesh.radar.sonar_hint":
    "Naannessa sonaarii taphachiisa. Sakatta'iinsi duraanuu itti fufiinsaan jira.",
  "mesh.radar.paused": "Mesh dhaabbate · haalli kee “Hin jiru”",
  "mesh.radar.ring_hint":
    "Iddoon geengoo cimina siginaalaa agarsiisa, fageenya miti",
  "mesh.radar.set_online":
    "Namoota argachuuf fuula “Ati” keessatti haala kee “Sarara irra” godhi",
  "mesh.radar.peer_in_range": "{name}, daangaa keessa",
  "mesh.radar.peer_recent": "{name}, dhiyeenya kana mul'ate",
  "mesh.radar.relay_in_range": "{name}, meeshaa dabarsaa, daangaa keessa",
  "mesh.radar.relay_recent": "{name}, meeshaa dabarsaa, dhiyeenya kana mul'ate",
  "mesh.radar.peer_hint":
    "Nama kanaaf ergaa erguuf ykn kaffaluuf filannoowwan bana",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Namni dhiyoo hin jiru",
  "mesh.peer.none_desc":
    "Meeshaaleen Airhop ykn bitchat biroo daangaa Bluetooth keessa jiran asitti mul'atu.",
  "mesh.peer.id_copied": "ID mesh garagalchame",
  "mesh.peer.copy_id": "ID mesh garagalchi",
  "mesh.peer.their_name": "Maqaa {name} jedhamu fayyadama",
  "mesh.peer.in_range": "Daangaa keessa",
  "mesh.peer.relay": "Meeshaa dabarsaa",
  "mesh.peer.relay_body":
    "Raadiyoo namni tokko mesh bal'isuuf hojii irra dhiise. Ergaawwan dubbisuu hin dandeenye ni dabarsa. Asitti namni ergaan itti ergamu hin jiru.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, meeshaa dabarsaa",
  "mesh.peer.send_dm": "Ergaa kallattii ergi",
  "mesh.peer.message": "Ergaa",
  "mesh.peer.send_sats": "Ecash ergi",
  "mesh.peer.view_peer_online": "Nama {name} ilaali, sarara irra",
  "mesh.peer.view_relay_online":
    "Nama {name} ilaali, sarara irra, meeshaa dabarsaa",
  "mesh.peer.last_seen_at": "Yeroo dhumaaf mul'ate: {ago}",
  "mesh.peer.direct": "Hidhata kallattii",
  "mesh.peer.check_distance": "Fageenya ilaali",
  "mesh.peer.checking": "Ilaalaa jira",
  "mesh.peer.no_reply": "Deebiin hin jiru",
  "mesh.peer.no_reply_hint":
    "Iddoo jijjiiranii ta'uu danda'u, ykn appiin isaanii deebii kennuu dhiisuu danda'a",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Biyya",
  "mesh.level.province": "Naannoo",
  "mesh.level.city": "Magaalaa",
  "mesh.level.neighborhood": "Ollaa",
  "mesh.level.block": "Daandii",
  "mesh.level.building": "Gamoo",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Fayyadamuuf qophaa'e",
  "wallet.balance.unit_hint": "Saatoshii fi bitcoin gidduu jijjiira",
  "wallet.balance.a11y": "Haftee {value} {unit}",
  "wallet.balance.locked":
    "Kuusaan boorsaa cufaa dha. Airhop ecash kee faayilii iccitiin eegame keessa kaa'a; furtuun faayilii sanaa kuusaa furtuu meeshaa keessa jira, faayiliin sun garuu banamuu hin dandeenye. Meeshaa kee bani, achiis Airhop irra deebi'ii bani.",
  "wallet.balance.tor_blocked":
    "Tor banaa waan ta'eef, gaaffiiwwan warshaa maallaqaa dhorkamaniiru: karaa interneetii idilee ba'anii IP kee ecash kee waliin walqabsiisu turan. Erguu fi fudhachuun karaa mesh ammallee ni hojjeta. Ta'us warshaalee maallaqaa qaqqabuuf, Qindaa'ina keessatti {setting} bani.",
  "wallet.balance.offline":
    "Sarara ala. Namoota dhiyoo jiraniif kaffaluu fi tookenii erguu ammallee ni dandeessa.",
  "wallet.balance.internet_off":
    "Interneetiin cufaa dha, kanaaf boorsaan dhiyootti qofa hojjeta. Warshaalee maallaqaa qaqqabuuf Qindaa'ina keessatti {setting} bani.",
  "wallet.balance.unconfirmed_note":
    "{amount} ammallee warshaa maallaqaa biratti hin raggaasifamne",
  "wallet.balance.reserved_note": "{amount} erguu karaa irra jiruuf qabame",
  "wallet.balance.other_mint_note":
    "{amount} herrega warshaa maallaqaa adda ta'e irra jira",
  "wallet.balance.test_mint_note":
    "Maallaqa taphaa warshaa maallaqaa yaalii irraa dhufe of keessaa qaba. Kun bitcoin miti, baafatamuus hin danda'u.",
  "wallet.token": "Tookenii",
  "wallet.action.send_disabled":
    "Tookenii ecash ergi, hafteen duwwaa waan ta'eef hin jiru",
  "wallet.action.scan": "Sakatta'i",
  "wallet.action.scan_a11y": "Tookenii, gaaffii kaffaltii ykn npub sakatta'i",
  "wallet.choose.paste": "Tookenii maxxansi",
  "wallet.choose.paste_desc": "Interneetii malee hojjeta",
  "wallet.choose.scan": "Koodii QR sakatta'i",
  "wallet.choose.scan_desc": "Tookenii Cashu boorsaa kamiyyuu irraa",
  "wallet.choose.topup": "Karaa Lightning guuti",
  "wallet.choose.topup_desc":
    "Boorsaa Lightning kamiyyuu irraa gaaffii kaffaltii kaffali",
  "wallet.choose.token": "Tookenii uumi",
  "wallet.choose.token_desc":
    "Qoodi ykn koodii QR agarsiisi, interneetii malees",
  "wallet.choose.zap": "Qunnamtii Nostr tokkoof zap ergi",
  "wallet.choose.zap_desc": "Gara npub isaanii, karaa interneetii",
  "wallet.choose.invoice": "Gaaffii kaffaltii Lightning kaffali",
  "wallet.choose.invoice_desc": "Gara boorsaa Lightning kamiyyuu baafadhu",
  "wallet.choose.tor_paused": "Yeroo Tor banaa ta'etti dhaabbata",
  "wallet.choose.offline": "Interneetii barbaada",
  "wallet.choose.internet_off": "Interneetiin cufaa dha",
  "wallet.choose.needs_mint": "Dura warshaa maallaqaa dabali",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Tookenii uumuun hin danda'amne",
  "wallet.send.unverified_note":
    "Kaffaltii kana keessaa gariin ecash warshaan maallaqaa ammallee hin raggaasisne dha.",
  "wallet.send.title": "Ecash ergi",
  "wallet.send.amount_in": "Hanga ({unit})",
  "wallet.send.body":
    "Interneetii malee ecash ati duraan qabdu irraa uumama. Hanga tookeniin akka ga'e raggaasistutti, homtuu haftee kee irraa bara baraan hin hir'atu.",
  "wallet.send.fee_note":
    "{spend} {unit} haftee kee irraa hir'ata; {fee} dabalataan kaffaltii tajaajilaa warshaa maallaqaa kan isaan kaffaluu qaban ture haguuga",
  "wallet.send.qr_too_big":
    "Tookeniin kun qarshii baay'ee irratti qoodamee waan jiruuf koodii QR keessa hin galu. Kanaa mannaa qoodi ykn garagalchi, ykn walitti qabuuf warshaa maallaqaa irratti haaromsi.",
  "wallet.send.bearer_note":
    "Namni barreeffama kana qabu maallaqa kana qaba. Qarshiin kun qabame malee itti hin fayyadamamne: yoo nama tokkollee hin geenye, Sochii keessatti deebifachuu dandeessa.",
  "wallet.send.qr_too_big_short":
    "Tookeniin kun qarshii baay'ee irratti qoodamee waan jiruuf koodii QR keessa hin galu. Kanaa mannaa qoodi ykn garagalchi.",
  "wallet.send.scan_note":
    "Boorsaa isaanii irraa akka kana sakatta'an godhi. Hanga ga'uu isaa raggaasistutti ammallee deebifachuu dandeessa.",
  "wallet.send.mesh_note":
    "Tookeniin akka ergaa kallattii iccitiin eegameetti karaa mesh deema. Interneetiin hin barbaachisu.",
  "wallet.send.no_peers_note":
    "Meeshaalee dhiyoo jiran argachuuf fuula Mesh bani, ykn tookenii karaa biraan qoodi.",
  "wallet.send.send_to": "Gara {name} ergi",
  "wallet.send.memo": "Yaadannoo (dirqama miti, tookenii waliin deema)",
  "wallet.send.building": "Uumaa jira…",
  "wallet.send.build": "Tookenii uumi",
  "wallet.send.inexact_body":
    "Qarshii keetiin interneetii malee {amount} {unit} sirriitti uumuun hin danda'amu. Tookeniin xiqqaan ati uumuu dandeessu {spend} {unit} dha, interneetii malee immoo deebiin hin jiru: {extra} {unit} dabalataan fudhataaf ga'a.",
  "wallet.send.send_amount": "{amount} ergi",
  "wallet.send.sent_to": "{amount} {unit} gara {name} ergame",
  "wallet.send.sent_to_body":
    "{route} Hanga akka argatan raggaasistutti, ykn hanga warshaan maallaqaa tookeniin kaasatamuu isaa himutti, Sochii keessatti deebifachuu dandeessa.",
  "wallet.send.copy_token": "Tookenii garagalchi",
  "wallet.send.share_token": "Tookenii qoodi",
  "wallet.send.open_in_wallet": "Tookenii kana boorsaa biraa keessatti bani",
  "wallet.send.open_in_wallet_short": "Boorsaa keessatti bani",
  "wallet.send.to_peer": "Tookenii nama dhiyoo jiruuf ergi",
  "wallet.send.to_peer_short": "Namaaf ergi",
  "wallet.send.mark_delivered": "Ga'uu isaa raggaasisi",
  "wallet.send.they_got_it": "Argataniiru",
  "wallet.send.keep_pending": "Erguu kana akkuma jirutti dhiisi",
  "wallet.send.decide_later": "Booda murteessi",
  "wallet.send.no_peers": "Namni daangaa keessa hin jiru",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Kun kaffaltii kee mataa keeti",
  "wallet.receive.own_payment_body":
    "Qarshiin kun ammallee erguu ati hin xumurre tokkoof qabameera, kanaaf wanti kaasatamu hin jiru. Kallattiin haftee keetti deebisuuf, kaffaltii sana irratti “Deebifadhu” fayyadami.",
  "wallet.receive.already_have": "Duraanuu boorsaa kee keessa jira",
  "wallet.receive.already_have_body":
    "Wanti tookenii kana keessa jiru hundi duraanuu asitti kuufameera, kanaaf homtuu hin dabalamne. Hafteen hin jijjiiramne.",
  "wallet.receive.claiming": "Ammallee warshaa maallaqaa eegaa jira",
  "wallet.receive.claiming_body":
    "Yaaliin tookenii kana kaasachuuf duraan godhame ammallee warshaa maallaqaa biratti hin raggaasifamne, kanaaf homtuu haaraan hin ergamne. Boorsaan ofumaan ni xumura. Yoo warshaan maallaqaa gonkumaa hin fudhanne, irra deebitee kaasachuu dandeessa.",
  "wallet.receive.stored_unconfirmed":
    "{mint} irraa kuufame, garuu ammallee warshaa maallaqaa biratti hin raggaasifamne ({reason}).",
  "wallet.receive.offline": "sarara ala",
  "wallet.receive.redeemed_here":
    "{mint} irratti kaasatame. Amma ecash kun kan kee qofa: garagalchi nama erge kana booda hin hojjetu.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} irratti kaasatame. Amma kan kee ta'uun isaa ragaadhaan beekama: garagalchi tookenii kanaa kan nama erge kana booda hin hojjetu.",
  "wallet.receive.pending_unconfirmed":
    "{mint} irraa kuufame, garuu warshaan maallaqaa ammallee akka itti hin fayyadamamne hin raggaasisne. Mallattoon isaa sirrii dha, kanaaf tookeniin kun dhugaa dha. Yeroo sarara irra jirtu warshaa maallaqaa biratti ofumaan raggaasifama.",
  "wallet.receive.dleq_ok":
    "Mallattoon warshaa maallaqaa sirrii dha, kanaaf tookeniin kun dhugaa dha.",
  "wallet.receive.dleq_warning":
    "Hanga sarara irratti raggaasifamutti, namni erge yaadaan iddoo biraatti itti fayyadamee ta'uu danda'a.",
  "wallet.receive.failed": "Fudhachuun hin danda'amne",
  "wallet.receive.title": "Ecash fudhadhu",
  "wallet.receive.body":
    "Tookenii Cashu maxxansi. Sarara irra yoo jirte, battaluma warshaa maallaqaa irratti kaasatama; sarara ala yoo jirte, ni kuufama, yeroo deebitee sarara irra jirtus warshaa maallaqaa biratti ofumaan raggaasifama.",
  "wallet.receive.scan": "Koodii QR ecash sakatta'i",
  "wallet.receive.receiving": "Fudhachaa jira…",
  "wallet.receive.paste": "Kilippiboordii irraa maxxansi",
  "wallet.receive.trust_mint_body":
    "{mint} kan dabaltu yoo nama isa hojjechiisu amanatte qofa: warshaan maallaqaa Bitcoin ecash kee deeggaru qaba. Isa dabaluuf al tokko interneetii barbaachisa; sana booda tookeniiwwan isaa interneetii malee fudhatamuu danda'u.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap {from}… irraa fudhatamee boorsaa kee keessatti kaasatame.",
  "wallet.zap.title": "Eenyummaa Nostr tokkoof zap ergi",
  "wallet.zap.not_npub": "npub miti",
  "wallet.zap.bad_key": "furtuu dogoggoraa",
  "wallet.zap.invalid_pubkey": "Furtuu uummataa sirrii miti",
  "wallet.zap.invalid_pubkey_body":
    "npub1… ykn furtuu uummataa Nostr hex qubee 64 qabu galchi.",
  "wallet.zap.sent": "Nutzap ergame",
  "wallet.zap.body":
    "Yoo isaan odeeffannoo nutzap NIP-61 Nostr irratti maxxansan, ecash kun furtuu isaaniitti hidhama; kanaaf namni biraa itti fayyadamuu hin danda'u, deebifatamuus hin danda'u. Yoo hin maxxansin, kanaa mannaa akka tookenii deebifatamuu danda'uutti deema. Kam akka ta'e sitti himama.",
  "wallet.zap.contact": "Gara {name} zap ergi",
  "wallet.zap.pubkey_placeholder": "npub1… ykn hex qubee 64",
  "wallet.zap.sending": "Ergaa jira…",
  "wallet.nostr.copied_body":
    "Kana nama tokkoof kenni, isaanis Airhop ykn boorsaa Nostr biraa kamiin iyyuu zap siif erguu danda'u, Bluetooth malee.",
  "wallet.nostr.copy_key":
    "Akka namoonni zap siif erguu danda'aniif furtuu Nostr kee garagalchi",
  "wallet.nostr.your_key": "Furtuu Nostr kee",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Warshaan maallaqaa dabalame",
  "wallet.mint.add_failed": "Warshaa maallaqaa dabaluun hin danda'amne",
  "wallet.mint.added_named": "{name} dabalame",
  "wallet.mint.added_body":
    "{mint} {units} baasa. Furtuuwwan isaa meeshaa kana irratti kuufamaniiru, kanaaf tookeniiwwan isaa amma interneetii malee illee qoratamuu danda'u.",
  "wallet.mint.remove_plain":
    "{mint} boorsaa kee irraa baastaa? Furtuuwwan isaa kuufamanis ni haqamu, kanaaf tookeniiwwan isaa kana booda interneetii malee qoratamuu hin danda'an.",
  "wallet.mint.remove_holdings":
    "{mint} kana qaba:\n{holdings}\nIsa baasuun kana hunda meeshaa kana irraa haqa. Dura baafadhu ykn ergi.",
  "wallet.mint.title": "Warshaalee",
  "wallet.mint.none_desc":
    "Warshaan maallaqaa ecash kee ni baasa, deebisees ni fudhata. Karaa Lightning guutuuf ykn tookeniiwwan isaa fudhachuuf tokko dabali.",
  "wallet.mint.add": "Warshaa maallaqaa dabali",
  "wallet.mint.add_body":
    "Warshaan maallaqaa Bitcoin ecash kee deeggaru qaba, kanaaf kan haftee achitti kaa'attu itti amanattu filadhu. URL isaa osoo hin olkaa'amin dura ni qoratama. Nama kamittuu amanachuu yoo hin barbaanne, kan mataa keetii Nutshell waliin hojjechiisi.",
  "wallet.mint.consolidate_body":
    "Tookeniin tokko warshaa maallaqaa tokko qofa maqaa dhahuu danda'a, kanaaf haftee warshaalee hedduu irratti faca'e hanga warshaa haftee guddaa qabu keessa jiru caalu kaffaluu hin danda'u. Airhop isa sochoosuu danda'a: warshaan maallaqaa biraa hundi gaaffii kaffaltii Lightning kan warshaan ati filatte baase kaffala. Kaffaltii daandii xiqqaa gaafata, interneetiis barbaada.",
  "wallet.mint.add_short": "Warshaa maallaqaa dabali",
  "wallet.mint.checking": "Qoraa jira…",
  "wallet.mint.remove_with_balance": "Warshaa maallaqaa haftee qabu baastaa?",
  "wallet.mint.remove": "Warshaa maallaqaa baasi",
  "wallet.mint.delete_anyway": "Ta'us haqi",
  "wallet.mint.consolidate": "Haftee hunda gara warshaa tokkootti sochoosi",
  "wallet.mint.confirm_with": "Haftee {mint} biratti qori",
  "wallet.mint.available_amount": "{amount} {unit} jira",
  "wallet.mint.move_everything_to": "Hunda gara {mint} sochoosi",
  "wallet.mint.consolidate_title": "Gara warshaa tokkootti sochoosi",
  "wallet.mint.moving": "Sochoosaa jira…",
  "wallet.mint.move": "Sochoosi",
  "wallet.mint.moved": "Sochoofame",
  "wallet.mint.moved_body":
    "{amount} {unit} amma {mint} irra jira, kaffaltii daandii Lightning {fees} {unit} booda.",
  "wallet.mint.nothing_moved": "Homtuu hin sochoofamne",
  "wallet.mint.move_pending": "Karaa irra jira",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} irraa ka'ee gara {target} deemaa jira. Yeroo kaasatamu ni ga'a; boorsaan kana irra deebi'ee yaaluu itti fufa.",
  "wallet.mint.destination": "· bakka itti geessu",
  "wallet.mint.will_move": "· ni sochoofama",
  "wallet.mint.issued_by": "Kan baase",
  "wallet.mint.test_badge": "Yaalii",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Guutiinsa boorsaa Airhop",
  "wallet.ln.invoice_failed": "Gaaffii kaffaltii uumuun hin danda'amne",
  "wallet.ln.price_failed":
    "Gatii gaaffii kaffaltii kanaa shallaguun hin danda'amne",
  "wallet.ln.paid": "Kaffalame",
  "wallet.ln.deposit_credited":
    "Gaaffiin kaffaltii kaffalame, {mint} immoo {amount} {unit} baase. Hafteen kun raggaasifameera: battaluma interneetii malee itti fayyadamuu dandeessa.",
  "wallet.ln.withdrawn":
    "{amount} {unit} karaa Lightning kaffalame. Warshaan maallaqaa kaffaltii daandii {fee} {unit} fudhate.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} karaa Lightning kaffalame. Warshaan maallaqaa kaffaltii daandii {fee} {unit} fudhatee, qabiinsa keessaa {change} {unit} haftee keetti deebise.",
  "wallet.ln.payment_failed": "Kaffaltiin hin milkoofne",
  "wallet.ln.deposit_body":
    "Warshaan maallaqaa gaaffii kaffaltii siif kenna. Boorsaa Lightning kamiin iyyuu kaffali, sats sun akka ecash interneetii malee itti fayyadamtuutti siif deebi'a.",
  "wallet.ln.pay_invoice_for":
    "Gaaffii kaffaltii {amount} {unit} kana kaffali. Boorsaan kaffaltii eegaa jira, ecash kees ofumaan siif baasa.",
  "wallet.ln.expired_body":
    "Yeroon gaaffii kaffaltii kanaa darbe. Yoo duraan kaffalte, hafteen ofumaan ni dabalama.",
  "wallet.ln.waiting_expires":
    "Kaffaltii eegaa jira · yeroon isaa {countdown} keessatti darba",
  "wallet.ln.withdraw_body":
    "Gaaffii kaffaltii bolt11 maxxansi, warshaan maallaqaa ecash kee irraa ni kaffala. Dura qabiinsi daandii siif himama; kan daandiin itti hin fayyadamne haftee keetti deebi'a.",
  "wallet.ln.up_to": "hamma {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} kaffali",
  "wallet.ln.deposit_title": "Karaa Lightning guuti",
  "wallet.ln.amount_placeholder": "Hanga (sats)",
  "wallet.ln.requesting": "Gaafachaa jira…",
  "wallet.ln.get_invoice": "Gaaffii kaffaltii argadhu",
  "wallet.ln.copy_invoice": "Gaaffii garagalchi",
  "wallet.ln.open_wallet": "Boorsaa Lightning keessatti bani",
  "wallet.ln.open_wallet_short": "Boorsaa keessatti bani",
  "wallet.ln.waiting": "Kaffaltii eegaa jira…",
  "wallet.ln.new_invoice": "Gaaffii kaffaltii haaraa uumi",
  "wallet.ln.new_invoice_short": "Gaaffii haaraa",
  "wallet.ln.withdraw_title": "Gara Lightning baafadhu",
  "wallet.ln.scan_invoice": "Koodii QR gaaffii kaffaltii Lightning sakatta'i",
  "wallet.ln.paid_from": "Irraa kaffalame",
  "wallet.ln.invoice": "Gaaffii kaffaltii",
  "wallet.ln.routing_reserve": "Qabiinsa daandii",
  "wallet.ln.reserved": "Haftee irraa qabame",
  "wallet.ln.paying": "Kaffalaa jira…",
  "wallet.ln.get_quote": "Gatii gaafadhu",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Olkaa'insa qopheessuun hin danda'amne",
  "wallet.backup.on": "Olkaa'insi banaa dha",
  "wallet.backup.on_body":
    "Hafteen kee amma jechoota kudha lamaan sanaan deebi'ee ijaaramuu danda'a.\n\nWanti nama biraa irraa siif kenname hanga warshaa maallaqaa irratti haaromsitutti gaalee kanaan hin haguugamu, deebisuun immoo tarree warshaalee maallaqaa kee barbaada; kanaaf tarree sana jechoota bira barreessii kaa'i.",
  "wallet.backup.no_phrase": "Gaaleen kuufame hin jiru",
  "wallet.backup.no_phrase_body":
    "Gaaleen deebisaa kuusaa furtuu meeshaa irraa dubbifamuu hin dandeenye. Meeshaa bani, irra deebi'ii yaali.",
  "wallet.backup.replace_title": "Gaalee kee amma jiru bakka buustaa?",
  "wallet.backup.replace_body":
    "Duraanuu gaalee deebisaa qabda. Kan biraa deebisuun isa bakka buusa. Qarshiin gaalee duraaniitiin haguugame meeshaa kana irratti ammallee itti fayyadamamuu danda'a, garuu kana booda deebifamuu hin danda'u; kanaaf osoo itti hin fufin dura jechoonni duraanii akka barreeffaman of eeggadhu.",
  "wallet.backup.replace": "Bakka buusi",
  "wallet.backup.replace_unseen_body":
    "Boorsaan kun duraanuu gaalee deebisaa qaba; yeroo qophaa'e siif uumame, qarshiin kees isa jalatti uumame. Gaalee biraa deebisuun bara baraan isa bakka buusa. Qarshiin meeshaa kana irratti itti fayyadamamuu danda'a, yeroo itti aanu warshaan maallaqaa tokkoon tokkoon haaromfamutti gaalee haaraa jala gala.",
  "wallet.backup.invalid_phrase": "Gaaleen sun sirrii miti",
  "wallet.backup.invalid_phrase_body":
    "Gaaleen kun lakkoofsa to'annoo of keessaa qaba, kun garuu qorannoo sana hin darbu. Jecha dogoggoraan barreeffame, hafe ykn bakka wal jijjiire ilaali.",
  "wallet.backup.not_bip39":
    "Jechoonni kun jechoota BIP-39 miti: {words}. Qubee isaanii ilaali.",
  "wallet.backup.add_mint_first": "Dura warshaa maallaqaa dabali",
  "wallet.backup.add_mint_first_body":
    "Deebisuun warshaa maallaqaa tokko qarshii kam akka siif mallatteesse gaafachuun hojjeta, kanaaf warshaa kam akka gaafatu beekuu qaba. Warshaalee maallaqaa itti fayyadamaa turte dabali, achiis deebisi.",
  "wallet.backup.restore_failed": "Deebisuun hin milkoofne",
  "wallet.backup.phrase": "Gaalee deebisaa",
  "wallet.backup.auth_prompt":
    "Gaalee deebisaa kee arguuf ati ta'uu kee raggaasisi",
  "wallet.backup.state_unconfirmed":
    "Olkaa'insi banaa dha garuu hin raggaasifamne",
  "wallet.backup.state_off": "Olkaa'insi cufaa dha",
  "wallet.backup.badge_on": "Banaa",
  "wallet.backup.badge_unconfirmed": "Hin raggaasifamne",
  "wallet.backup.badge_off": "Cufaa",
  "wallet.backup.view": "Gaalee deebisaa ilaali",
  "wallet.backup.setup": "Gaalee deebisaa qopheessi",
  "wallet.backup.view_short": "Gaalee ilaali",
  "wallet.backup.setup_short": "Qopheessi",
  "wallet.backup.restore": "Gaalee deebisaa irraa boorsaa deebisi",
  "wallet.backup.restore_short": "Deebisi",
  "wallet.backup.setup_title": "Gaalee deebisaa qopheessi",
  "wallet.backup.on_body_short":
    "Hafteen kee jechoota kee kudha lamaaniin meeshaa haaraa irratti deebi'ee ijaaramuu danda'a.",
  "wallet.backup.unconfirmed_body":
    "Garagalcha barreeffame gonkumaa hin raggaasisne. Amma jechoonni bilbila kana qofa irra jiru; olkaa'insi garuu bilbilli kun yoo bade illee akka jiraatuuf kan qophaa'u dha. Gaalee ilaaliitii barreessi.",
  "wallet.backup.not_covered":
    "{amount} ammallee hin haguugamne. Qarshiin siif kenname iccitii nama erge qaba, kanaaf erga jijjiiramee booda qofa gaalee kee jala gala. Isa eeguuf warshaa maallaqaa haaromsi.",
  "wallet.backup.off_body":
    "Ecash kee bilbila kana qofa irra jira. Yoo bilbila kana dhabde, namni kamiyyuu, ati illee, maallaqa sana deebisuu hin danda'u. Gaaleen deebisaa jechoota kudha lama kan haftee kee iddoo kamittiyyuu deebisanii ijaaruu danda'anii dha.",
  "wallet.backup.about_to_see":
    "Jechoota kudha lama arguuf jirta. Isaan maallaqa sana dha.",
  "wallet.backup.exact_order":
    "Jechoota kudha lama, tartiiba kanaan sirriitti. Namni isaan qabu haftee kee qaba.",
  "wallet.backup.verify_body":
    "Gaaleen namni hin barreessin gaalee hin jirre caalaa hamaa dha, sababni isaas eegumsa hin jirre fakkaata. Raggaasisuuf jechoota lama.",
  "wallet.backup.verify_mismatch":
    "Sun wal hin simu. Garagalcha barreeffame kee ilaali.",
  "wallet.backup.restore_body":
    "Jechoota kudha lamaan galchi. Airhop qarshii kee irra deebi'ee uuma, warshaa maallaqaa tokkoon tokkoon isaan keessaa kam akka mallatteesse gaafata; kanaaf hafteen ragaalee warshaan maallaqaa qabu irraa deebi'a.",
  "wallet.backup.warn_secret":
    "Namni isaan dubbisu kamiyyuu haftee kee fudhachuu danda'a. Suuraa iskiriinii hin kaasin, bilbila kana irrattis hin kuusin.",
  "wallet.backup.warn_paper":
    "Waraqaa irratti barreessiitii iddoo nagaa qabu kaa'i. Bilbilli yoo bade, Airhop irra deebi'ee siif agarsiisuu hin danda'u.",
  "wallet.backup.warn_scope":
    "Isaan ecash kee qofa deebisu. Eenyummaan kee, haasawwan kee fi qunnamtiiwwan kee hin haguugaman.",
  "wallet.backup.warn_mints":
    "Deebisuun warshaa maallaqaa qarshii kam akka mallatteesse gaafachuu qaba, kanaaf tarree warshaalee maallaqaa kee jechoota bira barreessi.",
  "wallet.backup.preparing": "Qopheessaa jira…",
  "wallet.backup.show_phrase": "Gaalee koo agarsiisi",
  "wallet.backup.your_phrase": "Gaalee deebisaa kee",
  "wallet.backup.write_down": "Kana barreessi",
  "wallet.backup.copy_phrase": "Gaalee deebisaa gara kilippiboordii garagalchi",
  "wallet.backup.copy_clipboard": "Garagalchi",
  "wallet.backup.written_down": "Barreesseera",
  "wallet.backup.check_copy": "Garagalcha kee qori",
  "wallet.backup.confirm": "Raggaasisi",
  "wallet.backup.restore_title": "Gaalee irraa deebisi",
  "wallet.backup.phrase_placeholder":
    "jechoota kudha lama, iddoo duwwaan adda baafaman",
  "wallet.backup.no_mints_yet":
    "Ammallee warshaan maallaqaa hin dabalamne. Deebisuun warshaa maallaqaa murtaa'e gaafachuu qaba, kanaaf dura kanneen itti fayyadamaa turte dabali.",
  "wallet.backup.scanning": "Sakatta'aa jira…",
  "wallet.backup.restore_progress":
    "{mint} · tuuta furtuu {total} keessaa {step}",
  "wallet.backup.will_scan":
    "Kan sakatta'amu: {mints}. Warshaan maallaqaa ati hin dabalin gonkumaa hin gaafatamu, kanaaf hafteen isaa hin mul'atu.",
  "wallet.backup.word_n": "Jecha {position}",
  "wallet.backup.unreachable_mints":
    "Qaqqabuun hin danda'amne: {mints}. Hafteen achi jiru kamiyyuu ammallee achuma jira. Yeroo hidhata fooyya'aa qabdu irra deebi'ii yaali.",
  "wallet.backup.nothing_recovered":
    "Warshaalee maallaqaa sakatta'aman irraa homtuu hin deebifamne.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Ga'uu isaa raggaasistaa?",
  "wallet.delivered.body":
    "Kun {amount} {unit} bara baraan gadhiisa. Yoo dhugumaan hin geenye, deebifachuu hin dandeessu.",
  "wallet.delivered.body_generic":
    "Kun hanga qabame bara baraan gadhiisa. Yoo dhugumaan hin geenye, deebifachuu hin dandeessu.",
  "wallet.delivered.cancel": "Ammallee miti",
  "wallet.delivered.confirm": "Argataniiru",
  "wallet.reclaim.title": "Tookenii kana deebifattaa?",
  "wallet.reclaim.body":
    "{amount} {unit} sun haftee keetti deebi'a, tookeniin ati kennite immoo yeroo warshaan maallaqaa qaqqabamutti hojjechuu dhaba. Yoo isaan sana dura kaasatan, kan isaanii ta'ee hafa.",
  "wallet.reclaim.keep": "Akkuma jirutti dhiisi",
  "wallet.reclaim.confirm": "Deebifadhu",
  "wallet.reclaim.claimed_title": "Duraanuu kaasataniiru",
  "wallet.reclaim.claimed_body":
    "Warshaan maallaqaa tookeniin kun duraanuu kaasatameera jedha, kanaaf {amount} {unit} sun isaan ga'eera, haftee keettis homtuu hin deebine.",
  "wallet.copied.token_body":
    "Tookeniin kilippiboordii kee irra jira. Hanga ga'uu isaa raggaasistutti asitti qabamee tura, kanaaf yaaliin jalqabaa yoo hin milkoofne irra deebitee maxxansuu dandeessa.",
  "wallet.copied.refused_token_body":
    "Tookeniin kilippiboordii kee irra jira. Boorsaan kun kana booda hin lakkaa'u, kanaaf nama siif ergeef deebisuu dandeessa.",
  "wallet.copied.phrase_body":
    "Appii jecha darbii kuusu keessatti maxxansi, achiis kilippiboordii kee qulqulleessi. Appiiwwan biroo kilippiboordii dubbisuu danda'u, qindaa'ina tokko tokko irrattis meeshaalee kee biroo waliin walsimsiifama.",
  "wallet.refresh.failed": "Haaromsuun hin milkoofne",
  "wallet.refresh.partly": "Gartokkeen haaromfame",
  "wallet.refresh.done": "Haaromfame",
  "wallet.refresh.unreachable":
    "{mints} qaqqabuun hin danda'amne. Wanti biraa hundi haaraa dha.",
  "wallet.refresh.swapped":
    "{amount} {unit} raggaasifamee ecash haaraatti jijjiirame.",
  "wallet.refresh.secured":
    "{amount} {unit} amma gaalee deebisaa keetiin haguugameera.",
  "wallet.refresh.refused":
    "{amount} {unit} warshaa maallaqaatiin didamee haftee kee irraa haqame. Tookeniin Sochii keessatti ni hafa.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ammallee warshaa maallaqaa eegaa jira, booda ni raggaasifama.",
  "wallet.refresh.all_confirmed":
    "Wanti asii jiru hundi duraanuu warshaa maallaqaa biratti raggaasifameera.",
  "wallet.pending.reserved_desc":
    "Uumamee qabame, ga'uun isaa hin raggaasifamne. Akka si'a lama itti hin fayyadamamneef qarshiin haftee kee keessaa qabameera.",
  "wallet.pending.locked_desc":
    "Duraanuu furtuu fudhataatti hidhameera, kanaaf isaan qofatu itti fayyadamuu danda'a. Ammallee isaan hin geenye qofa. Xumuruuf tookenii qoodi.",
  "wallet.pending.show_qr": "Tookenii kana akka koodii QR agarsiisi",
  "wallet.pending.copy_again": "Tookenii irra deebi'ii garagalchi",
  "wallet.pending.share_again": "Tookenii irra deebi'ii qoodi",
  "wallet.pending.mark_delivered": "Ga'uu isaa raggaasisi",
  "wallet.pending.delivered": "Ga'e",
  "wallet.pending.reclaim_into": "Tookenii kana haftee keetti deebifadhu",
  "wallet.activity.title": "Sochii",
  "wallet.activity.none": "Ammallee homtuu hin jiru",
  "wallet.activity.none_hint":
    "Ecash siif haaraa dha? Akkamitti akka hojjetu ilaaluuf {help} gubbaa jiru tuqi.",
  "wallet.activity.show_fewer": "Kaffaltiiwwan muraasa agarsiisi",
  "wallet.activity.show_less": "Muraasa agarsiisi",
  "wallet.activity.received_unconfirmed": "Fudhatame, hin raggaasifamne",
  "wallet.activity.received": "Fudhatame",
  "wallet.activity.receive_failed": "Fudhachuun hin milkoofne",
  "wallet.activity.reclaimed": "Deebifatame",
  "wallet.activity.send_failed": "Erguun hin milkoofne",
  "wallet.activity.sent": "Ergame",
  "wallet.activity.status_pending": "eegaa jira",
  "wallet.activity.status_failed": "hin milkoofne",
  "wallet.activity.status_reclaimed": "deebifatame",
  "wallet.activity.status_expired": "yeroon isaa darbe",
  "wallet.activity.ln_deposit": "Guutiinsa Lightning",
  "wallet.activity.ln_withdrawal": "Baafannaa Lightning",
  "wallet.activity.nutzap_received": "Nutzap fudhatame",
  "wallet.activity.nutzap_claiming": "Nutzap, kaasachaa jira",
  "wallet.activity.spent_removed": "Qarshiin itti fayyadamame haqame",
  "wallet.activity.refreshed": "Warshaa maallaqaa biratti qorame",
  "wallet.activity.refreshing": "Warshaa maallaqaa biratti qoraa jira",
  "wallet.activity.copy_refused": "Tookenii didame garagalchi",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh sarara ala",
  "wallet.mesh_offline_body":
    "Tajaajilli mesh hin hojjetu, kanaaf namni tookenii kana itti kennitu hin jiru. Sochii keessatti qabamee tura.",
  "wallet.xfer.route_mesh": "Karaa mesh kallattiin meeshaa isaaniitti kenname.",
  "wallet.xfer.route_nostr":
    "Isaan daangaa Bluetooth ala turan, kanaaf kanaa mannaa karaa interneetii deeme.",
  "wallet.xfer.route_courier":
    "Amma karaan isaan ga'u hin jiru. Meeshaaleen biroo ni geessu, yeroo tokko isaan bira ga'u ni kennama.",
  "wallet.xfer.route_queued":
    "Ammallee isaan qaqqabuun hin danda'amu. Tarree keessa galeera, akkuma isaan qaqqabamaniin ni ergama.",
  "wallet.xfer.route_too_large_airhop":
    "Karaa interneetii ykn geessaan deemuuf baay'ee guddaa dha. Yeroo isaan deebi'anii daangaa keessa jiraatan karaa Bluetooth ni ergama, ykn amma isaaniif kaffaluuf Sochii keessaa tookenii qoodi.",
  "wallet.xfer.route_too_large":
    "Karaa isaan ga'u kamiifuu baay'ee guddaa dha: tookeniin guddina kanaa karaa Bluetooth bilbila Airhop qofa ga'a. Isaaniif kaffaluuf Sochii keessaa qoodi.",
  "wallet.xfer.mesh_offline_body":
    "Tajaajilli mesh hin hojjetu, kanaaf tookenii kennuuf karaan hin jiru. Homtuu hin hir'anne.",
  "wallet.xfer.could_not_send": "Erguun hin danda'amne",
  "wallet.xfer.inexact_body":
    "Qarshii keetiin interneetii malee {amount} {unit} sirriitti uumuun hin danda'amu. Tookeniin xiqqaan ati uumuu dandeessu {spend} {unit} dha, {extra} {unit} dabalataan immoo isaaniif ga'a, deebifachuuf karaan hin jiru.",
  "wallet.xfer.send_amount": "{amount} ergi",
  "wallet.xfer.mesh_offline": "Mesh sarara ala",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Furtuu isaaniitti hidhamee Nostr irratti maxxanfame. Sarara irra jiraatanis jiraachuu baatanis kan isaanii ti.",
  "wallet.pay.rail_nutzap_dm":
    "Furtuu isaaniitti hidhame. Riileeyiin hin fudhanne, kanaaf kanaa mannaa akka ergaatti isaaniif deeme.",
  "wallet.pay.rail_nutzap_undelivered":
    "Furtuu isaaniitti hidhame, garuu ammallee wanti isa geessu hin jiru. Tarree keessa jira, tookeniinis Sochii keessa jira.",
  "wallet.pay.final":
    "Kaffaltiiwwan hidhaman deebifatamuu hin danda'an: amma qarshii kana furtuu isaanii qofatu itti fayyadamuu danda'a.",
  "wallet.pay.reclaimable":
    "Hanga ga'uu isaa raggaasistutti Sochii keessatti deebifatamuu danda'a.",
  "wallet.pay.why_no_relay":
    "Hidhanni riileeyii waan hin jirreef karaa kanaan ergame.",
  "wallet.pay.why_no_shared_mint":
    "Warshaalee maallaqaa isaan fudhatan kamiyyuu irratti hanga ga'aa waan hin qabneef karaa kanaan ergame.",
  "wallet.pay.why_no_nutzap_info":
    "Fudhataan odeeffannoo nutzap (NIP-61 kind 10019) Nostr irratti waan hin maxxansineef karaa kanaan ergame.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} gara {name}",
  "wallet.pay.thread_receipt":
    "{amount} {unit} ergite, furtuu isaaniitti hidhame.",
  "wallet.pay.title": "Ecash ergi",
  "wallet.pay.to": "Gara {name}",
  "wallet.pay.amount": "Hanga (sats)",
  "wallet.pay.memo": "Yaadannoo (dirqama miti, ifatti mul'ata)",
  "wallet.pay.send": "Ergi",
  "wallet.pay.sending": "Ergaa jira…",
  "wallet.pay.action": "Ecash ergi",
  "wallet.pay.confirm_title": "{amount} {unit} gara {name} ergitaa?",
  "wallet.pay.confirm_final":
    "Furtuu isaaniitti hidhameera. Erga ergamee booda deebifatamuu hin danda'u.",
  "wallet.pay.confirm_reclaimable":
    "Hanga isaan kaasatanitti Sochii keessaa deebifachuu dandeessa.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Hayyama kaameraa",
  "wallet.scan.camera_purpose": "koodii QR ecash sakatta'uuf",
  "wallet.scan.photo_label": "Hayyama suuraa",
  "wallet.scan.photo_purpose": "suuraa irraa QR ecash dubbisuuf",
  "wallet.scan.no_token": "Suuraa sana keessatti tookeniin ecash hin argamne.",
  "wallet.scan.no_invoice":
    "Suuraa sana keessatti gaaffiin kaffaltii Lightning hin argamne.",
  "wallet.scan.unreadable": "Suuraa sana dubbisuun hin danda'amne.",
  "wallet.scan.camera_failed":
    "Kaameraa jalqabsiisuun hin danda'amne. Appiiwwan kaameraa biroo cufiitii irra deebi'ii yaali.",
  "wallet.scan.close": "Sakatta'iinsa cufi",
  "wallet.scan.on_device":
    "Meeshaa kana irratti dubbifama; homtuu bakka kamittuu hin ergamu.",
  "wallet.scan.aim_token": "Kaameraa koodii QR ecash irratti qabi.",
  "wallet.scan.aim_invoice":
    "Kaameraa koodii QR gaaffii kaffaltii Lightning irratti qabi.",
  "wallet.scan.title_token": "Ecash sakatta'i",
  "wallet.scan.title_invoice": "Gaaffii kaffaltii sakatta'i",
  "wallet.scan.title_any": "Koodii QR sakatta'i",
  "wallet.scan.aim_any":
    "Kaameraa koodii QR tookenii, gaaffii kaffaltii ykn npub irratti qabi.",
  "wallet.scan.no_any":
    "Suuraa sana keessatti tookeniin, gaaffiin kaffaltii ykn npub hin argamne.",
  "wallet.scan.not_usable":
    "Koodiin QR sun kan Airhop asitti itti fayyadamuu danda'u miti.",
  "wallet.scan.use_camera_a11y": "Kaameraan sakatta'i",
  "wallet.scan.use_camera": "Kaameraa fayyadami",
  "wallet.scan.pick_image_a11y": "Suuraa kuufame irraa koodii QR dubbisi",
  "wallet.scan.pick_image": "Kuusaa suuraa irraa filadhu",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu maali?",
  "wallet.explain.intro":
    "Cashu ecash Bitcoin irratti hundaa'e dha. Tookeniin barreeffama nama isa qabuuf maallaqa ta'u dha; warshaan maallaqaa eenyu maal akka itti fayyadame akka hin beekneef dhoksaan mallatteessa. Herregni hin jiru, seensi hin jiru. Airhop gonkumaa maallaqa kee hin qabatu: qarshiin kee bilbila kana irra jiraata, warshaaleen maallaqaa ati filattu immoo isa baasu.",
  "wallet.explain.send": "Ergi",
  "wallet.explain.send_desc":
    "Hanga tokko gara tookenii jijjiira, kan karaa Bluetooth nama dhiyoo jiruuf kennitu ykn akka barreeffamaatti qooddu. Interneetii malee hojjeta. Hanga ga'uu isaa raggaasistutti qarshiin qabamee tura.",
  "wallet.explain.receive": "Fudhadhu",
  "wallet.explain.receive_desc":
    "Dabaluuf tookenii maxxansi. Sarara irra yoo jirte, battaluma warshaa maallaqaa irratti jijjiirama, kunis kan kee ta'uu isaatiif ragaa ta'a. Sarara ala yoo jirte, osoo hin raggaasifamin kuufama, yeroo deebitee sarara irra jirtus warshaa maallaqaa biratti ofumaan raggaasifama.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Eenyummaa Nostr tokkoof kaffala. Yoo isaan odeeffannoo nutzap NIP-61 Nostr irratti maxxansan, ecash kun furtuu isaaniitti hidhama, kanaaf isaan qofatu itti fayyadamuu danda'a. Yoo kana hin taane, gara ergaa kallattii iccitiin eegameetti deebi'a. Interneetii barbaada.",
  "wallet.explain.add_mint": "Warshaa maallaqaa dabali",
  "wallet.explain.add_mint_desc":
    "Warshaa maallaqaa ecash kee baasuu fi deebisee fudhatu olkaa'a, akka tookeniiwwan isaa interneetii malee qoratamuu danda'aniif furtuuwwan uummataa isaa kuusa. Warshaa maallaqaa haftee achitti kaa'attu itti amanattu filadhu.",
  "wallet.explain.phrase": "Gaalee deebisaa",
  "wallet.explain.phrase_desc":
    "Qarshiin kee jechoota kudha lama kan boorsaan jalqaba irratti uumu irraa argama; kanaaf bilbilli haaraa warshaalee maallaqaa kee qarshii kam akka mallatteessan gaafachuun haftee deebisee ijaaruu danda'a. Hanga ati ilaaltee barreessitutti, jechoonni kun bilbila kana qofa irra jiru.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Boorsaan cufaa dha",
  "wallet.err.mint_unreachable": "Warshaan maallaqaa hin qaqqabamu",
  "wallet.err.tor_blocked": "Tor banaa waan ta'eef dhorkame",
  "wallet.err.insufficient": "Hafteen ga'aa miti",
  "wallet.err.exact_amount": "Hanga sana sirriitti erguun hin danda'amu",
  "wallet.err.no_mint": "Warshaan maallaqaa hin jiru",
  "wallet.err.mint_unsupported": "Warshaan maallaqaa sana hin danda'u",
  "wallet.err.mint_refused": "Warshaan maallaqaa dide",
  "wallet.err.unreadable": "Tookeniin hin dubbifamu",
  "wallet.err.rejected": "Tookeniin didame",
  "wallet.err.already_spent": "Duraanuu itti fayyadamame",
  "wallet.err.change_pending": "Kaffalame, deebiin eegaa jira",
  "wallet.svc.mint_unreachable": "Warshaa maallaqaa qaqqabuun hin danda'amne.",
  "wallet.svc.mint_http_error":
    "Warshaan maallaqaa dogoggoraan deebise (HTTP {status}).",
  "wallet.svc.tor_ios":
    "iOS irratti gaaffiiwwan warshaa maallaqaa karaa Tor hin darban.",
  "wallet.svc.tor_ios_body":
    "iOS irratti Tor Nostr qofa haguuga, kanaaf gaaffiin kun karaa interneetii idilee warshaa maallaqaa ga'ee IP kee ecash kana waliin walqabsiisa. Qindaa'ina keessatti {setting} bani, ykn dura Tor cufi. Erguu fi fudhachuun ecash karaa mesh ammallee ni hojjeta.",
  "wallet.svc.internet_off":
    "Interneetiin cufaa waan ta'eef warshaa maallaqaa qaqqabuun hin danda'amu.",
  "wallet.svc.internet_off_body":
    "Qindaa'ina keessatti {setting} bani. Erguu fi fudhachuun ecash dhiyootti ammallee ni hojjeta.",
  "wallet.svc.keys_uncached":
    "Furtuuwwan warshaa maallaqaa kanaa meeshaa kana irratti hin kuufamne.",
  "wallet.svc.keys_uncached_body":
    "Isaan fiduuf, yeroo sarara irra jirtu boorsaa al tokko bani.",
  "wallet.svc.phrase_invalid": "Gaaleen deebisaa sun sirrii miti.",
  "wallet.svc.phrase_invalid_body":
    "Jecha dogoggoraan barreeffame ykn hafe ilaali. Gaaleen kun lakkoofsa to'annoo of keessaa qaba, kanaaf jechi dogoggoraa tokko qofti gaalee guutuu sirrii miti godha.",
  "wallet.svc.phrase_unreadable":
    "Gaaleen deebisaa kee bilbila kana irratti dubbifamuu hin dandeenye.",
  "wallet.svc.phrase_unreadable_body":
    "Homtuu hin jijjiiramne, gaaleen haaraas hin uumamne. Erga bilbilli banamee booda irra deebi'ii yaali. Yeroo sanatti ecash kee ammallee ni hojjeta.",
  "wallet.svc.need_mint": "Dura yoo xiqqaate warshaa maallaqaa tokko dabali.",
  "wallet.svc.need_mint_body":
    "Deebisuun warshaa maallaqaa tokko qarshii kam akka siif mallatteesse gaafachuun hojjeta, kanaaf warshaa kam akka gaafatu beekuu qaba.",
  "wallet.svc.restored": "Gaalee deebisaa irraa deebifame",
  "wallet.svc.storage_locked": "Kuusaan boorsaa cufaa dha.",
  "wallet.svc.storage_locked_body":
    "Airhop ecash kee faayilii iccitiin eegame keessa kaa'a; furtuun faayilii sanaa kuusaa furtuu meeshaa keessa jira. Meeshaa bani, appii irra deebi'ii bani.",
  "wallet.svc.bad_url": "Sun URL sirrii miti.",
  "wallet.svc.needs_https":
    "Jalqabni URL warshaa maallaqaa https:// ta'uu qaba.",
  "wallet.svc.refuse_http":
    "Warshaa maallaqaa karaa http duwwaa fayyadamuun didame.",
  "wallet.svc.refuse_http_body":
    "Namni daandii neetworkii irra jiru kamiyyuu ecash kee dubbisuu ykn jijjiiruu danda'a. Warshaa maallaqaa https:// fayyadami.",
  "wallet.svc.mint_not_saved": "Warshaan maallaqaa olkaa'amuu hin dandeenye.",
  "wallet.svc.unreadable_token": "Sun tookenii Cashu dubbifamu miti.",
  "wallet.svc.unreadable_token_body":
    "Jalqabni tookenii cashuA ykn cashuB dha. Yeroo garagalchamu wanti tokko akka hin cinne ilaali.",
  "wallet.svc.keyset_unknown":
    "Tookeniin kun furtuuwwan haaraa warshaa maallaqaa isaa fayyadama.",
  "wallet.svc.keyset_unknown_body":
    "Isaan fiduuf warshaan maallaqaa amma qaqqabamuu hin danda'u. Homtuu hin badne: yeroo sarara irra jirtu irra deebi'ii fudhadhu.",
  "wallet.svc.keyset_rotated":
    "Warshaan maallaqaa amma furtuuwwan isaa jijjiire.",
  "wallet.svc.keyset_rotated_body":
    "Osoo wanti tokko hin socho'in gaaffii sana dide, kanaaf hafteen kee hin jijjiiramne. Daqiiqaa tokko booda irra deebi'ii yaali.",
  "wallet.svc.wrong_mint":
    "Tookeniin kun warshaa maallaqaa maqaa dhahu sanaan hin mallatteeffamne.",
  "wallet.svc.wrong_mint_body":
    "Yoo xiqqaate mallattoon qarshii tokkoo furtuuwwan warshaa maallaqaa waliin wal hin simu. Homtuu hin dabalamne.",
  "wallet.svc.unit_mismatch":
    "Qarshiin tookenii kanaa gosa maallaqaa inni maqaa dhahu miti.",
  "wallet.svc.unit_mismatch_body":
    "{label} jedhamee moggaafame, garuu qarshii isaa keessaa kan tokko tokko gosa {actual} ta'ee baafame. Nama erge tookenii haaraa gaafadhu. Homtuu hin dabalamne.",
  "wallet.svc.locked_other": "Qarshiin kun boorsaa nama biraatti hidhameera.",
  "wallet.svc.locked_other_body":
    "Nama itti hidhame qofatu kaasachuu danda'a. Homtuu hin dabalamne.",
  "wallet.svc.coins_refused":
    "Warshaan maallaqaa qarshii kana dide, kanaaf kana booda hin lakkaa'amu. Yoo deebisuu barbaadde, tookeniin asitti ni hafa.",
  "wallet.svc.coins_unredeemable":
    "Qarshiin kun warshaa maallaqaa kana irratti kaasatamuu hin danda'u, kanaaf kana booda hin lakkaa'amu. Yoo deebisuu barbaadde, tookeniin asitti ni hafa.",
  "wallet.svc.reclaim_refused":
    "Warshaan maallaqaa qarshii erguu kanaa deebisee fudhachuu dide, kanaaf kana booda hin lakkaa'amu. Tookeniin isaa garagalchuuf asitti ni hafa.",
  "wallet.svc.locked_ours_offline": "Kaffaltiin kun boorsaa keetti hidhameera.",
  "wallet.svc.locked_ours_offline_body":
    "Yeroo sarara irra jirtu kaasadhu. Hanga sanatti namni biraa fudhachuu hin danda'u.",
  "wallet.svc.offline_cap":
    "Ecash interneetii malee hin raggaasifamne warshaa maallaqaa tokkoon tokkoon isaaf {limit} hin caalu.",
  "wallet.svc.offline_unchecked":
    "Ecash kun interneetii malee qoratamuu hin danda'u.",
  "wallet.svc.claim_online_body":
    "Kana yeroo sarara irra jirtu, yeroo warshaan maallaqaa raggaasisuu danda'utti kaasadhu.",
  "wallet.svc.already_spent": "Ecash kun duraanuu itti fayyadamameera.",
  "wallet.svc.already_spent_body":
    "Namni tookenii kana erge dursee kaasate, ykn tookenii sana nama biraaf illee erge.",
  "wallet.svc.amount_positive": "Hanga zeeroo caalu galchi.",
  "wallet.svc.coins_raced":
    "Qarshiin sun amma kaffaltii biraatiin itti fayyadamame.",
  "wallet.svc.coins_raced_body":
    "Homtuu hin hir'anne. Irra deebi'ii yaali, boorsaan qarshii biraa ni filata.",
  "wallet.svc.no_ecash": "Ammallee ecash hin jiru.",
  "wallet.svc.no_ecash_body":
    "Warshaa maallaqaa dabaliitii karaa Lightning guuti, ykn nama tokko irraa tookenii fudhadhu.",
  "wallet.svc.split_across_mints":
    "Hafteen kee warshaalee maallaqaa hedduu irratti qoodameera.",
  "wallet.svc.mint_says_spent":
    "Warshaan maallaqaa ecash kun duraanuu itti fayyadamameera jedhe.",
  "wallet.svc.issue_against_invoice":
    "gaaffii kaffaltii Lightning irratti hundaa'uun ecash baasuu",
  "wallet.svc.pay_invoice": "gaaffii kaffaltii Lightning kaffaluu",
  "wallet.svc.unknown_deposit": "Guutiinsa hin beekamne.",
  "wallet.svc.invoice_expired_before":
    "Yeroon gaaffii kaffaltii osoo hin kaffalamin darbe.",
  "wallet.svc.invoice_expired": "Yeroon gaaffii kaffaltii sanaa darbe.",
  "wallet.svc.invoice_unpaid": "Gaaffiin kaffaltii ammallee hin kaffalamne.",
  "wallet.svc.payment_unknown_after":
    "{reason} Haalli kaffaltii hin beekamu; haaromsa itti aanu irratti irra deebi'ee qorama.",
  "wallet.svc.melt_change_pending": "Gaaffiin kaffaltii kee kaffalameera.",
  "wallet.svc.melt_change_pending_body":
    "Warshaan maallaqaa kaffaltii daandii hin fayyadamne ammallee hin deebisne. Haaromsa itti aanu irratti ofumaan kaasatama, yeroo sanattis homtuu hin badu.",
  "wallet.svc.mint_did_not_pay":
    "Warshaan maallaqaa gaaffii kaffaltii kana hin kaffalle. Hafteen kee hin jijjiiramne.",
  "wallet.svc.not_an_invoice": "Sun gaaffii kaffaltii Lightning miti.",
  "wallet.svc.not_an_invoice_body":
    "Gaaffii kaffaltii bolt11 kan jalqabni isaa lnbc ta'e maxxansi.",
  "wallet.svc.insufficient_for_invoice":
    "Gaaffii kaffaltii kanaaf hafteen ga'aa miti.",
  "wallet.svc.coins_raced_invoice_body":
    "Homtuu hin hir'anne, gaaffiin kaffaltiis hin kaffalamne. Irra deebi'ii yaali.",
  "wallet.svc.same_mint": "Warshaa maallaqaa itti geessu kan biraa filadhu.",
  "wallet.svc.same_mint_body":
    "Maddi fi bakki itti geessu warshaa maallaqaa tokkuma, kanaaf wanti sochoofamu hin jiru.",
  "wallet.svc.quote_failed_retried":
    "Gatiin hin argamne, walitti qabuun irra deebi'ee yaalame",
  "wallet.svc.amount_unfit_retried":
    "Hangi hin taane, walitti qabuun irra deebi'ee yaalame",
  "wallet.svc.cannot_size": "Hanga sochii kanaa murteessuun hin danda'amne.",
  "wallet.svc.insufficient_at_mint": "{mint} biratti hafteen ga'aa miti.",
  "wallet.svc.inexact_title":
    "Qarshii keetiin interneetii malee {amount} {unit} sirriitti uumuun hin danda'amu.",
  "wallet.svc.inexact_detail":
    "Tookeniin xiqqaan ati erguu dandeessu {spend} {unit} dha. Interneetii malee deebiin hin jiru, kanaaf {extra} {unit} dabalataan fudhataaf ga'a.",
  "wallet.svc.spend_changed":
    "Erguun kun amma {spend} {unit} barbaada, kan ati waliigalte caala.",
  "wallet.svc.spend_changed_body":
    "Yeroo ati murteessaa turtetti qarshiin kee jijjiirame. Homtuu hin ergamne. Hanga haaraa arguuf irra deebi'ii yaali.",
  "wallet.svc.no_single_mint":
    "Warshaan maallaqaa tokko qofti {amount} {unit} hin qabu. Ecash warshaalee maallaqaa adda addaa irraa tookenii tokkotti walitti makamuu hin danda'u: dura warshaa tokko irratti walitti qabi, ykn hanga adda addaatiin ergi.",
  "wallet.svc.have_tried_send": "{total} {unit} qabda, {amount} erguuf yaalte.",
  "wallet.svc.invoice_needs":
    "Gaaffiin kaffaltii kun qabiinsa daandii dabalatee {total} {unit} barbaada, ati immoo {balance} qabda.",
  "wallet.svc.nothing_to_move": "{mint} {unit} sochoofamu hin qabu.",
  "wallet.svc.consolidate_memo": "Walitti qabiinsa {mint} irraa",
  "wallet.svc.cannot_size_detail":
    "Kaffaltii daandii Lightning booda, {from} gara {to} hanga gargaaru sochoosuu hin danda'u. Kanaa mannaa hanga xiqqaa murtaa'e sochoosuu yaali.",
  "wallet.svc.mint_cannot": "{mint} {action} hin danda'u.",
  "wallet.svc.no_nut":
    "Warshaan maallaqaa NUT-{nut} akka deeggaru hin beeksisu.",
  "wallet.svc.unknown_mint":
    "Kaffaltiin sun warshaa maallaqaa ati itti hin fayyadamne maqaa dhaha.",
  "wallet.svc.unknown_mint_body":
    "Yoo itti amanatte, dura warshaa maallaqaa sana mataa keetiin dabali; warshaa maallaqaa ati hin filanne irraa homtuu hin kaasatamu.",
  "wallet.svc.locked_undelivered":
    "Furtuu isaaniitti hidhame garuu ammallee hin geenye. Xumuruuf tookenii kaffaltii kanaa qoodi.",
  "wallet.svc.swap_lost":
    "Warshaan maallaqaa jijjiirraa kana gonkumaa hin xumurre, kanaaf homtuu isa irratti hin baafamne.",
  "wallet.svc.mint_lost":
    "Warshaan maallaqaa guutiinsa kana baase, garuu qarshiin isaa deebi'ee ijaaramuu hin dandeenye. Gaalee deebisaa kee irraa deebisuun isa deebisa.",
  "wallet.svc.swap_unreadable":
    "Jijjiirraan kun bifa vershiniin kun irra deebi'ee raawwachuu hin dandeenyeen olkaa'ame.",
  "wallet.svc.lock_in_doubt":
    "Kaffaltiin kun milkaa'ee ta'uu ykn dhiisuu danda'a.",
  "wallet.svc.lock_in_doubt_body":
    "Wanti biraa hin ergamne. Qarshiin hanga warshaan maallaqaa bu'aa isaa raggaasisutti qabamee tura. Yoo milkaa'e, tookeniin hidhame akka ati kennituuf Sochii keessatti mul'ata. Yoo hin milkaa'in, qarshiin ni deebi'a.",
  "wallet.svc.send_spent_by_swap":
    "Qarshiin kun osoo tookeniin kun hin kaasatamin boorsaa keetti deebi'ee jijjiirame, kanaaf kana booda kaasatamuu hin danda'u. Gatiin isaa haftee kee keessa jira.",
  "wallet.svc.payment_in_doubt_body":
    "Qarshiin hanga warshaan maallaqaa bu'aa isaa raggaasisutti qabamee tura; kunis haaromsa itti aanu irratti irra deebi'ee qorama. Hanga sanatti gaaffii kaffaltii kana irra deebitee hin kaffalin.",
  "wallet.svc.mint_removed":
    "Warshaa maallaqaa kana baaste, kanaaf kun kana booda hin hordofamu.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Karaa QR mirkanaa'e",
  "contacts.qr.keys_unverified": "Furtuuwwan ga'an, hin mirkanoofne",
  "contacts.qr.not_verified": "Ammallee hin mirkanoofne",
  "contacts.qr.message": "Ergaa ergi",
  "contacts.qr.add": "Qunnamtii dabali",
  "contacts.qr.scan_title": "Koodii QR sakatta'i",
  "contacts.qr.aim": "Kaameraa kee koodii QR isaanii irratti qabi",
  "contacts.qr.add_desc": "Nama mesh irratti dhiyoo hin jirre qaqqabi.",
  "contacts.qr.peer_id_hint":
    "ID mesh qubee 16 qaba. Jalqabni koodii qunnamtii airhop: dha.",
  "contacts.qr.or_scan": "ykn QR isaanii sakatta'i",
  "contacts.qr.trust_note":
    "QR ati kaameraa keetiin sakatta'u qofatu furtuu isaanii mirkaneessa. Koodiin maxxanfame furtuuwwan isaanii qaba, garuu isaan irraa akka dhufe ragaa hin qabu.",
  "contacts.qr.peer_id": "ID mesh ykn koodii qunnamtii",
  "contacts.qr.peer_id_placeholder": "ID ykn koodii qunnamtii maxxansi",
  "contacts.qr.scan_camera_a11y": "Kaameraan koodii QR sakatta'i",
  "contacts.qr.scan_camera_desc": "Kaameraa kee fayyadami",
  "contacts.qr.upload_a11y": "Kuusaa suuraa irraa suuraa QR fe'i",
  "contacts.qr.upload": "Kuusaa suuraa irraa fe'i",
  "contacts.qr.upload_desc": "Suuraa QR kuufame filadhu",
  "contacts.qr.scan_a11y": "Koodii QR sakatta'uun qunnamtii dabali",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "ID mesh qubee 16, liinkii airhop://peer/…, ykn koodii qunnamtii maxxansi.",
  "contacts.scan.camera_label": "Hayyama kaameraa",
  "contacts.scan.camera_purpose": "koodii QR qunnamtii sakatta'uuf",
  "contacts.scan.camera_needed":
    "Sakatta'uuf hayyamni kaameraa barbaachisa. Ammallee karaa ID mesh dabaluu dandeessa.",
  "contacts.scan.camera_failed":
    "Kaameraa jalqabsiisuun hin danda'amne. Appiiwwan kaameraa biroo cufiitii irra deebi'ii yaali.",
  "contacts.scan.photo_label": "Hayyama suuraa",
  "contacts.scan.photo_purpose": "koodii QR ati olkaa'atte sakatta'uuf",
  "contacts.scan.photo_needed":
    "Suuraa filachuuf hayyamni suuraa barbaachisa. Ammallee karaa ID mesh dabaluu dandeessa.",
  "contacts.scan.no_qr": "Suuraa sana keessatti koodiin QR Airhop hin argamne.",
  "contacts.scan.unreadable":
    "Suuraa sana irraa koodii QR dubbisuun hin danda'amne.",
  "contacts.scan.bitchat_expired":
    "Yeroon koodii bitchat sanaa darbeera. QR isaanii irra deebi'anii akka banan gaafadhu.",
  "contacts.scan.tampered":
    "Koodiin QR kun sirrii miti: furtuuwwan isaa qorannoo hin darban. Namni tokko jijjiiree ta'uu danda'a.",
  "contacts.scan.key_conflict":
    "Duraanuu furtuu isaanii kan biraa qabda, kanaaf homtuu hin jijjiiramne. Isa bakka buusuuf koodii isaanii fuuluma fuulatti sakatta'i.",
  "contacts.scan.already_added": "Duraanuu qunnamtiiwwan kee keessa jira",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Hayyama kaameraa eegaa jira…",
  "contacts.verify.camera_off": "Kaameraan cufaa dha",
  "contacts.verify.open_settings": "Qindaa'ina bani",
  "contacts.verify.verified": "Mirkanaa'e",
  "contacts.verify.different": "Qunnamtii biraa",
  "contacts.verify.scan_again": "Irra deebi'ii sakatta'i",
  "contacts.verify.failed": "Mirkaneessuun hin danda'amne",
  "contacts.verify.done": "Xumuri",
  "contacts.verify.title": "{name} mirkaneessi",
  "contacts.verify.aim": "Kaameraa kee koodii QR isaanii irratti qabi",
  "contacts.verify.camera_off_body":
    "Karaa QR mirkaneessuuf Qindaa'ina keessatti hayyama kaameraa bani.",
  "contacts.verify.match_body":
    "Furtuun {name} wal sima. Qunnamtii kana amanachuu dandeessa.",
  "contacts.verify.different_body":
    "QR kun kan nama biraa ti. {name} koodii mataa isaanii akka agarsiisan gaafadhu.",
  "contacts.verify.tampered_body":
    "QR kun kan jijjiirame fakkaata: furtuuwwan isaa qorannoo hin darban.",
  "contacts.verify.choose_title": "Akkamitti qorachuu barbaadda?",
  "contacts.verify.choose_body":
    "Lachuu furtuuwwan bilbila kana irra jiran dhuguma kan {name} ta'uu isaanii raggaasisu.",
  "contacts.verify.method_scan": "Koodii isaanii sakatta'i",
  "contacts.verify.method_scan_sub": "Si waliin asuma jiru",
  "contacts.verify.method_compare": "Koodii wal bira qabi",
  "contacts.verify.method_compare_sub": "Bilbilaan walii dubbisuun",
  "contacts.verify.no_keys":
    "Ammallee qunnamtii kanaaf furtuun hin jiru. Ergaa itti ergi, ykn yeroo wal argitan koodii isaanii sakatta'i.",
  "contacts.verify.compare_title": "Kana waliif dubbisi",
  "contacts.verify.compare_body":
    "{name} bilbila isaanii irratti akka qoratuuf koodii kee dubbisi. Achiis koodii isaan dubbisan koodii isaanii asii jiru waliin wal bira qabi. Ati bilbila kee irratti isaan mirkanaa'e jettee galmeessita, isaanis bilbila isaanii irratti si. bitchat jechoota akkasii hin agarsiisu, kanaaf kanaa mannaa koodii isaanii sakatta'i.",
  "contacts.verify.your_code": "Koodii kee",
  "contacts.verify.their_code": "Koodii isaanii",
  "contacts.verify.codes_match": "Koodiin isaanii wal sima",
  "contacts.verify.codes_differ": "Koodiin isaanii wal hin simu",
  "contacts.verify.codes_differ_body":
    "Furtuuwwan bilbila kana irra jiran kan {name} ta'uu dhiisuu danda'u. Haasawa kana amanachuu kee dura koodii isaanii fuuluma fuulatti sakatta'i.",
  "contacts.verify.compared_body":
    "Koodiin {name} dubbise wal sima, kanaaf bilbila kana irratti mirkanaa'aniiru. Isaanis bilbila isaanii irratti si mirkanaa'e jedhanii galmeessu.",

  // ---- Settings: shared chrome ----
  "settings.back": "Duubatti deebi'i",
  "settings.opens_externally": "{label}, appii alatti banama",
  "settings.share_peer_id": "ID mesh kee qoodi",
  "settings.share_id_short": "ID qoodi",
  "settings.share_app": "Appii Airhop qoodi",
  "settings.share_app_short": "Appii qoodi",
  "settings.share_app_dialog": "Airhop argadhu",
  "settings.share_app_unsupported": "Appii kana qooduun hin danda'amu",
  "settings.share_app_unsupported_body":
    "Airhop kun kutaalee hedduun galfameera, kanaafuu akka faayilii tokkootti qoodamuu hin danda'u. Qooda kanaa, vershinii faayilii tokkoo GitHub Releases irraa buusi.",
  "settings.peer_id_sheet.title": "ID mesh kee",
  "settings.peer_id_sheet.copy": "ID mesh garagalchi",
  "settings.peer_id_sheet.note":
    "Kun kan hojjetu yeroo lamaan keessan daangaa Bluetooth keessa jirtan qofa. Namni bakka kamiyyuu jiru akka ergaa siif ergu, qooda kanaa koodii QR kee qoodi.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Qindaa'ina barbaadi…",
  "settings.search.a11y": "Qindaa'ina barbaadi",
  "settings.search.close": "Barbaacha cufi",
  "settings.search.clear": "Barbaacha qulqulleessi",
  "settings.search.hint":
    "Qindaa'ina kamiyyuu maqaa isaatiin argadhu, bakka kamiyyuu haa jiraatu.",
  "settings.search.no_results": "Qindaa'inni “{query}” waliin walsimu hin jiru",

  // ---- Settings: hub rows ----
  "settings.section.general": "Waliigalaa",
  "settings.section.general_desc":
    "Amaloota filannoo, erguu dhiisuu, miidiyaa, jalqabatti deebisuu",
  "settings.section.privacy": "Iccitii fi nageenya",
  "settings.section.privacy_desc":
    "Cufiinsa appii, beeksisoota, namoota dhorkaman",
  "settings.section.network": "Neetworkii fi riileeyiiwwan",
  "settings.section.network_desc":
    "Karaa interneetii, riileeyiiwwan Nostr, walsimannaa bitchat",
  "settings.section.storage": "Kuusaa fi daataa",
  "settings.section.storage_desc": "Itti fayyadama fi kuusaa yeroo",
  "settings.section.permissions": "Hayyamoota",
  "settings.section.permissions_desc":
    "Bluetooth, iddoo, beeksisoota, kaameraa, maayikiroofoonii",
  "settings.section.diagnostics": "Odeeffannoo teeknikaa",
  "settings.section.diagnostics_desc": "Haala hidhataa fi meeshaalee dhiyoo",
  "settings.section.appearance": "Bifa",
  "settings.section.appearance_desc": "Haalluu fi afaan",
  "settings.section.help": "Gargaarsa fi yaada",
  "settings.section.help_desc":
    "Nu qunnami, rakkoo gabaasi, ykn gaaffilee yeroo baay'ee gaafataman dubbisi",
  "settings.section.support": "Deeggarsa",
  "settings.section.support_desc": "Hojiin misoomaa akka itti fufu gargaari",
  "settings.section.about": "Waa'ee",
  "settings.section.about_desc": "Vershinii, jijjiiramoota fi koodii madda",

  // ---- Settings: group headings ----
  "settings.group.messages": "Ergaawwan",
  "settings.group.media": "Miidiyaa",
  "settings.group.reset": "Jalqabatti deebisuu",
  "settings.group.always_on": "Yeroo hunda banaa",
  "settings.group.lock": "Cufiinsa appii",
  "settings.group.notifications": "Beeksisoota",
  "settings.group.blocked": "Dhorkaman",
  "settings.group.internet": "Interneetii",
  "settings.group.local": "Naannoo",
  "settings.group.transports": "Karaalee hidhataa",
  "settings.group.nearby": "Dhiyoo",
  "settings.group.sync": "Walsimsiisa",
  "settings.group.theme": "Haalluu",
  "settings.group.language": "Afaan",

  // ---- Settings: general ----
  "settings.general.undo": "Erguu dhiisuu",
  "settings.general.undo_a11y": "Erguu dhiisuu: {value}",
  "settings.general.quality_a11y": "Qulqullina erguu {value} godhi",
  "settings.general.undo_desc":
    "Ergaa ergite yeroo muraasaaf qabata, akka utuu hin ba'in deebifachuu dandeessuuf",
  "settings.general.undo_off_desc": "Battalumatti erga, deebifachuun hin jiru",
  "settings.general.undo_2": "Sekondii 2",
  "settings.general.undo_2_desc": "Carraa gabaabaa deebifachuuf",
  "settings.general.undo_10": "Sekondii 10",
  "settings.general.undo_10_desc": "Hunda caalaa dheeraa",
  "settings.general.quality": "Qulqullina erguu",
  "settings.general.quality_desc":
    "Suuraawwan kaameraa ykn kuusaa suuraa kee irraa ergaman irratti hojjeta. Haala lamaaniinuu suuraan hundi akka mesh irra darbuuf mijeeffama.",
  "settings.general.quality_low": "Gadi aanaa",
  "settings.general.quality_low_desc": "Suuraa xixiqqaa, erguuf saffisaa",
  "settings.general.quality_medium": "Giddugaleessa",
  "settings.general.quality_medium_desc": "Qulqullina fi saffisa madaalawaa",
  "settings.general.quality_high": "Ol aanaa",
  "settings.general.quality_high_desc": "Qulqullina hunda caalu eega",
  "settings.general.show_media": "Miidiyaa ofumaan agarsiisi",
  "settings.general.show_media_desc":
    "Suuraa fi viidiyoon haasawa keessatti mul'atu, ykn hanga tuqxutti dhokatu",
  "settings.general.spam_filter": "Calleessaa ispaamii",
  "settings.general.spam_filter_desc":
    "Ergaawwan uummataa namoota baay'ee ariifatanii barreessan, waan tokko irra deddeebi'an ykn liinkii baay'ee guutan dhoksa. Ergaawwan dhuunfaa gonkumaa hin calleeffaman.",
  "settings.general.reset": "Qindaa'ina jalqabatti deebisi",
  "settings.general.media_retention": "Turtii miidiyaa",
  "settings.general.media_retention_desc":
    "Suuraa, viidiyoo, ergaa sagalee fi faayiliin yeroo filatame booda haqamu",
  "settings.general.media_retention_sheet":
    "Miidiyaan meeshaa kana irra hammam akka turu filadhu. Miidiyaa haqame deebisanii argachuun hin danda'amu.",
  "settings.general.retention_7_desc":
    "Wanti hafu baay'ee xiqqaa dha. Yoo bilbilli ofii isaa balaa ta'e, kanatu caala.",
  "settings.general.retention_14_desc":
    "Giddugaleessa, torban tokko ykn lamaaf neetworkii irraa fagaattee yoo turte.",
  "settings.general.retention_30_desc":
    "Haasawwan yeroo dheeraaf dubbifamoo taasisa, waan baay'ees kuusaa irratti hambisa.",
  "settings.general.message_retention": "Ergaawwan ofumaan badan",
  "settings.general.message_retention_default": "Yeroo durtii haasawwan haaraa",
  "settings.general.message_retention_default_desc":
    "Ergaawwan kallattii haaraaf, akkasumas iddoowwan haasawaa, chaanaaliiwwan fi gareewwan bilbila kana irratti",
  "settings.general.message_retention_default_sheet":
    "Ergaawwan kallattii haaraan yeroo kanaan jalqabu, namni lamaan keessaa kamiyyuu haasawa keessatti jijjiiruu danda'a. Iddoowwan haasawaa, chaanaaliiwwan fi gareewwan bilbila kana irratti qofa kana hordofu, yeroo ergaan tokkoon tokkoon ga'e irraa kaasee lakkaa'ama. Suuraa iskiriinii kaasuu dhorkuun hin danda'amu, kaffaltiiwwan ergaa kallattii keessatti siif ergaman immoo hanga ati kaasattutti turu.",
  "settings.general.message_retention_off_desc":
    "Ergaawwan hanga haasawa qulqulleessitu ykn keessaa baatutti turu",
  "settings.general.message_retention_1_desc":
    "Wanti hafu baay'ee xiqqaa dha, yoo bilbilli ofii isaa balaa ta'e",
  "settings.general.message_retention_7_desc":
    "Torban tokko hordofuuf, achiis bada",
  "settings.general.message_retention_30_desc":
    "Haasawwan yeroo dheeraaf dubbifamoo taasisa",
  "settings.general.message_retention_confirm_title": "Ergaawwan durii haqxaa?",
  "settings.general.message_retention_confirm_1":
    "Ergaawwan guyyaa 1 caalaa turan, kan iddoowwan haasawaa, chaanaaliiwwan, gareewwan fi haasawwan chaanaalii iddoo irraa jalqabamanii, miidiyaa isaanii waliin amma bilbila kana irraa ni haqamu. Ergaawwan kallattii biroo yeroo mataa isaanii eegatu. Kana deebisuun hin danda'amu.",
  "settings.general.message_retention_confirm_7":
    "Ergaawwan guyyaa 7 caalaa turan, kan iddoowwan haasawaa, chaanaaliiwwan, gareewwan fi haasawwan chaanaalii iddoo irraa jalqabamanii, miidiyaa isaanii waliin amma bilbila kana irraa ni haqamu. Ergaawwan kallattii biroo yeroo mataa isaanii eegatu. Kana deebisuun hin danda'amu.",
  "settings.general.message_retention_confirm_30":
    "Ergaawwan guyyaa 30 caalaa turan, kan iddoowwan haasawaa, chaanaaliiwwan, gareewwan fi haasawwan chaanaalii iddoo irraa jalqabamanii, miidiyaa isaanii waliin amma bilbila kana irraa ni haqamu. Ergaawwan kallattii biroo yeroo mataa isaanii eegatu. Kana deebisuun hin danda'amu.",
  "settings.general.reset_desc":
    "Filannoowwan gara durtii isaaniitti deebisa, eenyummaa, ergaawwan, qunnamtiiwwan fi boorsaa kee osoo hin tuqin",
  "settings.general.reset_title": "Qindaa'ina jalqabatti deebistaa?",
  "settings.general.reset_body":
    "Filannoowwan gara durtii isaaniitti deebi'u, bifa, afaan, beeksisoota, erguu dhiisuu fi hidhata (karra, riqicha, riileeyiiwwan) dabalatee. Cufiinsi appii, hammam ergaawwan fi miidiyaan akka turan, qindaa'inni interneetii, Tor fi riqichoonni isaa, akkasumas haalli kee akkuma qindeessite turu. Eenyummaan kee, ergaawwan, qunnamtiiwwan fi boorsaan kee hin tuqaman.",
  "settings.general.reset_confirm": "Jalqabatti deebisi",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Iccitii fuulduraa",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet ergaawwan kallattiif yeroo hunda banaa dha",
  "settings.security.signed_packets": "Paakeetiiwwan mallatteeffaman",
  "settings.security.signed_packets_desc":
    "Paakeetiin hundi mallattoo Ed25519 qaba",
  "settings.security.hide_previews": "Qabiyyee beeksisaa dhoksi",
  "settings.security.hide_previews_desc":
    "Nama erge fi ergaa iskiriinii cufaa kee irraa ittisa, kan osoo hin banamin isaan agarsiisu",
  "settings.security.ring_alerts": "Akeekkachiisota",
  "settings.security.ring_alerts_desc":
    "Akeekkachiisa hunda to'ata. Yoo cufte, akeekkachiisa hunda yeroo tokkotti dida, qunnamtiiwwan tokko tokkoof hayyama kennite kamiyyuu utuu hin ilaalin.",
  "settings.security.background_notice": "Beeksisa duubaa",
  "settings.security.background_notice_desc":
    "Callisi ykn dhoksi. Beeksisni ergaa banaa ta'ee tura.",
  "settings.security.no_blocked": "Namni dhorkame hin jiru",
  "settings.security.no_blocked_desc":
    "Namoonni dhorkaman ergaa siif erguu ykn fuula Mesh irratti mul'achuu hin danda'an",
  "settings.security.unblock_title": "Nama kana irraa dhorkaa kaasi",
  "settings.security.unblock": "Dhorkaa kaasi",
  "settings.security.unblock_peer": "{name} irraa dhorkaa kaasi",
  "settings.security.unblock_body":
    "{name} ammas ergaa siif erguu ni danda'a, yeroo dhiyoo jirus fuula Mesh irratti deebi'ee mul'ata.",
  "settings.security.app_lock": "Airhop cufi",
  "settings.security.app_lock_desc":
    "Airhop banuuf cufaa iskiriinii bilbila keetii (Face ID, ashaaraa quba ykn koodii darbii) gaafata. Yoo cufaan iskiriinii yoomiyyuu haqame, kun si cufee alatti si hambisuu mannaa ofumaan dhaabbata.",
  "settings.security.app_lock_auth_prompt":
    "Cufiinsa appii banuuf ati ta'uu kee raggaasisi",
  "settings.security.app_lock_after": "Ofumaan cufi",
  "settings.security.app_lock_after_desc":
    "Airhop osoo irra deebi'ee hin gaafatin duuba keessatti hammam turuu akka danda'u.",
  "settings.security.lock_immediately": "Battalumatti",
  "settings.security.lock_after_1m": "Daqiiqaa 1 booda",
  "settings.security.lock_after_5m": "Daqiiqaa 5 booda",
  "settings.security.lock_after_30m": "Daqiiqaa 30 booda",
  "settings.security.app_lock_no_screen_lock":
    "Dura cufaa iskiriinii qindeessi",
  "settings.security.app_lock_no_screen_lock_body":
    "Cufiinsi appii Airhop cufaa iskiriinii bilbila keetiin bana, bilbilli kun immoo cufaa iskiriinii hin qabu. Qindaa'ina bilbilaa keessatti koodii darbii, PIN ykn pateernii dabali, achiis kana bani.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Karaa interneetii",
  "settings.network.internet_desc":
    "Yeroo namoonni mesh daangaa ala ta'an, karaa riileeyiiwwan Nostr itti fufi",
  "settings.network.internet_off_title": "Interneetii cuftaa?",
  "settings.network.internet_off_body":
    "Airhop Bluetooth qofaan hojjeta. Riileeyii Nostr kamiyyuu qunnamuu dhaaba, Tor, karri interneetii fi riqichi mesh immoo hanga interneetiin deebi'ee banamutti ni dhaabbatu. Haasawni Bluetooth dhiyoo hojii itti fufa.",
  "settings.network.turn_off": "Cufi",
  "settings.network.discovery": "Barbaacha riileeyii iddoo",
  "settings.network.discovery_desc":
    "Riileeyiiwwan bal'atanii jiran 300+ keessaa kanneen kutaa iddoo tokkoof dhiyoo ta'an ofumaan filata",
  "settings.network.discovery_needs_relay": "Dura riileeyii mataa kee dabali",
  "settings.network.discovery_needs_relay_body":
    "Barbaachi ofumaa Airhop gara riileeyiiwwan dhiyootti kan qajeelchu dha. Cufuun isaa kan hiika qabu erga riileeyiiwwan mataa kee armaan gaditti dabaltee booda qofa, kanaafuu dura yoo xiqqaate tokko dabali.",
  "settings.network.custom_only_title":
    "Riileeyiiwwan mataa kee qofa fayyadamtaa?",
  "settings.network.custom_only_body":
    "Chaanaaliiwwan iddoo fi riqichi mesh riileeyiiwwan dhiyoo ofumaan filachuu dhaabanii kanneen ati dabalte qofa fayyadamu. Kun ga'iinsa hir'isuu danda'a, akkasumas fayyadamtoota bitchat, kanneen riileeyiiwwan dhiyoo irratti walitti qabaman, arguu dhiisuu dandeessa.",
  "settings.network.custom": "Riileeyiiwwan mataa kee",
  "settings.network.custom_desc":
    "Riileeyiiwwan mataa kee chaanaaliiwwan iddoo fi riqicha mesh irratti fayyadaman dabali",
  "settings.network.dm_relays": "Riileeyiiwwan ergaa",
  "settings.network.dm_relays_desc":
    "Ergaawwan kallattii fi chaanaaliiwwan dhuunfaa yeroo hunda kanneen kana fayyadamu. Riileeyiiwwan mataa kee isaan hin jijjiiran.",
  "settings.network.discovery_back_on":
    "Barbaachi riileeyii iddoo deebi'ee banaa dha",
  "settings.network.discovery_back_on_body":
    "Kun riileeyii mataa kee isa dhumaa ture. Chaanaaliiwwan iddoo bakka ergaa itti ergan barbaadu, kanaafuu Airhop riileeyiiwwan dhiyoo irra deebi'ee ofumaan filachaa jira.",
  "settings.network.add_relay": "Riileeyii dabali",
  "settings.network.remove_relay": "{url} baasi",
  "settings.network.add_short": "Dabali",
  "settings.network.relay_duplicate":
    "Riileeyiin sun duraanuu tarree kee keessa jira.",
  "settings.network.relay_invalid":
    "Teessoo riileeyii sirrii galchi, fkn. relay.example.com. Poortiin kan barbaachisu yoo riileeyiin sun kan durtii hin fayyadamne qofa. Teessoon IP fi maqaaleen naannoo hin hayyamaman.",
  "settings.network.lan": "Neetworkii naannoo",
  "settings.network.lan_desc":
    "Namoota Wi-Fi tokko irra jiran qunnami, iPhone fi Android gidduuttis. Meeshaaleen biroo neetworkii sana irra jiran Airhop fayyadamaa jiraachuu kee arguu danda'u.",
  "settings.network.lan_searching":
    "Neetworkii kana irra meeshaan Airhop hin jiru",
  "settings.network.lan_active": "Neetworkii kana irratti hidhame",
  "settings.network.lan_unavailable": "Neetworkii Wi-Fi irra hin jiru",
  "settings.network.lan_permission":
    "Hayyamni neetworkii naannoo Airhop cufaa dha",
  "settings.network.lan_unsupported": "Meeshaa kana irratti hin argamu",
  "settings.network.lan_foreground":
    "Yeroo Airhop duuba keessa jiru ni dhaabbata. Bluetooth hojii itti fufa.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Geejjiba suuraa fi faayilii saffisaa, bilbiloota lama sirna tokko irra jiran gidduutti. Haala lamaaniinuu Bluetooth waan hunda ni geessa.",
  "settings.network.wifi_unstable":
    "Dhaabbate. Wi-Fi bilbila kanaa irra deddeebiin jeeqaa ture. Irra deebi'ii yaaluuf cufiitii deebisii bani.",
  "settings.network.wifi_pair": "Walitti hidhuu",
  "settings.network.wifi_paired": "Meeshaalee walitti hidhaman",
  "settings.network.wifi_pair_find": "Meeshaa barbaadi",
  "settings.network.wifi_pair_find_desc":
    "iPhone dhiyoo of agarsiisaa jiru barbaadi. Bilbiloonni lamaanuu iOS 26 ykn isaa ol barbaadu.",
  "settings.network.wifi_pair_show": "iPhone kana agarsiisi",
  "settings.network.wifi_pair_show_desc":
    "iPhone dhiyoo akka kana argatu hayyami. Yeroo tokkotti, tokko keessan barbaada, kaan immoo of agarsiisa.",
  "settings.network.wifi_pair_find_action": "iPhone dhiyoo filadhu",
  "settings.network.wifi_pair_show_action": "iPhone kana akka argamu godhi",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware amma hin argamu",
  "settings.network.wifi_pair_forget":
    "Walitti hidhamiinsa appii Qindaa'inaa keessatti baasi",
  "settings.network.bitchat": "Walsimannaa bitchat",
  "settings.network.bitchat_desc":
    "Mesh BLE kan bitchat waliin tokko, guutummaatti waliin hojjeta. Kun yeroo hunda banaa dha, cufamuus hin danda'u.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Duuba keessatti hojjechiisi",
  "settings.conn.background_desc":
    "Yeroo Airhop cufamu mesh hojii irra tursiisi",
  "settings.conn.background_on_title": "Mesh hojii irra tursiiftaa?",
  "settings.conn.background_on_body":
    "Airhop yeroo cufamuyyuu dabarsuu fi fudhachuu itti fufa, kanaafuu yeroo ati hin jirretti ergaawwan ni ga'u. Yeroo kana Android beeksisa itti fufaa agarsiisa.",
  "settings.conn.background_off_title": "Yeroo Airhop cufamu mesh dhaabdaa?",
  "settings.conn.background_off_body":
    "Ergaawwan kan ga'an yeroo Airhop banaa ta'e qofa, bilbilli kunis namoota dhiyoof dabarsuu dhaaba. Beeksisni itti fufaa ni bada.",
  "settings.conn.autostart": "Ofumaan jalqabi",
  "settings.conn.autostart_desc":
    "Erga bilbilli kee irra deebi'ee ka'ee booda mesh irra deebi'ii jalqabi",
  "settings.conn.autostart_on_title":
    "Irra deebi'ee ka'uu booda Airhop jalqabsiiftaa?",
  "settings.conn.autostart_on_body":
    "Yeroo itti aanu bilbilli kee irra deebi'ee ka'u, Airhop ofumaan jalqabee mesh irratti deebi'ee makama, hanga kana godhutti beeksisa tokko malee. Oomishtoonni bilbilaa tokko tokko yoo ati qindaa'ina baatirii isaanii keessattis hin hayyamne kana ni dhorku.",
  "settings.conn.autostart_off_title":
    "Irra deebi'ee ka'uu booda jalqabuu dhaabdaa?",
  "settings.conn.autostart_off_body":
    "Erga bilbilli kee irra deebi'ee ka'ee booda, Airhop hanga ati ofii keetii banattutti cufaa ta'ee tura.",
  "settings.conn.live_voice": "Sagalee battalaa",
  "settings.conn.live_voice_desc":
    "Akka raadiyoo harkaa (walkie-talkie) namoota dhiyoo waliin dubbadhu",
  "settings.conn.live_voice_on_title": "Sagalee battalaa bantaa?",
  "settings.conn.live_voice_on_body":
    "Maayikiroofoonii qabachuun sagalee kee yeroo dubbattu nama daangaa Bluetooth keessa jiru hundaaf erga, sagaleen isaaniis bilbila kee irratti dhaga'ama. Yeroo gad dhiiftu, sagaleen sun akka ergaa sagaleettis ni ergama.",
  "settings.conn.live_voice_off_title": "Sagalee battalaa cuftaa?",
  "settings.conn.live_voice_off_body":
    "Kana booda battalumatti dubbachuu hin dandeessu, sagaleen battalaa namoota biroo irraa dhufus hin dhaga'amu. Garuu akka ergaa sagaleetti ni ga'a.",
  "settings.conn.live_video": "Viidiyoo tamsaasaa",
  "settings.conn.live_video_desc":
    "Kaameraa kee namoota dhiyootti tamsaasi, kan isaaniis ilaali",
  "settings.conn.live_video_on_title": "Viidiyoo tamsaasaa bantaa?",
  "settings.conn.live_video_on_body":
    "Kaameraa irraa namoota daangaa Bluetooth keessa jiraniif tamsaasuu dandeessa, tamsaasni isaaniis haasawwan kee keessatti mul'ata, bilbila kana irrattis ni waraabama.",
  "settings.conn.live_video_off_title": "Viidiyoo tamsaasaa cuftaa?",
  "settings.conn.live_video_off_body":
    "Kana booda tamsaasuu hin dandeessu, tamsaasni namoota biroo hin mul'atu, hin waraabamus. Tamsaasni gabaabaan garuu akka viidiyoo idileetti ni ga'a.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Karaa Tor",
  "settings.conn.tor_desc": "Iccitii dabalataaf daataa Nostr karaa Tor ergi",
  "settings.conn.tor_on_title": "Daataa Nostr karaa Tor ergitaa?",
  "settings.conn.tor_on_body":
    "Riileeyiiwwan Nostr teessoo IP kee arguu dhaabu. Hidhachuun yeroo dheeraa fudhata, ergaawwanis suuta ga'u. Bluetooth hin tuqamu.",
  "settings.conn.tor_off_title": "Karaa Tor cuftaa?",
  "settings.conn.tor_off_body":
    "Daataan Nostr gara hidhata kee idileetti deebi'a, kanaafuu riileeyiiwwan teessoo IP kee irra deebi'anii argu. Haala lamaaniinuu Bluetooth hin tuqamu.",
  "settings.conn.tor_unavailable":
    "Karaan Tor vershinii kana keessatti hin argamu.",
  "settings.conn.tor_timeout":
    "Tor ammayyuu hin hidhanne. Banaa ta'ee yaaluu itti fufa; fuulli Mesh yeroo inni hojii jalqabu, ykn yoo neetworkiin kun isa dhorkaa jiraate si beeksisa.",
  "settings.conn.tor_failed":
    "Tor jalqabsiisuun hin danda'amne. Yeroo muraasa booda irra deebi'ii yaali.",
  "settings.conn.tor_bad_bridges":
    "Tor sararoota riqichaa kana fayyadamuu hin dandeenye. Isaan ilaali, ykn hidhata biraa filadhu.",
  "settings.conn.tor_port_busy":
    "Appiin biraa poortii Tor barbaadu fayyadamaa jira, yeroo baay'ee appii biraa Tor hojjechiisu. Isa cufi, achiis irra deebi'ii yaali.",
  "settings.tor.status": "Haala Tor",
  "settings.tor.connection": "Hidhata",
  "settings.tor.mode_off": "Kallattii",
  "settings.tor.mode_off_desc":
    "Kallattiin Tor waliin hidhata. Hunda caalaa saffisaa dha, garuu namni neetworkii kana hordofu kamiyyuu akka ati Tor fayyadamtu arguu danda'a.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Tor fayyadamuu kee dhoksa, bakka riqichoonni dhorkamanittis hojii itti fufa. Hidhachuuf hunda caalaa suuta dha.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Tor fayyadamuu kee dhoksa. Snowflake caalaa saffisaa dha, garuu riqichoonni kun uummataaf banaa dha, neetworkiiwwan tokko tokko immoo isaan dhorku.",
  "settings.tor.mode_custom": "Riqichoota mataa kee",
  "settings.tor.mode_custom_desc":
    "Sararoota riqichaa obfs4 ykn WebTunnel bridges.torproject.org irraa fayyadami. Yeroo kanneen biroo hin milkoofne kana yaali.",
  "settings.tor.custom_placeholder":
    "Sarara tokkotti sarara riqichaa tokko maxxansi",
  "settings.tor.custom_apply_hint": "Hidhachuuf saanduqa alatti tuqi.",
  "settings.tor.custom_empty":
    "Dura yoo xiqqaate sarara riqichaa tokko dabali.",
  "settings.tor.recovered":
    "Yeroo darbe Tor jalqabuu hin xumurre, kanaafuu daataan interneetii dhaabbateera. Irra deebi'ii yaali, ykn Tor malee interneetii fayyadamuuf Tor cufi.",
  "settings.tor.retry": "Irra deebi'ii yaali",
  "settings.conn.mint_clearnet":
    "Daataa warshaa maallaqaa karaa interneetii idilee hayyami",
  "settings.conn.mint_clearnet_desc":
    "iOS irratti Tor kan uwwisu Nostr qofa. Gaaffiiwwan warshaa maallaqaa dhorkuuf cufaa dhiisi; ecash karaa mesh haala lamaaniinuu hojii itti fufa.",
  "settings.conn.gateway": "Karra interneetii",
  "settings.conn.gateway_desc":
    "Bilbila dhiyoo interneetii hin qabneef hidhata kee ergisi, akka inni chaanaaliiwwan iddoo ga'uu danda'uuf",
  "settings.conn.gateway_on_title": "Karra interneetii bantaa?",
  "settings.conn.gateway_on_body":
    "Bilbiloonni dhiyoo hidhata mataa isaanii hin qabne ergaawwan chaanaalii iddoo karaa hidhata keetii ni ergu, ni fudhatus. Daataa mobaayilii fi baatirii kee fayyadama. Ergaawwan sun barreeffamoota uummataa kan barreessitoota isaaniitiin mallatteeffamanii dha, kanaafuu waan karaa kee darbu dubbisuu ni dandeessa malee jijjiiruu hin dandeessu.",
  "settings.conn.gateway_off_title": "Karra interneetii cuftaa?",
  "settings.conn.gateway_off_body":
    "Bilbiloonni dhiyoo interneetii hin qabne karaa hidhata keetii chaanaaliiwwan iddoo ga'uu dhaabu. Ergaawwan kee hin tuqaman.",
  "settings.conn.bridge": "Riqicha mesh",
  "settings.conn.bridge_desc":
    "Haasawa uummataa #bluetooth naannoo kanaa, karaa interneetii, garee namoota Bluetooth biraa kan daangaa ala jiru waliin walitti hidhi",
  "settings.conn.bridge_on_title": "Riqicha mesh bantaa?",
  "settings.conn.bridge_on_body":
    "Ergaawwan uummataa #bluetooth kee karaa interneetii ollaa kee keessatti ni ergamu, akka namoonni daangaa Bluetooth ala jiran dubbisuu danda'aniif. Bilbilli kee ergaawwan riqichaan dhufan kan bilbiloota dhiyoo daataa keetiin ni geessa. Ergaawwan dhuunfaa gonkumaa riqichaan hin darban, “Dhiyoo qofa” immoo ergaa kamiyyuu naannoo keessatti hambisa.",
  "settings.conn.bridge_off_title": "Riqicha mesh cuftaa?",
  "settings.conn.bridge_off_body":
    "Ergaawwan uummataa #bluetooth kee irra deebi'anii daangaa Bluetooth keessatti hafu, bilbilli kees ergaawwan riqichaan dhufan namoota biroof geessuu dhaaba.",
  "settings.conn.bridge_needs_location": "Riqichi mesh iddoo barbaada",
  "settings.conn.bridge_needs_location_desc":
    "Ollaa kee iddoo kee irraa argata. Riqicha jalqabuuf iddoof hayyami.",
  "settings.conn.grant_location": "Hayyama iddoo kenni",
  "settings.conn.grant_short": "Hayyami",
  "settings.conn.internet_off": "Interneetiin cufaa dha",
  "settings.conn.internet_off_desc":
    "Tor, riqichi fi karri hundi interneetii fayyadamu. Isaan fayyadamuuf, “Neetworkii fi riileeyiiwwan” jalatti “Karaa interneetii” bani.",
  "settings.conn.turn_on": "Bani",
  "settings.conn.turn_off": "Cufi",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Daataa mesh",
  "settings.storage.storage_usage": "Itti fayyadama kuusaa",
  "settings.storage.storage_usage_desc":
    "Ergaawwan, ecash fi dabalatawwan kuusaa yeroo keessa jiran",
  "settings.storage.session_usage":
    "Marsaa kana · {sent} ergame, {received} fudhatame",
  "settings.storage.cache": "Kuusaa yeroo",
  "settings.storage.cache_desc": "Dabalatawwan {size}",
  "settings.storage.clear_cache": "Kuusaa yeroo dabalataa qulqulleessi",
  "settings.storage.clear": "Qulqulleessi",
  "settings.storage.clear_title": "Miidiyaa kuusaa yeroo qulqulleessitaa?",
  "settings.storage.clear_body":
    "Suuraawwan, viidiyoowwan, ergaawwan sagalee fi faayiliiwwan, kan ergamanis kan fudhatamanis, meeshaa kana irraa ni baafamu. Deebisanii buufamuu hin danda'an: iddoon isaan turan kana ni ibsa, nama erges akka irra deebi'ee ergu gaafachuu dandeessa. Ergaawwanii fi boorsaan hin tuqaman.",
  "settings.storage.cleared": "Kuusaan yeroo qulqulleeffame",
  "settings.storage.freed": "Bakki {size} bilisa ta'e.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Meeshaalee dhiyoo argata, ergaawwan isaan gidduutti dabarsa. Kana malee mesh hojjechuu hin danda'u.",
  "settings.permissions.location": "Iddoo",
  "settings.permissions.location_desc":
    "Chaanaaliiwwan iddoo dhiyoo bana. Kana malee chaanaaliiwwan sun cufaa ta'anii turu, mesh Bluetooth immoo akkuma idilee itti fufa.",
  "settings.permissions.notifications": "Beeksisoota",
  "settings.permissions.notifications_desc":
    "Yeroo Airhop iskiriinii irra hin jirretti beeksisa ergaawwan haaraa fudhadhu. Kana malee, isaan kan argitu yeroo Airhop banattu qofa.",
  "settings.permissions.camera": "Kaameraa",
  "settings.permissions.camera_desc":
    "Koodii QR sakatta'i, suuraa ykn viidiyoo ergamu kaasi. Kana malees, miidiyaa kuusaa suuraa kee irraa qooduu ni dandeessa.",
  "settings.permissions.photos": "Suuraawwan",
  "settings.permissions.photos_desc":
    "Suuraawwan kuusaa suuraa kee irraa ergi, miidiyaa fudhatame olkaa'i. Kana malees, kaameraan suuraa haaraa kaaftee erguu ni dandeessa.",
  "settings.permissions.microphone": "Maayikiroofoonii",
  "settings.permissions.microphone_desc":
    "Ergaa sagalee waraabii ergi, ykn sagalee battalaa fayyadami. Kana malee, ergaan sagalee fi sagaleen battalaa hin hojjetan.",
  "settings.permissions.allow": "Hayyama kana kenni",
  "settings.permissions.open_settings":
    "Hayyama kana jijjiiruuf qindaa'ina sirnaa bani",
  "settings.permissions.system": "Sirna",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Hidhata Bluetooth",
  "settings.diag.ble_links_desc":
    "Meeshaalee bilbilli kun kallattiin itti hidhame",
  "settings.diag.lan": "Neetworkii naannoo",
  "settings.diag.lan_desc": "Bilbiloota neetworkii Wi-Fi tokko irra jiran",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Bilbila irraa bilbilatti, ruutarii malee",
  "settings.diag.wifi_active": "Hojii irra",
  "settings.diag.wifi_unsupported": "Meeshaa kana irratti hin deeggaramu",
  "settings.diag.wifi_permission": "Hayyamaan dhorkame",
  "settings.diag.wifi_unavailable": "Amma hin argamu",
  "settings.diag.wifi_unpaired": "Wanti walitti hidhame hin jiru",
  "settings.diag.wifi_unknown": "Raadiyoo eegaa jira",
  "settings.diag.relays": "Riileeyiiwwan Nostr",
  "settings.diag.relays_desc":
    "Chaanaaliiwwan iddoo fi ga'iinsa interneetiif fayyadama",
  "settings.diag.connected": "Hidhame",
  "settings.diag.disconnected": "Hin hidhamne",
  "settings.diag.peer_direct": "Hidhata kallattii",
  "settings.diag.peer_relayed": "Karaa meeshaa biraa dhaga'ame",
  "settings.diag.peer_relay_direct": "Meeshaa dabarsaa · Hidhata kallattii",
  "settings.diag.peer_relay_relayed":
    "Meeshaa dabarsaa · Karaa meeshaa biraa dhaga'ame",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Safara siginaalaa hin jiru",
  "settings.diag.no_peers": "Namni daangaa keessa hin jiru",
  "settings.diag.gcs_size": "Guddina calleessaa",
  "settings.diag.gcs_size_desc":
    "Calleessaa walsimsiisaa isa guddaa raadiyoon ergame",
  "settings.diag.fpr": "Hamma dogoggora calleessaa",
  "settings.diag.fpr_desc":
    "Calleessaan paakeetii hin qabne akka qabnutti hammam akka himu",
  "settings.diag.footnote":
    "Asitti wanti jijjiiramu hin jiru. Gatiiwwan kun akka Airhop bitchat waliin walsimee turuuf murtaa'aniiru.",
  "settings.diag.share": "Odeeffannoo teeknikaa qoodi",
  "settings.diag.share_desc":
    "Odeeffannoo karaalee hidhataa fi qindaa'inaa, gabaasa rakkootiif. Ergaawwan, maqaaleen fi furtuuwwan hin dabalaman.",
  "settings.diag.share_fallback":
    "Qooduu banuun hin danda'amne. Qooda kanaa gabaasni garagalchame.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Bifa {value} godhi",
  "settings.theme.light": "Ifaa",
  "settings.theme.light_desc": "Yeroo hunda haalluu ifaa fayyadami",
  "settings.theme.dark": "Dukkana",
  "settings.theme.dark_desc": "Yeroo hunda haalluu dukkanaa fayyadami",
  "settings.language.en": "Afaan Ingilizii",
  "settings.language.am": "Afaan Amaaraa",
  "settings.language.ar": "Arabiffaa",
  "settings.language.as": "Afaan Asaamii",
  "settings.language.bn": "Afaan Bengaalii",
  "settings.language.my": "Burmeesee",
  "settings.language.zh_hans": "Afaan Chaayinaa (Salphifame)",
  "settings.language.zh_hant": "Afaan Chaayinaa (Durii)",
  "settings.language.nl": "Afaan Dachii",
  "settings.language.fil": "Afaan Filippinii",
  "settings.language.fr": "Afaan Faransaayii",
  "settings.language.ka": "Afaan Joorjiyaa",
  "settings.language.de": "Afaan Jarmanii",
  "settings.language.el": "Afaan Giriikii",
  "settings.language.gu": "Afaan Gujaraatii",
  "settings.language.ht": "Afaan Kiriyoolii Haayitii",
  "settings.language.ha": "Hawusaa",
  "settings.language.hi": "Afaan Hindii",
  "settings.language.id": "Afaan Indoneziya",
  "settings.language.it": "Afaan Xaaliyaani",
  "settings.language.ja": "Afaan Japanii",
  "settings.language.kn": "Afaan Kannadaa",
  "settings.language.km": "Afaan Kimeer",
  "settings.language.ko": "Afaan Korea",
  "settings.language.ku": "Afaan Kurdii (Kurmanji)",
  "settings.language.ckb": "Afaan Kurdii (Sorani)",
  "settings.language.lo": "Afaan Laawoo",
  "settings.language.mg": "Afaan Malagaasii",
  "settings.language.ms": "Malaayiffaa",
  "settings.language.ml": "Afaan Malayaalamii",
  "settings.language.mr": "Afaan Maraatii",
  "settings.language.ne": "Afaan Nepalii",
  "settings.language.or": "Afaan Odiyaa",
  "settings.language.om": "Afaan Oromoo",
  "settings.language.ps": "Afaan Pashtoo",
  "settings.language.fa": "Afaan Persia",
  "settings.language.pl": "Afaan Polandii",
  "settings.language.pt_br": "Afaan Portugali (Biraazil)",
  "settings.language.pt_pt": "Afaan Portugali (Poorchugaal)",
  "settings.language.pa": "Afaan Punjabii",
  "settings.language.ru": "Afaan Rushiyaa",
  "settings.language.si": "Afaan Sinhaalaa",
  "settings.language.so": "Afaan Somaalii",
  "settings.language.es": "Afaan Ispeen",
  "settings.language.sw": "Suwahilii",
  "settings.language.sv": "Afaan Suwidiin",
  "settings.language.ta": "Afaan Tamilii",
  "settings.language.te": "Afaan Teluguu",
  "settings.language.th": "Afaan Tayii",
  "settings.language.ti": "Afaan Tigiree",
  "settings.language.tr": "Afaan Turkii",
  "settings.language.uk": "Afaan Ukreenii",
  "settings.language.ur": "Afaan Urdu",
  "settings.language.vi": "Afaan Veetinam",
  "settings.language.pseudo": "Afaan yaalii",
  "settings.language.soon": "Dhiyootti dhufa",
  "settings.language.soon_a11y": "{value}, dhiyootti dhufa",
  "settings.language.set_a11y": "Afaan {value} godhi",
  "settings.language.pending": "Yeroo itti aanu banamu",
  "settings.language.pending_a11y":
    "{value}, yeroo itti aanu Airhop banattu hojii irra oola",
  "settings.language.phone": "Afaan bilbilaa",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Amma irra deebi'ii bani",
  "settings.language.rtl_title": "Xumuruuf Airhop irra deebi'ii bani",
  "settings.language.rtl_body":
    "Gara {value} jijjiiruun kallattii dubbisaa jijjiira, Airhop immoo kallattii jijjiiruu kan danda'u yeroo jalqabu qofa. Jijjiirraa xumuruuf cufiitii irra deebi'ii bani. Wanti badu hin jiru, mesh kees hanga kana gootutti hidhamee tura.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Sarara irra",
  "settings.status.online_desc": "Ni argama, of beeksisaa fi sakatta'aa jira",
  "settings.status.away": "Hin jiru",
  "settings.status.away_desc":
    "Mesh dhaabbateera, hin sakatta'u, of hin beeksisu",
  "settings.status.invisible": "Dhokataa",
  "settings.status.invisible_desc":
    "Karaa Bluetooth of hin beeksisu, garuu bilbiloonni karaa Bluetooth ykn Wi-Fi waliin hidhatan ammayyuu si argu",
  "settings.status.title": "Haala",
  "settings.status.set_a11y": "Haala {value} godhi",
  "settings.status.edit": "Haala gulaali",
  "settings.status.desc": "Mesh irratti hammam akka mul'attu filadhu.",
  "settings.transfer.identity": "Eenyummaa fi furtuuwwan",
  "settings.transfer.identity_desc":
    "ID mesh kee, maqaa fayyadamaa fi qunnamtiiwwan",
  "settings.transfer.chats": "Haasawwanii fi seenaa",
  "settings.transfer.chats_desc":
    "Haasawwan, gareewwan fi chaanaaliiwwan ati itti makamte",
  "settings.transfer.chats_without":
    "Iddoowwan haasawaa fi gareewwan kee, ergaawwan isaanii malee",
  "settings.transfer.wallet": "Haftee boorsaa",
  "settings.transfer.wallet_desc": "Ecash fi seenaa kaffaltii",
  "settings.transfer.title": "Gara bilbila haaraatti ce'uu",
  "settings.transfer.desc":
    "Eenyummaa, haasawwanii fi boorsaa kee gara meeshaa biraatti geessi",
  "settings.transfer.intro":
    "Bilbila haaraa irratti Airhop banii “Bilbila biraa irraa ce'i” filadhu. Bilbiloonni lamaanuu Wi-Fi tokko ykn hotspot barbaadu, interneetii miti.",
  "settings.transfer.erase_note":
    "Erga bilbilli haaraan waan hunda argatee booda, bilbilli kun ni balleeffama. Suuraawwanii fi faayiliiwwan hin ce'an.",
  "settings.transfer.auth_prompt":
    "Eenyummaa kee ce'isuuf ati ta'uu kee raggaasisi",
  "settings.transfer.scan_title":
    "Koodii bilbila haaraa kee irra jiru sakatta'i",
  "settings.transfer.aim":
    "Kaameraa gara koodii bilbila haaraa kee irra jiruutti qajeelchi",
  "settings.transfer.wrong_code":
    "Kun koodii qunnamtii ti. Koodii bilbila haaraa kee irra jiru sakatta'i.",
  "settings.transfer.camera_off_body":
    "Koodii bilbila haaraa kee irra jiru sakatta'uuf, Qindaa'ina keessatti kaameraaf hayyami.",
  "settings.transfer.confirm_title": "Gara bilbila kanaatti ce'istaa?",
  "settings.transfer.verify_body":
    "Bilbilli haaraan kee jechoota kanneenuma agarsiisuu qaba. Wanti asii jiru hundi gara isaatti ce'a, achiis bilbilli kun ni balleeffama.",
  "settings.transfer.confirm_cta": "Ce'isi",
  "settings.transfer.waiting_confirm": "Bilbila haaraa kee irratti raggaasisi",
  "settings.transfer.connecting": "Bilbila haaraa kee waliin hidhachaa jira",
  "settings.transfer.connecting_hint":
    "Yoo bilbilli kun neetworkii naannoo kee irratti meeshaalee barbaaduuf hayyama gaafate, hayyami.",
  "settings.transfer.sending": "Ce'isaa jira, {percent}%",
  "settings.transfer.keep_open":
    "Hanga kun xumuramutti bilbiloota lamaanuu banaa tursiisi.",
  "settings.transfer.finishing": "Bilbila haaraa kee irratti xumuramaa jira",
  "settings.transfer.erasing": "Bilbila kana balleessaa jira",
  "settings.transfer.done_title": "Ce'ifame",
  "settings.transfer.done_body":
    "Eenyummaan kee amma bilbila haaraa kee irra jira, bilbilli kunis balleeffameera.",
  "settings.transfer.failed_title": "Ce'iinsi hin xumuramne",
  "settings.transfer.failed_unreachable":
    "Bilbila haaraa kee ga'uun hin danda'amne. Bilbiloota lamaanuu Wi-Fi tokko irratti hidhi, ykn tokko irratti hotspot banii isa kaan irraa itti hidhi.",
  "settings.transfer.failed_permission":
    "Airhop bilbila haaraa kee ga'uuf hayyama neetworkii naannoo barbaada. Qindaa'ina keessatti hayyami, achiis irra deebi'ii yaali.",
  "settings.transfer.failed_wrong_phone":
    "Bilbilli deebii kenne kan koodii isaa sakatta'te miti.",
  "settings.transfer.failed_incompatible":
    "Bilbilli haaraan kee vershinii Airhop duraanii fayyadama. Haaromsi, achiis irra deebi'ii yaali.",
  "settings.transfer.failed_canceled":
    "Ce'iinsi bilbila haaraa kee irratti dhiifame.",
  "settings.transfer.failed_storage":
    "Bilbilli haaraan kee waan hunda olkaa'uu hin dandeenye.",
  "settings.transfer.failed_interrupted":
    "Osoo wanti hundi hin ergamin hidhanni cite.",
  "settings.transfer.unchanged":
    "Wanti ce'e hin jiru, bilbilli kunis akkuma duraa hojjeta.",
  "settings.transfer.unconfirmed_title": "Ce'iinsi xumurameeraa?",
  "settings.transfer.unconfirmed_body":
    "Bilbilli haaraan kee osoo hin raggaasisin, bilbilli kun isa waliin hidhata dhabe. Yoo bilbilli haaraan kee maqaa kee agarsiise, bilbila kana balleessi. Yoo hin agarsiisin, bilbila kana fayyadamuu itti fufii irra deebi'ii yaali.",
  "settings.transfer.erase_cta": "Bilbila kana balleessi",
  "settings.transfer.keep_cta": "Bilbila kana fayyadamuu itti fufi",
  "settings.qr.permission_label": "Hayyama suuraa",
  "settings.qr.permission_purpose": "koodii QR kee olkaa'uuf",
  "settings.qr.saved": "Olkaa'ame",
  "settings.qr.saved_body": "Koodiin QR kuusaa suuraa keetti olkaa'ame.",
  "settings.qr.save_failed": "Olkaa'uun hin danda'amne",
  "settings.qr.save_failed_body":
    "Koodiin QR olkaa'amuu hin dandeenye. Irra deebi'ii yaali.",
  "settings.qr.share_message": "Airhop irratti na dabali",
  "settings.qr.share_body":
    "Airhop irratti na dabali — ergaa mesh dhuunfaa, interneetii malee hojjetu.",
  "settings.qr.show_short": "QR agarsiisi",
  "settings.qr.title": "Koodii QR kee",
  "settings.qr.note":
    "Kun furtuuwwan uummataa kee of keessaa qaba, kunneen namoonni biroo bakka kamiyyuu irraa ergaa akka siif ergan dandeessisu. Namoota amantu qofaaf qoodi. Yoo eenyummaa kee balleessite malee hin jijjiiramu.",
  "settings.qr.code_label": "Koodii qunnamtii",
  "settings.qr.copy_code": "Koodii qunnamtii garagalchi",
  "settings.qr.share": "Koodii QR qoodi",
  "settings.qr.share_short": "QR qoodi",
  "settings.qr.download": "Koodii QR buusi",
  "settings.qr.download_short": "QR buusi",
  "settings.qr.show": "Koodii QR agarsiisi",
  "settings.wipe.trigger": "Balleessa hatattamaa jalqabi",
  "settings.wipe.trigger_desc":
    "Osoo hin raggaasisin battalumatti balleessuuf al sadii tuqi",
  "settings.wipe.title": "Balleessa hatattamaa",
  "settings.wipe.now": "Amma balleessi",
  "settings.wipe.desc":
    "Furtuuwwan, ergaawwan fi ecash hunda battalumatti balleessi",
  "settings.wipe.body":
    "Kun furtuuwwan, ergaawwan fi ecash kee hunda battalumatti balleessa. Kana deebisuun hin danda'amu. Suuraawwan kuusaa suuraa keetti olkaa'atte achuma turu.",
  "settings.wipe.in_progress": "Balleessaa jira",
  "settings.wipe.in_progress_body":
    "Furtuuwwan, ergaawwan fi faayiliiwwan kee balleessaa jira. Kun sekondii muraasa fudhata, yoo appiin cufames ofumaan xumurama.",
  "settings.wipe.keys_failed": "Furtuuwwan balleessuun hin danda'amne",
  "settings.wipe.keys_failed_body":
    "Ergaawwan, qunnamtiiwwan fi boorsaan kee badaniiru, garuu meeshaan furtuuwwan kee gadi lakkisuu dide. Meeshaa bani, achiis balleessa xumuruuf Airhop irra deebi'ii bani.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Nu qunnami",
  "settings.help.contact_a11y": "Gara {address} imeelii ergi",
  "settings.help.bug": "Rakkoo gabaasi",
  "settings.help.bug_desc": "GitHub irratti rakkoo galmeessi",
  "settings.help.bug_a11y": "GitHub irratti rakkoo gabaasi",
  "settings.help.faq": "Gaaffilee yeroo baay'ee gaafataman",
  "settings.help.faq_desc": "Deebii gaaffilee beekamoo",
  "settings.help.faq_a11y": "Gaaffilee yeroo baay'ee gaafataman bani",
  "settings.help.terms_desc":
    "Airhop akkamitti itti fayyadamuun akka danda'amu",
  "settings.help.terms_a11y": "Haalota tajaajilaa bani",
  "settings.help.privacy_desc": "Waan nuti hin funaanne",
  "settings.help.privacy_a11y": "Imaammata iccitii bani",

  // ---- Settings: support ----
  "settings.support.card": "Kaardii ykn UPI",
  "settings.support.card_desc":
    "Baankii interneetii fi boorsaalee, addunyaa guutuu",
  "settings.support.card_a11y":
    "Kaardii, UPI, baankii interneetii ykn boorsaan deeggari",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Ji'aan ykn al tokko, kaffaltii waltajjii malee",
  "settings.support.sponsors_a11y": "Karaa GitHub Sponsors deeggari",
  "settings.support.note":
    "Airhop yeroo boqonnaa kootti nan ijaara. Invastaroonnis beeksifni daldalaas hin jiran. Yoo siif fayyade, gumaachi kee hojiin misoomaa akka itti fufu baay'ee gargaara. Haala lamaaniinuu amaloonni hundi kaffaltii malee ta'anii turu.",

  // ---- Settings: about and version ----
  "settings.about.version": "Vershinii",
  "settings.about.version_desc": "Vershinii ammaa",
  "settings.about.version_a11y": "Vershinii ilaali, haaromsa barbaadi",
  "settings.about.release_notes": "Yaadannoo vershinii",
  "settings.about.release_notes_desc":
    "Waan haaraa vershinii haaraa keessa jiru",
  "settings.about.release_notes_a11y":
    "Yaadannoo vershinii haaraa GitHub irratti bani",
  "settings.about.source": "Koodii madda",
  "settings.about.source_a11y": "Koodii madda GitHub irratti bani",
  "settings.about.licenses": "Laayisensiiwwan madda banaa",
  "settings.about.open_repo": "Kuusaa koodii {name} bani",
  "settings.about.licenses_desc": "Paakeejiiwwan madda banaa qaama sadaffaa",
  "settings.about.licenses_a11y": "Laayisensiiwwan qaama sadaffaa ilaali",
  "settings.version.codename": "Maqaa koodii",
  "settings.version.check": "Haaromsa barbaadi",
  "settings.version.credit": "{heart} waliin hojjetame, {author} irraa",
  "settings.version.heart_a11y": "jaalala",
  "settings.version.number": "Vershinii {version}",
  "settings.version.released_under":
    "Laayisensii {license} jalatti gadi lakkifame",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} dha, daangaa {cap} ni caala.",
  "transfer.failed.malformed":
    "Dabalanni tokko miidhamee ga'e, banamuu hin dandeenye. Akka irra deebi'anii ergan gaafadhu.",
  "transfer.failed.unsupported_type":
    "Dabalanni tokko ga'e, garuu bifa faayilii isaa appiin kun banuu hin danda'u.",
  "transfer.failed.type_mismatch":
    "Dabalanni tokko didame: qabiyyeen isaa gosa faayilii ofiin jedhe waliin hin walsimu.",
  "transfer.failed.storage":
    "Dabalanni tokko ga'e, garuu olkaa'amuu hin dandeenye. Bakka duwwaa kee ilaali.",
  "transfer.badge.waiting": "Eegaa jira · {name}",
  "transfer.badge.sending": "{name} ergamaa jira",
  "transfer.badge.receiving": "{name} fudhatamaa jira",
  "transfer.kind.photo": "Suuraa",
  "transfer.kind.video": "Viidiyoo",
  "transfer.kind.voice": "Ergaa sagalee",
  "transfer.this.photo": "Suuraan kun",
  "transfer.this.video": "Viidiyoon kun",
  "transfer.this.voice": "Ergaan sagalee kun",
  "transfer.this.file": "Faayiliin kun",
  "transfer.kind.document": "Sanada",
  "transfer.kind.voice_preview": "Ergaa sagalee",
  "transfer.kind.photo_preview": "Suuraa",
  "transfer.kind.video_preview": "Viidiyoo",
  "transfer.kind.document_preview": "Sanada",

  // ---- System notifications ----
  "notif.channel.messages": "Ergaawwan",
  "notif.channel.nearby": "Namoota dhiyoo",
  "notif.channel.nearby_desc":
    "Beeksisa yeroo tokko tokko, yeroo mesh namoota daangaa Bluetooth keessa jiran argatu.",
  "notif.channel.ring": "Akeekkachiisa",
  "notif.channel.ring_desc":
    "Akeekkachiisota qunnamtiiwwan akka si akeekkachiisan hayyamte irraa.",
  "notif.nearby.body": "Amma daangaa Bluetooth keessa jiru. Mesh banuuf tuqi.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Namni tokko",
  "notif.notice_urgent": "Hubachiisa hatattamaa · {content}",
  "notif.notice": "Hubachiisa · {content}",
  "notif.incoming_file": "Faayilii dhufaa jiru",
  "notif.preview.photo": "📷 Suuraa",
  "notif.preview.voice": "🎤 Ergaa sagalee",
  "notif.preview.video": "🎥 Viidiyoo",
  "notif.preview.document": "📄 Sanada",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Ergaa haaraa",
  "notif.hidden.channel": "Sochii haaraa",
  "notif.hidden.mention": "Maqaan kee kaafame",
  "notif.mention.title": "{sender} maqaa kee kaase",
  "notif.ring.hidden": "Akeekkachiisa",
  "notif.ring.title": "{sender} si akeekkachiisaa jira",
  "notif.ring.body": "Ergaawwan kee ilaali",
  "notif.action.reply": "Deebii kenni",
  "notif.action.send": "Ergi",
  "notif.action.mark_read": "Akka dubbifame godhi",
  "notif.reply.failed_title": "Hin ergamne",
  "notif.reply.failed_body":
    "Deebiin kee {chat} keessatti hin ergamne. Irra deebi'ii yaaluuf haasawa bani.",
  "notif.reply.held_title": "Erguuf eegaa jira",
  "notif.reply.held_body":
    "Deebiin kee {chat} keessatti erga Airhop hojii jalqabee booda ni ergama.",
  "notif.reply.cut_title": "Gartokkeen ergame",
  "notif.reply.cut_body":
    "Deebiin kee {chat} keessatti baay'ee dheeraa ture, kanaafuu dhumni isaa hin ergamne.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "daqiiqaa {count} dura",
    other: "daqiiqaa {count} dura",
  },
  "format.hours_ago": {
    one: "sa'aatii {count} dura",
    other: "sa'aatii {count} dura",
  },
  "format.days_ago": {
    one: "guyyaa {count} dura",
    other: "guyyaa {count} dura",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} hin dubbifamne",
    other: "{label}, {count} hin dubbifamne",
  },
  "a11y.new_count": {
    one: "{label}, {count} haaraa",
    other: "{label}, {count} haaraa",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "{count} biroo agarsiisi",
    other: "{count} biroo agarsiisi",
  },
  "chat.channels.show_more_a11y": {
    one: "Chaanaalii durtii {count} biroo agarsiisi",
    other: "Chaanaalii durtii {count} biroo agarsiisi",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} hin dubbifamne",
    other: "{count} hin dubbifamne",
  },
  "chat.presence.active": {
    one: "{count} hojii irra",
    other: "{count} hojii irra",
  },
  "chat.presence.nearby": {
    one: "{count} dhiyoo",
    other: "{count} dhiyoo",
  },
  "chat.presence.members": {
    one: "miseensa {count}",
    other: "miseensa {count}",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Garee dhuunfaa  ·  miseensa {count}",
    other: "Garee dhuunfaa  ·  miseensa {count}",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} hafe",
    other: "{count} hafe",
  },
  "chat.thread.queued_more": {
    one: "Ergaan {count} biraa erguuf eegaa jira",
    other: "Ergaan {count} biraa erguuf eegaa jira",
  },
  "chat.thread.across_bridge": {
    one: "nama {count} gama riqichaa",
    other: "nama {count} gama riqichaa",
  },
  "chat.thread.go_back_unread": {
    one: "Duubatti deebi'i, {count} hin dubbifamne",
    other: "Duubatti deebi'i, {count} hin dubbifamne",
  },
  "chat.thread.notices_new": {
    one: "Hubachiisota chaanaalii kanaa, {count} haaraa",
    other: "Hubachiisota chaanaalii kanaa, {count} haaraa",
  },
  "chat.thread.jump_latest_new": {
    one: "Gara ergaa isa dhumaatti deemi, {count} haaraa",
    other: "Gara ergaa isa dhumaatti deemi, {count} haaraa",
  },
  "chat.board.urgent_many": {
    one: "Hubachiisa hatattamaa haaraa {count} · Hubachiisota bani",
    other: "Hubachiisa hatattamaa haaraa {count} · Hubachiisota bani",
  },
  "chat.select.count": {
    one: "{count} filatame",
    other: "{count} filatame",
  },
  "chat.select.forward": {
    one: "Ergaa {count} gara biraatti ergi",
    other: "Ergaa {count} gara biraatti ergi",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "Miseensa {count} keessaa {reachable} ga'amuu danda'a",
    other: "Miseensa {count} keessaa {reachable} ga'amuu danda'a",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} dubbachaa jira",
    other: "{count} dubbachaa jira",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} dabali",
    other: "{count} dabali",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "sa'aatii {count} keessatti bada",
    other: "sa'aatii {count} keessatti bada",
  },
  "chat.notices.fades_in_days": {
    one: "guyyaa {count} keessatti bada",
    other: "guyyaa {count} keessatti bada",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Tarree kana keessa beeksisa {count} jira. Qulqulleessuun asii qofa baasa, ergaan sun immoo haasawa isaa keessatti akka hin dubbifamneetti tura. “Hunda dubbifame godhi” tuquun lamaanuu qulqulleessa.",
    other:
      "Tarree kana keessa beeksisa {count} jira. Qulqulleessuun isaan asii qofa baasa, ergaawwan sun immoo haasawwan isaanii keessatti akka hin dubbifamneetti turu. “Hunda dubbifame godhi” tuquun lamaanuu qulqulleessa.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Beeksisa {count} qulqulleessi",
    other: "Beeksisa {count} hunda qulqulleessi",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Iddoon haasawaa uummataa nama tokko irraa walitti aansee ergaa {count} qofa agarsiisa, kanaafuu kanneen hafan ni badu. Yeroo tokkotti muraasa ergi.",
    other:
      "Iddoon haasawaa uummataa nama tokko irraa walitti aansee ergaa {count} qofa agarsiisa, kanaafuu kanneen hafan ni badu. Yeroo tokkotti muraasa ergi.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Riqichi mesh banaa dha · nama {count} gama riqichaa",
    other: "Riqichi mesh banaa dha · nama {count} gama riqichaa",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "Namni {count} daangaa keessa jira",
    other: "Namni {count} daangaa keessa jira",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "Tarkaanfii {count} fagoo",
    other: "Tarkaanfii {count} fagoo",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Kaffaltiin tajaajilaa yeroo dhumaaf guyyaa {count} dura ilaalame. Yoo warshaan maallaqaa kun erga sanaa kaffaltii isaa ol kaase, erguun kun xiqqoo caalaa baasii qabaachuu danda'a.",
    other:
      "Kaffaltiin tajaajilaa yeroo dhumaaf guyyaa {count} dura ilaalame. Yoo warshaan maallaqaa kun erga sanaa kaffaltii isaa ol kaase, erguun kun xiqqoo caalaa baasii qabaachuu danda'a.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Hafteen warshaa maallaqaa {count} irratti qoqqoodameera. Gara tokkootti sochoosi.",
    other:
      "Hafteen warshaalee maallaqaa {count} irratti qoqqoodameera. Gara tokkootti sochoosi.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} hin raggaasifamne",
    other: "{count} hin raggaasifamne",
  },
  "wallet.mint.remove_pending": {
    one: "Kaffaltiin {count} {mint} irratti ammallee hin xumuramne. Warshaa maallaqaa baasuun kaffaltii kana gata, waan inni ammallee deebisuu danda'u waliin.",
    other:
      "Kaffaltiin {count} {mint} irratti ammallee hin xumuramne. Warshaa maallaqaa baasuun kaffaltiiwwan kana gata, waan isaan ammallee deebisuu danda'an waliin.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "Guutiinsi {count} kaffaltii eegaa jira. Yeroo appiin banamu hunda irra deebi'ee ilaalama.",
    other:
      "Guutiinsi {count} kaffaltii eegaa jira. Yeroo appiin banamu hunda irra deebi'ee ilaalama.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Qarshiin {count} itti hin fayyadamamne {mints} irraa deebifame.",
    other: "Qarshiin {count} itti hin fayyadamamne {mints} irraa deebifame.",
  },
  "wallet.backup.already_held": {
    one: "Qarshiin {count} argame duraanuu boorsaa kana keessa jira, kanaafuu irra deebi'amee hin lakkaa'amne.",
    other:
      "Qarshiin {count} argame duraanuu boorsaa kana keessa jira, kanaafuu irra deebi'amee hin lakkaa'amne.",
  },
  "wallet.backup.already_spent": {
    one: "Qarshiin {count} argame, garuu duraanuu itti fayyadamameera, kanaafuu wanti siif dabalame hin jiru. Kun idilee dha: qarshiin ati itti fayyadamtee beektu hundi galmee warshaan maallaqaa qabatu keessatti ammallee mul'ata.",
    other:
      "Qarshiin {count} argame, garuu duraanuu itti fayyadamameera, kanaafuu wanti siif dabalame hin jiru. Kun idilee dha: qarshiin ati itti fayyadamtee beektu hundi galmee warshaan maallaqaa qabatu keessatti ammallee mul'ata.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "Qarshiin {count} duraanuu itti fayyadamamee ture, haqameera.",
    other: "Qarshiin {count} duraanuu itti fayyadamamee ture, haqameera.",
  },
  "wallet.activity.show_more": {
    one: "{count} biroo agarsiisi",
    other: "{count} biroo agarsiisi",
  },
  "wallet.activity.show_more_a11y": {
    one: "Kaffaltii {count} biroo agarsiisi",
    other: "Kaffaltii {count} biroo agarsiisi",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "Sekondii {count}",
    other: "Sekondii {count}",
  },
  "settings.general.retention_days": {
    one: "Guyyaa {count}",
    other: "Guyyaa {count}",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max} keessaa {count} dabalame",
    other: "{max} keessaa {count} dabalame",
  },
  "settings.network.relay_limit": {
    one: "Riileeyii {count} dabaluu dandeessa. Kan biraa dabaluuf isa baasi.",
    other:
      "Riileeyii {count} dabaluu dandeessa. Kan biraa dabaluuf tokko baasi.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "Hidhata raadiyoo {count} banaa dha",
    other: "Hidhata raadiyoo {count} banaa dha",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "Geejjiba {count}",
    other: "Geejjiba {count}",
  },
  "transfer.badge.a11y": {
    one: "{label}, dhibbeentaa {count}. Haasawa bani.",
    other: "{label}, dhibbeentaa {count}. Haasawa bani.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Namni tokko dhiyoo jira",
    one: "Namni {count} dhiyoo jira",
    other: "Namni {count} dhiyoo jira",
  },
};

export const om = { strings, plurals };

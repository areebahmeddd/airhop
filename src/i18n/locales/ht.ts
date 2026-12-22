// ht: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Retounen",
  "common.close": "Fèmen",
  "common.cancel": "Anile",
  "common.ok": "Dakò",
  "common.done": "Fini",
  "common.continue": "Kontinye",
  "common.try_again": "Eseye ankò",
  "common.camera_failed": "Kamera a pa t louvri",
  "common.add": "Ajoute",
  "common.remove": "Retire",
  "common.delete": "Efase",
  "common.copy": "Kopye",
  "common.copied": "Li kopye",
  "common.share": "Pataje",
  "common.settings": "Paramèt",
  "common.on": "Limen",
  "common.off": "Etenn",

  // ---- Dates ----
  "format.today": "Jodi a",
  "format.yesterday": "Yè",
  "format.just_now": "kounye a",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Diskisyon",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Bous",
  "nav.tab.profile": "Ou",
  "a11y.tab.new_peers": "{label}, gen yon nouvo moun toupre",
  "nav.notifications": "Notifikasyon",
  "chat.subtab.channels": "Chanèl",
  "chat.subtab.direct": "Dirèk",
  "chat.subtab.dms": "Mesaj dirèk",
  "chat.search.placeholder": "Chèche diskisyon…",
  "chat.search.a11y": "Chèche diskisyon ak mesaj",
  "chat.search.close": "Fèmen rechèch la",
  "chat.search.clear": "Efase rechèch la",
  "chat.filter.a11y": "Filtre diskisyon yo",
  "chat.filter.all": "Tout",
  "chat.filter.unread": "Pa li",
  "chat.filter.groups": "Gwoup",
  "chat.filter.verified": "Verifye",
  "chat.filter.nearby": "Toupre",
  "chat.filter.private": "Prive",
  "chat.filter.none": "Pa gen diskisyon ki koresponn ak filtè sa a",
  "mesh.view.radar": "Vi rada",
  "mesh.view.list": "Vi lis",
  "mesh.view.radar_short": "Rada",
  "mesh.view.list_short": "Lis",

  // ---- Legal document names ----
  "legal.last_updated": "Dènye mizajou: {date}",
  "legal.terms": "Kondisyon itilizasyon",
  "legal.privacy": "Politik vi prive",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Kominikasyon prive sou mesh",
  "onboarding.welcome.cta": "Kòmanse",
  "onboarding.welcome.cta_hint": "Aksepte kondisyon ki anba yo pou w kontinye",
  "onboarding.welcome.consent_a11y":
    "Aksepte Kondisyon itilizasyon ak Politik vi prive",
  "onboarding.welcome.open_terms": "Louvri Kondisyon itilizasyon",
  "onboarding.welcome.open_privacy": "Louvri Politik vi prive",
  "onboarding.welcome.consent":
    "Lè ou peze {cta}, ou aksepte {terms} ak {privacy}.",
  "onboarding.welcome.transfer": "Transfere depi yon lòt telefòn",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Ap kreye idantite ou",
  "onboarding.identity.body":
    "Ap kreye kle kriptografik ou yo sou aparèy sa a.\nPa gen anyen ki ale okenn kote.",
  "onboarding.identity.failed_heading": "Pa t ka kreye kle ou yo",
  "onboarding.identity.failed_body":
    "Aparèy sa a pa t kite Airhop konsève yo an sekirite. Eseye ankò, oswa rekòmanse telefòn ou epi relouvri Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Etap: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "Ap kreye pè kle estatik X25519",
  "onboarding.identity.step.ed25519": "Ap kreye pè kle siyati Ed25519",
  "onboarding.identity.step.keychain":
    "Ap konsève kle yo nan kofrefò sistèm nan",
  "onboarding.identity.step.peer_id": "Ap kalkile ID mesh la",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Non ou sou mesh la",
  "onboarding.username.peer_id": "ID mesh",
  "onboarding.username.card_full_a11y":
    "Non ou sou mesh la se {username}. ID mesh {peerID}. Algoritm: {algorithm}. Memwa: {storage}. Kont obligatwa: {account}.",
  "onboarding.username.explanation":
    "Non itilizatè sa a soti nan kle piblik ou dapre yon kalkil ki toujou bay menm rezilta. Li menm jan sou chak aparèy ki wè ID mesh ou.",
  "onboarding.username.cta": "Antre nan Airhop",
  "onboarding.username.prop.algorithm": "Algoritm",
  "onboarding.username.prop.storage": "Memwa",
  "onboarding.username.prop.storage_value": "Kofrefò sistèm nan sèlman",
  "onboarding.username.prop.account": "Kont obligatwa",
  "onboarding.username.prop.account_value": "Okenn",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Transfè depi yon lòt telefòn",
  "onboarding.transfer.preparing": "Ap prepare",
  "onboarding.transfer.scan_heading": "Eskane kòd sa a ak ansyen telefòn ou",
  "onboarding.transfer.step_open": "Louvri Airhop sou ansyen telefòn ou",
  "onboarding.transfer.step_go": "Ale nan {tab}, apre sa {row}",
  "onboarding.transfer.step_scan": "Vize kòd sa a avè l",
  "onboarding.transfer.network_note":
    "Toude telefòn yo bezwen menm Wi-Fi oswa yon hotspot. Anyen pa pase sou entènèt.",
  "onboarding.transfer.qr_a11y":
    "Kòd transfè. Eskane l ak Airhop sou ansyen telefòn ou.",
  "onboarding.transfer.offline_title": "Konekte ak Wi-Fi",
  "onboarding.transfer.offline_body":
    "Mete toude telefòn yo sou menm Wi-Fi, oswa limen hotspot la sou youn epi konekte lòt la ladan l. Pa bezwen entènèt.",
  "onboarding.transfer.incoming": "Ap transfere {name}",
  "onboarding.transfer.confirm_title": "Gade ansyen telefòn ou",
  "onboarding.transfer.confirm_body":
    "Ansyen telefòn ou ta dwe montre menm mo sa yo. Si li montre lòt mo, oswa li pa montre anyen, anile.",
  "onboarding.transfer.confirm_cta": "Se menm yo",
  "onboarding.transfer.waiting_old": "Peze {action} sou ansyen telefòn ou",
  "onboarding.transfer.receiving": "Ap resevwa {percent}%",
  "onboarding.transfer.saving": "Ap anrejistre sou telefòn sa a",
  "onboarding.transfer.releasing": "Ap fini sou ansyen telefòn ou",
  "onboarding.transfer.keep_open":
    "Kite toude telefòn yo louvri jiskaske sa fini.",
  "onboarding.transfer.check_title": "Gade ansyen telefòn ou",
  "onboarding.transfer.check_body":
    "Tout bagay sou telefòn sa a kounye a. Anvan ou kontinye, asire w ansyen telefòn ou di li efase, oswa chwazi “Efase telefòn sa a” sou li.",
  "onboarding.transfer.failed_title": "Transfè a pa fini",
  "onboarding.transfer.failed_canceled":
    "Transfè a te anile sou ansyen telefòn ou. Anyen pa t anrejistre isit la.",
  "onboarding.transfer.failed_interrupted":
    "Koneksyon an koupe. Anyen pa t anrejistre isit la.",
  "onboarding.transfer.failed_storage":
    "Telefòn sa a pa t ka anrejistre sa ki rive a, kidonk anyen pa t konsève.",
  "onboarding.transfer.failed_incompatible":
    "Ansyen telefòn ou gen yon vèsyon Airhop ki pi nouvo. Fè mizajou telefòn sa a, epi eseye ankò.",
  "onboarding.transfer.failed_unavailable":
    "Telefòn sa a pa ka louvri yon koneksyon sou rezo lokal la.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Byenveni nan Airhop!",
  "onboarding.hello.p1":
    "Airhop bati sou bitchat kòm yon pwojè endepandan, sous louvri, mwen fè akote. Li pa afilye ak pwojè bitchat la, ni pwojè bitchat la pa apwouve l, epi li pa imite okenn aplikasyon oswa sèvis ki egziste deja. Se jis yon bagay mwen renmen konstwi epi pataje ak kominote a.",
  "onboarding.hello.p2":
    "Sa a se premye vèsyon pou iOS ak Android, kidonk menm si mwen teste l ak zanmi m, ou gendwa jwenn kèk pwoblèm. Si sa rive, oswa si ou gen yon lide pou yon nouvo fonksyon, m ta renmen tande w. Louvri yon rapò pwoblèm sou {github} oswa voye yon imèl ban mwen nan {email}.",
  "onboarding.hello.p3":
    "Si Airhop itil ou, panse kite yon etwal sou {github} oswa yon evalyasyon sou {store}. Sa ede plis moun dekouvri pwojè a. Mèsi paske ou eseye l!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Anvan telefòn ou mande",
  "onboarding.primer.lede": "Men sa chak pèmisyon fè, ak sa li pa fè.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Jwenn aparèy ki toupre epi pase mesaj ant yo. Se sa ki kreye mesh la, epi li mache san koneksyon entènèt.",
  "onboarding.primer.location.title": "Lokalizasyon",
  "onboarding.primer.location.body":
    "Mete ou nan chanèl zòn ki toupre yo, depi yon blòk rive nan yon rejyon. Airhop pa janm swiv ou, epi lokalizasyon egzak ou pa janm kite aparèy ou.",
  "onboarding.primer.notifications.title": "Notifikasyon",
  "onboarding.primer.notifications.body":
    "Resevwa alèt pou nouvo mesaj menm lè aplikasyon an fèmen. Notifikasyon yo kreye lokalman sou aparèy ou, san okenn sèvè pa mele ladan.",
  "onboarding.primer.footnote":
    "Ou ka di non. Mesaj yo toujou pase sou entènèt, epi ou ka chanje lide pita nan Paramèt.",
  "onboarding.primer.cta_a11y": "Kontinye pou telefòn nan mande pèmisyon yo",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Aksè Bluetooth",
  "permission.bluetooth.purpose": "jwenn aparèy ki toupre sou mesh la",
  "permission.location.label": "Aksè lokalizasyon",
  "permission.location.purpose":
    "rive nan chanèl zòn ki pi lwen pase zòn Bluetooth",
  "permission.open_settings": "Louvri Paramèt",
  "permission.not_now": "Pa kounye a",
  "permission.blocked_title": "{label} etenn",
  "permission.blocked_body": "Limen l nan Paramèt pou {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Yon bagay pa mache",
  "error.boundary.body":
    "Airhop rankontre yon pwoblèm li pa t prevwa, epi li oblije sispann sa li t ap montre a.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Pa ka louvri kle ou yo",
  "launch.keys_unreadable_body":
    "Telefòn ou pa t louvri kle Airhop yo. Louvri telefòn nan, epi eseye ankò.",
  "launch.start_over": "Efase epi rekòmanse",
  "launch.start_over_confirm_title": "Efase telefòn sa a?",
  "launch.start_over_confirm_body":
    "Idantite ou, mesaj ou, kontak ou ak bous ou sou telefòn sa a ap detwi, epi ou rekòmanse kòm yon lòt moun. Ou pa ka defèt sa.",

  // ---- App lock ----
  "lock.title": "Airhop kadnase",
  "lock.body": "Louvri l ak kadna ekran telefòn ou.",
  "lock.unlock": "Louvri",
  "lock.auth_prompt": "Pwouve se ou pou w louvri Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Chanèl debaz",
  "chat.channels.yours": "Chanèl ou yo",
  "chat.channels.none": "Poko gen chanèl",
  "chat.channels.none_hint":
    "Peze {plus} anlè a pou w antre nan youn oswa kreye youn.",
  "chat.channels.none_desc":
    "Poko gen chanèl. Sèvi ak bouton ajoute ki nan antèt la pou w antre nan youn oswa kreye youn.",
  "chat.channels.show_fewer": "Montre mwens chanèl debaz",
  "chat.channels.show_less": "Montre mwens",
  "chat.channels.info": "Enfòmasyon chanèl",
  "chat.channels.pin": "Mete chanèl la anlè",
  "chat.channels.unpin": "Retire chanèl la anlè",
  "chat.channels.mute": "Koupe son chanèl la",
  "chat.channels.unmute": "Remete son chanèl la",
  "chat.channels.leave": "Kite chanèl la",
  "chat.channels.leave_confirm": "Kite",
  "chat.channels.clear_body": "Efase tout mesaj nan {name}? Ou pa ka defèt sa.",
  "chat.channels.leave_body":
    "Kite {name}? Ou p ap resevwa mesaj li yo ankò, epi istwa li efase sou aparèy sa a.",
  "chat.channels.more_options": "Plis opsyon pou {name}",
  "chat.channels.row_hint": "Peze de fwa epi kenbe pou plis opsyon",
  "chat.channels.teleported_tag": "{level}  ·  de lwen",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Vide diskisyon an",
  "chat.dm.remove_contact": "Retire kontak la",
  "chat.dm.block": "Bloke moun sa a",
  "chat.dm.block_confirm": "Bloke",
  "chat.dm.delete": "Efase diskisyon an",
  "chat.dm.delete_body":
    "Sa retire diskisyon an nan lis ou epi li efase mesaj li yo. Kontak la rete, epi si li voye yon nouvo mesaj, sa ap kòmanse yon nouvo diskisyon.",
  "chat.dm.in_range": "nan zòn Bluetooth",
  "chat.dm.row_hint": "Peze de fwa epi kenbe pou plis opsyon",
  "chat.dm.none": "Pa gen mesaj dirèk",
  "chat.dm.none_desc":
    "Ale nan paj Mesh epi peze sou yon moun pou w kòmanse yon diskisyon dirèk chifre.",
  "chat.dm.contact_info": "Enfòmasyon kontak",
  "chat.group.info": "Enfòmasyon gwoup",
  "chat.dm.pin": "Mete diskisyon an anlè",
  "chat.dm.unpin": "Retire diskisyon an anlè",
  "chat.dm.mute": "Koupe son diskisyon an",
  "chat.dm.unmute": "Remete son diskisyon an",
  "chat.dm.clear_body": "Efase tout mesaj ak {name}? Ou pa ka defèt sa.",
  "chat.dm.remove_contact_body":
    "Retire {name}? Sa efase diskisyon an epi li bliye kontak la. Li ka toujou kontakte w si li voye mesaj ankò.",
  "chat.dm.block_body":
    "Bloke {name}? Ou p ap wè l nan paj Mesh, ni ou p ap resevwa mesaj li, menm si li toupre.",
  "chat.dm.more_options": "Plis opsyon pou {name}",
  "chat.dm.remove_contact_short": "Retire kontak la",
  "chat.dm.block_short": "Bloke kontak la",
  "chat.dm.signing_key_refused":
    "Yon moun prezante yon lòt kle pou {name}, epi Airhop refize l. Diskisyon sa a kenbe kle li te genyen deja a.",
  "chat.dm.delete_short": "Efase diskisyon an",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Vide mesaj yo",
  "chat.clear_confirm": "Vide",
  "chat.group_badge": "Gwoup",
  "chat.more": "Plis",
  "chat.no_messages": "Poko gen mesaj",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Bouyon: {draft}",
  "chat.presence.nearby_none": "Pa gen moun toupre",
  "chat.presence.active_none": "Pa gen moun aktif",
  "chat.you": "Ou",
  "chat.a11y.channel": "Chanèl {name}",
  "chat.a11y.group": "Gwoup {name}",
  "chat.a11y.muted": "son koupe",
  "chat.a11y.pinned": "anlè",
  "chat.pin_limit": "Ou ka mete jiska {max} diskisyon anlè",
  "chat.pin_limit_body": "Retire youn anlè pou fè plas.",

  // ---- Chats: start something new ----
  "chat.new.title": "Kòmanse yon bagay nouvo",
  "chat.new.channel": "Kreye yon chanèl prive",
  "chat.new.channel_label": "Chanèl prive",
  "chat.new.channel_desc":
    "Yon sal nenpòt moun ki gen lyen an ka antre ladan l. Kreye youn, oswa antre ak yon lyen yo te voye ba ou.",
  "chat.new.group": "Kreye yon gwoup prive",
  "chat.new.group_label": "Gwoup prive",
  "chat.new.group_desc":
    "Chwazi moun ou vle. Jiska 64. Sou Bluetooth, ak sou entènèt lè li limen.",
  "chat.new.place": "Ale nan yon kote ak geohash li",
  "chat.new.place_label": "Ale nan yon kote",
  "chat.new.place_desc": "Louvri yon chanèl zòn nenpòt kote ak geohash li.",
  "chat.new.reach": "Kote li rive",
  "chat.new.reach_internet": "Rive jwenn manm yo sou Bluetooth ak sou entènèt.",
  "chat.new.reach_mesh": "Mache nan zòn Bluetooth, pa sou entènèt.",
  "chat.new.reach_internet_desc":
    "Rive jwenn manm yo sou entènèt tou. Sèvè yo ka wè chanèl la aktif, men yo pa janm wè mesaj li yo ni ki moun ki ladan l.",
  "chat.new.reach_mesh_desc":
    "Rete sou mesh lokal la. Se sa ki pi prive, anyen pa kite zòn Bluetooth.",
  "chat.new.join_link": "Antre nan yon chanèl prive ak yon lyen envitasyon",
  "chat.new.back_to_chooser": "Retounen nan chwa yo",
  "chat.new.create_channel": "Kreye chanèl",
  "chat.new.name_required": "Mete yon non pou chanèl la anvan",
  "chat.new.name_taken": "Non sa a deja pran",
  "chat.new.create": "Kreye",
  "chat.new.e2ee":
    "Chifre de bout an bout. Se manm yo sèlman ki ka li mesaj yo.",
  "chat.new.invite_only":
    "Sou envitasyon sèlman. Nenpòt moun ou pataje lyen an avè l ka antre. Li rete kache pou tout lòt moun, menm moun ki toupre.",
  "chat.new.name_exists": "Gen yon chanèl ki gen non sa a deja.",
  "chat.new.reach_bluetooth_chip": "Bluetooth sèlman",
  "chat.new.reach_internet_chip": "Bluetooth + Entènèt",
  "chat.new.have_link": "Antre ak yon lyen envitasyon",

  // ---- Chats: join by link ----
  "chat.join.title": "Antre ak yon lyen",
  "chat.join.not_airhop": "Sa a se pa yon lyen Airhop.",
  "chat.join.reach_internet":
    "Rive jwenn manm yo sou Bluetooth ak sou entènèt.",
  "chat.join.reach_mesh": "Rete nan zòn Bluetooth.",
  "chat.join.contact_card":
    "Yon kòd kontak. Li ajoute moun nan nan kontak ou epi li louvri diskisyon an.",
  "chat.join.unverified": "Lyen sa a pa t ka verifye",
  "chat.join.unverified_body":
    "Kòd kontak la pa koresponn ak pwòp kle li, kidonk li pa t ajoute. Mande moun nan voye yon nouvo.",
  "chat.join.paste": "Kole sa ki kopye a",
  "chat.join.join": "Antre",
  "chat.join.public_channel":
    "Chanèl piblik {name}. Nenpòt moun ki toupre ka li l.",
  "chat.join.private_channel": "Chanèl prive {name}. {reach}",
  "chat.join.dm_with": "Mesaj dirèk ak {name}.",
  "chat.join.joined_as": "Ou antre kòm {name}",
  "chat.join.name_clash_body":
    "Ou deja nan yon lòt {name}. Non chanèl yo se jis etikèt, kidonk envitasyon sa a louvri pwòp chanèl pa l, epi chanèl ou te ladan l la pa chanje.",
  "chat.join.paste_hint":
    "Yon lyen Airhop kòmanse ak airhop://. Kole youn isit la, oswa tcheke sa yon lyen ou te peze a mete la a.",
  "chat.join.key_note":
    "Yon envitasyon pou chanèl prive pote kle a, kidonk ou antre touswit epi pa gen anyen ki mande okenn lòt moun.",
  "chat.join.offline_note":
    "Mache san entènèt. Se aparèy sa a ki li lyen an, epi chanèl la rive jan moun ki te kreye l la te regle l.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "Pa t ka louvri kaz sa a. Eseye ankò nan yon ti moman.",
  "chat.jump.title": "Ale nan yon kote",
  "chat.jump.globe": "Chwazi sou glòb la",
  "chat.jump.globe_note": "Vire l sou nenpòt kote. Mache san entènèt.",
  "chat.jump.saved": "Kote ou anrejistre",
  "chat.jump.nearby": "Toupre",
  "chat.jump.anywhere":
    "Louvri yon chanèl zòn piblik nenpòt kote, menm yon kote ou pa ye.",
  "chat.jump.geohash_note":
    "Antre geohash li. Tout moun ki gen lokalizasyon yo nan kaz sa a pataje chanèl la.",
  "chat.jump.teleport_note":
    "Ou parèt kòm yon moun ki la de lwen, pa toupre. Li rive sèlman sou entènèt.",
  "chat.jump.level_cell": "Kaz {level}",
  "chat.jump.already_here":
    "Ou deja la a. “Ale” ap louvri chanèl lokal ou, {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SO",
  "chat.jump.dir.w": "O",
  "chat.jump.dir.nw": "NO",
  "chat.jump.open_n": "Louvri kaz ki nan nò a",
  "chat.jump.open_ne": "Louvri kaz ki nan nòdès la",
  "chat.jump.open_e": "Louvri kaz ki nan lès la",
  "chat.jump.open_se": "Louvri kaz ki nan sidès la",
  "chat.jump.open_s": "Louvri kaz ki nan sid la",
  "chat.jump.open_sw": "Louvri kaz ki nan sidwès la",
  "chat.jump.open_w": "Louvri kaz ki nan lwès la",
  "chat.jump.open_nw": "Louvri kaz ki nan nòdwès la",
  "chat.jump.open_place": "Louvri {name}",
  "chat.jump.remove_place": "Retire {name} nan kote ou anrejistre yo",
  "chat.jump.go": "Ale",
  "chat.jump.how":
    "Pou jwenn yon geohash: louvri yon chanèl zòn > peze non li > kopye l la.",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "Trennen pou vire · pense pou zoum · peze pou santre",
  "chat.globe.zoom_in": "Zoum pi pre pou chwazi yon kaz",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Ale nan {cell}",
  "chat.globe.larger": "Pi gwo kaz",
  "chat.globe.smaller": "Pi piti kaz",
  "chat.globe.label": "Glòb, santre sou {cell}",
  "chat.globe.adjust": "Glise anlè oswa anba pou chanje gwosè kaz la",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Pa t ka rive jwenn chak manm. Eseye ankò pandan yo toupre.",
  "chat.group.you_were_added": "Yo ajoute ou nan {name}.",
  "chat.timer.you_set_1": "Ou regle mesaj ki disparèt yo sou 1 jou",
  "chat.timer.you_set_7": "Ou regle mesaj ki disparèt yo sou 7 jou",
  "chat.timer.you_set_30": "Ou regle mesaj ki disparèt yo sou 30 jou",
  "chat.timer.you_off": "Ou etenn mesaj ki disparèt yo",
  "chat.timer.you_set_local_1":
    "Ou regle mesaj ki disparèt yo sou 1 jou nan telefòn sa a",
  "chat.timer.you_set_local_7":
    "Ou regle mesaj ki disparèt yo sou 7 jou nan telefòn sa a",
  "chat.timer.you_set_local_30":
    "Ou regle mesaj ki disparèt yo sou 30 jou nan telefòn sa a",
  "chat.timer.you_off_local": "Ou etenn mesaj ki disparèt yo nan telefòn sa a",
  "chat.timer.peer_set_1": "{name} regle mesaj ki disparèt yo sou 1 jou",
  "chat.timer.peer_set_7": "{name} regle mesaj ki disparèt yo sou 7 jou",
  "chat.timer.peer_set_30": "{name} regle mesaj ki disparèt yo sou 30 jou",
  "chat.timer.peer_off": "{name} etenn mesaj ki disparèt yo",
  "chat.timer.sheet_shared":
    "Pou mesaj ou voye apati kounye a, sou toude telefòn yo. Chak mesaj kòmanse konte depi lè li voye sou telefòn moun ki voye l la, epi depi premye fwa yo li l sou lòt telefòn nan. Pa gen mwayen pou anpeche kapti ekran.",
  "chat.timer.sheet_pending":
    "Li regle sou telefòn sa a. L ap rive jwenn {name} pwochen fwa nou konekte, epi apre sa l ap aplike sou toude telefòn yo.",
  "chat.timer.sheet_bitchat":
    "Sou telefòn sa a sèlman. Aplikasyon {name} pa sipòte delè pataje.",
  "chat.timer.sheet_local":
    "Sou telefòn sa a sèlman pou kounye a. Si aplikasyon {name} sipòte delè pataje, l ap rive jwenn li pwochen fwa nou konekte.",
  "chat.group.invited": "Yo envite ou nan {name}.",
  "chat.group.invited_you": "Envite ou nan {name}",
  "chat.group.decline": "Refize",
  "chat.group.decline_title": "Refize envitasyon pou antre nan {name}?",
  "chat.group.decline_body":
    "{name} pa nan kontak ou. Bloke l tou, epi ou p ap resevwa envitasyon ni mesaj nan men l ankò.",
  "chat.group.decline_block": "Refize epi bloke",
  "chat.group.you_were_removed":
    "Yo retire ou nan {name}. Ou pa ka li ni voye mesaj isit la ankò.",
  "chat.group.removed_you": "Retire ou nan {name}",
  "chat.group.add_failed": "Pa t ka ajoute yo",
  "chat.group.add_failed_body":
    "Anyen pa chanje. Swa pa gen mwayen rive jwenn yo kounye a, swa gwoup la plen ak 64 moun, swa se pa ou ki te kreye l.",
  "chat.group.remove_failed": "Pa t ka retire yo",
  "chat.group.remove_failed_body":
    "Anyen pa chanje. Se sèlman moun ki te kreye gwoup la ki ka chanje ki moun ki ladan l.",
  "chat.group.leave_creator_body":
    "Kite {name}? Se ou ki te kreye gwoup sa a, e se sèlman moun ki kreye l la ki ka ajoute oswa retire manm, kidonk pèsonn p ap ka fè sa apre ou kite l. Istwa li efase sou aparèy sa a.",
  "chat.group.e2ee":
    "Chifre de bout an bout. Se manm yo sèlman ki ka li mesaj yo.",
  "chat.group.cap":
    "Jiska 64 moun, se ou ki chwazi yo. Pa gen lyen envitasyon, kidonk pèsonn pa ka antre paske yon moun voye youn ba li.",
  "chat.group.reach":
    "Manm ki nan zòn Bluetooth resevwa mesaj yo dirèkteman. Lòt yo resevwa yo sou entènèt lè li limen, oswa lè yo tounen toupre.",
  "chat.group.members_label": "Manm",
  "chat.group.none_in_range":
    "Pa gen pèsonn nan zòn Bluetooth. Manm yo dwe toupre lè w ap kreye gwoup la.",
  "chat.group.create_title": "Kreye yon gwoup",
  "chat.group.name_placeholder": "Non gwoup la",
  "chat.group.create": "Kreye",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Mesh lokal · Bluetooth sèlman",
  "chat.scope.mesh_desc":
    "Rive jwenn aparèy ki nan zòn Bluetooth (anviwon 10 a 100 mèt). Pa bezwen entènèt. Bon pou òganize bagay sou plas.",
  "chat.scope.block": "Blòk · ~100m",
  "chat.scope.block_desc":
    "Zòn yon blòk. Mesaj yo pase sou entènèt pou moun ki toupre men ki pi lwen pase zòn Bluetooth ka patisipe.",
  "chat.scope.neighborhood": "Katye · ~1km",
  "chat.scope.neighborhood_desc":
    "Zòn yon katye. Avèk èd sèvè Nostr yo, ou ka rive jwenn moun toupatou nan zòn nan menm san yon lyen Bluetooth dirèk.",
  "chat.scope.city": "Vil · ~10km",
  "chat.scope.city_desc":
    "Chanèl pou tout vil la. Li sèvi ak sèvè entènèt ki chwazi dapre zòn nan pou rive jwenn moun toupatou nan vil la ak alantou l.",
  "chat.scope.province": "Depatman oswa eta · ~100km",
  "chat.scope.province_desc":
    "Zòn yon depatman oswa yon eta. Li pase sou entènèt pou rive sou plizyè santèn kilomèt nan rejyon an.",
  "chat.scope.country": "Peyi oswa rejyon · ~1000km",
  "chat.scope.country_desc":
    "Zòn tout peyi a. Nenpòt moun ki sou Airhop oswa bitchat nan rejyon an ka antre epi li mesaj yo.",
  "chat.transport.bluetooth": "Bluetooth sèlman",
  "chat.transport.both": "Bluetooth + Entènèt",
  "chat.transport.internet": "Entènèt sèlman",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Kòmand /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Voye yon akolad cho",
  "chat.cmd.slap_hint": "Bay yon kalòt ak yon gwo pwason",
  "chat.cmd.emote_needs_target": "Di ki moun, tankou /{command} @non",
  "chat.status.sending": "Ap voye…",
  "chat.status.undo_send": "Anile voye a",
  "chat.status.undo": "Defèt",
  "chat.status.sent": "Li ale",
  "chat.status.received": "Resevwa",
  "chat.status.failed": "Echwe",
  "chat.status.canceled": "Li anile",
  "chat.status.waiting": "Ap tann",
  "chat.status.sending_short": "Ap voye",
  "chat.status.receiving": "Ap resevwa",
  "chat.thread.not_available": "Pa disponib isit la",
  "chat.thread.relay_no_media":
    "Yon relè radyo pote mesaj, men li pa louvri okenn fichye tache ni mesaj vwa.",
  "chat.thread.private_channel": "Chanèl prive",
  "chat.thread.location_channel": "Chanèl zòn",
  "chat.thread.public_channel": "Chanèl piblik",
  "chat.thread.notices": "Avi pou chanèl sa a",
  "chat.thread.invite": "Envite yon moun nan chanèl sa a",
  "chat.thread.location_off":
    "Lokalizasyon etenn · ap rive jwenn moun ki toupre sèlman",
  "chat.thread.not_in_range": "Pa toupre. Ap livre l sou entènèt.",
  "chat.thread.not_nearby":
    "Pa toupre. N ap livre l lè li tounen toupre oswa an liy.",
  "chat.thread.no_keys":
    "Ou dwe nan zòn Bluetooth ak li, oswa eskane kòd li, pou w voye mesaj ba li.",
  "chat.geo.card_received":
    "{name} pataje kontak li. Pataje pa w tou pou nou ka kontinye pale menm si youn nan nou deplase.",
  "chat.geo.exchange_complete":
    "Nou fin echanje kontak. Nou ka jwenn youn lòt nenpòt kote kounye a.",
  "chat.geo.keep_person": "Kenbe moun sa a",
  "chat.geo.keep_person_desc":
    "Pataje kontak ou pou nou ka kontinye pale menm si youn nan nou deplase. L ap konnen idantite pèmanan ou.",
  "chat.geo.card_sent": "Pataje · ap tann pa l",
  "chat.thread.left_cell":
    "Ou kite zòn sa a, kidonk yo pa ka jwenn ou isit la. Echanje kontak pou nou ka kontinye pale nenpòt kote.",
  "chat.thread.no_route":
    "Pa ka rive jwenn li kounye a. Mesaj la ap ale lè gen yon wout.",
  "chat.thread.empty": "Poko gen mesaj",
  "chat.thread.empty_desc": "Kòmanse yon diskisyon chifre.",
  "chat.thread.jump_latest": "Ale nan dènye mesaj la",
  "chat.thread.nostr_key": "Kle piblik Nostr",
  "chat.thread.in_range": "Nan zòn Bluetooth",
  "chat.thread.message": "Voye mesaj",
  "chat.thread.message_placeholder": "Mesaj…",
  "chat.thread.length_full": "Mesaj la plen",
  "chat.thread.waiting_for": "Ap tann {name} retounen · {percent}",
  "chat.transfer.progress": "{done} sou {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "Rete {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "moun nan",
  "chat.thread.cancel_transfer": "Anile {name}",
  "chat.thread.hide_transfer": "Kache pwogrè a",
  "chat.thread.hide_transfer_hint": "Fichye a ap rive kanmenm",
  "chat.thread.bridged": "pase sou pon an",
  "chat.thread.invite_body":
    "Vin jwenn mwen nan {channel} sou Airhop — mesaj prive sou mesh, ki fèt pou mache san entènèt.",
  "chat.thread.view_info": "Wè enfòmasyon sou {name}",
  "chat.board.urgent_one": "Avi ijan {author} · {content}",
  "chat.board.urgent_one_anon": "Avi ijan · {content}",
  "chat.thread.say_something": "Di yon bagay nan {channel}.",
  "chat.thread.unconfirmed_since": "Pa gen livrezon ki konfime depi {date}",
  "chat.thread.no_reach": "Pa gen moun toupre · pèsonn poko resevwa sa a",
  "chat.thread.channel_needs_internet":
    "Entènèt etenn · chanèl sa a rive jwenn moun ki nan zòn Bluetooth sèlman",
  "chat.thread.cell_needs_internet":
    "Entènèt etenn · se sèlman sou entènèt ou ka rive nan kaz sa a",
  "chat.thread.geo_dm_needs_internet":
    "Entènèt etenn · diskisyon sa a pase sou entènèt sèlman",
  "chat.thread.via_gateway":
    "Entènèt etenn · yon aparèy toupre ap pote l sou entènèt pou ou",
  "chat.thread.group_queued":
    "Pèsonn nan gwoup sa a poko toupre. L ap rive jwenn yo lè yo toupre.",
  "chat.thread.no_group_key":
    "Ou pa nan gwoup sa a ankò, kidonk ou pa ka voye sa a",
  "chat.thread.no_reach_offline":
    "Entènèt etenn epi pa gen moun toupre · pèsonn poko resevwa sa a",
  "chat.thread.mention": "Mansyone {name}",
  "chat.thread.someone_talking": "{hold}. {name} ap pale.",
  "chat.thread.attach_note":
    "Videyo ak fichye ale sèlman nan zòn Bluetooth. Foto ak mesaj vwa rive jwenn kontak sou entènèt tou pandan ou an liy.",
  "chat.thread.media_securing":
    "N ap mete chifreman an an plas ak li anvan. Eseye ankò nan yon ti moman.",
  "chat.thread.media_unsupported":
    "Aplikasyon li pa ka resevwa foto oswa mesaj vwa chifre, kidonk sa a pa t voye.",
  "chat.thread.media_tor":
    "Foto ak mesaj vwa pa ka pase sou entènèt pandan Tor limen.",
  "chat.thread.message_peer": "Voye mesaj bay {name}",
  "chat.thread.send": "Voye mesaj la",
  "chat.thread.group": "Gwoup",
  "chat.bridge.nearby_only": "Toupre sèlman: kenbe mesaj sa a lwen pon mesh la",
  "chat.bridge.nearby_label": "Toupre sèlman · rete sou Bluetooth",
  "chat.bridge.bridging_label":
    "Ap pase sou pon an nan zòn ki toupre yo · peze pou toupre sèlman",
  "chat.screenshot.you_took": "Ou fè yon kapti ekran",
  "chat.screenshot.you_took_private":
    "Ou fè yon kapti ekran · pèsonn pa t avize",
  "chat.screenshot.peer_took": "{name} fè yon kapti ekran",
  "chat.screenshot.notified_dm":
    "Yo avize {name} ke ou fè yon kapti ekran diskisyon sa a.",
  "chat.screenshot.notified":
    "Yo avize tout moun nan chanèl sa a ke ou fè yon kapti ekran.",
  "chat.screenshot.not_notified":
    "Pèsonn pa t avize. Chanèl sa a piblik, kidonk si yo te anonse yon kapti ekran, sa t ap anrejistre ou te la.",
  "chat.thread.error": "Erè",
  "chat.thread.go_back": "Retounen",
  "chat.bubble.via_bridge": "pa pon mesh la",
  "chat.bubble.view_profile": "Wè pwofil {name}",
  "chat.bubble.forwarded": "Li retransmèt",
  "chat.bubble.attachment": "fichye tache",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Peze de fwa epi kenbe pou plis opsyon",
  "chat.bubble.more_options": "Plis opsyon",
  "chat.bubble.open_link": "Louvri {link}",
  "chat.bubble.link_confirm_body":
    "Li louvri nan navigatè ou, andeyò Airhop. Sit la ka wè adrès IP ou.",
  "chat.bubble.link_confirm_open": "Louvri",
  "chat.bubble.status_delivered": "Li rive",
  "chat.bubble.status_read": "Yo li l",
  "chat.bubble.failed_retry": "Pa t ka voye l. Peze pou eseye ankò.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Enfòmasyon mesaj",
  "chat.info.delivered_to": "Li rive jwenn {name}",
  "chat.info.read_by": "{name} li l",
  "chat.info.group_reach_desc":
    "Ou ka rive jwenn yo kounye a, se pa yon konfimasyon livrezon",
  "chat.info.group_alone": "Pa gen lòt manm",
  "chat.info.today_at": "Jodi a {time}",
  "chat.info.sending": "Ap voye…",
  "chat.info.failed": "Pa t ka voye l",
  "chat.info.courier": "Yon zanmi ap pote l",
  "chat.info.courier_desc": "Li remèt mesh la pou l livre l jan li kapab",
  "chat.info.sent": "Li ale",
  "chat.info.queued": "Ap tann pou l ale",
  "chat.info.queued_desc":
    "Li rete sou telefòn sa a jiskaske gen yon wout pou rive jwenn li",
  "chat.info.waiting": "Ap tann…",
  "chat.info.reclaimed": "Ou repran l",
  "chat.info.reclaimed_desc":
    "Ou repran peman sa a nan bous ou, kidonk li p ap livre",
  "chat.action.info": "Enfòmasyon mesaj",
  "chat.action.save_photos": "Anrejistre nan galri foto",
  "chat.action.save_copy": "Anrejistre yon kopi",
  "chat.action.forward": "Retransmèt",
  "chat.action.select": "Chwazi",
  "chat.select.cancel": "Anile seleksyon an",
  "chat.action.reply": "Reponn",
  "chat.action.react": "Reyaji ak {emoji}",
  "chat.reply.replying_to": "Ap reponn {name}",
  "chat.reply.cancel": "Anile repons lan",
  "chat.reply.a11y": "Repons pou {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Montre mesaj yo site a",
  "chat.reaction.chip": "Reyaksyon {emoji}",
  "chat.preview.reaction": "Reyaji {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "Pataje depi bitchat. Airhop pa ka louvri l.",
  "chat.remote_media.tap_load": "Peze pou chaje",
  "chat.remote_media.loading": "Ap chaje…",
  "chat.remote_media.failed": "Pa t ka chaje. Peze pou eseye ankò.",
  "chat.remote_media.internet_off": "Entènèt etenn",
  "chat.remote_media.tor_paused": "An poz pandan Tor limen",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Kamera",
  "chat.attach.camera_desc": "Pran yon foto oswa yon videyo",
  "chat.attach.camera_desc_photo": "Pran yon foto",
  "chat.attach.video": "Anrejistre yon videyo",
  "chat.attach.video_desc": "Anrejistre yon ti klip",
  "chat.attach.library": "Galri foto",
  "chat.attach.library_desc": "Chwazi nan galri ou",
  "chat.attach.document": "Dokiman",
  "chat.attach.document_desc": "Voye nenpòt fichye oswa PDF",
  "chat.attach.voice": "Mesaj vwa",
  "chat.attach.voice_desc": "Anrejistre epi voye yon mesaj vwa",
  "chat.attach.ecash": "Voye ecash",
  "chat.attach.ecash_desc": "Voye sats Cashu ki nan bous ou",
  "chat.attach.location": "Pozisyon",
  "chat.attach.location_desc": "Voye kote ou ye kounye a",
  "chat.attach.live": "Pase an dirèk",
  "chat.attach.live_desc": "Difize kamera ou bay moun ki toupre",
  "chat.attach.title": "Tache",
  "chat.attach.send_anyway": "Voye l kanmenm",
  "chat.attach.bitchat_unopenable": "Li gendwa pa ka louvri sa a",
  "chat.attach.bitchat_unopenable_body":
    "{name} sou bitchat, ki montre foto ak mesaj vwa men ki mete tout lòt bagay kòm yon fichye li pa ka louvri. L ap rive, men li gendwa pa ka wè l.",
  "chat.attach.file": "Tache yon fichye",
  "chat.attach.unavailable": "Fichye tache pa disponib isit la",
  "chat.attach.not_sent": "Fichye tache a pa t voye",
  "chat.attach.empty_file": "Fichye sa a vid, kidonk pa gen anyen pou voye.",
  "chat.attach.read_failed":
    "Yon bagay pa mache pandan li t ap li fichye sa a. Eseye yon lòt.",
  "chat.attach.caption": "Ajoute yon ti tèks…",
  "chat.attach.send": "Voye fichye tache a",
  "chat.attach.generic": "Fichye tache",
  "chat.video_prep.preparing": "Ap prepare videyo a",
  "chat.video_prep.retrying": "Ap fè l pi piti",
  "chat.video_prep.waiting": "Ap tann pou prepare videyo a",
  "chat.video_prep.cancel": "Sispann prepare videyo sa a",
  "chat.video_prep.too_large": "Pa t ka fè videyo sa a piti ase pou voye l.",
  "chat.video_prep.unreadable": "Pa t ka louvri videyo sa a. Eseye yon lòt.",
  "chat.video_prep.failed":
    "Yon bagay pa mache pandan preparasyon videyo sa a. Eseye ankò.",
  "chat.video_prep.interrupted":
    "Ou kite Airhop anvan videyo a te pare. Eseye voye l ankò.",
  "chat.trim.play": "Jwe apèsi a",
  "chat.trim.pause": "Poze apèsi a",
  "chat.trim.start": "Kòmansman klip la",
  "chat.trim.end": "Fen klip la",
  "chat.media.view_full": "Wè foto a sou tout ekran an",
  "chat.media.gone_photo": "Foto a pa sou aparèy sa a",
  "chat.media.gone_video": "Videyo a pa sou aparèy sa a",
  "chat.media.gone_voice": "Mesaj vwa a pa sou aparèy sa a",
  "chat.media.gone_file": "Fichye a pa sou aparèy sa a",
  "chat.media.gone_note":
    "Yo efase l sou telefòn sa a, oswa li pa t transfere depi ansyen telefòn ou",
  "chat.media.ask_resend": "Mande ankò",
  "chat.media.resend_draft": "Èske ou ka voye {kind} sa a ankò?",
  "chat.media.kind_photo": "foto",
  "chat.media.kind_video": "videyo",
  "chat.media.kind_voice": "mesaj vwa",
  "chat.media.kind_file": "fichye",
  "chat.media.pause_voice": "Poze mesaj vwa a",
  "chat.media.play_voice": "Jwe mesaj vwa a",
  "chat.media.pause_video": "Poze videyo a",
  "chat.media.play_video": "Jwe videyo a",
  "chat.media.voice_back": "Retounen 5 segonn",
  "chat.media.voice_forward": "Avanse 5 segonn",
  "chat.media.image": "Imaj",
  "chat.media.tap_load_photo": "Peze pou chaje foto a",
  "chat.media.tap_load_voice": "Peze pou chaje mesaj vwa a",
  "chat.media.open_document": "Louvri {name}",
  "chat.media.document": "dokiman",
  "chat.media.tap_load_video": "Peze pou chaje videyo a",
  "chat.media.video": "Videyo",
  "chat.media.photo": "Foto",
  "chat.media.close_photo": "Fèmen foto a",
  "chat.media.save_photo": "Anrejistre foto a nan galri foto ou",
  "chat.media.share_photo": "Pataje foto a",
  "chat.media.saved_videos": "Li anrejistre nan videyo ou yo",
  "chat.media.saved_photos": "Li anrejistre nan galri foto ou",
  "chat.media.not_saved": "Li pa anrejistre",
  "chat.media.cant_open": "Pa ka louvri fichye a",
  "chat.media.no_app":
    "Pa gen okenn aplikasyon sou aparèy sa a ki ka louvri oswa pataje fichye sa a.",
  "chat.media.open_failed":
    "Pa t ka louvri fichye a. Petèt yo te vide l nan kach la.",
  "media.blocked.nostr_only":
    "Ou konnen moun sa a sèlman atravè yon sèvè Nostr. Se tèks sèlman ki disponib. Foto, fichye ak mesaj vwa bezwen Bluetooth.",
  "media.blocked.private_channel":
    "Yon fichye tache ki difize pou tout moun siyen men li pa chifre, kidonk si ou voye youn nan yon chanèl prive, li t ap ale san chifreman pandan tèks isit la rete chifre.",
  "media.blocked.private_group":
    "Yon fichye tache ki difize pou tout moun siyen men li pa chifre, kidonk si ou voye youn nan yon gwoup prive, li t ap ale san chifreman pandan tèks isit la rete chifre.",
  "media.blocked.group_voice":
    "Vwa an dirèk rive jwenn manm gwoup ki nan zòn Bluetooth. Pèsonn nan gwoup sa a pa nan zòn Bluetooth kounye a. Yon mesaj vwa pou yon gwoup bezwen entènèt.",
  "media.blocked.group_voice_tor":
    "Vwa an dirèk rive jwenn manm gwoup ki nan zòn Bluetooth. Pèsonn nan gwoup sa a pa nan zòn Bluetooth kounye a. Yon mesaj vwa pa ka pase sou entènèt pandan Tor limen.",
  "media.blocked.group_voice_off":
    "Pou pale nan yon gwoup, se vwa an dirèk ki sèvi, epi li etenn. Limen l nan Paramèt pou rive jwenn manm ki nan zòn Bluetooth.",
  "media.blocked.location_channel":
    "Yon chanèl zòn rive jwenn moun sou entènèt, men foto, fichye ak mesaj vwa pase sou Bluetooth, kidonk yo pa t ap janm rive.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Pozisyon an pataje",
  "chat.location.received_summary": "Pataje pozisyon li",
  "chat.location.title": "Pozisyon",
  "chat.location.away": "{distance} nan {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Louvri sou kat",
  "chat.location.no_forward": "Pozisyon pa retransmèt",
  "chat.location.no_forward_body":
    "Yon pozisyon voye bay yon sèl moun. Pataje pa w pito si ou vle yon lòt moun genyen l.",
  "chat.location.no_fix": "Pèmèt lokalizasyon pou w wè ki distans sa a ye",
  "chat.location.send_title": "Voye pozisyon ou",
  "chat.location.send_body":
    "{name} ap wè yon sèl pwen: kote ou ye kounye a. Li pa kontinye mete l ajou.",
  "chat.location.send": "Voye pozisyon",
  "chat.location.finding": "Ap chèche pozisyon ou…",
  "chat.location.no_location": "Pa t ka jwenn pozisyon ou",
  "chat.location.no_location_body":
    "Pèmèt aksè lokalizasyon epi asire w sèvis lokalizasyon yo limen, apre sa eseye ankò.",
  "chat.location.not_delivered": "Pa t ka voye pozisyon ou",
  "chat.location.not_delivered_body":
    "Yon pozisyon vo lapenn voye sèlman lè li fèk pran, kidonk li pa rete ap tann pou pita. Eseye ankò lè ou ka rive jwenn {name}.",
  "chat.location.direction.n": "nò",
  "chat.location.direction.ne": "nòdès",
  "chat.location.direction.e": "lès",
  "chat.location.direction.se": "sidès",
  "chat.location.direction.s": "sid",
  "chat.location.direction.sw": "sidwès",
  "chat.location.direction.w": "lwès",
  "chat.location.direction.nw": "nòdwès",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Sonnri a ale",
  "chat.ring.received_summary": "Sonnen ou",
  "chat.ring.alert.title": "{sender} ap sonnen ou",
  "chat.ring.alert.body": "Gade mesaj ou yo",
  "chat.ring.alert.open": "Louvri",
  "chat.ring.alert.snooze": "Fè silans pou 1 èdtan",
  "chat.ring.sent_snoozed": "Sonnri a ale · li an silans",
  "chat.ring.sent_too_soon": "Sonnri a ale · twò bonè",
  "chat.ring.sent_not_allowed": "Sonnri a ale · pa pèmèt",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Mesaj vwa pa disponib isit la",
  "chat.voice.hold_live": "Kenbe pou pale an dirèk",
  "chat.voice.hold_record": "Kenbe pou anrejistre yon mesaj vwa",
  "chat.voice.cancel_recording": "Anile anrejistreman an",
  "chat.voice.slide_cancel": "Glise pou anile",
  "chat.voice.release_cancel": "Lage pou anile",
  "chat.voice.a11y_toggle": "Peze de fwa pou kòmanse oswa sispann pale.",
  "chat.voice.limit_reached": "Limit de minit la rive, lage pou voye",
  "chat.voice.limit_sent": "Limit de minit la rive, mesaj la ale",
  "chat.voice.stop_send": "Sispann anrejistre epi voye",
  "chat.voice.not_recorded": "Mesaj vwa a pa t anrejistre",
  "chat.video_note.hold": "Kenbe pou anrejistre yon mesaj videyo",
  "chat.video_note.a11y_toggle":
    "Peze de fwa pou kòmanse oswa sispann anrejistre.",
  "chat.video_note.not_recorded": "Mesaj videyo a pa t anrejistre",
  "chat.video_note.limit_sent": "Tan an fini, mesaj videyo a ale",
  "chat.video_note.a11y": "Mesaj videyo, peze de fwa pou son an",
  "chat.video_note.sound_on": "Limen son an",
  "chat.video_note.sound_off": "Etenn son an",
  "chat.live_video.preview": "Videyo an dirèk",
  "chat.live_video.badge": "An dirèk",
  "chat.live_video.reconnecting": "Ap rekonekte…",
  "chat.live_video.a11y": "{name} an dirèk. Peze de fwa pou gade.",
  "chat.live_video.live_from": "{name} an dirèk",
  "chat.live_video.sound": "Son",
  "chat.live_video.ended": "Difizyon an fini",
  "chat.live_video.title": "Videyo an dirèk",
  "chat.live_video.go_live": "Pase an dirèk",
  "chat.live_video.end": "Kanpe",
  "chat.live_video.ending": "Ap kanpe…",
  "chat.live_video.end_title": "Kanpe videyo an dirèk la?",
  "chat.live_video.end_body":
    "Si ou kanpe, anrejistreman an rete nan diskisyon sa a. Si ou jete l, tout moun k ap gade a ap resevwa lòd pou yo jete l.",
  "chat.live_video.discard": "Jete",
  "chat.live_video.keep": "Kontinye difize",
  "chat.live_video.audience_room": "Tout moun ki nan zòn Bluetooth ka gade.",
  "chat.live_video.audience_dm": "Se sèlman {name} ki ka gade.",
  "chat.live_video.nobody":
    "Pa gen pèsonn nan zòn Bluetooth pou gade kounye a.",
  "chat.live_video.signal_good": "Ap swiv byen",
  "chat.live_video.signal_weak": "Ap rete dèyè",
  "chat.live_video.signal_poor": "Twò dousman pou videyo, ap voye son sèlman",
  "chat.live_video.mic": "Mikwofòn",
  "chat.live_video.no_sound": "San son",
  "chat.live_video.flip": "Chanje kamera",
  "chat.live_video.camera_lost": "Kamera a kanpe, kidonk difizyon an fini",
  "chat.live_video.failed": "Pa t ka pase an dirèk",
  "chat.live_video.kept_here":
    "Twò long pou voye kòm fichye. Chak moun ki te gade kenbe pwòp kopi pa yo.",
  "chat.voice.lift_lock": "Glise anlè pou anrejistre san men",
  "chat.voice.live_speaking": "{name} ap pale",
  "chat.voice.live_ended": "Fini",
  "chat.voice.live_stopped": "Vwa an dirèk fini",
  "voice.unavailable": "Vwa an dirèk pa disponib",
  "voice.recording_stopped": "Anrejistreman an kanpe",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Aksè kamera",
  "chat.perm.camera_purpose": "pran yon foto pou voye",
  "chat.perm.photo_label": "Aksè foto",
  "chat.perm.photo_purpose": "chwazi yon foto oswa yon videyo pou voye",
  "chat.perm.photo_save_purpose": "anrejistre sa a nan galri foto ou",
  "chat.perm.mic_label": "Aksè mikwofòn",
  "chat.perm.mic_live_purpose": "pale ak moun ki toupre",
  "chat.perm.mic_note_purpose": "anrejistre yon mesaj vwa",
  "chat.perm.video_note_purpose": "anrejistre yon mesaj videyo",
  "chat.perm.live_video_purpose": "pase an dirèk",
  "chat.perm.recording_stopped": "Anrejistreman an kanpe",
  "chat.perm.record_failed":
    "Pa t ka kòmanse anrejistre. Tcheke pèmisyon mikwofòn yo.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Li ranmase",
  "chat.ecash.reclaimed": "Yo repran l",
  "chat.ecash.locked": "Kadnase pou yon lòt moun",
  "chat.ecash.claiming": "Ap ranmase…",
  "chat.ecash.claim": "Ranmase",
  "chat.ecash.claim_amount": "Ranmase {amount} {unit}",
  "chat.ecash.already_claimed": "Deja ranmase",
  "chat.ecash.already_claimed_body":
    "Tout sa ki nan jeton sa a deja nan bous ou, kidonk anyen pa t ajoute.",

  // ---- Chats: channel info ----
  "chat.info.about": "Apwopo",
  "chat.info.group_desc":
    "Yon gwoup prive. Se manm li yo sèlman ki ka li l, sou Bluetooth oswa sou entènèt.",
  "chat.info.teleported_desc":
    "Yon chanèl zòn piblik pou kaz geohash sa a. Tout moun ki nan kaz la, sou Airhop oswa bitchat, pataje l sou entènèt. Ou la de lwen, ou pa la fizikman.",
  "chat.info.custom_desc":
    "Yon chanèl pèsonalize. Nenpòt moun ki konnen non an ka antre depi nenpòt aparèy Airhop oswa bitchat.",
  "chat.info.private_e2ee": "Prive · chifre de bout an bout",
  "chat.info.public_plain": "Piblik · pa chifre",
  "chat.info.teleport_privacy":
    "Yon kote ou vizite de lwen. Li rive jwenn tout moun nan kaz sa a sou entènèt, men li pa rive jwenn pèsonn nan zòn Bluetooth.",
  "chat.info.location_off_privacy":
    "Lokalizasyon etenn, kidonk chanèl sa a rive jwenn aparèy ki toupre sou Bluetooth sèlman. Limen lokalizasyon pou rive nan kaz zòn li sou entènèt.",
  "chat.info.invite_privacy":
    "Se sèlman moun ou envite ak lyen an ki ka li l. Li rete kache pou tout lòt moun, menm moun ki toupre.",
  "chat.info.public_privacy":
    "Nenpòt moun ki antre ka li chak mesaj. Sèvi ak yon mesaj dirèk pou yon diskisyon prive; mesaj dirèk yo chifre de bout an bout.",
  "chat.info.remove_member": "Retire manm nan",
  "chat.info.remove_member_body":
    "Retire {name} nan gwoup la? Kle gwoup la ap chanje pou li pa ka li nouvo mesaj yo ankò.",
  "chat.info.message_member": "Voye mesaj bay {name}",
  "chat.info.remove_member_a11y": "Retire {name}",
  "chat.info.no_addable":
    "Pa gen moun ou ka rive jwenn pou ajoute. Manm yo dwe toupre.",
  "chat.info.teleported_tag": "{level}  ·  de lwen",
  "chat.info.active": "Aktif",
  "chat.info.members": "Manm",
  "chat.info.bookmark": "Anrejistre kote sa a",
  "chat.info.remove_bookmark": "Retire kote sa a",
  "chat.info.default_notice":
    "Ou pa ka kite chanèl debaz yo. Yo fè pati pwotokòl mesh Airhop la.",
  "chat.info.custom_channel": "Chanèl pèsonalize",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Kopye geohash la",
  "chat.info.relays": "Sèvè Nostr",
  "chat.info.show_relays": "Montre sèvè Nostr k ap pote chanèl sa a",
  "chat.info.relay_custom": "pèsonalize",
  "chat.info.relays_none": "Okenn. Kaz sa a se Bluetooth sèlman kounye a.",
  "chat.info.search_members": "Chèche manm",
  "chat.info.search_members_placeholder": "Chèche manm…",
  "chat.info.teleported": "De lwen",
  "chat.info.creator": "Kreyatè",
  "chat.info.no_matches": "Pa gen rezilta",
  "chat.info.no_one_here": "Poko gen pèsonn isit la",
  "chat.info.add_members": "Ajoute manm",
  "chat.info.add_selected": "Ajoute manm ou chwazi yo",
  "chat.info.add": "Ajoute",
  "chat.info.leave_group": "Kite gwoup la",
  "chat.info.leave_channel": "Kite chanèl la",
  "chat.info.leave": "Kite",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "N ap pale depi {date}",
  "chat.contact.verified_since": "Verifye depi {date}",
  "chat.contact.anonymous": "Anonim",
  "chat.contact.anonymous_desc":
    "Yon non tanporè geohash, san okenn idantite ki dire pou verifye",
  "chat.contact.verified": "Verifye",
  "chat.contact.verified_desc": "Ou eskane kòd QR li",
  "chat.contact.verified_desc_compared": "Ou konpare kòd ak li",
  "chat.contact.not_verified": "Pa verifye",
  "chat.contact.not_verified_desc":
    "Eskane kòd li, oswa konpare youn nan yon apèl, pou konfime se vrèman li menm",
  "chat.contact.e2ee": "Chifre de bout an bout",
  "chat.contact.e2ee_nostr": "Vlope ak NIP-17, kidonk sèvè Nostr yo pa ka li l",
  "chat.contact.e2ee_mesh": "Noise XX, plis Double Ratchet ant aparèy Airhop",
  "chat.contact.copy_nostr": "Kopye kle piblik Nostr la",
  "chat.contact.nostr_key": "Kle piblik Nostr",
  "chat.contact.cell_key_note":
    "Kle sa a se pou zòn kote nou te rankontre a. Li chanje si youn nan nou deplase, epi diskisyon an kanpe avè l. Echanje kontak pou nou ka kontinye pale nenpòt kote.",
  "chat.contact.peer_name": "Non sou mesh la",
  "chat.contact.peer_id": "ID mesh",
  "chat.contact.rename": "Chanje non",
  "chat.contact.rename_needs_contact":
    "Ou ka chanje non moun ou gen kle yo. Echanje kontak anvan, apre sa sa a ap vin yon non se ou sèlman ki wè l.",
  "chat.contact.rename_needs_keys":
    "Poko gen kle pou kontak sa a. Voye mesaj ba li, oswa eskane kòd li, epi ou ka ba li yon non se ou sèlman ki wè l.",
  "chat.contact.renamed_by_you": "Non ou ba li",
  "chat.contact.copy_peer_id": "Kopye ID mesh la",
  "chat.contact.verify": "Verifye kontak la",
  "chat.contact.allow_ring": "Pèmèt alèt sonnri",
  "chat.contact.allow_ring_desc":
    "Kite l sonnen telefòn ou pou atire atansyon ou, menm si diskisyon sa a gen son koupe. Mòd silans ak Pa deranje toujou aplike.",
  "chat.contact.allow_ring_needs_keys":
    "Poko gen kle pou kontak sa a. Voye mesaj ba li, oswa eskane kòd li, pou w kite l sonnen ou.",
  "chat.contact.allow_ring_master_off":
    "Pèsonn pa ka sonnen telefòn ou jiskaske ou limen {setting} nan Paramèt.",
  "chat.contact.ring_action": "Sonnen",
  "chat.contact.ringing": "Ap sonnen…",
  "chat.contact.ring_hint_nearby": "Sonnri mache sèlman pandan li toupre",
  "chat.contact.ring_hint_not_allowed": "Li pa pèmèt ou sonnen l",
  "chat.contact.ring_hint_snoozed": "Li mete sonnri an silans pou kounye a",
  "chat.contact.ring_hint_too_soon": "Li fèk resevwa yon sonnri",
  "chat.contact.ring_hint_again_in": "Sonnen ankò nan {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Avi",
  "chat.notices.post_area": "Pibliye yon avi nan zòn sa a",
  "chat.notices.post_mesh": "Pibliye yon avi sou mesh la",
  "chat.notices.mark_urgent": "Make l ijan",
  "chat.notices.post": "Pibliye avi a",
  "chat.notices.post_short": "Pibliye",
  "chat.notices.delete": "Efase avi a",
  "chat.notices.delete_title": "Efase avi sa a?",
  "chat.notices.delete_body":
    "Y ap mande tout moun ki genyen l pou yo retire l. Ou pa ka defèt sa.",
  "chat.notices.permanent": "Pèmanan",
  "chat.notices.fades_soon": "ap disparèt talè",
  "chat.notices.1_hour": "1 èdtan",
  "chat.notices.6_hours": "6 èdtan",
  "chat.notices.24_hours": "24 èdtan",
  "chat.notices.7_days": "7 jou",
  "chat.notices.fading": "ap disparèt",
  "chat.notices.scope_geo": "Zòn",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Ijan",
  "chat.notices.permanent_warning":
    "Li pa janm disparèt. Li piblik epi li mare ak zòn sa a, e ou pa ka retire l.",
  "chat.notices.none":
    "Poko gen avi. Pibliye youn pou l rete isit la pou lòt moun.",

  // ---- Chats: search results ----
  "chat.search.photos": "Foto",
  "chat.search.videos": "Videyo",
  "chat.search.audio": "Odyo",
  "chat.search.documents": "Dokiman",
  "chat.search.links": "Lyen",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filtre pa {filter}",
  "chat.search.no_photos": "Poko gen foto",
  "chat.search.no_videos": "Poko gen videyo",
  "chat.search.no_audio": "Poko gen odyo",
  "chat.search.no_documents": "Poko gen dokiman",
  "chat.search.no_links": "Poko gen lyen",
  "chat.search.no_ecash": "Poko gen ecash",
  "chat.search.no_photos_matching": "Pa gen foto ki koresponn ak “{query}”",
  "chat.search.no_videos_matching": "Pa gen videyo ki koresponn ak “{query}”",
  "chat.search.no_audio_matching": "Pa gen odyo ki koresponn ak “{query}”",
  "chat.search.no_documents_matching":
    "Pa gen dokiman ki koresponn ak “{query}”",
  "chat.search.no_links_matching": "Pa gen lyen ki koresponn ak “{query}”",
  "chat.search.no_ecash_matching": "Pa gen ecash ki koresponn ak “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} {sender} voye",
  "chat.search.result_mine_a11y": "{chat}, {kind} ou voye",
  "chat.search.section_chats": "Diskisyon",
  "chat.search.section_messages": "Mesaj",
  "chat.search.section_notices": "Avi",
  "chat.search.hint":
    "Chèche mesaj ak diskisyon, oswa chwazi yon filtè anlè a.",
  "chat.search.no_results": "Pa gen rezilta pou “{query}”",
  "chat.search.open_chat": "Louvri {name}",
  "chat.search.message_a11y": "{chat}, mesaj {sender} voye: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, mesaj ou: {snippet}",
  "chat.search.notice_a11y": "Avi {author} pibliye nan {chat}: {snippet}",
  "chat.search.urgent": "Ijan ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Make tout kòm deja li",
  "chat.notif.clear_list": "Vide lis la",
  "chat.notif.title": "Notifikasyon",
  "chat.notif.clear_short": "Vide",
  "chat.notif.close": "Fèmen notifikasyon yo",
  "chat.notif.none": "Poko gen notifikasyon",
  "chat.notif.none_desc":
    "Mesaj, mansyon ak avi ki soti nan chanèl ak diskisyon ou yo parèt isit la.",
  "chat.notif.new": "Nouvo",
  "chat.notif.notice_in": "avi nan {channel}",
  "chat.notif.in_room": "nan {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Retransmèt bay…",
  "chat.forward.to": "Retransmèt bay {name}",
  "chat.forward.cant_send_here": "Pa ka retransmèt isit la",
  "chat.forward.cant_send_to": "Pa ka retransmèt bay {name}",
  "chat.forward.too_long_for_dm":
    "Twò long pou yon mesaj dirèk. Retransmèt li nan yon chanèl oswa yon gwoup pito.",
  "chat.forward.too_long_for_public":
    "Twò long pou yon sal piblik, kote li t ap kache kòm spam. Retransmèt li nan yon gwoup pito.",
  "chat.forward.channels": "Chanèl",
  "chat.forward.groups": "Gwoup",
  "chat.forward.locations": "Chanèl zòn",
  "chat.forward.dms": "Mesaj dirèk",
  "chat.forward.none": "Poko gen lòt diskisyon",
  "chat.forward.app_row": "Li pa retransmèt",
  "chat.forward.app_row_body":
    "Liy sa a soti nan Airhop, pa nan men yon moun, kidonk pa gen anyen pou pase bay lòt.",
  "chat.forward.has_ecash":
    "Sa a gen ecash ladan l, epi moun ki ranmase l an premye kenbe lajan an, kidonk li pa retransmèt.",
  "chat.forward.public_title": "Retransmèt bay {name}?",
  "chat.forward.public_mesh_body":
    "Nenpòt moun ki toupre ka li l la, epi ou pa ka retire l ankò.",
  "chat.forward.public_geo_body":
    "Nenpòt moun nan zòn sa a ka li l la, menm sou sèvè Nostr piblik yo, epi ou pa ka retire l ankò.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Mesh la ap demare…",
  "mesh.banner.no_bluetooth":
    "Pa gen Bluetooth sou aparèy sa a · entènèt sèlman",
  "mesh.banner.bluetooth_off": "Bluetooth etenn · mesh la pa disponib",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth etenn · mesh la ap mache sou Wi-Fi",
  "mesh.banner.permission_needed": "Bezwen pèmisyon Bluetooth",
  "mesh.banner.blocked": "Bluetooth refize · pèmèt li nan Paramèt",
  "mesh.banner.advertising_unsupported":
    "Telefòn sa a ka wè lòt yo, men lòt yo pa ka jwenn li",
  "mesh.banner.paused": "Mesh la an poz · ou absan",
  "mesh.banner.location_off":
    "Lokalizasyon etenn · chanèl zòn yo rive toupre sèlman",
  "mesh.banner.battery_saver": "Ekonomi batri · li chèche mwens souvan",
  "mesh.banner.wipe_incomplete":
    "Destriksyon an pa fini · kèk done ka rete, l ap eseye ankò lè ou relouvri",
  "mesh.banner.identity_elsewhere":
    "Idantite ou sou yon lòt telefòn tou · efase sa ou pa sèvi a",
  "mesh.banner.wifi_off": "Wi-Fi etenn · gwo fichye ale pi dousman",
  "mesh.banner.clock_skew":
    "Revèy telefòn sa a pa bon · mete dat ak lè a sou otomatik",
  "mesh.banner.internet_off": "Entènèt etenn · Bluetooth sèlman",
  "mesh.banner.relaying": "Pa gen moun toupre · ap pase pa Nostr",
  "mesh.banner.tor": "Tor limen · trafik entènèt la pase pa Tor",
  "mesh.banner.tor_starting": "Tor ap demare · ap konekte",
  "mesh.banner.tor_blocked": "Tor pa t ka konekte · mesh la toujou mache",
  "mesh.banner.gateway": "Pòtay entènèt limen · ap pase mesaj moun toupre yo",
  "mesh.banner.bridge": "Pon mesh limen · diskisyon piblik la konekte",
  "mesh.banner.background_limits":
    "{brand} ka mete mesh la an poz lè Airhop an aryèplan",
  "mesh.banner.action.turn_on": "Limen",
  "mesh.banner.action.allow": "Pèmèt",
  "mesh.banner.action.resume": "Relanse",
  "mesh.banner.action.fix": "Ranje",
  "mesh.banner.hint.resume": "Li relanse mesh la",
  "mesh.banner.hint.enable_bluetooth": "Li mande Android pou limen Bluetooth",
  "mesh.banner.hint.app_settings":
    "Li louvri pèmisyon Airhop yo nan paramèt sistèm nan",
  "mesh.banner.hint.battery_settings":
    "Li louvri paramèt aktivite an aryèplan telefòn sa a",
  "mesh.banner.hint.tor_settings": "Li louvri paramèt Tor Airhop yo",
  "mesh.banner.hint.enable_location":
    "Li mande aksè lokalizasyon, oswa li esplike kijan pou w pèmèt li nan Paramèt",
  "mesh.banner.dismiss": "Fèmen: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Li kache nòt sa a pou tout tan",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Ap chèche moun toupre…",
  "mesh.radar.starting": "Mesh la ap demare…",
  "mesh.radar.no_bluetooth": "Pa gen Bluetooth sou aparèy sa a",
  "mesh.radar.bluetooth_off": "Bluetooth etenn · li pa chèche",
  "mesh.radar.permission_needed": "Bezwen pèmisyon Bluetooth",
  "mesh.radar.blocked": "Bluetooth refize",
  "mesh.radar.hint_rings": "Sèk yo montre fòs siyal BLE, pa distans",
  "mesh.radar.hint_checking": "Ap tcheke Bluetooth ak pèmisyon yo",
  "mesh.radar.hint_internet": "Mesaj yo toujou pase sou entènèt",
  "mesh.radar.hint_turn_on": "Limen Bluetooth pou w jwenn moun",
  "mesh.radar.hint_allow": "Pèmèt Bluetooth pou w jwenn moun",
  "mesh.radar.hint_allow_settings":
    "Pèmèt Bluetooth nan Paramèt pou w jwenn moun",
  "mesh.radar.signal_strong": "Fò",
  "mesh.radar.signal_medium": "Mwayen",
  "mesh.radar.signal_weak": "Fèb",
  "mesh.radar.you_center": "Ou, nan mitan mesh la",
  "mesh.radar.sonar_hint":
    "Li jwe yon bale sona. Rechèch la ap fèt san rete deja.",
  "mesh.radar.paused": "Mesh la an poz · ou absan",
  "mesh.radar.ring_hint": "Pozisyon sou sèk yo montre fòs siyal la, pa distans",
  "mesh.radar.set_online":
    "Mete estati ou sou “An liy” nan paj “Ou” pou w jwenn moun",
  "mesh.radar.peer_in_range": "{name}, nan zòn Bluetooth",
  "mesh.radar.peer_recent": "{name}, yo wè l sa pa gen lontan",
  "mesh.radar.relay_in_range": "{name}, relè radyo, nan zòn Bluetooth",
  "mesh.radar.relay_recent": "{name}, relè radyo, yo wè l sa pa gen lontan",
  "mesh.radar.peer_hint": "Li louvri opsyon pou voye mesaj oswa peye moun sa a",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Pa gen moun toupre",
  "mesh.peer.none_desc":
    "Lòt aparèy Airhop oswa bitchat ki nan zòn Bluetooth parèt isit la.",
  "mesh.peer.id_copied": "ID mesh la kopye",
  "mesh.peer.copy_id": "Kopye ID mesh la",
  "mesh.peer.their_name": "Yo rele l {name}",
  "mesh.peer.in_range": "Nan zòn Bluetooth",
  "mesh.peer.relay": "Relè radyo",
  "mesh.peer.relay_body":
    "Yon radyo yon moun kite limen pou elaji mesh la. Li pote mesaj li pa ka li. Pa gen pèsonn isit la pou w voye mesaj ba li.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, relè radyo",
  "mesh.peer.send_dm": "Voye yon mesaj dirèk",
  "mesh.peer.message": "Voye mesaj",
  "mesh.peer.send_sats": "Voye ecash",
  "mesh.peer.view_peer_online": "Wè {name}, an liy",
  "mesh.peer.view_relay_online": "Wè {name}, an liy, relè radyo",
  "mesh.peer.last_seen_at": "Dènye fwa yo wè l: {ago}",
  "mesh.peer.direct": "Koneksyon dirèk",
  "mesh.peer.check_distance": "Tcheke distans",
  "mesh.peer.checking": "Ap tcheke",
  "mesh.peer.no_reply": "Pa gen repons",
  "mesh.peer.no_reply_hint":
    "Li gendwa deplase, oswa aplikasyon li gendwa pa reponn",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Rejyon",
  "mesh.level.province": "Depatman",
  "mesh.level.city": "Vil",
  "mesh.level.neighborhood": "Katye",
  "mesh.level.block": "Blòk",
  "mesh.level.building": "Bilding",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Disponib",
  "wallet.balance.unit_hint": "Chanje ant satoshi ak bitcoin",
  "wallet.balance.a11y": "Balans {value} {unit}",
  "wallet.balance.locked":
    "Memwa bous la kadnase. Ecash ou nan yon fichye chifre ki gen kle li nan kofrefò aparèy la, epi fichye a pa t ka louvri. Louvri aparèy ou epi louvri Airhop ankò.",
  "wallet.balance.tor_blocked":
    "Tor limen, kidonk demann bay fabrik lajan yo bloke: yo ta pase sou entènèt la san Tor epi yo ta mare adrès IP ou ak ecash ou. Voye ak resevwa sou mesh la toujou mache. Pou jwenn fabrik lajan yo kanmenm, limen {setting} nan Paramèt.",
  "wallet.balance.offline":
    "San entènèt. Ou ka toujou peye moun toupre epi voye jeton.",
  "wallet.balance.internet_off":
    "Entènèt etenn, kidonk bous la mache sèlman ak moun toupre. Limen {setting} nan Paramèt pou jwenn fabrik lajan yo.",
  "wallet.balance.unconfirmed_note": "{amount} poko konfime ak fabrik lajan an",
  "wallet.balance.reserved_note": "{amount} rezève pou yon peman ki an wout",
  "wallet.balance.other_mint_note": "{amount} nan yon kont fabrik lajan apa",
  "wallet.balance.test_mint_note":
    "Gen ladan l lajan jwèt ki soti nan yon fabrik lajan tès. Se pa bitcoin, e ou pa ka chanje l an vrè lajan.",
  "wallet.token": "Jeton",
  "wallet.action.send_disabled":
    "Voye jeton ecash, pa disponib lè balans la vid",
  "wallet.action.scan": "Eskane",
  "wallet.action.scan_a11y": "Eskane yon jeton, yon fakti oswa yon npub",
  "wallet.choose.paste": "Kole yon jeton",
  "wallet.choose.paste_desc": "Mache san entènèt",
  "wallet.choose.scan": "Eskane yon kòd QR",
  "wallet.choose.scan_desc": "Yon jeton Cashu ki soti nan nenpòt bous",
  "wallet.choose.topup": "Rechaje pa Lightning",
  "wallet.choose.topup_desc": "Peye yon fakti ak nenpòt bous Lightning",
  "wallet.choose.token": "Kreye yon jeton",
  "wallet.choose.token_desc":
    "Pataje l oswa montre yon kòd QR, menm san entènèt",
  "wallet.choose.zap": "Voye yon zap bay yon kontak Nostr",
  "wallet.choose.zap_desc": "Sou npub li, pa entènèt",
  "wallet.choose.invoice": "Peye yon fakti Lightning",
  "wallet.choose.invoice_desc": "Retire lajan sou nenpòt bous Lightning",
  "wallet.choose.tor_paused": "An poz pandan Tor limen",
  "wallet.choose.offline": "Bezwen entènèt",
  "wallet.choose.internet_off": "Entènèt etenn",
  "wallet.choose.needs_mint": "Ajoute yon fabrik lajan anvan",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Pa t ka kreye jeton an",
  "wallet.send.unverified_note":
    "Yon pati nan peman sa a se ecash fabrik lajan an poko konfime.",
  "wallet.send.title": "Voye ecash",
  "wallet.send.amount_in": "Montan an {unit}",
  "wallet.send.body":
    "Kreye san entènèt ak ecash ou deja genyen. Anyen pa soti nèt nan balans ou jiskaske ou konfime jeton an rive.",
  "wallet.send.fee_note":
    "{spend} {unit} soti nan balans ou; {fee} anplis la kouvri frè fabrik lajan an, pou moun k ap resevwa a pa oblije peye l",
  "wallet.send.qr_too_big":
    "Jeton sa a divize sou twòp pyès pou l antre nan yon kòd QR. Pataje l oswa kopye l pito, oswa rafrechi nan fabrik lajan an pou rasanble pyès yo.",
  "wallet.send.bearer_note":
    "Moun ki gen tèks sa a nan men l, se li ki gen lajan an. Pyès yo rezève, yo pa depanse: si li pa janm rive jwenn pèsonn, ou ka repran yo nan Aktivite.",
  "wallet.send.qr_too_big_short":
    "Jeton sa a divize sou twòp pyès pou l antre nan yon kòd QR. Pataje l oswa kopye l pito.",
  "wallet.send.scan_note":
    "Di moun nan eskane l ak bous li. Ou ka toujou repran l jiskaske ou make l kòm resevwa.",
  "wallet.send.mesh_note":
    "Jeton an ale kòm yon mesaj dirèk chifre sou mesh la. Pa bezwen entènèt.",
  "wallet.send.no_peers_note":
    "Louvri paj Mesh pou jwenn aparèy toupre, oswa pataje jeton an yon lòt fason.",
  "wallet.send.send_to": "Voye bay {name}",
  "wallet.send.memo": "Nòt (opsyonèl, li ale ak jeton an)",
  "wallet.send.building": "Ap kreye…",
  "wallet.send.build": "Kreye jeton",
  "wallet.send.inexact_body":
    "Pyès ou yo pa ka fè egzakteman {amount} {unit} san entènèt. Pi piti jeton ou ka kreye se {spend} {unit}, epi san entènèt pa gen monnen: {extra} {unit} anplis la ale bay moun k ap resevwa a.",
  "wallet.send.send_amount": "Voye {amount}",
  "wallet.send.sent_to": "{amount} {unit} ale bay {name}",
  "wallet.send.sent_to_body":
    "{route} Ou ka repran l nan Aktivite jiskaske ou konfime li resevwa l, oswa jiskaske fabrik lajan an di jeton an touche.",
  "wallet.send.copy_token": "Kopye jeton",
  "wallet.send.share_token": "Pataje jeton",
  "wallet.send.open_in_wallet": "Louvri jeton sa a nan yon lòt bous",
  "wallet.send.open_in_wallet_short": "Louvri nan bous",
  "wallet.send.to_peer": "Voye jeton bay yon moun toupre",
  "wallet.send.to_peer_short": "Voye bay yon moun",
  "wallet.send.mark_delivered": "Make kòm resevwa",
  "wallet.send.they_got_it": "Li resevwa l",
  "wallet.send.keep_pending": "Kite peman sa a ap tann",
  "wallet.send.decide_later": "Deside pita",
  "wallet.send.no_peers": "Pa gen moun toupre",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Se pwòp peman pa ou sa a",
  "wallet.receive.own_payment_body":
    "Pyès sa yo toujou rezève pou yon peman ou poko regle, kidonk pa gen anyen pou ranmase. Sèvi ak “Repran” sou peman sa a pou remete yo dirèkteman nan balans ou.",
  "wallet.receive.already_have": "Deja nan bous ou",
  "wallet.receive.already_have_body":
    "Tout sa ki nan jeton sa a deja anrejistre isit la, kidonk anyen pa ajoute. Balans yo pa chanje.",
  "wallet.receive.claiming": "Toujou ap tann fabrik lajan an",
  "wallet.receive.claiming_body":
    "Ou te deja eseye ranmase jeton sa a, e fabrik lajan an poko konfime sa, kidonk anyen nouvo pa t voye. Bous la ap regle sa otomatikman. Si fabrik lajan an pa janm pran l, ou ka ranmase l ankò.",
  "wallet.receive.stored_unconfirmed":
    "Anrejistre sot nan {mint}, men poko konfime ak fabrik lajan an ({reason}).",
  "wallet.receive.offline": "san entènèt",
  "wallet.receive.redeemed_here":
    "Touche nan {mint}. Ecash sa a se pou ou sèl kounye a: kopi moun ki voye l la pa mache ankò.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Touche nan {mint}. Kounye a li pwouve se pou ou: kopi jeton sa a moun ki voye l la genyen pa mache ankò.",
  "wallet.receive.pending_unconfirmed":
    "Anrejistre sot nan {mint}, men fabrik lajan an poko konfime li pa depanse. Siyati li bon, kidonk jeton an otantik. L ap konfime ak fabrik lajan an otomatikman depi ou gen entènèt.",
  "wallet.receive.dleq_ok":
    "Siyati fabrik lajan an bon, kidonk jeton an otantik.",
  "wallet.receive.dleq_warning":
    "Toutotan li poko konfime sou entènèt, an prensip moun ki voye l la te ka depanse l yon lòt kote.",
  "wallet.receive.failed": "Pa t ka resevwa",
  "wallet.receive.title": "Resevwa ecash",
  "wallet.receive.body":
    "Kole yon jeton Cashu. Avèk entènèt, li touche nan fabrik lajan an touswit; san entènèt, li anrejistre epi l ap konfime ak fabrik lajan an otomatikman depi ou gen entènèt ankò.",
  "wallet.receive.scan": "Eskane yon kòd QR ecash",
  "wallet.receive.receiving": "Ap resevwa…",
  "wallet.receive.paste": "Kole sa ki kopye a",
  "wallet.receive.trust_mint_body":
    "Ajoute {mint} sèlman si ou fè moun ki jere l la konfyans: yon fabrik lajan kenbe Bitcoin ki garanti ecash ou. Pou ajoute l, ou bezwen entènèt yon fwa; apre sa, ou ka resevwa jeton li yo san entènèt.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap resevwa sot nan {from}… epi li touche nan bous ou.",
  "wallet.zap.title": "Voye yon zap bay yon idantite Nostr",
  "wallet.zap.not_npub": "se pa yon npub",
  "wallet.zap.bad_key": "kle pa bon",
  "wallet.zap.invalid_pubkey": "Kle piblik pa valab",
  "wallet.zap.invalid_pubkey_body":
    "Antre yon npub1… oswa yon kle piblik Nostr hex 64 karaktè.",
  "wallet.zap.sent": "Nutzap la ale",
  "wallet.zap.body":
    "Si li pibliye enfòmasyon nutzap NIP-61, ecash la kadnase sou kle li pou pèsonn lòt pa ka depanse l, epi ou pa ka repran l. Sinon, li ale kòm yon jeton ou ka repran. Y ap di ou kisa ki pase.",
  "wallet.zap.contact": "Voye zap bay {name}",
  "wallet.zap.pubkey_placeholder": "npub1… oswa hex 64 karaktè",
  "wallet.zap.sending": "Ap voye…",
  "wallet.nostr.copied_body":
    "Bay yon moun sa a, epi l ap ka voye yon zap ba ou sot nan Airhop oswa nenpòt lòt bous Nostr, san bezwen Bluetooth.",
  "wallet.nostr.copy_key": "Kopye kle Nostr ou pou moun ka voye zap ba ou",
  "wallet.nostr.your_key": "Kle Nostr ou",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Fabrik lajan ajoute",
  "wallet.mint.add_failed": "Pa t ka ajoute fabrik lajan an",
  "wallet.mint.added_named": "{name} ajoute",
  "wallet.mint.added_body":
    "{mint} bay {units}. Kle li yo anrejistre sou aparèy sa a, kidonk kounye a ou ka verifye jeton li yo menm san entènèt.",
  "wallet.mint.remove_plain":
    "Retire {mint} nan bous ou? Kle li yo ki anrejistre ap ale tou, kidonk ou p ap ka verifye jeton ki soti nan li san entènèt ankò.",
  "wallet.mint.remove_holdings":
    "{mint} kenbe:\n{holdings}\nSi ou retire l, tout sa a ap efase sou aparèy sa a. Retire lajan an oswa voye l anvan.",
  "wallet.mint.title": "Fabrik lajan",
  "wallet.mint.none_desc":
    "Yon fabrik lajan kreye ecash ou epi li touche l. Ajoute youn pou rechaje pa Lightning oswa pou aksepte jeton ki soti nan li.",
  "wallet.mint.add": "Ajoute yon fabrik lajan",
  "wallet.mint.add_body":
    "Yon fabrik lajan kenbe Bitcoin ki garanti ecash ou, kidonk chwazi youn ou ta fè konfyans ak balans ou kenbe la a. URL la verifye anvan li anrejistre. Mete pwòp fabrik lajan pa ou ak Nutshell si ou pa vle fè pèsonn konfyans.",
  "wallet.mint.consolidate_body":
    "Yon jeton ka nonmen yon sèl fabrik lajan sèlman, kidonk yon balans ki gaye sou plizyè pa ka peye yon montan ki pi gwo pase sa pi gwo a kenbe. Airhop ka deplase l: chak lòt fabrik lajan peye yon fakti Lightning fabrik ou chwazi a bay. Sa koute yon ti frè wout epi li bezwen entènèt.",
  "wallet.mint.add_short": "Ajoute fabrik lajan",
  "wallet.mint.checking": "Ap verifye…",
  "wallet.mint.remove_with_balance": "Retire fabrik lajan ki gen balans?",
  "wallet.mint.remove": "Retire fabrik lajan an",
  "wallet.mint.delete_anyway": "Efase kanmenm",
  "wallet.mint.consolidate": "Mete tout balans yo nan yon sèl fabrik lajan",
  "wallet.mint.confirm_with": "Verifye balans ak {mint}",
  "wallet.mint.available_amount": "{amount} {unit} disponib",
  "wallet.mint.move_everything_to": "Deplase tout nan {mint}",
  "wallet.mint.consolidate_title": "Deplase nan yon sèl fabrik lajan",
  "wallet.mint.moving": "Ap deplase…",
  "wallet.mint.move": "Deplase",
  "wallet.mint.moved": "Li deplase",
  "wallet.mint.moved_body":
    "{amount} {unit} nan {mint} kounye a, apre {fees} {unit} frè wout Lightning.",
  "wallet.mint.nothing_moved": "Anyen pa deplase",
  "wallet.mint.move_pending": "An wout",
  "wallet.mint.deposit_pending":
    "{amount} {unit} soti nan {mint} epi l an wout pou {target}. L ap rive depi transfè a ranmase, e bous la ap kontinye eseye sa.",
  "wallet.mint.destination": "· destinasyon",
  "wallet.mint.will_move": "· pral deplase",
  "wallet.mint.issued_by": "Soti nan",
  "wallet.mint.test_badge": "Tès",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Rechaj bous Airhop",
  "wallet.ln.invoice_failed": "Pa t ka kreye fakti a",
  "wallet.ln.price_failed": "Pa t ka jwenn pri fakti sa a",
  "wallet.ln.paid": "Li peye",
  "wallet.ln.deposit_credited":
    "Fakti a peye epi {mint} bay {amount} {unit}. Balans sa a konfime: ou ka depanse l san entènèt touswit.",
  "wallet.ln.withdrawn":
    "{amount} {unit} peye pa Lightning. Fabrik lajan an pran {fee} {unit} frè wout.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} peye pa Lightning. Fabrik lajan an pran {fee} {unit} frè wout, epi li remete {change} {unit} ki te nan rezèv la sou balans ou.",
  "wallet.ln.payment_failed": "Peman an echwe",
  "wallet.ln.deposit_body":
    "Fabrik lajan an ba ou yon fakti. Peye l ak nenpòt bous Lightning, epi sats yo tounen kòm ecash ou ka depanse san entènèt.",
  "wallet.ln.pay_invoice_for":
    "Peye fakti sa a pou {amount} {unit}. Bous la ap veye peman an e l ap ba ou ecash ou otomatikman.",
  "wallet.ln.expired_body":
    "Fakti sa a ekspire. Si ou te deja peye l, balans la ap kredite otomatikman.",
  "wallet.ln.waiting_expires": "Ap tann peman · ekspire nan {countdown}",
  "wallet.ln.withdraw_body":
    "Kole yon fakti bolt11 epi fabrik lajan an peye l ak ecash ou. Ou wè rezèv frè wout la anvan; sa wout la pa itilize tounen nan balans ou.",
  "wallet.ln.up_to": "jiska {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Peye {amount} {unit}",
  "wallet.ln.deposit_title": "Rechaje pa Lightning",
  "wallet.ln.amount_placeholder": "Montan an sats",
  "wallet.ln.requesting": "Ap mande…",
  "wallet.ln.get_invoice": "Mande fakti",
  "wallet.ln.copy_invoice": "Kopye fakti",
  "wallet.ln.open_wallet": "Louvri nan yon bous Lightning",
  "wallet.ln.open_wallet_short": "Louvri nan bous",
  "wallet.ln.waiting": "Ap tann peman…",
  "wallet.ln.new_invoice": "Kreye yon nouvo fakti",
  "wallet.ln.new_invoice_short": "Kreye fakti",
  "wallet.ln.withdraw_title": "Retire lajan sou Lightning",
  "wallet.ln.scan_invoice": "Eskane kòd QR yon fakti Lightning",
  "wallet.ln.paid_from": "Peye ak",
  "wallet.ln.invoice": "Fakti",
  "wallet.ln.routing_reserve": "Rezèv frè wout",
  "wallet.ln.reserved": "Rezève nan balans",
  "wallet.ln.paying": "Ap peye…",
  "wallet.ln.get_quote": "Mande pri",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Pa t ka mete kopi sekou a an plas",
  "wallet.backup.on": "Kopi sekou limen",
  "wallet.backup.on_body":
    "Kounye a balans ou ka rebati ak douz mo sa yo.\n\nSa lòt moun ba ou rete andeyò fraz la jiskaske ou rafrechi nan fabrik lajan an, epi rekiperasyon bezwen lis fabrik lajan ou yo, kidonk ekri l bò kote mo yo.",
  "wallet.backup.no_phrase": "Pa gen fraz anrejistre",
  "wallet.backup.no_phrase_body":
    "Fraz rekiperasyon an pa t ka li nan kofrefò aparèy la. Louvri aparèy la epi eseye ankò.",
  "wallet.backup.replace_title": "Ranplase fraz ou genyen an?",
  "wallet.backup.replace_body":
    "Ou deja gen yon fraz rekiperasyon. Si ou retabli yon lòt, li ranplase l. Ou ap toujou ka depanse pyès ansyen fraz la te kouvri yo sou aparèy sa a, men ou p ap ka retabli yo ankò, kidonk asire w ou ekri ansyen mo yo anvan ou kontinye.",
  "wallet.backup.replace": "Ranplase",
  "wallet.backup.replace_unseen_body":
    "Bous sa a deja gen yon fraz rekiperasyon, yo te fè l pou ou lè bous la te mete an plas, e pyès ou yo te kreye anba l. Si ou retabli yon lòt fraz, li ranplase l pou tout tan. Ou ap toujou ka depanse pyès yo sou aparèy sa a, epi yo pase anba nouvo fraz la pwochen fwa chak fabrik lajan rafrechi.",
  "wallet.backup.invalid_phrase": "Fraz sa a pa valab",
  "wallet.backup.invalid_phrase_body":
    "Fraz la gen yon verifikasyon entegre, e fraz sa a pa pase. Gade si gen yon mo ki mal ekri, ki manke oswa ki chanje plas.",
  "wallet.backup.not_bip39":
    "Sa yo se pa mo BIP-39: {words}. Verifye òtograf la.",
  "wallet.backup.add_mint_first": "Ajoute yon fabrik lajan anvan",
  "wallet.backup.add_mint_first_body":
    "Rekiperasyon an mache lè li mande yon fabrik lajan ki pyès li te siyen pou ou, kidonk li bezwen konnen ki fabrik lajan pou l mande. Ajoute fabrik lajan ou t ap itilize yo, epi retabli.",
  "wallet.backup.restore_failed": "Retablisman an echwe",
  "wallet.backup.phrase": "Fraz rekiperasyon",
  "wallet.backup.auth_prompt": "Pwouve se ou pou wè fraz rekiperasyon ou",
  "wallet.backup.state_unconfirmed": "Kopi sekou limen men li pa konfime",
  "wallet.backup.state_off": "Kopi sekou etenn",
  "wallet.backup.badge_on": "Limen",
  "wallet.backup.badge_unconfirmed": "Pa konfime",
  "wallet.backup.badge_off": "Etenn",
  "wallet.backup.view": "Wè fraz rekiperasyon an",
  "wallet.backup.setup": "Kreye fraz rekiperasyon",
  "wallet.backup.view_short": "Wè fraz la",
  "wallet.backup.setup_short": "Kreye",
  "wallet.backup.restore": "Retabli yon bous ak yon fraz rekiperasyon",
  "wallet.backup.restore_short": "Retabli",
  "wallet.backup.setup_title": "Kreye yon fraz rekiperasyon",
  "wallet.backup.on_body_short":
    "Balans ou ka rebati sou yon nouvo aparèy ak douz mo ou yo.",
  "wallet.backup.unconfirmed_body":
    "Ou pa t janm konfime yon kopi ekri. Kounye a mo yo egziste sèlman sou telefòn sa a, alòske yon kopi sekou fèt pou rete menm si telefòn sa a pèdi. Gade fraz la epi ekri l.",
  "wallet.backup.not_covered":
    "{amount} poko kouvri. Pyès yo ba ou pote sekrè moun ki voye yo a, kidonk yo antre anba fraz ou sèlman apre yo fin echanje. Rafrechi yon fabrik lajan pou pwoteje yo.",
  "wallet.backup.off_body":
    "Ecash ou egziste sèlman sou telefòn sa a. Si ou pèdi l, pèsonn pa ka rekipere lajan an, menm ou. Yon fraz rekiperasyon se douz mo ki ka rebati balans ou nenpòt kote.",
  "wallet.backup.about_to_see": "Ou pral wè douz mo. Se yo ki lajan an.",
  "wallet.backup.exact_order":
    "Douz mo, nan lòd egzak sa a. Nenpòt moun ki genyen yo gen balans ou.",
  "wallet.backup.verify_body":
    "Yon fraz pèsonn pa ekri pi mal pase pa gen fraz ditou, paske li sanble yon pwoteksyon ki pa la. De mo pou konfime.",
  "wallet.backup.verify_mismatch": "Sa pa koresponn. Verifye kopi ou ekri a.",
  "wallet.backup.restore_body":
    "Antre douz mo yo. Airhop rebati pyès ou yo epi li mande chak fabrik lajan kilès ladan yo li te siyen, kidonk balans la tounen sot nan dosye fabrik lajan an kenbe.",
  "wallet.backup.warn_secret":
    "Nenpòt moun ki li yo ka pran balans ou. Pa fè kapti ekran yo, epi pa anrejistre yo sou telefòn sa a.",
  "wallet.backup.warn_paper":
    "Ekri yo sou papye epi kenbe yo yon kote ki an sekirite. Airhop pa ka montre ou yo ankò si telefòn nan pèdi.",
  "wallet.backup.warn_scope":
    "Yo rebati ecash ou sèlman. Idantite ou, diskisyon ou ak kontak ou pa ladan l.",
  "wallet.backup.warn_mints":
    "Rekiperasyon an oblije mande yon fabrik lajan ki pyès li te siyen, kidonk ekri lis fabrik lajan ou yo bò kote mo yo.",
  "wallet.backup.preparing": "Ap prepare…",
  "wallet.backup.show_phrase": "Montre fraz mwen",
  "wallet.backup.your_phrase": "Fraz rekiperasyon ou",
  "wallet.backup.write_down": "Ekri mo sa yo",
  "wallet.backup.copy_phrase": "Kopye fraz rekiperasyon an",
  "wallet.backup.copy_clipboard": "Kopye",
  "wallet.backup.written_down": "Mwen ekri yo",
  "wallet.backup.check_copy": "Verifye kopi ou",
  "wallet.backup.confirm": "Konfime",
  "wallet.backup.restore_title": "Retabli ak yon fraz",
  "wallet.backup.phrase_placeholder": "douz mo, separe ak espas",
  "wallet.backup.no_mints_yet":
    "Poko gen fabrik lajan. Rekiperasyon an oblije mande yon fabrik lajan presi, kidonk ajoute sa ou t ap itilize yo anvan.",
  "wallet.backup.scanning": "Ap eskane…",
  "wallet.backup.restore_progress": "{mint} · seri kle {step} sou {total}",
  "wallet.backup.will_scan":
    "Pral eskane: {mints}. Airhop pa janm mande yon fabrik lajan ou pa ajoute, kidonk balans li rete envizib.",
  "wallet.backup.word_n": "Mo {position}",
  "wallet.backup.unreachable_mints":
    "Pa t ka jwenn: {mints}. Nenpòt balans ki la toujou egziste. Eseye ankò lè ou gen yon pi bon koneksyon.",
  "wallet.backup.nothing_recovered":
    "Anyen pa rekipere nan fabrik lajan ki eskane yo.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Make kòm resevwa?",
  "wallet.delivered.body":
    "Sa a lage {amount} {unit} pou tout tan. Si li pa t janm rive vre, ou p ap ka repran l.",
  "wallet.delivered.body_generic":
    "Sa a lage montan ki rezève a pou tout tan. Si li pa t janm rive vre, ou p ap ka repran l.",
  "wallet.delivered.cancel": "Poko",
  "wallet.delivered.confirm": "Li resevwa l",
  "wallet.reclaim.title": "Repran jeton sa a?",
  "wallet.reclaim.body":
    "{amount} {unit} tounen nan balans ou, epi jeton ou te bay la sispann mache depi Airhop ka jwenn fabrik lajan an. Si moun nan touche l anvan sa, li rete pou li.",
  "wallet.reclaim.keep": "Kite l ap tann",
  "wallet.reclaim.confirm": "Repran",
  "wallet.reclaim.claimed_title": "Li deja ranmase l",
  "wallet.reclaim.claimed_body":
    "Fabrik lajan an di jeton sa a te deja touche, kidonk {amount} {unit} rive jwenn li, e anyen pa tounen nan balans ou.",
  "wallet.copied.token_body":
    "Jeton an kopye. Li rete rezève isit la jiskaske ou make l kòm resevwa, kidonk ou ka kole l ankò si premye esè a echwe.",
  "wallet.copied.refused_token_body":
    "Jeton an kopye. Bous sa a pa konte l ankò, kidonk ou ka remèt li bay moun ki te voye l la.",
  "wallet.copied.phrase_body":
    "Kole l nan yon jesyonè modpas, epi efase sa ki kopye a. Lòt aplikasyon ka li sa ou kopye, e sou kèk aparèy li senkronize ak lòt aparèy ou yo.",
  "wallet.refresh.failed": "Rafrechisman an echwe",
  "wallet.refresh.partly": "Rafrechi an pati",
  "wallet.refresh.done": "Li rafrechi",
  "wallet.refresh.unreachable": "Pa t ka jwenn {mints}. Tout lòt bagay ajou.",
  "wallet.refresh.swapped":
    "{amount} {unit} konfime epi echanje pou ecash tou nèf.",
  "wallet.refresh.secured":
    "Kounye a fraz rekiperasyon ou kouvri {amount} {unit}.",
  "wallet.refresh.refused":
    "Fabrik lajan an refize {amount} {unit}, epi montan sa a soti nan balans ou. Aktivite kenbe jeton an.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} toujou ap tann fabrik lajan an, e l ap konfime pita.",
  "wallet.refresh.all_confirmed":
    "Tout sa ki isit la te deja konfime ak fabrik lajan an.",
  "wallet.pending.reserved_desc":
    "Kreye epi rezève, livrezon poko konfime. Pyès yo retire nan balans ou pou yo pa ka depanse de fwa.",
  "wallet.pending.locked_desc":
    "Deja kadnase sou kle moun k ap resevwa a, kidonk se li sèl ki ka depanse l. Se jis li poko rive jwenn li. Pataje jeton an pou fini.",
  "wallet.pending.show_qr": "Montre jeton sa a kòm kòd QR",
  "wallet.pending.copy_again": "Kopye jeton an ankò",
  "wallet.pending.share_again": "Pataje jeton an ankò",
  "wallet.pending.mark_delivered": "Make kòm resevwa",
  "wallet.pending.delivered": "Li rive",
  "wallet.pending.reclaim_into": "Repran jeton sa a nan balans ou",
  "wallet.activity.title": "Aktivite",
  "wallet.activity.none": "Poko gen anyen",
  "wallet.activity.none_hint":
    "Nouvo nan ecash? Peze {help} anlè a pou wè kijan li mache.",
  "wallet.activity.show_fewer": "Montre mwens peman",
  "wallet.activity.show_less": "Montre mwens",
  "wallet.activity.received_unconfirmed": "Ou resevwa, poko konfime",
  "wallet.activity.received": "Ou resevwa",
  "wallet.activity.receive_failed": "Resepsyon an echwe",
  "wallet.activity.reclaimed": "Ou repran l",
  "wallet.activity.send_failed": "Voye a echwe",
  "wallet.activity.sent": "Ou voye",
  "wallet.activity.status_pending": "ap tann",
  "wallet.activity.status_failed": "echwe",
  "wallet.activity.status_reclaimed": "yo repran l",
  "wallet.activity.status_expired": "ekspire",
  "wallet.activity.ln_deposit": "Rechaj Lightning",
  "wallet.activity.ln_withdrawal": "Retrè Lightning",
  "wallet.activity.nutzap_received": "Nutzap resevwa",
  "wallet.activity.nutzap_claiming": "Nutzap, ap ranmase",
  "wallet.activity.spent_removed": "Pyès depanse retire",
  "wallet.activity.refreshed": "Verifye ak fabrik lajan",
  "wallet.activity.refreshing": "Ap verifye ak fabrik lajan",
  "wallet.activity.copy_refused": "Kopye jeton ki refize a",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh pa konekte",
  "wallet.mesh_offline_body":
    "Sèvis mesh la pa mache, kidonk pa gen kote pou bay jeton an. Li rete rezève nan Aktivite.",
  "wallet.xfer.route_mesh": "Li ale dirèkteman sou aparèy li atravè mesh la.",
  "wallet.xfer.route_nostr":
    "Li te pi lwen pase zòn Bluetooth, kidonk li pase sou entènèt pito.",
  "wallet.xfer.route_courier":
    "Pa gen wout pou rive jwenn li kounye a. Lòt aparèy ap pote l, e y ap livre l lè youn rive jwenn li.",
  "wallet.xfer.route_queued":
    "Ou poko ka jwenn li. Li an atant, e l ap pati depi ou ka jwenn li.",
  "wallet.xfer.route_too_large_airhop":
    "Twò gwo pou pase sou entènèt oswa ak yon pòtè mesaj. L ap pati sou Bluetooth lè li tounen toupre, oswa pataje jeton an nan Aktivite pou peye l kounye a.",
  "wallet.xfer.route_too_large":
    "Twò gwo pou nenpòt wout pou rive jwenn li: yon jeton gwosè sa a rive sèlman sou yon telefòn Airhop atravè Bluetooth. Pataje l nan Aktivite pou peye l.",
  "wallet.xfer.mesh_offline_body":
    "Sèvis mesh la pa mache, kidonk pa gen okenn fason pou bay jeton an. Anyen pa soti nan balans ou.",
  "wallet.xfer.could_not_send": "Pa t ka voye",
  "wallet.xfer.inexact_body":
    "Pyès ou yo pa ka fè egzakteman {amount} {unit} san entènèt. Pi piti jeton ou ka kreye se {spend} {unit}, epi {extra} {unit} anplis la ale ba li san okenn fason pou repran l.",
  "wallet.xfer.send_amount": "Voye {amount}",
  "wallet.xfer.mesh_offline": "Mesh pa konekte",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Kadnase sou kle li epi pibliye sou Nostr. Se pou li, kit li an liy kit li pa an liy.",
  "wallet.pay.rail_nutzap_dm":
    "Kadnase sou kle li. Sèvè Nostr la pa t pran l, kidonk li ale ba li kòm yon mesaj pito.",
  "wallet.pay.rail_nutzap_undelivered":
    "Kadnase sou kle li, men anyen pa t ka pote l poko. Li an atant, e jeton an nan Aktivite.",
  "wallet.pay.final":
    "Ou pa ka repran peman ki kadnase: se kle li sèl ki ka depanse pyès sa yo kounye a.",
  "wallet.pay.reclaimable":
    "Ou ka repran l nan Aktivite jiskaske ou konfime li rive.",
  "wallet.pay.why_no_relay":
    "Voye konsa paske pa t gen koneksyon ak sèvè Nostr.",
  "wallet.pay.why_no_shared_mint":
    "Voye konsa paske ou pa gen ase lajan nan okenn fabrik lajan li aksepte.",
  "wallet.pay.why_no_nutzap_info":
    "Voye konsa paske moun k ap resevwa a pa pibliye enfòmasyon nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} bay {name}",
  "wallet.pay.thread_receipt": "Ou voye {amount} {unit}, kadnase sou kle li.",
  "wallet.pay.title": "Voye ecash",
  "wallet.pay.to": "Pou {name}",
  "wallet.pay.amount": "Montan an sats",
  "wallet.pay.memo": "Nòt (opsyonèl, piblik)",
  "wallet.pay.send": "Voye",
  "wallet.pay.sending": "Ap voye…",
  "wallet.pay.action": "Voye ecash",
  "wallet.pay.confirm_title": "Voye {amount} {unit} bay {name}?",
  "wallet.pay.confirm_final":
    "Li kadnase sou kle li. Yon fwa li ale, ou pa ka repran l.",
  "wallet.pay.confirm_reclaimable":
    "Ou ka repran l nan Aktivite jiskaske li ranmase l.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Aksè kamera",
  "wallet.scan.camera_purpose": "eskane yon kòd QR ecash",
  "wallet.scan.photo_label": "Aksè foto",
  "wallet.scan.photo_purpose": "li yon QR ecash nan yon imaj",
  "wallet.scan.no_token": "Pa gen jeton ecash nan imaj sa a.",
  "wallet.scan.no_invoice": "Pa gen fakti Lightning nan imaj sa a.",
  "wallet.scan.unreadable": "Pa t ka li imaj sa a.",
  "wallet.scan.camera_failed":
    "Kamera a pa t louvri. Fèmen lòt aplikasyon kamera yo epi eseye ankò.",
  "wallet.scan.close": "Fèmen eskanè a",
  "wallet.scan.on_device": "Se aparèy sa a ki li l; anyen pa ale okenn kote.",
  "wallet.scan.aim_token": "Vize yon kòd QR ecash.",
  "wallet.scan.aim_invoice": "Vize kòd QR yon fakti Lightning.",
  "wallet.scan.title_token": "Eskane ecash",
  "wallet.scan.title_invoice": "Eskane fakti",
  "wallet.scan.title_any": "Eskane yon kòd QR",
  "wallet.scan.aim_any": "Vize kòd QR yon jeton, yon fakti oswa yon npub.",
  "wallet.scan.no_any": "Pa gen jeton, fakti oswa npub nan imaj sa a.",
  "wallet.scan.not_usable": "Airhop pa ka itilize kòd QR sa a isit la.",
  "wallet.scan.use_camera_a11y": "Eskane ak kamera a",
  "wallet.scan.use_camera": "Sèvi ak kamera",
  "wallet.scan.pick_image_a11y": "Li yon kòd QR nan yon imaj ki anrejistre",
  "wallet.scan.pick_image": "Chwazi nan foto",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Kisa Cashu ye?",
  "wallet.explain.intro":
    "Cashu se ecash pou Bitcoin. Yon jeton se yon tèks ki vo lajan pou moun ki genyen l, yon fabrik lajan siyen l san l pa wè l, pou fabrik la pa ka konnen kiyès ki depanse kisa. Pa gen kont, pa gen idantifikasyon. Airhop pa janm kenbe lajan ou: pyès ou yo sou telefòn sa a, e se fabrik lajan ou chwazi yo ki bay yo.",
  "wallet.explain.send": "Voye",
  "wallet.explain.send_desc":
    "Fè yon montan tounen yon jeton ou ka bay yon moun toupre sou Bluetooth, oswa pataje kòm tèks. Mache san entènèt. Pyès yo rete rezève jiskaske ou konfime li rive.",
  "wallet.explain.receive": "Resevwa",
  "wallet.explain.receive_desc":
    "Kole yon jeton pou ajoute l. Avèk entènèt, li echanje nan fabrik lajan an touswit, sa ki pwouve li se pou ou. San entènèt, li anrejistre san konfimasyon, epi l ap konfime ak fabrik lajan an otomatikman depi ou gen entènèt ankò.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Peye yon idantite Nostr. Si li pibliye enfòmasyon nutzap NIP-61, ecash la kadnase sou kle li pou se li sèl ki ka depanse l. Sinon, li ale kòm yon mesaj dirèk chifre. Bezwen entènèt.",
  "wallet.explain.add_mint": "Ajoute fabrik lajan",
  "wallet.explain.add_mint_desc":
    "Anrejistre fabrik lajan ki kreye epi touche ecash ou, epi kenbe kle piblik li yo pou ou ka verifye jeton li yo san entènèt. Chwazi yon fabrik lajan ou ta fè konfyans ak balans ou kenbe la a.",
  "wallet.explain.phrase": "Fraz rekiperasyon",
  "wallet.explain.phrase_desc":
    "Pyès ou yo soti nan douz mo bous la kreye depi okòmansman, kidonk yon nouvo telefòn ka rebati balans la lè li mande fabrik lajan ou yo ki pyès yo te siyen. Toutotan ou pa wè yo epi ekri yo, yo egziste sèlman sou telefòn sa a.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Bous kadnase",
  "wallet.err.mint_unreachable": "Pa ka jwenn fabrik lajan an",
  "wallet.err.tor_blocked": "Bloke pandan Tor limen",
  "wallet.err.insufficient": "Balans pa ase",
  "wallet.err.exact_amount": "Pa ka voye montan egzak sa a",
  "wallet.err.no_mint": "Pa gen fabrik lajan",
  "wallet.err.mint_unsupported": "Fabrik lajan an pa ka fè sa",
  "wallet.err.mint_refused": "Fabrik lajan an refize",
  "wallet.err.unreadable": "Jeton pa lizib",
  "wallet.err.rejected": "Jeton refize",
  "wallet.err.already_spent": "Deja depanse",
  "wallet.err.change_pending": "Li peye, monnen an ap tann",
  "wallet.svc.mint_unreachable": "Pa t ka jwenn fabrik lajan an.",
  "wallet.svc.mint_http_error":
    "Fabrik lajan an reponn ak yon erè (HTTP {status}).",
  "wallet.svc.tor_ios": "Demann bay fabrik lajan pa pase pa Tor sou iOS.",
  "wallet.svc.tor_ios_body":
    "Sou iOS, Tor kouvri sèlman Nostr, kidonk demann sa a ta rive nan fabrik lajan an sou entènèt la san Tor, epi li ta mare adrès IP ou ak ecash sa a. Limen {setting} nan Paramèt, oswa etenn Tor anvan. Voye ak resevwa ecash sou mesh la toujou mache.",
  "wallet.svc.internet_off":
    "Entènèt etenn, kidonk pa ka jwenn fabrik lajan an.",
  "wallet.svc.internet_off_body":
    "Limen {setting} nan Paramèt. Voye ak resevwa ecash ak moun toupre toujou mache.",
  "wallet.svc.keys_uncached":
    "Kle fabrik lajan sa a pa anrejistre sou aparèy sa a.",
  "wallet.svc.keys_uncached_body":
    "Louvri bous la yon fwa lè ou gen entènèt pou jwenn yo.",
  "wallet.svc.phrase_invalid": "Fraz rekiperasyon sa a pa valab.",
  "wallet.svc.phrase_invalid_body":
    "Gade si gen yon mo ki mal ekri oswa ki manke. Fraz la gen yon verifikasyon entegre, kidonk yon sèl move mo fè tout fraz la pa valab.",
  "wallet.svc.phrase_unreadable":
    "Fraz rekiperasyon ou pa t ka li sou telefòn sa a.",
  "wallet.svc.phrase_unreadable_body":
    "Anyen pa chanje, e pa gen nouvo fraz ki fèt. Eseye ankò lè telefòn nan louvri. Pandan tan sa a, ecash ou toujou mache.",
  "wallet.svc.need_mint": "Ajoute omwen yon fabrik lajan anvan.",
  "wallet.svc.need_mint_body":
    "Rekiperasyon an mache lè li mande yon fabrik lajan ki pyès li te siyen pou ou, kidonk li bezwen konnen ki fabrik lajan pou l mande.",
  "wallet.svc.restored": "Retabli ak fraz rekiperasyon",
  "wallet.svc.storage_locked": "Memwa bous la kadnase.",
  "wallet.svc.storage_locked_body":
    "Airhop kenbe ecash ou nan yon fichye chifre ki gen kle li nan kofrefò aparèy la. Louvri aparèy la epi louvri aplikasyon an ankò.",
  "wallet.svc.bad_url": "Sa a se pa yon URL valab.",
  "wallet.svc.needs_https": "URL yon fabrik lajan dwe kòmanse ak https://.",
  "wallet.svc.refuse_http":
    "Airhop refize itilize yon fabrik lajan sou http senp.",
  "wallet.svc.refuse_http_body":
    "Nenpòt moun sou chemen rezo a ka li oswa chanje ecash ou. Sèvi ak yon fabrik lajan https://.",
  "wallet.svc.mint_not_saved": "Pa t ka anrejistre fabrik lajan an.",
  "wallet.svc.unreadable_token": "Sa a se pa yon jeton Cashu ki lizib.",
  "wallet.svc.unreadable_token_body":
    "Jeton yo kòmanse ak cashuA oswa cashuB. Verifye pa gen anyen ki koupe lè ou te kopye l.",
  "wallet.svc.keyset_unknown": "Jeton sa a sèvi ak nouvo kle fabrik lajan li.",
  "wallet.svc.keyset_unknown_body":
    "Pa ka jwenn fabrik lajan an kounye a pou chèche yo. Anyen pa pèdi: resevwa l ankò depi ou gen entènèt.",
  "wallet.svc.keyset_rotated": "Fabrik lajan an fèk chanje kle li yo.",
  "wallet.svc.keyset_rotated_body":
    "Li refize demann nan anvan anyen deplase, kidonk balans ou pa chanje. Eseye ankò nan yon minit.",
  "wallet.svc.wrong_mint":
    "Se pa fabrik lajan jeton sa a nonmen an ki siyen l.",
  "wallet.svc.wrong_mint_body":
    "Omwen siyati yon pyès pa koresponn ak kle fabrik lajan an. Anyen pa ajoute.",
  "wallet.svc.unit_mismatch": "Pyès jeton sa a yo pa nan deviz li nonmen an.",
  "wallet.svc.unit_mismatch_body":
    "Li make {label}, men kèk nan pyès li yo te bay an {actual}. Mande moun ki voye l la yon nouvo jeton. Anyen pa ajoute.",
  "wallet.svc.locked_other": "Pyès sa yo kadnase sou bous yon lòt moun.",
  "wallet.svc.locked_other_body":
    "Se sèlman moun yo te kadnase yo pou li a ki ka ranmase yo. Anyen pa ajoute.",
  "wallet.svc.coins_refused":
    "Fabrik lajan an refize pyès sa yo, kidonk yo pa konte ankò. Jeton an rete isit la si ou vle voye l tounen.",
  "wallet.svc.coins_unredeemable":
    "Pyès sa yo pa ka touche nan fabrik lajan sa a, kidonk yo pa konte ankò. Jeton an rete isit la si ou vle voye l tounen.",
  "wallet.svc.reclaim_refused":
    "Fabrik lajan an pa t vle repran pyès peman sa a, kidonk yo pa konte ankò. Jeton yo a rete isit la pou ou ka kopye l.",
  "wallet.svc.locked_ours_offline": "Peman sa a kadnase sou bous ou.",
  "wallet.svc.locked_ours_offline_body":
    "Ranmase l depi ou gen entènèt. Pèsonn lòt pa ka pran l pandan tan sa a.",
  "wallet.svc.offline_cap":
    "San entènèt, ecash ki pa konfime limite a {limit} pou chak fabrik lajan.",
  "wallet.svc.offline_unchecked": "Ou pa ka verifye ecash sa a san entènèt.",
  "wallet.svc.claim_online_body":
    "Ranmase sa a depi ou gen entènèt, lè fabrik lajan an ka konfime l.",
  "wallet.svc.already_spent": "Ecash sa a deja depanse.",
  "wallet.svc.already_spent_body":
    "Moun ki voye jeton sa a te touche l anvan, oswa li te voye menm jeton an bay yon lòt moun.",
  "wallet.svc.amount_positive": "Antre yon montan ki pi gwo pase zewo.",
  "wallet.svc.coins_raced": "Yon lòt peman fèk sèvi ak pyès sa yo.",
  "wallet.svc.coins_raced_body":
    "Anyen pa soti nan balans ou. Eseye ankò, e bous la ap chwazi lòt pyès.",
  "wallet.svc.no_ecash": "Poko gen ecash.",
  "wallet.svc.no_ecash_body":
    "Ajoute yon fabrik lajan epi rechaje pa Lightning, oswa resevwa yon jeton nan men yon moun.",
  "wallet.svc.split_across_mints": "Balans ou divize sou plizyè fabrik lajan.",
  "wallet.svc.mint_says_spent": "Fabrik lajan an di ecash sa a deja depanse.",
  "wallet.svc.issue_against_invoice": "bay ecash pou yon fakti Lightning",
  "wallet.svc.pay_invoice": "peye yon fakti Lightning",
  "wallet.svc.unknown_deposit": "Rechaj enkoni.",
  "wallet.svc.invoice_expired_before": "Fakti a ekspire anvan li te peye.",
  "wallet.svc.invoice_expired": "Fakti sa a ekspire.",
  "wallet.svc.invoice_unpaid": "Fakti a poko peye.",
  "wallet.svc.payment_unknown_after":
    "{reason} Estati peman an enkoni; l ap verifye ankò nan pwochen rafrechisman an.",
  "wallet.svc.melt_change_pending": "Fakti ou a peye.",
  "wallet.svc.melt_change_pending_body":
    "Fabrik lajan an poko remèt frè wout ki pa t itilize a. L ap ranmase otomatikman nan pwochen rafrechisman an, e anyen pa pèdi pandan tan sa a.",
  "wallet.svc.mint_did_not_pay":
    "Fabrik lajan an pa t peye fakti sa a. Balans ou pa chanje.",
  "wallet.svc.not_an_invoice": "Sa a se pa yon fakti Lightning.",
  "wallet.svc.not_an_invoice_body": "Kole yon fakti bolt11 ki kòmanse ak lnbc.",
  "wallet.svc.insufficient_for_invoice": "Balans ou pa ase pou fakti sa a.",
  "wallet.svc.coins_raced_invoice_body":
    "Anyen pa soti nan balans ou, e fakti a pa t peye. Eseye ankò.",
  "wallet.svc.same_mint": "Chwazi yon lòt fabrik lajan kòm destinasyon.",
  "wallet.svc.same_mint_body":
    "Sous la ak destinasyon an se menm fabrik lajan an, kidonk pa gen anyen pou deplase.",
  "wallet.svc.quote_failed_retried":
    "Pri a pa mache, rasanbleman an eseye ankò",
  "wallet.svc.amount_unfit_retried":
    "Montan an pa t koresponn, rasanbleman an eseye ankò",
  "wallet.svc.cannot_size": "Pa t ka kalkile montan transfè sa a.",
  "wallet.svc.insufficient_at_mint": "Pa gen ase balans nan {mint}.",
  "wallet.svc.inexact_title":
    "Pyès ou yo pa ka fè egzakteman {amount} {unit} san entènèt.",
  "wallet.svc.inexact_detail":
    "Pi piti jeton ou ka voye se {spend} {unit}. San entènèt pa gen monnen, kidonk {extra} {unit} anplis la ale bay moun k ap resevwa a.",
  "wallet.svc.spend_changed":
    "Peman sa a ta pran {spend} {unit} kounye a, plis pase sa ou te dakò.",
  "wallet.svc.spend_changed_body":
    "Pyès ou yo chanje pandan ou t ap deside. Anyen pa voye. Eseye ankò pou wè nouvo montan an.",
  "wallet.svc.no_single_mint":
    "Pa gen yon sèl fabrik lajan ki kenbe {amount} {unit}. Ecash ki soti nan diferan fabrik lajan pa ka mete ansanm nan yon sèl jeton: rasanble l nan yon sèl fabrik lajan anvan, oswa voye l an plizyè montan apa.",
  "wallet.svc.have_tried_send":
    "Ou gen {total} {unit}, e ou eseye voye {amount}.",
  "wallet.svc.invoice_needs":
    "Fakti sa a bezwen {total} {unit} avèk rezèv frè wout la, e ou gen {balance}.",
  "wallet.svc.nothing_to_move": "{mint} pa gen {unit} pou deplase.",
  "wallet.svc.consolidate_memo": "Rasanble sot nan {mint}",
  "wallet.svc.cannot_size_detail":
    "Apre frè wout Lightning, {from} pa ka deplase yon montan ki itil nan {to}. Eseye deplase yon montan presi ki pi piti pito.",
  "wallet.svc.mint_cannot": "{mint} pa ka {action}.",
  "wallet.svc.no_nut": "Fabrik lajan an pa anonse NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "Peman sa a nonmen yon fabrik lajan ou pa itilize.",
  "wallet.svc.unknown_mint_body":
    "Ajoute fabrik lajan an ou menm anvan si ou fè l konfyans; anyen pa touche nan yon fabrik lajan ou pa chwazi.",
  "wallet.svc.locked_undelivered":
    "Kadnase sou kle li men poko livre. Pataje jeton tranzaksyon sa a pou fini l.",
  "wallet.svc.swap_lost":
    "Fabrik lajan an pa janm fini echanj sa a, kidonk li pa bay anyen pou li.",
  "wallet.svc.mint_lost":
    "Fabrik lajan an te bay rechaj sa a, men pyès li yo pa t ka rebati. Si ou retabli ak fraz rekiperasyon ou, w ap rekipere yo.",
  "wallet.svc.swap_unreadable":
    "Echanj sa a te anrejistre nan yon fòma vèsyon sa a pa ka refè.",
  "wallet.svc.lock_in_doubt": "Peman sa a ka pase, oswa li ka pa pase.",
  "wallet.svc.lock_in_doubt_body":
    "Anyen lòt pa voye. Pyès yo kenbe jiskaske fabrik lajan an konfime rezilta a. Si l pase, jeton kadnase a ap parèt nan Aktivite pou ou bay li. Si l pa pase, pyès yo ap tounen.",
  "wallet.svc.send_spent_by_swap":
    "Pyès sa yo te echanje tounen nan bous ou anvan yo ranmase jeton sa a, kidonk pèsonn pa ka ranmase l ankò. Valè a nan balans ou.",
  "wallet.svc.payment_in_doubt_body":
    "Pyès yo kenbe jiskaske fabrik lajan an konfime rezilta a, e sa ap verifye ankò nan pwochen rafrechisman an. Pa peye fakti sa a ankò anvan sa.",
  "wallet.svc.mint_removed":
    "Ou retire fabrik lajan sa a, kidonk sa a pa swiv ankò.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Verifye ak QR",
  "contacts.qr.keys_unverified": "Kle yo rive, pa verifye",
  "contacts.qr.not_verified": "Poko verifye",
  "contacts.qr.message": "Voye mesaj",
  "contacts.qr.add": "Ajoute kontak",
  "contacts.qr.scan_title": "Eskane kòd QR",
  "contacts.qr.aim": "Vize kòd QR li ak kamera ou",
  "contacts.qr.add_desc": "Jwenn yon moun ki pa toupre sou mesh la.",
  "contacts.qr.peer_id_hint":
    "Yon ID mesh gen 16 karaktè. Yon kòd kontak kòmanse ak airhop:.",
  "contacts.qr.or_scan": "oswa eskane QR li",
  "contacts.qr.trust_note":
    "Se sèlman yon QR ou eskane ak kamera ou ki verifye kle li. Yon kòd ou kole pote kle li yo, men li pa pwouve se li ki voye l.",
  "contacts.qr.peer_id": "ID mesh oswa kòd kontak",
  "contacts.qr.peer_id_placeholder": "Kole yon ID oswa yon kòd kontak",
  "contacts.qr.scan_camera_a11y": "Eskane kòd QR ak kamera a",
  "contacts.qr.scan_camera_desc": "Sèvi ak kamera ou",
  "contacts.qr.upload_a11y": "Chwazi yon imaj QR nan galri a",
  "contacts.qr.upload": "Chwazi nan galri a",
  "contacts.qr.upload_desc": "Chwazi yon imaj QR ki anrejistre",
  "contacts.qr.scan_a11y": "Ajoute kontak lè w eskane yon kòd QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Kole yon ID mesh 16 karaktè, yon lyen airhop://peer/…, oswa yon kòd kontak.",
  "contacts.scan.camera_label": "Aksè kamera",
  "contacts.scan.camera_purpose": "eskane kòd QR yon kontak",
  "contacts.scan.camera_needed":
    "Ou bezwen aksè kamera pou eskane. Ou ka toujou ajoute ak ID mesh.",
  "contacts.scan.camera_failed":
    "Kamera a pa t louvri. Fèmen lòt aplikasyon kamera yo epi eseye ankò.",
  "contacts.scan.photo_label": "Aksè foto",
  "contacts.scan.photo_purpose": "eskane yon kòd QR ou anrejistre",
  "contacts.scan.photo_needed":
    "Ou bezwen aksè foto pou chwazi yon imaj. Ou ka toujou ajoute ak ID mesh.",
  "contacts.scan.no_qr": "Pa gen kòd QR Airhop nan imaj sa a.",
  "contacts.scan.unreadable": "Pa t ka li yon kòd QR nan imaj sa a.",
  "contacts.scan.bitchat_expired":
    "Kòd bitchat sa a ekspire. Mande l louvri QR li ankò.",
  "contacts.scan.tampered":
    "Kòd QR sa a pa valab: kle li yo pa bon. Petèt yon moun te modifye l.",
  "contacts.scan.key_conflict":
    "Ou deja gen yon lòt kle pou li, kidonk anyen pa chanje. Eskane kòd li fas a fas pou ranplase l.",
  "contacts.scan.already_added": "Deja nan kontak ou",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Ap tann aksè kamera…",
  "contacts.verify.camera_off": "Kamera a etenn",
  "contacts.verify.open_settings": "Louvri Paramèt",
  "contacts.verify.verified": "Verifye",
  "contacts.verify.different": "Se yon lòt kontak",
  "contacts.verify.scan_again": "Eskane ankò",
  "contacts.verify.failed": "Pa t ka verifye",
  "contacts.verify.done": "Fini",
  "contacts.verify.title": "Verifye {name}",
  "contacts.verify.aim": "Vize kòd QR li ak kamera ou",
  "contacts.verify.camera_off_body":
    "Limen aksè kamera nan Paramèt pou verifye ak QR.",
  "contacts.verify.match_body":
    "Kle {name} koresponn. Ou ka fè kontak sa a konfyans.",
  "contacts.verify.different_body":
    "QR sa a se pou yon lòt moun. Mande {name} montre pwòp kòd pa li.",
  "contacts.verify.tampered_body":
    "QR sa a sanble yon moun te modifye l: kle li yo pa bon.",
  "contacts.verify.choose_title": "Kijan ou vle verifye?",
  "contacts.verify.choose_body":
    "Toude konfime kle ki sou telefòn sa a se vre kle {name}.",
  "contacts.verify.method_scan": "Eskane kòd li",
  "contacts.verify.method_scan_sub": "Li la avè ou",
  "contacts.verify.method_compare": "Konpare yon kòd",
  "contacts.verify.method_compare_sub": "Li l pou youn lòt nan yon apèl",
  "contacts.verify.no_keys":
    "Poko gen kle pou kontak sa a. Voye l yon mesaj, oswa eskane kòd li lè ou wè l.",
  "contacts.verify.compare_title": "Li sa yo pou youn lòt",
  "contacts.verify.compare_body":
    "Li kòd ou a bay {name} pou li verifye l sou telefòn li. Apre sa, verifye kòd li di ou a koresponn ak kòd pa li ki isit la. Chak moun make lòt la verifye sou pwòp telefòn pa li. bitchat pa montre mo sa yo, kidonk eskane kòd li pito.",
  "contacts.verify.your_code": "Kòd ou",
  "contacts.verify.their_code": "Kòd pa li",
  "contacts.verify.codes_match": "Kòd pa li a koresponn",
  "contacts.verify.codes_differ": "Kòd pa li a pa koresponn",
  "contacts.verify.codes_differ_body":
    "Kle ki sou telefòn sa a ka pa pou {name}. Eskane kòd li fas a fas anvan ou fè diskisyon sa a konfyans.",
  "contacts.verify.compared_body":
    "Kòd {name} te li a koresponn, kidonk li verifye sou telefòn sa a. Li make ou verifye sou telefòn pa li.",

  // ---- Settings: shared chrome ----
  "settings.back": "Retounen",
  "settings.opens_externally": "{label}, ap louvri deyò aplikasyon an",
  "settings.share_peer_id": "Pataje ID mesh ou",
  "settings.share_id_short": "Pataje ID",
  "settings.share_app": "Pataje aplikasyon Airhop la",
  "settings.share_app_short": "Pataje aplikasyon",
  "settings.share_app_dialog": "Jwenn Airhop",
  "settings.share_app_unsupported": "Pa ka pataje enstalasyon sa a",
  "settings.share_app_unsupported_body":
    "Kopi Airhop sa a enstale an plizyè moso, kidonk li pa ka pataje kòm yon sèl fichye. Pito telechaje vèsyon ki fèt an yon sèl fichye a sou GitHub Releases.",
  "settings.peer_id_sheet.title": "ID mesh ou",
  "settings.peer_id_sheet.copy": "Kopye ID mesh la",
  "settings.peer_id_sheet.note":
    "Sa mache sèlman lè nou toude nan zòn Bluetooth. Pou yon moun ka voye mesaj ba ou kèlkeswa kote l ye, pito pataje kòd QR ou.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Chèche yon paramèt…",
  "settings.search.a11y": "Chèche nan paramèt yo",
  "settings.search.close": "Fèmen rechèch la",
  "settings.search.clear": "Efase rechèch la",
  "settings.search.hint": "Jwenn yon paramèt pa non l, kèlkeswa kote l ye.",
  "settings.search.no_results": "Pa gen paramèt ki koresponn ak “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Jeneral",
  "settings.section.general_desc":
    "Fonksyon opsyonèl, anile voye a, medya, remete pa defo",
  "settings.section.privacy": "Vi prive ak sekirite",
  "settings.section.privacy_desc":
    "Kadna aplikasyon, notifikasyon, moun ki bloke",
  "settings.section.network": "Rezo ak sèvè",
  "settings.section.network_desc":
    "Wout entènèt, sèvè Nostr, konpatibilite bitchat",
  "settings.section.storage": "Memwa ak done",
  "settings.section.storage_desc": "Itilizasyon ak kach",
  "settings.section.permissions": "Pèmisyon",
  "settings.section.permissions_desc":
    "Bluetooth, lokalizasyon, notifikasyon, kamera, mikwofòn",
  "settings.section.diagnostics": "Enfòmasyon teknik",
  "settings.section.diagnostics_desc": "Eta koneksyon ak aparèy ki toupre",
  "settings.section.appearance": "Aparans",
  "settings.section.appearance_desc": "Tèm ak lang",
  "settings.section.help": "Èd ak opinyon",
  "settings.section.help_desc":
    "Kontakte nou, siyale yon pwoblèm, oswa li kesyon moun poze souvan",
  "settings.section.support": "Sipò",
  "settings.section.support_desc": "Ede devlopman an kontinye",
  "settings.section.about": "Konsènan Airhop",
  "settings.section.about_desc": "Vèsyon, chanjman, ak kòd sous",

  // ---- Settings: group headings ----
  "settings.group.messages": "Mesaj",
  "settings.group.media": "Medya",
  "settings.group.reset": "Remete pa defo",
  "settings.group.always_on": "Toujou limen",
  "settings.group.lock": "Kadna aplikasyon",
  "settings.group.notifications": "Notifikasyon",
  "settings.group.blocked": "Bloke",
  "settings.group.internet": "Entènèt",
  "settings.group.local": "Lokal",
  "settings.group.transports": "Mwayen koneksyon",
  "settings.group.nearby": "Toupre",
  "settings.group.sync": "Senkronizasyon",
  "settings.group.theme": "Tèm",
  "settings.group.language": "Lang",

  // ---- Settings: general ----
  "settings.general.undo": "Anile voye a",
  "settings.general.undo_a11y": "Anile voye a: {value}",
  "settings.general.quality_a11y": "Mete kalite voye a sou {value}",
  "settings.general.undo_desc":
    "Kenbe yon mesaj ou voye pou yon ti moman, konsa ou ka anile l anvan l pati",
  "settings.general.undo_off_desc": "Voye touswit, san anile",
  "settings.general.undo_2": "2 segonn",
  "settings.general.undo_2_desc": "Yon ti chans rapid pou anile l",
  "settings.general.undo_10": "10 segonn",
  "settings.general.undo_10_desc": "Tan ki pi long lan",
  "settings.general.quality": "Kalite voye",
  "settings.general.quality_desc":
    "Sa aplike pou foto ou voye depi kamera oswa galri ou. Nenpòt jan, chak foto ajiste pou l pase nan mesh la.",
  "settings.general.quality_low": "Ba",
  "settings.general.quality_low_desc": "Foto pi piti, pi rapid pou voye",
  "settings.general.quality_medium": "Mwayen",
  "settings.general.quality_medium_desc": "Ekilib ant detay ak vitès",
  "settings.general.quality_high": "Wo",
  "settings.general.quality_high_desc": "Kenbe plis detay",
  "settings.general.show_media": "Montre medya otomatikman",
  "settings.general.show_media_desc":
    "Foto ak videyo parèt nan diskisyon an, oswa yo rete kache jiskaske ou peze sou yo",
  "settings.general.spam_filter": "Filt spam",
  "settings.general.spam_filter_desc":
    "Kache mesaj piblik moun ki poste twò vit, ki repete menm bagay oswa ki voye twòp lyen. Mesaj prive pa janm filtre.",
  "settings.general.reset": "Remete paramèt yo pa defo",
  "settings.general.media_retention": "Kenbe medya pandan",
  "settings.general.media_retention_desc":
    "Foto, videyo, mesaj vwa ak fichye efase apre tan ou chwazi a",
  "settings.general.media_retention_sheet":
    "Chwazi konbyen tan medya rete sou aparèy sa a. Medya ki efase pa ka rekipere.",
  "settings.general.retention_7_desc":
    "Mwens bagay ki rete dèyè. Pi bon si se telefòn nan menm ki danje a.",
  "settings.general.retention_14_desc":
    "Yon mwayen tèm pou yon semèn oswa de san siyal.",
  "settings.general.retention_30_desc":
    "Kenbe diskisyon yo lizib pi lontan, epi li kenbe plis bagay nan memwa.",
  "settings.general.message_retention": "Mesaj ki disparèt",
  "settings.general.message_retention_default":
    "Delè pa defo pou nouvo diskisyon",
  "settings.general.message_retention_default_desc":
    "Pou nouvo mesaj dirèk, ak pou sal, chanèl ak gwoup sou telefòn sa a",
  "settings.general.message_retention_default_sheet":
    "Nouvo mesaj dirèk kòmanse ak delè sa a, epi nenpòt nan de moun yo ka chanje l nan diskisyon an. Sal, chanèl ak gwoup swiv li sou telefòn sa a sèlman, apati lè chak mesaj rive. Pa gen mwayen pou anpeche kapti ekran, epi peman yo voye ba ou nan yon mesaj dirèk rete jiskaske ou ranmase yo.",
  "settings.general.message_retention_off_desc":
    "Mesaj yo rete jiskaske ou vide diskisyon an oswa ou kite l",
  "settings.general.message_retention_1_desc":
    "Mwens bagay ki rete dèyè, si se telefòn nan menm ki danje a",
  "settings.general.message_retention_7_desc":
    "Yon semèn pou w li yo, apre sa yo disparèt",
  "settings.general.message_retention_30_desc":
    "Kenbe diskisyon yo lizib pi lontan",
  "settings.general.message_retention_confirm_title": "Efase ansyen mesaj yo?",
  "settings.general.message_retention_confirm_1":
    "Mesaj ki gen plis pase 1 jou nan sal, chanèl, gwoup ak diskisyon ki te kòmanse nan yon chanèl zòn ap efase sou telefòn sa a kounye a, ansanm ak medya yo. Lòt mesaj dirèk yo kenbe pwòp delè pa yo. Ou pa ka defèt sa.",
  "settings.general.message_retention_confirm_7":
    "Mesaj ki gen plis pase 7 jou nan sal, chanèl, gwoup ak diskisyon ki te kòmanse nan yon chanèl zòn ap efase sou telefòn sa a kounye a, ansanm ak medya yo. Lòt mesaj dirèk yo kenbe pwòp delè pa yo. Ou pa ka defèt sa.",
  "settings.general.message_retention_confirm_30":
    "Mesaj ki gen plis pase 30 jou nan sal, chanèl, gwoup ak diskisyon ki te kòmanse nan yon chanèl zòn ap efase sou telefòn sa a kounye a, ansanm ak medya yo. Lòt mesaj dirèk yo kenbe pwòp delè pa yo. Ou pa ka defèt sa.",
  "settings.general.reset_desc":
    "Remete preferans yo jan yo te ye pa defo, san manyen idantite, mesaj, kontak ak bous ou",
  "settings.general.reset_title": "Remete paramèt yo pa defo?",
  "settings.general.reset_body":
    "Preferans yo retounen jan yo te ye pa defo, tankou aparans, lang, notifikasyon, anile voye a, ak koneksyon (pòtay, pon, sèvè). Kadna aplikasyon, konbyen tan mesaj ak medya rete, bouton entènèt la, Tor ak pon Tor yo, ak estati ou rete jan ou te mete yo. Idantite, mesaj, kontak ak bous ou pa chanje.",
  "settings.general.reset_confirm": "Remete pa defo",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Pwoteksyon ansyen mesaj",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet toujou limen pou mesaj dirèk",
  "settings.security.signed_packets": "Pakè siyen",
  "settings.security.signed_packets_desc": "Chak pakè siyen ak Ed25519",
  "settings.security.hide_previews": "Kache apèsi notifikasyon yo",
  "settings.security.hide_previews_desc":
    "Pa kite moun ki voye a ak mesaj la parèt sou ekran kadnase a, ki montre yo san ou pa louvri telefòn nan",
  "settings.security.ring_alerts": "Alèt sonnri",
  "settings.security.ring_alerts_desc":
    "Bouton prensipal pou “Sonnen”. Lè l etenn, li refize tout sonnri yon sèl kou, kèlkeswa sa ou te pèmèt chak kontak.",
  "settings.security.background_notice": "Notifikasyon aryèplan",
  "settings.security.background_notice_desc":
    "Fè l silans oswa kache l. Alèt mesaj yo rete limen.",
  "settings.security.no_blocked": "Pa gen moun ki bloke",
  "settings.security.no_blocked_desc":
    "Moun ki bloke pa ka voye mesaj ba ou ni parèt nan paj Mesh",
  "settings.security.unblock_title": "Debloke moun sa a",
  "settings.security.unblock": "Debloke",
  "settings.security.unblock_peer": "Debloke {name}",
  "settings.security.unblock_body":
    "{name} ap ka voye mesaj ba ou ankò, epi l ap parèt ankò nan paj Mesh lè l toupre.",
  "settings.security.app_lock": "Kadnase Airhop",
  "settings.security.app_lock_desc":
    "Mande kadna ekran telefòn ou (Face ID, anprent dwèt oswa kòd) pou louvri Airhop. Si yo janm retire kadna ekran an, opsyon sa a etenn poukont li olye l fèmen w deyò.",
  "settings.security.app_lock_auth_prompt":
    "Pwouve se ou pou limen kadna aplikasyon an",
  "settings.security.app_lock_after": "Kadnase otomatikman",
  "settings.security.app_lock_after_desc":
    "Konbyen tan Airhop ka rete an aryèplan anvan l mande ankò.",
  "settings.security.lock_immediately": "Touswit",
  "settings.security.lock_after_1m": "Apre 1 minit",
  "settings.security.lock_after_5m": "Apre 5 minit",
  "settings.security.lock_after_30m": "Apre 30 minit",
  "settings.security.app_lock_no_screen_lock": "Mete yon kadna ekran anvan",
  "settings.security.app_lock_no_screen_lock_body":
    "Kadna aplikasyon an louvri Airhop ak pwòp kadna ekran telefòn ou, epi telefòn sa a pa genyen youn. Mete yon kòd, yon PIN oswa yon desen nan paramèt telefòn nan, apre sa limen opsyon sa a.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Wout entènèt",
  "settings.network.internet_desc":
    "Kontinye pa sèvè Nostr lè pa gen moun nan mesh la toupre",
  "settings.network.internet_off_title": "Etenn entènèt la?",
  "settings.network.internet_off_body":
    "Airhop ap mache sou Bluetooth sèlman. Li sispann kontakte tout sèvè Nostr, epi Tor, pòtay entènèt la ak pon mesh la kanpe jiskaske entènèt la limen ankò. Diskisyon Bluetooth ak moun toupre yo kontinye mache.",
  "settings.network.turn_off": "Etenn",
  "settings.network.discovery": "Dekouvèt sèvè pa zòn",
  "settings.network.discovery_desc":
    "Chwazi otomatikman sèvè ki pi pre pou yon kaz, pami 300+ sèvè ki gaye toupatou",
  "settings.network.discovery_needs_relay": "Ajoute yon sèvè pèsonalize anvan",
  "settings.network.discovery_needs_relay_body":
    "Se dekouvèt otomatik la ki montre Airhop sèvè ki pi pre yo. Etenn li gen sans sèlman lè ou fin mete pwòp sèvè pa w anba a, kidonk ajoute omwen youn anvan.",
  "settings.network.custom_only_title": "Itilize sèlman sèvè pèsonalize ou yo?",
  "settings.network.custom_only_body":
    "Chanèl zòn yo ak pon mesh la ap sispann chwazi sèvè ki pi pre yo otomatikman, y ap itilize sèlman sa ou ajoute yo. Sa ka diminye kantite moun ou rive jwenn, epi ou ka sispann kontre itilizatè bitchat, ki rasanble sou sèvè ki pi pre yo.",
  "settings.network.custom": "Sèvè pèsonalize",
  "settings.network.custom_desc":
    "Ajoute pwòp sèvè pa w pou chanèl zòn yo ak pon mesh la",
  "settings.network.dm_relays": "Sèvè mesaj",
  "settings.network.dm_relays_desc":
    "Mesaj dirèk ak chanèl prive toujou itilize sèvè sa yo. Sèvè pèsonalize yo pa chanje yo.",
  "settings.network.discovery_back_on": "Dekouvèt sèvè pa zòn limen ankò",
  "settings.network.discovery_back_on_body":
    "Se te dènye sèvè pèsonalize ou. Chanèl zòn yo bezwen yon kote pou pibliye, kidonk Airhop ap chwazi sèvè ki pi pre yo otomatikman ankò.",
  "settings.network.add_relay": "Ajoute sèvè",
  "settings.network.remove_relay": "Retire {url}",
  "settings.network.add_short": "Ajoute",
  "settings.network.relay_duplicate": "Sèvè sa a deja nan lis ou.",
  "settings.network.relay_invalid":
    "Antre yon adrès sèvè ki valid, pa egzanp relay.example.com. Ou bezwen yon pò sèlman si sèvè a pa itilize pò pa defo a. Adrès IP ak non lokal pa otorize.",
  "settings.network.lan": "Rezo lokal",
  "settings.network.lan_desc":
    "Jwenn moun ki sou menm Wi-Fi, menm ant iPhone ak Android. Lòt aparèy sou rezo a ka wè w ap itilize Airhop.",
  "settings.network.lan_searching": "Pa gen aparèy Airhop sou rezo sa a",
  "settings.network.lan_active": "Konekte sou rezo sa a",
  "settings.network.lan_unavailable": "Pa sou yon rezo Wi-Fi",
  "settings.network.lan_permission": "Aksè rezo lokal etenn pou Airhop",
  "settings.network.lan_unsupported": "Pa disponib sou aparèy sa a",
  "settings.network.lan_foreground":
    "Kanpe lè Airhop an aryèplan. Bluetooth kontinye mache.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Transfè foto ak fichye pi rapid ant de telefòn ki sou menm platfòm. Nenpòt jan, Bluetooth pote tout bagay.",
  "settings.network.wifi_unstable":
    "An poz. Li te kontinye deranje Wi-Fi sou telefòn sa a. Etenn li epi relimen l pou eseye ankò.",
  "settings.network.wifi_pair": "Asosyasyon",
  "settings.network.wifi_paired": "Aparèy asosye",
  "settings.network.wifi_pair_find": "Jwenn yon aparèy",
  "settings.network.wifi_pair_find_desc":
    "Chèche yon iPhone toupre k ap montre tèt li. Toude telefòn yo bezwen iOS 26 oswa pi resan.",
  "settings.network.wifi_pair_show": "Montre iPhone sa a",
  "settings.network.wifi_pair_show_desc":
    "Kite yon iPhone toupre jwenn sa a. Youn nan nou chèche, lòt la montre tèt li, an menm tan.",
  "settings.network.wifi_pair_find_action": "Chwazi yon iPhone toupre",
  "settings.network.wifi_pair_show_action": "Fè lòt moun ka jwenn iPhone sa a",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware pa disponib kounye a",
  "settings.network.wifi_pair_forget":
    "Retire yon asosyasyon nan aplikasyon Paramèt la",
  "settings.network.bitchat": "Konpatibilite bitchat",
  "settings.network.bitchat_desc":
    "Menm mesh BLE ak bitchat, yo mache ansanm nèt. Sa toujou limen, li pa ka etenn.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Mache an aryèplan",
  "settings.conn.background_desc": "Kenbe mesh la ap mache lè Airhop fèmen",
  "settings.conn.background_on_title": "Kenbe mesh la ap mache?",
  "settings.conn.background_on_body":
    "Airhop kontinye pase mesaj ak resevwa lè l fèmen, konsa mesaj rive menm lè ou pa la. Android montre yon notifikasyon pèmanan pandan l ap fè sa.",
  "settings.conn.background_off_title": "Kanpe mesh la lè Airhop fèmen?",
  "settings.conn.background_off_body":
    "Mesaj ap rive sèlman lè Airhop louvri, epi telefòn sa a sispann pase mesaj pou moun toupre. Notifikasyon pèmanan an disparèt.",
  "settings.conn.autostart": "Demare otomatikman",
  "settings.conn.autostart_desc": "Relanse mesh la apre telefòn ou redemare",
  "settings.conn.autostart_on_title":
    "Demare Airhop apre telefòn nan redemare?",
  "settings.conn.autostart_on_body":
    "Airhop ap demare poukont li epi retounen nan mesh la pwochen fwa telefòn ou redemare, san okenn notifikasyon jiskaske sa fèt. Gen kèk fabrikan telefòn ki bloke sa sof si ou pèmèt li tou nan pwòp paramèt batri pa yo.",
  "settings.conn.autostart_off_title":
    "Sispann demare apre telefòn nan redemare?",
  "settings.conn.autostart_off_body":
    "Airhop ap rete fèmen apre telefòn ou redemare, jiskaske ou louvri l ou menm.",
  "settings.conn.live_voice": "Vwa an dirèk",
  "settings.conn.live_voice_desc":
    "Pale ak moun toupre tankou ak yon walkie-talkie",
  "settings.conn.live_voice_on_title": "Limen vwa an dirèk?",
  "settings.conn.live_voice_on_body":
    "Lè w kenbe mikwofòn nan, vwa ou ale jwenn tout moun nan zòn Bluetooth pandan w ap pale, epi vwa pa yo jwe sou telefòn ou. Lè w lage l, menm odyo a ale tou kòm yon mesaj vwa.",
  "settings.conn.live_voice_off_title": "Etenn vwa an dirèk?",
  "settings.conn.live_voice_off_body":
    "Ou pa ka pale an dirèk ankò, epi vwa an dirèk lòt moun pa jwe. Li toujou rive kòm yon mesaj vwa.",
  "settings.conn.live_video": "Videyo an dirèk",
  "settings.conn.live_video_desc":
    "Difize kamera ou bay moun toupre, epi gade pa yo",
  "settings.conn.live_video_on_title": "Limen videyo an dirèk?",
  "settings.conn.live_video_on_body":
    "Ou ka difize an dirèk depi kamera a bay moun nan zòn Bluetooth, epi difizyon pa yo parèt nan diskisyon ou yo e yo anrejistre sou telefòn sa a.",
  "settings.conn.live_video_off_title": "Etenn videyo an dirèk?",
  "settings.conn.live_video_off_body":
    "Ou pa ka difize an dirèk ankò, epi difizyon lòt moun pa parèt ni anrejistre. Yon difizyon kout toujou rive kòm yon videyo nòmal.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Wout Tor",
  "settings.conn.tor_desc": "Fè trafik Nostr pase atravè Tor pou plis vi prive",
  "settings.conn.tor_on_title": "Fè trafik Nostr pase atravè Tor?",
  "settings.conn.tor_on_body":
    "Sèvè Nostr yo pa wè adrès IP ou ankò. Koneksyon an pran plis tan epi mesaj rive pi dousman. Sa pa afekte Bluetooth.",
  "settings.conn.tor_off_title": "Etenn wout Tor?",
  "settings.conn.tor_off_body":
    "Trafik Nostr retounen sou koneksyon nòmal ou, kidonk sèvè yo wè adrès IP ou ankò. Nan toude ka yo, sa pa afekte Bluetooth.",
  "settings.conn.tor_unavailable": "Wout Tor pa disponib nan vèsyon sa a.",
  "settings.conn.tor_timeout":
    "Tor poko konekte. Li rete limen epi l kontinye eseye; paj Mesh ap di lè l ap mache, oswa si rezo sa a ap bloke l.",
  "settings.conn.tor_failed":
    "Tor pa t ka demare. Eseye ankò nan yon ti moman.",
  "settings.conn.tor_bad_bridges":
    "Tor pa t ka itilize liy pon sa yo. Tcheke yo, oswa chwazi yon lòt koneksyon.",
  "settings.conn.tor_port_busy":
    "Yon lòt aplikasyon ap itilize pò Tor bezwen an, souvan yon lòt aplikasyon k ap fè Tor mache. Fèmen l, apre sa eseye ankò.",
  "settings.tor.status": "Eta Tor",
  "settings.tor.connection": "Koneksyon",
  "settings.tor.mode_off": "Dirèk",
  "settings.tor.mode_off_desc":
    "Konekte dirèkteman ak Tor. Pi rapid, men nenpòt moun k ap siveye rezo sa a ka wè w ap itilize Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Kache lefèt w ap itilize Tor, epi l kontinye mache kote pon Tor yo bloke. Se li ki pi lan pou konekte.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Kache lefèt w ap itilize Tor. Pi rapid pase Snowflake, men pon sa yo piblik e gen kèk rezo ki bloke yo.",
  "settings.tor.mode_custom": "Pon pèsonalize",
  "settings.tor.mode_custom_desc":
    "Itilize liy pon obfs4 oswa WebTunnel ki soti sou bridges.torproject.org. Eseye sa lè lòt yo pa mache.",
  "settings.tor.custom_placeholder": "Kole yon liy pon sou chak liy",
  "settings.tor.custom_apply_hint": "Peze deyò bwat la pou konekte.",
  "settings.tor.custom_empty": "Ajoute omwen yon liy pon anvan.",
  "settings.tor.recovered":
    "Tor pa t fin demare dènye fwa a, kidonk trafik entènèt la kanpe. Eseye ankò, oswa etenn Tor pou konekte sou entènèt san li.",
  "settings.tor.retry": "Eseye ankò",
  "settings.conn.mint_clearnet": "Pèmèt trafik fabrik lajan san Tor",
  "settings.conn.mint_clearnet_desc":
    "Sou iOS, Tor kouvri Nostr sèlman. Kite l etenn pou bloke demann bay fabrik lajan yo; ecash sou mesh la kontinye mache kèlkeswa sa.",
  "settings.conn.gateway": "Pòtay entènèt",
  "settings.conn.gateway_desc":
    "Prete koneksyon ou bay yon telefòn toupre ki san entènèt pou l ka toujou jwenn chanèl zòn yo",
  "settings.conn.gateway_on_title": "Limen pòtay entènèt la?",
  "settings.conn.gateway_on_body":
    "Telefòn toupre ki pa gen pwòp koneksyon pa yo ap voye ak resevwa mesaj chanèl zòn atravè pa w la. Sa itilize done mobil ak batri ou. Mesaj sa yo se piblikasyon piblik moun ki ekri yo siyen, kidonk ou ka li sa k ap pase, men ou pa ka chanje l.",
  "settings.conn.gateway_off_title": "Etenn pòtay entènèt la?",
  "settings.conn.gateway_off_body":
    "Telefòn toupre ki san entènèt yo pa ka jwenn chanèl zòn yo atravè pa w la ankò. Sa pa afekte pwòp mesaj ou.",
  "settings.conn.bridge": "Pon mesh",
  "settings.conn.bridge_desc":
    "Konekte diskisyon piblik #bluetooth zòn sa a, atravè entènèt, ak yon lòt gwoup moun ki pi lwen pase zòn Bluetooth",
  "settings.conn.bridge_on_title": "Limen pon mesh la?",
  "settings.conn.bridge_on_body":
    "Mesaj piblik #bluetooth ou yo ap pibliye nan katye ou atravè entènèt, konsa moun ki pi lwen pase zòn Bluetooth ka li yo. Telefòn ou pote tou mesaj telefòn toupre yo voye sou pon an, avèk done pa w. Mesaj prive pa janm pase sou pon an, epi “Toupre sèlman” kenbe nenpòt mesaj lokal.",
  "settings.conn.bridge_off_title": "Etenn pon mesh la?",
  "settings.conn.bridge_off_body":
    "Mesaj piblik #bluetooth ou yo rete nan zòn Bluetooth ankò, epi telefòn ou sispann pote mesaj lòt moun voye sou pon an.",
  "settings.conn.bridge_needs_location": "Pon mesh la bezwen lokalizasyon",
  "settings.conn.bridge_needs_location_desc":
    "Li jwenn katye ou apati pozisyon telefòn nan. Bay pèmisyon lokalizasyon pou pon an ka kòmanse.",
  "settings.conn.grant_location": "Bay pèmisyon lokalizasyon",
  "settings.conn.grant_short": "Pèmèt",
  "settings.conn.internet_off": "Entènèt etenn",
  "settings.conn.internet_off_desc":
    "Tor, pon an ak pòtay la tout itilize entènèt. Limen “Wout entènèt” nan “Rezo ak sèvè” pou w ka itilize yo.",
  "settings.conn.turn_on": "Limen",
  "settings.conn.turn_off": "Etenn",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Trafik mesh",
  "settings.storage.storage_usage": "Itilizasyon memwa",
  "settings.storage.storage_usage_desc":
    "Mesaj, ecash, ak fichye tache nan kach",
  "settings.storage.session_usage":
    "Sesyon sa a · {sent} voye, {received} resevwa",
  "settings.storage.cache": "Kach",
  "settings.storage.cache_desc": "{size} fichye tache",
  "settings.storage.clear_cache": "Vide kach fichye tache yo",
  "settings.storage.clear": "Vide",
  "settings.storage.clear_title": "Vide medya ki nan kach la?",
  "settings.storage.clear_body":
    "Foto, videyo, mesaj vwa ak fichye ap retire sou aparèy sa a, sa ou voye kou sa ou resevwa. Yo pa ka telechaje ankò: diskisyon an ap endike sa, epi ou ka mande moun ki voye a voye l ankò. Mesaj ak bous ou pa chanje.",
  "settings.storage.cleared": "Kach la vide",
  "settings.storage.freed": "{size} libere.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Jwenn aparèy toupre epi pase mesaj ant yo. San li, mesh la pa ka mache.",
  "settings.permissions.location": "Lokalizasyon",
  "settings.permissions.location_desc":
    "Louvri chanèl zòn ki toupre yo. San li, chanèl sa yo rete fèmen epi mesh Bluetooth la kontinye mache nòmalman.",
  "settings.permissions.notifications": "Notifikasyon",
  "settings.permissions.notifications_desc":
    "Resevwa alèt pou nouvo mesaj lè Airhop pa sou ekran an. San li, ou wè yo sèlman lè ou louvri Airhop.",
  "settings.permissions.camera": "Kamera",
  "settings.permissions.camera_desc":
    "Eskane kòd QR epi pran foto oswa videyo pou voye. San li, ou ka toujou pataje medya ki nan galri ou.",
  "settings.permissions.photos": "Foto",
  "settings.permissions.photos_desc":
    "Voye foto ki nan galri ou epi anrejistre medya ou resevwa. San li, ou ka toujou pran epi voye nouvo foto ak kamera a.",
  "settings.permissions.microphone": "Mikwofòn",
  "settings.permissions.microphone_desc":
    "Anrejistre epi voye mesaj vwa oswa itilize vwa an dirèk. San li, mesaj vwa ak vwa an dirèk p ap mache.",
  "settings.permissions.allow": "Bay pèmisyon sa a",
  "settings.permissions.open_settings":
    "Louvri paramèt sistèm nan pou chanje pèmisyon sa a",
  "settings.permissions.system": "Sistèm",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Koneksyon Bluetooth",
  "settings.diag.ble_links_desc":
    "Aparèy telefòn sa a konekte avè yo dirèkteman",
  "settings.diag.lan": "Rezo lokal",
  "settings.diag.lan_desc": "Telefòn ki sou menm rezo Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Telefòn ak telefòn san routè",
  "settings.diag.wifi_active": "Ap mache",
  "settings.diag.wifi_unsupported": "Aparèy sa a pa sipòte l",
  "settings.diag.wifi_permission": "Yon pèmisyon bloke l",
  "settings.diag.wifi_unavailable": "Pa disponib kounye a",
  "settings.diag.wifi_unpaired": "Pa gen anyen ki asosye",
  "settings.diag.wifi_unknown": "Ap tann radyo a",
  "settings.diag.relays": "Sèvè Nostr",
  "settings.diag.relays_desc":
    "Pou chanèl zòn yo ak pou jwenn moun sou entènèt",
  "settings.diag.connected": "Konekte",
  "settings.diag.disconnected": "Pa konekte",
  "settings.diag.peer_direct": "Koneksyon dirèk",
  "settings.diag.peer_relayed": "Tande atravè yon lòt aparèy",
  "settings.diag.peer_relay_direct": "Relè radyo · Koneksyon dirèk",
  "settings.diag.peer_relay_relayed":
    "Relè radyo · Tande atravè yon lòt aparèy",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Pa gen mezi siyal",
  "settings.diag.no_peers": "Pa gen pèsonn toupre",
  "settings.diag.gcs_size": "Gwosè filt",
  "settings.diag.gcs_size_desc": "Pi gwo filt senkronizasyon ki difize",
  "settings.diag.fpr": "To fo pozitif",
  "settings.diag.fpr_desc":
    "Konbyen fwa filt la di yon pakè la alòske nou pa genyen l",
  "settings.diag.footnote":
    "Anyen isit la pa ka chanje. Valè sa yo fiks pou Airhop rete konpatib ak bitchat.",
  "settings.diag.share": "Pataje enfòmasyon teknik",
  "settings.diag.share_desc":
    "Detay koneksyon ak paramèt pou yon rapò pwoblèm. Mesaj, non ak kle pa ladan.",
  "settings.diag.share_fallback": "Pa t ka louvri pataj la. Rapò a kopye pito.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Mete aparans lan sou {value}",
  "settings.theme.light": "Klè",
  "settings.theme.light_desc": "Toujou itilize koulè klè yo",
  "settings.theme.dark": "Fonse",
  "settings.theme.dark_desc": "Toujou itilize koulè fonse yo",
  "settings.language.en": "Angle",
  "settings.language.am": "Amarik",
  "settings.language.ar": "Arab",
  "settings.language.as": "Asamè",
  "settings.language.bn": "Bengali",
  "settings.language.my": "Biman",
  "settings.language.zh_hans": "Chinwa (senplifye)",
  "settings.language.zh_hant": "Chinwa (tradisyonèl)",
  "settings.language.nl": "Olandè",
  "settings.language.fil": "Filipino",
  "settings.language.fr": "Franse",
  "settings.language.ka": "Jòjyen",
  "settings.language.de": "Alman",
  "settings.language.el": "Grèk",
  "settings.language.gu": "Goujarati",
  "settings.language.ht": "Kreyòl ayisyen",
  "settings.language.ha": "Hausa",
  "settings.language.hi": "Endi",
  "settings.language.id": "Endonezyen",
  "settings.language.it": "Italyen",
  "settings.language.ja": "Japonè",
  "settings.language.kn": "Kannada",
  "settings.language.km": "Kmè",
  "settings.language.ko": "Koreyen",
  "settings.language.ku": "Kid (Kurmanji)",
  "settings.language.ckb": "Kid (Sorani)",
  "settings.language.lo": "Lao",
  "settings.language.mg": "Malgach",
  "settings.language.ms": "Male (Malezi)",
  "settings.language.ml": "Malayalam",
  "settings.language.mr": "Marati",
  "settings.language.ne": "Nepalè",
  "settings.language.or": "Odia",
  "settings.language.om": "Oromo",
  "settings.language.ps": "Pachto",
  "settings.language.fa": "Pèsan",
  "settings.language.pl": "Polonè",
  "settings.language.pt_br": "Pòtigè (Brezil)",
  "settings.language.pt_pt": "Pòtigè (Pòtigal)",
  "settings.language.pa": "Penjabi",
  "settings.language.ru": "Ris",
  "settings.language.si": "Sengalè",
  "settings.language.so": "Somali",
  "settings.language.es": "Panyòl",
  "settings.language.sw": "Swahili",
  "settings.language.sv": "Swedwa",
  "settings.language.ta": "Tamil",
  "settings.language.te": "Telougou",
  "settings.language.th": "Tayilandè",
  "settings.language.ti": "Tigrinya",
  "settings.language.tr": "Tik (Tiki)",
  "settings.language.uk": "Ikrenyen",
  "settings.language.ur": "Oudou",
  "settings.language.vi": "Vyetnamyen",
  "settings.language.pseudo": "Pseudo-lang",
  "settings.language.soon": "Talè konsa",
  "settings.language.soon_a11y": "{value}, talè konsa",
  "settings.language.set_a11y": "Mete lang lan sou {value}",
  "settings.language.pending": "Pwochen fwa ou louvri",
  "settings.language.pending_a11y":
    "{value}, ap aplike pwochen fwa ou louvri Airhop",
  "settings.language.phone": "Lang telefòn nan",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Relouvri kounye a",
  "settings.language.rtl_title": "Relouvri Airhop pou fini",
  "settings.language.rtl_body":
    "Pase nan {value} chanje direksyon lekti a, epi Airhop ka chanje direksyon sèlman lè l ap demare. Fèmen l epi louvri l ankò pou fini chanjman an. Ou pa pèdi anyen, epi mesh ou rete konekte jiskaske ou fè sa.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "An liy",
  "settings.status.online_desc": "Vizib, ap anonse epi ap chèche aparèy",
  "settings.status.away": "Absan",
  "settings.status.away_desc": "Mesh la kanpe, li pa chèche ni anonse",
  "settings.status.invisible": "Envizib",
  "settings.status.invisible_desc":
    "Pa anonse sou Bluetooth, men telefòn li konekte avè yo sou Bluetooth oswa Wi-Fi toujou wè ou",
  "settings.status.title": "Estati",
  "settings.status.set_a11y": "Mete estati a sou {value}",
  "settings.status.edit": "Modifye estati",
  "settings.status.desc": "Chwazi kijan lòt moun ka wè w sou mesh la.",
  "settings.transfer.identity": "Idantite ak kle",
  "settings.transfer.identity_desc":
    "ID mesh ou, non itilizatè ou, ak kontak ou yo",
  "settings.transfer.chats": "Diskisyon ak istorik",
  "settings.transfer.chats_desc":
    "Diskisyon, gwoup, ak chanèl ou antre ladan yo",
  "settings.transfer.chats_without": "Sal ak gwoup ou yo, san mesaj yo",
  "settings.transfer.wallet": "Balans bous",
  "settings.transfer.wallet_desc": "Ecash ak istorik tranzaksyon",
  "settings.transfer.title": "Transfè sou yon nouvo telefòn",
  "settings.transfer.desc":
    "Transfere idantite, diskisyon ak bous ou sou yon lòt aparèy",
  "settings.transfer.intro":
    "Sou nouvo telefòn nan, louvri Airhop epi chwazi “Transfere depi yon lòt telefòn”. Toude telefòn yo bezwen menm Wi-Fi oswa yon hotspot, pa entènèt.",
  "settings.transfer.erase_note":
    "Lè nouvo telefòn nan fin resevwa tout bagay, tout sa ki sou telefòn sa a ap efase. Foto ak fichye pa transfere.",
  "settings.transfer.auth_prompt": "Pwouve se ou pou transfere idantite ou",
  "settings.transfer.scan_title": "Eskane kòd ki sou nouvo telefòn ou an",
  "settings.transfer.aim": "Vize kamera a sou kòd ki sou nouvo telefòn ou an",
  "settings.transfer.wrong_code":
    "Sa se yon kòd kontak. Eskane kòd ki sou nouvo telefòn ou an.",
  "settings.transfer.camera_off_body":
    "Pèmèt aksè kamera nan Paramèt pou eskane kòd ki sou nouvo telefòn ou an.",
  "settings.transfer.confirm_title": "Transfere sou telefòn sa a?",
  "settings.transfer.verify_body":
    "Nouvo telefòn ou an ta dwe montre menm mo sa yo. Tout sa ki isit la ap pase sou li, apre sa tout sa ki sou telefòn sa a ap efase.",
  "settings.transfer.confirm_cta": "Transfere",
  "settings.transfer.waiting_confirm": "Konfime sou nouvo telefòn ou an",
  "settings.transfer.connecting": "Ap konekte ak nouvo telefòn ou an",
  "settings.transfer.connecting_hint":
    "Si telefòn sa a mande pou l chèche aparèy sou rezo lokal ou, pèmèt li.",
  "settings.transfer.sending": "Ap transfere {percent}%",
  "settings.transfer.keep_open":
    "Kite toude telefòn yo louvri jiskaske sa fini.",
  "settings.transfer.finishing": "Ap fini sou nouvo telefòn ou an",
  "settings.transfer.erasing": "Ap efase telefòn sa a",
  "settings.transfer.done_title": "Transfè a fèt",
  "settings.transfer.done_body":
    "Idantite ou sou nouvo telefòn ou an kounye a, epi tout sa ki te sou telefòn sa a efase.",
  "settings.transfer.failed_title": "Transfè a pa fini",
  "settings.transfer.failed_unreachable":
    "Pa t ka jwenn nouvo telefòn ou an. Mete toude telefòn yo sou menm Wi-Fi, oswa limen hotspot la sou youn epi konekte lòt la ladan l.",
  "settings.transfer.failed_permission":
    "Airhop bezwen aksè rezo lokal pou jwenn nouvo telefòn ou an. Pèmèt li nan Paramèt, apre sa eseye ankò.",
  "settings.transfer.failed_wrong_phone":
    "Telefòn ki reponn lan se pa sa ou te eskane kòd li a.",
  "settings.transfer.failed_incompatible":
    "Nouvo telefòn ou an gen yon vèsyon Airhop ki pi ansyen. Fè mizajou l, epi eseye ankò.",
  "settings.transfer.failed_canceled":
    "Transfè a te anile sou nouvo telefòn ou an.",
  "settings.transfer.failed_storage":
    "Nouvo telefòn ou an pa t ka anrejistre tout bagay.",
  "settings.transfer.failed_interrupted":
    "Koneksyon an koupe anvan tout bagay te fin voye.",
  "settings.transfer.unchanged":
    "Anyen pa deplase, epi telefòn sa a mache menm jan an.",
  "settings.transfer.unconfirmed_title": "Èske transfè a fini?",
  "settings.transfer.unconfirmed_body":
    "Telefòn sa a pèdi kontak ak nouvo a anvan l konfime. Si nouvo telefòn ou an montre non ou, efase telefòn sa a. Si se pa sa, kontinye itilize sa a epi eseye ankò.",
  "settings.transfer.erase_cta": "Efase telefòn sa a",
  "settings.transfer.keep_cta": "Kontinye itilize telefòn sa a",
  "settings.qr.permission_label": "Aksè foto",
  "settings.qr.permission_purpose": "anrejistre kòd QR ou",
  "settings.qr.saved": "Li anrejistre",
  "settings.qr.saved_body": "Kòd QR la anrejistre nan galri foto ou.",
  "settings.qr.save_failed": "Pa t ka anrejistre",
  "settings.qr.save_failed_body": "Kòd QR la pa t ka anrejistre. Eseye ankò.",
  "settings.qr.share_message": "Ajoute m sou Airhop",
  "settings.qr.share_body":
    "Ajoute m sou Airhop — mesajri prive sou mesh, ki fèt pou mache san entènèt.",
  "settings.qr.show_short": "Montre QR",
  "settings.qr.title": "Kòd QR ou",
  "settings.qr.note":
    "Kòd sa a gen kle piblik ou yo, ki pèmèt lòt moun voye mesaj ba ou kèlkeswa kote yo ye. Pataje l sèlman ak moun ou fè konfyans. Li p ap chanje sof si ou detwi idantite ou.",
  "settings.qr.code_label": "Kòd kontak",
  "settings.qr.copy_code": "Kopye kòd kontak la",
  "settings.qr.share": "Pataje kòd QR la",
  "settings.qr.share_short": "Pataje QR",
  "settings.qr.download": "Telechaje kòd QR la",
  "settings.qr.download_short": "Telechaje QR",
  "settings.qr.show": "Montre kòd QR la",
  "settings.wipe.trigger": "Lanse destriksyon ijans",
  "settings.wipe.trigger_desc":
    "Peze twa fwa pou detwi touswit san konfimasyon",
  "settings.wipe.title": "Destriksyon ijans",
  "settings.wipe.now": "Detwi kounye a",
  "settings.wipe.desc": "Detwi tout kle, mesaj ak ecash touswit",
  "settings.wipe.body":
    "Sa ap detwi tout kle, mesaj ak ecash ou touswit. Ou pa ka defèt sa. Foto ou te anrejistre nan galri ou rete la.",
  "settings.wipe.in_progress": "Ap detwi",
  "settings.wipe.in_progress_body":
    "Ap detwi kle, mesaj ak fichye ou yo. Sa pran kèk segonn, epi l ap fini poukont li si aplikasyon an fèmen.",
  "settings.wipe.keys_failed": "Kle yo pa t ka detwi",
  "settings.wipe.keys_failed_body":
    "Mesaj, kontak ak bous ou yo disparèt, men aparèy la refize lage kle ou yo. Louvri aparèy la, apre sa relouvri Airhop pou fini destriksyon an.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Kontakte nou",
  "settings.help.contact_a11y": "Voye yon imèl bay {address}",
  "settings.help.bug": "Siyale yon pwoblèm",
  "settings.help.bug_desc": "Louvri yon rapò sou GitHub",
  "settings.help.bug_a11y": "Siyale yon pwoblèm sou GitHub",
  "settings.help.faq": "Kesyon moun poze souvan",
  "settings.help.faq_desc": "Repons pou kesyon moun poze plis",
  "settings.help.faq_a11y": "Louvri kesyon moun poze souvan yo",
  "settings.help.terms_desc": "Kijan yo ka itilize Airhop",
  "settings.help.terms_a11y": "Louvri kondisyon itilizasyon yo",
  "settings.help.privacy_desc": "Sa nou pa kolekte",
  "settings.help.privacy_a11y": "Louvri politik vi prive a",

  // ---- Settings: support ----
  "settings.support.card": "Kat oswa UPI",
  "settings.support.card_desc":
    "Bank sou entènèt ak bous dijital, nan tout peyi",
  "settings.support.card_a11y":
    "Sipòte ak kat, UPI, bank sou entènèt oswa bous dijital",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Chak mwa oswa yon sèl fwa, san frè platfòm",
  "settings.support.sponsors_a11y": "Sipòte atravè GitHub Sponsors",
  "settings.support.note":
    "M ap devlope Airhop nan tan lib mwen. Pa gen envestisè, pa gen piblisite. Si li itil ou, yon kontribisyon ap ede anpil pou devlopman an kontinye. Kèlkeswa sa, tout fonksyon yo rete gratis.",

  // ---- Settings: about and version ----
  "settings.about.version": "Vèsyon",
  "settings.about.version_desc": "Vèsyon aktyèl",
  "settings.about.version_a11y": "Wè vèsyon an epi tcheke si gen mizajou",
  "settings.about.release_notes": "Nòt vèsyon",
  "settings.about.release_notes_desc": "Sa k nouvo nan dènye vèsyon an",
  "settings.about.release_notes_a11y": "Louvri nòt dènye vèsyon an sou GitHub",
  "settings.about.source": "Kòd sous",
  "settings.about.source_a11y": "Louvri kòd sous la sou GitHub",
  "settings.about.licenses": "Lisans sous louvri",
  "settings.about.open_repo": "Louvri depo {name}",
  "settings.about.licenses_desc": "Pakè sous louvri ki soti nan lòt pwojè",
  "settings.about.licenses_a11y": "Wè lisans lòt pwojè yo",
  "settings.version.codename": "Non kòd",
  "settings.version.check": "Tcheke si gen mizajou",
  "settings.version.credit": "Fèt ak {heart} pa {author}",
  "settings.version.heart_a11y": "lanmou",
  "settings.version.number": "Vèsyon {version}",
  "settings.version.released_under": "Pibliye anba {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} fè {size}, sa depase limit {cap}.",
  "transfer.failed.malformed":
    "Yon fichye tache rive domaje e li pa t ka louvri. Mande moun nan voye l ankò.",
  "transfer.failed.unsupported_type":
    "Yon fichye tache rive nan yon fòma aplikasyon sa a pa ka louvri.",
  "transfer.failed.type_mismatch":
    "Yo refize yon fichye tache: sa ki ladan l pa koresponn ak kalite fichye li te di li ye a.",
  "transfer.failed.storage":
    "Yon fichye tache rive, men li pa t ka anrejistre. Tcheke espas lib ki rete nan memwa a.",
  "transfer.badge.waiting": "Ap tann · {name}",
  "transfer.badge.sending": "Ap voye {name}",
  "transfer.badge.receiving": "Ap resevwa {name}",
  "transfer.kind.photo": "Foto",
  "transfer.kind.video": "Videyo",
  "transfer.kind.voice": "Mesaj vwa",
  "transfer.this.photo": "Foto sa a",
  "transfer.this.video": "Videyo sa a",
  "transfer.this.voice": "Mesaj vwa sa a",
  "transfer.this.file": "Fichye sa a",
  "transfer.kind.document": "Dokiman",
  "transfer.kind.voice_preview": "Mesaj vwa",
  "transfer.kind.photo_preview": "Foto",
  "transfer.kind.video_preview": "Videyo",
  "transfer.kind.document_preview": "Dokiman",

  // ---- System notifications ----
  "notif.channel.messages": "Mesaj",
  "notif.channel.nearby": "Moun toupre",
  "notif.channel.nearby_desc":
    "Yon ti alèt detanzantan lè mesh la jwenn moun nan zòn Bluetooth.",
  "notif.channel.ring": "Sonnri",
  "notif.channel.ring_desc": "Alèt kontak ou pèmèt sonnen ou yo.",
  "notif.nearby.body": "Nan zòn Bluetooth kounye a. Peze pou louvri mesh la.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Yon moun",
  "notif.notice_urgent": "Avi ijan · {content}",
  "notif.notice": "Avi · {content}",
  "notif.incoming_file": "Fichye k ap rive",
  "notif.preview.photo": "📷 Foto",
  "notif.preview.voice": "🎤 Mesaj vwa",
  "notif.preview.video": "🎥 Videyo",
  "notif.preview.document": "📄 Dokiman",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Nouvo mesaj",
  "notif.hidden.channel": "Nouvo aktivite",
  "notif.hidden.mention": "Yon moun mansyone w",
  "notif.mention.title": "{sender} mansyone w",
  "notif.ring.hidden": "Sonnri",
  "notif.ring.title": "{sender} ap sonnen ou",
  "notif.ring.body": "Gade mesaj ou yo",
  "notif.action.reply": "Reponn",
  "notif.action.send": "Voye",
  "notif.action.mark_read": "Make kòm li",
  "notif.reply.failed_title": "Pa t ale",
  "notif.reply.failed_body":
    "Repons ou pou {chat} pa t ale. Louvri diskisyon an pou eseye ankò.",
  "notif.reply.held_title": "Ap tann pou l ale",
  "notif.reply.held_body": "Repons ou pou {chat} ap ale depi Airhop ap mache.",
  "notif.reply.cut_title": "Yon pati ale",
  "notif.reply.cut_body":
    "Repons ou pou {chat} te twò long, kidonk fen li pa t ale.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "sa gen {count} minit",
    other: "sa gen {count} minit",
  },
  "format.hours_ago": {
    one: "sa gen {count} èdtan",
    other: "sa gen {count} èdtan",
  },
  "format.days_ago": {
    one: "sa gen {count} jou",
    other: "sa gen {count} jou",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} pa li",
    other: "{label}, {count} pa li",
  },
  "a11y.new_count": {
    one: "{label}, {count} nouvo",
    other: "{label}, {count} nouvo",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Montre {count} lòt",
    other: "Montre {count} lòt",
  },
  "chat.channels.show_more_a11y": {
    one: "Montre {count} lòt chanèl debaz",
    other: "Montre {count} lòt chanèl debaz",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} pa li",
    other: "{count} pa li",
  },
  "chat.presence.active": {
    one: "{count} aktif",
    other: "{count} aktif",
  },
  "chat.presence.nearby": {
    one: "{count} toupre",
    other: "{count} toupre",
  },
  "chat.presence.members": {
    one: "{count} manm",
    other: "{count} manm",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Gwoup prive  ·  {count} manm",
    other: "Gwoup prive  ·  {count} manm",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} rete",
    other: "{count} rete",
  },
  "chat.thread.queued_more": {
    one: "{count} lòt ap tann pou l ale",
    other: "{count} lòt ap tann pou yo ale",
  },
  "chat.thread.across_bridge": {
    one: "{count} moun lòt bò pon an",
    other: "{count} moun lòt bò pon an",
  },
  "chat.thread.go_back_unread": {
    one: "Retounen, {count} pa li",
    other: "Retounen, {count} pa li",
  },
  "chat.thread.notices_new": {
    one: "Avi pou chanèl sa a, {count} nouvo",
    other: "Avi pou chanèl sa a, {count} nouvo",
  },
  "chat.thread.jump_latest_new": {
    one: "Ale nan dènye mesaj la, {count} nouvo",
    other: "Ale nan dènye mesaj la, {count} nouvo",
  },
  "chat.board.urgent_many": {
    one: "{count} nouvo avi ijan · louvri Avi",
    other: "{count} nouvo avi ijan · louvri Avi",
  },
  "chat.select.count": {
    one: "{count} chwazi",
    other: "{count} chwazi",
  },
  "chat.select.forward": {
    one: "Retransmèt {count} mesaj",
    other: "Retransmèt {count} mesaj",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{reachable} sou {count} manm ka resevwa",
    other: "{reachable} sou {count} manm ka resevwa",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} ap pale",
    other: "{count} ap pale",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "Ajoute {count}",
    other: "Ajoute {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "ap disparèt nan {count} èdtan",
    other: "ap disparèt nan {count} èdtan",
  },
  "chat.notices.fades_in_days": {
    one: "ap disparèt nan {count} jou",
    other: "ap disparèt nan {count} jou",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} notifikasyon nan lis sa a. Si ou efase l, li disparèt isit la sèlman, epi mesaj la rete pa li nan diskisyon li. Si ou make tout kòm li, sa efase toude.",
    other:
      "{count} notifikasyon nan lis sa a. Si ou efase yo, yo disparèt isit la sèlman, epi mesaj yo rete pa li nan diskisyon yo. Si ou make tout kòm li, sa efase toude.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Efase {count} notifikasyon",
    other: "Efase tout {count} notifikasyon",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Yon sal piblik montre sèlman {count} mesaj youn dèyè lòt ki soti nan menm moun, kidonk rès yo ta pèdi. Retransmèt mwens mesaj a la fwa.",
    other:
      "Yon sal piblik montre sèlman {count} mesaj youn dèyè lòt ki soti nan menm moun, kidonk rès yo ta pèdi. Retransmèt mwens mesaj a la fwa.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Pon mesh limen · {count} moun lòt bò pon an",
    other: "Pon mesh limen · {count} moun lòt bò pon an",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} moun toupre",
    other: "{count} moun toupre",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} etap pi lwen",
    other: "{count} etap pi lwen",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Dènye fwa yo te tcheke frè yo, sa gen {count} jou. Si fabrik lajan sa a ogmante frè li depi lè sa, voye a ka koute yon ti kras plis.",
    other:
      "Dènye fwa yo te tcheke frè yo, sa gen {count} jou. Si fabrik lajan sa a ogmante frè li depi lè sa, voye a ka koute yon ti kras plis.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Balans ou divize sou {count} fabrik lajan. Mete l sou yon sèl.",
    other: "Balans ou divize sou {count} fabrik lajan. Mete l sou yon sèl.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} pa konfime",
    other: "{count} pa konfime",
  },
  "wallet.mint.remove_pending": {
    one: "{count} peman nan {mint} poko regle. Si ou retire fabrik lajan an, ou abandone l, ansanm ak tout sa l te ka toujou remèt ou.",
    other:
      "{count} peman nan {mint} poko regle. Si ou retire fabrik lajan an, ou abandone yo, ansanm ak tout sa yo te ka toujou remèt ou.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} rechaj ap tann peman. Yo tcheke l ankò chak fwa aplikasyon an louvri.",
    other:
      "{count} rechaj ap tann peman. Yo tcheke yo ankò chak fwa aplikasyon an louvri.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Rekipere {count} pyès ki poko depanse nan {mints}.",
    other: "Rekipere {count} pyès ki poko depanse nan {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} pyès yo jwenn deja nan bous sa a, kidonk yo pa konte l ankò.",
    other:
      "{count} pyès yo jwenn deja nan bous sa a, kidonk yo pa konte yo ankò.",
  },
  "wallet.backup.already_spent": {
    one: "Yo jwenn {count} pyès, men li te deja depanse, kidonk anyen pa antre nan bous la. Sa nòmal: chak pyès ou janm depanse toujou parèt nan dosye fabrik lajan an kenbe.",
    other:
      "Yo jwenn {count} pyès, men yo te deja depanse, kidonk anyen pa antre nan bous la. Sa nòmal: chak pyès ou janm depanse toujou parèt nan dosye fabrik lajan an kenbe.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} pyès te deja depanse, epi yo retire l.",
    other: "{count} pyès te deja depanse, epi yo retire yo.",
  },
  "wallet.activity.show_more": {
    one: "Montre {count} lòt",
    other: "Montre {count} lòt",
  },
  "wallet.activity.show_more_a11y": {
    one: "Montre {count} lòt peman",
    other: "Montre {count} lòt peman",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} segonn",
    other: "{count} segonn",
  },
  "settings.general.retention_days": {
    one: "{count} jou",
    other: "{count} jou",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} sou {max} ajoute",
    other: "{count} sou {max} ajoute",
  },
  "settings.network.relay_limit": {
    one: "Ou ka ajoute {count} sèvè. Retire l pou ajoute yon lòt.",
    other: "Ou ka ajoute {count} sèvè. Retire youn pou ajoute yon lòt.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} koneksyon radyo louvri",
    other: "{count} koneksyon radyo louvri",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} transfè",
    other: "{count} transfè",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} pousan. Louvri diskisyon an.",
    other: "{label}, {count} pousan. Louvri diskisyon an.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Yon moun toupre",
    one: "{count} moun toupre",
    other: "{count} moun toupre",
  },
};

export const ht = { strings, plurals };

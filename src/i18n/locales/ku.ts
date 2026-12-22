// ku: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Vegere",
  "common.close": "Bigire",
  "common.cancel": "Betal bike",
  "common.ok": "Baş e",
  "common.done": "Temam",
  "common.continue": "Bidomîne",
  "common.try_again": "Dîsa biceribîne",
  "common.camera_failed": "Kamera venebû",
  "common.add": "Zêde bike",
  "common.remove": "Rake",
  "common.delete": "Jê bibe",
  "common.copy": "Kopî bike",
  "common.copied": "Hat kopîkirin",
  "common.share": "Parve bike",
  "common.settings": "Mîheng",
  "common.on": "Vekirî",
  "common.off": "Girtî",

  // ---- Dates ----
  "format.today": "Îro",
  "format.yesterday": "Duh",
  "format.just_now": "hema niha",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Axaftin",
  "nav.tab.mesh": "Tevn",
  "nav.tab.wallet": "Berîk",
  "nav.tab.profile": "Tu",
  "a11y.tab.new_peers": "{label}, kesekî nû li nêzîk",
  "nav.notifications": "Agahdarî",
  "chat.subtab.channels": "Kanal",
  "chat.subtab.direct": "Rasterast",
  "chat.subtab.dms": "Peyamên rasterast",
  "chat.search.placeholder": "Li axaftinan bigere…",
  "chat.search.a11y": "Li axaftin û peyaman bigere",
  "chat.search.close": "Lêgerînê bigire",
  "chat.search.clear": "Lêgerînê paqij bike",
  "chat.filter.a11y": "Axaftinan parzûn bike",
  "chat.filter.all": "Hemû",
  "chat.filter.unread": "Nexwendî",
  "chat.filter.groups": "Kom",
  "chat.filter.verified": "Piştrastkirî",
  "chat.filter.nearby": "Li nêzîk",
  "chat.filter.private": "Taybet",
  "chat.filter.none": "Tu axaftin li gorî vê parzûnê nîne",
  "mesh.view.radar": "Dîmena radarê",
  "mesh.view.list": "Dîmena lîsteyê",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Lîste",

  // ---- Legal document names ----
  "legal.last_updated": "Nûkirina dawî: {date}",
  "legal.terms": "Mercên karûbarê",
  "legal.privacy": "Polîtîkaya nepeniyê",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Ragihandina taybet bi tevnê",
  "onboarding.welcome.cta": "Dest pê bike",
  "onboarding.welcome.cta_hint": "Ji bo berdewamiyê mercên li jêr bipejirîne",
  "onboarding.welcome.consent_a11y":
    "Mercên karûbarê û Polîtîkaya nepeniyê bipejirîne",
  "onboarding.welcome.open_terms": "Mercên karûbarê veke",
  "onboarding.welcome.open_privacy": "Polîtîkaya nepeniyê veke",
  "onboarding.welcome.consent":
    "Bi tikandina li {cta}, tu {terms} û {privacy} dipejirînî.",
  "onboarding.welcome.transfer": "Ji telefoneke din veguhêze",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Nasnameya te tê çêkirin",
  "onboarding.identity.body":
    "Miftên te yên krîptografîk li ser vê amûrê tên çêkirin.\nTu tişt bo tu derê nayê şandin.",
  "onboarding.identity.failed_heading": "Miftên te nehatin çêkirin",
  "onboarding.identity.failed_body":
    "Vê amûrê nehişt ku Airhop wan bi ewlehî tomar bike. Dîsa biceribîne, an telefona xwe ji nû ve vêxe û Airhopê dîsa veke.",
  "onboarding.identity.steps_list_a11y":
    "Gav: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "Cotê miftên X25519 yên statîk tê çêkirin",
  "onboarding.identity.step.ed25519":
    "Cotê miftên îmzeyê yên Ed25519 tê çêkirin",
  "onboarding.identity.step.keychain":
    "Mift di depoya ewle ya amûrê de tên tomarkirin",
  "onboarding.identity.step.peer_id": "IDya kesî tê derxistin",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Navê te li ser tevnê",
  "onboarding.username.peer_id": "IDya kesî",
  "onboarding.username.card_full_a11y":
    "Navê te li ser tevnê: {username}. IDya kesî: {peerID}. Algorîtma: {algorithm}. Bîrgeh: {storage}. Pêwîstiya hesab: {account}.",
  "onboarding.username.explanation":
    "Ev navê bikarhêner bi awayekî diyarkirî ji mifteya te ya giştî tê derxistin. Li ser her amûra ku IDya te ya kesî dibîne heman e.",
  "onboarding.username.cta": "Têkeve Airhopê",
  "onboarding.username.prop.algorithm": "Algorîtma",
  "onboarding.username.prop.storage": "Bîrgeh",
  "onboarding.username.prop.storage_value": "Tenê depoya ewle ya amûrê",
  "onboarding.username.prop.account": "Pêwîstiya hesab",
  "onboarding.username.prop.account_value": "Tune",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Ji telefoneke din veguhêze",
  "onboarding.transfer.preparing": "Amade dibe",
  "onboarding.transfer.scan_heading":
    "Vê kodê bi telefona xwe ya kevn skan bike",
  "onboarding.transfer.step_open": "Li ser telefona xwe ya kevn Airhopê veke",
  "onboarding.transfer.step_go": "Here beşa “{tab}”, paşê “{row}” hilbijêre",
  "onboarding.transfer.step_scan": "Wê ber bi vê kodê ve bigire",
  "onboarding.transfer.network_note":
    "Divê herdu telefon li ser heman Wi-Fiyê an hotspotekê bin. Tu tişt di ser înternetê re naçe.",
  "onboarding.transfer.qr_a11y":
    "Koda veguhastinê. Bi Airhopê li ser telefona xwe ya kevn skan bike.",
  "onboarding.transfer.offline_title": "Bi Wi-Fiyê ve girê bide",
  "onboarding.transfer.offline_body":
    "Herdu telefonan têxe ser heman Wi-Fiyê, an li ser yekê hotspotê veke û ji ya din tevlî bibe. Înternet ne pêwîst e.",
  "onboarding.transfer.incoming": "{name} tê veguhastin",
  "onboarding.transfer.confirm_title": "Li telefona xwe ya kevn binêre",
  "onboarding.transfer.confirm_body":
    "Divê telefona te ya kevn heman van peyvan nîşan bide. Heke peyvên cuda nîşan bide, an tu peyvê nîşan nede, betal bike.",
  "onboarding.transfer.confirm_cta": "Li hev tên",
  "onboarding.transfer.waiting_old":
    "Li ser telefona xwe ya kevn li “{action}” bitikîne",
  "onboarding.transfer.receiving": "Tê wergirtin: {percent}%",
  "onboarding.transfer.saving": "Li ser vê telefonê tê tomarkirin",
  "onboarding.transfer.releasing": "Li ser telefona te ya kevn diqede",
  "onboarding.transfer.keep_open":
    "Herdu telefonan vekirî bihêle heta ev biqede.",
  "onboarding.transfer.check_title": "Li telefona xwe ya kevn binêre",
  "onboarding.transfer.check_body":
    "Her tişt li ser vê telefonê ye. Berî ku tu bidomînî, bawer be ku telefona te ya kevn dibêje ku hat paqijkirin, an li ser wê “Vê telefonê paqij bike” hilbijêre.",
  "onboarding.transfer.failed_title": "Veguhastin neqediya",
  "onboarding.transfer.failed_canceled":
    "Veguhastin li ser telefona te ya kevn hat betalkirin. Li vir tu tişt nehat tomarkirin.",
  "onboarding.transfer.failed_interrupted":
    "Girêdan qut bû. Li vir tu tişt nehat tomarkirin.",
  "onboarding.transfer.failed_storage":
    "Vê telefonê nekarî tiştên ku gihîştin tomar bike, ji ber vê tu tişt nehat hilanîn.",
  "onboarding.transfer.failed_incompatible":
    "Li ser telefona te ya kevn guhertoyeke nûtir a Airhopê heye. Vê telefonê nû bike, paşê dîsa biceribîne.",
  "onboarding.transfer.failed_unavailable":
    "Ev telefon nikare girêdaneke şebekeya herêmî veke.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Bi xêr hatî Airhopê!",
  "onboarding.hello.p1":
    "Airhop li ser bingeha bitchatê wek projeyeke alîgir a serbixwe û çavkaniya vekirî hatiye avakirin. Ew ne bi projeya bitchatê ve girêdayî ye û ji aliyê wê ve nehatiye erêkirin, û ne teqlîda tu sepan an karûbarekî heyî ye, tenê tiştek e ku ez bi kêf ava dikim û bi civakê re parve dikim.",
  "onboarding.hello.p2":
    "Ev weşana yekem a iOS û Androidê ye, ji ber vê her çend min ew bi hevalan re ceriband jî, dibe ku tu rastî çend kêmasiyan bêyî. Heke wisa bibe, an ramaneke te ya ji bo taybetmendiyekê hebe, ez dixwazim ji te bibihîzim. Li ser {github} pirsgirêkekê veke an li {email} e-nameyekê ji min re bişîne.",
  "onboarding.hello.p3":
    "Heke Airhop bi kêrî te tê, li ser {github} stêrkekê bide an li {store} nirxandinekê binivîse. Ev dibe alîkar ku bêtir kes projeyê bibînin. Spas ku te ceriband!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Berî ku telefona te bipirse",
  "onboarding.primer.lede": "Va ye her yek çi dike, û çi nake.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Amûrên li nêzîk dibîne û peyaman di navbera wan de derbas dike. Ev tevnê ava dike û bê girêdana înternetê dixebite.",
  "onboarding.primer.location.title": "Cih",
  "onboarding.primer.location.body":
    "Te dixe kanalên deverên li nêzîk, ji kolanekê heta herêmekê. Airhop qet te naşopîne, û cihê te yê tam qet ji amûra te dernakeve.",
  "onboarding.primer.notifications.title": "Agahdarî",
  "onboarding.primer.notifications.body":
    "Ji bo peyamên nû hişyariyan wergire, heta dema sepan girtî be jî. Agahdarî li ser amûra te bi xwe tên çêkirin, bê tevlêbûna tu serverê.",
  "onboarding.primer.footnote":
    "Tu dikarî na bibêjî. Peyam dîsa jî bi înternetê diçin, û tu dikarî paşê di Mîhengan de biryara xwe biguherînî.",
  "onboarding.primer.cta_a11y": "Ber bi daxwazên destûrê ve bidomîne",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Destûra Bluetoothê",
  "permission.bluetooth.purpose": "dîtina amûrên li nêzîk bi rêya tevnê",
  "permission.location.label": "Destûra cih",
  "permission.location.purpose":
    "gihîştina kanalên deverê yên li derveyî mesafeya Bluetoothê",
  "permission.open_settings": "Mîhengan veke",
  "permission.not_now": "Ne niha",
  "permission.blocked_title": "{label} girtî ye",
  "permission.blocked_body": "Ji bo {purpose}, wê di Mîhengan de veke.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Tiştek xelet çû",
  "error.boundary.body":
    "Airhop rastî pirsgirêkeke ne li bendê hat û neçar ma ku tiştê nîşan dida rawestîne.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Miftên te venabin",
  "launch.keys_unreadable_body":
    "Telefona te kilîda miftên Airhopê venekir. Kilîda telefonê veke, paşê dîsa biceribîne.",
  "launch.start_over": "Paqij bike û ji nû ve dest pê bike",
  "launch.start_over_confirm_title": "Vê telefonê paqij bike?",
  "launch.start_over_confirm_body":
    "Nasname, peyam, têkilî û berîka te ya li ser vê telefonê tên tunekirin, û tu wek kesekî nû ji nû ve dest pê dikî. Ev nayê paşvegerandin.",

  // ---- App lock ----
  "lock.title": "Airhop kilîtkirî ye",
  "lock.body": "Bi kilîda dîmendera telefona xwe veke.",
  "lock.unlock": "Kilîdê veke",
  "lock.auth_prompt": "Ji bo vekirina Airhopê nîşan bide ku tu yî",

  // ---- Chats: channel list ----
  "chat.channels.default": "Kanalên bingehîn",
  "chat.channels.yours": "Kanalên te",
  "chat.channels.none": "Hêj tu kanal nîne",
  "chat.channels.none_hint":
    "Ji bo tevlîbûn an afirandina yekê, li jor li {plus} bitikîne.",
  "chat.channels.none_desc":
    "Hêj tu kanal nîne. Ji bo tevlîbûn an afirandina yekê, bişkoka zêdekirinê ya li serî bikar bîne.",
  "chat.channels.show_fewer": "Kanalên bingehîn kêmtir nîşan bide",
  "chat.channels.show_less": "Kêmtir nîşan bide",
  "chat.channels.info": "Agahiyên kanalê",
  "chat.channels.pin": "Kanalê li jor bihêle",
  "chat.channels.unpin": "Kanalê ji jor rake",
  "chat.channels.mute": "Kanalê bêdeng bike",
  "chat.channels.unmute": "Dengê kanalê veke",
  "chat.channels.leave": "Ji kanalê derkeve",
  "chat.channels.leave_confirm": "Derkeve",
  "chat.channels.clear_body":
    "Hemû peyamên di {name} de jê bibe? Ev nayê paşvegerandin.",
  "chat.channels.leave_body":
    "Ji {name} derkeve? Tu êdî peyamên wê wernagirî, û dîroka wê ji vê amûrê tê rakirin.",
  "chat.channels.more_options": "Vebijarkên din ji bo {name}",
  "chat.channels.row_hint": "Ji bo vebijarkên din du caran bitikîne û bigire",
  "chat.channels.teleported_tag": "{level}  ·  ji dûr ve",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Axaftinê paqij bike",
  "chat.dm.remove_contact": "Têkiliyê rake",
  "chat.dm.block": "Vî kesî asteng bike",
  "chat.dm.block_confirm": "Asteng bike",
  "chat.dm.delete": "Axaftinê jê bibe",
  "chat.dm.delete_body":
    "Ev axaftinê ji lîsteya te radike û peyamên wê jê dibe. Têkilî dimîne, û gava ew dîsa peyamekê bişîne, axaftineke nû dest pê dike.",
  "chat.dm.in_range": "di mesafeyê de",
  "chat.dm.row_hint": "Ji bo vebijarkên din du caran bitikîne û bigire",
  "chat.dm.none": "Peyama rasterast tune",
  "chat.dm.none_desc":
    "Here beşa “Tevn” û li kesekî bitikîne da ku peyameke rasterast a şîfrekirî dest pê bikî.",
  "chat.dm.contact_info": "Agahiyên têkiliyê",
  "chat.group.info": "Agahiyên komê",
  "chat.dm.pin": "Axaftinê li jor bihêle",
  "chat.dm.unpin": "Axaftinê ji jor rake",
  "chat.dm.mute": "Axaftinê bêdeng bike",
  "chat.dm.unmute": "Dengê axaftinê veke",
  "chat.dm.clear_body":
    "Hemû peyamên bi {name} re jê bibe? Ev nayê paşvegerandin.",
  "chat.dm.remove_contact_body":
    "{name} rake? Ev axaftinê jê dibe û têkiliyê ji bîr dike. Heke dîsa peyamê bişîne, hê jî dikare xwe bigihîne te.",
  "chat.dm.block_body":
    "{name} asteng bike? Ew ê êdî di beşa “Tevn” de ji te re xuya nebe û tu yê peyaman jê wernegirî, heta ku li nêzîk be jî.",
  "chat.dm.more_options": "Vebijarkên din ji bo {name}",
  "chat.dm.remove_contact_short": "Têkiliyê rake",
  "chat.dm.block_short": "Têkiliyê asteng bike",
  "chat.dm.signing_key_refused":
    "Kesekî ji bo {name} mifteyeke cuda pêşkêş kir, û Airhopê ew red kir. Ev axaftin mifteya ku berê hebû diparêze.",
  "chat.dm.delete_short": "Axaftinê jê bibe",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Peyaman paqij bike",
  "chat.clear_confirm": "Paqij bike",
  "chat.group_badge": "Kom",
  "chat.more": "Bêtir",
  "chat.no_messages": "Hêj peyam tune",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Reşnivîs: {draft}",
  "chat.presence.nearby_none": "Kes li nêzîk nîne",
  "chat.presence.active_none": "Kes çalak nîne",
  "chat.you": "Tu",
  "chat.a11y.channel": "Kanala {name}",
  "chat.a11y.group": "Koma {name}",
  "chat.a11y.muted": "bêdeng",
  "chat.a11y.pinned": "li jor",
  "chat.pin_limit": "Tu dikarî herî zêde {max} axaftin li jor bihêlî",
  "chat.pin_limit_body": "Yekê ji jor rake da ku cih vebe.",

  // ---- Chats: start something new ----
  "chat.new.title": "Tiştekî nû dest pê bike",
  "chat.new.channel": "Kanaleke taybet biafirîne",
  "chat.new.channel_label": "Kanala taybet",
  "chat.new.channel_desc":
    "Odeyek ku her kesê lînka wê hebe dikare tevlî bibe. Yekê biafirîne, an bi lînkeke ku ji te re hatiye şandin tevlî bibe.",
  "chat.new.group": "Komeke taybet biafirîne",
  "chat.new.group_label": "Koma taybet",
  "chat.new.group_desc":
    "Kesên diyar hilbijêre. Heta 64 kes. Bi Bluetoothê, û bi înternetê dema vekirî be.",
  "chat.new.place": "Bi geohashê here deverekê",
  "chat.new.place_label": "Here deverekê",
  "chat.new.place_desc": "Li her derê kanaleke deverê bi geohasha wê veke.",
  "chat.new.reach": "Gihîştin",
  "chat.new.reach_internet": "Bi Bluetoothê û înternetê digihîje endaman.",
  "chat.new.reach_mesh": "Di mesafeya Bluetoothê de dixebite, ne bi înternetê.",
  "chat.new.reach_internet_desc":
    "Bi înternetê jî digihîje endaman. Relay dikarin bibînin ku kanal çalak e, lê qet peyamên wê an kî tê de ye nabînin.",
  "chat.new.reach_mesh_desc":
    "Li ser tevna herêmî dimîne. Herî taybet e, tu tişt ji mesafeya Bluetoothê dernakeve.",
  "chat.new.join_link": "Bi lînka vexwendinê tevlî kanaleke taybet bibe",
  "chat.new.back_to_chooser": "Vegere hilbijartinê",
  "chat.new.create_channel": "Kanalê biafirîne",
  "chat.new.name_required": "Pêşî navekî kanalê binivîse",
  "chat.new.name_taken": "Ev nav jixwe tê bikaranîn",
  "chat.new.create": "Biafirîne",
  "chat.new.e2ee":
    "Ji serî heta dawî şîfrekirî ye. Tenê endam dikarin peyaman bixwînin.",
  "chat.new.invite_only":
    "Tenê bi vexwendinê. Her kesê ku tu lînkê pê re parve bikî dikare tevlî bibe. Ji hemû kesên din veşartî dimîne, heta ji kesên li nêzîk jî.",
  "chat.new.name_exists": "Kanaleke bi vî navî jixwe heye.",
  "chat.new.reach_bluetooth_chip": "Tenê Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + Înternet",
  "chat.new.have_link": "Bi lînka vexwendinê tevlî bibe",

  // ---- Chats: join by link ----
  "chat.join.title": "Bi lînkê tevlî bibe",
  "chat.join.not_airhop": "Ev ne lînkeke Airhopê ye.",
  "chat.join.reach_internet": "Bi Bluetoothê û înternetê digihîje endaman.",
  "chat.join.reach_mesh": "Di mesafeya Bluetoothê de dimîne.",
  "chat.join.contact_card":
    "Koda têkiliyê. Xwediyê wê li têkiliyên te zêde dike û axaftinê vedike.",
  "chat.join.unverified": "Ev lînk nehat piştrastkirin",
  "chat.join.unverified_body":
    "Koda têkiliyê bi miftên xwe re li hev nayê, ji ber vê nehat zêdekirin. Ji xwediyê wê bixwaze ku yeke nû bişîne.",
  "chat.join.paste": "Tiştê kopîkirî bizeliqîne",
  "chat.join.join": "Tevlî bibe",
  "chat.join.public_channel":
    "Kanala giştî {name}. Her kesê li nêzîk dikare wê bixwîne.",
  "chat.join.private_channel": "Kanala taybet {name}. {reach}",
  "chat.join.dm_with": "Peyama rasterast bi {name} re.",
  "chat.join.joined_as": "Tu wek {name} tevlî bûyî",
  "chat.join.name_clash_body":
    "Tu jixwe di kanaleke din a bi navê {name} de yî. Navên kanalan tenê etîket in, ji ber vê ev vexwendin kanala xwe ya cuda vekir û ya ku tu tê de bûyî wekî xwe ma.",
  "chat.join.paste_hint":
    "Lînkeke Airhopê bi airhop:// dest pê dike. Yekê li vir bizeliqîne, an li ya ku lînkeke tikandî tê de nivîsandiye binêre.",
  "chat.join.key_note":
    "Vexwendina kanaleke taybet mifteyê bi xwe re tîne, ji ber vê tevlîbûn yekser e û ji tu kesî din tiştek nayê xwestin.",
  "chat.join.offline_note":
    "Bê înternet dixebite. Lînk li ser vê amûrê tê xwendin, û kanal bi awayê ku afirînerê wê saz kiriye digihîje kesan.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "Ew şane venebû. Piştî demekê dîsa biceribîne.",
  "chat.jump.title": "Here deverekê",
  "chat.jump.globe": "Li ser gogê hilbijêre",
  "chat.jump.globe_note": "Bizivirîne ber bi her deverê. Bê înternet dixebite.",
  "chat.jump.saved": "Deverên tomarkirî",
  "chat.jump.nearby": "Li nêzîk",
  "chat.jump.anywhere":
    "Li her derê kanaleke deverê ya giştî veke, heta li deverekê ku tu ne li wir î jî.",
  "chat.jump.geohash_note":
    "Geohasha wê binivîse. Hemû kesên ku cihê wan dikeve wê şaneyê heman kanalê parve dikin.",
  "chat.jump.teleport_note":
    "Tu ji dûr ve xuya dikî, ne ji nêzîk. Tenê bi înternetê digihîje.",
  "chat.jump.level_cell": "Şaneya {level}",
  "chat.jump.already_here":
    "Tu jixwe li vir î. “Biçe” kanala te ya {name} vedike.",
  "chat.jump.dir.n": "Bakur",
  "chat.jump.dir.ne": "Bakur-rojhilat",
  "chat.jump.dir.e": "Rojhilat",
  "chat.jump.dir.se": "Başûr-rojhilat",
  "chat.jump.dir.s": "Başûr",
  "chat.jump.dir.sw": "Başûr-rojava",
  "chat.jump.dir.w": "Rojava",
  "chat.jump.dir.nw": "Bakur-rojava",
  "chat.jump.open_n": "Şaneya li bakur veke",
  "chat.jump.open_ne": "Şaneya li bakur-rojhilat veke",
  "chat.jump.open_e": "Şaneya li rojhilat veke",
  "chat.jump.open_se": "Şaneya li başûr-rojhilat veke",
  "chat.jump.open_s": "Şaneya li başûr veke",
  "chat.jump.open_sw": "Şaneya li başûr-rojava veke",
  "chat.jump.open_w": "Şaneya li rojava veke",
  "chat.jump.open_nw": "Şaneya li bakur-rojava veke",
  "chat.jump.open_place": "{name} veke",
  "chat.jump.remove_place": "{name} ji deverên tomarkirî rake",
  "chat.jump.go": "Biçe",
  "chat.jump.how":
    "Ji bo dîtina geohashekê: kanaleke deverê veke > li navê wê bitikîne > ji wir kopî bike.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Bikişîne û bizivirîne · bi du tiliyan nêzîk bike · bitikîne û navend bike",
  "chat.globe.zoom_in": "Ji bo hilbijartina şaneyekê nêzîk bike",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Here {cell}",
  "chat.globe.larger": "Şaneya mezintir",
  "chat.globe.smaller": "Şaneya piçûktir",
  "chat.globe.label": "Gog, li ser {cell} navendkirî",
  "chat.globe.adjust":
    "Ji bo guhertina mezinahiya şaneyê ber bi jor an jêr ve bikişîne",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Negihîşt hemû endaman. Dema ew li nêzîk bin dîsa biceribîne.",
  "chat.group.you_were_added": "Tu li {name} hatî zêdekirin.",
  "chat.timer.you_set_1": "Te dema peyamên ku winda dibin kir 1 roj",
  "chat.timer.you_set_7": "Te dema peyamên ku winda dibin kir 7 roj",
  "chat.timer.you_set_30": "Te dema peyamên ku winda dibin kir 30 roj",
  "chat.timer.you_off": "Te peyamên ku winda dibin girtin",
  "chat.timer.you_set_local_1":
    "Te li ser vê telefonê dema peyamên ku winda dibin kir 1 roj",
  "chat.timer.you_set_local_7":
    "Te li ser vê telefonê dema peyamên ku winda dibin kir 7 roj",
  "chat.timer.you_set_local_30":
    "Te li ser vê telefonê dema peyamên ku winda dibin kir 30 roj",
  "chat.timer.you_off_local":
    "Te li ser vê telefonê peyamên ku winda dibin girtin",
  "chat.timer.peer_set_1": "{name} dema peyamên ku winda dibin kir 1 roj",
  "chat.timer.peer_set_7": "{name} dema peyamên ku winda dibin kir 7 roj",
  "chat.timer.peer_set_30": "{name} dema peyamên ku winda dibin kir 30 roj",
  "chat.timer.peer_off": "{name} peyamên ku winda dibin girtin",
  "chat.timer.sheet_shared":
    "Ji bo peyamên ku ji niha û pê ve tên şandin, li ser herdu telefonan. Dema her yekê li ser telefona şandyar ji kêliya şandinê, û li ser ya din ji kêliya yekem xwendinê dest pê dike. Pêşiya wêneyên dîmenderê nayê girtin.",
  "chat.timer.sheet_pending":
    "Li ser vê telefonê hat danîn. Cara din ku hûn girêdayî bin digihîje {name}, paşê li ser herdu telefonan derbasdar dibe.",
  "chat.timer.sheet_bitchat":
    "Tenê li ser vê telefonê. Sepana {name} piştgiriyê nade demên hevpar.",
  "chat.timer.sheet_local":
    "Niha tenê li ser vê telefonê. Heke sepana {name} piştgiriyê bide demên hevpar, cara din ku hûn girêdayî bibin digihîje aliyê din.",
  "chat.group.invited": "Tu bo {name} hatî vexwendin.",
  "chat.group.invited_you": "Tu bo {name} vexwendî",
  "chat.group.decline": "Red bike",
  "chat.group.decline_title": "Vexwendina bo {name} red bike?",
  "chat.group.decline_body":
    "{name} ne di têkiliyên te de ye. Heke tu asteng jî bikî, tu yê êdî jê vexwendin an peyaman wernegirî.",
  "chat.group.decline_block": "Red bike û asteng bike",
  "chat.group.you_were_removed":
    "Tu ji {name} hatî derxistin. Tu êdî nikarî li vir peyaman bixwînî an bişînî.",
  "chat.group.removed_you": "Tu ji {name} derxistî",
  "chat.group.add_failed": "Zêdekirin bi ser neket",
  "chat.group.add_failed_body":
    "Tu tişt neguherî. An ew niha nayên gihîştin, an kom bi 64 kesan tije ye, an jî tu ne afirînerê wê yî.",
  "chat.group.remove_failed": "Rakirin bi ser neket",
  "chat.group.remove_failed_body":
    "Tu tişt neguherî. Tenê kesê ku kom afirandiye dikare biguherîne kî tê de ye.",
  "chat.group.leave_creator_body":
    "Ji {name} derkeve? Te ev kom afirand, û tenê afirînerê wê dikare endaman zêde bike an rake, ji ber vê piştî ku tu derkevî kes nikare vê bike. Dîroka wê ji vê amûrê tê rakirin.",
  "chat.group.e2ee":
    "Ji serî heta dawî şîfrekirî ye. Tenê endam dikarin peyaman bixwînin.",
  "chat.group.cap":
    "Heta 64 kes, ku tu wan hildibijêrî. Lînka vexwendinê tune, ji ber vê kes bi lînkeke ku jê re hatiye şandin tevlî nabe.",
  "chat.group.reach":
    "Endamên di mesafeya Bluetoothê de peyaman rasterast werdigirin. Yên din wan bi înternetê werdigirin dema vekirî be, an jî gava ku vegerin nav mesafeyê.",
  "chat.group.members_label": "Endam",
  "chat.group.none_in_range":
    "Kes di mesafeyê de nîne. Divê endam dema tu komê diafirînî li nêzîk bin.",
  "chat.group.create_title": "Komekê biafirîne",
  "chat.group.name_placeholder": "Navê komê",
  "chat.group.create": "Biafirîne",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Tevna herêmî · Tenê Bluetooth",
  "chat.scope.mesh_desc":
    "Digihîje amûrên di mesafeya Bluetoothê de (nêzîkî 10 heta 100 metre). Înternet ne pêwîst e. Ji bo hevrêziya herêmî guncav e.",
  "chat.scope.block": "Kolan · ~100m",
  "chat.scope.block_desc":
    "Qada di asta kolanê de. Peyam bi înternetê tên girêdan da ku kesên li derveyî mesafeya Bluetoothê lê li nêzîk jî beşdar bibin.",
  "chat.scope.neighborhood": "Tax · ~1km",
  "chat.scope.neighborhood_desc":
    "Qada taxê. Bi alîkariya relayan, kesên li seranserê deverê bê girêdana Bluetoothê ya rasterast jî tên gihîştin.",
  "chat.scope.city": "Bajar · ~10km",
  "chat.scope.city_desc":
    "Kanala li seranserê bajêr. Relayên înternetê yên li gorî cih bikar tîne da ku bigihîje kesên li seranserê bajêr û derdora wî.",
  "chat.scope.province": "Parêzgeh an eyalet · ~100km",
  "chat.scope.province_desc":
    "Qada parêzgehê an eyaletê. Bi înternetê tê girêdan da ku bigihîje herêmê, li ser bi sedan kîlometreyan.",
  "chat.scope.country": "Welat an herêm · ~1000km",
  "chat.scope.country_desc":
    "Qada li seranserê welêt. Her bikarhênerekî Airhopê an bitchatê li herêmê dikare tevlî bibe û peyaman bixwîne.",
  "chat.transport.bluetooth": "Tenê Bluetooth",
  "chat.transport.both": "Bluetooth + Înternet",
  "chat.transport.internet": "Tenê înternet",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Ferman /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Hembêzeke germ bişîne",
  "chat.cmd.slap_hint": "Bi masiyekî mezin lê bixe",
  "chat.cmd.emote_needs_target": "Bibêje kî, wek /{command} @nav",
  "chat.status.sending": "Tê şandin…",
  "chat.status.undo_send": "Şandinê betal bike",
  "chat.status.undo": "Betal bike",
  "chat.status.sent": "Hat şandin",
  "chat.status.received": "Hat wergirtin",
  "chat.status.failed": "Bi ser neket",
  "chat.status.canceled": "Hat betalkirin",
  "chat.status.waiting": "Li bendê",
  "chat.status.sending_short": "Tê şandin",
  "chat.status.receiving": "Tê wergirtin",
  "chat.thread.not_available": "Li vir ne berdest e",
  "chat.thread.relay_no_media":
    "Girêka derbaskirinê peyaman dibe, lê tu pêvek an peyamên dengî venake.",
  "chat.thread.private_channel": "Kanala taybet",
  "chat.thread.location_channel": "Kanala deverê",
  "chat.thread.public_channel": "Kanala giştî",
  "chat.thread.notices": "Daxuyaniyên vê kanalê",
  "chat.thread.invite": "Kesekî bo vê kanalê vexwîne",
  "chat.thread.location_off": "Cih girtî ye · tenê digihîje kesên li nêzîk",
  "chat.thread.not_in_range": "Ne li nêzîk e. Bi înternetê tê gihandin.",
  "chat.thread.not_nearby":
    "Ne li nêzîk e. Dema ku vegere nav mesafeyê an serhêl bibe, dê were gihandin.",
  "chat.thread.no_keys":
    "Ji bo ku peyamê jê re bişînî, divê tu di mesafeya Bluetoothê de bî, an koda aliyê din skan bikî.",
  "chat.geo.card_received":
    "{name} têkiliya xwe parve kir. Ya xwe jî parve bike da ku piştî ku yek ji we cihê xwe biguherîne jî hûn bi hev re biaxivin.",
  "chat.geo.exchange_complete":
    "Têkilî hatin pevguhertin. Êdî hûn dikarin ji her derê xwe bigihînin hev.",
  "chat.geo.keep_person": "Vî kesî bihêle",
  "chat.geo.keep_person_desc":
    "Têkiliya xwe parve bike da ku piştî ku yek ji we cihê xwe biguherîne jî hûn bi hev re biaxivin. Ew ê nasnameya te ya herdemî nas bike.",
  "chat.geo.card_sent": "Hat parvekirin · li benda ya aliyê din",
  "chat.thread.left_cell":
    "Te ev dever terikand, ji ber vê ew nikare li vir xwe bigihîne te. Têkiliyan pev biguherîne da ku hûn li her derê biaxivin.",
  "chat.thread.no_route":
    "Niha nayê gihîştin. Dema rêyek peyda bibe, peyam dê were şandin.",
  "chat.thread.empty": "Hêj peyam tune",
  "chat.thread.empty_desc": "Axaftineke şîfrekirî dest pê bike.",
  "chat.thread.jump_latest": "Here peyama herî dawî",
  "chat.thread.nostr_key": "Mifteya giştî ya Nostrê",
  "chat.thread.in_range": "Di mesafeyê de",
  "chat.thread.message": "Peyam",
  "chat.thread.message_placeholder": "Peyam…",
  "chat.thread.length_full": "Peyam tije ye",
  "chat.thread.waiting_for": "Li benda vegera {name} · {percent}",
  "chat.transfer.progress": "{done} ji {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} maye",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "aliyê din",
  "chat.thread.cancel_transfer": "{name} betal bike",
  "chat.thread.hide_transfer": "Pêşveçûnê veşêre",
  "chat.thread.hide_transfer_hint": "Pel dîsa jî tê",
  "chat.thread.bridged": "bi pirê",
  "chat.thread.invite_body":
    "Li ser Airhopê di {channel} de tevlî min bibe — peyamşandina taybet a tevnê ku bê înternet jî dixebite.",
  "chat.thread.view_info": "Agahiyên {name} bibîne",
  "chat.board.urgent_one": "Daxuyaniya lezgîn ji {author} · {content}",
  "chat.board.urgent_one_anon": "Daxuyaniya lezgîn · {content}",
  "chat.thread.say_something": "Di {channel} de tiştekî bibêje.",
  "chat.thread.unconfirmed_since": "Ji {date} ve tu gihandin nehatiye erêkirin",
  "chat.thread.no_reach": "Kes li nêzîk nîne · hêj kesî ev wernegirtiye",
  "chat.thread.channel_needs_internet":
    "Înternet girtî ye · ev kanal tenê digihîje kesên di mesafeya Bluetoothê de",
  "chat.thread.cell_needs_internet":
    "Înternet girtî ye · ev şane tenê bi înternetê tê gihîştin",
  "chat.thread.geo_dm_needs_internet":
    "Înternet girtî ye · ev axaftin tenê bi înternetê tê birin",
  "chat.thread.via_gateway":
    "Înternet girtî ye · amûreke li nêzîk vê ji bo te dibe înternetê",
  "chat.thread.group_queued":
    "Hêj kes ji vê komê li nêzîk nîne. Dema ku werin nêzîk, dê bigihîje wan.",
  "chat.thread.no_group_key":
    "Tu êdî ne di vê komê de yî, ji ber vê ev nayê şandin",
  "chat.thread.no_reach_offline":
    "Înternet girtî ye û kes li nêzîk nîne · hêj kesî ev wernegirtiye",
  "chat.thread.mention": "Behsa {name} bike",
  "chat.thread.someone_talking": "{hold}. {name} diaxive.",
  "chat.thread.attach_note":
    "Vîdyo û pel tenê di mesafeya Bluetoothê de tên şandin. Wêne û peyamên dengî jî dema tu serhêl bî digihîjin têkiliyên înternetê.",
  "chat.thread.media_securing":
    "Pêşî şîfrekirin bi aliyê din re tê sazkirin. Piştî demekê dîsa biceribîne.",
  "chat.thread.media_unsupported":
    "Sepana aliyê din nikare wêne an peyamên dengî yên şîfrekirî werbigire, ji ber vê ev nehat şandin.",
  "chat.thread.media_tor":
    "Dema Tor vekirî be, wêne û peyamên dengî nikarin bi înternetê biçin.",
  "chat.thread.message_peer": "Peyamê ji {name} re bişîne",
  "chat.thread.send": "Peyamê bişîne",
  "chat.thread.group": "Kom",
  "chat.bridge.nearby_only":
    "Tenê li nêzîk: vê peyamê ji pira tevnê dûr bihêle",
  "chat.bridge.nearby_label": "Tenê li nêzîk · li ser Bluetoothê dimîne",
  "chat.bridge.bridging_label":
    "Bi deverên nêzîk ve tê girêdan · ji bo tenê li nêzîk bitikîne",
  "chat.screenshot.you_took": "Te wêneyê dîmenderê girt",
  "chat.screenshot.you_took_private":
    "Te wêneyê dîmenderê girt · ji kesî re nehat gotin",
  "chat.screenshot.peer_took": "{name} wêneyê dîmenderê girt",
  "chat.screenshot.notified_dm":
    "Ji {name} re hat ragihandin ku te wêneyê dîmenderê yê vê axaftinê girt.",
  "chat.screenshot.notified":
    "Ji her kesê di vê kanalê de re hat ragihandin ku te wêneyê dîmenderê girt.",
  "chat.screenshot.not_notified":
    "Ji kesî re nehat ragihandin. Ev kanal giştî ye, ji ber vê ragihandina wêneyê dîmenderê dê tomar bike ku tu li vir bûyî.",
  "chat.thread.error": "Çewtî",
  "chat.thread.go_back": "Vegere",
  "chat.bubble.via_bridge": "bi rêya pira tevnê",
  "chat.bubble.view_profile": "Profîla {name} bibîne",
  "chat.bubble.forwarded": "Pêşdeşandî",
  "chat.bubble.attachment": "pêvek",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Ji bo vebijarkên din du caran bitikîne û bigire",
  "chat.bubble.more_options": "Vebijarkên din",
  "chat.bubble.open_link": "{link} veke",
  "chat.bubble.link_confirm_body":
    "Di geroka te de, li derveyî Airhopê vedibe. Malper dikare navnîşana te ya IP bibîne.",
  "chat.bubble.link_confirm_open": "Veke",
  "chat.bubble.status_delivered": "Gihîşt",
  "chat.bubble.status_read": "Hat xwendin",
  "chat.bubble.failed_retry": "Nehat şandin. Ji bo dubarekirinê bitikîne.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Agahiyên peyamê",
  "chat.info.delivered_to": "Gihîşt {name}",
  "chat.info.read_by": "Ji aliyê {name} ve hat xwendin",
  "chat.info.group_reach_desc": "Niha tê gihîştin, ne erêkirina gihandinê ye",
  "chat.info.group_alone": "Endamên din tune",
  "chat.info.today_at": "Îro {time}",
  "chat.info.sending": "Tê şandin…",
  "chat.info.failed": "Nehat şandin",
  "chat.info.courier": "Hevalek wê dibe",
  "chat.info.courier_desc":
    "Ji bo gihandina bi qasî ku pêkan be radestî tevnê hat kirin",
  "chat.info.sent": "Hat şandin",
  "chat.info.queued": "Li benda şandinê",
  "chat.info.queued_desc":
    "Li ser vê telefonê tê ragirtin heta ku rêyek bigihîje aliyê din",
  "chat.info.waiting": "Li bendê…",
  "chat.info.reclaimed": "Paşve hat standin",
  "chat.info.reclaimed_desc":
    "Te ev dravdan paşve stand û xist berîka xwe, ji ber vê nayê gihandin",
  "chat.action.info": "Agahiyên peyamê",
  "chat.action.save_photos": "Di wêneyan de tomar bike",
  "chat.action.save_copy": "Kopiyekê tomar bike",
  "chat.action.forward": "Pêşde bişîne",
  "chat.action.select": "Hilbijêre",
  "chat.select.cancel": "Hilbijartinê betal bike",
  "chat.action.reply": "Bersiv bide",
  "chat.action.react": "Bi {emoji} bertek nîşan bide",
  "chat.reply.replying_to": "Bersiv bo {name}",
  "chat.reply.cancel": "Bersivê betal bike",
  "chat.reply.a11y": "Bersiv bo {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Peyama jêgirtî nîşan bide",
  "chat.reaction.chip": "Bertek bi {emoji}",
  "chat.preview.reaction": "Bi {emoji} bertek nîşan da",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Ji bitchatê hat parvekirin. Airhop nikare wê veke.",
  "chat.remote_media.tap_load": "Ji bo barkirinê bitikîne",
  "chat.remote_media.loading": "Tê barkirin…",
  "chat.remote_media.failed": "Nehat barkirin. Ji bo dubarekirinê bitikîne.",
  "chat.remote_media.internet_off": "Înternet girtî ye",
  "chat.remote_media.tor_paused": "Dema Tor vekirî be rawestandî dimîne",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Kamera",
  "chat.attach.camera_desc": "Wêne an vîdyoyekê bikişîne",
  "chat.attach.camera_desc_photo": "Wêneyekî bikişîne",
  "chat.attach.video": "Vîdyoyê tomar bike",
  "chat.attach.video_desc": "Klîpeke kurt tomar bike",
  "chat.attach.library": "Galeriya wêneyan",
  "chat.attach.library_desc": "Ji galeriya xwe hilbijêre",
  "chat.attach.document": "Belge",
  "chat.attach.document_desc": "Her cure pel an PDF bişîne",
  "chat.attach.voice": "Peyama dengî",
  "chat.attach.voice_desc": "Peyameke dengî tomar bike û bişîne",
  "chat.attach.ecash": "Ecash bişîne",
  "chat.attach.ecash_desc": "Satsên Cashu ji berîka xwe bişîne",
  "chat.attach.location": "Cih",
  "chat.attach.location_desc": "Cihê ku tu niha lê yî bişîne",
  "chat.attach.live": "Zindî biweşîne",
  "chat.attach.live_desc": "Kameraya xwe ji kesên li nêzîk re zindî biweşîne",
  "chat.attach.title": "Pêve bike",
  "chat.attach.send_anyway": "Dîsa jî bişîne",
  "chat.attach.bitchat_unopenable": "Dibe ku ew nikaribe vê veke",
  "chat.attach.bitchat_unopenable_body":
    "{name} li ser bitchatê ye, ku wêne û peyamên dengî nîşan dide lê her tiştê din wek pelekî ku nikare veke rêz dike. Ew ê bigihîje, tenê dibe ku ew nikaribe lê binêre.",
  "chat.attach.file": "Pelekî pêve bike",
  "chat.attach.unavailable": "Pêvek li vir ne berdest in",
  "chat.attach.not_sent": "Pêvek nehat şandin",
  "chat.attach.empty_file":
    "Ew pel vala ye, ji ber vê tiştek tune ku were şandin.",
  "chat.attach.read_failed":
    "Di xwendina wî pelî de tiştek xelet çû. Yekî din biceribîne.",
  "chat.attach.caption": "Binnivîsekê zêde bike…",
  "chat.attach.send": "Pêvekê bişîne",
  "chat.attach.generic": "Pêvek",
  "chat.video_prep.preparing": "Vîdyo tê amadekirin",
  "chat.video_prep.retrying": "Tê piçûkkirin",
  "chat.video_prep.waiting": "Li benda amadekirina vîdyoyê",
  "chat.video_prep.cancel": "Amadekirina vê vîdyoyê rawestîne",
  "chat.video_prep.too_large": "Ev vîdyo têra şandinê nehat piçûkkirin.",
  "chat.video_prep.unreadable": "Ev vîdyo venebû. Yeke din biceribîne.",
  "chat.video_prep.failed":
    "Di amadekirina wê vîdyoyê de tiştek xelet çû. Dîsa biceribîne.",
  "chat.video_prep.interrupted":
    "Tu berî ku vîdyo amade bibe ji Airhopê derketî. Careke din şandina wê biceribîne.",
  "chat.trim.play": "Pêşdîtinê bilîze",
  "chat.trim.pause": "Pêşdîtinê rawestîne",
  "chat.trim.start": "Destpêka klîpê",
  "chat.trim.end": "Dawiya klîpê",
  "chat.media.view_full": "Wêneyê di tevahiya dîmenderê de bibîne",
  "chat.media.gone_photo": "Wêne li ser vê amûrê nîne",
  "chat.media.gone_video": "Vîdyo li ser vê amûrê nîne",
  "chat.media.gone_voice": "Peyama dengî li ser vê amûrê nîne",
  "chat.media.gone_file": "Pel li ser vê amûrê nîne",
  "chat.media.gone_note":
    "Ji vê telefonê hat paqijkirin, an ji ya te ya kevn nehat veguhastin",
  "chat.media.ask_resend": "Dîsa bixwaze",
  "chat.media.resend_draft": "Tu dikarî {kind} careke din bişînî?",
  "chat.media.kind_photo": "wêne",
  "chat.media.kind_video": "vîdyo",
  "chat.media.kind_voice": "peyama dengî",
  "chat.media.kind_file": "pel",
  "chat.media.pause_voice": "Peyama dengî rawestîne",
  "chat.media.play_voice": "Peyama dengî bilîze",
  "chat.media.pause_video": "Vîdyoyê rawestîne",
  "chat.media.play_video": "Vîdyoyê bilîze",
  "chat.media.voice_back": "5 çirke paşve",
  "chat.media.voice_forward": "5 çirke pêşve",
  "chat.media.image": "Wêne",
  "chat.media.tap_load_photo": "Ji bo barkirina wêneyê bitikîne",
  "chat.media.tap_load_voice": "Ji bo barkirina peyama dengî bitikîne",
  "chat.media.open_document": "{name} veke",
  "chat.media.document": "belge",
  "chat.media.tap_load_video": "Ji bo barkirina vîdyoyê bitikîne",
  "chat.media.video": "Vîdyo",
  "chat.media.photo": "Wêne",
  "chat.media.close_photo": "Wêneyê bigire",
  "chat.media.save_photo": "Wêneyê di wêneyên xwe de tomar bike",
  "chat.media.share_photo": "Wêneyê parve bike",
  "chat.media.saved_videos": "Di vîdyoyên te de hat tomarkirin",
  "chat.media.saved_photos": "Di wêneyên te de hat tomarkirin",
  "chat.media.not_saved": "Nehat tomarkirin",
  "chat.media.cant_open": "Pel venabe",
  "chat.media.no_app":
    "Li ser vê amûrê tu sepan tune ku vî pelî veke an parve bike.",
  "chat.media.open_failed": "Pel venebû. Dibe ku ji pêşbîrê hatibe paqijkirin.",
  "media.blocked.nostr_only":
    "Tu vî kesî tenê bi rêya relayekê nas dikî. Tenê nivîs berdest e. Wêne, pel û peyamên dengî Bluetoothê dixwazin.",
  "media.blocked.private_channel":
    "Pêveka weşandî tê îmzekirin lê nayê şîfrekirin, ji ber vê heke bo kanaleke taybet were şandin dê neşîfrekirî be, lê nivîsa li vir şîfrekirî dimîne.",
  "media.blocked.private_group":
    "Pêveka weşandî tê îmzekirin lê nayê şîfrekirin, ji ber vê heke bo komeke taybet were şandin dê neşîfrekirî be, lê nivîsa li vir şîfrekirî dimîne.",
  "media.blocked.group_voice":
    "Dengê zindî digihîje endamên komê yên di mesafeya Bluetoothê de. Niha kes ji vê komê di mesafeyê de nîne. Peyameke dengî bo komê înternetê dixwaze.",
  "media.blocked.group_voice_tor":
    "Dengê zindî digihîje endamên komê yên di mesafeya Bluetoothê de. Niha kes ji vê komê di mesafeyê de nîne. Dema Tor vekirî be, peyama dengî nikare bi înternetê biçe.",
  "media.blocked.group_voice_off":
    "Axaftina di komê de dengê zindî bikar tîne, ku girtî ye. Ji bo gihîştina endamên di mesafeya Bluetoothê de, wê di Mîhengan de veke.",
  "media.blocked.location_channel":
    "Kanala deverê bi înternetê digihîje kesan, û wêne, pel û peyamên dengî bi Bluetoothê diçin, ji ber vê qet nagihîjin.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Cih hat parvekirin",
  "chat.location.received_summary": "Cihê xwe parve kir",
  "chat.location.title": "Cih",
  "chat.location.away": "{distance} ber bi {direction} ve",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Di nexşeyê de veke",
  "chat.location.no_forward": "Cih pêşde nayên şandin",
  "chat.location.no_forward_body":
    "Cih ji yek kesî re tê şandin. Heke tu dixwazî kesekî din jî cih bizane, li şûna wê cihê xwe parve bike.",
  "chat.location.no_fix": "Destûrê bide cih da ku bibînî ev çiqas dûr e",
  "chat.location.send_title": "Cihê xwe bişîne",
  "chat.location.send_body":
    "{name} dê yek xalê bibîne: cihê ku tu niha lê yî. Ew bi berdewamî nayê nûkirin.",
  "chat.location.send": "Cih bişîne",
  "chat.location.finding": "Cihê te tê dîtin…",
  "chat.location.no_location": "Cihê te nehat dîtin",
  "chat.location.no_location_body":
    "Destûra cih bide û bawer be ku karûbarên cih vekirî ne, paşê dîsa biceribîne.",
  "chat.location.not_delivered": "Cihê te nehat şandin",
  "chat.location.not_delivered_body":
    "Cih tenê dema nû be hêjayî şandinê ye, ji ber vê ji bo paşê nayê ragirtin. Dema ku {name} bê gihîştin dîsa biceribîne.",
  "chat.location.direction.n": "bakur",
  "chat.location.direction.ne": "bakur-rojhilat",
  "chat.location.direction.e": "rojhilat",
  "chat.location.direction.se": "başûr-rojhilat",
  "chat.location.direction.s": "başûr",
  "chat.location.direction.sw": "başûr-rojava",
  "chat.location.direction.w": "rojava",
  "chat.location.direction.nw": "bakur-rojava",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Zengil hat şandin",
  "chat.ring.received_summary": "Zengil li te da",
  "chat.ring.alert.title": "{sender} zengil lê dide",
  "chat.ring.alert.body": "Li peyamên xwe binêre",
  "chat.ring.alert.open": "Veke",
  "chat.ring.alert.snooze": "Ji bo 1 saetê rawestîne",
  "chat.ring.sent_snoozed": "Zengil hat şandin · rawestandî",
  "chat.ring.sent_too_soon": "Zengil hat şandin · pir zû ye",
  "chat.ring.sent_not_allowed": "Zengil hat şandin · destûr nîne",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Peyamên dengî li vir ne berdest in",
  "chat.voice.hold_live": "Pê bigire û zindî biaxive",
  "chat.voice.hold_record": "Ji bo tomarkirina peyameke dengî pê bigire",
  "chat.voice.cancel_recording": "Tomarkirinê betal bike",
  "chat.voice.slide_cancel": "Ji bo betalkirinê bişemitîne",
  "chat.voice.release_cancel": "Ji bo betalkirinê berde",
  "chat.voice.a11y_toggle":
    "Ji bo destpêkirin an rawestandina axaftinê du caran bitikîne.",
  "chat.voice.limit_reached": "Sînorê du deqîqeyan gihîşt, ji bo şandinê berde",
  "chat.voice.limit_sent": "Sînorê du deqîqeyan gihîşt, peyam hat şandin",
  "chat.voice.stop_send": "Tomarkirinê rawestîne û bişîne",
  "chat.voice.not_recorded": "Peyama dengî nehat tomarkirin",
  "chat.video_note.hold": "Ji bo tomarkirina peyameke vîdyoyî pê bigire",
  "chat.video_note.a11y_toggle":
    "Ji bo destpêkirin an rawestandina tomarkirinê du caran bitikîne.",
  "chat.video_note.not_recorded": "Peyama vîdyoyî nehat tomarkirin",
  "chat.video_note.limit_sent": "Dem qediya, peyama vîdyoyî hat şandin",
  "chat.video_note.a11y": "Peyama vîdyoyî, ji bo deng du caran bitikîne",
  "chat.video_note.sound_on": "Deng veke",
  "chat.video_note.sound_off": "Deng bigire",
  "chat.live_video.preview": "Vîdyoya zindî",
  "chat.live_video.badge": "Zindî",
  "chat.live_video.reconnecting": "Ji nû ve tê girêdan…",
  "chat.live_video.a11y":
    "{name} zindî diweşîne. Ji bo temaşekirinê du caran bitikîne.",
  "chat.live_video.live_from": "{name} zindî diweşîne",
  "chat.live_video.sound": "Deng",
  "chat.live_video.ended": "Weşan qediya",
  "chat.live_video.title": "Vîdyoya zindî",
  "chat.live_video.go_live": "Zindî biweşîne",
  "chat.live_video.end": "Biqedîne",
  "chat.live_video.ending": "Diqede…",
  "chat.live_video.end_title": "Vîdyoya zindî biqedîne?",
  "chat.live_video.end_body":
    "Qedandin tomarê di vê axaftinê de dihêle. Avêtin ji hemû temaşevanan re dibêje ku wê jê bibin.",
  "chat.live_video.discard": "Bavêje",
  "chat.live_video.keep": "Weşanê bidomîne",
  "chat.live_video.audience_room":
    "Her kesê di mesafeya Bluetoothê de dikare temaşe bike.",
  "chat.live_video.audience_dm": "Tenê {name} dikare temaşe bike.",
  "chat.live_video.nobody": "Niha kes di mesafeyê de nîne ku temaşe bike.",
  "chat.live_video.signal_good": "Baş diçe",
  "chat.live_video.signal_weak": "Paş dimîne",
  "chat.live_video.signal_poor":
    "Ji bo vîdyoyê pir hêdî ye, tenê deng tê şandin",
  "chat.live_video.mic": "Mîkrofon",
  "chat.live_video.no_sound": "Bê deng",
  "chat.live_video.flip": "Kamerayê biguherîne",
  "chat.live_video.camera_lost": "Kamera rawestiya, ji ber vê weşan qediya",
  "chat.live_video.failed": "Weşana zindî dest pê nekir",
  "chat.live_video.kept_here":
    "Ji bo şandina wek pel pir dirêj e. Her kesê ku temaşe kir kopiya xwe diparêze.",
  "chat.voice.lift_lock": "Ji bo tomarkirina bê dest ber bi jor ve bişemitîne",
  "chat.voice.live_speaking": "{name} diaxive",
  "chat.voice.live_ended": "Qediya",
  "chat.voice.live_stopped": "Dengê zindî qediya",
  "voice.unavailable": "Dengê zindî ne berdest e",
  "voice.recording_stopped": "Tomarkirin rawestiya",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Destûra kamerayê",
  "chat.perm.camera_purpose": "kişandina wêneyekî ji bo şandinê",
  "chat.perm.photo_label": "Destûra wêneyan",
  "chat.perm.photo_purpose": "hilbijartina wêne an vîdyoyekê ji bo şandinê",
  "chat.perm.photo_save_purpose": "tomarkirina vê di wêneyên te de",
  "chat.perm.mic_label": "Destûra mîkrofonê",
  "chat.perm.mic_live_purpose": "axaftina bi kesên li nêzîk re",
  "chat.perm.mic_note_purpose": "tomarkirina peyameke dengî",
  "chat.perm.video_note_purpose": "tomarkirina peyameke vîdyoyî",
  "chat.perm.live_video_purpose": "weşana zindî",
  "chat.perm.recording_stopped": "Tomarkirin rawestiya",
  "chat.perm.record_failed":
    "Tomarkirin dest pê nekir. Destûrên mîkrofonê kontrol bike.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Hat standin",
  "chat.ecash.reclaimed": "Paşve hat standin",
  "chat.ecash.locked": "Ji kesekî din re kilîtkirî ye",
  "chat.ecash.claiming": "Tê standin…",
  "chat.ecash.claim": "Bistîne",
  "chat.ecash.claim_amount": "{amount} {unit} bistîne",
  "chat.ecash.already_claimed": "Jixwe hatiye standin",
  "chat.ecash.already_claimed_body":
    "Her tiştê di vê tokenê de jixwe di berîka te de ye, ji ber vê tu tişt nehat zêdekirin.",

  // ---- Chats: channel info ----
  "chat.info.about": "Derbarê",
  "chat.info.group_desc":
    "Komeke taybet. Tenê endamên wê dikarin wê bixwînin, bi Bluetoothê an înternetê.",
  "chat.info.teleported_desc":
    "Kanaleke deverê ya giştî ji bo vê şaneya geohashê. Her kesê di şaneyê de, li ser Airhopê an bitchatê, wê bi înternetê parve dike. Tu ji dûr ve yî, bi laş ne li vir î.",
  "chat.info.custom_desc":
    "Kanaleke navkirî. Her kesê ku navê wê dizane dikare ji her amûreke Airhopê an bitchatê tevlî bibe.",
  "chat.info.private_e2ee": "Taybet · ji serî heta dawî şîfrekirî",
  "chat.info.public_plain": "Giştî · neşîfrekirî",
  "chat.info.teleport_privacy":
    "Deverek ku tu ji dûr ve lê yî. Bi înternetê digihîje her kesê di vê şaneyê de, û nagihîje tu kesê di mesafeya Bluetoothê de.",
  "chat.info.location_off_privacy":
    "Cih girtî ye, ji ber vê ev kanal tenê bi Bluetoothê digihîje amûrên li nêzîk. Cih veke da ku bi înternetê bigihîje şaneya deverê ya wê.",
  "chat.info.invite_privacy":
    "Tenê kesên ku tu bi lînkê vexwînî dikarin wê bixwînin. Ji hemû kesên din veşartî dimîne, heta ji kesên li nêzîk jî.",
  "chat.info.public_privacy":
    "Her kesê ku tevlî bibe dikare hemû peyaman bixwîne. Ji bo axaftina taybet peyama rasterast bikar bîne; peyamên rasterast ji serî heta dawî şîfrekirî ne.",
  "chat.info.remove_member": "Endam rake",
  "chat.info.remove_member_body":
    "{name} ji komê rake? Mifteya komê tê guhertin, ji ber vê ew êdî nikare peyamên nû bixwîne.",
  "chat.info.message_member": "Peyamê ji {name} re bişîne",
  "chat.info.remove_member_a11y": "{name} rake",
  "chat.info.no_addable":
    "Tu kesê gihîştbar ji bo zêdekirinê tune. Divê endam li nêzîk bin.",
  "chat.info.teleported_tag": "{level}  ·  ji dûr ve",
  "chat.info.active": "Çalak",
  "chat.info.members": "Endam",
  "chat.info.bookmark": "Vê deverê tomar bike",
  "chat.info.remove_bookmark": "Ji deverên tomarkirî rake",
  "chat.info.default_notice":
    "Ji kanalên bingehîn nayê derketin. Ew beşek ji protokola tevnê ya Airhopê ne.",
  "chat.info.custom_channel": "Kanala navkirî",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Geohashê kopî bike",
  "chat.info.relays": "Relay",
  "chat.info.show_relays": "Relayên ku vê kanalê hildigirin nîşan bide",
  "chat.info.relay_custom": "kesane",
  "chat.info.relays_none": "Tune. Ev şane niha tenê bi Bluetoothê ye.",
  "chat.info.search_members": "Li endaman bigere",
  "chat.info.search_members_placeholder": "Li endaman bigere…",
  "chat.info.teleported": "Ji dûr ve",
  "chat.info.creator": "Afirîner",
  "chat.info.no_matches": "Encam tune",
  "chat.info.no_one_here": "Hêj kes li vir nîne",
  "chat.info.add_members": "Endaman zêde bike",
  "chat.info.add_selected": "Endamên hilbijartî zêde bike",
  "chat.info.add": "Zêde bike",
  "chat.info.leave_group": "Ji komê derkeve",
  "chat.info.leave_channel": "Ji kanalê derkeve",
  "chat.info.leave": "Derkeve",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Ji {date} ve hûn diaxivin",
  "chat.contact.verified_since": "Ji {date} ve piştrastkirî",
  "chat.contact.anonymous": "Nenas",
  "chat.contact.anonymous_desc":
    "Navekî demkî yê geohashê, bê nasnameyeke mayînde ku were piştrastkirin",
  "chat.contact.verified": "Piştrastkirî",
  "chat.contact.verified_desc": "Koda QR ya aliyê din hat skankirin",
  "chat.contact.verified_desc_compared":
    "Kod bi aliyê din re hatin berhevkirin",
  "chat.contact.not_verified": "Nepiştrastkirî",
  "chat.contact.not_verified_desc":
    "Koda aliyê din skan bike, an di axaftineke telefonê de kodekê berhev bike, da ku bawer bî ku ew bi rastî ew e",
  "chat.contact.e2ee": "Ji serî heta dawî şîfrekirî",
  "chat.contact.e2ee_nostr":
    "Bi NIP-17 wek diyarî hatiye pêçandin, ji ber vê relay nikarin wê bixwînin",
  "chat.contact.e2ee_mesh":
    "Noise XX, û di navbera amûrên Airhopê de Double Ratchet jî",
  "chat.contact.copy_nostr": "Mifteya giştî ya Nostrê kopî bike",
  "chat.contact.nostr_key": "Mifteya giştî ya Nostrê",
  "chat.contact.cell_key_note":
    "Ev mifte girêdayî wê deverê ye ku hûn lê rastî hev hatin. Heke yek ji we cihê xwe biguherîne ew diguhere, û axaftin jî pê re radiweste. Têkiliyan pev biguherîne da ku hûn li her derê biaxivin.",
  "chat.contact.peer_name": "Navê kesî",
  "chat.contact.peer_id": "IDya kesî",
  "chat.contact.rename": "Nav biguherîne",
  "chat.contact.rename_needs_contact":
    "Tu dikarî navê kesên ku miftên wan li cem te ne biguherînî. Pêşî têkiliyan pev biguherîne, paşê ev dibe navekî ku tenê tu dibînî.",
  "chat.contact.rename_needs_keys":
    "Hêj miftên vê têkiliyê tune ne. Peyamê jê re bişîne, an koda aliyê din skan bike, û tu dikarî navekî ku tenê tu dibînî lê bikî.",
  "chat.contact.renamed_by_you": "Navê ku te lê kiriye",
  "chat.contact.copy_peer_id": "IDya kesî kopî bike",
  "chat.contact.verify": "Têkiliyê piştrast bike",
  "chat.contact.allow_ring": "Destûrê bide zengilan",
  "chat.contact.allow_ring_desc":
    "Bihêle ku ew zengil li telefona te bide da ku bala te bikişîne, heta ku ev axaftin bêdeng be jî. Moda bêdeng û “Aciz neke” dîsa jî derbasdar in.",
  "chat.contact.allow_ring_needs_keys":
    "Hêj miftên vê têkiliyê tune ne. Peyamê jê re bişîne, an koda aliyê din skan bike, da ku bikare zengil li te bide.",
  "chat.contact.allow_ring_master_off":
    "Heta ku tu {setting} di Mîhengan de venekî, kes nikare zengil li telefona te bide.",
  "chat.contact.ring_action": "Zengil lê bide",
  "chat.contact.ringing": "Zengil lê dide…",
  "chat.contact.ring_hint_nearby": "Zengil tenê dema ew li nêzîk be dixebite",
  "chat.contact.ring_hint_not_allowed": "Destûra te tune ku zengil lê bidî",
  "chat.contact.ring_hint_snoozed":
    "Zengil niha li cem aliyê din rawestandî ne",
  "chat.contact.ring_hint_too_soon": "Berî kêliyekê zengil lê hat dan",
  "chat.contact.ring_hint_again_in": "Piştî {time} dîsa zengil lê bide",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Daxuyanî",
  "chat.notices.post_area": "Daxuyaniyekê li vê deverê biweşîne",
  "chat.notices.post_mesh": "Daxuyaniyekê li tevnê biweşîne",
  "chat.notices.mark_urgent": "Wek lezgîn nîşan bike",
  "chat.notices.post": "Daxuyaniyê biweşîne",
  "chat.notices.post_short": "Biweşîne",
  "chat.notices.delete": "Daxuyaniyê jê bibe",
  "chat.notices.delete_title": "Vê daxuyaniyê jê bibe?",
  "chat.notices.delete_body":
    "Ji hemû kesên ku ew li cem wan e tê xwestin ku wê rakin. Ev nayê paşvegerandin.",
  "chat.notices.permanent": "Herdemî",
  "chat.notices.fades_soon": "zû winda dibe",
  "chat.notices.1_hour": "1 saet",
  "chat.notices.6_hours": "6 saet",
  "chat.notices.24_hours": "24 saet",
  "chat.notices.7_days": "7 roj",
  "chat.notices.fading": "winda dibe",
  "chat.notices.scope_geo": "Dever",
  "chat.notices.scope_mesh": "Tevn",
  "chat.notices.urgent_short": "Lezgîn",
  "chat.notices.permanent_warning":
    "Qet winda nabe. Giştî ye û bi vê deverê ve girêdayî ye, û tu nikarî wê paşve bigirî.",
  "chat.notices.none":
    "Hêj daxuyanî tune. Yekê biweşîne da ku ji bo kesên din li vir bimîne.",

  // ---- Chats: search results ----
  "chat.search.photos": "Wêne",
  "chat.search.videos": "Vîdyo",
  "chat.search.audio": "Deng",
  "chat.search.documents": "Belge",
  "chat.search.links": "Lînk",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Li gorî {filter} parzûn bike",
  "chat.search.no_photos": "Hêj wêne tune",
  "chat.search.no_videos": "Hêj vîdyo tune",
  "chat.search.no_audio": "Hêj deng tune",
  "chat.search.no_documents": "Hêj belge tune",
  "chat.search.no_links": "Hêj lînk tune",
  "chat.search.no_ecash": "Hêj ecash tune",
  "chat.search.no_photos_matching": "Ji bo “{query}” wêne tune",
  "chat.search.no_videos_matching": "Ji bo “{query}” vîdyo tune",
  "chat.search.no_audio_matching": "Ji bo “{query}” deng tune",
  "chat.search.no_documents_matching": "Ji bo “{query}” belge tune",
  "chat.search.no_links_matching": "Ji bo “{query}” lînk tune",
  "chat.search.no_ecash_matching": "Ji bo “{query}” ecash tune",
  "chat.search.result_a11y": "{chat}, {kind} ji {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} ku te şand",
  "chat.search.section_chats": "Axaftin",
  "chat.search.section_messages": "Peyam",
  "chat.search.section_notices": "Daxuyanî",
  "chat.search.hint":
    "Li peyam û axaftinan bigere, an li jor parzûnekê hilbijêre.",
  "chat.search.no_results": "Ji bo “{query}” encam tune",
  "chat.search.open_chat": "{name} veke",
  "chat.search.message_a11y": "{chat}, peyam ji {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, peyama te: {snippet}",
  "chat.search.notice_a11y": "Daxuyanî di {chat} de ji {author}: {snippet}",
  "chat.search.urgent": "Lezgîn ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Hemûyan xwendî nîşan bike",
  "chat.notif.clear_list": "Lîsteyê paqij bike",
  "chat.notif.title": "Agahdarî",
  "chat.notif.clear_short": "Paqij bike",
  "chat.notif.close": "Agahdariyan bigire",
  "chat.notif.none": "Hêj agahdarî tune",
  "chat.notif.none_desc":
    "Peyam, behskirin û daxuyaniyên ji kanal û axaftinên te li vir xuya dibin.",
  "chat.notif.new": "Nû",
  "chat.notif.notice_in": "daxuyanî li {channel}",
  "chat.notif.in_room": "li {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Pêşde bişîne bo…",
  "chat.forward.to": "Bo {name} pêşde bişîne",
  "chat.forward.cant_send_here": "Li vir pêşde nayê şandin",
  "chat.forward.cant_send_to": "Bo {name} pêşde nayê şandin",
  "chat.forward.too_long_for_dm":
    "Ji bo peyameke rasterast pir dirêj e. Li şûna wê bo kanalekê an komekê pêşde bişîne.",
  "chat.forward.too_long_for_public":
    "Ji bo odeyeke giştî pir dirêj e, li wir dê wek spam were veşartin. Li şûna wê bo komekê pêşde bişîne.",
  "chat.forward.channels": "Kanal",
  "chat.forward.groups": "Kom",
  "chat.forward.locations": "Dever",
  "chat.forward.dms": "Peyamên rasterast",
  "chat.forward.none": "Hêj axaftinên din tune",
  "chat.forward.app_row": "Pêşde nehat şandin",
  "chat.forward.app_row_body":
    "Ev rêz ji Airhopê ye, ne ji kesekî, ji ber vê tiştek tune ku pêşde were şandin.",
  "chat.forward.has_ecash":
    "Ecash di vê de heye, û kî pêşî wê bistîne pere jê re dimîne, ji ber vê pêşde nayê şandin.",
  "chat.forward.public_title": "Bo {name} pêşde bişîne?",
  "chat.forward.public_mesh_body":
    "Li wir her kesê li nêzîk dikare wê bixwîne, û nayê paşvegirtin.",
  "chat.forward.public_geo_body":
    "Li wir her kesê li vê deverê dikare wê bixwîne, li ser relayên înternetê yên giştî jî, û nayê paşvegirtin.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Tevn dest pê dike…",
  "mesh.banner.no_bluetooth": "Li ser vê amûrê Bluetooth tune · tenê înternet",
  "mesh.banner.bluetooth_off": "Bluetooth girtî ye · tevn ne berdest e",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth girtî ye · tevn bi Wi-Fiyê dixebite",
  "mesh.banner.permission_needed": "Destûra Bluetoothê pêwîst e",
  "mesh.banner.blocked":
    "Destûra Bluetoothê nehatiye dayîn · di Mîhengan de destûrê bide",
  "mesh.banner.advertising_unsupported":
    "Ev telefon dikare yên din bibîne lê nayê dîtin",
  "mesh.banner.paused": "Tevn rawestiyaye · tu ne amade yî",
  "mesh.banner.location_off":
    "Cih girtî ye · kanalên deverê tenê digihîjin kesên li nêzîk",
  "mesh.banner.battery_saver": "Parastina baterîyê · kêmtir tê skankirin",
  "mesh.banner.wipe_incomplete":
    "Paqijkirin neqediya · dibe ku hin dane mabin, dema ji nû ve vebe dîsa tê ceribandin",
  "mesh.banner.identity_elsewhere":
    "Nasnameya te li ser telefoneke din jî ye · ya ku tu bikar naynî paqij bike",
  "mesh.banner.wifi_off": "Wi-Fi girtî ye · pelên mezin hêdîtir tên şandin",
  "mesh.banner.clock_skew":
    "Demjimêra vê telefonê şaş e · dîrok û demê bike xweber",
  "mesh.banner.internet_off": "Înternet girtî ye · tenê Bluetooth",
  "mesh.banner.relaying": "Kes li nêzîk nîne · bi Nostrê tê derbaskirin",
  "mesh.banner.tor": "Tor vekirî ye · trafîka înternetê bi Torê diçe",
  "mesh.banner.tor_starting": "Tor dest pê dike · tê girêdan",
  "mesh.banner.tor_blocked": "Tor girê nebû · tevn hê jî dixebite",
  "mesh.banner.gateway":
    "Dergeha înternetê vekirî ye · peyamên kesên li nêzîk derbas dike",
  "mesh.banner.bridge": "Pira tevnê vekirî ye · axaftina giştî girêdayî ye",
  "mesh.banner.background_limits":
    "{brand} dibe ku tevnê li paşperdeyê rawestîne",
  "mesh.banner.action.turn_on": "Veke",
  "mesh.banner.action.allow": "Destûr bide",
  "mesh.banner.action.resume": "Bidomîne",
  "mesh.banner.action.fix": "Çareser bike",
  "mesh.banner.hint.resume": "Tevnê dîsa dide destpêkirin",
  "mesh.banner.hint.enable_bluetooth": "Ji Androidê dixwaze ku Bluetoothê veke",
  "mesh.banner.hint.app_settings":
    "Destûrên Airhopê di mîhengên pergalê de vedike",
  "mesh.banner.hint.battery_settings":
    "Mîhengên çalakiya paşperdeyê ya vê telefonê vedike",
  "mesh.banner.hint.tor_settings": "Mîhengên Torê yên Airhopê vedike",
  "mesh.banner.hint.enable_location":
    "Destûra cih dixwaze, an rave dike ka tu çawa dikarî di Mîhengan de destûrê bidî",
  "mesh.banner.dismiss": "Rake: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Vê têbîniyê her û her vedişêre",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Li kesên li nêzîk tê gerîn…",
  "mesh.radar.starting": "Tevn dest pê dike…",
  "mesh.radar.no_bluetooth": "Li ser vê amûrê Bluetooth tune",
  "mesh.radar.bluetooth_off": "Bluetooth girtî ye · lêgerîn tune",
  "mesh.radar.permission_needed": "Destûra Bluetoothê pêwîst e",
  "mesh.radar.blocked": "Destûra Bluetoothê nehatiye dayîn",
  "mesh.radar.hint_rings": "Xelek hêza sînyala BLE nîşan didin, ne dûrahiyê",
  "mesh.radar.hint_checking": "Bluetooth û destûr tên kontrolkirin",
  "mesh.radar.hint_internet": "Peyam dîsa jî bi înternetê diçin",
  "mesh.radar.hint_turn_on": "Ji bo dîtina kesan Bluetoothê veke",
  "mesh.radar.hint_allow": "Ji bo dîtina kesan destûrê bide Bluetoothê",
  "mesh.radar.hint_allow_settings":
    "Ji bo dîtina kesan di Mîhengan de destûrê bide Bluetoothê",
  "mesh.radar.signal_strong": "Bihêz",
  "mesh.radar.signal_medium": "Navîn",
  "mesh.radar.signal_weak": "Qels",
  "mesh.radar.you_center": "Tu, li navenda tevnê",
  "mesh.radar.sonar_hint":
    "Lêgerîneke sonarê dilîze. Skankirin jixwe bênavber e.",
  "mesh.radar.paused": "Tevn rawestiyaye · tu ne amade yî",
  "mesh.radar.ring_hint": "Cihê xelekê hêza sînyalê nîşan dide, ne dûrahiyê",
  "mesh.radar.set_online":
    "Ji bo dîtina kesan, di beşa “Tu” de rewşa xwe bike “Serhêl”",
  "mesh.radar.peer_in_range": "{name}, di mesafeyê de",
  "mesh.radar.peer_recent": "{name}, nû hat dîtin",
  "mesh.radar.relay_in_range": "{name}, girêka derbaskirinê, di mesafeyê de",
  "mesh.radar.relay_recent": "{name}, girêka derbaskirinê, nû hat dîtin",
  "mesh.radar.peer_hint":
    "Vebijarkên peyamşandin an dravdana bo vî kesî vedike",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Kes li nêzîk nîne",
  "mesh.peer.none_desc":
    "Amûrên din ên Airhopê an bitchatê yên di mesafeya Bluetoothê de li vir xuya dibin.",
  "mesh.peer.id_copied": "IDya kesî hat kopîkirin",
  "mesh.peer.copy_id": "IDya kesî kopî bike",
  "mesh.peer.their_name": "Bi navê {name} tê nasîn",
  "mesh.peer.in_range": "Di mesafeyê de",
  "mesh.peer.relay": "Girêka derbaskirinê",
  "mesh.peer.relay_body":
    "Radyoyek ku kesekî vekirî hiştiye da ku tevnê berfireh bike. Peyamên ku nikare bixwîne dibe. Li vir kes tune ku tu peyamê jê re bişînî.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, girêka derbaskirinê",
  "mesh.peer.send_dm": "Peyameke rasterast bişîne",
  "mesh.peer.message": "Peyam bişîne",
  "mesh.peer.send_sats": "Ecash bişîne",
  "mesh.peer.view_peer_online": "{name} bibîne, serhêl",
  "mesh.peer.view_relay_online": "{name} bibîne, serhêl, girêka derbaskirinê",
  "mesh.peer.last_seen_at": "Dawî {ago} hat dîtin",
  "mesh.peer.direct": "Girêdana rasterast",
  "mesh.peer.check_distance": "Dûrahiyê kontrol bike",
  "mesh.peer.checking": "Tê kontrolkirin",
  "mesh.peer.no_reply": "Bersiv tune",
  "mesh.peer.no_reply_hint":
    "Dibe ku ew çûbe cihekî din, an jî dibe ku sepana aliyê din bersiv nede",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Herêm",
  "mesh.level.province": "Parêzgeh",
  "mesh.level.city": "Bajar",
  "mesh.level.neighborhood": "Tax",
  "mesh.level.block": "Kolan",
  "mesh.level.building": "Avahî",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Ji bo xerckirinê",
  "wallet.balance.unit_hint": "Di navbera satoshi û bitcoinê de diguhere",
  "wallet.balance.a11y": "Bermayî {value} {unit}",
  "wallet.balance.locked":
    "Bîrgeha berîkê kilîtkirî ye. Ecasha te di pelekî şîfrekirî de tê parastin ku mifteya wî di depoya ewle ya amûrê de ye, û ew nehat vekirin. Kilîda amûra xwe veke û Airhopê dîsa veke.",
  "wallet.balance.tor_blocked":
    "Tor vekirî ye, loma daxwazên ji darbxaneyan re têne astengkirin: ew ê bi înterneta vekirî derkevin û IPya te bi ecasha te ve girê bidin. Şandin û wergirtin bi tevnê hîn dixebite. Ji bo ku dîsa jî bigihîjî darbxaneyan, {setting} di Mîhengan de veke.",
  "wallet.balance.offline":
    "Bê înternet. Tu hîn dikarî pere bidî kesên li nêzîk û tokenan bişînî.",
  "wallet.balance.internet_off":
    "Înternet girtî ye, loma berîk tenê li nêzîk dixebite. Ji bo gihîştina darbxaneyan {setting} di Mîhengan de veke.",
  "wallet.balance.unconfirmed_note": "{amount} hîn darbxaneyê nepejirandiye",
  "wallet.balance.reserved_note":
    "{amount} ji bo şandineke di rê de hatiye veqetandin",
  "wallet.balance.other_mint_note":
    "{amount} di hesabekî darbxaneyê yê cuda de",
  "wallet.balance.test_mint_note":
    "Pereyê lîstikê yê darbxaneyeke ceribandinê jî dihewîne. Ew ne bitcoin e û nayê vekişandin.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Tokena ecashê bişîne, dema bermayî vala be ne berdest e",
  "wallet.action.scan": "Skan bike",
  "wallet.action.scan_a11y": "Tokenek, fatûreyek an npub skan bike",
  "wallet.choose.paste": "Tokenekê bizeliqîne",
  "wallet.choose.paste_desc": "Bê înternet dixebite",
  "wallet.choose.scan": "Koda QR skan bike",
  "wallet.choose.scan_desc": "Tokeneke Cashu ji her berîkekê",
  "wallet.choose.topup": "Bi Lightningê pere têxe",
  "wallet.choose.topup_desc": "Fatûreyekê ji her berîkeke Lightning bide",
  "wallet.choose.token": "Tokenekê çêke",
  "wallet.choose.token_desc":
    "Parve bike an koda QR nîşan bide, bê înternet jî",
  "wallet.choose.zap": "Bo têkiliyeke Nostr zap bişîne",
  "wallet.choose.zap_desc": "Bo npuba têkiliyê, bi înternetê",
  "wallet.choose.invoice": "Fatûreyeke Lightning bide",
  "wallet.choose.invoice_desc": "Bo her berîkeke Lightning vekişîne",
  "wallet.choose.tor_paused": "Dema Tor vekirî be, rawestiyayî ye",
  "wallet.choose.offline": "Înternet pêwîst e",
  "wallet.choose.internet_off": "Înternet girtî ye",
  "wallet.choose.needs_mint": "Pêşî darbxaneyekê zêde bike",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Token nehat çêkirin",
  "wallet.send.unverified_note":
    "Beşek ji vê dravdanê ecash e ku darbxaneyê hîn nepejirandiye.",
  "wallet.send.title": "Ecash bişîne",
  "wallet.send.amount_in": "Mîqdar bi {unit}",
  "wallet.send.body":
    "Bê înternet ji ecasha ku jixwe li cem te ye tê çêkirin. Heta ku tu nepejirînî ku token gihîştiye, tiştek bi temamî ji bermayiya te dernakeve.",
  "wallet.send.fee_note":
    "{spend} {unit} ji bermayiya te derdikeve; {fee} ya zêde xerca darbxaneyê dide, da ku wergir wê nede",
  "wallet.send.qr_too_big":
    "Ev token li ser gelek diravan belav bûye û di koda QR de cih nabe. Li şûna wê parve bike an kopî bike, an jî ji bo komkirinê li darbxaneyê nû bike.",
  "wallet.send.bearer_note":
    "Kî vê nivîsê digire, xwediyê pereyan e. Dirav hatine veqetandin, ne xerckirin: eger ew negihîje tu kesî, tu dikarî wan di Çalakiyê de paşve bistînî.",
  "wallet.send.qr_too_big_short":
    "Ev token li ser gelek diravan belav bûye û di koda QR de cih nabe. Li şûna wê parve bike an kopî bike.",
  "wallet.send.scan_note":
    "Bila ew vê bi berîka xwe skan bike. Heta tu wê wekî wergirtî nîşan nekî, hîn dikare paşve were standin.",
  "wallet.send.mesh_note":
    "Token wekî peyameke rasterast a şîfrekirî bi tevnê diçe. Înternet ne pêwîst e.",
  "wallet.send.no_peers_note":
    "Ji bo dîtina amûrên li nêzîk beşa “Tevn” veke, an tokenê bi rêyeke din parve bike.",
  "wallet.send.send_to": "Bo {name} bişîne",
  "wallet.send.memo": "Têbînî (vebijarkî, bi tokenê re diçe)",
  "wallet.send.building": "Tê çêkirin…",
  "wallet.send.build": "Tokenê çêke",
  "wallet.send.inexact_body":
    "Diravên te bê înternet nikarin tam {amount} {unit} pêk bînin. Herî kêm tu dikarî tokeneke {spend} {unit} çêkî, û bê înternet pereyê vegerê tune: zêdeyiya {extra} {unit} diçe ba wergir.",
  "wallet.send.send_amount": "{amount} bişîne",
  "wallet.send.sent_to": "{amount} {unit} bo {name} hat şandin",
  "wallet.send.sent_to_body":
    "{route} Heta tu bipejirînî ku gihîştiye destê wergir, an heta darbxane ragihîne ku token hat pere kirin, ew di Çalakiyê de dikare paşve were standin.",
  "wallet.send.copy_token": "Tokenê kopî bike",
  "wallet.send.share_token": "Tokenê parve bike",
  "wallet.send.open_in_wallet": "Vê tokenê di berîkeke din de veke",
  "wallet.send.open_in_wallet_short": "Di berîkê de veke",
  "wallet.send.to_peer": "Tokenê bo kesekî li nêzîk bişîne",
  "wallet.send.to_peer_short": "Bo kesekî bişîne",
  "wallet.send.mark_delivered": "Wekî wergirtî nîşan bike",
  "wallet.send.they_got_it": "Gihîşt",
  "wallet.send.keep_pending": "Vê şandinê li bendê bihêle",
  "wallet.send.decide_later": "Paşê biryar bide",
  "wallet.send.no_peers": "Kes li nêzîk nîne",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Ev dravdana te bi xwe ye",
  "wallet.receive.own_payment_body":
    "Ev dirav hîn ji bo şandineke ku te bi dawî neaniye veqetandî ne, loma tiştek tune ku were standin. Li ser wê dravdanê “Paşve bistîne” bi kar bîne da ku rasterast vegerin bermayiya te.",
  "wallet.receive.already_have": "Jixwe di berîka te de ye",
  "wallet.receive.already_have_body":
    "Her tiştê di vê tokenê de jixwe li vir hatiye tomarkirin, loma tiştek nehat zêdekirin. Bermayî neguherîn.",
  "wallet.receive.claiming": "Hîn li benda darbxaneyê ye",
  "wallet.receive.claiming_body":
    "Standineke berê ya vê tokenê hîn ji aliyê darbxaneyê ve nehatiye pejirandin, loma tiştekî nû nehat şandin. Berîk wê bixweber bi dawî tîne. Eger darbxaneyê qet ew negirtibe, tu dikarî dîsa bistînî.",
  "wallet.receive.stored_unconfirmed":
    "Ji {mint} hat tomarkirin, lê hîn darbxaneyê nepejirandiye ({reason}).",
  "wallet.receive.offline": "bê înternet",
  "wallet.receive.redeemed_here":
    "Li {mint} hat pere kirin. Ev ecash êdî tenê ya te ye: kopiya şandyar êdî naxebite.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Li {mint} hat pere kirin. Êdî bi delîl ya te ye: kopiya şandyar a vê tokenê êdî naxebite.",
  "wallet.receive.pending_unconfirmed":
    "Ji {mint} hat tomarkirin, lê darbxaneyê hîn nepejirandiye ku ew nehatiye xerckirin. Îmzeya wê rast e, loma token resen e. Gava tu bigihîjî înternetê, bi darbxaneyê re bixweber tê pejirandin.",
  "wallet.receive.dleq_ok": "Îmzeya darbxaneyê rast e, loma token resen e.",
  "wallet.receive.dleq_warning":
    "Heta ku bi înternetê neyê pejirandin, di prensîbê de dibe ku şandyar ew li cihekî din xerc kiribe.",
  "wallet.receive.failed": "Nehat wergirtin",
  "wallet.receive.title": "Ecash wergire",
  "wallet.receive.body":
    "Tokeneke Cashu bizeliqîne. Bi înternetê re yekser li darbxaneyê tê pere kirin; bê înternet tê tomarkirin û gava tu dîsa bigihîjî înternetê, bi darbxaneyê re bixweber tê pejirandin.",
  "wallet.receive.scan": "Koda QR ya ecashê skan bike",
  "wallet.receive.receiving": "Tê wergirtin…",
  "wallet.receive.paste": "Tiştê kopîkirî bizeliqîne",
  "wallet.receive.trust_mint_body":
    "{mint} tenê zêde bike eger tu bi kesê ku wê birêve dibe bawer dikî: darbxane Bitcoina ku piştgiriya ecasha te dike digire. Zêdekirina wê carekê înternetê dixwaze; piştî wê, tokenên wê bê înternet dikarin werin wergirtin.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap ji {from}… hat wergirtin û di berîka te de hat pere kirin.",
  "wallet.zap.title": "Bo nasnameyeke Nostr zap bişîne",
  "wallet.zap.not_npub": "ne npub e",
  "wallet.zap.bad_key": "mifteya xelet",
  "wallet.zap.invalid_pubkey": "Mifteya giştî ne derbasdar e",
  "wallet.zap.invalid_pubkey_body":
    "npub1… an mifteya giştî ya Nostr bi 64 tîpên hex binivîse.",
  "wallet.zap.sent": "Nutzap hat şandin",
  "wallet.zap.body":
    "Eger wergir agahiyên nutzap ên NIP-61 belav bike, ecash bi mifteya wergir ve tê kilîtkirin da ku kesekî din nikaribe xerc bike, û paşve nayê standin. Eger na, li şûna wê wekî tokeneke ku dikare paşve were standin diçe. Dê ji te re were gotin ka kîjan çêbû.",
  "wallet.zap.contact": "Bo {name} zap bişîne",
  "wallet.zap.pubkey_placeholder": "npub1… an hex a 64 tîpî",
  "wallet.zap.sending": "Tê şandin…",
  "wallet.nostr.copied_body":
    "Vê bide kesekî û ew dikare ji Airhopê an her berîkeke din a Nostr bo te zap bişîne, bêyî ku Bluetooth pêwîst be.",
  "wallet.nostr.copy_key":
    "Mifteya xwe ya Nostr kopî bike da ku xelk bikarin bo te zap bişînin",
  "wallet.nostr.your_key": "Mifteya te ya Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Darbxane hat zêdekirin",
  "wallet.mint.add_failed": "Darbxane nehat zêdekirin",
  "wallet.mint.added_named": "{name} hat zêdekirin",
  "wallet.mint.added_body":
    "{mint} {units} derdixe. Miftên wê li ser vê amûrê di pêşbîrê de hatine tomarkirin, loma tokenên wê niha bê înternet jî dikarin werin piştrastkirin.",
  "wallet.mint.remove_plain":
    "{mint} ji berîka xwe rake? Miftên wê yên di pêşbîrê de jî diçin, loma êdî tokenên wê bê înternet nayên piştrastkirin.",
  "wallet.mint.remove_holdings":
    "Li cem {mint} heye:\n{holdings}\nRakirina wê van hemûyan ji vê amûrê jê dibe. Pêşî wan vekişîne an bişîne.",
  "wallet.mint.title": "Darbxane",
  "wallet.mint.none_desc":
    "Darbxane ecasha te derdixe û pere dike. Yekê zêde bike da ku bi Lightningê pere têxî an tokenên wê qebûl bikî.",
  "wallet.mint.add": "Darbxaneyekê zêde bike",
  "wallet.mint.add_body":
    "Darbxane Bitcoina ku piştgiriya ecasha te dike digire, loma yekê hilbijêre ku tu dikarî bermayiya ku li wir dihêlî bispêrî wê. URL berî tomarkirinê tê kontrolkirin. Eger tu naxwazî bi tu kesî bawer bikî, darbxaneya xwe bi Nutshell bixebitîne.",
  "wallet.mint.consolidate_body":
    "Tokenek tenê dikare navê yek darbxaneyê bibe, loma bermayiyeke ku li ser çend darbxaneyan belav bûye nikare mîqdareke ji ya ku darbxaneya herî mezin digire mezintir bide. Airhop dikare wê veguhêze: her darbxaneya din fatûreyeke Lightning dide ku ya hilbijartî derdixe. Xerceke biçûk a rêkirinê heye û înternet pêwîst e.",
  "wallet.mint.add_short": "Darbxane zêde bike",
  "wallet.mint.checking": "Tê kontrolkirin…",
  "wallet.mint.remove_with_balance": "Darbxaneya bi bermayî rake?",
  "wallet.mint.remove": "Darbxaneyê rake",
  "wallet.mint.delete_anyway": "Dîsa jî jê bibe",
  "wallet.mint.consolidate": "Hemû bermayiyan bo yek darbxaneyê veguhêze",
  "wallet.mint.confirm_with": "Bermayiyê li cem {mint} kontrol bike",
  "wallet.mint.available_amount": "{amount} {unit} berdest",
  "wallet.mint.move_everything_to": "Her tiştî bo {mint} veguhêze",
  "wallet.mint.consolidate_title": "Bo yek darbxaneyê veguhêze",
  "wallet.mint.moving": "Tê veguhastin…",
  "wallet.mint.move": "Veguhêze",
  "wallet.mint.moved": "Hat veguhastin",
  "wallet.mint.moved_body":
    "Piştî {fees} {unit} xercên rêkirina Lightning, niha {amount} {unit} li cem {mint} heye.",
  "wallet.mint.nothing_moved": "Tiştek nehat veguhastin",
  "wallet.mint.move_pending": "Di rê de ye",
  "wallet.mint.deposit_pending":
    "{amount} {unit} ji {mint} derket û ber bi {target} ve di rê de ye. Gava veguhastin were standin digihîje, û berîk her dîsa hewl dide.",
  "wallet.mint.destination": "· mebest",
  "wallet.mint.will_move": "· dê were veguhastin",
  "wallet.mint.issued_by": "Darbxane",
  "wallet.mint.test_badge": "Ceribandin",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Xistina pere bo berîka Airhopê",
  "wallet.ln.invoice_failed": "Fatûre nehat çêkirin",
  "wallet.ln.price_failed": "Bihayê vê fatûreyê nehat hesibandin",
  "wallet.ln.paid": "Hat dayîn",
  "wallet.ln.deposit_credited":
    "Fatûre hat dayîn û {mint} {amount} {unit} derxist. Ev bermayî pejirandî ye: tu dikarî yekser bê înternet xerc bikî.",
  "wallet.ln.withdrawn":
    "{amount} {unit} bi Lightningê hat dayîn. Darbxaneyê {fee} {unit} xerca rêkirinê girt.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} bi Lightningê hat dayîn. Darbxaneyê {fee} {unit} xerca rêkirinê girt û {change} {unit} ji rezervê vegerand bermayiya te.",
  "wallet.ln.payment_failed": "Dravdan bi ser neket",
  "wallet.ln.deposit_body":
    "Darbxane fatûreyekê dide te. Wê ji her berîkeke Lightning bide û sats wekî ecasheke ku tu dikarî bê înternet xerc bikî vedigerin.",
  "wallet.ln.pay_invoice_for":
    "Ji bo {amount} {unit} vê fatûreyê bide. Berîk li benda dravdanê ye û dê ecasha te bixweber derxe.",
  "wallet.ln.expired_body":
    "Dema vê fatûreyê qediya. Eger te berê ew dabe, bermayî bixweber tê zêdekirin.",
  "wallet.ln.waiting_expires": "Li benda dravdanê · di {countdown} de diqede",
  "wallet.ln.withdraw_body":
    "Fatûreyeke bolt11 bizeliqîne û darbxane wê ji ecasha te dide. Pêşî bihayê rezerva rêkirinê ji te re tê nîşandan; çi ku rêkirin bi kar neyne vedigere bermayiya te.",
  "wallet.ln.up_to": "heta {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} bide",
  "wallet.ln.deposit_title": "Bi Lightningê pere têxe",
  "wallet.ln.amount_placeholder": "Mîqdar bi sats",
  "wallet.ln.requesting": "Tê xwestin…",
  "wallet.ln.get_invoice": "Fatûreyê bixwaze",
  "wallet.ln.copy_invoice": "Fatûreyê kopî bike",
  "wallet.ln.open_wallet": "Di berîkeke Lightning de veke",
  "wallet.ln.open_wallet_short": "Di berîkê de veke",
  "wallet.ln.waiting": "Li benda dravdanê…",
  "wallet.ln.new_invoice": "Fatûreyeke nû çêke",
  "wallet.ln.new_invoice_short": "Fatûreya nû",
  "wallet.ln.withdraw_title": "Bo Lightningê vekişîne",
  "wallet.ln.scan_invoice": "Koda QR ya fatûreya Lightning skan bike",
  "wallet.ln.paid_from": "Çavkaniya dravdanê",
  "wallet.ln.invoice": "Fatûre",
  "wallet.ln.routing_reserve": "Rezerva rêkirinê",
  "wallet.ln.reserved": "Ji bermayiyê veqetandî",
  "wallet.ln.paying": "Tê dayîn…",
  "wallet.ln.get_quote": "Bihayê bixwaze",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Paşkeft nehat sazkirin",
  "wallet.backup.on": "Paşkeft vekirî ye",
  "wallet.backup.on_body":
    "Bermayiya te niha dikare ji wan diwanzdeh peyvan dîsa were avakirin.\n\nHer tiştê ku kesekî din daye te, heta tu li darbxaneyê nû nekî, li derveyî hevokê dimîne, û vegerandin lîsteya darbxaneyên te dixwaze, loma wê nivîsandî li kêleka peyvan bihêle.",
  "wallet.backup.no_phrase": "Hevok nehatiye tomarkirin",
  "wallet.backup.no_phrase_body":
    "Hevoka vegerandinê ji depoya ewle ya amûrê nehat xwendin. Kilîda amûrê veke û dîsa biceribîne.",
  "wallet.backup.replace_title": "Hevoka xwe ya niha biguherîne?",
  "wallet.backup.replace_body":
    "Hevoka te ya vegerandinê jixwe heye. Eger yeke cuda vegerînî, ew dikeve şûna wê. Diravên ku hevoka kevn jixwe digire li ser vê amûrê dikarin werin xerckirin, lê êdî nayên vegerandin, loma berî ku bidomînî, bawer be ku peyvên kevn nivîsandî ne.",
  "wallet.backup.replace": "Biguherîne",
  "wallet.backup.replace_unseen_body":
    "Hevoka vegerandinê ya vê berîkê jixwe heye: dema berîk hat sazkirin ji bo te hat çêkirin, û diravên te di bin wê de hatin çêkirin. Eger hevokeke cuda vegerînî, ew bi temamî dikeve şûna wê. Dirav li ser vê amûrê dikarin werin xerckirin û cara din ku her darbxane were nûkirin, derbasî bin hevoka nû dibin.",
  "wallet.backup.invalid_phrase": "Ev hevok ne derbasdar e",
  "wallet.backup.invalid_phrase_body":
    "Kontroleke rastbûnê di hevokê de heye û ev hevok jê derbas nabe. Li peyveke şaş nivîsandî, kêm an cih guhertî binêre.",
  "wallet.backup.not_bip39":
    "Ev ne peyvên BIP-39 ne: {words}. Rastnivîsê kontrol bike.",
  "wallet.backup.add_mint_first": "Pêşî darbxaneyekê zêde bike",
  "wallet.backup.add_mint_first_body":
    "Vegerandin bi pirsîna ji darbxaneyê dixebite ka wê kîjan dirav ji bo te îmze kirine, loma divê bizane ji kîjan darbxaneyê bipirse. Darbxaneyên ku te bi kar dianîn zêde bike, paşê vegerîne.",
  "wallet.backup.restore_failed": "Vegerandin bi ser neket",
  "wallet.backup.phrase": "Hevoka vegerandinê",
  "wallet.backup.auth_prompt":
    "Ji bo nîşandana hevoka vegerandinê, nîşan bide ku tu yî",
  "wallet.backup.state_unconfirmed": "Paşkeft vekirî ye lê nehatiye pejirandin",
  "wallet.backup.state_off": "Paşkeft girtî ye",
  "wallet.backup.badge_on": "Vekirî",
  "wallet.backup.badge_unconfirmed": "Nepejirandî",
  "wallet.backup.badge_off": "Girtî",
  "wallet.backup.view": "Hevoka vegerandinê bibîne",
  "wallet.backup.setup": "Hevoka vegerandinê saz bike",
  "wallet.backup.view_short": "Hevokê bibîne",
  "wallet.backup.setup_short": "Saz bike",
  "wallet.backup.restore": "Berîkekê ji hevoka vegerandinê vegerîne",
  "wallet.backup.restore_short": "Vegerîne",
  "wallet.backup.setup_title": "Hevokeke vegerandinê saz bike",
  "wallet.backup.on_body_short":
    "Bermayiya te dikare li ser amûreke nû ji diwanzdeh peyvên te dîsa were avakirin.",
  "wallet.backup.unconfirmed_body":
    "Te qet kopiyeke nivîsandî nepejirand. Niha peyv tenê li ser vê telefonê hene, lê paşkeft ji bo wê ye ku piştî windabûna vê telefonê jî bimîne. Hevokê bibîne û binivîse.",
  "wallet.backup.not_covered":
    "{amount} hîn ne di bin hevoka te de ye. Diravên ku ji te re hatine dayîn nehêniyên şandyarê xwe hildigirin, loma tenê piştî guhertinê dikevin bin hevoka te. Ji bo ewlekirina wan darbxaneyekê nû bike.",
  "wallet.backup.off_body":
    "Ecasha te tenê li ser vê telefonê heye. Eger tu wê winda bikî, tu kes nikare pere vegerîne, tu jî. Hevoka vegerandinê diwanzdeh peyv in ku dikarin bermayiya te li her derê dîsa ava bikin.",
  "wallet.backup.about_to_see":
    "Tu ê niha diwanzdeh peyvan bibînî. Ew bi xwe pere ne.",
  "wallet.backup.exact_order":
    "Diwanzdeh peyv, tam bi vê rêzê. Ew li cem kê hebin, xwediyê bermayiya te ye.",
  "wallet.backup.verify_body":
    "Hevokeke ku kesî nenivîsandibe ji tunebûna hevokê xirabtir e, ji ber ku wek parastinekê xuya dike ku bi rastî tune ye. Du peyv ji bo pejirandinê.",
  "wallet.backup.verify_mismatch":
    "Ev li hev nayê. Kopiya xwe ya nivîsandî kontrol bike.",
  "wallet.backup.restore_body":
    "Diwanzdeh peyvan binivîse. Airhop diravên te ji nû ve hesab dike û ji her darbxaneyê dipirse ka wê kîjan ji wan îmze kirine, loma bermayî ji tomarên darbxaneyê vedigere.",
  "wallet.backup.warn_secret":
    "Kî wan bixwîne dikare bermayiya te bibe. Wêneyê dîmenderê ji wan negire û wan li ser vê telefonê tomar neke.",
  "wallet.backup.warn_paper":
    "Wan li ser kaxezê binivîse û li cihekî ewle bihêle. Eger telefon winda bibe, Airhop nikare wan dîsa nîşanî te bide.",
  "wallet.backup.warn_scope":
    "Ew tenê ecasha te dîsa ava dikin. Nasname, axaftin û têkiliyên te tê de nînin.",
  "wallet.backup.warn_mints":
    "Vegerandin divê ji darbxaneyê bipirse ka wê kîjan dirav îmze kirine, loma lîsteya darbxaneyên xwe li kêleka peyvan binivîse.",
  "wallet.backup.preparing": "Tê amadekirin…",
  "wallet.backup.show_phrase": "Hevoka min nîşan bide",
  "wallet.backup.your_phrase": "Hevoka te ya vegerandinê",
  "wallet.backup.write_down": "Van binivîse",
  "wallet.backup.copy_phrase": "Hevoka vegerandinê kopî bike",
  "wallet.backup.copy_clipboard": "Kopî bike",
  "wallet.backup.written_down": "Min ew nivîsandin",
  "wallet.backup.check_copy": "Kopiya xwe kontrol bike",
  "wallet.backup.confirm": "Bipejirîne",
  "wallet.backup.restore_title": "Ji hevokê vegerîne",
  "wallet.backup.phrase_placeholder":
    "diwanzdeh peyv, bi valahiyan ji hev cuda",
  "wallet.backup.no_mints_yet":
    "Hîn tu darbxane nehatiye zêdekirin. Vegerandin divê ji darbxaneyeke diyar bipirse, loma pêşî yên ku te bi kar dianîn zêde bike.",
  "wallet.backup.scanning": "Tê skankirin…",
  "wallet.backup.restore_progress": "{mint} · koma miftan {step} ji {total}",
  "wallet.backup.will_scan":
    "Dê were skankirin: {mints}. Ji darbxaneyeke ku te zêde nekiriye qet nayê pirsîn, loma bermayiya wê nayê dîtin.",
  "wallet.backup.word_n": "Peyva {position}",
  "wallet.backup.unreachable_mints":
    "Gihîştin bi ser neket: {mints}. Her bermayiya li wir hîn li wir e. Dema girêdana te baştir be, dîsa biceribîne.",
  "wallet.backup.nothing_recovered":
    "Ji darbxaneyên skankirî tiştek venegeriya.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Wekî wergirtî nîşan bike?",
  "wallet.delivered.body":
    "Ev {amount} {unit} bi temamî berdide. Eger bi rastî qet negihîştibe, tu yê nikaribî wê paşve bistînî.",
  "wallet.delivered.body_generic":
    "Ev mîqdara veqetandî bi temamî berdide. Eger bi rastî qet negihîştibe, tu yê nikaribî wê paşve bistînî.",
  "wallet.delivered.cancel": "Hîn na",
  "wallet.delivered.confirm": "Gihîşt",
  "wallet.reclaim.title": "Vê tokenê paşve bistîne?",
  "wallet.reclaim.body":
    "{amount} {unit} vedigere bermayiya te, û gava gihîştina darbxaneyê pêkan be, tokena ku te daye êdî naxebite. Eger wergir berî wê demê tokenê pere bike, ew ya wergir dimîne.",
  "wallet.reclaim.keep": "Li bendê bihêle",
  "wallet.reclaim.confirm": "Paşve bistîne",
  "wallet.reclaim.claimed_title": "Wergir jixwe ew stand",
  "wallet.reclaim.claimed_body":
    "Darbxane dibêje ku ev token jixwe hatiye pere kirin, loma {amount} {unit} gihîşt wergir û tiştek venegeriya bermayiya te.",
  "wallet.copied.token_body":
    "Token hat kopîkirin. Heta tu wê wekî wergirtî nîşan nekî, li vir veqetandî dimîne, loma eger hewla yekem bi ser nekeve tu dikarî dîsa wê bizeliqînî.",
  "wallet.copied.refused_token_body":
    "Token hat kopîkirin. Ev berîk êdî wê naxe hesabê, loma tu dikarî wê vegerînî şandyarê wê.",
  "wallet.copied.phrase_body":
    "Wê di rêveberê şîfreyan de bizeliqîne, paşê tiştê kopîkirî paqij bike. Sepanên din dikarin tiştê kopîkirî bixwînin, û di hin sazkirinan de ew bi amûrên te yên din re tê hevdemkirin.",
  "wallet.refresh.failed": "Nûkirin bi ser neket",
  "wallet.refresh.partly": "Beşek hat nûkirin",
  "wallet.refresh.done": "Hat nûkirin",
  "wallet.refresh.unreachable":
    "Gihîştina {mints} bi ser neket. Her tiştê din rojane ye.",
  "wallet.refresh.swapped":
    "{amount} {unit} hat pejirandin û bi ecasheke nû hat guhertin.",
  "wallet.refresh.secured":
    "{amount} {unit} niha di bin hevoka te ya vegerandinê de ye.",
  "wallet.refresh.refused":
    "Darbxaneyê {amount} {unit} red kir û ew ji bermayiya te hat rakirin. Token di Çalakiyê de dimîne.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} hîn li benda darbxaneyê ye û dê paşê were pejirandin.",
  "wallet.refresh.all_confirmed":
    "Her tiştê li vir jixwe ji aliyê darbxaneyê ve hatibû pejirandin.",
  "wallet.pending.reserved_desc":
    "Hat çêkirin û veqetandin, gihîştin nehatiye pejirandin. Dirav li derveyî bermayiya te têne girtin da ku du caran neyên xerckirin.",
  "wallet.pending.locked_desc":
    "Jixwe bi mifteya wergir ve hatiye kilîtkirin, loma tenê ew dikare xerc bike. Tenê hîn negihîştiye destê wergir. Ji bo temamkirinê tokenê parve bike.",
  "wallet.pending.show_qr": "Vê tokenê wekî koda QR nîşan bide",
  "wallet.pending.copy_again": "Tokenê dîsa kopî bike",
  "wallet.pending.share_again": "Tokenê dîsa parve bike",
  "wallet.pending.mark_delivered": "Wekî wergirtî nîşan bike",
  "wallet.pending.delivered": "Hat wergirtin",
  "wallet.pending.reclaim_into": "Vê tokenê paşve bistîne nav bermayiya xwe",
  "wallet.activity.title": "Çalakî",
  "wallet.activity.none": "Hîn tiştek tune",
  "wallet.activity.none_hint":
    "Ecash ji te re nû ye? Li jor li {help} bitikîne da ku bibînî çawa dixebite.",
  "wallet.activity.show_fewer": "Dravdanên kêmtir nîşan bide",
  "wallet.activity.show_less": "Kêmtir nîşan bide",
  "wallet.activity.received_unconfirmed": "Hat wergirtin, nepejirandî",
  "wallet.activity.received": "Hat wergirtin",
  "wallet.activity.receive_failed": "Wergirtin bi ser neket",
  "wallet.activity.reclaimed": "Paşve hat standin",
  "wallet.activity.send_failed": "Şandin bi ser neket",
  "wallet.activity.sent": "Hat şandin",
  "wallet.activity.status_pending": "li bendê",
  "wallet.activity.status_failed": "bi ser neket",
  "wallet.activity.status_reclaimed": "paşve hat standin",
  "wallet.activity.status_expired": "dema wê qediya",
  "wallet.activity.ln_deposit": "Xistina pere bi Lightningê",
  "wallet.activity.ln_withdrawal": "Vekişandin bo Lightningê",
  "wallet.activity.nutzap_received": "Nutzap hat wergirtin",
  "wallet.activity.nutzap_claiming": "Nutzap, tê standin",
  "wallet.activity.spent_removed": "Diravên xerckirî hatin rakirin",
  "wallet.activity.refreshed": "Li cem darbxaneyê hat kontrolkirin",
  "wallet.activity.refreshing": "Li cem darbxaneyê tê kontrolkirin",
  "wallet.activity.copy_refused": "Tokena redkirî kopî bike",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Tevn derhêl e",
  "wallet.mesh_offline_body":
    "Xizmeta tevnê naxebite, loma token nikare ji tu kesî re were radestkirin. Ew di Çalakiyê de veqetandî dimîne.",
  "wallet.xfer.route_mesh": "Bi tevnê rasterast gihîşt amûra wergir.",
  "wallet.xfer.route_nostr":
    "Wergir li derveyî mesafeya Bluetoothê bû, loma li şûna wê bi înternetê çû.",
  "wallet.xfer.route_courier":
    "Niha tu rê ber bi wergir ve tune. Amûrên din dê wê bibin û gava yek ji wan bigihîje wergir, dê were radestkirin.",
  "wallet.xfer.route_queued":
    "Hîn nikare bigihîje wergir. Ew di rêzê de ye û gava pêkan be dê yekser were şandin.",
  "wallet.xfer.route_too_large_airhop":
    "Ji bo înternetê an hilgirekî pir mezin e. Gava wergir dîsa bikeve mesafeyê, bi Bluetoothê tê şandin, an jî ji bo ku niha pere bidî wergir, tokenê ji Çalakiyê parve bike.",
  "wallet.xfer.route_too_large":
    "Ji bo her rêya ber bi wergir ve pir mezin e: tokeneke bi vê mezinahiyê tenê bi Bluetoothê digihîje telefoneke Airhop. Ji bo ku pere bidî wergir, wê ji Çalakiyê parve bike.",
  "wallet.xfer.mesh_offline_body":
    "Xizmeta tevnê naxebite, loma tu rê tune ku token were radestkirin. Tiştek nehatiye kêmkirin.",
  "wallet.xfer.could_not_send": "Nehat şandin",
  "wallet.xfer.inexact_body":
    "Diravên te bê înternet nikarin tam {amount} {unit} pêk bînin. Herî kêm tu dikarî tokeneke {spend} {unit} çêkî, û zêdeyiya {extra} {unit} diçe ba wergir û rêya paşvestandina wê tune.",
  "wallet.xfer.send_amount": "{amount} bişîne",
  "wallet.xfer.mesh_offline": "Tevn derhêl e",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Bi mifteya wergir ve hat kilîtkirin û li Nostrê hat weşandin. Çi serhêl be çi ne, êdî ya wergir e.",
  "wallet.pay.rail_nutzap_dm":
    "Bi mifteya wergir ve hat kilîtkirin. Relayê ew qebûl nekir, loma li şûna wê wekî peyamekê çû ba wergir.",
  "wallet.pay.rail_nutzap_undelivered":
    "Bi mifteya wergir ve hat kilîtkirin, lê hîn tiştek nikaribû wê bibe. Ew di rêzê de ye, û token di Çalakiyê de ye.",
  "wallet.pay.final":
    "Dravdanên kilîtkirî paşve nayên standin: êdî tenê mifteya wergir dikare van diravan xerc bike.",
  "wallet.pay.reclaimable":
    "Heta tu bipejirînî ku gihîşt, ew di Çalakiyê de dikare paşve were standin.",
  "wallet.pay.why_no_relay":
    "Bi vî awayî hat şandin ji ber ku girêdana relayê tune bû.",
  "wallet.pay.why_no_shared_mint":
    "Bi vî awayî hat şandin ji ber ku li tu darbxaneyeke ku wergir qebûl dike têra te tune.",
  "wallet.pay.why_no_nutzap_info":
    "Bi vî awayî hat şandin ji ber ku wergir agahiyên nutzap belav nekirine (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} bo {name}",
  "wallet.pay.thread_receipt":
    "Te {amount} {unit} şand, bi mifteya wergir ve kilîtkirî.",
  "wallet.pay.title": "Ecash bişîne",
  "wallet.pay.to": "Bo {name}",
  "wallet.pay.amount": "Mîqdar bi sats",
  "wallet.pay.memo": "Têbînî (vebijarkî, giştî)",
  "wallet.pay.send": "Bişîne",
  "wallet.pay.sending": "Tê şandin…",
  "wallet.pay.action": "Ecash bişîne",
  "wallet.pay.confirm_title": "{amount} {unit} bo {name} bişîne?",
  "wallet.pay.confirm_final":
    "Bi mifteya wergir ve tê kilîtkirin. Piştî şandinê, paşve nayê standin.",
  "wallet.pay.confirm_reclaimable":
    "Heta wergir wê bistîne, tu dikarî wê ji Çalakiyê paşve bistînî.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Destûra kamerayê",
  "wallet.scan.camera_purpose": "skankirina koda QR ya ecashê",
  "wallet.scan.photo_label": "Destûra wêneyan",
  "wallet.scan.photo_purpose": "xwendina koda QR ya ecashê ji wêneyekî",
  "wallet.scan.no_token": "Di wî wêneyî de tu tokena ecashê nehat dîtin.",
  "wallet.scan.no_invoice":
    "Di wî wêneyî de tu fatûreya Lightning nehat dîtin.",
  "wallet.scan.unreadable": "Ew wêne nehat xwendin.",
  "wallet.scan.camera_failed":
    "Kamera nehat destpêkirin. Sepanên din ên kamerayê bigire û dîsa biceribîne.",
  "wallet.scan.close": "Skanerê bigire",
  "wallet.scan.on_device": "Li ser vê amûrê tê xwendin; tiştek naçe tu derê.",
  "wallet.scan.aim_token": "Kamerayê ber bi koda QR ya ecashê ve bigire.",
  "wallet.scan.aim_invoice":
    "Kamerayê ber bi koda QR ya fatûreya Lightning ve bigire.",
  "wallet.scan.title_token": "Ecashê skan bike",
  "wallet.scan.title_invoice": "Fatûreyê skan bike",
  "wallet.scan.title_any": "Koda QR skan bike",
  "wallet.scan.aim_any":
    "Kamerayê ber bi koda QR ya tokenê, fatûreyê an npubê ve bigire.",
  "wallet.scan.no_any": "Di wî wêneyî de tu token, fatûre an npub nehat dîtin.",
  "wallet.scan.not_usable": "Airhop nikare wê koda QR li vir bi kar bîne.",
  "wallet.scan.use_camera_a11y": "Bi kamerayê skan bike",
  "wallet.scan.use_camera": "Kamerayê bi kar bîne",
  "wallet.scan.pick_image_a11y": "Koda QR ji wêneyekî tomarkirî bixwîne",
  "wallet.scan.pick_image": "Ji wêneyan hilbijêre",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu çi ye?",
  "wallet.explain.intro":
    "Cashu ecash e ji bo Bitcoinê. Token nivîsek e ku ji bo kesê ku wê digire nirxa wê ya pereyî heye, û darbxaneyek wê bi awayekî kor îmze dike, da ku darbxane nizanibe kê çi xerc kiriye. Ne hesab heye, ne têketin. Airhop qet pereyê te nagire: diravên te li ser vê telefonê ne, û darbxaneyên ku tu hildibijêrî wan derdixin.",
  "wallet.explain.send": "Bişîne",
  "wallet.explain.send_desc":
    "Mîqdarekê dike tokenek ku tu dikarî bi Bluetoothê bidî kesekî li nêzîk, an wekî nivîs parve bikî. Bê înternet dixebite. Heta tu bipejirînî ku gihîşt, dirav veqetandî dimînin.",
  "wallet.explain.receive": "Wergire",
  "wallet.explain.receive_desc":
    "Tokenekê bizeliqîne da ku zêde bibe. Bi înternetê re yekser li darbxaneyê tê guhertin, û bi vî awayî bi delîl dibe ya te. Bê înternet nepejirandî tê tomarkirin û gava tu dîsa bigihîjî înternetê, bi darbxaneyê re bixweber tê pejirandin.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Pere dide nasnameyeke Nostr. Eger wergir agahiyên nutzap ên NIP-61 belav bike, ecash bi mifteya wergir ve tê kilîtkirin da ku tenê ew bikare xerc bike. Wekî din, wekî peyameke rasterast a şîfrekirî diçe. Înternet pêwîst e.",
  "wallet.explain.add_mint": "Darbxane zêde bike",
  "wallet.explain.add_mint_desc":
    "Darbxaneya ku ecasha te derdixe û pere dike tomar dike, û miftên wê yên giştî di pêşbîrê de dihêle da ku tokenên wê bê înternet werin piştrastkirin. Darbxaneyekê hilbijêre ku tu dikarî bermayiya ku li wir dihêlî bispêrî wê.",
  "wallet.explain.phrase": "Hevoka vegerandinê",
  "wallet.explain.phrase_desc":
    "Diravên te ji diwanzdeh peyvên ku berîk di destpêkê de çêdike têne hilberandin, loma telefoneke nû dikare bi pirsîna ji darbxaneyên te ka wan kîjan dirav îmze kirine bermayiyê dîsa ava bike. Heta tu wan nebînî û nenivîsînî, ew tenê li ser vê telefonê hene.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Berîk kilîtkirî ye",
  "wallet.err.mint_unreachable": "Gihîştina darbxaneyê nabe",
  "wallet.err.tor_blocked": "Dema Tor vekirî be astengkirî ye",
  "wallet.err.insufficient": "Bermayî têr nake",
  "wallet.err.exact_amount": "Ev mîqdara tam nayê şandin",
  "wallet.err.no_mint": "Darbxane tune",
  "wallet.err.mint_unsupported": "Darbxane nikare vê bike",
  "wallet.err.mint_refused": "Darbxaneyê red kir",
  "wallet.err.unreadable": "Token nayê xwendin",
  "wallet.err.rejected": "Token hat redkirin",
  "wallet.err.already_spent": "Berê hatiye xerckirin",
  "wallet.err.change_pending": "Hat dayîn, pereyê vegerê li bendê ye",
  "wallet.svc.mint_unreachable": "Gihîştina darbxaneyê bi ser neket.",
  "wallet.svc.mint_http_error":
    "Darbxaneyê bi çewtiyekê bersiv da (HTTP {status}).",
  "wallet.svc.tor_ios":
    "Li iOSê daxwazên ji darbxaneyan re di ser Torê re naçin.",
  "wallet.svc.tor_ios_body":
    "Li iOSê Tor tenê Nostrê vedigire, loma ev daxwaz dê bi înterneta vekirî bigihîje darbxaneyê û IPya te bi vê ecashê ve girê bide. {setting} di Mîhengan de veke, an pêşî Torê bigire. Şandin û wergirtina ecashê bi tevnê hîn dixebite.",
  "wallet.svc.internet_off":
    "Înternet girtî ye, loma gihîştina darbxaneyê nabe.",
  "wallet.svc.internet_off_body":
    "{setting} di Mîhengan de veke. Şandin û wergirtina ecashê li nêzîk hîn dixebite.",
  "wallet.svc.keys_uncached":
    "Miftên vê darbxaneyê li ser vê amûrê di pêşbîrê de nînin.",
  "wallet.svc.keys_uncached_body":
    "Ji bo anîna wan, carekê bi înternetê berîkê veke.",
  "wallet.svc.phrase_invalid": "Ev hevoka vegerandinê ne derbasdar e.",
  "wallet.svc.phrase_invalid_body":
    "Li peyveke şaş nivîsandî an kêm binêre. Kontroleke rastbûnê di hevokê de heye, loma tenê peyveke xelet jî hemû hevokê nederbasdar dike.",
  "wallet.svc.phrase_unreadable":
    "Hevoka te ya vegerandinê li ser vê telefonê nehat xwendin.",
  "wallet.svc.phrase_unreadable_body":
    "Tiştek nehat guhertin û hevokeke nû nehat çêkirin. Gava kilîda telefonê vebe, dîsa biceribîne. Di vê navberê de ecasha te hîn dixebite.",
  "wallet.svc.need_mint": "Pêşî herî kêm darbxaneyekê zêde bike.",
  "wallet.svc.need_mint_body":
    "Vegerandin bi pirsîna ji darbxaneyê dixebite ka wê kîjan dirav ji bo te îmze kirine, loma divê bizane ji kîjan darbxaneyê bipirse.",
  "wallet.svc.restored": "Ji hevoka vegerandinê hat vegerandin",
  "wallet.svc.storage_locked": "Bîrgeha berîkê kilîtkirî ye.",
  "wallet.svc.storage_locked_body":
    "Airhop ecasha te di pelekî şîfrekirî de diparêze ku mifteya wî di depoya ewle ya amûrê de ye. Kilîda amûrê veke û sepanê dîsa veke.",
  "wallet.svc.bad_url": "Ev ne URLeke derbasdar e.",
  "wallet.svc.needs_https": "Divê URLya darbxaneyê bi https:// dest pê bike.",
  "wallet.svc.refuse_http": "Darbxane bi http a sade nayê bikaranîn.",
  "wallet.svc.refuse_http_body":
    "Her kesê li ser rêya şebekeyê dikare ecasha te bixwîne an biguherîne. Darbxaneyeke https:// bi kar bîne.",
  "wallet.svc.mint_not_saved": "Darbxane nehat tomarkirin.",
  "wallet.svc.unreadable_token": "Ev ne tokeneke Cashu ya xwendinbar e.",
  "wallet.svc.unreadable_token_body":
    "Token bi cashuA an cashuB dest pê dikin. Kontrol bike ku dema kopîkirinê tiştek jê nebûbe.",
  "wallet.svc.keyset_unknown":
    "Ev token miftên nû yên darbxaneya xwe bi kar tîne.",
  "wallet.svc.keyset_unknown_body":
    "Niha ji bo anîna wan gihîştina darbxaneyê nabe. Tiştek winda nebûye: gava tu bigihîjî înternetê, wê dîsa wergire.",
  "wallet.svc.keyset_rotated": "Darbxaneyê nû miftên xwe guhertin.",
  "wallet.svc.keyset_rotated_body":
    "Wê berî ku tiştek biçe daxwaz red kir, loma bermayiya te neguheriye. Piştî deqîqeyekê dîsa biceribîne.",
  "wallet.svc.wrong_mint":
    "Ev token ji aliyê darbxaneya ku navê wê tê de ye ve nehatiye îmzekirin.",
  "wallet.svc.wrong_mint_body":
    "Îmzeya herî kêm yek dirav bi miftên darbxaneyê re li hev nayê. Tiştek nehat zêdekirin.",
  "wallet.svc.unit_mismatch":
    "Diravên vê tokenê ne bi wê yekeya pereyî ne ku tê de hatiye nivîsandin.",
  "wallet.svc.unit_mismatch_body":
    "Wekî {label} hatiye nîşankirin, lê hin dirav bi {actual} hatine derxistin. Ji şandyar tokeneke nû bixwaze. Tiştek nehat zêdekirin.",
  "wallet.svc.locked_other": "Ev dirav bi berîka kesekî din ve kilîtkirî ne.",
  "wallet.svc.locked_other_body":
    "Tenê kesê ku ew pê ve hatine kilîtkirin dikare wan bistîne. Tiştek nehat zêdekirin.",
  "wallet.svc.coins_refused":
    "Darbxaneyê ev dirav red kirin, loma êdî nayên hesibandin. Eger tu bixwazî wê paşve bişînî, token li vir tê parastin.",
  "wallet.svc.coins_unredeemable":
    "Ev dirav li vê darbxaneyê nayên pere kirin, loma êdî nayên hesibandin. Eger tu bixwazî wê paşve bişînî, token li vir tê parastin.",
  "wallet.svc.reclaim_refused":
    "Darbxaneyê diravên vê şandinê paşve negirtin, loma êdî nayên hesibandin. Tokena wan ji bo kopîkirinê li vir tê parastin.",
  "wallet.svc.locked_ours_offline": "Ev dravdan bi berîka te ve kilîtkirî ye.",
  "wallet.svc.locked_ours_offline_body":
    "Gava bigihîjî înternetê wê bistîne. Di vê navberê de kesekî din nikare wê bibe.",
  "wallet.svc.offline_cap":
    "Bê înternet, ecasha nepejirandî ji bo her darbxaneyê bi {limit} sînordar e.",
  "wallet.svc.offline_unchecked": "Ev ecash bê înternet nayê kontrolkirin.",
  "wallet.svc.claim_online_body":
    "Vê gava tu bigihîjî înternetê bistîne, dema darbxane bikaribe wê bipejirîne.",
  "wallet.svc.already_spent": "Ev ecash berê hatiye xerckirin.",
  "wallet.svc.already_spent_body":
    "Şandyarê vê tokenê pêşî ew pere kiriye, an heman token ji kesekî din re jî şandiye.",
  "wallet.svc.amount_positive": "Mîqdareke ji sifirê mezintir binivîse.",
  "wallet.svc.coins_raced": "Ew dirav nû di dravdaneke din de hatin bikaranîn.",
  "wallet.svc.coins_raced_body":
    "Tiştek nehat kêmkirin. Dîsa biceribîne û berîk dê komeke din a diravan hilbijêre.",
  "wallet.svc.no_ecash": "Hîn ecash tune.",
  "wallet.svc.no_ecash_body":
    "Darbxaneyekê zêde bike û bi Lightningê pere têxe, an ji kesekî tokenekê wergire.",
  "wallet.svc.split_across_mints":
    "Bermayiya te li ser çend darbxaneyan belav bûye.",
  "wallet.svc.mint_says_spent":
    "Darbxaneyê ragihand ku ev ecash berê hatiye xerckirin.",
  "wallet.svc.issue_against_invoice":
    "li hember fatûreyeke Lightning ecash derxe",
  "wallet.svc.pay_invoice": "fatûreyeke Lightning bide",
  "wallet.svc.unknown_deposit": "Xistina pere ya nenas.",
  "wallet.svc.invoice_expired_before": "Dema fatûreyê berî dayînê qediya.",
  "wallet.svc.invoice_expired": "Dema wê fatûreyê qediya.",
  "wallet.svc.invoice_unpaid": "Fatûre hîn nehatiye dayîn.",
  "wallet.svc.payment_unknown_after":
    "{reason} Rewşa dravdanê nenas e; di nûkirina pêş de dîsa tê kontrolkirin.",
  "wallet.svc.melt_change_pending": "Fatûreya te hat dayîn.",
  "wallet.svc.melt_change_pending_body":
    "Darbxaneyê hîn xerca rêkirinê ya bikarnehatî venegerandiye. Di nûkirina pêş de bixweber tê standin, û di vê navberê de tiştek winda nabe.",
  "wallet.svc.mint_did_not_pay":
    "Darbxaneyê ev fatûre neda. Bermayiya te neguheriye.",
  "wallet.svc.not_an_invoice": "Ev ne fatûreya Lightning e.",
  "wallet.svc.not_an_invoice_body":
    "Fatûreyeke bolt11 ya ku bi lnbc dest pê dike bizeliqîne.",
  "wallet.svc.insufficient_for_invoice": "Ji bo vê fatûreyê bermayî têr nake.",
  "wallet.svc.coins_raced_invoice_body":
    "Tiştek nehat kêmkirin û fatûre nehat dayîn. Dîsa biceribîne.",
  "wallet.svc.same_mint": "Darbxaneyeke mebest a cuda hilbijêre.",
  "wallet.svc.same_mint_body":
    "Çavkanî û mebest heman darbxane ne, loma tiştek tune ku were veguhastin.",
  "wallet.svc.quote_failed_retried":
    "Biha nehat wergirtin, komkirin dîsa hat ceribandin",
  "wallet.svc.amount_unfit_retried":
    "Mîqdar cih nebû, komkirin dîsa hat ceribandin",
  "wallet.svc.cannot_size": "Mezinahiya vê veguhastinê nehat diyarkirin.",
  "wallet.svc.insufficient_at_mint": "Li cem {mint} bermayî têr nake.",
  "wallet.svc.inexact_title":
    "Diravên te bê înternet nikarin tam {amount} {unit} pêk bînin.",
  "wallet.svc.inexact_detail":
    "Herî kêm tu dikarî tokeneke {spend} {unit} bişînî. Bê înternet pereyê vegerê tune, loma zêdeyiya {extra} {unit} diçe ba wergir.",
  "wallet.svc.spend_changed":
    "Ev şandin dê niha {spend} {unit} bigire, ji ya ku te qebûl kiribû zêdetir.",
  "wallet.svc.spend_changed_body":
    "Dema te biryar dida, diravên te guherîn. Tiştek nehat şandin. Ji bo dîtina mîqdara nû dîsa biceribîne.",
  "wallet.svc.no_single_mint":
    "Tu darbxaneyek bi tena serê xwe {amount} {unit} nagire. Ecasha ji darbxaneyên cuda nayê kirin yek token: pêşî li yek darbxaneyê kom bike, an bi mîqdarên cuda bişîne.",
  "wallet.svc.have_tried_send":
    "{total} {unit} li cem te heye, û te xwest {amount} bişînî.",
  "wallet.svc.invoice_needs":
    "Ev fatûre bi rezerva rêkirinê ve {total} {unit} dixwaze, û {balance} li cem te heye.",
  "wallet.svc.nothing_to_move":
    "Li cem {mint} tu {unit} tune ku were veguhastin.",
  "wallet.svc.consolidate_memo": "Komkirin ji {mint}",
  "wallet.svc.cannot_size_detail":
    "Piştî xercên rêkirina Lightning, {from} nikare mîqdareke bi kêr bo {to} veguhêze. Li şûna wê, veguhastina mîqdareke diyar a biçûktir biceribîne.",
  "wallet.svc.mint_cannot": "{mint} nikare {action}.",
  "wallet.svc.no_nut": "Darbxane NUT-{nut} ranagihîne.",
  "wallet.svc.unknown_mint":
    "Ew dravdan navê darbxaneyeke ku tu bi kar naynî dibe.",
  "wallet.svc.unknown_mint_body":
    "Eger tu pê bawer dikî, pêşî darbxaneyê bi xwe zêde bike; ji darbxaneyeke ku te hilnebijartiye tiştek nayê pere kirin.",
  "wallet.svc.locked_undelivered":
    "Bi mifteya wergir ve hat kilîtkirin lê hîn nehatiye radestkirin. Ji bo temamkirinê tokenê ji vê danûstandinê parve bike.",
  "wallet.svc.swap_lost":
    "Darbxaneyê qet ev guhertin temam nekir, loma li hember wê tiştek nehat derxistin.",
  "wallet.svc.mint_lost":
    "Darbxaneyê ecash ji bo vê xistina pere derxist, lê diravên wê dîsa nehatin avakirin. Vegerandina ji hevoka te ya vegerandinê wan vedigerîne.",
  "wallet.svc.swap_unreadable":
    "Ev guhertin bi şêweyekî hat tomarkirin ku ev guherto nikare dîsa pêk bîne.",
  "wallet.svc.lock_in_doubt": "Dibe ku ev dravdan pêk hatibe, dibe ku na.",
  "wallet.svc.lock_in_doubt_body":
    "Tiştekî din nehat şandin. Heta darbxane encamê bipejirîne, dirav têne girtin. Eger pêk hatibe, tokena kilîtkirî di Çalakiyê de xuya dike da ku tu wê radest bikî. Eger na, dirav vedigerin.",
  "wallet.svc.send_spent_by_swap":
    "Berî ku ev token were standin, ev dirav bi guhertinê vegeriyan berîka te, loma êdî nayê standin. Nirx di bermayiya te de ye.",
  "wallet.svc.payment_in_doubt_body":
    "Heta darbxane encamê bipejirîne dirav têne girtin; ev di nûkirina pêş de dîsa tê kontrolkirin. Heta wê demê vê fatûreyê dîsa nede.",
  "wallet.svc.mint_removed": "Te ev darbxane rakir, loma ev êdî nayê şopandin.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Bi koda QR piştrastkirî",
  "contacts.qr.keys_unverified": "Mift hatin wergirtin, ne piştrastkirî",
  "contacts.qr.not_verified": "Hîn nehatiye piştrastkirin",
  "contacts.qr.message": "Peyam bişîne",
  "contacts.qr.add": "Têkiliyê zêde bike",
  "contacts.qr.scan_title": "Koda QR skan bike",
  "contacts.qr.aim": "Kameraya xwe ber bi koda QR ya aliyê din ve bigire",
  "contacts.qr.add_desc": "Bigihîje kesekî ku li ser tevnê ne li nêzîk e.",
  "contacts.qr.peer_id_hint":
    "IDya kesî 16 tîp e. Koda têkiliyê bi airhop: dest pê dike.",
  "contacts.qr.or_scan": "an koda QR skan bike",
  "contacts.qr.trust_note":
    "Tenê koda QR ya ku tu bi kamerayê skan dikî mifteya aliyê din piştrast dike. Kodeke zeliqandî miftan hildigire, lê ne delîla ku ji xwediyê wan hatiye.",
  "contacts.qr.peer_id": "IDya kesî an koda têkiliyê",
  "contacts.qr.peer_id_placeholder": "ID an koda têkiliyê bizeliqîne",
  "contacts.qr.scan_camera_a11y": "Koda QR bi kamerayê skan bike",
  "contacts.qr.scan_camera_desc": "Kameraya xwe bi kar bîne",
  "contacts.qr.upload_a11y": "Wêneyê QR ji galeriyê hilbijêre",
  "contacts.qr.upload": "Ji galeriyê hilbijêre",
  "contacts.qr.upload_desc": "Wêneyekî QR yê tomarkirî hilbijêre",
  "contacts.qr.scan_a11y": "Bi skankirina koda QR têkiliyê zêde bike",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "IDyeke kesî ya 16 tîpî, lînkeke airhop://peer/… an koda têkiliyê bizeliqîne.",
  "contacts.scan.camera_label": "Destûra kamerayê",
  "contacts.scan.camera_purpose": "skankirina koda QR ya têkiliyekê",
  "contacts.scan.camera_needed":
    "Ji bo skankirinê destûra kamerayê pêwîst e. Tu hîn dikarî bi IDya kesî zêde bikî.",
  "contacts.scan.camera_failed":
    "Kamera nehat destpêkirin. Sepanên din ên kamerayê bigire û dîsa biceribîne.",
  "contacts.scan.photo_label": "Destûra wêneyan",
  "contacts.scan.photo_purpose": "skankirina koda QR ya ku te tomar kiriye",
  "contacts.scan.photo_needed":
    "Ji bo hilbijartina wêneyekî destûra wêneyan pêwîst e. Tu hîn dikarî bi IDya kesî zêde bikî.",
  "contacts.scan.no_qr": "Di wî wêneyî de tu koda QR ya Airhop nehat dîtin.",
  "contacts.scan.unreadable": "Ji wî wêneyî koda QR nehat xwendin.",
  "contacts.scan.bitchat_expired":
    "Dema wê koda bitchat qediya. Jê bixwaze ku koda xwe ya QR dîsa veke.",
  "contacts.scan.tampered":
    "Ev koda QR ne derbasdar e: miftên wê rast dernakevin. Dibe ku destkarî lê hatibe kirin.",
  "contacts.scan.key_conflict":
    "Jixwe mifteyeke cuda ya aliyê din li cem te heye, loma tiştek neguherî. Ji bo guhertina wê, kodê rû bi rû skan bike.",
  "contacts.scan.already_added": "Jixwe di têkiliyên te de ye",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Li benda destûra kamerayê…",
  "contacts.verify.camera_off": "Kamera girtî ye",
  "contacts.verify.open_settings": "Mîhengan veke",
  "contacts.verify.verified": "Piştrastkirî",
  "contacts.verify.different": "Têkiliyeke cuda",
  "contacts.verify.scan_again": "Dîsa skan bike",
  "contacts.verify.failed": "Nehat piştrastkirin",
  "contacts.verify.done": "Temam",
  "contacts.verify.title": "{name} piştrast bike",
  "contacts.verify.aim": "Kameraya xwe ber bi koda QR ya aliyê din ve bigire",
  "contacts.verify.camera_off_body":
    "Ji bo piştrastkirina bi koda QR, destûra kamerayê di Mîhengan de veke.",
  "contacts.verify.match_body":
    "Mifteya {name} li hev tê. Tu dikarî bi vê têkiliyê bawer bikî.",
  "contacts.verify.different_body":
    "Ev QR ya kesekî din e. Ji {name} bixwaze ku koda xwe nîşan bide.",
  "contacts.verify.tampered_body":
    "Wisa xuya ye ku destkarî li vê QRê hatiye kirin: miftên wê rast dernakevin.",
  "contacts.verify.choose_title": "Tu dixwazî çawa kontrol bikî?",
  "contacts.verify.choose_body":
    "Her du rê jî piştrast dikin ku {name} bi rastî xwediyê miftên li ser vê telefonê ye.",
  "contacts.verify.method_scan": "Koda aliyê din skan bike",
  "contacts.verify.method_scan_sub": "Ew li cem te ye",
  "contacts.verify.method_compare": "Kodê berhev bike",
  "contacts.verify.method_compare_sub": "Bi telefonê ji hev re bixwînin",
  "contacts.verify.no_keys":
    "Hîn ji bo vê têkiliyê tu mift tune. Peyamekê bişîne, an gava hûn hev bibînin kodê skan bike.",
  "contacts.verify.compare_title": "Van ji hev re bixwînin",
  "contacts.verify.compare_body":
    "Koda xwe ji {name} re bixwîne da ku li ser telefona xwe kontrol bike. Paşê koda ku ew dixwîne bi koda aliyê din a li vir re berhev bike. Her yek ji we yê din li ser telefona xwe wekî piştrastkirî nîşan dike. bitchat peyvên wisa nîşan nade, loma li şûna wê kodê skan bike.",
  "contacts.verify.your_code": "Koda te",
  "contacts.verify.their_code": "Koda aliyê din",
  "contacts.verify.codes_match": "Koda aliyê din li hev tê",
  "contacts.verify.codes_differ": "Koda aliyê din li hev nayê",
  "contacts.verify.codes_differ_body":
    "Dibe ku {name} ne xwediyê miftên li ser vê telefonê be. Berî ku bi vê axaftinê bawer bikî, kodê rû bi rû skan bike.",
  "contacts.verify.compared_body":
    "Koda ku {name} xwend li hev tê, loma li ser vê telefonê piştrastkirî ye. Ew jî te li ser telefona xwe wekî piştrastkirî nîşan dike.",

  // ---- Settings: shared chrome ----
  "settings.back": "Vegere",
  "settings.opens_externally": "{label}, li derveyî sepanê vedibe",
  "settings.share_peer_id": "IDya xwe ya kesî parve bike",
  "settings.share_id_short": "IDyê parve bike",
  "settings.share_app": "Sepana Airhop parve bike",
  "settings.share_app_short": "Sepanê parve bike",
  "settings.share_app_dialog": "Airhopê bi dest bixe",
  "settings.share_app_unsupported": "Ev sazkirin nayê parvekirin",
  "settings.share_app_unsupported_body":
    "Ev kopiya Airhopê ji çend beşan hatiye sazkirin û wekî yek pel nayê parvekirin. Li şûna wê, guhertoya yek-pelî ji GitHub Releases daxe.",
  "settings.peer_id_sheet.title": "IDya te ya kesî",
  "settings.peer_id_sheet.copy": "IDya kesî kopî bike",
  "settings.peer_id_sheet.note":
    "Ev tenê dema ku hûn herdu di mesafeya Bluetoothê de bin dixebite. Ji bo ku kesek ji her derê bikaribe peyamê ji te re bişîne, li şûna wê koda xwe ya QR parve bike.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Di mîhengan de bigere…",
  "settings.search.a11y": "Di mîhengan de bigere",
  "settings.search.close": "Lêgerînê bigire",
  "settings.search.clear": "Lêgerînê paqij bike",
  "settings.search.hint": "Mîhengekê bi navê wê bibîne, li ku be jî.",
  "settings.search.no_results": "Tu mîheng bi “{query}” re li hev nayê",

  // ---- Settings: hub rows ----
  "settings.section.general": "Giştî",
  "settings.section.general_desc":
    "Taybetmendiyên vebijarkî, betalkirina şandinê, medya, ji nû ve sazkirin",
  "settings.section.privacy": "Nepenî û ewlehî",
  "settings.section.privacy_desc": "Kilîda sepanê, agahdarî, kesên astengkirî",
  "settings.section.network": "Şebeke û relay",
  "settings.section.network_desc":
    "Rêya înternetê, relayên Nostr, lihevhatina bi bitchatê re",
  "settings.section.storage": "Bîrgeh û dane",
  "settings.section.storage_desc": "Bikaranîn û pêşbîr",
  "settings.section.permissions": "Destûr",
  "settings.section.permissions_desc":
    "Bluetooth, cih, agahdarî, kamera, mîkrofon",
  "settings.section.diagnostics": "Agahiyên teknîkî",
  "settings.section.diagnostics_desc": "Rewşa girêdanê û amûrên li nêzîk",
  "settings.section.appearance": "Xuyang",
  "settings.section.appearance_desc": "Tema û ziman",
  "settings.section.help": "Alîkarî û nêrîn",
  "settings.section.help_desc":
    "Bi me re têkilî dayne, çewtiyekê ragihîne, an pirsên pir tên pirsîn bixwîne",
  "settings.section.support": "Piştgirî",
  "settings.section.support_desc": "Alîkarî bike ku pêşxistin berdewam bike",
  "settings.section.about": "Derbarê",
  "settings.section.about_desc": "Guherto, tomara guhertinan û koda çavkaniyê",

  // ---- Settings: group headings ----
  "settings.group.messages": "Peyam",
  "settings.group.media": "Medya",
  "settings.group.reset": "Ji nû ve sazkirin",
  "settings.group.always_on": "Hertim vekirî",
  "settings.group.lock": "Kilîda sepanê",
  "settings.group.notifications": "Agahdarî",
  "settings.group.blocked": "Astengkirî",
  "settings.group.internet": "Înternet",
  "settings.group.local": "Herêmî",
  "settings.group.transports": "Rêyên girêdanê",
  "settings.group.nearby": "Li nêzîk",
  "settings.group.sync": "Hevdemkirin",
  "settings.group.theme": "Tema",
  "settings.group.language": "Ziman",

  // ---- Settings: general ----
  "settings.general.undo": "Betalkirina şandinê",
  "settings.general.undo_a11y": "Betalkirina şandinê: {value}",
  "settings.general.quality_a11y": "Kalîteya şandinê bike {value}",
  "settings.general.undo_desc":
    "Peyameke şandî demeke kurt ragire, da ku tu bikaribî berî ku biçe wê betal bikî",
  "settings.general.undo_off_desc": "Yekser bişîne, bê betalkirin",
  "settings.general.undo_2": "2 çirke",
  "settings.general.undo_2_desc": "Derfeteke bilez ji bo betalkirinê",
  "settings.general.undo_10": "10 çirke",
  "settings.general.undo_10_desc": "Dema herî dirêj",
  "settings.general.quality": "Kalîteya şandinê",
  "settings.general.quality_desc":
    "Li ser wêneyên ku ji kamera an galeriya te tên şandin derbasdar e. Her wêne bi her awayî li gorî tevnê tê guncandin.",
  "settings.general.quality_low": "Nizm",
  "settings.general.quality_low_desc": "Wêneyên herî biçûk, şandina herî bilez",
  "settings.general.quality_medium": "Navîn",
  "settings.general.quality_medium_desc": "Hevsengiya hûrgilî û lezê",
  "settings.general.quality_high": "Bilind",
  "settings.general.quality_high_desc": "Herî zêde hûrgilî diparêze",
  "settings.general.show_media": "Medyayê bixweber nîşan bide",
  "settings.general.show_media_desc":
    "Wêne û vîdyo di axaftinê de xuya dibin, an li pişt tikandinekê dimînin",
  "settings.general.spam_filter": "Parzûna spamê",
  "settings.general.spam_filter_desc":
    "Peyamên giştî yên kesên ku pir zû dinivîsin, xwe dubare dikin an pir lînkan dişînin vedişêre. Peyamên taybet qet nayên parzûnkirin.",
  "settings.general.reset": "Mîhengan ji nû ve saz bike",
  "settings.general.media_retention": "Dema parastina medyayê",
  "settings.general.media_retention_desc":
    "Wêne, vîdyo, peyamên dengî û pel piştî dema hilbijartî tên jêbirin",
  "settings.general.media_retention_sheet":
    "Hilbijêre ka medya çiqas li ser vê amûrê bimîne. Medyaya jêbirî nayê vegerandin.",
  "settings.general.retention_7_desc":
    "Ya herî kêm li dû xwe dihêle. Baştirîn e eger xeter telefon bi xwe be.",
  "settings.general.retention_14_desc":
    "Rêyeke navîn ji bo hefteyek an duyan dûrî sînyalê.",
  "settings.general.retention_30_desc":
    "Axaftinan herî dirêj xwendbar dihêle, û herî zêde jî li ser bîrgehê dihêle.",
  "settings.general.message_retention": "Peyamên ku winda dibin",
  "settings.general.message_retention_default":
    "Dema bingehîn ji bo axaftinên nû",
  "settings.general.message_retention_default_desc":
    "Ji bo peyamên rasterast ên nû, û ji bo ode, kanal û komên li ser vê telefonê",
  "settings.general.message_retention_default_sheet":
    "Peyamên rasterast ên nû bi vê demê dest pê dikin, û herdu kes dikarin wê di axaftinê de biguherînin. Ode, kanal û kom tenê li ser vê telefonê li gorî wê dimeşin, ji dema gihîştina her peyamê ve tê hesibandin. Pêşiya wêneyên dîmenderê nayê girtin, û dravdanên ku di peyameke rasterast de ji te re hatine şandin heta ku tu wan bistînî dimînin.",
  "settings.general.message_retention_off_desc":
    "Peyam dimînin heta ku tu axaftinê paqij bikî an jê derkevî",
  "settings.general.message_retention_1_desc":
    "Ya herî kêm li dû xwe dihêle, eger xeter telefon bi xwe be",
  "settings.general.message_retention_7_desc":
    "Hefteyek ji bo şopandinê, paşê winda dibin",
  "settings.general.message_retention_30_desc":
    "Axaftinan herî dirêj xwendbar dihêle",
  "settings.general.message_retention_confirm_title":
    "Peyamên kevntir jê bibe?",
  "settings.general.message_retention_confirm_1":
    "Peyamên ji 1 rojê kevntir ên di ode, kanal û koman de û di axaftinên ku ji kanaleke deverê dest pê kirine de, dê niha bi medyaya xwe re ji vê telefonê bên jêbirin. Peyamên din ên rasterast demên xwe diparêzin. Ev nayê paşvegerandin.",
  "settings.general.message_retention_confirm_7":
    "Peyamên ji 7 rojan kevntir ên di ode, kanal û koman de û di axaftinên ku ji kanaleke deverê dest pê kirine de, dê niha bi medyaya xwe re ji vê telefonê bên jêbirin. Peyamên din ên rasterast demên xwe diparêzin. Ev nayê paşvegerandin.",
  "settings.general.message_retention_confirm_30":
    "Peyamên ji 30 rojan kevntir ên di ode, kanal û koman de û di axaftinên ku ji kanaleke deverê dest pê kirine de, dê niha bi medyaya xwe re ji vê telefonê bên jêbirin. Peyamên din ên rasterast demên xwe diparêzin. Ev nayê paşvegerandin.",
  "settings.general.reset_desc":
    "Mîhengan vedigerîne nirxên wan ên bingehîn, û nasname, peyam, têkilî û berîka te wekî xwe dihêle",
  "settings.general.reset_title": "Mîhengan ji nû ve saz bike?",
  "settings.general.reset_body":
    "Mîheng vedigerin nirxên xwe yên bingehîn, di nav de xuyang, ziman, agahdarî, betalkirina şandinê û girêdan (dergeh, pir, relay). Kilîda sepanê, demên parastina peyam û medyayê, mîhenga înternetê, Tor û pirên wê, û rewşa te wekî ku hatine danîn dimînin. Nasname, peyam, têkilî û berîka te nayên guhertin.",
  "settings.general.reset_confirm": "Ji nû ve saz bike",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Nepeniya pêşverû",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet ji bo peyamên rasterast hertim vekirî ye",
  "settings.security.signed_packets": "Pakêtên îmzekirî",
  "settings.security.signed_packets_desc": "Her pakêt bi Ed25519 tê îmzekirin",
  "settings.security.hide_previews": "Pêşdîtinên agahdariyan veşêre",
  "settings.security.hide_previews_desc":
    "Şandyar û peyamê ji dîmendera kilîtê dûr dihêle, ji ber ku ew wan bêyî vekirina kilîtê nîşan dide",
  "settings.security.ring_alerts": "Hişyariyên zengilê",
  "settings.security.ring_alerts_desc":
    "Guhêza sereke ya zengilê. Dema girtî be, hemû zengilan bi yekcarî red dike, çi destûr te dabe têkiliyan jî.",
  "settings.security.background_notice": "Agahdariya paşperdeyê",
  "settings.security.background_notice_desc":
    "Bêdeng bike an veşêre. Hişyariyên peyaman vekirî dimînin.",
  "settings.security.no_blocked": "Kesên astengkirî tune ne",
  "settings.security.no_blocked_desc":
    "Kesên astengkirî nikarin peyaman ji te re bişînin an di beşa “Tevn” de xuya bibin",
  "settings.security.unblock_title": "Astengiya vî kesî rake",
  "settings.security.unblock": "Astengiyê rake",
  "settings.security.unblock_peer": "Astengiya {name} rake",
  "settings.security.unblock_body":
    "{name} dê dîsa bikaribe peyaman ji te re bişîne û dema li nêzîk be dîsa di beşa “Tevn” de xuya bibe.",
  "settings.security.app_lock": "Airhopê kilît bike",
  "settings.security.app_lock_desc":
    "Ji bo vekirina Airhopê kilîda dîmendera telefona xwe (Face ID, şopa tiliyê an koda derbasbûnê) bixwaze. Eger kilîda dîmenderê carekê were rakirin, ev bi xwe tê girtin, li şûna ku te li derve bihêle.",
  "settings.security.app_lock_auth_prompt":
    "Nîşan bide ku tu yî da ku kilîda sepanê vekî",
  "settings.security.app_lock_after": "Bixweber kilît bike",
  "settings.security.app_lock_after_desc":
    "Airhop çiqas dikare li paşperdeyê bimîne berî ku dîsa bipirse.",
  "settings.security.lock_immediately": "Yekser",
  "settings.security.lock_after_1m": "Piştî 1 deqîqeyê",
  "settings.security.lock_after_5m": "Piştî 5 deqîqeyan",
  "settings.security.lock_after_30m": "Piştî 30 deqîqeyan",
  "settings.security.app_lock_no_screen_lock": "Pêşî kilîda dîmenderê saz bike",
  "settings.security.app_lock_no_screen_lock_body":
    "Kilîda sepanê Airhopê bi kilîda dîmendera telefona te vedike, û ya vê telefonê tune ye. Di mîhengên telefonê de koda derbasbûnê, PIN an şêweyekê zêde bike, paşê vê veke.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Rêya înternetê",
  "settings.network.internet_desc":
    "Dema kesên tevnê ne di mesafeyê de bin, bi relayên Nostr bidomîne",
  "settings.network.internet_off_title": "Înternetê bigire?",
  "settings.network.internet_off_body":
    "Airhop dê tenê bi Bluetoothê bixebite. Ew êdî bi tu relayeke Nostr re têkilî danayne, û Tor, dergeha înternetê û pira tevnê heta ku înternet dîsa vebe disekinin. Axaftina Bluetoothê ya li nêzîk xebata xwe didomîne.",
  "settings.network.turn_off": "Bigire",
  "settings.network.discovery": "Dîtina geo-relayan",
  "settings.network.discovery_desc":
    "Ji nav 300+ relayên belavkirî, relayên herî nêzîk ji bo şaneyeke deverê bixweber hilbijêre",
  "settings.network.discovery_needs_relay": "Pêşî relayeke kesane zêde bike",
  "settings.network.discovery_needs_relay_body":
    "Dîtina bixweber e ku Airhopê ber bi relayên herî nêzîk ve dibe. Girtina wê tenê piştî ku te relayên xwe li jêr sabît kirin watedar e, ji ber vê pêşî bi kêmanî yekê zêde bike.",
  "settings.network.custom_only_title":
    "Tenê relayên xwe yên kesane bi kar bîne?",
  "settings.network.custom_only_body":
    "Kanalên deverê û pira tevnê dê êdî relayên herî nêzîk bixweber hilnebijêrin û tenê yên ku te zêde kirine bi kar bînin. Ev dikare gihîştinê kêm bike, û dibe ku tu êdî rastî bikarhênerên bitchatê neyî, ku li ser relayên herî nêzîk dicivin.",
  "settings.network.custom": "Relayên kesane",
  "settings.network.custom_desc":
    "Relayên xwe ji bo kanalên deverê û pira tevnê zêde bike",
  "settings.network.dm_relays": "Relayên peyaman",
  "settings.network.dm_relays_desc":
    "Peyamên rasterast û kanalên taybet hertim van bi kar tînin. Relayên kesane wan naguherînin.",
  "settings.network.discovery_back_on": "Dîtina geo-relayan dîsa vekirî ye",
  "settings.network.discovery_back_on_body":
    "Ew relaya te ya kesane ya dawî bû. Kanalên deverê cihekî weşandinê hewce dikin, ji ber vê Airhop dîsa relayên herî nêzîk bixweber hildibijêre.",
  "settings.network.add_relay": "Relayê zêde bike",
  "settings.network.remove_relay": "{url} rake",
  "settings.network.add_short": "Zêde bike",
  "settings.network.relay_duplicate": "Ev relay jixwe di lîsteya te de ye.",
  "settings.network.relay_invalid":
    "Navê mêvandarê relayê yê derbasdar binivîse, wek relay.example.com. Port tenê dema ku relay porta bingehîn bi kar neyne pêwîst e. Navnîşanên IP û navên herêmî nayên qebûlkirin.",
  "settings.network.lan": "Şebekeya herêmî",
  "settings.network.lan_desc":
    "Bigihîje kesên li ser heman Wi-Fiyê, di nav de di navbera iPhone û Androidê de. Amûrên din ên li ser şebekeyê dikarin bibînin ku tu Airhopê bi kar tînî.",
  "settings.network.lan_searching":
    "Li ser vê şebekeyê tu amûrên Airhop tune ne",
  "settings.network.lan_active": "Li ser vê şebekeyê girêdayî ye",
  "settings.network.lan_unavailable": "Ne li ser şebekeyeke Wi-Fiyê ye",
  "settings.network.lan_permission":
    "Gihîştina şebekeya herêmî ji bo Airhopê girtî ye",
  "settings.network.lan_unsupported": "Li ser vê amûrê berdest nîne",
  "settings.network.lan_foreground":
    "Dema Airhop li paşperdeyê be disekine. Bluetooth xebata xwe didomîne.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Veguhastina wêne û pelan a bileztir di navbera du telefonên heman platformê de. Bluetooth bi her awayî her tiştî hildigire.",
  "settings.network.wifi_unstable":
    "Hat rawestandin. Wê Wi-Fiya vê telefonê dîsa û dîsa têk dibir. Ji bo ku dîsa biceribînî, wê bigire û dîsa veke.",
  "settings.network.wifi_pair": "Cotkirin",
  "settings.network.wifi_paired": "Amûrên cotkirî",
  "settings.network.wifi_pair_find": "Amûrekê bibîne",
  "settings.network.wifi_pair_find_desc":
    "Li telefoneke iPhone ya nêzîk bigere ku xwe nîşan dide. Ji bo herdu telefonan iOS 26 an nûtir pêwîst e.",
  "settings.network.wifi_pair_show": "Vê telefonê nîşan bide",
  "settings.network.wifi_pair_show_desc":
    "Bihêle ku telefoneke iPhone ya nêzîk vê telefonê bibîne. Yek ji we dibîne, yê din xwe nîşan dide, di heman demê de.",
  "settings.network.wifi_pair_find_action":
    "Telefoneke iPhone ya nêzîk hilbijêre",
  "settings.network.wifi_pair_show_action": "Vê telefonê dîtbar bike",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware niha berdest nîne",
  "settings.network.wifi_pair_forget": "Cotkirinekê di sepana Mîhengan de rake",
  "settings.network.bitchat": "Lihevhatina bi bitchatê re",
  "settings.network.bitchat_desc":
    "Heman tevna BLE ya bitchatê, bi tevahî li hev tê. Ev hertim vekirî ye û nayê girtin.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Xebata li paşperdeyê",
  "settings.conn.background_desc": "Dema Airhop girtî be jî tevnê bidomîne",
  "settings.conn.background_on_title": "Tevnê di xebatê de bihêle?",
  "settings.conn.background_on_body":
    "Airhop dema girtî be jî peyaman derbas dike û werdigire, da ku dema tu ne amade bî jî peyam bigihîjin. Heta ku ev dibe, Android agahdariyeke domdar nîşan dide.",
  "settings.conn.background_off_title":
    "Dema Airhop tê girtin, tevnê rawestîne?",
  "settings.conn.background_off_body":
    "Peyam dê tenê dema ku Airhop vekirî be bigihîjin, û ev telefon êdî peyaman ji bo kesên li nêzîk derbas nake. Agahdariya domdar ji holê radibe.",
  "settings.conn.autostart": "Destpêkirina bixweber",
  "settings.conn.autostart_desc":
    "Piştî ku telefon ji nû ve vêket, tevnê dîsa bide destpêkirin",
  "settings.conn.autostart_on_title":
    "Piştî ji nû ve vêxistinê Airhopê bide destpêkirin?",
  "settings.conn.autostart_on_body":
    "Cara din ku telefona te ji nû ve vêkeve, Airhop bi xwe dest pê dike û dîsa tevlî tevnê dibe, û heta wê demê tu agahdarî xuya nabe. Hin çêkerên telefonan vê asteng dikin, heta ku tu di mîhengên wan ên bateriyê de jî destûrê nedî.",
  "settings.conn.autostart_off_title":
    "Êdî piştî ji nû ve vêxistinê dest pê neke?",
  "settings.conn.autostart_off_body":
    "Piştî ku telefona te ji nû ve vêket, Airhop girtî dimîne, heta ku tu bi xwe wê vekî.",
  "settings.conn.live_voice": "Dengê zindî",
  "settings.conn.live_voice_desc": "Wekî bêsîmê bi kesên li nêzîk re biaxive",
  "settings.conn.live_voice_on_title": "Dengê zindî veke?",
  "settings.conn.live_voice_on_body":
    "Dema tu bişkoka mîkrofonê digirî, dengê te gava tu diaxivî digihîje her kesê di mesafeya Bluetoothê de, û dengê wan li ser telefona te tê lêdan. Dema tu wê berdidî, heman deng wekî peyameke dengî jî tê şandin.",
  "settings.conn.live_voice_off_title": "Dengê zindî bigire?",
  "settings.conn.live_voice_off_body":
    "Tu êdî nikarî zindî biaxivî, û dengê zindî yê kesên din nayê lêdan. Ew dîsa jî wekî peyameke dengî digihîje.",
  "settings.conn.live_video": "Vîdyoya zindî",
  "settings.conn.live_video_desc":
    "Kameraya xwe ji kesên li nêzîk re zindî biweşîne, û ya wan temaşe bike",
  "settings.conn.live_video_on_title": "Vîdyoya zindî veke?",
  "settings.conn.live_video_on_body":
    "Tu dikarî ji kamerayê ji kesên di mesafeya Bluetoothê de re zindî biweşînî, û weşanên wan di axaftinên te de xuya dibin û li ser vê telefonê tên tomarkirin.",
  "settings.conn.live_video_off_title": "Vîdyoya zindî bigire?",
  "settings.conn.live_video_off_body":
    "Tu êdî nikarî zindî biweşînî, û weşanên kesên din nayên nîşandan an tomarkirin. Weşaneke kurt dîsa jî wekî vîdyoyeke asayî digihîje.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Rêkirina bi Torê",
  "settings.conn.tor_desc":
    "Ji bo nepeniyeke zêdetir, trafîka Nostr bi rêya Torê bişîne",
  "settings.conn.tor_on_title": "Trafîka Nostr bi rêya Torê bişîne?",
  "settings.conn.tor_on_body":
    "Relayên Nostr êdî navnîşana te ya IP nabînin. Girêdan dirêjtir dikişîne û peyam hêdîtir digihîjin. Bandor li Bluetoothê nabe.",
  "settings.conn.tor_off_title": "Rêkirina bi Torê bigire?",
  "settings.conn.tor_off_body":
    "Trafîka Nostr dîsa bi girêdana te ya asayî diçe, ji ber vê relay dîsa navnîşana te ya IP dibînin. Bi her awayî bandor li Bluetoothê nabe.",
  "settings.conn.tor_unavailable":
    "Rêkirina bi Torê di vê avakirina sepanê de berdest nîne.",
  "settings.conn.tor_timeout":
    "Tor hîn nehatiye girêdan. Ew vekirî dimîne û hewldanê didomîne; beşa “Tevn” dê nîşan bide kengî trafîkê rê dike, an jî eger ev şebeke wê asteng dike.",
  "settings.conn.tor_failed":
    "Tor nehat destpêkirin. Piştî demekê dîsa biceribîne.",
  "settings.conn.tor_bad_bridges":
    "Tor nikaribû van rêzên pirê bi kar bîne. Wan kontrol bike, an girêdaneke din hilbijêre.",
  "settings.conn.tor_port_busy":
    "Sepaneke din porta ku Tor hewce dike bi kar tîne, pir caran sepaneke din a ku Torê dixebitîne. Wê bigire, paşê dîsa biceribîne.",
  "settings.tor.status": "Rewşa Torê",
  "settings.tor.connection": "Girêdan",
  "settings.tor.mode_off": "Rasterast",
  "settings.tor.mode_off_desc":
    "Rasterast bi Torê ve girê dide. Ya herî bilez e, lê her kesê ku vê şebekeyê dişopîne dikare bibîne ku tu Torê bi kar tînî.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Vedişêre ku tu Torê bi kar tînî, û li cihên ku pirên Tor tên astengkirin jî dixebite. Di girêdanê de ya herî hêdî ye.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Vedişêre ku tu Torê bi kar tînî. Ji Snowflake bileztir e, lê ev pirên Tor giştî ne û hin şebeke wan asteng dikin.",
  "settings.tor.mode_custom": "Pirên kesane",
  "settings.tor.mode_custom_desc":
    "Rêzên pirê yên obfs4 an WebTunnel ji bridges.torproject.org bi kar bîne. Dema yên din bi ser nekevin, vê biceribîne.",
  "settings.tor.custom_placeholder":
    "Her rêzeke pirê li ser rêzeke cuda bizeliqîne",
  "settings.tor.custom_apply_hint":
    "Ji bo girêdanê li derveyî qutîkê bitikîne.",
  "settings.tor.custom_empty": "Pêşî bi kêmanî rêzeke pirê zêde bike.",
  "settings.tor.recovered":
    "Tor cara borî bi temamî dest pê nekir, ji ber vê trafîka înternetê hatiye rawestandin. Dîsa biceribîne, an jî Torê bigire da ku bêyî wê serhêl bibî.",
  "settings.tor.retry": "Dîsa biceribîne",
  "settings.conn.mint_clearnet": "Destûrê bide trafîka darbxaneyê bêyî Torê",
  "settings.conn.mint_clearnet_desc":
    "Li ser iOSê, Tor tenê Nostrê vedigire. Ji bo astengkirina daxwazên darbxaneyê girtî bihêle; ecash li ser tevnê bi her awayî dixebite.",
  "settings.conn.gateway": "Dergeha înternetê",
  "settings.conn.gateway_desc":
    "Girêdana xwe bi deyn bide telefoneke nêzîk a bê înternet, da ku ew jî bigihîje kanalên deverê",
  "settings.conn.gateway_on_title": "Dergeha înternetê veke?",
  "settings.conn.gateway_on_body":
    "Telefonên li nêzîk ên ku girêdana wan a xwe tune ye, dê peyamên kanalên deverê bi rêya girêdana te bişînin û wergirin. Ev daneyên mobîl û bateriya te bi kar tîne. Ew peyam nivîsên giştî ne ku nivîskarên wan îmze kirine, ji ber vê tu dikarî tiştê ku di ser te re derbas dibe bixwînî, lê nikarî biguherînî.",
  "settings.conn.gateway_off_title": "Dergeha înternetê bigire?",
  "settings.conn.gateway_off_body":
    "Telefonên bê înternet ên li nêzîk êdî bi rêya girêdana te nagihîjin kanalên deverê. Bandor li peyamên te bi xwe nabe.",
  "settings.conn.bridge": "Pira tevnê",
  "settings.conn.bridge_desc":
    "Axaftina giştî ya #bluetooth a vê deverê bi rêya înternetê bi girseyeke din a Bluetoothê ya derveyî mesafeyê re girê bide",
  "settings.conn.bridge_on_title": "Pira tevnê veke?",
  "settings.conn.bridge_on_body":
    "Peyamên te yên giştî yên #bluetooth dê bi rêya înternetê li taxa te bên weşandin, da ku kesên derveyî mesafeya Bluetoothê bikaribin wan bixwînin. Telefona te her wiha peyamên telefonên li nêzîk ên ku bi pira tevnê tên girêdan, bi daneyên te hildigire. Peyamên taybet qet bi pira tevnê nayên girêdan, û “Tenê li nêzîk” her peyamekê bi serê xwe herêmî dihêle.",
  "settings.conn.bridge_off_title": "Pira tevnê bigire?",
  "settings.conn.bridge_off_body":
    "Peyamên te yên giştî yên #bluetooth dîsa di mesafeya Bluetoothê de dimînin, û telefona te êdî peyamên bi pirê ji bo kesên din hilnagire.",
  "settings.conn.bridge_needs_location": "Ji bo pira tevnê cih pêwîst e",
  "settings.conn.bridge_needs_location_desc":
    "Ew taxa te bi diyarkirina cihê te dibîne. Destûra cih bide da ku pir dest pê bike.",
  "settings.conn.grant_location": "Destûra cih bide",
  "settings.conn.grant_short": "Destûr bide",
  "settings.conn.internet_off": "Înternet girtî ye",
  "settings.conn.internet_off_desc":
    "Tor, pira tevnê û dergeha înternetê hemû înternetê bi kar tînin. Ji bo bikaranîna wan, “Rêya înternetê” di beşa “Şebeke û relay” de veke.",
  "settings.conn.turn_on": "Veke",
  "settings.conn.turn_off": "Bigire",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Trafîka tevnê",
  "settings.storage.storage_usage": "Bikaranîna bîrgehê",
  "settings.storage.storage_usage_desc": "Peyam, ecash û pêvekên di pêşbîrê de",
  "settings.storage.session_usage":
    "Ev danişîn · {sent} şandî, {received} wergirtî",
  "settings.storage.cache": "Pêşbîr",
  "settings.storage.cache_desc": "{size} pêvek",
  "settings.storage.clear_cache": "Pêşbîra pêvekan paqij bike",
  "settings.storage.clear": "Paqij bike",
  "settings.storage.clear_title": "Medyaya di pêşbîrê de paqij bike?",
  "settings.storage.clear_body":
    "Wêne, vîdyo, peyamên dengî û pel ji vê amûrê tên rakirin, yên şandî û yên wergirtî jî. Ew dîsa nayên daxistin: balonên wan dê vê nîşan bidin, û tu dikarî ji şandyar bixwazî ku dîsa bişîne. Peyam û berîk nayên guhertin.",
  "settings.storage.cleared": "Pêşbîr hat paqijkirin",
  "settings.storage.freed": "{size} hat valakirin.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Amûrên li nêzîk dibîne û peyaman di navbera wan de derbas dike. Bêyî wê, tevn nikare bixebite.",
  "settings.permissions.location": "Cih",
  "settings.permissions.location_desc":
    "Kanalên deverê yên li nêzîk vedike. Bêyî wê, ew kanal girtî dimînin û tevna Bluetoothê wekî berê didomîne.",
  "settings.permissions.notifications": "Agahdarî",
  "settings.permissions.notifications_desc":
    "Dema Airhop ne li ser dîmenderê be, ji bo peyamên nû hişyariyan wergire. Bêyî wê, tu wan tenê dema ku Airhopê vekî dibînî.",
  "settings.permissions.camera": "Kamera",
  "settings.permissions.camera_desc":
    "Kodên QR skan bike û ji bo şandinê wêne an vîdyoyan bikişîne. Bêyî wê, tu dîsa jî dikarî medyayê ji galeriya xwe parve bikî.",
  "settings.permissions.photos": "Wêne",
  "settings.permissions.photos_desc":
    "Wêneyan ji galeriya xwe bişîne û medyaya wergirtî tomar bike. Bêyî wê, tu dîsa jî dikarî bi kamerayê wêneyên nû bikişînî û bişînî.",
  "settings.permissions.microphone": "Mîkrofon",
  "settings.permissions.microphone_desc":
    "Peyamên dengî tomar bike û bişîne an dengê zindî bi kar bîne. Bêyî wê, peyamên dengî û dengê zindî naxebitin.",
  "settings.permissions.allow": "Vê destûrê bide",
  "settings.permissions.open_settings":
    "Ji bo guhertina vê destûrê mîhengên pergalê veke",
  "settings.permissions.system": "Pergal",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Girêdanên Bluetoothê",
  "settings.diag.ble_links_desc":
    "Amûrên ku ev telefon rasterast bi wan ve girêdayî ye",
  "settings.diag.lan": "Şebekeya herêmî",
  "settings.diag.lan_desc": "Telefonên li ser heman şebekeya Wi-Fiyê",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Ji telefonê bo telefonê, bê router",
  "settings.diag.wifi_active": "Dixebite",
  "settings.diag.wifi_unsupported": "Li ser vê amûrê nayê piştgirîkirin",
  "settings.diag.wifi_permission": "Destûrek wê asteng dike",
  "settings.diag.wifi_unavailable": "Niha berdest nîne",
  "settings.diag.wifi_unpaired": "Tiştek nehatiye cotkirin",
  "settings.diag.wifi_unknown": "Li benda radyoyê",
  "settings.diag.relays": "Relayên Nostr",
  "settings.diag.relays_desc":
    "Ji bo kanalên deverê û gihîştina bi înternetê tên bikaranîn",
  "settings.diag.connected": "Girêdayî",
  "settings.diag.disconnected": "Ne girêdayî",
  "settings.diag.peer_direct": "Girêdana rasterast",
  "settings.diag.peer_relayed": "Bi rêya amûreke din hat bihîstin",
  "settings.diag.peer_relay_direct": "Girêka derbaskirinê · Girêdana rasterast",
  "settings.diag.peer_relay_relayed":
    "Girêka derbaskirinê · Bi rêya amûreke din hat bihîstin",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Xwendina sînyalê tune",
  "settings.diag.no_peers": "Kes di mesafeyê de nîne",
  "settings.diag.gcs_size": "Mezinahiya parzûnê",
  "settings.diag.gcs_size_desc":
    "Parzûna hevdemkirinê ya herî mezin a ku hatiye weşandin",
  "settings.diag.fpr": "Rêjeya erêniyên şaş",
  "settings.diag.fpr_desc":
    "Parzûn çend caran dibêje pakêteke ku li cem me tune heye",
  "settings.diag.footnote":
    "Tiştek li vir nayê guhertin. Ev nirx sabît in da ku Airhop bi bitchatê re li hev bimîne.",
  "settings.diag.share": "Agahiyên teknîkî parve bike",
  "settings.diag.share_desc":
    "Hûrgiliyên rêyên girêdanê û mîhengan ji bo raporeke çewtiyê. Peyam, nav û mifte tê de nînin.",
  "settings.diag.share_fallback":
    "Parvekirin venebû. Li şûna wê rapor hat kopîkirin.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Xuyangê bike {value}",
  "settings.theme.light": "Ronî",
  "settings.theme.light_desc": "Hertim paleta ronî bi kar bîne",
  "settings.theme.dark": "Tarî",
  "settings.theme.dark_desc": "Hertim paleta tarî bi kar bîne",
  "settings.language.en": "Îngilîzî",
  "settings.language.am": "Amharî",
  "settings.language.ar": "Erebî",
  "settings.language.as": "Asamî",
  "settings.language.bn": "Bengalî",
  "settings.language.my": "Burmayî",
  "settings.language.zh_hans": "Çînî (hêsankirî)",
  "settings.language.zh_hant": "Çînî (kevneşopî)",
  "settings.language.nl": "Holendî",
  "settings.language.fil": "Fîlîpînî",
  "settings.language.fr": "Fransî",
  "settings.language.ka": "Gurcî",
  "settings.language.de": "Almanî",
  "settings.language.el": "Yûnanî",
  "settings.language.gu": "Gujaratî",
  "settings.language.ht": "Kreyoliya Haîtiyê",
  "settings.language.ha": "Hawsayî",
  "settings.language.hi": "Hindî",
  "settings.language.id": "Endonezyayî",
  "settings.language.it": "Îtalî",
  "settings.language.ja": "Japonî",
  "settings.language.kn": "Kannadayî",
  "settings.language.km": "Kmerî",
  "settings.language.ko": "Koreyî",
  "settings.language.ku": "Kurdî (Kurmancî)",
  "settings.language.ckb": "Kurdî (Soranî)",
  "settings.language.lo": "Lao",
  "settings.language.mg": "Malagasî",
  "settings.language.ms": "Malayî",
  "settings.language.ml": "Malayalamî",
  "settings.language.mr": "Maratî",
  "settings.language.ne": "Nepalî",
  "settings.language.or": "Oriyayî",
  "settings.language.om": "Oromoyî",
  "settings.language.ps": "Peştûyî",
  "settings.language.fa": "Farisî",
  "settings.language.pl": "Polonî",
  "settings.language.pt_br": "Portugalî (Brezîlya)",
  "settings.language.pt_pt": "Portugalî (Portûgal)",
  "settings.language.pa": "Pencabî",
  "settings.language.ru": "Rûsî",
  "settings.language.si": "Sînhalayî",
  "settings.language.so": "Somalî",
  "settings.language.es": "Spanî",
  "settings.language.sw": "Swahîlî",
  "settings.language.sv": "Swêdî",
  "settings.language.ta": "Tamîlî",
  "settings.language.te": "Telûgûyî",
  "settings.language.th": "Tayî",
  "settings.language.ti": "Tigrînî",
  "settings.language.tr": "Tirkî",
  "settings.language.uk": "Ukraynî",
  "settings.language.ur": "Urdûyî",
  "settings.language.vi": "Viyetnamî",
  "settings.language.pseudo": "Zimanê ceribandinê",
  "settings.language.soon": "Di nêzîk de tê",
  "settings.language.soon_a11y": "{value}, di nêzîk de tê",
  "settings.language.set_a11y": "Ziman bike {value}",
  "settings.language.pending": "Di vekirina din de",
  "settings.language.pending_a11y":
    "{value}, cara din ku tu Airhopê vekî derbasdar dibe",
  "settings.language.phone": "Zimanê telefonê",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Niha ji nû ve veke",
  "settings.language.rtl_title": "Ji bo qedandinê Airhopê ji nû ve veke",
  "settings.language.rtl_body":
    "Guhertina bo {value} aliyê xwendinê diguherîne, û Airhop tenê dema dest pê dike dikare aliyê xwendinê biguherîne. Ji bo qedandina guhertinê, wê bigire û dîsa veke. Tiştek winda nabe, û heta wê demê tevna te girêdayî dimîne.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Serhêl",
  "settings.status.online_desc": "Dîtbar, xwe dide nasîn û skan dike",
  "settings.status.away": "Ne amade",
  "settings.status.away_desc":
    "Tevn rawestiyaye, ne skan dike ne jî xwe dide nasîn",
  "settings.status.invisible": "Nexuya",
  "settings.status.invisible_desc":
    "Bi Bluetoothê xwe nade nasîn, lê telefonên ku bi Bluetooth an Wi-Fiyê bi te re girêdayî ne dîsa te dibînin",
  "settings.status.title": "Rewş",
  "settings.status.set_a11y": "Rewşê bike {value}",
  "settings.status.edit": "Rewşê biguherîne",
  "settings.status.desc": "Hilbijêre ka tu li ser tevnê çiqas xuya dibî.",
  "settings.transfer.identity": "Nasname û mifte",
  "settings.transfer.identity_desc":
    "IDya te ya kesî, navê bikarhêner û têkilî",
  "settings.transfer.chats": "Axaftin û dîrok",
  "settings.transfer.chats_desc": "Axaftin, kom û kanalên ku tu tevlî wan bûyî",
  "settings.transfer.chats_without": "Ode û komên te, bêyî peyamên wan",
  "settings.transfer.wallet": "Bermayiya berîkê",
  "settings.transfer.wallet_desc": "Ecash û dîroka danûstandinan",
  "settings.transfer.title": "Veguhastin bo telefona nû",
  "settings.transfer.desc":
    "Nasname, axaftin û berîka xwe veguhêze amûreke din",
  "settings.transfer.intro":
    "Li ser telefona nû, Airhopê veke û “Ji telefoneke din veguhêze” hilbijêre. Divê herdu telefon li ser heman Wi-Fiyê an hotspotekê bin, ne li ser înternetê.",
  "settings.transfer.erase_note":
    "Gava ku her tişt gihîşt telefona nû, ev telefon tê paqijkirin. Wêne û pel nayên veguhastin.",
  "settings.transfer.auth_prompt":
    "Nîşan bide ku tu yî da ku nasnameya xwe veguhêzî",
  "settings.transfer.scan_title": "Koda li ser telefona xwe ya nû skan bike",
  "settings.transfer.aim":
    "Kamerayê ber bi koda li ser telefona xwe ya nû ve bigire",
  "settings.transfer.wrong_code":
    "Ev koda têkiliyê ye. Koda li ser telefona xwe ya nû skan bike.",
  "settings.transfer.camera_off_body":
    "Ji bo skankirina koda li ser telefona xwe ya nû, di Mîhengan de destûra kamerayê bide.",
  "settings.transfer.confirm_title": "Bo vê telefonê veguhêze?",
  "settings.transfer.verify_body":
    "Divê telefona te ya nû heman peyvan nîşan bide. Her tiştê li vir diçe wê, paşê ev telefon tê paqijkirin.",
  "settings.transfer.confirm_cta": "Veguhêze",
  "settings.transfer.waiting_confirm": "Li ser telefona xwe ya nû bipejirîne",
  "settings.transfer.connecting": "Bi telefona te ya nû ve tê girêdan",
  "settings.transfer.connecting_hint":
    "Eger ev telefon bixwaze amûran li ser şebekeya te ya herêmî bibîne, destûrê bide.",
  "settings.transfer.sending": "Tê veguhastin {percent}%",
  "settings.transfer.keep_open":
    "Heta ku ev biqede, herdu telefonan vekirî bihêle.",
  "settings.transfer.finishing": "Li ser telefona te ya nû tê qedandin",
  "settings.transfer.erasing": "Ev telefon tê paqijkirin",
  "settings.transfer.done_title": "Hat veguhastin",
  "settings.transfer.done_body":
    "Nasnameya te niha li ser telefona te ya nû ye, û ev telefon hat paqijkirin.",
  "settings.transfer.failed_title": "Veguhastin neqediya",
  "settings.transfer.failed_unreachable":
    "Negihîşt telefona te ya nû. Herdu telefonan têxe ser heman Wi-Fiyê, an li ser yekê hotspotê veke û ji ya din tevlî bibe.",
  "settings.transfer.failed_permission":
    "Ji bo gihîştina telefona te ya nû, Airhop gihîştina şebekeya herêmî hewce dike. Di Mîhengan de destûrê bide, paşê dîsa biceribîne.",
  "settings.transfer.failed_wrong_phone":
    "Telefona ku bersiv da ne ew e ku te koda wê skan kir.",
  "settings.transfer.failed_incompatible":
    "Li ser telefona te ya nû guhertoyeke kevntir a Airhopê heye. Wê nû bike, paşê dîsa biceribîne.",
  "settings.transfer.failed_canceled":
    "Veguhastin li ser telefona te ya nû hat betalkirin.",
  "settings.transfer.failed_storage":
    "Telefona te ya nû nekarî her tiştî tomar bike.",
  "settings.transfer.failed_interrupted":
    "Girêdan qut bû berî ku her tişt were şandin.",
  "settings.transfer.unchanged":
    "Tiştek nehat veguhastin, û ev telefon wekî berê dixebite.",
  "settings.transfer.unconfirmed_title": "Veguhastin qediya?",
  "settings.transfer.unconfirmed_body":
    "Berî ku telefona te ya nû bipejirîne, têkiliya vê telefonê pê re qut bû. Eger telefona te ya nû navê te nîşan dide, vê telefonê paqij bike. Eger na, bikaranîna vê telefonê bidomîne û dîsa biceribîne.",
  "settings.transfer.erase_cta": "Vê telefonê paqij bike",
  "settings.transfer.keep_cta": "Bikaranîna vê telefonê bidomîne",
  "settings.qr.permission_label": "Destûra wêneyan",
  "settings.qr.permission_purpose": "tomarkirina koda te ya QR",
  "settings.qr.saved": "Hat tomarkirin",
  "settings.qr.saved_body":
    "Koda QR di galeriya te ya wêneyan de hat tomarkirin.",
  "settings.qr.save_failed": "Tomar nebû",
  "settings.qr.save_failed_body": "Koda QR nehat tomarkirin. Dîsa biceribîne.",
  "settings.qr.share_message": "Li ser Airhopê min zêde bike",
  "settings.qr.share_body":
    "Li ser Airhopê min zêde bike — peyamşandina taybet a tevnê ku bê înternet jî dixebite.",
  "settings.qr.show_short": "QR nîşan bide",
  "settings.qr.title": "Koda te ya QR",
  "settings.qr.note":
    "Ev mifteyên te yên giştî dihewîne, ku dihêlin kesên din ji her derê peyaman ji te re bişînin. Tenê bi kesên ku tu bawerî pê tînî re parve bike. Heta ku tu nasnameya xwe paqij nekî, ew naguhere.",
  "settings.qr.code_label": "Koda têkiliyê",
  "settings.qr.copy_code": "Koda têkiliyê kopî bike",
  "settings.qr.share": "Koda QR parve bike",
  "settings.qr.share_short": "QR parve bike",
  "settings.qr.download": "Koda QR daxe",
  "settings.qr.download_short": "QR daxe",
  "settings.qr.show": "Koda QR nîşan bide",
  "settings.wipe.trigger": "Jêbirina lezgîn dest pê bike",
  "settings.wipe.trigger_desc":
    "Ji bo jêbirina yekser bêyî pejirandinê, sê caran bitikîne",
  "settings.wipe.title": "Jêbirina lezgîn",
  "settings.wipe.now": "Niha jê bibe",
  "settings.wipe.desc": "Hemû miftan, peyaman û ecashê yekser tune bike",
  "settings.wipe.body":
    "Ev ê hemû miftên te, peyamên te û ecasha te yekser tune bike. Ev nayê paşvegerandin. Wêneyên ku te di galeriyê de tomar kirine li wir dimînin.",
  "settings.wipe.in_progress": "Tê jêbirin",
  "settings.wipe.in_progress_body":
    "Mifte, peyam û pelên te tên tunekirin. Ev çend çirkeyan dikişîne, û eger sepan were girtin jî bi xwe diqede.",
  "settings.wipe.keys_failed": "Mifte nehatin tunekirin",
  "settings.wipe.keys_failed_body":
    "Peyam, têkilî û berîka te çûn, lê amûrê red kir ku miftên te berde. Kilîda amûrê veke, paşê ji bo qedandina jêbirinê Airhopê dîsa veke.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Bi me re têkilî dayne",
  "settings.help.contact_a11y": "E-nameyê bişîne bo {address}",
  "settings.help.bug": "Çewtiyekê ragihîne",
  "settings.help.bug_desc": "Li ser GitHubê pirsgirêkekê veke",
  "settings.help.bug_a11y": "Li ser GitHubê çewtiyekê ragihîne",
  "settings.help.faq": "Pirsên pir tên pirsîn",
  "settings.help.faq_desc": "Bersivên pirsên gelemperî",
  "settings.help.faq_a11y": "Pirsên pir tên pirsîn veke",
  "settings.help.terms_desc": "Airhop çawa dikare were bikaranîn",
  "settings.help.terms_a11y": "Mercên karûbarê veke",
  "settings.help.privacy_desc": "Tiştên ku em kom nakin",
  "settings.help.privacy_a11y": "Polîtîkaya nepeniyê veke",

  // ---- Settings: support ----
  "settings.support.card": "Kart an UPI",
  "settings.support.card_desc": "Netbanking û berîk, li seranserê cîhanê",
  "settings.support.card_a11y":
    "Bi kart, UPI, netbanking an berîkê piştgirî bide",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "Mehane an yekcarî, bê xerca platformê",
  "settings.support.sponsors_a11y": "Bi rêya GitHub Sponsors piştgirî bide",
  "settings.support.note":
    "Ez Airhopê di dema xwe ya vala de çêdikim. Ne veberhêner hene, ne jî reklam. Eger ji te re bikêr be, beşdariyek gelek alîkariyê dike ku pêşxistin berdewam bike. Her taybetmendî bi her awayî belaş dimîne.",

  // ---- Settings: about and version ----
  "settings.about.version": "Guherto",
  "settings.about.version_desc": "Weşana niha",
  "settings.about.version_a11y": "Guhertoyê bibîne û li nûkirinan bigere",
  "settings.about.release_notes": "Notên weşanê",
  "settings.about.release_notes_desc": "Di weşana dawî de çi nû ye",
  "settings.about.release_notes_a11y": "Notên weşana dawî li ser GitHubê veke",
  "settings.about.source": "Koda çavkaniyê",
  "settings.about.source_a11y": "Koda çavkaniyê li ser GitHubê veke",
  "settings.about.licenses": "Lîsansên çavkaniya vekirî",
  "settings.about.open_repo": "Depoya {name} veke",
  "settings.about.licenses_desc": "Pakêtên çavkaniya vekirî yên aliyên sêyem",
  "settings.about.licenses_a11y": "Lîsansên aliyên sêyem bibîne",
  "settings.version.codename": "Navê kodê",
  "settings.version.check": "Li nûkirinan bigere",
  "settings.version.credit": "Bi {heart} ji aliyê {author} ve hatiye çêkirin",
  "settings.version.heart_a11y": "evîn",
  "settings.version.number": "Guherto {version}",
  "settings.version.released_under": "Di bin {license} de hatiye weşandin",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} ji sînorê {cap} mezintir e: {size}.",
  "transfer.failed.malformed":
    "Pêvekek xera gihîşt û nehat vekirin. Ji şandyar bixwaze ku dîsa bişîne.",
  "transfer.failed.unsupported_type":
    "Pêvekek bi formateke ku ev sepan nikare veke gihîşt.",
  "transfer.failed.type_mismatch":
    "Pêvekek hat redkirin: naveroka wê bi cureyê pelê ku digot re li hev nayê.",
  "transfer.failed.storage":
    "Pêvekek gihîşt lê nehat tomarkirin. Cihê vala yê bîrgehê kontrol bike.",
  "transfer.badge.waiting": "Li bendê · {name}",
  "transfer.badge.sending": "{name} tê şandin",
  "transfer.badge.receiving": "{name} tê wergirtin",
  "transfer.kind.photo": "Wêne",
  "transfer.kind.video": "Vîdyo",
  "transfer.kind.voice": "Peyama dengî",
  "transfer.this.photo": "Ev wêne",
  "transfer.this.video": "Ev vîdyo",
  "transfer.this.voice": "Ev peyama dengî",
  "transfer.this.file": "Ev pel",
  "transfer.kind.document": "Belge",
  "transfer.kind.voice_preview": "Peyama dengî",
  "transfer.kind.photo_preview": "Wêne",
  "transfer.kind.video_preview": "Vîdyo",
  "transfer.kind.document_preview": "Belge",

  // ---- System notifications ----
  "notif.channel.messages": "Peyam",
  "notif.channel.nearby": "Kesên li nêzîk",
  "notif.channel.nearby_desc":
    "Agahdariyeke carcarî dema ku tevn di mesafeya Bluetoothê de kesan dibîne.",
  "notif.channel.ring": "Zengil",
  "notif.channel.ring_desc":
    "Hişyariyên têkiliyên ku te destûr daye wan zengil lê bidin.",
  "notif.nearby.body":
    "Niha di mesafeya Bluetoothê de. Ji bo vekirina tevnê bitikîne.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Kesek",
  "notif.notice_urgent": "Daxuyaniya lezgîn · {content}",
  "notif.notice": "Daxuyanî · {content}",
  "notif.incoming_file": "Pelek tê",
  "notif.preview.photo": "📷 Wêne",
  "notif.preview.voice": "🎤 Peyama dengî",
  "notif.preview.video": "🎥 Vîdyo",
  "notif.preview.document": "📄 Belge",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Peyama nû",
  "notif.hidden.channel": "Çalakiya nû",
  "notif.hidden.mention": "Behsa te hat kirin",
  "notif.mention.title": "{sender} behsa te kir",
  "notif.ring.hidden": "Zengil",
  "notif.ring.title": "{sender} zengil li te dide",
  "notif.ring.body": "Li peyamên xwe binêre",
  "notif.action.reply": "Bersiv bide",
  "notif.action.send": "Bişîne",
  "notif.action.mark_read": "Wekî xwendî nîşan bide",
  "notif.reply.failed_title": "Nehat şandin",
  "notif.reply.failed_body":
    "Bersiva te bo {chat} nehat şandin. Ji bo ku dîsa biceribînî, axaftinê veke.",
  "notif.reply.held_title": "Li benda şandinê",
  "notif.reply.held_body":
    "Bersiva te bo {chat} dê were şandin gava ku Airhop bixebite.",
  "notif.reply.cut_title": "Bi qismî hat şandin",
  "notif.reply.cut_body":
    "Bersiva te bo {chat} pir dirêj bû, ji ber vê dawiya wê nehat şandin.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} deqîqe berê",
    other: "{count} deqîqe berê",
  },
  "format.hours_ago": {
    one: "{count} saet berê",
    other: "{count} saet berê",
  },
  "format.days_ago": {
    one: "{count} roj berê",
    other: "{count} roj berê",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} nexwendî",
    other: "{label}, {count} nexwendî",
  },
  "a11y.new_count": {
    one: "{label}, {count} nû",
    other: "{label}, {count} nû",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "{count} zêdetir nîşan bide",
    other: "{count} zêdetir nîşan bide",
  },
  "chat.channels.show_more_a11y": {
    one: "{count} kanala bingehîn a din nîşan bide",
    other: "{count} kanalên bingehîn ên din nîşan bide",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} nexwendî",
    other: "{count} nexwendî",
  },
  "chat.presence.active": {
    one: "{count} çalak",
    other: "{count} çalak",
  },
  "chat.presence.nearby": {
    one: "{count} li nêzîk",
    other: "{count} li nêzîk",
  },
  "chat.presence.members": {
    one: "{count} endam",
    other: "{count} endam",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Koma taybet  ·  {count} endam",
    other: "Koma taybet  ·  {count} endam",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} maye",
    other: "{count} mane",
  },
  "chat.thread.queued_more": {
    one: "{count} din li benda şandinê ye",
    other: "{count} din li benda şandinê ne",
  },
  "chat.thread.across_bridge": {
    one: "{count} kes li aliyê din ê pirê",
    other: "{count} kes li aliyê din ê pirê",
  },
  "chat.thread.go_back_unread": {
    one: "Vegere, {count} nexwendî",
    other: "Vegere, {count} nexwendî",
  },
  "chat.thread.notices_new": {
    one: "Daxuyaniyên vê kanalê, {count} nû",
    other: "Daxuyaniyên vê kanalê, {count} nû",
  },
  "chat.thread.jump_latest_new": {
    one: "Here peyama herî dawî, {count} nû",
    other: "Here peyama herî dawî, {count} nû",
  },
  "chat.board.urgent_many": {
    one: "{count} daxuyaniya lezgîn a nû · Daxuyaniyan veke",
    other: "{count} daxuyaniyên lezgîn ên nû · Daxuyaniyan veke",
  },
  "chat.select.count": {
    one: "{count} hilbijartî",
    other: "{count} hilbijartî",
  },
  "chat.select.forward": {
    one: "{count} peyamê pêşde bişîne",
    other: "{count} peyaman pêşde bişîne",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{reachable} ji {count} endamî gihîştbar",
    other: "{reachable} ji {count} endaman gihîştbar",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} diaxive",
    other: "{count} diaxivin",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} zêde bike",
    other: "{count} zêde bike",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "di {count} saetê de winda dibe",
    other: "di {count} saetan de winda dibe",
  },
  "chat.notices.fades_in_days": {
    one: "di {count} rojê de winda dibe",
    other: "di {count} rojan de winda dibe",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} agahdarî di vê lîsteyê de ye. Paqijkirin wê tenê ji vir radike, û peyam di axaftina xwe de nexwendî dimîne. Nîşankirina hemûyan wekî xwendî herduyan paqij dike.",
    other:
      "{count} agahdarî di vê lîsteyê de ne. Paqijkirin wan tenê ji vir radike, û peyam di axaftinên xwe de nexwendî dimînin. Nîşankirina hemûyan wekî xwendî herduyan paqij dike.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} agahdariyê paqij bike",
    other: "Hemû {count} agahdariyan paqij bike",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Odeyeke giştî ji kesekî tenê {count} peyamê li pey hev nîşan dide, ji ber vê yên mayî dê winda bibin. Di carekê de kêmtir pêşde bişîne.",
    other:
      "Odeyeke giştî ji kesekî tenê {count} peyaman li pey hev nîşan dide, ji ber vê yên mayî dê winda bibin. Di carekê de kêmtir pêşde bişîne.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Pira tevnê vekirî ye · {count} kes li aliyê din ê pirê",
    other: "Pira tevnê vekirî ye · {count} kes li aliyê din ê pirê",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} kes di mesafeyê de",
    other: "{count} kes di mesafeyê de",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} gav dûr",
    other: "{count} gav dûr",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Xerc cara dawî {count} roj berê hatin kontrolkirin. Eger ji wê demê ve vê darbxaneyê xerca xwe zêde kiribe, dibe ku şandin hinekî bihatir be.",
    other:
      "Xerc cara dawî {count} roj berê hatin kontrolkirin. Eger ji wê demê ve vê darbxaneyê xerca xwe zêde kiribe, dibe ku şandin hinekî bihatir be.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Bermayî li ser {count} darbxaneyê belav bûye. Wê li yek darbxaneyê kom bike.",
    other:
      "Bermayî li ser {count} darbxaneyan belav bûye. Wê li yek darbxaneyê kom bike.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} nepejirandî",
    other: "{count} nepejirandî",
  },
  "wallet.mint.remove_pending": {
    one: "{count} dravdan li {mint} hîn neqediyaye. Rakirina darbxaneyê wê berdide, tevî her tiştê ku hîn dikaribû vegerîne.",
    other:
      "{count} dravdan li {mint} hîn neqediyane. Rakirina darbxaneyê wan berdide, tevî her tiştê ku ew hîn dikaribûn vegerînin.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} xistina pere li benda dravdanê ye. Her cara ku sepan vedibe, dîsa tê kontrolkirin.",
    other:
      "{count} xistina pere li benda dravdanê ne. Her cara ku sepan vedibe, dîsa tên kontrolkirin.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Ji {mints} {count} diravê nexerckirî hat vegerandin.",
    other: "Ji {mints} {count} diravên nexerckirî hatin vegerandin.",
  },
  "wallet.backup.already_held": {
    one: "{count} diravê hatî dîtin jixwe di vê berîkê de ye, ji ber vê dîsa nehat hesibandin.",
    other:
      "{count} diravên hatî dîtin jixwe di vê berîkê de ne, ji ber vê dîsa nehatin hesibandin.",
  },
  "wallet.backup.already_spent": {
    one: "{count} dirav hat dîtin lê berê hatibû xerckirin, ji ber vê tiştek li bermayiyê nehat zêdekirin. Ev normal e: her diravê ku te carekê xerc kiribe hîn di tomarên ku darbxane diparêze de xuya dibe.",
    other:
      "{count} dirav hatin dîtin lê berê hatibûn xerckirin, ji ber vê tiştek li bermayiyê nehat zêdekirin. Ev normal e: her diravê ku te carekê xerc kiribe hîn di tomarên ku darbxane diparêze de xuya dibe.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} dirav berê hatibû xerckirin û hat rakirin.",
    other: "{count} dirav berê hatibûn xerckirin û hatin rakirin.",
  },
  "wallet.activity.show_more": {
    one: "{count} zêdetir nîşan bide",
    other: "{count} zêdetir nîşan bide",
  },
  "wallet.activity.show_more_a11y": {
    one: "{count} dravdana din nîşan bide",
    other: "{count} dravdanên din nîşan bide",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} çirke",
    other: "{count} çirke",
  },
  "settings.general.retention_days": {
    one: "{count} roj",
    other: "{count} roj",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} ji {max} hat zêdekirin",
    other: "{count} ji {max} hatin zêdekirin",
  },
  "settings.network.relay_limit": {
    one: "Tu dikarî {count} relayê zêde bikî. Ji bo zêdekirina yeke din, wê rake.",
    other:
      "Tu dikarî {count} relayan zêde bikî. Ji bo zêdekirina yeke din, yekê rake.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} girêdana radyoyê vekirî ye",
    other: "{count} girêdanên radyoyê vekirî ne",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} veguhastin",
    other: "{count} veguhastin",
  },
  "transfer.badge.a11y": {
    one: "{label}, ji sedî {count}. Axaftinê veke.",
    other: "{label}, ji sedî {count}. Axaftinê veke.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Kesek li nêzîk e",
    one: "{count} kes li nêzîk",
    other: "{count} kes li nêzîk",
  },
};

export const ku = { strings, plurals };

// fil: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Bumalik",
  "common.close": "Isara",
  "common.cancel": "Kanselahin",
  "common.ok": "OK",
  "common.done": "Tapos na",
  "common.continue": "Magpatuloy",
  "common.try_again": "Subukan ulit",
  "common.camera_failed": "Hindi mabuksan ang camera",
  "common.add": "Idagdag",
  "common.remove": "Alisin",
  "common.delete": "Burahin",
  "common.copy": "Kopyahin",
  "common.copied": "Nakopya",
  "common.share": "Ibahagi",
  "common.settings": "Mga Setting",
  "common.on": "Naka-on",
  "common.off": "Naka-off",

  // ---- Dates ----
  "format.today": "Ngayon",
  "format.yesterday": "Kahapon",
  "format.just_now": "kanina lang",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Mga Chat",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Wallet",
  "nav.tab.profile": "Ikaw",
  "a11y.tab.new_peers": "{label}, may bagong tao sa malapit",
  "nav.notifications": "Mga Abiso",
  "chat.subtab.channels": "Mga Channel",
  "chat.subtab.direct": "Direkta",
  "chat.subtab.dms": "Mga direktang mensahe",
  "chat.search.placeholder": "Maghanap sa mga chat…",
  "chat.search.a11y": "Maghanap sa mga chat at mensahe",
  "chat.search.close": "Isara ang paghahanap",
  "chat.search.clear": "Linisin ang paghahanap",
  "chat.filter.a11y": "I-filter ang mga chat",
  "chat.filter.all": "Lahat",
  "chat.filter.unread": "Hindi pa nababasa",
  "chat.filter.groups": "Mga Grupo",
  "chat.filter.verified": "Na-verify",
  "chat.filter.nearby": "Sa malapit",
  "chat.filter.private": "Pribado",
  "chat.filter.none": "Walang chat na tumutugma sa filter na ito",
  "mesh.view.radar": "Tanawing radar",
  "mesh.view.list": "Tanawing listahan",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Listahan",

  // ---- Legal document names ----
  "legal.last_updated": "Huling na-update: {date}",
  "legal.terms": "Mga Tuntunin ng Serbisyo",
  "legal.privacy": "Patakaran sa Privacy",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Pribadong komunikasyon sa mesh",
  "onboarding.welcome.cta": "Magsimula",
  "onboarding.welcome.cta_hint":
    "Sumang-ayon sa mga tuntunin sa ibaba para magpatuloy",
  "onboarding.welcome.consent_a11y":
    "Sumang-ayon sa Mga Tuntunin ng Serbisyo at Patakaran sa Privacy",
  "onboarding.welcome.open_terms": "Buksan ang Mga Tuntunin ng Serbisyo",
  "onboarding.welcome.open_privacy": "Buksan ang Patakaran sa Privacy",
  "onboarding.welcome.consent":
    "Sa pag-tap ng {cta}, sumasang-ayon ka sa aming {terms} at {privacy}.",
  "onboarding.welcome.transfer": "Maglipat mula sa ibang telepono",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Ginagawa ang iyong pagkakakilanlan",
  "onboarding.identity.body":
    "Gumagawa ng iyong mga cryptographic na susi sa device na ito.\nWalang ipinapadala kahit saan.",
  "onboarding.identity.failed_heading": "Hindi nagawa ang iyong mga susi",
  "onboarding.identity.failed_body":
    "Hindi pinayagan ng device na ito ang Airhop na itago ang mga ito nang ligtas. Subukan ulit, o i-restart ang iyong telepono at buksang muli ang Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Mga hakbang: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Gumagawa ng static na pares ng susing X25519",
  "onboarding.identity.step.ed25519":
    "Gumagawa ng pares ng susi sa paglagda na Ed25519",
  "onboarding.identity.step.keychain":
    "Itinatago ang mga susi sa keychain ng OS",
  "onboarding.identity.step.peer_id": "Kinukuha ang peer ID",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Ang pangalan mo sa mesh",
  "onboarding.username.peer_id": "Peer ID",
  "onboarding.username.card_full_a11y":
    "Ang pangalan mo sa mesh ay {username}. Peer ID {peerID}. Algoritmo: {algorithm}. Imbakan: {storage}. Kailangan ng account: {account}.",
  "onboarding.username.explanation":
    "Ang username na ito ay deterministikong kinuha mula sa iyong pampublikong susi. Pareho ito sa bawat device na nakakakita ng iyong peer ID.",
  "onboarding.username.cta": "Pumasok sa Airhop",
  "onboarding.username.prop.algorithm": "Algoritmo",
  "onboarding.username.prop.storage": "Imbakan",
  "onboarding.username.prop.storage_value": "Keychain ng OS lamang",
  "onboarding.username.prop.account": "Kailangan ng account",
  "onboarding.username.prop.account_value": "Wala",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Maglipat mula sa ibang telepono",
  "onboarding.transfer.preparing": "Naghahanda",
  "onboarding.transfer.scan_heading":
    "I-scan ang code na ito gamit ang luma mong telepono",
  "onboarding.transfer.step_open": "Buksan ang Airhop sa luma mong telepono",
  "onboarding.transfer.step_go": "Pumunta sa {tab}, tapos sa {row}",
  "onboarding.transfer.step_scan": "Itutok ito sa code na ito",
  "onboarding.transfer.network_note":
    "Kailangang nasa iisang Wi-Fi o hotspot ang dalawang telepono. Walang dumadaan sa internet.",
  "onboarding.transfer.qr_a11y":
    "Code para sa paglipat. I-scan ito gamit ang Airhop sa luma mong telepono.",
  "onboarding.transfer.offline_title": "Kumonekta sa Wi-Fi",
  "onboarding.transfer.offline_body":
    "Ilagay ang dalawang telepono sa iisang Wi-Fi, o i-on ang hotspot sa isa at kumonekta rito mula sa isa pa. Hindi kailangan ng internet.",
  "onboarding.transfer.incoming": "Inililipat si {name}",
  "onboarding.transfer.confirm_title": "Tingnan ang luma mong telepono",
  "onboarding.transfer.confirm_body":
    "Dapat ipinapakita rin ng luma mong telepono ang parehong mga salitang ito. Kung iba ang mga salita, o wala, kanselahin.",
  "onboarding.transfer.confirm_cta": "Magkatugma",
  "onboarding.transfer.waiting_old":
    "I-tap ang “{action}” sa luma mong telepono",
  "onboarding.transfer.receiving": "Tumatanggap {percent}%",
  "onboarding.transfer.saving": "Sine-save sa teleponong ito",
  "onboarding.transfer.releasing": "Tinatapos sa luma mong telepono",
  "onboarding.transfer.keep_open":
    "Panatilihing bukas ang dalawang telepono hanggang matapos ito.",
  "onboarding.transfer.check_title": "Tingnan ang luma mong telepono",
  "onboarding.transfer.check_body":
    "Nasa teleponong ito na ang lahat. Bago magpatuloy, tiyaking sinasabi ng luma mong telepono na nalinis na ito, o piliin doon ang “Linisin ang teleponong ito”.",
  "onboarding.transfer.failed_title": "Hindi natapos ang paglipat",
  "onboarding.transfer.failed_cancelled":
    "Kinansela ang paglipat sa luma mong telepono. Walang na-save dito.",
  "onboarding.transfer.failed_interrupted":
    "Naputol ang koneksyon. Walang na-save dito.",
  "onboarding.transfer.failed_storage":
    "Hindi ma-save ng teleponong ito ang dumating, kaya walang itinago.",
  "onboarding.transfer.failed_incompatible":
    "Mas bagong Airhop ang nasa luma mong telepono. I-update ang teleponong ito, tapos subukan ulit.",
  "onboarding.transfer.failed_unavailable":
    "Hindi makapagbukas ang teleponong ito ng koneksyon sa lokal na network.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Maligayang pagdating sa Airhop!",
  "onboarding.hello.p1":
    "Itinayo ang Airhop sa ibabaw ng bitchat bilang isang malayang open source na side project. Hindi ito kaugnay ng o inendorso ng proyektong bitchat, at hindi rin ito panggagaya sa anumang umiiral na app o serbisyo, isang bagay lang itong kinatutuwaan kong buuin at ibahagi sa komunidad.",
  "onboarding.hello.p2":
    "Ito ang unang release para sa iOS at Android, kaya kahit nasubukan ko na ito kasama ang mga kaibigan, malamang na makatagpo ka pa rin ng ilang bug. Kung mangyari iyon, o kung may ideya kang feature, ikatutuwa kong marinig iyon. Magbukas ng issue sa {github} o mag-email sa akin sa {email}.",
  "onboarding.hello.p3":
    "Kung kapaki-pakinabang sa iyo ang Airhop, isaalang-alang ang pag-iwan ng bituin sa {github} o review sa {store}. Nakakatulong iyon para mas maraming tao ang makatuklas sa proyekto. Salamat sa pagsubok!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Bago magtanong ang telepono mo",
  "onboarding.primer.lede":
    "Narito ang ginagawa ng bawat isa, at ang hindi nila ginagawa.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Naghahanap ng mga device sa malapit at nagpapasa ng mensahe sa pagitan nila. Ganito nabubuo ang mesh, at gumagana ito nang walang koneksyon sa internet.",
  "onboarding.primer.location.title": "Lokasyon",
  "onboarding.primer.location.body":
    "Inilalagay ka sa mga channel ng lugar sa malapit, mula sa isang bloke hanggang sa isang rehiyon. Hindi ka kailanman sinusubaybayan ng Airhop, at hindi kailanman lumalabas sa device mo ang tumpak mong lokasyon.",
  "onboarding.primer.notifications.title": "Mga Abiso",
  "onboarding.primer.notifications.body":
    "Tumanggap ng alerto para sa bagong mensahe kahit sarado ang app. Ginagawa ang mga abiso nang lokal sa device mo, walang server na kasangkot.",
  "onboarding.primer.footnote":
    "Puwede kang tumanggi. Naglalakbay pa rin ang mga mensahe sa internet, at puwede kang magbago ng isip mamaya sa Mga Setting.",
  "onboarding.primer.cta_a11y": "Magpatuloy sa mga hiling ng pahintulot",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Pag-access sa Bluetooth",
  "permission.bluetooth.purpose":
    "matuklasan ang mga device sa malapit sa pamamagitan ng mesh",
  "permission.location.label": "Pag-access sa lokasyon",
  "permission.location.purpose":
    "maabot ang mga channel ng lokasyon lampas sa abot ng Bluetooth",
  "permission.open_settings": "Buksan ang Mga Setting",
  "permission.not_now": "Hindi ngayon",
  "permission.blocked_title": "Naka-off ang {label}",
  "permission.blocked_body": "I-on ito sa Mga Setting para {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "May mali",
  "error.boundary.body":
    "Nakatagpo ang Airhop ng di-inaasahang problema at kinailangang ihinto ang ipinapakita nito.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Hindi mabuksan ang mga susi mo",
  "launch.keys_unreadable_body":
    "Hindi in-unlock ng telepono mo ang mga susi ng Airhop. I-unlock ito, saka subukan ulit.",
  "launch.start_over": "Linisin at magsimula ulit",
  "launch.start_over_confirm_title": "Linisin ang teleponong ito?",
  "launch.start_over_confirm_body":
    "Mawawasak ang pagkakakilanlan, mga mensahe, contact at wallet mo sa teleponong ito, at magsisimula ka ulit bilang bagong tao. Hindi ito maibabalik.",

  // ---- App lock ----
  "lock.title": "Naka-lock ang Airhop",
  "lock.body": "I-unlock ito gamit ang screen lock ng phone mo.",
  "lock.unlock": "I-unlock",
  "lock.auth_prompt": "Kumpirmahing ikaw ito para buksan ang Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Mga default na channel",
  "chat.channels.yours": "Mga channel mo",
  "chat.channels.none": "Wala pang channel",
  "chat.channels.none_hint":
    "I-tap ang {plus} sa itaas para sumali o gumawa ng isa.",
  "chat.channels.none_desc":
    "Wala pang channel. Gamitin ang butones na pandagdag sa header para sumali o gumawa ng isa.",
  "chat.channels.show_fewer": "Magpakita ng mas kaunting default na channel",
  "chat.channels.show_less": "Magpakita ng mas kaunti",
  "chat.channels.info": "Impormasyon ng channel",
  "chat.channels.pin": "I-pin ang channel",
  "chat.channels.unpin": "I-unpin ang channel",
  "chat.channels.mute": "I-mute ang channel",
  "chat.channels.unmute": "I-unmute ang channel",
  "chat.channels.leave": "Umalis sa channel",
  "chat.channels.leave_confirm": "Umalis",
  "chat.channels.clear_body":
    "Burahin ang lahat ng mensahe sa {name}? Hindi ito maibabalik.",
  "chat.channels.leave_body":
    "Umalis sa {name}? Titigil kang tumanggap ng mga mensahe nito, at aalisin sa device na ito ang kasaysayan nito.",
  "chat.channels.more_options": "Iba pang opsyon para sa {name}",
  "chat.channels.teleported_tag": "{level}  ·  nagteleport",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Linisin ang chat",
  "chat.dm.remove_contact": "Alisin ang contact",
  "chat.dm.block": "I-block ang peer na ito",
  "chat.dm.block_confirm": "I-block",
  "chat.dm.delete": "Burahin ang chat",
  "chat.dm.delete_body":
    "Inaalis nito sa listahan mo ang usapan at binubura ang mga mensahe nito. Nananatili ang contact, at magsisimula ng bagong chat ang susunod nilang mensahe.",
  "chat.dm.in_range": "nasa saklaw",
  "chat.dm.row_hint":
    "I-tap nang dalawang beses at pindutin nang matagal para sa iba pang opsyon",
  "chat.channels.row_hint":
    "I-tap nang dalawang beses at pindutin nang matagal para sa iba pang opsyon",
  "chat.draft_preview": "Draft: {draft}",
  "chat.dm.none": "Walang direktang mensahe",
  "chat.dm.none_desc":
    "Pumunta sa tab na Mesh at i-tap ang isang peer para magsimula ng naka-encrypt na direktang mensahe.",
  "chat.dm.contact_info": "Impormasyon ng contact",
  "chat.group.info": "Impormasyon ng grupo",
  "chat.dm.pin": "I-pin ang chat",
  "chat.dm.unpin": "I-unpin ang chat",
  "chat.pin_limit": "Hanggang {max} chat lang ang puwedeng i-pin",
  "chat.pin_limit_body": "Mag-unpin ng isa para magkaroon ng puwang.",
  "chat.dm.mute": "I-mute ang chat",
  "chat.dm.unmute": "I-unmute ang chat",
  "chat.dm.clear_body":
    "Burahin ang lahat ng mensahe kay {name}? Hindi ito maibabalik.",
  "chat.dm.remove_contact_body":
    "Alisin si {name}? Binubura nito ang usapan at kinakalimutan ang contact. Maaabot ka pa rin nila kung mag-mensahe silang muli.",
  "chat.dm.block_body":
    "I-block si {name}? Hindi mo na sila makikita sa tab na Mesh o makakatanggap ng mensahe mula sa kanila, kahit na malapit sila.",
  "chat.dm.more_options": "Iba pang opsyon para sa {name}",
  "chat.dm.remove_contact_short": "Alisin ang contact",
  "chat.dm.block_short": "I-block ang contact",
  "chat.dm.signing_key_refused":
    "May nagpakita ng ibang susi para kay {name}, at tinanggihan ito ng Airhop. Pinananatili ng chat na ito ang dati nitong susi.",
  "chat.dm.delete_short": "Burahin ang chat",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Linisin ang mga mensahe",
  "chat.clear_confirm": "Linisin",
  "chat.group_badge": "Grupo",
  "chat.more": "Higit pa",
  "chat.no_messages": "Wala pang mensahe",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Walang malapit",
  "chat.presence.active_none": "Walang aktibo",
  "chat.you": "Ikaw",
  "chat.a11y.channel": "Channel na {name}",
  "chat.a11y.group": "Grupong {name}",
  "chat.a11y.muted": "naka-mute",
  "chat.a11y.pinned": "naka-pin",

  // ---- Chats: start something new ----
  "chat.new.title": "Magsimula ng bago",
  "chat.new.channel": "Gumawa ng pribadong channel",
  "chat.new.channel_label": "Pribadong channel",
  "chat.new.channel_desc":
    "Isang silid na masasalihan ng sinumang may link. Gumawa ng isa, o sumali gamit ang linkang ipinadala sa iyo.",
  "chat.new.group": "Gumawa ng pribadong grupo",
  "chat.new.group_label": "Pribadong grupo",
  "chat.new.group_desc":
    "Pumili ng partikular na mga tao. Hanggang 64. Sa Bluetooth, at sa internet kapag naka-on ito.",
  "chat.new.place": "Pumunta sa isang lugar sa pamamagitan ng geohash",
  "chat.new.place_label": "Pumunta sa isang lugar",
  "chat.new.place_desc":
    "Buksan ang channel ng lokasyon kahit saan sa pamamagitan ng geohash nito.",
  "chat.new.reach": "Abot",
  "chat.new.reach_internet":
    "Naaabot ang mga miyembro sa Bluetooth at sa internet.",
  "chat.new.reach_mesh": "Gumagana sa saklaw ng Bluetooth, hindi sa internet.",
  "chat.new.reach_internet_desc":
    "Naaabot din ang mga miyembro sa internet. Nakikita ng mga relay na aktibo ang channel, hindi kailanman ang mga mensahe nito o kung sino ang nandoon.",
  "chat.new.reach_mesh_desc":
    "Nananatili sa lokal na mesh. Pinakapribado, walang lumalabas sa saklaw ng Bluetooth.",
  "chat.new.join_link":
    "Sumali sa pribadong channel gamit ang link ng imbitasyon",
  "chat.new.back_to_chooser": "Bumalik sa mga pagpipilian",
  "chat.new.create_channel": "Gumawa ng channel",
  "chat.new.name_required": "Maglagay muna ng pangalan ng channel",
  "chat.new.name_taken": "Kinuha na ang pangalang iyon",
  "chat.new.create": "Gumawa",
  "chat.new.e2ee":
    "Naka-encrypt nang dulo-sa-dulo. Mga miyembro lang ang makakabasa ng mga mensahe.",
  "chat.new.invite_only":
    "Sa imbitasyon lang. Makakasali ang sinumang pagbabahagian mo ng link. Nananatili itong nakatago sa iba, pati na sa mga peer sa malapit.",
  "chat.new.name_exists": "May channel nang ganitong pangalan.",
  "chat.new.reach_bluetooth_chip": "Bluetooth lang",
  "chat.new.reach_internet_chip": "Bluetooth + internet",
  "chat.new.have_link": "Sumali gamit ang link ng imbitasyon",

  // ---- Chats: join by link ----
  "chat.join.title": "Sumali gamit ang link",
  "chat.join.not_airhop": "Hindi iyon link ng Airhop.",
  "chat.join.reach_internet":
    "Naaabot ang mga miyembro sa Bluetooth at sa internet.",
  "chat.join.reach_mesh": "Nananatili sa saklaw ng Bluetooth.",
  "chat.join.contact_card":
    "Isang contact card. Idinaragdag sila sa mga contact mo at binubuksan ang chat.",
  "chat.join.unverified": "Hindi na-verify ang linkang iyon",
  "chat.join.unverified_body":
    "Hindi tugma ang contact card sa sarili nitong mga susi, kaya hindi ito naidagdag. Hilingin sa kanilang magpadala ng bago.",
  "chat.join.paste": "Idikit mula sa clipboard",
  "chat.join.join": "Sumali",
  "chat.join.public_channel":
    "Pampublikong channel na {name}. Mababasa ito ng sinumang nasa malapit.",
  "chat.join.private_channel": "Pribadong channel na {name}. {reach}",
  "chat.join.dm_with": "Direktang mensahe kay {name}.",
  "chat.join.joined_as": "Sumali bilang {name}",
  "chat.join.name_clash_body":
    "Nasa ibang {name} ka na. Label lang ang mga pangalan ng channel, kaya nagbukas ang imbitasyong ito ng sarili nitong channel at hindi nagalaw ang sinalihan mo.",
  "chat.join.paste_hint":
    "Nagsisimula sa airhop:// ang link ng Airhop. Idikit ito rito, o tingnan ang inilagay ng link na na-tap mo.",
  "chat.join.key_note":
    "Dala ng imbitasyon sa pribadong channel ang susi, kaya agad ang pagsali at walang hinihingi kaninuman.",
  "chat.join.offline_note":
    "Gumagana nang offline. Binabasa sa device na ito ang link, at umaabot ang channel hanggang saan itinakda ng gumawa nito.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Hindi nabuksan ang cell na iyon. Subukan ulit maya-maya.",
  "chat.jump.title": "Pumunta sa isang lugar",
  "chat.jump.globe": "Pumili sa globo",
  "chat.jump.globe_note": "Paikutin kahit saan. Gumagana kahit offline.",
  "chat.jump.saved": "Mga naka-save na lugar",
  "chat.jump.nearby": "Malapit",
  "chat.jump.anywhere":
    "Buksan ang pampublikong channel ng lokasyon kahit saan, pati sa lugar na wala ka.",
  "chat.jump.geohash_note":
    "Ilagay ang geohash nito. Magkakabahagi sa channel ang lahat ng nasa cell na iyon ang lokasyon.",
  "chat.jump.teleport_note":
    "Lilitaw kang nagteleport, hindi malapit. Umaabot lang ito sa internet.",
  "chat.jump.level_cell": "Cell sa antas na {level}",
  "chat.jump.already_here":
    "Nandito ka na. Bubuksan ng Pumunta ang channel mong {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "Buksan ang cell sa hilaga",
  "chat.jump.open_ne": "Buksan ang cell sa hilagang-silangan",
  "chat.jump.open_e": "Buksan ang cell sa silangan",
  "chat.jump.open_se": "Buksan ang cell sa timog-silangan",
  "chat.jump.open_s": "Buksan ang cell sa timog",
  "chat.jump.open_sw": "Buksan ang cell sa timog-kanluran",
  "chat.jump.open_w": "Buksan ang cell sa kanluran",
  "chat.jump.open_nw": "Buksan ang cell sa hilagang-kanluran",
  "chat.jump.open_place": "Buksan ang {name}",
  "chat.jump.remove_place": "Alisin ang {name} sa mga naka-save na lugar",
  "chat.jump.go": "Pumunta",
  "chat.jump.how":
    "Para makahanap ng geohash: buksan ang isang channel ng lokasyon > i-tap ang pangalan nito > kopyahin ito mula roon.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "I-drag para paikutin · i-pinch para mag-zoom · i-tap para i-focus",
  "chat.globe.zoom_in": "Mag-zoom in para pumili ng cell",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Pumunta sa {cell}",
  "chat.globe.larger": "Mas malaking cell",
  "chat.globe.smaller": "Mas maliit na cell",
  "chat.globe.label": "Globo, nakasentro sa {cell}",
  "chat.globe.adjust":
    "Mag-swipe pataas o pababa para baguhin ang laki ng cell",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Hindi naabot ang bawat miyembro. Subukan ulit habang malapit sila.",
  "chat.group.you_were_added": "Naidagdag ka sa {name}.",
  "chat.timer.you_set_1": "Itinakda mo ang naglalahong mga mensahe sa 1 araw",
  "chat.timer.you_set_7": "Itinakda mo ang naglalahong mga mensahe sa 7 araw",
  "chat.timer.you_set_30": "Itinakda mo ang naglalahong mga mensahe sa 30 araw",
  "chat.timer.you_off": "Pinatay mo ang naglalahong mga mensahe",
  "chat.timer.you_set_local_1":
    "Itinakda mo ang naglalahong mga mensahe sa 1 araw sa teleponong ito",
  "chat.timer.you_set_local_7":
    "Itinakda mo ang naglalahong mga mensahe sa 7 araw sa teleponong ito",
  "chat.timer.you_set_local_30":
    "Itinakda mo ang naglalahong mga mensahe sa 30 araw sa teleponong ito",
  "chat.timer.you_off_local":
    "Pinatay mo ang naglalahong mga mensahe sa teleponong ito",
  "chat.timer.peer_set_1":
    "Itinakda ni {name} ang naglalahong mga mensahe sa 1 araw",
  "chat.timer.peer_set_7":
    "Itinakda ni {name} ang naglalahong mga mensahe sa 7 araw",
  "chat.timer.peer_set_30":
    "Itinakda ni {name} ang naglalahong mga mensahe sa 30 araw",
  "chat.timer.peer_off": "Pinatay ni {name} ang naglalahong mga mensahe",
  "chat.timer.sheet_shared":
    "Para sa mga mensaheng ipapadala mula ngayon, sa parehong telepono. Sa telepono ng nagpadala, binibilang ang oras ng bawat isa mula nang ipadala, at sa kabilang telepono, mula nang unang mabasa. Hindi mapipigilan ang mga screenshot.",
  "chat.timer.sheet_pending":
    "Nakatakda sa teleponong ito. Makakarating ito kay {name} sa susunod ninyong pagkonekta, saka ito iiral sa parehong telepono.",
  "chat.timer.sheet_bitchat":
    "Sa teleponong ito lang. Hindi sinusuportahan ng app ni {name} ang magkasamang timer.",
  "chat.timer.sheet_local":
    "Sa teleponong ito lang muna. Kung sinusuportahan ng app ni {name} ang magkasamang timer, makakarating ito sa kanya sa susunod ninyong pagkonekta.",
  "chat.group.invited": "Inimbitahan ka sa {name}.",
  "chat.group.invited_you": "Inimbitahan ka sa {name}",
  "chat.group.decline": "Tanggihan",
  "chat.group.decline_title": "Tanggihan ang imbitasyon sa {name}?",
  "chat.group.decline_body":
    "Wala si {name} sa iyong mga contact. I-block din sila, at hindi ka na makakatanggap ng imbitasyon o mensahe mula sa kanila.",
  "chat.group.decline_block": "Tanggihan at i-block",
  "chat.group.you_were_removed":
    "Inalis ka sa {name}. Hindi ka na makakabasa o makakapagpadala ng mensahe rito.",
  "chat.group.removed_you": "Inalis ka sa {name}",
  "chat.group.add_failed": "Hindi sila naidagdag",
  "chat.group.add_failed_body":
    "Walang nagbago. Alinman sa hindi sila maabot ngayon, puno na ang grupo sa 64, o hindi ikaw ang gumawa nito.",
  "chat.group.remove_failed": "Hindi sila naalis",
  "chat.group.remove_failed_body":
    "Walang nagbago. Ang gumawa lang ng grupo ang makakapagpalit kung sino ang nandoon.",
  "chat.group.leave_creator_body":
    "Umalis sa {name}? Ikaw ang gumawa ng grupong ito, at ang gumawa lang ang makakapagdagdag o makakapagtanggal ng mga miyembro, kaya wala nang makakagawa nito pag-alis mo. Aalisin sa device na ito ang kasaysayan nito.",
  "chat.group.e2ee":
    "Naka-encrypt nang dulo-sa-dulo. Mga miyembro lang ang makakabasa ng mga mensahe.",
  "chat.group.cap":
    "Hanggang 64 na tao, ikaw ang pipili. Walang link ng imbitasyon, kaya walang nakakasali dahil lang may nagpasa nito sa kanila.",
  "chat.group.reach":
    "Direktang natatanggap ng mga miyembrong abot ng Bluetooth ang mga mensahe. Natatanggap ng iba ang mga ito sa internet kapag naka-on ito, o kapag nakabalik na sila sa saklaw.",
  "chat.group.members_label": "Mga miyembro",
  "chat.group.none_in_range":
    "Walang taong nasa saklaw. Dapat nasa malapit ang mga miyembro kapag gumawa ka ng grupo.",
  "chat.group.create_title": "Gumawa ng grupo",
  "chat.group.name_placeholder": "Pangalan ng grupo",
  "chat.group.create": "Gumawa",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Lokal na mesh · Bluetooth lang",
  "chat.scope.mesh_desc":
    "Umaabot sa mga device na nasa saklaw ng Bluetooth (mga 10 hanggang 100 metro). Hindi kailangan ng internet. Mainam para sa lokal na pag-uugnayan.",
  "chat.scope.block": "Bloke ng lungsod · ~100 m",
  "chat.scope.block_desc":
    "Saklaw sa antas ng isang bloke ng lungsod. Itinutulay ang mga mensahe sa internet para makasali ang mga peer na nasa labas ng saklaw ng Bluetooth pero malapit lang.",
  "chat.scope.neighborhood": "Barangay · ~1 km",
  "chat.scope.neighborhood_desc":
    "Saklaw sa antas ng barangay. Tinutulungan ng relay kaya naaabot ang mga peer sa buong lugar kahit walang direktang link ng Bluetooth.",
  "chat.scope.city": "Lungsod · ~10 km",
  "chat.scope.city_desc":
    "Channel na sakop ang buong lungsod. Gumagamit ng mga relay sa internet na nakabatay sa lokasyon para maabot ang mga peer sa buong metro.",
  "chat.scope.province": "Lalawigan · ~100 km",
  "chat.scope.province_desc":
    "Saklaw sa antas ng lalawigan. Itinutulay sa internet para sa abot na panrehiyon na daan-daang kilometro.",
  "chat.scope.country": "Bansa o rehiyon · ~1000 km",
  "chat.scope.country_desc":
    "Saklaw sa buong bansa. Makakasali at makakabasa ng mga mensahe ang sinumang gumagamit ng Airhop o bitchat sa rehiyon.",
  "chat.transport.bluetooth": "Bluetooth lang",
  "chat.transport.both": "Bluetooth + internet",
  "chat.transport.internet": "Internet lang",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Utos na /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Magpadala ng mainit na yakap",
  "chat.cmd.slap_hint": "Sampalin ng malaking trout",
  "chat.cmd.emote_needs_target":
    "Sabihin kung sino, gaya ng /{command} @pangalan",
  "chat.status.sending": "Ipinapadala…",
  "chat.status.undo_send": "I-undo ang pagpapadala",
  "chat.status.undo": "I-undo",
  "chat.status.sent": "Naipadala",
  "chat.status.received": "Natanggap",
  "chat.status.failed": "Nabigo",
  "chat.status.canceled": "Kinansela",
  "chat.status.waiting": "Naghihintay",
  "chat.status.sending_short": "Ipinapadala",
  "chat.status.receiving": "Tumatanggap",
  "chat.thread.not_available": "Hindi available dito",
  "chat.thread.relay_no_media":
    "Nagdadala ng mga mensahe ang relay node, pero hindi nito binubuksan ang mga attachment o voice message.",
  "chat.thread.private_channel": "Pribadong channel",
  "chat.thread.location_channel": "Channel ng lokasyon",
  "chat.thread.public_channel": "Pampublikong channel",
  "chat.thread.notices": "Mga paskil para sa channel na ito",
  "chat.thread.invite": "Mag-imbita ng tao sa channel na ito",
  "chat.thread.location_off":
    "Naka-off ang lokasyon · mga tao sa malapit lang ang naaabot",
  "chat.thread.not_in_range": "Wala sa malapit. Inihahatid sa internet.",
  "chat.thread.not_nearby":
    "Wala sa malapit. Ihahatid namin kapag nakabalik na sila sa saklaw o online na.",
  "chat.thread.no_keys":
    "Kailangan mong nasa saklaw ng Bluetooth, o i-scan ang code nila, para makapag-mensahe sa kanila.",
  "chat.geo.card_received":
    "Ibinahagi ni {name} ang contact niya. Ibahagi mo rin ang sa iyo para makapag-usap pa rin kayo pagkatapos lumipat ng alinman sa inyo.",
  "chat.geo.exchange_complete":
    "Napagpalit ang mga contact. Maaabot na ninyo ang isa't isa mula saanman.",
  "chat.geo.keep_person": "Panatilihin ang taong ito",
  "chat.geo.keep_person_desc":
    "Ibahagi ang contact mo para makapag-usap pa rin kayo pagkatapos lumipat ng alinman sa inyo. Malalaman nila ang permanente mong pagkakakilanlan.",
  "chat.geo.card_sent": "Naibahagi · hinihintay ang sa kanila",
  "chat.thread.left_cell":
    "Umalis ka na sa lugar na ito, kaya hindi ka nila maaabot dito. Magpalitan ng code para makapag-usap kahit saan.",
  "chat.thread.no_route":
    "Hindi sila maabot ngayon. Ipapadala ang mensahe kapag may ruta nang magagamit.",
  "chat.thread.empty": "Wala pang mensahe",
  "chat.thread.empty_desc": "Magsimula ng naka-encrypt na usapan.",
  "chat.thread.jump_latest": "Tumalon sa pinakabagong mensahe",
  "chat.thread.nostr_key": "Pampublikong susi sa Nostr",
  "chat.thread.in_range": "Nasa saklaw",
  "chat.voice.not_recorded": "Hindi na-record ang voice note",
  "chat.thread.message": "Mensahe",
  "chat.thread.message_placeholder": "Mensahe…",
  "chat.thread.length_full": "Puno na ang mensahe",
  "chat.thread.waiting_for": "Hinihintay bumalik si {name} · {percent}",
  "chat.transfer.progress": "{done} sa {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} na lang",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "peer",
  "chat.thread.cancel_transfer": "Kanselahin ang {name}",
  "chat.thread.hide_transfer": "Itago ang progreso",
  "chat.thread.hide_transfer_hint": "Darating pa rin ang file",
  "chat.thread.bridged": "naitulay",
  "chat.thread.invite_body":
    "Samahan mo ako sa {channel} sa Airhop — pribadong pag-mensahe sa mesh, offline muna.",
  "chat.thread.view_info": "Tingnan ang impormasyon para kay {name}",
  "chat.board.urgent_one": "Mahalagang paskil mula kay {author} · {content}",
  "chat.board.urgent_one_anon": "Mahalagang paskil · {content}",
  "chat.thread.say_something": "Magsabi ng kahit ano sa {channel}.",
  "chat.thread.unconfirmed_since":
    "Walang naihatid na nakumpirma mula noong {date}",
  "chat.thread.no_reach":
    "Walang peer sa malapit · wala pang nakakatanggap nito",
  "chat.thread.channel_needs_internet":
    "Naka-off ang internet · ang mga taong nasa saklaw lang ng Bluetooth ang naaabot ng channel na ito",
  "chat.thread.cell_needs_internet":
    "Naka-off ang internet · sa internet lang naaabot ang cell na ito",
  "chat.thread.geo_dm_needs_internet":
    "Naka-off ang internet · sa internet lang dinadala ang usapang ito",
  "chat.thread.via_gateway":
    "Naka-off ang internet · may device sa malapit na nagdadala nito online para sa iyo",
  "chat.thread.group_queued":
    "Wala pang taga-grupong ito sa malapit. Aabot ito sa kanila kapag nandiyan na sila.",
  "chat.thread.no_group_key":
    "Wala ka na sa grupong ito, kaya hindi ito maipapadala",
  "chat.thread.no_reach_offline":
    "Naka-off ang internet at walang peer sa malapit · wala pang nakakatanggap nito",
  "chat.thread.mention": "Banggitin si {name}",
  "chat.thread.someone_talking": "{hold}. Nagsasalita si {name}.",
  "chat.thread.attach_note":
    "Sa loob lang ng abot ng Bluetooth naipapadala ang mga video at file. Umaabot din sa mga contact sa internet ang mga larawan at voice note habang online ka.",
  "chat.thread.media_securing":
    "Inihahanda pa ang encryption sa kanila. Subukan ulit maya-maya.",
  "chat.thread.media_unsupported":
    "Hindi makatanggap ang app nila ng naka-encrypt na larawan o voice note, kaya hindi ito naipadala.",
  "chat.thread.media_tor":
    "Hindi maipapadala sa internet ang mga larawan at voice note habang naka-on ang Tor.",
  "chat.thread.message_peer": "Mag-mensahe kay {name}",
  "chat.thread.send": "Magpadala ng mensahe",
  "chat.thread.group": "Grupo",
  "chat.bridge.nearby_only":
    "Malapit lang: ilayo ang mensaheng ito sa mesh bridge",
  "chat.bridge.nearby_label": "Malapit lang · nananatili sa Bluetooth",
  "chat.bridge.bridging_label":
    "Itinutulay sa mga lugar sa malapit · i-tap para sa malapit lang",
  "chat.screenshot.you_took": "Kumuha ka ng screenshot",
  "chat.screenshot.you_took_private":
    "Kumuha ka ng screenshot · walang sinabihan",
  "chat.screenshot.peer_took": "Kumuha ng screenshot si {name}",
  "chat.screenshot.notified_dm":
    "Nabalitaan ni {name} na kumuha ka ng screenshot ng usapang ito.",
  "chat.screenshot.notified":
    "Nabalitaan ng lahat sa channel na ito na kumuha ka ng screenshot.",
  "chat.screenshot.not_notified":
    "Walang nabalitaan. Pampubliko ang channel na ito, kaya ang pag-anunsyo ng screenshot ay magtatala na nandito ka.",
  "chat.thread.error": "Error",
  "chat.thread.go_back": "Bumalik",
  "chat.bubble.via_bridge": "sa pamamagitan ng mesh bridge",
  "chat.bubble.view_profile": "Tingnan ang profile ni {name}",
  "chat.bubble.forwarded": "Ipinasa",
  "chat.bubble.attachment": "attachment",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint":
    "I-tap nang dalawang beses at pindutin nang matagal para sa iba pang opsyon",
  "chat.bubble.more_options": "Iba pang opsyon",
  "chat.bubble.open_link": "Buksan ang {link}",
  "chat.bubble.link_confirm_body":
    "Bubuksan ito sa browser mo, labas sa Airhop. Makikita ng site ang IP address mo.",
  "chat.bubble.link_confirm_open": "Buksan",
  "chat.bubble.status_delivered": "Naihatid",
  "chat.bubble.status_read": "Nabasa na",
  "chat.bubble.failed_retry": "Nabigong maipadala. I-tap para subukan ulit.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Impormasyon ng mensahe",
  "chat.info.delivered_to": "Naihatid kay {name}",
  "chat.info.read_by": "Nabasa ni {name}",
  "chat.info.group_reach_desc":
    "Naaabot ngayon, hindi kumpirmasyon ng paghahatid",
  "chat.info.group_alone": "Walang ibang miyembro",
  "chat.info.today_at": "Ngayon {time}",
  "chat.info.sending": "Ipinapadala…",
  "chat.info.failed": "Nabigong maipadala",
  "chat.info.courier": "Dinala ng isang kaibigan",
  "chat.info.sent": "Naipadala",
  "chat.info.queued": "Naghihintay maipadala",
  "chat.info.waiting": "Naghihintay…",
  "chat.action.info": "Impormasyon ng mensahe",
  "chat.action.save_photos": "I-save sa mga larawan",
  "chat.action.save_copy": "Mag-save ng kopya",
  "chat.action.forward": "Ipasa",
  "chat.action.select": "Piliin",
  "chat.select.cancel": "Kanselahin ang pagpili",
  "chat.action.reply": "Sumagot",
  "chat.action.react": "Mag-react ng {emoji}",
  "chat.reply.replying_to": "Sumasagot kay {name}",
  "chat.reply.cancel": "Kanselahin ang sagot",
  "chat.reply.a11y": "Bilang sagot kay {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Ipakita ang sinipi na mensahe",
  "chat.reaction.chip": "Reaksyong {emoji}",
  "chat.preview.reaction": "Nag-react ng {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Ibinahagi mula sa bitchat. Hindi ito mabubuksan ng Airhop.",
  "chat.remote_media.tap_load": "I-tap para i-load",
  "chat.remote_media.loading": "Nilo-load…",
  "chat.remote_media.failed": "Hindi ma-load. I-tap para subukan ulit.",
  "chat.remote_media.internet_off": "Naka-off ang internet",
  "chat.remote_media.tor_paused": "Naka-pause habang naka-on ang Tor",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Camera",
  "chat.attach.camera_desc": "Kumuha ng larawan o video",
  "chat.attach.camera_desc_photo": "Kumuha ng litrato",
  "chat.attach.video": "Mag-record ng video",
  "chat.attach.video_desc": "Mag-record ng maikling clip",
  "chat.attach.library": "Photo library",
  "chat.attach.library_desc": "Pumili mula sa library mo",
  "chat.attach.document": "Dokumento",
  "chat.attach.document_desc": "Magpadala ng kahit anong file o PDF",
  "chat.attach.voice": "Voice note",
  "chat.attach.voice_desc": "Mag-record at magpadala ng voice note",
  "chat.attach.ecash": "Magpadala ng ecash",
  "chat.attach.ecash_desc": "Magpadala ng Cashu sat mula sa wallet mo",
  "chat.attach.location": "Lokasyon",
  "chat.attach.location_desc": "Ipadala kung nasaan ka ngayon",
  "chat.attach.live": "Mag-live",
  "chat.attach.live_desc": "I-stream ang camera mo sa mga tao sa malapit",
  "chat.attach.title": "Maglakip",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Naibahagi ang lokasyon",
  "chat.location.received_summary": "Ibinahagi ang lokasyon niya",
  "chat.location.title": "Lokasyon",
  "chat.location.away": "{distance} pa-{direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Buksan sa Maps",
  "chat.location.no_forward": "Hindi ipinapasa ang mga lokasyon",
  "chat.location.no_forward_body":
    "Sa isang tao lang ipinapadala ang lokasyon. Ibahagi na lang ang sa iyo kung gusto mong mayroon nito ang iba.",
  "chat.location.no_fix":
    "Payagan ang lokasyon para makita kung gaano ito kalayo",
  "chat.location.send_title": "Ipadala ang lokasyon mo",
  "chat.location.send_body":
    "Isang punto lang ang makikita ni {name}: kung nasaan ka ngayon. Hindi ito patuloy na nag-a-update.",
  "chat.location.send": "Ipadala ang lokasyon",
  "chat.location.finding": "Hinahanap ang lokasyon mo…",
  "chat.location.no_location": "Hindi nakuha ang lokasyon mo",
  "chat.location.no_location_body":
    "Payagan ang access sa lokasyon at tiyaking naka-on ang mga serbisyo ng lokasyon, tapos subukan ulit.",
  "chat.location.not_delivered": "Hindi naipadala ang lokasyon mo",
  "chat.location.not_delivered_body":
    "Sulit lang ipadala ang lokasyon habang ito ay napapanahon, kaya hindi ito ipinipila para mamaya. Subukan ulit kapag naaabot na si {name}.",
  "chat.location.direction.n": "hilaga",
  "chat.location.direction.ne": "hilagang-silangan",
  "chat.location.direction.e": "silangan",
  "chat.location.direction.se": "timog-silangan",
  "chat.location.direction.s": "timog",
  "chat.location.direction.sw": "timog-kanluran",
  "chat.location.direction.w": "kanluran",
  "chat.location.direction.nw": "hilagang-kanluran",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Naipadala ang tawag",
  "chat.ring.received_summary": "Tumawag sa iyo",
  "chat.ring.alert.title": "Tumatawag si {sender}",
  "chat.ring.alert.body": "Suriin ang iyong mga mensahe",
  "chat.ring.alert.open": "Buksan",
  "chat.ring.alert.snooze": "I-snooze ng 1 oras",
  "chat.ring.sent_snoozed": "Naipadala ang tawag · ipinagpaliban",
  "chat.ring.sent_too_soon": "Naipadala ang tawag · masyadong maaga",
  "chat.ring.sent_not_allowed": "Naipadala ang tawag · hindi pinapayagan",
  "chat.attach.send_anyway": "Ipadala pa rin",
  "chat.attach.bitchat_too_big": "Maaaring hindi ito dumating",
  "chat.attach.bitchat_too_big_body":
    "Nasa bitchat si {name}, na sumusuko sa gitna kapag malaki ang file. Maaasahan ang mas mababa sa mga 350 KiB. Walang ganoong limitasyon kapag ipinadala ito sa isang contact sa Airhop.",
  "chat.attach.bitchat_unopenable": "Maaaring hindi nila ito mabuksan",
  "chat.attach.bitchat_unopenable_body":
    "Nasa bitchat si {name}, na nagpapakita ng mga larawan at voice note pero inililista ang lahat ng iba bilang file na hindi nito mabuksan. Darating ito, hindi lang nila ito matitingnan.",
  "chat.attach.file": "Maglakip ng file",
  "chat.attach.unavailable": "Walang attachment dito",
  "chat.attach.not_sent": "Hindi naipadala ang attachment",
  "chat.attach.empty_file":
    "Walang laman ang file na iyon, kaya walang maipapadala.",
  "chat.attach.read_failed":
    "May mali sa pagbasa ng file na iyon. Sumubok ng iba.",
  "chat.attach.caption": "Magdagdag ng caption…",
  "chat.attach.send": "Ipadala ang attachment",
  "chat.attach.generic": "Attachment",
  "chat.video_prep.preparing": "Inihahanda ang video",
  "chat.video_prep.retrying": "Pinapaliit pa",
  "chat.video_prep.waiting": "Naghihintay na maihanda ang video",
  "chat.video_prep.cancel": "Itigil ang paghahanda ng video na ito",
  "chat.video_prep.too_large":
    "Hindi napaliit nang sapat ang video na ito para maipadala.",
  "chat.video_prep.unreadable":
    "Hindi mabuksan ang video na ito. Sumubok ng iba.",
  "chat.video_prep.failed":
    "May mali sa paghahanda ng video na iyon. Subukan ulit.",
  "chat.video_prep.interrupted":
    "Umalis ka sa Airhop bago naihanda ang video. Subukang ipadala ulit.",
  "chat.trim.play": "I-play ang preview",
  "chat.trim.pause": "I-pause ang preview",
  "chat.trim.start": "Simula ng clip",
  "chat.trim.end": "Dulo ng clip",
  "chat.media.view_full": "Tingnan ang larawan nang buong screen",
  "chat.media.gone_photo": "Wala sa device na ito ang larawan",
  "chat.media.gone_video": "Wala sa device na ito ang video",
  "chat.media.gone_voice": "Wala sa device na ito ang voice note",
  "chat.media.gone_file": "Wala sa device na ito ang file",
  "chat.media.gone_note":
    "Nabura sa teleponong ito, o hindi nailipat mula sa luma mong telepono",
  "chat.media.ask_resend": "Humingi ulit",
  "chat.media.resend_draft": "Puwede mong ipadala ulit ang {kind} na iyon?",
  "chat.media.kind_photo": "larawan",
  "chat.media.kind_video": "video",
  "chat.media.kind_voice": "voice note",
  "chat.media.kind_file": "file",
  "chat.media.pause_voice": "I-pause ang voice note",
  "chat.media.play_voice": "I-play ang voice note",
  "chat.media.pause_video": "I-pause ang video",
  "chat.media.play_video": "I-play ang video",
  "chat.media.voice_back": "Bumalik nang 5 segundo",
  "chat.media.voice_forward": "Sumulong nang 5 segundo",
  "chat.media.image": "Imahe",
  "chat.media.tap_load_photo": "I-tap para i-load ang larawan",
  "chat.media.tap_load_voice": "I-tap para i-load ang voice note",
  "chat.media.open_document": "Buksan ang {name}",
  "chat.media.document": "dokumento",
  "chat.media.tap_load_video": "I-tap para i-load ang video",
  "chat.media.video": "Video",
  "chat.media.photo": "Larawan",
  "chat.media.close_photo": "Isara ang larawan",
  "chat.media.save_photo": "I-save ang larawan sa mga larawan mo",
  "chat.media.share_photo": "Ibahagi ang larawan",
  "chat.media.saved_videos": "Na-save sa mga video mo",
  "chat.media.saved_photos": "Na-save sa mga larawan mo",
  "chat.media.not_saved": "Hindi na-save",
  "chat.media.cant_open": "Hindi mabuksan ang file",
  "chat.media.no_app":
    "Walang app ang device na ito na makakabukas o makakapagbahagi ng file na ito.",
  "chat.media.open_failed":
    "Hindi nabuksan ang file. Maaaring nalinis na ito sa cache.",
  "media.blocked.nostr_only":
    "Kilala mo lang ang taong ito sa pamamagitan ng relay. Teksto lang ang puwede. Kailangan ng Bluetooth para sa larawan, file at voice note.",
  "media.blocked.private_channel":
    "Nilalagdaan pero hindi ini-encrypt ang isang broadcast na attachment, kaya kapag ipinadala ito sa pribadong channel, mailalantad ito samantalang nananatiling naka-encrypt ang teksto rito.",
  "media.blocked.private_group":
    "Nilalagdaan pero hindi ini-encrypt ang isang broadcast na attachment, kaya kapag ipinadala ito sa pribadong grupo, mailalantad ito samantalang nananatiling naka-encrypt ang teksto rito.",
  "media.blocked.group_voice":
    "Umaabot ang live na boses sa mga miyembro ng grupo na abot ng Bluetooth. Walang sinuman mula sa grupong ito ang nasa abot ngayon. Kailangan ng internet ang voice note sa isang grupo.",
  "media.blocked.group_voice_tor":
    "Umaabot ang live na boses sa mga miyembro ng grupo na abot ng Bluetooth. Walang sinuman mula sa grupong ito ang nasa abot ngayon. Hindi maipapadala sa internet ang voice note habang naka-on ang Tor.",
  "media.blocked.group_voice_off":
    "Gumagamit ng live na boses ang pagsasalita sa grupo, at naka-off ito. I-on ito sa Mga Setting para maabot ang mga miyembrong abot ng Bluetooth.",
  "media.blocked.location_channel":
    "Umaabot ang channel ng lokasyon sa mga tao sa pamamagitan ng internet, at dumadaan sa Bluetooth ang larawan, file at voice note, kaya hindi talaga ito makakarating.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Walang voice note dito",
  "chat.voice.hold_live": "Pindutin nang matagal para makipag-usap nang live",
  "chat.voice.hold_record":
    "Pindutin nang matagal para mag-record ng voice note",
  "chat.voice.cancel_recording": "Kanselahin ang pagre-record",
  "chat.voice.slide_cancel": "Mag-slide para kanselahin",
  "chat.voice.release_cancel": "Bitawan para kanselahin",
  "chat.voice.a11y_toggle":
    "I-tap nang dalawang beses para magsimula o tumigil sa pagsasalita.",
  "chat.voice.limit_reached":
    "Naabot ang limitasyong dalawang minuto, bitawan para ipadala",
  "chat.voice.limit_sent":
    "Naabot ang limitasyong dalawang minuto, naipadala ang note",
  "chat.voice.stop_send": "Itigil ang pagre-record at ipadala",
  "chat.video_note.hold": "Pindutin nang matagal para mag-record ng video note",
  "chat.video_note.a11y_toggle":
    "I-double tap para simulan o itigil ang pag-record.",
  "chat.video_note.not_recorded": "Hindi na-record ang video note",
  "chat.video_note.limit_sent": "Ubos na ang oras, naipadala ang video note",
  "chat.video_note.a11y": "Video note, i-double tap para sa tunog",
  "chat.video_note.sound_on": "I-on ang tunog",
  "chat.video_note.sound_off": "I-off ang tunog",
  "chat.live_video.preview": "Live na video",
  "chat.live_video.badge": "Live",
  "chat.live_video.reconnecting": "Muling kumokonekta…",
  "chat.live_video.a11y": "Naka-live si {name}. I-double tap para manood.",
  "chat.live_video.live_from": "Naka-live si {name}",
  "chat.live_video.sound": "Tunog",
  "chat.live_video.ended": "Tapos na ang live",
  "chat.live_video.title": "Live na video",
  "chat.live_video.go_live": "Mag-live",
  "chat.live_video.end": "Tapusin",
  "chat.live_video.ending": "Tinatapos…",
  "chat.live_video.end_title": "Tapusin ang live na video?",
  "chat.live_video.end_body":
    "Kapag tinapos, mananatili ang recording sa chat na ito. Kapag itinapon, sasabihan ang lahat ng nanonood na burahin ito.",
  "chat.live_video.discard": "Itapon",
  "chat.live_video.keep": "Ituloy ang stream",
  "chat.live_video.audience_room":
    "Puwedeng manood ang lahat ng nasa abot ng Bluetooth.",
  "chat.live_video.audience_dm": "Si {name} lang ang puwedeng manood.",
  "chat.live_video.nobody": "Walang nasa abot na puwedeng manood ngayon.",
  "chat.live_video.quality_low": "Mababa",
  "chat.live_video.quality_medium": "Katamtaman",
  "chat.live_video.quality_high": "Mataas",
  "chat.live_video.quality_low_hint":
    "Umaabot sa mga taong ilang hop ang layo sa Bluetooth",
  "chat.live_video.quality_medium_hint":
    "Mas malinaw, para sa mga nanonood sa Wi-Fi Aware o sa parehong Wi-Fi",
  "chat.live_video.quality_high_hint":
    "Pinakamalinaw, para sa mga nanonood sa Wi-Fi Aware o sa parehong Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Kailangan ng Wi-Fi sa malapit",
  "chat.live_video.quality_bluetooth_note":
    "Kailangan ng Wi-Fi sa malapit para sa Katamtaman at Mataas",
  "chat.live_video.signal_good": "Nakakasabay",
  "chat.live_video.signal_weak": "Nahuhuli",
  "chat.live_video.signal_poor":
    "Masyadong mabagal para sa video, tunog lang ang ipinapadala",
  "chat.live_video.mic": "Mikropono",
  "chat.live_video.no_sound": "Walang tunog",
  "chat.live_video.flip": "Palitan ang camera",
  "chat.live_video.camera_lost": "Huminto ang camera, kaya natapos ang stream",
  "chat.live_video.failed": "Hindi makapag-live",
  "chat.live_video.kept_here":
    "Masyadong mahaba para ipadala bilang file. May sariling kopya ang bawat nanood.",
  "chat.voice.lift_lock": "Mag-slide paitaas para mag-record nang hands-free",
  "chat.voice.live_speaking": "Nagsasalita si {name}",
  "chat.voice.live_ended": "Tapos na",
  "chat.voice.live_stopped": "Tapos na ang live na boses",
  "voice.unavailable": "Hindi available ang live na boses",
  "voice.recording_stopped": "Itinigil ang pagre-record",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Pag-access sa camera",
  "chat.perm.camera_purpose": "kumuha ng larawang ipapadala",
  "chat.perm.photo_label": "Pag-access sa larawan",
  "chat.perm.photo_purpose": "pumili ng larawan o video na ipapadala",
  "chat.perm.photo_save_purpose": "i-save ito sa mga larawan mo",
  "chat.perm.mic_label": "Pag-access sa mikropono",
  "chat.perm.mic_live_purpose": "makipag-usap sa mga taong malapit",
  "chat.perm.mic_note_purpose": "mag-record ng voice note",
  "chat.perm.video_note_purpose": "mag-record ng video note",
  "chat.perm.live_video_purpose": "mag-live",
  "chat.perm.recording_stopped": "Itinigil ang pagre-record",
  "chat.perm.record_failed":
    "Hindi nasimulan ang pagre-record. Suriin ang mga pahintulot sa mikropono.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Naangkin",
  "chat.ecash.reclaimed": "Nabawi",
  "chat.ecash.locked": "Nakakandado sa iba",
  "chat.ecash.claiming": "Inaangkin…",
  "chat.ecash.claim": "Angkinin",
  "chat.ecash.claim_amount": "Angkinin ang {amount} {unit}",
  "chat.ecash.already_claimed": "Naangkin na",
  "chat.ecash.already_claimed_body":
    "Nasa wallet mo na ang lahat ng laman ng token na ito, kaya walang naidagdag.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc":
    "Ibinigay sa mesh para sa paghahatid na kayang-kaya",
  "chat.info.queued_desc":
    "Hawak sa teleponong ito hanggang may ruta papunta sa kanila",
  "chat.info.reclaimed": "Nabawi",
  "chat.info.reclaimed_desc":
    "Ibinalik mo ang bayad na ito sa wallet mo, kaya hindi ito maihahatid",
  "chat.info.about": "Tungkol dito",
  "chat.info.group_desc":
    "Isang pribadong grupo. Ang mga miyembro lang nito ang makakabasa nito, sa Bluetooth man o sa internet.",
  "chat.info.teleported_desc":
    "Isang pampublikong channel ng lokasyon para sa cell na geohash na ito. Ibinabahagi ito sa internet ng sinumang nasa cell, nasa Airhop man o bitchat. Nagteleport ka, hindi ka pisikal na nandito.",
  "chat.info.custom_desc":
    "Isang custom na channel. Makakasali ang sinumang nakakaalam ng pangalan mula sa kahit anong device na may Airhop o bitchat.",
  "chat.info.private_e2ee": "Pribado · naka-encrypt nang dulo-sa-dulo",
  "chat.info.public_plain": "Pampubliko · hindi naka-encrypt",
  "chat.info.teleport_privacy":
    "Isang lugar na tinelepotran mo. Umaabot ito sa lahat ng nasa cell na ito sa internet, at wala kahit isa sa saklaw ng Bluetooth.",
  "chat.info.location_off_privacy":
    "Naka-off ang lokasyon, kaya sa Bluetooth lang umaabot ang channel na ito sa mga device sa malapit. I-on ang lokasyon para maabot ang cell ng lugar nito sa internet.",
  "chat.info.invite_privacy":
    "Ang mga taong iniimbita mo sa link lang ang makakabasa nito. Nananatili itong nakatago sa iba, pati na sa mga peer sa malapit.",
  "chat.info.public_privacy":
    "Mababasa ng sinumang sumali ang bawat mensahe. Gumamit ng direktang mensahe para sa pribadong usapan; naka-encrypt nang dulo-sa-dulo ang mga direktang mensahe.",
  "chat.info.remove_member": "Alisin ang miyembro",
  "chat.info.remove_member_body":
    "Alisin si {name} sa grupo? Papalitan ang susi ng grupo kaya hindi na nila mababasa ang mga bagong mensahe.",
  "chat.info.message_member": "Mag-mensahe kay {name}",
  "chat.info.remove_member_a11y": "Alisin si {name}",
  "chat.info.no_addable":
    "Walang naaabot na peer na maidaragdag. Dapat nasa malapit ang mga miyembro.",
  "chat.info.teleported_tag": "{level}  ·  nagteleport",
  "chat.info.active": "Aktibo",
  "chat.info.members": "Mga Miyembro",
  "chat.info.bookmark": "I-bookmark ang lugar na ito",
  "chat.info.remove_bookmark": "Alisin ang bookmark",
  "chat.info.default_notice":
    "Hindi puwedeng iwan ang mga default na channel. Bahagi sila ng protocol ng mesh ng Airhop.",
  "chat.info.custom_channel": "Custom na channel",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Kopyahin ang geohash",
  "chat.info.relays": "Mga Relay",
  "chat.info.show_relays":
    "Ipakita ang mga relay na nagdadala ng channel na ito",
  "chat.info.relay_custom": "custom",
  "chat.info.relays_none": "Wala. Bluetooth lang ang cell na ito ngayon.",
  "chat.info.search_members": "Maghanap ng miyembro",
  "chat.info.search_members_placeholder": "Maghanap ng miyembro…",
  "chat.info.teleported": "Nagteleport",
  "chat.info.creator": "Gumawa",
  "chat.info.no_matches": "Walang tugma",
  "chat.info.no_one_here": "Wala pang tao rito",
  "chat.info.add_members": "Magdagdag ng miyembro",
  "chat.info.add_selected": "Idagdag ang mga napiling miyembro",
  "chat.info.add": "Idagdag",
  "chat.info.leave_group": "Umalis sa grupo",
  "chat.info.leave_channel": "Umalis sa channel",
  "chat.info.leave": "Umalis",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Nag-uusap mula noong {date}",
  "chat.contact.verified_since": "Na-verify mula noong {date}",
  "chat.contact.anonymous": "Hindi nagpapakilala",
  "chat.contact.anonymous_desc":
    "Isang sagisag-panulat na geohash na walang tuloy-tuloy na pagkakakilanlang mave-verify",
  "chat.contact.verified": "Na-verify",
  "chat.contact.verified_desc": "Na-scan ang QR code nila",
  "chat.contact.verified_desc_compared": "Naghambing kayo ng code",
  "chat.contact.not_verified": "Hindi na-verify",
  "chat.contact.not_verified_desc":
    "I-scan ang code nila, o maghambing ng isa sa tawag, para makumpirmang sila nga talaga",
  "chat.contact.e2ee": "Naka-encrypt nang dulo-sa-dulo",
  "chat.contact.e2ee_nostr":
    "Nakabalot ayon sa NIP-17, kaya hindi ito mabasa ng mga relay",
  "chat.contact.e2ee_mesh":
    "Noise XX, kasama ang Double Ratchet sa pagitan ng mga device na may Airhop",
  "chat.contact.copy_nostr": "Kopyahin ang pampublikong susi sa Nostr",
  "chat.contact.nostr_key": "Pampublikong susi sa Nostr",
  "chat.contact.cell_key_note":
    "Sa lugar na pinagkitaan ninyo nabibilang ang susing ito. Nagbabago ito kapag lumipat ang alinman sa inyo, at natatapos ang usapan kasama nito. Magpalitan ng contact para makapag-usap kahit saan.",
  "chat.contact.peer_name": "Pangalan ng peer",
  "chat.contact.peer_id": "Peer ID",
  "chat.contact.rename": "Palitan ang pangalan",
  "chat.contact.rename_needs_contact":
    "Puwede mong palitan ang pangalan ng mga taong hawak mo ang mga susi. Magpalitan muna ng contact card, tapos magiging pangalan ito na ikaw lang ang nakakakita.",
  "chat.contact.rename_needs_keys":
    "Wala pang susi para sa contact na ito. Mag-mensahe sa kanila, o i-scan ang code nila, at makakapagbigay ka ng pangalang ikaw lang ang nakakakita.",
  "chat.contact.renamed_by_you": "Pangalan mo para sa kanila",
  "chat.contact.copy_peer_id": "Kopyahin ang peer ID",
  "chat.contact.verify": "I-verify ang contact",
  "chat.contact.allow_ring": "Payagan ang mga alerto ng tawag",
  "chat.contact.allow_ring_desc":
    "Hayaan silang patunugin ang iyong telepono para makuha ang atensyon mo, kahit naka-mute ang usapang ito. Nananatiling epektibo ang silent mode at Huwag Istorbohin.",
  "chat.contact.allow_ring_needs_keys":
    "Wala pang susi para sa contact na ito. Mag-mensahe sa kanila, o i-scan ang code nila, para payagan silang tawagan ka.",
  "chat.contact.allow_ring_master_off":
    "Walang makakapagpatunog ng iyong telepono hangga't hindi mo ini-on ang {setting} sa Settings.",
  "chat.contact.ring_action": "Tumawag",
  "chat.contact.ringing": "Tumatawag…",
  "chat.contact.ring_hint_nearby":
    "Gumagana lang ang pagtawag habang malapit sila",
  "chat.contact.ring_hint_not_allowed":
    "Hindi ka nila pinayagang tumawag sa kanila",
  "chat.contact.ring_hint_snoozed":
    "Ipinagpaliban nila ang mga tawag sa ngayon",
  "chat.contact.ring_hint_too_soon": "Katatawag lang sa kanila",
  "chat.contact.ring_hint_again_in": "Tumawag muli sa loob ng {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Mga Paskil",
  "chat.notices.post_area": "Magpaskil sa lugar na ito",
  "chat.notices.post_mesh": "Magpaskil sa mesh",
  "chat.notices.mark_urgent": "Markahang mahalaga",
  "chat.notices.post": "Ipaskil",
  "chat.notices.post_short": "Ipaskil",
  "chat.notices.delete": "Burahin ang paskil",
  "chat.notices.delete_title": "Burahin ang paskil na ito?",
  "chat.notices.delete_body":
    "Hihilingin sa lahat ng may hawak nito na alisin ito. Hindi mo na ito maa-undo.",
  "chat.notices.permanent": "Permanente",
  "chat.notices.fades_soon": "malapit nang kumupas",
  "chat.notices.1_hour": "1 oras",
  "chat.notices.6_hours": "6 oras",
  "chat.notices.24_hours": "24 oras",
  "chat.notices.7_days": "7 araw",
  "chat.notices.fading": "kumukupas",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Mahalaga",
  "chat.notices.permanent_warning":
    "Hindi kailanman kumukupas. Pampubliko at nakatali sa lugar na ito, at hindi mo ito mababawi.",
  "chat.notices.none":
    "Wala pang paskil. Magpaskil ng isa para manatili ito rito para sa iba.",

  // ---- Chats: search results ----
  "chat.search.photos": "Mga Larawan",
  "chat.search.videos": "Mga Video",
  "chat.search.audio": "Audio",
  "chat.search.documents": "Mga Dokumento",
  "chat.search.links": "Mga Link",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "I-filter ayon sa {filter}",
  "chat.search.no_photos": "Wala pang larawan",
  "chat.search.no_videos": "Wala pang video",
  "chat.search.no_audio": "Wala pang audio",
  "chat.search.no_documents": "Wala pang dokumento",
  "chat.search.no_links": "Wala pang link",
  "chat.search.no_ecash": "Wala pang ecash",
  "chat.search.no_photos_matching": "Walang larawang tumutugma sa “{query}”",
  "chat.search.no_videos_matching": "Walang video na tumutugma sa “{query}”",
  "chat.search.no_audio_matching": "Walang audio na tumutugma sa “{query}”",
  "chat.search.no_documents_matching":
    "Walang dokumentong tumutugma sa “{query}”",
  "chat.search.no_links_matching": "Walang link na tumutugma sa “{query}”",
  "chat.search.no_ecash_matching": "Walang ecash na tumutugma sa “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} mula kay {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} na ipinadala mo",
  "chat.search.section_chats": "Mga Chat",
  "chat.search.section_messages": "Mga Mensahe",
  "chat.search.section_notices": "Mga Paskil",
  "chat.search.hint":
    "Maghanap sa mga mensahe at chat, o pumili ng filter sa itaas.",
  "chat.search.no_results": "Walang resulta para sa “{query}”",
  "chat.search.open_chat": "Buksan ang {name}",
  "chat.search.message_a11y": "{chat}, mensahe mula kay {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ang mensahe mo: {snippet}",
  "chat.search.notice_a11y": "Paskil sa {chat} mula kay {author}: {snippet}",
  "chat.search.urgent": "Mahalaga ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Markahang nabasa lahat",
  "chat.notif.clear_list": "Linisin ang listahan",
  "chat.notif.title": "Mga Abiso",
  "chat.notif.clear_short": "Linisin",
  "chat.notif.close": "Isara ang mga abiso",
  "chat.notif.none": "Wala pang abiso",
  "chat.notif.none_desc":
    "Lumilitaw dito ang mga mensahe, pagbanggit, at paskil mula sa mga channel at chat mo.",
  "chat.notif.new": "Bago",
  "chat.notif.notice_in": "paskil sa {channel}",
  "chat.notif.in_room": "sa {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Ipasa kay…",
  "chat.forward.to": "Ipasa kay {name}",
  "chat.forward.cant_send_here": "Hindi maipapasa rito",
  "chat.forward.cant_send_to": "Hindi maipapasa kay {name}",
  "chat.forward.too_long_for_dm":
    "Masyadong mahaba para sa direktang mensahe. I-forward ito sa isang channel o grupo sa halip.",
  "chat.forward.too_long_for_public":
    "Masyadong mahaba para sa pampublikong kuwarto, kung saan itatago ito bilang spam. Ipasa na lang sa isang grupo.",
  "chat.forward.channels": "Mga Channel",
  "chat.forward.groups": "Mga Grupo",
  "chat.forward.locations": "Mga Lokasyon",
  "chat.forward.dms": "Mga direktang mensahe",
  "chat.forward.none": "Wala pang ibang chat",
  "chat.forward.app_row": "Hindi naipasa",
  "chat.forward.app_row_body":
    "Galing ang linyang ito sa Airhop, hindi sa isang tao, kaya walang maipapasa.",
  "chat.forward.has_ecash":
    "May lamang ecash ito, at kung sino ang unang umangkin nito ang magtatago ng pera, kaya hindi ito ipinapasa.",
  "chat.forward.public_title": "Ipasa sa {name}?",
  "chat.forward.public_mesh_body":
    "Mababasa ito roon ng sinumang nasa malapit, at hindi na ito mababawi.",
  "chat.forward.public_geo_body":
    "Mababasa ito roon ng sinumang nasa lugar na ito, kasama na sa mga pampublikong relay sa internet, at hindi na ito mababawi.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Sinisimulan ang mesh…",
  "mesh.banner.no_bluetooth":
    "Walang Bluetooth sa device na ito · internet lang",
  "mesh.banner.bluetooth_off":
    "Naka-off ang Bluetooth · hindi available ang mesh",
  "mesh.banner.bluetooth_off_wifi":
    "Naka-off ang Bluetooth · tumatakbo ang mesh sa Wi-Fi",
  "mesh.banner.permission_needed": "Kailangan ng pahintulot sa Bluetooth",
  "mesh.banner.blocked":
    "Naka-block ang Bluetooth · payagan ito sa Mga Setting",
  "mesh.banner.advertising_unsupported":
    "Nakikita ng teleponong ito ang iba pero hindi ito matutuklasan",
  "mesh.banner.paused": "Naka-pause ang mesh · wala ka rito",
  "mesh.banner.location_off":
    "Naka-off ang lokasyon · sa malapit lang umaabot ang mga channel ng lokasyon",
  "mesh.banner.battery_saver": "Battery saver · mas madalang mag-scan",
  "mesh.banner.wipe_incomplete":
    "Hindi tapos ang paglilinis · may ilang datos na maaaring naiwan, susubukan ulit sa muling pagbukas",
  "mesh.banner.identity_elsewhere":
    "Nasa ibang telepono rin ang pagkakakilanlan mo · linisin ang hindi mo ginagamit",
  "mesh.banner.wifi_off":
    "Naka-off ang Wi-Fi · mas mabagal ipadala ang malalaking file",
  "mesh.banner.clock_skew":
    "Mali ang orasan ng teleponong ito · itakda sa awtomatiko ang petsa at oras",
  "mesh.banner.internet_off": "Naka-off ang internet · Bluetooth lang",
  "mesh.banner.relaying":
    "Walang peer sa malapit · nagpapasa sa pamamagitan ng Nostr",
  "mesh.banner.tor": "Naka-on ang Tor · nairuruta ang trapiko sa internet",
  "mesh.banner.tor_starting": "Sinisimulan ang Tor · kumokonekta",
  "mesh.banner.tor_blocked":
    "Hindi nakakonekta ang Tor · gumagana pa rin ang mesh",
  "mesh.banner.gateway":
    "Naka-on ang internet gateway · nagpapasa para sa mga peer sa malapit",
  "mesh.banner.bridge":
    "Naka-on ang mesh bridge · nakaugnay ang pampublikong chat",
  "mesh.banner.background_limits":
    "Maaaring i-pause ng {brand} ang mesh sa background",
  "mesh.banner.action.turn_on": "I-on",
  "mesh.banner.action.allow": "Payagan",
  "mesh.banner.action.resume": "Ipagpatuloy",
  "mesh.banner.action.fix": "Ayusin",
  "mesh.banner.hint.resume": "Muling sinisimulan ang mesh",
  "mesh.banner.hint.enable_bluetooth":
    "Hinihiling sa Android na i-on ang Bluetooth",
  "mesh.banner.hint.app_settings":
    "Binubuksan ang mga pahintulot ng Airhop sa mga setting ng sistema",
  "mesh.banner.hint.battery_settings":
    "Binubuksan ang mga setting ng aktibidad sa background ng teleponong ito",
  "mesh.banner.hint.tor_settings":
    "Binubuksan ang mga setting ng Tor sa Airhop",
  "mesh.banner.hint.enable_location":
    "Humihingi ng access sa lokasyon, o ipinapaliwanag kung paano ito payagan sa Mga Setting",
  "mesh.banner.dismiss": "I-dismiss: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Itinatago ang paalalang ito nang tuluyan",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Naghahanap ng peer sa malapit…",
  "mesh.radar.starting": "Sinisimulan ang mesh…",
  "mesh.radar.no_bluetooth": "Walang Bluetooth sa device na ito",
  "mesh.radar.bluetooth_off": "Naka-off ang Bluetooth · hindi nag-i-scan",
  "mesh.radar.permission_needed": "Kailangan ng pahintulot sa Bluetooth",
  "mesh.radar.blocked": "Naka-block ang Bluetooth",
  "mesh.radar.hint_rings":
    "Lakas ng signal ng BLE ang ipinapakita ng mga singsing, hindi distansya",
  "mesh.radar.hint_checking": "Sinusuri ang Bluetooth at mga pahintulot",
  "mesh.radar.hint_internet": "Naglalakbay pa rin ang mga mensahe sa internet",
  "mesh.radar.hint_turn_on": "I-on ang Bluetooth para makatuklas ng peer",
  "mesh.radar.hint_allow": "Payagan ang Bluetooth para makatuklas ng peer",
  "mesh.radar.hint_allow_settings":
    "Payagan ang Bluetooth sa Mga Setting para makatuklas ng peer",
  "mesh.radar.signal_strong": "Malakas",
  "mesh.radar.signal_medium": "Katamtaman",
  "mesh.radar.signal_weak": "Mahina",
  "mesh.radar.you_center": "Ikaw, sa gitna ng mesh",
  "mesh.radar.sonar_hint":
    "Nagpapatugtog ng sonar sweep. Tuloy-tuloy na ang pag-scan.",
  "mesh.radar.paused": "Naka-pause ang mesh · wala ka rito",
  "mesh.radar.ring_hint":
    "Lakas ng signal ang ipinapakita ng posisyon sa singsing, hindi distansya",
  "mesh.radar.set_online":
    "Itakda ang status mo sa Online sa tab na Ikaw para makatuklas ng peer",
  "mesh.radar.peer_in_range": "{name}, nasa saklaw",
  "mesh.radar.peer_recent": "{name}, kamakailan nakita",
  "mesh.radar.relay_in_range": "{name}, relay node, nasa saklaw",
  "mesh.radar.relay_recent": "{name}, relay node, kamakailan nakita",
  "mesh.radar.peer_hint":
    "Binubuksan ang mga opsyon para mag-mensahe o magbayad sa peer na ito",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Walang peer sa malapit",
  "mesh.peer.none_desc":
    "Lumilitaw dito ang ibang device na may Airhop o bitchat na nasa saklaw ng Bluetooth.",
  "mesh.peer.id_copied": "Nakopya ang peer ID",
  "mesh.peer.copy_id": "Kopyahin ang peer ID",
  "mesh.peer.their_name": "Nagpapakilalang {name}",
  "mesh.peer.in_range": "Nasa saklaw",
  "mesh.peer.relay": "Relay node",
  "mesh.peer.relay_body":
    "Isang radyong iniwang naka-on ng isang tao para palawakin ang mesh. Nagdadala ito ng mga mensaheng hindi nito mabasa. Walang taong mame-mensahe rito.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, relay node",
  "mesh.peer.send_dm": "Magpadala ng direktang mensahe",
  "mesh.peer.message": "Mensahe",
  "mesh.peer.send_sats": "Magpadala ng ecash",
  "mesh.peer.view_peer_online": "Tingnan ang peer na {name}, online",
  "mesh.peer.view_relay_online":
    "Tingnan ang peer na {name}, online, relay node",
  "mesh.peer.last_seen_at": "Huling nakita {ago}",
  "mesh.peer.direct": "Direktang koneksyon",
  "mesh.peer.check_distance": "Suriin ang distansya",
  "mesh.peer.checking": "Sinusuri",
  "mesh.peer.no_reply": "Walang sagot",
  "mesh.peer.no_reply_hint":
    "Maaaring lumipat na sila, o hindi sumasagot ang app nila",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Rehiyon",
  "mesh.level.province": "Lalawigan",
  "mesh.level.city": "Lungsod",
  "mesh.level.neighborhood": "Barangay",
  "mesh.level.block": "Bloke ng lungsod",
  "mesh.level.building": "Gusali",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Nagagastos",
  "wallet.balance.unit_hint": "Nagpapalit sa pagitan ng satoshi at bitcoin",
  "wallet.balance.a11y": "Balanse {value} {unit}",
  "wallet.balance.locked":
    "Naka-lock ang imbakan ng wallet. Nasa naka-encrypt na file ang ecash mo at nasa keychain ng device ang susi nito, at hindi ito nabuksan. I-unlock ang device mo at buksang muli ang Airhop.",
  "wallet.balance.tor_blocked":
    "Naka-on ang Tor, kaya naka-block ang mga hiling sa mint: dadaan sana ang mga ito sa bukas na net at maiuugnay ang IP mo sa ecash mo. Gumagana pa rin ang pagpapadala at pagtanggap sa mesh. Para maabot ang mga mint kahit ganoon, i-on ang {setting} sa Settings.",
  "wallet.balance.offline":
    "Offline. Makakapagbayad ka pa rin sa mga tao sa malapit at makakapagpadala ng token.",
  "wallet.balance.internet_off":
    "Naka-off ang internet, kaya sa malapit lang gumagana ang wallet. I-on ang {setting} sa Settings para maabot ang mga mint.",
  "wallet.balance.unconfirmed_note":
    "{amount} ang hindi pa nakukumpirma sa mint",
  "wallet.balance.reserved_note":
    "{amount} ang nakalaan para sa padalang nasa daan",
  "wallet.balance.other_mint_note": "{amount} sa ibang mint",
  "wallet.balance.test_mint_note":
    "Kasama ang pera-perahan mula sa isang test mint. Hindi ito bitcoin at hindi ito maipapalit sa pera.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Magpadala ng token ng ecash, hindi available sa walang lamang balanse",
  "wallet.action.scan": "I-scan",
  "wallet.action.scan_a11y": "I-scan ang token, invoice o npub",
  "wallet.choose.paste": "Mag-paste ng token",
  "wallet.choose.paste_desc": "Gumagana kahit offline",
  "wallet.choose.scan": "Mag-scan ng QR code",
  "wallet.choose.scan_desc": "Cashu token mula sa kahit anong wallet",
  "wallet.choose.topup": "Mag-top up gamit ang Lightning",
  "wallet.choose.topup_desc":
    "Magbayad ng invoice mula sa kahit anong Lightning wallet",
  "wallet.choose.token": "Gumawa ng token",
  "wallet.choose.token_desc": "Ibahagi o ipakita bilang QR code, kahit offline",
  "wallet.choose.zap": "Mag-zap sa isang contact sa Nostr",
  "wallet.choose.zap_desc": "Sa kanilang npub, sa internet",
  "wallet.choose.invoice": "Magbayad ng invoice ng Lightning",
  "wallet.choose.invoice_desc": "I-withdraw sa kahit anong Lightning wallet",
  "wallet.choose.tor_paused": "Naka-pause habang naka-on ang Tor",
  "wallet.choose.offline": "Kailangan ng internet",
  "wallet.choose.internet_off": "Naka-off ang internet",
  "wallet.choose.needs_mint": "Magdagdag muna ng mint",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Hindi nabuo ang token",
  "wallet.send.unverified_note":
    "Bahagi ng bayad na ito ang ecash na hindi pa kinukumpirma ng minto.",
  "wallet.send.title": "Magpadala ng ecash",
  "wallet.send.amount_in": "Halaga sa {unit}",
  "wallet.send.body":
    "Binuo nang offline mula sa ecash na hawak mo na. Walang tuluyang umaalis sa balanse mo hangga't hindi mo kinukumpirmang naihatid ang token.",
  "wallet.send.fee_note":
    "{spend} {unit} ang aalis sa balanse mo; sinasagot ng dagdag na {fee} ang bayarin sa mint na sila sana ang magbabayad",
  "wallet.send.qr_too_big":
    "Nahahati ang token na ito sa napakaraming barya kaya hindi ito kasya sa QR code. Ibahagi o kopyahin na lang ito, o mag-refresh sa mint para pagsamahin ang mga ito.",
  "wallet.send.bearer_note":
    "Kung sino ang may hawak ng string na ito ang nagmamay-ari ng pera. Nakalaan ang mga barya, hindi nagastos: kung wala itong maabot na tao, mababawi mo ang mga ito sa ilalim ng Aktibidad.",
  "wallet.send.qr_too_big_short":
    "Nahahati ang token na ito sa napakaraming barya kaya hindi ito kasya sa QR code. Ibahagi o kopyahin na lang ito.",
  "wallet.send.scan_note":
    "Ipa-scan ito sa kanila mula sa wallet nila. Mababawi pa rin ito hangga't hindi mo ito minamarkahang natanggap.",
  "wallet.send.mesh_note":
    "Lumalabas ang token bilang naka-encrypt na direktang mensahe sa mesh. Hindi kailangan ng internet.",
  "wallet.send.no_peers_note":
    "Buksan ang tab na Mesh para makahanap ng device sa malapit, o ibahagi ang token sa ibang paraan.",
  "wallet.send.send_to": "Ipadala kay {name}",
  "wallet.send.memo": "Memo (opsyonal, sumasama sa token)",
  "wallet.send.building": "Binubuo…",
  "wallet.send.build": "Bumuo ng token",
  "wallet.send.inexact_body":
    "Hindi kayang gawing eksaktong {amount} {unit} ng mga barya mo nang offline. Ang pinakamaliit na token na kaya mong buuin ay {spend} {unit}, at walang sukli kapag offline: mapupunta sa tatanggap ang dagdag na {extra} {unit}.\n\nKapag nag-refresh sa mint habang online, mahahati ang mga barya mo sa mga denominasyong eksaktong bagay dito.",
  "wallet.send.send_amount": "Magpadala ng {amount}",
  "wallet.send.sent_to": "{amount} {unit} ang naipadala kay {name}",
  "wallet.send.sent_to_body":
    "{route} Mananatili itong mababawi sa ilalim ng Aktibidad hangga't hindi mo kinukumpirmang natanggap nila ito, o hangga't hindi sinasabi ng mint na natubos na ang token.",
  "wallet.send.copy_token": "Kopyahin ang token",
  "wallet.send.share_token": "Ibahagi ang token",
  "wallet.send.open_in_wallet": "Buksan ang token na ito sa ibang wallet",
  "wallet.send.open_in_wallet_short": "Buksan sa wallet",
  "wallet.send.to_peer": "Ipadala ang token sa peer sa malapit",
  "wallet.send.to_peer_short": "Ipadala sa peer",
  "wallet.send.mark_delivered": "Markahang natanggap",
  "wallet.send.they_got_it": "Natanggap nila",
  "wallet.send.keep_pending": "Iwang nakabinbin ang padalang ito",
  "wallet.send.decide_later": "Magpasya mamaya",
  "wallet.send.no_peers": "Walang peer sa saklaw",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Sarili mong bayad ito",
  "wallet.receive.own_payment_body":
    "Nakalaan pa rin ang mga baryang ito para sa padalang hindi mo pa naaayos, kaya walang maaangkin. Gamitin ang Bawiin sa bayad na iyon para maibalik ang mga ito nang tuwiran sa balanse mo.",
  "wallet.receive.already_have": "Nasa wallet mo na",
  "wallet.receive.already_have_body":
    "Nakaimbak na rito ang lahat ng laman ng token na ito, kaya walang naidagdag. Hindi nagbago ang mga balanse.",
  "wallet.receive.claiming": "Hinihintay pa ang mint",
  "wallet.receive.claiming_body":
    "Hindi pa kinukumpirma ng mint ang naunang pag-angkin sa token na ito, kaya walang bagong ipinadala. Awtomatiko itong inaayos ng wallet. Kung hindi ito kailanman tinanggap ng mint, puwede mo itong angkining muli.",
  "wallet.receive.stored_unconfirmed":
    "Nakaimbak mula sa {mint}, pero hindi pa nakukumpirma sa mint ({reason}).",
  "wallet.receive.offline": "offline",
  "wallet.receive.redeemed_here":
    "Natubos sa {mint}. Sa iyo na lang ang ecash na ito: hindi na gumagana ang kopya ng nagpadala.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Natubos sa {mint}. Napatutunayang sa iyo na ito ngayon: hindi na gumagana ang kopya ng token na ito sa nagpadala.",
  "wallet.receive.pending_unconfirmed":
    "Nakaimbak mula sa {mint}, pero hindi pa kinukumpirma ng mint na hindi pa ito nagagastos. Tumutugma ang lagda nito, kaya tunay ang token. Awtomatiko itong kinukumpirma sa mint kapag online ka na.",
  "wallet.receive.dleq_ok":
    "Tumutugma ang lagda ng mint, kaya tunay ang token.",
  "wallet.receive.dleq_warning":
    "Hangga't hindi ito nakukumpirma online, sa prinsipyo ay maaaring nagastos na ito ng nagpadala sa ibang lugar.",
  "wallet.receive.failed": "Hindi natanggap",
  "wallet.receive.title": "Tumanggap ng ecash",
  "wallet.receive.body":
    "Idikit ang isang token ng Cashu. Kapag online, agad itong tinutubos sa mint; kapag offline, iniimbak ito at awtomatikong kinukumpirma sa mint pagbalik mo online.",
  "wallet.receive.scan": "Mag-scan ng QR code ng ecash",
  "wallet.receive.receiving": "Tumatanggap…",
  "wallet.receive.paste": "Idikit mula sa clipboard",
  "wallet.receive.trust_mint_body":
    "Idagdag lang ang {mint} kung pinagkakatiwalaan mo ang nagpapatakbo nito: hawak ng mint ang Bitcoin na sumusuporta sa ecash mo. Kailangan ng internet nang isang beses para maidagdag ito; pagkatapos, matatanggap ang mga token nito kahit offline.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap na natanggap mula kay {from}… at natubos sa wallet mo.",
  "wallet.zap.title": "Mag-zap ng identidad sa Nostr",
  "wallet.zap.not_npub": "hindi npub",
  "wallet.zap.bad_key": "maling susi",
  "wallet.zap.invalid_pubkey": "Hindi wastong pampublikong susi",
  "wallet.zap.invalid_pubkey_body":
    "Maglagay ng npub1… o 64-karakter na hex na pampublikong susi ng Nostr.",
  "wallet.zap.sent": "Naipadala ang nutzap",
  "wallet.zap.body":
    "Kung naglalathala sila ng impormasyong nutzap ng NIP-61, nakakandado ang ecash sa susi nila kaya walang ibang makakagastos nito, at hindi na ito mababawi. Kung hindi, ipinapadala ito bilang tokeng puwedeng bawiin. Sasabihin sa iyo kung alin ang nangyari.",
  "wallet.zap.contact": "I-zap si {name}",
  "wallet.zap.pubkey_placeholder": "npub1… o 64-karakter na hex",
  "wallet.zap.sending": "Ipinapadala…",
  "wallet.nostr.copied_body":
    "Ibigay ito sa isang tao at ma-zap ka nila mula sa Airhop o kahit anong wallet ng Nostr, nang walang Bluetooth.",
  "wallet.nostr.copy_key":
    "Kopyahin ang susi mo sa Nostr para ma-zap ka ng mga tao",
  "wallet.nostr.your_key": "Ang susi mo sa Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Naidagdag ang mint",
  "wallet.mint.add_failed": "Hindi naidagdag ang mint",
  "wallet.mint.added_named": "Naidagdag ang {name}",
  "wallet.mint.added_body":
    "Naglalabas ang {mint} ng {units}. Nakaimbak sa device na ito ang mga susi nito, kaya masusuri na ngayon ang mga token mula rito kahit walang internet.",
  "wallet.mint.remove_plain":
    "Alisin ang {mint} sa wallet mo? Kasama ring mawawala ang mga naka-imbak nitong susi, kaya hindi na masusuri nang offline ang mga token mula rito.",
  "wallet.mint.remove_holdings":
    "May hawak ang {mint} na:\n{holdings}\nKapag inalis ito, mabubura ang lahat ng ito sa device na ito. I-withdraw o ipadala muna ito.",
  "wallet.mint.title": "Mga Mint",
  "wallet.mint.none_desc":
    "Ang mint ang naglalabas at tumutubos ng iyong ecash. Magdagdag ng isa para mag-top up gamit ang Lightning o tumanggap ng mga token nito.",
  "wallet.mint.add": "Magdagdag ng mint",
  "wallet.mint.add_body":
    "Hawak ng mint ang Bitcoin na sumusuporta sa ecash mo, kaya pumili ng isang pagkakatiwalaan mo sa balanseng itinatago mo roon. Sinusuri ang URL bago ito i-save. Magpatakbo ng sarili mo gamit ang Nutshell kung mas gusto mong huwag magtiwala kaninuman.",
  "wallet.mint.consolidate_body":
    "Isang mint lang kailanman ang matutukoy ng isang token, kaya hindi kayang magbayad ng halagang mas malaki kaysa sa hawak ng pinakamalaki nito ang balanseng nakakalat sa ilang mint. Kayang ilipat ito ng Airhop: babayaran ng bawat ibang mint ang isang invoice ng Lightning na inilabas ng napili mo. May maliit na bayarin sa pagruruta at kailangan ng internet.",
  "wallet.mint.add_short": "Magdagdag ng mint",
  "wallet.mint.checking": "Sinusuri…",
  "wallet.mint.remove_with_balance": "Alisin ang mint na may balanse?",
  "wallet.mint.remove": "Alisin ang mint",
  "wallet.mint.delete_anyway": "Burahin pa rin",
  "wallet.mint.consolidate": "Ilipat ang lahat ng balanse sa isang mint",
  "wallet.mint.confirm_with": "Suriin ang balanse sa {mint}",
  "wallet.mint.available_amount": "{amount} {unit} ang available",
  "wallet.mint.move_everything_to": "Ilipat ang lahat sa {mint}",
  "wallet.mint.consolidate_title": "Ilipat sa isang mint",
  "wallet.mint.moving": "Inililipat…",
  "wallet.mint.move": "Ilipat",
  "wallet.mint.moved": "Nailipat",
  "wallet.mint.moved_body":
    "Nasa {mint} na ngayon ang {amount} {unit}, pagkatapos ng {fees} {unit} na bayarin sa pagruruta ng Lightning.",
  "wallet.mint.nothing_moved": "Walang nailipat",
  "wallet.mint.move_pending": "Papunta na",
  "wallet.mint.deposit_pending":
    "Umalis na ang {amount} {unit} sa {mint} at papunta na sa {target}. Darating ito kapag nakuha na ang paglilipat, at patuloy na sumusubok ang wallet.",
  "wallet.mint.destination": "· patutunguhan",
  "wallet.mint.will_move": "· ililipat",
  "wallet.mint.issued_by": "Inilabas ng",
  "wallet.mint.test_badge": "Test",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Pagdagdag sa wallet ng Airhop",
  "wallet.ln.invoice_failed": "Hindi nagawa ang invoice",
  "wallet.ln.price_failed": "Hindi napresyuhan ang invoice na ito",
  "wallet.ln.paid": "Bayad na",
  "wallet.ln.deposit_credited":
    "Nabayaran ang invoice at naglabas ang {mint} ng {amount} {unit}. Kumpirmado ang balanseng ito: puwede mo na itong gastusin agad nang offline.",
  "wallet.ln.withdrawn":
    "{amount} {unit} ang nabayaran sa Lightning. Naningil ang mint ng {fee} {unit} na bayarin sa pagruruta.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} ang nabayaran sa Lightning. Naningil ang mint ng {fee} {unit} na bayarin sa pagruruta, at ibinalik ang {change} {unit} ng reserba sa balanse mo.",
  "wallet.ln.payment_failed": "Nabigo ang bayad",
  "wallet.ln.deposit_body":
    "Bibigyan ka ng mint ng invoice. Bayaran ito mula sa kahit anong wallet ng Lightning at babalik ang mga sat bilang ecash na kaya mong gastusin nang offline.",
  "wallet.ln.pay_invoice_for":
    "Bayaran ang invoice na ito para sa {amount} {unit}. Binabantayan ng wallet ang bayad at kusa nitong ilalabas ang ecash mo.",
  "wallet.ln.expired_body":
    "Nag-expire ang invoice na ito. Kung nabayaran mo na ito, kusang naikakredito ang balanse.",
  "wallet.ln.waiting_expires":
    "Naghihintay ng bayad · mag-e-expire sa loob ng {countdown}",
  "wallet.ln.withdraw_body":
    "Idikit ang isang invoice na bolt11 at babayaran ito ng mint mula sa ecash mo. Sasabihin muna sa iyo ang reserba sa pagruruta; babalik sa balanse mo ang hindi nagamit ng pagruruta.",
  "wallet.ln.up_to": "hanggang {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Magbayad ng {amount} {unit}",
  "wallet.ln.deposit_title": "Mag-top up gamit ang Lightning",
  "wallet.ln.amount_placeholder": "Halaga sa sat",
  "wallet.ln.requesting": "Humihiling…",
  "wallet.ln.get_invoice": "Kumuha ng invoice",
  "wallet.ln.copy_invoice": "Kopyahin ang invoice",
  "wallet.ln.open_wallet": "Buksan sa isang wallet ng Lightning",
  "wallet.ln.open_wallet_short": "Buksan sa wallet",
  "wallet.ln.waiting": "Naghihintay ng bayad…",
  "wallet.ln.new_invoice": "Gumawa ng bagong invoice",
  "wallet.ln.new_invoice_short": "Bagong invoice",
  "wallet.ln.withdraw_title": "Mag-withdraw sa Lightning",
  "wallet.ln.scan_invoice": "Mag-scan ng QR code ng invoice ng Lightning",
  "wallet.ln.paid_from": "Binayaran mula sa",
  "wallet.ln.invoice": "Invoice",
  "wallet.ln.routing_reserve": "Reserba sa pagruruta",
  "wallet.ln.reserved": "Nakalaan mula sa balanse",
  "wallet.ln.paying": "Nagbabayad…",
  "wallet.ln.get_quote": "Kumuha ng quote",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Hindi naitakda ang backup",
  "wallet.backup.on": "Naka-on ang backup",
  "wallet.backup.on_body":
    "Maibabalik na ngayon ang balanse mo mula sa labindalawang salitang iyon.\n\nNananatiling labas sa parirala ang anumang ibinigay sa iyo ng iba hangga't hindi ka nagre-refresh sa mint, at kailangan ng listahan mo ng mga mint para sa pagbawi, kaya panatilihin itong nakasulat sa tabi ng mga salita.",
  "wallet.backup.no_phrase": "Walang nakaimbak na parirala",
  "wallet.backup.no_phrase_body":
    "Hindi nabasa ang parirala sa pagbawi mula sa keychain ng device. I-unlock ang device at subukan ulit.",
  "wallet.backup.replace_title": "Palitan ang kasalukuyan mong parirala?",
  "wallet.backup.replace_body":
    "May parirala ka na sa pagbawi. Kapag nagbalik ka ng iba, mapapalitan ito. Mananatiling nagagastos sa device na ito ang mga baryang sakop na ng lumang parirala, pero titigil silang maibalik, kaya tiyaking nakasulat na ang lumang mga salita bago ka magpatuloy.",
  "wallet.backup.replace": "Palitan",
  "wallet.backup.replace_unseen_body":
    "May parirala sa pagbawi na ang wallet na ito, ginawa para sa iyo noong i-set up ito, at doon ginawa ang iyong mga barya. Ang pagbabalik ng ibang parirala ay tuluyang papalit dito. Magagastos pa rin ang mga barya sa device na ito at lilipat sa bagong parirala sa susunod na i-refresh ang bawat mint.",
  "wallet.backup.invalid_phrase": "Hindi wasto ang pariralang iyon",
  "wallet.backup.invalid_phrase_body":
    "May nakapaloob na checksum ang parirala at hindi ito pumapasa. Maghanap ng maling pagkakatipa, nawawala o napagpalit na salita.",
  "wallet.backup.not_bip39":
    "Hindi ito mga salitang BIP-39: {words}. Suriin ang baybay.",
  "wallet.backup.add_mint_first": "Magdagdag muna ng mint",
  "wallet.backup.add_mint_first_body":
    "Gumagana ang pagbawi sa pamamagitan ng pagtatanong sa isang mint kung aling mga barya ang nilagdaan nito para sa iyo, kaya kailangan nitong malaman kung aling mint ang tatanungin. Idagdag ang mga mint na ginagamit mo, tapos magbalik.",
  "wallet.backup.restore_failed": "Nabigo ang pagbabalik",
  "wallet.backup.phrase": "Parirala sa pagbawi",
  "wallet.backup.auth_prompt":
    "Kumpirmahing ikaw ito para ipakita ang parirala sa pagbawi mo",
  "wallet.backup.state_unconfirmed":
    "Naka-on ang backup pero hindi pa nakumpirma",
  "wallet.backup.state_off": "Naka-off ang backup",
  "wallet.backup.badge_on": "Naka-on",
  "wallet.backup.badge_unconfirmed": "Hindi pa nakumpirma",
  "wallet.backup.badge_off": "Naka-off",
  "wallet.backup.view": "Tingnan ang parirala sa pagbawi",
  "wallet.backup.setup": "Magtakda ng parirala sa pagbawi",
  "wallet.backup.view_short": "Tingnan ang parirala",
  "wallet.backup.setup_short": "Itakda",
  "wallet.backup.restore":
    "Ibalik ang isang wallet mula sa parirala sa pagbawi",
  "wallet.backup.restore_short": "Ibalik",
  "wallet.backup.setup_title": "Magtakda ng parirala sa pagbawi",
  "wallet.backup.on_body_short":
    "Maibabalik ang balanse mo sa bagong device mula sa labindalawang salita mo.",
  "wallet.backup.unconfirmed_body":
    "Hindi mo pa kailanman kinumpirma ang nakasulat na kopya. Sa ngayon, nasa teleponong ito lang ang mga salita, at iyon mismo ang dapat malampasan ng isang backup. Tingnan ang parirala at isulat ito.",
  "wallet.backup.not_covered":
    "Hindi pa sakop ang {amount}. Dala ng mga baryang ibinigay sa iyo ang mga lihim ng nagpadala ng mga ito, kaya napapasok lang sila sa ilalim ng parirala mo kapag naipagpalit na. Mag-refresh ng isang mint para masiguro ang mga ito.",
  "wallet.backup.off_body":
    "Sa teleponong ito lang umiiral ang ecash mo. Kapag nawala mo ito, walang makakabawi ng pera, pati ikaw. Ang parirala sa pagbawi ay labindalawang salitang kayang muling buuin ang balanse mo kahit saan.",
  "wallet.backup.about_to_see":
    "Makakakita ka ng labindalawang salita. Sila ang pera.",
  "wallet.backup.exact_order":
    "Labindalawang salita, sa eksaktong pagkakasunod-sunod na ito. Ang may hawak ng mga ito ay may hawak ng balanse mo.",
  "wallet.backup.verify_body":
    "Mas masahol pa sa walang parirala ang isang pariralang walang sumulat, dahil mukha itong lambat pangkaligtasan na wala naman talaga. Dalawang salita para kumpirmahin.",
  "wallet.backup.verify_mismatch":
    "Hindi iyon tugma. Suriin ang nakasulat mong kopya.",
  "wallet.backup.restore_body":
    "Ilagay ang labindalawang salita. Muling kinukuha ng Airhop ang mga barya mo at tinatanong ang bawat mint kung alin sa mga ito ang nilagdaan nito, kaya bumabalik ang balanse mula sa talaang itinatago ng mint.",
  "wallet.backup.warn_secret":
    "Sinumang makabasa ng mga ito ay makakakuha ng balanse mo. Huwag mo itong i-screenshot at huwag itong itago sa teleponong ito.",
  "wallet.backup.warn_paper":
    "Isulat ang mga ito sa papel at itago sa ligtas na lugar. Hindi na ito maipapakita sa iyo ng Airhop kapag wala na ang telepono.",
  "wallet.backup.warn_scope":
    "Ang ecash mo lang ang muli nitong bubuuin. Hindi sakop ang pagkakakilanlan, mga chat at contact mo.",
  "wallet.backup.warn_mints":
    "Kailangang tanungin ng pagbawi ang isang mint kung aling mga barya ang nilagdaan nito, kaya isulat ang listahan mo ng mga mint sa tabi ng mga salita.",
  "wallet.backup.preparing": "Naghahanda…",
  "wallet.backup.show_phrase": "Ipakita ang parirala ko",
  "wallet.backup.your_phrase": "Ang parirala mo sa pagbawi",
  "wallet.backup.write_down": "Isulat ang mga ito",
  "wallet.backup.copy_phrase": "Kopyahin ang parirala sa pagbawi sa clipboard",
  "wallet.backup.copy_clipboard": "Kopyahin sa clipboard",
  "wallet.backup.written_down": "Naisulat ko na ang mga ito",
  "wallet.backup.check_copy": "Suriin ang kopya mo",
  "wallet.backup.confirm": "Kumpirmahin",
  "wallet.backup.restore_title": "Magbalik mula sa isang parirala",
  "wallet.backup.phrase_placeholder":
    "labindalawang salita, pinaghihiwalay ng espasyo",
  "wallet.backup.no_mints_yet":
    "Wala pang naidagdag na mint. Kailangang tanungin ng pagbawi ang isang tiyak na mint, kaya idagdag muna ang mga ginagamit mo.",
  "wallet.backup.scanning": "Sinasala…",
  "wallet.backup.restore_progress": "{mint} · keyset {step} sa {total}",
  "wallet.backup.will_scan":
    "Sasalain: {mints}. Hindi kailanman tinatanong ang mintong hindi mo naidagdag, kaya nananatiling hindi nakikita ang balanse roon.",
  "wallet.backup.word_n": "Salitang {position}",
  "wallet.backup.unreachable_mints":
    "Hindi naabot: {mints}. Nariyan pa rin ang anumang balanse roon. Subukan ulit kapag mas maganda ang koneksyon mo.",
  "wallet.backup.nothing_recovered":
    "Walang nabawi mula sa mga mint na sinala.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Markahang natanggap?",
  "wallet.delivered.body":
    "Tuluyan nitong pinapakawalan ang {amount} {unit}. Kung hindi naman talaga ito dumating, hindi mo na ito mababawi.",
  "wallet.delivered.body_generic":
    "Tuluyan nitong pinapakawalan ang nakalaang halaga. Kung hindi naman talaga ito dumating, hindi mo na ito mababawi.",
  "wallet.delivered.cancel": "Hindi pa",
  "wallet.delivered.confirm": "Natanggap nila",
  "wallet.reclaim.title": "Bawiin ang token na ito?",
  "wallet.reclaim.body":
    "Babalik sa balanse mo ang {amount} {unit}, at hihinto sa paggana ang token na ibinigay mo sa oras na maabot ang mint. Kung tubusin nila ito bago noon, sa kanila na iyon.",
  "wallet.reclaim.keep": "Iwang nakabinbin",
  "wallet.reclaim.confirm": "Bawiin",
  "wallet.reclaim.claimed_title": "Natubos na nila ito",
  "wallet.reclaim.claimed_body":
    "Sabi ng mint, natubos na ang token na ito, kaya nakarating sa kanila ang {amount} {unit} at walang bumalik sa balanse mo.",
  "wallet.copied.token_body":
    "Nasa clipboard mo ang token. Nananatili itong nakalaan dito hangga't hindi mo ito minamarkahang natanggap, kaya puwede mo itong idikit ulit kung mabigo ang unang subok.",
  "wallet.copied.refused_token_body":
    "Nasa clipboard mo ang token. Hindi na ito binibilang ng wallet na ito, kaya puwede mo itong ibalik sa nagpadala.",
  "wallet.copied.phrase_body":
    "Idikit ito sa isang password manager, tapos linisin ang clipboard mo. Nababasa ng ibang app ang clipboard, at sa ilang setup ay nagsi-sync ito sa iba mong device.",
  "wallet.refresh.failed": "Nabigo ang pag-refresh",
  "wallet.refresh.partly": "Bahagyang na-refresh",
  "wallet.refresh.done": "Na-refresh",
  "wallet.refresh.unreachable":
    "Hindi naabot ang {mints}. Napapanahon na ang lahat ng iba pa.",
  "wallet.refresh.swapped":
    "Nakumpirma ang {amount} {unit} at naipagpalit sa sariwang ecash.",
  "wallet.refresh.secured":
    "Sakop na ngayon ng parirala mo sa pagbawi ang {amount} {unit}.",
  "wallet.refresh.refused":
    "Tinanggihan ng mint ang {amount} {unit} at inalis ito sa balanse mo. Nasa Aktibidad pa rin ang token.",
  "wallet.refresh.still_unconfirmed":
    "Naghihintay pa sa mint ang {amount} {unit} at makukumpirma ito mamaya.",
  "wallet.refresh.all_confirmed": "Nakumpirma na sa mint ang lahat ng narito.",
  "wallet.pending.reserved_desc":
    "Nabuo at nakalaan, hindi pa nakukumpirma ang paghahatid. Hawak ang mga barya sa labas ng balanse mo para hindi ito magastos nang dalawang beses.",
  "wallet.pending.locked_desc":
    "Nakakandado na sa susi ng tatanggap, kaya sila lang ang makakagastos nito. Hindi pa lang ito nakakarating sa kanila. Ibahagi ang token para tapusin ito.",
  "wallet.pending.show_qr": "Ipakita ang token na ito bilang QR code",
  "wallet.pending.copy_again": "Kopyahin ulit ang token",
  "wallet.pending.share_again": "Ibahagi ulit ang token",
  "wallet.pending.mark_delivered": "Markahang natanggap",
  "wallet.pending.delivered": "Natanggap",
  "wallet.pending.reclaim_into":
    "Bawiin ang token na ito pabalik sa balanse mo",
  "wallet.activity.title": "Aktibidad",
  "wallet.activity.none": "Wala pa",
  "wallet.activity.none_hint":
    "Bago sa ecash? I-tap ang {help} sa itaas para makita kung paano ito gumagana.",
  "wallet.activity.show_fewer": "Magpakita ng mas kaunting bayad",
  "wallet.activity.show_less": "Magpakita ng mas kaunti",
  "wallet.activity.received_unconfirmed": "Natanggap, hindi pa nakumpirma",
  "wallet.activity.received": "Natanggap",
  "wallet.activity.receive_failed": "Nabigo ang pagtanggap",
  "wallet.activity.reclaimed": "Nabawi",
  "wallet.activity.send_failed": "Nabigo ang pagpapadala",
  "wallet.activity.sent": "Naipadala",
  "wallet.activity.status_pending": "nakabinbin",
  "wallet.activity.status_failed": "nabigo",
  "wallet.activity.status_reclaimed": "nabawi",
  "wallet.activity.status_expired": "nag-expire",
  "wallet.activity.ln_deposit": "Top-up gamit ang Lightning",
  "wallet.activity.ln_withdrawal": "Withdrawal sa Lightning",
  "wallet.activity.nutzap_received": "Natanggap na nutzap",
  "wallet.activity.nutzap_claiming": "Nutzap, inaangkin",
  "wallet.activity.spent_removed": "Inalis ang mga nagastos na barya",
  "wallet.activity.refreshed": "Nasuri sa mint",
  "wallet.activity.refreshing": "Sinusuri sa mint",
  "wallet.activity.copy_refused": "Kopyahin ang tinanggihang token",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Offline ang mesh",
  "wallet.mesh_offline_body":
    "Hindi tumatakbo ang serbisyo ng mesh, kaya walang mapagbibigyan ng token. Mananatili itong nakalaan sa ilalim ng Aktibidad.",
  "wallet.xfer.route_mesh":
    "Direktang ibinigay sa device nila sa pamamagitan ng mesh.",
  "wallet.xfer.route_nostr":
    "Wala sila sa saklaw ng Bluetooth, kaya dumaan ito sa internet.",
  "wallet.xfer.route_courier":
    "Walang ruta papunta sa kanila ngayon. Dadalhin ito ng ibang device at ihahatid kapag may nakarating sa kanila.",
  "wallet.xfer.route_queued":
    "Hindi pa sila naaabot. Nakapila ito at aalis kapag naabot na sila.",
  "wallet.xfer.route_too_large_airhop":
    "Masyadong malaki para dumaan sa internet o dalhin ng ibang device. Ipapadala ito sa Bluetooth kapag nakabalik na sila sa saklaw, o ibahagi ang token mula sa Aktibidad para mabayaran sila ngayon.",
  "wallet.xfer.route_too_large":
    "Masyadong malaki para sa anumang ruta papunta sa kanila: ang token na ganito kalaki ay umaabot lang sa teleponong may Airhop sa pamamagitan ng Bluetooth. Ibahagi ito mula sa Aktibidad para mabayaran sila.",
  "wallet.xfer.mesh_offline_body":
    "Hindi tumatakbo ang serbisyo ng mesh, kaya walang paraan para ipasa ang token. Walang naibawas.",
  "wallet.xfer.could_not_send": "Hindi naipadala",
  "wallet.xfer.inexact_body":
    "Hindi kayang gawing eksaktong {amount} {unit} ng mga barya mo nang offline. Ang pinakamaliit na token na kaya mong buuin ay {spend} {unit}, at mapupunta sa kanila ang dagdag na {extra} {unit} nang walang paraan para mabawi ito.\n\nKapag nag-refresh sa mint habang online, nahahati ang mga barya mo sa mga denominasyong eksaktong bagay dito.",
  "wallet.xfer.send_amount": "Magpadala ng {amount}",
  "wallet.xfer.mesh_offline": "Offline ang mesh",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Nakakandado sa susi nila at nailathala sa Nostr. Sa kanila na ito, online man sila o hindi.",
  "wallet.pay.rail_nutzap_dm":
    "Nakakandado sa susi nila. Ayaw itong tanggapin ng relay, kaya napunta ito sa kanila bilang mensahe.",
  "wallet.pay.rail_nutzap_undelivered":
    "Nakakandado sa susi nila, pero wala pang nakakapagdala nito. Nakapila ito, at nasa ilalim ng Aktibidad ang token.",
  "wallet.pay.final":
    "Hindi mababawi ang mga nakakandadong bayad: susi lang nila ang makakagastos ng mga baryang ito ngayon.",
  "wallet.pay.reclaimable":
    "Mananatili itong mababawi mula sa Aktibidad hangga't hindi mo kinukumpirmang dumating ito.",
  "wallet.pay.why_no_relay":
    "Ipinadala sa ganitong paraan dahil walang koneksyon sa relay.",
  "wallet.pay.why_no_shared_mint":
    "Ipinadala sa ganitong paraan dahil wala kang sapat na balanse sa alinmang mint na tinatanggap nila.",
  "wallet.pay.why_no_nutzap_info":
    "Ipinadala sa ganitong paraan dahil hindi naglathala ang tatanggap ng impormasyong nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} kay {name}",
  "wallet.pay.thread_receipt":
    "Nagpadala ka ng {amount} {unit}, nakakandado sa susi nila.",
  "wallet.pay.title": "Magpadala ng ecash",
  "wallet.pay.to": "Kay {name}",
  "wallet.pay.amount": "Halaga sa sat",
  "wallet.pay.memo": "Memo (opsyonal, pampubliko)",
  "wallet.pay.send": "Ipadala",
  "wallet.pay.sending": "Ipinapadala…",
  "wallet.pay.action": "Magpadala ng ecash",
  "wallet.pay.confirm_title": "Ipadala ang {amount} {unit} kay {name}?",
  "wallet.pay.confirm_final":
    "Nakakandado ito sa kanilang susi. Kapag naipadala, hindi na ito mababawi.",
  "wallet.pay.confirm_reclaimable":
    "Mababawi mo ito mula sa Aktibidad hangga't hindi pa nila ito kinukuha.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Pag-access sa camera",
  "wallet.scan.camera_purpose": "mag-scan ng QR code ng ecash",
  "wallet.scan.photo_label": "Pag-access sa larawan",
  "wallet.scan.photo_purpose": "magbasa ng QR ng ecash mula sa isang imahe",
  "wallet.scan.no_token": "Walang natagpuang token ng ecash sa imaheng iyon.",
  "wallet.scan.no_invoice":
    "Walang natagpuang invoice ng Lightning sa imaheng iyon.",
  "wallet.scan.unreadable": "Hindi nabasa ang imaheng iyon.",
  "wallet.scan.camera_failed":
    "Hindi nasimulan ang camera. Isara ang ibang app ng camera at subukan ulit.",
  "wallet.scan.close": "Isara ang scanner",
  "wallet.scan.on_device":
    "Binabasa ito sa device na ito; walang ipinapadala kahit saan.",
  "wallet.scan.aim_token": "Itutok sa isang QR code ng ecash.",
  "wallet.scan.aim_invoice": "Itutok sa isang QR code ng invoice ng Lightning.",
  "wallet.scan.title_token": "Mag-scan ng ecash",
  "wallet.scan.title_invoice": "Mag-scan ng invoice",
  "wallet.scan.title_any": "Mag-scan ng QR code",
  "wallet.scan.aim_any": "Itutok sa QR code ng token, invoice o npub.",
  "wallet.scan.no_any":
    "Walang natagpuang token, invoice o npub sa imaheng iyon.",
  "wallet.scan.not_usable":
    "Hindi magagamit ng Airhop dito ang QR code na ito.",
  "wallet.scan.use_camera_a11y": "Mag-scan gamit ang camera",
  "wallet.scan.use_camera": "Gamitin ang camera",
  "wallet.scan.pick_image_a11y":
    "Magbasa ng QR code mula sa naka-save na imahe",
  "wallet.scan.pick_image": "Pumili mula sa mga larawan",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Ano ang Cashu?",
  "wallet.explain.intro":
    "Ang Cashu ay ecash para sa Bitcoin. Ang isang token ay isang string na may halagang pera para sa sinumang may hawak nito, bulag na nilagdaan ng isang mint kaya hindi masasabi ng mint kung sino ang gumastos ng ano. Walang account, walang login. Hindi kailanman hawak ng Airhop ang pera mo: nasa teleponong ito ang mga barya mo, at ang mga mint na pinili mo ang naglalabas ng mga ito.",
  "wallet.explain.send": "Ipadala",
  "wallet.explain.send_desc":
    "Ginagawang token ang isang halaga na kaya mong ibigay sa peer sa malapit sa Bluetooth, o ibahagi bilang teksto. Gumagana nang walang internet. Nananatiling nakalaan ang mga barya hangga't hindi mo kinukumpirmang dumating ito.",
  "wallet.explain.receive": "Tumanggap",
  "wallet.explain.receive_desc":
    "Idikit ang isang token para maidagdag ito. Kapag online, agad itong ipinagpapalit sa mint, na nagpapatunay na sa iyo ito. Kapag offline, iniimbak ito nang hindi pa nakukumpirma at awtomatikong kinukumpirma sa mint pagbalik mo online.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Nagbabayad sa isang identidad sa Nostr. Kung naglalathala sila ng impormasyong nutzap ng NIP-61, nakakandado ang ecash sa susi nila kaya sila lang ang makakagastos nito. Kung hindi, babalik ito sa naka-encrypt na direktang mensahe. Kailangan ng internet.",
  "wallet.explain.add_mint": "Magdagdag ng mint",
  "wallet.explain.add_mint_desc":
    "Sine-save ang mintong naglalabas at tumutubos ng ecash mo, at itinatago ang mga pampublikong susi nito para masuri nang offline ang mga token mula rito. Pumili ng mintong pagkakatiwalaan mo sa balanseng itinatago mo roon.",
  "wallet.explain.phrase": "Parirala sa pagbawi",
  "wallet.explain.phrase_desc":
    "Nagmumula ang mga barya mo sa labindalawang salitang ginagawa ng wallet sa simula, kaya kayang muling buuin ng bagong telepono ang balanse sa pamamagitan ng pagtatanong sa mga mint mo kung aling mga barya ang nilagdaan nila. Hangga't hindi mo tinitingnan at isinusulat ang mga ito, sa teleponong ito lang sila umiiral.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Naka-lock ang wallet",
  "wallet.err.mint_unreachable": "Hindi maabot ang mint",
  "wallet.err.tor_blocked": "Naka-block habang naka-on ang Tor",
  "wallet.err.insufficient": "Kulang ang balanse",
  "wallet.err.exact_amount": "Hindi kayang ipadala ang eksaktong halagang iyon",
  "wallet.err.no_mint": "Walang mint",
  "wallet.err.mint_unsupported": "Hindi kaya iyon ng mint",
  "wallet.err.mint_refused": "Tumanggi ang mint",
  "wallet.err.unreadable": "Hindi mabasang token",
  "wallet.err.rejected": "Tinanggihan ang token",
  "wallet.err.already_spent": "Nagastos na",
  "wallet.err.change_pending": "Bayad na, nakabinbin ang sukli",
  "wallet.svc.mint_unreachable": "Hindi naabot ang mint.",
  "wallet.svc.mint_http_error": "Sumagot ang mint ng error (HTTP {status}).",
  "wallet.svc.tor_ios": "Hindi dumadaan sa Tor ang mga hiling sa mint sa iOS.",
  "wallet.svc.tor_ios_body":
    "Nostr lang ang sakop ng Tor sa iOS, kaya mararating ng hiling na ito ang mint sa bukas na net at maiuugnay ang IP mo sa ecash na ito. I-on ang {setting} sa Settings, o i-off muna ang Tor. Gumagana pa rin ang pagpapadala at pagtanggap ng ecash sa mesh.",
  "wallet.svc.internet_off":
    "Naka-off ang internet, kaya hindi maabot ang mint.",
  "wallet.svc.internet_off_body":
    "I-on ang {setting} sa Settings. Gumagana pa rin ang pagpapadala at pagtanggap ng ecash sa malapit.",
  "wallet.svc.keys_uncached":
    "Hindi nakaimbak sa device na ito ang mga susi ng mint na ito.",
  "wallet.svc.keys_uncached_body":
    "Buksan ang wallet nang isang beses habang online para makuha ang mga ito.",
  "wallet.svc.phrase_invalid": "Hindi wasto ang pariralang iyon sa pagbawi.",
  "wallet.svc.phrase_invalid_body":
    "Maghanap ng maling pagkakatipa o nawawalang salita. May nakapaloob na checksum ang parirala, kaya isang maling salita lang ay nagpapawalang-bisa sa buong bagay.",
  "wallet.svc.phrase_unreadable":
    "Hindi mabasa sa teleponong ito ang parirala mo sa pagbawi.",
  "wallet.svc.phrase_unreadable_body":
    "Walang binago at walang ginawang bagong parirala. Subukan ulit kapag naka-unlock na ang telepono. Gumagana pa rin ang ecash mo samantala.",
  "wallet.svc.need_mint": "Magdagdag muna ng kahit isang mint.",
  "wallet.svc.need_mint_body":
    "Gumagana ang pagbawi sa pamamagitan ng pagtatanong sa isang mint kung aling mga barya ang nilagdaan nito para sa iyo, kaya kailangan nitong malaman kung aling mint ang tatanungin.",
  "wallet.svc.restored": "Naibalik mula sa parirala sa pagbawi",
  "wallet.svc.storage_locked": "Naka-lock ang imbakan ng wallet.",
  "wallet.svc.storage_locked_body":
    "Itinatago ng Airhop ang ecash mo sa naka-encrypt na file at nasa keychain ng device ang susi nito. I-unlock ang device at buksang muli ang app.",
  "wallet.svc.bad_url": "Hindi iyon wastong URL.",
  "wallet.svc.needs_https":
    "Kailangang magsimula sa https:// ang URL ng isang mint.",
  "wallet.svc.refuse_http": "Tumatangging gumamit ng mint sa payak na http.",
  "wallet.svc.refuse_http_body":
    "Kayang basahin o baguhin ng sinumang nasa daanan ng network ang ecash mo. Gumamit ng mint na may https://.",
  "wallet.svc.mint_not_saved": "Hindi na-save ang mint.",
  "wallet.svc.unreadable_token": "Hindi iyon nababasang token ng Cashu.",
  "wallet.svc.unreadable_token_body":
    "Nagsisimula ang mga token sa cashuA o cashuB. Tiyaking walang naputol nang kopyahin ito.",
  "wallet.svc.keyset_unknown":
    "Gumagamit ang token na ito ng mga bagong susi mula sa mint nito.",
  "wallet.svc.keyset_unknown_body":
    "Hindi maabot ang mint ngayon para kunin ang mga ito. Walang nawala: tanggapin itong muli kapag online ka na.",
  "wallet.svc.keyset_rotated": "Kapapalit lang ng mint ng mga susi nito.",
  "wallet.svc.keyset_rotated_body":
    "Tinanggihan nito ang kahilingan bago may gumalaw, kaya hindi nagbago ang balanse mo. Subukan ulit pagkalipas ng isang minuto.",
  "wallet.svc.wrong_mint":
    "Hindi nilagdaan ng mintong tinutukoy nito ang token na ito.",
  "wallet.svc.wrong_mint_body":
    "Hindi tumutugma sa mga susi ng mint ang lagda ng kahit isang barya. Walang naidagdag.",
  "wallet.svc.unit_mismatch":
    "Wala sa currency na tinutukoy ng token na ito ang mga barya nito.",
  "wallet.svc.unit_mismatch_body":
    "May label itong {label}, pero ang ilan sa mga barya nito ay inilabas sa {actual}. Humingi ng bagong token sa nagpadala. Walang naidagdag.",
  "wallet.svc.locked_other":
    "Nakakandado sa wallet ng iba ang mga baryang ito.",
  "wallet.svc.locked_other_body":
    "Ang taong pinagkandaduhan lang ng mga ito ang makakaangkin sa mga ito. Walang naidagdag.",
  "wallet.svc.coins_refused":
    "Tinanggihan ng mint ang mga baryang ito, kaya hindi na binibilang ang mga ito. Nakatago rito ang token kung gusto mo itong ibalik.",
  "wallet.svc.coins_unredeemable":
    "Hindi matutubos sa mint na ito ang mga baryang ito, kaya hindi na binibilang ang mga ito. Nakatago rito ang token kung gusto mo itong ibalik.",
  "wallet.svc.reclaim_refused":
    "Hindi tinanggap pabalik ng mint ang mga barya mula sa padalang ito, kaya hindi na binibilang ang mga ito. Nakatago rito ang token nila para makopya mo.",
  "wallet.svc.locked_ours_offline":
    "Nakakandado sa wallet mo ang bayad na ito.",
  "wallet.svc.locked_ours_offline_body":
    "Angkinin ito kapag online ka na. Walang ibang makakakuha nito samantala.",
  "wallet.svc.offline_cap":
    "Kapag offline, hanggang {limit} lang ang hindi pa kumpirmadong ecash bawat minto.",
  "wallet.svc.offline_unchecked": "Hindi masusuri offline ang ecash na ito.",
  "wallet.svc.claim_online_body":
    "Angkinin ito kapag online ka na at kaya na itong kumpirmahin ng minto.",
  "wallet.svc.already_spent": "Nagastos na ang ecash na ito.",
  "wallet.svc.already_spent_body":
    "Ang nagpadala ng token na ito ang unang tumubos nito, o ipinadala rin ang parehong token sa iba.",
  "wallet.svc.amount_positive": "Maglagay ng halagang mas malaki sa zero.",
  "wallet.svc.coins_raced":
    "Kagagamit lang ng ibang bayad sa mga baryang iyon.",
  "wallet.svc.coins_raced_body":
    "Walang naibawas. Subukan ulit at pipili ang wallet ng ibang set.",
  "wallet.svc.no_ecash": "Wala pang ecash.",
  "wallet.svc.no_ecash_body":
    "Magdagdag ng mint at mag-top up gamit ang Lightning, o tumanggap ng token mula sa isang tao.",
  "wallet.svc.split_across_mints":
    "Nahahati sa iba't ibang mint ang balanse mo.",
  "wallet.svc.mint_says_spent":
    "Iniulat ng mint na nagastos na ang ecash na ito.",
  "wallet.svc.issue_against_invoice":
    "maglabas ng ecash laban sa isang invoice ng Lightning",
  "wallet.svc.pay_invoice": "magbayad ng isang invoice ng Lightning",
  "wallet.svc.unknown_deposit": "Hindi kilalang top-up.",
  "wallet.svc.invoice_expired_before":
    "Nag-expire ang invoice bago ito nabayaran.",
  "wallet.svc.invoice_expired": "Nag-expire ang invoice na iyon.",
  "wallet.svc.invoice_unpaid": "Hindi pa nababayaran ang invoice.",
  "wallet.svc.payment_unknown_after":
    "{reason} Hindi alam ang status ng bayad; susuriin ulit sa susunod na pag-refresh.",
  "wallet.svc.melt_change_pending": "Nabayaran ang invoice mo.",
  "wallet.svc.melt_change_pending_body":
    "Hindi pa ibinabalik ng mint ang hindi nagamit na bayarin sa pagruruta. Kusa itong nakukuha sa susunod na pag-refresh, at walang nawawala samantala.",
  "wallet.svc.mint_did_not_pay":
    "Hindi binayaran ng mint ang invoice na ito. Hindi nagbago ang balanse mo.",
  "wallet.svc.not_an_invoice": "Hindi iyon invoice ng Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Idikit ang isang invoice na bolt11 na nagsisimula sa lnbc.",
  "wallet.svc.insufficient_for_invoice":
    "Kulang ang balanse para sa invoice na ito.",
  "wallet.svc.coins_raced_invoice_body":
    "Walang naibawas at hindi nabayaran ang invoice. Subukan ulit.",
  "wallet.svc.same_mint": "Pumili ng ibang patutunguhang mint.",
  "wallet.svc.same_mint_body":
    "Iisang mint ang pinagmulan at ang patutunguhan, kaya walang mailipat.",
  "wallet.svc.quote_failed_retried":
    "Nabigo ang quote, sinubukan ulit ang pagsasama",
  "wallet.svc.amount_unfit_retried":
    "Hindi bagay ang halaga, sinubukan ulit ang pagsasama",
  "wallet.svc.cannot_size": "Hindi natukoy ang laki ng paglilipat na ito.",
  "wallet.svc.insufficient_at_mint": "Kulang ang balanse sa {mint}.",
  "wallet.svc.inexact_title":
    "Hindi kayang gawing eksaktong {amount} {unit} ng mga barya mo nang offline.",
  "wallet.svc.inexact_detail":
    "Ang pinakamaliit na token na kaya mong ipadala ay {spend} {unit}. Walang sukli kapag offline, kaya mapupunta sa tatanggap ang dagdag na {extra} {unit}.",
  "wallet.svc.spend_changed":
    "Aabot na ngayon sa {spend} {unit} ang pagpapadalang ito, higit sa pinayagan mo.",
  "wallet.svc.spend_changed_body":
    "Nagbago ang mga barya mo habang nagpapasya ka. Walang naipadala. Subukan ulit para makita ang bagong halaga.",
  "wallet.svc.no_single_mint":
    "Walang iisang mint na may hawak na {amount} {unit}. Hindi maisasama sa isang token ang ecash mula sa iba't ibang mint: pagsamahin muna ang mga ito sa isang mint, o ipadala sa magkakahiwalay na halaga.",
  "wallet.svc.have_tried_send":
    "May {total} {unit} ka, at sinubukan mong magpadala ng {amount}.",
  "wallet.svc.invoice_needs":
    "Kailangan ng invoice na ito ng {total} {unit} kasama ang reserba sa pagruruta, at may {balance} ka.",
  "wallet.svc.nothing_to_move": "Walang {unit} ang {mint} na mailipat.",
  "wallet.svc.consolidate_memo": "Pagsasama mula sa {mint}",
  "wallet.svc.cannot_size_detail":
    "Pagkatapos ng mga bayarin sa pagruruta ng Lightning, hindi makakapaglipat ang {from} ng kapaki-pakinabang na halaga sa {to}. Subukan na lang maglipat ng tiyak na mas maliit na halaga.",
  "wallet.svc.mint_cannot": "Hindi kayang {action} ng {mint}.",
  "wallet.svc.no_nut": "Hindi ipinapahayag ng mint ang NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "Tumutukoy ang bayad na iyon sa mintong hindi mo ginagamit.",
  "wallet.svc.unknown_mint_body":
    "Idagdag mo mismo ang mint kung pinagkakatiwalaan mo ito; walang tinutubos mula sa mintong hindi mo pinili.",
  "wallet.svc.locked_undelivered":
    "Nakakandado sa susi nila pero hindi pa naihahatid. Ibahagi ang token mula sa transaksyong ito para makumpleto ito.",
  "wallet.svc.swap_lost":
    "Hindi kailanman natapos ng mint ang palitang ito, kaya walang inilabas laban dito.",
  "wallet.svc.mint_lost":
    "Inisyu ng mint ang top-up na ito, pero hindi na mabuo muli ang mga barya nito. Maibabalik ang mga ito kapag nagbalik ka mula sa parirala mo sa pagbawi.",
  "wallet.svc.swap_unreadable":
    "Na-save ang palitang ito sa anyong hindi kayang ulitin ng bersyong ito.",
  "wallet.svc.lock_in_doubt": "Maaaring natuloy o hindi ang bayad na ito.",
  "wallet.svc.lock_in_doubt_body":
    "Walang ibang naipadala. Nakahawak ang mga barya hanggang makumpirma ng mint ang kinalabasan. Kung natuloy, lalabas ang naka-lock na token sa Aktibidad para iabot mo. Kung hindi, babalik ang mga barya.",
  "wallet.svc.send_spent_by_swap":
    "Napalitan pabalik sa iyong wallet ang mga baryang ito bago naangkin ang token na ito, kaya hindi na ito maaangkin. Nasa balanse mo ang halaga.",
  "wallet.svc.payment_in_doubt_body":
    "Nakahawak ang mga barya hanggang makumpirma ng mint ang kinalabasan, na susuriin ulit sa susunod na pag-refresh. Huwag munang bayaran ulit ang invoice na ito hanggang doon.",
  "wallet.svc.mint_removed":
    "Inalis mo ang mint na ito, kaya hindi na ito sinusubaybayan.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Na-verify sa pamamagitan ng QR",
  "contacts.qr.keys_unverified": "Natanggap ang mga susi, hindi pa na-verify",
  "contacts.qr.not_verified": "Hindi pa na-verify",
  "contacts.qr.message": "Mensahe",
  "contacts.qr.add": "Magdagdag ng contact",
  "contacts.qr.scan_title": "I-scan ang QR code",
  "contacts.qr.aim": "Itutok ang camera mo sa QR code nila",
  "contacts.qr.add_desc": "Abutin ang isang taong wala sa malapit sa mesh.",
  "contacts.qr.peer_id_hint":
    "Ang peer ID ay 16 na karakter. Nagsisimula sa airhop: ang contact code.",
  "contacts.qr.or_scan": "o i-scan ang QR nila",
  "contacts.qr.trust_note":
    "Ang QR lang na ini-scan mo gamit ang camera ang nagve-verify sa susi nila. May dalang mga susi nila ang idinikit na code pero walang patunay na galing ito sa kanila.",
  "contacts.qr.peer_id": "Peer ID o contact code",
  "contacts.qr.peer_id_placeholder": "Idikit ang isang ID o contact code",
  "contacts.qr.scan_camera_a11y": "I-scan ang QR code gamit ang camera",
  "contacts.qr.scan_camera_desc": "Gamitin ang camera mo",
  "contacts.qr.upload_a11y": "Mag-upload ng larawan ng QR mula sa gallery",
  "contacts.qr.upload": "Mag-upload mula sa gallery",
  "contacts.qr.upload_desc": "Pumili ng naka-save na larawan ng QR",
  "contacts.qr.scan_a11y":
    "Magdagdag ng contact sa pamamagitan ng pag-scan ng QR code",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Idikit ang 16-karakter na peer ID, isang link na airhop://peer/…, o isang contact code.",
  "contacts.scan.camera_label": "Pag-access sa camera",
  "contacts.scan.camera_purpose": "i-scan ang QR code ng isang contact",
  "contacts.scan.camera_needed":
    "Kailangan ng access sa camera para mag-scan. Puwede ka pa ring magdagdag sa pamamagitan ng peer ID.",
  "contacts.scan.camera_failed":
    "Hindi nasimulan ang camera. Isara ang ibang app ng camera at subukan ulit.",
  "contacts.scan.photo_label": "Pag-access sa larawan",
  "contacts.scan.photo_purpose": "i-scan ang QR code na na-save mo",
  "contacts.scan.photo_needed":
    "Kailangan ng access sa larawan para pumili ng imahe. Puwede ka pa ring magdagdag sa pamamagitan ng peer ID.",
  "contacts.scan.no_qr": "Walang natagpuang QR code ng Airhop sa imaheng iyon.",
  "contacts.scan.unreadable": "Hindi nabasa ang QR code mula sa imaheng iyon.",
  "contacts.scan.bitchat_expired":
    "Nag-expire na ang code na iyon ng bitchat. Hilingin sa kanilang buksang muli ang QR nila.",
  "contacts.scan.tampered":
    "Hindi wasto ang QR code na ito: hindi pumasa sa pagsusuri ang mga susi nito. Maaaring binago ito.",
  "contacts.scan.key_conflict":
    "May iba ka nang susi para sa kanila, kaya walang nagbago. I-scan nang harapan ang code nila para palitan ito.",
  "contacts.scan.already_added": "Nasa mga contact mo na",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Naghihintay ng access sa camera…",
  "contacts.verify.camera_off": "Naka-off ang camera",
  "contacts.verify.open_settings": "Buksan ang Mga Setting",
  "contacts.verify.verified": "Na-verify",
  "contacts.verify.different": "Ibang contact",
  "contacts.verify.scan_again": "Mag-scan ulit",
  "contacts.verify.failed": "Hindi na-verify",
  "contacts.verify.done": "Tapos na",
  "contacts.verify.title": "I-verify si {name}",
  "contacts.verify.aim": "Itutok ang camera mo sa QR code nila",
  "contacts.verify.camera_off_body":
    "I-on ang access sa camera sa Mga Setting para mag-verify sa pamamagitan ng QR.",
  "contacts.verify.match_body":
    "Tugma ang susi ni {name}. Puwede mong pagkatiwalaan ang contact na ito.",
  "contacts.verify.different_body":
    "Sa iba pang tao ang QR na ito. Hilingin kay {name} na ipakita ang sariling code niya.",
  "contacts.verify.tampered_body":
    "Mukhang binago ang QR na ito: hindi pumasa sa pagsusuri ang mga susi nito.",
  "contacts.verify.choose_title": "Paano mo gustong suriin?",
  "contacts.verify.choose_body":
    "Kumpirmado ng dalawa na talagang kay {name} ang mga susi sa teleponong ito.",
  "contacts.verify.method_scan": "I-scan ang code nila",
  "contacts.verify.method_scan_sub": "Kasama mo sila rito",
  "contacts.verify.method_compare": "Maghambing ng code",
  "contacts.verify.method_compare_sub": "Basahin ito sa isa't isa sa tawag",
  "contacts.verify.no_keys":
    "Wala pang susi para sa contact na ito. Mag-mensahe sa kanila, o i-scan ang code nila kapag nagkita kayo.",
  "contacts.verify.compare_title": "Basahin ninyo ito sa isa't isa",
  "contacts.verify.compare_body":
    "Basahin ang code mo kay {name} para masuri nila ito sa phone nila. Pagkatapos, ihambing ang code na binasa nila sa code nila rito. Bawat isa sa inyo ang nagmamarka sa isa't isa bilang verified sa sariling phone. Walang ganitong mga salita sa bitchat, kaya i-scan na lang ang code nila.",
  "contacts.verify.your_code": "Ang code mo",
  "contacts.verify.their_code": "Ang code nila",
  "contacts.verify.codes_match": "Tugma ang code nila",
  "contacts.verify.codes_differ": "Hindi tugma ang code nila",
  "contacts.verify.codes_differ_body":
    "Maaaring hindi kay {name} ang mga susi sa phone na ito. I-scan nang personal ang code nila bago mo pagkatiwalaan ang chat na ito.",
  "contacts.verify.compared_body":
    "Tugma ang code na binasa ni {name}, kaya verified na sila sa phone na ito. Sila naman ang magve-verify sa iyo sa phone nila.",

  // ---- Settings: shared chrome ----
  "settings.back": "Bumalik",
  "settings.opens_externally": "{label}, bumubukas sa labas ng app",
  "settings.share_peer_id": "Ibahagi ang iyong peer ID",
  "settings.share_id_short": "Ibahagi ang ID",
  "settings.share_app": "Ibahagi ang app ng Airhop",
  "settings.share_app_short": "Ibahagi ang app",
  "settings.share_app_dialog": "Kunin ang Airhop",
  "settings.share_app_unsupported": "Hindi maibahagi ang pag-install na ito",
  "settings.share_app_unsupported_body":
    "Naka-install ang kopyang ito ng Airhop nang paisa-isang bahagi kaya hindi ito maibabahagi bilang iisang file. I-download na lang ang bersyon na single-file mula sa GitHub Releases.",
  "settings.peer_id_sheet.title": "Ang peer ID mo",
  "settings.peer_id_sheet.copy": "Kopyahin ang peer ID",
  "settings.peer_id_sheet.note":
    "Gumagana lang ito kapag pareho kayong nasa saklaw ng Bluetooth. Para makapag-mensahe sa iyo ang isang tao mula saanman, ibahagi na lang ang QR code mo.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Maghanap sa mga setting…",
  "settings.search.a11y": "Maghanap sa mga setting",
  "settings.search.close": "Isara ang paghahanap",
  "settings.search.clear": "Linisin ang paghahanap",
  "settings.search.hint":
    "Hanapin ang alinmang setting sa pangalan nito, nasaan man ito.",
  "settings.search.no_results": "Walang setting na tumutugma sa “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Pangkalahatan",
  "settings.section.general_desc":
    "Mga opsyonal na feature, i-undo ang pagpapadala, media, i-reset",
  "settings.section.privacy": "Privacy at seguridad",
  "settings.section.privacy_desc":
    "Lock ng Airhop, mga abiso, mga naka-block na peer",
  "settings.section.network": "Network at mga relay",
  "settings.section.network_desc":
    "Fallback sa internet, mga relay ng Nostr, pagkatugma sa bitchat",
  "settings.section.permissions": "Mga Pahintulot",
  "settings.section.permissions_desc":
    "Bluetooth, lokasyon, mga abiso, camera, mikropono",
  "settings.section.storage": "Imbakan at datos",
  "settings.section.diagnostics": "Diagnostics",

  // ---- Settings: group headings ----
  "settings.group.transports": "Mga Transport",
  "settings.group.internet": "Internet",
  "settings.group.nearby": "Sa malapit",
  "settings.group.sync": "Sync",
  "settings.group.messages": "Mga Mensahe",
  "settings.group.local": "Lokal",
  "settings.group.media": "Media",
  "settings.group.reset": "I-reset",
  "settings.group.always_on": "Laging naka-on",
  "settings.group.notifications": "Mga Abiso",
  "settings.group.lock": "Lock ng app",
  "settings.group.blocked": "Naka-block",
  "settings.group.theme": "Tema",
  "settings.group.font": "Font",
  "settings.group.language": "Wika",
  "settings.section.diagnostics_desc":
    "Status ng koneksyon at mga device sa malapit",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Mga link ng Bluetooth",
  "settings.diag.ble_links_desc":
    "Mga device na direktang nakakonekta sa teleponong ito",
  "settings.diag.lan": "Lokal na network",
  "settings.diag.lan_desc": "Mga telepono sa iisang Wi-Fi network",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Telepono sa telepono nang walang router",
  "settings.diag.wifi_active": "Gumagana",
  "settings.diag.wifi_unsupported": "Hindi suportado sa device na ito",
  "settings.diag.wifi_permission": "Hinarangan ng isang pahintulot",
  "settings.diag.wifi_unavailable": "Hindi available sa ngayon",
  "settings.diag.wifi_unpaired": "Walang nakapares",
  "settings.diag.wifi_unknown": "Naghihintay sa radyo",
  "settings.diag.relays": "Mga relay ng Nostr",
  "settings.diag.relays_desc":
    "Ginagamit para sa mga channel ng lokasyon at abot sa internet",
  "settings.diag.connected": "Nakakonekta",
  "settings.diag.disconnected": "Hindi nakakonekta",
  "settings.diag.peer_direct": "Direktang link",
  "settings.diag.peer_relayed": "Narinig sa pamamagitan ng ibang device",
  "settings.diag.peer_relay_direct": "Relay node · Direktang link",
  "settings.diag.peer_relay_relayed":
    "Relay node · Narinig sa pamamagitan ng ibang device",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Walang pagbasa ng signal",
  "settings.diag.no_peers": "Walang tao sa saklaw",
  "settings.diag.gcs_size": "Laki ng filter",
  "settings.diag.gcs_size_desc":
    "Pinakamalaking sync filter na ipinadala sa ere",
  "settings.diag.fpr": "Antas ng false positive",
  "settings.diag.fpr_desc":
    "Gaano kadalas iginigiit ng filter na may packet tayong wala naman",
  "settings.diag.footnote":
    "Walang mababago rito. Nakatakda ang mga halagang ito para manatiling tugma ang Airhop sa bitchat.",
  "settings.diag.share": "Ibahagi ang diagnostics",
  "settings.diag.share_desc":
    "Estado ng transport at settings para sa bug report. Walang mensahe, pangalan, o susi kailanman.",
  "settings.diag.share_fallback":
    "Hindi mabuksan ang pagbabahagi. Kinopya na lang ang report.",
  "settings.section.storage_desc": "Paggamit at cache",
  "settings.section.appearance": "Anyo",
  "settings.section.appearance_desc": "Tema, font at wika",
  "settings.section.help": "Tulong at feedback",
  "settings.section.help_desc":
    "Kontakin kami, mag-ulat ng bug, o basahin ang FAQ",
  "settings.section.support": "Suporta",
  "settings.section.support_desc": "Tumulong para tuloy-tuloy ang pagbuo",
  "settings.section.about": "Tungkol dito",
  "settings.section.about_desc": "Bersyon, talaan ng pagbabago, at source code",

  // ---- Settings: general ----
  "settings.general.undo": "I-undo ang pagpapadala",
  "settings.general.undo_a11y": "I-undo ang pagpapadala: {value}",
  "settings.general.quality_a11y": "Itakda ang kalidad ng upload sa {value}",
  "settings.general.undo_desc":
    "Sandaling pinipigil ang naipadalang mensahe para mabawi mo ito bago ito lumabas",
  "settings.general.undo_off_desc": "Ipadala agad, walang pag-undo",
  "settings.general.undo_2": "2 segundo",
  "settings.general.undo_2_desc": "Mabilisang pagkakataong bawiin ito",
  "settings.general.undo_10": "10 segundo",
  "settings.general.undo_10_desc": "Ang pinakamahabang panahon",
  "settings.general.quality": "Kalidad ng upload",
  "settings.general.quality_desc":
    "Para sa mga larawang ipinapadala mula sa camera o gallery mo. Isinusukat pa rin sa mesh ang bawat larawan.",
  "settings.general.quality_low": "Mababa",
  "settings.general.quality_low_desc":
    "Pinakamaliit na larawan, pinakamabilis ipadala",
  "settings.general.quality_medium": "Katamtaman",
  "settings.general.quality_medium_desc": "Balanse ng detalye at bilis",
  "settings.general.quality_high": "Mataas",
  "settings.general.quality_high_desc":
    "Pinapanatili ang pinakamaraming detalye",
  "settings.general.show_media": "Awtomatikong ipakita ang media",
  "settings.general.show_media_desc":
    "Lumilitaw sa chat ang mga larawan at video, o naghihintay sa likod ng isang tap",
  "settings.general.spam_filter": "Filter ng spam",
  "settings.general.spam_filter_desc":
    "Itinatago ang mga pampublikong mensahe ng mga taong masyadong mabilis mag-post, umuulit, o nagbabaha ng link. Hindi kailanman sinasala ang mga pribadong mensahe.",
  "settings.general.reset": "I-reset ang mga setting",
  "settings.general.media_retention": "Itago ang media nang",
  "settings.general.media_retention_desc":
    "Binubura ang mga larawan, video, voice note at file pagkalipas ng napiling panahon",
  "settings.general.media_retention_sheet":
    "Piliin kung gaano katagal mananatili ang media sa device na ito. Hindi na mababawi ang naburang media.",
  "settings.general.retention_7_desc":
    "Pinakakaunti ang naiiwan. Pinakamainam kung ang telepono mismo ang panganib.",
  "settings.general.retention_14_desc":
    "Gitnang landas para sa isa o dalawang linggong walang signal.",
  "settings.general.retention_30_desc":
    "Pinakamatagal na nananatiling mababasa ang mga usapan, at pinakamalaki ang kinakain sa disk.",
  "settings.general.message_retention": "Naglalahong mga mensahe",
  "settings.general.message_retention_default":
    "Default na timer para sa mga bagong chat",
  "settings.general.message_retention_default_desc":
    "Para sa mga bagong direktang mensahe, at sa mga room, channel at grupo sa teleponong ito",
  "settings.general.message_retention_default_sheet":
    "Nagsisimula ang mga bagong direktang mensahe sa timer na ito, at puwede itong palitan ng sinuman sa inyo sa chat. Sinusunod ito ng mga room, channel at grupo sa teleponong ito lang, bilang mula nang dumating ang bawat mensahe. Hindi mapipigilan ang mga screenshot, at mananatili ang mga bayad na ipinadala sa iyo sa direktang mensahe hanggang kunin mo ang mga ito.",
  "settings.general.message_retention_off_desc":
    "Mananatili ang mga mensahe hanggang i-clear mo ang chat o umalis ka rito",
  "settings.general.message_retention_1_desc":
    "Pinakakaunti ang naiiwan, kung ang phone mismo ang panganib",
  "settings.general.message_retention_7_desc":
    "Isang linggo para makahabol, saka mawawala",
  "settings.general.message_retention_30_desc":
    "Pinakamatagal na nababasa ang mga usapan",
  "settings.general.message_retention_confirm_title":
    "Burahin ang mas lumang mga mensahe?",
  "settings.general.message_retention_confirm_1":
    "Buburahin na ngayon sa phone na ito ang mga mensahe sa room, channel, grupo at mga chat na sinimulan mula sa channel ng lokasyon na mas luma sa 1 araw, kasama ang media nila. May sariling timer ang ibang direktang mensahe. Hindi na ito mababawi.",
  "settings.general.message_retention_confirm_7":
    "Buburahin na ngayon sa phone na ito ang mga mensahe sa room, channel, grupo at mga chat na sinimulan mula sa channel ng lokasyon na mas luma sa 7 araw, kasama ang media nila. May sariling timer ang ibang direktang mensahe. Hindi na ito mababawi.",
  "settings.general.message_retention_confirm_30":
    "Buburahin na ngayon sa phone na ito ang mga mensahe sa room, channel, grupo at mga chat na sinimulan mula sa channel ng lokasyon na mas luma sa 30 araw, kasama ang media nila. May sariling timer ang ibang direktang mensahe. Hindi na ito mababawi.",
  "settings.general.reset_desc":
    "Ibinabalik ang mga kagustuhan sa kanilang default, nang hindi ginagalaw ang iyong pagkakakilanlan, mensahe, contact at wallet",
  "settings.general.reset_title": "I-reset ang mga setting?",
  "settings.general.reset_body":
    "Babalik sa default ang mga kagustuhan, kasama ang anyo, wika, mga abiso, pag-undo ng pagpapadala, at koneksyon (gateway, mesh bridge, mga relay). Mananatili gaya ng itinakda mo ang lock ng Airhop, kung gaano katagal itinatago ang mga mensahe at media, ang switch ng internet, ang Tor at ang mga bridge nito, at ang iyong status. Hindi magagalaw ang iyong pagkakakilanlan, mensahe, contact at wallet.",
  "settings.general.reset_confirm": "I-reset",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Forward secrecy",
  "settings.security.forward_secrecy_desc":
    "Laging naka-on ang Double Ratchet para sa mga direktang mensahe",
  "settings.security.signed_packets": "Nilagdaang packet",
  "settings.security.signed_packets_desc":
    "Nilagdaan ng Ed25519 ang bawat packet",
  "settings.security.hide_previews": "Itago ang preview sa abiso",
  "settings.security.hide_previews_desc":
    "Inilalayo ang nagpadala at ang mensahe sa lock screen mo, na nagpapakita ng mga ito nang hindi ina-unlock",
  "settings.security.ring_alerts": "Mga alerto ng tawag",
  "settings.security.ring_alerts_desc":
    "Master switch para sa Tawag. Ang pag-off ay tatanggi sa lahat ng tawag nang sabay-sabay, kahit ano pa ang ibinigay mong pahintulot sa bawat kontak.",
  "settings.security.background_notice": "Notification sa background",
  "settings.security.background_notice_desc":
    "Patahimikin o itago ito. Mananatiling bukas ang mga alerto sa mensahe.",
  "settings.security.no_blocked": "Walang naka-block na peer",
  "settings.security.no_blocked_desc":
    "Hindi ka mame-mensahe ng mga naka-block na peer at hindi sila lilitaw sa tab na Mesh",
  "settings.security.unblock_title": "I-unblock ang peer na ito",
  "settings.security.unblock": "I-unblock",
  "settings.security.unblock_peer": "I-unblock si {name}",
  "settings.security.unblock_body":
    "Makakapag-mensahe ulit sa iyo si {name} at muling lilitaw sa tab na Mesh kapag nasa malapit.",
  "settings.security.app_lock": "I-lock ang Airhop",
  "settings.security.app_lock_desc":
    "Hihingin ang screen lock ng phone mo (Face ID, fingerprint o passcode) para mabuksan ang Airhop. Kung matanggal man ang screen lock, kusa itong mamamatay sa halip na mai-lock ka sa labas.",
  "settings.security.app_lock_auth_prompt":
    "Kumpirmahing ikaw ito para i-on ang lock ng app",
  "settings.security.app_lock_after": "Awtomatikong i-lock",
  "settings.security.app_lock_after_desc":
    "Gaano katagal puwedeng nasa background ang Airhop bago ito magtanong ulit.",
  "settings.security.lock_immediately": "Kaagad",
  "settings.security.lock_after_1m": "Pagkalipas ng 1 minuto",
  "settings.security.lock_after_5m": "Pagkalipas ng 5 minuto",
  "settings.security.lock_after_30m": "Pagkalipas ng 30 minuto",
  "settings.security.app_lock_no_screen_lock": "Magtakda muna ng screen lock",
  "settings.security.app_lock_no_screen_lock_body":
    "Binubuksan ng lock ng app ang Airhop gamit ang sariling screen lock ng phone mo, at wala nito ang phone na ito. Magdagdag ng passcode, PIN o pattern sa settings ng phone, saka ito i-on.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Fallback sa internet",
  "settings.network.internet_desc":
    "Magpatuloy sa mga relay ng Nostr kapag wala sa saklaw ang mga peer sa mesh",
  "settings.network.internet_off_title": "I-off ang internet?",
  "settings.network.internet_off_body":
    "Sa Bluetooth lang tatakbo ang Airhop. Titigil itong kontakin ang anumang relay ng Nostr, at mapo-pause ang Tor, ang internet gateway at ang mesh bridge hanggang sa bumalik ang internet. Patuloy na gagana ang chat sa Bluetooth sa malapit.",
  "settings.network.turn_off": "I-off",
  "settings.network.discovery": "Pagtuklas ng geo-relay",
  "settings.network.discovery_desc":
    "Awtomatikong pumili ng pinakamalapit na relay para sa isang cell ng lokasyon mula sa 300+ na nakakalat na relay",
  "settings.network.discovery_needs_relay": "Magdagdag muna ng sariling relay",
  "settings.network.discovery_needs_relay_body":
    "Ang awtomatikong pagtuklas ang nagtuturo sa Airhop sa pinakamalapit na relay. May saysay lang na i-off ito kapag naka-pin mo na ang sarili mong mga relay sa ibaba, kaya magdagdag muna ng kahit isa.",
  "settings.network.custom_only_title": "Gamitin lang ang sarili mong relay?",
  "settings.network.custom_only_body":
    "Titigil ang mga channel ng lokasyon at ang mesh bridge sa awtomatikong pagpili ng pinakamalapit na relay at gagamitin lang ang idinagdag mo. Maaari nitong bawasan ang abot, at maaaring tumigil kang makasalamuha ang mga gumagamit ng bitchat, na nagtitipon sa pinakamalapit na relay.",
  "settings.network.custom": "Sariling mga relay",
  "settings.network.custom_desc":
    "Magdagdag ng sarili mong relay para sa mga channel ng lokasyon at sa mesh bridge",
  "settings.network.dm_relays": "Mga relay ng mensahe",
  "settings.network.dm_relays_desc":
    "Lagi itong ginagamit ng mga direktang mensahe at pribadong channel. Hindi ito binabago ng sarili mong mga relay.",
  "settings.network.discovery_back_on":
    "Muling naka-on ang pagtuklas ng geo-relay",
  "settings.network.discovery_back_on_body":
    "Iyon ang huli mong sariling relay. Kailangan ng mga channel ng lokasyon ng mapaglalathalaan, kaya muling awtomatikong pumipili ang Airhop ng pinakamalapit na relay.",
  "settings.network.add_relay": "Magdagdag ng relay",
  "settings.network.remove_relay": "Alisin ang {url}",
  "settings.network.add_short": "Idagdag",
  "settings.network.relay_duplicate": "Nasa listahan mo na ang relay na iyon.",
  "settings.network.relay_invalid":
    "Maglagay ng wastong host ng relay, hal. relay.example.com. Kailangan lang ng port kung hindi ginagamit ng relay ang default. Hindi pinapayagan ang mga IP address at lokal na pangalan.",
  "settings.network.lan": "Lokal na network",
  "settings.network.lan_desc":
    "Abutin ang mga tao sa iisang Wi-Fi, kasama ang pagitan ng iPhone at Android. Makikita ng ibang device sa network na gumagamit ka ng Airhop.",
  "settings.network.lan_searching": "Walang Airhop device sa network na ito",
  "settings.network.lan_active": "Nakakonekta sa network na ito",
  "settings.network.lan_unavailable": "Wala sa isang Wi-Fi network",
  "settings.network.lan_permission":
    "Naka-off ang lokal na network access para sa Airhop",
  "settings.network.lan_unsupported": "Hindi available sa device na ito",
  "settings.network.lan_foreground":
    "Humihinto kapag nasa background ang Airhop. Tuloy ang Bluetooth.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Mas mabilis na paglipat ng mga larawan at file sa pagitan ng dalawang telepono sa parehong platform. Dala pa rin ng Bluetooth ang lahat.",
  "settings.network.wifi_unstable":
    "Naka-pause. Paulit-ulit nitong ginugulo ang Wi-Fi sa teleponong ito. I-off at i-on para subukan ulit.",
  "settings.network.wifi_pair": "Pagpapares",
  "settings.network.wifi_paired": "Mga nakapares na device",
  "settings.network.wifi_pair_find": "Maghanap ng device",
  "settings.network.wifi_pair_find_desc":
    "Maghanap ng malapit na iPhone na nagpapakita ng sarili. Kailangan ng dalawang telepono ng iOS 26 o mas bago.",
  "settings.network.wifi_pair_show": "Ipakita ang iPhone na ito",
  "settings.network.wifi_pair_show_desc":
    "Hayaang mahanap ito ng malapit na iPhone. Ang isa sa inyo ay maghahanap, ang isa ay magpapakita, nang sabay.",
  "settings.network.wifi_pair_find_action": "Pumili ng malapit na iPhone",
  "settings.network.wifi_pair_show_action":
    "Gawing matutuklasan ang iPhone na ito",
  "settings.network.wifi_pair_unavailable":
    "Hindi available ang Wi-Fi Aware sa ngayon",
  "settings.network.wifi_pair_forget": "Mag-alis ng pares sa Settings app",
  "settings.network.bitchat": "Pagkatugma sa bitchat",
  "settings.network.bitchat_desc":
    "Kaparehong BLE mesh ng bitchat, ganap na magkatugma. Laging naka-on ito, at hindi ito maaaring i-off.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Tumakbo sa background",
  "settings.conn.background_desc":
    "Panatilihing tumatakbo ang mesh kapag sarado ang Airhop",
  "settings.conn.background_on_title": "Panatilihing tumatakbo ang mesh?",
  "settings.conn.background_on_body":
    "Patuloy na nagpapasa at tumatanggap ang Airhop kapag sarado ito, kaya dumarating ang mga mensahe habang wala ka. Nagpapakita ang Android ng patuloy na abiso habang ginagawa ito.",
  "settings.conn.background_off_title":
    "Itigil ang mesh kapag nagsara ang Airhop?",
  "settings.conn.background_off_body":
    "Darating lang ang mga mensahe habang bukas ang Airhop, at titigil ang teleponong ito sa pagpapasa para sa mga taong malapit. Mawawala ang patuloy na abiso.",
  "settings.conn.autostart": "Awtomatikong simulan",
  "settings.conn.autostart_desc":
    "Simulan muli ang mesh pagkatapos mag-restart ang iyong telepono",
  "settings.conn.autostart_on_title":
    "Simulan ang Airhop pagkatapos ng restart?",
  "settings.conn.autostart_on_body":
    "Awtomatikong magsisimula ang Airhop at sasali muli sa mesh sa susunod na pag-restart ng iyong telepono, nang walang abiso hangga't hindi pa ito nangyayari. Hinaharangan ito ng ilang tagagawa ng telepono maliban kung papayagan mo rin ito sa sarili nilang mga setting ng baterya.",
  "settings.conn.autostart_off_title":
    "Itigil ang pagsisimula pagkatapos ng restart?",
  "settings.conn.autostart_off_body":
    "Mananatiling sarado ang Airhop pagkatapos mag-restart ang iyong telepono, hanggang sa buksan mo ito mismo.",
  "settings.conn.live_voice": "Live na boses",
  "settings.conn.live_voice_desc":
    "Makipag-usap sa mga taong malapit na parang walkie-talkie",
  "settings.conn.live_voice_on_title": "I-on ang live na boses?",
  "settings.conn.live_voice_on_body":
    "Kapag pinindot nang matagal ang mikropono, ipinapadala ang boses mo sa lahat ng nasa saklaw ng Bluetooth habang nagsasalita ka, at tumutugtog sa telepono mo ang boses nila. Kapag binitawan mo ito, ipinapadala rin ang parehong audio bilang voice note.",
  "settings.conn.live_voice_off_title": "I-off ang live na boses?",
  "settings.conn.live_voice_off_body":
    "Kapag pinindot nang matagal ang mikropono, voice note ang nire-record. Naipapadala ito kapag binitawan mo, at walang makakarinig nito hangga't hindi nila ito pinapatugtog.",
  "settings.conn.live_video": "Live na video",
  "settings.conn.live_video_desc":
    "I-stream ang camera mo sa mga tao sa malapit, at panoorin ang kanila",
  "settings.conn.live_video_on_title": "I-on ang live na video?",
  "settings.conn.live_video_on_body":
    "Makakapag-live ka mula sa camera sa mga nasa saklaw ng Bluetooth, at lalabas sa mga chat mo ang kanilang mga live at mare-record sa teleponong ito.",
  "settings.conn.live_video_off_title": "I-off ang live na video?",
  "settings.conn.live_video_off_body":
    "Hindi ka na makakapag-live, at hindi na ipapakita o ire-record ang mga live ng iba. Darating pa rin ang maikling live bilang karaniwang video.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Pagruruta sa Tor",
  "settings.conn.tor_desc":
    "Iruta ang trapiko ng Nostr sa Tor para sa dagdag na privacy",
  "settings.conn.tor_on_title": "Iruta ang trapiko ng Nostr sa Tor?",
  "settings.conn.tor_on_body":
    "Titigil ang mga relay sa pagkakita ng IP address mo. Mas matagal ang pagkonekta at mas mabagal dumating ang mga mensahe. Hindi apektado ang Bluetooth.",
  "settings.conn.tor_off_title": "I-off ang pagruruta sa Tor?",
  "settings.conn.tor_off_body":
    "Babalik ang trapiko ng Nostr sa karaniwan mong koneksyon, kaya makikita ulit ng mga relay ang IP address mo. Hindi apektado ang Bluetooth sa dalawang paraan.",
  "settings.conn.tor_unavailable": "Walang pagruruta sa Tor sa build na ito.",
  "settings.conn.tor_timeout":
    "Hindi pa nakakakonekta ang Tor. Mananatili itong naka-on at patuloy na susubok; sasabihin ng tab na Mesh kung kailan ito nagruruta, o kung hinaharangan ito ng network na ito.",
  "settings.conn.tor_failed":
    "Hindi masimulan ang Tor. Subukan ulit maya-maya.",
  "settings.conn.tor_bad_bridges":
    "Hindi magamit ng Tor ang mga bridge line na ito. Suriin ang mga ito, o pumili ng ibang koneksyon.",
  "settings.conn.tor_port_busy":
    "May ibang app na gumagamit ng port na kailangan ng Tor, kadalasan ay ibang app na nagpapatakbo ng Tor. Isara ito, saka subukan ulit.",
  "settings.tor.status": "Katayuan ng Tor",
  "settings.tor.connection": "Koneksyon",
  "settings.tor.mode_off": "Direkta",
  "settings.tor.mode_off_desc":
    "Direktang kumokonekta sa Tor. Pinakamabilis, pero makikita ng sinumang nagmamasid sa network na gumagamit ka ng Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Itinatago na gumagamit ka ng Tor, at gumagana kahit naka-block ang mga bridge. Pinakamabagal kumonekta.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Itinatago na gumagamit ka ng Tor. Mas mabilis kaysa Snowflake, pero pampubliko ang mga bridge na ito at hinaharangan ng ilang network.",
  "settings.tor.mode_custom": "Sariling bridge",
  "settings.tor.mode_custom_desc":
    "Gumamit ng mga obfs4 o WebTunnel bridge line mula sa bridges.torproject.org. Subukan ito kapag nabigo ang iba.",
  "settings.tor.custom_placeholder": "I-paste ang isang bridge line kada linya",
  "settings.tor.custom_apply_hint": "I-tap sa labas ng kahon para kumonekta.",
  "settings.tor.custom_empty": "Magdagdag muna ng kahit isang bridge line.",
  "settings.tor.recovered":
    "Hindi natapos ang pagsisimula ng Tor noong huli, kaya naka-pause ang trapiko sa internet. Subukan ulit, o i-off ang Tor para mag-online nang wala ito.",
  "settings.tor.retry": "Subukan ulit",
  "settings.conn.mint_clearnet": "Payagan ang trapiko ng mint sa bukas na net",
  "settings.conn.mint_clearnet_desc":
    "Nostr lang ang sakop ng Tor sa iOS. Iwang naka-off para harangan ang mga hiling sa mint; gumagana pa rin ang ecash sa mesh.",
  "settings.conn.gateway": "Internet gateway",
  "settings.conn.gateway_desc":
    "Ipahiram ang koneksyon mo sa isang offline na teleponong malapit para maabot pa rin nito ang mga channel ng lokasyon",
  "settings.conn.gateway_on_title": "I-on ang internet gateway?",
  "settings.conn.gateway_on_body":
    "Magpapadala at tatanggap ng mensahe sa channel ng lokasyon ang mga teleponong malapit na walang sariling koneksyon sa pamamagitan ng iyo. Gumagamit ito ng mobile data at baterya mo. Mga pampublikong post ang mga mensaheng iyon na pinirmahan ng mga sumulat, kaya mababasa mo ang dumadaan pero hindi mo ito mababago.",
  "settings.conn.gateway_off_title": "I-off ang internet gateway?",
  "settings.conn.gateway_off_body":
    "Titigil ang mga offline na teleponong malapit sa pag-abot sa mga channel ng lokasyon sa pamamagitan ng iyo. Hindi apektado ang sarili mong mga mensahe.",
  "settings.conn.bridge": "Mesh bridge",
  "settings.conn.bridge_desc":
    "Iugnay ang pampublikong chat na #bluetooth ng lugar na ito sa ibang pangkat na wala sa saklaw ng Bluetooth sa pamamagitan ng internet",
  "settings.conn.bridge_on_title": "I-on ang mesh bridge?",
  "settings.conn.bridge_on_body":
    "Ilalathala ang pampubliko mong mga mensaheng #bluetooth sa barangay mo sa pamamagitan ng internet, kaya mababasa ito ng mga taong lampas sa saklaw ng Bluetooth. Dadalhin din ng telepono mo ang mga itinulay na mensahe ng mga teleponong malapit gamit ang data mo. Hindi kailanman itinutulay ang mga pribadong mensahe, at pinananatiling lokal ng “malapit lang” ang isang partikular na mensahe.",
  "settings.conn.bridge_off_title": "I-off ang mesh bridge?",
  "settings.conn.bridge_off_body":
    "Mananatiling muli sa saklaw ng Bluetooth ang pampubliko mong mga mensaheng #bluetooth, at titigil ang telepono mo sa pagdadala ng mga itinulay na mensahe para sa iba. Lalabas pa rin dito ang mga mensaheng dala ng isang tulay na malapit sa pamamagitan ng Bluetooth.",
  "settings.conn.bridge_needs_location": "Kailangan ng lokasyon ng mesh bridge",
  "settings.conn.bridge_needs_location_desc":
    "Hinahanap nito ang barangay mo mula sa isang pagtukoy ng lokasyon. Magbigay ng lokasyon para magsimulang magtulay.",
  "settings.conn.grant_location": "Magbigay ng pahintulot sa lokasyon",
  "settings.conn.grant_short": "Ibigay",
  "settings.conn.internet_off": "Naka-off ang internet",
  "settings.conn.internet_off_desc":
    "Gumagamit ng internet ang Tor, ang bridge at ang gateway. I-on ang Fallback sa internet sa ilalim ng Network para magamit ang mga ito.",
  "settings.conn.turn_on": "I-on",
  "settings.conn.turn_off": "I-off",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Naghahanap ng mga device sa malapit at nagpapasa ng mensahe sa pagitan nila. Kung wala ito, hindi gagana ang mesh.",
  "settings.permissions.location": "Lokasyon",
  "settings.permissions.location_desc":
    "Binubuksan ang mga channel ng lugar sa malapit. Kung wala ito, mananatiling sarado ang mga channel na iyon at tuloy lang gaya ng dati ang mesh sa Bluetooth.",
  "settings.permissions.notifications": "Mga Abiso",
  "settings.permissions.notifications_desc":
    "Tumanggap ng alerto para sa bagong mensahe kapag wala sa screen ang Airhop. Kung wala ito, makikita mo lang ang mga ito kapag binuksan mo ang Airhop.",
  "settings.permissions.camera": "Camera",
  "settings.permissions.camera_desc":
    "Nag-i-scan ng QR code at kumukuha ng larawan o video na ipapadala. Kung wala ito, puwede ka pa ring magbahagi ng media mula sa gallery mo.",
  "settings.permissions.photos": "Mga Larawan",
  "settings.permissions.photos_desc":
    "Nagpapadala ng larawan mula sa gallery mo at nagse-save ng natanggap na media. Kung wala ito, puwede ka pa ring kumuha at magpadala ng bagong larawan gamit ang camera.",
  "settings.permissions.microphone": "Mikropono",
  "settings.permissions.microphone_desc":
    "Nagre-record at nagpapadala ng voice note o gumagamit ng live na boses. Kung wala ito, hindi gagana ang voice note at ang live na boses.",
  "settings.permissions.allow": "Ibigay ang pahintulot na ito",
  "settings.permissions.open_settings":
    "Buksan ang mga setting ng sistema para baguhin ang pahintulot na ito",
  "settings.permissions.system": "Sistema",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Trapiko ng mesh",
  "settings.storage.storage_usage": "Paggamit ng imbakan",
  "settings.storage.storage_usage_desc":
    "Mga mensahe, ecash, at naka-cache na attachment",
  "settings.storage.session_usage":
    "Session na ito · {sent} ang naipadala, {received} ang natanggap",
  "settings.storage.cache": "Cache",
  "settings.storage.cache_desc": "{size} na attachment",
  "settings.storage.clear_cache": "Linisin ang cache ng attachment",
  "settings.storage.clear": "Linisin",
  "settings.storage.clear_title": "Linisin ang naka-cache na media?",
  "settings.storage.clear_body":
    "Aalisin sa device na ito ang mga larawan, video, voice note at file, pati ang naipadala at ang natanggap. Hindi na ito maida-download muli: sasabihin iyon ng mga bula nila, at puwede mong hilingin sa nagpadala na ipadala itong muli. Hindi magagalaw ang mga mensahe at ang wallet.",
  "settings.storage.cleared": "Nalinis ang cache",
  "settings.storage.freed": "Nagbakante ng {size}.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Itakda ang anyo sa {value}",
  "settings.font.set_a11y": "Itakda ang monospace na font sa {value}",
  "settings.font.system": "Sistema",
  "settings.font.system_desc":
    "Ginagamit ang default na monospace na font ng device mo",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Makabago at madaling basahin",
  "settings.language.en": "Ingles",
  "settings.language.am": "Amharic",
  "settings.language.ar": "Arabe",
  "settings.language.bn": "Bengali",
  "settings.language.my": "Burmese",
  "settings.language.zh_hans": "Tsino (Pinasimple)",
  "settings.language.zh_hant": "Tsino (Tradisyonal)",
  "settings.language.nl": "Olandes",
  "settings.language.fil": "Filipino",
  "settings.language.fr": "Pranses",
  "settings.language.ka": "Georgiano",
  "settings.language.de": "Aleman",
  "settings.language.hi": "Hindi",
  "settings.language.id": "Indones",
  "settings.language.it": "Italyano",
  "settings.language.ja": "Hapon",
  "settings.language.ko": "Koreano",
  "settings.language.mg": "Malagasy",
  "settings.language.ms": "Malay",
  "settings.language.ne": "Nepali",
  "settings.language.fa": "Persian",
  "settings.language.pl": "Polako",
  "settings.language.pt_br": "Portuges (Brazil)",
  "settings.language.pt_pt": "Portuges (Portugal)",
  "settings.language.pa": "Punjabi",
  "settings.language.ru": "Ruso",
  "settings.language.es": "Espanyol",
  "settings.language.sw": "Swahili",
  "settings.language.sv": "Suweko",
  "settings.language.ta": "Tamil",
  "settings.language.th": "Thai",
  "settings.language.tr": "Turko",
  "settings.language.uk": "Ukranyano",
  "settings.language.ur": "Urdu",
  "settings.language.vi": "Vietnamese",
  "settings.language.pseudo": "Pseudolocale",
  "settings.language.soon": "Malapit nang dumating",
  "settings.language.soon_a11y": "{value}, malapit nang dumating",
  "settings.language.set_a11y": "Itakda ang wika sa {value}",
  "settings.language.pending": "Sa susunod na pagbukas",
  "settings.language.pending_a11y":
    "{value}, iiral sa susunod mong pagbukas ng Airhop",
  "settings.language.phone": "Wika ng telepono",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Buksang muli ngayon",
  "settings.language.rtl_title": "Buksang muli ang Airhop para matapos ito",
  "settings.language.rtl_body":
    "Binabago ng paglipat sa {value} ang direksyon ng pagbasa, at kapag nagsisimula lang ito nakakapagpalit ng direksyon ang Airhop. Isara ito at buksang muli para matapos ang paglipat. Walang mawawala, at mananatiling konektado ang mesh mo hangga't hindi mo ito ginagawa.",
  "settings.theme.light": "Maliwanag",
  "settings.theme.light_desc": "Laging gamitin ang maliwanag na palette",
  "settings.theme.dark": "Madilim",
  "settings.theme.dark_desc": "Laging gamitin ang madilim na palette",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Online",
  "settings.status.online_desc": "Matutuklasan, nag-a-advertise at nag-i-scan",
  "settings.status.away": "Wala rito",
  "settings.status.away_desc":
    "Naka-pause ang mesh, hindi nag-i-scan o nag-a-advertise",
  "settings.status.invisible": "Hindi nakikita",
  "settings.status.invisible_desc":
    "Hindi ina-advertise sa Bluetooth, pero nakikita ka pa rin ng mga teleponong kakonekta nito sa Bluetooth o Wi-Fi",
  "settings.status.title": "Status",
  "settings.status.set_a11y": "Itakda ang status sa {value}",
  "settings.status.edit": "Baguhin ang status",
  "settings.status.desc": "Piliin kung gaano ka kakikita sa mesh.",
  "settings.transfer.identity": "Pagkakakilanlan at mga susi",
  "settings.transfer.identity_desc": "Ang peer ID, username at mga contact mo",
  "settings.transfer.chats": "Mga chat at kasaysayan",
  "settings.transfer.chats_desc":
    "Mga usapan, grupo, at channel na sinalihan mo",
  "settings.transfer.chats_without":
    "Ang mga channel at grupo mo, nang wala ang mga mensahe nila",
  "settings.transfer.wallet": "Balanse ng wallet",
  "settings.transfer.wallet_desc": "Ecash at kasaysayan ng transaksyon",
  "settings.transfer.title": "Ilipat sa bagong telepono",
  "settings.transfer.desc":
    "Ilipat ang pagkakakilanlan, mga chat at wallet mo sa ibang device",
  "settings.transfer.intro":
    "Sa bagong telepono, buksan ang Airhop at piliin ang “Maglipat mula sa ibang telepono”. Kailangang nasa iisang Wi-Fi o hotspot ang dalawang telepono, hindi sa internet.",
  "settings.transfer.erase_note":
    "Kapag nasa bagong telepono na ang lahat, lilinisin ang teleponong ito. Hindi kasamang ililipat ang mga larawan at file.",
  "settings.transfer.auth_prompt":
    "Kumpirmahing ikaw ito para ilipat ang pagkakakilanlan mo",
  "settings.transfer.scan_title": "I-scan ang code sa bagong telepono mo",
  "settings.transfer.aim": "Itutok ang camera sa code sa bagong telepono mo",
  "settings.transfer.wrong_code":
    "Code iyan ng isang contact. I-scan ang code sa bagong telepono mo.",
  "settings.transfer.camera_off_body":
    "Payagan ang pag-access sa camera sa Mga Setting para ma-scan ang code sa bagong telepono mo.",
  "settings.transfer.confirm_title": "Ilipat sa teleponong ito?",
  "settings.transfer.verify_body":
    "Dapat ipinapakita rin ng bagong telepono mo ang parehong mga salitang ito. Lilipat doon ang lahat ng narito, saka lilinisin ang teleponong ito.",
  "settings.transfer.confirm_cta": "Ilipat",
  "settings.transfer.waiting_confirm": "Kumpirmahin sa bagong telepono mo",
  "settings.transfer.connecting": "Kumokonekta sa bagong telepono mo",
  "settings.transfer.connecting_hint":
    "Kung magtanong ang teleponong ito tungkol sa paghahanap ng mga device sa lokal na network mo, payagan ito.",
  "settings.transfer.sending": "Inililipat {percent}%",
  "settings.transfer.keep_open":
    "Panatilihing bukas ang dalawang telepono hanggang matapos ito.",
  "settings.transfer.finishing": "Tinatapos sa bagong telepono mo",
  "settings.transfer.erasing": "Nililinis ang teleponong ito",
  "settings.transfer.done_title": "Nailipat na",
  "settings.transfer.done_body":
    "Nasa bagong telepono mo na ang pagkakakilanlan mo, at nalinis na ang teleponong ito.",
  "settings.transfer.failed_title": "Hindi natapos ang paglipat",
  "settings.transfer.failed_unreachable":
    "Hindi maabot ang bagong telepono mo. Ilagay ang dalawang telepono sa iisang Wi-Fi, o i-on ang hotspot sa isa at kumonekta rito mula sa isa pa.",
  "settings.transfer.failed_permission":
    "Kailangan ng Airhop ng access sa lokal na network para maabot ang bagong telepono mo. Payagan ito sa Mga Setting, tapos subukan ulit.",
  "settings.transfer.failed_wrong_phone":
    "Hindi ang teleponong sumagot ang may-ari ng code na na-scan mo.",
  "settings.transfer.failed_incompatible":
    "Mas lumang Airhop ang nasa bagong telepono mo. I-update ito, tapos subukan ulit.",
  "settings.transfer.failed_cancelled":
    "Kinansela ang paglipat sa bagong telepono mo.",
  "settings.transfer.failed_storage":
    "Hindi na-save ng bagong telepono mo ang lahat.",
  "settings.transfer.failed_interrupted":
    "Naputol ang koneksyon bago naipadala ang lahat.",
  "settings.transfer.unchanged":
    "Walang nailipat, at gumagana ang teleponong ito gaya ng dati.",
  "settings.transfer.unconfirmed_title": "Natapos ba ang paglipat?",
  "settings.transfer.unconfirmed_body":
    "Nawalan ng ugnayan ang teleponong ito sa bago mo bago ito nakumpirma. Kung ipinapakita ng bagong telepono mo ang pangalan mo, linisin ang teleponong ito. Kung hindi, patuloy na gamitin ito at subukan ulit.",
  "settings.transfer.erase_cta": "Linisin ang teleponong ito",
  "settings.transfer.keep_cta": "Patuloy na gamitin ang teleponong ito",
  "settings.qr.permission_label": "Pag-access sa larawan",
  "settings.qr.permission_purpose": "i-save ang QR code mo",
  "settings.qr.saved": "Na-save",
  "settings.qr.saved_body": "Na-save ang QR code sa photo library mo.",
  "settings.qr.save_failed": "Hindi na-save",
  "settings.qr.save_failed_body": "Hindi na-save ang QR code. Subukan ulit.",
  "settings.qr.share_message": "Idagdag mo ako sa Airhop",
  "settings.qr.share_body":
    "Idagdag mo ako sa Airhop — pribadong pag-mensahe sa mesh, offline muna.",
  "settings.qr.show_short": "Ipakita ang QR",
  "settings.qr.title": "Ang QR code mo",
  "settings.qr.note":
    "Naglalaman ito ng mga pampubliko mong susi, na nagpapahintulot sa iba na mag-mensahe sa iyo mula saanman. Ibahagi ito sa mga taong pinagkakatiwalaan mo lang. Hindi ito magbabago maliban kung buburahin mo ang pagkakakilanlan mo.",
  "settings.qr.code_label": "Contact code",
  "settings.qr.copy_code": "Kopyahin ang contact code",
  "settings.qr.share": "Ibahagi ang QR code",
  "settings.qr.share_short": "Ibahagi ang QR",
  "settings.qr.download": "I-download ang QR code",
  "settings.qr.download_short": "I-download ang QR",
  "settings.qr.show": "Ipakita ang QR code",
  "settings.wipe.trigger": "Simulan ang panic wipe",
  "settings.wipe.trigger_desc":
    "Mag-tap nang tatlong beses para agad maglinis nang walang kumpirmasyon",
  "settings.wipe.title": "Panic wipe",
  "settings.wipe.now": "Maglinis na",
  "settings.wipe.desc": "Agad na winawasak ang lahat ng susi, mensahe at ecash",
  "settings.wipe.body":
    "Agad nitong wawasakin ang lahat ng susi, mensahe at ecash mo. Hindi ito maibabalik. Mananatili roon ang mga larawang na-save mo sa gallery.",
  "settings.wipe.in_progress": "Naglilinis",
  "settings.wipe.in_progress_body":
    "Winawasak ang mga susi, mensahe at file mo. Ilang segundo lang ito at natatapos nang mag-isa kahit isara ang app.",
  "settings.wipe.keys_failed": "Hindi nawasak ang mga susi",
  "settings.wipe.keys_failed_body":
    "Wala na ang mga mensahe, contact at wallet mo, pero tumanggi ang device na bitawan ang mga susi mo. I-unlock ang device, saka buksan ulit ang Airhop para matapos ang paglilinis.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Kontakin kami",
  "settings.help.contact_a11y": "Mag-email sa {address}",
  "settings.help.bug": "Mag-ulat ng bug",
  "settings.help.bug_desc": "Magbukas ng issue sa GitHub",
  "settings.help.bug_a11y": "Mag-ulat ng bug sa GitHub",
  "settings.help.faq": "Mga madalas itanong",
  "settings.help.faq_desc": "Mga sagot sa karaniwang tanong",
  "settings.help.faq_a11y": "Buksan ang FAQ",
  "settings.help.terms_desc": "Paano maaaring gamitin ang Airhop",
  "settings.help.terms_a11y": "Buksan ang Mga Tuntunin ng Serbisyo",
  "settings.help.privacy_desc": "Ang hindi namin kinokolekta",
  "settings.help.privacy_a11y": "Buksan ang Patakaran sa Privacy",

  // ---- Settings: support ----
  "settings.support.card": "Card o UPI",
  "settings.support.card_desc": "Netbanking at mga wallet, sa buong mundo",
  "settings.support.card_a11y":
    "Sumuporta sa pamamagitan ng card, UPI, netbanking, o wallet",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Buwanan o minsanan, walang bayad sa platform",
  "settings.support.sponsors_a11y":
    "Sumuporta sa pamamagitan ng GitHub Sponsors",
  "settings.support.note":
    "Ginagawa ko ang Airhop sa libreng oras ko. Walang mamumuhunan at walang ad. Kung kapaki-pakinabang ito sa iyo, malaki ang naitutulong ng isang ambag para tuloy-tuloy ang pagbuo. Mananatiling libre ang bawat feature anuman ang mangyari.",

  // ---- Settings: about and version ----
  "settings.about.version": "Bersyon",
  "settings.about.version_desc": "Kasalukuyang release",
  "settings.about.version_a11y": "Tingnan ang bersyon at maghanap ng update",
  "settings.about.release_notes": "Mga tala ng release",
  "settings.about.release_notes_desc": "Ano ang bago sa pinakahuling release",
  "settings.about.release_notes_a11y":
    "Buksan ang pinakahuling mga tala ng release sa GitHub",
  "settings.about.source": "Source code",
  "settings.about.source_a11y": "Buksan ang source code sa GitHub",
  "settings.about.licenses": "Mga lisensya ng open source",
  "settings.about.open_repo": "Buksan ang repositoryo ng {name}",
  "settings.about.licenses_desc": "Mga open source na pakete ng ibang partido",
  "settings.about.licenses_a11y": "Tingnan ang mga lisensya ng ibang partido",
  "settings.version.codename": "Pangalang kodigo",
  "settings.version.checking": "Sinusuri",
  "settings.version.check": "Maghanap ng update",
  "settings.version.checking_title": "Naghahanap ng update",
  "settings.version.up_to_date": "Nasa pinakabagong bersyon ka.",
  "settings.version.release_notes": "Tingnan ang mga tala ng release",
  "settings.version.credit": "Ginawa nang may {heart} ni {author}",
  "settings.version.heart_a11y": "pagmamahal",
  "settings.version.number": "Bersyon {version}",
  "settings.version.update_to": "Mag-update sa {version}",
  "settings.version.update_to_a11y": "Mag-update sa bersyon {version}",
  "settings.version.released_under": "Inilabas sa ilalim ng {license}",
  "settings.version.notes_a11y":
    "Tingnan ang mga tala ng release para sa bersyon {version}",
  "settings.version.tor_paused":
    "Naka-pause ang paghahanap ng update habang naka-on ang Tor, para hindi nito mabunyag ang IP mo. Tingnan ang pahina ng mga release sa isang browser.",
  "settings.version.internet_off":
    "Naka-pause ang mga update habang naka-off ang internet. I-on ang {setting} sa Settings.",
  "settings.version.check_failed":
    "Hindi nakapaghanap ng update. Suriin ang koneksyon mo at subukan ulit.",
  "settings.version.downloading": "Nagda-download {percent}%",
  "settings.version.install": "I-install",
  "settings.version.download_failed":
    "Nabigo ang pag-download. Suriin ang iyong koneksyon at subukan ulit.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{size} ang {kind}, lampas sa limitasyong {cap}.",
  "transfer.failed.malformed":
    "May attachment na dumating nang sira at hindi nabuksan. Hilingin sa kanilang ipadala itong muli.",
  "transfer.failed.unsupported_type":
    "May attachment na dumating sa format na hindi mabuksan ng app na ito.",
  "transfer.failed.type_mismatch":
    "May attachment na tinanggihan: hindi tugma ang laman nito sa uri ng file na inaangkin nito.",
  "transfer.failed.storage":
    "May attachment na dumating pero hindi na-save. Suriin ang libreng espasyo mo.",
  "transfer.badge.waiting": "Naghihintay · {name}",
  "transfer.badge.sending": "Ipinapadala ang {name}",
  "transfer.badge.receiving": "Tinatanggap ang {name}",
  "transfer.kind.photo": "Larawan",
  "transfer.kind.video": "Video",
  "transfer.kind.voice": "Voice note",
  "transfer.this.photo": "Ang larawang ito",
  "transfer.this.video": "Ang video na ito",
  "transfer.this.voice": "Ang voice note na ito",
  "transfer.this.file": "Ang file na ito",
  "transfer.kind.document": "Dokumento",
  "transfer.kind.voice_preview": "Voice note",
  "transfer.kind.photo_preview": "Larawan",
  "transfer.kind.video_preview": "Video",
  "transfer.kind.document_preview": "Dokumento",

  // ---- System notifications ----
  "notif.channel.messages": "Mga Mensahe",
  "notif.channel.nearby": "Mga peer sa malapit",
  "notif.channel.nearby_desc":
    "Paminsan-minsang paalala kapag may natagpuang tao ang mesh sa saklaw ng Bluetooth.",
  "notif.channel.ring": "Tawag",
  "notif.channel.ring_desc":
    "Mga alerto mula sa mga kontaktong pinayagan mong tumawag sa iyo.",
  "notif.nearby.body":
    "Nasa saklaw ng Bluetooth ngayon. I-tap para buksan ang mesh.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "May isang tao",
  "notif.notice_urgent": "Mahalagang paskil · {content}",
  "notif.notice": "Paskil · {content}",
  "notif.incoming_file": "Papasok na file",
  "notif.preview.photo": "📷 Larawan",
  "notif.preview.voice": "🎤 Voice note",
  "notif.preview.video": "🎥 Video",
  "notif.preview.document": "📄 Dokumento",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Bagong mensahe",
  "notif.hidden.channel": "Bagong aktibidad",
  "notif.hidden.mention": "Binanggit ka",
  "notif.mention.title": "Binanggit ka ni {sender}",
  "notif.ring.hidden": "Tawag",
  "notif.ring.title": "Tinatawagan ka ni {sender}",
  "notif.ring.body": "Suriin ang iyong mga mensahe",
  "notif.action.reply": "Sumagot",
  "notif.action.send": "Ipadala",
  "notif.action.mark_read": "Markahang nabasa",
  "notif.reply.failed_title": "Hindi naipadala",
  "notif.reply.failed_body":
    "Hindi naipadala ang sagot mo sa {chat}. Buksan ang chat para subukan ulit.",
  "notif.reply.held_title": "Naghihintay maipadala",
  "notif.reply.held_body":
    "Maipapadala ang sagot mo sa {chat} kapag tumatakbo na ang Airhop.",
  "notif.reply.cut_title": "Bahagyang naipadala",
  "notif.reply.cut_body":
    "Masyadong mahaba ang sagot mo sa {chat}, kaya hindi naipadala ang dulo nito.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} minuto ang nakalipas",
    other: "{count} minuto ang nakalipas",
  },
  "format.hours_ago": {
    one: "{count} oras ang nakalipas",
    other: "{count} oras ang nakalipas",
  },
  "format.days_ago": {
    one: "{count} araw ang nakalipas",
    other: "{count} araw ang nakalipas",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Ipakita ang {count} pa",
    other: "Ipakita ang {count} pa",
  },
  "chat.channels.show_more_a11y": {
    one: "Ipakita ang {count} pang default na channel",
    other: "Ipakita ang {count} pang default na channel",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} hindi pa nababasa",
    other: "{label}, {count} hindi pa nababasa",
  },
  "a11y.new_count": {
    one: "{label}, {count} bago",
    other: "{label}, {count} bago",
  },
  "chat.a11y.unread": {
    one: "{count} hindi pa nababasa",
    other: "{count} hindi pa nababasa",
  },
  "chat.thread.length_left": {
    one: "{count} ang natitira",
    other: "{count} ang natitira",
  },
  "settings.general.retention_days": {
    one: "{count} araw",
    other: "{count} araw",
  },
  "chat.info.group_reach": {
    one: "{reachable} sa {count} miyembro ang maaabot",
    other: "{reachable} sa {count} miyembro ang maaabot",
  },
  "chat.group_members": {
    one: "Pribadong grupo  ·  {count} miyembro",
    other: "Pribadong grupo  ·  {count} miyembro",
  },
  "chat.select.count": {
    one: "{count} ang napili",
    other: "{count} ang napili",
  },
  "chat.select.forward": {
    one: "I-forward ang {count} mensahe",
    other: "I-forward ang {count} mensahe",
  },
  "chat.forward.too_many_public": {
    one: "Nagpapakita lang ang pampublikong kuwarto ng {count} sunod-sunod na mensahe mula sa isang tao, kaya mawawala ang iba. Magpasa ng mas kaunti sa bawat pagkakataon.",
    other:
      "Nagpapakita lang ang pampublikong kuwarto ng {count} sunod-sunod na mensahe mula sa isang tao, kaya mawawala ang iba. Magpasa ng mas kaunti sa bawat pagkakataon.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} ang nagsasalita",
    other: "{count} ang nagsasalita",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "{count} pa ang naghihintay maipadala",
    other: "{count} pa ang naghihintay maipadala",
  },
  "chat.thread.across_bridge": {
    one: "{count} tao sa kabila ng tulay",
    other: "{count} tao sa kabila ng tulay",
  },
  "chat.thread.go_back_unread": {
    one: "Bumalik, {count} ang hindi pa nababasa",
    other: "Bumalik, {count} ang hindi pa nababasa",
  },
  "chat.thread.notices_new": {
    one: "Mga paskil para sa channel na ito, {count} ang bago",
    other: "Mga paskil para sa channel na ito, {count} ang bago",
  },
  "chat.thread.jump_latest_new": {
    one: "Tumalon sa pinakabagong mensahe, {count} ang bago",
    other: "Tumalon sa pinakabagong mensahe, {count} ang bago",
  },
  "chat.board.urgent_many": {
    one: "{count} bagong mahalagang paskil · buksan ang Mga paskil",
    other: "{count} bagong mahalagang paskil · buksan ang Mga paskil",
  },
  "chat.info.add_count": {
    one: "Magdagdag ng {count}",
    other: "Magdagdag ng {count}",
  },
  "chat.notices.fades_in_hours": {
    one: "kukupas sa loob ng {count} oras",
    other: "kukupas sa loob ng {count} oras",
  },
  "chat.notices.fades_in_days": {
    one: "kukupas sa loob ng {count} araw",
    other: "kukupas sa loob ng {count} araw",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "May {count} abiso sa listahang ito. Kapag nilinis, dito lang naaalis ang mga ito, at nananatiling hindi pa nababasa ang mga mensahe sa kani-kanilang usapan. Kapag minarkahang nabasa lahat, nalilinis pareho.",
    other:
      "May {count} abiso sa listahang ito. Kapag nilinis, dito lang naaalis ang mga ito, at nananatiling hindi pa nababasa ang mga mensahe sa kani-kanilang usapan. Kapag minarkahang nabasa lahat, nalilinis pareho.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Linisin ang {count} abiso",
    other: "Linisin ang {count} abiso",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} peer ang nasa saklaw",
    other: "{count} peer ang nasa saklaw",
  },
  "mesh.peer.hops_away": {
    one: "{count} hop ang layo",
    other: "{count} hop ang layo",
  },
  "chat.presence.active": {
    one: "{count} ang aktibo",
    other: "{count} ang aktibo",
  },
  "chat.presence.nearby": {
    one: "{count} ang malapit",
    other: "{count} ang malapit",
  },
  "chat.presence.members": {
    one: "{count} miyembro",
    other: "{count} miyembro",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Naka-on ang mesh bridge · {count} tao sa kabila ng tulay",
    other: "Naka-on ang mesh bridge · {count} tao sa kabila ng tulay",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Nahahati ang balanse sa {count} mint. Ilipat ito sa isa.",
    other: "Nahahati ang balanse sa {count} mint. Ilipat ito sa isa.",
  },
  "wallet.mint.remove_pending": {
    one: "Hindi pa naaayos ang {count} bayad sa {mint}. Kapag inalis ang mint, iiwan na ito, kasama ang anumang maibabalik pa sana nito.",
    other:
      "Hindi pa naaayos ang {count} bayad sa {mint}. Kapag inalis ang mint, iiwan na ang mga ito, kasama ang anumang maibabalik pa sana ng mga ito.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} top-up ang naghihintay ng bayad. Sinusuri muli sa tuwing bubuksan ang app.",
    other:
      "{count} top-up ang naghihintay ng bayad. Sinusuri muli sa tuwing bubuksan ang app.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Nabawi ang {count} hindi pa nagagastos na barya mula sa {mints}.",
    other: "Nabawi ang {count} hindi pa nagagastos na barya mula sa {mints}.",
  },
  "wallet.backup.already_held": {
    one: "Nasa wallet na ito ang {count} nahanap na barya, kaya hindi na ito binilang ulit.",
    other:
      "Nasa wallet na ito ang {count} nahanap na barya, kaya hindi na binilang ulit ang mga ito.",
  },
  "wallet.backup.already_spent": {
    one: "May natagpuang {count} barya pero nagastos na, kaya walang na-kredito. Normal iyon: nananatili sa talaan ng mint ang bawat baryang nagastos mo kailanman.",
    other:
      "May natagpuang {count} barya pero nagastos na, kaya walang na-kredito. Normal iyon: nananatili sa talaan ng mint ang bawat baryang nagastos mo kailanman.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Ipakita ang {count} pa",
    other: "Ipakita ang {count} pa",
  },
  "wallet.activity.show_more_a11y": {
    one: "Ipakita ang {count} pang bayad",
    other: "Ipakita ang {count} pang bayad",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} hindi pa nakumpirma",
    other: "{count} hindi pa nakumpirma",
  },
  "wallet.send.stale_fee_note": {
    one: "Huling sinuri ang mga bayarin {count} araw ang nakalipas. Kung itinaas ng mint na ito ang bayarin nito mula noon, maaaring bahagyang mas mahal ang padala.",
    other:
      "Huling sinuri ang mga bayarin {count} araw ang nakalipas. Kung itinaas ng mint na ito ang bayarin nito mula noon, maaaring bahagyang mas mahal ang padala.",
  },
  "wallet.spent_removed_detail": {
    one: "Nagastos na ang {count} barya at inalis na.",
    other: "Nagastos na ang {count} barya at inalis na.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "{count} bukas na link ng radyo",
    other: "{count} bukas na link ng radyo",
  },
  "settings.general.undo_seconds": {
    one: "{count} segundo",
    other: "{count} segundo",
  },
  "settings.network.custom_added": {
    one: "{count} sa {max} ang naidagdag",
    other: "{count} sa {max} ang naidagdag",
  },
  "settings.network.relay_limit": {
    one: "Puwede kang magdagdag ng {count} relay. Mag-alis ng isa para makapagdagdag ng iba.",
    other:
      "Puwede kang magdagdag ng {count} relay. Mag-alis ng isa para makapagdagdag ng iba.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} transfer",
    other: "{count} transfer",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} porsyento. Buksan ang usapan.",
    other: "{label}, {count} porsyento. Buksan ang usapan.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "May malapit na tao",
    one: "{count} tao ang malapit",
    other: "{count} tao ang malapit",
  },
};

export const fil = { strings, plurals };

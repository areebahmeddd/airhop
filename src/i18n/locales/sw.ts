// sw: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Rudi",
  "common.close": "Funga",
  "common.cancel": "Ghairi",
  "common.ok": "Sawa",
  "common.done": "Imekamilika",
  "common.continue": "Endelea",
  "common.try_again": "Jaribu tena",
  "common.camera_failed": "Imeshindwa kufungua kamera",
  "common.add": "Ongeza",
  "common.remove": "Ondoa",
  "common.delete": "Futa",
  "common.copy": "Nakili",
  "common.copied": "Imenakiliwa",
  "common.share": "Shiriki",
  "common.settings": "Mipangilio",
  "common.on": "Imewashwa",
  "common.off": "Imezimwa",

  // ---- Dates ----
  "format.today": "Leo",
  "format.yesterday": "Jana",
  "format.just_now": "sasa hivi",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Gumzo",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Pochi",
  "nav.tab.profile": "Wewe",
  "a11y.tab.new_peers": "{label}, kuna mtu mpya karibu",
  "nav.notifications": "Arifa",
  "chat.subtab.channels": "Vituo",
  "chat.subtab.direct": "Moja kwa moja",
  "chat.subtab.dms": "Jumbe za moja kwa moja",
  "chat.search.placeholder": "Tafuta kwenye gumzo…",
  "chat.search.a11y": "Tafuta kwenye gumzo na jumbe",
  "chat.search.close": "Funga utafutaji",
  "chat.search.clear": "Futa utafutaji",
  "chat.filter.a11y": "Chuja mazungumzo",
  "chat.filter.all": "Yote",
  "chat.filter.unread": "Hayajasomwa",
  "chat.filter.groups": "Vikundi",
  "chat.filter.verified": "Amethibitishwa",
  "chat.filter.nearby": "Karibu",
  "chat.filter.private": "Faragha",
  "chat.filter.none": "Hakuna mazungumzo yanayolingana na kichujio hiki",
  "mesh.view.radar": "Mwonekano wa rada",
  "mesh.view.list": "Mwonekano wa orodha",
  "mesh.view.radar_short": "Rada",
  "mesh.view.list_short": "Orodha",

  // ---- Legal document names ----
  "legal.last_updated": "Ilisasishwa mwisho: {date}",
  "legal.terms": "Masharti ya Huduma",
  "legal.privacy": "Sera ya Faragha",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Mawasiliano ya mesh yenye faragha",
  "onboarding.welcome.cta": "Anza",
  "onboarding.welcome.cta_hint":
    "Kubali masharti yaliyo hapa chini ili kuendelea",
  "onboarding.welcome.consent_a11y":
    "Kubali Masharti ya Huduma na Sera ya Faragha",
  "onboarding.welcome.open_terms": "Fungua Masharti ya Huduma",
  "onboarding.welcome.open_privacy": "Fungua Sera ya Faragha",
  "onboarding.welcome.consent":
    "Kwa kugusa {cta}, unakubali {terms} na {privacy} zetu.",
  "onboarding.welcome.transfer": "Hamisha kutoka simu nyingine",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Inatengeneza utambulisho wako",
  "onboarding.identity.body":
    "Inatengeneza funguo zako za kriptografia kwenye kifaa hiki.\nHakuna kinachotumwa popote.",
  "onboarding.identity.failed_heading": "Funguo zako hazikuweza kutengenezwa",
  "onboarding.identity.failed_body":
    "Kifaa hiki hakikuruhusu Airhop kuzihifadhi kwa usalama. Jaribu tena, au washa upya simu yako kisha fungua Airhop tena.",
  "onboarding.identity.steps_list_a11y":
    "Hatua: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Inatengeneza jozi tuli ya funguo za X25519",
  "onboarding.identity.step.ed25519":
    "Inatengeneza jozi ya funguo za kutia saini za Ed25519",
  "onboarding.identity.step.keychain":
    "Inahifadhi funguo kwenye kihifadhi funguo cha mfumo",
  "onboarding.identity.step.peer_id": "Inatoa kitambulisho cha peer",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Jina lako kwenye mesh",
  "onboarding.username.peer_id": "Kitambulisho cha peer",
  "onboarding.username.card_full_a11y":
    "Jina lako kwenye mesh ni {username}. Kitambulisho cha peer {peerID}. Algoriti: {algorithm}. Hifadhi: {storage}. Akaunti inahitajika: {account}.",
  "onboarding.username.explanation":
    "Jina hili la mtumiaji linatokana moja kwa moja na ufunguo wako wa umma. Ni lilelile kwenye kila kifaa kinachoona kitambulisho chako cha peer.",
  "onboarding.username.cta": "Ingia Airhop",
  "onboarding.username.prop.algorithm": "Algoriti",
  "onboarding.username.prop.storage": "Hifadhi",
  "onboarding.username.prop.storage_value": "Kihifadhi funguo cha mfumo pekee",
  "onboarding.username.prop.account": "Akaunti inahitajika",
  "onboarding.username.prop.account_value": "Hakuna",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Hamisha kutoka simu nyingine",
  "onboarding.transfer.preparing": "Inajiandaa",
  "onboarding.transfer.scan_heading":
    "Changanua msimbo huu kwa simu yako ya zamani",
  "onboarding.transfer.step_open": "Fungua Airhop kwenye simu yako ya zamani",
  "onboarding.transfer.step_go": "Nenda kwenye {tab}, kisha {row}",
  "onboarding.transfer.step_scan": "Ielekeze kwenye msimbo huu",
  "onboarding.transfer.network_note":
    "Simu zote mbili zinahitaji Wi-Fi moja au hotspot. Hakuna kinachopita kwenye intaneti.",
  "onboarding.transfer.qr_a11y":
    "Msimbo wa uhamisho. Uchanganue kwa Airhop kwenye simu yako ya zamani.",
  "onboarding.transfer.offline_title": "Unganisha kwenye Wi-Fi",
  "onboarding.transfer.offline_body":
    "Weka simu zote mbili kwenye Wi-Fi moja, au washa hotspot kwenye moja na ujiunge nayo kutoka nyingine. Intaneti haihitajiki.",
  "onboarding.transfer.incoming": "Inahamisha {name}",
  "onboarding.transfer.confirm_title": "Angalia simu yako ya zamani",
  "onboarding.transfer.confirm_body":
    "Simu yako ya zamani inapaswa kuonyesha maneno haya haya. Ikionyesha maneno tofauti, au isionyeshe yoyote, ghairi.",
  "onboarding.transfer.confirm_cta": "Yanalingana",
  "onboarding.transfer.waiting_old":
    "Gusa “{action}” kwenye simu yako ya zamani",
  "onboarding.transfer.receiving": "Inapokea {percent}%",
  "onboarding.transfer.saving": "Inahifadhi kwenye simu hii",
  "onboarding.transfer.releasing": "Inakamilisha kwenye simu yako ya zamani",
  "onboarding.transfer.keep_open":
    "Acha simu zote mbili wazi hadi hili likamilike.",
  "onboarding.transfer.check_title": "Angalia simu yako ya zamani",
  "onboarding.transfer.check_body":
    "Kila kitu kiko kwenye simu hii. Kabla ya kuendelea, hakikisha simu yako ya zamani inaonyesha kwamba imefutwa, au uchague Futa simu hii kwenye simu hiyo.",
  "onboarding.transfer.failed_title": "Uhamisho haukukamilika",
  "onboarding.transfer.failed_cancelled":
    "Uhamisho ulighairiwa kwenye simu yako ya zamani. Hakuna kilichohifadhiwa hapa.",
  "onboarding.transfer.failed_interrupted":
    "Muunganisho ulikatika. Hakuna kilichohifadhiwa hapa.",
  "onboarding.transfer.failed_storage":
    "Simu hii haikuweza kuhifadhi kilichowasili, kwa hivyo hakuna kilichobakishwa.",
  "onboarding.transfer.failed_incompatible":
    "Simu yako ya zamani ina toleo jipya zaidi la Airhop. Sasisha simu hii, kisha jaribu tena.",
  "onboarding.transfer.failed_unavailable":
    "Simu hii haiwezi kufungua muunganisho wa mtandao wa ndani.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Karibu Airhop!",
  "onboarding.hello.p1":
    "Airhop imejengwa juu ya bitchat kama mradi wa pembeni unaojitegemea wenye msimbo huria. Hauhusiani na wala hauidhinishwi na mradi wa bitchat, wala si nakala ya programu au huduma yoyote iliyopo, ni kitu tu ninachofurahia kujenga na kushiriki na jamii.",
  "onboarding.hello.p2":
    "Hili ni toleo la kwanza kwa iOS na Android, kwa hivyo ingawa nimelijaribu na marafiki, huenda ukakutana na hitilafu chache. Ikitokea hivyo, au ukiwa na wazo la kipengele, ningependa kusikia. Fungua suala kwenye {github} au nitumie barua pepe kwenye {email}.",
  "onboarding.hello.p3":
    "Kama Airhop inakufaa, fikiria kuacha nyota kwenye {github} au uhakiki kwenye {store}. Hilo husaidia watu wengi zaidi kuugundua mradi huu. Asante kwa kujaribu!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Kabla simu yako haijauliza",
  "onboarding.primer.lede":
    "Hivi ndivyo kila kimoja kinavyofanya, na kisichofanya.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Hutafuta vifaa vilivyo karibu na kupitisha jumbe kati yake. Hivi ndivyo mesh inavyoundwa, na hufanya kazi bila muunganisho wa intaneti.",
  "onboarding.primer.location.title": "Mahali",
  "onboarding.primer.location.body":
    "Hukuweka kwenye vituo vya eneo lililo karibu, kuanzia mtaa mmoja hadi kanda nzima. Airhop haikufuatilii kamwe, na mahali ulipo hasa hapatoki kamwe kwenye kifaa chako.",
  "onboarding.primer.notifications.title": "Arifa",
  "onboarding.primer.notifications.body":
    "Pokea taarifa za jumbe mpya hata programu ikiwa imefungwa. Arifa hutengenezwa hapa kwenye kifaa chako, bila seva yoyote kuhusika.",
  "onboarding.primer.footnote":
    "Unaweza kukataa. Jumbe bado husafiri kupitia intaneti, na unaweza kubadili mawazo baadaye kwenye Mipangilio.",
  "onboarding.primer.cta_a11y": "Endelea kwenye maombi ya ruhusa",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Ufikiaji wa Bluetooth",
  "permission.bluetooth.purpose": "kugundua vifaa vilivyo karibu kupitia mesh",
  "permission.location.label": "Ufikiaji wa mahali",
  "permission.location.purpose":
    "kufikia vituo vya mahali nje ya masafa ya Bluetooth",
  "permission.open_settings": "Fungua Mipangilio",
  "permission.not_now": "Si sasa",
  "permission.blocked_title": "{label} imezimwa",
  "permission.blocked_body": "Iwashe kwenye Mipangilio ili {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Kuna kilichoenda vibaya",
  "error.boundary.body":
    "Airhop imekumbana na tatizo lisilotarajiwa na imelazimika kusitisha kile ilichokuwa ikionyesha.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Imeshindwa kufungua funguo zako",
  "launch.keys_unreadable_body":
    "Simu yako haikufungua funguo za Airhop. Ifungue simu, kisha ujaribu tena.",
  "launch.start_over": "Futa na uanze upya",
  "launch.start_over_confirm_title": "Futa simu hii?",
  "launch.start_over_confirm_body":
    "Utambulisho, jumbe, anwani na pochi yako kwenye simu hii vinaharibiwa, na unaanza upya kama mtu mpya. Hili haliwezi kutenduliwa.",

  // ---- App lock ----
  "lock.title": "Airhop imefungwa",
  "lock.body": "Ifungue kwa kufuli ya skrini ya simu yako.",
  "lock.unlock": "Fungua",
  "lock.auth_prompt": "Thibitisha kuwa ni wewe ili kufungua Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Vituo vya kawaida",
  "chat.channels.yours": "Vituo vyako",
  "chat.channels.none": "Bado hakuna kituo",
  "chat.channels.none_hint":
    "Gusa {plus} hapo juu ili kujiunga au kutengeneza kimoja.",
  "chat.channels.none_desc":
    "Bado hakuna kituo. Tumia kitufe cha kuongeza kwenye kichwa ili kujiunga au kutengeneza kimoja.",
  "chat.channels.show_fewer": "Onyesha vituo vichache vya kawaida",
  "chat.channels.show_less": "Onyesha kidogo",
  "chat.channels.info": "Taarifa za kituo",
  "chat.channels.pin": "Bandika kituo",
  "chat.channels.unpin": "Ondoa ubandikaji wa kituo",
  "chat.channels.mute": "Nyamazisha kituo",
  "chat.channels.unmute": "Ondoa unyamazishaji wa kituo",
  "chat.channels.leave": "Ondoka kwenye kituo",
  "chat.channels.leave_confirm": "Ondoka",
  "chat.channels.clear_body":
    "Ufute jumbe zote kwenye {name}? Hili haliwezi kutenduliwa.",
  "chat.channels.leave_body":
    "Uondoke kwenye {name}? Utaacha kupokea jumbe zake, na historia yake itaondolewa kwenye kifaa hiki.",
  "chat.channels.more_options": "Chaguo zaidi za {name}",
  "chat.channels.teleported_tag": "{level}  ·  amehamishwa",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Futa gumzo",
  "chat.dm.remove_contact": "Ondoa anwani",
  "chat.dm.block": "Zuia peer huyu",
  "chat.dm.block_confirm": "Zuia",
  "chat.dm.delete": "Futa gumzo",
  "chat.dm.delete_body":
    "Hii huondoa mazungumzo kwenye orodha yako na kufuta jumbe zake. Anwani hubaki, na ujumbe mpya kutoka kwake huanzisha gumzo jipya.",
  "chat.dm.in_range": "ndani ya masafa",
  "chat.dm.row_hint": "Gusa mara mbili na ushikilie kwa chaguo zaidi",
  "chat.channels.row_hint": "Gusa mara mbili na ushikilie kwa chaguo zaidi",
  "chat.draft_preview": "Rasimu: {draft}",
  "chat.dm.none": "Hakuna jumbe za moja kwa moja",
  "chat.dm.none_desc":
    "Nenda kwenye kichupo cha Mesh na uguse peer ili kuanzisha ujumbe wa moja kwa moja uliosimbwa.",
  "chat.dm.contact_info": "Taarifa za anwani",
  "chat.group.info": "Taarifa za kikundi",
  "chat.dm.pin": "Bandika gumzo",
  "chat.dm.unpin": "Ondoa ubandikaji wa gumzo",
  "chat.pin_limit": "Gumzo zisizozidi {max} zinaweza kubandikwa",
  "chat.pin_limit_body": "Bandua moja ili kupata nafasi.",
  "chat.dm.mute": "Nyamazisha gumzo",
  "chat.dm.unmute": "Ondoa unyamazishaji wa gumzo",
  "chat.dm.clear_body":
    "Ufute jumbe zote na {name}? Hili haliwezi kutenduliwa.",
  "chat.dm.remove_contact_body":
    "Umwondoe {name}? Hii hufuta mazungumzo na kusahau anwani. Bado anaweza kukufikia akikutumia ujumbe tena.",
  "chat.dm.block_body":
    "Umzuie {name}? Hutamwona kwenye kichupo cha Mesh wala kupokea jumbe kutoka kwake, hata akiwa karibu.",
  "chat.dm.more_options": "Chaguo zaidi za {name}",
  "chat.dm.remove_contact_short": "Ondoa anwani",
  "chat.dm.block_short": "Zuia anwani",
  "chat.dm.signing_key_refused":
    "Mtu aliwasilisha ufunguo tofauti kwa {name}, na Airhop iliukataa. Mazungumzo haya yanaendelea na ufunguo uliokuwepo.",
  "chat.dm.delete_short": "Futa gumzo",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Futa jumbe",
  "chat.clear_confirm": "Futa",
  "chat.group_badge": "Kikundi",
  "chat.more": "Zaidi",
  "chat.no_messages": "Bado hakuna jumbe",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Hakuna aliye karibu",
  "chat.presence.active_none": "Hakuna aliye hai",
  "chat.you": "Wewe",
  "chat.a11y.channel": "Kituo {name}",
  "chat.a11y.group": "Kikundi {name}",
  "chat.a11y.muted": "kimenyamazishwa",
  "chat.a11y.pinned": "kimebandikwa",

  // ---- Chats: start something new ----
  "chat.new.title": "Anzisha kitu kipya",
  "chat.new.channel": "Tengeneza kituo cha faragha",
  "chat.new.channel_label": "Kituo cha faragha",
  "chat.new.channel_desc":
    "Chumba ambacho yeyote mwenye kiungo anaweza kujiunga nacho. Tengeneza kimoja, au jiunge kwa kiungo ulichotumiwa.",
  "chat.new.group": "Tengeneza kikundi cha faragha",
  "chat.new.group_label": "Kikundi cha faragha",
  "chat.new.group_desc":
    "Chagua watu mahususi. Hadi 64. Kupitia Bluetooth, na intaneti ikiwa imewashwa.",
  "chat.new.place": "Nenda mahali kwa geohash",
  "chat.new.place_label": "Nenda mahali",
  "chat.new.place_desc": "Fungua kituo cha mahali popote kwa geohash yake.",
  "chat.new.reach": "Ufikiaji",
  "chat.new.reach_internet": "Hufikia wanachama kupitia Bluetooth na intaneti.",
  "chat.new.reach_mesh":
    "Hufanya kazi ndani ya masafa ya Bluetooth, si kupitia intaneti.",
  "chat.new.reach_internet_desc":
    "Hufikia wanachama kupitia intaneti pia. Relay zinaweza kuona kuwa kituo kinaendelea, kamwe si jumbe zake wala nani yumo.",
  "chat.new.reach_mesh_desc":
    "Hubaki kwenye mesh ya hapa. Yenye faragha zaidi, hakuna kinachotoka nje ya masafa ya Bluetooth.",
  "chat.new.join_link": "Jiunge na kituo cha faragha kwa kiungo cha mwaliko",
  "chat.new.back_to_chooser": "Rudi kwenye chaguo",
  "chat.new.create_channel": "Tengeneza kituo",
  "chat.new.name_required": "Weka jina la kituo kwanza",
  "chat.new.name_taken": "Jina hilo tayari limechukuliwa",
  "chat.new.create": "Tengeneza",
  "chat.new.e2ee":
    "Imesimbwa mwanzo hadi mwisho. Wanachama pekee ndio wanaoweza kusoma jumbe.",
  "chat.new.invite_only":
    "Kwa mwaliko pekee. Yeyote unayemshirikisha kiungo anaweza kujiunga. Hubaki kimefichwa kwa wengine wote, hata peer walio karibu.",
  "chat.new.name_exists": "Tayari kuna kituo chenye jina hili.",
  "chat.new.reach_bluetooth_chip": "Bluetooth pekee",
  "chat.new.reach_internet_chip": "Bluetooth + intaneti",
  "chat.new.have_link": "Jiunge kwa kiungo cha mwaliko",

  // ---- Chats: join by link ----
  "chat.join.title": "Jiunge kwa kiungo",
  "chat.join.not_airhop": "Hicho si kiungo cha Airhop.",
  "chat.join.reach_internet":
    "Hufikia wanachama kupitia Bluetooth na intaneti.",
  "chat.join.reach_mesh": "Hubaki ndani ya masafa ya Bluetooth.",
  "chat.join.contact_card":
    "Kadi ya anwani. Humwongeza kwenye anwani zako na kufungua gumzo.",
  "chat.join.unverified": "Kiungo hicho hakikuweza kuthibitishwa",
  "chat.join.unverified_body":
    "Kadi ya anwani hailingani na funguo zake mwenyewe, kwa hivyo haikuongezwa. Waombe watume mpya.",
  "chat.join.paste": "Bandika kutoka ubao wa kunakili",
  "chat.join.join": "Jiunge",
  "chat.join.public_channel":
    "Kituo cha umma {name}. Yeyote aliye karibu anaweza kukisoma.",
  "chat.join.private_channel": "Kituo cha faragha {name}. {reach}",
  "chat.join.dm_with": "Ujumbe wa moja kwa moja na {name}.",
  "chat.join.joined_as": "Umejiunga kama {name}",
  "chat.join.name_clash_body":
    "Tayari upo kwenye {name} tofauti. Majina ya vituo ni lebo tu, kwa hivyo mwaliko huu umefungua kituo chake mwenyewe na kile ulichokuwamo hakijaguswa.",
  "chat.join.paste_hint":
    "Kiungo cha Airhop huanza na airhop://. Kibandike hapa, au kagua kile ambacho kiungo ulichogusa kimejaza.",
  "chat.join.key_note":
    "Mwaliko wa kituo cha faragha hubeba ufunguo, kwa hivyo kujiunga ni papo hapo na hakuna anayeombwa chochote.",
  "chat.join.offline_note":
    "Hufanya kazi nje ya mtandao. Kiungo husomwa kwenye kifaa hiki, na kituo hufika kadiri mtengenezaji wake alivyokiweka.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Seli hiyo haikuweza kufunguliwa. Jaribu tena baada ya muda mfupi.",
  "chat.jump.title": "Nenda mahali",
  "chat.jump.globe": "Chagua kwenye tufe",
  "chat.jump.globe_note":
    "Zungusha hadi mahali popote. Inafanya kazi bila intaneti.",
  "chat.jump.saved": "Mahali palipohifadhiwa",
  "chat.jump.nearby": "Karibu",
  "chat.jump.anywhere":
    "Fungua kituo cha umma cha mahali popote, hata mahali usipokuwepo.",
  "chat.jump.geohash_note":
    "Weka geohash yake. Kila mtu ambaye mahali pake pako ndani ya seli hiyo hushiriki kituo.",
  "chat.jump.teleport_note":
    "Utaonekana umehamishwa, si uko karibu. Hufika kupitia intaneti pekee.",
  "chat.jump.level_cell": "Seli ya kiwango cha {level}",
  "chat.jump.already_here":
    "Tayari upo hapa. Nenda hufungua kituo chako cha {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "Fungua seli iliyo upande wa kaskazini",
  "chat.jump.open_ne": "Fungua seli iliyo upande wa kaskazini-mashariki",
  "chat.jump.open_e": "Fungua seli iliyo upande wa mashariki",
  "chat.jump.open_se": "Fungua seli iliyo upande wa kusini-mashariki",
  "chat.jump.open_s": "Fungua seli iliyo upande wa kusini",
  "chat.jump.open_sw": "Fungua seli iliyo upande wa kusini-magharibi",
  "chat.jump.open_w": "Fungua seli iliyo upande wa magharibi",
  "chat.jump.open_nw": "Fungua seli iliyo upande wa kaskazini-magharibi",
  "chat.jump.open_place": "Fungua {name}",
  "chat.jump.remove_place": "Ondoa {name} kwenye mahali palipohifadhiwa",
  "chat.jump.go": "Nenda",
  "chat.jump.how":
    "Kupata geohash: fungua kituo cha mahali > gusa jina lake > inakili kutoka hapo.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Buruta ili kuzungusha · bana ili kukuza · gusa ili kulenga",
  "chat.globe.zoom_in": "Kuza ili kuchagua seli",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Nenda {cell}",
  "chat.globe.larger": "Seli kubwa zaidi",
  "chat.globe.smaller": "Seli ndogo zaidi",
  "chat.globe.label": "Tufe, katikati ni {cell}",
  "chat.globe.adjust": "Telezesha juu au chini ili kubadilisha ukubwa wa seli",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Haikuweza kumfikia kila mwanachama. Jaribu tena wakiwa karibu.",
  "chat.group.you_were_added": "Umeongezwa kwenye {name}.",
  "chat.timer.you_set_1": "Umeweka jumbe zinazotoweka kuwa siku 1",
  "chat.timer.you_set_7": "Umeweka jumbe zinazotoweka kuwa siku 7",
  "chat.timer.you_set_30": "Umeweka jumbe zinazotoweka kuwa siku 30",
  "chat.timer.you_off": "Umezima jumbe zinazotoweka",
  "chat.timer.you_set_local_1":
    "Umeweka jumbe zinazotoweka kuwa siku 1 kwenye simu hii",
  "chat.timer.you_set_local_7":
    "Umeweka jumbe zinazotoweka kuwa siku 7 kwenye simu hii",
  "chat.timer.you_set_local_30":
    "Umeweka jumbe zinazotoweka kuwa siku 30 kwenye simu hii",
  "chat.timer.you_off_local": "Umezima jumbe zinazotoweka kwenye simu hii",
  "chat.timer.peer_set_1": "{name} ameweka jumbe zinazotoweka kuwa siku 1",
  "chat.timer.peer_set_7": "{name} ameweka jumbe zinazotoweka kuwa siku 7",
  "chat.timer.peer_set_30": "{name} ameweka jumbe zinazotoweka kuwa siku 30",
  "chat.timer.peer_off": "{name} amezima jumbe zinazotoweka",
  "chat.timer.sheet_shared":
    "Kwa jumbe zinazotumwa kuanzia sasa, kwenye simu zote mbili. Kwenye simu ya mtumaji, muda wa kila ujumbe huhesabiwa tangu kutumwa, na kwenye simu nyingine tangu kusomwa mara ya kwanza. Picha za skrini haziwezi kuzuiwa.",
  "chat.timer.sheet_pending":
    "Imewekwa kwenye simu hii. Kipima muda kitamfikia {name} mtakapounganika tena, kisha kitatumika kwenye simu zote mbili.",
  "chat.timer.sheet_bitchat":
    "Simu hii tu. Programu ya {name} haitumii vipima muda vya pamoja.",
  "chat.timer.sheet_local":
    "Simu hii tu kwa sasa. Ikiwa programu ya {name} inatumia vipima muda vya pamoja, kipima muda kitamfikia mtakapounganika tena.",
  "chat.group.invited": "Umealikwa kwenye {name}.",
  "chat.group.invited_you": "Amekualika kwenye {name}",
  "chat.group.decline": "Kataa",
  "chat.group.decline_title": "Kataa mwaliko wa {name}?",
  "chat.group.decline_body":
    "{name} hayumo kwenye anwani zako. Mzuie pia, na hutapokea tena mialiko wala jumbe kutoka kwake.",
  "chat.group.decline_block": "Kataa na zuia",
  "chat.group.you_were_removed":
    "Umeondolewa kwenye {name}. Huwezi tena kusoma wala kutuma jumbe hapa.",
  "chat.group.removed_you": "Amekuondoa kwenye {name}",
  "chat.group.add_failed": "Hawakuweza kuongezwa",
  "chat.group.add_failed_body":
    "Hakuna kilichobadilika. Ama hawafikiki kwa sasa, au kikundi kimejaa kwa 64, au si wewe uliyekitengeneza.",
  "chat.group.remove_failed": "Hawakuweza kuondolewa",
  "chat.group.remove_failed_body":
    "Hakuna kilichobadilika. Ni mtu aliyetengeneza kikundi pekee anayeweza kubadilisha nani yumo ndani yake.",
  "chat.group.leave_creator_body":
    "Uondoke kwenye {name}? Wewe ndiye uliyetengeneza kikundi hiki, na mtengenezaji pekee ndiye anayeweza kuongeza au kuondoa wanachama, kwa hivyo hakuna atakayeweza baada ya wewe kuondoka. Historia yake itaondolewa kwenye kifaa hiki.",
  "chat.group.e2ee":
    "Imesimbwa mwanzo hadi mwisho. Wanachama pekee ndio wanaoweza kusoma jumbe.",
  "chat.group.cap":
    "Hadi watu 64, uliowachagua wewe. Hakuna kiungo cha mwaliko, kwa hivyo hakuna anayejiunga kwa kutumiwa kiungo na mtu.",
  "chat.group.reach":
    "Wanachama walio ndani ya masafa ya Bluetooth hupokea jumbe moja kwa moja. Wengine huzipokea kupitia intaneti ikiwa imewashwa, au watakaporudi ndani ya masafa.",
  "chat.group.members_label": "Wanachama",
  "chat.group.none_in_range":
    "Hakuna aliye ndani ya masafa. Wanachama lazima wawe karibu unapotengeneza kikundi.",
  "chat.group.create_title": "Tengeneza kikundi",
  "chat.group.name_placeholder": "Jina la kikundi",
  "chat.group.create": "Tengeneza",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Mesh ya hapa · Bluetooth pekee",
  "chat.scope.mesh_desc":
    "Hufikia vifaa vilivyo ndani ya masafa ya Bluetooth (takribani mita 10 hadi 100). Hakuna intaneti inayohitajika. Bora kwa kuratibu papo hapo.",
  "chat.scope.block": "Kitalu cha jiji · ~mita 100",
  "chat.scope.block_desc":
    "Ufikiaji wa kiwango cha kitalu cha jiji. Jumbe huvushwa kupitia intaneti ili peer walio nje kidogo ya masafa ya Bluetooth waweze kushiriki.",
  "chat.scope.neighborhood": "Mtaa · ~km 1",
  "chat.scope.neighborhood_desc":
    "Ufikiaji wa kiwango cha mtaa. Husaidiwa na relay ili peer wa eneo lote wafikike hata bila kiungo cha moja kwa moja cha Bluetooth.",
  "chat.scope.city": "Jiji · ~km 10",
  "chat.scope.city_desc":
    "Kituo cha jiji zima. Hutumia relay za intaneti zenye mahali ili kufikia peer wa jiji zima.",
  "chat.scope.province": "Mkoa · ~km 100",
  "chat.scope.province_desc":
    "Ufikiaji wa kiwango cha mkoa. Huvushwa kupitia intaneti kwa ufikiaji wa kikanda wa mamia ya kilomita.",
  "chat.scope.country": "Nchi au kanda · ~km 1000",
  "chat.scope.country_desc":
    "Ufikiaji wa nchi nzima. Mtumiaji yeyote wa Airhop au bitchat katika kanda anaweza kujiunga na kusoma jumbe.",
  "chat.transport.bluetooth": "Bluetooth pekee",
  "chat.transport.both": "Bluetooth + intaneti",
  "chat.transport.internet": "Intaneti pekee",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Amri /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Tuma kumbatio la joto",
  "chat.cmd.slap_hint": "Piga kofi kwa samaki mkubwa",
  "chat.cmd.emote_needs_target": "Taja nani, kama /{command} @jina",
  "chat.status.sending": "Inatuma…",
  "chat.status.undo_send": "Tendua kutuma",
  "chat.status.undo": "Tendua",
  "chat.status.sent": "Umetumwa",
  "chat.status.received": "Umepokelewa",
  "chat.status.failed": "Umeshindwa",
  "chat.status.canceled": "Umeghairiwa",
  "chat.status.waiting": "Unasubiri",
  "chat.status.sending_short": "Inatuma",
  "chat.status.receiving": "Inapokea",
  "chat.thread.not_available": "Haipatikani hapa",
  "chat.thread.relay_no_media":
    "Nodi ya relay hubeba ujumbe, lakini haifungui viambatisho wala ujumbe wa sauti.",
  "chat.thread.private_channel": "Kituo cha faragha",
  "chat.thread.location_channel": "Kituo cha mahali",
  "chat.thread.public_channel": "Kituo cha umma",
  "chat.thread.notices": "Matangazo ya kituo hiki",
  "chat.thread.invite": "Alika mtu kwenye kituo hiki",
  "chat.thread.location_off":
    "Mahali pamezimwa · inafikia watu walio karibu pekee",
  "chat.thread.not_in_range": "Hayupo karibu. Inafikishwa kupitia intaneti.",
  "chat.thread.not_nearby":
    "Hayupo karibu. Tutafikisha atakaporudi ndani ya masafa au akiwa mtandaoni.",
  "chat.thread.no_keys":
    "Utahitaji kuwa ndani ya masafa ya Bluetooth, au kuchanganua msimbo wake, ili kumtumia ujumbe.",
  "chat.geo.card_received":
    "{name} ameshiriki anwani yake. Shiriki yako naye ili muendelee kuzungumza baada ya mmoja wenu kuhama.",
  "chat.geo.exchange_complete":
    "Anwani zimebadilishwa. Sasa mnaweza kufikiana kutoka popote.",
  "chat.geo.keep_person": "Mhifadhi mtu huyu",
  "chat.geo.keep_person_desc":
    "Shiriki anwani yako ili muendelee kuzungumza baada ya mmoja wenu kuhama. Atajua utambulisho wako wa kudumu.",
  "chat.geo.card_sent": "Imeshirikiwa · inasubiri yake",
  "chat.thread.left_cell":
    "Umeondoka eneo hili, kwa hivyo hawawezi kukufikia hapa. Badilishaneni misimbo ili muendelee kuzungumza popote.",
  "chat.thread.no_route":
    "Haiwezi kuwafikia kwa sasa. Ujumbe utatumwa njia itakapopatikana.",
  "chat.thread.empty": "Bado hakuna jumbe",
  "chat.thread.empty_desc": "Anzisha mazungumzo yaliyosimbwa.",
  "chat.thread.jump_latest": "Rukia ujumbe wa hivi punde",
  "chat.thread.nostr_key": "Ufunguo wa umma wa Nostr",
  "chat.thread.in_range": "Ndani ya masafa",
  "chat.voice.not_recorded": "Noti ya sauti haikurekodiwa",
  "chat.thread.message": "Ujumbe",
  "chat.thread.message_placeholder": "Ujumbe…",
  "chat.thread.length_full": "Ujumbe umejaa",
  "chat.thread.waiting_for": "Inasubiri {name} arudi · {percent}",
  "chat.transfer.progress": "{done} kati ya {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "zimebaki {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "peer",
  "chat.thread.cancel_transfer": "Ghairi {name}",
  "chat.thread.hide_transfer": "Ficha maendeleo",
  "chat.thread.hide_transfer_hint": "Faili bado itafika",
  "chat.thread.bridged": "imevushwa",
  "chat.thread.invite_body":
    "Jiunge nami kwenye {channel} kwenye Airhop — jumbe za mesh zenye faragha, zinazofanya kazi bila mtandao kwanza.",
  "chat.thread.view_info": "Tazama taarifa za {name}",
  "chat.board.urgent_one": "Tangazo la dharura kutoka kwa {author} · {content}",
  "chat.board.urgent_one_anon": "Tangazo la dharura · {content}",
  "chat.thread.say_something": "Sema kitu kwenye {channel}.",
  "chat.thread.unconfirmed_since":
    "Hakuna ufikishaji uliothibitishwa tangu {date}",
  "chat.thread.no_reach": "Hakuna peer karibu · bado hakuna aliyeupokea huu",
  "chat.thread.channel_needs_internet":
    "Intaneti imezimwa · kituo hiki hufikia watu walio ndani ya masafa ya Bluetooth pekee",
  "chat.thread.cell_needs_internet":
    "Intaneti imezimwa · seli hii hufikika kupitia intaneti pekee",
  "chat.thread.geo_dm_needs_internet":
    "Intaneti imezimwa · mazungumzo haya hubebwa kupitia intaneti pekee",
  "chat.thread.via_gateway":
    "Intaneti imezimwa · kifaa kilicho karibu kinaubeba huu mtandaoni kwa niaba yako",
  "chat.thread.group_queued":
    "Bado hakuna mtu wa kikundi hiki aliye karibu. Utawafikia watakapokuwa karibu.",
  "chat.thread.no_group_key":
    "Hupo tena kwenye kikundi hiki, kwa hivyo huu hauwezi kutumwa",
  "chat.thread.no_reach_offline":
    "Intaneti imezimwa na hakuna peer karibu · bado hakuna aliyeupokea huu",
  "chat.thread.mention": "Mtaje {name}",
  "chat.thread.someone_talking": "{hold}. {name} anazungumza.",
  "chat.thread.attach_note":
    "Video na faili hutumwa ndani ya masafa ya Bluetooth pekee. Picha na noti za sauti pia huwafikia watu wa intaneti ukiwa mtandaoni.",
  "chat.thread.media_securing":
    "Kwanza muunganisho uliosimbwa nao unaandaliwa. Jaribu tena baada ya muda mfupi.",
  "chat.thread.media_unsupported":
    "Programu yao haiwezi kupokea picha wala noti za sauti zilizosimbwa, kwa hivyo hii haikutumwa.",
  "chat.thread.media_tor":
    "Picha na noti za sauti haziwezi kwenda kupitia intaneti wakati Tor imewashwa.",
  "chat.thread.message_peer": "Mtumie ujumbe {name}",
  "chat.thread.send": "Tuma ujumbe",
  "chat.thread.group": "Kikundi",
  "chat.bridge.nearby_only":
    "Karibu pekee: uweke ujumbe huu mbali na daraja la mesh",
  "chat.bridge.nearby_label": "Karibu pekee · hubaki kwenye Bluetooth",
  "chat.bridge.bridging_label":
    "Inavusha kwenye maeneo yaliyo karibu · gusa kwa karibu pekee",
  "chat.screenshot.you_took": "Umepiga picha ya skrini",
  "chat.screenshot.you_took_private":
    "Umepiga picha ya skrini · hakuna aliyeambiwa",
  "chat.screenshot.peer_took": "{name} amepiga picha ya skrini",
  "chat.screenshot.notified_dm":
    "{name} ameambiwa kuwa umepiga picha ya skrini ya mazungumzo haya.",
  "chat.screenshot.notified":
    "Kila mtu kwenye kituo hiki ameambiwa kuwa umepiga picha ya skrini.",
  "chat.screenshot.not_notified":
    "Hakuna aliyeambiwa. Kituo hiki ni cha umma, kwa hivyo kutangaza picha ya skrini kungeweka kumbukumbu kuwa ulikuwa hapa.",
  "chat.thread.error": "Hitilafu",
  "chat.thread.go_back": "Rudi nyuma",
  "chat.bubble.via_bridge": "kupitia daraja la mesh",
  "chat.bubble.view_profile": "Tazama wasifu wa {name}",
  "chat.bubble.forwarded": "Umesambazwa",
  "chat.bubble.attachment": "kiambatisho",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Gusa mara mbili na ushikilie kwa chaguo zaidi",
  "chat.bubble.more_options": "Chaguo zaidi",
  "chat.bubble.open_link": "Fungua {link}",
  "chat.bubble.link_confirm_body":
    "Itafunguka kwenye kivinjari chako, nje ya Airhop. Tovuti inaweza kuona anwani yako ya IP.",
  "chat.bubble.link_confirm_open": "Fungua",
  "chat.bubble.status_delivered": "Umefikishwa",
  "chat.bubble.status_read": "Umesomwa",
  "chat.bubble.failed_retry": "Imeshindwa kutuma. Gusa ili kujaribu tena.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Taarifa za ujumbe",
  "chat.info.delivered_to": "Umefikishwa kwa {name}",
  "chat.info.read_by": "Umesomwa na {name}",
  "chat.info.group_reach_desc": "Wanafikika sasa, si uthibitisho wa kufikishwa",
  "chat.info.group_alone": "Hakuna wanachama wengine",
  "chat.info.today_at": "Leo {time}",
  "chat.info.sending": "Inatuma…",
  "chat.info.failed": "Imeshindwa kutuma",
  "chat.info.courier": "Umebebwa na rafiki",
  "chat.info.sent": "Umetumwa",
  "chat.info.queued": "Unasubiri kutumwa",
  "chat.info.waiting": "Inasubiri…",
  "chat.action.info": "Taarifa za ujumbe",
  "chat.action.save_photos": "Hifadhi kwenye picha",
  "chat.action.save_copy": "Hifadhi nakala",
  "chat.action.forward": "Sambaza",
  "chat.action.select": "Chagua",
  "chat.select.cancel": "Ghairi uteuzi",
  "chat.action.reply": "Jibu",
  "chat.action.react": "Toa hisia {emoji}",
  "chat.reply.replying_to": "Unamjibu {name}",
  "chat.reply.cancel": "Ghairi jibu",
  "chat.reply.a11y": "Kujibu {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Onyesha ujumbe uliodondolewa",
  "chat.reaction.chip": "Hisia {emoji}",
  "chat.preview.reaction": "Ametoa hisia {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Imeshirikiwa kutoka bitchat. Airhop haiwezi kuifungua.",
  "chat.remote_media.tap_load": "Gusa ili kupakia",
  "chat.remote_media.loading": "Inapakia…",
  "chat.remote_media.failed": "Imeshindwa kupakia. Gusa ili kujaribu tena.",
  "chat.remote_media.internet_off": "Intaneti imezimwa",
  "chat.remote_media.tor_paused": "Imesitishwa wakati Tor imewashwa",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Kamera",
  "chat.attach.camera_desc": "Piga picha au video",
  "chat.attach.camera_desc_photo": "Piga picha",
  "chat.attach.video": "Rekodi video",
  "chat.attach.video_desc": "Rekodi klipu fupi",
  "chat.attach.library": "Ghala la picha",
  "chat.attach.library_desc": "Chagua kutoka ghala lako",
  "chat.attach.document": "Hati",
  "chat.attach.document_desc": "Tuma faili au PDF yoyote",
  "chat.attach.voice": "Noti ya sauti",
  "chat.attach.voice_desc": "Rekodi na utume noti ya sauti",
  "chat.attach.ecash": "Tuma ecash",
  "chat.attach.ecash_desc": "Tuma sat za Cashu kutoka pochi yako",
  "chat.attach.location": "Mahali",
  "chat.attach.location_desc": "Tuma ulipo sasa hivi",
  "chat.attach.live": "Rusha moja kwa moja",
  "chat.attach.live_desc": "Tiririsha kamera yako kwa watu walio karibu",
  "chat.attach.title": "Ambatisha",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Mahali pameshirikiwa",
  "chat.location.received_summary": "Ameshiriki mahali alipo",
  "chat.location.title": "Mahali",
  "chat.location.away": "{distance} kuelekea {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Fungua kwenye Maps",
  "chat.location.no_forward": "Mahali hapasambazwi",
  "chat.location.no_forward_body":
    "Mahali hutumwa kwa mtu mmoja. Shiriki pako mwenyewe badala yake kama unataka mtu mwingine awe napo.",
  "chat.location.no_fix": "Ruhusu mahali ili kuona umbali wake",
  "chat.location.send_title": "Tuma mahali ulipo",
  "chat.location.send_body":
    "{name} ataona nukta moja: ulipo sasa. Haiendelei kusasishwa.",
  "chat.location.send": "Tuma mahali",
  "chat.location.finding": "Inatafuta ulipo…",
  "chat.location.no_location": "Haikuweza kupata ulipo",
  "chat.location.no_location_body":
    "Ruhusu ufikiaji wa mahali na uhakikishe huduma za mahali zimewashwa, kisha ujaribu tena.",
  "chat.location.not_delivered": "Mahali ulipo hapakuweza kutumwa",
  "chat.location.not_delivered_body":
    "Mahali huwa na maana kutumwa tu pakiwa pa sasa, kwa hivyo hapaingii kwenye foleni ya baadaye. Jaribu tena {name} atakapofikika.",
  "chat.location.direction.n": "kaskazini",
  "chat.location.direction.ne": "kaskazini-mashariki",
  "chat.location.direction.e": "mashariki",
  "chat.location.direction.se": "kusini-mashariki",
  "chat.location.direction.s": "kusini",
  "chat.location.direction.sw": "kusini-magharibi",
  "chat.location.direction.w": "magharibi",
  "chat.location.direction.nw": "kaskazini-magharibi",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Kengele imepigwa",
  "chat.ring.received_summary": "Alikupigia kengele",
  "chat.ring.alert.title": "{sender} anakupigia kengele",
  "chat.ring.alert.body": "Angalia ujumbe wako",
  "chat.ring.alert.open": "Fungua",
  "chat.ring.alert.snooze": "Ahirisha kwa saa 1",
  "chat.ring.sent_snoozed": "Kengele imepigwa · imeahirishwa",
  "chat.ring.sent_too_soon": "Kengele imepigwa · mapema mno",
  "chat.ring.sent_not_allowed": "Kengele imepigwa · hairuhusiwi",
  "chat.attach.send_anyway": "Tuma hata hivyo",
  "chat.attach.bitchat_too_big": "Hii huenda isifike",
  "chat.attach.bitchat_too_big_body":
    "{name} yupo kwenye bitchat, ambayo hukata tamaa katikati ya faili kubwa. Chini ya takribani 350 KiB hutegemewa. Kuituma kwa anwani ya Airhop hakuna kikomo cha aina hiyo.",
  "chat.attach.bitchat_unopenable": "Huenda wasiweze kuifungua hii",
  "chat.attach.bitchat_unopenable_body":
    "{name} yupo kwenye bitchat, ambayo huonyesha picha na noti za sauti lakini huorodhesha kila kitu kingine kama faili isiyoweza kuifungua. Itafika, ila huenda wasiweze kuiona.",
  "chat.attach.file": "Ambatisha faili",
  "chat.attach.unavailable": "Viambatisho havipatikani hapa",
  "chat.attach.not_sent": "Kiambatisho hakikutumwa",
  "chat.attach.empty_file": "Faili hiyo ni tupu, kwa hiyo hakuna cha kutuma.",
  "chat.attach.read_failed":
    "Kuna kilichoenda vibaya kusoma faili hiyo. Jaribu nyingine.",
  "chat.attach.caption": "Ongeza maelezo…",
  "chat.attach.send": "Tuma kiambatisho",
  "chat.attach.generic": "Kiambatisho",
  "chat.video_prep.preparing": "Inaandaa video",
  "chat.video_prep.retrying": "Inapunguzwa zaidi",
  "chat.video_prep.waiting": "Inasubiri kuandaa video",
  "chat.video_prep.cancel": "Acha kuandaa video hii",
  "chat.video_prep.too_large":
    "Video hii haikuweza kupunguzwa vya kutosha ili itumwe.",
  "chat.video_prep.unreadable":
    "Video hii haikuweza kufunguliwa. Jaribu nyingine.",
  "chat.video_prep.failed":
    "Kuna kilichoenda vibaya kuandaa video hiyo. Jaribu tena.",
  "chat.video_prep.interrupted":
    "Uliondoka Airhop kabla video haijawa tayari. Jaribu kuituma tena.",
  "chat.trim.play": "Cheza onyesho la awali",
  "chat.trim.pause": "Simamisha onyesho la awali",
  "chat.trim.start": "Mwanzo wa klipu",
  "chat.trim.end": "Mwisho wa klipu",
  "chat.media.view_full": "Tazama picha kwa skrini nzima",
  "chat.media.gone_photo": "Picha haipo kwenye kifaa hiki",
  "chat.media.gone_video": "Video haipo kwenye kifaa hiki",
  "chat.media.gone_voice": "Noti ya sauti haipo kwenye kifaa hiki",
  "chat.media.gone_file": "Faili haipo kwenye kifaa hiki",
  "chat.media.gone_note":
    "Imefutwa kwenye simu hii, au haikuhamishwa kutoka kwenye simu yako ya zamani",
  "chat.media.ask_resend": "Omba tena",
  "chat.media.resend_draft": "Unaweza kutuma {kind} hiyo tena?",
  "chat.media.kind_photo": "picha",
  "chat.media.kind_video": "video",
  "chat.media.kind_voice": "noti ya sauti",
  "chat.media.kind_file": "faili",
  "chat.media.pause_voice": "Sitisha noti ya sauti",
  "chat.media.play_voice": "Cheza noti ya sauti",
  "chat.media.pause_video": "Sitisha video",
  "chat.media.play_video": "Cheza video",
  "chat.media.voice_back": "Rudi nyuma sekunde 5",
  "chat.media.voice_forward": "Songa mbele sekunde 5",
  "chat.media.image": "Picha",
  "chat.media.tap_load_photo": "Gusa ili kupakia picha",
  "chat.media.tap_load_voice": "Gusa ili kupakia noti ya sauti",
  "chat.media.open_document": "Fungua {name}",
  "chat.media.document": "hati",
  "chat.media.tap_load_video": "Gusa ili kupakia video",
  "chat.media.video": "Video",
  "chat.media.photo": "Picha",
  "chat.media.close_photo": "Funga picha",
  "chat.media.save_photo": "Hifadhi picha kwenye picha zako",
  "chat.media.share_photo": "Shiriki picha",
  "chat.media.saved_videos": "Imehifadhiwa kwenye video zako",
  "chat.media.saved_photos": "Imehifadhiwa kwenye picha zako",
  "chat.media.not_saved": "Haijahifadhiwa",
  "chat.media.cant_open": "Faili haiwezi kufunguliwa",
  "chat.media.no_app":
    "Kifaa hiki hakina programu ya kufungua au kushiriki faili hii.",
  "chat.media.open_failed":
    "Faili haikuweza kufunguliwa. Huenda imeondolewa kwenye akiba.",
  "media.blocked.nostr_only":
    "Unamfahamu mtu huyu kupitia relay pekee. Maandishi tu ndiyo yanapatikana. Picha, faili na noti za sauti zinahitaji Bluetooth.",
  "media.blocked.private_channel":
    "Kiambatisho cha matangazo hutiwa saini lakini hakisimbwi, kwa hivyo kukituma kwenye kituo cha faragha kungekiweka wazi ilhali maandishi hapa yanabaki yakiwa yamesimbwa.",
  "media.blocked.private_group":
    "Kiambatisho cha matangazo hutiwa saini lakini hakisimbwi, kwa hivyo kukituma kwenye kikundi cha faragha kungekiweka wazi ilhali maandishi hapa yanabaki yakiwa yamesimbwa.",
  "media.blocked.group_voice":
    "Sauti ya moja kwa moja huwafikia wanachama wa kikundi walio ndani ya masafa ya Bluetooth. Hakuna mtu wa kikundi hiki aliye ndani ya masafa sasa hivi. Noti ya sauti kwa kikundi inahitaji intaneti.",
  "media.blocked.group_voice_tor":
    "Sauti ya moja kwa moja huwafikia wanachama wa kikundi walio ndani ya masafa ya Bluetooth. Hakuna mtu wa kikundi hiki aliye ndani ya masafa sasa hivi. Noti ya sauti haiwezi kwenda kupitia intaneti wakati Tor imewashwa.",
  "media.blocked.group_voice_off":
    "Kuzungumza kwenye kikundi hutumia sauti ya moja kwa moja, ambayo imezimwa. Iwashe kwenye Mipangilio ili kuwafikia wanachama walio ndani ya masafa ya Bluetooth.",
  "media.blocked.location_channel":
    "Kituo cha mahali hufika kwa watu kupitia intaneti, na picha, faili na noti za sauti husafiri kupitia Bluetooth, kwa hivyo hazingefika kamwe.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Noti za sauti hazipatikani hapa",
  "chat.voice.hold_live": "Shikilia ili kuzungumza moja kwa moja",
  "chat.voice.hold_record": "Shikilia ili kurekodi noti ya sauti",
  "chat.voice.cancel_recording": "Ghairi kurekodi",
  "chat.voice.slide_cancel": "Telezesha ili kughairi",
  "chat.voice.release_cancel": "Achia ili kughairi",
  "chat.voice.a11y_toggle": "Gusa mara mbili ili kuanza au kuacha kuzungumza.",
  "chat.voice.limit_reached":
    "Kikomo cha dakika mbili kimefikiwa, achia ili kutuma",
  "chat.voice.limit_sent": "Kikomo cha dakika mbili kimefikiwa, noti imetumwa",
  "chat.voice.stop_send": "Simamisha kurekodi na utume",
  "chat.video_note.hold": "Shikilia ili kurekodi ujumbe wa video",
  "chat.video_note.a11y_toggle":
    "Gusa mara mbili kuanza au kusimamisha kurekodi.",
  "chat.video_note.not_recorded": "Ujumbe wa video haukurekodiwa",
  "chat.video_note.limit_sent": "Muda umekwisha, ujumbe wa video umetumwa",
  "chat.video_note.a11y": "Ujumbe wa video, gusa mara mbili kwa sauti",
  "chat.video_note.sound_on": "Washa sauti",
  "chat.video_note.sound_off": "Zima sauti",
  "chat.live_video.preview": "Video ya moja kwa moja",
  "chat.live_video.badge": "Moja kwa moja",
  "chat.live_video.reconnecting": "Inaunganisha upya…",
  "chat.live_video.a11y": "{name} yuko hewani. Gusa mara mbili kutazama.",
  "chat.live_video.live_from": "{name} yuko hewani",
  "chat.live_video.sound": "Sauti",
  "chat.live_video.ended": "Matangazo yamekwisha",
  "chat.live_video.title": "Video ya moja kwa moja",
  "chat.live_video.go_live": "Rusha moja kwa moja",
  "chat.live_video.end": "Maliza",
  "chat.live_video.ending": "Inamaliza…",
  "chat.live_video.end_title": "Maliza video ya moja kwa moja?",
  "chat.live_video.end_body":
    "Kumaliza kunaacha rekodi kwenye gumzo hili. Kutupa kunawaambia wote wanaotazama waifute.",
  "chat.live_video.discard": "Tupa",
  "chat.live_video.keep": "Endelea kurusha",
  "chat.live_video.audience_room":
    "Kila mtu aliye katika eneo la Bluetooth anaweza kutazama.",
  "chat.live_video.audience_dm": "Ni {name} pekee anayeweza kutazama.",
  "chat.live_video.nobody": "Hakuna aliye karibu wa kutazama kwa sasa.",
  "chat.live_video.quality_low": "Chini",
  "chat.live_video.quality_medium": "Wastani",
  "chat.live_video.quality_high": "Juu",
  "chat.live_video.quality_low_hint":
    "Inawafikia watu walio hatua kadhaa mbali kupitia Bluetooth",
  "chat.live_video.quality_medium_hint":
    "Wazi zaidi, kwa watazamaji kwenye Wi-Fi Aware au Wi-Fi ileile",
  "chat.live_video.quality_high_hint":
    "Wazi kabisa, kwa watazamaji kwenye Wi-Fi Aware au Wi-Fi ileile",
  "chat.live_video.quality_needs_wifi": "Inahitaji Wi-Fi karibu",
  "chat.live_video.quality_bluetooth_note":
    "Wastani na Juu zinahitaji Wi-Fi karibu",
  "chat.live_video.signal_good": "Inaenda sawa",
  "chat.live_video.signal_weak": "Inachelewa",
  "chat.live_video.signal_poor": "Polepole mno kwa video, sauti pekee inatumwa",
  "chat.live_video.mic": "Maikrofoni",
  "chat.live_video.no_sound": "Hakuna sauti",
  "chat.live_video.flip": "Badilisha kamera",
  "chat.live_video.camera_lost":
    "Kamera ilisimama, kwa hivyo matangazo yameisha",
  "chat.live_video.failed": "Imeshindwa kurusha moja kwa moja",
  "chat.live_video.kept_here":
    "Ni ndefu mno kutumwa kama faili. Kila aliyetazama anabaki na nakala yake.",
  "chat.voice.lift_lock": "Telezesha juu ili kurekodi bila kushikilia",
  "chat.voice.live_speaking": "{name} anazungumza",
  "chat.voice.live_ended": "Imeisha",
  "chat.voice.live_stopped": "Sauti ya moja kwa moja imeisha",
  "voice.unavailable": "Sauti ya moja kwa moja haipatikani",
  "voice.recording_stopped": "Kurekodi kumesimamishwa",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Ufikiaji wa kamera",
  "chat.perm.camera_purpose": "kupiga picha ya kutuma",
  "chat.perm.photo_label": "Ufikiaji wa picha",
  "chat.perm.photo_purpose": "kuchagua picha au video ya kutuma",
  "chat.perm.photo_save_purpose": "kuhifadhi hii kwenye picha zako",
  "chat.perm.mic_label": "Ufikiaji wa maikrofoni",
  "chat.perm.mic_live_purpose": "kuzungumza na watu walio karibu",
  "chat.perm.mic_note_purpose": "kurekodi noti ya sauti",
  "chat.perm.video_note_purpose": "kurekodi ujumbe wa video",
  "chat.perm.live_video_purpose": "kurusha moja kwa moja",
  "chat.perm.recording_stopped": "Kurekodi kumesimamishwa",
  "chat.perm.record_failed":
    "Kurekodi hakukuweza kuanza. Kagua ruhusa za maikrofoni.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Imedaiwa",
  "chat.ecash.reclaimed": "Imerudishwa",
  "chat.ecash.locked": "Imefungwa kwa mtu mwingine",
  "chat.ecash.claiming": "Inadai…",
  "chat.ecash.claim": "Dai",
  "chat.ecash.claim_amount": "Dai {amount} {unit}",
  "chat.ecash.already_claimed": "Tayari imedaiwa",
  "chat.ecash.already_claimed_body":
    "Kila kitu kwenye tokeni hii tayari kipo kwenye pochi yako, kwa hivyo hakuna kilichoongezwa.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc":
    "Umekabidhiwa kwa mesh kwa ufikishaji wa kadiri iwezekanavyo",
  "chat.info.queued_desc":
    "Unashikiliwa kwenye simu hii hadi kuwe na njia ya kuwafikia",
  "chat.info.reclaimed": "Yamerudishwa",
  "chat.info.reclaimed_desc":
    "Umerudisha malipo haya kwenye pochi yako, kwa hivyo hayatafikishwa",
  "chat.info.about": "Kuhusu",
  "chat.info.group_desc":
    "Kikundi cha faragha. Ni wanachama wake pekee wanaoweza kukisoma, kupitia Bluetooth au intaneti.",
  "chat.info.teleported_desc":
    "Kituo cha umma cha mahali kwa seli hii ya geohash. Yeyote aliye kwenye seli, kwenye Airhop au bitchat, hukishiriki kupitia intaneti. Umehamishwa, hupo hapa kimwili.",
  "chat.info.custom_desc":
    "Kituo cha kujitengenezea. Yeyote anayejua jina anaweza kujiunga kutoka kifaa chochote chenye Airhop au bitchat.",
  "chat.info.private_e2ee": "Cha faragha · kimesimbwa mwanzo hadi mwisho",
  "chat.info.public_plain": "Cha umma · hakijasimbwa",
  "chat.info.teleport_privacy":
    "Mahali ulipohamia. Hufikia kila mtu aliye kwenye seli hii kupitia intaneti, na hakuna aliye ndani ya masafa ya Bluetooth.",
  "chat.info.location_off_privacy":
    "Mahali pamezimwa, kwa hivyo kituo hiki hufikia vifaa vilivyo karibu kupitia Bluetooth pekee. Washa mahali ili kufikia seli ya eneo lake kupitia intaneti.",
  "chat.info.invite_privacy":
    "Ni watu unaowaalika kupitia kiungo pekee wanaoweza kukisoma. Hubaki kimefichwa kwa wengine wote, hata peer walio karibu.",
  "chat.info.public_privacy":
    "Yeyote anayejiunga anaweza kusoma kila ujumbe. Tumia ujumbe wa moja kwa moja kwa mazungumzo ya faragha; jumbe za moja kwa moja zimesimbwa mwanzo hadi mwisho.",
  "chat.info.remove_member": "Ondoa mwanachama",
  "chat.info.remove_member_body":
    "Umwondoe {name} kwenye kikundi? Ufunguo wa kikundi hubadilishwa ili asiweze tena kusoma jumbe mpya.",
  "chat.info.message_member": "Mtumie ujumbe {name}",
  "chat.info.remove_member_a11y": "Ondoa {name}",
  "chat.info.no_addable":
    "Hakuna peer anayefikika wa kuongeza. Wanachama lazima wawe karibu.",
  "chat.info.teleported_tag": "{level}  ·  amehamishwa",
  "chat.info.active": "Hai",
  "chat.info.members": "Wanachama",
  "chat.info.bookmark": "Hifadhi mahali hapa",
  "chat.info.remove_bookmark": "Ondoa alamisho",
  "chat.info.default_notice":
    "Vituo vya kawaida haviwezi kuachwa. Ni sehemu ya protokali ya mesh ya Airhop.",
  "chat.info.custom_channel": "Kituo cha kujitengenezea",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Nakili geohash",
  "chat.info.relays": "Relay",
  "chat.info.show_relays": "Onyesha relay zinazobeba kituo hiki",
  "chat.info.relay_custom": "ya kujitengenezea",
  "chat.info.relays_none": "Hakuna. Seli hii ni ya Bluetooth pekee kwa sasa.",
  "chat.info.search_members": "Tafuta wanachama",
  "chat.info.search_members_placeholder": "Tafuta wanachama…",
  "chat.info.teleported": "Amehamishwa",
  "chat.info.creator": "Mtengenezaji",
  "chat.info.no_matches": "Hakuna kinacholingana",
  "chat.info.no_one_here": "Bado hakuna mtu hapa",
  "chat.info.add_members": "Ongeza wanachama",
  "chat.info.add_selected": "Ongeza wanachama waliochaguliwa",
  "chat.info.add": "Ongeza",
  "chat.info.leave_group": "Ondoka kwenye kikundi",
  "chat.info.leave_channel": "Ondoka kwenye kituo",
  "chat.info.leave": "Ondoka",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Mnazungumza tangu {date}",
  "chat.contact.verified_since": "Amethibitishwa tangu {date}",
  "chat.contact.anonymous": "Asiyejulikana",
  "chat.contact.anonymous_desc":
    "Jina bandia la geohash lisilo na utambulisho wa kudumu wa kuthibitisha",
  "chat.contact.verified": "Amethibitishwa",
  "chat.contact.verified_desc": "Umechanganua msimbo wake wa QR",
  "chat.contact.verified_desc_compared": "Mmelinganisha misimbo",
  "chat.contact.not_verified": "Hajathibitishwa",
  "chat.contact.not_verified_desc":
    "Changanua msimbo wake, au linganisheni mmoja mkiwa kwenye simu, ili kuthibitisha kuwa ni yeye kweli",
  "chat.contact.e2ee": "Imesimbwa mwanzo hadi mwisho",
  "chat.contact.e2ee_nostr":
    "Imefungwa kwa NIP-17, kwa hivyo relay haziwezi kuisoma",
  "chat.contact.e2ee_mesh":
    "Noise XX, pamoja na Double Ratchet kati ya vifaa vyenye Airhop",
  "chat.contact.copy_nostr": "Nakili ufunguo wa umma wa Nostr",
  "chat.contact.nostr_key": "Ufunguo wa umma wa Nostr",
  "chat.contact.cell_key_note":
    "Ufunguo huu ni wa eneo mlipokutana. Hubadilika mmoja wenu akihama, na mazungumzo hukoma nao. Badilishaneni anwani ili muendelee kuzungumza popote.",
  "chat.contact.peer_name": "Jina la peer",
  "chat.contact.peer_id": "Kitambulisho cha peer",
  "chat.contact.rename": "Badilisha jina",
  "chat.contact.rename_needs_contact":
    "Unaweza kubadilisha majina ya watu ambao una funguo zao. Badilishaneni kadi za anwani kwanza, kisha hili linakuwa jina unaloliona wewe pekee.",
  "chat.contact.rename_needs_keys":
    "Bado hakuna funguo za anwani hii. Mtumie ujumbe, au changanua msimbo wake, kisha unaweza kumpa jina unaloliona wewe pekee.",
  "chat.contact.renamed_by_you": "Jina lako kwa ajili yake",
  "chat.contact.copy_peer_id": "Nakili kitambulisho cha peer",
  "chat.contact.verify": "Thibitisha anwani",
  "chat.contact.allow_ring": "Ruhusu arifa za kengele",
  "chat.contact.allow_ring_desc":
    "Waruhusu kupigisha simu yako kengele ili kuvuta usikivu wako, hata kama mazungumzo haya yamenyamazishwa. Hali ya kimya na Usinisumbue bado zinatumika.",
  "chat.contact.allow_ring_needs_keys":
    "Bado hakuna funguo za anwani hii. Mtumie ujumbe, au changanua msimbo wake, ili kumruhusu akupigie kengele.",
  "chat.contact.allow_ring_master_off":
    "Hakuna anayeweza kupigisha simu yako kengele hadi uwashe {setting} kwenye Mipangilio.",
  "chat.contact.ring_action": "Piga kengele",
  "chat.contact.ringing": "Inapiga kengele…",
  "chat.contact.ring_hint_nearby": "Kengele hufanya kazi tu wakiwa karibu",
  "chat.contact.ring_hint_not_allowed": "Hawajakuruhusu kuwapigia kengele",
  "chat.contact.ring_hint_snoozed": "Wameahirisha kengele kwa sasa",
  "chat.contact.ring_hint_too_soon": "Walipigiwa kengele muda mfupi uliopita",
  "chat.contact.ring_hint_again_in": "Piga kengele tena baada ya {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Matangazo",
  "chat.notices.post_area": "Bandika tangazo kwenye eneo hili",
  "chat.notices.post_mesh": "Bandika tangazo kwenye mesh",
  "chat.notices.mark_urgent": "Weka alama ya dharura",
  "chat.notices.post": "Bandika tangazo",
  "chat.notices.post_short": "Bandika",
  "chat.notices.delete": "Futa tangazo",
  "chat.notices.delete_title": "Ufute tangazo hili?",
  "chat.notices.delete_body":
    "Kila aliye nalo ataombwa aliondoe. Huwezi kutendua hatua hii.",
  "chat.notices.permanent": "La kudumu",
  "chat.notices.fades_soon": "litafifia hivi karibuni",
  "chat.notices.1_hour": "Saa 1",
  "chat.notices.6_hours": "Saa 6",
  "chat.notices.24_hours": "Saa 24",
  "chat.notices.7_days": "Siku 7",
  "chat.notices.fading": "linafifia",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Dharura",
  "chat.notices.permanent_warning":
    "Halififii kamwe. Ni la wazi kwa umma na limefungwa kwenye eneo hili, nawe huwezi kulirudisha.",
  "chat.notices.none":
    "Bado hakuna matangazo. Bandika moja ili libaki hapa kwa ajili ya wengine.",

  // ---- Chats: search results ----
  "chat.search.photos": "Picha",
  "chat.search.videos": "Video",
  "chat.search.audio": "Sauti",
  "chat.search.documents": "Hati",
  "chat.search.links": "Viungo",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Chuja kwa {filter}",
  "chat.search.no_photos": "Bado hakuna picha",
  "chat.search.no_videos": "Bado hakuna video",
  "chat.search.no_audio": "Bado hakuna sauti",
  "chat.search.no_documents": "Bado hakuna hati",
  "chat.search.no_links": "Bado hakuna viungo",
  "chat.search.no_ecash": "Bado hakuna ecash",
  "chat.search.no_photos_matching": "Hakuna picha zinazolingana na “{query}”",
  "chat.search.no_videos_matching": "Hakuna video zinazolingana na “{query}”",
  "chat.search.no_audio_matching": "Hakuna sauti zinazolingana na “{query}”",
  "chat.search.no_documents_matching": "Hakuna hati zinazolingana na “{query}”",
  "chat.search.no_links_matching": "Hakuna viungo vinavyolingana na “{query}”",
  "chat.search.no_ecash_matching": "Hakuna ecash inayolingana na “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} kutoka kwa {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} kutoka kwako",
  "chat.search.section_chats": "Gumzo",
  "chat.search.section_messages": "Jumbe",
  "chat.search.section_notices": "Matangazo",
  "chat.search.hint":
    "Tafuta kwenye jumbe na gumzo, au chagua kichujio hapo juu.",
  "chat.search.no_results": "Hakuna matokeo ya “{query}”",
  "chat.search.open_chat": "Fungua {name}",
  "chat.search.message_a11y": "{chat}, ujumbe kutoka kwa {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ujumbe wako: {snippet}",
  "chat.search.notice_a11y": "Tangazo kwenye {chat} kutoka {author}: {snippet}",
  "chat.search.urgent": "Dharura ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Weka alama zote kuwa zimesomwa",
  "chat.notif.clear_list": "Futa orodha",
  "chat.notif.title": "Arifa",
  "chat.notif.clear_short": "Futa",
  "chat.notif.close": "Funga arifa",
  "chat.notif.none": "Bado hakuna arifa",
  "chat.notif.none_desc":
    "Jumbe, kutajwa, na matangazo kutoka vituo na gumzo lako huonekana hapa.",
  "chat.notif.new": "Mpya",
  "chat.notif.notice_in": "tangazo kwenye {channel}",
  "chat.notif.in_room": "katika {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Sambaza kwa…",
  "chat.forward.to": "Sambaza kwa {name}",
  "chat.forward.cant_send_here": "Haiwezi kusambazwa hapa",
  "chat.forward.cant_send_to": "Haiwezi kusambazwa kwa {name}",
  "chat.forward.too_long_for_dm":
    "Ni ndefu mno kwa ujumbe wa moja kwa moja. Isambaze kwa chaneli au kikundi badala yake.",
  "chat.forward.too_long_for_public":
    "Ni ndefu mno kwa chumba cha umma, ambapo ingefichwa kama taka. Isambaze kwa kikundi badala yake.",
  "chat.forward.channels": "Vituo",
  "chat.forward.groups": "Vikundi",
  "chat.forward.locations": "Mahali",
  "chat.forward.dms": "Jumbe za moja kwa moja",
  "chat.forward.none": "Bado hakuna gumzo lingine",
  "chat.forward.app_row": "Haikusambazwa",
  "chat.forward.app_row_body":
    "Mstari huu umetoka kwa Airhop, si kwa mtu, kwa hivyo hakuna cha kusambaza.",
  "chat.forward.has_ecash":
    "Hii ina ecash, na atakayeidai kwanza ndiye anayebaki na pesa, kwa hivyo haisambazwi.",
  "chat.forward.public_title": "Sambaza kwa {name}?",
  "chat.forward.public_mesh_body":
    "Yeyote aliye karibu anaweza kuusoma huko, na hauwezi kurudishwa.",
  "chat.forward.public_geo_body":
    "Yeyote aliye katika eneo hili anaweza kuusoma huko, ikiwemo kupitia relay za umma za intaneti, na hauwezi kurudishwa.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Inaanzisha mesh…",
  "mesh.banner.no_bluetooth":
    "Hakuna Bluetooth kwenye kifaa hiki · intaneti pekee",
  "mesh.banner.bluetooth_off": "Bluetooth imezimwa · mesh haipatikani",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth imezimwa · mesh inaendelea kwa Wi-Fi",
  "mesh.banner.permission_needed": "Ruhusa ya Bluetooth inahitajika",
  "mesh.banner.blocked": "Bluetooth imezuiwa · iruhusu kwenye Mipangilio",
  "mesh.banner.advertising_unsupported":
    "Simu hii inaweza kuwaona wengine lakini haiwezi kugunduliwa",
  "mesh.banner.paused": "Mesh imesitishwa · hupo",
  "mesh.banner.location_off":
    "Mahali pamezimwa · vituo vya mahali vinafikia walio karibu pekee",
  "mesh.banner.battery_saver": "Kiokoa betri · inachanganua mara chache zaidi",
  "mesh.banner.wipe_incomplete":
    "Ufutaji haujakamilika · baadhi ya data huenda ikabaki, itajaribiwa tena wakati wa kufungua upya",
  "mesh.banner.identity_elsewhere":
    "Utambulisho wako upo pia kwenye simu nyingine · futa ile usiyoitumia",
  "mesh.banner.wifi_off": "Wi-Fi imezimwa · faili kubwa hutumwa polepole zaidi",
  "mesh.banner.clock_skew":
    "Saa ya simu hii si sahihi · weka tarehe na saa kuwa otomatiki",
  "mesh.banner.internet_off": "Intaneti imezimwa · Bluetooth pekee",
  "mesh.banner.relaying": "Hakuna peer karibu · inapitisha kupitia Nostr",
  "mesh.banner.tor": "Tor imewashwa · trafiki ya intaneti inaelekezwa",
  "mesh.banner.tor_starting": "Inaanzisha Tor · inaunganisha",
  "mesh.banner.tor_blocked":
    "Tor haikuweza kuunganisha · mesh bado inafanya kazi",
  "mesh.banner.gateway":
    "Lango la intaneti limewashwa · linapitisha kwa ajili ya peer walio karibu",
  "mesh.banner.bridge":
    "Daraja la mesh limewashwa · gumzo la umma limeunganishwa",
  "mesh.banner.background_limits": "{brand} inaweza kusitisha mesh chinichini",
  "mesh.banner.action.turn_on": "Washa",
  "mesh.banner.action.allow": "Ruhusu",
  "mesh.banner.action.resume": "Endelea",
  "mesh.banner.action.fix": "Rekebisha",
  "mesh.banner.hint.resume": "Huanzisha mesh tena",
  "mesh.banner.hint.enable_bluetooth": "Huiomba Android iwashe Bluetooth",
  "mesh.banner.hint.app_settings":
    "Hufungua ruhusa za Airhop kwenye mipangilio ya mfumo",
  "mesh.banner.hint.battery_settings":
    "Hufungua mipangilio ya shughuli za chinichini za simu hii",
  "mesh.banner.hint.tor_settings": "Hufungua mipangilio ya Tor ya Airhop",
  "mesh.banner.hint.enable_location":
    "Huomba ufikiaji wa mahali, au hueleza jinsi ya kuuruhusu kwenye Mipangilio",
  "mesh.banner.dismiss": "Ondoa: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Huficha noti hii kabisa",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Inatafuta peer walio karibu…",
  "mesh.radar.starting": "Inaanzisha mesh…",
  "mesh.radar.no_bluetooth": "Hakuna Bluetooth kwenye kifaa hiki",
  "mesh.radar.bluetooth_off": "Bluetooth imezimwa · haichanganui",
  "mesh.radar.permission_needed": "Ruhusa ya Bluetooth inahitajika",
  "mesh.radar.blocked": "Bluetooth imezuiwa",
  "mesh.radar.hint_rings": "Pete zinaonyesha nguvu ya ishara ya BLE, si umbali",
  "mesh.radar.hint_checking": "Inakagua Bluetooth na ruhusa",
  "mesh.radar.hint_internet": "Jumbe bado husafiri kupitia intaneti",
  "mesh.radar.hint_turn_on": "Washa Bluetooth ili kugundua peer",
  "mesh.radar.hint_allow": "Ruhusu Bluetooth ili kugundua peer",
  "mesh.radar.hint_allow_settings":
    "Ruhusu Bluetooth kwenye Mipangilio ili kugundua peer",
  "mesh.radar.signal_strong": "Kali",
  "mesh.radar.signal_medium": "Wastani",
  "mesh.radar.signal_weak": "Dhaifu",
  "mesh.radar.you_center": "Wewe, katikati ya mesh",
  "mesh.radar.sonar_hint":
    "Hucheza mzunguko wa sonar. Uchanganuzi tayari unaendelea bila kukoma.",
  "mesh.radar.paused": "Mesh imesitishwa · hupo",
  "mesh.radar.ring_hint":
    "Nafasi kwenye pete inaonyesha nguvu ya ishara, si umbali",
  "mesh.radar.set_online":
    "Weka hali yako kuwa Mtandaoni kwenye kichupo cha Wewe ili kugundua peer",
  "mesh.radar.peer_in_range": "{name}, ndani ya masafa",
  "mesh.radar.peer_recent": "{name}, walioonekana hivi karibuni",
  "mesh.radar.relay_in_range": "{name}, nodi ya relay, ndani ya masafa",
  "mesh.radar.relay_recent":
    "{name}, nodi ya relay, walioonekana hivi karibuni",
  "mesh.radar.peer_hint":
    "Hufungua chaguo za kumtumia ujumbe au kumlipa peer huyu",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Hakuna peer karibu",
  "mesh.peer.none_desc":
    "Vifaa vingine vyenye Airhop au bitchat vilivyo ndani ya masafa ya Bluetooth huonekana hapa.",
  "mesh.peer.id_copied": "Kitambulisho cha peer kimenakiliwa",
  "mesh.peer.copy_id": "Nakili kitambulisho cha peer",
  "mesh.peer.their_name": "Anajiita {name}",
  "mesh.peer.in_range": "Ndani ya masafa",
  "mesh.peer.relay": "Nodi ya relay",
  "mesh.peer.relay_body":
    "Redio ambayo mtu aliiacha ikiendelea ili kupanua mesh. Hubeba jumbe ambazo haiwezi kuzisoma. Hakuna mtu hapa wa kumtumia ujumbe.",
  "mesh.peer.relay_firmware": "Programu dhibiti {version}",
  "mesh.peer.relay_named": "{name}, nodi ya relay",
  "mesh.peer.send_dm": "Tuma ujumbe wa moja kwa moja",
  "mesh.peer.message": "Ujumbe",
  "mesh.peer.send_sats": "Tuma ecash",
  "mesh.peer.view_peer_online": "Tazama peer {name}, yuko mtandaoni",
  "mesh.peer.view_relay_online":
    "Tazama peer {name}, yuko mtandaoni, nodi ya relay",
  "mesh.peer.last_seen_at": "Alionekana mara ya mwisho {ago}",
  "mesh.peer.direct": "Muunganisho wa moja kwa moja",
  "mesh.peer.check_distance": "Kagua umbali",
  "mesh.peer.checking": "Inakagua",
  "mesh.peer.no_reply": "Hakuna jibu",
  "mesh.peer.no_reply_hint": "Huenda wamehama, au programu yao haijibu",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Kanda",
  "mesh.level.province": "Mkoa",
  "mesh.level.city": "Jiji",
  "mesh.level.neighborhood": "Mtaa",
  "mesh.level.block": "Kitalu cha jiji",
  "mesh.level.building": "Jengo",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Inayoweza kutumika",
  "wallet.balance.unit_hint": "Hubadilisha kati ya satoshi na bitcoin",
  "wallet.balance.a11y": "Salio {value} {unit}",
  "wallet.balance.locked":
    "Hifadhi ya pochi imefungwa. Ecash yako huwekwa kwenye faili iliyosimbwa ambayo ufunguo wake upo kwenye kihifadhi funguo cha kifaa, na haikuweza kufunguliwa. Fungua kifaa chako kisha ufungue Airhop tena.",
  "wallet.balance.tor_blocked":
    "Tor imewashwa, kwa hivyo maombi ya mint yamezuiwa: yangepita kwenye mtandao wazi na kuunganisha IP yako na ecash yako. Kutuma na kupokea kupitia mesh bado kunafanya kazi. Ili kufikia mint hata hivyo, washa {setting} kwenye Mipangilio.",
  "wallet.balance.offline":
    "Nje ya mtandao. Bado unaweza kuwalipa watu walio karibu na kutuma tokeni.",
  "wallet.balance.internet_off":
    "Intaneti imezimwa, kwa hivyo pochi inafanya kazi karibu tu. Washa {setting} kwenye Mipangilio ili kufikia mint.",
  "wallet.balance.unconfirmed_note": "{amount} bado haijathibitishwa na mint",
  "wallet.balance.reserved_note":
    "{amount} imetengwa kwa ajili ya utumaji unaoendelea",
  "wallet.balance.other_mint_note": "{amount} kwenye mint nyingine",
  "wallet.balance.test_mint_note":
    "Inajumuisha pesa za mchezo kutoka mint ya majaribio. Si bitcoin na haiwezi kutolewa kama fedha.",
  "wallet.token": "Tokeni",
  "wallet.action.send_disabled":
    "Tuma tokeni ya ecash, haipatikani salio likiwa tupu",
  "wallet.action.scan": "Changanua",
  "wallet.action.scan_a11y": "Changanua tokeni, ankara au npub",
  "wallet.choose.paste": "Bandika tokeni",
  "wallet.choose.paste_desc": "Hufanya kazi nje ya mtandao",
  "wallet.choose.scan": "Changanua msimbo wa QR",
  "wallet.choose.scan_desc": "Tokeni ya Cashu kutoka pochi yoyote",
  "wallet.choose.topup": "Ongeza salio kupitia Lightning",
  "wallet.choose.topup_desc": "Lipa ankara kutoka pochi yoyote ya Lightning",
  "wallet.choose.token": "Unda tokeni",
  "wallet.choose.token_desc":
    "Ishiriki au onyesha msimbo wa QR, hata nje ya mtandao",
  "wallet.choose.zap": "Tuma zap kwa mwasiliani wa Nostr",
  "wallet.choose.zap_desc": "Kwa npub yao, kupitia intaneti",
  "wallet.choose.invoice": "Lipa ankara ya Lightning",
  "wallet.choose.invoice_desc": "Toa kwenda pochi yoyote ya Lightning",
  "wallet.choose.tor_paused": "Imesitishwa wakati Tor imewashwa",
  "wallet.choose.offline": "Inahitaji intaneti",
  "wallet.choose.internet_off": "Intaneti imezimwa",
  "wallet.choose.needs_mint": "Ongeza mint kwanza",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Tokeni haikuweza kutengenezwa",
  "wallet.send.unverified_note":
    "Sehemu ya malipo haya ni ecash ambayo mint bado haijaithibitisha.",
  "wallet.send.title": "Tuma ecash",
  "wallet.send.amount_in": "Kiasi katika {unit}",
  "wallet.send.body":
    "Imetengenezwa nje ya mtandao kutoka ecash uliyo nayo tayari. Hakuna kinachoondoka kwenye salio lako kabisa hadi uthibitishe kuwa tokeni imefika.",
  "wallet.send.fee_note":
    "{spend} {unit} zitaondoka kwenye salio lako; {fee} za ziada hulipia ada ya mint ambayo wangeilipa wao",
  "wallet.send.qr_too_big":
    "Tokeni hii imegawanywa kwenye sarafu nyingi mno kiasi kwamba haiwezi kutoshea kwenye msimbo wa QR. Ishiriki au inakili badala yake, au sasisha kwenye mint ili kuziunganisha.",
  "wallet.send.bearer_note":
    "Yeyote anayeshikilia mfuatano huu ndiye anayemiliki pesa. Sarafu zimetengwa, hazijatumika: kama haitamfikia mtu yeyote unaweza kuzirudisha chini ya Shughuli.",
  "wallet.send.qr_too_big_short":
    "Tokeni hii imegawanywa kwenye sarafu nyingi mno kiasi kwamba haiwezi kutoshea kwenye msimbo wa QR. Ishiriki au inakili badala yake.",
  "wallet.send.scan_note":
    "Waache waichanganue hii kutoka pochi yao. Bado inaweza kurudishwa hadi utakapoiweka alama kuwa imepokelewa.",
  "wallet.send.mesh_note":
    "Tokeni hutoka kama ujumbe wa moja kwa moja uliosimbwa kupitia mesh. Hakuna intaneti inayohitajika.",
  "wallet.send.no_peers_note":
    "Fungua kichupo cha Mesh ili kupata vifaa vilivyo karibu, au shiriki tokeni kwa njia nyingine.",
  "wallet.send.send_to": "Tuma kwa {name}",
  "wallet.send.memo": "Dokezo (si lazima, husafiri pamoja na tokeni)",
  "wallet.send.building": "Inatengeneza…",
  "wallet.send.build": "Tengeneza tokeni",
  "wallet.send.inexact_body":
    "Sarafu zako haziwezi kutoa {amount} {unit} kamili nje ya mtandao. Tokeni ndogo zaidi unayoweza kutengeneza ni {spend} {unit}, na nje ya mtandao hakuna chenji: {extra} {unit} za ziada zitamwendea mpokeaji.\n\nKusasisha kwenye mint ukiwa mtandaoni kungegawanya sarafu zako kwenye vipande vinavyotoshea sawasawa.",
  "wallet.send.send_amount": "Tuma {amount}",
  "wallet.send.sent_to": "{amount} {unit} zimetumwa kwa {name}",
  "wallet.send.sent_to_body":
    "{route} Bado inaweza kurudishwa chini ya Shughuli hadi uthibitishe kuwa wameipata, au hadi mint itakapotuambia kuwa tokeni imekombolewa.",
  "wallet.send.copy_token": "Nakili tokeni",
  "wallet.send.share_token": "Shiriki tokeni",
  "wallet.send.open_in_wallet": "Fungua tokeni hii kwenye pochi nyingine",
  "wallet.send.open_in_wallet_short": "Fungua kwenye pochi",
  "wallet.send.to_peer": "Tuma tokeni kwa peer aliye karibu",
  "wallet.send.to_peer_short": "Tuma kwa peer",
  "wallet.send.mark_delivered": "Weka alama kuwa imepokelewa",
  "wallet.send.they_got_it": "Wameipata",
  "wallet.send.keep_pending": "Acha utumaji huu ukisubiri",
  "wallet.send.decide_later": "Amua baadaye",
  "wallet.send.no_peers": "Hakuna peer ndani ya masafa",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Haya ni malipo yako mwenyewe",
  "wallet.receive.own_payment_body":
    "Sarafu hizi bado zimetengwa kwa ajili ya utumaji ambao hujaumaliza, kwa hivyo hakuna cha kudai. Tumia Rudisha kwenye malipo hayo ili kuzirudisha moja kwa moja kwenye salio lako.",
  "wallet.receive.already_have": "Tayari ipo kwenye pochi yako",
  "wallet.receive.already_have_body":
    "Kila kitu kwenye tokeni hii tayari kimehifadhiwa hapa, kwa hivyo hakuna kilichoongezwa. Masalio hayajabadilika.",
  "wallet.receive.claiming": "Bado tunasubiri mint",
  "wallet.receive.claiming_body":
    "Dai la awali la tokeni hii bado halijathibitishwa na mint, kwa hivyo hakuna kipya kilichotumwa. Pochi italishughulikia yenyewe. Ikiwa mint haikuipokea kamwe, unaweza kuidai tena.",
  "wallet.receive.stored_unconfirmed":
    "Imehifadhiwa kutoka {mint}, lakini bado haijathibitishwa na mint ({reason}).",
  "wallet.receive.offline": "nje ya mtandao",
  "wallet.receive.redeemed_here":
    "Imekombolewa kwenye {mint}. Ecash hii sasa ni yako pekee: nakala ya mtumaji haifanyi kazi tena.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Imekombolewa kwenye {mint}. Sasa ni yako kwa uthibitisho: nakala ya tokeni hii aliyo nayo mtumaji haifanyi kazi tena.",
  "wallet.receive.pending_unconfirmed":
    "Imehifadhiwa kutoka {mint}, lakini mint bado haijathibitisha kuwa haijatumika. Saini yake inalingana, kwa hivyo tokeni ni halisi. Itathibitishwa na mint kiotomatiki utakapokuwa mtandaoni.",
  "wallet.receive.dleq_ok":
    "Saini ya mint inalingana, kwa hivyo tokeni ni halisi.",
  "wallet.receive.dleq_warning":
    "Hadi itakapothibitishwa mtandaoni, kimsingi mtumaji anaweza kuwa ameitumia mahali pengine.",
  "wallet.receive.failed": "Haikuweza kupokelewa",
  "wallet.receive.title": "Pokea ecash",
  "wallet.receive.body":
    "Bandika tokeni ya Cashu. Ukiwa mtandaoni hukombolewa kwenye mint papo hapo; nje ya mtandao huhifadhiwa na kuthibitishwa na mint kiotomatiki utakaporudi mtandaoni.",
  "wallet.receive.scan": "Changanua msimbo wa QR wa ecash",
  "wallet.receive.receiving": "Inapokea…",
  "wallet.receive.paste": "Bandika kutoka ubao wa kunakili",
  "wallet.receive.trust_mint_body":
    "Ongeza {mint} tu ikiwa unamwamini anayeiendesha: mint hushikilia Bitcoin inayoshikilia thamani ya ecash yako. Kuiongeza kunahitaji intaneti mara moja; baada ya hapo, tokeni zake zinaweza kupokelewa bila intaneti.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap imepokelewa kutoka {from}… na kukombolewa kwenye pochi yako.",
  "wallet.zap.title": "Tuma zap kwa utambulisho wa Nostr",
  "wallet.zap.not_npub": "si npub",
  "wallet.zap.bad_key": "ufunguo mbaya",
  "wallet.zap.invalid_pubkey": "Ufunguo wa umma si sahihi",
  "wallet.zap.invalid_pubkey_body":
    "Weka npub1… au ufunguo wa umma wa Nostr wa herufi 64 za hex.",
  "wallet.zap.sent": "Nutzap imetumwa",
  "wallet.zap.body":
    "Kama wanachapisha taarifa za nutzap za NIP-61, ecash hufungwa kwenye ufunguo wao ili mtu mwingine asiweze kuitumia, na haiwezi kurudishwa. Kama hawachapishi, hutumwa kama tokeni inayoweza kurudishwa. Utaambiwa lipi lililotokea.",
  "wallet.zap.contact": "Mtumie zap {name}",
  "wallet.zap.pubkey_placeholder": "npub1… au herufi 64 za hex",
  "wallet.zap.sending": "Inatuma…",
  "wallet.nostr.copied_body":
    "Mpe mtu hii na anaweza kukutumia zap kutoka Airhop au pochi nyingine yoyote ya Nostr, bila kuhitaji Bluetooth.",
  "wallet.nostr.copy_key":
    "Nakili ufunguo wako wa Nostr ili watu waweze kukutumia zap",
  "wallet.nostr.your_key": "Ufunguo wako wa Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Mint imeongezwa",
  "wallet.mint.add_failed": "Mint haikuweza kuongezwa",
  "wallet.mint.added_named": "{name} imeongezwa",
  "wallet.mint.added_body":
    "{mint} hutoa {units}. Funguo zake zimehifadhiwa kwenye kifaa hiki, kwa hivyo tokeni zitokazo kwake sasa zinaweza kukaguliwa hata bila intaneti.",
  "wallet.mint.remove_plain":
    "Uondoe {mint} kwenye pochi yako? Funguo zake zilizohifadhiwa nazo zitaondoka, kwa hivyo tokeni zitokazo kwake hazitaweza kukaguliwa nje ya mtandao.",
  "wallet.mint.remove_holdings":
    "{mint} inashikilia:\n{holdings}\nKuiondoa kunafuta yote haya kwenye kifaa hiki. Toa au tuma kwanza.",
  "wallet.mint.title": "Mint",
  "wallet.mint.none_desc":
    "Mint hutoa na kukomboa ecash yako. Ongeza moja ili kuongeza salio kupitia Lightning au kupokea tokeni zake.",
  "wallet.mint.add": "Ongeza mint",
  "wallet.mint.add_body":
    "Mint hushikilia Bitcoin inayoshikilia thamani ya ecash yako, kwa hivyo chagua ile ambayo ungeiamini na salio unaloliweka hapo. URL hukaguliwa kabla ya kuhifadhiwa. Endesha yako mwenyewe kwa Nutshell kama huoni haja ya kumwamini mtu yeyote.",
  "wallet.mint.consolidate_body":
    "Tokeni inaweza kutaja mint moja tu kila wakati, kwa hivyo salio lililotawanyika kwenye mint kadhaa haliwezi kulipa kiasi kikubwa kuliko kile ambacho kubwa zaidi inashikilia. Airhop inaweza kulihamisha: kila mint nyingine hulipa ankara ya Lightning iliyotolewa na ile uliyochagua. Hugharimu ada ndogo ya uelekezaji na huhitaji intaneti.",
  "wallet.mint.add_short": "Ongeza mint",
  "wallet.mint.checking": "Inakagua…",
  "wallet.mint.remove_with_balance": "Uondoe mint yenye salio?",
  "wallet.mint.remove": "Ondoa mint",
  "wallet.mint.delete_anyway": "Futa hata hivyo",
  "wallet.mint.consolidate": "Hamisha masalio yote kwenye mint moja",
  "wallet.mint.confirm_with": "Kagua salio na {mint}",
  "wallet.mint.available_amount": "{amount} {unit} zinapatikana",
  "wallet.mint.move_everything_to": "Hamisha kila kitu kwenda {mint}",
  "wallet.mint.consolidate_title": "Hamishia kwenye mint moja",
  "wallet.mint.moving": "Inahamisha…",
  "wallet.mint.move": "Hamisha",
  "wallet.mint.moved": "Imehamishwa",
  "wallet.mint.moved_body":
    "{amount} {unit} sasa zipo kwenye {mint}, baada ya {fees} {unit} za ada za uelekezaji za Lightning.",
  "wallet.mint.nothing_moved": "Hakuna kilichohamishwa",
  "wallet.mint.move_pending": "Iko njiani",
  "wallet.mint.deposit_pending":
    "{amount} {unit} zimetoka {mint} na ziko njiani kwenda {target}. Zitafika pindi uhamisho utakapochukuliwa, na pochi inaendelea kujaribu.",
  "wallet.mint.destination": "· lengwa",
  "wallet.mint.will_move": "· itahamishwa",
  "wallet.mint.issued_by": "Imetolewa na",
  "wallet.mint.test_badge": "Jaribio",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Kujaza pochi ya Airhop",
  "wallet.ln.invoice_failed": "Ankara haikuweza kutengenezwa",
  "wallet.ln.price_failed": "Ankara hii haikuweza kupangiwa bei",
  "wallet.ln.paid": "Imelipwa",
  "wallet.ln.deposit_credited":
    "Ankara imelipwa na {amount} {unit} zimetolewa na {mint}. Salio hili limethibitishwa: unaweza kulitumia nje ya mtandao mara moja.",
  "wallet.ln.withdrawn":
    "{amount} {unit} zimelipwa kupitia Lightning. Mint ilitoza {fee} {unit} kama ada za uelekezaji.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} zimelipwa kupitia Lightning. Mint ilitoza {fee} {unit} kama ada za uelekezaji, na kurudisha {change} {unit} za akiba kwenye salio lako.",
  "wallet.ln.payment_failed": "Malipo yameshindwa",
  "wallet.ln.deposit_body":
    "Mint hukupa ankara. Ilipe kutoka pochi yoyote ya Lightning na sat zitarudi kama ecash unayoweza kutumia nje ya mtandao.",
  "wallet.ln.pay_invoice_for":
    "Lipa ankara hii ya {amount} {unit}. Pochi inasubiri malipo na itatoa ecash yako yenyewe.",
  "wallet.ln.expired_body":
    "Ankara hii imekwisha muda. Kama tayari umeilipa, salio huwekwa kiotomatiki.",
  "wallet.ln.waiting_expires":
    "Inasubiri malipo · itakwisha muda baada ya {countdown}",
  "wallet.ln.withdraw_body":
    "Bandika ankara ya bolt11 na mint itailipa kutoka ecash yako. Utaambiwa akiba ya uelekezaji kwanza; kile ambacho uelekezaji hautumii hurudi kwenye salio lako.",
  "wallet.ln.up_to": "hadi {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Lipa {amount} {unit}",
  "wallet.ln.deposit_title": "Ongeza salio kupitia Lightning",
  "wallet.ln.amount_placeholder": "Kiasi katika sat",
  "wallet.ln.requesting": "Inaomba…",
  "wallet.ln.get_invoice": "Pata ankara",
  "wallet.ln.copy_invoice": "Nakili ankara",
  "wallet.ln.open_wallet": "Fungua kwenye pochi ya Lightning",
  "wallet.ln.open_wallet_short": "Fungua kwenye pochi",
  "wallet.ln.waiting": "Inasubiri malipo…",
  "wallet.ln.new_invoice": "Tengeneza ankara mpya",
  "wallet.ln.new_invoice_short": "Ankara mpya",
  "wallet.ln.withdraw_title": "Toa kwenda Lightning",
  "wallet.ln.scan_invoice": "Changanua msimbo wa QR wa ankara ya Lightning",
  "wallet.ln.paid_from": "Imelipwa kutoka",
  "wallet.ln.invoice": "Ankara",
  "wallet.ln.routing_reserve": "Akiba ya uelekezaji",
  "wallet.ln.reserved": "Imetengwa kutoka salio",
  "wallet.ln.paying": "Inalipa…",
  "wallet.ln.get_quote": "Pata bei",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Nakala rudufu haikuweza kuwekwa",
  "wallet.backup.on": "Nakala rudufu imewashwa",
  "wallet.backup.on_body":
    "Salio lako sasa linaweza kujengwa upya kutoka maneno hayo kumi na mawili.\n\nChochote ulichopewa na mtu mwingine hubaki nje ya kifungu hicho hadi usasishe kwenye mint, na urejeshaji unahitaji orodha yako ya mint, kwa hivyo iandike kando ya maneno hayo.",
  "wallet.backup.no_phrase": "Hakuna kifungu kilichohifadhiwa",
  "wallet.backup.no_phrase_body":
    "Kifungu cha urejeshaji hakikuweza kusomwa kutoka kihifadhi funguo cha kifaa. Fungua kifaa kisha ujaribu tena.",
  "wallet.backup.replace_title": "Ubadilishe kifungu chako cha sasa?",
  "wallet.backup.replace_body":
    "Tayari una kifungu cha urejeshaji. Kurejesha kingine hukibadilisha. Sarafu ambazo kifungu cha zamani kilizishikilia zitaendelea kutumika kwenye kifaa hiki, lakini hazitaweza kurejeshwa, kwa hivyo hakikisha maneno ya zamani yameandikwa kabla ya kuendelea.",
  "wallet.backup.replace": "Badilisha",
  "wallet.backup.replace_unseen_body":
    "Pochi hii tayari ina kifungu cha urejeshaji, kilichotengenezwa kwa ajili yako wakati wa kuisanidi, na sarafu zako ziliundwa nacho. Kurejesha kifungu kingine kunakibadilisha kabisa. Sarafu zinabaki kutumika kwenye kifaa hiki na huhamia kifungu kipya mara ijayo kila mint inaposasishwa.",
  "wallet.backup.invalid_phrase": "Kifungu hicho si sahihi",
  "wallet.backup.invalid_phrase_body":
    "Kifungu kina alama ya ukaguzi ndani yake na hiki hakiipiti. Tafuta neno lililoandikwa vibaya, lililokosekana, au lililobadilishwa nafasi.",
  "wallet.backup.not_bip39":
    "Haya si maneno ya BIP-39: {words}. Kagua tahajia.",
  "wallet.backup.add_mint_first": "Ongeza mint kwanza",
  "wallet.backup.add_mint_first_body":
    "Urejeshaji hufanya kazi kwa kuuliza mint ni sarafu zipi ilizokutia saini, kwa hivyo unahitaji kujua ni mint gani ya kuuliza. Ongeza mint ulizokuwa ukitumia, kisha urejeshe.",
  "wallet.backup.restore_failed": "Urejeshaji umeshindwa",
  "wallet.backup.phrase": "Kifungu cha urejeshaji",
  "wallet.backup.auth_prompt":
    "Thibitisha kuwa ni wewe ili kuonyesha kifungu chako cha urejeshaji",
  "wallet.backup.state_unconfirmed":
    "Nakala rudufu imewashwa lakini haijathibitishwa",
  "wallet.backup.state_off": "Nakala rudufu imezimwa",
  "wallet.backup.badge_on": "Imewashwa",
  "wallet.backup.badge_unconfirmed": "Haijathibitishwa",
  "wallet.backup.badge_off": "Imezimwa",
  "wallet.backup.view": "Tazama kifungu cha urejeshaji",
  "wallet.backup.setup": "Weka kifungu cha urejeshaji",
  "wallet.backup.view_short": "Tazama kifungu",
  "wallet.backup.setup_short": "Weka",
  "wallet.backup.restore": "Rejesha pochi kutoka kifungu cha urejeshaji",
  "wallet.backup.restore_short": "Rejesha",
  "wallet.backup.setup_title": "Weka kifungu cha urejeshaji",
  "wallet.backup.on_body_short":
    "Salio lako linaweza kujengwa upya kwenye kifaa kipya kutoka maneno yako kumi na mawili.",
  "wallet.backup.unconfirmed_body":
    "Hujawahi kuthibitisha kuwa umeandika nakala. Kwa sasa maneno yapo kwenye simu hii tu, na hilo ndilo hasa jambo ambalo nakala rudufu inapaswa kulinusurika. Tazama kifungu na ukiandike.",
  "wallet.backup.not_covered":
    "{amount} bado hazijashikiliwa. Sarafu ulizopewa hubeba siri za yeyote aliyezituma, kwa hivyo huingia chini ya kifungu chako tu zikishabadilishwa. Sasisha mint ili kuzilinda.",
  "wallet.backup.off_body":
    "Ecash yako ipo kwenye simu hii tu. Ukiipoteza, hakuna anayeweza kurejesha pesa, wewe ukiwemo. Kifungu cha urejeshaji ni maneno kumi na mawili yanayoweza kujenga upya salio lako popote.",
  "wallet.backup.about_to_see":
    "Karibu uone maneno kumi na mawili. Hayo ndiyo pesa.",
  "wallet.backup.exact_order":
    "Maneno kumi na mawili, katika mpangilio huu hasa. Yeyote aliye nayo ana salio lako.",
  "wallet.backup.verify_body":
    "Kifungu ambacho hakuna aliyekiandika ni kibaya kuliko kutokuwa na kifungu, kwa sababu kinaonekana kama wavu wa usalama ambao haupo. Maneno mawili ya kuthibitisha.",
  "wallet.backup.verify_mismatch":
    "Hilo halilingani. Kagua nakala yako iliyoandikwa.",
  "wallet.backup.restore_body":
    "Weka maneno kumi na mawili. Airhop hutoa upya sarafu zako na kuuliza kila mint ni zipi ilizotia saini, kwa hivyo salio hurudi kutoka kumbukumbu zinazohifadhiwa na mint.",
  "wallet.backup.warn_secret":
    "Yeyote anayeyasoma anaweza kuchukua salio lako. Usiyapige picha ya skrini wala usiyahifadhi kwenye simu hii.",
  "wallet.backup.warn_paper":
    "Yaandike kwenye karatasi na uyaweke mahali salama. Airhop haiwezi kukuonyesha tena simu ikipotea.",
  "wallet.backup.warn_scope":
    "Hujenga upya ecash yako pekee. Utambulisho, gumzo na anwani zako hazishikiliwi.",
  "wallet.backup.warn_mints":
    "Urejeshaji lazima uulize mint ni sarafu zipi ilizotia saini, kwa hivyo andika orodha yako ya mint kando ya maneno hayo.",
  "wallet.backup.preparing": "Inaandaa…",
  "wallet.backup.show_phrase": "Onyesha kifungu changu",
  "wallet.backup.your_phrase": "Kifungu chako cha urejeshaji",
  "wallet.backup.write_down": "Yaandike haya",
  "wallet.backup.copy_phrase":
    "Nakili kifungu cha urejeshaji kwenye ubao wa kunakili",
  "wallet.backup.copy_clipboard": "Nakili kwenye ubao wa kunakili",
  "wallet.backup.written_down": "Nimeyaandika",
  "wallet.backup.check_copy": "Kagua nakala yako",
  "wallet.backup.confirm": "Thibitisha",
  "wallet.backup.restore_title": "Rejesha kutoka kifungu",
  "wallet.backup.phrase_placeholder":
    "maneno kumi na mawili, yaliyotenganishwa kwa nafasi",
  "wallet.backup.no_mints_yet":
    "Bado hakuna mint iliyoongezwa. Urejeshaji lazima uulize mint mahususi, kwa hivyo ongeza kwanza zile ulizokuwa ukitumia.",
  "wallet.backup.scanning": "Inachanganua…",
  "wallet.backup.restore_progress":
    "{mint} · seti ya funguo {step} kati ya {total}",
  "wallet.backup.will_scan":
    "Zitachanganuliwa: {mints}. Mint ambayo hujaiongeza haiulizwi kamwe, kwa hivyo salio lake hubaki halionekani.",
  "wallet.backup.word_n": "Neno {position}",
  "wallet.backup.unreachable_mints":
    "Hazikufikika: {mints}. Salio lolote lililopo huko bado lipo. Jaribu tena ukiwa na muunganisho bora zaidi.",
  "wallet.backup.nothing_recovered":
    "Hakuna kilichorejeshwa kutoka mint zilizochanganuliwa.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Uweke alama kuwa imepokelewa?",
  "wallet.delivered.body":
    "Hii huachia {amount} {unit} kabisa. Kama hazikufika kamwe, hutaweza kuzirudisha.",
  "wallet.delivered.body_generic":
    "Hii huachia kiasi kilichotengwa kabisa. Kama hakikufika kamwe, hutaweza kukirudisha.",
  "wallet.delivered.cancel": "Bado",
  "wallet.delivered.confirm": "Wameipata",
  "wallet.reclaim.title": "Urudishe tokeni hii?",
  "wallet.reclaim.body":
    "{amount} {unit} zitarudi kwenye salio lako, na tokeni uliyotoa itaacha kufanya kazi mara tu mint itakapofikika. Wakiikomboa kabla ya hapo, pesa zitabaki kuwa zao.",
  "wallet.reclaim.keep": "Acha ikisubiri",
  "wallet.reclaim.confirm": "Rudisha",
  "wallet.reclaim.claimed_title": "Tayari wameikomboa",
  "wallet.reclaim.claimed_body":
    "Mint inasema tokeni hii tayari imekombolewa, kwa hivyo {amount} {unit} ziliwafikia na hakuna kilichorudi kwenye salio lako.",
  "wallet.copied.token_body":
    "Tokeni ipo kwenye ubao wako wa kunakili. Hubaki imetengwa hapa hadi utakapoiweka alama kuwa imepokelewa, kwa hivyo unaweza kuibandika tena kama jaribio la kwanza litashindwa.",
  "wallet.copied.refused_token_body":
    "Tokeni ipo kwenye ubao wako wa kunakili. Pochi hii haiihesabu tena, kwa hivyo unaweza kumrudishia aliyeituma.",
  "wallet.copied.phrase_body":
    "Kibandike kwenye kidhibiti cha nenosiri, kisha futa ubao wako wa kunakili. Programu nyingine zinaweza kusoma ubao wa kunakili, na kwenye baadhi ya mipangilio husawazishwa na vifaa vyako vingine.",
  "wallet.refresh.failed": "Kusasisha kumeshindwa",
  "wallet.refresh.partly": "Imesasishwa kwa sehemu",
  "wallet.refresh.done": "Imesasishwa",
  "wallet.refresh.unreachable":
    "Haikuweza kufikia {mints}. Kila kitu kingine kipo sawa.",
  "wallet.refresh.swapped":
    "{amount} {unit} zimethibitishwa na kubadilishwa kwa ecash mpya.",
  "wallet.refresh.secured":
    "{amount} {unit} sasa zinashikiliwa na kifungu chako cha urejeshaji.",
  "wallet.refresh.refused":
    "{amount} {unit} zimekataliwa na mint na kuondolewa kwenye salio lako. Tokeni bado ipo kwenye Shughuli.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} bado zinasubiri mint na zitathibitishwa baadaye.",
  "wallet.refresh.all_confirmed":
    "Kila kilichopo hapa tayari kilikuwa kimethibitishwa na mint.",
  "wallet.pending.reserved_desc":
    "Imetengenezwa na kutengwa, ufikishaji haujathibitishwa. Sarafu hushikiliwa nje ya salio lako ili zisitumike mara mbili.",
  "wallet.pending.locked_desc":
    "Tayari imefungwa kwenye ufunguo wa mpokeaji, kwa hivyo yeye pekee anaweza kuitumia. Ni kwamba tu bado haijamfikia. Shiriki tokeni ili kumaliza.",
  "wallet.pending.show_qr": "Onyesha tokeni hii kama msimbo wa QR",
  "wallet.pending.copy_again": "Nakili tokeni tena",
  "wallet.pending.share_again": "Shiriki tokeni tena",
  "wallet.pending.mark_delivered": "Weka alama kuwa imepokelewa",
  "wallet.pending.delivered": "Imepokelewa",
  "wallet.pending.reclaim_into": "Rudisha tokeni hii kwenye salio lako",
  "wallet.activity.title": "Shughuli",
  "wallet.activity.none": "Bado hakuna kitu",
  "wallet.activity.none_hint":
    "Ecash ni mpya kwako? Gusa {help} hapo juu ili kuona jinsi inavyofanya kazi.",
  "wallet.activity.show_fewer": "Onyesha malipo machache zaidi",
  "wallet.activity.show_less": "Onyesha kidogo",
  "wallet.activity.received_unconfirmed": "Yamepokelewa, hayajathibitishwa",
  "wallet.activity.received": "Yamepokelewa",
  "wallet.activity.receive_failed": "Kupokea kumeshindwa",
  "wallet.activity.reclaimed": "Yamerudishwa",
  "wallet.activity.send_failed": "Kutuma kumeshindwa",
  "wallet.activity.sent": "Yametumwa",
  "wallet.activity.status_pending": "yanasubiri",
  "wallet.activity.status_failed": "yameshindwa",
  "wallet.activity.status_reclaimed": "yamerudishwa",
  "wallet.activity.status_expired": "yamekwisha muda",
  "wallet.activity.ln_deposit": "Kuongeza salio kupitia Lightning",
  "wallet.activity.ln_withdrawal": "Utoaji wa Lightning",
  "wallet.activity.nutzap_received": "Nutzap imepokelewa",
  "wallet.activity.nutzap_claiming": "Nutzap, inadaiwa",
  "wallet.activity.spent_removed": "Sarafu zilizotumika zimeondolewa",
  "wallet.activity.refreshed": "Imekaguliwa na mint",
  "wallet.activity.refreshing": "Inakagua na mint",
  "wallet.activity.copy_refused": "Nakili tokeni iliyokataliwa",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh haipo mtandaoni",
  "wallet.mesh_offline_body":
    "Huduma ya mesh haiendeshwi, kwa hivyo hakuna wa kumkabidhi tokeni. Hubaki imetengwa chini ya Shughuli.",
  "wallet.xfer.route_mesh":
    "Imekabidhiwa moja kwa moja kwa kifaa chao kupitia mesh.",
  "wallet.xfer.route_nostr":
    "Walikuwa nje ya masafa ya Bluetooth, kwa hivyo ilipita kwenye intaneti badala yake.",
  "wallet.xfer.route_courier":
    "Hakuna njia ya kuwafikia kwa sasa. Vifaa vingine vitaibeba na kuifikisha mojawapo litakapowafikia.",
  "wallet.xfer.route_queued":
    "Bado hawafikiki. Ipo kwenye foleni na itatoka mara tu watakapofikika.",
  "wallet.xfer.route_too_large_airhop":
    "Ni kubwa mno kupita kwenye intaneti au kubebwa na vifaa vingine. Itatumwa kupitia Bluetooth watakaporudi kwenye masafa, au shiriki tokeni kutoka Shughuli ili kuwalipa sasa.",
  "wallet.xfer.route_too_large":
    "Ni kubwa mno kwa njia yoyote ya kuwafikia: tokeni ya ukubwa huu hufikia simu ya Airhop pekee kupitia Bluetooth. Ishiriki kutoka Shughuli ili kuwalipa.",
  "wallet.xfer.mesh_offline_body":
    "Huduma ya mesh haiendeshwi, kwa hivyo hakuna njia ya kukabidhi tokeni. Hakuna kilichopunguzwa.",
  "wallet.xfer.could_not_send": "Haikuweza kutumwa",
  "wallet.xfer.inexact_body":
    "Sarafu zako haziwezi kutoa {amount} {unit} kamili nje ya mtandao. Tokeni ndogo zaidi unayoweza kutengeneza ni {spend} {unit}, na {extra} {unit} za ziada zitawaendea bila njia ya kuzirudisha.\n\nKusasisha kwenye mint ukiwa mtandaoni hugawanya sarafu zako kwenye vipande vinavyotoshea sawasawa.",
  "wallet.xfer.send_amount": "Tuma {amount}",
  "wallet.xfer.mesh_offline": "Mesh haipo mtandaoni",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Imefungwa kwenye ufunguo wao na kuchapishwa kwenye Nostr. Ni yao wawe mtandaoni au la.",
  "wallet.pay.rail_nutzap_dm":
    "Imefungwa kwenye ufunguo wao. Relay haikuikubali, kwa hivyo iliwaendea kama ujumbe badala yake.",
  "wallet.pay.rail_nutzap_undelivered":
    "Imefungwa kwenye ufunguo wao, lakini bado hakuna kilichoweza kuibeba. Ipo kwenye foleni, na tokeni ipo chini ya Shughuli.",
  "wallet.pay.final":
    "Malipo yaliyofungwa hayawezi kurudishwa: ufunguo wao pekee ndio unaoweza kutumia sarafu hizi sasa.",
  "wallet.pay.reclaimable":
    "Bado inaweza kurudishwa kutoka Shughuli hadi uthibitishe kuwa imefika.",
  "wallet.pay.why_no_relay":
    "Imetumwa kwa njia hii kwa sababu hapakuwa na muunganisho wa relay.",
  "wallet.pay.why_no_shared_mint":
    "Imetumwa kwa njia hii kwa sababu huna salio la kutosha kwenye mint yoyote wanayoikubali.",
  "wallet.pay.why_no_nutzap_info":
    "Imetumwa kwa njia hii kwa sababu mpokeaji hajachapisha taarifa za nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} kwa {name}",
  "wallet.pay.thread_receipt":
    "Umetuma {amount} {unit}, zimefungwa kwenye ufunguo wao.",
  "wallet.pay.title": "Tuma ecash",
  "wallet.pay.to": "Kwa {name}",
  "wallet.pay.amount": "Kiasi katika sat",
  "wallet.pay.memo": "Dokezo (si lazima, la wazi kwa umma)",
  "wallet.pay.send": "Tuma",
  "wallet.pay.sending": "Inatuma…",
  "wallet.pay.action": "Tuma ecash",
  "wallet.pay.confirm_title": "Tuma {amount} {unit} kwa {name}?",
  "wallet.pay.confirm_final":
    "Imefungwa kwa ufunguo wao. Ikishatumwa, haiwezi kurudishwa.",
  "wallet.pay.confirm_reclaimable":
    "Unaweza kuirudisha kutoka Shughuli hadi waichukue.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Ufikiaji wa kamera",
  "wallet.scan.camera_purpose": "kuchanganua msimbo wa QR wa ecash",
  "wallet.scan.photo_label": "Ufikiaji wa picha",
  "wallet.scan.photo_purpose": "kusoma QR ya ecash kutoka kwenye picha",
  "wallet.scan.no_token":
    "Hakuna tokeni ya ecash iliyopatikana kwenye picha hiyo.",
  "wallet.scan.no_invoice":
    "Hakuna ankara ya Lightning iliyopatikana kwenye picha hiyo.",
  "wallet.scan.unreadable": "Picha hiyo haikuweza kusomwa.",
  "wallet.scan.camera_failed":
    "Kamera haikuweza kuanza. Funga programu nyingine za kamera kisha ujaribu tena.",
  "wallet.scan.close": "Funga kichanganuzi",
  "wallet.scan.on_device":
    "Husomwa kwenye kifaa hiki; hakuna kinachotumwa popote.",
  "wallet.scan.aim_token": "Elekeza kwenye msimbo wa QR wa ecash.",
  "wallet.scan.aim_invoice":
    "Elekeza kwenye msimbo wa QR wa ankara ya Lightning.",
  "wallet.scan.title_token": "Changanua ecash",
  "wallet.scan.title_invoice": "Changanua ankara",
  "wallet.scan.title_any": "Changanua msimbo wa QR",
  "wallet.scan.aim_any":
    "Elekeza kwenye msimbo wa QR wa tokeni, ankara au npub.",
  "wallet.scan.no_any":
    "Hakuna tokeni, ankara au npub iliyopatikana kwenye picha hiyo.",
  "wallet.scan.not_usable": "Airhop haiwezi kutumia msimbo huu wa QR hapa.",
  "wallet.scan.use_camera_a11y": "Changanua kwa kamera",
  "wallet.scan.use_camera": "Tumia kamera",
  "wallet.scan.pick_image_a11y":
    "Soma msimbo wa QR kutoka picha iliyohifadhiwa",
  "wallet.scan.pick_image": "Chagua kutoka kwenye picha",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu ni nini?",
  "wallet.explain.intro":
    "Cashu ni ecash ya Bitcoin. Tokeni ni mfuatano wenye thamani ya pesa kwa yeyote anayeushikilia, uliotiwa saini kwa upofu na mint ili mint isijue nani alitumia nini. Hakuna akaunti, hakuna kuingia. Airhop haishikilii pesa zako kamwe: sarafu zako ziko kwenye simu hii, na hutolewa na mint unazochagua.",
  "wallet.explain.send": "Tuma",
  "wallet.explain.send_desc":
    "Hugeuza kiasi kuwa tokeni unayoweza kumkabidhi peer aliye karibu kupitia Bluetooth, au kuishiriki kama maandishi. Hufanya kazi bila intaneti. Sarafu hubaki zimetengwa hadi uthibitishe kuwa imefika.",
  "wallet.explain.receive": "Pokea",
  "wallet.explain.receive_desc":
    "Bandika tokeni ili kuiongeza. Ukiwa mtandaoni hubadilishwa kwenye mint mara moja, jambo linalofanya iwe yako kwa uthibitisho. Nje ya mtandao huhifadhiwa bila kuthibitishwa, kisha huthibitishwa na mint kiotomatiki utakaporudi mtandaoni.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Hulipa utambulisho wa Nostr. Kama wanachapisha taarifa za nutzap za NIP-61, ecash hufungwa kwenye ufunguo wao ili wao pekee waweze kuitumia. Vinginevyo hurudi kwenye ujumbe wa moja kwa moja uliosimbwa. Huhitaji intaneti.",
  "wallet.explain.add_mint": "Ongeza mint",
  "wallet.explain.add_mint_desc":
    "Huhifadhi mint inayotoa na kukomboa ecash yako, na huhifadhi funguo zake za umma ili tokeni zitokazo kwake ziweze kukaguliwa nje ya mtandao. Chagua mint ambayo ungeiamini na salio unaloliweka hapo.",
  "wallet.explain.phrase": "Kifungu cha urejeshaji",
  "wallet.explain.phrase_desc":
    "Sarafu zako hutokana na maneno kumi na mawili ambayo pochi hutengeneza mwanzoni, ili simu mpya iweze kujenga upya salio kwa kuuliza mint zako ni sarafu zipi walizotia saini. Hadi uyatazame na kuyaandika, yapo kwenye simu hii tu.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Pochi imefungwa",
  "wallet.err.mint_unreachable": "Mint haifikiki",
  "wallet.err.tor_blocked": "Imezuiwa Tor ikiwa imewashwa",
  "wallet.err.insufficient": "Salio halitoshi",
  "wallet.err.exact_amount": "Haiwezi kutuma kiasi hicho hasa",
  "wallet.err.no_mint": "Hakuna mint",
  "wallet.err.mint_unsupported": "Mint haiwezi kufanya hivyo",
  "wallet.err.mint_refused": "Mint imekataa",
  "wallet.err.unreadable": "Tokeni isiyosomeka",
  "wallet.err.rejected": "Tokeni imekataliwa",
  "wallet.err.already_spent": "Tayari imetumika",
  "wallet.err.change_pending": "Imelipwa, chenji inasubiri",
  "wallet.svc.mint_unreachable": "Haikuweza kuifikia mint.",
  "wallet.svc.mint_http_error": "Mint ilijibu kwa hitilafu (HTTP {status}).",
  "wallet.svc.tor_ios": "Maombi ya mint hayapiti kwenye Tor kwenye iOS.",
  "wallet.svc.tor_ios_body":
    "Tor kwenye iOS hufunika Nostr pekee, kwa hivyo ombi hili lingeifikia mint kupitia mtandao wazi na kuunganisha IP yako na ecash hii. Washa {setting} kwenye Mipangilio, au zima Tor kwanza. Kutuma na kupokea ecash kupitia mesh bado kunafanya kazi.",
  "wallet.svc.internet_off": "Intaneti imezimwa, kwa hivyo mint haipatikani.",
  "wallet.svc.internet_off_body":
    "Washa {setting} kwenye Mipangilio. Kutuma na kupokea ecash karibu bado kunafanya kazi.",
  "wallet.svc.keys_uncached":
    "Funguo za mint hii hazijahifadhiwa kwenye kifaa hiki.",
  "wallet.svc.keys_uncached_body":
    "Fungua pochi mara moja ukiwa mtandaoni ili kuzipata.",
  "wallet.svc.phrase_invalid": "Kifungu hicho cha urejeshaji si sahihi.",
  "wallet.svc.phrase_invalid_body":
    "Tafuta neno lililoandikwa vibaya au lililokosekana. Kifungu kina alama ya ukaguzi ndani yake, kwa hivyo neno moja baya hukifanya kizima kisiwe sahihi.",
  "wallet.svc.phrase_unreadable":
    "Kifungu chako cha urejeshaji hakikuweza kusomwa kwenye simu hii.",
  "wallet.svc.phrase_unreadable_body":
    "Hakuna kilichobadilishwa na hakuna kifungu kipya kilichoundwa. Jaribu tena simu ikiwa imefunguliwa. Kwa sasa ecash yako bado inafanya kazi.",
  "wallet.svc.need_mint": "Ongeza angalau mint moja kwanza.",
  "wallet.svc.need_mint_body":
    "Urejeshaji hufanya kazi kwa kuuliza mint ni sarafu zipi ilizokutia saini, kwa hivyo unahitaji kujua ni mint gani ya kuuliza.",
  "wallet.svc.restored": "Imerejeshwa kutoka kifungu cha urejeshaji",
  "wallet.svc.storage_locked": "Hifadhi ya pochi imefungwa.",
  "wallet.svc.storage_locked_body":
    "Airhop huweka ecash yako kwenye faili iliyosimbwa ambayo ufunguo wake upo kwenye kihifadhi funguo cha kifaa. Fungua kifaa kisha ufungue programu tena.",
  "wallet.svc.bad_url": "Hiyo si URL halali.",
  "wallet.svc.needs_https": "URL ya mint lazima ianze na https://.",
  "wallet.svc.refuse_http": "Tunakataa kutumia mint kupitia http tupu.",
  "wallet.svc.refuse_http_body":
    "Yeyote aliye njiani kwenye mtandao angeweza kusoma au kubadilisha ecash yako. Tumia mint yenye https://.",
  "wallet.svc.mint_not_saved": "Mint haikuweza kuhifadhiwa.",
  "wallet.svc.unreadable_token": "Hiyo si tokeni ya Cashu inayosomeka.",
  "wallet.svc.unreadable_token_body":
    "Tokeni huanza na cashuA au cashuB. Hakikisha hakuna kilichokatika ilipokuwa ikinakiliwa.",
  "wallet.svc.keyset_unknown":
    "Tokeni hii inatumia funguo mpya kutoka kwa mint yake.",
  "wallet.svc.keyset_unknown_body":
    "Mint haipatikani sasa hivi ili kuzileta. Hakuna kilichopotea: ipokee tena ukiwa mtandaoni.",
  "wallet.svc.keyset_rotated": "Mint imebadilisha funguo zake hivi punde.",
  "wallet.svc.keyset_rotated_body":
    "Ilikataa ombi kabla chochote hakijahamishwa, kwa hivyo salio lako halijabadilika. Jaribu tena baada ya dakika moja.",
  "wallet.svc.wrong_mint": "Tokeni hii haikutiwa saini na mint inayoitaja.",
  "wallet.svc.wrong_mint_body":
    "Saini ya angalau sarafu moja hailingani na funguo za mint. Hakuna kilichoongezwa.",
  "wallet.svc.unit_mismatch":
    "Sarafu za tokeni hii haziko katika aina ya fedha inayoitaja.",
  "wallet.svc.unit_mismatch_body":
    "Imeandikwa {label}, lakini baadhi ya sarafu zake zilitolewa kwa {actual}. Mwombe mtumaji tokeni mpya. Hakuna kilichoongezwa.",
  "wallet.svc.locked_other":
    "Sarafu hizi zimefungwa kwenye pochi ya mtu mwingine.",
  "wallet.svc.locked_other_body":
    "Ni mtu zilizofungiwa pekee anayeweza kuzidai. Hakuna kilichoongezwa.",
  "wallet.svc.coins_refused":
    "Mint imekataa sarafu hizi, kwa hivyo hazihesabiwi tena. Tokeni imehifadhiwa hapa ukitaka kuirudisha.",
  "wallet.svc.coins_unredeemable":
    "Sarafu hizi haziwezi kukombolewa kwenye mint hii, kwa hivyo hazihesabiwi tena. Tokeni imehifadhiwa hapa ukitaka kuirudisha.",
  "wallet.svc.reclaim_refused":
    "Mint haikukubali kurudisha sarafu za utumaji huu, kwa hivyo hazihesabiwi tena. Tokeni yake imehifadhiwa hapa ili uinakili.",
  "wallet.svc.locked_ours_offline": "Malipo haya yamefungwa kwenye pochi yako.",
  "wallet.svc.locked_ours_offline_body":
    "Yadai ukiwa mtandaoni. Kwa sasa hakuna mtu mwingine anayeweza kuyachukua.",
  "wallet.svc.offline_cap":
    "Ukiwa nje ya mtandao, ecash isiyothibitishwa ina kikomo cha {limit} kwa kila mint.",
  "wallet.svc.offline_unchecked":
    "Ecash hii haiwezi kukaguliwa nje ya mtandao.",
  "wallet.svc.claim_online_body":
    "Dai hii ukiwa mtandaoni, mint itakapoweza kuithibitisha.",
  "wallet.svc.already_spent": "Ecash hii tayari imetumika.",
  "wallet.svc.already_spent_body":
    "Yeyote aliyetuma tokeni hii aliikomboa kwanza, au alituma tokeni ileile kwa mtu mwingine pia.",
  "wallet.svc.amount_positive": "Weka kiasi kikubwa kuliko sifuri.",
  "wallet.svc.coins_raced":
    "Sarafu hizo zimetumiwa punde tu na malipo mengine.",
  "wallet.svc.coins_raced_body":
    "Hakuna kilichopunguzwa. Jaribu tena na pochi itachagua seti tofauti.",
  "wallet.svc.no_ecash": "Bado hakuna ecash.",
  "wallet.svc.no_ecash_body":
    "Ongeza mint na uongeze salio kupitia Lightning, au pokea tokeni kutoka kwa mtu.",
  "wallet.svc.split_across_mints":
    "Salio lako limegawanywa kwenye mint kadhaa.",
  "wallet.svc.mint_says_spent":
    "Mint imeripoti kuwa ecash hii tayari imetumika.",
  "wallet.svc.issue_against_invoice":
    "kutoa ecash dhidi ya ankara ya Lightning",
  "wallet.svc.pay_invoice": "kulipa ankara ya Lightning",
  "wallet.svc.unknown_deposit": "Ombi la kuongeza salio lisilojulikana.",
  "wallet.svc.invoice_expired_before":
    "Ankara ilikwisha muda kabla haijalipwa.",
  "wallet.svc.invoice_expired": "Ankara hiyo imekwisha muda.",
  "wallet.svc.invoice_unpaid": "Ankara bado haijalipwa.",
  "wallet.svc.payment_unknown_after":
    "{reason} Hali ya malipo haijulikani; itakaguliwa tena wakati wa kusasisha kunakofuata.",
  "wallet.svc.melt_change_pending": "Ankara yako imelipwa.",
  "wallet.svc.melt_change_pending_body":
    "Mint bado hairudishi ada ya uelekezaji isiyotumika. Hudaiwa yenyewe wakati wa kusasisha kunakofuata, na hakuna kinachopotea wakati huo.",
  "wallet.svc.mint_did_not_pay":
    "Mint haikulipa ankara hii. Salio lako halijabadilika.",
  "wallet.svc.not_an_invoice": "Hiyo si ankara ya Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Bandika ankara ya bolt11 inayoanza na lnbc.",
  "wallet.svc.insufficient_for_invoice": "Salio halitoshi kwa ankara hii.",
  "wallet.svc.coins_raced_invoice_body":
    "Hakuna kilichopunguzwa na ankara haikulipwa. Jaribu tena.",
  "wallet.svc.same_mint": "Chagua mint lengwa tofauti.",
  "wallet.svc.same_mint_body":
    "Chanzo na lengwa ni mint ileile, kwa hivyo hakuna cha kuhamisha.",
  "wallet.svc.quote_failed_retried":
    "Bei imeshindwa, uunganishaji umejaribiwa tena",
  "wallet.svc.amount_unfit_retried":
    "Kiasi hakikutoshea, uunganishaji umejaribiwa tena",
  "wallet.svc.cannot_size": "Ukubwa wa uhamishaji huu haukuweza kupimwa.",
  "wallet.svc.insufficient_at_mint": "Salio halitoshi kwenye {mint}.",
  "wallet.svc.inexact_title":
    "Sarafu zako haziwezi kutoa {amount} {unit} kamili nje ya mtandao.",
  "wallet.svc.inexact_detail":
    "Tokeni ndogo zaidi unayoweza kutuma ni {spend} {unit}. Nje ya mtandao hakuna chenji, kwa hivyo {extra} {unit} za ziada zitamwendea mpokeaji.",
  "wallet.svc.spend_changed":
    "Utumaji huu sasa ungechukua {spend} {unit}, zaidi ya ulivyokubali.",
  "wallet.svc.spend_changed_body":
    "Sarafu zako zilibadilika ulipokuwa ukiamua. Hakuna kilichotumwa. Jaribu tena ili kuona kiasi kipya.",
  "wallet.svc.no_single_mint":
    "Hakuna mint moja inayoshikilia {amount} {unit}. Ecash kutoka mint tofauti haiwezi kuunganishwa kwenye tokeni moja: iunganishe kwenye mint moja kwanza, au ituma kwa viasi tofauti.",
  "wallet.svc.have_tried_send":
    "Una {total} {unit}, na ulijaribu kutuma {amount}.",
  "wallet.svc.invoice_needs":
    "Ankara hii inahitaji {total} {unit} pamoja na akiba ya uelekezaji, nawe una {balance}.",
  "wallet.svc.nothing_to_move": "{mint} haina {unit} za kuhamisha.",
  "wallet.svc.consolidate_memo": "Uunganishaji kutoka {mint}",
  "wallet.svc.cannot_size_detail":
    "Baada ya ada za uelekezaji za Lightning, {from} haiwezi kuhamisha kiasi chenye manufaa kwenda {to}. Jaribu kuhamisha kiasi kidogo mahususi badala yake.",
  "wallet.svc.mint_cannot": "{mint} haiwezi {action}.",
  "wallet.svc.no_nut": "Mint haitangazi NUT-{nut}.",
  "wallet.svc.unknown_mint": "Malipo hayo yanataja mint usiyoitumia.",
  "wallet.svc.unknown_mint_body":
    "Iongeze mint mwenyewe kama unaiamini; hakuna kinachokombolewa kutoka mint ambayo hujaichagua.",
  "wallet.svc.locked_undelivered":
    "Imefungwa kwenye ufunguo wao lakini bado haijafikishwa. Shiriki tokeni kutoka muamala huu ili kuikamilisha.",
  "wallet.svc.swap_lost":
    "Mint haikuwahi kukamilisha ubadilishaji huu, kwa hivyo hakuna kilichotolewa dhidi yake.",
  "wallet.svc.mint_lost":
    "Mint ilitoa salio hili lililoongezwa, lakini sarafu zake hazikuweza kujengwa upya. Kurejesha kutoka kwa kifungu chako cha urejeshaji kunazirudisha.",
  "wallet.svc.swap_unreadable":
    "Ubadilishaji huu ulihifadhiwa kwa namna ambayo toleo hili haliwezi kuicheza tena.",
  "wallet.svc.lock_in_doubt": "Malipo haya huenda yamepita au hayajapita.",
  "wallet.svc.lock_in_doubt_body":
    "Hakuna kingine kilichotumwa. Sarafu zimeshikiliwa hadi mint ithibitishe matokeo. Ikiwa malipo yalipita, tokeni iliyofungwa itaonekana chini ya Shughuli ili uikabidhi. Kama sivyo, sarafu zinarudi.",
  "wallet.svc.send_spent_by_swap":
    "Sarafu hizi zilibadilishwa kurudi kwenye pochi yako kabla tokeni hii haijachukuliwa, kwa hivyo haiwezi kuchukuliwa tena. Thamani iko kwenye salio lako.",
  "wallet.svc.payment_in_doubt_body":
    "Sarafu zimeshikiliwa hadi mint ithibitishe matokeo, ambayo yatakaguliwa tena wakati wa kuonyesha upya unaofuata. Usilipe ankara hii tena hadi wakati huo.",
  "wallet.svc.mint_removed":
    "Uliondoa mint hii, kwa hivyo hili halifuatiliwi tena.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Imethibitishwa kupitia QR",
  "contacts.qr.keys_unverified": "Funguo zimepokelewa, hazijathibitishwa",
  "contacts.qr.not_verified": "Bado haijathibitishwa",
  "contacts.qr.message": "Ujumbe",
  "contacts.qr.add": "Ongeza anwani",
  "contacts.qr.scan_title": "Changanua msimbo wa QR",
  "contacts.qr.aim": "Elekeza kamera yako kwenye msimbo wao wa QR",
  "contacts.qr.add_desc": "Mfikie mtu ambaye hayuko karibu kwenye mesh.",
  "contacts.qr.peer_id_hint":
    "Kitambulisho cha peer kina herufi 16. Msimbo wa anwani huanza na airhop:.",
  "contacts.qr.or_scan": "au changanua QR yao",
  "contacts.qr.trust_note":
    "Ni QR unayoichanganua kwa kamera pekee inayothibitisha ufunguo wao. Msimbo uliobandikwa hubeba funguo zao lakini si uthibitisho kwamba ulitoka kwao.",
  "contacts.qr.peer_id": "Kitambulisho cha peer au msimbo wa anwani",
  "contacts.qr.peer_id_placeholder": "Bandika kitambulisho au msimbo wa anwani",
  "contacts.qr.scan_camera_a11y": "Changanua msimbo wa QR kwa kamera",
  "contacts.qr.scan_camera_desc": "Tumia kamera yako",
  "contacts.qr.upload_a11y": "Pakia picha ya QR kutoka kwenye ghala",
  "contacts.qr.upload": "Pakia kutoka kwenye ghala",
  "contacts.qr.upload_desc": "Chagua picha ya QR iliyohifadhiwa",
  "contacts.qr.scan_a11y": "Ongeza anwani kwa kuchanganua msimbo wa QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Bandika kitambulisho cha peer chenye herufi 16, kiungo cha airhop://peer/…, au msimbo wa anwani.",
  "contacts.scan.camera_label": "Ufikiaji wa kamera",
  "contacts.scan.camera_purpose": "kuchanganua msimbo wa QR wa anwani",
  "contacts.scan.camera_needed":
    "Ufikiaji wa kamera unahitajika ili kuchanganua. Bado unaweza kuongeza kwa kitambulisho cha peer.",
  "contacts.scan.camera_failed":
    "Kamera haikuweza kuanza. Funga programu nyingine za kamera kisha ujaribu tena.",
  "contacts.scan.photo_label": "Ufikiaji wa picha",
  "contacts.scan.photo_purpose": "kuchanganua msimbo wa QR uliouhifadhi",
  "contacts.scan.photo_needed":
    "Ufikiaji wa picha unahitajika ili kuchagua picha. Bado unaweza kuongeza kwa kitambulisho cha peer.",
  "contacts.scan.no_qr":
    "Hakuna msimbo wa QR wa Airhop uliopatikana kwenye picha hiyo.",
  "contacts.scan.unreadable":
    "Msimbo wa QR haukuweza kusomwa kutoka kwenye picha hiyo.",
  "contacts.scan.bitchat_expired":
    "Msimbo huo wa bitchat umekwisha muda. Waombe wafungue QR yao tena.",
  "contacts.scan.tampered":
    "Msimbo huu wa QR si sahihi: funguo zake hazipiti ukaguzi. Huenda umeingiliwa.",
  "contacts.scan.key_conflict":
    "Tayari una ufunguo tofauti wa mtu huyu, kwa hivyo hakuna kilichobadilika. Changanua msimbo wake ana kwa ana ili kuubadilisha.",
  "contacts.scan.already_added": "Tayari yuko kwenye anwani zako",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Inasubiri ufikiaji wa kamera…",
  "contacts.verify.camera_off": "Kamera imezimwa",
  "contacts.verify.open_settings": "Fungua Mipangilio",
  "contacts.verify.verified": "Imethibitishwa",
  "contacts.verify.different": "Anwani tofauti",
  "contacts.verify.scan_again": "Changanua tena",
  "contacts.verify.failed": "Haikuweza kuthibitishwa",
  "contacts.verify.done": "Imekamilika",
  "contacts.verify.title": "Thibitisha {name}",
  "contacts.verify.aim": "Elekeza kamera yako kwenye msimbo wao wa QR",
  "contacts.verify.camera_off_body":
    "Washa ufikiaji wa kamera kwenye Mipangilio ili kuthibitisha kwa QR.",
  "contacts.verify.match_body":
    "Ufunguo wa {name} unalingana. Unaweza kumwamini anwani hii.",
  "contacts.verify.different_body":
    "QR hii ni ya mtu mwingine. Mwombe {name} aonyeshe msimbo wake mwenyewe.",
  "contacts.verify.tampered_body":
    "QR hii inaonekana imeingiliwa: funguo zake hazipiti ukaguzi.",
  "contacts.verify.choose_title": "Unataka kukagua vipi?",
  "contacts.verify.choose_body":
    "Zote mbili zinathibitisha kwamba funguo zilizo kwenye simu hii ni za {name} kweli.",
  "contacts.verify.method_scan": "Changanua msimbo wao",
  "contacts.verify.method_scan_sub": "Wapo hapa na wewe",
  "contacts.verify.method_compare": "Linganisha msimbo",
  "contacts.verify.method_compare_sub": "Someni kwa kila mmoja kwenye simu",
  "contacts.verify.no_keys":
    "Bado hakuna funguo za anwani hii. Watumie ujumbe, au changanua msimbo wao mtakapokutana.",
  "contacts.verify.compare_title": "Someni haya kwa kila mmoja",
  "contacts.verify.compare_body":
    "Msomee {name} msimbo wako ili auhakiki kwenye simu yake. Kisha linganisha msimbo atakaousoma na msimbo wake hapa. Kila mmoja wenu humwekea mwenzake alama ya kuthibitishwa kwenye simu yake mwenyewe. bitchat haionyeshi maneno kama haya, kwa hivyo changanua msimbo wake badala yake.",
  "contacts.verify.your_code": "Msimbo wako",
  "contacts.verify.their_code": "Msimbo wake",
  "contacts.verify.codes_match": "Msimbo wake unalingana",
  "contacts.verify.codes_differ": "Msimbo wake haulingani",
  "contacts.verify.codes_differ_body":
    "Huenda funguo kwenye simu hii si za {name}. Changanua msimbo wake ana kwa ana kabla ya kuamini gumzo hili.",
  "contacts.verify.compared_body":
    "Msimbo aliousoma {name} unalingana, kwa hivyo amethibitishwa kwenye simu hii. Yeye anakuthibitisha kwenye simu yake.",

  // ---- Settings: shared chrome ----
  "settings.back": "Rudi nyuma",
  "settings.opens_externally": "{label}, hufunguka nje ya programu",
  "settings.share_peer_id": "Shiriki kitambulisho chako cha peer",
  "settings.share_id_short": "Shiriki kitambulisho",
  "settings.share_app": "Shiriki programu ya Airhop",
  "settings.share_app_short": "Shiriki programu",
  "settings.share_app_dialog": "Pata Airhop",
  "settings.share_app_unsupported": "Haiwezi kushiriki usakinishaji huu",
  "settings.share_app_unsupported_body":
    "Nakala hii ya Airhop imesakinishwa katika sehemu kadhaa na haiwezi kushirikiwa kama faili moja. Badala yake, pakua toleo la faili moja kutoka GitHub Releases.",
  "settings.peer_id_sheet.title": "Kitambulisho chako cha peer",
  "settings.peer_id_sheet.copy": "Nakili kitambulisho cha peer",
  "settings.peer_id_sheet.note":
    "Hii hufanya kazi tu mkiwa nyote ndani ya masafa ya Bluetooth. Ili mtu akutumie ujumbe kutoka popote, shiriki msimbo wako wa QR badala yake.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Tafuta kwenye mipangilio…",
  "settings.search.a11y": "Tafuta kwenye mipangilio",
  "settings.search.close": "Funga utafutaji",
  "settings.search.clear": "Futa utafutaji",
  "settings.search.hint":
    "Tafuta mpangilio wowote kwa jina lake, popote ulipo.",
  "settings.search.no_results": "Hakuna mipangilio inayolingana na “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Jumla",
  "settings.section.general_desc":
    "Vipengele vya hiari, tendua kutuma, midia, weka upya",
  "settings.section.privacy": "Faragha na usalama",
  "settings.section.privacy_desc": "Kufuli ya Airhop, arifa, peer waliozuiwa",
  "settings.section.network": "Mtandao na relay",
  "settings.section.network_desc":
    "Akiba ya intaneti, relay za Nostr, uoanifu na bitchat",
  "settings.section.permissions": "Ruhusa",
  "settings.section.permissions_desc":
    "Bluetooth, mahali, arifa, kamera, maikrofoni",
  "settings.section.storage": "Hifadhi na data",
  "settings.section.diagnostics": "Uchunguzi",

  // ---- Settings: group headings ----
  "settings.group.transports": "Wasafirishaji",
  "settings.group.internet": "Intaneti",
  "settings.group.nearby": "Karibu",
  "settings.group.sync": "Usawazishaji",
  "settings.group.messages": "Jumbe",
  "settings.group.local": "Ndani",
  "settings.group.media": "Midia",
  "settings.group.reset": "Weka upya",
  "settings.group.always_on": "Daima imewashwa",
  "settings.group.notifications": "Arifa",
  "settings.group.lock": "Kufuli ya programu",
  "settings.group.blocked": "Waliozuiwa",
  "settings.group.theme": "Mandhari",
  "settings.group.font": "Fonti",
  "settings.group.language": "Lugha",
  "settings.section.diagnostics_desc":
    "Hali ya muunganisho na vifaa vilivyo karibu",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Viungo vya Bluetooth",
  "settings.diag.ble_links_desc":
    "Vifaa ambavyo simu hii imeunganishwa navyo moja kwa moja",
  "settings.diag.lan": "Mtandao wa ndani",
  "settings.diag.lan_desc": "Simu kwenye mtandao mmoja wa Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Simu kwa simu bila rauta",
  "settings.diag.wifi_active": "Inaendelea",
  "settings.diag.wifi_unsupported": "Haitumiki kwenye kifaa hiki",
  "settings.diag.wifi_permission": "Imezuiwa na ruhusa fulani",
  "settings.diag.wifi_unavailable": "Haipatikani kwa sasa",
  "settings.diag.wifi_unpaired": "Hakuna kilichooanishwa",
  "settings.diag.wifi_unknown": "Inasubiri redio",
  "settings.diag.relays": "Relay za Nostr",
  "settings.diag.relays_desc":
    "Hutumika kwa vituo vya mahali na ufikiaji wa intaneti",
  "settings.diag.connected": "Imeunganishwa",
  "settings.diag.disconnected": "Haijaunganishwa",
  "settings.diag.peer_direct": "Kiungo cha moja kwa moja",
  "settings.diag.peer_relayed": "Amesikika kupitia kifaa kingine",
  "settings.diag.peer_relay_direct": "Nodi ya relay · Kiungo cha moja kwa moja",
  "settings.diag.peer_relay_relayed":
    "Nodi ya relay · Amesikika kupitia kifaa kingine",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Hakuna usomaji wa ishara",
  "settings.diag.no_peers": "Hakuna mtu ndani ya masafa",
  "settings.diag.gcs_size": "Ukubwa wa kichujio",
  "settings.diag.gcs_size_desc":
    "Kichujio kikubwa zaidi cha usawazishaji kilichotolewa hewani",
  "settings.diag.fpr": "Kiwango cha ishara za uwongo",
  "settings.diag.fpr_desc":
    "Ni mara ngapi kichujio hudai kuwa na pakiti ambayo hatuna",
  "settings.diag.footnote":
    "Hakuna kinachoweza kubadilishwa hapa. Thamani hizi zimewekwa ili Airhop iendelee kuoana na bitchat.",
  "settings.diag.share": "Shiriki uchunguzi",
  "settings.diag.share_desc":
    "Maelezo ya muunganisho na mipangilio kwa ripoti ya hitilafu. Ujumbe, majina na funguo hazijumuishwi.",
  "settings.diag.share_fallback":
    "Imeshindwa kufungua kushiriki. Ripoti imenakiliwa badala yake.",
  "settings.section.storage_desc": "Matumizi na akiba",
  "settings.section.appearance": "Muonekano",
  "settings.section.appearance_desc": "Mandhari, fonti na lugha",
  "settings.section.help": "Usaidizi na maoni",
  "settings.section.help_desc":
    "Wasiliana nasi, ripoti hitilafu, au soma Maswali Yanayoulizwa Mara kwa Mara",
  "settings.section.support": "Msaada",
  "settings.section.support_desc": "Saidia maendeleo yaendelee",
  "settings.section.about": "Kuhusu",
  "settings.section.about_desc":
    "Toleo, orodha ya mabadiliko, na msimbo wa chanzo",

  // ---- Settings: general ----
  "settings.general.undo": "Tendua kutuma",
  "settings.general.undo_a11y": "Tendua kutuma: {value}",
  "settings.general.quality_a11y": "Weka ubora wa upakiaji kuwa {value}",
  "settings.general.undo_desc":
    "Hushikilia ujumbe uliotumwa kwa muda mfupi ili uweze kuurudisha kabla haujatoka",
  "settings.general.undo_off_desc": "Tuma mara moja, bila kutendua",
  "settings.general.undo_2": "Sekunde 2",
  "settings.general.undo_2_desc": "Nafasi fupi ya kuurudisha",
  "settings.general.undo_10": "Sekunde 10",
  "settings.general.undo_10_desc": "Muda mrefu zaidi",
  "settings.general.quality": "Ubora wa upakiaji",
  "settings.general.quality_desc":
    "Hutumika kwa picha zinazotumwa kutoka kwa kamera au ghala lako. Kila picha hupimwa kulingana na mesh vyovyote vile.",
  "settings.general.quality_low": "Chini",
  "settings.general.quality_low_desc":
    "Picha ndogo zaidi, za haraka zaidi kutuma",
  "settings.general.quality_medium": "Wastani",
  "settings.general.quality_medium_desc": "Uwiano wa undani na kasi",
  "settings.general.quality_high": "Juu",
  "settings.general.quality_high_desc": "Huhifadhi undani mwingi zaidi",
  "settings.general.show_media": "Onyesha midia kiotomatiki",
  "settings.general.show_media_desc":
    "Picha na video huonekana kwenye gumzo, au hubaki nyuma ya mguso mmoja",
  "settings.general.spam_filter": "Kichujio cha taka",
  "settings.general.spam_filter_desc":
    "Huficha ujumbe wa umma kutoka kwa watu wanaochapisha haraka mno, wanaojirudia au wanaofurisha viungo. Ujumbe wa faragha hauchujwi kamwe.",
  "settings.general.reset": "Weka upya mipangilio",
  "settings.general.media_retention": "Hifadhi midia kwa",
  "settings.general.media_retention_desc":
    "Picha, video, noti za sauti na faili hufutwa baada ya muda uliochaguliwa",
  "settings.general.media_retention_sheet":
    "Chagua muda ambao midia hubaki kwenye kifaa hiki. Midia iliyofutwa haiwezi kurejeshwa.",
  "settings.general.retention_7_desc":
    "Huacha alama chache zaidi. Bora zaidi ikiwa simu yenyewe ndiyo hatari.",
  "settings.general.retention_14_desc":
    "Njia ya kati kwa wiki moja au mbili bila mtandao.",
  "settings.general.retention_30_desc":
    "Huweka mazungumzo yakisomeka kwa muda mrefu zaidi, na huchukua nafasi kubwa zaidi kwenye diski.",
  "settings.general.message_retention": "Jumbe zinazotoweka",
  "settings.general.message_retention_default":
    "Kipima muda chaguomsingi cha gumzo mpya",
  "settings.general.message_retention_default_desc":
    "Kwa jumbe mpya za moja kwa moja, na kwa vyumba, chaneli na vikundi kwenye simu hii",
  "settings.general.message_retention_default_sheet":
    "Jumbe mpya za moja kwa moja huanza na kipima muda hiki, na yeyote kati yenu anaweza kukibadilisha kwenye gumzo. Vyumba, chaneli na vikundi hukifuata kwenye simu hii tu, kuhesabu tangu kila ujumbe ulipofika. Picha za skrini haziwezi kuzuiwa, na malipo uliyotumiwa kwenye ujumbe wa moja kwa moja hubaki hadi uyadai.",
  "settings.general.message_retention_off_desc":
    "Jumbe hubaki hadi usafishe gumzo au uliondoke",
  "settings.general.message_retention_1_desc":
    "Huacha kidogo zaidi, ikiwa hatari ni simu yenyewe",
  "settings.general.message_retention_7_desc":
    "Wiki moja ya kufuatilia, kisha zinatoweka",
  "settings.general.message_retention_30_desc":
    "Huweka mazungumzo yasomeke kwa muda mrefu zaidi",
  "settings.general.message_retention_confirm_title":
    "Futa jumbe za zamani zaidi?",
  "settings.general.message_retention_confirm_1":
    "Jumbe za vyumba, chaneli, vikundi na gumzo zilizoanzishwa kutoka kituo cha mahali zilizozidi siku 1 zitafutwa kwenye simu hii sasa, pamoja na midia yake. Jumbe zingine za moja kwa moja zinabaki na vipima muda vyake. Hili haliwezi kutenduliwa.",
  "settings.general.message_retention_confirm_7":
    "Jumbe za vyumba, chaneli, vikundi na gumzo zilizoanzishwa kutoka kituo cha mahali zilizozidi siku 7 zitafutwa kwenye simu hii sasa, pamoja na midia yake. Jumbe zingine za moja kwa moja zinabaki na vipima muda vyake. Hili haliwezi kutenduliwa.",
  "settings.general.message_retention_confirm_30":
    "Jumbe za vyumba, chaneli, vikundi na gumzo zilizoanzishwa kutoka kituo cha mahali zilizozidi siku 30 zitafutwa kwenye simu hii sasa, pamoja na midia yake. Jumbe zingine za moja kwa moja zinabaki na vipima muda vyake. Hili haliwezi kutenduliwa.",
  "settings.general.reset_desc":
    "Hurudisha mapendeleo kwenye hali zake za kawaida, bila kugusa utambulisho, jumbe, anwani na pochi yako",
  "settings.general.reset_title": "Uweke upya mipangilio?",
  "settings.general.reset_body":
    "Mapendeleo hurudi kwenye hali zake za kawaida, ikiwemo muonekano, lugha, arifa, tendua kutuma, na muunganisho (lango, daraja la mesh, relay). Kufuli ya Airhop, muda wa kuhifadhi jumbe na midia, swichi ya intaneti, Tor na madaraja yake, na hali yako hubaki kama ulivyoweka. Utambulisho, jumbe, anwani na pochi yako hazitaguswa.",
  "settings.general.reset_confirm": "Weka upya",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Forward secrecy",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet daima imewashwa kwa jumbe za moja kwa moja",
  "settings.security.signed_packets": "Pakiti zilizotiwa saini",
  "settings.security.signed_packets_desc":
    "Kila pakiti hutiwa saini kwa Ed25519",
  "settings.security.hide_previews": "Ficha muhtasari kwenye arifa",
  "settings.security.hide_previews_desc":
    "Huweka mtumaji na ujumbe mbali na skrini yako ya kufunga, ambayo huvionyesha bila kufungua",
  "settings.security.ring_alerts": "Arifa za kengele",
  "settings.security.ring_alerts_desc":
    "Kitufe kikuu cha Kengele. Kuzima kunakataa kila kengele mara moja, bila kujali ulichowaruhusu watu binafsi.",
  "settings.security.background_notice": "Arifa ya chinichini",
  "settings.security.background_notice_desc":
    "Inyamazishe au ifiche. Arifa za ujumbe zinaendelea.",
  "settings.security.no_blocked": "Hakuna peer aliyezuiwa",
  "settings.security.no_blocked_desc":
    "Peer waliozuiwa hawawezi kukutumia ujumbe wala kuonekana kwenye kichupo cha Mesh",
  "settings.security.unblock_title": "Ondoa zuio kwa peer huyu",
  "settings.security.unblock": "Ondoa zuio",
  "settings.security.unblock_peer": "Ondoa zuio kwa {name}",
  "settings.security.unblock_body":
    "{name} ataweza kukutumia ujumbe tena na ataonekana upya kwenye kichupo cha Mesh akiwa karibu.",
  "settings.security.app_lock": "Funga Airhop",
  "settings.security.app_lock_desc":
    "Huomba kufuli ya skrini ya simu yako (Face ID, alama ya kidole au nambari ya siri) ili kufungua Airhop. Kufuli ya skrini ikiondolewa siku moja, hii hujizima yenyewe badala ya kukufungia nje.",
  "settings.security.app_lock_auth_prompt":
    "Thibitisha kuwa ni wewe ili kuwasha kufuli ya programu",
  "settings.security.app_lock_after": "Funga kiotomatiki",
  "settings.security.app_lock_after_desc":
    "Muda ambao Airhop inaweza kukaa chinichini kabla ya kuomba tena.",
  "settings.security.lock_immediately": "Mara moja",
  "settings.security.lock_after_1m": "Baada ya dakika 1",
  "settings.security.lock_after_5m": "Baada ya dakika 5",
  "settings.security.lock_after_30m": "Baada ya dakika 30",
  "settings.security.app_lock_no_screen_lock": "Weka kufuli ya skrini kwanza",
  "settings.security.app_lock_no_screen_lock_body":
    "Kufuli ya programu hufungua Airhop kwa kufuli ya skrini ya simu yako yenyewe, na simu hii haina. Ongeza nambari ya siri, PIN au mchoro katika mipangilio ya simu, kisha uwashe hii.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Akiba ya intaneti",
  "settings.network.internet_desc":
    "Endelea kupitia relay za Nostr wakati peer wa mesh wako nje ya masafa",
  "settings.network.internet_off_title": "Uzime intaneti?",
  "settings.network.internet_off_body":
    "Airhop itafanya kazi kwa Bluetooth pekee. Itaacha kuwasiliana na relay yoyote ya Nostr, na Tor, lango la intaneti, na daraja la mesh vitasitishwa hadi intaneti iwashwe tena. Gumzo la Bluetooth la karibu litaendelea kufanya kazi.",
  "settings.network.turn_off": "Zima",
  "settings.network.discovery": "Ugunduzi wa geo-relay",
  "settings.network.discovery_desc":
    "Chagua kiotomatiki relay zilizo karibu zaidi kwa seli ya mahali kutoka relay 300+ zilizotawanyika",
  "settings.network.discovery_needs_relay": "Ongeza relay yako mwenyewe kwanza",
  "settings.network.discovery_needs_relay_body":
    "Ugunduzi wa kiotomatiki ndio unaoelekeza Airhop kwenye relay zilizo karibu zaidi. Kuuzima kunaleta maana tu baada ya kubandika relay zako mwenyewe hapa chini, kwa hivyo ongeza angalau moja kwanza.",
  "settings.network.custom_only_title": "Utumie relay zako mwenyewe pekee?",
  "settings.network.custom_only_body":
    "Vituo vya mahali na daraja la mesh vitaacha kuchagua kiotomatiki relay zilizo karibu zaidi na vitatumia zile ulizoongeza pekee. Hili linaweza kupunguza ufikiaji, na huenda ukaacha kukutana na watumiaji wa bitchat, ambao hukusanyika kwenye relay zilizo karibu zaidi.",
  "settings.network.custom": "Relay zako mwenyewe",
  "settings.network.custom_desc":
    "Ongeza relay zako mwenyewe kwa vituo vya mahali na daraja la mesh",
  "settings.network.dm_relays": "Relay za jumbe",
  "settings.network.dm_relays_desc":
    "Jumbe za moja kwa moja na vituo vya faragha daima hutumia hizi. Relay zako mwenyewe hazizibadilishi.",
  "settings.network.discovery_back_on": "Ugunduzi wa geo-relay umewashwa tena",
  "settings.network.discovery_back_on_body":
    "Hiyo ilikuwa relay yako ya mwisho mwenyewe. Vituo vya mahali vinahitaji mahali pa kuchapisha, kwa hivyo Airhop inachagua tena kiotomatiki relay zilizo karibu zaidi.",
  "settings.network.add_relay": "Ongeza relay",
  "settings.network.remove_relay": "Ondoa {url}",
  "settings.network.add_short": "Ongeza",
  "settings.network.relay_duplicate":
    "Relay hiyo tayari iko kwenye orodha yako.",
  "settings.network.relay_invalid":
    "Weka mwenyeji halali wa relay, mfano relay.example.com. Mlango unahitajika tu ikiwa relay haitumii ule wa kawaida. Anwani za IP na majina ya ndani hayaruhusiwi.",
  "settings.network.lan": "Mtandao wa ndani",
  "settings.network.lan_desc":
    "Fikia watu walio kwenye Wi-Fi ile ile, hata kati ya iPhone na Android. Vifaa vingine kwenye mtandao vinaweza kuona kuwa unatumia Airhop.",
  "settings.network.lan_searching":
    "Hakuna vifaa vya Airhop kwenye mtandao huu",
  "settings.network.lan_active": "Imeunganishwa kwenye mtandao huu",
  "settings.network.lan_unavailable": "Hauko kwenye mtandao wa Wi-Fi",
  "settings.network.lan_permission":
    "Ufikiaji wa mtandao wa ndani umezimwa kwa Airhop",
  "settings.network.lan_unsupported": "Haipatikani kwenye kifaa hiki",
  "settings.network.lan_foreground":
    "Husimama Airhop inapokuwa nyuma. Bluetooth inaendelea.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Uhamishaji wa picha na faili kwa haraka zaidi kati ya simu mbili za jukwaa moja. Bluetooth hubeba kila kitu hata hivyo.",
  "settings.network.wifi_unstable":
    "Imesitishwa. Iliendelea kuvuruga Wi-Fi kwenye simu hii. Zima na uwashe ili kujaribu tena.",
  "settings.network.wifi_pair": "Uoanishaji",
  "settings.network.wifi_paired": "Vifaa vilivyooanishwa",
  "settings.network.wifi_pair_find": "Tafuta kifaa",
  "settings.network.wifi_pair_find_desc":
    "Tafuta iPhone iliyo karibu inayojionyesha. Simu zote mbili zinahitaji iOS 26 au mpya zaidi.",
  "settings.network.wifi_pair_show": "Onyesha iPhone hii",
  "settings.network.wifi_pair_show_desc":
    "Ruhusu iPhone iliyo karibu ipate hii. Mmoja hutafuta, mwingine hujionyesha, kwa wakati mmoja.",
  "settings.network.wifi_pair_find_action": "Chagua iPhone iliyo karibu",
  "settings.network.wifi_pair_show_action": "Fanya iPhone hii ionekane",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware haipatikani kwa sasa",
  "settings.network.wifi_pair_forget":
    "Ondoa uoanishaji katika programu ya Settings",
  "settings.network.bitchat": "Uoanifu na bitchat",
  "settings.network.bitchat_desc":
    "Mesh ileile ya BLE kama bitchat, inayooana kikamilifu. Hii daima imewashwa, na haiwezi kuzimwa.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Endesha chinichini",
  "settings.conn.background_desc":
    "Weka mesh ikiendelea wakati Airhop imefungwa",
  "settings.conn.background_on_title": "Uweke mesh ikiendelea?",
  "settings.conn.background_on_body":
    "Airhop huendelea kupitisha na kupokea ikiwa imefungwa, kwa hivyo jumbe hufika ukiwa mbali. Android huonyesha arifa inayoendelea wakati huo.",
  "settings.conn.background_off_title": "Usimamishe mesh Airhop inapofungwa?",
  "settings.conn.background_off_body":
    "Jumbe zitafika tu wakati Airhop imefunguliwa, na simu hii itaacha kupitisha kwa ajili ya watu walio karibu. Arifa inayoendelea itatoweka.",
  "settings.conn.autostart": "Anza kiotomatiki",
  "settings.conn.autostart_desc":
    "Anzisha upya mtandao baada ya simu yako kuwasha upya",
  "settings.conn.autostart_on_title": "Anzisha Airhop baada ya kuwasha upya?",
  "settings.conn.autostart_on_body":
    "Airhop itajianzisha yenyewe na kujiunga tena na mtandao wakati simu yako itakapowashwa upya tena, bila arifa yoyote hadi hapo itakapotokea. Watengenezaji wengine wa simu huzuia hili isipokuwa pia uruhusu katika mipangilio yao ya betri.",
  "settings.conn.autostart_off_title": "Acha kuanza baada ya kuwasha upya?",
  "settings.conn.autostart_off_body":
    "Airhop itabaki imefungwa baada ya simu yako kuwashwa upya, hadi utakapoifungua mwenyewe.",
  "settings.conn.live_voice": "Sauti ya moja kwa moja",
  "settings.conn.live_voice_desc":
    "Zungumza na watu walio karibu kama redio ya mkononi",
  "settings.conn.live_voice_on_title": "Uwashe sauti ya moja kwa moja?",
  "settings.conn.live_voice_on_body":
    "Kushikilia maikrofoni hutuma sauti yako kwa kila mtu aliye ndani ya masafa ya Bluetooth unapozungumza, na sauti yao husikika kwenye simu yako. Ukiiachilia, sauti hiyo hiyo pia hutumwa kama noti ya sauti.",
  "settings.conn.live_voice_off_title": "Uzime sauti ya moja kwa moja?",
  "settings.conn.live_voice_off_body":
    "Kushikilia maikrofoni hurekodi noti ya sauti badala yake. Hutumwa ukiachia, na hakuna anayeisikia hadi waichezeshe.",
  "settings.conn.live_video": "Video ya moja kwa moja",
  "settings.conn.live_video_desc":
    "Tiririsha kamera yako kwa watu walio karibu, na utazame zao",
  "settings.conn.live_video_on_title": "Uwashe video ya moja kwa moja?",
  "settings.conn.live_video_on_body":
    "Utaweza kurusha moja kwa moja kutoka kwenye kamera kwa watu walio ndani ya masafa ya Bluetooth, na matangazo yao yataonekana kwenye mazungumzo yako na kurekodiwa kwenye simu hii.",
  "settings.conn.live_video_off_title": "Uzime video ya moja kwa moja?",
  "settings.conn.live_video_off_body":
    "Hutaweza tena kurusha moja kwa moja, na matangazo ya wengine hayataonyeshwa wala kurekodiwa. Tangazo fupi bado litafika kama video ya kawaida.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Uelekezaji wa Tor",
  "settings.conn.tor_desc":
    "Elekeza trafiki ya Nostr kupitia Tor kwa faragha zaidi",
  "settings.conn.tor_on_title": "Uelekeze trafiki ya Nostr kupitia Tor?",
  "settings.conn.tor_on_body":
    "Relay zitaacha kuona anwani yako ya IP. Kuunganisha huchukua muda mrefu zaidi na jumbe hufika polepole zaidi. Bluetooth haiathiriki.",
  "settings.conn.tor_off_title": "Uzime uelekezaji wa Tor?",
  "settings.conn.tor_off_body":
    "Trafiki ya Nostr hurudi kwenye muunganisho wako wa kawaida, kwa hivyo relay huona anwani yako ya IP tena. Bluetooth haiathiriki vyovyote vile.",
  "settings.conn.tor_unavailable":
    "Uelekezaji wa Tor haupatikani kwenye toleo hili.",
  "settings.conn.tor_timeout":
    "Tor bado haijaunganishwa. Inabaki imewashwa na inaendelea kujaribu; kichupo cha Mesh kitasema itakapokuwa inaelekeza, au kama mtandao huu unaizuia.",
  "settings.conn.tor_failed":
    "Imeshindwa kuanzisha Tor. Jaribu tena baada ya muda mfupi.",
  "settings.conn.tor_bad_bridges":
    "Tor haikuweza kutumia mistari hii ya daraja. Ikague, au chagua muunganisho mwingine.",
  "settings.conn.tor_port_busy":
    "Programu nyingine inatumia mlango unaohitajika na Tor, mara nyingi programu nyingine inayoendesha Tor. Ifunge, kisha ujaribu tena.",
  "settings.tor.status": "Hali ya Tor",
  "settings.tor.connection": "Muunganisho",
  "settings.tor.mode_off": "Moja kwa moja",
  "settings.tor.mode_off_desc":
    "Huunganisha moja kwa moja na Tor. Haraka zaidi, lakini yeyote anayefuatilia mtandao huu ataona unatumia Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Huficha kuwa unatumia Tor, na hufanya kazi hata pale madaraja yamezuiwa. Polepole zaidi kuunganisha.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Huficha kuwa unatumia Tor. Haraka kuliko Snowflake, lakini madaraja haya ni ya umma na baadhi ya mitandao huyazuia.",
  "settings.tor.mode_custom": "Madaraja yako",
  "settings.tor.mode_custom_desc":
    "Tumia mistari ya daraja ya obfs4 au WebTunnel kutoka bridges.torproject.org. Jaribu hii wakati nyingine zinashindwa.",
  "settings.tor.custom_placeholder":
    "Bandika mstari mmoja wa daraja kwa kila mstari",
  "settings.tor.custom_apply_hint": "Gusa nje ya kisanduku ili kuunganisha.",
  "settings.tor.custom_empty": "Ongeza angalau mstari mmoja wa daraja kwanza.",
  "settings.tor.recovered":
    "Tor haikukamilisha kuanza mara ya mwisho, kwa hivyo trafiki ya intaneti imesitishwa. Jaribu tena, au zima Tor ili uingie mtandaoni bila hiyo.",
  "settings.tor.retry": "Jaribu tena",
  "settings.conn.mint_clearnet": "Ruhusu trafiki ya mint kupitia mtandao wazi",
  "settings.conn.mint_clearnet_desc":
    "Tor kwenye iOS hufunika Nostr pekee. Iache imezimwa ili kuzuia maombi ya mint; ecash kupitia mesh huendelea kufanya kazi vyovyote vile.",
  "settings.conn.gateway": "Lango la intaneti",
  "settings.conn.gateway_desc":
    "Azima muunganisho wako kwa simu iliyo karibu isiyo na mtandao ili bado iweze kufikia vituo vya mahali",
  "settings.conn.gateway_on_title": "Uwashe lango la intaneti?",
  "settings.conn.gateway_on_body":
    "Simu zilizo karibu zisizo na muunganisho wake zitatuma na kupokea jumbe za vituo vya mahali kupitia wako. Hutumia data yako ya simu na betri. Jumbe hizo ni machapisho ya umma yaliyotiwa sahihi na waandishi wake, kwa hivyo unaweza kusoma kinachopita lakini huwezi kukibadilisha.",
  "settings.conn.gateway_off_title": "Uzime lango la intaneti?",
  "settings.conn.gateway_off_body":
    "Simu zilizo karibu zisizo na mtandao zitaacha kufikia vituo vya mahali kupitia wako. Jumbe zako mwenyewe haziathiriki.",
  "settings.conn.bridge": "Daraja la mesh",
  "settings.conn.bridge_desc":
    "Unganisha gumzo la umma la #bluetooth la eneo hili na kundi jingine la Bluetooth lililo nje ya masafa kupitia intaneti",
  "settings.conn.bridge_on_title": "Uwashe daraja la mesh?",
  "settings.conn.bridge_on_body":
    "Jumbe zako za umma za #bluetooth zitachapishwa kwenye mtaa wako kupitia intaneti, kwa hivyo watu walio nje ya masafa ya Bluetooth wataweza kuzisoma. Simu yako pia itabeba jumbe zilizovushwa kwa ajili ya simu zilizo karibu kwa kutumia data yako. Jumbe za faragha hazivushwi kamwe, na “karibu pekee” huweka ujumbe wowote mmoja hapa hapa.",
  "settings.conn.bridge_off_title": "Uzime daraja la mesh?",
  "settings.conn.bridge_off_body":
    "Jumbe zako za umma za #bluetooth zitabaki tena ndani ya masafa ya Bluetooth, na simu yako itaacha kubeba jumbe zilizovushwa kwa ajili ya wengine. Jumbe ambazo daraja lililo karibu huleta kupitia Bluetooth bado zitaonekana hapa.",
  "settings.conn.bridge_needs_location": "Daraja la mesh linahitaji mahali",
  "settings.conn.bridge_needs_location_desc":
    "Hutafuta mtaa wako kutokana na usomaji wa mahali. Toa ruhusa ya mahali ili kuanza kuvusha.",
  "settings.conn.grant_location": "Toa ruhusa ya mahali",
  "settings.conn.grant_short": "Toa",
  "settings.conn.internet_off": "Intaneti imezimwa",
  "settings.conn.internet_off_desc":
    "Tor, daraja na lango vyote hutumia intaneti. Washa Akiba ya intaneti chini ya Mtandao ili kuvitumia.",
  "settings.conn.turn_on": "Washa",
  "settings.conn.turn_off": "Zima",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Hutafuta vifaa vilivyo karibu na kupitisha jumbe kati yake. Bila hii, mesh haiwezi kufanya kazi.",
  "settings.permissions.location": "Mahali",
  "settings.permissions.location_desc":
    "Hufungua vituo vya eneo lililo karibu. Bila hii, vituo hivyo hubaki vimefungwa na mesh ya Bluetooth huendelea kama kawaida.",
  "settings.permissions.notifications": "Arifa",
  "settings.permissions.notifications_desc":
    "Pokea taarifa za jumbe mpya wakati Airhop haiko kwenye skrini. Bila hii, utaziona tu unapofungua Airhop.",
  "settings.permissions.camera": "Kamera",
  "settings.permissions.camera_desc":
    "Huchanganua misimbo ya QR na kupiga picha au video za kutuma. Bila hii, bado unaweza kushiriki midia kutoka ghala lako.",
  "settings.permissions.photos": "Picha",
  "settings.permissions.photos_desc":
    "Hutuma picha kutoka ghala lako na kuhifadhi midia iliyopokelewa. Bila hii, bado unaweza kupiga na kutuma picha mpya kwa kamera.",
  "settings.permissions.microphone": "Maikrofoni",
  "settings.permissions.microphone_desc":
    "Hurekodi na kutuma noti za sauti au hutumia sauti ya moja kwa moja. Bila hii, noti za sauti na sauti ya moja kwa moja hazitafanya kazi.",
  "settings.permissions.allow": "Toa ruhusa hii",
  "settings.permissions.open_settings":
    "Fungua mipangilio ya mfumo ili kubadilisha ruhusa hii",
  "settings.permissions.system": "Mfumo",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Trafiki ya mesh",
  "settings.storage.storage_usage": "Matumizi ya hifadhi",
  "settings.storage.storage_usage_desc":
    "Jumbe, ecash, na viambatisho vilivyoko kwenye akiba",
  "settings.storage.session_usage":
    "Kipindi hiki · {sent} zimetumwa, {received} zimepokelewa",
  "settings.storage.cache": "Akiba",
  "settings.storage.cache_desc": "{size} za viambatisho",
  "settings.storage.clear_cache": "Futa akiba ya viambatisho",
  "settings.storage.clear": "Futa",
  "settings.storage.clear_title": "Ufute midia iliyoko kwenye akiba?",
  "settings.storage.clear_body":
    "Picha, video, noti za sauti na faili huondolewa kwenye kifaa hiki, zilizotumwa na zilizopokelewa sawasawa. Haziwezi kupakuliwa tena: viputo vyake vitasema hivyo, na unaweza kumwomba mtumaji atume tena. Jumbe na pochi hazitaguswa.",
  "settings.storage.cleared": "Akiba imefutwa",
  "settings.storage.freed": "Imeachia {size}.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Weka muonekano kuwa {value}",
  "settings.font.set_a11y": "Weka fonti ya nafasi sawa kuwa {value}",
  "settings.font.system": "Mfumo",
  "settings.font.system_desc":
    "Hutumia fonti ya kawaida ya nafasi sawa ya kifaa chako",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Ya kisasa na rahisi kusoma",
  "settings.language.en": "Kiingereza",
  "settings.language.am": "Kiamhari",
  "settings.language.ar": "Kiarabu",
  "settings.language.bn": "Kibengali",
  "settings.language.my": "Kiburma",
  "settings.language.zh_hans": "Kichina (Kilichorahisishwa)",
  "settings.language.zh_hant": "Kichina (cha Jadi)",
  "settings.language.nl": "Kiholanzi",
  "settings.language.fil": "Kifilipino",
  "settings.language.fr": "Kifaransa",
  "settings.language.ka": "Kijojia",
  "settings.language.de": "Kijerumani",
  "settings.language.hi": "Kihindi",
  "settings.language.id": "Kiindonesia",
  "settings.language.it": "Kiitaliano",
  "settings.language.ja": "Kijapani",
  "settings.language.ko": "Kikorea",
  "settings.language.mg": "Kimalagasi",
  "settings.language.ms": "Kimalei",
  "settings.language.ne": "Kinepali",
  "settings.language.fa": "Kiajemi",
  "settings.language.pl": "Kipolandi",
  "settings.language.pt_br": "Kireno (Brazili)",
  "settings.language.pt_pt": "Kireno (Ureno)",
  "settings.language.pa": "Kipunjabi",
  "settings.language.ru": "Kirusi",
  "settings.language.es": "Kihispania",
  "settings.language.sw": "Kiswahili",
  "settings.language.sv": "Kiswidi",
  "settings.language.ta": "Kitamil",
  "settings.language.th": "Kithai",
  "settings.language.tr": "Kituruki",
  "settings.language.uk": "Kiukreni",
  "settings.language.ur": "Kiurdu",
  "settings.language.vi": "Kivietnamu",
  "settings.language.pseudo": "Lugha bandia",
  "settings.language.soon": "Inakuja hivi karibuni",
  "settings.language.soon_a11y": "{value}, inakuja hivi karibuni",
  "settings.language.set_a11y": "Weka lugha kuwa {value}",
  "settings.language.pending": "Wakati wa kufungua tena",
  "settings.language.pending_a11y":
    "{value}, itaanza kutumika utakapofungua Airhop tena",
  "settings.language.phone": "Lugha ya simu",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Fungua tena sasa",
  "settings.language.rtl_title": "Fungua Airhop tena ili kumaliza",
  "settings.language.rtl_body":
    "Kubadili kwenda {value} hubadilisha mwelekeo wa kusoma, na Airhop inaweza kubadilisha mwelekeo tu inapoanza. Ifunge na uifungue tena ili kumaliza kubadili. Hakuna kinachopotea, na mesh yako inabaki imeunganishwa hadi ufanye hivyo.",
  "settings.theme.light": "Nuru",
  "settings.theme.light_desc": "Daima tumia rangi za nuru",
  "settings.theme.dark": "Giza",
  "settings.theme.dark_desc": "Daima tumia rangi za giza",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Mtandaoni",
  "settings.status.online_desc":
    "Anaweza kugunduliwa, anatangaza na anachanganua",
  "settings.status.away": "Hayupo",
  "settings.status.away_desc": "Mesh imesitishwa, haichanganui wala haitangazi",
  "settings.status.invisible": "Hataonekana",
  "settings.status.invisible_desc":
    "Hatangazwi kupitia Bluetooth, lakini simu ambazo kifaa hiki kimeunganishwa nazo kupitia Bluetooth au Wi-Fi bado zinakuona",
  "settings.status.title": "Hali",
  "settings.status.set_a11y": "Weka hali kuwa {value}",
  "settings.status.edit": "Hariri hali",
  "settings.status.desc": "Chagua kiwango cha kuonekana kwako kwenye mesh.",
  "settings.transfer.identity": "Utambulisho na funguo",
  "settings.transfer.identity_desc":
    "Kitambulisho chako cha peer, jina la mtumiaji, na anwani",
  "settings.transfer.chats": "Gumzo na historia",
  "settings.transfer.chats_desc":
    "Mazungumzo, vikundi, na vituo ulivyojiunga navyo",
  "settings.transfer.chats_without": "Vituo na vikundi vyako, bila jumbe zake",
  "settings.transfer.wallet": "Salio la pochi",
  "settings.transfer.wallet_desc": "Ecash na historia ya miamala",
  "settings.transfer.title": "Hamishia kwenye simu mpya",
  "settings.transfer.desc":
    "Hamisha utambulisho, gumzo na pochi yako kwenye kifaa kingine",
  "settings.transfer.intro":
    "Kwenye simu mpya, fungua Airhop na uchague Hamisha kutoka simu nyingine. Simu zote mbili zinahitaji Wi-Fi moja au hotspot, si intaneti.",
  "settings.transfer.erase_note":
    "Simu mpya ikishapokea kila kitu, simu hii itafutwa. Picha na faili hazihamishwi.",
  "settings.transfer.auth_prompt":
    "Thibitisha kuwa ni wewe ili kuhamisha utambulisho wako",
  "settings.transfer.scan_title": "Changanua msimbo kwenye simu yako mpya",
  "settings.transfer.aim":
    "Elekeza kamera kwenye msimbo ulio kwenye simu yako mpya",
  "settings.transfer.wrong_code":
    "Huo ni msimbo wa anwani. Changanua msimbo kwenye simu yako mpya.",
  "settings.transfer.camera_off_body":
    "Ruhusu ufikiaji wa kamera kwenye Mipangilio ili kuchanganua msimbo kwenye simu yako mpya.",
  "settings.transfer.confirm_title": "Hamishia kwenye simu hii?",
  "settings.transfer.verify_body":
    "Simu yako mpya inapaswa kuonyesha maneno haya haya. Kila kitu hapa kitahamia huko, kisha simu hii itafutwa.",
  "settings.transfer.confirm_cta": "Hamisha",
  "settings.transfer.waiting_confirm": "Thibitisha kwenye simu yako mpya",
  "settings.transfer.connecting": "Inaunganisha na simu yako mpya",
  "settings.transfer.connecting_hint":
    "Simu hii ikiomba kutafuta vifaa kwenye mtandao wa ndani, iruhusu.",
  "settings.transfer.sending": "Inahamisha {percent}%",
  "settings.transfer.keep_open":
    "Acha simu zote mbili wazi hadi hili likamilike.",
  "settings.transfer.finishing": "Inakamilisha kwenye simu yako mpya",
  "settings.transfer.erasing": "Inafuta simu hii",
  "settings.transfer.done_title": "Imehamishwa",
  "settings.transfer.done_body":
    "Utambulisho wako sasa uko kwenye simu yako mpya, na simu hii imefutwa.",
  "settings.transfer.failed_title": "Uhamisho haukukamilika",
  "settings.transfer.failed_unreachable":
    "Haikuweza kufikia simu yako mpya. Weka simu zote mbili kwenye Wi-Fi moja, au washa hotspot kwenye moja na ujiunge nayo kutoka nyingine.",
  "settings.transfer.failed_permission":
    "Airhop inahitaji ufikiaji wa mtandao wa ndani ili kufikia simu yako mpya. Uruhusu kwenye Mipangilio, kisha jaribu tena.",
  "settings.transfer.failed_wrong_phone":
    "Simu iliyojibu si ile ambayo msimbo wake uliuchanganua.",
  "settings.transfer.failed_incompatible":
    "Simu yako mpya ina toleo la zamani la Airhop. Isasishe, kisha jaribu tena.",
  "settings.transfer.failed_cancelled":
    "Uhamisho ulighairiwa kwenye simu yako mpya.",
  "settings.transfer.failed_storage":
    "Simu yako mpya haikuweza kuhifadhi kila kitu.",
  "settings.transfer.failed_interrupted":
    "Muunganisho ulikatika kabla kila kitu hakijatumwa.",
  "settings.transfer.unchanged":
    "Hakuna kilichohamishwa, na simu hii inafanya kazi kama awali.",
  "settings.transfer.unconfirmed_title": "Je, uhamisho ulikamilika?",
  "settings.transfer.unconfirmed_body":
    "Simu hii ilipoteza mawasiliano na simu yako mpya kabla haijathibitisha. Ikiwa simu yako mpya inaonyesha jina lako, futa simu hii. Ikiwa sivyo, endelea kutumia hii na ujaribu tena.",
  "settings.transfer.erase_cta": "Futa simu hii",
  "settings.transfer.keep_cta": "Endelea kutumia simu hii",
  "settings.qr.permission_label": "Ufikiaji wa picha",
  "settings.qr.permission_purpose": "kuhifadhi msimbo wako wa QR",
  "settings.qr.saved": "Imehifadhiwa",
  "settings.qr.saved_body":
    "Msimbo wa QR umehifadhiwa kwenye ghala lako la picha.",
  "settings.qr.save_failed": "Haikuweza kuhifadhiwa",
  "settings.qr.save_failed_body":
    "Msimbo wa QR haukuweza kuhifadhiwa. Jaribu tena.",
  "settings.qr.share_message": "Niongeze kwenye Airhop",
  "settings.qr.share_body":
    "Niongeze kwenye Airhop — jumbe za mesh zenye faragha, zinazofanya kazi bila mtandao kwanza.",
  "settings.qr.show_short": "Onyesha QR",
  "settings.qr.title": "Msimbo wako wa QR",
  "settings.qr.note":
    "Huu una funguo zako za umma, zinazowaruhusu wengine kukutumia ujumbe kutoka popote. Ushiriki tu na watu unaowaamini. Hautabadilika isipokuwa ufute utambulisho wako.",
  "settings.qr.code_label": "Msimbo wa anwani",
  "settings.qr.copy_code": "Nakili msimbo wa anwani",
  "settings.qr.share": "Shiriki msimbo wa QR",
  "settings.qr.share_short": "Shiriki QR",
  "settings.qr.download": "Pakua msimbo wa QR",
  "settings.qr.download_short": "Pakua QR",
  "settings.qr.show": "Onyesha msimbo wa QR",
  "settings.wipe.trigger": "Anzisha ufutaji wa dharura",
  "settings.wipe.trigger_desc":
    "Gusa mara tatu ili kufuta papo hapo bila kuthibitisha",
  "settings.wipe.title": "Ufutaji wa dharura",
  "settings.wipe.now": "Futa sasa",
  "settings.wipe.desc": "Huharibu papo hapo funguo, jumbe na ecash zote",
  "settings.wipe.body":
    "Hii itaharibu papo hapo funguo, jumbe na ecash zako zote. Haiwezi kutenduliwa. Picha ulizohifadhi kwenye matunzio yako zinabaki huko.",
  "settings.wipe.in_progress": "Inafuta",
  "settings.wipe.in_progress_body":
    "Inaharibu funguo, jumbe na faili zako. Huchukua sekunde chache, na hukamilika yenyewe hata programu ikifungwa.",
  "settings.wipe.keys_failed": "Funguo hazikuweza kuharibiwa",
  "settings.wipe.keys_failed_body":
    "Jumbe, anwani na pochi yako zimekwisha, lakini kifaa kimekataa kuachia funguo zako. Fungua kifaa, kisha ufungue Airhop tena ili kukamilisha ufutaji.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Wasiliana nasi",
  "settings.help.contact_a11y": "Tuma barua pepe kwa {address}",
  "settings.help.bug": "Ripoti hitilafu",
  "settings.help.bug_desc": "Fungua suala kwenye GitHub",
  "settings.help.bug_a11y": "Ripoti hitilafu kwenye GitHub",
  "settings.help.faq": "Maswali yanayoulizwa mara kwa mara",
  "settings.help.faq_desc": "Majibu ya maswali ya kawaida",
  "settings.help.faq_a11y": "Fungua maswali yanayoulizwa mara kwa mara",
  "settings.help.terms_desc": "Jinsi Airhop inavyoweza kutumika",
  "settings.help.terms_a11y": "Fungua Masharti ya Huduma",
  "settings.help.privacy_desc": "Yale tusiyoyakusanya",
  "settings.help.privacy_a11y": "Fungua Sera ya Faragha",

  // ---- Settings: support ----
  "settings.support.card": "Kadi au UPI",
  "settings.support.card_desc":
    "Benki mtandaoni na pochi za kidijitali, duniani kote",
  "settings.support.card_a11y":
    "Saidia kwa kadi, UPI, benki mtandaoni, au pochi ya kidijitali",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Kila mwezi au mara moja, bila ada ya jukwaa",
  "settings.support.sponsors_a11y": "Saidia kupitia GitHub Sponsors",
  "settings.support.note":
    "Ninajenga Airhop kwa muda wangu wa ziada. Hakuna wawekezaji na hakuna matangazo. Kama inakufaa, mchango husaidia sana kuweka maendeleo yakiendelea. Kila kipengele hubaki bure vyovyote vile.",

  // ---- Settings: about and version ----
  "settings.about.version": "Toleo",
  "settings.about.version_desc": "Toleo la sasa",
  "settings.about.version_a11y": "Tazama toleo na uangalie masasisho",
  "settings.about.release_notes": "Maelezo ya toleo",
  "settings.about.release_notes_desc":
    "Yaliyo mapya kwenye toleo la hivi punde",
  "settings.about.release_notes_a11y":
    "Fungua maelezo ya toleo la hivi punde kwenye GitHub",
  "settings.about.source": "Msimbo wa chanzo",
  "settings.about.source_a11y": "Fungua msimbo wa chanzo kwenye GitHub",
  "settings.about.licenses": "Leseni za msimbo huria",
  "settings.about.open_repo": "Fungua hazina ya {name}",
  "settings.about.licenses_desc": "Vifurushi vya msimbo huria vya watu wengine",
  "settings.about.licenses_a11y": "Tazama leseni za watu wengine",
  "settings.version.codename": "Jina la siri",
  "settings.version.checking": "Inaangalia",
  "settings.version.check": "Angalia masasisho",
  "settings.version.checking_title": "Inaangalia masasisho",
  "settings.version.up_to_date": "Upo kwenye toleo la hivi punde.",
  "settings.version.release_notes": "Tazama maelezo ya toleo",
  "settings.version.credit": "Imetengenezwa kwa {heart} na {author}",
  "settings.version.heart_a11y": "upendo",
  "settings.version.number": "Toleo {version}",
  "settings.version.update_to": "Sasisha hadi {version}",
  "settings.version.update_to_a11y": "Sasisha hadi toleo {version}",
  "settings.version.released_under": "Imetolewa chini ya {license}",
  "settings.version.notes_a11y": "Tazama maelezo ya toleo {version}",
  "settings.version.tor_paused":
    "Ukaguzi wa masasisho umesitishwa Tor ikiwa imewashwa, ili usivujishe IP yako. Angalia ukurasa wa matoleo kwenye kivinjari.",
  "settings.version.internet_off":
    "Masasisho yamesitishwa wakati intaneti imezimwa. Washa {setting} kwenye Mipangilio.",
  "settings.version.check_failed":
    "Haikuweza kuangalia masasisho. Kagua muunganisho wako kisha ujaribu tena.",
  "settings.version.downloading": "Inapakua {percent}%",
  "settings.version.install": "Sakinisha",
  "settings.version.download_failed":
    "Upakuaji umeshindwa. Angalia muunganisho wako na ujaribu tena.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} ni {size}, zaidi ya kikomo cha {cap}.",
  "transfer.failed.malformed":
    "Kiambatisho kimefika kikiwa kimeharibika na hakikuweza kufunguliwa. Waombe wakitume tena.",
  "transfer.failed.unsupported_type":
    "Kiambatisho kimefika katika muundo ambao programu hii haiwezi kuufungua.",
  "transfer.failed.type_mismatch":
    "Kiambatisho kimekataliwa: maudhui yake hayalingani na aina ya faili iliyodaiwa.",
  "transfer.failed.storage":
    "Kiambatisho kimefika lakini hakikuweza kuhifadhiwa. Kagua nafasi yako iliyo wazi.",
  "transfer.badge.waiting": "Inasubiri · {name}",
  "transfer.badge.sending": "Inatuma {name}",
  "transfer.badge.receiving": "Inapokea {name}",
  "transfer.kind.photo": "Picha",
  "transfer.kind.video": "Video",
  "transfer.kind.voice": "Noti ya sauti",
  "transfer.this.photo": "Picha hii",
  "transfer.this.video": "Video hii",
  "transfer.this.voice": "Noti hii ya sauti",
  "transfer.this.file": "Faili hii",
  "transfer.kind.document": "Hati",
  "transfer.kind.voice_preview": "Noti ya sauti",
  "transfer.kind.photo_preview": "Picha",
  "transfer.kind.video_preview": "Video",
  "transfer.kind.document_preview": "Hati",

  // ---- System notifications ----
  "notif.channel.messages": "Jumbe",
  "notif.channel.nearby": "Peer walio karibu",
  "notif.channel.nearby_desc":
    "Taarifa ya mara kwa mara pale mesh inapopata watu ndani ya masafa ya Bluetooth.",
  "notif.channel.ring": "Kengele",
  "notif.channel.ring_desc":
    "Arifa kutoka kwa watu uliowaruhusu kukupigia kengele.",
  "notif.nearby.body":
    "Yuko ndani ya masafa ya Bluetooth sasa. Gusa ili kufungua mesh.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Mtu fulani",
  "notif.notice_urgent": "Tangazo la dharura · {content}",
  "notif.notice": "Tangazo · {content}",
  "notif.incoming_file": "Faili inayoingia",
  "notif.preview.photo": "📷 Picha",
  "notif.preview.voice": "🎤 Noti ya sauti",
  "notif.preview.video": "🎥 Video",
  "notif.preview.document": "📄 Hati",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Ujumbe mpya",
  "notif.hidden.channel": "Shughuli mpya",
  "notif.hidden.mention": "Umetajwa",
  "notif.mention.title": "{sender} amekutaja",
  "notif.ring.hidden": "Kengele",
  "notif.ring.title": "{sender} anakupigia kengele",
  "notif.ring.body": "Angalia ujumbe wako",
  "notif.action.reply": "Jibu",
  "notif.action.send": "Tuma",
  "notif.action.mark_read": "Weka alama kuwa imesomwa",
  "notif.reply.failed_title": "Haikutumwa",
  "notif.reply.failed_body":
    "Jibu lako kwa {chat} halikutumwa. Fungua mazungumzo ujaribu tena.",
  "notif.reply.held_title": "Inasubiri kutumwa",
  "notif.reply.held_body":
    "Jibu lako kwa {chat} litatumwa Airhop ikiwa inafanya kazi.",
  "notif.reply.cut_title": "Imetumwa sehemu",
  "notif.reply.cut_body":
    "Jibu lako kwa {chat} lilikuwa refu mno, kwa hiyo mwisho wake haukutumwa.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "dakika {count} iliyopita",
    other: "dakika {count} zilizopita",
  },
  "format.hours_ago": {
    one: "saa {count} iliyopita",
    other: "saa {count} zilizopita",
  },
  "format.days_ago": {
    one: "siku {count} iliyopita",
    other: "siku {count} zilizopita",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Onyesha {count} zaidi",
    other: "Onyesha {count} zaidi",
  },
  "chat.channels.show_more_a11y": {
    one: "Onyesha kituo {count} zaidi cha kawaida",
    other: "Onyesha vituo {count} zaidi vya kawaida",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} haijasomwa",
    other: "{label}, {count} hazijasomwa",
  },
  "a11y.new_count": {
    one: "{label}, {count} mpya",
    other: "{label}, {count} mpya",
  },
  "chat.a11y.unread": {
    one: "{count} haijasomwa",
    other: "{count} hazijasomwa",
  },
  "chat.thread.length_left": {
    one: "{count} imesalia",
    other: "{count} zimesalia",
  },
  "settings.general.retention_days": {
    one: "siku {count}",
    other: "siku {count}",
  },
  "chat.info.group_reach": {
    one: "{reachable} kati ya mwanachama {count} anapatikana",
    other: "{reachable} kati ya wanachama {count} wanapatikana",
  },
  "chat.group_members": {
    one: "Kikundi cha faragha  ·  mwanachama {count}",
    other: "Kikundi cha faragha  ·  wanachama {count}",
  },
  "chat.select.count": {
    one: "{count} imechaguliwa",
    other: "{count} zimechaguliwa",
  },
  "chat.select.forward": {
    one: "Sambaza ujumbe {count}",
    other: "Sambaza jumbe {count}",
  },
  "chat.forward.too_many_public": {
    one: "Chumba cha umma huonyesha ujumbe {count} tu mfululizo kutoka kwa mtu mmoja, kwa hivyo vilivyobaki vingepotea. Sambaza vichache kwa wakati mmoja.",
    other:
      "Chumba cha umma huonyesha jumbe {count} tu mfululizo kutoka kwa mtu mmoja, kwa hivyo zilizobaki zingepotea. Sambaza chache kwa wakati mmoja.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} anazungumza",
    other: "{count} wanazungumza",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "ujumbe {count} zaidi unasubiri kutumwa",
    other: "jumbe {count} zaidi zinasubiri kutumwa",
  },
  "chat.thread.across_bridge": {
    one: "mtu {count} ng'ambo ya daraja",
    other: "watu {count} ng'ambo ya daraja",
  },
  "chat.thread.go_back_unread": {
    one: "Rudi nyuma, ujumbe {count} haujasomwa",
    other: "Rudi nyuma, jumbe {count} hazijasomwa",
  },
  "chat.thread.notices_new": {
    one: "Matangazo ya kituo hiki, {count} jipya",
    other: "Matangazo ya kituo hiki, {count} mapya",
  },
  "chat.thread.jump_latest_new": {
    one: "Rukia ujumbe wa hivi punde, {count} mpya",
    other: "Rukia ujumbe wa hivi punde, {count} mpya",
  },
  "chat.board.urgent_many": {
    one: "Tangazo {count} jipya la dharura · fungua Matangazo",
    other: "Matangazo {count} mapya ya dharura · fungua Matangazo",
  },
  "chat.info.add_count": {
    one: "Ongeza {count}",
    other: "Ongeza {count}",
  },
  "chat.notices.fades_in_hours": {
    one: "litafifia baada ya saa {count}",
    other: "litafifia baada ya saa {count}",
  },
  "chat.notices.fades_in_days": {
    one: "litafifia baada ya siku {count}",
    other: "litafifia baada ya siku {count}",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Kuna arifa {count} kwenye orodha hii. Kuifuta huiondoa hapa pekee, na ujumbe hubaki haujasomwa kwenye mazungumzo yake. Kuweka alama zote kuwa zimesomwa hufuta vyote viwili.",
    other:
      "Kuna arifa {count} kwenye orodha hii. Kuzifuta huziondoa hapa pekee, na jumbe hubaki hazijasomwa kwenye mazungumzo yake. Kuweka alama zote kuwa zimesomwa hufuta vyote viwili.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Futa arifa {count}",
    other: "Futa arifa zote {count}",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "peer {count} yuko ndani ya masafa",
    other: "peer {count} wako ndani ya masafa",
  },
  "mesh.peer.hops_away": {
    one: "hatua {count} kutoka hapa",
    other: "hatua {count} kutoka hapa",
  },
  "chat.presence.active": {
    one: "{count} yuko hai",
    other: "{count} wako hai",
  },
  "chat.presence.nearby": {
    one: "{count} yuko karibu",
    other: "{count} wako karibu",
  },
  "chat.presence.members": {
    one: "mwanachama {count}",
    other: "wanachama {count}",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Daraja la mesh limewashwa · mtu {count} ng'ambo ya daraja",
    other: "Daraja la mesh limewashwa · watu {count} ng'ambo ya daraja",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Salio limegawanywa kwenye mint {count}. Lihamishie kwenye moja.",
    other: "Salio limegawanywa kwenye mint {count}. Lihamishie kwenye moja.",
  },
  "wallet.mint.remove_pending": {
    one: "Malipo {count} kwenye {mint} bado hayajakamilika. Kuiondoa mint kunayaacha, pamoja na chochote ambacho bado yangerudisha.",
    other:
      "Malipo {count} kwenye {mint} bado hayajakamilika. Kuiondoa mint kunayaacha, pamoja na chochote ambacho bado yangerudisha.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "Ombi {count} la kuongeza salio linasubiri malipo. Linakaguliwa upya kila mara programu inapofunguliwa.",
    other:
      "Maombi {count} ya kuongeza salio yanasubiri malipo. Yanakaguliwa upya kila mara programu inapofunguliwa.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Umerejesha sarafu {count} ambayo haijatumika kutoka {mints}.",
    other: "Umerejesha sarafu {count} ambazo hazijatumika kutoka {mints}.",
  },
  "wallet.backup.already_held": {
    one: "Sarafu {count} iliyopatikana tayari iko kwenye pochi hii, kwa hivyo haikuhesabiwa tena.",
    other:
      "Sarafu {count} zilizopatikana tayari ziko kwenye pochi hii, kwa hivyo hazikuhesabiwa tena.",
  },
  "wallet.backup.already_spent": {
    one: "Sarafu {count} ilipatikana lakini ilikuwa imeshatumika, kwa hivyo hakuna kilichowekwa. Hilo ni la kawaida: kila sarafu uliyowahi kutumia hubaki kwenye kumbukumbu zinazohifadhiwa na mint.",
    other:
      "Sarafu {count} zilipatikana lakini zilikuwa zimeshatumika, kwa hivyo hakuna kilichowekwa. Hilo ni la kawaida: kila sarafu uliyowahi kutumia hubaki kwenye kumbukumbu zinazohifadhiwa na mint.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Onyesha {count} zaidi",
    other: "Onyesha {count} zaidi",
  },
  "wallet.activity.show_more_a11y": {
    one: "Onyesha malipo {count} zaidi",
    other: "Onyesha malipo {count} zaidi",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} haijathibitishwa",
    other: "{count} hazijathibitishwa",
  },
  "wallet.send.stale_fee_note": {
    one: "Ada zilikaguliwa mwisho siku {count} iliyopita. Kama mint hii imeziongeza tangu wakati huo, utumaji unaweza kugharimu kidogo zaidi.",
    other:
      "Ada zilikaguliwa mwisho siku {count} zilizopita. Kama mint hii imeziongeza tangu wakati huo, utumaji unaweza kugharimu kidogo zaidi.",
  },
  "wallet.spent_removed_detail": {
    one: "Sarafu {count} ilikuwa imeshatumika na imeondolewa.",
    other: "Sarafu {count} zilikuwa zimeshatumika na zimeondolewa.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "Kiungo {count} cha redio kiko wazi",
    other: "Viungo {count} vya redio viko wazi",
  },
  "settings.general.undo_seconds": {
    one: "Sekunde {count}",
    other: "Sekunde {count}",
  },
  "settings.network.custom_added": {
    one: "{count} kati ya {max} imeongezwa",
    other: "{count} kati ya {max} zimeongezwa",
  },
  "settings.network.relay_limit": {
    one: "Unaweza kuongeza relay {count}. Iondoe ili kuongeza nyingine.",
    other: "Unaweza kuongeza relay {count}. Ondoa moja ili kuongeza nyingine.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "Uhamishaji {count}",
    other: "Uhamishaji {count}",
  },
  "transfer.badge.a11y": {
    one: "{label}, asilimia {count}. Fungua mazungumzo.",
    other: "{label}, asilimia {count}. Fungua mazungumzo.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Kuna mtu karibu",
    one: "Mtu {count} yuko karibu",
    other: "Watu {count} wako karibu",
  },
};

export const sw = { strings, plurals };

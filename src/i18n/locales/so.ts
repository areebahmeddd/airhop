// so: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Dib u noqo",
  "common.close": "Xir",
  "common.cancel": "Jooji",
  "common.ok": "Hagaag",
  "common.done": "Dhammee",
  "common.continue": "Sii wad",
  "common.try_again": "Isku day mar kale",
  "common.camera_failed": "Kamaradda lama furi karin",
  "common.add": "Ku dar",
  "common.remove": "Ka saar",
  "common.delete": "Tirtir",
  "common.copy": "Koobiyee",
  "common.copied": "La koobiyeeyay",
  "common.share": "La wadaag",
  "common.settings": "Dejinta",
  "common.on": "Shidan",
  "common.off": "Dansan",

  // ---- Dates ----
  "format.today": "Maanta",
  "format.yesterday": "Shalay",
  "format.just_now": "hadda",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Wadahadallo",
  "nav.tab.mesh": "Shabag",
  "nav.tab.wallet": "Boorso",
  "nav.tab.profile": "Adiga",
  "a11y.tab.new_peers": "{label}, qof cusub ayaa u dhow",
  "nav.notifications": "Ogeysiisyo",
  "chat.subtab.channels": "Kanaalo",
  "chat.subtab.direct": "Toos ah",
  "chat.subtab.dms": "Fariimo toos ah",
  "chat.search.placeholder": "Raadi wadahadallo…",
  "chat.search.a11y": "Raadi wadahadallo iyo fariimo",
  "chat.search.close": "Xir raadinta",
  "chat.search.clear": "Nadiifi raadinta",
  "chat.filter.a11y": "Shaandhee wadahadallada",
  "chat.filter.all": "Dhammaan",
  "chat.filter.unread": "Aan la akhrin",
  "chat.filter.groups": "Kooxo",
  "chat.filter.verified": "La xaqiijiyay",
  "chat.filter.nearby": "U dhow",
  "chat.filter.private": "Gaar ah",
  "chat.filter.none": "Wadahadal shaandhadan ku habboon ma jiro",
  "mesh.view.radar": "Qaabka raadaarka",
  "mesh.view.list": "Qaabka liiska",
  "mesh.view.radar_short": "Raadaar",
  "mesh.view.list_short": "Liis",

  // ---- Legal document names ----
  "legal.last_updated": "Cusbooneysiintii ugu dambaysay: {date}",
  "legal.terms": "Shuruudaha adeegga",
  "legal.privacy": "Siyaasadda asturnaanta",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Isgaarsiin gaar ah oo shabag ah",
  "onboarding.welcome.cta": "Bilow",
  "onboarding.welcome.cta_hint": "Aqbal shuruudaha hoose si aad u sii wadato",
  "onboarding.welcome.consent_a11y":
    "Aqbal Shuruudaha adeegga iyo Siyaasadda asturnaanta",
  "onboarding.welcome.open_terms": "Fur Shuruudaha adeegga",
  "onboarding.welcome.open_privacy": "Fur Siyaasadda asturnaanta",
  "onboarding.welcome.consent":
    "Markaad taabato {cta}, waxaad aqbalaysaa {terms} iyo {privacy}.",
  "onboarding.welcome.transfer": "Ka soo wareeji taleefan kale",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Aqoonsigaaga ayaa la abuurayaa",
  "onboarding.identity.body":
    "Furayaashaada sireynta ayaa lagu abuurayaa qalabkan.\nWaxba meelna looma dirayo.",
  "onboarding.identity.failed_heading": "Furayaashaada lama abuuri karin",
  "onboarding.identity.failed_body":
    "Qalabkani uma oggolaan Airhop inuu si ammaan ah u kaydiyo. Isku day mar kale, ama dib u kici taleefankaaga oo mar kale fur Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Tallaabooyinka: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Lammaanaha furaha joogtada ah ee X25519 ayaa la abuurayaa",
  "onboarding.identity.step.ed25519":
    "Lammaanaha furaha saxiixa ee Ed25519 ayaa la abuurayaa",
  "onboarding.identity.step.keychain":
    "Furayaasha ayaa lagu kaydinayaa OS Keychain",
  "onboarding.identity.step.peer_id": "Peer ID-ga ayaa laga soo saarayaa",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Magacaaga shabagga",
  "onboarding.username.peer_id": "Peer ID",
  "onboarding.username.card_full_a11y":
    "Magacaaga shabagga waa {username}. Peer ID {peerID}. Habraaca: {algorithm}. Kaydka: {storage}. Akoon loo baahan yahay: {account}.",
  "onboarding.username.explanation":
    "Magacan isticmaale si go'an ayaa looga soo saaray furahaaga guud. Waa isku mid qalab kasta oo arka Peer ID-gaaga.",
  "onboarding.username.cta": "Gal Airhop",
  "onboarding.username.prop.algorithm": "Habraac",
  "onboarding.username.prop.storage": "Kayd",
  "onboarding.username.prop.storage_value": "OS Keychain oo keliya",
  "onboarding.username.prop.account": "Akoon loo baahan yahay",
  "onboarding.username.prop.account_value": "Ma jiro",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Ka soo wareeji taleefan kale",
  "onboarding.transfer.preparing": "Waa la diyaarinayaa",
  "onboarding.transfer.scan_heading": "Koodhkan ku akhri taleefankaaga hore",
  "onboarding.transfer.step_open": "Ka fur Airhop taleefankaaga hore",
  "onboarding.transfer.step_go": "Tag {tab}, kadib {row}",
  "onboarding.transfer.step_scan": "U jeedi koodhkan",
  "onboarding.transfer.network_note":
    "Labada taleefan waxay u baahan yihiin isla Wi-Fi ama hotspot. Waxba internetka kuma gudbaan.",
  "onboarding.transfer.qr_a11y":
    "Koodhka wareejinta. Ku akhri Airhop taleefankaaga hore.",
  "onboarding.transfer.offline_title": "Ku xir Wi-Fi",
  "onboarding.transfer.offline_body":
    "Labada taleefan ku xir isla Wi-Fi, ama mid ka shid hotspot-ka kan kalena ku xir. Internet looma baahna.",
  "onboarding.transfer.incoming": "{name} ayaa la wareejinayaa",
  "onboarding.transfer.confirm_title": "Eeg taleefankaaga hore",
  "onboarding.transfer.confirm_body":
    "Taleefankaaga hore waa inuu muujiyaa isla erayadan. Haddii uu muujiyo erayo kale, ama aanu waxba muujin, jooji.",
  "onboarding.transfer.confirm_cta": "Way isku mid yihiin",
  "onboarding.transfer.waiting_old": "Taabo {action} taleefankaaga hore",
  "onboarding.transfer.receiving": "Waa la helayaa {percent}%",
  "onboarding.transfer.saving": "Waxaa lagu kaydinayaa taleefankan",
  "onboarding.transfer.releasing": "Waxaa lagu dhammaynayaa taleefankaaga hore",
  "onboarding.transfer.keep_open":
    "Labada taleefanba Airhop ku hay oo furan ilaa ay tani dhammaato.",
  "onboarding.transfer.check_title": "Eeg taleefankaaga hore",
  "onboarding.transfer.check_body":
    "Wax walba waxay ku jiraan taleefankan. Intaadan sii wadin, hubi in taleefankaaga hore uu sheegayo in la masaxay, ama ku dooro “Masax taleefankan”.",
  "onboarding.transfer.failed_title": "Wareejintu ma dhammaan",
  "onboarding.transfer.failed_canceled":
    "Wareejinta waa laga joojiyay taleefankaaga hore. Halkan waxba laguma kaydin.",
  "onboarding.transfer.failed_interrupted":
    "Isku xirkii wuu go'ay. Halkan waxba laguma kaydin.",
  "onboarding.transfer.failed_storage":
    "Taleefankani ma kaydin karin waxii yimid, sidaa darteed waxba lama hayn.",
  "onboarding.transfer.failed_incompatible":
    "Taleefankaaga hore wuxuu wataa Airhop ka cusub. Cusbooneysii taleefankan, kadibna isku day mar kale.",
  "onboarding.transfer.failed_unavailable":
    "Taleefankani ma furi karo isku xir shabakad maxalli ah.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Ku soo dhawoow Airhop!",
  "onboarding.hello.p1":
    "Airhop waxaa lagu dhisay bitchat, waana mashruuc dhinac ah oo madax-bannaan oo il furan. Kuma xirna mashruuca bitchat, mana uusan ansixin, mana aha mid isku ekeysiinaya app ama adeeg jira. Waa uun wax aan ku raaxaysto inaan dhiso oo la wadaago bulshada.",
  "onboarding.hello.p2":
    "Kani waa sii-daynta ugu horreysa ee iOS iyo Android. Inkastoo aan saaxiibbo la tijaabiyay, waxaa laga yaabaa inaad la kulanto dhawr cillad. Haddii aad la kulanto, ama aad hayso fikrad astaan cusub, waan jeclaan lahaa inaan kaa maqlo. Ku soo gudbi arrin {github} ama iimayl iigu soo dir {email}.",
  "onboarding.hello.p3":
    "Haddii Airhop kuu faa'iido leeyahay, xiddig ku sii {github} ama faallo ku qor {store}. Waxay dad badan uga caawisaa inay mashruuca ogaadaan. Mahadsanid inaad tijaabisay!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Ka hor inta taleefankaagu aanu ku weydiin",
  "onboarding.primer.lede":
    "Halkan waxaa ku qoran waxa mid kastaa qabto, iyo waxa uusan qabanin.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Wuxuu helaa qalabka u dhow, fariimahana wuu isu dhex gudbiyaa. Tani waxay abuurtaa shabagga, waxayna shaqeysaa internet la'aan.",
  "onboarding.primer.location.title": "Goob",
  "onboarding.primer.location.body":
    "Wuxuu kugu daraa kanaalada deegaanka ee kuu dhow, laga bilaabo waddo ilaa aag. Airhop marnaba kuma raadraaco, goobtaada saxda ahna marnaba kama baxdo qalabkaaga.",
  "onboarding.primer.notifications.title": "Ogeysiisyo",
  "onboarding.primer.notifications.body":
    "Hel digniino fariimaha cusub xitaa marka app-ka uu xiran yahay. Ogeysiisyada waxaa lagu sameeyaa qalabkaaga gudihiisa, server la'aan.",
  "onboarding.primer.footnote":
    "Waad diidi kartaa. Fariimuhu weli internetka ayay maraan, goor dambena waad ka beddeli kartaa Dejinta.",
  "onboarding.primer.cta_a11y": "U gudub codsiyada oggolaanshaha",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Oggolaanshaha Bluetooth",
  "permission.bluetooth.purpose": "qalabka u dhow shabagga ugu hesho",
  "permission.location.label": "Oggolaanshaha goobta",
  "permission.location.purpose":
    "kanaalada deegaanka ee ka baxsan xadka Bluetooth u gaarto",
  "permission.open_settings": "Fur Dejinta",
  "permission.not_now": "Hadda maya",
  "permission.blocked_title": "{label} waa dansan yahay",
  "permission.blocked_body": "Ka shid Dejinta si aad {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Wax baa khaldamay",
  "error.boundary.body":
    "Airhop wuxuu la kulmay dhibaato lama filaan ah, waxaana qasab ku noqotay inuu joojiyo waxa uu muujinayay.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Furayaashaada lama akhrin karo",
  "launch.keys_unreadable_body":
    "Taleefankaagu ma furin furayaasha Airhop. Fur taleefanka, kadibna isku day mar kale.",
  "launch.start_over": "Masax oo dib u bilow",
  "launch.start_over_confirm_title": "Taleefankan ma masaxdaa?",
  "launch.start_over_confirm_body":
    "Aqoonsigaaga, fariimahaaga, xiriiradaada iyo boorsadaada ku jira taleefankan waa la burburinayaa, waxaadna dib u bilaabaysaa adigoo qof cusub ah. Tan lagama noqon karo.",

  // ---- App lock ----
  "lock.title": "Airhop waa la qufulay",
  "lock.body": "Ku fur qufulka shaashadda taleefankaaga.",
  "lock.unlock": "Fur",
  "lock.auth_prompt": "Caddee inaad adigu tahay si aad u furto Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Kanaalada caadiga ah",
  "chat.channels.yours": "Kanaaladaada",
  "chat.channels.none": "Weli kanaal ma jiro",
  "chat.channels.none_hint":
    "Taabo {plus} xagga sare si aad mid ugu biirto ama u abuurto.",
  "chat.channels.none_desc":
    "Weli kanaal ma jiro. Isticmaal badhanka ku darka ee madaxa si aad mid ugu biirto ama u abuurto.",
  "chat.channels.show_fewer": "Muuji kanaalo caadi ah oo ka yar",
  "chat.channels.show_less": "Muuji in yar",
  "chat.channels.info": "Faahfaahinta kanaalka",
  "chat.channels.pin": "Sare ku hay kanaalka",
  "chat.channels.unpin": "Sare ka qaad kanaalka",
  "chat.channels.mute": "Aamusi kanaalka",
  "chat.channels.unmute": "Ka qaad aamusinta kanaalka",
  "chat.channels.leave": "Ka bax kanaalka",
  "chat.channels.leave_confirm": "Ka bax",
  "chat.channels.clear_body":
    "Ma tirtirtaa dhammaan fariimaha ku jira {name}? Tan lagama noqon karo.",
  "chat.channels.leave_body":
    "Ma ka baxaysaa {name}? Waad joojin doontaa helitaanka fariimihiisa, taariikhdiisana waa laga saarayaa qalabkan.",
  "chat.channels.more_options": "Doorashooyinka kale ee {name}",
  "chat.channels.row_hint":
    "Laba jeer taabo oo hay si aad u hesho doorashooyin kale",
  "chat.channels.teleported_tag": "{level}  ·  meel fog",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Nadiifi wadahadalka",
  "chat.dm.remove_contact": "Ka saar xiriirka",
  "chat.dm.block": "Xannib qofkan",
  "chat.dm.block_confirm": "Xannib",
  "chat.dm.delete": "Tirtir wadahadalka",
  "chat.dm.delete_body":
    "Tani waxay wadahadalka ka saaraysaa liiskaaga, fariimihiisana way tirtiraysaa. Xiriirka waa la hayaa, fariin cusub oo ay soo diraanna waxay bilaabaysaa wadahadal cusub.",
  "chat.dm.in_range": "xadka gudihiisa",
  "chat.dm.row_hint": "Laba jeer taabo oo hay si aad u hesho doorashooyin kale",
  "chat.dm.none": "Fariimo toos ah ma jiraan",
  "chat.dm.none_desc":
    "Tag qaybta “Shabag” oo taabo qof si aad u bilowdo fariin toos ah oo la sireeyay.",
  "chat.dm.contact_info": "Faahfaahinta xiriirka",
  "chat.group.info": "Faahfaahinta kooxda",
  "chat.dm.pin": "Sare ku hay wadahadalka",
  "chat.dm.unpin": "Sare ka qaad wadahadalka",
  "chat.dm.mute": "Aamusi wadahadalka",
  "chat.dm.unmute": "Ka qaad aamusinta wadahadalka",
  "chat.dm.clear_body":
    "Ma tirtirtaa dhammaan fariimaha adiga iyo {name}? Tan lagama noqon karo.",
  "chat.dm.remove_contact_body":
    "Ma ka saartaa {name}? Tani waxay tirtiraysaa wadahadalka, xiriirkana way illaawaysaa. Weli way kula xiriiri karaan haddii ay mar kale fariin soo diraan.",
  "chat.dm.block_body":
    "Ma xannibaysaa {name}? Qaybta “Shabag” kuma arki doontid, fariimahoodana ma heli doontid, xitaa haddii ay kuu dhow yihiin.",
  "chat.dm.more_options": "Doorashooyinka kale ee {name}",
  "chat.dm.remove_contact_short": "Ka saar xiriirka",
  "chat.dm.block_short": "Xannib xiriirka",
  "chat.dm.signing_key_refused":
    "Qof ayaa fure kale u soo bandhigay {name}, Airhop ayaana diiday. Wadahadalkani wuxuu sii hayaa furihii uu horay u haystay.",
  "chat.dm.delete_short": "Tirtir wadahadalka",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Nadiifi fariimaha",
  "chat.clear_confirm": "Nadiifi",
  "chat.group_badge": "Koox",
  "chat.more": "Dheeraad",
  "chat.no_messages": "Weli fariimo ma jiraan",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Qabyo: {draft}",
  "chat.presence.nearby_none": "Ma jiro qof u dhow",
  "chat.presence.active_none": "Ma jiro qof firfircoon",
  "chat.you": "Adiga",
  "chat.a11y.channel": "Kanaalka {name}",
  "chat.a11y.group": "Kooxda {name}",
  "chat.a11y.muted": "la aamusiyay",
  "chat.a11y.pinned": "sare lagu hayaa",
  "chat.pin_limit": "Waxaad sare ku hayn kartaa ilaa {max} wadahadal",
  "chat.pin_limit_body": "Mid sare ka qaad si meel u bannaanaato.",

  // ---- Chats: start something new ----
  "chat.new.title": "Bilow wax cusub",
  "chat.new.channel": "Abuur kanaal gaar ah",
  "chat.new.channel_label": "Kanaal gaar ah",
  "chat.new.channel_desc":
    "Qol uu ku biiri karo qof kasta oo haysta linkiga. Mid abuur, ama ku biir link laguu soo diray.",
  "chat.new.group": "Abuur koox gaar ah",
  "chat.new.group_label": "Koox gaar ah",
  "chat.new.group_desc":
    "Dooro dad gaar ah. Ilaa 64. Waxay maraysaa Bluetooth, iyo internetka marka uu shidan yahay.",
  "chat.new.place": "Meel ku tag geohash",
  "chat.new.place_label": "Tag meel",
  "chat.new.place_desc":
    "Fur kanaal deegaan meel kasta, adigoo isticmaalaya geohash-kiisa.",
  "chat.new.reach": "Gaaritaanka",
  "chat.new.reach_internet":
    "Wuxuu xubnaha ku gaaraa Bluetooth iyo internetka.",
  "chat.new.reach_mesh":
    "Wuxuu ku shaqeeyaa xadka Bluetooth, ma maro internetka.",
  "chat.new.reach_internet_desc":
    "Wuxuu xubnaha ku gaaraa internetka sidoo kale. Xarumaha Nostr waxay arki karaan in kanaalku firfircoon yahay, marnaba ma arkaan fariimihiisa ama cidda ku jirta.",
  "chat.new.reach_mesh_desc":
    "Wuxuu ku egyahay shabagga deegaanka. Kan ugu asturnaanta badan, waxna kama baxaan xadka Bluetooth.",
  "chat.new.join_link":
    "Ku biir kanaal gaar ah adigoo isticmaalaya link casuumaad",
  "chat.new.back_to_chooser": "Dib ugu noqo doorashada",
  "chat.new.create_channel": "Abuur kanaal",
  "chat.new.name_required": "Marka hore geli magaca kanaalka",
  "chat.new.name_taken": "Magacaas horay ayaa loo qaatay",
  "chat.new.create": "Abuur",
  "chat.new.e2ee":
    "Waa laga sireeyay dhinac ilaa dhinac. Xubnaha oo keliya ayaa akhrin kara fariimaha.",
  "chat.new.invite_only":
    "Casuumaad oo keliya. Qof kasta oo aad linkiga la wadaagto wuu ku biiri karaa. Wuu ka qarsoon yahay dadka kale oo dhan, xitaa dadka u dhow.",
  "chat.new.name_exists": "Kanaal magacan leh ayaa horay u jira.",
  "chat.new.reach_bluetooth_chip": "Bluetooth oo keliya",
  "chat.new.reach_internet_chip": "Bluetooth + Internet",
  "chat.new.have_link": "Ku biir link casuumaad",

  // ---- Chats: join by link ----
  "chat.join.title": "Ku biir link",
  "chat.join.not_airhop": "Kani ma aha link Airhop.",
  "chat.join.reach_internet":
    "Wuxuu xubnaha ku gaaraa Bluetooth iyo internetka.",
  "chat.join.reach_mesh": "Wuxuu ku egyahay xadka Bluetooth.",
  "chat.join.contact_card":
    "Koodh xiriir. Wuxuu ku daraa xiriiradaada, wuxuuna furaa wadahadalka.",
  "chat.join.unverified": "Linkigaas lama xaqiijin karin",
  "chat.join.unverified_body":
    "Koodhka xiriirku ma waafaqsana furayaashiisa, sidaa darteed lama darin. Ka codso inay kuu soo diraan mid cusub.",
  "chat.join.paste": "Ka dheji sabuuradda",
  "chat.join.join": "Ku biir",
  "chat.join.public_channel":
    "Kanaal guud {name}. Qof kasta oo u dhow wuu akhrin karaa.",
  "chat.join.private_channel": "Kanaal gaar ah {name}. {reach}",
  "chat.join.dm_with": "Fariin toos ah oo aad la leedahay {name}.",
  "chat.join.joined_as": "Waxaad ku biirtay magaca {name}",
  "chat.join.name_clash_body":
    "Waxaad horay ugu jirtaa {name} kale oo ka duwan. Magacyada kanaaladu waa calaamado uun, sidaa darteed casuumaaddani waxay furtay kanaal u gaar ah, kii aad ku jirtayna waxba lagama beddelin.",
  "chat.join.paste_hint":
    "Link Airhop wuxuu ku bilaabmaa airhop://. Mid halkan ku dheji, ama hubi kii uu buuxiyay link aad taabatay.",
  "chat.join.key_note":
    "Casuumaadda kanaal gaar ah waxay wadataa furaha, sidaa darteed ku biiriddu waa isla markiiba, qofna waxba lagama weydiinayo.",
  "chat.join.offline_note":
    "Waxay shaqeysaa internet la'aan. Linkiga waxaa lagu akhriyaa qalabkan, kanaalkuna wuxuu gaaraa sidii uu abuurahiisu u dejiyay.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Unuggaas lama furi karin. Isku day mar kale wax yar kadib.",
  "chat.jump.title": "Tag meel",
  "chat.jump.globe": "Ka dooro kubadda dunida",
  "chat.jump.globe_note":
    "Rogrog ilaa meel kasta. Waxay shaqeysaa internet la'aan.",
  "chat.jump.saved": "Meelaha la kaydiyay",
  "chat.jump.nearby": "U dhow",
  "chat.jump.anywhere":
    "Fur kanaal deegaan oo guud meel kasta, xitaa meel aadan joogin.",
  "chat.jump.geohash_note":
    "Geli geohash-keeda. Qof kasta oo goobtiisu ku beegan tahay unuggaas wuu la wadaagaa kanaalka.",
  "chat.jump.teleport_note":
    "Waxaad u muuqataa qof meel fog jooga, ma aha mid u dhow. Wuxuu ku gaaraa internetka oo keliya.",
  "chat.jump.level_cell": "Unugga {level}",
  "chat.jump.already_here":
    "Waxaad horay halkan u joogtaa. “Tag” wuxuu furayaa kanaalkaaga {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "Fur unugga dhinaca waqooyi",
  "chat.jump.open_ne": "Fur unugga dhinaca waqooyi-bari",
  "chat.jump.open_e": "Fur unugga dhinaca bari",
  "chat.jump.open_se": "Fur unugga dhinaca koonfur-bari",
  "chat.jump.open_s": "Fur unugga dhinaca koonfur",
  "chat.jump.open_sw": "Fur unugga dhinaca koonfur-galbeed",
  "chat.jump.open_w": "Fur unugga dhinaca galbeed",
  "chat.jump.open_nw": "Fur unugga dhinaca waqooyi-galbeed",
  "chat.jump.open_place": "Fur {name}",
  "chat.jump.remove_place": "Ka saar {name} meelaha la kaydiyay",
  "chat.jump.go": "Tag",
  "chat.jump.how":
    "Si aad u hesho geohash: fur kanaal deegaan > taabo magaciisa > halkaas ka koobiyee.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Jiid si aad u rogrogto · faraha isku keen si aad u weyneyso · taabo si aad diiradda u saarto",
  "chat.globe.zoom_in": "Weyneey si aad u doorato unug",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Tag {cell}",
  "chat.globe.larger": "Unug ka weyn",
  "chat.globe.smaller": "Unug ka yar",
  "chat.globe.label": "Kubadda dunida, oo bartamaheedu yahay {cell}",
  "chat.globe.adjust": "Kor ama hoos u mari si aad u beddesho cabbirka unugga",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Xubin kasta lama gaari karin. Isku day mar kale inta ay u dhow yihiin.",
  "chat.group.you_were_added": "Waxaa lagugu daray {name}.",
  "chat.timer.you_set_1": "Fariimaha baaba'aya waxaad u dejisay 1 maalin",
  "chat.timer.you_set_7": "Fariimaha baaba'aya waxaad u dejisay 7 maalmood",
  "chat.timer.you_set_30": "Fariimaha baaba'aya waxaad u dejisay 30 maalmood",
  "chat.timer.you_off": "Waxaad damisay fariimaha baaba'aya",
  "chat.timer.you_set_local_1":
    "Fariimaha baaba'aya waxaad u dejisay 1 maalin taleefankan",
  "chat.timer.you_set_local_7":
    "Fariimaha baaba'aya waxaad u dejisay 7 maalmood taleefankan",
  "chat.timer.you_set_local_30":
    "Fariimaha baaba'aya waxaad u dejisay 30 maalmood taleefankan",
  "chat.timer.you_off_local": "Waxaad damisay fariimaha baaba'aya taleefankan",
  "chat.timer.peer_set_1": "{name} ayaa fariimaha baaba'aya u dejiyay 1 maalin",
  "chat.timer.peer_set_7":
    "{name} ayaa fariimaha baaba'aya u dejiyay 7 maalmood",
  "chat.timer.peer_set_30":
    "{name} ayaa fariimaha baaba'aya u dejiyay 30 maalmood",
  "chat.timer.peer_off": "{name} ayaa damiyay fariimaha baaba'aya",
  "chat.timer.sheet_shared":
    "Fariimaha la diro hadda wixii ka dambeeya, labada taleefanba. Mid kastaa wuxuu hoos u tirsadaa laga bilaabo marka laga diro taleefanka diraha, iyo marka ugu horreysa ee lagu akhriyo taleefanka kale. Sawir-shaashadeedka lama joojin karo.",
  "chat.timer.sheet_pending":
    "Waxaa lagu dejiyay taleefankan. Wuxuu gaarayaa {name} marka xigta ee aad isku xirantaan, kadibna wuxuu ku dhaqmayaa labada taleefan.",
  "chat.timer.sheet_bitchat":
    "Taleefankan oo keliya. App-ka {name} ma taageero tirin la wadaago.",
  "chat.timer.sheet_local":
    "Hadda taleefankan oo keliya. Haddii app-ka {name} uu taageero tirin la wadaago, wuu gaarayaa marka xigta ee aad isku xirantaan.",
  "chat.group.invited": "Waxaa lagugu casuumay {name}.",
  "chat.group.invited_you": "Waxay kugu casuumeen {name}",
  "chat.group.decline": "Diid",
  "chat.group.decline_title": "Ma diiddaa casuumaadda {name}?",
  "chat.group.decline_body":
    "{name} kuma jiro xiriiradaada. Iyagana xannib, mar dambena casuumaado ama fariimo kama heli doontid.",
  "chat.group.decline_block": "Diid oo xannib",
  "chat.group.you_were_removed":
    "Waxaa lagaa saaray {name}. Halkan ma akhrin kartid, mana diri kartid fariimo.",
  "chat.group.removed_you": "Waxay kaa saareen {name}",
  "chat.group.add_failed": "Lama dari karin",
  "chat.group.add_failed_body":
    "Waxba isma beddelin. Ama hadda lama gaari karo, ama kooxdu way buuxdaa (64), ama adigu ma aha abuuraheeda.",
  "chat.group.remove_failed": "Lama saari karin",
  "chat.group.remove_failed_body":
    "Waxba isma beddelin. Qofka kooxda abuuray oo keliya ayaa beddeli kara cidda ku jirta.",
  "chat.group.leave_creator_body":
    "Ma ka baxaysaa {name}? Adigaa abuuray kooxdan, abuurahana oo keliya ayaa ku dari kara ama ka saari kara xubnaha, sidaa darteed qofna ma awoodi doono markaad ka baxdo. Taariikhdeeda waa laga saarayaa qalabkan.",
  "chat.group.e2ee":
    "Waa laga sireeyay dhinac ilaa dhinac. Xubnaha oo keliya ayaa akhrin kara fariimaha.",
  "chat.group.cap":
    "Ilaa 64 qof, oo adigu dooratay. Link casuumaad ma jiro, sidaa darteed qofna kuma biiro isagoo mid loo soo gudbiyay.",
  "chat.group.reach":
    "Xubnaha xadka Bluetooth ku jira fariimaha si toos ah ayay u helaan. Inta kale waxay ku helaan internetka marka uu shidan yahay, ama marka ay dib ugu soo laabtaan xadka.",
  "chat.group.members_label": "Xubnaha",
  "chat.group.none_in_range":
    "Qofna xadka kuma jiro. Xubnuhu waa inay u dhow yihiin marka aad abuurayso kooxda.",
  "chat.group.create_title": "Abuur koox",
  "chat.group.name_placeholder": "Magaca kooxda",
  "chat.group.create": "Abuur",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Shabagga deegaanka · Bluetooth oo keliya",
  "chat.scope.mesh_desc":
    "Wuxuu gaaraa qalabka xadka Bluetooth ku jira (qiyaastii 10 ilaa 100 mitir). Internet looma baahna. Ku habboon isku-duwidda deegaanka.",
  "chat.scope.block": "Waddo · ~100m",
  "chat.scope.block_desc":
    "Baaxadda heerka waddo. Fariimaha waxaa lagu gudbiyaa internetka si dadka ka baxsan xadka Bluetooth laakiin u dhow ay uga qayb qaataan.",
  "chat.scope.neighborhood": "Xaafad · ~1km",
  "chat.scope.neighborhood_desc":
    "Baaxadda xaafadda. Xarumaha Nostr ayaa caawiya si dadka aagga oo dhan loo gaaro xitaa iyadoo aan isku xir Bluetooth toos ah jirin.",
  "chat.scope.city": "Magaalo · ~10km",
  "chat.scope.city_desc":
    "Kanaal magaalada oo dhan ah. Wuxuu isticmaalaa xarumaha Nostr ee goobta ku saleysan si uu u gaaro dadka magaalada oo dhan.",
  "chat.scope.province": "Gobol ama dowlad goboleed · ~100km",
  "chat.scope.province_desc":
    "Baaxadda gobolka ama dowlad goboleedka. Waxaa lagu gudbiyaa internetka si loo gaaro gobolka oo dhan, boqollaal kiiloomitir.",
  "chat.scope.country": "Dal ama aag · ~1000km",
  "chat.scope.country_desc":
    "Baaxadda dalka oo dhan. Isticmaale kasta oo Airhop ama bitchat ah oo aagga jooga wuu ku biiri karaa, wuuna akhrin karaa fariimaha.",
  "chat.transport.bluetooth": "Bluetooth oo keliya",
  "chat.transport.both": "Bluetooth + Internet",
  "chat.transport.internet": "Internet oo keliya",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Amarka /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Dir hab-siin diiran",
  "chat.cmd.slap_hint": "Ku dhufo kalluun weyn",
  "chat.cmd.emote_needs_target": "Sheeg cidda, sida /{command} @magac",
  "chat.status.sending": "Waa la dirayaa…",
  "chat.status.undo_send": "Ka noqo dirista",
  "chat.status.undo": "Ka noqo",
  "chat.status.sent": "La diray",
  "chat.status.received": "La helay",
  "chat.status.failed": "Ma guulaysan",
  "chat.status.canceled": "La joojiyay",
  "chat.status.waiting": "Sugaya",
  "chat.status.sending_short": "Waa la dirayaa",
  "chat.status.receiving": "Waa la helayaa",
  "chat.thread.not_available": "Halkan lama heli karo",
  "chat.thread.relay_no_media":
    "Qalab gudbiye wuxuu sidaa fariimaha, laakiin ma furo lifaaqyo ama fariimo cod ah.",
  "chat.thread.private_channel": "Kanaal gaar ah",
  "chat.thread.location_channel": "Kanaal deegaan",
  "chat.thread.public_channel": "Kanaal guud",
  "chat.thread.notices": "Baaqyada kanaalkan",
  "chat.thread.invite": "Casuun qof kanaalkan",
  "chat.thread.location_off":
    "Goobta oo dansan · dadka u dhow oo keliya ayaa la gaarayaa",
  "chat.thread.not_in_range": "Uma dhowa. Waxaa lagu gaarsiinayaa internetka.",
  "chat.thread.not_nearby":
    "Uma dhowa. Waa la gaarsiin doonaa marka ay dib xadka ugu soo laabtaan ama khadka ku soo galaan.",
  "chat.thread.no_keys":
    "Si aad fariin ugu dirto, waxaad u baahan tahay inaad ku jirto xadka Bluetooth, ama aad akhrido koodhkooda.",
  "chat.geo.card_received":
    "{name} ayaa la wadaagay xiriirkooda. Kaaga u celi si aad u sii hadashaan marka midkiin guuro.",
  "chat.geo.exchange_complete":
    "Xiriirada waa la is-dhaafsaday. Hadda meel kasta waad isku gaari kartaan.",
  "chat.geo.keep_person": "Hay qofkan",
  "chat.geo.keep_person_desc":
    "La wadaag xiriirkaaga si aad u sii hadashaan marka midkiin guuro. Waxay ogaan doonaan aqoonsigaaga joogtada ah.",
  "chat.geo.card_sent": "La wadaagay · waxaa la sugayaa kooda",
  "chat.thread.left_cell":
    "Waad ka baxday aaggan, sidaa darteed halkan kuguma gaari karaan. Is-dhaafsada xiriirada si aad meel kasta u sii hadashaan.",
  "chat.thread.no_route":
    "Hadda lama gaari karo. Fariinta waa la diri doonaa marka waddo la helo.",
  "chat.thread.empty": "Weli fariimo ma jiraan",
  "chat.thread.empty_desc": "Bilow wadahadal la sireeyay.",
  "chat.thread.jump_latest": "U bood fariinta ugu dambaysay",
  "chat.thread.nostr_key": "Furaha guud ee Nostr",
  "chat.thread.in_range": "Xadka gudihiisa",
  "chat.thread.message": "Fariin",
  "chat.thread.message_placeholder": "Fariin…",
  "chat.thread.length_full": "Fariintu way buuxdaa",
  "chat.thread.waiting_for": "Sugaya in {name} soo noqdo · {percent}",
  "chat.transfer.progress": "{done} ka mid ah {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} ayaa haray",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "qof",
  "chat.thread.cancel_transfer": "Jooji {name}",
  "chat.thread.hide_transfer": "Qari horumarka",
  "chat.thread.hide_transfer_hint": "Faylku weli wuu imanayaa",
  "chat.thread.bridged": "buundo",
  "chat.thread.invite_body":
    "Iigu soo biir {channel} ee Airhop — fariimo shabag oo gaar ah, internet la'aanna shaqeeya.",
  "chat.thread.view_info": "Eeg faahfaahinta {name}",
  "chat.board.urgent_one": "Baaq degdeg ah oo ka yimid {author} · {content}",
  "chat.board.urgent_one_anon": "Baaq degdeg ah · {content}",
  "chat.thread.say_something": "Wax ku qor {channel}.",
  "chat.thread.unconfirmed_since":
    "Lama hubin wax la gaarsiiyay tan iyo {date}",
  "chat.thread.no_reach": "Qof u dhow ma jiro · weli qofna ma helin tan",
  "chat.thread.channel_needs_internet":
    "Internetka oo dansan · kanaalkan wuxuu gaaraa dadka xadka Bluetooth ku jira oo keliya",
  "chat.thread.cell_needs_internet":
    "Internetka oo dansan · unuggan waxaa lagu gaari karaa internetka oo keliya",
  "chat.thread.geo_dm_needs_internet":
    "Internetka oo dansan · wadahadalkan waxaa sida internetka oo keliya",
  "chat.thread.via_gateway":
    "Internetka oo dansan · qalab u dhow ayaa tan internetka kuugu gudbinaya",
  "chat.thread.group_queued":
    "Weli qofna oo kooxdan ka mid ah uma dhowa. Wuu gaari doonaa marka ay u dhow yihiin.",
  "chat.thread.no_group_key":
    "Hadda kuma jirtid kooxdan, sidaa darteed tan lama diri karo",
  "chat.thread.no_reach_offline":
    "Internetka oo dansan, qofna uma dhowa · weli qofna ma helin tan",
  "chat.thread.mention": "Xus {name}",
  "chat.thread.someone_talking": "{hold}. {name} ayaa hadlaya.",
  "chat.thread.attach_note":
    "Muuqaallada iyo faylasha waxaa la diraa xadka Bluetooth gudihiisa oo keliya. Sawirada iyo fariimaha codka ah waxay sidoo kale gaaraan xiriirada internetka inta aad khadka ku jirto.",
  "chat.thread.media_securing":
    "Marka hore waxaa la dejinayaa sireynta adiga iyo iyaga. Isku day mar kale wax yar kadib.",
  "chat.thread.media_unsupported":
    "App-koodu ma heli karo sawiro ama fariimo cod ah oo la sireeyay, sidaa darteed tan lama dirin.",
  "chat.thread.media_tor":
    "Sawirada iyo fariimaha codka ah ma mari karaan internetka inta Tor shidan yahay.",
  "chat.thread.message_peer": "{name} fariin u dir",
  "chat.thread.send": "Dir fariinta",
  "chat.thread.group": "Koox",
  "chat.bridge.nearby_only":
    "U dhow oo keliya: fariintan ka ilaali buundada shabagga",
  "chat.bridge.nearby_label": "U dhow oo keliya · wuxuu ku egyahay Bluetooth",
  "chat.bridge.bridging_label":
    "Buundo ilaa aagagga u dhow · taabo si aad u doorato u dhow oo keliya",
  "chat.screenshot.you_took": "Waxaad qaadday sawir-shaashadeed",
  "chat.screenshot.you_took_private":
    "Waxaad qaadday sawir-shaashadeed · qofna looma sheegin",
  "chat.screenshot.peer_took": "{name} ayaa qaaday sawir-shaashadeed",
  "chat.screenshot.notified_dm":
    "Waxaa {name} loo sheegay inaad sawir-shaashadeed ka qaadday wadahadalkan.",
  "chat.screenshot.notified":
    "Qof kasta oo kanaalkan ku jira waxaa loo sheegay inaad sawir-shaashadeed qaadday.",
  "chat.screenshot.not_notified":
    "Qofna looma sheegin. Kanaalkani waa guud, sidaa darteed ku dhawaaqidda sawir-shaashadeed waxay diiwaangelin lahayd inaad halkan joogtay.",
  "chat.thread.error": "Qalad",
  "chat.thread.go_back": "Dib u noqo",
  "chat.bubble.via_bridge": "buundada shabagga ayay soo martay",
  "chat.bubble.view_profile": "Eeg bogga shakhsiga ee {name}",
  "chat.bubble.forwarded": "La gudbiyay",
  "chat.bubble.attachment": "lifaaq",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint":
    "Laba jeer taabo oo hay si aad u hesho doorashooyin kale",
  "chat.bubble.more_options": "Doorashooyin kale",
  "chat.bubble.open_link": "Fur {link}",
  "chat.bubble.link_confirm_body":
    "Wuxuu ka furmayaa browser-kaaga, Airhop dibaddiisa. Boggu wuxuu arki karaa cinwaankaaga IP.",
  "chat.bubble.link_confirm_open": "Fur",
  "chat.bubble.status_delivered": "La gaarsiiyay",
  "chat.bubble.status_read": "La akhriyay",
  "chat.bubble.failed_retry":
    "Lama diri karin. Taabo si aad mar kale isugu daydo.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Faahfaahinta fariinta",
  "chat.info.delivered_to": "Waxaa loo gaarsiiyay {name}",
  "chat.info.read_by": "Waxaa akhriyay {name}",
  "chat.info.group_reach_desc":
    "Hadda waa la gaari karaa, ma aha caddayn in la gaarsiiyay",
  "chat.info.group_alone": "Xubno kale ma jiraan",
  "chat.info.today_at": "Maanta {time}",
  "chat.info.sending": "Waa la dirayaa…",
  "chat.info.failed": "Lama diri karin",
  "chat.info.courier": "Saaxiib baa sida",
  "chat.info.courier_desc":
    "Waxaa loo dhiibay shabagga si loogu gaarsiiyo hadba sida suurtagalka ah",
  "chat.info.sent": "La diray",
  "chat.info.queued": "Sugaya in la diro",
  "chat.info.queued_desc":
    "Waxaa lagu hayaa taleefankan ilaa ay jirto waddo lagu gaari karo",
  "chat.info.waiting": "Sugaya…",
  "chat.info.reclaimed": "Dib loo qaaday",
  "chat.info.reclaimed_desc":
    "Lacag bixintan dib ayaad ugu qaadatay boorsadaada, sidaa darteed lama gaarsiin doono",
  "chat.action.info": "Faahfaahinta fariinta",
  "chat.action.save_photos": "Ku kaydi sawirada",
  "chat.action.save_copy": "Kaydi nuqul",
  "chat.action.forward": "U gudbi",
  "chat.action.select": "Dooro",
  "chat.select.cancel": "Jooji doorashada",
  "chat.action.reply": "Jawaab",
  "chat.action.react": "Ku falcel {emoji}",
  "chat.reply.replying_to": "Jawaab u ah {name}",
  "chat.reply.cancel": "Jooji jawaabta",
  "chat.reply.a11y": "Jawaab u ah {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Muuji fariinta la soo xigtay",
  "chat.reaction.chip": "Falcelinta {emoji}",
  "chat.preview.reaction": "Lagu falceliyay {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "Waxaa laga wadaagay bitchat. Airhop ma furi karo.",
  "chat.remote_media.tap_load": "Taabo si aad u soo dejiso",
  "chat.remote_media.loading": "Waa la soo dejinayaa…",
  "chat.remote_media.failed":
    "Lama soo dejin karin. Taabo si aad mar kale isugu daydo.",
  "chat.remote_media.internet_off": "Internetku waa dansan yahay",
  "chat.remote_media.tor_paused": "Waa la hakiyay inta Tor shidan yahay",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Kamarad",
  "chat.attach.camera_desc": "Qaad sawir ama muuqaal",
  "chat.attach.camera_desc_photo": "Qaad sawir",
  "chat.attach.video": "Duub muuqaal",
  "chat.attach.video_desc": "Duub muuqaal gaaban",
  "chat.attach.library": "Kaydka sawirada",
  "chat.attach.library_desc": "Ka dooro kaydkaaga",
  "chat.attach.document": "Dukumenti",
  "chat.attach.document_desc": "Dir fayl kasta ama PDF",
  "chat.attach.voice": "Fariin cod ah",
  "chat.attach.voice_desc": "Duub oo dir fariin cod ah",
  "chat.attach.ecash": "Dir ecash",
  "chat.attach.ecash_desc": "Ka dir sats Cashu boorsadaada",
  "chat.attach.location": "Goob",
  "chat.attach.location_desc": "Dir halka aad hadda joogto",
  "chat.attach.live": "Bilow toos",
  "chat.attach.live_desc": "Kamaradaada si toos ah ugu baahi dadka u dhow",
  "chat.attach.title": "Ku lifaaq",
  "chat.attach.send_anyway": "Si kastaba u dir",
  "chat.attach.bitchat_unopenable": "Waxaa laga yaabaa inaysan furi karin tan",
  "chat.attach.bitchat_unopenable_body":
    "{name} waxay isticmaalaan bitchat, kaas oo muujiya sawirada iyo fariimaha codka ah, laakiin wax kasta oo kale u muujiya fayl uusan furi karin. Wuu gaari doonaa, kaliya waxaa laga yaabaa inaysan arki karin.",
  "chat.attach.file": "Ku lifaaq fayl",
  "chat.attach.unavailable": "Lifaaqyo halkan lama heli karo",
  "chat.attach.not_sent": "Lifaaqa lama dirin",
  "chat.attach.empty_file":
    "Faylkaas waa madhan yahay, sidaa darteed wax la diro ma jiraan.",
  "chat.attach.read_failed":
    "Wax baa khaldamay markii la akhrinayay faylkaas. Isku day mid kale.",
  "chat.attach.caption": "Ku dar qoraal…",
  "chat.attach.send": "Dir lifaaqa",
  "chat.attach.generic": "Lifaaq",
  "chat.video_prep.preparing": "Muuqaalka waa la diyaarinayaa",
  "chat.video_prep.retrying": "Waa la yareynayaa",
  "chat.video_prep.waiting": "Waxaa la sugayaa diyaarinta muuqaalka",
  "chat.video_prep.cancel": "Jooji diyaarinta muuqaalkan",
  "chat.video_prep.too_large":
    "Muuqaalkan lama yarayn karin ilaa uu noqdo mid la diri karo.",
  "chat.video_prep.unreadable":
    "Muuqaalkan lama furi karin. Isku day mid kale.",
  "chat.video_prep.failed":
    "Wax baa khaldamay markii la diyaarinayay muuqaalkaas. Isku day mar kale.",
  "chat.video_prep.interrupted":
    "Waxaad ka baxday Airhop intaan muuqaalku diyaar noqon. Isku day inaad mar kale dirto.",
  "chat.trim.play": "Daar horudhaca",
  "chat.trim.pause": "Hakii horudhaca",
  "chat.trim.start": "Bilowga gabalka",
  "chat.trim.end": "Dhammaadka gabalka",
  "chat.media.view_full": "Ku eeg sawirka shaashad buuxda",
  "chat.media.gone_photo": "Sawirku kuma jiro qalabkan",
  "chat.media.gone_video": "Muuqaalku kuma jiro qalabkan",
  "chat.media.gone_voice": "Fariinta codku kuma jirto qalabkan",
  "chat.media.gone_file": "Faylku kuma jiro qalabkan",
  "chat.media.gone_note":
    "Waa laga nadiifiyay taleefankan, ama lagama soo wareejin kii hore",
  "chat.media.ask_resend": "Mar kale weydii",
  "chat.media.resend_draft":
    "Ma mar kale ii soo diri kartaa {kind} aad hore u soo dirtay?",
  "chat.media.kind_photo": "sawir",
  "chat.media.kind_video": "muuqaal",
  "chat.media.kind_voice": "fariin cod ah",
  "chat.media.kind_file": "fayl",
  "chat.media.pause_voice": "Hakii fariinta codka",
  "chat.media.play_voice": "Daar fariinta codka",
  "chat.media.pause_video": "Hakii muuqaalka",
  "chat.media.play_video": "Daar muuqaalka",
  "chat.media.voice_back": "Dib u celi 5 ilbiriqsi",
  "chat.media.voice_forward": "Hor u mari 5 ilbiriqsi",
  "chat.media.image": "Sawir",
  "chat.media.tap_load_photo": "Taabo si aad u soo dejiso sawirka",
  "chat.media.tap_load_voice": "Taabo si aad u soo dejiso fariinta codka",
  "chat.media.open_document": "Fur {name}",
  "chat.media.document": "dukumenti",
  "chat.media.tap_load_video": "Taabo si aad u soo dejiso muuqaalka",
  "chat.media.video": "Muuqaal",
  "chat.media.photo": "Sawir",
  "chat.media.close_photo": "Xir sawirka",
  "chat.media.save_photo": "Ku kaydi sawirka sawiradaada",
  "chat.media.share_photo": "La wadaag sawirka",
  "chat.media.saved_videos": "Waxaa lagu kaydiyay muuqaalladaada",
  "chat.media.saved_photos": "Waxaa lagu kaydiyay sawiradaada",
  "chat.media.not_saved": "Lama kaydin",
  "chat.media.cant_open": "Faylka lama furi karo",
  "chat.media.no_app":
    "Qalabkan ma laha app furi kara ama la wadaagi kara faylkan.",
  "chat.media.open_failed":
    "Faylka lama furi karin. Waxaa laga yaabaa in laga nadiifiyay kaydka ku meel gaarka ah.",
  "media.blocked.nostr_only":
    "Qofkan waxaad ku taqaannaa xarun Nostr oo keliya. Qoraal oo keliya ayaa la heli karaa. Sawirada, faylasha iyo fariimaha codka ah waxay u baahan yihiin Bluetooth.",
  "media.blocked.private_channel":
    "Lifaaq la baahiyay waa la saxiixaa laakiin lama sireeyo, sidaa darteed in mid loo diro kanaal gaar ah wuxuu u gudbin lahaa si furan, inkastoo qoraalka halkan uu sii ahaanayo mid la sireeyay.",
  "media.blocked.private_group":
    "Lifaaq la baahiyay waa la saxiixaa laakiin lama sireeyo, sidaa darteed in mid loo diro koox gaar ah wuxuu u gudbin lahaa si furan, inkastoo qoraalka halkan uu sii ahaanayo mid la sireeyay.",
  "media.blocked.group_voice":
    "Codka tooska ahi wuxuu gaaraa xubnaha kooxda ee xadka Bluetooth ku jira. Hadda qofna kooxdan xadka kuma jiro. Fariin cod ah oo kooxda loo diro waxay u baahan tahay internetka.",
  "media.blocked.group_voice_tor":
    "Codka tooska ahi wuxuu gaaraa xubnaha kooxda ee xadka Bluetooth ku jira. Hadda qofna kooxdan xadka kuma jiro. Fariin cod ah ma mari karto internetka inta Tor shidan yahay.",
  "media.blocked.group_voice_off":
    "Ka hadlidda kooxda waxay isticmaashaa cod toos ah, kaas oo dansan. Ka shid Dejinta si aad u gaarto xubnaha xadka Bluetooth ku jira.",
  "media.blocked.location_channel":
    "Kanaal deegaan wuxuu dadka ku gaaraa internetka, sawirada, faylasha iyo fariimaha codka ahna waxay maraan Bluetooth, sidaa darteed marnaba ma gaari doonaan.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Goob la wadaagay",
  "chat.location.received_summary": "Waxay la wadaageen goobtooda",
  "chat.location.title": "Goob",
  "chat.location.away": "{distance} dhinaca {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Ku fur khariidadda",
  "chat.location.no_forward": "Goobaha lama gudbiyo",
  "chat.location.no_forward_body":
    "Goobta waxaa loo diraa hal qof. Taada la wadaag haddii aad rabto in qof kale helo.",
  "chat.location.no_fix": "Oggolow goobta si aad u aragto inta ay u jirto",
  "chat.location.send_title": "Dir goobtaada",
  "chat.location.send_body":
    "{name} waxay arki doonaan hal bar: halka aad hadda joogto. Ma sii cusboonaanayso.",
  "chat.location.send": "Dir goobta",
  "chat.location.finding": "Goobtaada waa la raadinayaa…",
  "chat.location.no_location": "Goobtaada lama heli karin",
  "chat.location.no_location_body":
    "Oggolow gelitaanka goobta oo hubi in adeegyada goobtu shidan yihiin, kadibna isku day mar kale.",
  "chat.location.not_delivered": "Goobtaada lama diri karin",
  "chat.location.not_delivered_body":
    "Goobtu waxay mudan tahay in la diro inta ay cusub tahay oo keliya, sidaa darteed looma kaydiyo goor dambe. Isku day mar kale marka {name} la gaari karo.",
  "chat.location.direction.n": "waqooyi",
  "chat.location.direction.ne": "waqooyi-bari",
  "chat.location.direction.e": "bari",
  "chat.location.direction.se": "koonfur-bari",
  "chat.location.direction.s": "koonfur",
  "chat.location.direction.sw": "koonfur-galbeed",
  "chat.location.direction.w": "galbeed",
  "chat.location.direction.nw": "waqooyi-galbeed",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Dawan la garaacay",
  "chat.ring.received_summary": "Dawan kuu garaacay",
  "chat.ring.alert.title": "{sender} ayaa dawan kuu garaacaya",
  "chat.ring.alert.body": "Eeg fariimahaaga",
  "chat.ring.alert.open": "Fur",
  "chat.ring.alert.snooze": "Dib u dhig 1 saac",
  "chat.ring.sent_snoozed": "Dawan la garaacay · dib loo dhigay",
  "chat.ring.sent_too_soon": "Dawan la garaacay · waa goor hore",
  "chat.ring.sent_not_allowed": "Dawan la garaacay · lama oggola",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Fariimo cod ah halkan lama heli karo",
  "chat.voice.hold_live": "Hay si aad toos u hadasho",
  "chat.voice.hold_record": "Hay si aad u duubto fariin cod ah",
  "chat.voice.cancel_recording": "Jooji duubista",
  "chat.voice.slide_cancel": "Jiid si aad u joojiso",
  "chat.voice.release_cancel": "Sii daa si aad u joojiso",
  "chat.voice.a11y_toggle":
    "Laba jeer taabo si aad u bilowdo ama u joojiso hadalka.",
  "chat.voice.limit_reached":
    "Xadka laba daqiiqo waa la gaaray, sii daa si aad u dirto",
  "chat.voice.limit_sent":
    "Xadka laba daqiiqo waa la gaaray, fariintii waa la diray",
  "chat.voice.stop_send": "Jooji duubista oo dir",
  "chat.voice.not_recorded": "Fariinta codka lama duubin",
  "chat.video_note.hold": "Hay si aad u duubto fariin muuqaal ah",
  "chat.video_note.a11y_toggle":
    "Laba jeer taabo si aad u bilowdo ama u joojiso duubista.",
  "chat.video_note.not_recorded": "Fariinta muuqaalka lama duubin",
  "chat.video_note.limit_sent":
    "Waqtigii waa dhammaaday, fariinta muuqaalka waa la diray",
  "chat.video_note.a11y":
    "Fariin muuqaal ah, laba jeer taabo si aad codka u maqasho",
  "chat.video_note.sound_on": "Shid codka",
  "chat.video_note.sound_off": "Dami codka",
  "chat.live_video.preview": "Muuqaal toos ah",
  "chat.live_video.badge": "Toos",
  "chat.live_video.reconnecting": "Mar kale ayaa la isku xirayaa…",
  "chat.live_video.a11y":
    "{name} ayaa toos u baahinaya. Laba jeer taabo si aad u daawato.",
  "chat.live_video.live_from": "{name} ayaa toos u baahinaya",
  "chat.live_video.sound": "Cod",
  "chat.live_video.ended": "Baahintii way dhammaatay",
  "chat.live_video.title": "Muuqaal toos ah",
  "chat.live_video.go_live": "Bilow toos",
  "chat.live_video.end": "Dhammee",
  "chat.live_video.ending": "Waa la dhammaynayaa…",
  "chat.live_video.end_title": "Ma dhammaynaysaa muuqaalka tooska ah?",
  "chat.live_video.end_body":
    "Dhammayntu waxay duubista ku haysaa wadahadalkan. Tuuriddu waxay u sheegaysaa qof kasta oo daawanaya inuu iska tuuro.",
  "chat.live_video.discard": "Tuur",
  "chat.live_video.keep": "Sii wad baahinta",
  "chat.live_video.audience_room":
    "Qof kasta oo xadka Bluetooth ku jira wuu daawan karaa.",
  "chat.live_video.audience_dm": "{name} oo keliya ayaa daawan kara.",
  "chat.live_video.nobody": "Hadda qofna xadka kuma jiro oo daawan kara.",
  "chat.live_video.signal_good": "Wuu la socdaa",
  "chat.live_video.signal_weak": "Wuu ka dambeeyaa",
  "chat.live_video.signal_poor":
    "Aad buu ugu gaabis yahay muuqaal, cod oo keliya ayaa la dirayaa",
  "chat.live_video.mic": "Makarafoon",
  "chat.live_video.no_sound": "Cod ma jiro",
  "chat.live_video.flip": "Beddel kamaradda",
  "chat.live_video.camera_lost":
    "Kamaraddu way istaagtay, sidaa darteed baahintii way dhammaatay",
  "chat.live_video.failed": "Baahin toos ah lama bilaabi karin",
  "chat.live_video.kept_here":
    "Aad buu u dheer yahay in fayl ahaan loo diro. Qof kasta oo daawaday wuxuu hayaa nuqul u gaar ah.",
  "chat.voice.lift_lock":
    "Kor u jiid si aad u duubto adigoon gacmaha isticmaalin",
  "chat.voice.live_speaking": "{name} ayaa hadlaya",
  "chat.voice.live_ended": "Dhammaatay",
  "chat.voice.live_stopped": "Codkii tooska ahaa wuu dhammaaday",
  "voice.unavailable": "Cod toos ah lama heli karo",
  "voice.recording_stopped": "Duubistii waa la joojiyay",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Oggolaanshaha kamaradda",
  "chat.perm.camera_purpose": "sawir u qaaddo oo aad dirto",
  "chat.perm.photo_label": "Oggolaanshaha sawirada",
  "chat.perm.photo_purpose": "sawir ama muuqaal u doorato oo aad dirto",
  "chat.perm.photo_save_purpose": "tan ugu kaydiso sawiradaada",
  "chat.perm.mic_label": "Oggolaanshaha makarafoonka",
  "chat.perm.mic_live_purpose": "dadka u dhow ula hadasho",
  "chat.perm.mic_note_purpose": "fariin cod ah u duubto",
  "chat.perm.video_note_purpose": "fariin muuqaal ah u duubto",
  "chat.perm.live_video_purpose": "toos u baahiso",
  "chat.perm.recording_stopped": "Duubistii waa la joojiyay",
  "chat.perm.record_failed":
    "Duubista lama bilaabi karin. Hubi oggolaanshaha makarafoonka.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "La qaaday",
  "chat.ecash.reclaimed": "Dib loo qaaday",
  "chat.ecash.locked": "Qof kale ayaa loo xiray",
  "chat.ecash.claiming": "Waa la qaadayaa…",
  "chat.ecash.claim": "Qaado",
  "chat.ecash.claim_amount": "Qaado {amount} {unit}",
  "chat.ecash.already_claimed": "Horay ayaa loo qaaday",
  "chat.ecash.already_claimed_body":
    "Wax kasta oo token-kan ku jira horay ayay boorsadaada ugu jireen, sidaa darteed waxba laguma darin.",

  // ---- Chats: channel info ----
  "chat.info.about": "Ku saabsan",
  "chat.info.group_desc":
    "Koox gaar ah. Xubnaheeda oo keliya ayaa akhrin kara, Bluetooth ama internetka.",
  "chat.info.teleported_desc":
    "Kanaal deegaan oo guud oo loogu talagalay unuggan geohash. Qof kasta oo unugga ku jira, Airhop ama bitchat, wuxuu ku wadaagaa internetka. Adigu meel fog ayaad ka joogtaa, jir ahaan halkan ma joogtid.",
  "chat.info.custom_desc":
    "Kanaal la abuuray. Qof kasta oo magaca yaqaan wuu ku biiri karaa qalab kasta oo Airhop ama bitchat ah.",
  "chat.info.private_e2ee": "Gaar ah · laga sireeyay dhinac ilaa dhinac",
  "chat.info.public_plain": "Guud · aan la sireyn",
  "chat.info.teleport_privacy":
    "Meel aad u tagtay adigoo meel fog jooga. Wuxuu gaaraa qof kasta oo unuggan ku jira internetka, qofna xadka Bluetooth kuma gaaro.",
  "chat.info.location_off_privacy":
    "Goobtu waa dansan tahay, sidaa darteed kanaalkani wuxuu qalabka u dhow ku gaaraa Bluetooth oo keliya. Shid goobta si uu internetka ugu gaaro unugga aaggiisa.",
  "chat.info.invite_privacy":
    "Dadka aad ku casuunto linkiga oo keliya ayaa akhrin kara. Wuu ka qarsoon yahay dadka kale oo dhan, xitaa dadka u dhow.",
  "chat.info.public_privacy":
    "Qof kasta oo ku biira wuu akhrin karaa fariin kasta. Wadahadal gaar ah, isticmaal fariin toos ah; fariimaha tooska ah waa laga sireeyay dhinac ilaa dhinac.",
  "chat.info.remove_member": "Ka saar xubinta",
  "chat.info.remove_member_body":
    "Ma ka saartaa {name} kooxda? Furaha kooxda waa la beddelayaa si aysan u akhrin karin fariimaha cusub.",
  "chat.info.message_member": "{name} fariin u dir",
  "chat.info.remove_member_a11y": "Ka saar {name}",
  "chat.info.no_addable":
    "Ma jiro qof la gaari karo oo lagu dari karo. Xubnuhu waa inay u dhow yihiin.",
  "chat.info.teleported_tag": "{level}  ·  meel fog",
  "chat.info.active": "Firfircoon",
  "chat.info.members": "Xubnaha",
  "chat.info.bookmark": "Kaydi meeshan",
  "chat.info.remove_bookmark": "Ka saar meelaha la kaydiyay",
  "chat.info.default_notice":
    "Kanaalada caadiga ah lagama bixi karo. Waxay qayb ka yihiin hab-maamuuska shabagga Airhop.",
  "chat.info.custom_channel": "Kanaal la abuuray",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Koobiyee geohash-ka",
  "chat.info.relays": "Xarumaha Nostr",
  "chat.info.show_relays": "Muuji xarumaha Nostr ee sida kanaalkan",
  "chat.info.relay_custom": "aad dooratay",
  "chat.info.relays_none": "Midna. Unuggan hadda waa Bluetooth oo keliya.",
  "chat.info.search_members": "Raadi xubnaha",
  "chat.info.search_members_placeholder": "Raadi xubnaha…",
  "chat.info.teleported": "Meel fog",
  "chat.info.creator": "Abuuraha",
  "chat.info.no_matches": "Wax u dhigma ma jiraan",
  "chat.info.no_one_here": "Weli qofna halkan ma joogo",
  "chat.info.add_members": "Ku dar xubno",
  "chat.info.add_selected": "Ku dar xubnaha la doortay",
  "chat.info.add": "Ku dar",
  "chat.info.leave_group": "Ka bax kooxda",
  "chat.info.leave_channel": "Ka bax kanaalka",
  "chat.info.leave": "Ka bax",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Wadahadal tan iyo {date}",
  "chat.contact.verified_since": "La xaqiijiyay tan iyo {date}",
  "chat.contact.anonymous": "Magac la'aan",
  "chat.contact.anonymous_desc":
    "Magac ku meel gaar ah oo geohash, aan lahayn aqoonsi joogto ah oo la xaqiijiyo",
  "chat.contact.verified": "La xaqiijiyay",
  "chat.contact.verified_desc": "Waxaad akhriday koodhkooda QR",
  "chat.contact.verified_desc_compared": "Waxaad isbarbar dhigteen koodhadh",
  "chat.contact.not_verified": "Lama xaqiijin",
  "chat.contact.not_verified_desc":
    "Kamaradda ku akhri koodhkooda, ama isbarbar dhiga mid inta aad wicitaan ku jirtaan, si aad u hubiso inay run ahaantii iyaga yihiin",
  "chat.contact.e2ee": "Laga sireeyay dhinac ilaa dhinac",
  "chat.contact.e2ee_nostr":
    "Waxaa lagu duubay NIP-17, sidaa darteed xarumaha Nostr ma akhrin karaan",
  "chat.contact.e2ee_mesh":
    "Noise XX, iyo Double Ratchet inta u dhexeysa qalabka Airhop",
  "chat.contact.copy_nostr": "Koobiyee furaha guud ee Nostr",
  "chat.contact.nostr_key": "Furaha guud ee Nostr",
  "chat.contact.cell_key_note":
    "Furahan wuxuu ka tirsan yahay aagga aad ku kulanteen. Wuu isbeddelaa haddii midkiin guuro, wadahadalkuna wuu la joogsadaa. Is-dhaafsada xiriirada si aad meel kasta u sii hadashaan.",
  "chat.contact.peer_name": "Magaca qofka",
  "chat.contact.peer_id": "Peer ID",
  "chat.contact.rename": "Beddel magaca",
  "chat.contact.rename_needs_contact":
    "Waxaad magac u bixin kartaa dadka aad furayaashooda haysato. Marka hore is-dhaafsada xiriirada, kadibna tani waxay noqonaysaa magac adiga oo keliya arkayso.",
  "chat.contact.rename_needs_keys":
    "Weli furayaal looma hayo xiriirkan. Fariin u dir, ama akhri koodhkooda, waxaadna siin kartaa magac adiga oo keliya arkayso.",
  "chat.contact.renamed_by_you": "Magaca aad adigu u bixisay",
  "chat.contact.copy_peer_id": "Koobiyee Peer ID-ga",
  "chat.contact.verify": "Xaqiiji xiriirka",
  "chat.contact.allow_ring": "Oggolow digniinaha dawanka",
  "chat.contact.allow_ring_desc":
    "U oggolow inay taleefankaaga dawan ku garaacaan si ay dareenkaaga u helaan, xitaa haddii wadahadalkan la aamusiyay. Qaabka aamusnaanta iyo “Ha i dhibin” weli way dhaqan galayaan.",
  "chat.contact.allow_ring_needs_keys":
    "Weli furayaal looma hayo xiriirkan. Fariin u dir, ama akhri koodhkooda, si aad ugu oggolaato inay dawan kuu garaacaan.",
  "chat.contact.allow_ring_master_off":
    "Qofna dawan kuuma garaaci karo ilaa aad ka shido {setting} Dejinta.",
  "chat.contact.ring_action": "Dawan garaac",
  "chat.contact.ringing": "Waa la garaacayaa…",
  "chat.contact.ring_hint_nearby":
    "Dawanku wuxuu shaqeeyaa oo keliya inta ay u dhow yihiin",
  "chat.contact.ring_hint_not_allowed": "Kuuma oggolaan inaad dawan u garaacdo",
  "chat.contact.ring_hint_snoozed": "Hadda dawanka way dib u dhigeen",
  "chat.contact.ring_hint_too_soon": "Dawan ayaa loo garaacay wax yar ka hor",
  "chat.contact.ring_hint_again_in": "Mar kale garaac {time} kadib",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Baaqyo",
  "chat.notices.post_area": "Soo dhig baaq aaggan",
  "chat.notices.post_mesh": "Soo dhig baaq shabagga",
  "chat.notices.mark_urgent": "U calaamadee degdeg",
  "chat.notices.post": "Soo dhig baaqa",
  "chat.notices.post_short": "Soo dhig",
  "chat.notices.delete": "Tirtir baaqa",
  "chat.notices.delete_title": "Baaqan ma tirtirtaa?",
  "chat.notices.delete_body":
    "Qof kasta oo haysta waxaa laga codsanayaa inuu tirtiro. Tan lagama noqon karo.",
  "chat.notices.permanent": "Joogto",
  "chat.notices.fades_soon": "dhawaan wuu libdhayaa",
  "chat.notices.1_hour": "1 saac",
  "chat.notices.6_hours": "6 saacadood",
  "chat.notices.24_hours": "24 saacadood",
  "chat.notices.7_days": "7 maalmood",
  "chat.notices.fading": "wuu libdhayaa",
  "chat.notices.scope_geo": "Deegaan",
  "chat.notices.scope_mesh": "Shabag",
  "chat.notices.urgent_short": "Degdeg",
  "chat.notices.permanent_warning":
    "Marnaba ma libdho. Waa guud oo ku xiran aaggan, dibna uma celin kartid.",
  "chat.notices.none":
    "Weli baaq ma jiro. Mid soo dhig si uu halkan ugu sii jiro kuwa kale.",

  // ---- Chats: search results ----
  "chat.search.photos": "Sawiro",
  "chat.search.videos": "Muuqaallo",
  "chat.search.audio": "Cod",
  "chat.search.documents": "Dukumentiyo",
  "chat.search.links": "Linkiyo",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Ku shaandhee {filter}",
  "chat.search.no_photos": "Weli sawiro ma jiraan",
  "chat.search.no_videos": "Weli muuqaallo ma jiraan",
  "chat.search.no_audio": "Weli cod ma jiro",
  "chat.search.no_documents": "Weli dukumentiyo ma jiraan",
  "chat.search.no_links": "Weli linkiyo ma jiraan",
  "chat.search.no_ecash": "Weli ecash ma jiro",
  "chat.search.no_photos_matching": "Ma jiraan sawiro u dhigma “{query}”",
  "chat.search.no_videos_matching": "Ma jiraan muuqaallo u dhigma “{query}”",
  "chat.search.no_audio_matching": "Ma jiro cod u dhigma “{query}”",
  "chat.search.no_documents_matching":
    "Ma jiraan dukumentiyo u dhigma “{query}”",
  "chat.search.no_links_matching": "Ma jiraan linkiyo u dhigma “{query}”",
  "chat.search.no_ecash_matching": "Ma jiro ecash u dhigma “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} oo ka yimid {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} aad dirtay",
  "chat.search.section_chats": "Wadahadallo",
  "chat.search.section_messages": "Fariimo",
  "chat.search.section_notices": "Baaqyo",
  "chat.search.hint":
    "Raadi fariimo iyo wadahadallo, ama kor ka dooro shaandhayn.",
  "chat.search.no_results": "Natiijo looma helin “{query}”",
  "chat.search.open_chat": "Fur {name}",
  "chat.search.message_a11y": "{chat}, fariin ka timid {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, fariintaada: {snippet}",
  "chat.search.notice_a11y":
    "Baaq ku jira {chat} oo ka yimid {author}: {snippet}",
  "chat.search.urgent": "Degdeg ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Dhammaan u calaamadee la akhriyay",
  "chat.notif.clear_list": "Nadiifi liiska",
  "chat.notif.title": "Ogeysiisyo",
  "chat.notif.clear_short": "Nadiifi",
  "chat.notif.close": "Xir ogeysiisyada",
  "chat.notif.none": "Weli ogeysiis ma jiro",
  "chat.notif.none_desc":
    "Fariimaha, xusidda iyo baaqyada kanaaladaada iyo wadahadalladaada halkan ayay ka muuqdaan.",
  "chat.notif.new": "Cusub",
  "chat.notif.notice_in": "baaq ku jira {channel}",
  "chat.notif.in_room": "gudaha {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "U gudbi…",
  "chat.forward.to": "U gudbi {name}",
  "chat.forward.cant_send_here": "Halkan looma gudbin karo",
  "chat.forward.cant_send_to": "Looma gudbin karo {name}",
  "chat.forward.too_long_for_dm":
    "Aad buu ugu dheer yahay fariin toos ah. Taa beddelkeeda u gudbi kanaal ama koox.",
  "chat.forward.too_long_for_public":
    "Aad buu ugu dheer yahay qol guud, halkaas oo loo qarin lahaa sidii spam. Taa beddelkeeda u gudbi koox.",
  "chat.forward.channels": "Kanaalo",
  "chat.forward.groups": "Kooxo",
  "chat.forward.locations": "Deegaanno",
  "chat.forward.dms": "Fariimo toos ah",
  "chat.forward.none": "Weli wadahadallo kale ma jiraan",
  "chat.forward.app_row": "Lama gudbiyo",
  "chat.forward.app_row_body":
    "Sadarkan wuxuu ka yimid Airhop, ma aha qof, sidaa darteed wax la gudbiyo ma jiraan.",
  "chat.forward.has_ecash":
    "Tani waxay haysaa ecash, qofkii ugu horreeya ee qaadaana lacagta ayuu yeelanayaa, sidaa darteed lama gudbiyo.",
  "chat.forward.public_title": "Ma u gudbisaa {name}?",
  "chat.forward.public_mesh_body":
    "Qof kasta oo u dhow wuu ku akhrin karaa halkaas, dibna looma soo celin karo.",
  "chat.forward.public_geo_body":
    "Qof kasta oo aaggan jooga wuu ku akhrin karaa halkaas, xitaa xarumaha Nostr ee guud, dibna looma soo celin karo.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Shabagga waa la bilaabayaa…",
  "mesh.banner.no_bluetooth": "Qalabkan Bluetooth ma laha · internet oo keliya",
  "mesh.banner.bluetooth_off": "Bluetooth oo dansan · shabagga lama heli karo",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth oo dansan · shabaggu wuxuu ku shaqeeyaa Wi-Fi",
  "mesh.banner.permission_needed":
    "Oggolaanshaha Bluetooth ayaa loo baahan yahay",
  "mesh.banner.blocked": "Bluetooth waa la diiday · ka oggolow Dejinta",
  "mesh.banner.advertising_unsupported":
    "Taleefankani wuu arki karaa kuwa kale, laakiin isaga lama heli karo",
  "mesh.banner.paused": "Shabagga waa la hakiyay · waad maqan tahay",
  "mesh.banner.location_off":
    "Goobta oo dansan · kanaalada deegaanka waxay gaaraan meelaha u dhow oo keliya",
  "mesh.banner.battery_saver": "Kaydiyaha batariga · raadin dhif ah",
  "mesh.banner.wipe_incomplete":
    "Masaxiddu ma dhammaan · xog qaar ayaa hari karta, dib u furiddu mar kale ayay isku dayaysaa",
  "mesh.banner.identity_elsewhere":
    "Aqoonsigaagu wuxuu ku jiraa taleefan kale sidoo kale · masax kan aadan isticmaalin",
  "mesh.banner.wifi_off":
    "Wi-Fi oo dansan · faylasha waaweyn si gaabis ah ayay u baxaan",
  "mesh.banner.clock_skew":
    "Saacadda taleefankani waa khaldan tahay · taariikhda iyo waqtiga u dhig si toos ah",
  "mesh.banner.internet_off": "Internetka oo dansan · Bluetooth oo keliya",
  "mesh.banner.relaying": "Qof u dhow ma jiro · waxaa la marinayaa Nostr",
  "mesh.banner.tor": "Tor oo shidan · isku socodka internetka wuxuu maraa Tor",
  "mesh.banner.tor_starting": "Tor waa la bilaabayaa · waa la isku xirayaa",
  "mesh.banner.tor_blocked":
    "Tor lama isku xiri karin · shabaggu weli wuu shaqeeyaa",
  "mesh.banner.gateway":
    "Iridda internetka oo shidan · waxaa la gudbinayaa dadka u dhow",
  "mesh.banner.bridge":
    "Buundada shabagga oo shidan · wadahadalka guud waa la isku xiray",
  "mesh.banner.background_limits":
    "{brand} wuxuu hakin karaa shabagga marka uu gadaal ka shaqeynayo",
  "mesh.banner.action.turn_on": "Shid",
  "mesh.banner.action.allow": "Oggolow",
  "mesh.banner.action.resume": "Sii wad",
  "mesh.banner.action.fix": "Hagaaji",
  "mesh.banner.hint.resume": "Shabagga mar kale ayuu bilaabaa",
  "mesh.banner.hint.enable_bluetooth":
    "Android ayuu ka codsadaa inuu shido Bluetooth",
  "mesh.banner.hint.app_settings":
    "Wuxuu ku furaa oggolaanshaha Airhop dejinta nidaamka",
  "mesh.banner.hint.battery_settings":
    "Wuxuu furaa dejinta hawlaha gadaasha ee taleefankan",
  "mesh.banner.hint.tor_settings": "Wuxuu furaa dejinta Tor ee Airhop",
  "mesh.banner.hint.enable_location":
    "Wuxuu codsadaa oggolaanshaha goobta, ama wuxuu sharxaa sida looga oggolaado Dejinta",
  "mesh.banner.dismiss": "Iska xir: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Qoraalkan weligiis wuu qariyaa",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Waxaa la raadinayaa dadka u dhow…",
  "mesh.radar.starting": "Shabagga waa la bilaabayaa…",
  "mesh.radar.no_bluetooth": "Qalabkan Bluetooth ma laha",
  "mesh.radar.bluetooth_off": "Bluetooth oo dansan · raadin ma jirto",
  "mesh.radar.permission_needed":
    "Oggolaanshaha Bluetooth ayaa loo baahan yahay",
  "mesh.radar.blocked": "Bluetooth waa la diiday",
  "mesh.radar.hint_rings":
    "Wareegyadu waxay muujiyaan xoogga calaamadda BLE, ma aha masaafada",
  "mesh.radar.hint_checking": "Waxaa la hubinayaa Bluetooth iyo oggolaanshaha",
  "mesh.radar.hint_internet": "Fariimuhu weli internetka ayay maraan",
  "mesh.radar.hint_turn_on": "Shid Bluetooth si aad dadka u dhow u hesho",
  "mesh.radar.hint_allow": "Oggolow Bluetooth si aad dadka u dhow u hesho",
  "mesh.radar.hint_allow_settings":
    "Ka oggolow Bluetooth Dejinta si aad dadka u dhow u hesho",
  "mesh.radar.signal_strong": "Xoog leh",
  "mesh.radar.signal_medium": "Dhexdhexaad",
  "mesh.radar.signal_weak": "Daciif",
  "mesh.radar.you_center": "Adiga, oo ku jira bartamaha shabagga",
  "mesh.radar.sonar_hint":
    "Wuxuu daaraa hirarka sonar-ka. Raadintu horay ayay u socotaa had iyo jeer.",
  "mesh.radar.paused": "Shabagga waa la hakiyay · waad maqan tahay",
  "mesh.radar.ring_hint":
    "Meesha wareeggu wuxuu muujiyaa xoogga calaamadda, ma aha masaafada",
  "mesh.radar.set_online":
    "Xaaladdaada ka dhig “Khadka ku jira” qaybta “Adiga” si aad dadka u dhow u hesho",
  "mesh.radar.peer_in_range": "{name}, xadka gudihiisa",
  "mesh.radar.peer_recent": "{name}, dhawaan la arkay",
  "mesh.radar.relay_in_range": "{name}, qalab gudbiye, xadka gudihiisa",
  "mesh.radar.relay_recent": "{name}, qalab gudbiye, dhawaan la arkay",
  "mesh.radar.peer_hint":
    "Wuxuu furaa doorashooyin aad qofkan ugu diri karto fariin ama lacag",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Qof u dhow ma jiro",
  "mesh.peer.none_desc":
    "Qalabka kale ee Airhop ama bitchat ee xadka Bluetooth ku jira halkan ayay ka muuqdaan.",
  "mesh.peer.id_copied": "Peer ID-ga waa la koobiyeeyay",
  "mesh.peer.copy_id": "Koobiyee Peer ID-ga",
  "mesh.peer.their_name": "Waxay isku magacaabaan {name}",
  "mesh.peer.in_range": "Xadka gudihiisa",
  "mesh.peer.relay": "Qalab gudbiye",
  "mesh.peer.relay_body":
    "Raadiye uu qof u daayay inuu shaqeeyo si uu shabagga u ballaariyo. Wuxuu sidaa fariimo uusan akhrin karin. Halkan ma jiro qof fariin loo diro.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, qalab gudbiye",
  "mesh.peer.send_dm": "Dir fariin toos ah",
  "mesh.peer.message": "Fariin",
  "mesh.peer.send_sats": "Dir ecash",
  "mesh.peer.view_peer_online": "Eeg qofka {name}, khadka ku jira",
  "mesh.peer.view_relay_online":
    "Eeg qofka {name}, khadka ku jira, qalab gudbiye",
  "mesh.peer.last_seen_at": "La arkay {ago}",
  "mesh.peer.direct": "Isku xir toos ah",
  "mesh.peer.check_distance": "Hubi masaafada",
  "mesh.peer.checking": "Waa la hubinayaa",
  "mesh.peer.no_reply": "Jawaab ma jirto",
  "mesh.peer.no_reply_hint":
    "Waxaa laga yaabaa inay guureen, ama app-koodu uusan jawaabin",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Aag",
  "mesh.level.province": "Gobol",
  "mesh.level.city": "Magaalo",
  "mesh.level.neighborhood": "Xaafad",
  "mesh.level.block": "Waddo",
  "mesh.level.building": "Dhisme",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "La isticmaali karo",
  "wallet.balance.unit_hint": "Wuxuu kala beddelaa satoshis iyo bitcoin",
  "wallet.balance.a11y": "Haraaga {value} {unit}",
  "wallet.balance.locked":
    "Kaydka boorsadu waa qufulan yahay. Ecash-kaaga waxaa lagu hayaa fayl la sireeyay oo furihiisu ku jiro kaydka sirta ee qalabka, faylkaas lama furi karin. Fur qufulka qalabkaaga oo dib u fur Airhop.",
  "wallet.balance.tor_blocked":
    "Tor waa shidan yahay, sidaa darteed codsiyada madbacadda waa la xannibay: waxay mari lahaayeen internetka furan, IP-gaagana waxay ku xiri lahaayeen ecash-kaaga. Dirista iyo helidda shabagga weli way shaqeeyaan. Si aad madbacadaha u gaarto si kastaba ha ahaatee, ka shid {setting} Dejinta.",
  "wallet.balance.offline":
    "Internet la'aan. Weli waad lacag siin kartaa dadka kuu dhow, waxaadna diri kartaa token-no.",
  "wallet.balance.internet_off":
    "Internetku waa dansan yahay, sidaa darteed boorsadu waxay ku shaqaysaa oo keliya dadka kuu dhow. Ka shid {setting} Dejinta si aad u gaarto madbacadaha.",
  "wallet.balance.unconfirmed_note":
    "{amount} oo madbacaddu aanay weli ansixin",
  "wallet.balance.reserved_note": "{amount} oo loo reebay dirid socota",
  "wallet.balance.other_mint_note":
    "{amount} oo ku jira akoon madbacadeed oo gooni ah",
  "wallet.balance.test_mint_note":
    "Waxaa ku jira lacag ciyaareed oo ka timid madbacad tijaabo ah. Ma aha bitcoin, lacag dhab ahna looma beddeli karo.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Dir token ecash ah, lama heli karo marka haraagu madhan yahay",
  "wallet.action.scan": "Akhri",
  "wallet.action.scan_a11y": "Akhri token, qaansheeg ama npub",
  "wallet.choose.paste": "Dheji token",
  "wallet.choose.paste_desc": "Wuxuu shaqeeyaa internet la'aan",
  "wallet.choose.scan": "Akhri koodh QR",
  "wallet.choose.scan_desc": "Token Cashu oo ka yimid boorso kasta",
  "wallet.choose.topup": "Lacag ku shub adigoo Lightning maraya",
  "wallet.choose.topup_desc": "Ka bixi qaansheeg boorso Lightning kasta",
  "wallet.choose.token": "Samee token",
  "wallet.choose.token_desc":
    "La wadaag ama tus koodh QR, xitaa internet la'aan",
  "wallet.choose.zap": "Zap u dir xiriir Nostr",
  "wallet.choose.zap_desc": "npub-kooda, iyadoo internetka la marayo",
  "wallet.choose.invoice": "Bixi qaansheeg Lightning",
  "wallet.choose.invoice_desc": "Lacagta u bixi boorso Lightning kasta",
  "wallet.choose.tor_paused": "Waa la hakiyay inta Tor shidan yahay",
  "wallet.choose.offline": "Internet baa loo baahan yahay",
  "wallet.choose.internet_off": "Internetku waa dansan yahay",
  "wallet.choose.needs_mint": "Marka hore ku dar madbacad",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Token-ka lama samayn karin",
  "wallet.send.unverified_note":
    "Qayb ka mid ah lacag bixintan waa ecash aanay madbacaddu weli ansixin.",
  "wallet.send.title": "Dir ecash",
  "wallet.send.amount_in": "Qaddarka oo {unit} ah",
  "wallet.send.body":
    "Internet la'aan ayaa laga sameeyaa ecash aad horay u haysato. Waxba haraagaaga gebi ahaanba kama baxaan ilaa aad ansixiso in token-ka la gaarsiiyay.",
  "wallet.send.fee_note":
    "{spend} {unit} ayaa ka baxaya haraagaaga; {fee} oo dheeraad ah ayaa bixinaysa khidmadda madbacadda oo haddii kale iyagu bixin lahaayeen",
  "wallet.send.qr_too_big":
    "Token-kan wuxuu u kala qaybsan yahay qadaadiic aad u badan, koodh QR kuma eka. Taa beddelkeeda la wadaag ama koobiyee, ama madbacadda ka cusbooneysii si aad qadaadiicda isugu geyso.",
  "wallet.send.bearer_note":
    "Qofkii haysta qoraalkan ayaa iska leh lacagta. Qadaadiicda waa loo reebay, lama isticmaalin: haddii aanu cidna gaarin, waad dib uga qaadan kartaa Dhaqdhaqaaqa.",
  "wallet.send.qr_too_big_short":
    "Token-kan wuxuu u kala qaybsan yahay qadaadiic aad u badan, koodh QR kuma eka. Taa beddelkeeda la wadaag ama koobiyee.",
  "wallet.send.scan_note":
    "Ka codso inay tan ka akhriyaan boorsadooda. Weli dib ayaad u qaadan kartaa ilaa aad ku calaamadeyso in la helay.",
  "wallet.send.mesh_note":
    "Token-ka wuxuu u baxaa fariin toos ah oo la sireeyay oo marta shabagga. Internet looma baahna.",
  "wallet.send.no_peers_note":
    "Fur qaybta “Shabag” si aad u hesho qalab kuu dhow, ama token-ka si kale u wadaag.",
  "wallet.send.send_to": "{name} u dir",
  "wallet.send.memo": "Qoraal (ikhtiyaari, wuxuu la socdaa token-ka)",
  "wallet.send.building": "Waa la samaynayaa…",
  "wallet.send.build": "Samee token",
  "wallet.send.inexact_body":
    "Qadaadiicdaadu ma samayn karaan {amount} {unit} oo sax ah internet la'aan. Token-ka ugu yar ee aad samayn karto waa {spend} {unit}, internet la'aantana baaqi ma jiro: {extra} {unit} oo dheeraad ah waxay u tegaysaa qofka helaya.",
  "wallet.send.send_amount": "Dir {amount}",
  "wallet.send.sent_to": "{amount} {unit} waxaa loo diray {name}",
  "wallet.send.sent_to_body":
    "{route} Wuxuu ku jirayaa Dhaqdhaqaaqa isagoo dib loo qaadan karo ilaa aad ansixiso inay heleen, ama ilaa madbacaddu sheegto in token-ka la sarrifay.",
  "wallet.send.copy_token": "Koobiyee token-ka",
  "wallet.send.share_token": "La wadaag token-ka",
  "wallet.send.open_in_wallet": "Token-kan ku fur boorso kale",
  "wallet.send.open_in_wallet_short": "Ku fur boorso",
  "wallet.send.to_peer": "Token-ka u dir qof kuu dhow",
  "wallet.send.to_peer_short": "U dir qof",
  "wallet.send.mark_delivered": "Calaamadee in la helay",
  "wallet.send.they_got_it": "Way heleen",
  "wallet.send.keep_pending": "Diriddan sii sug",
  "wallet.send.decide_later": "Goor dambe go'aanso",
  "wallet.send.no_peers": "Qof u dhow ma jiro",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Tani waa lacag bixintaada",
  "wallet.receive.own_payment_body":
    "Qadaadiicdan weli waxaa loo reebay dirid aadan dhammaystirin, sidaa darteed ma jiro wax la qaado. Lacag bixintaas ku isticmaal “Dib u qaado” si ay toos ugu soo laabtaan haraagaaga.",
  "wallet.receive.already_have": "Horay ugu jiray boorsadaada",
  "wallet.receive.already_have_body":
    "Wax kasta oo token-kan ku jira horay ayaa halkan loogu kaydiyay, sidaa darteed waxba laguma darin. Haraagyadu isma beddelin.",
  "wallet.receive.claiming": "Weli madbacadda ayaa la sugayaa",
  "wallet.receive.claiming_body":
    "Qaadasho hore oo token-kan ah madbacaddu weli ma ansixin, sidaa darteed wax cusub lama dirin. Boorsadu si toos ah ayay u dhammaystiraysaa. Haddii madbacaddu aanay waligeed qaadan, mar kale ayaad qaadan kartaa.",
  "wallet.receive.stored_unconfirmed":
    "Waa laga kaydiyay {mint}, laakiin madbacaddu weli ma ansixin ({reason}).",
  "wallet.receive.offline": "internet la'aan",
  "wallet.receive.redeemed_here":
    "Waxaa lagu sarrifay {mint}. Hadda ecash-kan adiga oo keliya ayaa leh: nuqulka qofka soo diray mar dambe ma shaqeeyo.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Waxaa lagu sarrifay {mint}. Hadda si la caddayn karo ayuu adiga kuu yahay: nuqulka token-kan ee qofka soo diray mar dambe ma shaqeeyo.",
  "wallet.receive.pending_unconfirmed":
    "Waa laga kaydiyay {mint}, laakiin madbacaddu weli ma ansixin in aan la isticmaalin. Saxiixiisu waa sax, sidaa darteed token-ku waa run. Si toos ah ayaa madbacadda loogu ansixinayaa marka aad internet hesho.",
  "wallet.receive.dleq_ok":
    "Saxiixa madbacaddu waa sax, sidaa darteed token-ku waa run.",
  "wallet.receive.dleq_warning":
    "Ilaa internetka lagu ansixiyo, qofka soo diray aragti ahaan wuu ku isticmaali karay meel kale.",
  "wallet.receive.failed": "Lama heli karin",
  "wallet.receive.title": "Hel ecash",
  "wallet.receive.body":
    "Dheji token Cashu. Marka internet jiro isla markiiba madbacadda ayaa lagu sarrifaa; internet la'aanta waa la kaydiyaa, madbacaddana si toos ah ayaa loogu ansixiyaa marka aad internet dib u hesho.",
  "wallet.receive.scan": "Akhri koodh QR ecash",
  "wallet.receive.receiving": "Waa la helayaa…",
  "wallet.receive.paste": "Ka dheji sabuuradda",
  "wallet.receive.trust_mint_body":
    "Ku dar {mint} oo keliya haddii aad aaminsan tahay qofka maamula: madbacaddu waxay haysaa Bitcoin ee ka dambeeya ecash-kaaga. Ku daristeedu hal mar ayay internet u baahan tahay; intaas kadib, token-nadeeda waa la heli karaa internet la'aan.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap ayaa laga helay {from}… oo lagu sarrifay boorsadaada.",
  "wallet.zap.title": "Zap u dir aqoonsi Nostr",
  "wallet.zap.not_npub": "ma aha npub",
  "wallet.zap.bad_key": "fure khaldan",
  "wallet.zap.invalid_pubkey": "Fure guud oo aan sax ahayn",
  "wallet.zap.invalid_pubkey_body":
    "Geli npub1… ama fure guud Nostr oo hex ah oo ka kooban 64 xaraf.",
  "wallet.zap.sent": "Nutzap waa la diray",
  "wallet.zap.body":
    "Haddii ay daabacaan xogta nutzap ee NIP-61, ecash-ka waxaa lagu xirayaa furahooda si aanay cid kale u isticmaali karin, dibna looma qaadan karo. Haddii kale, wuxuu u baxayaa token dib loo qaadan karo. Waxaa laguu sheegi doonaa midka dhacay.",
  "wallet.zap.contact": "{name} zap u dir",
  "wallet.zap.pubkey_placeholder": "npub1… ama hex 64 xaraf ah",
  "wallet.zap.sending": "Waa la dirayaa…",
  "wallet.nostr.copied_body":
    "Tan qof sii, zap ayay kuugu soo diri karaan Airhop ama boorso Nostr kasta oo kale, Bluetooth looma baahna.",
  "wallet.nostr.copy_key":
    "Koobiyee furahaaga Nostr si dadku zap kuu soo diraan",
  "wallet.nostr.your_key": "Furahaaga Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Madbacadda waa lagu daray",
  "wallet.mint.add_failed": "Madbacadda laguma dari karin",
  "wallet.mint.added_named": "Waa lagu daray {name}",
  "wallet.mint.added_body":
    "{mint} waxay soo saartaa {units}. Furayaasheeda waxaa lagu kaydiyay qalabkan, sidaa darteed token-nada ka yimaada hadda waa la xaqiijin karaa xitaa internet la'aan.",
  "wallet.mint.remove_plain":
    "Ma ka saaraysaa {mint} boorsadaada? Furayaasheeda la kaydiyay iyaguna way baxayaan, sidaa darteed token-nada ka yimaada mar dambe lama xaqiijin karo internet la'aan.",
  "wallet.mint.remove_holdings":
    "{mint} waxay haysaa:\n{holdings}\nKa saariddeedu waxay qalabkan ka tirtiraysaa waxaas oo dhan. Marka hore lacagta la bax ama dir.",
  "wallet.mint.title": "Madbacadaha",
  "wallet.mint.none_desc":
    "Madbacaddu waxay soo saartaa oo sarrifaa ecash-kaaga. Ku dar mid si aad lacag ugu shubto adigoo Lightning maraya, ama aad u aqbasho token-nada ka yimaada.",
  "wallet.mint.add": "Ku dar madbacad",
  "wallet.mint.add_body":
    "Madbacaddu waxay haysaa Bitcoin ee ka dambeeya ecash-kaaga, sidaa darteed dooro mid aad ku aamini lahayd haraaga aad halkaas ku hayso. URL-ka waa la hubiyaa ka hor inta aan la kaydin. Haddii aadan doonayn inaad cidna aaminto, mid adiga kuu gaar ah ku maamul Nutshell.",
  "wallet.mint.consolidate_body":
    "Token wuxuu magacaabi karaa hal madbacad oo keliya, sidaa darteed haraa ku kala firirsan dhowr madbacadood ma bixin karo qaddar ka badan inta ay haysato midda ugu badan. Airhop wuu wareejin karaa: madbacad kasta oo kale waxay bixinaysaa qaansheeg Lightning oo ay soo saartay midda aad doorato. Waxay ku kacaysaa khidmad gudbin oo yar, internetna way u baahan tahay.",
  "wallet.mint.add_short": "Ku dar madbacad",
  "wallet.mint.checking": "Waa la hubinayaa…",
  "wallet.mint.remove_with_balance": "Ma ka saaraysaa madbacad haraa leh?",
  "wallet.mint.remove": "Ka saar madbacadda",
  "wallet.mint.delete_anyway": "Si kastaba tirtir",
  "wallet.mint.consolidate": "U wareeji dhammaan haraagyada hal madbacad",
  "wallet.mint.confirm_with": "Haraaga ka hubi {mint}",
  "wallet.mint.available_amount": "{amount} {unit} ayaa diyaar ah",
  "wallet.mint.move_everything_to": "Wax walba u wareeji {mint}",
  "wallet.mint.consolidate_title": "U wareeji hal madbacad",
  "wallet.mint.moving": "Waa la wareejinayaa…",
  "wallet.mint.move": "Wareeji",
  "wallet.mint.moved": "La wareejiyay",
  "wallet.mint.moved_body":
    "{amount} {unit} hadda waxay ku jirtaa {mint}, kadib markii laga jaray {fees} {unit} khidmadda gudbinta Lightning.",
  "wallet.mint.nothing_moved": "Waxba lama wareejin",
  "wallet.mint.move_pending": "Jidka ayay ku jirtaa",
  "wallet.mint.deposit_pending":
    "{amount} {unit} waxay ka baxday {mint}, waxayna u socotaa {target}. Waxay gaaraysaa marka wareejinta la qaado, boorsaduna isku daygeeda way sii wadaysaa.",
  "wallet.mint.destination": "· meesha loo wareejinayo",
  "wallet.mint.will_move": "· waa la wareejin doonaa",
  "wallet.mint.issued_by": "Waxaa soo saaray",
  "wallet.mint.test_badge": "Tijaabo",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Ku shubista boorsada Airhop",
  "wallet.ln.invoice_failed": "Qaansheegta lama samayn karin",
  "wallet.ln.price_failed": "Qiimaha qaansheegtan lama xisaabin karin",
  "wallet.ln.paid": "La bixiyay",
  "wallet.ln.deposit_credited":
    "Qaansheegta waa la bixiyay, {mint} waxay soo saartay {amount} {unit}. Haraagani waa la ansixiyay: isla markiiba waad ku isticmaali kartaa internet la'aan.",
  "wallet.ln.withdrawn":
    "{amount} {unit} ayaa lagu bixiyay Lightning. Madbacaddu waxay ka qaadatay {fee} {unit} khidmadda gudbinta.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} ayaa lagu bixiyay Lightning. Madbacaddu waxay ka qaadatay {fee} {unit} khidmadda gudbinta, waxayna haraagaaga ku soo celisay {change} {unit} oo ka mid ah lacagta loo reebay.",
  "wallet.ln.payment_failed": "Lacag bixintu ma guulaysan",
  "wallet.ln.deposit_body":
    "Madbacaddu waxay ku siinaysaa qaansheeg. Ka bixi boorso Lightning kasta, waxaadna sats-ka u heli doontaa ecash aad isticmaali karto internet la'aan.",
  "wallet.ln.pay_invoice_for":
    "Bixi qaansheegtan oo ah {amount} {unit}. Boorsadu waxay la socotaa lacag bixinta, si toos ah ayayna kuu soo saari doontaa ecash-kaaga.",
  "wallet.ln.expired_body":
    "Qaansheegtan way dhacday. Haddii aad horay u bixisay, haraaga si toos ah ayaa loogu darayaa.",
  "wallet.ln.waiting_expires":
    "Lacag bixinta ayaa la sugayaa · waxay dhacaysaa {countdown} kadib",
  "wallet.ln.withdraw_body":
    "Dheji qaansheeg bolt11, madbacadduna waxay ka bixinaysaa ecash-kaaga. Marka hore waxaa laguu sheegayaa lacagta loo reebayo gudbinta; wixii gudbintu aanay isticmaalin waxay ku soo noqonayaan haraagaaga.",
  "wallet.ln.up_to": "ilaa {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Bixi {amount} {unit}",
  "wallet.ln.deposit_title": "Lacag ku shub adigoo Lightning maraya",
  "wallet.ln.amount_placeholder": "Qaddarka oo sats ah",
  "wallet.ln.requesting": "Waa la codsanayaa…",
  "wallet.ln.get_invoice": "Hel qaansheeg",
  "wallet.ln.copy_invoice": "Koobiyee qaansheegta",
  "wallet.ln.open_wallet": "Ku fur boorso Lightning",
  "wallet.ln.open_wallet_short": "Ku fur boorso",
  "wallet.ln.waiting": "Lacag bixinta ayaa la sugayaa…",
  "wallet.ln.new_invoice": "Samee qaansheeg cusub",
  "wallet.ln.new_invoice_short": "Qaansheeg cusub",
  "wallet.ln.withdraw_title": "Lacag ula bax Lightning",
  "wallet.ln.scan_invoice": "Akhri koodh QR qaansheeg Lightning",
  "wallet.ln.paid_from": "Laga bixiyay",
  "wallet.ln.invoice": "Qaansheeg",
  "wallet.ln.routing_reserve": "Lacagta gudbinta loo reebay",
  "wallet.ln.reserved": "Laga reebay haraaga",
  "wallet.ln.paying": "Waa la bixinayaa…",
  "wallet.ln.get_quote": "Hel qiimaha",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Kaydinta lama dejin karin",
  "wallet.backup.on": "Kaydin oo shidan",
  "wallet.backup.on_body":
    "Haraagaaga hadda dib ayaa looga dhisi karaa 12-kaas eray.\n\nWixii qof kale ku siiyay waxay ka baxsan yihiin erayada ilaa aad madbacadda ka cusbooneysiiso, soo celintuna waxay u baahan tahay liiska madbacadahaaga, sidaa darteed liiskaas ku qor erayada agtooda.",
  "wallet.backup.no_phrase": "Ma jiraan erayo la kaydiyay",
  "wallet.backup.no_phrase_body":
    "Erayada soo celinta lagama akhrin karin kaydka sirta ee qalabka. Fur qufulka qalabka oo isku day mar kale.",
  "wallet.backup.replace_title": "Ma beddeshaa erayadaada hadda?",
  "wallet.backup.replace_body":
    "Waxaad horay u haysatay erayo soo celin. Soo celinta erayo kale waxay beddelaysaa kuwaas. Qadaadiicda ay erayadii hore daboolayeen weli waa lagu isticmaali karaa qalabkan, laakiin mar dambe dib looma soo celin karo, sidaa darteed hubi inaad qortay erayadii hore ka hor intaadan sii wadin.",
  "wallet.backup.replace": "Beddel",
  "wallet.backup.replace_unseen_body":
    "Boorsadan waxay horay u lahayd erayo soo celin oo laguu sameeyay markii la dejiyay, qadaadiicdaadana iyaga ayaa lagu abuuray. Soo celinta erayo kale waxay si joogto ah u beddelaysaa. Qadaadiicdu weli waa lagu isticmaali karaa qalabkan, waxayna u guurayaan erayada cusub marka xigta ee madbacad kasta la cusbooneysiiyo.",
  "wallet.backup.invalid_phrase": "Erayadaasi sax ma aha",
  "wallet.backup.invalid_phrase_body":
    "Erayadu waxay leeyihiin hubin ku dhex dhisan, kuwanina kama gudbin. Hubi eray si khaldan loo qoray, maqan ama meeshiisii laga beddelay.",
  "wallet.backup.not_bip39":
    "Kuwani ma aha erayo BIP-39: {words}. Hubi higgaadda.",
  "wallet.backup.add_mint_first": "Marka hore ku dar madbacad",
  "wallet.backup.add_mint_first_body":
    "Soo celintu waxay ku shaqaysaa iyadoo madbacad la weydiiyo qadaadiicda ay kuu saxiixday, sidaa darteed waxay u baahan tahay inay ogaato madbacadda la weydiinayo. Ku dar madbacadihii aad isticmaali jirtay, kadibna soo celi.",
  "wallet.backup.restore_failed": "Soo celintu ma guulaysan",
  "wallet.backup.phrase": "Erayada soo celinta",
  "wallet.backup.auth_prompt":
    "Caddee inaad adigu tahay si loo muujiyo erayadaada soo celinta",
  "wallet.backup.state_unconfirmed": "Kaydin oo shidan, laakiin aan la ansixin",
  "wallet.backup.state_off": "Kaydin oo dansan",
  "wallet.backup.badge_on": "Shidan",
  "wallet.backup.badge_unconfirmed": "Lama ansixin",
  "wallet.backup.badge_off": "Dansan",
  "wallet.backup.view": "Eeg erayada soo celinta",
  "wallet.backup.setup": "Deji erayada soo celinta",
  "wallet.backup.view_short": "Eeg erayada",
  "wallet.backup.setup_short": "Deji",
  "wallet.backup.restore": "Boorso ka soo celi erayada soo celinta",
  "wallet.backup.restore_short": "Soo celi",
  "wallet.backup.setup_title": "Deji erayo soo celin",
  "wallet.backup.on_body_short":
    "Haraagaaga qalab cusub ayaa dib loogu dhisi karaa 12-ka eray ee aad haysato.",
  "wallet.backup.unconfirmed_body":
    "Weligaa ma ansixin nuqul qoran. Hadda erayadu waxay ku jiraan oo keliya taleefankan, taas oo ah waxa keliya ee kaydin loogu talagalay inuu ka badbaado. Eeg erayada oo qor.",
  "wallet.backup.not_covered":
    "{amount} weli lama daboolin. Qadaadiicda laguu siiyay waxay sitaan sirta qofkii soo diray, sidaa darteed erayadaada hoostooda ayay soo galaan oo keliya marka la beddelo. Cusbooneysii madbacad si ay ammaan u noqdaan.",
  "wallet.backup.off_body":
    "Taleefankan oo keliya ayuu ecash-kaagu ku jiraa. Haddii uu kaa lumo, cidna lacagta ma soo celin karto, xitaa adiga. Erayada soo celintu waa 12 eray oo haraagaaga meel kasta dib uga dhisi kara.",
  "wallet.backup.about_to_see":
    "Waxaad arki doontaa 12 eray. Iyagu waa lacagta.",
  "wallet.backup.exact_order":
    "12 eray, siday u kala horreeyaan si sax ah. Qof kasta oo haysta ayaa haysta haraagaaga.",
  "wallet.backup.verify_body":
    "Erayo aan cidi qorin way ka xun yihiin erayo la'aan, waayo waxay u ekaadaan dammaanad aan jirin. Ansixi laba eray.",
  "wallet.backup.verify_mismatch":
    "Taasi isku mid ma aha. Hubi nuqulkaaga qoran.",
  "wallet.backup.restore_body":
    "Geli 12-ka eray. Airhop wuxuu dib u soo saaraa qadaadiicdaada oo madbacad kasta wuxuu weydiiyaa kuwa ay saxiixday, sidaa darteed haraagu wuxuu ka soo noqdaa diiwaannada madbacaddu hayso.",
  "wallet.backup.warn_secret":
    "Qof kasta oo akhriya wuu qaadan karaa haraagaaga. Sawir-shaashadeed ha ka qaadin, hana ku kaydin taleefankan.",
  "wallet.backup.warn_paper":
    "Ku qor warqad oo meel ammaan ah dhig. Airhop dib kuuguma muujin karo haddii taleefanku lumo.",
  "wallet.backup.warn_scope":
    "Waxay dib u dhisaan ecash-kaaga oo keliya. Aqoonsigaaga, wadahadalladaada iyo xiriiradaada kuma jiraan.",
  "wallet.backup.warn_mints":
    "Soo celintu waa inay madbacad weydiisaa qadaadiicda ay saxiixday, sidaa darteed liiska madbacadahaaga ku qor erayada agtooda.",
  "wallet.backup.preparing": "Waa la diyaarinayaa…",
  "wallet.backup.show_phrase": "Tus erayadayda",
  "wallet.backup.your_phrase": "Erayadaada soo celinta",
  "wallet.backup.write_down": "Qor kuwan",
  "wallet.backup.copy_phrase": "Erayada soo celinta u koobiyee sabuuradda",
  "wallet.backup.copy_clipboard": "U koobiyee sabuuradda",
  "wallet.backup.written_down": "Waan qoray",
  "wallet.backup.check_copy": "Hubi nuqulkaaga",
  "wallet.backup.confirm": "Ansixi",
  "wallet.backup.restore_title": "Ka soo celi erayo",
  "wallet.backup.phrase_placeholder": "12 eray, oo bannaan lagu kala saaray",
  "wallet.backup.no_mints_yet":
    "Weli madbacad lama darin. Soo celintu waa inay weydiisaa madbacad gaar ah, sidaa darteed marka hore ku dar kuwii aad isticmaali jirtay.",
  "wallet.backup.scanning": "Waa la baarayaa…",
  "wallet.backup.restore_progress":
    "{mint} · kooxda furayaasha {step} ka mid ah {total}",
  "wallet.backup.will_scan":
    "Waa la baari doonaa: {mints}. Madbacad aadan ku darin weligeed lama weydiiyo, sidaa darteed haraageedu wuu qarsoonaanayaa.",
  "wallet.backup.word_n": "Erayga {position}",
  "wallet.backup.unreachable_mints":
    "Lama gaari karin: {mints}. Haraa kasta oo halkaas ku jira weli wuu jiraa. Isku day mar kale marka isku xirkaagu fiicnaado.",
  "wallet.backup.nothing_recovered":
    "Waxba lagama soo celin madbacadaha la baaray.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Ma u calaamadeysaa in la helay?",
  "wallet.delivered.body":
    "Tani waxay si joogto ah u sii daynaysaa {amount} {unit}. Haddii aanu dhab ahaan u gaarin, dib uma qaadan kartid.",
  "wallet.delivered.body_generic":
    "Tani waxay si joogto ah u sii daynaysaa qaddarka loo reebay. Haddii aanu dhab ahaan u gaarin, dib uma qaadan kartid.",
  "wallet.delivered.cancel": "Weli maya",
  "wallet.delivered.confirm": "Way heleen",
  "wallet.reclaim.title": "Token-kan dib ma u qaadataa?",
  "wallet.reclaim.body":
    "{amount} {unit} ayaa dib ugu noqonaysa haraagaaga, token-ka aad bixisayna wuu shaqayn waayayaa marka madbacadda la gaaro. Haddii ay sarrifaan intaas ka hor, iyaga ayuu ahaanayaa.",
  "wallet.reclaim.keep": "Sii sug",
  "wallet.reclaim.confirm": "Dib u qaado",
  "wallet.reclaim.claimed_title": "Horay ayay u qaateen",
  "wallet.reclaim.claimed_body":
    "Madbacaddu waxay sheegtay in token-kan horay loo sarrifay, sidaa darteed {amount} {unit} way gaartay iyaga, haraagaagana waxba kuma soo noqon.",
  "wallet.copied.token_body":
    "Token-ka wuxuu ku jiraa sabuuradda. Halkan wuxuu ku sii jirayaa isagoo loo reebay ilaa aad ku calaamadeyso in la helay, sidaa darteed mar kale waad dhejin kartaa haddii isku daygii hore guuldareysto.",
  "wallet.copied.refused_token_body":
    "Token-ka wuxuu ku jiraa sabuuradda. Boorsadan mar dambe ma xisaabiso, sidaa darteed waad u celin kartaa qofkii soo diray.",
  "wallet.copied.phrase_body":
    "Ku dheji maareeyaha erayada sirta, kadibna nadiifi sabuuradda. App-yada kale waxay akhrin karaan sabuuradda, habayn qaarkoodna waxay la jaanqaaddaa qalabkaaga kale.",
  "wallet.refresh.failed": "Cusbooneysiintu ma guulaysan",
  "wallet.refresh.partly": "Qayb ahaan waa la cusbooneysiiyay",
  "wallet.refresh.done": "La cusbooneysiiyay",
  "wallet.refresh.unreachable":
    "Lama gaari karin {mints}. Inta kale oo dhan waa la cusbooneysiiyay.",
  "wallet.refresh.swapped":
    "{amount} {unit} waa la ansixiyay oo lagu beddelay ecash cusub.",
  "wallet.refresh.secured":
    "{amount} {unit} hadda waxaa daboolaya erayadaada soo celinta.",
  "wallet.refresh.refused":
    "{amount} {unit} madbacaddu way diiday, waana laga saaray haraagaaga. Dhaqdhaqaaqa ayaa haya token-ka.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} weli madbacadda ayay sugaysaa, goor dambe ayaana la ansixin doonaa.",
  "wallet.refresh.all_confirmed":
    "Wax kasta oo halkan ku jira horay ayaa madbacadda loogu ansixiyay.",
  "wallet.pending.reserved_desc":
    "Waa la sameeyay oo waa la reebay, gaarsiintu lama ansixin. Qadaadiicda waa laga reebay haraagaaga si aan laba jeer loo isticmaalin.",
  "wallet.pending.locked_desc":
    "Horay ayaa loogu xiray furaha qofka helaya, sidaa darteed iyaga oo keliya ayaa isticmaali kara. Weli uun ma gaarin. La wadaag token-ka si aad u dhammaystirto.",
  "wallet.pending.show_qr": "Token-kan ku muuji koodh QR",
  "wallet.pending.copy_again": "Koobiyee token-ka mar kale",
  "wallet.pending.share_again": "La wadaag token-ka mar kale",
  "wallet.pending.mark_delivered": "Calaamadee in la helay",
  "wallet.pending.delivered": "La helay",
  "wallet.pending.reclaim_into": "Token-kan dib ugu qaado haraagaaga",
  "wallet.activity.title": "Dhaqdhaqaaqa",
  "wallet.activity.none": "Weli waxba ma jiraan",
  "wallet.activity.none_hint":
    "Ma ku cusub tahay ecash? Taabo {help} ee kore si aad u aragto sida uu u shaqeeyo.",
  "wallet.activity.show_fewer": "Muuji lacag bixino ka yar",
  "wallet.activity.show_less": "Muuji wax yar",
  "wallet.activity.received_unconfirmed": "La helay, lama ansixin",
  "wallet.activity.received": "La helay",
  "wallet.activity.receive_failed": "Lama heli karin",
  "wallet.activity.reclaimed": "Dib loo qaaday",
  "wallet.activity.send_failed": "Lama diri karin",
  "wallet.activity.sent": "La diray",
  "wallet.activity.status_pending": "sugaya",
  "wallet.activity.status_failed": "ma guulaysan",
  "wallet.activity.status_reclaimed": "dib loo qaaday",
  "wallet.activity.status_expired": "dhacay",
  "wallet.activity.ln_deposit": "Ku shubid Lightning ka timid",
  "wallet.activity.ln_withdrawal": "La bixid Lightning",
  "wallet.activity.nutzap_received": "Nutzap la helay",
  "wallet.activity.nutzap_claiming": "Nutzap, waa la qaadanayaa",
  "wallet.activity.spent_removed": "Qadaadiicdii la isticmaalay waa la saaray",
  "wallet.activity.refreshed": "Madbacadda lagala hubiyay",
  "wallet.activity.refreshing": "Madbacadda ayaa lagala hubinayaa",
  "wallet.activity.copy_refused": "Koobiyee token-ka la diiday",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Shabaggu ma shaqaynayo",
  "wallet.mesh_offline_body":
    "Adeegga shabaggu ma shaqaynayo, sidaa darteed ma jirto cid token-ka loo dhiibo. Wuxuu ku sii jirayaa Dhaqdhaqaaqa isagoo loo reebay.",
  "wallet.xfer.route_mesh":
    "Si toos ah ayaa loogu dhiibay qalabkooda iyadoo la marayo shabagga.",
  "wallet.xfer.route_nostr":
    "Waxay ka baxsanaayeen xadka Bluetooth, sidaa darteed wuxuu maray internetka.",
  "wallet.xfer.route_courier":
    "Hadda ma jirto waddo lagu gaaro. Qalab kale ayaa sidi doona, wuxuuna gaari doonaa marka mid ka mid ah uu iyaga gaaro.",
  "wallet.xfer.route_queued":
    "Weli lama gaari karo. Safka ayuu ku jiraa, wuxuuna bixi doonaa isla marka la gaari karo.",
  "wallet.xfer.route_too_large_airhop":
    "Aad buu ugu weyn yahay inuu maro internetka ama gaarsiiye. Bluetooth ayuu ku bixi doonaa marka ay dib xadka ugu soo laabtaan, ama token-ka ka wadaag Dhaqdhaqaaqa si aad hadda lacagta u siiso.",
  "wallet.xfer.route_too_large":
    "Aad buu ugu weyn yahay waddo kasta oo lagu gaaro: token cabbirkan le'eg wuxuu gaaraa oo keliya taleefan Airhop ah, iyadoo Bluetooth la marayo. Ka wadaag Dhaqdhaqaaqa si aad lacagta u siiso.",
  "wallet.xfer.mesh_offline_body":
    "Adeegga shabaggu ma shaqaynayo, sidaa darteed ma jirto si token-ka loo dhiibo. Waxba lagama jarin.",
  "wallet.xfer.could_not_send": "Lama diri karin",
  "wallet.xfer.inexact_body":
    "Qadaadiicdaadu ma samayn karaan {amount} {unit} oo sax ah internet la'aan. Token-ka ugu yar ee aad samayn karto waa {spend} {unit}, {extra} {unit} oo dheeraad ahna iyaga ayay u tegaysaa, dib looma soo celin karo.",
  "wallet.xfer.send_amount": "Dir {amount}",
  "wallet.xfer.mesh_offline": "Shabaggu ma shaqaynayo",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Waxaa lagu xiray furahooda oo lagu daabacay Nostr. Iyagaa iska leh, ha joogeen khadka ama ha ka maqnaadeen.",
  "wallet.pay.rail_nutzap_dm":
    "Waxaa lagu xiray furahooda. Xarunta Nostr ma aqbalin, sidaa darteed wuxuu iyaga ugu tegay fariin ahaan.",
  "wallet.pay.rail_nutzap_undelivered":
    "Waxaa lagu xiray furahooda, laakiin weli ma jirto wax sidi kara. Safka ayuu ku jiraa, token-kuna wuxuu ku jiraa Dhaqdhaqaaqa.",
  "wallet.pay.final":
    "Lacag bixin la xiray dib looma qaadan karo: hadda furahooda oo keliya ayaa isticmaali kara qadaadiicdan.",
  "wallet.pay.reclaimable":
    "Wuxuu ku jirayaa Dhaqdhaqaaqa isagoo dib loo qaadan karo ilaa aad ansixiso inuu gaaray.",
  "wallet.pay.why_no_relay":
    "Sidan ayaa loo diray sababtoo ah ma jirin isku xir xarun Nostr.",
  "wallet.pay.why_no_shared_mint":
    "Sidan ayaa loo diray sababtoo ah ma haysatid lacag ku filan oo ku jirta madbacad ay aqbalaan.",
  "wallet.pay.why_no_nutzap_info":
    "Sidan ayaa loo diray sababtoo ah qofka helaya ma daabicin xogta nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} oo loo diray {name}",
  "wallet.pay.thread_receipt":
    "Waxaad dirtay {amount} {unit}, oo lagu xiray furahooda.",
  "wallet.pay.title": "Dir ecash",
  "wallet.pay.to": "Loo dirayo {name}",
  "wallet.pay.amount": "Qaddarka oo sats ah",
  "wallet.pay.memo": "Qoraal (ikhtiyaari, guud)",
  "wallet.pay.send": "Dir",
  "wallet.pay.sending": "Waa la dirayaa…",
  "wallet.pay.action": "Dir ecash",
  "wallet.pay.confirm_title": "{amount} {unit} ma u diraysaa {name}?",
  "wallet.pay.confirm_final":
    "Waxaa lagu xiray furahooda. Marka la diro, dib looma qaadan karo.",
  "wallet.pay.confirm_reclaimable":
    "Waad dib uga qaadan kartaa Dhaqdhaqaaqa ilaa ay iyagu qaataan.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Oggolaanshaha kamaradda",
  "wallet.scan.camera_purpose": "koodh QR ecash u akhrido",
  "wallet.scan.photo_label": "Oggolaanshaha sawirada",
  "wallet.scan.photo_purpose": "koodh QR ecash uga akhrido sawir",
  "wallet.scan.no_token": "Sawirkaas laguma helin token ecash.",
  "wallet.scan.no_invoice": "Sawirkaas laguma helin qaansheeg Lightning.",
  "wallet.scan.unreadable": "Sawirkaas lama akhrin karin.",
  "wallet.scan.camera_failed":
    "Kamaradda lama furi karin. Xir app-yada kale ee kamaradda oo isku day mar kale.",
  "wallet.scan.close": "Xir akhriyaha",
  "wallet.scan.on_device":
    "Qalabkan ayaa lagu akhriyaa; waxba meelna looma diro.",
  "wallet.scan.aim_token": "Kamaradda u jeedi koodh QR ecash.",
  "wallet.scan.aim_invoice": "Kamaradda u jeedi koodh QR qaansheeg Lightning.",
  "wallet.scan.title_token": "Akhri ecash",
  "wallet.scan.title_invoice": "Akhri qaansheeg",
  "wallet.scan.title_any": "Akhri koodh QR",
  "wallet.scan.aim_any":
    "Kamaradda u jeedi koodh QR token, qaansheeg ama npub.",
  "wallet.scan.no_any": "Sawirkaas laguma helin token, qaansheeg ama npub.",
  "wallet.scan.not_usable": "Koodhkaas QR Airhop halkan uma isticmaali karo.",
  "wallet.scan.use_camera_a11y": "Ku akhri kamaradda",
  "wallet.scan.use_camera": "Isticmaal kamaradda",
  "wallet.scan.pick_image_a11y": "Ka akhri koodh QR sawir la kaydiyay",
  "wallet.scan.pick_image": "Ka dooro sawirada",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Waa maxay Cashu?",
  "wallet.explain.intro":
    "Cashu waa ecash loogu talagalay Bitcoin. Token waa qoraal qiime lacageed u leh qofkii haysta, oo madbacad si indho la'aan ah u saxiixday si aanay madbacaddu u ogaan karin cidda waxa isticmaashay. Akoon ma jiro, gelid ma jirto. Airhop weligiis ma hayo lacagtaada: qadaadiicdaadu waxay ku jiraan taleefankan, madbacadaha aad doorato ayaana soo saara.",
  "wallet.explain.send": "Dir",
  "wallet.explain.send_desc":
    "Wuxuu qaddar u beddelaa token aad u dhiibi karto qof kuu dhow adoo isticmaalaya Bluetooth, ama aad u wadaagi karto qoraal ahaan. Internet la'aan ayuu ku shaqeeyaa. Qadaadiicdu way reebmaan ilaa aad ansixiso inuu gaaray.",
  "wallet.explain.receive": "Hel",
  "wallet.explain.receive_desc":
    "Dheji token si aad u darto. Marka internet jiro madbacadda ayaa isla markiiba lagu beddelaa, taas oo ka dhigaysa mid si la caddayn karo adiga kuu ah. Internet la'aanta waxaa loo kaydiyaa iyadoo aan la ansixin, madbacaddana si toos ah ayaa loogu ansixiyaa marka aad internet dib u hesho.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Wuxuu lacag siiyaa aqoonsi Nostr. Haddii ay daabacaan xogta nutzap ee NIP-61, ecash-ka waxaa lagu xiraa furahooda si iyaga oo keliya ay u isticmaali karaan. Haddii kale wuxuu u beddelmaa fariin toos ah oo la sireeyay. Internet ayuu u baahan yahay.",
  "wallet.explain.add_mint": "Ku dar madbacad",
  "wallet.explain.add_mint_desc":
    "Wuxuu kaydiyaa madbacadda soo saarta oo sarrifta ecash-kaaga, wuxuuna hayaa nuqul ka mid ah furayaasheeda guud si token-nada ka yimaada loo xaqiijin karo internet la'aan. Dooro madbacad aad ku aamini lahayd haraaga aad halkaas ku hayso.",
  "wallet.explain.phrase": "Erayada soo celinta",
  "wallet.explain.phrase_desc":
    "Qadaadiicdaada waxaa laga soo saaray 12 eray oo boorsadu bilowga samayso, sidaa darteed taleefan cusub wuxuu dib u dhisi karaa haraaga isagoo madbacadahaaga weydiinaya qadaadiicda ay saxiixeen. Ilaa aad eegto oo qorto, waxay ku jiraan oo keliya taleefankan.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Boorsadu waa qufulan tahay",
  "wallet.err.mint_unreachable": "Madbacadda lama gaari karo",
  "wallet.err.tor_blocked": "Waa la xannibay inta Tor shidan yahay",
  "wallet.err.insufficient": "Haraagu kuma filna",
  "wallet.err.exact_amount": "Qaddarkaas saxda ah lama diri karo",
  "wallet.err.no_mint": "Madbacad ma jirto",
  "wallet.err.mint_unsupported": "Madbacaddu taas ma samayn karto",
  "wallet.err.mint_refused": "Madbacaddu way diiday",
  "wallet.err.unreadable": "Token aan la akhrin karin",
  "wallet.err.rejected": "Token-ka waa la diiday",
  "wallet.err.already_spent": "Horay loo isticmaalay",
  "wallet.err.change_pending": "La bixiyay, baaqiga waa la sugayaa",
  "wallet.svc.mint_unreachable": "Madbacadda lama gaari karin.",
  "wallet.svc.mint_http_error":
    "Madbacaddu waxay ku jawaabtay qalad (HTTP {status}).",
  "wallet.svc.tor_ios": "Codsiyada madbacadda Tor ma maraan iOS gudihiisa.",
  "wallet.svc.tor_ios_body":
    "iOS gudihiisa, Tor wuxuu daboolaa Nostr oo keliya, sidaa darteed codsigan wuxuu madbacadda ku gaari lahaa internetka furan, IP-gaagana wuxuu ku xiri lahaa ecash-kan. Ka shid {setting} Dejinta, ama marka hore dami Tor. Dirista iyo helidda ecash ee shabagga weli way shaqeeyaan.",
  "wallet.svc.internet_off":
    "Internetku waa dansan yahay, sidaa darteed madbacadda lama gaari karo.",
  "wallet.svc.internet_off_body":
    "Ka shid {setting} Dejinta. Dirista iyo helidda ecash ee dadka kuu dhow weli way shaqeeyaan.",
  "wallet.svc.keys_uncached": "Furayaasha madbacaddan laguma kaydin qalabkan.",
  "wallet.svc.keys_uncached_body":
    "Fur boorsada hal mar adoo internet haysta si furayaasha loo soo dejiyo.",
  "wallet.svc.phrase_invalid": "Erayadaas soo celinta sax ma aha.",
  "wallet.svc.phrase_invalid_body":
    "Hubi eray si khaldan loo qoray ama maqan. Erayadu waxay leeyihiin hubin ku dhex dhisan, sidaa darteed hal eray oo khaldan ayaa dhammaan ka dhigaya kuwo aan sax ahayn.",
  "wallet.svc.phrase_unreadable":
    "Erayadaada soo celinta lagama akhrin karin taleefankan.",
  "wallet.svc.phrase_unreadable_body":
    "Waxba lama beddelin, erayo cusubna lama samayn. Isku day mar kale marka taleefanka qufulkiisa la furo. Inta lagu jiro ecash-kaagu weli wuu shaqeeyaa.",
  "wallet.svc.need_mint": "Marka hore ku dar ugu yaraan hal madbacad.",
  "wallet.svc.need_mint_body":
    "Soo celintu waxay ku shaqaysaa iyadoo madbacad la weydiiyo qadaadiicda ay kuu saxiixday, sidaa darteed waxay u baahan tahay inay ogaato madbacadda la weydiinayo.",
  "wallet.svc.restored": "Laga soo celiyay erayada soo celinta",
  "wallet.svc.storage_locked": "Kaydka boorsadu waa qufulan yahay.",
  "wallet.svc.storage_locked_body":
    "Airhop wuxuu ecash-kaaga ku hayaa fayl la sireeyay oo furihiisu ku jiro kaydka sirta ee qalabka. Fur qufulka qalabka oo dib u fur app-ka.",
  "wallet.svc.bad_url": "Taasi ma aha URL sax ah.",
  "wallet.svc.needs_https": "URL-ka madbacaddu waa inuu ku bilowdaa https://.",
  "wallet.svc.refuse_http":
    "Madbacad ku shaqaysa http caadi ah lama isticmaalayo.",
  "wallet.svc.refuse_http_body":
    "Qof kasta oo ku jira dariiqa shabakadda wuu akhrin karaa ama beddeli karaa ecash-kaaga. Isticmaal madbacad https:// ah.",
  "wallet.svc.mint_not_saved": "Madbacadda lama kaydin karin.",
  "wallet.svc.unreadable_token": "Taasi ma aha token Cashu oo la akhrin karo.",
  "wallet.svc.unreadable_token_body":
    "Token-nadu waxay ku bilowdaan cashuA ama cashuB. Hubi in aan waxba laga gooyn markii la koobiyeeyay.",
  "wallet.svc.keyset_unknown":
    "Token-kan wuxuu isticmaalaa furayaal cusub oo madbacaddiisa ka yimid.",
  "wallet.svc.keyset_unknown_body":
    "Hadda madbacadda lama gaari karo si furayaasha loo soo dejiyo. Waxba ma lumin: mar kale qaado marka aad internet hesho.",
  "wallet.svc.keyset_rotated":
    "Madbacaddu hadda uun ayay beddeshay furayaasheeda.",
  "wallet.svc.keyset_rotated_body":
    "Waxay diiday codsiga ka hor inta aanay waxba dhaqaaqin, sidaa darteed haraagaagu isma beddelin. Isku day mar kale daqiiqad kadib.",
  "wallet.svc.wrong_mint": "Token-kan ma saxiixin madbacadda uu magacaabayo.",
  "wallet.svc.wrong_mint_body":
    "Saxiixa ugu yaraan mid ka mid ah qadaadiicda ma waafaqsana furayaasha madbacadda. Waxba laguma darin.",
  "wallet.svc.unit_mismatch":
    "Qadaadiicda token-kan kuma qorna nooca lacagta uu sheegayo.",
  "wallet.svc.unit_mismatch_body":
    "Waxaa lagu calaamadeeyay {label}, laakiin qaar ka mid ah qadaadiicdiisa waxaa lagu soo saaray {actual}. Ka codso qofka soo diray token cusub. Waxba laguma darin.",
  "wallet.svc.locked_other": "Qadaadiicdan waxaa lagu xiray boorsada qof kale.",
  "wallet.svc.locked_other_body":
    "Qofka loogu xiray oo keliya ayaa qaadan kara. Waxba laguma darin.",
  "wallet.svc.coins_refused":
    "Madbacaddu way diiday qadaadiicdan, sidaa darteed mar dambe lama xisaabiyo. Token-ka halkan ayaa lagu hayaa haddii aad rabto inaad dib u celiso.",
  "wallet.svc.coins_unredeemable":
    "Qadaadiicdan laguma sarrifan karo madbacaddan, sidaa darteed mar dambe lama xisaabiyo. Token-ka halkan ayaa lagu hayaa haddii aad rabto inaad dib u celiso.",
  "wallet.svc.reclaim_refused":
    "Madbacaddu ma aqbalin inay dib u qaadato qadaadiicda diriddan, sidaa darteed mar dambe lama xisaabiyo. Token-kooda halkan ayaa lagu hayaa si aad u koobiyeyso.",
  "wallet.svc.locked_ours_offline":
    "Lacag bixintan waxaa lagu xiray boorsadaada.",
  "wallet.svc.locked_ours_offline_body":
    "Qaado marka aad internet hesho. Inta lagu jiro cid kale ma qaadan karto.",
  "wallet.svc.offline_cap":
    "Internet la'aan, ecash aan la ansixin wuxuu ku xaddidan yahay {limit} madbacad kasta.",
  "wallet.svc.offline_unchecked": "Internet la'aan lama hubin karo ecash-kan.",
  "wallet.svc.claim_online_body":
    "Kan qaado marka aad internet hesho, marka madbacaddu ansixin karto.",
  "wallet.svc.already_spent": "Horay ayaa loo isticmaalay ecash-kan.",
  "wallet.svc.already_spent_body":
    "Qofkii soo diray token-kan ayaa marka hore sarrifay, ama isla token-kan ayuu qof kale u diray.",
  "wallet.svc.amount_positive": "Geli qaddar ka badan eber.",
  "wallet.svc.coins_raced":
    "Qadaadiicdaas hadda uun waxaa isticmaalay lacag bixin kale.",
  "wallet.svc.coins_raced_body":
    "Waxba lagama jarin. Isku day mar kale, boorsaduna waxay dooran doontaa qadaadiic kale.",
  "wallet.svc.no_ecash": "Weli ecash ma jiro.",
  "wallet.svc.no_ecash_body":
    "Ku dar madbacad oo lacag ku shub adigoo Lightning maraya, ama token ka hel qof.",
  "wallet.svc.split_across_mints":
    "Haraagaagu wuxuu u kala qaybsan yahay madbacado kala duwan.",
  "wallet.svc.mint_says_spent":
    "Madbacaddu waxay sheegtay in ecash-kan horay loo isticmaalay.",
  "wallet.svc.issue_against_invoice":
    "soo saarista ecash ee qaansheeg Lightning",
  "wallet.svc.pay_invoice": "bixinta qaansheeg Lightning",
  "wallet.svc.unknown_deposit": "Ku shubid aan la aqoon.",
  "wallet.svc.invoice_expired_before":
    "Qaansheegtu way dhacday ka hor inta aan la bixin.",
  "wallet.svc.invoice_expired": "Qaansheegtaas way dhacday.",
  "wallet.svc.invoice_unpaid": "Qaansheegta weli lama bixin.",
  "wallet.svc.payment_unknown_after":
    "{reason} Xaaladda lacag bixinta lama yaqaan; mar kale ayaa la hubin doonaa cusbooneysiinta xigta.",
  "wallet.svc.melt_change_pending": "Qaansheegtaada waa la bixiyay.",
  "wallet.svc.melt_change_pending_body":
    "Madbacaddu weli ma soo celin khidmadda gudbinta ee aan la isticmaalin. Si toos ah ayaa loo qaadanayaa cusbooneysiinta xigta, waxbana ma lumayaan inta u dhaxaysa.",
  "wallet.svc.mint_did_not_pay":
    "Madbacaddu ma bixin qaansheegtan. Haraagaagu isma beddelin.",
  "wallet.svc.not_an_invoice": "Taasi ma aha qaansheeg Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Dheji qaansheeg bolt11 oo ku bilowda lnbc.",
  "wallet.svc.insufficient_for_invoice": "Haraagu kuma filna qaansheegtan.",
  "wallet.svc.coins_raced_invoice_body":
    "Waxba lagama jarin, qaansheegtana lama bixin. Isku day mar kale.",
  "wallet.svc.same_mint": "Dooro madbacad kale oo loo wareejiyo.",
  "wallet.svc.same_mint_body":
    "Isha iyo meesha loo wareejinayo waa isla madbacadda, sidaa darteed ma jiro wax la wareejiyo.",
  "wallet.svc.quote_failed_retried":
    "Qiimaha lama helin, isku geynta mar kale ayaa la isku dayay",
  "wallet.svc.amount_unfit_retried":
    "Qaddarku ma ekayn, isku geynta mar kale ayaa la isku dayay",
  "wallet.svc.cannot_size": "Cabbirka wareejintan lama xisaabin karin.",
  "wallet.svc.insufficient_at_mint": "Haraaga ku jira {mint} kuma filna.",
  "wallet.svc.inexact_title":
    "Qadaadiicdaadu ma samayn karaan {amount} {unit} oo sax ah internet la'aan.",
  "wallet.svc.inexact_detail":
    "Token-ka ugu yar ee aad diri karto waa {spend} {unit}. Internet la'aan baaqi ma jiro, sidaa darteed {extra} {unit} oo dheeraad ah waxay u tegaysaa qofka helaya.",
  "wallet.svc.spend_changed":
    "Diriddan hadda waxay qaadanaysaa {spend} {unit}, oo ka badan intii aad oggolaatay.",
  "wallet.svc.spend_changed_body":
    "Qadaadiicdaadu way isbeddeleen intii aad go'aansanaysay. Waxba lama dirin. Isku day mar kale si aad u aragto qaddarka cusub.",
  "wallet.svc.no_single_mint":
    "Ma jirto hal madbacad oo haysa {amount} {unit}. Hal token laguma darsami karo ecash ka yimid madbacado kala duwan: marka hore ku ururi hal madbacad, ama u dir qaddarro kala gooni ah.",
  "wallet.svc.have_tried_send":
    "Waxaad haysataa {total} {unit}, waxaadna isku dayday inaad dirto {amount}.",
  "wallet.svc.invoice_needs":
    "Qaansheegtan waxay u baahan tahay {total} {unit} oo ay ku jirto lacagta gudbinta loo reebay, adiguna waxaad haysataa {balance}.",
  "wallet.svc.nothing_to_move": "{mint} ma hayso {unit} la wareejiyo.",
  "wallet.svc.consolidate_memo": "Isku geyn laga keenay {mint}",
  "wallet.svc.cannot_size_detail":
    "Kadib khidmadda gudbinta Lightning, {from} ma wareejin karto qaddar faa'iido leh oo loo diro {to}. Isku day inaad wareejiso qaddar gaar ah oo ka yar.",
  "wallet.svc.mint_cannot": "Madbacadda {mint} ma taageerto {action}.",
  "wallet.svc.no_nut": "Madbacaddu ma sheegto inay taageerto NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "Lacag bixintaas waxay magacaabaysaa madbacad aadan isticmaalin.",
  "wallet.svc.unknown_mint_body":
    "Haddii aad aaminsan tahay, marka hore adigu ku dar madbacadda; waxba lagama sarrifo madbacad aadan dooran.",
  "wallet.svc.locked_undelivered":
    "Waxaa lagu xiray furahooda laakiin weli lama gaarsiin. Ka wadaag token-ka macaamilkan si aad u dhammaystirto.",
  "wallet.svc.swap_lost":
    "Madbacaddu weligeed ma dhammaystirin beddelkan, sidaa darteed waxba looma soo saarin.",
  "wallet.svc.mint_lost":
    "Madbacaddu way soo saartay ku shubiddan, laakiin qadaadiicdeeda dib looma dhisi karin. Haddii aad ka soo celiso erayadaada soo celinta, way soo noqonayaan.",
  "wallet.svc.swap_unreadable":
    "Beddelkan waxaa loo kaydiyay qaab aanu noocani dib u fulin karin.",
  "wallet.svc.lock_in_doubt":
    "Lacag bixintan waxaa laga yaabaa inay dhacday ama aanay dhicin.",
  "wallet.svc.lock_in_doubt_body":
    "Wax kale lama dirin. Qadaadiicda waa la hayaa ilaa madbacaddu ansixiso natiijada. Haddii ay dhacday, token-ka la xiray ayaa ka soo muuqanaya Dhaqdhaqaaqa si aad u dhiibto. Haddii kale, qadaadiicdu way soo noqonayaan.",
  "wallet.svc.send_spent_by_swap":
    "Qadaadiicdan dib ayaa loogu beddelay boorsadaada ka hor inta aan token-kan la qaadan, sidaa darteed mar dambe lama qaadan karo. Qiimaha wuxuu ku jiraa haraagaaga.",
  "wallet.svc.payment_in_doubt_body":
    "Qadaadiicda waa la hayaa ilaa madbacaddu ansixiso natiijada, taas oo mar kale la hubin doono cusbooneysiinta xigta. Qaansheegtan mar kale ha bixin ilaa waqtigaas.",
  "wallet.svc.mint_removed":
    "Madbacaddan waad ka saartay, sidaa darteed tan mar dambe lama dabagalo.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Lagu xaqiijiyay QR",
  "contacts.qr.keys_unverified": "Furayaasha waa la helay, lama xaqiijin",
  "contacts.qr.not_verified": "Weli lama xaqiijin",
  "contacts.qr.message": "Fariin",
  "contacts.qr.add": "Ku dar xiriir",
  "contacts.qr.scan_title": "Akhri koodhka QR",
  "contacts.qr.aim": "Kamaradda u jeedi koodhkooda QR",
  "contacts.qr.add_desc": "La xiriir qof aan shabagga kuugu dhowayn.",
  "contacts.qr.peer_id_hint":
    "Peer ID waa 16 xaraf. Koodhka xiriirku wuxuu ku bilowdaa airhop:.",
  "contacts.qr.or_scan": "ama akhri koodhkooda QR",
  "contacts.qr.trust_note":
    "QR aad kamaradda ku akhrido oo keliya ayaa xaqiijiya furahooda. Koodh la dhejiyay wuxuu sidaa furayaashooda, laakiin ma caddeeyo inuu iyaga ka yimid.",
  "contacts.qr.peer_id": "Peer ID ama koodhka xiriirka",
  "contacts.qr.peer_id_placeholder": "Dheji ID ama koodh xiriir",
  "contacts.qr.scan_camera_a11y": "Koodhka QR ku akhri kamaradda",
  "contacts.qr.scan_camera_desc": "Isticmaal kamaradaada",
  "contacts.qr.upload_a11y": "Ka soo geli sawir QR kaydka sawirada",
  "contacts.qr.upload": "Ka soo geli kaydka sawirada",
  "contacts.qr.upload_desc": "Dooro sawir QR oo la kaydiyay",
  "contacts.qr.scan_a11y": "Ku dar xiriir adoo akhrinaya koodh QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Dheji Peer ID 16 xaraf ah, link airhop://peer/…, ama koodh xiriir.",
  "contacts.scan.camera_label": "Oggolaanshaha kamaradda",
  "contacts.scan.camera_purpose": "koodhka QR ee xiriirka u akhrido",
  "contacts.scan.camera_needed":
    "Oggolaanshaha kamaradda ayaa loo baahan yahay si wax loo akhriyo. Weli waad ku dari kartaa Peer ID.",
  "contacts.scan.camera_failed":
    "Kamaradda lama furi karin. Xir app-yada kale ee kamaradda oo isku day mar kale.",
  "contacts.scan.photo_label": "Oggolaanshaha sawirada",
  "contacts.scan.photo_purpose": "koodh QR oo aad kaydisay u akhrido",
  "contacts.scan.photo_needed":
    "Oggolaanshaha sawirada ayaa loo baahan yahay si sawir loo doorto. Weli waad ku dari kartaa Peer ID.",
  "contacts.scan.no_qr": "Sawirkaas laguma helin koodh QR Airhop.",
  "contacts.scan.unreadable": "Sawirkaas lagama akhrin karin koodh QR.",
  "contacts.scan.bitchat_expired":
    "Koodhkaas bitchat wuu dhacay. Ka codso inay mar kale furaan koodhkooda QR.",
  "contacts.scan.tampered":
    "Koodhkan QR sax ma aha: furayaashiisu hubinta kama gudbaan. Waxaa laga yaabaa in wax laga beddelay.",
  "contacts.scan.key_conflict":
    "Horay ayaad u haysatay fure kale oo iyaga ah, sidaa darteed waxba isma beddelin. Koodhkooda fool ka fool ugu akhri si aad u beddesho.",
  "contacts.scan.already_added": "Horay ayay ugu jireen xiriiradaada",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Oggolaanshaha kamaradda ayaa la sugayaa…",
  "contacts.verify.camera_off": "Kamaraddu waa dansan tahay",
  "contacts.verify.open_settings": "Fur Dejinta",
  "contacts.verify.verified": "La xaqiijiyay",
  "contacts.verify.different": "Xiriir kale",
  "contacts.verify.scan_again": "Mar kale akhri",
  "contacts.verify.failed": "Lama xaqiijin karin",
  "contacts.verify.done": "Dhammee",
  "contacts.verify.title": "Xaqiiji {name}",
  "contacts.verify.aim": "Kamaradda u jeedi koodhkooda QR",
  "contacts.verify.camera_off_body":
    "Ka shid oggolaanshaha kamaradda Dejinta si aad QR ugu xaqiijiso.",
  "contacts.verify.match_body":
    "Furaha {name} wuu waafaqsan yahay. Waad aamini kartaa xiriirkan.",
  "contacts.verify.different_body":
    "QR-kan qof kale ayuu leeyahay. {name} ka codso inay tusaan koodhkooda.",
  "contacts.verify.tampered_body":
    "QR-kan wuxuu u eg yahay mid wax laga beddelay: furayaashiisu hubinta kama gudbaan.",
  "contacts.verify.choose_title": "Sidee baad rabtaa inaad u hubiso?",
  "contacts.verify.choose_body":
    "Labaduba waxay caddeeyaan in furayaasha taleefankan ku jira ay dhab ahaan yihiin kuwa {name}.",
  "contacts.verify.method_scan": "Kamaradda ku akhri koodhkooda",
  "contacts.verify.method_scan_sub": "Way kula joogaan",
  "contacts.verify.method_compare": "Isbarbar dhig koodh",
  "contacts.verify.method_compare_sub": "Isu akhriya wicitaan dhexdiisa",
  "contacts.verify.no_keys":
    "Weli ma jiraan furayaal xiriirkan. Fariin u dir, ama kamaradda ku akhri koodhkooda marka aad kulantaan.",
  "contacts.verify.compare_title": "Kuwan isu akhriya",
  "contacts.verify.compare_body":
    "Koodhkaaga {name} u akhri si ay ugu hubiyaan taleefankooda. Kadib isbarbar dhig koodhka ay akhriyaan iyo koodhkooda halkan ku qoran. Midkiin kastaa wuxuu kan kale ku calaamadeeyaa “la xaqiijiyay” taleefankiisa. bitchat ma muujiyo erayadan oo kale, sidaa darteed taa beddelkeeda kamaradda ku akhri koodhkooda.",
  "contacts.verify.your_code": "Koodhkaaga",
  "contacts.verify.their_code": "Koodhkooda",
  "contacts.verify.codes_match": "Koodhkoodu wuu waafaqsan yahay",
  "contacts.verify.codes_differ": "Koodhkoodu ma waafaqsana",
  "contacts.verify.codes_differ_body":
    "Furayaasha taleefankan ku jira waxaa laga yaabaa inaanay ahayn kuwa {name}. Koodhkooda fool ka fool ugu akhri ka hor intaadan aamin wadahadalkan.",
  "contacts.verify.compared_body":
    "Koodhka {name} akhriyay wuu waafaqsan yahay, sidaa darteed waxaa lagu xaqiijiyay taleefankan. Iyaguna waxay kugu calaamadeeyaan “la xaqiijiyay” taleefankooda.",

  // ---- Settings: shared chrome ----
  "settings.back": "Dib u noqo",
  "settings.opens_externally":
    "{label}, waxaa lagu furayaa meel ka baxsan app-ka",
  "settings.share_peer_id": "La wadaag Peer ID-gaaga",
  "settings.share_id_short": "La wadaag Peer ID",
  "settings.share_app": "La wadaag app-ka Airhop",
  "settings.share_app_short": "La wadaag app-ka",
  "settings.share_app_dialog": "Hel Airhop",
  "settings.share_app_unsupported": "Nuqulkan lama wadaagi karo",
  "settings.share_app_unsupported_body":
    "Nuqulkan Airhop wuxuu ku rakiban yahay qaybo badan, lamana wadaagi karo isagoo hal fayl ah. Taa beddelkeeda, nooca hal faylka ah ka soo deji GitHub Releases.",
  "settings.peer_id_sheet.title": "Peer ID-gaaga",
  "settings.peer_id_sheet.copy": "Koobiyee Peer ID-ga",
  "settings.peer_id_sheet.note":
    "Tani waxay shaqaysaa oo keliya marka aad labadiinuba ku jirtaan xadka Bluetooth. Si qof fariin kuugu soo diro meel kasta, beddelkeeda la wadaag koodhkaaga QR.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Raadi dejinta…",
  "settings.search.a11y": "Raadi dejinta",
  "settings.search.close": "Xir raadinta",
  "settings.search.clear": "Nadiifi raadinta",
  "settings.search.hint":
    "Dejin kasta ku hel magaceeda, meel kasta oo ay ku jirto.",
  "settings.search.no_results": "Ma jirto dejin ku habboon “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Guud",
  "settings.section.general_desc":
    "Astaamaha ikhtiyaariga ah, ka noqoshada dirista, lifaaqyada, dib u dejinta",
  "settings.section.privacy": "Asturnaanta iyo amniga",
  "settings.section.privacy_desc":
    "Qufulka Airhop, ogeysiisyada, dadka la xannibay",
  "settings.section.network": "Shabakadda iyo xarumaha Nostr",
  "settings.section.network_desc":
    "Internet beddel ah, xarumaha Nostr, la jaanqaadka bitchat",
  "settings.section.storage": "Kaydka iyo xogta",
  "settings.section.storage_desc": "Isticmaalka iyo kaydka ku meel gaarka ah",
  "settings.section.permissions": "Oggolaanshaha",
  "settings.section.permissions_desc":
    "Bluetooth, goobta, ogeysiisyada, kamaradda, makarafoonka",
  "settings.section.diagnostics": "Xogta farsamada",
  "settings.section.diagnostics_desc": "Xaaladda isku xirka iyo qalabka u dhow",
  "settings.section.appearance": "Qaabka",
  "settings.section.appearance_desc": "Midabaynta iyo luqadda",
  "settings.section.help": "Caawimaad iyo jawaab celin",
  "settings.section.help_desc":
    "Nala soo xiriir, soo sheeg cillad, ama akhri su'aalaha badanaa la is weydiiyo",
  "settings.section.support": "Taageero",
  "settings.section.support_desc": "Ka caawi in horumarintu sii socoto",
  "settings.section.about": "Ku saabsan",
  "settings.section.about_desc": "Nooca, isbeddelada, iyo koodhka asalka",

  // ---- Settings: group headings ----
  "settings.group.messages": "Fariimaha",
  "settings.group.media": "Lifaaqyada",
  "settings.group.reset": "Dib u dejin",
  "settings.group.always_on": "Had iyo jeer shidan",
  "settings.group.lock": "Qufulka Airhop",
  "settings.group.notifications": "Ogeysiisyada",
  "settings.group.blocked": "Kuwa la xannibay",
  "settings.group.internet": "Internet",
  "settings.group.local": "Maxalli",
  "settings.group.transports": "Hababka isku xirka",
  "settings.group.nearby": "U dhow",
  "settings.group.sync": "Isku waafajin",
  "settings.group.theme": "Midabaynta",
  "settings.group.language": "Luqadda",

  // ---- Settings: general ----
  "settings.general.undo": "Ka noqoshada dirista",
  "settings.general.undo_a11y": "Ka noqoshada dirista: {value}",
  "settings.general.quality_a11y": "Tayada dirista ka dhig {value}",
  "settings.general.undo_desc":
    "Fariinta aad dirto wax yar hay, si aad uga noqon karto inta aanay bixin",
  "settings.general.undo_off_desc": "Isla markiiba dir, ka noqosho la'aan",
  "settings.general.undo_2": "2 ilbiriqsi",
  "settings.general.undo_2_desc": "Fursad degdeg ah oo aad kaga noqoto",
  "settings.general.undo_10": "10 ilbiriqsi",
  "settings.general.undo_10_desc": "Muddada ugu dheer",
  "settings.general.quality": "Tayada dirista",
  "settings.general.quality_desc":
    "Waxay khusaysaa sawirada laga diro kamaraddaada ama kaydka sawirada. Si kastaba ha ahaatee, sawir kasta waa loo habeeyaa shabagga.",
  "settings.general.quality_low": "Hoose",
  "settings.general.quality_low_desc":
    "Sawirada ugu yar, dirista ugu dhaqsaha badan",
  "settings.general.quality_medium": "Dhexe",
  "settings.general.quality_medium_desc":
    "Faahfaahin iyo xawaare isku dheeli tiran",
  "settings.general.quality_high": "Sare",
  "settings.general.quality_high_desc": "Wuxuu hayaa faahfaahinta ugu badan",
  "settings.general.show_media": "Si toos ah u muuji lifaaqyada",
  "settings.general.show_media_desc":
    "Sawirada iyo muuqaallada waxay ka muuqdaan wadahadalka, ama waxay sugayaan inaad taabato",
  "settings.general.spam_filter": "Shaandhaynta spam-ka",
  "settings.general.spam_filter_desc":
    "Wuxuu qariyaa fariimaha guud ee dadka aad u dhaqso u qora, isku soo celiya, ama linkiyo ku daadiya. Fariimaha gaarka ah marnaba lama shaandheeyo.",
  "settings.general.reset": "Dib u deji dejinta",
  "settings.general.media_retention": "Muddada lifaaqyada la hayo",
  "settings.general.media_retention_desc":
    "Sawirada, muuqaallada, fariimaha codka ah iyo faylasha waa la tirtiraa marka muddada la doortay dhammaato",
  "settings.general.media_retention_sheet":
    "Dooro muddada lifaaqyadu ku jiraan qalabkan. Lifaaqyada la tirtiray dib looma soo celin karo.",
  "settings.general.retention_7_desc":
    "Waxa ugu yar ayaa hara. Ugu fiican haddii taleefanka laftiisu yahay khatarta.",
  "settings.general.retention_14_desc":
    "Dhexdhexaad ku habboon toddobaad ama laba oo shabakad la'aan ah.",
  "settings.general.retention_30_desc":
    "Wadahadallada ayaa muddada ugu dheer la akhriyi karaa, waxaana qalabka ku hara waxa ugu badan.",
  "settings.general.message_retention": "Fariimaha baaba'aya",
  "settings.general.message_retention_default":
    "Tirinta caadiga ah ee wadahadallada cusub",
  "settings.general.message_retention_default_desc":
    "Fariimaha tooska ah ee cusub, iyo qolalka, kanaalada iyo kooxaha taleefankan",
  "settings.general.message_retention_default_sheet":
    "Fariimaha tooska ah ee cusub waxay ku bilaabmaan tirintan, labadiinna midkiin kastaana wuu ku beddeli karaa wadahadalka. Qolalka, kanaalada iyo kooxuhu waxay raacaan taleefankan oo keliya, laga bilaabo marka fariin kasta timid. Sawir-shaashadeedka lama joojin karo, lacagaha laguugu soo diro fariin toos ahna way sii jiraan ilaa aad qaadato.",
  "settings.general.message_retention_off_desc":
    "Fariimuhu way sii jiraan ilaa aad nadiifiso wadahadalka ama aad ka baxdo",
  "settings.general.message_retention_1_desc":
    "Waxa ugu yar ayaa hara, haddii taleefanka laftiisu yahay khatarta",
  "settings.general.message_retention_7_desc":
    "Toddobaad aad ku akhrido, kadibna way baaba'aan",
  "settings.general.message_retention_30_desc":
    "Wadahadallada ayaa muddada ugu dheer la akhriyi karaa",
  "settings.general.message_retention_confirm_title":
    "Fariimaha hore ma tirtirtaa?",
  "settings.general.message_retention_confirm_1":
    "Fariimaha in ka badan 1 maalin jiray ee ku jira qolalka, kanaalada, kooxaha iyo wadahadallada laga bilaabay kanaal deegaan hadda ayaa laga tirtiri doonaa taleefankan, iyo lifaaqyadoodaba. Fariimaha kale ee tooska ah waxay hayaan tirintooda. Tan lagama noqon karo.",
  "settings.general.message_retention_confirm_7":
    "Fariimaha in ka badan 7 maalmood jiray ee ku jira qolalka, kanaalada, kooxaha iyo wadahadallada laga bilaabay kanaal deegaan hadda ayaa laga tirtiri doonaa taleefankan, iyo lifaaqyadoodaba. Fariimaha kale ee tooska ah waxay hayaan tirintooda. Tan lagama noqon karo.",
  "settings.general.message_retention_confirm_30":
    "Fariimaha in ka badan 30 maalmood jiray ee ku jira qolalka, kanaalada, kooxaha iyo wadahadallada laga bilaabay kanaal deegaan hadda ayaa laga tirtiri doonaa taleefankan, iyo lifaaqyadoodaba. Fariimaha kale ee tooska ah waxay hayaan tirintooda. Tan lagama noqon karo.",
  "settings.general.reset_desc":
    "Doorashooyinka wuxuu ku celiyaa sidoodii asalka ahayd, isagoon taaban aqoonsigaaga, fariimahaaga, xiriiradaada iyo boorsadaada",
  "settings.general.reset_title": "Dejinta dib ma u dejisaa?",
  "settings.general.reset_body":
    "Doorashooyinku waxay ku noqonayaan sidoodii asalka ahayd, oo ay ku jiraan qaabka, luqadda, ogeysiisyada, ka noqoshada dirista, iyo isku xirka (iridda, buundada, xarumaha Nostr). Qufulka Airhop, muddada fariimaha iyo lifaaqyada la hayo, badhanka internetka, Tor iyo buundooyinkiisa, iyo xaaladdaadu sidooda ayay ahaanayaan. Aqoonsigaaga, fariimahaaga, xiriiradaada iyo boorsadaada lama taabanayo.",
  "settings.general.reset_confirm": "Dib u deji",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Ilaalinta fariimihii hore",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet had iyo jeer wuu u shidan yahay fariimaha tooska ah",
  "settings.security.signed_packets": "Xirmooyinka la saxiixay",
  "settings.security.signed_packets_desc":
    "Xirmo kasta waxaa lagu saxiixay Ed25519",
  "settings.security.hide_previews": "Qari nuxurka ogeysiisyada",
  "settings.security.hide_previews_desc":
    "Diraha iyo fariinta kama muujiyo shaashadda qufulka, taas oo muujisa iyadoon taleefanka la furin",
  "settings.security.ring_alerts": "Digniinaha dawanka",
  "settings.security.ring_alerts_desc":
    "Badhanka guud ee dawanka. Marka uu dansan yahay wuxuu diidaa dawan kasta, iyadoon loo eegin waxa aad u oggolaatay xiriir kasta.",
  "settings.security.background_notice": "Ogeysiiska gadaasha",
  "settings.security.background_notice_desc":
    "Aamusi ama qari. Digniinaha fariimaha way sii shidan yihiin.",
  "settings.security.no_blocked": "Ma jiro qof la xannibay",
  "settings.security.no_blocked_desc":
    "Dadka la xannibay fariin kuuma soo diri karaan, kamana muuqan karaan qaybta “Shabag”",
  "settings.security.unblock_title": "Ka qaad xannibaadda qofkan",
  "settings.security.unblock": "Ka qaad xannibaadda",
  "settings.security.unblock_peer": "Ka qaad xannibaadda {name}",
  "settings.security.unblock_body":
    "{name} ayaa mar kale fariin kuu soo diri kara, waxayna dib uga muuqan doonaan qaybta “Shabag” marka ay kuu dhow yihiin.",
  "settings.security.app_lock": "Quful Airhop",
  "settings.security.app_lock_desc":
    "Si Airhop loo furo, waxay weydiisaa qufulka shaashadda taleefankaaga (Face ID, farasaar ama koodhka sirta). Haddii qufulka shaashadda waligiis la saaro, tani way is damisaa halkii ay Airhop kaa xiri lahayd.",
  "settings.security.app_lock_auth_prompt":
    "Caddee inaad adigu tahay si aad u shiddo qufulka Airhop",
  "settings.security.app_lock_after": "Si toos ah u quful",
  "settings.security.app_lock_after_desc":
    "Inta Airhop gadaasha ku jiri karo ka hor inta uusan mar kale ku weydiin.",
  "settings.security.lock_immediately": "Isla markiiba",
  "settings.security.lock_after_1m": "Kadib 1 daqiiqo",
  "settings.security.lock_after_5m": "Kadib 5 daqiiqo",
  "settings.security.lock_after_30m": "Kadib 30 daqiiqo",
  "settings.security.app_lock_no_screen_lock":
    "Marka hore deji qufulka shaashadda",
  "settings.security.app_lock_no_screen_lock_body":
    "Qufulka Airhop wuxuu Airhop ku furaa qufulka shaashadda taleefankaaga, taleefankanna ma laha mid. Ku dar koodh sir ah, PIN ama naqshad Dejinta taleefanka, kadibna shid tan.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Internet beddel ah",
  "settings.network.internet_desc":
    "Ku sii wad xarumaha Nostr marka dadka shabaggu ay xadka ka baxsan yihiin",
  "settings.network.internet_off_title": "Internetka ma damisaa?",
  "settings.network.internet_off_body":
    "Airhop wuxuu ku shaqayn doonaa Bluetooth oo keliya. Wuxuu joojinayaa la xiriirka xarun kasta oo Nostr ah, Tor, iridda internetka iyo buundada shabagguna way hakanayaan ilaa internetka dib loo shido. Wadahadalka Bluetooth ee u dhow wuu sii shaqaynayaa.",
  "settings.network.turn_off": "Dami",
  "settings.network.discovery": "Raadinta xarumaha Nostr ee u dhow",
  "settings.network.discovery_desc":
    "Si toos ah uga dooro 300+ xarun Nostr oo kala firirsan kuwa ugu dhow unugga goobta",
  "settings.network.discovery_needs_relay":
    "Marka hore ku dar xarun Nostr oo aad adigu dooratay",
  "settings.network.discovery_needs_relay_body":
    "Raadinta tooska ah ayaa Airhop u tilmaanta xarumaha Nostr ee ugu dhow. Damintedu macno ayay samaynaysaa oo keliya marka aad hoos ku dhejiso xarumahaaga, ee marka hore ku dar ugu yaraan mid.",
  "settings.network.custom_only_title":
    "Ma isticmaashaa xarumaha Nostr ee aad dooratay oo keliya?",
  "settings.network.custom_only_body":
    "Kanaalada deegaanka iyo buundada shabaggu way joojin doonaan inay si toos ah u doortaan xarumaha Nostr ee ugu dhow, waxayna isticmaali doonaan kuwa aad ku dartay oo keliya. Tani waxay yarayn kartaa inta aad gaari karto, waxaana laga yaabaa inaadan la kulmin isticmaalayaasha bitchat, kuwaas oo isugu yimaada xarumaha ugu dhow.",
  "settings.network.custom": "Xarumaha Nostr ee aad dooratay",
  "settings.network.custom_desc":
    "Ku dar xarumo Nostr oo aad adigu dooratay kanaalada deegaanka iyo buundada shabagga",
  "settings.network.dm_relays": "Xarumaha Nostr ee fariimaha",
  "settings.network.dm_relays_desc":
    "Fariimaha tooska ah iyo kanaalada gaarka ah had iyo jeer kuwan ayay isticmaalaan. Xarumaha Nostr ee aad dooratay ma beddelaan.",
  "settings.network.discovery_back_on":
    "Raadinta xarumaha Nostr oo mar kale shidan",
  "settings.network.discovery_back_on_body":
    "Taasi waxay ahayd xaruntii Nostr ee ugu dambaysay ee aad dooratay. Kanaalada deegaanku waxay u baahan yihiin meel ay ku daabacaan, sidaa darteed Airhop mar kale ayuu si toos ah u dooranayaa xarumaha ugu dhow.",
  "settings.network.add_relay": "Ku dar xarun Nostr",
  "settings.network.remove_relay": "Ka saar {url}",
  "settings.network.add_short": "Ku dar",
  "settings.network.relay_duplicate":
    "Xaruntaasi horeba liiskaaga ayay ku jirtaa.",
  "settings.network.relay_invalid":
    "Geli cinwaan xarun oo sax ah, tusaale ahaan relay.example.com. Port waxaa loo baahan yahay oo keliya haddii xaruntu aysan isticmaalin kan caadiga ah. Cinwaannada IP iyo magacyada maxalliga ah lama oggola.",
  "settings.network.lan": "Shabakadda maxalliga ah",
  "settings.network.lan_desc":
    "Gaar dadka ku jira isla shabakadda Wi-Fi, xitaa iPhone iyo Android dhexdooda. Qalabka kale ee shabakadda ku jira waxay arki karaan inaad isticmaalayso Airhop.",
  "settings.network.lan_searching":
    "Ma jiro qalab Airhop ah oo shabakaddan ku jira",
  "settings.network.lan_active": "Ku xiran shabakaddan",
  "settings.network.lan_unavailable": "Kuma xirna shabakad Wi-Fi",
  "settings.network.lan_permission":
    "Gelitaanka shabakadda maxalliga ah wuu u dansan yahay Airhop",
  "settings.network.lan_unsupported": "Lagama heli karo qalabkan",
  "settings.network.lan_foreground":
    "Wuu hakadaa marka Airhop gadaasha ku jiro. Bluetooth wuu sii shaqaynayaa.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Wareejin dhaqso badan oo sawiro iyo faylal ah oo u dhexeysa laba taleefan oo isku nidaam ah. Si kastaba, Bluetooth ayaa wax walba qaada.",
  "settings.network.wifi_unstable":
    "Waa la hakiyay. Wuxuu khalkhal ku hayay Wi-Fi taleefankan. Dami oo shid si aad mar kale isugu daydo.",
  "settings.network.wifi_pair": "Lammaanaynta",
  "settings.network.wifi_paired": "Qalabka la lammaaneeyay",
  "settings.network.wifi_pair_find": "Hel qalab",
  "settings.network.wifi_pair_find_desc":
    "Raadi iPhone u dhow oo is muujinaya. Labada taleefanba waxay u baahan yihiin iOS 26 ama ka dambe.",
  "settings.network.wifi_pair_show": "Muuji taleefankan",
  "settings.network.wifi_pair_show_desc":
    "U oggolow iPhone u dhow inuu helo kan. Midkiin ha raadiyo, kan kalena ha is muujiyo, isku mar.",
  "settings.network.wifi_pair_find_action": "Dooro iPhone u dhow",
  "settings.network.wifi_pair_show_action":
    "Ka dhig taleefankan mid la heli karo",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware hadda lama heli karo",
  "settings.network.wifi_pair_forget":
    "Lammaanaynta ka saar Dejinta taleefanka",
  "settings.network.bitchat": "La jaanqaadka bitchat",
  "settings.network.bitchat_desc":
    "Isla shabagga BLE ee bitchat, si buuxda ayayna isula shaqeeyaan. Tani had iyo jeer way shidan tahay, lamana demin karo.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Ku shaqee gadaasha",
  "settings.conn.background_desc":
    "Shabaggu ha sii shaqeeyo marka Airhop xiran yahay",
  "settings.conn.background_on_title": "Ma rabtaa in shabaggu sii shaqeeyo?",
  "settings.conn.background_on_body":
    "Airhop wuu sii gudbiyaa oo helaa xitaa marka uu xiran yahay, si fariimuhu u yimaadaan adigoo maqan. Android wuxuu muujiyaa ogeysiis joogto ah inta uu sidaas samaynayo.",
  "settings.conn.background_off_title":
    "Ma joojisaa shabagga marka Airhop la xiro?",
  "settings.conn.background_off_body":
    "Fariimuhu waxay iman doonaan oo keliya inta Airhop furan yahay, taleefankanna wuu joojinayaa u gudbinta dadka u dhow. Ogeysiiska joogtada ahi wuu baxayaa.",
  "settings.conn.autostart": "Si toos ah u bilow",
  "settings.conn.autostart_desc":
    "Dib u bilow shabagga marka taleefankaagu dib u bilaabmo",
  "settings.conn.autostart_on_title":
    "Ma rabtaa in Airhop bilaabmo marka taleefanku dib u bilaabmo?",
  "settings.conn.autostart_on_body":
    "Airhop wuu is bilaabaa oo dib ugu biiraa shabagga marka xigta ee taleefankaagu dib u bilaabmo, ogeysiis la'aan ilaa uu sidaas sameeyo. Shirkadaha qaar ee taleefannada sameeya way xannibaan tan haddii aadan sidoo kale ka oggolaan dejinta batariga ee iyaga u gaarka ah.",
  "settings.conn.autostart_off_title":
    "Ma joojisaa bilaabidda marka taleefanku dib u bilaabmo?",
  "settings.conn.autostart_off_body":
    "Airhop wuu xirnaanayaa marka taleefankaagu dib u bilaabmo, ilaa adigu aad furto.",
  "settings.conn.live_voice": "Cod toos ah",
  "settings.conn.live_voice_desc":
    "La hadal dadka u dhow sida raadiyaha isgaarsiinta",
  "settings.conn.live_voice_on_title": "Ma shidaysaa codka tooska ah?",
  "settings.conn.live_voice_on_body":
    "Markaad taabato oo haysato makarafoonka, codkaaga waxaa loo dirayaa qof kasta oo xadka Bluetooth ku jira inta aad hadlayso, codkoodana wuxuu ka baxaa taleefankaaga. Markaad sii dayso, isla codkaas waxaa sidoo kale loo diraa fariin cod ah.",
  "settings.conn.live_voice_off_title": "Ma damisaa codka tooska ah?",
  "settings.conn.live_voice_off_body":
    "Mar dambe si toos ah uma hadli kartid, codka tooska ah ee dadka kalena kama baxo taleefankaaga. Weli wuxuu u yimaadaa fariin cod ah.",
  "settings.conn.live_video": "Muuqaal toos ah",
  "settings.conn.live_video_desc":
    "Kamaraddaada si toos ah ugu baahi dadka u dhow, daawona kuwooda",
  "settings.conn.live_video_on_title": "Ma shidaysaa muuqaalka tooska ah?",
  "settings.conn.live_video_on_body":
    "Waxaad si toos ah uga baahin kartaa kamaradda dadka xadka Bluetooth ku jira, baahintooduna waxay ka muuqataa wadahadalladaada waxaana lagu duubaa taleefankan.",
  "settings.conn.live_video_off_title": "Ma damisaa muuqaalka tooska ah?",
  "settings.conn.live_video_off_body":
    "Mar dambe si toos ah wax uma baahin kartid, baahinta dadka kalena lama muujiyo lamana duubo. Mid gaaban weli wuxuu u yimaadaa muuqaal caadi ah.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Marinta Tor",
  "settings.conn.tor_desc":
    "Isku socodka Nostr ku mari shabakadda Tor si asturnaan dheeraad ah loo helo",
  "settings.conn.tor_on_title": "Isku socodka Nostr ma ku marisaa Tor?",
  "settings.conn.tor_on_body":
    "Xarumaha Nostr mar dambe ma arkaan cinwaankaaga IP. Isku xirku waqti dheer ayuu qaataa, fariimuhuna si gaabis ah ayay u yimaadaan. Bluetooth saameyn kuma yeelanayo.",
  "settings.conn.tor_off_title": "Ma damisaa marinta Tor?",
  "settings.conn.tor_off_body":
    "Isku socodka Nostr wuxuu dib ugu noqdaa isku xirkaaga caadiga ah, sidaa darteed xarumaha Nostr mar kale way arkaan cinwaankaaga IP. Si kastaba, Bluetooth saameyn kuma yeelanayo.",
  "settings.conn.tor_unavailable": "Marinta Tor kuma jirto noocan app-ka.",
  "settings.conn.tor_timeout":
    "Tor weli lama isku xirin. Wuu shidnaanayaa oo isku dayayaa; qaybta “Shabag” ayaa sheegi doonta marka uu Tor wax mariyo, ama haddii shabakaddani xannibayso.",
  "settings.conn.tor_failed":
    "Tor lama bilaabi karin. Isku day mar kale wax yar kadib.",
  "settings.conn.tor_bad_bridges":
    "Tor ma isticmaali karin sadarradan buundada. Hubi, ama dooro isku xir kale.",
  "settings.conn.tor_port_busy":
    "App kale ayaa isticmaalaya port-ka uu Tor u baahan yahay, inta badan app kale oo Tor wada. Xir, kadibna isku day mar kale.",
  "settings.tor.status": "Xaaladda Tor",
  "settings.tor.connection": "Isku xirka",
  "settings.tor.mode_off": "Toos",
  "settings.tor.mode_off_desc":
    "Si toos ah ayuu ugu xirmaa Tor. Kan ugu dhaqsaha badan, laakiin qof kasta oo daawanaya shabakaddan wuu arki karaa inaad isticmaasho Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Wuu qariyaa inaad isticmaasho Tor, wuuna shaqeeyaa meelaha buundooyinka laga xannibay. Kan ugu gaabiya isku xirka.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Wuu qariyaa inaad isticmaasho Tor. Wuu ka dhaqso badan yahay Snowflake, laakiin buundooyinkani waa kuwo guud, shabakadaha qaarna way xannibaan.",
  "settings.tor.mode_custom": "Buundooyin aad dooratay",
  "settings.tor.mode_custom_desc":
    "Isticmaal sadarrada buundada obfs4 ama WebTunnel ee bridges.torproject.org. Isku day tan marka kuwa kale aysan shaqayn.",
  "settings.tor.custom_placeholder": "Sadar kasta ku dheji hal sadar buundo",
  "settings.tor.custom_apply_hint":
    "Taabo meel ka baxsan sanduuqa si aad isugu xirto.",
  "settings.tor.custom_empty": "Marka hore ku dar ugu yaraan hal sadar buundo.",
  "settings.tor.recovered":
    "Tor si buuxda uma bilaabmin markii u dambaysay, sidaa darteed isku socodka internetka waa la hakiyay. Isku day mar kale, ama dami Tor si aad internetka ugu gasho la'aantiis.",
  "settings.tor.retry": "Isku day mar kale",
  "settings.conn.mint_clearnet":
    "Oggolow isku socodka madbacadda ee aan Tor marin",
  "settings.conn.mint_clearnet_desc":
    "Tor ee iOS wuxuu daboolaa Nostr oo keliya. Dansan u daa si aad u xannibto codsiyada madbacadda; ecash-ka shabagga si kastaba wuu shaqeeyaa.",
  "settings.conn.gateway": "Iridda internetka",
  "settings.conn.gateway_desc":
    "Isku xirkaaga u amaahi taleefan u dhow oo internet la'aan ah si uu weli u gaaro kanaalada deegaanka",
  "settings.conn.gateway_on_title": "Ma shidaysaa iridda internetka?",
  "settings.conn.gateway_on_body":
    "Taleefannada u dhow ee aan lahayn isku xir u gaar ah waxay fariimaha kanaalada deegaanka ku diri doonaan kuna heli doonaan kaaga. Waxay isticmaashaa xogta mobaylkaaga iyo batariga. Fariimahaasi waa qoraallo guud oo ay saxiixeen qorayaashoodu, sidaa darteed waad akhrin kartaa laakiin ma beddeli kartid waxa dhex mara.",
  "settings.conn.gateway_off_title": "Ma damisaa iridda internetka?",
  "settings.conn.gateway_off_body":
    "Taleefannada u dhow ee internet la'aanta ah mar dambe kuma gaari karaan kanaalada deegaanka kaaga. Fariimahaaga saameyn kuma yeelanayso.",
  "settings.conn.bridge": "Buundada shabagga",
  "settings.conn.bridge_desc":
    "Wadahadalka guud ee #bluetooth ee halkan ku xir dad kale oo Bluetooth ah oo xadka ka baxsan, adigoo internetka maraya",
  "settings.conn.bridge_on_title": "Ma shidaysaa buundada shabagga?",
  "settings.conn.bridge_on_body":
    "Fariimahaaga guud ee #bluetooth waxaa internetka loogu daabici doonaa xaafaddaada, si dadka ka baxsan xadka Bluetooth ay u akhriyi karaan. Taleefankaagu sidoo kale wuxuu xogtaada ku sidaa fariimaha buundada ee taleefannada u dhow. Fariimaha gaarka ah marnaba buundada lama marsiiyo, doorashada “U dhow oo keliya” ayaana fariin kasta halkan ku haysa.",
  "settings.conn.bridge_off_title": "Ma damisaa buundada shabagga?",
  "settings.conn.bridge_off_body":
    "Fariimahaaga guud ee #bluetooth mar kale waxay ku koobnaanayaan xadka Bluetooth, taleefankaaguna wuu joojinayaa sidista fariimaha buundada ee dadka kale.",
  "settings.conn.bridge_needs_location":
    "Buundada shabaggu waxay u baahan tahay goobta",
  "settings.conn.bridge_needs_location_desc":
    "Waxay xaafaddaada ka ogaataa goobtaada. Sii oggolaanshaha goobta si ay buundadu u bilaabato.",
  "settings.conn.grant_location": "Sii oggolaanshaha goobta",
  "settings.conn.grant_short": "Oggolow",
  "settings.conn.internet_off": "Internetku waa dansan yahay",
  "settings.conn.internet_off_desc":
    "Tor, buundada iyo iriddu dhammaan waxay isticmaalaan internetka. Ka shid “Internet beddel ah” qaybta “Shabakadda iyo xarumaha Nostr” si aad u isticmaasho.",
  "settings.conn.turn_on": "Shid",
  "settings.conn.turn_off": "Dami",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Isku socodka shabagga",
  "settings.storage.storage_usage": "Isticmaalka kaydka",
  "settings.storage.storage_usage_desc":
    "Fariimaha, ecash, iyo lifaaqyada kaydsan",
  "settings.storage.session_usage":
    "Tan iyo furitaanka · {sent} la diray, {received} la helay",
  "settings.storage.cache": "Kaydka ku meel gaarka ah",
  "settings.storage.cache_desc": "{size} oo lifaaqyo ah",
  "settings.storage.clear_cache": "Nadiifi kaydka lifaaqyada",
  "settings.storage.clear": "Nadiifi",
  "settings.storage.clear_title": "Lifaaqyada kaydsan ma nadiifisaa?",
  "settings.storage.clear_body":
    "Sawirada, muuqaallada, fariimaha codka ah iyo faylasha waa laga saarayaa qalabkan, kuwa la diray iyo kuwa la helayba. Dib looma soo dejin karo: fariimahoodu sidaas ayay sheegi doonaan, waxaadna diraha ka codsan kartaa inay mar kale soo diraan. Fariimaha iyo boorsada lama taabanayo.",
  "settings.storage.cleared": "Kaydka ayaa la nadiifiyay",
  "settings.storage.freed": "{size} ayaa la banneeyay.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Wuxuu helaa qalabka u dhow wuxuuna fariimaha u gudbiyaa dhexdooda. La'aantiis, shabaggu ma shaqayn karo.",
  "settings.permissions.location": "Goobta",
  "settings.permissions.location_desc":
    "Wuxuu furaa kanaalada deegaanka u dhow. La'aantiis, kanaaladaasi way xirnaanayaan, shabagga Bluetooth sidiisii ayuu u sii socdaa.",
  "settings.permissions.notifications": "Ogeysiisyada",
  "settings.permissions.notifications_desc":
    "Hel digniinaha fariimaha cusub marka Airhop uusan shaashadda ku jirin. La'aantiis, waxaad arkaysaa oo keliya marka aad furto Airhop.",
  "settings.permissions.camera": "Kamaradda",
  "settings.permissions.camera_desc":
    "Akhri koodhadhka QR oo qaad sawiro ama muuqaallo aad dirto. La'aantiis, weli waxaad la wadaagi kartaa sawirada iyo muuqaallada kaydkaaga.",
  "settings.permissions.photos": "Sawirada",
  "settings.permissions.photos_desc":
    "Ka dir sawiro kaydka sawiradaada oo kaydi lifaaqyada aad hesho. La'aantiis, weli kamaradda ayaad ku qaadi kartaa oo ku diri kartaa sawiro cusub.",
  "settings.permissions.microphone": "Makarafoonka",
  "settings.permissions.microphone_desc":
    "Duub oo dir fariimo cod ah ama isticmaal codka tooska ah. La'aantiis, fariimaha codka ah iyo codka tooska ahi ma shaqayn doonaan.",
  "settings.permissions.allow": "Oggolow oggolaanshahan",
  "settings.permissions.open_settings":
    "Fur Dejinta taleefanka si aad u beddesho oggolaanshahan",
  "settings.permissions.system": "Nidaamka",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Isku xirrada Bluetooth",
  "settings.diag.ble_links_desc":
    "Qalabka taleefankani si toos ah ugu xiran yahay",
  "settings.diag.lan": "Shabakadda maxalliga ah",
  "settings.diag.lan_desc": "Taleefannada ku jira hal shabakad Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Taleefan ilaa taleefan, router la'aan",
  "settings.diag.wifi_active": "Shaqaynaya",
  "settings.diag.wifi_unsupported": "Qalabkan ma taageero",
  "settings.diag.wifi_permission": "Oggolaansho ayaa xannibay",
  "settings.diag.wifi_unavailable": "Hadda lama heli karo",
  "settings.diag.wifi_unpaired": "Waxba lama lammaanayn",
  "settings.diag.wifi_unknown": "Sugaya raadiyaha",
  "settings.diag.relays": "Xarumaha Nostr",
  "settings.diag.relays_desc":
    "Loo isticmaalo kanaalada deegaanka iyo gaaritaanka internetka",
  "settings.diag.connected": "Ku xiran",
  "settings.diag.disconnected": "Ma xirna",
  "settings.diag.peer_direct": "Isku xir toos ah",
  "settings.diag.peer_relayed": "Laga maqlay qalab kale",
  "settings.diag.peer_relay_direct": "Qalab gudbiye · Isku xir toos ah",
  "settings.diag.peer_relay_relayed": "Qalab gudbiye · Laga maqlay qalab kale",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Akhriska calaamadda ma jiro",
  "settings.diag.no_peers": "Qofna kuma jiro xadka",
  "settings.diag.gcs_size": "Cabbirka shaandhada",
  "settings.diag.gcs_size_desc":
    "Shaandhada isku waafajinta ee ugu weyn ee la sii daayay",
  "settings.diag.fpr": "Heerka khaladka togan",
  "settings.diag.fpr_desc":
    "Inta jeer ee shaandhadu sheegto xirmo aynaan dhab ahaan haysan",
  "settings.diag.footnote":
    "Halkan waxba lagama beddeli karo. Qiimayaashan waa go'an yihiin si Airhop ula jaanqaado bitchat.",
  "settings.diag.share": "La wadaag xogta farsamada",
  "settings.diag.share_desc":
    "Faahfaahinta isku xirka iyo dejinta ee warbixinta cilladda. Fariimaha, magacyada iyo furayaasha kuma jiraan.",
  "settings.diag.share_fallback":
    "Wadaagista lama furi karin. Warbixinta ayaa la koobiyeeyay beddelkeeda.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Qaabka ka dhig {value}",
  "settings.theme.light": "Iftiin",
  "settings.theme.light_desc": "Had iyo jeer isticmaal midabada iftiinka",
  "settings.theme.dark": "Mugdi",
  "settings.theme.dark_desc": "Had iyo jeer isticmaal midabada mugdiga",
  "settings.language.en": "Ingiriisi",
  "settings.language.am": "Axmaar",
  "settings.language.ar": "Carabi",
  "settings.language.as": "Asaamiis",
  "settings.language.bn": "Bangaali",
  "settings.language.my": "Burmiis",
  "settings.language.zh_hans": "Shiinees (La fududeeyay)",
  "settings.language.zh_hant": "Shiinees (Dhaqameed)",
  "settings.language.nl": "Holandays",
  "settings.language.fil": "Filibiino",
  "settings.language.fr": "Faransiis",
  "settings.language.ka": "Joorijiyaan",
  "settings.language.de": "Jarmal",
  "settings.language.el": "Giriik",
  "settings.language.gu": "Gujaraati",
  "settings.language.ht": "Heeytiyaan Karawle",
  "settings.language.ha": "Hawsa",
  "settings.language.hi": "Hindi",
  "settings.language.id": "Indunusiyaan",
  "settings.language.it": "Talyaani",
  "settings.language.ja": "Jabaaniis",
  "settings.language.kn": "Kannadays",
  "settings.language.km": "Kamboodhian",
  "settings.language.ko": "Kuuriyaan",
  "settings.language.ku": "Kurdi (Kurmanji)",
  "settings.language.ckb": "Kurdi (Sorani)",
  "settings.language.lo": "Lao",
  "settings.language.mg": "Malagaasi",
  "settings.language.ms": "Malaay",
  "settings.language.ml": "Malayalam",
  "settings.language.mr": "Maarati",
  "settings.language.ne": "Nebaali",
  "settings.language.or": "Oodhiya",
  "settings.language.om": "Oromo",
  "settings.language.ps": "Bashtuu",
  "settings.language.fa": "Faarisi",
  "settings.language.pl": "Boolish",
  "settings.language.pt_br": "Boortaqiis (Baraasiil)",
  "settings.language.pt_pt": "Boortaqiis (Bortugaal)",
  "settings.language.pa": "Bunjaabi",
  "settings.language.ru": "Ruush",
  "settings.language.si": "Sinhala",
  "settings.language.so": "Soomaali",
  "settings.language.es": "Isbaanish",
  "settings.language.sw": "Sawaaxili",
  "settings.language.sv": "Iswiidhish",
  "settings.language.ta": "Tamiil",
  "settings.language.te": "Teluugu",
  "settings.language.th": "Taaylandays",
  "settings.language.ti": "Tigrinya",
  "settings.language.tr": "Turki",
  "settings.language.uk": "Yukreeniyaan",
  "settings.language.ur": "Urduu",
  "settings.language.vi": "Fiitnaamays",
  "settings.language.pseudo": "Luqad tijaabo ah",
  "settings.language.soon": "Dhowaan",
  "settings.language.soon_a11y": "{value}, dhowaan",
  "settings.language.set_a11y": "Luqadda ka dhig {value}",
  "settings.language.pending": "Furitaanka xiga",
  "settings.language.pending_a11y":
    "{value}, wuxuu dhaqan galayaa marka xigta ee aad furto Airhop",
  "settings.language.phone": "Luqadda taleefanka",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Hadda dib u fur",
  "settings.language.rtl_title": "Dib u fur Airhop si aad u dhammaystirto",
  "settings.language.rtl_body":
    "U beddelidda {value} waxay beddeshaa jihada akhriska, Airhop jihada wuxuu beddeli karaa oo keliya marka uu bilaabmo. Xir oo mar kale fur si aad u dhammaystirto beddelka. Waxba ma lumayaan, shabaggaaguna wuu ku xirnaanayaa ilaa aad sidaas samayso.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Khadka ku jira",
  "settings.status.online_desc": "La heli karo, is muujinaya oo raadinaya",
  "settings.status.away": "Maqan",
  "settings.status.away_desc":
    "Shabagga waa la hakiyay, ma raadinayo mana is muujinayo",
  "settings.status.invisible": "Aan muuqan",
  "settings.status.invisible_desc":
    "Laguma muujiyo Bluetooth, laakiin taleefannada uu ku xirmo Bluetooth ama Wi-Fi weli way ku arkaan",
  "settings.status.title": "Xaaladda",
  "settings.status.set_a11y": "Xaaladda ka dhig {value}",
  "settings.status.edit": "Wax ka beddel xaaladda",
  "settings.status.desc": "Dooro sida aad uga muuqato shabagga.",
  "settings.transfer.identity": "Aqoonsiga iyo furayaasha",
  "settings.transfer.identity_desc":
    "Peer ID-gaaga, magacaaga isticmaale, iyo xiriiradaada",
  "settings.transfer.chats": "Wadahadallada iyo taariikhda",
  "settings.transfer.chats_desc":
    "Wadahadallada, kooxaha, iyo kanaalada aad ku biirtay",
  "settings.transfer.chats_without":
    "Qolalkaaga iyo kooxahaaga, fariimahooda la'aantood",
  "settings.transfer.wallet": "Haraaga boorsada",
  "settings.transfer.wallet_desc": "Ecash iyo taariikhda macaamilka",
  "settings.transfer.title": "Wareejinta taleefan cusub",
  "settings.transfer.desc":
    "U wareeji aqoonsigaaga, wadahadalladaada iyo boorsadaada qalab kale",
  "settings.transfer.intro":
    "Taleefanka cusub, fur Airhop oo dooro “Ka soo wareeji taleefan kale”. Labada taleefanba waxay u baahan yihiin isla Wi-Fi ama hotspot, ma aha internet.",
  "settings.transfer.erase_note":
    "Marka taleefanka cusubi wax walba helo, taleefankan waa la masaxayaa. Sawirada iyo faylasha lama wareejiyo.",
  "settings.transfer.auth_prompt":
    "Caddee inaad adigu tahay si aad u wareejiso aqoonsigaaga",
  "settings.transfer.scan_title": "Akhri koodhka ku yaal taleefankaaga cusub",
  "settings.transfer.aim":
    "Kamaradda u jeedi koodhka ku yaal taleefankaaga cusub",
  "settings.transfer.wrong_code":
    "Kaasi waa koodh xiriir. Akhri koodhka ku yaal taleefankaaga cusub.",
  "settings.transfer.camera_off_body":
    "Ka oggolow kamaradda Dejinta si aad u akhrido koodhka ku yaal taleefankaaga cusub.",
  "settings.transfer.confirm_title": "Ma u wareejisaa taleefankan?",
  "settings.transfer.verify_body":
    "Taleefankaaga cusubi waa inuu muujiyaa isla erayadan. Wax walba oo halkan ku jira ayaa loo wareejinayaa, kadibna taleefankan waa la masaxayaa.",
  "settings.transfer.confirm_cta": "Wareeji",
  "settings.transfer.waiting_confirm": "Ku ansixi taleefankaaga cusub",
  "settings.transfer.connecting": "Isku xirka taleefankaaga cusub ayaa socda",
  "settings.transfer.connecting_hint":
    "Haddii taleefankani codsado inuu qalab ka helo shabakaddaada maxalliga ah, oggolow.",
  "settings.transfer.sending": "Waa la wareejinayaa {percent}%",
  "settings.transfer.keep_open":
    "Labada taleefanba Airhop ku hay oo furan ilaa ay tani dhammaato.",
  "settings.transfer.finishing": "Waa la dhammaystirayaa taleefankaaga cusub",
  "settings.transfer.erasing": "Taleefankan waa la masaxayaa",
  "settings.transfer.done_title": "La wareejiyay",
  "settings.transfer.done_body":
    "Aqoonsigaagu hadda wuxuu ku jiraa taleefankaaga cusub, taleefankanna waa la masaxay.",
  "settings.transfer.failed_title": "Wareejintu ma dhammaan",
  "settings.transfer.failed_unreachable":
    "Lama gaari karin taleefankaaga cusub. Labada taleefanba geli isla Wi-Fi, ama midkood ka shid hotspot, kan kalena ku xir.",
  "settings.transfer.failed_permission":
    "Airhop wuxuu u baahan yahay gelitaanka shabakadda maxalliga ah si uu u gaaro taleefankaaga cusub. Ka oggolow Dejinta, kadibna isku day mar kale.",
  "settings.transfer.failed_wrong_phone":
    "Taleefanka jawaabay ma aha kii aad koodhkiisa akhriday.",
  "settings.transfer.failed_incompatible":
    "Taleefankaaga cusub wuxuu wataa nooc hore oo Airhop ah. Cusbooneysii, kadibna isku day mar kale.",
  "settings.transfer.failed_canceled":
    "Wareejinta waa laga joojiyay taleefankaaga cusub.",
  "settings.transfer.failed_storage":
    "Taleefankaaga cusub ma kaydin karin wax walba.",
  "settings.transfer.failed_interrupted":
    "Isku xirku wuu go'ay ka hor inta aan wax walba la dirin.",
  "settings.transfer.unchanged":
    "Waxba lama wareejin, taleefankanna sidii hore ayuu u shaqaynayaa.",
  "settings.transfer.unconfirmed_title": "Wareejintu ma dhammaatay?",
  "settings.transfer.unconfirmed_body":
    "Taleefankan wuu ka go'ay kaaga cusub ka hor inta uusan ansixin. Haddii taleefankaaga cusubi muujiyo magacaaga, masax taleefankan. Haddii kale, sii isticmaal kan oo isku day mar kale.",
  "settings.transfer.erase_cta": "Masax taleefankan",
  "settings.transfer.keep_cta": "Sii isticmaal taleefankan",
  "settings.qr.permission_label": "Oggolaanshaha sawirada",
  "settings.qr.permission_purpose": "koodhkaaga QR u kaydiso",
  "settings.qr.saved": "La kaydiyay",
  "settings.qr.saved_body":
    "Koodhka QR waxaa lagu kaydiyay kaydka sawiradaada.",
  "settings.qr.save_failed": "Lama kaydin karin",
  "settings.qr.save_failed_body":
    "Koodhka QR lama kaydin karin. Isku day mar kale.",
  "settings.qr.share_message": "Igu dar Airhop",
  "settings.qr.share_body":
    "Igu dar Airhop — fariimo gaar ah oo shabag ah, oo internet la'aan ku shaqeeya.",
  "settings.qr.show_short": "Muuji QR",
  "settings.qr.title": "Koodhkaaga QR",
  "settings.qr.note":
    "Kani wuxuu ka kooban yahay furayaashaada guud, kuwaas oo u oggolaanaya dadka kale inay fariin kuu soo diraan meel kasta. La wadaag oo keliya dadka aad aaminsan tahay. Isma beddelayo ilaa aad masaxdo aqoonsigaaga.",
  "settings.qr.code_label": "Koodhka xiriirka",
  "settings.qr.copy_code": "Koobiyee koodhka xiriirka",
  "settings.qr.share": "La wadaag koodhka QR",
  "settings.qr.share_short": "La wadaag QR",
  "settings.qr.download": "Soo deji koodhka QR",
  "settings.qr.download_short": "Soo deji QR",
  "settings.qr.show": "Muuji koodhka QR",
  "settings.wipe.trigger": "Bilow masaxidda degdegga ah",
  "settings.wipe.trigger_desc":
    "Saddex jeer taabo si aad isla markiiba u masaxdo adigoon ansixin",
  "settings.wipe.title": "Masaxid degdeg ah",
  "settings.wipe.now": "Hadda masax",
  "settings.wipe.desc":
    "Isla markiiba burburi dhammaan furayaasha, fariimaha, iyo ecash-ka",
  "settings.wipe.body":
    "Tani isla markiiba waxay burburin doontaa dhammaan furayaashaada, fariimahaaga, iyo ecash-kaaga. Tan lagama noqon karo. Sawirada aad ku kaydisay kaydka sawirada halkaas ayay ku harayaan.",
  "settings.wipe.in_progress": "Waa la masaxayaa",
  "settings.wipe.in_progress_body":
    "Waxaa la burburinayaa furayaashaada, fariimahaaga iyo faylashaada. Tani waxay qaadanaysaa dhowr ilbiriqsi, waxayna iskeed u dhammaanaysaa haddii app-ka la xiro.",
  "settings.wipe.keys_failed": "Furayaasha lama burburin karin",
  "settings.wipe.keys_failed_body":
    "Fariimahaaga, xiriiradaada iyo boorsadaada way baaba'een, laakiin qalabku wuu diiday inuu sii daayo furayaashaada. Fur qalabka, kadibna dib u fur Airhop si aad u dhammaystirto masaxidda.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Nala soo xiriir",
  "settings.help.contact_a11y": "U dir iimayl {address}",
  "settings.help.bug": "Soo sheeg cillad",
  "settings.help.bug_desc": "Ka fur warbixin GitHub",
  "settings.help.bug_a11y": "Ku soo sheeg cillad GitHub",
  "settings.help.faq": "Su'aalaha badanaa la is weydiiyo",
  "settings.help.faq_desc": "Jawaabaha su'aalaha caadiga ah",
  "settings.help.faq_a11y": "Fur su'aalaha badanaa la is weydiiyo",
  "settings.help.terms_desc": "Sida Airhop loo isticmaali karo",
  "settings.help.terms_a11y": "Fur shuruudaha adeegga",
  "settings.help.privacy_desc": "Waxa aannaan ururin",
  "settings.help.privacy_a11y": "Fur Siyaasadda asturnaanta",

  // ---- Settings: support ----
  "settings.support.card": "Kaar ama UPI",
  "settings.support.card_desc":
    "Bangiga internetka iyo boorsooyinka, adduunka oo dhan",
  "settings.support.card_a11y":
    "Ku taageer kaar, UPI, bangiga internetka, ama boorso",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Bil kasta ama hal mar, khidmad madal la'aan",
  "settings.support.sponsors_a11y": "Ku taageer GitHub Sponsors",
  "settings.support.note":
    "Airhop waxaan ku dhisaa waqtigayga firaaqada ah. Ma jiraan maalgashadayaal iyo xayeysiis toona. Haddii uu ku anfacayo, tabarucaadu wax weyn ayay ka tartaa sii socodsiinta horumarinta. Si kastaba, astaan kasta way sii ahaanaysaa bilaash.",

  // ---- Settings: about and version ----
  "settings.about.version": "Nooca",
  "settings.about.version_desc": "Nooca hadda",
  "settings.about.version_a11y": "Eeg nooca oo hubi cusbooneysiinta",
  "settings.about.release_notes": "Qoraallada nooca",
  "settings.about.release_notes_desc": "Waxa cusub ee nooca ugu dambeeyay",
  "settings.about.release_notes_a11y":
    "Ka fur qoraallada nooca ugu dambeeyay GitHub",
  "settings.about.source": "Koodhka asalka",
  "settings.about.source_a11y": "Ka fur koodhka asalka GitHub",
  "settings.about.licenses": "Liisannada isha furan",
  "settings.about.open_repo": "Fur kaydka koodhka {name}",
  "settings.about.licenses_desc": "Maktabadaha isha furan ee dhinac saddexaad",
  "settings.about.licenses_a11y": "Eeg liisannada dhinac saddexaad",
  "settings.version.codename": "Magaca nooca",
  "settings.version.check": "Hubi cusbooneysiinta",
  "settings.version.credit": "Waxaa {heart} ku sameeyay {author}",
  "settings.version.heart_a11y": "jacayl",
  "settings.version.number": "Nooca {version}",
  "settings.version.released_under": "Lagu sii daayay {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} waa {size}, oo ka badan xadka {cap}.",
  "transfer.failed.malformed":
    "Lifaaq ayaa yimid isagoo xumaaday, lamana furi karin. Ka codso inay mar kale soo diraan.",
  "transfer.failed.unsupported_type":
    "Lifaaq ayaa yimid isagoo ah qaab uusan app-kani furi karin.",
  "transfer.failed.type_mismatch":
    "Lifaaq waa la diiday: waxa ku jira kuma habboona nooca faylka uu sheegtay.",
  "transfer.failed.storage":
    "Lifaaq ayaa yimid laakiin lama kaydin karin. Hubi booska bannaan ee kaydkaaga.",
  "transfer.badge.waiting": "Sugaya · {name}",
  "transfer.badge.sending": "Diraya {name}",
  "transfer.badge.receiving": "Helaya {name}",
  "transfer.kind.photo": "Sawir",
  "transfer.kind.video": "Muuqaal",
  "transfer.kind.voice": "Fariin cod ah",
  "transfer.this.photo": "Sawirkan",
  "transfer.this.video": "Muuqaalkan",
  "transfer.this.voice": "Fariintan codka ah",
  "transfer.this.file": "Faylkan",
  "transfer.kind.document": "Dukumenti",
  "transfer.kind.voice_preview": "Fariin cod ah",
  "transfer.kind.photo_preview": "Sawir",
  "transfer.kind.video_preview": "Muuqaal",
  "transfer.kind.document_preview": "Dukumenti",

  // ---- System notifications ----
  "notif.channel.messages": "Fariimaha",
  "notif.channel.nearby": "Dadka u dhow",
  "notif.channel.nearby_desc":
    "Ogeysiis mar mar ah marka shabaggu helo dad ku jira xadka Bluetooth.",
  "notif.channel.ring": "Dawan",
  "notif.channel.ring_desc":
    "Digniinaha xiriirada aad u oggolaatay inay dawan kuu garaacaan.",
  "notif.nearby.body":
    "Hadda xadka Bluetooth ayay ku jiraan. Taabo si aad u furto shabagga.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Qof",
  "notif.notice_urgent": "Baaq degdeg ah · {content}",
  "notif.notice": "Baaq · {content}",
  "notif.incoming_file": "Fayl soo socda",
  "notif.preview.photo": "📷 Sawir",
  "notif.preview.voice": "🎤 Fariin cod ah",
  "notif.preview.video": "🎥 Muuqaal",
  "notif.preview.document": "📄 Dukumenti",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Fariin cusub",
  "notif.hidden.channel": "Dhaqdhaqaaq cusub",
  "notif.hidden.mention": "Waa lagu xusay",
  "notif.mention.title": "{sender} ayaa ku xusay",
  "notif.ring.hidden": "Dawan",
  "notif.ring.title": "{sender} ayaa dawan kuu garaacaya",
  "notif.ring.body": "Eeg fariimahaaga",
  "notif.action.reply": "Jawaab",
  "notif.action.send": "Dir",
  "notif.action.mark_read": "U calaamadee la akhriyay",
  "notif.reply.failed_title": "Lama dirin",
  "notif.reply.failed_body":
    "Jawaabta aad {chat} u qortay lama dirin. Fur wadahadalka si aad mar kale isugu daydo.",
  "notif.reply.held_title": "Sugaya in la diro",
  "notif.reply.held_body":
    "Jawaabta aad {chat} u qortay waa la diri doonaa marka Airhop shaqeeyo.",
  "notif.reply.cut_title": "Qayb ahaan la diray",
  "notif.reply.cut_body":
    "Jawaabta aad {chat} u qortay aad bay u dheerayd, sidaa darteed dhammaadkeedii lama dirin.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} daqiiqo ka hor",
    other: "{count} daqiiqo ka hor",
  },
  "format.hours_ago": {
    one: "{count} saacad ka hor",
    other: "{count} saacadood ka hor",
  },
  "format.days_ago": {
    one: "{count} maalin ka hor",
    other: "{count} maalmood ka hor",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} aan la akhrin",
    other: "{label}, {count} aan la akhrin",
  },
  "a11y.new_count": {
    one: "{label}, {count} cusub",
    other: "{label}, {count} cusub",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Muuji {count} kale",
    other: "Muuji {count} kale",
  },
  "chat.channels.show_more_a11y": {
    one: "Muuji {count} kanaal caadi ah oo kale",
    other: "Muuji {count} kanaal caadi ah oo kale",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} aan la akhrin",
    other: "{count} aan la akhrin",
  },
  "chat.presence.active": {
    one: "{count} firfircoon",
    other: "{count} firfircoon",
  },
  "chat.presence.nearby": {
    one: "{count} u dhow",
    other: "{count} u dhow",
  },
  "chat.presence.members": {
    one: "{count} xubin",
    other: "{count} xubnood",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Koox gaar ah  ·  {count} xubin",
    other: "Koox gaar ah  ·  {count} xubnood",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ayaa haray",
    other: "{count} ayaa haray",
  },
  "chat.thread.queued_more": {
    one: "{count} kale oo sugaya in la diro",
    other: "{count} kale oo sugaya in la diro",
  },
  "chat.thread.across_bridge": {
    one: "{count} qof oo buundada dhinaceeda kale jooga",
    other: "{count} qof oo buundada dhinaceeda kale jooga",
  },
  "chat.thread.go_back_unread": {
    one: "Dib u noqo, {count} aan la akhrin",
    other: "Dib u noqo, {count} aan la akhrin",
  },
  "chat.thread.notices_new": {
    one: "Baaqyada kanaalkan, {count} cusub",
    other: "Baaqyada kanaalkan, {count} cusub",
  },
  "chat.thread.jump_latest_new": {
    one: "U bood fariinta ugu dambaysay, {count} cusub",
    other: "U bood fariinta ugu dambaysay, {count} cusub",
  },
  "chat.board.urgent_many": {
    one: "{count} baaq degdeg ah oo cusub · fur “Baaqyo”",
    other: "{count} baaq degdeg ah oo cusub · fur “Baaqyo”",
  },
  "chat.select.count": {
    one: "{count} la doortay",
    other: "{count} la doortay",
  },
  "chat.select.forward": {
    one: "U gudbi {count} fariin",
    other: "U gudbi {count} fariimood",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{reachable} ka mid ah {count} xubin ayaa la gaari karaa",
    other: "{reachable} ka mid ah {count} xubnood ayaa la gaari karaa",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} hadlaya",
    other: "{count} hadlaya",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "Ku dar {count}",
    other: "Ku dar {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "wuu libdhayaa {count} saacad kadib",
    other: "wuu libdhayaa {count} saacadood kadib",
  },
  "chat.notices.fades_in_days": {
    one: "wuu libdhayaa {count} maalin kadib",
    other: "wuu libdhayaa {count} maalmood kadib",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} ogeysiis ayaa ku jira liiskan. Nadiifintu halkan oo keliya ayay ka saartaa, fariintuna way ku sii jirtaa wadahadalkeeda iyadoon la akhrin. U calaamadaynta dhammaan sidii la akhriyay labadaba way nadiifisaa.",
    other:
      "{count} ogeysiis ayaa ku jira liiskan. Nadiifintu halkan oo keliya ayay ka saartaa, fariimuhuna way ku sii jiraan wadahadalladooda iyagoon la akhrin. U calaamadaynta dhammaan sidii la akhriyay labadaba way nadiifisaa.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Nadiifi {count} ogeysiis",
    other: "Nadiifi dhammaan {count} ogeysiis",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Qol guud wuxuu muujiyaa oo keliya {count} fariin oo isku xigta oo hal qof ka timid, sidaa darteed inta kale way lumi lahaayeen. U gudbi in ka yar markiiba.",
    other:
      "Qol guud wuxuu muujiyaa oo keliya {count} fariimood oo isku xigta oo hal qof ka timid, sidaa darteed inta kale way lumi lahaayeen. U gudbi in ka yar markiiba.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Buundada shabagga oo shidan · {count} qof oo buundada dhinaceeda kale jooga",
    other:
      "Buundada shabagga oo shidan · {count} qof oo buundada dhinaceeda kale jooga",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} qof oo xadka ku jira",
    other: "{count} qof oo xadka ku jira",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} tallaabo u jira",
    other: "{count} tallaabo u jira",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Khidmadaha markii ugu dambaysay waxaa la hubiyay {count} maalin ka hor. Haddii madbacaddani tan iyo markaas kordhisay khidmaddeeda, dirista waxay ku kici kartaa wax yar oo dheeraad ah.",
    other:
      "Khidmadaha markii ugu dambaysay waxaa la hubiyay {count} maalmood ka hor. Haddii madbacaddani tan iyo markaas kordhisay khidmaddeeda, dirista waxay ku kici kartaa wax yar oo dheeraad ah.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Haraaga waxaa loo kala qaybiyay {count} madbacad. Isugu keen hal madbacad.",
    other:
      "Haraaga waxaa loo kala qaybiyay {count} madbacadood. Isugu keen hal madbacad.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} aan la ansixin",
    other: "{count} aan la ansixin",
  },
  "wallet.mint.remove_pending": {
    one: "{count} lacag bixin oo ku jirta {mint} weli ma dhammaystirmin. Ka saarista madbacadda way ka tagaysaa, iyo wax kasta oo ay weli soo celin lahayd.",
    other:
      "{count} lacag bixin oo ku jira {mint} weli ma dhammaystirmin. Ka saarista madbacadda way ka tagaysaa, iyo wax kasta oo ay weli soo celin lahaayeen.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} ku shubid oo sugaysa in lacagta la bixiyo. Mar kale ayaa la hubiyaa mar kasta oo app-ka la furo.",
    other:
      "{count} ku shubid oo sugaya in lacagta la bixiyo. Mar kale ayaa la hubiyaa mar kasta oo app-ka la furo.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Waxaa {mints} laga soo celiyay {count} qadaadiic aan la isticmaalin.",
    other:
      "Waxaa {mints} laga soo celiyay {count} qadaadiic aan la isticmaalin.",
  },
  "wallet.backup.already_held": {
    one: "{count} qadaadiic oo la helay horeba boorsadan ayay ku jirtay, sidaa darteed mar kale lama tirin.",
    other:
      "{count} qadaadiic oo la helay horeba boorsadan ayay ku jireen, sidaa darteed mar kale lama tirin.",
  },
  "wallet.backup.already_spent": {
    one: "{count} qadaadiic ayaa la helay laakiin horeba waa la isticmaalay, sidaa darteed waxba laguuma darin. Taasi waa caadi: qadaadiic kasta oo aad weligaa isticmaashay weli waxay ku jirtaa diiwaannada madbacaddu hayso.",
    other:
      "{count} qadaadiic ayaa la helay laakiin horeba waa la isticmaalay, sidaa darteed waxba laguuma darin. Taasi waa caadi: qadaadiic kasta oo aad weligaa isticmaashay weli waxay ku jirtaa diiwaannada madbacaddu hayso.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} qadaadiic horeba waa la isticmaalay, waana la saaray.",
    other: "{count} qadaadiic horeba waa la isticmaalay, waana la saaray.",
  },
  "wallet.activity.show_more": {
    one: "Muuji {count} kale",
    other: "Muuji {count} kale",
  },
  "wallet.activity.show_more_a11y": {
    one: "Muuji {count} lacag bixin oo kale",
    other: "Muuji {count} lacag bixin oo kale",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ilbiriqsi",
    other: "{count} ilbiriqsi",
  },
  "settings.general.retention_days": {
    one: "{count} maalin",
    other: "{count} maalmood",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} ka mid ah {max} ayaa lagu daray",
    other: "{count} ka mid ah {max} ayaa lagu daray",
  },
  "settings.network.relay_limit": {
    one: "Waxaad ku dari kartaa {count} xarun. Ka saar si aad mid kale ugu darto.",
    other:
      "Waxaad ku dari kartaa {count} xarumood. Ka saar mid si aad mid kale ugu darto.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} isku xir raadiyo oo furan",
    other: "{count} isku xir raadiyo oo furan",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} wareejin",
    other: "{count} wareejin",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} boqolkiiba. Fur wadahadalka.",
    other: "{label}, {count} boqolkiiba. Fur wadahadalka.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Qof ayaa u dhow",
    one: "{count} qof ayaa u dhow",
    other: "{count} qof ayaa u dhow",
  },
};

export const so = { strings, plurals };

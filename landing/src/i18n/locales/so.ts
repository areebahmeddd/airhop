import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "Ku noqo bogga hore",
  "common.last_updated": "Markii ugu dambeysay ee la cusbooneysiiyay: {date}",
  "common.swipe": "u jiid si aad u sahamiso",

  "nav.aria": "Hagaha guud",
  "nav.home": "Bogga hore ee Airhop",
  "nav.skip": "U bood nuxurka",
  "nav.architecture": "Naqshadda",
  "nav.whitepaper": "Warqadda cad",
  "nav.faq": "Su'aalaha",

  "footer.aria": "Cagta bogga",
  "footer.tagline": "Isgaarsiin shabag oo gaar ah",
  "footer.group.download": "Soo dejin",
  "footer.group.resources": "Kheyraadka",
  "footer.group.social": "Baraha bulshada",
  "footer.group.legal": "Sharci",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "Naqshadda",
  "footer.link.brand": "Xirmada astaanta",
  "footer.link.blog": "Bloog",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "Shuruudaha adeegga",
  "footer.link.privacy": "Siyaasadda arrimaha gaarka ah",
  "footer.link.license": "Liisanka mashruuca",
  "footer.credit": "© Waxaa {heart} ku sameeyay {author}",

  "settings.language.label": "Luqadda",
  "settings.language.suggestion": "Boggan ku eeg af-Soomaali",
  "settings.language.dismiss": "Iska daa",
  "settings.theme.group": "Midabaynta",
  "settings.theme.light": "Midabaynta iftiinka",
  "settings.theme.dark": "Midabaynta mugdiga",

  "home.hero.release": "Siidaynta ugu dambeysay",
  "home.hero.title": "Fariimo shaqeeya internet la'aan.",
  "home.hero.body":
    "Taleefannada u dhow waxay sameeyaan shabag Bluetooth ah oo gudbiya fariimahaaga, iyagoo laga sireeyay dhinac ilaa dhinac. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "Server la'aan",
  "home.hero.body.no_accounts": "akoon la'aan",
  "home.hero.body.no_tracking": "raadraac la'aan",
  "home.hero.download": "Soo deji app-ka",
  "home.hero.group.mobile": "Taleefan",
  "home.hero.group.other": "Kale",
  "home.hero.option.zapstore": "Lagu saxiixay Nostr",
  "home.hero.option.apk": "Soo dejin toos ah",
  "home.hero.option.soon": "Dhawaan",
  "home.hero.option.relay": "Qalab gudbiye",
  "home.hero.badges":
    "Liisanka MIT · Bilaash oo isha furan · Wuxuu la shaqeeyaa bitchat",

  "home.about.eyebrow": "Waa maxay Airhop",
  "home.about.title":
    "Inta badan app-yadu waxay ku tiirsan yihiin server dhexe.",
  "home.about.sub":
    "Server-ka waa la dabagali karaa, la xiri karaa, ama la xannibi karaa. Airhop ma laha mid, markaa ma jirto shirkad la cadaadiyo iyo adeeg la xiro midna.",
  "home.about.card": "Dulmar farsamo",
  "home.about.link.mesh": "shabagga Bluetooth Low Energy",
  "home.about.link.wire_protocol": "borotokoolka isgaarsiinta",
  "home.about.link.security_model": "qaabka amnigiisa",
  "home.about.body.built":
    "Airhop waa app isha furan oo ku shaqeeya nidaamyo kala duwan, oo loogu talagalay fariimo la sireeyay oo qof ilaa qof ah, kuna socda {mesh}. Waxaa lagu dhisay aasaaska {bitchat}, isagoo dib u adeegsanaya {wire_protocol} iyo {security_model}. Wuxuu shaqeeyaa internet la'aan buuxda, fariimuhuna si iskood ah ayay ugu gudbaan qalabka u dhow (qiyaastii 30 ilaa 50 mitir tallaabo kasta gudaha, in ka badan meel bannaan), ilaa 7 tallaabo.",
  "home.about.body.identity":
    "Aqoonsigaagu waa lammaane fure {ed25519} ah oo lagu sameeyay qalabkaaga laguna kaydiyay {ios_keychain} ama {android_keystore}. Ma jiraan akoon, diiwaangelin, ama wax taabta server, markaa tirtiridda app-ka kama tagto wax adiga kugu xira.",
  "home.about.body.crypto":
    "Kalfadhi kasta wuxuu adeegsadaa borotokoolka {noise} si gacan qaad la xaqiijiyay loo sameeyo. Fariimaha tooska ah ee socda waxay adeegsadaan algorithm-ka {ratchet}, markaa fure goor dambe soo baxa ma furi karo fariimihii hore loo diray. Masaxidda degdegga ah waxay burburisaa dhammaan furayaasha iyo fariimaha wax ka yar hal ilbiriqsi.",
  "home.about.body.internet":
    "Marka adiga iyo xiriir aad ka baxsan tihiin xadka Bluetooth, xarumaha {nostr} waxay noqdaan buundo internet, iyagoo adeegsanaya fariimo toos ah oo hadiyad ahaan loo duubay, qaabka {nip17}, markaa shabaggu wuxuu gaaraa adduunka oo dhan mar kasta oo aad labadiinuba khadka ku jirtaan. Taageerada {tor} waxay diyaar ku tahay iOS iyo Android labadaba, iyadoo la adeegsanayo {arti}, oo leh buundooyinka {obfs4}, {snowflake} iyo {webtunnel} ee shabakadaha xannibaya Tor.",
  "home.about.optional.title":
    "Airhop wuxuu leeyahay astaamo ikhtiyaari ah oo aad shidi karto:",
  "home.about.optional.payments.label": "Lacag bixin internet la'aan:",
  "home.about.optional.payments.body":
    "Lacag ku dir oo ku hel shabagga adigoo adeegsanaya borotokoolka {ecash} ee {cashu}.",
  "home.about.body.compatible":
    "Airhop wuxuu la jaanqaadaa bitchat heerka borotokoolka. Qalab Airhop iyo qalab bitchat oo isku shabag ku jira si iskood ah ayay isu helaan, waxayna isweydaarsan karaan fariimo iyagoon wax dejin ah u baahnayn.",

  "home.situations.eyebrow": "Marka aad u baahato",
  "home.situations.title": "Maalinta isgaarsiintu go'do.",
  "home.situations.sub":
    "Masiibooyin dabiici ah, go'itaanka internetka, mudaaharaadyo waaweyn, ama dhammaad toddobaad caadi ah oo xadka ka baxsan.",
  "home.situations.disaster.label": "Masiibo",
  "home.situations.disaster.line":
    "Munaaradaha way dumeen. Baaq looxa saaran wuxuu gaaraa qof kasta oo ag mara.",
  "home.situations.offgrid.label": "Meel fog",
  "home.situations.offgrid.line":
    "Laba maalmood oo socod ah. Calaamaddii ugu dambeysay shalay ayay baaba'day.",
  "home.situations.protest.label": "Mudaaharaad",
  "home.situations.protest.line":
    "Koodhka QR ee warqad ku yaal wuxuu furaa kanaal la sireeyay oo loogu talagalay socodka.",
  "home.situations.festival.label": "Dabaaldeg",
  "home.situations.festival.line":
    "Calaamad ma jirto goobta. Fariimuhu waxay ka gudbaan taleefannada dad aan la aqoon.",

  "home.showcase.eyebrow": "Eeg app-ka",
  "home.showcase.title": "App fariimeed caadi ah, internet la'aan.",
  "home.showcase.sub":
    "Wadahadallo, kanaalo, boorso, iyo aqoonsi. Wax la yaqaan dushiisa, iyo shabag hoosta ka shaqeynaya.",
  "home.showcase.mesh.title": "Shabag",
  "home.showcase.mesh.caption":
    "Qof kasta oo xadka ku jira, loo kala dhigay sida ay kuugu dhow yihiin. Cidna looma baahna in marka hore lagu daro.",
  "home.showcase.mesh.alt":
    "Shaashadda “Shabag” ee app-ka Airhop, oo muujinaysa afar qof oo u dhow oo radar loogu kala dhigay xoogga calaamadda.",
  "home.showcase.chats.title": "Wadahadallo",
  "home.showcase.chats.caption":
    "Wadahadallo caadi ah. Taleefannada fariin kasta gudbiya ma furi karaan.",
  "home.showcase.chats.alt":
    "Wadahadal toos ah oo Airhop ah xilli korontadu go'day, oo saddex taleefan lagu gudbiyay.",
  "home.showcase.channels.title": "Kanaalo",
  "home.showcase.channels.caption":
    "Qolal guud oo u yar sida hal waddo ama u ballaaran sida aag, oo u furan qof kasta oo halkaas jooga.",
  "home.showcase.channels.alt":
    "Shaashadda “Wadahadallo” ee app-ka Airhop, oo taxaysa kanaalo guud oo loo xaddiday waddo, xaafad, magaalo, iyo aag.",
  "home.showcase.wallet.title": "Boorso",
  "home.showcase.wallet.caption":
    "U dhiib ecash qofka kuu dhow adigoo Bluetooth maraya, iyadoo aan labada taleefanba khadka ku jirin.",
  "home.showcase.wallet.alt":
    "Shaashadda boorsada ee app-ka Airhop, oo muujinaysa haraaga ecash oo Bluetooth lagu diri karo.",
  "home.showcase.identity.title": "Aqoonsi",
  "home.showcase.identity.caption":
    "Diiwaangelin la'aan, lambar taleefan la'aan, iimayl la'aan. Fure keliya, oo ku nool taleefankaaga oo keliya.",
  "home.showcase.identity.alt":
    "Shaashadda “Adiga” ee app-ka Airhop, oo muujinaysa aqoonsi qalabka lagu sameeyay oo aan akoon lahayn.",

  "home.how.eyebrow": "Sida uu u shaqeeyo",
  "home.how.title": "Shabaggu isagaa is sameeya.",
  "home.how.sub":
    "Qalabka u dhow waxay sameeyaan shabag isdaweeya oo Bluetooth ku socda. Marka internet jiro, xarumaha Nostr ayaa ballaariya, iyadoo aan jirin kaabayaal cid gacanta ku hayso.",
  "home.how.discover.title": "Helid",
  "home.how.discover.line":
    "Taleefannada wada Airhop ama bitchat si iskood ah ayay isu helaan Bluetooth. Lammaanayn la'aan, dejin la'aan.",
  "home.how.relay.title": "Gudbin",
  "home.how.relay.line":
    "Fariintu waxay ka booddaa taleefan ilaa taleefan, ilaa 7 tallaabo. Taleefannada dhexe marnaba ma arkaan waxa ay sidaan.",
  "home.how.reach.title": "Gaar meel fog",
  "home.how.reach.line":
    "Marka internet jiro, xarumaha Nostr waxay isla wadahadalka gaarsiiyaan meel ka fog, ikhtiyaar ahaanna waxaa loo mariyaa Tor.",
  "home.how.diagram": "Shabagga BLE · shabakad maxalli ah oo qof ilaa qof ah",
  "home.how.legend.node": "Qalab shabagga BLE (khadka ka maqan)",
  "home.how.legend.relay": "Gudbin tallaabooyin badan (Noise XX la sireeyay)",
  "home.how.legend.bitchat": "La jaanqaada bitchat isku shabag",
  "home.how.legend.nostr": "Buundada Nostr (internet, marka la heli karo)",

  "home.map.aria": "Khariidadda adduunka ee goobaha xarumaha Nostr",
  "home.map.summary":
    "Buundada Nostr · {relays} oo ku yaal {locations} adduunka oo dhan",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "Waxa uu qabto",
  "home.features.title": "App fariimeed dhab ah, ma aha tijaabo.",
  "home.features.sub":
    "Wadahadal, aqoonsi, isku xirnaan, iyo lacag. Dhammaan waxaa loo dhisay inay shaqeeyaan calaamad la'aan, akoon la'aan, iyo cid dhexe la'aan.",

  "home.features.messaging.title": "Fariimo",
  "home.features.messaging.summary":
    "Wax kasta oo app fariimeed leeyahay, iyadoo aan kaabayaal ka dambeeyn.",
  "home.features.messaging.dms.name": "Fariimo toos ah",
  "home.features.messaging.dms.line":
    "Laga sireeyay dhinac ilaa dhinac, oo leh calaamado gaarsiin iyo akhris.",
  "home.features.messaging.groups.name": "Kanaalo iyo kooxo gaar ah",
  "home.features.messaging.groups.line":
    "Link casuumaad qol, ama liis la saxiixay oo ilaa 64 qof ah.",
  "home.features.messaging.location.name": "Kanaallada deegaanka",
  "home.features.messaging.location.line":
    "Qolal ku xiran meel, laga bilaabo hal waddo ilaa aag.",
  "home.features.messaging.board.name": "Looxa baaqyada",
  "home.features.messaging.board.line":
    "Baaqyo aag lagu dulsaaray ilaa 7 maalmood.",
  "home.features.messaging.files.name": "Sawirro, muuqaal iyo fayllal",
  "home.features.messaging.files.line":
    "Qaab kasta, ilaa 1 MiB, iyadoo aan calaamad loo baahnayn.",
  "home.features.messaging.notes.name": "Fariimo cod ah",
  "home.features.messaging.notes.line":
    "Cod la duubay, ka dhakhso badan qorista tilmaamaha.",
  "home.features.messaging.voice.name": "Cod iyo muuqaal toos ah",
  "home.features.messaging.voice.line":
    "Hay makarafoonka si aad u hadasho, ama muuqaal toos ah u baahi qof kasta oo xadka ku jira.",
  "home.features.messaging.ring.name": "Dawan",
  "home.features.messaging.ring.line":
    "Dawan ka garaac taleefanka xiriir kuu dhow si ay u eegaan fariimahooda.",
  "home.features.messaging.forward.name": "Kaydi oo gudbi",
  "home.features.messaging.forward.line":
    "Waa la shaabadeeyaa, taleefan u dhowna wuu sidaa ilaa ay gaarto qofka.",

  "home.features.identity.title": "Aqoonsi",
  "home.features.identity.summary":
    "Waxba lama diiwaangeliyo, waxba lama qabsan karo.",
  "home.features.identity.keys.name": "Aqoonsi lammaane fure",
  "home.features.identity.keys.line":
    "Lagu sameeyay taleefankan, laguna kaydiyay kaydka sirta ee qalabka.",
  "home.features.identity.names.name": "Magacyo la akhrin karo",
  "home.features.identity.names.line":
    "Laga soo saaray furahaaga, marna lama doorto lamana diiwaangeliyo.",
  "home.features.identity.qr.name": "Xiriirada QR",
  "home.features.identity.qr.line":
    "Hal akhris ayaa qaada furayaashooda, ma aha magacooda oo keliya.",
  "home.features.identity.forward.name": "Ilaalinta fariimihii hore",
  "home.features.identity.forward.line":
    "Fure soo baxay ma furi karo fariimihii hore.",
  "home.features.identity.move.name": "Wareejinta taleefan cusub",
  "home.features.identity.move.line":
    "Wadahadallada iyo boorsada ayaa la wareejiyaa, kadibna taleefanka hore isagaa is masaxa.",
  "home.features.identity.panic.name": "Masaxid degdeg ah",
  "home.features.identity.panic.line":
    "Fure kasta iyo fariin kasta waa la burburiyaa wax ka yar hal ilbiriqsi.",

  "home.features.networking.title": "Isku xirnaan",
  "home.features.networking.summary":
    "Taleefannada ayaa ah shabakadda isgaarsiinta.",
  "home.features.networking.mesh.name": "Shabagga Bluetooth",
  "home.features.networking.mesh.line":
    "Internet la'aan, router la'aan, taleefannada dadku horay u haysteen.",
  "home.features.networking.hops.name": "Gudbin tallaabooyin badan",
  "home.features.networking.hops.line":
    "Taleefan kasta wuu gudbiyaa fariimaha, ilaa 7 tallaabo.",
  "home.features.networking.wifi.name": "Waddada degdegga ah ee Wi-Fi",
  "home.features.networking.wifi.line":
    "Gudbin ka dhakhso badan oo u dhexeysa laba Android ama laba iPhone.",
  "home.features.networking.lan.name": "Shabakad maxalli ah",
  "home.features.networking.lan.line":
    "Wi-Fi la wadaago ama hotspot, iPhone iyo Android wada jira.",
  "home.features.networking.bridge.name": "Buundada shabagga",
  "home.features.networking.bridge.line":
    "Waxay wadahadalkaaga guud ku xirtaa dad xadka ka baxsan, iyadoo internetka la marayo.",
  "home.features.networking.bitchat.name": "La jaanqaada bitchat",
  "home.features.networking.bitchat.line":
    "Labada app waxay ku biiraan isku shabag iyagoon wax dejin ah u baahnayn.",

  "home.features.internet.title": "Internet",
  "home.features.internet.summary": "Kordhin, marna shuruud ma aha.",
  "home.features.internet.nostr.name": "Nostr beddel ah",
  "home.features.internet.nostr.line":
    "Fariimaha tooska ah iyo kanaallada deegaanka way sii socdaan wixii ka dambeeya xadka raadiyaha.",
  "home.features.internet.relays.name": "Helitaanka xarumaha Nostr ee goobaha",
  "home.features.internet.relays.line":
    "300+ xarumood oo guud oo madax bannaan, midkoodna ma aha kuwayaga.",
  "home.features.internet.gateway.name": "Iridda internetka",
  "home.features.internet.gateway.line":
    "Amaahi isku xirkaaga si taleefan u dhow oo khadka ka maqan uu u gaaro kanaallada deegaanka.",
  "home.features.internet.tor.name": "Taageerada Tor",
  "home.features.internet.tor.line":
    "Labada nidaamba xiriirku wuxuu maraa Tor, markaa xarumaha Nostr marnaba ma arkaan IP-gaaga.",

  "home.features.optional.title": "Ikhtiyaari",
  "home.features.optional.summary": "Dansan si caadi ah. Shid markaad rabto.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "Lacag sii qofka kuu dhow iyadoo aan labada taleefanba khadka ku jirin.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lacag ku shub ama la bax, bitcoin ahaan, adigoo shabakadda Lightning maraya.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Lacag u dir xiriir Nostr ah, oo ku xiran furahooda si ay iyaga oo keliya u isticmaali karaan.",
  "home.features.optional.recovery.name": "Soo celinta boorsada",
  "home.features.optional.recovery.line":
    "12 eray ayaa haraagaaga ku soo celiya taleefan cusub.",

  "home.compare.eyebrow": "Sida uu u barbar dhigmo",
  "home.compare.title": "Internet la'aan, qalab dheeraad ah la'aan, oo furan.",
  "home.compare.sub":
    "App kasta oo halkan ku jira wax buu ku fiican yahay. Qaar keliya ayaa weli shaqeeya marka isgaarsiintu go'do.",
  "home.compare.col.project": "Mashruuc",
  "home.compare.col.transport": "Habka gaarsiinta",
  "home.compare.col.encryption": "Sireyn",
  "home.compare.col.offline": "Shaqeeya internet la'aan",
  "home.compare.col.hardware_free": "Qalab dheeraad ah la'aan",
  "home.compare.col.open_source": "Isha furan",
  "home.compare.mark.yes": "Haa",
  "home.compare.mark.no": "Maya",
  "home.compare.mark.partial":
    "Qayb, macmiilladu waa isha furan, server-yaduna maaha",
  "home.compare.mark.partial_hint":
    "Macmiilladu waa isha furan, server-yaduna maaha",
  "home.compare.transport.servers": "Server-yo dhexe",
  "home.compare.transport.onion": "Marin basal (qalab adeeg)",
  "home.compare.transport.nostr": "Xarumaha Nostr",
  "home.compare.transport.lora": "Raadiyaha LoRa",
  "home.compare.transport.sub_ghz": "Raadiyaha sub-GHz ee shirkad gaar ah",

  "home.explore.eyebrow": "Furan oo daacad ah",
  "home.explore.title": "Sheeg kasta oo halkan ku jira waa la hubin karaa.",
  "home.explore.sub":
    "Koodhka, borotokoolka, iyo qorshayaasha waa guud. Sidoo kale xaddidaadaha. Adigu hubi ka hor intaadan ereygayaga qaadan.",
  "home.explore.audit.chip": "Baaritaan la sugayo",
  "home.explore.audit.headline":
    "Airhop weli ma marin baaritaan amni oo dibadda ah.",
  "home.explore.audit.body":
    "{headline} Koodhka oo dhan si shaqsi ah ayaa loo eegaa waxaana la mariyaa {review} ka hor inta aan la sii dayn, maktabadda sireynta ee uu adeegsadona Cure53 ayaa baartay, laakiin taasi beddel uma aha baaritaan rasmi ah oo app-ka laftiisa ah. Mid ayaa loo qorsheeyay {version}. Ha ku tiirsanaan isticmaal xasaasi ah ilaa markaas.",
  "home.explore.audit.link.review": "wakiilka dib-u-eegista amniga",
  "home.explore.source.title": "Koodhka isha",
  "home.explore.source.desc":
    "Wax walba waa GitHub, MIT hoostiisa. Arrimaha, pull request-yada, iyo doodaha waa furan yihiin.",
  "home.explore.protocol.title": "Faahfaahinta borotokoolka",
  "home.explore.protocol.desc":
    "Qaabka saxda ah ee isgaarsiinta, UUID-yada BLE, iyo qiimayaasha go'an, oo la wadaago bitchat.",
  "home.explore.architecture.title": "Naqshadda",
  "home.explore.architecture.desc":
    "Faahfaahin farsamo oo buuxda, laga bilaabo taabashada dir ilaa baytiyada raadiyaha.",
  "home.explore.roadmap.title": "Khariidadda hawsha",
  "home.explore.roadmap.desc":
    "Bartilmaameedyada nooca laga bilaabo v0.5.0 ilaa v2.0.0, oo ay ku jirto baaritaanka la qorsheeyay.",
  "home.explore.vision.title": "Aragti",
  "home.explore.vision.desc":
    "Sababta Airhop u jiro, iyo mabaadi'da aan isbeddelin xitaa cadaadis hoostiis.",
  "home.explore.brand.title": "Xirmada astaanta",
  "home.explore.brand.desc":
    "Shimbirta pixel, calaamadaha midabka iyo far-qoraalka, agabka saxaafadda iyo qoraal diyaarsan.",

  "home.contribute.eyebrow": "Taageer mashruucan",
  "home.contribute.title": "Madax bannaan, oo cad.",
  "home.contribute.sub":
    "Ma jiraan maalgashadayaal, xayeysiis, ama heer lacag ah. Astaan kasta bilaash ayay ahaanaysaa si kastaba, shaqadana waxaa maalgeliya dadka faa'iido ku arka.",
  "home.contribute.sponsor.donate": "Hal mar deeq bixi",
  "home.contribute.sponsor.github": "Ku taageer GitHub",

  "page.architecture.eyebrow": "Dukumentiyo",
  "page.architecture.title": "Naqshadda",
  "page.architecture.toc": "Boggan",

  "page.blog.title": "Bloog",
  "page.blog.meta":
    "Qoraallo ku saabsan shabakadaha, sireynta, lacag bixinta internet la'aan iyo raadiyaha.",
  "page.blog.back": "Ku noqo bloogga",

  "page.faq.eyebrow": "Su'aalaha",
  "page.faq.title": "Su'aalaha inta badan la is weydiiyo",
  "page.faq.meta": "Su'aalaha caadiga ah ee ku saabsan Airhop.",
  "page.faq.contact":
    "Su'aalaha aan halkan looga jawaabin u dir {email}, ama dood ka fur {github}.",

  "page.brand.eyebrow": "Astaan",
  "page.brand.title": "Xirmada astaanta",
  "page.brand.meta":
    "Agab iyo xeerar loogu talagalay in Airhop lagu daro maqaal, liiska dukaanka, khudbad ama README. Bilaash ayaa loo isticmaali karaa tixraac iyo saxaafad.",

  "page.legal.eyebrow": "Sharci",
  "page.privacy.title": "Siyaasadda arrimaha gaarka ah",
  "page.terms.title": "Shuruudaha adeegga",

  "page.notfound.title": "Bogga lama helin",
  "page.notfound.body": "Bogga aad raadinayso ma jiro ama waa la raray.",

  "page.english_only": "Boggan waxaa lagu heli karaa Ingiriisi oo keliya.",

  "seo.breadcrumb.home": "Hoyga",

  "seo.home.title":
    "Airhop — App fariimeed gaar ah oo internet la'aan shaqeeya",
  "seo.home.description":
    "Fariimo gaar ah oo qof ilaa qof ah oo loogu talagalay iOS iyo Android. Internet la'aan, server la'aan, akoon la'aan. Kula xiriir shabagga Bluetooth meel kasta.",

  "seo.architecture.title": "Naqshadda — Airhop",
  "seo.architecture.description":
    "Sida Airhop u shaqeeyo, kor ilaa hoos: aqoonsi, doorashada gaarsiinta, shabagga Bluetooth, sireynta, lakabka internetka, Tor, ecash internet la'aan, iyo qaabka isgaarsiinta ee la jaanqaada bitchat.",
  "seo.architecture.breadcrumb": "Naqshadda",
  "seo.architecture.headline": "Naqshadda Airhop",
  "seo.architecture.summary":
    "Faahfaahin farsamo oo buuxda oo Airhop ah: aqoonsi, gaarsiinta, shabagga Bluetooth, sireynta, lakabka internetka ee Nostr, Tor, boorsada Cashu, iyo qaabka isgaarsiinta.",

  "seo.blog.title": "Bloog — Airhop",
  "seo.faq.title": "Su'aalaha inta badan la is weydiiyo — Airhop",
  "seo.faq.description":
    "Jawaabo ku saabsan fariimaha shabagga Bluetooth ee Airhop, sireynta, lacag bixinta internet la'aan, lakabka internetka ee Nostr, iyo la jaanqaadka bitchat.",
  "seo.faq.breadcrumb": "Su'aalaha",

  "seo.brand.title": "Xirmada astaanta — Airhop",
  "seo.brand.description":
    "Xirmada astaanta Airhop: calaamadda shimbirta pixel, magac-qoraalka, calaamadaha midabka iyo far-qoraalka, agabka saxaafadda iyo qoraal diyaarsan.",
  "seo.brand.breadcrumb": "Xirmada astaanta",

  "seo.privacy.title": "Siyaasadda arrimaha gaarka ah — Airhop",
  "seo.privacy.description":
    "Sida Airhop u maareeyo xogta: akoon la'aan, server la'aan, raadraac la'aan. Aqoonsigaaga iyo fariimahaagu waxay ku jiraan qalabkaaga.",
  "seo.privacy.breadcrumb": "Siyaasadda arrimaha gaarka ah",

  "seo.terms.title": "Shuruudaha adeegga — Airhop",
  "seo.terms.description":
    "Shuruudaha xukuma isticmaalka app-ka iyo bogga internetka ee Airhop.",
  "seo.terms.breadcrumb": "Shuruudaha adeegga",

  "seo.notfound.title": "Bogga lama helin — Airhop",
  "seo.notfound.description": "Bogga aad raadinayso ma jiro ama waa la raray.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} xarun",
    other: "{count} xarumood",
  },
  "home.map.locations": {
    one: "{count} goob",
    other: "{count} goobood",
  },
};

export const locale: Locale = { strings, plurals };

import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "Gara fuula jalqabaatti deebi'i",
  "common.last_updated": "Yeroo dhumaa kan haaromfame: {date}",
  "common.swipe": "qorachuuf harkisi",

  "nav.aria": "Baafata ijoo",
  "nav.home": "Fuula jalqabaa Airhop",
  "nav.skip": "Gara qabiyyeetti darbi",
  "nav.architecture": "Caasaa",
  "nav.whitepaper": "Waraqaa teeknikaa",
  "nav.faq": "Gaaffilee",

  "footer.aria": "Miila fuulaa",
  "footer.tagline": "Walqunnamtii mesh dhuunfaa",
  "footer.group.download": "Buusuu",
  "footer.group.resources": "Qabeenyota",
  "footer.group.social": "Miidiyaa hawaasaa",
  "footer.group.legal": "Seera",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "Caasaa",
  "footer.link.brand": "Meeshaalee birandii",
  "footer.link.blog": "Biloogii",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "Haalota tajaajilaa",
  "footer.link.privacy": "Imaammata iccitii",
  "footer.link.license": "Laayisensii pirojektii",
  "footer.credit": "© {heart} waliin {author} hojjete",

  "settings.language.label": "Afaan",
  "settings.language.suggestion": "Fuula kana Afaan Oromootiin ilaali",
  "settings.language.dismiss": "Dhiisi",
  "settings.theme.group": "Bifa halluu",
  "settings.theme.light": "Bifa ifaa",
  "settings.theme.dark": "Bifa dukkanaa",

  "home.hero.release": "Vershinii dhumaa",
  "home.hero.title": "Ergaa interneetii malee hojjetu.",
  "home.hero.body":
    "Bilbiloonni dhihoo jiran mesh Bluetooth uumanii ergaawwan kee jalqabaa hanga dhumaatti iccitiin eegaman dabarsu. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "Sarvarii malee",
  "home.hero.body.no_accounts": "akkaawuntii malee",
  "home.hero.body.no_tracking": "hordoffii malee",
  "home.hero.download": "Appii buusi",
  "home.hero.group.mobile": "Bilbila",
  "home.hero.group.other": "Kan biraa",
  "home.hero.option.zapstore": "Nostr irratti mallatteeffame",
  "home.hero.option.apk": "Kallattiin buusuu",
  "home.hero.option.soon": "Dhiyootti ni dhufa",
  "home.hero.option.relay": "Meeshaa dabarsaa",
  "home.hero.badges":
    "Laayisensii MIT · Bilisaa fi madda banaa · bitchat waliin hojjeta",

  "home.about.eyebrow": "Airhop maali",
  "home.about.title":
    "Appiiwwan baay'een sarvarii giddugaleessaa irratti hundaa'u.",
  "home.about.sub":
    "Sarvariin hordofamuu, cufamuu ykn dhorkamuu danda'a. Airhop sarvarii hin qabu, kanaaf dhaabbanni dhiibbaan irra ga'u ykn tajaajilli cufamu hin jiru.",
  "home.about.card": "Ilaalcha teeknikaa",
  "home.about.link.mesh": "mesh Bluetooth Low Energy",
  "home.about.link.wire_protocol": "pirootokoolii walqunnamtii",
  "home.about.link.security_model": "akkaataa nageenya",
  "home.about.body.built":
    "Airhop appii madda banaa pilaatfoormiiwwan hedduu irratti hojjetu kan {mesh} irra ergaa iccitiin eegame meeshaa irraa meeshaatti erguuf hojjetamedha. Bu'uura {bitchat} irratti ijaarame, {wire_protocol} isaa fi {security_model} isaa irra deebi'ee itti fayyadama. Interneetii tokkollee malee hojjeta, ergaawwanis meeshaalee dhihoo jiran keessa ofumaan dabarfamu (mana keessatti tarkaanfii tokkoon gara meetira 30 hanga 50, bakka banaatti caalaa), hanga tarkaanfii 7.",
  "home.about.body.identity":
    "Eenyummaan kee cimdii furtuu {ed25519} kan meeshaa kee irratti uumamee {ios_keychain} ykn {android_keystore} keessatti kuufamedha. Akkaawuntiin, galmeen, wanti sarvarii tuqu tokkollee hin jiru, kanaaf appii haquun wanta gara keetti deebi'u tokkollee hin hambisu.",
  "home.about.body.crypto":
    "Walqunnamtiin hundi walbaruu mirkanaa'aaf pirootokoolii {noise} fayyadama. Ergaawwan kallattii yeroo dhugaa algoorizimii {ratchet} fayyadamu, kanaaf furtuun booda saaxilame ergaawwan duraan ergaman banuu hin danda'u. Balleessi hatattamaa furtuuwwanii fi ergaawwan hunda sekondii tokko gadiitti balleessa.",
  "home.about.body.internet":
    "Atii fi qunnamtiin kee daangaa Bluetooth ala yoo taatan, riileeyiiwwan {nostr} ergaawwan kallattii gift-wrap bifa {nip17} qaban fayyadamuun akka riqicha interneetii tajaajilu, kanaaf yeroo lamaan keessan sarara irra jirtan mesh addunyaa guutuutti bal'ata. Deeggarsi {tor} iOS fi Android lamaanuu irratti ni argama, {arti} fayyadamuun, neetworkiiwwan Tor dhorkaniif riqichoota {obfs4}, {snowflake} fi {webtunnel} waliin.",
  "home.about.optional.title":
    "Airhop amaloota filannoo ati banuu dandeessu qaba:",
  "home.about.optional.payments.label": "Kaffaltii interneetii malee:",
  "home.about.optional.payments.body":
    "Pirootokoolii {cashu} {ecash} fayyadamuun mesh irra kaffaltii ergi, fudhadhus.",
  "home.about.body.compatible":
    "Airhop sadarkaa pirootokooliitiin bitchat waliin walsima. Meeshaan Airhop fi meeshaan bitchat mesh tokko irra jiran ofumaan walargatu, qindaa'ina tokko malees ergaa waljijjiiruu danda'u.",

  "home.situations.eyebrow": "Yeroo isa barbaaddu",
  "home.situations.title": "Guyyaa neetworkiin dhaabbatuuf.",
  "home.situations.sub":
    "Balaa uumamaa, cufiinsa interneetii, hiriira guddaa, ykn dhuma torbee idilee bakka sararri hin jirretti.",
  "home.situations.disaster.label": "Balaa",
  "home.situations.disaster.line":
    "Taawaroonni kufaniiru. Hubachiisni gabatee irra jiru nama achi darbu hundaa ga'a.",
  "home.situations.offgrid.label": "Bakka fagoo",
  "home.situations.offgrid.line":
    "Daandii miilaa irra guyyaa lama. Sararri siginaalii dhumaa kaleessa bade.",
  "home.situations.protest.label": "Hiriira",
  "home.situations.protest.line":
    "Koodiin QR waraqaa beeksisaa irra jiru hiriiraaf chaanaalii iccitiin eegame bana.",
  "home.situations.festival.label": "Ayyaana",
  "home.situations.festival.line":
    "Iddoo sanatti siginaaliin hin jiru. Ergaawwan bilbiloota namoota hin beekamnee keessa darbu.",

  "home.showcase.eyebrow": "Appii ilaali",
  "home.showcase.title": "Appii ergaa idilee, interneetii malee.",
  "home.showcase.sub":
    "Haasawwan, chaanaaliiwwan, boorsaa fi eenyummaa. Ala irraa beekamaa, jala isaa garuu mesh hojii hojjetaa jira.",
  "home.showcase.mesh.title": "Mesh",
  "home.showcase.mesh.caption":
    "Namni daangaa keessa jiru hundi akka dhiyeenya isaatti kaa'ama. Namni tokkollee dursee dabalamuu hin qabu.",
  "home.showcase.mesh.alt":
    "Fuula Mesh appii Airhop, namoota dhihoo jiran afur raadaara irratti akka humna siginaalii isaaniitti qindaa'an agarsiisu.",
  "home.showcase.chats.title": "Haasawwan",
  "home.showcase.chats.caption":
    "Haasawa idilee. Bilbiloonni ergaa tokkoon tokkoon dabarsan banuu hin danda'an.",
  "home.showcase.chats.alt":
    "Haasawa ergaa kallattii Airhop keessatti yeroo ibsaan dhaabbate, bilbiloota sadi keessa dabarfame.",
  "home.showcase.channels.title": "Chaanaaliiwwan",
  "home.showcase.channels.caption":
    "Iddoowwan haasawaa uummataa daandii tokko irraa hanga naannoo guutuutti, nama achi jiru hundaaf banaa.",
  "home.showcase.channels.alt":
    "Fuula Haasawwan appii Airhop, chaanaaliiwwan uummataa daandii, ollaa, magaalaa fi naannootti daangeeffaman tarreessu.",
  "home.showcase.wallet.title": "Boorsaa",
  "home.showcase.wallet.caption":
    "Nama cinaa kee jiruuf karaa Bluetooth ecash kenni, bilbilli tokkollee sarara irra osoo hin jiraatin.",
  "home.showcase.wallet.alt":
    "Fuula boorsaa appii Airhop, haftee ecash karaa Bluetooth ergamuu danda'u agarsiisu.",
  "home.showcase.identity.title": "Eenyummaa",
  "home.showcase.identity.caption":
    "Galmaa'uun, lakkoofsi bilbilaa, imeeliin hin barbaachisu. Furtuu bilbila kee irra qofa jiraatu tokko.",
  "home.showcase.identity.alt":
    "Fuula piroofaayilii appii Airhop, eenyummaa meeshaa irratti uumame kan akkaawuntii hin qabne agarsiisu.",

  "home.how.eyebrow": "Akkamitti hojjeta",
  "home.how.title": "Mesh ofumaan uumama.",
  "home.how.sub":
    "Meeshaaleen dhihoo jiran karaa Bluetooth mesh ofumaan of fayyisu uumu. Yeroo interneetiin jiru, riileeyiiwwan Nostr ni bal'isu, bu'uura misoomaa namni tokko to'atu malee.",
  "home.how.discover.title": "Walargachuu",
  "home.how.discover.line":
    "Bilbiloonni Airhop ykn bitchat qaban karaa Bluetooth ofumaan walargatu. Walqabsiisuun, qindeessuun hin barbaachisu.",
  "home.how.relay.title": "Dabarsuu",
  "home.how.relay.line":
    "Ergaan bilbila irraa bilbilatti, hanga tarkaanfii 7 darba. Bilbiloonni gidduu jiran waan baatan gonkumaa hin argan.",
  "home.how.reach.title": "Fagootti ga'uu",
  "home.how.reach.line":
    "Yeroo interneetiin jiru, riileeyiiwwan Nostr haasawa sana fagootti geessu, yoo barbaadde karaa Tor.",
  "home.how.diagram": "Mesh BLE · neetworkii naannoo meeshaa irraa meeshaatti",
  "home.how.legend.node": "Meeshaa mesh BLE (interneetii malee)",
  "home.how.legend.relay":
    "Dabarsuu tarkaanfii hedduu (Noise XX fayyadamee iccitiin eegame)",
  "home.how.legend.bitchat": "Mesh tokko irratti bitchat waliin walsima",
  "home.how.legend.nostr":
    "Riqicha Nostr (interneetii, yeroo sarara irra jirtu)",

  "home.map.aria": "Kaartaa addunyaa iddoowwan riileeyii Nostr",
  "home.map.summary":
    "Riqicha Nostr · {relays} {locations} keessatti addunyaa maratti",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "Maal hojjeta",
  "home.features.title": "Appii ergaa dhugaa, agarsiisa miti.",
  "home.features.sub":
    "Haasawa, eenyummaa, neetworkii fi maallaqa. Hundi isaa siginaalii, akkaawuntii fi wanta gidduu jiru malee akka hojjetuuf ijaarame.",

  "home.features.messaging.title": "Ergaawwan",
  "home.features.messaging.summary":
    "Wanti appii ergaa qabu hundi, bu'uura misoomaa tokko malee.",
  "home.features.messaging.dms.name": "Ergaawwan kallattii",
  "home.features.messaging.dms.line":
    "Jalqabaa hanga dhumaatti iccitiin eegame, ga'uu fi dubbifamuu isaa ni agarsiisa.",
  "home.features.messaging.groups.name": "Chaanaaliiwwan fi gareewwan dhuunfaa",
  "home.features.messaging.groups.line":
    "Iddoo haasawaa tokkoof liinkii affeerraa, ykn tarree mallatteeffame hanga miseensa 64.",
  "home.features.messaging.location.name": "Chaanaaliiwwan iddoo",
  "home.features.messaging.location.line":
    "Iddoowwan haasawaa bakka tokkotti hidhaman, daandii tokko irraa hanga naannootti.",
  "home.features.messaging.board.name": "Gabatee hubachiisaa",
  "home.features.messaging.board.line":
    "Hubachiisota naannoo tokkotti hanga guyyaa 7 qabsiifaman.",
  "home.features.messaging.files.name": "Suuraa, viidiyoo fi faayilii",
  "home.features.messaging.files.line":
    "Bifa kamiyyuu, hanga 1 MiB, siginaalii malee.",
  "home.features.messaging.notes.name": "Ergaa sagalee",
  "home.features.messaging.notes.line":
    "Sagalee waraabame, akeeka daandii barreessuu caalaa saffisa.",
  "home.features.messaging.voice.name": "Sagalee fi viidiyoo tamsaasaa",
  "home.features.messaging.voice.line":
    "Haasa'uuf maayikii qabadhu, ykn nama daangaa keessa jiru hundaaf viidiyoo tamsaasi.",
  "home.features.messaging.ring.name": "Akeekkachiisa",
  "home.features.messaging.ring.line":
    "Bilbila qunnamtii dhihoo jiru akeekkachiisi, akka ergaawwan isaa ilaaluuf.",
  "home.features.messaging.forward.name": "Kuusuu fi geessuu",
  "home.features.messaging.forward.line":
    "Cufamee hanga isaan bira ga'utti bilbila dhihoo jiruun ni geeffama.",

  "home.features.identity.title": "Eenyummaa",
  "home.features.identity.summary":
    "Wanti galmeeffamu hin jiru, wanti qabamus hin jiru.",
  "home.features.identity.keys.name": "Eenyummaa cimdii furtuu",
  "home.features.identity.keys.line":
    "Bilbila kana irratti uumamee kuusaa furtuu OS keessatti kuufame.",
  "home.features.identity.names.name": "Maqaa namni dubbisuu danda'u",
  "home.features.identity.names.line":
    "Furtuu kee irraa kan argamu, gonkumaa hin filatamu, hin galmeeffamus.",
  "home.features.identity.qr.name": "Qunnamtiiwwan QR",
  "home.features.identity.qr.line":
    "Sakattaan tokko maqaa isaanii qofa osoo hin taane furtuuwwan isaanii ni baata.",
  "home.features.identity.forward.name": "Iccitii fuulduraa",
  "home.features.identity.forward.line":
    "Furtuun saaxilame ergaawwan darban banuu hin danda'u.",
  "home.features.identity.move.name": "Gara bilbila haaraatti ce'uu",
  "home.features.identity.move.line":
    "Haasawwanii fi boorsaan ni ce'u, achiis bilbilli moofaan ofii isaa ni balleessa.",
  "home.features.identity.panic.name": "Balleessa hatattamaa",
  "home.features.identity.panic.line":
    "Furtuun fi ergaan hundi sekondii tokko gadiitti balleeffama.",

  "home.features.networking.title": "Neetworkii",
  "home.features.networking.summary": "Bilbiloonni neetworkii dha.",
  "home.features.networking.mesh.name": "Mesh Bluetooth",
  "home.features.networking.mesh.line":
    "Interneetii malee, rawutarii malee, bilbiloota namoonni duraan qaban irratti.",
  "home.features.networking.hops.name": "Dabarsuu tarkaanfii hedduu",
  "home.features.networking.hops.line":
    "Bilbilli hundi ergaawwan dabarsa, hanga tarkaanfii 7.",
  "home.features.networking.wifi.name": "Daandii saffisaa Wi-Fi",
  "home.features.networking.wifi.line":
    "Android lama ykn iPhone lama gidduutti erguu caalaa saffisaa.",
  "home.features.networking.lan.name": "Neetworkii naannoo",
  "home.features.networking.lan.line":
    "Wi-Fi waliinii ykn hotspot, iPhone fi Android waliin.",
  "home.features.networking.bridge.name": "Riqicha mesh",
  "home.features.networking.bridge.line":
    "Haasawa uummataa kee namoota daangaa ala jiran waliin karaa interneetii walqabsiisa.",
  "home.features.networking.bitchat.name": "bitchat waliin walsima",
  "home.features.networking.bitchat.line":
    "Appiiwwan lamaanuu qindaa'ina malee mesh tokkotti makamu.",

  "home.features.internet.title": "Interneetii",
  "home.features.internet.summary": "Bal'ina, gonkumaa dirqama miti.",
  "home.features.internet.nostr.name": "Nostr akka bakka bu'aa",
  "home.features.internet.nostr.line":
    "Ergaawwan kallattii fi chaanaaliiwwan iddoo daangaa raadiyoo ala illee itti fufu.",
  "home.features.internet.relays.name": "Riileeyiiwwan iddoo argachuu",
  "home.features.internet.relays.line":
    "Riileeyiiwwan uummataa walabaa 300+, tokkollee kan keenya miti.",
  "home.features.internet.gateway.name": "Karra interneetii",
  "home.features.internet.gateway.line":
    "Akka bilbilli dhihoo jiru interneetii hin qabne chaanaaliiwwan iddoo ga'uuf walqabsiisa kee liqeessi.",
  "home.features.internet.tor.name": "Deeggarsa Tor",
  "home.features.internet.tor.line":
    "Waltajjii lamaanuu irratti karaa Tor darba, kanaaf riileeyiiwwan IP kee gonkumaa hin argan.",

  "home.features.optional.title": "Filannoo",
  "home.features.optional.summary": "Durtiin cufaa. Yeroo barbaadde banaa.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "Nama cinaa kee jiru kaffali, bilbilli tokkollee sarara irra osoo hin jiraatin.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Karaa neetworkii Lightning bitcoin fayyadamuun guuti ykn baafadhu.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Qunnamtii Nostr kaffali, furtuu isaaniitti hidhamee akka isaan qofti itti fayyadaman.",
  "home.features.optional.recovery.name": "Boorsaa deebisuu",
  "home.features.optional.recovery.line":
    "Jecha 12 qofaan haftee kee bilbila haaraa irratti deebifatta.",

  "home.compare.eyebrow": "Akkamitti walbira qabama",
  "home.compare.title": "Interneetii malee, meeshaa dabalataa malee, banaa.",
  "home.compare.sub":
    "Appiin asii hundi waan tokkotti gaarii dha. Muraasni qofti yeroo neetworkiin hin hojjenne hojjetu.",
  "home.compare.col.project": "Pirojektii",
  "home.compare.col.transport": "Karaa erginsaa",
  "home.compare.col.encryption": "Iccitiin eeguu",
  "home.compare.col.offline": "Interneetii malee hojjeta",
  "home.compare.col.hardware_free": "Meeshaa dabalataa malee",
  "home.compare.col.open_source": "Madda banaa",
  "home.compare.mark.yes": "Eeyyee",
  "home.compare.mark.no": "Lakki",
  "home.compare.mark.partial":
    "Garii, appiiwwan madda banaa dha, sarvariiwwan garuu miti",
  "home.compare.mark.partial_hint":
    "Appiiwwan madda banaa dha, sarvariiwwan garuu miti",
  "home.compare.transport.servers": "Sarvariiwwan giddugaleessaa",
  "home.compare.transport.onion": "Dabarsa onion (meeshaalee tajaajilaa)",
  "home.compare.transport.nostr": "Riileeyiiwwan Nostr",
  "home.compare.transport.lora": "Raadiyoo LoRa",
  "home.compare.transport.sub_ghz": "Raadiyoo sub-GHz dhaabbataa",

  "home.explore.eyebrow": "Banaa fi amanamaa",
  "home.explore.title": "Himni asii hundi qoratamuu danda'a.",
  "home.explore.sub":
    "Koodiin, pirootokoolii fi karoorri ifatti ni argamu. Hanqinoonnis akkasuma. Jecha keenya fudhachuu dura ofii keetii qori.",
  "home.explore.audit.chip": "Qorannoon eegamaa jira",
  "home.explore.audit.headline":
    "Airhop irratti hanga ammaatti qorannoon nageenyaa qaama alaa hin godhamne.",
  "home.explore.audit.body":
    "{headline} Koodiin hundi gadi lakkifamuun dura dhuunfaan ilaalamee {review} keessa darba, laayibiraariin kiriptoograafii inni fayyadamu qorannoo Cure53 keessa darbeera, garuu kun bakka qorannoo idilee appii mataa isaa hin bu'u. Tokko {version} keessatti karoorfameera. Hanga sanaatti dhimma iccitii barbaaduuf itti hin hirkatin.",
  "home.explore.audit.link.review": "ejentii qorannoo nageenyaa",
  "home.explore.source.title": "Koodii madda",
  "home.explore.source.desc":
    "Hundi GitHub irratti laayisensii MIT jalatti. Gaaffiiwwan, pull request fi mariin banaa dha.",
  "home.explore.protocol.title": "Ibsa pirootokoolii",
  "home.explore.protocol.desc":
    "Bifa pirootokoolii sirrii, UUID BLE fi dhaabbiiwwan, bitchat waliin kan qooddatame.",
  "home.explore.architecture.title": "Caasaa",
  "home.explore.architecture.desc":
    "Ibsa teeknikaa guutuu, “Ergi” tuquu irraa hanga baayitota raadiyoo irratti.",
  "home.explore.roadmap.title": "Karoora hojii",
  "home.explore.roadmap.desc":
    "Kaayyoo vershinii v0.5.0 irraa hanga v2.0.0, qorannoo karoorfame dabalatee.",
  "home.explore.vision.title": "Mul'ata",
  "home.explore.vision.desc":
    "Airhop maaliif akka jiru, fi qajeeltoowwan dhiibbaa jalatti hin jijjiiramne.",
  "home.explore.brand.title": "Meeshaalee birandii",
  "home.explore.brand.desc":
    "Simbirroo pikselii, safartuu halluu fi barreeffamaa, meeshaalee miidiyaa fi ibsa qophaa'e.",

  "home.contribute.eyebrow": "Pirojektii kana deeggari",
  "home.contribute.title": "Walabaa, ifatti.",
  "home.contribute.sub":
    "Invastaroonni, beeksisni, sadarkaan kaffaltii hin jiru. Amaloonni hundi bilisaan itti fufu, hojiin kunis namoota fayyadamaa ta'ee argataniin maallaqeeffama.",
  "home.contribute.sponsor.donate": "Al tokko kenni",
  "home.contribute.sponsor.github": "GitHub irratti deeggari",

  "page.architecture.eyebrow": "Sanadoota",
  "page.architecture.title": "Caasaa",
  "page.architecture.toc": "Fuula kana irratti",

  "page.blog.title": "Biloogii",
  "page.blog.meta":
    "Barreeffamoota waa'ee neetworkii, iccitii eeguu, kaffaltii interneetii malee fi raadiyoo.",
  "page.blog.back": "Gara biloogiitti deebi'i",

  "page.faq.eyebrow": "Gaaffilee",
  "page.faq.title": "Gaaffilee yeroo baay'ee gaafataman",
  "page.faq.meta": "Gaaffilee Airhop ilaalchisee yeroo baay'ee ka'an.",
  "page.faq.contact":
    "Gaaffiiwwan asitti hin deebifamne gara {email} erguu ykn {github} irratti marii banuun dhiheessuu dandeessa.",

  "page.brand.eyebrow": "Birandii",
  "page.brand.title": "Meeshaalee birandii",
  "page.brand.meta":
    "Meeshaalee fi seerota Airhop barruu, tarree suuqii, haasawa ykn README keessa galchuuf. Wabiif fi miidiyaaf bilisaan itti fayyadamuu dandeessa.",

  "page.legal.eyebrow": "Seera",
  "page.privacy.title": "Imaammata iccitii",
  "page.terms.title": "Haalota tajaajilaa",

  "page.notfound.title": "Fuulli hin argamne",
  "page.notfound.body":
    "Fuulli ati barbaaddu hin jiru ykn bakka biraatti socho'eera.",

  "page.english_only": "Fuulli kun Afaan Ingiliziitiin qofa argama.",

  "seo.breadcrumb.home": "Jalqaba",

  "seo.home.title": "Airhop — Appii ergaa dhuunfaa interneetii malee hojjetu",
  "seo.home.description":
    "Ergaa dhuunfaa meeshaa irraa meeshaatti iOS fi Android irratti. Interneetii, sarvarii fi akkaawuntii malee. Bakka kamittuu karaa mesh Bluetooth walqunnami.",

  "seo.architecture.title": "Caasaa — Airhop",
  "seo.architecture.description":
    "Airhop akkamitti akka hojjetu, gubbaa hanga jalaatti: eenyummaa, filannoo karaa erginsaa, mesh Bluetooth, iccitiin eeguu, sadarkaa interneetii, Tor, ecash interneetii malee fi bifa pirootokoolii bitchat waliin walsimu.",
  "seo.architecture.breadcrumb": "Caasaa",
  "seo.architecture.headline": "Caasaa Airhop",
  "seo.architecture.summary":
    "Ibsa teeknikaa guutuu Airhop: eenyummaa, karaawwan erginsaa, mesh Bluetooth, iccitiin eeguu, sadarkaa interneetii Nostr, Tor, boorsaa Cashu fi bifa pirootokoolii.",

  "seo.blog.title": "Biloogii — Airhop",
  "seo.faq.title": "Gaaffilee yeroo baay'ee gaafataman — Airhop",
  "seo.faq.description":
    "Deebiiwwan waa'ee ergaa mesh Bluetooth Airhop, iccitiin eeguu, kaffaltii interneetii malee, sadarkaa interneetii Nostr fi bitchat waliin walsimuu.",
  "seo.faq.breadcrumb": "Gaaffilee",

  "seo.brand.title": "Meeshaalee birandii — Airhop",
  "seo.brand.description":
    "Meeshaalee birandii Airhop: asxaa simbirroo pikselii, asxaa maqaa, safartuu halluu fi barreeffamaa, meeshaalee miidiyaa fi ibsa qophaa'e.",
  "seo.brand.breadcrumb": "Meeshaalee birandii",

  "seo.privacy.title": "Imaammata iccitii — Airhop",
  "seo.privacy.description":
    "Airhop odeeffannoo akkamitti akka qabatu: akkaawuntii, sarvarii fi hordoffii malee. Eenyummaan fi ergaawwan kee meeshaa kee irra turu.",
  "seo.privacy.breadcrumb": "Imaammata iccitii",

  "seo.terms.title": "Haalota tajaajilaa — Airhop",
  "seo.terms.description":
    "Haalota itti fayyadama appii fi weebsaayitii Airhop to'atan.",
  "seo.terms.breadcrumb": "Haalota tajaajilaa",

  "seo.notfound.title": "Fuulli hin argamne — Airhop",
  "seo.notfound.description":
    "Fuulli ati barbaaddu hin jiru ykn bakka biraatti socho'eera.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "riileeyii {count}",
    other: "riileeyii {count}",
  },
  "home.map.locations": {
    one: "iddoo {count}",
    other: "iddoo {count}",
  },
};

export const locale: Locale = { strings, plurals };

import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "Koma shafin farko",
  "common.last_updated": "Sabuntawa ta ƙarshe: {date}",
  "common.swipe": "ja don ganin ƙari",

  "nav.aria": "Babban kewayawa",
  "nav.home": "Shafin farko na Airhop",
  "nav.skip": "Tsallaka zuwa abin ciki",
  "nav.architecture": "Tsari",
  "nav.whitepaper": "Takardar bayani",
  "nav.faq": "Tambayoyi",

  "footer.aria": "Ƙasan shafi",
  "footer.tagline": "Sadarwar raga ta sirri",
  "footer.group.download": "Saukewa",
  "footer.group.resources": "Albarkatu",
  "footer.group.social": "Sada zumunta",
  "footer.group.legal": "Shari'a",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "Tsari",
  "footer.link.brand": "Kayan tambari",
  "footer.link.blog": "Bulogi",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "Sharuɗɗan amfani",
  "footer.link.privacy": "Manufar sirri",
  "footer.link.license": "Lasisin aikin",
  "footer.credit": "© An yi da {heart} daga {author}",

  "settings.language.label": "Harshe",
  "settings.language.suggestion": "Duba wannan shafin da Hausa",
  "settings.language.dismiss": "Rufe",
  "settings.theme.group": "Kamannin launi",
  "settings.theme.light": "Kamanni mai haske",
  "settings.theme.dark": "Kamanni mai duhu",

  "home.hero.release": "Sabon saki",
  "home.hero.title": "Saƙonni da ke aiki ba tare da intanet ba.",
  "home.hero.body":
    "Wayoyin da ke kusa suna haɗa ragar Bluetooth kuma suna isar da saƙonninku, da rufin sirri daga farko zuwa ƙarshe. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "Babu sabar",
  "home.hero.body.no_accounts": "babu asusu",
  "home.hero.body.no_tracking": "babu bin diddigi",
  "home.hero.download": "Sauke manhajar",
  "home.hero.group.mobile": "Waya",
  "home.hero.group.other": "Sauran",
  "home.hero.option.zapstore": "An sa hannu a Nostr",
  "home.hero.option.apk": "Saukewa kai tsaye",
  "home.hero.option.soon": "Nan ba da jimawa ba",
  "home.hero.option.relay": "Na'urar isarwa",
  "home.hero.badges":
    "Lasisin MIT · Kyauta kuma buɗaɗɗiyar manhaja · Yana aiki da bitchat",

  "home.about.eyebrow": "Menene Airhop",
  "home.about.title": "Yawancin manhajoji sun dogara ga sabar tsakiya.",
  "home.about.sub":
    "Ana iya sa ido kan sabar, a rufe ta, ko a toshe ta. Airhop ba shi da ita, don haka babu kamfanin da za a matsa wa, babu kuma sabis da za a rufe.",
  "home.about.card": "Bayanin fasaha",
  "home.about.link.mesh": "ragar Bluetooth Low Energy",
  "home.about.link.wire_protocol": "ƙa'idar sadarwa",
  "home.about.link.security_model": "tsarin tsaronsa",
  "home.about.body.built":
    "Airhop buɗaɗɗiyar manhaja ce mai aiki a dandamali daban-daban don saƙonni masu rufin sirri daga waya zuwa waya ta {mesh}. An gina shi a kan tushen {bitchat}, yana amfani da {wire_protocol} da {security_model}. Yana aiki ba tare da intanet ko kaɗan ba, kuma ana isar da saƙonni da kansu ta na'urorin da ke kusa (kusan mita 30 zuwa 50 a kowane mataki a cikin gini, fiye da haka a fili), har zuwa mataki 7.",
  "home.about.body.identity":
    "Shaidarku maɓallai biyu ne na {ed25519} da aka ƙirƙira a wayarku kuma aka adana a {ios_keychain} ko {android_keystore}. Babu asusu, babu rajista, kuma babu abin da ya taɓa wata sabar, don haka goge manhajar ba ya barin komai da zai danganta da ku.",
  "home.about.body.crypto":
    "Kowane zama yana amfani da ƙa'idar {noise} don musabaha da aka tantance. Keɓaɓɓun saƙonni kai tsaye suna amfani da tsarin {ratchet}, don haka maɓallin da ya fallasa daga baya ba zai iya buɗe saƙonnin da aka riga aka aika ba. Shafewar gaggawa na lalata dukkan maɓallai da saƙonni cikin ƙasa da daƙiƙa ɗaya.",
  "home.about.body.internet":
    "Idan ku da abokin hulɗa ba ku cikin zangon Bluetooth, sabobin {nostr} suna zama gadar intanet, ta amfani da keɓaɓɓun saƙonni naɗaɗɗu kamar kyauta bisa tsarin {nip17}, don haka ragar na faɗaɗa zuwa duk duniya a duk lokacin da ku biyu kuke kan layi. Ana samun tallafin {tor} a iOS da Android, ta amfani da {arti}, tare da gadojin {obfs4}, {snowflake} da {webtunnel} don hanyoyin sadarwa da ke toshe Tor.",
  "home.about.optional.title":
    "Airhop na da ƙarin fasaloli da za ku iya kunnawa:",
  "home.about.optional.payments.label": "Biya ba tare da intanet ba:",
  "home.about.optional.payments.body":
    "Aika da karɓar kuɗi ta raga ta amfani da ƙa'idar {ecash} ta {cashu}.",
  "home.about.body.compatible":
    "Airhop na dacewa da bitchat a matakin ƙa'idar sadarwa. Na'urar Airhop da ta bitchat a raga ɗaya suna gano juna da kansu kuma suna iya musayar saƙonni ba tare da wani saiti ba.",

  "home.situations.eyebrow": "Lokacin da kuke buƙata",
  "home.situations.title": "Don ranar da hanyar sadarwa ta yanke.",
  "home.situations.sub":
    "Bala'o'i, katsewar intanet, manyan zanga-zanga, ko ƙarshen mako na yau da kullum a wajen zango.",
  "home.situations.disaster.label": "Bala'i",
  "home.situations.disaster.line":
    "Hasumiyoyi sun faɗi. Shelar da ke kan allo na kaiwa ga duk wanda ya wuce.",
  "home.situations.offgrid.label": "Nesa da gari",
  "home.situations.offgrid.line":
    "Kwana biyu a hanyar daji. Sigina ta ƙarshe ta ɓace jiya.",
  "home.situations.protest.label": "Zanga-zanga",
  "home.situations.protest.line":
    "Lambar QR a takarda tana buɗe tasha mai rufin sirri don tattakin.",
  "home.situations.festival.label": "Biki",
  "home.situations.festival.line":
    "Babu sigina a filin. Saƙonni na tsallakawa ta wayoyin baƙi.",

  "home.showcase.eyebrow": "Ga manhajar",
  "home.showcase.title":
    "Manhajar saƙo ta yau da kullum, ba tare da intanet ba.",
  "home.showcase.sub":
    "Hirarraki, tashoshi, walat, da shaida. Abin sani a sama, da raga a ƙasa da ke yin aikin.",
  "home.showcase.mesh.title": "Raga",
  "home.showcase.mesh.caption":
    "Duk wanda ke cikin zango, an jera su bisa kusancinsu. Ba sai an ƙara kowa da farko ba.",
  "home.showcase.mesh.alt":
    "Shafin Raga na manhajar Airhop, yana nuna mutane huɗu a kusa an jera su a kan radar bisa ƙarfin sigina.",
  "home.showcase.chats.title": "Hirarraki",
  "home.showcase.chats.caption":
    "Hirarraki na yau da kullum. Wayoyin da ke isar da kowane saƙo ba za su iya buɗe shi ba.",
  "home.showcase.chats.alt":
    "Keɓaɓɓiyar hira a Airhop lokacin ɗaukewar wuta, an isar da ita ta wayoyi uku.",
  "home.showcase.channels.title": "Tashoshi",
  "home.showcase.channels.caption":
    "Ɗakunan jama'a, ƙanana kamar layi ɗaya ko faɗi kamar yanki, a buɗe ga duk wanda ke wurin.",
  "home.showcase.channels.alt":
    "Shafin Hirarraki na manhajar Airhop, yana jera tashoshin jama'a na layi, unguwa, birni, da yanki.",
  "home.showcase.wallet.title": "Walat",
  "home.showcase.wallet.caption":
    "Ba mutumin da ke kusa da ku ecash ta Bluetooth, ba tare da wayar ko ɗaya na kan layi ba.",
  "home.showcase.wallet.alt":
    "Shafin walat na manhajar Airhop, yana nuna ragowar kuɗin ecash da za a iya aikawa ta Bluetooth.",
  "home.showcase.identity.title": "Shaida",
  "home.showcase.identity.caption":
    "Babu rajista, babu lambar waya, babu imel. Maɓalli ne kawai da ke zaune a wayarku kaɗai.",
  "home.showcase.identity.alt":
    "Shafin Bayananku na manhajar Airhop, yana nuna shaidar da aka ƙirƙira a na'urar ba tare da asusu ba.",

  "home.how.eyebrow": "Yadda yake aiki",
  "home.how.title": "Ragar na haɗa kanta.",
  "home.how.sub":
    "Na'urorin da ke kusa suna haɗa raga mai gyara kanta ta Bluetooth. Idan akwai intanet, sabobin Nostr suna faɗaɗa ta, ba tare da wani tsari da wani ke iko da shi ba.",
  "home.how.discover.title": "Ganowa",
  "home.how.discover.line":
    "Wayoyin da ke amfani da Airhop ko bitchat suna gano juna da kansu ta Bluetooth. Babu haɗawa, babu saiti.",
  "home.how.relay.title": "Isarwa",
  "home.how.relay.line":
    "Saƙo na tsallakawa daga waya zuwa waya, har zuwa mataki 7. Wayoyin da ke tsakani ba sa ganin abin da suke ɗauke da shi.",
  "home.how.reach.title": "Isa nesa",
  "home.how.reach.line":
    "Idan akwai intanet, sabobin Nostr suna kai hirar ɗaya zuwa nesa, kuma ana iya tura ta ta Tor.",
  "home.how.diagram": "Ragar BLE · hanyar sadarwa ta gida tsakanin wayoyi",
  "home.how.legend.node": "Na'urar ragar BLE (babu intanet)",
  "home.how.legend.relay":
    "Isarwa ta matakai da yawa (rufin sirri na Noise XX)",
  "home.how.legend.bitchat": "Yana dacewa da bitchat a raga ɗaya",
  "home.how.legend.nostr": "Gadar Nostr (intanet, idan akwai)",

  "home.map.aria": "Taswirar duniya ta wuraren sabobin Nostr",
  "home.map.summary": "Gadar Nostr · {relays} a {locations} a faɗin duniya",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "Abin da yake yi",
  "home.features.title": "Manhajar saƙo ta gaske, ba gwaji ba.",
  "home.features.sub":
    "Hira, shaida, hanyar sadarwa, da kuɗi. Dukansu an gina su don aiki ba tare da sigina, asusu, ko wani a tsakiya ba.",

  "home.features.messaging.title": "Saƙonni",
  "home.features.messaging.summary":
    "Duk abin da manhajar saƙo ke da shi, ba tare da wani tsari a bayanta ba.",
  "home.features.messaging.dms.name": "Keɓaɓɓun saƙonni",
  "home.features.messaging.dms.line":
    "Da rufin sirri daga farko zuwa ƙarshe, tare da shaidar isarwa da karantawa.",
  "home.features.messaging.groups.name": "Tashoshi da ƙungiyoyi na sirri",
  "home.features.messaging.groups.line":
    "Mahaɗin gayyata don ɗaki, ko jerin mutane har 64 da aka sa wa hannu.",
  "home.features.messaging.location.name": "Tashoshin wuri",
  "home.features.messaging.location.line":
    "Ɗakuna da ke da alaƙa da wuri, daga layi ɗaya zuwa yanki.",
  "home.features.messaging.board.name": "Allon sheloli",
  "home.features.messaging.board.line":
    "Sheloli da aka kafe a wani wuri har zuwa kwana 7.",
  "home.features.messaging.files.name": "Hotuna, bidiyo da fayiloli",
  "home.features.messaging.files.line":
    "Kowane tsari, har zuwa 1 MiB, ba tare da buƙatar sigina ba.",
  "home.features.messaging.notes.name": "Saƙonnin murya",
  "home.features.messaging.notes.line":
    "Sautin da aka naɗa, ya fi sauri fiye da rubuta kwatance.",
  "home.features.messaging.voice.name": "Murya da bidiyo kai tsaye",
  "home.features.messaging.voice.line":
    "Riƙe makirufo don magana, ko watsa bidiyo kai tsaye, ga duk wanda ke cikin zango.",
  "home.features.messaging.ring.name": "Ƙararrawa",
  "home.features.messaging.ring.line":
    "Sa wayar abokin hulɗa da ke kusa ta yi ƙara don su duba saƙonninsu.",
  "home.features.messaging.forward.name": "Ajiya da isarwa",
  "home.features.messaging.forward.line":
    "An rufe shi, kuma waya da ke kusa na kai shi har ya isa gare su.",

  "home.features.identity.title": "Shaida",
  "home.features.identity.summary": "Babu abin rajista, babu abin ƙwacewa.",
  "home.features.identity.keys.name": "Shaida ta maɓallai biyu",
  "home.features.identity.keys.line":
    "An ƙirƙira a wannan wayar, an adana a ma'ajin sirri na wayar.",
  "home.features.identity.names.name": "Sunaye masu sauƙin karantawa",
  "home.features.identity.names.line":
    "An samo su daga maɓallinku, ba a zaɓa ko yi musu rajista ba.",
  "home.features.identity.qr.name": "Abokan hulɗa ta QR",
  "home.features.identity.qr.line":
    "Sikana ɗaya na ɗauke da maɓallansu, ba sunansu kaɗai ba.",
  "home.features.identity.forward.name": "Kariyar saƙonnin baya",
  "home.features.identity.forward.line":
    "Maɓallin da ya fallasa ba zai iya buɗe saƙonnin baya ba.",
  "home.features.identity.move.name": "Ƙaura zuwa sabuwar waya",
  "home.features.identity.move.line":
    "Hirarraki da walat suna komawa, sannan tsohuwar wayar ta shafe kanta.",
  "home.features.identity.panic.name": "Shafewar gaggawa",
  "home.features.identity.panic.line":
    "Kowane maɓalli da saƙo an lalata su cikin ƙasa da daƙiƙa ɗaya.",

  "home.features.networking.title": "Hanyar sadarwa",
  "home.features.networking.summary": "Wayoyin su ne hanyar sadarwa.",
  "home.features.networking.mesh.name": "Ragar Bluetooth",
  "home.features.networking.mesh.line":
    "Babu intanet, babu rauta, a wayoyin da mutane suka riga suka mallaka.",
  "home.features.networking.hops.name": "Isarwa ta matakai da yawa",
  "home.features.networking.hops.line":
    "Kowace waya na isar da saƙonni gaba, har zuwa mataki 7.",
  "home.features.networking.wifi.name": "Hanyar sauri ta Wi-Fi",
  "home.features.networking.wifi.line":
    "Tura fayiloli cikin sauri tsakanin Android biyu ko iPhone biyu.",
  "home.features.networking.lan.name": "Hanyar sadarwa ta gida",
  "home.features.networking.lan.line":
    "Wi-Fi ɗaya ko hotspot, iPhone da Android tare.",
  "home.features.networking.bridge.name": "Gadar raga",
  "home.features.networking.bridge.line":
    "Na haɗa hirar jama'a da ke kusa da ku da taron mutane a wajen zango, ta intanet.",
  "home.features.networking.bitchat.name": "Yana dacewa da bitchat",
  "home.features.networking.bitchat.line":
    "Manhajojin biyu suna shiga raga ɗaya ba tare da saiti ba.",

  "home.features.internet.title": "Intanet",
  "home.features.internet.summary": "Ƙari ne, ba dole ba.",
  "home.features.internet.nostr.name": "Nostr a madadi",
  "home.features.internet.nostr.line":
    "Keɓaɓɓun saƙonni da tashoshin wuri suna ci gaba fiye da zangon rediyo.",
  "home.features.internet.relays.name": "Gano sabobin Nostr bisa wuri",
  "home.features.internet.relays.line":
    "Sabobin jama'a masu zaman kansu 300+, babu ko ɗaya namu.",
  "home.features.internet.gateway.name": "Ƙofar intanet",
  "home.features.internet.gateway.line":
    "Ba da aron haɗin intanet ɗinku don wayar da ke kusa ba tare da intanet ta isa tashoshin wuri.",
  "home.features.internet.tor.name": "Haɗin Tor",
  "home.features.internet.tor.line":
    "Ana tura ta Tor a dandamalin biyu, don haka sabobin Nostr ba sa ganin IP ɗinku.",

  "home.features.optional.title": "Na zaɓi",
  "home.features.optional.summary":
    "A kashe yake tun farko. Kunna idan kuna so.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "Biya mutumin da ke kusa da ku ba tare da wayar ko ɗaya na kan layi ba.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Ƙara kuɗi ko fitar da kuɗi a bitcoin ta hanyar sadarwar Lightning.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Biya abokin hulɗa na Nostr, a kulle da maɓallinsu don su kaɗai su iya kashe shi.",
  "home.features.optional.recovery.name": "Dawo da walat",
  "home.features.optional.recovery.line":
    "Kalma 12 suna dawo da ragowar kuɗinku a sabuwar waya.",

  "home.compare.eyebrow": "Yadda yake kwatantuwa",
  "home.compare.title": "Ba intanet, ba ƙarin na'ura, kuma a buɗe.",
  "home.compare.sub":
    "Kowace manhaja a nan tana da kyau a wani abu. Wasu ne kawai ke ci gaba da aiki idan hanyar sadarwa ta yanke.",
  "home.compare.col.project": "Manhaja",
  "home.compare.col.transport": "Hanyar isarwa",
  "home.compare.col.encryption": "Rufin sirri",
  "home.compare.col.offline": "Aiki ba intanet",
  "home.compare.col.hardware_free": "Babu ƙarin na'ura",
  "home.compare.col.open_source": "Buɗaɗɗiyar manhaja",
  "home.compare.mark.yes": "Ee",
  "home.compare.mark.no": "A'a",
  "home.compare.mark.partial":
    "Wani ɓangare, manhajojin masu amfani a buɗe suke, sabobi ba haka ba",
  "home.compare.mark.partial_hint":
    "Manhajojin masu amfani a buɗe suke, sabobi ba haka ba",
  "home.compare.transport.servers": "Sabobi na tsakiya",
  "home.compare.transport.onion": "Hanyar albasa (na'urorin sabis)",
  "home.compare.transport.nostr": "Sabobin Nostr",
  "home.compare.transport.lora": "Rediyon LoRa",
  "home.compare.transport.sub_ghz": "Rediyon sub-GHz na kamfani",

  "home.explore.eyebrow": "A buɗe kuma da gaskiya",
  "home.explore.title": "Kowane iƙirari a nan ana iya tabbatar da shi.",
  "home.explore.sub":
    "Lambar, ƙa'idar, da tsare-tsare a bayyane suke. Haka ma gazawar. Duba su da kanku kafin amincewa da maganarmu.",
  "home.explore.audit.chip": "Ana jiran bincike",
  "home.explore.audit.headline":
    "Airhop bai riga ya sami binciken tsaro daga waje ba.",
  "home.explore.audit.body":
    "{headline} Ana duba dukkan lambar da hannu kuma ana tura ta ta {review} kafin fitarwa, kuma Cure53 ya bincika ɗakin karatun rufin sirri da yake amfani da shi, amma wannan ba madadin cikakken bincike na manhajar kanta ba ne. An shirya ɗaya don {version}. Kada ku dogara da shi don abubuwa masu muhimmanci har sai lokacin.",
  "home.explore.audit.link.review": "wakilin bitar tsaro",
  "home.explore.source.title": "Lambar tushe",
  "home.explore.source.desc":
    "Komai a GitHub ƙarƙashin MIT. Batutuwa, pull request, da tattaunawa a buɗe suke.",
  "home.explore.protocol.title": "Bayanin ƙa'ida",
  "home.explore.protocol.desc":
    "Ainihin tsarin sadarwa, UUID na BLE, da ƙayyadaddun ƙima, iri ɗaya da na bitchat.",
  "home.explore.architecture.title": "Tsari",
  "home.explore.architecture.desc":
    "Cikakken bayanin fasaha, daga taɓa aika zuwa baiti a rediyo.",
  "home.explore.roadmap.title": "Taswirar hanya",
  "home.explore.roadmap.desc":
    "Burin sigogi daga v0.5.0 zuwa v2.0.0, har da binciken da aka shirya.",
  "home.explore.vision.title": "Hangen nesa",
  "home.explore.vision.desc":
    "Dalilin da ya sa Airhop yake, da ƙa'idodin da ba sa canzawa a ƙarƙashin matsi.",
  "home.explore.brand.title": "Kayan tambari",
  "home.explore.brand.desc":
    "Tsuntsun pixel, alamomin launi da rubutu, kayan 'yan jarida da bayanin gabatarwa.",

  "home.contribute.eyebrow": "Tallafa wa wannan aikin",
  "home.contribute.title": "Mai zaman kansa, kuma a bayyane.",
  "home.contribute.sub":
    "Babu masu zuba jari, babu talla, babu matakin biya. Kowane fasali zai kasance kyauta ko ta yaya, kuma mutanen da suka same shi da amfani ne ke ɗaukar nauyin aikin.",
  "home.contribute.sponsor.donate": "Ba da gudummawa sau ɗaya",
  "home.contribute.sponsor.github": "Ɗauki nauyi a GitHub",

  "page.architecture.eyebrow": "Takardun bayani",
  "page.architecture.title": "Tsari",
  "page.architecture.toc": "A wannan shafin",

  "page.blog.title": "Bulogi",
  "page.blog.meta":
    "Rubuce-rubuce kan hanyoyin sadarwa, rufin sirri, biya ba tare da intanet ba da rediyo.",
  "page.blog.back": "Koma bulogi",

  "page.faq.eyebrow": "Tambayoyi",
  "page.faq.title": "Tambayoyin da ake yawan yi",
  "page.faq.meta": "Tambayoyin da aka saba yi game da Airhop.",
  "page.faq.contact":
    "Ana iya aika tambayoyin da ba a amsa a nan ba zuwa {email}, ko a buɗe tattaunawa a {github}.",

  "page.brand.eyebrow": "Tambari",
  "page.brand.title": "Kayan tambari",
  "page.brand.meta":
    "Kaya da ƙa'idoji don saka Airhop a cikin labari, shafin shago, jawabi ko README. Kyauta don amfani wajen ambato da aikin jarida.",

  "page.legal.eyebrow": "Shari'a",
  "page.privacy.title": "Manufar sirri",
  "page.terms.title": "Sharuɗɗan amfani",

  "page.notfound.title": "Ba a sami shafin ba",
  "page.notfound.body":
    "Shafin da kuke nema babu shi ko an mayar da shi wani wuri.",

  "page.english_only": "Wannan shafin yana samuwa da Turanci kawai.",

  "seo.breadcrumb.home": "Gida",

  "seo.home.title": "Airhop — Manhajar saƙo ta sirri, mai aiki ba intanet",
  "seo.home.description":
    "Saƙonni na sirri daga waya zuwa waya don iOS da Android. Babu intanet, babu sabar, babu asusu. Yi sadarwa ta ragar Bluetooth a ko'ina.",

  "seo.architecture.title": "Tsari — Airhop",
  "seo.architecture.description":
    "Yadda Airhop ke aiki daga sama zuwa ƙasa: shaida, zaɓin hanyar isarwa, ragar Bluetooth, rufin sirri, matakin intanet, Tor, ecash ba tare da intanet ba, da tsarin sadarwa mai dacewa da bitchat.",
  "seo.architecture.breadcrumb": "Tsari",
  "seo.architecture.headline": "Tsarin Airhop",
  "seo.architecture.summary":
    "Cikakken bayanin fasaha na Airhop: shaida, hanyoyin isarwa, ragar Bluetooth, rufin sirri, matakin intanet na Nostr, Tor, walat ɗin Cashu, da tsarin sadarwa.",

  "seo.blog.title": "Bulogi — Airhop",
  "seo.faq.title": "Tambayoyin da ake yawan yi — Airhop",
  "seo.faq.description":
    "Amsoshi game da saƙonnin ragar Bluetooth na Airhop, rufin sirri, biya ba tare da intanet ba, matakin intanet na Nostr, da dacewa da bitchat.",
  "seo.faq.breadcrumb": "Tambayoyi",

  "seo.brand.title": "Kayan tambari — Airhop",
  "seo.brand.description":
    "Kayan tambarin Airhop: alamar tsuntsun pixel, rubutun suna, alamomin launi da rubutu, kayan 'yan jarida da bayanin gabatarwa.",
  "seo.brand.breadcrumb": "Kayan tambari",

  "seo.privacy.title": "Manufar sirri — Airhop",
  "seo.privacy.description":
    "Yadda Airhop ke sarrafa bayanai: babu asusu, babu sabar, babu bin diddigi. Shaidarku da saƙonninku suna zama a na'urarku.",
  "seo.privacy.breadcrumb": "Manufar sirri",

  "seo.terms.title": "Sharuɗɗan amfani — Airhop",
  "seo.terms.description":
    "Sharuɗɗan amfani da manhaja da shafin yanar gizo na Airhop.",
  "seo.terms.breadcrumb": "Sharuɗɗan amfani",

  "seo.notfound.title": "Ba a sami shafin ba — Airhop",
  "seo.notfound.description":
    "Shafin da kuke nema babu shi ko an mayar da shi wani wuri.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "sabar {count}",
    other: "sabar {count}",
  },
  "home.map.locations": {
    one: "wuri {count}",
    other: "wuri {count}",
  },
};

export const locale: Locale = { strings, plurals };

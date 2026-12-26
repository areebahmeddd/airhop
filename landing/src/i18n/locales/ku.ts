import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "Vegere rûpela sereke",
  "common.last_updated": "Nûkirina dawî: {date}",
  "common.swipe": "ji bo gerê bikişîne",

  "nav.aria": "Navîgasyona sereke",
  "nav.home": "Rûpela sereke ya Airhopê",
  "nav.skip": "Here naverokê",
  "nav.architecture": "Mîmarî",
  "nav.whitepaper": "Kaxeza spî",
  "nav.faq": "Pirs û bersiv",

  "footer.aria": "Binê rûpelê",
  "footer.tagline": "Ragihandina taybet bi tevnê",
  "footer.group.download": "Daxistin",
  "footer.group.resources": "Çavkanî",
  "footer.group.social": "Medyaya civakî",
  "footer.group.legal": "Hiqûqî",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "Mîmarî",
  "footer.link.brand": "Kîta brandê",
  "footer.link.blog": "Blog",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "Mercên karûbarê",
  "footer.link.privacy": "Polîtîkaya nepeniyê",
  "footer.link.license": "Lîsansa projeyê",
  "footer.credit": "© Bi {heart} ji aliyê {author} ve hat çêkirin",

  "settings.language.label": "Ziman",
  "settings.language.suggestion": "Vê rûpelê bi Kurmancî bibîne",
  "settings.language.dismiss": "Bigire",
  "settings.theme.group": "Temaya rengan",
  "settings.theme.light": "Temaya ronî",
  "settings.theme.dark": "Temaya tarî",

  "home.hero.release": "Guhertoya dawî",
  "home.hero.title": "Peyamşandina ku bê înternet dixebite.",
  "home.hero.body":
    "Telefonên li nêzîk tevneke Bluetoothê ava dikin û peyamên te, ji serî heta dawî şîfrekirî, derbas dikin. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "Bê server",
  "home.hero.body.no_accounts": "bê hesab",
  "home.hero.body.no_tracking": "bê şopandin",
  "home.hero.download": "Sepanê daxe",
  "home.hero.group.mobile": "Mobîl",
  "home.hero.group.other": "Yên din",
  "home.hero.option.zapstore": "Li ser Nostrê îmzekirî",
  "home.hero.option.apk": "Daxistina rasterast",
  "home.hero.option.soon": "Di demeke nêzîk de",
  "home.hero.option.relay": "Girêka derbaskirinê",
  "home.hero.badges":
    "Lîsansa MIT · Belaş û çavkaniya vekirî · Bi bitchatê re dixebite",

  "home.about.eyebrow": "Airhop çi ye",
  "home.about.title": "Piraniya sepanan bi serverekî navendî ve girêdayî ne.",
  "home.about.sub":
    "Server dikare were çavdêrîkirin, girtin an astengkirin. Airhop serverekî wiha tune, ji ber vê yekê ne şirketek heye ku zext lê were kirin, ne jî karûbarek ku were girtin.",
  "home.about.card": "Kurteya teknîkî",
  "home.about.link.mesh": "tevna Bluetooth Low Energy",
  "home.about.link.wire_protocol": "protokola pêwendiyê",
  "home.about.link.security_model": "modela ewlehiyê",
  "home.about.body.built":
    "Airhop sepaneke çavkaniya vekirî û pir-platformî ye ji bo peyamên şîfrekirî yên ji kesî bo kesî li ser {mesh}. Ew li ser bingeha {bitchat} hatiye avakirin û {wire_protocol} û {security_model} ya wê ji nû ve bi kar tîne. Bê tu girêdana înternetê dixebite, û peyam bixweber di nav amûrên li nêzîk re derbas dibin (li hundir her gav nêzîkî 30 heta 50 metre, li derve dûrtir), heta 7 gav.",
  "home.about.body.identity":
    "Nasnameya te ji cotek miftên {ed25519} pêk tê ku li ser amûra te tê çêkirin û di {ios_keychain} an {android_keystore} de tê hilanîn. Ne hesab, ne qeydkirin û ne jî tiştek ku digihîje serverekî heye, ji ber vê yekê dema tu sepanê jê bibî, tu şopek ku te nîşan bide namîne.",
  "home.about.body.crypto":
    "Her danişîn ji bo destdaneke piştrastkirî protokola {noise} bi kar tîne. Peyamên rasterast ên zindî algorîtmaya {ratchet} bi kar tînin, ji ber vê yekê miftek ku paşê derkeve jî nikare peyamên berê şandî veke. Jêbirina lezgîn hemû mifte û peyaman di kêmtirî çirkeyekê de tune dike.",
  "home.about.body.internet":
    "Dema tu û têkiliyek ji qada Bluetoothê derve bin, relayên {nostr} wek pira înternetê kar dikin û peyamên rasterast ên pêçayî yên bi şêweya {nip17} bi kar tînin, ji ber vê yekê tevn her gava ku herdu jî serhêl bin li seranserê cîhanê dirêj dibe. Piştgiriya {tor} li ser iOS û Androidê heye, bi {arti}, û bi pirên {obfs4}, {snowflake} û {webtunnel} ji bo şebekeyên ku Torê asteng dikin.",
  "home.about.optional.title":
    "Airhop xwedî taybetmendiyên vebijarkî ye ku tu dikarî vekî:",
  "home.about.optional.payments.label": "Dravdanên derhêl:",
  "home.about.optional.payments.body":
    "Bi protokola {cashu} {ecash} li ser tevnê dravdanan bişîne û wergire.",
  "home.about.body.compatible":
    "Airhop di asta protokolê de bi bitchatê re hevaheng e. Amûreke Airhopê û amûreke bitchatê yên li ser heman tevnê hevdu bixweber dibînin û bê tu sazkirinê dikarin peyaman ji hev re bişînin.",

  "home.situations.eyebrow": "Dema pêwîst be",
  "home.situations.title": "Ji bo roja ku şebeke dikeve.",
  "home.situations.sub":
    "Karesatên xwezayî, qutbûna înternetê, xwepêşandanên girseyî, an dawiya hefteyeke asayî ya dûrî sînyalê.",
  "home.situations.disaster.label": "Karesat",
  "home.situations.disaster.line":
    "Birc ketine. Daxuyaniyek li ser tabloyê digihîje her kesê ku di ber re derbas dibe.",
  "home.situations.offgrid.label": "Dûrî şebekeyê",
  "home.situations.offgrid.line":
    "Roja duyem li ser rêya çiyê. Xeta dawî ya sînyalê duh winda bû.",
  "home.situations.protest.label": "Xwepêşandan",
  "home.situations.protest.line":
    "Koda QR ya li ser belavokekê kanaleke şîfrekirî ji bo meşê vedike.",
  "home.situations.festival.label": "Festîval",
  "home.situations.festival.line":
    "Li qadê sînyal tune. Peyam di ser telefonên kesên nenas re gav diavêjin.",

  "home.showcase.eyebrow": "Sepanê bibîne",
  "home.showcase.title": "Peyamnêrekî asayî, derhêl.",
  "home.showcase.sub":
    "Axaftin, kanal, berîk û nasname. Li ser rûyê xwe nas e, li binê wê jî tevnek kar dike.",
  "home.showcase.mesh.title": "Tevn",
  "home.showcase.mesh.caption":
    "Her kesê li nêzîk, li gorî nêzîkbûna xwe rêzkirî. Pêwîst nake ku kesek pêşî were zêdekirin.",
  "home.showcase.mesh.alt":
    "Dîmendera “Tevn” ya sepana Airhopê, ku çar kesên li nêzîk li ser radarekê li gorî hêza sînyalê nîşan dide.",
  "home.showcase.chats.title": "Axaftin",
  "home.showcase.chats.caption":
    "Axaftinên asayî. Telefonên ku her peyamê derbas dikin nikarin wê vekin.",
  "home.showcase.chats.alt":
    "Axaftineke rasterast di Airhopê de dema qutbûna elektrîkê, ku di ser sê telefonan re hatiye derbaskirin.",
  "home.showcase.channels.title": "Kanal",
  "home.showcase.channels.caption":
    "Odeyên giştî, ji qasî kolanekê biçûk heta qasî herêmekê fireh, ji her kesê li wir re vekirî.",
  "home.showcase.channels.alt":
    "Dîmendera “Axaftin” ya sepana Airhopê, ku kanalên giştî yên kolan, tax, bajar û herêmê rêz dike.",
  "home.showcase.wallet.title": "Berîk",
  "home.showcase.wallet.caption":
    "Bi Bluetoothê ecash bide kesê li kêleka xwe, bêyî ku tu telefon serhêl be.",
  "home.showcase.wallet.alt":
    "Dîmendera berîkê ya sepana Airhopê, ku bermayiyeke ecash nîşan dide ku dikare bi Bluetoothê were şandin.",
  "home.showcase.identity.title": "Nasname",
  "home.showcase.identity.caption":
    "Ne qeydkirin, ne hejmara telefonê, ne e-name. Tenê miftek ku tenê li ser telefona te dimîne.",
  "home.showcase.identity.alt":
    "Dîmendera profîlê ya sepana Airhopê, ku nasnameyeke li ser amûrê çêkirî û bê hesab nîşan dide.",

  "home.how.eyebrow": "Çawa dixebite",
  "home.how.title": "Tevn xwe bi xwe ava dibe.",
  "home.how.sub":
    "Girêkên li nêzîk bi Bluetoothê tevneke ku xwe sererast dike ava dikin. Dema înternet hebe, relayên Nostr wê dirêj dikin, bêyî binesaziyeke ku kesek kontrol bike.",
  "home.how.discover.title": "Dîtin",
  "home.how.discover.line":
    "Telefonên ku Airhop an bitchat bi kar tînin hevdu bi Bluetoothê bixweber dibînin. Ne cotkirin, ne sazkirin.",
  "home.how.relay.title": "Derbaskirin",
  "home.how.relay.line":
    "Peyamek ji telefonê bo telefonê gav diavêje, heta 7 gav. Telefonên di navberê de qet nabînin ka çi hildigirin.",
  "home.how.reach.title": "Dûrtir bigihîje",
  "home.how.reach.line":
    "Dema înternet hebe, relayên Nostr heman axaftinê dûrtir dibin, bi vebijarkî di ser Torê re.",
  "home.how.diagram": "Tevna BLE · şebekeya herêmî ya ji kesî bo kesî",
  "home.how.legend.node": "Girêka tevna BLE (derhêl)",
  "home.how.legend.relay": "Derbaskirina pirgavî (bi Noise XX şîfrekirî)",
  "home.how.legend.bitchat": "Bi bitchatê re hevaheng li ser heman tevnê",
  "home.how.legend.nostr": "Pira Nostr (înternet, dema serhêl)",

  "home.map.aria": "Nexşeya cîhanê ya cihên relayên Nostr",
  "home.map.summary":
    "Pira Nostr · {relays} li {locations} li seranserê cîhanê",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "Çi dike",
  "home.features.title": "Peyamnêrekî rastîn, ne demo.",
  "home.features.sub":
    "Axaftin, nasname, şebeke û pere. Hemû ji bo xebitînê bê sînyal, bê hesab û bê tiştek di navberê de hatine çêkirin.",

  "home.features.messaging.title": "Peyamşandin",
  "home.features.messaging.summary":
    "Her tiştê ku peyamnêrek heye, bê tu binesazî li pişt.",
  "home.features.messaging.dms.name": "Peyamên rasterast",
  "home.features.messaging.dms.line":
    "Ji serî heta dawî şîfrekirî, bi nîşanên gihandin û xwendinê.",
  "home.features.messaging.groups.name": "Kanal û komên taybet",
  "home.features.messaging.groups.line":
    "Lînkên vexwendinê ji bo odeyekê, an lîsteyeke îmzekirî ya heta 64 kesan.",
  "home.features.messaging.location.name": "Kanalên deverê",
  "home.features.messaging.location.line":
    "Odeyên bi cihekî ve girêdayî, ji kolanekê heta herêmekê.",
  "home.features.messaging.board.name": "Tabloya daxuyaniyan",
  "home.features.messaging.board.line":
    "Daxuyaniyên ku heta 7 rojan li deverekê dimînin.",
  "home.features.messaging.files.name": "Wêne, vîdyo û pel",
  "home.features.messaging.files.line": "Her format, heta 1 MiB, bê sînyal.",
  "home.features.messaging.notes.name": "Peyamên dengî",
  "home.features.messaging.notes.line":
    "Dengê tomarkirî, ji nivîsandina rêyê zûtir.",
  "home.features.messaging.voice.name": "Deng û vîdyoya zindî",
  "home.features.messaging.voice.line":
    "Mîkrofonê pê bigire û biaxive, an vîdyoya zindî biweşîne, ji her kesê li nêzîk re.",
  "home.features.messaging.ring.name": "Zengil",
  "home.features.messaging.ring.line":
    "Zengil li telefona têkiliyeke nêzîk bide da ku li peyamên xwe binêre.",
  "home.features.messaging.forward.name": "Hilgirtin û gihandin",
  "home.features.messaging.forward.line":
    "Mohrkirî ye û telefoneke li nêzîk wê dibe heta ku bigihîje aliyê din.",

  "home.features.identity.title": "Nasname",
  "home.features.identity.summary":
    "Ne tiştek ji bo qeydkirinê, ne tiştek ji bo desteserkirinê.",
  "home.features.identity.keys.name": "Nasnameya bi cotê miftan",
  "home.features.identity.keys.line":
    "Li ser vê telefonê tê çêkirin, di depoya ewle ya amûrê de tê hilanîn.",
  "home.features.identity.names.name": "Navên xwendbar",
  "home.features.identity.names.line":
    "Ji mifteya te tên derxistin, qet nayên hilbijartin an qeydkirin.",
  "home.features.identity.qr.name": "Têkiliyên QR",
  "home.features.identity.qr.line": "Skanek miftan jî tîne, ne tenê navî.",
  "home.features.identity.forward.name": "Nepeniya pêşverû",
  "home.features.identity.forward.line":
    "Mifteyeke derketî nikare peyamên berê veke.",
  "home.features.identity.move.name": "Veguhastin bo telefona nû",
  "home.features.identity.move.line":
    "Axaftin û berîk derbas dibin, paşê telefona kevn xwe paqij dike.",
  "home.features.identity.panic.name": "Jêbirina lezgîn",
  "home.features.identity.panic.line":
    "Her mifte û peyam di kêmtirî çirkeyekê de tune dibe.",

  "home.features.networking.title": "Şebeke",
  "home.features.networking.summary": "Telefon bi xwe şebeke ne.",
  "home.features.networking.mesh.name": "Tevna Bluetoothê",
  "home.features.networking.mesh.line":
    "Bê înternet, bê router, li ser telefonên ku xelk jixwe hene.",
  "home.features.networking.hops.name": "Derbaskirina pirgavî",
  "home.features.networking.hops.line":
    "Her telefon peyaman derbas dike, heta 7 gav.",
  "home.features.networking.wifi.name": "Rêya bilez a Wi-Fiyê",
  "home.features.networking.wifi.line":
    "Veguhastina zûtir di navbera du Androidan an du iPhoneyan de.",
  "home.features.networking.lan.name": "Şebekeya herêmî",
  "home.features.networking.lan.line":
    "Wi-Fiya hevpar an hotspotek, iPhone û Android bi hev re.",
  "home.features.networking.bridge.name": "Pira tevnê",
  "home.features.networking.bridge.line":
    "Axaftina te ya giştî bi elaleteke dûrî qadê re bi înternetê ve girê dide.",
  "home.features.networking.bitchat.name": "Bi bitchatê re hevaheng",
  "home.features.networking.bitchat.line":
    "Herdu sepan bê sazkirin tevlî heman tevnê dibin.",

  "home.features.internet.title": "Înternet",
  "home.features.internet.summary": "Dirêjkirinek, qet ne mercek.",
  "home.features.internet.nostr.name": "Rêya Nostrê",
  "home.features.internet.nostr.line":
    "Peyamên rasterast û kanalên deverê li derveyî qada radyoyê jî diherikin.",
  "home.features.internet.relays.name": "Dîtina relayên herêmî",
  "home.features.internet.relays.line":
    "300+ relayên giştî yên serbixwe, yek jî ne yên me ye.",
  "home.features.internet.gateway.name": "Dergeha înternetê",
  "home.features.internet.gateway.line":
    "Girêdana xwe deyn bide da ku telefoneke derhêl a li nêzîk bigihîje kanalên deverê.",
  "home.features.internet.tor.name": "Entegrasyona Torê",
  "home.features.internet.tor.line":
    "Li ser herdu platforman di ser Torê re tê rêkirin, ji ber vê yekê relay qet IPya te nabînin.",

  "home.features.optional.title": "Vebijarkî",
  "home.features.optional.summary":
    "Bi bingehîn girtî ye. Dema tu bixwazî vekirî ye.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "Pere bide kesê li kêleka xwe, bêyî ku tu telefon serhêl be.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Bi şebekeya Lightningê bi bitcoinê pere têxe an vekişîne.",
  "home.features.optional.nutzaps.name": "Nutzap",
  "home.features.optional.nutzaps.line":
    "Pere bide têkiliyeke Nostrê, bi mifteya aliyê din ve kilîtkirî, da ku tenê ew bikare xerc bike.",
  "home.features.optional.recovery.name": "Vegerandina berîkê",
  "home.features.optional.recovery.line":
    "12 peyv bermayiya te li ser telefoneke nû ji nû ve ava dikin.",

  "home.compare.eyebrow": "Berawirdkirin",
  "home.compare.title": "Derhêl, bê amûrên din û vekirî.",
  "home.compare.sub":
    "Her sepana li vir di tiştekî de baş e. Tenê hinek ji wan dema şebeke naxebite hîn dixebitin.",
  "home.compare.col.project": "Proje",
  "home.compare.col.transport": "Veguhastin",
  "home.compare.col.encryption": "Şîfrekirin",
  "home.compare.col.offline": "Derhêl dixebite",
  "home.compare.col.hardware_free": "Bê amûrên din",
  "home.compare.col.open_source": "Çavkaniya vekirî",
  "home.compare.mark.yes": "Erê",
  "home.compare.mark.no": "Na",
  "home.compare.mark.partial": "Qismî, klient çavkaniya vekirî ne, server ne",
  "home.compare.mark.partial_hint": "Klient çavkaniya vekirî ne, server ne",
  "home.compare.transport.servers": "Serverên navendî",
  "home.compare.transport.onion": "Rêkirina pîvazî (girêkên karûbarê)",
  "home.compare.transport.nostr": "Relayên Nostr",
  "home.compare.transport.lora": "Radyoya LoRa",
  "home.compare.transport.sub_ghz": "Radyoya sub-GHz ya girtî",

  "home.explore.eyebrow": "Vekirî û dilpak",
  "home.explore.title": "Her îdiaya li vir dikare were kontrolkirin.",
  "home.explore.sub":
    "Kod, protokol û plan giştî ne. Sînor jî wisa ne. Berî ku gotina me bawer bikî, bi xwe kontrol bike.",
  "home.explore.audit.chip": "Kontrol li bendê ye",
  "home.explore.audit.headline":
    "Airhop hîn kontroleke ewlehiyê ya derveyî derbas nekiriye.",
  "home.explore.audit.body":
    "{headline} Hemû kod bi kesane tê vekolîn û berî weşandinê di {review} re derbas dibe, û pirtûkxaneya krîptografîk a ku bi kar tîne ji aliyê Cure53 ve hatiye kontrolkirin, lê ev ne li şûna kontroleke fermî ya sepanê bi xwe ye. Kontrolek ji bo {version} hatiye plankirin. Heta wê demê ji bo karên hesas xwe nespêre wê.",
  "home.explore.audit.link.review": "agentê vekolîna ewlehiyê",
  "home.explore.source.title": "Koda çavkaniyê",
  "home.explore.source.desc":
    "Hemû li ser GitHubê bi lîsansa MIT. Pirsgirêk, pull request û nîqaş vekirî ne.",
  "home.explore.protocol.title": "Spesîfîkasyona protokolê",
  "home.explore.protocol.desc":
    "Formata protokolê ya rastîn, UUIDyên BLE û sabît, bi bitchatê re hevpar.",
  "home.explore.architecture.title": "Mîmarî",
  "home.explore.architecture.desc":
    "Şiroveya teknîkî ya tevahî, ji tikandina şandinê heta baytên li ser radyoyê.",
  "home.explore.roadmap.title": "Nexşerê",
  "home.explore.roadmap.desc":
    "Armancên guhertoyan ji v0.5.0 heta v2.0.0, bi kontrola plankirî re.",
  "home.explore.vision.title": "Vîzyon",
  "home.explore.vision.desc":
    "Çima Airhop heye, û prensîbên ku di bin zextê de naguherin.",
  "home.explore.brand.title": "Kîta brandê",
  "home.explore.brand.desc":
    "Teyrê pîksel, tokenên reng û tîpan, materyalên çapemeniyê û nivîsa standard.",

  "home.contribute.eyebrow": "Piştgiriya vê projeyê bike",
  "home.contribute.title": "Serbixwe û li ber çavan.",
  "home.contribute.sub":
    "Ne veberhêner, ne reklam û ne asteke bi pere heye. Her taybetmendî her tim belaş dimîne, û kar ji aliyê kesên ku wê bikêr dibînin ve tê fînansekirin.",
  "home.contribute.sponsor.donate": "Carekê bexş bike",
  "home.contribute.sponsor.github": "Li ser GitHubê piştgirî bide",

  "page.architecture.eyebrow": "Belgekirin",
  "page.architecture.title": "Mîmarî",
  "page.architecture.toc": "Li ser vê rûpelê",

  "page.blog.title": "Blog",
  "page.blog.meta":
    "Nivîsên li ser şebeke, şîfrekirin, dravdanên derhêl û radyoyê.",
  "page.blog.back": "Vegere blogê",

  "page.faq.eyebrow": "Pirs û bersiv",
  "page.faq.title": "Pirsên pir tên pirsîn",
  "page.faq.meta": "Pirsên berbelav li ser Airhopê.",
  "page.faq.contact":
    "Pirsên ku li vir bersiva wan tune dikarin ji {email} re werin şandin an jî bi vekirina nîqaşekê li ser {github} werin pirsîn.",

  "page.brand.eyebrow": "Brand",
  "page.brand.title": "Kîta brandê",
  "page.brand.meta":
    "Materyal û rêgezên ji bo cihkirina Airhopê di gotarekê, lîsteyeke dikanê, axaftinekê an READMEyekê de. Ji bo referans û çapemeniyê belaş e.",

  "page.legal.eyebrow": "Hiqûqî",
  "page.privacy.title": "Polîtîkaya nepeniyê",
  "page.terms.title": "Mercên karûbarê",

  "page.notfound.title": "Rûpel nehat dîtin",
  "page.notfound.body": "Rûpela ku tu lê digerî tune ye an hatiye guhastin.",

  "page.english_only": "Ev rûpel tenê bi Îngilîzî heye.",

  "seo.breadcrumb.home": "Destpêk",

  "seo.home.title": "Airhop — Peyamnêrê taybet ê bê înternet",
  "seo.home.description":
    "Peyamşandina taybet a ji kesî bo kesî ji bo iOS û Androidê. Bê înternet, bê server, bê hesab. Li her derê bi tevna Bluetoothê têkiliyê dayne.",

  "seo.architecture.title": "Mîmarî — Airhop",
  "seo.architecture.description":
    "Airhop çawa dixebite, ji serî heta binî: nasname, hilbijartina veguhastinê, tevna Bluetoothê, şîfrekirin, qata înternetê, Tor, ecasha derhêl û formata protokolê ya bi bitchatê re hevaheng.",
  "seo.architecture.breadcrumb": "Mîmarî",
  "seo.architecture.headline": "Mîmariya Airhopê",
  "seo.architecture.summary":
    "Şiroveyeke teknîkî ya tevahî ya Airhopê: nasname, veguhastin, tevna Bluetoothê, şîfrekirin, qata înternetê ya Nostrê, Tor, berîka Cashu û formata protokolê.",

  "seo.blog.title": "Blog — Airhop",
  "seo.faq.title": "Pirsên pir tên pirsîn — Airhop",
  "seo.faq.description":
    "Bersiv li ser peyamşandina Airhopê bi tevna Bluetoothê, şîfrekirin, dravdanên derhêl, qata înternetê ya Nostrê û hevahengiya bi bitchatê re.",
  "seo.faq.breadcrumb": "Pirs û bersiv",

  "seo.brand.title": "Kîta brandê — Airhop",
  "seo.brand.description":
    "Kîta brandê ya Airhopê: nîşana teyrê pîksel, nivîsa navî, tokenên reng û tîpan, materyalên çapemeniyê û nivîsa standard.",
  "seo.brand.breadcrumb": "Kîta brandê",

  "seo.privacy.title": "Polîtîkaya nepeniyê — Airhop",
  "seo.privacy.description":
    "Airhop çawa daneyan bi rê ve dibe: bê hesab, bê server, bê şopandin. Nasname û peyamên te li ser amûra te dimînin.",
  "seo.privacy.breadcrumb": "Polîtîkaya nepeniyê",

  "seo.terms.title": "Mercên karûbarê — Airhop",
  "seo.terms.description": "Mercên ji bo bikaranîna sepan û malpera Airhopê.",
  "seo.terms.breadcrumb": "Mercên karûbarê",

  "seo.notfound.title": "Rûpel nehat dîtin — Airhop",
  "seo.notfound.description":
    "Rûpela ku tu lê digerî tune ye an hatiye guhastin.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} relay",
    other: "{count} relay",
  },
  "home.map.locations": {
    one: "{count} cih",
    other: "{count} cih",
  },
};

export const locale: Locale = { strings, plurals };

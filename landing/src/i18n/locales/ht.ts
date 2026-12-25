import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "Tounen nan paj dakèy",
  "common.last_updated": "Dènye mizajou: {date}",
  "common.swipe": "glise pou dekouvri",

  "nav.aria": "Navigasyon prensipal",
  "nav.home": "Paj dakèy Airhop",
  "nav.skip": "Ale dirèk nan kontni an",
  "nav.architecture": "Achitekti",
  "nav.whitepaper": "Dokiman teknik",
  "nav.faq": "Kesyon",

  "footer.aria": "Pye paj",
  "footer.tagline": "Kominikasyon prive sou mesh",
  "footer.group.download": "Telechaje",
  "footer.group.resources": "Resous",
  "footer.group.social": "Rezo sosyal",
  "footer.group.legal": "Legal",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "Achitekti",
  "footer.link.brand": "Twous mak",
  "footer.link.blog": "Blòg",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "Kondisyon itilizasyon",
  "footer.link.privacy": "Politik vi prive",
  "footer.link.license": "Lisans pwojè a",
  "footer.credit": "© Fèt ak {heart} pa {author}",

  "settings.language.label": "Lang",
  "settings.language.suggestion": "Wè paj sa a an kreyòl ayisyen",
  "settings.language.dismiss": "Fèmen",
  "settings.theme.group": "Tèm koulè",
  "settings.theme.light": "Tèm klè",
  "settings.theme.dark": "Tèm fonse",

  "home.hero.release": "Dènye vèsyon",
  "home.hero.title": "Mesaj ki mache san entènèt.",
  "home.hero.body":
    "Telefòn ki toupre yo fòme yon mesh Bluetooth epi yo pase mesaj ou yo, chifre de bout an bout. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "San sèvè",
  "home.hero.body.no_accounts": "san kont",
  "home.hero.body.no_tracking": "san swivi",
  "home.hero.download": "Telechaje aplikasyon an",
  "home.hero.group.mobile": "Telefòn",
  "home.hero.group.other": "Lòt",
  "home.hero.option.zapstore": "Siyen sou Nostr",
  "home.hero.option.apk": "Telechajman dirèk",
  "home.hero.option.soon": "Byento",
  "home.hero.option.relay": "Relè radyo",
  "home.hero.badges": "Lisans MIT · Gratis epi sous louvri · Mache ak bitchat",

  "home.about.eyebrow": "Kisa Airhop ye",
  "home.about.title": "Pifò aplikasyon depann de yon sèvè santral.",
  "home.about.sub":
    "Yo ka siveye yon sèvè, fèmen l oswa bloke l. Airhop pa genyen youn, kidonk pa gen konpayi pou moun fè presyon sou li ni sèvis pou yo fèmen.",
  "home.about.card": "Apèsi teknik",
  "home.about.link.mesh": "mesh Bluetooth Low Energy",
  "home.about.link.wire_protocol": "pwotokòl kominikasyon",
  "home.about.link.security_model": "modèl sekirite",
  "home.about.body.built":
    "Airhop se yon aplikasyon sous louvri ki mache sou plizyè platfòm, pou mesaj chifre dirèkteman ant aparèy sou yon {mesh}. Li bati sou fondasyon {bitchat}, epi li reyitilize menm {wire_protocol} ak menm {security_model} a. Li mache san okenn koneksyon entènèt, epi mesaj yo pase otomatikman de aparèy an aparèy ki toupre (anviwon 30 a 50 mèt pou chak etap anndan kay, pi lwen deyò), jiska 7 etap.",
  "home.about.body.identity":
    "Idantite ou se yon pè kle {ed25519} ki fèt sou aparèy ou epi ki estoke nan {ios_keychain} oswa {android_keystore}. Pa gen kont, pa gen enskripsyon, e anyen pa touche okenn sèvè, kidonk si ou efase aplikasyon an, pa gen anyen ki rete ki mennen sou ou.",
  "home.about.body.crypto":
    "Chak sesyon sèvi ak pwotokòl {noise} pou yon lanmen otantifye. Mesaj dirèk an tan reyèl yo sèvi ak algoritm {ratchet}, kidonk yon kle ki ta fwite pita pa ka louvri mesaj ki te deja voye. Destriksyon ijans detwi tout kle ak tout mesaj nan mwens pase yon segonn.",
  "home.about.body.internet":
    "Lè ou menm ak yon kontak pa nan zòn Bluetooth, sèvè {nostr} sèvi kòm yon pon sou entènèt, avèk mesaj dirèk an gift wrap sou modèl {nip17}, kidonk mesh la rive toupatou sou latè chak fwa nou tou de sou entènèt. Sipò {tor} disponib sou iOS ak Android, avèk {arti}, ak pon {obfs4}, {snowflake} ak {webtunnel} pou rezo ki bloke Tor.",
  "home.about.optional.title": "Airhop gen fonksyon opsyonèl ou ka limen:",
  "home.about.optional.payments.label": "Peman san entènèt:",
  "home.about.optional.payments.body":
    "Voye epi resevwa peman sou mesh la avèk pwotokòl {cashu} {ecash}.",
  "home.about.body.compatible":
    "Airhop konpatib ak bitchat sou nivo pwotokòl. Yon aparèy Airhop ak yon aparèy bitchat sou menm mesh la jwenn youn lòt otomatikman epi yo ka fè echanj mesaj san okenn konfigirasyon.",

  "home.situations.eyebrow": "Lè ou bezwen l",
  "home.situations.title": "Pou jou rezo a tonbe.",
  "home.situations.sub":
    "Dezas natirèl, koupi entènèt, gwo manifestasyon, oswa yon senp wikenn kote pa gen siyal.",
  "home.situations.disaster.label": "Dezas",
  "home.situations.disaster.line":
    "Antèn yo tonbe. Yon avi sou tablo a rive jwenn tout moun ki pase.",
  "home.situations.offgrid.label": "Andeyò rezo",
  "home.situations.offgrid.line":
    "De jou depi sou wout la. Dènye ba siyal la disparèt yè.",
  "home.situations.protest.label": "Manifestasyon",
  "home.situations.protest.line":
    "Yon kòd QR sou yon tras louvri yon chanèl chifre pou mach la.",
  "home.situations.festival.label": "Festival",
  "home.situations.festival.line":
    "Pa gen siyal sou teren an. Mesaj yo pase nan telefòn moun ou pa konnen.",

  "home.showcase.eyebrow": "Gade aplikasyon an",
  "home.showcase.title": "Yon aplikasyon mesaj òdinè, san entènèt.",
  "home.showcase.sub":
    "Diskisyon, chanèl, yon bous ak yon idantite. Abitye sou sifas la, ak yon mesh anba a k ap fè travay la.",
  "home.showcase.mesh.title": "Mesh",
  "home.showcase.mesh.caption":
    "Tout moun ki nan zòn Bluetooth, plase dapre jan yo toupre. Ou pa bezwen ajoute pèsonn anvan.",
  "home.showcase.mesh.alt":
    "Paj Mesh aplikasyon Airhop la, ki montre kat moun ki toupre sou yon rada dapre fòs siyal yo.",
  "home.showcase.chats.title": "Diskisyon",
  "home.showcase.chats.caption":
    "Konvèsasyon òdinè. Telefòn ki pase chak mesaj yo pa ka louvri l.",
  "home.showcase.chats.alt":
    "Yon diskisyon mesaj dirèk nan Airhop pandan yon blakawout, ki pase atravè twa telefòn.",
  "home.showcase.channels.title": "Chanèl",
  "home.showcase.channels.caption":
    "Sal piblik ki ka piti tankou yon blòk oswa laj tankou yon rejyon, louvri pou nenpòt moun ki la.",
  "home.showcase.channels.alt":
    "Paj Diskisyon aplikasyon Airhop la, ki montre chanèl piblik pou yon blòk, yon katye, yon vil ak yon rejyon.",
  "home.showcase.wallet.title": "Bous",
  "home.showcase.wallet.caption":
    "Bay moun ki bò kote ou a ecash sou Bluetooth, menm lè ni youn ni lòt telefòn pa sou entènèt.",
  "home.showcase.wallet.alt":
    "Paj bous aplikasyon Airhop la, ki montre yon balans ecash ou ka voye sou Bluetooth.",
  "home.showcase.identity.title": "Idantite",
  "home.showcase.identity.caption":
    "Pa gen enskripsyon, pa gen nimewo telefòn, pa gen imèl. Jis yon kle ki rete sèlman sou telefòn ou.",
  "home.showcase.identity.alt":
    "Paj pwofil aplikasyon Airhop la, ki montre yon idantite ki fèt sou aparèy la san okenn kont.",

  "home.how.eyebrow": "Kijan li mache",
  "home.how.title": "Mesh la fòme poukont li.",
  "home.how.sub":
    "Aparèy ki toupre yo fòme yon mesh sou Bluetooth ki repare tèt li. Lè gen entènèt, sèvè Nostr yo pwolonje l, san okenn enfrastrikti pèsonn kontwole.",
  "home.how.discover.title": "Dekouvri",
  "home.how.discover.line":
    "Telefòn ki gen Airhop oswa bitchat jwenn youn lòt otomatikman sou Bluetooth. Pa gen asosyasyon, pa gen konfigirasyon.",
  "home.how.relay.title": "Pase mesaj",
  "home.how.relay.line":
    "Yon mesaj sote de telefòn an telefòn, jiska 7 etap. Telefòn ki nan mitan yo pa janm wè sa yo pote.",
  "home.how.reach.title": "Rive pi lwen",
  "home.how.reach.line":
    "Lè gen entènèt, sèvè Nostr pote menm konvèsasyon an pi lwen, epi si ou vle, atravè Tor.",
  "home.how.diagram": "Mesh BLE · rezo lokal ant aparèy",
  "home.how.legend.node": "Aparèy mesh BLE (san entènèt)",
  "home.how.legend.relay": "Pase sou plizyè etap (chifre ak Noise XX)",
  "home.how.legend.bitchat": "Konpatib ak bitchat sou menm mesh la",
  "home.how.legend.nostr": "Pon Nostr (entènèt, lè ou konekte)",

  "home.map.aria": "Kat mondyal kote sèvè Nostr yo ye",
  "home.map.summary": "Pon Nostr · {relays} nan {locations} toupatou sou latè",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "Sa li fè",
  "home.features.title": "Yon vrè aplikasyon mesaj, pa yon demo.",
  "home.features.sub":
    "Diskisyon, idantite, rezo ak lajan. Tout bati pou mache san siyal, san kont, e san anyen nan mitan.",

  "home.features.messaging.title": "Mesaj",
  "home.features.messaging.summary":
    "Tout sa yon aplikasyon mesaj genyen, san okenn enfrastrikti dèyè l.",
  "home.features.messaging.dms.name": "Mesaj dirèk",
  "home.features.messaging.dms.line":
    "Chifre de bout an bout, ak konfimasyon livrezon ak lekti.",
  "home.features.messaging.groups.name": "Chanèl ak gwoup prive",
  "home.features.messaging.groups.line":
    "Lyen envitasyon pou yon sal, oswa yon lis siyen jiska 64 manm.",
  "home.features.messaging.location.name": "Chanèl zòn",
  "home.features.messaging.location.line":
    "Sal ki mare ak yon kote, depi yon blòk rive nan yon rejyon.",
  "home.features.messaging.board.name": "Tablo avi",
  "home.features.messaging.board.line": "Avi kole nan yon zòn pou jiska 7 jou.",
  "home.features.messaging.files.name": "Foto, videyo ak fichye",
  "home.features.messaging.files.line":
    "Nenpòt fòma, jiska 1 MiB, san bezwen siyal.",
  "home.features.messaging.notes.name": "Mesaj vwa",
  "home.features.messaging.notes.line":
    "Odyo anrejistre, pi vit pase ekri direksyon.",
  "home.features.messaging.voice.name": "Vwa ak videyo an dirèk",
  "home.features.messaging.voice.line":
    "Kenbe mikwo a pou pale, oswa difize videyo an dirèk, pou nenpòt moun nan zòn Bluetooth.",
  "home.features.messaging.ring.name": "Sonnri",
  "home.features.messaging.ring.line":
    "Fè telefòn yon kontak ki toupre sonnen pou l al gade mesaj li yo.",
  "home.features.messaging.forward.name": "Estoke epi transmèt",
  "home.features.messaging.forward.line":
    "Sele epi pote pa yon telefòn ki toupre jiskaske li rive jwenn moun nan.",

  "home.features.identity.title": "Idantite",
  "home.features.identity.summary": "Anyen pou anrejistre, anyen pou sezi.",
  "home.features.identity.keys.name": "Idantite pè kle",
  "home.features.identity.keys.line":
    "Fèt sou telefòn sa a, estoke nan kofrefò sistèm nan.",
  "home.features.identity.names.name": "Non moun ka li",
  "home.features.identity.names.line":
    "Soti nan kle ou, ou pa janm chwazi l ni anrejistre l.",
  "home.features.identity.qr.name": "Kontak QR",
  "home.features.identity.qr.line":
    "Yon sèl eskanaj pote kle li, pa sèlman non li.",
  "home.features.identity.forward.name": "Pwoteksyon ansyen mesaj",
  "home.features.identity.forward.line":
    "Yon kle ki fwite pa ka louvri ansyen mesaj.",
  "home.features.identity.move.name": "Transfè sou yon nouvo telefòn",
  "home.features.identity.move.line":
    "Diskisyon ak bous la pase sou nouvo a, epi ansyen telefòn nan efase tèt li.",
  "home.features.identity.panic.name": "Destriksyon ijans",
  "home.features.identity.panic.line":
    "Tout kle ak tout mesaj detwi nan mwens pase yon segonn.",

  "home.features.networking.title": "Rezo",
  "home.features.networking.summary": "Telefòn yo se rezo a.",
  "home.features.networking.mesh.name": "Mesh Bluetooth",
  "home.features.networking.mesh.line":
    "San entènèt, san routè, sou telefòn moun deja genyen.",
  "home.features.networking.hops.name": "Pase sou plizyè etap",
  "home.features.networking.hops.line":
    "Chak telefòn pase mesaj yo bay lòt, jiska 7 etap.",
  "home.features.networking.wifi.name": "Wout rapid Wi-Fi",
  "home.features.networking.wifi.line":
    "Transfè pi rapid ant de Android oswa de iPhone.",
  "home.features.networking.lan.name": "Rezo lokal",
  "home.features.networking.lan.line":
    "Menm Wi-Fi oswa yon hotspot, iPhone ak Android ansanm.",
  "home.features.networking.bridge.name": "Pon mesh",
  "home.features.networking.bridge.line":
    "Konekte diskisyon piblik ou ak yon foul ki pa nan zòn Bluetooth, sou entènèt.",
  "home.features.networking.bitchat.name": "Konpatib ak bitchat",
  "home.features.networking.bitchat.line":
    "De aplikasyon yo antre nan menm mesh la san konfigirasyon.",

  "home.features.internet.title": "Entènèt",
  "home.features.internet.summary": "Yon ekstansyon, pa janm yon obligasyon.",
  "home.features.internet.nostr.name": "Nostr kòm solisyon rezèv",
  "home.features.internet.nostr.line":
    "Mesaj dirèk ak chanèl zòn kontinye pase pi lwen pase zòn radyo a.",
  "home.features.internet.relays.name": "Dekouvèt sèvè pa zòn",
  "home.features.internet.relays.line":
    "300+ sèvè piblik endepandan, okenn ladan yo pa pou nou.",
  "home.features.internet.gateway.name": "Pòtay entènèt",
  "home.features.internet.gateway.line":
    "Prete koneksyon ou pou yon telefòn ki toupre ki pa sou entènèt ka rive nan chanèl zòn yo.",
  "home.features.internet.tor.name": "Entegrasyon Tor",
  "home.features.internet.tor.line":
    "Pase atravè Tor sou de platfòm yo, kidonk sèvè yo pa janm wè IP ou.",

  "home.features.optional.title": "Opsyonèl",
  "home.features.optional.summary": "Etenn pa defo. Limen lè ou vle.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "Peye moun ki bò kote ou a menm lè ni youn ni lòt telefòn pa sou entènèt.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Rechaje oswa retire lajan an bitcoin sou rezo Lightning.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Peye yon kontak Nostr, kadnase sou kle li pou se li sèlman ki ka depanse l.",
  "home.features.optional.recovery.name": "Rekiperasyon bous",
  "home.features.optional.recovery.line":
    "12 mo rebati balans ou sou yon nouvo telefòn.",

  "home.compare.eyebrow": "Konparezon",
  "home.compare.title": "San entènèt, san aparèy espesyal, epi louvri.",
  "home.compare.sub":
    "Chak aplikasyon isit la bon nan yon bagay. Se kèk ladan yo sèlman ki toujou mache lè rezo a pa mache.",
  "home.compare.col.project": "Pwojè",
  "home.compare.col.transport": "Transpò",
  "home.compare.col.encryption": "Chifreman",
  "home.compare.col.offline": "Mache san entènèt",
  "home.compare.col.hardware_free": "San aparèy espesyal",
  "home.compare.col.open_source": "Sous louvri",
  "home.compare.mark.yes": "Wi",
  "home.compare.mark.no": "Non",
  "home.compare.mark.partial":
    "Pasyèlman, aplikasyon yo sous louvri, sèvè yo pa",
  "home.compare.mark.partial_hint": "Aplikasyon yo sous louvri, sèvè yo pa",
  "home.compare.transport.servers": "Sèvè santral",
  "home.compare.transport.onion": "Routaj onyon (aparèy sèvis)",
  "home.compare.transport.nostr": "Sèvè Nostr",
  "home.compare.transport.lora": "Radyo LoRa",
  "home.compare.transport.sub_ghz": "Radyo sub-GHz pwopriyetè",

  "home.explore.eyebrow": "Louvri epi onèt",
  "home.explore.title": "Tout sa nou di isit la, ou ka tcheke l.",
  "home.explore.sub":
    "Kòd la, pwotokòl la ak plan yo piblik. Limit yo tou. Tcheke yo ou menm anvan ou kwè sa nou di.",
  "home.explore.audit.chip": "Odit ap tann",
  "home.explore.audit.headline": "Airhop poko pase yon odit sekirite ekstèn.",
  "home.explore.audit.body":
    "{headline} Tout kòd la revize pèsonèlman epi pase nan yon {review} anvan li soti, e bibliyotèk kriptografik li itilize a te odite pa Cure53, men sa pa ranplase yon odit fòmèl aplikasyon an li menm. Gen youn ki planifye pou {version}. Pa konte sou li pou sitiyasyon sansib jiskaske sa fèt.",
  "home.explore.audit.link.review": "ajan revizyon sekirite",
  "home.explore.source.title": "Kòd sous",
  "home.explore.source.desc":
    "Tout bagay sou GitHub anba lisans MIT. Pwoblèm, pull request ak diskisyon louvri.",
  "home.explore.protocol.title": "Espesifikasyon pwotokòl",
  "home.explore.protocol.desc":
    "Fòma egzak pakè yo, UUID BLE yo ak konstant yo, menm jan ak bitchat.",
  "home.explore.architecture.title": "Achitekti",
  "home.explore.architecture.desc":
    "Tout eksplikasyon teknik la, depi ou peze “Voye” rive nan byte ki sou radyo a.",
  "home.explore.roadmap.title": "Plan wout",
  "home.explore.roadmap.desc":
    "Objektif vèsyon depi v0.5.0 rive v2.0.0, ansanm ak odit ki planifye a.",
  "home.explore.vision.title": "Vizyon",
  "home.explore.vision.desc":
    "Poukisa Airhop egziste, ak prensip ki pa chanje anba presyon.",
  "home.explore.brand.title": "Twous mak",
  "home.explore.brand.desc":
    "Zwazo piksèl la, valè koulè ak tipografi, materyèl pou laprès ak tèks estanda.",

  "home.contribute.eyebrow": "Sipòte pwojè sa a",
  "home.contribute.title": "Endepandan, epi devan tout moun.",
  "home.contribute.sub":
    "Pa gen envestisè, pa gen piblisite, pa gen nivo peye. Chak fonksyon rete gratis kèlkeswa sa, epi se moun ki jwenn li itil yo ki finanse travay la.",
  "home.contribute.sponsor.donate": "Fè yon don",
  "home.contribute.sponsor.github": "Sipòte sou GitHub",

  "page.architecture.eyebrow": "Dokimantasyon",
  "page.architecture.title": "Achitekti",
  "page.architecture.toc": "Sou paj sa a",

  "page.blog.title": "Blòg",
  "page.blog.meta": "Atik sou rezo, chifreman, peman san entènèt ak radyo.",
  "page.blog.back": "Tounen nan blòg la",

  "page.faq.eyebrow": "Kesyon",
  "page.faq.title": "Kesyon yo poze souvan",
  "page.faq.meta": "Kesyon komen sou Airhop.",
  "page.faq.contact":
    "Kesyon ki pa jwenn repons isit la ka voye nan {email} oswa poze lè ou louvri yon diskisyon sou {github}.",

  "page.brand.eyebrow": "Mak",
  "page.brand.title": "Twous mak",
  "page.brand.meta":
    "Materyèl ak règ pou mete Airhop nan yon atik, yon fich nan magazen aplikasyon, yon konferans oswa yon README. Gratis pou referans ak laprès.",

  "page.legal.eyebrow": "Legal",
  "page.privacy.title": "Politik vi prive",
  "page.terms.title": "Kondisyon itilizasyon",

  "page.notfound.title": "Paj pa jwenn",
  "page.notfound.body": "Paj w ap chèche a pa egziste oswa yo deplase l.",

  "page.english_only": "Paj sa a disponib an Angle sèlman.",

  "seo.breadcrumb.home": "Akèy",

  "seo.home.title": "Airhop — Aplikasyon mesaj prive ki mache san entènèt",
  "seo.home.description":
    "Mesaj prive ant aparèy pou iOS ak Android. San entènèt, san sèvè, san kont. Kominike sou mesh Bluetooth nenpòt kote.",

  "seo.architecture.title": "Achitekti — Airhop",
  "seo.architecture.description":
    "Kijan Airhop mache, de tèt rive nan pye: idantite, chwa transpò, mesh Bluetooth, chifreman, kouch entènèt, Tor, ecash san entènèt ak fòma pakè ki konpatib ak bitchat.",
  "seo.architecture.breadcrumb": "Achitekti",
  "seo.architecture.headline": "Achitekti Airhop",
  "seo.architecture.summary":
    "Yon eksplikasyon teknik konplè sou Airhop: idantite, transpò, mesh Bluetooth, chifreman, kouch entènèt Nostr, Tor, bous Cashu ak fòma pakè yo.",

  "seo.blog.title": "Blòg — Airhop",
  "seo.faq.title": "Kesyon yo poze souvan — Airhop",
  "seo.faq.description":
    "Repons sou mesaj Airhop sou mesh Bluetooth, chifreman, peman san entènèt, kouch entènèt Nostr ak konpatibilite ak bitchat.",
  "seo.faq.breadcrumb": "Kesyon",

  "seo.brand.title": "Twous mak — Airhop",
  "seo.brand.description":
    "Twous mak Airhop: logo zwazo piksèl la, logo tèks la, valè koulè ak tipografi, materyèl pou laprès ak tèks estanda.",
  "seo.brand.breadcrumb": "Twous mak",

  "seo.privacy.title": "Politik vi prive — Airhop",
  "seo.privacy.description":
    "Kijan Airhop jere done: san kont, san sèvè, san swivi. Idantite ou ak mesaj ou yo rete sou aparèy ou.",
  "seo.privacy.breadcrumb": "Politik vi prive",

  "seo.terms.title": "Kondisyon itilizasyon — Airhop",
  "seo.terms.description":
    "Kondisyon ki gouvène itilizasyon aplikasyon ak sit entènèt Airhop.",
  "seo.terms.breadcrumb": "Kondisyon itilizasyon",

  "seo.notfound.title": "Paj pa jwenn — Airhop",
  "seo.notfound.description": "Paj w ap chèche a pa egziste oswa yo deplase l.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} sèvè",
    other: "{count} sèvè",
  },
  "home.map.locations": {
    one: "{count} kote",
    other: "{count} kote",
  },
};

export const locale: Locale = { strings, plurals };

import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "హోమ్ పేజీకి తిరిగి వెళ్లు",
  "common.last_updated": "చివరి అప్‌డేట్: {date}",
  "common.swipe": "చూడటానికి స్వైప్ చేయండి",

  "nav.aria": "ప్రధాన",
  "nav.home": "Airhop హోమ్",
  "nav.skip": "కంటెంట్‌కు వెళ్లు",
  "nav.architecture": "ఆర్కిటెక్చర్",
  "nav.whitepaper": "వైట్‌పేపర్",
  "nav.faq": "ప్రశ్నోత్తరాలు",

  "footer.aria": "ఫుటర్",
  "footer.tagline": "ప్రైవేట్ మెష్ సంభాషణ",
  "footer.group.download": "డౌన్‌లోడ్",
  "footer.group.resources": "వనరులు",
  "footer.group.social": "సోషల్ మీడియా",
  "footer.group.legal": "చట్టపరమైన",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ఆర్కిటెక్చర్",
  "footer.link.brand": "బ్రాండ్ కిట్",
  "footer.link.blog": "బ్లాగు",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "సేవా నిబంధనలు",
  "footer.link.privacy": "గోప్యతా విధానం",
  "footer.link.license": "ప్రాజెక్ట్ లైసెన్స్",
  "footer.credit": "© {author} {heart} తో రూపొందించారు",

  "settings.language.label": "భాష",
  "settings.language.suggestion": "ఈ పేజీని తెలుగులో చూడండి",
  "settings.language.dismiss": "మూసివేయి",
  "settings.theme.group": "రంగు థీమ్",
  "settings.theme.light": "లైట్ థీమ్",
  "settings.theme.dark": "డార్క్ థీమ్",

  "home.hero.release": "తాజా విడుదల",
  "home.hero.title": "ఇంటర్నెట్ లేకుండా పనిచేసే మెసేజింగ్.",
  "home.hero.body":
    "సమీపంలోని ఫోన్‌లు Bluetooth మెష్‌గా ఏర్పడి మీ సందేశాలను ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేసి చేరవేస్తాయి. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "సర్వర్‌లు లేవు",
  "home.hero.body.no_accounts": "ఖాతాలు లేవు",
  "home.hero.body.no_tracking": "ట్రాకింగ్ లేదు",
  "home.hero.download": "యాప్ డౌన్‌లోడ్ చేయి",
  "home.hero.group.mobile": "మొబైల్",
  "home.hero.group.other": "ఇతర",
  "home.hero.option.zapstore": "Nostr లో సంతకం చేయబడింది",
  "home.hero.option.apk": "నేరుగా డౌన్‌లోడ్",
  "home.hero.option.soon": "త్వరలో వస్తుంది",
  "home.hero.option.relay": "రేడియో నోడ్",
  "home.hero.badges": "MIT లైసెన్స్ · ఉచితం, ఓపెన్ సోర్స్ · bitchat తో పనిచేస్తుంది",

  "home.about.eyebrow": "Airhop అంటే ఏమిటి",
  "home.about.title": "చాలా యాప్‌లు కేంద్రీయ సర్వర్‌పై ఆధారపడతాయి.",
  "home.about.sub":
    "సర్వర్‌ను నిఘాలో ఉంచవచ్చు, మూసివేయవచ్చు లేదా బ్లాక్ చేయవచ్చు. Airhop కు సర్వర్ లేదు, కాబట్టి ఒత్తిడి చేయడానికి కంపెనీ లేదు, మూసివేయడానికి సేవ లేదు.",
  "home.about.card": "సాంకేతిక అవలోకనం",
  "home.about.link.mesh": "Bluetooth Low Energy మెష్",
  "home.about.link.wire_protocol": "కమ్యూనికేషన్ ప్రోటోకాల్",
  "home.about.link.security_model": "భద్రతా నమూనాను",
  "home.about.body.built":
    "Airhop అనేది {mesh} ద్వారా పరికరం నుండి పరికరానికి ఎన్‌క్రిప్ట్ చేయబడిన సందేశాలు పంపడానికి రూపొందించిన ఓపెన్ సోర్స్, క్రాస్-ప్లాట్‌ఫారమ్ యాప్. ఇది {bitchat} యొక్క పునాదిపై నిర్మించబడింది, దాని {wire_protocol} మరియు {security_model} తిరిగి ఉపయోగిస్తుంది. ఇది ఇంటర్నెట్ కనెక్షన్ లేకుండానే పనిచేస్తుంది, సందేశాలు సమీప పరికరాల ద్వారా ఆటోమేటిక్‌గా చేరవేయబడతాయి (ఇంటి లోపల ఒక్కో అంచెకు సుమారు 30 నుండి 50 మీటర్లు, బహిరంగ ప్రదేశంలో ఇంకా ఎక్కువ), గరిష్ఠంగా 7 అంచెల వరకు.",
  "home.about.body.identity":
    "మీ గుర్తింపు మీ పరికరంలోనే సృష్టించబడి {ios_keychain} లేదా {android_keystore} లో నిల్వ చేయబడే {ed25519} కీ జత. ఖాతాలు లేవు, నమోదులు లేవు, ఏ సర్వర్‌నూ తాకేది ఏదీ లేదు, కాబట్టి యాప్‌ను తొలగిస్తే మీతో ముడిపడినది ఏదీ మిగలదు.",
  "home.about.body.crypto":
    "ప్రతి సెషన్ ప్రామాణీకరించబడిన హ్యాండ్‌షేక్ కోసం {noise} ప్రోటోకాల్‌ను ఉపయోగిస్తుంది. లైవ్ వ్యక్తిగత సందేశాలు {ratchet} అల్గారిథంను ఉపయోగిస్తాయి, కాబట్టి తర్వాత బయటపడిన కీ ఇప్పటికే పంపిన సందేశాలను తెరవలేదు. అత్యవసర తుడిచివేత ఒక్క సెకను కంటే తక్కువ సమయంలో అన్ని కీలను, సందేశాలను నాశనం చేస్తుంది.",
  "home.about.body.internet":
    "మీరు, మీ పరిచయం Bluetooth పరిధి బయట ఉన్నప్పుడు, {nostr} రిలేలు ఇంటర్నెట్ వారధిగా పనిచేస్తాయి, {nip17} తరహాలో బహుమతిలా చుట్టిన వ్యక్తిగత సందేశాలను ఉపయోగిస్తాయి, కాబట్టి మీరిద్దరూ ఆన్‌లైన్‌లో ఉన్నప్పుడల్లా మెష్ ప్రపంచమంతా విస్తరిస్తుంది. {arti} ను ఉపయోగించి iOS, Android రెండింటిలోనూ {tor} సపోర్ట్ అందుబాటులో ఉంది, Tor ను బ్లాక్ చేసే నెట్‌వర్క్‌ల కోసం {obfs4}, {snowflake}, {webtunnel} బ్రిడ్జిలతో.",
  "home.about.optional.title": "Airhop లో మీరు ఆన్ చేయగల ఐచ్ఛిక ఫీచర్‌లు ఉన్నాయి:",
  "home.about.optional.payments.label": "ఆఫ్‌లైన్ చెల్లింపులు:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} ప్రోటోకాల్ ఉపయోగించి మెష్ ద్వారా చెల్లింపులు పంపండి, స్వీకరించండి.",
  "home.about.body.compatible":
    "Airhop ప్రోటోకాల్ స్థాయిలో bitchat తో అనుకూలంగా ఉంటుంది. ఒకే మెష్‌లో ఉన్న Airhop పరికరం, bitchat పరికరం ఒకదాన్నొకటి ఆటోమేటిక్‌గా కనుగొని, ఎలాంటి సెటప్ లేకుండా సందేశాలు మార్చుకోగలవు.",

  "home.situations.eyebrow": "మీకు అవసరమైనప్పుడు",
  "home.situations.title": "నెట్‌వర్క్ పడిపోయిన రోజు కోసం.",
  "home.situations.sub":
    "ప్రకృతి వైపరీత్యాలు, ఇంటర్నెట్ నిలిపివేతలు, భారీ నిరసనలు, లేదా సిగ్నల్ అందని ఒక సాధారణ వారాంతం.",
  "home.situations.disaster.label": "విపత్తు",
  "home.situations.disaster.line":
    "టవర్లు పడిపోయాయి. బోర్డుపై ఉన్న నోటీసు అటుగా వెళ్లే ఎవరికైనా చేరుతుంది.",
  "home.situations.offgrid.label": "నెట్‌వర్క్‌కు దూరంగా",
  "home.situations.offgrid.line": "దారిలో రెండో రోజు. చివరి సిగ్నల్ బార్ నిన్నే మాయమైంది.",
  "home.situations.protest.label": "నిరసన",
  "home.situations.protest.line":
    "కరపత్రంపై ఉన్న QR కోడ్ ర్యాలీ కోసం ఎన్‌క్రిప్ట్ చేయబడిన ఛానెల్‌ను తెరుస్తుంది.",
  "home.situations.festival.label": "ఉత్సవం",
  "home.situations.festival.line":
    "మైదానంలో సిగ్నల్ లేదు. సందేశాలు అపరిచితుల ఫోన్‌ల ద్వారా అంచెలంచెలుగా వెళ్తాయి.",

  "home.showcase.eyebrow": "యాప్ చూడండి",
  "home.showcase.title": "సాధారణ మెసెంజర్, ఆఫ్‌లైన్‌లో.",
  "home.showcase.sub":
    "చాట్‌లు, ఛానెళ్లు, ఒక వాలెట్, ఒక గుర్తింపు. పైకి సుపరిచితం, కింద మెష్ పని చేస్తుంది.",
  "home.showcase.mesh.title": "మెష్",
  "home.showcase.mesh.caption":
    "పరిధిలో ఉన్న అందరూ, ఎంత దగ్గరగా ఉన్నారో దాని ప్రకారం అమర్చబడతారు. ఎవరినీ ముందుగా జోడించాల్సిన అవసరం లేదు.",
  "home.showcase.mesh.alt":
    "Airhop యాప్ యొక్క మెష్ స్క్రీన్, సిగ్నల్ బలం ఆధారంగా రాడార్‌పై అమర్చిన నలుగురు సమీప వ్యక్తులను చూపుతోంది.",
  "home.showcase.chats.title": "చాట్‌లు",
  "home.showcase.chats.caption":
    "సాధారణ సంభాషణలు. ప్రతి సందేశాన్ని చేరవేసే ఫోన్‌లు దాన్ని తెరవలేవు.",
  "home.showcase.chats.alt":
    "విద్యుత్ అంతరాయం సమయంలో Airhop లో ఒక వ్యక్తిగత సంభాషణ, మూడు ఫోన్‌ల ద్వారా చేరవేయబడింది.",
  "home.showcase.channels.title": "ఛానెళ్లు",
  "home.showcase.channels.caption":
    "ఒక వీధి అంత చిన్నవి లేదా ఒక ప్రాంతం అంత విశాలమైన పబ్లిక్ గదులు, అక్కడ ఉన్న ఎవరికైనా తెరిచి ఉంటాయి.",
  "home.showcase.channels.alt":
    "Airhop యాప్ యొక్క చాట్‌ల స్క్రీన్, వీధి, పరిసరాలు, నగరం, ప్రాంతం స్థాయిలకు పరిమితమైన పబ్లిక్ ఛానెళ్లను చూపుతోంది.",
  "home.showcase.wallet.title": "వాలెట్",
  "home.showcase.wallet.caption":
    "ఏ ఫోన్ ఆన్‌లైన్‌లో లేకుండానే, పక్కనే ఉన్న వ్యక్తికి Bluetooth ద్వారా ecash ఇవ్వండి.",
  "home.showcase.wallet.alt":
    "Airhop యాప్ యొక్క వాలెట్ స్క్రీన్, Bluetooth ద్వారా పంపగల ecash బ్యాలెన్స్‌ను చూపుతోంది.",
  "home.showcase.identity.title": "గుర్తింపు",
  "home.showcase.identity.caption":
    "సైన్ అప్ లేదు, ఫోన్ నంబర్ లేదు, ఇమెయిల్ లేదు. మీ ఫోన్‌లో మాత్రమే ఉండే ఒక కీ, అంతే.",
  "home.showcase.identity.alt":
    "Airhop యాప్ యొక్క ప్రొఫైల్ స్క్రీన్, ఖాతా లేకుండా పరికరంలోనే సృష్టించిన గుర్తింపును చూపుతోంది.",

  "home.how.eyebrow": "ఇది ఎలా పనిచేస్తుంది",
  "home.how.title": "మెష్ తనంతట తానే ఏర్పడుతుంది.",
  "home.how.sub":
    "సమీపంలోని నోడ్‌లు Bluetooth ద్వారా తనను తాను సరిచేసుకునే మెష్‌ను ఏర్పరుస్తాయి. ఇంటర్నెట్ ఉన్నప్పుడు Nostr రిలేలు దాన్ని విస్తరిస్తాయి, ఎవరి నియంత్రణలోనూ లేని విధంగా.",
  "home.how.discover.title": "కనుగొనడం",
  "home.how.discover.line":
    "Airhop లేదా bitchat నడుస్తున్న ఫోన్‌లు Bluetooth ద్వారా ఒకదాన్నొకటి ఆటోమేటిక్‌గా కనుగొంటాయి. పెయిరింగ్ లేదు, సెటప్ లేదు.",
  "home.how.relay.title": "చేరవేత",
  "home.how.relay.line":
    "సందేశం ఫోన్ నుండి ఫోన్‌కు, గరిష్ఠంగా 7 అంచెల వరకు వెళ్తుంది. మధ్యలోని ఫోన్‌లు తాము మోసుకెళ్లేదాన్ని ఎప్పుడూ చూడలేవు.",
  "home.how.reach.title": "మరింత దూరం",
  "home.how.reach.line":
    "ఇంటర్నెట్ ఉన్నప్పుడు, Nostr రిలేలు అదే సంభాషణను మరింత దూరం తీసుకెళ్తాయి, కావాలంటే Tor ద్వారా.",
  "home.how.diagram": "BLE మెష్ · స్థానిక పరికరం నుండి పరికరానికి నెట్‌వర్క్",
  "home.how.legend.node": "BLE మెష్ నోడ్ (ఆఫ్‌లైన్)",
  "home.how.legend.relay": "బహుళ అంచెల చేరవేత (Noise XX ఎన్‌క్రిప్షన్)",
  "home.how.legend.bitchat": "అదే మెష్‌లో bitchat తో అనుకూలం",
  "home.how.legend.nostr": "Nostr వారధి (ఇంటర్నెట్, ఆన్‌లైన్‌లో ఉన్నప్పుడు)",

  "home.map.aria": "Nostr రిలే స్థానాల ప్రపంచ పటం",
  "home.map.summary": "Nostr వారధి · {relays} · ప్రపంచవ్యాప్తంగా {locations}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "ఇది ఏం చేస్తుంది",
  "home.features.title": "నిజమైన మెసెంజర్, డెమో కాదు.",
  "home.features.sub":
    "చాట్, గుర్తింపు, నెట్‌వర్కింగ్, డబ్బు. ఇవన్నీ సిగ్నల్, ఖాతా, మధ్యవర్తి ఏదీ లేకుండా పనిచేసేలా నిర్మించబడ్డాయి.",

  "home.features.messaging.title": "మెసేజింగ్",
  "home.features.messaging.summary":
    "మెసెంజర్‌లో ఉండే ప్రతిదీ, వెనుక ఎలాంటి మౌలిక వసతులు లేకుండా.",
  "home.features.messaging.dms.name": "వ్యక్తిగత సందేశాలు",
  "home.features.messaging.dms.line":
    "ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేయబడినవి, డెలివరీ మరియు చదివిన రసీదులతో.",
  "home.features.messaging.groups.name": "ప్రైవేట్ ఛానెళ్లు, గ్రూపులు",
  "home.features.messaging.groups.line":
    "గదికి ఆహ్వాన లింక్‌లు, లేదా గరిష్ఠంగా 64 మందితో సంతకం చేసిన జాబితా.",
  "home.features.messaging.location.name": "లొకేషన్ ఛానెళ్లు",
  "home.features.messaging.location.line":
    "ఒక ప్రదేశానికి ముడిపడిన గదులు, ఒక వీధి నుండి ఒక ప్రాంతం వరకు.",
  "home.features.messaging.board.name": "నోటీసు బోర్డు",
  "home.features.messaging.board.line":
    "ఒక ప్రదేశంలో గరిష్ఠంగా 7 రోజులు పిన్ చేసిన నోటీసులు.",
  "home.features.messaging.files.name": "ఫోటోలు, వీడియో, ఫైళ్లు",
  "home.features.messaging.files.line":
    "ఏ ఫార్మాట్ అయినా, గరిష్ఠంగా 1 MiB, సిగ్నల్ అవసరం లేదు.",
  "home.features.messaging.notes.name": "వాయిస్ సందేశాలు",
  "home.features.messaging.notes.line":
    "రికార్డ్ చేసిన ఆడియో, దారి వివరాలు టైప్ చేయడం కంటే వేగంగా.",
  "home.features.messaging.voice.name": "లైవ్ వాయిస్, వీడియో",
  "home.features.messaging.voice.line":
    "మాట్లాడటానికి మైక్ నొక్కి పట్టుకోండి, లేదా పరిధిలో ఉన్న ఎవరికైనా లైవ్ వీడియో ప్రసారం చేయండి.",
  "home.features.messaging.ring.name": "గంట మోగించు",
  "home.features.messaging.ring.line":
    "సమీపంలోని పరిచయం ఫోన్‌లో గంట మోగించండి, వారు తమ సందేశాలు చూసేలా.",
  "home.features.messaging.forward.name": "నిల్వ చేసి చేరవేత",
  "home.features.messaging.forward.line":
    "సీల్ చేయబడి, వారికి చేరే వరకు సమీపంలోని ఫోన్ ద్వారా మోసుకెళ్లబడుతుంది.",

  "home.features.identity.title": "గుర్తింపు",
  "home.features.identity.summary":
    "నమోదు చేయాల్సింది ఏదీ లేదు, స్వాధీనం చేసుకోవడానికి ఏదీ లేదు.",
  "home.features.identity.keys.name": "కీ జత గుర్తింపు",
  "home.features.identity.keys.line": "ఈ ఫోన్‌లోనే తయారై, OS కీచైన్‌లో నిల్వ చేయబడుతుంది.",
  "home.features.identity.names.name": "సులభంగా చదవగల పేర్లు",
  "home.features.identity.names.line":
    "మీ కీ నుండి రూపొందుతాయి, ఎప్పుడూ ఎంచుకోబడవు లేదా నమోదు చేయబడవు.",
  "home.features.identity.qr.name": "QR పరిచయాలు",
  "home.features.identity.qr.line": "ఒక్క స్కాన్‌తో వారి పేరు మాత్రమే కాదు, కీలు కూడా వస్తాయి.",
  "home.features.identity.forward.name": "ఫార్వర్డ్ సీక్రెసీ",
  "home.features.identity.forward.line": "బయటపడిన కీ పాత సందేశాలను తెరవలేదు.",
  "home.features.identity.move.name": "కొత్త ఫోన్‌కు బదిలీ",
  "home.features.identity.move.line":
    "చాట్‌లు, వాలెట్ కొత్త ఫోన్‌కు వెళ్తాయి, తర్వాత పాత ఫోన్ తనను తాను తుడిచివేసుకుంటుంది.",
  "home.features.identity.panic.name": "అత్యవసర తుడిచివేత",
  "home.features.identity.panic.line": "ప్రతి కీ, ప్రతి సందేశం ఒక్క సెకను లోపే నాశనం.",

  "home.features.networking.title": "నెట్‌వర్కింగ్",
  "home.features.networking.summary": "ఫోన్‌లే నెట్‌వర్క్.",
  "home.features.networking.mesh.name": "Bluetooth మెష్",
  "home.features.networking.mesh.line":
    "ఇంటర్నెట్ లేదు, రౌటర్ లేదు, ప్రజల దగ్గర ఇప్పటికే ఉన్న ఫోన్‌లలోనే.",
  "home.features.networking.hops.name": "బహుళ అంచెల చేరవేత",
  "home.features.networking.hops.line":
    "ప్రతి ఫోన్ సందేశాలను ముందుకు చేరవేస్తుంది, గరిష్ఠంగా 7 అంచెల వరకు.",
  "home.features.networking.wifi.name": "Wi-Fi వేగవంతమైన మార్గం",
  "home.features.networking.wifi.line":
    "రెండు Android ఫోన్‌లు లేదా రెండు iPhone ల మధ్య వేగవంతమైన బదిలీలు.",
  "home.features.networking.lan.name": "స్థానిక నెట్‌వర్క్",
  "home.features.networking.lan.line":
    "ఒకే Wi-Fi లేదా హాట్‌స్పాట్, iPhone మరియు Android కలిసి.",
  "home.features.networking.bridge.name": "మెష్ బ్రిడ్జ్",
  "home.features.networking.bridge.line":
    "ఇంటర్నెట్ ద్వారా మీ పబ్లిక్ చాట్‌ను పరిధి బయట ఉన్నవారితో కలుపుతుంది.",
  "home.features.networking.bitchat.name": "bitchat తో అనుకూలం",
  "home.features.networking.bitchat.line":
    "రెండు యాప్‌లు ఎలాంటి సెటప్ లేకుండా ఒకే మెష్‌లో చేరతాయి.",

  "home.features.internet.title": "ఇంటర్నెట్",
  "home.features.internet.summary": "ఒక పొడిగింపు, ఎప్పుడూ తప్పనిసరి కాదు.",
  "home.features.internet.nostr.name": "Nostr ప్రత్యామ్నాయం",
  "home.features.internet.nostr.line":
    "వ్యక్తిగత సందేశాలు, లొకేషన్ ఛానెళ్లు రేడియో పరిధి దాటి కూడా కొనసాగుతాయి.",
  "home.features.internet.relays.name": "జియో-రిలే అన్వేషణ",
  "home.features.internet.relays.line": "300+ స్వతంత్ర పబ్లిక్ రిలేలు, వాటిలో ఏదీ మాది కాదు.",
  "home.features.internet.gateway.name": "ఇంటర్నెట్ గేట్‌వే",
  "home.features.internet.gateway.line":
    "మీ కనెక్షన్‌ను పంచుకోండి, తద్వారా సమీపంలోని ఆఫ్‌లైన్ ఫోన్ లొకేషన్ ఛానెళ్లను చేరుకోగలదు.",
  "home.features.internet.tor.name": "Tor అనుసంధానం",
  "home.features.internet.tor.line":
    "రెండు ప్లాట్‌ఫారమ్‌లలోనూ Tor ద్వారా వెళ్తుంది, కాబట్టి రిలేలు మీ IP చిరునామాను ఎప్పుడూ చూడవు.",

  "home.features.optional.title": "ఐచ్ఛికం",
  "home.features.optional.summary": "డిఫాల్ట్‌గా ఆఫ్. మీకు కావాలంటే ఆన్.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "ఏ ఫోన్ ఆన్‌లైన్‌లో లేకుండానే పక్కనున్న వ్యక్తికి చెల్లించండి.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning నెట్‌వర్క్ ద్వారా బిట్‌కాయిన్‌లో టాప్ అప్ చేయండి లేదా ఉపసంహరించండి.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Nostr పరిచయానికి చెల్లించండి, వారి కీకి లాక్ చేయబడుతుంది కాబట్టి వారు మాత్రమే ఖర్చు చేయగలరు.",
  "home.features.optional.recovery.name": "వాలెట్ పునరుద్ధరణ",
  "home.features.optional.recovery.line":
    "12 పదాలతో కొత్త ఫోన్‌లో మీ బ్యాలెన్స్ తిరిగి వస్తుంది.",

  "home.compare.eyebrow": "పోలిక",
  "home.compare.title": "ఆఫ్‌లైన్, అదనపు హార్డ్‌వేర్ లేకుండా, ఓపెన్.",
  "home.compare.sub":
    "ఇక్కడ ఉన్న ప్రతి యాప్ ఏదో ఒకదానిలో మంచిదే. నెట్‌వర్క్ పనిచేయనప్పుడు కూడా పనిచేసేవి వాటిలో కొన్ని మాత్రమే.",
  "home.compare.col.project": "ప్రాజెక్ట్",
  "home.compare.col.transport": "మాధ్యమం",
  "home.compare.col.encryption": "ఎన్‌క్రిప్షన్",
  "home.compare.col.offline": "ఆఫ్‌లైన్‌లో పనిచేస్తుంది",
  "home.compare.col.hardware_free": "అదనపు హార్డ్‌వేర్ అక్కర్లేదు",
  "home.compare.col.open_source": "ఓపెన్ సోర్స్",
  "home.compare.mark.yes": "అవును",
  "home.compare.mark.no": "కాదు",
  "home.compare.mark.partial": "పాక్షికం, క్లయింట్‌లు ఓపెన్ సోర్స్, సర్వర్‌లు కాదు",
  "home.compare.mark.partial_hint": "క్లయింట్‌లు ఓపెన్ సోర్స్, సర్వర్‌లు కాదు",
  "home.compare.transport.servers": "కేంద్రీకృత సర్వర్‌లు",
  "home.compare.transport.onion": "ఆనియన్ రూటింగ్ (సర్వీస్ నోడ్‌లు)",
  "home.compare.transport.nostr": "Nostr రిలేలు",
  "home.compare.transport.lora": "LoRa రేడియో",
  "home.compare.transport.sub_ghz": "యాజమాన్య sub-GHz రేడియో",

  "home.explore.eyebrow": "పారదర్శకం, నిజాయితీ",
  "home.explore.title": "ఇక్కడి ప్రతి వాదనను తనిఖీ చేయవచ్చు.",
  "home.explore.sub":
    "కోడ్, ప్రోటోకాల్, ప్రణాళికలు బహిరంగంగా ఉన్నాయి. పరిమితులు కూడా. మా మాట నమ్మే ముందు మీరే వాటిని తనిఖీ చేయండి.",
  "home.explore.audit.chip": "ఆడిట్ పెండింగ్",
  "home.explore.audit.headline": "Airhop కు ఇంకా బాహ్య భద్రతా ఆడిట్ జరగలేదు.",
  "home.explore.audit.body":
    "{headline} కోడ్ అంతా విడుదలకు ముందు వ్యక్తిగతంగా సమీక్షించబడి, ఒక {review} ద్వారా కూడా పరీక్షించబడుతుంది, Airhop ఉపయోగించే క్రిప్టోగ్రాఫిక్ లైబ్రరీని Cure53 ఆడిట్ చేసింది, కానీ అది యాప్ యొక్క అధికారిక ఆడిట్‌కు ప్రత్యామ్నాయం కాదు. {version} కోసం ఒక ఆడిట్ ప్రణాళికలో ఉంది. అప్పటివరకు సున్నితమైన అవసరాలకు దీనిపై ఆధారపడకండి.",
  "home.explore.audit.link.review": "భద్రతా సమీక్ష ఏజెంట్",
  "home.explore.source.title": "సోర్స్ కోడ్",
  "home.explore.source.desc":
    "అంతా MIT లైసెన్స్ కింద GitHub లో. ఇష్యూలు, pull request లు, చర్చలు తెరిచి ఉన్నాయి.",
  "home.explore.protocol.title": "ప్రోటోకాల్ స్పెసిఫికేషన్",
  "home.explore.protocol.desc":
    "కచ్చితమైన డేటా ఫార్మాట్, BLE UUID లు, స్థిరాంకాలు, bitchat తో పంచుకున్నవి.",
  "home.explore.architecture.title": "ఆర్కిటెక్చర్",
  "home.explore.architecture.desc":
    "పంపు నొక్కడం నుండి రేడియోపై బైట్‌ల వరకు, పూర్తి సాంకేతిక వివరణ.",
  "home.explore.roadmap.title": "రోడ్‌మ్యాప్",
  "home.explore.roadmap.desc":
    "v0.5.0 నుండి v2.0.0 వరకు వెర్షన్ లక్ష్యాలు, ప్రణాళికలోని ఆడిట్‌తో సహా.",
  "home.explore.vision.title": "దృక్పథం",
  "home.explore.vision.desc": "Airhop ఎందుకు ఉంది, ఒత్తిడిలోనూ మారని సూత్రాలు.",
  "home.explore.brand.title": "బ్రాండ్ కిట్",
  "home.explore.brand.desc":
    "పిక్సెల్ పక్షి, రంగు మరియు అక్షర శైలి టోకెన్‌లు, ప్రెస్ సామగ్రి, ప్రామాణిక వివరణ.",

  "home.contribute.eyebrow": "ఈ ప్రాజెక్ట్‌కు మద్దతు ఇవ్వండి",
  "home.contribute.title": "స్వతంత్రం, బహిరంగం.",
  "home.contribute.sub":
    "పెట్టుబడిదారులు లేరు, ప్రకటనలు లేవు, చెల్లింపు ప్లాన్ లేదు. ఏదేమైనా ప్రతి ఫీచర్ ఉచితంగానే ఉంటుంది, దీన్ని ఉపయోగకరంగా భావించే వ్యక్తులే ఈ పనికి నిధులు అందిస్తారు.",
  "home.contribute.sponsor.donate": "ఒకసారి విరాళం ఇవ్వు",
  "home.contribute.sponsor.github": "GitHub లో స్పాన్సర్ చేయి",

  "page.architecture.eyebrow": "డాక్యుమెంటేషన్",
  "page.architecture.title": "ఆర్కిటెక్చర్",
  "page.architecture.toc": "ఈ పేజీలో",

  "page.blog.title": "బ్లాగు",
  "page.blog.meta": "నెట్‌వర్క్‌లు, ఎన్‌క్రిప్షన్, ఆఫ్‌లైన్ చెల్లింపులు, రేడియో గురించిన వ్యాసాలు.",
  "page.blog.back": "బ్లాగుకు తిరిగి వెళ్లు",

  "page.faq.eyebrow": "ప్రశ్నోత్తరాలు",
  "page.faq.title": "తరచుగా అడిగే ప్రశ్నలు",
  "page.faq.meta": "Airhop గురించి సాధారణ ప్రశ్నలు.",
  "page.faq.contact":
    "ఇక్కడ సమాధానం లేని ప్రశ్నలను {email} కు పంపవచ్చు, లేదా {github} లో చర్చను ప్రారంభించి అడగవచ్చు.",

  "page.brand.eyebrow": "బ్రాండ్",
  "page.brand.title": "బ్రాండ్ కిట్",
  "page.brand.meta":
    "వ్యాసం, స్టోర్ జాబితా, ప్రసంగం లేదా README లో Airhop ను ఉపయోగించడానికి అవసరమైన సామగ్రి, నియమాలు. ప్రస్తావనకు, ప్రెస్‌కు ఉచితంగా ఉపయోగించవచ్చు.",

  "page.legal.eyebrow": "చట్టపరమైన",
  "page.privacy.title": "గోప్యతా విధానం",
  "page.terms.title": "సేవా నిబంధనలు",

  "page.notfound.title": "పేజీ కనుగొనబడలేదు",
  "page.notfound.body": "మీరు వెతుకుతున్న పేజీ లేదు లేదా వేరే చోటుకు తరలించబడింది.",

  "page.english_only": "ఈ పేజీ ఇంగ్లీషులో మాత్రమే అందుబాటులో ఉంది.",

  "seo.breadcrumb.home": "హోమ్",

  "seo.home.title": "Airhop — ఆఫ్‌లైన్‌లోనూ పనిచేసే ప్రైవేట్ మెసెంజర్",
  "seo.home.description":
    "iOS, Android కోసం ప్రైవేట్, పరికరం నుండి పరికరానికి మెసేజింగ్. ఇంటర్నెట్ లేదు, సర్వర్‌లు లేవు, ఖాతాలు లేవు. ఎక్కడైనా Bluetooth మెష్ ద్వారా సంభాషించండి.",

  "seo.architecture.title": "ఆర్కిటెక్చర్ — Airhop",
  "seo.architecture.description":
    "Airhop ఎలా పనిచేస్తుంది, మొదటి నుండి చివరి వరకు: గుర్తింపు, మాధ్యమ ఎంపిక, Bluetooth మెష్, ఎన్‌క్రిప్షన్, ఇంటర్నెట్ లేయర్, Tor, ఆఫ్‌లైన్ ecash, bitchat అనుకూల డేటా ఫార్మాట్.",
  "seo.architecture.breadcrumb": "ఆర్కిటెక్చర్",
  "seo.architecture.headline": "Airhop ఆర్కిటెక్చర్",
  "seo.architecture.summary":
    "Airhop యొక్క పూర్తి సాంకేతిక వివరణ: గుర్తింపు, మాధ్యమాలు, Bluetooth మెష్, ఎన్‌క్రిప్షన్, Nostr ఇంటర్నెట్ లేయర్, Tor, Cashu వాలెట్, డేటా ఫార్మాట్.",

  "seo.blog.title": "బ్లాగు — Airhop",
  "seo.faq.title": "తరచుగా అడిగే ప్రశ్నలు — Airhop",
  "seo.faq.description":
    "Airhop Bluetooth మెష్ మెసేజింగ్, ఎన్‌క్రిప్షన్, ఆఫ్‌లైన్ చెల్లింపులు, Nostr ఇంటర్నెట్ లేయర్, bitchat అనుకూలత గురించి సమాధానాలు.",
  "seo.faq.breadcrumb": "ప్రశ్నోత్తరాలు",

  "seo.brand.title": "బ్రాండ్ కిట్ — Airhop",
  "seo.brand.description":
    "Airhop బ్రాండ్ కిట్: పిక్సెల్ పక్షి గుర్తు, వర్డ్‌మార్క్, రంగు మరియు అక్షర శైలి టోకెన్‌లు, ప్రెస్ సామగ్రి, ప్రామాణిక వివరణ.",
  "seo.brand.breadcrumb": "బ్రాండ్ కిట్",

  "seo.privacy.title": "గోప్యతా విధానం — Airhop",
  "seo.privacy.description":
    "Airhop డేటాను ఎలా నిర్వహిస్తుంది: ఖాతాలు లేవు, సర్వర్‌లు లేవు, ట్రాకింగ్ లేదు. మీ గుర్తింపు, సందేశాలు మీ పరికరంలోనే ఉంటాయి.",
  "seo.privacy.breadcrumb": "గోప్యతా విధానం",

  "seo.terms.title": "సేవా నిబంధనలు — Airhop",
  "seo.terms.description": "Airhop యాప్ మరియు వెబ్‌సైట్ వినియోగానికి వర్తించే నిబంధనలు.",
  "seo.terms.breadcrumb": "సేవా నిబంధనలు",

  "seo.notfound.title": "పేజీ కనుగొనబడలేదు — Airhop",
  "seo.notfound.description": "మీరు వెతుకుతున్న పేజీ లేదు లేదా వేరే చోటుకు తరలించబడింది.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} రిలే",
    other: "{count} రిలేలు",
  },
  "home.map.locations": {
    one: "{count} ప్రదేశం",
    other: "{count} ప్రదేశాలు",
  },
};

export const locale: Locale = { strings, plurals };

// te: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "వెనుకకు",
  "common.close": "మూసివేయి",
  "common.cancel": "రద్దు చేయి",
  "common.ok": "సరే",
  "common.done": "పూర్తయింది",
  "common.continue": "కొనసాగించు",
  "common.try_again": "మళ్లీ ప్రయత్నించు",
  "common.camera_failed": "కెమెరాను తెరవడం సాధ్యం కాలేదు",
  "common.add": "జోడించు",
  "common.remove": "తీసివేయి",
  "common.delete": "తొలగించు",
  "common.copy": "కాపీ చేయి",
  "common.copied": "కాపీ చేయబడింది",
  "common.share": "షేర్ చేయి",
  "common.settings": "సెట్టింగులు",
  "common.on": "ఆన్",
  "common.off": "ఆఫ్",

  // ---- Dates ----
  "format.today": "ఈరోజు",
  "format.yesterday": "నిన్న",
  "format.just_now": "ఇప్పుడే",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "చాట్‌లు",
  "nav.tab.mesh": "మెష్",
  "nav.tab.wallet": "వాలెట్",
  "nav.tab.profile": "మీరు",
  "a11y.tab.new_peers": "{label}, సమీపంలో కొత్త వ్యక్తి",
  "nav.notifications": "నోటిఫికేషన్‌లు",
  "chat.subtab.channels": "ఛానెళ్లు",
  "chat.subtab.direct": "వ్యక్తిగతం",
  "chat.subtab.dms": "వ్యక్తిగత సందేశాలు",
  "chat.search.placeholder": "చాట్‌లలో వెతకండి…",
  "chat.search.a11y": "చాట్‌లు, సందేశాలలో వెతుకు",
  "chat.search.close": "శోధన మూసివేయి",
  "chat.search.clear": "శోధన క్లియర్ చేయి",
  "chat.filter.a11y": "చాట్‌లను ఫిల్టర్ చేయి",
  "chat.filter.all": "అన్నీ",
  "chat.filter.unread": "చదవనివి",
  "chat.filter.groups": "గ్రూపులు",
  "chat.filter.verified": "ధృవీకరించినవి",
  "chat.filter.nearby": "సమీపంలో",
  "chat.filter.private": "ప్రైవేట్",
  "chat.filter.none": "ఈ ఫిల్టర్‌కు సరిపోయే చాట్‌లు లేవు",
  "mesh.view.radar": "రాడార్ వీక్షణ",
  "mesh.view.list": "జాబితా వీక్షణ",
  "mesh.view.radar_short": "రాడార్",
  "mesh.view.list_short": "జాబితా",

  // ---- Legal document names ----
  "legal.last_updated": "చివరి అప్‌డేట్: {date}",
  "legal.terms": "సేవా నిబంధనలు",
  "legal.privacy": "గోప్యతా విధానం",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ప్రైవేట్ మెష్ సంభాషణ",
  "onboarding.welcome.cta": "ప్రారంభించు",
  "onboarding.welcome.cta_hint": "కొనసాగడానికి కింది నిబంధనలకు అంగీకరించండి",
  "onboarding.welcome.consent_a11y": "సేవా నిబంధనలు, గోప్యతా విధానానికి అంగీకరించు",
  "onboarding.welcome.open_terms": "సేవా నిబంధనలను తెరువు",
  "onboarding.welcome.open_privacy": "గోప్యతా విధానాన్ని తెరువు",
  "onboarding.welcome.consent":
    "{cta} నొక్కడం ద్వారా, మీరు మా {terms} మరియు {privacy} కు అంగీకరిస్తున్నారు.",
  "onboarding.welcome.transfer": "మరొక ఫోన్ నుండి బదిలీ చేయి",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "మీ గుర్తింపును రూపొందిస్తోంది",
  "onboarding.identity.body":
    "ఈ పరికరంలో మీ క్రిప్టోగ్రాఫిక్ కీలను సృష్టిస్తోంది.\nఏదీ ఎక్కడికీ పంపబడదు.",
  "onboarding.identity.failed_heading": "మీ కీలను సృష్టించడం సాధ్యం కాలేదు",
  "onboarding.identity.failed_body":
    "ఈ పరికరం Airhop ను వాటిని సురక్షితంగా నిల్వ చేయనివ్వలేదు. మళ్లీ ప్రయత్నించండి, లేదా మీ ఫోన్‌ను రీస్టార్ట్ చేసి Airhop ను మళ్లీ తెరవండి.",
  "onboarding.identity.steps_list_a11y":
    "దశలు: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519 స్టాటిక్ కీ జతను రూపొందిస్తోంది",
  "onboarding.identity.step.ed25519": "Ed25519 సంతకం కీ జతను రూపొందిస్తోంది",
  "onboarding.identity.step.keychain": "కీలను OS కీచైన్‌లో నిల్వ చేస్తోంది",
  "onboarding.identity.step.peer_id": "మెష్ ID ని లెక్కిస్తోంది",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "మెష్‌లో మీ పేరు",
  "onboarding.username.peer_id": "మెష్ ID",
  "onboarding.username.card_full_a11y":
    "మెష్‌లో మీ పేరు {username}. మెష్ ID {peerID}. అల్గారిథం: {algorithm}. స్టోరేజ్: {storage}. ఖాతా అవసరం: {account}.",
  "onboarding.username.explanation":
    "ఈ వినియోగదారు పేరు మీ పబ్లిక్ కీ నుండి నిర్ణీత పద్ధతిలో రూపొందించబడింది. మీ మెష్ ID ని చూసే ప్రతి పరికరంలో ఇది ఒకేలా ఉంటుంది.",
  "onboarding.username.cta": "Airhop లోకి ప్రవేశించు",
  "onboarding.username.prop.algorithm": "అల్గారిథం",
  "onboarding.username.prop.storage": "స్టోరేజ్",
  "onboarding.username.prop.storage_value": "OS కీచైన్ మాత్రమే",
  "onboarding.username.prop.account": "ఖాతా అవసరం",
  "onboarding.username.prop.account_value": "లేదు",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "మరొక ఫోన్ నుండి బదిలీ",
  "onboarding.transfer.preparing": "సిద్ధమవుతోంది",
  "onboarding.transfer.scan_heading": "మీ పాత ఫోన్‌తో ఈ కోడ్‌ను స్కాన్ చేయండి",
  "onboarding.transfer.step_open": "మీ పాత ఫోన్‌లో Airhop తెరవండి",
  "onboarding.transfer.step_go": "{tab} కు వెళ్లండి, ఆపై {row}",
  "onboarding.transfer.step_scan": "దానిని ఈ కోడ్ వైపు చూపండి",
  "onboarding.transfer.network_note":
    "రెండు ఫోన్‌లు ఒకే Wi-Fi లో లేదా హాట్‌స్పాట్‌లో ఉండాలి. ఏదీ ఇంటర్నెట్ ద్వారా వెళ్లదు.",
  "onboarding.transfer.qr_a11y": "బదిలీ కోడ్. మీ పాత ఫోన్‌లోని Airhop తో దీన్ని స్కాన్ చేయండి.",
  "onboarding.transfer.offline_title": "Wi-Fi కి కనెక్ట్ అవ్వండి",
  "onboarding.transfer.offline_body":
    "రెండు ఫోన్‌లను ఒకే Wi-Fi కి కనెక్ట్ చేయండి, లేదా ఒక ఫోన్‌లో హాట్‌స్పాట్ ఆన్ చేసి మరొక ఫోన్‌ను దానికి కనెక్ట్ చేయండి. ఇంటర్నెట్ అవసరం లేదు.",
  "onboarding.transfer.incoming": "{name} ను బదిలీ చేస్తోంది",
  "onboarding.transfer.confirm_title": "మీ పాత ఫోన్‌ను చూడండి",
  "onboarding.transfer.confirm_body":
    "మీ పాత ఫోన్ ఇవే పదాలను చూపాలి. అది వేరే పదాలను చూపితే, లేదా ఏమీ చూపకపోతే, రద్దు చేయండి.",
  "onboarding.transfer.confirm_cta": "సరిపోలాయి",
  "onboarding.transfer.waiting_old": "మీ పాత ఫోన్‌లో {action} నొక్కండి",
  "onboarding.transfer.receiving": "స్వీకరిస్తోంది {percent}%",
  "onboarding.transfer.saving": "ఈ ఫోన్‌లో సేవ్ చేస్తోంది",
  "onboarding.transfer.releasing": "మీ పాత ఫోన్‌లో పూర్తి చేస్తోంది",
  "onboarding.transfer.keep_open": "ఇది పూర్తయ్యే వరకు రెండు ఫోన్‌లను తెరిచి ఉంచండి.",
  "onboarding.transfer.check_title": "మీ పాత ఫోన్‌ను చూడండి",
  "onboarding.transfer.check_body":
    "అంతా ఈ ఫోన్‌లో ఉంది. కొనసాగే ముందు, మీ పాత ఫోన్ తుడిచివేయబడిందని చూపుతోందని నిర్ధారించుకోండి, లేదా దానిలో “ఈ ఫోన్‌ను తుడిచివేయి” ఎంచుకోండి.",
  "onboarding.transfer.failed_title": "బదిలీ పూర్తి కాలేదు",
  "onboarding.transfer.failed_canceled":
    "మీ పాత ఫోన్‌లో బదిలీ రద్దు చేయబడింది. ఇక్కడ ఏదీ సేవ్ కాలేదు.",
  "onboarding.transfer.failed_interrupted": "కనెక్షన్ తెగిపోయింది. ఇక్కడ ఏదీ సేవ్ కాలేదు.",
  "onboarding.transfer.failed_storage":
    "వచ్చిన దాన్ని ఈ ఫోన్ సేవ్ చేయలేకపోయింది, కాబట్టి ఏదీ ఉంచబడలేదు.",
  "onboarding.transfer.failed_incompatible":
    "మీ పాత ఫోన్‌లో కొత్త Airhop నడుస్తోంది. ఈ ఫోన్‌ను అప్‌డేట్ చేసి, మళ్లీ ప్రయత్నించండి.",
  "onboarding.transfer.failed_unavailable": "ఈ ఫోన్ లోకల్ నెట్‌వర్క్ కనెక్షన్‌ను తెరవలేదు.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop కు స్వాగతం!",
  "onboarding.hello.p1":
    "Airhop అనేది bitchat ఆధారంగా రూపొందించిన స్వతంత్ర, ఓపెన్ సోర్స్ సైడ్ ప్రాజెక్ట్. ఇది bitchat ప్రాజెక్ట్‌తో అనుబంధం ఉన్నది కాదు, దాని ఆమోదం పొందినది కాదు, ఇప్పటికే ఉన్న ఏ యాప్ లేదా సేవ యొక్క అనుకరణ కూడా కాదు, నేను నిర్మించి కమ్యూనిటీతో పంచుకోవడానికి ఇష్టపడే ఒక ప్రాజెక్ట్ మాత్రమే.",
  "onboarding.hello.p2":
    "ఇది మొదటి iOS, Android విడుదల, కాబట్టి నేను స్నేహితులతో పరీక్షించినప్పటికీ, మీకు కొన్ని బగ్‌లు ఎదురుకావచ్చు. అలా జరిగితే, లేదా ఏదైనా ఫీచర్ కోసం మీకు ఆలోచన ఉంటే, మీ నుండి వినడానికి ఇష్టపడతాను. {github} లో ఒక ఇష్యూ తెరవండి లేదా {email} కు నాకు ఈమెయిల్ పంపండి.",
  "onboarding.hello.p3":
    "Airhop మీకు ఉపయోగపడితే, {github} లో స్టార్ ఇవ్వడం లేదా {store} లో రివ్యూ రాయడం పరిగణించండి. దీనివల్ల ఎక్కువ మంది ఈ ప్రాజెక్ట్‌ను కనుగొంటారు. ప్రయత్నించినందుకు ధన్యవాదాలు!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "మీ ఫోన్ అడిగే ముందు",
  "onboarding.primer.lede": "ప్రతి ఒక్కటి ఏమి చేస్తుందో, ఏమి చేయదో ఇక్కడ ఉంది.",
  "onboarding.primer.bluetooth.title": "బ్లూటూత్",
  "onboarding.primer.bluetooth.body":
    "సమీపంలోని పరికరాలను కనుగొని, వాటి మధ్య సందేశాలను చేరవేస్తుంది. ఇది మెష్‌ను ఏర్పరుస్తుంది మరియు ఇంటర్నెట్ కనెక్షన్ లేకుండా పనిచేస్తుంది.",
  "onboarding.primer.location.title": "లొకేషన్",
  "onboarding.primer.location.body":
    "వీధి నుండి ప్రాంతం వరకు, సమీప ప్రదేశాల ఛానెళ్లలో మిమ్మల్ని చేరుస్తుంది. Airhop మిమ్మల్ని ఎప్పుడూ ట్రాక్ చేయదు, మీ ఖచ్చితమైన లొకేషన్ ఎప్పుడూ మీ పరికరాన్ని దాటి వెళ్లదు.",
  "onboarding.primer.notifications.title": "నోటిఫికేషన్‌లు",
  "onboarding.primer.notifications.body":
    "యాప్ మూసి ఉన్నప్పుడు కూడా కొత్త సందేశాల అలర్ట్‌లు పొందండి. నోటిఫికేషన్‌లు ఏ సర్వర్ ప్రమేయం లేకుండా మీ పరికరంలోనే సృష్టించబడతాయి.",
  "onboarding.primer.footnote":
    "మీరు వద్దనవచ్చు. అప్పుడు కూడా సందేశాలు ఇంటర్నెట్ ద్వారా వెళ్తాయి, తర్వాత సెట్టింగులలో మీ నిర్ణయాన్ని మార్చుకోవచ్చు.",
  "onboarding.primer.cta_a11y": "అనుమతి అభ్యర్థనలకు కొనసాగించు",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "బ్లూటూత్ యాక్సెస్",
  "permission.bluetooth.purpose": "మెష్ ద్వారా సమీప పరికరాలను కనుగొనడానికి",
  "permission.location.label": "లొకేషన్ యాక్సెస్",
  "permission.location.purpose": "బ్లూటూత్ పరిధి దాటి లొకేషన్ ఛానెళ్లను చేరుకోవడానికి",
  "permission.open_settings": "సెట్టింగులు తెరువు",
  "permission.not_now": "ఇప్పుడు కాదు",
  "permission.blocked_title": "{label} ఆఫ్‌లో ఉంది",
  "permission.blocked_body": "{purpose} సెట్టింగులలో దీన్ని ఆన్ చేయండి.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "ఏదో తప్పు జరిగింది",
  "error.boundary.body":
    "Airhop కు ఊహించని సమస్య ఎదురైంది, అది చూపిస్తున్న దాన్ని ఆపవలసి వచ్చింది.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "మీ కీలను తెరవడం సాధ్యం కాదు",
  "launch.keys_unreadable_body":
    "మీ ఫోన్ Airhop యొక్క కీలను అన్‌లాక్ చేయలేదు. ఫోన్‌ను అన్‌లాక్ చేసి, మళ్లీ ప్రయత్నించండి.",
  "launch.start_over": "తుడిచివేసి మళ్లీ ప్రారంభించు",
  "launch.start_over_confirm_title": "ఈ ఫోన్‌ను తుడిచివేయాలా?",
  "launch.start_over_confirm_body":
    "ఈ ఫోన్‌లోని మీ గుర్తింపు, సందేశాలు, పరిచయాలు, వాలెట్ నాశనం చేయబడతాయి, మీరు కొత్త వ్యక్తిగా మళ్లీ ప్రారంభిస్తారు. దీన్ని రద్దు చేయడం సాధ్యం కాదు.",

  // ---- App lock ----
  "lock.title": "Airhop లాక్ చేయబడింది",
  "lock.body": "మీ ఫోన్ స్క్రీన్ లాక్‌తో దీన్ని అన్‌లాక్ చేయండి.",
  "lock.unlock": "అన్‌లాక్ చేయి",
  "lock.auth_prompt": "Airhop తెరవడానికి ఇది మీరేనని నిర్ధారించండి",

  // ---- Chats: channel list ----
  "chat.channels.default": "డిఫాల్ట్ ఛానెళ్లు",
  "chat.channels.yours": "మీ ఛానెళ్లు",
  "chat.channels.none": "ఇంకా ఛానెళ్లు లేవు",
  "chat.channels.none_hint": "చేరడానికి లేదా సృష్టించడానికి పైన ఉన్న {plus} నొక్కండి.",
  "chat.channels.none_desc":
    "ఇంకా ఛానెళ్లు లేవు. చేరడానికి లేదా సృష్టించడానికి హెడర్‌లోని జోడించు బటన్‌ను ఉపయోగించండి.",
  "chat.channels.show_fewer": "తక్కువ డిఫాల్ట్ ఛానెళ్లు చూపు",
  "chat.channels.show_less": "తక్కువ చూపు",
  "chat.channels.info": "ఛానెల్ సమాచారం",
  "chat.channels.pin": "ఛానెల్‌ను పిన్ చేయి",
  "chat.channels.unpin": "ఛానెల్‌ను అన్‌పిన్ చేయి",
  "chat.channels.mute": "ఛానెల్‌ను మ్యూట్ చేయి",
  "chat.channels.unmute": "ఛానెల్‌ను అన్‌మ్యూట్ చేయి",
  "chat.channels.leave": "ఛానెల్ నుండి నిష్క్రమించు",
  "chat.channels.leave_confirm": "నిష్క్రమించు",
  "chat.channels.clear_body":
    "{name} లోని అన్ని సందేశాలను తొలగించాలా? దీన్ని రద్దు చేయడం సాధ్యం కాదు.",
  "chat.channels.leave_body":
    "{name} నుండి నిష్క్రమించాలా? మీకు దీని సందేశాలు రావడం ఆగిపోతుంది, దీని చరిత్ర ఈ పరికరం నుండి తీసివేయబడుతుంది.",
  "chat.channels.more_options": "{name} కోసం మరిన్ని ఎంపికలు",
  "chat.channels.row_hint": "మరిన్ని ఎంపికల కోసం రెండుసార్లు నొక్కి పట్టుకోండి",
  "chat.channels.teleported_tag": "{level}  ·  దూరం నుండి",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "చాట్ క్లియర్ చేయి",
  "chat.dm.remove_contact": "పరిచయాన్ని తీసివేయి",
  "chat.dm.block": "ఈ వ్యక్తిని బ్లాక్ చేయి",
  "chat.dm.block_confirm": "బ్లాక్ చేయి",
  "chat.dm.delete": "చాట్‌ను తొలగించు",
  "chat.dm.delete_body":
    "ఇది మీ జాబితా నుండి సంభాషణను తీసివేసి, దాని సందేశాలను తొలగిస్తుంది. పరిచయం అలాగే ఉంటుంది, వారి నుండి కొత్త సందేశం వస్తే కొత్త చాట్ మొదలవుతుంది.",
  "chat.dm.in_range": "పరిధిలో",
  "chat.dm.row_hint": "మరిన్ని ఎంపికల కోసం రెండుసార్లు నొక్కి పట్టుకోండి",
  "chat.dm.none": "వ్యక్తిగత సందేశాలు లేవు",
  "chat.dm.none_desc":
    "ఎన్‌క్రిప్ట్ చేయబడిన వ్యక్తిగత సందేశం ప్రారంభించడానికి మెష్ ట్యాబ్‌కు వెళ్లి ఒక వ్యక్తిని నొక్కండి.",
  "chat.dm.contact_info": "పరిచయ సమాచారం",
  "chat.group.info": "గ్రూప్ సమాచారం",
  "chat.dm.pin": "చాట్‌ను పిన్ చేయి",
  "chat.dm.unpin": "చాట్‌ను అన్‌పిన్ చేయి",
  "chat.dm.mute": "చాట్‌ను మ్యూట్ చేయి",
  "chat.dm.unmute": "చాట్‌ను అన్‌మ్యూట్ చేయి",
  "chat.dm.clear_body":
    "{name} తో ఉన్న అన్ని సందేశాలను తొలగించాలా? దీన్ని రద్దు చేయడం సాధ్యం కాదు.",
  "chat.dm.remove_contact_body":
    "{name} ను తీసివేయాలా? ఇది సంభాషణను తొలగించి, పరిచయాన్ని మర్చిపోతుంది. వారు మళ్లీ సందేశం పంపితే ఇప్పటికీ మిమ్మల్ని చేరుకోగలరు.",
  "chat.dm.block_body":
    "{name} ను బ్లాక్ చేయాలా? వారు సమీపంలో ఉన్నా, మెష్ ట్యాబ్‌లో మీకు కనిపించరు, వారి నుండి సందేశాలు కూడా రావు.",
  "chat.dm.more_options": "{name} కోసం మరిన్ని ఎంపికలు",
  "chat.dm.remove_contact_short": "పరిచయాన్ని తీసివేయి",
  "chat.dm.block_short": "పరిచయాన్ని బ్లాక్ చేయి",
  "chat.dm.signing_key_refused":
    "{name} కోసం ఎవరో వేరే కీని చూపారు, Airhop దాన్ని తిరస్కరించింది. ఈ చాట్ ఇంతకు ముందు ఉన్న కీనే ఉంచుకుంటుంది.",
  "chat.dm.delete_short": "చాట్‌ను తొలగించు",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "సందేశాలను క్లియర్ చేయి",
  "chat.clear_confirm": "క్లియర్ చేయి",
  "chat.group_badge": "గ్రూప్",
  "chat.more": "మరిన్ని",
  "chat.no_messages": "ఇంకా సందేశాలు లేవు",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "డ్రాఫ్ట్: {draft}",
  "chat.presence.nearby_none": "సమీపంలో ఎవరూ లేరు",
  "chat.presence.active_none": "యాక్టివ్‌గా ఎవరూ లేరు",
  "chat.you": "మీరు",
  "chat.a11y.channel": "ఛానెల్ {name}",
  "chat.a11y.group": "గ్రూప్ {name}",
  "chat.a11y.muted": "మ్యూట్ చేయబడింది",
  "chat.a11y.pinned": "పిన్ చేయబడింది",
  "chat.pin_limit": "మీరు గరిష్ఠంగా {max} చాట్‌లను పిన్ చేయవచ్చు",
  "chat.pin_limit_body": "చోటు కోసం ఒకదాన్ని అన్‌పిన్ చేయండి.",

  // ---- Chats: start something new ----
  "chat.new.title": "కొత్తది ప్రారంభించండి",
  "chat.new.channel": "ప్రైవేట్ ఛానెల్ సృష్టించు",
  "chat.new.channel_label": "ప్రైవేట్ ఛానెల్",
  "chat.new.channel_desc":
    "లింక్ ఉన్న ఎవరైనా చేరగల గది. ఒకటి సృష్టించండి, లేదా మీకు పంపిన లింక్‌తో చేరండి.",
  "chat.new.group": "ప్రైవేట్ గ్రూప్ సృష్టించు",
  "chat.new.group_label": "ప్రైవేట్ గ్రూప్",
  "chat.new.group_desc":
    "నిర్దిష్ట వ్యక్తులను ఎంచుకోండి. గరిష్ఠంగా 64 మంది. బ్లూటూత్ ద్వారా, ఇంటర్నెట్ ఆన్‌లో ఉన్నప్పుడు దాని ద్వారా కూడా.",
  "chat.new.place": "geohash ద్వారా ఒక ప్రదేశానికి వెళ్లు",
  "chat.new.place_label": "ప్రదేశానికి వెళ్లు",
  "chat.new.place_desc": "దాని geohash తో ఎక్కడి లొకేషన్ ఛానెల్ అయినా తెరవండి.",
  "chat.new.reach": "చేరే దూరం",
  "chat.new.reach_internet": "సభ్యులను బ్లూటూత్, ఇంటర్నెట్ ద్వారా చేరుకుంటుంది.",
  "chat.new.reach_mesh": "బ్లూటూత్ పరిధిలో పనిచేస్తుంది, ఇంటర్నెట్ ద్వారా కాదు.",
  "chat.new.reach_internet_desc":
    "సభ్యులను ఇంటర్నెట్ ద్వారా కూడా చేరుకుంటుంది. ఛానెల్ యాక్టివ్‌గా ఉందని రిలేలు చూడగలవు, కానీ దాని సందేశాలను గానీ అందులో ఎవరు ఉన్నారో గానీ ఎప్పుడూ చూడలేవు.",
  "chat.new.reach_mesh_desc":
    "స్థానిక మెష్‌లోనే ఉంటుంది. అత్యంత ప్రైవేట్, ఏదీ బ్లూటూత్ పరిధి దాటి వెళ్లదు.",
  "chat.new.join_link": "ఆహ్వాన లింక్‌తో ప్రైవేట్ ఛానెల్‌లో చేరు",
  "chat.new.back_to_chooser": "ఎంపికలకు తిరిగి వెళ్లు",
  "chat.new.create_channel": "ఛానెల్ సృష్టించు",
  "chat.new.name_required": "ముందుగా ఛానెల్ పేరు నమోదు చేయండి",
  "chat.new.name_taken": "ఆ పేరు ఇప్పటికే తీసుకోబడింది",
  "chat.new.create": "సృష్టించు",
  "chat.new.e2ee": "ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేయబడింది. సభ్యులు మాత్రమే సందేశాలను చదవగలరు.",
  "chat.new.invite_only":
    "ఆహ్వానం ద్వారా మాత్రమే. మీరు లింక్ షేర్ చేసిన ఎవరైనా చేరవచ్చు. సమీపంలోని వ్యక్తులతో సహా మిగతా అందరికీ ఇది కనిపించదు.",
  "chat.new.name_exists": "ఈ పేరుతో ఒక ఛానెల్ ఇప్పటికే ఉంది.",
  "chat.new.reach_bluetooth_chip": "బ్లూటూత్ మాత్రమే",
  "chat.new.reach_internet_chip": "బ్లూటూత్ + ఇంటర్నెట్",
  "chat.new.have_link": "ఆహ్వాన లింక్‌తో చేరు",

  // ---- Chats: join by link ----
  "chat.join.title": "లింక్‌తో చేరండి",
  "chat.join.not_airhop": "అది Airhop లింక్ కాదు.",
  "chat.join.reach_internet": "సభ్యులను బ్లూటూత్, ఇంటర్నెట్ ద్వారా చేరుకుంటుంది.",
  "chat.join.reach_mesh": "బ్లూటూత్ పరిధిలోనే ఉంటుంది.",
  "chat.join.contact_card": "పరిచయ కోడ్. వారిని మీ పరిచయాలకు జోడించి, చాట్‌ను తెరుస్తుంది.",
  "chat.join.unverified": "ఆ లింక్‌ను ధృవీకరించడం సాధ్యం కాలేదు",
  "chat.join.unverified_body":
    "పరిచయ కోడ్ దాని స్వంత కీలకు సరిపోలలేదు, కాబట్టి అది జోడించబడలేదు. కొత్తది పంపమని వారిని అడగండి.",
  "chat.join.paste": "క్లిప్‌బోర్డ్ నుండి పేస్ట్ చేయి",
  "chat.join.join": "చేరు",
  "chat.join.public_channel": "పబ్లిక్ ఛానెల్ {name}. సమీపంలోని ఎవరైనా దీన్ని చదవగలరు.",
  "chat.join.private_channel": "ప్రైవేట్ ఛానెల్ {name}. {reach}",
  "chat.join.dm_with": "{name} తో వ్యక్తిగత సందేశం.",
  "chat.join.joined_as": "{name} గా చేరారు",
  "chat.join.name_clash_body":
    "మీరు ఇప్పటికే వేరొక {name} లో ఉన్నారు. ఛానెల్ పేర్లు కేవలం లేబుళ్లు మాత్రమే, కాబట్టి ఈ ఆహ్వానం దాని స్వంత ఛానెల్‌ను తెరిచింది, మీరు ఉన్న ఛానెల్ మారలేదు.",
  "chat.join.paste_hint":
    "Airhop లింక్ airhop:// తో మొదలవుతుంది. ఇక్కడ ఒకటి పేస్ట్ చేయండి, లేదా మీరు నొక్కిన లింక్ నింపినదాన్ని సరిచూడండి.",
  "chat.join.key_note":
    "ప్రైవేట్ ఛానెల్ ఆహ్వానంలోనే కీ ఉంటుంది, కాబట్టి వెంటనే చేరవచ్చు, మరెవరినీ ఏమీ అడగాల్సిన అవసరం ఉండదు.",
  "chat.join.offline_note":
    "ఆఫ్‌లైన్‌లో పనిచేస్తుంది. లింక్ ఈ పరికరంలోనే చదవబడుతుంది, ఛానెల్ దాని సృష్టికర్త ఏర్పాటు చేసిన విధంగానే చేరుతుంది.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ఆ గడిని తెరవడం సాధ్యం కాలేదు. కాసేపట్లో మళ్లీ ప్రయత్నించండి.",
  "chat.jump.title": "ప్రదేశానికి వెళ్లు",
  "chat.jump.globe": "గ్లోబ్‌పై ఎంచుకో",
  "chat.jump.globe_note": "ఏ ప్రదేశానికైనా తిప్పండి. ఆఫ్‌లైన్‌లో పనిచేస్తుంది.",
  "chat.jump.saved": "సేవ్ చేసిన ప్రదేశాలు",
  "chat.jump.nearby": "సమీపంలో",
  "chat.jump.anywhere": "మీరు లేని ప్రదేశంలోనైనా, ఎక్కడైనా పబ్లిక్ లొకేషన్ ఛానెల్‌ను తెరవండి.",
  "chat.jump.geohash_note":
    "దాని geohash నమోదు చేయండి. ఆ గడిలో లొకేషన్ ఉన్న ప్రతి ఒక్కరూ ఆ ఛానెల్‌ను పంచుకుంటారు.",
  "chat.jump.teleport_note":
    "మీరు సమీపంలో కాకుండా దూరం నుండి ఉన్నట్లు కనిపిస్తారు. ఇది ఇంటర్నెట్ ద్వారా మాత్రమే చేరుతుంది.",
  "chat.jump.level_cell": "{level} గడి",
  "chat.jump.already_here":
    "మీరు ఇప్పటికే ఇక్కడ ఉన్నారు. “వెళ్లు” మీ {name} ఛానెల్‌ను తెరుస్తుంది.",
  "chat.jump.dir.n": "ఉ",
  "chat.jump.dir.ne": "ఉ-తూ",
  "chat.jump.dir.e": "తూ",
  "chat.jump.dir.se": "ద-తూ",
  "chat.jump.dir.s": "ద",
  "chat.jump.dir.sw": "ద-ప",
  "chat.jump.dir.w": "ప",
  "chat.jump.dir.nw": "ఉ-ప",
  "chat.jump.open_n": "ఉత్తరం వైపు గడిని తెరువు",
  "chat.jump.open_ne": "ఈశాన్యం వైపు గడిని తెరువు",
  "chat.jump.open_e": "తూర్పు వైపు గడిని తెరువు",
  "chat.jump.open_se": "ఆగ్నేయం వైపు గడిని తెరువు",
  "chat.jump.open_s": "దక్షిణం వైపు గడిని తెరువు",
  "chat.jump.open_sw": "నైరుతి వైపు గడిని తెరువు",
  "chat.jump.open_w": "పడమర వైపు గడిని తెరువు",
  "chat.jump.open_nw": "వాయువ్యం వైపు గడిని తెరువు",
  "chat.jump.open_place": "{name} తెరువు",
  "chat.jump.remove_place": "సేవ్ చేసిన ప్రదేశాల నుండి {name} ను తీసివేయి",
  "chat.jump.go": "వెళ్లు",
  "chat.jump.how":
    "geohash కనుగొనడానికి: లొకేషన్ ఛానెల్ తెరవండి > దాని పేరును నొక్కండి > అక్కడి నుండి కాపీ చేయండి.",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "తిప్పడానికి లాగండి · జూమ్ కోసం పించ్ చేయండి · ఫోకస్ కోసం నొక్కండి",
  "chat.globe.zoom_in": "గడిని ఎంచుకోవడానికి జూమ్ ఇన్ చేయండి",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} కు వెళ్లు",
  "chat.globe.larger": "పెద్ద గడి",
  "chat.globe.smaller": "చిన్న గడి",
  "chat.globe.label": "గ్లోబ్, {cell} మధ్యలో",
  "chat.globe.adjust": "గడి పరిమాణాన్ని మార్చడానికి పైకి లేదా కిందికి స్వైప్ చేయండి",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "ప్రతి సభ్యుని చేరుకోవడం సాధ్యం కాలేదు. వారు సమీపంలో ఉన్నప్పుడు మళ్లీ ప్రయత్నించండి.",
  "chat.group.you_were_added": "మిమ్మల్ని {name} కు జోడించారు.",
  "chat.timer.you_set_1": "మీరు కనుమరుగయ్యే సందేశాలను 1 రోజుకు సెట్ చేశారు",
  "chat.timer.you_set_7": "మీరు కనుమరుగయ్యే సందేశాలను 7 రోజులకు సెట్ చేశారు",
  "chat.timer.you_set_30": "మీరు కనుమరుగయ్యే సందేశాలను 30 రోజులకు సెట్ చేశారు",
  "chat.timer.you_off": "మీరు కనుమరుగయ్యే సందేశాలను ఆఫ్ చేశారు",
  "chat.timer.you_set_local_1": "మీరు ఈ ఫోన్‌లో కనుమరుగయ్యే సందేశాలను 1 రోజుకు సెట్ చేశారు",
  "chat.timer.you_set_local_7": "మీరు ఈ ఫోన్‌లో కనుమరుగయ్యే సందేశాలను 7 రోజులకు సెట్ చేశారు",
  "chat.timer.you_set_local_30":
    "మీరు ఈ ఫోన్‌లో కనుమరుగయ్యే సందేశాలను 30 రోజులకు సెట్ చేశారు",
  "chat.timer.you_off_local": "మీరు ఈ ఫోన్‌లో కనుమరుగయ్యే సందేశాలను ఆఫ్ చేశారు",
  "chat.timer.peer_set_1": "{name} కనుమరుగయ్యే సందేశాలను 1 రోజుకు సెట్ చేశారు",
  "chat.timer.peer_set_7": "{name} కనుమరుగయ్యే సందేశాలను 7 రోజులకు సెట్ చేశారు",
  "chat.timer.peer_set_30": "{name} కనుమరుగయ్యే సందేశాలను 30 రోజులకు సెట్ చేశారు",
  "chat.timer.peer_off": "{name} కనుమరుగయ్యే సందేశాలను ఆఫ్ చేశారు",
  "chat.timer.sheet_shared":
    "ఇప్పటి నుండి పంపే సందేశాలకు, రెండు ఫోన్‌లలో. ప్రతి సందేశం పంపినవారి ఫోన్‌లో పంపిన సమయం నుండి, మరొక ఫోన్‌లో మొదటిసారి చదివిన సమయం నుండి కౌంట్‌డౌన్ అవుతుంది. స్క్రీన్‌షాట్‌లను నిరోధించలేము.",
  "chat.timer.sheet_pending":
    "ఈ ఫోన్‌లో సెట్ చేయబడింది. తదుపరిసారి మీరు కనెక్ట్ అయినప్పుడు ఇది {name} కు చేరుతుంది, ఆపై రెండు ఫోన్‌లలో వర్తిస్తుంది.",
  "chat.timer.sheet_bitchat":
    "ఈ ఫోన్‌లో మాత్రమే. {name} యొక్క యాప్ ఉమ్మడి టైమర్‌లకు మద్దతు ఇవ్వదు.",
  "chat.timer.sheet_local":
    "ప్రస్తుతానికి ఈ ఫోన్‌లో మాత్రమే. {name} యొక్క యాప్ ఉమ్మడి టైమర్‌లకు మద్దతు ఇస్తే, తదుపరిసారి మీరు కనెక్ట్ అయినప్పుడు ఇది వారికి చేరుతుంది.",
  "chat.group.invited": "మిమ్మల్ని {name} కు ఆహ్వానించారు.",
  "chat.group.invited_you": "మిమ్మల్ని {name} కు ఆహ్వానించారు",
  "chat.group.decline": "తిరస్కరించు",
  "chat.group.decline_title": "{name} ఆహ్వానాన్ని తిరస్కరించాలా?",
  "chat.group.decline_body":
    "{name} మీ పరిచయాలలో లేరు. వారిని కూడా బ్లాక్ చేస్తే, ఇకపై వారి నుండి ఆహ్వానాలు గానీ సందేశాలు గానీ రావు.",
  "chat.group.decline_block": "తిరస్కరించి బ్లాక్ చేయి",
  "chat.group.you_were_removed":
    "మిమ్మల్ని {name} నుండి తీసివేశారు. మీరు ఇకపై ఇక్కడ సందేశాలను చదవలేరు, పంపలేరు.",
  "chat.group.removed_you": "మిమ్మల్ని {name} నుండి తీసివేశారు",
  "chat.group.add_failed": "వారిని జోడించడం సాధ్యం కాలేదు",
  "chat.group.add_failed_body":
    "ఏమీ మారలేదు. వారు ప్రస్తుతం అందుబాటులో లేరు, లేదా గ్రూప్ 64 మందితో నిండి ఉంది, లేదా మీరు దీని సృష్టికర్త కాదు.",
  "chat.group.remove_failed": "వారిని తీసివేయడం సాధ్యం కాలేదు",
  "chat.group.remove_failed_body":
    "ఏమీ మారలేదు. గ్రూప్‌ను సృష్టించిన వ్యక్తి మాత్రమే అందులో ఎవరు ఉండాలో మార్చగలరు.",
  "chat.group.leave_creator_body":
    "{name} నుండి నిష్క్రమించాలా? ఈ గ్రూప్‌ను మీరే సృష్టించారు, దీని సృష్టికర్త మాత్రమే సభ్యులను జోడించగలరు లేదా తీసివేయగలరు, కాబట్టి మీరు నిష్క్రమించిన తర్వాత ఎవరూ అలా చేయలేరు. దీని చరిత్ర ఈ పరికరం నుండి తీసివేయబడుతుంది.",
  "chat.group.e2ee": "ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేయబడింది. సభ్యులు మాత్రమే సందేశాలను చదవగలరు.",
  "chat.group.cap":
    "మీరు ఎంచుకున్న గరిష్ఠంగా 64 మంది. ఆహ్వాన లింక్ ఉండదు, కాబట్టి ఫార్వర్డ్ చేసిన లింక్‌తో ఎవరూ చేరలేరు.",
  "chat.group.reach":
    "బ్లూటూత్ పరిధిలో ఉన్న సభ్యులకు సందేశాలు నేరుగా చేరతాయి. మిగిలిన వారికి ఇంటర్నెట్ ఆన్‌లో ఉన్నప్పుడు దాని ద్వారా, లేదా వారు మళ్లీ పరిధిలోకి వచ్చినప్పుడు చేరతాయి.",
  "chat.group.members_label": "సభ్యులు",
  "chat.group.none_in_range":
    "పరిధిలో ఎవరూ లేరు. మీరు గ్రూప్ సృష్టించేటప్పుడు సభ్యులు సమీపంలో ఉండాలి.",
  "chat.group.create_title": "గ్రూప్ సృష్టించండి",
  "chat.group.name_placeholder": "గ్రూప్ పేరు",
  "chat.group.create": "సృష్టించు",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "స్థానిక మెష్ · బ్లూటూత్ మాత్రమే",
  "chat.scope.mesh_desc":
    "బ్లూటూత్ పరిధిలోని (సుమారు 10 నుండి 100 మీటర్లు) పరికరాలను చేరుకుంటుంది. ఇంటర్నెట్ అవసరం లేదు. స్థానిక సమన్వయానికి అనువైనది.",
  "chat.scope.block": "వీధి · ~100 మీ",
  "chat.scope.block_desc":
    "వీధి స్థాయి విస్తీర్ణం. బ్లూటూత్ పరిధి బయట ఉన్నా సమీపంలో ఉన్న వ్యక్తులు పాల్గొనేలా సందేశాలు ఇంటర్నెట్ ద్వారా చేరవేయబడతాయి.",
  "chat.scope.neighborhood": "పరిసరాలు · ~1 కి.మీ",
  "chat.scope.neighborhood_desc":
    "పరిసరాల విస్తీర్ణం. రిలేల సహాయంతో, నేరుగా బ్లూటూత్ లింక్ లేకపోయినా ఆ ప్రదేశం అంతటా ఉన్న వ్యక్తులను చేరుకోవచ్చు.",
  "chat.scope.city": "నగరం · ~10 కి.మీ",
  "chat.scope.city_desc":
    "నగరవ్యాప్త ఛానెల్. నగరం అంతటా ఉన్న వ్యక్తులను చేరుకోవడానికి లొకేషన్ ఆధారిత ఇంటర్నెట్ రిలేలను ఉపయోగిస్తుంది.",
  "chat.scope.province": "రాష్ట్రం · ~100 కి.మీ",
  "chat.scope.province_desc":
    "రాష్ట్ర స్థాయి విస్తీర్ణం. వందల కిలోమీటర్ల మేర చేరుకోవడానికి ఇంటర్నెట్ ద్వారా చేరవేయబడుతుంది.",
  "chat.scope.country": "దేశం లేదా ప్రాంతం · ~1000 కి.మీ",
  "chat.scope.country_desc":
    "దేశవ్యాప్త విస్తీర్ణం. ఆ ప్రాంతంలోని ఏ Airhop లేదా bitchat వినియోగదారు అయినా చేరి సందేశాలను చదవగలరు.",
  "chat.transport.bluetooth": "బ్లూటూత్ మాత్రమే",
  "chat.transport.both": "బ్లూటూత్ + ఇంటర్నెట్",
  "chat.transport.internet": "ఇంటర్నెట్ మాత్రమే",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "కమాండ్ /{cmd}: {hint}",
  "chat.cmd.hug_hint": "ఆప్యాయంగా కౌగిలింత పంపు",
  "chat.cmd.slap_hint": "పెద్ద ట్రౌట్ చేపతో కొట్టు",
  "chat.cmd.emote_needs_target": "ఎవరో చెప్పండి, ఉదాహరణకు /{command} @పేరు",
  "chat.status.sending": "పంపుతోంది…",
  "chat.status.undo_send": "పంపడం ఆపు",
  "chat.status.undo": "ఆపు",
  "chat.status.sent": "పంపబడింది",
  "chat.status.received": "స్వీకరించబడింది",
  "chat.status.failed": "విఫలమైంది",
  "chat.status.canceled": "రద్దు చేయబడింది",
  "chat.status.waiting": "వేచి ఉంది",
  "chat.status.sending_short": "పంపుతోంది",
  "chat.status.receiving": "స్వీకరిస్తోంది",
  "chat.thread.not_available": "ఇక్కడ అందుబాటులో లేదు",
  "chat.thread.relay_no_media":
    "రేడియో నోడ్ సందేశాలను చేరవేస్తుంది, కానీ అటాచ్‌మెంట్‌లను గానీ వాయిస్ సందేశాలను గానీ తెరవదు.",
  "chat.thread.private_channel": "ప్రైవేట్ ఛానెల్",
  "chat.thread.location_channel": "లొకేషన్ ఛానెల్",
  "chat.thread.public_channel": "పబ్లిక్ ఛానెల్",
  "chat.thread.notices": "ఈ ఛానెల్ నోటీసులు",
  "chat.thread.invite": "ఈ ఛానెల్‌కు ఒకరిని ఆహ్వానించు",
  "chat.thread.location_off": "లొకేషన్ ఆఫ్ · సమీపంలోని వారిని మాత్రమే చేరుకుంటోంది",
  "chat.thread.not_in_range": "సమీపంలో లేరు. ఇంటర్నెట్ ద్వారా పంపుతోంది.",
  "chat.thread.not_nearby":
    "సమీపంలో లేరు. వారు మళ్లీ పరిధిలోకి లేదా ఆన్‌లైన్‌లోకి వచ్చినప్పుడు పంపుతాము.",
  "chat.thread.no_keys":
    "వారికి సందేశం పంపడానికి, మీరు బ్లూటూత్ పరిధిలో ఉండాలి, లేదా వారి కోడ్‌ను స్కాన్ చేయాలి.",
  "chat.geo.card_received":
    "{name} వారి పరిచయాన్ని షేర్ చేశారు. మీలో ఎవరైనా వేరే చోటికి వెళ్లిన తర్వాత కూడా మాట్లాడుకోవడానికి, మీ పరిచయాన్ని కూడా షేర్ చేయండి.",
  "chat.geo.exchange_complete":
    "పరిచయాలు మార్చుకున్నారు. ఇప్పుడు మీరు ఒకరినొకరు ఎక్కడి నుండైనా చేరుకోవచ్చు.",
  "chat.geo.keep_person": "ఈ వ్యక్తిని ఉంచుకో",
  "chat.geo.keep_person_desc":
    "మీలో ఎవరైనా వేరే చోటికి వెళ్లిన తర్వాత కూడా మాట్లాడుకోవడానికి మీ పరిచయాన్ని షేర్ చేయండి. వారికి మీ శాశ్వత గుర్తింపు తెలుస్తుంది.",
  "chat.geo.card_sent": "షేర్ చేయబడింది · వారి పరిచయం కోసం వేచి ఉంది",
  "chat.thread.left_cell":
    "మీరు ఈ ప్రదేశాన్ని వదిలి వెళ్లారు, కాబట్టి వారు మిమ్మల్ని ఇక్కడ చేరుకోలేరు. ఎక్కడైనా మాట్లాడుకోవడానికి పరిచయాలను మార్చుకోండి.",
  "chat.thread.no_route":
    "ప్రస్తుతం వారిని చేరుకోలేము. మార్గం అందుబాటులోకి వచ్చినప్పుడు సందేశం పంపబడుతుంది.",
  "chat.thread.empty": "ఇంకా సందేశాలు లేవు",
  "chat.thread.empty_desc": "ఎన్‌క్రిప్ట్ చేయబడిన సంభాషణను ప్రారంభించండి.",
  "chat.thread.jump_latest": "తాజా సందేశానికి వెళ్లు",
  "chat.thread.nostr_key": "Nostr పబ్లిక్ కీ",
  "chat.thread.in_range": "పరిధిలో",
  "chat.thread.message": "సందేశం",
  "chat.thread.message_placeholder": "సందేశం…",
  "chat.thread.length_full": "సందేశం నిండిపోయింది",
  "chat.thread.waiting_for": "{name} తిరిగి వచ్చే వరకు వేచి ఉంది · {percent}",
  "chat.transfer.progress": "{total} లో {done}",
  "chat.transfer.speed": "{size}/సె",
  "chat.transfer.left": "{time} మిగిలి ఉంది",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "వ్యక్తి",
  "chat.thread.cancel_transfer": "{name} ను రద్దు చేయి",
  "chat.thread.hide_transfer": "ప్రోగ్రెస్ దాచు",
  "chat.thread.hide_transfer_hint": "ఫైల్ వస్తూనే ఉంటుంది",
  "chat.thread.bridged": "బ్రిడ్జ్ అయింది",
  "chat.thread.invite_body":
    "Airhop లోని {channel} లో నాతో చేరండి — ఇంటర్నెట్ లేకుండానే పనిచేసే ప్రైవేట్ మెష్ మెసేజింగ్.",
  "chat.thread.view_info": "{name} సమాచారం చూడు",
  "chat.board.urgent_one": "{author} నుండి అత్యవసర నోటీసు · {content}",
  "chat.board.urgent_one_anon": "అత్యవసర నోటీసు · {content}",
  "chat.thread.say_something": "{channel} లో ఏదైనా చెప్పండి.",
  "chat.thread.unconfirmed_since": "{date} నుండి డెలివరీ నిర్ధారణ కాలేదు",
  "chat.thread.no_reach": "సమీపంలో ఎవరూ లేరు · ఇంకా ఎవరికీ ఇది చేరలేదు",
  "chat.thread.channel_needs_internet":
    "ఇంటర్నెట్ ఆఫ్ · ఈ ఛానెల్ బ్లూటూత్ పరిధిలోని వారిని మాత్రమే చేరుకుంటుంది",
  "chat.thread.cell_needs_internet":
    "ఇంటర్నెట్ ఆఫ్ · ఈ గడిని ఇంటర్నెట్ ద్వారా మాత్రమే చేరుకోగలరు",
  "chat.thread.geo_dm_needs_internet":
    "ఇంటర్నెట్ ఆఫ్ · ఈ సంభాషణ ఇంటర్నెట్ ద్వారా మాత్రమే చేరవేయబడుతుంది",
  "chat.thread.via_gateway":
    "ఇంటర్నెట్ ఆఫ్ · సమీపంలోని ఒక పరికరం దీన్ని మీ కోసం ఆన్‌లైన్‌కు చేరవేస్తోంది",
  "chat.thread.group_queued":
    "ఈ గ్రూప్ నుండి ఇంకా ఎవరూ సమీపంలో లేరు. వారు వచ్చినప్పుడు ఇది వారికి చేరుతుంది.",
  "chat.thread.no_group_key": "మీరు ఇకపై ఈ గ్రూప్‌లో లేరు, కాబట్టి దీన్ని పంపలేరు",
  "chat.thread.no_reach_offline":
    "ఇంటర్నెట్ ఆఫ్, సమీపంలో ఎవరూ లేరు · ఇంకా ఎవరికీ ఇది చేరలేదు",
  "chat.thread.mention": "{name} ను ప్రస్తావించు",
  "chat.thread.someone_talking": "{hold}. {name} మాట్లాడుతున్నారు.",
  "chat.thread.attach_note":
    "వీడియోలు, ఫైళ్లు బ్లూటూత్ పరిధిలో మాత్రమే పంపబడతాయి. మీరు ఆన్‌లైన్‌లో ఉన్నప్పుడు ఫోటోలు, వాయిస్ సందేశాలు ఇంటర్నెట్ పరిచయాలకు కూడా చేరతాయి.",
  "chat.thread.media_securing":
    "ముందుగా వారితో ఎన్‌క్రిప్షన్ ఏర్పాటు చేస్తోంది. కాసేపట్లో మళ్లీ ప్రయత్నించండి.",
  "chat.thread.media_unsupported":
    "వారి యాప్ ఎన్‌క్రిప్ట్ చేయబడిన ఫోటోలను గానీ వాయిస్ సందేశాలను గానీ స్వీకరించలేదు, కాబట్టి ఇది పంపబడలేదు.",
  "chat.thread.media_tor":
    "Tor ఆన్‌లో ఉన్నప్పుడు ఫోటోలు, వాయిస్ సందేశాలు ఇంటర్నెట్ ద్వారా వెళ్లలేవు.",
  "chat.thread.message_peer": "{name} కు సందేశం పంపు",
  "chat.thread.send": "సందేశం పంపు",
  "chat.thread.group": "గ్రూప్",
  "chat.bridge.nearby_only": "సమీపంలో మాత్రమే: ఈ సందేశాన్ని మెష్ బ్రిడ్జ్ ద్వారా పంపవద్దు",
  "chat.bridge.nearby_label": "సమీపంలో మాత్రమే · బ్లూటూత్‌లోనే ఉంటుంది",
  "chat.bridge.bridging_label":
    "సమీప ప్రదేశాలకు బ్రిడ్జ్ చేస్తోంది · సమీపంలో మాత్రమే ఉంచడానికి నొక్కండి",
  "chat.screenshot.you_took": "మీరు స్క్రీన్‌షాట్ తీశారు",
  "chat.screenshot.you_took_private": "మీరు స్క్రీన్‌షాట్ తీశారు · ఎవరికీ తెలియజేయలేదు",
  "chat.screenshot.peer_took": "{name} స్క్రీన్‌షాట్ తీశారు",
  "chat.screenshot.notified_dm":
    "మీరు ఈ సంభాషణ స్క్రీన్‌షాట్ తీశారని {name} కు తెలియజేయబడింది.",
  "chat.screenshot.notified": "మీరు స్క్రీన్‌షాట్ తీశారని ఈ ఛానెల్‌లోని అందరికీ తెలియజేయబడింది.",
  "chat.screenshot.not_notified":
    "ఎవరికీ తెలియజేయలేదు. ఈ ఛానెల్ పబ్లిక్, కాబట్టి స్క్రీన్‌షాట్‌ను ప్రకటిస్తే మీరు ఇక్కడ ఉన్నారని రికార్డ్ అవుతుంది.",
  "chat.thread.error": "లోపం",
  "chat.thread.go_back": "వెనుకకు వెళ్లు",
  "chat.bubble.via_bridge": "మెష్ బ్రిడ్జ్ ద్వారా",
  "chat.bubble.view_profile": "{name} యొక్క ప్రొఫైల్ చూడు",
  "chat.bubble.forwarded": "ఫార్వర్డ్ చేయబడింది",
  "chat.bubble.attachment": "అటాచ్‌మెంట్",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "మరిన్ని ఎంపికల కోసం రెండుసార్లు నొక్కి పట్టుకోండి",
  "chat.bubble.more_options": "మరిన్ని ఎంపికలు",
  "chat.bubble.open_link": "{link} తెరువు",
  "chat.bubble.link_confirm_body":
    "Airhop బయట, మీ బ్రౌజర్‌లో తెరుచుకుంటుంది. ఆ సైట్ మీ IP చిరునామాను చూడగలదు.",
  "chat.bubble.link_confirm_open": "తెరువు",
  "chat.bubble.status_delivered": "డెలివరీ అయింది",
  "chat.bubble.status_read": "చదివారు",
  "chat.bubble.failed_retry": "పంపడం విఫలమైంది. మళ్లీ ప్రయత్నించడానికి నొక్కండి.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "సందేశ సమాచారం",
  "chat.info.delivered_to": "{name} కు డెలివరీ అయింది",
  "chat.info.read_by": "{name} చదివారు",
  "chat.info.group_reach_desc": "ఇప్పుడు చేరుకోగలరు, ఇది డెలివరీ నిర్ధారణ కాదు",
  "chat.info.group_alone": "ఇతర సభ్యులు లేరు",
  "chat.info.today_at": "ఈరోజు {time}",
  "chat.info.sending": "పంపుతోంది…",
  "chat.info.failed": "పంపడం విఫలమైంది",
  "chat.info.courier": "స్నేహితుల ఫోన్ ద్వారా చేరుతుంది",
  "chat.info.courier_desc": "ఉత్తమ ప్రయత్నంగా డెలివరీ కోసం మెష్‌కు అప్పగించబడింది",
  "chat.info.sent": "పంపబడింది",
  "chat.info.queued": "పంపడానికి వేచి ఉంది",
  "chat.info.queued_desc": "వారికి మార్గం దొరికే వరకు ఈ ఫోన్‌లోనే ఉంచబడుతుంది",
  "chat.info.waiting": "వేచి ఉంది…",
  "chat.info.reclaimed": "తిరిగి తీసుకోబడింది",
  "chat.info.reclaimed_desc":
    "మీరు ఈ చెల్లింపును మీ వాలెట్‌లోకి తిరిగి తీసుకున్నారు, కాబట్టి ఇది డెలివరీ కాదు",
  "chat.action.info": "సందేశ సమాచారం",
  "chat.action.save_photos": "ఫోటోలలో సేవ్ చేయి",
  "chat.action.save_copy": "కాపీని సేవ్ చేయి",
  "chat.action.forward": "ఫార్వర్డ్ చేయి",
  "chat.action.select": "ఎంచుకో",
  "chat.select.cancel": "ఎంపికను రద్దు చేయి",
  "chat.action.reply": "ప్రత్యుత్తరం",
  "chat.action.react": "{emoji} తో స్పందించు",
  "chat.reply.replying_to": "{name} కు ప్రత్యుత్తరం ఇస్తున్నారు",
  "chat.reply.cancel": "ప్రత్యుత్తరం రద్దు చేయి",
  "chat.reply.a11y": "{name} కు ప్రత్యుత్తరం ({snippet}): {body}",
  "chat.reply.show_quoted": "కోట్ చేసిన సందేశాన్ని చూపు",
  "chat.reaction.chip": "{emoji} స్పందన",
  "chat.preview.reaction": "{emoji} తో స్పందించారు",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "bitchat నుండి షేర్ చేయబడింది. Airhop దీన్ని తెరవలేదు.",
  "chat.remote_media.tap_load": "లోడ్ చేయడానికి నొక్కండి",
  "chat.remote_media.loading": "లోడ్ అవుతోంది…",
  "chat.remote_media.failed": "లోడ్ కాలేదు. మళ్లీ ప్రయత్నించడానికి నొక్కండి.",
  "chat.remote_media.internet_off": "ఇంటర్నెట్ ఆఫ్‌లో ఉంది",
  "chat.remote_media.tor_paused": "Tor ఆన్‌లో ఉన్నప్పుడు పాజ్ చేయబడింది",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "కెమెరా",
  "chat.attach.camera_desc": "ఫోటో లేదా వీడియో తీయండి",
  "chat.attach.camera_desc_photo": "ఫోటో తీయండి",
  "chat.attach.video": "వీడియో రికార్డ్ చేయి",
  "chat.attach.video_desc": "చిన్న క్లిప్ రికార్డ్ చేయండి",
  "chat.attach.library": "ఫోటో లైబ్రరీ",
  "chat.attach.library_desc": "మీ లైబ్రరీ నుండి ఎంచుకోండి",
  "chat.attach.document": "డాక్యుమెంట్",
  "chat.attach.document_desc": "ఏదైనా ఫైల్ లేదా PDF పంపండి",
  "chat.attach.voice": "వాయిస్ సందేశం",
  "chat.attach.voice_desc": "వాయిస్ సందేశాన్ని రికార్డ్ చేసి పంపండి",
  "chat.attach.ecash": "ecash పంపు",
  "chat.attach.ecash_desc": "మీ వాలెట్ నుండి Cashu sats పంపండి",
  "chat.attach.location": "లొకేషన్",
  "chat.attach.location_desc": "మీరు ఇప్పుడు ఉన్న చోటును పంపండి",
  "chat.attach.live": "లైవ్‌కు వెళ్లు",
  "chat.attach.live_desc": "మీ కెమెరాను సమీపంలోని వారికి ప్రసారం చేయండి",
  "chat.attach.title": "అటాచ్ చేయి",
  "chat.attach.send_anyway": "అయినా పంపు",
  "chat.attach.bitchat_unopenable": "వారు దీన్ని తెరవలేకపోవచ్చు",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat లో ఉన్నారు, అది ఫోటోలు, వాయిస్ సందేశాలను చూపుతుంది కానీ మిగతా వాటిని తెరవలేని ఫైల్‌గా చూపుతుంది. ఇది చేరుతుంది, కానీ వారు దీన్ని చూడలేకపోవచ్చు.",
  "chat.attach.file": "ఫైల్‌ను అటాచ్ చేయి",
  "chat.attach.unavailable": "ఇక్కడ అటాచ్‌మెంట్‌లు అందుబాటులో లేవు",
  "chat.attach.not_sent": "అటాచ్‌మెంట్ పంపబడలేదు",
  "chat.attach.empty_file": "ఆ ఫైల్ ఖాళీగా ఉంది, కాబట్టి పంపడానికి ఏమీ లేదు.",
  "chat.attach.read_failed": "ఆ ఫైల్‌ను చదవడంలో ఏదో తప్పు జరిగింది. మరొకటి ప్రయత్నించండి.",
  "chat.attach.caption": "క్యాప్షన్ జోడించండి…",
  "chat.attach.send": "అటాచ్‌మెంట్ పంపు",
  "chat.attach.generic": "అటాచ్‌మెంట్",
  "chat.video_prep.preparing": "వీడియోను సిద్ధం చేస్తోంది",
  "chat.video_prep.retrying": "చిన్నదిగా చేస్తోంది",
  "chat.video_prep.waiting": "వీడియోను సిద్ధం చేయడానికి వేచి ఉంది",
  "chat.video_prep.cancel": "ఈ వీడియోను సిద్ధం చేయడం ఆపు",
  "chat.video_prep.too_large": "పంపడానికి సరిపడా చిన్నదిగా ఈ వీడియోను చేయడం సాధ్యం కాలేదు.",
  "chat.video_prep.unreadable": "ఈ వీడియోను తెరవడం సాధ్యం కాలేదు. మరొకటి ప్రయత్నించండి.",
  "chat.video_prep.failed": "ఆ వీడియోను సిద్ధం చేయడంలో ఏదో తప్పు జరిగింది. మళ్లీ ప్రయత్నించండి.",
  "chat.video_prep.interrupted":
    "వీడియో సిద్ధమయ్యే ముందే మీరు Airhop నుండి బయటకు వెళ్లారు. దాన్ని మళ్లీ పంపడానికి ప్రయత్నించండి.",
  "chat.trim.play": "ప్రివ్యూ ప్లే చేయి",
  "chat.trim.pause": "ప్రివ్యూ పాజ్ చేయి",
  "chat.trim.start": "క్లిప్ ప్రారంభం",
  "chat.trim.end": "క్లిప్ ముగింపు",
  "chat.media.view_full": "ఫోటోను పూర్తి స్క్రీన్‌లో చూడు",
  "chat.media.gone_photo": "ఫోటో ఈ పరికరంలో లేదు",
  "chat.media.gone_video": "వీడియో ఈ పరికరంలో లేదు",
  "chat.media.gone_voice": "వాయిస్ సందేశం ఈ పరికరంలో లేదు",
  "chat.media.gone_file": "ఫైల్ ఈ పరికరంలో లేదు",
  "chat.media.gone_note": "ఈ ఫోన్ నుండి క్లియర్ చేయబడింది, లేదా మీ పాత ఫోన్ నుండి బదిలీ కాలేదు",
  "chat.media.ask_resend": "మళ్లీ అడుగు",
  "chat.media.resend_draft": "ఆ {kind} ను మళ్లీ పంపగలరా?",
  "chat.media.kind_photo": "ఫోటో",
  "chat.media.kind_video": "వీడియో",
  "chat.media.kind_voice": "వాయిస్ సందేశం",
  "chat.media.kind_file": "ఫైల్",
  "chat.media.pause_voice": "వాయిస్ సందేశాన్ని పాజ్ చేయి",
  "chat.media.play_voice": "వాయిస్ సందేశాన్ని ప్లే చేయి",
  "chat.media.pause_video": "వీడియో పాజ్ చేయి",
  "chat.media.play_video": "వీడియో ప్లే చేయి",
  "chat.media.voice_back": "5 సెకన్లు వెనక్కి",
  "chat.media.voice_forward": "5 సెకన్లు ముందుకు",
  "chat.media.image": "చిత్రం",
  "chat.media.tap_load_photo": "ఫోటో లోడ్ చేయడానికి నొక్కండి",
  "chat.media.tap_load_voice": "వాయిస్ సందేశం లోడ్ చేయడానికి నొక్కండి",
  "chat.media.open_document": "{name} తెరువు",
  "chat.media.document": "డాక్యుమెంట్",
  "chat.media.tap_load_video": "వీడియో లోడ్ చేయడానికి నొక్కండి",
  "chat.media.video": "వీడియో",
  "chat.media.photo": "ఫోటో",
  "chat.media.close_photo": "ఫోటోను మూసివేయి",
  "chat.media.save_photo": "ఫోటోను మీ ఫోటోలలో సేవ్ చేయి",
  "chat.media.share_photo": "ఫోటోను షేర్ చేయి",
  "chat.media.saved_videos": "మీ వీడియోలలో సేవ్ చేయబడింది",
  "chat.media.saved_photos": "మీ ఫోటోలలో సేవ్ చేయబడింది",
  "chat.media.not_saved": "సేవ్ కాలేదు",
  "chat.media.cant_open": "ఫైల్‌ను తెరవడం సాధ్యం కాదు",
  "chat.media.no_app": "ఈ ఫైల్‌ను తెరవడానికి లేదా షేర్ చేయడానికి ఈ పరికరంలో ఏ యాప్ అందుబాటులో లేదు.",
  "chat.media.open_failed":
    "ఫైల్‌ను తెరవడం సాధ్యం కాలేదు. అది కాష్ నుండి క్లియర్ చేయబడి ఉండవచ్చు.",
  "media.blocked.nostr_only":
    "ఈ వ్యక్తి మీకు రిలే ద్వారా మాత్రమే తెలుసు. టెక్స్ట్ మాత్రమే అందుబాటులో ఉంది. ఫోటోలు, ఫైళ్లు, వాయిస్ సందేశాలకు బ్లూటూత్ అవసరం.",
  "media.blocked.private_channel":
    "బ్రాడ్‌కాస్ట్ అటాచ్‌మెంట్ సంతకం చేయబడుతుంది కానీ ఎన్‌క్రిప్ట్ చేయబడదు, కాబట్టి దాన్ని ప్రైవేట్ ఛానెల్‌లోకి పంపితే, ఇక్కడి టెక్స్ట్ ఎన్‌క్రిప్ట్ చేయబడి ఉన్నా అది బహిరంగంగా వెళ్తుంది.",
  "media.blocked.private_group":
    "బ్రాడ్‌కాస్ట్ అటాచ్‌మెంట్ సంతకం చేయబడుతుంది కానీ ఎన్‌క్రిప్ట్ చేయబడదు, కాబట్టి దాన్ని ప్రైవేట్ గ్రూప్‌లోకి పంపితే, ఇక్కడి టెక్స్ట్ ఎన్‌క్రిప్ట్ చేయబడి ఉన్నా అది బహిరంగంగా వెళ్తుంది.",
  "media.blocked.group_voice":
    "లైవ్ వాయిస్ బ్లూటూత్ పరిధిలోని గ్రూప్ సభ్యులను చేరుకుంటుంది. ప్రస్తుతం ఈ గ్రూప్ నుండి ఎవరూ పరిధిలో లేరు. గ్రూప్‌కు వాయిస్ సందేశం పంపడానికి ఇంటర్నెట్ అవసరం.",
  "media.blocked.group_voice_tor":
    "లైవ్ వాయిస్ బ్లూటూత్ పరిధిలోని గ్రూప్ సభ్యులను చేరుకుంటుంది. ప్రస్తుతం ఈ గ్రూప్ నుండి ఎవరూ పరిధిలో లేరు. Tor ఆన్‌లో ఉన్నప్పుడు వాయిస్ సందేశం ఇంటర్నెట్ ద్వారా వెళ్లలేదు.",
  "media.blocked.group_voice_off":
    "గ్రూప్‌లో మాట్లాడటానికి లైవ్ వాయిస్ ఉపయోగించబడుతుంది, అది ఆఫ్‌లో ఉంది. బ్లూటూత్ పరిధిలోని సభ్యులను చేరుకోవడానికి సెట్టింగులలో దాన్ని ఆన్ చేయండి.",
  "media.blocked.location_channel":
    "లొకేషన్ ఛానెల్ ఇంటర్నెట్ ద్వారా వ్యక్తులను చేరుకుంటుంది, కానీ ఫోటోలు, ఫైళ్లు, వాయిస్ సందేశాలు బ్లూటూత్ ద్వారా ప్రయాణిస్తాయి, కాబట్టి అవి ఎప్పటికీ చేరవు.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "లొకేషన్ షేర్ చేయబడింది",
  "chat.location.received_summary": "వారి లొకేషన్ షేర్ చేశారు",
  "chat.location.title": "లొకేషన్",
  "chat.location.away": "{distance} {direction} వైపు",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "మ్యాప్స్‌లో తెరువు",
  "chat.location.no_forward": "లొకేషన్‌లు ఫార్వర్డ్ చేయబడవు",
  "chat.location.no_forward_body":
    "లొకేషన్ ఒక వ్యక్తికి మాత్రమే పంపబడుతుంది. మరొకరికి అది కావాలంటే, బదులుగా మీ స్వంత లొకేషన్‌ను షేర్ చేయండి.",
  "chat.location.no_fix": "ఇది ఎంత దూరంలో ఉందో చూడటానికి లొకేషన్‌ను అనుమతించండి",
  "chat.location.send_title": "మీ లొకేషన్‌ను పంపండి",
  "chat.location.send_body":
    "{name} ఒకే ఒక బిందువును చూస్తారు: మీరు ఇప్పుడు ఉన్న చోటు. ఇది అప్‌డేట్ అవుతూ ఉండదు.",
  "chat.location.send": "లొకేషన్ పంపు",
  "chat.location.finding": "మీ లొకేషన్‌ను కనుగొంటోంది…",
  "chat.location.no_location": "మీ లొకేషన్‌ను పొందడం సాధ్యం కాలేదు",
  "chat.location.no_location_body":
    "లొకేషన్ యాక్సెస్‌ను అనుమతించి, లొకేషన్ సేవలు ఆన్‌లో ఉన్నాయని నిర్ధారించుకుని, మళ్లీ ప్రయత్నించండి.",
  "chat.location.not_delivered": "మీ లొకేషన్‌ను పంపడం సాధ్యం కాలేదు",
  "chat.location.not_delivered_body":
    "లొకేషన్ తాజాగా ఉన్నప్పుడే పంపడం విలువైనది, కాబట్టి అది తర్వాత కోసం క్యూలో ఉంచబడదు. {name} ను చేరుకోగలిగినప్పుడు మళ్లీ ప్రయత్నించండి.",
  "chat.location.direction.n": "ఉత్తరం",
  "chat.location.direction.ne": "ఈశాన్యం",
  "chat.location.direction.e": "తూర్పు",
  "chat.location.direction.se": "ఆగ్నేయం",
  "chat.location.direction.s": "దక్షిణం",
  "chat.location.direction.sw": "నైరుతి",
  "chat.location.direction.w": "పడమర",
  "chat.location.direction.nw": "వాయువ్యం",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "గంట పంపబడింది",
  "chat.ring.received_summary": "మీకు గంట మోగించారు",
  "chat.ring.alert.title": "{sender} గంట మోగిస్తున్నారు",
  "chat.ring.alert.body": "మీ సందేశాలను చూడండి",
  "chat.ring.alert.open": "తెరువు",
  "chat.ring.alert.snooze": "1 గంట పాటు స్నూజ్ చేయి",
  "chat.ring.sent_snoozed": "గంట పంపబడింది · స్నూజ్‌లో ఉన్నారు",
  "chat.ring.sent_too_soon": "గంట పంపబడింది · చాలా త్వరగా",
  "chat.ring.sent_not_allowed": "గంట పంపబడింది · అనుమతి లేదు",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ఇక్కడ వాయిస్ సందేశాలు అందుబాటులో లేవు",
  "chat.voice.hold_live": "లైవ్‌లో మాట్లాడటానికి నొక్కి పట్టుకోండి",
  "chat.voice.hold_record": "వాయిస్ సందేశం రికార్డ్ చేయడానికి నొక్కి పట్టుకోండి",
  "chat.voice.cancel_recording": "రికార్డింగ్ రద్దు చేయి",
  "chat.voice.slide_cancel": "రద్దు చేయడానికి స్లైడ్ చేయండి",
  "chat.voice.release_cancel": "రద్దు చేయడానికి వదిలేయండి",
  "chat.voice.a11y_toggle": "మాట్లాడటం ప్రారంభించడానికి లేదా ఆపడానికి రెండుసార్లు నొక్కండి.",
  "chat.voice.limit_reached": "రెండు నిమిషాల పరిమితి ముగిసింది, పంపడానికి వదిలేయండి",
  "chat.voice.limit_sent": "రెండు నిమిషాల పరిమితి ముగిసింది, సందేశం పంపబడింది",
  "chat.voice.stop_send": "రికార్డింగ్ ఆపి పంపు",
  "chat.voice.not_recorded": "వాయిస్ సందేశం రికార్డ్ కాలేదు",
  "chat.video_note.hold": "వీడియో సందేశం రికార్డ్ చేయడానికి నొక్కి పట్టుకోండి",
  "chat.video_note.a11y_toggle": "రికార్డింగ్ ప్రారంభించడానికి లేదా ఆపడానికి రెండుసార్లు నొక్కండి.",
  "chat.video_note.not_recorded": "వీడియో సందేశం రికార్డ్ కాలేదు",
  "chat.video_note.limit_sent": "సమయం ముగిసింది, వీడియో సందేశం పంపబడింది",
  "chat.video_note.a11y": "వీడియో సందేశం, సౌండ్ కోసం రెండుసార్లు నొక్కండి",
  "chat.video_note.sound_on": "సౌండ్ ఆన్ చేయి",
  "chat.video_note.sound_off": "సౌండ్ ఆఫ్ చేయి",
  "chat.live_video.preview": "లైవ్ వీడియో",
  "chat.live_video.badge": "లైవ్",
  "chat.live_video.reconnecting": "మళ్లీ కనెక్ట్ అవుతోంది…",
  "chat.live_video.a11y": "{name} లైవ్‌లో ఉన్నారు. చూడటానికి రెండుసార్లు నొక్కండి.",
  "chat.live_video.live_from": "{name} లైవ్‌లో ఉన్నారు",
  "chat.live_video.sound": "సౌండ్",
  "chat.live_video.ended": "ప్రసారం ముగిసింది",
  "chat.live_video.title": "లైవ్ వీడియో",
  "chat.live_video.go_live": "లైవ్‌కు వెళ్లు",
  "chat.live_video.end": "ముగించు",
  "chat.live_video.ending": "ముగిస్తోంది…",
  "chat.live_video.end_title": "లైవ్ వీడియోను ముగించాలా?",
  "chat.live_video.end_body":
    "ముగిస్తే రికార్డింగ్ ఈ చాట్‌లో ఉంటుంది. విస్మరిస్తే, చూస్తున్న అందరికీ దాన్ని తొలగించమని చెప్పబడుతుంది.",
  "chat.live_video.discard": "విస్మరించు",
  "chat.live_video.keep": "ప్రసారం కొనసాగించు",
  "chat.live_video.audience_room": "బ్లూటూత్ పరిధిలోని ప్రతి ఒక్కరూ చూడగలరు.",
  "chat.live_video.audience_dm": "{name} మాత్రమే చూడగలరు.",
  "chat.live_video.nobody": "ప్రస్తుతం చూడటానికి పరిధిలో ఎవరూ లేరు.",
  "chat.live_video.signal_good": "బాగా సాగుతోంది",
  "chat.live_video.signal_weak": "వెనుకబడుతోంది",
  "chat.live_video.signal_poor": "వీడియోకు చాలా నెమ్మదిగా ఉంది, సౌండ్ మాత్రమే పంపుతోంది",
  "chat.live_video.mic": "మైక్రోఫోన్",
  "chat.live_video.no_sound": "సౌండ్ లేదు",
  "chat.live_video.flip": "కెమెరా మార్చు",
  "chat.live_video.camera_lost": "కెమెరా ఆగిపోయింది, కాబట్టి ప్రసారం ముగిసింది",
  "chat.live_video.failed": "లైవ్ ప్రారంభించడం సాధ్యం కాలేదు",
  "chat.live_video.kept_here":
    "ఫైల్‌గా పంపడానికి చాలా పొడవుగా ఉంది. చూసిన ప్రతి ఒక్కరి వద్ద వారి స్వంత కాపీ ఉంటుంది.",
  "chat.voice.lift_lock": "చేతులు లేకుండా రికార్డ్ చేయడానికి పైకి స్లైడ్ చేయండి",
  "chat.voice.live_speaking": "{name} మాట్లాడుతున్నారు",
  "chat.voice.live_ended": "ముగిసింది",
  "chat.voice.live_stopped": "లైవ్ వాయిస్ ముగిసింది",
  "voice.unavailable": "లైవ్ వాయిస్ అందుబాటులో లేదు",
  "voice.recording_stopped": "రికార్డింగ్ ఆగిపోయింది",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "కెమెరా యాక్సెస్",
  "chat.perm.camera_purpose": "పంపేందుకు ఫోటో తీయడానికి",
  "chat.perm.photo_label": "ఫోటో యాక్సెస్",
  "chat.perm.photo_purpose": "పంపేందుకు ఫోటో లేదా వీడియోను ఎంచుకోవడానికి",
  "chat.perm.photo_save_purpose": "దీన్ని మీ ఫోటోలలో సేవ్ చేయడానికి",
  "chat.perm.mic_label": "మైక్రోఫోన్ యాక్సెస్",
  "chat.perm.mic_live_purpose": "సమీపంలోని వారితో మాట్లాడటానికి",
  "chat.perm.mic_note_purpose": "వాయిస్ సందేశం రికార్డ్ చేయడానికి",
  "chat.perm.video_note_purpose": "వీడియో సందేశం రికార్డ్ చేయడానికి",
  "chat.perm.live_video_purpose": "లైవ్‌కు వెళ్లడానికి",
  "chat.perm.recording_stopped": "రికార్డింగ్ ఆగిపోయింది",
  "chat.perm.record_failed":
    "రికార్డింగ్ ప్రారంభించడం సాధ్యం కాలేదు. మైక్రోఫోన్ అనుమతులను చూడండి.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "క్లెయిమ్ అయింది",
  "chat.ecash.reclaimed": "తిరిగి తీసుకోబడింది",
  "chat.ecash.locked": "వేరొకరికి లాక్ చేయబడింది",
  "chat.ecash.claiming": "క్లెయిమ్ చేస్తోంది…",
  "chat.ecash.claim": "క్లెయిమ్ చేయి",
  "chat.ecash.claim_amount": "{amount} {unit} క్లెయిమ్ చేయి",
  "chat.ecash.already_claimed": "ఇప్పటికే క్లెయిమ్ చేయబడింది",
  "chat.ecash.already_claimed_body":
    "ఈ టోకెన్‌లోని ప్రతిదీ ఇప్పటికే మీ వాలెట్‌లో ఉంది, కాబట్టి ఏదీ జోడించబడలేదు.",

  // ---- Chats: channel info ----
  "chat.info.about": "వివరాలు",
  "chat.info.group_desc":
    "ప్రైవేట్ గ్రూప్. బ్లూటూత్ లేదా ఇంటర్నెట్ ద్వారా దీని సభ్యులు మాత్రమే దీన్ని చదవగలరు.",
  "chat.info.teleported_desc":
    "ఈ geohash గడి కోసం పబ్లిక్ లొకేషన్ ఛానెల్. ఆ గడిలో Airhop లేదా bitchat వాడే ఎవరైనా ఇంటర్నెట్ ద్వారా దీన్ని పంచుకుంటారు. మీరు దూరం నుండి ఉన్నారు, భౌతికంగా ఇక్కడ లేరు.",
  "chat.info.custom_desc":
    "కస్టమ్ ఛానెల్. పేరు తెలిసిన ఎవరైనా ఏ Airhop లేదా bitchat పరికరం నుండైనా చేరవచ్చు.",
  "chat.info.private_e2ee": "ప్రైవేట్ · ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేయబడింది",
  "chat.info.public_plain": "పబ్లిక్ · ఎన్‌క్రిప్ట్ చేయబడలేదు",
  "chat.info.teleport_privacy":
    "మీరు దూరం నుండి చేరిన ప్రదేశం. ఇది ఇంటర్నెట్ ద్వారా ఈ గడిలోని అందరినీ చేరుకుంటుంది, బ్లూటూత్ పరిధిలోని ఎవరినీ చేరదు.",
  "chat.info.location_off_privacy":
    "లొకేషన్ ఆఫ్‌లో ఉంది, కాబట్టి ఈ ఛానెల్ బ్లూటూత్ ద్వారా మాత్రమే సమీప పరికరాలను చేరుకుంటుంది. ఇంటర్నెట్ ద్వారా దీని గడిని చేరుకోవడానికి లొకేషన్ ఆన్ చేయండి.",
  "chat.info.invite_privacy":
    "లింక్ ద్వారా మీరు ఆహ్వానించిన వారు మాత్రమే దీన్ని చదవగలరు. సమీపంలోని వ్యక్తులతో సహా మిగతా అందరికీ ఇది కనిపించదు.",
  "chat.info.public_privacy":
    "చేరిన ఎవరైనా ప్రతి సందేశాన్ని చదవగలరు. ప్రైవేట్ సంభాషణ కోసం వ్యక్తిగత సందేశాన్ని ఉపయోగించండి; వ్యక్తిగత సందేశాలు ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేయబడతాయి.",
  "chat.info.remove_member": "సభ్యుని తీసివేయి",
  "chat.info.remove_member_body":
    "{name} ను గ్రూప్ నుండి తీసివేయాలా? గ్రూప్ కీ మారుతుంది, కాబట్టి వారు ఇకపై కొత్త సందేశాలను చదవలేరు.",
  "chat.info.message_member": "{name} కు సందేశం పంపు",
  "chat.info.remove_member_a11y": "{name} ను తీసివేయి",
  "chat.info.no_addable": "జోడించడానికి చేరుకోగల వ్యక్తులు లేరు. సభ్యులు సమీపంలో ఉండాలి.",
  "chat.info.teleported_tag": "{level}  ·  దూరం నుండి",
  "chat.info.active": "యాక్టివ్",
  "chat.info.members": "సభ్యులు",
  "chat.info.bookmark": "ఈ ప్రదేశాన్ని బుక్‌మార్క్ చేయి",
  "chat.info.remove_bookmark": "బుక్‌మార్క్ తీసివేయి",
  "chat.info.default_notice":
    "డిఫాల్ట్ ఛానెళ్ల నుండి నిష్క్రమించలేరు. అవి Airhop మెష్ ప్రోటోకాల్‌లో భాగం.",
  "chat.info.custom_channel": "కస్టమ్ ఛానెల్",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash కాపీ చేయి",
  "chat.info.relays": "రిలేలు",
  "chat.info.show_relays": "ఈ ఛానెల్‌ను చేరవేస్తున్న రిలేలను చూపు",
  "chat.info.relay_custom": "కస్టమ్",
  "chat.info.relays_none": "ఏవీ లేవు. ప్రస్తుతం ఈ గడి బ్లూటూత్‌లో మాత్రమే ఉంది.",
  "chat.info.search_members": "సభ్యులను వెతుకు",
  "chat.info.search_members_placeholder": "సభ్యులలో వెతకండి…",
  "chat.info.teleported": "దూరం నుండి",
  "chat.info.creator": "సృష్టికర్త",
  "chat.info.no_matches": "ఫలితాలు లేవు",
  "chat.info.no_one_here": "ఇక్కడ ఇంకా ఎవరూ లేరు",
  "chat.info.add_members": "సభ్యులను జోడించు",
  "chat.info.add_selected": "ఎంచుకున్న సభ్యులను జోడించు",
  "chat.info.add": "జోడించు",
  "chat.info.leave_group": "గ్రూప్ నుండి నిష్క్రమించు",
  "chat.info.leave_channel": "ఛానెల్ నుండి నిష్క్రమించు",
  "chat.info.leave": "నిష్క్రమించు",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date} నుండి చాట్ చేస్తున్నారు",
  "chat.contact.verified_since": "{date} నుండి ధృవీకరించబడింది",
  "chat.contact.anonymous": "అజ్ఞాత",
  "chat.contact.anonymous_desc": "ధృవీకరించడానికి శాశ్వత గుర్తింపు లేని geohash కల్పిత పేరు",
  "chat.contact.verified": "ధృవీకరించబడింది",
  "chat.contact.verified_desc": "వారి QR కోడ్ స్కాన్ చేశారు",
  "chat.contact.verified_desc_compared": "వారితో కోడ్‌లు పోల్చారు",
  "chat.contact.not_verified": "ధృవీకరించబడలేదు",
  "chat.contact.not_verified_desc":
    "ఇది నిజంగా వారేనని నిర్ధారించడానికి, వారి కోడ్‌ను స్కాన్ చేయండి, లేదా కాల్‌లో ఒక కోడ్‌ను పోల్చండి",
  "chat.contact.e2ee": "ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్ట్ చేయబడింది",
  "chat.contact.e2ee_nostr": "NIP-17 గిఫ్ట్-ర్యాప్ చేయబడింది, కాబట్టి రిలేలు దీన్ని చదవలేవు",
  "chat.contact.e2ee_mesh": "Noise XX, Airhop పరికరాల మధ్య అదనంగా Double Ratchet",
  "chat.contact.copy_nostr": "Nostr పబ్లిక్ కీని కాపీ చేయి",
  "chat.contact.nostr_key": "Nostr పబ్లిక్ కీ",
  "chat.contact.cell_key_note":
    "ఈ కీ మీరు కలిసిన ప్రదేశానికి చెందినది. మీలో ఎవరైనా వేరే చోటికి వెళ్తే ఇది మారుతుంది, దానితో పాటు సంభాషణ ఆగిపోతుంది. ఎక్కడైనా మాట్లాడుకోవడానికి పరిచయాలను మార్చుకోండి.",
  "chat.contact.peer_name": "వ్యక్తి పేరు",
  "chat.contact.peer_id": "మెష్ ID",
  "chat.contact.rename": "పేరు మార్చు",
  "chat.contact.rename_needs_contact":
    "మీ వద్ద కీలు ఉన్న వ్యక్తుల పేర్లను మార్చవచ్చు. ముందుగా పరిచయాలను మార్చుకోండి, అప్పుడు ఇది మీకు మాత్రమే కనిపించే పేరు అవుతుంది.",
  "chat.contact.rename_needs_keys":
    "ఈ పరిచయానికి ఇంకా కీలు లేవు. వారికి సందేశం పంపండి, లేదా వారి కోడ్‌ను స్కాన్ చేయండి, అప్పుడు మీకు మాత్రమే కనిపించే పేరును వారికి పెట్టవచ్చు.",
  "chat.contact.renamed_by_you": "వారికి మీరు పెట్టిన పేరు",
  "chat.contact.copy_peer_id": "మెష్ ID కాపీ చేయి",
  "chat.contact.verify": "పరిచయాన్ని ధృవీకరించు",
  "chat.contact.allow_ring": "గంట అలర్ట్‌లను అనుమతించు",
  "chat.contact.allow_ring_desc":
    "ఈ సంభాషణ మ్యూట్ చేయబడినా, మీ దృష్టిని ఆకర్షించడానికి మీ ఫోన్‌లో గంట మోగించేందుకు వారిని అనుమతించండి. సైలెంట్ మోడ్, అంతరాయం కలిగించవద్దు ఇప్పటికీ వర్తిస్తాయి.",
  "chat.contact.allow_ring_needs_keys":
    "ఈ పరిచయానికి ఇంకా కీలు లేవు. మీకు గంట మోగించేందుకు వారిని అనుమతించడానికి, వారికి సందేశం పంపండి, లేదా వారి కోడ్‌ను స్కాన్ చేయండి.",
  "chat.contact.allow_ring_master_off":
    "మీరు సెట్టింగులలో {setting} ను ఆన్ చేసే వరకు ఎవరూ మీ ఫోన్‌లో గంట మోగించలేరు.",
  "chat.contact.ring_action": "గంట మోగించు",
  "chat.contact.ringing": "గంట మోగిస్తోంది…",
  "chat.contact.ring_hint_nearby": "వారు సమీపంలో ఉన్నప్పుడు మాత్రమే గంట పనిచేస్తుంది",
  "chat.contact.ring_hint_not_allowed":
    "వారికి గంట మోగించేందుకు వారు మిమ్మల్ని అనుమతించలేదు",
  "chat.contact.ring_hint_snoozed": "వారు ప్రస్తుతానికి గంటలను స్నూజ్ చేశారు",
  "chat.contact.ring_hint_too_soon": "వారికి కొద్దిసేపటి క్రితమే గంట మోగించారు",
  "chat.contact.ring_hint_again_in": "{time} తర్వాత మళ్లీ గంట మోగించండి",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "నోటీసులు",
  "chat.notices.post_area": "ఈ ప్రదేశానికి నోటీసు పోస్ట్ చేయి",
  "chat.notices.post_mesh": "మెష్‌కు నోటీసు పోస్ట్ చేయి",
  "chat.notices.mark_urgent": "అత్యవసరంగా గుర్తించు",
  "chat.notices.post": "నోటీసు పోస్ట్ చేయి",
  "chat.notices.post_short": "పోస్ట్ చేయి",
  "chat.notices.delete": "నోటీసును తొలగించు",
  "chat.notices.delete_title": "ఈ నోటీసును తొలగించాలా?",
  "chat.notices.delete_body":
    "ఇది ఉన్న ప్రతి ఒక్కరినీ దాన్ని తీసివేయమని కోరుతుంది. దీన్ని రద్దు చేయడం సాధ్యం కాదు.",
  "chat.notices.permanent": "శాశ్వతం",
  "chat.notices.fades_soon": "త్వరలో తొలగిపోతుంది",
  "chat.notices.1_hour": "1 గంట",
  "chat.notices.6_hours": "6 గంటలు",
  "chat.notices.24_hours": "24 గంటలు",
  "chat.notices.7_days": "7 రోజులు",
  "chat.notices.fading": "తొలగిపోతోంది",
  "chat.notices.scope_geo": "లొకేషన్",
  "chat.notices.scope_mesh": "మెష్",
  "chat.notices.urgent_short": "అత్యవసరం",
  "chat.notices.permanent_warning":
    "ఎప్పటికీ తొలగిపోదు. పబ్లిక్, ఈ ప్రదేశానికి ముడిపడి ఉంటుంది, మీరు దీన్ని వెనక్కి తీసుకోలేరు.",
  "chat.notices.none": "ఇంకా నోటీసులు లేవు. ఇతరుల కోసం ఇక్కడ ఉండేలా ఒకటి పోస్ట్ చేయండి.",

  // ---- Chats: search results ----
  "chat.search.photos": "ఫోటోలు",
  "chat.search.videos": "వీడియోలు",
  "chat.search.audio": "ఆడియో",
  "chat.search.documents": "డాక్యుమెంట్‌లు",
  "chat.search.links": "లింక్‌లు",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "{filter} ద్వారా ఫిల్టర్ చేయి",
  "chat.search.no_photos": "ఇంకా ఫోటోలు లేవు",
  "chat.search.no_videos": "ఇంకా వీడియోలు లేవు",
  "chat.search.no_audio": "ఇంకా ఆడియో లేదు",
  "chat.search.no_documents": "ఇంకా డాక్యుమెంట్‌లు లేవు",
  "chat.search.no_links": "ఇంకా లింక్‌లు లేవు",
  "chat.search.no_ecash": "ఇంకా ecash లేదు",
  "chat.search.no_photos_matching": "“{query}” కు సరిపోయే ఫోటోలు లేవు",
  "chat.search.no_videos_matching": "“{query}” కు సరిపోయే వీడియోలు లేవు",
  "chat.search.no_audio_matching": "“{query}” కు సరిపోయే ఆడియో లేదు",
  "chat.search.no_documents_matching": "“{query}” కు సరిపోయే డాక్యుమెంట్‌లు లేవు",
  "chat.search.no_links_matching": "“{query}” కు సరిపోయే లింక్‌లు లేవు",
  "chat.search.no_ecash_matching": "“{query}” కు సరిపోయే ecash లేదు",
  "chat.search.result_a11y": "{chat}, {sender} నుండి {kind}",
  "chat.search.result_mine_a11y": "{chat}, మీరు పంపిన {kind}",
  "chat.search.section_chats": "చాట్‌లు",
  "chat.search.section_messages": "సందేశాలు",
  "chat.search.section_notices": "నోటీసులు",
  "chat.search.hint": "సందేశాలు, చాట్‌లలో వెతకండి, లేదా పైన ఒక ఫిల్టర్ ఎంచుకోండి.",
  "chat.search.no_results": "“{query}” కు ఫలితాలు లేవు",
  "chat.search.open_chat": "{name} తెరువు",
  "chat.search.message_a11y": "{chat}, {sender} నుండి సందేశం: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, మీ సందేశం: {snippet}",
  "chat.search.notice_a11y": "{chat} లో {author} నుండి నోటీసు: {snippet}",
  "chat.search.urgent": "అత్యవసరం ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "అన్నీ చదివినట్లు గుర్తించు",
  "chat.notif.clear_list": "జాబితా క్లియర్ చేయి",
  "chat.notif.title": "నోటిఫికేషన్‌లు",
  "chat.notif.clear_short": "క్లియర్ చేయి",
  "chat.notif.close": "నోటిఫికేషన్‌లను మూసివేయి",
  "chat.notif.none": "ఇంకా నోటిఫికేషన్‌లు లేవు",
  "chat.notif.none_desc":
    "మీ ఛానెళ్లు, చాట్‌ల నుండి సందేశాలు, ప్రస్తావనలు, నోటీసులు ఇక్కడ కనిపిస్తాయి.",
  "chat.notif.new": "కొత్తవి",
  "chat.notif.notice_in": "{channel} లో నోటీసు",
  "chat.notif.in_room": "{room} లో",

  // ---- Chats: forward ----
  "chat.forward.title": "ఎవరికి ఫార్వర్డ్ చేయాలి…",
  "chat.forward.to": "{name} కు ఫార్వర్డ్ చేయి",
  "chat.forward.cant_send_here": "ఇక్కడ ఫార్వర్డ్ చేయలేరు",
  "chat.forward.cant_send_to": "{name} కు ఫార్వర్డ్ చేయలేరు",
  "chat.forward.too_long_for_dm":
    "వ్యక్తిగత సందేశానికి చాలా పొడవుగా ఉంది. బదులుగా దీన్ని ఛానెల్‌కు లేదా గ్రూప్‌కు ఫార్వర్డ్ చేయండి.",
  "chat.forward.too_long_for_public":
    "పబ్లిక్ గదికి చాలా పొడవుగా ఉంది, అక్కడ ఇది స్పామ్‌గా దాచబడుతుంది. బదులుగా దీన్ని గ్రూప్‌కు ఫార్వర్డ్ చేయండి.",
  "chat.forward.channels": "ఛానెళ్లు",
  "chat.forward.groups": "గ్రూపులు",
  "chat.forward.locations": "లొకేషన్‌లు",
  "chat.forward.dms": "వ్యక్తిగత సందేశాలు",
  "chat.forward.none": "ఇంకా ఇతర చాట్‌లు లేవు",
  "chat.forward.app_row": "ఫార్వర్డ్ చేయబడలేదు",
  "chat.forward.app_row_body":
    "ఈ లైన్ ఒక వ్యక్తి నుండి కాదు, Airhop నుండి వచ్చింది, కాబట్టి ముందుకు పంపడానికి ఏమీ లేదు.",
  "chat.forward.has_ecash":
    "ఇందులో ecash ఉంది, ముందుగా ఎవరు క్లెయిమ్ చేస్తే వారికే డబ్బు దక్కుతుంది, కాబట్టి ఇది ఫార్వర్డ్ చేయబడదు.",
  "chat.forward.public_title": "{name} కు ఫార్వర్డ్ చేయాలా?",
  "chat.forward.public_mesh_body":
    "అక్కడ సమీపంలోని ఎవరైనా దీన్ని చదవగలరు, దీన్ని వెనక్కి తీసుకోలేరు.",
  "chat.forward.public_geo_body":
    "పబ్లిక్ ఇంటర్నెట్ రిలేలతో సహా, ఈ ప్రదేశంలోని ఎవరైనా అక్కడ దీన్ని చదవగలరు, దీన్ని వెనక్కి తీసుకోలేరు.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "మెష్ ప్రారంభమవుతోంది…",
  "mesh.banner.no_bluetooth": "ఈ పరికరంలో బ్లూటూత్ లేదు · ఇంటర్నెట్ మాత్రమే",
  "mesh.banner.bluetooth_off": "బ్లూటూత్ ఆఫ్ · మెష్ అందుబాటులో లేదు",
  "mesh.banner.bluetooth_off_wifi": "బ్లూటూత్ ఆఫ్ · మెష్ Wi-Fi ద్వారా నడుస్తోంది",
  "mesh.banner.permission_needed": "బ్లూటూత్ అనుమతి అవసరం",
  "mesh.banner.blocked": "బ్లూటూత్ బ్లాక్ చేయబడింది · సెట్టింగులలో అనుమతించండి",
  "mesh.banner.advertising_unsupported":
    "ఈ ఫోన్ ఇతరులను చూడగలదు కానీ ఇతరులకు కనిపించదు",
  "mesh.banner.paused": "మెష్ పాజ్ చేయబడింది · మీరు దూరంగా ఉన్నారు",
  "mesh.banner.location_off": "లొకేషన్ ఆఫ్ · లొకేషన్ ఛానెళ్లు సమీపంలోని వారిని మాత్రమే చేరుకుంటాయి",
  "mesh.banner.battery_saver": "బ్యాటరీ సేవర్ · తక్కువసార్లు స్కాన్ చేస్తోంది",
  "mesh.banner.wipe_incomplete":
    "తుడిచివేత పూర్తి కాలేదు · కొంత డేటా మిగిలి ఉండవచ్చు, మళ్లీ తెరిస్తే మళ్లీ ప్రయత్నిస్తుంది",
  "mesh.banner.identity_elsewhere":
    "మీ గుర్తింపు మరొక ఫోన్‌లో కూడా ఉంది · మీరు ఉపయోగించని దాన్ని తుడిచివేయండి",
  "mesh.banner.wifi_off": "Wi-Fi ఆఫ్ · పెద్ద ఫైళ్లు నెమ్మదిగా వెళ్తాయి",
  "mesh.banner.clock_skew": "ఈ ఫోన్ గడియారం తప్పుగా ఉంది · తేదీ, సమయాన్ని ఆటోమేటిక్‌కు సెట్ చేయండి",
  "mesh.banner.internet_off": "ఇంటర్నెట్ ఆఫ్ · బ్లూటూత్ మాత్రమే",
  "mesh.banner.relaying": "స్థానికంగా ఎవరూ లేరు · Nostr ద్వారా చేరవేయబడుతోంది",
  "mesh.banner.tor": "Tor ఆన్ · ఇంటర్నెట్ ట్రాఫిక్ Tor ద్వారా వెళ్తోంది",
  "mesh.banner.tor_starting": "Tor ప్రారంభమవుతోంది · కనెక్ట్ అవుతోంది",
  "mesh.banner.tor_blocked": "Tor కనెక్ట్ కాలేదు · మెష్ పనిచేస్తూనే ఉంది",
  "mesh.banner.gateway": "ఇంటర్నెట్ గేట్‌వే ఆన్ · సమీప వ్యక్తుల సందేశాలను చేరవేస్తోంది",
  "mesh.banner.bridge": "మెష్ బ్రిడ్జ్ ఆన్ · పబ్లిక్ చాట్ లింక్ చేయబడింది",
  "mesh.banner.background_limits": "{brand} బ్యాక్‌గ్రౌండ్‌లో మెష్‌ను పాజ్ చేయవచ్చు",
  "mesh.banner.action.turn_on": "ఆన్ చేయి",
  "mesh.banner.action.allow": "అనుమతించు",
  "mesh.banner.action.resume": "కొనసాగించు",
  "mesh.banner.action.fix": "సరిచేయి",
  "mesh.banner.hint.resume": "మెష్‌ను మళ్లీ ప్రారంభిస్తుంది",
  "mesh.banner.hint.enable_bluetooth": "బ్లూటూత్ ఆన్ చేయమని Android ను అడుగుతుంది",
  "mesh.banner.hint.app_settings":
    "సిస్టమ్ సెట్టింగులలో Airhop యొక్క అనుమతులను తెరుస్తుంది",
  "mesh.banner.hint.battery_settings":
    "ఈ ఫోన్ యొక్క బ్యాక్‌గ్రౌండ్ కార్యాచరణ సెట్టింగులను తెరుస్తుంది",
  "mesh.banner.hint.tor_settings": "Airhop యొక్క Tor సెట్టింగులను తెరుస్తుంది",
  "mesh.banner.hint.enable_location":
    "లొకేషన్ యాక్సెస్‌ను అడుగుతుంది, లేదా సెట్టింగులలో దాన్ని ఎలా అనుమతించాలో వివరిస్తుంది",
  "mesh.banner.dismiss": "మూసివేయి: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ఈ సూచనను శాశ్వతంగా దాచుతుంది",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "సమీప వ్యక్తుల కోసం స్కాన్ చేస్తోంది…",
  "mesh.radar.starting": "మెష్ ప్రారంభమవుతోంది…",
  "mesh.radar.no_bluetooth": "ఈ పరికరంలో బ్లూటూత్ లేదు",
  "mesh.radar.bluetooth_off": "బ్లూటూత్ ఆఫ్ · స్కాన్ చేయడం లేదు",
  "mesh.radar.permission_needed": "బ్లూటూత్ అనుమతి అవసరం",
  "mesh.radar.blocked": "బ్లూటూత్ బ్లాక్ చేయబడింది",
  "mesh.radar.hint_rings": "వలయాలు BLE సిగ్నల్ బలాన్ని చూపుతాయి, దూరాన్ని కాదు",
  "mesh.radar.hint_checking": "బ్లూటూత్, అనుమతులను తనిఖీ చేస్తోంది",
  "mesh.radar.hint_internet": "సందేశాలు ఇంటర్నెట్ ద్వారా వెళ్తూనే ఉంటాయి",
  "mesh.radar.hint_turn_on": "వ్యక్తులను కనుగొనడానికి బ్లూటూత్ ఆన్ చేయండి",
  "mesh.radar.hint_allow": "వ్యక్తులను కనుగొనడానికి బ్లూటూత్‌ను అనుమతించండి",
  "mesh.radar.hint_allow_settings":
    "వ్యక్తులను కనుగొనడానికి సెట్టింగులలో బ్లూటూత్‌ను అనుమతించండి",
  "mesh.radar.signal_strong": "బలమైనది",
  "mesh.radar.signal_medium": "మధ్యస్థం",
  "mesh.radar.signal_weak": "బలహీనం",
  "mesh.radar.you_center": "మీరు, మెష్ మధ్యలో",
  "mesh.radar.sonar_hint": "సోనార్ స్వీప్ ప్లే చేస్తుంది. స్కానింగ్ ఇప్పటికే నిరంతరంగా జరుగుతోంది.",
  "mesh.radar.paused": "మెష్ పాజ్ చేయబడింది · మీరు దూరంగా ఉన్నారు",
  "mesh.radar.ring_hint": "వలయంలోని స్థానం సిగ్నల్ బలాన్ని సూచిస్తుంది, దూరాన్ని కాదు",
  "mesh.radar.set_online":
    "వ్యక్తులను కనుగొనడానికి “మీరు” ట్యాబ్‌లో మీ స్థితిని “ఆన్‌లైన్” కు సెట్ చేయండి",
  "mesh.radar.peer_in_range": "{name}, పరిధిలో",
  "mesh.radar.peer_recent": "{name}, ఇటీవల కనిపించారు",
  "mesh.radar.relay_in_range": "{name}, రేడియో నోడ్, పరిధిలో",
  "mesh.radar.relay_recent": "{name}, రేడియో నోడ్, ఇటీవల కనిపించింది",
  "mesh.radar.peer_hint": "ఈ వ్యక్తికి సందేశం పంపడానికి లేదా చెల్లించడానికి ఎంపికలను తెరుస్తుంది",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "సమీపంలో ఎవరూ లేరు",
  "mesh.peer.none_desc":
    "బ్లూటూత్ పరిధిలోని ఇతర Airhop లేదా bitchat పరికరాలు ఇక్కడ కనిపిస్తాయి.",
  "mesh.peer.id_copied": "మెష్ ID కాపీ చేయబడింది",
  "mesh.peer.copy_id": "మెష్ ID కాపీ చేయి",
  "mesh.peer.their_name": "{name} అనే పేరుతో ఉన్నారు",
  "mesh.peer.in_range": "పరిధిలో",
  "mesh.peer.relay": "రేడియో నోడ్",
  "mesh.peer.relay_body":
    "మెష్‌ను విస్తరించడానికి ఎవరో నడుపుతూ వదిలిన రేడియో. ఇది తాను చదవలేని సందేశాలను చేరవేస్తుంది. ఇక్కడ సందేశం పంపడానికి ఎవరూ లేరు.",
  "mesh.peer.relay_firmware": "ఫర్మ్‌వేర్ {version}",
  "mesh.peer.relay_named": "{name}, రేడియో నోడ్",
  "mesh.peer.send_dm": "వ్యక్తిగత సందేశం పంపు",
  "mesh.peer.message": "సందేశం",
  "mesh.peer.send_sats": "ecash పంపు",
  "mesh.peer.view_peer_online": "{name} ను చూడు, ఆన్‌లైన్",
  "mesh.peer.view_relay_online": "{name} ను చూడు, ఆన్‌లైన్, రేడియో నోడ్",
  "mesh.peer.last_seen_at": "చివరిగా కనిపించింది {ago}",
  "mesh.peer.direct": "నేరుగా కనెక్షన్",
  "mesh.peer.check_distance": "దూరం తనిఖీ చేయి",
  "mesh.peer.checking": "తనిఖీ చేస్తోంది",
  "mesh.peer.no_reply": "స్పందన లేదు",
  "mesh.peer.no_reply_hint": "వారు వేరే చోటికి వెళ్లి ఉండవచ్చు, లేదా వారి యాప్ స్పందించకపోవచ్చు",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "ప్రాంతం",
  "mesh.level.province": "రాష్ట్రం",
  "mesh.level.city": "నగరం",
  "mesh.level.neighborhood": "పరిసరాలు",
  "mesh.level.block": "వీధి",
  "mesh.level.building": "భవనం",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ఖర్చు చేయదగినది",
  "wallet.balance.unit_hint": "సతోషీలు, బిట్‌కాయిన్ మధ్య మారుస్తుంది",
  "wallet.balance.a11y": "బ్యాలెన్స్ {value} {unit}",
  "wallet.balance.locked":
    "వాలెట్ స్టోరేజ్ లాక్ చేయబడింది. మీ ecash ఎన్‌క్రిప్ట్ చేయబడిన ఫైల్‌లో ఉంటుంది, దాని కీ పరికర కీచైన్‌లో ఉంటుంది. ఆ ఫైల్‌ను తెరవడం సాధ్యం కాలేదు. మీ పరికరాన్ని అన్‌లాక్ చేసి Airhop ను మళ్లీ తెరవండి.",
  "wallet.balance.tor_blocked":
    "Tor ఆన్‌లో ఉంది, కాబట్టి టంకశాల అభ్యర్థనలు బ్లాక్ చేయబడ్డాయి: అవి సాధారణ ఇంటర్నెట్ ద్వారా వెళ్లి మీ IP ను మీ ecash తో ముడిపెడతాయి. మెష్ ద్వారా పంపడం, స్వీకరించడం ఇప్పటికీ పనిచేస్తాయి. అయినా టంకశాలలను చేరుకోవాలంటే, సెట్టింగులలో {setting} ను ఆన్ చేయండి.",
  "wallet.balance.offline":
    "ఆఫ్‌లైన్. మీరు ఇప్పటికీ సమీపంలోని వ్యక్తులకు చెల్లించవచ్చు, టోకెన్‌లు పంపవచ్చు.",
  "wallet.balance.internet_off":
    "ఇంటర్నెట్ ఆఫ్‌లో ఉంది, కాబట్టి వాలెట్ సమీపంలో మాత్రమే పనిచేస్తుంది. టంకశాలలను చేరుకోవడానికి సెట్టింగులలో {setting} ను ఆన్ చేయండి.",
  "wallet.balance.unconfirmed_note": "{amount} ఇంకా టంకశాలతో నిర్ధారించబడలేదు",
  "wallet.balance.reserved_note": "{amount} జరుగుతున్న ఒక పంపకం కోసం కేటాయించబడింది",
  "wallet.balance.other_mint_note": "{amount} వేరే టంకశాల ఖాతాలో ఉంది",
  "wallet.balance.test_mint_note":
    "పరీక్షా టంకశాల నుండి వచ్చిన ఆట డబ్బు కూడా ఇందులో ఉంది. అది బిట్‌కాయిన్ కాదు, దాన్ని నగదుగా మార్చుకోలేరు.",
  "wallet.token": "టోకెన్",
  "wallet.action.send_disabled":
    "ecash టోకెన్ పంపు, బ్యాలెన్స్ ఖాళీగా ఉన్నందున అందుబాటులో లేదు",
  "wallet.action.scan": "స్కాన్ చేయి",
  "wallet.action.scan_a11y": "టోకెన్, ఇన్‌వాయిస్ లేదా npub స్కాన్ చేయి",
  "wallet.choose.paste": "టోకెన్ పేస్ట్ చేయి",
  "wallet.choose.paste_desc": "ఆఫ్‌లైన్‌లో పనిచేస్తుంది",
  "wallet.choose.scan": "QR కోడ్ స్కాన్ చేయి",
  "wallet.choose.scan_desc": "ఏ వాలెట్ నుండైనా Cashu టోకెన్",
  "wallet.choose.topup": "Lightning ద్వారా టాప్ అప్ చేయి",
  "wallet.choose.topup_desc": "ఏ Lightning వాలెట్ నుండైనా ఇన్‌వాయిస్ చెల్లించండి",
  "wallet.choose.token": "టోకెన్ సృష్టించు",
  "wallet.choose.token_desc": "షేర్ చేయండి లేదా QR కోడ్ చూపండి, ఆఫ్‌లైన్‌లో కూడా",
  "wallet.choose.zap": "Nostr పరిచయానికి zap పంపు",
  "wallet.choose.zap_desc": "వారి npub కు, ఇంటర్నెట్ ద్వారా",
  "wallet.choose.invoice": "Lightning ఇన్‌వాయిస్ చెల్లించు",
  "wallet.choose.invoice_desc": "ఏ Lightning వాలెట్‌కైనా ఉపసంహరించండి",
  "wallet.choose.tor_paused": "Tor ఆన్‌లో ఉన్నప్పుడు పాజ్ చేయబడింది",
  "wallet.choose.offline": "ఇంటర్నెట్ అవసరం",
  "wallet.choose.internet_off": "ఇంటర్నెట్ ఆఫ్‌లో ఉంది",
  "wallet.choose.needs_mint": "ముందుగా టంకశాలను జోడించండి",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "టోకెన్ తయారు చేయడం సాధ్యం కాలేదు",
  "wallet.send.unverified_note": "ఈ చెల్లింపులో కొంత భాగం టంకశాల ఇంకా నిర్ధారించని ecash.",
  "wallet.send.title": "ecash పంపడం",
  "wallet.send.amount_in": "{unit} లో మొత్తం",
  "wallet.send.body":
    "మీ వద్ద ఇప్పటికే ఉన్న ecash నుండి ఆఫ్‌లైన్‌లో తయారవుతుంది. టోకెన్ అందిందని మీరు నిర్ధారించే వరకు మీ బ్యాలెన్స్ నుండి ఏదీ శాశ్వతంగా తగ్గదు.",
  "wallet.send.fee_note":
    "{spend} {unit} మీ బ్యాలెన్స్ నుండి తగ్గుతుంది; లేకపోతే వారు చెల్లించాల్సిన టంకశాల రుసుమును అదనపు {fee} భరిస్తుంది",
  "wallet.send.qr_too_big":
    "ఈ టోకెన్ చాలా ఎక్కువ నాణేలుగా విభజించబడింది, కాబట్టి QR కోడ్‌లో పట్టదు. బదులుగా షేర్ చేయండి లేదా కాపీ చేయండి, లేదా ఏకీకరించడానికి టంకశాల వద్ద రిఫ్రెష్ చేయండి.",
  "wallet.send.bearer_note":
    "ఈ టెక్స్ట్ ఎవరి వద్ద ఉంటే డబ్బు వారిదే. నాణేలు కేటాయించబడ్డాయి, ఖర్చు కాలేదు: ఇది ఎవరికీ చేరకపోతే మీరు వాటిని కార్యకలాపంలో తిరిగి తీసుకోవచ్చు.",
  "wallet.send.qr_too_big_short":
    "ఈ టోకెన్ చాలా ఎక్కువ నాణేలుగా విభజించబడింది, కాబట్టి QR కోడ్‌లో పట్టదు. బదులుగా షేర్ చేయండి లేదా కాపీ చేయండి.",
  "wallet.send.scan_note":
    "వారి వాలెట్ నుండి దీన్ని స్కాన్ చేయమని చెప్పండి. అందినట్లు మీరు గుర్తించే వరకు దీన్ని ఇంకా తిరిగి తీసుకోవచ్చు.",
  "wallet.send.mesh_note":
    "టోకెన్ మెష్ ద్వారా ఎన్‌క్రిప్ట్ చేయబడిన వ్యక్తిగత సందేశంగా వెళ్తుంది. ఇంటర్నెట్ అవసరం లేదు.",
  "wallet.send.no_peers_note":
    "సమీపంలోని పరికరాలను కనుగొనడానికి మెష్ ట్యాబ్ తెరవండి, లేదా టోకెన్ మరో విధంగా షేర్ చేయండి.",
  "wallet.send.send_to": "{name} కు పంపు",
  "wallet.send.memo": "మెమో (ఐచ్ఛికం, టోకెన్‌తో పాటు వెళ్తుంది)",
  "wallet.send.building": "తయారవుతోంది…",
  "wallet.send.build": "టోకెన్ తయారు చేయి",
  "wallet.send.inexact_body":
    "మీ నాణేలతో ఆఫ్‌లైన్‌లో సరిగ్గా {amount} {unit} కుదరదు. మీరు తయారు చేయగల అతి చిన్న టోకెన్ {spend} {unit}, ఆఫ్‌లైన్‌లో చిల్లర ఉండదు: అదనపు {extra} {unit} గ్రహీతకు వెళ్తుంది.",
  "wallet.send.send_amount": "{amount} పంపు",
  "wallet.send.sent_to": "{amount} {unit} {name} కు పంపబడింది",
  "wallet.send.sent_to_body":
    "{route} వారికి అందిందని మీరు నిర్ధారించే వరకు, లేదా టోకెన్ రీడీమ్ అయిందని టంకశాల తెలిపే వరకు, దీన్ని కార్యకలాపంలో తిరిగి తీసుకోవచ్చు.",
  "wallet.send.copy_token": "టోకెన్ కాపీ చేయి",
  "wallet.send.share_token": "టోకెన్ షేర్ చేయి",
  "wallet.send.open_in_wallet": "ఈ టోకెన్ మరో వాలెట్‌లో తెరువు",
  "wallet.send.open_in_wallet_short": "వాలెట్‌లో తెరువు",
  "wallet.send.to_peer": "సమీపంలోని వ్యక్తికి టోకెన్ పంపు",
  "wallet.send.to_peer_short": "వ్యక్తికి పంపు",
  "wallet.send.mark_delivered": "అందినట్లు గుర్తించు",
  "wallet.send.they_got_it": "వారికి అందింది",
  "wallet.send.keep_pending": "ఈ పంపకాన్ని పెండింగ్‌లో ఉంచు",
  "wallet.send.decide_later": "తర్వాత నిర్ణయించు",
  "wallet.send.no_peers": "పరిధిలో ఎవరూ లేరు",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ఇది మీ సొంత చెల్లింపు",
  "wallet.receive.own_payment_body":
    "మీరు ఇంకా పూర్తి చేయని ఒక పంపకం కోసం ఈ నాణేలు ఇంకా కేటాయించబడి ఉన్నాయి, కాబట్టి క్లెయిమ్ చేయడానికి ఏమీ లేదు. వాటిని నేరుగా మీ బ్యాలెన్స్‌లోకి తిరిగి చేర్చడానికి ఆ చెల్లింపుపై “తిరిగి తీసుకో” ఉపయోగించండి.",
  "wallet.receive.already_have": "ఇప్పటికే మీ వాలెట్‌లో ఉంది",
  "wallet.receive.already_have_body":
    "ఈ టోకెన్‌లోని ప్రతిదీ ఇప్పటికే ఇక్కడ నిల్వ ఉంది, కాబట్టి ఏదీ జోడించబడలేదు. బ్యాలెన్సులు మారలేదు.",
  "wallet.receive.claiming": "ఇంకా టంకశాల కోసం వేచి ఉంది",
  "wallet.receive.claiming_body":
    "ఈ టోకెన్ యొక్క మునుపటి క్లెయిమ్‌ను టంకశాల ఇంకా నిర్ధారించలేదు, కాబట్టి కొత్తగా ఏదీ పంపబడలేదు. వాలెట్ దీన్ని ఆటోమేటిక్‌గా పరిష్కరిస్తుంది. టంకశాల దాన్ని ఎప్పుడూ తీసుకోకపోతే, మీరు మళ్లీ క్లెయిమ్ చేయవచ్చు.",
  "wallet.receive.stored_unconfirmed":
    "{mint} నుండి నిల్వ చేయబడింది, కానీ ఇంకా టంకశాలతో నిర్ధారించబడలేదు ({reason}).",
  "wallet.receive.offline": "ఆఫ్‌లైన్",
  "wallet.receive.redeemed_here":
    "{mint} వద్ద రీడీమ్ చేయబడింది. ఈ ecash ఇప్పుడు మీది మాత్రమే: పంపినవారి కాపీ ఇక పనిచేయదు.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} వద్ద రీడీమ్ చేయబడింది. ఇది ఇప్పుడు మీదేనని నిరూపించవచ్చు: ఈ టోకెన్ యొక్క పంపినవారి కాపీ ఇక పనిచేయదు.",
  "wallet.receive.pending_unconfirmed":
    "{mint} నుండి నిల్వ చేయబడింది, కానీ ఇది ఇంకా ఖర్చు కాలేదని టంకశాల ఇంకా నిర్ధారించలేదు. దీని సంతకం సరిగ్గా ఉంది, కాబట్టి టోకెన్ అసలైనది. మీరు ఆన్‌లైన్‌లోకి రాగానే ఇది టంకశాలతో ఆటోమేటిక్‌గా నిర్ధారించబడుతుంది.",
  "wallet.receive.dleq_ok": "టంకశాల సంతకం సరిగ్గా ఉంది, కాబట్టి టోకెన్ అసలైనది.",
  "wallet.receive.dleq_warning":
    "ఆన్‌లైన్‌లో నిర్ధారించబడే వరకు, సూత్రప్రాయంగా పంపినవారు దీన్ని వేరే చోట ఖర్చు చేసి ఉండవచ్చు.",
  "wallet.receive.failed": "స్వీకరించడం సాధ్యం కాలేదు",
  "wallet.receive.title": "ecash స్వీకరించడం",
  "wallet.receive.body":
    "Cashu టోకెన్ పేస్ట్ చేయండి. ఆన్‌లైన్‌లో అది వెంటనే టంకశాల వద్ద రీడీమ్ అవుతుంది; ఆఫ్‌లైన్‌లో అది నిల్వ చేయబడి, మీరు మళ్లీ ఆన్‌లైన్‌లోకి రాగానే టంకశాలతో ఆటోమేటిక్‌గా నిర్ధారించబడుతుంది.",
  "wallet.receive.scan": "ecash QR కోడ్ స్కాన్ చేయి",
  "wallet.receive.receiving": "స్వీకరిస్తోంది…",
  "wallet.receive.paste": "క్లిప్‌బోర్డ్ నుండి పేస్ట్ చేయి",
  "wallet.receive.trust_mint_body":
    "{mint} ను నడిపేవారిని మీరు నమ్మితేనే దాన్ని జోడించండి: మీ ecash కు ఆధారమైన బిట్‌కాయిన్‌ను టంకశాల ఉంచుకుంటుంది. జోడించడానికి ఒకసారి ఇంటర్నెట్ అవసరం; ఆ తర్వాత, దాని టోకెన్‌లను ఆఫ్‌లైన్‌లో స్వీకరించవచ్చు.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… నుండి Nutzap అందింది, మీ వాలెట్‌లో రీడీమ్ చేయబడింది.",
  "wallet.zap.title": "Nostr గుర్తింపుకు zap పంపడం",
  "wallet.zap.not_npub": "npub కాదు",
  "wallet.zap.bad_key": "చెల్లని కీ",
  "wallet.zap.invalid_pubkey": "చెల్లని పబ్లిక్ కీ",
  "wallet.zap.invalid_pubkey_body":
    "npub1… లేదా 64 అక్షరాల hex Nostr పబ్లిక్ కీ నమోదు చేయండి.",
  "wallet.zap.sent": "Nutzap పంపబడింది",
  "wallet.zap.body":
    "వారు NIP-61 nutzap సమాచారాన్ని ప్రచురిస్తే, ecash వారి కీకి లాక్ చేయబడుతుంది, కాబట్టి మరెవరూ దాన్ని ఖర్చు చేయలేరు, దాన్ని తిరిగి తీసుకోవడమూ సాధ్యం కాదు. లేకపోతే, అది తిరిగి తీసుకోదగిన టోకెన్‌గా వెళ్తుంది. ఏమి జరిగిందో మీకు తెలియజేయబడుతుంది.",
  "wallet.zap.contact": "{name} కు zap పంపు",
  "wallet.zap.pubkey_placeholder": "npub1… లేదా 64 అక్షరాల hex",
  "wallet.zap.sending": "పంపుతోంది…",
  "wallet.nostr.copied_body":
    "దీన్ని ఎవరికైనా ఇవ్వండి, వారు Airhop నుండి లేదా మరే Nostr వాలెట్ నుండైనా మీకు zap పంపగలరు, బ్లూటూత్ అవసరం లేదు.",
  "wallet.nostr.copy_key": "ఇతరులు మీకు zap పంపేలా మీ Nostr కీ కాపీ చేయి",
  "wallet.nostr.your_key": "మీ Nostr కీ",

  // ---- Wallet: mints ----
  "wallet.mint.added": "టంకశాల జోడించబడింది",
  "wallet.mint.add_failed": "టంకశాలను జోడించడం సాధ్యం కాలేదు",
  "wallet.mint.added_named": "{name} జోడించబడింది",
  "wallet.mint.added_body":
    "{mint} {units} జారీ చేస్తుంది. దాని కీలు ఈ పరికరంలో కాష్ చేయబడ్డాయి, కాబట్టి దాని టోకెన్‌లను ఇప్పుడు ఇంటర్నెట్ లేకపోయినా ధృవీకరించవచ్చు.",
  "wallet.mint.remove_plain":
    "{mint} ను మీ వాలెట్ నుండి తీసివేయాలా? దాని కాష్ చేసిన కీలు కూడా పోతాయి, కాబట్టి దాని టోకెన్‌లను ఇక ఆఫ్‌లైన్‌లో ధృవీకరించలేరు.",
  "wallet.mint.remove_holdings":
    "{mint} వద్ద ఉన్నవి:\n{holdings}\nదీన్ని తీసివేస్తే ఇవన్నీ ఈ పరికరం నుండి తొలగించబడతాయి. ముందుగా వాటిని ఉపసంహరించండి లేదా పంపండి.",
  "wallet.mint.title": "టంకశాలలు",
  "wallet.mint.none_desc":
    "టంకశాల మీ ecash ను జారీ చేస్తుంది, రీడీమ్ చేస్తుంది. Lightning ద్వారా టాప్ అప్ చేయడానికి లేదా దాని టోకెన్‌లను అంగీకరించడానికి ఒకదాన్ని జోడించండి.",
  "wallet.mint.add": "టంకశాలను జోడించు",
  "wallet.mint.add_body":
    "టంకశాల మీ ecash కు ఆధారమైన బిట్‌కాయిన్‌ను ఉంచుకుంటుంది, కాబట్టి మీరు అక్కడ ఉంచే బ్యాలెన్స్ విషయంలో నమ్మగలిగేదాన్ని ఎంచుకోండి. URL సేవ్ చేయడానికి ముందు తనిఖీ చేయబడుతుంది. ఎవరినీ నమ్మకూడదనుకుంటే Nutshell తో మీ సొంత టంకశాలను నడపండి.",
  "wallet.mint.consolidate_body":
    "ఒక టోకెన్ ఎప్పుడూ ఒకే టంకశాలను సూచించగలదు, కాబట్టి అనేక టంకశాలల్లో విస్తరించిన బ్యాలెన్స్, వాటిలో అతి పెద్దదాని వద్ద ఉన్నదానికంటే ఎక్కువ మొత్తం చెల్లించలేదు. Airhop దాన్ని తరలించగలదు: మీరు ఎంచుకున్న టంకశాల జారీ చేసే Lightning ఇన్‌వాయిస్‌ను మిగతా ప్రతి టంకశాల చెల్లిస్తుంది. దీనికి చిన్న రూటింగ్ రుసుము పడుతుంది, ఇంటర్నెట్ అవసరం.",
  "wallet.mint.add_short": "టంకశాల జోడించు",
  "wallet.mint.checking": "తనిఖీ చేస్తోంది…",
  "wallet.mint.remove_with_balance": "బ్యాలెన్స్ ఉన్న టంకశాలను తీసివేయాలా?",
  "wallet.mint.remove": "టంకశాలను తీసివేయి",
  "wallet.mint.delete_anyway": "అయినా తొలగించు",
  "wallet.mint.consolidate": "అన్ని బ్యాలెన్సులను ఒకే టంకశాలకు తరలించు",
  "wallet.mint.confirm_with": "{mint} తో బ్యాలెన్స్ తనిఖీ చేయి",
  "wallet.mint.available_amount": "{amount} {unit} అందుబాటులో ఉంది",
  "wallet.mint.move_everything_to": "అంతా {mint} కు తరలించు",
  "wallet.mint.consolidate_title": "ఒకే టంకశాలకు తరలించడం",
  "wallet.mint.moving": "తరలిస్తోంది…",
  "wallet.mint.move": "తరలించు",
  "wallet.mint.moved": "తరలించబడింది",
  "wallet.mint.moved_body":
    "Lightning రూటింగ్ రుసుములుగా {fees} {unit} పోగా, {amount} {unit} ఇప్పుడు {mint} వద్ద ఉంది.",
  "wallet.mint.nothing_moved": "ఏదీ తరలించబడలేదు",
  "wallet.mint.move_pending": "మార్గంలో ఉంది",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} నుండి బయలుదేరి {target} కు వెళ్తోంది. బదిలీ క్లెయిమ్ అయిన తర్వాత అది చేరుతుంది, దాని కోసం వాలెట్ మళ్లీ మళ్లీ ప్రయత్నిస్తూ ఉంటుంది.",
  "wallet.mint.destination": "· గమ్యం",
  "wallet.mint.will_move": "· తరలించబడుతుంది",
  "wallet.mint.issued_by": "జారీ చేసినది",
  "wallet.mint.test_badge": "పరీక్ష",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop వాలెట్ టాప్ అప్",
  "wallet.ln.invoice_failed": "ఇన్‌వాయిస్ సృష్టించడం సాధ్యం కాలేదు",
  "wallet.ln.price_failed": "ఈ ఇన్‌వాయిస్ ధరను లెక్కించడం సాధ్యం కాలేదు",
  "wallet.ln.paid": "చెల్లించబడింది",
  "wallet.ln.deposit_credited":
    "ఇన్‌వాయిస్ చెల్లించబడింది, {mint} ద్వారా {amount} {unit} జారీ చేయబడింది. ఈ బ్యాలెన్స్ నిర్ధారించబడింది: మీరు దీన్ని వెంటనే ఆఫ్‌లైన్‌లో ఖర్చు చేయవచ్చు.",
  "wallet.ln.withdrawn":
    "Lightning ద్వారా {amount} {unit} చెల్లించబడింది. టంకశాల రూటింగ్ రుసుముగా {fee} {unit} వసూలు చేసింది.",
  "wallet.ln.withdrawn_with_change":
    "Lightning ద్వారా {amount} {unit} చెల్లించబడింది. టంకశాల రూటింగ్ రుసుముగా {fee} {unit} వసూలు చేసింది, కేటాయింపు నుండి {change} {unit} ను మీ బ్యాలెన్స్‌కు తిరిగి ఇచ్చింది.",
  "wallet.ln.payment_failed": "చెల్లింపు విఫలమైంది",
  "wallet.ln.deposit_body":
    "టంకశాల మీకు ఒక ఇన్‌వాయిస్ ఇస్తుంది. ఏ Lightning వాలెట్ నుండైనా దాన్ని చెల్లించండి, ఆ sats మీరు ఆఫ్‌లైన్‌లో ఖర్చు చేయగల ecash గా తిరిగి వస్తాయి.",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} కోసం ఈ ఇన్‌వాయిస్ చెల్లించండి. వాలెట్ చెల్లింపు కోసం గమనిస్తోంది, మీ ecash ను ఆటోమేటిక్‌గా జారీ చేస్తుంది.",
  "wallet.ln.expired_body":
    "ఈ ఇన్‌వాయిస్ గడువు ముగిసింది. మీరు ఇప్పటికే చెల్లించి ఉంటే, బ్యాలెన్స్ ఆటోమేటిక్‌గా జమ అవుతుంది.",
  "wallet.ln.waiting_expires":
    "చెల్లింపు కోసం వేచి ఉంది · {countdown} లో గడువు ముగుస్తుంది",
  "wallet.ln.withdraw_body":
    "bolt11 ఇన్‌వాయిస్ పేస్ట్ చేయండి, టంకశాల దాన్ని మీ ecash నుండి చెల్లిస్తుంది. ముందుగా మీకు రూటింగ్ కేటాయింపు తెలియజేయబడుతుంది; రూటింగ్‌కు ఉపయోగించనిది మీ బ్యాలెన్స్‌కు తిరిగి వస్తుంది.",
  "wallet.ln.up_to": "గరిష్ఠంగా {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} చెల్లించు",
  "wallet.ln.deposit_title": "Lightning ద్వారా టాప్ అప్",
  "wallet.ln.amount_placeholder": "sats లో మొత్తం",
  "wallet.ln.requesting": "అభ్యర్థిస్తోంది…",
  "wallet.ln.get_invoice": "ఇన్‌వాయిస్ పొందు",
  "wallet.ln.copy_invoice": "ఇన్‌వాయిస్ కాపీ చేయి",
  "wallet.ln.open_wallet": "Lightning వాలెట్‌లో తెరువు",
  "wallet.ln.open_wallet_short": "వాలెట్‌లో తెరువు",
  "wallet.ln.waiting": "చెల్లింపు కోసం వేచి ఉంది…",
  "wallet.ln.new_invoice": "కొత్త ఇన్‌వాయిస్ సృష్టించు",
  "wallet.ln.new_invoice_short": "కొత్త ఇన్‌వాయిస్",
  "wallet.ln.withdraw_title": "Lightning కు ఉపసంహరణ",
  "wallet.ln.scan_invoice": "Lightning ఇన్‌వాయిస్ QR కోడ్ స్కాన్ చేయి",
  "wallet.ln.paid_from": "చెల్లింపు మూలం",
  "wallet.ln.invoice": "ఇన్‌వాయిస్",
  "wallet.ln.routing_reserve": "రూటింగ్ కేటాయింపు",
  "wallet.ln.reserved": "బ్యాలెన్స్ నుండి కేటాయించినది",
  "wallet.ln.paying": "చెల్లిస్తోంది…",
  "wallet.ln.get_quote": "కోట్ పొందు",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "బ్యాకప్ సెటప్ చేయడం సాధ్యం కాలేదు",
  "wallet.backup.on": "బ్యాకప్ ఆన్",
  "wallet.backup.on_body":
    "మీ బ్యాలెన్స్‌ను ఇప్పుడు ఆ 12 పదాల నుండి పునర్నిర్మించవచ్చు.\n\nఇతరులు మీకు ఇచ్చినది ఏదైనా, మీరు టంకశాల వద్ద రిఫ్రెష్ చేసే వరకు పదబంధంలో చేరదు. పునరుద్ధరణకు మీ టంకశాలల జాబితా అవసరం, కాబట్టి దాన్ని పదాల పక్కనే రాసి ఉంచండి.",
  "wallet.backup.no_phrase": "పదబంధం నిల్వ లేదు",
  "wallet.backup.no_phrase_body":
    "పరికర కీచైన్ నుండి పునరుద్ధరణ పదబంధాన్ని చదవడం సాధ్యం కాలేదు. పరికరాన్ని అన్‌లాక్ చేసి మళ్లీ ప్రయత్నించండి.",
  "wallet.backup.replace_title": "మీ ప్రస్తుత పదబంధాన్ని భర్తీ చేయాలా?",
  "wallet.backup.replace_body":
    "మీకు ఇప్పటికే ఒక పునరుద్ధరణ పదబంధం ఉంది. వేరొకదాన్ని పునరుద్ధరిస్తే అది దీని స్థానంలోకి వస్తుంది. పాత పదబంధంతో బ్యాకప్ అయిన నాణేలు ఈ పరికరంలో ఖర్చు చేయదగినవిగానే ఉంటాయి, కానీ వాటిని ఇక పునరుద్ధరించలేరు, కాబట్టి కొనసాగించే ముందు పాత పదాలు రాసి ఉంచారని నిర్ధారించుకోండి.",
  "wallet.backup.replace": "భర్తీ చేయి",
  "wallet.backup.replace_unseen_body":
    "ఈ వాలెట్‌కు ఇప్పటికే ఒక పునరుద్ధరణ పదబంధం ఉంది, సెటప్ సమయంలో మీ కోసం తయారైనది, మీ నాణేలు దాని కింద సృష్టించబడ్డాయి. వేరే పదబంధాన్ని పునరుద్ధరిస్తే అది శాశ్వతంగా భర్తీ అవుతుంది. నాణేలు ఈ పరికరంలో ఖర్చు చేయదగినవిగానే ఉంటాయి, ప్రతి టంకశాల తదుపరిసారి రిఫ్రెష్ అయినప్పుడు కొత్త పదబంధం కిందకు వెళ్తాయి.",
  "wallet.backup.invalid_phrase": "ఆ పదబంధం చెల్లదు",
  "wallet.backup.invalid_phrase_body":
    "పదబంధంలో అంతర్నిర్మిత చెక్‌సమ్ ఉంది, ఇది ఆ తనిఖీలో నెగ్గలేదు. తప్పుగా టైప్ చేసిన, తప్పిపోయిన లేదా స్థానం మారిన పదం ఉందేమో చూడండి.",
  "wallet.backup.not_bip39": "ఇవి BIP-39 పదాలు కావు: {words}. స్పెల్లింగ్ తనిఖీ చేయండి.",
  "wallet.backup.add_mint_first": "ముందుగా టంకశాలను జోడించండి",
  "wallet.backup.add_mint_first_body":
    "మీ కోసం ఏ నాణేలపై సంతకం చేసిందో టంకశాలను అడగడం ద్వారా పునరుద్ధరణ పనిచేస్తుంది, కాబట్టి ఏ టంకశాలను అడగాలో తెలియాలి. మీరు ఉపయోగిస్తున్న టంకశాలలను జోడించి, ఆ తర్వాత పునరుద్ధరించండి.",
  "wallet.backup.restore_failed": "పునరుద్ధరణ విఫలమైంది",
  "wallet.backup.phrase": "పునరుద్ధరణ పదబంధం",
  "wallet.backup.auth_prompt": "మీ పునరుద్ధరణ పదబంధాన్ని చూపడానికి ఇది మీరేనని నిర్ధారించండి",
  "wallet.backup.state_unconfirmed": "బ్యాకప్ ఆన్, కానీ నిర్ధారించలేదు",
  "wallet.backup.state_off": "బ్యాకప్ ఆఫ్",
  "wallet.backup.badge_on": "ఆన్",
  "wallet.backup.badge_unconfirmed": "నిర్ధారించలేదు",
  "wallet.backup.badge_off": "ఆఫ్",
  "wallet.backup.view": "పునరుద్ధరణ పదబంధం చూడు",
  "wallet.backup.setup": "పునరుద్ధరణ పదబంధం సెటప్ చేయి",
  "wallet.backup.view_short": "పదబంధం చూడు",
  "wallet.backup.setup_short": "సెటప్ చేయి",
  "wallet.backup.restore": "పునరుద్ధరణ పదబంధం నుండి వాలెట్ పునరుద్ధరించు",
  "wallet.backup.restore_short": "పునరుద్ధరించు",
  "wallet.backup.setup_title": "పునరుద్ధరణ పదబంధం సెటప్",
  "wallet.backup.on_body_short":
    "మీ 12 పదాలతో మీ బ్యాలెన్స్‌ను కొత్త పరికరంలో పునర్నిర్మించవచ్చు.",
  "wallet.backup.unconfirmed_body":
    "మీరు రాసుకున్న కాపీని ఎప్పుడూ నిర్ధారించలేదు. ప్రస్తుతం ఈ పదాలు ఈ ఫోన్‌లో మాత్రమే ఉన్నాయి, కానీ బ్యాకప్ తట్టుకోవాల్సింది ఈ ఫోన్ పోవడాన్నే. పదబంధాన్ని చూసి రాసుకోండి.",
  "wallet.backup.not_covered":
    "{amount} ఇంకా బ్యాకప్ కాలేదు. మీకు ఇచ్చిన నాణేలు వాటిని పంపినవారి రహస్యాలను కలిగి ఉంటాయి, కాబట్టి అవి మార్పిడి అయిన తర్వాతే మీ పదబంధం కిందకు వస్తాయి. వాటిని సురక్షితం చేయడానికి టంకశాలను రిఫ్రెష్ చేయండి.",
  "wallet.backup.off_body":
    "మీ ecash ఈ ఫోన్‌లో మాత్రమే ఉంది. ఫోన్ పోతే, మీతో సహా ఎవరూ ఆ డబ్బును తిరిగి పొందలేరు. పునరుద్ధరణ పదబంధం అంటే ఎక్కడైనా మీ బ్యాలెన్స్‌ను పునర్నిర్మించగల 12 పదాలు.",
  "wallet.backup.about_to_see": "మీరు 12 పదాలను చూడబోతున్నారు. అవే డబ్బు.",
  "wallet.backup.exact_order":
    "12 పదాలు, సరిగ్గా ఈ క్రమంలో. అవి ఎవరి వద్ద ఉన్నా, మీ బ్యాలెన్స్ వారి చేతిలో ఉన్నట్లే.",
  "wallet.backup.verify_body":
    "ఎవరూ రాసుకోని పదబంధం అసలు పదబంధం లేకపోవడం కంటే ఘోరం, ఎందుకంటే అది లేని రక్షణ వలలా కనిపిస్తుంది. నిర్ధారించడానికి రెండు పదాలు.",
  "wallet.backup.verify_mismatch": "అది సరిపోలలేదు. మీరు రాసుకున్న కాపీని తనిఖీ చేయండి.",
  "wallet.backup.restore_body":
    "12 పదాలు నమోదు చేయండి. Airhop మీ నాణేలను మళ్లీ ఉత్పన్నం చేసి, వాటిలో దేనిపై సంతకం చేసిందో ప్రతి టంకశాలను అడుగుతుంది, కాబట్టి టంకశాల ఉంచే రికార్డుల నుండి బ్యాలెన్స్ తిరిగి వస్తుంది.",
  "wallet.backup.warn_secret":
    "వాటిని చదివిన ఎవరైనా మీ బ్యాలెన్స్ తీసుకోవచ్చు. వాటిని స్క్రీన్‌షాట్ తీయకండి, ఈ ఫోన్‌లో నిల్వ చేయకండి.",
  "wallet.backup.warn_paper":
    "వాటిని కాగితంపై రాసి సురక్షితమైన చోట ఉంచండి. ఫోన్ పోతే Airhop వాటిని మీకు మళ్లీ చూపలేదు.",
  "wallet.backup.warn_scope":
    "అవి మీ ecash ను మాత్రమే పునర్నిర్మిస్తాయి. మీ గుర్తింపు, చాట్‌లు, పరిచయాలు వీటిలో ఉండవు.",
  "wallet.backup.warn_mints":
    "పునరుద్ధరణ సమయంలో ఏ నాణేలపై సంతకం చేసిందో టంకశాలను అడగాలి, కాబట్టి మీ టంకశాలల జాబితాను పదాల పక్కనే రాసి ఉంచండి.",
  "wallet.backup.preparing": "సిద్ధం చేస్తోంది…",
  "wallet.backup.show_phrase": "నా పదబంధం చూపు",
  "wallet.backup.your_phrase": "మీ పునరుద్ధరణ పదబంధం",
  "wallet.backup.write_down": "వీటిని రాసుకోండి",
  "wallet.backup.copy_phrase": "పునరుద్ధరణ పదబంధాన్ని క్లిప్‌బోర్డ్‌కు కాపీ చేయి",
  "wallet.backup.copy_clipboard": "క్లిప్‌బోర్డ్‌కు కాపీ చేయి",
  "wallet.backup.written_down": "నేను వాటిని రాసుకున్నాను",
  "wallet.backup.check_copy": "మీ కాపీని తనిఖీ చేయండి",
  "wallet.backup.confirm": "నిర్ధారించు",
  "wallet.backup.restore_title": "పదబంధం నుండి పునరుద్ధరణ",
  "wallet.backup.phrase_placeholder": "12 పదాలు, ఖాళీలతో వేరు చేసి",
  "wallet.backup.no_mints_yet":
    "ఇంకా టంకశాలలు జోడించలేదు. పునరుద్ధరణ ఒక నిర్దిష్ట టంకశాలను అడగాలి, కాబట్టి మీరు ఉపయోగిస్తున్నవాటిని ముందుగా జోడించండి.",
  "wallet.backup.scanning": "స్కాన్ చేస్తోంది…",
  "wallet.backup.restore_progress": "{mint} · కీసెట్ {total} లో {step}",
  "wallet.backup.will_scan":
    "స్కాన్ చేయబడేవి: {mints}. మీరు జోడించని టంకశాలను ఎప్పుడూ అడగదు, కాబట్టి దాని బ్యాలెన్స్ కనిపించదు.",
  "wallet.backup.word_n": "పదం {position}",
  "wallet.backup.unreachable_mints":
    "చేరుకోలేకపోయినవి: {mints}. అక్కడి బ్యాలెన్స్ ఏదైనా ఇంకా అక్కడే ఉంది. మెరుగైన కనెక్షన్ ఉన్నప్పుడు మళ్లీ ప్రయత్నించండి.",
  "wallet.backup.nothing_recovered": "స్కాన్ చేసిన టంకశాలల నుండి ఏదీ తిరిగి పొందబడలేదు.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "అందినట్లు గుర్తించాలా?",
  "wallet.delivered.body":
    "ఇది {amount} {unit} ను శాశ్వతంగా విడుదల చేస్తుంది. అది నిజంగా చేరకపోతే, మీరు దాన్ని తిరిగి తీసుకోలేరు.",
  "wallet.delivered.body_generic":
    "ఇది కేటాయించిన మొత్తాన్ని శాశ్వతంగా విడుదల చేస్తుంది. అది నిజంగా చేరకపోతే, మీరు దాన్ని తిరిగి తీసుకోలేరు.",
  "wallet.delivered.cancel": "ఇంకా లేదు",
  "wallet.delivered.confirm": "వారికి అందింది",
  "wallet.reclaim.title": "ఈ టోకెన్‌ను తిరిగి తీసుకోవాలా?",
  "wallet.reclaim.body":
    "{amount} {unit} మీ బ్యాలెన్స్‌లోకి తిరిగి వస్తుంది, టంకశాలను చేరుకోగలిగిన వెంటనే మీరు ఇచ్చిన టోకెన్ పనిచేయడం ఆగిపోతుంది. ఆ లోపు వారు దాన్ని రీడీమ్ చేస్తే, అది వారిదే అవుతుంది.",
  "wallet.reclaim.keep": "పెండింగ్‌లో ఉంచు",
  "wallet.reclaim.confirm": "తిరిగి తీసుకో",
  "wallet.reclaim.claimed_title": "వారు ఇప్పటికే క్లెయిమ్ చేశారు",
  "wallet.reclaim.claimed_body":
    "ఈ టోకెన్ ఇప్పటికే రీడీమ్ అయిందని టంకశాల చెబుతోంది, కాబట్టి {amount} {unit} వారికి చేరింది, మీ బ్యాలెన్స్‌కు ఏదీ తిరిగి రాలేదు.",
  "wallet.copied.token_body":
    "టోకెన్ మీ క్లిప్‌బోర్డ్‌లో ఉంది. మీరు అందినట్లు గుర్తించే వరకు ఇది ఇక్కడ కేటాయించబడి ఉంటుంది, కాబట్టి మొదటి ప్రయత్నం విఫలమైతే మళ్లీ పేస్ట్ చేయవచ్చు.",
  "wallet.copied.refused_token_body":
    "టోకెన్ మీ క్లిప్‌బోర్డ్‌లో ఉంది. ఈ వాలెట్ దీన్ని ఇక లెక్కించదు, కాబట్టి మీరు దాన్ని పంపినవారికి తిరిగి ఇవ్వవచ్చు.",
  "wallet.copied.phrase_body":
    "దీన్ని పాస్‌వర్డ్ మేనేజర్‌లో పేస్ట్ చేసి, ఆ తర్వాత మీ క్లిప్‌బోర్డ్‌ను క్లియర్ చేయండి. ఇతర యాప్‌లు క్లిప్‌బోర్డ్‌ను చదవగలవు, కొన్ని సెటప్‌లలో అది మీ ఇతర పరికరాలకు సింక్ అవుతుంది.",
  "wallet.refresh.failed": "రిఫ్రెష్ విఫలమైంది",
  "wallet.refresh.partly": "పాక్షికంగా రిఫ్రెష్ అయింది",
  "wallet.refresh.done": "రిఫ్రెష్ అయింది",
  "wallet.refresh.unreachable":
    "{mints} ను చేరుకోవడం సాధ్యం కాలేదు. మిగతావన్నీ తాజాగా ఉన్నాయి.",
  "wallet.refresh.swapped": "{amount} {unit} నిర్ధారించబడి కొత్త ecash తో మార్పిడి చేయబడింది.",
  "wallet.refresh.secured":
    "{amount} {unit} ఇప్పుడు మీ పునరుద్ధరణ పదబంధంతో బ్యాకప్ అయింది.",
  "wallet.refresh.refused":
    "{amount} {unit} ను టంకశాల తిరస్కరించింది, అది మీ బ్యాలెన్స్ నుండి తీసివేయబడింది. టోకెన్ కార్యకలాపంలో ఉంటుంది.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ఇంకా టంకశాల కోసం వేచి ఉంది, తర్వాత నిర్ధారించబడుతుంది.",
  "wallet.refresh.all_confirmed": "ఇక్కడ ఉన్నవన్నీ ఇప్పటికే టంకశాలతో నిర్ధారించబడ్డాయి.",
  "wallet.pending.reserved_desc":
    "తయారై కేటాయించబడింది, అందినట్లు నిర్ధారణ లేదు. నాణేలు రెండుసార్లు ఖర్చు కాకుండా మీ బ్యాలెన్స్ నుండి పక్కన ఉంచబడ్డాయి.",
  "wallet.pending.locked_desc":
    "ఇప్పటికే గ్రహీత కీకి లాక్ చేయబడింది, కాబట్టి వారు మాత్రమే దీన్ని ఖర్చు చేయగలరు. ఇది ఇంకా వారికి చేరలేదు, అంతే. పూర్తి చేయడానికి టోకెన్ షేర్ చేయండి.",
  "wallet.pending.show_qr": "ఈ టోకెన్‌ను QR కోడ్‌గా చూపు",
  "wallet.pending.copy_again": "టోకెన్ మళ్లీ కాపీ చేయి",
  "wallet.pending.share_again": "టోకెన్ మళ్లీ షేర్ చేయి",
  "wallet.pending.mark_delivered": "అందినట్లు గుర్తించు",
  "wallet.pending.delivered": "అందింది",
  "wallet.pending.reclaim_into": "ఈ టోకెన్‌ను మీ బ్యాలెన్స్‌లోకి తిరిగి తీసుకో",
  "wallet.activity.title": "కార్యకలాపం",
  "wallet.activity.none": "ఇంకా ఏమీ లేదు",
  "wallet.activity.none_hint":
    "ecash కు కొత్తా? ఇది ఎలా పనిచేస్తుందో చూడటానికి పైన ఉన్న {help} ను నొక్కండి.",
  "wallet.activity.show_fewer": "తక్కువ చెల్లింపులు చూపు",
  "wallet.activity.show_less": "తక్కువ చూపు",
  "wallet.activity.received_unconfirmed": "అందింది, నిర్ధారించలేదు",
  "wallet.activity.received": "అందింది",
  "wallet.activity.receive_failed": "స్వీకరణ విఫలమైంది",
  "wallet.activity.reclaimed": "తిరిగి తీసుకోబడింది",
  "wallet.activity.send_failed": "పంపడం విఫలమైంది",
  "wallet.activity.sent": "పంపబడింది",
  "wallet.activity.status_pending": "పెండింగ్",
  "wallet.activity.status_failed": "విఫలమైంది",
  "wallet.activity.status_reclaimed": "తిరిగి తీసుకోబడింది",
  "wallet.activity.status_expired": "గడువు ముగిసింది",
  "wallet.activity.ln_deposit": "Lightning టాప్ అప్",
  "wallet.activity.ln_withdrawal": "Lightning ఉపసంహరణ",
  "wallet.activity.nutzap_received": "Nutzap అందింది",
  "wallet.activity.nutzap_claiming": "Nutzap, క్లెయిమ్ అవుతోంది",
  "wallet.activity.spent_removed": "ఖర్చైన నాణేలు తీసివేయబడ్డాయి",
  "wallet.activity.refreshed": "టంకశాలతో తనిఖీ చేయబడింది",
  "wallet.activity.refreshing": "టంకశాలతో తనిఖీ అవుతోంది",
  "wallet.activity.copy_refused": "తిరస్కరించిన టోకెన్ కాపీ చేయి",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "మెష్ ఆఫ్‌లైన్",
  "wallet.mesh_offline_body":
    "మెష్ సేవ పనిచేయడం లేదు, కాబట్టి టోకెన్ అప్పగించే మార్గం లేదు. ఇది కార్యకలాపంలో కేటాయించబడి ఉంటుంది.",
  "wallet.xfer.route_mesh": "మెష్ ద్వారా నేరుగా వారి పరికరానికి అప్పగించబడింది.",
  "wallet.xfer.route_nostr":
    "వారు బ్లూటూత్ పరిధికి బయట ఉన్నారు, కాబట్టి ఇది ఇంటర్నెట్ ద్వారా వెళ్లింది.",
  "wallet.xfer.route_courier":
    "ప్రస్తుతం వారికి మార్గం లేదు. ఇది ఇతర పరికరాల ద్వారా తీసుకెళ్లబడి, వాటిలో ఒకటి వారిని చేరుకున్నప్పుడు అందజేయబడుతుంది.",
  "wallet.xfer.route_queued":
    "వారిని ఇంకా చేరుకోవడం సాధ్యం కాదు. ఇది క్యూలో ఉంది, వారు అందుబాటులోకి రాగానే పంపబడుతుంది.",
  "wallet.xfer.route_too_large_airhop":
    "ఇంటర్నెట్ ద్వారా లేదా కొరియర్‌తో వెళ్లడానికి ఇది చాలా పెద్దది. వారు తిరిగి పరిధిలోకి వచ్చినప్పుడు ఇది బ్లూటూత్ ద్వారా వెళ్తుంది, లేదా ఇప్పుడే చెల్లించడానికి కార్యకలాపం నుండి టోకెన్ షేర్ చేయండి.",
  "wallet.xfer.route_too_large":
    "వారికి ఏ మార్గానికైనా ఇది చాలా పెద్దది: ఈ పరిమాణంలోని టోకెన్ బ్లూటూత్ ద్వారా Airhop ఫోన్‌ను మాత్రమే చేరుతుంది. వారికి చెల్లించడానికి కార్యకలాపం నుండి దీన్ని షేర్ చేయండి.",
  "wallet.xfer.mesh_offline_body":
    "మెష్ సేవ పనిచేయడం లేదు, కాబట్టి టోకెన్ అప్పగించే మార్గం లేదు. ఏదీ తగ్గించబడలేదు.",
  "wallet.xfer.could_not_send": "పంపడం సాధ్యం కాలేదు",
  "wallet.xfer.inexact_body":
    "మీ నాణేలతో ఆఫ్‌లైన్‌లో సరిగ్గా {amount} {unit} కుదరదు. మీరు తయారు చేయగల అతి చిన్న టోకెన్ {spend} {unit}, అదనపు {extra} {unit} వారికి వెళ్తుంది, దాన్ని తిరిగి పొందే మార్గం లేదు.",
  "wallet.xfer.send_amount": "{amount} పంపు",
  "wallet.xfer.mesh_offline": "మెష్ ఆఫ్‌లైన్",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "వారి కీకి లాక్ చేయబడి Nostr లో ప్రచురించబడింది. వారు ఆన్‌లైన్‌లో ఉన్నా లేకపోయినా ఇది వారిదే.",
  "wallet.pay.rail_nutzap_dm":
    "వారి కీకి లాక్ చేయబడింది. రిలే దీన్ని తీసుకోలేదు, కాబట్టి ఇది సందేశంగా వారికి వెళ్లింది.",
  "wallet.pay.rail_nutzap_undelivered":
    "వారి కీకి లాక్ చేయబడింది, కానీ దీన్ని చేరవేయడానికి ఇంకా మార్గం దొరకలేదు. ఇది క్యూలో ఉంది, టోకెన్ కార్యకలాపంలో ఉంది.",
  "wallet.pay.final":
    "లాక్ చేసిన చెల్లింపులను తిరిగి తీసుకోలేరు: ఇప్పుడు వారి కీ మాత్రమే ఈ నాణేలను ఖర్చు చేయగలదు.",
  "wallet.pay.reclaimable":
    "అది చేరిందని మీరు నిర్ధారించే వరకు దీన్ని కార్యకలాపంలో తిరిగి తీసుకోవచ్చు.",
  "wallet.pay.why_no_relay": "రిలే కనెక్షన్ లేనందున ఈ విధంగా పంపబడింది.",
  "wallet.pay.why_no_shared_mint":
    "వారు అంగీకరించే ఏ టంకశాలలోనూ మీ వద్ద తగినంత లేనందున ఈ విధంగా పంపబడింది.",
  "wallet.pay.why_no_nutzap_info":
    "గ్రహీత nutzap సమాచారాన్ని (NIP-61 kind 10019) ప్రచురించనందున ఈ విధంగా పంపబడింది.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} {name} కు",
  "wallet.pay.thread_receipt": "మీరు {amount} {unit} పంపారు, వారి కీకి లాక్ చేయబడింది.",
  "wallet.pay.title": "ecash పంపడం",
  "wallet.pay.to": "{name} కు",
  "wallet.pay.amount": "sats లో మొత్తం",
  "wallet.pay.memo": "మెమో (ఐచ్ఛికం, పబ్లిక్)",
  "wallet.pay.send": "పంపు",
  "wallet.pay.sending": "పంపుతోంది…",
  "wallet.pay.action": "ecash పంపు",
  "wallet.pay.confirm_title": "{amount} {unit} ను {name} కు పంపాలా?",
  "wallet.pay.confirm_final": "ఇది వారి కీకి లాక్ చేయబడింది. పంపిన తర్వాత, దీన్ని తిరిగి తీసుకోలేరు.",
  "wallet.pay.confirm_reclaimable":
    "వారు క్లెయిమ్ చేసే వరకు మీరు కార్యకలాపం నుండి దీన్ని తిరిగి తీసుకోవచ్చు.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "కెమెరా యాక్సెస్",
  "wallet.scan.camera_purpose": "ecash QR కోడ్ స్కాన్ చేయడానికి",
  "wallet.scan.photo_label": "ఫోటో యాక్సెస్",
  "wallet.scan.photo_purpose": "చిత్రం నుండి ecash QR చదవడానికి",
  "wallet.scan.no_token": "ఆ చిత్రంలో ecash టోకెన్ కనుగొనబడలేదు.",
  "wallet.scan.no_invoice": "ఆ చిత్రంలో Lightning ఇన్‌వాయిస్ కనుగొనబడలేదు.",
  "wallet.scan.unreadable": "ఆ చిత్రాన్ని చదవడం సాధ్యం కాలేదు.",
  "wallet.scan.camera_failed":
    "కెమెరాను ప్రారంభించడం సాధ్యం కాలేదు. ఇతర కెమెరా యాప్‌లను మూసివేసి మళ్లీ ప్రయత్నించండి.",
  "wallet.scan.close": "స్కానర్ మూసివేయి",
  "wallet.scan.on_device": "ఇది ఈ పరికరంలోనే చదవబడుతుంది; ఏదీ ఎక్కడికీ పంపబడదు.",
  "wallet.scan.aim_token": "కెమెరాను ecash QR కోడ్ వైపు ఉంచండి.",
  "wallet.scan.aim_invoice": "కెమెరాను Lightning ఇన్‌వాయిస్ QR కోడ్ వైపు ఉంచండి.",
  "wallet.scan.title_token": "ecash స్కాన్",
  "wallet.scan.title_invoice": "ఇన్‌వాయిస్ స్కాన్",
  "wallet.scan.title_any": "QR కోడ్ స్కాన్",
  "wallet.scan.aim_any": "కెమెరాను టోకెన్, ఇన్‌వాయిస్ లేదా npub QR కోడ్ వైపు ఉంచండి.",
  "wallet.scan.no_any": "ఆ చిత్రంలో టోకెన్, ఇన్‌వాయిస్ లేదా npub కనుగొనబడలేదు.",
  "wallet.scan.not_usable": "ఆ QR కోడ్‌ను Airhop ఇక్కడ ఉపయోగించలేదు.",
  "wallet.scan.use_camera_a11y": "కెమెరాతో స్కాన్ చేయి",
  "wallet.scan.use_camera": "కెమెరా ఉపయోగించు",
  "wallet.scan.pick_image_a11y": "సేవ్ చేసిన చిత్రం నుండి QR కోడ్ చదువు",
  "wallet.scan.pick_image": "ఫోటోల నుండి ఎంచుకో",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu అంటే ఏమిటి?",
  "wallet.explain.intro":
    "Cashu అనేది బిట్‌కాయిన్ కోసం ecash. టోకెన్ అనేది దాన్ని కలిగి ఉన్నవారికి డబ్బు విలువ ఉన్న ఒక టెక్స్ట్, దానిపై టంకశాల అంధంగా సంతకం చేస్తుంది, కాబట్టి ఎవరు ఏమి ఖర్చు చేశారో టంకశాలకు తెలియదు. ఖాతాలు లేవు, లాగిన్‌లు లేవు. Airhop మీ డబ్బును ఎప్పుడూ ఉంచుకోదు: మీ నాణేలు ఈ ఫోన్‌లో ఉంటాయి, మీరు ఎంచుకునే టంకశాలలు వాటిని జారీ చేస్తాయి.",
  "wallet.explain.send": "పంపు",
  "wallet.explain.send_desc":
    "ఒక మొత్తాన్ని టోకెన్‌గా మారుస్తుంది, దాన్ని మీరు బ్లూటూత్ ద్వారా సమీపంలోని వ్యక్తికి అందించవచ్చు, లేదా టెక్స్ట్‌గా షేర్ చేయవచ్చు. ఇంటర్నెట్ లేకుండా పనిచేస్తుంది. అది చేరిందని మీరు నిర్ధారించే వరకు నాణేలు కేటాయించబడి ఉంటాయి.",
  "wallet.explain.receive": "స్వీకరించు",
  "wallet.explain.receive_desc":
    "టోకెన్ జోడించడానికి దాన్ని పేస్ట్ చేయండి. ఆన్‌లైన్‌లో అది వెంటనే టంకశాల వద్ద మార్పిడి అవుతుంది, దాంతో అది మీదేనని నిరూపించవచ్చు. ఆఫ్‌లైన్‌లో అది నిర్ధారణ లేకుండా నిల్వ చేయబడి, మీరు మళ్లీ ఆన్‌లైన్‌లోకి రాగానే టంకశాలతో ఆటోమేటిక్‌గా నిర్ధారించబడుతుంది.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Nostr గుర్తింపుకు చెల్లిస్తుంది. వారు NIP-61 nutzap సమాచారాన్ని ప్రచురిస్తే, ecash వారి కీకి లాక్ చేయబడుతుంది, కాబట్టి వారు మాత్రమే దాన్ని ఖర్చు చేయగలరు. లేకపోతే అది ఎన్‌క్రిప్ట్ చేయబడిన వ్యక్తిగత సందేశంగా వెళ్తుంది. ఇంటర్నెట్ అవసరం.",
  "wallet.explain.add_mint": "టంకశాల జోడించు",
  "wallet.explain.add_mint_desc":
    "మీ ecash ను జారీ చేసి రీడీమ్ చేసే టంకశాలను సేవ్ చేస్తుంది, దాని టోకెన్‌లను ఆఫ్‌లైన్‌లో ధృవీకరించగలిగేలా దాని పబ్లిక్ కీలను కాష్ చేస్తుంది. మీరు అక్కడ ఉంచే బ్యాలెన్స్ విషయంలో నమ్మగలిగే టంకశాలను ఎంచుకోండి.",
  "wallet.explain.phrase": "పునరుద్ధరణ పదబంధం",
  "wallet.explain.phrase_desc":
    "మీ నాణేలు వాలెట్ ప్రారంభంలో తయారుచేసే 12 పదాల నుండి ఉత్పన్నమవుతాయి, కాబట్టి ఏ నాణేలపై సంతకం చేశాయో మీ టంకశాలలను అడిగి కొత్త ఫోన్ బ్యాలెన్స్‌ను పునర్నిర్మించగలదు. మీరు వాటిని చూసి రాసుకునే వరకు, అవి ఈ ఫోన్‌లో మాత్రమే ఉంటాయి.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "వాలెట్ లాక్ అయింది",
  "wallet.err.mint_unreachable": "టంకశాల అందుబాటులో లేదు",
  "wallet.err.tor_blocked": "Tor ఆన్‌లో ఉన్నప్పుడు బ్లాక్ చేయబడింది",
  "wallet.err.insufficient": "బ్యాలెన్స్ సరిపోదు",
  "wallet.err.exact_amount": "ఆ ఖచ్చితమైన మొత్తాన్ని పంపలేరు",
  "wallet.err.no_mint": "టంకశాల లేదు",
  "wallet.err.mint_unsupported": "టంకశాలకు ఆ సౌకర్యం లేదు",
  "wallet.err.mint_refused": "టంకశాల తిరస్కరించింది",
  "wallet.err.unreadable": "చదవలేని టోకెన్",
  "wallet.err.rejected": "టోకెన్ తిరస్కరించబడింది",
  "wallet.err.already_spent": "ఇప్పటికే ఖర్చైంది",
  "wallet.err.change_pending": "చెల్లించబడింది, చిల్లర పెండింగ్",
  "wallet.svc.mint_unreachable": "టంకశాలను చేరుకోవడం సాధ్యం కాలేదు.",
  "wallet.svc.mint_http_error": "టంకశాల లోపంతో జవాబిచ్చింది (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS లో టంకశాల అభ్యర్థనలు Tor ద్వారా వెళ్లవు.",
  "wallet.svc.tor_ios_body":
    "iOS లో Tor కేవలం Nostr కు మాత్రమే వర్తిస్తుంది, కాబట్టి ఈ అభ్యర్థన సాధారణ ఇంటర్నెట్ ద్వారా టంకశాలను చేరి మీ IP ను ఈ ecash తో ముడిపెడుతుంది. సెట్టింగులలో {setting} ను ఆన్ చేయండి, లేదా ముందుగా Tor ను ఆఫ్ చేయండి. మెష్ ద్వారా ecash పంపడం, స్వీకరించడం ఇప్పటికీ పనిచేస్తాయి.",
  "wallet.svc.internet_off": "ఇంటర్నెట్ ఆఫ్‌లో ఉంది, కాబట్టి టంకశాలను చేరుకోవడం సాధ్యం కాదు.",
  "wallet.svc.internet_off_body":
    "సెట్టింగులలో {setting} ను ఆన్ చేయండి. సమీపంలో ecash పంపడం, స్వీకరించడం ఇప్పటికీ పనిచేస్తాయి.",
  "wallet.svc.keys_uncached": "ఈ టంకశాల కీలు ఈ పరికరంలో కాష్ చేయబడలేదు.",
  "wallet.svc.keys_uncached_body":
    "వాటిని పొందడానికి ఆన్‌లైన్‌లో ఉన్నప్పుడు ఒకసారి వాలెట్ తెరవండి.",
  "wallet.svc.phrase_invalid": "ఆ పునరుద్ధరణ పదబంధం చెల్లదు.",
  "wallet.svc.phrase_invalid_body":
    "తప్పుగా టైప్ చేసిన లేదా తప్పిపోయిన పదం ఉందేమో చూడండి. పదబంధంలో అంతర్నిర్మిత చెక్‌సమ్ ఉంది, కాబట్టి ఒక్క తప్పు పదం ఉన్నా మొత్తం పదబంధం చెల్లదు.",
  "wallet.svc.phrase_unreadable": "ఈ ఫోన్‌లో మీ పునరుద్ధరణ పదబంధాన్ని చదవడం సాధ్యం కాలేదు.",
  "wallet.svc.phrase_unreadable_body":
    "ఏదీ మార్చబడలేదు, కొత్త పదబంధం తయారు కాలేదు. ఫోన్ అన్‌లాక్ అయిన తర్వాత మళ్లీ ప్రయత్నించండి. ఈలోగా మీ ecash పనిచేస్తూనే ఉంటుంది.",
  "wallet.svc.need_mint": "ముందుగా కనీసం ఒక టంకశాలను జోడించండి.",
  "wallet.svc.need_mint_body":
    "మీ కోసం ఏ నాణేలపై సంతకం చేసిందో టంకశాలను అడగడం ద్వారా పునరుద్ధరణ పనిచేస్తుంది, కాబట్టి ఏ టంకశాలను అడగాలో తెలియాలి.",
  "wallet.svc.restored": "పునరుద్ధరణ పదబంధం నుండి పునరుద్ధరించబడింది",
  "wallet.svc.storage_locked": "వాలెట్ స్టోరేజ్ లాక్ చేయబడింది.",
  "wallet.svc.storage_locked_body":
    "Airhop మీ ecash ను ఎన్‌క్రిప్ట్ చేయబడిన ఫైల్‌లో ఉంచుతుంది, దాని కీ పరికర కీచైన్‌లో ఉంటుంది. పరికరాన్ని అన్‌లాక్ చేసి యాప్‌ను మళ్లీ తెరవండి.",
  "wallet.svc.bad_url": "అది చెల్లుబాటయ్యే URL కాదు.",
  "wallet.svc.needs_https": "టంకశాల URL https:// తో ప్రారంభం కావాలి.",
  "wallet.svc.refuse_http": "సాధారణ http ద్వారా టంకశాలను ఉపయోగించడం నిరాకరించబడింది.",
  "wallet.svc.refuse_http_body":
    "నెట్‌వర్క్ మార్గంలో ఉన్న ఎవరైనా మీ ecash ను చదవగలరు లేదా మార్చగలరు. https:// టంకశాలను ఉపయోగించండి.",
  "wallet.svc.mint_not_saved": "టంకశాలను సేవ్ చేయడం సాధ్యం కాలేదు.",
  "wallet.svc.unreadable_token": "అది చదవగలిగే Cashu టోకెన్ కాదు.",
  "wallet.svc.unreadable_token_body":
    "టోకెన్‌లు cashuA లేదా cashuB తో ప్రారంభమవుతాయి. కాపీ చేసినప్పుడు ఏదీ కత్తిరించబడలేదని తనిఖీ చేయండి.",
  "wallet.svc.keyset_unknown": "ఈ టోకెన్ దాని టంకశాల యొక్క కొత్త కీలను ఉపయోగిస్తుంది.",
  "wallet.svc.keyset_unknown_body":
    "వాటిని పొందడానికి ప్రస్తుతం టంకశాలను చేరుకోవడం సాధ్యం కాదు. ఏదీ పోలేదు: మీరు ఆన్‌లైన్‌లోకి వచ్చాక దీన్ని మళ్లీ స్వీకరించండి.",
  "wallet.svc.keyset_rotated": "టంకశాల ఇప్పుడే తన కీలను మార్చింది.",
  "wallet.svc.keyset_rotated_body":
    "ఏదీ కదలక ముందే అది అభ్యర్థనను తిరస్కరించింది, కాబట్టి మీ బ్యాలెన్స్ మారలేదు. ఒక నిమిషంలో మళ్లీ ప్రయత్నించండి.",
  "wallet.svc.wrong_mint": "ఈ టోకెన్‌పై అది పేర్కొన్న టంకశాల సంతకం చేయలేదు.",
  "wallet.svc.wrong_mint_body":
    "కనీసం ఒక నాణెం సంతకం టంకశాల కీలతో సరిపోలడం లేదు. ఏదీ జోడించబడలేదు.",
  "wallet.svc.unit_mismatch": "ఈ టోకెన్ నాణేలు అది పేర్కొన్న కరెన్సీలో లేవు.",
  "wallet.svc.unit_mismatch_body":
    "దీనికి {label} అని లేబుల్ ఉంది, కానీ దీని నాణేలలో కొన్ని {actual} లో జారీ చేయబడ్డాయి. పంపినవారిని కొత్త టోకెన్ అడగండి. ఏదీ జోడించబడలేదు.",
  "wallet.svc.locked_other": "ఈ నాణేలు వేరొకరి వాలెట్‌కు లాక్ చేయబడ్డాయి.",
  "wallet.svc.locked_other_body":
    "అవి ఎవరికి లాక్ చేయబడ్డాయో ఆ వ్యక్తి మాత్రమే వాటిని క్లెయిమ్ చేయగలరు. ఏదీ జోడించబడలేదు.",
  "wallet.svc.coins_refused":
    "టంకశాల ఈ నాణేలను తిరస్కరించింది, కాబట్టి అవి ఇక లెక్కలోకి రావు. మీరు తిరిగి పంపాలనుకుంటే టోకెన్ ఇక్కడ ఉంచబడింది.",
  "wallet.svc.coins_unredeemable":
    "ఈ నాణేలను ఈ టంకశాల వద్ద రీడీమ్ చేయలేరు, కాబట్టి అవి ఇక లెక్కలోకి రావు. మీరు తిరిగి పంపాలనుకుంటే టోకెన్ ఇక్కడ ఉంచబడింది.",
  "wallet.svc.reclaim_refused":
    "ఈ పంపకంలోని నాణేలను టంకశాల తిరిగి తీసుకోలేదు, కాబట్టి అవి ఇక లెక్కలోకి రావు. కాపీ చేయడానికి వాటి టోకెన్ ఇక్కడ ఉంచబడింది.",
  "wallet.svc.locked_ours_offline": "ఈ చెల్లింపు మీ వాలెట్‌కు లాక్ చేయబడింది.",
  "wallet.svc.locked_ours_offline_body":
    "మీరు ఆన్‌లైన్‌లోకి వచ్చాక దీన్ని క్లెయిమ్ చేయండి. ఈలోగా మరెవరూ దీన్ని తీసుకోలేరు.",
  "wallet.svc.offline_cap":
    "ఆఫ్‌లైన్‌లో, నిర్ధారించని ecash ఒక్కో టంకశాలకు {limit} వరకు మాత్రమే.",
  "wallet.svc.offline_unchecked": "ఈ ecash ను ఆఫ్‌లైన్‌లో తనిఖీ చేయలేరు.",
  "wallet.svc.claim_online_body":
    "మీరు ఆన్‌లైన్‌లోకి వచ్చాక, టంకశాల నిర్ధారించగలిగినప్పుడు దీన్ని క్లెయిమ్ చేయండి.",
  "wallet.svc.already_spent": "ఈ ecash ఇప్పటికే ఖర్చైంది.",
  "wallet.svc.already_spent_body":
    "ఈ టోకెన్ పంపినవారు దాన్ని ముందే రీడీమ్ చేశారు, లేదా అదే టోకెన్‌ను మరొకరికి పంపారు.",
  "wallet.svc.amount_positive": "సున్నా కంటే ఎక్కువ మొత్తాన్ని నమోదు చేయండి.",
  "wallet.svc.coins_raced": "ఆ నాణేలను ఇప్పుడే మరో చెల్లింపు ఉపయోగించింది.",
  "wallet.svc.coins_raced_body":
    "ఏదీ తగ్గించబడలేదు. మళ్లీ ప్రయత్నించండి, వాలెట్ వేరే నాణేలను ఎంచుకుంటుంది.",
  "wallet.svc.no_ecash": "ఇంకా ecash లేదు.",
  "wallet.svc.no_ecash_body":
    "టంకశాలను జోడించి Lightning ద్వారా టాప్ అప్ చేయండి, లేదా ఎవరి నుండైనా టోకెన్ స్వీకరించండి.",
  "wallet.svc.split_across_mints": "మీ బ్యాలెన్స్ అనేక టంకశాలల్లో విభజించబడి ఉంది.",
  "wallet.svc.mint_says_spent": "ఈ ecash ఇప్పటికే ఖర్చైందని టంకశాల తెలిపింది.",
  "wallet.svc.issue_against_invoice": "Lightning ఇన్‌వాయిస్ చెల్లింపుపై ecash జారీ చేసే",
  "wallet.svc.pay_invoice": "Lightning ఇన్‌వాయిస్ చెల్లించే",
  "wallet.svc.unknown_deposit": "తెలియని టాప్ అప్.",
  "wallet.svc.invoice_expired_before": "ఇన్‌వాయిస్ చెల్లించక ముందే దాని గడువు ముగిసింది.",
  "wallet.svc.invoice_expired": "ఆ ఇన్‌వాయిస్ గడువు ముగిసింది.",
  "wallet.svc.invoice_unpaid": "ఇన్‌వాయిస్ ఇంకా చెల్లించబడలేదు.",
  "wallet.svc.payment_unknown_after":
    "{reason} చెల్లింపు స్థితి తెలియదు; తదుపరి రిఫ్రెష్‌లో మళ్లీ తనిఖీ చేయబడుతుంది.",
  "wallet.svc.melt_change_pending": "మీ ఇన్‌వాయిస్ చెల్లించబడింది.",
  "wallet.svc.melt_change_pending_body":
    "ఉపయోగించని రూటింగ్ రుసుమును టంకశాల ఇంకా తిరిగి ఇవ్వలేదు. తదుపరి రిఫ్రెష్‌లో అది ఆటోమేటిక్‌గా క్లెయిమ్ చేయబడుతుంది, ఈలోగా ఏదీ పోదు.",
  "wallet.svc.mint_did_not_pay": "టంకశాల ఈ ఇన్‌వాయిస్‌ను చెల్లించలేదు. మీ బ్యాలెన్స్ మారలేదు.",
  "wallet.svc.not_an_invoice": "అది Lightning ఇన్‌వాయిస్ కాదు.",
  "wallet.svc.not_an_invoice_body": "lnbc తో ప్రారంభమయ్యే bolt11 ఇన్‌వాయిస్ పేస్ట్ చేయండి.",
  "wallet.svc.insufficient_for_invoice": "ఈ ఇన్‌వాయిస్‌కు బ్యాలెన్స్ సరిపోదు.",
  "wallet.svc.coins_raced_invoice_body":
    "ఏదీ తగ్గించబడలేదు, ఇన్‌వాయిస్ చెల్లించబడలేదు. మళ్లీ ప్రయత్నించండి.",
  "wallet.svc.same_mint": "వేరే గమ్య టంకశాలను ఎంచుకోండి.",
  "wallet.svc.same_mint_body": "మూలం, గమ్యం ఒకే టంకశాల, కాబట్టి తరలించడానికి ఏమీ లేదు.",
  "wallet.svc.quote_failed_retried": "కోట్ విఫలమైంది, ఏకీకరణ మళ్లీ ప్రయత్నించబడింది",
  "wallet.svc.amount_unfit_retried": "మొత్తం సరిపోలేదు, ఏకీకరణ మళ్లీ ప్రయత్నించబడింది",
  "wallet.svc.cannot_size": "ఈ బదిలీ మొత్తాన్ని నిర్ణయించడం సాధ్యం కాలేదు.",
  "wallet.svc.insufficient_at_mint": "{mint} వద్ద బ్యాలెన్స్ సరిపోదు.",
  "wallet.svc.inexact_title": "మీ నాణేలతో ఆఫ్‌లైన్‌లో సరిగ్గా {amount} {unit} కుదరదు.",
  "wallet.svc.inexact_detail":
    "మీరు పంపగల అతి చిన్న టోకెన్ {spend} {unit}. ఆఫ్‌లైన్‌లో చిల్లర ఉండదు, కాబట్టి అదనపు {extra} {unit} గ్రహీతకు వెళ్తుంది.",
  "wallet.svc.spend_changed":
    "ఈ పంపకానికి ఇప్పుడు {spend} {unit} పడుతుంది, మీరు అంగీకరించిన దానికంటే ఎక్కువ.",
  "wallet.svc.spend_changed_body":
    "మీరు నిర్ణయిస్తున్నప్పుడు మీ నాణేలు మారాయి. ఏదీ పంపబడలేదు. కొత్త మొత్తాన్ని చూడటానికి మళ్లీ ప్రయత్నించండి.",
  "wallet.svc.no_single_mint":
    "ఏ ఒక్క టంకశాల వద్దా {amount} {unit} లేదు. వేర్వేరు టంకశాలల ecash ను ఒకే టోకెన్‌గా కలపలేరు: ముందుగా ఒకే టంకశాలలో ఏకీకరించండి, లేదా వేర్వేరు మొత్తాలుగా పంపండి.",
  "wallet.svc.have_tried_send":
    "మీ వద్ద {total} {unit} ఉంది, మీరు {amount} పంపడానికి ప్రయత్నించారు.",
  "wallet.svc.invoice_needs":
    "రూటింగ్ కేటాయింపుతో కలిపి ఈ ఇన్‌వాయిస్‌కు {total} {unit} అవసరం, మీ వద్ద {balance} ఉంది.",
  "wallet.svc.nothing_to_move": "{mint} వద్ద తరలించడానికి {unit} లేదు.",
  "wallet.svc.consolidate_memo": "{mint} నుండి ఏకీకరణ",
  "wallet.svc.cannot_size_detail":
    "Lightning రూటింగ్ రుసుముల తర్వాత, {from} నుండి {to} కు ఉపయోగపడే మొత్తాన్ని తరలించడం సాధ్యం కాదు. బదులుగా ఒక నిర్దిష్టమైన చిన్న మొత్తాన్ని తరలించి చూడండి.",
  "wallet.svc.mint_cannot": "{mint} కి {action} సామర్థ్యం లేదు.",
  "wallet.svc.no_nut": "టంకశాల NUT-{nut} కు మద్దతు ప్రకటించలేదు.",
  "wallet.svc.unknown_mint": "ఆ చెల్లింపు మీరు ఉపయోగించని టంకశాలను పేర్కొంటోంది.",
  "wallet.svc.unknown_mint_body":
    "మీరు నమ్మితే ముందుగా ఆ టంకశాలను మీరే జోడించండి; మీరు ఎంచుకోని టంకశాల నుండి ఏదీ రీడీమ్ చేయబడదు.",
  "wallet.svc.locked_undelivered":
    "వారి కీకి లాక్ చేయబడింది కానీ ఇంకా అందజేయబడలేదు. పూర్తి చేయడానికి ఈ లావాదేవీ నుండి టోకెన్ షేర్ చేయండి.",
  "wallet.svc.swap_lost":
    "టంకశాల ఈ మార్పిడిని ఎప్పుడూ పూర్తి చేయలేదు, కాబట్టి దానికి బదులుగా ఏదీ జారీ కాలేదు.",
  "wallet.svc.mint_lost":
    "టంకశాల ఈ టాప్ అప్‌ను జారీ చేసింది, కానీ దాని నాణేలను పునర్నిర్మించడం సాధ్యం కాలేదు. మీ పునరుద్ధరణ పదబంధం నుండి పునరుద్ధరిస్తే అవి తిరిగి వస్తాయి.",
  "wallet.svc.swap_unreadable": "ఈ మార్పిడి, ఈ వెర్షన్ మళ్లీ అమలు చేయలేని రూపంలో సేవ్ చేయబడింది.",
  "wallet.svc.lock_in_doubt": "ఈ చెల్లింపు జరిగిందో లేదో తెలియదు.",
  "wallet.svc.lock_in_doubt_body":
    "ఇంకేమీ పంపబడలేదు. టంకశాల ఫలితాన్ని నిర్ధారించే వరకు నాణేలు నిలిపి ఉంచబడతాయి. అది జరిగి ఉంటే, మీరు అందజేయడానికి లాక్ చేసిన టోకెన్ కార్యకలాపంలో కనిపిస్తుంది. లేకపోతే, నాణేలు తిరిగి వస్తాయి.",
  "wallet.svc.send_spent_by_swap":
    "ఈ టోకెన్ క్లెయిమ్ అయ్యే ముందే ఈ నాణేలు మార్పిడి ద్వారా మీ వాలెట్‌లోకి తిరిగి వచ్చాయి, కాబట్టి దీన్ని ఇక క్లెయిమ్ చేయలేరు. ఆ విలువ మీ బ్యాలెన్స్‌లో ఉంది.",
  "wallet.svc.payment_in_doubt_body":
    "టంకశాల ఫలితాన్ని నిర్ధారించే వరకు నాణేలు నిలిపి ఉంచబడతాయి, ఇది తదుపరి రిఫ్రెష్‌లో మళ్లీ తనిఖీ చేయబడుతుంది. అప్పటి వరకు ఈ ఇన్‌వాయిస్‌ను మళ్లీ చెల్లించకండి.",
  "wallet.svc.mint_removed": "మీరు ఈ టంకశాలను తీసివేశారు, కాబట్టి ఇది ఇక ట్రాక్ చేయబడదు.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR ద్వారా ధృవీకరించబడింది",
  "contacts.qr.keys_unverified": "కీలు అందాయి, ధృవీకరించబడలేదు",
  "contacts.qr.not_verified": "ఇంకా ధృవీకరించబడలేదు",
  "contacts.qr.message": "సందేశం",
  "contacts.qr.add": "పరిచయాన్ని జోడించు",
  "contacts.qr.scan_title": "QR కోడ్ స్కాన్",
  "contacts.qr.aim": "మీ కెమెరాను వారి QR కోడ్ వైపు ఉంచండి",
  "contacts.qr.add_desc": "మెష్‌లో సమీపంలో లేని వ్యక్తిని చేరుకోండి.",
  "contacts.qr.peer_id_hint":
    "మెష్ ID 16 అక్షరాలు ఉంటుంది. పరిచయ కోడ్ airhop: తో ప్రారంభమవుతుంది.",
  "contacts.qr.or_scan": "లేదా వారి QR స్కాన్ చేయండి",
  "contacts.qr.trust_note":
    "మీ కెమెరాతో మీరు స్కాన్ చేసే QR మాత్రమే వారి కీని ధృవీకరిస్తుంది. పేస్ట్ చేసిన కోడ్‌లో వారి కీలు ఉంటాయి, కానీ అది వారి నుండే వచ్చిందని రుజువు ఉండదు.",
  "contacts.qr.peer_id": "మెష్ ID లేదా పరిచయ కోడ్",
  "contacts.qr.peer_id_placeholder": "ID లేదా పరిచయ కోడ్ పేస్ట్ చేయండి",
  "contacts.qr.scan_camera_a11y": "కెమెరాతో QR కోడ్ స్కాన్ చేయి",
  "contacts.qr.scan_camera_desc": "మీ కెమెరా ఉపయోగించండి",
  "contacts.qr.upload_a11y": "గ్యాలరీ నుండి QR చిత్రం అప్‌లోడ్ చేయి",
  "contacts.qr.upload": "గ్యాలరీ నుండి అప్‌లోడ్ చేయి",
  "contacts.qr.upload_desc": "సేవ్ చేసిన QR చిత్రాన్ని ఎంచుకోండి",
  "contacts.qr.scan_a11y": "QR కోడ్ స్కాన్ చేసి పరిచయాన్ని జోడించు",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16 అక్షరాల మెష్ ID, airhop://peer/… లింక్, లేదా పరిచయ కోడ్ పేస్ట్ చేయండి.",
  "contacts.scan.camera_label": "కెమెరా యాక్సెస్",
  "contacts.scan.camera_purpose": "పరిచయం యొక్క QR కోడ్ స్కాన్ చేయడానికి",
  "contacts.scan.camera_needed":
    "స్కాన్ చేయడానికి కెమెరా యాక్సెస్ అవసరం. మీరు ఇప్పటికీ మెష్ ID ద్వారా జోడించవచ్చు.",
  "contacts.scan.camera_failed":
    "కెమెరాను ప్రారంభించడం సాధ్యం కాలేదు. ఇతర కెమెరా యాప్‌లను మూసివేసి మళ్లీ ప్రయత్నించండి.",
  "contacts.scan.photo_label": "ఫోటో యాక్సెస్",
  "contacts.scan.photo_purpose": "మీరు సేవ్ చేసిన QR కోడ్ స్కాన్ చేయడానికి",
  "contacts.scan.photo_needed":
    "చిత్రాన్ని ఎంచుకోవడానికి ఫోటో యాక్సెస్ అవసరం. మీరు ఇప్పటికీ మెష్ ID ద్వారా జోడించవచ్చు.",
  "contacts.scan.no_qr": "ఆ చిత్రంలో Airhop QR కోడ్ కనుగొనబడలేదు.",
  "contacts.scan.unreadable": "ఆ చిత్రం నుండి QR కోడ్ చదవడం సాధ్యం కాలేదు.",
  "contacts.scan.bitchat_expired":
    "ఆ bitchat కోడ్ గడువు ముగిసింది. వారి QR ను మళ్లీ తెరవమని వారిని అడగండి.",
  "contacts.scan.tampered":
    "ఈ QR కోడ్ చెల్లదు: దాని కీలు సరిపోలడం లేదు. దీన్ని ఎవరో తారుమారు చేసి ఉండవచ్చు.",
  "contacts.scan.key_conflict":
    "వారికి సంబంధించి మీ వద్ద ఇప్పటికే వేరే కీ ఉంది, కాబట్టి ఏదీ మారలేదు. దాన్ని భర్తీ చేయడానికి ముఖాముఖి కలిసి వారి కోడ్ స్కాన్ చేయండి.",
  "contacts.scan.already_added": "ఇప్పటికే మీ పరిచయాలలో ఉన్నారు",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "కెమెరా యాక్సెస్ కోసం వేచి ఉంది…",
  "contacts.verify.camera_off": "కెమెరా ఆఫ్‌లో ఉంది",
  "contacts.verify.open_settings": "సెట్టింగులు తెరువు",
  "contacts.verify.verified": "ధృవీకరించబడింది",
  "contacts.verify.different": "వేరే పరిచయం",
  "contacts.verify.scan_again": "మళ్లీ స్కాన్ చేయి",
  "contacts.verify.failed": "ధృవీకరించడం సాధ్యం కాలేదు",
  "contacts.verify.done": "పూర్తయింది",
  "contacts.verify.title": "{name} ధృవీకరణ",
  "contacts.verify.aim": "మీ కెమెరాను వారి QR కోడ్ వైపు ఉంచండి",
  "contacts.verify.camera_off_body":
    "QR ద్వారా ధృవీకరించడానికి సెట్టింగులలో కెమెరా యాక్సెస్ ఆన్ చేయండి.",
  "contacts.verify.match_body": "{name} యొక్క కీ సరిపోలింది. మీరు ఈ పరిచయాన్ని నమ్మవచ్చు.",
  "contacts.verify.different_body":
    "ఈ QR వేరొకరిది. వారి సొంత కోడ్ చూపమని {name} ను అడగండి.",
  "contacts.verify.tampered_body":
    "ఈ QR తారుమారు చేయబడినట్లు కనిపిస్తోంది: దాని కీలు సరిపోలడం లేదు.",
  "contacts.verify.choose_title": "మీరు ఎలా తనిఖీ చేయాలనుకుంటున్నారు?",
  "contacts.verify.choose_body":
    "ఈ ఫోన్‌లోని కీలు నిజంగా {name} కు చెందినవేనని రెండు పద్ధతులూ నిర్ధారిస్తాయి.",
  "contacts.verify.method_scan": "వారి కోడ్ స్కాన్ చేయి",
  "contacts.verify.method_scan_sub": "వారు మీతో ఇక్కడే ఉన్నారు",
  "contacts.verify.method_compare": "కోడ్ పోల్చు",
  "contacts.verify.method_compare_sub": "కాల్‌లో ఒకరికొకరు చదివి వినిపించండి",
  "contacts.verify.no_keys":
    "ఈ పరిచయానికి ఇంకా కీలు లేవు. వారికి సందేశం పంపండి, లేదా కలిసినప్పుడు వారి కోడ్ స్కాన్ చేయండి.",
  "contacts.verify.compare_title": "వీటిని ఒకరికొకరు చదివి వినిపించండి",
  "contacts.verify.compare_body":
    "మీ కోడ్‌ను {name} కు చదివి వినిపించండి, వారు తమ ఫోన్‌లో దాన్ని తనిఖీ చేస్తారు. తర్వాత వారు చదివిన కోడ్‌ను ఇక్కడ ఉన్న వారి కోడ్‌తో పోల్చండి. మీలో ప్రతి ఒక్కరూ తమ సొంత ఫోన్‌లో మరొకరిని ధృవీకరించినట్లు గుర్తిస్తారు. bitchat అలాంటి పదాలను చూపదు, కాబట్టి బదులుగా వారి కోడ్ స్కాన్ చేయండి.",
  "contacts.verify.your_code": "మీ కోడ్",
  "contacts.verify.their_code": "వారి కోడ్",
  "contacts.verify.codes_match": "వారి కోడ్ సరిపోలింది",
  "contacts.verify.codes_differ": "వారి కోడ్ సరిపోలలేదు",
  "contacts.verify.codes_differ_body":
    "ఈ ఫోన్‌లోని కీలు {name} కు చెందినవి కాకపోవచ్చు. ఈ చాట్‌ను నమ్మే ముందు ముఖాముఖి కలిసి వారి కోడ్ స్కాన్ చేయండి.",
  "contacts.verify.compared_body":
    "{name} చదివిన కోడ్ సరిపోలింది, కాబట్టి వారు ఈ ఫోన్‌లో ధృవీకరించబడ్డారు. వారు తమ ఫోన్‌లో మిమ్మల్ని ధృవీకరించినట్లు గుర్తిస్తారు.",

  // ---- Settings: shared chrome ----
  "settings.back": "వెనుకకు వెళ్లు",
  "settings.opens_externally": "{label}, యాప్ బయట తెరుచుకుంటుంది",
  "settings.share_peer_id": "మీ మెష్ ID షేర్ చేయి",
  "settings.share_id_short": "ID షేర్ చేయి",
  "settings.share_app": "Airhop యాప్ షేర్ చేయి",
  "settings.share_app_short": "యాప్ షేర్ చేయి",
  "settings.share_app_dialog": "Airhop పొందండి",
  "settings.share_app_unsupported": "ఈ ఇన్‌స్టాలేషన్ షేర్ చేయలేరు",
  "settings.share_app_unsupported_body":
    "Airhop యొక్క ఈ కాపీ అనేక భాగాలుగా ఇన్‌స్టాల్ చేయబడింది, కాబట్టి ఒకే ఫైల్‌గా షేర్ చేయలేరు. బదులుగా GitHub Releases నుండి ఒకే ఫైల్ వెర్షన్ డౌన్‌లోడ్ చేయండి.",
  "settings.peer_id_sheet.title": "మీ మెష్ ID",
  "settings.peer_id_sheet.copy": "మెష్ ID కాపీ చేయి",
  "settings.peer_id_sheet.note":
    "మీరిద్దరూ బ్లూటూత్ పరిధిలో ఉన్నప్పుడు మాత్రమే ఇది పనిచేస్తుంది. ఎవరైనా ఎక్కడి నుండైనా మీకు సందేశం పంపాలంటే, బదులుగా మీ QR కోడ్ షేర్ చేయండి.",

  // ---- Settings: search ----
  "settings.search.placeholder": "సెట్టింగులలో వెతకండి…",
  "settings.search.a11y": "సెట్టింగులలో వెతుకు",
  "settings.search.close": "శోధన మూసివేయి",
  "settings.search.clear": "శోధన క్లియర్ చేయి",
  "settings.search.hint": "ఏ సెట్టింగునైనా పేరుతో కనుగొనండి, అది ఎక్కడ ఉన్నా.",
  "settings.search.no_results": "“{query}” కు సరిపోలే సెట్టింగులు లేవు",

  // ---- Settings: hub rows ----
  "settings.section.general": "సాధారణం",
  "settings.section.general_desc": "ఐచ్ఛిక ఫీచర్‌లు, పంపడం ఆపు, మీడియా, రీసెట్",
  "settings.section.privacy": "గోప్యత & భద్రత",
  "settings.section.privacy_desc": "యాప్ లాక్, నోటిఫికేషన్‌లు, బ్లాక్ చేసిన వ్యక్తులు",
  "settings.section.network": "నెట్‌వర్క్ & రిలేలు",
  "settings.section.network_desc":
    "ఇంటర్నెట్ ప్రత్యామ్నాయం, Nostr రిలేలు, bitchat అనుకూలత",
  "settings.section.storage": "స్టోరేజ్ & డేటా",
  "settings.section.storage_desc": "వినియోగం, కాష్",
  "settings.section.permissions": "అనుమతులు",
  "settings.section.permissions_desc": "బ్లూటూత్, లొకేషన్, నోటిఫికేషన్‌లు, కెమెరా, మైక్",
  "settings.section.diagnostics": "డయాగ్నస్టిక్స్",
  "settings.section.diagnostics_desc": "కనెక్షన్ స్థితి, సమీప పరికరాలు",
  "settings.section.appearance": "రూపం",
  "settings.section.appearance_desc": "థీమ్, భాష",
  "settings.section.help": "సహాయం & అభిప్రాయం",
  "settings.section.help_desc": "మమ్మల్ని సంప్రదించండి, బగ్ నివేదించండి, లేదా FAQ చదవండి",
  "settings.section.support": "మద్దతు",
  "settings.section.support_desc": "అభివృద్ధి కొనసాగేలా సహాయం చేయండి",
  "settings.section.about": "యాప్ గురించి",
  "settings.section.about_desc": "వెర్షన్, మార్పుల జాబితా, సోర్స్",

  // ---- Settings: group headings ----
  "settings.group.messages": "సందేశాలు",
  "settings.group.media": "మీడియా",
  "settings.group.reset": "రీసెట్",
  "settings.group.always_on": "ఎల్లప్పుడూ ఆన్",
  "settings.group.lock": "యాప్ లాక్",
  "settings.group.notifications": "నోటిఫికేషన్‌లు",
  "settings.group.blocked": "బ్లాక్ చేసినవి",
  "settings.group.internet": "ఇంటర్నెట్",
  "settings.group.local": "స్థానికం",
  "settings.group.transports": "కనెక్షన్ మార్గాలు",
  "settings.group.nearby": "సమీపంలో",
  "settings.group.sync": "సింక్",
  "settings.group.theme": "థీమ్",
  "settings.group.language": "భాష",

  // ---- Settings: general ----
  "settings.general.undo": "పంపడం ఆపు",
  "settings.general.undo_a11y": "పంపడం ఆపు: {value}",
  "settings.general.quality_a11y": "అప్‌లోడ్ నాణ్యతను {value} కు సెట్ చేయి",
  "settings.general.undo_desc":
    "పంపిన సందేశాన్ని కొద్దిసేపు ఆపి ఉంచుతుంది, అది వెళ్లే ముందే మీరు వెనక్కి తీసుకోవచ్చు",
  "settings.general.undo_off_desc": "వెంటనే పంపుతుంది, ఆపే అవకాశం లేదు",
  "settings.general.undo_2": "2 సెకన్లు",
  "settings.general.undo_2_desc": "వెనక్కి తీసుకోవడానికి చిన్న అవకాశం",
  "settings.general.undo_10": "10 సెకన్లు",
  "settings.general.undo_10_desc": "అత్యంత ఎక్కువ సమయం",
  "settings.general.quality": "అప్‌లోడ్ నాణ్యత",
  "settings.general.quality_desc":
    "మీ కెమెరా లేదా లైబ్రరీ నుండి పంపే ఫోటోలకు వర్తిస్తుంది. ఏదేమైనా ప్రతి ఫోటో మెష్‌కు సరిపోయేలా మార్చబడుతుంది.",
  "settings.general.quality_low": "తక్కువ",
  "settings.general.quality_low_desc": "అతి చిన్న ఫోటోలు, అతి వేగంగా పంపవచ్చు",
  "settings.general.quality_medium": "మధ్యస్థం",
  "settings.general.quality_medium_desc": "వివరాలు, వేగం సమతుల్యంగా",
  "settings.general.quality_high": "ఎక్కువ",
  "settings.general.quality_high_desc": "అత్యధిక వివరాలు ఉంచుతుంది",
  "settings.general.show_media": "మీడియా ఆటోమేటిక్‌గా చూపు",
  "settings.general.show_media_desc":
    "ఫోటోలు, వీడియోలు చాట్‌లో కనిపిస్తాయి, లేదా ఒక ట్యాప్ వెనుక ఉంటాయి",
  "settings.general.spam_filter": "స్పామ్ ఫిల్టర్",
  "settings.general.spam_filter_desc":
    "చాలా వేగంగా పోస్ట్ చేసే, మళ్లీ మళ్లీ ఒకే మాట పంపే లేదా లింక్‌లతో ముంచెత్తే వారి పబ్లిక్ సందేశాలను దాచుతుంది. ప్రైవేట్ సందేశాలు ఎప్పుడూ ఫిల్టర్ చేయబడవు.",
  "settings.general.reset": "సెట్టింగులను రీసెట్ చేయి",
  "settings.general.media_retention": "మీడియా ఉంచే వ్యవధి",
  "settings.general.media_retention_desc":
    "ఫోటోలు, వీడియోలు, వాయిస్ సందేశాలు, ఫైళ్లు ఎంచుకున్న సమయం తర్వాత తొలగించబడతాయి",
  "settings.general.media_retention_sheet":
    "ఈ పరికరంలో మీడియా ఎంతకాలం ఉండాలో ఎంచుకోండి. తొలగించిన మీడియాను తిరిగి పొందలేరు.",
  "settings.general.retention_7_desc":
    "అతి తక్కువ మిగులుతుంది. ఫోన్ స్వయంగా ప్రమాదం అయితే ఇది ఉత్తమం.",
  "settings.general.retention_14_desc":
    "సిగ్నల్‌కు దూరంగా ఒకటి రెండు వారాలు ఉండేవారికి మధ్యస్థ ఎంపిక.",
  "settings.general.retention_30_desc":
    "సంభాషణలను ఎక్కువ కాలం చదవగలిగేలా ఉంచుతుంది, స్టోరేజ్‌లో కూడా అత్యధికంగా ఉంచుతుంది.",
  "settings.general.message_retention": "కనుమరుగయ్యే సందేశాలు",
  "settings.general.message_retention_default": "కొత్త చాట్‌లకు డిఫాల్ట్ టైమర్",
  "settings.general.message_retention_default_desc":
    "కొత్త వ్యక్తిగత సందేశాలకు, ఈ ఫోన్‌లోని గదులు, ఛానెళ్లు, గ్రూపులకు",
  "settings.general.message_retention_default_sheet":
    "కొత్త వ్యక్తిగత సందేశాలు ఈ టైమర్‌తో మొదలవుతాయి, చాట్‌లో ఇద్దరిలో ఎవరైనా దీన్ని మార్చవచ్చు. గదులు, ఛానెళ్లు, గ్రూపులు దీన్ని ఈ ఫోన్‌లో మాత్రమే అనుసరిస్తాయి, ప్రతి సందేశం వచ్చినప్పటి నుండి లెక్కించబడుతుంది. స్క్రీన్‌షాట్‌లను నిరోధించడం సాధ్యం కాదు, వ్యక్తిగత సందేశంలో మీకు పంపిన చెల్లింపులు మీరు క్లెయిమ్ చేసే వరకు ఉంటాయి.",
  "settings.general.message_retention_off_desc":
    "మీరు చాట్ క్లియర్ చేసే వరకు లేదా దాని నుండి నిష్క్రమించే వరకు సందేశాలు ఉంటాయి",
  "settings.general.message_retention_1_desc":
    "అతి తక్కువ మిగులుతుంది, ఫోన్ స్వయంగా ప్రమాదం అయితే",
  "settings.general.message_retention_7_desc": "చూసుకోవడానికి ఒక వారం, ఆ తర్వాత ఉండవు",
  "settings.general.message_retention_30_desc":
    "సంభాషణలను ఎక్కువ కాలం చదవగలిగేలా ఉంచుతుంది",
  "settings.general.message_retention_confirm_title": "పాత సందేశాలను తొలగించాలా?",
  "settings.general.message_retention_confirm_1":
    "గదులు, ఛానెళ్లు, గ్రూపులు, లొకేషన్ ఛానెల్ నుండి మొదలైన చాట్‌లలో 1 రోజు కంటే పాత సందేశాలు వాటి మీడియాతో సహా ఇప్పుడే ఈ ఫోన్ నుండి తొలగించబడతాయి. ఇతర వ్యక్తిగత సందేశాలు వాటి సొంత టైమర్‌లను పాటిస్తాయి. దీన్ని రద్దు చేయడం సాధ్యం కాదు.",
  "settings.general.message_retention_confirm_7":
    "గదులు, ఛానెళ్లు, గ్రూపులు, లొకేషన్ ఛానెల్ నుండి మొదలైన చాట్‌లలో 7 రోజుల కంటే పాత సందేశాలు వాటి మీడియాతో సహా ఇప్పుడే ఈ ఫోన్ నుండి తొలగించబడతాయి. ఇతర వ్యక్తిగత సందేశాలు వాటి సొంత టైమర్‌లను పాటిస్తాయి. దీన్ని రద్దు చేయడం సాధ్యం కాదు.",
  "settings.general.message_retention_confirm_30":
    "గదులు, ఛానెళ్లు, గ్రూపులు, లొకేషన్ ఛానెల్ నుండి మొదలైన చాట్‌లలో 30 రోజుల కంటే పాత సందేశాలు వాటి మీడియాతో సహా ఇప్పుడే ఈ ఫోన్ నుండి తొలగించబడతాయి. ఇతర వ్యక్తిగత సందేశాలు వాటి సొంత టైమర్‌లను పాటిస్తాయి. దీన్ని రద్దు చేయడం సాధ్యం కాదు.",
  "settings.general.reset_desc":
    "ప్రాధాన్యతలను డిఫాల్ట్‌కు మారుస్తుంది, మీ గుర్తింపు, సందేశాలు, పరిచయాలు, వాలెట్ అలాగే ఉంటాయి",
  "settings.general.reset_title": "సెట్టింగులను రీసెట్ చేయాలా?",
  "settings.general.reset_body":
    "రూపం, భాష, నోటిఫికేషన్‌లు, పంపడం ఆపు, కనెక్టివిటీ (గేట్‌వే, బ్రిడ్జ్, రిలేలు) సహా ప్రాధాన్యతలు డిఫాల్ట్‌కు మారతాయి. యాప్ లాక్, సందేశాలు మరియు మీడియా ఎంతకాలం ఉంచాలనేది, ఇంటర్నెట్ స్విచ్, Tor మరియు దాని బ్రిడ్జిలు, మీ స్థితి సెట్ చేసినట్లే ఉంటాయి. మీ గుర్తింపు, సందేశాలు, పరిచయాలు, వాలెట్ మారవు.",
  "settings.general.reset_confirm": "రీసెట్ చేయి",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ఫార్వర్డ్ సీక్రెసీ",
  "settings.security.forward_secrecy_desc":
    "వ్యక్తిగత సందేశాలకు Double Ratchet ఎల్లప్పుడూ ఆన్‌లో ఉంటుంది",
  "settings.security.signed_packets": "సంతకం చేసిన ప్యాకెట్‌లు",
  "settings.security.signed_packets_desc": "ప్రతి ప్యాకెట్‌కు Ed25519 సంతకం ఉంటుంది",
  "settings.security.hide_previews": "నోటిఫికేషన్ ప్రివ్యూలు దాచు",
  "settings.security.hide_previews_desc":
    "పంపినవారిని, సందేశాన్ని మీ లాక్ స్క్రీన్‌పై కనిపించకుండా ఉంచుతుంది, లాక్ స్క్రీన్ అన్‌లాక్ చేయకుండానే వాటిని చూపుతుంది",
  "settings.security.ring_alerts": "గంట అలర్ట్‌లు",
  "settings.security.ring_alerts_desc":
    "గంట కోసం ప్రధాన స్విచ్. ఆఫ్ చేస్తే, ఒక్కొక్క పరిచయానికి మీరు ఏ అనుమతి ఇచ్చినా, ప్రతి గంటనూ ఒకేసారి తిరస్కరిస్తుంది.",
  "settings.security.background_notice": "బ్యాక్‌గ్రౌండ్ నోటిఫికేషన్",
  "settings.security.background_notice_desc":
    "దాన్ని నిశ్శబ్దం చేయండి లేదా దాచండి. సందేశ అలర్ట్‌లు ఆన్‌లోనే ఉంటాయి.",
  "settings.security.no_blocked": "బ్లాక్ చేసిన వ్యక్తులు లేరు",
  "settings.security.no_blocked_desc":
    "బ్లాక్ చేసిన వ్యక్తులు మీకు సందేశం పంపలేరు, మెష్ ట్యాబ్‌లో కనిపించరు",
  "settings.security.unblock_title": "ఈ వ్యక్తిని అన్‌బ్లాక్ చేయి",
  "settings.security.unblock": "అన్‌బ్లాక్ చేయి",
  "settings.security.unblock_peer": "{name} ను అన్‌బ్లాక్ చేయి",
  "settings.security.unblock_body":
    "{name} మళ్లీ మీకు సందేశం పంపగలరు, సమీపంలో ఉన్నప్పుడు మెష్ ట్యాబ్‌లో మళ్లీ కనిపిస్తారు.",
  "settings.security.app_lock": "Airhop లాక్",
  "settings.security.app_lock_desc":
    "Airhop తెరవడానికి మీ ఫోన్ స్క్రీన్ లాక్ (Face ID, వేలిముద్ర లేదా పాస్‌కోడ్) అడుగుతుంది. స్క్రీన్ లాక్ ఎప్పుడైనా తీసివేయబడితే, మిమ్మల్ని బయటే ఉంచేయకుండా ఇది స్వయంగా ఆఫ్ అవుతుంది.",
  "settings.security.app_lock_auth_prompt": "యాప్ లాక్ ఆన్ చేయడానికి ఇది మీరేనని నిర్ధారించండి",
  "settings.security.app_lock_after": "ఆటోమేటిక్ లాక్",
  "settings.security.app_lock_after_desc":
    "Airhop మళ్లీ అడిగే ముందు ఎంతసేపు బ్యాక్‌గ్రౌండ్‌లో ఉండవచ్చు.",
  "settings.security.lock_immediately": "వెంటనే",
  "settings.security.lock_after_1m": "1 నిమిషం తర్వాత",
  "settings.security.lock_after_5m": "5 నిమిషాల తర్వాత",
  "settings.security.lock_after_30m": "30 నిమిషాల తర్వాత",
  "settings.security.app_lock_no_screen_lock": "ముందుగా స్క్రీన్ లాక్ సెట్ చేయండి",
  "settings.security.app_lock_no_screen_lock_body":
    "యాప్ లాక్ మీ ఫోన్ సొంత స్క్రీన్ లాక్‌తో Airhop ను తెరుస్తుంది, కానీ ఈ ఫోన్‌లో అది లేదు. ఫోన్ సెట్టింగులలో పాస్‌కోడ్, PIN లేదా ప్యాటర్న్ జోడించి, ఆ తర్వాత దీన్ని ఆన్ చేయండి.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ఇంటర్నెట్ ప్రత్యామ్నాయం",
  "settings.network.internet_desc":
    "మెష్ వ్యక్తులు పరిధిలో లేనప్పుడు Nostr రిలేల ద్వారా కొనసాగుతుంది",
  "settings.network.internet_off_title": "ఇంటర్నెట్ ఆఫ్ చేయాలా?",
  "settings.network.internet_off_body":
    "Airhop బ్లూటూత్ ద్వారా మాత్రమే పనిచేస్తుంది. ఏ Nostr రిలేనూ సంప్రదించడం ఆపివేస్తుంది, ఇంటర్నెట్ మళ్లీ ఆన్ అయ్యే వరకు Tor, ఇంటర్నెట్ గేట్‌వే, మెష్ బ్రిడ్జ్ పాజ్ అవుతాయి. సమీప బ్లూటూత్ చాట్ పనిచేస్తూనే ఉంటుంది.",
  "settings.network.turn_off": "ఆఫ్ చేయి",
  "settings.network.discovery": "జియో-రిలే అన్వేషణ",
  "settings.network.discovery_desc":
    "300+ విస్తరించిన రిలేల నుండి లొకేషన్ గడికి సమీప రిలేలను ఆటోమేటిక్‌గా ఎంచుకుంటుంది",
  "settings.network.discovery_needs_relay": "ముందుగా కస్టమ్ రిలే జోడించండి",
  "settings.network.discovery_needs_relay_body":
    "Airhop ను సమీప రిలేల వైపు మళ్లించేది ఆటో-అన్వేషణే. మీరు కింద మీ సొంత రిలేలను పిన్ చేసిన తర్వాతే దీన్ని ఆఫ్ చేయడం అర్థవంతం, కాబట్టి ముందుగా కనీసం ఒకటి జోడించండి.",
  "settings.network.custom_only_title": "మీ కస్టమ్ రిలేలను మాత్రమే ఉపయోగించాలా?",
  "settings.network.custom_only_body":
    "లొకేషన్ ఛానెళ్లు, మెష్ బ్రిడ్జ్ సమీప రిలేలను ఆటోమేటిక్‌గా ఎంచుకోవడం ఆపి, మీరు జోడించిన వాటిని మాత్రమే ఉపయోగిస్తాయి. దీనివల్ల చేరువ తగ్గవచ్చు, సమీప రిలేలలో కలిసే bitchat వినియోగదారులను మీరు ఇక కలవకపోవచ్చు.",
  "settings.network.custom": "కస్టమ్ రిలేలు",
  "settings.network.custom_desc": "లొకేషన్ ఛానెళ్లు, మెష్ బ్రిడ్జ్ కోసం మీ సొంత రిలేలను జోడించండి",
  "settings.network.dm_relays": "సందేశ రిలేలు",
  "settings.network.dm_relays_desc":
    "వ్యక్తిగత సందేశాలు, ప్రైవేట్ ఛానెళ్లు ఎల్లప్పుడూ వీటినే ఉపయోగిస్తాయి. కస్టమ్ రిలేలు వీటిని మార్చవు.",
  "settings.network.discovery_back_on": "జియో-రిలే అన్వేషణ మళ్లీ ఆన్ అయింది",
  "settings.network.discovery_back_on_body":
    "అది మీ చివరి కస్టమ్ రిలే. లొకేషన్ ఛానెళ్లు ప్రచురించడానికి ఏదో ఒక చోటు అవసరం, కాబట్టి Airhop మళ్లీ సమీప రిలేలను ఆటోమేటిక్‌గా ఎంచుకుంటోంది.",
  "settings.network.add_relay": "రిలే జోడించు",
  "settings.network.remove_relay": "{url} తీసివేయి",
  "settings.network.add_short": "జోడించు",
  "settings.network.relay_duplicate": "ఆ రిలే ఇప్పటికే మీ జాబితాలో ఉంది.",
  "settings.network.relay_invalid":
    "సరైన రిలే హోస్ట్ నమోదు చేయండి, ఉదా. relay.example.com. రిలే డిఫాల్ట్ పోర్ట్ ఉపయోగించకపోతే మాత్రమే పోర్ట్ అవసరం. IP చిరునామాలు, స్థానిక పేర్లు అనుమతించబడవు.",
  "settings.network.lan": "స్థానిక నెట్‌వర్క్",
  "settings.network.lan_desc":
    "అదే Wi-Fi లోని వ్యక్తులను చేరుకుంటుంది, iPhone, Android మధ్య కూడా. నెట్‌వర్క్‌లోని ఇతర పరికరాలు మీరు Airhop నడుపుతున్నారని చూడగలవు.",
  "settings.network.lan_searching": "ఈ నెట్‌వర్క్‌లో Airhop పరికరాలు లేవు",
  "settings.network.lan_active": "ఈ నెట్‌వర్క్‌లో కనెక్ట్ అయింది",
  "settings.network.lan_unavailable": "Wi-Fi నెట్‌వర్క్‌కు కనెక్ట్ కాలేదు",
  "settings.network.lan_permission": "Airhop కు స్థానిక నెట్‌వర్క్ యాక్సెస్ ఆఫ్‌లో ఉంది",
  "settings.network.lan_unsupported": "ఈ పరికరంలో అందుబాటులో లేదు",
  "settings.network.lan_foreground":
    "Airhop బ్యాక్‌గ్రౌండ్‌లో ఉన్నప్పుడు పాజ్ అవుతుంది. బ్లూటూత్ పనిచేస్తూనే ఉంటుంది.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ఒకే ప్లాట్‌ఫామ్‌లోని రెండు ఫోన్‌ల మధ్య వేగవంతమైన ఫోటో, ఫైల్ బదిలీలు. ఏదేమైనా బ్లూటూత్ అన్నింటినీ చేరవేస్తుంది.",
  "settings.network.wifi_unstable":
    "పాజ్ చేయబడింది. ఇది ఈ ఫోన్‌లో Wi-Fi కి పదే పదే అంతరాయం కలిగించింది. మళ్లీ ప్రయత్నించడానికి దీన్ని ఆఫ్ చేసి ఆన్ చేయండి.",
  "settings.network.wifi_pair": "జత చేయడం",
  "settings.network.wifi_paired": "జత చేసిన పరికరాలు",
  "settings.network.wifi_pair_find": "పరికరాన్ని కనుగొను",
  "settings.network.wifi_pair_find_desc":
    "తనను చూపిస్తున్న సమీప iPhone కోసం వెతుకుతుంది. రెండు ఫోన్‌లకు iOS 26 లేదా తర్వాతి వెర్షన్ అవసరం.",
  "settings.network.wifi_pair_show": "ఈ iPhone ను చూపు",
  "settings.network.wifi_pair_show_desc":
    "సమీపంలోని iPhone ఈ ఫోన్‌ను కనుగొనేలా చేస్తుంది. ఒకే సమయంలో మీలో ఒకరు కనుగొంటారు, మరొకరు చూపిస్తారు.",
  "settings.network.wifi_pair_find_action": "సమీప iPhone ఎంచుకో",
  "settings.network.wifi_pair_show_action": "ఈ iPhone కనుగొనగలిగేలా చేయి",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ప్రస్తుతం అందుబాటులో లేదు",
  "settings.network.wifi_pair_forget": "సెట్టింగుల యాప్‌లో జతను తీసివేయండి",
  "settings.network.bitchat": "bitchat అనుకూలత",
  "settings.network.bitchat_desc":
    "bitchat ఉపయోగించే అదే BLE మెష్, పూర్తిగా పరస్పరం పనిచేస్తుంది. ఇది ఎల్లప్పుడూ ఆన్‌లో ఉంటుంది, ఆఫ్ చేయడం సాధ్యం కాదు.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "బ్యాక్‌గ్రౌండ్‌లో నడుపు",
  "settings.conn.background_desc": "Airhop మూసివేసినప్పుడు కూడా మెష్ నడుస్తూ ఉంటుంది",
  "settings.conn.background_on_title": "మెష్ నడుస్తూనే ఉండాలా?",
  "settings.conn.background_on_body":
    "Airhop మూసివేసినప్పుడు కూడా చేరవేస్తూ, స్వీకరిస్తూ ఉంటుంది, కాబట్టి మీరు దూరంగా ఉన్నప్పుడు కూడా సందేశాలు వస్తాయి. అలా చేస్తున్నప్పుడు Android ఒక కొనసాగుతున్న నోటిఫికేషన్ చూపుతుంది.",
  "settings.conn.background_off_title": "Airhop మూసివేసినప్పుడు మెష్ ఆపాలా?",
  "settings.conn.background_off_body":
    "Airhop తెరిచి ఉన్నప్పుడు మాత్రమే సందేశాలు వస్తాయి, ఈ ఫోన్ సమీపంలోని వ్యక్తుల కోసం చేరవేయడం ఆపుతుంది. కొనసాగుతున్న నోటిఫికేషన్ తొలగిపోతుంది.",
  "settings.conn.autostart": "ఆటోమేటిక్‌గా ప్రారంభించు",
  "settings.conn.autostart_desc": "మీ ఫోన్ రీస్టార్ట్ అయిన తర్వాత మెష్‌ను మళ్లీ ప్రారంభిస్తుంది",
  "settings.conn.autostart_on_title": "రీస్టార్ట్ తర్వాత Airhop ప్రారంభించాలా?",
  "settings.conn.autostart_on_body":
    "తదుపరిసారి మీ ఫోన్ రీస్టార్ట్ అయినప్పుడు Airhop స్వయంగా ప్రారంభమై మెష్‌లో మళ్లీ చేరుతుంది, అది జరిగే వరకు నోటిఫికేషన్ ఉండదు. కొన్ని ఫోన్ తయారీదారులు వారి సొంత బ్యాటరీ సెట్టింగులలో కూడా మీరు అనుమతిస్తే తప్ప దీన్ని అడ్డుకుంటారు.",
  "settings.conn.autostart_off_title": "రీస్టార్ట్ తర్వాత ప్రారంభించడం ఆపాలా?",
  "settings.conn.autostart_off_body":
    "మీ ఫోన్ రీస్టార్ట్ అయిన తర్వాత, మీరే తెరిచే వరకు Airhop మూసివేసి ఉంటుంది.",
  "settings.conn.live_voice": "లైవ్ వాయిస్",
  "settings.conn.live_voice_desc": "వాకీ-టాకీలా సమీప వ్యక్తులతో మాట్లాడండి",
  "settings.conn.live_voice_on_title": "లైవ్ వాయిస్ ఆన్ చేయాలా?",
  "settings.conn.live_voice_on_body":
    "మైక్‌ను నొక్కి పట్టుకుంటే, మీరు మాట్లాడుతుండగానే మీ స్వరం బ్లూటూత్ పరిధిలోని అందరికీ వెళ్తుంది, వారి స్వరం మీ ఫోన్‌లో వినిపిస్తుంది. మీరు వదిలినప్పుడు, అదే ఆడియో వాయిస్ సందేశంగా కూడా పంపబడుతుంది.",
  "settings.conn.live_voice_off_title": "లైవ్ వాయిస్ ఆఫ్ చేయాలా?",
  "settings.conn.live_voice_off_body":
    "మీరు ఇక లైవ్‌గా మాట్లాడలేరు, ఇతరుల లైవ్ వాయిస్ వినిపించదు. అది ఇప్పటికీ వాయిస్ సందేశంగా వస్తుంది.",
  "settings.conn.live_video": "లైవ్ వీడియో",
  "settings.conn.live_video_desc": "సమీప వ్యక్తులకు మీ కెమెరాను ప్రసారం చేయండి, వారిది చూడండి",
  "settings.conn.live_video_on_title": "లైవ్ వీడియో ఆన్ చేయాలా?",
  "settings.conn.live_video_on_body":
    "మీరు కెమెరా నుండి బ్లూటూత్ పరిధిలోని వ్యక్తులకు లైవ్ వెళ్లవచ్చు, వారి ప్రసారాలు మీ చాట్‌లలో కనిపిస్తాయి, ఈ ఫోన్‌లో రికార్డ్ అవుతాయి.",
  "settings.conn.live_video_off_title": "లైవ్ వీడియో ఆఫ్ చేయాలా?",
  "settings.conn.live_video_off_body":
    "మీరు ఇక లైవ్ వెళ్లలేరు, ఇతరుల ప్రసారాలు చూపబడవు, రికార్డ్ కావు. చిన్న ప్రసారం ఇప్పటికీ సాధారణ వీడియోగా వస్తుంది.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor రూటింగ్",
  "settings.conn.tor_desc": "అదనపు గోప్యత కోసం Nostr ట్రాఫిక్‌ను Tor ద్వారా పంపుతుంది",
  "settings.conn.tor_on_title": "Nostr ట్రాఫిక్‌ను Tor ద్వారా పంపాలా?",
  "settings.conn.tor_on_body":
    "Nostr రిలేలకు మీ IP చిరునామా కనిపించదు. కనెక్ట్ కావడానికి ఎక్కువ సమయం పడుతుంది, సందేశాలు నెమ్మదిగా వస్తాయి. బ్లూటూత్‌పై ప్రభావం ఉండదు.",
  "settings.conn.tor_off_title": "Tor రూటింగ్ ఆఫ్ చేయాలా?",
  "settings.conn.tor_off_body":
    "Nostr ట్రాఫిక్ మళ్లీ మీ సాధారణ కనెక్షన్ ద్వారా వెళ్తుంది, కాబట్టి రిలేలకు మళ్లీ మీ IP చిరునామా కనిపిస్తుంది. ఏ విధంగానైనా బ్లూటూత్‌పై ప్రభావం ఉండదు.",
  "settings.conn.tor_unavailable": "ఈ బిల్డ్‌లో Tor రూటింగ్ అందుబాటులో లేదు.",
  "settings.conn.tor_timeout":
    "Tor ఇంకా కనెక్ట్ కాలేదు. ఇది ఆన్‌లోనే ఉండి ప్రయత్నిస్తూనే ఉంటుంది; అది రూట్ చేస్తున్నప్పుడు, లేదా ఈ నెట్‌వర్క్ దాన్ని బ్లాక్ చేస్తుంటే, మెష్ ట్యాబ్ తెలియజేస్తుంది.",
  "settings.conn.tor_failed":
    "Tor ప్రారంభించడం సాధ్యం కాలేదు. కొద్దిసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.",
  "settings.conn.tor_bad_bridges":
    "Tor ఈ బ్రిడ్జ్ లైన్‌లను ఉపయోగించలేకపోయింది. వాటిని తనిఖీ చేయండి, లేదా వేరే కనెక్షన్ ఎంచుకోండి.",
  "settings.conn.tor_port_busy":
    "Tor కు అవసరమైన పోర్ట్‌ను వేరే యాప్ ఉపయోగిస్తోంది, తరచుగా Tor నడుపుతున్న మరో యాప్. దాన్ని మూసివేసి, మళ్లీ ప్రయత్నించండి.",
  "settings.tor.status": "Tor స్థితి",
  "settings.tor.connection": "కనెక్షన్",
  "settings.tor.mode_off": "నేరుగా",
  "settings.tor.mode_off_desc":
    "నేరుగా Tor కు కనెక్ట్ అవుతుంది. అత్యంత వేగవంతమైనది, కానీ ఈ నెట్‌వర్క్‌ను గమనించే ఎవరైనా మీరు Tor ఉపయోగిస్తున్నారని చూడగలరు.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "మీరు Tor ఉపయోగిస్తున్నారని దాచుతుంది, Tor బ్రిడ్జిలు బ్లాక్ చేయబడిన చోట కూడా పనిచేస్తుంది. కనెక్ట్ కావడానికి అత్యంత నెమ్మది.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "మీరు Tor ఉపయోగిస్తున్నారని దాచుతుంది. Snowflake కంటే వేగవంతమైనది, కానీ ఈ Tor బ్రిడ్జిలు పబ్లిక్, కొన్ని నెట్‌వర్క్‌లు వాటిని బ్లాక్ చేస్తాయి.",
  "settings.tor.mode_custom": "కస్టమ్ Tor బ్రిడ్జిలు",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org నుండి obfs4 లేదా WebTunnel బ్రిడ్జ్ లైన్‌లను ఉపయోగించండి. ఇతరవి విఫలమైనప్పుడు దీన్ని ప్రయత్నించండి.",
  "settings.tor.custom_placeholder": "ఒక్కో లైన్‌లో ఒక బ్రిడ్జ్ లైన్ పేస్ట్ చేయండి",
  "settings.tor.custom_apply_hint": "కనెక్ట్ చేయడానికి బాక్స్ బయట నొక్కండి.",
  "settings.tor.custom_empty": "ముందుగా కనీసం ఒక బ్రిడ్జ్ లైన్ జోడించండి.",
  "settings.tor.recovered":
    "గతసారి Tor ప్రారంభం పూర్తి కాలేదు, కాబట్టి ఇంటర్నెట్ ట్రాఫిక్ పాజ్ చేయబడింది. మళ్లీ ప్రయత్నించండి, లేదా Tor లేకుండా ఆన్‌లైన్ వెళ్లడానికి Tor ఆఫ్ చేయండి.",
  "settings.tor.retry": "మళ్లీ ప్రయత్నించు",
  "settings.conn.mint_clearnet": "సాధారణ ఇంటర్నెట్ ద్వారా టంకశాల ట్రాఫిక్ అనుమతించు",
  "settings.conn.mint_clearnet_desc":
    "iOS లో Tor కేవలం Nostr కు మాత్రమే వర్తిస్తుంది. టంకశాల అభ్యర్థనలను బ్లాక్ చేయడానికి ఆఫ్‌లో ఉంచండి; మెష్ ద్వారా ecash ఏ విధంగానైనా పనిచేస్తుంది.",
  "settings.conn.gateway": "ఇంటర్నెట్ గేట్‌వే",
  "settings.conn.gateway_desc":
    "సమీపంలోని ఆఫ్‌లైన్ ఫోన్ లొకేషన్ ఛానెళ్లను చేరుకోగలిగేలా మీ కనెక్షన్‌ను దానికి అందిస్తుంది",
  "settings.conn.gateway_on_title": "ఇంటర్నెట్ గేట్‌వే ఆన్ చేయాలా?",
  "settings.conn.gateway_on_body":
    "సొంత కనెక్షన్ లేని సమీప ఫోన్‌లు మీ కనెక్షన్ ద్వారా లొకేషన్ ఛానెల్ సందేశాలను పంపుతాయి, స్వీకరిస్తాయి. ఇది మీ మొబైల్ డేటా, బ్యాటరీని ఉపయోగిస్తుంది. ఆ సందేశాలు వాటి రచయితలు సంతకం చేసిన పబ్లిక్ పోస్ట్‌లు, కాబట్టి మీ ద్వారా వెళ్లేవాటిని మీరు చదవగలరు కానీ మార్చలేరు.",
  "settings.conn.gateway_off_title": "ఇంటర్నెట్ గేట్‌వే ఆఫ్ చేయాలా?",
  "settings.conn.gateway_off_body":
    "సమీపంలోని ఆఫ్‌లైన్ ఫోన్‌లు మీ కనెక్షన్ ద్వారా లొకేషన్ ఛానెళ్లను చేరుకోవడం ఆగిపోతుంది. మీ సొంత సందేశాలపై ప్రభావం ఉండదు.",
  "settings.conn.bridge": "మెష్ బ్రిడ్జ్",
  "settings.conn.bridge_desc":
    "ఈ ప్రదేశపు పబ్లిక్ #bluetooth చాట్‌ను పరిధి బయట ఉన్న మరో బ్లూటూత్ గుంపుతో ఇంటర్నెట్ ద్వారా కలుపుతుంది",
  "settings.conn.bridge_on_title": "మెష్ బ్రిడ్జ్ ఆన్ చేయాలా?",
  "settings.conn.bridge_on_body":
    "మీ పబ్లిక్ #bluetooth సందేశాలు ఇంటర్నెట్ ద్వారా మీ పరిసరాలకు ప్రచురించబడతాయి, కాబట్టి బ్లూటూత్ పరిధి దాటిన వ్యక్తులు వాటిని చదవగలరు. మీ ఫోన్ సమీప ఫోన్‌ల బ్రిడ్జ్ సందేశాలను కూడా మీ డేటా ద్వారా చేరవేస్తుంది. ప్రైవేట్ సందేశాలు ఎప్పుడూ బ్రిడ్జ్ చేయబడవు, “సమీపంలో మాత్రమే” ఏ ఒక్క సందేశాన్నైనా స్థానికంగా ఉంచుతుంది.",
  "settings.conn.bridge_off_title": "మెష్ బ్రిడ్జ్ ఆఫ్ చేయాలా?",
  "settings.conn.bridge_off_body":
    "మీ పబ్లిక్ #bluetooth సందేశాలు మళ్లీ బ్లూటూత్ పరిధిలోనే ఉంటాయి, మీ ఫోన్ ఇతరుల కోసం బ్రిడ్జ్ సందేశాలను చేరవేయడం ఆపుతుంది.",
  "settings.conn.bridge_needs_location": "మెష్ బ్రిడ్జ్‌కు లొకేషన్ అవసరం",
  "settings.conn.bridge_needs_location_desc":
    "ఇది లొకేషన్ ఆధారంగా మీ పరిసరాలను కనుగొంటుంది. బ్రిడ్జ్ ప్రారంభించడానికి లొకేషన్ అనుమతి ఇవ్వండి.",
  "settings.conn.grant_location": "లొకేషన్ అనుమతి ఇవ్వు",
  "settings.conn.grant_short": "అనుమతించు",
  "settings.conn.internet_off": "ఇంటర్నెట్ ఆఫ్‌లో ఉంది",
  "settings.conn.internet_off_desc":
    "Tor, బ్రిడ్జ్, గేట్‌వే అన్నీ ఇంటర్నెట్‌ను ఉపయోగిస్తాయి. వాటిని ఉపయోగించడానికి “నెట్‌వర్క్ & రిలేలు” కింద ఇంటర్నెట్ ప్రత్యామ్నాయం ఆన్ చేయండి.",
  "settings.conn.turn_on": "ఆన్ చేయి",
  "settings.conn.turn_off": "ఆఫ్ చేయి",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "మెష్ ట్రాఫిక్",
  "settings.storage.storage_usage": "స్టోరేజ్ వినియోగం",
  "settings.storage.storage_usage_desc": "సందేశాలు, ecash, కాష్ చేసిన అటాచ్‌మెంట్‌లు",
  "settings.storage.session_usage":
    "ఈ సెషన్ · {sent} పంపబడింది, {received} స్వీకరించబడింది",
  "settings.storage.cache": "కాష్",
  "settings.storage.cache_desc": "{size} అటాచ్‌మెంట్‌లు",
  "settings.storage.clear_cache": "అటాచ్‌మెంట్ కాష్ క్లియర్ చేయి",
  "settings.storage.clear": "క్లియర్ చేయి",
  "settings.storage.clear_title": "కాష్ చేసిన మీడియాను క్లియర్ చేయాలా?",
  "settings.storage.clear_body":
    "పంపినవి, స్వీకరించినవి అన్నీ కలిపి ఫోటోలు, వీడియోలు, వాయిస్ సందేశాలు, ఫైళ్లు ఈ పరికరం నుండి తీసివేయబడతాయి. వాటిని మళ్లీ డౌన్‌లోడ్ చేయలేరు: వాటి బబుల్స్ ఆ విషయం చెబుతాయి, మీరు పంపినవారిని మళ్లీ పంపమని అడగవచ్చు. సందేశాలు, వాలెట్ అలాగే ఉంటాయి.",
  "settings.storage.cleared": "కాష్ క్లియర్ చేయబడింది",
  "settings.storage.freed": "{size} ఖాళీ అయింది.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "బ్లూటూత్",
  "settings.permissions.bluetooth_desc":
    "సమీప పరికరాలను కనుగొని, వాటి మధ్య సందేశాలను చేరవేస్తుంది. ఇది లేకుండా మెష్ పనిచేయదు.",
  "settings.permissions.location": "లొకేషన్",
  "settings.permissions.location_desc":
    "సమీప ప్రదేశ ఛానెళ్లను తెరుస్తుంది. ఇది లేకుండా ఆ ఛానెళ్లు మూసి ఉంటాయి, బ్లూటూత్ మెష్ యథావిధిగా పనిచేస్తుంది.",
  "settings.permissions.notifications": "నోటిఫికేషన్‌లు",
  "settings.permissions.notifications_desc":
    "Airhop స్క్రీన్‌పై లేనప్పుడు కొత్త సందేశాల అలర్ట్‌లు పొందండి. ఇది లేకుండా, Airhop తెరిచినప్పుడు మాత్రమే వాటిని చూస్తారు.",
  "settings.permissions.camera": "కెమెరా",
  "settings.permissions.camera_desc":
    "QR కోడ్‌లు స్కాన్ చేయండి, పంపడానికి ఫోటోలు లేదా వీడియోలు తీయండి. ఇది లేకుండా కూడా మీ లైబ్రరీ నుండి మీడియా షేర్ చేయవచ్చు.",
  "settings.permissions.photos": "ఫోటోలు",
  "settings.permissions.photos_desc":
    "మీ లైబ్రరీ నుండి ఫోటోలు పంపండి, స్వీకరించిన మీడియాను సేవ్ చేయండి. ఇది లేకుండా కూడా కెమెరాతో కొత్త ఫోటోలు తీసి పంపవచ్చు.",
  "settings.permissions.microphone": "మైక్రోఫోన్",
  "settings.permissions.microphone_desc":
    "వాయిస్ సందేశాలు రికార్డ్ చేసి పంపండి లేదా లైవ్ వాయిస్ ఉపయోగించండి. ఇది లేకుండా వాయిస్ సందేశాలు, లైవ్ వాయిస్ పనిచేయవు.",
  "settings.permissions.allow": "ఈ అనుమతి ఇవ్వు",
  "settings.permissions.open_settings": "ఈ అనుమతిని మార్చడానికి సిస్టమ్ సెట్టింగులు తెరువు",
  "settings.permissions.system": "సిస్టమ్",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "బ్లూటూత్ లింక్‌లు",
  "settings.diag.ble_links_desc": "ఈ ఫోన్ నేరుగా కనెక్ట్ అయిన పరికరాలు",
  "settings.diag.lan": "స్థానిక నెట్‌వర్క్",
  "settings.diag.lan_desc": "ఒకే Wi-Fi నెట్‌వర్క్‌లోని ఫోన్‌లు",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "రౌటర్ లేకుండా ఫోన్ నుండి ఫోన్‌కు",
  "settings.diag.wifi_active": "నడుస్తోంది",
  "settings.diag.wifi_unsupported": "ఈ పరికరంలో మద్దతు లేదు",
  "settings.diag.wifi_permission": "అనుమతి కారణంగా బ్లాక్ అయింది",
  "settings.diag.wifi_unavailable": "ప్రస్తుతం అందుబాటులో లేదు",
  "settings.diag.wifi_unpaired": "ఏదీ జత చేయబడలేదు",
  "settings.diag.wifi_unknown": "రేడియో కోసం వేచి ఉంది",
  "settings.diag.relays": "Nostr రిలేలు",
  "settings.diag.relays_desc": "లొకేషన్ ఛానెళ్లు, ఇంటర్నెట్ చేరువ కోసం ఉపయోగించబడతాయి",
  "settings.diag.connected": "కనెక్ట్ అయింది",
  "settings.diag.disconnected": "కనెక్ట్ కాలేదు",
  "settings.diag.peer_direct": "నేరు లింక్",
  "settings.diag.peer_relayed": "మరో పరికరం ద్వారా వినబడింది",
  "settings.diag.peer_relay_direct": "రేడియో నోడ్ · నేరు లింక్",
  "settings.diag.peer_relay_relayed": "రేడియో నోడ్ · మరో పరికరం ద్వారా వినబడింది",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "సిగ్నల్ రీడింగ్ లేదు",
  "settings.diag.no_peers": "పరిధిలో ఎవరూ లేరు",
  "settings.diag.gcs_size": "ఫిల్టర్ పరిమాణం",
  "settings.diag.gcs_size_desc": "ప్రసారం చేసిన అతిపెద్ద సింక్ ఫిల్టర్",
  "settings.diag.fpr": "తప్పుడు పాజిటివ్ రేటు",
  "settings.diag.fpr_desc": "ఈ ఫోన్ దగ్గర లేని ప్యాకెట్ ఉన్నట్లు ఫిల్టర్ ఎంత తరచుగా చెబుతుంది",
  "settings.diag.footnote":
    "ఇక్కడ ఏదీ మార్చలేరు. Airhop bitchat తో అనుకూలంగా ఉండేలా ఈ విలువలు స్థిరంగా ఉంటాయి.",
  "settings.diag.share": "డయాగ్నస్టిక్స్ షేర్ చేయి",
  "settings.diag.share_desc":
    "బగ్ నివేదిక కోసం కనెక్షన్, సెట్టింగుల వివరాలు. సందేశాలు, పేర్లు, కీలు చేర్చబడవు.",
  "settings.diag.share_fallback":
    "షేరింగ్ తెరవడం సాధ్యం కాలేదు. బదులుగా నివేదిక కాపీ చేయబడింది.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "రూపాన్ని {value} కు సెట్ చేయి",
  "settings.theme.light": "లైట్",
  "settings.theme.light_desc": "ఎల్లప్పుడూ లైట్ రంగులను ఉపయోగిస్తుంది",
  "settings.theme.dark": "డార్క్",
  "settings.theme.dark_desc": "ఎల్లప్పుడూ డార్క్ రంగులను ఉపయోగిస్తుంది",
  "settings.language.en": "ఇంగ్లీష్",
  "settings.language.am": "అమ్హారిక్",
  "settings.language.ar": "అరబిక్",
  "settings.language.as": "అస్సామీస్",
  "settings.language.bn": "బంగ్లా",
  "settings.language.my": "బర్మీస్",
  "settings.language.zh_hans": "చైనీస్ (సరళీకృతం)",
  "settings.language.zh_hant": "చైనీస్ (సాంప్రదాయకం)",
  "settings.language.nl": "డచ్",
  "settings.language.fil": "ఫిలిపినో",
  "settings.language.fr": "ఫ్రెంచ్",
  "settings.language.ka": "జార్జియన్",
  "settings.language.de": "జర్మన్",
  "settings.language.el": "గ్రీక్",
  "settings.language.gu": "గుజరాతీ",
  "settings.language.ht": "హైటియన్ క్రియోల్",
  "settings.language.ha": "హౌసా",
  "settings.language.hi": "హిందీ",
  "settings.language.id": "ఇండోనేషియన్",
  "settings.language.it": "ఇటాలియన్",
  "settings.language.ja": "జపనీస్",
  "settings.language.kn": "కన్నడ",
  "settings.language.km": "ఖ్మేర్",
  "settings.language.ko": "కొరియన్",
  "settings.language.ku": "కుర్దిష్ (కుర్మాంజి)",
  "settings.language.ckb": "కుర్దిష్ (సొరానీ)",
  "settings.language.lo": "లావో",
  "settings.language.mg": "మలగాసి",
  "settings.language.ms": "మలయ్",
  "settings.language.ml": "మలయాళం",
  "settings.language.mr": "మరాఠీ",
  "settings.language.ne": "నేపాలీ",
  "settings.language.or": "ఒడియా",
  "settings.language.om": "ఒరోమో",
  "settings.language.ps": "పాష్టో",
  "settings.language.fa": "పర్షియన్",
  "settings.language.pl": "పోలిష్",
  "settings.language.pt_br": "పోర్చుగీస్ (బ్రెజిల్)",
  "settings.language.pt_pt": "పోర్చుగీస్ (పోర్చుగల్)",
  "settings.language.pa": "పంజాబీ",
  "settings.language.ru": "రష్యన్",
  "settings.language.si": "సింహళం",
  "settings.language.so": "సోమాలి",
  "settings.language.es": "స్పానిష్",
  "settings.language.sw": "స్వాహిలి",
  "settings.language.sv": "స్వీడిష్",
  "settings.language.ta": "తమిళం",
  "settings.language.te": "తెలుగు",
  "settings.language.th": "థాయ్",
  "settings.language.ti": "టిగ్రిన్యా",
  "settings.language.tr": "టర్కిష్",
  "settings.language.uk": "ఉక్రెయినియన్",
  "settings.language.ur": "ఉర్దూ",
  "settings.language.vi": "వియత్నామీస్",
  "settings.language.pseudo": "సూడోలొకేల్",
  "settings.language.soon": "త్వరలో వస్తుంది",
  "settings.language.soon_a11y": "{value}, త్వరలో వస్తుంది",
  "settings.language.set_a11y": "భాషను {value} కు సెట్ చేయి",
  "settings.language.pending": "తదుపరిసారి తెరిచినప్పుడు",
  "settings.language.pending_a11y":
    "{value}, మీరు తదుపరిసారి Airhop తెరిచినప్పుడు వర్తిస్తుంది",
  "settings.language.phone": "ఫోన్ భాష",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ఇప్పుడే మళ్లీ తెరువు",
  "settings.language.rtl_title": "పూర్తి చేయడానికి Airhop ను మళ్లీ తెరవండి",
  "settings.language.rtl_body":
    "{value} కు మారడం వల్ల చదివే దిశ మారుతుంది, Airhop ప్రారంభమయ్యేటప్పుడు మాత్రమే దిశ మార్చగలదు. మారడం పూర్తి చేయడానికి దాన్ని మూసివేసి మళ్లీ తెరవండి. ఏదీ కోల్పోరు, మీరు అలా చేసే వరకు మీ మెష్ కనెక్ట్ అయ్యే ఉంటుంది.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ఆన్‌లైన్",
  "settings.status.online_desc": "కనుగొనగలిగేలా, ప్రకటిస్తూ, స్కాన్ చేస్తూ",
  "settings.status.away": "దూరంగా",
  "settings.status.away_desc": "మెష్ పాజ్ చేయబడింది, స్కాన్ చేయడం లేదా ప్రకటించడం లేదు",
  "settings.status.invisible": "అదృశ్యం",
  "settings.status.invisible_desc":
    "బ్లూటూత్ ద్వారా ప్రకటించబడరు, కానీ బ్లూటూత్ లేదా Wi-Fi ద్వారా లింక్ అయిన ఫోన్‌లు ఇప్పటికీ మిమ్మల్ని చూస్తాయి",
  "settings.status.title": "స్థితి",
  "settings.status.set_a11y": "స్థితిని {value} కు సెట్ చేయి",
  "settings.status.edit": "స్థితి సవరించు",
  "settings.status.desc": "మెష్‌లో మీరు ఎంతగా కనిపించాలో ఎంచుకోండి.",
  "settings.transfer.identity": "గుర్తింపు, కీలు",
  "settings.transfer.identity_desc": "మీ మెష్ ID, వినియోగదారు పేరు, పరిచయాలు",
  "settings.transfer.chats": "చాట్‌లు, చరిత్ర",
  "settings.transfer.chats_desc": "సంభాషణలు, గ్రూపులు, మీరు చేరిన ఛానెళ్లు",
  "settings.transfer.chats_without": "మీ గదులు, గ్రూపులు, వాటి సందేశాలు లేకుండా",
  "settings.transfer.wallet": "వాలెట్ బ్యాలెన్స్",
  "settings.transfer.wallet_desc": "ecash, లావాదేవీల చరిత్ర",
  "settings.transfer.title": "కొత్త ఫోన్‌కు బదిలీ",
  "settings.transfer.desc": "మీ గుర్తింపు, చాట్‌లు, వాలెట్‌ను మరో పరికరానికి తరలించండి",
  "settings.transfer.intro":
    "కొత్త ఫోన్‌లో Airhop తెరిచి “మరొక ఫోన్ నుండి బదిలీ చేయి” ఎంచుకోండి. రెండు ఫోన్‌లకు ఒకే Wi-Fi లేదా హాట్‌స్పాట్ అవసరం, ఇంటర్నెట్ కాదు.",
  "settings.transfer.erase_note":
    "కొత్త ఫోన్‌కు అన్నీ చేరిన తర్వాత, ఈ ఫోన్ తుడిచివేయబడుతుంది. ఫోటోలు, ఫైళ్లు బదిలీ కావు.",
  "settings.transfer.auth_prompt": "మీ గుర్తింపును బదిలీ చేయడానికి ఇది మీరేనని నిర్ధారించండి",
  "settings.transfer.scan_title": "మీ కొత్త ఫోన్‌లోని కోడ్‌ను స్కాన్ చేయండి",
  "settings.transfer.aim": "మీ కొత్త ఫోన్‌లోని కోడ్ వైపు కెమెరాను చూపండి",
  "settings.transfer.wrong_code": "అది పరిచయ కోడ్. మీ కొత్త ఫోన్‌లోని కోడ్‌ను స్కాన్ చేయండి.",
  "settings.transfer.camera_off_body":
    "మీ కొత్త ఫోన్‌లోని కోడ్‌ను స్కాన్ చేయడానికి సెట్టింగులలో కెమెరా యాక్సెస్‌ను అనుమతించండి.",
  "settings.transfer.confirm_title": "ఈ ఫోన్‌కు బదిలీ చేయాలా?",
  "settings.transfer.verify_body":
    "మీ కొత్త ఫోన్ ఇవే పదాలను చూపాలి. ఇక్కడ ఉన్నదంతా దానికి తరలిపోతుంది, ఆ తర్వాత ఈ ఫోన్ తుడిచివేయబడుతుంది.",
  "settings.transfer.confirm_cta": "బదిలీ చేయి",
  "settings.transfer.waiting_confirm": "మీ కొత్త ఫోన్‌లో నిర్ధారించండి",
  "settings.transfer.connecting": "మీ కొత్త ఫోన్‌కు కనెక్ట్ అవుతోంది",
  "settings.transfer.connecting_hint":
    "మీ స్థానిక నెట్‌వర్క్‌లో పరికరాలను కనుగొనడానికి ఈ ఫోన్ అనుమతి అడిగితే, అనుమతించండి.",
  "settings.transfer.sending": "బదిలీ అవుతోంది {percent}%",
  "settings.transfer.keep_open": "ఇది పూర్తయ్యే వరకు రెండు ఫోన్‌లను తెరిచే ఉంచండి.",
  "settings.transfer.finishing": "మీ కొత్త ఫోన్‌లో పూర్తవుతోంది",
  "settings.transfer.erasing": "ఈ ఫోన్ తుడిచివేయబడుతోంది",
  "settings.transfer.done_title": "బదిలీ అయింది",
  "settings.transfer.done_body":
    "మీ గుర్తింపు ఇప్పుడు మీ కొత్త ఫోన్‌లో ఉంది, ఈ ఫోన్ తుడిచివేయబడింది.",
  "settings.transfer.failed_title": "బదిలీ పూర్తి కాలేదు",
  "settings.transfer.failed_unreachable":
    "మీ కొత్త ఫోన్‌ను చేరుకోలేకపోయింది. రెండు ఫోన్‌లను ఒకే Wi-Fi లో ఉంచండి, లేదా ఒకదానిలో హాట్‌స్పాట్ ఆన్ చేసి మరొకదాని నుండి దానిలో చేరండి.",
  "settings.transfer.failed_permission":
    "మీ కొత్త ఫోన్‌ను చేరుకోవడానికి Airhop కు స్థానిక నెట్‌వర్క్ యాక్సెస్ అవసరం. సెట్టింగులలో దాన్ని అనుమతించి, మళ్లీ ప్రయత్నించండి.",
  "settings.transfer.failed_wrong_phone":
    "జవాబిచ్చిన ఫోన్, మీరు స్కాన్ చేసిన కోడ్ ఉన్న ఫోన్ కాదు.",
  "settings.transfer.failed_incompatible":
    "మీ కొత్త ఫోన్‌లో పాత Airhop ఉంది. దాన్ని అప్‌డేట్ చేసి, మళ్లీ ప్రయత్నించండి.",
  "settings.transfer.failed_canceled": "మీ కొత్త ఫోన్‌లో బదిలీ రద్దు చేయబడింది.",
  "settings.transfer.failed_storage": "మీ కొత్త ఫోన్ అన్నింటినీ సేవ్ చేయలేకపోయింది.",
  "settings.transfer.failed_interrupted": "అన్నీ పంపబడే ముందే కనెక్షన్ తెగిపోయింది.",
  "settings.transfer.unchanged": "ఏదీ తరలించబడలేదు, ఈ ఫోన్ మునుపటిలాగే పనిచేస్తుంది.",
  "settings.transfer.unconfirmed_title": "బదిలీ పూర్తయిందా?",
  "settings.transfer.unconfirmed_body":
    "నిర్ధారణ రాకముందే ఈ ఫోన్ మీ కొత్త ఫోన్‌తో సంబంధం కోల్పోయింది. మీ కొత్త ఫోన్ మీ పేరు చూపిస్తే, ఈ ఫోన్‌ను తుడిచివేయండి. లేకపోతే, దీన్నే ఉపయోగిస్తూ మళ్లీ ప్రయత్నించండి.",
  "settings.transfer.erase_cta": "ఈ ఫోన్‌ను తుడిచివేయి",
  "settings.transfer.keep_cta": "ఈ ఫోన్‌నే ఉపయోగించు",
  "settings.qr.permission_label": "ఫోటో యాక్సెస్",
  "settings.qr.permission_purpose": "మీ QR కోడ్ సేవ్ చేయడానికి",
  "settings.qr.saved": "సేవ్ చేయబడింది",
  "settings.qr.saved_body": "QR కోడ్ మీ ఫోటో లైబ్రరీలో సేవ్ చేయబడింది.",
  "settings.qr.save_failed": "సేవ్ చేయడం సాధ్యం కాలేదు",
  "settings.qr.save_failed_body": "QR కోడ్ సేవ్ చేయడం సాధ్యం కాలేదు. మళ్లీ ప్రయత్నించండి.",
  "settings.qr.share_message": "Airhop లో నన్ను జోడించండి",
  "settings.qr.share_body":
    "Airhop లో నన్ను జోడించండి — ఇంటర్నెట్ లేకుండానే పనిచేసే ప్రైవేట్ మెష్ మెసేజింగ్.",
  "settings.qr.show_short": "QR చూపు",
  "settings.qr.title": "మీ QR కోడ్",
  "settings.qr.note":
    "ఇందులో మీ పబ్లిక్ కీలు ఉన్నాయి, వాటితో ఇతరులు ఎక్కడి నుండైనా మీకు సందేశం పంపవచ్చు. మీరు నమ్మే వ్యక్తులతో మాత్రమే దీన్ని షేర్ చేయండి. మీరు మీ గుర్తింపును తుడిచివేస్తే తప్ప ఇది మారదు.",
  "settings.qr.code_label": "పరిచయ కోడ్",
  "settings.qr.copy_code": "పరిచయ కోడ్ కాపీ చేయి",
  "settings.qr.share": "QR కోడ్ షేర్ చేయి",
  "settings.qr.share_short": "QR షేర్ చేయి",
  "settings.qr.download": "QR కోడ్ డౌన్‌లోడ్ చేయి",
  "settings.qr.download_short": "QR డౌన్‌లోడ్ చేయి",
  "settings.qr.show": "QR కోడ్ చూపు",
  "settings.wipe.trigger": "అత్యవసర తుడిచివేత ప్రారంభించు",
  "settings.wipe.trigger_desc": "నిర్ధారణ లేకుండా వెంటనే తుడిచివేయడానికి మూడుసార్లు నొక్కండి",
  "settings.wipe.title": "అత్యవసర తుడిచివేత",
  "settings.wipe.now": "ఇప్పుడే తుడిచివేయి",
  "settings.wipe.desc": "అన్ని కీలు, సందేశాలు, ecash ను తక్షణమే నాశనం చేస్తుంది",
  "settings.wipe.body":
    "ఇది మీ అన్ని కీలు, సందేశాలు, ecash ను తక్షణమే నాశనం చేస్తుంది. దీన్ని రద్దు చేయడం సాధ్యం కాదు. మీరు గ్యాలరీలో సేవ్ చేసిన ఫోటోలు అక్కడే ఉంటాయి.",
  "settings.wipe.in_progress": "తుడిచివేస్తోంది",
  "settings.wipe.in_progress_body":
    "మీ కీలు, సందేశాలు, ఫైళ్లు నాశనం చేయబడుతున్నాయి. దీనికి కొన్ని సెకన్లు పడుతుంది, యాప్ మూసివేసినా ఇది స్వయంగా పూర్తవుతుంది.",
  "settings.wipe.keys_failed": "కీలను నాశనం చేయడం సాధ్యం కాలేదు",
  "settings.wipe.keys_failed_body":
    "మీ సందేశాలు, పరిచయాలు, వాలెట్ పోయాయి, కానీ పరికరం మీ కీలను విడుదల చేయడానికి నిరాకరించింది. పరికరాన్ని అన్‌లాక్ చేసి, తుడిచివేత పూర్తి చేయడానికి Airhop ను మళ్లీ తెరవండి.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "మమ్మల్ని సంప్రదించండి",
  "settings.help.contact_a11y": "{address} కు ఈమెయిల్ చేయి",
  "settings.help.bug": "బగ్ నివేదించు",
  "settings.help.bug_desc": "GitHub లో సమస్యను నమోదు చేయండి",
  "settings.help.bug_a11y": "GitHub లో బగ్ నివేదించు",
  "settings.help.faq": "తరచుగా అడిగే ప్రశ్నలు",
  "settings.help.faq_desc": "సాధారణ ప్రశ్నలకు సమాధానాలు",
  "settings.help.faq_a11y": "తరచుగా అడిగే ప్రశ్నలు తెరువు",
  "settings.help.terms_desc": "Airhop ను ఎలా ఉపయోగించవచ్చు",
  "settings.help.terms_a11y": "సేవా నిబంధనలు తెరువు",
  "settings.help.privacy_desc": "మేము ఏమి సేకరించమో",
  "settings.help.privacy_a11y": "గోప్యతా విధానం తెరువు",

  // ---- Settings: support ----
  "settings.support.card": "కార్డ్ లేదా UPI",
  "settings.support.card_desc": "నెట్‌బ్యాంకింగ్, వాలెట్‌లు, ప్రపంచవ్యాప్తంగా",
  "settings.support.card_a11y": "కార్డ్, UPI, నెట్‌బ్యాంకింగ్ లేదా వాలెట్ ద్వారా మద్దతు ఇవ్వు",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "నెలవారీ లేదా ఒకసారి, ప్లాట్‌ఫామ్ రుసుము లేదు",
  "settings.support.sponsors_a11y": "GitHub Sponsors ద్వారా మద్దతు ఇవ్వు",
  "settings.support.note":
    "నేను నా ఖాళీ సమయంలో Airhop ను రూపొందిస్తున్నాను. పెట్టుబడిదారులు లేరు, ప్రకటనలు లేవు. ఇది మీకు ఉపయోగకరంగా ఉంటే, మీ సహకారం అభివృద్ధిని కొనసాగించడానికి ఎంతో తోడ్పడుతుంది. ఏదేమైనా ప్రతి ఫీచర్ ఉచితంగానే ఉంటుంది.",

  // ---- Settings: about and version ----
  "settings.about.version": "వెర్షన్",
  "settings.about.version_desc": "ప్రస్తుత రిలీజ్",
  "settings.about.version_a11y": "వెర్షన్ చూసి అప్‌డేట్‌ల కోసం తనిఖీ చేయి",
  "settings.about.release_notes": "రిలీజ్ నోట్స్",
  "settings.about.release_notes_desc": "తాజా రిలీజ్‌లో కొత్తవి",
  "settings.about.release_notes_a11y": "GitHub లో తాజా రిలీజ్ నోట్స్ తెరువు",
  "settings.about.source": "సోర్స్ కోడ్",
  "settings.about.source_a11y": "GitHub లో సోర్స్ కోడ్ తెరువు",
  "settings.about.licenses": "ఓపెన్ సోర్స్ లైసెన్స్‌లు",
  "settings.about.open_repo": "{name} రిపోజిటరీ తెరువు",
  "settings.about.licenses_desc": "థర్డ్-పార్టీ ఓపెన్ సోర్స్ ప్యాకేజీలు",
  "settings.about.licenses_a11y": "థర్డ్-పార్టీ లైసెన్స్‌లు చూడు",
  "settings.version.codename": "కోడ్ పేరు",
  "settings.version.check": "అప్‌డేట్‌ల కోసం తనిఖీ చేయి",
  "settings.version.credit": "{author} {heart} తో రూపొందించారు",
  "settings.version.heart_a11y": "ప్రేమ",
  "settings.version.number": "వెర్షన్ {version}",
  "settings.version.released_under": "{license} కింద విడుదల చేయబడింది",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} పరిమాణం {size}, ఇది {cap} పరిమితి కంటే ఎక్కువ.",
  "transfer.failed.malformed":
    "ఒక అటాచ్‌మెంట్ పాడైపోయి వచ్చింది, దాన్ని తెరవడం సాధ్యం కాలేదు. దాన్ని మళ్లీ పంపమని వారిని అడగండి.",
  "transfer.failed.unsupported_type": "ఈ యాప్ తెరవలేని ఫార్మాట్‌లో ఒక అటాచ్‌మెంట్ వచ్చింది.",
  "transfer.failed.type_mismatch":
    "ఒక అటాచ్‌మెంట్ తిరస్కరించబడింది: అది చెప్పుకున్న ఫైల్ రకానికి దాని కంటెంట్ సరిపోలడం లేదు.",
  "transfer.failed.storage":
    "ఒక అటాచ్‌మెంట్ వచ్చింది కానీ సేవ్ చేయడం సాధ్యం కాలేదు. మీ ఖాళీ స్టోరేజ్‌ను తనిఖీ చేయండి.",
  "transfer.badge.waiting": "వేచి ఉంది · {name}",
  "transfer.badge.sending": "{name} పంపబడుతోంది",
  "transfer.badge.receiving": "{name} స్వీకరించబడుతోంది",
  "transfer.kind.photo": "ఫోటో",
  "transfer.kind.video": "వీడియో",
  "transfer.kind.voice": "వాయిస్ సందేశం",
  "transfer.this.photo": "ఈ ఫోటో",
  "transfer.this.video": "ఈ వీడియో",
  "transfer.this.voice": "ఈ వాయిస్ సందేశం",
  "transfer.this.file": "ఈ ఫైల్",
  "transfer.kind.document": "డాక్యుమెంట్",
  "transfer.kind.voice_preview": "వాయిస్ సందేశం",
  "transfer.kind.photo_preview": "ఫోటో",
  "transfer.kind.video_preview": "వీడియో",
  "transfer.kind.document_preview": "డాక్యుమెంట్",

  // ---- System notifications ----
  "notif.channel.messages": "సందేశాలు",
  "notif.channel.nearby": "సమీప వ్యక్తులు",
  "notif.channel.nearby_desc":
    "మెష్ బ్లూటూత్ పరిధిలో వ్యక్తులను కనుగొన్నప్పుడు అప్పుడప్పుడు వచ్చే నోటిఫికేషన్.",
  "notif.channel.ring": "గంట",
  "notif.channel.ring_desc": "మీకు గంట మోగించడానికి మీరు అనుమతించిన పరిచయాల నుండి అలర్ట్‌లు.",
  "notif.nearby.body": "ఇప్పుడు బ్లూటూత్ పరిధిలో ఉన్నారు. మెష్ తెరవడానికి నొక్కండి.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ఎవరో",
  "notif.notice_urgent": "అత్యవసర నోటీసు · {content}",
  "notif.notice": "నోటీసు · {content}",
  "notif.incoming_file": "వస్తున్న ఫైల్",
  "notif.preview.photo": "📷 ఫోటో",
  "notif.preview.voice": "🎤 వాయిస్ సందేశం",
  "notif.preview.video": "🎥 వీడియో",
  "notif.preview.document": "📄 డాక్యుమెంట్",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "కొత్త సందేశం",
  "notif.hidden.channel": "కొత్త కార్యకలాపం",
  "notif.hidden.mention": "మిమ్మల్ని ప్రస్తావించారు",
  "notif.mention.title": "{sender} మిమ్మల్ని ప్రస్తావించారు",
  "notif.ring.hidden": "గంట",
  "notif.ring.title": "{sender} మీకు గంట మోగిస్తున్నారు",
  "notif.ring.body": "మీ సందేశాలను చూడండి",
  "notif.action.reply": "ప్రత్యుత్తరం",
  "notif.action.send": "పంపు",
  "notif.action.mark_read": "చదివినట్లు గుర్తించు",
  "notif.reply.failed_title": "పంపబడలేదు",
  "notif.reply.failed_body":
    "{chat} కు మీ ప్రత్యుత్తరం పంపబడలేదు. మళ్లీ ప్రయత్నించడానికి చాట్ తెరవండి.",
  "notif.reply.held_title": "పంపడానికి వేచి ఉంది",
  "notif.reply.held_body":
    "Airhop నడుస్తున్నప్పుడు {chat} కు మీ ప్రత్యుత్తరం పంపబడుతుంది.",
  "notif.reply.cut_title": "పాక్షికంగా పంపబడింది",
  "notif.reply.cut_body":
    "{chat} కు మీ ప్రత్యుత్తరం చాలా పొడవుగా ఉంది, కాబట్టి దాని చివరి భాగం పంపబడలేదు.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} నిమిషం క్రితం",
    other: "{count} నిమిషాల క్రితం",
  },
  "format.hours_ago": {
    one: "{count} గంట క్రితం",
    other: "{count} గంటల క్రితం",
  },
  "format.days_ago": {
    one: "{count} రోజు క్రితం",
    other: "{count} రోజుల క్రితం",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} చదవనిది",
    other: "{label}, {count} చదవనివి",
  },
  "a11y.new_count": {
    one: "{label}, {count} కొత్తది",
    other: "{label}, {count} కొత్తవి",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "మరో {count} చూపు",
    other: "మరో {count} చూపు",
  },
  "chat.channels.show_more_a11y": {
    one: "మరో {count} డిఫాల్ట్ ఛానెల్ చూపు",
    other: "మరో {count} డిఫాల్ట్ ఛానెళ్లు చూపు",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} చదవనిది",
    other: "{count} చదవనివి",
  },
  "chat.presence.active": {
    one: "{count} వ్యక్తి యాక్టివ్",
    other: "{count} మంది యాక్టివ్",
  },
  "chat.presence.nearby": {
    one: "{count} వ్యక్తి సమీపంలో",
    other: "{count} మంది సమీపంలో",
  },
  "chat.presence.members": {
    one: "{count} సభ్యులు",
    other: "{count} సభ్యులు",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "ప్రైవేట్ గ్రూప్  ·  {count} సభ్యులు",
    other: "ప్రైవేట్ గ్రూప్  ·  {count} సభ్యులు",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} మిగిలింది",
    other: "{count} మిగిలాయి",
  },
  "chat.thread.queued_more": {
    one: "మరో {count} పంపడానికి వేచి ఉంది",
    other: "మరో {count} పంపడానికి వేచి ఉన్నాయి",
  },
  "chat.thread.across_bridge": {
    one: "బ్రిడ్జ్ ఆవల {count} వ్యక్తి",
    other: "బ్రిడ్జ్ ఆవల {count} మంది",
  },
  "chat.thread.go_back_unread": {
    one: "వెనుకకు వెళ్లు, {count} చదవనిది",
    other: "వెనుకకు వెళ్లు, {count} చదవనివి",
  },
  "chat.thread.notices_new": {
    one: "ఈ ఛానెల్ నోటీసులు, {count} కొత్తది",
    other: "ఈ ఛానెల్ నోటీసులు, {count} కొత్తవి",
  },
  "chat.thread.jump_latest_new": {
    one: "తాజా సందేశానికి వెళ్లు, {count} కొత్తది",
    other: "తాజా సందేశానికి వెళ్లు, {count} కొత్తవి",
  },
  "chat.board.urgent_many": {
    one: "{count} కొత్త అత్యవసర నోటీసు · నోటీసులు తెరవండి",
    other: "{count} కొత్త అత్యవసర నోటీసులు · నోటీసులు తెరవండి",
  },
  "chat.select.count": {
    one: "{count} ఎంచుకోబడింది",
    other: "{count} ఎంచుకోబడ్డాయి",
  },
  "chat.select.forward": {
    one: "{count} సందేశాన్ని ఫార్వర్డ్ చేయి",
    other: "{count} సందేశాలను ఫార్వర్డ్ చేయి",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{count} సభ్యులలో {reachable} మందిని చేరుకోవచ్చు",
    other: "{count} సభ్యులలో {reachable} మందిని చేరుకోవచ్చు",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} వ్యక్తి మాట్లాడుతున్నారు",
    other: "{count} మంది మాట్లాడుతున్నారు",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} జోడించు",
    other: "{count} జోడించు",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} గంటలో తొలగిపోతుంది",
    other: "{count} గంటల్లో తొలగిపోతుంది",
  },
  "chat.notices.fades_in_days": {
    one: "{count} రోజులో తొలగిపోతుంది",
    other: "{count} రోజుల్లో తొలగిపోతుంది",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "ఈ జాబితాలో {count} నోటిఫికేషన్ ఉంది. క్లియర్ చేస్తే అది ఇక్కడి నుండి మాత్రమే తీసివేయబడుతుంది, సందేశం దాని సంభాషణలో చదవనిదిగానే ఉంటుంది. అన్నీ చదివినట్లు గుర్తిస్తే రెండూ క్లియర్ అవుతాయి.",
    other:
      "ఈ జాబితాలో {count} నోటిఫికేషన్‌లు ఉన్నాయి. క్లియర్ చేస్తే అవి ఇక్కడి నుండి మాత్రమే తీసివేయబడతాయి, సందేశాలు వాటి సంభాషణలలో చదవనివిగానే ఉంటాయి. అన్నీ చదివినట్లు గుర్తిస్తే రెండూ క్లియర్ అవుతాయి.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} నోటిఫికేషన్ క్లియర్ చేయి",
    other: "{count} నోటిఫికేషన్‌లన్నీ క్లియర్ చేయి",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "పబ్లిక్ గది ఒకే వ్యక్తి నుండి వరుసగా {count} సందేశాన్ని మాత్రమే చూపుతుంది, కాబట్టి మిగతావి పోతాయి. ఒకసారికి తక్కువ ఫార్వర్డ్ చేయండి.",
    other:
      "పబ్లిక్ గది ఒకే వ్యక్తి నుండి వరుసగా {count} సందేశాలను మాత్రమే చూపుతుంది, కాబట్టి మిగతావి పోతాయి. ఒకసారికి తక్కువ ఫార్వర్డ్ చేయండి.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "మెష్ బ్రిడ్జ్ ఆన్ · బ్రిడ్జ్ ఆవల {count} వ్యక్తి",
    other: "మెష్ బ్రిడ్జ్ ఆన్ · బ్రిడ్జ్ ఆవల {count} మంది",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "పరిధిలో {count} వ్యక్తి",
    other: "పరిధిలో {count} మంది",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} అంచె దూరంలో",
    other: "{count} అంచెల దూరంలో",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "రుసుములు చివరిసారిగా {count} రోజు క్రితం తనిఖీ చేయబడ్డాయి. ఆ తర్వాత ఈ టంకశాల రుసుము పెంచి ఉంటే, పంపడానికి కొంచెం ఎక్కువ ఖర్చు కావచ్చు.",
    other:
      "రుసుములు చివరిసారిగా {count} రోజుల క్రితం తనిఖీ చేయబడ్డాయి. ఆ తర్వాత ఈ టంకశాల రుసుము పెంచి ఉంటే, పంపడానికి కొంచెం ఎక్కువ ఖర్చు కావచ్చు.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "బ్యాలెన్స్ {count} టంకశాలలో విభజించబడి ఉంది. దాన్ని ఒకదానికి తరలించండి.",
    other: "బ్యాలెన్స్ {count} టంకశాలలలో విభజించబడి ఉంది. దాన్ని ఒకదానికి తరలించండి.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} నిర్ధారించబడలేదు",
    other: "{count} నిర్ధారించబడలేదు",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} లో {count} చెల్లింపు ఇంకా పూర్తి కాలేదు. టంకశాలను తీసివేస్తే, అది ఇంకా తిరిగి తెచ్చేదానితో సహా, ఆ చెల్లింపు వదులుకోబడుతుంది.",
    other:
      "{mint} లో {count} చెల్లింపులు ఇంకా పూర్తి కాలేదు. టంకశాలను తీసివేస్తే, అవి ఇంకా తిరిగి తెచ్చేదానితో సహా, ఆ చెల్లింపులు వదులుకోబడతాయి.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "చెల్లింపు కోసం {count} టాప్ అప్ వేచి ఉంది. యాప్ తెరిచిన ప్రతిసారీ మళ్లీ తనిఖీ చేయబడుతుంది.",
    other: "చెల్లింపు కోసం {count} టాప్ అప్‌లు వేచి ఉన్నాయి. యాప్ తెరిచిన ప్రతిసారీ మళ్లీ తనిఖీ చేయబడతాయి.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} నుండి ఖర్చు చేయని {count} నాణెం పునరుద్ధరించబడింది.",
    other: "{mints} నుండి ఖర్చు చేయని {count} నాణేలు పునరుద్ధరించబడ్డాయి.",
  },
  "wallet.backup.already_held": {
    one: "కనుగొన్న {count} నాణెం ఇప్పటికే ఈ వాలెట్‌లో ఉంది, కాబట్టి మళ్లీ లెక్కించబడలేదు.",
    other: "కనుగొన్న {count} నాణేలు ఇప్పటికే ఈ వాలెట్‌లో ఉన్నాయి, కాబట్టి మళ్లీ లెక్కించబడలేదు.",
  },
  "wallet.backup.already_spent": {
    one: "{count} నాణెం కనుగొనబడింది కానీ ఇప్పటికే ఖర్చయింది, కాబట్టి ఏదీ జమ కాలేదు. ఇది సాధారణం: మీరు ఎప్పుడైనా ఖర్చు చేసిన ప్రతి నాణెం టంకశాల ఉంచే రికార్డులలో ఇప్పటికీ కనిపిస్తుంది.",
    other:
      "{count} నాణేలు కనుగొనబడ్డాయి కానీ ఇప్పటికే ఖర్చయ్యాయి, కాబట్టి ఏదీ జమ కాలేదు. ఇది సాధారణం: మీరు ఎప్పుడైనా ఖర్చు చేసిన ప్రతి నాణెం టంకశాల ఉంచే రికార్డులలో ఇప్పటికీ కనిపిస్తుంది.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} నాణెం ఇప్పటికే ఖర్చయింది, అది తీసివేయబడింది.",
    other: "{count} నాణేలు ఇప్పటికే ఖర్చయ్యాయి, అవి తీసివేయబడ్డాయి.",
  },
  "wallet.activity.show_more": {
    one: "మరో {count} చూపు",
    other: "మరో {count} చూపు",
  },
  "wallet.activity.show_more_a11y": {
    one: "మరో {count} చెల్లింపు చూపు",
    other: "మరో {count} చెల్లింపులు చూపు",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} సెకను",
    other: "{count} సెకన్లు",
  },
  "settings.general.retention_days": {
    one: "{count} రోజు",
    other: "{count} రోజులు",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max} లో {count} జోడించబడింది",
    other: "{max} లో {count} జోడించబడ్డాయి",
  },
  "settings.network.relay_limit": {
    one: "మీరు {count} రిలే జోడించవచ్చు. మరొకటి జోడించడానికి దాన్ని తీసివేయండి.",
    other: "మీరు {count} రిలేలు జోడించవచ్చు. మరొకటి జోడించడానికి ఒకదాన్ని తీసివేయండి.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} రేడియో లింక్ తెరిచి ఉంది",
    other: "{count} రేడియో లింక్‌లు తెరిచి ఉన్నాయి",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} బదిలీ",
    other: "{count} బదిలీలు",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} శాతం. సంభాషణ తెరువు.",
    other: "{label}, {count} శాతం. సంభాషణ తెరువు.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "సమీపంలో ఒకరు ఉన్నారు",
    one: "సమీపంలో {count} వ్యక్తి ఉన్నారు",
    other: "సమీపంలో {count} మంది ఉన్నారు",
  },
};

export const te = { strings, plurals };

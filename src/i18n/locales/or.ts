// or: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ପଛକୁ",
  "common.close": "ବନ୍ଦ କରନ୍ତୁ",
  "common.cancel": "ବାତିଲ କରନ୍ତୁ",
  "common.ok": "ଠିକ ଅଛି",
  "common.done": "ହୋଇଗଲା",
  "common.continue": "ଜାରି ରଖନ୍ତୁ",
  "common.try_again": "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
  "common.camera_failed": "କ୍ୟାମେରା ଖୋଲିପାରିଲା ନାହିଁ",
  "common.add": "ଯୋଗ କରନ୍ତୁ",
  "common.remove": "କାଢ଼ି ଦିଅନ୍ତୁ",
  "common.delete": "ଡିଲିଟ କରନ୍ତୁ",
  "common.copy": "କପି କରନ୍ତୁ",
  "common.copied": "କପି ହେଲା",
  "common.share": "ସେୟାର କରନ୍ତୁ",
  "common.settings": "ସେଟିଂସ",
  "common.on": "ଚାଲୁ",
  "common.off": "ବନ୍ଦ",

  // ---- Dates ----
  "format.today": "ଆଜି",
  "format.yesterday": "ଗତକାଲି",
  "format.just_now": "ଏବେ ଏବେ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ଚାଟ",
  "nav.tab.mesh": "ମେସ",
  "nav.tab.wallet": "ୱାଲେଟ",
  "nav.tab.profile": "ଆପଣ",
  "a11y.tab.new_peers": "{label}, ପାଖରେ ଜଣେ ନୂଆ ଲୋକ",
  "nav.notifications": "ବିଜ୍ଞପ୍ତି",
  "chat.subtab.channels": "ଚ୍ୟାନେଲ",
  "chat.subtab.direct": "ସିଧା",
  "chat.subtab.dms": "ସିଧା ମେସେଜ",
  "chat.search.placeholder": "ଚାଟ ସନ୍ଧାନ କରନ୍ତୁ…",
  "chat.search.a11y": "ଚାଟ ଓ ମେସେଜ ସନ୍ଧାନ କରନ୍ତୁ",
  "chat.search.close": "ସନ୍ଧାନ ବନ୍ଦ କରନ୍ତୁ",
  "chat.search.clear": "ସନ୍ଧାନ ଖାଲି କରନ୍ତୁ",
  "chat.filter.a11y": "ଚାଟ ଫିଲ୍ଟର କରନ୍ତୁ",
  "chat.filter.all": "ସବୁ",
  "chat.filter.unread": "ପଢ଼ାଯାଇନଥିବା",
  "chat.filter.groups": "ଗ୍ରୁପ",
  "chat.filter.verified": "ଯାଞ୍ଚିତ",
  "chat.filter.nearby": "ପାଖରେ",
  "chat.filter.private": "ଗୋପନ",
  "chat.filter.none": "ଏହି ଫିଲ୍ଟର ସହ କୌଣସି ଚାଟ ମେଳ ଖାଉନାହିଁ",
  "mesh.view.radar": "ରାଡାର ଭ୍ୟୁ",
  "mesh.view.list": "ତାଲିକା ଭ୍ୟୁ",
  "mesh.view.radar_short": "ରାଡାର",
  "mesh.view.list_short": "ତାଲିକା",

  // ---- Legal document names ----
  "legal.last_updated": "ଶେଷ ଅପଡେଟ: {date}",
  "legal.terms": "ସେବା ସର୍ତ୍ତାବଳୀ",
  "legal.privacy": "ଗୋପନୀୟତା ନୀତି",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ଗୋପନ ମେସ ଯୋଗାଯୋଗ",
  "onboarding.welcome.cta": "ଆରମ୍ଭ କରନ୍ତୁ",
  "onboarding.welcome.cta_hint": "ଜାରି ରଖିବାକୁ ତଳେ ଥିବା ସର୍ତ୍ତାବଳୀରେ ସହମତ ହୁଅନ୍ତୁ",
  "onboarding.welcome.consent_a11y": "ସେବା ସର୍ତ୍ତାବଳୀ ଓ ଗୋପନୀୟତା ନୀତିରେ ସହମତ ହୁଅନ୍ତୁ",
  "onboarding.welcome.open_terms": "ସେବା ସର୍ତ୍ତାବଳୀ ଖୋଲନ୍ତୁ",
  "onboarding.welcome.open_privacy": "ଗୋପନୀୟତା ନୀତି ଖୋଲନ୍ତୁ",
  "onboarding.welcome.consent":
    "{cta} ଟ୍ୟାପ କରି ଆପଣ ଆମର {terms} ଏବଂ {privacy} ସହ ସହମତ ହେଉଛନ୍ତି।",
  "onboarding.welcome.transfer": "ଅନ୍ୟ ଫୋନରୁ ସ୍ଥାନାନ୍ତର କରନ୍ତୁ",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "ଆପଣଙ୍କ ପରିଚୟ ତିଆରି ହେଉଛି",
  "onboarding.identity.body":
    "ଏହି ଡିଭାଇସରେ ଆପଣଙ୍କ କ୍ରିପ୍ଟୋଗ୍ରାଫିକ କୀଗୁଡ଼ିକ ତିଆରି ହେଉଛି।\nକିଛି ବି କୌଣସି ସ୍ଥାନକୁ ପଠାଯାଏ ନାହିଁ।",
  "onboarding.identity.failed_heading": "ଆପଣଙ୍କ କୀଗୁଡ଼ିକ ତିଆରି ହୋଇପାରିଲା ନାହିଁ",
  "onboarding.identity.failed_body":
    "ଏହି ଡିଭାଇସ Airhop ଆପକୁ ସେଗୁଡ଼ିକ ସୁରକ୍ଷିତ ଭାବେ ରଖିବାକୁ ଦେଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କ ଫୋନ ରିଷ୍ଟାର୍ଟ କରି Airhop ପୁଣି ଖୋଲନ୍ତୁ।",
  "onboarding.identity.steps_list_a11y":
    "ପଦକ୍ଷେପ: {first}। {second}। {third}। {fourth}।",
  "onboarding.identity.step.x25519": "X25519 ସ୍ଥାୟୀ କୀ ଯୋଡ଼ା ତିଆରି ହେଉଛି",
  "onboarding.identity.step.ed25519": "Ed25519 ସ୍ୱାକ୍ଷର କୀ ଯୋଡ଼ା ତିଆରି ହେଉଛି",
  "onboarding.identity.step.keychain": "OS କୀଚେନରେ କୀଗୁଡ଼ିକ ରଖାଯାଉଛି",
  "onboarding.identity.step.peer_id": "ପିଅର ID ବାହାର କରାଯାଉଛି",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "ମେସରେ ଆପଣଙ୍କ ନାମ",
  "onboarding.username.peer_id": "ପିଅର ID",
  "onboarding.username.card_full_a11y":
    "ମେସରେ ଆପଣଙ୍କ ନାମ {username}। ପିଅର ID {peerID}। ଆଲଗୋରିଦମ: {algorithm}। ଷ୍ଟୋରେଜ: {storage}। ଆକାଉଣ୍ଟ ଆବଶ୍ୟକ: {account}।",
  "onboarding.username.explanation":
    "ଏହି ୟୁଜରନେମ ଆପଣଙ୍କ ପବ୍ଲିକ କୀରୁ ନିର୍ଦ୍ଦିଷ୍ଟ ନିୟମରେ ବାହାର କରାଯାଏ। ଆପଣଙ୍କ ପିଅର ID ଦେଖୁଥିବା ପ୍ରତ୍ୟେକ ଡିଭାଇସରେ ଏହା ସମାନ ରହେ।",
  "onboarding.username.cta": "Airhop ଖୋଲନ୍ତୁ",
  "onboarding.username.prop.algorithm": "ଆଲଗୋରିଦମ",
  "onboarding.username.prop.storage": "ଷ୍ଟୋରେଜ",
  "onboarding.username.prop.storage_value": "କେବଳ OS କୀଚେନ",
  "onboarding.username.prop.account": "ଆକାଉଣ୍ଟ ଆବଶ୍ୟକ",
  "onboarding.username.prop.account_value": "ନାହିଁ",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "ଅନ୍ୟ ଫୋନରୁ ସ୍ଥାନାନ୍ତର",
  "onboarding.transfer.preparing": "ପ୍ରସ୍ତୁତ ହେଉଛି",
  "onboarding.transfer.scan_heading": "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ ଏହି କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "onboarding.transfer.step_open": "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ Airhop ଖୋଲନ୍ତୁ",
  "onboarding.transfer.step_go": "“{tab}” ଟ୍ୟାବକୁ ଯାଆନ୍ତୁ, ତାପରେ “{row}” ବାଛନ୍ତୁ",
  "onboarding.transfer.step_scan": "ଏହାକୁ ଏହି କୋଡ ଆଡ଼କୁ ଧରନ୍ତୁ",
  "onboarding.transfer.network_note":
    "ଦୁଇଟି ଫୋନ ଏକା ୱାଇ-ଫାଇ କିମ୍ବା ହଟସ୍ପଟରେ ଥିବା ଦରକାର। କିଛି ବି ଇଣ୍ଟରନେଟ ଦେଇ ଯାଏ ନାହିଁ।",
  "onboarding.transfer.qr_a11y":
    "ସ୍ଥାନାନ୍ତର କୋଡ। ଆପଣଙ୍କ ପୁରୁଣା ଫୋନର Airhop ଆପରେ ଏହାକୁ ସ୍କାନ କରନ୍ତୁ।",
  "onboarding.transfer.offline_title": "ୱାଇ-ଫାଇ ସହ ସଂଯୋଗ କରନ୍ତୁ",
  "onboarding.transfer.offline_body":
    "ଦୁଇଟି ଫୋନକୁ ଏକା ୱାଇ-ଫାଇରେ ରଖନ୍ତୁ, କିମ୍ବା ଗୋଟିଏରେ ହଟସ୍ପଟ ଚାଲୁ କରି ଅନ୍ୟଟିରୁ ସେଥିରେ ଯୋଗ ଦିଅନ୍ତୁ। ଇଣ୍ଟରନେଟ ଦରକାର ନାହିଁ।",
  "onboarding.transfer.incoming": "ସ୍ଥାନାନ୍ତର ହେଉଛି: {name}",
  "onboarding.transfer.confirm_title": "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନ ଦେଖନ୍ତୁ",
  "onboarding.transfer.confirm_body":
    "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ ଏହି ସମାନ ଶବ୍ଦଗୁଡ଼ିକ ଦେଖାଯିବା ଉଚିତ। ଯଦି ଭିନ୍ନ ଶବ୍ଦ ଦେଖାଏ, କିମ୍ବା କିଛି ନ ଦେଖାଏ, ତେବେ ବାତିଲ କରନ୍ତୁ।",
  "onboarding.transfer.confirm_cta": "ସେଗୁଡ଼ିକ ମେଳ ଖାଉଛି",
  "onboarding.transfer.waiting_old": "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ “{action}” ଟ୍ୟାପ କରନ୍ତୁ",
  "onboarding.transfer.receiving": "ଗ୍ରହଣ ହେଉଛି {percent}%",
  "onboarding.transfer.saving": "ଏହି ଫୋନରେ ସେଭ ହେଉଛି",
  "onboarding.transfer.releasing": "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ ଶେଷ ହେଉଛି",
  "onboarding.transfer.keep_open":
    "ଏହା ଶେଷ ନ ହେବା ପର୍ଯ୍ୟନ୍ତ ଦୁଇଟି ଫୋନରେ ଆପ ଖୋଲା ରଖନ୍ତୁ।",
  "onboarding.transfer.check_title": "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନ ଦେଖନ୍ତୁ",
  "onboarding.transfer.check_body":
    "ସବୁକିଛି ଏହି ଫୋନରେ ଅଛି। ଜାରି ରଖିବା ପୂର୍ବରୁ, ଆପଣଙ୍କ ପୁରୁଣା ଫୋନ ଲିଭାଯାଇଛି ବୋଲି ଦେଖାଉଛି କି ନାହିଁ ନିଶ୍ଚିତ କରନ୍ତୁ, କିମ୍ବା ସେଥିରେ “ଏହି ଫୋନ ଲିଭାନ୍ତୁ” ବାଛନ୍ତୁ।",
  "onboarding.transfer.failed_title": "ସ୍ଥାନାନ୍ତର ଶେଷ ହେଲା ନାହିଁ",
  "onboarding.transfer.failed_canceled":
    "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ ସ୍ଥାନାନ୍ତର ବାତିଲ କରାଗଲା। ଏଠାରେ କିଛି ସେଭ ହୋଇନାହିଁ।",
  "onboarding.transfer.failed_interrupted":
    "ସଂଯୋଗ ବିଚ୍ଛିନ୍ନ ହେଲା। ଏଠାରେ କିଛି ସେଭ ହୋଇନାହିଁ।",
  "onboarding.transfer.failed_storage":
    "ଯାହା ଆସିଲା ତାହା ଏହି ଫୋନ ସେଭ କରିପାରିଲା ନାହିଁ, ତେଣୁ କିଛି ରଖାଗଲା ନାହିଁ।",
  "onboarding.transfer.failed_incompatible":
    "ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରେ Airhop ଆପର ନୂଆ ସଂସ୍କରଣ ଚାଲୁଛି। ଏହି ଫୋନ ଅପଡେଟ କରନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "onboarding.transfer.failed_unavailable":
    "ଏହି ଫୋନ ସ୍ଥାନୀୟ ନେଟୱାର୍କ ସଂଯୋଗ ଖୋଲିପାରୁନାହିଁ।",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop ଆପକୁ ସ୍ୱାଗତ!",
  "onboarding.hello.p1":
    "Airhop ହେଉଛି bitchat ଉପରେ ତିଆରି ଏକ ସ୍ୱାଧୀନ, ଓପନ ସୋର୍ସ ସାଇଡ ପ୍ରୋଜେକ୍ଟ। ଏହା bitchat ପ୍ରୋଜେକ୍ଟ ସହ ଜଡ଼ିତ ନୁହେଁ କିମ୍ବା ସେମାନଙ୍କ ଦ୍ୱାରା ସମର୍ଥିତ ନୁହେଁ, ଏବଂ କୌଣସି ବିଦ୍ୟମାନ ଆପ ବା ସେବାର ନକଲ ନୁହେଁ, ବରଂ ଏହା ଏପରି କିଛି ଯାହା ମୁଁ ତିଆରି କରି ସମୁଦାୟ ସହ ସେୟାର କରିବାକୁ ଭଲ ପାଏ।",
  "onboarding.hello.p2":
    "ଏହା ପ୍ରଥମ iOS ଓ Android ରିଲିଜ, ତେଣୁ ମୁଁ ବନ୍ଧୁମାନଙ୍କ ସହ ପରୀକ୍ଷା କରିଥିଲେ ବି ଆପଣ ହୁଏତ କିଛି ବଗ ଦେଖିବେ। ଯଦି ଦେଖନ୍ତି, କିମ୍ବା କୌଣସି ଫିଚର ପାଇଁ ଆପଣଙ୍କ ପାଖରେ ଧାରଣା ଥାଏ, ମୁଁ ଆପଣଙ୍କଠାରୁ ଶୁଣିବାକୁ ଚାହିଁବି। {github} ସାଇଟରେ ଏକ ଇସୁ ଖୋଲନ୍ତୁ କିମ୍ବା {email} ଠିକଣାରେ ମୋତେ ଇମେଲ ପଠାନ୍ତୁ।",
  "onboarding.hello.p3":
    "ଯଦି Airhop ଆପଣଙ୍କ ପାଇଁ ଉପଯୋଗୀ, ତେବେ {github} ସାଇଟରେ ଏକ ଷ୍ଟାର ଦିଅନ୍ତୁ କିମ୍ବା {store} ଆପରେ ଏକ ସମୀକ୍ଷା ଲେଖନ୍ତୁ। ଏହା ଅଧିକ ଲୋକଙ୍କୁ ପ୍ରୋଜେକ୍ଟଟି ଖୋଜିବାରେ ସାହାଯ୍ୟ କରେ। ଚେଷ୍ଟା କରିଥିବାରୁ ଧନ୍ୟବାଦ!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ଆପଣଙ୍କ ଫୋନ ପଚାରିବା ପୂର୍ବରୁ",
  "onboarding.primer.lede": "ପ୍ରତ୍ୟେକଟି କଣ କରେ, ଏବଂ କଣ କରେ ନାହିଁ, ତାହା ଏଠାରେ ଅଛି।",
  "onboarding.primer.bluetooth.title": "ବ୍ଲୁଟୁଥ",
  "onboarding.primer.bluetooth.body":
    "ପାଖରେ ଥିବା ଡିଭାଇସ ଖୋଜେ ଏବଂ ସେଗୁଡ଼ିକ ମଧ୍ୟରେ ମେସେଜ ଆଗକୁ ପଠାଏ। ଏହା ମେସ ନେଟୱାର୍କ ତିଆରି କରେ ଏବଂ ଇଣ୍ଟରନେଟ ସଂଯୋଗ ବିନା କାମ କରେ।",
  "onboarding.primer.location.title": "ଲୋକେସନ",
  "onboarding.primer.location.body":
    "ଆପଣଙ୍କୁ ଗଳିଠାରୁ ଅଞ୍ଚଳ ପର୍ଯ୍ୟନ୍ତ ପାଖ ଏଲାକାର ଚ୍ୟାନେଲରେ ରଖେ। Airhop କେବେ ବି ଆପଣଙ୍କୁ ଟ୍ରାକ କରେ ନାହିଁ, ଏବଂ ଆପଣଙ୍କ ସଠିକ ଲୋକେସନ କେବେ ବି ଆପଣଙ୍କ ଡିଭାଇସ ଛାଡ଼େ ନାହିଁ।",
  "onboarding.primer.notifications.title": "ବିଜ୍ଞପ୍ତି",
  "onboarding.primer.notifications.body":
    "ଆପ ବନ୍ଦ ଥିଲେ ବି ନୂଆ ମେସେଜ ପାଇଁ ଆଲର୍ଟ ପାଆନ୍ତୁ। ବିଜ୍ଞପ୍ତିଗୁଡ଼ିକ ଆପଣଙ୍କ ଡିଭାଇସରେ ହିଁ ତିଆରି ହୁଏ, କୌଣସି ସର୍ଭରର ଭୂମିକା ନାହିଁ।",
  "onboarding.primer.footnote":
    "ଆପଣ ମନା କରିପାରିବେ। ମେସେଜଗୁଡ଼ିକ ତଥାପି ଇଣ୍ଟରନେଟ ଦେଇ ଯାଏ, ଏବଂ ଆପଣ ପରେ ସେଟିଂସରେ ମତ ବଦଳାଇପାରିବେ।",
  "onboarding.primer.cta_a11y": "ଅନୁମତି ଅନୁରୋଧକୁ ଜାରି ରଖନ୍ତୁ",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ବ୍ଲୁଟୁଥ ଆକ୍ସେସ",
  "permission.bluetooth.purpose": "ମେସ ମାଧ୍ୟମରେ ପାଖରେ ଥିବା ଡିଭାଇସ ଖୋଜିବା",
  "permission.location.label": "ଲୋକେସନ ଆକ୍ସେସ",
  "permission.location.purpose": "ବ୍ଲୁଟୁଥ ପରିସର ବାହାରେ ସ୍ଥାନ ଚ୍ୟାନେଲରେ ପହଞ୍ଚିବା",
  "permission.open_settings": "ସେଟିଂସ ଖୋଲନ୍ତୁ",
  "permission.not_now": "ଏବେ ନୁହେଁ",
  "permission.blocked_title": "{label} ବନ୍ଦ ଅଛି",
  "permission.blocked_body": "{purpose} ପାଇଁ ସେଟିଂସରେ ଏହାକୁ ଚାଲୁ କରନ୍ତୁ।",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "କିଛି ଭୁଲ ହୋଇଗଲା",
  "error.boundary.body":
    "Airhop ଆପରେ ଏକ ଅପ୍ରତ୍ୟାଶିତ ସମସ୍ୟା ହେଲା ଏବଂ ଏହା ଯାହା ଦେଖାଉଥିଲା ତାହା ବନ୍ଦ କରିବାକୁ ପଡ଼ିଲା।",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ଆପଣଙ୍କ କୀଗୁଡ଼ିକ ଖୋଲିପାରୁନାହିଁ",
  "launch.keys_unreadable_body":
    "ଆପଣଙ୍କ ଫୋନ Airhop ଆପର କୀଗୁଡ଼ିକ ଅନଲକ କଲା ନାହିଁ। ଫୋନ ଅନଲକ କରନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "launch.start_over": "ଲିଭାଇ ନୂଆରୁ ଆରମ୍ଭ କରନ୍ତୁ",
  "launch.start_over_confirm_title": "ଏହି ଫୋନରୁ ସବୁ ଲିଭାଇବେ?",
  "launch.start_over_confirm_body":
    "ଏହି ଫୋନରେ ଥିବା ଆପଣଙ୍କ ପରିଚୟ, ମେସେଜ, ଯୋଗାଯୋଗ ଓ ୱାଲେଟ ନଷ୍ଟ ହୋଇଯିବ, ଏବଂ ଆପଣ ନୂଆ ବ୍ୟକ୍ତି ଭାବେ ପୁଣି ଆରମ୍ଭ କରିବେ। ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",

  // ---- App lock ----
  "lock.title": "Airhop ଲକ ଅଛି",
  "lock.body": "ଆପଣଙ୍କ ଫୋନର ସ୍କ୍ରିନ ଲକ ଦ୍ୱାରା ଏହାକୁ ଅନଲକ କରନ୍ତୁ।",
  "lock.unlock": "ଅନଲକ କରନ୍ତୁ",
  "lock.auth_prompt": "Airhop ଖୋଲିବାକୁ ଏହା ଆପଣ ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ",

  // ---- Chats: channel list ----
  "chat.channels.default": "ଡିଫଲ୍ଟ ଚ୍ୟାନେଲ",
  "chat.channels.yours": "ଆପଣଙ୍କ ଚ୍ୟାନେଲ",
  "chat.channels.none": "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଚ୍ୟାନେଲ ନାହିଁ",
  "chat.channels.none_hint":
    "ଯୋଗ ଦେବା କିମ୍ବା ନୂଆ ତିଆରି କରିବା ପାଇଁ ଉପରେ {plus} ଟ୍ୟାପ କରନ୍ତୁ।",
  "chat.channels.none_desc":
    "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଚ୍ୟାନେଲ ନାହିଁ। ଯୋଗ ଦେବା କିମ୍ବା ନୂଆ ତିଆରି କରିବା ପାଇଁ ହେଡରରେ ଥିବା ଯୋଗ ବଟନ ବ୍ୟବହାର କରନ୍ତୁ।",
  "chat.channels.show_fewer": "କମ ଡିଫଲ୍ଟ ଚ୍ୟାନେଲ ଦେଖାନ୍ତୁ",
  "chat.channels.show_less": "କମ ଦେଖାନ୍ତୁ",
  "chat.channels.info": "ଚ୍ୟାନେଲ ସୂଚନା",
  "chat.channels.pin": "ଚ୍ୟାନେଲ ପିନ କରନ୍ତୁ",
  "chat.channels.unpin": "ଚ୍ୟାନେଲ ଅନପିନ କରନ୍ତୁ",
  "chat.channels.mute": "ଚ୍ୟାନେଲ ମ୍ୟୁଟ କରନ୍ତୁ",
  "chat.channels.unmute": "ଚ୍ୟାନେଲ ଅନମ୍ୟୁଟ କରନ୍ତୁ",
  "chat.channels.leave": "ଚ୍ୟାନେଲ ଛାଡ଼ନ୍ତୁ",
  "chat.channels.leave_confirm": "ଛାଡ଼ନ୍ତୁ",
  "chat.channels.clear_body":
    "{name} ଚ୍ୟାନେଲର ସବୁ ମେସେଜ ଡିଲିଟ କରିବେ? ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",
  "chat.channels.leave_body":
    "{name} ଚ୍ୟାନେଲ ଛାଡ଼ିବେ? ଆପଣ ଏହାର ମେସେଜ ପାଇବା ବନ୍ଦ କରିବେ, ଏବଂ ଏହାର ଇତିହାସ ଏହି ଡିଭାଇସରୁ କାଢ଼ି ଦିଆଯିବ।",
  "chat.channels.more_options": "{name} ପାଇଁ ଅଧିକ ବିକଳ୍ପ",
  "chat.channels.row_hint": "ଅଧିକ ବିକଳ୍ପ ପାଇଁ ଦୁଇଥର ଟ୍ୟାପ କରି ଧରି ରଖନ୍ତୁ",
  "chat.channels.teleported_tag": "{level}  ·  ଦୂରରୁ",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ଚାଟ ଖାଲି କରନ୍ତୁ",
  "chat.dm.remove_contact": "ଯୋଗାଯୋଗ କାଢ଼ି ଦିଅନ୍ତୁ",
  "chat.dm.block": "ଏହି ଲୋକଙ୍କୁ ବ୍ଲକ କରନ୍ତୁ",
  "chat.dm.block_confirm": "ବ୍ଲକ କରନ୍ତୁ",
  "chat.dm.delete": "ଚାଟ ଡିଲିଟ କରନ୍ତୁ",
  "chat.dm.delete_body":
    "ଏହା ଆପଣଙ୍କ ତାଲିକାରୁ କଥାବାର୍ତ୍ତା କାଢ଼ି ଦିଏ ଏବଂ ଏହାର ମେସେଜଗୁଡ଼ିକ ଡିଲିଟ କରେ। ଯୋଗାଯୋଗଟି ରହିବ, ଏବଂ ସେମାନଙ୍କଠାରୁ ନୂଆ ମେସେଜ ଆସିଲେ ଏକ ନୂଆ ଚାଟ ଆରମ୍ଭ ହେବ।",
  "chat.dm.in_range": "ପରିସର ଭିତରେ",
  "chat.dm.row_hint": "ଅଧିକ ବିକଳ୍ପ ପାଇଁ ଦୁଇଥର ଟ୍ୟାପ କରି ଧରି ରଖନ୍ତୁ",
  "chat.dm.none": "କୌଣସି ସିଧା ମେସେଜ ନାହିଁ",
  "chat.dm.none_desc":
    "ଏକ ଏନକ୍ରିପ୍ଟେଡ ସିଧା ଚାଟ ଆରମ୍ଭ କରିବାକୁ “ମେସ” ଟ୍ୟାବକୁ ଯାଇ ଜଣେ ଲୋକଙ୍କ ଉପରେ ଟ୍ୟାପ କରନ୍ତୁ।",
  "chat.dm.contact_info": "ଯୋଗାଯୋଗ ସୂଚନା",
  "chat.group.info": "ଗ୍ରୁପ ସୂଚନା",
  "chat.dm.pin": "ଚାଟ ପିନ କରନ୍ତୁ",
  "chat.dm.unpin": "ଚାଟ ଅନପିନ କରନ୍ତୁ",
  "chat.dm.mute": "ଚାଟ ମ୍ୟୁଟ କରନ୍ତୁ",
  "chat.dm.unmute": "ଚାଟ ଅନମ୍ୟୁଟ କରନ୍ତୁ",
  "chat.dm.clear_body": "{name} ସହ ସବୁ ମେସେଜ ଡିଲିଟ କରିବେ? ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",
  "chat.dm.remove_contact_body":
    "ଯୋଗାଯୋଗରୁ {name} କାଢ଼ିବେ? ଏହା କଥାବାର୍ତ୍ତା ଡିଲିଟ କରେ ଏବଂ ଯୋଗାଯୋଗଟି ଭୁଲିଯାଏ। ସେମାନେ ପୁଣି ମେସେଜ କଲେ ତଥାପି ଆପଣଙ୍କ ପାଖରେ ପହଞ୍ଚିପାରିବେ।",
  "chat.dm.block_body":
    "{name} ବ୍ଲକ କରିବେ? ସେମାନେ ପାଖରେ ଥିଲେ ବି ଆପଣ ସେମାନଙ୍କୁ “ମେସ” ଟ୍ୟାବରେ ଦେଖିବେ ନାହିଁ କିମ୍ବା ସେମାନଙ୍କଠାରୁ ମେସେଜ ପାଇବେ ନାହିଁ।",
  "chat.dm.more_options": "{name} ପାଇଁ ଅଧିକ ବିକଳ୍ପ",
  "chat.dm.remove_contact_short": "ଯୋଗାଯୋଗ କାଢ଼ି ଦିଅନ୍ତୁ",
  "chat.dm.block_short": "ଯୋଗାଯୋଗ ବ୍ଲକ କରନ୍ତୁ",
  "chat.dm.signing_key_refused":
    "କେହି ଜଣେ {name} ପାଇଁ ଏକ ଭିନ୍ନ କୀ ଦେଖାଇଲେ, ଏବଂ Airhop ତାହା ପ୍ରତ୍ୟାଖ୍ୟାନ କଲା। ଏହି ଚାଟ ପୂର୍ବରୁ ଥିବା କୀ ହିଁ ରଖେ।",
  "chat.dm.delete_short": "ଚାଟ ଡିଲିଟ କରନ୍ତୁ",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "ମେସେଜ ଖାଲି କରନ୍ତୁ",
  "chat.clear_confirm": "ଖାଲି କରନ୍ତୁ",
  "chat.group_badge": "ଗ୍ରୁପ",
  "chat.more": "ଅଧିକ",
  "chat.no_messages": "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ମେସେଜ ନାହିଁ",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ଡ୍ରାଫ୍ଟ: {draft}",
  "chat.presence.nearby_none": "ପାଖରେ କେହି ନାହାନ୍ତି",
  "chat.presence.active_none": "କେହି ସକ୍ରିୟ ନାହାନ୍ତି",
  "chat.you": "ଆପଣ",
  "chat.a11y.channel": "ଚ୍ୟାନେଲ {name}",
  "chat.a11y.group": "ଗ୍ରୁପ {name}",
  "chat.a11y.muted": "ମ୍ୟୁଟ ହୋଇଛି",
  "chat.a11y.pinned": "ପିନ ହୋଇଛି",
  "chat.pin_limit": "ଆପଣ ସର୍ବାଧିକ {max}ଟି ଚାଟ ପିନ କରିପାରିବେ",
  "chat.pin_limit_body": "ସ୍ଥାନ ପାଇଁ ଗୋଟିଏ ଅନପିନ କରନ୍ତୁ।",

  // ---- Chats: start something new ----
  "chat.new.title": "କିଛି ନୂଆ ଆରମ୍ଭ କରନ୍ତୁ",
  "chat.new.channel": "ଏକ ଗୋପନ ଚ୍ୟାନେଲ ତିଆରି କରନ୍ତୁ",
  "chat.new.channel_label": "ଗୋପନ ଚ୍ୟାନେଲ",
  "chat.new.channel_desc":
    "ଲିଙ୍କ ଥିବା ଯେକେହି ଯୋଗ ଦେଇପାରୁଥିବା ଏକ ରୁମ। ଗୋଟିଏ ତିଆରି କରନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କୁ ପଠାଯାଇଥିବା ଲିଙ୍କ ଦେଇ ଯୋଗ ଦିଅନ୍ତୁ।",
  "chat.new.group": "ଏକ ଗୋପନ ଗ୍ରୁପ ତିଆରି କରନ୍ତୁ",
  "chat.new.group_label": "ଗୋପନ ଗ୍ରୁପ",
  "chat.new.group_desc":
    "ନିର୍ଦ୍ଦିଷ୍ଟ ଲୋକଙ୍କୁ ବାଛନ୍ତୁ। ସର୍ବାଧିକ 64 ଜଣ। ବ୍ଲୁଟୁଥ ଦେଇ, ଏବଂ ଇଣ୍ଟରନେଟ ଚାଲୁ ଥିଲେ ଇଣ୍ଟରନେଟ ଦେଇ।",
  "chat.new.place": "geohash ଦ୍ୱାରା ଏକ ସ୍ଥାନକୁ ଯାଆନ୍ତୁ",
  "chat.new.place_label": "ଏକ ସ୍ଥାନକୁ ଯାଆନ୍ତୁ",
  "chat.new.place_desc": "ଯେକୌଣସି ସ୍ଥାନର ସ୍ଥାନ ଚ୍ୟାନେଲ ତାହାର geohash ଦ୍ୱାରା ଖୋଲନ୍ତୁ।",
  "chat.new.reach": "ପହଞ୍ଚ",
  "chat.new.reach_internet": "ବ୍ଲୁଟୁଥ ଓ ଇଣ୍ଟରନେଟ ଦେଇ ସଦସ୍ୟମାନଙ୍କ ପାଖରେ ପହଞ୍ଚେ।",
  "chat.new.reach_mesh": "ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ କାମ କରେ, ଇଣ୍ଟରନେଟ ଦେଇ ନୁହେଁ।",
  "chat.new.reach_internet_desc":
    "ଇଣ୍ଟରନେଟ ଦେଇ ମଧ୍ୟ ସଦସ୍ୟମାନଙ୍କ ପାଖରେ ପହଞ୍ଚେ। ଚ୍ୟାନେଲଟି ସକ୍ରିୟ ବୋଲି ରିଲେଗୁଡ଼ିକ ଦେଖିପାରନ୍ତି, କିନ୍ତୁ ଏହାର ମେସେଜ କିମ୍ବା ଏଥିରେ କିଏ ଅଛନ୍ତି ତାହା କେବେ ବି ନୁହେଁ।",
  "chat.new.reach_mesh_desc":
    "ସ୍ଥାନୀୟ ମେସରେ ହିଁ ରହେ। ସବୁଠାରୁ ଗୋପନ, କିଛି ବି ବ୍ଲୁଟୁଥ ପରିସର ଛାଡ଼େ ନାହିଁ।",
  "chat.new.join_link": "ଆମନ୍ତ୍ରଣ ଲିଙ୍କ ଦେଇ ଏକ ଗୋପନ ଚ୍ୟାନେଲରେ ଯୋଗ ଦିଅନ୍ତୁ",
  "chat.new.back_to_chooser": "ବିକଳ୍ପ ତାଲିକାକୁ ଫେରନ୍ତୁ",
  "chat.new.create_channel": "ଚ୍ୟାନେଲ ତିଆରି କରନ୍ତୁ",
  "chat.new.name_required": "ପ୍ରଥମେ ଏକ ଚ୍ୟାନେଲ ନାମ ଲେଖନ୍ତୁ",
  "chat.new.name_taken": "ସେହି ନାମ ପୂର୍ବରୁ ନିଆଯାଇଛି",
  "chat.new.create": "ତିଆରି କରନ୍ତୁ",
  "chat.new.e2ee": "ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ। କେବଳ ସଦସ୍ୟମାନେ ମେସେଜ ପଢ଼ିପାରିବେ।",
  "chat.new.invite_only":
    "କେବଳ ଆମନ୍ତ୍ରଣ ଦ୍ୱାରା। ଆପଣ ଯାହା ସହ ଲିଙ୍କ ସେୟାର କରିବେ ସେମାନେ ଯୋଗ ଦେଇପାରିବେ। ଅନ୍ୟ ସମସ୍ତଙ୍କଠାରୁ, ପାଖରେ ଥିବା ଲୋକଙ୍କଠାରୁ ମଧ୍ୟ, ଏହା ଲୁଚି ରହେ।",
  "chat.new.name_exists": "ଏହି ନାମରେ ଏକ ଚ୍ୟାନେଲ ପୂର୍ବରୁ ଅଛି।",
  "chat.new.reach_bluetooth_chip": "କେବଳ ବ୍ଲୁଟୁଥ",
  "chat.new.reach_internet_chip": "ବ୍ଲୁଟୁଥ + ଇଣ୍ଟରନେଟ",
  "chat.new.have_link": "ଆମନ୍ତ୍ରଣ ଲିଙ୍କ ଦେଇ ଯୋଗ ଦିଅନ୍ତୁ",

  // ---- Chats: join by link ----
  "chat.join.title": "ଲିଙ୍କ ଦେଇ ଯୋଗ ଦିଅନ୍ତୁ",
  "chat.join.not_airhop": "ତାହା ଏକ Airhop ଲିଙ୍କ ନୁହେଁ।",
  "chat.join.reach_internet": "ବ୍ଲୁଟୁଥ ଓ ଇଣ୍ଟରନେଟ ଦେଇ ସଦସ୍ୟମାନଙ୍କ ପାଖରେ ପହଞ୍ଚେ।",
  "chat.join.reach_mesh": "ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ରହେ।",
  "chat.join.contact_card":
    "ଏକ ଯୋଗାଯୋଗ କୋଡ। ଏହା ସେମାନଙ୍କୁ ଆପଣଙ୍କ ଯୋଗାଯୋଗରେ ଯୋଗ କରେ ଏବଂ ଚାଟ ଖୋଲେ।",
  "chat.join.unverified": "ସେହି ଲିଙ୍କ ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ",
  "chat.join.unverified_body":
    "ଯୋଗାଯୋଗ କୋଡଟି ନିଜର କୀ ସହ ମେଳ ଖାଉନାହିଁ, ତେଣୁ ଏହାକୁ ଯୋଗ କରାଗଲା ନାହିଁ। ସେମାନଙ୍କୁ ଏକ ନୂଆ କୋଡ ପଠାଇବାକୁ କୁହନ୍ତୁ।",
  "chat.join.paste": "କ୍ଲିପବୋର୍ଡରୁ ପେଷ୍ଟ କରନ୍ତୁ",
  "chat.join.join": "ଯୋଗ ଦିଅନ୍ତୁ",
  "chat.join.public_channel":
    "ସାର୍ବଜନୀନ ଚ୍ୟାନେଲ {name}। ପାଖରେ ଥିବା ଯେକେହି ଏହା ପଢ଼ିପାରିବେ।",
  "chat.join.private_channel": "ଗୋପନ ଚ୍ୟାନେଲ {name}। {reach}",
  "chat.join.dm_with": "{name} ସହ ସିଧା ମେସେଜ।",
  "chat.join.joined_as": "{name} ନାମରେ ଯୋଗ ଦେଲେ",
  "chat.join.name_clash_body":
    "ଆପଣ ପୂର୍ବରୁ ଅନ୍ୟ ଏକ {name} ଚ୍ୟାନେଲରେ ଅଛନ୍ତି। ଚ୍ୟାନେଲ ନାମ କେବଳ ଲେବଲ, ତେଣୁ ଏହି ଆମନ୍ତ୍ରଣ ନିଜର ଚ୍ୟାନେଲ ଖୋଲିଲା ଏବଂ ଆପଣ ଥିବା ଚ୍ୟାନେଲଟି ଅପରିବର୍ତ୍ତିତ ରହିଛି।",
  "chat.join.paste_hint":
    "Airhop ଲିଙ୍କ airhop:// ସହ ଆରମ୍ଭ ହୁଏ। ଏଠାରେ ଗୋଟିଏ ପେଷ୍ଟ କରନ୍ତୁ, କିମ୍ବା ଟ୍ୟାପ କରାଯାଇଥିବା ଲିଙ୍କ ଯାହା ଭରିଛି ତାହା ଦେଖନ୍ତୁ।",
  "chat.join.key_note":
    "ଗୋପନ ଚ୍ୟାନେଲ ଆମନ୍ତ୍ରଣରେ କୀ ଥାଏ, ତେଣୁ ଯୋଗ ଦେବା ତୁରନ୍ତ ହୁଏ ଏବଂ ଅନ୍ୟ କାହାକୁ କିଛି ପଚରାଯାଏ ନାହିଁ।",
  "chat.join.offline_note":
    "ଇଣ୍ଟରନେଟ ବିନା କାମ କରେ। ଲିଙ୍କଟି ଏହି ଡିଭାଇସରେ ପଢ଼ାଯାଏ, ଏବଂ ଚ୍ୟାନେଲଟି ଏହାର ନିର୍ମାତା ଯେପରି ସେଟ କରିଛନ୍ତି ସେହିପରି ପହଞ୍ଚେ।",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ସେହି ଖଣ୍ଡ ଖୋଲିପାରିଲା ନାହିଁ। କିଛି ସମୟ ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.jump.title": "ଏକ ସ୍ଥାନକୁ ଯାଆନ୍ତୁ",
  "chat.jump.globe": "ଗ୍ଲୋବରେ ବାଛନ୍ତୁ",
  "chat.jump.globe_note": "ଯେକୌଣସି ସ୍ଥାନକୁ ଘୂରାନ୍ତୁ। ଇଣ୍ଟରନେଟ ବିନା କାମ କରେ।",
  "chat.jump.saved": "ସେଭ ହୋଇଥିବା ସ୍ଥାନ",
  "chat.jump.nearby": "ପାଖରେ",
  "chat.jump.anywhere":
    "ଯେକୌଣସି ସ୍ଥାନର ସାର୍ବଜନୀନ ସ୍ଥାନ ଚ୍ୟାନେଲ ଖୋଲନ୍ତୁ, ଆପଣ ନଥିବା ସ୍ଥାନର ମଧ୍ୟ।",
  "chat.jump.geohash_note":
    "ଏହାର geohash ଲେଖନ୍ତୁ। ଯାହାଙ୍କ ଲୋକେସନ ସେହି ଖଣ୍ଡ ଭିତରେ ପଡ଼େ, ସେମାନେ ସମସ୍ତେ ଚ୍ୟାନେଲଟି ସେୟାର କରନ୍ତି।",
  "chat.jump.teleport_note":
    "ଆପଣ ପାଖରୁ ନୁହେଁ, ଦୂରରୁ ଦେଖାଯିବେ। ଏହା କେବଳ ଇଣ୍ଟରନେଟ ଦେଇ ପହଞ୍ଚେ।",
  "chat.jump.level_cell": "{level} ଖଣ୍ଡ",
  "chat.jump.already_here":
    "ଆପଣ ପୂର୍ବରୁ ଏଠାରେ ଅଛନ୍ତି। “ଯାଆନ୍ତୁ” ଆପଣଙ୍କ {name} ଚ୍ୟାନେଲ ଖୋଲେ।",
  "chat.jump.dir.n": "ଉ",
  "chat.jump.dir.ne": "ଉପୂ",
  "chat.jump.dir.e": "ପୂ",
  "chat.jump.dir.se": "ଦପୂ",
  "chat.jump.dir.s": "ଦ",
  "chat.jump.dir.sw": "ଦପ",
  "chat.jump.dir.w": "ପ",
  "chat.jump.dir.nw": "ଉପ",
  "chat.jump.open_n": "ଉତ୍ତର ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_ne": "ଉତ୍ତର-ପୂର୍ବ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_e": "ପୂର୍ବ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_se": "ଦକ୍ଷିଣ-ପୂର୍ବ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_s": "ଦକ୍ଷିଣ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_sw": "ଦକ୍ଷିଣ-ପଶ୍ଚିମ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_w": "ପଶ୍ଚିମ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_nw": "ଉତ୍ତର-ପଶ୍ଚିମ ଦିଗର ଖଣ୍ଡ ଖୋଲନ୍ତୁ",
  "chat.jump.open_place": "{name} ଖୋଲନ୍ତୁ",
  "chat.jump.remove_place": "ସେଭ ହୋଇଥିବା ସ୍ଥାନରୁ {name} କାଢ଼ି ଦିଅନ୍ତୁ",
  "chat.jump.go": "ଯାଆନ୍ତୁ",
  "chat.jump.how":
    "geohash ଖୋଜିବାକୁ: ଏକ ସ୍ଥାନ ଚ୍ୟାନେଲ ଖୋଲନ୍ତୁ > ଏହାର ନାମ ଟ୍ୟାପ କରନ୍ତୁ > ସେଠାରୁ କପି କରନ୍ତୁ।",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ଘୂରାଇବାକୁ ଟାଣନ୍ତୁ · ଜୁମ ପାଇଁ ପିଞ୍ଚ କରନ୍ତୁ · ଫୋକସ ପାଇଁ ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.globe.zoom_in": "ଏକ ଖଣ୍ଡ ବାଛିବାକୁ ଜୁମ ଇନ କରନ୍ତୁ",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} ଖଣ୍ଡକୁ ଯାଆନ୍ତୁ",
  "chat.globe.larger": "ବଡ଼ ଖଣ୍ଡ",
  "chat.globe.smaller": "ଛୋଟ ଖଣ୍ଡ",
  "chat.globe.label": "ଗ୍ଲୋବ, କେନ୍ଦ୍ରରେ {cell}",
  "chat.globe.adjust": "ଖଣ୍ଡର ଆକାର ବଦଳାଇବାକୁ ଉପରକୁ କିମ୍ବା ତଳକୁ ସ୍ୱାଇପ କରନ୍ତୁ",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "ସବୁ ସଦସ୍ୟଙ୍କ ପାଖରେ ପହଞ୍ଚିପାରିଲା ନାହିଁ। ସେମାନେ ପାଖରେ ଥିବାବେଳେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.group.you_were_added": "ଆପଣଙ୍କୁ {name} ଗ୍ରୁପରେ ଯୋଗ କରାଗଲା।",
  "chat.timer.you_set_1": "ଆପଣ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 1 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.you_set_7": "ଆପଣ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 7 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.you_set_30": "ଆପଣ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 30 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.you_off": "ଆପଣ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ ବନ୍ଦ କଲେ",
  "chat.timer.you_set_local_1": "ଆପଣ ଏହି ଫୋନରେ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 1 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.you_set_local_7": "ଆପଣ ଏହି ଫୋନରେ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 7 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.you_set_local_30":
    "ଆପଣ ଏହି ଫୋନରେ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 30 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.you_off_local": "ଆପଣ ଏହି ଫୋନରେ ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ ବନ୍ଦ କଲେ",
  "chat.timer.peer_set_1": "{name} ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 1 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.peer_set_7": "{name} ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 7 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.peer_set_30": "{name} ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ 30 ଦିନକୁ ସେଟ କଲେ",
  "chat.timer.peer_off": "{name} ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ ବନ୍ଦ କଲେ",
  "chat.timer.sheet_shared":
    "ଏବେଠାରୁ ପଠାଯିବା ମେସେଜ ପାଇଁ, ଦୁଇଟି ଫୋନରେ। ପ୍ରତ୍ୟେକ ମେସେଜର ସମୟ ପ୍ରେରକଙ୍କ ଫୋନରେ ପଠାଯିବା ମୁହୂର୍ତ୍ତରୁ, ଏବଂ ଅନ୍ୟ ଫୋନରେ ପ୍ରଥମେ ପଢ଼ାଯିବା ମୁହୂର୍ତ୍ତରୁ ଗଣାଯାଏ। ସ୍କ୍ରିନସଟ ରୋକିହେବ ନାହିଁ।",
  "chat.timer.sheet_pending":
    "ଏହି ଫୋନରେ ସେଟ ହେଲା। ଆପଣମାନେ ପରଥର ସଂଯୁକ୍ତ ହେଲେ ଏହା {name} ପାଖରେ ପହଞ୍ଚିବ, ତାପରେ ଦୁଇଟି ଫୋନରେ ଲାଗୁ ହେବ।",
  "chat.timer.sheet_bitchat":
    "କେବଳ ଏହି ଫୋନରେ। {name} ବ୍ୟବହାର କରୁଥିବା ଆପ ସେୟାର୍ଡ ଟାଇମର ସମର୍ଥନ କରେ ନାହିଁ।",
  "chat.timer.sheet_local":
    "ଆପାତତଃ କେବଳ ଏହି ଫୋନରେ। {name} ବ୍ୟବହାର କରୁଥିବା ଆପ ସେୟାର୍ଡ ଟାଇମର ସମର୍ଥନ କଲେ, ଆପଣମାନେ ପରଥର ସଂଯୁକ୍ତ ହେଲେ ଏହା ସେମାନଙ୍କ ପାଖରେ ପହଞ୍ଚିବ।",
  "chat.group.invited": "ଆପଣଙ୍କୁ {name} ଗ୍ରୁପକୁ ଆମନ୍ତ୍ରଣ କରାଯାଇଛି।",
  "chat.group.invited_you": "ଆପଣଙ୍କୁ {name} ଗ୍ରୁପକୁ ଆମନ୍ତ୍ରଣ କଲେ",
  "chat.group.decline": "ମନା କରନ୍ତୁ",
  "chat.group.decline_title": "{name} ଗ୍ରୁପର ଆମନ୍ତ୍ରଣ ମନା କରିବେ?",
  "chat.group.decline_body":
    "{name} ଆପଣଙ୍କ ଯୋଗାଯୋଗରେ ନାହାନ୍ତି। ସେମାନଙ୍କୁ ମଧ୍ୟ ବ୍ଲକ କରନ୍ତୁ, ତାହେଲେ ଆପଣ ସେମାନଙ୍କଠାରୁ ଆଉ ଆମନ୍ତ୍ରଣ କିମ୍ବା ମେସେଜ ପାଇବେ ନାହିଁ।",
  "chat.group.decline_block": "ମନା କରି ବ୍ଲକ କରନ୍ତୁ",
  "chat.group.you_were_removed":
    "ଆପଣଙ୍କୁ {name} ଗ୍ରୁପରୁ କାଢ଼ି ଦିଆଗଲା। ଆପଣ ଏଠାରେ ଆଉ ମେସେଜ ପଢ଼ିପାରିବେ ନାହିଁ କିମ୍ବା ପଠାଇପାରିବେ ନାହିଁ।",
  "chat.group.removed_you": "ଆପଣଙ୍କୁ {name} ଗ୍ରୁପରୁ କାଢ଼ି ଦେଲେ",
  "chat.group.add_failed": "ସେମାନଙ୍କୁ ଯୋଗ କରିପାରିଲା ନାହିଁ",
  "chat.group.add_failed_body":
    "କିଛି ବଦଳିନାହିଁ। ହୁଏତ ସେମାନଙ୍କ ପାଖରେ ଏବେ ପହଞ୍ଚିହେଉନାହିଁ, ଗ୍ରୁପଟି 64 ଜଣରେ ପୂର୍ଣ୍ଣ, କିମ୍ବା ଆପଣ ଏହାର ନିର୍ମାତା ନୁହଁନ୍ତି।",
  "chat.group.remove_failed": "ସେମାନଙ୍କୁ କାଢ଼ିପାରିଲା ନାହିଁ",
  "chat.group.remove_failed_body":
    "କିଛି ବଦଳିନାହିଁ। ଗ୍ରୁପ ତିଆରି କରିଥିବା ବ୍ୟକ୍ତି ହିଁ ଏଥିରେ କିଏ ଅଛନ୍ତି ତାହା ବଦଳାଇପାରିବେ।",
  "chat.group.leave_creator_body":
    "{name} ଗ୍ରୁପ ଛାଡ଼ିବେ? ଆପଣ ଏହି ଗ୍ରୁପ ତିଆରି କରିଛନ୍ତି, ଏବଂ କେବଳ ଏହାର ନିର୍ମାତା ସଦସ୍ୟ ଯୋଗ କରିପାରିବେ କିମ୍ବା କାଢ଼ିପାରିବେ, ତେଣୁ ଆପଣ ଛାଡ଼ିବା ପରେ କେହି ତାହା କରିପାରିବେ ନାହିଁ। ଏହାର ଇତିହାସ ଏହି ଡିଭାଇସରୁ କାଢ଼ି ଦିଆଯିବ।",
  "chat.group.e2ee": "ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ। କେବଳ ସଦସ୍ୟମାନେ ମେସେଜ ପଢ଼ିପାରିବେ।",
  "chat.group.cap":
    "ସର୍ବାଧିକ 64 ଜଣ, ଆପଣଙ୍କ ଦ୍ୱାରା ବଛାଯାଇଥିବା। କୌଣସି ଆମନ୍ତ୍ରଣ ଲିଙ୍କ ନାହିଁ, ତେଣୁ ଲିଙ୍କ ଫରୱାର୍ଡ ହୋଇ କେହି ଯୋଗ ଦେଇପାରିବେ ନାହିଁ।",
  "chat.group.reach":
    "ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ସଦସ୍ୟମାନେ ମେସେଜ ସିଧାସଳଖ ପାଆନ୍ତି। ବାକିମାନେ ଇଣ୍ଟରନେଟ ଚାଲୁ ଥିଲେ ଇଣ୍ଟରନେଟ ଦେଇ, କିମ୍ବା ପରିସରକୁ ଫେରିବା ପରେ ପାଆନ୍ତି।",
  "chat.group.members_label": "ସଦସ୍ୟ",
  "chat.group.none_in_range":
    "ପରିସର ଭିତରେ କେହି ନାହାନ୍ତି। ଗ୍ରୁପ ତିଆରି କରିବାବେଳେ ସଦସ୍ୟମାନେ ପାଖରେ ଥିବା ଦରକାର।",
  "chat.group.create_title": "ଏକ ଗ୍ରୁପ ତିଆରି କରନ୍ତୁ",
  "chat.group.name_placeholder": "ଗ୍ରୁପ ନାମ",
  "chat.group.create": "ତିଆରି କରନ୍ତୁ",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ସ୍ଥାନୀୟ ମେସ · କେବଳ ବ୍ଲୁଟୁଥ",
  "chat.scope.mesh_desc":
    "ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ (ପ୍ରାୟ 10ରୁ 100 ମିଟର) ଥିବା ଡିଭାଇସ ପାଖରେ ପହଞ୍ଚେ। ଇଣ୍ଟରନେଟ ଦରକାର ନାହିଁ। ସ୍ଥାନୀୟ ସମନ୍ୱୟ ପାଇଁ ଉପଯୁକ୍ତ।",
  "chat.scope.block": "ଗଳି · ~100 ମି",
  "chat.scope.block_desc":
    "ଗଳି ସ୍ତରର ପରିସର। ମେସେଜଗୁଡ଼ିକ ଇଣ୍ଟରନେଟ ଦେଇ ସେତୁ ଦ୍ୱାରା ଯୋଡ଼ାଯାଏ, ଯାହାଫଳରେ ବ୍ଲୁଟୁଥ ପରିସର ବାହାରେ କିନ୍ତୁ ପାଖରେ ଥିବା ଲୋକ ଅଂଶ ନେଇପାରିବେ।",
  "chat.scope.neighborhood": "ସାହି · ~1 କିମି",
  "chat.scope.neighborhood_desc":
    "ସାହି ସ୍ତରର ପରିସର। ରିଲେର ସାହାଯ୍ୟରେ, ଯାହାଫଳରେ ସିଧା ବ୍ଲୁଟୁଥ ସଂଯୋଗ ବିନା ମଧ୍ୟ ଏଲାକାର ଲୋକଙ୍କ ପାଖରେ ପହଞ୍ଚିହୁଏ।",
  "chat.scope.city": "ସହର · ~10 କିମି",
  "chat.scope.city_desc":
    "ସହର ବ୍ୟାପୀ ଚ୍ୟାନେଲ। ମହାନଗର ଏଲାକାର ଲୋକଙ୍କ ପାଖରେ ପହଞ୍ଚିବାକୁ ସ୍ଥାନ-ଭିତ୍ତିକ ଇଣ୍ଟରନେଟ ରିଲେ ବ୍ୟବହାର କରେ।",
  "chat.scope.province": "ରାଜ୍ୟ · ~100 କିମି",
  "chat.scope.province_desc":
    "ରାଜ୍ୟ ସ୍ତରର ପରିସର। ଶହ ଶହ କିଲୋମିଟର ବ୍ୟାପୀ ଆଞ୍ଚଳିକ ପହଞ୍ଚ ପାଇଁ ଇଣ୍ଟରନେଟ ଦେଇ ସେତୁ ଦ୍ୱାରା ଯୋଡ଼ାଯାଏ।",
  "chat.scope.country": "ଦେଶ ବା ଅଞ୍ଚଳ · ~1000 କିମି",
  "chat.scope.country_desc":
    "ଦେଶ ବ୍ୟାପୀ ପରିସର। ଅଞ୍ଚଳର ଯେକୌଣସି Airhop କିମ୍ବା bitchat ବ୍ୟବହାରକାରୀ ଯୋଗ ଦେଇ ମେସେଜ ପଢ଼ିପାରିବେ।",
  "chat.transport.bluetooth": "କେବଳ ବ୍ଲୁଟୁଥ",
  "chat.transport.both": "ବ୍ଲୁଟୁଥ + ଇଣ୍ଟରନେଟ",
  "chat.transport.internet": "କେବଳ ଇଣ୍ଟରନେଟ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "କମାଣ୍ଡ /{cmd}: {hint}",
  "chat.cmd.hug_hint": "ଏକ ଉଷ୍ମ ଆଲିଙ୍ଗନ ପଠାନ୍ତୁ",
  "chat.cmd.slap_hint": "ଏକ ବଡ଼ ମାଛରେ ଚାପୁଡ଼ା ମାରନ୍ତୁ",
  "chat.cmd.emote_needs_target": "କାହାକୁ, ତାହା କୁହନ୍ତୁ, ଯେପରି /{command} @ନାମ",
  "chat.status.sending": "ପଠାଯାଉଛି…",
  "chat.status.undo_send": "ପଠାଇବା ବାତିଲ",
  "chat.status.undo": "ଫେରାନ୍ତୁ",
  "chat.status.sent": "ପଠାଗଲା",
  "chat.status.received": "ଗ୍ରହଣ ହେଲା",
  "chat.status.failed": "ବିଫଳ",
  "chat.status.canceled": "ବାତିଲ ହେଲା",
  "chat.status.waiting": "ଅପେକ୍ଷାରେ",
  "chat.status.sending_short": "ପଠାଯାଉଛି",
  "chat.status.receiving": "ଗ୍ରହଣ ହେଉଛି",
  "chat.thread.not_available": "ଏଠାରେ ଉପଲବ୍ଧ ନାହିଁ",
  "chat.thread.relay_no_media":
    "ରେଡିଓ ନୋଡ ମେସେଜ ବହନ କରେ କିନ୍ତୁ କୌଣସି ଆଟାଚମେଣ୍ଟ କିମ୍ବା ଭଏସ ମେସେଜ ଖୋଲେ ନାହିଁ।",
  "chat.thread.private_channel": "ଗୋପନ ଚ୍ୟାନେଲ",
  "chat.thread.location_channel": "ସ୍ଥାନ ଚ୍ୟାନେଲ",
  "chat.thread.public_channel": "ସାର୍ବଜନୀନ ଚ୍ୟାନେଲ",
  "chat.thread.notices": "ଏହି ଚ୍ୟାନେଲର ନୋଟିସ",
  "chat.thread.invite": "ଏହି ଚ୍ୟାନେଲକୁ କାହାକୁ ଆମନ୍ତ୍ରଣ କରନ୍ତୁ",
  "chat.thread.location_off": "ଲୋକେସନ ବନ୍ଦ · କେବଳ ପାଖରେ ଥିବା ଲୋକଙ୍କ ପାଖରେ ପହଞ୍ଚୁଛି",
  "chat.thread.not_in_range": "ପାଖରେ ନାହାନ୍ତି। ଇଣ୍ଟରନେଟ ଦେଇ ପଠାଯାଉଛି।",
  "chat.thread.not_nearby":
    "ପାଖରେ ନାହାନ୍ତି। ସେମାନେ ପରିସରକୁ ଫେରିଲେ କିମ୍ବା ଅନଲାଇନ ହେଲେ ପଠାଯିବ।",
  "chat.thread.no_keys":
    "ସେମାନଙ୍କୁ ମେସେଜ କରିବାକୁ ଆପଣଙ୍କୁ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ରହିବାକୁ ପଡ଼ିବ, କିମ୍ବା ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରିବାକୁ ପଡ଼ିବ।",
  "chat.geo.card_received":
    "{name} ନିଜର ଯୋଗାଯୋଗ ସେୟାର କଲେ। ଆପଣଙ୍କ ମଧ୍ୟରୁ କେହି ଜଣେ ସ୍ଥାନ ବଦଳାଇବା ପରେ ବି କଥା ହେବାକୁ ଆପଣଙ୍କର ଯୋଗାଯୋଗ ବଦଳରେ ସେୟାର କରନ୍ତୁ।",
  "chat.geo.exchange_complete":
    "ଯୋଗାଯୋଗ ବିନିମୟ ହେଲା। ଆପଣମାନେ ଏବେ ଯେକୌଣସି ସ୍ଥାନରୁ ପରସ୍ପର ପାଖରେ ପହଞ୍ଚିପାରିବେ।",
  "chat.geo.keep_person": "ଏହି ବ୍ୟକ୍ତିଙ୍କୁ ରଖନ୍ତୁ",
  "chat.geo.keep_person_desc":
    "ଆପଣଙ୍କ ମଧ୍ୟରୁ କେହି ଜଣେ ସ୍ଥାନ ବଦଳାଇବା ପରେ ବି କଥା ହେବାକୁ ଆପଣଙ୍କ ଯୋଗାଯୋଗ ସେୟାର କରନ୍ତୁ। ସେମାନେ ଆପଣଙ୍କ ସ୍ଥାୟୀ ପରିଚୟ ଜାଣିପାରିବେ।",
  "chat.geo.card_sent": "ସେୟାର ହେଲା · ସେମାନଙ୍କ ପାଇଁ ଅପେକ୍ଷା",
  "chat.thread.left_cell":
    "ଆପଣ ଏହି ଏଲାକା ଛାଡ଼ିଛନ୍ତି, ତେଣୁ ସେମାନେ ଏଠାରେ ଆପଣଙ୍କ ପାଖରେ ପହଞ୍ଚିପାରିବେ ନାହିଁ। ଯେକୌଣସି ସ୍ଥାନରେ କଥା ହେବାକୁ ଯୋଗାଯୋଗ ବିନିମୟ କରନ୍ତୁ।",
  "chat.thread.no_route":
    "ଏବେ ସେମାନଙ୍କ ପାଖରେ ପହଞ୍ଚିହେଉନାହିଁ। ଏକ ରାସ୍ତା ମିଳିଲେ ମେସେଜ ପଠାଯିବ।",
  "chat.thread.empty": "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ମେସେଜ ନାହିଁ",
  "chat.thread.empty_desc": "ଏକ ଏନକ୍ରିପ୍ଟେଡ କଥାବାର୍ତ୍ତା ଆରମ୍ଭ କରନ୍ତୁ।",
  "chat.thread.jump_latest": "ସର୍ବଶେଷ ମେସେଜକୁ ଯାଆନ୍ତୁ",
  "chat.thread.nostr_key": "Nostr ପବ୍ଲିକ କୀ",
  "chat.thread.in_range": "ପରିସର ଭିତରେ",
  "chat.thread.message": "ମେସେଜ",
  "chat.thread.message_placeholder": "ମେସେଜ…",
  "chat.thread.length_full": "ମେସେଜ ପୂର୍ଣ୍ଣ ହୋଇଗଲା",
  "chat.thread.waiting_for": "{name} ଫେରିବା ପାଇଁ ଅପେକ୍ଷା · {percent}",
  "chat.transfer.progress": "{total} ମଧ୍ୟରୁ {done}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} ବାକି",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "ଲୋକ",
  "chat.thread.cancel_transfer": "{name} ବାତିଲ କରନ୍ତୁ",
  "chat.thread.hide_transfer": "ପ୍ରଗତି ଲୁଚାନ୍ତୁ",
  "chat.thread.hide_transfer_hint": "ଫାଇଲଟି ତଥାପି ଆସିବ",
  "chat.thread.bridged": "ସେତୁ ଦେଇ",
  "chat.thread.invite_body":
    "Airhop ଆପରେ {channel} ଚ୍ୟାନେଲରେ ମୋ ସହ ଯୋଗ ଦିଅନ୍ତୁ — ଅଫଲାଇନ-ପ୍ରଥମ, ଗୋପନ ମେସ ମେସେଜିଂ।",
  "chat.thread.view_info": "{name} ବିଷୟରେ ସୂଚନା ଦେଖନ୍ତୁ",
  "chat.board.urgent_one": "{author} ଠାରୁ ଜରୁରୀ ନୋଟିସ · {content}",
  "chat.board.urgent_one_anon": "ଜରୁରୀ ନୋଟିସ · {content}",
  "chat.thread.say_something": "{channel} ଚ୍ୟାନେଲରେ କିଛି କୁହନ୍ତୁ।",
  "chat.thread.unconfirmed_since": "{date} ପରଠାରୁ କୌଣସି ଡେଲିଭରି ନିଶ୍ଚିତ ହୋଇନାହିଁ",
  "chat.thread.no_reach": "ପାଖରେ କେହି ନାହାନ୍ତି · ଏପର୍ଯ୍ୟନ୍ତ କେହି ଏହା ପାଇନାହାନ୍ତି",
  "chat.thread.channel_needs_internet":
    "ଇଣ୍ଟରନେଟ ବନ୍ଦ · ଏହି ଚ୍ୟାନେଲ କେବଳ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ଲୋକଙ୍କ ପାଖରେ ପହଞ୍ଚେ",
  "chat.thread.cell_needs_internet":
    "ଇଣ୍ଟରନେଟ ବନ୍ଦ · ଏହି ଖଣ୍ଡରେ କେବଳ ଇଣ୍ଟରନେଟ ଦେଇ ପହଞ୍ଚିହୁଏ",
  "chat.thread.geo_dm_needs_internet":
    "ଇଣ୍ଟରନେଟ ବନ୍ଦ · ଏହି କଥାବାର୍ତ୍ତା କେବଳ ଇଣ୍ଟରନେଟ ଦେଇ ବହନ ହୁଏ",
  "chat.thread.via_gateway":
    "ଇଣ୍ଟରନେଟ ବନ୍ଦ · ପାଖରେ ଥିବା ଏକ ଡିଭାଇସ ଆପଣଙ୍କ ପାଇଁ ଏହାକୁ ଅନଲାଇନ ନେଇଯାଉଛି",
  "chat.thread.group_queued":
    "ଏହି ଗ୍ରୁପର କେହି ଏପର୍ଯ୍ୟନ୍ତ ପାଖରେ ନାହାନ୍ତି। ସେମାନେ ପାଖକୁ ଆସିଲେ ଏହା ପହଞ୍ଚିବ।",
  "chat.thread.no_group_key": "ଆପଣ ଆଉ ଏହି ଗ୍ରୁପରେ ନାହାନ୍ତି, ତେଣୁ ଏହା ପଠାଯାଇପାରିବ ନାହିଁ",
  "chat.thread.no_reach_offline":
    "ଇଣ୍ଟରନେଟ ବନ୍ଦ ଏବଂ ପାଖରେ କେହି ନାହାନ୍ତି · ଏପର୍ଯ୍ୟନ୍ତ କେହି ଏହା ପାଇନାହାନ୍ତି",
  "chat.thread.mention": "{name} ଉଲ୍ଲେଖ କରନ୍ତୁ",
  "chat.thread.someone_talking": "{hold}। {name} କଥା କହୁଛନ୍ତି।",
  "chat.thread.attach_note":
    "ଭିଡିଓ ଓ ଫାଇଲ କେବଳ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ପଠାଯାଏ। ଆପଣ ଅନଲାଇନ ଥିବାବେଳେ ଫଟୋ ଓ ଭଏସ ନୋଟ ଇଣ୍ଟରନେଟ ଯୋଗାଯୋଗଙ୍କ ପାଖରେ ମଧ୍ୟ ପହଞ୍ଚେ।",
  "chat.thread.media_securing":
    "ପ୍ରଥମେ ସେମାନଙ୍କ ସହ ଏନକ୍ରିପସନ ସେଟ ହେଉଛି। କିଛି ସମୟ ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.thread.media_unsupported":
    "ସେମାନଙ୍କ ଆପ ଏନକ୍ରିପ୍ଟେଡ ଫଟୋ କିମ୍ବା ଭଏସ ନୋଟ ଗ୍ରହଣ କରିପାରେ ନାହିଁ, ତେଣୁ ଏହା ପଠାଯାଇନାହିଁ।",
  "chat.thread.media_tor":
    "Tor ଚାଲୁ ଥିବାବେଳେ ଫଟୋ ଓ ଭଏସ ନୋଟ ଇଣ୍ଟରନେଟ ଦେଇ ଯାଇପାରିବ ନାହିଁ।",
  "chat.thread.message_peer": "{name} ପାଇଁ ମେସେଜ",
  "chat.thread.send": "ମେସେଜ ପଠାନ୍ତୁ",
  "chat.thread.group": "ଗ୍ରୁପ",
  "chat.bridge.nearby_only": "କେବଳ ପାଖରେ: ଏହି ମେସେଜକୁ ମେସ ସେତୁରୁ ଦୂରରେ ରଖନ୍ତୁ",
  "chat.bridge.nearby_label": "କେବଳ ପାଖରେ · ବ୍ଲୁଟୁଥରେ ରହେ",
  "chat.bridge.bridging_label":
    "ପାଖ ଏଲାକାକୁ ସେତୁ ଦେଇ ଯାଉଛି · କେବଳ ପାଖ ପାଇଁ ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.screenshot.you_took": "ଆପଣ ଏକ ସ୍କ୍ରିନସଟ ନେଲେ",
  "chat.screenshot.you_took_private": "ଆପଣ ଏକ ସ୍କ୍ରିନସଟ ନେଲେ · କାହାକୁ ଜଣାଯାଇନାହିଁ",
  "chat.screenshot.peer_took": "{name} ଏକ ସ୍କ୍ରିନସଟ ନେଲେ",
  "chat.screenshot.notified_dm":
    "ଆପଣ ଏହି କଥାବାର୍ତ୍ତାର ସ୍କ୍ରିନସଟ ନେଇଥିବା ବିଷୟରେ {name} ଜାଣିପାରିଲେ।",
  "chat.screenshot.notified":
    "ଆପଣ ସ୍କ୍ରିନସଟ ନେଇଥିବା ବିଷୟରେ ଏହି ଚ୍ୟାନେଲର ସମସ୍ତଙ୍କୁ ଜଣାଗଲା।",
  "chat.screenshot.not_notified":
    "କାହାକୁ ଜଣାଯାଇନାହିଁ। ଏହି ଚ୍ୟାନେଲ ସାର୍ବଜନୀନ, ତେଣୁ ସ୍କ୍ରିନସଟ ଘୋଷଣା କଲେ ଆପଣ ଏଠାରେ ଥିଲେ ବୋଲି ରେକର୍ଡ ହୋଇଯିବ।",
  "chat.thread.error": "ତ୍ରୁଟି",
  "chat.thread.go_back": "ପଛକୁ ଯାଆନ୍ତୁ",
  "chat.bubble.via_bridge": "ମେସ ସେତୁ ଦେଇ",
  "chat.bubble.view_profile": "ପ୍ରୋଫାଇଲ ଦେଖନ୍ତୁ: {name}",
  "chat.bubble.forwarded": "ଫରୱାର୍ଡ କରାଯାଇଛି",
  "chat.bubble.attachment": "ଆଟାଚମେଣ୍ଟ",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "ଅଧିକ ବିକଳ୍ପ ପାଇଁ ଦୁଇଥର ଟ୍ୟାପ କରି ଧରି ରଖନ୍ତୁ",
  "chat.bubble.more_options": "ଅଧିକ ବିକଳ୍ପ",
  "chat.bubble.open_link": "{link} ଖୋଲନ୍ତୁ",
  "chat.bubble.link_confirm_body":
    "Airhop ବାହାରେ, ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ଖୋଲେ। ସାଇଟଟି ଆପଣଙ୍କ IP ଠିକଣା ଦେଖିପାରେ।",
  "chat.bubble.link_confirm_open": "ଖୋଲନ୍ତୁ",
  "chat.bubble.status_delivered": "ପହଞ୍ଚିଲା",
  "chat.bubble.status_read": "ପଢ଼ାଗଲା",
  "chat.bubble.failed_retry": "ପଠାଇବା ବିଫଳ ହେଲା। ପୁଣି ଚେଷ୍ଟା କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ।",

  // ---- Chats: message actions and info ----
  "chat.info.title": "ମେସେଜ ସୂଚନା",
  "chat.info.delivered_to": "{name} ପାଖରେ ପହଞ୍ଚିଲା",
  "chat.info.read_by": "{name} ପଢ଼ିଲେ",
  "chat.info.group_reach_desc": "ଏବେ ପହଞ୍ଚିହେଉଛି, ଏହା ଡେଲିଭରିର ନିଶ୍ଚିତକରଣ ନୁହେଁ",
  "chat.info.group_alone": "ଅନ୍ୟ କୌଣସି ସଦସ୍ୟ ନାହାନ୍ତି",
  "chat.info.today_at": "ଆଜି {time}",
  "chat.info.sending": "ପଠାଯାଉଛି…",
  "chat.info.failed": "ପଠାଇବା ବିଫଳ ହେଲା",
  "chat.info.courier": "ଜଣେ ବନ୍ଧୁ ନେଇଯାଉଛନ୍ତି",
  "chat.info.courier_desc": "ଯଥାସମ୍ଭବ ଚେଷ୍ଟା ଭିତ୍ତିରେ ପହଞ୍ଚାଇବା ପାଇଁ ମେସକୁ ଦିଆଗଲା",
  "chat.info.sent": "ପଠାଗଲା",
  "chat.info.queued": "ପଠାଇବାକୁ ଅପେକ୍ଷାରେ",
  "chat.info.queued_desc": "ସେମାନଙ୍କ ପାଖକୁ ରାସ୍ତା ମିଳିବା ପର୍ଯ୍ୟନ୍ତ ଏହି ଫୋନରେ ରଖାଯାଇଛି",
  "chat.info.waiting": "ଅପେକ୍ଷାରେ…",
  "chat.info.reclaimed": "ଫେରାଇ ନିଆଗଲା",
  "chat.info.reclaimed_desc":
    "ଆପଣ ଏହି ପେମେଣ୍ଟ ନିଜ ୱାଲେଟକୁ ଫେରାଇ ନେଲେ, ତେଣୁ ଏହା ପହଞ୍ଚିବ ନାହିଁ",
  "chat.action.info": "ମେସେଜ ସୂଚନା",
  "chat.action.save_photos": "ଫଟୋରେ ସେଭ କରନ୍ତୁ",
  "chat.action.save_copy": "ଏକ କପି ସେଭ କରନ୍ତୁ",
  "chat.action.forward": "ଫରୱାର୍ଡ କରନ୍ତୁ",
  "chat.action.select": "ବାଛନ୍ତୁ",
  "chat.select.cancel": "ଚୟନ ବାତିଲ କରନ୍ତୁ",
  "chat.action.reply": "ଉତ୍ତର ଦିଅନ୍ତୁ",
  "chat.action.react": "{emoji} ଦ୍ୱାରା ପ୍ରତିକ୍ରିୟା ଦିଅନ୍ତୁ",
  "chat.reply.replying_to": "{name} ପାଇଁ ଉତ୍ତର",
  "chat.reply.cancel": "ଉତ୍ତର ବାତିଲ କରନ୍ତୁ",
  "chat.reply.a11y": "{name} ପାଇଁ ଉତ୍ତର ({snippet}): {body}",
  "chat.reply.show_quoted": "ଉଦ୍ଧୃତ ମେସେଜ ଦେଖାନ୍ତୁ",
  "chat.reaction.chip": "{emoji} ପ୍ରତିକ୍ରିୟା",
  "chat.preview.reaction": "{emoji} ପ୍ରତିକ୍ରିୟା ଦେଲେ",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "bitchat ଆପରୁ ସେୟାର କରାଯାଇଛି। Airhop ଏହା ଖୋଲିପାରିବ ନାହିଁ।",
  "chat.remote_media.tap_load": "ଲୋଡ କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.remote_media.loading": "ଲୋଡ ହେଉଛି…",
  "chat.remote_media.failed": "ଲୋଡ ହୋଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ।",
  "chat.remote_media.internet_off": "ଇଣ୍ଟରନେଟ ବନ୍ଦ ଅଛି",
  "chat.remote_media.tor_paused": "Tor ଚାଲୁ ଥିବାବେଳେ ବିରତ",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "କ୍ୟାମେରା",
  "chat.attach.camera_desc": "ଫଟୋ କିମ୍ବା ଭିଡିଓ ନିଅନ୍ତୁ",
  "chat.attach.camera_desc_photo": "ଫଟୋ ନିଅନ୍ତୁ",
  "chat.attach.video": "ଭିଡିଓ ରେକର୍ଡ କରନ୍ତୁ",
  "chat.attach.video_desc": "ଏକ ଛୋଟ କ୍ଲିପ ରେକର୍ଡ କରନ୍ତୁ",
  "chat.attach.library": "ଫଟୋ ଲାଇବ୍ରେରୀ",
  "chat.attach.library_desc": "ଆପଣଙ୍କ ଲାଇବ୍ରେରୀରୁ ବାଛନ୍ତୁ",
  "chat.attach.document": "ଡକ୍ୟୁମେଣ୍ଟ",
  "chat.attach.document_desc": "ଯେକୌଣସି ଫାଇଲ କିମ୍ବା PDF ପଠାନ୍ତୁ",
  "chat.attach.voice": "ଭଏସ ନୋଟ",
  "chat.attach.voice_desc": "ଏକ ଭଏସ ନୋଟ ରେକର୍ଡ କରି ପଠାନ୍ତୁ",
  "chat.attach.ecash": "ecash ପଠାନ୍ତୁ",
  "chat.attach.ecash_desc": "ଆପଣଙ୍କ ୱାଲେଟରୁ Cashu sats ପଠାନ୍ତୁ",
  "chat.attach.location": "ଲୋକେସନ",
  "chat.attach.location_desc": "ଆପଣ ଏବେ କେଉଁଠି ଅଛନ୍ତି ତାହା ପଠାନ୍ତୁ",
  "chat.attach.live": "ଲାଇଭ ଯାଆନ୍ତୁ",
  "chat.attach.live_desc": "ପାଖରେ ଥିବା ଲୋକଙ୍କୁ ଆପଣଙ୍କ କ୍ୟାମେରା ଷ୍ଟ୍ରିମ କରନ୍ତୁ",
  "chat.attach.title": "ଆଟାଚ କରନ୍ତୁ",
  "chat.attach.send_anyway": "ତଥାପି ପଠାନ୍ତୁ",
  "chat.attach.bitchat_unopenable": "ସେମାନେ ହୁଏତ ଏହା ଖୋଲିପାରିବେ ନାହିଁ",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat ବ୍ୟବହାର କରନ୍ତି, ଯାହା ଫଟୋ ଓ ଭଏସ ନୋଟ ଦେଖାଏ କିନ୍ତୁ ଅନ୍ୟ ସବୁକିଛିକୁ ଖୋଲିପାରୁନଥିବା ଫାଇଲ ଭାବେ ତାଲିକାରେ ଦେଖାଏ। ଏହା ପହଞ୍ଚିବ, କେବଳ ସେମାନେ ହୁଏତ ଏହା ଦେଖିପାରିବେ ନାହିଁ।",
  "chat.attach.file": "ଏକ ଫାଇଲ ଆଟାଚ କରନ୍ତୁ",
  "chat.attach.unavailable": "ଏଠାରେ ଆଟାଚମେଣ୍ଟ ଉପଲବ୍ଧ ନାହିଁ",
  "chat.attach.not_sent": "ଆଟାଚମେଣ୍ଟ ପଠାଯାଇନାହିଁ",
  "chat.attach.empty_file": "ସେହି ଫାଇଲଟି ଖାଲି, ତେଣୁ ପଠାଇବାକୁ କିଛି ନାହିଁ।",
  "chat.attach.read_failed":
    "ସେହି ଫାଇଲ ପଢ଼ିବାରେ କିଛି ଭୁଲ ହେଲା। ଅନ୍ୟ ଏକ ଫାଇଲ ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.attach.caption": "ଏକ କ୍ୟାପସନ ଯୋଗ କରନ୍ତୁ…",
  "chat.attach.send": "ଆଟାଚମେଣ୍ଟ ପଠାନ୍ତୁ",
  "chat.attach.generic": "ଆଟାଚମେଣ୍ଟ",
  "chat.video_prep.preparing": "ଭିଡିଓ ପ୍ରସ୍ତୁତ ହେଉଛି",
  "chat.video_prep.retrying": "ଏହାକୁ ଛୋଟ କରାଯାଉଛି",
  "chat.video_prep.waiting": "ଭିଡିଓ ପ୍ରସ୍ତୁତ କରିବାକୁ ଅପେକ୍ଷାରେ",
  "chat.video_prep.cancel": "ଏହି ଭିଡିଓ ପ୍ରସ୍ତୁତ କରିବା ବନ୍ଦ କରନ୍ତୁ",
  "chat.video_prep.too_large": "ଏହି ଭିଡିଓକୁ ପଠାଇବା ପାଇଁ ଯଥେଷ୍ଟ ଛୋଟ କରିହେଲା ନାହିଁ।",
  "chat.video_prep.unreadable": "ଏହି ଭିଡିଓ ଖୋଲିହେଲା ନାହିଁ। ଅନ୍ୟ ଏକ ଭିଡିଓ ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.video_prep.failed": "ସେହି ଭିଡିଓ ପ୍ରସ୍ତୁତ କରିବାରେ କିଛି ଭୁଲ ହେଲା। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.video_prep.interrupted":
    "ଭିଡିଓ ପ୍ରସ୍ତୁତ ହେବା ପୂର୍ବରୁ ଆପଣ Airhop ଛାଡ଼ିଦେଲେ। ଏହାକୁ ପୁଣି ପଠାଇବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.trim.play": "ପ୍ରିଭ୍ୟୁ ଚଲାନ୍ତୁ",
  "chat.trim.pause": "ପ୍ରିଭ୍ୟୁ ବିରତ କରନ୍ତୁ",
  "chat.trim.start": "କ୍ଲିପର ଆରମ୍ଭ",
  "chat.trim.end": "କ୍ଲିପର ଶେଷ",
  "chat.media.view_full": "ଫଟୋ ପୂର୍ଣ୍ଣ ସ୍କ୍ରିନରେ ଦେଖନ୍ତୁ",
  "chat.media.gone_photo": "ଫଟୋ ଏହି ଡିଭାଇସରେ ନାହିଁ",
  "chat.media.gone_video": "ଭିଡିଓ ଏହି ଡିଭାଇସରେ ନାହିଁ",
  "chat.media.gone_voice": "ଭଏସ ନୋଟ ଏହି ଡିଭାଇସରେ ନାହିଁ",
  "chat.media.gone_file": "ଫାଇଲ ଏହି ଡିଭାଇସରେ ନାହିଁ",
  "chat.media.gone_note":
    "ଏହି ଫୋନରୁ ଖାଲି କରାଯାଇଛି, କିମ୍ବା ଆପଣଙ୍କ ପୁରୁଣା ଫୋନରୁ ସ୍ଥାନାନ୍ତର ହୋଇନାହିଁ",
  "chat.media.ask_resend": "ପୁଣି ମାଗନ୍ତୁ",
  "chat.media.resend_draft": "ସେହି {kind} ପୁଣି ପଠାଇପାରିବେ କି?",
  "chat.media.kind_photo": "ଫଟୋ",
  "chat.media.kind_video": "ଭିଡିଓ",
  "chat.media.kind_voice": "ଭଏସ ନୋଟ",
  "chat.media.kind_file": "ଫାଇଲ",
  "chat.media.pause_voice": "ଭଏସ ନୋଟ ବିରତ କରନ୍ତୁ",
  "chat.media.play_voice": "ଭଏସ ନୋଟ ଚଲାନ୍ତୁ",
  "chat.media.pause_video": "ଭିଡିଓ ବିରତ କରନ୍ତୁ",
  "chat.media.play_video": "ଭିଡିଓ ଚଲାନ୍ତୁ",
  "chat.media.voice_back": "5 ସେକେଣ୍ଡ ପଛକୁ",
  "chat.media.voice_forward": "5 ସେକେଣ୍ଡ ଆଗକୁ",
  "chat.media.image": "ଛବି",
  "chat.media.tap_load_photo": "ଫଟୋ ଲୋଡ କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.media.tap_load_voice": "ଭଏସ ନୋଟ ଲୋଡ କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.media.open_document": "{name} ଖୋଲନ୍ତୁ",
  "chat.media.document": "ଡକ୍ୟୁମେଣ୍ଟ",
  "chat.media.tap_load_video": "ଭିଡିଓ ଲୋଡ କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.media.video": "ଭିଡିଓ",
  "chat.media.photo": "ଫଟୋ",
  "chat.media.close_photo": "ଫଟୋ ବନ୍ଦ କରନ୍ତୁ",
  "chat.media.save_photo": "ଫଟୋଟି ଆପଣଙ୍କ ଫଟୋରେ ସେଭ କରନ୍ତୁ",
  "chat.media.share_photo": "ଫଟୋ ସେୟାର କରନ୍ତୁ",
  "chat.media.saved_videos": "ଆପଣଙ୍କ ଭିଡିଓରେ ସେଭ ହେଲା",
  "chat.media.saved_photos": "ଆପଣଙ୍କ ଫଟୋରେ ସେଭ ହେଲା",
  "chat.media.not_saved": "ସେଭ ହେଲା ନାହିଁ",
  "chat.media.cant_open": "ଫାଇଲ ଖୋଲିପାରୁନାହିଁ",
  "chat.media.no_app":
    "ଏହି ଫାଇଲ ଖୋଲିବା କିମ୍ବା ସେୟାର କରିବା ପାଇଁ ଏହି ଡିଭାଇସରେ କୌଣସି ଆପ ଉପଲବ୍ଧ ନାହିଁ।",
  "chat.media.open_failed": "ଫାଇଲଟି ଖୋଲିହେଲା ନାହିଁ। ଏହା ହୁଏତ କ୍ୟାଶେରୁ ଖାଲି ହୋଇଯାଇଛି।",
  "media.blocked.nostr_only":
    "ଆପଣ ଏହି ବ୍ୟକ୍ତିଙ୍କୁ କେବଳ ଏକ ରିଲେ ମାଧ୍ୟମରେ ଜାଣନ୍ତି। କେବଳ ଟେକ୍ସଟ ଉପଲବ୍ଧ। ଫଟୋ, ଫାଇଲ ଓ ଭଏସ ନୋଟ ପାଇଁ ବ୍ଲୁଟୁଥ ଦରକାର।",
  "media.blocked.private_channel":
    "ବ୍ରଡକାଷ୍ଟ ଆଟାଚମେଣ୍ଟ ସ୍ୱାକ୍ଷରିତ କିନ୍ତୁ ଏନକ୍ରିପ୍ଟେଡ ନୁହେଁ, ତେଣୁ ଗୋପନ ଚ୍ୟାନେଲରେ ଗୋଟିଏ ପଠାଇଲେ ଏହା ଖୋଲାଖୋଲି ଯିବ, ଯେତେବେଳେ ଏଠାରେ ଟେକ୍ସଟ ଏନକ୍ରିପ୍ଟେଡ ରହେ।",
  "media.blocked.private_group":
    "ବ୍ରଡକାଷ୍ଟ ଆଟାଚମେଣ୍ଟ ସ୍ୱାକ୍ଷରିତ କିନ୍ତୁ ଏନକ୍ରିପ୍ଟେଡ ନୁହେଁ, ତେଣୁ ଗୋପନ ଗ୍ରୁପରେ ଗୋଟିଏ ପଠାଇଲେ ଏହା ଖୋଲାଖୋଲି ଯିବ, ଯେତେବେଳେ ଏଠାରେ ଟେକ୍ସଟ ଏନକ୍ରିପ୍ଟେଡ ରହେ।",
  "media.blocked.group_voice":
    "ଲାଇଭ ଭଏସ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ଗ୍ରୁପ ସଦସ୍ୟଙ୍କ ପାଖରେ ପହଞ୍ଚେ। ଏବେ ଏହି ଗ୍ରୁପର କେହି ପରିସର ଭିତରେ ନାହାନ୍ତି। ଗ୍ରୁପକୁ ଭଏସ ନୋଟ ପାଇଁ ଇଣ୍ଟରନେଟ ଦରକାର।",
  "media.blocked.group_voice_tor":
    "ଲାଇଭ ଭଏସ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ଗ୍ରୁପ ସଦସ୍ୟଙ୍କ ପାଖରେ ପହଞ୍ଚେ। ଏବେ ଏହି ଗ୍ରୁପର କେହି ପରିସର ଭିତରେ ନାହାନ୍ତି। Tor ଚାଲୁ ଥିବାବେଳେ ଭଏସ ନୋଟ ଇଣ୍ଟରନେଟ ଦେଇ ଯାଇପାରିବ ନାହିଁ।",
  "media.blocked.group_voice_off":
    "ଗ୍ରୁପରେ କଥା ହେବା ଲାଇଭ ଭଏସ ବ୍ୟବହାର କରେ, ଯାହା ବନ୍ଦ ଅଛି। ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ସଦସ୍ୟଙ୍କ ପାଖରେ ପହଞ୍ଚିବାକୁ ସେଟିଂସରେ ଏହାକୁ ଚାଲୁ କରନ୍ତୁ।",
  "media.blocked.location_channel":
    "ସ୍ଥାନ ଚ୍ୟାନେଲ ଇଣ୍ଟରନେଟ ଦେଇ ଲୋକଙ୍କ ପାଖରେ ପହଞ୍ଚେ, ଏବଂ ଫଟୋ, ଫାଇଲ ଓ ଭଏସ ନୋଟ ବ୍ଲୁଟୁଥ ଦେଇ ଯାଏ, ତେଣୁ ସେଗୁଡ଼ିକ କେବେ ବି ପହଞ୍ଚିବ ନାହିଁ।",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "ଲୋକେସନ ସେୟାର ହେଲା",
  "chat.location.received_summary": "ନିଜର ଲୋକେସନ ସେୟାର କଲେ",
  "chat.location.title": "ଲୋକେସନ",
  "chat.location.away": "{direction} ଦିଗରେ {distance}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "ମ୍ୟାପରେ ଖୋଲନ୍ତୁ",
  "chat.location.no_forward": "ଲୋକେସନ ଫରୱାର୍ଡ କରାଯାଏ ନାହିଁ",
  "chat.location.no_forward_body":
    "ଲୋକେସନ ଜଣେ ବ୍ୟକ୍ତିଙ୍କୁ ପଠାଯାଏ। ଅନ୍ୟ କାହାକୁ ଦେବାକୁ ଚାହିଁଲେ ତା ବଦଳରେ ନିଜର ଲୋକେସନ ସେୟାର କରନ୍ତୁ।",
  "chat.location.no_fix": "ଏହା କେତେ ଦୂର ଦେଖିବାକୁ ଲୋକେସନ ଅନୁମତି ଦିଅନ୍ତୁ",
  "chat.location.send_title": "ଆପଣଙ୍କ ଲୋକେସନ ପଠାନ୍ତୁ",
  "chat.location.send_body":
    "{name} ଗୋଟିଏ ବିନ୍ଦୁ ଦେଖିବେ: ଆପଣ ଏବେ କେଉଁଠି ଅଛନ୍ତି। ଏହା ଅପଡେଟ ହେଉ ରହେ ନାହିଁ।",
  "chat.location.send": "ଲୋକେସନ ପଠାନ୍ତୁ",
  "chat.location.finding": "ଆପଣଙ୍କ ଲୋକେସନ ଖୋଜାଯାଉଛି…",
  "chat.location.no_location": "ଆପଣଙ୍କ ଲୋକେସନ ମିଳିଲା ନାହିଁ",
  "chat.location.no_location_body":
    "ଲୋକେସନ ଆକ୍ସେସ ଅନୁମତି ଦିଅନ୍ତୁ ଏବଂ ଲୋକେସନ ସେବା ଚାଲୁ ଅଛି ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.location.not_delivered": "ଆପଣଙ୍କ ଲୋକେସନ ପଠାଯାଇପାରିଲା ନାହିଁ",
  "chat.location.not_delivered_body":
    "ଲୋକେସନ କେବଳ ସାମ୍ପ୍ରତିକ ଥିବାବେଳେ ପଠାଇବା ଉପଯୋଗୀ, ତେଣୁ ଏହାକୁ ପରେ ପଠାଇବା ପାଇଁ ରଖାଯାଏ ନାହିଁ। {name} ପାଖରେ ପହଞ୍ଚିହେଲେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "chat.location.direction.n": "ଉତ୍ତର",
  "chat.location.direction.ne": "ଉତ୍ତର-ପୂର୍ବ",
  "chat.location.direction.e": "ପୂର୍ବ",
  "chat.location.direction.se": "ଦକ୍ଷିଣ-ପୂର୍ବ",
  "chat.location.direction.s": "ଦକ୍ଷିଣ",
  "chat.location.direction.sw": "ଦକ୍ଷିଣ-ପଶ୍ଚିମ",
  "chat.location.direction.w": "ପଶ୍ଚିମ",
  "chat.location.direction.nw": "ଉତ୍ତର-ପଶ୍ଚିମ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ଘଣ୍ଟି ପଠାଗଲା",
  "chat.ring.received_summary": "ଘଣ୍ଟି ବଜାଇଲେ",
  "chat.ring.alert.title": "{sender} ଘଣ୍ଟି ବଜାଉଛନ୍ତି",
  "chat.ring.alert.body": "ଆପଣଙ୍କ ମେସେଜ ଦେଖନ୍ତୁ",
  "chat.ring.alert.open": "ଖୋଲନ୍ତୁ",
  "chat.ring.alert.snooze": "1 ଘଣ୍ଟା ପାଇଁ ସ୍ନୁଜ କରନ୍ତୁ",
  "chat.ring.sent_snoozed": "ଘଣ୍ଟି ପଠାଗଲା · ସ୍ନୁଜ ହୋଇଛି",
  "chat.ring.sent_too_soon": "ଘଣ୍ଟି ପଠାଗଲା · ବହୁତ ଶୀଘ୍ର",
  "chat.ring.sent_not_allowed": "ଘଣ୍ଟି ପଠାଗଲା · ଅନୁମତି ନାହିଁ",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ଏଠାରେ ଭଏସ ନୋଟ ଉପଲବ୍ଧ ନାହିଁ",
  "chat.voice.hold_live": "ଲାଇଭ କଥା ହେବାକୁ ଦବାଇ ରଖନ୍ତୁ",
  "chat.voice.hold_record": "ଭଏସ ନୋଟ ରେକର୍ଡ କରିବାକୁ ଦବାଇ ରଖନ୍ତୁ",
  "chat.voice.cancel_recording": "ରେକର୍ଡିଂ ବାତିଲ କରନ୍ତୁ",
  "chat.voice.slide_cancel": "ବାତିଲ କରିବାକୁ ସ୍ଲାଇଡ କରନ୍ତୁ",
  "chat.voice.release_cancel": "ବାତିଲ କରିବାକୁ ଛାଡ଼ନ୍ତୁ",
  "chat.voice.a11y_toggle": "କଥା ହେବା ଆରମ୍ଭ କିମ୍ବା ବନ୍ଦ କରିବାକୁ ଦୁଇଥର ଟ୍ୟାପ କରନ୍ତୁ।",
  "chat.voice.limit_reached": "ଦୁଇ ମିନିଟର ସୀମା ପୂରଣ ହେଲା, ପଠାଇବାକୁ ଛାଡ଼ନ୍ତୁ",
  "chat.voice.limit_sent": "ଦୁଇ ମିନିଟର ସୀମା ପୂରଣ ହେଲା, ନୋଟ ପଠାଗଲା",
  "chat.voice.stop_send": "ରେକର୍ଡିଂ ବନ୍ଦ କରି ପଠାନ୍ତୁ",
  "chat.voice.not_recorded": "ଭଏସ ନୋଟ ରେକର୍ଡ ହେଲା ନାହିଁ",
  "chat.video_note.hold": "ଭିଡିଓ ନୋଟ ରେକର୍ଡ କରିବାକୁ ଦବାଇ ରଖନ୍ତୁ",
  "chat.video_note.a11y_toggle": "ରେକର୍ଡିଂ ଆରମ୍ଭ କିମ୍ବା ବନ୍ଦ କରିବାକୁ ଦୁଇଥର ଟ୍ୟାପ କରନ୍ତୁ।",
  "chat.video_note.not_recorded": "ଭିଡିଓ ନୋଟ ରେକର୍ଡ ହେଲା ନାହିଁ",
  "chat.video_note.limit_sent": "ସମୟ ସରିଗଲା, ଭିଡିଓ ନୋଟ ପଠାଗଲା",
  "chat.video_note.a11y": "ଭିଡିଓ ନୋଟ, ଶବ୍ଦ ପାଇଁ ଦୁଇଥର ଟ୍ୟାପ କରନ୍ତୁ",
  "chat.video_note.sound_on": "ଶବ୍ଦ ଚାଲୁ କରନ୍ତୁ",
  "chat.video_note.sound_off": "ଶବ୍ଦ ବନ୍ଦ କରନ୍ତୁ",
  "chat.live_video.preview": "ଲାଇଭ ଭିଡିଓ",
  "chat.live_video.badge": "ଲାଇଭ",
  "chat.live_video.reconnecting": "ପୁଣି ସଂଯୋଗ ହେଉଛି…",
  "chat.live_video.a11y": "{name} ଲାଇଭ ଅଛନ୍ତି। ଦେଖିବାକୁ ଦୁଇଥର ଟ୍ୟାପ କରନ୍ତୁ।",
  "chat.live_video.live_from": "{name} ଲାଇଭ ଅଛନ୍ତି",
  "chat.live_video.sound": "ଶବ୍ଦ",
  "chat.live_video.ended": "ଷ୍ଟ୍ରିମ ଶେଷ ହେଲା",
  "chat.live_video.title": "ଲାଇଭ ଭିଡିଓ",
  "chat.live_video.go_live": "ଲାଇଭ ଯାଆନ୍ତୁ",
  "chat.live_video.end": "ଶେଷ କରନ୍ତୁ",
  "chat.live_video.ending": "ଶେଷ ହେଉଛି…",
  "chat.live_video.end_title": "ଲାଇଭ ଭିଡିଓ ଶେଷ କରିବେ?",
  "chat.live_video.end_body":
    "ଶେଷ କଲେ ରେକର୍ଡିଂ ଏହି ଚାଟରେ ରହେ। ହଟାଇଲେ ଦେଖୁଥିବା ସମସ୍ତଙ୍କୁ ମଧ୍ୟ ଏହାକୁ ହଟାଇବାକୁ କୁହାଯାଏ।",
  "chat.live_video.discard": "ରେକର୍ଡିଂ ହଟାଇ ଦିଅନ୍ତୁ",
  "chat.live_video.keep": "ଷ୍ଟ୍ରିମିଂ ଜାରି ରଖନ୍ତୁ",
  "chat.live_video.audience_room": "ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ସମସ୍ତେ ଦେଖିପାରିବେ।",
  "chat.live_video.audience_dm": "କେବଳ {name} ଦେଖିପାରିବେ।",
  "chat.live_video.nobody": "ଏବେ ଦେଖିବା ପାଇଁ ପରିସର ଭିତରେ କେହି ନାହାନ୍ତି।",
  "chat.live_video.signal_good": "ଠିକ ଚାଲୁଛି",
  "chat.live_video.signal_weak": "ପଛରେ ପଡ଼ୁଛି",
  "chat.live_video.signal_poor": "ଭିଡିଓ ପାଇଁ ବହୁତ ଧୀର, କେବଳ ଶବ୍ଦ ପଠାଯାଉଛି",
  "chat.live_video.mic": "ମାଇକ୍ରୋଫୋନ",
  "chat.live_video.no_sound": "ଶବ୍ଦ ନାହିଁ",
  "chat.live_video.flip": "କ୍ୟାମେରା ବଦଳାନ୍ତୁ",
  "chat.live_video.camera_lost": "କ୍ୟାମେରା ବନ୍ଦ ହୋଇଗଲା, ତେଣୁ ଷ୍ଟ୍ରିମ ଶେଷ ହେଲା",
  "chat.live_video.failed": "ଲାଇଭ ଯାଇପାରିଲା ନାହିଁ",
  "chat.live_video.kept_here":
    "ଫାଇଲ ଭାବେ ପଠାଇବାକୁ ବହୁତ ଲମ୍ବା। ଦେଖିଥିବା ପ୍ରତ୍ୟେକ ନିଜ ନିଜର କପି ରଖନ୍ତି।",
  "chat.voice.lift_lock": "ହାତ ନ ଲଗାଇ ରେକର୍ଡ କରିବାକୁ ଉପରକୁ ସ୍ଲାଇଡ କରନ୍ତୁ",
  "chat.voice.live_speaking": "{name} କହୁଛନ୍ତି",
  "chat.voice.live_ended": "ଶେଷ ହେଲା",
  "chat.voice.live_stopped": "ଲାଇଭ ଭଏସ ଶେଷ ହେଲା",
  "voice.unavailable": "ଲାଇଭ ଭଏସ ଉପଲବ୍ଧ ନାହିଁ",
  "voice.recording_stopped": "ରେକର୍ଡିଂ ବନ୍ଦ ହେଲା",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "କ୍ୟାମେରା ଆକ୍ସେସ",
  "chat.perm.camera_purpose": "ପଠାଇବା ପାଇଁ ଫଟୋ ନେବା",
  "chat.perm.photo_label": "ଫଟୋ ଆକ୍ସେସ",
  "chat.perm.photo_purpose": "ପଠାଇବା ପାଇଁ ଫଟୋ କିମ୍ବା ଭିଡିଓ ବାଛିବା",
  "chat.perm.photo_save_purpose": "ଏହାକୁ ଆପଣଙ୍କ ଫଟୋରେ ସେଭ କରିବା",
  "chat.perm.mic_label": "ମାଇକ୍ରୋଫୋନ ଆକ୍ସେସ",
  "chat.perm.mic_live_purpose": "ପାଖରେ ଥିବା ଲୋକଙ୍କ ସହ କଥା ହେବା",
  "chat.perm.mic_note_purpose": "ଭଏସ ନୋଟ ରେକର୍ଡ କରିବା",
  "chat.perm.video_note_purpose": "ଭିଡିଓ ନୋଟ ରେକର୍ଡ କରିବା",
  "chat.perm.live_video_purpose": "ଲାଇଭ ଯିବା",
  "chat.perm.recording_stopped": "ରେକର୍ଡିଂ ବନ୍ଦ ହେଲା",
  "chat.perm.record_failed": "ରେକର୍ଡିଂ ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ। ମାଇକ୍ରୋଫୋନ ଅନୁମତି ଦେଖନ୍ତୁ।",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "ଦାବି କରାଗଲା",
  "chat.ecash.reclaimed": "ଫେରାଇ ନିଆଗଲା",
  "chat.ecash.locked": "ଅନ୍ୟ କାହା ପାଇଁ ଲକ ହୋଇଛି",
  "chat.ecash.claiming": "ଦାବି କରାଯାଉଛି…",
  "chat.ecash.claim": "ଦାବି କରନ୍ତୁ",
  "chat.ecash.claim_amount": "{amount} {unit} ଦାବି କରନ୍ତୁ",
  "chat.ecash.already_claimed": "ପୂର୍ବରୁ ଦାବି କରାଯାଇଛି",
  "chat.ecash.already_claimed_body":
    "ଏହି ଟୋକେନର ସବୁକିଛି ପୂର୍ବରୁ ଆପଣଙ୍କ ୱାଲେଟରେ ଅଛି, ତେଣୁ କିଛି ଯୋଗ ହେଲା ନାହିଁ।",

  // ---- Chats: channel info ----
  "chat.info.about": "ବିଷୟରେ",
  "chat.info.group_desc":
    "ଏକ ଗୋପନ ଗ୍ରୁପ। କେବଳ ଏହାର ସଦସ୍ୟମାନେ ବ୍ଲୁଟୁଥ କିମ୍ବା ଇଣ୍ଟରନେଟ ଦେଇ ଏହା ପଢ଼ିପାରିବେ।",
  "chat.info.teleported_desc":
    "ଏହି geohash ଖଣ୍ଡ ପାଇଁ ଏକ ସାର୍ବଜନୀନ ସ୍ଥାନ ଚ୍ୟାନେଲ। ଖଣ୍ଡ ଭିତରେ Airhop କିମ୍ବା bitchat ବ୍ୟବହାର କରୁଥିବା ଯେକେହି ଇଣ୍ଟରନେଟ ଦେଇ ଏହା ସେୟାର କରନ୍ତି। ଆପଣ ଦୂରରୁ ଅଛନ୍ତି, ଶାରୀରିକ ଭାବେ ଏଠାରେ ନାହାନ୍ତି।",
  "chat.info.custom_desc":
    "ଏକ କଷ୍ଟମ ଚ୍ୟାନେଲ। ନାମ ଜାଣିଥିବା ଯେକେହି ଯେକୌଣସି Airhop କିମ୍ବା bitchat ଡିଭାଇସରୁ ଯୋଗ ଦେଇପାରିବେ।",
  "chat.info.private_e2ee": "ଗୋପନ · ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ",
  "chat.info.public_plain": "ସାର୍ବଜନୀନ · ଏନକ୍ରିପ୍ଟେଡ ନୁହେଁ",
  "chat.info.teleport_privacy":
    "ଆପଣ ଦୂରରୁ ଖୋଲିଥିବା ଏକ ସ୍ଥାନ। ଏହା ଇଣ୍ଟରନେଟ ଦେଇ ଏହି ଖଣ୍ଡର ସମସ୍ତଙ୍କ ପାଖରେ ପହଞ୍ଚେ, ଏବଂ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ କାହା ପାଖରେ ନୁହେଁ।",
  "chat.info.location_off_privacy":
    "ଲୋକେସନ ବନ୍ଦ ଅଛି, ତେଣୁ ଏହି ଚ୍ୟାନେଲ କେବଳ ବ୍ଲୁଟୁଥ ଦେଇ ପାଖରେ ଥିବା ଡିଭାଇସ ପାଖରେ ପହଞ୍ଚେ। ଇଣ୍ଟରନେଟ ଦେଇ ଏହାର ଏଲାକା ଖଣ୍ଡରେ ପହଞ୍ଚିବାକୁ ଲୋକେସନ ଚାଲୁ କରନ୍ତୁ।",
  "chat.info.invite_privacy":
    "ଲିଙ୍କ ଦେଇ ଆପଣ ଆମନ୍ତ୍ରଣ କରିଥିବା ଲୋକ ହିଁ ଏହା ପଢ଼ିପାରିବେ। ଅନ୍ୟ ସମସ୍ତଙ୍କଠାରୁ, ପାଖରେ ଥିବା ଲୋକଙ୍କଠାରୁ ମଧ୍ୟ, ଏହା ଲୁଚି ରହେ।",
  "chat.info.public_privacy":
    "ଯୋଗ ଦେଉଥିବା ଯେକେହି ପ୍ରତ୍ୟେକ ମେସେଜ ପଢ଼ିପାରିବେ। ଗୋପନ କଥାବାର୍ତ୍ତା ପାଇଁ ସିଧା ମେସେଜ ବ୍ୟବହାର କରନ୍ତୁ; ସିଧା ମେସେଜ ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ।",
  "chat.info.remove_member": "ସଦସ୍ୟ କାଢ଼ି ଦିଅନ୍ତୁ",
  "chat.info.remove_member_body":
    "ଗ୍ରୁପରୁ {name} କାଢ଼ିବେ? ଗ୍ରୁପ କୀ ବଦଳିଯାଏ, ତେଣୁ ସେମାନେ ଆଉ ନୂଆ ମେସେଜ ପଢ଼ିପାରିବେ ନାହିଁ।",
  "chat.info.message_member": "{name} ପାଇଁ ମେସେଜ",
  "chat.info.remove_member_a11y": "{name} କାଢ଼ି ଦିଅନ୍ତୁ",
  "chat.info.no_addable":
    "ଯୋଗ କରିବାକୁ ପହଞ୍ଚିହେଉଥିବା କେହି ନାହାନ୍ତି। ସଦସ୍ୟମାନେ ପାଖରେ ଥିବା ଦରକାର।",
  "chat.info.teleported_tag": "{level}  ·  ଦୂରରୁ",
  "chat.info.active": "ସକ୍ରିୟ",
  "chat.info.members": "ସଦସ୍ୟ",
  "chat.info.bookmark": "ଏହି ସ୍ଥାନ ବୁକମାର୍କ କରନ୍ତୁ",
  "chat.info.remove_bookmark": "ବୁକମାର୍କ କାଢ଼ି ଦିଅନ୍ତୁ",
  "chat.info.default_notice":
    "ଡିଫଲ୍ଟ ଚ୍ୟାନେଲ ଛାଡ଼ିହେବ ନାହିଁ। ସେଗୁଡ଼ିକ Airhop ମେସ ପ୍ରୋଟୋକଲର ଅଂଶ।",
  "chat.info.custom_channel": "କଷ୍ଟମ ଚ୍ୟାନେଲ",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash କପି କରନ୍ତୁ",
  "chat.info.relays": "ରିଲେ",
  "chat.info.show_relays": "ଏହି ଚ୍ୟାନେଲ ବହନ କରୁଥିବା ରିଲେଗୁଡ଼ିକ ଦେଖାନ୍ତୁ",
  "chat.info.relay_custom": "କଷ୍ଟମ",
  "chat.info.relays_none": "କିଛି ନାହିଁ। ଏହି ଖଣ୍ଡ ଏବେ କେବଳ ବ୍ଲୁଟୁଥରେ ଅଛି।",
  "chat.info.search_members": "ସଦସ୍ୟ ସନ୍ଧାନ କରନ୍ତୁ",
  "chat.info.search_members_placeholder": "ସଦସ୍ୟ ସନ୍ଧାନ କରନ୍ତୁ…",
  "chat.info.teleported": "ଦୂରରୁ",
  "chat.info.creator": "ନିର୍ମାତା",
  "chat.info.no_matches": "କୌଣସି ମେଳ ନାହିଁ",
  "chat.info.no_one_here": "ଏପର୍ଯ୍ୟନ୍ତ ଏଠାରେ କେହି ନାହାନ୍ତି",
  "chat.info.add_members": "ସଦସ୍ୟ ଯୋଗ କରନ୍ତୁ",
  "chat.info.add_selected": "ବଛାଯାଇଥିବା ସଦସ୍ୟଙ୍କୁ ଯୋଗ କରନ୍ତୁ",
  "chat.info.add": "ଯୋଗ କରନ୍ତୁ",
  "chat.info.leave_group": "ଗ୍ରୁପ ଛାଡ଼ନ୍ତୁ",
  "chat.info.leave_channel": "ଚ୍ୟାନେଲ ଛାଡ଼ନ୍ତୁ",
  "chat.info.leave": "ଛାଡ଼ନ୍ତୁ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date} ଠାରୁ ଚାଟ କରୁଛନ୍ତି",
  "chat.contact.verified_since": "{date} ଠାରୁ ଯାଞ୍ଚିତ",
  "chat.contact.anonymous": "ଅଜ୍ଞାତ",
  "chat.contact.anonymous_desc":
    "ଯାଞ୍ଚ କରିବା ପାଇଁ କୌଣସି ସ୍ଥାୟୀ ପରିଚୟ ନଥିବା ଏକ geohash ଛଦ୍ମନାମ",
  "chat.contact.verified": "ଯାଞ୍ଚିତ",
  "chat.contact.verified_desc": "ସେମାନଙ୍କ QR କୋଡ ସ୍କାନ କରାଯାଇଛି",
  "chat.contact.verified_desc_compared": "ସେମାନଙ୍କ ସହ କୋଡ ମିଳାଯାଇଛି",
  "chat.contact.not_verified": "ଯାଞ୍ଚ ହୋଇନାହିଁ",
  "chat.contact.not_verified_desc":
    "ଏହା ପ୍ରକୃତରେ ସେମାନେ ବୋଲି ନିଶ୍ଚିତ କରିବାକୁ ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ, କିମ୍ବା କଲରେ ଗୋଟିଏ କୋଡ ମିଳାନ୍ତୁ",
  "chat.contact.e2ee": "ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ",
  "chat.contact.e2ee_nostr": "NIP-17 ଗିଫ୍ଟ-ରାପ୍ଡ, ତେଣୁ ରିଲେଗୁଡ଼ିକ ଏହା ପଢ଼ିପାରନ୍ତି ନାହିଁ",
  "chat.contact.e2ee_mesh": "Noise XX, ସହିତ Airhop ଡିଭାଇସ ମଧ୍ୟରେ Double Ratchet",
  "chat.contact.copy_nostr": "Nostr ପବ୍ଲିକ କୀ କପି କରନ୍ତୁ",
  "chat.contact.nostr_key": "Nostr ପବ୍ଲିକ କୀ",
  "chat.contact.cell_key_note":
    "ଏହି କୀ ଆପଣମାନେ ଭେଟିଥିବା ଏଲାକାର। ଆପଣଙ୍କ ମଧ୍ୟରୁ କେହି ଜଣେ ସ୍ଥାନ ବଦଳାଇଲେ ଏହା ବଦଳିଯାଏ, ଏବଂ ସେହି ସହ କଥାବାର୍ତ୍ତା ବନ୍ଦ ହୋଇଯାଏ। ଯେକୌଣସି ସ୍ଥାନରେ କଥା ହେବାକୁ ଯୋଗାଯୋଗ ବିନିମୟ କରନ୍ତୁ।",
  "chat.contact.peer_name": "ଲୋକଙ୍କ ନାମ",
  "chat.contact.peer_id": "ପିଅର ID",
  "chat.contact.rename": "ନାମ ବଦଳାନ୍ତୁ",
  "chat.contact.rename_needs_contact":
    "ଯାହାଙ୍କ କୀ ଆପଣଙ୍କ ପାଖରେ ଅଛି, ସେମାନଙ୍କ ନାମ ଆପଣ ବଦଳାଇପାରିବେ। ପ୍ରଥମେ ଯୋଗାଯୋଗ ବିନିମୟ କରନ୍ତୁ, ତାପରେ ଏହା କେବଳ ଆପଣ ଦେଖୁଥିବା ଏକ ନାମ ହେବ।",
  "chat.contact.rename_needs_keys":
    "ଏହି ଯୋଗାଯୋଗ ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ କୀ ନାହିଁ। ସେମାନଙ୍କୁ ମେସେଜ କରନ୍ତୁ, କିମ୍ବା ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ, ତାପରେ ଆପଣ ସେମାନଙ୍କୁ କେବଳ ଆପଣ ଦେଖୁଥିବା ଏକ ନାମ ଦେଇପାରିବେ।",
  "chat.contact.renamed_by_you": "ସେମାନଙ୍କ ପାଇଁ ଆପଣଙ୍କ ଦିଆ ନାମ",
  "chat.contact.copy_peer_id": "ପିଅର ID କପି କରନ୍ତୁ",
  "chat.contact.verify": "ଯୋଗାଯୋଗ ଯାଞ୍ଚ କରନ୍ତୁ",
  "chat.contact.allow_ring": "ଘଣ୍ଟି ଆଲର୍ଟ ଅନୁମତି ଦିଅନ୍ତୁ",
  "chat.contact.allow_ring_desc":
    "ଏହି କଥାବାର୍ତ୍ତା ମ୍ୟୁଟ ଥିଲେ ବି, ଆପଣଙ୍କ ଧ୍ୟାନ ଆକର୍ଷଣ ପାଇଁ ସେମାନଙ୍କୁ ଆପଣଙ୍କ ଫୋନରେ ଘଣ୍ଟି ବଜାଇବାକୁ ଦିଅନ୍ତୁ। ସାଇଲେଣ୍ଟ ମୋଡ ଓ “ବିରକ୍ତ କରନ୍ତୁ ନାହିଁ” ତଥାପି ଲାଗୁ ହୁଏ।",
  "chat.contact.allow_ring_needs_keys":
    "ଏହି ଯୋଗାଯୋଗ ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ କୀ ନାହିଁ। ସେମାନଙ୍କୁ ଘଣ୍ଟି ବଜାଇବାକୁ ଦେବା ପାଇଁ ମେସେଜ କରନ୍ତୁ, କିମ୍ବା ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ।",
  "chat.contact.allow_ring_master_off":
    "ଆପଣ ସେଟିଂସରେ “{setting}” ଚାଲୁ ନ କରିବା ପର୍ଯ୍ୟନ୍ତ କେହି ଆପଣଙ୍କ ଫୋନରେ ଘଣ୍ଟି ବଜାଇପାରିବେ ନାହିଁ।",
  "chat.contact.ring_action": "ଘଣ୍ଟି ବଜାନ୍ତୁ",
  "chat.contact.ringing": "ଘଣ୍ଟି ବାଜୁଛି…",
  "chat.contact.ring_hint_nearby": "ସେମାନେ ପାଖରେ ଥିବାବେଳେ ହିଁ ଘଣ୍ଟି କାମ କରେ",
  "chat.contact.ring_hint_not_allowed":
    "ସେମାନେ ଆପଣଙ୍କୁ ଘଣ୍ଟି ବଜାଇବାକୁ ଅନୁମତି ଦେଇନାହାନ୍ତି",
  "chat.contact.ring_hint_snoozed": "ସେମାନେ ଆପାତତଃ ଘଣ୍ଟି ସ୍ନୁଜ କରିଛନ୍ତି",
  "chat.contact.ring_hint_too_soon": "ସେମାନଙ୍କୁ କିଛି କ୍ଷଣ ପୂର୍ବରୁ ଘଣ୍ଟି ବଜାଯାଇଥିଲା",
  "chat.contact.ring_hint_again_in": "{time} ପରେ ପୁଣି ଘଣ୍ଟି ବଜାନ୍ତୁ",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ନୋଟିସ",
  "chat.notices.post_area": "ଏହି ଏଲାକାରେ ଏକ ନୋଟିସ ପୋଷ୍ଟ କରନ୍ତୁ",
  "chat.notices.post_mesh": "ମେସରେ ଏକ ନୋଟିସ ପୋଷ୍ଟ କରନ୍ତୁ",
  "chat.notices.mark_urgent": "ଜରୁରୀ ଚିହ୍ନିତ କରନ୍ତୁ",
  "chat.notices.post": "ନୋଟିସ ପୋଷ୍ଟ କରନ୍ତୁ",
  "chat.notices.post_short": "ପୋଷ୍ଟ କରନ୍ତୁ",
  "chat.notices.delete": "ନୋଟିସ ଡିଲିଟ କରନ୍ତୁ",
  "chat.notices.delete_title": "ଏହି ନୋଟିସ ଡିଲିଟ କରିବେ?",
  "chat.notices.delete_body":
    "ଏହା ଥିବା ସମସ୍ତଙ୍କୁ ଏହାକୁ କାଢ଼ି ଦେବାକୁ କୁହାଯାଏ। ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",
  "chat.notices.permanent": "ସ୍ଥାୟୀ",
  "chat.notices.fades_soon": "ଶୀଘ୍ର ମିଳାଇଯିବ",
  "chat.notices.1_hour": "1 ଘଣ୍ଟା",
  "chat.notices.6_hours": "6 ଘଣ୍ଟା",
  "chat.notices.24_hours": "24 ଘଣ୍ଟା",
  "chat.notices.7_days": "7 ଦିନ",
  "chat.notices.fading": "ମିଳାଇଯାଉଛି",
  "chat.notices.scope_geo": "ସ୍ଥାନ",
  "chat.notices.scope_mesh": "ମେସ",
  "chat.notices.urgent_short": "ଜରୁରୀ",
  "chat.notices.permanent_warning":
    "କେବେ ମିଳାଇଯାଏ ନାହିଁ। ସାର୍ବଜନୀନ ଏବଂ ଏହି ଏଲାକା ସହ ଜଡ଼ିତ, ଏବଂ ଆପଣ ଏହାକୁ ଫେରାଇ ନେଇପାରିବେ ନାହିଁ।",
  "chat.notices.none":
    "ଏପର୍ଯ୍ୟନ୍ତ ନୋଟିସ ନାହିଁ। ଅନ୍ୟମାନଙ୍କ ପାଇଁ ଏଠାରେ ରହିବାକୁ ଗୋଟିଏ ପୋଷ୍ଟ କରନ୍ତୁ।",

  // ---- Chats: search results ----
  "chat.search.photos": "ଫଟୋ",
  "chat.search.videos": "ଭିଡିଓ",
  "chat.search.audio": "ଅଡିଓ",
  "chat.search.documents": "ଡକ୍ୟୁମେଣ୍ଟ",
  "chat.search.links": "ଲିଙ୍କ",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "{filter} ଅନୁସାରେ ଫିଲ୍ଟର କରନ୍ତୁ",
  "chat.search.no_photos": "ଏପର୍ଯ୍ୟନ୍ତ ଫଟୋ ନାହିଁ",
  "chat.search.no_videos": "ଏପର୍ଯ୍ୟନ୍ତ ଭିଡିଓ ନାହିଁ",
  "chat.search.no_audio": "ଏପର୍ଯ୍ୟନ୍ତ ଅଡିଓ ନାହିଁ",
  "chat.search.no_documents": "ଏପର୍ଯ୍ୟନ୍ତ ଡକ୍ୟୁମେଣ୍ଟ ନାହିଁ",
  "chat.search.no_links": "ଏପର୍ଯ୍ୟନ୍ତ ଲିଙ୍କ ନାହିଁ",
  "chat.search.no_ecash": "ଏପର୍ଯ୍ୟନ୍ତ ecash ନାହିଁ",
  "chat.search.no_photos_matching": "“{query}” ସହ ମେଳ ଖାଉଥିବା କୌଣସି ଫଟୋ ନାହିଁ",
  "chat.search.no_videos_matching": "“{query}” ସହ ମେଳ ଖାଉଥିବା କୌଣସି ଭିଡିଓ ନାହିଁ",
  "chat.search.no_audio_matching": "“{query}” ସହ ମେଳ ଖାଉଥିବା କୌଣସି ଅଡିଓ ନାହିଁ",
  "chat.search.no_documents_matching":
    "“{query}” ସହ ମେଳ ଖାଉଥିବା କୌଣସି ଡକ୍ୟୁମେଣ୍ଟ ନାହିଁ",
  "chat.search.no_links_matching": "“{query}” ସହ ମେଳ ଖାଉଥିବା କୌଣସି ଲିଙ୍କ ନାହିଁ",
  "chat.search.no_ecash_matching": "“{query}” ସହ ମେଳ ଖାଉଥିବା କୌଣସି ecash ନାହିଁ",
  "chat.search.result_a11y": "{chat}, {sender} ଠାରୁ {kind}",
  "chat.search.result_mine_a11y": "{chat}, ଆପଣ ପଠାଇଥିବା {kind}",
  "chat.search.section_chats": "ଚାଟ",
  "chat.search.section_messages": "ମେସେଜ",
  "chat.search.section_notices": "ନୋଟିସ",
  "chat.search.hint": "ମେସେଜ ଓ ଚାଟ ସନ୍ଧାନ କରନ୍ତୁ, କିମ୍ବା ଉପରେ ଏକ ଫିଲ୍ଟର ବାଛନ୍ତୁ।",
  "chat.search.no_results": "“{query}” ପାଇଁ କୌଣସି ଫଳାଫଳ ନାହିଁ",
  "chat.search.open_chat": "{name} ଖୋଲନ୍ତୁ",
  "chat.search.message_a11y": "{chat}, {sender} ଠାରୁ ମେସେଜ: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ଆପଣଙ୍କ ମେସେଜ: {snippet}",
  "chat.search.notice_a11y": "{chat} ଭିତରେ {author} ଠାରୁ ନୋଟିସ: {snippet}",
  "chat.search.urgent": "ଜରୁରୀ ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ସବୁ ପଢ଼ାଯାଇଛି ବୋଲି ଚିହ୍ନିତ କରନ୍ତୁ",
  "chat.notif.clear_list": "ତାଲିକା ଖାଲି କରନ୍ତୁ",
  "chat.notif.title": "ବିଜ୍ଞପ୍ତି",
  "chat.notif.clear_short": "ଖାଲି କରନ୍ତୁ",
  "chat.notif.close": "ବିଜ୍ଞପ୍ତି ବନ୍ଦ କରନ୍ତୁ",
  "chat.notif.none": "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବିଜ୍ଞପ୍ତି ନାହିଁ",
  "chat.notif.none_desc":
    "ଆପଣଙ୍କ ଚ୍ୟାନେଲ ଓ ଚାଟର ମେସେଜ, ଉଲ୍ଲେଖ ଓ ନୋଟିସ ଏଠାରେ ଦେଖାଯାଏ।",
  "chat.notif.new": "ନୂଆ",
  "chat.notif.notice_in": "{channel} ଚ୍ୟାନେଲରେ ନୋଟିସ",
  "chat.notif.in_room": "{room} ଭିତରେ",

  // ---- Chats: forward ----
  "chat.forward.title": "ଫରୱାର୍ଡ କରନ୍ତୁ…",
  "chat.forward.to": "{name} ପାଖକୁ ଫରୱାର୍ଡ କରନ୍ତୁ",
  "chat.forward.cant_send_here": "ଏଠାକୁ ଫରୱାର୍ଡ କରିହେବ ନାହିଁ",
  "chat.forward.cant_send_to": "{name} ପାଖକୁ ଫରୱାର୍ଡ କରିହେବ ନାହିଁ",
  "chat.forward.too_long_for_dm":
    "ସିଧା ମେସେଜ ପାଇଁ ବହୁତ ଲମ୍ବା। ଏହା ବଦଳରେ ଏହାକୁ ଏକ ଚ୍ୟାନେଲ କିମ୍ବା ଗ୍ରୁପକୁ ଫରୱାର୍ଡ କରନ୍ତୁ।",
  "chat.forward.too_long_for_public":
    "ସାର୍ବଜନୀନ ରୁମ ପାଇଁ ବହୁତ ଲମ୍ବା, ସେଠାରେ ଏହା ସ୍ପାମ ଭାବେ ଲୁଚାଯିବ। ଏହା ବଦଳରେ ଏହାକୁ ଏକ ଗ୍ରୁପକୁ ଫରୱାର୍ଡ କରନ୍ତୁ।",
  "chat.forward.channels": "ଚ୍ୟାନେଲ",
  "chat.forward.groups": "ଗ୍ରୁପ",
  "chat.forward.locations": "ସ୍ଥାନ",
  "chat.forward.dms": "ସିଧା ମେସେଜ",
  "chat.forward.none": "ଏପର୍ଯ୍ୟନ୍ତ ଅନ୍ୟ କୌଣସି ଚାଟ ନାହିଁ",
  "chat.forward.app_row": "ଫରୱାର୍ଡ କରାଯାଏ ନାହିଁ",
  "chat.forward.app_row_body":
    "ଏହି ଧାଡ଼ି କୌଣସି ବ୍ୟକ୍ତିଙ୍କଠାରୁ ନୁହେଁ, Airhop ଆପରୁ ଆସିଛି, ତେଣୁ ଆଗକୁ ଦେବାକୁ କିଛି ନାହିଁ।",
  "chat.forward.has_ecash":
    "ଏଥିରେ ecash ଅଛି, ଏବଂ ଯିଏ ପ୍ରଥମେ ଦାବି କରନ୍ତି ସେ ଟଙ୍କା ରଖନ୍ତି, ତେଣୁ ଏହା ଫରୱାର୍ଡ କରାଯାଏ ନାହିଁ।",
  "chat.forward.public_title": "{name} ପାଖକୁ ଫରୱାର୍ଡ କରିବେ?",
  "chat.forward.public_mesh_body":
    "ସେଠାରେ ପାଖରେ ଥିବା ଯେକେହି ଏହା ପଢ଼ିପାରିବେ, ଏବଂ ଏହାକୁ ଫେରାଇ ନିଆଯାଇପାରିବ ନାହିଁ।",
  "chat.forward.public_geo_body":
    "ସାର୍ବଜନୀନ ଇଣ୍ଟରନେଟ ରିଲେ ସମେତ, ଏହି ଏଲାକାର ଯେକେହି ସେଠାରେ ଏହା ପଢ଼ିପାରିବେ, ଏବଂ ଏହାକୁ ଫେରାଇ ନିଆଯାଇପାରିବ ନାହିଁ।",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "ମେସ ଆରମ୍ଭ ହେଉଛି…",
  "mesh.banner.no_bluetooth": "ଏହି ଡିଭାଇସରେ ବ୍ଲୁଟୁଥ ନାହିଁ · କେବଳ ଇଣ୍ଟରନେଟ",
  "mesh.banner.bluetooth_off": "ବ୍ଲୁଟୁଥ ବନ୍ଦ · ମେସ ଉପଲବ୍ଧ ନାହିଁ",
  "mesh.banner.bluetooth_off_wifi": "ବ୍ଲୁଟୁଥ ବନ୍ଦ · ମେସ ୱାଇ-ଫାଇ ଦେଇ ଚାଲୁଛି",
  "mesh.banner.permission_needed": "ବ୍ଲୁଟୁଥ ଅନୁମତି ଦରକାର",
  "mesh.banner.blocked": "ବ୍ଲୁଟୁଥ ଅବରୋଧିତ · ସେଟିଂସରେ ଅନୁମତି ଦିଅନ୍ତୁ",
  "mesh.banner.advertising_unsupported":
    "ଏହି ଫୋନ ଅନ୍ୟମାନଙ୍କୁ ଦେଖିପାରେ କିନ୍ତୁ ଅନ୍ୟମାନେ ଏହାକୁ ଖୋଜିପାରିବେ ନାହିଁ",
  "mesh.banner.paused": "ମେସ ବିରତ · ଆପଣ ଅନୁପସ୍ଥିତ",
  "mesh.banner.location_off": "ଲୋକେସନ ବନ୍ଦ · ସ୍ଥାନ ଚ୍ୟାନେଲ କେବଳ ପାଖରେ ପହଞ୍ଚେ",
  "mesh.banner.battery_saver": "ବ୍ୟାଟେରୀ ସେଭର · କମ ଥର ସ୍କାନ ହେଉଛି",
  "mesh.banner.wipe_incomplete":
    "ଲିଭାଇବା ଅସମ୍ପୂର୍ଣ୍ଣ · କିଛି ଡାଟା ରହିଯାଇପାରେ, ପୁଣି ଖୋଲିଲେ ପୁଣି ଚେଷ୍ଟା ହୁଏ",
  "mesh.banner.identity_elsewhere":
    "ଆପଣଙ୍କ ପରିଚୟ ଅନ୍ୟ ଏକ ଫୋନରେ ମଧ୍ୟ ଅଛି · ଯାହା ବ୍ୟବହାର କରୁନାହାନ୍ତି ତାହାକୁ ଲିଭାନ୍ତୁ",
  "mesh.banner.wifi_off": "ୱାଇ-ଫାଇ ବନ୍ଦ · ବଡ଼ ଫାଇଲ ଧୀରେ ଯାଏ",
  "mesh.banner.clock_skew": "ଏହି ଫୋନର ଘଣ୍ଟା ଭୁଲ · ତାରିଖ ଓ ସମୟ ସ୍ୱୟଂଚାଳିତ କରନ୍ତୁ",
  "mesh.banner.internet_off": "ଇଣ୍ଟରନେଟ ବନ୍ଦ · କେବଳ ବ୍ଲୁଟୁଥ",
  "mesh.banner.relaying": "ପାଖରେ କେହି ନାହାନ୍ତି · Nostr ଦେଇ ଆଗକୁ ପଠାଯାଉଛି",
  "mesh.banner.tor": "Tor ଚାଲୁ · ଇଣ୍ଟରନେଟ ଟ୍ରାଫିକ Tor ଦେଇ ଯାଉଛି",
  "mesh.banner.tor_starting": "Tor ଆରମ୍ଭ ହେଉଛି · ସଂଯୋଗ ହେଉଛି",
  "mesh.banner.tor_blocked": "Tor ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ · ମେସ ତଥାପି କାମ କରୁଛି",
  "mesh.banner.gateway": "ଇଣ୍ଟରନେଟ ଗେଟୱେ ଚାଲୁ · ପାଖ ଲୋକଙ୍କ ମେସେଜ ଆଗକୁ ପଠାଯାଉଛି",
  "mesh.banner.bridge": "ମେସ ସେତୁ ଚାଲୁ · ସାର୍ବଜନୀନ ଚାଟ ଯୋଡ଼ା ହୋଇଛି",
  "mesh.banner.background_limits": "{brand} ବ୍ୟାକଗ୍ରାଉଣ୍ଡରେ ମେସ ବିରତ କରିପାରେ",
  "mesh.banner.action.turn_on": "ଚାଲୁ କରନ୍ତୁ",
  "mesh.banner.action.allow": "ଅନୁମତି ଦିଅନ୍ତୁ",
  "mesh.banner.action.resume": "ପୁଣି ଚଲାନ୍ତୁ",
  "mesh.banner.action.fix": "ଠିକ କରନ୍ତୁ",
  "mesh.banner.hint.resume": "ମେସକୁ ପୁଣି ଆରମ୍ଭ କରେ",
  "mesh.banner.hint.enable_bluetooth": "ବ୍ଲୁଟୁଥ ଚାଲୁ କରିବାକୁ Android ସିଷ୍ଟମକୁ ଅନୁରୋଧ କରେ",
  "mesh.banner.hint.app_settings": "ସିଷ୍ଟମ ସେଟିଂସରେ Airhop ଆପର ଅନୁମତି ଖୋଲେ",
  "mesh.banner.hint.battery_settings":
    "ଏହି ଫୋନର ବ୍ୟାକଗ୍ରାଉଣ୍ଡ କାର୍ଯ୍ୟକଳାପ ସେଟିଂସ ଖୋଲେ",
  "mesh.banner.hint.tor_settings": "Airhop ଆପର Tor ସେଟିଂସ ଖୋଲେ",
  "mesh.banner.hint.enable_location":
    "ଲୋକେସନ ଆକ୍ସେସ ମାଗେ, କିମ୍ବା ସେଟିଂସରେ ଏହାକୁ କିପରି ଅନୁମତି ଦେବେ ତାହା ବୁଝାଏ",
  "mesh.banner.dismiss": "ହଟାନ୍ତୁ: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ଏହି ସୂଚନାକୁ ସବୁଦିନ ପାଇଁ ଲୁଚାଏ",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "ପାଖରେ ଥିବା ଲୋକଙ୍କୁ ସ୍କାନ କରାଯାଉଛି…",
  "mesh.radar.starting": "ମେସ ଆରମ୍ଭ ହେଉଛି…",
  "mesh.radar.no_bluetooth": "ଏହି ଡିଭାଇସରେ ବ୍ଲୁଟୁଥ ନାହିଁ",
  "mesh.radar.bluetooth_off": "ବ୍ଲୁଟୁଥ ବନ୍ଦ · ସ୍କାନ ହେଉନାହିଁ",
  "mesh.radar.permission_needed": "ବ୍ଲୁଟୁଥ ଅନୁମତି ଦରକାର",
  "mesh.radar.blocked": "ବ୍ଲୁଟୁଥ ଅବରୋଧିତ",
  "mesh.radar.hint_rings": "ବୃତ୍ତଗୁଡ଼ିକ BLE ସିଗନାଲର ଶକ୍ତି ଦେଖାଏ, ଦୂରତା ନୁହେଁ",
  "mesh.radar.hint_checking": "ବ୍ଲୁଟୁଥ ଓ ଅନୁମତି ପରୀକ୍ଷା ହେଉଛି",
  "mesh.radar.hint_internet": "ମେସେଜଗୁଡ଼ିକ ତଥାପି ଇଣ୍ଟରନେଟ ଦେଇ ଯାଏ",
  "mesh.radar.hint_turn_on": "ଲୋକଙ୍କୁ ଖୋଜିବାକୁ ବ୍ଲୁଟୁଥ ଚାଲୁ କରନ୍ତୁ",
  "mesh.radar.hint_allow": "ଲୋକଙ୍କୁ ଖୋଜିବାକୁ ବ୍ଲୁଟୁଥ ଅନୁମତି ଦିଅନ୍ତୁ",
  "mesh.radar.hint_allow_settings": "ଲୋକଙ୍କୁ ଖୋଜିବାକୁ ସେଟିଂସରେ ବ୍ଲୁଟୁଥ ଅନୁମତି ଦିଅନ୍ତୁ",
  "mesh.radar.signal_strong": "ଶକ୍ତିଶାଳୀ",
  "mesh.radar.signal_medium": "ମଧ୍ୟମ",
  "mesh.radar.signal_weak": "ଦୁର୍ବଳ",
  "mesh.radar.you_center": "ଆପଣ, ମେସର କେନ୍ଦ୍ରରେ",
  "mesh.radar.sonar_hint": "ଏକ ସୋନାର ସ୍ୱିପ ଚଲାଏ। ସ୍କାନିଂ ପୂର୍ବରୁ ନିରନ୍ତର ଚାଲୁଛି।",
  "mesh.radar.paused": "ମେସ ବିରତ · ଆପଣ ଅନୁପସ୍ଥିତ",
  "mesh.radar.ring_hint": "ବୃତ୍ତର ସ୍ଥାନ ସିଗନାଲର ଶକ୍ତି ଦର୍ଶାଏ, ଦୂରତା ନୁହେଁ",
  "mesh.radar.set_online": "ଲୋକଙ୍କୁ ଖୋଜିବାକୁ “ଆପଣ” ଟ୍ୟାବରେ ଆପଣଙ୍କ ସ୍ଥିତି “ଅନଲାଇନ” କରନ୍ତୁ",
  "mesh.radar.peer_in_range": "{name}, ପରିସର ଭିତରେ",
  "mesh.radar.peer_recent": "{name}, ସମ୍ପ୍ରତି ଦେଖାଯାଇଥିଲେ",
  "mesh.radar.relay_in_range": "{name}, ରେଡିଓ ନୋଡ, ପରିସର ଭିତରେ",
  "mesh.radar.relay_recent": "{name}, ରେଡିଓ ନୋଡ, ସମ୍ପ୍ରତି ଦେଖାଯାଇଥିଲା",
  "mesh.radar.peer_hint": "ଏହି ଲୋକଙ୍କୁ ମେସେଜ କିମ୍ବା ପେମେଣ୍ଟ କରିବାର ବିକଳ୍ପ ଖୋଲେ",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "ପାଖରେ କେହି ନାହାନ୍ତି",
  "mesh.peer.none_desc":
    "ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ଅନ୍ୟ Airhop କିମ୍ବା bitchat ଡିଭାଇସ ଏଠାରେ ଦେଖାଯାଏ।",
  "mesh.peer.id_copied": "ପିଅର ID କପି ହେଲା",
  "mesh.peer.copy_id": "ପିଅର ID କପି କରନ୍ତୁ",
  "mesh.peer.their_name": "{name} ନାମରେ ପରିଚିତ",
  "mesh.peer.in_range": "ପରିସର ଭିତରେ",
  "mesh.peer.relay": "ରେଡିଓ ନୋଡ",
  "mesh.peer.relay_body":
    "ମେସକୁ ବଢ଼ାଇବା ପାଇଁ କେହି ଚାଲୁ ରଖି ଛାଡ଼ିଥିବା ଏକ ରେଡିଓ। ଏହା ପଢ଼ିପାରୁନଥିବା ମେସେଜ ବହନ କରେ। ଏଠାରେ ମେସେଜ କରିବାକୁ କେହି ନାହାନ୍ତି।",
  "mesh.peer.relay_firmware": "ଫର୍ମୱେର {version}",
  "mesh.peer.relay_named": "{name}, ରେଡିଓ ନୋଡ",
  "mesh.peer.send_dm": "ସିଧା ମେସେଜ ପଠାନ୍ତୁ",
  "mesh.peer.message": "ମେସେଜ",
  "mesh.peer.send_sats": "ecash ପଠାନ୍ତୁ",
  "mesh.peer.view_peer_online": "{name} ଦେଖନ୍ତୁ, ଅନଲାଇନ",
  "mesh.peer.view_relay_online": "{name} ଦେଖନ୍ତୁ, ଅନଲାଇନ, ରେଡିଓ ନୋଡ",
  "mesh.peer.last_seen_at": "ଶେଷ ଥର ଦେଖାଯାଇଥିଲେ: {ago}",
  "mesh.peer.direct": "ସିଧା ସଂଯୋଗ",
  "mesh.peer.check_distance": "ଦୂରତା ମାପନ୍ତୁ",
  "mesh.peer.checking": "ମପାଯାଉଛି",
  "mesh.peer.no_reply": "କୌଣସି ଉତ୍ତର ନାହିଁ",
  "mesh.peer.no_reply_hint":
    "ସେମାନେ ହୁଏତ ସ୍ଥାନ ବଦଳାଇଛନ୍ତି, କିମ୍ବା ସେମାନଙ୍କ ଆପ ହୁଏତ ଉତ୍ତର ଦିଏ ନାହିଁ",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "ଅଞ୍ଚଳ",
  "mesh.level.province": "ରାଜ୍ୟ",
  "mesh.level.city": "ସହର",
  "mesh.level.neighborhood": "ସାହି",
  "mesh.level.block": "ଗଳି",
  "mesh.level.building": "କୋଠା",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ଖର୍ଚ୍ଚଯୋଗ୍ୟ",
  "wallet.balance.unit_hint": "ସାତୋଶି ଓ ବିଟକଏନ ମଧ୍ୟରେ ବଦଳାଏ",
  "wallet.balance.a11y": "ବାଲାନ୍ସ {value} {unit}",
  "wallet.balance.locked":
    "ୱାଲେଟ ଷ୍ଟୋରେଜ ଲକ ହୋଇଛି। ଆପଣଙ୍କ ecash ଏକ ଏନକ୍ରିପ୍ଟେଡ ଫାଇଲରେ ରଖାଯାଇଛି, ଯାହାର କୀ ଡିଭାଇସ କୀଚେନରେ ଅଛି, ଏବଂ ଏହାକୁ ଖୋଲିହେଲା ନାହିଁ। ଆପଣଙ୍କ ଡିଭାଇସ ଅନଲକ କରି Airhop ଆପ ପୁଣି ଖୋଲନ୍ତୁ।",
  "wallet.balance.tor_blocked":
    "Tor ଚାଲୁ ଅଛି, ତେଣୁ ଟଙ୍କଶାଳ ଅନୁରୋଧ ଅବରୋଧିତ: ସେଗୁଡ଼ିକ ସାଧାରଣ ଇଣ୍ଟରନେଟ ଦେଇ ଯାଇ ଆପଣଙ୍କ IP ଠିକଣାକୁ ଆପଣଙ୍କ ecash ସହ ଯୋଡ଼ିଦେବ। ମେସ ଦେଇ ପଠାଇବା ଓ ଗ୍ରହଣ କରିବା ତଥାପି କାମ କରେ। ତଥାପି ଟଙ୍କଶାଳରେ ପହଞ୍ଚିବାକୁ, ସେଟିଂସରେ “{setting}” ଚାଲୁ କରନ୍ତୁ।",
  "wallet.balance.offline":
    "ଅଫଲାଇନ। ଆପଣ ତଥାପି ପାଖରେ ଥିବା ଲୋକଙ୍କୁ ପେମେଣ୍ଟ କରିପାରିବେ ଓ ଟୋକେନ ପଠାଇପାରିବେ।",
  "wallet.balance.internet_off":
    "ଇଣ୍ଟରନେଟ ବନ୍ଦ ଅଛି, ତେଣୁ ୱାଲେଟ କେବଳ ପାଖରେ କାମ କରେ। ଟଙ୍କଶାଳରେ ପହଞ୍ଚିବାକୁ ସେଟିଂସରେ “{setting}” ଚାଲୁ କରନ୍ତୁ।",
  "wallet.balance.unconfirmed_note": "{amount} ଟଙ୍କଶାଳ ସହ ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ ହୋଇନାହିଁ",
  "wallet.balance.reserved_note": "{amount} ଚାଲୁଥିବା ଏକ ପଠାଇବା ପାଇଁ ସଂରକ୍ଷିତ",
  "wallet.balance.other_mint_note": "{amount} ଅଲଗା ଏକ ଟଙ୍କଶାଳ ଆକାଉଣ୍ଟରେ",
  "wallet.balance.test_mint_note":
    "ଏଥିରେ ଏକ ପରୀକ୍ଷା ଟଙ୍କଶାଳର ଖେଳନା ଟଙ୍କା ଅଛି। ଏହା ବିଟକଏନ ନୁହେଁ ଏବଂ ଏହାକୁ ନଗଦ କରିହେବ ନାହିଁ।",
  "wallet.token": "ଟୋକେନ",
  "wallet.action.send_disabled": "ecash ଟୋକେନ ପଠାନ୍ତୁ, ବାଲାନ୍ସ ଶୂନ୍ୟ ଥିବାରୁ ଉପଲବ୍ଧ ନାହିଁ",
  "wallet.action.scan": "ସ୍କାନ କରନ୍ତୁ",
  "wallet.action.scan_a11y": "ଏକ ଟୋକେନ, ଇନଭଏସ କିମ୍ବା npub ସ୍କାନ କରନ୍ତୁ",
  "wallet.choose.paste": "ଏକ ଟୋକେନ ପେଷ୍ଟ କରନ୍ତୁ",
  "wallet.choose.paste_desc": "ଅଫଲାଇନରେ କାମ କରେ",
  "wallet.choose.scan": "ଏକ QR କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "wallet.choose.scan_desc": "ଯେକୌଣସି ୱାଲେଟରୁ ଏକ Cashu ଟୋକେନ",
  "wallet.choose.topup": "Lightning ଦ୍ୱାରା ଟପ-ଅପ କରନ୍ତୁ",
  "wallet.choose.topup_desc": "ଯେକୌଣସି Lightning ୱାଲେଟରୁ ଏକ ଇନଭଏସ ପେମେଣ୍ଟ କରନ୍ତୁ",
  "wallet.choose.token": "ଏକ ଟୋକେନ ତିଆରି କରନ୍ତୁ",
  "wallet.choose.token_desc": "ଅଫଲାଇନରେ ମଧ୍ୟ ଏହାକୁ ସେୟାର କରନ୍ତୁ କିମ୍ବା QR କୋଡ ଦେଖାନ୍ତୁ",
  "wallet.choose.zap": "ଏକ Nostr ଯୋଗାଯୋଗକୁ zap ପଠାନ୍ତୁ",
  "wallet.choose.zap_desc": "ସେମାନଙ୍କ npub ପରିଚୟକୁ, ଇଣ୍ଟରନେଟ ଦେଇ",
  "wallet.choose.invoice": "ଏକ Lightning ଇନଭଏସ ପେମେଣ୍ଟ କରନ୍ତୁ",
  "wallet.choose.invoice_desc": "ଯେକୌଣସି Lightning ୱାଲେଟକୁ ଉଠାନ୍ତୁ",
  "wallet.choose.tor_paused": "Tor ଚାଲୁ ଥିବାବେଳେ ବିରତ",
  "wallet.choose.offline": "ଇଣ୍ଟରନେଟ ଦରକାର",
  "wallet.choose.internet_off": "ଇଣ୍ଟରନେଟ ବନ୍ଦ ଅଛି",
  "wallet.choose.needs_mint": "ପ୍ରଥମେ ଏକ ଟଙ୍କଶାଳ ଯୋଡ଼ନ୍ତୁ",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ଟୋକେନ ତିଆରି କରିହେଲା ନାହିଁ",
  "wallet.send.unverified_note":
    "ଏହି ପେମେଣ୍ଟର କିଛି ଅଂଶ ଏପରି ecash ଯାହାକୁ ଟଙ୍କଶାଳ ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ କରିନାହିଁ।",
  "wallet.send.title": "ecash ପଠାନ୍ତୁ",
  "wallet.send.amount_in": "ପରିମାଣ ({unit})",
  "wallet.send.body":
    "ଆପଣଙ୍କ ପାଖରେ ପୂର୍ବରୁ ଥିବା ecash ବ୍ୟବହାର କରି ଅଫଲାଇନରେ ତିଆରି। ଟୋକେନ ପହଞ୍ଚିଲା ବୋଲି ଆପଣ ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଆପଣଙ୍କ ବାଲାନ୍ସରୁ କିଛି ସ୍ଥାୟୀ ଭାବେ କଟେ ନାହିଁ।",
  "wallet.send.fee_note":
    "ଆପଣଙ୍କ ବାଲାନ୍ସରୁ {spend} {unit} କଟିବ; ଅତିରିକ୍ତ {fee} ସେହି ଟଙ୍କଶାଳ ଶୁଳ୍କ ପୂରଣ କରେ ଯାହା ନହେଲେ ସେମାନେ ଦେଇଥାନ୍ତେ",
  "wallet.send.qr_too_big":
    "ଏହି ଟୋକେନ ଏତେ ଅଧିକ ମୁଦ୍ରାରେ ବିଭକ୍ତ ଯେ ଏହା ଏକ QR କୋଡରେ ଧରିବ ନାହିଁ। ଏହା ବଦଳରେ ସେୟାର କିମ୍ବା କପି କରନ୍ତୁ, କିମ୍ବା ଏକାଠି କରିବା ପାଇଁ ଟଙ୍କଶାଳରେ ରିଫ୍ରେସ କରନ୍ତୁ।",
  "wallet.send.bearer_note":
    "ଏହି ଲେଖା ଯାହା ପାଖରେ ଥିବ, ଟଙ୍କା ତାଙ୍କର। ମୁଦ୍ରାଗୁଡ଼ିକ ସଂରକ୍ଷିତ, ଖର୍ଚ୍ଚ ହୋଇନାହିଁ: ଏହା କାହା ପାଖରେ ନପହଞ୍ଚିଲେ ଆପଣ “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରୁ ସେଗୁଡ଼ିକ ଫେରାଇ ନେଇପାରିବେ।",
  "wallet.send.qr_too_big_short":
    "ଏହି ଟୋକେନ ଏତେ ଅଧିକ ମୁଦ୍ରାରେ ବିଭକ୍ତ ଯେ ଏହା ଏକ QR କୋଡରେ ଧରିବ ନାହିଁ। ଏହା ବଦଳରେ ସେୟାର କିମ୍ବା କପି କରନ୍ତୁ।",
  "wallet.send.scan_note":
    "ସେମାନଙ୍କୁ ନିଜ ୱାଲେଟରୁ ଏହା ସ୍କାନ କରିବାକୁ କୁହନ୍ତୁ। ଆପଣ ଗ୍ରହଣ ହେଲା ବୋଲି ଚିହ୍ନିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଏହା ଫେରାଇ ନେଇହେବ।",
  "wallet.send.mesh_note":
    "ଟୋକେନଟି ମେସ ଦେଇ ଏକ ଏନକ୍ରିପ୍ଟେଡ ସିଧା ମେସେଜ ଭାବେ ଯାଏ। ଇଣ୍ଟରନେଟ ଦରକାର ନାହିଁ।",
  "wallet.send.no_peers_note":
    "ପାଖରେ ଥିବା ଡିଭାଇସ ଖୋଜିବାକୁ “ମେସ” ଟ୍ୟାବ ଖୋଲନ୍ତୁ, କିମ୍ବା ଅନ୍ୟ ଉପାୟରେ ଟୋକେନ ସେୟାର କରନ୍ତୁ।",
  "wallet.send.send_to": "{name} ପାଇଁ ପଠାନ୍ତୁ",
  "wallet.send.memo": "ଟିପ୍ପଣୀ (ଇଚ୍ଛାଧୀନ, ଟୋକେନ ସହ ଯାଏ)",
  "wallet.send.building": "ତିଆରି ହେଉଛି…",
  "wallet.send.build": "ଟୋକେନ ତିଆରି କରନ୍ତୁ",
  "wallet.send.inexact_body":
    "ଆପଣଙ୍କ ମୁଦ୍ରାରୁ ଅଫଲାଇନରେ ଠିକ {amount} {unit} ତିଆରି ହୋଇପାରିବ ନାହିଁ। ଆପଣ ତିଆରି କରିପାରୁଥିବା ସବୁଠାରୁ ଛୋଟ ଟୋକେନ {spend} {unit}, ଏବଂ ଅଫଲାଇନରେ ବଳକା ଫେରେ ନାହିଁ: ଅତିରିକ୍ତ {extra} {unit} ପ୍ରାପକଙ୍କ ପାଖକୁ ଯାଏ।",
  "wallet.send.send_amount": "{amount} ପଠାନ୍ତୁ",
  "wallet.send.sent_to": "{amount} {unit} {name} ପାଇଁ ପଠାଗଲା",
  "wallet.send.sent_to_body":
    "{route} ସେମାନେ ପାଇଲେ ବୋଲି ଆପଣ ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ, କିମ୍ବା ଟୋକେନ ରିଡିମ ହେଲା ବୋଲି ଟଙ୍କଶାଳ ନଜଣାଇବା ପର୍ଯ୍ୟନ୍ତ, ଏହା “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରୁ ଫେରାଇ ନେଇହେବ।",
  "wallet.send.copy_token": "ଟୋକେନ କପି କରନ୍ତୁ",
  "wallet.send.share_token": "ଟୋକେନ ସେୟାର କରନ୍ତୁ",
  "wallet.send.open_in_wallet": "ଏହି ଟୋକେନ ଅନ୍ୟ ଏକ ୱାଲେଟରେ ଖୋଲନ୍ତୁ",
  "wallet.send.open_in_wallet_short": "ୱାଲେଟରେ ଖୋଲନ୍ତୁ",
  "wallet.send.to_peer": "ପାଖରେ ଥିବା ଜଣଙ୍କୁ ଟୋକେନ ପଠାନ୍ତୁ",
  "wallet.send.to_peer_short": "ପାଖ ଲୋକଙ୍କୁ ପଠାନ୍ତୁ",
  "wallet.send.mark_delivered": "ଗ୍ରହଣ ହେଲା ବୋଲି ଚିହ୍ନିତ କରନ୍ତୁ",
  "wallet.send.they_got_it": "ସେମାନେ ପାଇଲେ",
  "wallet.send.keep_pending": "ଏହି ପଠାଇବାକୁ ଅପେକ୍ଷାରେ ରଖନ୍ତୁ",
  "wallet.send.decide_later": "ପରେ ସ୍ଥିର କରନ୍ତୁ",
  "wallet.send.no_peers": "ପାଖରେ କେହି ନାହାନ୍ତି",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ଏହା ଆପଣଙ୍କ ନିଜ ପେମେଣ୍ଟ",
  "wallet.receive.own_payment_body":
    "ଏହି ମୁଦ୍ରାଗୁଡ଼ିକ ଏବେ ବି ଆପଣ ସମାଧାନ କରିନଥିବା ଏକ ପଠାଇବା ପାଇଁ ସଂରକ୍ଷିତ, ତେଣୁ ଦାବି କରିବାକୁ କିଛି ନାହିଁ। ସେଗୁଡ଼ିକୁ ସିଧା ଆପଣଙ୍କ ବାଲାନ୍ସକୁ ଫେରାଇବା ପାଇଁ ସେହି ପେମେଣ୍ଟରେ “ଫେରାଇ ନିଅନ୍ତୁ” ବ୍ୟବହାର କରନ୍ତୁ।",
  "wallet.receive.already_have": "ଆପଣଙ୍କ ୱାଲେଟରେ ପୂର୍ବରୁ ଅଛି",
  "wallet.receive.already_have_body":
    "ଏହି ଟୋକେନର ସବୁକିଛି ପୂର୍ବରୁ ଏଠାରେ ସଂରକ୍ଷିତ, ତେଣୁ କିଛି ଯୋଡ଼ାଗଲା ନାହିଁ। ବାଲାନ୍ସ ଅପରିବର୍ତ୍ତିତ।",
  "wallet.receive.claiming": "ଟଙ୍କଶାଳ ପାଇଁ ଏବେ ବି ଅପେକ୍ଷା",
  "wallet.receive.claiming_body":
    "ଏହି ଟୋକେନର ପୂର୍ବ ଦାବିକୁ ଟଙ୍କଶାଳ ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ କରିନାହିଁ, ତେଣୁ ନୂଆ କିଛି ପଠାଗଲା ନାହିଁ। ୱାଲେଟ ଏହାକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ସମାଧାନ କରେ। ଟଙ୍କଶାଳ ଏହାକୁ କେବେ ନନେଇଥିଲେ, ଆପଣ ପୁଣି ଦାବି କରିପାରିବେ।",
  "wallet.receive.stored_unconfirmed":
    "{mint} ଟଙ୍କଶାଳରୁ ସଂରକ୍ଷିତ, କିନ୍ତୁ ଟଙ୍କଶାଳ ସହ ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ ହୋଇନାହିଁ ({reason})।",
  "wallet.receive.offline": "ଅଫଲାଇନ",
  "wallet.receive.redeemed_here":
    "{mint} ଟଙ୍କଶାଳରେ ରିଡିମ ହେଲା। ଏହି ecash ଏବେ କେବଳ ଆପଣଙ୍କର: ପ୍ରେରକଙ୍କ କପି ଆଉ କାମ କରେ ନାହିଁ।",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} ଟଙ୍କଶାଳରେ ରିଡିମ ହେଲା। ଏହା ଏବେ ପ୍ରମାଣିତ ଭାବେ ଆପଣଙ୍କର: ଏହି ଟୋକେନର ପ୍ରେରକଙ୍କ କପି ଆଉ କାମ କରେ ନାହିଁ।",
  "wallet.receive.pending_unconfirmed":
    "{mint} ଟଙ୍କଶାଳରୁ ସଂରକ୍ଷିତ, କିନ୍ତୁ ଏହା ଖର୍ଚ୍ଚ ହୋଇନାହିଁ ବୋଲି ଟଙ୍କଶାଳ ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ କରିନାହିଁ। ଏହାର ସ୍ୱାକ୍ଷର ସଠିକ, ତେଣୁ ଟୋକେନଟି ପ୍ରକୃତ। ଆପଣ ଅନଲାଇନ ହେବା ମାତ୍ରେ ଏହା ଟଙ୍କଶାଳ ସହ ସ୍ୱୟଂଚାଳିତ ଭାବେ ନିଶ୍ଚିତ ହୁଏ।",
  "wallet.receive.dleq_ok": "ଟଙ୍କଶାଳର ସ୍ୱାକ୍ଷର ସଠିକ, ତେଣୁ ଟୋକେନଟି ପ୍ରକୃତ।",
  "wallet.receive.dleq_warning":
    "ଅନଲାଇନରେ ନିଶ୍ଚିତ ନହେବା ପର୍ଯ୍ୟନ୍ତ, ପ୍ରେରକ ସିଦ୍ଧାନ୍ତତଃ ଏହାକୁ ଅନ୍ୟତ୍ର ଖର୍ଚ୍ଚ କରିଥାଇପାରନ୍ତି।",
  "wallet.receive.failed": "ଗ୍ରହଣ କରିହେଲା ନାହିଁ",
  "wallet.receive.title": "ecash ଗ୍ରହଣ କରନ୍ତୁ",
  "wallet.receive.body":
    "ଏକ Cashu ଟୋକେନ ପେଷ୍ଟ କରନ୍ତୁ। ଅନଲାଇନରେ ଏହା ତୁରନ୍ତ ଟଙ୍କଶାଳରେ ରିଡିମ ହୁଏ; ଅଫଲାଇନରେ ଏହା ସଂରକ୍ଷିତ ହୁଏ ଏବଂ ଆପଣ ପୁଣି ଅନଲାଇନ ହେବା ମାତ୍ରେ ଟଙ୍କଶାଳ ସହ ସ୍ୱୟଂଚାଳିତ ଭାବେ ନିଶ୍ଚିତ ହୁଏ।",
  "wallet.receive.scan": "ଏକ ecash QR କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "wallet.receive.receiving": "ଗ୍ରହଣ ହେଉଛି…",
  "wallet.receive.paste": "କ୍ଲିପବୋର୍ଡରୁ ପେଷ୍ଟ କରନ୍ତୁ",
  "wallet.receive.trust_mint_body":
    "{mint} କେବଳ ସେତେବେଳେ ଯୋଡ଼ନ୍ତୁ ଯଦି ଏହାକୁ ଚଳାଉଥିବା ବ୍ୟକ୍ତିଙ୍କୁ ଆପଣ ବିଶ୍ୱାସ କରନ୍ତି: ଏକ ଟଙ୍କଶାଳ ଆପଣଙ୍କ ecash ପଛରେ ଥିବା Bitcoin ରଖେ। ଏହାକୁ ଯୋଡ଼ିବାକୁ ଥରେ ଇଣ୍ଟରନେଟ ଦରକାର; ତା ପରେ, ଏହାର ଟୋକେନ ଅଫଲାଇନରେ ଗ୍ରହଣ କରିହେବ।",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… ଠାରୁ nutzap ଗ୍ରହଣ ହେଲା ଏବଂ ଆପଣଙ୍କ ୱାଲେଟରେ ରିଡିମ ହେଲା।",
  "wallet.zap.title": "ଏକ Nostr ପରିଚୟକୁ zap ପଠାନ୍ତୁ",
  "wallet.zap.not_npub": "npub ନୁହେଁ",
  "wallet.zap.bad_key": "ଭୁଲ କୀ",
  "wallet.zap.invalid_pubkey": "ଅବୈଧ ପବ୍ଲିକ କୀ",
  "wallet.zap.invalid_pubkey_body":
    "ଏକ npub1… କିମ୍ବା 64-ଅକ୍ଷରର hex Nostr ପବ୍ଲିକ କୀ ଲେଖନ୍ତୁ।",
  "wallet.zap.sent": "nutzap ପଠାଗଲା",
  "wallet.zap.body":
    "ସେମାନେ NIP-61 nutzap ସୂଚନା ପ୍ରକାଶ କରିଥିଲେ, ecash ସେମାନଙ୍କ କୀରେ ଲକ ହୁଏ ଯାହାଫଳରେ ଅନ୍ୟ କେହି ଏହାକୁ ଖର୍ଚ୍ଚ କରିପାରିବେ ନାହିଁ, ଏବଂ ଏହାକୁ ଫେରାଇ ନେଇହେବ ନାହିଁ। ନହେଲେ, ଏହା ବଦଳରେ ଫେରାଇ ନେଇହେବା ଭଳି ଏକ ଟୋକେନ ଭାବେ ଯାଏ। କେଉଁଟି ହେଲା ତାହା ଆପଣଙ୍କୁ ଜଣାଯିବ।",
  "wallet.zap.contact": "{name} ପାଇଁ zap",
  "wallet.zap.pubkey_placeholder": "npub1… କିମ୍ବା 64-ଅକ୍ଷର hex",
  "wallet.zap.sending": "ପଠାଯାଉଛି…",
  "wallet.nostr.copied_body":
    "ଏହା କାହାକୁ ଦିଅନ୍ତୁ, ଏବଂ ସେମାନେ Airhop କିମ୍ବା ଅନ୍ୟ ଯେକୌଣସି Nostr ୱାଲେଟରୁ ଆପଣଙ୍କୁ zap ପଠାଇପାରିବେ, ବ୍ଲୁଟୁଥ ବିନା।",
  "wallet.nostr.copy_key":
    "ଲୋକେ ଆପଣଙ୍କୁ zap ପଠାଇପାରିବା ପାଇଁ ଆପଣଙ୍କ Nostr କୀ କପି କରନ୍ତୁ",
  "wallet.nostr.your_key": "ଆପଣଙ୍କ Nostr କୀ",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ଟଙ୍କଶାଳ ଯୋଡ଼ାଗଲା",
  "wallet.mint.add_failed": "ଟଙ୍କଶାଳ ଯୋଡ଼ିହେଲା ନାହିଁ",
  "wallet.mint.added_named": "ଯୋଡ଼ାଗଲା: {name}",
  "wallet.mint.added_body":
    "{mint} ଜାରି କରେ: {units}। ଏହାର କୀଗୁଡ଼ିକ ଏହି ଡିଭାଇସରେ କ୍ୟାଶେ ହୋଇଛି, ତେଣୁ ଏହାର ଟୋକେନ ଏବେ ଇଣ୍ଟରନେଟ ବିନା ମଧ୍ୟ ଯାଞ୍ଚ କରିହେବ।",
  "wallet.mint.remove_plain":
    "ଆପଣଙ୍କ ୱାଲେଟରୁ {mint} କାଢ଼ି ଦେବେ? ଏହାର କ୍ୟାଶେ ହୋଇଥିବା କୀଗୁଡ଼ିକ ମଧ୍ୟ ଚାଲିଯିବ, ତେଣୁ ଏହାର ଟୋକେନ ଆଉ ଅଫଲାଇନରେ ଯାଞ୍ଚ କରିହେବ ନାହିଁ।",
  "wallet.mint.remove_holdings":
    "{mint} ଟଙ୍କଶାଳରେ ଅଛି:\n{holdings}\nଏହାକୁ କାଢ଼ିଦେଲେ ଏହି ଡିଭାଇସରୁ ଏସବୁ ଡିଲିଟ ହୋଇଯିବ। ପ୍ରଥମେ ଏହାକୁ ଉଠାନ୍ତୁ କିମ୍ବା ପଠାନ୍ତୁ।",
  "wallet.mint.title": "ଟଙ୍କଶାଳ",
  "wallet.mint.none_desc":
    "ଏକ ଟଙ୍କଶାଳ ଆପଣଙ୍କ ecash ଜାରି ଓ ରିଡିମ କରେ। Lightning ଦ୍ୱାରା ଟପ-ଅପ କରିବାକୁ କିମ୍ବା ଏହାର ଟୋକେନ ଗ୍ରହଣ କରିବାକୁ ଗୋଟିଏ ଯୋଡ଼ନ୍ତୁ।",
  "wallet.mint.add": "ଏକ ଟଙ୍କଶାଳ ଯୋଡ଼ନ୍ତୁ",
  "wallet.mint.add_body":
    "ଏକ ଟଙ୍କଶାଳ ଆପଣଙ୍କ ecash ପଛରେ ଥିବା Bitcoin ରଖେ, ତେଣୁ ଏପରି ଗୋଟିଏ ବାଛନ୍ତୁ ଯାହାକୁ ଆପଣ ସେଠାରେ ରଖୁଥିବା ବାଲାନ୍ସ ପାଇଁ ବିଶ୍ୱାସ କରିବେ। ସେଭ କରିବା ପୂର୍ବରୁ URL ଯାଞ୍ଚ କରାଯାଏ। କାହାକୁ ବିଶ୍ୱାସ କରିବାକୁ ନଚାହିଁଲେ Nutshell ଦ୍ୱାରା ନିଜର ଟଙ୍କଶାଳ ଚଳାନ୍ତୁ।",
  "wallet.mint.consolidate_body":
    "ଗୋଟିଏ ଟୋକେନ କେବଳ ଗୋଟିଏ ଟଙ୍କଶାଳର ନାମ ଧରିପାରେ, ତେଣୁ ଅନେକ ଟଙ୍କଶାଳରେ ବିଭକ୍ତ ବାଲାନ୍ସ ସବୁଠାରୁ ବଡ଼ଟିରେ ଥିବା ପରିମାଣଠାରୁ ଅଧିକ ପେମେଣ୍ଟ କରିପାରିବ ନାହିଁ। Airhop ଏହାକୁ ଗୋଟିଏ ଟଙ୍କଶାଳକୁ ନେଇପାରେ: ଅନ୍ୟ ପ୍ରତ୍ୟେକ ଟଙ୍କଶାଳ ଆପଣ ବାଛିଥିବା ଟଙ୍କଶାଳ ଜାରି କରିଥିବା ଏକ Lightning ଇନଭଏସ ପେମେଣ୍ଟ କରେ। ଏଥିରେ ଅଳ୍ପ ରାଉଟିଂ ଶୁଳ୍କ ଲାଗେ ଏବଂ ଇଣ୍ଟରନେଟ ଦରକାର।",
  "wallet.mint.add_short": "ଟଙ୍କଶାଳ ଯୋଡ଼ନ୍ତୁ",
  "wallet.mint.checking": "ଯାଞ୍ଚ ହେଉଛି…",
  "wallet.mint.remove_with_balance": "ବାଲାନ୍ସ ଥିବା ଟଙ୍କଶାଳ କାଢ଼ି ଦେବେ?",
  "wallet.mint.remove": "ଟଙ୍କଶାଳ କାଢ଼ି ଦିଅନ୍ତୁ",
  "wallet.mint.delete_anyway": "ତଥାପି ଡିଲିଟ କରନ୍ତୁ",
  "wallet.mint.consolidate": "ସବୁ ବାଲାନ୍ସ ଗୋଟିଏ ଟଙ୍କଶାଳକୁ ନିଅନ୍ତୁ",
  "wallet.mint.confirm_with": "{mint} ସହ ବାଲାନ୍ସ ଯାଞ୍ଚ କରନ୍ତୁ",
  "wallet.mint.available_amount": "{amount} {unit} ଉପଲବ୍ଧ",
  "wallet.mint.move_everything_to": "ସବୁକିଛି ନିଅନ୍ତୁ: {mint}",
  "wallet.mint.consolidate_title": "ଗୋଟିଏ ଟଙ୍କଶାଳକୁ ନିଅନ୍ତୁ",
  "wallet.mint.moving": "ନିଆଯାଉଛି…",
  "wallet.mint.move": "ନିଅନ୍ତୁ",
  "wallet.mint.moved": "ନିଆଗଲା",
  "wallet.mint.moved_body":
    "{amount} {unit} ଏବେ {mint} ଟଙ୍କଶାଳରେ ଅଛି, Lightning ରାଉଟିଂ ଶୁଳ୍କ ବାବଦରେ {fees} {unit} କଟିବା ପରେ।",
  "wallet.mint.nothing_moved": "କିଛି ନିଆଗଲା ନାହିଁ",
  "wallet.mint.move_pending": "ବାଟରେ ଅଛି",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} ଛାଡ଼ି {target} ଆଡ଼କୁ ବାଟରେ ଅଛି। ସ୍ଥାନାନ୍ତର ଦାବି ହେବା ପରେ ଏହା ପହଞ୍ଚେ, ଯାହାକୁ ୱାଲେଟ ବାରମ୍ବାର ଚେଷ୍ଟା କରୁଥାଏ।",
  "wallet.mint.destination": "· ଗନ୍ତବ୍ୟ",
  "wallet.mint.will_move": "· ନିଆଯିବ",
  "wallet.mint.issued_by": "ଜାରିକର୍ତ୍ତା",
  "wallet.mint.test_badge": "ପରୀକ୍ଷା",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop ୱାଲେଟ ଟପ-ଅପ",
  "wallet.ln.invoice_failed": "ଇନଭଏସ ତିଆରି କରିହେଲା ନାହିଁ",
  "wallet.ln.price_failed": "ଏହି ଇନଭଏସର ଦର ଜାଣିହେଲା ନାହିଁ",
  "wallet.ln.paid": "ପେମେଣ୍ଟ ହେଲା",
  "wallet.ln.deposit_credited":
    "ଇନଭଏସ ପେମେଣ୍ଟ ହେଲା ଏବଂ {mint} ଟଙ୍କଶାଳ {amount} {unit} ଜାରି କଲା। ଏହି ବାଲାନ୍ସ ନିଶ୍ଚିତ: ଆପଣ ଏହାକୁ ତୁରନ୍ତ ଅଫଲାଇନରେ ଖର୍ଚ୍ଚ କରିପାରିବେ।",
  "wallet.ln.withdrawn":
    "Lightning ଦ୍ୱାରା {amount} {unit} ପେମେଣ୍ଟ ହେଲା। ଟଙ୍କଶାଳ ରାଉଟିଂ ଶୁଳ୍କ ବାବଦରେ {fee} {unit} ନେଲା।",
  "wallet.ln.withdrawn_with_change":
    "Lightning ଦ୍ୱାରା {amount} {unit} ପେମେଣ୍ଟ ହେଲା। ଟଙ୍କଶାଳ ରାଉଟିଂ ଶୁଳ୍କ ବାବଦରେ {fee} {unit} ନେଲା, ଏବଂ ସଂରକ୍ଷିତ ରାଶିରୁ {change} {unit} ଆପଣଙ୍କ ବାଲାନ୍ସକୁ ଫେରାଇଦେଲା।",
  "wallet.ln.payment_failed": "ପେମେଣ୍ଟ ବିଫଳ ହେଲା",
  "wallet.ln.deposit_body":
    "ଟଙ୍କଶାଳ ଆପଣଙ୍କୁ ଏକ ଇନଭଏସ ଦିଏ। ଯେକୌଣସି Lightning ୱାଲେଟରୁ ଏହାକୁ ପେମେଣ୍ଟ କରନ୍ତୁ ଏବଂ sats ଅଫଲାଇନରେ ଖର୍ଚ୍ଚ କରିହେବା ଭଳି ecash ଭାବେ ଫେରିଆସେ।",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} ପାଇଁ ଏହି ଇନଭଏସ ପେମେଣ୍ଟ କରନ୍ତୁ। ୱାଲେଟ ପେମେଣ୍ଟ ଉପରେ ନଜର ରଖିଛି ଏବଂ ଆପଣଙ୍କ ecash ସ୍ୱୟଂଚାଳିତ ଭାବେ ଜାରି କରିବ।",
  "wallet.ln.expired_body":
    "ଏହି ଇନଭଏସର ମିଆଦ ଶେଷ ହୋଇଗଲା। ଆପଣ ଏହାକୁ ପୂର୍ବରୁ ପେମେଣ୍ଟ କରିଥିଲେ, ବାଲାନ୍ସ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଜମା ହୁଏ।",
  "wallet.ln.waiting_expires": "ପେମେଣ୍ଟ ପାଇଁ ଅପେକ୍ଷା · {countdown} ପରେ ମିଆଦ ଶେଷ",
  "wallet.ln.withdraw_body":
    "ଏକ bolt11 ଇନଭଏସ ପେଷ୍ଟ କରନ୍ତୁ ଏବଂ ଟଙ୍କଶାଳ ଆପଣଙ୍କ ecash ବ୍ୟବହାର କରି ଏହାକୁ ପେମେଣ୍ଟ କରେ। ପ୍ରଥମେ ଆପଣଙ୍କୁ ରାଉଟିଂ ସଂରକ୍ଷିତ ରାଶିର ଦର କୁହାଯାଏ; ରାଉଟିଂରେ ଯାହା ଲାଗେ ନାହିଁ ତାହା ଆପଣଙ୍କ ବାଲାନ୍ସକୁ ଫେରିଆସେ।",
  "wallet.ln.up_to": "{amount} {unit} ପର୍ଯ୍ୟନ୍ତ",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} ପେମେଣ୍ଟ କରନ୍ତୁ",
  "wallet.ln.deposit_title": "Lightning ଦ୍ୱାରା ଟପ-ଅପ କରନ୍ତୁ",
  "wallet.ln.amount_placeholder": "ପରିମାଣ (sats)",
  "wallet.ln.requesting": "ଅନୁରୋଧ ହେଉଛି…",
  "wallet.ln.get_invoice": "ଇନଭଏସ ନିଅନ୍ତୁ",
  "wallet.ln.copy_invoice": "ଇନଭଏସ କପି କରନ୍ତୁ",
  "wallet.ln.open_wallet": "ଏକ Lightning ୱାଲେଟରେ ଖୋଲନ୍ତୁ",
  "wallet.ln.open_wallet_short": "ୱାଲେଟରେ ଖୋଲନ୍ତୁ",
  "wallet.ln.waiting": "ପେମେଣ୍ଟ ପାଇଁ ଅପେକ୍ଷା…",
  "wallet.ln.new_invoice": "ଏକ ନୂଆ ଇନଭଏସ ତିଆରି କରନ୍ତୁ",
  "wallet.ln.new_invoice_short": "ନୂଆ ଇନଭଏସ",
  "wallet.ln.withdraw_title": "Lightning ୱାଲେଟକୁ ଉଠାନ୍ତୁ",
  "wallet.ln.scan_invoice": "ଏକ Lightning ଇନଭଏସ QR କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "wallet.ln.paid_from": "ପେମେଣ୍ଟ ଉତ୍ସ",
  "wallet.ln.invoice": "ଇନଭଏସ",
  "wallet.ln.routing_reserve": "ରାଉଟିଂ ସଂରକ୍ଷିତ ରାଶି",
  "wallet.ln.reserved": "ବାଲାନ୍ସରୁ ସଂରକ୍ଷିତ",
  "wallet.ln.paying": "ପେମେଣ୍ଟ ହେଉଛି…",
  "wallet.ln.get_quote": "ଦର ଜାଣନ୍ତୁ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "ବ୍ୟାକଅପ ସେଟ ଅପ କରିହେଲା ନାହିଁ",
  "wallet.backup.on": "ବ୍ୟାକଅପ ଚାଲୁ",
  "wallet.backup.on_body":
    "ଆପଣଙ୍କ ବାଲାନ୍ସ ଏବେ ସେହି 12ଟି ଶବ୍ଦରୁ ପୁଣି ତିଆରି କରିହେବ।\n\nଅନ୍ୟ କେହି ଆପଣଙ୍କୁ ଦେଇଥିବା ଯେକୌଣସି ଜିନିଷ ଆପଣ ଟଙ୍କଶାଳରେ ରିଫ୍ରେସ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ବାକ୍ୟର ବାହାରେ ରହେ, ଏବଂ ପୁନରୁଦ୍ଧାର ପାଇଁ ଆପଣଙ୍କ ଟଙ୍କଶାଳ ତାଲିକା ଦରକାର, ତେଣୁ ଏହାକୁ ଶବ୍ଦଗୁଡ଼ିକ ପାଖରେ ଲେଖି ରଖନ୍ତୁ।",
  "wallet.backup.no_phrase": "କୌଣସି ବାକ୍ୟ ସଂରକ୍ଷିତ ନାହିଁ",
  "wallet.backup.no_phrase_body":
    "ଡିଭାଇସ କୀଚେନରୁ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ପଢ଼ିହେଲା ନାହିଁ। ଡିଭାଇସ ଅନଲକ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.backup.replace_title": "ଆପଣଙ୍କ ବର୍ତ୍ତମାନର ବାକ୍ୟ ବଦଳାଇବେ?",
  "wallet.backup.replace_body":
    "ଆପଣଙ୍କର ପୂର୍ବରୁ ଏକ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ଅଛି। ଅନ୍ୟ ଏକ ବାକ୍ୟ ପୁନଃସ୍ଥାପନ କଲେ ଏହା ବଦଳିଯିବ। ପୁରୁଣା ବାକ୍ୟ ଅଧୀନରେ ଥିବା ମୁଦ୍ରା ଏହି ଡିଭାଇସରେ ଖର୍ଚ୍ଚଯୋଗ୍ୟ ରହିବ, କିନ୍ତୁ ସେଗୁଡ଼ିକ ଆଉ ପୁନଃସ୍ଥାପନ କରିହେବ ନାହିଁ, ତେଣୁ ଜାରି ରଖିବା ପୂର୍ବରୁ ପୁରୁଣା ଶବ୍ଦଗୁଡ଼ିକ ଲେଖାଯାଇଛି ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ।",
  "wallet.backup.replace": "ବଦଳାନ୍ତୁ",
  "wallet.backup.replace_unseen_body":
    "ଏହି ୱାଲେଟରେ ପୂର୍ବରୁ ଏକ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ଅଛି, ଯାହା ସେଟ ଅପ ସମୟରେ ଆପଣଙ୍କ ପାଇଁ ତିଆରି ହୋଇଥିଲା, ଏବଂ ଆପଣଙ୍କ ମୁଦ୍ରା ଏହା ଅଧୀନରେ ତିଆରି ହୋଇଥିଲା। ଅନ୍ୟ ଏକ ବାକ୍ୟ ପୁନଃସ୍ଥାପନ କଲେ ଏହା ସ୍ଥାୟୀ ଭାବେ ବଦଳିଯିବ। ମୁଦ୍ରା ଏହି ଡିଭାଇସରେ ଖର୍ଚ୍ଚଯୋଗ୍ୟ ରହିବ ଏବଂ ପରବର୍ତ୍ତୀ ଥର ପ୍ରତ୍ୟେକ ଟଙ୍କଶାଳ ରିଫ୍ରେସ ହେଲେ ନୂଆ ବାକ୍ୟ ଅଧୀନକୁ ଚାଲିଯିବ।",
  "wallet.backup.invalid_phrase": "ସେହି ବାକ୍ୟ ବୈଧ ନୁହେଁ",
  "wallet.backup.invalid_phrase_body":
    "ବାକ୍ୟରେ ଏକ ଅନ୍ତର୍ନିହିତ ଚେକସମ ଅଛି ଏବଂ ଏହା ସେଥିରେ ପାସ କରୁନାହିଁ। ଭୁଲ ଟାଇପ ହୋଇଥିବା, ଛାଡ଼ିଯାଇଥିବା କିମ୍ବା ସ୍ଥାନ ବଦଳିଥିବା ଶବ୍ଦ ଯାଞ୍ଚ କରନ୍ତୁ।",
  "wallet.backup.not_bip39": "ଏଗୁଡ଼ିକ BIP-39 ଶବ୍ଦ ନୁହେଁ: {words}। ବନାନ ଯାଞ୍ଚ କରନ୍ତୁ।",
  "wallet.backup.add_mint_first": "ପ୍ରଥମେ ଏକ ଟଙ୍କଶାଳ ଯୋଡ଼ନ୍ତୁ",
  "wallet.backup.add_mint_first_body":
    "ପୁନରୁଦ୍ଧାର ଏକ ଟଙ୍କଶାଳକୁ ପଚାରି କାମ କରେ ଯେ ଏହା ଆପଣଙ୍କ ପାଇଁ କେଉଁ ମୁଦ୍ରାରେ ସ୍ୱାକ୍ଷର କରିଛି, ତେଣୁ କେଉଁ ଟଙ୍କଶାଳକୁ ପଚାରିବ ତାହା ଜାଣିବା ଦରକାର। ଆପଣ ବ୍ୟବହାର କରୁଥିବା ଟଙ୍କଶାଳଗୁଡ଼ିକ ଯୋଡ଼ନ୍ତୁ, ତା ପରେ ପୁନଃସ୍ଥାପନ କରନ୍ତୁ।",
  "wallet.backup.restore_failed": "ପୁନଃସ୍ଥାପନ ବିଫଳ ହେଲା",
  "wallet.backup.phrase": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟ",
  "wallet.backup.auth_prompt":
    "ଆପଣଙ୍କ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ଦେଖିବାକୁ ଏହା ଆପଣ ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ",
  "wallet.backup.state_unconfirmed": "ବ୍ୟାକଅପ ଚାଲୁ କିନ୍ତୁ ନିଶ୍ଚିତ ନୁହେଁ",
  "wallet.backup.state_off": "ବ୍ୟାକଅପ ବନ୍ଦ",
  "wallet.backup.badge_on": "ଚାଲୁ",
  "wallet.backup.badge_unconfirmed": "ଅନିଶ୍ଚିତ",
  "wallet.backup.badge_off": "ବନ୍ଦ",
  "wallet.backup.view": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ଦେଖନ୍ତୁ",
  "wallet.backup.setup": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ସେଟ ଅପ କରନ୍ତୁ",
  "wallet.backup.view_short": "ବାକ୍ୟ ଦେଖନ୍ତୁ",
  "wallet.backup.setup_short": "ସେଟ ଅପ କରନ୍ତୁ",
  "wallet.backup.restore": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟରୁ ଏକ ୱାଲେଟ ପୁନଃସ୍ଥାପନ କରନ୍ତୁ",
  "wallet.backup.restore_short": "ପୁନଃସ୍ଥାପନ କରନ୍ତୁ",
  "wallet.backup.setup_title": "ଏକ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ସେଟ ଅପ କରନ୍ତୁ",
  "wallet.backup.on_body_short":
    "ଆପଣଙ୍କ 12ଟି ଶବ୍ଦରୁ ଏକ ନୂଆ ଡିଭାଇସରେ ଆପଣଙ୍କ ବାଲାନ୍ସ ପୁଣି ତିଆରି କରିହେବ।",
  "wallet.backup.unconfirmed_body":
    "ଆପଣ କେବେ ଲିଖିତ କପି ନିଶ୍ଚିତ କରିନାହାନ୍ତି। ବର୍ତ୍ତମାନ ଶବ୍ଦଗୁଡ଼ିକ କେବଳ ଏହି ଫୋନରେ ଅଛି, ଅଥଚ ଏହି ଫୋନ ହଜିଗଲେ ବି ବ୍ୟାକଅପ ରହିବା କଥା। ବାକ୍ୟ ଦେଖି ଲେଖି ରଖନ୍ତୁ।",
  "wallet.backup.not_covered":
    "{amount} ଏପର୍ଯ୍ୟନ୍ତ ସୁରକ୍ଷିତ ହୋଇନାହିଁ। ଆପଣଙ୍କୁ ଦିଆଯାଇଥିବା ମୁଦ୍ରାରେ ପ୍ରେରକଙ୍କ ଗୋପନ ତଥ୍ୟ ଥାଏ, ତେଣୁ ସେଗୁଡ଼ିକ ବଦଳାଯିବା ପରେ ହିଁ ଆପଣଙ୍କ ବାକ୍ୟ ଅଧୀନକୁ ଆସେ। ସେଗୁଡ଼ିକୁ ସୁରକ୍ଷିତ କରିବାକୁ ଏକ ଟଙ୍କଶାଳ ରିଫ୍ରେସ କରନ୍ତୁ।",
  "wallet.backup.off_body":
    "ଆପଣଙ୍କ ecash କେବଳ ଏହି ଫୋନରେ ଅଛି। ଏହା ହଜିଗଲେ, କେହି ଟଙ୍କା ଫେରାଇ ପାରିବେ ନାହିଁ, ଆପଣ ମଧ୍ୟ ନୁହେଁ। ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ହେଉଛି 12ଟି ଶବ୍ଦ ଯାହା ଯେକୌଣସି ସ୍ଥାନରେ ଆପଣଙ୍କ ବାଲାନ୍ସ ପୁଣି ତିଆରି କରିପାରେ।",
  "wallet.backup.about_to_see": "ଆପଣ 12ଟି ଶବ୍ଦ ଦେଖିବାକୁ ଯାଉଛନ୍ତି। ସେଗୁଡ଼ିକ ହିଁ ଟଙ୍କା।",
  "wallet.backup.exact_order":
    "12ଟି ଶବ୍ଦ, ଠିକ ଏହି କ୍ରମରେ। ଯାହା ପାଖରେ ଏଗୁଡ଼ିକ ଅଛି, ଆପଣଙ୍କ ବାଲାନ୍ସ ତାଙ୍କ ପାଖରେ।",
  "wallet.backup.verify_body":
    "କେହି ଲେଖିନଥିବା ବାକ୍ୟ କୌଣସି ବାକ୍ୟ ନଥିବାଠାରୁ ଖରାପ, କାରଣ ଏହା ଏକ ସୁରକ୍ଷା ବ୍ୟବସ୍ଥା ଭଳି ଦେଖାଯାଏ ଯାହା ପ୍ରକୃତରେ ନାହିଁ। ନିଶ୍ଚିତ କରିବାକୁ 2ଟି ଶବ୍ଦ।",
  "wallet.backup.verify_mismatch": "ଏହା ମେଳ ଖାଉନାହିଁ। ଆପଣଙ୍କ ଲିଖିତ କପି ଯାଞ୍ଚ କରନ୍ତୁ।",
  "wallet.backup.restore_body":
    "12ଟି ଶବ୍ଦ ଲେଖନ୍ତୁ। Airhop ଆପଣଙ୍କ ମୁଦ୍ରା ପୁଣି ବାହାର କରେ ଏବଂ ପ୍ରତ୍ୟେକ ଟଙ୍କଶାଳକୁ ପଚାରେ ଯେ ସେଥିମଧ୍ୟରୁ କେଉଁଥିରେ ଏହା ସ୍ୱାକ୍ଷର କରିଛି, ତେଣୁ ଟଙ୍କଶାଳ ରଖୁଥିବା ରେକର୍ଡରୁ ବାଲାନ୍ସ ଫେରିଆସେ।",
  "wallet.backup.warn_secret":
    "ଯିଏ ଏଗୁଡ଼ିକ ପଢ଼ିବ ସେ ଆପଣଙ୍କ ବାଲାନ୍ସ ନେଇପାରିବ। ଏଗୁଡ଼ିକର ସ୍କ୍ରିନସଟ ନିଅନ୍ତୁ ନାହିଁ ଏବଂ ଏହି ଫୋନରେ ସଂରକ୍ଷଣ କରନ୍ତୁ ନାହିଁ।",
  "wallet.backup.warn_paper":
    "ଏଗୁଡ଼ିକୁ କାଗଜରେ ଲେଖି କୌଣସି ସୁରକ୍ଷିତ ସ୍ଥାନରେ ରଖନ୍ତୁ। ଫୋନ ନଥିଲେ Airhop ଆପ ଏଗୁଡ଼ିକୁ ଆପଣଙ୍କୁ ପୁଣି ଦେଖାଇପାରିବ ନାହିଁ।",
  "wallet.backup.warn_scope":
    "ଏଗୁଡ଼ିକ କେବଳ ଆପଣଙ୍କ ecash ପୁଣି ତିଆରି କରେ। ଆପଣଙ୍କ ପରିଚୟ, ଚାଟ ଓ ଯୋଗାଯୋଗଗୁଡ଼ିକ ଏଥିରେ ଅନ୍ତର୍ଭୁକ୍ତ ନୁହେଁ।",
  "wallet.backup.warn_mints":
    "ପୁନରୁଦ୍ଧାର ପାଇଁ ଏକ ଟଙ୍କଶାଳକୁ ପଚାରିବାକୁ ପଡ଼େ ଯେ ଏହା କେଉଁ ମୁଦ୍ରାରେ ସ୍ୱାକ୍ଷର କରିଛି, ତେଣୁ ଶବ୍ଦଗୁଡ଼ିକ ପାଖରେ ଆପଣଙ୍କ ଟଙ୍କଶାଳ ତାଲିକା ଲେଖି ରଖନ୍ତୁ।",
  "wallet.backup.preparing": "ପ୍ରସ୍ତୁତ ହେଉଛି…",
  "wallet.backup.show_phrase": "ମୋ ବାକ୍ୟ ଦେଖାନ୍ତୁ",
  "wallet.backup.your_phrase": "ଆପଣଙ୍କ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ",
  "wallet.backup.write_down": "ଏଗୁଡ଼ିକ ଲେଖି ରଖନ୍ତୁ",
  "wallet.backup.copy_phrase": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟ କ୍ଲିପବୋର୍ଡକୁ କପି କରନ୍ତୁ",
  "wallet.backup.copy_clipboard": "କ୍ଲିପବୋର୍ଡକୁ କପି କରନ୍ତୁ",
  "wallet.backup.written_down": "ମୁଁ ଏଗୁଡ଼ିକ ଲେଖି ରଖିଛି",
  "wallet.backup.check_copy": "ଆପଣଙ୍କ କପି ଯାଞ୍ଚ କରନ୍ତୁ",
  "wallet.backup.confirm": "ନିଶ୍ଚିତ କରନ୍ତୁ",
  "wallet.backup.restore_title": "ଏକ ବାକ୍ୟରୁ ପୁନଃସ୍ଥାପନ କରନ୍ତୁ",
  "wallet.backup.phrase_placeholder": "12ଟି ଶବ୍ଦ, ସ୍ପେସ ଦେଇ ଅଲଗା",
  "wallet.backup.no_mints_yet":
    "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଟଙ୍କଶାଳ ଯୋଡ଼ାଯାଇନାହିଁ। ପୁନରୁଦ୍ଧାର ପାଇଁ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ଟଙ୍କଶାଳକୁ ପଚାରିବାକୁ ପଡ଼େ, ତେଣୁ ପ୍ରଥମେ ଆପଣ ବ୍ୟବହାର କରୁଥିବା ଟଙ୍କଶାଳଗୁଡ଼ିକ ଯୋଡ଼ନ୍ତୁ।",
  "wallet.backup.scanning": "ସ୍କାନ ହେଉଛି…",
  "wallet.backup.restore_progress": "{mint} · କୀସେଟ {step} / {total}",
  "wallet.backup.will_scan":
    "ସ୍କାନ ହେବ: {mints}। ଆପଣ ଯୋଡ଼ିନଥିବା ଟଙ୍କଶାଳକୁ କେବେ ପଚରାଯାଏ ନାହିଁ, ତେଣୁ ତାହାର ବାଲାନ୍ସ ଅଦୃଶ୍ୟ ରହେ।",
  "wallet.backup.word_n": "ଶବ୍ଦ {position}",
  "wallet.backup.unreachable_mints":
    "ପହଞ୍ଚିହେଲା ନାହିଁ: {mints}। ସେଠାରେ ଥିବା ଯେକୌଣସି ବାଲାନ୍ସ ଏବେ ବି ସେଠାରେ ଅଛି। ଭଲ ସଂଯୋଗ ଥିଲେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.backup.nothing_recovered": "ସ୍କାନ ହୋଇଥିବା ଟଙ୍କଶାଳରୁ କିଛି ଫେରିଲା ନାହିଁ।",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ଗ୍ରହଣ ହେଲା ବୋଲି ଚିହ୍ନିତ କରିବେ?",
  "wallet.delivered.body":
    "ଏହା {amount} {unit} ସ୍ଥାୟୀ ଭାବେ ଛାଡ଼ିଦିଏ। ଏହା ପ୍ରକୃତରେ ନପହଞ୍ଚିଥିଲେ, ଆପଣ ଏହାକୁ ଫେରାଇ ନେଇପାରିବେ ନାହିଁ।",
  "wallet.delivered.body_generic":
    "ଏହା ସଂରକ୍ଷିତ ପରିମାଣ ସ୍ଥାୟୀ ଭାବେ ଛାଡ଼ିଦିଏ। ଏହା ପ୍ରକୃତରେ ନପହଞ୍ଚିଥିଲେ, ଆପଣ ଏହାକୁ ଫେରାଇ ନେଇପାରିବେ ନାହିଁ।",
  "wallet.delivered.cancel": "ଏବେ ନୁହେଁ",
  "wallet.delivered.confirm": "ସେମାନେ ପାଇଲେ",
  "wallet.reclaim.title": "ଏହି ଟୋକେନ ଫେରାଇ ନେବେ?",
  "wallet.reclaim.body":
    "{amount} {unit} ଆପଣଙ୍କ ବାଲାନ୍ସକୁ ଫେରିଯାଏ, ଏବଂ ଟଙ୍କଶାଳରେ ପହଞ୍ଚିହେବା ମାତ୍ରେ ଆପଣ ଦେଇଥିବା ଟୋକେନ କାମ କରିବା ବନ୍ଦ କରେ। ତା ପୂର୍ବରୁ ସେମାନେ ଏହାକୁ ରିଡିମ କଲେ, ଏହା ସେମାନଙ୍କର ରହେ।",
  "wallet.reclaim.keep": "ଅପେକ୍ଷାରେ ରଖନ୍ତୁ",
  "wallet.reclaim.confirm": "ଫେରାଇ ନିଅନ୍ତୁ",
  "wallet.reclaim.claimed_title": "ସେମାନେ ପୂର୍ବରୁ ଦାବି କରିସାରିଛନ୍ତି",
  "wallet.reclaim.claimed_body":
    "ଟଙ୍କଶାଳ କହୁଛି ଏହି ଟୋକେନ ପୂର୍ବରୁ ରିଡିମ ହୋଇସାରିଛି, ତେଣୁ {amount} {unit} ସେମାନଙ୍କ ପାଖରେ ପହଞ୍ଚିଛି ଏବଂ ଆପଣଙ୍କ ବାଲାନ୍ସକୁ କିଛି ଫେରିଲା ନାହିଁ।",
  "wallet.copied.token_body":
    "ଟୋକେନଟି ଆପଣଙ୍କ କ୍ଲିପବୋର୍ଡରେ ଅଛି। ଆପଣ ଗ୍ରହଣ ହେଲା ବୋଲି ଚିହ୍ନିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଏହା ଏଠାରେ ସଂରକ୍ଷିତ ରହେ, ତେଣୁ ପ୍ରଥମ ଚେଷ୍ଟା ବିଫଳ ହେଲେ ଆପଣ ପୁଣି ପେଷ୍ଟ କରିପାରିବେ।",
  "wallet.copied.refused_token_body":
    "ଟୋକେନଟି ଆପଣଙ୍କ କ୍ଲିପବୋର୍ଡରେ ଅଛି। ଏହି ୱାଲେଟ ଏହାକୁ ଆଉ ଗଣନା କରେ ନାହିଁ, ତେଣୁ ଯିଏ ପଠାଇଥିଲେ ତାଙ୍କୁ ଆପଣ ଏହା ଫେରାଇଦେଇପାରିବେ।",
  "wallet.copied.phrase_body":
    "ଏହାକୁ ଏକ ପାସୱାର୍ଡ ମ୍ୟାନେଜରରେ ପେଷ୍ଟ କରନ୍ତୁ, ତା ପରେ ଆପଣଙ୍କ କ୍ଲିପବୋର୍ଡ ଖାଲି କରନ୍ତୁ। ଅନ୍ୟ ଆପ କ୍ଲିପବୋର୍ଡ ପଢ଼ିପାରେ, ଏବଂ କିଛି ସେଟଅପରେ ଏହା ଆପଣଙ୍କ ଅନ୍ୟ ଡିଭାଇସ ସହ ସିଙ୍କ ହୁଏ।",
  "wallet.refresh.failed": "ରିଫ୍ରେସ ବିଫଳ ହେଲା",
  "wallet.refresh.partly": "ଆଂଶିକ ରିଫ୍ରେସ ହେଲା",
  "wallet.refresh.done": "ରିଫ୍ରେସ ହେଲା",
  "wallet.refresh.unreachable": "ପହଞ୍ଚିହେଲା ନାହିଁ: {mints}। ଅନ୍ୟ ସବୁକିଛି ଅଦ୍ୟତନ ଅଛି।",
  "wallet.refresh.swapped":
    "{amount} {unit} ନିଶ୍ଚିତ ହେଲା ଏବଂ ନୂଆ ecash ସହ ବଦଳାଗଲା।",
  "wallet.refresh.secured":
    "{amount} {unit} ଏବେ ଆପଣଙ୍କ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ଦ୍ୱାରା ସୁରକ୍ଷିତ।",
  "wallet.refresh.refused":
    "ଟଙ୍କଶାଳ {amount} {unit} ଅସ୍ୱୀକାର କଲା ଏବଂ ଏହା ଆପଣଙ୍କ ବାଲାନ୍ସରୁ କାଢ଼ି ଦିଆଗଲା। “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗ ଟୋକେନଟି ରଖେ।",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ଏବେ ବି ଟଙ୍କଶାଳ ପାଇଁ ଅପେକ୍ଷାରେ ଅଛି ଏବଂ ପରେ ନିଶ୍ଚିତ ହେବ।",
  "wallet.refresh.all_confirmed": "ଏଠାରେ ସବୁକିଛି ଟଙ୍କଶାଳ ସହ ପୂର୍ବରୁ ନିଶ୍ଚିତ ହୋଇସାରିଥିଲା।",
  "wallet.pending.reserved_desc":
    "ତିଆରି ଓ ସଂରକ୍ଷିତ, ପହଞ୍ଚିବା ଅନିଶ୍ଚିତ। ମୁଦ୍ରାଗୁଡ଼ିକ ଆପଣଙ୍କ ବାଲାନ୍ସ ବାହାରେ ରଖାଯାଇଛି ଯାହାଫଳରେ ସେଗୁଡ଼ିକ ଦୁଇଥର ଖର୍ଚ୍ଚ ହୋଇପାରିବ ନାହିଁ।",
  "wallet.pending.locked_desc":
    "ପ୍ରାପକଙ୍କ କୀରେ ପୂର୍ବରୁ ଲକ ହୋଇଛି, ତେଣୁ କେବଳ ସେମାନେ ଏହାକୁ ଖର୍ଚ୍ଚ କରିପାରିବେ। କେବଳ ଏହା ସେମାନଙ୍କ ପାଖରେ ଏପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚିନାହିଁ। ଶେଷ କରିବାକୁ ଟୋକେନ ସେୟାର କରନ୍ତୁ।",
  "wallet.pending.show_qr": "ଏହି ଟୋକେନକୁ QR କୋଡ ଭାବେ ଦେଖାନ୍ତୁ",
  "wallet.pending.copy_again": "ଟୋକେନ ପୁଣି କପି କରନ୍ତୁ",
  "wallet.pending.share_again": "ଟୋକେନ ପୁଣି ସେୟାର କରନ୍ତୁ",
  "wallet.pending.mark_delivered": "ଗ୍ରହଣ ହେଲା ବୋଲି ଚିହ୍ନିତ କରନ୍ତୁ",
  "wallet.pending.delivered": "ଗ୍ରହଣ ହେଲା",
  "wallet.pending.reclaim_into": "ଏହି ଟୋକେନ ଆପଣଙ୍କ ବାଲାନ୍ସକୁ ଫେରାଇ ନିଅନ୍ତୁ",
  "wallet.activity.title": "କାର୍ଯ୍ୟକଳାପ",
  "wallet.activity.none": "ଏପର୍ଯ୍ୟନ୍ତ କିଛି ନାହିଁ",
  "wallet.activity.none_hint":
    "ecash ପାଇଁ ନୂଆ? ଏହା କିପରି କାମ କରେ ଦେଖିବାକୁ ଉପରେ {help} ଟ୍ୟାପ କରନ୍ତୁ।",
  "wallet.activity.show_fewer": "କମ ପେମେଣ୍ଟ ଦେଖାନ୍ତୁ",
  "wallet.activity.show_less": "କମ ଦେଖାନ୍ତୁ",
  "wallet.activity.received_unconfirmed": "ଗ୍ରହଣ ହେଲା, ଅନିଶ୍ଚିତ",
  "wallet.activity.received": "ଗ୍ରହଣ ହେଲା",
  "wallet.activity.receive_failed": "ଗ୍ରହଣ ବିଫଳ ହେଲା",
  "wallet.activity.reclaimed": "ଫେରାଇ ନିଆଗଲା",
  "wallet.activity.send_failed": "ପଠାଇବା ବିଫଳ ହେଲା",
  "wallet.activity.sent": "ପଠାଗଲା",
  "wallet.activity.status_pending": "ଅପେକ୍ଷାରେ",
  "wallet.activity.status_failed": "ବିଫଳ",
  "wallet.activity.status_reclaimed": "ଫେରାଇ ନିଆଗଲା",
  "wallet.activity.status_expired": "ମିଆଦ ଶେଷ",
  "wallet.activity.ln_deposit": "Lightning ଟପ-ଅପ",
  "wallet.activity.ln_withdrawal": "Lightning ଉଠାଣ",
  "wallet.activity.nutzap_received": "nutzap ଗ୍ରହଣ ହେଲା",
  "wallet.activity.nutzap_claiming": "nutzap, ଦାବି ହେଉଛି",
  "wallet.activity.spent_removed": "ଖର୍ଚ୍ଚ ହୋଇଥିବା ମୁଦ୍ରା କାଢ଼ି ଦିଆଗଲା",
  "wallet.activity.refreshed": "ଟଙ୍କଶାଳ ସହ ଯାଞ୍ଚ ହେଲା",
  "wallet.activity.refreshing": "ଟଙ୍କଶାଳ ସହ ଯାଞ୍ଚ ହେଉଛି",
  "wallet.activity.copy_refused": "ଅସ୍ୱୀକୃତ ଟୋକେନ କପି କରନ୍ତୁ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "ମେସ ଅଫଲାଇନ",
  "wallet.mesh_offline_body":
    "ମେସ ସେବା ଚାଲୁନାହିଁ, ତେଣୁ ଟୋକେନ କାହାକୁ ଦେବାକୁ କେହି ନାହିଁ। ଏହା “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରେ ସଂରକ୍ଷିତ ରହେ।",
  "wallet.xfer.route_mesh": "ମେସ ଦେଇ ସିଧା ସେମାନଙ୍କ ଡିଭାଇସକୁ ଦିଆଗଲା।",
  "wallet.xfer.route_nostr":
    "ସେମାନେ ବ୍ଲୁଟୁଥ ପରିସର ବାହାରେ ଥିଲେ, ତେଣୁ ଏହା ବଦଳରେ ଇଣ୍ଟରନେଟ ଦେଇ ଗଲା।",
  "wallet.xfer.route_courier":
    "ବର୍ତ୍ତମାନ ସେମାନଙ୍କ ପାଖକୁ କୌଣସି ବାଟ ନାହିଁ। ଅନ୍ୟ ଡିଭାଇସ ଏହାକୁ ନେଇଯିବେ ଏବଂ ସେଥିମଧ୍ୟରୁ ଗୋଟିଏ ସେମାନଙ୍କ ପାଖରେ ପହଞ୍ଚିଲେ ଏହା ପହଞ୍ଚାଇଦିଆଯିବ।",
  "wallet.xfer.route_queued":
    "ସେମାନଙ୍କ ପାଖରେ ଏପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚିହେଉନାହିଁ। ଏହା ଧାଡ଼ିରେ ଅଛି ଏବଂ ସେମାନେ ପହଞ୍ଚିବା ଯୋଗ୍ୟ ହେବା ମାତ୍ରେ ପଠାଯିବ।",
  "wallet.xfer.route_too_large_airhop":
    "ଇଣ୍ଟରନେଟ ଦେଇ କିମ୍ବା ବାହକ ସହ ଯିବା ପାଇଁ ଏହା ବହୁତ ବଡ଼। ସେମାନେ ପୁଣି ପରିସର ଭିତରକୁ ଆସିଲେ ଏହା ବ୍ଲୁଟୁଥ ଦେଇ ପଠାଯିବ, କିମ୍ବା ସେମାନଙ୍କୁ ଏବେ ପେମେଣ୍ଟ କରିବାକୁ “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରୁ ଟୋକେନ ସେୟାର କରନ୍ତୁ।",
  "wallet.xfer.route_too_large":
    "ସେମାନଙ୍କ ପାଖକୁ ଯେକୌଣସି ବାଟ ପାଇଁ ଏହା ବହୁତ ବଡ଼: ଏତେ ବଡ଼ ଟୋକେନ କେବଳ ବ୍ଲୁଟୁଥ ଦେଇ ଏକ Airhop ଫୋନରେ ପହଞ୍ଚେ। ସେମାନଙ୍କୁ ପେମେଣ୍ଟ କରିବାକୁ “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରୁ ଏହାକୁ ସେୟାର କରନ୍ତୁ।",
  "wallet.xfer.mesh_offline_body":
    "ମେସ ସେବା ଚାଲୁନାହିଁ, ତେଣୁ ଟୋକେନ ଦେବାର କୌଣସି ଉପାୟ ନାହିଁ। କିଛି କଟାଯାଇନାହିଁ।",
  "wallet.xfer.could_not_send": "ପଠାଇହେଲା ନାହିଁ",
  "wallet.xfer.inexact_body":
    "ଆପଣଙ୍କ ମୁଦ୍ରାରୁ ଅଫଲାଇନରେ ଠିକ {amount} {unit} ତିଆରି ହୋଇପାରିବ ନାହିଁ। ଆପଣ ତିଆରି କରିପାରୁଥିବା ସବୁଠାରୁ ଛୋଟ ଟୋକେନ {spend} {unit}, ଏବଂ ଅତିରିକ୍ତ {extra} {unit} ସେମାନଙ୍କ ପାଖକୁ ଯାଏ, ଯାହା ଫେରାଇ ପାଇବାର କୌଣସି ଉପାୟ ନାହିଁ।",
  "wallet.xfer.send_amount": "{amount} ପଠାନ୍ତୁ",
  "wallet.xfer.mesh_offline": "ମେସ ଅଫଲାଇନ",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "ସେମାନଙ୍କ କୀରେ ଲକ ହୋଇ Nostr ନେଟୱାର୍କରେ ପ୍ରକାଶିତ। ସେମାନେ ଅନଲାଇନ ଥାଆନ୍ତୁ କି ନଥାଆନ୍ତୁ, ଏହା ସେମାନଙ୍କର।",
  "wallet.pay.rail_nutzap_dm":
    "ସେମାନଙ୍କ କୀରେ ଲକ ହୋଇଛି। ରିଲେ ଏହାକୁ ନେଲା ନାହିଁ, ତେଣୁ ଏହା ବଦଳରେ ଏକ ମେସେଜ ଭାବେ ସେମାନଙ୍କ ପାଖକୁ ଗଲା।",
  "wallet.pay.rail_nutzap_undelivered":
    "ସେମାନଙ୍କ କୀରେ ଲକ ହୋଇଛି, କିନ୍ତୁ ଏପର୍ଯ୍ୟନ୍ତ କିଛି ଏହାକୁ ନେଇପାରିଲା ନାହିଁ। ଏହା ଧାଡ଼ିରେ ଅଛି, ଏବଂ ଟୋକେନଟି “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରେ ଅଛି।",
  "wallet.pay.final":
    "ଲକ ହୋଇଥିବା ପେମେଣ୍ଟ ଫେରାଇ ନେଇହେବ ନାହିଁ: ଏବେ କେବଳ ସେମାନଙ୍କ କୀ ଏହି ମୁଦ୍ରା ଖର୍ଚ୍ଚ କରିପାରିବ।",
  "wallet.pay.reclaimable":
    "ଏହା ପହଞ୍ଚିଲା ବୋଲି ଆପଣ ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଏହା “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରୁ ଫେରାଇ ନେଇହେବ।",
  "wallet.pay.why_no_relay": "କୌଣସି ରିଲେ ସଂଯୋଗ ନଥିବାରୁ ଏହି ଉପାୟରେ ପଠାଗଲା।",
  "wallet.pay.why_no_shared_mint":
    "ସେମାନେ ଗ୍ରହଣ କରୁଥିବା କୌଣସି ଟଙ୍କଶାଳରେ ଆପଣଙ୍କ ପାଖରେ ଯଥେଷ୍ଟ ନଥିବାରୁ ଏହି ଉପାୟରେ ପଠାଗଲା।",
  "wallet.pay.why_no_nutzap_info":
    "ପ୍ରାପକ nutzap ସୂଚନା (NIP-61 kind 10019) ପ୍ରକାଶ କରିନଥିବାରୁ ଏହି ଉପାୟରେ ପଠାଗଲା।",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit}, {name} ପାଇଁ",
  "wallet.pay.thread_receipt":
    "ଆପଣ {amount} {unit} ପଠାଇଲେ, ସେମାନଙ୍କ କୀରେ ଲକ ହୋଇ।",
  "wallet.pay.title": "ecash ପଠାନ୍ତୁ",
  "wallet.pay.to": "ପ୍ରାପକ: {name}",
  "wallet.pay.amount": "ପରିମାଣ (sats)",
  "wallet.pay.memo": "ଟିପ୍ପଣୀ (ଇଚ୍ଛାଧୀନ, ସାର୍ବଜନୀନ)",
  "wallet.pay.send": "ପଠାନ୍ତୁ",
  "wallet.pay.sending": "ପଠାଯାଉଛି…",
  "wallet.pay.action": "ecash ପଠାନ୍ତୁ",
  "wallet.pay.confirm_title": "{name} ପାଇଁ {amount} {unit} ପଠାଇବେ?",
  "wallet.pay.confirm_final":
    "ଏହା ସେମାନଙ୍କ କୀରେ ଲକ ହୋଇଛି। ଥରେ ପଠାଗଲେ, ଏହାକୁ ଫେରାଇ ନେଇହେବ ନାହିଁ।",
  "wallet.pay.confirm_reclaimable":
    "ସେମାନେ ଦାବି ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଆପଣ “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରୁ ଏହାକୁ ଫେରାଇ ନେଇପାରିବେ।",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "କ୍ୟାମେରା ଆକ୍ସେସ",
  "wallet.scan.camera_purpose": "ଏକ ecash QR କୋଡ ସ୍କାନ କରିବା",
  "wallet.scan.photo_label": "ଫଟୋ ଆକ୍ସେସ",
  "wallet.scan.photo_purpose": "ଏକ ଛବିରୁ ecash QR ପଢ଼ିବା",
  "wallet.scan.no_token": "ସେହି ଛବିରେ କୌଣସି ecash ଟୋକେନ ମିଳିଲା ନାହିଁ।",
  "wallet.scan.no_invoice": "ସେହି ଛବିରେ କୌଣସି Lightning ଇନଭଏସ ମିଳିଲା ନାହିଁ।",
  "wallet.scan.unreadable": "ସେହି ଛବି ପଢ଼ିହେଲା ନାହିଁ।",
  "wallet.scan.camera_failed":
    "କ୍ୟାମେରା ଆରମ୍ଭ କରିହେଲା ନାହିଁ। ଅନ୍ୟ କ୍ୟାମେରା ଆପ ବନ୍ଦ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.scan.close": "ସ୍କାନର ବନ୍ଦ କରନ୍ତୁ",
  "wallet.scan.on_device": "ଏହା ଏହି ଡିଭାଇସରେ ପଢ଼ାଯାଏ; କୌଣସି ସ୍ଥାନକୁ କିଛି ପଠାଯାଏ ନାହିଁ।",
  "wallet.scan.aim_token": "ଏକ ecash QR କୋଡ ଆଡ଼କୁ ଧରନ୍ତୁ।",
  "wallet.scan.aim_invoice": "ଏକ Lightning ଇନଭଏସ QR କୋଡ ଆଡ଼କୁ ଧରନ୍ତୁ।",
  "wallet.scan.title_token": "ecash ସ୍କାନ କରନ୍ତୁ",
  "wallet.scan.title_invoice": "ଇନଭଏସ ସ୍କାନ କରନ୍ତୁ",
  "wallet.scan.title_any": "ଏକ QR କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "wallet.scan.aim_any": "ଏକ ଟୋକେନ, ଇନଭଏସ କିମ୍ବା npub QR କୋଡ ଆଡ଼କୁ ଧରନ୍ତୁ।",
  "wallet.scan.no_any": "ସେହି ଛବିରେ କୌଣସି ଟୋକେନ, ଇନଭଏସ କିମ୍ବା npub ମିଳିଲା ନାହିଁ।",
  "wallet.scan.not_usable": "ସେହି QR କୋଡ Airhop ଆପ ଏଠାରେ ବ୍ୟବହାର କରିପାରିବ ନାହିଁ।",
  "wallet.scan.use_camera_a11y": "କ୍ୟାମେରାରେ ସ୍କାନ କରନ୍ତୁ",
  "wallet.scan.use_camera": "କ୍ୟାମେରା ଖୋଲନ୍ତୁ",
  "wallet.scan.pick_image_a11y": "ସେଭ ହୋଇଥିବା ଛବିରୁ QR କୋଡ ପଢ଼ନ୍ତୁ",
  "wallet.scan.pick_image": "ଫଟୋରୁ ବାଛନ୍ତୁ",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu କଣ?",
  "wallet.explain.intro":
    "Cashu ହେଉଛି Bitcoin ପାଇଁ ecash। ଟୋକେନ ହେଉଛି ଏକ ଲେଖା ଯାହା ଯିଏ ଧରିଥାଏ ତାଙ୍କ ପାଇଁ ଟଙ୍କା ସମାନ, ଏବଂ ଏକ ଟଙ୍କଶାଳ ଏହାକୁ ଅନ୍ଧ ଭାବେ ସ୍ୱାକ୍ଷର କରେ ଯାହାଫଳରେ ଟଙ୍କଶାଳ ଜାଣିପାରେ ନାହିଁ କିଏ କଣ ଖର୍ଚ୍ଚ କଲା। କୌଣସି ଆକାଉଣ୍ଟ ନାହିଁ, ଲଗଇନ ନାହିଁ। Airhop ଆପ କେବେ ଆପଣଙ୍କ ଟଙ୍କା ରଖେ ନାହିଁ: ଆପଣଙ୍କ ମୁଦ୍ରା ଏହି ଫୋନରେ ରହେ, ଏବଂ ଆପଣ ବାଛିଥିବା ଟଙ୍କଶାଳ ସେଗୁଡ଼ିକ ଜାରି କରେ।",
  "wallet.explain.send": "ପଠାନ୍ତୁ",
  "wallet.explain.send_desc":
    "ଏକ ପରିମାଣକୁ ଟୋକେନରେ ପରିଣତ କରେ ଯାହା ଆପଣ ବ୍ଲୁଟୁଥ ଦେଇ ପାଖରେ ଥିବା ଜଣଙ୍କୁ ଦେଇପାରିବେ, କିମ୍ବା ଲେଖା ଭାବେ ସେୟାର କରିପାରିବେ। ଇଣ୍ଟରନେଟ ବିନା କାମ କରେ। ଏହା ପହଞ୍ଚିଲା ବୋଲି ଆପଣ ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ମୁଦ୍ରାଗୁଡ଼ିକ ସଂରକ୍ଷିତ ରହେ।",
  "wallet.explain.receive": "ଗ୍ରହଣ କରନ୍ତୁ",
  "wallet.explain.receive_desc":
    "ଯୋଡ଼ିବାକୁ ଏକ ଟୋକେନ ପେଷ୍ଟ କରନ୍ତୁ। ଅନଲାଇନରେ ଏହା ତୁରନ୍ତ ଟଙ୍କଶାଳରେ ବଦଳାଯାଏ, ଯାହା ଏହାକୁ ପ୍ରମାଣିତ ଭାବେ ଆପଣଙ୍କର କରେ। ଅଫଲାଇନରେ ଏହା ଅନିଶ୍ଚିତ ଭାବେ ସଂରକ୍ଷିତ ହୁଏ ଏବଂ ଆପଣ ପୁଣି ଅନଲାଇନ ହେବା ମାତ୍ରେ ଟଙ୍କଶାଳ ସହ ସ୍ୱୟଂଚାଳିତ ଭାବେ ନିଶ୍ଚିତ ହୁଏ।",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "ଏକ Nostr ପରିଚୟକୁ ପେମେଣ୍ଟ କରେ। ସେମାନେ NIP-61 nutzap ସୂଚନା ପ୍ରକାଶ କରିଥିଲେ, ecash ସେମାନଙ୍କ କୀରେ ଲକ ହୁଏ ଯାହାଫଳରେ କେବଳ ସେମାନେ ଏହାକୁ ଖର୍ଚ୍ଚ କରିପାରିବେ। ନହେଲେ ଏହା ଏକ ଏନକ୍ରିପ୍ଟେଡ ସିଧା ମେସେଜ ଭାବେ ଯାଏ। ଇଣ୍ଟରନେଟ ଦରକାର।",
  "wallet.explain.add_mint": "ଟଙ୍କଶାଳ ଯୋଡ଼ନ୍ତୁ",
  "wallet.explain.add_mint_desc":
    "ଆପଣଙ୍କ ecash ଜାରି ଓ ରିଡିମ କରୁଥିବା ଟଙ୍କଶାଳକୁ ସେଭ କରେ, ଏବଂ ଏହାର ପବ୍ଲିକ କୀଗୁଡ଼ିକ କ୍ୟାଶେ କରେ ଯାହାଫଳରେ ଏହାର ଟୋକେନ ଅଫଲାଇନରେ ଯାଞ୍ଚ କରିହେବ। ଏପରି ଏକ ଟଙ୍କଶାଳ ବାଛନ୍ତୁ ଯାହାକୁ ଆପଣ ସେଠାରେ ରଖୁଥିବା ବାଲାନ୍ସ ପାଇଁ ବିଶ୍ୱାସ କରିବେ।",
  "wallet.explain.phrase": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟ",
  "wallet.explain.phrase_desc":
    "ଆପଣଙ୍କ ମୁଦ୍ରା 12ଟି ଶବ୍ଦରୁ ବାହାର କରାଯାଏ ଯାହା ୱାଲେଟ ଆରମ୍ଭରେ ତିଆରି କରେ, ତେଣୁ ଏକ ନୂଆ ଫୋନ ଆପଣଙ୍କ ଟଙ୍କଶାଳଗୁଡ଼ିକୁ ସେମାନେ କେଉଁ ମୁଦ୍ରାରେ ସ୍ୱାକ୍ଷର କରିଛନ୍ତି ପଚାରି ବାଲାନ୍ସ ପୁଣି ତିଆରି କରିପାରେ। ଆପଣ ଏଗୁଡ଼ିକ ଦେଖି ଲେଖି ନରଖିବା ପର୍ଯ୍ୟନ୍ତ, ଏଗୁଡ଼ିକ କେବଳ ଏହି ଫୋନରେ ଥାଏ।",

  // ---- Wallet: failures ----
  "wallet.err.locked": "ୱାଲେଟ ଲକ ହୋଇଛି",
  "wallet.err.mint_unreachable": "ଟଙ୍କଶାଳରେ ପହଞ୍ଚିହେଉନାହିଁ",
  "wallet.err.tor_blocked": "Tor ଚାଲୁ ଥିବାବେଳେ ଅବରୋଧିତ",
  "wallet.err.insufficient": "ଯଥେଷ୍ଟ ବାଲାନ୍ସ ନାହିଁ",
  "wallet.err.exact_amount": "ସେହି ଠିକ ପରିମାଣ ପଠାଇହେବ ନାହିଁ",
  "wallet.err.no_mint": "ଟଙ୍କଶାଳ ନାହିଁ",
  "wallet.err.mint_unsupported": "ଟଙ୍କଶାଳ ଏହା କରିପାରିବ ନାହିଁ",
  "wallet.err.mint_refused": "ଟଙ୍କଶାଳ ଅସ୍ୱୀକାର କଲା",
  "wallet.err.unreadable": "ଅପଠନୀୟ ଟୋକେନ",
  "wallet.err.rejected": "ଟୋକେନ ପ୍ରତ୍ୟାଖ୍ୟାତ",
  "wallet.err.already_spent": "ପୂର୍ବରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଛି",
  "wallet.err.change_pending": "ପେମେଣ୍ଟ ହେଲା, ବଳକା ଅପେକ୍ଷାରେ",
  "wallet.svc.mint_unreachable": "ଟଙ୍କଶାଳରେ ପହଞ୍ଚିହେଲା ନାହିଁ।",
  "wallet.svc.mint_http_error": "ଟଙ୍କଶାଳ ଏକ ତ୍ରୁଟି ସହ ଉତ୍ତର ଦେଲା (HTTP {status})।",
  "wallet.svc.tor_ios": "iOS ସିଷ୍ଟମରେ ଟଙ୍କଶାଳ ଅନୁରୋଧ Tor ଦେଇ ଯାଏ ନାହିଁ।",
  "wallet.svc.tor_ios_body":
    "iOS ସିଷ୍ଟମରେ, Tor କେବଳ Nostr ଟ୍ରାଫିକକୁ ଆବରଣ କରେ, ତେଣୁ ଏହି ଅନୁରୋଧ ସାଧାରଣ ଇଣ୍ଟରନେଟ ଦେଇ ଟଙ୍କଶାଳରେ ପହଞ୍ଚି ଆପଣଙ୍କ IP ଠିକଣାକୁ ଏହି ecash ସହ ଯୋଡ଼ିଦେବ। ସେଟିଂସରେ “{setting}” ଚାଲୁ କରନ୍ତୁ, କିମ୍ବା ପ୍ରଥମେ Tor ବନ୍ଦ କରନ୍ତୁ। ମେସ ଦେଇ ecash ପଠାଇବା ଓ ଗ୍ରହଣ କରିବା ତଥାପି କାମ କରେ।",
  "wallet.svc.internet_off": "ଇଣ୍ଟରନେଟ ବନ୍ଦ ଅଛି, ତେଣୁ ଟଙ୍କଶାଳରେ ପହଞ୍ଚିହେବ ନାହିଁ।",
  "wallet.svc.internet_off_body":
    "ସେଟିଂସରେ “{setting}” ଚାଲୁ କରନ୍ତୁ। ପାଖରେ ecash ପଠାଇବା ଓ ଗ୍ରହଣ କରିବା ତଥାପି କାମ କରେ।",
  "wallet.svc.keys_uncached": "ଏହି ଟଙ୍କଶାଳର କୀଗୁଡ଼ିକ ଏହି ଡିଭାଇସରେ କ୍ୟାଶେ ହୋଇନାହିଁ।",
  "wallet.svc.keys_uncached_body":
    "ସେଗୁଡ଼ିକ ଆଣିବାକୁ ଅନଲାଇନ ଥିବାବେଳେ ଥରେ ୱାଲେଟ ଖୋଲନ୍ତୁ।",
  "wallet.svc.phrase_invalid": "ସେହି ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ବୈଧ ନୁହେଁ।",
  "wallet.svc.phrase_invalid_body":
    "ଭୁଲ ଟାଇପ ହୋଇଥିବା କିମ୍ବା ଛାଡ଼ିଯାଇଥିବା ଶବ୍ଦ ଯାଞ୍ଚ କରନ୍ତୁ। ବାକ୍ୟରେ ଏକ ଅନ୍ତର୍ନିହିତ ଚେକସମ ଅଛି, ତେଣୁ ଗୋଟିଏ ଭୁଲ ଶବ୍ଦ ପୂରା ବାକ୍ୟକୁ ଅବୈଧ କରିଦିଏ।",
  "wallet.svc.phrase_unreadable": "ଏହି ଫୋନରେ ଆପଣଙ୍କ ପୁନରୁଦ୍ଧାର ବାକ୍ୟ ପଢ଼ିହେଲା ନାହିଁ।",
  "wallet.svc.phrase_unreadable_body":
    "କିଛି ବଦଳିଲା ନାହିଁ ଏବଂ କୌଣସି ନୂଆ ବାକ୍ୟ ତିଆରି ହେଲା ନାହିଁ। ଫୋନ ଅନଲକ ହେବା ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ। ଏହି ସମୟରେ ଆପଣଙ୍କ ecash ତଥାପି କାମ କରେ।",
  "wallet.svc.need_mint": "ପ୍ରଥମେ ଅନ୍ତତଃ ଗୋଟିଏ ଟଙ୍କଶାଳ ଯୋଡ଼ନ୍ତୁ।",
  "wallet.svc.need_mint_body":
    "ପୁନରୁଦ୍ଧାର ଏକ ଟଙ୍କଶାଳକୁ ପଚାରି କାମ କରେ ଯେ ଏହା ଆପଣଙ୍କ ପାଇଁ କେଉଁ ମୁଦ୍ରାରେ ସ୍ୱାକ୍ଷର କରିଛି, ତେଣୁ କେଉଁ ଟଙ୍କଶାଳକୁ ପଚାରିବ ତାହା ଜାଣିବା ଦରକାର।",
  "wallet.svc.restored": "ପୁନରୁଦ୍ଧାର ବାକ୍ୟରୁ ପୁନଃସ୍ଥାପିତ",
  "wallet.svc.storage_locked": "ୱାଲେଟ ଷ୍ଟୋରେଜ ଲକ ହୋଇଛି।",
  "wallet.svc.storage_locked_body":
    "Airhop ଆପ ଆପଣଙ୍କ ecash ଏକ ଏନକ୍ରିପ୍ଟେଡ ଫାଇଲରେ ରଖେ, ଯାହାର କୀ ଡିଭାଇସ କୀଚେନରେ ଅଛି। ଡିଭାଇସ ଅନଲକ କରି ଆପ ପୁଣି ଖୋଲନ୍ତୁ।",
  "wallet.svc.bad_url": "ଏହା ଏକ ବୈଧ URL ନୁହେଁ।",
  "wallet.svc.needs_https": "ଟଙ୍କଶାଳ URL https:// ସହ ଆରମ୍ଭ ହେବା ଆବଶ୍ୟକ।",
  "wallet.svc.refuse_http": "ସାଧାରଣ http ଦେଇ ଟଙ୍କଶାଳ ବ୍ୟବହାର କରିବାକୁ ମନା କରାଯାଉଛି।",
  "wallet.svc.refuse_http_body":
    "ନେଟୱାର୍କ ପଥରେ ଥିବା ଯେକେହି ଆପଣଙ୍କ ecash ପଢ଼ିପାରନ୍ତି କିମ୍ବା ବଦଳାଇପାରନ୍ତି। ଏକ https:// ଟଙ୍କଶାଳ ବ୍ୟବହାର କରନ୍ତୁ।",
  "wallet.svc.mint_not_saved": "ଟଙ୍କଶାଳ ସେଭ କରିହେଲା ନାହିଁ।",
  "wallet.svc.unreadable_token": "ଏହା ପଢ଼ିହେବା ଭଳି Cashu ଟୋକେନ ନୁହେଁ।",
  "wallet.svc.unreadable_token_body":
    "ଟୋକେନ cashuA କିମ୍ବା cashuB ସହ ଆରମ୍ଭ ହୁଏ। କପି କରିବା ସମୟରେ କିଛି କଟିଯାଇନାହିଁ ବୋଲି ଯାଞ୍ଚ କରନ୍ତୁ।",
  "wallet.svc.keyset_unknown": "ଏହି ଟୋକେନ ଏହାର ଟଙ୍କଶାଳର ନୂଆ କୀ ବ୍ୟବହାର କରେ।",
  "wallet.svc.keyset_unknown_body":
    "ସେଗୁଡ଼ିକ ଆଣିବାକୁ ବର୍ତ୍ତମାନ ଟଙ୍କଶାଳରେ ପହଞ୍ଚିହେଉନାହିଁ। କିଛି ହଜିନାହିଁ: ଆପଣ ଅନଲାଇନ ହେବା ପରେ ଏହାକୁ ପୁଣି ଗ୍ରହଣ କରନ୍ତୁ।",
  "wallet.svc.keyset_rotated": "ଟଙ୍କଶାଳ ଏବେ ଏହାର କୀ ବଦଳାଇଛି।",
  "wallet.svc.keyset_rotated_body":
    "କିଛି ସ୍ଥାନାନ୍ତର ହେବା ପୂର୍ବରୁ ଏହା ଅନୁରୋଧ ମନା କଲା, ତେଣୁ ଆପଣଙ୍କ ବାଲାନ୍ସ ଅପରିବର୍ତ୍ତିତ। ଏକ ମିନିଟ ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.svc.wrong_mint": "ଏହି ଟୋକେନରେ ନାମିତ ଟଙ୍କଶାଳ ଏହାକୁ ସ୍ୱାକ୍ଷର କରିନାହିଁ।",
  "wallet.svc.wrong_mint_body":
    "ଅନ୍ତତଃ ଗୋଟିଏ ମୁଦ୍ରାର ସ୍ୱାକ୍ଷର ଟଙ୍କଶାଳର କୀ ସହ ମେଳ ଖାଉନାହିଁ। କିଛି ଯୋଡ଼ାଗଲା ନାହିଁ।",
  "wallet.svc.unit_mismatch": "ଏହି ଟୋକେନର ମୁଦ୍ରା ଏଥିରେ ନାମିତ ମୁଦ୍ରା ପ୍ରକାରରେ ନାହିଁ।",
  "wallet.svc.unit_mismatch_body":
    "ଏହାର ଲେବଲ {label}, କିନ୍ତୁ ଏହାର କିଛି ମୁଦ୍ରା {actual} ଏକକରେ ଜାରି ହୋଇଥିଲା। ପ୍ରେରକଙ୍କୁ ଏକ ନୂଆ ଟୋକେନ ମାଗନ୍ତୁ। କିଛି ଯୋଡ଼ାଗଲା ନାହିଁ।",
  "wallet.svc.locked_other": "ଏହି ମୁଦ୍ରାଗୁଡ଼ିକ ଅନ୍ୟ କାହାର ୱାଲେଟରେ ଲକ ହୋଇଛି।",
  "wallet.svc.locked_other_body":
    "ଯାହା ପାଇଁ ଲକ କରାଯାଇଥିଲା, କେବଳ ସେହି ବ୍ୟକ୍ତି ଏଗୁଡ଼ିକ ଦାବି କରିପାରିବେ। କିଛି ଯୋଡ଼ାଗଲା ନାହିଁ।",
  "wallet.svc.coins_refused":
    "ଟଙ୍କଶାଳ ଏହି ମୁଦ୍ରାଗୁଡ଼ିକ ଅସ୍ୱୀକାର କଲା, ତେଣୁ ସେଗୁଡ଼ିକ ଆଉ ଗଣାଯାଏ ନାହିଁ। ଆପଣ ଫେରାଇ ପଠାଇବାକୁ ଚାହିଁଲେ ଟୋକେନଟି ଏଠାରେ ରଖାଯାଇଛି।",
  "wallet.svc.coins_unredeemable":
    "ଏହି ମୁଦ୍ରାଗୁଡ଼ିକ ଏହି ଟଙ୍କଶାଳରେ ରିଡିମ କରିହେବ ନାହିଁ, ତେଣୁ ସେଗୁଡ଼ିକ ଆଉ ଗଣାଯାଏ ନାହିଁ। ଆପଣ ଫେରାଇ ପଠାଇବାକୁ ଚାହିଁଲେ ଟୋକେନଟି ଏଠାରେ ରଖାଯାଇଛି।",
  "wallet.svc.reclaim_refused":
    "ଟଙ୍କଶାଳ ଏହି ପଠାଇବାର ମୁଦ୍ରା ଫେରାଇ ନେଲା ନାହିଁ, ତେଣୁ ସେଗୁଡ଼ିକ ଆଉ ଗଣାଯାଏ ନାହିଁ। କପି କରିବା ପାଇଁ ସେଗୁଡ଼ିକର ଟୋକେନ ଏଠାରେ ରଖାଯାଇଛି।",
  "wallet.svc.locked_ours_offline": "ଏହି ପେମେଣ୍ଟ ଆପଣଙ୍କ ୱାଲେଟରେ ଲକ ହୋଇଛି।",
  "wallet.svc.locked_ours_offline_body":
    "ଆପଣ ଅନଲାଇନ ହେବା ପରେ ଏହାକୁ ଦାବି କରନ୍ତୁ। ଏହି ସମୟରେ ଅନ୍ୟ କେହି ଏହାକୁ ନେଇପାରିବେ ନାହିଁ।",
  "wallet.svc.offline_cap":
    "ଅଫଲାଇନରେ, ଅନିଶ୍ଚିତ ecash ପ୍ରତି ଟଙ୍କଶାଳରେ {limit} ପର୍ଯ୍ୟନ୍ତ ସୀମିତ।",
  "wallet.svc.offline_unchecked": "ଏହି ecash ଅଫଲାଇନରେ ଯାଞ୍ଚ କରିହେବ ନାହିଁ।",
  "wallet.svc.claim_online_body":
    "ଆପଣ ଅନଲାଇନ ହେବା ପରେ, ଯେତେବେଳେ ଟଙ୍କଶାଳ ଏହାକୁ ନିଶ୍ଚିତ କରିପାରିବ, ଏହାକୁ ଦାବି କରନ୍ତୁ।",
  "wallet.svc.already_spent": "ଏହି ecash ପୂର୍ବରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଛି।",
  "wallet.svc.already_spent_body":
    "ଯିଏ ଏହି ଟୋକେନ ପଠାଇଥିଲେ ସେ ପ୍ରଥମେ ଏହାକୁ ରିଡିମ କଲେ, କିମ୍ବା ସେହି ଟୋକେନ ଅନ୍ୟ କାହାକୁ ପଠାଇଲେ।",
  "wallet.svc.amount_positive": "ଶୂନ୍ୟଠାରୁ ଅଧିକ ଏକ ପରିମାଣ ଲେଖନ୍ତୁ।",
  "wallet.svc.coins_raced": "ସେହି ମୁଦ୍ରାଗୁଡ଼ିକ ଏବେ ଅନ୍ୟ ଏକ ପେମେଣ୍ଟରେ ବ୍ୟବହାର ହେଲା।",
  "wallet.svc.coins_raced_body":
    "କିଛି କଟାଯାଇନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ ଏବଂ ୱାଲେଟ ଅନ୍ୟ ଏକ ସେଟ ବାଛିବ।",
  "wallet.svc.no_ecash": "ଏପର୍ଯ୍ୟନ୍ତ ecash ନାହିଁ।",
  "wallet.svc.no_ecash_body":
    "ଏକ ଟଙ୍କଶାଳ ଯୋଡ଼ି Lightning ଦ୍ୱାରା ଟପ-ଅପ କରନ୍ତୁ, କିମ୍ବା କାହାଠାରୁ ଏକ ଟୋକେନ ଗ୍ରହଣ କରନ୍ତୁ।",
  "wallet.svc.split_across_mints": "ଆପଣଙ୍କ ବାଲାନ୍ସ ଅନେକ ଟଙ୍କଶାଳରେ ବିଭକ୍ତ।",
  "wallet.svc.mint_says_spent": "ଟଙ୍କଶାଳ ଜଣାଇଲା ଯେ ଏହି ecash ପୂର୍ବରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଛି।",
  "wallet.svc.issue_against_invoice": "Lightning ଇନଭଏସ ବଦଳରେ ecash ଜାରି କରିବା",
  "wallet.svc.pay_invoice": "Lightning ଇନଭଏସ ପେମେଣ୍ଟ କରିବା",
  "wallet.svc.unknown_deposit": "ଅଜଣା ଟପ-ଅପ।",
  "wallet.svc.invoice_expired_before":
    "ପେମେଣ୍ଟ ହେବା ପୂର୍ବରୁ ଇନଭଏସର ମିଆଦ ଶେଷ ହୋଇଗଲା।",
  "wallet.svc.invoice_expired": "ସେହି ଇନଭଏସର ମିଆଦ ଶେଷ ହୋଇଗଲା।",
  "wallet.svc.invoice_unpaid": "ଇନଭଏସ ଏପର୍ଯ୍ୟନ୍ତ ପେମେଣ୍ଟ ହୋଇନାହିଁ।",
  "wallet.svc.payment_unknown_after":
    "{reason} ପେମେଣ୍ଟ ସ୍ଥିତି ଅଜଣା; ପରବର୍ତ୍ତୀ ରିଫ୍ରେସରେ ପୁଣି ଯାଞ୍ଚ ହେବ।",
  "wallet.svc.melt_change_pending": "ଆପଣଙ୍କ ଇନଭଏସ ପେମେଣ୍ଟ ହେଲା।",
  "wallet.svc.melt_change_pending_body":
    "ଟଙ୍କଶାଳ ଅବ୍ୟବହୃତ ରାଉଟିଂ ଶୁଳ୍କ ଏପର୍ଯ୍ୟନ୍ତ ଫେରାଇନାହିଁ। ପରବର୍ତ୍ତୀ ରିଫ୍ରେସରେ ଏହା ସ୍ୱୟଂଚାଳିତ ଭାବେ ଦାବି ହୁଏ, ଏବଂ ଏହି ସମୟରେ କିଛି ହଜେ ନାହିଁ।",
  "wallet.svc.mint_did_not_pay":
    "ଟଙ୍କଶାଳ ଏହି ଇନଭଏସ ପେମେଣ୍ଟ କଲା ନାହିଁ। ଆପଣଙ୍କ ବାଲାନ୍ସ ଅପରିବର୍ତ୍ତିତ।",
  "wallet.svc.not_an_invoice": "ଏହା ଏକ Lightning ଇନଭଏସ ନୁହେଁ।",
  "wallet.svc.not_an_invoice_body":
    "lnbc ସହ ଆରମ୍ଭ ହେଉଥିବା ଏକ bolt11 ଇନଭଏସ ପେଷ୍ଟ କରନ୍ତୁ।",
  "wallet.svc.insufficient_for_invoice": "ଏହି ଇନଭଏସ ପାଇଁ ଯଥେଷ୍ଟ ବାଲାନ୍ସ ନାହିଁ।",
  "wallet.svc.coins_raced_invoice_body":
    "କିଛି କଟାଯାଇନାହିଁ ଏବଂ ଇନଭଏସ ପେମେଣ୍ଟ ହୋଇନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.svc.same_mint": "ଅନ୍ୟ ଏକ ଗନ୍ତବ୍ୟ ଟଙ୍କଶାଳ ବାଛନ୍ତୁ।",
  "wallet.svc.same_mint_body": "ଉତ୍ସ ଓ ଗନ୍ତବ୍ୟ ଏକା ଟଙ୍କଶାଳ, ତେଣୁ ନେବାକୁ କିଛି ନାହିଁ।",
  "wallet.svc.quote_failed_retried": "ଦର ଜାଣିବା ବିଫଳ, ଏକାଠି କରିବା ପୁଣି ଚେଷ୍ଟା ହେଲା",
  "wallet.svc.amount_unfit_retried":
    "ପରିମାଣ ମେଳ ଖାଇଲା ନାହିଁ, ଏକାଠି କରିବା ପୁଣି ଚେଷ୍ଟା ହେଲା",
  "wallet.svc.cannot_size": "ଏହି ସ୍ଥାନାନ୍ତରର ପରିମାଣ ସ୍ଥିର କରିହେଲା ନାହିଁ।",
  "wallet.svc.insufficient_at_mint": "{mint} ଟଙ୍କଶାଳରେ ଯଥେଷ୍ଟ ବାଲାନ୍ସ ନାହିଁ।",
  "wallet.svc.inexact_title":
    "ଆପଣଙ୍କ ମୁଦ୍ରାରୁ ଅଫଲାଇନରେ ଠିକ {amount} {unit} ତିଆରି ହୋଇପାରିବ ନାହିଁ।",
  "wallet.svc.inexact_detail":
    "ଆପଣ ପଠାଇପାରୁଥିବା ସବୁଠାରୁ ଛୋଟ ଟୋକେନ {spend} {unit}। ଅଫଲାଇନରେ ବଳକା ଫେରେ ନାହିଁ, ତେଣୁ ଅତିରିକ୍ତ {extra} {unit} ପ୍ରାପକଙ୍କ ପାଖକୁ ଯାଏ।",
  "wallet.svc.spend_changed":
    "ଏହି ପଠାଇବାରେ ଏବେ {spend} {unit} ଲାଗିବ, ଯାହା ଆପଣ ସହମତ ହୋଇଥିବାଠାରୁ ଅଧିକ।",
  "wallet.svc.spend_changed_body":
    "ଆପଣ ସ୍ଥିର କରୁଥିବାବେଳେ ଆପଣଙ୍କ ମୁଦ୍ରା ବଦଳିଗଲା। କିଛି ପଠାଗଲା ନାହିଁ। ନୂଆ ପରିମାଣ ଦେଖିବାକୁ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.svc.no_single_mint":
    "କୌଣସି ଗୋଟିଏ ଟଙ୍କଶାଳରେ {amount} {unit} ନାହିଁ। ଭିନ୍ନ ଟଙ୍କଶାଳର ecash ଗୋଟିଏ ଟୋକେନରେ ମିଶାଯାଇପାରିବ ନାହିଁ: ପ୍ରଥମେ ଗୋଟିଏ ଟଙ୍କଶାଳରେ ଏକାଠି କରନ୍ତୁ, କିମ୍ବା ଅଲଗା ଅଲଗା ପରିମାଣରେ ପଠାନ୍ତୁ।",
  "wallet.svc.have_tried_send":
    "ଆପଣଙ୍କ ପାଖରେ {total} {unit} ଅଛି, ଏବଂ ଆପଣ {amount} ପଠାଇବାକୁ ଚେଷ୍ଟା କଲେ।",
  "wallet.svc.invoice_needs":
    "ରାଉଟିଂ ସଂରକ୍ଷିତ ରାଶି ସହିତ ଏହି ଇନଭଏସ ପାଇଁ {total} {unit} ଦରକାର, ଏବଂ ଆପଣଙ୍କ ପାଖରେ {balance} ଅଛି।",
  "wallet.svc.nothing_to_move": "{mint} ଟଙ୍କଶାଳରେ ନେବାକୁ କୌଣସି {unit} ନାହିଁ।",
  "wallet.svc.consolidate_memo": "{mint} ଟଙ୍କଶାଳରୁ ଏକାଠି କରନ୍ତୁ",
  "wallet.svc.cannot_size_detail":
    "Lightning ରାଉଟିଂ ଶୁଳ୍କ ପରେ, {from} ଟଙ୍କଶାଳ {to} ଟଙ୍କଶାଳକୁ କୌଣସି ଉପଯୋଗୀ ପରିମାଣ ନେଇପାରିବ ନାହିଁ। ଏହା ବଦଳରେ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ଛୋଟ ପରିମାଣ ନେବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ।",
  "wallet.svc.mint_cannot": "{mint} ଟଙ୍କଶାଳ ଦ୍ୱାରା {action} ସମ୍ଭବ ନୁହେଁ।",
  "wallet.svc.no_nut": "ଟଙ୍କଶାଳ NUT-{nut} ସମର୍ଥନ ଘୋଷଣା କରେ ନାହିଁ।",
  "wallet.svc.unknown_mint":
    "ସେହି ପେମେଣ୍ଟରେ ଏପରି ଏକ ଟଙ୍କଶାଳର ନାମ ଅଛି ଯାହା ଆପଣ ବ୍ୟବହାର କରନ୍ତି ନାହିଁ।",
  "wallet.svc.unknown_mint_body":
    "ଆପଣ ବିଶ୍ୱାସ କରୁଥିଲେ ପ୍ରଥମେ ନିଜେ ଟଙ୍କଶାଳଟି ଯୋଡ଼ନ୍ତୁ; ଆପଣ ବାଛିନଥିବା ଟଙ୍କଶାଳରୁ କିଛି ରିଡିମ ହୁଏ ନାହିଁ।",
  "wallet.svc.locked_undelivered":
    "ସେମାନଙ୍କ କୀରେ ଲକ ହୋଇଛି କିନ୍ତୁ ଏପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚିନାହିଁ। ଏହାକୁ ସମ୍ପୂର୍ଣ୍ଣ କରିବାକୁ ଏହି କାରବାରରୁ ଟୋକେନ ସେୟାର କରନ୍ତୁ।",
  "wallet.svc.swap_lost":
    "ଟଙ୍କଶାଳ ଏହି ବଦଳ କେବେ ସମ୍ପୂର୍ଣ୍ଣ କଲା ନାହିଁ, ତେଣୁ ଏହା ବଦଳରେ କିଛି ଜାରି ହେଲା ନାହିଁ।",
  "wallet.svc.mint_lost":
    "ଟଙ୍କଶାଳ ଏହି ଟପ-ଅପ ଜାରି କଲା, କିନ୍ତୁ ଏହାର ମୁଦ୍ରା ପୁଣି ତିଆରି କରିହେଲା ନାହିଁ। ଆପଣଙ୍କ ପୁନରୁଦ୍ଧାର ବାକ୍ୟରୁ ପୁନଃସ୍ଥାପନ କଲେ ସେଗୁଡ଼ିକ ଫେରିଆସିବ।",
  "wallet.svc.swap_unreadable":
    "ଏହି ବଦଳ ଏପରି ରୂପରେ ସେଭ ହୋଇଥିଲା ଯାହା ଏହି ସଂସ୍କରଣ ପୁଣି ଚଳାଇପାରିବ ନାହିଁ।",
  "wallet.svc.lock_in_doubt": "ଏହି ପେମେଣ୍ଟ ହୋଇଥାଇପାରେ କିମ୍ବା ହୋଇନଥାଇପାରେ।",
  "wallet.svc.lock_in_doubt_body":
    "ଆଉ କିଛି ପଠାଗଲା ନାହିଁ। ଟଙ୍କଶାଳ ଫଳାଫଳ ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ମୁଦ୍ରାଗୁଡ଼ିକ ରଖାଯାଇଛି। ଏହା ହୋଇଥିଲେ, ଆପଣ ଦେବା ପାଇଁ ଲକ ହୋଇଥିବା ଟୋକେନ “କାର୍ଯ୍ୟକଳାପ” ବିଭାଗରେ ଦେଖାଯିବ। ନହେଲେ, ମୁଦ୍ରାଗୁଡ଼ିକ ଫେରିଆସିବ।",
  "wallet.svc.send_spent_by_swap":
    "ଏହି ଟୋକେନ ଦାବି ହେବା ପୂର୍ବରୁ ଏହି ମୁଦ୍ରାଗୁଡ଼ିକ ଆପଣଙ୍କ ୱାଲେଟକୁ ବଦଳାଇ ଫେରାଇ ନିଆଗଲା, ତେଣୁ ଏହାକୁ ଆଉ ଦାବି କରିହେବ ନାହିଁ। ମୂଲ୍ୟ ଆପଣଙ୍କ ବାଲାନ୍ସରେ ଅଛି।",
  "wallet.svc.payment_in_doubt_body":
    "ଟଙ୍କଶାଳ ଫଳାଫଳ ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ମୁଦ୍ରାଗୁଡ଼ିକ ରଖାଯାଇଛି, ଯାହା ପରବର୍ତ୍ତୀ ରିଫ୍ରେସରେ ପୁଣି ଯାଞ୍ଚ ହେବ। ସେ ପର୍ଯ୍ୟନ୍ତ ଏହି ଇନଭଏସ ପୁଣି ପେମେଣ୍ଟ କରନ୍ତୁ ନାହିଁ।",
  "wallet.svc.mint_removed":
    "ଆପଣ ଏହି ଟଙ୍କଶାଳ କାଢ଼ି ଦେଇଛନ୍ତି, ତେଣୁ ଏହା ଆଉ ଟ୍ରାକ କରାଯାଏ ନାହିଁ।",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR ଦ୍ୱାରା ଯାଞ୍ଚିତ",
  "contacts.qr.keys_unverified": "କୀ ମିଳିଲା, ଯାଞ୍ଚିତ ନୁହେଁ",
  "contacts.qr.not_verified": "ଏପର୍ଯ୍ୟନ୍ତ ଯାଞ୍ଚିତ ନୁହେଁ",
  "contacts.qr.message": "ମେସେଜ",
  "contacts.qr.add": "ଯୋଗାଯୋଗ ଯୋଡ଼ନ୍ତୁ",
  "contacts.qr.scan_title": "QR କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "contacts.qr.aim": "ଆପଣଙ୍କ କ୍ୟାମେରା ସେମାନଙ୍କ QR କୋଡ ଆଡ଼କୁ ଧରନ୍ତୁ",
  "contacts.qr.add_desc": "ମେସରେ ପାଖରେ ନଥିବା କାହା ପାଖରେ ପହଞ୍ଚନ୍ତୁ।",
  "contacts.qr.peer_id_hint":
    "ଏକ ପିଅର ID ହେଉଛି 16 ଅକ୍ଷର। ଏକ ଯୋଗାଯୋଗ କୋଡ airhop: ସହ ଆରମ୍ଭ ହୁଏ।",
  "contacts.qr.or_scan": "କିମ୍ବା ସେମାନଙ୍କ QR ସ୍କାନ କରନ୍ତୁ",
  "contacts.qr.trust_note":
    "କେବଳ ଆପଣ କ୍ୟାମେରାରେ ସ୍କାନ କରୁଥିବା QR ହିଁ ସେମାନଙ୍କ କୀ ଯାଞ୍ଚ କରେ। ପେଷ୍ଟ କରାଯାଇଥିବା କୋଡରେ ସେମାନଙ୍କ କୀ ଥାଏ କିନ୍ତୁ ଏହା ସେମାନଙ୍କଠାରୁ ଆସିଛି ବୋଲି ପ୍ରମାଣ ନଥାଏ।",
  "contacts.qr.peer_id": "ପିଅର ID କିମ୍ବା ଯୋଗାଯୋଗ କୋଡ",
  "contacts.qr.peer_id_placeholder": "ଏକ ID କିମ୍ବା ଯୋଗାଯୋଗ କୋଡ ପେଷ୍ଟ କରନ୍ତୁ",
  "contacts.qr.scan_camera_a11y": "କ୍ୟାମେରାରେ QR କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "contacts.qr.scan_camera_desc": "ଆପଣଙ୍କ କ୍ୟାମେରା ବ୍ୟବହାର କରନ୍ତୁ",
  "contacts.qr.upload_a11y": "ଗ୍ୟାଲେରୀରୁ QR ଛବି ଅପଲୋଡ କରନ୍ତୁ",
  "contacts.qr.upload": "ଗ୍ୟାଲେରୀରୁ ଅପଲୋଡ କରନ୍ତୁ",
  "contacts.qr.upload_desc": "ସେଭ ହୋଇଥିବା ଏକ QR ଛବି ବାଛନ୍ତୁ",
  "contacts.qr.scan_a11y": "QR କୋଡ ସ୍କାନ କରି ଯୋଗାଯୋଗ ଯୋଡ଼ନ୍ତୁ",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "ଏକ 16-ଅକ୍ଷରର ପିଅର ID, ଏକ airhop://peer/… ଲିଙ୍କ, କିମ୍ବା ଏକ ଯୋଗାଯୋଗ କୋଡ ପେଷ୍ଟ କରନ୍ତୁ।",
  "contacts.scan.camera_label": "କ୍ୟାମେରା ଆକ୍ସେସ",
  "contacts.scan.camera_purpose": "ଏକ ଯୋଗାଯୋଗର QR କୋଡ ସ୍କାନ କରିବା",
  "contacts.scan.camera_needed":
    "ସ୍କାନ କରିବାକୁ କ୍ୟାମେରା ଆକ୍ସେସ ଦରକାର। ଆପଣ ତଥାପି ପିଅର ID ଦ୍ୱାରା ଯୋଡ଼ିପାରିବେ।",
  "contacts.scan.camera_failed":
    "କ୍ୟାମେରା ଆରମ୍ଭ କରିହେଲା ନାହିଁ। ଅନ୍ୟ କ୍ୟାମେରା ଆପ ବନ୍ଦ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "contacts.scan.photo_label": "ଫଟୋ ଆକ୍ସେସ",
  "contacts.scan.photo_purpose": "ଆପଣ ସେଭ କରିଥିବା ଏକ QR କୋଡ ସ୍କାନ କରିବା",
  "contacts.scan.photo_needed":
    "ଛବି ବାଛିବାକୁ ଫଟୋ ଆକ୍ସେସ ଦରକାର। ଆପଣ ତଥାପି ପିଅର ID ଦ୍ୱାରା ଯୋଡ଼ିପାରିବେ।",
  "contacts.scan.no_qr": "ସେହି ଛବିରେ କୌଣସି Airhop QR କୋଡ ମିଳିଲା ନାହିଁ।",
  "contacts.scan.unreadable": "ସେହି ଛବିରୁ QR କୋଡ ପଢ଼ିହେଲା ନାହିଁ।",
  "contacts.scan.bitchat_expired":
    "ସେହି bitchat କୋଡର ମିଆଦ ଶେଷ ହୋଇଗଲା। ସେମାନଙ୍କୁ ନିଜ QR ପୁଣି ଖୋଲିବାକୁ କୁହନ୍ତୁ।",
  "contacts.scan.tampered":
    "ଏହି QR କୋଡ ଅବୈଧ: ଏହାର କୀ ସଠିକ ନୁହେଁ। ଏଥିରେ ହସ୍ତକ୍ଷେପ କରାଯାଇଥାଇପାରେ।",
  "contacts.scan.key_conflict":
    "ସେମାନଙ୍କ ପାଇଁ ଆପଣଙ୍କ ପାଖରେ ପୂର୍ବରୁ ଅନ୍ୟ ଏକ କୀ ଅଛି, ତେଣୁ କିଛି ବଦଳିଲା ନାହିଁ। ଏହାକୁ ବଦଳାଇବାକୁ ସାମନାସାମନି ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ।",
  "contacts.scan.already_added": "ଆପଣଙ୍କ ଯୋଗାଯୋଗରେ ପୂର୍ବରୁ ଅଛି",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "କ୍ୟାମେରା ଆକ୍ସେସ ପାଇଁ ଅପେକ୍ଷା…",
  "contacts.verify.camera_off": "କ୍ୟାମେରା ବନ୍ଦ ଅଛି",
  "contacts.verify.open_settings": "ସେଟିଂସ ଖୋଲନ୍ତୁ",
  "contacts.verify.verified": "ଯାଞ୍ଚିତ",
  "contacts.verify.different": "ଭିନ୍ନ ଯୋଗାଯୋଗ",
  "contacts.verify.scan_again": "ପୁଣି ସ୍କାନ କରନ୍ତୁ",
  "contacts.verify.failed": "ଯାଞ୍ଚ କରିହେଲା ନାହିଁ",
  "contacts.verify.done": "ହୋଇଗଲା",
  "contacts.verify.title": "ଯାଞ୍ଚ କରନ୍ତୁ: {name}",
  "contacts.verify.aim": "ଆପଣଙ୍କ କ୍ୟାମେରା ସେମାନଙ୍କ QR କୋଡ ଆଡ଼କୁ ଧରନ୍ତୁ",
  "contacts.verify.camera_off_body":
    "QR ଦ୍ୱାରା ଯାଞ୍ଚ କରିବାକୁ ସେଟିଂସରେ କ୍ୟାମେରା ଆକ୍ସେସ ଚାଲୁ କରନ୍ତୁ।",
  "contacts.verify.match_body":
    "{name} ପାଇଁ କୀ ମେଳ ଖାଉଛି। ଆପଣ ଏହି ଯୋଗାଯୋଗକୁ ବିଶ୍ୱାସ କରିପାରିବେ।",
  "contacts.verify.different_body":
    "ଏହି QR ଅନ୍ୟ କାହାର। {name} ନିଜର କୋଡ ଦେଖାନ୍ତୁ ବୋଲି କୁହନ୍ତୁ।",
  "contacts.verify.tampered_body":
    "ଏହି QR କୋଡରେ ହସ୍ତକ୍ଷେପ ହୋଇଥିବା ପରି ଲାଗୁଛି: ଏହାର କୀ ସଠିକ ନୁହେଁ।",
  "contacts.verify.choose_title": "ଆପଣ କିପରି ଯାଞ୍ଚ କରିବାକୁ ଚାହାଁନ୍ତି?",
  "contacts.verify.choose_body":
    "ଉଭୟ ଉପାୟ ନିଶ୍ଚିତ କରେ ଯେ ଏହି ଫୋନରେ ଥିବା କୀ ପ୍ରକୃତରେ {name} ପାଇଁ ଅଟେ।",
  "contacts.verify.method_scan": "ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "contacts.verify.method_scan_sub": "ସେମାନେ ଆପଣଙ୍କ ସହ ଏଠାରେ ଅଛନ୍ତି",
  "contacts.verify.method_compare": "କୋଡ ମିଳାନ୍ତୁ",
  "contacts.verify.method_compare_sub": "ଏକ କଲରେ ପରସ୍ପରକୁ ପଢ଼ି ଶୁଣାନ୍ତୁ",
  "contacts.verify.no_keys":
    "ଏହି ଯୋଗାଯୋଗ ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି କୀ ନାହିଁ। ସେମାନଙ୍କୁ ମେସେଜ କରନ୍ତୁ, କିମ୍ବା ଦେଖା ହେଲେ ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ।",
  "contacts.verify.compare_title": "ଏଗୁଡ଼ିକ ପରସ୍ପରକୁ ପଢ଼ି ଶୁଣାନ୍ତୁ",
  "contacts.verify.compare_body":
    "{name} ନିଜ ଫୋନରେ ଯାଞ୍ଚ କରିପାରିବେ ବୋଲି ଆପଣଙ୍କ କୋଡ ପଢ଼ି ଶୁଣାନ୍ତୁ। ତା ପରେ ସେମାନେ ପଢ଼ୁଥିବା କୋଡକୁ ଏଠାରେ ଥିବା ସେମାନଙ୍କ କୋଡ ସହ ମିଳାନ୍ତୁ। ଆପଣମାନେ ପ୍ରତ୍ୟେକେ ନିଜ ନିଜ ଫୋନରେ ଅନ୍ୟଜଣଙ୍କୁ ଯାଞ୍ଚିତ ଭାବେ ଚିହ୍ନିତ କରନ୍ତି। bitchat ଏପରି କୌଣସି ଶବ୍ଦ ଦେଖାଏ ନାହିଁ, ତେଣୁ ଏହା ବଦଳରେ ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ।",
  "contacts.verify.your_code": "ଆପଣଙ୍କ କୋଡ",
  "contacts.verify.their_code": "ସେମାନଙ୍କ କୋଡ",
  "contacts.verify.codes_match": "ସେମାନଙ୍କ କୋଡ ମେଳ ଖାଉଛି",
  "contacts.verify.codes_differ": "ସେମାନଙ୍କ କୋଡ ମେଳ ଖାଉନାହିଁ",
  "contacts.verify.codes_differ_body":
    "ଏହି ଫୋନରେ ଥିବା କୀ {name} ପାଇଁ ନହୋଇପାରେ। ଏହି ଚାଟକୁ ବିଶ୍ୱାସ କରିବା ପୂର୍ବରୁ ସାମନାସାମନି ସେମାନଙ୍କ କୋଡ ସ୍କାନ କରନ୍ତୁ।",
  "contacts.verify.compared_body":
    "{name} ପଢ଼ିଥିବା କୋଡ ମେଳ ଖାଉଛି, ତେଣୁ ସେମାନେ ଏହି ଫୋନରେ ଯାଞ୍ଚିତ। ସେମାନେ ନିଜ ଫୋନରେ ଆପଣଙ୍କୁ ଯାଞ୍ଚିତ ଭାବେ ଚିହ୍ନିତ କରନ୍ତି।",

  // ---- Settings: shared chrome ----
  "settings.back": "ପଛକୁ ଯାଆନ୍ତୁ",
  "settings.opens_externally": "{label}, ଆପ ବାହାରେ ଖୋଲେ",
  "settings.share_peer_id": "ଆପଣଙ୍କ ପିଅର ID ସେୟାର କରନ୍ତୁ",
  "settings.share_id_short": "ID ସେୟାର କରନ୍ତୁ",
  "settings.share_app": "Airhop ଆପ ସେୟାର କରନ୍ତୁ",
  "settings.share_app_short": "ଆପ ସେୟାର କରନ୍ତୁ",
  "settings.share_app_dialog": "Airhop ଆପ ପାଆନ୍ତୁ",
  "settings.share_app_unsupported": "ଏହି ଇନଷ୍ଟଲ ସେୟାର କରିହେବ ନାହିଁ",
  "settings.share_app_unsupported_body":
    "Airhop ଆପର ଏହି କପି ଅନେକ ଭାଗରେ ଇନଷ୍ଟଲ ହୋଇଛି ଏବଂ ଗୋଟିଏ ଫାଇଲ ଭାବେ ସେୟାର କରିହେବ ନାହିଁ। ଏହା ବଦଳରେ GitHub Releases ପୃଷ୍ଠାରୁ ଏକକ-ଫାଇଲ ସଂସ୍କରଣ ଡାଉନଲୋଡ କରନ୍ତୁ।",
  "settings.peer_id_sheet.title": "ଆପଣଙ୍କ ପିଅର ID",
  "settings.peer_id_sheet.copy": "ପିଅର ID କପି କରନ୍ତୁ",
  "settings.peer_id_sheet.note":
    "ଆପଣ ଦୁହେଁ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିଲେ ହିଁ ଏହା କାମ କରେ। ଯେକୌଣସି ସ୍ଥାନରୁ କାହାକୁ ଆପଣଙ୍କୁ ମେସେଜ କରିବାକୁ ଦେବା ପାଇଁ, ଏହା ବଦଳରେ ଆପଣଙ୍କ QR କୋଡ ସେୟାର କରନ୍ତୁ।",

  // ---- Settings: search ----
  "settings.search.placeholder": "ସେଟିଂସ ସନ୍ଧାନ କରନ୍ତୁ…",
  "settings.search.a11y": "ସେଟିଂସ ସନ୍ଧାନ କରନ୍ତୁ",
  "settings.search.close": "ସନ୍ଧାନ ବନ୍ଦ କରନ୍ତୁ",
  "settings.search.clear": "ସନ୍ଧାନ ଖାଲି କରନ୍ତୁ",
  "settings.search.hint": "ନାମ ଦ୍ୱାରା ଯେକୌଣସି ସେଟିଂ ଖୋଜନ୍ତୁ, ଏହା ଯେଉଁଠି ଥାଉ ପଛେ।",
  "settings.search.no_results": "“{query}” ସହ କୌଣସି ସେଟିଂ ମେଳ ଖାଉନାହିଁ",

  // ---- Settings: hub rows ----
  "settings.section.general": "ସାଧାରଣ",
  "settings.section.general_desc": "ଇଚ୍ଛାଧୀନ ସୁବିଧା, ପଠାଇବା ବାତିଲ, ମିଡିଆ, ରିସେଟ",
  "settings.section.privacy": "ଗୋପନୀୟତା ଓ ସୁରକ୍ଷା",
  "settings.section.privacy_desc": "ଆପ ଲକ, ବିଜ୍ଞପ୍ତି, ବ୍ଲକ ହୋଇଥିବା ଲୋକ",
  "settings.section.network": "ନେଟୱାର୍କ ଓ ରିଲେ",
  "settings.section.network_desc": "ଇଣ୍ଟରନେଟ ବିକଳ୍ପ, Nostr ରିଲେ, bitchat ସୁସଙ୍ଗତତା",
  "settings.section.storage": "ଷ୍ଟୋରେଜ ଓ ଡାଟା",
  "settings.section.storage_desc": "ବ୍ୟବହାର ଓ କ୍ୟାଶେ",
  "settings.section.permissions": "ଅନୁମତି",
  "settings.section.permissions_desc": "ବ୍ଲୁଟୁଥ, ଲୋକେସନ, ବିଜ୍ଞପ୍ତି, କ୍ୟାମେରା, ମାଇକ",
  "settings.section.diagnostics": "ବୈଷୟିକ ସୂଚନା",
  "settings.section.diagnostics_desc": "ସଂଯୋଗ ସ୍ଥିତି ଓ ପାଖରେ ଥିବା ଡିଭାଇସ",
  "settings.section.appearance": "ଦୃଶ୍ୟରୂପ",
  "settings.section.appearance_desc": "ଥିମ ଓ ଭାଷା",
  "settings.section.help": "ସାହାଯ୍ୟ ଓ ମତାମତ",
  "settings.section.help_desc":
    "ଆମ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ, ବଗ ରିପୋର୍ଟ କରନ୍ତୁ, କିମ୍ବା FAQ ପଢ଼ନ୍ତୁ",
  "settings.section.support": "ସମର୍ଥନ",
  "settings.section.support_desc": "ବିକାଶ ଜାରି ରଖିବାରେ ସାହାଯ୍ୟ କରନ୍ତୁ",
  "settings.section.about": "ବିଷୟରେ",
  "settings.section.about_desc": "ସଂସ୍କରଣ, ପରିବର୍ତ୍ତନ ତାଲିକା ଓ ସୋର୍ସ",

  // ---- Settings: group headings ----
  "settings.group.messages": "ମେସେଜ",
  "settings.group.media": "ମିଡିଆ",
  "settings.group.reset": "ରିସେଟ",
  "settings.group.always_on": "ସବୁବେଳେ ଚାଲୁ",
  "settings.group.lock": "ଆପ ଲକ",
  "settings.group.notifications": "ବିଜ୍ଞପ୍ତି",
  "settings.group.blocked": "ବ୍ଲକ ହୋଇଥିବା",
  "settings.group.internet": "ଇଣ୍ଟରନେଟ",
  "settings.group.local": "ସ୍ଥାନୀୟ",
  "settings.group.transports": "ସଂଯୋଗ ମାଧ୍ୟମ",
  "settings.group.nearby": "ପାଖରେ",
  "settings.group.sync": "ସିଙ୍କ",
  "settings.group.theme": "ଥିମ",
  "settings.group.language": "ଭାଷା",

  // ---- Settings: general ----
  "settings.general.undo": "ପଠାଇବା ବାତିଲ",
  "settings.general.undo_a11y": "ପଠାଇବା ବାତିଲ: {value}",
  "settings.general.quality_a11y": "ଅପଲୋଡ ଗୁଣବତ୍ତା {value} କରନ୍ତୁ",
  "settings.general.undo_desc":
    "ପଠାଯାଇଥିବା ମେସେଜକୁ କିଛି ସମୟ ଧରି ରଖେ, ଯାହାଫଳରେ ଏହା ଯିବା ପୂର୍ବରୁ ଆପଣ ଫେରାଇ ନେଇପାରିବେ",
  "settings.general.undo_off_desc": "ତୁରନ୍ତ ପଠାନ୍ତୁ, ବାତିଲ ନାହିଁ",
  "settings.general.undo_2": "2 ସେକେଣ୍ଡ",
  "settings.general.undo_2_desc": "ଫେରାଇ ନେବାର ଏକ ଛୋଟ ସୁଯୋଗ",
  "settings.general.undo_10": "10 ସେକେଣ୍ଡ",
  "settings.general.undo_10_desc": "ସବୁଠାରୁ ଲମ୍ବା ସମୟ",
  "settings.general.quality": "ଅପଲୋଡ ଗୁଣବତ୍ତା",
  "settings.general.quality_desc":
    "ଆପଣଙ୍କ କ୍ୟାମେରା କିମ୍ବା ଲାଇବ୍ରେରୀରୁ ପଠାଯାଉଥିବା ଫଟୋରେ ଲାଗୁ ହୁଏ। ଯେକୌଣସି ଅବସ୍ଥାରେ ପ୍ରତ୍ୟେକ ଫଟୋ ମେସ ପାଇଁ ଉପଯୁକ୍ତ କରାଯାଏ।",
  "settings.general.quality_low": "କମ",
  "settings.general.quality_low_desc": "ସବୁଠାରୁ ଛୋଟ ଫଟୋ, ସବୁଠାରୁ ଶୀଘ୍ର ପଠାଯାଏ",
  "settings.general.quality_medium": "ମଧ୍ୟମ",
  "settings.general.quality_medium_desc": "ବିବରଣୀ ଓ ଗତିର ସନ୍ତୁଳନ",
  "settings.general.quality_high": "ଅଧିକ",
  "settings.general.quality_high_desc": "ସବୁଠାରୁ ଅଧିକ ବିବରଣୀ ରଖେ",
  "settings.general.show_media": "ମିଡିଆ ସ୍ୱତଃ ଦେଖାନ୍ତୁ",
  "settings.general.show_media_desc":
    "ଫଟୋ ଓ ଭିଡିଓ ଚାଟରେ ଦେଖାଯାଏ, କିମ୍ବା ଟ୍ୟାପ କରିବା ପର୍ଯ୍ୟନ୍ତ ଲୁଚି ରହେ",
  "settings.general.spam_filter": "ସ୍ପାମ ଫିଲ୍ଟର",
  "settings.general.spam_filter_desc":
    "ଅତି ଶୀଘ୍ର ପୋଷ୍ଟ କରୁଥିବା, ବାରମ୍ବାର ସମାନ କଥା ଲେଖୁଥିବା କିମ୍ବା ଲିଙ୍କରେ ଭରି ଦେଉଥିବା ଲୋକଙ୍କ ସାର୍ବଜନୀନ ମେସେଜ ଲୁଚାଏ। ଗୋପନ ମେସେଜ କେବେ ବି ଫିଲ୍ଟର ହୁଏ ନାହିଁ।",
  "settings.general.reset": "ସେଟିଂସ ରିସେଟ କରନ୍ତୁ",
  "settings.general.media_retention": "ମିଡିଆ କେତେ ଦିନ ରଖିବେ",
  "settings.general.media_retention_desc":
    "ବଛା ସମୟ ପରେ ଫଟୋ, ଭିଡିଓ, ଭଏସ ନୋଟ ଓ ଫାଇଲ ଡିଲିଟ ହୋଇଯାଏ",
  "settings.general.media_retention_sheet":
    "ଏହି ଡିଭାଇସରେ ମିଡିଆ କେତେ ସମୟ ରହିବ ବାଛନ୍ତୁ। ଡିଲିଟ ହୋଇଥିବା ମିଡିଆ ଆଉ ଫେରିପାଇ ହେବ ନାହିଁ।",
  "settings.general.retention_7_desc":
    "ସବୁଠାରୁ କମ ଜିନିଷ ରହେ। ଫୋନଟି ନିଜେ ବିପଦ ହେଲେ ସବୁଠାରୁ ଭଲ।",
  "settings.general.retention_14_desc":
    "ସିଗନାଲରୁ ଦୂରରେ ଗୋଟିଏ କି ଦୁଇ ସପ୍ତାହ ପାଇଁ ମଝିର ବାଟ।",
  "settings.general.retention_30_desc":
    "ଥ୍ରେଡଗୁଡ଼ିକୁ ସବୁଠାରୁ ଅଧିକ ସମୟ ପଢ଼ିବା ଯୋଗ୍ୟ ରଖେ, ଏବଂ ଡିସ୍କରେ ସବୁଠାରୁ ଅଧିକ ରଖେ।",
  "settings.general.message_retention": "ଅଦୃଶ୍ୟ ହେଉଥିବା ମେସେଜ",
  "settings.general.message_retention_default": "ନୂଆ ଚାଟ ପାଇଁ ଡିଫଲ୍ଟ ଟାଇମର",
  "settings.general.message_retention_default_desc":
    "ନୂଆ ସିଧା ମେସେଜ ପାଇଁ, ଏବଂ ଏହି ଫୋନରେ ରୁମ, ଚ୍ୟାନେଲ ଓ ଗ୍ରୁପ ପାଇଁ",
  "settings.general.message_retention_default_sheet":
    "ନୂଆ ସିଧା ମେସେଜ ଏହି ଟାଇମର ସହ ଆରମ୍ଭ ହୁଏ, ଏବଂ ଚାଟରେ ଯେକୌଣସି ବ୍ୟକ୍ତି ଏହାକୁ ବଦଳାଇପାରିବେ। ରୁମ, ଚ୍ୟାନେଲ ଓ ଗ୍ରୁପ କେବଳ ଏହି ଫୋନରେ ଏହାକୁ ମାନନ୍ତି, ପ୍ରତ୍ୟେକ ମେସେଜ ଆସିବା ସମୟରୁ ଗଣାଯାଏ। ସ୍କ୍ରିନସଟ ରୋକିହେବ ନାହିଁ, ଏବଂ ସିଧା ମେସେଜରେ ଆପଣଙ୍କୁ ପଠାଯାଇଥିବା ପେମେଣ୍ଟ ଆପଣ ଦାବି ନକରିବା ପର୍ଯ୍ୟନ୍ତ ରହେ।",
  "settings.general.message_retention_off_desc":
    "ଆପଣ ଚାଟ ଖାଲି ନକରିବା କିମ୍ବା ଛାଡ଼ି ନଦେବା ପର୍ଯ୍ୟନ୍ତ ମେସେଜ ରହେ",
  "settings.general.message_retention_1_desc":
    "ସବୁଠାରୁ କମ ଜିନିଷ ରହେ, ଯଦି ଫୋନଟି ନିଜେ ବିପଦ",
  "settings.general.message_retention_7_desc":
    "ପଢ଼ି ସାରିବାକୁ ଏକ ସପ୍ତାହ, ତା ପରେ ଚାଲିଯାଏ",
  "settings.general.message_retention_30_desc":
    "ଥ୍ରେଡଗୁଡ଼ିକୁ ସବୁଠାରୁ ଅଧିକ ସମୟ ପଢ଼ିବା ଯୋଗ୍ୟ ରଖେ",
  "settings.general.message_retention_confirm_title": "ପୁରୁଣା ମେସେଜ ଡିଲିଟ କରିବେ?",
  "settings.general.message_retention_confirm_1":
    "ରୁମ, ଚ୍ୟାନେଲ, ଗ୍ରୁପ ଓ ସ୍ଥାନ ଚ୍ୟାନେଲରୁ ଆରମ୍ଭ ହୋଇଥିବା ଚାଟରେ 1 ଦିନରୁ ପୁରୁଣା ମେସେଜ ସେମାନଙ୍କ ମିଡିଆ ସହ ବର୍ତ୍ତମାନ ଏହି ଫୋନରୁ ଡିଲିଟ ହେବ। ଅନ୍ୟ ସିଧା ମେସେଜ ନିଜ ନିଜ ଟାଇମର ରଖନ୍ତି। ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",
  "settings.general.message_retention_confirm_7":
    "ରୁମ, ଚ୍ୟାନେଲ, ଗ୍ରୁପ ଓ ସ୍ଥାନ ଚ୍ୟାନେଲରୁ ଆରମ୍ଭ ହୋଇଥିବା ଚାଟରେ 7 ଦିନରୁ ପୁରୁଣା ମେସେଜ ସେମାନଙ୍କ ମିଡିଆ ସହ ବର୍ତ୍ତମାନ ଏହି ଫୋନରୁ ଡିଲିଟ ହେବ। ଅନ୍ୟ ସିଧା ମେସେଜ ନିଜ ନିଜ ଟାଇମର ରଖନ୍ତି। ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",
  "settings.general.message_retention_confirm_30":
    "ରୁମ, ଚ୍ୟାନେଲ, ଗ୍ରୁପ ଓ ସ୍ଥାନ ଚ୍ୟାନେଲରୁ ଆରମ୍ଭ ହୋଇଥିବା ଚାଟରେ 30 ଦିନରୁ ପୁରୁଣା ମେସେଜ ସେମାନଙ୍କ ମିଡିଆ ସହ ବର୍ତ୍ତମାନ ଏହି ଫୋନରୁ ଡିଲିଟ ହେବ। ଅନ୍ୟ ସିଧା ମେସେଜ ନିଜ ନିଜ ଟାଇମର ରଖନ୍ତି। ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ।",
  "settings.general.reset_desc":
    "ପସନ୍ଦଗୁଡ଼ିକୁ ଡିଫଲ୍ଟକୁ ଫେରାଏ, ଆପଣଙ୍କ ପରିଚୟ, ମେସେଜ, ଯୋଗାଯୋଗ ଓ ୱାଲେଟ ଅପରିବର୍ତ୍ତିତ ରହେ",
  "settings.general.reset_title": "ସେଟିଂସ ରିସେଟ କରିବେ?",
  "settings.general.reset_body":
    "ଦୃଶ୍ୟରୂପ, ଭାଷା, ବିଜ୍ଞପ୍ତି, ପଠାଇବା ବାତିଲ ଏବଂ ସଂଯୋଗ (ଗେଟୱେ, ସେତୁ, ରିଲେ) ସମେତ ପସନ୍ଦଗୁଡ଼ିକ ଡିଫଲ୍ଟକୁ ଫେରିଯାଏ। ଆପ ଲକ, ମେସେଜ ଓ ମିଡିଆ କେତେ ଦିନ ରଖାଯାଏ, ଇଣ୍ଟରନେଟ ସ୍ୱିଚ, Tor ଓ ଏହାର ବ୍ରିଜ, ଏବଂ ଆପଣଙ୍କ ସ୍ଥିତି ଯେପରି ସେଟ ଅଛି ସେପରି ରହେ। ଆପଣଙ୍କ ପରିଚୟ, ମେସେଜ, ଯୋଗାଯୋଗ ଓ ୱାଲେଟ ଅପରିବର୍ତ୍ତିତ ରହେ।",
  "settings.general.reset_confirm": "ରିସେଟ କରନ୍ତୁ",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ଫରୱାର୍ଡ ସିକ୍ରେସି",
  "settings.security.forward_secrecy_desc":
    "ସିଧା ମେସେଜ ପାଇଁ Double Ratchet ସବୁବେଳେ ଚାଲୁ",
  "settings.security.signed_packets": "ସ୍ୱାକ୍ଷରିତ ପ୍ୟାକେଟ",
  "settings.security.signed_packets_desc":
    "ପ୍ରତ୍ୟେକ ପ୍ୟାକେଟ Ed25519 ଦ୍ୱାରା ସ୍ୱାକ୍ଷରିତ",
  "settings.security.hide_previews": "ବିଜ୍ଞପ୍ତି ପ୍ରିଭ୍ୟୁ ଲୁଚାନ୍ତୁ",
  "settings.security.hide_previews_desc":
    "ପ୍ରେରକ ଓ ମେସେଜକୁ ଆପଣଙ୍କ ଲକ ସ୍କ୍ରିନରୁ ଦୂରରେ ରଖେ, ଯାହା ଅନଲକ ନକରି ସେଗୁଡ଼ିକୁ ଦେଖାଏ",
  "settings.security.ring_alerts": "ଘଣ୍ଟି ଆଲର୍ଟ",
  "settings.security.ring_alerts_desc":
    "ଘଣ୍ଟି ପାଇଁ ମୁଖ୍ୟ ସ୍ୱିଚ। ବନ୍ଦ ଥିଲେ ସବୁ ଘଣ୍ଟି ଥରକେ ମନା ହୁଏ, ଆପଣ ଅଲଗା ଅଲଗା ଯୋଗାଯୋଗଙ୍କୁ ଯାହା ବି ଅନୁମତି ଦେଇଥାନ୍ତୁ।",
  "settings.security.background_notice": "ବ୍ୟାକଗ୍ରାଉଣ୍ଡ ବିଜ୍ଞପ୍ତି",
  "settings.security.background_notice_desc":
    "ଏହାକୁ ନୀରବ କରନ୍ତୁ କିମ୍ବା ଲୁଚାନ୍ତୁ। ମେସେଜ ଆଲର୍ଟ ଚାଲୁ ରହେ।",
  "settings.security.no_blocked": "କୌଣସି ବ୍ଲକ ହୋଇଥିବା ଲୋକ ନାହାନ୍ତି",
  "settings.security.no_blocked_desc":
    "ବ୍ଲକ ହୋଇଥିବା ଲୋକ ଆପଣଙ୍କୁ ମେସେଜ କରିପାରିବେ ନାହିଁ କିମ୍ବା “ମେସ” ଟ୍ୟାବରେ ଦେଖାଯିବେ ନାହିଁ",
  "settings.security.unblock_title": "ଏହି ଲୋକଙ୍କୁ ଅନବ୍ଲକ କରନ୍ତୁ",
  "settings.security.unblock": "ଅନବ୍ଲକ କରନ୍ତୁ",
  "settings.security.unblock_peer": "{name} ଅନବ୍ଲକ କରନ୍ତୁ",
  "settings.security.unblock_body":
    "{name} ଆପଣଙ୍କୁ ପୁଣି ମେସେଜ କରିପାରିବେ ଏବଂ ପାଖରେ ଥିଲେ “ମେସ” ଟ୍ୟାବରେ ପୁଣି ଦେଖାଯିବେ।",
  "settings.security.app_lock": "Airhop ଆପ ଲକ କରନ୍ତୁ",
  "settings.security.app_lock_desc":
    "Airhop ଆପ ଖୋଲିବାକୁ ଆପଣଙ୍କ ଫୋନର ସ୍କ୍ରିନ ଲକ (Face ID, ଟିପଚିହ୍ନ କିମ୍ବା ପାସକୋଡ) ମାଗେ। ଯଦି କେବେ ସ୍କ୍ରିନ ଲକ କାଢ଼ି ଦିଆଯାଏ, ଆପଣଙ୍କୁ ବାହାରେ ଅଟକାଇବା ବଦଳରେ ଏହା ନିଜେ ବନ୍ଦ ହୋଇଯାଏ।",
  "settings.security.app_lock_auth_prompt":
    "ଆପ ଲକ ଚାଲୁ କରିବାକୁ ଏହା ଆପଣ ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ",
  "settings.security.app_lock_after": "ସ୍ୱତଃ ଲକ କରନ୍ତୁ",
  "settings.security.app_lock_after_desc":
    "ପୁଣି ମାଗିବା ପୂର୍ବରୁ Airhop ଆପ କେତେ ସମୟ ବ୍ୟାକଗ୍ରାଉଣ୍ଡରେ ରହିପାରିବ।",
  "settings.security.lock_immediately": "ତୁରନ୍ତ",
  "settings.security.lock_after_1m": "1 ମିନିଟ ପରେ",
  "settings.security.lock_after_5m": "5 ମିନିଟ ପରେ",
  "settings.security.lock_after_30m": "30 ମିନିଟ ପରେ",
  "settings.security.app_lock_no_screen_lock": "ପ୍ରଥମେ ସ୍କ୍ରିନ ଲକ ସେଟ କରନ୍ତୁ",
  "settings.security.app_lock_no_screen_lock_body":
    "ଆପ ଲକ ଆପଣଙ୍କ ଫୋନର ନିଜ ସ୍କ୍ରିନ ଲକ ଦ୍ୱାରା Airhop ଆପ ଖୋଲେ, ଏବଂ ଏହି ଫୋନରେ କିଛି ନାହିଁ। ଫୋନ ସେଟିଂସରେ ଏକ ପାସକୋଡ, PIN କିମ୍ବା ପାଟର୍ନ ଯୋଗ କରନ୍ତୁ, ତା ପରେ ଏହାକୁ ଚାଲୁ କରନ୍ତୁ।",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ଇଣ୍ଟରନେଟ ବିକଳ୍ପ",
  "settings.network.internet_desc":
    "ମେସରେ ଲୋକ ପରିସର ବାହାରେ ଥିଲେ Nostr ରିଲେ ଦେଇ ଜାରି ରଖନ୍ତୁ",
  "settings.network.internet_off_title": "ଇଣ୍ଟରନେଟ ବନ୍ଦ କରିବେ?",
  "settings.network.internet_off_body":
    "Airhop ଆପ କେବଳ ବ୍ଲୁଟୁଥରେ ଚାଲିବ। ଏହା କୌଣସି Nostr ରିଲେ ସହ ଯୋଗାଯୋଗ ବନ୍ଦ କରେ, ଏବଂ ଇଣ୍ଟରନେଟ ପୁଣି ଚାଲୁ ନହେବା ପର୍ଯ୍ୟନ୍ତ Tor, ଇଣ୍ଟରନେଟ ଗେଟୱେ ଓ ମେସ ସେତୁ ବିରତ ରହେ। ପାଖରେ ବ୍ଲୁଟୁଥ ଚାଟ କାମ କରିଚାଲେ।",
  "settings.network.turn_off": "ବନ୍ଦ କରନ୍ତୁ",
  "settings.network.discovery": "ଜିଓ-ରିଲେ ଖୋଜ",
  "settings.network.discovery_desc":
    "300+ ବିତରିତ ରିଲେରୁ ଏକ ସ୍ଥାନ ଖଣ୍ଡ ପାଇଁ ସବୁଠାରୁ ପାଖ ରିଲେ ସ୍ୱତଃ ବାଛେ",
  "settings.network.discovery_needs_relay": "ପ୍ରଥମେ ଏକ କଷ୍ଟମ ରିଲେ ଯୋଗ କରନ୍ତୁ",
  "settings.network.discovery_needs_relay_body":
    "ସ୍ୱତଃ-ଖୋଜ ହିଁ Airhop ଆପକୁ ସବୁଠାରୁ ପାଖ ରିଲେ ଆଡ଼କୁ ଦେଖାଏ। ତଳେ ଆପଣ ନିଜ ରିଲେ ପିନ କରିସାରିଲେ ହିଁ ଏହାକୁ ବନ୍ଦ କରିବା ଅର୍ଥପୂର୍ଣ୍ଣ, ତେଣୁ ପ୍ରଥମେ ଅତି କମରେ ଗୋଟିଏ ଯୋଗ କରନ୍ତୁ।",
  "settings.network.custom_only_title": "କେବଳ ଆପଣଙ୍କ କଷ୍ଟମ ରିଲେ ବ୍ୟବହାର କରିବେ?",
  "settings.network.custom_only_body":
    "ସ୍ଥାନ ଚ୍ୟାନେଲ ଓ ମେସ ସେତୁ ସବୁଠାରୁ ପାଖ ରିଲେ ସ୍ୱତଃ ବାଛିବା ବନ୍ଦ କରିବେ ଏବଂ କେବଳ ଆପଣ ଯୋଗ କରିଥିବା ରିଲେ ବ୍ୟବହାର କରିବେ। ଏହା ପହଞ୍ଚ କମାଇପାରେ, ଏବଂ ଆପଣ bitchat ବ୍ୟବହାରକାରୀଙ୍କୁ ଭେଟିବା ବନ୍ଦ ହୋଇପାରେ, ଯେଉଁମାନେ ସବୁଠାରୁ ପାଖ ରିଲେରେ ଏକାଠି ହୁଅନ୍ତି।",
  "settings.network.custom": "କଷ୍ଟମ ରିଲେ",
  "settings.network.custom_desc": "ସ୍ଥାନ ଚ୍ୟାନେଲ ଓ ମେସ ସେତୁ ପାଇଁ ନିଜ ରିଲେ ଯୋଗ କରନ୍ତୁ",
  "settings.network.dm_relays": "ମେସେଜ ରିଲେ",
  "settings.network.dm_relays_desc":
    "ସିଧା ମେସେଜ ଓ ଗୋପନ ଚ୍ୟାନେଲ ସବୁବେଳେ ଏଗୁଡ଼ିକ ବ୍ୟବହାର କରନ୍ତି। କଷ୍ଟମ ରିଲେ ଏଗୁଡ଼ିକୁ ବଦଳାଏ ନାହିଁ।",
  "settings.network.discovery_back_on": "ଜିଓ-ରିଲେ ଖୋଜ ପୁଣି ଚାଲୁ",
  "settings.network.discovery_back_on_body":
    "ତାହା ଆପଣଙ୍କ ଶେଷ କଷ୍ଟମ ରିଲେ ଥିଲା। ସ୍ଥାନ ଚ୍ୟାନେଲକୁ ପ୍ରକାଶ କରିବାକୁ କୌଣସି ସ୍ଥାନ ଦରକାର, ତେଣୁ Airhop ଆପ ପୁଣି ସବୁଠାରୁ ପାଖ ରିଲେ ସ୍ୱତଃ ବାଛୁଛି।",
  "settings.network.add_relay": "ରିଲେ ଯୋଗ କରନ୍ତୁ",
  "settings.network.remove_relay": "{url} କାଢ଼ି ଦିଅନ୍ତୁ",
  "settings.network.add_short": "ଯୋଗ କରନ୍ତୁ",
  "settings.network.relay_duplicate": "ସେହି ରିଲେ ଆପଣଙ୍କ ତାଲିକାରେ ଆଗରୁ ଅଛି।",
  "settings.network.relay_invalid":
    "ଏକ ବୈଧ ରିଲେ ହୋଷ୍ଟ ଲେଖନ୍ତୁ, ଯେପରି relay.example.com। ରିଲେ ଡିଫଲ୍ଟ ପୋର୍ଟ ବ୍ୟବହାର ନକଲେ ହିଁ ପୋର୍ଟ ଦରକାର। IP ଠିକଣା ଓ ସ୍ଥାନୀୟ ନାମ ଅନୁମୋଦିତ ନୁହେଁ।",
  "settings.network.lan": "ସ୍ଥାନୀୟ ନେଟୱାର୍କ",
  "settings.network.lan_desc":
    "ସମାନ ୱାଇ-ଫାଇରେ ଥିବା ଲୋକଙ୍କ ପାଖରେ ପହଞ୍ଚନ୍ତୁ, iPhone ଓ Android ମଧ୍ୟରେ ମଧ୍ୟ। ନେଟୱାର୍କର ଅନ୍ୟ ଡିଭାଇସ ଦେଖିପାରନ୍ତି ଯେ ଆପଣ Airhop ଆପ ଚଲାଉଛନ୍ତି।",
  "settings.network.lan_searching": "ଏହି ନେଟୱାର୍କରେ କୌଣସି Airhop ଡିଭାଇସ ନାହିଁ",
  "settings.network.lan_active": "ଏହି ନେଟୱାର୍କରେ ସଂଯୁକ୍ତ",
  "settings.network.lan_unavailable": "କୌଣସି ୱାଇ-ଫାଇ ନେଟୱାର୍କରେ ନାହିଁ",
  "settings.network.lan_permission":
    "Airhop ଆପ ପାଇଁ ସ୍ଥାନୀୟ ନେଟୱାର୍କ ଆକ୍ସେସ ବନ୍ଦ ଅଛି",
  "settings.network.lan_unsupported": "ଏହି ଡିଭାଇସରେ ଉପଲବ୍ଧ ନାହିଁ",
  "settings.network.lan_foreground":
    "Airhop ଆପ ବ୍ୟାକଗ୍ରାଉଣ୍ଡରେ ଥିଲେ ବିରତ ହୁଏ। ବ୍ଲୁଟୁଥ ଚାଲିଚାଲେ।",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ସମାନ ପ୍ଲାଟଫର୍ମର ଦୁଇଟି ଫୋନ ମଧ୍ୟରେ ଶୀଘ୍ର ଫଟୋ ଓ ଫାଇଲ ସ୍ଥାନାନ୍ତର। ଯେକୌଣସି ଅବସ୍ଥାରେ ବ୍ଲୁଟୁଥ ସବୁକିଛି ବହନ କରେ।",
  "settings.network.wifi_unstable":
    "ବିରତ। ଏହା ଏହି ଫୋନରେ ବାରମ୍ବାର ୱାଇ-ଫାଇରେ ବାଧା ସୃଷ୍ଟି କରୁଥିଲା। ପୁଣି ଚେଷ୍ଟା କରିବାକୁ ଏହାକୁ ବନ୍ଦ କରି ପୁଣି ଚାଲୁ କରନ୍ତୁ।",
  "settings.network.wifi_pair": "ପେୟାରିଂ",
  "settings.network.wifi_paired": "ପେୟାର ହୋଇଥିବା ଡିଭାଇସ",
  "settings.network.wifi_pair_find": "ଏକ ଡିଭାଇସ ଖୋଜନ୍ତୁ",
  "settings.network.wifi_pair_find_desc":
    "ନିଜକୁ ଦେଖାଉଥିବା ପାଖର ଏକ iPhone ଖୋଜନ୍ତୁ। ଉଭୟ ଫୋନରେ iOS 26 କିମ୍ବା ପରବର୍ତ୍ତୀ ଦରକାର।",
  "settings.network.wifi_pair_show": "ଏହି iPhone ଦେଖାନ୍ତୁ",
  "settings.network.wifi_pair_show_desc":
    "ପାଖର ଏକ iPhone ଫୋନକୁ ଏହାକୁ ଖୋଜିବାକୁ ଦିଅନ୍ତୁ। ଜଣେ ଖୋଜନ୍ତି, ଅନ୍ୟ ଜଣେ ଦେଖାନ୍ତି, ଏକା ସମୟରେ।",
  "settings.network.wifi_pair_find_action": "ପାଖର ଏକ iPhone ବାଛନ୍ତୁ",
  "settings.network.wifi_pair_show_action": "ଏହି iPhone ଫୋନକୁ ଖୋଜିବା ଯୋଗ୍ୟ କରନ୍ତୁ",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ବର୍ତ୍ତମାନ ଉପଲବ୍ଧ ନାହିଁ",
  "settings.network.wifi_pair_forget": "ସେଟିଂସ ଆପରେ ପେୟାରିଂ କାଢ଼ି ଦିଅନ୍ତୁ",
  "settings.network.bitchat": "bitchat ସୁସଙ୍ଗତତା",
  "settings.network.bitchat_desc":
    "bitchat ସହ ସମାନ BLE ମେସ, ପୂର୍ଣ୍ଣ ଭାବେ ପରସ୍ପର ସହ କାମ କରେ। ଏହା ସବୁବେଳେ ଚାଲୁ ଥାଏ, ଏବଂ ବନ୍ଦ କରିହେବ ନାହିଁ।",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "ବ୍ୟାକଗ୍ରାଉଣ୍ଡରେ ଚଲାନ୍ତୁ",
  "settings.conn.background_desc": "Airhop ଆପ ବନ୍ଦ ଥିଲେ ମଧ୍ୟ ମେସ ଚାଲୁ ରଖନ୍ତୁ",
  "settings.conn.background_on_title": "ମେସ ଚାଲୁ ରଖିବେ?",
  "settings.conn.background_on_body":
    "Airhop ଆପ ବନ୍ଦ ଥିଲେ ମଧ୍ୟ ମେସେଜ ଆଗକୁ ପଠାଏ ଓ ଗ୍ରହଣ କରେ, ତେଣୁ ଆପଣ ଦୂରରେ ଥିବା ବେଳେ ମେସେଜ ଆସେ। ଏହା ଚାଲୁଥିବା ବେଳେ Android ଏକ ଚାଲୁଥିବା ବିଜ୍ଞପ୍ତି ଦେଖାଏ।",
  "settings.conn.background_off_title": "Airhop ଆପ ବନ୍ଦ ହେଲେ ମେସ ବନ୍ଦ କରିବେ?",
  "settings.conn.background_off_body":
    "Airhop ଆପ ଖୋଲା ଥିଲେ ହିଁ ମେସେଜ ଆସିବ, ଏବଂ ଏହି ଫୋନ ପାଖରେ ଥିବା ଲୋକଙ୍କ ପାଇଁ ମେସେଜ ଆଗକୁ ପଠାଇବା ବନ୍ଦ କରେ। ଚାଲୁଥିବା ବିଜ୍ଞପ୍ତି ଚାଲିଯାଏ।",
  "settings.conn.autostart": "ସ୍ୱତଃ ଆରମ୍ଭ କରନ୍ତୁ",
  "settings.conn.autostart_desc": "ଆପଣଙ୍କ ଫୋନ ରିଷ୍ଟାର୍ଟ ହେବା ପରେ ମେସ ପୁଣି ଆରମ୍ଭ କରନ୍ତୁ",
  "settings.conn.autostart_on_title": "ରିଷ୍ଟାର୍ଟ ପରେ Airhop ଆପ ଆରମ୍ଭ କରିବେ?",
  "settings.conn.autostart_on_body":
    "ପରବର୍ତ୍ତୀ ଥର ଆପଣଙ୍କ ଫୋନ ରିଷ୍ଟାର୍ଟ ହେଲେ Airhop ଆପ ନିଜେ ଆରମ୍ଭ ହୋଇ ମେସରେ ପୁଣି ଯୋଗ ଦିଏ, ତାହା ହେବା ପର୍ଯ୍ୟନ୍ତ କୌଣସି ବିଜ୍ଞପ୍ତି ନାହିଁ। କିଛି ଫୋନ ନିର୍ମାତା ଏହାକୁ ଅଟକାନ୍ତି, ଯଦି ଆପଣ ସେମାନଙ୍କ ନିଜ ବ୍ୟାଟେରୀ ସେଟିଂସରେ ମଧ୍ୟ ଅନୁମତି ନଦିଅନ୍ତି।",
  "settings.conn.autostart_off_title": "ରିଷ୍ଟାର୍ଟ ପରେ ଆରମ୍ଭ ହେବା ବନ୍ଦ କରିବେ?",
  "settings.conn.autostart_off_body":
    "ଆପଣଙ୍କ ଫୋନ ରିଷ୍ଟାର୍ଟ ହେବା ପରେ, ଆପଣ ନିଜେ ନଖୋଲିବା ପର୍ଯ୍ୟନ୍ତ Airhop ଆପ ବନ୍ଦ ରହେ।",
  "settings.conn.live_voice": "ଲାଇଭ ଭଏସ",
  "settings.conn.live_voice_desc": "ୱାକି-ଟକି ପରି ପାଖରେ ଥିବା ଲୋକଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ",
  "settings.conn.live_voice_on_title": "ଲାଇଭ ଭଏସ ଚାଲୁ କରିବେ?",
  "settings.conn.live_voice_on_body":
    "ମାଇକ ଧରି ରଖିଲେ ଆପଣ କହୁଥିବା ବେଳେ ଆପଣଙ୍କ ସ୍ୱର ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ସମସ୍ତଙ୍କ ପାଖକୁ ଯାଏ, ଏବଂ ସେମାନଙ୍କ ସ୍ୱର ଆପଣଙ୍କ ଫୋନରେ ବାଜେ। ଛାଡ଼ି ଦେଲେ, ସେହି ଅଡିଓ ଏକ ଭଏସ ନୋଟ ଭାବେ ମଧ୍ୟ ପଠାଯାଏ।",
  "settings.conn.live_voice_off_title": "ଲାଇଭ ଭଏସ ବନ୍ଦ କରିବେ?",
  "settings.conn.live_voice_off_body":
    "ଆପଣ ଆଉ ଲାଇଭ କଥା ହୋଇପାରିବେ ନାହିଁ, ଏବଂ ଅନ୍ୟମାନଙ୍କ ଲାଇଭ ଭଏସ ବାଜିବ ନାହିଁ। ଏହା ତଥାପି ଏକ ଭଏସ ନୋଟ ଭାବେ ଆସେ।",
  "settings.conn.live_video": "ଲାଇଭ ଭିଡିଓ",
  "settings.conn.live_video_desc":
    "ପାଖରେ ଥିବା ଲୋକଙ୍କୁ ଆପଣଙ୍କ କ୍ୟାମେରା ଷ୍ଟ୍ରିମ କରନ୍ତୁ, ଏବଂ ସେମାନଙ୍କ ଷ୍ଟ୍ରିମ ଦେଖନ୍ତୁ",
  "settings.conn.live_video_on_title": "ଲାଇଭ ଭିଡିଓ ଚାଲୁ କରିବେ?",
  "settings.conn.live_video_on_body":
    "ଆପଣ କ୍ୟାମେରାରୁ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଥିବା ଲୋକଙ୍କ ପାଇଁ ଲାଇଭ ହୋଇପାରିବେ, ଏବଂ ସେମାନଙ୍କ ଷ୍ଟ୍ରିମ ଆପଣଙ୍କ ଚାଟରେ ଦେଖାଯାଏ ଓ ଏହି ଫୋନରେ ରେକର୍ଡ ହୁଏ।",
  "settings.conn.live_video_off_title": "ଲାଇଭ ଭିଡିଓ ବନ୍ଦ କରିବେ?",
  "settings.conn.live_video_off_body":
    "ଆପଣ ଆଉ ଲାଇଭ ହୋଇପାରିବେ ନାହିଁ, ଏବଂ ଅନ୍ୟମାନଙ୍କ ଷ୍ଟ୍ରିମ ଦେଖାଯିବ ନାହିଁ କିମ୍ବା ରେକର୍ଡ ହେବ ନାହିଁ। ଛୋଟ ଷ୍ଟ୍ରିମ ତଥାପି ଏକ ସାଧାରଣ ଭିଡିଓ ଭାବେ ଆସେ।",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor ରାଉଟିଂ",
  "settings.conn.tor_desc":
    "ଅଧିକ ଗୋପନୀୟତା ପାଇଁ Nostr ଟ୍ରାଫିକ Tor ନେଟୱାର୍କ ଦେଇ ପଠାନ୍ତୁ",
  "settings.conn.tor_on_title": "Nostr ଟ୍ରାଫିକ Tor ନେଟୱାର୍କ ଦେଇ ପଠାଇବେ?",
  "settings.conn.tor_on_body":
    "Nostr ରିଲେ ଆଉ ଆପଣଙ୍କ IP ଠିକଣା ଦେଖିପାରିବେ ନାହିଁ। ସଂଯୋଗ ହେବାକୁ ଅଧିକ ସମୟ ଲାଗେ ଏବଂ ମେସେଜ ଧୀରେ ଆସେ। ବ୍ଲୁଟୁଥ ଉପରେ କୌଣସି ପ୍ରଭାବ ନାହିଁ।",
  "settings.conn.tor_off_title": "Tor ରାଉଟିଂ ବନ୍ଦ କରିବେ?",
  "settings.conn.tor_off_body":
    "Nostr ଟ୍ରାଫିକ ଆପଣଙ୍କ ସାଧାରଣ ସଂଯୋଗକୁ ଫେରିଯାଏ, ତେଣୁ ରିଲେ ପୁଣି ଆପଣଙ୍କ IP ଠିକଣା ଦେଖନ୍ତି। ଯେକୌଣସି ଅବସ୍ଥାରେ ବ୍ଲୁଟୁଥ ଉପରେ କୌଣସି ପ୍ରଭାବ ନାହିଁ।",
  "settings.conn.tor_unavailable": "ଏହି ବିଲ୍ଡରେ Tor ରାଉଟିଂ ଉପଲବ୍ଧ ନାହିଁ।",
  "settings.conn.tor_timeout":
    "Tor ଏପର୍ଯ୍ୟନ୍ତ ସଂଯୋଗ ହୋଇନାହିଁ। ଏହା ଚାଲୁ ରହି ଚେଷ୍ଟା କରିଚାଲେ; ଏହା କେବେ ରାଉଟ କରୁଛି, କିମ୍ବା ଏହି ନେଟୱାର୍କ ଏହାକୁ ଅଟକାଉଛି କି ନାହିଁ, “ମେସ” ଟ୍ୟାବ କହିବ।",
  "settings.conn.tor_failed": "Tor ଆରମ୍ଭ କରିହେଲା ନାହିଁ। ଟିକେ ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.conn.tor_bad_bridges":
    "Tor ଏହି ବ୍ରିଜ ଲାଇନ ବ୍ୟବହାର କରିପାରିଲା ନାହିଁ। ସେଗୁଡ଼ିକ ଯାଞ୍ଚ କରନ୍ତୁ, କିମ୍ବା ଅନ୍ୟ ସଂଯୋଗ ବାଛନ୍ତୁ।",
  "settings.conn.tor_port_busy":
    "Tor ପାଇଁ ଦରକାରୀ ପୋର୍ଟ ଅନ୍ୟ ଏକ ଆପ ବ୍ୟବହାର କରୁଛି, ପ୍ରାୟତଃ Tor ଚଲାଉଥିବା ଅନ୍ୟ ଏକ ଆପ। ତାହାକୁ ବନ୍ଦ କରନ୍ତୁ, ତା ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.tor.status": "Tor ସ୍ଥିତି",
  "settings.tor.connection": "ସଂଯୋଗ",
  "settings.tor.mode_off": "ସିଧା",
  "settings.tor.mode_off_desc":
    "ସିଧା Tor ସହ ସଂଯୋଗ କରେ। ସବୁଠାରୁ ଶୀଘ୍ର, କିନ୍ତୁ ଏହି ନେଟୱାର୍କ ଉପରେ ନଜର ରଖୁଥିବା ଯେକେହି ଦେଖିପାରିବେ ଯେ ଆପଣ Tor ବ୍ୟବହାର କରୁଛନ୍ତି।",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "ଆପଣ Tor ବ୍ୟବହାର କରୁଥିବା କଥା ଲୁଚାଏ, ଏବଂ ବ୍ରିଜ ଅଟକା ଯାଇଥିବା ସ୍ଥାନରେ ମଧ୍ୟ କାମ କରେ। ସଂଯୋଗ ହେବାରେ ସବୁଠାରୁ ଧୀର।",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "ଆପଣ Tor ବ୍ୟବହାର କରୁଥିବା କଥା ଲୁଚାଏ। Snowflake ଠାରୁ ଶୀଘ୍ର, କିନ୍ତୁ ଏହି ବ୍ରିଜଗୁଡ଼ିକ ସାର୍ବଜନୀନ ଏବଂ କିଛି ନେଟୱାର୍କ ସେଗୁଡ଼ିକୁ ଅଟକାନ୍ତି।",
  "settings.tor.mode_custom": "କଷ୍ଟମ ବ୍ରିଜ",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org ସାଇଟରୁ obfs4 କିମ୍ବା WebTunnel ବ୍ରିଜ ଲାଇନ ବ୍ୟବହାର କରନ୍ତୁ। ଅନ୍ୟଗୁଡ଼ିକ ବିଫଳ ହେଲେ ଏହା ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.tor.custom_placeholder": "ପ୍ରତି ଧାଡ଼ିରେ ଗୋଟିଏ ବ୍ରିଜ ଲାଇନ ପେଷ୍ଟ କରନ୍ତୁ",
  "settings.tor.custom_apply_hint": "ସଂଯୋଗ କରିବାକୁ ବାକ୍ସ ବାହାରେ ଟ୍ୟାପ କରନ୍ତୁ।",
  "settings.tor.custom_empty": "ପ୍ରଥମେ ଅତି କମରେ ଗୋଟିଏ ବ୍ରିଜ ଲାଇନ ଯୋଗ କରନ୍ତୁ।",
  "settings.tor.recovered":
    "ଗତ ଥର Tor ଆରମ୍ଭ ହେବା ଶେଷ ହୋଇନଥିଲା, ତେଣୁ ଇଣ୍ଟରନେଟ ଟ୍ରାଫିକ ବିରତ ଅଛି। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ, କିମ୍ବା Tor ବିନା ଅନଲାଇନ ଯିବାକୁ Tor ବନ୍ଦ କରନ୍ତୁ।",
  "settings.tor.retry": "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
  "settings.conn.mint_clearnet": "ସାଧାରଣ ଇଣ୍ଟରନେଟରେ ଟଙ୍କଶାଳ ଟ୍ରାଫିକ ଅନୁମତି ଦିଅନ୍ତୁ",
  "settings.conn.mint_clearnet_desc":
    "iOS ସିଷ୍ଟମରେ Tor କେବଳ Nostr ଟ୍ରାଫିକକୁ ଆବରଣ କରେ। ଟଙ୍କଶାଳ ଅନୁରୋଧ ଅଟକାଇବାକୁ ବନ୍ଦ ରଖନ୍ତୁ; ଯେକୌଣସି ଅବସ୍ଥାରେ ମେସ ଦେଇ ecash କାମ କରିଚାଲେ।",
  "settings.conn.gateway": "ଇଣ୍ଟରନେଟ ଗେଟୱେ",
  "settings.conn.gateway_desc":
    "ପାଖର ଏକ ଅଫଲାଇନ ଫୋନକୁ ଆପଣଙ୍କ ସଂଯୋଗ ଦିଅନ୍ତୁ ଯାହାଫଳରେ ଏହା ତଥାପି ସ୍ଥାନ ଚ୍ୟାନେଲରେ ପହଞ୍ଚିପାରିବ",
  "settings.conn.gateway_on_title": "ଇଣ୍ଟରନେଟ ଗେଟୱେ ଚାଲୁ କରିବେ?",
  "settings.conn.gateway_on_body":
    "ନିଜର ସଂଯୋଗ ନଥିବା ପାଖର ଫୋନଗୁଡ଼ିକ ଆପଣଙ୍କ ସଂଯୋଗ ଦେଇ ସ୍ଥାନ-ଚ୍ୟାନେଲ ମେସେଜ ପଠାଇବେ ଓ ଗ୍ରହଣ କରିବେ। ଏହା ଆପଣଙ୍କ ମୋବାଇଲ ଡାଟା ଓ ବ୍ୟାଟେରୀ ବ୍ୟବହାର କରେ। ସେହି ମେସେଜଗୁଡ଼ିକ ସେମାନଙ୍କ ଲେଖକଙ୍କ ଦ୍ୱାରା ସ୍ୱାକ୍ଷରିତ ସାର୍ବଜନୀନ ପୋଷ୍ଟ, ତେଣୁ ଯାହା ଦେଇ ଯାଏ ତାହା ଆପଣ ପଢ଼ିପାରିବେ କିନ୍ତୁ ବଦଳାଇପାରିବେ ନାହିଁ।",
  "settings.conn.gateway_off_title": "ଇଣ୍ଟରନେଟ ଗେଟୱେ ବନ୍ଦ କରିବେ?",
  "settings.conn.gateway_off_body":
    "ପାଖର ଅଫଲାଇନ ଫୋନଗୁଡ଼ିକ ଆପଣଙ୍କ ସଂଯୋଗ ଦେଇ ସ୍ଥାନ ଚ୍ୟାନେଲରେ ପହଞ୍ଚିବା ବନ୍ଦ କରନ୍ତି। ଆପଣଙ୍କ ନିଜ ମେସେଜ ଉପରେ କୌଣସି ପ୍ରଭାବ ନାହିଁ।",
  "settings.conn.bridge": "ମେସ ସେତୁ",
  "settings.conn.bridge_desc":
    "ଏହି ଏଲାକାର ସାର୍ବଜନୀନ #bluetooth ଚାଟକୁ ଇଣ୍ଟରନେଟ ଦେଇ ପରିସର ବାହାରର ଅନ୍ୟ ଏକ ବ୍ଲୁଟୁଥ ଦଳ ସହ ଯୋଡ଼ନ୍ତୁ",
  "settings.conn.bridge_on_title": "ମେସ ସେତୁ ଚାଲୁ କରିବେ?",
  "settings.conn.bridge_on_body":
    "ଆପଣଙ୍କ ସାର୍ବଜନୀନ #bluetooth ମେସେଜ ଇଣ୍ଟରନେଟ ଦେଇ ଆପଣଙ୍କ ସାହିରେ ପ୍ରକାଶିତ ହେବ, ଯାହାଫଳରେ ବ୍ଲୁଟୁଥ ପରିସର ବାହାରର ଲୋକ ସେଗୁଡ଼ିକ ପଢ଼ିପାରିବେ। ଆପଣଙ୍କ ଫୋନ ମଧ୍ୟ ପାଖର ଫୋନଗୁଡ଼ିକର ସେତୁ ଦେଇ ଆସିଥିବା ମେସେଜ ଆପଣଙ୍କ ଡାଟାରେ ବହନ କରେ। ଗୋପନ ମେସେଜ କେବେ ବି ସେତୁ ଦେଇ ଯାଏ ନାହିଁ, ଏବଂ “କେବଳ ପାଖରେ” ଯେକୌଣସି ଗୋଟିଏ ମେସେଜକୁ ସ୍ଥାନୀୟ ରଖେ।",
  "settings.conn.bridge_off_title": "ମେସ ସେତୁ ବନ୍ଦ କରିବେ?",
  "settings.conn.bridge_off_body":
    "ଆପଣଙ୍କ ସାର୍ବଜନୀନ #bluetooth ମେସେଜ ପୁଣି ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ରହେ, ଏବଂ ଆପଣଙ୍କ ଫୋନ ଅନ୍ୟମାନଙ୍କ ପାଇଁ ସେତୁ ଦେଇ ଆସିଥିବା ମେସେଜ ବହନ କରିବା ବନ୍ଦ କରେ।",
  "settings.conn.bridge_needs_location": "ମେସ ସେତୁ ପାଇଁ ଲୋକେସନ ଦରକାର",
  "settings.conn.bridge_needs_location_desc":
    "ଏହା ଏକ ଲୋକେସନ ଫିକ୍ସରୁ ଆପଣଙ୍କ ସାହି ଜାଣେ। ସେତୁ ଆରମ୍ଭ କରିବାକୁ ଲୋକେସନ ଅନୁମତି ଦିଅନ୍ତୁ।",
  "settings.conn.grant_location": "ଲୋକେସନ ଅନୁମତି ଦିଅନ୍ତୁ",
  "settings.conn.grant_short": "ଅନୁମତି ଦିଅନ୍ତୁ",
  "settings.conn.internet_off": "ଇଣ୍ଟରନେଟ ବନ୍ଦ ଅଛି",
  "settings.conn.internet_off_desc":
    "Tor, ସେତୁ ଓ ଗେଟୱେ ସବୁ ଇଣ୍ଟରନେଟ ବ୍ୟବହାର କରନ୍ତି। ସେଗୁଡ଼ିକ ବ୍ୟବହାର କରିବାକୁ “ନେଟୱାର୍କ” ତଳେ “ଇଣ୍ଟରନେଟ ବିକଳ୍ପ” ଚାଲୁ କରନ୍ତୁ।",
  "settings.conn.turn_on": "ଚାଲୁ କରନ୍ତୁ",
  "settings.conn.turn_off": "ବନ୍ଦ କରନ୍ତୁ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "ମେସ ଟ୍ରାଫିକ",
  "settings.storage.storage_usage": "ଷ୍ଟୋରେଜ ବ୍ୟବହାର",
  "settings.storage.storage_usage_desc": "ମେସେଜ, ecash ଓ କ୍ୟାଶେ ହୋଇଥିବା ଆଟାଚମେଣ୍ଟ",
  "settings.storage.session_usage":
    "ଏହି ସେସନ · {sent} ପଠାଗଲା, {received} ଗ୍ରହଣ ହେଲା",
  "settings.storage.cache": "କ୍ୟାଶେ",
  "settings.storage.cache_desc": "{size} ଆଟାଚମେଣ୍ଟ",
  "settings.storage.clear_cache": "ଆଟାଚମେଣ୍ଟ କ୍ୟାଶେ ଖାଲି କରନ୍ତୁ",
  "settings.storage.clear": "ଖାଲି କରନ୍ତୁ",
  "settings.storage.clear_title": "କ୍ୟାଶେ ହୋଇଥିବା ମିଡିଆ ଖାଲି କରିବେ?",
  "settings.storage.clear_body":
    "ପଠାଯାଇଥିବା ଓ ଗ୍ରହଣ ହୋଇଥିବା ସମସ୍ତ ଫଟୋ, ଭିଡିଓ, ଭଏସ ନୋଟ ଓ ଫାଇଲ ଏହି ଡିଭାଇସରୁ କାଢ଼ି ଦିଆଯାଏ। ସେଗୁଡ଼ିକ ପୁଣି ଡାଉନଲୋଡ କରିହେବ ନାହିଁ: ସେଗୁଡ଼ିକର ବବଲ ଏହା କହିବ, ଏବଂ ଆପଣ ପ୍ରେରକଙ୍କୁ ପୁଣି ପଠାଇବାକୁ କହିପାରିବେ। ମେସେଜ ଓ ୱାଲେଟ ଅପରିବର୍ତ୍ତିତ ରହେ।",
  "settings.storage.cleared": "କ୍ୟାଶେ ଖାଲି ହେଲା",
  "settings.storage.freed": "{size} ଖାଲି ହେଲା।",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ବ୍ଲୁଟୁଥ",
  "settings.permissions.bluetooth_desc":
    "ପାଖରେ ଥିବା ଡିଭାଇସ ଖୋଜେ ଏବଂ ସେଗୁଡ଼ିକ ମଧ୍ୟରେ ମେସେଜ ଆଗକୁ ପଠାଏ। ଏହା ବିନା ମେସ କାମ କରିପାରିବ ନାହିଁ।",
  "settings.permissions.location": "ଲୋକେସନ",
  "settings.permissions.location_desc":
    "ପାଖର ସ୍ଥାନ ଚ୍ୟାନେଲ ଖୋଲେ। ଏହା ବିନା ସେହି ଚ୍ୟାନେଲଗୁଡ଼ିକ ବନ୍ଦ ରହେ ଏବଂ ବ୍ଲୁଟୁଥ ମେସ ସାଧାରଣ ଭାବେ ଚାଲିଚାଲେ।",
  "settings.permissions.notifications": "ବିଜ୍ଞପ୍ତି",
  "settings.permissions.notifications_desc":
    "Airhop ଆପ ସ୍କ୍ରିନରେ ନଥିବା ବେଳେ ନୂଆ ମେସେଜ ପାଇଁ ଆଲର୍ଟ ପାଆନ୍ତୁ। ଏହା ବିନା, ଆପଣ Airhop ଆପ ଖୋଲିଲେ ହିଁ ସେଗୁଡ଼ିକ ଦେଖିବେ।",
  "settings.permissions.camera": "କ୍ୟାମେରା",
  "settings.permissions.camera_desc":
    "QR କୋଡ ସ୍କାନ କରନ୍ତୁ ଏବଂ ପଠାଇବାକୁ ଫଟୋ କିମ୍ବା ଭିଡିଓ ନିଅନ୍ତୁ। ଏହା ବିନା ମଧ୍ୟ ଆପଣ ଆପଣଙ୍କ ଲାଇବ୍ରେରୀରୁ ମିଡିଆ ସେୟାର କରିପାରିବେ।",
  "settings.permissions.photos": "ଫଟୋ",
  "settings.permissions.photos_desc":
    "ଆପଣଙ୍କ ଲାଇବ୍ରେରୀରୁ ଫଟୋ ପଠାନ୍ତୁ ଏବଂ ଗ୍ରହଣ କରିଥିବା ମିଡିଆ ସେଭ କରନ୍ତୁ। ଏହା ବିନା ମଧ୍ୟ ଆପଣ କ୍ୟାମେରାରେ ନୂଆ ଫଟୋ ନେଇ ପଠାଇପାରିବେ।",
  "settings.permissions.microphone": "ମାଇକ୍ରୋଫୋନ",
  "settings.permissions.microphone_desc":
    "ଭଏସ ନୋଟ ରେକର୍ଡ କରି ପଠାନ୍ତୁ କିମ୍ବା ଲାଇଭ ଭଏସ ବ୍ୟବହାର କରନ୍ତୁ। ଏହା ବିନା ଭଏସ ନୋଟ ଓ ଲାଇଭ ଭଏସ କାମ କରିବ ନାହିଁ।",
  "settings.permissions.allow": "ଏହି ଅନୁମତି ଦିଅନ୍ତୁ",
  "settings.permissions.open_settings": "ଏହି ଅନୁମତି ବଦଳାଇବାକୁ ସିଷ୍ଟମ ସେଟିଂସ ଖୋଲନ୍ତୁ",
  "settings.permissions.system": "ସିଷ୍ଟମ",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ବ୍ଲୁଟୁଥ ସଂଯୋଗ",
  "settings.diag.ble_links_desc": "ଏହି ଫୋନ ସିଧାସଳଖ ସଂଯୁକ୍ତ ଥିବା ଡିଭାଇସ",
  "settings.diag.lan": "ସ୍ଥାନୀୟ ନେଟୱାର୍କ",
  "settings.diag.lan_desc": "ଗୋଟିଏ ୱାଇ-ଫାଇ ନେଟୱାର୍କରେ ଥିବା ଫୋନ",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ରାଉଟର ବିନା ଫୋନରୁ ଫୋନ",
  "settings.diag.wifi_active": "ଚାଲୁଛି",
  "settings.diag.wifi_unsupported": "ଏହି ଡିଭାଇସରେ ସମର୍ଥିତ ନୁହେଁ",
  "settings.diag.wifi_permission": "ଏକ ଅନୁମତି ଦ୍ୱାରା ଅଟକା ଯାଇଛି",
  "settings.diag.wifi_unavailable": "ବର୍ତ୍ତମାନ ଉପଲବ୍ଧ ନାହିଁ",
  "settings.diag.wifi_unpaired": "କିଛି ପେୟାର ହୋଇନାହିଁ",
  "settings.diag.wifi_unknown": "ରେଡିଓ ପାଇଁ ଅପେକ୍ଷା",
  "settings.diag.relays": "Nostr ରିଲେ",
  "settings.diag.relays_desc": "ସ୍ଥାନ ଚ୍ୟାନେଲ ଓ ଇଣ୍ଟରନେଟ ପହଞ୍ଚ ପାଇଁ ବ୍ୟବହୃତ",
  "settings.diag.connected": "ସଂଯୁକ୍ତ",
  "settings.diag.disconnected": "ସଂଯୁକ୍ତ ନୁହେଁ",
  "settings.diag.peer_direct": "ସିଧା ସଂଯୋଗ",
  "settings.diag.peer_relayed": "ଅନ୍ୟ ଏକ ଡିଭାଇସ ଦେଇ ଶୁଣାଗଲା",
  "settings.diag.peer_relay_direct": "ରେଡିଓ ନୋଡ · ସିଧା ସଂଯୋଗ",
  "settings.diag.peer_relay_relayed": "ରେଡିଓ ନୋଡ · ଅନ୍ୟ ଏକ ଡିଭାଇସ ଦେଇ ଶୁଣାଗଲା",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "ସିଗନାଲ ମାପ ନାହିଁ",
  "settings.diag.no_peers": "ପରିସର ଭିତରେ କେହି ନାହାନ୍ତି",
  "settings.diag.gcs_size": "ଫିଲ୍ଟର ଆକାର",
  "settings.diag.gcs_size_desc": "ପ୍ରସାରିତ ହୋଇଥିବା ସବୁଠାରୁ ବଡ଼ ସିଙ୍କ ଫିଲ୍ଟର",
  "settings.diag.fpr": "ମିଥ୍ୟା ପଜିଟିଭ ହାର",
  "settings.diag.fpr_desc": "ଆମ ପାଖରେ ନଥିବା ପ୍ୟାକେଟ ଅଛି ବୋଲି ଫିଲ୍ଟର କେତେ ଥର ଦାବି କରେ",
  "settings.diag.footnote":
    "ଏଠାରେ କିଛି ବଦଳାଯାଇପାରିବ ନାହିଁ। Airhop ଆପ bitchat ସହ ସୁସଙ୍ଗତ ରହିବା ପାଇଁ ଏହି ମୂଲ୍ୟଗୁଡ଼ିକ ସ୍ଥିର।",
  "settings.diag.share": "ବୈଷୟିକ ସୂଚନା ସେୟାର କରନ୍ତୁ",
  "settings.diag.share_desc":
    "ବଗ ରିପୋର୍ଟ ପାଇଁ ସଂଯୋଗ ମାଧ୍ୟମ ଓ ସେଟିଂସ ବିବରଣୀ। ମେସେଜ, ନାମ ଓ କୀ ଏଥିରେ ନାହିଁ।",
  "settings.diag.share_fallback":
    "ସେୟାରିଂ ଖୋଲିହେଲା ନାହିଁ। ଏହା ବଦଳରେ ରିପୋର୍ଟ କପି ହେଲା।",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ଦୃଶ୍ୟରୂପ {value} କରନ୍ତୁ",
  "settings.theme.light": "ହାଲୁକା",
  "settings.theme.light_desc": "ସବୁବେଳେ ହାଲୁକା ରଙ୍ଗ ବ୍ୟବହାର କରନ୍ତୁ",
  "settings.theme.dark": "ଗାଢ଼",
  "settings.theme.dark_desc": "ସବୁବେଳେ ଗାଢ଼ ରଙ୍ଗ ବ୍ୟବହାର କରନ୍ତୁ",
  "settings.language.en": "ଇଂରାଜୀ",
  "settings.language.am": "ଆମହାରିକ",
  "settings.language.ar": "ଆରବିକ",
  "settings.language.as": "ଆସାମୀୟ",
  "settings.language.bn": "ବଙ୍ଗଳା",
  "settings.language.my": "ବର୍ମୀଜ",
  "settings.language.zh_hans": "ଚାଇନିଜ (ସରଳୀକୃତ)",
  "settings.language.zh_hant": "ଚାଇନିଜ (ପାରମ୍ପରିକ)",
  "settings.language.nl": "ଡଚ",
  "settings.language.fil": "ଫିଲିପିନୋ",
  "settings.language.fr": "ଫରାସୀ",
  "settings.language.ka": "ଜର୍ଜିଆନ",
  "settings.language.de": "ଜର୍ମାନ",
  "settings.language.el": "ଗ୍ରୀକ",
  "settings.language.gu": "ଗୁଜରାଟୀ",
  "settings.language.ht": "ହାଇତିଆନ କ୍ରିଓଲ",
  "settings.language.ha": "ହୌସା",
  "settings.language.hi": "ହିନ୍ଦୀ",
  "settings.language.id": "ଇଣ୍ଡୋନେସୀୟ",
  "settings.language.it": "ଇଟାଲୀୟ",
  "settings.language.ja": "ଜାପାନୀ",
  "settings.language.kn": "କନ୍ନଡ",
  "settings.language.km": "ଖମେର",
  "settings.language.ko": "କୋରିଆନ",
  "settings.language.ku": "କୁର୍ଦ୍ଦିଶ (କୁରମାଞ୍ଜି)",
  "settings.language.ckb": "କୁର୍ଦ୍ଦିଶ (ସୋରାନି)",
  "settings.language.lo": "ଲାଓ",
  "settings.language.mg": "ମାଲାଗାସୀ",
  "settings.language.ms": "ମାଲୟ",
  "settings.language.ml": "ମାଲାୟଲମ",
  "settings.language.mr": "ମରାଠୀ",
  "settings.language.ne": "ନେପାଳୀ",
  "settings.language.or": "ଓଡ଼ିଆ",
  "settings.language.om": "ଓରୋମୋ",
  "settings.language.ps": "ପାସ୍ତୋ",
  "settings.language.fa": "ପର୍ସିଆନ",
  "settings.language.pl": "ପୋଲିଶ",
  "settings.language.pt_br": "ପର୍ତ୍ତୁଗୀଜ (ବ୍ରାଜିଲ)",
  "settings.language.pt_pt": "ପର୍ତ୍ତୁଗୀଜ (ପର୍ତ୍ତୁଗାଲ)",
  "settings.language.pa": "ପଞ୍ଜାବୀ",
  "settings.language.ru": "ରୁଷିୟ",
  "settings.language.si": "ସିଂହଳ",
  "settings.language.so": "ସୋମାଲି",
  "settings.language.es": "ସ୍ପାନିସ",
  "settings.language.sw": "ସ୍ୱାହିଲି",
  "settings.language.sv": "ସ୍ୱେଡିସ",
  "settings.language.ta": "ତାମିଲ",
  "settings.language.te": "ତେଲୁଗୁ",
  "settings.language.th": "ଥାଇ",
  "settings.language.ti": "ଟାଇଗ୍ରିନିଆ",
  "settings.language.tr": "ତୁର୍କିସ",
  "settings.language.uk": "ୟୁକ୍ରେନିଆନ",
  "settings.language.ur": "ଉର୍ଦ୍ଦୁ",
  "settings.language.vi": "ଭିଏତନାମିଜ",
  "settings.language.pseudo": "ସ୍ୟୁଡୋଲୋକେଲ",
  "settings.language.soon": "ଶୀଘ୍ର ଆସୁଛି",
  "settings.language.soon_a11y": "{value}, ଶୀଘ୍ର ଆସୁଛି",
  "settings.language.set_a11y": "ଭାଷା {value} କରନ୍ତୁ",
  "settings.language.pending": "ପରବର୍ତ୍ତୀ ଥର ଖୋଲିଲେ",
  "settings.language.pending_a11y":
    "{value}, ପରବର୍ତ୍ତୀ ଥର Airhop ଆପ ଖୋଲିଲେ ଲାଗୁ ହେବ",
  "settings.language.phone": "ଫୋନର ଭାଷା",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ବର୍ତ୍ତମାନ ପୁଣି ଖୋଲନ୍ତୁ",
  "settings.language.rtl_title": "ଶେଷ କରିବାକୁ Airhop ଆପ ପୁଣି ଖୋଲନ୍ତୁ",
  "settings.language.rtl_body":
    "{value} ଭାଷାକୁ ବଦଳିଲେ ପଢ଼ିବା ଦିଗ ବଦଳେ, ଏବଂ Airhop ଆପ କେବଳ ଆରମ୍ଭ ହେବା ବେଳେ ଦିଗ ବଦଳାଇପାରେ। ବଦଳ ଶେଷ କରିବାକୁ ଏହାକୁ ବନ୍ଦ କରି ପୁଣି ଖୋଲନ୍ତୁ। କିଛି ହଜିବ ନାହିଁ, ଏବଂ ସେପର୍ଯ୍ୟନ୍ତ ଆପଣଙ୍କ ମେସ ସଂଯୁକ୍ତ ରହେ।",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ଅନଲାଇନ",
  "settings.status.online_desc": "ଖୋଜିବା ଯୋଗ୍ୟ, ପ୍ରସାରଣ ଓ ସ୍କାନ କରୁଛି",
  "settings.status.away": "ଅନୁପସ୍ଥିତ",
  "settings.status.away_desc": "ମେସ ବିରତ, ସ୍କାନ କିମ୍ବା ପ୍ରସାରଣ କରୁନାହିଁ",
  "settings.status.invisible": "ଅଦୃଶ୍ୟ",
  "settings.status.invisible_desc":
    "ବ୍ଲୁଟୁଥରେ ପ୍ରସାରିତ ହୁଏ ନାହିଁ, କିନ୍ତୁ ବ୍ଲୁଟୁଥ କିମ୍ବା ୱାଇ-ଫାଇରେ ଏହା ସହ ଯୋଡ଼ି ହୋଇଥିବା ଫୋନ ତଥାପି ଆପଣଙ୍କୁ ଦେଖନ୍ତି",
  "settings.status.title": "ସ୍ଥିତି",
  "settings.status.set_a11y": "ସ୍ଥିତି {value} କରନ୍ତୁ",
  "settings.status.edit": "ସ୍ଥିତି ଏଡିଟ କରନ୍ତୁ",
  "settings.status.desc": "ମେସରେ ଆପଣ କେତେ ଦୃଶ୍ୟମାନ ରହିବେ ବାଛନ୍ତୁ।",
  "settings.transfer.identity": "ପରିଚୟ ଓ କୀ",
  "settings.transfer.identity_desc": "ଆପଣଙ୍କ ପିଅର ID, ୟୁଜରନେମ ଓ ଯୋଗାଯୋଗ",
  "settings.transfer.chats": "ଚାଟ ଓ ଇତିହାସ",
  "settings.transfer.chats_desc": "କଥାବାର୍ତ୍ତା, ଗ୍ରୁପ, ଏବଂ ଆପଣ ଯୋଗ ଦେଇଥିବା ଚ୍ୟାନେଲ",
  "settings.transfer.chats_without": "ଆପଣଙ୍କ ରୁମ ଓ ଗ୍ରୁପ, ସେଗୁଡ଼ିକର ମେସେଜ ବିନା",
  "settings.transfer.wallet": "ୱାଲେଟ ବାଲାନ୍ସ",
  "settings.transfer.wallet_desc": "Ecash ଓ କାରବାର ଇତିହାସ",
  "settings.transfer.title": "ନୂଆ ଫୋନକୁ ସ୍ଥାନାନ୍ତର",
  "settings.transfer.desc": "ଆପଣଙ୍କ ପରିଚୟ, ଚାଟ ଓ ୱାଲେଟ ଅନ୍ୟ ଏକ ଡିଭାଇସକୁ ନିଅନ୍ତୁ",
  "settings.transfer.intro":
    "ନୂଆ ଫୋନରେ Airhop ଆପ ଖୋଲନ୍ତୁ ଏବଂ “ଅନ୍ୟ ଫୋନରୁ ସ୍ଥାନାନ୍ତର କରନ୍ତୁ” ବାଛନ୍ତୁ। ଉଭୟ ଫୋନକୁ ସମାନ ୱାଇ-ଫାଇ କିମ୍ବା ଏକ ହଟସ୍ପଟ ଦରକାର, ଇଣ୍ଟରନେଟ ନୁହେଁ।",
  "settings.transfer.erase_note":
    "ନୂଆ ଫୋନ ସବୁକିଛି ପାଇଗଲେ, ଏହି ଫୋନ ଲିଭାଯାଏ। ଫଟୋ ଓ ଫାଇଲ ସ୍ଥାନାନ୍ତର ହୁଏ ନାହିଁ।",
  "settings.transfer.auth_prompt":
    "ଆପଣଙ୍କ ପରିଚୟ ସ୍ଥାନାନ୍ତର କରିବାକୁ ଏହା ଆପଣ ବୋଲି ନିଶ୍ଚିତ କରନ୍ତୁ",
  "settings.transfer.scan_title": "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଥିବା କୋଡ ସ୍କାନ କରନ୍ତୁ",
  "settings.transfer.aim": "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଥିବା କୋଡ ଆଡ଼କୁ କ୍ୟାମେରା ଧରନ୍ତୁ",
  "settings.transfer.wrong_code":
    "ତାହା ଏକ ଯୋଗାଯୋଗ କୋଡ। ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଥିବା କୋଡ ସ୍କାନ କରନ୍ତୁ।",
  "settings.transfer.camera_off_body":
    "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଥିବା କୋଡ ସ୍କାନ କରିବାକୁ ସେଟିଂସରେ କ୍ୟାମେରା ଆକ୍ସେସ ଅନୁମତି ଦିଅନ୍ତୁ।",
  "settings.transfer.confirm_title": "ଏହି ଫୋନକୁ ସ୍ଥାନାନ୍ତର କରିବେ?",
  "settings.transfer.verify_body":
    "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଏହି ସମାନ ଶବ୍ଦ ଦେଖାଯିବା ଉଚିତ। ଏଠାରେ ଥିବା ସବୁକିଛି ସେଠାକୁ ଯାଏ, ତା ପରେ ଏହି ଫୋନ ଲିଭାଯାଏ।",
  "settings.transfer.confirm_cta": "ସ୍ଥାନାନ୍ତର କରନ୍ତୁ",
  "settings.transfer.waiting_confirm": "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ନିଶ୍ଚିତ କରନ୍ତୁ",
  "settings.transfer.connecting": "ଆପଣଙ୍କ ନୂଆ ଫୋନ ସହ ସଂଯୋଗ ହେଉଛି",
  "settings.transfer.connecting_hint":
    "ଯଦି ଏହି ଫୋନ ଆପଣଙ୍କ ସ୍ଥାନୀୟ ନେଟୱାର୍କରେ ଡିଭାଇସ ଖୋଜିବାକୁ ପଚାରେ, ଅନୁମତି ଦିଅନ୍ତୁ।",
  "settings.transfer.sending": "ସ୍ଥାନାନ୍ତର ହେଉଛି {percent}%",
  "settings.transfer.keep_open": "ଏହା ଶେଷ ନହେବା ପର୍ଯ୍ୟନ୍ତ ଉଭୟ ଫୋନ ଖୋଲା ରଖନ୍ତୁ।",
  "settings.transfer.finishing": "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଶେଷ ହେଉଛି",
  "settings.transfer.erasing": "ଏହି ଫୋନ ଲିଭାଯାଉଛି",
  "settings.transfer.done_title": "ସ୍ଥାନାନ୍ତର ହେଲା",
  "settings.transfer.done_body":
    "ଆପଣଙ୍କ ପରିଚୟ ବର୍ତ୍ତମାନ ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଅଛି, ଏବଂ ଏହି ଫୋନ ଲିଭାଯାଇଛି।",
  "settings.transfer.failed_title": "ସ୍ଥାନାନ୍ତର ଶେଷ ହେଲା ନାହିଁ",
  "settings.transfer.failed_unreachable":
    "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ପହଞ୍ଚିହେଲା ନାହିଁ। ଉଭୟ ଫୋନକୁ ସମାନ ୱାଇ-ଫାଇରେ ରଖନ୍ତୁ, କିମ୍ବା ଗୋଟିଏରେ ହଟସ୍ପଟ ଚାଲୁ କରି ଅନ୍ୟଟିରୁ ସେଥିରେ ଯୋଗ ଦିଅନ୍ତୁ।",
  "settings.transfer.failed_permission":
    "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ପହଞ୍ଚିବାକୁ Airhop ଆପ ପାଇଁ ସ୍ଥାନୀୟ ନେଟୱାର୍କ ଆକ୍ସେସ ଦରକାର। ସେଟିଂସରେ ଅନୁମତି ଦିଅନ୍ତୁ, ତା ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.transfer.failed_wrong_phone":
    "ଯେଉଁ ଫୋନ ଉତ୍ତର ଦେଲା, ତାହା ଆପଣ କୋଡ ସ୍କାନ କରିଥିବା ଫୋନ ନୁହେଁ।",
  "settings.transfer.failed_incompatible":
    "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ Airhop ଆପର ପୁରୁଣା ସଂସ୍କରଣ ଚାଲୁଛି। ଏହାକୁ ଅପଡେଟ କରନ୍ତୁ, ତା ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.transfer.failed_canceled": "ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ସ୍ଥାନାନ୍ତର ବାତିଲ କରାଗଲା।",
  "settings.transfer.failed_storage": "ଆପଣଙ୍କ ନୂଆ ଫୋନ ସବୁକିଛି ସେଭ କରିପାରିଲା ନାହିଁ।",
  "settings.transfer.failed_interrupted": "ସବୁକିଛି ପଠାଯିବା ପୂର୍ବରୁ ସଂଯୋଗ ବିଚ୍ଛିନ୍ନ ହେଲା।",
  "settings.transfer.unchanged":
    "କିଛି ସ୍ଥାନାନ୍ତର ହୋଇନାହିଁ, ଏବଂ ଏହି ଫୋନ ପୂର୍ବ ପରି କାମ କରେ।",
  "settings.transfer.unconfirmed_title": "ସ୍ଥାନାନ୍ତର ଶେଷ ହେଲା କି?",
  "settings.transfer.unconfirmed_body":
    "ଆପଣଙ୍କ ନୂଆ ଫୋନ ନିଶ୍ଚିତ କରିବା ପୂର୍ବରୁ ଏହି ଫୋନ ସହ ସଂଯୋଗ ହଜିଗଲା। ଯଦି ଆପଣଙ୍କ ନୂଆ ଫୋନରେ ଆପଣଙ୍କ ନାମ ଦେଖାଯାଉଛି, ଏହି ଫୋନ ଲିଭାନ୍ତୁ। ଯଦି ନୁହେଁ, ଏହି ଫୋନ ବ୍ୟବହାର କରିଚାଲନ୍ତୁ ଏବଂ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.transfer.erase_cta": "ଏହି ଫୋନ ଲିଭାନ୍ତୁ",
  "settings.transfer.keep_cta": "ଏହି ଫୋନ ବ୍ୟବହାର କରିଚାଲନ୍ତୁ",
  "settings.qr.permission_label": "ଫଟୋ ଆକ୍ସେସ",
  "settings.qr.permission_purpose": "ଆପଣଙ୍କ QR କୋଡ ସେଭ କରିବା",
  "settings.qr.saved": "ସେଭ ହେଲା",
  "settings.qr.saved_body": "QR କୋଡ ଆପଣଙ୍କ ଫଟୋ ଲାଇବ୍ରେରୀରେ ସେଭ ହେଲା।",
  "settings.qr.save_failed": "ସେଭ କରିହେଲା ନାହିଁ",
  "settings.qr.save_failed_body": "QR କୋଡ ସେଭ କରିହେଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  "settings.qr.share_message": "Airhop ଆପରେ ମୋତେ ଯୋଗ କରନ୍ତୁ",
  "settings.qr.share_body":
    "Airhop ଆପରେ ମୋତେ ଯୋଗ କରନ୍ତୁ — ଅଫଲାଇନ-ପ୍ରଥମ, ଗୋପନ ମେସ ମେସେଜିଂ।",
  "settings.qr.show_short": "QR ଦେଖାନ୍ତୁ",
  "settings.qr.title": "ଆପଣଙ୍କ QR କୋଡ",
  "settings.qr.note":
    "ଏଥିରେ ଆପଣଙ୍କ ପବ୍ଲିକ କୀ ଅଛି, ଯାହା ଅନ୍ୟମାନଙ୍କୁ ଯେକୌଣସି ସ୍ଥାନରୁ ଆପଣଙ୍କୁ ମେସେଜ କରିବାକୁ ଦିଏ। ଏହାକୁ କେବଳ ଆପଣ ବିଶ୍ୱାସ କରୁଥିବା ଲୋକଙ୍କ ସହ ସେୟାର କରନ୍ତୁ। ଆପଣ ଆପଣଙ୍କ ପରିଚୟ ନଲିଭାଇବା ପର୍ଯ୍ୟନ୍ତ ଏହା ବଦଳିବ ନାହିଁ।",
  "settings.qr.code_label": "ଯୋଗାଯୋଗ କୋଡ",
  "settings.qr.copy_code": "ଯୋଗାଯୋଗ କୋଡ କପି କରନ୍ତୁ",
  "settings.qr.share": "QR କୋଡ ସେୟାର କରନ୍ତୁ",
  "settings.qr.share_short": "QR ସେୟାର କରନ୍ତୁ",
  "settings.qr.download": "QR କୋଡ ଡାଉନଲୋଡ କରନ୍ତୁ",
  "settings.qr.download_short": "QR ଡାଉନଲୋଡ",
  "settings.qr.show": "QR କୋଡ ଦେଖାନ୍ତୁ",
  "settings.wipe.trigger": "ଜରୁରୀ ଲିଭାଇବା ଆରମ୍ଭ କରନ୍ତୁ",
  "settings.wipe.trigger_desc": "ନିଶ୍ଚିତ ନକରି ତୁରନ୍ତ ଲିଭାଇବାକୁ ତିନି ଥର ଟ୍ୟାପ କରନ୍ତୁ",
  "settings.wipe.title": "ଜରୁରୀ ଲିଭାଇବା",
  "settings.wipe.now": "ଏବେ ଲିଭାନ୍ତୁ",
  "settings.wipe.desc": "ସମସ୍ତ କୀ, ମେସେଜ ଓ ecash ତୁରନ୍ତ ନଷ୍ଟ କରନ୍ତୁ",
  "settings.wipe.body":
    "ଏହା ଆପଣଙ୍କ ସମସ୍ତ କୀ, ମେସେଜ ଓ ecash ତୁରନ୍ତ ନଷ୍ଟ କରିଦେବ। ଏହାକୁ ଆଉ ଫେରାଇ ହେବ ନାହିଁ। ଆପଣ ଗ୍ୟାଲେରୀରେ ସେଭ କରିଥିବା ଫଟୋ ସେଠାରେ ରହେ।",
  "settings.wipe.in_progress": "ଲିଭାଯାଉଛି",
  "settings.wipe.in_progress_body":
    "ଆପଣଙ୍କ କୀ, ମେସେଜ ଓ ଫାଇଲ ନଷ୍ଟ କରାଯାଉଛି। ଏଥିରେ କିଛି ସେକେଣ୍ଡ ଲାଗେ, ଏବଂ ଆପ ବନ୍ଦ ହେଲେ ମଧ୍ୟ ଏହା ନିଜେ ଶେଷ ହୁଏ।",
  "settings.wipe.keys_failed": "କୀ ନଷ୍ଟ କରିହେଲା ନାହିଁ",
  "settings.wipe.keys_failed_body":
    "ଆପଣଙ୍କ ମେସେଜ, ଯୋଗାଯୋଗ ଓ ୱାଲେଟ ଚାଲିଗଲାଣି, କିନ୍ତୁ ଡିଭାଇସ ଆପଣଙ୍କ କୀ ଛାଡ଼ିବାକୁ ମନା କଲା। ଡିଭାଇସ ଅନଲକ କରନ୍ତୁ, ତା ପରେ ଲିଭାଇବା ଶେଷ କରିବାକୁ Airhop ଆପ ପୁଣି ଖୋଲନ୍ତୁ।",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "ଆମ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ",
  "settings.help.contact_a11y": "ଇମେଲ କରନ୍ତୁ: {address}",
  "settings.help.bug": "ବଗ ରିପୋର୍ଟ କରନ୍ତୁ",
  "settings.help.bug_desc": "GitHub ସାଇଟରେ ଏକ ଇସ୍ୟୁ ଖୋଲନ୍ତୁ",
  "settings.help.bug_a11y": "GitHub ସାଇଟରେ ବଗ ରିପୋର୍ଟ କରନ୍ତୁ",
  "settings.help.faq": "ବାରମ୍ବାର ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ",
  "settings.help.faq_desc": "ସାଧାରଣ ପ୍ରଶ୍ନର ଉତ୍ତର",
  "settings.help.faq_a11y": "FAQ ଖୋଲନ୍ତୁ",
  "settings.help.terms_desc": "Airhop ଆପକୁ କିପରି ବ୍ୟବହାର କରାଯାଇପାରିବ",
  "settings.help.terms_a11y": "ସେବା ସର୍ତ୍ତାବଳୀ ଖୋଲନ୍ତୁ",
  "settings.help.privacy_desc": "ଆମେ କଣ ସଂଗ୍ରହ କରୁନାହୁଁ",
  "settings.help.privacy_a11y": "ଗୋପନୀୟତା ନୀତି ଖୋଲନ୍ତୁ",

  // ---- Settings: support ----
  "settings.support.card": "କାର୍ଡ କିମ୍ବା UPI",
  "settings.support.card_desc": "ନେଟବ୍ୟାଙ୍କିଂ ଓ ୱାଲେଟ, ସାରା ବିଶ୍ୱରେ",
  "settings.support.card_a11y":
    "କାର୍ଡ, UPI, ନେଟବ୍ୟାଙ୍କିଂ କିମ୍ବା ୱାଲେଟ ଦ୍ୱାରା ସମର୍ଥନ କରନ୍ତୁ",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ମାସିକ କିମ୍ବା ଥରେ, କୌଣସି ପ୍ଲାଟଫର୍ମ ଶୁଳ୍କ ନାହିଁ",
  "settings.support.sponsors_a11y": "GitHub Sponsors ଦ୍ୱାରା ସମର୍ଥନ କରନ୍ତୁ",
  "settings.support.note":
    "ମୁଁ ମୋର ଖାଲି ସମୟରେ Airhop ଆପ ତିଆରି କରେ। କୌଣସି ନିବେଶକ ନାହାନ୍ତି ଏବଂ କୌଣସି ବିଜ୍ଞାପନ ନାହିଁ। ଯଦି ଏହା ଆପଣଙ୍କ ପାଇଁ ଉପଯୋଗୀ, ଏକ ଅବଦାନ ବିକାଶ ଜାରି ରଖିବାରେ ବହୁତ ସାହାଯ୍ୟ କରେ। ଯେକୌଣସି ଅବସ୍ଥାରେ ପ୍ରତ୍ୟେକ ସୁବିଧା ମାଗଣା ରହେ।",

  // ---- Settings: about and version ----
  "settings.about.version": "ସଂସ୍କରଣ",
  "settings.about.version_desc": "ବର୍ତ୍ତମାନର ରିଲିଜ",
  "settings.about.version_a11y": "ସଂସ୍କରଣ ଦେଖନ୍ତୁ ଓ ଅପଡେଟ ଯାଞ୍ଚ କରନ୍ତୁ",
  "settings.about.release_notes": "ରିଲିଜ ନୋଟ",
  "settings.about.release_notes_desc": "ସର୍ବଶେଷ ରିଲିଜରେ ନୂଆ କଣ ଅଛି",
  "settings.about.release_notes_a11y": "GitHub ସାଇଟରେ ସର୍ବଶେଷ ରିଲିଜ ନୋଟ ଖୋଲନ୍ତୁ",
  "settings.about.source": "ସୋର୍ସ କୋଡ",
  "settings.about.source_a11y": "GitHub ସାଇଟରେ ସୋର୍ସ କୋଡ ଖୋଲନ୍ତୁ",
  "settings.about.licenses": "ଓପନ ସୋର୍ସ ଲାଇସେନ୍ସ",
  "settings.about.open_repo": "{name} ରିପୋଜିଟୋରୀ ଖୋଲନ୍ତୁ",
  "settings.about.licenses_desc": "ତୃତୀୟ ପକ୍ଷ ଓପନ ସୋର୍ସ ପ୍ୟାକେଜ",
  "settings.about.licenses_a11y": "ତୃତୀୟ ପକ୍ଷ ଲାଇସେନ୍ସ ଦେଖନ୍ତୁ",
  "settings.version.codename": "କୋଡନେମ",
  "settings.version.check": "ଅପଡେଟ ଯାଞ୍ଚ କରନ୍ତୁ",
  "settings.version.credit": "{author} ଦ୍ୱାରା {heart} ସହ ତିଆରି",
  "settings.version.heart_a11y": "ଭଲପାଇବା",
  "settings.version.number": "ସଂସ୍କରଣ {version}",
  "settings.version.released_under": "{license} ଅଧୀନରେ ପ୍ରକାଶିତ",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size}, ଯାହା {cap} ସୀମାଠାରୁ ଅଧିକ।",
  "transfer.failed.malformed":
    "ଏକ ଆଟାଚମେଣ୍ଟ ନଷ୍ଟ ଅବସ୍ଥାରେ ଆସିଲା ଏବଂ ଖୋଲିହେଲା ନାହିଁ। ସେମାନଙ୍କୁ ପୁଣି ପଠାଇବାକୁ କୁହନ୍ତୁ।",
  "transfer.failed.unsupported_type":
    "ଏକ ଆଟାଚମେଣ୍ଟ ଏପରି ଫର୍ମାଟରେ ଆସିଲା ଯାହା ଏହି ଆପ ଖୋଲିପାରିବ ନାହିଁ।",
  "transfer.failed.type_mismatch":
    "ଏକ ଆଟାଚମେଣ୍ଟ ପ୍ରତ୍ୟାଖ୍ୟାନ ହେଲା: ଏହାର ବିଷୟବସ୍ତୁ ଏହା ଦାବି କରିଥିବା ଫାଇଲ ପ୍ରକାର ସହ ମେଳ ଖାଉନାହିଁ।",
  "transfer.failed.storage":
    "ଏକ ଆଟାଚମେଣ୍ଟ ଆସିଲା କିନ୍ତୁ ସେଭ କରିହେଲା ନାହିଁ। ଆପଣଙ୍କ ଖାଲି ଜାଗା ଯାଞ୍ଚ କରନ୍ତୁ।",
  "transfer.badge.waiting": "ଅପେକ୍ଷାରେ · {name}",
  "transfer.badge.sending": "ପଠାଯାଉଛି: {name}",
  "transfer.badge.receiving": "ଗ୍ରହଣ ହେଉଛି: {name}",
  "transfer.kind.photo": "ଫଟୋ",
  "transfer.kind.video": "ଭିଡିଓ",
  "transfer.kind.voice": "ଭଏସ ନୋଟ",
  "transfer.this.photo": "ଏହି ଫଟୋ",
  "transfer.this.video": "ଏହି ଭିଡିଓ",
  "transfer.this.voice": "ଏହି ଭଏସ ନୋଟ",
  "transfer.this.file": "ଏହି ଫାଇଲ",
  "transfer.kind.document": "ଡକ୍ୟୁମେଣ୍ଟ",
  "transfer.kind.voice_preview": "ଭଏସ ନୋଟ",
  "transfer.kind.photo_preview": "ଫଟୋ",
  "transfer.kind.video_preview": "ଭିଡିଓ",
  "transfer.kind.document_preview": "ଡକ୍ୟୁମେଣ୍ଟ",

  // ---- System notifications ----
  "notif.channel.messages": "ମେସେଜ",
  "notif.channel.nearby": "ପାଖରେ ଥିବା ଲୋକ",
  "notif.channel.nearby_desc":
    "ମେସ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ ଲୋକ ପାଇଲେ କେବେ କେବେ ଏକ ସୂଚନା।",
  "notif.channel.ring": "ଘଣ୍ଟି",
  "notif.channel.ring_desc": "ଆପଣ ଘଣ୍ଟି ବଜାଇବାକୁ ଅନୁମତି ଦେଇଥିବା ଯୋଗାଯୋଗଙ୍କ ଠାରୁ ଆଲର୍ଟ।",
  "notif.nearby.body": "ବର୍ତ୍ତମାନ ବ୍ଲୁଟୁଥ ପରିସର ଭିତରେ। ମେସ ଖୋଲିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ।",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ଜଣେ",
  "notif.notice_urgent": "ଜରୁରୀ ନୋଟିସ · {content}",
  "notif.notice": "ନୋଟିସ · {content}",
  "notif.incoming_file": "ଆସୁଥିବା ଫାଇଲ",
  "notif.preview.photo": "📷 ଫଟୋ",
  "notif.preview.voice": "🎤 ଭଏସ ନୋଟ",
  "notif.preview.video": "🎥 ଭିଡିଓ",
  "notif.preview.document": "📄 ଡକ୍ୟୁମେଣ୍ଟ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "ନୂଆ ମେସେଜ",
  "notif.hidden.channel": "ନୂଆ ଗତିବିଧି",
  "notif.hidden.mention": "ଆପଣଙ୍କୁ ଉଲ୍ଲେଖ କରାଯାଇଛି",
  "notif.mention.title": "{sender} ଆପଣଙ୍କୁ ଉଲ୍ଲେଖ କଲେ",
  "notif.ring.hidden": "ଘଣ୍ଟି",
  "notif.ring.title": "{sender} ଘଣ୍ଟି ବଜାଉଛନ୍ତି",
  "notif.ring.body": "ଆପଣଙ୍କ ମେସେଜ ଦେଖନ୍ତୁ",
  "notif.action.reply": "ଉତ୍ତର ଦିଅନ୍ତୁ",
  "notif.action.send": "ପଠାନ୍ତୁ",
  "notif.action.mark_read": "ପଢ଼ାଯାଇଛି ବୋଲି ଚିହ୍ନିତ କରନ୍ତୁ",
  "notif.reply.failed_title": "ପଠାଯାଇନାହିଁ",
  "notif.reply.failed_body":
    "{chat} ପାଇଁ ଆପଣଙ୍କ ଉତ୍ତର ପଠାଯାଇନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରିବାକୁ ଚାଟ ଖୋଲନ୍ତୁ।",
  "notif.reply.held_title": "ପଠାଇବାକୁ ଅପେକ୍ଷାରେ",
  "notif.reply.held_body": "Airhop ଆପ ଚାଲିବା ମାତ୍ରେ {chat} ପାଇଁ ଆପଣଙ୍କ ଉତ୍ତର ପଠାଯିବ।",
  "notif.reply.cut_title": "ଆଂଶିକ ପଠାଗଲା",
  "notif.reply.cut_body":
    "{chat} ପାଇଁ ଆପଣଙ୍କ ଉତ୍ତର ବହୁତ ଲମ୍ବା ଥିଲା, ତେଣୁ ଏହାର ଶେଷ ଭାଗ ପଠାଯାଇନାହିଁ।",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} ମିନିଟ ଆଗରୁ",
    other: "{count} ମିନିଟ ଆଗରୁ",
  },
  "format.hours_ago": {
    one: "{count} ଘଣ୍ଟା ଆଗରୁ",
    other: "{count} ଘଣ୍ଟା ଆଗରୁ",
  },
  "format.days_ago": {
    one: "{count} ଦିନ ଆଗରୁ",
    other: "{count} ଦିନ ଆଗରୁ",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count}ଟି ପଢ଼ାଯାଇନଥିବା",
    other: "{label}, {count}ଟି ପଢ଼ାଯାଇନଥିବା",
  },
  "a11y.new_count": {
    one: "{label}, {count}ଟି ନୂଆ",
    other: "{label}, {count}ଟି ନୂଆ",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "ଆଉ {count}ଟି ଦେଖାନ୍ତୁ",
    other: "ଆଉ {count}ଟି ଦେଖାନ୍ତୁ",
  },
  "chat.channels.show_more_a11y": {
    one: "ଆଉ {count}ଟି ଡିଫଲ୍ଟ ଚ୍ୟାନେଲ ଦେଖାନ୍ତୁ",
    other: "ଆଉ {count}ଟି ଡିଫଲ୍ଟ ଚ୍ୟାନେଲ ଦେଖାନ୍ତୁ",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count}ଟି ପଢ଼ାଯାଇନଥିବା",
    other: "{count}ଟି ପଢ଼ାଯାଇନଥିବା",
  },
  "chat.presence.active": {
    one: "{count} ଜଣ ସକ୍ରିୟ",
    other: "{count} ଜଣ ସକ୍ରିୟ",
  },
  "chat.presence.nearby": {
    one: "{count} ଜଣ ପାଖରେ",
    other: "{count} ଜଣ ପାଖରେ",
  },
  "chat.presence.members": {
    one: "{count} ଜଣ ସଦସ୍ୟ",
    other: "{count} ଜଣ ସଦସ୍ୟ",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "ଗୋପନ ଗ୍ରୁପ  ·  {count} ଜଣ ସଦସ୍ୟ",
    other: "ଗୋପନ ଗ୍ରୁପ  ·  {count} ଜଣ ସଦସ୍ୟ",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ବାକି",
    other: "{count} ବାକି",
  },
  "chat.thread.queued_more": {
    one: "ଆଉ {count}ଟି ପଠାଇବାକୁ ଅପେକ୍ଷାରେ",
    other: "ଆଉ {count}ଟି ପଠାଇବାକୁ ଅପେକ୍ଷାରେ",
  },
  "chat.thread.across_bridge": {
    one: "ସେତୁ ପାରିରେ {count} ଜଣ",
    other: "ସେତୁ ପାରିରେ {count} ଜଣ",
  },
  "chat.thread.go_back_unread": {
    one: "ପଛକୁ ଯାଆନ୍ତୁ, {count}ଟି ପଢ଼ାଯାଇନଥିବା",
    other: "ପଛକୁ ଯାଆନ୍ତୁ, {count}ଟି ପଢ଼ାଯାଇନଥିବା",
  },
  "chat.thread.notices_new": {
    one: "ଏହି ଚ୍ୟାନେଲର ନୋଟିସ, {count}ଟି ନୂଆ",
    other: "ଏହି ଚ୍ୟାନେଲର ନୋଟିସ, {count}ଟି ନୂଆ",
  },
  "chat.thread.jump_latest_new": {
    one: "ସର୍ବଶେଷ ମେସେଜକୁ ଯାଆନ୍ତୁ, {count}ଟି ନୂଆ",
    other: "ସର୍ବଶେଷ ମେସେଜକୁ ଯାଆନ୍ତୁ, {count}ଟି ନୂଆ",
  },
  "chat.board.urgent_many": {
    one: "{count}ଟି ନୂଆ ଜରୁରୀ ନୋଟିସ · ନୋଟିସ ଖୋଲନ୍ତୁ",
    other: "{count}ଟି ନୂଆ ଜରୁରୀ ନୋଟିସ · ନୋଟିସ ଖୋଲନ୍ତୁ",
  },
  "chat.select.count": {
    one: "{count}ଟି ବଛାଗଲା",
    other: "{count}ଟି ବଛାଗଲା",
  },
  "chat.select.forward": {
    one: "{count}ଟି ମେସେଜ ଫରୱାର୍ଡ କରନ୍ତୁ",
    other: "{count}ଟି ମେସେଜ ଫରୱାର୍ଡ କରନ୍ତୁ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{count} ଜଣ ସଦସ୍ୟଙ୍କ ମଧ୍ୟରୁ {reachable} ଜଣଙ୍କ ପାଖରେ ପହଞ୍ଚିହେବ",
    other: "{count} ଜଣ ସଦସ୍ୟଙ୍କ ମଧ୍ୟରୁ {reachable} ଜଣଙ୍କ ପାଖରେ ପହଞ୍ଚିହେବ",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} ଜଣ କହୁଛନ୍ତି",
    other: "{count} ଜଣ କହୁଛନ୍ତି",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ଜଣଙ୍କୁ ଯୋଗ କରନ୍ତୁ",
    other: "{count} ଜଣଙ୍କୁ ଯୋଗ କରନ୍ତୁ",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} ଘଣ୍ଟାରେ ମିଳାଇଯିବ",
    other: "{count} ଘଣ୍ଟାରେ ମିଳାଇଯିବ",
  },
  "chat.notices.fades_in_days": {
    one: "{count} ଦିନରେ ମିଳାଇଯିବ",
    other: "{count} ଦିନରେ ମିଳାଇଯିବ",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "ଏହି ତାଲିକାରେ {count}ଟି ବିଜ୍ଞପ୍ତି ଅଛି। ଖାଲି କଲେ ଏହା କେବଳ ଏଠାରୁ କାଢ଼ି ଦିଆଯାଏ, ଏବଂ ମେସେଜଟି ଏହାର କଥାବାର୍ତ୍ତାରେ ପଢ଼ାଯାଇନଥିବା ରହେ। ସବୁ ପଢ଼ାଯାଇଛି ବୋଲି ଚିହ୍ନିତ କଲେ ଉଭୟ ଖାଲି ହୁଏ।",
    other:
      "ଏହି ତାଲିକାରେ {count}ଟି ବିଜ୍ଞପ୍ତି ଅଛି। ଖାଲି କଲେ ସେଗୁଡ଼ିକ କେବଳ ଏଠାରୁ କାଢ଼ି ଦିଆଯାଏ, ଏବଂ ମେସେଜଗୁଡ଼ିକ ସେମାନଙ୍କ କଥାବାର୍ତ୍ତାରେ ପଢ଼ାଯାଇନଥିବା ରହେ। ସବୁ ପଢ଼ାଯାଇଛି ବୋଲି ଚିହ୍ନିତ କଲେ ଉଭୟ ଖାଲି ହୁଏ।",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count}ଟି ବିଜ୍ଞପ୍ତି ଖାଲି କରନ୍ତୁ",
    other: "ସମସ୍ତ {count}ଟି ବିଜ୍ଞପ୍ତି ଖାଲି କରନ୍ତୁ",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "ଏକ ସାର୍ବଜନୀନ ରୁମ ଜଣେ ବ୍ୟକ୍ତିଙ୍କ ଠାରୁ ଲଗାତାର କେବଳ {count}ଟି ମେସେଜ ଦେଖାଏ, ତେଣୁ ବାକି ହଜିଯିବ। ଥରକେ କମ ଫରୱାର୍ଡ କରନ୍ତୁ।",
    other:
      "ଏକ ସାର୍ବଜନୀନ ରୁମ ଜଣେ ବ୍ୟକ୍ତିଙ୍କ ଠାରୁ ଲଗାତାର କେବଳ {count}ଟି ମେସେଜ ଦେଖାଏ, ତେଣୁ ବାକି ହଜିଯିବ। ଥରକେ କମ ଫରୱାର୍ଡ କରନ୍ତୁ।",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "ମେସ ସେତୁ ଚାଲୁ · ସେତୁ ପାରିରେ {count} ଜଣ",
    other: "ମେସ ସେତୁ ଚାଲୁ · ସେତୁ ପାରିରେ {count} ଜଣ",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "ପରିସର ଭିତରେ {count} ଜଣ",
    other: "ପରିସର ଭିତରେ {count} ଜଣ",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} ହପ ଦୂରରେ",
    other: "{count} ହପ ଦୂରରେ",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "ଶୁଳ୍କ ଶେଷ ଥର {count} ଦିନ ଆଗରୁ ଯାଞ୍ଚ ହୋଇଥିଲା। ଯଦି ଏହି ଟଙ୍କଶାଳ ସେହି ସମୟ ପରେ ଏହାର ଶୁଳ୍କ ବଢ଼ାଇଛି, ପଠାଇବାରେ ଟିକେ ଅଧିକ ଖର୍ଚ୍ଚ ହୋଇପାରେ।",
    other:
      "ଶୁଳ୍କ ଶେଷ ଥର {count} ଦିନ ଆଗରୁ ଯାଞ୍ଚ ହୋଇଥିଲା। ଯଦି ଏହି ଟଙ୍କଶାଳ ସେହି ସମୟ ପରେ ଏହାର ଶୁଳ୍କ ବଢ଼ାଇଛି, ପଠାଇବାରେ ଟିକେ ଅଧିକ ଖର୍ଚ୍ଚ ହୋଇପାରେ।",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ବାଲାନ୍ସ {count}ଟି ଟଙ୍କଶାଳରେ ବିଭକ୍ତ। ଏହାକୁ ଗୋଟିଏକୁ ନିଅନ୍ତୁ।",
    other: "ବାଲାନ୍ସ {count}ଟି ଟଙ୍କଶାଳରେ ବିଭକ୍ତ। ଏହାକୁ ଗୋଟିଏକୁ ନିଅନ୍ତୁ।",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count}ଟି ଅନିଶ୍ଚିତ",
    other: "{count}ଟି ଅନିଶ୍ଚିତ",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} ଟଙ୍କଶାଳରେ {count}ଟି ପେମେଣ୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ସମାଧାନ ହୋଇନାହିଁ। ଟଙ୍କଶାଳ କାଢ଼ି ଦେଲେ ଏହା ପରିତ୍ୟକ୍ତ ହେବ, ଏହା ଯାହା ବି ଫେରାଇ ଆଣିଥାନ୍ତା ସେଥି ସହ।",
    other:
      "{mint} ଟଙ୍କଶାଳରେ {count}ଟି ପେମେଣ୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ସମାଧାନ ହୋଇନାହିଁ। ଟଙ୍କଶାଳ କାଢ଼ି ଦେଲେ ସେଗୁଡ଼ିକ ପରିତ୍ୟକ୍ତ ହେବ, ସେଗୁଡ଼ିକ ଯାହା ବି ଫେରାଇ ଆଣିଥାନ୍ତା ସେଥି ସହ।",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count}ଟି ଟପ-ଅପ ପେମେଣ୍ଟ ପାଇଁ ଅପେକ୍ଷାରେ। ପ୍ରତି ଥର ଆପ ଖୋଲିଲେ ପୁଣି ଯାଞ୍ଚ କରାଯାଏ।",
    other:
      "{count}ଟି ଟପ-ଅପ ପେମେଣ୍ଟ ପାଇଁ ଅପେକ୍ଷାରେ। ପ୍ରତି ଥର ଆପ ଖୋଲିଲେ ପୁଣି ଯାଞ୍ଚ କରାଯାଏ।",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} ଠାରୁ {count}ଟି ଅବ୍ୟବହୃତ ମୁଦ୍ରା ଫେରିପାଇଲା।",
    other: "{mints} ଠାରୁ {count}ଟି ଅବ୍ୟବହୃତ ମୁଦ୍ରା ଫେରିପାଇଲା।",
  },
  "wallet.backup.already_held": {
    one: "ମିଳିଥିବା {count}ଟି ମୁଦ୍ରା ଆଗରୁ ଏହି ୱାଲେଟରେ ଅଛି, ତେଣୁ ଏହାକୁ ପୁଣି ଗଣାଗଲା ନାହିଁ।",
    other: "ମିଳିଥିବା {count}ଟି ମୁଦ୍ରା ଆଗରୁ ଏହି ୱାଲେଟରେ ଅଛି, ତେଣୁ ସେଗୁଡ଼ିକୁ ପୁଣି ଗଣାଗଲା ନାହିଁ।",
  },
  "wallet.backup.already_spent": {
    one: "{count}ଟି ମୁଦ୍ରା ମିଳିଲା କିନ୍ତୁ ଆଗରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଛି, ତେଣୁ କିଛି ଜମା ହେଲା ନାହିଁ। ଏହା ସାଧାରଣ: ଆପଣ କେବେ ଖର୍ଚ୍ଚ କରିଥିବା ପ୍ରତ୍ୟେକ ମୁଦ୍ରା ଟଙ୍କଶାଳ ରଖୁଥିବା ରେକର୍ଡରେ ଏବେ ବି ଦେଖାଯାଏ।",
    other:
      "{count}ଟି ମୁଦ୍ରା ମିଳିଲା କିନ୍ତୁ ଆଗରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଛି, ତେଣୁ କିଛି ଜମା ହେଲା ନାହିଁ। ଏହା ସାଧାରଣ: ଆପଣ କେବେ ଖର୍ଚ୍ଚ କରିଥିବା ପ୍ରତ୍ୟେକ ମୁଦ୍ରା ଟଙ୍କଶାଳ ରଖୁଥିବା ରେକର୍ଡରେ ଏବେ ବି ଦେଖାଯାଏ।",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count}ଟି ମୁଦ୍ରା ଆଗରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଥିଲା ଏବଂ କାଢ଼ି ଦିଆଗଲା।",
    other: "{count}ଟି ମୁଦ୍ରା ଆଗରୁ ଖର୍ଚ୍ଚ ହୋଇସାରିଥିଲା ଏବଂ କାଢ଼ି ଦିଆଗଲା।",
  },
  "wallet.activity.show_more": {
    one: "ଆଉ {count}ଟି ଦେଖାନ୍ତୁ",
    other: "ଆଉ {count}ଟି ଦେଖାନ୍ତୁ",
  },
  "wallet.activity.show_more_a11y": {
    one: "ଆଉ {count}ଟି ପେମେଣ୍ଟ ଦେଖାନ୍ତୁ",
    other: "ଆଉ {count}ଟି ପେମେଣ୍ଟ ଦେଖାନ୍ତୁ",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ସେକେଣ୍ଡ",
    other: "{count} ସେକେଣ୍ଡ",
  },
  "settings.general.retention_days": {
    one: "{count} ଦିନ",
    other: "{count} ଦିନ",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max}ଟି ମଧ୍ୟରୁ {count}ଟି ଯୋଗ ହେଲା",
    other: "{max}ଟି ମଧ୍ୟରୁ {count}ଟି ଯୋଗ ହେଲା",
  },
  "settings.network.relay_limit": {
    one: "ଆପଣ {count}ଟି ରିଲେ ଯୋଗ କରିପାରିବେ। ଅନ୍ୟ ଏକ ଯୋଗ କରିବାକୁ ଏହାକୁ କାଢ଼ି ଦିଅନ୍ତୁ।",
    other: "ଆପଣ {count}ଟି ରିଲେ ଯୋଗ କରିପାରିବେ। ଅନ୍ୟ ଏକ ଯୋଗ କରିବାକୁ ଗୋଟିଏ କାଢ଼ି ଦିଅନ୍ତୁ।",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count}ଟି ରେଡିଓ ସଂଯୋଗ ଖୋଲା",
    other: "{count}ଟି ରେଡିଓ ସଂଯୋଗ ଖୋଲା",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count}ଟି ସ୍ଥାନାନ୍ତର",
    other: "{count}ଟି ସ୍ଥାନାନ୍ତର",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} ପ୍ରତିଶତ। କଥାବାର୍ତ୍ତା ଖୋଲନ୍ତୁ।",
    other: "{label}, {count} ପ୍ରତିଶତ। କଥାବାର୍ତ୍ତା ଖୋଲନ୍ତୁ।",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "ପାଖରେ ଜଣେ ଅଛନ୍ତି",
    one: "ପାଖରେ {count} ଜଣ ଅଛନ୍ତି",
    other: "ପାଖରେ {count} ଜଣ ଅଛନ୍ତି",
  },
};

export const or = { strings, plurals };

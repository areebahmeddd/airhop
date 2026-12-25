import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "ହୋମକୁ ଫେରନ୍ତୁ",
  "common.last_updated": "ଶେଷ ଅପଡେଟ: {date}",
  "common.swipe": "ଦେଖିବାକୁ ସ୍ୱାଇପ କରନ୍ତୁ",

  "nav.aria": "ମୁଖ୍ୟ",
  "nav.home": "Airhop ହୋମ",
  "nav.skip": "ବିଷୟବସ୍ତୁକୁ ଯାଆନ୍ତୁ",
  "nav.architecture": "ଆର୍କିଟେକଚର",
  "nav.whitepaper": "ହ୍ୱାଇଟପେପର",
  "nav.faq": "ସାଧାରଣ ପ୍ରଶ୍ନ",

  "footer.aria": "ଫୁଟର",
  "footer.tagline": "ଗୋପନ ମେସ ସଞ୍ଚାର",
  "footer.group.download": "ଡାଉନଲୋଡ",
  "footer.group.resources": "ସମ୍ବଳ",
  "footer.group.social": "ସୋସିଆଲ",
  "footer.group.legal": "ଆଇନଗତ",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ଆର୍କିଟେକଚର",
  "footer.link.brand": "ବ୍ରାଣ୍ଡ କିଟ",
  "footer.link.blog": "ବ୍ଲଗ",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "ସେବା ସର୍ତ୍ତାବଳୀ",
  "footer.link.privacy": "ଗୋପନୀୟତା ନୀତି",
  "footer.link.license": "ପ୍ରୋଜେକ୍ଟ ଲାଇସେନ୍ସ",
  "footer.credit": "© {author} ଦ୍ୱାରା {heart} ସହ ତିଆରି",

  "settings.language.label": "ଭାଷା",
  "settings.language.suggestion": "ଏହି ପୃଷ୍ଠା ଓଡ଼ିଆରେ ଦେଖନ୍ତୁ",
  "settings.language.dismiss": "ବନ୍ଦ କରନ୍ତୁ",
  "settings.theme.group": "ରଙ୍ଗ ଥିମ",
  "settings.theme.light": "ଲାଇଟ ଥିମ",
  "settings.theme.dark": "ଡାର୍କ ଥିମ",

  "home.hero.release": "ନୂଆ ରିଲିଜ",
  "home.hero.title": "ଇଣ୍ଟରନେଟ ବିନା ଚାଲୁଥିବା ମେସେଜିଂ।",
  "home.hero.body":
    "ପାଖରେ ଥିବା ଫୋନଗୁଡ଼ିକ ମିଶି ଏକ Bluetooth ମେସ ଗଢ଼ନ୍ତି ଏବଂ ଆପଣଙ୍କ ମେସେଜ ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ ଭାବେ ଆଗକୁ ପଠାନ୍ତି। {no_servers}, {no_accounts}, {no_tracking}।",
  "home.hero.body.no_servers": "ସର୍ଭର ନାହିଁ",
  "home.hero.body.no_accounts": "ଆକାଉଣ୍ଟ ନାହିଁ",
  "home.hero.body.no_tracking": "ଟ୍ରାକିଂ ନାହିଁ",
  "home.hero.download": "ଆପ ଡାଉନଲୋଡ କରନ୍ତୁ",
  "home.hero.group.mobile": "ମୋବାଇଲ",
  "home.hero.group.other": "ଅନ୍ୟାନ୍ୟ",
  "home.hero.option.zapstore": "Nostr ଦ୍ୱାରା ସ୍ୱାକ୍ଷରିତ",
  "home.hero.option.apk": "ସିଧା ଡାଉନଲୋଡ",
  "home.hero.option.soon": "ଶୀଘ୍ର ଆସୁଛି",
  "home.hero.option.relay": "ରେଡିଓ ନୋଡ",
  "home.hero.badges": "MIT ଲାଇସେନ୍ସ · ମାଗଣା ଓ ଓପନ ସୋର୍ସ · bitchat ସହ କାମ କରେ",

  "home.about.eyebrow": "Airhop ବିଷୟରେ",
  "home.about.title": "ଅଧିକାଂଶ ଆପ ଏକ କେନ୍ଦ୍ରୀୟ ସର୍ଭର ଉପରେ ନିର୍ଭର କରେ।",
  "home.about.sub":
    "ଏକ ସର୍ଭର ଉପରେ ନଜର ରଖାଯାଇପାରେ, ଏହାକୁ ବନ୍ଦ କରାଯାଇପାରେ କିମ୍ବା ବ୍ଲକ କରାଯାଇପାରେ। Airhop ଆପର କୌଣସି ସର୍ଭର ନାହିଁ, ତେଣୁ ଚାପ ପକାଇବାକୁ କୌଣସି କମ୍ପାନୀ ନାହିଁ କି ବନ୍ଦ କରିବାକୁ କୌଣସି ସେବା ନାହିଁ।",
  "home.about.card": "ବୈଷୟିକ ସାରାଂଶ",
  "home.about.link.mesh": "Bluetooth Low Energy ମେସ",
  "home.about.link.wire_protocol": "ୱାୟାର ପ୍ରୋଟୋକଲ",
  "home.about.link.security_model": "ସୁରକ୍ଷା ମଡେଲ",
  "home.about.body.built":
    "Airhop ହେଉଛି {mesh} ଦ୍ୱାରା ଏନକ୍ରିପ୍ଟେଡ ପିଅର-ଟୁ-ପିଅର ମେସେଜିଂ ପାଇଁ ଏକ ଓପନ ସୋର୍ସ, କ୍ରସ-ପ୍ଲାଟଫର୍ମ ଆପ। ଏହା {bitchat} ଆପର ମୂଳଦୁଆ ଉପରେ ତିଆରି, ଏବଂ ଏହାର {wire_protocol} ଓ {security_model} ପୁଣି ବ୍ୟବହାର କରେ। ଏହା ଆଦୌ ଇଣ୍ଟରନେଟ ବିନା କାମ କରେ, ଏବଂ ମେସେଜ ପାଖ ଡିଭାଇସଗୁଡ଼ିକ ଦେଇ ଆପେ ଆପେ ଆଗକୁ ଯାଏ (ଘର ଭିତରେ ପ୍ରତି ହପରେ ପ୍ରାୟ 30ରୁ 50 ମିଟର, ଖୋଲା ଜାଗାରେ ଆହୁରି ଦୂର), ସର୍ବାଧିକ 7 ହପ ପର୍ଯ୍ୟନ୍ତ।",
  "home.about.body.identity":
    "ଆପଣଙ୍କ ପରିଚୟ ହେଉଛି ଆପଣଙ୍କ ଡିଭାଇସରେ ତିଆରି ଏକ {ed25519} କୀ ଯୋଡ଼ି, ଯାହା {ios_keychain} କିମ୍ବା {android_keystore} ସିଷ୍ଟମରେ ସଂରକ୍ଷିତ ରହେ। କୌଣସି ଆକାଉଣ୍ଟ ନାହିଁ, ପଞ୍ଜୀକରଣ ନାହିଁ, ଏବଂ କୌଣସି ସର୍ଭରକୁ ଛୁଇଁବା ଭଳି କିଛି ନାହିଁ, ତେଣୁ ଆପ ଡିଲିଟ କଲେ ଆପଣଙ୍କ ସହ ଯୋଡ଼ି ହେବା ଭଳି କିଛି ବାକି ରହେ ନାହିଁ।",
  "home.about.body.crypto":
    "ପ୍ରତ୍ୟେକ ସେସନ ଏକ ପ୍ରାମାଣିକ ହ୍ୟାଣ୍ଡସେକ ପାଇଁ {noise} ପ୍ରୋଟୋକଲ ବ୍ୟବହାର କରେ। ଲାଇଭ ସିଧା ମେସେଜ {ratchet} ଆଲଗୋରିଦମ ବ୍ୟବହାର କରେ, ତେଣୁ ପରେ ଲିକ ହୋଇଥିବା କୀ ପୂର୍ବରୁ ପଠାଯାଇଥିବା ମେସେଜ ଖୋଲିପାରିବ ନାହିଁ। ଜରୁରୀ ଲିଭାଇବା ଏକ ସେକେଣ୍ଡରୁ କମ ସମୟରେ ସମସ୍ତ କୀ ଓ ମେସେଜ ନଷ୍ଟ କରିଦିଏ।",
  "home.about.body.internet":
    "ଯେତେବେଳେ ଆପଣ ଓ ଆପଣଙ୍କ ଯୋଗାଯୋଗ Bluetooth ପରିସର ବାହାରେ ଥାଆନ୍ତି, {nostr} ରିଲେଗୁଡ଼ିକ ଇଣ୍ଟରନେଟ ସେତୁ ଭାବେ କାମ କରନ୍ତି ଏବଂ {nip17} ଶୈଳୀର ଗିଫ୍ଟ-ରାପ ହୋଇଥିବା ସିଧା ମେସେଜ ବ୍ୟବହାର କରନ୍ତି, ଫଳରେ ଆପଣ ଦୁହେଁ ଅନଲାଇନ ଥିଲେ ମେସ ସାରା ବିଶ୍ୱକୁ ବିସ୍ତାରିତ ହୁଏ। {tor} ସମର୍ଥନ iOS ଓ Android ଉଭୟରେ {arti} ଦ୍ୱାରା ଉପଲବ୍ଧ, ଏବଂ Tor ଅବରୋଧ କରୁଥିବା ନେଟୱାର୍କ ପାଇଁ {obfs4}, {snowflake} ଓ {webtunnel} ବ୍ରିଜ ଅଛି।",
  "home.about.optional.title":
    "Airhop ଆପରେ କିଛି ବୈକଳ୍ପିକ ଫିଚର ଅଛି ଯାହା ଆପଣ ଚାଲୁ କରିପାରିବେ:",
  "home.about.optional.payments.label": "ଅଫଲାଇନ ପେମେଣ୍ଟ:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} ପ୍ରୋଟୋକଲ ବ୍ୟବହାର କରି ମେସ ଦେଇ ପେମେଣ୍ଟ ପଠାନ୍ତୁ ଓ ଗ୍ରହଣ କରନ୍ତୁ।",
  "home.about.body.compatible":
    "Airhop ୱାୟାର ସ୍ତରରେ bitchat ସହ ସୁସଙ୍ଗତ। ସମାନ ମେସରେ ଥିବା ଏକ Airhop ଡିଭାଇସ ଓ ଏକ bitchat ଡିଭାଇସ ପରସ୍ପରକୁ ଆପେ ଆପେ ଖୋଜି ପାଆନ୍ତି ଏବଂ କୌଣସି ସେଟଅପ ବିନା ମେସେଜ ଆଦାନପ୍ରଦାନ କରିପାରନ୍ତି।",

  "home.situations.eyebrow": "ଯେତେବେଳେ ଦରକାର",
  "home.situations.title": "ଯେଉଁ ଦିନ ନେଟୱାର୍କ ବନ୍ଦ ହୋଇଯାଏ, ସେହି ଦିନ ପାଇଁ।",
  "home.situations.sub":
    "ପ୍ରାକୃତିକ ବିପର୍ଯ୍ୟୟ, ଇଣ୍ଟରନେଟ ବ୍ଲାକଆଉଟ, ବଡ଼ ବିକ୍ଷୋଭ, କିମ୍ବା ପରିସର ବାହାରେ ଏକ ସାଧାରଣ ସପ୍ତାହାନ୍ତ।",
  "home.situations.disaster.label": "ବିପର୍ଯ୍ୟୟ",
  "home.situations.disaster.line":
    "ଟାୱାର ଅଚଳ। ବୋର୍ଡରେ ଥିବା ଏକ ନୋଟିସ ସେ ବାଟେ ଯାଉଥିବା ସମସ୍ତଙ୍କ ପାଖରେ ପହଞ୍ଚେ।",
  "home.situations.offgrid.label": "ଅଫ-ଗ୍ରିଡ",
  "home.situations.offgrid.line": "ଟ୍ରେକିଂର ଦୁଇ ଦିନ। ଶେଷ ସିଗନାଲ ବାର ଗତକାଲି ହଜିଗଲା।",
  "home.situations.protest.label": "ବିକ୍ଷୋଭ",
  "home.situations.protest.line":
    "ଏକ ପ୍ରଚାରପତ୍ରରେ ଥିବା QR କୋଡ ପଦଯାତ୍ରା ପାଇଁ ଏକ ଏନକ୍ରିପ୍ଟେଡ ଚ୍ୟାନେଲ ଖୋଲେ।",
  "home.situations.festival.label": "ଉତ୍ସବ",
  "home.situations.festival.line":
    "ପଡ଼ିଆରେ ସିଗନାଲ ନାହିଁ। ଅଚିହ୍ନା ଲୋକଙ୍କ ଫୋନ ଦେଇ ମେସେଜ ଆଗକୁ ଯାଏ।",

  "home.showcase.eyebrow": "ଆପଟି ଦେଖନ୍ତୁ",
  "home.showcase.title": "ଏକ ସାଧାରଣ ମେସେଞ୍ଜର, ଅଫଲାଇନରେ।",
  "home.showcase.sub":
    "ଚାଟ, ଚ୍ୟାନେଲ, ଏକ ୱାଲେଟ ଓ ଏକ ପରିଚୟ। ଉପରେ ପରିଚିତ, ତଳେ ଏକ ମେସ ସବୁ କାମ କରେ।",
  "home.showcase.mesh.title": "ମେସ",
  "home.showcase.mesh.caption":
    "ପରିସର ଭିତରେ ଥିବା ସମସ୍ତେ, କିଏ କେତେ ପାଖରେ ସେହି ଅନୁସାରେ ସଜାଯାଇଛନ୍ତି। କାହାକୁ ଆଗରୁ ଯୋଡ଼ିବା ଦରକାର ନାହିଁ।",
  "home.showcase.mesh.alt":
    "Airhop ଆପର ମେସ ସ୍କ୍ରିନ, ଯେଉଁଥିରେ ପାଖରେ ଥିବା ଚାରି ଜଣ ଲୋକଙ୍କୁ ସିଗନାଲ ଶକ୍ତି ଅନୁସାରେ ଏକ ରାଡାରରେ ସଜାଯାଇଛି।",
  "home.showcase.chats.title": "ଚାଟ",
  "home.showcase.chats.caption":
    "ସାଧାରଣ କଥାବାର୍ତ୍ତା। ପ୍ରତ୍ୟେକ ମେସେଜକୁ ଆଗକୁ ପଠାଉଥିବା ଫୋନ ତାହାକୁ ଖୋଲିପାରେ ନାହିଁ।",
  "home.showcase.chats.alt":
    "ବିଦ୍ୟୁତ ବିଭ୍ରାଟ ସମୟରେ Airhop ଆପରେ ଏକ ସିଧା ମେସେଜ କଥାବାର୍ତ୍ତା, ତିନୋଟି ଫୋନ ଦେଇ ଆଗକୁ ପଠାଯାଇଛି।",
  "home.showcase.channels.title": "ଚ୍ୟାନେଲ",
  "home.showcase.channels.caption":
    "ଗୋଟିଏ ଗଳି ଭଳି ଛୋଟ କିମ୍ବା ଗୋଟିଏ ଅଞ୍ଚଳ ଭଳି ବଡ଼ ସାର୍ବଜନୀନ ରୁମ, ସେଠାରେ ଥିବା ଯେକୌଣସି ଲୋକଙ୍କ ପାଇଁ ଖୋଲା।",
  "home.showcase.channels.alt":
    "Airhop ଆପର ଚାଟ ସ୍କ୍ରିନ, ଯେଉଁଥିରେ ଗଳି, ସାହି, ସହର ଓ ଅଞ୍ଚଳ ସ୍ତରର ସାର୍ବଜନୀନ ଚ୍ୟାନେଲର ତାଲିକା ଅଛି।",
  "home.showcase.wallet.title": "ୱାଲେଟ",
  "home.showcase.wallet.caption":
    "ପାଖରେ ଥିବା ଲୋକଙ୍କୁ Bluetooth ଦ୍ୱାରା ecash ଦିଅନ୍ତୁ, ଦୁଇଟି ଫୋନ ଅଫଲାଇନ ଥିଲେ ମଧ୍ୟ।",
  "home.showcase.wallet.alt":
    "Airhop ଆପର ୱାଲେଟ ସ୍କ୍ରିନ, ଯେଉଁଥିରେ Bluetooth ଦ୍ୱାରା ପଠାଯାଇପାରୁଥିବା ଏକ ecash ବାଲାନ୍ସ ଦେଖାଯାଉଛି।",
  "home.showcase.identity.title": "ପରିଚୟ",
  "home.showcase.identity.caption":
    "ସାଇନ ଅପ ନାହିଁ, ଫୋନ ନମ୍ବର ନାହିଁ, ଇମେଲ ନାହିଁ। କେବଳ ଏକ କୀ, ଯାହା କେବଳ ଆପଣଙ୍କ ଫୋନରେ ରହେ।",
  "home.showcase.identity.alt":
    "Airhop ଆପର ପ୍ରୋଫାଇଲ ସ୍କ୍ରିନ, ଯେଉଁଥିରେ କୌଣସି ଆକାଉଣ୍ଟ ବିନା ଡିଭାଇସରେ ତିଆରି ପରିଚୟ ଦେଖାଯାଉଛି।",

  "home.how.eyebrow": "ଏହା କିପରି କାମ କରେ",
  "home.how.title": "ମେସ ନିଜେ ଗଢ଼ିହୁଏ।",
  "home.how.sub":
    "ପାଖରେ ଥିବା ନୋଡଗୁଡ଼ିକ Bluetooth ଦ୍ୱାରା ନିଜେ ସୁଧୁରିଯାଉଥିବା ଏକ ମେସ ଗଢ଼ନ୍ତି। ଇଣ୍ଟରନେଟ ଥିଲେ Nostr ରିଲେଗୁଡ଼ିକ ଏହାକୁ ବିସ୍ତାର କରନ୍ତି, ଏବଂ ଏହି ବ୍ୟବସ୍ଥା କାହାରି ନିୟନ୍ତ୍ରଣରେ ନାହିଁ।",
  "home.how.discover.title": "ଖୋଜି ପାଇବା",
  "home.how.discover.line":
    "Airhop କିମ୍ବା bitchat ଚାଲୁଥିବା ଫୋନ Bluetooth ଦ୍ୱାରା ପରସ୍ପରକୁ ଆପେ ଆପେ ଖୋଜି ପାଆନ୍ତି। ପେୟାରିଂ ନାହିଁ, ସେଟଅପ ନାହିଁ।",
  "home.how.relay.title": "ଆଗକୁ ପଠାଇବା",
  "home.how.relay.line":
    "ଏକ ମେସେଜ ଫୋନରୁ ଫୋନକୁ ଡେଇଁ ଯାଏ, ସର୍ବାଧିକ 7 ହପ। ମଝିରେ ଥିବା ଫୋନଗୁଡ଼ିକ ନିଜେ ବହନ କରୁଥିବା ବିଷୟବସ୍ତୁ କେବେ ଦେଖିପାରନ୍ତି ନାହିଁ।",
  "home.how.reach.title": "ଆହୁରି ଦୂରକୁ",
  "home.how.reach.line":
    "ଇଣ୍ଟରନେଟ ଥିଲେ Nostr ରିଲେଗୁଡ଼ିକ ସେହି କଥାବାର୍ତ୍ତାକୁ ଆହୁରି ଦୂରକୁ ନେଇଯାଆନ୍ତି, ଇଚ୍ଛା କଲେ Tor ଦ୍ୱାରା।",
  "home.how.diagram": "BLE ମେସ · ସ୍ଥାନୀୟ ପିଅର-ଟୁ-ପିଅର ନେଟୱାର୍କ",
  "home.how.legend.node": "BLE ମେସ ନୋଡ (ଅଫଲାଇନ)",
  "home.how.legend.relay": "ମଲ୍ଟି-ହପ ଆଗକୁ ପଠାଇବା (Noise XX ଏନକ୍ରିପ୍ଟେଡ)",
  "home.how.legend.bitchat": "ସମାନ ମେସରେ bitchat ସହ ସୁସଙ୍ଗତ",
  "home.how.legend.nostr": "Nostr ସେତୁ (ଇଣ୍ଟରନେଟ, ଅନଲାଇନ ଥିଲେ)",

  "home.map.aria": "Nostr ରିଲେ ସ୍ଥାନଗୁଡ଼ିକର ବିଶ୍ୱ ମାନଚିତ୍ର",
  "home.map.summary": "Nostr ସେତୁ · ସାରା ବିଶ୍ୱରେ {locations} ମଧ୍ୟରେ {relays}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "ଏହାର କାମ",
  "home.features.title": "ଏକ ପ୍ରକୃତ ମେସେଞ୍ଜର, ଡେମୋ ନୁହେଁ।",
  "home.features.sub":
    "ଚାଟ, ପରିଚୟ, ନେଟୱାର୍କିଂ ଓ ଟଙ୍କା। ସବୁକିଛି ସିଗନାଲ ବିନା, ଆକାଉଣ୍ଟ ବିନା ଓ ମଝିରେ କେହି ନ ଥାଇ କାମ କରିବା ପାଇଁ ତିଆରି।",

  "home.features.messaging.title": "ମେସେଜିଂ",
  "home.features.messaging.summary":
    "ଏକ ମେସେଞ୍ଜରରେ ଯାହା ଥାଏ ସବୁକିଛି, ପଛରେ କୌଣସି ଭିତ୍ତିଭୂମି ବିନା।",
  "home.features.messaging.dms.name": "ସିଧା ମେସେଜ",
  "home.features.messaging.dms.line":
    "ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ, ଡେଲିଭରି ଓ ପଢ଼ିବା ରସିଦ ସହ।",
  "home.features.messaging.groups.name": "ଗୋପନ ଚ୍ୟାନେଲ ଓ ଗ୍ରୁପ",
  "home.features.messaging.groups.line":
    "ଏକ ରୁମ ପାଇଁ ଆମନ୍ତ୍ରଣ ଲିଙ୍କ, କିମ୍ବା 64 ଜଣ ପର୍ଯ୍ୟନ୍ତ ସଦସ୍ୟଙ୍କ ସ୍ୱାକ୍ଷରିତ ତାଲିକା।",
  "home.features.messaging.location.name": "ସ୍ଥାନ ଚ୍ୟାନେଲ",
  "home.features.messaging.location.line":
    "ଏକ ସ୍ଥାନ ସହ ଯୋଡ଼ା ରୁମ, ଗୋଟିଏ ଗଳିଠାରୁ ଗୋଟିଏ ଅଞ୍ଚଳ ପର୍ଯ୍ୟନ୍ତ।",
  "home.features.messaging.board.name": "ନୋଟିସ ବୋର୍ଡ",
  "home.features.messaging.board.line":
    "ଏକ ଏଲାକାରେ 7 ଦିନ ପର୍ଯ୍ୟନ୍ତ ଲଗାଯାଇଥିବା ନୋଟିସ।",
  "home.features.messaging.files.name": "ଫଟୋ, ଭିଡିଓ ଓ ଫାଇଲ",
  "home.features.messaging.files.line":
    "ଯେକୌଣସି ଫର୍ମାଟ, 1 MiB ପର୍ଯ୍ୟନ୍ତ, ସିଗନାଲ ଦରକାର ନାହିଁ।",
  "home.features.messaging.notes.name": "ଭଏସ ନୋଟ",
  "home.features.messaging.notes.line":
    "ରେକର୍ଡ କରାଯାଇଥିବା ସ୍ୱର, ବାଟ ଲେଖିବା ଅପେକ୍ଷା ଶୀଘ୍ର।",
  "home.features.messaging.voice.name": "ଲାଇଭ ଭଏସ ଓ ଭିଡିଓ",
  "home.features.messaging.voice.line":
    "କଥା ହେବାକୁ ମାଇକ ଦବାଇ ରଖନ୍ତୁ, କିମ୍ବା ପରିସର ଭିତରେ ଥିବା ଯେକୌଣସି ଲୋକଙ୍କୁ ଲାଇଭ ଭିଡିଓ ଦେଖାନ୍ତୁ।",
  "home.features.messaging.ring.name": "ଘଣ୍ଟି",
  "home.features.messaging.ring.line":
    "ପାଖରେ ଥିବା ଏକ ଯୋଗାଯୋଗଙ୍କ ଫୋନରେ ଘଣ୍ଟି ବଜାନ୍ତୁ, ଯାହାଦ୍ୱାରା ସେମାନେ ନିଜ ମେସେଜ ଦେଖିବେ।",
  "home.features.messaging.forward.name": "ସାଇତି ରଖି ପହଞ୍ଚାଇବା",
  "home.features.messaging.forward.line":
    "ସିଲ କରି ପାଖରେ ଥିବା ଏକ ଫୋନ ନେଇଯାଏ, ସେମାନଙ୍କ ପାଖରେ ପହଞ୍ଚିବା ପର୍ଯ୍ୟନ୍ତ।",

  "home.features.identity.title": "ପରିଚୟ",
  "home.features.identity.summary": "ପଞ୍ଜୀକରଣ କରିବାକୁ କିଛି ନାହିଁ, ଜବତ କରିବାକୁ କିଛି ନାହିଁ।",
  "home.features.identity.keys.name": "କୀ ଯୋଡ଼ି ପରିଚୟ",
  "home.features.identity.keys.line": "ଏହି ଫୋନରେ ତିଆରି, OS କୀଚେନରେ ସଂରକ୍ଷିତ।",
  "home.features.identity.names.name": "ପଢ଼ିହେବା ଭଳି ନାମ",
  "home.features.identity.names.line":
    "ଆପଣଙ୍କ କୀରୁ ତିଆରି, କେବେ ବଛାଯାଏ ନାହିଁ କି ପଞ୍ଜୀକୃତ ହୁଏ ନାହିଁ।",
  "home.features.identity.qr.name": "QR ଯୋଗାଯୋଗ",
  "home.features.identity.qr.line":
    "ଗୋଟିଏ ସ୍କାନରେ କେବଳ ନାମ ନୁହେଁ, ସେମାନଙ୍କ କୀ ମଧ୍ୟ ଆସେ।",
  "home.features.identity.forward.name": "ଫରୱାର୍ଡ ସିକ୍ରେସି",
  "home.features.identity.forward.line": "ଲିକ ହୋଇଥିବା କୀ ପୁରୁଣା ମେସେଜ ଖୋଲିପାରିବ ନାହିଁ।",
  "home.features.identity.move.name": "ନୂଆ ଫୋନକୁ ସ୍ଥାନାନ୍ତର",
  "home.features.identity.move.line":
    "ଚାଟ ଓ ୱାଲେଟ ନୂଆ ଫୋନକୁ ଯାଏ, ଏହା ପରେ ପୁରୁଣା ଫୋନ ନିଜକୁ ଲିଭାଇଦିଏ।",
  "home.features.identity.panic.name": "ଜରୁରୀ ଲିଭାଇବା",
  "home.features.identity.panic.line":
    "ପ୍ରତ୍ୟେକ କୀ ଓ ମେସେଜ ଏକ ସେକେଣ୍ଡରୁ କମ ସମୟରେ ନଷ୍ଟ।",

  "home.features.networking.title": "ନେଟୱାର୍କିଂ",
  "home.features.networking.summary": "ଫୋନଗୁଡ଼ିକ ହିଁ ନେଟୱାର୍କ।",
  "home.features.networking.mesh.name": "Bluetooth ମେସ",
  "home.features.networking.mesh.line":
    "ଇଣ୍ଟରନେଟ ନାହିଁ, ରାଉଟର ନାହିଁ, ଲୋକଙ୍କ ପାଖରେ ଆଗରୁ ଥିବା ଫୋନରେ।",
  "home.features.networking.hops.name": "ମଲ୍ଟି-ହପ ଆଗକୁ ପଠାଇବା",
  "home.features.networking.hops.line":
    "ପ୍ରତ୍ୟେକ ଫୋନ ମେସେଜ ଆଗକୁ ପଠାଏ, ସର୍ବାଧିକ 7 ହପ ପର୍ଯ୍ୟନ୍ତ।",
  "home.features.networking.wifi.name": "Wi-Fi ଦ୍ରୁତ ପଥ",
  "home.features.networking.wifi.line":
    "ଦୁଇଟି Android ଫୋନ କିମ୍ବା ଦୁଇଟି iPhone ଫୋନ ମଧ୍ୟରେ ଦ୍ରୁତ ଟ୍ରାନ୍ସଫର।",
  "home.features.networking.lan.name": "ସ୍ଥାନୀୟ ନେଟୱାର୍କ",
  "home.features.networking.lan.line":
    "ସାଝା Wi-Fi କିମ୍ବା ହଟସ୍ପଟ, iPhone ଓ Android ଏକାଠି।",
  "home.features.networking.bridge.name": "ମେସ ସେତୁ",
  "home.features.networking.bridge.line":
    "ଇଣ୍ଟରନେଟ ଦ୍ୱାରା ଆପଣଙ୍କ ସାର୍ବଜନୀନ ଚାଟକୁ ପରିସର ବାହାରେ ଥିବା ଲୋକଙ୍କ ସହ ଯୋଡ଼େ।",
  "home.features.networking.bitchat.name": "bitchat ସହ ସୁସଙ୍ଗତ",
  "home.features.networking.bitchat.line":
    "ଦୁଇଟି ଆପ କୌଣସି ସେଟଅପ ବିନା ସମାନ ମେସରେ ଯୋଗ ଦିଅନ୍ତି।",

  "home.features.internet.title": "ଇଣ୍ଟରନେଟ",
  "home.features.internet.summary": "ଏକ ବିସ୍ତାର, କେବେ ବାଧ୍ୟତାମୂଳକ ନୁହେଁ।",
  "home.features.internet.nostr.name": "Nostr ବିକଳ୍ପ",
  "home.features.internet.nostr.line":
    "ସିଧା ମେସେଜ ଓ ସ୍ଥାନ ଚ୍ୟାନେଲ ରେଡିଓ ପରିସର ବାହାରେ ମଧ୍ୟ ଚାଲୁ ରହେ।",
  "home.features.internet.relays.name": "ଜିଓ-ରିଲେ ସନ୍ଧାନ",
  "home.features.internet.relays.line":
    "300+ ସ୍ୱାଧୀନ ସାର୍ବଜନୀନ ରିଲେ, ସେଥିରୁ କୌଣସିଟି ଆମର ନୁହେଁ।",
  "home.features.internet.gateway.name": "ଇଣ୍ଟରନେଟ ଗେଟୱେ",
  "home.features.internet.gateway.line":
    "ଆପଣଙ୍କ ସଂଯୋଗ ଦିଅନ୍ତୁ, ଯାହାଦ୍ୱାରା ପାଖରେ ଥିବା ଏକ ଅଫଲାଇନ ଫୋନ ସ୍ଥାନ ଚ୍ୟାନେଲରେ ପହଞ୍ଚିପାରିବ।",
  "home.features.internet.tor.name": "Tor ସଂଯୋଜନ",
  "home.features.internet.tor.line":
    "ଉଭୟ ପ୍ଲାଟଫର୍ମରେ Tor ଦ୍ୱାରା, ତେଣୁ ରିଲେଗୁଡ଼ିକ କେବେ ଆପଣଙ୍କ IP ଠିକଣା ଦେଖନ୍ତି ନାହିଁ।",

  "home.features.optional.title": "ବୈକଳ୍ପିକ",
  "home.features.optional.summary": "ଡିଫଲ୍ଟ ଭାବେ ବନ୍ଦ। ଆପଣ ଚାହିଁଲେ ଚାଲୁ।",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "ପାଖରେ ଥିବା ଲୋକଙ୍କୁ ପେମେଣ୍ଟ କରନ୍ତୁ, ଦୁଇଟି ଫୋନ ଅଫଲାଇନ ଥିଲେ ମଧ୍ୟ।",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning ନେଟୱାର୍କ ଦ୍ୱାରା bitcoin ମାଧ୍ୟମରେ ଟପ-ଅପ କରନ୍ତୁ କିମ୍ବା ଉଠାନ୍ତୁ।",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "ଏକ Nostr ଯୋଗାଯୋଗଙ୍କୁ ପେମେଣ୍ଟ କରନ୍ତୁ, ତାଙ୍କ କୀ ସହ ଲକ ହୋଇଥିବାରୁ କେବଳ ସେ ହିଁ ଖର୍ଚ୍ଚ କରିପାରିବେ।",
  "home.features.optional.recovery.name": "ୱାଲେଟ ପୁନରୁଦ୍ଧାର",
  "home.features.optional.recovery.line":
    "12ଟି ଶବ୍ଦ ନୂଆ ଫୋନରେ ଆପଣଙ୍କ ବାଲାନ୍ସ ଫେରାଇ ଆଣେ।",

  "home.compare.eyebrow": "ତୁଳନା",
  "home.compare.title": "ଅଫଲାଇନ, ହାର୍ଡୱେର ବିନା, ଏବଂ ଖୋଲା।",
  "home.compare.sub":
    "ଏଠାରେ ଥିବା ପ୍ରତ୍ୟେକ ଆପ କୌଣସି ନା କୌଣସି କାମରେ ଭଲ। ନେଟୱାର୍କ ନ ଚାଲିଲେ ସେଥିରୁ କେବଳ କିଛି କାମ କରେ।",
  "home.compare.col.project": "ପ୍ରୋଜେକ୍ଟ",
  "home.compare.col.transport": "ମାଧ୍ୟମ",
  "home.compare.col.encryption": "ଏନକ୍ରିପସନ",
  "home.compare.col.offline": "ଅଫଲାଇନରେ ଚାଲେ",
  "home.compare.col.hardware_free": "ହାର୍ଡୱେର ବିନା",
  "home.compare.col.open_source": "ଓପନ ସୋର୍ସ",
  "home.compare.mark.yes": "ହଁ",
  "home.compare.mark.no": "ନା",
  "home.compare.mark.partial": "ଆଂଶିକ, କ୍ଲାଏଣ୍ଟ ଓପନ ସୋର୍ସ, ସର୍ଭର ନୁହେଁ",
  "home.compare.mark.partial_hint": "କ୍ଲାଏଣ୍ଟ ଓପନ ସୋର୍ସ, ସର୍ଭର ନୁହେଁ",
  "home.compare.transport.servers": "କେନ୍ଦ୍ରୀଭୂତ ସର୍ଭର",
  "home.compare.transport.onion": "ଅନିୟନ ରାଉଟିଂ (ସର୍ଭିସ ନୋଡ)",
  "home.compare.transport.nostr": "Nostr ରିଲେ",
  "home.compare.transport.lora": "LoRa ରେଡିଓ",
  "home.compare.transport.sub_ghz": "ମାଲିକାନା sub-GHz ରେଡିଓ",

  "home.explore.eyebrow": "ଖୋଲା ଓ ସଚ୍ଚୋଟ",
  "home.explore.title": "ଏଠାରେ ଥିବା ପ୍ରତ୍ୟେକ ଦାବି ଯାଞ୍ଚ କରିହେବ।",
  "home.explore.sub":
    "କୋଡ, ପ୍ରୋଟୋକଲ ଓ ଯୋଜନା ସାର୍ବଜନୀନ। ସୀମାବଦ୍ଧତା ମଧ୍ୟ। ଆମ କଥା ମାନିବା ପୂର୍ବରୁ ନିଜେ ଯାଞ୍ଚ କରନ୍ତୁ।",
  "home.explore.audit.chip": "ଅଡିଟ ଅପେକ୍ଷାରେ",
  "home.explore.audit.headline":
    "Airhop ଆପର ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବାହ୍ୟ ସୁରକ୍ଷା ଅଡିଟ ହୋଇନାହିଁ।",
  "home.explore.audit.body":
    "{headline} ସମସ୍ତ କୋଡ ବ୍ୟକ୍ତିଗତ ଭାବେ ସମୀକ୍ଷା କରାଯାଏ ଏବଂ ରିଲିଜ ପୂର୍ବରୁ {review} ଦ୍ୱାରା ଯାଞ୍ଚ କରାଯାଏ, ଏବଂ ଏହା ବ୍ୟବହାର କରୁଥିବା କ୍ରିପ୍ଟୋଗ୍ରାଫିକ ଲାଇବ୍ରେରୀର Cure53 ଦ୍ୱାରା ଅଡିଟ ହୋଇଛି, କିନ୍ତୁ ତାହା ଆପର ଏକ ଆନୁଷ୍ଠାନିକ ଅଡିଟର ବିକଳ୍ପ ନୁହେଁ। {version} ସଂସ୍କରଣ ପାଇଁ ଗୋଟିଏ ଅଡିଟ ଯୋଜନା କରାଯାଇଛି। ସେ ପର୍ଯ୍ୟନ୍ତ ସମ୍ବେଦନଶୀଳ କାମ ପାଇଁ ଏହା ଉପରେ ନିର୍ଭର କରନ୍ତୁ ନାହିଁ।",
  "home.explore.audit.link.review": "ସୁରକ୍ଷା ସମୀକ୍ଷା ଏଜେଣ୍ଟ",
  "home.explore.source.title": "ସୋର୍ସ କୋଡ",
  "home.explore.source.desc":
    "ସବୁକିଛି GitHub ସାଇଟରେ MIT ଲାଇସେନ୍ସରେ। ଇସ୍ୟୁ, ପୁଲ ରିକ୍ୱେଷ୍ଟ ଓ ଆଲୋଚନା ଖୋଲା।",
  "home.explore.protocol.title": "ପ୍ରୋଟୋକଲ ସ୍ପେକ",
  "home.explore.protocol.desc":
    "ସଠିକ ୱାୟାର ଫର୍ମାଟ, BLE UUID ଓ କନଷ୍ଟାଣ୍ଟ, bitchat ସହ ସମାନ।",
  "home.explore.architecture.title": "ଆର୍କିଟେକଚର",
  "home.explore.architecture.desc":
    "ପଠାନ୍ତୁ ଦବାଇବାଠାରୁ ରେଡିଓରେ ଥିବା ବାଇଟ ପର୍ଯ୍ୟନ୍ତ, ସମ୍ପୂର୍ଣ୍ଣ ବୈଷୟିକ ବିବରଣୀ।",
  "home.explore.roadmap.title": "ରୋଡମ୍ୟାପ",
  "home.explore.roadmap.desc":
    "v0.5.0 ଠାରୁ v2.0.0 ପର୍ଯ୍ୟନ୍ତ ସଂସ୍କରଣ ଲକ୍ଷ୍ୟ, ଯୋଜନାବଦ୍ଧ ଅଡିଟ ସମେତ।",
  "home.explore.vision.title": "ଦୃଷ୍ଟିକୋଣ",
  "home.explore.vision.desc": "Airhop କାହିଁକି ଅଛି, ଏବଂ ଚାପରେ ମଧ୍ୟ ନ ବଦଳୁଥିବା ନୀତି।",
  "home.explore.brand.title": "ବ୍ରାଣ୍ଡ କିଟ",
  "home.explore.brand.desc":
    "ପିକ୍ସେଲ ପକ୍ଷୀ, ରଙ୍ଗ ଓ ଟାଇପ ଟୋକେନ, ପ୍ରେସ ସାମଗ୍ରୀ ଓ ପରିଚୟ ଲେଖା।",

  "home.contribute.eyebrow": "ଏହି ପ୍ରୋଜେକ୍ଟକୁ ସମର୍ଥନ କରନ୍ତୁ",
  "home.contribute.title": "ସ୍ୱାଧୀନ, ଏବଂ ଖୋଲାଖୋଲି।",
  "home.contribute.sub":
    "କୌଣସି ନିବେଶକ ନାହାନ୍ତି, ବିଜ୍ଞାପନ ନାହିଁ, ଏବଂ ପଇସା ଦେଇ ମିଳୁଥିବା କୌଣସି ପ୍ଲାନ ନାହିଁ। ପ୍ରତ୍ୟେକ ଫିଚର ସବୁବେଳେ ମାଗଣା ରହିବ, ଏବଂ ଏହାକୁ ଉପଯୋଗୀ ମନେ କରୁଥିବା ଲୋକମାନେ ଏହି କାମର ଖର୍ଚ୍ଚ ବହନ କରନ୍ତି।",
  "home.contribute.sponsor.donate": "ଥରେ ଦାନ କରନ୍ତୁ",
  "home.contribute.sponsor.github": "GitHub ସାଇଟରେ ସ୍ପନସର କରନ୍ତୁ",

  "page.architecture.eyebrow": "ଡକ୍ୟୁମେଣ୍ଟେସନ",
  "page.architecture.title": "ଆର୍କିଟେକଚର",
  "page.architecture.toc": "ଏହି ପୃଷ୍ଠାରେ",

  "page.blog.title": "ବ୍ଲଗ",
  "page.blog.meta": "ନେଟୱାର୍କ, ଏନକ୍ରିପସନ, ଅଫଲାଇନ ପେମେଣ୍ଟ ଓ ରେଡିଓ ବିଷୟରେ ଲେଖା।",
  "page.blog.back": "ବ୍ଲଗକୁ ଫେରନ୍ତୁ",

  "page.faq.eyebrow": "ସାଧାରଣ ପ୍ରଶ୍ନ",
  "page.faq.title": "ବାରମ୍ବାର ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ",
  "page.faq.meta": "Airhop ବିଷୟରେ ସାଧାରଣ ପ୍ରଶ୍ନ।",
  "page.faq.contact":
    "ଏଠାରେ ଉତ୍ତର ମିଳୁନଥିବା ପ୍ରଶ୍ନ {email} ଠିକଣାକୁ ପଠାଇପାରିବେ କିମ୍ବା {github} ସାଇଟରେ ଏକ ଆଲୋଚନା ଆରମ୍ଭ କରି ପଚାରିପାରିବେ।",

  "page.brand.eyebrow": "ବ୍ରାଣ୍ଡ",
  "page.brand.title": "ବ୍ରାଣ୍ଡ କିଟ",
  "page.brand.meta":
    "ଏକ ଲେଖା, ଷ୍ଟୋର ଲିଷ୍ଟିଂ, ଭାଷଣ କିମ୍ବା README ଫାଇଲରେ Airhop ରଖିବା ପାଇଁ ସାମଗ୍ରୀ ଓ ନିୟମ। ସନ୍ଦର୍ଭ ଓ ପ୍ରେସ ପାଇଁ ମାଗଣାରେ ବ୍ୟବହାର କରନ୍ତୁ।",

  "page.legal.eyebrow": "ଆଇନଗତ",
  "page.privacy.title": "ଗୋପନୀୟତା ନୀତି",
  "page.terms.title": "ସେବା ସର୍ତ୍ତାବଳୀ",

  "page.notfound.title": "ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ",
  "page.notfound.body": "ଆପଣ ଖୋଜୁଥିବା ପୃଷ୍ଠାଟି ନାହିଁ କିମ୍ବା ଅନ୍ୟତ୍ର ଘୁଞ୍ଚାଯାଇଛି।",

  "page.english_only": "ଏହି ପୃଷ୍ଠା କେବଳ ଇଂରାଜୀରେ ଉପଲବ୍ଧ।",

  "seo.breadcrumb.home": "ହୋମ",

  "seo.home.title": "Airhop — ଗୋପନ, ଅଫଲାଇନ-ପ୍ରଥମ ମେସେଞ୍ଜର",
  "seo.home.description":
    "iOS ଓ Android ପାଇଁ ଗୋପନ ପିଅର-ଟୁ-ପିଅର ମେସେଜିଂ। ଇଣ୍ଟରନେଟ ନାହିଁ, ସର୍ଭର ନାହିଁ, ଆକାଉଣ୍ଟ ନାହିଁ। ଯେକୌଣସି ସ୍ଥାନରେ Bluetooth ମେସ ଦ୍ୱାରା ଯୋଗାଯୋଗ କରନ୍ତୁ।",

  "seo.architecture.title": "ଆର୍କିଟେକଚର — Airhop",
  "seo.architecture.description":
    "Airhop ଉପରୁ ତଳ ପର୍ଯ୍ୟନ୍ତ କିପରି କାମ କରେ: ପରିଚୟ, ମାଧ୍ୟମ ଚୟନ, Bluetooth ମେସ, ଏନକ୍ରିପସନ, ଇଣ୍ଟରନେଟ ସ୍ତର, Tor, ଅଫଲାଇନ ecash ଓ bitchat ସହ ସୁସଙ୍ଗତ ୱାୟାର ଫର୍ମାଟ।",
  "seo.architecture.breadcrumb": "ଆର୍କିଟେକଚର",
  "seo.architecture.headline": "Airhop ଆର୍କିଟେକଚର",
  "seo.architecture.summary":
    "Airhop ଆପର ସମ୍ପୂର୍ଣ୍ଣ ବୈଷୟିକ ବିବରଣୀ: ପରିଚୟ, ମାଧ୍ୟମ, Bluetooth ମେସ, ଏନକ୍ରିପସନ, Nostr ଇଣ୍ଟରନେଟ ସ୍ତର, Tor, Cashu ୱାଲେଟ ଓ ୱାୟାର ଫର୍ମାଟ।",

  "seo.blog.title": "ବ୍ଲଗ — Airhop",
  "seo.faq.title": "ବାରମ୍ବାର ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ — Airhop",
  "seo.faq.description":
    "Airhop ଆପର Bluetooth ମେସ ମେସେଜିଂ, ଏନକ୍ରିପସନ, ଅଫଲାଇନ ପେମେଣ୍ଟ, Nostr ଇଣ୍ଟରନେଟ ସ୍ତର ଓ bitchat ସୁସଙ୍ଗତତା ବିଷୟରେ ଉତ୍ତର।",
  "seo.faq.breadcrumb": "ସାଧାରଣ ପ୍ରଶ୍ନ",

  "seo.brand.title": "ବ୍ରାଣ୍ଡ କିଟ — Airhop",
  "seo.brand.description":
    "Airhop ବ୍ରାଣ୍ଡ କିଟ: ପିକ୍ସେଲ ପକ୍ଷୀ ଚିହ୍ନ, ୱାର୍ଡମାର୍କ, ରଙ୍ଗ ଓ ଟାଇପ ଟୋକେନ, ପ୍ରେସ ସାମଗ୍ରୀ ଓ ପରିଚୟ ଲେଖା।",
  "seo.brand.breadcrumb": "ବ୍ରାଣ୍ଡ କିଟ",

  "seo.privacy.title": "ଗୋପନୀୟତା ନୀତି — Airhop",
  "seo.privacy.description":
    "Airhop ଡାଟା କିପରି ପରିଚାଳନା କରେ: ଆକାଉଣ୍ଟ ନାହିଁ, ସର୍ଭର ନାହିଁ, ଟ୍ରାକିଂ ନାହିଁ। ଆପଣଙ୍କ ପରିଚୟ ଓ ମେସେଜ ଆପଣଙ୍କ ଡିଭାଇସରେ ହିଁ ରହେ।",
  "seo.privacy.breadcrumb": "ଗୋପନୀୟତା ନୀତି",

  "seo.terms.title": "ସେବା ସର୍ତ୍ତାବଳୀ — Airhop",
  "seo.terms.description": "Airhop ଆପ ଓ ୱେବସାଇଟ ବ୍ୟବହାର ପାଇଁ ପ୍ରଯୁଜ୍ୟ ସର୍ତ୍ତାବଳୀ।",
  "seo.terms.breadcrumb": "ସେବା ସର୍ତ୍ତାବଳୀ",

  "seo.notfound.title": "ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ — Airhop",
  "seo.notfound.description": "ଆପଣ ଖୋଜୁଥିବା ପୃଷ୍ଠାଟି ନାହିଁ କିମ୍ବା ଅନ୍ୟତ୍ର ଘୁଞ୍ଚାଯାଇଛି।",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count}ଟି ରିଲେ",
    other: "{count}ଟି ରିଲେ",
  },
  "home.map.locations": {
    one: "{count}ଟି ସ୍ଥାନ",
    other: "{count}ଟି ସ୍ଥାନ",
  },
};

export const locale: Locale = { strings, plurals };

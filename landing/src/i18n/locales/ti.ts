import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "ናብ ቀንዲ ገጽ ተመለስ",
  "common.last_updated": "ናይ መወዳእታ ምሕዳስ: {date}",
  "common.swipe": "ንምርኣይ ስሓቡ",

  "nav.aria": "ቀንዲ",
  "nav.home": "ቀንዲ ገጽ Airhop",
  "nav.skip": "ናብ ትሕዝቶ ሕለፍ",
  "nav.architecture": "ኣወቓቕራ",
  "nav.whitepaper": "ጻዕዳ ወረቐት",
  "nav.faq": "ተደጋገምቲ ሕቶታት",

  "footer.aria": "ታሕተዋይ ክፋል",
  "footer.tagline": "ብሕታዊ ምርኻብ ብመገዲ መርበብ",
  "footer.group.download": "ምውራድ",
  "footer.group.resources": "ምንጭታት",
  "footer.group.social": "ማሕበራዊ",
  "footer.group.legal": "ሕጋዊ",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ኣወቓቕራ",
  "footer.link.brand": "ናውቲ ምልክት",
  "footer.link.blog": "ብሎግ",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "ውዕል ኣጠቓቕማ",
  "footer.link.privacy": "ፖሊሲ ብሕትውና",
  "footer.link.license": "ፍቓድ ፕሮጀክት",
  "footer.credit": "© {author} ምስ {heart} ሰሪሖምዎ",

  "settings.language.label": "ቋንቋ",
  "settings.language.suggestion": "ነዚ ገጽ ብትግርኛ ርኣይዎ",
  "settings.language.dismiss": "ዕጸው",
  "settings.theme.group": "ቴማ ሕብሪ",
  "settings.theme.light": "ብሩህ ቴማ",
  "settings.theme.dark": "ጸልማት ቴማ",

  "home.hero.release": "ናይ መወዳእታ ሕታም",
  "home.hero.title": "ብዘይ ኢንተርነት ዝሰርሕ መልእኽቲ።",
  "home.hero.body":
    "ኣብ ቀረባ ዘለዉ ስልክታት መርበብ Bluetooth ይፈጥሩ፣ መልእኽትታትኩም ድማ ካብ ጫፍ ክሳብ ጫፍ ተመስጢሮም የመሓላልፉ። {no_servers}፣ {no_accounts}፣ {no_tracking}።",
  "home.hero.body.no_servers": "ሰርቨር የለን",
  "home.hero.body.no_accounts": "ሕሳብ የለን",
  "home.hero.body.no_tracking": "ክትትል የለን",
  "home.hero.download": "ኣፕ ኣውርድ",
  "home.hero.group.mobile": "ሞባይል",
  "home.hero.group.other": "ካልኦት",
  "home.hero.option.zapstore": "ኣብ Nostr ዝተኸተመ",
  "home.hero.option.apk": "ቀጥታ ምውራድ",
  "home.hero.option.soon": "ቀልጢፉ ክመጽእ እዩ",
  "home.hero.option.relay": "መመሓላለፊ መሳርሒ",
  "home.hero.badges": "ፍቓድ MIT · ነጻን ክፉት ምንጭን · ምስ bitchat ይሰርሕ",

  "home.about.eyebrow": "Airhop እንታይ እዩ",
  "home.about.title": "መብዛሕትኦም ኣፕታት ኣብ ማእከላዊ ሰርቨር ይምርኮሱ።",
  "home.about.sub":
    "ሰርቨር ክስለ፣ ክዕጾ ወይ ክእገድ ይኽእል። Airhop ሰርቨር የብሉን፣ ስለዚ ጸቕጢ ዝግበሮ ኩባንያ ወይ ዝዕጾ ኣገልግሎት የለን።",
  "home.about.card": "ቴክኒካዊ መግለጺ",
  "home.about.link.mesh": "መርበብ Bluetooth Low Energy",
  "home.about.link.wire_protocol": "ፕሮቶኮል ምልውዋጥ",
  "home.about.link.security_model": "ሞዴል ድሕንነቱ",
  "home.about.body.built":
    "Airhop ኣብ ዝተፈላለዩ መድረኻት ዝሰርሕ፣ ብመገዲ {mesh} ካብ ሰብ ናብ ሰብ ዝተመስጠረ መልእኽትታት ዘመሓላልፍ ክፉት ምንጪ ኣፕ እዩ። ኣብ መሰረት {bitchat} ዝተሃንጸ ኮይኑ፣ ነቲ {wire_protocol} ከምኡ እውን {security_model} ዳግማይ ይጥቀመሉ። ብዘይ ዋላ ሓንቲ ምትእስሳር ኢንተርነት ይሰርሕ፣ መልእኽትታት ድማ ብኣውቶማቲክ ብመገዲ ኣብ ቀረባ ዘለዉ መሳርሒታት ይመሓላለፉ (ኣብ ውሽጢ ህንጻ ንነፍሲ ወከፍ ስጉምቲ ጋዳ 30 ክሳብ 50 ሜትሮ፣ ኣብ ክፉት ቦታ ድማ ዝያዳ)፣ ክሳብ 7 ስጉምትታት።",
  "home.about.body.identity":
    "መንነትኩም ኣብ መሳርሒኹም ዝፍጠር፣ ኣብ {ios_keychain} ወይ {android_keystore} ዝዕቀብ ጽምዲ መፍትሕታት {ed25519} እዩ። ሕሳብ የለን፣ ምዝገባ የለን፣ ንዝኾነ ሰርቨር ዝትንክፍ ነገር እውን የለን፤ ስለዚ ኣፕ ምስ ደምሰስኩም ናባኹም ዝመርሕ ዋላ ሓደ ኣሰር ኣይተርፍን።",
  "home.about.body.crypto":
    "ነፍሲ ወከፍ ምትእስሳር ንዝተረጋገጸ ምልላይ ፕሮቶኮል {noise} ይጥቀም። ኣብ ግዜኡ ዝልውወጡ ቀጥታዊ መልእኽትታት ስልቲ {ratchet} ይጥቀሙ፣ ስለዚ ደሓር ዝሰለኸ መፍትሕ ነቶም ድሮ ዝተሰዱ መልእኽትታት ክኸፍቶም ኣይክእልን። ህጹጽ ምጽራግ ንኹሎም መፍትሕታትን መልእኽትታትን ኣብ ትሕቲ ሓንቲ ካልኢት የዕንዎም።",
  "home.about.body.internet":
    "ንስኹምን ርክብኩምን ካብ ክሊ Bluetooth ወጻኢ ምስ እትኾኑ፣ ናይ {nostr} ሪለያት ከም ድልድል ኢንተርነት ኮይኖም የገልግሉ፣ ብቕዲ {nip17} ከም ህያብ ዝተጠቕለሉ ቀጥታዊ መልእኽትታት ብምጥቃም፤ ስለዚ ክልቴኹም ኣብ መስመር ኣብ እትህልዉሉ ግዜ መርበብ ናብ ኩሉ ዓለም ይዝርጋሕ። ደገፍ {tor} ኣብ iOS ከምኡ እውን Android ኣሎ፣ ብመገዲ {arti}፣ ምስ ድልድላት {obfs4}፣ {snowflake} ከምኡ እውን {webtunnel} ነቶም Tor ዝዓግቱ ኔትዎርካት።",
  "home.about.optional.title": "Airhop ከተብርሕዎም እትኽእሉ ኣማራጺ ባህርያት ኣለውዎ:",
  "home.about.optional.payments.label": "ብዘይ ኢንተርነት ክፍሊት:",
  "home.about.optional.payments.body":
    "ፕሮቶኮል {cashu} {ecash} ተጠቒምኩም ብመገዲ መርበብ ክፍሊት ስደዱን ተቐበሉን።",
  "home.about.body.compatible":
    "Airhop ኣብ ደረጃ ፕሮቶኮል ምስ bitchat ይሰማማዕ። ኣብ ሓደ መርበብ ዘለዉ መሳርሒ Airhop ከምኡ እውን መሳርሒ bitchat ብኣውቶማቲክ ይረኣኣዩ፣ ብዘይ ዋላ ሓንቲ ምድላው ድማ መልእኽትታት ክለዋወጡ ይኽእሉ።",

  "home.situations.eyebrow": "ኣብ ዘድልየኩም ግዜ",
  "home.situations.title": "ኔትዎርክ ንዝወደቐሉ መዓልቲ።",
  "home.situations.sub":
    "ባህርያዊ ሓደጋታት፣ ምቁራጽ ኢንተርነት፣ ሰፊሕ ተቓውሞታት፣ ወይ ካብ ሽፋን ወጻኢ ዝሓለፈ ልሙድ ቀዳመ ሰንበት።",
  "home.situations.disaster.label": "ሓደጋ",
  "home.situations.disaster.line":
    "ኣንቴናታት ወዲቖም። ኣብ ሰሌዳ ዝተለጠፈ ምልክታ ንዝሓለፈ ዘበለ ይበጽሕ።",
  "home.situations.offgrid.label": "ካብ ኔትዎርክ ርሒቑ",
  "home.situations.offgrid.line": "ኣብ መገዲ ካልኣይ መዓልቲ። ናይ መወዳእታ ምልክት ትማሊ ጠፊኡ።",
  "home.situations.protest.label": "ተቓውሞ",
  "home.situations.protest.line":
    "ኣብ በራሪ ወረቐት ዘሎ QR ኮድ ንሰልፊ ዝኸውን ዝተመስጠረ ቻነል ይኸፍት።",
  "home.situations.festival.label": "ፈስቲቫል",
  "home.situations.festival.line":
    "ኣብቲ ቦታ ምልክት የለን። መልእኽትታት ብመገዲ ስልክታት ዘይንፈልጦም ሰባት ይሰግሩ።",

  "home.showcase.eyebrow": "ኣፕ ርኣዩ",
  "home.showcase.title": "ልሙድ መልእኽቲ ኣፕ፣ ብዘይ ኢንተርነት።",
  "home.showcase.sub":
    "ዕላላት፣ ቻነላት፣ ቦርሳ ከምኡ እውን መንነት። ኣብ ላዕሊ ልሙድ፣ ኣብ ትሕቲ ድማ መርበብ ነቲ ስራሕ ይሰርሕ።",
  "home.showcase.mesh.title": "መርበብ",
  "home.showcase.mesh.caption":
    "ኣብ ቀረባ ዘሎ ኩሉ ሰብ፣ ብመሰረት ቀረባነቱ ተሰሪዑ። መጀመርታ ሰብ ምውሳኽ ኣየድልን።",
  "home.showcase.mesh.alt":
    "ገጽ «መርበብ» ናይ Airhop ኣፕ፣ ኣብ ቀረባ ዘለዉ ኣርባዕተ ሰባት ብመሰረት ሓይሊ ምልክት ኣብ ራዳር ተሰሪዖም የርኢ።",
  "home.showcase.chats.title": "ዕላላት",
  "home.showcase.chats.caption":
    "ልሙድ ዕላላት። ነፍሲ ወከፍ መልእኽቲ ዘመሓላልፉ ስልክታት ክኸፍትዎ ኣይክእሉን።",
  "home.showcase.chats.alt":
    "ኣብ እዋን ምቁራጽ ኤሌክትሪክ ኣብ Airhop ዝተኻየደ ቀጥታዊ ዕላል፣ ብሰለስተ ስልክታት ዝተመሓላለፈ።",
  "home.showcase.channels.title": "ቻነላት",
  "home.showcase.channels.caption":
    "ከም ሓደ ጎደና ዝንእሱ ወይ ከም ክልል ዝሰፍሑ ህዝባዊ ክፍልታት፣ ኣብኡ ንዘሎ ዝኾነ ሰብ ክፉታት።",
  "home.showcase.channels.alt":
    "ገጽ «ዕላላት» ናይ Airhop ኣፕ፣ ንጎደና፣ ከባቢ፣ ከተማ ከምኡ እውን ክልል ዝተሓጽሩ ህዝባዊ ቻነላት ዝዝርዝር።",
  "home.showcase.wallet.title": "ቦርሳ",
  "home.showcase.wallet.caption":
    "ክልቲኡ ስልኪ ኣብ መስመር ከይሃለወ፣ ብመገዲ Bluetooth ecash ነቲ ጥቓኹም ዘሎ ሰብ ሃቡ።",
  "home.showcase.wallet.alt":
    "ገጽ ቦርሳ ናይ Airhop ኣፕ፣ ብመገዲ Bluetooth ክስደድ ዝኽእል ናይ ecash ዘሎ ገንዘብ የርኢ።",
  "home.showcase.identity.title": "መንነት",
  "home.showcase.identity.caption":
    "ምዝገባ የለን፣ ቁጽሪ ስልኪ የለን፣ ኢመይል የለን። ኣብ ስልክኹም ጥራይ ዝነብር መፍትሕ ጥራይ።",
  "home.showcase.identity.alt":
    "ገጽ ፕሮፋይል ናይ Airhop ኣፕ፣ ብዘይ ሕሳብ ኣብ መሳርሒ ዝተፈጥረ መንነት የርኢ።",

  "home.how.eyebrow": "ከመይ ይሰርሕ",
  "home.how.title": "መርበብ ባዕሉ ይቐውም።",
  "home.how.sub":
    "ኣብ ቀረባ ዘለዉ መሳርሒታት ብመገዲ Bluetooth ባዕሉ ዝሕወ መርበብ ይፈጥሩ። ኢንተርነት ምስ ዝህሉ፣ ናይ Nostr ሪለያት የስፍሕዎ፣ ዝኾነ ሰብ ዝቆጻጸሮ መሰረተ ልምዓት ከይሃለወ።",
  "home.how.discover.title": "ምርካብ",
  "home.how.discover.line":
    "Airhop ወይ bitchat ዘለዎም ስልክታት ብመገዲ Bluetooth ብኣውቶማቲክ ይረኣኣዩ። ምጽማድ የለን፣ ምድላው የለን።",
  "home.how.relay.title": "ምምሕልላፍ",
  "home.how.relay.line":
    "መልእኽቲ ካብ ስልኪ ናብ ስልኪ ይሰግር፣ ክሳብ 7 ስጉምትታት። ኣብ መንጎ ዘለዉ ስልክታት እንታይ ከም ዝሰከሙ ፈጺሞም ኣይርእዩን።",
  "home.how.reach.title": "ናብ ርሑቕ ምብጻሕ",
  "home.how.reach.line":
    "ኢንተርነት ምስ ዝህሉ፣ ናይ Nostr ሪለያት ነቲ ሓደ ዕላል ናብ ርሑቕ የብጽሕዎ፣ ከም ኣማራጺ ብመገዲ Tor።",
  "home.how.diagram": "መርበብ BLE · ከባብያዊ ኔትዎርክ ካብ ሰብ ናብ ሰብ",
  "home.how.legend.node": "መሳርሒ መርበብ BLE (ካብ መስመር ወጻኢ)",
  "home.how.legend.relay": "ብብዙሕ ስጉምቲ ምምሕልላፍ (ብመገዲ Noise XX ዝተመስጠረ)",
  "home.how.legend.bitchat": "ኣብ ሓደ መርበብ ምስ bitchat ዝሰማማዕ",
  "home.how.legend.nostr": "ድልድል Nostr (ኢንተርነት፣ ኣብ መስመር ከሎ)",

  "home.map.aria": "ቦታታት ናይ Nostr ሪለያት ዘርኢ ካርታ ዓለም",
  "home.map.summary": "ድልድል Nostr · ኣብ ዓለም {relays} ኣብ {locations}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "እንታይ ይገብር",
  "home.features.title": "ሓቀኛ መልእኽቲ ኣፕ እዩ፣ መርኣያ ኣይኮነን።",
  "home.features.sub":
    "ዕላል፣ መንነት፣ ኔትዎርክ ከምኡ እውን ገንዘብ። ኩሉ ብዘይ ምልክት፣ ብዘይ ሕሳብ፣ ኣብ ማእከል ድማ ዋላ ሓንቲ ከይሃለወ ንኽሰርሕ ዝተሃንጸ።",

  "home.features.messaging.title": "መልእኽቲ",
  "home.features.messaging.summary":
    "መልእኽቲ ኣፕ ዘለዎ ኩሉ፣ ብድሕሪኡ ዋላ ሓንቲ መሰረተ ልምዓት ከይሃለወ።",
  "home.features.messaging.dms.name": "ብሕታዊ ቀጥታዊ መልእኽትታት",
  "home.features.messaging.dms.line":
    "ካብ ጫፍ ክሳብ ጫፍ ዝተመስጠረ፣ ምስ ሓበሬታ ምብጻሕን ምንባብን።",
  "home.features.messaging.groups.name": "ብሕታዊ ቻነላትን ጉጅለታትን",
  "home.features.messaging.groups.line":
    "ንሓደ ክፍሊ መዕደሚ ሊንክ፣ ወይ ክሳብ 64 ኣባላት ዘለዎ ዝተኸተመ ዝርዝር።",
  "home.features.messaging.location.name": "ቻነላት ቦታ",
  "home.features.messaging.location.line":
    "ምስ ሓደ ቦታ ዝተኣሳሰሩ ክፍልታት፣ ካብ ሓደ ጎደና ክሳብ ክልል።",
  "home.features.messaging.board.name": "ሰሌዳ ምልክታ",
  "home.features.messaging.board.line": "ክሳብ 7 መዓልትታት ኣብ ሓደ ቦታ ዝጸንሑ ምልክታታት።",
  "home.features.messaging.files.name": "ስእልታት፣ ቪድዮን ፋይላትን",
  "home.features.messaging.files.line": "ዝኾነ ቅርጺ፣ ክሳብ 1 MiB፣ ብዘይ ምልክት።",
  "home.features.messaging.notes.name": "መልእኽትታት ድምጺ",
  "home.features.messaging.notes.line": "ዝተቐድሐ ድምጺ፣ ኣንፈት ካብ ምጽሓፍ ዝቐልጠፈ።",
  "home.features.messaging.voice.name": "ቀጥታ ድምጽን ቪድዮን",
  "home.features.messaging.voice.line":
    "ንምዝራብ ማይክ ሓዙ፣ ወይ ቀጥታ ቪድዮ ኣሰራጭዉ፣ ኣብ ቀረባ ንዘሎ ዝኾነ ሰብ።",
  "home.features.messaging.ring.name": "ቃጭል",
  "home.features.messaging.ring.line":
    "ኣብ ቀረባ ዘለዉ ርክብኩም መልእኽትታቶም ምእንቲ ክርእዩ ስልኮም ቃጭል ከም ዝብል ግበሩ።",
  "home.features.messaging.forward.name": "ዕቀባን ምብጻሕን",
  "home.features.messaging.forward.line":
    "ዕጹው ኮይኑ ብሓደ ኣብ ቀረባ ዘሎ ስልኪ ይስከም፣ ናብ ተቐባሊ ክሳብ ዝበጽሕ።",

  "home.features.identity.title": "መንነት",
  "home.features.identity.summary": "ዝምዝገብ ነገር የለን፣ ዝውረስ ነገር የለን።",
  "home.features.identity.keys.name": "መንነት ብጽምዲ መፍትሕታት",
  "home.features.identity.keys.line":
    "ኣብዚ ስልኪ ዝፍጠር፣ ኣብ መኽዘን መፍትሕታት ናይቲ መሳርሒ ዝዕቀብ።",
  "home.features.identity.names.name": "ንሰብ ዝንበቡ ኣስማት",
  "home.features.identity.names.line": "ካብ መፍትሕኩም ዝውጹ፣ ፈጺሞም ዘይምረጹ ወይ ዘይምዝገቡ።",
  "home.features.identity.qr.name": "ርክባት ብመገዲ QR",
  "home.features.identity.qr.line": "ሓደ ምንባብ ስሞም ጥራይ ዘይኮነስ መፍትሕታቶም እውን የምጽእ።",
  "home.features.identity.forward.name": "ድሕንነት ዝሓለፉ መልእኽትታት",
  "home.features.identity.forward.line": "ዝሰለኸ መፍትሕ ዝሓለፉ መልእኽትታት ክኸፍት ኣይክእልን።",
  "home.features.identity.move.name": "ናብ ሓድሽ ስልኪ ምስግጋር",
  "home.features.identity.move.line":
    "ዕላላትን ቦርሳን ይሰጋገሩ፣ ድሕሪኡ እቲ ኣረጊት ስልኪ ባዕሉ ይጽረግ።",
  "home.features.identity.panic.name": "ህጹጽ ምጽራግ",
  "home.features.identity.panic.line":
    "ኩሎም መፍትሕታትን መልእኽትታትን ኣብ ትሕቲ ሓንቲ ካልኢት ይዓንዩ።",

  "home.features.networking.title": "ኔትዎርክ",
  "home.features.networking.summary": "ስልክታት ባዕሎም እዮም እቲ ኔትዎርክ።",
  "home.features.networking.mesh.name": "መርበብ Bluetooth",
  "home.features.networking.mesh.line":
    "ብዘይ ኢንተርነት፣ ብዘይ ራውተር፣ ኣብቶም ሰባት ድሮ ዘለዉዎም ስልክታት።",
  "home.features.networking.hops.name": "ብብዙሕ ስጉምቲ ምምሕልላፍ",
  "home.features.networking.hops.line":
    "ነፍሲ ወከፍ ስልኪ መልእኽትታት የመሓላልፍ፣ ክሳብ 7 ስጉምትታት።",
  "home.features.networking.wifi.name": "ቅልጡፍ መገዲ Wi-Fi",
  "home.features.networking.wifi.line":
    "ኣብ መንጎ ክልተ Android ወይ ክልተ iPhone ዝቐልጠፈ ምስግጋር።",
  "home.features.networking.lan.name": "ከባብያዊ ኔትዎርክ",
  "home.features.networking.lan.line":
    "ሓባራዊ Wi-Fi ወይ ሆትስፖት፣ iPhone ከምኡ እውን Android ብሓባር።",
  "home.features.networking.bridge.name": "ድልድል መርበብ",
  "home.features.networking.bridge.line":
    "ህዝባዊ ዕላልኩም ምስ ካብ ሽፋን ወጻኢ ዘለዉ ሰባት ብመገዲ ኢንተርነት የራኽብ።",
  "home.features.networking.bitchat.name": "ምስ bitchat ዝሰማማዕ",
  "home.features.networking.bitchat.line":
    "ክልቲኦም ኣፕታት ብዘይ ምድላው ናብ ሓደ መርበብ ይጽንበሩ።",

  "home.features.internet.title": "ኢንተርነት",
  "home.features.internet.summary": "ተወሳኺ እምበር፣ ግዴታ ኣይኮነን።",
  "home.features.internet.nostr.name": "Nostr ከም መተካእታ",
  "home.features.internet.nostr.line":
    "ቀጥታዊ መልእኽትታትን ቻነላት ቦታን ካብ ክሊ ሬድዮ ንላዕሊ እውን ይቕጽሉ።",
  "home.features.internet.relays.name": "ምርካብ ናይ ቦታ ሪለያት",
  "home.features.internet.relays.line": "300+ ናጻን ህዝባዊን ሪለያት፣ ሓደ እኳ ናትና ኣይኮነን።",
  "home.features.internet.gateway.name": "ኣፍደገ ኢንተርነት",
  "home.features.internet.gateway.line":
    "ኣብ ቀረባ ዘሎ ካብ መስመር ወጻኢ ስልኪ ናብ ቻነላት ቦታ ምእንቲ ክበጽሕ፣ ምትእስሳርኩም ኣለቅሑ።",
  "home.features.internet.tor.name": "ውህደት Tor",
  "home.features.internet.tor.line":
    "ኣብ ክልቲኡ መድረኽ ብመገዲ Tor ይሓልፍ፣ ስለዚ ሪለያት ፈጺሞም IP ኣድራሻኹም ኣይርእዩን።",

  "home.features.optional.title": "ኣማራጺ",
  "home.features.optional.summary": "ብመበገሲ ጠፊኡ። ምስ ደለኹም ይበርህ።",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "ክልቲኡ ስልኪ ኣብ መስመር ከይሃለወ ነቲ ጥቓኹም ዘሎ ሰብ ክፈሉ።",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "ብመገዲ ኔትዎርክ Lightning ብቢትኮይን ምልኡ ወይ ኣውጽኡ።",
  "home.features.optional.nutzaps.name": "Nutzap",
  "home.features.optional.nutzaps.line":
    "ንሓደ ርክብ Nostr ክፈሉ፣ ንሶም ጥራይ ክጥቀምሉ ምእንቲ ኣብ መፍትሖም ዝተቖልፈ።",
  "home.features.optional.recovery.name": "ምምላስ ቦርሳ",
  "home.features.optional.recovery.line": "12 ቃላት ዘሎ ገንዘብኩም ኣብ ሓድሽ ስልኪ ይመልሱ።",

  "home.compare.eyebrow": "ምንጽጻር",
  "home.compare.title": "ብዘይ ኢንተርነት፣ ብዘይ ተወሳኺ መሳርሒ፣ ክፉት።",
  "home.compare.sub":
    "ኣብዚ ዘሎ ነፍሲ ወከፍ ኣፕ ኣብ ገለ ነገር ጽቡቕ እዩ። ኔትዎርክ ምስ ዘይሰርሕ ዝሰርሑ ግን ገለ ጥራይ እዮም።",
  "home.compare.col.project": "ፕሮጀክት",
  "home.compare.col.transport": "መራኸቢ",
  "home.compare.col.encryption": "ምምስጣር",
  "home.compare.col.offline": "ብዘይ ኢንተርነት ይሰርሕ",
  "home.compare.col.hardware_free": "ብዘይ ተወሳኺ መሳርሒ",
  "home.compare.col.open_source": "ክፉት ምንጪ",
  "home.compare.mark.yes": "እወ",
  "home.compare.mark.no": "ኣይፋል",
  "home.compare.mark.partial": "ብኸፊል፣ ክሊየንታት ክፉት ምንጪ እዮም፣ ሰርቨራት ግን ኣይኮኑን",
  "home.compare.mark.partial_hint": "ክሊየንታት ክፉት ምንጪ እዮም፣ ሰርቨራት ግን ኣይኮኑን",
  "home.compare.transport.servers": "ማእከላዊ ሰርቨራት",
  "home.compare.transport.onion": "ምሕላፍ ብቕዲ ሽጉርቲ (መሳርሒታት ኣገልግሎት)",
  "home.compare.transport.nostr": "ናይ Nostr ሪለያት",
  "home.compare.transport.lora": "ሬድዮ LoRa",
  "home.compare.transport.sub_ghz": "ናይ ኩባንያ ሬድዮ sub-GHz",

  "home.explore.eyebrow": "ክፉትን ቅኑዕን",
  "home.explore.title": "ኣብዚ ዝተጠቕሰ ኩሉ ክረጋገጽ ይኽእል።",
  "home.explore.sub":
    "ኮድ፣ ፕሮቶኮልን መደባትን ንህዝቢ ክፉታት እዮም። ድሩትነታት እውን ከምኡ። ቃልና ቅድሚ ምእማንኩም ባዕልኹም ኣረጋግጹ።",
  "home.explore.audit.chip": "ኦዲት ኣብ ምጽባይ",
  "home.explore.audit.headline": "Airhop ገና ናይ ደገ ኦዲት ድሕንነት ኣይተገብረሉን።",
  "home.explore.audit.body":
    "{headline} ኩሉ ኮድ ቅድሚ ምዝርጋሑ ብውልቂ ይግምገም፣ ብመገዲ {review} ድማ ይሓልፍ፤ እቲ ዝጥቀመሉ ቤተ መጻሕፍቲ ምምስጣር ድማ ብትካል Cure53 ኦዲት ተገይሩሉ እዩ፣ እዚ ግን ንኣፕ ባዕሉ ዝምልከት ወግዓዊ ኦዲት ኣይትክኦን። ንሕታም {version} ኦዲት ተመዲቡ ኣሎ። ክሳብ ሽዑ ንተኣፋፊ ኣጠቓቕማ ኣይትምርኮሱሉ።",
  "home.explore.audit.link.review": "ወኪል ገምጋም ድሕንነት",
  "home.explore.source.title": "ምንጪ ኮድ",
  "home.explore.source.desc":
    "ኩሉ ኣብ GitHub ብፍቓድ MIT። ጸገማት፣ pull requests ከምኡ እውን ዘተታት ክፉታት እዮም።",
  "home.explore.protocol.title": "መግለጺ ፕሮቶኮል",
  "home.explore.protocol.desc":
    "ልክዕ ቅርጺ ምትሕልላፍ፣ UUID ናይ BLE ከምኡ እውን ቀወምቲ፣ ምስ bitchat ዝተኻፈሉ።",
  "home.explore.architecture.title": "ኣወቓቕራ",
  "home.explore.architecture.desc":
    "ምሉእ ቴክኒካዊ መግለጺ፣ «ስደድ» ካብ ምጥዋቕ ክሳብ ኣብ ሬድዮ ዝሓልፉ ባይትታት።",
  "home.explore.roadmap.title": "ካርታ መገዲ",
  "home.explore.roadmap.desc":
    "ዕላማታት ሕታም ካብ v0.5.0 ክሳብ v2.0.0፣ እቲ ዝተመደበ ኦዲት ሓዊሱ።",
  "home.explore.vision.title": "ራእይ",
  "home.explore.vision.desc": "Airhop ስለምንታይ ከም ዘሎ፣ ኣብ ትሕቲ ጸቕጢ ዘይቀያየሩ መትከላቱን።",
  "home.explore.brand.title": "ናውቲ ምልክት",
  "home.explore.brand.desc": "እታ ፒክሰል ዑፍ፣ ቶከናት ሕብርን ፊደልን፣ ናውቲ ሚድያን ልሙድ መግለጺን።",

  "home.contribute.eyebrow": "ነዚ ፕሮጀክት ደግፉ",
  "home.contribute.title": "ናጻን ግሉጽን።",
  "home.contribute.sub":
    "ኣወፈርቲ የለዉን፣ መወዓውዒታት የለን፣ ብኽፍሊት ዝኸውን ደረጃ እውን የለን። ኩሉ ባህርያት ብዝኾነ ኩነታት ነጻ ይጸንሕ፣ እቲ ስራሕ ድማ ብቶም ጠቓሚ ኮይኑ ዝረኸብዎ ሰባት ይምወል።",
  "home.contribute.sponsor.donate": "ሓንሳእ ለግስ",
  "home.contribute.sponsor.github": "ኣብ GitHub ደግፍ",

  "page.architecture.eyebrow": "ሰነዳት",
  "page.architecture.title": "ኣወቓቕራ",
  "page.architecture.toc": "ኣብዚ ገጽ",

  "page.blog.title": "ብሎግ",
  "page.blog.meta": "ብዛዕባ ኔትዎርክ፣ ምምስጣር፣ ብዘይ ኢንተርነት ክፍሊትን ሬድዮን ዝተጻሕፉ ጽሑፋት።",
  "page.blog.back": "ናብ ብሎግ ተመለስ",

  "page.faq.eyebrow": "ተደጋገምቲ ሕቶታት",
  "page.faq.title": "ብተደጋጋሚ ዝሕተቱ ሕቶታት",
  "page.faq.meta": "ብዛዕባ Airhop ልሙዳት ሕቶታት።",
  "page.faq.contact":
    "ኣብዚ መልሲ ዘይረኸቡ ሕቶታት ናብ {email} ክትሰዱ፣ ወይ ኣብ {github} ዘተ ብምኽፋት ከተልዕሉ ትኽእሉ ኢኹም።",

  "page.brand.eyebrow": "ምልክት",
  "page.brand.title": "ናውቲ ምልክት",
  "page.brand.meta":
    "Airhop ኣብ ጽሑፍ፣ ኣብ ዝርዝር ድኳን፣ ኣብ ዘረባ ወይ ኣብ README ንምጥቃስ ዝሕግዙ ናውትን ሕግታትን። ንመወከሲን ንሚድያን ብነጻ ክትጥቀሙሉ ትኽእሉ።",

  "page.legal.eyebrow": "ሕጋዊ",
  "page.privacy.title": "ፖሊሲ ብሕትውና",
  "page.terms.title": "ውዕል ኣጠቓቕማ",

  "page.notfound.title": "ገጽ ኣይተረኽበን",
  "page.notfound.body": "እትደልይዎ ገጽ የለን ወይ ናብ ካልእ ቦታ ተሰጋጊሩ እዩ።",

  "page.english_only": "እዚ ገጽ ብእንግሊዝኛ ጥራይ እዩ ዘሎ።",

  "seo.breadcrumb.home": "ቀንዲ ገጽ",

  "seo.home.title": "Airhop — ብሕታዊ፣ ብዘይ ኢንተርነት ዝሰርሕ መልእኽቲ ኣፕ",
  "seo.home.description":
    "ኣብ iOS ከምኡ እውን Android ብሕታዊ መልእኽቲ ካብ ሰብ ናብ ሰብ። ብዘይ ኢንተርነት፣ ብዘይ ሰርቨር፣ ብዘይ ሕሳብ። ኣብ ዝኾነ ቦታ ብመገዲ መርበብ Bluetooth ተራኸቡ።",

  "seo.architecture.title": "ኣወቓቕራ — Airhop",
  "seo.architecture.description":
    "Airhop ከመይ ከም ዝሰርሕ ካብ ላዕሊ ክሳብ ታሕቲ: መንነት፣ ምምራጽ መራኸቢ፣ መርበብ Bluetooth፣ ምምስጣር፣ ደረጃ ኢንተርነት፣ Tor፣ ብዘይ ኢንተርነት ዝሰርሕ ecash ከምኡ እውን ምስ bitchat ዝሰማማዕ ቅርጺ ምትሕልላፍ።",
  "seo.architecture.breadcrumb": "ኣወቓቕራ",
  "seo.architecture.headline": "ኣወቓቕራ Airhop",
  "seo.architecture.summary":
    "ምሉእ ቴክኒካዊ መግለጺ ናይ Airhop: መንነት፣ መራኸብታት፣ መርበብ Bluetooth፣ ምምስጣር፣ ደረጃ ኢንተርነት Nostr፣ Tor፣ ቦርሳ Cashu ከምኡ እውን ቅርጺ ምትሕልላፍ።",

  "seo.blog.title": "ብሎግ — Airhop",
  "seo.faq.title": "ብተደጋጋሚ ዝሕተቱ ሕቶታት — Airhop",
  "seo.faq.description":
    "ብዛዕባ መልእኽቲ ብመርበብ Bluetooth ናይ Airhop፣ ምምስጣር፣ ብዘይ ኢንተርነት ክፍሊት፣ ደረጃ ኢንተርነት Nostr ከምኡ እውን ምስ bitchat ምስምማዕ መልስታት።",
  "seo.faq.breadcrumb": "ተደጋገምቲ ሕቶታት",

  "seo.brand.title": "ናውቲ ምልክት — Airhop",
  "seo.brand.description":
    "ናውቲ ምልክት Airhop: ምልክት ፒክሰል ዑፍ፣ ስም ብፊደል፣ ቶከናት ሕብርን ፊደልን፣ ናውቲ ሚድያን ልሙድ መግለጺን።",
  "seo.brand.breadcrumb": "ናውቲ ምልክት",

  "seo.privacy.title": "ፖሊሲ ብሕትውና — Airhop",
  "seo.privacy.description":
    "Airhop ሓበሬታ ከመይ ከም ዝሕዝ: ሕሳብ የለን፣ ሰርቨር የለን፣ ክትትል የለን። መንነትኩምን መልእኽትታትኩምን ኣብ መሳርሒኹም ይጸንሑ።",
  "seo.privacy.breadcrumb": "ፖሊሲ ብሕትውና",

  "seo.terms.title": "ውዕል ኣጠቓቕማ — Airhop",
  "seo.terms.description": "ኣጠቓቕማ ኣፕን ወብሳይትን Airhop ዝገዝእ ውዕል።",
  "seo.terms.breadcrumb": "ውዕል ኣጠቓቕማ",

  "seo.notfound.title": "ገጽ ኣይተረኽበን — Airhop",
  "seo.notfound.description": "እትደልይዎ ገጽ የለን ወይ ናብ ካልእ ቦታ ተሰጋጊሩ እዩ።",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} ሪለይ",
    other: "{count} ሪለያት",
  },
  "home.map.locations": {
    one: "{count} ቦታ",
    other: "{count} ቦታታት",
  },
};

export const locale: Locale = { strings, plurals };

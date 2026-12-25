import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "હોમ પર પાછા જાઓ",
  "common.last_updated": "છેલ્લું અપડેટ: {date}",
  "common.swipe": "જોવા માટે સ્વાઇપ કરો",

  "nav.aria": "મુખ્ય",
  "nav.home": "Airhop હોમ",
  "nav.skip": "સામગ્રી પર જાઓ",
  "nav.architecture": "આર્કિટેક્ચર",
  "nav.whitepaper": "વ્હાઇટપેપર",
  "nav.faq": "સામાન્ય પ્રશ્નો",

  "footer.aria": "ફૂટર",
  "footer.tagline": "ખાનગી મેશ સંચાર",
  "footer.group.download": "ડાઉનલોડ",
  "footer.group.resources": "સંસાધનો",
  "footer.group.social": "સોશિયલ",
  "footer.group.legal": "કાનૂની",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "આર્કિટેક્ચર",
  "footer.link.brand": "બ્રાન્ડ કિટ",
  "footer.link.blog": "બ્લૉગ",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "સેવાની શરતો",
  "footer.link.privacy": "ગોપનીયતા નીતિ",
  "footer.link.license": "પ્રોજેક્ટ લાઇસન્સ",
  "footer.credit": "© {author} દ્વારા {heart} સાથે બનાવેલ",

  "settings.language.label": "ભાષા",
  "settings.language.suggestion": "આ પેજ ગુજરાતીમાં જુઓ",
  "settings.language.dismiss": "બંધ કરો",
  "settings.theme.group": "રંગ થીમ",
  "settings.theme.light": "લાઇટ થીમ",
  "settings.theme.dark": "ડાર્ક થીમ",

  "home.hero.release": "નવીનતમ રિલીઝ",
  "home.hero.title": "ઇન્ટરનેટ વિના કામ કરતી સંદેશ સેવા.",
  "home.hero.body":
    "નજીકના ફોન મળીને Bluetooth મેશ બનાવે છે અને તમારા સંદેશા એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ રીતે આગળ મોકલે છે. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "કોઈ સર્વર નહીં",
  "home.hero.body.no_accounts": "કોઈ એકાઉન્ટ નહીં",
  "home.hero.body.no_tracking": "કોઈ ટ્રૅકિંગ નહીં",
  "home.hero.download": "ઍપ ડાઉનલોડ કરો",
  "home.hero.group.mobile": "મોબાઇલ",
  "home.hero.group.other": "અન્ય",
  "home.hero.option.zapstore": "Nostr પર સહી કરેલ",
  "home.hero.option.apk": "સીધું ડાઉનલોડ",
  "home.hero.option.soon": "ટૂંક સમયમાં",
  "home.hero.option.relay": "રેડિયો નોડ",
  "home.hero.badges": "MIT લાઇસન્સ · મફત અને ઓપન સોર્સ · bitchat સાથે કામ કરે છે",

  "home.about.eyebrow": "Airhop શું છે",
  "home.about.title": "મોટાભાગની ઍપ કેન્દ્રીય સર્વર પર આધાર રાખે છે.",
  "home.about.sub":
    "સર્વર પર નજર રાખી શકાય, તેને બંધ કરાવી શકાય કે બ્લૉક કરી શકાય. Airhop પાસે સર્વર જ નથી, તેથી દબાણ કરવા માટે કોઈ કંપની નથી અને બંધ કરવા માટે કોઈ સેવા નથી.",
  "home.about.card": "ટેક્નિકલ ઝાંખી",
  "home.about.link.mesh": "Bluetooth Low Energy મેશ",
  "home.about.link.wire_protocol": "વાયર પ્રોટોકૉલ",
  "home.about.link.security_model": "સુરક્ષા મોડેલ",
  "home.about.body.built":
    "Airhop {mesh} પર એન્ક્રિપ્ટેડ પીઅર-ટુ-પીઅર સંદેશા માટેની ઓપન સોર્સ, ક્રોસ-પ્લેટફોર્મ ઍપ છે. તે {bitchat} ના પાયા પર બનેલી છે અને તેનો {wire_protocol} તથા {security_model} ફરી વાપરે છે. તે ઇન્ટરનેટ વિના પૂરેપૂરું કામ કરે છે, અને સંદેશા નજીકના ડિવાઇસ મારફતે આપમેળે આગળ જાય છે (ઘરની અંદર દરેક હૉપમાં આશરે 30 થી 50 મીટર, ખુલ્લામાં વધુ દૂર), વધુમાં વધુ 7 હૉપ સુધી.",
  "home.about.body.identity":
    "તમારી ઓળખ તમારા ડિવાઇસ પર બનેલી {ed25519} કી જોડી છે, જે {ios_keychain} અથવા {android_keystore} માં સંગ્રહિત રહે છે. કોઈ એકાઉન્ટ નથી, કોઈ નોંધણી નથી અને કશું જ કોઈ સર્વરને સ્પર્શતું નથી, તેથી ઍપ ડિલીટ કર્યા પછી તમારી સાથે જોડાય એવું કંઈ બાકી રહેતું નથી.",
  "home.about.body.crypto":
    "દરેક સત્ર પ્રમાણિત હૅન્ડશેક માટે {noise} પ્રોટોકૉલ વાપરે છે. લાઇવ સીધા સંદેશા {ratchet} અલ્ગોરિધમ વાપરે છે, તેથી પછીથી લીક થયેલી કી અગાઉ મોકલેલા સંદેશા ખોલી શકતી નથી. ઇમરજન્સી વાઇપ એક સેકન્ડથી ઓછા સમયમાં બધી કી અને સંદેશા નષ્ટ કરે છે.",
  "home.about.body.internet":
    "જ્યારે તમે અને તમારો સંપર્ક Bluetooth રેન્જની બહાર હો, ત્યારે {nostr} રિલે ઇન્ટરનેટ બ્રિજ તરીકે કામ કરે છે અને {nip17} શૈલીના ગિફ્ટ-રૅપ કરેલા સીધા સંદેશા વાપરે છે, જેથી તમે બંને ઑનલાઇન હો ત્યારે મેશ આખી દુનિયામાં ફેલાય છે. {tor} સપોર્ટ iOS અને Android બંને પર {arti} દ્વારા ઉપલબ્ધ છે, અને Tor ને બ્લૉક કરતા નેટવર્ક માટે {obfs4}, {snowflake} અને {webtunnel} બ્રિજ છે.",
  "home.about.optional.title": "Airhop માં વૈકલ્પિક સુવિધાઓ છે જે તમે ચાલુ કરી શકો છો:",
  "home.about.optional.payments.label": "ઑફલાઇન ચુકવણી:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} પ્રોટોકૉલ વાપરીને મેશ પર ચુકવણી મોકલો અને પ્રાપ્ત કરો.",
  "home.about.body.compatible":
    "Airhop વાયર સ્તરે bitchat સાથે સુસંગત છે. એક જ મેશ પરનું Airhop ડિવાઇસ અને bitchat ડિવાઇસ એકબીજાને આપમેળે શોધી લે છે અને કોઈ સેટઅપ વિના સંદેશાની આપ-લે કરી શકે છે.",

  "home.situations.eyebrow": "જ્યારે જરૂર પડે",
  "home.situations.title": "જે દિવસે નેટવર્ક બંધ પડે, તે દિવસ માટે.",
  "home.situations.sub":
    "કુદરતી આફતો, ઇન્ટરનેટ બ્લૅકઆઉટ, મોટાં વિરોધ પ્રદર્શનો, કે રેન્જની બહારનો એક સામાન્ય વીકએન્ડ.",
  "home.situations.disaster.label": "આફત",
  "home.situations.disaster.line":
    "ટાવર બંધ છે. બોર્ડ પરની નોટિસ ત્યાંથી પસાર થનાર દરેક સુધી પહોંચે છે.",
  "home.situations.offgrid.label": "ઑફ-ગ્રિડ",
  "home.situations.offgrid.line":
    "ટ્રેલ પર બે દિવસ. છેલ્લો સિગ્નલ બાર ગઈકાલે ગાયબ થયો.",
  "home.situations.protest.label": "વિરોધ",
  "home.situations.protest.line":
    "પત્રિકા પરનો QR કોડ કૂચ માટે એન્ક્રિપ્ટેડ ચેનલ ખોલે છે.",
  "home.situations.festival.label": "ઉત્સવ",
  "home.situations.festival.line":
    "મેદાનમાં સિગ્નલ નથી. સંદેશા અજાણ્યા લોકોના ફોન મારફતે આગળ વધે છે.",

  "home.showcase.eyebrow": "ઍપ જુઓ",
  "home.showcase.title": "એક સામાન્ય મેસેન્જર, ઑફલાઇન.",
  "home.showcase.sub":
    "ચેટ, ચેનલ, વૉલેટ અને ઓળખ. ઉપરથી પરિચિત, અને નીચે મેશ બધું કામ કરે છે.",
  "home.showcase.mesh.title": "મેશ",
  "home.showcase.mesh.caption":
    "રેન્જમાં રહેલા બધા લોકો, કોણ કેટલું નજીક છે તે મુજબ ગોઠવાયેલા. કોઈને પહેલાં ઉમેરવાની જરૂર નથી.",
  "home.showcase.mesh.alt":
    "Airhop ઍપની મેશ સ્ક્રીન, જેમાં નજીકના ચાર લોકો સિગ્નલની તાકાત મુજબ રડાર પર ગોઠવાયેલા છે.",
  "home.showcase.chats.title": "ચેટ",
  "home.showcase.chats.caption":
    "સામાન્ય વાતચીત. દરેક સંદેશ આગળ મોકલતા ફોન તેને ખોલી શકતા નથી.",
  "home.showcase.chats.alt":
    "વીજળી ગઈ હોય ત્યારે Airhop માં સીધા સંદેશાની વાતચીત, ત્રણ ફોન મારફતે આગળ મોકલાયેલી.",
  "home.showcase.channels.title": "ચેનલ",
  "home.showcase.channels.caption":
    "એક શેરી જેટલા નાના કે આખા પ્રદેશ જેટલા મોટા જાહેર રૂમ, ત્યાં હાજર દરેક માટે ખુલ્લા.",
  "home.showcase.channels.alt":
    "Airhop ઍપની ચેટ સ્ક્રીન, જેમાં શેરી, પડોશ, શહેર અને પ્રદેશ પૂરતી જાહેર ચેનલની યાદી છે.",
  "home.showcase.wallet.title": "વૉલેટ",
  "home.showcase.wallet.caption":
    "બાજુની વ્યક્તિને Bluetooth પર ecash આપો, બંને ફોન ઑફલાઇન હોય તો પણ.",
  "home.showcase.wallet.alt":
    "Airhop ઍપની વૉલેટ સ્ક્રીન, જેમાં Bluetooth પર મોકલી શકાય એવું ecash બૅલેન્સ દેખાય છે.",
  "home.showcase.identity.title": "ઓળખ",
  "home.showcase.identity.caption":
    "ન સાઇન અપ, ન ફોન નંબર, ન ઇમેઇલ. ફક્ત એક કી, જે માત્ર તમારા ફોન પર રહે છે.",
  "home.showcase.identity.alt":
    "Airhop ઍપની પ્રોફાઇલ સ્ક્રીન, જેમાં કોઈ એકાઉન્ટ વિના ડિવાઇસ પર બનેલી ઓળખ દેખાય છે.",

  "home.how.eyebrow": "તે કેવી રીતે કામ કરે છે",
  "home.how.title": "મેશ જાતે બને છે.",
  "home.how.sub":
    "નજીકના નોડ Bluetooth પર જાતે સુધરતું મેશ બનાવે છે. ઇન્ટરનેટ હોય ત્યારે Nostr રિલે તેને વિસ્તારે છે, અને આ માળખું કોઈના નિયંત્રણમાં નથી.",
  "home.how.discover.title": "શોધ",
  "home.how.discover.line":
    "Airhop કે bitchat ચલાવતા ફોન Bluetooth પર એકબીજાને આપમેળે શોધી લે છે. ન પેરિંગ, ન સેટઅપ.",
  "home.how.relay.title": "આગળ મોકલવું",
  "home.how.relay.line":
    "સંદેશ ફોનથી ફોન સુધી કૂદે છે, વધુમાં વધુ 7 હૉપ. વચ્ચેના ફોન ક્યારેય જોઈ શકતા નથી કે તેઓ શું લઈ જાય છે.",
  "home.how.reach.title": "વધુ દૂર પહોંચ",
  "home.how.reach.line":
    "ઇન્ટરનેટ હોય ત્યારે Nostr રિલે એ જ વાતચીતને વધુ દૂર લઈ જાય છે, ઇચ્છો તો Tor મારફતે.",
  "home.how.diagram": "BLE મેશ · સ્થાનિક પીઅર-ટુ-પીઅર નેટવર્ક",
  "home.how.legend.node": "BLE મેશ નોડ (ઑફલાઇન)",
  "home.how.legend.relay": "અનેક હૉપમાં આગળ મોકલવું (Noise XX એન્ક્રિપ્ટેડ)",
  "home.how.legend.bitchat": "એ જ મેશ પર bitchat સાથે સુસંગત",
  "home.how.legend.nostr": "Nostr બ્રિજ (ઇન્ટરનેટ, ઑનલાઇન હોય ત્યારે)",

  "home.map.aria": "Nostr રિલેનાં સ્થળોનો વિશ્વ નકશો",
  "home.map.summary": "Nostr બ્રિજ · દુનિયાભરમાં {locations} પર {relays}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "તે શું કરે છે",
  "home.features.title": "સાચો મેસેન્જર, ડેમો નહીં.",
  "home.features.sub":
    "ચેટ, ઓળખ, નેટવર્કિંગ અને પૈસા. બધું જ સિગ્નલ વિના, એકાઉન્ટ વિના અને વચ્ચે કોઈ વગર કામ કરવા માટે બનેલું.",

  "home.features.messaging.title": "સંદેશવ્યવહાર",
  "home.features.messaging.summary": "મેસેન્જરમાં હોય તે બધું, પાછળ કોઈ માળખા વિના.",
  "home.features.messaging.dms.name": "ખાનગી સીધા સંદેશા",
  "home.features.messaging.dms.line":
    "એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ, પહોંચ્યાની અને વાંચ્યાની રસીદ સાથે.",
  "home.features.messaging.groups.name": "ખાનગી ચેનલ અને ગ્રુપ",
  "home.features.messaging.groups.line":
    "રૂમ માટે આમંત્રણ લિંક, અથવા 64 સુધીના સભ્યોની સહી કરેલી યાદી.",
  "home.features.messaging.location.name": "સ્થળ ચેનલ",
  "home.features.messaging.location.line":
    "કોઈ સ્થળ સાથે જોડાયેલા રૂમ, એક શેરીથી આખા પ્રદેશ સુધી.",
  "home.features.messaging.board.name": "નોટિસ બોર્ડ",
  "home.features.messaging.board.line": "કોઈ વિસ્તારમાં 7 દિવસ સુધી લગાવેલી નોટિસ.",
  "home.features.messaging.files.name": "ફોટો, વીડિયો અને ફાઇલો",
  "home.features.messaging.files.line":
    "કોઈ પણ ફોર્મેટ, 1 MiB સુધી, સિગ્નલની જરૂર વિના.",
  "home.features.messaging.notes.name": "વૉઇસ નોટ",
  "home.features.messaging.notes.line": "રેકોર્ડ કરેલો અવાજ, રસ્તો લખવા કરતાં ઝડપી.",
  "home.features.messaging.voice.name": "લાઇવ અવાજ અને વીડિયો",
  "home.features.messaging.voice.line":
    "બોલવા માટે માઇક દબાવી રાખો, અથવા રેન્જમાં રહેલા કોઈને પણ લાઇવ વીડિયો બતાવો.",
  "home.features.messaging.ring.name": "ઘંટડી",
  "home.features.messaging.ring.line":
    "નજીકના સંપર્કના ફોનમાં ઘંટડી વગાડો, જેથી તેઓ પોતાના સંદેશા તપાસે.",
  "home.features.messaging.forward.name": "સાચવીને પહોંચાડવું",
  "home.features.messaging.forward.line":
    "સીલબંધ, અને તેમના સુધી પહોંચે ત્યાં સુધી નજીકનો ફોન તેને સાથે લઈ જાય છે.",

  "home.features.identity.title": "ઓળખ",
  "home.features.identity.summary": "નોંધણી માટે કંઈ નહીં, જપ્ત કરવા માટે કંઈ નહીં.",
  "home.features.identity.keys.name": "કી જોડી ઓળખ",
  "home.features.identity.keys.line": "આ ફોન પર બનેલી, OS ના કીચેનમાં સંગ્રહિત.",
  "home.features.identity.names.name": "વાંચી શકાય એવાં નામ",
  "home.features.identity.names.line":
    "તમારી કી પરથી બનેલું, ક્યારેય પસંદ કરેલું કે નોંધાયેલું નહીં.",
  "home.features.identity.qr.name": "QR સંપર્કો",
  "home.features.identity.qr.line":
    "એક સ્કૅનમાં ફક્ત નામ નહીં, તેમની કી પણ આવી જાય છે.",
  "home.features.identity.forward.name": "ફૉરવર્ડ સિક્રસી",
  "home.features.identity.forward.line": "લીક થયેલી કી જૂના સંદેશા ખોલી શકતી નથી.",
  "home.features.identity.move.name": "નવા ફોન પર ટ્રાન્સફર",
  "home.features.identity.move.line":
    "ચેટ અને વૉલેટ નવા ફોન પર જાય છે, પછી જૂનો ફોન પોતાને ભૂંસી નાખે છે.",
  "home.features.identity.panic.name": "ઇમરજન્સી વાઇપ",
  "home.features.identity.panic.line": "દરેક કી અને સંદેશ એક સેકન્ડથી ઓછા સમયમાં નષ્ટ.",

  "home.features.networking.title": "નેટવર્કિંગ",
  "home.features.networking.summary": "ફોન જ નેટવર્ક છે.",
  "home.features.networking.mesh.name": "Bluetooth મેશ",
  "home.features.networking.mesh.line":
    "ન ઇન્ટરનેટ, ન રાઉટર, લોકો પાસે પહેલેથી હોય એવા ફોન પર.",
  "home.features.networking.hops.name": "અનેક હૉપમાં આગળ મોકલવું",
  "home.features.networking.hops.line":
    "દરેક ફોન સંદેશા આગળ મોકલે છે, વધુમાં વધુ 7 હૉપ સુધી.",
  "home.features.networking.wifi.name": "Wi-Fi ઝડપી માર્ગ",
  "home.features.networking.wifi.line":
    "બે Android કે બે iPhone વચ્ચે વધુ ઝડપી ટ્રાન્સફર.",
  "home.features.networking.lan.name": "સ્થાનિક નેટવર્ક",
  "home.features.networking.lan.line":
    "સહિયારું Wi-Fi કે હૉટસ્પૉટ, iPhone અને Android સાથે મળીને.",
  "home.features.networking.bridge.name": "મેશ બ્રિજ",
  "home.features.networking.bridge.line":
    "ઇન્ટરનેટ દ્વારા તમારી જાહેર ચેટને રેન્જ બહારના લોકો સાથે જોડે છે.",
  "home.features.networking.bitchat.name": "bitchat સુસંગત",
  "home.features.networking.bitchat.line":
    "બંને ઍપ કોઈ સેટઅપ વિના એક જ મેશમાં જોડાય છે.",

  "home.features.internet.title": "ઇન્ટરનેટ",
  "home.features.internet.summary": "એક વિસ્તરણ, ક્યારેય ફરજિયાત નહીં.",
  "home.features.internet.nostr.name": "Nostr માર્ગ",
  "home.features.internet.nostr.line":
    "સીધા સંદેશા અને સ્થળ ચેનલ રેડિયો રેન્જની બહાર પણ ચાલુ રહે છે.",
  "home.features.internet.relays.name": "જીઓ-રિલે શોધ",
  "home.features.internet.relays.line":
    "300+ સ્વતંત્ર જાહેર રિલે, તેમાંથી એક પણ અમારું નથી.",
  "home.features.internet.gateway.name": "ઇન્ટરનેટ ગેટવે",
  "home.features.internet.gateway.line":
    "તમારું કનેક્શન આપો, જેથી નજીકનો ઑફલાઇન ફોન સ્થળ ચેનલ સુધી પહોંચી શકે.",
  "home.features.internet.tor.name": "Tor એકીકરણ",
  "home.features.internet.tor.line":
    "બંને પ્લેટફોર્મ પર Tor મારફતે, તેથી રિલે ક્યારેય તમારું IP જોતા નથી.",

  "home.features.optional.title": "વૈકલ્પિક",
  "home.features.optional.summary": "મૂળભૂત રીતે બંધ. તમે ઇચ્છો ત્યારે ચાલુ.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "બાજુની વ્યક્તિને ચૂકવો, બંને ફોન ઑફલાઇન હોય તો પણ.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning નેટવર્ક પર bitcoin માં ટૉપ-અપ કરો કે ઉપાડો.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Nostr સંપર્કને ચૂકવો, તેમની કી સાથે લૉક કરેલું, જેથી ફક્ત તેઓ જ તે વાપરી શકે.",
  "home.features.optional.recovery.name": "વૉલેટ રિકવરી",
  "home.features.optional.recovery.line":
    "12 શબ્દો નવા ફોન પર તમારું બૅલેન્સ પાછું લાવે છે.",

  "home.compare.eyebrow": "સરખામણી",
  "home.compare.title": "ઑફલાઇન, હાર્ડવેર વિના, અને ખુલ્લું.",
  "home.compare.sub":
    "અહીંની દરેક ઍપ કંઈક ને કંઈક સારું કરે છે. નેટવર્ક ન ચાલે ત્યારે તેમાંથી થોડી જ કામ કરે છે.",
  "home.compare.col.project": "પ્રોજેક્ટ",
  "home.compare.col.transport": "માધ્યમ",
  "home.compare.col.encryption": "એન્ક્રિપ્શન",
  "home.compare.col.offline": "ઑફલાઇન ચાલે",
  "home.compare.col.hardware_free": "હાર્ડવેર વિના",
  "home.compare.col.open_source": "ઓપન સોર્સ",
  "home.compare.mark.yes": "હા",
  "home.compare.mark.no": "ના",
  "home.compare.mark.partial": "આંશિક, ક્લાયન્ટ ઓપન સોર્સ છે, સર્વર નહીં",
  "home.compare.mark.partial_hint": "ક્લાયન્ટ ઓપન સોર્સ છે, સર્વર નહીં",
  "home.compare.transport.servers": "કેન્દ્રીય સર્વર",
  "home.compare.transport.onion": "ઓનિયન રાઉટિંગ (સર્વિસ નોડ)",
  "home.compare.transport.nostr": "Nostr રિલે",
  "home.compare.transport.lora": "LoRa રેડિયો",
  "home.compare.transport.sub_ghz": "માલિકીનો sub-GHz રેડિયો",

  "home.explore.eyebrow": "ખુલ્લું અને પ્રામાણિક",
  "home.explore.title": "અહીંનો દરેક દાવો ચકાસી શકાય છે.",
  "home.explore.sub":
    "કોડ, પ્રોટોકૉલ અને યોજનાઓ જાહેર છે. મર્યાદાઓ પણ. અમારી વાત માનતાં પહેલાં જાતે તપાસો.",
  "home.explore.audit.chip": "ઑડિટ બાકી",
  "home.explore.audit.headline": "Airhop નું હજુ સુધી કોઈ બાહ્ય સુરક્ષા ઑડિટ થયું નથી.",
  "home.explore.audit.body":
    "{headline} બધો કોડ વ્યક્તિગત રીતે તપાસવામાં આવે છે અને રિલીઝ પહેલાં {review} માંથી પસાર થાય છે, અને તે જે ક્રિપ્ટોગ્રાફિક લાઇબ્રેરી વાપરે છે તેનું Cure53 દ્વારા ઑડિટ થયું છે, પરંતુ તે ઍપના ઔપચારિક ઑડિટનો વિકલ્પ નથી. {version} માટે ઑડિટ આયોજિત છે. ત્યાં સુધી સંવેદનશીલ ઉપયોગ માટે તેના પર આધાર ન રાખો.",
  "home.explore.audit.link.review": "સુરક્ષા સમીક્ષા એજન્ટ",
  "home.explore.source.title": "સોર્સ કોડ",
  "home.explore.source.desc":
    "બધું GitHub પર MIT હેઠળ. ઇશ્યૂ, પુલ રિક્વેસ્ટ અને ચર્ચાઓ ખુલ્લી છે.",
  "home.explore.protocol.title": "પ્રોટોકૉલ સ્પેક",
  "home.explore.protocol.desc":
    "ચોક્કસ વાયર ફોર્મેટ, BLE UUID અને કોન્સ્ટન્ટ, bitchat સાથે સહિયારાં.",
  "home.explore.architecture.title": "આર્કિટેક્ચર",
  "home.explore.architecture.desc":
    "સંપૂર્ણ ટેક્નિકલ વિગત, મોકલો દબાવવાથી લઈને રેડિયો પરના બાઇટ સુધી.",
  "home.explore.roadmap.title": "રોડમૅપ",
  "home.explore.roadmap.desc":
    "v0.5.0 થી v2.0.0 સુધીનાં વર્ઝન લક્ષ્યો, આયોજિત ઑડિટ સહિત.",
  "home.explore.vision.title": "વિઝન",
  "home.explore.vision.desc":
    "Airhop શા માટે છે, અને દબાણ હેઠળ પણ ન બદલાતા સિદ્ધાંતો.",
  "home.explore.brand.title": "બ્રાન્ડ કિટ",
  "home.explore.brand.desc":
    "પિક્સેલ પક્ષી, રંગ અને ટાઇપ ટોકન, પ્રેસ સામગ્રી અને તૈયાર પરિચય લખાણ.",

  "home.contribute.eyebrow": "આ પ્રોજેક્ટને ટેકો આપો",
  "home.contribute.title": "સ્વતંત્ર, અને ખુલ્લામાં.",
  "home.contribute.sub":
    "કોઈ રોકાણકાર નથી, કોઈ જાહેરાત નથી અને કોઈ પેઇડ પ્લાન નથી. દરેક સુવિધા દરેક સંજોગમાં મફત રહે છે, અને કામનો ખર્ચ તેને ઉપયોગી માનતા લોકો ઉઠાવે છે.",
  "home.contribute.sponsor.donate": "એક વાર દાન આપો",
  "home.contribute.sponsor.github": "GitHub પર સ્પૉન્સર કરો",

  "page.architecture.eyebrow": "દસ્તાવેજીકરણ",
  "page.architecture.title": "આર્કિટેક્ચર",
  "page.architecture.toc": "આ પેજ પર",

  "page.blog.title": "બ્લૉગ",
  "page.blog.meta": "નેટવર્ક, એન્ક્રિપ્શન, ઑફલાઇન ચુકવણી અને રેડિયો વિશેના લેખ.",
  "page.blog.back": "બ્લૉગ પર પાછા જાઓ",

  "page.faq.eyebrow": "સામાન્ય પ્રશ્નો",
  "page.faq.title": "વારંવાર પૂછાતા પ્રશ્નો",
  "page.faq.meta": "Airhop વિશેના સામાન્ય પ્રશ્નો.",
  "page.faq.contact":
    "અહીં જવાબ ન મળે એવા પ્રશ્નો {email} પર મોકલી શકાય છે અથવા {github} પર ચર્ચા શરૂ કરીને પૂછી શકાય છે.",

  "page.brand.eyebrow": "બ્રાન્ડ",
  "page.brand.title": "બ્રાન્ડ કિટ",
  "page.brand.meta":
    "લેખ, સ્ટોર લિસ્ટિંગ, વક્તવ્ય કે README માં Airhop મૂકવા માટેની સામગ્રી અને નિયમો. સંદર્ભ અને પ્રેસ માટે મફત વાપરી શકાય.",

  "page.legal.eyebrow": "કાનૂની",
  "page.privacy.title": "ગોપનીયતા નીતિ",
  "page.terms.title": "સેવાની શરતો",

  "page.notfound.title": "પેજ મળ્યું નથી",
  "page.notfound.body": "તમે જે પેજ શોધી રહ્યા છો તે અસ્તિત્વમાં નથી અથવા ખસેડાયું છે.",

  "page.english_only": "આ પેજ ફક્ત અંગ્રેજીમાં ઉપલબ્ધ છે.",

  "seo.breadcrumb.home": "હોમ",

  "seo.home.title": "Airhop — ખાનગી, ઑફલાઇન-ફર્સ્ટ મેસેન્જર",
  "seo.home.description":
    "iOS અને Android માટે ખાનગી પીઅર-ટુ-પીઅર સંદેશા. ન ઇન્ટરનેટ, ન સર્વર, ન એકાઉન્ટ. Bluetooth મેશ પર ગમે ત્યાં વાતચીત કરો.",

  "seo.architecture.title": "આર્કિટેક્ચર — Airhop",
  "seo.architecture.description":
    "Airhop ઉપરથી નીચે સુધી કેવી રીતે કામ કરે છે: ઓળખ, માધ્યમની પસંદગી, Bluetooth મેશ, એન્ક્રિપ્શન, ઇન્ટરનેટ સ્તર, Tor, ઑફલાઇન ecash અને bitchat સુસંગત વાયર ફોર્મેટ.",
  "seo.architecture.breadcrumb": "આર્કિટેક્ચર",
  "seo.architecture.headline": "Airhop આર્કિટેક્ચર",
  "seo.architecture.summary":
    "Airhop ની સંપૂર્ણ ટેક્નિકલ વિગત: ઓળખ, માધ્યમો, Bluetooth મેશ, એન્ક્રિપ્શન, Nostr ઇન્ટરનેટ સ્તર, Tor, Cashu વૉલેટ અને વાયર ફોર્મેટ.",

  "seo.blog.title": "બ્લૉગ — Airhop",
  "seo.faq.title": "વારંવાર પૂછાતા પ્રશ્નો — Airhop",
  "seo.faq.description":
    "Airhop ના Bluetooth મેશ સંદેશા, એન્ક્રિપ્શન, ઑફલાઇન ચુકવણી, Nostr ઇન્ટરનેટ સ્તર અને bitchat સુસંગતતા વિશે જવાબો.",
  "seo.faq.breadcrumb": "સામાન્ય પ્રશ્નો",

  "seo.brand.title": "બ્રાન્ડ કિટ — Airhop",
  "seo.brand.description":
    "Airhop બ્રાન્ડ કિટ: પિક્સેલ પક્ષીનું ચિહ્ન, વર્ડમાર્ક, રંગ અને ટાઇપ ટોકન, પ્રેસ સામગ્રી અને તૈયાર પરિચય લખાણ.",
  "seo.brand.breadcrumb": "બ્રાન્ડ કિટ",

  "seo.privacy.title": "ગોપનીયતા નીતિ — Airhop",
  "seo.privacy.description":
    "Airhop ડેટા કેવી રીતે સંભાળે છે: ન એકાઉન્ટ, ન સર્વર, ન ટ્રૅકિંગ. તમારી ઓળખ અને સંદેશા તમારા ડિવાઇસ પર જ રહે છે.",
  "seo.privacy.breadcrumb": "ગોપનીયતા નીતિ",

  "seo.terms.title": "સેવાની શરતો — Airhop",
  "seo.terms.description": "Airhop ઍપ અને વેબસાઇટના ઉપયોગને લાગુ પડતી શરતો.",
  "seo.terms.breadcrumb": "સેવાની શરતો",

  "seo.notfound.title": "પેજ મળ્યું નથી — Airhop",
  "seo.notfound.description":
    "તમે જે પેજ શોધી રહ્યા છો તે અસ્તિત્વમાં નથી અથવા ખસેડાયું છે.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} રિલે",
    other: "{count} રિલે",
  },
  "home.map.locations": {
    one: "{count} સ્થળ",
    other: "{count} સ્થળ",
  },
};

export const locale: Locale = { strings, plurals };

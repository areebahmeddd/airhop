import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "ഹോമിലേക്ക് മടങ്ങുക",
  "common.last_updated": "അവസാനം അപ്‌ഡേറ്റ് ചെയ്തത്: {date}",
  "common.swipe": "കാണാൻ സ്വൈപ്പ് ചെയ്യുക",

  "nav.aria": "പ്രധാനം",
  "nav.home": "Airhop ഹോം",
  "nav.skip": "ഉള്ളടക്കത്തിലേക്ക് പോകുക",
  "nav.architecture": "ആർക്കിടെക്ചർ",
  "nav.whitepaper": "വൈറ്റ്‌പേപ്പർ",
  "nav.faq": "പതിവ് ചോദ്യങ്ങൾ",

  "footer.aria": "ഫൂട്ടർ",
  "footer.tagline": "സ്വകാര്യ മെഷ് ആശയവിനിമയം",
  "footer.group.download": "ഡൗൺലോഡ്",
  "footer.group.resources": "ഉറവിടങ്ങൾ",
  "footer.group.social": "സോഷ്യൽ",
  "footer.group.legal": "നിയമപരം",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ആർക്കിടെക്ചർ",
  "footer.link.brand": "ബ്രാൻഡ് കിറ്റ്",
  "footer.link.blog": "ബ്ലോഗ്",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "സേവന നിബന്ധനകൾ",
  "footer.link.privacy": "സ്വകാര്യതാ നയം",
  "footer.link.license": "പ്രോജക്റ്റ് ലൈസൻസ്",
  "footer.credit": "© {heart} സഹിതം {author} നിർമ്മിച്ചത്",

  "settings.language.label": "ഭാഷ",
  "settings.language.suggestion": "ഈ പേജ് മലയാളത്തിൽ കാണുക",
  "settings.language.dismiss": "അടയ്ക്കുക",
  "settings.theme.group": "കളർ തീം",
  "settings.theme.light": "ലൈറ്റ് തീം",
  "settings.theme.dark": "ഡാർക്ക് തീം",

  "home.hero.release": "പുതിയ റിലീസ്",
  "home.hero.title": "ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കുന്ന സന്ദേശസേവനം.",
  "home.hero.body":
    "സമീപത്തുള്ള ഫോണുകൾ ചേർന്ന് ഒരു Bluetooth മെഷ് രൂപപ്പെടുത്തുകയും നിങ്ങളുടെ സന്ദേശങ്ങൾ എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്ത് കൈമാറുകയും ചെയ്യുന്നു. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "സെർവറുകളില്ല",
  "home.hero.body.no_accounts": "അക്കൗണ്ടുകളില്ല",
  "home.hero.body.no_tracking": "ട്രാക്കിംഗില്ല",
  "home.hero.download": "ആപ്പ് ഡൗൺലോഡ് ചെയ്യുക",
  "home.hero.group.mobile": "മൊബൈൽ",
  "home.hero.group.other": "മറ്റുള്ളവ",
  "home.hero.option.zapstore": "Nostr വഴി ഒപ്പിട്ടത്",
  "home.hero.option.apk": "നേരിട്ടുള്ള ഡൗൺലോഡ്",
  "home.hero.option.soon": "ഉടൻ വരുന്നു",
  "home.hero.option.relay": "റിലേ നോഡ്",
  "home.hero.badges":
    "MIT ലൈസൻസ് · സൗജന്യവും ഓപ്പൺ സോഴ്സും · bitchat ആപ്പുമായി പ്രവർത്തിക്കുന്നു",

  "home.about.eyebrow": "എന്താണ് Airhop",
  "home.about.title": "മിക്ക ആപ്പുകളും ഒരു കേന്ദ്ര സെർവറിനെ ആശ്രയിക്കുന്നു.",
  "home.about.sub":
    "ഒരു സെർവർ നിരീക്ഷിക്കപ്പെടാം, അടച്ചുപൂട്ടപ്പെടാം, അല്ലെങ്കിൽ ബ്ലോക്ക് ചെയ്യപ്പെടാം. Airhop ആപ്പിന് സെർവറില്ല, അതിനാൽ സമ്മർദ്ദം ചെലുത്താൻ ഒരു കമ്പനിയോ അടച്ചുപൂട്ടാൻ ഒരു സേവനമോ ഇല്ല.",
  "home.about.card": "സാങ്കേതിക അവലോകനം",
  "home.about.link.mesh": "Bluetooth Low Energy മെഷ്",
  "home.about.link.wire_protocol": "വയർ പ്രോട്ടോക്കോൾ",
  "home.about.link.security_model": "സുരക്ഷാ മാതൃക",
  "home.about.body.built":
    "{mesh} വഴി എൻക്രിപ്റ്റ് ചെയ്ത പിയർ-ടു-പിയർ സന്ദേശങ്ങൾ കൈമാറാനുള്ള ഓപ്പൺ സോഴ്സ്, ക്രോസ്-പ്ലാറ്റ്‌ഫോം ആപ്പാണ് Airhop. {bitchat} എന്ന ആപ്പിന്റെ അടിത്തറയിലാണ് ഇത് നിർമ്മിച്ചിരിക്കുന്നത്, അതിന്റെ {wire_protocol}, {security_model} എന്നിവ വീണ്ടും ഉപയോഗിക്കുന്നു. ഇന്റർനെറ്റ് ഒട്ടും ഇല്ലാതെ ഇത് പ്രവർത്തിക്കും, സന്ദേശങ്ങൾ സമീപത്തുള്ള ഉപകരണങ്ങളിലൂടെ സ്വയം കൈമാറപ്പെടുന്നു (കെട്ടിടത്തിനുള്ളിൽ ഓരോ ഹോപ്പിലും ഏകദേശം 30 മുതൽ 50 മീറ്റർ വരെ, തുറസ്സായ സ്ഥലത്ത് അതിലേറെ), പരമാവധി 7 ഹോപ്പ് വരെ.",
  "home.about.body.identity":
    "നിങ്ങളുടെ ഐഡന്റിറ്റി ഉപകരണത്തിൽ തന്നെ സൃഷ്ടിച്ച ഒരു {ed25519} കീ ജോഡിയാണ്, അത് {ios_keychain} അല്ലെങ്കിൽ {android_keystore} എന്നതിൽ സൂക്ഷിക്കുന്നു. അക്കൗണ്ടുകളില്ല, രജിസ്ട്രേഷനില്ല, ഒരു സെർവറിലും എത്തുന്ന ഒന്നുമില്ല, അതിനാൽ ആപ്പ് ഇല്ലാതാക്കിയാൽ നിങ്ങളിലേക്ക് തിരിച്ചെത്തുന്ന ഒന്നും ബാക്കിയാവില്ല.",
  "home.about.body.crypto":
    "ആധികാരികമായ ഹാൻഡ്‌ഷേക്കിനായി ഓരോ സെഷനും {noise} പ്രോട്ടോക്കോൾ ഉപയോഗിക്കുന്നു. തത്സമയ നേരിട്ടുള്ള സന്ദേശങ്ങൾ {ratchet} അൽഗോരിതം ഉപയോഗിക്കുന്നു, അതിനാൽ പിന്നീട് ചോരുന്ന ഒരു കീ കൊണ്ട് മുമ്പ് അയച്ച സന്ദേശങ്ങൾ തുറക്കാനാകില്ല. അടിയന്തര മായ്ക്കൽ ഒരു സെക്കൻഡിനുള്ളിൽ എല്ലാ കീകളും സന്ദേശങ്ങളും നശിപ്പിക്കുന്നു.",
  "home.about.body.internet":
    "നിങ്ങളും കോൺടാക്റ്റും Bluetooth പരിധിക്ക് പുറത്താകുമ്പോൾ {nostr} റിലേകൾ ഇന്റർനെറ്റ് ബ്രിഡ്ജായി പ്രവർത്തിക്കുകയും {nip17} രീതിയിലുള്ള ഗിഫ്റ്റ്-റാപ്പ് ചെയ്ത നേരിട്ടുള്ള സന്ദേശങ്ങൾ കൈമാറുകയും ചെയ്യുന്നു, അതിനാൽ നിങ്ങൾ ഇരുവരും ഓൺലൈനിലുള്ളപ്പോഴെല്ലാം മെഷ് ലോകമെമ്പാടും വ്യാപിക്കുന്നു. {tor} പിന്തുണ iOS, Android എന്നിവ രണ്ടിലും {arti} ഉപയോഗിച്ച് ലഭ്യമാണ്, Tor ബ്ലോക്ക് ചെയ്യുന്ന നെറ്റ്‌വർക്കുകൾക്കായി {obfs4}, {snowflake}, {webtunnel} ബ്രിഡ്ജുകളുമുണ്ട്.",
  "home.about.optional.title":
    "നിങ്ങൾക്ക് ഓണാക്കാവുന്ന ഐച്ഛിക ഫീച്ചറുകൾ Airhop ആപ്പിലുണ്ട്:",
  "home.about.optional.payments.label": "ഓഫ്‌ലൈൻ പേയ്‌മെന്റുകൾ:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} പ്രോട്ടോക്കോൾ ഉപയോഗിച്ച് മെഷ് വഴി പണം അയയ്ക്കുകയും സ്വീകരിക്കുകയും ചെയ്യുക.",
  "home.about.body.compatible":
    "Airhop വയർ തലത്തിൽ bitchat ആപ്പുമായി പൊരുത്തപ്പെടുന്നു. ഒരേ മെഷിലുള്ള ഒരു Airhop ഉപകരണവും ഒരു bitchat ഉപകരണവും പരസ്പരം സ്വയം കണ്ടെത്തുകയും ഒരു സജ്ജീകരണവുമില്ലാതെ സന്ദേശങ്ങൾ കൈമാറുകയും ചെയ്യും.",

  "home.situations.eyebrow": "ആവശ്യമുള്ളപ്പോൾ",
  "home.situations.title": "നെറ്റ്‌വർക്ക് നിലയ്ക്കുന്ന ദിവസത്തിനായി.",
  "home.situations.sub":
    "പ്രകൃതിദുരന്തങ്ങൾ, ഇന്റർനെറ്റ് ബ്ലാക്കൗട്ടുകൾ, വൻ പ്രതിഷേധങ്ങൾ, അല്ലെങ്കിൽ പരിധിക്ക് പുറത്തുള്ള ഒരു സാധാരണ വാരാന്ത്യം.",
  "home.situations.disaster.label": "ദുരന്തം",
  "home.situations.disaster.line":
    "ടവറുകൾ നിലച്ചു. ബോർഡിലെ ഒരു നോട്ടീസ് അതുവഴി പോകുന്ന എല്ലാവരിലും എത്തുന്നു.",
  "home.situations.offgrid.label": "ഓഫ്-ഗ്രിഡ്",
  "home.situations.offgrid.line":
    "ട്രെക്കിംഗ് തുടങ്ങിയിട്ട് രണ്ട് ദിവസം. അവസാനത്തെ സിഗ്നൽ ബാറും ഇന്നലെ പോയി.",
  "home.situations.protest.label": "പ്രതിഷേധം",
  "home.situations.protest.line":
    "ഒരു ലഘുലേഖയിലെ QR കോഡ് ജാഥയ്ക്കായി ഒരു എൻക്രിപ്റ്റ് ചെയ്ത ചാനൽ തുറക്കുന്നു.",
  "home.situations.festival.label": "ഉത്സവം",
  "home.situations.festival.line":
    "മൈതാനത്ത് സിഗ്നലില്ല. അപരിചിതരുടെ ഫോണുകളിലൂടെ സന്ദേശങ്ങൾ കൈമാറിപ്പോകുന്നു.",

  "home.showcase.eyebrow": "ആപ്പ് കാണുക",
  "home.showcase.title": "ഒരു സാധാരണ മെസഞ്ചർ, ഓഫ്‌ലൈനിൽ.",
  "home.showcase.sub":
    "ചാറ്റുകൾ, ചാനലുകൾ, ഒരു വാലറ്റ്, ഒരു ഐഡന്റിറ്റി. പുറമേ പരിചിതം, അടിയിൽ എല്ലാം ചെയ്യുന്നത് ഒരു മെഷ്.",
  "home.showcase.mesh.title": "മെഷ്",
  "home.showcase.mesh.caption":
    "പരിധിയിലുള്ള എല്ലാവരും, എത്ര അടുത്താണെന്നതനുസരിച്ച് ക്രമീകരിച്ച്. ആരെയും ആദ്യം ചേർക്കേണ്ടതില്ല.",
  "home.showcase.mesh.alt":
    "Airhop ആപ്പിലെ മെഷ് സ്ക്രീൻ, സമീപത്തുള്ള നാല് പേരെ സിഗ്നൽ ശക്തി അനുസരിച്ച് ഒരു റഡാറിൽ കാണിക്കുന്നു.",
  "home.showcase.chats.title": "ചാറ്റുകൾ",
  "home.showcase.chats.caption":
    "സാധാരണ സംഭാഷണങ്ങൾ. ഓരോ സന്ദേശവും കൈമാറുന്ന ഫോണുകൾക്ക് അത് തുറക്കാനാകില്ല.",
  "home.showcase.chats.alt":
    "വൈദ്യുതി മുടക്കത്തിനിടെ Airhop ആപ്പിലെ ഒരു നേരിട്ടുള്ള സന്ദേശ സംഭാഷണം, മൂന്ന് ഫോണുകളിലൂടെ കൈമാറിയത്.",
  "home.showcase.channels.title": "ചാനലുകൾ",
  "home.showcase.channels.caption":
    "ഒരു തെരുവോളം ചെറുതോ ഒരു മേഖലയോളം വലുതോ ആയ പൊതു റൂമുകൾ, അവിടെയുള്ള ആർക്കും തുറന്നത്.",
  "home.showcase.channels.alt":
    "Airhop ആപ്പിലെ ചാറ്റുകൾ സ്ക്രീൻ, തെരുവ്, അയൽപക്കം, നഗരം, മേഖല എന്നിങ്ങനെ പരിധി നിശ്ചയിച്ച പൊതു ചാനലുകൾ കാണിക്കുന്നു.",
  "home.showcase.wallet.title": "വാലറ്റ്",
  "home.showcase.wallet.caption":
    "അടുത്തുള്ള ആൾക്ക് Bluetooth വഴി ecash ഏൽപ്പിക്കുക, രണ്ട് ഫോണും ഓൺലൈനല്ലെങ്കിലും.",
  "home.showcase.wallet.alt":
    "Airhop ആപ്പിലെ വാലറ്റ് സ്ക്രീൻ, Bluetooth വഴി അയയ്ക്കാവുന്ന ecash ബാലൻസ് കാണിക്കുന്നു.",
  "home.showcase.identity.title": "ഐഡന്റിറ്റി",
  "home.showcase.identity.caption":
    "സൈൻ അപ്പ് വേണ്ട, ഫോൺ നമ്പർ വേണ്ട, ഇമെയിൽ വേണ്ട. നിങ്ങളുടെ ഫോണിൽ മാത്രമുള്ള ഒരു കീ മാത്രം.",
  "home.showcase.identity.alt":
    "Airhop ആപ്പിലെ പ്രൊഫൈൽ സ്ക്രീൻ, അക്കൗണ്ടില്ലാതെ ഉപകരണത്തിൽ സൃഷ്ടിച്ച ഐഡന്റിറ്റി കാണിക്കുന്നു.",

  "home.how.eyebrow": "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു",
  "home.how.title": "മെഷ് സ്വയം രൂപപ്പെടുന്നു.",
  "home.how.sub":
    "സമീപത്തുള്ള നോഡുകൾ Bluetooth വഴി സ്വയം കേടുതീർക്കുന്ന ഒരു മെഷ് രൂപപ്പെടുത്തുന്നു. ഇന്റർനെറ്റ് ഉള്ളപ്പോൾ Nostr റിലേകൾ അതിനെ വിപുലീകരിക്കുന്നു, ആരുടെയും നിയന്ത്രണത്തിലല്ലാത്ത സംവിധാനത്തിലൂടെ.",
  "home.how.discover.title": "കണ്ടെത്തൽ",
  "home.how.discover.line":
    "Airhop അല്ലെങ്കിൽ bitchat ഉള്ള ഫോണുകൾ Bluetooth വഴി പരസ്പരം സ്വയം കണ്ടെത്തുന്നു. പെയറിംഗും സജ്ജീകരണവും വേണ്ട.",
  "home.how.relay.title": "കൈമാറ്റം",
  "home.how.relay.line":
    "ഒരു സന്ദേശം ഫോണിൽ നിന്ന് ഫോണിലേക്ക് ചാടുന്നു, പരമാവധി 7 ഹോപ്പ്. ഇടയിലുള്ള ഫോണുകൾ തങ്ങൾ വഹിക്കുന്നത് എന്താണെന്ന് ഒരിക്കലും കാണുന്നില്ല.",
  "home.how.reach.title": "കൂടുതൽ ദൂരേക്ക്",
  "home.how.reach.line":
    "ഇന്റർനെറ്റ് ഉള്ളപ്പോൾ Nostr റിലേകൾ അതേ സംഭാഷണം കൂടുതൽ ദൂരേക്ക് എത്തിക്കുന്നു, വേണമെങ്കിൽ Tor വഴി.",
  "home.how.diagram": "BLE മെഷ് · പ്രാദേശിക പിയർ-ടു-പിയർ നെറ്റ്‌വർക്ക്",
  "home.how.legend.node": "BLE മെഷ് നോഡ് (ഓഫ്‌ലൈൻ)",
  "home.how.legend.relay": "മൾട്ടി-ഹോപ്പ് കൈമാറ്റം (Noise XX എൻക്രിപ്ഷൻ)",
  "home.how.legend.bitchat": "ഒരേ മെഷിൽ bitchat ആപ്പുമായി പൊരുത്തം",
  "home.how.legend.nostr": "Nostr ബ്രിഡ്ജ് (ഇന്റർനെറ്റ്, ഓൺലൈനിലുള്ളപ്പോൾ)",

  "home.map.aria": "Nostr റിലേ ലൊക്കേഷനുകളുടെ ലോക ഭൂപടം",
  "home.map.summary": "Nostr ബ്രിഡ്ജ് · {relays}, ലോകമെമ്പാടും {locations}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "ഇത് എന്ത് ചെയ്യുന്നു",
  "home.features.title": "ഒരു യഥാർത്ഥ മെസഞ്ചർ, ഡെമോ അല്ല.",
  "home.features.sub":
    "ചാറ്റ്, ഐഡന്റിറ്റി, നെറ്റ്‌വർക്കിംഗ്, പണം. സിഗ്നലും അക്കൗണ്ടും ഇടനിലക്കാരും ഇല്ലാതെ പ്രവർത്തിക്കാൻ നിർമ്മിച്ചവ.",

  "home.features.messaging.title": "സന്ദേശങ്ങൾ",
  "home.features.messaging.summary":
    "ഒരു മെസഞ്ചറിലുള്ളതെല്ലാം, പിന്നിൽ ഒരു അടിസ്ഥാനസൗകര്യവുമില്ലാതെ.",
  "home.features.messaging.dms.name": "നേരിട്ടുള്ള സന്ദേശങ്ങൾ",
  "home.features.messaging.dms.line":
    "എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്തത്, ഡെലിവറി, വായന രസീതുകളോടെ.",
  "home.features.messaging.groups.name": "സ്വകാര്യ ചാനലുകളും ഗ്രൂപ്പുകളും",
  "home.features.messaging.groups.line":
    "ഒരു റൂമിനുള്ള ക്ഷണ ലിങ്കുകൾ, അല്ലെങ്കിൽ 64 പേർ വരെയുള്ള ഒപ്പിട്ട പട്ടിക.",
  "home.features.messaging.location.name": "ലൊക്കേഷൻ ചാനലുകൾ",
  "home.features.messaging.location.line":
    "ഒരു സ്ഥലവുമായി ബന്ധിപ്പിച്ച റൂമുകൾ, ഒരു തെരുവ് മുതൽ ഒരു മേഖല വരെ.",
  "home.features.messaging.board.name": "നോട്ടീസ് ബോർഡ്",
  "home.features.messaging.board.line":
    "ഒരു പ്രദേശത്ത് 7 ദിവസം വരെ പതിക്കുന്ന നോട്ടീസുകൾ.",
  "home.features.messaging.files.name": "ഫോട്ടോ, വീഡിയോ, ഫയലുകൾ",
  "home.features.messaging.files.line":
    "ഏത് ഫോർമാറ്റും, 1 MiB വരെ, സിഗ്നൽ വേണ്ടാതെ.",
  "home.features.messaging.notes.name": "ശബ്ദസന്ദേശങ്ങൾ",
  "home.features.messaging.notes.line":
    "റെക്കോർഡ് ചെയ്ത ശബ്ദം, വഴി ടൈപ്പ് ചെയ്യുന്നതിലും വേഗത്തിൽ.",
  "home.features.messaging.voice.name": "ലൈവ് ശബ്ദവും വീഡിയോയും",
  "home.features.messaging.voice.line":
    "സംസാരിക്കാൻ മൈക്ക് അമർത്തിപ്പിടിക്കുക, അല്ലെങ്കിൽ പരിധിയിലുള്ള ആർക്കും ലൈവ് വീഡിയോ സ്ട്രീം ചെയ്യുക.",
  "home.features.messaging.ring.name": "ബെൽ",
  "home.features.messaging.ring.line":
    "സമീപത്തുള്ള ഒരു കോൺടാക്റ്റിന്റെ ഫോണിൽ ബെൽ അടിപ്പിക്കുക, അവർ സന്ദേശങ്ങൾ നോക്കാൻ.",
  "home.features.messaging.forward.name": "സംഭരിച്ച് കൈമാറൽ",
  "home.features.messaging.forward.line":
    "സീൽ ചെയ്ത്, അവരിലെത്തും വരെ സമീപത്തുള്ള ഒരു ഫോൺ വഹിക്കുന്നു.",

  "home.features.identity.title": "ഐഡന്റിറ്റി",
  "home.features.identity.summary":
    "രജിസ്റ്റർ ചെയ്യാനൊന്നുമില്ല, പിടിച്ചെടുക്കാനൊന്നുമില്ല.",
  "home.features.identity.keys.name": "കീ ജോഡി ഐഡന്റിറ്റി",
  "home.features.identity.keys.line": "ഈ ഫോണിൽ സൃഷ്ടിച്ചത്, OS കീചെയിനിൽ സൂക്ഷിക്കുന്നു.",
  "home.features.identity.names.name": "വായിക്കാവുന്ന പേരുകൾ",
  "home.features.identity.names.line":
    "നിങ്ങളുടെ കീയിൽ നിന്ന് ഉണ്ടാക്കുന്നത്, ഒരിക്കലും തിരഞ്ഞെടുക്കുകയോ രജിസ്റ്റർ ചെയ്യുകയോ ചെയ്യുന്നില്ല.",
  "home.features.identity.qr.name": "QR കോൺടാക്റ്റുകൾ",
  "home.features.identity.qr.line": "ഒറ്റ സ്കാനിൽ പേര് മാത്രമല്ല, അവരുടെ കീകളും.",
  "home.features.identity.forward.name": "ഫോർവേഡ് സീക്രസി",
  "home.features.identity.forward.line":
    "ചോർന്ന ഒരു കീ കൊണ്ട് പഴയ സന്ദേശങ്ങൾ തുറക്കാനാകില്ല.",
  "home.features.identity.move.name": "പുതിയ ഫോണിലേക്ക് മാറ്റൽ",
  "home.features.identity.move.line":
    "ചാറ്റുകളും വാലറ്റും പുതിയ ഫോണിലേക്ക് മാറുന്നു, തുടർന്ന് പഴയ ഫോൺ സ്വയം മായ്ക്കുന്നു.",
  "home.features.identity.panic.name": "അടിയന്തര മായ്ക്കൽ",
  "home.features.identity.panic.line":
    "എല്ലാ കീകളും സന്ദേശങ്ങളും ഒരു സെക്കൻഡിനുള്ളിൽ നശിപ്പിക്കുന്നു.",

  "home.features.networking.title": "നെറ്റ്‌വർക്കിംഗ്",
  "home.features.networking.summary": "ഫോണുകൾ തന്നെയാണ് നെറ്റ്‌വർക്ക്.",
  "home.features.networking.mesh.name": "Bluetooth മെഷ്",
  "home.features.networking.mesh.line":
    "ഇന്റർനെറ്റും റൂട്ടറും വേണ്ട, ആളുകളുടെ കൈയിലുള്ള ഫോണുകൾ മതി.",
  "home.features.networking.hops.name": "മൾട്ടി-ഹോപ്പ് കൈമാറ്റം",
  "home.features.networking.hops.line":
    "ഓരോ ഫോണും സന്ദേശങ്ങൾ മുന്നോട്ട് കൈമാറുന്നു, പരമാവധി 7 ഹോപ്പ് വരെ.",
  "home.features.networking.wifi.name": "Wi-Fi വേഗപാത",
  "home.features.networking.wifi.line":
    "രണ്ട് Android ഫോണുകൾക്കോ രണ്ട് iPhone ഫോണുകൾക്കോ ഇടയിൽ വേഗമേറിയ ട്രാൻസ്ഫർ.",
  "home.features.networking.lan.name": "ലോക്കൽ നെറ്റ്‌വർക്ക്",
  "home.features.networking.lan.line":
    "പങ്കിട്ട Wi-Fi അല്ലെങ്കിൽ ഹോട്ട്‌സ്പോട്ട്, iPhone, Android എന്നിവ ഒരുമിച്ച്.",
  "home.features.networking.bridge.name": "മെഷ് ബ്രിഡ്ജ്",
  "home.features.networking.bridge.line":
    "ഇന്റർനെറ്റ് വഴി നിങ്ങളുടെ പൊതു ചാറ്റിനെ പരിധിക്ക് പുറത്തുള്ള ആൾക്കൂട്ടവുമായി ബന്ധിപ്പിക്കുന്നു.",
  "home.features.networking.bitchat.name": "bitchat അനുയോജ്യത",
  "home.features.networking.bitchat.line":
    "രണ്ട് ആപ്പുകളും ഒരു സജ്ജീകരണവുമില്ലാതെ ഒരേ മെഷിൽ ചേരുന്നു.",

  "home.features.internet.title": "ഇന്റർനെറ്റ്",
  "home.features.internet.summary": "ഒരു വിപുലീകരണം, ഒരിക്കലും നിർബന്ധമല്ല.",
  "home.features.internet.nostr.name": "Nostr ബദൽ",
  "home.features.internet.nostr.line":
    "നേരിട്ടുള്ള സന്ദേശങ്ങളും ലൊക്കേഷൻ ചാനലുകളും റേഡിയോ പരിധിക്കപ്പുറവും തുടരുന്നു.",
  "home.features.internet.relays.name": "ജിയോ-റിലേ കണ്ടെത്തൽ",
  "home.features.internet.relays.line":
    "300+ സ്വതന്ത്ര പൊതു റിലേകൾ, അവയിലൊന്നും ഞങ്ങളുടേതല്ല.",
  "home.features.internet.gateway.name": "ഇന്റർനെറ്റ് ഗേറ്റ്‌വേ",
  "home.features.internet.gateway.line":
    "സമീപത്തുള്ള ഓഫ്‌ലൈൻ ഫോണിന് ലൊക്കേഷൻ ചാനലുകളിൽ എത്താൻ നിങ്ങളുടെ കണക്ഷൻ പങ്കിടുക.",
  "home.features.internet.tor.name": "Tor സംയോജനം",
  "home.features.internet.tor.line":
    "രണ്ട് പ്ലാറ്റ്‌ഫോമിലും Tor വഴി, അതിനാൽ റിലേകൾ ഒരിക്കലും നിങ്ങളുടെ IP കാണുന്നില്ല.",

  "home.features.optional.title": "ഐച്ഛികം",
  "home.features.optional.summary": "ഡിഫോൾട്ടായി ഓഫ്. വേണമെങ്കിൽ ഓൺ.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "അടുത്തുള്ള ആൾക്ക് പണമടയ്ക്കുക, രണ്ട് ഫോണും ഓൺലൈനല്ലെങ്കിലും.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning നെറ്റ്‌വർക്ക് വഴി bitcoin രൂപത്തിൽ പണം ചേർക്കുക അല്ലെങ്കിൽ പിൻവലിക്കുക.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "ഒരു Nostr കോൺടാക്റ്റിന് പണമടയ്ക്കുക, അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്തതിനാൽ അവർക്ക് മാത്രം ചെലവഴിക്കാം.",
  "home.features.optional.recovery.name": "വാലറ്റ് വീണ്ടെടുക്കൽ",
  "home.features.optional.recovery.line":
    "12 വാക്കുകൾ പുതിയ ഫോണിൽ നിങ്ങളുടെ ബാലൻസ് വീണ്ടെടുക്കുന്നു.",

  "home.compare.eyebrow": "താരതമ്യം",
  "home.compare.title": "ഓഫ്‌ലൈൻ, ഹാർഡ്‌വെയർ വേണ്ട, തുറന്നത്.",
  "home.compare.sub":
    "ഇവിടെയുള്ള ഓരോ ആപ്പും എന്തിലെങ്കിലും മികച്ചതാണ്. നെറ്റ്‌വർക്ക് നിലയ്ക്കുമ്പോൾ പ്രവർത്തിക്കുന്നത് അവയിൽ ചിലത് മാത്രം.",
  "home.compare.col.project": "പ്രോജക്റ്റ്",
  "home.compare.col.transport": "മാധ്യമം",
  "home.compare.col.encryption": "എൻക്രിപ്ഷൻ",
  "home.compare.col.offline": "ഓഫ്‌ലൈനിൽ പ്രവർത്തിക്കും",
  "home.compare.col.hardware_free": "ഹാർഡ്‌വെയർ വേണ്ട",
  "home.compare.col.open_source": "ഓപ്പൺ സോഴ്സ്",
  "home.compare.mark.yes": "അതെ",
  "home.compare.mark.no": "ഇല്ല",
  "home.compare.mark.partial": "ഭാഗികം, ക്ലയന്റുകൾ ഓപ്പൺ സോഴ്സാണ്, സെർവറുകൾ അല്ല",
  "home.compare.mark.partial_hint": "ക്ലയന്റുകൾ ഓപ്പൺ സോഴ്സാണ്, സെർവറുകൾ അല്ല",
  "home.compare.transport.servers": "കേന്ദ്രീകൃത സെർവറുകൾ",
  "home.compare.transport.onion": "ഒനിയൻ റൂട്ടിംഗ് (സർവീസ് നോഡുകൾ)",
  "home.compare.transport.nostr": "Nostr റിലേകൾ",
  "home.compare.transport.lora": "LoRa റേഡിയോ",
  "home.compare.transport.sub_ghz": "കുത്തക sub-GHz റേഡിയോ",

  "home.explore.eyebrow": "തുറന്നതും സത്യസന്ധവും",
  "home.explore.title": "ഇവിടെയുള്ള ഓരോ അവകാശവാദവും പരിശോധിക്കാം.",
  "home.explore.sub":
    "കോഡും പ്രോട്ടോക്കോളും പദ്ധതികളും പൊതുവാണ്. പരിമിതികളും അങ്ങനെതന്നെ. ഞങ്ങളുടെ വാക്ക് വിശ്വസിക്കും മുമ്പ് സ്വയം പരിശോധിക്കുക.",
  "home.explore.audit.chip": "ഓഡിറ്റ് കാത്തിരിക്കുന്നു",
  "home.explore.audit.headline":
    "Airhop ആപ്പിന് ഇതുവരെ ഒരു ബാഹ്യ സുരക്ഷാ ഓഡിറ്റ് നടന്നിട്ടില്ല.",
  "home.explore.audit.body":
    "{headline} എല്ലാ കോഡും വ്യക്തിപരമായി പരിശോധിക്കുകയും പുറത്തിറക്കും മുമ്പ് {review} വഴി കടത്തിവിടുകയും ചെയ്യുന്നു, ഉപയോഗിക്കുന്ന ക്രിപ്റ്റോഗ്രാഫിക് ലൈബ്രറി Cure53 ഓഡിറ്റ് ചെയ്തതുമാണ്, പക്ഷേ അത് ആപ്പിന്റെ ഔപചാരിക ഓഡിറ്റിന് പകരമാകില്ല. {version} പതിപ്പിനായി ഒരു ഓഡിറ്റ് ആസൂത്രണം ചെയ്തിട്ടുണ്ട്. അതുവരെ സെൻസിറ്റീവ് ആവശ്യങ്ങൾക്ക് ഇതിനെ ആശ്രയിക്കരുത്.",
  "home.explore.audit.link.review": "സുരക്ഷാ അവലോകന ഏജന്റ്",
  "home.explore.source.title": "സോഴ്സ് കോഡ്",
  "home.explore.source.desc":
    "എല്ലാം GitHub സൈറ്റിൽ MIT ലൈസൻസിൽ. ഇഷ്യൂകളും പുൾ റിക്വസ്റ്റുകളും ചർച്ചകളും തുറന്നിരിക്കുന്നു.",
  "home.explore.protocol.title": "പ്രോട്ടോക്കോൾ സ്പെക്",
  "home.explore.protocol.desc":
    "കൃത്യമായ വയർ ഫോർമാറ്റ്, BLE UUID മൂല്യങ്ങൾ, സ്ഥിരാങ്കങ്ങൾ, എല്ലാം bitchat ആപ്പുമായി പങ്കിടുന്നത്.",
  "home.explore.architecture.title": "ആർക്കിടെക്ചർ",
  "home.explore.architecture.desc":
    "അയയ്ക്കുക അമർത്തുന്നത് മുതൽ റേഡിയോയിലെ ബൈറ്റുകൾ വരെ, പൂർണ്ണ സാങ്കേതിക വിശദീകരണം.",
  "home.explore.roadmap.title": "റോഡ്‌മാപ്പ്",
  "home.explore.roadmap.desc":
    "v0.5.0 മുതൽ v2.0.0 വരെയുള്ള പതിപ്പ് ലക്ഷ്യങ്ങൾ, ആസൂത്രണം ചെയ്ത ഓഡിറ്റ് ഉൾപ്പെടെ.",
  "home.explore.vision.title": "കാഴ്ചപ്പാട്",
  "home.explore.vision.desc":
    "Airhop എന്തിന് നിലനിൽക്കുന്നു, സമ്മർദ്ദത്തിലും മാറാത്ത തത്വങ്ങൾ.",
  "home.explore.brand.title": "ബ്രാൻഡ് കിറ്റ്",
  "home.explore.brand.desc":
    "പിക്സൽ പക്ഷി, നിറം, ടൈപ്പ് ടോക്കണുകൾ, പ്രസ് ഫയലുകൾ, ആമുഖ വിവരണം.",

  "home.contribute.eyebrow": "ഈ പ്രോജക്റ്റിനെ പിന്തുണയ്ക്കുക",
  "home.contribute.title": "സ്വതന്ത്രം, തുറന്നതും.",
  "home.contribute.sub":
    "നിക്ഷേപകരില്ല, പരസ്യങ്ങളില്ല, പണമടച്ചുള്ള പ്ലാനുമില്ല. എല്ലാ ഫീച്ചറും എപ്പോഴും സൗജന്യമായി തുടരും, ഇത് ഉപകാരപ്രദമെന്ന് കരുതുന്നവരാണ് ഈ പ്രവർത്തനത്തിന് പണം നൽകുന്നത്.",
  "home.contribute.sponsor.donate": "ഒരിക്കൽ സംഭാവന നൽകുക",
  "home.contribute.sponsor.github": "GitHub വഴി സ്പോൺസർ ചെയ്യുക",

  "page.architecture.eyebrow": "ഡോക്യുമെന്റേഷൻ",
  "page.architecture.title": "ആർക്കിടെക്ചർ",
  "page.architecture.toc": "ഈ പേജിൽ",

  "page.blog.title": "ബ്ലോഗ്",
  "page.blog.meta":
    "നെറ്റ്‌വർക്കുകൾ, എൻക്രിപ്ഷൻ, ഓഫ്‌ലൈൻ പേയ്‌മെന്റുകൾ, റേഡിയോ എന്നിവയെക്കുറിച്ചുള്ള ലേഖനങ്ങൾ.",
  "page.blog.back": "ബ്ലോഗിലേക്ക് മടങ്ങുക",

  "page.faq.eyebrow": "പതിവ് ചോദ്യങ്ങൾ",
  "page.faq.title": "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ",
  "page.faq.meta": "Airhop ആപ്പിനെക്കുറിച്ചുള്ള സാധാരണ ചോദ്യങ്ങൾ.",
  "page.faq.contact":
    "ഇവിടെ ഉത്തരം ലഭിക്കാത്ത ചോദ്യങ്ങൾ {email} എന്ന വിലാസത്തിലേക്ക് അയയ്ക്കാം, അല്ലെങ്കിൽ {github} സൈറ്റിൽ ഒരു ചർച്ച തുടങ്ങി ഉന്നയിക്കാം.",

  "page.brand.eyebrow": "ബ്രാൻഡ്",
  "page.brand.title": "ബ്രാൻഡ് കിറ്റ്",
  "page.brand.meta":
    "ഒരു ലേഖനത്തിലോ സ്റ്റോർ ലിസ്റ്റിംഗിലോ പ്രഭാഷണത്തിലോ README ഫയലിലോ Airhop ഉൾപ്പെടുത്താനുള്ള ഫയലുകളും നിയമങ്ങളും. റഫറൻസിനും മാധ്യമങ്ങൾക്കും സൗജന്യമായി ഉപയോഗിക്കാം.",

  "page.legal.eyebrow": "നിയമപരം",
  "page.privacy.title": "സ്വകാര്യതാ നയം",
  "page.terms.title": "സേവന നിബന്ധനകൾ",

  "page.notfound.title": "പേജ് കണ്ടെത്തിയില്ല",
  "page.notfound.body": "നിങ്ങൾ തിരയുന്ന പേജ് നിലവിലില്ല, അല്ലെങ്കിൽ മാറ്റിയിരിക്കുന്നു.",

  "page.english_only": "ഈ പേജ് ഇംഗ്ലീഷിൽ മാത്രമേ ലഭ്യമുള്ളൂ.",

  "seo.breadcrumb.home": "ഹോം",

  "seo.home.title": "Airhop — സ്വകാര്യ, ഓഫ്‌ലൈൻ-ഫസ്റ്റ് മെസഞ്ചർ",
  "seo.home.description":
    "iOS, Android എന്നിവയ്ക്കായി സ്വകാര്യ പിയർ-ടു-പിയർ സന്ദേശമയയ്ക്കൽ. ഇന്റർനെറ്റും സെർവറുകളും അക്കൗണ്ടുകളും വേണ്ട. എവിടെയും Bluetooth മെഷ് വഴി ആശയവിനിമയം നടത്തുക.",

  "seo.architecture.title": "ആർക്കിടെക്ചർ — Airhop",
  "seo.architecture.description":
    "Airhop മുകളിൽ നിന്ന് താഴെ വരെ എങ്ങനെ പ്രവർത്തിക്കുന്നു: ഐഡന്റിറ്റി, മാധ്യമ തിരഞ്ഞെടുപ്പ്, Bluetooth മെഷ്, എൻക്രിപ്ഷൻ, ഇന്റർനെറ്റ് തലം, Tor, ഓഫ്‌ലൈൻ ecash, bitchat അനുയോജ്യമായ വയർ ഫോർമാറ്റ്.",
  "seo.architecture.breadcrumb": "ആർക്കിടെക്ചർ",
  "seo.architecture.headline": "Airhop ആർക്കിടെക്ചർ",
  "seo.architecture.summary":
    "Airhop ആപ്പിന്റെ പൂർണ്ണ സാങ്കേതിക വിശദീകരണം: ഐഡന്റിറ്റി, മാധ്യമങ്ങൾ, Bluetooth മെഷ്, എൻക്രിപ്ഷൻ, Nostr ഇന്റർനെറ്റ് തലം, Tor, Cashu വാലറ്റ്, വയർ ഫോർമാറ്റ്.",

  "seo.blog.title": "ബ്ലോഗ് — Airhop",
  "seo.faq.title": "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ — Airhop",
  "seo.faq.description":
    "Airhop ആപ്പിലെ Bluetooth മെഷ് സന്ദേശമയയ്ക്കൽ, എൻക്രിപ്ഷൻ, ഓഫ്‌ലൈൻ പേയ്‌മെന്റുകൾ, Nostr ഇന്റർനെറ്റ് തലം, bitchat അനുയോജ്യത എന്നിവയെക്കുറിച്ചുള്ള ഉത്തരങ്ങൾ.",
  "seo.faq.breadcrumb": "പതിവ് ചോദ്യങ്ങൾ",

  "seo.brand.title": "ബ്രാൻഡ് കിറ്റ് — Airhop",
  "seo.brand.description":
    "Airhop ബ്രാൻഡ് കിറ്റ്: പിക്സൽ പക്ഷി ചിഹ്നം, വേഡ്‌മാർക്ക്, നിറം, ടൈപ്പ് ടോക്കണുകൾ, പ്രസ് ഫയലുകൾ, ആമുഖ വിവരണം.",
  "seo.brand.breadcrumb": "ബ്രാൻഡ് കിറ്റ്",

  "seo.privacy.title": "സ്വകാര്യതാ നയം — Airhop",
  "seo.privacy.description":
    "Airhop ഡാറ്റ കൈകാര്യം ചെയ്യുന്നത് എങ്ങനെ: അക്കൗണ്ടുകളില്ല, സെർവറുകളില്ല, ട്രാക്കിംഗില്ല. നിങ്ങളുടെ ഐഡന്റിറ്റിയും സന്ദേശങ്ങളും നിങ്ങളുടെ ഉപകരണത്തിൽ തന്നെ നിലനിൽക്കും.",
  "seo.privacy.breadcrumb": "സ്വകാര്യതാ നയം",

  "seo.terms.title": "സേവന നിബന്ധനകൾ — Airhop",
  "seo.terms.description":
    "Airhop ആപ്പിന്റെയും വെബ്‌സൈറ്റിന്റെയും ഉപയോഗം നിയന്ത്രിക്കുന്ന നിബന്ധനകൾ.",
  "seo.terms.breadcrumb": "സേവന നിബന്ധനകൾ",

  "seo.notfound.title": "പേജ് കണ്ടെത്തിയില്ല — Airhop",
  "seo.notfound.description":
    "നിങ്ങൾ തിരയുന്ന പേജ് നിലവിലില്ല, അല്ലെങ്കിൽ മാറ്റിയിരിക്കുന്നു.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} റിലേ",
    other: "{count} റിലേകൾ",
  },
  "home.map.locations": {
    one: "{count} സ്ഥലം",
    other: "{count} സ്ഥലങ്ങൾ",
  },
};

export const locale: Locale = { strings, plurals };

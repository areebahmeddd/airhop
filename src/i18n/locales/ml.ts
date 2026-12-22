// ml: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "മടങ്ങുക",
  "common.close": "അടയ്ക്കുക",
  "common.cancel": "റദ്ദാക്കുക",
  "common.ok": "ശരി",
  "common.done": "പൂർത്തിയായി",
  "common.continue": "തുടരുക",
  "common.try_again": "വീണ്ടും ശ്രമിക്കുക",
  "common.camera_failed": "ക്യാമറ തുറക്കാനായില്ല",
  "common.add": "ചേർക്കുക",
  "common.remove": "നീക്കം ചെയ്യുക",
  "common.delete": "ഇല്ലാതാക്കുക",
  "common.copy": "പകർത്തുക",
  "common.copied": "പകർത്തി",
  "common.share": "പങ്കിടുക",
  "common.settings": "ക്രമീകരണം",
  "common.on": "ഓൺ",
  "common.off": "ഓഫ്",

  // ---- Dates ----
  "format.today": "ഇന്ന്",
  "format.yesterday": "ഇന്നലെ",
  "format.just_now": "ഇപ്പോൾ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ചാറ്റുകൾ",
  "nav.tab.mesh": "മെഷ്",
  "nav.tab.wallet": "വാലറ്റ്",
  "nav.tab.profile": "നിങ്ങൾ",
  "a11y.tab.new_peers": "{label}, സമീപത്ത് പുതിയ ഒരാൾ",
  "nav.notifications": "അറിയിപ്പുകൾ",
  "chat.subtab.channels": "ചാനലുകൾ",
  "chat.subtab.direct": "നേരിട്ട്",
  "chat.subtab.dms": "നേരിട്ടുള്ള സന്ദേശങ്ങൾ",
  "chat.search.placeholder": "ചാറ്റുകൾ തിരയുക…",
  "chat.search.a11y": "ചാറ്റുകളും സന്ദേശങ്ങളും തിരയുക",
  "chat.search.close": "തിരയൽ അടയ്ക്കുക",
  "chat.search.clear": "തിരയൽ മായ്ക്കുക",
  "chat.filter.a11y": "ചാറ്റുകൾ ഫിൽട്ടർ ചെയ്യുക",
  "chat.filter.all": "എല്ലാം",
  "chat.filter.unread": "വായിക്കാത്തവ",
  "chat.filter.groups": "ഗ്രൂപ്പുകൾ",
  "chat.filter.verified": "പരിശോധിച്ചവ",
  "chat.filter.nearby": "സമീപത്തുള്ളവ",
  "chat.filter.private": "സ്വകാര്യം",
  "chat.filter.none": "ഈ ഫിൽട്ടറിന് യോജിക്കുന്ന ചാറ്റുകളില്ല",
  "mesh.view.radar": "റഡാർ കാഴ്ച",
  "mesh.view.list": "ലിസ്റ്റ് കാഴ്ച",
  "mesh.view.radar_short": "റഡാർ",
  "mesh.view.list_short": "ലിസ്റ്റ്",

  // ---- Legal document names ----
  "legal.last_updated": "അവസാനം അപ്‌ഡേറ്റ് ചെയ്തത്: {date}",
  "legal.terms": "സേവന നിബന്ധനകൾ",
  "legal.privacy": "സ്വകാര്യതാ നയം",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "സ്വകാര്യ മെഷ് ആശയവിനിമയം",
  "onboarding.welcome.cta": "ആരംഭിക്കുക",
  "onboarding.welcome.cta_hint": "തുടരാൻ താഴെയുള്ള നിബന്ധനകൾ അംഗീകരിക്കുക",
  "onboarding.welcome.consent_a11y": "സേവന നിബന്ധനകളും സ്വകാര്യതാ നയവും അംഗീകരിക്കുക",
  "onboarding.welcome.open_terms": "സേവന നിബന്ധനകൾ തുറക്കുക",
  "onboarding.welcome.open_privacy": "സ്വകാര്യതാ നയം തുറക്കുക",
  "onboarding.welcome.consent":
    "{cta} ടാപ്പ് ചെയ്യുന്നതിലൂടെ, ഞങ്ങളുടെ {terms}, {privacy} എന്നിവ നിങ്ങൾ അംഗീകരിക്കുന്നു.",
  "onboarding.welcome.transfer": "മറ്റൊരു ഫോണിൽ നിന്ന് മാറ്റുക",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "നിങ്ങളുടെ ഐഡന്റിറ്റി സൃഷ്ടിക്കുന്നു",
  "onboarding.identity.body":
    "നിങ്ങളുടെ ക്രിപ്റ്റോഗ്രാഫിക് കീകൾ ഈ ഉപകരണത്തിൽ സൃഷ്ടിക്കുന്നു.\nഒന്നും എവിടേക്കും അയയ്ക്കുന്നില്ല.",
  "onboarding.identity.failed_heading": "നിങ്ങളുടെ കീകൾ സൃഷ്ടിക്കാനായില്ല",
  "onboarding.identity.failed_body":
    "കീകൾ സുരക്ഷിതമായി സൂക്ഷിക്കാൻ ഈ ഉപകരണം Airhop ആപ്പിനെ അനുവദിച്ചില്ല. വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ ഫോൺ റീസ്റ്റാർട്ട് ചെയ്ത് Airhop വീണ്ടും തുറക്കുക.",
  "onboarding.identity.steps_list_a11y":
    "ഘട്ടങ്ങൾ: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519 സ്റ്റാറ്റിക് കീ ജോഡി സൃഷ്ടിക്കുന്നു",
  "onboarding.identity.step.ed25519": "Ed25519 സൈനിംഗ് കീ ജോഡി സൃഷ്ടിക്കുന്നു",
  "onboarding.identity.step.keychain": "കീകൾ OS കീചെയിനിൽ സൂക്ഷിക്കുന്നു",
  "onboarding.identity.step.peer_id": "പിയർ ഐഡി കണ്ടെത്തുന്നു",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "മെഷിലെ നിങ്ങളുടെ പേര്",
  "onboarding.username.peer_id": "പിയർ ഐഡി",
  "onboarding.username.card_full_a11y":
    "മെഷിലെ നിങ്ങളുടെ പേര് {username}. പിയർ ഐഡി {peerID}. അൽഗോരിതം: {algorithm}. സ്റ്റോറേജ്: {storage}. അക്കൗണ്ട് ആവശ്യമുണ്ടോ: {account}.",
  "onboarding.username.explanation":
    "ഈ ഉപയോക്തൃനാമം നിങ്ങളുടെ പബ്ലിക് കീയിൽ നിന്ന് നിശ്ചിത രീതിയിൽ രൂപപ്പെടുത്തുന്നതാണ്. നിങ്ങളുടെ പിയർ ഐഡി കാണുന്ന എല്ലാ ഉപകരണത്തിലും ഇത് ഒന്നുതന്നെയാണ്.",
  "onboarding.username.cta": "Airhop ആപ്പിൽ പ്രവേശിക്കുക",
  "onboarding.username.prop.algorithm": "അൽഗോരിതം",
  "onboarding.username.prop.storage": "സ്റ്റോറേജ്",
  "onboarding.username.prop.storage_value": "OS കീചെയിനിൽ മാത്രം",
  "onboarding.username.prop.account": "അക്കൗണ്ട് ആവശ്യമുണ്ടോ",
  "onboarding.username.prop.account_value": "ഇല്ല",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "മറ്റൊരു ഫോണിൽ നിന്ന് മാറ്റുക",
  "onboarding.transfer.preparing": "തയ്യാറാകുന്നു",
  "onboarding.transfer.scan_heading": "പഴയ ഫോൺ ഉപയോഗിച്ച് ഈ കോഡ് സ്കാൻ ചെയ്യുക",
  "onboarding.transfer.step_open": "പഴയ ഫോണിൽ Airhop തുറക്കുക",
  "onboarding.transfer.step_go": "{tab} എന്നതിലേക്ക് പോകുക, തുടർന്ന് {row}",
  "onboarding.transfer.step_scan": "ഈ കോഡിന് നേരെ പിടിക്കുക",
  "onboarding.transfer.network_note":
    "രണ്ട് ഫോണുകളും ഒരേ വൈഫൈയിലോ ഹോട്ട്സ്പോട്ടിലോ ആയിരിക്കണം. ഒന്നും ഇന്റർനെറ്റ് വഴി പോകുന്നില്ല.",
  "onboarding.transfer.qr_a11y":
    "മാറ്റൽ കോഡ്. പഴയ ഫോണിലെ Airhop ഉപയോഗിച്ച് ഇത് സ്കാൻ ചെയ്യുക.",
  "onboarding.transfer.offline_title": "വൈഫൈയിലേക്ക് കണക്റ്റ് ചെയ്യുക",
  "onboarding.transfer.offline_body":
    "രണ്ട് ഫോണുകളും ഒരേ വൈഫൈയിലാക്കുക, അല്ലെങ്കിൽ ഒന്നിൽ ഹോട്ട്‌സ്പോട്ട് ഓണാക്കി മറ്റേതിൽ നിന്ന് അതിൽ ചേരുക. ഇന്റർനെറ്റ് ആവശ്യമില്ല.",
  "onboarding.transfer.incoming": "മാറ്റുന്നു: {name}",
  "onboarding.transfer.confirm_title": "പഴയ ഫോൺ പരിശോധിക്കുക",
  "onboarding.transfer.confirm_body":
    "പഴയ ഫോണിലും ഇതേ വാക്കുകൾ കാണിക്കണം. വ്യത്യസ്തമായ വാക്കുകൾ കാണിക്കുകയോ ഒന്നും കാണിക്കാതിരിക്കുകയോ ചെയ്താൽ, റദ്ദാക്കുക.",
  "onboarding.transfer.confirm_cta": "ഇവ യോജിക്കുന്നു",
  "onboarding.transfer.waiting_old": "പഴയ ഫോണിൽ {action} ടാപ്പ് ചെയ്യുക",
  "onboarding.transfer.receiving": "സ്വീകരിക്കുന്നു {percent}%",
  "onboarding.transfer.saving": "ഈ ഫോണിൽ സംരക്ഷിക്കുന്നു",
  "onboarding.transfer.releasing": "പഴയ ഫോണിൽ പൂർത്തിയാക്കുന്നു",
  "onboarding.transfer.keep_open":
    "ഇത് പൂർത്തിയാകുന്നത് വരെ രണ്ട് ഫോണുകളിലും ആപ്പ് തുറന്നുവയ്ക്കുക.",
  "onboarding.transfer.check_title": "പഴയ ഫോൺ പരിശോധിക്കുക",
  "onboarding.transfer.check_body":
    "എല്ലാം ഈ ഫോണിലുണ്ട്. തുടരുന്നതിന് മുമ്പ്, പഴയ ഫോൺ മായ്ച്ചുവെന്ന് അതിൽ കാണിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക, അല്ലെങ്കിൽ അതിൽ “ഈ ഫോൺ മായ്ക്കുക” തിരഞ്ഞെടുക്കുക.",
  "onboarding.transfer.failed_title": "മാറ്റൽ പൂർത്തിയായില്ല",
  "onboarding.transfer.failed_canceled":
    "പഴയ ഫോണിൽ മാറ്റൽ റദ്ദാക്കി. ഇവിടെ ഒന്നും സംരക്ഷിച്ചിട്ടില്ല.",
  "onboarding.transfer.failed_interrupted":
    "കണക്ഷൻ മുറിഞ്ഞു. ഇവിടെ ഒന്നും സംരക്ഷിച്ചിട്ടില്ല.",
  "onboarding.transfer.failed_storage":
    "എത്തിയത് സംരക്ഷിക്കാൻ ഈ ഫോണിന് കഴിഞ്ഞില്ല, അതിനാൽ ഒന്നും സൂക്ഷിച്ചിട്ടില്ല.",
  "onboarding.transfer.failed_incompatible":
    "പഴയ ഫോണിൽ Airhop ആപ്പിന്റെ പുതിയ പതിപ്പാണ്. ഈ ഫോൺ അപ്‌ഡേറ്റ് ചെയ്ത് വീണ്ടും ശ്രമിക്കുക.",
  "onboarding.transfer.failed_unavailable":
    "ഈ ഫോണിന് ഒരു പ്രാദേശിക നെറ്റ്‌വർക്ക് കണക്ഷൻ തുറക്കാനാകില്ല.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop ആപ്പിലേക്ക് സ്വാഗതം!",
  "onboarding.hello.p1":
    "bitchat അടിസ്ഥാനമാക്കി നിർമ്മിച്ച ഒരു സ്വതന്ത്ര, ഓപ്പൺ സോഴ്സ് സൈഡ് പ്രോജക്റ്റാണ് Airhop. ഇതിന് bitchat പ്രോജക്റ്റുമായി ബന്ധമോ അതിന്റെ അംഗീകാരമോ ഇല്ല, നിലവിലുള്ള ഏതെങ്കിലും ആപ്പിന്റെയോ സേവനത്തിന്റെയോ ആൾമാറാട്ടവുമല്ല. ഞാൻ നിർമ്മിക്കാനും കമ്മ്യൂണിറ്റിയുമായി പങ്കിടാനും ഇഷ്ടപ്പെടുന്ന ഒന്ന് മാത്രം.",
  "onboarding.hello.p2":
    "ഇത് ആദ്യത്തെ iOS, Android റിലീസാണ്. സുഹൃത്തുക്കളുമായി പരീക്ഷിച്ചിട്ടുണ്ടെങ്കിലും, ചില ബഗുകൾ നിങ്ങൾ കണ്ടേക്കാം. അങ്ങനെയുണ്ടായാൽ, അല്ലെങ്കിൽ ഒരു ഫീച്ചറിനെക്കുറിച്ച് ആശയമുണ്ടെങ്കിൽ, അറിയാൻ എനിക്ക് സന്തോഷമുണ്ട്. {github} എന്നതിൽ ഒരു ഇഷ്യൂ തുറക്കുക, അല്ലെങ്കിൽ {email} എന്ന വിലാസത്തിൽ എനിക്ക് ഇമെയിൽ അയയ്ക്കുക.",
  "onboarding.hello.p3":
    "Airhop നിങ്ങൾക്ക് ഉപകാരപ്പെടുന്നുവെങ്കിൽ, {github} എന്നതിൽ ഒരു സ്റ്റാർ നൽകുകയോ {store} എന്നതിൽ ഒരു റിവ്യൂ എഴുതുകയോ ചെയ്യുക. കൂടുതൽ ആളുകൾക്ക് പ്രോജക്റ്റ് കണ്ടെത്താൻ അത് സഹായിക്കും. പരീക്ഷിച്ചതിന് നന്ദി!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ഫോൺ ചോദിക്കുന്നതിന് മുമ്പ്",
  "onboarding.primer.lede": "ഓരോന്നും എന്ത് ചെയ്യുന്നു, എന്ത് ചെയ്യുന്നില്ല എന്ന് ഇവിടെയുണ്ട്.",
  "onboarding.primer.bluetooth.title": "ബ്ലൂടൂത്ത്",
  "onboarding.primer.bluetooth.body":
    "സമീപത്തുള്ള ഉപകരണങ്ങൾ കണ്ടെത്തുകയും അവയ്ക്കിടയിൽ സന്ദേശങ്ങൾ കൈമാറുകയും ചെയ്യുന്നു. ഇതാണ് മെഷ് സൃഷ്ടിക്കുന്നത്, ഇന്റർനെറ്റ് കണക്ഷൻ ഇല്ലാതെ ഇത് പ്രവർത്തിക്കും.",
  "onboarding.primer.location.title": "ലൊക്കേഷൻ",
  "onboarding.primer.location.body":
    "ഒരു തെരുവ് മുതൽ ഒരു മേഖല വരെയുള്ള സമീപ പ്രദേശ ചാനലുകളിൽ നിങ്ങളെ ഉൾപ്പെടുത്തുന്നു. Airhop ഒരിക്കലും നിങ്ങളെ ട്രാക്ക് ചെയ്യുന്നില്ല, നിങ്ങളുടെ കൃത്യമായ ലൊക്കേഷൻ ഒരിക്കലും ഉപകരണത്തിന് പുറത്ത് പോകുന്നില്ല.",
  "onboarding.primer.notifications.title": "അറിയിപ്പുകൾ",
  "onboarding.primer.notifications.body":
    "ആപ്പ് അടച്ചിരിക്കുമ്പോഴും പുതിയ സന്ദേശങ്ങൾക്ക് അലേർട്ടുകൾ സ്വീകരിക്കുക. അറിയിപ്പുകൾ നിങ്ങളുടെ ഉപകരണത്തിൽ തന്നെയാണ് സൃഷ്ടിക്കുന്നത്, സെർവറിന് പങ്കില്ല.",
  "onboarding.primer.footnote":
    "നിങ്ങൾക്ക് നിരസിക്കാം. സന്ദേശങ്ങൾ അപ്പോഴും ഇന്റർനെറ്റ് വഴി പോകും, പിന്നീട് ക്രമീകരണത്തിൽ തീരുമാനം മാറ്റാം.",
  "onboarding.primer.cta_a11y": "അനുമതി ചോദ്യങ്ങളിലേക്ക് തുടരുക",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ബ്ലൂടൂത്ത് ആക്സസ്",
  "permission.bluetooth.purpose": "മെഷ് വഴി സമീപത്തുള്ള ഉപകരണങ്ങൾ കണ്ടെത്താൻ",
  "permission.location.label": "ലൊക്കേഷൻ ആക്സസ്",
  "permission.location.purpose": "ബ്ലൂടൂത്ത് പരിധിക്കപ്പുറമുള്ള ലൊക്കേഷൻ ചാനലുകളിൽ എത്താൻ",
  "permission.open_settings": "ക്രമീകരണം തുറക്കുക",
  "permission.not_now": "ഇപ്പോൾ വേണ്ട",
  "permission.blocked_title": "{label} ഓഫാണ്",
  "permission.blocked_body": "{purpose}, ക്രമീകരണത്തിൽ ഇത് ഓണാക്കുക.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "എന്തോ കുഴപ്പം സംഭവിച്ചു",
  "error.boundary.body":
    "Airhop ഒരു അപ്രതീക്ഷിത പ്രശ്നം നേരിട്ടു, കാണിച്ചുകൊണ്ടിരുന്നത് നിർത്തേണ്ടി വന്നു.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "നിങ്ങളുടെ കീകൾ തുറക്കാനാകില്ല",
  "launch.keys_unreadable_body":
    "ഫോൺ Airhop കീകൾ അൺലോക്ക് ചെയ്തില്ല. ഫോൺ അൺലോക്ക് ചെയ്ത് വീണ്ടും ശ്രമിക്കുക.",
  "launch.start_over": "മായ്ച്ച് വീണ്ടും തുടങ്ങുക",
  "launch.start_over_confirm_title": "ഈ ഫോൺ മായ്ക്കണോ?",
  "launch.start_over_confirm_body":
    "ഈ ഫോണിലെ നിങ്ങളുടെ ഐഡന്റിറ്റി, സന്ദേശങ്ങൾ, കോൺടാക്റ്റുകൾ, വാലറ്റ് എന്നിവ നശിപ്പിക്കപ്പെടും, നിങ്ങൾ പുതിയ ഒരാളായി വീണ്ടും തുടങ്ങും. ഇത് പഴയപടിയാക്കാനാകില്ല.",

  // ---- App lock ----
  "lock.title": "Airhop ലോക്ക് ചെയ്തിരിക്കുന്നു",
  "lock.body": "ഫോണിന്റെ സ്ക്രീൻ ലോക്ക് ഉപയോഗിച്ച് അൺലോക്ക് ചെയ്യുക.",
  "lock.unlock": "അൺലോക്ക് ചെയ്യുക",
  "lock.auth_prompt": "Airhop തുറക്കാൻ ഇത് നിങ്ങളാണെന്ന് ഉറപ്പാക്കുക",

  // ---- Chats: channel list ----
  "chat.channels.default": "ഡിഫോൾട്ട് ചാനലുകൾ",
  "chat.channels.yours": "നിങ്ങളുടെ ചാനലുകൾ",
  "chat.channels.none": "ഇതുവരെ ചാനലുകളില്ല",
  "chat.channels.none_hint":
    "ചേരാനോ ഒരെണ്ണം സൃഷ്ടിക്കാനോ മുകളിലുള്ള {plus} ടാപ്പ് ചെയ്യുക.",
  "chat.channels.none_desc":
    "ഇതുവരെ ചാനലുകളില്ല. ചേരാനോ ഒരെണ്ണം സൃഷ്ടിക്കാനോ മുകളിലുള്ള ചേർക്കൽ ബട്ടൺ ഉപയോഗിക്കുക.",
  "chat.channels.show_fewer": "കുറച്ച് ഡിഫോൾട്ട് ചാനലുകൾ മാത്രം കാണിക്കുക",
  "chat.channels.show_less": "കുറച്ച് കാണിക്കുക",
  "chat.channels.info": "ചാനൽ വിവരം",
  "chat.channels.pin": "ചാനൽ പിൻ ചെയ്യുക",
  "chat.channels.unpin": "ചാനൽ അൺപിൻ ചെയ്യുക",
  "chat.channels.mute": "ചാനൽ മ്യൂട്ട് ചെയ്യുക",
  "chat.channels.unmute": "ചാനൽ അൺമ്യൂട്ട് ചെയ്യുക",
  "chat.channels.leave": "ചാനൽ വിടുക",
  "chat.channels.leave_confirm": "വിടുക",
  "chat.channels.clear_body":
    "{name} എന്ന ചാനലിലെ എല്ലാ സന്ദേശങ്ങളും ഇല്ലാതാക്കണോ? ഇത് പഴയപടിയാക്കാനാകില്ല.",
  "chat.channels.leave_body":
    "{name} എന്ന ചാനൽ വിടണോ? അതിലെ സന്ദേശങ്ങൾ ഇനി ലഭിക്കില്ല, അതിന്റെ ചരിത്രം ഈ ഉപകരണത്തിൽ നിന്ന് നീക്കം ചെയ്യും.",
  "chat.channels.more_options": "{name}: കൂടുതൽ ഓപ്ഷനുകൾ",
  "chat.channels.row_hint": "കൂടുതൽ ഓപ്ഷനുകൾക്ക് ഡബിൾ ടാപ്പ് ചെയ്ത് പിടിക്കുക",
  "chat.channels.teleported_tag": "{level}  ·  ദൂരെനിന്ന്",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ചാറ്റ് മായ്ക്കുക",
  "chat.dm.remove_contact": "കോൺടാക്റ്റ് നീക്കം ചെയ്യുക",
  "chat.dm.block": "ഈ വ്യക്തിയെ ബ്ലോക്ക് ചെയ്യുക",
  "chat.dm.block_confirm": "ബ്ലോക്ക് ചെയ്യുക",
  "chat.dm.delete": "ചാറ്റ് ഇല്ലാതാക്കുക",
  "chat.dm.delete_body":
    "ഇത് സംഭാഷണം നിങ്ങളുടെ ലിസ്റ്റിൽ നിന്ന് നീക്കം ചെയ്യുകയും അതിലെ സന്ദേശങ്ങൾ ഇല്ലാതാക്കുകയും ചെയ്യും. കോൺടാക്റ്റ് നിലനിൽക്കും, അവരിൽ നിന്നുള്ള പുതിയ സന്ദേശം പുതിയൊരു ചാറ്റ് തുടങ്ങും.",
  "chat.dm.in_range": "പരിധിയിൽ",
  "chat.dm.row_hint": "കൂടുതൽ ഓപ്ഷനുകൾക്ക് ഡബിൾ ടാപ്പ് ചെയ്ത് പിടിക്കുക",
  "chat.dm.none": "നേരിട്ടുള്ള സന്ദേശങ്ങളില്ല",
  "chat.dm.none_desc":
    "എൻക്രിപ്റ്റ് ചെയ്ത നേരിട്ടുള്ള ചാറ്റ് തുടങ്ങാൻ “മെഷ്” ടാബിൽ പോയി ഒരാളെ ടാപ്പ് ചെയ്യുക.",
  "chat.dm.contact_info": "കോൺടാക്റ്റ് വിവരം",
  "chat.group.info": "ഗ്രൂപ്പ് വിവരം",
  "chat.dm.pin": "ചാറ്റ് പിൻ ചെയ്യുക",
  "chat.dm.unpin": "ചാറ്റ് അൺപിൻ ചെയ്യുക",
  "chat.dm.mute": "ചാറ്റ് മ്യൂട്ട് ചെയ്യുക",
  "chat.dm.unmute": "ചാറ്റ് അൺമ്യൂട്ട് ചെയ്യുക",
  "chat.dm.clear_body":
    "{name} എന്നയാളുമായുള്ള എല്ലാ സന്ദേശങ്ങളും ഇല്ലാതാക്കണോ? ഇത് പഴയപടിയാക്കാനാകില്ല.",
  "chat.dm.remove_contact_body":
    "{name} എന്നയാളെ നീക്കം ചെയ്യണോ? ഇത് സംഭാഷണം ഇല്ലാതാക്കുകയും കോൺടാക്റ്റ് മറക്കുകയും ചെയ്യും. അവർ വീണ്ടും സന്ദേശം അയച്ചാൽ അവർക്ക് ഇപ്പോഴും നിങ്ങളെ ബന്ധപ്പെടാം.",
  "chat.dm.block_body":
    "{name} എന്നയാളെ ബ്ലോക്ക് ചെയ്യണോ? അവർ സമീപത്തുണ്ടെങ്കിൽ പോലും, “മെഷ്” ടാബിൽ അവരെ കാണില്ല, അവരിൽ നിന്ന് സന്ദേശങ്ങൾ ലഭിക്കുകയുമില്ല.",
  "chat.dm.more_options": "{name}: കൂടുതൽ ഓപ്ഷനുകൾ",
  "chat.dm.remove_contact_short": "കോൺടാക്റ്റ് നീക്കം ചെയ്യുക",
  "chat.dm.block_short": "കോൺടാക്റ്റ് ബ്ലോക്ക് ചെയ്യുക",
  "chat.dm.signing_key_refused":
    "{name} എന്നയാളുടേതെന്ന പേരിൽ ആരോ മറ്റൊരു കീ അവതരിപ്പിച്ചു, Airhop അത് നിരസിച്ചു. ഈ ചാറ്റ് നേരത്തെയുള്ള കീ തന്നെ നിലനിർത്തുന്നു.",
  "chat.dm.delete_short": "ചാറ്റ് ഇല്ലാതാക്കുക",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "സന്ദേശങ്ങൾ മായ്ക്കുക",
  "chat.clear_confirm": "മായ്ക്കുക",
  "chat.group_badge": "ഗ്രൂപ്പ്",
  "chat.more": "കൂടുതൽ",
  "chat.no_messages": "ഇതുവരെ സന്ദേശങ്ങളില്ല",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ഡ്രാഫ്റ്റ്: {draft}",
  "chat.presence.nearby_none": "സമീപത്ത് ആരുമില്ല",
  "chat.presence.active_none": "ആരും സജീവമല്ല",
  "chat.you": "നിങ്ങൾ",
  "chat.a11y.channel": "ചാനൽ {name}",
  "chat.a11y.group": "ഗ്രൂപ്പ് {name}",
  "chat.a11y.muted": "മ്യൂട്ട് ചെയ്തത്",
  "chat.a11y.pinned": "പിൻ ചെയ്തത്",
  "chat.pin_limit": "പരമാവധി {max} ചാറ്റുകൾ പിൻ ചെയ്യാം",
  "chat.pin_limit_body": "ഇടം ലഭിക്കാൻ ഒരെണ്ണം അൺപിൻ ചെയ്യുക.",

  // ---- Chats: start something new ----
  "chat.new.title": "പുതിയത് തുടങ്ങുക",
  "chat.new.channel": "സ്വകാര്യ ചാനൽ സൃഷ്ടിക്കുക",
  "chat.new.channel_label": "സ്വകാര്യ ചാനൽ",
  "chat.new.channel_desc":
    "ലിങ്ക് ഉള്ള ആർക്കും ചേരാവുന്ന ഒരു റൂം. ഒരെണ്ണം സൃഷ്ടിക്കുക, അല്ലെങ്കിൽ ലഭിച്ച ലിങ്ക് ഉപയോഗിച്ച് ചേരുക.",
  "chat.new.group": "സ്വകാര്യ ഗ്രൂപ്പ് സൃഷ്ടിക്കുക",
  "chat.new.group_label": "സ്വകാര്യ ഗ്രൂപ്പ്",
  "chat.new.group_desc":
    "നിശ്ചിത ആളുകളെ തിരഞ്ഞെടുക്കുക. പരമാവധി 64. ബ്ലൂടൂത്ത് വഴി, ഇന്റർനെറ്റ് ഓണായിരിക്കുമ്പോൾ അതുവഴിയും.",
  "chat.new.place": "geohash ഉപയോഗിച്ച് ഒരു സ്ഥലത്തേക്ക് പോകുക",
  "chat.new.place_label": "ഒരു സ്ഥലത്തേക്ക് പോകുക",
  "chat.new.place_desc": "geohash ഉപയോഗിച്ച് എവിടെയുമുള്ള ലൊക്കേഷൻ ചാനൽ തുറക്കുക.",
  "chat.new.reach": "എത്തുന്ന ദൂരം",
  "chat.new.reach_internet": "ബ്ലൂടൂത്ത് വഴിയും ഇന്റർനെറ്റ് വഴിയും അംഗങ്ങളിലേക്ക് എത്തുന്നു.",
  "chat.new.reach_mesh": "ബ്ലൂടൂത്ത് പരിധിയിൽ പ്രവർത്തിക്കുന്നു, ഇന്റർനെറ്റ് വഴിയല്ല.",
  "chat.new.reach_internet_desc":
    "ഇന്റർനെറ്റ് വഴിയും അംഗങ്ങളിലേക്ക് എത്തുന്നു. ചാനൽ സജീവമാണെന്ന് റിലേകൾക്ക് കാണാം, എന്നാൽ അതിലെ സന്ദേശങ്ങളോ അതിൽ ആരൊക്കെയുണ്ടെന്നോ ഒരിക്കലും കാണില്ല.",
  "chat.new.reach_mesh_desc":
    "ലോക്കൽ മെഷിൽ മാത്രം നിൽക്കുന്നു. ഏറ്റവും സ്വകാര്യം, ഒന്നും ബ്ലൂടൂത്ത് പരിധിക്ക് പുറത്ത് പോകുന്നില്ല.",
  "chat.new.join_link": "ക്ഷണ ലിങ്ക് ഉപയോഗിച്ച് സ്വകാര്യ ചാനലിൽ ചേരുക",
  "chat.new.back_to_chooser": "തിരഞ്ഞെടുക്കലിലേക്ക് മടങ്ങുക",
  "chat.new.create_channel": "ചാനൽ സൃഷ്ടിക്കുക",
  "chat.new.name_required": "ആദ്യം ചാനലിന്റെ പേര് നൽകുക",
  "chat.new.name_taken": "ആ പേര് ഇതിനകം എടുത്തിട്ടുണ്ട്",
  "chat.new.create": "സൃഷ്ടിക്കുക",
  "chat.new.e2ee":
    "എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്തത്. അംഗങ്ങൾക്ക് മാത്രമേ സന്ദേശങ്ങൾ വായിക്കാനാകൂ.",
  "chat.new.invite_only":
    "ക്ഷണം വഴി മാത്രം. നിങ്ങൾ ലിങ്ക് പങ്കിടുന്ന ആർക്കും ചേരാം. സമീപത്തുള്ളവരിൽ നിന്നുൾപ്പെടെ മറ്റെല്ലാവരിൽ നിന്നും ഇത് മറഞ്ഞിരിക്കും.",
  "chat.new.name_exists": "ഈ പേരിൽ ഒരു ചാനൽ ഇതിനകം നിലവിലുണ്ട്.",
  "chat.new.reach_bluetooth_chip": "ബ്ലൂടൂത്ത് മാത്രം",
  "chat.new.reach_internet_chip": "ബ്ലൂടൂത്ത് + ഇന്റർനെറ്റ്",
  "chat.new.have_link": "ക്ഷണ ലിങ്ക് ഉപയോഗിച്ച് ചേരുക",

  // ---- Chats: join by link ----
  "chat.join.title": "ലിങ്ക് ഉപയോഗിച്ച് ചേരുക",
  "chat.join.not_airhop": "അതൊരു Airhop ലിങ്ക് അല്ല.",
  "chat.join.reach_internet": "ബ്ലൂടൂത്ത് വഴിയും ഇന്റർനെറ്റ് വഴിയും അംഗങ്ങളിലേക്ക് എത്തുന്നു.",
  "chat.join.reach_mesh": "ബ്ലൂടൂത്ത് പരിധിയിൽ മാത്രം നിൽക്കുന്നു.",
  "chat.join.contact_card":
    "ഒരു കോൺടാക്റ്റ് കോഡ്. അവരെ നിങ്ങളുടെ കോൺടാക്റ്റുകളിൽ ചേർത്ത് ചാറ്റ് തുറക്കുന്നു.",
  "chat.join.unverified": "ആ ലിങ്ക് പരിശോധിച്ചുറപ്പിക്കാനായില്ല",
  "chat.join.unverified_body":
    "കോൺടാക്റ്റ് കോഡ് അതിന്റെ സ്വന്തം കീകളുമായി യോജിക്കുന്നില്ല, അതിനാൽ ചേർത്തില്ല. പുതിയൊരെണ്ണം അയയ്ക്കാൻ അവരോട് ആവശ്യപ്പെടുക.",
  "chat.join.paste": "ക്ലിപ്പ്‌ബോർഡിൽ നിന്ന് ഒട്ടിക്കുക",
  "chat.join.join": "ചേരുക",
  "chat.join.public_channel": "പൊതു ചാനൽ {name}. സമീപത്തുള്ള ആർക്കും ഇത് വായിക്കാം.",
  "chat.join.private_channel": "സ്വകാര്യ ചാനൽ {name}. {reach}",
  "chat.join.dm_with": "{name} എന്നയാളുമായി നേരിട്ടുള്ള സന്ദേശം.",
  "chat.join.joined_as": "ചേർന്ന പേര്: {name}",
  "chat.join.name_clash_body":
    "നിങ്ങൾ ഇതിനകം മറ്റൊരു {name} ചാനലിലുണ്ട്. ചാനൽ പേരുകൾ വെറും ലേബലുകളാണ്, അതിനാൽ ഈ ക്ഷണം സ്വന്തമായി ഒരു ചാനൽ തുറന്നു, നിങ്ങൾ ഉണ്ടായിരുന്ന ചാനലിന് മാറ്റമില്ല.",
  "chat.join.paste_hint":
    "Airhop ലിങ്ക് airhop:// എന്നതിൽ തുടങ്ങുന്നു. ഒരെണ്ണം ഇവിടെ ഒട്ടിക്കുക, അല്ലെങ്കിൽ ടാപ്പ് ചെയ്ത ലിങ്ക് പൂരിപ്പിച്ചത് പരിശോധിക്കുക.",
  "chat.join.key_note":
    "സ്വകാര്യ ചാനൽ ക്ഷണത്തിൽ കീ ഉണ്ട്, അതിനാൽ ചേരൽ ഉടനടിയാണ്, മറ്റാരോടും ഒന്നും ചോദിക്കേണ്ടതില്ല.",
  "chat.join.offline_note":
    "ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും. ലിങ്ക് ഈ ഉപകരണത്തിൽ തന്നെ വായിക്കുന്നു, സൃഷ്ടിച്ചയാൾ സജ്ജീകരിച്ച രീതിയിൽ ചാനൽ എത്തും.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ആ സെൽ തുറക്കാനായില്ല. അൽപ്പസമയത്തിന് ശേഷം വീണ്ടും ശ്രമിക്കുക.",
  "chat.jump.title": "ഒരു സ്ഥലത്തേക്ക് പോകുക",
  "chat.jump.globe": "ഗ്ലോബിൽ തിരഞ്ഞെടുക്കുക",
  "chat.jump.globe_note": "ഏത് സ്ഥലത്തേക്കും തിരിക്കുക. ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും.",
  "chat.jump.saved": "സംരക്ഷിച്ച സ്ഥലങ്ങൾ",
  "chat.jump.nearby": "സമീപം",
  "chat.jump.anywhere":
    "നിങ്ങൾ ഇല്ലാത്ത സ്ഥലത്തെ ഉൾപ്പെടെ, എവിടെയുമുള്ള പൊതു ലൊക്കേഷൻ ചാനൽ തുറക്കുക.",
  "chat.jump.geohash_note":
    "അതിന്റെ geohash നൽകുക. ലൊക്കേഷൻ ആ സെല്ലിൽ ഉൾപ്പെടുന്ന എല്ലാവരും ഈ ചാനൽ പങ്കിടുന്നു.",
  "chat.jump.teleport_note":
    "നിങ്ങളെ സമീപത്തുള്ളയാളായല്ല, ദൂരെനിന്നുള്ളയാളായി കാണിക്കും. ഇത് ഇന്റർനെറ്റ് വഴി മാത്രം എത്തുന്നു.",
  "chat.jump.level_cell": "{level} സെൽ",
  "chat.jump.already_here":
    "നിങ്ങൾ ഇതിനകം ഇവിടെയുണ്ട്. “പോകുക” നിങ്ങളുടെ {name} ചാനൽ തുറക്കും.",
  "chat.jump.dir.n": "വ",
  "chat.jump.dir.ne": "വ-കി",
  "chat.jump.dir.e": "കി",
  "chat.jump.dir.se": "തെ-കി",
  "chat.jump.dir.s": "തെ",
  "chat.jump.dir.sw": "തെ-പ",
  "chat.jump.dir.w": "പ",
  "chat.jump.dir.nw": "വ-പ",
  "chat.jump.open_n": "വടക്കുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_ne": "വടക്കുകിഴക്കുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_e": "കിഴക്കുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_se": "തെക്കുകിഴക്കുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_s": "തെക്കുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_sw": "തെക്കുപടിഞ്ഞാറുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_w": "പടിഞ്ഞാറുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_nw": "വടക്കുപടിഞ്ഞാറുള്ള സെൽ തുറക്കുക",
  "chat.jump.open_place": "{name} തുറക്കുക",
  "chat.jump.remove_place": "{name} സംരക്ഷിച്ച സ്ഥലങ്ങളിൽ നിന്ന് നീക്കം ചെയ്യുക",
  "chat.jump.go": "പോകുക",
  "chat.jump.how":
    "geohash കണ്ടെത്താൻ: ഒരു ലൊക്കേഷൻ ചാനൽ തുറക്കുക > അതിന്റെ പേരിൽ ടാപ്പ് ചെയ്യുക > അവിടെ നിന്ന് പകർത്തുക.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "തിരിക്കാൻ വലിക്കുക · സൂം ചെയ്യാൻ പിഞ്ച് ചെയ്യുക · ഫോക്കസ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",
  "chat.globe.zoom_in": "സെൽ തിരഞ്ഞെടുക്കാൻ സൂം ഇൻ ചെയ്യുക",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} എന്നതിലേക്ക് പോകുക",
  "chat.globe.larger": "വലിയ സെൽ",
  "chat.globe.smaller": "ചെറിയ സെൽ",
  "chat.globe.label": "ഗ്ലോബ്, കേന്ദ്രം {cell}",
  "chat.globe.adjust": "സെല്ലിന്റെ വലുപ്പം മാറ്റാൻ മുകളിലേക്കോ താഴേക്കോ സ്വൈപ്പ് ചെയ്യുക",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "എല്ലാ അംഗങ്ങളിലേക്കും എത്താനായില്ല. അവർ സമീപത്തുള്ളപ്പോൾ വീണ്ടും ശ്രമിക്കുക.",
  "chat.group.you_were_added": "നിങ്ങളെ {name} എന്ന ഗ്രൂപ്പിൽ ചേർത്തു.",
  "chat.timer.you_set_1": "അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ 1 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.you_set_7": "അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ 7 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.you_set_30": "അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ 30 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.you_off": "അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ ഓഫാക്കി",
  "chat.timer.you_set_local_1":
    "ഈ ഫോണിൽ അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ 1 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.you_set_local_7":
    "ഈ ഫോണിൽ അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ 7 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.you_set_local_30":
    "ഈ ഫോണിൽ അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ 30 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.you_off_local": "ഈ ഫോണിൽ അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ നിങ്ങൾ ഓഫാക്കി",
  "chat.timer.peer_set_1": "{name} അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ 1 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.peer_set_7": "{name} അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ 7 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.peer_set_30":
    "{name} അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ 30 ദിവസമായി സജ്ജീകരിച്ചു",
  "chat.timer.peer_off": "{name} അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ ഓഫാക്കി",
  "chat.timer.sheet_shared":
    "ഇനി മുതൽ അയയ്ക്കുന്ന സന്ദേശങ്ങൾക്ക്, രണ്ട് ഫോണുകളിലും. ഓരോന്നും അയച്ചയാളുടെ ഫോണിൽ അയച്ച സമയം മുതലും മറ്റേ ഫോണിൽ ആദ്യം വായിച്ച സമയം മുതലും എണ്ണിത്തുടങ്ങും. സ്ക്രീൻഷോട്ടുകൾ തടയാനാകില്ല.",
  "chat.timer.sheet_pending":
    "ഈ ഫോണിൽ സജ്ജീകരിച്ചു. അടുത്ത തവണ കണക്റ്റ് ചെയ്യുമ്പോൾ ഇത് {name} എന്നയാളിലേക്ക് എത്തും, തുടർന്ന് രണ്ട് ഫോണുകളിലും ബാധകമാകും.",
  "chat.timer.sheet_bitchat":
    "ഈ ഫോണിൽ മാത്രം. {name} എന്നയാളുടെ ആപ്പ് പങ്കിട്ട ടൈമറുകൾ പിന്തുണയ്ക്കുന്നില്ല.",
  "chat.timer.sheet_local":
    "തൽക്കാലം ഈ ഫോണിൽ മാത്രം. {name} എന്നയാളുടെ ആപ്പ് പങ്കിട്ട ടൈമറുകൾ പിന്തുണയ്ക്കുന്നുവെങ്കിൽ, അടുത്ത തവണ കണക്റ്റ് ചെയ്യുമ്പോൾ ഇത് അവരിലേക്ക് എത്തും.",
  "chat.group.invited": "നിങ്ങളെ {name} എന്ന ഗ്രൂപ്പിലേക്ക് ക്ഷണിച്ചിരിക്കുന്നു.",
  "chat.group.invited_you": "നിങ്ങളെ {name} എന്ന ഗ്രൂപ്പിലേക്ക് ക്ഷണിച്ചു",
  "chat.group.decline": "നിരസിക്കുക",
  "chat.group.decline_title": "{name} എന്ന ഗ്രൂപ്പിലേക്കുള്ള ക്ഷണം നിരസിക്കണോ?",
  "chat.group.decline_body":
    "{name} നിങ്ങളുടെ കോൺടാക്റ്റുകളിൽ ഇല്ല. അവരെ ബ്ലോക്ക് കൂടി ചെയ്താൽ, അവരിൽ നിന്ന് ഇനി ക്ഷണങ്ങളോ സന്ദേശങ്ങളോ ലഭിക്കില്ല.",
  "chat.group.decline_block": "നിരസിച്ച് ബ്ലോക്ക് ചെയ്യുക",
  "chat.group.you_were_removed":
    "നിങ്ങളെ {name} എന്ന ഗ്രൂപ്പിൽ നിന്ന് നീക്കം ചെയ്തു. ഇനി ഇവിടെ സന്ദേശങ്ങൾ വായിക്കാനോ അയയ്ക്കാനോ കഴിയില്ല.",
  "chat.group.removed_you": "നിങ്ങളെ {name} എന്ന ഗ്രൂപ്പിൽ നിന്ന് നീക്കം ചെയ്തു",
  "chat.group.add_failed": "അവരെ ചേർക്കാനായില്ല",
  "chat.group.add_failed_body":
    "ഒന്നും മാറിയില്ല. ഒന്നുകിൽ അവരിലേക്ക് ഇപ്പോൾ എത്താനാകില്ല, അല്ലെങ്കിൽ ഗ്രൂപ്പിൽ 64 പേർ നിറഞ്ഞു, അല്ലെങ്കിൽ നിങ്ങളല്ല അത് സൃഷ്ടിച്ചത്.",
  "chat.group.remove_failed": "അവരെ നീക്കം ചെയ്യാനായില്ല",
  "chat.group.remove_failed_body":
    "ഒന്നും മാറിയില്ല. ഗ്രൂപ്പ് സൃഷ്ടിച്ചയാൾക്ക് മാത്രമേ അതിൽ ആരൊക്കെ ഉണ്ടെന്ന് മാറ്റാനാകൂ.",
  "chat.group.leave_creator_body":
    "{name} എന്ന ഗ്രൂപ്പ് വിടണോ? നിങ്ങളാണ് ഈ ഗ്രൂപ്പ് സൃഷ്ടിച്ചത്, സൃഷ്ടിച്ചയാൾക്ക് മാത്രമേ അംഗങ്ങളെ ചേർക്കാനോ നീക്കം ചെയ്യാനോ കഴിയൂ, അതിനാൽ നിങ്ങൾ വിട്ടതിന് ശേഷം ആർക്കും അത് ചെയ്യാനാകില്ല. അതിന്റെ ചരിത്രം ഈ ഉപകരണത്തിൽ നിന്ന് നീക്കം ചെയ്യും.",
  "chat.group.e2ee":
    "എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്തത്. അംഗങ്ങൾക്ക് മാത്രമേ സന്ദേശങ്ങൾ വായിക്കാനാകൂ.",
  "chat.group.cap":
    "നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന പരമാവധി 64 പേർ. ക്ഷണ ലിങ്ക് ഇല്ല, അതിനാൽ ഒരെണ്ണം ഫോർവേഡ് ചെയ്ത് കിട്ടിയതുകൊണ്ട് ആരും ചേരില്ല.",
  "chat.group.reach":
    "ബ്ലൂടൂത്ത് പരിധിയിലുള്ള അംഗങ്ങൾക്ക് സന്ദേശങ്ങൾ നേരിട്ട് ലഭിക്കും. മറ്റുള്ളവർക്ക് ഇന്റർനെറ്റ് ഓണായിരിക്കുമ്പോൾ അതുവഴിയോ, പരിധിയിൽ തിരിച്ചെത്തുമ്പോഴോ ലഭിക്കും.",
  "chat.group.members_label": "അംഗങ്ങൾ",
  "chat.group.none_in_range":
    "ആരും പരിധിയിലില്ല. ഗ്രൂപ്പ് സൃഷ്ടിക്കുമ്പോൾ അംഗങ്ങൾ സമീപത്തുണ്ടായിരിക്കണം.",
  "chat.group.create_title": "ഗ്രൂപ്പ് സൃഷ്ടിക്കുക",
  "chat.group.name_placeholder": "ഗ്രൂപ്പിന്റെ പേര്",
  "chat.group.create": "സൃഷ്ടിക്കുക",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ലോക്കൽ മെഷ് · ബ്ലൂടൂത്ത് മാത്രം",
  "chat.scope.mesh_desc":
    "ബ്ലൂടൂത്ത് പരിധിയിലുള്ള (ഏകദേശം 10 മുതൽ 100 മീറ്റർ വരെ) ഉപകരണങ്ങളിലേക്ക് എത്തുന്നു. ഇന്റർനെറ്റ് ആവശ്യമില്ല. പ്രാദേശിക ഏകോപനത്തിന് അനുയോജ്യം.",
  "chat.scope.block": "തെരുവ് · ~100m",
  "chat.scope.block_desc":
    "തെരുവ് തലത്തിലുള്ള വ്യാപ്തി. ബ്ലൂടൂത്ത് പരിധിക്ക് പുറത്താണെങ്കിലും സമീപത്തുള്ളവർക്ക് പങ്കെടുക്കാൻ സന്ദേശങ്ങൾ ഇന്റർനെറ്റ് വഴി ബ്രിഡ്ജ് ചെയ്യുന്നു.",
  "chat.scope.neighborhood": "അയൽപക്കം · ~1km",
  "chat.scope.neighborhood_desc":
    "അയൽപക്ക വ്യാപ്തി. റിലേകളുടെ സഹായത്താൽ, നേരിട്ടുള്ള ബ്ലൂടൂത്ത് ലിങ്ക് ഇല്ലെങ്കിലും പ്രദേശത്തുടനീളമുള്ളവരിലേക്ക് എത്താം.",
  "chat.scope.city": "നഗരം · ~10km",
  "chat.scope.city_desc":
    "നഗരം മുഴുവനുമുള്ള ചാനൽ. മെട്രോ പ്രദേശത്തുടനീളമുള്ളവരിലേക്ക് എത്താൻ ലൊക്കേഷൻ അടിസ്ഥാനമാക്കിയ ഇന്റർനെറ്റ് റിലേകൾ ഉപയോഗിക്കുന്നു.",
  "chat.scope.province": "പ്രവിശ്യ അല്ലെങ്കിൽ സംസ്ഥാനം · ~100km",
  "chat.scope.province_desc":
    "പ്രവിശ്യ അല്ലെങ്കിൽ സംസ്ഥാന വ്യാപ്തി. നൂറുകണക്കിന് കിലോമീറ്ററുകളിലുടനീളം എത്താൻ ഇന്റർനെറ്റ് വഴി ബ്രിഡ്ജ് ചെയ്യുന്നു.",
  "chat.scope.country": "രാജ്യം അല്ലെങ്കിൽ മേഖല · ~1000km",
  "chat.scope.country_desc":
    "രാജ്യം മുഴുവനുമുള്ള വ്യാപ്തി. മേഖലയിലെ ഏതൊരു Airhop അല്ലെങ്കിൽ bitchat ഉപയോക്താവിനും ചേരാനും സന്ദേശങ്ങൾ വായിക്കാനും കഴിയും.",
  "chat.transport.bluetooth": "ബ്ലൂടൂത്ത് മാത്രം",
  "chat.transport.both": "ബ്ലൂടൂത്ത് + ഇന്റർനെറ്റ്",
  "chat.transport.internet": "ഇന്റർനെറ്റ് മാത്രം",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "കമാൻഡ് /{cmd}: {hint}",
  "chat.cmd.hug_hint": "സ്നേഹത്തോടെ ഒരു ആലിംഗനം അയയ്ക്കുക",
  "chat.cmd.slap_hint": "വലിയൊരു മീൻ കൊണ്ട് അടിക്കുക",
  "chat.cmd.emote_needs_target": "ആരെയെന്ന് പറയുക, ഉദാഹരണത്തിന് /{command} @പേര്",
  "chat.status.sending": "അയയ്ക്കുന്നു…",
  "chat.status.undo_send": "അയയ്ക്കൽ പഴയപടിയാക്കുക",
  "chat.status.undo": "പഴയപടിയാക്കുക",
  "chat.status.sent": "അയച്ചു",
  "chat.status.received": "ലഭിച്ചു",
  "chat.status.failed": "പരാജയപ്പെട്ടു",
  "chat.status.canceled": "റദ്ദാക്കി",
  "chat.status.waiting": "കാത്തിരിക്കുന്നു",
  "chat.status.sending_short": "അയയ്ക്കുന്നു",
  "chat.status.receiving": "സ്വീകരിക്കുന്നു",
  "chat.thread.not_available": "ഇവിടെ ലഭ്യമല്ല",
  "chat.thread.relay_no_media":
    "റിലേ നോഡ് സന്ദേശങ്ങൾ കൈമാറുന്നു, എന്നാൽ അറ്റാച്ച്‌മെന്റുകളോ ശബ്ദസന്ദേശങ്ങളോ തുറക്കില്ല.",
  "chat.thread.private_channel": "സ്വകാര്യ ചാനൽ",
  "chat.thread.location_channel": "ലൊക്കേഷൻ ചാനൽ",
  "chat.thread.public_channel": "പൊതു ചാനൽ",
  "chat.thread.notices": "ഈ ചാനലിലെ നോട്ടീസുകൾ",
  "chat.thread.invite": "ഈ ചാനലിലേക്ക് ഒരാളെ ക്ഷണിക്കുക",
  "chat.thread.location_off": "ലൊക്കേഷൻ ഓഫ് · സമീപത്തുള്ളവരിലേക്ക് മാത്രം എത്തുന്നു",
  "chat.thread.not_in_range": "സമീപത്തില്ല. ഇന്റർനെറ്റ് വഴി എത്തിക്കുന്നു.",
  "chat.thread.not_nearby":
    "സമീപത്തില്ല. അവർ പരിധിയിൽ തിരിച്ചെത്തുമ്പോഴോ ഓൺലൈനാകുമ്പോഴോ എത്തിക്കും.",
  "chat.thread.no_keys":
    "അവർക്ക് സന്ദേശം അയയ്ക്കാൻ, നിങ്ങൾ ബ്ലൂടൂത്ത് പരിധിയിലായിരിക്കണം, അല്ലെങ്കിൽ അവരുടെ കോഡ് സ്കാൻ ചെയ്യണം.",
  "chat.geo.card_received":
    "{name} അവരുടെ കോൺടാക്റ്റ് പങ്കിട്ടു. നിങ്ങളിൽ ആരെങ്കിലും സ്ഥലം മാറിയാലും സംസാരം തുടരാൻ നിങ്ങളുടേതും തിരികെ പങ്കിടുക.",
  "chat.geo.exchange_complete":
    "കോൺടാക്റ്റുകൾ കൈമാറി. ഇനി എവിടെ നിന്നും നിങ്ങൾക്ക് പരസ്പരം ബന്ധപ്പെടാം.",
  "chat.geo.keep_person": "ഈ വ്യക്തിയെ നിലനിർത്തുക",
  "chat.geo.keep_person_desc":
    "നിങ്ങളിൽ ആരെങ്കിലും സ്ഥലം മാറിയാലും സംസാരം തുടരാൻ നിങ്ങളുടെ കോൺടാക്റ്റ് പങ്കിടുക. അവർക്ക് നിങ്ങളുടെ സ്ഥിരം ഐഡന്റിറ്റി അറിയാനാകും.",
  "chat.geo.card_sent": "പങ്കിട്ടു · അവരുടേതിനായി കാത്തിരിക്കുന്നു",
  "chat.thread.left_cell":
    "നിങ്ങൾ ഈ പ്രദേശം വിട്ടു, അതിനാൽ അവർക്ക് ഇവിടെ നിങ്ങളിലേക്ക് എത്താനാകില്ല. എവിടെയും സംസാരം തുടരാൻ കോൺടാക്റ്റുകൾ കൈമാറുക.",
  "chat.thread.no_route":
    "ഇപ്പോൾ അവരിലേക്ക് എത്താനാകില്ല. ഒരു വഴി ലഭ്യമാകുമ്പോൾ സന്ദേശം അയയ്ക്കും.",
  "chat.thread.empty": "ഇതുവരെ സന്ദേശങ്ങളില്ല",
  "chat.thread.empty_desc": "എൻക്രിപ്റ്റ് ചെയ്ത ഒരു സംഭാഷണം തുടങ്ങുക.",
  "chat.thread.jump_latest": "ഏറ്റവും പുതിയ സന്ദേശത്തിലേക്ക് പോകുക",
  "chat.thread.nostr_key": "Nostr പബ്ലിക് കീ",
  "chat.thread.in_range": "പരിധിയിൽ",
  "chat.thread.message": "സന്ദേശം",
  "chat.thread.message_placeholder": "സന്ദേശം…",
  "chat.thread.length_full": "സന്ദേശം നിറഞ്ഞു",
  "chat.thread.waiting_for": "{name} തിരിച്ചെത്താൻ കാത്തിരിക്കുന്നു · {percent}",
  "chat.transfer.progress": "{done} / {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} ബാക്കി",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "ആൾ",
  "chat.thread.cancel_transfer": "{name} റദ്ദാക്കുക",
  "chat.thread.hide_transfer": "പുരോഗതി മറയ്ക്കുക",
  "chat.thread.hide_transfer_hint": "ഫയൽ അപ്പോഴും എത്തും",
  "chat.thread.bridged": "ബ്രിഡ്ജ് വഴി",
  "chat.thread.invite_body":
    "Airhop ആപ്പിലെ {channel} ചാനലിൽ എന്നോടൊപ്പം ചേരൂ — ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കുന്ന സ്വകാര്യ മെഷ് സന്ദേശമയയ്ക്കൽ.",
  "chat.thread.view_info": "{name}: വിവരം കാണുക",
  "chat.board.urgent_one": "അടിയന്തര നോട്ടീസ്, അയച്ചത്: {author} · {content}",
  "chat.board.urgent_one_anon": "അടിയന്തര നോട്ടീസ് · {content}",
  "chat.thread.say_something": "{channel} ചാനലിൽ എന്തെങ്കിലും പറയുക.",
  "chat.thread.unconfirmed_since": "{date} മുതൽ ഡെലിവറി സ്ഥിരീകരിച്ചിട്ടില്ല",
  "chat.thread.no_reach": "സമീപത്ത് ആരുമില്ല · ഇതുവരെ ആർക്കും ലഭിച്ചിട്ടില്ല",
  "chat.thread.channel_needs_internet":
    "ഇന്റർനെറ്റ് ഓഫ് · ഈ ചാനൽ ബ്ലൂടൂത്ത് പരിധിയിലുള്ളവരിലേക്ക് മാത്രം എത്തുന്നു",
  "chat.thread.cell_needs_internet":
    "ഇന്റർനെറ്റ് ഓഫ് · ഈ സെല്ലിലേക്ക് ഇന്റർനെറ്റ് വഴി മാത്രമേ എത്താനാകൂ",
  "chat.thread.geo_dm_needs_internet":
    "ഇന്റർനെറ്റ് ഓഫ് · ഈ സംഭാഷണം ഇന്റർനെറ്റ് വഴി മാത്രമാണ് എത്തിക്കുന്നത്",
  "chat.thread.via_gateway":
    "ഇന്റർനെറ്റ് ഓഫ് · സമീപത്തുള്ള ഒരു ഉപകരണം ഇത് നിങ്ങൾക്കായി ഓൺലൈനിൽ എത്തിക്കുന്നു",
  "chat.thread.group_queued":
    "ഈ ഗ്രൂപ്പിലെ ആരും ഇതുവരെ സമീപത്തില്ല. അവർ എത്തുമ്പോൾ ഇത് അവരിലേക്ക് എത്തും.",
  "chat.thread.no_group_key": "നിങ്ങൾ ഇനി ഈ ഗ്രൂപ്പിൽ ഇല്ല, അതിനാൽ ഇത് അയയ്ക്കാനാകില്ല",
  "chat.thread.no_reach_offline":
    "ഇന്റർനെറ്റ് ഓഫ്, സമീപത്ത് ആരുമില്ല · ഇതുവരെ ആർക്കും ലഭിച്ചിട്ടില്ല",
  "chat.thread.mention": "{name} എന്നയാളെ പരാമർശിക്കുക",
  "chat.thread.someone_talking": "{hold}. {name} സംസാരിക്കുന്നു.",
  "chat.thread.attach_note":
    "വീഡിയോകളും ഫയലുകളും ബ്ലൂടൂത്ത് പരിധിയിൽ മാത്രമേ അയയ്ക്കൂ. നിങ്ങൾ ഓൺലൈനിലായിരിക്കുമ്പോൾ ഫോട്ടോകളും ശബ്ദസന്ദേശങ്ങളും ഇന്റർനെറ്റ് കോൺടാക്റ്റുകളിലേക്കും എത്തും.",
  "chat.thread.media_securing":
    "ആദ്യം അവരുമായി എൻക്രിപ്ഷൻ സജ്ജീകരിക്കുന്നു. അൽപ്പസമയത്തിന് ശേഷം വീണ്ടും ശ്രമിക്കുക.",
  "chat.thread.media_unsupported":
    "അവരുടെ ആപ്പിന് എൻക്രിപ്റ്റ് ചെയ്ത ഫോട്ടോകളോ ശബ്ദസന്ദേശങ്ങളോ സ്വീകരിക്കാനാകില്ല, അതിനാൽ ഇത് അയച്ചില്ല.",
  "chat.thread.media_tor":
    "Tor ഓണായിരിക്കുമ്പോൾ ഫോട്ടോകളും ശബ്ദസന്ദേശങ്ങളും ഇന്റർനെറ്റ് വഴി അയയ്ക്കാനാകില്ല.",
  "chat.thread.message_peer": "{name} എന്നയാൾക്ക് സന്ദേശം അയയ്ക്കുക",
  "chat.thread.send": "സന്ദേശം അയയ്ക്കുക",
  "chat.thread.group": "ഗ്രൂപ്പ്",
  "chat.bridge.nearby_only": "സമീപത്ത് മാത്രം: ഈ സന്ദേശം മെഷ് ബ്രിഡ്ജിൽ നിന്ന് ഒഴിവാക്കുക",
  "chat.bridge.nearby_label": "സമീപത്ത് മാത്രം · ബ്ലൂടൂത്തിൽ മാത്രം",
  "chat.bridge.bridging_label":
    "സമീപ പ്രദേശങ്ങളിലേക്ക് ബ്രിഡ്ജ് ചെയ്യുന്നു · സമീപത്ത് മാത്രമാക്കാൻ ടാപ്പ് ചെയ്യുക",
  "chat.screenshot.you_took": "നിങ്ങൾ ഒരു സ്ക്രീൻഷോട്ട് എടുത്തു",
  "chat.screenshot.you_took_private":
    "നിങ്ങൾ ഒരു സ്ക്രീൻഷോട്ട് എടുത്തു · ആരെയും അറിയിച്ചില്ല",
  "chat.screenshot.peer_took": "{name} ഒരു സ്ക്രീൻഷോട്ട് എടുത്തു",
  "chat.screenshot.notified_dm":
    "നിങ്ങൾ ഈ സംഭാഷണത്തിന്റെ സ്ക്രീൻഷോട്ട് എടുത്തതായി {name} എന്നയാളെ അറിയിച്ചു.",
  "chat.screenshot.notified":
    "നിങ്ങൾ സ്ക്രീൻഷോട്ട് എടുത്തതായി ഈ ചാനലിലെ എല്ലാവരെയും അറിയിച്ചു.",
  "chat.screenshot.not_notified":
    "ആരെയും അറിയിച്ചില്ല. ഇതൊരു പൊതു ചാനലാണ്, അതിനാൽ സ്ക്രീൻഷോട്ട് പ്രഖ്യാപിക്കുന്നത് നിങ്ങൾ ഇവിടെ ഉണ്ടായിരുന്നുവെന്ന് രേഖപ്പെടുത്തും.",
  "chat.thread.error": "പിശക്",
  "chat.thread.go_back": "മടങ്ങുക",
  "chat.bubble.via_bridge": "മെഷ് ബ്രിഡ്ജ് വഴി",
  "chat.bubble.view_profile": "{name} എന്നയാളുടെ പ്രൊഫൈൽ കാണുക",
  "chat.bubble.forwarded": "ഫോർവേഡ് ചെയ്തത്",
  "chat.bubble.attachment": "അറ്റാച്ച്‌മെന്റ്",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "കൂടുതൽ ഓപ്ഷനുകൾക്ക് ഡബിൾ ടാപ്പ് ചെയ്ത് പിടിക്കുക",
  "chat.bubble.more_options": "കൂടുതൽ ഓപ്ഷനുകൾ",
  "chat.bubble.open_link": "{link} തുറക്കുക",
  "chat.bubble.link_confirm_body":
    "Airhop ആപ്പിന് പുറത്ത്, നിങ്ങളുടെ ബ്രൗസറിൽ തുറക്കും. സൈറ്റിന് നിങ്ങളുടെ IP വിലാസം കാണാനാകും.",
  "chat.bubble.link_confirm_open": "തുറക്കുക",
  "chat.bubble.status_delivered": "ഡെലിവർ ചെയ്തു",
  "chat.bubble.status_read": "വായിച്ചു",
  "chat.bubble.failed_retry": "അയയ്ക്കാനായില്ല. വീണ്ടും ശ്രമിക്കാൻ ടാപ്പ് ചെയ്യുക.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "സന്ദേശ വിവരം",
  "chat.info.delivered_to": "ഡെലിവർ ചെയ്തു: {name}",
  "chat.info.read_by": "വായിച്ചത്: {name}",
  "chat.info.group_reach_desc": "ഇപ്പോൾ എത്താനാകും, ഡെലിവറി സ്ഥിരീകരണമല്ല",
  "chat.info.group_alone": "മറ്റ് അംഗങ്ങളില്ല",
  "chat.info.today_at": "ഇന്ന് {time}",
  "chat.info.sending": "അയയ്ക്കുന്നു…",
  "chat.info.failed": "അയയ്ക്കാനായില്ല",
  "chat.info.courier": "ഒരു സുഹൃത്ത് എത്തിക്കും",
  "chat.info.courier_desc": "പരമാവധി ശ്രമിച്ചുള്ള ഡെലിവറിക്കായി മെഷിന് കൈമാറി",
  "chat.info.sent": "അയച്ചു",
  "chat.info.queued": "അയയ്ക്കാൻ കാത്തിരിക്കുന്നു",
  "chat.info.queued_desc": "അവരിലേക്ക് ഒരു വഴി ലഭിക്കുന്നത് വരെ ഈ ഫോണിൽ സൂക്ഷിക്കുന്നു",
  "chat.info.waiting": "കാത്തിരിക്കുന്നു…",
  "chat.info.reclaimed": "തിരികെ എടുത്തു",
  "chat.info.reclaimed_desc":
    "നിങ്ങൾ ഈ പേയ്‌മെന്റ് വാലറ്റിലേക്ക് തിരികെ എടുത്തു, അതിനാൽ ഇത് ഡെലിവർ ചെയ്യില്ല",
  "chat.action.info": "സന്ദേശ വിവരം",
  "chat.action.save_photos": "ഫോട്ടോകളിൽ സംരക്ഷിക്കുക",
  "chat.action.save_copy": "പകർപ്പ് സംരക്ഷിക്കുക",
  "chat.action.forward": "ഫോർവേഡ് ചെയ്യുക",
  "chat.action.select": "തിരഞ്ഞെടുക്കുക",
  "chat.select.cancel": "തിരഞ്ഞെടുക്കൽ റദ്ദാക്കുക",
  "chat.action.reply": "മറുപടി നൽകുക",
  "chat.action.react": "{emoji} ഉപയോഗിച്ച് പ്രതികരിക്കുക",
  "chat.reply.replying_to": "മറുപടി: {name}",
  "chat.reply.cancel": "മറുപടി റദ്ദാക്കുക",
  "chat.reply.a11y": "{name} എന്നയാൾക്കുള്ള മറുപടി ({snippet}): {body}",
  "chat.reply.show_quoted": "ഉദ്ധരിച്ച സന്ദേശം കാണിക്കുക",
  "chat.reaction.chip": "{emoji} പ്രതികരണം",
  "chat.preview.reaction": "പ്രതികരിച്ചു {emoji}",
  "chat.preview.ecash": "ecash",
  "chat.remote_media.body":
    "bitchat ആപ്പിൽ നിന്ന് പങ്കിട്ടത്. Airhop ആപ്പിന് ഇത് തുറക്കാനാകില്ല.",
  "chat.remote_media.tap_load": "ലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",
  "chat.remote_media.loading": "ലോഡ് ചെയ്യുന്നു…",
  "chat.remote_media.failed": "ലോഡ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കാൻ ടാപ്പ് ചെയ്യുക.",
  "chat.remote_media.internet_off": "ഇന്റർനെറ്റ് ഓഫാണ്",
  "chat.remote_media.tor_paused": "Tor ഓണായിരിക്കുമ്പോൾ താൽക്കാലികമായി നിർത്തി",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "ക്യാമറ",
  "chat.attach.camera_desc": "ഫോട്ടോയോ വീഡിയോയോ എടുക്കുക",
  "chat.attach.camera_desc_photo": "ഫോട്ടോ എടുക്കുക",
  "chat.attach.video": "വീഡിയോ റെക്കോർഡ് ചെയ്യുക",
  "chat.attach.video_desc": "ചെറിയൊരു ക്ലിപ്പ് റെക്കോർഡ് ചെയ്യുക",
  "chat.attach.library": "ഫോട്ടോ ലൈബ്രറി",
  "chat.attach.library_desc": "ലൈബ്രറിയിൽ നിന്ന് തിരഞ്ഞെടുക്കുക",
  "chat.attach.document": "ഡോക്യുമെന്റ്",
  "chat.attach.document_desc": "ഏത് ഫയലോ PDF ഫയലോ അയയ്ക്കുക",
  "chat.attach.voice": "ശബ്ദസന്ദേശം",
  "chat.attach.voice_desc": "ശബ്ദസന്ദേശം റെക്കോർഡ് ചെയ്ത് അയയ്ക്കുക",
  "chat.attach.ecash": "ecash അയയ്ക്കുക",
  "chat.attach.ecash_desc": "വാലറ്റിൽ നിന്ന് Cashu sats അയയ്ക്കുക",
  "chat.attach.location": "ലൊക്കേഷൻ",
  "chat.attach.location_desc": "നിങ്ങൾ ഇപ്പോൾ എവിടെയാണെന്ന് അയയ്ക്കുക",
  "chat.attach.live": "ലൈവ് ആകുക",
  "chat.attach.live_desc": "നിങ്ങളുടെ ക്യാമറ സമീപത്തുള്ളവരിലേക്ക് സ്ട്രീം ചെയ്യുക",
  "chat.attach.title": "അറ്റാച്ച് ചെയ്യുക",
  "chat.attach.send_anyway": "എന്തായാലും അയയ്ക്കുക",
  "chat.attach.bitchat_unopenable": "അവർക്ക് ഇത് തുറക്കാനായേക്കില്ല",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat ഉപയോഗിക്കുന്നു. അത് ഫോട്ടോകളും ശബ്ദസന്ദേശങ്ങളും കാണിക്കും, എന്നാൽ മറ്റെന്തും തുറക്കാനാകാത്ത ഫയലായി കാണിക്കും. ഇത് എത്തും, എന്നാൽ അവർക്ക് കാണാനായേക്കില്ല.",
  "chat.attach.file": "ഫയൽ അറ്റാച്ച് ചെയ്യുക",
  "chat.attach.unavailable": "അറ്റാച്ച്‌മെന്റുകൾ ഇവിടെ ലഭ്യമല്ല",
  "chat.attach.not_sent": "അറ്റാച്ച്‌മെന്റ് അയച്ചില്ല",
  "chat.attach.empty_file": "ആ ഫയൽ ശൂന്യമാണ്, അതിനാൽ അയയ്ക്കാൻ ഒന്നുമില്ല.",
  "chat.attach.read_failed":
    "ആ ഫയൽ വായിക്കുന്നതിൽ എന്തോ കുഴപ്പം സംഭവിച്ചു. മറ്റൊന്ന് ശ്രമിക്കുക.",
  "chat.attach.caption": "അടിക്കുറിപ്പ് ചേർക്കുക…",
  "chat.attach.send": "അറ്റാച്ച്‌മെന്റ് അയയ്ക്കുക",
  "chat.attach.generic": "അറ്റാച്ച്‌മെന്റ്",
  "chat.video_prep.preparing": "വീഡിയോ തയ്യാറാക്കുന്നു",
  "chat.video_prep.retrying": "വലുപ്പം കുറയ്ക്കുന്നു",
  "chat.video_prep.waiting": "വീഡിയോ തയ്യാറാക്കാൻ കാത്തിരിക്കുന്നു",
  "chat.video_prep.cancel": "ഈ വീഡിയോ തയ്യാറാക്കുന്നത് നിർത്തുക",
  "chat.video_prep.too_large":
    "അയയ്ക്കാൻ പാകത്തിന് ഈ വീഡിയോയുടെ വലുപ്പം കുറയ്ക്കാനായില്ല.",
  "chat.video_prep.unreadable": "ഈ വീഡിയോ തുറക്കാനായില്ല. മറ്റൊന്ന് ശ്രമിക്കുക.",
  "chat.video_prep.failed":
    "ആ വീഡിയോ തയ്യാറാക്കുന്നതിൽ എന്തോ കുഴപ്പം സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക.",
  "chat.video_prep.interrupted":
    "വീഡിയോ തയ്യാറാകുന്നതിന് മുമ്പ് നിങ്ങൾ Airhop വിട്ടു. വീണ്ടും അയയ്ക്കാൻ ശ്രമിക്കുക.",
  "chat.trim.play": "പ്രിവ്യൂ പ്ലേ ചെയ്യുക",
  "chat.trim.pause": "പ്രിവ്യൂ താൽക്കാലികമായി നിർത്തുക",
  "chat.trim.start": "ക്ലിപ്പിന്റെ തുടക്കം",
  "chat.trim.end": "ക്ലിപ്പിന്റെ അവസാനം",
  "chat.media.view_full": "ഫോട്ടോ പൂർണ്ണ സ്ക്രീനിൽ കാണുക",
  "chat.media.gone_photo": "ഫോട്ടോ ഈ ഉപകരണത്തിലില്ല",
  "chat.media.gone_video": "വീഡിയോ ഈ ഉപകരണത്തിലില്ല",
  "chat.media.gone_voice": "ശബ്ദസന്ദേശം ഈ ഉപകരണത്തിലില്ല",
  "chat.media.gone_file": "ഫയൽ ഈ ഉപകരണത്തിലില്ല",
  "chat.media.gone_note":
    "ഈ ഫോണിൽ നിന്ന് മായ്ച്ചു, അല്ലെങ്കിൽ പഴയ ഫോണിൽ നിന്ന് മാറ്റിയില്ല",
  "chat.media.ask_resend": "വീണ്ടും ചോദിക്കുക",
  "chat.media.resend_draft": "ആ {kind} ഒന്നുകൂടി അയയ്ക്കാമോ?",
  "chat.media.kind_photo": "ഫോട്ടോ",
  "chat.media.kind_video": "വീഡിയോ",
  "chat.media.kind_voice": "ശബ്ദസന്ദേശം",
  "chat.media.kind_file": "ഫയൽ",
  "chat.media.pause_voice": "ശബ്ദസന്ദേശം താൽക്കാലികമായി നിർത്തുക",
  "chat.media.play_voice": "ശബ്ദസന്ദേശം പ്ലേ ചെയ്യുക",
  "chat.media.pause_video": "വീഡിയോ താൽക്കാലികമായി നിർത്തുക",
  "chat.media.play_video": "വീഡിയോ പ്ലേ ചെയ്യുക",
  "chat.media.voice_back": "5 സെക്കൻഡ് പിന്നോട്ട്",
  "chat.media.voice_forward": "5 സെക്കൻഡ് മുന്നോട്ട്",
  "chat.media.image": "ചിത്രം",
  "chat.media.tap_load_photo": "ഫോട്ടോ ലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",
  "chat.media.tap_load_voice": "ശബ്ദസന്ദേശം ലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",
  "chat.media.open_document": "{name} തുറക്കുക",
  "chat.media.document": "ഡോക്യുമെന്റ്",
  "chat.media.tap_load_video": "വീഡിയോ ലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",
  "chat.media.video": "വീഡിയോ",
  "chat.media.photo": "ഫോട്ടോ",
  "chat.media.close_photo": "ഫോട്ടോ അടയ്ക്കുക",
  "chat.media.save_photo": "ഫോട്ടോ നിങ്ങളുടെ ഫോട്ടോകളിൽ സംരക്ഷിക്കുക",
  "chat.media.share_photo": "ഫോട്ടോ പങ്കിടുക",
  "chat.media.saved_videos": "നിങ്ങളുടെ വീഡിയോകളിൽ സംരക്ഷിച്ചു",
  "chat.media.saved_photos": "നിങ്ങളുടെ ഫോട്ടോകളിൽ സംരക്ഷിച്ചു",
  "chat.media.not_saved": "സംരക്ഷിച്ചില്ല",
  "chat.media.cant_open": "ഫയൽ തുറക്കാനാകില്ല",
  "chat.media.no_app": "ഈ ഫയൽ തുറക്കാനോ പങ്കിടാനോ ഈ ഉപകരണത്തിൽ ആപ്പൊന്നും ലഭ്യമല്ല.",
  "chat.media.open_failed": "ഫയൽ തുറക്കാനായില്ല. ഇത് കാഷെയിൽ നിന്ന് മായ്ച്ചിട്ടുണ്ടാകാം.",
  "media.blocked.nostr_only":
    "ഒരു റിലേ വഴി മാത്രമാണ് നിങ്ങൾക്ക് ഈ വ്യക്തിയെ അറിയുന്നത്. ടെക്സ്റ്റ് മാത്രമേ ലഭ്യമാകൂ. ഫോട്ടോകൾക്കും ഫയലുകൾക്കും ശബ്ദസന്ദേശങ്ങൾക്കും ബ്ലൂടൂത്ത് ആവശ്യമാണ്.",
  "media.blocked.private_channel":
    "ബ്രോഡ്‌കാസ്റ്റ് അറ്റാച്ച്‌മെന്റ് ഒപ്പിട്ടതാണ്, എന്നാൽ എൻക്രിപ്റ്റ് ചെയ്തതല്ല. അതിനാൽ ഒരെണ്ണം സ്വകാര്യ ചാനലിലേക്ക് അയച്ചാൽ, ഇവിടുത്തെ ടെക്സ്റ്റ് എൻക്രിപ്റ്റ് ചെയ്തതായി തുടരുമ്പോഴും അത് എൻക്രിപ്ഷൻ ഇല്ലാതെ പോകും.",
  "media.blocked.private_group":
    "ബ്രോഡ്‌കാസ്റ്റ് അറ്റാച്ച്‌മെന്റ് ഒപ്പിട്ടതാണ്, എന്നാൽ എൻക്രിപ്റ്റ് ചെയ്തതല്ല. അതിനാൽ ഒരെണ്ണം സ്വകാര്യ ഗ്രൂപ്പിലേക്ക് അയച്ചാൽ, ഇവിടുത്തെ ടെക്സ്റ്റ് എൻക്രിപ്റ്റ് ചെയ്തതായി തുടരുമ്പോഴും അത് എൻക്രിപ്ഷൻ ഇല്ലാതെ പോകും.",
  "media.blocked.group_voice":
    "ലൈവ് ശബ്ദം ബ്ലൂടൂത്ത് പരിധിയിലുള്ള ഗ്രൂപ്പ് അംഗങ്ങളിലേക്ക് എത്തുന്നു. ഈ ഗ്രൂപ്പിലെ ആരും ഇപ്പോൾ പരിധിയിലില്ല. ഗ്രൂപ്പിലേക്കുള്ള ശബ്ദസന്ദേശത്തിന് ഇന്റർനെറ്റ് ആവശ്യമാണ്.",
  "media.blocked.group_voice_tor":
    "ലൈവ് ശബ്ദം ബ്ലൂടൂത്ത് പരിധിയിലുള്ള ഗ്രൂപ്പ് അംഗങ്ങളിലേക്ക് എത്തുന്നു. ഈ ഗ്രൂപ്പിലെ ആരും ഇപ്പോൾ പരിധിയിലില്ല. Tor ഓണായിരിക്കുമ്പോൾ ശബ്ദസന്ദേശം ഇന്റർനെറ്റ് വഴി അയയ്ക്കാനാകില്ല.",
  "media.blocked.group_voice_off":
    "ഗ്രൂപ്പിൽ സംസാരിക്കാൻ ലൈവ് ശബ്ദം ഉപയോഗിക്കുന്നു, അത് ഓഫാണ്. ബ്ലൂടൂത്ത് പരിധിയിലുള്ള അംഗങ്ങളിലേക്ക് എത്താൻ ക്രമീകരണത്തിൽ ഇത് ഓണാക്കുക.",
  "media.blocked.location_channel":
    "ലൊക്കേഷൻ ചാനൽ ഇന്റർനെറ്റ് വഴിയാണ് ആളുകളിലേക്ക് എത്തുന്നത്, ഫോട്ടോകളും ഫയലുകളും ശബ്ദസന്ദേശങ്ങളും ബ്ലൂടൂത്ത് വഴിയാണ് പോകുന്നത്, അതിനാൽ അവ ഒരിക്കലും എത്തില്ല.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "ലൊക്കേഷൻ പങ്കിട്ടു",
  "chat.location.received_summary": "അവരുടെ ലൊക്കേഷൻ പങ്കിട്ടു",
  "chat.location.title": "ലൊക്കേഷൻ",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "മാപ്സിൽ തുറക്കുക",
  "chat.location.no_forward": "ലൊക്കേഷനുകൾ ഫോർവേഡ് ചെയ്യില്ല",
  "chat.location.no_forward_body":
    "ലൊക്കേഷൻ ഒരാൾക്ക് മാത്രമാണ് അയയ്ക്കുന്നത്. മറ്റൊരാൾക്ക് വേണമെങ്കിൽ പകരം നിങ്ങളുടേത് പങ്കിടുക.",
  "chat.location.no_fix": "ഇത് എത്ര ദൂരെയാണെന്ന് കാണാൻ ലൊക്കേഷൻ അനുവദിക്കുക",
  "chat.location.send_title": "നിങ്ങളുടെ ലൊക്കേഷൻ അയയ്ക്കുക",
  "chat.location.send_body":
    "{name} ഒരു പോയിന്റ് മാത്രം കാണും: നിങ്ങൾ ഇപ്പോൾ ഉള്ള സ്ഥലം. ഇത് തുടർന്ന് അപ്‌ഡേറ്റ് ചെയ്യില്ല.",
  "chat.location.send": "ലൊക്കേഷൻ അയയ്ക്കുക",
  "chat.location.finding": "നിങ്ങളുടെ ലൊക്കേഷൻ കണ്ടെത്തുന്നു…",
  "chat.location.no_location": "നിങ്ങളുടെ ലൊക്കേഷൻ ലഭിച്ചില്ല",
  "chat.location.no_location_body":
    "ലൊക്കേഷൻ ആക്സസ് അനുവദിക്കുക, ലൊക്കേഷൻ സേവനങ്ങൾ ഓണാണെന്ന് ഉറപ്പാക്കുക, തുടർന്ന് വീണ്ടും ശ്രമിക്കുക.",
  "chat.location.not_delivered": "നിങ്ങളുടെ ലൊക്കേഷൻ അയയ്ക്കാനായില്ല",
  "chat.location.not_delivered_body":
    "ലൊക്കേഷൻ നിലവിലുള്ളതായിരിക്കുമ്പോൾ മാത്രമേ അയയ്ക്കുന്നതിൽ അർത്ഥമുള്ളൂ, അതിനാൽ പിന്നീടത്തേക്ക് ക്യൂവിൽ വയ്ക്കില്ല. {name} എന്നയാളിലേക്ക് എത്താനാകുമ്പോൾ വീണ്ടും ശ്രമിക്കുക.",
  "chat.location.direction.n": "വടക്ക്",
  "chat.location.direction.ne": "വടക്കുകിഴക്ക്",
  "chat.location.direction.e": "കിഴക്ക്",
  "chat.location.direction.se": "തെക്കുകിഴക്ക്",
  "chat.location.direction.s": "തെക്ക്",
  "chat.location.direction.sw": "തെക്കുപടിഞ്ഞാറ്",
  "chat.location.direction.w": "പടിഞ്ഞാറ്",
  "chat.location.direction.nw": "വടക്കുപടിഞ്ഞാറ്",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ബെൽ അയച്ചു",
  "chat.ring.received_summary": "നിങ്ങൾക്ക് ബെൽ അടിച്ചു",
  "chat.ring.alert.title": "{sender} ബെൽ അടിക്കുന്നു",
  "chat.ring.alert.body": "നിങ്ങളുടെ സന്ദേശങ്ങൾ പരിശോധിക്കുക",
  "chat.ring.alert.open": "തുറക്കുക",
  "chat.ring.alert.snooze": "1 മണിക്കൂർ സ്നൂസ് ചെയ്യുക",
  "chat.ring.sent_snoozed": "ബെൽ അയച്ചു · സ്നൂസ് ചെയ്തിരിക്കുന്നു",
  "chat.ring.sent_too_soon": "ബെൽ അയച്ചു · വളരെ പെട്ടെന്ന്",
  "chat.ring.sent_not_allowed": "ബെൽ അയച്ചു · അനുവദനീയമല്ല",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ശബ്ദസന്ദേശങ്ങൾ ഇവിടെ ലഭ്യമല്ല",
  "chat.voice.hold_live": "ലൈവായി സംസാരിക്കാൻ അമർത്തിപ്പിടിക്കുക",
  "chat.voice.hold_record": "ശബ്ദസന്ദേശം റെക്കോർഡ് ചെയ്യാൻ അമർത്തിപ്പിടിക്കുക",
  "chat.voice.cancel_recording": "റെക്കോർഡിംഗ് റദ്ദാക്കുക",
  "chat.voice.slide_cancel": "റദ്ദാക്കാൻ സ്ലൈഡ് ചെയ്യുക",
  "chat.voice.release_cancel": "റദ്ദാക്കാൻ വിടുക",
  "chat.voice.a11y_toggle": "സംസാരം തുടങ്ങാനോ നിർത്താനോ ഡബിൾ ടാപ്പ് ചെയ്യുക.",
  "chat.voice.limit_reached": "രണ്ട് മിനിറ്റ് പരിധിയെത്തി, അയയ്ക്കാൻ വിടുക",
  "chat.voice.limit_sent": "രണ്ട് മിനിറ്റ് പരിധിയെത്തി, ശബ്ദസന്ദേശം അയച്ചു",
  "chat.voice.stop_send": "റെക്കോർഡിംഗ് നിർത്തി അയയ്ക്കുക",
  "chat.voice.not_recorded": "ശബ്ദസന്ദേശം റെക്കോർഡ് ആയില്ല",
  "chat.video_note.hold": "വീഡിയോ സന്ദേശം റെക്കോർഡ് ചെയ്യാൻ അമർത്തിപ്പിടിക്കുക",
  "chat.video_note.a11y_toggle": "റെക്കോർഡിംഗ് തുടങ്ങാനോ നിർത്താനോ ഡബിൾ ടാപ്പ് ചെയ്യുക.",
  "chat.video_note.not_recorded": "വീഡിയോ സന്ദേശം റെക്കോർഡ് ആയില്ല",
  "chat.video_note.limit_sent": "സമയം കഴിഞ്ഞു, വീഡിയോ സന്ദേശം അയച്ചു",
  "chat.video_note.a11y": "വീഡിയോ സന്ദേശം, ശബ്ദത്തിന് ഡബിൾ ടാപ്പ് ചെയ്യുക",
  "chat.video_note.sound_on": "ശബ്ദം ഓണാക്കുക",
  "chat.video_note.sound_off": "ശബ്ദം ഓഫാക്കുക",
  "chat.live_video.preview": "ലൈവ് വീഡിയോ",
  "chat.live_video.badge": "ലൈവ്",
  "chat.live_video.reconnecting": "വീണ്ടും കണക്റ്റ് ചെയ്യുന്നു…",
  "chat.live_video.a11y": "{name} ലൈവിലാണ്. കാണാൻ ഡബിൾ ടാപ്പ് ചെയ്യുക.",
  "chat.live_video.live_from": "{name} ലൈവിലാണ്",
  "chat.live_video.sound": "ശബ്ദം",
  "chat.live_video.ended": "സ്ട്രീം അവസാനിച്ചു",
  "chat.live_video.title": "ലൈവ് വീഡിയോ",
  "chat.live_video.go_live": "ലൈവ് ആകുക",
  "chat.live_video.end": "നിർത്തുക",
  "chat.live_video.ending": "നിർത്തുന്നു…",
  "chat.live_video.end_title": "ലൈവ് വീഡിയോ നിർത്തണോ?",
  "chat.live_video.end_body":
    "നിർത്തിയാൽ റെക്കോർഡിംഗ് ഈ ചാറ്റിൽ നിലനിൽക്കും. ഉപേക്ഷിച്ചാൽ കാണുന്ന എല്ലാവരോടും അത് ഒഴിവാക്കാൻ പറയും.",
  "chat.live_video.discard": "ഉപേക്ഷിക്കുക",
  "chat.live_video.keep": "സ്ട്രീമിംഗ് തുടരുക",
  "chat.live_video.audience_room": "ബ്ലൂടൂത്ത് പരിധിയിലുള്ള എല്ലാവർക്കും കാണാം.",
  "chat.live_video.audience_dm": "{name} എന്നയാൾക്ക് മാത്രമേ കാണാനാകൂ.",
  "chat.live_video.nobody": "ഇപ്പോൾ കാണാൻ ആരും പരിധിയിലില്ല.",
  "chat.live_video.signal_good": "ഒപ്പമെത്തുന്നു",
  "chat.live_video.signal_weak": "പിന്നിലാകുന്നു",
  "chat.live_video.signal_poor": "വീഡിയോയ്ക്ക് വേഗം പോരാ, ശബ്ദം മാത്രം അയയ്ക്കുന്നു",
  "chat.live_video.mic": "മൈക്രോഫോൺ",
  "chat.live_video.no_sound": "ശബ്ദമില്ല",
  "chat.live_video.flip": "ക്യാമറ മാറ്റുക",
  "chat.live_video.camera_lost": "ക്യാമറ നിന്നു, അതിനാൽ സ്ട്രീം അവസാനിച്ചു",
  "chat.live_video.failed": "ലൈവ് ആകാനായില്ല",
  "chat.live_video.kept_here":
    "ഫയലായി അയയ്ക്കാൻ ദൈർഘ്യം കൂടുതലാണ്. കണ്ട ഓരോരുത്തർക്കും അവരുടേതായ പകർപ്പ് ഉണ്ടാകും.",
  "chat.voice.lift_lock": "കൈ ഉപയോഗിക്കാതെ റെക്കോർഡ് ചെയ്യാൻ മുകളിലേക്ക് സ്ലൈഡ് ചെയ്യുക",
  "chat.voice.live_speaking": "{name} സംസാരിക്കുന്നു",
  "chat.voice.live_ended": "അവസാനിച്ചു",
  "chat.voice.live_stopped": "ലൈവ് ശബ്ദം അവസാനിച്ചു",
  "voice.unavailable": "ലൈവ് ശബ്ദം ലഭ്യമല്ല",
  "voice.recording_stopped": "റെക്കോർഡിംഗ് നിർത്തി",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "ക്യാമറ ആക്സസ്",
  "chat.perm.camera_purpose": "അയയ്ക്കാനുള്ള ഫോട്ടോ എടുക്കാൻ",
  "chat.perm.photo_label": "ഫോട്ടോ ആക്സസ്",
  "chat.perm.photo_purpose": "അയയ്ക്കാനുള്ള ഫോട്ടോയോ വീഡിയോയോ തിരഞ്ഞെടുക്കാൻ",
  "chat.perm.photo_save_purpose": "ഇത് നിങ്ങളുടെ ഫോട്ടോകളിൽ സംരക്ഷിക്കാൻ",
  "chat.perm.mic_label": "മൈക്രോഫോൺ ആക്സസ്",
  "chat.perm.mic_live_purpose": "സമീപത്തുള്ളവരോട് സംസാരിക്കാൻ",
  "chat.perm.mic_note_purpose": "ശബ്ദസന്ദേശം റെക്കോർഡ് ചെയ്യാൻ",
  "chat.perm.video_note_purpose": "വീഡിയോ സന്ദേശം റെക്കോർഡ് ചെയ്യാൻ",
  "chat.perm.live_video_purpose": "ലൈവ് ആകാൻ",
  "chat.perm.recording_stopped": "റെക്കോർഡിംഗ് നിർത്തി",
  "chat.perm.record_failed":
    "റെക്കോർഡിംഗ് തുടങ്ങാനായില്ല. മൈക്രോഫോൺ അനുമതികൾ പരിശോധിക്കുക.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "ക്ലെയിം ചെയ്തു",
  "chat.ecash.reclaimed": "തിരികെ എടുത്തു",
  "chat.ecash.locked": "മറ്റൊരാൾക്കായി ലോക്ക് ചെയ്തത്",
  "chat.ecash.claiming": "ക്ലെയിം ചെയ്യുന്നു…",
  "chat.ecash.claim": "ക്ലെയിം ചെയ്യുക",
  "chat.ecash.claim_amount": "{amount} {unit} ക്ലെയിം ചെയ്യുക",
  "chat.ecash.already_claimed": "ഇതിനകം ക്ലെയിം ചെയ്തു",
  "chat.ecash.already_claimed_body":
    "ഈ ടോക്കണിലുള്ളതെല്ലാം ഇതിനകം നിങ്ങളുടെ വാലറ്റിലുണ്ട്, അതിനാൽ ഒന്നും ചേർത്തില്ല.",

  // ---- Chats: channel info ----
  "chat.info.about": "വിവരം",
  "chat.info.group_desc":
    "ഒരു സ്വകാര്യ ഗ്രൂപ്പ്. ബ്ലൂടൂത്ത് വഴിയോ ഇന്റർനെറ്റ് വഴിയോ അതിലെ അംഗങ്ങൾക്ക് മാത്രമേ വായിക്കാനാകൂ.",
  "chat.info.teleported_desc":
    "ഈ geohash സെല്ലിനുള്ള പൊതു ലൊക്കേഷൻ ചാനൽ. Airhop അല്ലെങ്കിൽ bitchat ഉപയോഗിക്കുന്ന, സെല്ലിലുള്ള എല്ലാവരും ഇന്റർനെറ്റ് വഴി ഇത് പങ്കിടുന്നു. നിങ്ങൾ ദൂരെനിന്നാണ്, ഇവിടെ നേരിട്ടില്ല.",
  "chat.info.custom_desc":
    "ഒരു ഇഷ്ടാനുസൃത ചാനൽ. പേര് അറിയുന്ന ആർക്കും ഏത് Airhop അല്ലെങ്കിൽ bitchat ഉപകരണത്തിൽ നിന്നും ചേരാം.",
  "chat.info.private_e2ee": "സ്വകാര്യം · എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്തത്",
  "chat.info.public_plain": "പൊതു · എൻക്രിപ്റ്റ് ചെയ്യാത്തത്",
  "chat.info.teleport_privacy":
    "നിങ്ങൾ ദൂരെനിന്ന് തുറന്ന ഒരു സ്ഥലം. ഇത് ഇന്റർനെറ്റ് വഴി ഈ സെല്ലിലെ എല്ലാവരിലേക്കും എത്തുന്നു, ബ്ലൂടൂത്ത് പരിധിയിലുള്ള ആരിലേക്കും എത്തുന്നില്ല.",
  "chat.info.location_off_privacy":
    "ലൊക്കേഷൻ ഓഫാണ്, അതിനാൽ ഈ ചാനൽ ബ്ലൂടൂത്ത് വഴി സമീപത്തുള്ള ഉപകരണങ്ങളിലേക്ക് മാത്രം എത്തുന്നു. ഇന്റർനെറ്റ് വഴി അതിന്റെ പ്രദേശ സെല്ലിലേക്ക് എത്താൻ ലൊക്കേഷൻ ഓണാക്കുക.",
  "chat.info.invite_privacy":
    "ലിങ്ക് വഴി നിങ്ങൾ ക്ഷണിക്കുന്നവർക്ക് മാത്രമേ ഇത് വായിക്കാനാകൂ. സമീപത്തുള്ളവരിൽ നിന്നുൾപ്പെടെ മറ്റെല്ലാവരിൽ നിന്നും ഇത് മറഞ്ഞിരിക്കും.",
  "chat.info.public_privacy":
    "ചേരുന്ന ആർക്കും എല്ലാ സന്ദേശങ്ങളും വായിക്കാം. സ്വകാര്യ സംഭാഷണത്തിന് നേരിട്ടുള്ള സന്ദേശം ഉപയോഗിക്കുക. നേരിട്ടുള്ള സന്ദേശങ്ങൾ എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്തതാണ്.",
  "chat.info.remove_member": "അംഗത്തെ നീക്കം ചെയ്യുക",
  "chat.info.remove_member_body":
    "{name} എന്നയാളെ ഗ്രൂപ്പിൽ നിന്ന് നീക്കം ചെയ്യണോ? ഗ്രൂപ്പ് കീ മാറും, അതിനാൽ അവർക്ക് പുതിയ സന്ദേശങ്ങൾ ഇനി വായിക്കാനാകില്ല.",
  "chat.info.message_member": "{name} എന്നയാൾക്ക് സന്ദേശം അയയ്ക്കുക",
  "chat.info.remove_member_a11y": "{name} എന്നയാളെ നീക്കം ചെയ്യുക",
  "chat.info.no_addable": "ചേർക്കാൻ എത്താനാകുന്ന ആരുമില്ല. അംഗങ്ങൾ സമീപത്തുണ്ടായിരിക്കണം.",
  "chat.info.teleported_tag": "{level}  ·  ദൂരെനിന്ന്",
  "chat.info.active": "സജീവം",
  "chat.info.members": "അംഗങ്ങൾ",
  "chat.info.bookmark": "ഈ സ്ഥലം ബുക്ക്‌മാർക്ക് ചെയ്യുക",
  "chat.info.remove_bookmark": "ബുക്ക്‌മാർക്ക് നീക്കം ചെയ്യുക",
  "chat.info.default_notice":
    "ഡിഫോൾട്ട് ചാനലുകൾ വിടാനാകില്ല. അവ Airhop മെഷ് പ്രോട്ടോക്കോളിന്റെ ഭാഗമാണ്.",
  "chat.info.custom_channel": "ഇഷ്ടാനുസൃത ചാനൽ",
  "chat.info.geohash": "geohash",
  "chat.info.copy_geohash": "geohash പകർത്തുക",
  "chat.info.relays": "റിലേകൾ",
  "chat.info.show_relays": "ഈ ചാനൽ എത്തിക്കുന്ന റിലേകൾ കാണിക്കുക",
  "chat.info.relay_custom": "ഇഷ്ടാനുസൃതം",
  "chat.info.relays_none": "ഒന്നുമില്ല. ഈ സെൽ ഇപ്പോൾ ബ്ലൂടൂത്ത് വഴി മാത്രം.",
  "chat.info.search_members": "അംഗങ്ങളെ തിരയുക",
  "chat.info.search_members_placeholder": "അംഗങ്ങളെ തിരയുക…",
  "chat.info.teleported": "ദൂരെനിന്ന്",
  "chat.info.creator": "സൃഷ്ടിച്ചയാൾ",
  "chat.info.no_matches": "പൊരുത്തങ്ങളില്ല",
  "chat.info.no_one_here": "ഇതുവരെ ഇവിടെ ആരുമില്ല",
  "chat.info.add_members": "അംഗങ്ങളെ ചേർക്കുക",
  "chat.info.add_selected": "തിരഞ്ഞെടുത്ത അംഗങ്ങളെ ചേർക്കുക",
  "chat.info.add": "ചേർക്കുക",
  "chat.info.leave_group": "ഗ്രൂപ്പ് വിടുക",
  "chat.info.leave_channel": "ചാനൽ വിടുക",
  "chat.info.leave": "വിടുക",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date} മുതൽ ചാറ്റ് ചെയ്യുന്നു",
  "chat.contact.verified_since": "{date} മുതൽ പരിശോധിച്ചുറപ്പിച്ചത്",
  "chat.contact.anonymous": "അജ്ഞാതം",
  "chat.contact.anonymous_desc":
    "പരിശോധിച്ചുറപ്പിക്കാൻ സ്ഥിരമായ ഐഡന്റിറ്റി ഇല്ലാത്ത ഒരു geohash അപരനാമം",
  "chat.contact.verified": "പരിശോധിച്ചുറപ്പിച്ചത്",
  "chat.contact.verified_desc": "അവരുടെ QR കോഡ് സ്കാൻ ചെയ്തു",
  "chat.contact.verified_desc_compared": "അവരുമായി കോഡുകൾ ഒത്തുനോക്കി",
  "chat.contact.not_verified": "പരിശോധിച്ചുറപ്പിച്ചിട്ടില്ല",
  "chat.contact.not_verified_desc":
    "ഇത് ശരിക്കും അവരാണെന്ന് ഉറപ്പാക്കാൻ, അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക, അല്ലെങ്കിൽ ഒരു കോളിൽ കോഡ് ഒത്തുനോക്കുക",
  "chat.contact.e2ee": "എൻഡ്-ടു-എൻഡ് എൻക്രിപ്റ്റ് ചെയ്തത്",
  "chat.contact.e2ee_nostr":
    "NIP-17 ഗിഫ്റ്റ്-റാപ്പ് ചെയ്തത്, അതിനാൽ റിലേകൾക്ക് വായിക്കാനാകില്ല",
  "chat.contact.e2ee_mesh":
    "Noise XX, ഒപ്പം Airhop ഉപകരണങ്ങൾക്കിടയിൽ Double Ratchet",
  "chat.contact.copy_nostr": "Nostr പബ്ലിക് കീ പകർത്തുക",
  "chat.contact.nostr_key": "Nostr പബ്ലിക് കീ",
  "chat.contact.cell_key_note":
    "ഈ കീ നിങ്ങൾ കണ്ടുമുട്ടിയ പ്രദേശത്തിന്റേതാണ്. നിങ്ങളിൽ ആരെങ്കിലും സ്ഥലം മാറിയാൽ ഇത് മാറും, അതോടെ സംഭാഷണവും നിലയ്ക്കും. എവിടെയും സംസാരം തുടരാൻ കോൺടാക്റ്റുകൾ കൈമാറുക.",
  "chat.contact.peer_name": "പേര്",
  "chat.contact.peer_id": "പിയർ ഐഡി",
  "chat.contact.rename": "പേര് മാറ്റുക",
  "chat.contact.rename_needs_contact":
    "കീകൾ നിങ്ങളുടെ കൈവശമുള്ളവരുടെ പേര് മാറ്റാം. ആദ്യം കോൺടാക്റ്റുകൾ കൈമാറുക, അപ്പോൾ ഇത് നിങ്ങൾക്ക് മാത്രം കാണാവുന്ന പേരാകും.",
  "chat.contact.rename_needs_keys":
    "ഈ കോൺടാക്റ്റിന് ഇതുവരെ കീകളില്ല. അവർക്ക് സന്ദേശം അയയ്ക്കുക, അല്ലെങ്കിൽ അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക, അപ്പോൾ നിങ്ങൾക്ക് മാത്രം കാണാവുന്ന പേര് നൽകാം.",
  "chat.contact.renamed_by_you": "നിങ്ങൾ നൽകിയ പേര്",
  "chat.contact.copy_peer_id": "പിയർ ഐഡി പകർത്തുക",
  "chat.contact.verify": "കോൺടാക്റ്റ് പരിശോധിച്ചുറപ്പിക്കുക",
  "chat.contact.allow_ring": "ബെൽ അലേർട്ടുകൾ അനുവദിക്കുക",
  "chat.contact.allow_ring_desc":
    "ഈ സംഭാഷണം മ്യൂട്ട് ചെയ്തിട്ടുണ്ടെങ്കിലും, നിങ്ങളുടെ ശ്രദ്ധ കിട്ടാൻ അവരെ നിങ്ങളുടെ ഫോണിൽ ബെൽ അടിക്കാൻ അനുവദിക്കുക. സൈലന്റ് മോഡും “ശല്യപ്പെടുത്തരുത്” മോഡും അപ്പോഴും ബാധകമാണ്.",
  "chat.contact.allow_ring_needs_keys":
    "ഈ കോൺടാക്റ്റിന് ഇതുവരെ കീകളില്ല. അവരെ ബെൽ അടിക്കാൻ അനുവദിക്കാൻ, അവർക്ക് സന്ദേശം അയയ്ക്കുക, അല്ലെങ്കിൽ അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക.",
  "chat.contact.allow_ring_master_off":
    "ക്രമീകരണത്തിൽ {setting} ഓണാക്കുന്നത് വരെ ആർക്കും നിങ്ങളുടെ ഫോണിൽ ബെൽ അടിക്കാനാകില്ല.",
  "chat.contact.ring_action": "ബെൽ അടിക്കുക",
  "chat.contact.ringing": "ബെൽ അടിക്കുന്നു…",
  "chat.contact.ring_hint_nearby": "അവർ സമീപത്തുള്ളപ്പോൾ മാത്രമേ ബെൽ പ്രവർത്തിക്കൂ",
  "chat.contact.ring_hint_not_allowed": "ബെൽ അടിക്കാൻ അവർ നിങ്ങളെ അനുവദിച്ചിട്ടില്ല",
  "chat.contact.ring_hint_snoozed": "അവർ തൽക്കാലം ബെല്ലുകൾ സ്നൂസ് ചെയ്തു",
  "chat.contact.ring_hint_too_soon": "അൽപ്പം മുമ്പ് അവർക്ക് ബെൽ അടിച്ചിരുന്നു",
  "chat.contact.ring_hint_again_in": "{time} കഴിഞ്ഞ് വീണ്ടും ബെൽ അടിക്കുക",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "നോട്ടീസുകൾ",
  "chat.notices.post_area": "ഈ പ്രദേശത്തേക്ക് നോട്ടീസ് പോസ്റ്റ് ചെയ്യുക",
  "chat.notices.post_mesh": "മെഷിലേക്ക് നോട്ടീസ് പോസ്റ്റ് ചെയ്യുക",
  "chat.notices.mark_urgent": "അടിയന്തരമെന്ന് അടയാളപ്പെടുത്തുക",
  "chat.notices.post": "നോട്ടീസ് പോസ്റ്റ് ചെയ്യുക",
  "chat.notices.post_short": "പോസ്റ്റ് ചെയ്യുക",
  "chat.notices.delete": "നോട്ടീസ് ഇല്ലാതാക്കുക",
  "chat.notices.delete_title": "ഈ നോട്ടീസ് ഇല്ലാതാക്കണോ?",
  "chat.notices.delete_body":
    "ഇത് കൈവശമുള്ള എല്ലാവരോടും ഇത് നീക്കം ചെയ്യാൻ ആവശ്യപ്പെടും. ഇത് പഴയപടിയാക്കാനാകില്ല.",
  "chat.notices.permanent": "സ്ഥിരം",
  "chat.notices.fades_soon": "ഉടൻ മായും",
  "chat.notices.1_hour": "1 മണിക്കൂർ",
  "chat.notices.6_hours": "6 മണിക്കൂർ",
  "chat.notices.24_hours": "24 മണിക്കൂർ",
  "chat.notices.7_days": "7 ദിവസം",
  "chat.notices.fading": "മായുന്നു",
  "chat.notices.scope_geo": "ലൊക്കേഷൻ",
  "chat.notices.scope_mesh": "മെഷ്",
  "chat.notices.urgent_short": "അടിയന്തരം",
  "chat.notices.permanent_warning":
    "ഒരിക്കലും മായില്ല. പൊതുവായതും ഈ പ്രദേശവുമായി ബന്ധിപ്പിച്ചതുമാണ്, നിങ്ങൾക്ക് തിരിച്ചെടുക്കാനാകില്ല.",
  "chat.notices.none":
    "ഇതുവരെ നോട്ടീസുകളില്ല. മറ്റുള്ളവർക്കായി ഇവിടെ നിലനിൽക്കാൻ ഒരെണ്ണം പോസ്റ്റ് ചെയ്യുക.",

  // ---- Chats: search results ----
  "chat.search.photos": "ഫോട്ടോകൾ",
  "chat.search.videos": "വീഡിയോകൾ",
  "chat.search.audio": "ഓഡിയോ",
  "chat.search.documents": "ഡോക്യുമെന്റുകൾ",
  "chat.search.links": "ലിങ്കുകൾ",
  "chat.search.ecash": "ecash",
  "chat.search.filter_by": "ഫിൽട്ടർ: {filter}",
  "chat.search.no_photos": "ഇതുവരെ ഫോട്ടോകളില്ല",
  "chat.search.no_videos": "ഇതുവരെ വീഡിയോകളില്ല",
  "chat.search.no_audio": "ഇതുവരെ ഓഡിയോ ഇല്ല",
  "chat.search.no_documents": "ഇതുവരെ ഡോക്യുമെന്റുകളില്ല",
  "chat.search.no_links": "ഇതുവരെ ലിങ്കുകളില്ല",
  "chat.search.no_ecash": "ഇതുവരെ ecash ഇല്ല",
  "chat.search.no_photos_matching": "“{query}” എന്നതിന് യോജിക്കുന്ന ഫോട്ടോകളില്ല",
  "chat.search.no_videos_matching": "“{query}” എന്നതിന് യോജിക്കുന്ന വീഡിയോകളില്ല",
  "chat.search.no_audio_matching": "“{query}” എന്നതിന് യോജിക്കുന്ന ഓഡിയോ ഇല്ല",
  "chat.search.no_documents_matching":
    "“{query}” എന്നതിന് യോജിക്കുന്ന ഡോക്യുമെന്റുകളില്ല",
  "chat.search.no_links_matching": "“{query}” എന്നതിന് യോജിക്കുന്ന ലിങ്കുകളില്ല",
  "chat.search.no_ecash_matching": "“{query}” എന്നതിന് യോജിക്കുന്ന ecash ഇല്ല",
  "chat.search.result_a11y": "{chat}, {kind}, അയച്ചത്: {sender}",
  "chat.search.result_mine_a11y": "{chat}, നിങ്ങൾ അയച്ച {kind}",
  "chat.search.section_chats": "ചാറ്റുകൾ",
  "chat.search.section_messages": "സന്ദേശങ്ങൾ",
  "chat.search.section_notices": "നോട്ടീസുകൾ",
  "chat.search.hint":
    "സന്ദേശങ്ങളും ചാറ്റുകളും തിരയുക, അല്ലെങ്കിൽ മുകളിൽ ഒരു ഫിൽട്ടർ തിരഞ്ഞെടുക്കുക.",
  "chat.search.no_results": "“{query}” എന്നതിന് ഫലങ്ങളില്ല",
  "chat.search.open_chat": "{name} തുറക്കുക",
  "chat.search.message_a11y": "{chat}, സന്ദേശം, അയച്ചത് {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, നിങ്ങളുടെ സന്ദേശം: {snippet}",
  "chat.search.notice_a11y": "{chat} എന്നതിലെ നോട്ടീസ്, അയച്ചത് {author}: {snippet}",
  "chat.search.urgent": "അടിയന്തരം ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "എല്ലാം വായിച്ചതായി അടയാളപ്പെടുത്തുക",
  "chat.notif.clear_list": "ലിസ്റ്റ് മായ്ക്കുക",
  "chat.notif.title": "അറിയിപ്പുകൾ",
  "chat.notif.clear_short": "മായ്ക്കുക",
  "chat.notif.close": "അറിയിപ്പുകൾ അടയ്ക്കുക",
  "chat.notif.none": "ഇതുവരെ അറിയിപ്പുകളില്ല",
  "chat.notif.none_desc":
    "നിങ്ങളുടെ ചാനലുകളിലെയും ചാറ്റുകളിലെയും സന്ദേശങ്ങളും പരാമർശങ്ങളും നോട്ടീസുകളും ഇവിടെ കാണിക്കും.",
  "chat.notif.new": "പുതിയത്",
  "chat.notif.notice_in": "{channel} എന്നതിലെ നോട്ടീസ്",
  "chat.notif.in_room": "{room} എന്നതിൽ",

  // ---- Chats: forward ----
  "chat.forward.title": "ഫോർവേഡ് ചെയ്യുക…",
  "chat.forward.to": "{name} എന്നതിലേക്ക് ഫോർവേഡ് ചെയ്യുക",
  "chat.forward.cant_send_here": "ഇവിടേക്ക് ഫോർവേഡ് ചെയ്യാനാകില്ല",
  "chat.forward.cant_send_to": "{name} എന്നതിലേക്ക് ഫോർവേഡ് ചെയ്യാനാകില്ല",
  "chat.forward.too_long_for_dm":
    "നേരിട്ടുള്ള സന്ദേശത്തിന് ദൈർഘ്യം കൂടുതലാണ്. പകരം ഒരു ചാനലിലേക്കോ ഗ്രൂപ്പിലേക്കോ ഫോർവേഡ് ചെയ്യുക.",
  "chat.forward.too_long_for_public":
    "പൊതു റൂമിന് ദൈർഘ്യം കൂടുതലാണ്, അവിടെ ഇത് സ്പാമായി മറയ്ക്കപ്പെടും. പകരം ഒരു ഗ്രൂപ്പിലേക്ക് ഫോർവേഡ് ചെയ്യുക.",
  "chat.forward.channels": "ചാനലുകൾ",
  "chat.forward.groups": "ഗ്രൂപ്പുകൾ",
  "chat.forward.locations": "ലൊക്കേഷനുകൾ",
  "chat.forward.dms": "നേരിട്ടുള്ള സന്ദേശങ്ങൾ",
  "chat.forward.none": "ഇതുവരെ മറ്റ് ചാറ്റുകളില്ല",
  "chat.forward.app_row": "ഫോർവേഡ് ചെയ്തില്ല",
  "chat.forward.app_row_body":
    "ഈ വരി ഒരു വ്യക്തിയിൽ നിന്നല്ല, Airhop ആപ്പിൽ നിന്നുള്ളതാണ്, അതിനാൽ കൈമാറാൻ ഒന്നുമില്ല.",
  "chat.forward.has_ecash":
    "ഇതിൽ ecash ഉണ്ട്, ആദ്യം ക്ലെയിം ചെയ്യുന്നയാൾക്ക് പണം ലഭിക്കും, അതിനാൽ ഇത് ഫോർവേഡ് ചെയ്യില്ല.",
  "chat.forward.public_title": "{name} എന്നതിലേക്ക് ഫോർവേഡ് ചെയ്യണോ?",
  "chat.forward.public_mesh_body":
    "അവിടെ സമീപത്തുള്ള ആർക്കും ഇത് വായിക്കാം, ഇത് തിരിച്ചെടുക്കാനാകില്ല.",
  "chat.forward.public_geo_body":
    "പൊതു ഇന്റർനെറ്റ് റിലേകളിൽ ഉൾപ്പെടെ, ഈ പ്രദേശത്തുള്ള ആർക്കും അവിടെ ഇത് വായിക്കാം, ഇത് തിരിച്ചെടുക്കാനാകില്ല.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "മെഷ് ആരംഭിക്കുന്നു…",
  "mesh.banner.no_bluetooth": "ഈ ഉപകരണത്തിൽ ബ്ലൂടൂത്ത് ഇല്ല · ഇന്റർനെറ്റ് മാത്രം",
  "mesh.banner.bluetooth_off": "ബ്ലൂടൂത്ത് ഓഫ് · മെഷ് ലഭ്യമല്ല",
  "mesh.banner.bluetooth_off_wifi": "ബ്ലൂടൂത്ത് ഓഫ് · മെഷ് വൈഫൈ വഴി പ്രവർത്തിക്കുന്നു",
  "mesh.banner.permission_needed": "ബ്ലൂടൂത്ത് അനുമതി ആവശ്യമാണ്",
  "mesh.banner.blocked": "ബ്ലൂടൂത്ത് ബ്ലോക്ക് ചെയ്തു · ക്രമീകരണത്തിൽ അനുവദിക്കുക",
  "mesh.banner.advertising_unsupported":
    "ഈ ഫോണിന് മറ്റുള്ളവരെ കാണാം, എന്നാൽ ഇതിനെ കണ്ടെത്താനാകില്ല",
  "mesh.banner.paused": "മെഷ് താൽക്കാലികമായി നിർത്തി · നിങ്ങൾ അകലെയാണ്",
  "mesh.banner.location_off": "ലൊക്കേഷൻ ഓഫ് · ലൊക്കേഷൻ ചാനലുകൾ സമീപത്ത് മാത്രം എത്തുന്നു",
  "mesh.banner.battery_saver": "ബാറ്ററി സേവർ · സ്കാനിംഗ് കുറവ്",
  "mesh.banner.wipe_incomplete":
    "മായ്ക്കൽ പൂർത്തിയായില്ല · ചില ഡാറ്റ ശേഷിച്ചേക്കാം, വീണ്ടും തുറന്നാൽ വീണ്ടും ശ്രമിക്കും",
  "mesh.banner.identity_elsewhere":
    "നിങ്ങളുടെ ഐഡന്റിറ്റി മറ്റൊരു ഫോണിലുമുണ്ട് · ഉപയോഗിക്കാത്തത് മായ്ക്കുക",
  "mesh.banner.wifi_off": "വൈഫൈ ഓഫ് · വലിയ ഫയലുകൾ സാവധാനം അയയ്ക്കും",
  "mesh.banner.clock_skew":
    "ഈ ഫോണിലെ സമയം തെറ്റാണ് · തീയതിയും സമയവും ഓട്ടോമാറ്റിക്കാക്കുക",
  "mesh.banner.internet_off": "ഇന്റർനെറ്റ് ഓഫ് · ബ്ലൂടൂത്ത് മാത്രം",
  "mesh.banner.relaying": "സമീപത്ത് ആരുമില്ല · Nostr വഴി കൈമാറുന്നു",
  "mesh.banner.tor": "Tor ഓൺ ആണ് · ഇന്റർനെറ്റ് ട്രാഫിക് Tor വഴി",
  "mesh.banner.tor_starting": "Tor ആരംഭിക്കുന്നു · കണക്റ്റ് ചെയ്യുന്നു",
  "mesh.banner.tor_blocked": "Tor കണക്റ്റ് ചെയ്യാനായില്ല · മെഷ് ഇപ്പോഴും പ്രവർത്തിക്കുന്നു",
  "mesh.banner.gateway":
    "ഇന്റർനെറ്റ് ഗേറ്റ്‌വേ ഓൺ ആണ് · സമീപത്തുള്ളവരുടെ സന്ദേശങ്ങൾ കൈമാറുന്നു",
  "mesh.banner.bridge": "മെഷ് ബ്രിഡ്ജ് ഓൺ ആണ് · പൊതു ചാറ്റ് ബന്ധിപ്പിച്ചു",
  "mesh.banner.background_limits":
    "{brand} പശ്ചാത്തലത്തിൽ മെഷ് താൽക്കാലികമായി നിർത്തിയേക്കാം",
  "mesh.banner.action.turn_on": "ഓണാക്കുക",
  "mesh.banner.action.allow": "അനുവദിക്കുക",
  "mesh.banner.action.resume": "പുനരാരംഭിക്കുക",
  "mesh.banner.action.fix": "പരിഹരിക്കുക",
  "mesh.banner.hint.resume": "മെഷ് വീണ്ടും ആരംഭിക്കുന്നു",
  "mesh.banner.hint.enable_bluetooth":
    "ബ്ലൂടൂത്ത് ഓണാക്കാൻ Android സിസ്റ്റത്തോട് ആവശ്യപ്പെടുന്നു",
  "mesh.banner.hint.app_settings":
    "സിസ്റ്റം ക്രമീകരണത്തിൽ Airhop ആപ്പിന്റെ അനുമതികൾ തുറക്കുന്നു",
  "mesh.banner.hint.battery_settings":
    "ഈ ഫോണിന്റെ പശ്ചാത്തല പ്രവർത്തന ക്രമീകരണം തുറക്കുന്നു",
  "mesh.banner.hint.tor_settings": "Airhop ആപ്പിലെ Tor ക്രമീകരണം തുറക്കുന്നു",
  "mesh.banner.hint.enable_location":
    "ലൊക്കേഷൻ ആക്സസ് ചോദിക്കുന്നു, അല്ലെങ്കിൽ ക്രമീകരണത്തിൽ അത് എങ്ങനെ അനുവദിക്കാമെന്ന് വിശദീകരിക്കുന്നു",
  "mesh.banner.dismiss": "ഒഴിവാക്കുക: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ഈ കുറിപ്പ് എന്നെന്നേക്കുമായി മറയ്ക്കുന്നു",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "സമീപത്തുള്ളവരെ തിരയുന്നു…",
  "mesh.radar.starting": "മെഷ് ആരംഭിക്കുന്നു…",
  "mesh.radar.no_bluetooth": "ഈ ഉപകരണത്തിൽ ബ്ലൂടൂത്ത് ഇല്ല",
  "mesh.radar.bluetooth_off": "ബ്ലൂടൂത്ത് ഓഫ് · സ്കാൻ ചെയ്യുന്നില്ല",
  "mesh.radar.permission_needed": "ബ്ലൂടൂത്ത് അനുമതി ആവശ്യമാണ്",
  "mesh.radar.blocked": "ബ്ലൂടൂത്ത് ബ്ലോക്ക് ചെയ്തു",
  "mesh.radar.hint_rings": "വലയങ്ങൾ BLE സിഗ്നൽ ശക്തിയാണ് കാണിക്കുന്നത്, ദൂരമല്ല",
  "mesh.radar.hint_checking": "ബ്ലൂടൂത്തും അനുമതികളും പരിശോധിക്കുന്നു",
  "mesh.radar.hint_internet": "സന്ദേശങ്ങൾ ഇപ്പോഴും ഇന്റർനെറ്റ് വഴി പോകും",
  "mesh.radar.hint_turn_on": "സമീപത്തുള്ളവരെ കണ്ടെത്താൻ ബ്ലൂടൂത്ത് ഓണാക്കുക",
  "mesh.radar.hint_allow": "സമീപത്തുള്ളവരെ കണ്ടെത്താൻ ബ്ലൂടൂത്ത് അനുവദിക്കുക",
  "mesh.radar.hint_allow_settings":
    "സമീപത്തുള്ളവരെ കണ്ടെത്താൻ ക്രമീകരണത്തിൽ ബ്ലൂടൂത്ത് അനുവദിക്കുക",
  "mesh.radar.signal_strong": "ശക്തം",
  "mesh.radar.signal_medium": "ഇടത്തരം",
  "mesh.radar.signal_weak": "ദുർബലം",
  "mesh.radar.you_center": "നിങ്ങൾ, മെഷിന്റെ മധ്യത്തിൽ",
  "mesh.radar.sonar_hint":
    "ഒരു സോണാർ സ്വീപ്പ് പ്ലേ ചെയ്യുന്നു. സ്കാനിംഗ് ഇതിനകം തുടർച്ചയായി നടക്കുന്നുണ്ട്.",
  "mesh.radar.paused": "മെഷ് താൽക്കാലികമായി നിർത്തി · നിങ്ങൾ അകലെയാണ്",
  "mesh.radar.ring_hint":
    "വലയത്തിലെ സ്ഥാനം സിഗ്നൽ ശക്തിയെയാണ് സൂചിപ്പിക്കുന്നത്, ദൂരത്തെയല്ല",
  "mesh.radar.set_online":
    "സമീപത്തുള്ളവരെ കണ്ടെത്താൻ “നിങ്ങൾ” ടാബിൽ സ്റ്റാറ്റസ് “ഓൺലൈൻ” ആക്കുക",
  "mesh.radar.peer_in_range": "{name}, പരിധിയിൽ",
  "mesh.radar.peer_recent": "{name}, അടുത്തിടെ കണ്ടു",
  "mesh.radar.relay_in_range": "{name}, റിലേ നോഡ്, പരിധിയിൽ",
  "mesh.radar.relay_recent": "{name}, റിലേ നോഡ്, അടുത്തിടെ കണ്ടു",
  "mesh.radar.peer_hint":
    "ഈ വ്യക്തിക്ക് സന്ദേശം അയയ്ക്കാനോ പണം നൽകാനോ ഉള്ള ഓപ്ഷനുകൾ തുറക്കുന്നു",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "സമീപത്ത് ആരുമില്ല",
  "mesh.peer.none_desc":
    "ബ്ലൂടൂത്ത് പരിധിയിലുള്ള മറ്റ് Airhop അല്ലെങ്കിൽ bitchat ഉപകരണങ്ങൾ ഇവിടെ കാണിക്കും.",
  "mesh.peer.id_copied": "പിയർ ഐഡി പകർത്തി",
  "mesh.peer.copy_id": "പിയർ ഐഡി പകർത്തുക",
  "mesh.peer.their_name": "അറിയപ്പെടുന്നത്: {name}",
  "mesh.peer.in_range": "പരിധിയിൽ",
  "mesh.peer.relay": "റിലേ നോഡ്",
  "mesh.peer.relay_body":
    "മെഷ് വിപുലീകരിക്കാൻ ആരോ പ്രവർത്തിപ്പിച്ചുവച്ച ഒരു റേഡിയോ. അതിന് വായിക്കാനാകാത്ത സന്ദേശങ്ങൾ അത് കൈമാറുന്നു. ഇവിടെ സന്ദേശം അയയ്ക്കാൻ ആരുമില്ല.",
  "mesh.peer.relay_firmware": "ഫേംവെയർ {version}",
  "mesh.peer.relay_named": "{name}, റിലേ നോഡ്",
  "mesh.peer.send_dm": "നേരിട്ടുള്ള സന്ദേശം അയയ്ക്കുക",
  "mesh.peer.message": "സന്ദേശം",
  "mesh.peer.send_sats": "ecash അയയ്ക്കുക",
  "mesh.peer.view_peer_online": "{name} എന്നയാളെ കാണുക, ഓൺലൈൻ",
  "mesh.peer.view_relay_online": "{name} കാണുക, ഓൺലൈൻ, റിലേ നോഡ്",
  "mesh.peer.last_seen_at": "അവസാനം കണ്ടത്: {ago}",
  "mesh.peer.direct": "നേരിട്ടുള്ള കണക്ഷൻ",
  "mesh.peer.check_distance": "ദൂരം പരിശോധിക്കുക",
  "mesh.peer.checking": "പരിശോധിക്കുന്നു",
  "mesh.peer.no_reply": "മറുപടിയില്ല",
  "mesh.peer.no_reply_hint":
    "അവർ സ്ഥലം മാറിയിരിക്കാം, അല്ലെങ്കിൽ അവരുടെ ആപ്പ് പ്രതികരിക്കുന്നുണ്ടാകില്ല",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "മേഖല",
  "mesh.level.province": "പ്രവിശ്യ",
  "mesh.level.city": "നഗരം",
  "mesh.level.neighborhood": "അയൽപക്കം",
  "mesh.level.block": "തെരുവ്",
  "mesh.level.building": "കെട്ടിടം",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ചെലവാക്കാവുന്നത്",
  "wallet.balance.unit_hint": "സതോഷി, ബിറ്റ്‌കോയിൻ എന്നിവയ്ക്കിടയിൽ മാറുന്നു",
  "wallet.balance.a11y": "ബാലൻസ് {value} {unit}",
  "wallet.balance.locked":
    "വാലറ്റ് സ്റ്റോറേജ് ലോക്ക് ചെയ്തിരിക്കുന്നു. നിങ്ങളുടെ ecash ഒരു എൻക്രിപ്റ്റ് ചെയ്ത ഫയലിലാണ്, അതിന്റെ കീ ഉപകരണത്തിന്റെ കീചെയിനിലാണ്, അത് തുറക്കാനായില്ല. ഉപകരണം അൺലോക്ക് ചെയ്ത് Airhop ആപ്പ് വീണ്ടും തുറക്കുക.",
  "wallet.balance.tor_blocked":
    "Tor ഓൺ ആയതിനാൽ നാണയശാല അഭ്യർത്ഥനകൾ തടഞ്ഞിരിക്കുന്നു: അവ സാധാരണ ഇന്റർനെറ്റ് വഴി പോകുകയും നിങ്ങളുടെ IP വിലാസത്തെ ecash ഇടപാടുകളുമായി ബന്ധിപ്പിക്കുകയും ചെയ്യും. മെഷ് വഴി അയയ്ക്കലും സ്വീകരിക്കലും ഇപ്പോഴും പ്രവർത്തിക്കും. എന്നിട്ടും നാണയശാലകളിൽ എത്താൻ, {setting} എന്ന ഓപ്ഷൻ ക്രമീകരണത്തിൽ ഓണാക്കുക.",
  "wallet.balance.offline":
    "ഓഫ്‌ലൈൻ. സമീപത്തുള്ളവർക്ക് ഇപ്പോഴും പണമടയ്ക്കാനും ടോക്കണുകൾ അയയ്ക്കാനും കഴിയും.",
  "wallet.balance.internet_off":
    "ഇന്റർനെറ്റ് ഓഫാണ്, അതിനാൽ വാലറ്റ് സമീപത്ത് മാത്രമേ പ്രവർത്തിക്കൂ. നാണയശാലകളിൽ എത്താൻ {setting} എന്ന ഓപ്ഷൻ ക്രമീകരണത്തിൽ ഓണാക്കുക.",
  "wallet.balance.unconfirmed_note":
    "{amount} ഇതുവരെ നാണയശാലയിൽ സ്ഥിരീകരിച്ചിട്ടില്ല",
  "wallet.balance.reserved_note":
    "{amount} നടന്നുകൊണ്ടിരിക്കുന്ന ഒരു അയയ്ക്കലിനായി മാറ്റിവച്ചു",
  "wallet.balance.other_mint_note": "{amount} മറ്റൊരു നാണയശാല അക്കൗണ്ടിൽ",
  "wallet.balance.test_mint_note":
    "ഒരു ടെസ്റ്റ് നാണയശാലയിൽ നിന്നുള്ള കളിപ്പണം ഉൾപ്പെടുന്നു. ഇത് ബിറ്റ്‌കോയിൻ അല്ല, പണമാക്കി മാറ്റാനുമാകില്ല.",
  "wallet.token": "ടോക്കൺ",
  "wallet.action.send_disabled": "ecash ടോക്കൺ അയയ്ക്കുക, ബാലൻസ് ശൂന്യമായതിനാൽ ലഭ്യമല്ല",
  "wallet.action.scan": "സ്കാൻ ചെയ്യുക",
  "wallet.action.scan_a11y": "ടോക്കൺ, ഇൻവോയ്സ് അല്ലെങ്കിൽ npub സ്കാൻ ചെയ്യുക",
  "wallet.choose.paste": "ടോക്കൺ ഒട്ടിക്കുക",
  "wallet.choose.paste_desc": "ഓഫ്‌ലൈനിലും പ്രവർത്തിക്കും",
  "wallet.choose.scan": "QR കോഡ് സ്കാൻ ചെയ്യുക",
  "wallet.choose.scan_desc": "ഏത് വാലറ്റിൽ നിന്നുമുള്ള Cashu ടോക്കൺ",
  "wallet.choose.topup": "Lightning വഴി പണം ചേർക്കുക",
  "wallet.choose.topup_desc": "ഏത് Lightning വാലറ്റിൽ നിന്നും ഇൻവോയ്സിന് പണമടയ്ക്കുക",
  "wallet.choose.token": "ടോക്കൺ സൃഷ്ടിക്കുക",
  "wallet.choose.token_desc": "പങ്കിടുക അല്ലെങ്കിൽ QR കോഡ് കാണിക്കുക, ഓഫ്‌ലൈനിലും",
  "wallet.choose.zap": "Nostr കോൺടാക്റ്റിന് zap അയയ്ക്കുക",
  "wallet.choose.zap_desc": "അവരുടെ npub വിലാസത്തിലേക്ക്, ഇന്റർനെറ്റ് വഴി",
  "wallet.choose.invoice": "Lightning ഇൻവോയ്സിന് പണമടയ്ക്കുക",
  "wallet.choose.invoice_desc": "ഏത് Lightning വാലറ്റിലേക്കും പണം പിൻവലിക്കുക",
  "wallet.choose.tor_paused": "Tor ഓണായിരിക്കുമ്പോൾ താൽക്കാലികമായി നിർത്തി",
  "wallet.choose.offline": "ഇന്റർനെറ്റ് വേണം",
  "wallet.choose.internet_off": "ഇന്റർനെറ്റ് ഓഫാണ്",
  "wallet.choose.needs_mint": "ആദ്യം ഒരു നാണയശാല ചേർക്കുക",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ടോക്കൺ നിർമ്മിക്കാനായില്ല",
  "wallet.send.unverified_note":
    "ഈ പേയ്‌മെന്റിന്റെ ഒരു ഭാഗം നാണയശാല ഇതുവരെ സ്ഥിരീകരിക്കാത്ത ecash ആണ്.",
  "wallet.send.title": "ecash അയയ്ക്കുക",
  "wallet.send.amount_in": "തുക ({unit})",
  "wallet.send.body":
    "നിങ്ങളുടെ കൈവശമുള്ള ecash ഉപയോഗിച്ച് ഓഫ്‌ലൈനായി നിർമ്മിക്കുന്നു. ടോക്കൺ എത്തിയെന്ന് നിങ്ങൾ സ്ഥിരീകരിക്കുന്നതുവരെ ഒന്നും ബാലൻസിൽ നിന്ന് എന്നെന്നേക്കുമായി പോകില്ല.",
  "wallet.send.fee_note":
    "{spend} {unit} നിങ്ങളുടെ ബാലൻസിൽ നിന്ന് പോകും; അധികമുള്ള {fee}, അവർ നൽകേണ്ടിവരുമായിരുന്ന നാണയശാല ഫീസിനുള്ളതാണ്",
  "wallet.send.qr_too_big":
    "ഈ ടോക്കൺ വളരെയധികം നാണയങ്ങളായി വിഭജിച്ചിരിക്കുന്നതിനാൽ QR കോഡിൽ ഒതുങ്ങില്ല. പകരം പങ്കിടുകയോ പകർത്തുകയോ ചെയ്യുക, അല്ലെങ്കിൽ ഏകീകരിക്കാൻ നാണയശാലയിൽ പുതുക്കുക.",
  "wallet.send.bearer_note":
    "ഈ ടെക്സ്റ്റ് കൈവശമുള്ളയാളാണ് പണത്തിന്റെ ഉടമ. നാണയങ്ങൾ മാറ്റിവച്ചിരിക്കുന്നു, ചെലവാക്കിയിട്ടില്ല: ഇത് ആർക്കും എത്തിയില്ലെങ്കിൽ “പ്രവർത്തനം” വിഭാഗത്തിൽ നിന്ന് അവ തിരികെ എടുക്കാം.",
  "wallet.send.qr_too_big_short":
    "ഈ ടോക്കൺ വളരെയധികം നാണയങ്ങളായി വിഭജിച്ചിരിക്കുന്നതിനാൽ QR കോഡിൽ ഒതുങ്ങില്ല. പകരം പങ്കിടുകയോ പകർത്തുകയോ ചെയ്യുക.",
  "wallet.send.scan_note":
    "അവരുടെ വാലറ്റിൽ നിന്ന് ഇത് സ്കാൻ ചെയ്യാൻ പറയുക. ലഭിച്ചതായി അടയാളപ്പെടുത്തുന്നതുവരെ ഇപ്പോഴും തിരികെ എടുക്കാം.",
  "wallet.send.mesh_note":
    "ടോക്കൺ മെഷ് വഴി എൻക്രിപ്റ്റ് ചെയ്ത നേരിട്ടുള്ള സന്ദേശമായി പോകും. ഇന്റർനെറ്റ് ആവശ്യമില്ല.",
  "wallet.send.no_peers_note":
    "സമീപത്തുള്ള ഉപകരണങ്ങൾ കണ്ടെത്താൻ “മെഷ്” ടാബ് തുറക്കുക, അല്ലെങ്കിൽ മറ്റൊരു വഴിയിൽ ടോക്കൺ പങ്കിടുക.",
  "wallet.send.send_to": "{name} എന്നയാൾക്ക് അയയ്ക്കുക",
  "wallet.send.memo": "കുറിപ്പ് (ഓപ്ഷണൽ, ടോക്കണിനൊപ്പം പോകും)",
  "wallet.send.building": "നിർമ്മിക്കുന്നു…",
  "wallet.send.build": "ടോക്കൺ നിർമ്മിക്കുക",
  "wallet.send.inexact_body":
    "നിങ്ങളുടെ നാണയങ്ങൾ കൊണ്ട് ഓഫ്‌ലൈനായി കൃത്യം {amount} {unit} ഉണ്ടാക്കാനാകില്ല. നിർമ്മിക്കാവുന്ന ഏറ്റവും ചെറിയ ടോക്കൺ {spend} {unit} ആണ്, ഓഫ്‌ലൈനിൽ ബാക്കി ലഭിക്കില്ല: അധികമുള്ള {extra} {unit} സ്വീകർത്താവിന് പോകും.",
  "wallet.send.send_amount": "{amount} അയയ്ക്കുക",
  "wallet.send.sent_to": "{name} എന്നയാൾക്ക് {amount} {unit} അയച്ചു",
  "wallet.send.sent_to_body":
    "{route} അവർക്ക് ലഭിച്ചെന്ന് നിങ്ങൾ സ്ഥിരീകരിക്കുന്നതുവരെ, അല്ലെങ്കിൽ ടോക്കൺ റിഡീം ചെയ്തതായി നാണയശാല അറിയിക്കുന്നതുവരെ, “പ്രവർത്തനം” വിഭാഗത്തിൽ നിന്ന് ഇത് തിരികെ എടുക്കാം.",
  "wallet.send.copy_token": "ടോക്കൺ പകർത്തുക",
  "wallet.send.share_token": "ടോക്കൺ പങ്കിടുക",
  "wallet.send.open_in_wallet": "ഈ ടോക്കൺ മറ്റൊരു വാലറ്റിൽ തുറക്കുക",
  "wallet.send.open_in_wallet_short": "വാലറ്റിൽ തുറക്കുക",
  "wallet.send.to_peer": "സമീപത്തുള്ള ഒരാൾക്ക് ടോക്കൺ അയയ്ക്കുക",
  "wallet.send.to_peer_short": "ഒരാൾക്ക് അയയ്ക്കുക",
  "wallet.send.mark_delivered": "ലഭിച്ചതായി അടയാളപ്പെടുത്തുക",
  "wallet.send.they_got_it": "അവർക്ക് ലഭിച്ചു",
  "wallet.send.keep_pending": "ഈ അയയ്ക്കൽ കാത്തിരിപ്പിൽ വയ്ക്കുക",
  "wallet.send.decide_later": "പിന്നീട് തീരുമാനിക്കുക",
  "wallet.send.no_peers": "പരിധിയിൽ ആരുമില്ല",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ഇത് നിങ്ങളുടെ സ്വന്തം പേയ്‌മെന്റാണ്",
  "wallet.receive.own_payment_body":
    "നിങ്ങൾ തീർപ്പാക്കാത്ത ഒരു അയയ്ക്കലിനായി ഈ നാണയങ്ങൾ ഇപ്പോഴും മാറ്റിവച്ചിരിക്കുന്നു, അതിനാൽ ക്ലെയിം ചെയ്യാൻ ഒന്നുമില്ല. അവ നേരെ ബാലൻസിലേക്ക് തിരികെ വയ്ക്കാൻ ആ പേയ്‌മെന്റിൽ “തിരികെ എടുക്കുക” ഉപയോഗിക്കുക.",
  "wallet.receive.already_have": "ഇതിനകം നിങ്ങളുടെ വാലറ്റിലുണ്ട്",
  "wallet.receive.already_have_body":
    "ഈ ടോക്കണിലുള്ളതെല്ലാം ഇതിനകം ഇവിടെ സൂക്ഷിച്ചിട്ടുണ്ട്, അതിനാൽ ഒന്നും ചേർത്തില്ല. ബാലൻസുകളിൽ മാറ്റമില്ല.",
  "wallet.receive.claiming": "ഇപ്പോഴും നാണയശാലയ്ക്കായി കാത്തിരിക്കുന്നു",
  "wallet.receive.claiming_body":
    "ഈ ടോക്കണിന്റെ മുമ്പത്തെ ഒരു ക്ലെയിം നാണയശാല ഇതുവരെ സ്ഥിരീകരിച്ചിട്ടില്ല, അതിനാൽ പുതിയതായി ഒന്നും അയച്ചില്ല. വാലറ്റ് ഇത് സ്വയമേവ തീർപ്പാക്കും. നാണയശാല ഇത് ഒരിക്കലും സ്വീകരിച്ചില്ലെങ്കിൽ, നിങ്ങൾക്ക് വീണ്ടും ക്ലെയിം ചെയ്യാം.",
  "wallet.receive.stored_unconfirmed":
    "{mint} എന്ന നാണയശാലയിൽ നിന്നുള്ളത് സൂക്ഷിച്ചു, പക്ഷേ നാണയശാലയിൽ ഇതുവരെ സ്ഥിരീകരിച്ചിട്ടില്ല ({reason}).",
  "wallet.receive.offline": "ഓഫ്‌ലൈൻ",
  "wallet.receive.redeemed_here":
    "{mint} എന്ന നാണയശാലയിൽ റിഡീം ചെയ്തു. ഈ ecash ഇപ്പോൾ നിങ്ങളുടേത് മാത്രമാണ്: അയച്ചയാളുടെ പകർപ്പ് ഇനി പ്രവർത്തിക്കില്ല.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} എന്ന നാണയശാലയിൽ റിഡീം ചെയ്തു. ഇത് ഇപ്പോൾ തെളിയിക്കാവുന്ന വിധം നിങ്ങളുടേതാണ്: അയച്ചയാളുടെ കൈവശമുള്ള ഈ ടോക്കണിന്റെ പകർപ്പ് ഇനി പ്രവർത്തിക്കില്ല.",
  "wallet.receive.pending_unconfirmed":
    "{mint} എന്ന നാണയശാലയിൽ നിന്നുള്ളത് സൂക്ഷിച്ചു, പക്ഷേ ഇത് ചെലവാക്കിയിട്ടില്ലെന്ന് നാണയശാല ഇതുവരെ സ്ഥിരീകരിച്ചിട്ടില്ല. ഇതിന്റെ ഒപ്പ് ശരിയാണ്, അതിനാൽ ടോക്കൺ യഥാർത്ഥമാണ്. നിങ്ങൾ ഓൺലൈനാകുമ്പോൾ ഇത് നാണയശാലയിൽ സ്വയമേവ സ്ഥിരീകരിക്കും.",
  "wallet.receive.dleq_ok": "നാണയശാലയുടെ ഒപ്പ് ശരിയാണ്, അതിനാൽ ടോക്കൺ യഥാർത്ഥമാണ്.",
  "wallet.receive.dleq_warning":
    "ഓൺലൈനായി സ്ഥിരീകരിക്കുന്നതുവരെ, അയച്ചയാൾ സൈദ്ധാന്തികമായി ഇത് മറ്റെവിടെയെങ്കിലും ചെലവാക്കിയിരിക്കാം.",
  "wallet.receive.failed": "സ്വീകരിക്കാനായില്ല",
  "wallet.receive.title": "ecash സ്വീകരിക്കുക",
  "wallet.receive.body":
    "ഒരു Cashu ടോക്കൺ ഒട്ടിക്കുക. ഓൺലൈനിൽ ഇത് ഉടൻ നാണയശാലയിൽ റിഡീം ചെയ്യും; ഓഫ്‌ലൈനിൽ ഇത് സൂക്ഷിക്കുകയും നിങ്ങൾ വീണ്ടും ഓൺലൈനാകുമ്പോൾ നാണയശാലയിൽ സ്വയമേവ സ്ഥിരീകരിക്കുകയും ചെയ്യും.",
  "wallet.receive.scan": "ecash QR കോഡ് സ്കാൻ ചെയ്യുക",
  "wallet.receive.receiving": "സ്വീകരിക്കുന്നു…",
  "wallet.receive.paste": "ക്ലിപ്പ്‌ബോർഡിൽ നിന്ന് ഒട്ടിക്കുക",
  "wallet.receive.trust_mint_body":
    "{mint} എന്ന നാണയശാല നടത്തുന്നവരെ വിശ്വസിക്കുന്നുണ്ടെങ്കിൽ മാത്രം ഇത് ചേർക്കുക: നിങ്ങളുടെ ecash ടോക്കണുകൾക്ക് പിന്തുണയായ ബിറ്റ്‌കോയിൻ സൂക്ഷിക്കുന്നത് നാണയശാലയാണ്. ചേർക്കാൻ ഒരിക്കൽ ഇന്റർനെറ്റ് വേണം; അതിനുശേഷം, അതിന്റെ ടോക്കണുകൾ ഓഫ്‌ലൈനായി സ്വീകരിക്കാം.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… എന്നയാളിൽ നിന്ന് nutzap ലഭിച്ചു, നിങ്ങളുടെ വാലറ്റിലേക്ക് റിഡീം ചെയ്തു.",
  "wallet.zap.title": "Nostr ഐഡന്റിറ്റിക്ക് zap അയയ്ക്കുക",
  "wallet.zap.not_npub": "npub അല്ല",
  "wallet.zap.bad_key": "തെറ്റായ കീ",
  "wallet.zap.invalid_pubkey": "അസാധുവായ പബ്ലിക് കീ",
  "wallet.zap.invalid_pubkey_body":
    "ഒരു npub1… അല്ലെങ്കിൽ 64 പ്രതീകങ്ങളുള്ള hex Nostr പബ്ലിക് കീ നൽകുക.",
  "wallet.zap.sent": "nutzap അയച്ചു",
  "wallet.zap.body":
    "അവർ NIP-61 nutzap വിവരം പ്രസിദ്ധീകരിക്കുന്നുണ്ടെങ്കിൽ, ecash അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്യപ്പെടും, അതിനാൽ മറ്റാർക്കും അത് ചെലവാക്കാനാകില്ല, തിരികെ എടുക്കാനുമാകില്ല. ഇല്ലെങ്കിൽ, പകരം തിരികെ എടുക്കാവുന്ന ഒരു ടോക്കണായി പോകും. ഏതാണ് സംഭവിച്ചതെന്ന് നിങ്ങളെ അറിയിക്കും.",
  "wallet.zap.contact": "{name} എന്നയാൾക്ക് zap അയയ്ക്കുക",
  "wallet.zap.pubkey_placeholder": "npub1… അല്ലെങ്കിൽ 64 പ്രതീക hex",
  "wallet.zap.sending": "അയയ്ക്കുന്നു…",
  "wallet.nostr.copied_body":
    "ഇത് ആർക്കെങ്കിലും നൽകിയാൽ, ബ്ലൂടൂത്ത് ആവശ്യമില്ലാതെ, Airhop ആപ്പിൽ നിന്നോ മറ്റേതെങ്കിലും Nostr വാലറ്റിൽ നിന്നോ അവർക്ക് നിങ്ങൾക്ക് zap അയയ്ക്കാം.",
  "wallet.nostr.copy_key": "ആളുകൾക്ക് നിങ്ങൾക്ക് zap അയയ്ക്കാൻ നിങ്ങളുടെ Nostr കീ പകർത്തുക",
  "wallet.nostr.your_key": "നിങ്ങളുടെ Nostr കീ",

  // ---- Wallet: mints ----
  "wallet.mint.added": "നാണയശാല ചേർത്തു",
  "wallet.mint.add_failed": "നാണയശാല ചേർക്കാനായില്ല",
  "wallet.mint.added_named": "ചേർത്തു: {name}",
  "wallet.mint.added_body":
    "{mint} എന്ന നാണയശാല {units} പുറത്തിറക്കുന്നു. അതിന്റെ കീകൾ ഈ ഉപകരണത്തിൽ കാഷെ ചെയ്തിട്ടുണ്ട്, അതിനാൽ ഇന്റർനെറ്റ് ഇല്ലാതെയും അതിൽ നിന്നുള്ള ടോക്കണുകൾ ഇപ്പോൾ പരിശോധിച്ചുറപ്പിക്കാം.",
  "wallet.mint.remove_plain":
    "{mint} എന്ന നാണയശാല വാലറ്റിൽ നിന്ന് നീക്കം ചെയ്യണോ? അതിന്റെ കാഷെ ചെയ്ത കീകളും പോകും, അതിനാൽ അതിൽ നിന്നുള്ള ടോക്കണുകൾ ഇനി ഓഫ്‌ലൈനായി പരിശോധിച്ചുറപ്പിക്കാനാകില്ല.",
  "wallet.mint.remove_holdings":
    "{mint} എന്ന നാണയശാലയിലുള്ളത്:\n{holdings}\nഇത് നീക്കം ചെയ്താൽ ഇവയെല്ലാം ഈ ഉപകരണത്തിൽ നിന്ന് ഇല്ലാതാകും. ആദ്യം ഇത് പിൻവലിക്കുകയോ അയയ്ക്കുകയോ ചെയ്യുക.",
  "wallet.mint.title": "നാണയശാലകൾ",
  "wallet.mint.none_desc":
    "നാണയശാല നിങ്ങളുടെ ecash പുറത്തിറക്കുകയും റിഡീം ചെയ്യുകയും ചെയ്യുന്നു. Lightning വഴി പണം ചേർക്കാനോ അതിൽ നിന്നുള്ള ടോക്കണുകൾ സ്വീകരിക്കാനോ ഒരെണ്ണം ചേർക്കുക.",
  "wallet.mint.add": "ഒരു നാണയശാല ചേർക്കുക",
  "wallet.mint.add_body":
    "നിങ്ങളുടെ ecash ടോക്കണുകൾക്ക് പിന്തുണയായ ബിറ്റ്‌കോയിൻ സൂക്ഷിക്കുന്നത് നാണയശാലയാണ്, അതിനാൽ അവിടെ സൂക്ഷിക്കുന്ന ബാലൻസ് ഏൽപ്പിക്കാൻ വിശ്വാസമുള്ള ഒന്ന് തിരഞ്ഞെടുക്കുക. സംരക്ഷിക്കുന്നതിന് മുമ്പ് URL പരിശോധിക്കും. ആരെയും വിശ്വസിക്കാൻ താൽപ്പര്യമില്ലെങ്കിൽ Nutshell ഉപയോഗിച്ച് സ്വന്തമായി ഒന്ന് പ്രവർത്തിപ്പിക്കുക.",
  "wallet.mint.consolidate_body":
    "ഒരു ടോക്കണിൽ എപ്പോഴും ഒരു നാണയശാലയുടെ പേര് മാത്രമേ ഉണ്ടാകൂ, അതിനാൽ പല നാണയശാലകളിലായി വിഭജിച്ച ബാലൻസിന്, ഏറ്റവും വലിയ ഒന്നിലുള്ളതിനേക്കാൾ വലിയ തുക അടയ്ക്കാനാകില്ല. Airhop ആപ്പിന് ഇത് മാറ്റാനാകും: നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന നാണയശാല നൽകുന്ന Lightning ഇൻവോയ്സിന് മറ്റ് ഓരോ നാണയശാലയും പണമടയ്ക്കും. ചെറിയ റൂട്ടിംഗ് ഫീസ് ഈടാക്കും, ഇന്റർനെറ്റ് വേണം.",
  "wallet.mint.add_short": "നാണയശാല ചേർക്കുക",
  "wallet.mint.checking": "പരിശോധിക്കുന്നു…",
  "wallet.mint.remove_with_balance": "ബാലൻസുള്ള നാണയശാല നീക്കം ചെയ്യണോ?",
  "wallet.mint.remove": "നാണയശാല നീക്കം ചെയ്യുക",
  "wallet.mint.delete_anyway": "എന്തായാലും ഇല്ലാതാക്കുക",
  "wallet.mint.consolidate": "എല്ലാ ബാലൻസുകളും ഒരു നാണയശാലയിലേക്ക് മാറ്റുക",
  "wallet.mint.confirm_with": "{mint} എന്ന നാണയശാലയിൽ ബാലൻസ് പരിശോധിക്കുക",
  "wallet.mint.available_amount": "{amount} {unit} ലഭ്യമാണ്",
  "wallet.mint.move_everything_to": "എല്ലാം {mint} എന്ന നാണയശാലയിലേക്ക് മാറ്റുക",
  "wallet.mint.consolidate_title": "ഒരു നാണയശാലയിലേക്ക് മാറ്റുക",
  "wallet.mint.moving": "മാറ്റുന്നു…",
  "wallet.mint.move": "മാറ്റുക",
  "wallet.mint.moved": "മാറ്റി",
  "wallet.mint.moved_body":
    "Lightning റൂട്ടിംഗ് ഫീസായി {fees} {unit} പോയശേഷം, {amount} {unit} ഇപ്പോൾ {mint} എന്ന നാണയശാലയിലുണ്ട്.",
  "wallet.mint.nothing_moved": "ഒന്നും മാറ്റിയില്ല",
  "wallet.mint.move_pending": "വഴിയിലാണ്",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} എന്ന നാണയശാലയിൽ നിന്ന് പുറപ്പെട്ടു, {target} എന്ന നാണയശാലയിലേക്കുള്ള വഴിയിലാണ്. ട്രാൻസ്ഫർ ക്ലെയിം ചെയ്തുകഴിഞ്ഞാൽ ഇത് എത്തും, വാലറ്റ് അതിനായി വീണ്ടും വീണ്ടും ശ്രമിക്കുന്നു.",
  "wallet.mint.destination": "· ലക്ഷ്യസ്ഥാനം",
  "wallet.mint.will_move": "· മാറ്റും",
  "wallet.mint.issued_by": "പുറത്തിറക്കിയത്",
  "wallet.mint.test_badge": "ടെസ്റ്റ്",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop വാലറ്റിൽ പണം ചേർക്കൽ",
  "wallet.ln.invoice_failed": "ഇൻവോയ്സ് സൃഷ്ടിക്കാനായില്ല",
  "wallet.ln.price_failed": "ഈ ഇൻവോയ്സിന്റെ തുക കണക്കാക്കാനായില്ല",
  "wallet.ln.paid": "പണമടച്ചു",
  "wallet.ln.deposit_credited":
    "ഇൻവോയ്സിന് പണമടച്ചു, {mint} എന്ന നാണയശാല {amount} {unit} പുറത്തിറക്കി. ഈ ബാലൻസ് സ്ഥിരീകരിച്ചതാണ്: ഉടൻ തന്നെ ഓഫ്‌ലൈനായി ചെലവാക്കാം.",
  "wallet.ln.withdrawn":
    "Lightning വഴി {amount} {unit} പണമടച്ചു. നാണയശാല {fee} {unit} റൂട്ടിംഗ് ഫീസ് ഈടാക്കി.",
  "wallet.ln.withdrawn_with_change":
    "Lightning വഴി {amount} {unit} പണമടച്ചു. നാണയശാല {fee} {unit} റൂട്ടിംഗ് ഫീസ് ഈടാക്കി, കരുതലിൽ നിന്ന് {change} {unit} നിങ്ങളുടെ ബാലൻസിലേക്ക് തിരികെ നൽകി.",
  "wallet.ln.payment_failed": "പേയ്‌മെന്റ് പരാജയപ്പെട്ടു",
  "wallet.ln.deposit_body":
    "നാണയശാല നിങ്ങൾക്ക് ഒരു ഇൻവോയ്സ് നൽകും. ഏത് Lightning വാലറ്റിൽ നിന്നും അതിന് പണമടയ്ക്കുക, sats ഓഫ്‌ലൈനായി ചെലവാക്കാവുന്ന ecash ആയി തിരികെ വരും.",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} തുകയ്ക്കുള്ള ഈ ഇൻവോയ്സിന് പണമടയ്ക്കുക. വാലറ്റ് പേയ്‌മെന്റിനായി നിരീക്ഷിക്കുന്നു, നിങ്ങളുടെ ecash സ്വയമേവ പുറത്തിറക്കും.",
  "wallet.ln.expired_body":
    "ഈ ഇൻവോയ്സ് കാലഹരണപ്പെട്ടു. നിങ്ങൾ ഇതിനകം പണമടച്ചെങ്കിൽ, ബാലൻസ് സ്വയമേവ ചേർക്കും.",
  "wallet.ln.waiting_expires":
    "പേയ്‌മെന്റിനായി കാത്തിരിക്കുന്നു · {countdown} കഴിഞ്ഞ് കാലഹരണപ്പെടും",
  "wallet.ln.withdraw_body":
    "ഒരു bolt11 ഇൻവോയ്സ് ഒട്ടിക്കുക, നാണയശാല നിങ്ങളുടെ ecash ഉപയോഗിച്ച് അതിന് പണമടയ്ക്കും. ആദ്യം റൂട്ടിംഗ് കരുതൽ തുക കാണിക്കും; റൂട്ടിംഗിന് ഉപയോഗിക്കാത്തതെല്ലാം നിങ്ങളുടെ ബാലൻസിലേക്ക് തിരികെ വരും.",
  "wallet.ln.up_to": "{amount} {unit} വരെ",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} പണമടയ്ക്കുക",
  "wallet.ln.deposit_title": "Lightning വഴി പണം ചേർക്കുക",
  "wallet.ln.amount_placeholder": "തുക (sats)",
  "wallet.ln.requesting": "അഭ്യർത്ഥിക്കുന്നു…",
  "wallet.ln.get_invoice": "ഇൻവോയ്സ് നേടുക",
  "wallet.ln.copy_invoice": "ഇൻവോയ്സ് പകർത്തുക",
  "wallet.ln.open_wallet": "Lightning വാലറ്റിൽ തുറക്കുക",
  "wallet.ln.open_wallet_short": "വാലറ്റിൽ തുറക്കുക",
  "wallet.ln.waiting": "പേയ്‌മെന്റിനായി കാത്തിരിക്കുന്നു…",
  "wallet.ln.new_invoice": "പുതിയ ഇൻവോയ്സ് സൃഷ്ടിക്കുക",
  "wallet.ln.new_invoice_short": "പുതിയ ഇൻവോയ്സ്",
  "wallet.ln.withdraw_title": "Lightning വഴി പിൻവലിക്കുക",
  "wallet.ln.scan_invoice": "Lightning ഇൻവോയ്സ് QR കോഡ് സ്കാൻ ചെയ്യുക",
  "wallet.ln.paid_from": "ഉറവിടം",
  "wallet.ln.invoice": "ഇൻവോയ്സ്",
  "wallet.ln.routing_reserve": "റൂട്ടിംഗ് കരുതൽ",
  "wallet.ln.reserved": "ബാലൻസിൽ നിന്ന് മാറ്റിവച്ചത്",
  "wallet.ln.paying": "പണമടയ്ക്കുന്നു…",
  "wallet.ln.get_quote": "നിരക്ക് നേടുക",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "ബാക്കപ്പ് സജ്ജീകരിക്കാനായില്ല",
  "wallet.backup.on": "ബാക്കപ്പ് ഓൺ",
  "wallet.backup.on_body":
    "നിങ്ങളുടെ ബാലൻസ് ഇനി ആ 12 വാക്കുകളിൽ നിന്ന് പുനർനിർമ്മിക്കാം.\n\nമറ്റൊരാൾ നിങ്ങൾക്ക് നൽകിയതെന്തും നാണയശാലയിൽ പുതുക്കുന്നതുവരെ വാക്യത്തിന് പുറത്തായിരിക്കും, വീണ്ടെടുക്കലിന് നിങ്ങളുടെ നാണയശാലകളുടെ പട്ടിക ആവശ്യമാണ്, അതിനാൽ അതും വാക്കുകൾക്കൊപ്പം എഴുതിവയ്ക്കുക.",
  "wallet.backup.no_phrase": "വാക്യം സംഭരിച്ചിട്ടില്ല",
  "wallet.backup.no_phrase_body":
    "ഉപകരണത്തിന്റെ കീചെയിനിൽ നിന്ന് വീണ്ടെടുക്കൽ വാക്യം വായിക്കാനായില്ല. ഉപകരണം അൺലോക്ക് ചെയ്ത് വീണ്ടും ശ്രമിക്കുക.",
  "wallet.backup.replace_title": "നിലവിലെ വാക്യം മാറ്റിസ്ഥാപിക്കണോ?",
  "wallet.backup.replace_body":
    "നിങ്ങൾക്ക് ഇതിനകം ഒരു വീണ്ടെടുക്കൽ വാക്യമുണ്ട്. മറ്റൊന്ന് പുനഃസ്ഥാപിക്കുന്നത് അതിനെ മാറ്റിസ്ഥാപിക്കും. പഴയ വാക്യം ഉൾക്കൊള്ളുന്ന നാണയങ്ങൾ ഈ ഉപകരണത്തിൽ ചെലവാക്കാനാകും, പക്ഷേ അവ ഇനി പുനഃസ്ഥാപിക്കാനാകില്ല, അതിനാൽ തുടരുന്നതിന് മുമ്പ് പഴയ വാക്കുകൾ എഴുതിവച്ചിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.",
  "wallet.backup.replace": "മാറ്റിസ്ഥാപിക്കുക",
  "wallet.backup.replace_unseen_body":
    "ഈ വാലറ്റ് സജ്ജീകരിച്ചപ്പോൾ നിങ്ങൾക്കായി സൃഷ്ടിച്ച ഒരു വീണ്ടെടുക്കൽ വാക്യം ഇതിനകമുണ്ട്, നിങ്ങളുടെ നാണയങ്ങൾ അതിന് കീഴിലാണ് സൃഷ്ടിച്ചത്. മറ്റൊരു വാക്യം പുനഃസ്ഥാപിക്കുന്നത് അതിനെ എന്നെന്നേക്കുമായി മാറ്റിസ്ഥാപിക്കും. നാണയങ്ങൾ ഈ ഉപകരണത്തിൽ ചെലവാക്കാനാകും, ഓരോ നാണയശാലയും അടുത്ത തവണ പുതുക്കുമ്പോൾ അവ പുതിയ വാക്യത്തിന് കീഴിലേക്ക് മാറും.",
  "wallet.backup.invalid_phrase": "ആ വാക്യം സാധുവല്ല",
  "wallet.backup.invalid_phrase_body":
    "വാക്യത്തിൽ ഒരു ബിൽറ്റ്-ഇൻ ചെക്ക്‌സം ഉണ്ട്, ഇത് അതിൽ വിജയിക്കുന്നില്ല. തെറ്റായി ടൈപ്പ് ചെയ്തതോ വിട്ടുപോയതോ സ്ഥാനം മാറിയതോ ആയ വാക്ക് ഉണ്ടോയെന്ന് പരിശോധിക്കുക.",
  "wallet.backup.not_bip39":
    "ഇവ BIP-39 വാക്കുകളല്ല: {words}. അക്ഷരത്തെറ്റ് പരിശോധിക്കുക.",
  "wallet.backup.add_mint_first": "ആദ്യം ഒരു നാണയശാല ചേർക്കുക",
  "wallet.backup.add_mint_first_body":
    "നിങ്ങൾക്കായി ഏതൊക്കെ നാണയങ്ങളിൽ ഒപ്പിട്ടുവെന്ന് ഒരു നാണയശാലയോട് ചോദിച്ചാണ് വീണ്ടെടുക്കൽ പ്രവർത്തിക്കുന്നത്, അതിനാൽ ഏത് നാണയശാലയോട് ചോദിക്കണമെന്ന് അതിന് അറിയണം. നിങ്ങൾ ഉപയോഗിച്ചിരുന്ന നാണയശാലകൾ ചേർക്കുക, തുടർന്ന് പുനഃസ്ഥാപിക്കുക.",
  "wallet.backup.restore_failed": "പുനഃസ്ഥാപിക്കൽ പരാജയപ്പെട്ടു",
  "wallet.backup.phrase": "വീണ്ടെടുക്കൽ വാക്യം",
  "wallet.backup.auth_prompt":
    "വീണ്ടെടുക്കൽ വാക്യം കാണിക്കാൻ ഇത് നിങ്ങളാണെന്ന് ഉറപ്പാക്കുക",
  "wallet.backup.state_unconfirmed": "ബാക്കപ്പ് ഓൺ, പക്ഷേ സ്ഥിരീകരിച്ചിട്ടില്ല",
  "wallet.backup.state_off": "ബാക്കപ്പ് ഓഫ്",
  "wallet.backup.badge_on": "ഓൺ",
  "wallet.backup.badge_unconfirmed": "സ്ഥിരീകരിച്ചിട്ടില്ല",
  "wallet.backup.badge_off": "ഓഫ്",
  "wallet.backup.view": "വീണ്ടെടുക്കൽ വാക്യം കാണുക",
  "wallet.backup.setup": "വീണ്ടെടുക്കൽ വാക്യം സജ്ജീകരിക്കുക",
  "wallet.backup.view_short": "വാക്യം കാണുക",
  "wallet.backup.setup_short": "സജ്ജീകരിക്കുക",
  "wallet.backup.restore": "വീണ്ടെടുക്കൽ വാക്യത്തിൽ നിന്ന് വാലറ്റ് പുനഃസ്ഥാപിക്കുക",
  "wallet.backup.restore_short": "പുനഃസ്ഥാപിക്കുക",
  "wallet.backup.setup_title": "വീണ്ടെടുക്കൽ വാക്യം സജ്ജീകരിക്കുക",
  "wallet.backup.on_body_short":
    "നിങ്ങളുടെ 12 വാക്കുകളിൽ നിന്ന് പുതിയ ഉപകരണത്തിൽ ബാലൻസ് പുനർനിർമ്മിക്കാം.",
  "wallet.backup.unconfirmed_body":
    "എഴുതിവച്ച ഒരു പകർപ്പ് നിങ്ങൾ ഒരിക്കലും സ്ഥിരീകരിച്ചില്ല. ഇപ്പോൾ വാക്കുകൾ ഈ ഫോണിൽ മാത്രമേയുള്ളൂ, ഒരു ബാക്കപ്പ് അതിജീവിക്കേണ്ടത് കൃത്യമായും ഈ ഫോൺ നഷ്ടപ്പെടുന്നതാണ്. വാക്യം കണ്ട് എഴുതിവയ്ക്കുക.",
  "wallet.backup.not_covered":
    "{amount} ഇതുവരെ ഉൾപ്പെട്ടിട്ടില്ല. നിങ്ങൾക്ക് ലഭിച്ച നാണയങ്ങൾ അയച്ചയാളുടെ രഹസ്യങ്ങൾ വഹിക്കുന്നു, അതിനാൽ മാറ്റിയെടുത്തശേഷം മാത്രമേ അവ നിങ്ങളുടെ വാക്യത്തിന് കീഴിൽ വരൂ. അവ സുരക്ഷിതമാക്കാൻ ഒരു നാണയശാല പുതുക്കുക.",
  "wallet.backup.off_body":
    "നിങ്ങളുടെ ecash ഈ ഫോണിൽ മാത്രമേയുള്ളൂ. ഫോൺ നഷ്ടപ്പെട്ടാൽ, നിങ്ങൾ ഉൾപ്പെടെ ആർക്കും ആ പണം വീണ്ടെടുക്കാനാകില്ല. എവിടെയും നിങ്ങളുടെ ബാലൻസ് പുനർനിർമ്മിക്കാവുന്ന 12 വാക്കുകളാണ് വീണ്ടെടുക്കൽ വാക്യം.",
  "wallet.backup.about_to_see": "നിങ്ങൾ 12 വാക്കുകൾ കാണാൻ പോകുന്നു. അവയാണ് പണം.",
  "wallet.backup.exact_order":
    "12 വാക്കുകൾ, കൃത്യമായി ഈ ക്രമത്തിൽ. അവ കൈവശമുള്ള ആർക്കും നിങ്ങളുടെ ബാലൻസ് സ്വന്തമാണ്.",
  "wallet.backup.verify_body":
    "ആരും എഴുതിവയ്ക്കാത്ത വാക്യം, വാക്യമേ ഇല്ലാത്തതിനേക്കാൾ മോശമാണ്, കാരണം ഇല്ലാത്ത ഒരു സുരക്ഷാവലയം ഉള്ളതായി തോന്നിക്കും. സ്ഥിരീകരിക്കാൻ രണ്ട് വാക്കുകൾ.",
  "wallet.backup.verify_mismatch":
    "അത് പൊരുത്തപ്പെടുന്നില്ല. എഴുതിവച്ച പകർപ്പ് പരിശോധിക്കുക.",
  "wallet.backup.restore_body":
    "12 വാക്കുകൾ നൽകുക. Airhop ആപ്പ് നിങ്ങളുടെ നാണയങ്ങൾ വീണ്ടും രൂപപ്പെടുത്തുകയും അവയിൽ ഏതിലൊക്കെ ഒപ്പിട്ടുവെന്ന് ഓരോ നാണയശാലയോടും ചോദിക്കുകയും ചെയ്യും, അങ്ങനെ നാണയശാല സൂക്ഷിക്കുന്ന രേഖകളിൽ നിന്ന് ബാലൻസ് തിരികെ വരും.",
  "wallet.backup.warn_secret":
    "അവ വായിക്കുന്ന ആർക്കും നിങ്ങളുടെ ബാലൻസ് എടുക്കാം. സ്ക്രീൻഷോട്ട് എടുക്കരുത്, ഈ ഫോണിൽ സൂക്ഷിക്കുകയുമരുത്.",
  "wallet.backup.warn_paper":
    "അവ കടലാസിൽ എഴുതി സുരക്ഷിതമായ സ്ഥലത്ത് സൂക്ഷിക്കുക. ഫോൺ നഷ്ടമായാൽ Airhop ആപ്പിന് അവ വീണ്ടും കാണിക്കാനാകില്ല.",
  "wallet.backup.warn_scope":
    "അവ നിങ്ങളുടെ ecash മാത്രമേ പുനർനിർമ്മിക്കൂ. നിങ്ങളുടെ ഐഡന്റിറ്റി, ചാറ്റുകൾ, കോൺടാക്റ്റുകൾ എന്നിവ ഉൾപ്പെടുന്നില്ല.",
  "wallet.backup.warn_mints":
    "ഏതൊക്കെ നാണയങ്ങളിൽ ഒപ്പിട്ടുവെന്ന് വീണ്ടെടുക്കലിന് ഒരു നാണയശാലയോട് ചോദിക്കേണ്ടതുണ്ട്, അതിനാൽ നാണയശാലകളുടെ പട്ടിക വാക്കുകൾക്കൊപ്പം എഴുതിവയ്ക്കുക.",
  "wallet.backup.preparing": "തയ്യാറാക്കുന്നു…",
  "wallet.backup.show_phrase": "എന്റെ വാക്യം കാണിക്കുക",
  "wallet.backup.your_phrase": "നിങ്ങളുടെ വീണ്ടെടുക്കൽ വാക്യം",
  "wallet.backup.write_down": "ഇവ എഴുതിവയ്ക്കുക",
  "wallet.backup.copy_phrase": "വീണ്ടെടുക്കൽ വാക്യം ക്ലിപ്പ്‌ബോർഡിലേക്ക് പകർത്തുക",
  "wallet.backup.copy_clipboard": "ക്ലിപ്പ്‌ബോർഡിലേക്ക് പകർത്തുക",
  "wallet.backup.written_down": "ഞാൻ അവ എഴുതിവച്ചു",
  "wallet.backup.check_copy": "നിങ്ങളുടെ പകർപ്പ് പരിശോധിക്കുക",
  "wallet.backup.confirm": "സ്ഥിരീകരിക്കുക",
  "wallet.backup.restore_title": "വാക്യത്തിൽ നിന്ന് പുനഃസ്ഥാപിക്കുക",
  "wallet.backup.phrase_placeholder": "12 വാക്കുകൾ, സ്പെയ്സ് ഇട്ട് വേർതിരിച്ച്",
  "wallet.backup.no_mints_yet":
    "ഇതുവരെ നാണയശാലകളൊന്നും ചേർത്തിട്ടില്ല. വീണ്ടെടുക്കലിന് ഒരു നിശ്ചിത നാണയശാലയോട് ചോദിക്കേണ്ടതുണ്ട്, അതിനാൽ ആദ്യം നിങ്ങൾ ഉപയോഗിച്ചിരുന്നവ ചേർക്കുക.",
  "wallet.backup.scanning": "സ്കാൻ ചെയ്യുന്നു…",
  "wallet.backup.restore_progress": "{mint} · കീസെറ്റ് {step} / {total}",
  "wallet.backup.will_scan":
    "സ്കാൻ ചെയ്യുന്നവ: {mints}. നിങ്ങൾ ചേർക്കാത്ത നാണയശാലയോട് ഒരിക്കലും ചോദിക്കില്ല, അതിനാൽ അതിലെ ബാലൻസ് കാണാനാകില്ല.",
  "wallet.backup.word_n": "വാക്ക് {position}",
  "wallet.backup.unreachable_mints":
    "എത്താനായില്ല: {mints}. അവിടെയുള്ള ബാലൻസ് ഇപ്പോഴും അവിടെത്തന്നെയുണ്ട്. മികച്ച കണക്ഷൻ ഉള്ളപ്പോൾ വീണ്ടും ശ്രമിക്കുക.",
  "wallet.backup.nothing_recovered":
    "സ്കാൻ ചെയ്ത നാണയശാലകളിൽ നിന്ന് ഒന്നും വീണ്ടെടുത്തില്ല.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ലഭിച്ചതായി അടയാളപ്പെടുത്തണോ?",
  "wallet.delivered.body":
    "ഇത് {amount} {unit} എന്നെന്നേക്കുമായി വിട്ടുകൊടുക്കും. അത് യഥാർത്ഥത്തിൽ എത്തിയില്ലെങ്കിൽ, നിങ്ങൾക്ക് തിരികെ എടുക്കാനാകില്ല.",
  "wallet.delivered.body_generic":
    "ഇത് മാറ്റിവച്ച തുക എന്നെന്നേക്കുമായി വിട്ടുകൊടുക്കും. അത് യഥാർത്ഥത്തിൽ എത്തിയില്ലെങ്കിൽ, നിങ്ങൾക്ക് തിരികെ എടുക്കാനാകില്ല.",
  "wallet.delivered.cancel": "ഇപ്പോൾ വേണ്ട",
  "wallet.delivered.confirm": "അവർക്ക് ലഭിച്ചു",
  "wallet.reclaim.title": "ഈ ടോക്കൺ തിരികെ എടുക്കണോ?",
  "wallet.reclaim.body":
    "{amount} {unit} നിങ്ങളുടെ ബാലൻസിലേക്ക് തിരികെ വരും, നാണയശാലയിൽ എത്താനാകുമ്പോൾ നിങ്ങൾ നൽകിയ ടോക്കൺ പ്രവർത്തിക്കാതാകും. അതിനുമുമ്പ് അവർ അത് റിഡീം ചെയ്താൽ, അത് അവരുടേതായി തുടരും.",
  "wallet.reclaim.keep": "കാത്തിരിപ്പിൽ വയ്ക്കുക",
  "wallet.reclaim.confirm": "തിരികെ എടുക്കുക",
  "wallet.reclaim.claimed_title": "അവർ ഇതിനകം ക്ലെയിം ചെയ്തു",
  "wallet.reclaim.claimed_body":
    "ഈ ടോക്കൺ ഇതിനകം റിഡീം ചെയ്തതായി നാണയശാല പറയുന്നു, അതിനാൽ {amount} {unit} അവർക്ക് എത്തി, നിങ്ങളുടെ ബാലൻസിലേക്ക് ഒന്നും തിരികെ വന്നില്ല.",
  "wallet.copied.token_body":
    "ടോക്കൺ നിങ്ങളുടെ ക്ലിപ്പ്‌ബോർഡിലുണ്ട്. ലഭിച്ചതായി നിങ്ങൾ അടയാളപ്പെടുത്തുന്നതുവരെ ഇത് ഇവിടെ മാറ്റിവച്ചിരിക്കും, അതിനാൽ ആദ്യ ശ്രമം പരാജയപ്പെട്ടാൽ വീണ്ടും ഒട്ടിക്കാം.",
  "wallet.copied.refused_token_body":
    "ടോക്കൺ നിങ്ങളുടെ ക്ലിപ്പ്‌ബോർഡിലുണ്ട്. ഈ വാലറ്റ് ഇനി ഇത് കണക്കാക്കുന്നില്ല, അതിനാൽ അയച്ചയാൾക്ക് ഇത് തിരികെ നൽകാം.",
  "wallet.copied.phrase_body":
    "ഇത് ഒരു പാസ്‌വേഡ് മാനേജറിൽ ഒട്ടിച്ചശേഷം ക്ലിപ്പ്‌ബോർഡ് മായ്ക്കുക. മറ്റ് ആപ്പുകൾക്ക് ക്ലിപ്പ്‌ബോർഡ് വായിക്കാനാകും, ചില സജ്ജീകരണങ്ങളിൽ ഇത് നിങ്ങളുടെ മറ്റ് ഉപകരണങ്ങളിലേക്ക് സമന്വയിപ്പിക്കും.",
  "wallet.refresh.failed": "പുതുക്കൽ പരാജയപ്പെട്ടു",
  "wallet.refresh.partly": "ഭാഗികമായി പുതുക്കി",
  "wallet.refresh.done": "പുതുക്കി",
  "wallet.refresh.unreachable": "എത്താനായില്ല: {mints}. ബാക്കിയെല്ലാം കാലികമാണ്.",
  "wallet.refresh.swapped":
    "{amount} {unit} സ്ഥിരീകരിച്ച്, പുതിയ ecash ആയി മാറ്റിയെടുത്തു.",
  "wallet.refresh.secured":
    "{amount} {unit} ഇപ്പോൾ നിങ്ങളുടെ വീണ്ടെടുക്കൽ വാക്യത്തിൽ ഉൾപ്പെടുന്നു.",
  "wallet.refresh.refused":
    "{amount} {unit} നാണയശാല നിരസിച്ചതിനാൽ നിങ്ങളുടെ ബാലൻസിൽ നിന്ന് നീക്കം ചെയ്തു. ടോക്കൺ “പ്രവർത്തനം” വിഭാഗത്തിൽ സൂക്ഷിക്കുന്നു.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ഇപ്പോഴും നാണയശാലയ്ക്കായി കാത്തിരിക്കുന്നു, പിന്നീട് സ്ഥിരീകരിക്കും.",
  "wallet.refresh.all_confirmed":
    "ഇവിടെയുള്ളതെല്ലാം ഇതിനകം നാണയശാലയിൽ സ്ഥിരീകരിച്ചതാണ്.",
  "wallet.pending.reserved_desc":
    "നിർമ്മിച്ച് മാറ്റിവച്ചു, ലഭിച്ചതായി സ്ഥിരീകരിച്ചിട്ടില്ല. രണ്ടുതവണ ചെലവാക്കാതിരിക്കാൻ നാണയങ്ങൾ നിങ്ങളുടെ ബാലൻസിൽ നിന്ന് മാറ്റിനിർത്തിയിരിക്കുന്നു.",
  "wallet.pending.locked_desc":
    "ഇതിനകം സ്വീകർത്താവിന്റെ കീയിലേക്ക് ലോക്ക് ചെയ്തു, അതിനാൽ അവർക്ക് മാത്രമേ ചെലവാക്കാനാകൂ. ഇത് ഇതുവരെ അവരിലേക്ക് എത്തിയിട്ടില്ലെന്ന് മാത്രം. പൂർത്തിയാക്കാൻ ടോക്കൺ പങ്കിടുക.",
  "wallet.pending.show_qr": "ഈ ടോക്കൺ QR കോഡായി കാണിക്കുക",
  "wallet.pending.copy_again": "ടോക്കൺ വീണ്ടും പകർത്തുക",
  "wallet.pending.share_again": "ടോക്കൺ വീണ്ടും പങ്കിടുക",
  "wallet.pending.mark_delivered": "ലഭിച്ചതായി അടയാളപ്പെടുത്തുക",
  "wallet.pending.delivered": "ലഭിച്ചു",
  "wallet.pending.reclaim_into": "ഈ ടോക്കൺ നിങ്ങളുടെ ബാലൻസിലേക്ക് തിരികെ എടുക്കുക",
  "wallet.activity.title": "പ്രവർത്തനം",
  "wallet.activity.none": "ഇതുവരെ ഒന്നുമില്ല",
  "wallet.activity.none_hint":
    "ecash പുതിയതാണോ? ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നുവെന്ന് കാണാൻ മുകളിലുള്ള {help} ടാപ്പ് ചെയ്യുക.",
  "wallet.activity.show_fewer": "കുറച്ച് പേയ്‌മെന്റുകൾ കാണിക്കുക",
  "wallet.activity.show_less": "കുറച്ച് കാണിക്കുക",
  "wallet.activity.received_unconfirmed": "ലഭിച്ചു, സ്ഥിരീകരിച്ചിട്ടില്ല",
  "wallet.activity.received": "ലഭിച്ചു",
  "wallet.activity.receive_failed": "സ്വീകരിക്കൽ പരാജയപ്പെട്ടു",
  "wallet.activity.reclaimed": "തിരികെ എടുത്തു",
  "wallet.activity.send_failed": "അയയ്ക്കൽ പരാജയപ്പെട്ടു",
  "wallet.activity.sent": "അയച്ചു",
  "wallet.activity.status_pending": "കാത്തിരിക്കുന്നു",
  "wallet.activity.status_failed": "പരാജയപ്പെട്ടു",
  "wallet.activity.status_reclaimed": "തിരികെ എടുത്തു",
  "wallet.activity.status_expired": "കാലഹരണപ്പെട്ടു",
  "wallet.activity.ln_deposit": "Lightning വഴി പണം ചേർക്കൽ",
  "wallet.activity.ln_withdrawal": "Lightning പിൻവലിക്കൽ",
  "wallet.activity.nutzap_received": "nutzap ലഭിച്ചു",
  "wallet.activity.nutzap_claiming": "nutzap, ക്ലെയിം ചെയ്യുന്നു",
  "wallet.activity.spent_removed": "ചെലവായ നാണയങ്ങൾ നീക്കം ചെയ്തു",
  "wallet.activity.refreshed": "നാണയശാലയിൽ പരിശോധിച്ചു",
  "wallet.activity.refreshing": "നാണയശാലയിൽ പരിശോധിക്കുന്നു",
  "wallet.activity.copy_refused": "നിരസിച്ച ടോക്കൺ പകർത്തുക",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "മെഷ് ഓഫ്‌ലൈൻ",
  "wallet.mesh_offline_body":
    "മെഷ് സേവനം പ്രവർത്തിക്കുന്നില്ല, അതിനാൽ ടോക്കൺ ഏൽപ്പിക്കാൻ ഒന്നുമില്ല. ഇത് “പ്രവർത്തനം” വിഭാഗത്തിൽ മാറ്റിവച്ചിരിക്കും.",
  "wallet.xfer.route_mesh": "മെഷ് വഴി നേരിട്ട് അവരുടെ ഉപകരണത്തിലേക്ക് ഏൽപ്പിച്ചു.",
  "wallet.xfer.route_nostr":
    "അവർ ബ്ലൂടൂത്ത് പരിധിക്ക് പുറത്തായിരുന്നു, അതിനാൽ പകരം ഇന്റർനെറ്റ് വഴി പോയി.",
  "wallet.xfer.route_courier":
    "ഇപ്പോൾ അവരിലേക്ക് വഴിയില്ല. മറ്റ് ഉപകരണങ്ങൾ ഇത് കൊണ്ടുപോകുകയും അവയിലൊന്ന് അവരിലെത്തുമ്പോൾ എത്തിക്കുകയും ചെയ്യും.",
  "wallet.xfer.route_queued":
    "അവരിലേക്ക് ഇതുവരെ എത്താനാകില്ല. ഇത് ക്യൂവിലാണ്, അവരിലെത്താനാകുമ്പോൾ ഉടൻ അയയ്ക്കും.",
  "wallet.xfer.route_too_large_airhop":
    "ഇന്റർനെറ്റ് വഴിയോ കൊറിയർ വഴിയോ പോകാൻ വളരെ വലുതാണ്. അവർ പരിധിയിൽ തിരിച്ചെത്തുമ്പോൾ ബ്ലൂടൂത്ത് വഴി അയയ്ക്കും, അല്ലെങ്കിൽ ഇപ്പോൾ പണമടയ്ക്കാൻ “പ്രവർത്തനം” വിഭാഗത്തിൽ നിന്ന് ടോക്കൺ പങ്കിടുക.",
  "wallet.xfer.route_too_large":
    "അവരിലേക്കുള്ള ഒരു വഴിക്കും വളരെ വലുതാണ്: ഈ വലുപ്പമുള്ള ടോക്കൺ ബ്ലൂടൂത്ത് വഴി ഒരു Airhop ഫോണിൽ മാത്രമേ എത്തൂ. അവർക്ക് പണമടയ്ക്കാൻ “പ്രവർത്തനം” വിഭാഗത്തിൽ നിന്ന് ഇത് പങ്കിടുക.",
  "wallet.xfer.mesh_offline_body":
    "മെഷ് സേവനം പ്രവർത്തിക്കുന്നില്ല, അതിനാൽ ടോക്കൺ ഏൽപ്പിക്കാൻ വഴിയില്ല. ഒന്നും കുറച്ചിട്ടില്ല.",
  "wallet.xfer.could_not_send": "അയയ്ക്കാനായില്ല",
  "wallet.xfer.inexact_body":
    "നിങ്ങളുടെ നാണയങ്ങൾ കൊണ്ട് ഓഫ്‌ലൈനായി കൃത്യം {amount} {unit} ഉണ്ടാക്കാനാകില്ല. നിർമ്മിക്കാവുന്ന ഏറ്റവും ചെറിയ ടോക്കൺ {spend} {unit} ആണ്, അധികമുള്ള {extra} {unit} തിരികെ നേടാൻ വഴിയില്ലാതെ അവർക്ക് പോകും.",
  "wallet.xfer.send_amount": "{amount} അയയ്ക്കുക",
  "wallet.xfer.mesh_offline": "മെഷ് ഓഫ്‌ലൈൻ",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്ത് Nostr നെറ്റ്‌വർക്കിൽ പ്രസിദ്ധീകരിച്ചു. അവർ ഓൺലൈനിലായാലും അല്ലെങ്കിലും ഇത് അവരുടേതാണ്.",
  "wallet.pay.rail_nutzap_dm":
    "അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്തു. റിലേ ഇത് സ്വീകരിച്ചില്ല, അതിനാൽ പകരം ഒരു സന്ദേശമായി അവർക്ക് പോയി.",
  "wallet.pay.rail_nutzap_undelivered":
    "അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്തു, പക്ഷേ ഇതുവരെ ഒന്നിനും ഇത് എത്തിക്കാനായില്ല. ഇത് ക്യൂവിലാണ്, ടോക്കൺ “പ്രവർത്തനം” വിഭാഗത്തിലുണ്ട്.",
  "wallet.pay.final":
    "ലോക്ക് ചെയ്ത പേയ്‌മെന്റുകൾ തിരികെ എടുക്കാനാകില്ല: ഇപ്പോൾ അവരുടെ കീയ്ക്ക് മാത്രമേ ഈ നാണയങ്ങൾ ചെലവാക്കാനാകൂ.",
  "wallet.pay.reclaimable":
    "അത് എത്തിയെന്ന് നിങ്ങൾ സ്ഥിരീകരിക്കുന്നതുവരെ “പ്രവർത്തനം” വിഭാഗത്തിൽ നിന്ന് ഇത് തിരികെ എടുക്കാം.",
  "wallet.pay.why_no_relay": "റിലേ കണക്ഷൻ ഇല്ലാതിരുന്നതിനാൽ ഈ രീതിയിൽ അയച്ചു.",
  "wallet.pay.why_no_shared_mint":
    "അവർ സ്വീകരിക്കുന്ന ഒരു നാണയശാലയിലും നിങ്ങൾക്ക് മതിയായ തുക ഇല്ലാത്തതിനാൽ ഈ രീതിയിൽ അയച്ചു.",
  "wallet.pay.why_no_nutzap_info":
    "സ്വീകർത്താവ് nutzap വിവരം (NIP-61 kind 10019) പ്രസിദ്ധീകരിച്ചിട്ടില്ലാത്തതിനാൽ ഈ രീതിയിൽ അയച്ചു.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{name} എന്നയാൾക്ക് {amount} {unit}",
  "wallet.pay.thread_receipt":
    "നിങ്ങൾ {amount} {unit} അയച്ചു, അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്തു.",
  "wallet.pay.title": "ecash അയയ്ക്കുക",
  "wallet.pay.to": "സ്വീകർത്താവ്: {name}",
  "wallet.pay.amount": "തുക (sats)",
  "wallet.pay.memo": "കുറിപ്പ് (ഓപ്ഷണൽ, പൊതു)",
  "wallet.pay.send": "അയയ്ക്കുക",
  "wallet.pay.sending": "അയയ്ക്കുന്നു…",
  "wallet.pay.action": "ecash അയയ്ക്കുക",
  "wallet.pay.confirm_title": "{name} എന്നയാൾക്ക് {amount} {unit} അയയ്ക്കണോ?",
  "wallet.pay.confirm_final":
    "ഇത് അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്തതാണ്. അയച്ചുകഴിഞ്ഞാൽ, തിരികെ എടുക്കാനാകില്ല.",
  "wallet.pay.confirm_reclaimable":
    "അവർ ക്ലെയിം ചെയ്യുന്നതുവരെ “പ്രവർത്തനം” വിഭാഗത്തിൽ നിന്ന് ഇത് തിരികെ എടുക്കാം.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "ക്യാമറ ആക്സസ്",
  "wallet.scan.camera_purpose": "ഒരു ecash QR കോഡ് സ്കാൻ ചെയ്യാൻ",
  "wallet.scan.photo_label": "ഫോട്ടോ ആക്സസ്",
  "wallet.scan.photo_purpose": "ചിത്രത്തിൽ നിന്ന് ecash QR വായിക്കാൻ",
  "wallet.scan.no_token": "ആ ചിത്രത്തിൽ ecash ടോക്കൺ കണ്ടെത്തിയില്ല.",
  "wallet.scan.no_invoice": "ആ ചിത്രത്തിൽ Lightning ഇൻവോയ്സ് കണ്ടെത്തിയില്ല.",
  "wallet.scan.unreadable": "ആ ചിത്രം വായിക്കാനായില്ല.",
  "wallet.scan.camera_failed":
    "ക്യാമറ ആരംഭിക്കാനായില്ല. മറ്റ് ക്യാമറ ആപ്പുകൾ അടച്ച് വീണ്ടും ശ്രമിക്കുക.",
  "wallet.scan.close": "സ്കാനർ അടയ്ക്കുക",
  "wallet.scan.on_device":
    "ഇത് ഈ ഉപകരണത്തിൽ തന്നെ വായിക്കുന്നു; ഒന്നും എവിടേക്കും അയയ്ക്കുന്നില്ല.",
  "wallet.scan.aim_token": "ഒരു ecash QR കോഡിന് നേരെ പിടിക്കുക.",
  "wallet.scan.aim_invoice": "ഒരു Lightning ഇൻവോയ്സ് QR കോഡിന് നേരെ പിടിക്കുക.",
  "wallet.scan.title_token": "ecash സ്കാൻ ചെയ്യുക",
  "wallet.scan.title_invoice": "ഇൻവോയ്സ് സ്കാൻ ചെയ്യുക",
  "wallet.scan.title_any": "QR കോഡ് സ്കാൻ ചെയ്യുക",
  "wallet.scan.aim_any": "ടോക്കൺ, ഇൻവോയ്സ് അല്ലെങ്കിൽ npub QR കോഡിന് നേരെ പിടിക്കുക.",
  "wallet.scan.no_any": "ആ ചിത്രത്തിൽ ടോക്കൺ, ഇൻവോയ്സ് അല്ലെങ്കിൽ npub കണ്ടെത്തിയില്ല.",
  "wallet.scan.not_usable": "ആ QR കോഡ് Airhop ആപ്പിന് ഇവിടെ ഉപയോഗിക്കാനാകില്ല.",
  "wallet.scan.use_camera_a11y": "ക്യാമറ ഉപയോഗിച്ച് സ്കാൻ ചെയ്യുക",
  "wallet.scan.use_camera": "ക്യാമറ ഉപയോഗിക്കുക",
  "wallet.scan.pick_image_a11y": "സംരക്ഷിച്ച ചിത്രത്തിൽ നിന്ന് QR കോഡ് വായിക്കുക",
  "wallet.scan.pick_image": "ഫോട്ടോകളിൽ നിന്ന് എടുക്കുക",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "എന്താണ് Cashu?",
  "wallet.explain.intro":
    "Cashu എന്നത് ബിറ്റ്കോയിനുള്ള ecash ആണ്. ടോക്കൺ എന്നത് കൈവശമുള്ളയാൾക്ക് പണമൂല്യമുള്ള ഒരു ടെക്സ്റ്റാണ്, നാണയശാല അന്ധമായി ഒപ്പിട്ടത്, അതിനാൽ ആര് എന്ത് ചെലവാക്കിയെന്ന് നാണയശാലയ്ക്ക് അറിയാനാകില്ല. അക്കൗണ്ടുകളില്ല, ലോഗിനുകളില്ല. Airhop ഒരിക്കലും നിങ്ങളുടെ പണം കൈവശം വയ്ക്കുന്നില്ല: നിങ്ങളുടെ നാണയങ്ങൾ ഈ ഫോണിലാണ്, നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന നാണയശാലകളാണ് അവ പുറത്തിറക്കുന്നത്.",
  "wallet.explain.send": "അയയ്ക്കുക",
  "wallet.explain.send_desc":
    "ഒരു തുകയെ, ബ്ലൂടൂത്ത് വഴി സമീപത്തുള്ള ഒരാൾക്ക് നൽകാവുന്നതോ ടെക്സ്റ്റായി പങ്കിടാവുന്നതോ ആയ ടോക്കണാക്കി മാറ്റുന്നു. ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും. അത് എത്തിയെന്ന് നിങ്ങൾ സ്ഥിരീകരിക്കുന്നതുവരെ നാണയങ്ങൾ മാറ്റിവച്ചിരിക്കും.",
  "wallet.explain.receive": "സ്വീകരിക്കുക",
  "wallet.explain.receive_desc":
    "ചേർക്കാൻ ഒരു ടോക്കൺ ഒട്ടിക്കുക. ഓൺലൈനിൽ ഇത് ഉടൻ നാണയശാലയിൽ മാറ്റിയെടുക്കും, അത് ഇതിനെ തെളിയിക്കാവുന്ന വിധം നിങ്ങളുടേതാക്കും. ഓഫ്‌ലൈനിൽ ഇത് സ്ഥിരീകരിക്കാതെ സൂക്ഷിക്കുകയും നിങ്ങൾ വീണ്ടും ഓൺലൈനാകുമ്പോൾ നാണയശാലയിൽ സ്വയമേവ സ്ഥിരീകരിക്കുകയും ചെയ്യും.",
  "wallet.explain.zap": "zap",
  "wallet.explain.zap_desc":
    "ഒരു Nostr ഐഡന്റിറ്റിക്ക് പണമടയ്ക്കുന്നു. അവർ NIP-61 nutzap വിവരം പ്രസിദ്ധീകരിക്കുന്നുണ്ടെങ്കിൽ, ecash അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്യും, അതിനാൽ അവർക്ക് മാത്രമേ ചെലവാക്കാനാകൂ. അല്ലെങ്കിൽ എൻക്രിപ്റ്റ് ചെയ്ത നേരിട്ടുള്ള സന്ദേശത്തിലേക്ക് മാറും. ഇന്റർനെറ്റ് വേണം.",
  "wallet.explain.add_mint": "നാണയശാല ചേർക്കുക",
  "wallet.explain.add_mint_desc":
    "നിങ്ങളുടെ ecash പുറത്തിറക്കുകയും റിഡീം ചെയ്യുകയും ചെയ്യുന്ന നാണയശാല സംരക്ഷിക്കുകയും, അതിൽ നിന്നുള്ള ടോക്കണുകൾ ഓഫ്‌ലൈനായി പരിശോധിച്ചുറപ്പിക്കാൻ അതിന്റെ പബ്ലിക് കീകൾ കാഷെ ചെയ്യുകയും ചെയ്യുന്നു. അവിടെ സൂക്ഷിക്കുന്ന ബാലൻസ് ഏൽപ്പിക്കാൻ വിശ്വാസമുള്ള നാണയശാല തിരഞ്ഞെടുക്കുക.",
  "wallet.explain.phrase": "വീണ്ടെടുക്കൽ വാക്യം",
  "wallet.explain.phrase_desc":
    "തുടക്കത്തിൽ വാലറ്റ് സൃഷ്ടിക്കുന്ന 12 വാക്കുകളിൽ നിന്നാണ് നിങ്ങളുടെ നാണയങ്ങൾ രൂപപ്പെടുന്നത്, അതിനാൽ ഏതൊക്കെ നാണയങ്ങളിൽ ഒപ്പിട്ടുവെന്ന് നിങ്ങളുടെ നാണയശാലകളോട് ചോദിച്ച് പുതിയ ഫോണിന് ബാലൻസ് പുനർനിർമ്മിക്കാം. നിങ്ങൾ അവ കണ്ട് എഴുതിവയ്ക്കുന്നതുവരെ, അവ ഈ ഫോണിൽ മാത്രമേയുള്ളൂ.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "വാലറ്റ് ലോക്ക് ചെയ്തു",
  "wallet.err.mint_unreachable": "നാണയശാലയിൽ എത്താനാകുന്നില്ല",
  "wallet.err.tor_blocked": "Tor ഓണായിരിക്കുമ്പോൾ തടഞ്ഞു",
  "wallet.err.insufficient": "മതിയായ ബാലൻസില്ല",
  "wallet.err.exact_amount": "ആ കൃത്യമായ തുക അയയ്ക്കാനാകില്ല",
  "wallet.err.no_mint": "നാണയശാലയില്ല",
  "wallet.err.mint_unsupported": "നാണയശാലയ്ക്ക് അത് ചെയ്യാനാകില്ല",
  "wallet.err.mint_refused": "നാണയശാല നിരസിച്ചു",
  "wallet.err.unreadable": "വായിക്കാനാകാത്ത ടോക്കൺ",
  "wallet.err.rejected": "ടോക്കൺ നിരസിച്ചു",
  "wallet.err.already_spent": "ഇതിനകം ചെലവാക്കി",
  "wallet.err.change_pending": "പണമടച്ചു, ബാക്കി കാത്തിരിക്കുന്നു",
  "wallet.svc.mint_unreachable": "നാണയശാലയിൽ എത്താനായില്ല.",
  "wallet.svc.mint_http_error": "നാണയശാല ഒരു പിശക് നൽകി (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS ഉപകരണങ്ങളിൽ നാണയശാല അഭ്യർത്ഥനകൾ Tor വഴി പോകില്ല.",
  "wallet.svc.tor_ios_body":
    "iOS ഉപകരണങ്ങളിൽ Nostr ട്രാഫിക് മാത്രമേ Tor വഴി പോകൂ, അതിനാൽ ഈ അഭ്യർത്ഥന സാധാരണ ഇന്റർനെറ്റ് വഴി നാണയശാലയിൽ എത്തുകയും നിങ്ങളുടെ IP വിലാസത്തെ ഈ ecash ഇടപാടുമായി ബന്ധിപ്പിക്കുകയും ചെയ്യും. {setting} എന്ന ഓപ്ഷൻ ക്രമീകരണത്തിൽ ഓണാക്കുക, അല്ലെങ്കിൽ ആദ്യം Tor ഓഫാക്കുക. മെഷ് വഴി ecash അയയ്ക്കലും സ്വീകരിക്കലും ഇപ്പോഴും പ്രവർത്തിക്കും.",
  "wallet.svc.internet_off": "ഇന്റർനെറ്റ് ഓഫാണ്, അതിനാൽ നാണയശാലയിൽ എത്താനാകില്ല.",
  "wallet.svc.internet_off_body":
    "{setting} എന്ന ഓപ്ഷൻ ക്രമീകരണത്തിൽ ഓണാക്കുക. സമീപത്ത് ecash അയയ്ക്കലും സ്വീകരിക്കലും ഇപ്പോഴും പ്രവർത്തിക്കും.",
  "wallet.svc.keys_uncached": "ഈ നാണയശാലയുടെ കീകൾ ഈ ഉപകരണത്തിൽ കാഷെ ചെയ്തിട്ടില്ല.",
  "wallet.svc.keys_uncached_body":
    "അവ ലഭ്യമാക്കാൻ ഓൺലൈനിലായിരിക്കുമ്പോൾ ഒരിക്കൽ വാലറ്റ് തുറക്കുക.",
  "wallet.svc.phrase_invalid": "ആ വീണ്ടെടുക്കൽ വാക്യം സാധുവല്ല.",
  "wallet.svc.phrase_invalid_body":
    "തെറ്റായി ടൈപ്പ് ചെയ്തതോ വിട്ടുപോയതോ ആയ വാക്ക് ഉണ്ടോയെന്ന് പരിശോധിക്കുക. വാക്യത്തിൽ ഒരു ബിൽറ്റ്-ഇൻ ചെക്ക്‌സം ഉണ്ട്, അതിനാൽ ഒരൊറ്റ തെറ്റായ വാക്ക് മുഴുവൻ വാക്യത്തെയും അസാധുവാക്കും.",
  "wallet.svc.phrase_unreadable":
    "നിങ്ങളുടെ വീണ്ടെടുക്കൽ വാക്യം ഈ ഫോണിൽ വായിക്കാനായില്ല.",
  "wallet.svc.phrase_unreadable_body":
    "ഒന്നും മാറ്റിയില്ല, പുതിയ വാക്യം സൃഷ്ടിച്ചതുമില്ല. ഫോൺ അൺലോക്ക് ചെയ്തശേഷം വീണ്ടും ശ്രമിക്കുക. അതുവരെ നിങ്ങളുടെ ecash പ്രവർത്തിക്കും.",
  "wallet.svc.need_mint": "ആദ്യം കുറഞ്ഞത് ഒരു നാണയശാലയെങ്കിലും ചേർക്കുക.",
  "wallet.svc.need_mint_body":
    "നിങ്ങൾക്കായി ഏതൊക്കെ നാണയങ്ങളിൽ ഒപ്പിട്ടുവെന്ന് ഒരു നാണയശാലയോട് ചോദിച്ചാണ് വീണ്ടെടുക്കൽ പ്രവർത്തിക്കുന്നത്, അതിനാൽ ഏത് നാണയശാലയോട് ചോദിക്കണമെന്ന് അതിന് അറിയണം.",
  "wallet.svc.restored": "വീണ്ടെടുക്കൽ വാക്യത്തിൽ നിന്ന് പുനഃസ്ഥാപിച്ചു",
  "wallet.svc.storage_locked": "വാലറ്റ് സ്റ്റോറേജ് ലോക്ക് ചെയ്തിരിക്കുന്നു.",
  "wallet.svc.storage_locked_body":
    "Airhop ആപ്പ് നിങ്ങളുടെ ecash ഒരു എൻക്രിപ്റ്റ് ചെയ്ത ഫയലിൽ സൂക്ഷിക്കുന്നു, അതിന്റെ കീ ഉപകരണത്തിന്റെ കീചെയിനിലാണ്. ഉപകരണം അൺലോക്ക് ചെയ്ത് ആപ്പ് വീണ്ടും തുറക്കുക.",
  "wallet.svc.bad_url": "അത് സാധുവായ URL അല്ല.",
  "wallet.svc.needs_https": "നാണയശാലയുടെ URL https:// എന്ന് തുടങ്ങണം.",
  "wallet.svc.refuse_http": "സാധാരണ http വഴി നാണയശാല ഉപയോഗിക്കാൻ വിസമ്മതിക്കുന്നു.",
  "wallet.svc.refuse_http_body":
    "നെറ്റ്‌വർക്ക് പാതയിലുള്ള ആർക്കും നിങ്ങളുടെ ecash വായിക്കാനോ മാറ്റം വരുത്താനോ കഴിയും. https:// നാണയശാല ഉപയോഗിക്കുക.",
  "wallet.svc.mint_not_saved": "നാണയശാല സംരക്ഷിക്കാനായില്ല.",
  "wallet.svc.unreadable_token": "അത് വായിക്കാനാകുന്ന Cashu ടോക്കൺ അല്ല.",
  "wallet.svc.unreadable_token_body":
    "ടോക്കണുകൾ cashuA അല്ലെങ്കിൽ cashuB എന്ന് തുടങ്ങുന്നു. പകർത്തിയപ്പോൾ ഒന്നും മുറിഞ്ഞുപോയില്ലെന്ന് പരിശോധിക്കുക.",
  "wallet.svc.keyset_unknown":
    "ഈ ടോക്കൺ അതിന്റെ നാണയശാലയിൽ നിന്നുള്ള പുതിയ കീകൾ ഉപയോഗിക്കുന്നു.",
  "wallet.svc.keyset_unknown_body":
    "അവ ലഭ്യമാക്കാൻ ഇപ്പോൾ നാണയശാലയിൽ എത്താനാകുന്നില്ല. ഒന്നും നഷ്ടപ്പെട്ടിട്ടില്ല: നിങ്ങൾ ഓൺലൈനാകുമ്പോൾ ഇത് വീണ്ടും സ്വീകരിക്കുക.",
  "wallet.svc.keyset_rotated": "നാണയശാല ഇപ്പോൾ അതിന്റെ കീകൾ മാറ്റി.",
  "wallet.svc.keyset_rotated_body":
    "എന്തെങ്കിലും നീങ്ങുന്നതിന് മുമ്പ് അത് അഭ്യർത്ഥന നിരസിച്ചു, അതിനാൽ നിങ്ങളുടെ ബാലൻസിൽ മാറ്റമില്ല. ഒരു മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
  "wallet.svc.wrong_mint": "ഈ ടോക്കണിൽ പേരുള്ള നാണയശാലയല്ല ഇതിൽ ഒപ്പിട്ടത്.",
  "wallet.svc.wrong_mint_body":
    "കുറഞ്ഞത് ഒരു നാണയത്തിന്റെ ഒപ്പെങ്കിലും നാണയശാലയുടെ കീകളുമായി പൊരുത്തപ്പെടുന്നില്ല. ഒന്നും ചേർത്തില്ല.",
  "wallet.svc.unit_mismatch": "ഈ ടോക്കണിലെ നാണയങ്ങൾ അതിൽ പറയുന്ന കറൻസിയിലല്ല.",
  "wallet.svc.unit_mismatch_body":
    "ഇതിന് {label} എന്ന് ലേബൽ ചെയ്തിരിക്കുന്നു, പക്ഷേ ഇതിലെ ചില നാണയങ്ങൾ {actual} എന്ന കറൻസിയിലാണ് പുറത്തിറക്കിയത്. അയച്ചയാളോട് പുതിയ ടോക്കൺ ചോദിക്കുക. ഒന്നും ചേർത്തില്ല.",
  "wallet.svc.locked_other": "ഈ നാണയങ്ങൾ മറ്റൊരാളുടെ വാലറ്റിലേക്ക് ലോക്ക് ചെയ്തതാണ്.",
  "wallet.svc.locked_other_body":
    "അവ ലോക്ക് ചെയ്ത വ്യക്തിക്ക് മാത്രമേ ക്ലെയിം ചെയ്യാനാകൂ. ഒന്നും ചേർത്തില്ല.",
  "wallet.svc.coins_refused":
    "നാണയശാല ഈ നാണയങ്ങൾ നിരസിച്ചു, അതിനാൽ അവ ഇനി കണക്കാക്കില്ല. തിരികെ അയയ്ക്കണമെങ്കിൽ ടോക്കൺ ഇവിടെ സൂക്ഷിച്ചിട്ടുണ്ട്.",
  "wallet.svc.coins_unredeemable":
    "ഈ നാണയങ്ങൾ ഈ നാണയശാലയിൽ റിഡീം ചെയ്യാനാകില്ല, അതിനാൽ അവ ഇനി കണക്കാക്കില്ല. തിരികെ അയയ്ക്കണമെങ്കിൽ ടോക്കൺ ഇവിടെ സൂക്ഷിച്ചിട്ടുണ്ട്.",
  "wallet.svc.reclaim_refused":
    "ഈ അയയ്ക്കലിലെ നാണയങ്ങൾ തിരികെ എടുക്കാൻ നാണയശാല തയ്യാറായില്ല, അതിനാൽ അവ ഇനി കണക്കാക്കില്ല. പകർത്താനായി അവയുടെ ടോക്കൺ ഇവിടെ സൂക്ഷിച്ചിട്ടുണ്ട്.",
  "wallet.svc.locked_ours_offline":
    "ഈ പേയ്‌മെന്റ് നിങ്ങളുടെ വാലറ്റിലേക്ക് ലോക്ക് ചെയ്തതാണ്.",
  "wallet.svc.locked_ours_offline_body":
    "ഓൺലൈനാകുമ്പോൾ ഇത് ക്ലെയിം ചെയ്യുക. അതുവരെ മറ്റാർക്കും ഇത് എടുക്കാനാകില്ല.",
  "wallet.svc.offline_cap":
    "ഓഫ്‌ലൈനിൽ, സ്ഥിരീകരിക്കാത്ത ecash ഓരോ നാണയശാലയിലും {limit} വരെ മാത്രം.",
  "wallet.svc.offline_unchecked": "ഈ ecash ഓഫ്‌ലൈനായി പരിശോധിക്കാനാകില്ല.",
  "wallet.svc.claim_online_body":
    "ഓൺലൈനാകുമ്പോൾ, നാണയശാലയ്ക്ക് സ്ഥിരീകരിക്കാനാകുന്ന സമയത്ത്, ഇത് ക്ലെയിം ചെയ്യുക.",
  "wallet.svc.already_spent": "ഈ ecash ഇതിനകം ചെലവാക്കിയതാണ്.",
  "wallet.svc.already_spent_body":
    "ഈ ടോക്കൺ അയച്ചയാൾ ആദ്യം അത് റിഡീം ചെയ്തു, അല്ലെങ്കിൽ അതേ ടോക്കൺ മറ്റൊരാൾക്ക് അയച്ചു.",
  "wallet.svc.amount_positive": "പൂജ്യത്തേക്കാൾ വലിയ തുക നൽകുക.",
  "wallet.svc.coins_raced": "ആ നാണയങ്ങൾ ഇപ്പോൾ മറ്റൊരു പേയ്‌മെന്റിന് ഉപയോഗിച്ചു.",
  "wallet.svc.coins_raced_body":
    "ഒന്നും കുറച്ചിട്ടില്ല. വീണ്ടും ശ്രമിക്കുക, വാലറ്റ് മറ്റൊരു കൂട്ടം നാണയങ്ങൾ തിരഞ്ഞെടുക്കും.",
  "wallet.svc.no_ecash": "ഇതുവരെ ecash ഇല്ല.",
  "wallet.svc.no_ecash_body":
    "ഒരു നാണയശാല ചേർത്ത് Lightning വഴി പണം ചേർക്കുക, അല്ലെങ്കിൽ ആരിൽ നിന്നെങ്കിലും ഒരു ടോക്കൺ സ്വീകരിക്കുക.",
  "wallet.svc.split_across_mints":
    "നിങ്ങളുടെ ബാലൻസ് പല നാണയശാലകളിലായി വിഭജിച്ചിരിക്കുന്നു.",
  "wallet.svc.mint_says_spent": "ഈ ecash ഇതിനകം ചെലവാക്കിയതായി നാണയശാല അറിയിച്ചു.",
  "wallet.svc.issue_against_invoice":
    "Lightning ഇൻവോയ്സിന് പകരമായി ecash പുറത്തിറക്കാൻ",
  "wallet.svc.pay_invoice": "Lightning ഇൻവോയ്സിന് പണമടയ്ക്കാൻ",
  "wallet.svc.unknown_deposit": "അജ്ഞാതമായ പണം ചേർക്കൽ.",
  "wallet.svc.invoice_expired_before": "പണമടയ്ക്കുന്നതിന് മുമ്പ് ഇൻവോയ്സ് കാലഹരണപ്പെട്ടു.",
  "wallet.svc.invoice_expired": "ആ ഇൻവോയ്സ് കാലഹരണപ്പെട്ടു.",
  "wallet.svc.invoice_unpaid": "ഇൻവോയ്സിന് ഇതുവരെ പണമടച്ചിട്ടില്ല.",
  "wallet.svc.payment_unknown_after":
    "{reason} പേയ്‌മെന്റ് നില അജ്ഞാതം; അടുത്ത പുതുക്കലിൽ വീണ്ടും പരിശോധിക്കും.",
  "wallet.svc.melt_change_pending": "നിങ്ങളുടെ ഇൻവോയ്സിന് പണമടച്ചു.",
  "wallet.svc.melt_change_pending_body":
    "ഉപയോഗിക്കാത്ത റൂട്ടിംഗ് ഫീസ് നാണയശാല ഇതുവരെ തിരികെ നൽകിയിട്ടില്ല. അടുത്ത പുതുക്കലിൽ ഇത് സ്വയമേവ ക്ലെയിം ചെയ്യും, അതുവരെ ഒന്നും നഷ്ടപ്പെടില്ല.",
  "wallet.svc.mint_did_not_pay":
    "നാണയശാല ഈ ഇൻവോയ്സിന് പണമടച്ചില്ല. നിങ്ങളുടെ ബാലൻസിൽ മാറ്റമില്ല.",
  "wallet.svc.not_an_invoice": "അത് ഒരു Lightning ഇൻവോയ്സ് അല്ല.",
  "wallet.svc.not_an_invoice_body": "lnbc എന്ന് തുടങ്ങുന്ന ഒരു bolt11 ഇൻവോയ്സ് ഒട്ടിക്കുക.",
  "wallet.svc.insufficient_for_invoice": "ഈ ഇൻവോയ്സിന് മതിയായ ബാലൻസില്ല.",
  "wallet.svc.coins_raced_invoice_body":
    "ഒന്നും കുറച്ചിട്ടില്ല, ഇൻവോയ്സിന് പണമടച്ചിട്ടുമില്ല. വീണ്ടും ശ്രമിക്കുക.",
  "wallet.svc.same_mint": "മറ്റൊരു ലക്ഷ്യസ്ഥാന നാണയശാല തിരഞ്ഞെടുക്കുക.",
  "wallet.svc.same_mint_body":
    "ഉറവിടവും ലക്ഷ്യസ്ഥാനവും ഒരേ നാണയശാലയാണ്, അതിനാൽ മാറ്റാൻ ഒന്നുമില്ല.",
  "wallet.svc.quote_failed_retried": "നിരക്ക് ലഭിച്ചില്ല, ഏകീകരണം വീണ്ടും ശ്രമിച്ചു",
  "wallet.svc.amount_unfit_retried": "തുക ഒതുങ്ങിയില്ല, ഏകീകരണം വീണ്ടും ശ്രമിച്ചു",
  "wallet.svc.cannot_size": "ഈ ട്രാൻസ്ഫറിന്റെ തുക നിർണ്ണയിക്കാനായില്ല.",
  "wallet.svc.insufficient_at_mint": "{mint} എന്ന നാണയശാലയിൽ മതിയായ ബാലൻസില്ല.",
  "wallet.svc.inexact_title":
    "നിങ്ങളുടെ നാണയങ്ങൾ കൊണ്ട് ഓഫ്‌ലൈനായി കൃത്യം {amount} {unit} ഉണ്ടാക്കാനാകില്ല.",
  "wallet.svc.inexact_detail":
    "നിങ്ങൾക്ക് അയയ്ക്കാവുന്ന ഏറ്റവും ചെറിയ ടോക്കൺ {spend} {unit} ആണ്. ഓഫ്‌ലൈനിൽ ബാക്കി ലഭിക്കില്ല, അതിനാൽ അധികമുള്ള {extra} {unit} സ്വീകർത്താവിന് പോകും.",
  "wallet.svc.spend_changed":
    "ഈ അയയ്ക്കലിന് ഇപ്പോൾ {spend} {unit} വേണ്ടിവരും, നിങ്ങൾ സമ്മതിച്ചതിലും കൂടുതൽ.",
  "wallet.svc.spend_changed_body":
    "നിങ്ങൾ തീരുമാനിക്കുന്നതിനിടയിൽ നിങ്ങളുടെ നാണയങ്ങൾ മാറി. ഒന്നും അയച്ചില്ല. പുതിയ തുക കാണാൻ വീണ്ടും ശ്രമിക്കുക.",
  "wallet.svc.no_single_mint":
    "ഒരൊറ്റ നാണയശാലയിലും {amount} {unit} ഇല്ല. വ്യത്യസ്ത നാണയശാലകളിൽ നിന്നുള്ള ecash ഒരു ടോക്കണിൽ സംയോജിപ്പിക്കാനാകില്ല: ആദ്യം ഒരു നാണയശാലയിൽ ഏകീകരിക്കുക, അല്ലെങ്കിൽ വെവ്വേറെ തുകകളായി അയയ്ക്കുക.",
  "wallet.svc.have_tried_send":
    "നിങ്ങൾക്ക് {total} {unit} ഉണ്ട്, {amount} അയയ്ക്കാൻ ശ്രമിച്ചു.",
  "wallet.svc.invoice_needs":
    "റൂട്ടിംഗ് കരുതൽ ഉൾപ്പെടെ ഈ ഇൻവോയ്സിന് {total} {unit} വേണം, നിങ്ങൾക്ക് {balance} ഉണ്ട്.",
  "wallet.svc.nothing_to_move": "{mint} എന്ന നാണയശാലയിൽ മാറ്റാൻ {unit} ഇല്ല.",
  "wallet.svc.consolidate_memo": "{mint} എന്ന നാണയശാലയിൽ നിന്ന് ഏകീകരണം",
  "wallet.svc.cannot_size_detail":
    "Lightning റൂട്ടിംഗ് ഫീസിന് ശേഷം, {from} എന്ന നാണയശാലയ്ക്ക് {to} എന്ന നാണയശാലയിലേക്ക് ഉപയോഗപ്രദമായ തുക മാറ്റാനാകില്ല. പകരം ഒരു നിശ്ചിത ചെറിയ തുക മാറ്റാൻ ശ്രമിക്കുക.",
  "wallet.svc.mint_cannot": "{mint} എന്ന നാണയശാലയ്ക്ക് {action} കഴിയില്ല.",
  "wallet.svc.no_nut": "നാണയശാല NUT-{nut} പിന്തുണ അറിയിക്കുന്നില്ല.",
  "wallet.svc.unknown_mint":
    "നിങ്ങൾ ഉപയോഗിക്കാത്ത ഒരു നാണയശാലയുടെ പേരാണ് ആ പേയ്‌മെന്റിലുള്ളത്.",
  "wallet.svc.unknown_mint_body":
    "വിശ്വസിക്കുന്നുണ്ടെങ്കിൽ ആദ്യം നാണയശാല സ്വയം ചേർക്കുക; നിങ്ങൾ തിരഞ്ഞെടുക്കാത്ത നാണയശാലയിൽ നിന്ന് ഒന്നും റിഡീം ചെയ്യില്ല.",
  "wallet.svc.locked_undelivered":
    "അവരുടെ കീയിലേക്ക് ലോക്ക് ചെയ്തു, പക്ഷേ ഇതുവരെ എത്തിച്ചിട്ടില്ല. പൂർത്തിയാക്കാൻ ഈ ഇടപാടിൽ നിന്ന് ടോക്കൺ പങ്കിടുക.",
  "wallet.svc.swap_lost":
    "നാണയശാല ഈ സ്വാപ്പ് ഒരിക്കലും പൂർത്തിയാക്കിയില്ല, അതിനാൽ ഇതിന്റെ പേരിൽ ഒന്നും പുറത്തിറക്കിയില്ല.",
  "wallet.svc.mint_lost":
    "നാണയശാല ഈ പണം ചേർക്കലിനുള്ള നാണയങ്ങൾ പുറത്തിറക്കി, പക്ഷേ അവ പുനർനിർമ്മിക്കാനായില്ല. നിങ്ങളുടെ വീണ്ടെടുക്കൽ വാക്യത്തിൽ നിന്ന് പുനഃസ്ഥാപിച്ചാൽ അവ വീണ്ടെടുക്കാം.",
  "wallet.svc.swap_unreadable":
    "ഈ പതിപ്പിന് വീണ്ടും പ്രവർത്തിപ്പിക്കാനാകാത്ത രൂപത്തിലാണ് ഈ സ്വാപ്പ് സംരക്ഷിച്ചത്.",
  "wallet.svc.lock_in_doubt": "ഈ പേയ്‌മെന്റ് നടന്നിരിക്കാം, നടന്നില്ലെന്നും വരാം.",
  "wallet.svc.lock_in_doubt_body":
    "മറ്റൊന്നും അയച്ചില്ല. നാണയശാല ഫലം സ്ഥിരീകരിക്കുന്നതുവരെ നാണയങ്ങൾ തടഞ്ഞുവയ്ക്കും. പേയ്‌മെന്റ് നടന്നെങ്കിൽ, ലോക്ക് ചെയ്ത ടോക്കൺ നിങ്ങൾക്ക് ഏൽപ്പിക്കാനായി “പ്രവർത്തനം” വിഭാഗത്തിൽ ദൃശ്യമാകും. ഇല്ലെങ്കിൽ, നാണയങ്ങൾ തിരികെ വരും.",
  "wallet.svc.send_spent_by_swap":
    "ഈ ടോക്കൺ ക്ലെയിം ചെയ്യുന്നതിന് മുമ്പ് ഈ നാണയങ്ങൾ നിങ്ങളുടെ വാലറ്റിലേക്ക് തിരികെ മാറ്റിയെടുത്തു, അതിനാൽ ഇനി ഇത് ക്ലെയിം ചെയ്യാനാകില്ല. തുക നിങ്ങളുടെ ബാലൻസിലുണ്ട്.",
  "wallet.svc.payment_in_doubt_body":
    "നാണയശാല ഫലം സ്ഥിരീകരിക്കുന്നതുവരെ നാണയങ്ങൾ തടഞ്ഞുവയ്ക്കും, അടുത്ത പുതുക്കലിൽ ഇത് വീണ്ടും പരിശോധിക്കും. അതുവരെ ഈ ഇൻവോയ്സിന് വീണ്ടും പണമടയ്ക്കരുത്.",
  "wallet.svc.mint_removed":
    "നിങ്ങൾ ഈ നാണയശാല നീക്കം ചെയ്തു, അതിനാൽ ഇത് ഇനി ട്രാക്ക് ചെയ്യുന്നില്ല.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR വഴി പരിശോധിച്ചുറപ്പിച്ചു",
  "contacts.qr.keys_unverified": "കീകൾ ലഭിച്ചു, പരിശോധിച്ചുറപ്പിച്ചിട്ടില്ല",
  "contacts.qr.not_verified": "ഇതുവരെ പരിശോധിച്ചുറപ്പിച്ചിട്ടില്ല",
  "contacts.qr.message": "സന്ദേശം",
  "contacts.qr.add": "കോൺടാക്റ്റ് ചേർക്കുക",
  "contacts.qr.scan_title": "QR കോഡ് സ്കാൻ ചെയ്യുക",
  "contacts.qr.aim": "ക്യാമറ അവരുടെ QR കോഡിന് നേരെ പിടിക്കുക",
  "contacts.qr.add_desc": "മെഷിൽ സമീപത്തില്ലാത്ത ഒരാളെ ബന്ധപ്പെടുക.",
  "contacts.qr.peer_id_hint":
    "ഒരു പിയർ ഐഡിയിൽ 16 പ്രതീകങ്ങളുണ്ട്. കോൺടാക്റ്റ് കോഡ് airhop: എന്ന് തുടങ്ങുന്നു.",
  "contacts.qr.or_scan": "അല്ലെങ്കിൽ അവരുടെ QR സ്കാൻ ചെയ്യുക",
  "contacts.qr.trust_note":
    "നിങ്ങളുടെ ക്യാമറ ഉപയോഗിച്ച് സ്കാൻ ചെയ്യുന്ന QR മാത്രമേ അവരുടെ കീ പരിശോധിച്ചുറപ്പിക്കൂ. ഒട്ടിച്ച കോഡിൽ അവരുടെ കീകളുണ്ട്, പക്ഷേ അത് അവരിൽ നിന്നാണ് വന്നതെന്നതിന് തെളിവില്ല.",
  "contacts.qr.peer_id": "പിയർ ഐഡി അല്ലെങ്കിൽ കോൺടാക്റ്റ് കോഡ്",
  "contacts.qr.peer_id_placeholder": "ഐഡി അല്ലെങ്കിൽ കോൺടാക്റ്റ് കോഡ് ഒട്ടിക്കുക",
  "contacts.qr.scan_camera_a11y": "ക്യാമറ ഉപയോഗിച്ച് QR കോഡ് സ്കാൻ ചെയ്യുക",
  "contacts.qr.scan_camera_desc": "നിങ്ങളുടെ ക്യാമറ ഉപയോഗിക്കുക",
  "contacts.qr.upload_a11y": "ഗാലറിയിൽ നിന്ന് QR ചിത്രം അപ്‌ലോഡ് ചെയ്യുക",
  "contacts.qr.upload": "ഗാലറിയിൽ നിന്ന് അപ്‌ലോഡ് ചെയ്യുക",
  "contacts.qr.upload_desc": "സംരക്ഷിച്ച QR ചിത്രം തിരഞ്ഞെടുക്കുക",
  "contacts.qr.scan_a11y": "QR കോഡ് സ്കാൻ ചെയ്ത് കോൺടാക്റ്റ് ചേർക്കുക",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16 പ്രതീകങ്ങളുള്ള പിയർ ഐഡി, ഒരു airhop://peer/… ലിങ്ക്, അല്ലെങ്കിൽ കോൺടാക്റ്റ് കോഡ് ഒട്ടിക്കുക.",
  "contacts.scan.camera_label": "ക്യാമറ ആക്സസ്",
  "contacts.scan.camera_purpose": "ഒരു കോൺടാക്റ്റിന്റെ QR കോഡ് സ്കാൻ ചെയ്യാൻ",
  "contacts.scan.camera_needed":
    "സ്കാൻ ചെയ്യാൻ ക്യാമറ ആക്സസ് ആവശ്യമാണ്. പിയർ ഐഡി ഉപയോഗിച്ച് ഇപ്പോഴും ചേർക്കാം.",
  "contacts.scan.camera_failed":
    "ക്യാമറ ആരംഭിക്കാനായില്ല. മറ്റ് ക്യാമറ ആപ്പുകൾ അടച്ച് വീണ്ടും ശ്രമിക്കുക.",
  "contacts.scan.photo_label": "ഫോട്ടോ ആക്സസ്",
  "contacts.scan.photo_purpose": "നിങ്ങൾ സംരക്ഷിച്ച QR കോഡ് സ്കാൻ ചെയ്യാൻ",
  "contacts.scan.photo_needed":
    "ചിത്രം തിരഞ്ഞെടുക്കാൻ ഫോട്ടോ ആക്സസ് ആവശ്യമാണ്. പിയർ ഐഡി ഉപയോഗിച്ച് ഇപ്പോഴും ചേർക്കാം.",
  "contacts.scan.no_qr": "ആ ചിത്രത്തിൽ Airhop QR കോഡ് കണ്ടെത്തിയില്ല.",
  "contacts.scan.unreadable": "ആ ചിത്രത്തിൽ നിന്ന് QR കോഡ് വായിക്കാനായില്ല.",
  "contacts.scan.bitchat_expired":
    "ആ bitchat കോഡ് കാലഹരണപ്പെട്ടു. അവരുടെ QR വീണ്ടും തുറക്കാൻ ആവശ്യപ്പെടുക.",
  "contacts.scan.tampered":
    "ഈ QR കോഡ് അസാധുവാണ്: അതിലെ കീകൾ ശരിയല്ല. ഇതിൽ കൃത്രിമം നടന്നിരിക്കാം.",
  "contacts.scan.key_conflict":
    "അവർക്കായി മറ്റൊരു കീ ഇതിനകം നിങ്ങളുടെ പക്കലുണ്ട്, അതിനാൽ ഒന്നും മാറിയില്ല. അത് മാറ്റിസ്ഥാപിക്കാൻ നേരിട്ട് കണ്ട് അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക.",
  "contacts.scan.already_added": "ഇതിനകം നിങ്ങളുടെ കോൺടാക്റ്റുകളിലുണ്ട്",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "ക്യാമറ ആക്സസിനായി കാത്തിരിക്കുന്നു…",
  "contacts.verify.camera_off": "ക്യാമറ ഓഫാണ്",
  "contacts.verify.open_settings": "ക്രമീകരണം തുറക്കുക",
  "contacts.verify.verified": "പരിശോധിച്ചുറപ്പിച്ചു",
  "contacts.verify.different": "മറ്റൊരു കോൺടാക്റ്റ്",
  "contacts.verify.scan_again": "വീണ്ടും സ്കാൻ ചെയ്യുക",
  "contacts.verify.failed": "പരിശോധിച്ചുറപ്പിക്കാനായില്ല",
  "contacts.verify.done": "പൂർത്തിയായി",
  "contacts.verify.title": "{name} എന്നയാളെ പരിശോധിച്ചുറപ്പിക്കുക",
  "contacts.verify.aim": "ക്യാമറ അവരുടെ QR കോഡിന് നേരെ പിടിക്കുക",
  "contacts.verify.camera_off_body":
    "QR വഴി പരിശോധിച്ചുറപ്പിക്കാൻ ക്രമീകരണത്തിൽ ക്യാമറ ആക്സസ് ഓണാക്കുക.",
  "contacts.verify.match_body":
    "{name} എന്നയാളുടെ കീ പൊരുത്തപ്പെടുന്നു. നിങ്ങൾക്ക് ഈ കോൺടാക്റ്റിനെ വിശ്വസിക്കാം.",
  "contacts.verify.different_body":
    "ഈ QR മറ്റൊരാളുടേതാണ്. സ്വന്തം കോഡ് കാണിക്കാൻ {name} എന്നയാളോട് ആവശ്യപ്പെടുക.",
  "contacts.verify.tampered_body":
    "ഈ QR കോഡിൽ കൃത്രിമം നടന്നതായി തോന്നുന്നു: അതിലെ കീകൾ ശരിയല്ല.",
  "contacts.verify.choose_title": "എങ്ങനെ പരിശോധിക്കണം?",
  "contacts.verify.choose_body":
    "ഈ ഫോണിലുള്ള കീകൾ യഥാർത്ഥത്തിൽ {name} എന്നയാളുടേതാണെന്ന് രണ്ട് രീതിയും ഉറപ്പാക്കുന്നു.",
  "contacts.verify.method_scan": "അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക",
  "contacts.verify.method_scan_sub": "അവർ നിങ്ങളോടൊപ്പം ഇവിടെയുണ്ട്",
  "contacts.verify.method_compare": "കോഡ് ഒത്തുനോക്കുക",
  "contacts.verify.method_compare_sub": "കോളിൽ പരസ്പരം വായിച്ചുകേൾപ്പിക്കുക",
  "contacts.verify.no_keys":
    "ഈ കോൺടാക്റ്റിന് ഇതുവരെ കീകളൊന്നുമില്ല. അവർക്ക് സന്ദേശം അയയ്ക്കുക, അല്ലെങ്കിൽ കാണുമ്പോൾ അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക.",
  "contacts.verify.compare_title": "ഇവ പരസ്പരം വായിച്ചുകേൾപ്പിക്കുക",
  "contacts.verify.compare_body":
    "{name} എന്നയാൾക്ക് അവരുടെ ഫോണിൽ പരിശോധിക്കാൻ നിങ്ങളുടെ കോഡ് വായിച്ചുകേൾപ്പിക്കുക. തുടർന്ന് അവർ വായിക്കുന്ന കോഡ് ഇവിടെയുള്ള അവരുടെ കോഡുമായി ഒത്തുനോക്കുക. ഓരോരുത്തരും സ്വന്തം ഫോണിൽ മറ്റേയാളെ പരിശോധിച്ചുറപ്പിച്ചതായി അടയാളപ്പെടുത്തുന്നു. bitchat ഇത്തരം വാക്കുകൾ കാണിക്കില്ല, അതിനാൽ പകരം അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക.",
  "contacts.verify.your_code": "നിങ്ങളുടെ കോഡ്",
  "contacts.verify.their_code": "അവരുടെ കോഡ്",
  "contacts.verify.codes_match": "അവരുടെ കോഡ് പൊരുത്തപ്പെടുന്നു",
  "contacts.verify.codes_differ": "അവരുടെ കോഡ് പൊരുത്തപ്പെടുന്നില്ല",
  "contacts.verify.codes_differ_body":
    "ഈ ഫോണിലുള്ള കീകൾ {name} എന്നയാളുടേതാകണമെന്നില്ല. ഈ ചാറ്റ് വിശ്വസിക്കുന്നതിന് മുമ്പ് നേരിട്ട് കണ്ട് അവരുടെ കോഡ് സ്കാൻ ചെയ്യുക.",
  "contacts.verify.compared_body":
    "{name} വായിച്ച കോഡ് പൊരുത്തപ്പെടുന്നു, അതിനാൽ ഈ ഫോണിൽ അവരെ പരിശോധിച്ചുറപ്പിച്ചു. അവർ അവരുടെ ഫോണിൽ നിങ്ങളെ പരിശോധിച്ചുറപ്പിച്ചതായി അടയാളപ്പെടുത്തും.",

  // ---- Settings: shared chrome ----
  "settings.back": "മടങ്ങുക",
  "settings.opens_externally": "{label}, ആപ്പിന് പുറത്ത് തുറക്കുന്നു",
  "settings.share_peer_id": "നിങ്ങളുടെ പിയർ ഐഡി പങ്കിടുക",
  "settings.share_id_short": "ഐഡി പങ്കിടുക",
  "settings.share_app": "Airhop ആപ്പ് പങ്കിടുക",
  "settings.share_app_short": "ആപ്പ് പങ്കിടുക",
  "settings.share_app_dialog": "Airhop നേടുക",
  "settings.share_app_unsupported": "ഈ ഇൻസ്റ്റാൾ പങ്കിടാനാകില്ല",
  "settings.share_app_unsupported_body":
    "Airhop ആപ്പിന്റെ ഈ പകർപ്പ് പല ഭാഗങ്ങളായാണ് ഇൻസ്റ്റാൾ ചെയ്തിരിക്കുന്നത്, അതിനാൽ ഒറ്റ ഫയലായി പങ്കിടാനാകില്ല. പകരം GitHub Releases പേജിൽ നിന്ന് ഒറ്റ ഫയൽ പതിപ്പ് ഡൗൺലോഡ് ചെയ്യുക.",
  "settings.peer_id_sheet.title": "നിങ്ങളുടെ പിയർ ഐഡി",
  "settings.peer_id_sheet.copy": "പിയർ ഐഡി പകർത്തുക",
  "settings.peer_id_sheet.note":
    "നിങ്ങൾ രണ്ടുപേരും ബ്ലൂടൂത്ത് പരിധിയിലുള്ളപ്പോൾ മാത്രമേ ഇത് പ്രവർത്തിക്കൂ. എവിടെനിന്നും ഒരാൾക്ക് നിങ്ങൾക്ക് സന്ദേശം അയയ്ക്കാൻ, പകരം നിങ്ങളുടെ QR കോഡ് പങ്കിടുക.",

  // ---- Settings: search ----
  "settings.search.placeholder": "ക്രമീകരണത്തിൽ തിരയുക…",
  "settings.search.a11y": "ക്രമീകരണത്തിൽ തിരയുക",
  "settings.search.close": "തിരയൽ അടയ്ക്കുക",
  "settings.search.clear": "തിരയൽ മായ്ക്കുക",
  "settings.search.hint": "ഏത് ഭാഗത്തായാലും, പേര് ഉപയോഗിച്ച് ഒരു ക്രമീകരണം കണ്ടെത്തുക.",
  "settings.search.no_results":
    "“{query}” എന്നതുമായി പൊരുത്തപ്പെടുന്ന ക്രമീകരണങ്ങളൊന്നുമില്ല",

  // ---- Settings: hub rows ----
  "settings.section.general": "പൊതുവായവ",
  "settings.section.general_desc":
    "ഓപ്ഷണൽ ഫീച്ചറുകൾ, അയയ്ക്കൽ പഴയപടിയാക്കൽ, മീഡിയ, റീസെറ്റ്",
  "settings.section.privacy": "സ്വകാര്യതയും സുരക്ഷയും",
  "settings.section.privacy_desc": "ആപ്പ് ലോക്ക്, അറിയിപ്പുകൾ, ബ്ലോക്ക് ചെയ്തവർ",
  "settings.section.network": "നെറ്റ്‌വർക്കും റിലേകളും",
  "settings.section.network_desc":
    "ഇന്റർനെറ്റ് ബദൽ, Nostr റിലേകൾ, bitchat അനുയോജ്യത",
  "settings.section.storage": "സ്റ്റോറേജും ഡാറ്റയും",
  "settings.section.storage_desc": "ഉപയോഗവും കാഷെയും",
  "settings.section.permissions": "അനുമതികൾ",
  "settings.section.permissions_desc": "ബ്ലൂടൂത്ത്, ലൊക്കേഷൻ, അറിയിപ്പുകൾ, ക്യാമറ, മൈക്ക്",
  "settings.section.diagnostics": "ഡയഗ്നോസ്റ്റിക്സ്",
  "settings.section.diagnostics_desc": "കണക്ഷൻ നിലയും സമീപത്തുള്ള ഉപകരണങ്ങളും",
  "settings.section.appearance": "രൂപം",
  "settings.section.appearance_desc": "തീമും ഭാഷയും",
  "settings.section.help": "സഹായവും ഫീഡ്‌ബാക്കും",
  "settings.section.help_desc":
    "ഞങ്ങളെ ബന്ധപ്പെടുക, ഒരു ബഗ് റിപ്പോർട്ട് ചെയ്യുക, അല്ലെങ്കിൽ FAQ വായിക്കുക",
  "settings.section.support": "പിന്തുണ",
  "settings.section.support_desc": "വികസനം തുടരാൻ സഹായിക്കുക",
  "settings.section.about": "ആപ്പിനെക്കുറിച്ച്",
  "settings.section.about_desc": "പതിപ്പ്, മാറ്റങ്ങളുടെ പട്ടിക, സോഴ്സ്",

  // ---- Settings: group headings ----
  "settings.group.messages": "സന്ദേശങ്ങൾ",
  "settings.group.media": "മീഡിയ",
  "settings.group.reset": "റീസെറ്റ്",
  "settings.group.always_on": "എപ്പോഴും ഓൺ",
  "settings.group.lock": "ആപ്പ് ലോക്ക്",
  "settings.group.notifications": "അറിയിപ്പുകൾ",
  "settings.group.blocked": "ബ്ലോക്ക് ചെയ്തവർ",
  "settings.group.internet": "ഇന്റർനെറ്റ്",
  "settings.group.local": "പ്രാദേശികം",
  "settings.group.transports": "ട്രാൻസ്പോർട്ടുകൾ",
  "settings.group.nearby": "സമീപം",
  "settings.group.sync": "സമന്വയം",
  "settings.group.theme": "തീം",
  "settings.group.language": "ഭാഷ",

  // ---- Settings: general ----
  "settings.general.undo": "അയയ്ക്കൽ പഴയപടിയാക്കുക",
  "settings.general.undo_a11y": "അയയ്ക്കൽ പഴയപടിയാക്കുക: {value}",
  "settings.general.quality_a11y": "അപ്‌ലോഡ് നിലവാരം {value} ആക്കുക",
  "settings.general.undo_desc":
    "അയച്ച സന്ദേശം പുറത്തുപോകുന്നതിന് മുമ്പ് തിരികെ എടുക്കാൻ അൽപനേരം പിടിച്ചുവയ്ക്കുന്നു",
  "settings.general.undo_off_desc": "ഉടൻ അയയ്ക്കുന്നു, പഴയപടിയാക്കാനാകില്ല",
  "settings.general.undo_2": "2 സെക്കൻഡ്",
  "settings.general.undo_2_desc": "തിരികെ എടുക്കാൻ ഒരു ചെറിയ അവസരം",
  "settings.general.undo_10": "10 സെക്കൻഡ്",
  "settings.general.undo_10_desc": "ഏറ്റവും നീണ്ട സമയം",
  "settings.general.quality": "അപ്‌ലോഡ് നിലവാരം",
  "settings.general.quality_desc":
    "ക്യാമറയിൽ നിന്നോ ലൈബ്രറിയിൽ നിന്നോ അയയ്ക്കുന്ന ഫോട്ടോകൾക്ക് ബാധകം. ഏതായാലും ഓരോ ഫോട്ടോയും മെഷിന് അനുയോജ്യമായ വലുപ്പത്തിലാക്കും.",
  "settings.general.quality_low": "കുറവ്",
  "settings.general.quality_low_desc":
    "ഏറ്റവും ചെറിയ ഫോട്ടോകൾ, ഏറ്റവും വേഗത്തിൽ അയയ്ക്കാം",
  "settings.general.quality_medium": "ഇടത്തരം",
  "settings.general.quality_medium_desc": "വിശദാംശവും വേഗതയും സന്തുലിതം",
  "settings.general.quality_high": "ഉയർന്നത്",
  "settings.general.quality_high_desc": "ഏറ്റവും കൂടുതൽ വിശദാംശം നിലനിർത്തുന്നു",
  "settings.general.show_media": "മീഡിയ സ്വയമേവ കാണിക്കുക",
  "settings.general.show_media_desc":
    "ഫോട്ടോകളും വീഡിയോകളും ചാറ്റിൽ ദൃശ്യമാകും, അല്ലെങ്കിൽ ഒരു ടാപ്പിന് പിന്നിൽ നിൽക്കും",
  "settings.general.spam_filter": "സ്പാം ഫിൽട്ടർ",
  "settings.general.spam_filter_desc":
    "വളരെ വേഗത്തിൽ പോസ്റ്റ് ചെയ്യുന്നവരുടെയും ആവർത്തിക്കുന്നവരുടെയും ലിങ്കുകൾ കുമിഞ്ഞുകൂട്ടുന്നവരുടെയും പൊതു സന്ദേശങ്ങൾ മറയ്ക്കുന്നു. സ്വകാര്യ സന്ദേശങ്ങൾ ഒരിക്കലും ഫിൽട്ടർ ചെയ്യില്ല.",
  "settings.general.reset": "ക്രമീകരണം റീസെറ്റ് ചെയ്യുക",
  "settings.general.media_retention": "മീഡിയ സൂക്ഷിക്കേണ്ട സമയം",
  "settings.general.media_retention_desc":
    "തിരഞ്ഞെടുത്ത സമയത്തിന് ശേഷം ഫോട്ടോകൾ, വീഡിയോകൾ, ശബ്ദസന്ദേശങ്ങൾ, ഫയലുകൾ എന്നിവ ഇല്ലാതാക്കും",
  "settings.general.media_retention_sheet":
    "ഈ ഉപകരണത്തിൽ മീഡിയ എത്രനേരം നിലനിൽക്കണമെന്ന് തിരഞ്ഞെടുക്കുക. ഇല്ലാതാക്കിയ മീഡിയ വീണ്ടെടുക്കാനാകില്ല.",
  "settings.general.retention_7_desc":
    "ഏറ്റവും കുറച്ച് മാത്രം ബാക്കിയാകും. ഫോൺ തന്നെയാണ് അപകടമെങ്കിൽ ഏറ്റവും നല്ലത്.",
  "settings.general.retention_14_desc":
    "സിഗ്നലില്ലാതെ ഒന്നോ രണ്ടോ ആഴ്ചയ്ക്ക് ഒരു മധ്യമാർഗം.",
  "settings.general.retention_30_desc":
    "ത്രെഡുകൾ ഏറ്റവും കൂടുതൽ കാലം വായിക്കാനാകും, ഡിസ്കിൽ ഏറ്റവും കൂടുതൽ സൂക്ഷിക്കുകയും ചെയ്യും.",
  "settings.general.message_retention": "അപ്രത്യക്ഷമാകുന്ന സന്ദേശങ്ങൾ",
  "settings.general.message_retention_default": "പുതിയ ചാറ്റുകൾക്കുള്ള ഡിഫോൾട്ട് ടൈമർ",
  "settings.general.message_retention_default_desc":
    "പുതിയ നേരിട്ടുള്ള സന്ദേശങ്ങൾക്കും, ഈ ഫോണിലെ റൂമുകൾ, ചാനലുകൾ, ഗ്രൂപ്പുകൾ എന്നിവയ്ക്കും",
  "settings.general.message_retention_default_sheet":
    "പുതിയ നേരിട്ടുള്ള സന്ദേശങ്ങൾ ഈ ടൈമറിൽ ആരംഭിക്കും, ചാറ്റിൽ രണ്ടിലൊരാൾക്കും അത് മാറ്റാം. റൂമുകളും ചാനലുകളും ഗ്രൂപ്പുകളും ഈ ഫോണിൽ മാത്രം ഇത് പിന്തുടരും, ഓരോ സന്ദേശവും എത്തിയ സമയം മുതൽ കണക്കാക്കും. സ്ക്രീൻഷോട്ടുകൾ തടയാനാകില്ല, നേരിട്ടുള്ള സന്ദേശത്തിൽ നിങ്ങൾക്ക് അയച്ച പേയ്‌മെന്റുകൾ നിങ്ങൾ ക്ലെയിം ചെയ്യുന്നതുവരെ നിലനിൽക്കും.",
  "settings.general.message_retention_off_desc":
    "ചാറ്റ് മായ്ക്കുകയോ വിടുകയോ ചെയ്യുന്നതുവരെ സന്ദേശങ്ങൾ നിലനിൽക്കും",
  "settings.general.message_retention_1_desc":
    "ഏറ്റവും കുറച്ച് മാത്രം ബാക്കിയാകും, ഫോൺ തന്നെയാണ് അപകടമെങ്കിൽ",
  "settings.general.message_retention_7_desc":
    "വായിച്ചുതീർക്കാൻ ഒരാഴ്ച, പിന്നെ ഇല്ലാതാകും",
  "settings.general.message_retention_30_desc":
    "ത്രെഡുകൾ ഏറ്റവും കൂടുതൽ കാലം വായിക്കാനാകും",
  "settings.general.message_retention_confirm_title":
    "പഴയ സന്ദേശങ്ങൾ ഇല്ലാതാക്കണോ?",
  "settings.general.message_retention_confirm_1":
    "റൂമുകൾ, ചാനലുകൾ, ഗ്രൂപ്പുകൾ, ലൊക്കേഷൻ ചാനലിൽ നിന്ന് ആരംഭിച്ച ചാറ്റുകൾ എന്നിവയിലെ 1 ദിവസത്തിലധികം പഴക്കമുള്ള സന്ദേശങ്ങൾ അവയുടെ മീഡിയ സഹിതം ഇപ്പോൾ ഈ ഫോണിൽ നിന്ന് ഇല്ലാതാക്കും. മറ്റ് നേരിട്ടുള്ള സന്ദേശങ്ങൾ അവയുടെ സ്വന്തം ടൈമറുകൾ നിലനിർത്തും. ഇത് പഴയപടിയാക്കാനാകില്ല.",
  "settings.general.message_retention_confirm_7":
    "റൂമുകൾ, ചാനലുകൾ, ഗ്രൂപ്പുകൾ, ലൊക്കേഷൻ ചാനലിൽ നിന്ന് ആരംഭിച്ച ചാറ്റുകൾ എന്നിവയിലെ 7 ദിവസത്തിലധികം പഴക്കമുള്ള സന്ദേശങ്ങൾ അവയുടെ മീഡിയ സഹിതം ഇപ്പോൾ ഈ ഫോണിൽ നിന്ന് ഇല്ലാതാക്കും. മറ്റ് നേരിട്ടുള്ള സന്ദേശങ്ങൾ അവയുടെ സ്വന്തം ടൈമറുകൾ നിലനിർത്തും. ഇത് പഴയപടിയാക്കാനാകില്ല.",
  "settings.general.message_retention_confirm_30":
    "റൂമുകൾ, ചാനലുകൾ, ഗ്രൂപ്പുകൾ, ലൊക്കേഷൻ ചാനലിൽ നിന്ന് ആരംഭിച്ച ചാറ്റുകൾ എന്നിവയിലെ 30 ദിവസത്തിലധികം പഴക്കമുള്ള സന്ദേശങ്ങൾ അവയുടെ മീഡിയ സഹിതം ഇപ്പോൾ ഈ ഫോണിൽ നിന്ന് ഇല്ലാതാക്കും. മറ്റ് നേരിട്ടുള്ള സന്ദേശങ്ങൾ അവയുടെ സ്വന്തം ടൈമറുകൾ നിലനിർത്തും. ഇത് പഴയപടിയാക്കാനാകില്ല.",
  "settings.general.reset_desc":
    "മുൻഗണനകൾ ഡിഫോൾട്ടിലേക്ക് മാറ്റുന്നു, നിങ്ങളുടെ ഐഡന്റിറ്റി, സന്ദേശങ്ങൾ, കോൺടാക്റ്റുകൾ, വാലറ്റ് എന്നിവയെ ബാധിക്കില്ല",
  "settings.general.reset_title": "ക്രമീകരണം റീസെറ്റ് ചെയ്യണോ?",
  "settings.general.reset_body":
    "രൂപം, ഭാഷ, അറിയിപ്പുകൾ, അയയ്ക്കൽ പഴയപടിയാക്കൽ, കണക്റ്റിവിറ്റി (ഗേറ്റ്‌വേ, ബ്രിഡ്ജ്, റിലേകൾ) എന്നിവ ഉൾപ്പെടെ മുൻഗണനകൾ ഡിഫോൾട്ടിലേക്ക് മടങ്ങും. ആപ്പ് ലോക്ക്, സന്ദേശങ്ങളും മീഡിയയും സൂക്ഷിക്കുന്ന സമയം, ഇന്റർനെറ്റ് സ്വിച്ച്, Tor, അതിന്റെ ബ്രിഡ്ജുകൾ, നിങ്ങളുടെ സ്റ്റാറ്റസ് എന്നിവ സജ്ജമാക്കിയതുപോലെ തുടരും. നിങ്ങളുടെ ഐഡന്റിറ്റി, സന്ദേശങ്ങൾ, കോൺടാക്റ്റുകൾ, വാലറ്റ് എന്നിവയെ ബാധിക്കില്ല.",
  "settings.general.reset_confirm": "റീസെറ്റ് ചെയ്യുക",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ഫോർവേഡ് സീക്രസി",
  "settings.security.forward_secrecy_desc":
    "നേരിട്ടുള്ള സന്ദേശങ്ങൾക്ക് Double Ratchet എപ്പോഴും ഓൺ ആണ്",
  "settings.security.signed_packets": "ഒപ്പിട്ട പാക്കറ്റുകൾ",
  "settings.security.signed_packets_desc":
    "ഓരോ പാക്കറ്റും Ed25519 ഉപയോഗിച്ച് ഒപ്പിട്ടതാണ്",
  "settings.security.hide_previews": "അറിയിപ്പ് പ്രിവ്യൂകൾ മറയ്ക്കുക",
  "settings.security.hide_previews_desc":
    "അയച്ചയാളെയും സന്ദേശത്തെയും ലോക്ക് സ്ക്രീനിൽ നിന്ന് മാറ്റിനിർത്തുന്നു, അൺലോക്ക് ചെയ്യാതെ തന്നെ ലോക്ക് സ്ക്രീൻ അവ കാണിക്കും",
  "settings.security.ring_alerts": "ബെൽ അലേർട്ടുകൾ",
  "settings.security.ring_alerts_desc":
    "ബെല്ലിനുള്ള പ്രധാന സ്വിച്ച്. ഓഫാണെങ്കിൽ, ഓരോ കോൺടാക്റ്റിനും നിങ്ങൾ എന്ത് അനുമതി നൽകിയിരുന്നാലും, എല്ലാ ബെല്ലുകളും ഒറ്റയടിക്ക് നിരസിക്കും.",
  "settings.security.background_notice": "പശ്ചാത്തല അറിയിപ്പ്",
  "settings.security.background_notice_desc":
    "അത് നിശബ്ദമാക്കുകയോ മറയ്ക്കുകയോ ചെയ്യുക. സന്ദേശ അലേർട്ടുകൾ ഓണായി തുടരും.",
  "settings.security.no_blocked": "ബ്ലോക്ക് ചെയ്തവരില്ല",
  "settings.security.no_blocked_desc":
    "ബ്ലോക്ക് ചെയ്തവർക്ക് നിങ്ങൾക്ക് സന്ദേശം അയയ്ക്കാനോ “മെഷ്” ടാബിൽ ദൃശ്യമാകാനോ കഴിയില്ല",
  "settings.security.unblock_title": "ഈ ആളെ അൺബ്ലോക്ക് ചെയ്യുക",
  "settings.security.unblock": "അൺബ്ലോക്ക് ചെയ്യുക",
  "settings.security.unblock_peer": "{name} എന്നയാളെ അൺബ്ലോക്ക് ചെയ്യുക",
  "settings.security.unblock_body":
    "{name} എന്നയാൾക്ക് നിങ്ങൾക്ക് വീണ്ടും സന്ദേശം അയയ്ക്കാനാകും, സമീപത്തുള്ളപ്പോൾ “മെഷ്” ടാബിൽ വീണ്ടും ദൃശ്യമാകും.",
  "settings.security.app_lock": "Airhop ലോക്ക് ചെയ്യുക",
  "settings.security.app_lock_desc":
    "Airhop തുറക്കാൻ നിങ്ങളുടെ ഫോണിന്റെ സ്ക്രീൻ ലോക്ക് (Face ID, ഫിംഗർപ്രിന്റ് അല്ലെങ്കിൽ പാസ്‌കോഡ്) ആവശ്യപ്പെടുന്നു. സ്ക്രീൻ ലോക്ക് എപ്പോഴെങ്കിലും നീക്കം ചെയ്താൽ, നിങ്ങളെ പുറത്താക്കുന്നതിന് പകരം ഇത് സ്വയം ഓഫാകും.",
  "settings.security.app_lock_auth_prompt":
    "ആപ്പ് ലോക്ക് ഓണാക്കാൻ ഇത് നിങ്ങളാണെന്ന് ഉറപ്പാക്കുക",
  "settings.security.app_lock_after": "സ്വയമേവ ലോക്ക് ചെയ്യുക",
  "settings.security.app_lock_after_desc":
    "വീണ്ടും ആവശ്യപ്പെടുന്നതിന് മുമ്പ് Airhop പശ്ചാത്തലത്തിൽ എത്രനേരം തുടരാം.",
  "settings.security.lock_immediately": "ഉടൻ",
  "settings.security.lock_after_1m": "1 മിനിറ്റിന് ശേഷം",
  "settings.security.lock_after_5m": "5 മിനിറ്റിന് ശേഷം",
  "settings.security.lock_after_30m": "30 മിനിറ്റിന് ശേഷം",
  "settings.security.app_lock_no_screen_lock": "ആദ്യം ഒരു സ്ക്രീൻ ലോക്ക് സജ്ജീകരിക്കുക",
  "settings.security.app_lock_no_screen_lock_body":
    "ആപ്പ് ലോക്ക് നിങ്ങളുടെ ഫോണിന്റെ സ്വന്തം സ്ക്രീൻ ലോക്ക് ഉപയോഗിച്ചാണ് Airhop തുറക്കുന്നത്, ഈ ഫോണിൽ അതില്ല. ഫോണിന്റെ ക്രമീകരണത്തിൽ ഒരു പാസ്‌കോഡ്, PIN അല്ലെങ്കിൽ പാറ്റേൺ ചേർക്കുക, തുടർന്ന് ഇത് ഓണാക്കുക.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ഇന്റർനെറ്റ് ബദൽ",
  "settings.network.internet_desc":
    "മെഷിലെ ആളുകൾ പരിധിക്ക് പുറത്താകുമ്പോൾ Nostr റിലേകൾ വഴി തുടരുക",
  "settings.network.internet_off_title": "ഇന്റർനെറ്റ് ഓഫാക്കണോ?",
  "settings.network.internet_off_body":
    "Airhop ബ്ലൂടൂത്തിൽ മാത്രം പ്രവർത്തിക്കും. ഇത് ഒരു Nostr റിലേയുമായും ബന്ധപ്പെടുന്നത് നിർത്തും, ഇന്റർനെറ്റ് വീണ്ടും ഓണാകുന്നതുവരെ Tor, ഇന്റർനെറ്റ് ഗേറ്റ്‌വേ, മെഷ് ബ്രിഡ്ജ് എന്നിവ താൽക്കാലികമായി നിർത്തും. സമീപത്തുള്ള ബ്ലൂടൂത്ത് ചാറ്റ് പ്രവർത്തിക്കുന്നത് തുടരും.",
  "settings.network.turn_off": "ഓഫാക്കുക",
  "settings.network.discovery": "ജിയോ-റിലേ കണ്ടെത്തൽ",
  "settings.network.discovery_desc":
    "വിതരണം ചെയ്യപ്പെട്ട 300-ലധികം റിലേകളിൽ നിന്ന് ഒരു ലൊക്കേഷൻ സെല്ലിന് ഏറ്റവും അടുത്തുള്ള റിലേകൾ സ്വയമേവ തിരഞ്ഞെടുക്കുന്നു",
  "settings.network.discovery_needs_relay": "ആദ്യം ഒരു ഇഷ്ടാനുസൃത റിലേ ചേർക്കുക",
  "settings.network.discovery_needs_relay_body":
    "സ്വയമേവയുള്ള കണ്ടെത്തലാണ് Airhop ആപ്പിനെ ഏറ്റവും അടുത്തുള്ള റിലേകളിലേക്ക് നയിക്കുന്നത്. താഴെ നിങ്ങളുടെ സ്വന്തം റിലേകൾ പിൻ ചെയ്തശേഷം മാത്രമേ ഇത് ഓഫാക്കുന്നതിൽ അർത്ഥമുള്ളൂ, അതിനാൽ ആദ്യം ഒരെണ്ണമെങ്കിലും ചേർക്കുക.",
  "settings.network.custom_only_title":
    "നിങ്ങളുടെ ഇഷ്ടാനുസൃത റിലേകൾ മാത്രം ഉപയോഗിക്കണോ?",
  "settings.network.custom_only_body":
    "ലൊക്കേഷൻ ചാനലുകളും മെഷ് ബ്രിഡ്ജും ഏറ്റവും അടുത്തുള്ള റിലേകൾ സ്വയമേവ തിരഞ്ഞെടുക്കുന്നത് നിർത്തി നിങ്ങൾ ചേർത്തവ മാത്രം ഉപയോഗിക്കും. ഇത് എത്തിച്ചേരൽ കുറച്ചേക്കാം, ഏറ്റവും അടുത്തുള്ള റിലേകളിൽ ഒത്തുചേരുന്ന bitchat ഉപയോക്താക്കളെ നിങ്ങൾ കണ്ടുമുട്ടാതായേക്കാം.",
  "settings.network.custom": "ഇഷ്ടാനുസൃത റിലേകൾ",
  "settings.network.custom_desc":
    "ലൊക്കേഷൻ ചാനലുകൾക്കും മെഷ് ബ്രിഡ്ജിനും നിങ്ങളുടെ സ്വന്തം റിലേകൾ ചേർക്കുക",
  "settings.network.dm_relays": "സന്ദേശ റിലേകൾ",
  "settings.network.dm_relays_desc":
    "നേരിട്ടുള്ള സന്ദേശങ്ങളും സ്വകാര്യ ചാനലുകളും എപ്പോഴും ഇവ ഉപയോഗിക്കും. ഇഷ്ടാനുസൃത റിലേകൾ ഇവയെ മാറ്റില്ല.",
  "settings.network.discovery_back_on": "ജിയോ-റിലേ കണ്ടെത്തൽ വീണ്ടും ഓൺ ആണ്",
  "settings.network.discovery_back_on_body":
    "അത് നിങ്ങളുടെ അവസാനത്തെ ഇഷ്ടാനുസൃത റിലേ ആയിരുന്നു. ലൊക്കേഷൻ ചാനലുകൾക്ക് പ്രസിദ്ധീകരിക്കാൻ ഒരിടം വേണം, അതിനാൽ Airhop വീണ്ടും ഏറ്റവും അടുത്തുള്ള റിലേകൾ സ്വയമേവ തിരഞ്ഞെടുക്കുന്നു.",
  "settings.network.add_relay": "റിലേ ചേർക്കുക",
  "settings.network.remove_relay": "{url} നീക്കം ചെയ്യുക",
  "settings.network.add_short": "ചേർക്കുക",
  "settings.network.relay_duplicate": "ആ റിലേ ഇതിനകം നിങ്ങളുടെ ലിസ്റ്റിലുണ്ട്.",
  "settings.network.relay_invalid":
    "സാധുവായ ഒരു റിലേ ഹോസ്റ്റ് നൽകുക, ഉദാ. relay.example.com. റിലേ ഡിഫോൾട്ട് പോർട്ട് ഉപയോഗിക്കുന്നില്ലെങ്കിൽ മാത്രം ഒരു പോർട്ട് മതി. IP വിലാസങ്ങളും പ്രാദേശിക പേരുകളും അനുവദനീയമല്ല.",
  "settings.network.lan": "പ്രാദേശിക നെറ്റ്‌വർക്ക്",
  "settings.network.lan_desc":
    "iPhone, Android എന്നിവയ്ക്കിടയിലുൾപ്പെടെ, ഒരേ വൈഫൈയിലുള്ള ആളുകളിലേക്ക് എത്തുക. നിങ്ങൾ Airhop പ്രവർത്തിപ്പിക്കുന്നുണ്ടെന്ന് നെറ്റ്‌വർക്കിലെ മറ്റ് ഉപകരണങ്ങൾക്ക് കാണാനാകും.",
  "settings.network.lan_searching": "ഈ നെറ്റ്‌വർക്കിൽ Airhop ഉപകരണങ്ങളൊന്നുമില്ല",
  "settings.network.lan_active": "ഈ നെറ്റ്‌വർക്കിൽ കണക്റ്റ് ചെയ്തു",
  "settings.network.lan_unavailable": "ഒരു വൈഫൈ നെറ്റ്‌വർക്കിലല്ല",
  "settings.network.lan_permission":
    "Airhop ആപ്പിന് പ്രാദേശിക നെറ്റ്‌വർക്ക് ആക്സസ് ഓഫാണ്",
  "settings.network.lan_unsupported": "ഈ ഉപകരണത്തിൽ ലഭ്യമല്ല",
  "settings.network.lan_foreground":
    "Airhop പശ്ചാത്തലത്തിലായിരിക്കുമ്പോൾ താൽക്കാലികമായി നിർത്തും. ബ്ലൂടൂത്ത് പ്രവർത്തിക്കുന്നത് തുടരും.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ഒരേ പ്ലാറ്റ്‌ഫോമിലുള്ള രണ്ട് ഫോണുകൾക്കിടയിൽ വേഗത്തിലുള്ള ഫോട്ടോ, ഫയൽ കൈമാറ്റങ്ങൾ. ഏതായാലും എല്ലാം ബ്ലൂടൂത്ത് വഹിക്കും.",
  "settings.network.wifi_unstable":
    "താൽക്കാലികമായി നിർത്തി. ഇത് ഈ ഫോണിലെ വൈഫൈയെ തുടർച്ചയായി തടസ്സപ്പെടുത്തി. വീണ്ടും ശ്രമിക്കാൻ ഇത് ഓഫാക്കി ഓണാക്കുക.",
  "settings.network.wifi_pair": "ജോടിയാക്കൽ",
  "settings.network.wifi_paired": "ജോടിയാക്കിയ ഉപകരണങ്ങൾ",
  "settings.network.wifi_pair_find": "ഒരു ഉപകരണം കണ്ടെത്തുക",
  "settings.network.wifi_pair_find_desc":
    "സ്വയം കാണിക്കുന്ന സമീപത്തുള്ള ഒരു iPhone തിരയുക. രണ്ട് ഫോണുകളിലും iOS 26 അല്ലെങ്കിൽ പുതിയത് വേണം.",
  "settings.network.wifi_pair_show": "ഈ iPhone കാണിക്കുക",
  "settings.network.wifi_pair_show_desc":
    "സമീപത്തുള്ള ഒരു iPhone ഇതിനെ കണ്ടെത്താൻ അനുവദിക്കുക. ഒരേ സമയം, നിങ്ങളിൽ ഒരാൾ കണ്ടെത്തുന്നു, മറ്റേയാൾ കാണിക്കുന്നു.",
  "settings.network.wifi_pair_find_action": "സമീപത്തുള്ള ഒരു iPhone തിരഞ്ഞെടുക്കുക",
  "settings.network.wifi_pair_show_action": "ഈ iPhone കണ്ടെത്താനാകുന്നതാക്കുക",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ഇപ്പോൾ ലഭ്യമല്ല",
  "settings.network.wifi_pair_forget":
    "ക്രമീകരണം ആപ്പിൽ ഒരു ജോടിയാക്കൽ നീക്കം ചെയ്യുക",
  "settings.network.bitchat": "bitchat അനുയോജ്യത",
  "settings.network.bitchat_desc":
    "bitchat ഉപയോഗിക്കുന്ന അതേ BLE മെഷ്, പൂർണ്ണമായും പരസ്പരം പ്രവർത്തിക്കും. ഇത് എപ്പോഴും ഓൺ ആണ്, പ്രവർത്തനരഹിതമാക്കാനാകില്ല.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "പശ്ചാത്തലത്തിൽ പ്രവർത്തിപ്പിക്കുക",
  "settings.conn.background_desc": "Airhop അടച്ചിരിക്കുമ്പോഴും മെഷ് പ്രവർത്തിപ്പിക്കുക",
  "settings.conn.background_on_title": "മെഷ് പ്രവർത്തനം തുടരണോ?",
  "settings.conn.background_on_body":
    "അടച്ചിരിക്കുമ്പോഴും Airhop സന്ദേശങ്ങൾ കൈമാറുകയും സ്വീകരിക്കുകയും ചെയ്യും, അതിനാൽ നിങ്ങൾ ഇല്ലാത്തപ്പോഴും സന്ദേശങ്ങൾ എത്തും. ഇത് നടക്കുമ്പോൾ Android ഒരു തുടർച്ചയായ അറിയിപ്പ് കാണിക്കും.",
  "settings.conn.background_off_title": "Airhop അടയ്ക്കുമ്പോൾ മെഷ് നിർത്തണോ?",
  "settings.conn.background_off_body":
    "Airhop തുറന്നിരിക്കുമ്പോൾ മാത്രമേ സന്ദേശങ്ങൾ എത്തൂ, സമീപത്തുള്ള ആളുകൾക്കായി സന്ദേശങ്ങൾ കൈമാറുന്നത് ഈ ഫോൺ നിർത്തും. തുടർച്ചയായ അറിയിപ്പ് ഇല്ലാതാകും.",
  "settings.conn.autostart": "സ്വയമേവ ആരംഭിക്കുക",
  "settings.conn.autostart_desc": "ഫോൺ റീസ്റ്റാർട്ട് ചെയ്തശേഷം മെഷ് വീണ്ടും ആരംഭിക്കുക",
  "settings.conn.autostart_on_title": "റീസ്റ്റാർട്ടിന് ശേഷം Airhop ആരംഭിക്കണോ?",
  "settings.conn.autostart_on_body":
    "അടുത്ത തവണ ഫോൺ റീസ്റ്റാർട്ട് ചെയ്യുമ്പോൾ Airhop സ്വയം ആരംഭിച്ച് മെഷിൽ വീണ്ടും ചേരും, അതുവരെ അറിയിപ്പൊന്നും ഉണ്ടാകില്ല. ചില ഫോൺ നിർമ്മാതാക്കൾ അവരുടെ സ്വന്തം ബാറ്ററി ക്രമീകരണത്തിലും നിങ്ങൾ അനുവദിക്കാത്തപക്ഷം ഇത് തടയും.",
  "settings.conn.autostart_off_title": "റീസ്റ്റാർട്ടിന് ശേഷം ആരംഭിക്കുന്നത് നിർത്തണോ?",
  "settings.conn.autostart_off_body":
    "നിങ്ങൾ സ്വയം തുറക്കുന്നതുവരെ, ഫോൺ റീസ്റ്റാർട്ട് ചെയ്തശേഷം Airhop അടഞ്ഞുതന്നെ കിടക്കും.",
  "settings.conn.live_voice": "ലൈവ് ശബ്ദം",
  "settings.conn.live_voice_desc": "വാക്കി-ടോക്കി പോലെ സമീപത്തുള്ള ആളുകളോട് സംസാരിക്കുക",
  "settings.conn.live_voice_on_title": "ലൈവ് ശബ്ദം ഓണാക്കണോ?",
  "settings.conn.live_voice_on_body":
    "മൈക്ക് അമർത്തിപ്പിടിക്കുമ്പോൾ, നിങ്ങൾ സംസാരിക്കുന്നതിനൊപ്പം നിങ്ങളുടെ ശബ്ദം ബ്ലൂടൂത്ത് പരിധിയിലുള്ള എല്ലാവർക്കും അയയ്ക്കും, അവരുടെ ശബ്ദം നിങ്ങളുടെ ഫോണിൽ പ്ലേ ചെയ്യും. വിടുമ്പോൾ, അതേ ഓഡിയോ ഒരു ശബ്ദസന്ദേശമായും അയയ്ക്കും.",
  "settings.conn.live_voice_off_title": "ലൈവ് ശബ്ദം ഓഫാക്കണോ?",
  "settings.conn.live_voice_off_body":
    "നിങ്ങൾക്ക് ഇനി ലൈവായി സംസാരിക്കാനാകില്ല, മറ്റുള്ളവരുടെ ലൈവ് ശബ്ദം പ്ലേ ചെയ്യില്ല. അത് ഇപ്പോഴും ഒരു ശബ്ദസന്ദേശമായി എത്തും.",
  "settings.conn.live_video": "ലൈവ് വീഡിയോ",
  "settings.conn.live_video_desc":
    "നിങ്ങളുടെ ക്യാമറ സമീപത്തുള്ളവർക്ക് സ്ട്രീം ചെയ്യുക, അവരുടേത് കാണുക",
  "settings.conn.live_video_on_title": "ലൈവ് വീഡിയോ ഓണാക്കണോ?",
  "settings.conn.live_video_on_body":
    "ബ്ലൂടൂത്ത് പരിധിയിലുള്ള ആളുകൾക്ക് ക്യാമറയിൽ നിന്ന് നിങ്ങൾക്ക് ലൈവ് ആകാം, അവരുടെ സ്ട്രീമുകൾ നിങ്ങളുടെ ചാറ്റുകളിൽ ദൃശ്യമാകുകയും ഈ ഫോണിൽ റെക്കോർഡ് ചെയ്യുകയും ചെയ്യും.",
  "settings.conn.live_video_off_title": "ലൈവ് വീഡിയോ ഓഫാക്കണോ?",
  "settings.conn.live_video_off_body":
    "നിങ്ങൾക്ക് ഇനി ലൈവ് ആകാനാകില്ല, മറ്റുള്ളവരുടെ സ്ട്രീമുകൾ കാണിക്കുകയോ റെക്കോർഡ് ചെയ്യുകയോ ഇല്ല. ചെറിയ ഒന്ന് ഇപ്പോഴും സാധാരണ വീഡിയോ ആയി എത്തും.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor റൂട്ടിംഗ്",
  "settings.conn.tor_desc": "കൂടുതൽ സ്വകാര്യതയ്ക്കായി Nostr ട്രാഫിക് Tor വഴി അയയ്ക്കുക",
  "settings.conn.tor_on_title": "Nostr ട്രാഫിക് Tor വഴി അയയ്ക്കണോ?",
  "settings.conn.tor_on_body":
    "Nostr റിലേകൾക്ക് നിങ്ങളുടെ IP വിലാസം കാണാനാകാതാകും. കണക്റ്റ് ചെയ്യാൻ കൂടുതൽ സമയമെടുക്കും, സന്ദേശങ്ങൾ വൈകിയെത്തും. ബ്ലൂടൂത്തിനെ ബാധിക്കില്ല.",
  "settings.conn.tor_off_title": "Tor റൂട്ടിംഗ് ഓഫാക്കണോ?",
  "settings.conn.tor_off_body":
    "Nostr ട്രാഫിക് നിങ്ങളുടെ സാധാരണ കണക്ഷനിലേക്ക് മടങ്ങും, അതിനാൽ റിലേകൾക്ക് വീണ്ടും നിങ്ങളുടെ IP വിലാസം കാണാനാകും. ഏതായാലും ബ്ലൂടൂത്തിനെ ബാധിക്കില്ല.",
  "settings.conn.tor_unavailable": "ഈ ബിൽഡിൽ Tor റൂട്ടിംഗ് ലഭ്യമല്ല.",
  "settings.conn.tor_timeout":
    "Tor ഇതുവരെ കണക്റ്റ് ചെയ്തിട്ടില്ല. ഇത് ഓണായി തുടർന്ന് ശ്രമിച്ചുകൊണ്ടിരിക്കും; റൂട്ട് ചെയ്യുമ്പോഴോ ഈ നെറ്റ്‌വർക്ക് അതിനെ തടയുന്നുണ്ടെങ്കിലോ “മെഷ്” ടാബ് അറിയിക്കും.",
  "settings.conn.tor_failed":
    "Tor ആരംഭിക്കാനായില്ല. അൽപ്പസമയത്തിന് ശേഷം വീണ്ടും ശ്രമിക്കുക.",
  "settings.conn.tor_bad_bridges":
    "ഈ ബ്രിഡ്ജ് ലൈനുകൾ ഉപയോഗിക്കാൻ Tor സംവിധാനത്തിന് കഴിഞ്ഞില്ല. അവ പരിശോധിക്കുക, അല്ലെങ്കിൽ മറ്റൊരു കണക്ഷൻ തിരഞ്ഞെടുക്കുക.",
  "settings.conn.tor_port_busy":
    "Tor ആവശ്യമുള്ള പോർട്ട് മറ്റൊരു ആപ്പ് ഉപയോഗിക്കുന്നു, പലപ്പോഴും Tor പ്രവർത്തിപ്പിക്കുന്ന മറ്റൊരു ആപ്പ്. അത് അടച്ച ശേഷം വീണ്ടും ശ്രമിക്കുക.",
  "settings.tor.status": "Tor നില",
  "settings.tor.connection": "കണക്ഷൻ",
  "settings.tor.mode_off": "നേരിട്ട്",
  "settings.tor.mode_off_desc":
    "നേരിട്ട് Tor നെറ്റ്‌വർക്കിലേക്ക് കണക്റ്റ് ചെയ്യുന്നു. ഏറ്റവും വേഗതയേറിയത്, പക്ഷേ ഈ നെറ്റ്‌വർക്ക് നിരീക്ഷിക്കുന്ന ആർക്കും നിങ്ങൾ Tor ഉപയോഗിക്കുന്നുവെന്ന് കാണാനാകും.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "നിങ്ങൾ Tor ഉപയോഗിക്കുന്നുവെന്നത് മറയ്ക്കുന്നു, ബ്രിഡ്ജുകൾ തടയുന്നിടത്തും പ്രവർത്തിക്കുന്നു. കണക്റ്റ് ചെയ്യാൻ ഏറ്റവും സാവധാനം.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "നിങ്ങൾ Tor ഉപയോഗിക്കുന്നുവെന്നത് മറയ്ക്കുന്നു. Snowflake രീതിയേക്കാൾ വേഗതയേറിയത്, പക്ഷേ ഈ ബ്രിഡ്ജുകൾ പൊതുവായതാണ്, ചില നെറ്റ്‌വർക്കുകൾ അവയെ തടയുന്നു.",
  "settings.tor.mode_custom": "ഇഷ്ടാനുസൃത ബ്രിഡ്ജുകൾ",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org സൈറ്റിൽ നിന്നുള്ള obfs4 അല്ലെങ്കിൽ WebTunnel ബ്രിഡ്ജ് ലൈനുകൾ ഉപയോഗിക്കുക. മറ്റുള്ളവ പരാജയപ്പെടുമ്പോൾ ഇത് ശ്രമിക്കുക.",
  "settings.tor.custom_placeholder": "ഓരോ വരിയിലും ഒരു ബ്രിഡ്ജ് ലൈൻ വീതം ഒട്ടിക്കുക",
  "settings.tor.custom_apply_hint": "കണക്റ്റ് ചെയ്യാൻ ബോക്സിന് പുറത്ത് ടാപ്പ് ചെയ്യുക.",
  "settings.tor.custom_empty": "ആദ്യം ഒരു ബ്രിഡ്ജ് ലൈനെങ്കിലും ചേർക്കുക.",
  "settings.tor.recovered":
    "കഴിഞ്ഞ തവണ Tor ആരംഭിക്കുന്നത് പൂർത്തിയായില്ല, അതിനാൽ ഇന്റർനെറ്റ് ട്രാഫിക് താൽക്കാലികമായി നിർത്തിയിരിക്കുന്നു. വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ Tor ഇല്ലാതെ ഓൺലൈനാകാൻ Tor ഓഫാക്കുക.",
  "settings.tor.retry": "വീണ്ടും ശ്രമിക്കുക",
  "settings.conn.mint_clearnet": "നാണയശാല ട്രാഫിക് സാധാരണ ഇന്റർനെറ്റ് വഴി അനുവദിക്കുക",
  "settings.conn.mint_clearnet_desc":
    "iOS ഫോണിൽ Tor, Nostr ട്രാഫിക് മാത്രമേ ഉൾക്കൊള്ളൂ. നാണയശാല അഭ്യർത്ഥനകൾ തടയാൻ ഓഫാക്കി വയ്ക്കുക; ഏതായാലും മെഷ് വഴിയുള്ള ecash പ്രവർത്തിക്കുന്നത് തുടരും.",
  "settings.conn.gateway": "ഇന്റർനെറ്റ് ഗേറ്റ്‌വേ",
  "settings.conn.gateway_desc":
    "സമീപത്തുള്ള ഓഫ്‌ലൈൻ ഫോണിന് ലൊക്കേഷൻ ചാനലുകളിൽ എത്താൻ നിങ്ങളുടെ കണക്ഷൻ പങ്കിടുക",
  "settings.conn.gateway_on_title": "ഇന്റർനെറ്റ് ഗേറ്റ്‌വേ ഓണാക്കണോ?",
  "settings.conn.gateway_on_body":
    "സ്വന്തമായി കണക്ഷനില്ലാത്ത സമീപത്തുള്ള ഫോണുകൾ നിങ്ങളുടെ കണക്ഷൻ വഴി ലൊക്കേഷൻ ചാനൽ സന്ദേശങ്ങൾ അയയ്ക്കുകയും സ്വീകരിക്കുകയും ചെയ്യും. ഇത് നിങ്ങളുടെ മൊബൈൽ ഡാറ്റയും ബാറ്ററിയും ഉപയോഗിക്കും. ആ സന്ദേശങ്ങൾ അവയുടെ രചയിതാക്കൾ ഒപ്പിട്ട പൊതു പോസ്റ്റുകളാണ്, അതിനാൽ കടന്നുപോകുന്നത് നിങ്ങൾക്ക് വായിക്കാം, പക്ഷേ മാറ്റാനാകില്ല.",
  "settings.conn.gateway_off_title": "ഇന്റർനെറ്റ് ഗേറ്റ്‌വേ ഓഫാക്കണോ?",
  "settings.conn.gateway_off_body":
    "സമീപത്തുള്ള ഓഫ്‌ലൈൻ ഫോണുകൾ നിങ്ങളുടെ കണക്ഷൻ വഴി ലൊക്കേഷൻ ചാനലുകളിൽ എത്തുന്നത് നിർത്തും. നിങ്ങളുടെ സ്വന്തം സന്ദേശങ്ങളെ ബാധിക്കില്ല.",
  "settings.conn.bridge": "മെഷ് ബ്രിഡ്ജ്",
  "settings.conn.bridge_desc":
    "ഈ പ്രദേശത്തെ പൊതു #bluetooth ചാറ്റിനെ പരിധിക്ക് പുറത്തുള്ള മറ്റൊരു ബ്ലൂടൂത്ത് കൂട്ടവുമായി ഇന്റർനെറ്റ് വഴി ബന്ധിപ്പിക്കുക",
  "settings.conn.bridge_on_title": "മെഷ് ബ്രിഡ്ജ് ഓണാക്കണോ?",
  "settings.conn.bridge_on_body":
    "നിങ്ങളുടെ പൊതു #bluetooth സന്ദേശങ്ങൾ ഇന്റർനെറ്റ് വഴി നിങ്ങളുടെ അയൽപക്കത്തേക്ക് പ്രസിദ്ധീകരിക്കും, അതിനാൽ ബ്ലൂടൂത്ത് പരിധിക്കപ്പുറമുള്ള ആളുകൾക്ക് അവ വായിക്കാനാകും. സമീപത്തുള്ള ഫോണുകളുടെ ബ്രിഡ്ജ് വഴിയുള്ള സന്ദേശങ്ങളും നിങ്ങളുടെ ഫോൺ നിങ്ങളുടെ ഡാറ്റ ഉപയോഗിച്ച് എത്തിക്കും. സ്വകാര്യ സന്ദേശങ്ങൾ ഒരിക്കലും ബ്രിഡ്ജ് ചെയ്യില്ല, “സമീപത്ത് മാത്രം” ഏത് സന്ദേശത്തെയും പ്രാദേശികമായി നിലനിർത്തും.",
  "settings.conn.bridge_off_title": "മെഷ് ബ്രിഡ്ജ് ഓഫാക്കണോ?",
  "settings.conn.bridge_off_body":
    "നിങ്ങളുടെ പൊതു #bluetooth സന്ദേശങ്ങൾ വീണ്ടും ബ്ലൂടൂത്ത് പരിധിയിൽ തന്നെ നിൽക്കും, മറ്റുള്ളവർക്കായി ബ്രിഡ്ജ് വഴിയുള്ള സന്ദേശങ്ങൾ എത്തിക്കുന്നത് നിങ്ങളുടെ ഫോൺ നിർത്തും.",
  "settings.conn.bridge_needs_location": "മെഷ് ബ്രിഡ്ജിന് ലൊക്കേഷൻ വേണം",
  "settings.conn.bridge_needs_location_desc":
    "ലൊക്കേഷൻ ഉപയോഗിച്ചാണ് ഇത് നിങ്ങളുടെ അയൽപക്കം കണ്ടെത്തുന്നത്. ബ്രിഡ്ജിംഗ് ആരംഭിക്കാൻ ലൊക്കേഷൻ അനുവദിക്കുക.",
  "settings.conn.grant_location": "ലൊക്കേഷൻ അനുമതി നൽകുക",
  "settings.conn.grant_short": "അനുവദിക്കുക",
  "settings.conn.internet_off": "ഇന്റർനെറ്റ് ഓഫാണ്",
  "settings.conn.internet_off_desc":
    "Tor, ബ്രിഡ്ജ്, ഗേറ്റ്‌വേ എന്നിവയെല്ലാം ഇന്റർനെറ്റ് ഉപയോഗിക്കുന്നു. അവ ഉപയോഗിക്കാൻ “നെറ്റ്‌വർക്ക്” എന്നതിന് കീഴിൽ ഇന്റർനെറ്റ് ബദൽ ഓണാക്കുക.",
  "settings.conn.turn_on": "ഓണാക്കുക",
  "settings.conn.turn_off": "ഓഫാക്കുക",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "മെഷ് ട്രാഫിക്",
  "settings.storage.storage_usage": "സ്റ്റോറേജ് ഉപയോഗം",
  "settings.storage.storage_usage_desc":
    "സന്ദേശങ്ങൾ, ecash, കാഷെ ചെയ്ത അറ്റാച്ച്‌മെന്റുകൾ",
  "settings.storage.session_usage": "ഈ സെഷൻ · {sent} അയച്ചു, {received} സ്വീകരിച്ചു",
  "settings.storage.cache": "കാഷെ",
  "settings.storage.cache_desc": "{size} അറ്റാച്ച്‌മെന്റുകൾ",
  "settings.storage.clear_cache": "അറ്റാച്ച്‌മെന്റ് കാഷെ മായ്ക്കുക",
  "settings.storage.clear": "മായ്ക്കുക",
  "settings.storage.clear_title": "കാഷെ ചെയ്ത മീഡിയ മായ്ക്കണോ?",
  "settings.storage.clear_body":
    "അയച്ചതും സ്വീകരിച്ചതുമായ ഫോട്ടോകൾ, വീഡിയോകൾ, ശബ്ദസന്ദേശങ്ങൾ, ഫയലുകൾ എന്നിവ ഈ ഉപകരണത്തിൽ നിന്ന് നീക്കം ചെയ്യും. അവ വീണ്ടും ഡൗൺലോഡ് ചെയ്യാനാകില്ല: അവയുടെ ബബിളുകൾ അത് കാണിക്കും, വീണ്ടും അയയ്ക്കാൻ നിങ്ങൾക്ക് അയച്ചയാളോട് ആവശ്യപ്പെടാം. സന്ദേശങ്ങളെയും വാലറ്റിനെയും ബാധിക്കില്ല.",
  "settings.storage.cleared": "കാഷെ മായ്ച്ചു",
  "settings.storage.freed": "{size} ശൂന്യമാക്കി.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ബ്ലൂടൂത്ത്",
  "settings.permissions.bluetooth_desc":
    "സമീപത്തുള്ള ഉപകരണങ്ങൾ കണ്ടെത്തി അവയ്ക്കിടയിൽ സന്ദേശങ്ങൾ കൈമാറുന്നു. ഇതില്ലാതെ മെഷ് പ്രവർത്തിക്കില്ല.",
  "settings.permissions.location": "ലൊക്കേഷൻ",
  "settings.permissions.location_desc":
    "സമീപ പ്രദേശങ്ങളിലെ ചാനലുകൾ തുറക്കുന്നു. ഇതില്ലാതെ, ആ ചാനലുകൾ അടഞ്ഞുകിടക്കും, ബ്ലൂടൂത്ത് മെഷ് സാധാരണപോലെ തുടരും.",
  "settings.permissions.notifications": "അറിയിപ്പുകൾ",
  "settings.permissions.notifications_desc":
    "Airhop സ്ക്രീനിൽ ഇല്ലാത്തപ്പോൾ പുതിയ സന്ദേശങ്ങൾക്ക് അലേർട്ടുകൾ സ്വീകരിക്കുക. ഇതില്ലാതെ, Airhop തുറക്കുമ്പോൾ മാത്രമേ നിങ്ങൾ അവ കാണൂ.",
  "settings.permissions.camera": "ക്യാമറ",
  "settings.permissions.camera_desc":
    "QR കോഡുകൾ സ്കാൻ ചെയ്യുക, അയയ്ക്കാൻ ഫോട്ടോകളോ വീഡിയോകളോ എടുക്കുക. ഇതില്ലാതെയും ലൈബ്രറിയിൽ നിന്ന് മീഡിയ പങ്കിടാം.",
  "settings.permissions.photos": "ഫോട്ടോകൾ",
  "settings.permissions.photos_desc":
    "ലൈബ്രറിയിൽ നിന്ന് ഫോട്ടോകൾ അയയ്ക്കുക, ലഭിച്ച മീഡിയ സംരക്ഷിക്കുക. ഇതില്ലാതെയും ക്യാമറ ഉപയോഗിച്ച് പുതിയ ഫോട്ടോകൾ എടുത്ത് അയയ്ക്കാം.",
  "settings.permissions.microphone": "മൈക്രോഫോൺ",
  "settings.permissions.microphone_desc":
    "ശബ്ദസന്ദേശങ്ങൾ റെക്കോർഡ് ചെയ്ത് അയയ്ക്കുക അല്ലെങ്കിൽ ലൈവ് ശബ്ദം ഉപയോഗിക്കുക. ഇതില്ലാതെ, ശബ്ദസന്ദേശങ്ങളും ലൈവ് ശബ്ദവും പ്രവർത്തിക്കില്ല.",
  "settings.permissions.allow": "ഈ അനുമതി നൽകുക",
  "settings.permissions.open_settings": "ഈ അനുമതി മാറ്റാൻ സിസ്റ്റം ക്രമീകരണം തുറക്കുക",
  "settings.permissions.system": "സിസ്റ്റം",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ബ്ലൂടൂത്ത് ലിങ്കുകൾ",
  "settings.diag.ble_links_desc": "ഈ ഫോൺ നേരിട്ട് കണക്റ്റ് ചെയ്തിരിക്കുന്ന ഉപകരണങ്ങൾ",
  "settings.diag.lan": "പ്രാദേശിക നെറ്റ്‌വർക്ക്",
  "settings.diag.lan_desc": "ഒരേ വൈഫൈ നെറ്റ്‌വർക്കിലുള്ള ഫോണുകൾ",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "റൂട്ടറില്ലാതെ ഫോണിൽ നിന്ന് ഫോണിലേക്ക്",
  "settings.diag.wifi_active": "പ്രവർത്തിക്കുന്നു",
  "settings.diag.wifi_unsupported": "ഈ ഉപകരണത്തിൽ പിന്തുണയില്ല",
  "settings.diag.wifi_permission": "ഒരു അനുമതി തടഞ്ഞിരിക്കുന്നു",
  "settings.diag.wifi_unavailable": "ഇപ്പോൾ ലഭ്യമല്ല",
  "settings.diag.wifi_unpaired": "ഒന്നും ജോടിയാക്കിയിട്ടില്ല",
  "settings.diag.wifi_unknown": "റേഡിയോയ്ക്കായി കാത്തിരിക്കുന്നു",
  "settings.diag.relays": "Nostr റിലേകൾ",
  "settings.diag.relays_desc":
    "ലൊക്കേഷൻ ചാനലുകൾക്കും ഇന്റർനെറ്റ് വഴി എത്താനും ഉപയോഗിക്കുന്നു",
  "settings.diag.connected": "കണക്റ്റ് ചെയ്തു",
  "settings.diag.disconnected": "കണക്റ്റ് ചെയ്തിട്ടില്ല",
  "settings.diag.peer_direct": "നേരിട്ടുള്ള ലിങ്ക്",
  "settings.diag.peer_relayed": "മറ്റൊരു ഉപകരണം വഴി ലഭിച്ചത്",
  "settings.diag.peer_relay_direct": "റിലേ നോഡ് · നേരിട്ടുള്ള ലിങ്ക്",
  "settings.diag.peer_relay_relayed": "റിലേ നോഡ് · മറ്റൊരു ഉപകരണം വഴി ലഭിച്ചത്",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "സിഗ്നൽ റീഡിംഗ് ഇല്ല",
  "settings.diag.no_peers": "പരിധിയിൽ ആരുമില്ല",
  "settings.diag.gcs_size": "ഫിൽട്ടർ വലുപ്പം",
  "settings.diag.gcs_size_desc": "സംപ്രേഷണം ചെയ്ത ഏറ്റവും വലിയ സമന്വയ ഫിൽട്ടർ",
  "settings.diag.fpr": "ഫോൾസ് പോസിറ്റീവ് നിരക്ക്",
  "settings.diag.fpr_desc":
    "നമ്മുടെ പക്കലില്ലാത്ത ഒരു പാക്കറ്റ് ഉണ്ടെന്ന് ഫിൽട്ടർ എത്ര തവണ അവകാശപ്പെടുന്നു",
  "settings.diag.footnote":
    "ഇവിടെയുള്ള ഒന്നും മാറ്റാനാകില്ല. Airhop ആപ്പ് bitchat ആപ്പുമായി അനുയോജ്യമായി തുടരാൻ ഈ മൂല്യങ്ങൾ സ്ഥിരമാണ്.",
  "settings.diag.share": "ഡയഗ്നോസ്റ്റിക്സ് പങ്കിടുക",
  "settings.diag.share_desc":
    "ബഗ് റിപ്പോർട്ടിനായി ട്രാൻസ്പോർട്ട്, ക്രമീകരണ വിശദാംശങ്ങൾ. സന്ദേശങ്ങൾ, പേരുകൾ, കീകൾ എന്നിവ ഒഴിവാക്കിയിരിക്കുന്നു.",
  "settings.diag.share_fallback": "പങ്കിടൽ തുറക്കാനായില്ല. പകരം റിപ്പോർട്ട് പകർത്തി.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "രൂപം {value} ആക്കുക",
  "settings.theme.light": "ലൈറ്റ്",
  "settings.theme.light_desc": "എപ്പോഴും ലൈറ്റ് നിറങ്ങൾ ഉപയോഗിക്കുക",
  "settings.theme.dark": "ഡാർക്ക്",
  "settings.theme.dark_desc": "എപ്പോഴും ഡാർക്ക് നിറങ്ങൾ ഉപയോഗിക്കുക",
  "settings.language.en": "ഇംഗ്ലീഷ്",
  "settings.language.am": "അംഹാരിക്",
  "settings.language.ar": "അറബിക്",
  "settings.language.as": "ആസ്സാമീസ്",
  "settings.language.bn": "ബംഗ്ലാ",
  "settings.language.my": "ബർമീസ്",
  "settings.language.zh_hans": "ചൈനീസ് (ലളിതമാക്കിയത്)",
  "settings.language.zh_hant": "ചൈനീസ് (പരമ്പരാഗതം)",
  "settings.language.nl": "ഡച്ച്",
  "settings.language.fil": "ഫിലിപ്പിനോ",
  "settings.language.fr": "ഫ്രഞ്ച്",
  "settings.language.ka": "ജോർജിയൻ",
  "settings.language.de": "ജർമ്മൻ",
  "settings.language.el": "ഗ്രീക്ക്",
  "settings.language.gu": "ഗുജറാത്തി",
  "settings.language.ht": "ഹെയ്തിയൻ ക്രിയോൾ",
  "settings.language.ha": "ഹൗസ",
  "settings.language.hi": "ഹിന്ദി",
  "settings.language.id": "ഇന്തോനേഷ്യൻ",
  "settings.language.it": "ഇറ്റാലിയൻ",
  "settings.language.ja": "ജാപ്പനീസ്",
  "settings.language.kn": "കന്നഡ",
  "settings.language.km": "ഖമെർ",
  "settings.language.ko": "കൊറിയൻ",
  "settings.language.ku": "കുർദിഷ് (കുർമാൻജി)",
  "settings.language.ckb": "കുർദിഷ് (സൊറാനി)",
  "settings.language.lo": "ലാവോ",
  "settings.language.mg": "മലഗാസി",
  "settings.language.ms": "മലെയ്",
  "settings.language.ml": "മലയാളം",
  "settings.language.mr": "മറാത്തി",
  "settings.language.ne": "നേപ്പാളി",
  "settings.language.or": "ഒഡിയ",
  "settings.language.om": "ഒറോമോ",
  "settings.language.ps": "പഷ്തോ",
  "settings.language.fa": "പേർഷ്യൻ",
  "settings.language.pl": "പോളിഷ്",
  "settings.language.pt_br": "പോർച്ചുഗീസ് (ബ്രസീൽ)",
  "settings.language.pt_pt": "പോർച്ചുഗീസ് (പോർച്ചുഗൽ)",
  "settings.language.pa": "പഞ്ചാബി",
  "settings.language.ru": "റഷ്യൻ",
  "settings.language.si": "സിംഹള",
  "settings.language.so": "സോമാലി",
  "settings.language.es": "സ്പാനിഷ്",
  "settings.language.sw": "സ്വാഹിലി",
  "settings.language.sv": "സ്വീഡിഷ്",
  "settings.language.ta": "തമിഴ്",
  "settings.language.te": "തെലുങ്ക്",
  "settings.language.th": "തായ്",
  "settings.language.ti": "ടൈഗ്രിന്യ",
  "settings.language.tr": "ടർക്കിഷ്",
  "settings.language.uk": "ഉക്രേനിയൻ",
  "settings.language.ur": "ഉറുദു",
  "settings.language.vi": "വിയറ്റ്നാമീസ്",
  "settings.language.pseudo": "സ്യൂഡോലൊക്കേൽ",
  "settings.language.soon": "ഉടൻ വരുന്നു",
  "settings.language.soon_a11y": "{value}, ഉടൻ വരുന്നു",
  "settings.language.set_a11y": "ഭാഷ {value} ആക്കുക",
  "settings.language.pending": "അടുത്ത തവണ തുറക്കുമ്പോൾ",
  "settings.language.pending_a11y":
    "{value}, അടുത്ത തവണ Airhop തുറക്കുമ്പോൾ ബാധകമാകും",
  "settings.language.phone": "ഫോണിന്റെ ഭാഷ",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ഇപ്പോൾ വീണ്ടും തുറക്കുക",
  "settings.language.rtl_title": "പൂർത്തിയാക്കാൻ Airhop വീണ്ടും തുറക്കുക",
  "settings.language.rtl_body":
    "{value} ഭാഷയിലേക്ക് മാറുന്നത് വായനയുടെ ദിശ മാറ്റുന്നു, ആരംഭിക്കുമ്പോൾ മാത്രമേ Airhop ആപ്പിന് ദിശ മാറ്റാനാകൂ. മാറ്റം പൂർത്തിയാക്കാൻ ആപ്പ് അടച്ച് വീണ്ടും തുറക്കുക. ഒന്നും നഷ്ടമാകില്ല, അതുവരെ നിങ്ങളുടെ മെഷ് കണക്റ്റ് ചെയ്തുതന്നെ തുടരും.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ഓൺലൈൻ",
  "settings.status.online_desc":
    "കണ്ടെത്താനാകും, പരസ്യപ്പെടുത്തുകയും സ്കാൻ ചെയ്യുകയും ചെയ്യുന്നു",
  "settings.status.away": "അകലെ",
  "settings.status.away_desc":
    "മെഷ് താൽക്കാലികമായി നിർത്തി, സ്കാൻ ചെയ്യുകയോ പരസ്യപ്പെടുത്തുകയോ ഇല്ല",
  "settings.status.invisible": "അദൃശ്യം",
  "settings.status.invisible_desc":
    "ബ്ലൂടൂത്ത് വഴി പരസ്യപ്പെടുത്തില്ല, എന്നാൽ ബ്ലൂടൂത്ത് വഴിയോ വൈഫൈ വഴിയോ ഇതുമായി ലിങ്ക് ചെയ്യുന്ന ഫോണുകൾക്ക് ഇപ്പോഴും നിങ്ങളെ കാണാം",
  "settings.status.title": "സ്റ്റാറ്റസ്",
  "settings.status.set_a11y": "സ്റ്റാറ്റസ് {value} ആക്കുക",
  "settings.status.edit": "സ്റ്റാറ്റസ് എഡിറ്റ് ചെയ്യുക",
  "settings.status.desc": "മെഷിൽ നിങ്ങൾ എത്രത്തോളം ദൃശ്യമാണെന്ന് തിരഞ്ഞെടുക്കുക.",
  "settings.transfer.identity": "ഐഡന്റിറ്റിയും കീകളും",
  "settings.transfer.identity_desc": "നിങ്ങളുടെ പിയർ ഐഡി, ഉപയോക്തൃനാമം, കോൺടാക്റ്റുകൾ",
  "settings.transfer.chats": "ചാറ്റുകളും ചരിത്രവും",
  "settings.transfer.chats_desc": "സംഭാഷണങ്ങൾ, ഗ്രൂപ്പുകൾ, നിങ്ങൾ ചേർന്ന ചാനലുകൾ",
  "settings.transfer.chats_without":
    "നിങ്ങളുടെ റൂമുകളും ഗ്രൂപ്പുകളും, അവയിലെ സന്ദേശങ്ങളില്ലാതെ",
  "settings.transfer.wallet": "വാലറ്റ് ബാലൻസ്",
  "settings.transfer.wallet_desc": "ecash, ഇടപാട് ചരിത്രം",
  "settings.transfer.title": "പുതിയ ഫോണിലേക്ക് മാറ്റുക",
  "settings.transfer.desc":
    "നിങ്ങളുടെ ഐഡന്റിറ്റി, ചാറ്റുകൾ, വാലറ്റ് എന്നിവ മറ്റൊരു ഉപകരണത്തിലേക്ക് മാറ്റുക",
  "settings.transfer.intro":
    "പുതിയ ഫോണിൽ Airhop തുറന്ന് “മറ്റൊരു ഫോണിൽ നിന്ന് മാറ്റുക” തിരഞ്ഞെടുക്കുക. രണ്ട് ഫോണുകളും ഒരേ വൈഫൈയിലോ ഹോട്ട്സ്പോട്ടിലോ ആയിരിക്കണം, ഇന്റർനെറ്റ് വേണ്ട.",
  "settings.transfer.erase_note":
    "പുതിയ ഫോണിൽ എല്ലാം എത്തിക്കഴിഞ്ഞാൽ, ഈ ഫോൺ മായ്ക്കും. ഫോട്ടോകളും ഫയലുകളും മാറ്റില്ല.",
  "settings.transfer.auth_prompt":
    "നിങ്ങളുടെ ഐഡന്റിറ്റി മാറ്റാൻ ഇത് നിങ്ങളാണെന്ന് ഉറപ്പാക്കുക",
  "settings.transfer.scan_title": "പുതിയ ഫോണിലെ കോഡ് സ്കാൻ ചെയ്യുക",
  "settings.transfer.aim": "പുതിയ ഫോണിലെ കോഡിന് നേരെ ക്യാമറ പിടിക്കുക",
  "settings.transfer.wrong_code":
    "അതൊരു കോൺടാക്റ്റ് കോഡാണ്. പുതിയ ഫോണിലെ കോഡ് സ്കാൻ ചെയ്യുക.",
  "settings.transfer.camera_off_body":
    "പുതിയ ഫോണിലെ കോഡ് സ്കാൻ ചെയ്യാൻ ക്രമീകരണത്തിൽ ക്യാമറ ആക്സസ് അനുവദിക്കുക.",
  "settings.transfer.confirm_title": "ഈ ഫോണിലേക്ക് മാറ്റണോ?",
  "settings.transfer.verify_body":
    "പുതിയ ഫോണിലും ഇതേ വാക്കുകൾ കാണിക്കണം. ഇവിടെയുള്ളതെല്ലാം അതിലേക്ക് മാറും, തുടർന്ന് ഈ ഫോൺ മായ്ക്കും.",
  "settings.transfer.confirm_cta": "മാറ്റുക",
  "settings.transfer.waiting_confirm": "പുതിയ ഫോണിൽ സ്ഥിരീകരിക്കുക",
  "settings.transfer.connecting": "പുതിയ ഫോണിലേക്ക് കണക്റ്റ് ചെയ്യുന്നു",
  "settings.transfer.connecting_hint":
    "പ്രാദേശിക നെറ്റ്‌വർക്കിലെ ഉപകരണങ്ങൾ കണ്ടെത്താൻ ഈ ഫോൺ അനുമതി ചോദിച്ചാൽ, അനുവദിക്കുക.",
  "settings.transfer.sending": "മാറ്റുന്നു {percent}%",
  "settings.transfer.keep_open":
    "ഇത് പൂർത്തിയാകുന്നതുവരെ രണ്ട് ഫോണുകളിലും ആപ്പ് തുറന്നുവയ്ക്കുക.",
  "settings.transfer.finishing": "പുതിയ ഫോണിൽ പൂർത്തിയാക്കുന്നു",
  "settings.transfer.erasing": "ഈ ഫോൺ മായ്ക്കുന്നു",
  "settings.transfer.done_title": "മാറ്റി",
  "settings.transfer.done_body":
    "നിങ്ങളുടെ ഐഡന്റിറ്റി ഇപ്പോൾ പുതിയ ഫോണിലാണ്, ഈ ഫോൺ മായ്ച്ചു.",
  "settings.transfer.failed_title": "മാറ്റൽ പൂർത്തിയായില്ല",
  "settings.transfer.failed_unreachable":
    "പുതിയ ഫോണിലേക്ക് എത്താനായില്ല. രണ്ട് ഫോണുകളും ഒരേ വൈഫൈയിലാക്കുക, അല്ലെങ്കിൽ ഒന്നിൽ ഹോട്ട്‌സ്പോട്ട് ഓണാക്കി മറ്റേതിൽ നിന്ന് അതിൽ ചേരുക.",
  "settings.transfer.failed_permission":
    "പുതിയ ഫോണിലേക്ക് എത്താൻ Airhop ആപ്പിന് പ്രാദേശിക നെറ്റ്‌വർക്ക് ആക്സസ് വേണം. ക്രമീകരണത്തിൽ അത് അനുവദിക്കുക, തുടർന്ന് വീണ്ടും ശ്രമിക്കുക.",
  "settings.transfer.failed_wrong_phone":
    "മറുപടി നൽകിയ ഫോൺ, നിങ്ങൾ സ്കാൻ ചെയ്ത കോഡിന്റെ ഫോൺ അല്ല.",
  "settings.transfer.failed_incompatible":
    "പുതിയ ഫോണിൽ Airhop ആപ്പിന്റെ പഴയ പതിപ്പാണ്. അത് അപ്‌ഡേറ്റ് ചെയ്യുക, തുടർന്ന് വീണ്ടും ശ്രമിക്കുക.",
  "settings.transfer.failed_canceled": "പുതിയ ഫോണിൽ മാറ്റൽ റദ്ദാക്കി.",
  "settings.transfer.failed_storage": "പുതിയ ഫോണിന് എല്ലാം സംരക്ഷിക്കാനായില്ല.",
  "settings.transfer.failed_interrupted": "എല്ലാം അയയ്ക്കുന്നതിന് മുമ്പ് കണക്ഷൻ നഷ്ടമായി.",
  "settings.transfer.unchanged":
    "ഒന്നും മാറ്റിയിട്ടില്ല, ഈ ഫോൺ മുമ്പത്തെപ്പോലെ പ്രവർത്തിക്കും.",
  "settings.transfer.unconfirmed_title": "മാറ്റൽ പൂർത്തിയായോ?",
  "settings.transfer.unconfirmed_body":
    "പുതിയ ഫോൺ സ്ഥിരീകരിക്കുന്നതിന് മുമ്പ് ഈ ഫോണിന് അതുമായുള്ള ബന്ധം നഷ്ടമായി. പുതിയ ഫോണിൽ നിങ്ങളുടെ പേര് കാണിക്കുന്നുണ്ടെങ്കിൽ, ഈ ഫോൺ മായ്ക്കുക. ഇല്ലെങ്കിൽ, ഈ ഫോൺ തന്നെ ഉപയോഗിക്കുന്നത് തുടർന്ന് വീണ്ടും ശ്രമിക്കുക.",
  "settings.transfer.erase_cta": "ഈ ഫോൺ മായ്ക്കുക",
  "settings.transfer.keep_cta": "ഈ ഫോൺ തന്നെ ഉപയോഗിക്കുക",
  "settings.qr.permission_label": "ഫോട്ടോ ആക്സസ്",
  "settings.qr.permission_purpose": "നിങ്ങളുടെ QR കോഡ് സംരക്ഷിക്കാൻ",
  "settings.qr.saved": "സംരക്ഷിച്ചു",
  "settings.qr.saved_body": "QR കോഡ് നിങ്ങളുടെ ഫോട്ടോ ലൈബ്രറിയിൽ സംരക്ഷിച്ചു.",
  "settings.qr.save_failed": "സംരക്ഷിക്കാനായില്ല",
  "settings.qr.save_failed_body": "QR കോഡ് സംരക്ഷിക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
  "settings.qr.share_message": "Airhop ആപ്പിൽ എന്നെ ചേർക്കുക",
  "settings.qr.share_body":
    "Airhop ആപ്പിൽ എന്നെ ചേർക്കുക — ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കുന്ന സ്വകാര്യ മെഷ് സന്ദേശമയയ്ക്കൽ.",
  "settings.qr.show_short": "QR കാണിക്കുക",
  "settings.qr.title": "നിങ്ങളുടെ QR കോഡ്",
  "settings.qr.note":
    "ഇതിൽ നിങ്ങളുടെ പബ്ലിക് കീകൾ അടങ്ങിയിരിക്കുന്നു, അവ ഉപയോഗിച്ച് മറ്റുള്ളവർക്ക് എവിടെനിന്നും നിങ്ങൾക്ക് സന്ദേശം അയയ്ക്കാം. നിങ്ങൾ വിശ്വസിക്കുന്നവരുമായി മാത്രം ഇത് പങ്കിടുക. നിങ്ങളുടെ ഐഡന്റിറ്റി മായ്ക്കാത്തിടത്തോളം ഇത് മാറില്ല.",
  "settings.qr.code_label": "കോൺടാക്റ്റ് കോഡ്",
  "settings.qr.copy_code": "കോൺടാക്റ്റ് കോഡ് പകർത്തുക",
  "settings.qr.share": "QR കോഡ് പങ്കിടുക",
  "settings.qr.share_short": "QR പങ്കിടുക",
  "settings.qr.download": "QR കോഡ് ഡൗൺലോഡ് ചെയ്യുക",
  "settings.qr.download_short": "QR ഡൗൺലോഡ്",
  "settings.qr.show": "QR കോഡ് കാണിക്കുക",
  "settings.wipe.trigger": "അടിയന്തര മായ്ക്കൽ ആരംഭിക്കുക",
  "settings.wipe.trigger_desc": "സ്ഥിരീകരിക്കാതെ ഉടൻ മായ്ക്കാൻ മൂന്ന് തവണ ടാപ്പ് ചെയ്യുക",
  "settings.wipe.title": "അടിയന്തര മായ്ക്കൽ",
  "settings.wipe.now": "ഇപ്പോൾ മായ്ക്കുക",
  "settings.wipe.desc": "എല്ലാ കീകളും സന്ദേശങ്ങളും ecash ടോക്കണുകളും ഉടൻ നശിപ്പിക്കുക",
  "settings.wipe.body":
    "ഇത് നിങ്ങളുടെ എല്ലാ കീകളും സന്ദേശങ്ങളും ecash ടോക്കണുകളും ഉടൻ നശിപ്പിക്കും. ഇത് പഴയപടിയാക്കാനാകില്ല. ഗാലറിയിൽ നിങ്ങൾ സംരക്ഷിച്ച ഫോട്ടോകൾ അവിടെത്തന്നെ നിലനിൽക്കും.",
  "settings.wipe.in_progress": "മായ്ക്കുന്നു",
  "settings.wipe.in_progress_body":
    "നിങ്ങളുടെ കീകളും സന്ദേശങ്ങളും ഫയലുകളും നശിപ്പിക്കുന്നു. ഇതിന് കുറച്ച് സെക്കൻഡുകൾ എടുക്കും, ആപ്പ് അടച്ചാലും ഇത് സ്വയം പൂർത്തിയാകും.",
  "settings.wipe.keys_failed": "കീകൾ നശിപ്പിക്കാനായില്ല",
  "settings.wipe.keys_failed_body":
    "നിങ്ങളുടെ സന്ദേശങ്ങളും കോൺടാക്റ്റുകളും വാലറ്റും ഇല്ലാതായി, പക്ഷേ നിങ്ങളുടെ കീകൾ വിട്ടുനൽകാൻ ഉപകരണം വിസമ്മതിച്ചു. ഉപകരണം അൺലോക്ക് ചെയ്യുക, തുടർന്ന് മായ്ക്കൽ പൂർത്തിയാക്കാൻ Airhop വീണ്ടും തുറക്കുക.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "ഞങ്ങളെ ബന്ധപ്പെടുക",
  "settings.help.contact_a11y": "{address} എന്ന വിലാസത്തിലേക്ക് ഇമെയിൽ ചെയ്യുക",
  "settings.help.bug": "ഒരു ബഗ് റിപ്പോർട്ട് ചെയ്യുക",
  "settings.help.bug_desc": "GitHub സൈറ്റിൽ ഒരു ഇഷ്യൂ തുറക്കുക",
  "settings.help.bug_a11y": "GitHub സൈറ്റിൽ ഒരു ബഗ് റിപ്പോർട്ട് ചെയ്യുക",
  "settings.help.faq": "പതിവ് ചോദ്യങ്ങൾ",
  "settings.help.faq_desc": "സാധാരണ ചോദ്യങ്ങൾക്കുള്ള ഉത്തരങ്ങൾ",
  "settings.help.faq_a11y": "പതിവ് ചോദ്യങ്ങൾ തുറക്കുക",
  "settings.help.terms_desc": "Airhop എങ്ങനെ ഉപയോഗിക്കാം",
  "settings.help.terms_a11y": "സേവന നിബന്ധനകൾ തുറക്കുക",
  "settings.help.privacy_desc": "ഞങ്ങൾ ശേഖരിക്കാത്തത്",
  "settings.help.privacy_a11y": "സ്വകാര്യതാ നയം തുറക്കുക",

  // ---- Settings: support ----
  "settings.support.card": "കാർഡ് അല്ലെങ്കിൽ UPI",
  "settings.support.card_desc": "നെറ്റ്‌ബാങ്കിംഗും വാലറ്റുകളും, ലോകമെമ്പാടും",
  "settings.support.card_a11y":
    "കാർഡ്, UPI, നെറ്റ്‌ബാങ്കിംഗ് അല്ലെങ്കിൽ വാലറ്റ് വഴി പിന്തുണയ്ക്കുക",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "പ്രതിമാസം അല്ലെങ്കിൽ ഒറ്റത്തവണ, പ്ലാറ്റ്‌ഫോം ഫീസില്ല",
  "settings.support.sponsors_a11y": "GitHub Sponsors വഴി പിന്തുണയ്ക്കുക",
  "settings.support.note":
    "എന്റെ ഒഴിവുസമയത്താണ് ഞാൻ Airhop നിർമ്മിക്കുന്നത്. നിക്ഷേപകരോ പരസ്യങ്ങളോ ഇല്ല. ഇത് നിങ്ങൾക്ക് ഉപകാരപ്പെടുന്നുണ്ടെങ്കിൽ, ഒരു സംഭാവന വികസനം തുടരാൻ ഏറെ സഹായിക്കും. ഏതായാലും എല്ലാ ഫീച്ചറുകളും സൗജന്യമായി തുടരും.",

  // ---- Settings: about and version ----
  "settings.about.version": "പതിപ്പ്",
  "settings.about.version_desc": "നിലവിലെ റിലീസ്",
  "settings.about.version_a11y": "പതിപ്പ് കാണുക, അപ്‌ഡേറ്റുകൾ പരിശോധിക്കുക",
  "settings.about.release_notes": "റിലീസ് കുറിപ്പുകൾ",
  "settings.about.release_notes_desc": "ഏറ്റവും പുതിയ റിലീസിലെ പുതിയ കാര്യങ്ങൾ",
  "settings.about.release_notes_a11y":
    "ഏറ്റവും പുതിയ റിലീസ് കുറിപ്പുകൾ GitHub സൈറ്റിൽ തുറക്കുക",
  "settings.about.source": "സോഴ്സ് കോഡ്",
  "settings.about.source_a11y": "സോഴ്സ് കോഡ് GitHub സൈറ്റിൽ തുറക്കുക",
  "settings.about.licenses": "ഓപ്പൺ സോഴ്സ് ലൈസൻസുകൾ",
  "settings.about.open_repo": "{name} റിപ്പോസിറ്ററി തുറക്കുക",
  "settings.about.licenses_desc": "മൂന്നാം കക്ഷി ഓപ്പൺ സോഴ്സ് പാക്കേജുകൾ",
  "settings.about.licenses_a11y": "മൂന്നാം കക്ഷി ലൈസൻസുകൾ കാണുക",
  "settings.version.codename": "കോഡ്‌നാമം",
  "settings.version.check": "അപ്‌ഡേറ്റുകൾ പരിശോധിക്കുക",
  "settings.version.credit": "{heart} സഹിതം നിർമ്മിച്ചത്: {author}",
  "settings.version.heart_a11y": "സ്നേഹം",
  "settings.version.number": "പതിപ്പ് {version}",
  "settings.version.released_under": "ലൈസൻസ്: {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} ആണ്, {cap} പരിധിക്ക് മുകളിൽ.",
  "transfer.failed.malformed":
    "ഒരു അറ്റാച്ച്‌മെന്റ് കേടായ നിലയിൽ എത്തി, തുറക്കാനായില്ല. വീണ്ടും അയയ്ക്കാൻ അവരോട് ആവശ്യപ്പെടുക.",
  "transfer.failed.unsupported_type":
    "ഈ ആപ്പിന് തുറക്കാനാകാത്ത ഫോർമാറ്റിൽ ഒരു അറ്റാച്ച്‌മെന്റ് എത്തി.",
  "transfer.failed.type_mismatch":
    "ഒരു അറ്റാച്ച്‌മെന്റ് നിരസിച്ചു: അതിന്റെ ഉള്ളടക്കം അത് അവകാശപ്പെട്ട ഫയൽ തരവുമായി പൊരുത്തപ്പെടുന്നില്ല.",
  "transfer.failed.storage":
    "ഒരു അറ്റാച്ച്‌മെന്റ് എത്തി, പക്ഷേ സംരക്ഷിക്കാനായില്ല. ലഭ്യമായ സ്റ്റോറേജ് പരിശോധിക്കുക.",
  "transfer.badge.waiting": "കാത്തിരിക്കുന്നു · {name}",
  "transfer.badge.sending": "അയയ്ക്കുന്നു: {name}",
  "transfer.badge.receiving": "സ്വീകരിക്കുന്നു: {name}",
  "transfer.kind.photo": "ഫോട്ടോ",
  "transfer.kind.video": "വീഡിയോ",
  "transfer.kind.voice": "ശബ്ദസന്ദേശം",
  "transfer.this.photo": "ഈ ഫോട്ടോ",
  "transfer.this.video": "ഈ വീഡിയോ",
  "transfer.this.voice": "ഈ ശബ്ദസന്ദേശം",
  "transfer.this.file": "ഈ ഫയൽ",
  "transfer.kind.document": "ഡോക്യുമെന്റ്",
  "transfer.kind.voice_preview": "ശബ്ദസന്ദേശം",
  "transfer.kind.photo_preview": "ഫോട്ടോ",
  "transfer.kind.video_preview": "വീഡിയോ",
  "transfer.kind.document_preview": "ഡോക്യുമെന്റ്",

  // ---- System notifications ----
  "notif.channel.messages": "സന്ദേശങ്ങൾ",
  "notif.channel.nearby": "സമീപത്തുള്ളവർ",
  "notif.channel.nearby_desc":
    "ബ്ലൂടൂത്ത് പരിധിയിൽ മെഷ് ആളുകളെ കണ്ടെത്തുമ്പോൾ ഇടയ്ക്കിടെയുള്ള ഒരു അറിയിപ്പ്.",
  "notif.channel.ring": "ബെൽ",
  "notif.channel.ring_desc":
    "നിങ്ങൾക്ക് ബെൽ അടിക്കാൻ അനുവദിച്ച കോൺടാക്റ്റുകളിൽ നിന്നുള്ള അലേർട്ടുകൾ.",
  "notif.nearby.body": "ഇപ്പോൾ ബ്ലൂടൂത്ത് പരിധിയിൽ. മെഷ് തുറക്കാൻ ടാപ്പ് ചെയ്യുക.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ഒരാൾ",
  "notif.notice_urgent": "അടിയന്തര നോട്ടീസ് · {content}",
  "notif.notice": "നോട്ടീസ് · {content}",
  "notif.incoming_file": "ഇൻകമിംഗ് ഫയൽ",
  "notif.preview.photo": "📷 ഫോട്ടോ",
  "notif.preview.voice": "🎤 ശബ്ദസന്ദേശം",
  "notif.preview.video": "🎥 വീഡിയോ",
  "notif.preview.document": "📄 ഡോക്യുമെന്റ്",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "പുതിയ സന്ദേശം",
  "notif.hidden.channel": "പുതിയ പ്രവർത്തനം",
  "notif.hidden.mention": "നിങ്ങളെ പരാമർശിച്ചു",
  "notif.mention.title": "{sender} നിങ്ങളെ പരാമർശിച്ചു",
  "notif.ring.hidden": "ബെൽ",
  "notif.ring.title": "{sender} ബെൽ അടിക്കുന്നു",
  "notif.ring.body": "നിങ്ങളുടെ സന്ദേശങ്ങൾ പരിശോധിക്കുക",
  "notif.action.reply": "മറുപടി നൽകുക",
  "notif.action.send": "അയയ്ക്കുക",
  "notif.action.mark_read": "വായിച്ചതായി അടയാളപ്പെടുത്തുക",
  "notif.reply.failed_title": "അയച്ചില്ല",
  "notif.reply.failed_body":
    "{chat} എന്ന ചാറ്റിലേക്കുള്ള നിങ്ങളുടെ മറുപടി അയച്ചില്ല. വീണ്ടും ശ്രമിക്കാൻ ചാറ്റ് തുറക്കുക.",
  "notif.reply.held_title": "അയയ്ക്കാൻ കാത്തിരിക്കുന്നു",
  "notif.reply.held_body":
    "Airhop പ്രവർത്തിച്ചുതുടങ്ങുമ്പോൾ {chat} എന്ന ചാറ്റിലേക്കുള്ള നിങ്ങളുടെ മറുപടി അയയ്ക്കും.",
  "notif.reply.cut_title": "ഭാഗികമായി അയച്ചു",
  "notif.reply.cut_body":
    "{chat} എന്ന ചാറ്റിലേക്കുള്ള നിങ്ങളുടെ മറുപടി വളരെ നീണ്ടതായിരുന്നു, അതിനാൽ അതിന്റെ അവസാനഭാഗം അയച്ചില്ല.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} മിനിറ്റ് മുമ്പ്",
    other: "{count} മിനിറ്റ് മുമ്പ്",
  },
  "format.hours_ago": {
    one: "{count} മണിക്കൂർ മുമ്പ്",
    other: "{count} മണിക്കൂർ മുമ്പ്",
  },
  "format.days_ago": {
    one: "{count} ദിവസം മുമ്പ്",
    other: "{count} ദിവസം മുമ്പ്",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} വായിക്കാത്തത്",
    other: "{label}, {count} വായിക്കാത്തവ",
  },
  "a11y.new_count": {
    one: "{label}, {count} പുതിയത്",
    other: "{label}, {count} പുതിയവ",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "{count} എണ്ണം കൂടി കാണിക്കുക",
    other: "{count} എണ്ണം കൂടി കാണിക്കുക",
  },
  "chat.channels.show_more_a11y": {
    one: "{count} ഡിഫോൾട്ട് ചാനൽ കൂടി കാണിക്കുക",
    other: "{count} ഡിഫോൾട്ട് ചാനലുകൾ കൂടി കാണിക്കുക",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} വായിക്കാത്തത്",
    other: "{count} വായിക്കാത്തവ",
  },
  "chat.presence.active": {
    one: "{count} സജീവം",
    other: "{count} സജീവം",
  },
  "chat.presence.nearby": {
    one: "സമീപത്ത് {count}",
    other: "സമീപത്ത് {count}",
  },
  "chat.presence.members": {
    one: "{count} അംഗം",
    other: "{count} അംഗങ്ങൾ",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "സ്വകാര്യ ഗ്രൂപ്പ്  ·  {count} അംഗം",
    other: "സ്വകാര്യ ഗ്രൂപ്പ്  ·  {count} അംഗങ്ങൾ",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ബാക്കി",
    other: "{count} ബാക്കി",
  },
  "chat.thread.queued_more": {
    one: "{count} എണ്ണം കൂടി അയയ്ക്കാൻ കാത്തിരിക്കുന്നു",
    other: "{count} എണ്ണം കൂടി അയയ്ക്കാൻ കാത്തിരിക്കുന്നു",
  },
  "chat.thread.across_bridge": {
    one: "ബ്രിഡ്ജിനപ്പുറം {count} ആൾ",
    other: "ബ്രിഡ്ജിനപ്പുറം {count} പേർ",
  },
  "chat.thread.go_back_unread": {
    one: "മടങ്ങുക, {count} വായിക്കാത്തത്",
    other: "മടങ്ങുക, {count} വായിക്കാത്തവ",
  },
  "chat.thread.notices_new": {
    one: "ഈ ചാനലിലെ നോട്ടീസുകൾ, {count} പുതിയത്",
    other: "ഈ ചാനലിലെ നോട്ടീസുകൾ, {count} പുതിയവ",
  },
  "chat.thread.jump_latest_new": {
    one: "ഏറ്റവും പുതിയ സന്ദേശത്തിലേക്ക് പോകുക, {count} പുതിയത്",
    other: "ഏറ്റവും പുതിയ സന്ദേശത്തിലേക്ക് പോകുക, {count} പുതിയവ",
  },
  "chat.board.urgent_many": {
    one: "{count} പുതിയ അടിയന്തര നോട്ടീസ് · “നോട്ടീസുകൾ” തുറക്കുക",
    other: "{count} പുതിയ അടിയന്തര നോട്ടീസുകൾ · “നോട്ടീസുകൾ” തുറക്കുക",
  },
  "chat.select.count": {
    one: "{count} തിരഞ്ഞെടുത്തു",
    other: "{count} തിരഞ്ഞെടുത്തു",
  },
  "chat.select.forward": {
    one: "{count} സന്ദേശം ഫോർവേഡ് ചെയ്യുക",
    other: "{count} സന്ദേശങ്ങൾ ഫോർവേഡ് ചെയ്യുക",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "എത്താവുന്നവർ: {reachable} / {count} അംഗം",
    other: "എത്താവുന്നവർ: {reachable} / {count} അംഗങ്ങൾ",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} ആൾ സംസാരിക്കുന്നു",
    other: "{count} പേർ സംസാരിക്കുന്നു",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ചേർക്കുക",
    other: "{count} ചേർക്കുക",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} മണിക്കൂറിനുള്ളിൽ മായും",
    other: "{count} മണിക്കൂറിനുള്ളിൽ മായും",
  },
  "chat.notices.fades_in_days": {
    one: "{count} ദിവസത്തിനുള്ളിൽ മായും",
    other: "{count} ദിവസത്തിനുള്ളിൽ മായും",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "ഈ ലിസ്റ്റിൽ {count} അറിയിപ്പ്. മായ്ക്കുന്നത് അതിനെ ഇവിടെ നിന്ന് മാത്രം നീക്കം ചെയ്യും, സന്ദേശം അതിന്റെ സംഭാഷണത്തിൽ വായിക്കാത്തതായി തുടരും. എല്ലാം വായിച്ചതായി അടയാളപ്പെടുത്തുന്നത് രണ്ടും മായ്ക്കും.",
    other:
      "ഈ ലിസ്റ്റിൽ {count} അറിയിപ്പുകൾ. മായ്ക്കുന്നത് അവയെ ഇവിടെ നിന്ന് മാത്രം നീക്കം ചെയ്യും, സന്ദേശങ്ങൾ അവയുടെ സംഭാഷണങ്ങളിൽ വായിക്കാത്തതായി തുടരും. എല്ലാം വായിച്ചതായി അടയാളപ്പെടുത്തുന്നത് രണ്ടും മായ്ക്കും.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} അറിയിപ്പ് മായ്ക്കുക",
    other: "എല്ലാ {count} അറിയിപ്പുകളും മായ്ക്കുക",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "ഒരു പൊതു റൂം ഒരാളിൽ നിന്ന് തുടർച്ചയായി {count} സന്ദേശം മാത്രമേ കാണിക്കൂ, അതിനാൽ ബാക്കിയുള്ളവ നഷ്ടമാകും. ഒരു സമയം കുറച്ചെണ്ണം ഫോർവേഡ് ചെയ്യുക.",
    other:
      "ഒരു പൊതു റൂം ഒരാളിൽ നിന്ന് തുടർച്ചയായി {count} സന്ദേശങ്ങൾ മാത്രമേ കാണിക്കൂ, അതിനാൽ ബാക്കിയുള്ളവ നഷ്ടമാകും. ഒരു സമയം കുറച്ചെണ്ണം ഫോർവേഡ് ചെയ്യുക.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "മെഷ് ബ്രിഡ്ജ് ഓൺ ആണ് · ബ്രിഡ്ജിനപ്പുറം {count} ആൾ",
    other: "മെഷ് ബ്രിഡ്ജ് ഓൺ ആണ് · ബ്രിഡ്ജിനപ്പുറം {count} പേർ",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "പരിധിയിൽ {count} ആൾ",
    other: "പരിധിയിൽ {count} പേർ",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} ഹോപ്പ് അകലെ",
    other: "{count} ഹോപ്പ് അകലെ",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "{count} ദിവസം മുമ്പാണ് ഫീസ് അവസാനം പരിശോധിച്ചത്. അതിനുശേഷം ഈ നാണയശാല ഫീസ് കൂട്ടിയിട്ടുണ്ടെങ്കിൽ, അയയ്ക്കലിന് അൽപം കൂടുതൽ ചെലവായേക്കാം.",
    other:
      "{count} ദിവസം മുമ്പാണ് ഫീസ് അവസാനം പരിശോധിച്ചത്. അതിനുശേഷം ഈ നാണയശാല ഫീസ് കൂട്ടിയിട്ടുണ്ടെങ്കിൽ, അയയ്ക്കലിന് അൽപം കൂടുതൽ ചെലവായേക്കാം.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ബാലൻസ് {count} നാണയശാലയിലായി വിഭജിച്ചിരിക്കുന്നു. അത് ഒന്നിലേക്ക് മാറ്റുക.",
    other: "ബാലൻസ് {count} നാണയശാലകളിലായി വിഭജിച്ചിരിക്കുന്നു. അത് ഒന്നിലേക്ക് മാറ്റുക.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} സ്ഥിരീകരിക്കാത്തത്",
    other: "{count} സ്ഥിരീകരിക്കാത്തവ",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} എന്ന നാണയശാലയിലെ {count} പേയ്‌മെന്റ് ഇതുവരെ തീർപ്പായിട്ടില്ല. നാണയശാല നീക്കം ചെയ്താൽ, അത് ഇനിയും തിരികെ കൊണ്ടുവരുമായിരുന്ന എല്ലാറ്റിനുമൊപ്പം ആ പേയ്‌മെന്റ് ഉപേക്ഷിക്കപ്പെടും.",
    other:
      "{mint} എന്ന നാണയശാലയിലെ {count} പേയ്‌മെന്റുകൾ ഇതുവരെ തീർപ്പായിട്ടില്ല. നാണയശാല നീക്കം ചെയ്താൽ, അവ ഇനിയും തിരികെ കൊണ്ടുവരുമായിരുന്ന എല്ലാറ്റിനുമൊപ്പം ആ പേയ്‌മെന്റുകൾ ഉപേക്ഷിക്കപ്പെടും.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "പണം ചേർക്കാനുള്ള {count} അഭ്യർത്ഥന പേയ്‌മെന്റിനായി കാത്തിരിക്കുന്നു. ആപ്പ് തുറക്കുമ്പോഴെല്ലാം വീണ്ടും പരിശോധിക്കും.",
    other:
      "പണം ചേർക്കാനുള്ള {count} അഭ്യർത്ഥനകൾ പേയ്‌മെന്റിനായി കാത്തിരിക്കുന്നു. ആപ്പ് തുറക്കുമ്പോഴെല്ലാം വീണ്ടും പരിശോധിക്കും.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} വഴി ചെലവാക്കാത്ത {count} നാണയം വീണ്ടെടുത്തു.",
    other: "{mints} വഴി ചെലവാക്കാത്ത {count} നാണയങ്ങൾ വീണ്ടെടുത്തു.",
  },
  "wallet.backup.already_held": {
    one: "കണ്ടെത്തിയ {count} നാണയം ഇതിനകം ഈ വാലറ്റിലുണ്ട്, അതിനാൽ അത് വീണ്ടും കണക്കാക്കിയില്ല.",
    other:
      "കണ്ടെത്തിയ {count} നാണയങ്ങൾ ഇതിനകം ഈ വാലറ്റിലുണ്ട്, അതിനാൽ അവ വീണ്ടും കണക്കാക്കിയില്ല.",
  },
  "wallet.backup.already_spent": {
    one: "{count} നാണയം കണ്ടെത്തി, പക്ഷേ അത് ഇതിനകം ചെലവാക്കിയതാണ്, അതിനാൽ ഒന്നും ക്രെഡിറ്റ് ചെയ്തില്ല. അത് സാധാരണമാണ്: നിങ്ങൾ എപ്പോഴെങ്കിലും ചെലവാക്കിയ ഓരോ നാണയവും നാണയശാല സൂക്ഷിക്കുന്ന രേഖകളിൽ ഇപ്പോഴും കാണും.",
    other:
      "{count} നാണയങ്ങൾ കണ്ടെത്തി, പക്ഷേ അവ ഇതിനകം ചെലവാക്കിയതാണ്, അതിനാൽ ഒന്നും ക്രെഡിറ്റ് ചെയ്തില്ല. അത് സാധാരണമാണ്: നിങ്ങൾ എപ്പോഴെങ്കിലും ചെലവാക്കിയ ഓരോ നാണയവും നാണയശാല സൂക്ഷിക്കുന്ന രേഖകളിൽ ഇപ്പോഴും കാണും.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} നാണയം ഇതിനകം ചെലവാക്കിയതിനാൽ നീക്കം ചെയ്തു.",
    other: "{count} നാണയങ്ങൾ ഇതിനകം ചെലവാക്കിയതിനാൽ നീക്കം ചെയ്തു.",
  },
  "wallet.activity.show_more": {
    one: "{count} എണ്ണം കൂടി കാണിക്കുക",
    other: "{count} എണ്ണം കൂടി കാണിക്കുക",
  },
  "wallet.activity.show_more_a11y": {
    one: "{count} പേയ്‌മെന്റ് കൂടി കാണിക്കുക",
    other: "{count} പേയ്‌മെന്റുകൾ കൂടി കാണിക്കുക",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} സെക്കൻഡ്",
    other: "{count} സെക്കൻഡ്",
  },
  "settings.general.retention_days": {
    one: "{count} ദിവസം",
    other: "{count} ദിവസം",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} / {max} ചേർത്തു",
    other: "{count} / {max} ചേർത്തു",
  },
  "settings.network.relay_limit": {
    one: "നിങ്ങൾക്ക് {count} റിലേ ചേർക്കാം. മറ്റൊന്ന് ചേർക്കാൻ അത് നീക്കം ചെയ്യുക.",
    other: "നിങ്ങൾക്ക് {count} റിലേകൾ ചേർക്കാം. മറ്റൊന്ന് ചേർക്കാൻ ഒരെണ്ണം നീക്കം ചെയ്യുക.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} റേഡിയോ ലിങ്ക് തുറന്നിരിക്കുന്നു",
    other: "{count} റേഡിയോ ലിങ്കുകൾ തുറന്നിരിക്കുന്നു",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} കൈമാറ്റം",
    other: "{count} കൈമാറ്റങ്ങൾ",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} ശതമാനം. സംഭാഷണം തുറക്കുക.",
    other: "{label}, {count} ശതമാനം. സംഭാഷണം തുറക്കുക.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "സമീപത്ത് ഒരാൾ",
    one: "സമീപത്ത് {count} ആൾ",
    other: "സമീപത്ത് {count} പേർ",
  },
};

export const ml = { strings, plurals };

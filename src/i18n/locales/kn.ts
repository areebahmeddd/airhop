// kn: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ಹಿಂದೆ",
  "common.close": "ಮುಚ್ಚಿ",
  "common.cancel": "ರದ್ದುಮಾಡಿ",
  "common.ok": "ಸರಿ",
  "common.done": "ಮುಗಿದಿದೆ",
  "common.continue": "ಮುಂದುವರಿಸಿ",
  "common.try_again": "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  "common.camera_failed": "ಕ್ಯಾಮರಾ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "common.add": "ಸೇರಿಸಿ",
  "common.remove": "ತೆಗೆದುಹಾಕಿ",
  "common.delete": "ಅಳಿಸಿ",
  "common.copy": "ನಕಲಿಸಿ",
  "common.copied": "ನಕಲಿಸಲಾಗಿದೆ",
  "common.share": "ಹಂಚಿಕೊಳ್ಳಿ",
  "common.settings": "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
  "common.on": "ಆನ್",
  "common.off": "ಆಫ್",

  // ---- Dates ----
  "format.today": "ಇಂದು",
  "format.yesterday": "ನಿನ್ನೆ",
  "format.just_now": "ಈಗಷ್ಟೇ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ಚಾಟ್‌ಗಳು",
  "nav.tab.mesh": "ಮೆಶ್",
  "nav.tab.wallet": "ವಾಲೆಟ್",
  "nav.tab.profile": "ನೀವು",
  "a11y.tab.new_peers": "{label}, ಸಮೀಪದಲ್ಲಿ ಹೊಸ ವ್ಯಕ್ತಿ",
  "nav.notifications": "ಅಧಿಸೂಚನೆಗಳು",
  "chat.subtab.channels": "ಚಾನೆಲ್‌ಗಳು",
  "chat.subtab.direct": "ನೇರ",
  "chat.subtab.dms": "ನೇರ ಸಂದೇಶಗಳು",
  "chat.search.placeholder": "ಚಾಟ್‌ಗಳನ್ನು ಹುಡುಕಿ…",
  "chat.search.a11y": "ಚಾಟ್‌ಗಳು ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಹುಡುಕಿ",
  "chat.search.close": "ಹುಡುಕಾಟ ಮುಚ್ಚಿ",
  "chat.search.clear": "ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ",
  "chat.filter.a11y": "ಚಾಟ್‌ಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ",
  "chat.filter.all": "ಎಲ್ಲಾ",
  "chat.filter.unread": "ಓದದ",
  "chat.filter.groups": "ಗುಂಪುಗಳು",
  "chat.filter.verified": "ಪರಿಶೀಲಿತ",
  "chat.filter.nearby": "ಸಮೀಪದ",
  "chat.filter.private": "ಖಾಸಗಿ",
  "chat.filter.none": "ಈ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ಚಾಟ್‌ಗಳಿಲ್ಲ",
  "mesh.view.radar": "ರೇಡಾರ್ ವೀಕ್ಷಣೆ",
  "mesh.view.list": "ಪಟ್ಟಿ ವೀಕ್ಷಣೆ",
  "mesh.view.radar_short": "ರೇಡಾರ್",
  "mesh.view.list_short": "ಪಟ್ಟಿ",

  // ---- Legal document names ----
  "legal.last_updated": "ಕೊನೆಯದಾಗಿ ಅಪ್‌ಡೇಟ್ ಮಾಡಿದ್ದು: {date}",
  "legal.terms": "ಸೇವಾ ನಿಯಮಗಳು",
  "legal.privacy": "ಗೌಪ್ಯತಾ ನೀತಿ",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ಖಾಸಗಿ ಮೆಶ್ ಸಂವಹನ",
  "onboarding.welcome.cta": "ಪ್ರಾರಂಭಿಸಿ",
  "onboarding.welcome.cta_hint": "ಮುಂದುವರಿಯಲು ಕೆಳಗಿನ ನಿಯಮಗಳನ್ನು ಒಪ್ಪಿ",
  "onboarding.welcome.consent_a11y": "ಸೇವಾ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಒಪ್ಪಿ",
  "onboarding.welcome.open_terms": "ಸೇವಾ ನಿಯಮಗಳನ್ನು ತೆರೆಯಿರಿ",
  "onboarding.welcome.open_privacy": "ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ತೆರೆಯಿರಿ",
  "onboarding.welcome.consent":
    "{cta} ಟ್ಯಾಪ್ ಮಾಡುವ ಮೂಲಕ, ನೀವು ನಮ್ಮ {terms} ಮತ್ತು {privacy} ಅನ್ನು ಒಪ್ಪುತ್ತೀರಿ.",
  "onboarding.welcome.transfer": "ಇನ್ನೊಂದು ಫೋನ್‌ನಿಂದ ವರ್ಗಾಯಿಸಿ",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "ನಿಮ್ಮ ಗುರುತನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.identity.body":
    "ಈ ಸಾಧನದಲ್ಲಿ ನಿಮ್ಮ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಕೀಗಳನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ.\nಏನನ್ನೂ ಎಲ್ಲಿಗೂ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.",
  "onboarding.identity.failed_heading": "ನಿಮ್ಮ ಕೀಗಳನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "onboarding.identity.failed_body":
    "ಈ ಸಾಧನವು Airhop ಗೆ ಅವುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲು ಬಿಡಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ನಿಮ್ಮ ಫೋನ್ ಮರುಪ್ರಾರಂಭಿಸಿ Airhop ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ.",
  "onboarding.identity.steps_list_a11y":
    "ಹಂತಗಳು: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519 ಸ್ಥಿರ ಕೀ ಜೋಡಿಯನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.identity.step.ed25519": "Ed25519 ಸಹಿ ಕೀ ಜೋಡಿಯನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.identity.step.keychain": "ಕೀಗಳನ್ನು OS ಕೀಚೈನ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.identity.step.peer_id": "ಪೀರ್ ID ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "ಮೆಶ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು",
  "onboarding.username.peer_id": "ಪೀರ್ ID",
  "onboarding.username.card_full_a11y":
    "ಮೆಶ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು {username}. ಪೀರ್ ID {peerID}. ಅಲ್ಗಾರಿದಮ್: {algorithm}. ಸಂಗ್ರಹಣೆ: {storage}. ಅಗತ್ಯವಿರುವ ಖಾತೆ: {account}.",
  "onboarding.username.explanation":
    "ಈ ಬಳಕೆದಾರಹೆಸರನ್ನು ನಿಮ್ಮ ಸಾರ್ವಜನಿಕ ಕೀಯಿಂದ ನಿಶ್ಚಿತ ರೀತಿಯಲ್ಲಿ ಪಡೆಯಲಾಗಿದೆ. ನಿಮ್ಮ ಪೀರ್ ID ಅನ್ನು ನೋಡುವ ಪ್ರತಿಯೊಂದು ಸಾಧನದಲ್ಲೂ ಇದು ಒಂದೇ ಆಗಿರುತ್ತದೆ.",
  "onboarding.username.cta": "Airhop ಪ್ರವೇಶಿಸಿ",
  "onboarding.username.prop.algorithm": "ಅಲ್ಗಾರಿದಮ್",
  "onboarding.username.prop.storage": "ಸಂಗ್ರಹಣೆ",
  "onboarding.username.prop.storage_value": "OS ಕೀಚೈನ್ ಮಾತ್ರ",
  "onboarding.username.prop.account": "ಅಗತ್ಯವಿರುವ ಖಾತೆ",
  "onboarding.username.prop.account_value": "ಯಾವುದೂ ಇಲ್ಲ",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "ಇನ್ನೊಂದು ಫೋನ್‌ನಿಂದ ವರ್ಗಾಯಿಸಿ",
  "onboarding.transfer.preparing": "ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.transfer.scan_heading": "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಿಂದ ಈ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "onboarding.transfer.step_open": "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಲ್ಲಿ Airhop ತೆರೆಯಿರಿ",
  "onboarding.transfer.step_go": "“{tab}” ಟ್ಯಾಬ್‌ಗೆ ಹೋಗಿ, ನಂತರ “{row}” ಆಯ್ಕೆಮಾಡಿ",
  "onboarding.transfer.step_scan": "ಅದನ್ನು ಈ ಕೋಡ್ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ",
  "onboarding.transfer.network_note":
    "ಎರಡೂ ಫೋನ್‌ಗಳು ಒಂದೇ ವೈ-ಫೈ ಅಥವಾ ಹಾಟ್‌ಸ್ಪಾಟ್‌ನಲ್ಲಿರಬೇಕು. ಏನೂ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಗುವುದಿಲ್ಲ.",
  "onboarding.transfer.qr_a11y":
    "ವರ್ಗಾವಣೆ ಕೋಡ್. ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಲ್ಲಿರುವ Airhop ಮೂಲಕ ಇದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "onboarding.transfer.offline_title": "ವೈ-ಫೈಗೆ ಸಂಪರ್ಕಿಸಿ",
  "onboarding.transfer.offline_body":
    "ಎರಡೂ ಫೋನ್‌ಗಳನ್ನು ಒಂದೇ ವೈ-ಫೈಗೆ ಸಂಪರ್ಕಿಸಿ, ಅಥವಾ ಒಂದರಲ್ಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್ ಆನ್ ಮಾಡಿ ಇನ್ನೊಂದರಿಂದ ಅದಕ್ಕೆ ಸೇರಿ. ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿಲ್ಲ.",
  "onboarding.transfer.incoming": "ವರ್ಗಾಯಿಸಲಾಗುತ್ತಿದೆ: {name}",
  "onboarding.transfer.confirm_title": "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್ ನೋಡಿ",
  "onboarding.transfer.confirm_body":
    "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್ ಇದೇ ಪದಗಳನ್ನು ತೋರಿಸಬೇಕು. ಅದು ಬೇರೆ ಪದಗಳನ್ನು ತೋರಿಸಿದರೆ, ಅಥವಾ ಏನನ್ನೂ ತೋರಿಸದಿದ್ದರೆ, ರದ್ದುಮಾಡಿ.",
  "onboarding.transfer.confirm_cta": "ಹೊಂದಿಕೆಯಾಗುತ್ತವೆ",
  "onboarding.transfer.waiting_old": "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಲ್ಲಿ “{action}” ಟ್ಯಾಪ್ ಮಾಡಿ",
  "onboarding.transfer.receiving": "ಸ್ವೀಕರಿಸಲಾಗುತ್ತಿದೆ {percent}%",
  "onboarding.transfer.saving": "ಈ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.transfer.releasing": "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಲ್ಲಿ ಮುಗಿಸಲಾಗುತ್ತಿದೆ",
  "onboarding.transfer.keep_open": "ಇದು ಮುಗಿಯುವವರೆಗೆ ಎರಡೂ ಫೋನ್‌ಗಳಲ್ಲಿ ಆ್ಯಪ್ ತೆರೆದಿಡಿ.",
  "onboarding.transfer.check_title": "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್ ನೋಡಿ",
  "onboarding.transfer.check_body":
    "ಎಲ್ಲವೂ ಈ ಫೋನ್‌ನಲ್ಲಿದೆ. ಮುಂದುವರಿಯುವ ಮೊದಲು, ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್ ತನ್ನನ್ನು ಪೂರ್ತಿ ಅಳಿಸಲಾಗಿದೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ, ಅಥವಾ ಅದರಲ್ಲಿ “ಈ ಫೋನ್ ಪೂರ್ತಿ ಅಳಿಸಿ” ಆಯ್ಕೆಮಾಡಿ.",
  "onboarding.transfer.failed_title": "ವರ್ಗಾವಣೆ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ",
  "onboarding.transfer.failed_canceled":
    "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಲ್ಲಿ ವರ್ಗಾವಣೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ಇಲ್ಲಿ ಏನನ್ನೂ ಉಳಿಸಲಾಗಿಲ್ಲ.",
  "onboarding.transfer.failed_interrupted":
    "ಫೋನ್‌ಗಳ ನಡುವಿನ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿತು. ಇಲ್ಲಿ ಏನನ್ನೂ ಉಳಿಸಲಾಗಿಲ್ಲ.",
  "onboarding.transfer.failed_storage":
    "ಬಂದದ್ದನ್ನು ಈ ಫೋನ್‌ಗೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಏನನ್ನೂ ಇರಿಸಿಕೊಳ್ಳಲಾಗಿಲ್ಲ.",
  "onboarding.transfer.failed_incompatible":
    "ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಲ್ಲಿ Airhop ನ ಹೊಸ ಆವೃತ್ತಿ ಇದೆ. ಈ ಫೋನ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "onboarding.transfer.failed_unavailable":
    "ಈ ಫೋನ್‌ಗೆ ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್ ಸಂಪರ್ಕ ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop ಗೆ ಸ್ವಾಗತ!",
  "onboarding.hello.p1":
    "Airhop ಅನ್ನು bitchat ನ ಮೇಲೆ ಸ್ವತಂತ್ರ, ಮುಕ್ತ ಮೂಲದ ಸೈಡ್ ಪ್ರಾಜೆಕ್ಟ್ ಆಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ. ಇದು bitchat ಪ್ರಾಜೆಕ್ಟ್‌ನೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ ಅಥವಾ ಅದರಿಂದ ಅನುಮೋದಿತವಾಗಿಲ್ಲ, ಮತ್ತು ಈಗಿರುವ ಯಾವುದೇ ಆ್ಯಪ್ ಅಥವಾ ಸೇವೆಯ ಸೋಗು ಅಲ್ಲ, ನಾನು ನಿರ್ಮಿಸಿ ಸಮುದಾಯದೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ಇಷ್ಟಪಡುವ ಒಂದು ಕೆಲಸ ಅಷ್ಟೇ.",
  "onboarding.hello.p2":
    "ಇದು ಮೊದಲ iOS ಮತ್ತು Android ಬಿಡುಗಡೆ, ಹಾಗಾಗಿ ನಾನು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿದ್ದರೂ, ನಿಮಗೆ ಕೆಲವು ದೋಷಗಳು ಎದುರಾಗಬಹುದು. ಹಾಗಾದರೆ, ಅಥವಾ ನಿಮಗೆ ಯಾವುದಾದರೂ ವೈಶಿಷ್ಟ್ಯದ ಆಲೋಚನೆ ಇದ್ದರೆ, ನಿಮ್ಮಿಂದ ಕೇಳಲು ನಾನು ಇಷ್ಟಪಡುತ್ತೇನೆ. {github} ನಲ್ಲಿ ಇಶ್ಯೂ ತೆರೆಯಿರಿ ಅಥವಾ {email} ವಿಳಾಸಕ್ಕೆ ನನಗೆ ಇಮೇಲ್ ಕಳುಹಿಸಿ.",
  "onboarding.hello.p3":
    "Airhop ನಿಮಗೆ ಉಪಯುಕ್ತವಾಗಿದ್ದರೆ, {github} ನಲ್ಲಿ ಒಂದು ಸ್ಟಾರ್ ಅಥವಾ {store} ನಲ್ಲಿ ವಿಮರ್ಶೆ ನೀಡುವುದನ್ನು ಪರಿಗಣಿಸಿ. ಇದು ಹೆಚ್ಚು ಜನರು ಈ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಕಂಡುಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಪ್ರಯತ್ನಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ನಿಮ್ಮ ಫೋನ್ ಕೇಳುವ ಮೊದಲು",
  "onboarding.primer.lede":
    "ಪ್ರತಿಯೊಂದೂ ಏನು ಮಾಡುತ್ತದೆ, ಮತ್ತು ಏನು ಮಾಡುವುದಿಲ್ಲ ಎಂಬುದು ಇಲ್ಲಿದೆ.",
  "onboarding.primer.bluetooth.title": "ಬ್ಲೂಟೂತ್",
  "onboarding.primer.bluetooth.body":
    "ಸಮೀಪದ ಸಾಧನಗಳನ್ನು ಹುಡುಕುತ್ತದೆ ಮತ್ತು ಅವುಗಳ ನಡುವೆ ಸಂದೇಶಗಳನ್ನು ರವಾನಿಸುತ್ತದೆ. ಇದು ಮೆಶ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "onboarding.primer.location.title": "ಸ್ಥಳ",
  "onboarding.primer.location.body":
    "ಬೀದಿಯಿಂದ ಪ್ರದೇಶದವರೆಗೆ, ಸಮೀಪದ ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳಿಗೆ ನಿಮ್ಮನ್ನು ಸೇರಿಸುತ್ತದೆ. Airhop ನಿಮ್ಮನ್ನು ಎಂದಿಗೂ ಟ್ರ್ಯಾಕ್ ಮಾಡುವುದಿಲ್ಲ, ಮತ್ತು ನಿಮ್ಮ ನಿಖರ ಸ್ಥಳ ಎಂದಿಗೂ ನಿಮ್ಮ ಸಾಧನದಿಂದ ಹೊರಹೋಗುವುದಿಲ್ಲ.",
  "onboarding.primer.notifications.title": "ಅಧಿಸೂಚನೆಗಳು",
  "onboarding.primer.notifications.body":
    "ಆ್ಯಪ್ ಮುಚ್ಚಿದ್ದರೂ ಹೊಸ ಸಂದೇಶಗಳ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪಡೆಯಿರಿ. ಅಧಿಸೂಚನೆಗಳನ್ನು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಸ್ಥಳೀಯವಾಗಿ ರಚಿಸಲಾಗುತ್ತದೆ, ಯಾವುದೇ ಸರ್ವರ್ ಒಳಗೊಳ್ಳದೆ.",
  "onboarding.primer.footnote":
    "ನೀವು ಬೇಡ ಎನ್ನಬಹುದು. ಸಂದೇಶಗಳು ಆಗಲೂ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಗುತ್ತವೆ, ಮತ್ತು ನೀವು ನಂತರ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ನಿರ್ಧಾರ ಬದಲಾಯಿಸಬಹುದು.",
  "onboarding.primer.cta_a11y": "ಅನುಮತಿ ವಿನಂತಿಗಳಿಗೆ ಮುಂದುವರಿಸಿ",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ಬ್ಲೂಟೂತ್ ಪ್ರವೇಶ",
  "permission.bluetooth.purpose": "ಮೆಶ್ ಮೂಲಕ ಸಮೀಪದ ಸಾಧನಗಳನ್ನು ಹುಡುಕಲು",
  "permission.location.label": "ಸ್ಥಳ ಪ್ರವೇಶ",
  "permission.location.purpose": "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಾಚೆಗಿನ ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳನ್ನು ತಲುಪಲು",
  "permission.open_settings": "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ",
  "permission.not_now": "ಈಗ ಬೇಡ",
  "permission.blocked_title": "{label} ಆಫ್ ಆಗಿದೆ",
  "permission.blocked_body": "{purpose} ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಇದನ್ನು ಆನ್ ಮಾಡಿ.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "ಏನೋ ತಪ್ಪಾಗಿದೆ",
  "error.boundary.body":
    "Airhop ಅನಿರೀಕ್ಷಿತ ಸಮಸ್ಯೆಯನ್ನು ಎದುರಿಸಿತು ಮತ್ತು ತೋರಿಸುತ್ತಿದ್ದುದನ್ನು ನಿಲ್ಲಿಸಬೇಕಾಯಿತು.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ನಿಮ್ಮ ಕೀಗಳನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "launch.keys_unreadable_body":
    "ನಿಮ್ಮ ಫೋನ್ Airhop ನ ಕೀಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಲಿಲ್ಲ. ಫೋನ್ ಅನ್‌ಲಾಕ್ ಮಾಡಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "launch.start_over": "ಪೂರ್ತಿ ಅಳಿಸಿ ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
  "launch.start_over_confirm_title": "ಈ ಫೋನ್ ಪೂರ್ತಿ ಅಳಿಸಬೇಕೇ?",
  "launch.start_over_confirm_body":
    "ಈ ಫೋನ್‌ನಲ್ಲಿರುವ ನಿಮ್ಮ ಗುರುತು, ಸಂದೇಶಗಳು, ಸಂಪರ್ಕಗಳು ಮತ್ತು ವಾಲೆಟ್ ನಾಶವಾಗುತ್ತವೆ, ಮತ್ತು ನೀವು ಹೊಸ ವ್ಯಕ್ತಿಯಾಗಿ ಮತ್ತೆ ಪ್ರಾರಂಭಿಸುತ್ತೀರಿ. ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",

  // ---- App lock ----
  "lock.title": "Airhop ಲಾಕ್ ಆಗಿದೆ",
  "lock.body": "ನಿಮ್ಮ ಫೋನ್‌ನ ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಬಳಸಿ ಇದನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ.",
  "lock.unlock": "ಅನ್‌ಲಾಕ್ ಮಾಡಿ",
  "lock.auth_prompt": "Airhop ತೆರೆಯಲು ಇದು ನೀವೇ ಎಂದು ದೃಢೀಕರಿಸಿ",

  // ---- Chats: channel list ----
  "chat.channels.default": "ಡೀಫಾಲ್ಟ್ ಚಾನೆಲ್‌ಗಳು",
  "chat.channels.yours": "ನಿಮ್ಮ ಚಾನೆಲ್‌ಗಳು",
  "chat.channels.none": "ಇನ್ನೂ ಚಾನೆಲ್‌ಗಳಿಲ್ಲ",
  "chat.channels.none_hint": "ಸೇರಲು ಅಥವಾ ಒಂದನ್ನು ರಚಿಸಲು ಮೇಲಿನ {plus} ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "chat.channels.none_desc":
    "ಇನ್ನೂ ಚಾನೆಲ್‌ಗಳಿಲ್ಲ. ಸೇರಲು ಅಥವಾ ಒಂದನ್ನು ರಚಿಸಲು ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ ಸೇರಿಸುವ ಬಟನ್ ಬಳಸಿ.",
  "chat.channels.show_fewer": "ಕಡಿಮೆ ಡೀಫಾಲ್ಟ್ ಚಾನೆಲ್‌ಗಳನ್ನು ತೋರಿಸಿ",
  "chat.channels.show_less": "ಕಡಿಮೆ ತೋರಿಸಿ",
  "chat.channels.info": "ಚಾನೆಲ್ ಮಾಹಿತಿ",
  "chat.channels.pin": "ಚಾನೆಲ್ ಪಿನ್ ಮಾಡಿ",
  "chat.channels.unpin": "ಚಾನೆಲ್ ಅನ್‌ಪಿನ್ ಮಾಡಿ",
  "chat.channels.mute": "ಚಾನೆಲ್ ಮ್ಯೂಟ್ ಮಾಡಿ",
  "chat.channels.unmute": "ಚಾನೆಲ್ ಅನ್‌ಮ್ಯೂಟ್ ಮಾಡಿ",
  "chat.channels.leave": "ಚಾನೆಲ್ ತೊರೆಯಿರಿ",
  "chat.channels.leave_confirm": "ತೊರೆಯಿರಿ",
  "chat.channels.clear_body":
    "{name} ಚಾನೆಲ್‌ನ ಎಲ್ಲಾ ಸಂದೇಶಗಳನ್ನು ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.channels.leave_body":
    "{name} ತೊರೆಯಬೇಕೇ? ಅದರ ಸಂದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸುವುದನ್ನು ನೀವು ನಿಲ್ಲಿಸುತ್ತೀರಿ, ಮತ್ತು ಅದರ ಇತಿಹಾಸವನ್ನು ಈ ಸಾಧನದಿಂದ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.",
  "chat.channels.more_options": "ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು: {name}",
  "chat.channels.row_hint": "ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳಿಗಾಗಿ ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ ಹಿಡಿದುಕೊಳ್ಳಿ",
  "chat.channels.teleported_tag": "{level}  ·  ದೂರದಿಂದ",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ",
  "chat.dm.remove_contact": "ಸಂಪರ್ಕ ತೆಗೆದುಹಾಕಿ",
  "chat.dm.block": "ಈ ವ್ಯಕ್ತಿಯನ್ನು ನಿರ್ಬಂಧಿಸಿ",
  "chat.dm.block_confirm": "ನಿರ್ಬಂಧಿಸಿ",
  "chat.dm.delete": "ಚಾಟ್ ಅಳಿಸಿ",
  "chat.dm.delete_body":
    "ಇದು ಸಂಭಾಷಣೆಯನ್ನು ನಿಮ್ಮ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕುತ್ತದೆ ಮತ್ತು ಅದರ ಸಂದೇಶಗಳನ್ನು ಅಳಿಸುತ್ತದೆ. ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತದೆ, ಮತ್ತು ಅವರಿಂದ ಬರುವ ಹೊಸ ಸಂದೇಶವು ಹೊಸ ಚಾಟ್ ಆರಂಭಿಸುತ್ತದೆ.",
  "chat.dm.in_range": "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ",
  "chat.dm.row_hint": "ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳಿಗಾಗಿ ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ ಹಿಡಿದುಕೊಳ್ಳಿ",
  "chat.dm.none": "ನೇರ ಸಂದೇಶಗಳಿಲ್ಲ",
  "chat.dm.none_desc":
    "“ಮೆಶ್” ಟ್ಯಾಬ್‌ಗೆ ಹೋಗಿ ಮತ್ತು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ನೇರ ಸಂದೇಶ ಆರಂಭಿಸಲು ಒಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "chat.dm.contact_info": "ಸಂಪರ್ಕದ ಮಾಹಿತಿ",
  "chat.group.info": "ಗುಂಪಿನ ಮಾಹಿತಿ",
  "chat.dm.pin": "ಚಾಟ್ ಪಿನ್ ಮಾಡಿ",
  "chat.dm.unpin": "ಚಾಟ್ ಅನ್‌ಪಿನ್ ಮಾಡಿ",
  "chat.dm.mute": "ಚಾಟ್ ಮ್ಯೂಟ್ ಮಾಡಿ",
  "chat.dm.unmute": "ಚಾಟ್ ಅನ್‌ಮ್ಯೂಟ್ ಮಾಡಿ",
  "chat.dm.clear_body":
    "{name} ಅವರೊಂದಿಗಿನ ಎಲ್ಲಾ ಸಂದೇಶಗಳನ್ನು ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.dm.remove_contact_body":
    "{name} ಅವರನ್ನು ತೆಗೆದುಹಾಕಬೇಕೇ? ಇದು ಸಂಭಾಷಣೆಯನ್ನು ಅಳಿಸುತ್ತದೆ ಮತ್ತು ಸಂಪರ್ಕವನ್ನು ಮರೆಯುತ್ತದೆ. ಅವರು ಮತ್ತೆ ಸಂದೇಶ ಕಳುಹಿಸಿದರೆ ಈಗಲೂ ನಿಮ್ಮನ್ನು ತಲುಪಬಹುದು.",
  "chat.dm.block_body":
    "{name} ಅವರನ್ನು ನಿರ್ಬಂಧಿಸಬೇಕೇ? ಅವರು ಸಮೀಪದಲ್ಲಿದ್ದರೂ, ನೀವು ಅವರನ್ನು “ಮೆಶ್” ಟ್ಯಾಬ್‌ನಲ್ಲಿ ನೋಡುವುದಿಲ್ಲ ಅಥವಾ ಅವರಿಂದ ಸಂದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.",
  "chat.dm.more_options": "ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು: {name}",
  "chat.dm.remove_contact_short": "ಸಂಪರ್ಕ ತೆಗೆದುಹಾಕಿ",
  "chat.dm.block_short": "ಸಂಪರ್ಕ ನಿರ್ಬಂಧಿಸಿ",
  "chat.dm.signing_key_refused":
    "ಯಾರೋ {name} ಅವರದ್ದು ಎಂದು ಬೇರೆ ಕೀ ತೋರಿಸಿದರು, ಮತ್ತು Airhop ಅದನ್ನು ನಿರಾಕರಿಸಿತು. ಈ ಚಾಟ್ ಈಗಾಗಲೇ ಇದ್ದ ಕೀಯನ್ನೇ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ.",
  "chat.dm.delete_short": "ಚಾಟ್ ಅಳಿಸಿ",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "ಸಂದೇಶಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ",
  "chat.clear_confirm": "ತೆರವುಗೊಳಿಸಿ",
  "chat.group_badge": "ಗುಂಪು",
  "chat.more": "ಇನ್ನಷ್ಟು",
  "chat.no_messages": "ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ಡ್ರಾಫ್ಟ್: {draft}",
  "chat.presence.nearby_none": "ಸಮೀಪದಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ",
  "chat.presence.active_none": "ಯಾರೂ ಸಕ್ರಿಯರಾಗಿಲ್ಲ",
  "chat.you": "ನೀವು",
  "chat.a11y.channel": "ಚಾನೆಲ್ {name}",
  "chat.a11y.group": "ಗುಂಪು {name}",
  "chat.a11y.muted": "ಮ್ಯೂಟ್ ಆಗಿದೆ",
  "chat.a11y.pinned": "ಪಿನ್ ಮಾಡಲಾಗಿದೆ",
  "chat.pin_limit": "ನೀವು ಗರಿಷ್ಠ {max} ಚಾಟ್‌ಗಳನ್ನು ಪಿನ್ ಮಾಡಬಹುದು",
  "chat.pin_limit_body": "ಜಾಗ ಮಾಡಲು ಒಂದನ್ನು ಅನ್‌ಪಿನ್ ಮಾಡಿ.",

  // ---- Chats: start something new ----
  "chat.new.title": "ಹೊಸದನ್ನು ಆರಂಭಿಸಿ",
  "chat.new.channel": "ಖಾಸಗಿ ಚಾನೆಲ್ ರಚಿಸಿ",
  "chat.new.channel_label": "ಖಾಸಗಿ ಚಾನೆಲ್",
  "chat.new.channel_desc":
    "ಲಿಂಕ್ ಇರುವ ಯಾರಾದರೂ ಸೇರಬಹುದಾದ ರೂಮ್. ಒಂದನ್ನು ರಚಿಸಿ, ಅಥವಾ ನಿಮಗೆ ಕಳುಹಿಸಿದ ಲಿಂಕ್ ಮೂಲಕ ಸೇರಿ.",
  "chat.new.group": "ಖಾಸಗಿ ಗುಂಪು ರಚಿಸಿ",
  "chat.new.group_label": "ಖಾಸಗಿ ಗುಂಪು",
  "chat.new.group_desc":
    "ನಿರ್ದಿಷ್ಟ ಜನರನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಗರಿಷ್ಠ 64. ಬ್ಲೂಟೂತ್ ಮೂಲಕ, ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಆನ್ ಇದ್ದಾಗ ಅದರ ಮೂಲಕವೂ.",
  "chat.new.place": "geohash ಮೂಲಕ ಒಂದು ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ",
  "chat.new.place_label": "ಒಂದು ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ",
  "chat.new.place_desc": "ಯಾವುದೇ ಸ್ಥಳದ ಸ್ಥಳ ಚಾನೆಲ್ ಅನ್ನು ಅದರ geohash ಮೂಲಕ ತೆರೆಯಿರಿ.",
  "chat.new.reach": "ವ್ಯಾಪ್ತಿ",
  "chat.new.reach_internet": "ಸದಸ್ಯರನ್ನು ಬ್ಲೂಟೂತ್ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪುತ್ತದೆ.",
  "chat.new.reach_mesh": "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಅಲ್ಲ.",
  "chat.new.reach_internet_desc":
    "ಸದಸ್ಯರನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕವೂ ತಲುಪುತ್ತದೆ. ಚಾನೆಲ್ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂದು ರಿಲೇಗಳು ನೋಡಬಹುದು, ಆದರೆ ಅದರ ಸಂದೇಶಗಳನ್ನು ಅಥವಾ ಅದರಲ್ಲಿ ಯಾರಿದ್ದಾರೆ ಎಂಬುದನ್ನು ಎಂದಿಗೂ ನೋಡಲಾರವು.",
  "chat.new.reach_mesh_desc":
    "ಸ್ಥಳೀಯ ಮೆಶ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಅತ್ಯಂತ ಖಾಸಗಿ, ಏನೂ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಿಂದ ಹೊರಹೋಗುವುದಿಲ್ಲ.",
  "chat.new.join_link": "ಆಹ್ವಾನ ಲಿಂಕ್ ಮೂಲಕ ಖಾಸಗಿ ಚಾನೆಲ್‌ಗೆ ಸೇರಿ",
  "chat.new.back_to_chooser": "ಆಯ್ಕೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
  "chat.new.create_channel": "ಚಾನೆಲ್ ರಚಿಸಿ",
  "chat.new.name_required": "ಮೊದಲು ಚಾನೆಲ್ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
  "chat.new.name_taken": "ಆ ಹೆಸರು ಈಗಾಗಲೇ ಬಳಕೆಯಲ್ಲಿದೆ",
  "chat.new.create": "ರಚಿಸಿ",
  "chat.new.e2ee":
    "ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿದೆ. ಸದಸ್ಯರು ಮಾತ್ರ ಸಂದೇಶಗಳನ್ನು ಓದಬಹುದು.",
  "chat.new.invite_only":
    "ಆಹ್ವಾನದ ಮೂಲಕ ಮಾತ್ರ. ನೀವು ಲಿಂಕ್ ಹಂಚಿಕೊಳ್ಳುವ ಯಾರಾದರೂ ಸೇರಬಹುದು. ಇದು ಇತರ ಎಲ್ಲರಿಂದ, ಸಮೀಪದ ಜನರಿಂದಲೂ, ಮರೆಯಾಗಿರುತ್ತದೆ.",
  "chat.new.name_exists": "ಈ ಹೆಸರಿನ ಚಾನೆಲ್ ಈಗಾಗಲೇ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ.",
  "chat.new.reach_bluetooth_chip": "ಬ್ಲೂಟೂತ್ ಮಾತ್ರ",
  "chat.new.reach_internet_chip": "ಬ್ಲೂಟೂತ್ + ಇಂಟರ್ನೆಟ್",
  "chat.new.have_link": "ಆಹ್ವಾನ ಲಿಂಕ್ ಮೂಲಕ ಸೇರಿ",

  // ---- Chats: join by link ----
  "chat.join.title": "ಲಿಂಕ್ ಮೂಲಕ ಸೇರಿ",
  "chat.join.not_airhop": "ಅದು Airhop ಲಿಂಕ್ ಅಲ್ಲ.",
  "chat.join.reach_internet": "ಸದಸ್ಯರನ್ನು ಬ್ಲೂಟೂತ್ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪುತ್ತದೆ.",
  "chat.join.reach_mesh": "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.",
  "chat.join.contact_card":
    "ಸಂಪರ್ಕ ಕೋಡ್. ಅವರನ್ನು ನಿಮ್ಮ ಸಂಪರ್ಕಗಳಿಗೆ ಸೇರಿಸುತ್ತದೆ ಮತ್ತು ಚಾಟ್ ತೆರೆಯುತ್ತದೆ.",
  "chat.join.unverified": "ಆ ಲಿಂಕ್ ಅನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "chat.join.unverified_body":
    "ಸಂಪರ್ಕ ಕೋಡ್ ತನ್ನದೇ ಕೀಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ. ಹೊಸದೊಂದನ್ನು ಕಳುಹಿಸಲು ಅವರನ್ನು ಕೇಳಿ.",
  "chat.join.paste": "ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ನಿಂದ ಅಂಟಿಸಿ",
  "chat.join.join": "ಸೇರಿ",
  "chat.join.public_channel":
    "ಸಾರ್ವಜನಿಕ ಚಾನೆಲ್ {name}. ಸಮೀಪದ ಯಾರಾದರೂ ಇದನ್ನು ಓದಬಹುದು.",
  "chat.join.private_channel": "ಖಾಸಗಿ ಚಾನೆಲ್ {name}. {reach}",
  "chat.join.dm_with": "{name} ಅವರೊಂದಿಗೆ ನೇರ ಸಂದೇಶ.",
  "chat.join.joined_as": "{name} ಆಗಿ ಸೇರಿದ್ದೀರಿ",
  "chat.join.name_clash_body":
    "ನೀವು ಈಗಾಗಲೇ ಬೇರೆ {name} ಚಾನೆಲ್‌ನಲ್ಲಿದ್ದೀರಿ. ಚಾನೆಲ್ ಹೆಸರುಗಳು ಕೇವಲ ಲೇಬಲ್‌ಗಳು, ಆದ್ದರಿಂದ ಈ ಆಹ್ವಾನ ತನ್ನದೇ ಚಾನೆಲ್ ತೆರೆಯಿತು ಮತ್ತು ನೀವು ಇದ್ದ ಚಾನೆಲ್‌ಗೆ ಏನೂ ಆಗಿಲ್ಲ.",
  "chat.join.paste_hint":
    "Airhop ಲಿಂಕ್ airhop:// ನಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ಒಂದನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ, ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿದ ಲಿಂಕ್ ಇಲ್ಲಿ ತುಂಬಿದ್ದನ್ನು ಒಮ್ಮೆ ನೋಡಿ.",
  "chat.join.key_note":
    "ಖಾಸಗಿ ಚಾನೆಲ್ ಆಹ್ವಾನವು ಕೀಯನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೇರುವುದು ತಕ್ಷಣ ಆಗುತ್ತದೆ ಮತ್ತು ಬೇರೆ ಯಾರನ್ನೂ ಏನೂ ಕೇಳಲಾಗುವುದಿಲ್ಲ.",
  "chat.join.offline_note":
    "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಲಿಂಕ್ ಅನ್ನು ಈ ಸಾಧನದಲ್ಲೇ ಓದಲಾಗುತ್ತದೆ, ಮತ್ತು ಚಾನೆಲ್ ಅದನ್ನು ರಚಿಸಿದವರು ಹೊಂದಿಸಿದಂತೆ ತಲುಪುತ್ತದೆ.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ಆ ಕೋಶವನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "chat.jump.title": "ಒಂದು ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ",
  "chat.jump.globe": "ಗ್ಲೋಬ್‌ನಲ್ಲಿ ಆಯ್ಕೆಮಾಡಿ",
  "chat.jump.globe_note": "ಯಾವುದೇ ಸ್ಥಳಕ್ಕೆ ತಿರುಗಿಸಿ. ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "chat.jump.saved": "ಉಳಿಸಿದ ಸ್ಥಳಗಳು",
  "chat.jump.nearby": "ಸಮೀಪದ",
  "chat.jump.anywhere":
    "ಯಾವುದೇ ಸ್ಥಳದ ಸಾರ್ವಜನಿಕ ಸ್ಥಳ ಚಾನೆಲ್ ತೆರೆಯಿರಿ, ನೀವು ಇಲ್ಲದ ಸ್ಥಳದ್ದೂ ಕೂಡ.",
  "chat.jump.geohash_note":
    "ಅದರ geohash ನಮೂದಿಸಿ. ಆ ಕೋಶದೊಳಗೆ ಸ್ಥಳ ಹೊಂದಿರುವ ಎಲ್ಲರೂ ಆ ಚಾನೆಲ್ ಅನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "chat.jump.teleport_note":
    "ನೀವು ಸಮೀಪದವರಾಗಿ ಅಲ್ಲ, ದೂರದಿಂದ ಸೇರಿದವರಾಗಿ ಕಾಣಿಸುತ್ತೀರಿ. ಇದು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಮಾತ್ರ ತಲುಪುತ್ತದೆ.",
  "chat.jump.level_cell": "{level} ಕೋಶ",
  "chat.jump.already_here":
    "ನೀವು ಈಗಾಗಲೇ ಇಲ್ಲಿದ್ದೀರಿ. “ಹೋಗಿ” ನಿಮ್ಮ {name} ಚಾನೆಲ್ ಅನ್ನು ತೆರೆಯುತ್ತದೆ.",
  "chat.jump.dir.n": "ಉ",
  "chat.jump.dir.ne": "ಉ-ಪೂ",
  "chat.jump.dir.e": "ಪೂ",
  "chat.jump.dir.se": "ದ-ಪೂ",
  "chat.jump.dir.s": "ದ",
  "chat.jump.dir.sw": "ದ-ಪ",
  "chat.jump.dir.w": "ಪ",
  "chat.jump.dir.nw": "ಉ-ಪ",
  "chat.jump.open_n": "ಉತ್ತರದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_ne": "ಈಶಾನ್ಯದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_e": "ಪೂರ್ವದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_se": "ಆಗ್ನೇಯದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_s": "ದಕ್ಷಿಣದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_sw": "ನೈಋತ್ಯದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_w": "ಪಶ್ಚಿಮದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_nw": "ವಾಯವ್ಯದ ಕೋಶವನ್ನು ತೆರೆಯಿರಿ",
  "chat.jump.open_place": "{name} ತೆರೆಯಿರಿ",
  "chat.jump.remove_place": "ಉಳಿಸಿದ ಸ್ಥಳಗಳಿಂದ {name} ತೆಗೆದುಹಾಕಿ",
  "chat.jump.go": "ಹೋಗಿ",
  "chat.jump.how":
    "geohash ಹುಡುಕಲು: ಸ್ಥಳ ಚಾನೆಲ್ ತೆರೆಯಿರಿ > ಅದರ ಹೆಸರನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ > ಅಲ್ಲಿಂದ ಅದನ್ನು ನಕಲಿಸಿ.",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ · ಜೂಮ್ ಮಾಡಲು ಪಿಂಚ್ ಮಾಡಿ · ಕೇಂದ್ರೀಕರಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.globe.zoom_in": "ಕೋಶ ಆಯ್ಕೆಮಾಡಲು ಜೂಮ್ ಇನ್ ಮಾಡಿ",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} ಕೋಶಕ್ಕೆ ಹೋಗಿ",
  "chat.globe.larger": "ದೊಡ್ಡ ಕೋಶ",
  "chat.globe.smaller": "ಚಿಕ್ಕ ಕೋಶ",
  "chat.globe.label": "ಗ್ಲೋಬ್, ಕೇಂದ್ರದಲ್ಲಿ {cell}",
  "chat.globe.adjust": "ಕೋಶದ ಗಾತ್ರ ಬದಲಿಸಲು ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸ್ವೈಪ್ ಮಾಡಿ",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "ಎಲ್ಲಾ ಸದಸ್ಯರನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಅವರು ಸಮೀಪದಲ್ಲಿರುವಾಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "chat.group.you_were_added": "ನಿಮ್ಮನ್ನು {name} ಗುಂಪಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.",
  "chat.timer.you_set_1": "ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 1 ದಿನಕ್ಕೆ ಹೊಂದಿಸಿದ್ದೀರಿ",
  "chat.timer.you_set_7": "ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 7 ದಿನಗಳಿಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ",
  "chat.timer.you_set_30": "ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 30 ದಿನಗಳಿಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ",
  "chat.timer.you_off": "ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು ಆಫ್ ಮಾಡಿದ್ದೀರಿ",
  "chat.timer.you_set_local_1":
    "ಈ ಫೋನ್‌ನಲ್ಲಿ ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 1 ದಿನಕ್ಕೆ ಹೊಂದಿಸಿದ್ದೀರಿ",
  "chat.timer.you_set_local_7":
    "ಈ ಫೋನ್‌ನಲ್ಲಿ ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 7 ದಿನಗಳಿಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ",
  "chat.timer.you_set_local_30":
    "ಈ ಫೋನ್‌ನಲ್ಲಿ ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 30 ದಿನಗಳಿಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ",
  "chat.timer.you_off_local": "ಈ ಫೋನ್‌ನಲ್ಲಿ ನೀವು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು ಆಫ್ ಮಾಡಿದ್ದೀರಿ",
  "chat.timer.peer_set_1": "{name} ಅವರು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 1 ದಿನಕ್ಕೆ ಹೊಂದಿಸಿದ್ದಾರೆ",
  "chat.timer.peer_set_7": "{name} ಅವರು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 7 ದಿನಗಳಿಗೆ ಹೊಂದಿಸಿದ್ದಾರೆ",
  "chat.timer.peer_set_30":
    "{name} ಅವರು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು 30 ದಿನಗಳಿಗೆ ಹೊಂದಿಸಿದ್ದಾರೆ",
  "chat.timer.peer_off": "{name} ಅವರು ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳನ್ನು ಆಫ್ ಮಾಡಿದ್ದಾರೆ",
  "chat.timer.sheet_shared":
    "ಇನ್ನು ಮುಂದೆ ಕಳುಹಿಸುವ ಸಂದೇಶಗಳಿಗೆ, ಎರಡೂ ಫೋನ್‌ಗಳಲ್ಲಿ. ಪ್ರತಿಯೊಂದೂ ಕಳುಹಿಸಿದವರ ಫೋನ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿದ ಸಮಯದಿಂದ, ಮತ್ತು ಇನ್ನೊಂದರಲ್ಲಿ ಮೊದಲು ಓದಿದ ಸಮಯದಿಂದ ಎಣಿಕೆ ಆರಂಭಿಸುತ್ತದೆ. ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ತಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.timer.sheet_pending":
    "ಈ ಫೋನ್‌ನಲ್ಲಿ ಹೊಂದಿಸಲಾಗಿದೆ. ಮುಂದಿನ ಬಾರಿ ನೀವು ಸಂಪರ್ಕಗೊಂಡಾಗ ಇದು {name} ಅವರನ್ನು ತಲುಪುತ್ತದೆ, ನಂತರ ಎರಡೂ ಫೋನ್‌ಗಳಲ್ಲಿ ಅನ್ವಯವಾಗುತ್ತದೆ.",
  "chat.timer.sheet_bitchat":
    "ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ. {name} ಅವರ ಆ್ಯಪ್ ಹಂಚಿಕೊಂಡ ಟೈಮರ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.",
  "chat.timer.sheet_local":
    "ಸದ್ಯಕ್ಕೆ ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ. {name} ಅವರ ಆ್ಯಪ್ ಹಂಚಿಕೊಂಡ ಟೈಮರ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸಿದರೆ, ಮುಂದಿನ ಬಾರಿ ನೀವು ಸಂಪರ್ಕಗೊಂಡಾಗ ಅದು ಅವರನ್ನು ತಲುಪುತ್ತದೆ.",
  "chat.group.invited": "ನಿಮ್ಮನ್ನು {name} ಗುಂಪಿಗೆ ಆಹ್ವಾನಿಸಲಾಗಿದೆ.",
  "chat.group.invited_you": "ನಿಮ್ಮನ್ನು {name} ಗುಂಪಿಗೆ ಆಹ್ವಾನಿಸಿದ್ದಾರೆ",
  "chat.group.decline": "ನಿರಾಕರಿಸಿ",
  "chat.group.decline_title": "{name} ಗುಂಪಿನ ಆಹ್ವಾನವನ್ನು ನಿರಾಕರಿಸಬೇಕೇ?",
  "chat.group.decline_body":
    "{name} ಅವರು ನಿಮ್ಮ ಸಂಪರ್ಕಗಳಲ್ಲಿ ಇಲ್ಲ. ಅವರನ್ನೂ ನಿರ್ಬಂಧಿಸಿ, ಆಗ ಅವರಿಂದ ಮತ್ತೆ ಆಹ್ವಾನಗಳು ಅಥವಾ ಸಂದೇಶಗಳು ಬರುವುದಿಲ್ಲ.",
  "chat.group.decline_block": "ನಿರಾಕರಿಸಿ ಮತ್ತು ನಿರ್ಬಂಧಿಸಿ",
  "chat.group.you_were_removed":
    "ನಿಮ್ಮನ್ನು {name} ಗುಂಪಿನಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ. ನೀವು ಇನ್ನು ಮುಂದೆ ಇಲ್ಲಿ ಸಂದೇಶಗಳನ್ನು ಓದಲು ಅಥವಾ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.group.removed_you": "ನಿಮ್ಮನ್ನು {name} ಗುಂಪಿನಿಂದ ತೆಗೆದುಹಾಕಿದ್ದಾರೆ",
  "chat.group.add_failed": "ಅವರನ್ನು ಸೇರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "chat.group.add_failed_body":
    "ಏನೂ ಬದಲಾಗಿಲ್ಲ. ಅವರು ಈಗ ತಲುಪಲು ಸಿಗುತ್ತಿಲ್ಲ, ಅಥವಾ ಗುಂಪು 64 ಸದಸ್ಯರೊಂದಿಗೆ ತುಂಬಿದೆ, ಅಥವಾ ನೀವು ಅದನ್ನು ರಚಿಸಿದವರಲ್ಲ.",
  "chat.group.remove_failed": "ಅವರನ್ನು ತೆಗೆದುಹಾಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "chat.group.remove_failed_body":
    "ಏನೂ ಬದಲಾಗಿಲ್ಲ. ಗುಂಪನ್ನು ರಚಿಸಿದವರು ಮಾತ್ರ ಅದರಲ್ಲಿ ಯಾರಿರಬೇಕು ಎಂಬುದನ್ನು ಬದಲಾಯಿಸಬಹುದು.",
  "chat.group.leave_creator_body":
    "{name} ತೊರೆಯಬೇಕೇ? ಈ ಗುಂಪನ್ನು ನೀವು ರಚಿಸಿದ್ದೀರಿ, ಮತ್ತು ರಚಿಸಿದವರು ಮಾತ್ರ ಸದಸ್ಯರನ್ನು ಸೇರಿಸಬಹುದು ಅಥವಾ ತೆಗೆದುಹಾಕಬಹುದು, ಆದ್ದರಿಂದ ನೀವು ತೊರೆದ ನಂತರ ಯಾರಿಗೂ ಅದು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ. ಅದರ ಇತಿಹಾಸವನ್ನು ಈ ಸಾಧನದಿಂದ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.",
  "chat.group.e2ee":
    "ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿದೆ. ಸದಸ್ಯರು ಮಾತ್ರ ಸಂದೇಶಗಳನ್ನು ಓದಬಹುದು.",
  "chat.group.cap":
    "ನೀವು ಆಯ್ಕೆಮಾಡಿದ ಗರಿಷ್ಠ 64 ಜನರು. ಆಹ್ವಾನ ಲಿಂಕ್ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಯಾರೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ ಲಿಂಕ್ ಮೂಲಕ ಸೇರುವುದಿಲ್ಲ.",
  "chat.group.reach":
    "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಸದಸ್ಯರು ಸಂದೇಶಗಳನ್ನು ನೇರವಾಗಿ ಪಡೆಯುತ್ತಾರೆ. ಉಳಿದವರು ಇಂಟರ್ನೆಟ್ ಆನ್ ಇದ್ದಾಗ ಅದರ ಮೂಲಕ, ಅಥವಾ ಮತ್ತೆ ವ್ಯಾಪ್ತಿಗೆ ಬಂದಾಗ ಪಡೆಯುತ್ತಾರೆ.",
  "chat.group.members_label": "ಸದಸ್ಯರು",
  "chat.group.none_in_range":
    "ಯಾರೂ ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ. ನೀವು ಗುಂಪನ್ನು ರಚಿಸುವಾಗ ಸದಸ್ಯರು ಸಮೀಪದಲ್ಲಿರಬೇಕು.",
  "chat.group.create_title": "ಗುಂಪು ರಚಿಸಿ",
  "chat.group.name_placeholder": "ಗುಂಪಿನ ಹೆಸರು",
  "chat.group.create": "ರಚಿಸಿ",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ಸ್ಥಳೀಯ ಮೆಶ್ · ಬ್ಲೂಟೂತ್ ಮಾತ್ರ",
  "chat.scope.mesh_desc":
    "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ (ಸುಮಾರು 10 ರಿಂದ 100 ಮೀಟರ್) ಸಾಧನಗಳನ್ನು ತಲುಪುತ್ತದೆ. ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿಲ್ಲ. ಸ್ಥಳೀಯ ಸಮನ್ವಯಕ್ಕೆ ಸೂಕ್ತ.",
  "chat.scope.block": "ಬೀದಿ · ~100 ಮೀ",
  "chat.scope.block_desc":
    "ಬೀದಿ ಮಟ್ಟದ ವ್ಯಾಪ್ತಿ. ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದ್ದರೂ ಸಮೀಪದಲ್ಲಿರುವ ಜನರು ಭಾಗವಹಿಸಲು ಸಂದೇಶಗಳನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಸಾಗಿಸಲಾಗುತ್ತದೆ.",
  "chat.scope.neighborhood": "ನೆರೆಹೊರೆ · ~1 ಕಿ.ಮೀ",
  "chat.scope.neighborhood_desc":
    "ನೆರೆಹೊರೆ ವ್ಯಾಪ್ತಿ. ರಿಲೇಗಳ ಸಹಾಯದಿಂದ, ನೇರ ಬ್ಲೂಟೂತ್ ಸಂಪರ್ಕವಿಲ್ಲದಿದ್ದರೂ ಪ್ರದೇಶದಾದ್ಯಂತದ ಜನರನ್ನು ತಲುಪಬಹುದು.",
  "chat.scope.city": "ನಗರ · ~10 ಕಿ.ಮೀ",
  "chat.scope.city_desc":
    "ನಗರವ್ಯಾಪಿ ಚಾನೆಲ್. ಮಹಾನಗರ ಪ್ರದೇಶದಾದ್ಯಂತದ ಜನರನ್ನು ತಲುಪಲು ಆಯಾ ಸ್ಥಳದ ಇಂಟರ್ನೆಟ್ ರಿಲೇಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
  "chat.scope.province": "ಪ್ರಾಂತ್ಯ ಅಥವಾ ರಾಜ್ಯ · ~100 ಕಿ.ಮೀ",
  "chat.scope.province_desc":
    "ಪ್ರಾಂತ್ಯ ಅಥವಾ ರಾಜ್ಯ ಮಟ್ಟದ ವ್ಯಾಪ್ತಿ. ನೂರಾರು ಕಿಲೋಮೀಟರ್‌ಗಳಾದ್ಯಂತ ತಲುಪಲು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಸಾಗುತ್ತದೆ.",
  "chat.scope.country": "ದೇಶ ಅಥವಾ ಪ್ರದೇಶ · ~1000 ಕಿ.ಮೀ",
  "chat.scope.country_desc":
    "ದೇಶವ್ಯಾಪಿ ವ್ಯಾಪ್ತಿ. ಪ್ರದೇಶದಲ್ಲಿರುವ ಯಾವುದೇ Airhop ಅಥವಾ bitchat ಬಳಕೆದಾರರು ಸೇರಬಹುದು ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಓದಬಹುದು.",
  "chat.transport.bluetooth": "ಬ್ಲೂಟೂತ್ ಮಾತ್ರ",
  "chat.transport.both": "ಬ್ಲೂಟೂತ್ + ಇಂಟರ್ನೆಟ್",
  "chat.transport.internet": "ಇಂಟರ್ನೆಟ್ ಮಾತ್ರ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "ಆಜ್ಞೆ /{cmd}: {hint}",
  "chat.cmd.hug_hint": "ಆತ್ಮೀಯ ಅಪ್ಪುಗೆ ಕಳುಹಿಸಿ",
  "chat.cmd.slap_hint": "ದೊಡ್ಡ ಟ್ರೌಟ್ ಮೀನಿನಿಂದ ಹೊಡೆಯಿರಿ",
  "chat.cmd.emote_needs_target": "ಯಾರಿಗೆ ಎಂದು ತಿಳಿಸಿ, ಉದಾಹರಣೆಗೆ /{command} @name",
  "chat.status.sending": "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
  "chat.status.undo_send": "ಕಳುಹಿಸುವಿಕೆ ರದ್ದುಗೊಳಿಸಿ",
  "chat.status.undo": "ರದ್ದುಗೊಳಿಸಿ",
  "chat.status.sent": "ಕಳುಹಿಸಲಾಗಿದೆ",
  "chat.status.received": "ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
  "chat.status.failed": "ವಿಫಲವಾಗಿದೆ",
  "chat.status.canceled": "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
  "chat.status.waiting": "ಕಾಯಲಾಗುತ್ತಿದೆ",
  "chat.status.sending_short": "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ",
  "chat.status.receiving": "ಸ್ವೀಕರಿಸಲಾಗುತ್ತಿದೆ",
  "chat.thread.not_available": "ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ",
  "chat.thread.relay_no_media":
    "ರವಾನೆ ಸಾಧನವು ಸಂದೇಶಗಳನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತದೆ ಆದರೆ ಯಾವುದೇ ಲಗತ್ತುಗಳನ್ನು ಅಥವಾ ಧ್ವನಿ ಸಂದೇಶಗಳನ್ನು ತೆರೆಯುವುದಿಲ್ಲ.",
  "chat.thread.private_channel": "ಖಾಸಗಿ ಚಾನೆಲ್",
  "chat.thread.location_channel": "ಸ್ಥಳ ಚಾನೆಲ್",
  "chat.thread.public_channel": "ಸಾರ್ವಜನಿಕ ಚಾನೆಲ್",
  "chat.thread.notices": "ಈ ಚಾನೆಲ್‌ನ ಪ್ರಕಟಣೆಗಳು",
  "chat.thread.invite": "ಈ ಚಾನೆಲ್‌ಗೆ ಯಾರನ್ನಾದರೂ ಆಹ್ವಾನಿಸಿ",
  "chat.thread.location_off": "ಸ್ಥಳ ಆಫ್ · ಸಮೀಪದ ಜನರನ್ನು ಮಾತ್ರ ತಲುಪುತ್ತಿದೆ",
  "chat.thread.not_in_range": "ಸಮೀಪದಲ್ಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪಿಸಲಾಗುತ್ತಿದೆ.",
  "chat.thread.not_nearby":
    "ಸಮೀಪದಲ್ಲಿಲ್ಲ. ಅವರು ಮತ್ತೆ ವ್ಯಾಪ್ತಿಗೆ ಬಂದಾಗ ಅಥವಾ ಆನ್‌ಲೈನ್ ಆದಾಗ ತಲುಪಿಸಲಾಗುತ್ತದೆ.",
  "chat.thread.no_keys":
    "ಅವರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು, ನೀವು ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರಬೇಕು, ಅಥವಾ ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕು.",
  "chat.geo.card_received":
    "{name} ಅವರು ತಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದಾರೆ. ನಿಮ್ಮಲ್ಲಿ ಯಾರಾದರೂ ಸ್ಥಳ ಬದಲಿಸಿದ ನಂತರವೂ ಮಾತನಾಡುತ್ತಿರಲು ನಿಮ್ಮದನ್ನೂ ಹಂಚಿಕೊಳ್ಳಿ.",
  "chat.geo.exchange_complete":
    "ಸಂಪರ್ಕಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಲಾಗಿದೆ. ಈಗ ನೀವು ಎಲ್ಲಿಂದ ಬೇಕಾದರೂ ಪರಸ್ಪರ ತಲುಪಬಹುದು.",
  "chat.geo.keep_person": "ಈ ವ್ಯಕ್ತಿಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ",
  "chat.geo.keep_person_desc":
    "ನಿಮ್ಮಲ್ಲಿ ಯಾರಾದರೂ ಸ್ಥಳ ಬದಲಿಸಿದ ನಂತರವೂ ಮಾತನಾಡುತ್ತಿರಲು ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ಅವರಿಗೆ ನಿಮ್ಮ ಶಾಶ್ವತ ಗುರುತು ತಿಳಿಯುತ್ತದೆ.",
  "chat.geo.card_sent": "ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ · ಅವರದಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ",
  "chat.thread.left_cell":
    "ನೀವು ಈ ಪ್ರದೇಶವನ್ನು ತೊರೆದಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ಅವರು ನಿಮ್ಮನ್ನು ಇಲ್ಲಿ ತಲುಪಲು ಸಾಧ್ಯವಿಲ್ಲ. ಎಲ್ಲಿಯಾದರೂ ಮಾತನಾಡುತ್ತಿರಲು ಸಂಪರ್ಕಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಿ.",
  "chat.thread.no_route":
    "ಈಗ ಅವರನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಿಲ್ಲ. ಮಾರ್ಗ ಲಭ್ಯವಾದಾಗ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
  "chat.thread.empty": "ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ",
  "chat.thread.empty_desc": "ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಸಂಭಾಷಣೆ ಆರಂಭಿಸಿ.",
  "chat.thread.jump_latest": "ಇತ್ತೀಚಿನ ಸಂದೇಶಕ್ಕೆ ಹೋಗಿ",
  "chat.thread.nostr_key": "Nostr ಸಾರ್ವಜನಿಕ ಕೀ",
  "chat.thread.in_range": "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ",
  "chat.thread.message": "ಸಂದೇಶ",
  "chat.thread.message_placeholder": "ಸಂದೇಶ…",
  "chat.thread.length_full": "ಸಂದೇಶ ತುಂಬಿದೆ",
  "chat.thread.waiting_for":
    "{name} ಅವರು ಹಿಂತಿರುಗುವುದಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ · {percent}",
  "chat.transfer.progress": "{done} / {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} ಬಾಕಿ",
  "chat.transfer.title": "{name} {status}",
  "chat.transfer.title_peer": "{name} {status} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "ವ್ಯಕ್ತಿ",
  "chat.thread.cancel_transfer": "{name} ರದ್ದುಮಾಡಿ",
  "chat.thread.hide_transfer": "ಪ್ರಗತಿ ಮರೆಮಾಡಿ",
  "chat.thread.hide_transfer_hint": "ಫೈಲ್ ಆಗಲೂ ಬರುತ್ತದೆ",
  "chat.thread.bridged": "ಸೇತುವೆ ಮೂಲಕ",
  "chat.thread.invite_body":
    "Airhop ನಲ್ಲಿರುವ {channel} ಚಾನೆಲ್‌ನಲ್ಲಿ ನನ್ನೊಂದಿಗೆ ಸೇರಿ — ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುವ ಖಾಸಗಿ ಮೆಶ್ ಸಂದೇಶ ಸೇವೆ.",
  "chat.thread.view_info": "ಮಾಹಿತಿ ನೋಡಿ: {name}",
  "chat.board.urgent_one": "{author} ಅವರಿಂದ ತುರ್ತು ಪ್ರಕಟಣೆ · {content}",
  "chat.board.urgent_one_anon": "ತುರ್ತು ಪ್ರಕಟಣೆ · {content}",
  "chat.thread.say_something": "{channel} ಚಾನೆಲ್‌ನಲ್ಲಿ ಏನಾದರೂ ಹೇಳಿ.",
  "chat.thread.unconfirmed_since": "{date} ನಂತರ ಯಾವುದೇ ತಲುಪುವಿಕೆ ದೃಢಪಟ್ಟಿಲ್ಲ",
  "chat.thread.no_reach": "ಸಮೀಪದಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ · ಇನ್ನೂ ಯಾರೂ ಇದನ್ನು ಸ್ವೀಕರಿಸಿಲ್ಲ",
  "chat.thread.channel_needs_internet":
    "ಇಂಟರ್ನೆಟ್ ಆಫ್ · ಈ ಚಾನೆಲ್ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಜನರನ್ನು ಮಾತ್ರ ತಲುಪುತ್ತದೆ",
  "chat.thread.cell_needs_internet":
    "ಇಂಟರ್ನೆಟ್ ಆಫ್ · ಈ ಕೋಶವನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಮಾತ್ರ ತಲುಪಬಹುದು",
  "chat.thread.geo_dm_needs_internet":
    "ಇಂಟರ್ನೆಟ್ ಆಫ್ · ಈ ಸಂಭಾಷಣೆಯನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಮಾತ್ರ ಸಾಗಿಸಲಾಗುತ್ತದೆ",
  "chat.thread.via_gateway":
    "ಇಂಟರ್ನೆಟ್ ಆಫ್ · ಸಮೀಪದ ಸಾಧನವೊಂದು ಇದನ್ನು ನಿಮಗಾಗಿ ಆನ್‌ಲೈನ್‌ಗೆ ಕೊಂಡೊಯ್ಯುತ್ತಿದೆ",
  "chat.thread.group_queued":
    "ಈ ಗುಂಪಿನ ಯಾರೂ ಇನ್ನೂ ಸಮೀಪದಲ್ಲಿಲ್ಲ. ಅವರು ಸಮೀಪಕ್ಕೆ ಬಂದಾಗ ಇದು ಅವರನ್ನು ತಲುಪುತ್ತದೆ.",
  "chat.thread.no_group_key":
    "ನೀವು ಇನ್ನು ಈ ಗುಂಪಿನಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "chat.thread.no_reach_offline":
    "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಮತ್ತು ಸಮೀಪದಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ · ಇನ್ನೂ ಯಾರೂ ಇದನ್ನು ಸ್ವೀಕರಿಸಿಲ್ಲ",
  "chat.thread.mention": "{name} ಅವರನ್ನು ಉಲ್ಲೇಖಿಸಿ",
  "chat.thread.someone_talking": "{hold}. {name} ಅವರು ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ.",
  "chat.thread.attach_note":
    "ವೀಡಿಯೊಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳು ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಮಾತ್ರ ಹೋಗುತ್ತವೆ. ನೀವು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿರುವಾಗ ಫೋಟೋಗಳು ಮತ್ತು ಧ್ವನಿ ಸಂದೇಶಗಳು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಸಂಪರ್ಕಗಳನ್ನೂ ತಲುಪುತ್ತವೆ.",
  "chat.thread.media_securing":
    "ಮೊದಲು ಅವರೊಂದಿಗೆ ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಹೊಂದಿಸಲಾಗುತ್ತಿದೆ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "chat.thread.media_unsupported":
    "ಅವರ ಆ್ಯಪ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಫೋಟೋಗಳು ಅಥವಾ ಧ್ವನಿ ಸಂದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದನ್ನು ಕಳುಹಿಸಲಾಗಿಲ್ಲ.",
  "chat.thread.media_tor":
    "Tor ಆನ್ ಇರುವಾಗ ಫೋಟೋಗಳು ಮತ್ತು ಧ್ವನಿ ಸಂದೇಶಗಳು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಗಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.thread.message_peer": "{name} ಅವರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",
  "chat.thread.send": "ಸಂದೇಶ ಕಳುಹಿಸಿ",
  "chat.thread.group": "ಗುಂಪು",
  "chat.bridge.nearby_only": "ಸಮೀಪಕ್ಕೆ ಮಾತ್ರ: ಈ ಸಂದೇಶವನ್ನು ಮೆಶ್ ಸೇತುವೆಯಿಂದ ಹೊರಗಿಡಿ",
  "chat.bridge.nearby_label": "ಸಮೀಪಕ್ಕೆ ಮಾತ್ರ · ಬ್ಲೂಟೂತ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ",
  "chat.bridge.bridging_label":
    "ಸಮೀಪದ ಪ್ರದೇಶಗಳಿಗೂ ಸೇತುವೆ ಮೂಲಕ ಹೋಗುತ್ತಿದೆ · ಸಮೀಪಕ್ಕೆ ಮಾತ್ರ ಸೀಮಿತಗೊಳಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.screenshot.you_took": "ನೀವು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿದ್ದೀರಿ",
  "chat.screenshot.you_took_private": "ನೀವು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿದ್ದೀರಿ · ಯಾರಿಗೂ ತಿಳಿಸಲಾಗಿಲ್ಲ",
  "chat.screenshot.peer_took": "{name} ಅವರು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿದ್ದಾರೆ",
  "chat.screenshot.notified_dm":
    "ನೀವು ಈ ಸಂಭಾಷಣೆಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿದ್ದೀರಿ ಎಂದು {name} ಅವರಿಗೆ ತಿಳಿಸಲಾಗಿದೆ.",
  "chat.screenshot.notified":
    "ನೀವು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿದ್ದೀರಿ ಎಂದು ಈ ಚಾನೆಲ್‌ನಲ್ಲಿರುವ ಎಲ್ಲರಿಗೂ ತಿಳಿಸಲಾಗಿದೆ.",
  "chat.screenshot.not_notified":
    "ಯಾರಿಗೂ ತಿಳಿಸಲಾಗಿಲ್ಲ. ಈ ಚಾನೆಲ್ ಸಾರ್ವಜನಿಕವಾಗಿದೆ, ಆದ್ದರಿಂದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಘೋಷಿಸಿದರೆ ನೀವು ಇಲ್ಲಿದ್ದಿರಿ ಎಂಬುದು ದಾಖಲಾಗುತ್ತದೆ.",
  "chat.thread.error": "ದೋಷ",
  "chat.thread.go_back": "ಹಿಂತಿರುಗಿ",
  "chat.bubble.via_bridge": "ಮೆಶ್ ಸೇತುವೆ ಮೂಲಕ",
  "chat.bubble.view_profile": "{name} ಅವರ ಪ್ರೊಫೈಲ್ ನೋಡಿ",
  "chat.bubble.forwarded": "ಫಾರ್ವರ್ಡ್ ಮಾಡಲಾಗಿದೆ",
  "chat.bubble.attachment": "ಲಗತ್ತು",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳಿಗಾಗಿ ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ ಹಿಡಿದುಕೊಳ್ಳಿ",
  "chat.bubble.more_options": "ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು",
  "chat.bubble.open_link": "{link} ತೆರೆಯಿರಿ",
  "chat.bubble.link_confirm_body":
    "Airhop ನ ಹೊರಗೆ, ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. ಸೈಟ್ ನಿಮ್ಮ IP ವಿಳಾಸವನ್ನು ನೋಡಬಹುದು.",
  "chat.bubble.link_confirm_open": "ತೆರೆಯಿರಿ",
  "chat.bubble.status_delivered": "ತಲುಪಿಸಲಾಗಿದೆ",
  "chat.bubble.status_read": "ಓದಲಾಗಿದೆ",
  "chat.bubble.failed_retry": "ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "ಸಂದೇಶದ ಮಾಹಿತಿ",
  "chat.info.delivered_to": "{name} ಅವರಿಗೆ ತಲುಪಿಸಲಾಗಿದೆ",
  "chat.info.read_by": "{name} ಅವರು ಓದಿದ್ದಾರೆ",
  "chat.info.group_reach_desc": "ಈಗ ತಲುಪಬಹುದು, ತಲುಪಿದ ದೃಢೀಕರಣವಲ್ಲ",
  "chat.info.group_alone": "ಬೇರೆ ಸದಸ್ಯರಿಲ್ಲ",
  "chat.info.today_at": "ಇಂದು {time}",
  "chat.info.sending": "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
  "chat.info.failed": "ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ",
  "chat.info.courier": "ಸ್ನೇಹಿತರೊಬ್ಬರು ಕೊಂಡೊಯ್ದರು",
  "chat.info.courier_desc": "ಸಾಧ್ಯವಾದಷ್ಟು ಮಟ್ಟಿಗೆ ತಲುಪಿಸಲು ಮೆಶ್‌ಗೆ ಒಪ್ಪಿಸಲಾಗಿದೆ",
  "chat.info.sent": "ಕಳುಹಿಸಲಾಗಿದೆ",
  "chat.info.queued": "ಕಳುಹಿಸಲು ಕಾಯುತ್ತಿದೆ",
  "chat.info.queued_desc": "ಅವರಿಗೆ ಮಾರ್ಗ ಸಿಗುವವರೆಗೆ ಈ ಫೋನ್‌ನಲ್ಲಿ ಇರಿಸಲಾಗಿದೆ",
  "chat.info.waiting": "ಕಾಯಲಾಗುತ್ತಿದೆ…",
  "chat.info.reclaimed": "ಮರಳಿ ಪಡೆಯಲಾಗಿದೆ",
  "chat.info.reclaimed_desc":
    "ನೀವು ಈ ಪಾವತಿಯನ್ನು ನಿಮ್ಮ ವಾಲೆಟ್‌ಗೆ ಮರಳಿ ಪಡೆದಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ಇದನ್ನು ತಲುಪಿಸಲಾಗುವುದಿಲ್ಲ",
  "chat.action.info": "ಸಂದೇಶದ ಮಾಹಿತಿ",
  "chat.action.save_photos": "ಫೋಟೋಗಳಿಗೆ ಉಳಿಸಿ",
  "chat.action.save_copy": "ಪ್ರತಿಯನ್ನು ಉಳಿಸಿ",
  "chat.action.forward": "ಫಾರ್ವರ್ಡ್ ಮಾಡಿ",
  "chat.action.select": "ಆಯ್ಕೆಮಾಡಿ",
  "chat.select.cancel": "ಆಯ್ಕೆ ರದ್ದುಮಾಡಿ",
  "chat.action.reply": "ಪ್ರತ್ಯುತ್ತರಿಸಿ",
  "chat.action.react": "{emoji} ಮೂಲಕ ಪ್ರತಿಕ್ರಿಯಿಸಿ",
  "chat.reply.replying_to": "{name} ಅವರಿಗೆ ಪ್ರತ್ಯುತ್ತರಿಸಲಾಗುತ್ತಿದೆ",
  "chat.reply.cancel": "ಪ್ರತ್ಯುತ್ತರ ರದ್ದುಮಾಡಿ",
  "chat.reply.a11y": "{name} ಅವರಿಗೆ ಪ್ರತ್ಯುತ್ತರ ({snippet}): {body}",
  "chat.reply.show_quoted": "ಉಲ್ಲೇಖಿಸಿದ ಸಂದೇಶ ತೋರಿಸಿ",
  "chat.reaction.chip": "{emoji} ಪ್ರತಿಕ್ರಿಯೆ",
  "chat.preview.reaction": "ಪ್ರತಿಕ್ರಿಯೆ: {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "bitchat ನಿಂದ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ. Airhop ಇದನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.remote_media.tap_load": "ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.remote_media.loading": "ಲೋಡ್ ಆಗುತ್ತಿದೆ…",
  "chat.remote_media.failed": "ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "chat.remote_media.internet_off": "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದೆ",
  "chat.remote_media.tor_paused": "Tor ಆನ್ ಇರುವಾಗ ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "ಕ್ಯಾಮರಾ",
  "chat.attach.camera_desc": "ಫೋಟೋ ಅಥವಾ ವೀಡಿಯೊ ತೆಗೆಯಿರಿ",
  "chat.attach.camera_desc_photo": "ಫೋಟೋ ತೆಗೆಯಿರಿ",
  "chat.attach.video": "ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
  "chat.attach.video_desc": "ಚಿಕ್ಕ ಕ್ಲಿಪ್ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
  "chat.attach.library": "ಫೋಟೋ ಲೈಬ್ರರಿ",
  "chat.attach.library_desc": "ನಿಮ್ಮ ಲೈಬ್ರರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ",
  "chat.attach.document": "ಡಾಕ್ಯುಮೆಂಟ್",
  "chat.attach.document_desc": "ಯಾವುದೇ ಫೈಲ್ ಅಥವಾ PDF ಕಳುಹಿಸಿ",
  "chat.attach.voice": "ಧ್ವನಿ ಸಂದೇಶ",
  "chat.attach.voice_desc": "ಧ್ವನಿ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಿ ಕಳುಹಿಸಿ",
  "chat.attach.ecash": "ecash ಕಳುಹಿಸಿ",
  "chat.attach.ecash_desc": "ನಿಮ್ಮ ವಾಲೆಟ್‌ನಿಂದ Cashu sats ಕಳುಹಿಸಿ",
  "chat.attach.location": "ಸ್ಥಳ",
  "chat.attach.location_desc": "ನೀವು ಈಗ ಇರುವ ಸ್ಥಳವನ್ನು ಕಳುಹಿಸಿ",
  "chat.attach.live": "ನೇರ ಪ್ರಸಾರ ಮಾಡಿ",
  "chat.attach.live_desc": "ನಿಮ್ಮ ಕ್ಯಾಮರಾವನ್ನು ಸಮೀಪದ ಜನರಿಗೆ ನೇರ ಪ್ರಸಾರ ಮಾಡಿ",
  "chat.attach.title": "ಲಗತ್ತಿಸಿ",
  "chat.attach.send_anyway": "ಆದರೂ ಕಳುಹಿಸಿ",
  "chat.attach.bitchat_unopenable": "ಅವರಿಗೆ ಇದನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗದಿರಬಹುದು",
  "chat.attach.bitchat_unopenable_body":
    "{name} ಅವರು bitchat ನಲ್ಲಿದ್ದಾರೆ, ಅದು ಫೋಟೋಗಳು ಮತ್ತು ಧ್ವನಿ ಸಂದೇಶಗಳನ್ನು ತೋರಿಸುತ್ತದೆ ಆದರೆ ಉಳಿದೆಲ್ಲವನ್ನೂ ತೆರೆಯಲಾಗದ ಫೈಲ್ ಎಂದು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ. ಇದು ತಲುಪುತ್ತದೆ, ಆದರೆ ಅವರಿಗೆ ಅದನ್ನು ನೋಡಲು ಸಾಧ್ಯವಾಗದಿರಬಹುದು.",
  "chat.attach.file": "ಫೈಲ್ ಲಗತ್ತಿಸಿ",
  "chat.attach.unavailable": "ಇಲ್ಲಿ ಲಗತ್ತುಗಳು ಲಭ್ಯವಿಲ್ಲ",
  "chat.attach.not_sent": "ಲಗತ್ತು ಕಳುಹಿಸಲಾಗಿಲ್ಲ",
  "chat.attach.empty_file": "ಆ ಫೈಲ್ ಖಾಲಿಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಕಳುಹಿಸಲು ಏನೂ ಇಲ್ಲ.",
  "chat.attach.read_failed": "ಆ ಫೈಲ್ ಓದುವಾಗ ಏನೋ ತಪ್ಪಾಗಿದೆ. ಬೇರೊಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ.",
  "chat.attach.caption": "ಶೀರ್ಷಿಕೆ ಸೇರಿಸಿ…",
  "chat.attach.send": "ಲಗತ್ತು ಕಳುಹಿಸಿ",
  "chat.attach.generic": "ಲಗತ್ತು",
  "chat.video_prep.preparing": "ವೀಡಿಯೊ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ",
  "chat.video_prep.retrying": "ಅದನ್ನು ಚಿಕ್ಕದಾಗಿಸಲಾಗುತ್ತಿದೆ",
  "chat.video_prep.waiting": "ವೀಡಿಯೊ ಸಿದ್ಧಪಡಿಸಲು ಕಾಯಲಾಗುತ್ತಿದೆ",
  "chat.video_prep.cancel": "ಈ ವೀಡಿಯೊ ಸಿದ್ಧಪಡಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
  "chat.video_prep.too_large": "ಈ ವೀಡಿಯೊವನ್ನು ಕಳುಹಿಸುವಷ್ಟು ಚಿಕ್ಕದಾಗಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "chat.video_prep.unreadable":
    "ಈ ವೀಡಿಯೊವನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬೇರೊಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ.",
  "chat.video_prep.failed": "ಆ ವೀಡಿಯೊ ಸಿದ್ಧಪಡಿಸುವಾಗ ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "chat.video_prep.interrupted":
    "ವೀಡಿಯೊ ಸಿದ್ಧವಾಗುವ ಮೊದಲು ನೀವು Airhop ನಿಂದ ಹೊರಬಂದಿರಿ. ಅದನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಲು ಪ್ರಯತ್ನಿಸಿ.",
  "chat.trim.play": "ಪೂರ್ವವೀಕ್ಷಣೆ ಪ್ಲೇ ಮಾಡಿ",
  "chat.trim.pause": "ಪೂರ್ವವೀಕ್ಷಣೆ ವಿರಾಮಗೊಳಿಸಿ",
  "chat.trim.start": "ಕ್ಲಿಪ್‌ನ ಆರಂಭ",
  "chat.trim.end": "ಕ್ಲಿಪ್‌ನ ಅಂತ್ಯ",
  "chat.media.view_full": "ಫೋಟೋವನ್ನು ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ನೋಡಿ",
  "chat.media.gone_photo": "ಫೋಟೋ ಈ ಸಾಧನದಲ್ಲಿಲ್ಲ",
  "chat.media.gone_video": "ವೀಡಿಯೊ ಈ ಸಾಧನದಲ್ಲಿಲ್ಲ",
  "chat.media.gone_voice": "ಧ್ವನಿ ಸಂದೇಶ ಈ ಸಾಧನದಲ್ಲಿಲ್ಲ",
  "chat.media.gone_file": "ಫೈಲ್ ಈ ಸಾಧನದಲ್ಲಿಲ್ಲ",
  "chat.media.gone_note":
    "ಈ ಫೋನ್‌ನಿಂದ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ, ಅಥವಾ ನಿಮ್ಮ ಹಳೆಯ ಫೋನ್‌ನಿಂದ ವರ್ಗಾಯಿಸಲಾಗಿಲ್ಲ",
  "chat.media.ask_resend": "ಮತ್ತೆ ಕೇಳಿ",
  "chat.media.resend_draft": "ಆ {kind} ಮತ್ತೆ ಕಳುಹಿಸಬಹುದೇ?",
  "chat.media.kind_photo": "ಫೋಟೋ",
  "chat.media.kind_video": "ವೀಡಿಯೊ",
  "chat.media.kind_voice": "ಧ್ವನಿ ಸಂದೇಶ",
  "chat.media.kind_file": "ಫೈಲ್",
  "chat.media.pause_voice": "ಧ್ವನಿ ಸಂದೇಶ ವಿರಾಮಗೊಳಿಸಿ",
  "chat.media.play_voice": "ಧ್ವನಿ ಸಂದೇಶ ಪ್ಲೇ ಮಾಡಿ",
  "chat.media.pause_video": "ವೀಡಿಯೊ ವಿರಾಮಗೊಳಿಸಿ",
  "chat.media.play_video": "ವೀಡಿಯೊ ಪ್ಲೇ ಮಾಡಿ",
  "chat.media.voice_back": "5 ಸೆಕೆಂಡ್ ಹಿಂದಕ್ಕೆ",
  "chat.media.voice_forward": "5 ಸೆಕೆಂಡ್ ಮುಂದಕ್ಕೆ",
  "chat.media.image": "ಚಿತ್ರ",
  "chat.media.tap_load_photo": "ಫೋಟೋ ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.media.tap_load_voice": "ಧ್ವನಿ ಸಂದೇಶ ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.media.open_document": "{name} ತೆರೆಯಿರಿ",
  "chat.media.document": "ಡಾಕ್ಯುಮೆಂಟ್",
  "chat.media.tap_load_video": "ವೀಡಿಯೊ ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.media.video": "ವೀಡಿಯೊ",
  "chat.media.photo": "ಫೋಟೋ",
  "chat.media.close_photo": "ಫೋಟೋ ಮುಚ್ಚಿ",
  "chat.media.save_photo": "ಫೋಟೋವನ್ನು ನಿಮ್ಮ ಫೋಟೋಗಳಿಗೆ ಉಳಿಸಿ",
  "chat.media.share_photo": "ಫೋಟೋ ಹಂಚಿಕೊಳ್ಳಿ",
  "chat.media.saved_videos": "ನಿಮ್ಮ ವೀಡಿಯೊಗಳಿಗೆ ಉಳಿಸಲಾಗಿದೆ",
  "chat.media.saved_photos": "ನಿಮ್ಮ ಫೋಟೋಗಳಿಗೆ ಉಳಿಸಲಾಗಿದೆ",
  "chat.media.not_saved": "ಉಳಿಸಲಾಗಿಲ್ಲ",
  "chat.media.cant_open": "ಫೈಲ್ ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "chat.media.no_app":
    "ಈ ಫೈಲ್ ಅನ್ನು ತೆರೆಯಲು ಅಥವಾ ಹಂಚಿಕೊಳ್ಳಲು ಈ ಸಾಧನದಲ್ಲಿ ಯಾವುದೇ ಆ್ಯಪ್ ಲಭ್ಯವಿಲ್ಲ.",
  "chat.media.open_failed":
    "ಫೈಲ್ ಅನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಅದನ್ನು ಕ್ಯಾಷ್‌ನಿಂದ ತೆರವುಗೊಳಿಸಿರಬಹುದು.",
  "media.blocked.nostr_only":
    "ಈ ವ್ಯಕ್ತಿ ನಿಮಗೆ ರಿಲೇ ಮೂಲಕ ಮಾತ್ರ ಪರಿಚಿತರು. ಪಠ್ಯ ಮಾತ್ರ ಲಭ್ಯವಿದೆ. ಫೋಟೋಗಳು, ಫೈಲ್‌ಗಳು ಮತ್ತು ಧ್ವನಿ ಸಂದೇಶಗಳಿಗೆ ಬ್ಲೂಟೂತ್ ಅಗತ್ಯವಿದೆ.",
  "media.blocked.private_channel":
    "ಪ್ರಸಾರ ಲಗತ್ತಿಗೆ ಸಹಿ ಇರುತ್ತದೆ ಆದರೆ ಅದನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದನ್ನು ಖಾಸಗಿ ಚಾನೆಲ್‌ಗೆ ಕಳುಹಿಸಿದರೆ, ಇಲ್ಲಿನ ಪಠ್ಯ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿಯೇ ಇದ್ದರೂ ಅದು ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಇಲ್ಲದೆ ತೆರೆದಿರುತ್ತದೆ.",
  "media.blocked.private_group":
    "ಪ್ರಸಾರ ಲಗತ್ತಿಗೆ ಸಹಿ ಇರುತ್ತದೆ ಆದರೆ ಅದನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದನ್ನು ಖಾಸಗಿ ಗುಂಪಿಗೆ ಕಳುಹಿಸಿದರೆ, ಇಲ್ಲಿನ ಪಠ್ಯ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿಯೇ ಇದ್ದರೂ ಅದು ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಇಲ್ಲದೆ ತೆರೆದಿರುತ್ತದೆ.",
  "media.blocked.group_voice":
    "ನೇರ ಧ್ವನಿ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಗುಂಪಿನ ಸದಸ್ಯರನ್ನು ತಲುಪುತ್ತದೆ. ಈ ಗುಂಪಿನ ಯಾರೂ ಈಗ ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ. ಗುಂಪಿಗೆ ಧ್ವನಿ ಸಂದೇಶ ಕಳುಹಿಸಲು ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ.",
  "media.blocked.group_voice_tor":
    "ನೇರ ಧ್ವನಿ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಗುಂಪಿನ ಸದಸ್ಯರನ್ನು ತಲುಪುತ್ತದೆ. ಈ ಗುಂಪಿನ ಯಾರೂ ಈಗ ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ. Tor ಆನ್ ಇರುವಾಗ ಧ್ವನಿ ಸಂದೇಶ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಗಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "media.blocked.group_voice_off":
    "ಗುಂಪಿನಲ್ಲಿ ಮಾತನಾಡಲು ನೇರ ಧ್ವನಿ ಬಳಸಲಾಗುತ್ತದೆ, ಅದು ಆಫ್ ಆಗಿದೆ. ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಸದಸ್ಯರನ್ನು ತಲುಪಲು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅದನ್ನು ಆನ್ ಮಾಡಿ.",
  "media.blocked.location_channel":
    "ಸ್ಥಳ ಚಾನೆಲ್ ಜನರನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪುತ್ತದೆ, ಆದರೆ ಫೋಟೋಗಳು, ಫೈಲ್‌ಗಳು ಮತ್ತು ಧ್ವನಿ ಸಂದೇಶಗಳು ಬ್ಲೂಟೂತ್ ಮೂಲಕ ಸಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವು ಎಂದಿಗೂ ತಲುಪುವುದಿಲ್ಲ.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "ಸ್ಥಳ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ",
  "chat.location.received_summary": "ತಮ್ಮ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದಾರೆ",
  "chat.location.title": "ಸ್ಥಳ",
  "chat.location.away": "{direction} {distance}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "ನಕ್ಷೆಗಳಲ್ಲಿ ತೆರೆಯಿರಿ",
  "chat.location.no_forward": "ಸ್ಥಳಗಳನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ",
  "chat.location.no_forward_body":
    "ಸ್ಥಳವನ್ನು ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ ಮಾತ್ರ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಬೇರೆಯವರಿಗೆ ಅದು ಬೇಕಿದ್ದರೆ, ಬದಲಿಗೆ ನಿಮ್ಮದೇ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
  "chat.location.no_fix": "ಇದು ಎಷ್ಟು ದೂರದಲ್ಲಿದೆ ಎಂದು ನೋಡಲು ಸ್ಥಳವನ್ನು ಅನುಮತಿಸಿ",
  "chat.location.send_title": "ನಿಮ್ಮ ಸ್ಥಳ ಕಳುಹಿಸಿ",
  "chat.location.send_body":
    "{name} ಅವರು ಒಂದು ಬಿಂದುವನ್ನು ನೋಡುತ್ತಾರೆ: ನೀವು ಈಗ ಇರುವ ಸ್ಥಳ. ಇದು ನಿರಂತರವಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗುವುದಿಲ್ಲ.",
  "chat.location.send": "ಸ್ಥಳ ಕಳುಹಿಸಿ",
  "chat.location.finding": "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ…",
  "chat.location.no_location": "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "chat.location.no_location_body":
    "ಸ್ಥಳ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ ಮತ್ತು ಸ್ಥಳ ಸೇವೆಗಳು ಆನ್ ಆಗಿವೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "chat.location.not_delivered": "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "chat.location.not_delivered_body":
    "ಸ್ಥಳವು ಪ್ರಸ್ತುತವಾಗಿರುವಾಗ ಮಾತ್ರ ಕಳುಹಿಸಲು ಯೋಗ್ಯ, ಆದ್ದರಿಂದ ಅದನ್ನು ನಂತರಕ್ಕೆ ಸರದಿಯಲ್ಲಿ ಇರಿಸಲಾಗುವುದಿಲ್ಲ. {name} ಅವರನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾದಾಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "chat.location.direction.n": "ಉತ್ತರಕ್ಕೆ",
  "chat.location.direction.ne": "ಈಶಾನ್ಯಕ್ಕೆ",
  "chat.location.direction.e": "ಪೂರ್ವಕ್ಕೆ",
  "chat.location.direction.se": "ಆಗ್ನೇಯಕ್ಕೆ",
  "chat.location.direction.s": "ದಕ್ಷಿಣಕ್ಕೆ",
  "chat.location.direction.sw": "ನೈಋತ್ಯಕ್ಕೆ",
  "chat.location.direction.w": "ಪಶ್ಚಿಮಕ್ಕೆ",
  "chat.location.direction.nw": "ವಾಯವ್ಯಕ್ಕೆ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ಗಂಟೆ ಬಾರಿಸಲಾಗಿದೆ",
  "chat.ring.received_summary": "ನಿಮಗೆ ಗಂಟೆ ಬಾರಿಸಿದ್ದಾರೆ",
  "chat.ring.alert.title": "{sender} ಅವರು ಗಂಟೆ ಬಾರಿಸುತ್ತಿದ್ದಾರೆ",
  "chat.ring.alert.body": "ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು ನೋಡಿ",
  "chat.ring.alert.open": "ತೆರೆಯಿರಿ",
  "chat.ring.alert.snooze": "1 ಗಂಟೆ ಕಾಲ ಸ್ನೂಜ್ ಮಾಡಿ",
  "chat.ring.sent_snoozed": "ಗಂಟೆ ಬಾರಿಸಲಾಗಿದೆ · ಸ್ನೂಜ್‌ನಲ್ಲಿದೆ",
  "chat.ring.sent_too_soon": "ಗಂಟೆ ಬಾರಿಸಲಾಗಿದೆ · ತುಂಬಾ ಬೇಗ",
  "chat.ring.sent_not_allowed": "ಗಂಟೆ ಬಾರಿಸಲಾಗಿದೆ · ಅನುಮತಿ ಇಲ್ಲ",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ಇಲ್ಲಿ ಧ್ವನಿ ಸಂದೇಶಗಳು ಲಭ್ಯವಿಲ್ಲ",
  "chat.voice.hold_live": "ನೇರವಾಗಿ ಮಾತನಾಡಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ",
  "chat.voice.hold_record": "ಧ್ವನಿ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ",
  "chat.voice.cancel_recording": "ರೆಕಾರ್ಡಿಂಗ್ ರದ್ದುಮಾಡಿ",
  "chat.voice.slide_cancel": "ರದ್ದುಮಾಡಲು ಸ್ಲೈಡ್ ಮಾಡಿ",
  "chat.voice.release_cancel": "ರದ್ದುಮಾಡಲು ಬಿಡಿ",
  "chat.voice.a11y_toggle": "ಮಾತನಾಡಲು ಆರಂಭಿಸಲು ಅಥವಾ ನಿಲ್ಲಿಸಲು ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "chat.voice.limit_reached": "ಎರಡು ನಿಮಿಷದ ಮಿತಿ ತಲುಪಿದೆ, ಕಳುಹಿಸಲು ಬಿಡಿ",
  "chat.voice.limit_sent": "ಎರಡು ನಿಮಿಷದ ಮಿತಿ ತಲುಪಿದೆ, ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ",
  "chat.voice.stop_send": "ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ ಕಳುಹಿಸಿ",
  "chat.voice.not_recorded": "ಧ್ವನಿ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಆಗಲಿಲ್ಲ",
  "chat.video_note.hold": "ವೀಡಿಯೊ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ",
  "chat.video_note.a11y_toggle": "ರೆಕಾರ್ಡಿಂಗ್ ಆರಂಭಿಸಲು ಅಥವಾ ನಿಲ್ಲಿಸಲು ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "chat.video_note.not_recorded": "ವೀಡಿಯೊ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಆಗಲಿಲ್ಲ",
  "chat.video_note.limit_sent": "ಸಮಯ ಮುಗಿದಿದೆ, ವೀಡಿಯೊ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ",
  "chat.video_note.a11y": "ವೀಡಿಯೊ ಸಂದೇಶ, ಧ್ವನಿಗಾಗಿ ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ",
  "chat.video_note.sound_on": "ಧ್ವನಿ ಆನ್ ಮಾಡಿ",
  "chat.video_note.sound_off": "ಧ್ವನಿ ಆಫ್ ಮಾಡಿ",
  "chat.live_video.preview": "ನೇರ ವೀಡಿಯೊ",
  "chat.live_video.badge": "ನೇರ",
  "chat.live_video.reconnecting": "ಮರುಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…",
  "chat.live_video.a11y": "{name} ಅವರು ನೇರ ಪ್ರಸಾರದಲ್ಲಿದ್ದಾರೆ. ವೀಕ್ಷಿಸಲು ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "chat.live_video.live_from": "{name} ಅವರು ನೇರ ಪ್ರಸಾರದಲ್ಲಿದ್ದಾರೆ",
  "chat.live_video.sound": "ಧ್ವನಿ",
  "chat.live_video.ended": "ಪ್ರಸಾರ ಮುಗಿದಿದೆ",
  "chat.live_video.title": "ನೇರ ವೀಡಿಯೊ",
  "chat.live_video.go_live": "ನೇರ ಪ್ರಸಾರ ಮಾಡಿ",
  "chat.live_video.end": "ಮುಗಿಸಿ",
  "chat.live_video.ending": "ಮುಗಿಸಲಾಗುತ್ತಿದೆ…",
  "chat.live_video.end_title": "ನೇರ ವೀಡಿಯೊ ಮುಗಿಸಬೇಕೇ?",
  "chat.live_video.end_body":
    "ಮುಗಿಸಿದರೆ ರೆಕಾರ್ಡಿಂಗ್ ಈ ಚಾಟ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ತಿರಸ್ಕರಿಸಿದರೆ ವೀಕ್ಷಿಸುತ್ತಿರುವ ಎಲ್ಲರಿಗೂ ಅದನ್ನು ಕೈಬಿಡಲು ತಿಳಿಸಲಾಗುತ್ತದೆ.",
  "chat.live_video.discard": "ತಿರಸ್ಕರಿಸಿ",
  "chat.live_video.keep": "ಪ್ರಸಾರ ಮುಂದುವರಿಸಿ",
  "chat.live_video.audience_room": "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಎಲ್ಲರೂ ವೀಕ್ಷಿಸಬಹುದು.",
  "chat.live_video.audience_dm": "{name} ಅವರು ಮಾತ್ರ ವೀಕ್ಷಿಸಬಹುದು.",
  "chat.live_video.nobody": "ಈಗ ವೀಕ್ಷಿಸಲು ಯಾರೂ ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ.",
  "chat.live_video.signal_good": "ಸರಿಯಾಗಿ ಸಾಗುತ್ತಿದೆ",
  "chat.live_video.signal_weak": "ಹಿಂದೆ ಬೀಳುತ್ತಿದೆ",
  "chat.live_video.signal_poor": "ವೀಡಿಯೊಗೆ ತುಂಬಾ ನಿಧಾನ, ಧ್ವನಿ ಮಾತ್ರ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ",
  "chat.live_video.mic": "ಮೈಕ್ರೊಫೋನ್",
  "chat.live_video.no_sound": "ಧ್ವನಿ ಇಲ್ಲ",
  "chat.live_video.flip": "ಕ್ಯಾಮರಾ ಬದಲಿಸಿ",
  "chat.live_video.camera_lost": "ಕ್ಯಾಮರಾ ನಿಂತಿತು, ಆದ್ದರಿಂದ ಪ್ರಸಾರ ಮುಗಿಯಿತು",
  "chat.live_video.failed": "ನೇರ ಪ್ರಸಾರ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "chat.live_video.kept_here":
    "ಫೈಲ್ ಆಗಿ ಕಳುಹಿಸಲು ತುಂಬಾ ಉದ್ದವಾಗಿದೆ. ವೀಕ್ಷಿಸಿದ ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮದೇ ಪ್ರತಿಯನ್ನು ಇರಿಸಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "chat.voice.lift_lock": "ಕೈ ಬಳಸದೆ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಮೇಲಕ್ಕೆ ಸ್ಲೈಡ್ ಮಾಡಿ",
  "chat.voice.live_speaking": "{name} ಅವರು ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ",
  "chat.voice.live_ended": "ಮುಗಿದಿದೆ",
  "chat.voice.live_stopped": "ನೇರ ಧ್ವನಿ ಮುಗಿದಿದೆ",
  "voice.unavailable": "ನೇರ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ",
  "voice.recording_stopped": "ರೆಕಾರ್ಡಿಂಗ್ ನಿಂತಿದೆ",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "ಕ್ಯಾಮರಾ ಪ್ರವೇಶ",
  "chat.perm.camera_purpose": "ಕಳುಹಿಸಲು ಫೋಟೋ ತೆಗೆಯಲು",
  "chat.perm.photo_label": "ಫೋಟೋ ಪ್ರವೇಶ",
  "chat.perm.photo_purpose": "ಕಳುಹಿಸಲು ಫೋಟೋ ಅಥವಾ ವೀಡಿಯೊ ಆಯ್ಕೆಮಾಡಲು",
  "chat.perm.photo_save_purpose": "ಇದನ್ನು ನಿಮ್ಮ ಫೋಟೋಗಳಿಗೆ ಉಳಿಸಲು",
  "chat.perm.mic_label": "ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶ",
  "chat.perm.mic_live_purpose": "ಸಮೀಪದ ಜನರೊಂದಿಗೆ ಮಾತನಾಡಲು",
  "chat.perm.mic_note_purpose": "ಧ್ವನಿ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಲು",
  "chat.perm.video_note_purpose": "ವೀಡಿಯೊ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಲು",
  "chat.perm.live_video_purpose": "ನೇರ ಪ್ರಸಾರ ಮಾಡಲು",
  "chat.perm.recording_stopped": "ರೆಕಾರ್ಡಿಂಗ್ ನಿಂತಿದೆ",
  "chat.perm.record_failed":
    "ರೆಕಾರ್ಡಿಂಗ್ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "ಪಡೆದುಕೊಳ್ಳಲಾಗಿದೆ",
  "chat.ecash.reclaimed": "ಮರಳಿ ಪಡೆಯಲಾಗಿದೆ",
  "chat.ecash.locked": "ಬೇರೊಬ್ಬರಿಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ",
  "chat.ecash.claiming": "ಪಡೆದುಕೊಳ್ಳಲಾಗುತ್ತಿದೆ…",
  "chat.ecash.claim": "ಪಡೆದುಕೊಳ್ಳಿ",
  "chat.ecash.claim_amount": "{amount} {unit} ಪಡೆದುಕೊಳ್ಳಿ",
  "chat.ecash.already_claimed": "ಈಗಾಗಲೇ ಪಡೆದುಕೊಳ್ಳಲಾಗಿದೆ",
  "chat.ecash.already_claimed_body":
    "ಈ ಟೋಕನ್‌ನಲ್ಲಿರುವ ಎಲ್ಲವೂ ಈಗಾಗಲೇ ನಿಮ್ಮ ವಾಲೆಟ್‌ನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಏನನ್ನೂ ಸೇರಿಸಲಾಗಿಲ್ಲ.",

  // ---- Chats: channel info ----
  "chat.info.about": "ಕುರಿತು",
  "chat.info.group_desc":
    "ಖಾಸಗಿ ಗುಂಪು. ಅದರ ಸದಸ್ಯರು ಮಾತ್ರ ಬ್ಲೂಟೂತ್ ಅಥವಾ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಇದನ್ನು ಓದಬಹುದು.",
  "chat.info.teleported_desc":
    "ಈ geohash ಕೋಶದ ಸಾರ್ವಜನಿಕ ಸ್ಥಳ ಚಾನೆಲ್. ಕೋಶದಲ್ಲಿರುವ ಯಾರಾದರೂ, Airhop ಅಥವಾ bitchat ನಲ್ಲಿ, ಇದನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ. ನೀವು ದೂರದಿಂದ ಸೇರಿದ್ದೀರಿ, ಇಲ್ಲಿ ಭೌತಿಕವಾಗಿ ಇಲ್ಲ.",
  "chat.info.custom_desc":
    "ಕಸ್ಟಮ್ ಚಾನೆಲ್. ಹೆಸರು ತಿಳಿದಿರುವ ಯಾರಾದರೂ ಯಾವುದೇ Airhop ಅಥವಾ bitchat ಸಾಧನದಿಂದ ಸೇರಬಹುದು.",
  "chat.info.private_e2ee": "ಖಾಸಗಿ · ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿದೆ",
  "chat.info.public_plain": "ಸಾರ್ವಜನಿಕ · ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿಲ್ಲ",
  "chat.info.teleport_privacy":
    "ನೀವು ದೂರದಿಂದ ಸೇರಿದ ಸ್ಥಳ. ಇದು ಈ ಕೋಶದಲ್ಲಿರುವ ಎಲ್ಲರನ್ನೂ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪುತ್ತದೆ, ಮತ್ತು ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಯಾರನ್ನೂ ತಲುಪುವುದಿಲ್ಲ.",
  "chat.info.location_off_privacy":
    "ಸ್ಥಳ ಆಫ್ ಆಗಿದೆ, ಆದ್ದರಿಂದ ಈ ಚಾನೆಲ್ ಸಮೀಪದ ಸಾಧನಗಳನ್ನು ಬ್ಲೂಟೂತ್ ಮೂಲಕ ಮಾತ್ರ ತಲುಪುತ್ತದೆ. ಅದರ ಪ್ರದೇಶದ ಕೋಶವನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪಲು ಸ್ಥಳವನ್ನು ಆನ್ ಮಾಡಿ.",
  "chat.info.invite_privacy":
    "ನೀವು ಲಿಂಕ್ ಮೂಲಕ ಆಹ್ವಾನಿಸುವ ಜನರು ಮಾತ್ರ ಇದನ್ನು ಓದಬಹುದು. ಇದು ಇತರ ಎಲ್ಲರಿಂದ, ಸಮೀಪದ ಜನರಿಂದಲೂ, ಮರೆಯಾಗಿರುತ್ತದೆ.",
  "chat.info.public_privacy":
    "ಸೇರುವ ಯಾರಾದರೂ ಪ್ರತಿಯೊಂದು ಸಂದೇಶವನ್ನು ಓದಬಹುದು. ಖಾಸಗಿ ಸಂಭಾಷಣೆಗೆ ನೇರ ಸಂದೇಶ ಬಳಸಿ; ನೇರ ಸಂದೇಶಗಳು ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿರುತ್ತವೆ.",
  "chat.info.remove_member": "ಸದಸ್ಯರನ್ನು ತೆಗೆದುಹಾಕಿ",
  "chat.info.remove_member_body":
    "{name} ಅವರನ್ನು ಗುಂಪಿನಿಂದ ತೆಗೆದುಹಾಕಬೇಕೇ? ಗುಂಪಿನ ಕೀ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವರು ಇನ್ನು ಹೊಸ ಸಂದೇಶಗಳನ್ನು ಓದಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.info.message_member": "{name} ಅವರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",
  "chat.info.remove_member_a11y": "{name} ಅವರನ್ನು ತೆಗೆದುಹಾಕಿ",
  "chat.info.no_addable": "ಸೇರಿಸಲು ತಲುಪಬಹುದಾದ ಜನರಿಲ್ಲ. ಸದಸ್ಯರು ಸಮೀಪದಲ್ಲಿರಬೇಕು.",
  "chat.info.teleported_tag": "{level}  ·  ದೂರದಿಂದ",
  "chat.info.active": "ಸಕ್ರಿಯ",
  "chat.info.members": "ಸದಸ್ಯರು",
  "chat.info.bookmark": "ಈ ಸ್ಥಳವನ್ನು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿ",
  "chat.info.remove_bookmark": "ಬುಕ್‌ಮಾರ್ಕ್ ತೆಗೆದುಹಾಕಿ",
  "chat.info.default_notice":
    "ಡೀಫಾಲ್ಟ್ ಚಾನೆಲ್‌ಗಳನ್ನು ತೊರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ. ಅವು Airhop ಮೆಶ್ ಪ್ರೋಟೋಕಾಲ್‌ನ ಭಾಗವಾಗಿವೆ.",
  "chat.info.custom_channel": "ಕಸ್ಟಮ್ ಚಾನೆಲ್",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash ನಕಲಿಸಿ",
  "chat.info.relays": "ರಿಲೇಗಳು",
  "chat.info.show_relays": "ಈ ಚಾನೆಲ್ ಅನ್ನು ಸಾಗಿಸುತ್ತಿರುವ ರಿಲೇಗಳನ್ನು ತೋರಿಸಿ",
  "chat.info.relay_custom": "ಕಸ್ಟಮ್",
  "chat.info.relays_none": "ಯಾವುದೂ ಇಲ್ಲ. ಈ ಕೋಶ ಸದ್ಯಕ್ಕೆ ಬ್ಲೂಟೂತ್ ಮಾತ್ರ.",
  "chat.info.search_members": "ಸದಸ್ಯರನ್ನು ಹುಡುಕಿ",
  "chat.info.search_members_placeholder": "ಸದಸ್ಯರನ್ನು ಹುಡುಕಿ…",
  "chat.info.teleported": "ದೂರದಿಂದ",
  "chat.info.creator": "ರಚಿಸಿದವರು",
  "chat.info.no_matches": "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಗಳಿಲ್ಲ",
  "chat.info.no_one_here": "ಇಲ್ಲಿ ಇನ್ನೂ ಯಾರೂ ಇಲ್ಲ",
  "chat.info.add_members": "ಸದಸ್ಯರನ್ನು ಸೇರಿಸಿ",
  "chat.info.add_selected": "ಆಯ್ಕೆಮಾಡಿದ ಸದಸ್ಯರನ್ನು ಸೇರಿಸಿ",
  "chat.info.add": "ಸೇರಿಸಿ",
  "chat.info.leave_group": "ಗುಂಪು ತೊರೆಯಿರಿ",
  "chat.info.leave_channel": "ಚಾನೆಲ್ ತೊರೆಯಿರಿ",
  "chat.info.leave": "ತೊರೆಯಿರಿ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "ಚಾಟ್ ಆರಂಭಿಸಿದ ದಿನಾಂಕ: {date}",
  "chat.contact.verified_since": "ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ: {date}",
  "chat.contact.anonymous": "ಅನಾಮಧೇಯ",
  "chat.contact.anonymous_desc":
    "ಪರಿಶೀಲಿಸಲು ಯಾವುದೇ ಶಾಶ್ವತ ಗುರುತು ಇಲ್ಲದ geohash ತಾತ್ಕಾಲಿಕ ಹೆಸರು",
  "chat.contact.verified": "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
  "chat.contact.verified_desc": "ಅವರ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗಿದೆ",
  "chat.contact.verified_desc_compared": "ಅವರೊಂದಿಗೆ ಕೋಡ್‌ಗಳನ್ನು ಹೋಲಿಸಲಾಗಿದೆ",
  "chat.contact.not_verified": "ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ",
  "chat.contact.not_verified_desc":
    "ಇದು ನಿಜವಾಗಿಯೂ ಅವರೇ ಎಂದು ದೃಢೀಕರಿಸಲು, ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಅಥವಾ ಕರೆಯಲ್ಲಿ ಒಂದು ಕೋಡ್ ಹೋಲಿಸಿ",
  "chat.contact.e2ee": "ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿದೆ",
  "chat.contact.e2ee_nostr":
    "NIP-17 ಗಿಫ್ಟ್-ರ‍್ಯಾಪ್ ಮಾಡಲಾಗಿದೆ, ಆದ್ದರಿಂದ ರಿಲೇಗಳು ಇದನ್ನು ಓದಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "chat.contact.e2ee_mesh": "Noise XX, ಜೊತೆಗೆ Airhop ಸಾಧನಗಳ ನಡುವೆ Double Ratchet",
  "chat.contact.copy_nostr": "Nostr ಸಾರ್ವಜನಿಕ ಕೀ ನಕಲಿಸಿ",
  "chat.contact.nostr_key": "Nostr ಸಾರ್ವಜನಿಕ ಕೀ",
  "chat.contact.cell_key_note":
    "ಈ ಕೀ ನೀವು ಭೇಟಿಯಾದ ಪ್ರದೇಶಕ್ಕೆ ಸೇರಿದ್ದು. ನಿಮ್ಮಲ್ಲಿ ಯಾರಾದರೂ ಸ್ಥಳ ಬದಲಿಸಿದರೆ ಇದು ಬದಲಾಗುತ್ತದೆ, ಮತ್ತು ಅದರೊಂದಿಗೆ ಸಂಭಾಷಣೆಯೂ ನಿಲ್ಲುತ್ತದೆ. ಎಲ್ಲಿಯಾದರೂ ಮಾತನಾಡುತ್ತಿರಲು ಸಂಪರ್ಕಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಿ.",
  "chat.contact.peer_name": "ಪೀರ್ ಹೆಸರು",
  "chat.contact.peer_id": "ಪೀರ್ ID",
  "chat.contact.rename": "ಮರುಹೆಸರಿಸಿ",
  "chat.contact.rename_needs_contact":
    "ನೀವು ಯಾರ ಕೀಗಳನ್ನು ಹೊಂದಿದ್ದೀರೋ ಅವರನ್ನು ಮರುಹೆಸರಿಸಬಹುದು. ಮೊದಲು ಸಂಪರ್ಕಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಿ, ನಂತರ ಇದು ನಿಮಗೆ ಮಾತ್ರ ಕಾಣುವ ಹೆಸರಾಗುತ್ತದೆ.",
  "chat.contact.rename_needs_keys":
    "ಈ ಸಂಪರ್ಕಕ್ಕೆ ಇನ್ನೂ ಕೀಗಳಿಲ್ಲ. ಅವರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ, ಅಥವಾ ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ನಂತರ ನಿಮಗೆ ಮಾತ್ರ ಕಾಣುವ ಹೆಸರನ್ನು ಅವರಿಗೆ ನೀಡಬಹುದು.",
  "chat.contact.renamed_by_you": "ಅವರಿಗೆ ನೀವು ಇಟ್ಟ ಹೆಸರು",
  "chat.contact.copy_peer_id": "ಪೀರ್ ID ನಕಲಿಸಿ",
  "chat.contact.verify": "ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ",
  "chat.contact.allow_ring": "ಗಂಟೆ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಅನುಮತಿಸಿ",
  "chat.contact.allow_ring_desc":
    "ಈ ಸಂಭಾಷಣೆ ಮ್ಯೂಟ್ ಆಗಿದ್ದರೂ, ನಿಮ್ಮ ಗಮನ ಸೆಳೆಯಲು ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಗಂಟೆ ಬಾರಿಸಲು ಅವರಿಗೆ ಅವಕಾಶ ನೀಡಿ. ಸೈಲೆಂಟ್ ಮೋಡ್ ಮತ್ತು “ಅಡಚಣೆ ಮಾಡಬೇಡಿ” ಆಗಲೂ ಅನ್ವಯಿಸುತ್ತವೆ.",
  "chat.contact.allow_ring_needs_keys":
    "ಈ ಸಂಪರ್ಕಕ್ಕೆ ಇನ್ನೂ ಕೀಗಳಿಲ್ಲ. ನಿಮಗೆ ಗಂಟೆ ಬಾರಿಸಲು ಅವರಿಗೆ ಅವಕಾಶ ನೀಡಲು, ಅವರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "chat.contact.allow_ring_master_off":
    "ನೀವು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ “{setting}” ಆನ್ ಮಾಡುವವರೆಗೆ ಯಾರೂ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಗಂಟೆ ಬಾರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.contact.ring_action": "ಗಂಟೆ ಬಾರಿಸಿ",
  "chat.contact.ringing": "ಗಂಟೆ ಬಾರಿಸಲಾಗುತ್ತಿದೆ…",
  "chat.contact.ring_hint_nearby":
    "ಅವರು ಸಮೀಪದಲ್ಲಿರುವಾಗ ಮಾತ್ರ ಗಂಟೆ ಬಾರಿಸುವುದು ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  "chat.contact.ring_hint_not_allowed": "ಅವರಿಗೆ ಗಂಟೆ ಬಾರಿಸಲು ಅವರು ನಿಮಗೆ ಅನುಮತಿಸಿಲ್ಲ",
  "chat.contact.ring_hint_snoozed": "ಅವರು ಸದ್ಯಕ್ಕೆ ಗಂಟೆ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸ್ನೂಜ್ ಮಾಡಿದ್ದಾರೆ",
  "chat.contact.ring_hint_too_soon": "ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ಹಿಂದೆಯಷ್ಟೇ ಅವರಿಗೆ ಗಂಟೆ ಬಾರಿಸಲಾಗಿದೆ",
  "chat.contact.ring_hint_again_in": "{time} ನಂತರ ಮತ್ತೆ ಗಂಟೆ ಬಾರಿಸಿ",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ಪ್ರಕಟಣೆಗಳು",
  "chat.notices.post_area": "ಈ ಪ್ರದೇಶಕ್ಕೆ ಪ್ರಕಟಣೆ ಹಾಕಿ",
  "chat.notices.post_mesh": "ಮೆಶ್‌ಗೆ ಪ್ರಕಟಣೆ ಹಾಕಿ",
  "chat.notices.mark_urgent": "ತುರ್ತು ಎಂದು ಗುರುತಿಸಿ",
  "chat.notices.post": "ಪ್ರಕಟಣೆ ಹಾಕಿ",
  "chat.notices.post_short": "ಹಾಕಿ",
  "chat.notices.delete": "ಪ್ರಕಟಣೆ ಅಳಿಸಿ",
  "chat.notices.delete_title": "ಈ ಪ್ರಕಟಣೆಯನ್ನು ಅಳಿಸಬೇಕೇ?",
  "chat.notices.delete_body":
    "ಇದನ್ನು ಹೊಂದಿರುವ ಎಲ್ಲರಿಗೂ ಅದನ್ನು ತೆಗೆದುಹಾಕಲು ಕೇಳಲಾಗುತ್ತದೆ. ನೀವು ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.notices.permanent": "ಶಾಶ್ವತ",
  "chat.notices.fades_soon": "ಶೀಘ್ರದಲ್ಲೇ ಮಾಸುತ್ತದೆ",
  "chat.notices.1_hour": "1 ಗಂಟೆ",
  "chat.notices.6_hours": "6 ಗಂಟೆ",
  "chat.notices.24_hours": "24 ಗಂಟೆ",
  "chat.notices.7_days": "7 ದಿನ",
  "chat.notices.fading": "ಮಾಸುತ್ತಿದೆ",
  "chat.notices.scope_geo": "ಸ್ಥಳ",
  "chat.notices.scope_mesh": "ಮೆಶ್",
  "chat.notices.urgent_short": "ತುರ್ತು",
  "chat.notices.permanent_warning":
    "ಎಂದಿಗೂ ಮಾಸುವುದಿಲ್ಲ. ಸಾರ್ವಜನಿಕ ಮತ್ತು ಈ ಪ್ರದೇಶಕ್ಕೆ ಸಂಬಂಧಿಸಿದ್ದು, ಮತ್ತು ನೀವು ಅದನ್ನು ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.notices.none": "ಇನ್ನೂ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ. ಇತರರಿಗಾಗಿ ಇಲ್ಲಿ ಉಳಿಯುವಂತೆ ಒಂದನ್ನು ಹಾಕಿ.",

  // ---- Chats: search results ----
  "chat.search.photos": "ಫೋಟೋಗಳು",
  "chat.search.videos": "ವೀಡಿಯೊಗಳು",
  "chat.search.audio": "ಆಡಿಯೊ",
  "chat.search.documents": "ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳು",
  "chat.search.links": "ಲಿಂಕ್‌ಗಳು",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "{filter} ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ",
  "chat.search.no_photos": "ಇನ್ನೂ ಫೋಟೋಗಳಿಲ್ಲ",
  "chat.search.no_videos": "ಇನ್ನೂ ವೀಡಿಯೊಗಳಿಲ್ಲ",
  "chat.search.no_audio": "ಇನ್ನೂ ಆಡಿಯೊ ಇಲ್ಲ",
  "chat.search.no_documents": "ಇನ್ನೂ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳಿಲ್ಲ",
  "chat.search.no_links": "ಇನ್ನೂ ಲಿಂಕ್‌ಗಳಿಲ್ಲ",
  "chat.search.no_ecash": "ಇನ್ನೂ ecash ಇಲ್ಲ",
  "chat.search.no_photos_matching": "“{query}” ಗೆ ಹೊಂದುವ ಫೋಟೋಗಳಿಲ್ಲ",
  "chat.search.no_videos_matching": "“{query}” ಗೆ ಹೊಂದುವ ವೀಡಿಯೊಗಳಿಲ್ಲ",
  "chat.search.no_audio_matching": "“{query}” ಗೆ ಹೊಂದುವ ಆಡಿಯೊ ಇಲ್ಲ",
  "chat.search.no_documents_matching": "“{query}” ಗೆ ಹೊಂದುವ ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳಿಲ್ಲ",
  "chat.search.no_links_matching": "“{query}” ಗೆ ಹೊಂದುವ ಲಿಂಕ್‌ಗಳಿಲ್ಲ",
  "chat.search.no_ecash_matching": "“{query}” ಗೆ ಹೊಂದುವ ecash ಇಲ್ಲ",
  "chat.search.result_a11y": "{chat}, {sender} ಅವರಿಂದ {kind}",
  "chat.search.result_mine_a11y": "{chat}, ನೀವು ಕಳುಹಿಸಿದ {kind}",
  "chat.search.section_chats": "ಚಾಟ್‌ಗಳು",
  "chat.search.section_messages": "ಸಂದೇಶಗಳು",
  "chat.search.section_notices": "ಪ್ರಕಟಣೆಗಳು",
  "chat.search.hint": "ಸಂದೇಶಗಳು ಮತ್ತು ಚಾಟ್‌ಗಳನ್ನು ಹುಡುಕಿ, ಅಥವಾ ಮೇಲಿನ ಫಿಲ್ಟರ್ ಆಯ್ಕೆಮಾಡಿ.",
  "chat.search.no_results": "“{query}” ಗೆ ಯಾವುದೇ ಫಲಿತಾಂಶಗಳಿಲ್ಲ",
  "chat.search.open_chat": "{name} ತೆರೆಯಿರಿ",
  "chat.search.message_a11y": "{chat}, {sender} ಅವರಿಂದ ಸಂದೇಶ: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ನಿಮ್ಮ ಸಂದೇಶ: {snippet}",
  "chat.search.notice_a11y": "{chat}, {author} ಅವರಿಂದ ಪ್ರಕಟಣೆ: {snippet}",
  "chat.search.urgent": "ತುರ್ತು ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ಎಲ್ಲವನ್ನೂ ಓದಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
  "chat.notif.clear_list": "ಪಟ್ಟಿ ತೆರವುಗೊಳಿಸಿ",
  "chat.notif.title": "ಅಧಿಸೂಚನೆಗಳು",
  "chat.notif.clear_short": "ತೆರವುಗೊಳಿಸಿ",
  "chat.notif.close": "ಅಧಿಸೂಚನೆಗಳನ್ನು ಮುಚ್ಚಿ",
  "chat.notif.none": "ಇನ್ನೂ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ",
  "chat.notif.none_desc":
    "ನಿಮ್ಮ ಚಾನೆಲ್‌ಗಳು ಮತ್ತು ಚಾಟ್‌ಗಳ ಸಂದೇಶಗಳು, ಉಲ್ಲೇಖಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
  "chat.notif.new": "ಹೊಸದು",
  "chat.notif.notice_in": "{channel} ನಲ್ಲಿ ಪ್ರಕಟಣೆ",
  "chat.notif.in_room": "{room} ನಲ್ಲಿ",

  // ---- Chats: forward ----
  "chat.forward.title": "ಫಾರ್ವರ್ಡ್ ಮಾಡಿ…",
  "chat.forward.to": "ಫಾರ್ವರ್ಡ್ ಮಾಡಿ: {name}",
  "chat.forward.cant_send_here": "ಇಲ್ಲಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "chat.forward.cant_send_to": "ಫಾರ್ವರ್ಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ: {name}",
  "chat.forward.too_long_for_dm":
    "ನೇರ ಸಂದೇಶಕ್ಕೆ ತುಂಬಾ ಉದ್ದವಾಗಿದೆ. ಬದಲಿಗೆ ಅದನ್ನು ಚಾನೆಲ್ ಅಥವಾ ಗುಂಪಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ.",
  "chat.forward.too_long_for_public":
    "ಸಾರ್ವಜನಿಕ ರೂಮ್‌ಗೆ ತುಂಬಾ ಉದ್ದವಾಗಿದೆ, ಅಲ್ಲಿ ಅದನ್ನು ಸ್ಪ್ಯಾಮ್ ಎಂದು ಮರೆಮಾಡಲಾಗುತ್ತದೆ. ಬದಲಿಗೆ ಅದನ್ನು ಗುಂಪಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ.",
  "chat.forward.channels": "ಚಾನೆಲ್‌ಗಳು",
  "chat.forward.groups": "ಗುಂಪುಗಳು",
  "chat.forward.locations": "ಸ್ಥಳಗಳು",
  "chat.forward.dms": "ನೇರ ಸಂದೇಶಗಳು",
  "chat.forward.none": "ಇನ್ನೂ ಬೇರೆ ಚಾಟ್‌ಗಳಿಲ್ಲ",
  "chat.forward.app_row": "ಫಾರ್ವರ್ಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ",
  "chat.forward.app_row_body":
    "ಈ ಸಾಲು ಒಬ್ಬ ವ್ಯಕ್ತಿಯಿಂದಲ್ಲ, Airhop ನಿಂದ ಬಂದಿದೆ, ಆದ್ದರಿಂದ ಮುಂದೆ ಕಳುಹಿಸಲು ಏನೂ ಇಲ್ಲ.",
  "chat.forward.has_ecash":
    "ಇದರಲ್ಲಿ ecash ಇದೆ, ಮತ್ತು ಮೊದಲು ಪಡೆದುಕೊಳ್ಳುವವರು ಹಣವನ್ನು ಇರಿಸಿಕೊಳ್ಳುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಇದನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.",
  "chat.forward.public_title": "{name} ಚಾನೆಲ್‌ಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಕೇ?",
  "chat.forward.public_mesh_body":
    "ಅಲ್ಲಿ ಸಮೀಪದ ಯಾರಾದರೂ ಇದನ್ನು ಓದಬಹುದು, ಮತ್ತು ಇದನ್ನು ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "chat.forward.public_geo_body":
    "ಈ ಪ್ರದೇಶದಲ್ಲಿರುವ ಯಾರಾದರೂ ಅಲ್ಲಿ ಇದನ್ನು ಓದಬಹುದು, ಸಾರ್ವಜನಿಕ ಇಂಟರ್ನೆಟ್ ರಿಲೇಗಳಲ್ಲಿಯೂ ಸಹ, ಮತ್ತು ಇದನ್ನು ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "ಮೆಶ್ ಆರಂಭಿಸಲಾಗುತ್ತಿದೆ…",
  "mesh.banner.no_bluetooth": "ಈ ಸಾಧನದಲ್ಲಿ ಬ್ಲೂಟೂತ್ ಇಲ್ಲ · ಇಂಟರ್ನೆಟ್ ಮಾತ್ರ",
  "mesh.banner.bluetooth_off": "ಬ್ಲೂಟೂತ್ ಆಫ್ · ಮೆಶ್ ಲಭ್ಯವಿಲ್ಲ",
  "mesh.banner.bluetooth_off_wifi": "ಬ್ಲೂಟೂತ್ ಆಫ್ · ಮೆಶ್ ವೈ-ಫೈ ಮೂಲಕ ಚಾಲನೆಯಲ್ಲಿದೆ",
  "mesh.banner.permission_needed": "ಬ್ಲೂಟೂತ್ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ",
  "mesh.banner.blocked": "ಬ್ಲೂಟೂತ್ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ · ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿಸಿ",
  "mesh.banner.advertising_unsupported":
    "ಈ ಫೋನ್ ಇತರರನ್ನು ನೋಡಬಹುದು ಆದರೆ ಇತರರು ಇದನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "mesh.banner.paused": "ಮೆಶ್ ವಿರಾಮಗೊಂಡಿದೆ · ನಿಮ್ಮ ಸ್ಥಿತಿ “ದೂರದಲ್ಲಿ”",
  "mesh.banner.location_off": "ಸ್ಥಳ ಆಫ್ · ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳು ಸಮೀಪವನ್ನು ಮಾತ್ರ ತಲುಪುತ್ತವೆ",
  "mesh.banner.battery_saver": "ಬ್ಯಾಟರಿ ಸೇವರ್ · ಕಡಿಮೆ ಬಾರಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ",
  "mesh.banner.wipe_incomplete":
    "ಅಳಿಸುವಿಕೆ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ · ಕೆಲವು ಡೇಟಾ ಉಳಿದಿರಬಹುದು, ಮತ್ತೆ ತೆರೆದರೆ ಮರುಪ್ರಯತ್ನಿಸುತ್ತದೆ",
  "mesh.banner.identity_elsewhere":
    "ನಿಮ್ಮ ಗುರುತು ಇನ್ನೊಂದು ಫೋನ್‌ನಲ್ಲೂ ಇದೆ · ನೀವು ಬಳಸದ ಫೋನ್ ಅನ್ನು ಪೂರ್ತಿ ಅಳಿಸಿ",
  "mesh.banner.wifi_off": "ವೈ-ಫೈ ಆಫ್ · ದೊಡ್ಡ ಫೈಲ್‌ಗಳು ನಿಧಾನವಾಗಿ ಹೋಗುತ್ತವೆ",
  "mesh.banner.clock_skew":
    "ಈ ಫೋನ್‌ನ ಗಡಿಯಾರ ತಪ್ಪಾಗಿದೆ · ದಿನಾಂಕ ಮತ್ತು ಸಮಯವನ್ನು ಸ್ವಯಂಚಾಲಿತಕ್ಕೆ ಹೊಂದಿಸಿ",
  "mesh.banner.internet_off": "ಇಂಟರ್ನೆಟ್ ಆಫ್ · ಬ್ಲೂಟೂತ್ ಮಾತ್ರ",
  "mesh.banner.relaying": "ಸ್ಥಳೀಯ ಜನರಿಲ್ಲ · Nostr ಮೂಲಕ ರವಾನಿಸಲಾಗುತ್ತಿದೆ",
  "mesh.banner.tor": "Tor ಆನ್ ಆಗಿದೆ · ಇಂಟರ್ನೆಟ್ ಟ್ರಾಫಿಕ್ ಅದರ ಮೂಲಕ ಹೋಗುತ್ತದೆ",
  "mesh.banner.tor_starting": "Tor ಆರಂಭಿಸಲಾಗುತ್ತಿದೆ · ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ",
  "mesh.banner.tor_blocked": "Tor ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ · ಮೆಶ್ ಆಗಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  "mesh.banner.gateway":
    "ಇಂಟರ್ನೆಟ್ ಗೇಟ್‌ವೇ ಆನ್ ಆಗಿದೆ · ಸಮೀಪದ ಜನರ ಸಂದೇಶಗಳನ್ನು ರವಾನಿಸುತ್ತಿದೆ",
  "mesh.banner.bridge": "ಮೆಶ್ ಸೇತುವೆ ಆನ್ ಆಗಿದೆ · ಸಾರ್ವಜನಿಕ ಚಾಟ್ ಜೋಡಿಸಲಾಗಿದೆ",
  "mesh.banner.background_limits": "{brand} ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಮೆಶ್ ಅನ್ನು ವಿರಾಮಗೊಳಿಸಬಹುದು",
  "mesh.banner.action.turn_on": "ಆನ್ ಮಾಡಿ",
  "mesh.banner.action.allow": "ಅನುಮತಿಸಿ",
  "mesh.banner.action.resume": "ಮುಂದುವರಿಸಿ",
  "mesh.banner.action.fix": "ಸರಿಪಡಿಸಿ",
  "mesh.banner.hint.resume": "ಮೆಶ್ ಅನ್ನು ಮತ್ತೆ ಆರಂಭಿಸುತ್ತದೆ",
  "mesh.banner.hint.enable_bluetooth": "ಬ್ಲೂಟೂತ್ ಆನ್ ಮಾಡಲು Android ಅನ್ನು ಕೇಳುತ್ತದೆ",
  "mesh.banner.hint.app_settings":
    "ಸಿಸ್ಟಂ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ Airhop ನ ಅನುಮತಿಗಳನ್ನು ತೆರೆಯುತ್ತದೆ",
  "mesh.banner.hint.battery_settings":
    "ಈ ಫೋನ್‌ನ ಹಿನ್ನೆಲೆ ಚಟುವಟಿಕೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ತೆರೆಯುತ್ತದೆ",
  "mesh.banner.hint.tor_settings": "Airhop ನ Tor ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ತೆರೆಯುತ್ತದೆ",
  "mesh.banner.hint.enable_location":
    "ಸ್ಥಳ ಪ್ರವೇಶವನ್ನು ಕೇಳುತ್ತದೆ, ಅಥವಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅದನ್ನು ಹೇಗೆ ಅನುಮತಿಸುವುದು ಎಂದು ವಿವರಿಸುತ್ತದೆ",
  "mesh.banner.dismiss": "ವಜಾಗೊಳಿಸಿ: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ಈ ಟಿಪ್ಪಣಿಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಮರೆಮಾಡುತ್ತದೆ",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "ಸಮೀಪದ ಜನರಿಗಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ…",
  "mesh.radar.starting": "ಮೆಶ್ ಆರಂಭಿಸಲಾಗುತ್ತಿದೆ…",
  "mesh.radar.no_bluetooth": "ಈ ಸಾಧನದಲ್ಲಿ ಬ್ಲೂಟೂತ್ ಇಲ್ಲ",
  "mesh.radar.bluetooth_off": "ಬ್ಲೂಟೂತ್ ಆಫ್ · ಸ್ಕ್ಯಾನ್ ಮಾಡುತ್ತಿಲ್ಲ",
  "mesh.radar.permission_needed": "ಬ್ಲೂಟೂತ್ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ",
  "mesh.radar.blocked": "ಬ್ಲೂಟೂತ್ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ",
  "mesh.radar.hint_rings": "ವೃತ್ತಗಳು BLE ಸಿಗ್ನಲ್ ಸಾಮರ್ಥ್ಯವನ್ನು ತೋರಿಸುತ್ತವೆ, ದೂರವನ್ನಲ್ಲ",
  "mesh.radar.hint_checking": "ಬ್ಲೂಟೂತ್ ಮತ್ತು ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ",
  "mesh.radar.hint_internet": "ಸಂದೇಶಗಳು ಆಗಲೂ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಗುತ್ತವೆ",
  "mesh.radar.hint_turn_on": "ಜನರನ್ನು ಕಂಡುಹಿಡಿಯಲು ಬ್ಲೂಟೂತ್ ಆನ್ ಮಾಡಿ",
  "mesh.radar.hint_allow": "ಜನರನ್ನು ಕಂಡುಹಿಡಿಯಲು ಬ್ಲೂಟೂತ್ ಅನುಮತಿಸಿ",
  "mesh.radar.hint_allow_settings": "ಜನರನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಬ್ಲೂಟೂತ್ ಅನುಮತಿಸಿ",
  "mesh.radar.signal_strong": "ಬಲವಾದ",
  "mesh.radar.signal_medium": "ಮಧ್ಯಮ",
  "mesh.radar.signal_weak": "ದುರ್ಬಲ",
  "mesh.radar.you_center": "ನೀವು, ಮೆಶ್‌ನ ಕೇಂದ್ರದಲ್ಲಿ",
  "mesh.radar.sonar_hint": "ಸೋನಾರ್ ಸ್ವೀಪ್ ಪ್ಲೇ ಮಾಡುತ್ತದೆ. ಸ್ಕ್ಯಾನಿಂಗ್ ಈಗಾಗಲೇ ನಿರಂತರವಾಗಿದೆ.",
  "mesh.radar.paused": "ಮೆಶ್ ವಿರಾಮಗೊಂಡಿದೆ · ನಿಮ್ಮ ಸ್ಥಿತಿ “ದೂರದಲ್ಲಿ”",
  "mesh.radar.ring_hint": "ವೃತ್ತದ ಸ್ಥಾನವು ಸಿಗ್ನಲ್ ಸಾಮರ್ಥ್ಯವನ್ನು ಸೂಚಿಸುತ್ತದೆ, ದೂರವನ್ನಲ್ಲ",
  "mesh.radar.set_online":
    "ಜನರನ್ನು ಕಂಡುಹಿಡಿಯಲು “ನೀವು” ಟ್ಯಾಬ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸ್ಥಿತಿಯನ್ನು “ಆನ್‌ಲೈನ್” ಎಂದು ಹೊಂದಿಸಿ",
  "mesh.radar.peer_in_range": "{name}, ವ್ಯಾಪ್ತಿಯಲ್ಲಿ",
  "mesh.radar.peer_recent": "{name}, ಇತ್ತೀಚೆಗೆ ಕಂಡುಬಂದಿದ್ದಾರೆ",
  "mesh.radar.relay_in_range": "{name}, ರವಾನೆ ಸಾಧನ, ವ್ಯಾಪ್ತಿಯಲ್ಲಿ",
  "mesh.radar.relay_recent": "{name}, ರವಾನೆ ಸಾಧನ, ಇತ್ತೀಚೆಗೆ ಕಂಡುಬಂದಿದೆ",
  "mesh.radar.peer_hint": "ಈ ವ್ಯಕ್ತಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು ಅಥವಾ ಪಾವತಿಸಲು ಆಯ್ಕೆಗಳನ್ನು ತೆರೆಯುತ್ತದೆ",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "ಸಮೀಪದಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ",
  "mesh.peer.none_desc":
    "ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಇತರ Airhop ಅಥವಾ bitchat ಸಾಧನಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
  "mesh.peer.id_copied": "ಪೀರ್ ID ನಕಲಿಸಲಾಗಿದೆ",
  "mesh.peer.copy_id": "ಪೀರ್ ID ನಕಲಿಸಿ",
  "mesh.peer.their_name": "ಅವರು ಬಳಸುವ ಹೆಸರು: {name}",
  "mesh.peer.in_range": "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ",
  "mesh.peer.relay": "ರವಾನೆ ಸಾಧನ",
  "mesh.peer.relay_body":
    "ಮೆಶ್ ಅನ್ನು ವಿಸ್ತರಿಸಲು ಯಾರೋ ಚಾಲನೆಯಲ್ಲಿ ಬಿಟ್ಟಿರುವ ರೇಡಿಯೊ. ಇದು ತಾನು ಓದಲಾಗದ ಸಂದೇಶಗಳನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಇಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಲು ಯಾರೂ ಇಲ್ಲ.",
  "mesh.peer.relay_firmware": "ಫರ್ಮ್‌ವೇರ್ {version}",
  "mesh.peer.relay_named": "{name}, ರವಾನೆ ಸಾಧನ",
  "mesh.peer.send_dm": "ನೇರ ಸಂದೇಶ ಕಳುಹಿಸಿ",
  "mesh.peer.message": "ಸಂದೇಶ",
  "mesh.peer.send_sats": "ecash ಕಳುಹಿಸಿ",
  "mesh.peer.view_peer_online": "{name} ಅವರನ್ನು ನೋಡಿ, ಆನ್‌ಲೈನ್",
  "mesh.peer.view_relay_online": "{name} ನೋಡಿ, ಆನ್‌ಲೈನ್, ರವಾನೆ ಸಾಧನ",
  "mesh.peer.last_seen_at": "ಕೊನೆಯದಾಗಿ ಕಂಡದ್ದು {ago}",
  "mesh.peer.direct": "ನೇರವಾಗಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ",
  "mesh.peer.check_distance": "ದೂರ ಅಳೆಯಿರಿ",
  "mesh.peer.checking": "ಅಳೆಯಲಾಗುತ್ತಿದೆ",
  "mesh.peer.no_reply": "ಉತ್ತರವಿಲ್ಲ",
  "mesh.peer.no_reply_hint": "ಅವರು ಸ್ಥಳ ಬದಲಿಸಿರಬಹುದು, ಅಥವಾ ಅವರ ಆ್ಯಪ್ ಉತ್ತರಿಸದಿರಬಹುದು",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "ಪ್ರದೇಶ",
  "mesh.level.province": "ಪ್ರಾಂತ್ಯ",
  "mesh.level.city": "ನಗರ",
  "mesh.level.neighborhood": "ನೆರೆಹೊರೆ",
  "mesh.level.block": "ಬೀದಿ",
  "mesh.level.building": "ಕಟ್ಟಡ",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ಖರ್ಚು ಮಾಡಬಹುದಾದ",
  "wallet.balance.unit_hint": "ಸತೋಶಿ ಮತ್ತು ಬಿಟ್‌ಕಾಯಿನ್ ನಡುವೆ ಬದಲಾಯಿಸುತ್ತದೆ",
  "wallet.balance.a11y": "ಬ್ಯಾಲೆನ್ಸ್ {value} {unit}",
  "wallet.balance.locked":
    "ವಾಲೆಟ್ ಸಂಗ್ರಹಣೆ ಲಾಕ್ ಆಗಿದೆ. ನಿಮ್ಮ ecash ಅನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಫೈಲ್‌ನಲ್ಲಿ ಇರಿಸಲಾಗಿದೆ, ಅದರ ಕೀ ಸಾಧನದ ಕೀಚೈನ್‌ನಲ್ಲಿದೆ, ಮತ್ತು ಅದನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸಾಧನವನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ ಮತ್ತು Airhop ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ.",
  "wallet.balance.tor_blocked":
    "Tor ಆನ್ ಆಗಿದೆ, ಆದ್ದರಿಂದ ಟಂಕಸಾಲೆ ವಿನಂತಿಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ: ಅವು ಸಾಮಾನ್ಯ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಗಿ ನಿಮ್ಮ IP ಅನ್ನು ನಿಮ್ಮ ecash ಜೊತೆ ಜೋಡಿಸುತ್ತವೆ. ಮೆಶ್ ಮೂಲಕ ಕಳುಹಿಸುವುದು ಮತ್ತು ಸ್ವೀಕರಿಸುವುದು ಈಗಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಆದರೂ ಟಂಕಸಾಲೆಗಳನ್ನು ತಲುಪಲು, ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ “{setting}” ಆನ್ ಮಾಡಿ.",
  "wallet.balance.offline":
    "ಆಫ್‌ಲೈನ್. ನೀವು ಈಗಲೂ ಸಮೀಪದ ಜನರಿಗೆ ಪಾವತಿಸಬಹುದು ಮತ್ತು ಟೋಕನ್‌ಗಳನ್ನು ಕಳುಹಿಸಬಹುದು.",
  "wallet.balance.internet_off":
    "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದೆ, ಆದ್ದರಿಂದ ವಾಲೆಟ್ ಸಮೀಪದಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಟಂಕಸಾಲೆಗಳನ್ನು ತಲುಪಲು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ “{setting}” ಆನ್ ಮಾಡಿ.",
  "wallet.balance.unconfirmed_note": "{amount} ಇನ್ನೂ ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ",
  "wallet.balance.reserved_note": "ಪ್ರಗತಿಯಲ್ಲಿರುವ ಕಳುಹಿಸುವಿಕೆಗಾಗಿ {amount} ಮೀಸಲಿಡಲಾಗಿದೆ",
  "wallet.balance.other_mint_note": "{amount} ಬೇರೆ ಟಂಕಸಾಲೆ ಖಾತೆಯಲ್ಲಿದೆ",
  "wallet.balance.test_mint_note":
    "ಪರೀಕ್ಷಾ ಟಂಕಸಾಲೆಯ ಆಟದ ಹಣವನ್ನು ಒಳಗೊಂಡಿದೆ. ಇದು ಬಿಟ್‌ಕಾಯಿನ್ ಅಲ್ಲ ಮತ್ತು ನಗದಾಗಿ ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.token": "ಟೋಕನ್",
  "wallet.action.send_disabled":
    "ecash ಟೋಕನ್ ಕಳುಹಿಸಿ, ಬ್ಯಾಲೆನ್ಸ್ ಖಾಲಿ ಇರುವುದರಿಂದ ಲಭ್ಯವಿಲ್ಲ",
  "wallet.action.scan": "ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.action.scan_a11y": "ಟೋಕನ್, ಇನ್‌ವಾಯ್ಸ್ ಅಥವಾ npub ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.choose.paste": "ಟೋಕನ್ ಅಂಟಿಸಿ",
  "wallet.choose.paste_desc": "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  "wallet.choose.scan": "QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.choose.scan_desc": "ಯಾವುದೇ ವಾಲೆಟ್‌ನ Cashu ಟೋಕನ್",
  "wallet.choose.topup": "Lightning ಮೂಲಕ ಟಾಪ್ ಅಪ್ ಮಾಡಿ",
  "wallet.choose.topup_desc": "ಯಾವುದೇ Lightning ವಾಲೆಟ್‌ನಿಂದ ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಿ",
  "wallet.choose.token": "ಟೋಕನ್ ರಚಿಸಿ",
  "wallet.choose.token_desc": "ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ QR ಕೋಡ್ ತೋರಿಸಿ, ಆಫ್‌ಲೈನ್‌ನಲ್ಲೂ",
  "wallet.choose.zap": "Nostr ಸಂಪರ್ಕಕ್ಕೆ zap ಕಳುಹಿಸಿ",
  "wallet.choose.zap_desc": "ಅವರ npub ಗೆ, ಇಂಟರ್ನೆಟ್ ಮೂಲಕ",
  "wallet.choose.invoice": "Lightning ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಿ",
  "wallet.choose.invoice_desc": "ಯಾವುದೇ Lightning ವಾಲೆಟ್‌ಗೆ ನಗದಾಗಿ ಹಿಂಪಡೆಯಿರಿ",
  "wallet.choose.tor_paused": "Tor ಆನ್ ಇರುವಾಗ ವಿರಾಮದಲ್ಲಿದೆ",
  "wallet.choose.offline": "ಇಂಟರ್ನೆಟ್ ಬೇಕು",
  "wallet.choose.internet_off": "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದೆ",
  "wallet.choose.needs_mint": "ಮೊದಲು ಟಂಕಸಾಲೆ ಸೇರಿಸಿ",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ಟೋಕನ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.send.unverified_note":
    "ಈ ಪಾವತಿಯ ಒಂದು ಭಾಗ ಟಂಕಸಾಲೆ ಇನ್ನೂ ದೃಢೀಕರಿಸದ ecash ಆಗಿದೆ.",
  "wallet.send.title": "ecash ಕಳುಹಿಸಿ",
  "wallet.send.amount_in": "ಮೊತ್ತ ({unit})",
  "wallet.send.body":
    "ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಇರುವ ecash ನಿಂದ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ರಚಿಸಲಾಗುತ್ತದೆ. ಟೋಕನ್ ತಲುಪಿದೆ ಎಂದು ನೀವು ದೃಢೀಕರಿಸುವವರೆಗೆ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ನಿಂದ ಏನೂ ಶಾಶ್ವತವಾಗಿ ಹೋಗುವುದಿಲ್ಲ.",
  "wallet.send.fee_note":
    "{spend} {unit} ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ನಿಂದ ಹೋಗುತ್ತದೆ; ಹೆಚ್ಚುವರಿ {fee}, ಇಲ್ಲದಿದ್ದರೆ ಅವರು ಪಾವತಿಸಬೇಕಾದ ಟಂಕಸಾಲೆ ಶುಲ್ಕವನ್ನು ಭರಿಸುತ್ತದೆ",
  "wallet.send.qr_too_big":
    "ಈ ಟೋಕನ್ ತುಂಬಾ ನಾಣ್ಯಗಳಾಗಿ ಹಂಚಿಹೋಗಿರುವುದರಿಂದ QR ಕೋಡ್‌ನಲ್ಲಿ ಹಿಡಿಸುವುದಿಲ್ಲ. ಬದಲಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ನಕಲಿಸಿ, ಇಲ್ಲವೇ ಒಗ್ಗೂಡಿಸಲು ಟಂಕಸಾಲೆಯಲ್ಲಿ ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
  "wallet.send.bearer_note":
    "ಈ ಸ್ಟ್ರಿಂಗ್ ಯಾರ ಬಳಿ ಇದೆಯೋ ಅವರೇ ಹಣದ ಮಾಲೀಕರು. ನಾಣ್ಯಗಳನ್ನು ಮೀಸಲಿಡಲಾಗಿದೆ, ಖರ್ಚು ಮಾಡಿಲ್ಲ: ಇದು ಯಾರನ್ನೂ ತಲುಪದಿದ್ದರೆ “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿ ನೀವು ಅವುಗಳನ್ನು ಮರಳಿ ಪಡೆಯಬಹುದು.",
  "wallet.send.qr_too_big_short":
    "ಈ ಟೋಕನ್ ತುಂಬಾ ನಾಣ್ಯಗಳಾಗಿ ಹಂಚಿಹೋಗಿರುವುದರಿಂದ QR ಕೋಡ್‌ನಲ್ಲಿ ಹಿಡಿಸುವುದಿಲ್ಲ. ಬದಲಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ನಕಲಿಸಿ.",
  "wallet.send.scan_note":
    "ಅವರ ವಾಲೆಟ್‌ನಿಂದ ಇದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಹೇಳಿ. ತಲುಪಿದೆ ಎಂದು ನೀವು ಗುರುತಿಸುವವರೆಗೆ ಇದನ್ನು ಮರಳಿ ಪಡೆಯಬಹುದು.",
  "wallet.send.mesh_note":
    "ಟೋಕನ್ ಮೆಶ್ ಮೂಲಕ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ನೇರ ಸಂದೇಶವಾಗಿ ಹೋಗುತ್ತದೆ. ಇಂಟರ್ನೆಟ್ ಬೇಕಿಲ್ಲ.",
  "wallet.send.no_peers_note":
    "ಸಮೀಪದ ಸಾಧನಗಳನ್ನು ಹುಡುಕಲು “ಮೆಶ್” ಟ್ಯಾಬ್ ತೆರೆಯಿರಿ, ಅಥವಾ ಟೋಕನ್ ಅನ್ನು ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ.",
  "wallet.send.send_to": "{name} ಅವರಿಗೆ ಕಳುಹಿಸಿ",
  "wallet.send.memo": "ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ, ಟೋಕನ್ ಜೊತೆ ಹೋಗುತ್ತದೆ)",
  "wallet.send.building": "ರಚಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.send.build": "ಟೋಕನ್ ರಚಿಸಿ",
  "wallet.send.inexact_body":
    "ನಿಮ್ಮ ನಾಣ್ಯಗಳಿಂದ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ನಿಖರವಾಗಿ {amount} {unit} ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ನೀವು ರಚಿಸಬಹುದಾದ ಅತಿ ಚಿಕ್ಕ ಟೋಕನ್ {spend} {unit}, ಮತ್ತು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಚಿಲ್ಲರೆ ಇಲ್ಲ: ಹೆಚ್ಚುವರಿ {extra} {unit} ಸ್ವೀಕರಿಸುವವರಿಗೆ ಹೋಗುತ್ತದೆ.",
  "wallet.send.send_amount": "{amount} ಕಳುಹಿಸಿ",
  "wallet.send.sent_to": "{amount} {unit}, {name} ಅವರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ",
  "wallet.send.sent_to_body":
    "{route} ಅವರಿಗೆ ತಲುಪಿದೆ ಎಂದು ನೀವು ದೃಢೀಕರಿಸುವವರೆಗೆ, ಅಥವಾ ಟೋಕನ್ ರಿಡೀಮ್ ಆಗಿದೆ ಎಂದು ಟಂಕಸಾಲೆ ತಿಳಿಸುವವರೆಗೆ, ಇದನ್ನು “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿ ಮರಳಿ ಪಡೆಯಬಹುದು.",
  "wallet.send.copy_token": "ಟೋಕನ್ ನಕಲಿಸಿ",
  "wallet.send.share_token": "ಟೋಕನ್ ಹಂಚಿಕೊಳ್ಳಿ",
  "wallet.send.open_in_wallet": "ಈ ಟೋಕನ್ ಅನ್ನು ಬೇರೆ ವಾಲೆಟ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
  "wallet.send.open_in_wallet_short": "ವಾಲೆಟ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
  "wallet.send.to_peer": "ಸಮೀಪದ ವ್ಯಕ್ತಿಗೆ ಟೋಕನ್ ಕಳುಹಿಸಿ",
  "wallet.send.to_peer_short": "ವ್ಯಕ್ತಿಗೆ ಕಳುಹಿಸಿ",
  "wallet.send.mark_delivered": "ತಲುಪಿದೆ ಎಂದು ಗುರುತಿಸಿ",
  "wallet.send.they_got_it": "ಅವರಿಗೆ ತಲುಪಿದೆ",
  "wallet.send.keep_pending": "ಈ ಕಳುಹಿಸುವಿಕೆಯನ್ನು ಬಾಕಿ ಇರಿಸಿ",
  "wallet.send.decide_later": "ನಂತರ ನಿರ್ಧರಿಸಿ",
  "wallet.send.no_peers": "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ಇದು ನಿಮ್ಮದೇ ಪಾವತಿ",
  "wallet.receive.own_payment_body":
    "ನೀವು ಇನ್ನೂ ಇತ್ಯರ್ಥಪಡಿಸದ ಕಳುಹಿಸುವಿಕೆಗಾಗಿ ಈ ನಾಣ್ಯಗಳು ಇನ್ನೂ ಮೀಸಲಾಗಿವೆ, ಆದ್ದರಿಂದ ಪಡೆದುಕೊಳ್ಳಲು ಏನೂ ಇಲ್ಲ. ಅವುಗಳನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ಹಿಂತಿರುಗಿಸಲು ಆ ಪಾವತಿಯಲ್ಲಿ “ಮರಳಿ ಪಡೆಯಿರಿ” ಬಳಸಿ.",
  "wallet.receive.already_have": "ಈಗಾಗಲೇ ನಿಮ್ಮ ವಾಲೆಟ್‌ನಲ್ಲಿದೆ",
  "wallet.receive.already_have_body":
    "ಈ ಟೋಕನ್‌ನಲ್ಲಿರುವ ಎಲ್ಲವೂ ಈಗಾಗಲೇ ಇಲ್ಲಿ ಸಂಗ್ರಹವಾಗಿದೆ, ಆದ್ದರಿಂದ ಏನನ್ನೂ ಸೇರಿಸಲಾಗಿಲ್ಲ. ಬ್ಯಾಲೆನ್ಸ್‌ಗಳು ಬದಲಾಗಿಲ್ಲ.",
  "wallet.receive.claiming": "ಇನ್ನೂ ಟಂಕಸಾಲೆಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ",
  "wallet.receive.claiming_body":
    "ಈ ಟೋಕನ್ ಅನ್ನು ಹಿಂದೆ ಪಡೆದುಕೊಂಡಿದ್ದನ್ನು ಟಂಕಸಾಲೆ ಇನ್ನೂ ದೃಢೀಕರಿಸಿಲ್ಲ, ಆದ್ದರಿಂದ ಹೊಸದಾಗಿ ಏನನ್ನೂ ಕಳುಹಿಸಲಾಗಿಲ್ಲ. ವಾಲೆಟ್ ಇದನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಇತ್ಯರ್ಥಪಡಿಸುತ್ತದೆ. ಟಂಕಸಾಲೆ ಅದನ್ನು ಸ್ವೀಕರಿಸದೇ ಇದ್ದರೆ, ನೀವು ಮತ್ತೆ ಪಡೆದುಕೊಳ್ಳಬಹುದು.",
  "wallet.receive.stored_unconfirmed":
    "{mint} ನಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ, ಆದರೆ ಇನ್ನೂ ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ ({reason}).",
  "wallet.receive.offline": "ಆಫ್‌ಲೈನ್",
  "wallet.receive.redeemed_here":
    "{mint} ನಲ್ಲಿ ರಿಡೀಮ್ ಮಾಡಲಾಗಿದೆ. ಈ ecash ಈಗ ನಿಮ್ಮದು ಮಾತ್ರ: ಕಳುಹಿಸಿದವರ ಪ್ರತಿ ಇನ್ನು ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} ನಲ್ಲಿ ರಿಡೀಮ್ ಮಾಡಲಾಗಿದೆ. ಇದು ಈಗ ನಿಮ್ಮದು ಎಂದು ಸಾಬೀತಾಗಿದೆ: ಕಳುಹಿಸಿದವರ ಬಳಿಯ ಈ ಟೋಕನ್ ಪ್ರತಿ ಇನ್ನು ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "wallet.receive.pending_unconfirmed":
    "{mint} ನಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ, ಆದರೆ ಇದು ಖರ್ಚಾಗಿಲ್ಲ ಎಂದು ಟಂಕಸಾಲೆ ಇನ್ನೂ ದೃಢೀಕರಿಸಿಲ್ಲ. ಇದರ ಸಹಿ ಸರಿಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಟೋಕನ್ ಅಸಲಿ. ನೀವು ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದ ತಕ್ಷಣ ಇದನ್ನು ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.",
  "wallet.receive.dleq_ok": "ಟಂಕಸಾಲೆಯ ಸಹಿ ಸರಿಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಟೋಕನ್ ಅಸಲಿ.",
  "wallet.receive.dleq_warning":
    "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸುವವರೆಗೆ, ಕಳುಹಿಸಿದವರು ಸೈದ್ಧಾಂತಿಕವಾಗಿ ಇದನ್ನು ಬೇರೆಡೆ ಖರ್ಚು ಮಾಡಿರಬಹುದು.",
  "wallet.receive.failed": "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.receive.title": "ecash ಸ್ವೀಕರಿಸಿ",
  "wallet.receive.body":
    "Cashu ಟೋಕನ್ ಅಂಟಿಸಿ. ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇದನ್ನು ತಕ್ಷಣ ಟಂಕಸಾಲೆಯಲ್ಲಿ ರಿಡೀಮ್ ಮಾಡಲಾಗುತ್ತದೆ; ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಇದನ್ನು ಸಂಗ್ರಹಿಸಿ, ನೀವು ಮತ್ತೆ ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದ ತಕ್ಷಣ ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.",
  "wallet.receive.scan": "ecash QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.receive.receiving": "ಸ್ವೀಕರಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.receive.paste": "ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ನಿಂದ ಅಂಟಿಸಿ",
  "wallet.receive.trust_mint_body":
    "{mint} ಅನ್ನು ನಡೆಸುವವರನ್ನು ನೀವು ನಂಬಿದರೆ ಮಾತ್ರ ಅದನ್ನು ಸೇರಿಸಿ: ನಿಮ್ಮ ecash ಗೆ ಆಧಾರವಾದ ಬಿಟ್‌ಕಾಯಿನ್ ಅನ್ನು ಟಂಕಸಾಲೆ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಸೇರಿಸಲು ಒಮ್ಮೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು; ನಂತರ, ಅದರ ಟೋಕನ್‌ಗಳನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಸ್ವೀಕರಿಸಬಹುದು.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… ಅವರಿಂದ nutzap ಸ್ವೀಕರಿಸಲಾಗಿದೆ ಮತ್ತು ನಿಮ್ಮ ವಾಲೆಟ್‌ಗೆ ರಿಡೀಮ್ ಮಾಡಲಾಗಿದೆ.",
  "wallet.zap.title": "Nostr ಗುರುತಿಗೆ zap ಕಳುಹಿಸಿ",
  "wallet.zap.not_npub": "npub ಅಲ್ಲ",
  "wallet.zap.bad_key": "ತಪ್ಪಾದ ಕೀ",
  "wallet.zap.invalid_pubkey": "ಅಮಾನ್ಯ ಸಾರ್ವಜನಿಕ ಕೀ",
  "wallet.zap.invalid_pubkey_body":
    "npub1… ಅಥವಾ 64 ಅಕ್ಷರಗಳ hex Nostr ಸಾರ್ವಜನಿಕ ಕೀ ನಮೂದಿಸಿ.",
  "wallet.zap.sent": "Nutzap ಕಳುಹಿಸಲಾಗಿದೆ",
  "wallet.zap.body":
    "ಅವರು NIP-61 nutzap ಮಾಹಿತಿಯನ್ನು ಪ್ರಕಟಿಸಿದ್ದರೆ, ಬೇರೆ ಯಾರೂ ಖರ್ಚು ಮಾಡದಂತೆ ecash ಅನ್ನು ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ, ಮತ್ತು ಅದನ್ನು ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ. ಇಲ್ಲದಿದ್ದರೆ, ಬದಲಿಗೆ ಅದು ಮರಳಿ ಪಡೆಯಬಹುದಾದ ಟೋಕನ್ ಆಗಿ ಹೋಗುತ್ತದೆ. ಯಾವುದು ಆಯಿತು ಎಂದು ನಿಮಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ.",
  "wallet.zap.contact": "{name} ಅವರಿಗೆ zap ಕಳುಹಿಸಿ",
  "wallet.zap.pubkey_placeholder": "npub1… ಅಥವಾ 64 ಅಕ್ಷರಗಳ hex",
  "wallet.zap.sending": "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.nostr.copied_body":
    "ಇದನ್ನು ಯಾರಿಗಾದರೂ ಕೊಡಿ, ಅವರು Airhop ಅಥವಾ ಬೇರೆ ಯಾವುದೇ Nostr ವಾಲೆಟ್‌ನಿಂದ ನಿಮಗೆ zap ಕಳುಹಿಸಬಹುದು, ಬ್ಲೂಟೂತ್ ಬೇಕಿಲ್ಲ.",
  "wallet.nostr.copy_key": "ಜನರು ನಿಮಗೆ zap ಕಳುಹಿಸಲು ನಿಮ್ಮ Nostr ಕೀ ನಕಲಿಸಿ",
  "wallet.nostr.your_key": "ನಿಮ್ಮ Nostr ಕೀ",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ಟಂಕಸಾಲೆ ಸೇರಿಸಲಾಗಿದೆ",
  "wallet.mint.add_failed": "ಟಂಕಸಾಲೆ ಸೇರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.mint.added_named": "{name} ಸೇರಿಸಲಾಗಿದೆ",
  "wallet.mint.added_body":
    "{mint} ಈ ಘಟಕಗಳನ್ನು ನೀಡುತ್ತದೆ: {units}. ಇದರ ಕೀಗಳನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಇದರ ಟೋಕನ್‌ಗಳನ್ನು ಈಗ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಪರಿಶೀಲಿಸಬಹುದು.",
  "wallet.mint.remove_plain":
    "{mint} ಅನ್ನು ನಿಮ್ಮ ವಾಲೆಟ್‌ನಿಂದ ತೆಗೆದುಹಾಕಬೇಕೇ? ಉಳಿಸಿದ ಇದರ ಕೀಗಳೂ ಹೋಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದರ ಟೋಕನ್‌ಗಳನ್ನು ಇನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.mint.remove_holdings":
    "{mint} ನಲ್ಲಿ ಇರುವುದು:\n{holdings}\nಇದನ್ನು ತೆಗೆದುಹಾಕಿದರೆ ಇವೆಲ್ಲವೂ ಈ ಸಾಧನದಿಂದ ಅಳಿಸಿಹೋಗುತ್ತವೆ. ಮೊದಲು ಹಿಂಪಡೆಯಿರಿ ಅಥವಾ ಕಳುಹಿಸಿ.",
  "wallet.mint.title": "ಟಂಕಸಾಲೆಗಳು",
  "wallet.mint.none_desc":
    "ಟಂಕಸಾಲೆಯು ನಿಮ್ಮ ecash ಅನ್ನು ನೀಡುತ್ತದೆ ಮತ್ತು ರಿಡೀಮ್ ಮಾಡುತ್ತದೆ. Lightning ಮೂಲಕ ಟಾಪ್ ಅಪ್ ಮಾಡಲು ಅಥವಾ ಅದರ ಟೋಕನ್‌ಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಒಂದನ್ನು ಸೇರಿಸಿ.",
  "wallet.mint.add": "ಟಂಕಸಾಲೆ ಸೇರಿಸಿ",
  "wallet.mint.add_body":
    "ಟಂಕಸಾಲೆಯು ನಿಮ್ಮ ecash ಗೆ ಆಧಾರವಾದ ಬಿಟ್‌ಕಾಯಿನ್ ಅನ್ನು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಲ್ಲಿ ಇರಿಸುವ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ನೀವು ನಂಬಬಹುದಾದ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಉಳಿಸುವ ಮೊದಲು URL ಅನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ. ಯಾರನ್ನೂ ನಂಬಲು ಇಷ್ಟವಿಲ್ಲದಿದ್ದರೆ Nutshell ಬಳಸಿ ನಿಮ್ಮದೇ ಟಂಕಸಾಲೆ ನಡೆಸಿ.",
  "wallet.mint.consolidate_body":
    "ಒಂದು ಟೋಕನ್ ಯಾವಾಗಲೂ ಒಂದೇ ಟಂಕಸಾಲೆಯನ್ನು ಹೆಸರಿಸಬಲ್ಲದು, ಆದ್ದರಿಂದ ಹಲವು ಟಂಕಸಾಲೆಗಳಲ್ಲಿ ಹಂಚಿರುವ ಬ್ಯಾಲೆನ್ಸ್, ಅತಿ ದೊಡ್ಡ ಟಂಕಸಾಲೆಯಲ್ಲಿರುವುದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತವನ್ನು ಪಾವತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. Airhop ಇದನ್ನು ಸರಿಸಬಲ್ಲದು: ನೀವು ಆರಿಸುವ ಟಂಕಸಾಲೆ ನೀಡಿದ Lightning ಇನ್‌ವಾಯ್ಸ್ ಅನ್ನು ಉಳಿದ ಪ್ರತಿ ಟಂಕಸಾಲೆಯೂ ಪಾವತಿಸುತ್ತದೆ. ಸಣ್ಣ ರೂಟಿಂಗ್ ಶುಲ್ಕ ತಗಲುತ್ತದೆ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಬೇಕು.",
  "wallet.mint.add_short": "ಟಂಕಸಾಲೆ ಸೇರಿಸಿ",
  "wallet.mint.checking": "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.mint.remove_with_balance": "ಬ್ಯಾಲೆನ್ಸ್ ಇರುವ ಟಂಕಸಾಲೆಯನ್ನು ತೆಗೆದುಹಾಕಬೇಕೇ?",
  "wallet.mint.remove": "ಟಂಕಸಾಲೆ ತೆಗೆದುಹಾಕಿ",
  "wallet.mint.delete_anyway": "ಆದರೂ ಅಳಿಸಿ",
  "wallet.mint.consolidate": "ಎಲ್ಲ ಬ್ಯಾಲೆನ್ಸ್‌ಗಳನ್ನು ಒಂದು ಟಂಕಸಾಲೆಗೆ ಸರಿಸಿ",
  "wallet.mint.confirm_with": "ಟಂಕಸಾಲೆ {mint} ಜೊತೆ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ",
  "wallet.mint.available_amount": "{amount} {unit} ಲಭ್ಯವಿದೆ",
  "wallet.mint.move_everything_to": "ಎಲ್ಲವನ್ನೂ {mint} ಗೆ ಸರಿಸಿ",
  "wallet.mint.consolidate_title": "ಒಂದು ಟಂಕಸಾಲೆಗೆ ಸರಿಸಿ",
  "wallet.mint.moving": "ಸರಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.mint.move": "ಸರಿಸಿ",
  "wallet.mint.moved": "ಸರಿಸಲಾಗಿದೆ",
  "wallet.mint.moved_body":
    "Lightning ರೂಟಿಂಗ್ ಶುಲ್ಕವಾಗಿ {fees} {unit} ಕಳೆದು, {amount} {unit} ಈಗ {mint} ನಲ್ಲಿದೆ.",
  "wallet.mint.nothing_moved": "ಏನನ್ನೂ ಸರಿಸಲಾಗಿಲ್ಲ",
  "wallet.mint.move_pending": "ದಾರಿಯಲ್ಲಿದೆ",
  "wallet.mint.deposit_pending":
    "{amount} {unit}, {mint} ನಿಂದ ಹೊರಟು {target} ಕಡೆಗೆ ದಾರಿಯಲ್ಲಿದೆ. ವರ್ಗಾವಣೆಯನ್ನು ಪಡೆದುಕೊಂಡ ನಂತರ ಅದು ತಲುಪುತ್ತದೆ, ಅದಕ್ಕಾಗಿ ವಾಲೆಟ್ ಮತ್ತೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುತ್ತಿರುತ್ತದೆ.",
  "wallet.mint.destination": "· ಗಮ್ಯಸ್ಥಾನ",
  "wallet.mint.will_move": "· ಸರಿಸಲಾಗುವುದು",
  "wallet.mint.issued_by": "ನೀಡಿದವರು",
  "wallet.mint.test_badge": "ಪರೀಕ್ಷೆ",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop ವಾಲೆಟ್ ಟಾಪ್ ಅಪ್",
  "wallet.ln.invoice_failed": "ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.ln.price_failed": "ಈ ಇನ್‌ವಾಯ್ಸ್‌ನ ದರ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.ln.paid": "ಪಾವತಿಸಲಾಗಿದೆ",
  "wallet.ln.deposit_credited":
    "ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಲಾಗಿದೆ ಮತ್ತು {mint} ಮೂಲಕ {amount} {unit} ನೀಡಲಾಗಿದೆ. ಈ ಬ್ಯಾಲೆನ್ಸ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ: ನೀವು ಇದನ್ನು ತಕ್ಷಣ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಖರ್ಚು ಮಾಡಬಹುದು.",
  "wallet.ln.withdrawn":
    "Lightning ಮೂಲಕ {amount} {unit} ಪಾವತಿಸಲಾಗಿದೆ. ಟಂಕಸಾಲೆ ರೂಟಿಂಗ್ ಶುಲ್ಕವಾಗಿ {fee} {unit} ವಿಧಿಸಿದೆ.",
  "wallet.ln.withdrawn_with_change":
    "Lightning ಮೂಲಕ {amount} {unit} ಪಾವತಿಸಲಾಗಿದೆ. ಟಂಕಸಾಲೆ ರೂಟಿಂಗ್ ಶುಲ್ಕವಾಗಿ {fee} {unit} ವಿಧಿಸಿದೆ, ಮತ್ತು ಮೀಸಲಿನಿಂದ {change} {unit} ಅನ್ನು ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ಹಿಂತಿರುಗಿಸಿದೆ.",
  "wallet.ln.payment_failed": "ಪಾವತಿ ವಿಫಲವಾಗಿದೆ",
  "wallet.ln.deposit_body":
    "ಟಂಕಸಾಲೆ ನಿಮಗೆ ಇನ್‌ವಾಯ್ಸ್ ನೀಡುತ್ತದೆ. ಯಾವುದೇ Lightning ವಾಲೆಟ್‌ನಿಂದ ಅದನ್ನು ಪಾವತಿಸಿ, sats ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಖರ್ಚು ಮಾಡಬಹುದಾದ ecash ಆಗಿ ಹಿಂತಿರುಗುತ್ತವೆ.",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} ಗಾಗಿ ಈ ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಿ. ವಾಲೆಟ್ ಪಾವತಿಗಾಗಿ ಗಮನಿಸುತ್ತಿದೆ ಮತ್ತು ನಿಮ್ಮ ecash ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನೀಡುತ್ತದೆ.",
  "wallet.ln.expired_body":
    "ಈ ಇನ್‌ವಾಯ್ಸ್‌ನ ಅವಧಿ ಮುಗಿದಿದೆ. ನೀವು ಈಗಾಗಲೇ ಪಾವತಿಸಿದ್ದರೆ, ಬ್ಯಾಲೆನ್ಸ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ.",
  "wallet.ln.waiting_expires":
    "ಪಾವತಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ · {countdown} ನಲ್ಲಿ ಅವಧಿ ಮುಗಿಯುತ್ತದೆ",
  "wallet.ln.withdraw_body":
    "bolt11 ಇನ್‌ವಾಯ್ಸ್ ಅಂಟಿಸಿ, ಟಂಕಸಾಲೆ ಅದನ್ನು ನಿಮ್ಮ ecash ನಿಂದ ಪಾವತಿಸುತ್ತದೆ. ಮೊದಲು ನಿಮಗೆ ರೂಟಿಂಗ್ ಮೀಸಲಿನ ದರ ತಿಳಿಸಲಾಗುತ್ತದೆ; ರೂಟಿಂಗ್‌ಗೆ ಬಳಸದ ಮೊತ್ತ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ಹಿಂತಿರುಗುತ್ತದೆ.",
  "wallet.ln.up_to": "{amount} {unit} ವರೆಗೆ",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} ಪಾವತಿಸಿ",
  "wallet.ln.deposit_title": "Lightning ಮೂಲಕ ಟಾಪ್ ಅಪ್ ಮಾಡಿ",
  "wallet.ln.amount_placeholder": "ಮೊತ್ತ (sats)",
  "wallet.ln.requesting": "ವಿನಂತಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.ln.get_invoice": "ಇನ್‌ವಾಯ್ಸ್ ಪಡೆಯಿರಿ",
  "wallet.ln.copy_invoice": "ಇನ್‌ವಾಯ್ಸ್ ನಕಲಿಸಿ",
  "wallet.ln.open_wallet": "Lightning ವಾಲೆಟ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
  "wallet.ln.open_wallet_short": "ವಾಲೆಟ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
  "wallet.ln.waiting": "ಪಾವತಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ…",
  "wallet.ln.new_invoice": "ಹೊಸ ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಿ",
  "wallet.ln.new_invoice_short": "ಹೊಸ ಇನ್‌ವಾಯ್ಸ್",
  "wallet.ln.withdraw_title": "Lightning ಗೆ ಹಿಂಪಡೆಯಿರಿ",
  "wallet.ln.scan_invoice": "Lightning ಇನ್‌ವಾಯ್ಸ್ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.ln.paid_from": "ಪಾವತಿ ಮೂಲ",
  "wallet.ln.invoice": "ಇನ್‌ವಾಯ್ಸ್",
  "wallet.ln.routing_reserve": "ರೂಟಿಂಗ್ ಮೀಸಲು",
  "wallet.ln.reserved": "ಬ್ಯಾಲೆನ್ಸ್‌ನಿಂದ ಮೀಸಲಿಡಲಾಗಿದೆ",
  "wallet.ln.paying": "ಪಾವತಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.ln.get_quote": "ದರ ಪಡೆಯಿರಿ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "ಬ್ಯಾಕಪ್ ಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.backup.on": "ಬ್ಯಾಕಪ್ ಆನ್ ಆಗಿದೆ",
  "wallet.backup.on_body":
    "ಆ ಹನ್ನೆರಡು ಪದಗಳಿಂದ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಅನ್ನು ಈಗ ಮರುರಚಿಸಬಹುದು.\n\nಬೇರೆಯವರು ನಿಮಗೆ ಕೊಟ್ಟಿದ್ದೆಲ್ಲವೂ ನೀವು ಟಂಕಸಾಲೆಯಲ್ಲಿ ರಿಫ್ರೆಶ್ ಮಾಡುವವರೆಗೆ ಪದಗುಚ್ಛದ ವ್ಯಾಪ್ತಿಯ ಹೊರಗೆ ಇರುತ್ತದೆ, ಮತ್ತು ಮರುಪಡೆಯುವಿಕೆಗೆ ನಿಮ್ಮ ಟಂಕಸಾಲೆ ಪಟ್ಟಿ ಬೇಕು, ಆದ್ದರಿಂದ ಅದನ್ನು ಪದಗಳ ಜೊತೆಯೇ ಬರೆದಿಡಿ.",
  "wallet.backup.no_phrase": "ಯಾವುದೇ ಪದಗುಚ್ಛ ಸಂಗ್ರಹವಾಗಿಲ್ಲ",
  "wallet.backup.no_phrase_body":
    "ಸಾಧನದ ಕೀಚೈನ್‌ನಿಂದ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸಾಧನವನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.backup.replace_title": "ನಿಮ್ಮ ಈಗಿನ ಪದಗುಚ್ಛವನ್ನು ಬದಲಾಯಿಸಬೇಕೇ?",
  "wallet.backup.replace_body":
    "ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ಇದೆ. ಬೇರೆಯದನ್ನು ಮರುಸ್ಥಾಪಿಸಿದರೆ ಅದು ಇದರ ಬದಲಿಗೆ ಬರುತ್ತದೆ. ಹಳೆಯ ಪದಗುಚ್ಛದ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ನಾಣ್ಯಗಳು ಈ ಸಾಧನದಲ್ಲಿ ಖರ್ಚು ಮಾಡಲು ಲಭ್ಯವಿರುತ್ತವೆ, ಆದರೆ ಅವುಗಳನ್ನು ಇನ್ನು ಮರುಸ್ಥಾಪಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಮುಂದುವರಿಸುವ ಮೊದಲು ಹಳೆಯ ಪದಗಳನ್ನು ಬರೆದಿಟ್ಟಿದ್ದೀರಿ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
  "wallet.backup.replace": "ಬದಲಾಯಿಸಿ",
  "wallet.backup.replace_unseen_body":
    "ಈ ವಾಲೆಟ್‌ಗೆ ಈಗಾಗಲೇ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ಇದೆ, ಅದನ್ನು ಹೊಂದಿಸುವಾಗ ನಿಮಗಾಗಿ ರಚಿಸಲಾಗಿತ್ತು, ಮತ್ತು ನಿಮ್ಮ ನಾಣ್ಯಗಳನ್ನು ಅದರ ಅಡಿಯಲ್ಲಿ ರಚಿಸಲಾಗಿದೆ. ಬೇರೆ ಪದಗುಚ್ಛವನ್ನು ಮರುಸ್ಥಾಪಿಸಿದರೆ ಅದು ಶಾಶ್ವತವಾಗಿ ಬದಲಾಗುತ್ತದೆ. ನಾಣ್ಯಗಳು ಈ ಸಾಧನದಲ್ಲಿ ಖರ್ಚು ಮಾಡಲು ಲಭ್ಯವಿರುತ್ತವೆ ಮತ್ತು ಮುಂದಿನ ಬಾರಿ ಪ್ರತಿ ಟಂಕಸಾಲೆಯನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿದಾಗ ಹೊಸ ಪದಗುಚ್ಛದ ಅಡಿಗೆ ಬರುತ್ತವೆ.",
  "wallet.backup.invalid_phrase": "ಆ ಪದಗುಚ್ಛ ಮಾನ್ಯವಾಗಿಲ್ಲ",
  "wallet.backup.invalid_phrase_body":
    "ಪದಗುಚ್ಛದಲ್ಲಿ ಅಂತರ್ಗತ ಚೆಕ್‌ಸಮ್ ಇದೆ ಮತ್ತು ಇದು ಅದರಲ್ಲಿ ಉತ್ತೀರ್ಣವಾಗುವುದಿಲ್ಲ. ತಪ್ಪಾಗಿ ಟೈಪ್ ಮಾಡಿದ, ಬಿಟ್ಟುಹೋದ ಅಥವಾ ಅದಲುಬದಲಾದ ಪದ ಇದೆಯೇ ನೋಡಿ.",
  "wallet.backup.not_bip39": "ಇವು BIP-39 ಪದಗಳಲ್ಲ: {words}. ಕಾಗುಣಿತ ಪರಿಶೀಲಿಸಿ.",
  "wallet.backup.add_mint_first": "ಮೊದಲು ಟಂಕಸಾಲೆ ಸೇರಿಸಿ",
  "wallet.backup.add_mint_first_body":
    "ಮರುಪಡೆಯುವಿಕೆ, ಟಂಕಸಾಲೆಯು ನಿಮಗಾಗಿ ಯಾವ ನಾಣ್ಯಗಳಿಗೆ ಸಹಿ ಮಾಡಿದೆ ಎಂದು ಕೇಳುವ ಮೂಲಕ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಯಾವ ಟಂಕಸಾಲೆಯನ್ನು ಕೇಳಬೇಕು ಎಂದು ಅದಕ್ಕೆ ತಿಳಿದಿರಬೇಕು. ನೀವು ಬಳಸುತ್ತಿದ್ದ ಟಂಕಸಾಲೆಗಳನ್ನು ಸೇರಿಸಿ, ನಂತರ ಮರುಸ್ಥಾಪಿಸಿ.",
  "wallet.backup.restore_failed": "ಮರುಸ್ಥಾಪನೆ ವಿಫಲವಾಗಿದೆ",
  "wallet.backup.phrase": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ",
  "wallet.backup.auth_prompt":
    "ನಿಮ್ಮ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ತೋರಿಸಲು ಇದು ನೀವೇ ಎಂದು ದೃಢೀಕರಿಸಿ",
  "wallet.backup.state_unconfirmed": "ಬ್ಯಾಕಪ್ ಆನ್ ಆಗಿದೆ, ಆದರೆ ದೃಢೀಕರಿಸಿಲ್ಲ",
  "wallet.backup.state_off": "ಬ್ಯಾಕಪ್ ಆಫ್ ಆಗಿದೆ",
  "wallet.backup.badge_on": "ಆನ್",
  "wallet.backup.badge_unconfirmed": "ದೃಢೀಕರಿಸಿಲ್ಲ",
  "wallet.backup.badge_off": "ಆಫ್",
  "wallet.backup.view": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ನೋಡಿ",
  "wallet.backup.setup": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ಹೊಂದಿಸಿ",
  "wallet.backup.view_short": "ಪದಗುಚ್ಛ ನೋಡಿ",
  "wallet.backup.setup_short": "ಹೊಂದಿಸಿ",
  "wallet.backup.restore": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛದಿಂದ ವಾಲೆಟ್ ಮರುಸ್ಥಾಪಿಸಿ",
  "wallet.backup.restore_short": "ಮರುಸ್ಥಾಪಿಸಿ",
  "wallet.backup.setup_title": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ಹೊಂದಿಸಿ",
  "wallet.backup.on_body_short":
    "ನಿಮ್ಮ ಹನ್ನೆರಡು ಪದಗಳಿಂದ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಅನ್ನು ಹೊಸ ಸಾಧನದಲ್ಲಿ ಮರುರಚಿಸಬಹುದು.",
  "wallet.backup.unconfirmed_body":
    "ನೀವು ಬರೆದಿಟ್ಟ ಪ್ರತಿಯನ್ನು ಎಂದೂ ದೃಢೀಕರಿಸಿಲ್ಲ. ಸದ್ಯ ಪದಗಳು ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇವೆ, ಆದರೆ ಬ್ಯಾಕಪ್ ಇರುವುದೇ ಈ ಫೋನ್ ಕಳೆದುಹೋದರೂ ಉಳಿಯಲು. ಪದಗುಚ್ಛ ನೋಡಿ ಮತ್ತು ಅದನ್ನು ಬರೆದಿಡಿ.",
  "wallet.backup.not_covered":
    "{amount} ಇನ್ನೂ ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ. ನಿಮಗೆ ಕೊಟ್ಟ ನಾಣ್ಯಗಳು ಕಳುಹಿಸಿದವರ ರಹಸ್ಯಗಳನ್ನು ಹೊಂದಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ವಿನಿಮಯ ಮಾಡಿದ ನಂತರವೇ ಅವು ನಿಮ್ಮ ಪದಗುಚ್ಛದ ಅಡಿಗೆ ಬರುತ್ತವೆ. ಅವುಗಳನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಲು ಟಂಕಸಾಲೆಯನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
  "wallet.backup.off_body":
    "ನಿಮ್ಮ ecash ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇದೆ. ಇದು ಕಳೆದುಹೋದರೆ, ನೀವೂ ಸೇರಿದಂತೆ ಯಾರೂ ಹಣವನ್ನು ಮರುಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ. ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ಎಂದರೆ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಅನ್ನು ಎಲ್ಲಿ ಬೇಕಾದರೂ ಮರುರಚಿಸಬಲ್ಲ ಹನ್ನೆರಡು ಪದಗಳು.",
  "wallet.backup.about_to_see": "ನೀವು ಹನ್ನೆರಡು ಪದಗಳನ್ನು ನೋಡಲಿದ್ದೀರಿ. ಅವುಗಳೇ ಹಣ.",
  "wallet.backup.exact_order":
    "ಹನ್ನೆರಡು ಪದಗಳು, ಇದೇ ಕ್ರಮದಲ್ಲಿ. ಇವು ಯಾರ ಬಳಿ ಇವೆಯೋ ಅವರ ಬಳಿ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಇರುತ್ತದೆ.",
  "wallet.backup.verify_body":
    "ಯಾರೂ ಬರೆದಿಡದ ಪದಗುಚ್ಛ, ಪದಗುಚ್ಛವೇ ಇಲ್ಲದಿರುವುದಕ್ಕಿಂತ ಕೆಟ್ಟದ್ದು, ಏಕೆಂದರೆ ಅದು ಇಲ್ಲದ ಸುರಕ್ಷಾ ಜಾಲದಂತೆ ಕಾಣುತ್ತದೆ. ದೃಢೀಕರಿಸಲು ಎರಡು ಪದಗಳು.",
  "wallet.backup.verify_mismatch":
    "ಅದು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ನೀವು ಬರೆದಿಟ್ಟ ಪ್ರತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "wallet.backup.restore_body":
    "ಹನ್ನೆರಡು ಪದಗಳನ್ನು ನಮೂದಿಸಿ. Airhop ನಿಮ್ಮ ನಾಣ್ಯಗಳನ್ನು ಮತ್ತೆ ಲೆಕ್ಕಹಾಕಿ, ಅವುಗಳಲ್ಲಿ ಯಾವುದಕ್ಕೆ ಸಹಿ ಮಾಡಿದೆ ಎಂದು ಪ್ರತಿ ಟಂಕಸಾಲೆಯನ್ನು ಕೇಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಟಂಕಸಾಲೆ ಇರಿಸಿಕೊಂಡಿರುವ ದಾಖಲೆಗಳಿಂದ ಬ್ಯಾಲೆನ್ಸ್ ಹಿಂತಿರುಗುತ್ತದೆ.",
  "wallet.backup.warn_secret":
    "ಇವುಗಳನ್ನು ಓದುವ ಯಾರಾದರೂ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ತೆಗೆದುಕೊಳ್ಳಬಹುದು. ಇವುಗಳ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆಯಬೇಡಿ ಮತ್ತು ಇವುಗಳನ್ನು ಈ ಫೋನ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಬೇಡಿ.",
  "wallet.backup.warn_paper":
    "ಇವುಗಳನ್ನು ಕಾಗದದಲ್ಲಿ ಬರೆದು ಸುರಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಇರಿಸಿ. ಫೋನ್ ಕಳೆದುಹೋದರೆ Airhop ಇವುಗಳನ್ನು ನಿಮಗೆ ಮತ್ತೆ ತೋರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.backup.warn_scope":
    "ಇವು ನಿಮ್ಮ ecash ಅನ್ನು ಮಾತ್ರ ಮರುರಚಿಸುತ್ತವೆ. ನಿಮ್ಮ ಗುರುತು, ಚಾಟ್‌ಗಳು ಮತ್ತು ಸಂಪರ್ಕಗಳು ಇದರಲ್ಲಿ ಸೇರಿಲ್ಲ.",
  "wallet.backup.warn_mints":
    "ಮರುಪಡೆಯುವಿಕೆಗೆ ಟಂಕಸಾಲೆಯು ಯಾವ ನಾಣ್ಯಗಳಿಗೆ ಸಹಿ ಮಾಡಿದೆ ಎಂದು ಕೇಳಬೇಕಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಟಂಕಸಾಲೆ ಪಟ್ಟಿಯನ್ನು ಪದಗಳ ಜೊತೆಯೇ ಬರೆದಿಡಿ.",
  "wallet.backup.preparing": "ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.backup.show_phrase": "ನನ್ನ ಪದಗುಚ್ಛ ತೋರಿಸಿ",
  "wallet.backup.your_phrase": "ನಿಮ್ಮ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ",
  "wallet.backup.write_down": "ಇವುಗಳನ್ನು ಬರೆದಿಡಿ",
  "wallet.backup.copy_phrase": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛವನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ",
  "wallet.backup.copy_clipboard": "ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ",
  "wallet.backup.written_down": "ನಾನು ಇವುಗಳನ್ನು ಬರೆದಿಟ್ಟಿದ್ದೇನೆ",
  "wallet.backup.check_copy": "ನಿಮ್ಮ ಪ್ರತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
  "wallet.backup.confirm": "ದೃಢೀಕರಿಸಿ",
  "wallet.backup.restore_title": "ಪದಗುಚ್ಛದಿಂದ ಮರುಸ್ಥಾಪಿಸಿ",
  "wallet.backup.phrase_placeholder": "ಹನ್ನೆರಡು ಪದಗಳು, ಸ್ಪೇಸ್‌ನಿಂದ ಬೇರ್ಪಡಿಸಿ",
  "wallet.backup.no_mints_yet":
    "ಇನ್ನೂ ಯಾವುದೇ ಟಂಕಸಾಲೆ ಸೇರಿಸಿಲ್ಲ. ಮರುಪಡೆಯುವಿಕೆ ನಿರ್ದಿಷ್ಟ ಟಂಕಸಾಲೆಯನ್ನು ಕೇಳಬೇಕು, ಆದ್ದರಿಂದ ಮೊದಲು ನೀವು ಬಳಸುತ್ತಿದ್ದವುಗಳನ್ನು ಸೇರಿಸಿ.",
  "wallet.backup.scanning": "ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ…",
  "wallet.backup.restore_progress": "{mint} · ಕೀಸೆಟ್ {total} ರಲ್ಲಿ {step}",
  "wallet.backup.will_scan":
    "ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುವುದು: {mints}. ನೀವು ಸೇರಿಸದ ಟಂಕಸಾಲೆಯನ್ನು ಎಂದೂ ಕೇಳಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಬ್ಯಾಲೆನ್ಸ್ ಕಾಣಿಸುವುದಿಲ್ಲ.",
  "wallet.backup.word_n": "ಪದ {position}",
  "wallet.backup.unreachable_mints":
    "ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {mints}. ಅಲ್ಲಿನ ಯಾವುದೇ ಬ್ಯಾಲೆನ್ಸ್ ಇನ್ನೂ ಅಲ್ಲೇ ಇದೆ. ಉತ್ತಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಸಿಕ್ಕಾಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.backup.nothing_recovered": "ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಟಂಕಸಾಲೆಗಳಿಂದ ಏನನ್ನೂ ಮರುಪಡೆಯಲಾಗಿಲ್ಲ.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ತಲುಪಿದೆ ಎಂದು ಗುರುತಿಸಬೇಕೇ?",
  "wallet.delivered.body":
    "ಇದು {amount} {unit} ಅನ್ನು ಶಾಶ್ವತವಾಗಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಅದು ನಿಜವಾಗಿ ತಲುಪದಿದ್ದರೆ, ನೀವು ಅದನ್ನು ಮರಳಿ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ.",
  "wallet.delivered.body_generic":
    "ಇದು ಮೀಸಲಿಟ್ಟ ಮೊತ್ತವನ್ನು ಶಾಶ್ವತವಾಗಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಅದು ನಿಜವಾಗಿ ತಲುಪದಿದ್ದರೆ, ನೀವು ಅದನ್ನು ಮರಳಿ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ.",
  "wallet.delivered.cancel": "ಇನ್ನೂ ಇಲ್ಲ",
  "wallet.delivered.confirm": "ಅವರಿಗೆ ತಲುಪಿದೆ",
  "wallet.reclaim.title": "ಈ ಟೋಕನ್ ಮರಳಿ ಪಡೆಯಬೇಕೇ?",
  "wallet.reclaim.body":
    "{amount} {unit} ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ಹಿಂತಿರುಗುತ್ತದೆ, ಮತ್ತು ಟಂಕಸಾಲೆಯನ್ನು ತಲುಪಿದ ತಕ್ಷಣ ನೀವು ಕೊಟ್ಟ ಟೋಕನ್ ಕೆಲಸ ಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ. ಅದಕ್ಕೂ ಮೊದಲು ಅವರು ಅದನ್ನು ರಿಡೀಮ್ ಮಾಡಿದರೆ, ಅದು ಅವರದೇ ಆಗಿರುತ್ತದೆ.",
  "wallet.reclaim.keep": "ಬಾಕಿ ಇರಿಸಿ",
  "wallet.reclaim.confirm": "ಮರಳಿ ಪಡೆಯಿರಿ",
  "wallet.reclaim.claimed_title": "ಅವರು ಈಗಾಗಲೇ ಪಡೆದುಕೊಂಡಿದ್ದಾರೆ",
  "wallet.reclaim.claimed_body":
    "ಈ ಟೋಕನ್ ಅನ್ನು ಈಗಾಗಲೇ ರಿಡೀಮ್ ಮಾಡಲಾಗಿದೆ ಎಂದು ಟಂಕಸಾಲೆ ಹೇಳುತ್ತಿದೆ, ಆದ್ದರಿಂದ {amount} {unit} ಅವರನ್ನು ತಲುಪಿದೆ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ಏನೂ ಹಿಂತಿರುಗಿಲ್ಲ.",
  "wallet.copied.token_body":
    "ಟೋಕನ್ ನಿಮ್ಮ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿದೆ. ತಲುಪಿದೆ ಎಂದು ನೀವು ಗುರುತಿಸುವವರೆಗೆ ಇದು ಇಲ್ಲಿ ಮೀಸಲಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೊದಲ ಪ್ರಯತ್ನ ವಿಫಲವಾದರೆ ನೀವು ಅದನ್ನು ಮತ್ತೆ ಅಂಟಿಸಬಹುದು.",
  "wallet.copied.refused_token_body":
    "ಟೋಕನ್ ನಿಮ್ಮ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿದೆ. ಈ ವಾಲೆಟ್ ಇನ್ನು ಇದನ್ನು ಲೆಕ್ಕಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನೀವು ಇದನ್ನು ಕಳುಹಿಸಿದವರಿಗೆ ಹಿಂತಿರುಗಿಸಬಹುದು.",
  "wallet.copied.phrase_body":
    "ಇದನ್ನು ಪಾಸ್‌ವರ್ಡ್ ಮ್ಯಾನೇಜರ್‌ನಲ್ಲಿ ಅಂಟಿಸಿ, ನಂತರ ನಿಮ್ಮ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ತೆರವುಗೊಳಿಸಿ. ಬೇರೆ ಆ್ಯಪ್‌ಗಳು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಓದಬಲ್ಲವು, ಮತ್ತು ಕೆಲವು ಸೆಟಪ್‌ಗಳಲ್ಲಿ ಇದು ನಿಮ್ಮ ಇತರ ಸಾಧನಗಳಿಗೆ ಸಿಂಕ್ ಆಗುತ್ತದೆ.",
  "wallet.refresh.failed": "ರಿಫ್ರೆಶ್ ವಿಫಲವಾಗಿದೆ",
  "wallet.refresh.partly": "ಭಾಗಶಃ ರಿಫ್ರೆಶ್ ಆಗಿದೆ",
  "wallet.refresh.done": "ರಿಫ್ರೆಶ್ ಆಗಿದೆ",
  "wallet.refresh.unreachable":
    "{mints} ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಉಳಿದೆಲ್ಲವೂ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ.",
  "wallet.refresh.swapped":
    "{amount} {unit} ದೃಢೀಕರಿಸಲಾಗಿದೆ ಮತ್ತು ಹೊಸ ecash ಗೆ ವಿನಿಮಯ ಮಾಡಲಾಗಿದೆ.",
  "wallet.refresh.secured":
    "{amount} {unit} ಈಗ ನಿಮ್ಮ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛದ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.",
  "wallet.refresh.refused":
    "{amount} {unit} ಅನ್ನು ಟಂಕಸಾಲೆ ನಿರಾಕರಿಸಿದೆ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ನಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ. ಟೋಕನ್ “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ಇನ್ನೂ ಟಂಕಸಾಲೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ ಮತ್ತು ನಂತರ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.",
  "wallet.refresh.all_confirmed":
    "ಇಲ್ಲಿರುವ ಎಲ್ಲವನ್ನೂ ಈಗಾಗಲೇ ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ.",
  "wallet.pending.reserved_desc":
    "ರಚಿಸಿ ಮೀಸಲಿಡಲಾಗಿದೆ, ತಲುಪಿರುವುದು ದೃಢೀಕರಿಸಿಲ್ಲ. ನಾಣ್ಯಗಳನ್ನು ಎರಡು ಬಾರಿ ಖರ್ಚು ಮಾಡಲಾಗದಂತೆ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ನಿಂದ ಹೊರಗಿಡಲಾಗಿದೆ.",
  "wallet.pending.locked_desc":
    "ಈಗಾಗಲೇ ಸ್ವೀಕರಿಸುವವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಅವರು ಮಾತ್ರ ಖರ್ಚು ಮಾಡಬಹುದು. ಇದು ಇನ್ನೂ ಅವರನ್ನು ತಲುಪಿಲ್ಲ ಅಷ್ಟೇ. ಮುಗಿಸಲು ಟೋಕನ್ ಹಂಚಿಕೊಳ್ಳಿ.",
  "wallet.pending.show_qr": "ಈ ಟೋಕನ್ ಅನ್ನು QR ಕೋಡ್ ಆಗಿ ತೋರಿಸಿ",
  "wallet.pending.copy_again": "ಟೋಕನ್ ಅನ್ನು ಮತ್ತೆ ನಕಲಿಸಿ",
  "wallet.pending.share_again": "ಟೋಕನ್ ಅನ್ನು ಮತ್ತೆ ಹಂಚಿಕೊಳ್ಳಿ",
  "wallet.pending.mark_delivered": "ತಲುಪಿದೆ ಎಂದು ಗುರುತಿಸಿ",
  "wallet.pending.delivered": "ತಲುಪಿದೆ",
  "wallet.pending.reclaim_into": "ಈ ಟೋಕನ್ ಅನ್ನು ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ಮರಳಿ ಪಡೆಯಿರಿ",
  "wallet.activity.title": "ಚಟುವಟಿಕೆ",
  "wallet.activity.none": "ಇನ್ನೂ ಏನೂ ಇಲ್ಲ",
  "wallet.activity.none_hint":
    "ecash ನಿಮಗೆ ಹೊಸದೇ? ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ನೋಡಲು ಮೇಲಿರುವ {help} ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "wallet.activity.show_fewer": "ಕಡಿಮೆ ಪಾವತಿಗಳನ್ನು ತೋರಿಸಿ",
  "wallet.activity.show_less": "ಕಡಿಮೆ ತೋರಿಸಿ",
  "wallet.activity.received_unconfirmed": "ಸ್ವೀಕರಿಸಲಾಗಿದೆ, ದೃಢೀಕರಿಸಿಲ್ಲ",
  "wallet.activity.received": "ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
  "wallet.activity.receive_failed": "ಸ್ವೀಕರಿಸುವಿಕೆ ವಿಫಲವಾಗಿದೆ",
  "wallet.activity.reclaimed": "ಮರಳಿ ಪಡೆಯಲಾಗಿದೆ",
  "wallet.activity.send_failed": "ಕಳುಹಿಸುವಿಕೆ ವಿಫಲವಾಗಿದೆ",
  "wallet.activity.sent": "ಕಳುಹಿಸಲಾಗಿದೆ",
  "wallet.activity.status_pending": "ಬಾಕಿ ಇದೆ",
  "wallet.activity.status_failed": "ವಿಫಲವಾಗಿದೆ",
  "wallet.activity.status_reclaimed": "ಮರಳಿ ಪಡೆಯಲಾಗಿದೆ",
  "wallet.activity.status_expired": "ಅವಧಿ ಮುಗಿದಿದೆ",
  "wallet.activity.ln_deposit": "Lightning ಟಾಪ್ ಅಪ್",
  "wallet.activity.ln_withdrawal": "Lightning ಹಿಂಪಡೆಯುವಿಕೆ",
  "wallet.activity.nutzap_received": "Nutzap ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
  "wallet.activity.nutzap_claiming": "Nutzap, ಪಡೆದುಕೊಳ್ಳಲಾಗುತ್ತಿದೆ",
  "wallet.activity.spent_removed": "ಖರ್ಚಾದ ನಾಣ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ",
  "wallet.activity.refreshed": "ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
  "wallet.activity.refreshing": "ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ",
  "wallet.activity.copy_refused": "ನಿರಾಕರಿಸಿದ ಟೋಕನ್ ನಕಲಿಸಿ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "ಮೆಶ್ ಆಫ್‌ಲೈನ್",
  "wallet.mesh_offline_body":
    "ಮೆಶ್ ಸೇವೆ ಚಾಲನೆಯಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಟೋಕನ್ ಅನ್ನು ಹಸ್ತಾಂತರಿಸಲು ಏನೂ ಇಲ್ಲ. ಇದು “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿ ಮೀಸಲಾಗಿ ಉಳಿಯುತ್ತದೆ.",
  "wallet.xfer.route_mesh": "ಮೆಶ್ ಮೂಲಕ ನೇರವಾಗಿ ಅವರ ಸಾಧನಕ್ಕೆ ಹಸ್ತಾಂತರಿಸಲಾಗಿದೆ.",
  "wallet.xfer.route_nostr":
    "ಅವರು ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಿಂದ ಹೊರಗಿದ್ದರು, ಆದ್ದರಿಂದ ಬದಲಿಗೆ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಹೋಯಿತು.",
  "wallet.xfer.route_courier":
    "ಸದ್ಯ ಅವರಿಗೆ ಯಾವುದೇ ದಾರಿ ಇಲ್ಲ. ಇದನ್ನು ಇತರ ಸಾಧನಗಳು ಕೊಂಡೊಯ್ಯುತ್ತವೆ ಮತ್ತು ಅವುಗಳಲ್ಲಿ ಒಂದು ಅವರನ್ನು ತಲುಪಿದಾಗ ತಲುಪಿಸಲಾಗುತ್ತದೆ.",
  "wallet.xfer.route_queued":
    "ಅವರು ಇನ್ನೂ ತಲುಪಲು ಸಿಗುತ್ತಿಲ್ಲ. ಇದು ಸರದಿಯಲ್ಲಿದೆ ಮತ್ತು ಅವರು ಸಿಕ್ಕ ತಕ್ಷಣ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
  "wallet.xfer.route_too_large_airhop":
    "ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಅಥವಾ ಕೊರಿಯರ್ ಜೊತೆ ಹೋಗಲು ತುಂಬಾ ದೊಡ್ಡದು. ಅವರು ಮತ್ತೆ ವ್ಯಾಪ್ತಿಗೆ ಬಂದಾಗ ಇದು ಬ್ಲೂಟೂತ್ ಮೂಲಕ ಹೋಗುತ್ತದೆ, ಅಥವಾ ಈಗಲೇ ಪಾವತಿಸಲು “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಿಂದ ಟೋಕನ್ ಹಂಚಿಕೊಳ್ಳಿ.",
  "wallet.xfer.route_too_large":
    "ಅವರಿಗೆ ಇರುವ ಯಾವುದೇ ದಾರಿಗೂ ತುಂಬಾ ದೊಡ್ಡದು: ಈ ಗಾತ್ರದ ಟೋಕನ್ ಬ್ಲೂಟೂತ್ ಮೂಲಕ Airhop ಫೋನ್ ಅನ್ನು ಮಾತ್ರ ತಲುಪುತ್ತದೆ. ಅವರಿಗೆ ಪಾವತಿಸಲು “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಿಂದ ಇದನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
  "wallet.xfer.mesh_offline_body":
    "ಮೆಶ್ ಸೇವೆ ಚಾಲನೆಯಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಟೋಕನ್ ಅನ್ನು ಹಸ್ತಾಂತರಿಸಲು ದಾರಿ ಇಲ್ಲ. ಏನನ್ನೂ ಕಡಿತಗೊಳಿಸಲಾಗಿಲ್ಲ.",
  "wallet.xfer.could_not_send": "ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "wallet.xfer.inexact_body":
    "ನಿಮ್ಮ ನಾಣ್ಯಗಳಿಂದ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ನಿಖರವಾಗಿ {amount} {unit} ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ನೀವು ರಚಿಸಬಹುದಾದ ಅತಿ ಚಿಕ್ಕ ಟೋಕನ್ {spend} {unit}, ಮತ್ತು ಹೆಚ್ಚುವರಿ {extra} {unit} ಅವರಿಗೆ ಹೋಗುತ್ತದೆ, ಅದನ್ನು ಮರಳಿ ಪಡೆಯಲು ದಾರಿ ಇಲ್ಲ.",
  "wallet.xfer.send_amount": "{amount} ಕಳುಹಿಸಿ",
  "wallet.xfer.mesh_offline": "ಮೆಶ್ ಆಫ್‌ಲೈನ್",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಿ Nostr ನಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ. ಅವರು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇರಲಿ ಇಲ್ಲದಿರಲಿ, ಇದು ಅವರದು.",
  "wallet.pay.rail_nutzap_dm":
    "ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ. ರಿಲೇ ಇದನ್ನು ಸ್ವೀಕರಿಸಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಬದಲಿಗೆ ಸಂದೇಶವಾಗಿ ಅವರಿಗೆ ಹೋಯಿತು.",
  "wallet.pay.rail_nutzap_undelivered":
    "ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ, ಆದರೆ ಇನ್ನೂ ಯಾವುದೂ ಇದನ್ನು ಕೊಂಡೊಯ್ಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇದು ಸರದಿಯಲ್ಲಿದೆ, ಮತ್ತು ಟೋಕನ್ “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿದೆ.",
  "wallet.pay.final":
    "ಲಾಕ್ ಮಾಡಿದ ಪಾವತಿಗಳನ್ನು ಮರಳಿ ಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ: ಈಗ ಅವರ ಕೀ ಮಾತ್ರ ಈ ನಾಣ್ಯಗಳನ್ನು ಖರ್ಚು ಮಾಡಬಲ್ಲದು.",
  "wallet.pay.reclaimable":
    "ಅದು ತಲುಪಿದೆ ಎಂದು ನೀವು ದೃಢೀಕರಿಸುವವರೆಗೆ ಇದನ್ನು “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿ ಮರಳಿ ಪಡೆಯಬಹುದು.",
  "wallet.pay.why_no_relay": "ರಿಲೇ ಸಂಪರ್ಕ ಇಲ್ಲದ ಕಾರಣ ಈ ರೀತಿ ಕಳುಹಿಸಲಾಗಿದೆ.",
  "wallet.pay.why_no_shared_mint":
    "ಅವರು ಸ್ವೀಕರಿಸುವ ಯಾವುದೇ ಟಂಕಸಾಲೆಯಲ್ಲಿ ನಿಮ್ಮ ಬಳಿ ಸಾಕಷ್ಟು ಮೊತ್ತ ಇಲ್ಲದ ಕಾರಣ ಈ ರೀತಿ ಕಳುಹಿಸಲಾಗಿದೆ.",
  "wallet.pay.why_no_nutzap_info":
    "ಸ್ವೀಕರಿಸುವವರು nutzap ಮಾಹಿತಿಯನ್ನು (NIP-61 kind 10019) ಪ್ರಕಟಿಸದ ಕಾರಣ ಈ ರೀತಿ ಕಳುಹಿಸಲಾಗಿದೆ.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit}, {name} ಅವರಿಗೆ",
  "wallet.pay.thread_receipt":
    "ನೀವು {amount} {unit} ಕಳುಹಿಸಿದ್ದೀರಿ, ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ.",
  "wallet.pay.title": "ecash ಕಳುಹಿಸಿ",
  "wallet.pay.to": "{name} ಅವರಿಗೆ",
  "wallet.pay.amount": "ಮೊತ್ತ (sats)",
  "wallet.pay.memo": "ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ, ಸಾರ್ವಜನಿಕ)",
  "wallet.pay.send": "ಕಳುಹಿಸಿ",
  "wallet.pay.sending": "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
  "wallet.pay.action": "ecash ಕಳುಹಿಸಿ",
  "wallet.pay.confirm_title": "{amount} {unit} ಅನ್ನು {name} ಅವರಿಗೆ ಕಳುಹಿಸಬೇಕೇ?",
  "wallet.pay.confirm_final":
    "ಇದನ್ನು ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ. ಕಳುಹಿಸಿದ ನಂತರ, ಇದನ್ನು ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.pay.confirm_reclaimable":
    "ಅವರು ಪಡೆದುಕೊಳ್ಳುವವರೆಗೆ ನೀವು ಇದನ್ನು “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಿಂದ ಮರಳಿ ಪಡೆಯಬಹುದು.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "ಕ್ಯಾಮರಾ ಪ್ರವೇಶ",
  "wallet.scan.camera_purpose": "ecash QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು",
  "wallet.scan.photo_label": "ಫೋಟೋ ಪ್ರವೇಶ",
  "wallet.scan.photo_purpose": "ಚಿತ್ರದಿಂದ ecash QR ಓದಲು",
  "wallet.scan.no_token": "ಆ ಚಿತ್ರದಲ್ಲಿ ಯಾವುದೇ ecash ಟೋಕನ್ ಕಂಡುಬಂದಿಲ್ಲ.",
  "wallet.scan.no_invoice": "ಆ ಚಿತ್ರದಲ್ಲಿ ಯಾವುದೇ Lightning ಇನ್‌ವಾಯ್ಸ್ ಕಂಡುಬಂದಿಲ್ಲ.",
  "wallet.scan.unreadable": "ಆ ಚಿತ್ರವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "wallet.scan.camera_failed":
    "ಕ್ಯಾಮರಾ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬೇರೆ ಕ್ಯಾಮರಾ ಆ್ಯಪ್‌ಗಳನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.scan.close": "ಸ್ಕ್ಯಾನರ್ ಮುಚ್ಚಿ",
  "wallet.scan.on_device":
    "ಇದನ್ನು ಈ ಸಾಧನದಲ್ಲೇ ಓದಲಾಗುತ್ತದೆ; ಎಲ್ಲಿಗೂ ಏನನ್ನೂ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.",
  "wallet.scan.aim_token": "ecash QR ಕೋಡ್ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ.",
  "wallet.scan.aim_invoice": "Lightning ಇನ್‌ವಾಯ್ಸ್ QR ಕೋಡ್ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ.",
  "wallet.scan.title_token": "ecash ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.scan.title_invoice": "ಇನ್‌ವಾಯ್ಸ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.scan.title_any": "QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.scan.aim_any": "ಟೋಕನ್, ಇನ್‌ವಾಯ್ಸ್ ಅಥವಾ npub QR ಕೋಡ್ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ.",
  "wallet.scan.no_any": "ಆ ಚಿತ್ರದಲ್ಲಿ ಯಾವುದೇ ಟೋಕನ್, ಇನ್‌ವಾಯ್ಸ್ ಅಥವಾ npub ಕಂಡುಬಂದಿಲ್ಲ.",
  "wallet.scan.not_usable": "ಆ QR ಕೋಡ್ ಅನ್ನು Airhop ಇಲ್ಲಿ ಬಳಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.scan.use_camera_a11y": "ಕ್ಯಾಮರಾದಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "wallet.scan.use_camera": "ಕ್ಯಾಮರಾ ಬಳಸಿ",
  "wallet.scan.pick_image_a11y": "ಉಳಿಸಿದ ಚಿತ್ರದಿಂದ QR ಕೋಡ್ ಓದಿ",
  "wallet.scan.pick_image": "ಫೋಟೋಗಳಿಂದ ಆಯ್ಕೆಮಾಡಿ",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu ಎಂದರೇನು?",
  "wallet.explain.intro":
    "Cashu ಎಂಬುದು ಬಿಟ್‌ಕಾಯಿನ್‌ಗಾಗಿ ecash. ಟೋಕನ್ ಎಂದರೆ, ಅದನ್ನು ಹಿಡಿದವರಿಗೆ ಹಣದ ಮೌಲ್ಯ ಇರುವ ಒಂದು ಸ್ಟ್ರಿಂಗ್, ಯಾರು ಏನು ಖರ್ಚು ಮಾಡಿದರು ಎಂದು ಟಂಕಸಾಲೆಗೆ ತಿಳಿಯದಂತೆ ಟಂಕಸಾಲೆ ಕುರುಡಾಗಿ ಸಹಿ ಮಾಡಿರುತ್ತದೆ. ಖಾತೆಗಳಿಲ್ಲ, ಲಾಗಿನ್‌ಗಳಿಲ್ಲ. Airhop ಎಂದೂ ನಿಮ್ಮ ಹಣವನ್ನು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ: ನಿಮ್ಮ ನಾಣ್ಯಗಳು ಈ ಫೋನ್‌ನಲ್ಲಿರುತ್ತವೆ, ಮತ್ತು ನೀವು ಆರಿಸುವ ಟಂಕಸಾಲೆಗಳು ಅವುಗಳನ್ನು ನೀಡುತ್ತವೆ.",
  "wallet.explain.send": "ಕಳುಹಿಸಿ",
  "wallet.explain.send_desc":
    "ಮೊತ್ತವನ್ನು ಟೋಕನ್ ಆಗಿ ಮಾಡುತ್ತದೆ, ಅದನ್ನು ನೀವು ಬ್ಲೂಟೂತ್ ಮೂಲಕ ಸಮೀಪದ ವ್ಯಕ್ತಿಗೆ ಕೊಡಬಹುದು, ಅಥವಾ ಪಠ್ಯವಾಗಿ ಹಂಚಿಕೊಳ್ಳಬಹುದು. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಅದು ತಲುಪಿದೆ ಎಂದು ನೀವು ದೃಢೀಕರಿಸುವವರೆಗೆ ನಾಣ್ಯಗಳು ಮೀಸಲಾಗಿರುತ್ತವೆ.",
  "wallet.explain.receive": "ಸ್ವೀಕರಿಸಿ",
  "wallet.explain.receive_desc":
    "ಟೋಕನ್ ಸೇರಿಸಲು ಅದನ್ನು ಅಂಟಿಸಿ. ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅದನ್ನು ತಕ್ಷಣ ಟಂಕಸಾಲೆಯಲ್ಲಿ ವಿನಿಮಯ ಮಾಡಲಾಗುತ್ತದೆ, ಇದರಿಂದ ಅದು ನಿಮ್ಮದು ಎಂದು ಸಾಬೀತಾಗುತ್ತದೆ. ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಅದನ್ನು ದೃಢೀಕರಿಸದೆ ಸಂಗ್ರಹಿಸಿ, ನೀವು ಮತ್ತೆ ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದ ತಕ್ಷಣ ಟಂಕಸಾಲೆಯೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Nostr ಗುರುತಿಗೆ ಪಾವತಿಸುತ್ತದೆ. ಅವರು NIP-61 nutzap ಮಾಹಿತಿಯನ್ನು ಪ್ರಕಟಿಸಿದ್ದರೆ, ಅವರು ಮಾತ್ರ ಖರ್ಚು ಮಾಡುವಂತೆ ecash ಅನ್ನು ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ. ಇಲ್ಲದಿದ್ದರೆ ಅದು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ನೇರ ಸಂದೇಶವಾಗಿ ಹೋಗುತ್ತದೆ. ಇಂಟರ್ನೆಟ್ ಬೇಕು.",
  "wallet.explain.add_mint": "ಟಂಕಸಾಲೆ ಸೇರಿಸಿ",
  "wallet.explain.add_mint_desc":
    "ನಿಮ್ಮ ecash ಅನ್ನು ನೀಡುವ ಮತ್ತು ರಿಡೀಮ್ ಮಾಡುವ ಟಂಕಸಾಲೆಯನ್ನು ಉಳಿಸುತ್ತದೆ, ಮತ್ತು ಅದರ ಟೋಕನ್‌ಗಳನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲು ಅದರ ಸಾರ್ವಜನಿಕ ಕೀಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಅಲ್ಲಿ ಇರಿಸುವ ಬ್ಯಾಲೆನ್ಸ್‌ಗೆ ನೀವು ನಂಬಬಹುದಾದ ಟಂಕಸಾಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
  "wallet.explain.phrase": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ",
  "wallet.explain.phrase_desc":
    "ವಾಲೆಟ್ ಆರಂಭದಲ್ಲಿ ರಚಿಸುವ ಹನ್ನೆರಡು ಪದಗಳಿಂದ ನಿಮ್ಮ ನಾಣ್ಯಗಳನ್ನು ಪಡೆಯಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊಸ ಫೋನ್, ನಿಮ್ಮ ಟಂಕಸಾಲೆಗಳು ಯಾವ ನಾಣ್ಯಗಳಿಗೆ ಸಹಿ ಮಾಡಿವೆ ಎಂದು ಕೇಳಿ ಬ್ಯಾಲೆನ್ಸ್ ಅನ್ನು ಮರುರಚಿಸಬಲ್ಲದು. ನೀವು ಅವುಗಳನ್ನು ನೋಡಿ ಬರೆದಿಡುವವರೆಗೆ, ಅವು ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "ವಾಲೆಟ್ ಲಾಕ್ ಆಗಿದೆ",
  "wallet.err.mint_unreachable": "ಟಂಕಸಾಲೆ ತಲುಪಲಾಗುತ್ತಿಲ್ಲ",
  "wallet.err.tor_blocked": "Tor ಆನ್ ಇರುವಾಗ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ",
  "wallet.err.insufficient": "ಸಾಕಷ್ಟು ಬ್ಯಾಲೆನ್ಸ್ ಇಲ್ಲ",
  "wallet.err.exact_amount": "ಆ ನಿಖರ ಮೊತ್ತವನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "wallet.err.no_mint": "ಟಂಕಸಾಲೆ ಇಲ್ಲ",
  "wallet.err.mint_unsupported": "ಟಂಕಸಾಲೆ ಇದನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ",
  "wallet.err.mint_refused": "ಟಂಕಸಾಲೆ ನಿರಾಕರಿಸಿದೆ",
  "wallet.err.unreadable": "ಓದಲಾಗದ ಟೋಕನ್",
  "wallet.err.rejected": "ಟೋಕನ್ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ",
  "wallet.err.already_spent": "ಈಗಾಗಲೇ ಖರ್ಚಾಗಿದೆ",
  "wallet.err.change_pending": "ಪಾವತಿಸಲಾಗಿದೆ, ಚಿಲ್ಲರೆ ಬಾಕಿ ಇದೆ",
  "wallet.svc.mint_unreachable": "ಟಂಕಸಾಲೆ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "wallet.svc.mint_http_error": "ಟಂಕಸಾಲೆ ದೋಷದೊಂದಿಗೆ ಉತ್ತರಿಸಿದೆ (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS ನಲ್ಲಿ ಟಂಕಸಾಲೆ ವಿನಂತಿಗಳು Tor ಮೂಲಕ ಹೋಗುವುದಿಲ್ಲ.",
  "wallet.svc.tor_ios_body":
    "iOS ನಲ್ಲಿ, Tor ಕೇವಲ Nostr ಅನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ವಿನಂತಿ ಸಾಮಾನ್ಯ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಟಂಕಸಾಲೆಯನ್ನು ತಲುಪಿ ನಿಮ್ಮ IP ಅನ್ನು ಈ ecash ಜೊತೆ ಜೋಡಿಸುತ್ತದೆ. ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ “{setting}” ಆನ್ ಮಾಡಿ, ಅಥವಾ ಮೊದಲು Tor ಆಫ್ ಮಾಡಿ. ಮೆಶ್ ಮೂಲಕ ecash ಕಳುಹಿಸುವುದು ಮತ್ತು ಸ್ವೀಕರಿಸುವುದು ಈಗಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "wallet.svc.internet_off": "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದೆ, ಆದ್ದರಿಂದ ಟಂಕಸಾಲೆಯನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.svc.internet_off_body":
    "ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ “{setting}” ಆನ್ ಮಾಡಿ. ಸಮೀಪದಲ್ಲಿ ecash ಕಳುಹಿಸುವುದು ಮತ್ತು ಸ್ವೀಕರಿಸುವುದು ಈಗಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "wallet.svc.keys_uncached": "ಈ ಟಂಕಸಾಲೆಯ ಕೀಗಳನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿಲ್ಲ.",
  "wallet.svc.keys_uncached_body":
    "ಅವುಗಳನ್ನು ಪಡೆಯಲು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇರುವಾಗ ಒಮ್ಮೆ ವಾಲೆಟ್ ತೆರೆಯಿರಿ.",
  "wallet.svc.phrase_invalid": "ಆ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛ ಮಾನ್ಯವಾಗಿಲ್ಲ.",
  "wallet.svc.phrase_invalid_body":
    "ತಪ್ಪಾಗಿ ಟೈಪ್ ಮಾಡಿದ ಅಥವಾ ಬಿಟ್ಟುಹೋದ ಪದ ಇದೆಯೇ ನೋಡಿ. ಪದಗುಚ್ಛದಲ್ಲಿ ಅಂತರ್ಗತ ಚೆಕ್‌ಸಮ್ ಇದೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಒಂದು ತಪ್ಪು ಪದ ಇಡೀ ಪದಗುಚ್ಛವನ್ನು ಅಮಾನ್ಯಗೊಳಿಸುತ್ತದೆ.",
  "wallet.svc.phrase_unreadable":
    "ಈ ಫೋನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "wallet.svc.phrase_unreadable_body":
    "ಏನನ್ನೂ ಬದಲಾಯಿಸಿಲ್ಲ ಮತ್ತು ಹೊಸ ಪದಗುಚ್ಛ ರಚಿಸಿಲ್ಲ. ಫೋನ್ ಅನ್‌ಲಾಕ್ ಆದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ಅಲ್ಲಿಯವರೆಗೆ ನಿಮ್ಮ ecash ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "wallet.svc.need_mint": "ಮೊದಲು ಕನಿಷ್ಠ ಒಂದು ಟಂಕಸಾಲೆ ಸೇರಿಸಿ.",
  "wallet.svc.need_mint_body":
    "ಮರುಪಡೆಯುವಿಕೆ, ಟಂಕಸಾಲೆಯು ನಿಮಗಾಗಿ ಯಾವ ನಾಣ್ಯಗಳಿಗೆ ಸಹಿ ಮಾಡಿದೆ ಎಂದು ಕೇಳುವ ಮೂಲಕ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಯಾವ ಟಂಕಸಾಲೆಯನ್ನು ಕೇಳಬೇಕು ಎಂದು ಅದಕ್ಕೆ ತಿಳಿದಿರಬೇಕು.",
  "wallet.svc.restored": "ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛದಿಂದ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ",
  "wallet.svc.storage_locked": "ವಾಲೆಟ್ ಸಂಗ್ರಹಣೆ ಲಾಕ್ ಆಗಿದೆ.",
  "wallet.svc.storage_locked_body":
    "Airhop ನಿಮ್ಮ ecash ಅನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಫೈಲ್‌ನಲ್ಲಿ ಇರಿಸುತ್ತದೆ, ಅದರ ಕೀ ಸಾಧನದ ಕೀಚೈನ್‌ನಲ್ಲಿದೆ. ಸಾಧನವನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಆ್ಯಪ್ ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ.",
  "wallet.svc.bad_url": "ಅದು ಮಾನ್ಯ URL ಅಲ್ಲ.",
  "wallet.svc.needs_https": "ಟಂಕಸಾಲೆ URL https:// ನಿಂದ ಪ್ರಾರಂಭವಾಗಬೇಕು.",
  "wallet.svc.refuse_http": "ಸಾಮಾನ್ಯ http ಮೂಲಕ ಟಂಕಸಾಲೆಯನ್ನು ಬಳಸಲು ನಿರಾಕರಿಸಲಾಗಿದೆ.",
  "wallet.svc.refuse_http_body":
    "ನೆಟ್‌ವರ್ಕ್ ಮಾರ್ಗದಲ್ಲಿರುವ ಯಾರಾದರೂ ನಿಮ್ಮ ecash ಅನ್ನು ಓದಬಹುದು ಅಥವಾ ಬದಲಾಯಿಸಬಹುದು. https:// ಟಂಕಸಾಲೆ ಬಳಸಿ.",
  "wallet.svc.mint_not_saved": "ಟಂಕಸಾಲೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "wallet.svc.unreadable_token": "ಅದು ಓದಬಹುದಾದ Cashu ಟೋಕನ್ ಅಲ್ಲ.",
  "wallet.svc.unreadable_token_body":
    "ಟೋಕನ್‌ಗಳು cashuA ಅಥವಾ cashuB ನಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತವೆ. ನಕಲಿಸುವಾಗ ಏನೂ ಕತ್ತರಿಸಿ ಹೋಗಿಲ್ಲವೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
  "wallet.svc.keyset_unknown": "ಈ ಟೋಕನ್ ತನ್ನ ಟಂಕಸಾಲೆಯ ಹೊಸ ಕೀಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
  "wallet.svc.keyset_unknown_body":
    "ಅವುಗಳನ್ನು ಪಡೆಯಲು ಸದ್ಯ ಟಂಕಸಾಲೆಯನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಿಲ್ಲ. ಏನೂ ಕಳೆದುಹೋಗಿಲ್ಲ: ನೀವು ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದ ನಂತರ ಮತ್ತೆ ಸ್ವೀಕರಿಸಿ.",
  "wallet.svc.keyset_rotated": "ಟಂಕಸಾಲೆ ಈಗಷ್ಟೇ ತನ್ನ ಕೀಗಳನ್ನು ಬದಲಾಯಿಸಿದೆ.",
  "wallet.svc.keyset_rotated_body":
    "ಏನೂ ಬದಲಾಗುವ ಮೊದಲೇ ಅದು ವಿನಂತಿಯನ್ನು ನಿರಾಕರಿಸಿದೆ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಬದಲಾಗಿಲ್ಲ. ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.svc.wrong_mint": "ಈ ಟೋಕನ್ ಹೆಸರಿಸುವ ಟಂಕಸಾಲೆ ಇದಕ್ಕೆ ಸಹಿ ಮಾಡಿಲ್ಲ.",
  "wallet.svc.wrong_mint_body":
    "ಕನಿಷ್ಠ ಒಂದು ನಾಣ್ಯದ ಸಹಿ ಟಂಕಸಾಲೆಯ ಕೀಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ಏನನ್ನೂ ಸೇರಿಸಲಾಗಿಲ್ಲ.",
  "wallet.svc.unit_mismatch": "ಈ ಟೋಕನ್‌ನ ನಾಣ್ಯಗಳು ಅದು ಹೆಸರಿಸುವ ಕರೆನ್ಸಿಯಲ್ಲಿಲ್ಲ.",
  "wallet.svc.unit_mismatch_body":
    "ಇದನ್ನು {label} ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ, ಆದರೆ ಇದರ ಕೆಲವು ನಾಣ್ಯಗಳನ್ನು {actual} ನಲ್ಲಿ ನೀಡಲಾಗಿದೆ. ಕಳುಹಿಸಿದವರಿಗೆ ಹೊಸ ಟೋಕನ್ ಕೇಳಿ. ಏನನ್ನೂ ಸೇರಿಸಲಾಗಿಲ್ಲ.",
  "wallet.svc.locked_other": "ಈ ನಾಣ್ಯಗಳನ್ನು ಬೇರೆಯವರ ವಾಲೆಟ್‌ಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ.",
  "wallet.svc.locked_other_body":
    "ಅವುಗಳನ್ನು ಯಾರಿಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆಯೋ ಅವರು ಮಾತ್ರ ಪಡೆದುಕೊಳ್ಳಬಹುದು. ಏನನ್ನೂ ಸೇರಿಸಲಾಗಿಲ್ಲ.",
  "wallet.svc.coins_refused":
    "ಟಂಕಸಾಲೆ ಈ ನಾಣ್ಯಗಳನ್ನು ನಿರಾಕರಿಸಿದೆ, ಆದ್ದರಿಂದ ಅವುಗಳನ್ನು ಇನ್ನು ಲೆಕ್ಕಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ನೀವು ಹಿಂದಿರುಗಿಸಲು ಬಯಸಿದರೆ ಟೋಕನ್ ಅನ್ನು ಇಲ್ಲಿ ಇರಿಸಲಾಗಿದೆ.",
  "wallet.svc.coins_unredeemable":
    "ಈ ನಾಣ್ಯಗಳನ್ನು ಈ ಟಂಕಸಾಲೆಯಲ್ಲಿ ರಿಡೀಮ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಅವುಗಳನ್ನು ಇನ್ನು ಲೆಕ್ಕಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ನೀವು ಹಿಂದಿರುಗಿಸಲು ಬಯಸಿದರೆ ಟೋಕನ್ ಅನ್ನು ಇಲ್ಲಿ ಇರಿಸಲಾಗಿದೆ.",
  "wallet.svc.reclaim_refused":
    "ಈ ಕಳುಹಿಸುವಿಕೆಯ ನಾಣ್ಯಗಳನ್ನು ಟಂಕಸಾಲೆ ಹಿಂತೆಗೆದುಕೊಳ್ಳಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಅವುಗಳನ್ನು ಇನ್ನು ಲೆಕ್ಕಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ನಕಲಿಸಲು ಅವುಗಳ ಟೋಕನ್ ಅನ್ನು ಇಲ್ಲಿ ಇರಿಸಲಾಗಿದೆ.",
  "wallet.svc.locked_ours_offline": "ಈ ಪಾವತಿಯನ್ನು ನಿಮ್ಮ ವಾಲೆಟ್‌ಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ.",
  "wallet.svc.locked_ours_offline_body":
    "ನೀವು ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದ ನಂತರ ಇದನ್ನು ಪಡೆದುಕೊಳ್ಳಿ. ಅಲ್ಲಿಯವರೆಗೆ ಬೇರೆ ಯಾರೂ ಇದನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.svc.offline_cap":
    "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ, ದೃಢೀಕರಿಸದ ecash ಪ್ರತಿ ಟಂಕಸಾಲೆಗೆ {limit} ಗೆ ಸೀಮಿತವಾಗಿದೆ.",
  "wallet.svc.offline_unchecked": "ಈ ecash ಅನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.svc.claim_online_body":
    "ನೀವು ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದ ನಂತರ, ಟಂಕಸಾಲೆ ದೃಢೀಕರಿಸಬಲ್ಲಾಗ, ಇದನ್ನು ಪಡೆದುಕೊಳ್ಳಿ.",
  "wallet.svc.already_spent": "ಈ ecash ಈಗಾಗಲೇ ಖರ್ಚಾಗಿದೆ.",
  "wallet.svc.already_spent_body":
    "ಈ ಟೋಕನ್ ಕಳುಹಿಸಿದವರು ಮೊದಲೇ ಅದನ್ನು ರಿಡೀಮ್ ಮಾಡಿದ್ದಾರೆ, ಅಥವಾ ಅದೇ ಟೋಕನ್ ಅನ್ನು ಬೇರೆಯವರಿಗೆ ಕಳುಹಿಸಿದ್ದಾರೆ.",
  "wallet.svc.amount_positive": "ಸೊನ್ನೆಗಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತ ನಮೂದಿಸಿ.",
  "wallet.svc.coins_raced": "ಆ ನಾಣ್ಯಗಳನ್ನು ಈಗಷ್ಟೇ ಇನ್ನೊಂದು ಪಾವತಿ ಬಳಸಿದೆ.",
  "wallet.svc.coins_raced_body":
    "ಏನನ್ನೂ ಕಡಿತಗೊಳಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ವಾಲೆಟ್ ಬೇರೆ ನಾಣ್ಯಗಳನ್ನು ಆರಿಸುತ್ತದೆ.",
  "wallet.svc.no_ecash": "ಇನ್ನೂ ecash ಇಲ್ಲ.",
  "wallet.svc.no_ecash_body":
    "ಟಂಕಸಾಲೆ ಸೇರಿಸಿ ಮತ್ತು Lightning ಮೂಲಕ ಟಾಪ್ ಅಪ್ ಮಾಡಿ, ಅಥವಾ ಯಾರಿಂದಲಾದರೂ ಟೋಕನ್ ಸ್ವೀಕರಿಸಿ.",
  "wallet.svc.split_across_mints": "ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಹಲವು ಟಂಕಸಾಲೆಗಳಲ್ಲಿ ಹಂಚಿಹೋಗಿದೆ.",
  "wallet.svc.mint_says_spent": "ಈ ecash ಈಗಾಗಲೇ ಖರ್ಚಾಗಿದೆ ಎಂದು ಟಂಕಸಾಲೆ ತಿಳಿಸಿದೆ.",
  "wallet.svc.issue_against_invoice": "Lightning ಇನ್‌ವಾಯ್ಸ್‌ಗೆ ಪ್ರತಿಯಾಗಿ ecash ನೀಡಲು",
  "wallet.svc.pay_invoice": "Lightning ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಲು",
  "wallet.svc.unknown_deposit": "ಅಪರಿಚಿತ ಟಾಪ್ ಅಪ್.",
  "wallet.svc.invoice_expired_before": "ಪಾವತಿಸುವ ಮೊದಲೇ ಇನ್‌ವಾಯ್ಸ್‌ನ ಅವಧಿ ಮುಗಿದಿದೆ.",
  "wallet.svc.invoice_expired": "ಆ ಇನ್‌ವಾಯ್ಸ್‌ನ ಅವಧಿ ಮುಗಿದಿದೆ.",
  "wallet.svc.invoice_unpaid": "ಇನ್‌ವಾಯ್ಸ್ ಇನ್ನೂ ಪಾವತಿಯಾಗಿಲ್ಲ.",
  "wallet.svc.payment_unknown_after":
    "{reason} ಪಾವತಿಯ ಸ್ಥಿತಿ ತಿಳಿದಿಲ್ಲ; ಮುಂದಿನ ರಿಫ್ರೆಶ್‌ನಲ್ಲಿ ಮತ್ತೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.",
  "wallet.svc.melt_change_pending": "ನಿಮ್ಮ ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಯಾಗಿದೆ.",
  "wallet.svc.melt_change_pending_body":
    "ಬಳಸದ ರೂಟಿಂಗ್ ಶುಲ್ಕವನ್ನು ಟಂಕಸಾಲೆ ಇನ್ನೂ ಹಿಂತಿರುಗಿಸಿಲ್ಲ. ಮುಂದಿನ ರಿಫ್ರೆಶ್‌ನಲ್ಲಿ ಅದನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಡೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ, ಮತ್ತು ಅಲ್ಲಿಯವರೆಗೆ ಏನೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ.",
  "wallet.svc.mint_did_not_pay":
    "ಟಂಕಸಾಲೆ ಈ ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಲಿಲ್ಲ. ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಬದಲಾಗಿಲ್ಲ.",
  "wallet.svc.not_an_invoice": "ಅದು Lightning ಇನ್‌ವಾಯ್ಸ್ ಅಲ್ಲ.",
  "wallet.svc.not_an_invoice_body": "lnbc ನಿಂದ ಪ್ರಾರಂಭವಾಗುವ bolt11 ಇನ್‌ವಾಯ್ಸ್ ಅಂಟಿಸಿ.",
  "wallet.svc.insufficient_for_invoice": "ಈ ಇನ್‌ವಾಯ್ಸ್‌ಗೆ ಸಾಕಷ್ಟು ಬ್ಯಾಲೆನ್ಸ್ ಇಲ್ಲ.",
  "wallet.svc.coins_raced_invoice_body":
    "ಏನನ್ನೂ ಕಡಿತಗೊಳಿಸಲಾಗಿಲ್ಲ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.svc.same_mint": "ಬೇರೆ ಗಮ್ಯಸ್ಥಾನ ಟಂಕಸಾಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
  "wallet.svc.same_mint_body":
    "ಮೂಲ ಮತ್ತು ಗಮ್ಯಸ್ಥಾನ ಒಂದೇ ಟಂಕಸಾಲೆ, ಆದ್ದರಿಂದ ಸರಿಸಲು ಏನೂ ಇಲ್ಲ.",
  "wallet.svc.quote_failed_retried":
    "ದರ ಪಡೆಯುವುದು ವಿಫಲವಾಗಿದೆ, ಒಗ್ಗೂಡಿಸುವಿಕೆಯನ್ನು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲಾಗಿದೆ",
  "wallet.svc.amount_unfit_retried":
    "ಮೊತ್ತ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ, ಒಗ್ಗೂಡಿಸುವಿಕೆಯನ್ನು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲಾಗಿದೆ",
  "wallet.svc.cannot_size": "ಈ ವರ್ಗಾವಣೆಯ ಮೊತ್ತವನ್ನು ನಿರ್ಧರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "wallet.svc.insufficient_at_mint": "{mint} ನಲ್ಲಿ ಸಾಕಷ್ಟು ಬ್ಯಾಲೆನ್ಸ್ ಇಲ್ಲ.",
  "wallet.svc.inexact_title":
    "ನಿಮ್ಮ ನಾಣ್ಯಗಳಿಂದ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ನಿಖರವಾಗಿ {amount} {unit} ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.svc.inexact_detail":
    "ನೀವು ಕಳುಹಿಸಬಹುದಾದ ಅತಿ ಚಿಕ್ಕ ಟೋಕನ್ {spend} {unit}. ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಚಿಲ್ಲರೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಹೆಚ್ಚುವರಿ {extra} {unit} ಸ್ವೀಕರಿಸುವವರಿಗೆ ಹೋಗುತ್ತದೆ.",
  "wallet.svc.spend_changed":
    "ಈ ಕಳುಹಿಸುವಿಕೆಗೆ ಈಗ {spend} {unit} ಬೇಕಾಗುತ್ತದೆ, ನೀವು ಒಪ್ಪಿದ್ದಕ್ಕಿಂತ ಹೆಚ್ಚು.",
  "wallet.svc.spend_changed_body":
    "ನೀವು ನಿರ್ಧರಿಸುತ್ತಿರುವಾಗ ನಿಮ್ಮ ನಾಣ್ಯಗಳು ಬದಲಾದವು. ಏನನ್ನೂ ಕಳುಹಿಸಲಾಗಿಲ್ಲ. ಹೊಸ ಮೊತ್ತ ನೋಡಲು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.svc.no_single_mint":
    "ಯಾವುದೇ ಒಂದು ಟಂಕಸಾಲೆಯಲ್ಲಿ {amount} {unit} ಇಲ್ಲ. ಬೇರೆ ಬೇರೆ ಟಂಕಸಾಲೆಗಳ ecash ಅನ್ನು ಒಂದು ಟೋಕನ್ ಆಗಿ ಸೇರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: ಮೊದಲು ಒಂದು ಟಂಕಸಾಲೆಯಲ್ಲಿ ಒಗ್ಗೂಡಿಸಿ, ಅಥವಾ ಪ್ರತ್ಯೇಕ ಮೊತ್ತಗಳಲ್ಲಿ ಕಳುಹಿಸಿ.",
  "wallet.svc.have_tried_send":
    "ನಿಮ್ಮ ಬಳಿ {total} {unit} ಇದೆ, ಮತ್ತು ನೀವು {amount} ಕಳುಹಿಸಲು ಪ್ರಯತ್ನಿಸಿದ್ದೀರಿ.",
  "wallet.svc.invoice_needs":
    "ರೂಟಿಂಗ್ ಮೀಸಲು ಸೇರಿ ಈ ಇನ್‌ವಾಯ್ಸ್‌ಗೆ {total} {unit} ಬೇಕು, ಮತ್ತು ನಿಮ್ಮ ಬಳಿ {balance} ಇದೆ.",
  "wallet.svc.nothing_to_move": "{mint} ನಲ್ಲಿ ಸರಿಸಲು {unit} ಇಲ್ಲ.",
  "wallet.svc.consolidate_memo": "{mint} ನಿಂದ ಒಗ್ಗೂಡಿಸಿ",
  "wallet.svc.cannot_size_detail":
    "Lightning ರೂಟಿಂಗ್ ಶುಲ್ಕದ ನಂತರ, {from} ನಿಂದ {to} ಗೆ ಉಪಯುಕ್ತ ಮೊತ್ತವನ್ನು ಸರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಬದಲಿಗೆ ನಿರ್ದಿಷ್ಟ ಸಣ್ಣ ಮೊತ್ತವನ್ನು ಸರಿಸಲು ಪ್ರಯತ್ನಿಸಿ.",
  "wallet.svc.mint_cannot": "ಟಂಕಸಾಲೆ {mint} ಗೆ {action} ಸಾಧ್ಯವಿಲ್ಲ.",
  "wallet.svc.no_nut": "ಟಂಕಸಾಲೆ NUT-{nut} ಬೆಂಬಲವನ್ನು ಪ್ರಕಟಿಸುವುದಿಲ್ಲ.",
  "wallet.svc.unknown_mint": "ಆ ಪಾವತಿ ನೀವು ಬಳಸದ ಟಂಕಸಾಲೆಯನ್ನು ಹೆಸರಿಸುತ್ತದೆ.",
  "wallet.svc.unknown_mint_body":
    "ನೀವು ನಂಬುವುದಾದರೆ ಮೊದಲು ಆ ಟಂಕಸಾಲೆಯನ್ನು ನೀವೇ ಸೇರಿಸಿ; ನೀವು ಆರಿಸದ ಟಂಕಸಾಲೆಯಿಂದ ಏನನ್ನೂ ರಿಡೀಮ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.",
  "wallet.svc.locked_undelivered":
    "ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ, ಆದರೆ ಇನ್ನೂ ತಲುಪಿಸಿಲ್ಲ. ಪೂರ್ಣಗೊಳಿಸಲು ಈ ವಹಿವಾಟಿನಿಂದ ಟೋಕನ್ ಹಂಚಿಕೊಳ್ಳಿ.",
  "wallet.svc.swap_lost":
    "ಟಂಕಸಾಲೆ ಈ ವಿನಿಮಯವನ್ನು ಎಂದೂ ಪೂರ್ಣಗೊಳಿಸಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದಕ್ಕೆ ಪ್ರತಿಯಾಗಿ ಏನನ್ನೂ ನೀಡಲಾಗಿಲ್ಲ.",
  "wallet.svc.mint_lost":
    "ಟಂಕಸಾಲೆ ಈ ಟಾಪ್ ಅಪ್ ನೀಡಿದೆ, ಆದರೆ ಇದರ ನಾಣ್ಯಗಳನ್ನು ಮರುರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಮರುಪಡೆಯುವಿಕೆ ಪದಗುಚ್ಛದಿಂದ ಮರುಸ್ಥಾಪಿಸಿದರೆ ಅವು ಮರಳಿ ಸಿಗುತ್ತವೆ.",
  "wallet.svc.swap_unreadable":
    "ಈ ವಿನಿಮಯವನ್ನು ಈ ಆವೃತ್ತಿ ಮರುಚಾಲನೆ ಮಾಡಲಾಗದ ರೂಪದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.",
  "wallet.svc.lock_in_doubt": "ಈ ಪಾವತಿ ಆಗಿರಬಹುದು ಅಥವಾ ಆಗಿರದಿರಬಹುದು.",
  "wallet.svc.lock_in_doubt_body":
    "ಬೇರೆ ಏನನ್ನೂ ಕಳುಹಿಸಲಾಗಿಲ್ಲ. ಟಂಕಸಾಲೆ ಫಲಿತಾಂಶವನ್ನು ದೃಢೀಕರಿಸುವವರೆಗೆ ನಾಣ್ಯಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ಪಾವತಿ ಆಗಿದ್ದರೆ, ನೀವು ಹಸ್ತಾಂತರಿಸಲು ಲಾಕ್ ಮಾಡಿದ ಟೋಕನ್ “ಚಟುವಟಿಕೆ” ವಿಭಾಗದಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ. ಇಲ್ಲದಿದ್ದರೆ, ನಾಣ್ಯಗಳು ಹಿಂತಿರುಗುತ್ತವೆ.",
  "wallet.svc.send_spent_by_swap":
    "ಈ ಟೋಕನ್ ಪಡೆದುಕೊಳ್ಳುವ ಮೊದಲೇ ಈ ನಾಣ್ಯಗಳನ್ನು ನಿಮ್ಮ ವಾಲೆಟ್‌ಗೆ ಮರಳಿ ವಿನಿಮಯ ಮಾಡಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಇದನ್ನು ಇನ್ನು ಪಡೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ. ಮೌಲ್ಯ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್‌ನಲ್ಲಿದೆ.",
  "wallet.svc.payment_in_doubt_body":
    "ಟಂಕಸಾಲೆ ಫಲಿತಾಂಶವನ್ನು ದೃಢೀಕರಿಸುವವರೆಗೆ ನಾಣ್ಯಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ, ಇದನ್ನು ಮುಂದಿನ ರಿಫ್ರೆಶ್‌ನಲ್ಲಿ ಮತ್ತೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ. ಅಲ್ಲಿಯವರೆಗೆ ಈ ಇನ್‌ವಾಯ್ಸ್ ಅನ್ನು ಮತ್ತೆ ಪಾವತಿಸಬೇಡಿ.",
  "wallet.svc.mint_removed":
    "ನೀವು ಈ ಟಂಕಸಾಲೆಯನ್ನು ತೆಗೆದುಹಾಕಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ಇದನ್ನು ಇನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR ಮೂಲಕ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
  "contacts.qr.keys_unverified": "ಕೀಗಳು ಬಂದಿವೆ, ಪರಿಶೀಲಿಸಿಲ್ಲ",
  "contacts.qr.not_verified": "ಇನ್ನೂ ಪರಿಶೀಲಿಸಿಲ್ಲ",
  "contacts.qr.message": "ಸಂದೇಶ",
  "contacts.qr.add": "ಸಂಪರ್ಕ ಸೇರಿಸಿ",
  "contacts.qr.scan_title": "QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "contacts.qr.aim": "ನಿಮ್ಮ ಕ್ಯಾಮರಾವನ್ನು ಅವರ QR ಕೋಡ್ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ",
  "contacts.qr.add_desc": "ಮೆಶ್‌ನಲ್ಲಿ ಸಮೀಪದಲ್ಲಿ ಇಲ್ಲದವರನ್ನು ತಲುಪಿ.",
  "contacts.qr.peer_id_hint":
    "ಪೀರ್ ID 16 ಅಕ್ಷರಗಳದ್ದು. ಸಂಪರ್ಕ ಕೋಡ್ airhop: ನಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
  "contacts.qr.or_scan": "ಅಥವಾ ಅವರ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "contacts.qr.trust_note":
    "ನಿಮ್ಮ ಕ್ಯಾಮರಾದಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ QR ಮಾತ್ರ ಅವರ ಕೀಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಅಂಟಿಸಿದ ಕೋಡ್ ಅವರ ಕೀಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ, ಆದರೆ ಅದು ಅವರಿಂದಲೇ ಬಂದಿದೆ ಎಂಬುದಕ್ಕೆ ಪುರಾವೆ ಇಲ್ಲ.",
  "contacts.qr.peer_id": "ಪೀರ್ ID ಅಥವಾ ಸಂಪರ್ಕ ಕೋಡ್",
  "contacts.qr.peer_id_placeholder": "ID ಅಥವಾ ಸಂಪರ್ಕ ಕೋಡ್ ಅಂಟಿಸಿ",
  "contacts.qr.scan_camera_a11y": "ಕ್ಯಾಮರಾದಿಂದ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "contacts.qr.scan_camera_desc": "ನಿಮ್ಮ ಕ್ಯಾಮರಾ ಬಳಸಿ",
  "contacts.qr.upload_a11y": "ಗ್ಯಾಲರಿಯಿಂದ QR ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
  "contacts.qr.upload": "ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
  "contacts.qr.upload_desc": "ಉಳಿಸಿದ QR ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
  "contacts.qr.scan_a11y": "QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಸಂಪರ್ಕ ಸೇರಿಸಿ",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16 ಅಕ್ಷರಗಳ ಪೀರ್ ID, airhop://peer/… ಲಿಂಕ್ ಅಥವಾ ಸಂಪರ್ಕ ಕೋಡ್ ಅಂಟಿಸಿ.",
  "contacts.scan.camera_label": "ಕ್ಯಾಮರಾ ಪ್ರವೇಶ",
  "contacts.scan.camera_purpose": "ಸಂಪರ್ಕದ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು",
  "contacts.scan.camera_needed":
    "ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಕ್ಯಾಮರಾ ಪ್ರವೇಶ ಬೇಕು. ನೀವು ಈಗಲೂ ಪೀರ್ ID ಮೂಲಕ ಸೇರಿಸಬಹುದು.",
  "contacts.scan.camera_failed":
    "ಕ್ಯಾಮರಾ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬೇರೆ ಕ್ಯಾಮರಾ ಆ್ಯಪ್‌ಗಳನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "contacts.scan.photo_label": "ಫೋಟೋ ಪ್ರವೇಶ",
  "contacts.scan.photo_purpose": "ನೀವು ಉಳಿಸಿದ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು",
  "contacts.scan.photo_needed":
    "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಲು ಫೋಟೋ ಪ್ರವೇಶ ಬೇಕು. ನೀವು ಈಗಲೂ ಪೀರ್ ID ಮೂಲಕ ಸೇರಿಸಬಹುದು.",
  "contacts.scan.no_qr": "ಆ ಚಿತ್ರದಲ್ಲಿ ಯಾವುದೇ Airhop QR ಕೋಡ್ ಕಂಡುಬಂದಿಲ್ಲ.",
  "contacts.scan.unreadable": "ಆ ಚಿತ್ರದಿಂದ QR ಕೋಡ್ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "contacts.scan.bitchat_expired":
    "ಆ bitchat ಕೋಡ್‌ನ ಅವಧಿ ಮುಗಿದಿದೆ. ಅವರ QR ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಲು ಅವರಿಗೆ ಹೇಳಿ.",
  "contacts.scan.tampered":
    "ಈ QR ಕೋಡ್ ಅಮಾನ್ಯವಾಗಿದೆ: ಇದರ ಕೀಗಳು ಸರಿಹೊಂದುತ್ತಿಲ್ಲ. ಇದನ್ನು ತಿರುಚಿರಬಹುದು.",
  "contacts.scan.key_conflict":
    "ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಅವರ ಬೇರೆ ಕೀ ಇದೆ, ಆದ್ದರಿಂದ ಏನೂ ಬದಲಾಗಿಲ್ಲ. ಅದನ್ನು ಬದಲಾಯಿಸಲು ಅವರ ಕೋಡ್ ಅನ್ನು ಖುದ್ದಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "contacts.scan.already_added": "ಈಗಾಗಲೇ ನಿಮ್ಮ ಸಂಪರ್ಕಗಳಲ್ಲಿದೆ",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "ಕ್ಯಾಮರಾ ಪ್ರವೇಶಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ…",
  "contacts.verify.camera_off": "ಕ್ಯಾಮರಾ ಆಫ್ ಆಗಿದೆ",
  "contacts.verify.open_settings": "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ",
  "contacts.verify.verified": "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
  "contacts.verify.different": "ಬೇರೆ ಸಂಪರ್ಕ",
  "contacts.verify.scan_again": "ಮತ್ತೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "contacts.verify.failed": "ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "contacts.verify.done": "ಮುಗಿದಿದೆ",
  "contacts.verify.title": "{name} ಅವರನ್ನು ಪರಿಶೀಲಿಸಿ",
  "contacts.verify.aim": "ನಿಮ್ಮ ಕ್ಯಾಮರಾವನ್ನು ಅವರ QR ಕೋಡ್ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ",
  "contacts.verify.camera_off_body":
    "QR ಮೂಲಕ ಪರಿಶೀಲಿಸಲು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಕ್ಯಾಮರಾ ಪ್ರವೇಶ ಆನ್ ಮಾಡಿ.",
  "contacts.verify.match_body":
    "{name} ಅವರ ಕೀ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ. ನೀವು ಈ ಸಂಪರ್ಕವನ್ನು ನಂಬಬಹುದು.",
  "contacts.verify.different_body":
    "ಈ QR ಬೇರೆಯವರದು. ಅವರದೇ ಕೋಡ್ ತೋರಿಸಲು {name} ಅವರಿಗೆ ಹೇಳಿ.",
  "contacts.verify.tampered_body":
    "ಈ QR ತಿರುಚಿದಂತೆ ಕಾಣುತ್ತದೆ: ಇದರ ಕೀಗಳು ಸರಿಹೊಂದುತ್ತಿಲ್ಲ.",
  "contacts.verify.choose_title": "ನೀವು ಹೇಗೆ ಪರಿಶೀಲಿಸಲು ಬಯಸುತ್ತೀರಿ?",
  "contacts.verify.choose_body":
    "ಈ ಫೋನ್‌ನಲ್ಲಿರುವ ಕೀಗಳು ನಿಜವಾಗಿಯೂ {name} ಅವರದೇ ಎಂದು ಎರಡೂ ದೃಢೀಕರಿಸುತ್ತವೆ.",
  "contacts.verify.method_scan": "ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "contacts.verify.method_scan_sub": "ಅವರು ನಿಮ್ಮ ಜೊತೆ ಇಲ್ಲೇ ಇದ್ದಾರೆ",
  "contacts.verify.method_compare": "ಕೋಡ್ ಹೋಲಿಸಿ",
  "contacts.verify.method_compare_sub": "ಕರೆಯಲ್ಲಿ ಪರಸ್ಪರ ಓದಿ ಹೇಳಿ",
  "contacts.verify.no_keys":
    "ಈ ಸಂಪರ್ಕಕ್ಕೆ ಇನ್ನೂ ಕೀಗಳಿಲ್ಲ. ಅವರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ, ಅಥವಾ ಭೇಟಿಯಾದಾಗ ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "contacts.verify.compare_title": "ಇವುಗಳನ್ನು ಪರಸ್ಪರ ಓದಿ ಹೇಳಿ",
  "contacts.verify.compare_body":
    "ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು {name} ಅವರಿಗೆ ಓದಿ ಹೇಳಿ, ಅವರು ತಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲಿ. ನಂತರ ಅವರು ಓದಿದ ಕೋಡ್ ಅನ್ನು ಇಲ್ಲಿರುವ ಅವರ ಕೋಡ್ ಜೊತೆ ಪರಿಶೀಲಿಸಿ. ನೀವಿಬ್ಬರೂ ನಿಮ್ಮ ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಇನ್ನೊಬ್ಬರನ್ನು ಪರಿಶೀಲಿತ ಎಂದು ಗುರುತಿಸುತ್ತೀರಿ. bitchat ಇಂತಹ ಪದಗಳನ್ನು ತೋರಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬದಲಿಗೆ ಅವರ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "contacts.verify.your_code": "ನಿಮ್ಮ ಕೋಡ್",
  "contacts.verify.their_code": "ಅವರ ಕೋಡ್",
  "contacts.verify.codes_match": "ಅವರ ಕೋಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
  "contacts.verify.codes_differ": "ಅವರ ಕೋಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ",
  "contacts.verify.codes_differ_body":
    "ಈ ಫೋನ್‌ನಲ್ಲಿರುವ ಕೀಗಳು {name} ಅವರದು ಅಲ್ಲದಿರಬಹುದು. ಈ ಚಾಟ್ ಅನ್ನು ನಂಬುವ ಮೊದಲು ಅವರ ಕೋಡ್ ಅನ್ನು ಖುದ್ದಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "contacts.verify.compared_body":
    "{name} ಅವರು ಓದಿದ ಕೋಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ಫೋನ್‌ನಲ್ಲಿ ಅವರನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಅವರು ತಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ನಿಮ್ಮನ್ನು ಪರಿಶೀಲಿತ ಎಂದು ಗುರುತಿಸುತ್ತಾರೆ.",

  // ---- Settings: shared chrome ----
  "settings.back": "ಹಿಂತಿರುಗಿ",
  "settings.opens_externally": "{label}, ಆ್ಯಪ್‌ನ ಹೊರಗೆ ತೆರೆಯುತ್ತದೆ",
  "settings.share_peer_id": "ನಿಮ್ಮ ಪೀರ್ ID ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.share_id_short": "ID ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.share_app": "Airhop ಆ್ಯಪ್ ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.share_app_short": "ಆ್ಯಪ್ ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.share_app_dialog": "Airhop ಪಡೆಯಿರಿ",
  "settings.share_app_unsupported": "ಈ ಇನ್‌ಸ್ಟಾಲ್ ಹಂಚಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "settings.share_app_unsupported_body":
    "Airhop ನ ಈ ಪ್ರತಿಯನ್ನು ಹಲವು ಭಾಗಗಳಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾಗಿದೆ ಮತ್ತು ಒಂದೇ ಫೈಲ್ ಆಗಿ ಹಂಚಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ. ಬದಲಿಗೆ GitHub Releases ನಿಂದ ಒಂದೇ ಫೈಲ್ ಆವೃತ್ತಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
  "settings.peer_id_sheet.title": "ನಿಮ್ಮ ಪೀರ್ ID",
  "settings.peer_id_sheet.copy": "ಪೀರ್ ID ನಕಲಿಸಿ",
  "settings.peer_id_sheet.note":
    "ನೀವಿಬ್ಬರೂ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದ್ದಾಗ ಮಾತ್ರ ಇದು ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಯಾರಾದರೂ ಎಲ್ಲಿಂದಲಾದರೂ ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು, ಬದಲಿಗೆ ನಿಮ್ಮ QR ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಿ.",

  // ---- Settings: search ----
  "settings.search.placeholder": "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹುಡುಕಿ…",
  "settings.search.a11y": "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹುಡುಕಿ",
  "settings.search.close": "ಹುಡುಕಾಟ ಮುಚ್ಚಿ",
  "settings.search.clear": "ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ",
  "settings.search.hint": "ಸೆಟ್ಟಿಂಗ್ ಎಲ್ಲೇ ಇರಲಿ, ಅದರ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ.",
  "settings.search.no_results": "“{query}” ಎಂಬುದಕ್ಕೆ ಹೊಂದುವ ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಲ್ಲ",

  // ---- Settings: hub rows ----
  "settings.section.general": "ಸಾಮಾನ್ಯ",
  "settings.section.general_desc":
    "ಐಚ್ಛಿಕ ವೈಶಿಷ್ಟ್ಯಗಳು, ಕಳುಹಿಸುವಿಕೆ ರದ್ದು, ಮೀಡಿಯಾ, ಮರುಹೊಂದಿಕೆ",
  "settings.section.privacy": "ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ",
  "settings.section.privacy_desc": "ಆ್ಯಪ್ ಲಾಕ್, ಅಧಿಸೂಚನೆಗಳು, ನಿರ್ಬಂಧಿತ ಜನರು",
  "settings.section.network": "ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು ರಿಲೇಗಳು",
  "settings.section.network_desc":
    "ಇಂಟರ್ನೆಟ್ ಪರ್ಯಾಯ, Nostr ರಿಲೇಗಳು, bitchat ಹೊಂದಾಣಿಕೆ",
  "settings.section.storage": "ಸಂಗ್ರಹಣೆ ಮತ್ತು ಡೇಟಾ",
  "settings.section.storage_desc": "ಬಳಕೆ ಮತ್ತು ಕ್ಯಾಷ್",
  "settings.section.permissions": "ಅನುಮತಿಗಳು",
  "settings.section.permissions_desc": "ಬ್ಲೂಟೂತ್, ಸ್ಥಳ, ಅಧಿಸೂಚನೆಗಳು, ಕ್ಯಾಮರಾ, ಮೈಕ್",
  "settings.section.diagnostics": "ತಾಂತ್ರಿಕ ಮಾಹಿತಿ",
  "settings.section.diagnostics_desc": "ಸಂಪರ್ಕದ ಸ್ಥಿತಿ ಮತ್ತು ಸಮೀಪದ ಸಾಧನಗಳು",
  "settings.section.appearance": "ಗೋಚರತೆ",
  "settings.section.appearance_desc": "ಥೀಮ್ ಮತ್ತು ಭಾಷೆ",
  "settings.section.help": "ಸಹಾಯ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ",
  "settings.section.help_desc": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ, ದೋಷ ವರದಿ ಮಾಡಿ ಅಥವಾ FAQ ಓದಿ",
  "settings.section.support": "ಬೆಂಬಲ",
  "settings.section.support_desc": "ಅಭಿವೃದ್ಧಿ ಮುಂದುವರಿಯಲು ನೆರವಾಗಿ",
  "settings.section.about": "ಕುರಿತು",
  "settings.section.about_desc": "ಆವೃತ್ತಿ, ಬದಲಾವಣೆಗಳ ಪಟ್ಟಿ ಮತ್ತು ಮೂಲ ಕೋಡ್",

  // ---- Settings: group headings ----
  "settings.group.messages": "ಸಂದೇಶಗಳು",
  "settings.group.media": "ಮೀಡಿಯಾ",
  "settings.group.reset": "ಮರುಹೊಂದಿಕೆ",
  "settings.group.always_on": "ಯಾವಾಗಲೂ ಆನ್",
  "settings.group.lock": "ಆ್ಯಪ್ ಲಾಕ್",
  "settings.group.notifications": "ಅಧಿಸೂಚನೆಗಳು",
  "settings.group.blocked": "ನಿರ್ಬಂಧಿತ ಜನರು",
  "settings.group.internet": "ಇಂಟರ್ನೆಟ್",
  "settings.group.local": "ಸ್ಥಳೀಯ",
  "settings.group.transports": "ಸಂಪರ್ಕ ವಿಧಾನಗಳು",
  "settings.group.nearby": "ಸಮೀಪದಲ್ಲಿ",
  "settings.group.sync": "ಸಿಂಕ್",
  "settings.group.theme": "ಥೀಮ್",
  "settings.group.language": "ಭಾಷೆ",

  // ---- Settings: general ----
  "settings.general.undo": "ಕಳುಹಿಸುವಿಕೆ ರದ್ದುಗೊಳಿಸಿ",
  "settings.general.undo_a11y": "ಕಳುಹಿಸುವಿಕೆ ರದ್ದುಗೊಳಿಸಿ: {value}",
  "settings.general.quality_a11y": "ಅಪ್‌ಲೋಡ್ ಗುಣಮಟ್ಟ ಹೊಂದಿಸಿ: {value}",
  "settings.general.undo_desc":
    "ಕಳುಹಿಸಿದ ಸಂದೇಶ ಹೊರಹೋಗುವ ಮೊದಲು ಅದನ್ನು ಹಿಂಪಡೆಯಲು ಸ್ವಲ್ಪ ಕಾಲ ತಡೆಹಿಡಿಯುತ್ತದೆ",
  "settings.general.undo_off_desc": "ತಕ್ಷಣ ಕಳುಹಿಸುತ್ತದೆ, ರದ್ದುಗೊಳಿಸುವಿಕೆ ಇಲ್ಲ",
  "settings.general.undo_2": "2 ಸೆಕೆಂಡ್",
  "settings.general.undo_2_desc": "ಹಿಂಪಡೆಯಲು ಒಂದು ಸಣ್ಣ ಅವಕಾಶ",
  "settings.general.undo_10": "10 ಸೆಕೆಂಡ್",
  "settings.general.undo_10_desc": "ಅತಿ ದೀರ್ಘ ಅವಧಿ",
  "settings.general.quality": "ಅಪ್‌ಲೋಡ್ ಗುಣಮಟ್ಟ",
  "settings.general.quality_desc":
    "ನಿಮ್ಮ ಕ್ಯಾಮರಾ ಅಥವಾ ಲೈಬ್ರರಿಯಿಂದ ಕಳುಹಿಸುವ ಫೋಟೋಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ಹೇಗಿದ್ದರೂ ಪ್ರತಿ ಫೋಟೋವನ್ನು ಮೆಶ್‌ಗೆ ತಕ್ಕಂತೆ ಹೊಂದಿಸಲಾಗುತ್ತದೆ.",
  "settings.general.quality_low": "ಕಡಿಮೆ",
  "settings.general.quality_low_desc": "ಅತಿ ಚಿಕ್ಕ ಫೋಟೋಗಳು, ಅತಿ ವೇಗವಾಗಿ ಕಳುಹಿಸಬಹುದು",
  "settings.general.quality_medium": "ಮಧ್ಯಮ",
  "settings.general.quality_medium_desc": "ವಿವರ ಮತ್ತು ವೇಗದ ಸಮತೋಲನ",
  "settings.general.quality_high": "ಹೆಚ್ಚು",
  "settings.general.quality_high_desc": "ಅತಿ ಹೆಚ್ಚು ವಿವರ ಉಳಿಸುತ್ತದೆ",
  "settings.general.show_media": "ಮೀಡಿಯಾವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತೋರಿಸಿ",
  "settings.general.show_media_desc":
    "ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊಗಳು ಚಾಟ್‌ನಲ್ಲಿ ಕಾಣುತ್ತವೆ, ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡುವವರೆಗೆ ಮರೆಯಾಗಿರುತ್ತವೆ",
  "settings.general.spam_filter": "ಸ್ಪ್ಯಾಮ್ ಫಿಲ್ಟರ್",
  "settings.general.spam_filter_desc":
    "ತುಂಬಾ ವೇಗವಾಗಿ ಪೋಸ್ಟ್ ಮಾಡುವ, ಪುನರಾವರ್ತಿಸುವ ಅಥವಾ ಲಿಂಕ್‌ಗಳಿಂದ ತುಂಬಿಸುವ ಜನರ ಸಾರ್ವಜನಿಕ ಸಂದೇಶಗಳನ್ನು ಮರೆಮಾಡುತ್ತದೆ. ಖಾಸಗಿ ಸಂದೇಶಗಳನ್ನು ಎಂದಿಗೂ ಫಿಲ್ಟರ್ ಮಾಡುವುದಿಲ್ಲ.",
  "settings.general.reset": "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",
  "settings.general.media_retention": "ಮೀಡಿಯಾ ಇಟ್ಟುಕೊಳ್ಳುವ ಅವಧಿ",
  "settings.general.media_retention_desc":
    "ಆಯ್ದ ಸಮಯದ ನಂತರ ಫೋಟೋಗಳು, ವೀಡಿಯೊಗಳು, ಧ್ವನಿ ಸಂದೇಶಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ಅಳಿಸಲಾಗುತ್ತದೆ",
  "settings.general.media_retention_sheet":
    "ಮೀಡಿಯಾ ಈ ಸಾಧನದಲ್ಲಿ ಎಷ್ಟು ಕಾಲ ಇರಬೇಕು ಎಂದು ಆಯ್ಕೆಮಾಡಿ. ಅಳಿಸಿದ ಮೀಡಿಯಾವನ್ನು ಮರುಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "settings.general.retention_7_desc":
    "ಅತಿ ಕಡಿಮೆ ಉಳಿಯುತ್ತದೆ. ಫೋನೇ ಅಪಾಯವಾಗಿದ್ದರೆ ಇದು ಉತ್ತಮ.",
  "settings.general.retention_14_desc": "ಸಿಗ್ನಲ್ ಇಲ್ಲದೆ ಒಂದೆರಡು ವಾರ ಇರುವಾಗ ಮಧ್ಯಮ ಆಯ್ಕೆ.",
  "settings.general.retention_30_desc":
    "ಥ್ರೆಡ್‌ಗಳನ್ನು ಅತಿ ಹೆಚ್ಚು ಕಾಲ ಓದಬಹುದು, ಮತ್ತು ಡಿಸ್ಕ್‌ನಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಉಳಿಯುತ್ತದೆ.",
  "settings.general.message_retention": "ಕಣ್ಮರೆಯಾಗುವ ಸಂದೇಶಗಳು",
  "settings.general.message_retention_default": "ಹೊಸ ಚಾಟ್‌ಗಳಿಗೆ ಡೀಫಾಲ್ಟ್ ಟೈಮರ್",
  "settings.general.message_retention_default_desc":
    "ಹೊಸ ನೇರ ಸಂದೇಶಗಳಿಗೆ, ಮತ್ತು ಈ ಫೋನ್‌ನಲ್ಲಿನ ರೂಮ್‌ಗಳು, ಚಾನೆಲ್‌ಗಳು ಮತ್ತು ಗುಂಪುಗಳಿಗೆ",
  "settings.general.message_retention_default_sheet":
    "ಹೊಸ ನೇರ ಸಂದೇಶಗಳು ಈ ಟೈಮರ್‌ನೊಂದಿಗೆ ಆರಂಭವಾಗುತ್ತವೆ, ಮತ್ತು ಇಬ್ಬರಲ್ಲಿ ಯಾರಾದರೂ ಚಾಟ್‌ನಲ್ಲಿ ಅದನ್ನು ಬದಲಾಯಿಸಬಹುದು. ರೂಮ್‌ಗಳು, ಚಾನೆಲ್‌ಗಳು ಮತ್ತು ಗುಂಪುಗಳು ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇದನ್ನು ಅನುಸರಿಸುತ್ತವೆ, ಪ್ರತಿ ಸಂದೇಶ ಬಂದ ಸಮಯದಿಂದ ಎಣಿಸಲಾಗುತ್ತದೆ. ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ತಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ, ಮತ್ತು ನೇರ ಸಂದೇಶದಲ್ಲಿ ನಿಮಗೆ ಕಳುಹಿಸಿದ ಪಾವತಿಗಳು ನೀವು ಪಡೆದುಕೊಳ್ಳುವವರೆಗೆ ಉಳಿಯುತ್ತವೆ.",
  "settings.general.message_retention_off_desc":
    "ನೀವು ಚಾಟ್ ತೆರವುಗೊಳಿಸುವವರೆಗೆ ಅಥವಾ ಅದನ್ನು ತೊರೆಯುವವರೆಗೆ ಸಂದೇಶಗಳು ಉಳಿಯುತ್ತವೆ",
  "settings.general.message_retention_1_desc":
    "ಅತಿ ಕಡಿಮೆ ಉಳಿಯುತ್ತದೆ, ಫೋನೇ ಅಪಾಯವಾಗಿದ್ದರೆ",
  "settings.general.message_retention_7_desc":
    "ಓದಿ ಮುಗಿಸಲು ಒಂದು ವಾರ, ನಂತರ ಅಳಿಸಲಾಗುತ್ತದೆ",
  "settings.general.message_retention_30_desc": "ಥ್ರೆಡ್‌ಗಳನ್ನು ಅತಿ ಹೆಚ್ಚು ಕಾಲ ಓದಬಹುದು",
  "settings.general.message_retention_confirm_title": "ಹಳೆಯ ಸಂದೇಶಗಳನ್ನು ಅಳಿಸಬೇಕೇ?",
  "settings.general.message_retention_confirm_1":
    "ರೂಮ್‌ಗಳು, ಚಾನೆಲ್‌ಗಳು, ಗುಂಪುಗಳು ಮತ್ತು ಸ್ಥಳ ಚಾನೆಲ್‌ನಿಂದ ಆರಂಭಿಸಿದ ಚಾಟ್‌ಗಳಲ್ಲಿನ 1 ದಿನಕ್ಕಿಂತ ಹಳೆಯ ಸಂದೇಶಗಳನ್ನು ಅವುಗಳ ಮೀಡಿಯಾ ಸಹಿತ ಈಗ ಈ ಫೋನ್‌ನಿಂದ ಅಳಿಸಲಾಗುತ್ತದೆ. ಇತರ ನೇರ ಸಂದೇಶಗಳು ತಮ್ಮದೇ ಟೈಮರ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "settings.general.message_retention_confirm_7":
    "ರೂಮ್‌ಗಳು, ಚಾನೆಲ್‌ಗಳು, ಗುಂಪುಗಳು ಮತ್ತು ಸ್ಥಳ ಚಾನೆಲ್‌ನಿಂದ ಆರಂಭಿಸಿದ ಚಾಟ್‌ಗಳಲ್ಲಿನ 7 ದಿನಗಳಿಗಿಂತ ಹಳೆಯ ಸಂದೇಶಗಳನ್ನು ಅವುಗಳ ಮೀಡಿಯಾ ಸಹಿತ ಈಗ ಈ ಫೋನ್‌ನಿಂದ ಅಳಿಸಲಾಗುತ್ತದೆ. ಇತರ ನೇರ ಸಂದೇಶಗಳು ತಮ್ಮದೇ ಟೈಮರ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "settings.general.message_retention_confirm_30":
    "ರೂಮ್‌ಗಳು, ಚಾನೆಲ್‌ಗಳು, ಗುಂಪುಗಳು ಮತ್ತು ಸ್ಥಳ ಚಾನೆಲ್‌ನಿಂದ ಆರಂಭಿಸಿದ ಚಾಟ್‌ಗಳಲ್ಲಿನ 30 ದಿನಗಳಿಗಿಂತ ಹಳೆಯ ಸಂದೇಶಗಳನ್ನು ಅವುಗಳ ಮೀಡಿಯಾ ಸಹಿತ ಈಗ ಈ ಫೋನ್‌ನಿಂದ ಅಳಿಸಲಾಗುತ್ತದೆ. ಇತರ ನೇರ ಸಂದೇಶಗಳು ತಮ್ಮದೇ ಟೈಮರ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "settings.general.reset_desc":
    "ನಿಮ್ಮ ಗುರುತು, ಸಂದೇಶಗಳು, ಸಂಪರ್ಕಗಳು ಮತ್ತು ವಾಲೆಟ್ ಅನ್ನು ಮುಟ್ಟದೆ, ಆದ್ಯತೆಗಳನ್ನು ಡೀಫಾಲ್ಟ್‌ಗೆ ಮರಳಿಸುತ್ತದೆ",
  "settings.general.reset_title": "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮರುಹೊಂದಿಸಬೇಕೇ?",
  "settings.general.reset_body":
    "ಗೋಚರತೆ, ಭಾಷೆ, ಅಧಿಸೂಚನೆಗಳು, ಕಳುಹಿಸುವಿಕೆ ರದ್ದು ಮತ್ತು ಸಂಪರ್ಕ ಸೆಟ್ಟಿಂಗ್‌ಗಳು (ಗೇಟ್‌ವೇ, ಸೇತುವೆ, ರಿಲೇಗಳು) ಸೇರಿದಂತೆ ಆದ್ಯತೆಗಳು ಡೀಫಾಲ್ಟ್‌ಗೆ ಮರಳುತ್ತವೆ. ಆ್ಯಪ್ ಲಾಕ್, ಸಂದೇಶ ಮತ್ತು ಮೀಡಿಯಾ ಇಟ್ಟುಕೊಳ್ಳುವ ಅವಧಿ, ಇಂಟರ್ನೆಟ್ ಸ್ವಿಚ್, Tor ಮತ್ತು ಅದರ ಬ್ರಿಡ್ಜ್‌ಗಳು, ಮತ್ತು ನಿಮ್ಮ ಸ್ಥಿತಿ ಹೊಂದಿಸಿದಂತೆಯೇ ಉಳಿಯುತ್ತವೆ. ನಿಮ್ಮ ಗುರುತು, ಸಂದೇಶಗಳು, ಸಂಪರ್ಕಗಳು ಮತ್ತು ವಾಲೆಟ್ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "settings.general.reset_confirm": "ಮರುಹೊಂದಿಸಿ",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ಫಾರ್ವರ್ಡ್ ಸೀಕ್ರೆಸಿ",
  "settings.security.forward_secrecy_desc":
    "ನೇರ ಸಂದೇಶಗಳಿಗೆ Double Ratchet ಯಾವಾಗಲೂ ಆನ್",
  "settings.security.signed_packets": "ಸಹಿ ಮಾಡಿದ ಪ್ಯಾಕೆಟ್‌ಗಳು",
  "settings.security.signed_packets_desc": "ಪ್ರತಿ ಪ್ಯಾಕೆಟ್‌ಗೆ Ed25519 ಸಹಿ ಇದೆ",
  "settings.security.hide_previews": "ಅಧಿಸೂಚನೆ ಮುನ್ನೋಟಗಳನ್ನು ಮರೆಮಾಡಿ",
  "settings.security.hide_previews_desc":
    "ಅನ್‌ಲಾಕ್ ಮಾಡದೆಯೇ ತೋರಿಸುವ ಲಾಕ್ ಸ್ಕ್ರೀನ್‌ನಿಂದ ಕಳುಹಿಸಿದವರು ಮತ್ತು ಸಂದೇಶವನ್ನು ದೂರ ಇಡುತ್ತದೆ",
  "settings.security.ring_alerts": "ಗಂಟೆ ಎಚ್ಚರಿಕೆಗಳು",
  "settings.security.ring_alerts_desc":
    "ಗಂಟೆ ಎಚ್ಚರಿಕೆಗಳಿಗೆ ಮುಖ್ಯ ಸ್ವಿಚ್. ಆಫ್ ಆಗಿದ್ದರೆ, ನೀವು ಪ್ರತ್ಯೇಕ ಸಂಪರ್ಕಗಳಿಗೆ ಏನೇ ಅನುಮತಿಸಿದ್ದರೂ, ಎಲ್ಲಾ ಗಂಟೆ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಒಮ್ಮೆಗೇ ನಿರಾಕರಿಸುತ್ತದೆ.",
  "settings.security.background_notice": "ಹಿನ್ನೆಲೆ ಅಧಿಸೂಚನೆ",
  "settings.security.background_notice_desc":
    "ಇದನ್ನು ಶಾಂತಗೊಳಿಸಿ ಅಥವಾ ಮರೆಮಾಡಿ. ಸಂದೇಶ ಎಚ್ಚರಿಕೆಗಳು ಆನ್ ಆಗಿಯೇ ಇರುತ್ತವೆ.",
  "settings.security.no_blocked": "ನಿರ್ಬಂಧಿತ ಜನರಿಲ್ಲ",
  "settings.security.no_blocked_desc":
    "ನಿರ್ಬಂಧಿತ ಜನರು ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು ಅಥವಾ “ಮೆಶ್” ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "settings.security.unblock_title": "ಈ ವ್ಯಕ್ತಿಯನ್ನು ಅನಿರ್ಬಂಧಿಸಿ",
  "settings.security.unblock": "ಅನಿರ್ಬಂಧಿಸಿ",
  "settings.security.unblock_peer": "{name} ಅವರನ್ನು ಅನಿರ್ಬಂಧಿಸಿ",
  "settings.security.unblock_body":
    "{name} ಅವರು ಮತ್ತೆ ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು ಮತ್ತು ಸಮೀಪದಲ್ಲಿದ್ದಾಗ “ಮೆಶ್” ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಮತ್ತೆ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "settings.security.app_lock": "Airhop ಲಾಕ್ ಮಾಡಿ",
  "settings.security.app_lock_desc":
    "Airhop ತೆರೆಯಲು ನಿಮ್ಮ ಫೋನ್‌ನ ಸ್ಕ್ರೀನ್ ಲಾಕ್ (Face ID, ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಅಥವಾ ಪಾಸ್‌ಕೋಡ್) ಕೇಳುತ್ತದೆ. ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಎಂದಾದರೂ ತೆಗೆದುಹಾಕಿದರೆ, ನಿಮ್ಮನ್ನು ಹೊರಗೆ ಲಾಕ್ ಮಾಡುವ ಬದಲು ಇದು ತಾನಾಗಿಯೇ ಆಫ್ ಆಗುತ್ತದೆ.",
  "settings.security.app_lock_auth_prompt":
    "ಆ್ಯಪ್ ಲಾಕ್ ಆನ್ ಮಾಡಲು ಇದು ನೀವೇ ಎಂದು ದೃಢೀಕರಿಸಿ",
  "settings.security.app_lock_after": "ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲಾಕ್ ಮಾಡಿ",
  "settings.security.app_lock_after_desc":
    "ಮತ್ತೆ ಕೇಳುವ ಮೊದಲು Airhop ಎಷ್ಟು ಕಾಲ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಇರಬಹುದು.",
  "settings.security.lock_immediately": "ತಕ್ಷಣ",
  "settings.security.lock_after_1m": "1 ನಿಮಿಷದ ನಂತರ",
  "settings.security.lock_after_5m": "5 ನಿಮಿಷಗಳ ನಂತರ",
  "settings.security.lock_after_30m": "30 ನಿಮಿಷಗಳ ನಂತರ",
  "settings.security.app_lock_no_screen_lock": "ಮೊದಲು ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಹೊಂದಿಸಿ",
  "settings.security.app_lock_no_screen_lock_body":
    "ಆ್ಯಪ್ ಲಾಕ್ ನಿಮ್ಮ ಫೋನ್‌ನ ಸ್ವಂತ ಸ್ಕ್ರೀನ್ ಲಾಕ್‌ನಿಂದ Airhop ತೆರೆಯುತ್ತದೆ, ಆದರೆ ಈ ಫೋನ್‌ನಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ. ಫೋನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಪಾಸ್‌ಕೋಡ್, PIN ಅಥವಾ ಪ್ಯಾಟರ್ನ್ ಸೇರಿಸಿ, ನಂತರ ಇದನ್ನು ಆನ್ ಮಾಡಿ.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ಇಂಟರ್ನೆಟ್ ಪರ್ಯಾಯ",
  "settings.network.internet_desc":
    "ಮೆಶ್‌ನ ಜನರು ವ್ಯಾಪ್ತಿಯಿಂದ ಹೊರಗಿದ್ದಾಗ Nostr ರಿಲೇಗಳ ಮೂಲಕ ಮುಂದುವರಿಯುತ್ತದೆ",
  "settings.network.internet_off_title": "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಮಾಡಬೇಕೇ?",
  "settings.network.internet_off_body":
    "Airhop ಬ್ಲೂಟೂತ್‌ನಲ್ಲಿ ಮಾತ್ರ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಯಾವುದೇ Nostr ರಿಲೇಯನ್ನು ಸಂಪರ್ಕಿಸುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ, ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಮತ್ತೆ ಆನ್ ಆಗುವವರೆಗೆ Tor, ಇಂಟರ್ನೆಟ್ ಗೇಟ್‌ವೇ ಮತ್ತು ಮೆಶ್ ಸೇತುವೆ ವಿರಾಮಗೊಳ್ಳುತ್ತವೆ. ಸಮೀಪದ ಬ್ಲೂಟೂತ್ ಚಾಟ್ ಕೆಲಸ ಮಾಡುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "settings.network.turn_off": "ಆಫ್ ಮಾಡಿ",
  "settings.network.discovery": "ಜಿಯೋ-ರಿಲೇ ಪತ್ತೆ",
  "settings.network.discovery_desc":
    "300+ ವಿತರಿತ ರಿಲೇಗಳಿಂದ ಸ್ಥಳ ಕೋಶಕ್ಕೆ ಹತ್ತಿರದ ರಿಲೇಗಳನ್ನು ಸ್ವಯಂ ಆಯ್ಕೆಮಾಡುತ್ತದೆ",
  "settings.network.discovery_needs_relay": "ಮೊದಲು ಕಸ್ಟಮ್ ರಿಲೇ ಸೇರಿಸಿ",
  "settings.network.discovery_needs_relay_body":
    "ಸ್ವಯಂ ಪತ್ತೆಯೇ Airhop ಅನ್ನು ಹತ್ತಿರದ ರಿಲೇಗಳಿಗೆ ನಿರ್ದೇಶಿಸುತ್ತದೆ. ಕೆಳಗೆ ನಿಮ್ಮ ಸ್ವಂತ ರಿಲೇಗಳನ್ನು ಪಿನ್ ಮಾಡಿದ ನಂತರವೇ ಇದನ್ನು ಆಫ್ ಮಾಡುವುದು ಅರ್ಥಪೂರ್ಣ, ಆದ್ದರಿಂದ ಮೊದಲು ಕನಿಷ್ಠ ಒಂದನ್ನು ಸೇರಿಸಿ.",
  "settings.network.custom_only_title": "ನಿಮ್ಮ ಕಸ್ಟಮ್ ರಿಲೇಗಳನ್ನು ಮಾತ್ರ ಬಳಸಬೇಕೇ?",
  "settings.network.custom_only_body":
    "ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳು ಮತ್ತು ಮೆಶ್ ಸೇತುವೆ ಹತ್ತಿರದ ರಿಲೇಗಳನ್ನು ಸ್ವಯಂ ಆಯ್ಕೆಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ, ನೀವು ಸೇರಿಸಿದವನ್ನು ಮಾತ್ರ ಬಳಸುತ್ತವೆ. ಇದರಿಂದ ತಲುಪುವಿಕೆ ಕಡಿಮೆಯಾಗಬಹುದು, ಮತ್ತು ಹತ್ತಿರದ ರಿಲೇಗಳಲ್ಲಿ ಸೇರುವ bitchat ಬಳಕೆದಾರರು ನಿಮಗೆ ಸಿಗದೇ ಇರಬಹುದು.",
  "settings.network.custom": "ಕಸ್ಟಮ್ ರಿಲೇಗಳು",
  "settings.network.custom_desc":
    "ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳು ಮತ್ತು ಮೆಶ್ ಸೇತುವೆಗಾಗಿ ನಿಮ್ಮ ಸ್ವಂತ ರಿಲೇಗಳನ್ನು ಸೇರಿಸಿ",
  "settings.network.dm_relays": "ಸಂದೇಶ ರಿಲೇಗಳು",
  "settings.network.dm_relays_desc":
    "ನೇರ ಸಂದೇಶಗಳು ಮತ್ತು ಖಾಸಗಿ ಚಾನೆಲ್‌ಗಳು ಯಾವಾಗಲೂ ಇವನ್ನೇ ಬಳಸುತ್ತವೆ. ಕಸ್ಟಮ್ ರಿಲೇಗಳು ಇವನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.",
  "settings.network.discovery_back_on": "ಜಿಯೋ-ರಿಲೇ ಪತ್ತೆ ಮತ್ತೆ ಆನ್ ಆಗಿದೆ",
  "settings.network.discovery_back_on_body":
    "ಅದು ನಿಮ್ಮ ಕೊನೆಯ ಕಸ್ಟಮ್ ರಿಲೇ ಆಗಿತ್ತು. ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳಿಗೆ ಪ್ರಕಟಿಸಲು ಎಲ್ಲಾದರೂ ಬೇಕು, ಆದ್ದರಿಂದ Airhop ಮತ್ತೆ ಹತ್ತಿರದ ರಿಲೇಗಳನ್ನು ಸ್ವಯಂ ಆಯ್ಕೆಮಾಡುತ್ತಿದೆ.",
  "settings.network.add_relay": "ರಿಲೇ ಸೇರಿಸಿ",
  "settings.network.remove_relay": "{url} ತೆಗೆದುಹಾಕಿ",
  "settings.network.add_short": "ಸೇರಿಸಿ",
  "settings.network.relay_duplicate": "ಆ ರಿಲೇ ಈಗಾಗಲೇ ನಿಮ್ಮ ಪಟ್ಟಿಯಲ್ಲಿದೆ.",
  "settings.network.relay_invalid":
    "ಮಾನ್ಯವಾದ ರಿಲೇ ಹೋಸ್ಟ್ ನಮೂದಿಸಿ, ಉದಾ. relay.example.com. ರಿಲೇ ಡೀಫಾಲ್ಟ್ ಪೋರ್ಟ್ ಬಳಸದಿದ್ದರೆ ಮಾತ್ರ ಪೋರ್ಟ್ ಬೇಕು. IP ವಿಳಾಸಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಹೆಸರುಗಳಿಗೆ ಅನುಮತಿ ಇಲ್ಲ.",
  "settings.network.lan": "ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್",
  "settings.network.lan_desc":
    "ಒಂದೇ ವೈ-ಫೈನಲ್ಲಿರುವ ಜನರನ್ನು ತಲುಪಿ, iPhone ಮತ್ತು Android ನಡುವೆಯೂ. ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿರುವ ಇತರ ಸಾಧನಗಳು ನೀವು Airhop ಬಳಸುತ್ತಿರುವುದನ್ನು ನೋಡಬಹುದು.",
  "settings.network.lan_searching": "ಈ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ Airhop ಸಾಧನಗಳಿಲ್ಲ",
  "settings.network.lan_active": "ಈ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ",
  "settings.network.lan_unavailable": "ವೈ-ಫೈ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿಲ್ಲ",
  "settings.network.lan_permission": "Airhop ಗೆ ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್ ಪ್ರವೇಶ ಆಫ್ ಆಗಿದೆ",
  "settings.network.lan_unsupported": "ಈ ಸಾಧನದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ",
  "settings.network.lan_foreground":
    "Airhop ಹಿನ್ನೆಲೆಯಲ್ಲಿದ್ದಾಗ ವಿರಾಮಗೊಳ್ಳುತ್ತದೆ. ಬ್ಲೂಟೂತ್ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ಒಂದೇ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನ ಎರಡು ಫೋನ್‌ಗಳ ನಡುವೆ ವೇಗವಾದ ಫೋಟೋ ಮತ್ತು ಫೈಲ್ ವರ್ಗಾವಣೆ. ಹೇಗಿದ್ದರೂ ಬ್ಲೂಟೂತ್ ಎಲ್ಲವನ್ನೂ ಕೊಂಡೊಯ್ಯುತ್ತದೆ.",
  "settings.network.wifi_unstable":
    "ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ. ಇದು ಈ ಫೋನ್‌ನಲ್ಲಿ ವೈ-ಫೈಗೆ ಪದೇ ಪದೇ ಅಡ್ಡಿ ಮಾಡುತ್ತಿತ್ತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಇದನ್ನು ಆಫ್ ಮಾಡಿ ಆನ್ ಮಾಡಿ.",
  "settings.network.wifi_pair": "ಜೋಡಿಸುವಿಕೆ",
  "settings.network.wifi_paired": "ಜೋಡಿಸಿದ ಸಾಧನಗಳು",
  "settings.network.wifi_pair_find": "ಸಾಧನ ಹುಡುಕಿ",
  "settings.network.wifi_pair_find_desc":
    "ತನ್ನನ್ನು ತೋರಿಸುತ್ತಿರುವ ಸಮೀಪದ iPhone ಅನ್ನು ಹುಡುಕಿ. ಎರಡೂ ಫೋನ್‌ಗಳಲ್ಲಿ iOS 26 ಅಥವಾ ನಂತರದ ಆವೃತ್ತಿ ಬೇಕು.",
  "settings.network.wifi_pair_show": "ಈ iPhone ತೋರಿಸಿ",
  "settings.network.wifi_pair_show_desc":
    "ಸಮೀಪದ iPhone ಈ ಫೋನ್ ಅನ್ನು ಹುಡುಕಲು ಬಿಡಿ. ಒಂದೇ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮಲ್ಲಿ ಒಬ್ಬರು ಹುಡುಕುತ್ತಾರೆ, ಇನ್ನೊಬ್ಬರು ತೋರಿಸುತ್ತಾರೆ.",
  "settings.network.wifi_pair_find_action": "ಸಮೀಪದ iPhone ಆಯ್ಕೆಮಾಡಿ",
  "settings.network.wifi_pair_show_action": "ಈ iPhone ಅನ್ನು ಹುಡುಕುವಂತೆ ಮಾಡಿ",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ಈಗ ಲಭ್ಯವಿಲ್ಲ",
  "settings.network.wifi_pair_forget": "ಸೆಟ್ಟಿಂಗ್‌ಗಳ ಆ್ಯಪ್‌ನಲ್ಲಿ ಜೋಡಿಸುವಿಕೆಯನ್ನು ತೆಗೆದುಹಾಕಿ",
  "settings.network.bitchat": "bitchat ಹೊಂದಾಣಿಕೆ",
  "settings.network.bitchat_desc":
    "bitchat ನಂತೆಯೇ ಅದೇ BLE ಮೆಶ್, ಸಂಪೂರ್ಣವಾಗಿ ಪರಸ್ಪರ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಇದು ಯಾವಾಗಲೂ ಆನ್ ಆಗಿರುತ್ತದೆ ಮತ್ತು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "ಹಿನ್ನೆಲೆಯಲ್ಲಿ ರನ್ ಮಾಡಿ",
  "settings.conn.background_desc": "Airhop ಮುಚ್ಚಿದಾಗಲೂ ಮೆಶ್ ಚಾಲನೆಯಲ್ಲಿರಲಿ",
  "settings.conn.background_on_title": "ಮೆಶ್ ಚಾಲನೆಯಲ್ಲಿರಬೇಕೇ?",
  "settings.conn.background_on_body":
    "Airhop ಮುಚ್ಚಿದಾಗಲೂ ರವಾನಿಸುತ್ತಾ ಮತ್ತು ಸ್ವೀಕರಿಸುತ್ತಾ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀವು ದೂರವಿದ್ದಾಗಲೂ ಸಂದೇಶಗಳು ಬರುತ್ತವೆ. ಹಾಗೆ ಮಾಡುವಾಗ Android ನಿರಂತರ ಅಧಿಸೂಚನೆಯನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "settings.conn.background_off_title": "Airhop ಮುಚ್ಚಿದಾಗ ಮೆಶ್ ನಿಲ್ಲಿಸಬೇಕೇ?",
  "settings.conn.background_off_body":
    "Airhop ತೆರೆದಿರುವಾಗ ಮಾತ್ರ ಸಂದೇಶಗಳು ಬರುತ್ತವೆ, ಮತ್ತು ಈ ಫೋನ್ ಸಮೀಪದ ಜನರಿಗಾಗಿ ರವಾನಿಸುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ. ನಿರಂತರ ಅಧಿಸೂಚನೆ ಕಣ್ಮರೆಯಾಗುತ್ತದೆ.",
  "settings.conn.autostart": "ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆರಂಭಿಸಿ",
  "settings.conn.autostart_desc": "ಫೋನ್ ಮರುಪ್ರಾರಂಭವಾದ ನಂತರ ಮೆಶ್ ಮರುಪ್ರಾರಂಭಿಸಿ",
  "settings.conn.autostart_on_title": "ಮರುಪ್ರಾರಂಭದ ನಂತರ Airhop ಆರಂಭಿಸಬೇಕೇ?",
  "settings.conn.autostart_on_body":
    "ಮುಂದಿನ ಬಾರಿ ನಿಮ್ಮ ಫೋನ್ ಮರುಪ್ರಾರಂಭವಾದಾಗ Airhop ತಾನಾಗಿಯೇ ಆರಂಭವಾಗಿ ಮೆಶ್‌ಗೆ ಮತ್ತೆ ಸೇರುತ್ತದೆ, ಅದು ಆಗುವವರೆಗೆ ಯಾವುದೇ ಅಧಿಸೂಚನೆ ಇರುವುದಿಲ್ಲ. ಕೆಲವು ಫೋನ್ ತಯಾರಕರು ತಮ್ಮದೇ ಬ್ಯಾಟರಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿಯೂ ನೀವು ಅನುಮತಿಸದ ಹೊರತು ಇದನ್ನು ನಿರ್ಬಂಧಿಸುತ್ತಾರೆ.",
  "settings.conn.autostart_off_title": "ಮರುಪ್ರಾರಂಭದ ನಂತರ ಆರಂಭಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಬೇಕೇ?",
  "settings.conn.autostart_off_body":
    "ನಿಮ್ಮ ಫೋನ್ ಮರುಪ್ರಾರಂಭವಾದ ನಂತರ, ನೀವೇ ತೆರೆಯುವವರೆಗೆ Airhop ಮುಚ್ಚಿಯೇ ಇರುತ್ತದೆ.",
  "settings.conn.live_voice": "ನೇರ ಧ್ವನಿ",
  "settings.conn.live_voice_desc": "ವಾಕಿ-ಟಾಕಿಯಂತೆ ಸಮೀಪದ ಜನರೊಂದಿಗೆ ಮಾತನಾಡಿ",
  "settings.conn.live_voice_on_title": "ನೇರ ಧ್ವನಿ ಆನ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.live_voice_on_body":
    "ಮೈಕ್ ಒತ್ತಿ ಹಿಡಿದಾಗ, ನೀವು ಮಾತನಾಡುತ್ತಿದ್ದಂತೆ ನಿಮ್ಮ ಧ್ವನಿ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಎಲ್ಲರಿಗೂ ಹೋಗುತ್ತದೆ, ಮತ್ತು ಅವರ ಧ್ವನಿ ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಕೇಳಿಸುತ್ತದೆ. ನೀವು ಬಿಟ್ಟಾಗ, ಅದೇ ಆಡಿಯೊ ಧ್ವನಿ ಸಂದೇಶವಾಗಿಯೂ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
  "settings.conn.live_voice_off_title": "ನೇರ ಧ್ವನಿ ಆಫ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.live_voice_off_body":
    "ನೀವು ಇನ್ನು ನೇರವಾಗಿ ಮಾತನಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ, ಮತ್ತು ಇತರರ ನೇರ ಧ್ವನಿ ಕೇಳಿಸುವುದಿಲ್ಲ. ಅದು ಧ್ವನಿ ಸಂದೇಶವಾಗಿ ಬರುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "settings.conn.live_video": "ನೇರ ವೀಡಿಯೊ",
  "settings.conn.live_video_desc":
    "ನಿಮ್ಮ ಕ್ಯಾಮರಾವನ್ನು ಸಮೀಪದ ಜನರಿಗೆ ಸ್ಟ್ರೀಮ್ ಮಾಡಿ, ಮತ್ತು ಅವರದನ್ನು ನೋಡಿ",
  "settings.conn.live_video_on_title": "ನೇರ ವೀಡಿಯೊ ಆನ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.live_video_on_body":
    "ನೀವು ಕ್ಯಾಮರಾದಿಂದ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಜನರಿಗೆ ನೇರ ಪ್ರಸಾರ ಮಾಡಬಹುದು, ಮತ್ತು ಅವರ ಸ್ಟ್ರೀಮ್‌ಗಳು ನಿಮ್ಮ ಚಾಟ್‌ಗಳಲ್ಲಿ ಕಾಣುತ್ತವೆ ಹಾಗೂ ಈ ಫೋನ್‌ನಲ್ಲಿ ರೆಕಾರ್ಡ್ ಆಗುತ್ತವೆ.",
  "settings.conn.live_video_off_title": "ನೇರ ವೀಡಿಯೊ ಆಫ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.live_video_off_body":
    "ನೀವು ಇನ್ನು ನೇರ ಪ್ರಸಾರ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ, ಮತ್ತು ಇತರರ ಸ್ಟ್ರೀಮ್‌ಗಳನ್ನು ತೋರಿಸುವುದಿಲ್ಲ ಅಥವಾ ರೆಕಾರ್ಡ್ ಮಾಡುವುದಿಲ್ಲ. ಚಿಕ್ಕದೊಂದು ಸಾಮಾನ್ಯ ವೀಡಿಯೊ ಆಗಿ ಬರುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor ರೂಟಿಂಗ್",
  "settings.conn.tor_desc": "ಹೆಚ್ಚಿನ ಗೌಪ್ಯತೆಗಾಗಿ Nostr ಟ್ರಾಫಿಕ್ ಅನ್ನು Tor ಮೂಲಕ ಕಳುಹಿಸಿ",
  "settings.conn.tor_on_title": "Nostr ಟ್ರಾಫಿಕ್ ಅನ್ನು Tor ಮೂಲಕ ಕಳುಹಿಸಬೇಕೇ?",
  "settings.conn.tor_on_body":
    "Nostr ರಿಲೇಗಳಿಗೆ ನಿಮ್ಮ IP ವಿಳಾಸ ಕಾಣುವುದಿಲ್ಲ. ಸಂಪರ್ಕಿಸಲು ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿಯುತ್ತದೆ ಮತ್ತು ಸಂದೇಶಗಳು ನಿಧಾನವಾಗಿ ಬರುತ್ತವೆ. ಬ್ಲೂಟೂತ್ ಮೇಲೆ ಪರಿಣಾಮವಿಲ್ಲ.",
  "settings.conn.tor_off_title": "Tor ರೂಟಿಂಗ್ ಆಫ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.tor_off_body":
    "Nostr ಟ್ರಾಫಿಕ್ ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕದ ಮೂಲಕ ಮರಳಿ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ರಿಲೇಗಳಿಗೆ ಮತ್ತೆ ನಿಮ್ಮ IP ವಿಳಾಸ ಕಾಣುತ್ತದೆ. ಹೇಗಿದ್ದರೂ ಬ್ಲೂಟೂತ್ ಮೇಲೆ ಪರಿಣಾಮವಿಲ್ಲ.",
  "settings.conn.tor_unavailable": "ಈ ಬಿಲ್ಡ್‌ನಲ್ಲಿ Tor ರೂಟಿಂಗ್ ಲಭ್ಯವಿಲ್ಲ.",
  "settings.conn.tor_timeout":
    "Tor ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಇದು ಆನ್ ಆಗಿಯೇ ಇದ್ದು ಪ್ರಯತ್ನಿಸುತ್ತಲೇ ಇರುತ್ತದೆ; ಇದು ರೂಟಿಂಗ್ ಮಾಡುತ್ತಿರುವಾಗ, ಅಥವಾ ಈ ನೆಟ್‌ವರ್ಕ್ ಇದನ್ನು ನಿರ್ಬಂಧಿಸುತ್ತಿದ್ದರೆ, “ಮೆಶ್” ಟ್ಯಾಬ್ ತಿಳಿಸುತ್ತದೆ.",
  "settings.conn.tor_failed":
    "Tor ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "settings.conn.tor_bad_bridges":
    "Tor ಗೆ ಈ ಬ್ರಿಡ್ಜ್ ಸಾಲುಗಳನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಅವುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಅಥವಾ ಬೇರೆ ಸಂಪರ್ಕ ವಿಧಾನ ಆಯ್ಕೆಮಾಡಿ.",
  "settings.conn.tor_port_busy":
    "Tor ಗೆ ಬೇಕಾದ ಪೋರ್ಟ್ ಅನ್ನು ಇನ್ನೊಂದು ಆ್ಯಪ್ ಬಳಸುತ್ತಿದೆ, ಹೆಚ್ಚಾಗಿ Tor ಚಲಾಯಿಸುತ್ತಿರುವ ಇನ್ನೊಂದು ಆ್ಯಪ್. ಅದನ್ನು ಮುಚ್ಚಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "settings.tor.status": "Tor ಸ್ಥಿತಿ",
  "settings.tor.connection": "ಸಂಪರ್ಕ ವಿಧಾನ",
  "settings.tor.mode_off": "ನೇರ",
  "settings.tor.mode_off_desc":
    "ನೇರವಾಗಿ Tor ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ. ಅತಿ ವೇಗ, ಆದರೆ ಈ ನೆಟ್‌ವರ್ಕ್ ಗಮನಿಸುವ ಯಾರಿಗಾದರೂ ನೀವು Tor ಬಳಸುತ್ತಿರುವುದು ಕಾಣುತ್ತದೆ.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "ನೀವು Tor ಬಳಸುತ್ತಿರುವುದನ್ನು ಮರೆಮಾಡುತ್ತದೆ, ಮತ್ತು ಬ್ರಿಡ್ಜ್‌ಗಳನ್ನು ನಿರ್ಬಂಧಿಸಿದಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಸಂಪರ್ಕಿಸಲು ಅತಿ ನಿಧಾನ.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "ನೀವು Tor ಬಳಸುತ್ತಿರುವುದನ್ನು ಮರೆಮಾಡುತ್ತದೆ. Snowflake ಗಿಂತ ವೇಗ, ಆದರೆ ಈ ಬ್ರಿಡ್ಜ್‌ಗಳು ಸಾರ್ವಜನಿಕವಾಗಿವೆ ಮತ್ತು ಕೆಲವು ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಅವನ್ನು ನಿರ್ಬಂಧಿಸುತ್ತವೆ.",
  "settings.tor.mode_custom": "ಕಸ್ಟಮ್ ಬ್ರಿಡ್ಜ್‌ಗಳು",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org ನಿಂದ obfs4 ಅಥವಾ WebTunnel ಬ್ರಿಡ್ಜ್ ಸಾಲುಗಳನ್ನು ಬಳಸಿ. ಇತರವು ವಿಫಲವಾದಾಗ ಇದನ್ನು ಪ್ರಯತ್ನಿಸಿ.",
  "settings.tor.custom_placeholder": "ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು ಬ್ರಿಡ್ಜ್ ಸಾಲು ಅಂಟಿಸಿ",
  "settings.tor.custom_apply_hint": "ಸಂಪರ್ಕಿಸಲು ಬಾಕ್ಸ್‌ನ ಹೊರಗೆ ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "settings.tor.custom_empty": "ಮೊದಲು ಕನಿಷ್ಠ ಒಂದು ಬ್ರಿಡ್ಜ್ ಸಾಲು ಸೇರಿಸಿ.",
  "settings.tor.recovered":
    "ಕಳೆದ ಬಾರಿ Tor ಆರಂಭವಾಗುವುದು ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇಂಟರ್ನೆಟ್ ಟ್ರಾಫಿಕ್ ವಿರಾಮಗೊಂಡಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ Tor ಇಲ್ಲದೆ ಆನ್‌ಲೈನ್ ಹೋಗಲು Tor ಆಫ್ ಮಾಡಿ.",
  "settings.tor.retry": "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  "settings.conn.mint_clearnet": "ಸಾಮಾನ್ಯ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಟಂಕಸಾಲೆ ಟ್ರಾಫಿಕ್ ಅನುಮತಿಸಿ",
  "settings.conn.mint_clearnet_desc":
    "iOS ನಲ್ಲಿ Tor ಕೇವಲ Nostr ಅನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ. ಟಂಕಸಾಲೆ ವಿನಂತಿಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲು ಆಫ್ ಆಗಿಯೇ ಬಿಡಿ; ಹೇಗಿದ್ದರೂ ಮೆಶ್ ಮೂಲಕ ecash ಕೆಲಸ ಮಾಡುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "settings.conn.gateway": "ಇಂಟರ್ನೆಟ್ ಗೇಟ್‌ವೇ",
  "settings.conn.gateway_desc":
    "ಸಮೀಪದ ಆಫ್‌ಲೈನ್ ಫೋನ್ ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳನ್ನು ತಲುಪಲು ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಅದಕ್ಕೆ ನೀಡಿ",
  "settings.conn.gateway_on_title": "ಇಂಟರ್ನೆಟ್ ಗೇಟ್‌ವೇ ಆನ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.gateway_on_body":
    "ತಮ್ಮದೇ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲದ ಸಮೀಪದ ಫೋನ್‌ಗಳು ನಿಮ್ಮದರ ಮೂಲಕ ಸ್ಥಳ ಚಾನೆಲ್ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸುತ್ತವೆ ಮತ್ತು ಸ್ವೀಕರಿಸುತ್ತವೆ. ಇದು ನಿಮ್ಮ ಮೊಬೈಲ್ ಡೇಟಾ ಮತ್ತು ಬ್ಯಾಟರಿ ಬಳಸುತ್ತದೆ. ಆ ಸಂದೇಶಗಳು ಅವುಗಳ ಲೇಖಕರು ಸಹಿ ಮಾಡಿದ ಸಾರ್ವಜನಿಕ ಪೋಸ್ಟ್‌ಗಳು, ಆದ್ದರಿಂದ ಹಾದುಹೋಗುವುದನ್ನು ನೀವು ಓದಬಹುದು ಆದರೆ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "settings.conn.gateway_off_title": "ಇಂಟರ್ನೆಟ್ ಗೇಟ್‌ವೇ ಆಫ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.gateway_off_body":
    "ಸಮೀಪದ ಆಫ್‌ಲೈನ್ ಫೋನ್‌ಗಳು ನಿಮ್ಮದರ ಮೂಲಕ ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳನ್ನು ತಲುಪುವುದು ನಿಲ್ಲುತ್ತದೆ. ನಿಮ್ಮ ಸ್ವಂತ ಸಂದೇಶಗಳ ಮೇಲೆ ಪರಿಣಾಮವಿಲ್ಲ.",
  "settings.conn.bridge": "ಮೆಶ್ ಸೇತುವೆ",
  "settings.conn.bridge_desc":
    "ಈ ಪ್ರದೇಶದ ಸಾರ್ವಜನಿಕ #bluetooth ಚಾಟ್ ಅನ್ನು ವ್ಯಾಪ್ತಿಯಿಂದ ಹೊರಗಿರುವ ಇನ್ನೊಂದು ಬ್ಲೂಟೂತ್ ಗುಂಪಿನೊಂದಿಗೆ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಜೋಡಿಸಿ",
  "settings.conn.bridge_on_title": "ಮೆಶ್ ಸೇತುವೆ ಆನ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.bridge_on_body":
    "ನಿಮ್ಮ ಸಾರ್ವಜನಿಕ #bluetooth ಸಂದೇಶಗಳನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ನಿಮ್ಮ ನೆರೆಹೊರೆಗೆ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಾಚೆಗಿನ ಜನರು ಅವನ್ನು ಓದಬಹುದು. ನಿಮ್ಮ ಫೋನ್ ಸಮೀಪದ ಫೋನ್‌ಗಳ ಸೇತುವೆ ಮೂಲಕ ಜೋಡಿಸಿದ ಸಂದೇಶಗಳನ್ನೂ ನಿಮ್ಮ ಡೇಟಾ ಮೂಲಕ ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಖಾಸಗಿ ಸಂದೇಶಗಳನ್ನು ಎಂದಿಗೂ ಸೇತುವೆ ಮೂಲಕ ಕಳುಹಿಸುವುದಿಲ್ಲ, ಮತ್ತು “ಸಮೀಪಕ್ಕೆ ಮಾತ್ರ” ಯಾವುದೇ ಒಂದು ಸಂದೇಶವನ್ನು ಸ್ಥಳೀಯವಾಗಿಯೇ ಇಡುತ್ತದೆ.",
  "settings.conn.bridge_off_title": "ಮೆಶ್ ಸೇತುವೆ ಆಫ್ ಮಾಡಬೇಕೇ?",
  "settings.conn.bridge_off_body":
    "ನಿಮ್ಮ ಸಾರ್ವಜನಿಕ #bluetooth ಸಂದೇಶಗಳು ಮತ್ತೆ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲೇ ಉಳಿಯುತ್ತವೆ, ಮತ್ತು ನಿಮ್ಮ ಫೋನ್ ಇತರರಿಗಾಗಿ ಸೇತುವೆ ಸಂದೇಶಗಳನ್ನು ಕೊಂಡೊಯ್ಯುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.",
  "settings.conn.bridge_needs_location": "ಮೆಶ್ ಸೇತುವೆಗೆ ಸ್ಥಳ ಬೇಕು",
  "settings.conn.bridge_needs_location_desc":
    "ಇದು ಸ್ಥಳದ ಮಾಹಿತಿಯಿಂದ ನಿಮ್ಮ ನೆರೆಹೊರೆಯನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತದೆ. ಸೇತುವೆ ಆರಂಭಿಸಲು ಸ್ಥಳದ ಅನುಮತಿ ನೀಡಿ.",
  "settings.conn.grant_location": "ಸ್ಥಳದ ಅನುಮತಿ ನೀಡಿ",
  "settings.conn.grant_short": "ಅನುಮತಿಸಿ",
  "settings.conn.internet_off": "ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದೆ",
  "settings.conn.internet_off_desc":
    "Tor, ಸೇತುವೆ ಮತ್ತು ಗೇಟ್‌ವೇ ಎಲ್ಲವೂ ಇಂಟರ್ನೆಟ್ ಬಳಸುತ್ತವೆ. ಅವನ್ನು ಬಳಸಲು “ನೆಟ್‌ವರ್ಕ್” ಅಡಿಯಲ್ಲಿ “ಇಂಟರ್ನೆಟ್ ಪರ್ಯಾಯ” ಆನ್ ಮಾಡಿ.",
  "settings.conn.turn_on": "ಆನ್ ಮಾಡಿ",
  "settings.conn.turn_off": "ಆಫ್ ಮಾಡಿ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "ಮೆಶ್ ಟ್ರಾಫಿಕ್",
  "settings.storage.storage_usage": "ಸಂಗ್ರಹಣೆ ಬಳಕೆ",
  "settings.storage.storage_usage_desc":
    "ಸಂದೇಶಗಳು, ecash ಮತ್ತು ಕ್ಯಾಷ್ ಮಾಡಿದ ಲಗತ್ತುಗಳು",
  "settings.storage.session_usage":
    "ಈ ಸೆಷನ್ · {sent} ಕಳುಹಿಸಲಾಗಿದೆ, {received} ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
  "settings.storage.cache": "ಕ್ಯಾಷ್",
  "settings.storage.cache_desc": "{size} ಲಗತ್ತುಗಳು",
  "settings.storage.clear_cache": "ಲಗತ್ತು ಕ್ಯಾಷ್ ತೆರವುಗೊಳಿಸಿ",
  "settings.storage.clear": "ತೆರವುಗೊಳಿಸಿ",
  "settings.storage.clear_title": "ಕ್ಯಾಷ್ ಮಾಡಿದ ಮೀಡಿಯಾ ತೆರವುಗೊಳಿಸಬೇಕೇ?",
  "settings.storage.clear_body":
    "ಕಳುಹಿಸಿದ ಮತ್ತು ಸ್ವೀಕರಿಸಿದ ಎರಡೂ ಫೋಟೋಗಳು, ವೀಡಿಯೊಗಳು, ಧ್ವನಿ ಸಂದೇಶಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ಈ ಸಾಧನದಿಂದ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ. ಅವನ್ನು ಮತ್ತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ: ಅವುಗಳ ಬಬಲ್‌ಗಳು ಹಾಗೆಂದು ತಿಳಿಸುತ್ತವೆ, ಮತ್ತು ನೀವು ಕಳುಹಿಸಿದವರಿಗೆ ಮತ್ತೆ ಕಳುಹಿಸಲು ಕೇಳಬಹುದು. ಸಂದೇಶಗಳು ಮತ್ತು ವಾಲೆಟ್ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "settings.storage.cleared": "ಕ್ಯಾಷ್ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ",
  "settings.storage.freed": "{size} ಮುಕ್ತಗೊಳಿಸಲಾಗಿದೆ.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ಬ್ಲೂಟೂತ್",
  "settings.permissions.bluetooth_desc":
    "ಸಮೀಪದ ಸಾಧನಗಳನ್ನು ಹುಡುಕುತ್ತದೆ ಮತ್ತು ಅವುಗಳ ನಡುವೆ ಸಂದೇಶಗಳನ್ನು ರವಾನಿಸುತ್ತದೆ. ಇದಿಲ್ಲದೆ ಮೆಶ್ ಕೆಲಸ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "settings.permissions.location": "ಸ್ಥಳ",
  "settings.permissions.location_desc":
    "ಸಮೀಪದ ಪ್ರದೇಶ ಚಾನೆಲ್‌ಗಳನ್ನು ತೆರೆಯುತ್ತದೆ. ಇದಿಲ್ಲದೆ ಆ ಚಾನೆಲ್‌ಗಳು ಮುಚ್ಚಿಯೇ ಇರುತ್ತವೆ ಮತ್ತು ಬ್ಲೂಟೂತ್ ಮೆಶ್ ಎಂದಿನಂತೆ ಮುಂದುವರಿಯುತ್ತದೆ.",
  "settings.permissions.notifications": "ಅಧಿಸೂಚನೆಗಳು",
  "settings.permissions.notifications_desc":
    "Airhop ಪರದೆಯ ಮೇಲೆ ಇಲ್ಲದಿದ್ದಾಗ ಹೊಸ ಸಂದೇಶಗಳ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸ್ವೀಕರಿಸಿ. ಇದಿಲ್ಲದೆ, ನೀವು Airhop ತೆರೆದಾಗ ಮಾತ್ರ ಅವು ಕಾಣುತ್ತವೆ.",
  "settings.permissions.camera": "ಕ್ಯಾಮರಾ",
  "settings.permissions.camera_desc":
    "QR ಕೋಡ್‌ಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಮತ್ತು ಕಳುಹಿಸಲು ಫೋಟೋ ಅಥವಾ ವೀಡಿಯೊ ತೆಗೆಯಿರಿ. ಇದಿಲ್ಲದೆಯೂ ನಿಮ್ಮ ಲೈಬ್ರರಿಯಿಂದ ಮೀಡಿಯಾ ಹಂಚಿಕೊಳ್ಳಬಹುದು.",
  "settings.permissions.photos": "ಫೋಟೋಗಳು",
  "settings.permissions.photos_desc":
    "ನಿಮ್ಮ ಲೈಬ್ರರಿಯಿಂದ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ ಮತ್ತು ಸ್ವೀಕರಿಸಿದ ಮೀಡಿಯಾ ಉಳಿಸಿ. ಇದಿಲ್ಲದೆಯೂ ಕ್ಯಾಮರಾದಿಂದ ಹೊಸ ಫೋಟೋ ತೆಗೆದು ಕಳುಹಿಸಬಹುದು.",
  "settings.permissions.microphone": "ಮೈಕ್ರೊಫೋನ್",
  "settings.permissions.microphone_desc":
    "ಧ್ವನಿ ಸಂದೇಶಗಳನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಿ ಕಳುಹಿಸಿ ಅಥವಾ ನೇರ ಧ್ವನಿ ಬಳಸಿ. ಇದಿಲ್ಲದೆ ಧ್ವನಿ ಸಂದೇಶಗಳು ಮತ್ತು ನೇರ ಧ್ವನಿ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "settings.permissions.allow": "ಈ ಅನುಮತಿ ನೀಡಿ",
  "settings.permissions.open_settings":
    "ಈ ಅನುಮತಿ ಬದಲಾಯಿಸಲು ಸಿಸ್ಟಂ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ",
  "settings.permissions.system": "ಸಿಸ್ಟಂ",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ಬ್ಲೂಟೂತ್ ಲಿಂಕ್‌ಗಳು",
  "settings.diag.ble_links_desc": "ಈ ಫೋನ್ ನೇರವಾಗಿ ಸಂಪರ್ಕಗೊಂಡಿರುವ ಸಾಧನಗಳು",
  "settings.diag.lan": "ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್",
  "settings.diag.lan_desc": "ಒಂದೇ ವೈ-ಫೈ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿರುವ ಫೋನ್‌ಗಳು",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ರೂಟರ್ ಇಲ್ಲದೆ ಫೋನ್‌ನಿಂದ ಫೋನ್‌ಗೆ",
  "settings.diag.wifi_active": "ಚಾಲನೆಯಲ್ಲಿದೆ",
  "settings.diag.wifi_unsupported": "ಈ ಸಾಧನದಲ್ಲಿ ಬೆಂಬಲವಿಲ್ಲ",
  "settings.diag.wifi_permission": "ಅನುಮತಿಯಿಂದ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ",
  "settings.diag.wifi_unavailable": "ಈಗ ಲಭ್ಯವಿಲ್ಲ",
  "settings.diag.wifi_unpaired": "ಯಾವುದನ್ನೂ ಜೋಡಿಸಿಲ್ಲ",
  "settings.diag.wifi_unknown": "ರೇಡಿಯೊಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ",
  "settings.diag.relays": "Nostr ರಿಲೇಗಳು",
  "settings.diag.relays_desc":
    "ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳಿಗೆ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ತಲುಪಲು ಬಳಸಲಾಗುತ್ತದೆ",
  "settings.diag.connected": "ಸಂಪರ್ಕಗೊಂಡಿದೆ",
  "settings.diag.disconnected": "ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ",
  "settings.diag.peer_direct": "ನೇರ ಲಿಂಕ್",
  "settings.diag.peer_relayed": "ಇನ್ನೊಂದು ಸಾಧನದ ಮೂಲಕ ಕೇಳಿಸಿದೆ",
  "settings.diag.peer_relay_direct": "ರವಾನೆ ಸಾಧನ · ನೇರ ಲಿಂಕ್",
  "settings.diag.peer_relay_relayed": "ರವಾನೆ ಸಾಧನ · ಇನ್ನೊಂದು ಸಾಧನದ ಮೂಲಕ ಕೇಳಿಸಿದೆ",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "ಸಿಗ್ನಲ್ ಮಾಪನವಿಲ್ಲ",
  "settings.diag.no_peers": "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ",
  "settings.diag.gcs_size": "ಫಿಲ್ಟರ್ ಗಾತ್ರ",
  "settings.diag.gcs_size_desc": "ಪ್ರಸಾರ ಮಾಡಲಾದ ಅತಿ ದೊಡ್ಡ ಸಿಂಕ್ ಫಿಲ್ಟರ್",
  "settings.diag.fpr": "ತಪ್ಪು ಧನಾತ್ಮಕ ದರ",
  "settings.diag.fpr_desc":
    "ನಮ್ಮಲ್ಲಿಲ್ಲದ ಪ್ಯಾಕೆಟ್ ಇದೆ ಎಂದು ಫಿಲ್ಟರ್ ಎಷ್ಟು ಬಾರಿ ತಪ್ಪಾಗಿ ಹೇಳುತ್ತದೆ",
  "settings.diag.footnote":
    "ಇಲ್ಲಿ ಯಾವುದನ್ನೂ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. Airhop, bitchat ಜೊತೆ ಹೊಂದಾಣಿಕೆಯಲ್ಲಿರಲು ಈ ಮೌಲ್ಯಗಳನ್ನು ಸ್ಥಿರಗೊಳಿಸಲಾಗಿದೆ.",
  "settings.diag.share": "ತಾಂತ್ರಿಕ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.diag.share_desc":
    "ದೋಷ ವರದಿಗಾಗಿ ಸಂಪರ್ಕ ವಿಧಾನ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳ ವಿವರಗಳು. ಸಂದೇಶಗಳು, ಹೆಸರುಗಳು ಮತ್ತು ಕೀಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ.",
  "settings.diag.share_fallback":
    "ಹಂಚಿಕೆ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬದಲಿಗೆ ವರದಿಯನ್ನು ನಕಲಿಸಲಾಗಿದೆ.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ಗೋಚರತೆ ಹೊಂದಿಸಿ: {value}",
  "settings.theme.light": "ತಿಳಿ",
  "settings.theme.light_desc": "ಯಾವಾಗಲೂ ತಿಳಿ ಬಣ್ಣಗಳನ್ನು ಬಳಸಿ",
  "settings.theme.dark": "ಗಾಢ",
  "settings.theme.dark_desc": "ಯಾವಾಗಲೂ ಗಾಢ ಬಣ್ಣಗಳನ್ನು ಬಳಸಿ",
  "settings.language.en": "ಇಂಗ್ಲಿಷ್",
  "settings.language.am": "ಅಂಹರಿಕ್",
  "settings.language.ar": "ಅರೇಬಿಕ್",
  "settings.language.as": "ಅಸ್ಸಾಮೀಸ್",
  "settings.language.bn": "ಬಾಂಗ್ಲಾ",
  "settings.language.my": "ಬರ್ಮೀಸ್",
  "settings.language.zh_hans": "ಚೈನೀಸ್ (ಸರಳೀಕೃತ)",
  "settings.language.zh_hant": "ಚೈನೀಸ್ (ಸಾಂಪ್ರದಾಯಿಕ)",
  "settings.language.nl": "ಡಚ್",
  "settings.language.fil": "ಫಿಲಿಪಿನೊ",
  "settings.language.fr": "ಫ್ರೆಂಚ್",
  "settings.language.ka": "ಜಾರ್ಜಿಯನ್",
  "settings.language.de": "ಜರ್ಮನ್",
  "settings.language.el": "ಗ್ರೀಕ್",
  "settings.language.gu": "ಗುಜರಾತಿ",
  "settings.language.ht": "ಹೈಟಿಯನ್ ಕ್ರಿಯೋಲ್",
  "settings.language.ha": "ಹೌಸಾ",
  "settings.language.hi": "ಹಿಂದಿ",
  "settings.language.id": "ಇಂಡೋನೇಶಿಯನ್",
  "settings.language.it": "ಇಟಾಲಿಯನ್",
  "settings.language.ja": "ಜಾಪನೀಸ್",
  "settings.language.kn": "ಕನ್ನಡ",
  "settings.language.km": "ಖಮೇರ್",
  "settings.language.ko": "ಕೊರಿಯನ್",
  "settings.language.ku": "ಕುರ್ದಿಷ್ (ಕುರ್ಮಾಂಜಿ)",
  "settings.language.ckb": "ಕುರ್ದಿಷ್ (ಸೊರಾನಿ)",
  "settings.language.lo": "ಲಾವೋ",
  "settings.language.mg": "ಮಲಗಾಸಿ",
  "settings.language.ms": "ಮಲಯ್",
  "settings.language.ml": "ಮಲಯಾಳಂ",
  "settings.language.mr": "ಮರಾಠಿ",
  "settings.language.ne": "ನೇಪಾಳಿ",
  "settings.language.or": "ಒಡಿಯ",
  "settings.language.om": "ಒರೊಮೊ",
  "settings.language.ps": "ಪಾಷ್ಟೋ",
  "settings.language.fa": "ಪರ್ಶಿಯನ್",
  "settings.language.pl": "ಪೊಲಿಶ್",
  "settings.language.pt_br": "ಪೋರ್ಚುಗೀಸ್ (ಬ್ರೆಜಿಲ್)",
  "settings.language.pt_pt": "ಪೋರ್ಚುಗೀಸ್ (ಪೋರ್ಚುಗಲ್)",
  "settings.language.pa": "ಪಂಜಾಬಿ",
  "settings.language.ru": "ರಷ್ಯನ್",
  "settings.language.si": "ಸಿಂಹಳ",
  "settings.language.so": "ಸೊಮಾಲಿ",
  "settings.language.es": "ಸ್ಪ್ಯಾನಿಷ್",
  "settings.language.sw": "ಸ್ವಹಿಲಿ",
  "settings.language.sv": "ಸ್ವೀಡಿಷ್",
  "settings.language.ta": "ತಮಿಳು",
  "settings.language.te": "ತೆಲುಗು",
  "settings.language.th": "ಥಾಯ್",
  "settings.language.ti": "ಟಿಗ್ರಿನ್ಯಾ",
  "settings.language.tr": "ಟರ್ಕಿಶ್",
  "settings.language.uk": "ಉಕ್ರೇನಿಯನ್",
  "settings.language.ur": "ಉರ್ದು",
  "settings.language.vi": "ವಿಯೆಟ್ನಾಮೀಸ್",
  "settings.language.pseudo": "ಪರೀಕ್ಷಾ ಭಾಷೆ",
  "settings.language.soon": "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ",
  "settings.language.soon_a11y": "{value}, ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ",
  "settings.language.set_a11y": "ಭಾಷೆ ಹೊಂದಿಸಿ: {value}",
  "settings.language.pending": "ಮುಂದಿನ ಬಾರಿ ತೆರೆದಾಗ",
  "settings.language.pending_a11y":
    "{value}, ಮುಂದಿನ ಬಾರಿ ನೀವು Airhop ತೆರೆದಾಗ ಅನ್ವಯವಾಗುತ್ತದೆ",
  "settings.language.phone": "ಫೋನ್ ಭಾಷೆ",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ಈಗ ಮತ್ತೆ ತೆರೆಯಿರಿ",
  "settings.language.rtl_title": "ಮುಗಿಸಲು Airhop ಮತ್ತೆ ತೆರೆಯಿರಿ",
  "settings.language.rtl_body":
    "{value} ಭಾಷೆಗೆ ಬದಲಾಯಿಸುವುದರಿಂದ ಓದುವ ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ, ಮತ್ತು Airhop ಆರಂಭವಾಗುವಾಗ ಮಾತ್ರ ದಿಕ್ಕು ಬದಲಾಯಿಸಬಲ್ಲದು. ಬದಲಾವಣೆ ಮುಗಿಸಲು ಇದನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ. ಯಾವುದೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ, ಮತ್ತು ನೀವು ಹಾಗೆ ಮಾಡುವವರೆಗೆ ನಿಮ್ಮ ಮೆಶ್ ಸಂಪರ್ಕದಲ್ಲಿರುತ್ತದೆ.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ಆನ್‌ಲೈನ್",
  "settings.status.online_desc":
    "ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆ, ಪ್ರಸಾರ ಮಾಡುತ್ತಿದೆ ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಮಾಡುತ್ತಿದೆ",
  "settings.status.away": "ದೂರದಲ್ಲಿ",
  "settings.status.away_desc": "ಮೆಶ್ ವಿರಾಮಗೊಂಡಿದೆ, ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಪ್ರಸಾರ ಮಾಡುತ್ತಿಲ್ಲ",
  "settings.status.invisible": "ಅದೃಶ್ಯ",
  "settings.status.invisible_desc":
    "ಬ್ಲೂಟೂತ್ ಮೂಲಕ ಪ್ರಸಾರ ಮಾಡುವುದಿಲ್ಲ, ಆದರೆ ಬ್ಲೂಟೂತ್ ಅಥವಾ ವೈ-ಫೈ ಮೂಲಕ ಇದು ಜೋಡಿಸಿಕೊಳ್ಳುವ ಫೋನ್‌ಗಳು ನಿಮ್ಮನ್ನು ಇನ್ನೂ ನೋಡುತ್ತವೆ",
  "settings.status.title": "ಸ್ಥಿತಿ",
  "settings.status.set_a11y": "ಸ್ಥಿತಿ ಹೊಂದಿಸಿ: {value}",
  "settings.status.edit": "ಸ್ಥಿತಿ ಎಡಿಟ್ ಮಾಡಿ",
  "settings.status.desc": "ಮೆಶ್‌ನಲ್ಲಿ ನೀವು ಎಷ್ಟು ಕಾಣಿಸಬೇಕು ಎಂದು ಆಯ್ಕೆಮಾಡಿ.",
  "settings.transfer.identity": "ಗುರುತು ಮತ್ತು ಕೀಗಳು",
  "settings.transfer.identity_desc": "ನಿಮ್ಮ ಪೀರ್ ID, ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಸಂಪರ್ಕಗಳು",
  "settings.transfer.chats": "ಚಾಟ್‌ಗಳು ಮತ್ತು ಇತಿಹಾಸ",
  "settings.transfer.chats_desc":
    "ಸಂಭಾಷಣೆಗಳು, ಗುಂಪುಗಳು ಮತ್ತು ನೀವು ಸೇರಿರುವ ಚಾನೆಲ್‌ಗಳು",
  "settings.transfer.chats_without":
    "ನಿಮ್ಮ ರೂಮ್‌ಗಳು ಮತ್ತು ಗುಂಪುಗಳು, ಅವುಗಳ ಸಂದೇಶಗಳಿಲ್ಲದೆ",
  "settings.transfer.wallet": "ವಾಲೆಟ್ ಬ್ಯಾಲೆನ್ಸ್",
  "settings.transfer.wallet_desc": "Ecash ಮತ್ತು ವಹಿವಾಟು ಇತಿಹಾಸ",
  "settings.transfer.title": "ಹೊಸ ಫೋನ್‌ಗೆ ವರ್ಗಾಯಿಸಿ",
  "settings.transfer.desc":
    "ನಿಮ್ಮ ಗುರುತು, ಚಾಟ್‌ಗಳು ಮತ್ತು ವಾಲೆಟ್ ಅನ್ನು ಇನ್ನೊಂದು ಸಾಧನಕ್ಕೆ ಸರಿಸಿ",
  "settings.transfer.intro":
    "ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ Airhop ತೆರೆದು “ಇನ್ನೊಂದು ಫೋನ್‌ನಿಂದ ವರ್ಗಾಯಿಸಿ” ಆಯ್ಕೆಮಾಡಿ. ಎರಡೂ ಫೋನ್‌ಗಳಿಗೆ ಒಂದೇ ವೈ-ಫೈ ಅಥವಾ ಹಾಟ್‌ಸ್ಪಾಟ್ ಬೇಕು, ಇಂಟರ್ನೆಟ್ ಅಲ್ಲ.",
  "settings.transfer.erase_note":
    "ಹೊಸ ಫೋನ್‌ಗೆ ಎಲ್ಲವೂ ಸಿಕ್ಕ ನಂತರ, ಈ ಫೋನ್ ಅನ್ನು ಪೂರ್ತಿ ಅಳಿಸಲಾಗುತ್ತದೆ. ಫೋಟೋಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ವರ್ಗಾಯಿಸಲಾಗುವುದಿಲ್ಲ.",
  "settings.transfer.auth_prompt":
    "ನಿಮ್ಮ ಗುರುತನ್ನು ವರ್ಗಾಯಿಸಲು ಇದು ನೀವೇ ಎಂದು ದೃಢೀಕರಿಸಿ",
  "settings.transfer.scan_title": "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿರುವ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
  "settings.transfer.aim": "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿರುವ ಕೋಡ್‌ನತ್ತ ಕ್ಯಾಮರಾ ಹಿಡಿಯಿರಿ",
  "settings.transfer.wrong_code":
    "ಅದು ಸಂಪರ್ಕ ಕೋಡ್. ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿರುವ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
  "settings.transfer.camera_off_body":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿರುವ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಕ್ಯಾಮರಾ ಪ್ರವೇಶ ಅನುಮತಿಸಿ.",
  "settings.transfer.confirm_title": "ಈ ಫೋನ್‌ಗೆ ವರ್ಗಾಯಿಸಬೇಕೇ?",
  "settings.transfer.verify_body":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್ ಇದೇ ಪದಗಳನ್ನು ತೋರಿಸಬೇಕು. ಇಲ್ಲಿರುವ ಎಲ್ಲವೂ ಅದಕ್ಕೆ ಸರಿಯುತ್ತದೆ, ನಂತರ ಈ ಫೋನ್ ಅನ್ನು ಪೂರ್ತಿ ಅಳಿಸಲಾಗುತ್ತದೆ.",
  "settings.transfer.confirm_cta": "ವರ್ಗಾಯಿಸಿ",
  "settings.transfer.waiting_confirm": "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ",
  "settings.transfer.connecting": "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ",
  "settings.transfer.connecting_hint":
    "ನಿಮ್ಮ ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ ಸಾಧನಗಳನ್ನು ಹುಡುಕಲು ಈ ಫೋನ್ ಕೇಳಿದರೆ, ಅನುಮತಿಸಿ.",
  "settings.transfer.sending": "ವರ್ಗಾಯಿಸಲಾಗುತ್ತಿದೆ {percent}%",
  "settings.transfer.keep_open": "ಇದು ಮುಗಿಯುವವರೆಗೆ ಎರಡೂ ಫೋನ್‌ಗಳಲ್ಲಿ ಆ್ಯಪ್ ತೆರೆದಿಡಿ.",
  "settings.transfer.finishing": "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ ಮುಗಿಸಲಾಗುತ್ತಿದೆ",
  "settings.transfer.erasing": "ಈ ಫೋನ್ ಅನ್ನು ಪೂರ್ತಿ ಅಳಿಸಲಾಗುತ್ತಿದೆ",
  "settings.transfer.done_title": "ವರ್ಗಾಯಿಸಲಾಗಿದೆ",
  "settings.transfer.done_body":
    "ನಿಮ್ಮ ಗುರುತು ಈಗ ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿದೆ, ಮತ್ತು ಈ ಫೋನ್ ಅನ್ನು ಪೂರ್ತಿ ಅಳಿಸಲಾಗಿದೆ.",
  "settings.transfer.failed_title": "ವರ್ಗಾವಣೆ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ",
  "settings.transfer.failed_unreachable":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಎರಡೂ ಫೋನ್‌ಗಳನ್ನು ಒಂದೇ ವೈ-ಫೈಗೆ ಸಂಪರ್ಕಿಸಿ, ಅಥವಾ ಒಂದರಲ್ಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್ ಆನ್ ಮಾಡಿ ಇನ್ನೊಂದರಿಂದ ಅದಕ್ಕೆ ಸೇರಿ.",
  "settings.transfer.failed_permission":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್ ತಲುಪಲು Airhop ಗೆ ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್ ಪ್ರವೇಶ ಬೇಕು. ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿಸಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "settings.transfer.failed_wrong_phone":
    "ಉತ್ತರಿಸಿದ ಫೋನ್, ನೀವು ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಫೋನ್ ಅಲ್ಲ.",
  "settings.transfer.failed_incompatible":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ ಹಳೆಯ Airhop ಇದೆ. ಅದನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "settings.transfer.failed_canceled":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ ವರ್ಗಾವಣೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.",
  "settings.transfer.failed_storage": "ನಿಮ್ಮ ಹೊಸ ಫೋನ್‌ಗೆ ಎಲ್ಲವನ್ನೂ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  "settings.transfer.failed_interrupted":
    "ಎಲ್ಲವನ್ನೂ ಕಳುಹಿಸುವ ಮೊದಲು ಫೋನ್‌ಗಳ ನಡುವಿನ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿತು.",
  "settings.transfer.unchanged":
    "ಏನನ್ನೂ ಸರಿಸಲಾಗಿಲ್ಲ, ಮತ್ತು ಈ ಫೋನ್ ಮೊದಲಿನಂತೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "settings.transfer.unconfirmed_title": "ವರ್ಗಾವಣೆ ಪೂರ್ಣಗೊಂಡಿದೆಯೇ?",
  "settings.transfer.unconfirmed_body":
    "ನಿಮ್ಮ ಹೊಸ ಫೋನ್ ದೃಢೀಕರಿಸುವ ಮೊದಲೇ ಈ ಫೋನ್ ಅದರೊಂದಿಗಿನ ಸಂಪರ್ಕ ಕಳೆದುಕೊಂಡಿತು. ನಿಮ್ಮ ಹೊಸ ಫೋನ್ ನಿಮ್ಮ ಹೆಸರು ತೋರಿಸಿದರೆ, ಈ ಫೋನ್ ಅನ್ನು ಪೂರ್ತಿ ಅಳಿಸಿ. ಇಲ್ಲದಿದ್ದರೆ, ಇದನ್ನೇ ಬಳಸುತ್ತಿರಿ ಮತ್ತು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "settings.transfer.erase_cta": "ಈ ಫೋನ್ ಪೂರ್ತಿ ಅಳಿಸಿ",
  "settings.transfer.keep_cta": "ಈ ಫೋನ್ ಬಳಸುತ್ತಿರಿ",
  "settings.qr.permission_label": "ಫೋಟೋ ಪ್ರವೇಶ",
  "settings.qr.permission_purpose": "ನಿಮ್ಮ QR ಕೋಡ್ ಉಳಿಸಲು",
  "settings.qr.saved": "ಉಳಿಸಲಾಗಿದೆ",
  "settings.qr.saved_body": "QR ಕೋಡ್ ಅನ್ನು ನಿಮ್ಮ ಫೋಟೋ ಲೈಬ್ರರಿಗೆ ಉಳಿಸಲಾಗಿದೆ.",
  "settings.qr.save_failed": "ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "settings.qr.save_failed_body": "QR ಕೋಡ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "settings.qr.share_message": "Airhop ನಲ್ಲಿ ನನ್ನನ್ನು ಸೇರಿಸಿ",
  "settings.qr.share_body":
    "Airhop ನಲ್ಲಿ ನನ್ನನ್ನು ಸೇರಿಸಿ — ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುವ ಖಾಸಗಿ ಮೆಶ್ ಸಂದೇಶ ಸೇವೆ.",
  "settings.qr.show_short": "QR ತೋರಿಸಿ",
  "settings.qr.title": "ನಿಮ್ಮ QR ಕೋಡ್",
  "settings.qr.note":
    "ಇದರಲ್ಲಿ ನಿಮ್ಮ ಸಾರ್ವಜನಿಕ ಕೀಗಳಿವೆ, ಇವು ಇತರರಿಗೆ ಎಲ್ಲಿಂದಲಾದರೂ ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತವೆ. ನೀವು ನಂಬುವ ಜನರೊಂದಿಗೆ ಮಾತ್ರ ಇದನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ನಿಮ್ಮ ಗುರುತನ್ನು ಪೂರ್ತಿ ಅಳಿಸದ ಹೊರತು ಇದು ಬದಲಾಗುವುದಿಲ್ಲ.",
  "settings.qr.code_label": "ಸಂಪರ್ಕ ಕೋಡ್",
  "settings.qr.copy_code": "ಸಂಪರ್ಕ ಕೋಡ್ ನಕಲಿಸಿ",
  "settings.qr.share": "QR ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.qr.share_short": "QR ಹಂಚಿಕೊಳ್ಳಿ",
  "settings.qr.download": "QR ಕೋಡ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
  "settings.qr.download_short": "QR ಡೌನ್‌ಲೋಡ್",
  "settings.qr.show": "QR ಕೋಡ್ ತೋರಿಸಿ",
  "settings.wipe.trigger": "ತುರ್ತು ಅಳಿಸುವಿಕೆ ಆರಂಭಿಸಿ",
  "settings.wipe.trigger_desc": "ದೃಢೀಕರಣವಿಲ್ಲದೆ ತಕ್ಷಣ ಪೂರ್ತಿ ಅಳಿಸಲು ಮೂರು ಬಾರಿ ಟ್ಯಾಪ್ ಮಾಡಿ",
  "settings.wipe.title": "ತುರ್ತು ಅಳಿಸುವಿಕೆ",
  "settings.wipe.now": "ಈಗಲೇ ಪೂರ್ತಿ ಅಳಿಸಿ",
  "settings.wipe.desc": "ಎಲ್ಲಾ ಕೀಗಳು, ಸಂದೇಶಗಳು ಮತ್ತು ecash ಅನ್ನು ತಕ್ಷಣ ನಾಶಪಡಿಸಿ",
  "settings.wipe.body":
    "ಇದು ನಿಮ್ಮ ಎಲ್ಲಾ ಕೀಗಳು, ಸಂದೇಶಗಳು ಮತ್ತು ecash ಅನ್ನು ತಕ್ಷಣ ನಾಶಪಡಿಸುತ್ತದೆ. ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಗ್ಯಾಲರಿಗೆ ಉಳಿಸಿದ ಫೋಟೋಗಳು ಅಲ್ಲಿಯೇ ಉಳಿಯುತ್ತವೆ.",
  "settings.wipe.in_progress": "ಪೂರ್ತಿ ಅಳಿಸಲಾಗುತ್ತಿದೆ",
  "settings.wipe.in_progress_body":
    "ನಿಮ್ಮ ಕೀಗಳು, ಸಂದೇಶಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ನಾಶಪಡಿಸಲಾಗುತ್ತಿದೆ. ಇದಕ್ಕೆ ಕೆಲವು ಸೆಕೆಂಡುಗಳು ಬೇಕು, ಮತ್ತು ಆ್ಯಪ್ ಮುಚ್ಚಿದರೂ ತಾನಾಗಿಯೇ ಮುಗಿಯುತ್ತದೆ.",
  "settings.wipe.keys_failed": "ಕೀಗಳನ್ನು ನಾಶಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
  "settings.wipe.keys_failed_body":
    "ನಿಮ್ಮ ಸಂದೇಶಗಳು, ಸಂಪರ್ಕಗಳು ಮತ್ತು ವಾಲೆಟ್ ಹೋಗಿವೆ, ಆದರೆ ಸಾಧನವು ನಿಮ್ಮ ಕೀಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲು ನಿರಾಕರಿಸಿತು. ಸಾಧನವನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ, ನಂತರ ಪೂರ್ಣ ಅಳಿಸುವಿಕೆ ಮುಗಿಸಲು Airhop ಮತ್ತೆ ತೆರೆಯಿರಿ.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
  "settings.help.contact_a11y": "{address} ವಿಳಾಸಕ್ಕೆ ಇಮೇಲ್ ಮಾಡಿ",
  "settings.help.bug": "ದೋಷ ವರದಿ ಮಾಡಿ",
  "settings.help.bug_desc": "GitHub ನಲ್ಲಿ ಇಶ್ಯೂ ತೆರೆಯಿರಿ",
  "settings.help.bug_a11y": "GitHub ನಲ್ಲಿ ದೋಷ ವರದಿ ಮಾಡಿ",
  "settings.help.faq": "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
  "settings.help.faq_desc": "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು",
  "settings.help.faq_a11y": "FAQ ತೆರೆಯಿರಿ",
  "settings.help.terms_desc": "Airhop ಅನ್ನು ಹೇಗೆ ಬಳಸಬಹುದು",
  "settings.help.terms_a11y": "ಸೇವಾ ನಿಯಮಗಳನ್ನು ತೆರೆಯಿರಿ",
  "settings.help.privacy_desc": "ನಾವು ಏನನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ",
  "settings.help.privacy_a11y": "ಗೌಪ್ಯತಾ ನೀತಿ ತೆರೆಯಿರಿ",

  // ---- Settings: support ----
  "settings.support.card": "ಕಾರ್ಡ್ ಅಥವಾ UPI",
  "settings.support.card_desc": "ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ವಾಲೆಟ್‌ಗಳು, ವಿಶ್ವದಾದ್ಯಂತ",
  "settings.support.card_a11y": "ಕಾರ್ಡ್, UPI, ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ವಾಲೆಟ್ ಮೂಲಕ ಬೆಂಬಲಿಸಿ",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ಮಾಸಿಕ ಅಥವಾ ಒಂದು ಬಾರಿ, ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಶುಲ್ಕವಿಲ್ಲ",
  "settings.support.sponsors_a11y": "GitHub Sponsors ಮೂಲಕ ಬೆಂಬಲಿಸಿ",
  "settings.support.note":
    "ನಾನು ನನ್ನ ಬಿಡುವಿನ ಸಮಯದಲ್ಲಿ Airhop ನಿರ್ಮಿಸುತ್ತೇನೆ. ಹೂಡಿಕೆದಾರರಿಲ್ಲ, ಜಾಹೀರಾತುಗಳಿಲ್ಲ. ಇದು ನಿಮಗೆ ಉಪಯುಕ್ತವಾಗಿದ್ದರೆ, ನಿಮ್ಮ ಕೊಡುಗೆ ಅಭಿವೃದ್ಧಿ ಮುಂದುವರಿಯಲು ಬಹಳ ನೆರವಾಗುತ್ತದೆ. ಹೇಗಿದ್ದರೂ ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವೂ ಉಚಿತವಾಗಿಯೇ ಇರುತ್ತದೆ.",

  // ---- Settings: about and version ----
  "settings.about.version": "ಆವೃತ್ತಿ",
  "settings.about.version_desc": "ಪ್ರಸ್ತುತ ಬಿಡುಗಡೆ",
  "settings.about.version_a11y": "ಆವೃತ್ತಿ ನೋಡಿ ಮತ್ತು ಅಪ್‌ಡೇಟ್‌ಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿ",
  "settings.about.release_notes": "ಬಿಡುಗಡೆ ಟಿಪ್ಪಣಿಗಳು",
  "settings.about.release_notes_desc": "ಇತ್ತೀಚಿನ ಬಿಡುಗಡೆಯಲ್ಲಿ ಹೊಸದೇನಿದೆ",
  "settings.about.release_notes_a11y": "GitHub ನಲ್ಲಿ ಇತ್ತೀಚಿನ ಬಿಡುಗಡೆ ಟಿಪ್ಪಣಿಗಳನ್ನು ತೆರೆಯಿರಿ",
  "settings.about.source": "ಮೂಲ ಕೋಡ್",
  "settings.about.source_a11y": "GitHub ನಲ್ಲಿ ಮೂಲ ಕೋಡ್ ತೆರೆಯಿರಿ",
  "settings.about.licenses": "ಓಪನ್ ಸೋರ್ಸ್ ಪರವಾನಗಿಗಳು",
  "settings.about.open_repo": "{name} ರೆಪೊಸಿಟರಿ ತೆರೆಯಿರಿ",
  "settings.about.licenses_desc": "ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಓಪನ್ ಸೋರ್ಸ್ ಪ್ಯಾಕೇಜ್‌ಗಳು",
  "settings.about.licenses_a11y": "ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಪರವಾನಗಿಗಳನ್ನು ನೋಡಿ",
  "settings.version.codename": "ಸಂಕೇತನಾಮ",
  "settings.version.check": "ಅಪ್‌ಡೇಟ್‌ಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿ",
  "settings.version.credit": "{author} ಅವರಿಂದ {heart} ಜೊತೆ ನಿರ್ಮಿಸಲಾಗಿದೆ",
  "settings.version.heart_a11y": "ಪ್ರೀತಿ",
  "settings.version.number": "ಆವೃತ್ತಿ {version}",
  "settings.version.released_under": "{license} ಅಡಿಯಲ್ಲಿ ಬಿಡುಗಡೆ ಮಾಡಲಾಗಿದೆ",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} ಗಾತ್ರ {size}, ಇದು {cap} ಮಿತಿಗಿಂತ ಹೆಚ್ಚು.",
  "transfer.failed.malformed":
    "ಲಗತ್ತೊಂದು ಹಾನಿಗೊಂಡು ಬಂದಿದೆ ಮತ್ತು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಅದನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಲು ಕೇಳಿ.",
  "transfer.failed.unsupported_type": "ಈ ಆ್ಯಪ್ ತೆರೆಯಲಾಗದ ಸ್ವರೂಪದಲ್ಲಿ ಲಗತ್ತೊಂದು ಬಂದಿದೆ.",
  "transfer.failed.type_mismatch":
    "ಲಗತ್ತೊಂದನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ: ಅದರ ವಿಷಯ ಅದು ಹೇಳಿಕೊಂಡ ಫೈಲ್ ಪ್ರಕಾರಕ್ಕೆ ಹೊಂದುವುದಿಲ್ಲ.",
  "transfer.failed.storage":
    "ಲಗತ್ತೊಂದು ಬಂದಿದೆ ಆದರೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಖಾಲಿ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "transfer.badge.waiting": "ಕಾಯಲಾಗುತ್ತಿದೆ · {name}",
  "transfer.badge.sending": "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ · {name}",
  "transfer.badge.receiving": "ಸ್ವೀಕರಿಸಲಾಗುತ್ತಿದೆ · {name}",
  "transfer.kind.photo": "ಫೋಟೋ",
  "transfer.kind.video": "ವೀಡಿಯೊ",
  "transfer.kind.voice": "ಧ್ವನಿ ಸಂದೇಶ",
  "transfer.this.photo": "ಈ ಫೋಟೋ",
  "transfer.this.video": "ಈ ವೀಡಿಯೊ",
  "transfer.this.voice": "ಈ ಧ್ವನಿ ಸಂದೇಶ",
  "transfer.this.file": "ಈ ಫೈಲ್",
  "transfer.kind.document": "ಡಾಕ್ಯುಮೆಂಟ್",
  "transfer.kind.voice_preview": "ಧ್ವನಿ ಸಂದೇಶ",
  "transfer.kind.photo_preview": "ಫೋಟೋ",
  "transfer.kind.video_preview": "ವೀಡಿಯೊ",
  "transfer.kind.document_preview": "ಡಾಕ್ಯುಮೆಂಟ್",

  // ---- System notifications ----
  "notif.channel.messages": "ಸಂದೇಶಗಳು",
  "notif.channel.nearby": "ಸಮೀಪದ ಜನರು",
  "notif.channel.nearby_desc": "ಮೆಶ್ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಜನರನ್ನು ಕಂಡಾಗ ಸಾಂದರ್ಭಿಕ ಸೂಚನೆ.",
  "notif.channel.ring": "ಗಂಟೆ",
  "notif.channel.ring_desc": "ನಿಮಗೆ ಗಂಟೆ ಬಾರಿಸಲು ನೀವು ಅನುಮತಿಸಿದ ಸಂಪರ್ಕಗಳಿಂದ ಎಚ್ಚರಿಕೆಗಳು.",
  "notif.nearby.body": "ಈಗ ಬ್ಲೂಟೂತ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದ್ದಾರೆ. ಮೆಶ್ ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ಯಾರೋ",
  "notif.notice_urgent": "ತುರ್ತು ಪ್ರಕಟಣೆ · {content}",
  "notif.notice": "ಪ್ರಕಟಣೆ · {content}",
  "notif.incoming_file": "ಒಳಬರುವ ಫೈಲ್",
  "notif.preview.photo": "📷 ಫೋಟೋ",
  "notif.preview.voice": "🎤 ಧ್ವನಿ ಸಂದೇಶ",
  "notif.preview.video": "🎥 ವೀಡಿಯೊ",
  "notif.preview.document": "📄 ಡಾಕ್ಯುಮೆಂಟ್",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "ಹೊಸ ಸಂದೇಶ",
  "notif.hidden.channel": "ಹೊಸ ಚಟುವಟಿಕೆ",
  "notif.hidden.mention": "ನಿಮ್ಮನ್ನು ಉಲ್ಲೇಖಿಸಲಾಗಿದೆ",
  "notif.mention.title": "{sender} ಅವರು ನಿಮ್ಮನ್ನು ಉಲ್ಲೇಖಿಸಿದ್ದಾರೆ",
  "notif.ring.hidden": "ಗಂಟೆ",
  "notif.ring.title": "{sender} ಅವರು ನಿಮಗೆ ಗಂಟೆ ಬಾರಿಸುತ್ತಿದ್ದಾರೆ",
  "notif.ring.body": "ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
  "notif.action.reply": "ಪ್ರತ್ಯುತ್ತರಿಸಿ",
  "notif.action.send": "ಕಳುಹಿಸಿ",
  "notif.action.mark_read": "ಓದಿದೆ ಎಂದು ಗುರುತಿಸಿ",
  "notif.reply.failed_title": "ಕಳುಹಿಸಲಾಗಿಲ್ಲ",
  "notif.reply.failed_body":
    "{chat} ಚಾಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರತ್ಯುತ್ತರ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಚಾಟ್ ತೆರೆಯಿರಿ.",
  "notif.reply.held_title": "ಕಳುಹಿಸಲು ಕಾಯುತ್ತಿದೆ",
  "notif.reply.held_body":
    "Airhop ಚಾಲನೆಯಾದ ತಕ್ಷಣ {chat} ಚಾಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರತ್ಯುತ್ತರ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
  "notif.reply.cut_title": "ಭಾಗಶಃ ಕಳುಹಿಸಲಾಗಿದೆ",
  "notif.reply.cut_body":
    "{chat} ಚಾಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರತ್ಯುತ್ತರ ತುಂಬಾ ಉದ್ದವಾಗಿತ್ತು, ಆದ್ದರಿಂದ ಅದರ ಕೊನೆಯ ಭಾಗ ಕಳುಹಿಸಲಾಗಿಲ್ಲ.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} ನಿಮಿಷದ ಹಿಂದೆ",
    other: "{count} ನಿಮಿಷಗಳ ಹಿಂದೆ",
  },
  "format.hours_ago": {
    one: "{count} ಗಂಟೆಯ ಹಿಂದೆ",
    other: "{count} ಗಂಟೆಗಳ ಹಿಂದೆ",
  },
  "format.days_ago": {
    one: "{count} ದಿನದ ಹಿಂದೆ",
    other: "{count} ದಿನಗಳ ಹಿಂದೆ",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} ಓದದ್ದು",
    other: "{label}, {count} ಓದದವು",
  },
  "a11y.new_count": {
    one: "{label}, {count} ಹೊಸದು",
    other: "{label}, {count} ಹೊಸವು",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "ಇನ್ನೂ {count} ತೋರಿಸಿ",
    other: "ಇನ್ನೂ {count} ತೋರಿಸಿ",
  },
  "chat.channels.show_more_a11y": {
    one: "ಇನ್ನೂ {count} ಡೀಫಾಲ್ಟ್ ಚಾನೆಲ್ ತೋರಿಸಿ",
    other: "ಇನ್ನೂ {count} ಡೀಫಾಲ್ಟ್ ಚಾನೆಲ್‌ಗಳನ್ನು ತೋರಿಸಿ",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} ಓದದ್ದು",
    other: "{count} ಓದದವು",
  },
  "chat.presence.active": {
    one: "{count} ಸಕ್ರಿಯ",
    other: "{count} ಸಕ್ರಿಯ",
  },
  "chat.presence.nearby": {
    one: "{count} ಸಮೀಪದಲ್ಲಿ",
    other: "{count} ಸಮೀಪದಲ್ಲಿ",
  },
  "chat.presence.members": {
    one: "{count} ಸದಸ್ಯ",
    other: "{count} ಸದಸ್ಯರು",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "ಖಾಸಗಿ ಗುಂಪು  ·  {count} ಸದಸ್ಯ",
    other: "ಖಾಸಗಿ ಗುಂಪು  ·  {count} ಸದಸ್ಯರು",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} ಉಳಿದಿದೆ",
    other: "{count} ಉಳಿದಿವೆ",
  },
  "chat.thread.queued_more": {
    one: "ಇನ್ನೂ {count} ಕಳುಹಿಸಲು ಕಾಯುತ್ತಿದೆ",
    other: "ಇನ್ನೂ {count} ಕಳುಹಿಸಲು ಕಾಯುತ್ತಿವೆ",
  },
  "chat.thread.across_bridge": {
    one: "ಸೇತುವೆಯ ಆಚೆ {count} ವ್ಯಕ್ತಿ",
    other: "ಸೇತುವೆಯ ಆಚೆ {count} ಜನರು",
  },
  "chat.thread.go_back_unread": {
    one: "ಹಿಂತಿರುಗಿ, {count} ಓದದ್ದು",
    other: "ಹಿಂತಿರುಗಿ, {count} ಓದದವು",
  },
  "chat.thread.notices_new": {
    one: "ಈ ಚಾನೆಲ್‌ನ ಪ್ರಕಟಣೆಗಳು, {count} ಹೊಸದು",
    other: "ಈ ಚಾನೆಲ್‌ನ ಪ್ರಕಟಣೆಗಳು, {count} ಹೊಸವು",
  },
  "chat.thread.jump_latest_new": {
    one: "ಇತ್ತೀಚಿನ ಸಂದೇಶಕ್ಕೆ ಹೋಗಿ, {count} ಹೊಸದು",
    other: "ಇತ್ತೀಚಿನ ಸಂದೇಶಕ್ಕೆ ಹೋಗಿ, {count} ಹೊಸವು",
  },
  "chat.board.urgent_many": {
    one: "{count} ಹೊಸ ತುರ್ತು ಪ್ರಕಟಣೆ · “ಪ್ರಕಟಣೆಗಳು” ತೆರೆಯಿರಿ",
    other: "{count} ಹೊಸ ತುರ್ತು ಪ್ರಕಟಣೆಗಳು · “ಪ್ರಕಟಣೆಗಳು” ತೆರೆಯಿರಿ",
  },
  "chat.select.count": {
    one: "{count} ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ",
    other: "{count} ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ",
  },
  "chat.select.forward": {
    one: "{count} ಸಂದೇಶ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ",
    other: "{count} ಸಂದೇಶಗಳನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಿ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{count} ಸದಸ್ಯರಲ್ಲಿ {reachable} ತಲುಪಬಹುದು",
    other: "{count} ಸದಸ್ಯರಲ್ಲಿ {reachable} ತಲುಪಬಹುದು",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ",
    other: "{count} ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ಸೇರಿಸಿ",
    other: "{count} ಸೇರಿಸಿ",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} ಗಂಟೆಯಲ್ಲಿ ಮಾಸುತ್ತದೆ",
    other: "{count} ಗಂಟೆಗಳಲ್ಲಿ ಮಾಸುತ್ತದೆ",
  },
  "chat.notices.fades_in_days": {
    one: "{count} ದಿನದಲ್ಲಿ ಮಾಸುತ್ತದೆ",
    other: "{count} ದಿನಗಳಲ್ಲಿ ಮಾಸುತ್ತದೆ",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "ಈ ಪಟ್ಟಿಯಲ್ಲಿ {count} ಅಧಿಸೂಚನೆ ಇದೆ. ತೆರವುಗೊಳಿಸಿದರೆ ಅದನ್ನು ಇಲ್ಲಿಂದ ಮಾತ್ರ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ, ಮತ್ತು ಸಂದೇಶ ಅದರ ಸಂಭಾಷಣೆಯಲ್ಲಿ ಓದದೆಯೇ ಉಳಿಯುತ್ತದೆ. ಎಲ್ಲವನ್ನೂ ಓದಿದೆ ಎಂದು ಗುರುತಿಸಿದರೆ ಎರಡೂ ತೆರವಾಗುತ್ತವೆ.",
    other:
      "ಈ ಪಟ್ಟಿಯಲ್ಲಿ {count} ಅಧಿಸೂಚನೆಗಳಿವೆ. ತೆರವುಗೊಳಿಸಿದರೆ ಅವನ್ನು ಇಲ್ಲಿಂದ ಮಾತ್ರ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ, ಮತ್ತು ಸಂದೇಶಗಳು ಅವುಗಳ ಸಂಭಾಷಣೆಗಳಲ್ಲಿ ಓದದೆಯೇ ಉಳಿಯುತ್ತವೆ. ಎಲ್ಲವನ್ನೂ ಓದಿದೆ ಎಂದು ಗುರುತಿಸಿದರೆ ಎರಡೂ ತೆರವಾಗುತ್ತವೆ.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} ಅಧಿಸೂಚನೆ ತೆರವುಗೊಳಿಸಿ",
    other: "ಎಲ್ಲಾ {count} ಅಧಿಸೂಚನೆಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "ಸಾರ್ವಜನಿಕ ರೂಮ್ ಒಬ್ಬ ವ್ಯಕ್ತಿಯ ಸತತ {count} ಸಂದೇಶವನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಳಿದವು ಕಳೆದುಹೋಗುತ್ತವೆ. ಒಮ್ಮೆಗೆ ಕಡಿಮೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ.",
    other:
      "ಸಾರ್ವಜನಿಕ ರೂಮ್ ಒಬ್ಬ ವ್ಯಕ್ತಿಯ ಸತತ {count} ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಳಿದವು ಕಳೆದುಹೋಗುತ್ತವೆ. ಒಮ್ಮೆಗೆ ಕಡಿಮೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "ಮೆಶ್ ಸೇತುವೆ ಆನ್ ಆಗಿದೆ · ಸೇತುವೆಯ ಆಚೆ {count} ವ್ಯಕ್ತಿ",
    other: "ಮೆಶ್ ಸೇತುವೆ ಆನ್ ಆಗಿದೆ · ಸೇತುವೆಯ ಆಚೆ {count} ಜನರು",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ {count} ವ್ಯಕ್ತಿ",
    other: "ವ್ಯಾಪ್ತಿಯಲ್ಲಿ {count} ಜನರು",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} ಹಾಪ್ ದೂರ",
    other: "{count} ಹಾಪ್ ದೂರ",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "ಶುಲ್ಕವನ್ನು ಕೊನೆಯದಾಗಿ {count} ದಿನದ ಹಿಂದೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಅಂದಿನಿಂದ ಈ ಟಂಕಸಾಲೆ ತನ್ನ ಶುಲ್ಕ ಹೆಚ್ಚಿಸಿದ್ದರೆ, ಕಳುಹಿಸಲು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ವೆಚ್ಚವಾಗಬಹುದು.",
    other:
      "ಶುಲ್ಕವನ್ನು ಕೊನೆಯದಾಗಿ {count} ದಿನಗಳ ಹಿಂದೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಅಂದಿನಿಂದ ಈ ಟಂಕಸಾಲೆ ತನ್ನ ಶುಲ್ಕ ಹೆಚ್ಚಿಸಿದ್ದರೆ, ಕಳುಹಿಸಲು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ವೆಚ್ಚವಾಗಬಹುದು.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ಬ್ಯಾಲೆನ್ಸ್ {count} ಟಂಕಸಾಲೆಯಲ್ಲಿ ಹಂಚಿಹೋಗಿದೆ. ಅದನ್ನು ಒಂದಕ್ಕೆ ಸರಿಸಿ.",
    other: "ಬ್ಯಾಲೆನ್ಸ್ {count} ಟಂಕಸಾಲೆಗಳಲ್ಲಿ ಹಂಚಿಹೋಗಿದೆ. ಅದನ್ನು ಒಂದಕ್ಕೆ ಸರಿಸಿ.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} ದೃಢೀಕರಿಸದ್ದು",
    other: "{count} ದೃಢೀಕರಿಸದವು",
  },
  "wallet.mint.remove_pending": {
    one: "ಟಂಕಸಾಲೆ {mint} ನಲ್ಲಿ {count} ಪಾವತಿ ಇನ್ನೂ ಇತ್ಯರ್ಥವಾಗಿಲ್ಲ. ಟಂಕಸಾಲೆಯನ್ನು ತೆಗೆದುಹಾಕಿದರೆ, ಅದು ಇನ್ನೂ ಮರಳಿ ತರಬಹುದಾದ ಎಲ್ಲದರ ಸಹಿತ ಅದನ್ನು ಕೈಬಿಡಲಾಗುತ್ತದೆ.",
    other:
      "ಟಂಕಸಾಲೆ {mint} ನಲ್ಲಿ {count} ಪಾವತಿಗಳು ಇನ್ನೂ ಇತ್ಯರ್ಥವಾಗಿಲ್ಲ. ಟಂಕಸಾಲೆಯನ್ನು ತೆಗೆದುಹಾಕಿದರೆ, ಅವು ಇನ್ನೂ ಮರಳಿ ತರಬಹುದಾದ ಎಲ್ಲದರ ಸಹಿತ ಅವನ್ನು ಕೈಬಿಡಲಾಗುತ್ತದೆ.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} ಟಾಪ್ ಅಪ್ ಪಾವತಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ. ಪ್ರತಿ ಬಾರಿ ಆ್ಯಪ್ ತೆರೆದಾಗ ಮತ್ತೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.",
    other:
      "{count} ಟಾಪ್ ಅಪ್‌ಗಳು ಪಾವತಿಗಾಗಿ ಕಾಯುತ್ತಿವೆ. ಪ್ರತಿ ಬಾರಿ ಆ್ಯಪ್ ತೆರೆದಾಗ ಮತ್ತೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} ನಿಂದ ಖರ್ಚು ಮಾಡದ {count} ನಾಣ್ಯವನ್ನು ಮರುಪಡೆಯಲಾಗಿದೆ.",
    other: "{mints} ನಿಂದ ಖರ್ಚು ಮಾಡದ {count} ನಾಣ್ಯಗಳನ್ನು ಮರುಪಡೆಯಲಾಗಿದೆ.",
  },
  "wallet.backup.already_held": {
    one: "ಸಿಕ್ಕ {count} ನಾಣ್ಯ ಈಗಾಗಲೇ ಈ ವಾಲೆಟ್‌ನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ಮತ್ತೆ ಎಣಿಸಲಾಗಿಲ್ಲ.",
    other: "ಸಿಕ್ಕ {count} ನಾಣ್ಯಗಳು ಈಗಾಗಲೇ ಈ ವಾಲೆಟ್‌ನಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಅವನ್ನು ಮತ್ತೆ ಎಣಿಸಲಾಗಿಲ್ಲ.",
  },
  "wallet.backup.already_spent": {
    one: "{count} ನಾಣ್ಯ ಸಿಕ್ಕಿತು ಆದರೆ ಈಗಾಗಲೇ ಖರ್ಚಾಗಿದೆ, ಆದ್ದರಿಂದ ಏನನ್ನೂ ಜಮೆ ಮಾಡಲಾಗಿಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ: ನೀವು ಎಂದಾದರೂ ಖರ್ಚು ಮಾಡಿದ ಪ್ರತಿ ನಾಣ್ಯವೂ ಟಂಕಸಾಲೆ ಇಡುವ ದಾಖಲೆಗಳಲ್ಲಿ ಇನ್ನೂ ಕಾಣುತ್ತದೆ.",
    other:
      "{count} ನಾಣ್ಯಗಳು ಸಿಕ್ಕವು ಆದರೆ ಈಗಾಗಲೇ ಖರ್ಚಾಗಿವೆ, ಆದ್ದರಿಂದ ಏನನ್ನೂ ಜಮೆ ಮಾಡಲಾಗಿಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ: ನೀವು ಎಂದಾದರೂ ಖರ್ಚು ಮಾಡಿದ ಪ್ರತಿ ನಾಣ್ಯವೂ ಟಂಕಸಾಲೆ ಇಡುವ ದಾಖಲೆಗಳಲ್ಲಿ ಇನ್ನೂ ಕಾಣುತ್ತದೆ.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} ನಾಣ್ಯ ಈಗಾಗಲೇ ಖರ್ಚಾಗಿತ್ತು ಮತ್ತು ಅದನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
    other: "{count} ನಾಣ್ಯಗಳು ಈಗಾಗಲೇ ಖರ್ಚಾಗಿದ್ದವು ಮತ್ತು ಅವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
  },
  "wallet.activity.show_more": {
    one: "ಇನ್ನೂ {count} ತೋರಿಸಿ",
    other: "ಇನ್ನೂ {count} ತೋರಿಸಿ",
  },
  "wallet.activity.show_more_a11y": {
    one: "ಇನ್ನೂ {count} ಪಾವತಿ ತೋರಿಸಿ",
    other: "ಇನ್ನೂ {count} ಪಾವತಿಗಳನ್ನು ತೋರಿಸಿ",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ಸೆಕೆಂಡ್",
    other: "{count} ಸೆಕೆಂಡುಗಳು",
  },
  "settings.general.retention_days": {
    one: "{count} ದಿನ",
    other: "{count} ದಿನಗಳು",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max} ರಲ್ಲಿ {count} ಸೇರಿಸಲಾಗಿದೆ",
    other: "{max} ರಲ್ಲಿ {count} ಸೇರಿಸಲಾಗಿದೆ",
  },
  "settings.network.relay_limit": {
    one: "ನೀವು {count} ರಿಲೇ ಸೇರಿಸಬಹುದು. ಇನ್ನೊಂದನ್ನು ಸೇರಿಸಲು ಅದನ್ನು ತೆಗೆದುಹಾಕಿ.",
    other: "ನೀವು {count} ರಿಲೇಗಳನ್ನು ಸೇರಿಸಬಹುದು. ಇನ್ನೊಂದನ್ನು ಸೇರಿಸಲು ಒಂದನ್ನು ತೆಗೆದುಹಾಕಿ.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} ರೇಡಿಯೊ ಲಿಂಕ್ ತೆರೆದಿದೆ",
    other: "{count} ರೇಡಿಯೊ ಲಿಂಕ್‌ಗಳು ತೆರೆದಿವೆ",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} ವರ್ಗಾವಣೆ",
    other: "{count} ವರ್ಗಾವಣೆಗಳು",
  },
  "transfer.badge.a11y": {
    one: "{label}, ಶೇಕಡಾ {count}. ಸಂಭಾಷಣೆ ತೆರೆಯಿರಿ.",
    other: "{label}, ಶೇಕಡಾ {count}. ಸಂಭಾಷಣೆ ತೆರೆಯಿರಿ.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "ಸಮೀಪದಲ್ಲಿ ಒಬ್ಬರಿದ್ದಾರೆ",
    one: "ಸಮೀಪದಲ್ಲಿ {count} ವ್ಯಕ್ತಿ",
    other: "ಸಮೀಪದಲ್ಲಿ {count} ಜನರು",
  },
};

export const kn = { strings, plurals };

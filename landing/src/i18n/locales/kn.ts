import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  "common.last_updated": "ಕೊನೆಯ ಅಪ್‌ಡೇಟ್: {date}",
  "common.swipe": "ಅನ್ವೇಷಿಸಲು ಸ್ವೈಪ್ ಮಾಡಿ",

  "nav.aria": "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್",
  "nav.home": "Airhop ಮುಖಪುಟ",
  "nav.skip": "ವಿಷಯಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ",
  "nav.architecture": "ಆರ್ಕಿಟೆಕ್ಚರ್",
  "nav.whitepaper": "ವೈಟ್‌ಪೇಪರ್",
  "nav.faq": "FAQ",

  "footer.aria": "ಅಡಿಟಿಪ್ಪಣಿ",
  "footer.tagline": "ಖಾಸಗಿ ಮೆಶ್ ಸಂವಹನ",
  "footer.group.download": "ಡೌನ್‌ಲೋಡ್",
  "footer.group.resources": "ಸಂಪನ್ಮೂಲಗಳು",
  "footer.group.social": "ಸಾಮಾಜಿಕ",
  "footer.group.legal": "ಕಾನೂನು",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ಆರ್ಕಿಟೆಕ್ಚರ್",
  "footer.link.brand": "ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್",
  "footer.link.blog": "ಬ್ಲಾಗ್",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "ಸೇವಾ ನಿಯಮಗಳು",
  "footer.link.privacy": "ಗೌಪ್ಯತಾ ನೀತಿ",
  "footer.link.license": "ಪ್ರಾಜೆಕ್ಟ್ ಪರವಾನಗಿ",
  "footer.credit": "© {heart} ಜೊತೆ {author} ಅವರಿಂದ ರಚಿಸಲಾಗಿದೆ",

  "settings.language.label": "ಭಾಷೆ",
  "settings.language.suggestion": "ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ",
  "settings.language.dismiss": "ಮುಚ್ಚಿ",
  "settings.theme.group": "ಬಣ್ಣದ ಥೀಮ್",
  "settings.theme.light": "ತಿಳಿ ಥೀಮ್",
  "settings.theme.dark": "ಗಾಢ ಥೀಮ್",

  "home.hero.release": "ಇತ್ತೀಚಿನ ಬಿಡುಗಡೆ",
  "home.hero.title": "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುವ ಸಂದೇಶ ವಿನಿಮಯ.",
  "home.hero.body":
    "ಸಮೀಪದ ಫೋನ್‌ಗಳು Bluetooth ಮೆಶ್ ರಚಿಸಿ, ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿ ರವಾನಿಸುತ್ತವೆ. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "ಸರ್ವರ್‌ಗಳಿಲ್ಲ",
  "home.hero.body.no_accounts": "ಖಾತೆಗಳಿಲ್ಲ",
  "home.hero.body.no_tracking": "ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ",
  "home.hero.download": "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
  "home.hero.group.mobile": "ಮೊಬೈಲ್",
  "home.hero.group.other": "ಇತರೆ",
  "home.hero.option.zapstore": "Nostr ನಲ್ಲಿ ಸಹಿ ಮಾಡಲಾಗಿದೆ",
  "home.hero.option.apk": "ನೇರ ಡೌನ್‌ಲೋಡ್",
  "home.hero.option.soon": "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ",
  "home.hero.option.relay": "ರವಾನೆ ಸಾಧನ",
  "home.hero.badges":
    "MIT ಪರವಾನಗಿ · ಉಚಿತ ಮತ್ತು ಓಪನ್ ಸೋರ್ಸ್ · bitchat ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",

  "home.about.eyebrow": "Airhop ಎಂದರೇನು",
  "home.about.title": "ಹೆಚ್ಚಿನ ಆ್ಯಪ್‌ಗಳು ಕೇಂದ್ರ ಸರ್ವರ್ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿವೆ.",
  "home.about.sub":
    "ಸರ್ವರ್ ಮೇಲೆ ಕಣ್ಗಾವಲು ಇಡಬಹುದು, ಅದನ್ನು ಸ್ಥಗಿತಗೊಳಿಸಬಹುದು ಅಥವಾ ನಿರ್ಬಂಧಿಸಬಹುದು. Airhop ಗೆ ಸರ್ವರ್ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಒತ್ತಡ ಹೇರಲು ಯಾವುದೇ ಕಂಪನಿ ಇಲ್ಲ, ಮುಚ್ಚಲು ಯಾವುದೇ ಸೇವೆ ಇಲ್ಲ.",
  "home.about.card": "ತಾಂತ್ರಿಕ ಅವಲೋಕನ",
  "home.about.link.mesh": "Bluetooth Low Energy ಮೆಶ್",
  "home.about.link.wire_protocol": "ವೈರ್ ಪ್ರೋಟೋಕಾಲ್",
  "home.about.link.security_model": "ಭದ್ರತಾ ಮಾದರಿಯನ್ನು",
  "home.about.body.built":
    "Airhop ಎಂಬುದು {mesh} ಮೂಲಕ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಪೀರ್-ಟು-ಪೀರ್ ಸಂದೇಶ ವಿನಿಮಯಕ್ಕಾಗಿ ಇರುವ ಓಪನ್ ಸೋರ್ಸ್, ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆ್ಯಪ್. ಇದನ್ನು {bitchat} ನ ಅಡಿಪಾಯದ ಮೇಲೆ ನಿರ್ಮಿಸಲಾಗಿದೆ ಮತ್ತು ಅದರ {wire_protocol} ಹಾಗೂ {security_model} ಮರುಬಳಕೆ ಮಾಡುತ್ತದೆ. ಇದು ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವೇ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಮತ್ತು ಸಂದೇಶಗಳು ಸಮೀಪದ ಸಾಧನಗಳ ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರವಾನೆಯಾಗುತ್ತವೆ (ಒಳಾಂಗಣದಲ್ಲಿ ಪ್ರತಿ ಹಾಪ್‌ಗೆ ಸುಮಾರು 30 ರಿಂದ 50 ಮೀಟರ್, ತೆರೆದ ಸ್ಥಳದಲ್ಲಿ ಇನ್ನೂ ಹೆಚ್ಚು), ಗರಿಷ್ಠ 7 ಹಾಪ್‌ವರೆಗೆ.",
  "home.about.body.identity":
    "ನಿಮ್ಮ ಗುರುತು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ರಚಿಸಲಾದ {ed25519} ಕೀ ಜೋಡಿಯಾಗಿದ್ದು, ಅದನ್ನು {ios_keychain} ಅಥವಾ {android_keystore} ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ. ಖಾತೆಗಳಿಲ್ಲ, ನೋಂದಣಿಗಳಿಲ್ಲ, ಯಾವುದೇ ಸರ್ವರ್ ಅನ್ನು ತಲುಪುವ ಏನೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಆ್ಯಪ್ ಅಳಿಸಿದರೆ ನಿಮ್ಮನ್ನು ಗುರುತಿಸುವ ಯಾವುದೇ ಕುರುಹು ಉಳಿಯುವುದಿಲ್ಲ.",
  "home.about.body.crypto":
    "ಪ್ರತಿ ಸೆಷನ್ ದೃಢೀಕೃತ ಹ್ಯಾಂಡ್‌ಶೇಕ್‌ಗಾಗಿ {noise} ಪ್ರೋಟೋಕಾಲ್ ಬಳಸುತ್ತದೆ. ಸಕ್ರಿಯ ಸೆಷನ್‌ನಲ್ಲಿನ ನೇರ ಸಂದೇಶಗಳು {ratchet} ಅಲ್ಗಾರಿದಮ್ ಬಳಸುತ್ತವೆ, ಆದ್ದರಿಂದ ನಂತರ ಸೋರಿಕೆಯಾದ ಕೀ ಈಗಾಗಲೇ ಕಳುಹಿಸಿದ ಸಂದೇಶಗಳನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ. ತುರ್ತು ಅಳಿಸುವಿಕೆ ಎಲ್ಲಾ ಕೀಗಳು ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಒಂದು ಸೆಕೆಂಡಿಗಿಂತ ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ನಾಶಪಡಿಸುತ್ತದೆ.",
  "home.about.body.internet":
    "ನೀವು ಮತ್ತು ನಿಮ್ಮ ಸಂಪರ್ಕ Bluetooth ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದ್ದಾಗ, {nostr} ರಿಲೇಗಳು ಇಂಟರ್ನೆಟ್ ಸೇತುವೆಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ ಮತ್ತು {nip17} ಮಾದರಿಯ ಗಿಫ್ಟ್-ರ್ಯಾಪ್ ಮಾಡಿದ ನೇರ ಸಂದೇಶಗಳನ್ನು ಬಳಸುತ್ತವೆ, ಆದ್ದರಿಂದ ನೀವಿಬ್ಬರೂ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದಾಗಲೆಲ್ಲಾ ಮೆಶ್ ಜಗತ್ತಿನಾದ್ಯಂತ ವಿಸ್ತರಿಸುತ್ತದೆ. {tor} ಬೆಂಬಲ iOS ಮತ್ತು Android ಎರಡರಲ್ಲೂ {arti} ಮೂಲಕ ಲಭ್ಯವಿದೆ, ಮತ್ತು Tor ಅನ್ನು ನಿರ್ಬಂಧಿಸುವ ನೆಟ್‌ವರ್ಕ್‌ಗಳಿಗಾಗಿ {obfs4}, {snowflake} ಮತ್ತು {webtunnel} ಬ್ರಿಡ್ಜ್‌ಗಳಿವೆ.",
  "home.about.optional.title": "Airhop ನಲ್ಲಿ ನೀವು ಆನ್ ಮಾಡಬಹುದಾದ ಐಚ್ಛಿಕ ವೈಶಿಷ್ಟ್ಯಗಳಿವೆ:",
  "home.about.optional.payments.label": "ಆಫ್‌ಲೈನ್ ಪಾವತಿಗಳು:",
  "home.about.optional.payments.body":
    "{cashu} {ecash} ಪ್ರೋಟೋಕಾಲ್ ಬಳಸಿ ಮೆಶ್ ಮೂಲಕ ಪಾವತಿಗಳನ್ನು ಕಳುಹಿಸಿ ಮತ್ತು ಸ್ವೀಕರಿಸಿ.",
  "home.about.body.compatible":
    "Airhop ವೈರ್ ಮಟ್ಟದಲ್ಲಿ bitchat ಜೊತೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ. ಒಂದೇ ಮೆಶ್‌ನಲ್ಲಿರುವ Airhop ಸಾಧನ ಮತ್ತು bitchat ಸಾಧನ ಪರಸ್ಪರರನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪತ್ತೆಹಚ್ಚುತ್ತವೆ ಮತ್ತು ಯಾವುದೇ ಕಾನ್ಫಿಗರೇಶನ್ ಇಲ್ಲದೆ ಸಂದೇಶಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಬಹುದು.",

  "home.situations.eyebrow": "ನಿಮಗೆ ಬೇಕಾದಾಗ",
  "home.situations.title": "ನೆಟ್‌ವರ್ಕ್ ಸ್ಥಗಿತಗೊಂಡ ದಿನಕ್ಕಾಗಿ.",
  "home.situations.sub":
    "ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳು, ಇಂಟರ್ನೆಟ್ ಸ್ಥಗಿತಗಳು, ಸಾಮೂಹಿಕ ಪ್ರತಿಭಟನೆಗಳು, ಅಥವಾ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿನ ಒಂದು ಸಾಮಾನ್ಯ ವಾರಾಂತ್ಯ.",
  "home.situations.disaster.label": "ವಿಕೋಪ",
  "home.situations.disaster.line":
    "ಟವರ್‌ಗಳು ಸ್ಥಗಿತಗೊಂಡಿವೆ. ಫಲಕದ ಮೇಲಿನ ಪ್ರಕಟಣೆ ಆ ದಾರಿಯಲ್ಲಿ ಹಾದುಹೋಗುವ ಎಲ್ಲರನ್ನೂ ತಲುಪುತ್ತದೆ.",
  "home.situations.offgrid.label": "ಆಫ್-ಗ್ರಿಡ್",
  "home.situations.offgrid.line":
    "ಚಾರಣದ ಎರಡನೇ ದಿನ. ಕೊನೆಯ ಸಿಗ್ನಲ್ ಬಾರ್ ನಿನ್ನೆಯೇ ಮಾಯವಾಯಿತು.",
  "home.situations.protest.label": "ಪ್ರತಿಭಟನೆ",
  "home.situations.protest.line":
    "ಕರಪತ್ರದ ಮೇಲಿನ QR ಕೋಡ್ ಮೆರವಣಿಗೆಗಾಗಿ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಚಾನೆಲ್ ತೆರೆಯುತ್ತದೆ.",
  "home.situations.festival.label": "ಉತ್ಸವ",
  "home.situations.festival.line":
    "ಮೈದಾನದಲ್ಲಿ ಸಿಗ್ನಲ್ ಇಲ್ಲ. ಸಂದೇಶಗಳು ಅಪರಿಚಿತರ ಫೋನ್‌ಗಳ ಮೂಲಕ ಹಾಪ್ ಆಗುತ್ತವೆ.",

  "home.showcase.eyebrow": "ಆ್ಯಪ್ ನೋಡಿ",
  "home.showcase.title": "ಸಾಮಾನ್ಯ ಮೆಸೆಂಜರ್, ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ.",
  "home.showcase.sub":
    "ಚಾಟ್‌ಗಳು, ಚಾನೆಲ್‌ಗಳು, ವಾಲೆಟ್ ಮತ್ತು ಗುರುತು. ಮೇಲ್ನೋಟಕ್ಕೆ ಪರಿಚಿತ, ಒಳಗೆ ಮೆಶ್ ಎಲ್ಲಾ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "home.showcase.mesh.title": "ಮೆಶ್",
  "home.showcase.mesh.caption":
    "ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಎಲ್ಲರೂ, ಎಷ್ಟು ಹತ್ತಿರದಲ್ಲಿದ್ದಾರೆ ಎಂಬುದರ ಪ್ರಕಾರ ಇರಿಸಲಾಗಿದೆ. ಯಾರನ್ನೂ ಮೊದಲು ಸೇರಿಸಬೇಕಾಗಿಲ್ಲ.",
  "home.showcase.mesh.alt":
    "Airhop ಆ್ಯಪ್‌ನ “ಮೆಶ್” ಸ್ಕ್ರೀನ್, ಸಿಗ್ನಲ್ ಸಾಮರ್ಥ್ಯದ ಪ್ರಕಾರ ರೇಡಾರ್‌ನಲ್ಲಿ ಇರಿಸಲಾದ ಸಮೀಪದ ನಾಲ್ಕು ಜನರನ್ನು ತೋರಿಸುತ್ತಿದೆ.",
  "home.showcase.chats.title": "ಚಾಟ್‌ಗಳು",
  "home.showcase.chats.caption":
    "ಸಾಮಾನ್ಯ ಸಂಭಾಷಣೆಗಳು. ಪ್ರತಿ ಸಂದೇಶವನ್ನು ಮುಂದಕ್ಕೆ ರವಾನಿಸುವ ಫೋನ್‌ಗಳು ಅದನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "home.showcase.chats.alt":
    "ವಿದ್ಯುತ್ ಕಡಿತದ ಸಮಯದಲ್ಲಿ Airhop ನಲ್ಲಿ ನಡೆದ ನೇರ ಸಂದೇಶ ಸಂಭಾಷಣೆ, ಮೂರು ಫೋನ್‌ಗಳ ಮೂಲಕ ರವಾನಿಸಲಾಗಿದೆ.",
  "home.showcase.channels.title": "ಚಾನೆಲ್‌ಗಳು",
  "home.showcase.channels.caption":
    "ಒಂದು ಬೀದಿಯಷ್ಟು ಚಿಕ್ಕ ಅಥವಾ ಒಂದು ಪ್ರದೇಶದಷ್ಟು ವಿಶಾಲವಾದ ಸಾರ್ವಜನಿಕ ರೂಮ್‌ಗಳು, ಅಲ್ಲಿರುವ ಯಾರಿಗೂ ಮುಕ್ತ.",
  "home.showcase.channels.alt":
    "Airhop ಆ್ಯಪ್‌ನ “ಚಾಟ್‌ಗಳು” ಸ್ಕ್ರೀನ್, ಬೀದಿ, ನೆರೆಹೊರೆ, ನಗರ ಮತ್ತು ಪ್ರದೇಶಕ್ಕೆ ಸೀಮಿತವಾದ ಸಾರ್ವಜನಿಕ ಚಾನೆಲ್‌ಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತಿದೆ.",
  "home.showcase.wallet.title": "ವಾಲೆಟ್",
  "home.showcase.wallet.caption":
    "ಯಾವುದೇ ಫೋನ್ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇಲ್ಲದೆಯೇ, ಪಕ್ಕದಲ್ಲಿರುವ ವ್ಯಕ್ತಿಗೆ Bluetooth ಮೂಲಕ ecash ನೀಡಿ.",
  "home.showcase.wallet.alt":
    "Airhop ಆ್ಯಪ್‌ನ ವಾಲೆಟ್ ಸ್ಕ್ರೀನ್, Bluetooth ಮೂಲಕ ಕಳುಹಿಸಬಹುದಾದ ecash ಬ್ಯಾಲೆನ್ಸ್ ಅನ್ನು ತೋರಿಸುತ್ತಿದೆ.",
  "home.showcase.identity.title": "ಗುರುತು",
  "home.showcase.identity.caption":
    "ಸೈನ್ ಅಪ್ ಇಲ್ಲ, ಫೋನ್ ಸಂಖ್ಯೆ ಇಲ್ಲ, ಇಮೇಲ್ ಇಲ್ಲ. ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುವ ಒಂದು ಕೀ ಅಷ್ಟೇ.",
  "home.showcase.identity.alt":
    "Airhop ಆ್ಯಪ್‌ನ ಪ್ರೊಫೈಲ್ ಸ್ಕ್ರೀನ್, ಖಾತೆ ಇಲ್ಲದೆ ಸಾಧನದಲ್ಲೇ ರಚಿಸಲಾದ ಗುರುತನ್ನು ತೋರಿಸುತ್ತಿದೆ.",

  "home.how.eyebrow": "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  "home.how.title": "ಮೆಶ್ ತಾನಾಗಿಯೇ ರೂಪುಗೊಳ್ಳುತ್ತದೆ.",
  "home.how.sub":
    "ಸಮೀಪದ ಸಾಧನಗಳು Bluetooth ಮೂಲಕ ತಾನೇ ಸರಿಪಡಿಸಿಕೊಳ್ಳುವ ಮೆಶ್ ರಚಿಸುತ್ತವೆ. ಇಂಟರ್ನೆಟ್ ಇದ್ದಾಗ, Nostr ರಿಲೇಗಳು ಅದನ್ನು ವಿಸ್ತರಿಸುತ್ತವೆ, ಯಾರ ನಿಯಂತ್ರಣದಲ್ಲೂ ಇಲ್ಲದ ಮೂಲಸೌಕರ್ಯದೊಂದಿಗೆ.",
  "home.how.discover.title": "ಪತ್ತೆಹಚ್ಚಿ",
  "home.how.discover.line":
    "Airhop ಅಥವಾ bitchat ಇರುವ ಫೋನ್‌ಗಳು Bluetooth ಮೂಲಕ ಪರಸ್ಪರರನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಂಡುಕೊಳ್ಳುತ್ತವೆ. ಪೇರಿಂಗ್ ಇಲ್ಲ, ಸೆಟಪ್ ಇಲ್ಲ.",
  "home.how.relay.title": "ರವಾನಿಸಿ",
  "home.how.relay.line":
    "ಸಂದೇಶ ಫೋನ್‌ನಿಂದ ಫೋನ್‌ಗೆ ಹಾಪ್ ಆಗುತ್ತದೆ, ಗರಿಷ್ಠ 7 ಹಾಪ್‌ವರೆಗೆ. ನಡುವಿನ ಫೋನ್‌ಗಳು ತಾವು ಕೊಂಡೊಯ್ಯುವುದನ್ನು ಎಂದಿಗೂ ನೋಡುವುದಿಲ್ಲ.",
  "home.how.reach.title": "ಇನ್ನೂ ದೂರ ತಲುಪಿ",
  "home.how.reach.line":
    "ಇಂಟರ್ನೆಟ್ ಇದ್ದಾಗ, Nostr ರಿಲೇಗಳು ಅದೇ ಸಂಭಾಷಣೆಯನ್ನು ಇನ್ನೂ ದೂರಕ್ಕೆ ಕೊಂಡೊಯ್ಯುತ್ತವೆ, ಬೇಕಿದ್ದರೆ Tor ಮೂಲಕ.",
  "home.how.diagram": "BLE ಮೆಶ್ · ಸ್ಥಳೀಯ ಪೀರ್-ಟು-ಪೀರ್ ನೆಟ್‌ವರ್ಕ್",
  "home.how.legend.node": "BLE ಮೆಶ್ ಸಾಧನ (ಆಫ್‌ಲೈನ್)",
  "home.how.legend.relay": "ಮಲ್ಟಿ-ಹಾಪ್ ರವಾನೆ (Noise XX ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿದೆ)",
  "home.how.legend.bitchat": "ಅದೇ ಮೆಶ್‌ನಲ್ಲಿ bitchat ಹೊಂದಾಣಿಕೆ",
  "home.how.legend.nostr": "Nostr ಸೇತುವೆ (ಆನ್‌ಲೈನ್ ಇದ್ದಾಗ, ಇಂಟರ್ನೆಟ್)",

  "home.map.aria": "Nostr ರಿಲೇಗಳ ಸ್ಥಳಗಳನ್ನು ತೋರಿಸುವ ವಿಶ್ವ ನಕ್ಷೆ",
  "home.map.summary": "Nostr ಸೇತುವೆ · {relays} · ವಿಶ್ವದಾದ್ಯಂತ {locations}",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "ಇದು ಏನು ಮಾಡುತ್ತದೆ",
  "home.features.title": "ಡೆಮೊ ಅಲ್ಲ, ನಿಜವಾದ ಮೆಸೆಂಜರ್.",
  "home.features.sub":
    "ಚಾಟ್, ಗುರುತು, ನೆಟ್‌ವರ್ಕಿಂಗ್ ಮತ್ತು ಹಣ. ಸಿಗ್ನಲ್ ಇಲ್ಲದೆ, ಖಾತೆ ಇಲ್ಲದೆ, ನಡುವೆ ಏನೂ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುವಂತೆ ಎಲ್ಲವನ್ನೂ ನಿರ್ಮಿಸಲಾಗಿದೆ.",

  "home.features.messaging.title": "ಸಂದೇಶ ವಿನಿಮಯ",
  "home.features.messaging.summary":
    "ಮೆಸೆಂಜರ್‌ನಲ್ಲಿರುವ ಎಲ್ಲವೂ, ಹಿಂದೆ ಯಾವುದೇ ಮೂಲಸೌಕರ್ಯವಿಲ್ಲದೆ.",
  "home.features.messaging.dms.name": "ಖಾಸಗಿ ನೇರ ಸಂದೇಶಗಳು",
  "home.features.messaging.dms.line":
    "ಎಂಡ್-ಟು-ಎಂಡ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗಿದೆ, ತಲುಪಿದ ಮತ್ತು ಓದಿದ ರಸೀದಿಗಳೊಂದಿಗೆ.",
  "home.features.messaging.groups.name": "ಖಾಸಗಿ ಚಾನೆಲ್‌ಗಳು ಮತ್ತು ಗುಂಪುಗಳು",
  "home.features.messaging.groups.line":
    "ರೂಮ್‌ಗೆ ಆಹ್ವಾನ ಲಿಂಕ್‌ಗಳು, ಅಥವಾ 64 ಜನರವರೆಗಿನ ಸಹಿ ಮಾಡಿದ ಪಟ್ಟಿ.",
  "home.features.messaging.location.name": "ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳು",
  "home.features.messaging.location.line":
    "ಒಂದು ಸ್ಥಳಕ್ಕೆ ಸೀಮಿತವಾದ ರೂಮ್‌ಗಳು, ಒಂದು ಬೀದಿಯಿಂದ ಪ್ರದೇಶದವರೆಗೆ.",
  "home.features.messaging.board.name": "ಪ್ರಕಟಣಾ ಫಲಕ",
  "home.features.messaging.board.line":
    "ಒಂದು ಪ್ರದೇಶಕ್ಕೆ 7 ದಿನಗಳವರೆಗೆ ಪಿನ್ ಮಾಡಿದ ಪ್ರಕಟಣೆಗಳು.",
  "home.features.messaging.files.name": "ಫೋಟೋಗಳು, ವೀಡಿಯೊ ಮತ್ತು ಫೈಲ್‌ಗಳು",
  "home.features.messaging.files.line":
    "ಯಾವುದೇ ಫಾರ್ಮ್ಯಾಟ್, 1 MiB ವರೆಗೆ, ಸಿಗ್ನಲ್ ಅಗತ್ಯವಿಲ್ಲ.",
  "home.features.messaging.notes.name": "ಧ್ವನಿ ಸಂದೇಶಗಳು",
  "home.features.messaging.notes.line":
    "ರೆಕಾರ್ಡ್ ಮಾಡಿದ ಆಡಿಯೊ, ದಾರಿ ವಿವರಿಸಿ ಟೈಪ್ ಮಾಡುವುದಕ್ಕಿಂತ ವೇಗ.",
  "home.features.messaging.voice.name": "ನೇರ ಧ್ವನಿ ಮತ್ತು ವೀಡಿಯೊ",
  "home.features.messaging.voice.line":
    "ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ, ಅಥವಾ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಯಾರಿಗಾದರೂ ನೇರ ವೀಡಿಯೊ ಪ್ರಸಾರ ಮಾಡಿ.",
  "home.features.messaging.ring.name": "ಗಂಟೆ",
  "home.features.messaging.ring.line":
    "ಸಮೀಪದ ಸಂಪರ್ಕದ ಫೋನ್‌ನಲ್ಲಿ ಗಂಟೆ ಬಾರಿಸಿ, ಅವರು ತಮ್ಮ ಸಂದೇಶಗಳನ್ನು ನೋಡುವಂತೆ.",
  "home.features.messaging.forward.name": "ಸಂಗ್ರಹಿಸಿ ರವಾನಿಸುವಿಕೆ",
  "home.features.messaging.forward.line":
    "ಮುದ್ರೆಯೊತ್ತಿದ ಸಂದೇಶವನ್ನು, ಅವರನ್ನು ತಲುಪುವವರೆಗೆ ಸಮೀಪದ ಫೋನ್ ಕೊಂಡೊಯ್ಯುತ್ತದೆ.",

  "home.features.identity.title": "ಗುರುತು",
  "home.features.identity.summary": "ನೋಂದಾಯಿಸಲು ಏನೂ ಇಲ್ಲ, ವಶಪಡಿಸಿಕೊಳ್ಳಲು ಏನೂ ಇಲ್ಲ.",
  "home.features.identity.keys.name": "ಕೀ ಜೋಡಿ ಗುರುತು",
  "home.features.identity.keys.line":
    "ಈ ಫೋನ್‌ನಲ್ಲೇ ರಚಿಸಲಾಗಿದೆ, OS ಕೀಚೈನ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.",
  "home.features.identity.names.name": "ಓದಲು ಸುಲಭವಾದ ಹೆಸರುಗಳು",
  "home.features.identity.names.line":
    "ನಿಮ್ಮ ಕೀಯಿಂದ ಪಡೆಯಲಾಗಿದೆ, ಎಂದಿಗೂ ಆಯ್ಕೆ ಮಾಡಿದ್ದಲ್ಲ ಅಥವಾ ನೋಂದಾಯಿಸಿದ್ದಲ್ಲ.",
  "home.features.identity.qr.name": "QR ಸಂಪರ್ಕಗಳು",
  "home.features.identity.qr.line":
    "ಒಂದು ಸ್ಕ್ಯಾನ್ ಅವರ ಹೆಸರನ್ನು ಮಾತ್ರವಲ್ಲ, ಅವರ ಕೀಗಳನ್ನೂ ತರುತ್ತದೆ.",
  "home.features.identity.forward.name": "ಫಾರ್ವರ್ಡ್ ಸೀಕ್ರೆಸಿ",
  "home.features.identity.forward.line":
    "ಸೋರಿಕೆಯಾದ ಕೀ ಹಿಂದಿನ ಸಂದೇಶಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "home.features.identity.move.name": "ಹೊಸ ಫೋನ್‌ಗೆ ವರ್ಗಾವಣೆ",
  "home.features.identity.move.line":
    "ಚಾಟ್‌ಗಳು ಮತ್ತು ವಾಲೆಟ್ ವರ್ಗಾವಣೆಯಾಗುತ್ತವೆ, ನಂತರ ಹಳೆಯ ಫೋನ್ ತಾನಾಗಿಯೇ ಪೂರ್ತಿ ಅಳಿಸಿಕೊಳ್ಳುತ್ತದೆ.",
  "home.features.identity.panic.name": "ತುರ್ತು ಅಳಿಸುವಿಕೆ",
  "home.features.identity.panic.line":
    "ಪ್ರತಿ ಕೀ ಮತ್ತು ಸಂದೇಶ ಒಂದು ಸೆಕೆಂಡಿಗಿಂತ ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ನಾಶ.",

  "home.features.networking.title": "ನೆಟ್‌ವರ್ಕಿಂಗ್",
  "home.features.networking.summary": "ಫೋನ್‌ಗಳೇ ನೆಟ್‌ವರ್ಕ್.",
  "home.features.networking.mesh.name": "Bluetooth ಮೆಶ್",
  "home.features.networking.mesh.line":
    "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ, ರೂಟರ್ ಇಲ್ಲ, ಜನರ ಬಳಿ ಈಗಾಗಲೇ ಇರುವ ಫೋನ್‌ಗಳಲ್ಲೇ.",
  "home.features.networking.hops.name": "ಮಲ್ಟಿ-ಹಾಪ್ ರವಾನೆ",
  "home.features.networking.hops.line":
    "ಪ್ರತಿ ಫೋನ್ ಸಂದೇಶಗಳನ್ನು ಮುಂದಕ್ಕೆ ರವಾನಿಸುತ್ತದೆ, ಗರಿಷ್ಠ 7 ಹಾಪ್‌ವರೆಗೆ.",
  "home.features.networking.wifi.name": "Wi-Fi ವೇಗದ ಮಾರ್ಗ",
  "home.features.networking.wifi.line":
    "ಎರಡು Android ಅಥವಾ ಎರಡು iPhone ನಡುವೆ ವೇಗವಾದ ವರ್ಗಾವಣೆ.",
  "home.features.networking.lan.name": "ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್",
  "home.features.networking.lan.line":
    "ಹಂಚಿಕೊಂಡ Wi-Fi ಅಥವಾ ಹಾಟ್‌ಸ್ಪಾಟ್, iPhone ಮತ್ತು Android ಒಟ್ಟಿಗೆ.",
  "home.features.networking.bridge.name": "ಮೆಶ್ ಸೇತುವೆ",
  "home.features.networking.bridge.line":
    "ನಿಮ್ಮ ಸಾರ್ವಜನಿಕ ಚಾಟ್ ಅನ್ನು ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿನ ಗುಂಪಿನೊಂದಿಗೆ ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಜೋಡಿಸುತ್ತದೆ.",
  "home.features.networking.bitchat.name": "bitchat ಹೊಂದಾಣಿಕೆ",
  "home.features.networking.bitchat.line":
    "ಯಾವುದೇ ಸೆಟಪ್ ಇಲ್ಲದೆ ಎರಡೂ ಆ್ಯಪ್‌ಗಳು ಒಂದೇ ಮೆಶ್ ಸೇರುತ್ತವೆ.",

  "home.features.internet.title": "ಇಂಟರ್ನೆಟ್",
  "home.features.internet.summary": "ಒಂದು ವಿಸ್ತರಣೆ, ಎಂದಿಗೂ ಕಡ್ಡಾಯವಲ್ಲ.",
  "home.features.internet.nostr.name": "Nostr ಪರ್ಯಾಯ",
  "home.features.internet.nostr.line":
    "ನೇರ ಸಂದೇಶಗಳು ಮತ್ತು ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳು ರೇಡಿಯೊ ವ್ಯಾಪ್ತಿಯಾಚೆಗೂ ಮುಂದುವರಿಯುತ್ತವೆ.",
  "home.features.internet.relays.name": "ಜಿಯೋ-ರಿಲೇ ಪತ್ತೆ",
  "home.features.internet.relays.line":
    "300+ ಸ್ವತಂತ್ರ ಸಾರ್ವಜನಿಕ ರಿಲೇಗಳು, ಅವುಗಳಲ್ಲಿ ಯಾವುದೂ ನಮ್ಮದಲ್ಲ.",
  "home.features.internet.gateway.name": "ಇಂಟರ್ನೆಟ್ ಗೇಟ್‌ವೇ",
  "home.features.internet.gateway.line":
    "ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ, ಇದರಿಂದ ಸಮೀಪದ ಆಫ್‌ಲೈನ್ ಫೋನ್ ಸ್ಥಳ ಚಾನೆಲ್‌ಗಳನ್ನು ತಲುಪುತ್ತದೆ.",
  "home.features.internet.tor.name": "Tor ಏಕೀಕರಣ",
  "home.features.internet.tor.line":
    "ಎರಡೂ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳಲ್ಲಿ Tor ಮೂಲಕ, ಆದ್ದರಿಂದ ರಿಲೇಗಳು ನಿಮ್ಮ IP ಅನ್ನು ಎಂದಿಗೂ ನೋಡುವುದಿಲ್ಲ.",

  "home.features.optional.title": "ಐಚ್ಛಿಕ",
  "home.features.optional.summary": "ಡೀಫಾಲ್ಟ್ ಆಗಿ ಆಫ್. ನಿಮಗೆ ಬೇಕಾದಾಗ ಆನ್.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "ಯಾವುದೇ ಫೋನ್ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇಲ್ಲದೆಯೇ ಪಕ್ಕದ ವ್ಯಕ್ತಿಗೆ ಪಾವತಿಸಿ.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Lightning ನೆಟ್‌ವರ್ಕ್ ಮೂಲಕ ಬಿಟ್‌ಕಾಯಿನ್‌ನಲ್ಲಿ ಟಾಪ್ ಅಪ್ ಮಾಡಿ ಅಥವಾ ನಗದಾಗಿ ಹಿಂಪಡೆಯಿರಿ.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Nostr ಸಂಪರ್ಕಕ್ಕೆ ಪಾವತಿಸಿ, ಅವರ ಕೀಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವರು ಮಾತ್ರ ಖರ್ಚು ಮಾಡಬಹುದು.",
  "home.features.optional.recovery.name": "ವಾಲೆಟ್ ಮರುಪಡೆಯುವಿಕೆ",
  "home.features.optional.recovery.line":
    "12 ಪದಗಳು ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಬ್ಯಾಲೆನ್ಸ್ ಅನ್ನು ಮರಳಿ ತರುತ್ತವೆ.",

  "home.compare.eyebrow": "ಹೋಲಿಕೆ",
  "home.compare.title": "ಆಫ್‌ಲೈನ್, ಹೆಚ್ಚುವರಿ ಹಾರ್ಡ್‌ವೇರ್ ಇಲ್ಲದೆ, ಮತ್ತು ಮುಕ್ತ.",
  "home.compare.sub":
    "ಇಲ್ಲಿರುವ ಪ್ರತಿ ಆ್ಯಪ್ ಯಾವುದೋ ಒಂದರಲ್ಲಿ ಉತ್ತಮ. ನೆಟ್‌ವರ್ಕ್ ಕೆಲಸ ಮಾಡದಿದ್ದಾಗಲೂ ಅವುಗಳಲ್ಲಿ ಕೆಲವು ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "home.compare.col.project": "ಪ್ರಾಜೆಕ್ಟ್",
  "home.compare.col.transport": "ಸಂವಹನ ಮಾರ್ಗ",
  "home.compare.col.encryption": "ಎನ್‌ಕ್ರಿಪ್ಶನ್",
  "home.compare.col.offline": "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ",
  "home.compare.col.hardware_free": "ಹಾರ್ಡ್‌ವೇರ್ ಬೇಕಿಲ್ಲ",
  "home.compare.col.open_source": "ಓಪನ್ ಸೋರ್ಸ್",
  "home.compare.mark.yes": "ಹೌದು",
  "home.compare.mark.no": "ಇಲ್ಲ",
  "home.compare.mark.partial": "ಭಾಗಶಃ, ಕ್ಲೈಂಟ್‌ಗಳು ಓಪನ್ ಸೋರ್ಸ್, ಸರ್ವರ್‌ಗಳು ಅಲ್ಲ",
  "home.compare.mark.partial_hint": "ಕ್ಲೈಂಟ್‌ಗಳು ಓಪನ್ ಸೋರ್ಸ್, ಸರ್ವರ್‌ಗಳು ಅಲ್ಲ",
  "home.compare.transport.servers": "ಕೇಂದ್ರೀಕೃತ ಸರ್ವರ್‌ಗಳು",
  "home.compare.transport.onion": "ಆನಿಯನ್ ರೂಟಿಂಗ್ (ಸೇವಾ ನೋಡ್‌ಗಳು)",
  "home.compare.transport.nostr": "Nostr ರಿಲೇಗಳು",
  "home.compare.transport.lora": "LoRa ರೇಡಿಯೊ",
  "home.compare.transport.sub_ghz": "ಸ್ವಾಮ್ಯದ ಸಬ್-GHz ರೇಡಿಯೊ",

  "home.explore.eyebrow": "ಮುಕ್ತ ಮತ್ತು ಪ್ರಾಮಾಣಿಕ",
  "home.explore.title": "ಇಲ್ಲಿನ ಪ್ರತಿ ಹೇಳಿಕೆಯನ್ನೂ ಪರಿಶೀಲಿಸಬಹುದು.",
  "home.explore.sub":
    "ಕೋಡ್, ಪ್ರೋಟೋಕಾಲ್ ಮತ್ತು ಯೋಜನೆಗಳು ಸಾರ್ವಜನಿಕವಾಗಿವೆ. ಮಿತಿಗಳೂ ಹಾಗೆಯೇ. ನಮ್ಮ ಮಾತನ್ನು ನಂಬುವ ಮೊದಲು ನೀವೇ ಪರಿಶೀಲಿಸಿ.",
  "home.explore.audit.chip": "ಆಡಿಟ್ ಬಾಕಿ ಇದೆ",
  "home.explore.audit.headline": "Airhop ಗೆ ಇನ್ನೂ ಬಾಹ್ಯ ಭದ್ರತಾ ಆಡಿಟ್ ಆಗಿಲ್ಲ.",
  "home.explore.audit.body":
    "{headline} ಎಲ್ಲಾ ಕೋಡ್ ಅನ್ನು ಬಿಡುಗಡೆಗೆ ಮೊದಲು ವೈಯಕ್ತಿಕವಾಗಿ ಪರಿಶೀಲಿಸಿ {review} ಮೂಲಕ ಹಾಯಿಸಲಾಗುತ್ತದೆ, ಮತ್ತು ಇದು ಬಳಸುವ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಲೈಬ್ರರಿಯನ್ನು Cure53 ಆಡಿಟ್ ಮಾಡಿದೆ, ಆದರೆ ಅದು ಆ್ಯಪ್‌ನ ಔಪಚಾರಿಕ ಆಡಿಟ್‌ಗೆ ಪರ್ಯಾಯವಲ್ಲ. {version} ಗಾಗಿ ಒಂದು ಆಡಿಟ್ ಯೋಜಿಸಲಾಗಿದೆ. ಅಲ್ಲಿಯವರೆಗೆ ಸೂಕ್ಷ್ಮ ಬಳಕೆಗಳಿಗೆ ಇದನ್ನು ಅವಲಂಬಿಸಬೇಡಿ.",
  "home.explore.audit.link.review": "ಭದ್ರತಾ ಪರಿಶೀಲನಾ ಏಜೆಂಟ್",
  "home.explore.source.title": "ಮೂಲ ಕೋಡ್",
  "home.explore.source.desc":
    "ಎಲ್ಲವೂ MIT ಅಡಿಯಲ್ಲಿ GitHub ನಲ್ಲಿ. ಇಶ್ಯೂಗಳು, ಪುಲ್ ರಿಕ್ವೆಸ್ಟ್‌ಗಳು ಮತ್ತು ಚರ್ಚೆಗಳು ಮುಕ್ತವಾಗಿವೆ.",
  "home.explore.protocol.title": "ಪ್ರೋಟೋಕಾಲ್ ವಿವರಣೆ",
  "home.explore.protocol.desc":
    "ನಿಖರವಾದ ವೈರ್ ಫಾರ್ಮ್ಯಾಟ್, BLE UUID ಗಳು ಮತ್ತು ಸ್ಥಿರಾಂಕಗಳು, bitchat ಜೊತೆ ಹಂಚಿಕೊಂಡಿರುವುದು.",
  "home.explore.architecture.title": "ಆರ್ಕಿಟೆಕ್ಚರ್",
  "home.explore.architecture.desc":
    "ಕಳುಹಿಸಿ ಒತ್ತಿದಾಗಿನಿಂದ ರೇಡಿಯೊದಲ್ಲಿನ ಬೈಟ್‌ಗಳವರೆಗೆ, ಸಂಪೂರ್ಣ ತಾಂತ್ರಿಕ ವಿವರಣೆ.",
  "home.explore.roadmap.title": "ರೋಡ್‌ಮ್ಯಾಪ್",
  "home.explore.roadmap.desc":
    "v0.5.0 ರಿಂದ v2.0.0 ವರೆಗಿನ ಆವೃತ್ತಿ ಗುರಿಗಳು, ಯೋಜಿತ ಆಡಿಟ್ ಸೇರಿದಂತೆ.",
  "home.explore.vision.title": "ದೃಷ್ಟಿಕೋನ",
  "home.explore.vision.desc": "Airhop ಏಕೆ ಇದೆ, ಮತ್ತು ಒತ್ತಡದಲ್ಲೂ ಬದಲಾಗದ ತತ್ವಗಳು.",
  "home.explore.brand.title": "ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್",
  "home.explore.brand.desc":
    "ಪಿಕ್ಸೆಲ್ ಹಕ್ಕಿ, ಬಣ್ಣ ಮತ್ತು ಅಕ್ಷರ ಶೈಲಿಯ ಟೋಕನ್‌ಗಳು, ಪತ್ರಿಕಾ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ಪ್ರಮಾಣಿತ ಪಠ್ಯ.",

  "home.contribute.eyebrow": "ಈ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಬೆಂಬಲಿಸಿ",
  "home.contribute.title": "ಸ್ವತಂತ್ರ, ಮತ್ತು ಮುಕ್ತವಾಗಿ.",
  "home.contribute.sub":
    "ಹೂಡಿಕೆದಾರರಿಲ್ಲ, ಜಾಹೀರಾತುಗಳಿಲ್ಲ, ಪಾವತಿಸುವ ಶ್ರೇಣಿ ಇಲ್ಲ. ಹೇಗಿದ್ದರೂ ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವೂ ಉಚಿತವಾಗಿಯೇ ಇರುತ್ತದೆ, ಮತ್ತು ಇದನ್ನು ಉಪಯುಕ್ತವೆಂದು ಕಂಡುಕೊಳ್ಳುವ ಜನರೇ ಈ ಕೆಲಸಕ್ಕೆ ಹಣ ನೀಡುತ್ತಾರೆ.",
  "home.contribute.sponsor.donate": "ಒಮ್ಮೆ ದೇಣಿಗೆ ನೀಡಿ",
  "home.contribute.sponsor.github": "GitHub ನಲ್ಲಿ ಪ್ರಾಯೋಜಿಸಿ",

  "page.architecture.eyebrow": "ದಾಖಲಾತಿ",
  "page.architecture.title": "ಆರ್ಕಿಟೆಕ್ಚರ್",
  "page.architecture.toc": "ಈ ಪುಟದಲ್ಲಿ",

  "page.blog.title": "ಬ್ಲಾಗ್",
  "page.blog.meta": "ನೆಟ್‌ವರ್ಕ್, ಎನ್‌ಕ್ರಿಪ್ಶನ್, ಆಫ್‌ಲೈನ್ ಪಾವತಿಗಳು ಮತ್ತು ರೇಡಿಯೊ ಕುರಿತ ಲೇಖನಗಳು.",
  "page.blog.back": "ಬ್ಲಾಗ್‌ಗೆ ಹಿಂತಿರುಗಿ",

  "page.faq.eyebrow": "FAQ",
  "page.faq.title": "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
  "page.faq.meta": "Airhop ಕುರಿತು ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು.",
  "page.faq.contact":
    "ಇಲ್ಲಿ ಉತ್ತರ ಸಿಗದ ಪ್ರಶ್ನೆಗಳನ್ನು {email} ವಿಳಾಸಕ್ಕೆ ಕಳುಹಿಸಬಹುದು ಅಥವಾ {github} ನಲ್ಲಿ ಚರ್ಚೆ ತೆರೆದು ಕೇಳಬಹುದು.",

  "page.brand.eyebrow": "ಬ್ರ್ಯಾಂಡ್",
  "page.brand.title": "ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್",
  "page.brand.meta":
    "ಲೇಖನ, ಸ್ಟೋರ್ ಪಟ್ಟಿ, ಭಾಷಣ ಅಥವಾ README ನಲ್ಲಿ Airhop ಅನ್ನು ಬಳಸಲು ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ನಿಯಮಗಳು. ಉಲ್ಲೇಖ ಮತ್ತು ಪತ್ರಿಕಾ ಬಳಕೆಗೆ ಉಚಿತ.",

  "page.legal.eyebrow": "ಕಾನೂನು",
  "page.privacy.title": "ಗೌಪ್ಯತಾ ನೀತಿ",
  "page.terms.title": "ಸೇವಾ ನಿಯಮಗಳು",

  "page.notfound.title": "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ",
  "page.notfound.body": "ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ ಅಥವಾ ಅದನ್ನು ಸರಿಸಲಾಗಿದೆ.",

  "page.english_only": "ಈ ಪುಟ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.",

  "seo.breadcrumb.home": "ಮುಖಪುಟ",

  "seo.home.title": "Airhop — ಖಾಸಗಿ, ಆಫ್‌ಲೈನ್-ಮೊದಲ ಮೆಸೆಂಜರ್",
  "seo.home.description":
    "iOS ಮತ್ತು Android ಗಾಗಿ ಖಾಸಗಿ ಪೀರ್-ಟು-ಪೀರ್ ಸಂದೇಶ ವಿನಿಮಯ. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ, ಸರ್ವರ್‌ಗಳಿಲ್ಲ, ಖಾತೆಗಳಿಲ್ಲ. ಎಲ್ಲಿ ಬೇಕಾದರೂ Bluetooth ಮೆಶ್ ಮೂಲಕ ಸಂವಹನ ನಡೆಸಿ.",

  "seo.architecture.title": "ಆರ್ಕಿಟೆಕ್ಚರ್ — Airhop",
  "seo.architecture.description":
    "Airhop ಮೇಲಿನಿಂದ ಕೆಳಗಿನವರೆಗೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಗುರುತು, ಸಂವಹನ ಮಾರ್ಗದ ಆಯ್ಕೆ, Bluetooth ಮೆಶ್, ಎನ್‌ಕ್ರಿಪ್ಶನ್, ಇಂಟರ್ನೆಟ್ ಪದರ, Tor, ಆಫ್‌ಲೈನ್ ecash ಮತ್ತು bitchat ಹೊಂದಾಣಿಕೆಯ ವೈರ್ ಫಾರ್ಮ್ಯಾಟ್.",
  "seo.architecture.breadcrumb": "ಆರ್ಕಿಟೆಕ್ಚರ್",
  "seo.architecture.headline": "Airhop ಆರ್ಕಿಟೆಕ್ಚರ್",
  "seo.architecture.summary":
    "Airhop ನ ಸಂಪೂರ್ಣ ತಾಂತ್ರಿಕ ವಿವರಣೆ: ಗುರುತು, ಸಂವಹನ ಮಾರ್ಗಗಳು, Bluetooth ಮೆಶ್, ಎನ್‌ಕ್ರಿಪ್ಶನ್, Nostr ಇಂಟರ್ನೆಟ್ ಪದರ, Tor, Cashu ವಾಲೆಟ್ ಮತ್ತು ವೈರ್ ಫಾರ್ಮ್ಯಾಟ್.",

  "seo.blog.title": "ಬ್ಲಾಗ್ — Airhop",
  "seo.faq.title": "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು — Airhop",
  "seo.faq.description":
    "Airhop ನ Bluetooth ಮೆಶ್ ಸಂದೇಶ ವಿನಿಮಯ, ಎನ್‌ಕ್ರಿಪ್ಶನ್, ಆಫ್‌ಲೈನ್ ಪಾವತಿಗಳು, Nostr ಇಂಟರ್ನೆಟ್ ಪದರ ಮತ್ತು bitchat ಹೊಂದಾಣಿಕೆ ಕುರಿತು ಉತ್ತರಗಳು.",
  "seo.faq.breadcrumb": "FAQ",

  "seo.brand.title": "ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್ — Airhop",
  "seo.brand.description":
    "Airhop ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್: ಪಿಕ್ಸೆಲ್ ಹಕ್ಕಿ ಚಿಹ್ನೆ, ವರ್ಡ್‌ಮಾರ್ಕ್, ಬಣ್ಣ ಮತ್ತು ಅಕ್ಷರ ಶೈಲಿಯ ಟೋಕನ್‌ಗಳು, ಪತ್ರಿಕಾ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ಪ್ರಮಾಣಿತ ಪಠ್ಯ.",
  "seo.brand.breadcrumb": "ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್",

  "seo.privacy.title": "ಗೌಪ್ಯತಾ ನೀತಿ — Airhop",
  "seo.privacy.description":
    "Airhop ಡೇಟಾವನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸುತ್ತದೆ: ಖಾತೆಗಳಿಲ್ಲ, ಸರ್ವರ್‌ಗಳಿಲ್ಲ, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ. ನಿಮ್ಮ ಗುರುತು ಮತ್ತು ಸಂದೇಶಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತವೆ.",
  "seo.privacy.breadcrumb": "ಗೌಪ್ಯತಾ ನೀತಿ",

  "seo.terms.title": "ಸೇವಾ ನಿಯಮಗಳು — Airhop",
  "seo.terms.description": "Airhop ಆ್ಯಪ್ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಗೆ ಅನ್ವಯವಾಗುವ ನಿಯಮಗಳು.",
  "seo.terms.breadcrumb": "ಸೇವಾ ನಿಯಮಗಳು",

  "seo.notfound.title": "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ — Airhop",
  "seo.notfound.description":
    "ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ ಅಥವಾ ಅದನ್ನು ಸರಿಸಲಾಗಿದೆ.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} ರಿಲೇ",
    other: "{count} ರಿಲೇಗಳು",
  },
  "home.map.locations": {
    one: "{count} ಸ್ಥಳ",
    other: "{count} ಸ್ಥಳಗಳು",
  },
};

export const locale: Locale = { strings, plurals };

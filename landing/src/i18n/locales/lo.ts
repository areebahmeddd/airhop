import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "ກັບໄປໜ້າຫຼັກ",
  "common.last_updated": "ອັບເດດລ່າສຸດ: {date}",
  "common.swipe": "ປັດເພື່ອສຳຫຼວດ",

  "nav.aria": "ຫຼັກ",
  "nav.home": "ໜ້າຫຼັກ Airhop",
  "nav.skip": "ຂ້າມໄປຫາເນື້ອຫາ",
  "nav.architecture": "ສະຖາປັດຕະຍະກຳ",
  "nav.whitepaper": "ເອກະສານປົກຂາວ",
  "nav.faq": "ຄຳຖາມທີ່ພົບເລື້ອຍ",

  "footer.aria": "ສ່ວນທ້າຍ",
  "footer.tagline": "ການສື່ສານເມຊແບບສ່ວນຕົວ",
  "footer.group.download": "ດາວໂຫຼດ",
  "footer.group.resources": "ແຫຼ່ງຂໍ້ມູນ",
  "footer.group.social": "ສັງຄົມອອນລາຍ",
  "footer.group.legal": "ກົດໝາຍ",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ສະຖາປັດຕະຍະກຳ",
  "footer.link.brand": "ຊຸດແບຣນ",
  "footer.link.blog": "ບລັອກ",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "ເງື່ອນໄຂການໃຫ້ບໍລິການ",
  "footer.link.privacy": "ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",
  "footer.link.license": "ໃບອະນຸຍາດໂຄງການ",
  "footer.credit": "© ສ້າງດ້ວຍ {heart} ໂດຍ {author}",

  "settings.language.label": "ພາສາ",
  "settings.language.suggestion": "ເບິ່ງໜ້ານີ້ເປັນພາສາລາວ",
  "settings.language.dismiss": "ປິດ",
  "settings.theme.group": "ຮູບແບບສີ",
  "settings.theme.light": "ຮູບແບບສີສະຫວ່າງ",
  "settings.theme.dark": "ຮູບແບບສີມືດ",

  "home.hero.release": "ເວີຊັນລ່າສຸດ",
  "home.hero.title": "ການສົ່ງຂໍ້ຄວາມທີ່ໃຊ້ໄດ້ໂດຍບໍ່ຕ້ອງມີອິນເຕີເນັດ",
  "home.hero.body":
    "ໂທລະສັບທີ່ຢູ່ໃກ້ກັນຈະສ້າງເຄືອຂ່າຍເມຊຜ່ານ Bluetooth ແລະ ສົ່ງຜ່ານຂໍ້ຄວາມຂອງທ່ານ ໂດຍເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ {no_servers}, {no_accounts}, {no_tracking}",
  "home.hero.body.no_servers": "ບໍ່ມີເຊີບເວີ",
  "home.hero.body.no_accounts": "ບໍ່ມີບັນຊີ",
  "home.hero.body.no_tracking": "ບໍ່ມີການຕິດຕາມ",
  "home.hero.download": "ດາວໂຫຼດແອັບ",
  "home.hero.group.mobile": "ມືຖື",
  "home.hero.group.other": "ອື່ນໆ",
  "home.hero.option.zapstore": "ລົງລາຍເຊັນໃນ Nostr",
  "home.hero.option.apk": "ດາວໂຫຼດໂດຍກົງ",
  "home.hero.option.soon": "ໄວໆນີ້",
  "home.hero.option.relay": "ເຄື່ອງສົ່ງຜ່ານ",
  "home.hero.badges": "ໃບອະນຸຍາດ MIT · ຟຣີ ແລະ ໂອເພັນຊອດ · ໃຊ້ຮ່ວມກັບ bitchat ໄດ້",

  "home.about.eyebrow": "Airhop ແມ່ນຫຍັງ",
  "home.about.title": "ແອັບສ່ວນໃຫຍ່ເພິ່ງພາເຊີບເວີສູນກາງ",
  "home.about.sub":
    "ເຊີບເວີອາດຖືກສອດແນມ, ຖືກປິດ ຫຼື ຖືກບລັອກໄດ້ Airhop ບໍ່ມີເຊີບເວີ ຈຶ່ງບໍ່ມີບໍລິສັດໃຫ້ກົດດັນ ແລະ ບໍ່ມີບໍລິການໃຫ້ປິດ",
  "home.about.card": "ພາບລວມທາງເທັກນິກ",
  "home.about.link.mesh": "ເຄືອຂ່າຍເມຊ Bluetooth Low Energy",
  "home.about.link.wire_protocol": "ໂປຣໂຕຄໍການສື່ສານ",
  "home.about.link.security_model": "ຮູບແບບຄວາມປອດໄພ",
  "home.about.body.built":
    "Airhop ເປັນແອັບໂອເພັນຊອດທີ່ໃຊ້ໄດ້ຫຼາຍແພລດຟອມ ເພື່ອສົ່ງຂໍ້ຄວາມເຂົ້າລະຫັດຈາກອຸປະກອນຫາອຸປະກອນຜ່ານ {mesh} ສ້າງຂຶ້ນເທິງພື້ນຖານຂອງ {bitchat} ໂດຍນຳໃຊ້ {wire_protocol} ແລະ {security_model}ຂອງມັນຄືນ ມັນເຮັດວຽກໄດ້ໂດຍບໍ່ຕ້ອງເຊື່ອມຕໍ່ອິນເຕີເນັດເລີຍ ແລະ ຂໍ້ຄວາມຈະຖືກສົ່ງຜ່ານອຸປະກອນທີ່ຢູ່ໃກ້ຄຽງໂດຍອັດຕະໂນມັດ (ປະມານ 30 ຫາ 50 ແມັດຕໍ່ທອດໃນອາຄານ, ໄກກວ່ານັ້ນໃນທີ່ໂລ່ງ) ສູງສຸດ 7 ທອດ",
  "home.about.body.identity":
    "ຕົວຕົນຂອງທ່ານແມ່ນຄູ່ກະແຈ {ed25519} ທີ່ສ້າງຂຶ້ນໃນອຸປະກອນຂອງທ່ານ ແລະ ເກັບໄວ້ໃນ {ios_keychain} ຫຼື {android_keystore} ບໍ່ມີບັນຊີ, ບໍ່ມີການລົງທະບຽນ ແລະ ບໍ່ມີຫຍັງແຕະຕ້ອງເຊີບເວີໃດໆ ດັ່ງນັ້ນເມື່ອລຶບແອັບ ກໍຈະບໍ່ເຫຼືອຫຍັງທີ່ໂຍງກັບມາຫາທ່ານ",
  "home.about.body.crypto":
    "ທຸກເຊດຊັນໃຊ້ໂປຣໂຕຄໍ {noise} ສຳລັບການຈັບມືທີ່ຢືນຢັນຕົວຕົນ ຂໍ້ຄວາມໂດຍກົງແບບສົດໃຊ້ອັລກໍຣິທຶມ {ratchet} ດັ່ງນັ້ນກະແຈທີ່ຮົ່ວໄຫຼໃນພາຍຫຼັງຈະເປີດຂໍ້ຄວາມທີ່ສົ່ງໄປແລ້ວບໍ່ໄດ້ ການລ້າງສຸກເສີນຈະທຳລາຍກະແຈ ແລະ ຂໍ້ຄວາມທັງໝົດພາຍໃນບໍ່ເຖິງໜຶ່ງວິນາທີ",
  "home.about.body.internet":
    "ເມື່ອທ່ານ ແລະ ຜູ້ຕິດຕໍ່ຢູ່ນອກໄລຍະ Bluetooth ຣີເລ {nostr} ຈະເປັນຂົວຜ່ານອິນເຕີເນັດ ໂດຍໃຊ້ຂໍ້ຄວາມໂດຍກົງທີ່ຫໍ່ແບບ gift wrap ຕາມ {nip17} ເມຊຈຶ່ງຂະຫຍາຍໄປທົ່ວໂລກທຸກຄັ້ງທີ່ທັງສອງຝ່າຍອອນລາຍ ມີການຮອງຮັບ {tor} ທັງໃນ iOS ແລະ Android ໂດຍໃຊ້ {arti} ພ້ອມຂົວ {obfs4}, {snowflake} ແລະ {webtunnel} ສຳລັບເຄືອຂ່າຍທີ່ບລັອກ Tor",
  "home.about.optional.title": "Airhop ມີຄຸນສົມບັດທາງເລືອກທີ່ທ່ານເປີດໃຊ້ໄດ້:",
  "home.about.optional.payments.label": "ການຈ່າຍເງິນແບບອອບລາຍ:",
  "home.about.optional.payments.body":
    "ສົ່ງ ແລະ ຮັບການຈ່າຍເງິນຜ່ານເມຊ ໂດຍໃຊ້ໂປຣໂຕຄໍ {cashu} {ecash}",
  "home.about.body.compatible":
    "Airhop ເຂົ້າກັນໄດ້ກັບ bitchat ໃນລະດັບໂປຣໂຕຄໍ ອຸປະກອນ Airhop ແລະ ອຸປະກອນ bitchat ທີ່ຢູ່ໃນເມຊດຽວກັນຈະພົບກັນເອງໂດຍອັດຕະໂນມັດ ແລະ ແລກປ່ຽນຂໍ້ຄວາມໄດ້ໂດຍບໍ່ຕ້ອງຕັ້ງຄ່າຫຍັງເລີຍ",

  "home.situations.eyebrow": "ເມື່ອທ່ານຕ້ອງການ",
  "home.situations.title": "ສຳລັບມື້ທີ່ເຄືອຂ່າຍລົ້ມ",
  "home.situations.sub":
    "ໄພພິບັດທຳມະຊາດ, ການຕັດອິນເຕີເນັດ, ການປະທ້ວງໃຫຍ່ ຫຼື ທ້າຍອາທິດທຳມະດາທີ່ຢູ່ນອກເຂດສັນຍານ",
  "home.situations.disaster.label": "ໄພພິບັດ",
  "home.situations.disaster.line": "ເສົາສັນຍານລົ້ມໝົດ ປະກາດເທິງກະດານໄປເຖິງທຸກຄົນທີ່ຍ່າງຜ່ານ",
  "home.situations.offgrid.label": "ນອກເຂດສັນຍານ",
  "home.situations.offgrid.line": "ມື້ທີສອງເທິງເສັ້ນທາງ ຂີດສັນຍານສຸດທ້າຍຫາຍໄປຕັ້ງແຕ່ມື້ວານ",
  "home.situations.protest.label": "ການປະທ້ວງ",
  "home.situations.protest.line":
    "ລະຫັດ QR ເທິງໃບປິວເປີດຊ່ອງທີ່ເຂົ້າລະຫັດສຳລັບການເດີນຂະບວນ",
  "home.situations.festival.label": "ງານບຸນ",
  "home.situations.festival.line":
    "ບໍ່ມີສັນຍານໃນບໍລິເວນງານ ຂໍ້ຄວາມເດີນທາງຜ່ານໂທລະສັບຂອງຄົນແປກໜ້າ",

  "home.showcase.eyebrow": "ເບິ່ງແອັບ",
  "home.showcase.title": "ແອັບສົ່ງຂໍ້ຄວາມທຳມະດາ ທີ່ໃຊ້ແບບອອບລາຍ",
  "home.showcase.sub":
    "ແຊັດ, ຊ່ອງ, ກະເປົາເງິນ ແລະ ຕົວຕົນ ພາຍນອກຄຸ້ນເຄີຍ ໂດຍມີເມຊຢູ່ເບື້ອງຫຼັງເຮັດວຽກໃຫ້",
  "home.showcase.mesh.title": "ເມຊ",
  "home.showcase.mesh.caption": "ທຸກຄົນທີ່ຢູ່ໃນໄລຍະ ຈັດວາງຕາມຄວາມໃກ້ໄກ ບໍ່ຕ້ອງເພີ່ມໃຜກ່ອນ",
  "home.showcase.mesh.alt":
    "ໜ້າຈໍເມຊຂອງແອັບ Airhop ສະແດງຄົນໃກ້ຄຽງ 4 ຄົນ ທີ່ຈັດວາງເທິງເຣດາຕາມຄວາມແຮງຂອງສັນຍານ",
  "home.showcase.chats.title": "ແຊັດ",
  "home.showcase.chats.caption":
    "ການສົນທະນາທຳມະດາ ໂທລະສັບທີ່ສົ່ງຜ່ານແຕ່ລະຂໍ້ຄວາມເປີດອ່ານມັນບໍ່ໄດ້",
  "home.showcase.chats.alt":
    "ແຊັດໂດຍກົງໃນ Airhop ລະຫວ່າງໄຟຟ້າດັບ ທີ່ສົ່ງຜ່ານໂທລະສັບ 3 ເຄື່ອງ",
  "home.showcase.channels.title": "ຊ່ອງ",
  "home.showcase.channels.caption":
    "ຫ້ອງສາທາລະນະ ນ້ອຍເທົ່າຄຸ້ມໜຶ່ງ ຫຼື ກວ້າງເທົ່າພາກພື້ນໜຶ່ງ ເປີດໃຫ້ທຸກຄົນທີ່ຢູ່ບ່ອນນັ້ນ",
  "home.showcase.channels.alt":
    "ໜ້າຈໍແຊັດຂອງແອັບ Airhop ສະແດງຊ່ອງສາທາລະນະລະດັບຄຸ້ມ, ບ້ານ, ເມືອງ ແລະ ພາກພື້ນ",
  "home.showcase.wallet.title": "ກະເປົາເງິນ",
  "home.showcase.wallet.caption":
    "ໃຫ້ ecash ແກ່ຄົນທີ່ຢູ່ຂ້າງທ່ານຜ່ານ Bluetooth ໂດຍບໍ່ຕ້ອງມີໂທລະສັບເຄື່ອງໃດອອນລາຍ",
  "home.showcase.wallet.alt":
    "ໜ້າຈໍກະເປົາເງິນຂອງແອັບ Airhop ສະແດງຍອດເງິນ ecash ທີ່ສົ່ງຜ່ານ Bluetooth ໄດ້",
  "home.showcase.identity.title": "ຕົວຕົນ",
  "home.showcase.identity.caption":
    "ບໍ່ຕ້ອງສະໝັກ, ບໍ່ຕ້ອງໃຊ້ເບີໂທ, ບໍ່ຕ້ອງໃຊ້ອີເມວ ມີພຽງກະແຈທີ່ຢູ່ໃນໂທລະສັບຂອງທ່ານເທົ່ານັ້ນ",
  "home.showcase.identity.alt":
    "ໜ້າຈໍໂປຣໄຟລ໌ຂອງແອັບ Airhop ສະແດງຕົວຕົນທີ່ສ້າງຂຶ້ນໃນອຸປະກອນໂດຍບໍ່ມີບັນຊີ",

  "home.how.eyebrow": "ເຮັດວຽກແນວໃດ",
  "home.how.title": "ເມຊສ້າງຕົວເອງ",
  "home.how.sub":
    "ໂນດທີ່ຢູ່ໃກ້ກັນສ້າງເມຊທີ່ຟື້ນຟູຕົວເອງໄດ້ຜ່ານ Bluetooth ເມື່ອມີອິນເຕີເນັດ ຣີເລ Nostr ຈະຂະຫຍາຍມັນອອກໄປ ໂດຍບໍ່ມີໂຄງສ້າງພື້ນຖານທີ່ໃຜຄວບຄຸມ",
  "home.how.discover.title": "ຄົ້ນພົບ",
  "home.how.discover.line":
    "ໂທລະສັບທີ່ໃຊ້ Airhop ຫຼື bitchat ຊອກຫາກັນເອງໂດຍອັດຕະໂນມັດຜ່ານ Bluetooth ບໍ່ຕ້ອງຈັບຄູ່ ບໍ່ຕ້ອງຕັ້ງຄ່າ",
  "home.how.relay.title": "ສົ່ງຜ່ານ",
  "home.how.relay.line":
    "ຂໍ້ຄວາມຂ້າມຈາກໂທລະສັບໜຶ່ງໄປອີກເຄື່ອງໜຶ່ງ ສູງສຸດ 7 ທອດ ໂທລະສັບທີ່ຢູ່ລະຫວ່າງກາງບໍ່ເຄີຍເຫັນສິ່ງທີ່ມັນນຳສົ່ງ",
  "home.how.reach.title": "ໄປໄດ້ໄກກວ່າ",
  "home.how.reach.line":
    "ເມື່ອມີອິນເຕີເນັດ ຣີເລ Nostr ຈະນຳການສົນທະນາດຽວກັນໄປໄດ້ໄກກວ່າ ແລະ ເລືອກໃຫ້ຜ່ານ Tor ກໍໄດ້",
  "home.how.diagram": "ເມຊ BLE · ເຄືອຂ່າຍຈາກອຸປະກອນຫາອຸປະກອນໃນພື້ນທີ່",
  "home.how.legend.node": "ໂນດເມຊ BLE (ອອບລາຍ)",
  "home.how.legend.relay": "ການສົ່ງຜ່ານຫຼາຍທອດ (ເຂົ້າລະຫັດ Noise XX)",
  "home.how.legend.bitchat": "ເຂົ້າກັນໄດ້ກັບ bitchat ໃນເມຊດຽວກັນ",
  "home.how.legend.nostr": "ຂົວ Nostr (ອິນເຕີເນັດ, ເມື່ອອອນລາຍ)",

  "home.map.aria": "ແຜນທີ່ໂລກສະແດງທີ່ຕັ້ງຂອງຣີເລ Nostr",
  "home.map.summary": "ຂົວ Nostr · {relays} ໃນ {locations} ທົ່ວໂລກ",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "ເຮັດຫຍັງໄດ້ແດ່",
  "home.features.title": "ແອັບສົ່ງຂໍ້ຄວາມແທ້ ບໍ່ແມ່ນຕົວຢ່າງສາທິດ",
  "home.features.sub":
    "ແຊັດ, ຕົວຕົນ, ເຄືອຂ່າຍ ແລະ ເງິນ ທັງໝົດສ້າງມາໃຫ້ໃຊ້ໄດ້ໂດຍບໍ່ມີສັນຍານ, ບໍ່ມີບັນຊີ ແລະ ບໍ່ມີຫຍັງຢູ່ລະຫວ່າງກາງ",

  "home.features.messaging.title": "ການສົ່ງຂໍ້ຄວາມ",
  "home.features.messaging.summary":
    "ທຸກຢ່າງທີ່ແອັບສົ່ງຂໍ້ຄວາມມີ ໂດຍບໍ່ມີໂຄງສ້າງພື້ນຖານໃດໆຢູ່ເບື້ອງຫຼັງ",
  "home.features.messaging.dms.name": "ຂໍ້ຄວາມໂດຍກົງ",
  "home.features.messaging.dms.line":
    "ເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ ພ້ອມແຈ້ງເມື່ອສົ່ງເຖິງ ແລະ ເມື່ອອ່ານແລ້ວ",
  "home.features.messaging.groups.name": "ຊ່ອງ ແລະ ກຸ່ມສ່ວນຕົວ",
  "home.features.messaging.groups.line":
    "ລິ້ງເຊີນເຂົ້າຫ້ອງ ຫຼື ລາຍຊື່ທີ່ລົງລາຍເຊັນໄດ້ເຖິງ 64 ຄົນ",
  "home.features.messaging.location.name": "ຊ່ອງພື້ນທີ່",
  "home.features.messaging.location.line":
    "ຫ້ອງທີ່ຜູກກັບສະຖານທີ່ ຕັ້ງແຕ່ຄຸ້ມໜຶ່ງໄປຈົນເຖິງພາກພື້ນ",
  "home.features.messaging.board.name": "ກະດານປະກາດ",
  "home.features.messaging.board.line": "ປະກາດທີ່ປັກໝຸດໄວ້ໃນພື້ນທີ່ໄດ້ເຖິງ 7 ມື້",
  "home.features.messaging.files.name": "ຮູບພາບ, ວິດີໂອ ແລະ ໄຟລ໌",
  "home.features.messaging.files.line": "ທຸກຮູບແບບໄຟລ໌ ສູງສຸດ 1 MiB ໂດຍບໍ່ຕ້ອງມີສັນຍານ",
  "home.features.messaging.notes.name": "ຂໍ້ຄວາມສຽງ",
  "home.features.messaging.notes.line": "ສຽງທີ່ອັດໄວ້ ໄວກວ່າການພິມບອກທາງ",
  "home.features.messaging.voice.name": "ສຽງ ແລະ ວິດີໂອສົດ",
  "home.features.messaging.voice.line":
    "ກົດໄມຄ້າງໄວ້ເພື່ອເວົ້າ ຫຼື ຖ່າຍທອດວິດີໂອສົດ ໃຫ້ທຸກຄົນທີ່ຢູ່ໃນໄລຍະ",
  "home.features.messaging.ring.name": "ກົດກະດິ່ງ",
  "home.features.messaging.ring.line":
    "ເຮັດໃຫ້ໂທລະສັບຂອງຜູ້ຕິດຕໍ່ທີ່ຢູ່ໃກ້ດັງຂຶ້ນ ເພື່ອໃຫ້ເຂົາເຈົ້າກວດເບິ່ງຂໍ້ຄວາມ",
  "home.features.messaging.forward.name": "ຝາກສົ່ງ",
  "home.features.messaging.forward.line":
    "ປິດຜະນຶກແລ້ວຝາກໂທລະສັບທີ່ຢູ່ໃກ້ນຳໄປສົ່ງ ຈົນກວ່າຈະເຖິງຜູ້ຮັບ",

  "home.features.identity.title": "ຕົວຕົນ",
  "home.features.identity.summary": "ບໍ່ມີຫຍັງໃຫ້ລົງທະບຽນ ບໍ່ມີຫຍັງໃຫ້ຍຶດ",
  "home.features.identity.keys.name": "ຕົວຕົນແບບຄູ່ກະແຈ",
  "home.features.identity.keys.line": "ສ້າງໃນໂທລະສັບນີ້ ເກັບໄວ້ໃນບ່ອນເກັບກະແຈຂອງລະບົບ",
  "home.features.identity.names.name": "ຊື່ທີ່ອ່ານງ່າຍ",
  "home.features.identity.names.line": "ໄດ້ມາຈາກກະແຈຂອງທ່ານ ບໍ່ໄດ້ເລືອກ ຫຼື ລົງທະບຽນ",
  "home.features.identity.qr.name": "ຜູ້ຕິດຕໍ່ຜ່ານ QR",
  "home.features.identity.qr.line": "ສະແກນເທື່ອດຽວໄດ້ກະແຈຂອງເຂົາເຈົ້າ ບໍ່ແມ່ນແຕ່ຊື່",
  "home.features.identity.forward.name": "ຄວາມລັບລ່ວງໜ້າ",
  "home.features.identity.forward.line": "ກະແຈທີ່ຮົ່ວໄຫຼປົດລັອກຂໍ້ຄວາມເກົ່າບໍ່ໄດ້",
  "home.features.identity.move.name": "ຍ້າຍໄປໂທລະສັບໃໝ່",
  "home.features.identity.move.line":
    "ແຊັດ ແລະ ກະເປົາເງິນຍ້າຍໄປ ຈາກນັ້ນໂທລະສັບເກົ່າຈະລ້າງຕົວເອງ",
  "home.features.identity.panic.name": "ລ້າງສຸກເສີນ",
  "home.features.identity.panic.line":
    "ທຳລາຍກະແຈ ແລະ ຂໍ້ຄວາມທຸກຢ່າງພາຍໃນບໍ່ເຖິງໜຶ່ງວິນາທີ",

  "home.features.networking.title": "ເຄືອຂ່າຍ",
  "home.features.networking.summary": "ໂທລະສັບຄືເຄືອຂ່າຍ",
  "home.features.networking.mesh.name": "ເມຊ Bluetooth",
  "home.features.networking.mesh.line": "ບໍ່ມີອິນເຕີເນັດ, ບໍ່ມີເຣົາເຕີ ໃຊ້ໂທລະສັບທີ່ຜູ້ຄົນມີຢູ່ແລ້ວ",
  "home.features.networking.hops.name": "ການສົ່ງຜ່ານຫຼາຍທອດ",
  "home.features.networking.hops.line": "ທຸກໂທລະສັບຊ່ວຍສົ່ງຜ່ານຂໍ້ຄວາມ ສູງສຸດ 7 ທອດ",
  "home.features.networking.wifi.name": "ທາງດ່ວນ Wi-Fi",
  "home.features.networking.wifi.line":
    "ໂອນໄວຂຶ້ນລະຫວ່າງ Android ສອງເຄື່ອງ ຫຼື iPhone ສອງເຄື່ອງ",
  "home.features.networking.lan.name": "ເຄືອຂ່າຍທ້ອງຖິ່ນ",
  "home.features.networking.lan.line":
    "Wi-Fi ດຽວກັນ ຫຼື ຮັອດສະປອດ ໃຊ້ iPhone ແລະ Android ຮ່ວມກັນໄດ້",
  "home.features.networking.bridge.name": "ຂົວເມຊ",
  "home.features.networking.bridge.line":
    "ເຊື່ອມແຊັດສາທາລະນະຂອງທ່ານກັບກຸ່ມຄົນທີ່ຢູ່ນອກໄລຍະ ຜ່ານອິນເຕີເນັດ",
  "home.features.networking.bitchat.name": "ເຂົ້າກັນໄດ້ກັບ bitchat",
  "home.features.networking.bitchat.line": "ທັງສອງແອັບເຂົ້າຮ່ວມເມຊດຽວກັນໂດຍບໍ່ຕ້ອງຕັ້ງຄ່າ",

  "home.features.internet.title": "ອິນເຕີເນັດ",
  "home.features.internet.summary": "ເປັນສ່ວນຂະຫຍາຍ ບໍ່ແມ່ນສິ່ງຈຳເປັນ",
  "home.features.internet.nostr.name": "ໃຊ້ Nostr ແທນ",
  "home.features.internet.nostr.line":
    "ຂໍ້ຄວາມໂດຍກົງ ແລະ ຊ່ອງພື້ນທີ່ຍັງສົ່ງໄດ້ຕໍ່ໄປ ເກີນໄລຍະສັນຍານວິທະຍຸ",
  "home.features.internet.relays.name": "ຄົ້ນຫາຣີເລຕາມພື້ນທີ່",
  "home.features.internet.relays.line":
    "ຣີເລສາທາລະນະອິດສະຫຼະ 300+ ແຫ່ງ ບໍ່ມີແຫ່ງໃດເປັນຂອງພວກເຮົາ",
  "home.features.internet.gateway.name": "ປະຕູອິນເຕີເນັດ",
  "home.features.internet.gateway.line":
    "ແບ່ງການເຊື່ອມຕໍ່ຂອງທ່ານ ເພື່ອໃຫ້ໂທລະສັບອອບລາຍທີ່ຢູ່ໃກ້ເຂົ້າເຖິງຊ່ອງພື້ນທີ່ໄດ້",
  "home.features.internet.tor.name": "ຮອງຮັບ Tor",
  "home.features.internet.tor.line":
    "ໃຊ້ເສັ້ນທາງຜ່ານ Tor ໃນທັງສອງແພລດຟອມ ຣີເລຈຶ່ງບໍ່ເຄີຍເຫັນ IP ຂອງທ່ານ",

  "home.features.optional.title": "ທາງເລືອກ",
  "home.features.optional.summary": "ປິດໄວ້ເປັນຄ່າເລີ່ມຕົ້ນ ເປີດເມື່ອທ່ານຕ້ອງການ",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "ຈ່າຍເງິນໃຫ້ຄົນທີ່ຢູ່ຂ້າງທ່ານ ໂດຍບໍ່ຕ້ອງມີໂທລະສັບເຄື່ອງໃດອອນລາຍ",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "ເຕີມເງິນ ຫຼື ຖອນເງິນເປັນ bitcoin ຜ່ານເຄືອຂ່າຍ Lightning",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "ຈ່າຍໃຫ້ຜູ້ຕິດຕໍ່ໃນ Nostr ໂດຍລັອກໄວ້ກັບກະແຈຂອງເຂົາເຈົ້າ ເພື່ອໃຫ້ມີແຕ່ເຂົາເຈົ້າທີ່ໃຊ້ໄດ້",
  "home.features.optional.recovery.name": "ກູ້ຄືນກະເປົາເງິນ",
  "home.features.optional.recovery.line": "12 ຄຳ ກູ້ຄືນຍອດເງິນຂອງທ່ານໃນໂທລະສັບໃໝ່",

  "home.compare.eyebrow": "ປຽບທຽບ",
  "home.compare.title": "ອອບລາຍ, ບໍ່ຕ້ອງມີຮາດແວເພີ່ມ ແລະ ເປີດກວ້າງ",
  "home.compare.sub": "ທຸກແອັບໃນນີ້ເກັ່ງບາງຢ່າງ ມີພຽງບາງແອັບທີ່ຍັງໃຊ້ໄດ້ເມື່ອເຄືອຂ່າຍໃຊ້ບໍ່ໄດ້",
  "home.compare.col.project": "ໂຄງການ",
  "home.compare.col.transport": "ຊ່ອງທາງສົ່ງ",
  "home.compare.col.encryption": "ການເຂົ້າລະຫັດ",
  "home.compare.col.offline": "ໃຊ້ແບບອອບລາຍໄດ້",
  "home.compare.col.hardware_free": "ບໍ່ຕ້ອງມີຮາດແວເພີ່ມ",
  "home.compare.col.open_source": "ໂອເພັນຊອດ",
  "home.compare.mark.yes": "ແມ່ນ",
  "home.compare.mark.no": "ບໍ່",
  "home.compare.mark.partial": "ບາງສ່ວນ, ແອັບລູກຂ່າຍເປັນໂອເພັນຊອດ ແຕ່ເຊີບເວີບໍ່ແມ່ນ",
  "home.compare.mark.partial_hint": "ແອັບລູກຂ່າຍເປັນໂອເພັນຊອດ ແຕ່ເຊີບເວີບໍ່ແມ່ນ",
  "home.compare.transport.servers": "ເຊີບເວີສູນກາງ",
  "home.compare.transport.onion": "ເສັ້ນທາງແບບ onion (ໂນດບໍລິການ)",
  "home.compare.transport.nostr": "ຣີເລ Nostr",
  "home.compare.transport.lora": "ວິທະຍຸ LoRa",
  "home.compare.transport.sub_ghz": "ວິທະຍຸ sub-GHz ແບບປິດ",

  "home.explore.eyebrow": "ເປີດເຜີຍ ແລະ ຊື່ສັດ",
  "home.explore.title": "ທຸກຄຳອ້າງໃນນີ້ກວດສອບໄດ້",
  "home.explore.sub":
    "ໂຄດ, ໂປຣໂຕຄໍ ແລະ ແຜນງານເປີດເຜີຍຕໍ່ສາທາລະນະ ຂໍ້ຈຳກັດກໍເຊັ່ນກັນ ກວດສອບດ້ວຍຕົວເອງກ່ອນເຊື່ອຄຳເວົ້າຂອງພວກເຮົາ",
  "home.explore.audit.chip": "ລໍຖ້າການກວດສອບ",
  "home.explore.audit.headline": "Airhop ຍັງບໍ່ໄດ້ຜ່ານການກວດສອບຄວາມປອດໄພຈາກພາຍນອກ",
  "home.explore.audit.body":
    "{headline} ໂຄດທັງໝົດຖືກທົບທວນດ້ວຍຕົນເອງ ແລະ ຜ່ານ {review} ກ່ອນເຜີຍແຜ່ ແລະ ໄລບຣາຣີການເຂົ້າລະຫັດທີ່ມັນໃຊ້ກໍຜ່ານການກວດສອບຈາກ Cure53 ແລ້ວ ແຕ່ນັ້ນບໍ່ສາມາດແທນການກວດສອບຢ່າງເປັນທາງການຂອງຕົວແອັບເອງໄດ້ ມີແຜນກວດສອບໃນເວີຊັນ {version} ຈົນກວ່າຈະເຖິງຕອນນັ້ນ ຢ່າເພິ່ງພາມັນສຳລັບການໃຊ້ງານທີ່ລະອຽດອ່ອນ",
  "home.explore.audit.link.review": "ເອເຈນກວດສອບຄວາມປອດໄພ",
  "home.explore.source.title": "ຊອດໂຄດ",
  "home.explore.source.desc":
    "ທຸກຢ່າງຢູ່ໃນ GitHub ພາຍໃຕ້ MIT ເປີດຮັບ issues, pull requests ແລະ ການສົນທະນາ",
  "home.explore.protocol.title": "ຂໍ້ກຳນົດໂປຣໂຕຄໍ",
  "home.explore.protocol.desc":
    "ຮູບແບບຂໍ້ມູນທີ່ສົ່ງຢ່າງລະອຽດ, BLE UUID ແລະ ຄ່າຄົງທີ່ ທີ່ໃຊ້ຮ່ວມກັບ bitchat",
  "home.explore.architecture.title": "ສະຖາປັດຕະຍະກຳ",
  "home.explore.architecture.desc":
    "ລາຍລະອຽດທາງເທັກນິກທັງໝົດ ຕັ້ງແຕ່ກົດສົ່ງຈົນເຖິງໄບຕ໌ທີ່ອອກທາງວິທະຍຸ",
  "home.explore.roadmap.title": "ແຜນທີ່ນຳທາງ",
  "home.explore.roadmap.desc":
    "ເປົ້າໝາຍເວີຊັນຕັ້ງແຕ່ v0.5.0 ຫາ v2.0.0 ລວມທັງການກວດສອບທີ່ວາງແຜນໄວ້",
  "home.explore.vision.title": "ວິໄສທັດ",
  "home.explore.vision.desc":
    "ເປັນຫຍັງ Airhop ຈຶ່ງມີຢູ່ ແລະ ຫຼັກການທີ່ບໍ່ປ່ຽນແປງພາຍໃຕ້ຄວາມກົດດັນ",
  "home.explore.brand.title": "ຊຸດແບຣນ",
  "home.explore.brand.desc":
    "ນົກພິກເຊວ, ຄ່າສີ ແລະ ຕົວອັກສອນ, ສື່ສຳລັບສື່ມວນຊົນ ແລະ ຂໍ້ຄວາມແນະນຳສຳເລັດຮູບ",

  "home.contribute.eyebrow": "ສະໜັບສະໜູນໂຄງການນີ້",
  "home.contribute.title": "ອິດສະຫຼະ ແລະ ເປີດເຜີຍ",
  "home.contribute.sub":
    "ບໍ່ມີນັກລົງທຶນ, ບໍ່ມີໂຄສະນາ ແລະ ບໍ່ມີແພັກເກດແບບເສຍເງິນ ທຸກຄຸນສົມບັດຍັງຟຣີເໝືອນເດີມ ແລະ ວຽກນີ້ໄດ້ທຶນຈາກຜູ້ທີ່ເຫັນວ່າມັນມີປະໂຫຍດ",
  "home.contribute.sponsor.donate": "ບໍລິຈາກຄັ້ງດຽວ",
  "home.contribute.sponsor.github": "ສະໜັບສະໜູນໃນ GitHub",

  "page.architecture.eyebrow": "ເອກະສານ",
  "page.architecture.title": "ສະຖາປັດຕະຍະກຳ",
  "page.architecture.toc": "ໃນໜ້ານີ້",

  "page.blog.title": "ບລັອກ",
  "page.blog.meta":
    "ບົດຄວາມກ່ຽວກັບເຄືອຂ່າຍ, ການເຂົ້າລະຫັດ, ການຈ່າຍເງິນແບບອອບລາຍ ແລະ ວິທະຍຸ",
  "page.blog.back": "ກັບໄປໜ້າບລັອກ",

  "page.faq.eyebrow": "ຄຳຖາມທີ່ພົບເລື້ອຍ",
  "page.faq.title": "ຄຳຖາມທີ່ພົບເລື້ອຍ",
  "page.faq.meta": "ຄຳຖາມທົ່ວໄປກ່ຽວກັບ Airhop",
  "page.faq.contact":
    "ຄຳຖາມທີ່ບໍ່ມີຄຳຕອບໃນນີ້ ສົ່ງມາໄດ້ທີ່ {email} ຫຼື ເປີດການສົນທະນາໃນ {github}",

  "page.brand.eyebrow": "ແບຣນ",
  "page.brand.title": "ຊຸດແບຣນ",
  "page.brand.meta":
    "ສື່ ແລະ ກົດລະບຽບສຳລັບການນຳສະເໜີ Airhop ໃນບົດຄວາມ, ໜ້າຮ້ານແອັບ, ການບັນຍາຍ ຫຼື README ໃຊ້ໄດ້ຟຣີເພື່ອອ້າງອີງ ແລະ ສຳລັບສື່ມວນຊົນ",

  "page.legal.eyebrow": "ກົດໝາຍ",
  "page.privacy.title": "ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",
  "page.terms.title": "ເງື່ອນໄຂການໃຫ້ບໍລິການ",

  "page.notfound.title": "ບໍ່ພົບໜ້ານີ້",
  "page.notfound.body": "ໜ້າທີ່ທ່ານຊອກຫາບໍ່ມີຢູ່ ຫຼື ຖືກຍ້າຍໄປແລ້ວ",

  "page.english_only": "ໜ້ານີ້ມີສະເພາະພາສາອັງກິດເທົ່ານັ້ນ",

  "seo.breadcrumb.home": "ໜ້າຫຼັກ",

  "seo.home.title": "Airhop — ແອັບສົ່ງຂໍ້ຄວາມສ່ວນຕົວ ທີ່ເນັ້ນໃຊ້ແບບອອບລາຍ",
  "seo.home.description":
    "ການສົ່ງຂໍ້ຄວາມສ່ວນຕົວຈາກອຸປະກອນຫາອຸປະກອນສຳລັບ iOS ແລະ Android ບໍ່ຕ້ອງມີອິນເຕີເນັດ, ບໍ່ມີເຊີບເວີ, ບໍ່ມີບັນຊີ ສື່ສານຜ່ານເຄືອຂ່າຍເມຊ Bluetooth ໄດ້ທຸກບ່ອນ",

  "seo.architecture.title": "ສະຖາປັດຕະຍະກຳ — Airhop",
  "seo.architecture.description":
    "Airhop ເຮັດວຽກແນວໃດ ຕັ້ງແຕ່ຕົ້ນຈົນຈົບ: ຕົວຕົນ, ການເລືອກຊ່ອງທາງສົ່ງ, ເມຊ Bluetooth, ການເຂົ້າລະຫັດ, ຊັ້ນອິນເຕີເນັດ, Tor, ecash ແບບອອບລາຍ ແລະ ຮູບແບບຂໍ້ມູນທີ່ເຂົ້າກັນໄດ້ກັບ bitchat",
  "seo.architecture.breadcrumb": "ສະຖາປັດຕະຍະກຳ",
  "seo.architecture.headline": "ສະຖາປັດຕະຍະກຳຂອງ Airhop",
  "seo.architecture.summary":
    "ລາຍລະອຽດທາງເທັກນິກທັງໝົດຂອງ Airhop: ຕົວຕົນ, ຊ່ອງທາງສົ່ງ, ເມຊ Bluetooth, ການເຂົ້າລະຫັດ, ຊັ້ນອິນເຕີເນັດ Nostr, Tor, ກະເປົາເງິນ Cashu ແລະ ຮູບແບບຂໍ້ມູນ",

  "seo.blog.title": "ບລັອກ — Airhop",
  "seo.faq.title": "ຄຳຖາມທີ່ພົບເລື້ອຍ — Airhop",
  "seo.faq.description":
    "ຄຳຕອບກ່ຽວກັບການສົ່ງຂໍ້ຄວາມຜ່ານເມຊ Bluetooth ຂອງ Airhop, ການເຂົ້າລະຫັດ, ການຈ່າຍເງິນແບບອອບລາຍ, ຊັ້ນອິນເຕີເນັດ Nostr ແລະ ຄວາມເຂົ້າກັນໄດ້ກັບ bitchat",
  "seo.faq.breadcrumb": "ຄຳຖາມທີ່ພົບເລື້ອຍ",

  "seo.brand.title": "ຊຸດແບຣນ — Airhop",
  "seo.brand.description":
    "ຊຸດແບຣນຂອງ Airhop: ສັນຍາລັກນົກພິກເຊວ, ໂລໂກ້ຕົວອັກສອນ, ຄ່າສີ ແລະ ຕົວອັກສອນ, ສື່ສຳລັບສື່ມວນຊົນ ແລະ ຂໍ້ຄວາມແນະນຳສຳເລັດຮູບ",
  "seo.brand.breadcrumb": "ຊຸດແບຣນ",

  "seo.privacy.title": "ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ — Airhop",
  "seo.privacy.description":
    "Airhop ຈັດການຂໍ້ມູນແນວໃດ: ຕົວຕົນ ແລະ ຂໍ້ຄວາມຂອງທ່ານຢູ່ໃນອຸປະກອນຂອງທ່ານ ໂດຍບໍ່ມີບັນຊີ, ບໍ່ມີເຊີບເວີ ແລະ ບໍ່ມີການຕິດຕາມ",
  "seo.privacy.breadcrumb": "ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",

  "seo.terms.title": "ເງື່ອນໄຂການໃຫ້ບໍລິການ — Airhop",
  "seo.terms.description": "ເງື່ອນໄຂການນຳໃຊ້ແອັບ ແລະ ເວັບໄຊ Airhop",
  "seo.terms.breadcrumb": "ເງື່ອນໄຂການໃຫ້ບໍລິການ",

  "seo.notfound.title": "ບໍ່ພົບໜ້ານີ້ — Airhop",
  "seo.notfound.description": "ໜ້າທີ່ທ່ານຊອກຫາບໍ່ມີຢູ່ ຫຼື ຖືກຍ້າຍໄປແລ້ວ",
};

const plurals: Plurals = {
  "home.map.relays": {
    other: "{count} ຣີເລ",
  },
  "home.map.locations": {
    other: "{count} ສະຖານທີ່",
  },
};

export const locale: Locale = { strings, plurals };

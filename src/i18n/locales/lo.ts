// lo: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ກັບຄືນ",
  "common.close": "ປິດ",
  "common.cancel": "ຍົກເລີກ",
  "common.ok": "ຕົກລົງ",
  "common.done": "ແລ້ວໆ",
  "common.continue": "ສືບຕໍ່",
  "common.try_again": "ລອງໃໝ່",
  "common.camera_failed": "ເປີດກ້ອງບໍ່ໄດ້",
  "common.add": "ເພີ່ມ",
  "common.remove": "ເອົາອອກ",
  "common.delete": "ລຶບ",
  "common.copy": "ສຳເນົາ",
  "common.copied": "ສຳເນົາແລ້ວ",
  "common.share": "ແບ່ງປັນ",
  "common.settings": "ການຕັ້ງຄ່າ",
  "common.on": "ເປີດ",
  "common.off": "ປິດ",

  // ---- Dates ----
  "format.today": "ມື້ນີ້",
  "format.yesterday": "ມື້ວານ",
  "format.just_now": "ຫາກໍ່ນີ້",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ແຊັດ",
  "nav.tab.mesh": "ເມຊ",
  "nav.tab.wallet": "ກະເປົາເງິນ",
  "nav.tab.profile": "ທ່ານ",
  "a11y.tab.new_peers": "{label}, ມີຄົນໃໝ່ຢູ່ໃກ້",
  "nav.notifications": "ການແຈ້ງເຕືອນ",
  "chat.subtab.channels": "ຊ່ອງ",
  "chat.subtab.direct": "ໂດຍກົງ",
  "chat.subtab.dms": "ຂໍ້ຄວາມໂດຍກົງ",
  "chat.search.placeholder": "ຊອກຫາແຊັດ…",
  "chat.search.a11y": "ຊອກຫາແຊັດ ແລະ ຂໍ້ຄວາມ",
  "chat.search.close": "ປິດການຊອກຫາ",
  "chat.search.clear": "ລ້າງການຊອກຫາ",
  "chat.filter.a11y": "ກັ່ນຕອງແຊັດ",
  "chat.filter.all": "ທັງໝົດ",
  "chat.filter.unread": "ຍັງບໍ່ໄດ້ອ່ານ",
  "chat.filter.groups": "ກຸ່ມ",
  "chat.filter.verified": "ກວດສອບແລ້ວ",
  "chat.filter.nearby": "ຢູ່ໃກ້",
  "chat.filter.private": "ສ່ວນຕົວ",
  "chat.filter.none": "ບໍ່ມີແຊັດທີ່ກົງກັບຕົວກັ່ນຕອງນີ້",
  "mesh.view.radar": "ມຸມມອງເຣດາ",
  "mesh.view.list": "ມຸມມອງລາຍການ",
  "mesh.view.radar_short": "ເຣດາ",
  "mesh.view.list_short": "ລາຍການ",

  // ---- Legal document names ----
  "legal.last_updated": "ອັບເດດລ່າສຸດ: {date}",
  "legal.terms": "ເງື່ອນໄຂການໃຫ້ບໍລິການ",
  "legal.privacy": "ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ການສື່ສານເມຊແບບສ່ວນຕົວ",
  "onboarding.welcome.cta": "ເລີ່ມຕົ້ນ",
  "onboarding.welcome.cta_hint": "ຍອມຮັບເງື່ອນໄຂຂ້າງລຸ່ມເພື່ອສືບຕໍ່",
  "onboarding.welcome.consent_a11y":
    "ຍອມຮັບເງື່ອນໄຂການໃຫ້ບໍລິການ ແລະ ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",
  "onboarding.welcome.open_terms": "ເປີດເງື່ອນໄຂການໃຫ້ບໍລິການ",
  "onboarding.welcome.open_privacy": "ເປີດນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",
  "onboarding.welcome.consent":
    "ເມື່ອແຕະ {cta} ທ່ານຍອມຮັບ {terms} ແລະ {privacy} ຂອງພວກເຮົາ",
  "onboarding.welcome.transfer": "ຍ້າຍມາຈາກໂທລະສັບອື່ນ",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "ກຳລັງສ້າງຕົວຕົນຂອງທ່ານ",
  "onboarding.identity.body":
    "ກຳລັງສ້າງກະແຈເຂົ້າລະຫັດຂອງທ່ານໃນອຸປະກອນນີ້\nບໍ່ມີຫຍັງຖືກສົ່ງໄປບ່ອນໃດ",
  "onboarding.identity.failed_heading": "ສ້າງກະແຈຂອງທ່ານບໍ່ໄດ້",
  "onboarding.identity.failed_body":
    "ອຸປະກອນນີ້ບໍ່ຍອມໃຫ້ Airhop ຈັດເກັບກະແຈຢ່າງປອດໄພ ລອງໃໝ່ ຫຼື ຣີສະຕາດໂທລະສັບ ແລ້ວເປີດ Airhop ຄືນ",
  "onboarding.identity.steps_list_a11y":
    "ຂັ້ນຕອນ: {first} {second} {third} {fourth}",
  "onboarding.identity.step.x25519": "ກຳລັງສ້າງຄູ່ກະແຈຄົງທີ່ X25519",
  "onboarding.identity.step.ed25519": "ກຳລັງສ້າງຄູ່ກະແຈລາຍເຊັນ Ed25519",
  "onboarding.identity.step.keychain": "ກຳລັງຈັດເກັບກະແຈໃນ Keychain ຂອງລະບົບ",
  "onboarding.identity.step.peer_id": "ກຳລັງສ້າງ ID ເມຊ",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "ຊື່ຂອງທ່ານໃນເມຊ",
  "onboarding.username.peer_id": "ID ເມຊ",
  "onboarding.username.card_full_a11y":
    "ຊື່ຂອງທ່ານໃນເມຊແມ່ນ {username} ID ເມຊ {peerID} ອັລກໍຣິທຶມ: {algorithm} ບ່ອນຈັດເກັບ: {storage} ຕ້ອງມີບັນຊີ: {account}",
  "onboarding.username.explanation":
    "ຊື່ຜູ້ໃຊ້ນີ້ສ້າງຂຶ້ນຈາກກະແຈສາທາລະນະຂອງທ່ານແບບຄົງທີ່ ມັນຈະຄືກັນໃນທຸກອຸປະກອນທີ່ເຫັນ ID ເມຊຂອງທ່ານ",
  "onboarding.username.cta": "ເຂົ້າສູ່ Airhop",
  "onboarding.username.prop.algorithm": "ອັລກໍຣິທຶມ",
  "onboarding.username.prop.storage": "ບ່ອນຈັດເກັບ",
  "onboarding.username.prop.storage_value": "Keychain ຂອງລະບົບເທົ່ານັ້ນ",
  "onboarding.username.prop.account": "ຕ້ອງມີບັນຊີ",
  "onboarding.username.prop.account_value": "ບໍ່ຕ້ອງ",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "ຍ້າຍມາຈາກໂທລະສັບອື່ນ",
  "onboarding.transfer.preparing": "ກຳລັງກຽມພ້ອມ",
  "onboarding.transfer.scan_heading": "ສະແກນລະຫັດນີ້ດ້ວຍໂທລະສັບເກົ່າ",
  "onboarding.transfer.step_open": "ເປີດ Airhop ໃນໂທລະສັບເກົ່າ",
  "onboarding.transfer.step_go": "ໄປທີ່ {tab} ແລ້ວ {row}",
  "onboarding.transfer.step_scan": "ສ່ອງໃສ່ລະຫັດນີ້",
  "onboarding.transfer.network_note":
    "ໂທລະສັບທັງສອງຕ້ອງໃຊ້ Wi-Fi ດຽວກັນ ຫຼື ຮັອດສະປອດ ບໍ່ມີຫຍັງຜ່ານອິນເຕີເນັດ",
  "onboarding.transfer.qr_a11y": "ລະຫັດການຍ້າຍ ສະແກນດ້ວຍ Airhop ໃນໂທລະສັບເກົ່າ",
  "onboarding.transfer.offline_title": "ເຊື່ອມຕໍ່ Wi-Fi",
  "onboarding.transfer.offline_body":
    "ໃຫ້ໂທລະສັບທັງສອງໃຊ້ Wi-Fi ດຽວກັນ ຫຼື ເປີດຮັອດສະປອດໃນເຄື່ອງໜຶ່ງ ແລ້ວເຊື່ອມຕໍ່ຈາກອີກເຄື່ອງ ບໍ່ຕ້ອງໃຊ້ອິນເຕີເນັດ",
  "onboarding.transfer.incoming": "ກຳລັງຍ້າຍ {name}",
  "onboarding.transfer.confirm_title": "ກວດເບິ່ງໂທລະສັບເກົ່າ",
  "onboarding.transfer.confirm_body":
    "ໂທລະສັບເກົ່າຄວນສະແດງຄຳດຽວກັນນີ້ ຖ້າສະແດງຄຳຕ່າງກັນ ຫຼື ບໍ່ສະແດງເລີຍ ໃຫ້ຍົກເລີກ",
  "onboarding.transfer.confirm_cta": "ກົງກັນ",
  "onboarding.transfer.waiting_old": "ແຕະ {action} ໃນໂທລະສັບເກົ່າ",
  "onboarding.transfer.receiving": "ກຳລັງຮັບ {percent}%",
  "onboarding.transfer.saving": "ກຳລັງບັນທຶກໃສ່ໂທລະສັບນີ້",
  "onboarding.transfer.releasing": "ກຳລັງດຳເນີນການໃຫ້ສຳເລັດໃນໂທລະສັບເກົ່າ",
  "onboarding.transfer.keep_open": "ເປີດໂທລະສັບທັງສອງໄວ້ຈົນກວ່າຈະສຳເລັດ",
  "onboarding.transfer.check_title": "ກວດເບິ່ງໂທລະສັບເກົ່າ",
  "onboarding.transfer.check_body":
    "ທຸກຢ່າງຢູ່ໃນໂທລະສັບນີ້ແລ້ວ ກ່ອນສືບຕໍ່ ໃຫ້ແນ່ໃຈວ່າໂທລະສັບເກົ່າບອກວ່າຖືກລ້າງແລ້ວ ຫຼື ເລືອກ “ລ້າງໂທລະສັບນີ້” ໃນເຄື່ອງນັ້ນ",
  "onboarding.transfer.failed_title": "ການຍ້າຍບໍ່ສຳເລັດ",
  "onboarding.transfer.failed_canceled":
    "ການຍ້າຍຖືກຍົກເລີກໃນໂທລະສັບເກົ່າ ບໍ່ມີຫຍັງຖືກບັນທຶກໄວ້ທີ່ນີ້",
  "onboarding.transfer.failed_interrupted": "ການເຊື່ອມຕໍ່ຂາດ ບໍ່ມີຫຍັງຖືກບັນທຶກໄວ້ທີ່ນີ້",
  "onboarding.transfer.failed_storage": "ໂທລະສັບນີ້ບັນທຶກສິ່ງທີ່ມາຮອດບໍ່ໄດ້ ຈຶ່ງບໍ່ໄດ້ເກັບຫຍັງໄວ້",
  "onboarding.transfer.failed_incompatible":
    "ໂທລະສັບເກົ່າໃຊ້ Airhop ເວີຊັນໃໝ່ກວ່າ ອັບເດດໂທລະສັບນີ້ ແລ້ວລອງໃໝ່",
  "onboarding.transfer.failed_unavailable": "ໂທລະສັບນີ້ເປີດການເຊື່ອມຕໍ່ເຄືອຂ່າຍທ້ອງຖິ່ນບໍ່ໄດ້",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "ຍິນດີຕ້ອນຮັບສູ່ Airhop!",
  "onboarding.hello.p1":
    "Airhop ສ້າງຂຶ້ນເທິງ bitchat ເປັນໂຄງການຂ້າງຄຽງແບບໂອເພັນຊອດທີ່ເປັນເອກະລາດ ມັນບໍ່ມີສ່ວນກ່ຽວຂ້ອງກັບ ແລະ ບໍ່ໄດ້ຮັບການຮັບຮອງຈາກໂຄງການ bitchat ແລະ ບໍ່ແມ່ນການປອມແປງແອັບ ຫຼື ບໍລິການໃດທີ່ມີຢູ່ ເປັນພຽງສິ່ງທີ່ຂ້ອຍມັກສ້າງ ແລະ ແບ່ງປັນກັບຊຸມຊົນ",
  "onboarding.hello.p2":
    "ນີ້ແມ່ນການເປີດຕົວຄັ້ງທຳອິດໃນ iOS ແລະ Android ເຖິງວ່າຂ້ອຍໄດ້ທົດສອບກັບໝູ່ແລ້ວ ທ່ານອາດຈະພົບບັກບາງຢ່າງ ຖ້າພົບ ຫຼື ມີແນວຄິດສຳລັບຄຸນສົມບັດໃໝ່ ຂ້ອຍຢາກຟັງຈາກທ່ານ ເປີດລາຍງານບັນຫາໃນ {github} ຫຼື ສົ່ງອີເມວຫາຂ້ອຍທີ່ {email}",
  "onboarding.hello.p3":
    "ຖ້າ Airhop ມີປະໂຫຍດສຳລັບທ່ານ ລອງໃຫ້ດາວໃນ {github} ຫຼື ຂຽນຣີວິວໃນ {store} ມັນຊ່ວຍໃຫ້ຄົນຫຼາຍຂຶ້ນຮູ້ຈັກໂຄງການນີ້ ຂອບໃຈທີ່ລອງໃຊ້!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "ກ່ອນໂທລະສັບຈະຖາມ",
  "onboarding.primer.lede": "ນີ້ແມ່ນສິ່ງທີ່ແຕ່ລະຢ່າງເຮັດ ແລະ ສິ່ງທີ່ມັນບໍ່ເຮັດ",
  "onboarding.primer.bluetooth.title": "ບລູທູດ",
  "onboarding.primer.bluetooth.body":
    "ຊອກຫາອຸປະກອນທີ່ຢູ່ໃກ້ ແລະ ສົ່ງຜ່ານຂໍ້ຄວາມລະຫວ່າງກັນ ສິ່ງນີ້ສ້າງເມຊ ແລະ ໃຊ້ໄດ້ໂດຍບໍ່ຕ້ອງມີອິນເຕີເນັດ",
  "onboarding.primer.location.title": "ສະຖານທີ່",
  "onboarding.primer.location.body":
    "ພາທ່ານເຂົ້າຊ່ອງພື້ນທີ່ໃກ້ຄຽງ ຈາກຄຸ້ມໄປຮອດພາກພື້ນ Airhop ບໍ່ເຄີຍຕິດຕາມທ່ານ ແລະ ສະຖານທີ່ແນ່ນອນຂອງທ່ານບໍ່ເຄີຍອອກຈາກອຸປະກອນ",
  "onboarding.primer.notifications.title": "ການແຈ້ງເຕືອນ",
  "onboarding.primer.notifications.body":
    "ຮັບການແຈ້ງເຕືອນຂໍ້ຄວາມໃໝ່ ເຖິງວ່າແອັບຈະປິດຢູ່ ການແຈ້ງເຕືອນຖືກສ້າງຂຶ້ນໃນອຸປະກອນຂອງທ່ານເອງ ໂດຍບໍ່ຜ່ານເຊີບເວີ",
  "onboarding.primer.footnote":
    "ທ່ານປະຕິເສດໄດ້ ຂໍ້ຄວາມຍັງເດີນທາງຜ່ານອິນເຕີເນັດໄດ້ ແລະ ທ່ານປ່ຽນໃຈພາຍຫຼັງໄດ້ໃນການຕັ້ງຄ່າ",
  "onboarding.primer.cta_a11y": "ສືບຕໍ່ໄປທີ່ການຂໍອະນຸຍາດ",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ການເຂົ້າເຖິງບລູທູດ",
  "permission.bluetooth.purpose": "ຄົ້ນຫາອຸປະກອນໃກ້ຄຽງຜ່ານເມຊ",
  "permission.location.label": "ການເຂົ້າເຖິງສະຖານທີ່",
  "permission.location.purpose": "ເຂົ້າເຖິງຊ່ອງພື້ນທີ່ທີ່ໄກກວ່າໄລຍະບລູທູດ",
  "permission.open_settings": "ເປີດການຕັ້ງຄ່າ",
  "permission.not_now": "ບໍ່ແມ່ນຕອນນີ້",
  "permission.blocked_title": "{label} ປິດຢູ່",
  "permission.blocked_body": "ເປີດມັນໃນການຕັ້ງຄ່າເພື່ອ {purpose}",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "ມີບາງຢ່າງຜິດພາດ",
  "error.boundary.body": "Airhop ພົບບັນຫາທີ່ບໍ່ຄາດຄິດ ແລະ ຕ້ອງຢຸດສິ່ງທີ່ກຳລັງສະແດງຢູ່",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "ເປີດກະແຈຂອງທ່ານບໍ່ໄດ້",
  "launch.keys_unreadable_body":
    "ໂທລະສັບບໍ່ໄດ້ປົດລັອກກະແຈຂອງ Airhop ປົດລັອກໂທລະສັບ ແລ້ວລອງໃໝ່",
  "launch.start_over": "ລ້າງ ແລະ ເລີ່ມໃໝ່",
  "launch.start_over_confirm_title": "ລ້າງໂທລະສັບນີ້ບໍ?",
  "launch.start_over_confirm_body":
    "ຕົວຕົນ, ຂໍ້ຄວາມ, ຜູ້ຕິດຕໍ່ ແລະ ກະເປົາເງິນຂອງທ່ານໃນໂທລະສັບນີ້ຈະຖືກທຳລາຍ ແລະ ທ່ານຈະເລີ່ມໃໝ່ເປັນຄົນໃໝ່ ຍົກເລີກຄືນບໍ່ໄດ້",

  // ---- App lock ----
  "lock.title": "Airhop ຖືກລັອກຢູ່",
  "lock.body": "ປົດລັອກດ້ວຍການລັອກໜ້າຈໍຂອງໂທລະສັບ",
  "lock.unlock": "ປົດລັອກ",
  "lock.auth_prompt": "ຢືນຢັນວ່າແມ່ນທ່ານເພື່ອເປີດ Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "ຊ່ອງເລີ່ມຕົ້ນ",
  "chat.channels.yours": "ຊ່ອງຂອງທ່ານ",
  "chat.channels.none": "ຍັງບໍ່ມີຊ່ອງ",
  "chat.channels.none_hint": "ແຕະ {plus} ຂ້າງເທິງເພື່ອເຂົ້າຮ່ວມ ຫຼື ສ້າງຊ່ອງ",
  "chat.channels.none_desc": "ຍັງບໍ່ມີຊ່ອງ ໃຊ້ປຸ່ມເພີ່ມຢູ່ສ່ວນຫົວເພື່ອເຂົ້າຮ່ວມ ຫຼື ສ້າງຊ່ອງ",
  "chat.channels.show_fewer": "ສະແດງຊ່ອງເລີ່ມຕົ້ນໜ້ອຍລົງ",
  "chat.channels.show_less": "ສະແດງໜ້ອຍລົງ",
  "chat.channels.info": "ຂໍ້ມູນຊ່ອງ",
  "chat.channels.pin": "ປັກໝຸດຊ່ອງ",
  "chat.channels.unpin": "ຖອນໝຸດຊ່ອງ",
  "chat.channels.mute": "ປິດສຽງຊ່ອງ",
  "chat.channels.unmute": "ເປີດສຽງຊ່ອງ",
  "chat.channels.leave": "ອອກຈາກຊ່ອງ",
  "chat.channels.leave_confirm": "ອອກ",
  "chat.channels.clear_body": "ລຶບຂໍ້ຄວາມທັງໝົດໃນ {name} ບໍ? ຍົກເລີກຄືນບໍ່ໄດ້",
  "chat.channels.leave_body":
    "ອອກຈາກ {name} ບໍ? ທ່ານຈະບໍ່ໄດ້ຮັບຂໍ້ຄວາມຂອງມັນອີກ ແລະ ປະຫວັດຂອງມັນຈະຖືກເອົາອອກຈາກອຸປະກອນນີ້",
  "chat.channels.more_options": "ຕົວເລືອກເພີ່ມເຕີມສຳລັບ {name}",
  "chat.channels.row_hint": "ແຕະສອງເທື່ອຄ້າງໄວ້ເພື່ອເບິ່ງຕົວເລືອກເພີ່ມເຕີມ",
  "chat.channels.teleported_tag": "{level}  ·  ຈາກທາງໄກ",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ລ້າງແຊັດ",
  "chat.dm.remove_contact": "ເອົາຜູ້ຕິດຕໍ່ອອກ",
  "chat.dm.block": "ບລັອກຄົນນີ້",
  "chat.dm.block_confirm": "ບລັອກ",
  "chat.dm.delete": "ລຶບແຊັດ",
  "chat.dm.delete_body":
    "ສິ່ງນີ້ຈະເອົາການສົນທະນາອອກຈາກລາຍການ ແລະ ລຶບຂໍ້ຄວາມຂອງມັນ ຜູ້ຕິດຕໍ່ຍັງຖືກເກັບໄວ້ ແລະ ຂໍ້ຄວາມໃໝ່ຈາກເຂົາເຈົ້າຈະເລີ່ມແຊັດໃໝ່",
  "chat.dm.in_range": "ຢູ່ໃນໄລຍະ",
  "chat.dm.row_hint": "ແຕະສອງເທື່ອຄ້າງໄວ້ເພື່ອເບິ່ງຕົວເລືອກເພີ່ມເຕີມ",
  "chat.dm.none": "ບໍ່ມີຂໍ້ຄວາມໂດຍກົງ",
  "chat.dm.none_desc": "ໄປທີ່ແຖບເມຊ ແລ້ວແຕະຄົນໃດໜຶ່ງເພື່ອເລີ່ມຂໍ້ຄວາມໂດຍກົງທີ່ເຂົ້າລະຫັດ",
  "chat.dm.contact_info": "ຂໍ້ມູນຜູ້ຕິດຕໍ່",
  "chat.group.info": "ຂໍ້ມູນກຸ່ມ",
  "chat.dm.pin": "ປັກໝຸດແຊັດ",
  "chat.dm.unpin": "ຖອນໝຸດແຊັດ",
  "chat.dm.mute": "ປິດສຽງແຊັດ",
  "chat.dm.unmute": "ເປີດສຽງແຊັດ",
  "chat.dm.clear_body": "ລຶບຂໍ້ຄວາມທັງໝົດກັບ {name} ບໍ? ຍົກເລີກຄືນບໍ່ໄດ້",
  "chat.dm.remove_contact_body":
    "ເອົາ {name} ອອກບໍ? ສິ່ງນີ້ຈະລຶບການສົນທະນາ ແລະ ລືມຜູ້ຕິດຕໍ່ນີ້ ເຂົາເຈົ້າຍັງຕິດຕໍ່ທ່ານໄດ້ຖ້າສົ່ງຂໍ້ຄວາມມາອີກ",
  "chat.dm.block_body":
    "ບລັອກ {name} ບໍ? ທ່ານຈະບໍ່ເຫັນເຂົາເຈົ້າໃນແຖບເມຊ ຫຼື ໄດ້ຮັບຂໍ້ຄວາມຈາກເຂົາເຈົ້າ ເຖິງວ່າເຂົາເຈົ້າຈະຢູ່ໃກ້",
  "chat.dm.more_options": "ຕົວເລືອກເພີ່ມເຕີມສຳລັບ {name}",
  "chat.dm.remove_contact_short": "ເອົາຜູ້ຕິດຕໍ່ອອກ",
  "chat.dm.block_short": "ບລັອກຜູ້ຕິດຕໍ່",
  "chat.dm.signing_key_refused":
    "ມີຄົນສະເໜີກະແຈອື່ນສຳລັບ {name} ແລະ Airhop ໄດ້ປະຕິເສດມັນ ແຊັດນີ້ຍັງໃຊ້ກະແຈເດີມທີ່ມີຢູ່",
  "chat.dm.delete_short": "ລຶບແຊັດ",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "ລ້າງຂໍ້ຄວາມ",
  "chat.clear_confirm": "ລ້າງ",
  "chat.group_badge": "ກຸ່ມ",
  "chat.more": "ເພີ່ມເຕີມ",
  "chat.no_messages": "ຍັງບໍ່ມີຂໍ້ຄວາມ",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ສະບັບຮ່າງ: {draft}",
  "chat.presence.nearby_none": "ບໍ່ມີໃຜຢູ່ໃກ້",
  "chat.presence.active_none": "ບໍ່ມີໃຜເຄື່ອນໄຫວ",
  "chat.you": "ທ່ານ",
  "chat.a11y.channel": "ຊ່ອງ {name}",
  "chat.a11y.group": "ກຸ່ມ {name}",
  "chat.a11y.muted": "ປິດສຽງແລ້ວ",
  "chat.a11y.pinned": "ປັກໝຸດແລ້ວ",
  "chat.pin_limit": "ປັກໝຸດແຊັດໄດ້ສູງສຸດ {max} ແຊັດ",
  "chat.pin_limit_body": "ຖອນໝຸດອັນໜຶ່ງເພື່ອໃຫ້ມີບ່ອນຫວ່າງ",

  // ---- Chats: start something new ----
  "chat.new.title": "ເລີ່ມສິ່ງໃໝ່",
  "chat.new.channel": "ສ້າງຊ່ອງສ່ວນຕົວ",
  "chat.new.channel_label": "ຊ່ອງສ່ວນຕົວ",
  "chat.new.channel_desc": "ຫ້ອງທີ່ທຸກຄົນທີ່ມີລິ້ງເຂົ້າຮ່ວມໄດ້ ສ້າງຊ່ອງ ຫຼື ເຂົ້າຮ່ວມດ້ວຍລິ້ງທີ່ທ່ານໄດ້ຮັບ",
  "chat.new.group": "ສ້າງກຸ່ມສ່ວນຕົວ",
  "chat.new.group_label": "ກຸ່ມສ່ວນຕົວ",
  "chat.new.group_desc": "ເລືອກຄົນສະເພາະ ສູງສຸດ 64 ຄົນ ຜ່ານບລູທູດ ແລະ ອິນເຕີເນັດເມື່ອເປີດຢູ່",
  "chat.new.place": "ໄປທີ່ສະຖານທີ່ດ້ວຍ geohash",
  "chat.new.place_label": "ໄປທີ່ສະຖານທີ່",
  "chat.new.place_desc": "ເປີດຊ່ອງພື້ນທີ່ບ່ອນໃດກໍໄດ້ດ້ວຍ geohash ຂອງມັນ",
  "chat.new.reach": "ການເຂົ້າເຖິງ",
  "chat.new.reach_internet": "ເຂົ້າເຖິງສະມາຊິກຜ່ານບລູທູດ ແລະ ອິນເຕີເນັດ",
  "chat.new.reach_mesh": "ໃຊ້ໄດ້ໃນໄລຍະບລູທູດ ບໍ່ຜ່ານອິນເຕີເນັດ",
  "chat.new.reach_internet_desc":
    "ເຂົ້າເຖິງສະມາຊິກຜ່ານອິນເຕີເນັດນຳ ຣີເລເຫັນໄດ້ວ່າຊ່ອງນີ້ມີການເຄື່ອນໄຫວ ແຕ່ບໍ່ເຄີຍເຫັນຂໍ້ຄວາມ ຫຼື ວ່າໃຜຢູ່ໃນນັ້ນ",
  "chat.new.reach_mesh_desc": "ຢູ່ໃນເມຊໃນພື້ນທີ່ ເປັນສ່ວນຕົວທີ່ສຸດ ບໍ່ມີຫຍັງອອກນອກໄລຍະບລູທູດ",
  "chat.new.join_link": "ເຂົ້າຮ່ວມຊ່ອງສ່ວນຕົວດ້ວຍລິ້ງເຊີນ",
  "chat.new.back_to_chooser": "ກັບໄປໜ້າເລືອກ",
  "chat.new.create_channel": "ສ້າງຊ່ອງ",
  "chat.new.name_required": "ໃສ່ຊື່ຊ່ອງກ່ອນ",
  "chat.new.name_taken": "ຊື່ນັ້ນມີຄົນໃຊ້ແລ້ວ",
  "chat.new.create": "ສ້າງ",
  "chat.new.e2ee": "ເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ ມີແຕ່ສະມາຊິກທີ່ອ່ານຂໍ້ຄວາມໄດ້",
  "chat.new.invite_only":
    "ເຊີນເທົ່ານັ້ນ ທຸກຄົນທີ່ທ່ານແບ່ງປັນລິ້ງໃຫ້ເຂົ້າຮ່ວມໄດ້ ມັນຖືກເຊື່ອງໄວ້ຈາກຄົນອື່ນທັງໝົດ ແມ່ນແຕ່ຄົນທີ່ຢູ່ໃກ້",
  "chat.new.name_exists": "ມີຊ່ອງທີ່ໃຊ້ຊື່ນີ້ຢູ່ແລ້ວ",
  "chat.new.reach_bluetooth_chip": "ບລູທູດເທົ່ານັ້ນ",
  "chat.new.reach_internet_chip": "ບລູທູດ + ອິນເຕີເນັດ",
  "chat.new.have_link": "ເຂົ້າຮ່ວມດ້ວຍລິ້ງເຊີນ",

  // ---- Chats: join by link ----
  "chat.join.title": "ເຂົ້າຮ່ວມດ້ວຍລິ້ງ",
  "chat.join.not_airhop": "ນັ້ນບໍ່ແມ່ນລິ້ງ Airhop",
  "chat.join.reach_internet": "ເຂົ້າເຖິງສະມາຊິກຜ່ານບລູທູດ ແລະ ອິນເຕີເນັດ",
  "chat.join.reach_mesh": "ຢູ່ໃນໄລຍະບລູທູດ",
  "chat.join.contact_card": "ລະຫັດຜູ້ຕິດຕໍ່ ເພີ່ມເຂົາເຈົ້າເຂົ້າໃນລາຍຊື່ຜູ້ຕິດຕໍ່ ແລະ ເປີດແຊັດ",
  "chat.join.unverified": "ກວດສອບລິ້ງນັ້ນບໍ່ໄດ້",
  "chat.join.unverified_body":
    "ລະຫັດຜູ້ຕິດຕໍ່ບໍ່ກົງກັບກະແຈຂອງມັນເອງ ຈຶ່ງບໍ່ໄດ້ເພີ່ມ ຂໍໃຫ້ເຂົາເຈົ້າສົ່ງລະຫັດໃໝ່ມາ",
  "chat.join.paste": "ວາງຈາກຄລິບບອດ",
  "chat.join.join": "ເຂົ້າຮ່ວມ",
  "chat.join.public_channel": "ຊ່ອງສາທາລະນະ {name} ທຸກຄົນທີ່ຢູ່ໃກ້ອ່ານໄດ້",
  "chat.join.private_channel": "ຊ່ອງສ່ວນຕົວ {name} {reach}",
  "chat.join.dm_with": "ຂໍ້ຄວາມໂດຍກົງກັບ {name}",
  "chat.join.joined_as": "ເຂົ້າຮ່ວມໃນນາມ {name}",
  "chat.join.name_clash_body":
    "ທ່ານຢູ່ໃນ {name} ອີກຊ່ອງໜຶ່ງແລ້ວ ຊື່ຊ່ອງເປັນພຽງປ້າຍຊື່ ຄຳເຊີນນີ້ຈຶ່ງເປີດຊ່ອງຂອງມັນເອງ ແລະ ຊ່ອງທີ່ທ່ານຢູ່ກໍບໍ່ຖືກແຕະຕ້ອງ",
  "chat.join.paste_hint":
    "ລິ້ງ Airhop ເລີ່ມດ້ວຍ airhop:// ວາງລິ້ງໃສ່ບ່ອນນີ້ ຫຼື ກວດເບິ່ງລິ້ງທີ່ຖືກຕື່ມໃສ່ຈາກລິ້ງທີ່ທ່ານແຕະ",
  "chat.join.key_note":
    "ຄຳເຊີນຊ່ອງສ່ວນຕົວມີກະແຈຢູ່ນຳ ການເຂົ້າຮ່ວມຈຶ່ງເກີດຂຶ້ນທັນທີ ແລະ ບໍ່ຕ້ອງຂໍຫຍັງຈາກຄົນອື່ນ",
  "chat.join.offline_note":
    "ໃຊ້ໄດ້ແບບອອບລາຍ ລິ້ງຖືກອ່ານໃນອຸປະກອນນີ້ ແລະ ຊ່ອງຈະເຂົ້າເຖິງຕາມທີ່ຜູ້ສ້າງຕັ້ງຄ່າໄວ້",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ເປີດຕາລາງນັ້ນບໍ່ໄດ້ ລອງໃໝ່ໃນອີກຈັກໜ່ອຍ",
  "chat.jump.title": "ໄປທີ່ສະຖານທີ່",
  "chat.jump.globe": "ເລືອກເທິງໜ່ວຍໂລກ",
  "chat.jump.globe_note": "ໝຸນໄປບ່ອນໃດກໍໄດ້ ໃຊ້ໄດ້ແບບອອບລາຍ",
  "chat.jump.saved": "ສະຖານທີ່ທີ່ບັນທຶກໄວ້",
  "chat.jump.nearby": "ຢູ່ໃກ້",
  "chat.jump.anywhere": "ເປີດຊ່ອງພື້ນທີ່ສາທາລະນະບ່ອນໃດກໍໄດ້ ແມ່ນແຕ່ບ່ອນທີ່ທ່ານບໍ່ໄດ້ຢູ່",
  "chat.jump.geohash_note":
    "ໃສ່ geohash ຂອງມັນ ທຸກຄົນທີ່ສະຖານທີ່ຢູ່ໃນຕາລາງນັ້ນຈະໃຊ້ຊ່ອງດຽວກັນ",
  "chat.jump.teleport_note":
    "ທ່ານຈະສະແດງເປັນຈາກທາງໄກ ບໍ່ແມ່ນຢູ່ໃກ້ ມັນເຂົ້າເຖິງຜ່ານອິນເຕີເນັດເທົ່ານັ້ນ",
  "chat.jump.level_cell": "ຕາລາງ {level}",
  "chat.jump.already_here": "ທ່ານຢູ່ທີ່ນີ້ແລ້ວ “ໄປ” ຈະເປີດຊ່ອງ {name} ຂອງທ່ານ",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "ເປີດຕາລາງທາງທິດເໜືອ",
  "chat.jump.open_ne": "ເປີດຕາລາງທາງທິດຕາເວັນອອກສຽງເໜືອ",
  "chat.jump.open_e": "ເປີດຕາລາງທາງທິດຕາເວັນອອກ",
  "chat.jump.open_se": "ເປີດຕາລາງທາງທິດຕາເວັນອອກສຽງໃຕ້",
  "chat.jump.open_s": "ເປີດຕາລາງທາງທິດໃຕ້",
  "chat.jump.open_sw": "ເປີດຕາລາງທາງທິດຕາເວັນຕົກສຽງໃຕ້",
  "chat.jump.open_w": "ເປີດຕາລາງທາງທິດຕາເວັນຕົກ",
  "chat.jump.open_nw": "ເປີດຕາລາງທາງທິດຕາເວັນຕົກສຽງເໜືອ",
  "chat.jump.open_place": "ເປີດ {name}",
  "chat.jump.remove_place": "ເອົາ {name} ອອກຈາກສະຖານທີ່ທີ່ບັນທຶກໄວ້",
  "chat.jump.go": "ໄປ",
  "chat.jump.how": "ວິທີຊອກຫາ geohash: ເປີດຊ່ອງພື້ນທີ່ > ແຕະຊື່ຂອງມັນ > ສຳເນົາຈາກບ່ອນນັ້ນ",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ລາກເພື່ອໝຸນ · ຖ່າງນິ້ວເພື່ອຊູມ · ແຕະເພື່ອໂຟກັສ",
  "chat.globe.zoom_in": "ຊູມເຂົ້າເພື່ອເລືອກຕາລາງ",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "ໄປທີ່ {cell}",
  "chat.globe.larger": "ຕາລາງໃຫຍ່ຂຶ້ນ",
  "chat.globe.smaller": "ຕາລາງນ້ອຍລົງ",
  "chat.globe.label": "ໜ່ວຍໂລກ, ຢູ່ກາງ {cell}",
  "chat.globe.adjust": "ປັດຂຶ້ນ ຫຼື ລົງເພື່ອປ່ຽນຂະໜາດຕາລາງ",

  // ---- Chats: private groups ----
  "chat.group.unreachable": "ເຂົ້າເຖິງສະມາຊິກທຸກຄົນບໍ່ໄດ້ ລອງໃໝ່ຕອນທີ່ເຂົາເຈົ້າຢູ່ໃກ້",
  "chat.group.you_were_added": "ທ່ານຖືກເພີ່ມເຂົ້າ {name}",
  "chat.timer.you_set_1": "ທ່ານຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 1 ມື້",
  "chat.timer.you_set_7": "ທ່ານຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 7 ມື້",
  "chat.timer.you_set_30": "ທ່ານຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 30 ມື້",
  "chat.timer.you_off": "ທ່ານປິດຂໍ້ຄວາມທີ່ຫາຍໄປ",
  "chat.timer.you_set_local_1": "ທ່ານຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 1 ມື້ໃນໂທລະສັບນີ້",
  "chat.timer.you_set_local_7": "ທ່ານຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 7 ມື້ໃນໂທລະສັບນີ້",
  "chat.timer.you_set_local_30": "ທ່ານຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 30 ມື້ໃນໂທລະສັບນີ້",
  "chat.timer.you_off_local": "ທ່ານປິດຂໍ້ຄວາມທີ່ຫາຍໄປໃນໂທລະສັບນີ້",
  "chat.timer.peer_set_1": "{name} ຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 1 ມື້",
  "chat.timer.peer_set_7": "{name} ຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 7 ມື້",
  "chat.timer.peer_set_30": "{name} ຕັ້ງຂໍ້ຄວາມທີ່ຫາຍໄປເປັນ 30 ມື້",
  "chat.timer.peer_off": "{name} ປິດຂໍ້ຄວາມທີ່ຫາຍໄປ",
  "chat.timer.sheet_shared":
    "ສຳລັບຂໍ້ຄວາມທີ່ສົ່ງນັບແຕ່ນີ້ໄປ ໃນໂທລະສັບທັງສອງ ແຕ່ລະຂໍ້ຄວາມຈະນັບຖອຍຫຼັງຈາກເວລາທີ່ສົ່ງໃນໂທລະສັບຂອງຜູ້ສົ່ງ ແລະ ຈາກເວລາທີ່ອ່ານຄັ້ງທຳອິດໃນອີກເຄື່ອງ ບໍ່ສາມາດປ້ອງກັນການຖ່າຍພາບໜ້າຈໍໄດ້",
  "chat.timer.sheet_pending":
    "ຕັ້ງໄວ້ໃນໂທລະສັບນີ້ ມັນຈະໄປຮອດ {name} ໃນເທື່ອຕໍ່ໄປທີ່ທ່ານເຊື່ອມຕໍ່ກັນ ແລ້ວຈຶ່ງມີຜົນໃນໂທລະສັບທັງສອງ",
  "chat.timer.sheet_bitchat":
    "ໃນໂທລະສັບນີ້ເທົ່ານັ້ນ ແອັບຂອງ {name} ບໍ່ຮອງຮັບຕົວຈັບເວລາຮ່ວມກັນ",
  "chat.timer.sheet_local":
    "ໃນໂທລະສັບນີ້ເທົ່ານັ້ນໃນຕອນນີ້ ຖ້າແອັບຂອງ {name} ຮອງຮັບຕົວຈັບເວລາຮ່ວມກັນ ມັນຈະໄປຮອດເຂົາເຈົ້າໃນເທື່ອຕໍ່ໄປທີ່ທ່ານເຊື່ອມຕໍ່ກັນ",
  "chat.group.invited": "ທ່ານຖືກເຊີນເຂົ້າ {name}",
  "chat.group.invited_you": "ເຊີນທ່ານເຂົ້າ {name}",
  "chat.group.decline": "ປະຕິເສດ",
  "chat.group.decline_title": "ປະຕິເສດຄຳເຊີນເຂົ້າ {name} ບໍ?",
  "chat.group.decline_body":
    "{name} ບໍ່ໄດ້ຢູ່ໃນລາຍຊື່ຜູ້ຕິດຕໍ່ຂອງທ່ານ ບລັອກເຂົາເຈົ້ານຳ ແລ້ວທ່ານຈະບໍ່ໄດ້ຮັບຄຳເຊີນ ຫຼື ຂໍ້ຄວາມຈາກເຂົາເຈົ້າອີກ",
  "chat.group.decline_block": "ປະຕິເສດ ແລະ ບລັອກ",
  "chat.group.you_were_removed":
    "ທ່ານຖືກເອົາອອກຈາກ {name} ທ່ານບໍ່ສາມາດອ່ານ ຫຼື ສົ່ງຂໍ້ຄວາມຢູ່ນີ້ໄດ້ອີກ",
  "chat.group.removed_you": "ເອົາທ່ານອອກຈາກ {name}",
  "chat.group.add_failed": "ເພີ່ມເຂົາເຈົ້າບໍ່ໄດ້",
  "chat.group.add_failed_body":
    "ບໍ່ມີຫຍັງປ່ຽນແປງ ເຂົາເຈົ້າອາດເຂົ້າເຖິງບໍ່ໄດ້ໃນຕອນນີ້, ກຸ່ມເຕັມແລ້ວທີ່ 64 ຄົນ ຫຼື ທ່ານບໍ່ແມ່ນຜູ້ສ້າງກຸ່ມ",
  "chat.group.remove_failed": "ເອົາເຂົາເຈົ້າອອກບໍ່ໄດ້",
  "chat.group.remove_failed_body": "ບໍ່ມີຫຍັງປ່ຽນແປງ ມີແຕ່ຜູ້ທີ່ສ້າງກຸ່ມເທົ່ານັ້ນທີ່ປ່ຽນສະມາຊິກໄດ້",
  "chat.group.leave_creator_body":
    "ອອກຈາກ {name} ບໍ? ທ່ານເປັນຜູ້ສ້າງກຸ່ມນີ້ ແລະ ມີແຕ່ຜູ້ສ້າງເທົ່ານັ້ນທີ່ເພີ່ມ ຫຼື ເອົາສະມາຊິກອອກໄດ້ ດັ່ງນັ້ນຫຼັງຈາກທ່ານອອກຈະບໍ່ມີໃຜເຮັດໄດ້ ປະຫວັດຂອງມັນຈະຖືກເອົາອອກຈາກອຸປະກອນນີ້",
  "chat.group.e2ee": "ເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ ມີແຕ່ສະມາຊິກທີ່ອ່ານຂໍ້ຄວາມໄດ້",
  "chat.group.cap": "ສູງສຸດ 64 ຄົນ ທີ່ທ່ານເລືອກເອງ ບໍ່ມີລິ້ງເຊີນ ຈຶ່ງບໍ່ມີໃຜເຂົ້າຮ່ວມໄດ້ຍ້ອນຖືກສົ່ງຕໍ່ລິ້ງ",
  "chat.group.reach":
    "ສະມາຊິກທີ່ຢູ່ໃນໄລຍະບລູທູດໄດ້ຮັບຂໍ້ຄວາມໂດຍກົງ ຄົນອື່ນໄດ້ຮັບຜ່ານອິນເຕີເນັດເມື່ອເປີດຢູ່ ຫຼື ເມື່ອເຂົາເຈົ້າກັບມາຢູ່ໃນໄລຍະ",
  "chat.group.members_label": "ສະມາຊິກ",
  "chat.group.none_in_range": "ບໍ່ມີໃຜຢູ່ໃນໄລຍະ ສະມາຊິກຕ້ອງຢູ່ໃກ້ຕອນທີ່ທ່ານສ້າງກຸ່ມ",
  "chat.group.create_title": "ສ້າງກຸ່ມ",
  "chat.group.name_placeholder": "ຊື່ກຸ່ມ",
  "chat.group.create": "ສ້າງ",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ເມຊໃນພື້ນທີ່ · ບລູທູດເທົ່ານັ້ນ",
  "chat.scope.mesh_desc":
    "ເຂົ້າເຖິງອຸປະກອນໃນໄລຍະບລູທູດ (ປະມານ 10 ຫາ 100 ແມັດ) ບໍ່ຕ້ອງໃຊ້ອິນເຕີເນັດ ເໝາະສຳລັບການປະສານງານໃນພື້ນທີ່",
  "chat.scope.block": "ຄຸ້ມ · ~100 ມ",
  "chat.scope.block_desc":
    "ຂອບເຂດລະດັບຄຸ້ມ ຂໍ້ຄວາມຖືກເຊື່ອມຜ່ານອິນເຕີເນັດ ເພື່ອໃຫ້ຄົນທີ່ຢູ່ໃກ້ແຕ່ຢູ່ນອກໄລຍະບລູທູດເຂົ້າຮ່ວມໄດ້",
  "chat.scope.neighborhood": "ບ້ານ · ~1 ກມ",
  "chat.scope.neighborhood_desc":
    "ຂອບເຂດລະດັບບ້ານ ມີຣີເລຊ່ວຍ ເພື່ອໃຫ້ເຂົ້າເຖິງຄົນທົ່ວພື້ນທີ່ໄດ້ ເຖິງວ່າບໍ່ມີການເຊື່ອມຕໍ່ບລູທູດໂດຍກົງ",
  "chat.scope.city": "ເມືອງ · ~10 ກມ",
  "chat.scope.city_desc":
    "ຊ່ອງທົ່ວເມືອງ ໃຊ້ຣີເລອິນເຕີເນັດຕາມພູມສາດເພື່ອເຂົ້າເຖິງຄົນທົ່ວເຂດຕົວເມືອງ",
  "chat.scope.province": "ແຂວງ ຫຼື ລັດ · ~100 ກມ",
  "chat.scope.province_desc":
    "ຂອບເຂດລະດັບແຂວງ ຫຼື ລັດ ເຊື່ອມຜ່ານອິນເຕີເນັດເພື່ອເຂົ້າເຖິງທົ່ວພາກພື້ນໃນໄລຍະຫຼາຍຮ້ອຍກິໂລແມັດ",
  "chat.scope.country": "ປະເທດ ຫຼື ພາກພື້ນ · ~1000 ກມ",
  "chat.scope.country_desc":
    "ຂອບເຂດທົ່ວປະເທດ ຜູ້ໃຊ້ Airhop ຫຼື bitchat ທຸກຄົນໃນພາກພື້ນເຂົ້າຮ່ວມ ແລະ ອ່ານຂໍ້ຄວາມໄດ້",
  "chat.transport.bluetooth": "ບລູທູດເທົ່ານັ້ນ",
  "chat.transport.both": "ບລູທູດ + ອິນເຕີເນັດ",
  "chat.transport.internet": "ອິນເຕີເນັດເທົ່ານັ້ນ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "ຄຳສັ່ງ /{cmd}: {hint}",
  "chat.cmd.hug_hint": "ສົ່ງການກອດອັນອົບອຸ່ນ",
  "chat.cmd.slap_hint": "ຕົບດ້ວຍປາເທຣົາໂຕໃຫຍ່",
  "chat.cmd.emote_needs_target": "ບອກວ່າໃຜ ເຊັ່ນ /{command} @ຊື່",
  "chat.status.sending": "ກຳລັງສົ່ງ…",
  "chat.status.undo_send": "ຍົກເລີກການສົ່ງ",
  "chat.status.undo": "ຍົກເລີກ",
  "chat.status.sent": "ສົ່ງແລ້ວ",
  "chat.status.received": "ໄດ້ຮັບແລ້ວ",
  "chat.status.failed": "ບໍ່ສຳເລັດ",
  "chat.status.canceled": "ຍົກເລີກແລ້ວ",
  "chat.status.waiting": "ລໍຖ້າ",
  "chat.status.sending_short": "ກຳລັງສົ່ງ",
  "chat.status.receiving": "ກຳລັງຮັບ",
  "chat.thread.not_available": "ບໍ່ມີໃຫ້ໃຊ້ຢູ່ນີ້",
  "chat.thread.relay_no_media": "ເຄື່ອງສົ່ງຜ່ານນຳສົ່ງຂໍ້ຄວາມ ແຕ່ບໍ່ເປີດໄຟລ໌ແນບ ຫຼື ຂໍ້ຄວາມສຽງ",
  "chat.thread.private_channel": "ຊ່ອງສ່ວນຕົວ",
  "chat.thread.location_channel": "ຊ່ອງພື້ນທີ່",
  "chat.thread.public_channel": "ຊ່ອງສາທາລະນະ",
  "chat.thread.notices": "ປະກາດສຳລັບຊ່ອງນີ້",
  "chat.thread.invite": "ເຊີນຄົນເຂົ້າຊ່ອງນີ້",
  "chat.thread.location_off": "ສະຖານທີ່ປິດຢູ່ · ເຂົ້າເຖິງສະເພາະຄົນທີ່ຢູ່ໃກ້",
  "chat.thread.not_in_range": "ບໍ່ໄດ້ຢູ່ໃກ້ ກຳລັງສົ່ງຜ່ານອິນເຕີເນັດ",
  "chat.thread.not_nearby": "ບໍ່ໄດ້ຢູ່ໃກ້ ຈະສົ່ງເມື່ອເຂົາເຈົ້າກັບມາຢູ່ໃນໄລຍະ ຫຼື ອອນລາຍ",
  "chat.thread.no_keys":
    "ທ່ານຕ້ອງຢູ່ໃນໄລຍະບລູທູດ ຫຼື ສະແກນລະຫັດຂອງເຂົາເຈົ້າ ຈຶ່ງຈະສົ່ງຂໍ້ຄວາມຫາເຂົາເຈົ້າໄດ້",
  "chat.geo.card_received":
    "{name} ແບ່ງປັນຂໍ້ມູນຕິດຕໍ່ຂອງເຂົາເຈົ້າ ແບ່ງປັນຂອງທ່ານກັບຄືນ ເພື່ອລົມກັນຕໍ່ໄດ້ຫຼັງຈາກຝ່າຍໃດຝ່າຍໜຶ່ງຍ້າຍໄປ",
  "chat.geo.exchange_complete": "ແລກປ່ຽນຂໍ້ມູນຕິດຕໍ່ແລ້ວ ຕອນນີ້ທ່ານຕິດຕໍ່ກັນໄດ້ຈາກທຸກບ່ອນ",
  "chat.geo.keep_person": "ເກັບຄົນນີ້ໄວ້",
  "chat.geo.keep_person_desc":
    "ແບ່ງປັນຂໍ້ມູນຕິດຕໍ່ຂອງທ່ານ ເພື່ອລົມກັນຕໍ່ໄດ້ຫຼັງຈາກຝ່າຍໃດຝ່າຍໜຶ່ງຍ້າຍໄປ ເຂົາເຈົ້າຈະຮູ້ຕົວຕົນຖາວອນຂອງທ່ານ",
  "chat.geo.card_sent": "ແບ່ງປັນແລ້ວ · ລໍຖ້າຂອງເຂົາເຈົ້າ",
  "chat.thread.left_cell":
    "ທ່ານອອກຈາກພື້ນທີ່ນີ້ແລ້ວ ເຂົາເຈົ້າຈຶ່ງຕິດຕໍ່ທ່ານຢູ່ນີ້ບໍ່ໄດ້ ແລກປ່ຽນຂໍ້ມູນຕິດຕໍ່ເພື່ອລົມກັນຕໍ່ໄດ້ທຸກບ່ອນ",
  "chat.thread.no_route": "ຕອນນີ້ເຂົ້າເຖິງເຂົາເຈົ້າບໍ່ໄດ້ ຂໍ້ຄວາມຈະຖືກສົ່ງເມື່ອມີເສັ້ນທາງ",
  "chat.thread.empty": "ຍັງບໍ່ມີຂໍ້ຄວາມ",
  "chat.thread.empty_desc": "ເລີ່ມການສົນທະນາທີ່ເຂົ້າລະຫັດ",
  "chat.thread.jump_latest": "ໄປທີ່ຂໍ້ຄວາມລ່າສຸດ",
  "chat.thread.nostr_key": "ກະແຈສາທາລະນະ Nostr",
  "chat.thread.in_range": "ຢູ່ໃນໄລຍະ",
  "chat.thread.message": "ຂໍ້ຄວາມ",
  "chat.thread.message_placeholder": "ຂໍ້ຄວາມ…",
  "chat.thread.length_full": "ຂໍ້ຄວາມເຕັມແລ້ວ",
  "chat.thread.waiting_for": "ລໍຖ້າ {name} ກັບມາ · {percent}",
  "chat.transfer.progress": "{done} ຈາກ {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "ເຫຼືອ {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "ອີກຝ່າຍ",
  "chat.thread.cancel_transfer": "ຍົກເລີກ {name}",
  "chat.thread.hide_transfer": "ເຊື່ອງຄວາມຄືບໜ້າ",
  "chat.thread.hide_transfer_hint": "ໄຟລ໌ຍັງຈະມາຮອດ",
  "chat.thread.bridged": "ຜ່ານຂົວ",
  "chat.thread.invite_body":
    "ມາເຂົ້າຮ່ວມ {channel} ກັບຂ້ອຍໃນ Airhop — ການສົ່ງຂໍ້ຄວາມເມຊແບບສ່ວນຕົວ ທີ່ອອກແບບມາໃຫ້ໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ",
  "chat.thread.view_info": "ເບິ່ງຂໍ້ມູນຂອງ {name}",
  "chat.board.urgent_one": "ປະກາດດ່ວນຈາກ {author} · {content}",
  "chat.board.urgent_one_anon": "ປະກາດດ່ວນ · {content}",
  "chat.thread.say_something": "ເວົ້າບາງຢ່າງໃນ {channel}",
  "chat.thread.unconfirmed_since": "ບໍ່ມີການຢືນຢັນການສົ່ງນັບແຕ່ {date}",
  "chat.thread.no_reach": "ບໍ່ມີຄົນຢູ່ໃກ້ · ຍັງບໍ່ມີໃຜໄດ້ຮັບຂໍ້ຄວາມນີ້",
  "chat.thread.channel_needs_internet":
    "ອິນເຕີເນັດປິດຢູ່ · ຊ່ອງນີ້ເຂົ້າເຖິງສະເພາະຄົນໃນໄລຍະບລູທູດ",
  "chat.thread.cell_needs_internet":
    "ອິນເຕີເນັດປິດຢູ່ · ຕາລາງນີ້ເຂົ້າເຖິງໄດ້ຜ່ານອິນເຕີເນັດເທົ່ານັ້ນ",
  "chat.thread.geo_dm_needs_internet":
    "ອິນເຕີເນັດປິດຢູ່ · ການສົນທະນານີ້ສົ່ງຜ່ານອິນເຕີເນັດເທົ່ານັ້ນ",
  "chat.thread.via_gateway": "ອິນເຕີເນັດປິດຢູ່ · ອຸປະກອນທີ່ຢູ່ໃກ້ກຳລັງນຳສົ່ງຂໍ້ຄວາມນີ້ອອນລາຍໃຫ້ທ່ານ",
  "chat.thread.group_queued": "ຍັງບໍ່ມີໃຜຈາກກຸ່ມນີ້ຢູ່ໃກ້ ມັນຈະໄປຮອດເຂົາເຈົ້າເມື່ອເຂົາເຈົ້າມາຢູ່ໃກ້",
  "chat.thread.no_group_key": "ທ່ານບໍ່ໄດ້ຢູ່ໃນກຸ່ມນີ້ແລ້ວ ຈຶ່ງສົ່ງຂໍ້ຄວາມນີ້ບໍ່ໄດ້",
  "chat.thread.no_reach_offline": "ອິນເຕີເນັດປິດຢູ່ ແລະ ບໍ່ມີຄົນຢູ່ໃກ້ · ຍັງບໍ່ມີໃຜໄດ້ຮັບຂໍ້ຄວາມນີ້",
  "chat.thread.mention": "ກ່າວເຖິງ {name}",
  "chat.thread.someone_talking": "{hold} {name} ກຳລັງເວົ້າ",
  "chat.thread.attach_note":
    "ວິດີໂອ ແລະ ໄຟລ໌ສົ່ງໄດ້ພາຍໃນໄລຍະບລູທູດເທົ່ານັ້ນ ຮູບພາບ ແລະ ຂໍ້ຄວາມສຽງຍັງໄປຮອດຜູ້ຕິດຕໍ່ທາງອິນເຕີເນັດໄດ້ ຂະນະທີ່ທ່ານອອນລາຍ",
  "chat.thread.media_securing": "ກຳລັງຕັ້ງການເຂົ້າລະຫັດກັບເຂົາເຈົ້າກ່ອນ ລອງໃໝ່ໃນອີກຈັກໜ່ອຍ",
  "chat.thread.media_unsupported":
    "ແອັບຂອງເຂົາເຈົ້າບໍ່ສາມາດຮັບຮູບພາບ ຫຼື ຂໍ້ຄວາມສຽງທີ່ເຂົ້າລະຫັດໄດ້ ຈຶ່ງບໍ່ໄດ້ສົ່ງ",
  "chat.thread.media_tor": "ຮູບພາບ ແລະ ຂໍ້ຄວາມສຽງສົ່ງຜ່ານອິນເຕີເນັດບໍ່ໄດ້ ຂະນະທີ່ Tor ເປີດຢູ່",
  "chat.thread.message_peer": "ສົ່ງຂໍ້ຄວາມຫາ {name}",
  "chat.thread.send": "ສົ່ງຂໍ້ຄວາມ",
  "chat.thread.group": "ກຸ່ມ",
  "chat.bridge.nearby_only": "ສະເພາະຄົນໃກ້: ບໍ່ໃຫ້ຂໍ້ຄວາມນີ້ຜ່ານຂົວເມຊ",
  "chat.bridge.nearby_label": "ສະເພາະຄົນໃກ້ · ຢູ່ໃນບລູທູດ",
  "chat.bridge.bridging_label": "ກຳລັງເຊື່ອມຫາພື້ນທີ່ໃກ້ຄຽງ · ແຕະເພື່ອສະເພາະຄົນໃກ້",
  "chat.screenshot.you_took": "ທ່ານຖ່າຍພາບໜ້າຈໍ",
  "chat.screenshot.you_took_private": "ທ່ານຖ່າຍພາບໜ້າຈໍ · ບໍ່ມີໃຜຖືກແຈ້ງ",
  "chat.screenshot.peer_took": "{name} ຖ່າຍພາບໜ້າຈໍ",
  "chat.screenshot.notified_dm": "{name} ໄດ້ຮັບແຈ້ງວ່າທ່ານຖ່າຍພາບໜ້າຈໍການສົນທະນານີ້",
  "chat.screenshot.notified": "ທຸກຄົນໃນຊ່ອງນີ້ໄດ້ຮັບແຈ້ງວ່າທ່ານຖ່າຍພາບໜ້າຈໍ",
  "chat.screenshot.not_notified":
    "ບໍ່ມີໃຜຖືກແຈ້ງ ຊ່ອງນີ້ເປັນສາທາລະນະ ການປະກາດການຖ່າຍພາບໜ້າຈໍຈະບັນທຶກວ່າທ່ານເຄີຍຢູ່ທີ່ນີ້",
  "chat.thread.error": "ຂໍ້ຜິດພາດ",
  "chat.thread.go_back": "ກັບຄືນ",
  "chat.bubble.via_bridge": "ຜ່ານຂົວເມຊ",
  "chat.bubble.view_profile": "ເບິ່ງໂປຣໄຟລ໌ຂອງ {name}",
  "chat.bubble.forwarded": "ສົ່ງຕໍ່ແລ້ວ",
  "chat.bubble.attachment": "ໄຟລ໌ແນບ",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "ແຕະສອງເທື່ອຄ້າງໄວ້ເພື່ອເບິ່ງຕົວເລືອກເພີ່ມເຕີມ",
  "chat.bubble.more_options": "ຕົວເລືອກເພີ່ມເຕີມ",
  "chat.bubble.open_link": "ເປີດ {link}",
  "chat.bubble.link_confirm_body":
    "ເປີດໃນບຣາວເຊີຂອງທ່ານ ຢູ່ນອກ Airhop ເວັບໄຊເຫັນທີ່ຢູ່ IP ຂອງທ່ານໄດ້",
  "chat.bubble.link_confirm_open": "ເປີດ",
  "chat.bubble.status_delivered": "ສົ່ງເຖິງແລ້ວ",
  "chat.bubble.status_read": "ອ່ານແລ້ວ",
  "chat.bubble.failed_retry": "ສົ່ງບໍ່ສຳເລັດ ແຕະເພື່ອລອງໃໝ່",

  // ---- Chats: message actions and info ----
  "chat.info.title": "ຂໍ້ມູນຂໍ້ຄວາມ",
  "chat.info.delivered_to": "ສົ່ງເຖິງ {name} ແລ້ວ",
  "chat.info.read_by": "{name} ອ່ານແລ້ວ",
  "chat.info.group_reach_desc": "ເຂົ້າເຖິງໄດ້ຕອນນີ້ ບໍ່ແມ່ນການຢືນຢັນການສົ່ງເຖິງ",
  "chat.info.group_alone": "ບໍ່ມີສະມາຊິກອື່ນ",
  "chat.info.today_at": "ມື້ນີ້ {time}",
  "chat.info.sending": "ກຳລັງສົ່ງ…",
  "chat.info.failed": "ສົ່ງບໍ່ສຳເລັດ",
  "chat.info.courier": "ຝາກໝູ່ນຳໄປສົ່ງ",
  "chat.info.courier_desc": "ຝາກໄວ້ກັບເມຊເພື່ອສົ່ງແບບພະຍາຍາມສຸດຄວາມສາມາດ",
  "chat.info.sent": "ສົ່ງແລ້ວ",
  "chat.info.queued": "ລໍຖ້າສົ່ງ",
  "chat.info.queued_desc": "ເກັບໄວ້ໃນໂທລະສັບນີ້ຈົນກວ່າຈະມີເສັ້ນທາງໄປຫາເຂົາເຈົ້າ",
  "chat.info.waiting": "ລໍຖ້າ…",
  "chat.info.reclaimed": "ເອົາຄືນແລ້ວ",
  "chat.info.reclaimed_desc": "ທ່ານເອົາການຈ່າຍເງິນນີ້ຄືນເຂົ້າກະເປົາເງິນແລ້ວ ມັນຈຶ່ງຈະບໍ່ຖືກສົ່ງ",
  "chat.action.info": "ຂໍ້ມູນຂໍ້ຄວາມ",
  "chat.action.save_photos": "ບັນທຶກໃສ່ຮູບພາບ",
  "chat.action.save_copy": "ບັນທຶກສຳເນົາ",
  "chat.action.forward": "ສົ່ງຕໍ່",
  "chat.action.select": "ເລືອກ",
  "chat.select.cancel": "ຍົກເລີກການເລືອກ",
  "chat.action.reply": "ຕອບກັບ",
  "chat.action.react": "ຕອບສະໜອງດ້ວຍ {emoji}",
  "chat.reply.replying_to": "ກຳລັງຕອບກັບ {name}",
  "chat.reply.cancel": "ຍົກເລີກການຕອບກັບ",
  "chat.reply.a11y": "ຕອບກັບ {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "ສະແດງຂໍ້ຄວາມທີ່ອ້າງອີງ",
  "chat.reaction.chip": "ການຕອບສະໜອງ {emoji}",
  "chat.preview.reaction": "ຕອບສະໜອງ {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "ແບ່ງປັນມາຈາກ bitchat Airhop ເປີດມັນບໍ່ໄດ້",
  "chat.remote_media.tap_load": "ແຕະເພື່ອໂຫຼດ",
  "chat.remote_media.loading": "ກຳລັງໂຫຼດ…",
  "chat.remote_media.failed": "ໂຫຼດບໍ່ໄດ້ ແຕະເພື່ອລອງໃໝ່",
  "chat.remote_media.internet_off": "ອິນເຕີເນັດປິດຢູ່",
  "chat.remote_media.tor_paused": "ຢຸດຊົ່ວຄາວຂະນະທີ່ Tor ເປີດຢູ່",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "ກ້ອງ",
  "chat.attach.camera_desc": "ຖ່າຍຮູບ ຫຼື ວິດີໂອ",
  "chat.attach.camera_desc_photo": "ຖ່າຍຮູບ",
  "chat.attach.video": "ບັນທຶກວິດີໂອ",
  "chat.attach.video_desc": "ບັນທຶກຄລິບສັ້ນ",
  "chat.attach.library": "ຄັງຮູບພາບ",
  "chat.attach.library_desc": "ເລືອກຈາກຄັງຂອງທ່ານ",
  "chat.attach.document": "ເອກະສານ",
  "chat.attach.document_desc": "ສົ່ງໄຟລ໌ໃດກໍໄດ້ ຫຼື PDF",
  "chat.attach.voice": "ຂໍ້ຄວາມສຽງ",
  "chat.attach.voice_desc": "ບັນທຶກ ແລະ ສົ່ງຂໍ້ຄວາມສຽງ",
  "chat.attach.ecash": "ສົ່ງ ecash",
  "chat.attach.ecash_desc": "ສົ່ງ sats ຂອງ Cashu ຈາກກະເປົາເງິນຂອງທ່ານ",
  "chat.attach.location": "ສະຖານທີ່",
  "chat.attach.location_desc": "ສົ່ງບ່ອນທີ່ທ່ານຢູ່ຕອນນີ້",
  "chat.attach.live": "ຖ່າຍທອດສົດ",
  "chat.attach.live_desc": "ຖ່າຍທອດກ້ອງຂອງທ່ານໃຫ້ຄົນທີ່ຢູ່ໃກ້",
  "chat.attach.title": "ແນບ",
  "chat.attach.send_anyway": "ສົ່ງເລີຍ",
  "chat.attach.bitchat_unopenable": "ເຂົາເຈົ້າອາດເປີດອັນນີ້ບໍ່ໄດ້",
  "chat.attach.bitchat_unopenable_body":
    "{name} ໃຊ້ bitchat ເຊິ່ງສະແດງຮູບພາບ ແລະ ຂໍ້ຄວາມສຽງ ແຕ່ສະແດງສິ່ງອື່ນເປັນໄຟລ໌ທີ່ເປີດບໍ່ໄດ້ ມັນຈະມາຮອດ ແຕ່ເຂົາເຈົ້າອາດເບິ່ງບໍ່ໄດ້",
  "chat.attach.file": "ແນບໄຟລ໌",
  "chat.attach.unavailable": "ໄຟລ໌ແນບໃຊ້ບໍ່ໄດ້ຢູ່ນີ້",
  "chat.attach.not_sent": "ບໍ່ໄດ້ສົ່ງໄຟລ໌ແນບ",
  "chat.attach.empty_file": "ໄຟລ໌ນັ້ນຫວ່າງເປົ່າ ຈຶ່ງບໍ່ມີຫຍັງໃຫ້ສົ່ງ",
  "chat.attach.read_failed": "ມີບາງຢ່າງຜິດພາດໃນການອ່ານໄຟລ໌ນັ້ນ ລອງໄຟລ໌ອື່ນ",
  "chat.attach.caption": "ເພີ່ມຄຳບັນຍາຍ…",
  "chat.attach.send": "ສົ່ງໄຟລ໌ແນບ",
  "chat.attach.generic": "ໄຟລ໌ແນບ",
  "chat.video_prep.preparing": "ກຳລັງກຽມວິດີໂອ",
  "chat.video_prep.retrying": "ກຳລັງເຮັດໃຫ້ນ້ອຍລົງ",
  "chat.video_prep.waiting": "ລໍຖ້າກຽມວິດີໂອ",
  "chat.video_prep.cancel": "ຢຸດກຽມວິດີໂອນີ້",
  "chat.video_prep.too_large": "ບໍ່ສາມາດເຮັດໃຫ້ວິດີໂອນີ້ນ້ອຍພໍທີ່ຈະສົ່ງໄດ້",
  "chat.video_prep.unreadable": "ເປີດວິດີໂອນີ້ບໍ່ໄດ້ ລອງວິດີໂອອື່ນ",
  "chat.video_prep.failed": "ມີບາງຢ່າງຜິດພາດໃນການກຽມວິດີໂອນັ້ນ ລອງໃໝ່",
  "chat.video_prep.interrupted": "ທ່ານອອກຈາກ Airhop ກ່ອນວິດີໂອພ້ອມ ລອງສົ່ງມັນອີກຄັ້ງ",
  "chat.trim.play": "ຫຼິ້ນຕົວຢ່າງ",
  "chat.trim.pause": "ຢຸດຕົວຢ່າງຊົ່ວຄາວ",
  "chat.trim.start": "ຈຸດເລີ່ມຂອງຄລິບ",
  "chat.trim.end": "ຈຸດສິ້ນສຸດຂອງຄລິບ",
  "chat.media.view_full": "ເບິ່ງຮູບເຕັມຈໍ",
  "chat.media.gone_photo": "ບໍ່ມີຮູບໃນອຸປະກອນນີ້",
  "chat.media.gone_video": "ບໍ່ມີວິດີໂອໃນອຸປະກອນນີ້",
  "chat.media.gone_voice": "ບໍ່ມີຂໍ້ຄວາມສຽງໃນອຸປະກອນນີ້",
  "chat.media.gone_file": "ບໍ່ມີໄຟລ໌ໃນອຸປະກອນນີ້",
  "chat.media.gone_note": "ຖືກລ້າງອອກຈາກໂທລະສັບນີ້ ຫຼື ບໍ່ໄດ້ຍ້າຍມາຈາກໂທລະສັບເກົ່າ",
  "chat.media.ask_resend": "ຂໍອີກຄັ້ງ",
  "chat.media.resend_draft": "ສົ່ງ {kind} ນັ້ນມາອີກຄັ້ງໄດ້ບໍ?",
  "chat.media.kind_photo": "ຮູບ",
  "chat.media.kind_video": "ວິດີໂອ",
  "chat.media.kind_voice": "ຂໍ້ຄວາມສຽງ",
  "chat.media.kind_file": "ໄຟລ໌",
  "chat.media.pause_voice": "ຢຸດຂໍ້ຄວາມສຽງຊົ່ວຄາວ",
  "chat.media.play_voice": "ຫຼິ້ນຂໍ້ຄວາມສຽງ",
  "chat.media.pause_video": "ຢຸດວິດີໂອຊົ່ວຄາວ",
  "chat.media.play_video": "ຫຼິ້ນວິດີໂອ",
  "chat.media.voice_back": "ຖອຍຫຼັງ 5 ວິນາທີ",
  "chat.media.voice_forward": "ໄປໜ້າ 5 ວິນາທີ",
  "chat.media.image": "ຮູບພາບ",
  "chat.media.tap_load_photo": "ແຕະເພື່ອໂຫຼດຮູບ",
  "chat.media.tap_load_voice": "ແຕະເພື່ອໂຫຼດຂໍ້ຄວາມສຽງ",
  "chat.media.open_document": "ເປີດ {name}",
  "chat.media.document": "ເອກະສານ",
  "chat.media.tap_load_video": "ແຕະເພື່ອໂຫຼດວິດີໂອ",
  "chat.media.video": "ວິດີໂອ",
  "chat.media.photo": "ຮູບພາບ",
  "chat.media.close_photo": "ປິດຮູບ",
  "chat.media.save_photo": "ບັນທຶກຮູບໃສ່ຮູບພາບຂອງທ່ານ",
  "chat.media.share_photo": "ແບ່ງປັນຮູບ",
  "chat.media.saved_videos": "ບັນທຶກໃສ່ວິດີໂອຂອງທ່ານແລ້ວ",
  "chat.media.saved_photos": "ບັນທຶກໃສ່ຮູບພາບຂອງທ່ານແລ້ວ",
  "chat.media.not_saved": "ບໍ່ໄດ້ບັນທຶກ",
  "chat.media.cant_open": "ເປີດໄຟລ໌ບໍ່ໄດ້",
  "chat.media.no_app": "ອຸປະກອນນີ້ບໍ່ມີແອັບທີ່ເປີດ ຫຼື ແບ່ງປັນໄຟລ໌ນີ້ໄດ້",
  "chat.media.open_failed": "ເປີດໄຟລ໌ບໍ່ໄດ້ ມັນອາດຖືກລ້າງອອກຈາກແຄຊແລ້ວ",
  "media.blocked.nostr_only":
    "ທ່ານຮູ້ຈັກຄົນນີ້ຜ່ານຣີເລເທົ່ານັ້ນ ໃຊ້ໄດ້ສະເພາະຂໍ້ຄວາມຕົວໜັງສື ຮູບພາບ, ໄຟລ໌ ແລະ ຂໍ້ຄວາມສຽງຕ້ອງໃຊ້ບລູທູດ",
  "media.blocked.private_channel":
    "ໄຟລ໌ແນບທີ່ກະຈາຍອອກມີລາຍເຊັນແຕ່ບໍ່ໄດ້ເຂົ້າລະຫັດ ການສົ່ງໄຟລ໌ແນບເຂົ້າຊ່ອງສ່ວນຕົວຈະເປີດເຜີຍມັນແບບບໍ່ເຂົ້າລະຫັດ ຂະນະທີ່ຂໍ້ຄວາມຢູ່ນີ້ຍັງເຂົ້າລະຫັດ",
  "media.blocked.private_group":
    "ໄຟລ໌ແນບທີ່ກະຈາຍອອກມີລາຍເຊັນແຕ່ບໍ່ໄດ້ເຂົ້າລະຫັດ ການສົ່ງໄຟລ໌ແນບເຂົ້າກຸ່ມສ່ວນຕົວຈະເປີດເຜີຍມັນແບບບໍ່ເຂົ້າລະຫັດ ຂະນະທີ່ຂໍ້ຄວາມຢູ່ນີ້ຍັງເຂົ້າລະຫັດ",
  "media.blocked.group_voice":
    "ສຽງສົດເຂົ້າເຖິງສະມາຊິກກຸ່ມໃນໄລຍະບລູທູດ ຕອນນີ້ບໍ່ມີໃຜຈາກກຸ່ມນີ້ຢູ່ໃນໄລຍະ ຂໍ້ຄວາມສຽງຫາກຸ່ມຕ້ອງໃຊ້ອິນເຕີເນັດ",
  "media.blocked.group_voice_tor":
    "ສຽງສົດເຂົ້າເຖິງສະມາຊິກກຸ່ມໃນໄລຍະບລູທູດ ຕອນນີ້ບໍ່ມີໃຜຈາກກຸ່ມນີ້ຢູ່ໃນໄລຍະ ຂໍ້ຄວາມສຽງສົ່ງຜ່ານອິນເຕີເນັດບໍ່ໄດ້ ຂະນະທີ່ Tor ເປີດຢູ່",
  "media.blocked.group_voice_off":
    "ການເວົ້າໃນກຸ່ມໃຊ້ສຽງສົດ ເຊິ່ງປິດຢູ່ ເປີດມັນໃນການຕັ້ງຄ່າເພື່ອເຂົ້າເຖິງສະມາຊິກໃນໄລຍະບລູທູດ",
  "media.blocked.location_channel":
    "ຊ່ອງພື້ນທີ່ເຂົ້າເຖິງຄົນຜ່ານອິນເຕີເນັດ ແຕ່ຮູບພາບ, ໄຟລ໌ ແລະ ຂໍ້ຄວາມສຽງເດີນທາງຜ່ານບລູທູດ ຈຶ່ງຈະບໍ່ມີວັນໄປຮອດ",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "ແບ່ງປັນສະຖານທີ່ແລ້ວ",
  "chat.location.received_summary": "ແບ່ງປັນສະຖານທີ່ຂອງເຂົາເຈົ້າ",
  "chat.location.title": "ສະຖານທີ່",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "ເປີດໃນແຜນທີ່",
  "chat.location.no_forward": "ສະຖານທີ່ບໍ່ຖືກສົ່ງຕໍ່",
  "chat.location.no_forward_body":
    "ສະຖານທີ່ຖືກສົ່ງຫາຄົນດຽວ ຖ້າຢາກໃຫ້ຄົນອື່ນມີ ໃຫ້ແບ່ງປັນສະຖານທີ່ຂອງທ່ານເອງແທນ",
  "chat.location.no_fix": "ອະນຸຍາດສະຖານທີ່ເພື່ອເບິ່ງວ່າຢູ່ໄກປານໃດ",
  "chat.location.send_title": "ສົ່ງສະຖານທີ່ຂອງທ່ານ",
  "chat.location.send_body": "{name} ຈະເຫັນຈຸດດຽວ: ບ່ອນທີ່ທ່ານຢູ່ຕອນນີ້ ມັນບໍ່ອັບເດດຕໍ່ໄປ",
  "chat.location.send": "ສົ່ງສະຖານທີ່",
  "chat.location.finding": "ກຳລັງຊອກຫາສະຖານທີ່ຂອງທ່ານ…",
  "chat.location.no_location": "ຮັບສະຖານທີ່ຂອງທ່ານບໍ່ໄດ້",
  "chat.location.no_location_body":
    "ອະນຸຍາດການເຂົ້າເຖິງສະຖານທີ່ ແລະ ກວດໃຫ້ແນ່ໃຈວ່າບໍລິການສະຖານທີ່ເປີດຢູ່ ແລ້ວລອງໃໝ່",
  "chat.location.not_delivered": "ສົ່ງສະຖານທີ່ຂອງທ່ານບໍ່ໄດ້",
  "chat.location.not_delivered_body":
    "ສະຖານທີ່ມີຄ່າສົ່ງສະເພາະຕອນທີ່ຍັງເປັນປັດຈຸບັນ ຈຶ່ງບໍ່ຖືກເກັບໄວ້ສົ່ງພາຍຫຼັງ ລອງໃໝ່ເມື່ອເຂົ້າເຖິງ {name} ໄດ້",
  "chat.location.direction.n": "ທິດເໜືອ",
  "chat.location.direction.ne": "ທິດຕາເວັນອອກສຽງເໜືອ",
  "chat.location.direction.e": "ທິດຕາເວັນອອກ",
  "chat.location.direction.se": "ທິດຕາເວັນອອກສຽງໃຕ້",
  "chat.location.direction.s": "ທິດໃຕ້",
  "chat.location.direction.sw": "ທິດຕາເວັນຕົກສຽງໃຕ້",
  "chat.location.direction.w": "ທິດຕາເວັນຕົກ",
  "chat.location.direction.nw": "ທິດຕາເວັນຕົກສຽງເໜືອ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ສົ່ງສຽງກະດິ່ງແລ້ວ",
  "chat.ring.received_summary": "ກົດກະດິ່ງຫາທ່ານ",
  "chat.ring.alert.title": "{sender} ກຳລັງກົດກະດິ່ງ",
  "chat.ring.alert.body": "ກວດເບິ່ງຂໍ້ຄວາມຂອງທ່ານ",
  "chat.ring.alert.open": "ເປີດ",
  "chat.ring.alert.snooze": "ເລື່ອນໄປ 1 ຊົ່ວໂມງ",
  "chat.ring.sent_snoozed": "ສົ່ງສຽງກະດິ່ງແລ້ວ · ເລື່ອນໄວ້",
  "chat.ring.sent_too_soon": "ສົ່ງສຽງກະດິ່ງແລ້ວ · ໄວເກີນໄປ",
  "chat.ring.sent_not_allowed": "ສົ່ງສຽງກະດິ່ງແລ້ວ · ບໍ່ອະນຸຍາດ",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ຂໍ້ຄວາມສຽງໃຊ້ບໍ່ໄດ້ຢູ່ນີ້",
  "chat.voice.hold_live": "ກົດຄ້າງເພື່ອເວົ້າສົດ",
  "chat.voice.hold_record": "ກົດຄ້າງເພື່ອບັນທຶກຂໍ້ຄວາມສຽງ",
  "chat.voice.cancel_recording": "ຍົກເລີກການບັນທຶກ",
  "chat.voice.slide_cancel": "ເລື່ອນເພື່ອຍົກເລີກ",
  "chat.voice.release_cancel": "ປ່ອຍເພື່ອຍົກເລີກ",
  "chat.voice.a11y_toggle": "ແຕະສອງເທື່ອເພື່ອເລີ່ມ ຫຼື ຢຸດເວົ້າ",
  "chat.voice.limit_reached": "ຮອດຂີດຈຳກັດ 2 ນາທີແລ້ວ ປ່ອຍເພື່ອສົ່ງ",
  "chat.voice.limit_sent": "ຮອດຂີດຈຳກັດ 2 ນາທີແລ້ວ ສົ່ງຂໍ້ຄວາມສຽງແລ້ວ",
  "chat.voice.stop_send": "ຢຸດບັນທຶກ ແລະ ສົ່ງ",
  "chat.voice.not_recorded": "ບັນທຶກຂໍ້ຄວາມສຽງບໍ່ໄດ້",
  "chat.video_note.hold": "ກົດຄ້າງເພື່ອບັນທຶກຂໍ້ຄວາມວິດີໂອ",
  "chat.video_note.a11y_toggle": "ແຕະສອງເທື່ອເພື່ອເລີ່ມ ຫຼື ຢຸດບັນທຶກ",
  "chat.video_note.not_recorded": "ບັນທຶກຂໍ້ຄວາມວິດີໂອບໍ່ໄດ້",
  "chat.video_note.limit_sent": "ໝົດເວລາ ສົ່ງຂໍ້ຄວາມວິດີໂອແລ້ວ",
  "chat.video_note.a11y": "ຂໍ້ຄວາມວິດີໂອ, ແຕະສອງເທື່ອເພື່ອເປີດສຽງ",
  "chat.video_note.sound_on": "ເປີດສຽງ",
  "chat.video_note.sound_off": "ປິດສຽງ",
  "chat.live_video.preview": "ວິດີໂອສົດ",
  "chat.live_video.badge": "ສົດ",
  "chat.live_video.reconnecting": "ກຳລັງເຊື່ອມຕໍ່ຄືນ…",
  "chat.live_video.a11y": "{name} ກຳລັງຖ່າຍທອດສົດ ແຕະສອງເທື່ອເພື່ອເບິ່ງ",
  "chat.live_video.live_from": "{name} ກຳລັງຖ່າຍທອດສົດ",
  "chat.live_video.sound": "ສຽງ",
  "chat.live_video.ended": "ການຖ່າຍທອດສິ້ນສຸດແລ້ວ",
  "chat.live_video.title": "ວິດີໂອສົດ",
  "chat.live_video.go_live": "ຖ່າຍທອດສົດ",
  "chat.live_video.end": "ສິ້ນສຸດ",
  "chat.live_video.ending": "ກຳລັງສິ້ນສຸດ…",
  "chat.live_video.end_title": "ສິ້ນສຸດວິດີໂອສົດບໍ?",
  "chat.live_video.end_body":
    "ການສິ້ນສຸດຈະເກັບວິດີໂອທີ່ບັນທຶກໄວ້ໃນແຊັດນີ້ ການລຶບຖິ້ມຈະບອກທຸກຄົນທີ່ກຳລັງເບິ່ງໃຫ້ລຶບມັນຖິ້ມ",
  "chat.live_video.discard": "ລຶບຖິ້ມ",
  "chat.live_video.keep": "ຖ່າຍທອດຕໍ່",
  "chat.live_video.audience_room": "ທຸກຄົນໃນໄລຍະບລູທູດເບິ່ງໄດ້",
  "chat.live_video.audience_dm": "ມີແຕ່ {name} ທີ່ເບິ່ງໄດ້",
  "chat.live_video.nobody": "ຕອນນີ້ບໍ່ມີໃຜຢູ່ໃນໄລຍະທີ່ຈະເບິ່ງ",
  "chat.live_video.signal_good": "ທັນເວລາ",
  "chat.live_video.signal_weak": "ກຳລັງຊ້າລົງ",
  "chat.live_video.signal_poor": "ຊ້າເກີນໄປສຳລັບວິດີໂອ ກຳລັງສົ່ງສະເພາະສຽງ",
  "chat.live_video.mic": "ໄມໂຄຣໂຟນ",
  "chat.live_video.no_sound": "ບໍ່ມີສຽງ",
  "chat.live_video.flip": "ສະຫຼັບກ້ອງ",
  "chat.live_video.camera_lost": "ກ້ອງຢຸດເຮັດວຽກ ການຖ່າຍທອດຈຶ່ງສິ້ນສຸດ",
  "chat.live_video.failed": "ຖ່າຍທອດສົດບໍ່ໄດ້",
  "chat.live_video.kept_here":
    "ຍາວເກີນໄປທີ່ຈະສົ່ງເປັນໄຟລ໌ ທຸກຄົນທີ່ເບິ່ງຈະເກັບສຳເນົາຂອງຕົນເອງໄວ້",
  "chat.voice.lift_lock": "ເລື່ອນຂຶ້ນເພື່ອບັນທຶກໂດຍບໍ່ຕ້ອງກົດຄ້າງ",
  "chat.voice.live_speaking": "{name} ກຳລັງເວົ້າ",
  "chat.voice.live_ended": "ສິ້ນສຸດແລ້ວ",
  "chat.voice.live_stopped": "ສຽງສົດສິ້ນສຸດແລ້ວ",
  "voice.unavailable": "ສຽງສົດໃຊ້ບໍ່ໄດ້",
  "voice.recording_stopped": "ການບັນທຶກຢຸດແລ້ວ",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "ການເຂົ້າເຖິງກ້ອງ",
  "chat.perm.camera_purpose": "ຖ່າຍຮູບເພື່ອສົ່ງ",
  "chat.perm.photo_label": "ການເຂົ້າເຖິງຮູບພາບ",
  "chat.perm.photo_purpose": "ເລືອກຮູບ ຫຼື ວິດີໂອເພື່ອສົ່ງ",
  "chat.perm.photo_save_purpose": "ບັນທຶກອັນນີ້ໃສ່ຮູບພາບຂອງທ່ານ",
  "chat.perm.mic_label": "ການເຂົ້າເຖິງໄມໂຄຣໂຟນ",
  "chat.perm.mic_live_purpose": "ລົມກັບຄົນທີ່ຢູ່ໃກ້",
  "chat.perm.mic_note_purpose": "ບັນທຶກຂໍ້ຄວາມສຽງ",
  "chat.perm.video_note_purpose": "ບັນທຶກຂໍ້ຄວາມວິດີໂອ",
  "chat.perm.live_video_purpose": "ຖ່າຍທອດສົດ",
  "chat.perm.recording_stopped": "ການບັນທຶກຢຸດແລ້ວ",
  "chat.perm.record_failed": "ເລີ່ມບັນທຶກບໍ່ໄດ້ ກວດເບິ່ງການອະນຸຍາດໄມໂຄຣໂຟນ",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "ເກັບເອົາແລ້ວ",
  "chat.ecash.reclaimed": "ເອົາຄືນແລ້ວ",
  "chat.ecash.locked": "ລັອກໄວ້ໃຫ້ຄົນອື່ນ",
  "chat.ecash.claiming": "ກຳລັງເກັບເອົາ…",
  "chat.ecash.claim": "ເກັບເອົາ",
  "chat.ecash.claim_amount": "ເກັບເອົາ {amount} {unit}",
  "chat.ecash.already_claimed": "ເກັບເອົາແລ້ວ",
  "chat.ecash.already_claimed_body":
    "ທຸກຢ່າງໃນໂທເຄັນນີ້ຢູ່ໃນກະເປົາເງິນຂອງທ່ານແລ້ວ ຈຶ່ງບໍ່ມີຫຍັງຖືກເພີ່ມ",

  // ---- Chats: channel info ----
  "chat.info.about": "ກ່ຽວກັບ",
  "chat.info.group_desc": "ກຸ່ມສ່ວນຕົວ ມີແຕ່ສະມາຊິກທີ່ອ່ານໄດ້ ຜ່ານບລູທູດ ຫຼື ອິນເຕີເນັດ",
  "chat.info.teleported_desc":
    "ຊ່ອງພື້ນທີ່ສາທາລະນະສຳລັບຕາລາງ geohash ນີ້ ທຸກຄົນໃນຕາລາງ ທັງໃນ Airhop ແລະ bitchat ໃຊ້ຊ່ອງນີ້ຮ່ວມກັນຜ່ານອິນເຕີເນັດ ທ່ານເຂົ້າມາຈາກທາງໄກ ບໍ່ໄດ້ຢູ່ທີ່ນີ້ແທ້",
  "chat.info.custom_desc":
    "ຊ່ອງທີ່ກຳນົດເອງ ທຸກຄົນທີ່ຮູ້ຊື່ເຂົ້າຮ່ວມໄດ້ຈາກອຸປະກອນ Airhop ຫຼື bitchat ໃດກໍໄດ້",
  "chat.info.private_e2ee": "ສ່ວນຕົວ · ເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ",
  "chat.info.public_plain": "ສາທາລະນະ · ບໍ່ໄດ້ເຂົ້າລະຫັດ",
  "chat.info.teleport_privacy":
    "ບ່ອນທີ່ທ່ານເຂົ້າມາຈາກທາງໄກ ມັນເຂົ້າເຖິງທຸກຄົນໃນຕາລາງນີ້ຜ່ານອິນເຕີເນັດ ແລະ ບໍ່ເຂົ້າເຖິງໃຜໃນໄລຍະບລູທູດ",
  "chat.info.location_off_privacy":
    "ສະຖານທີ່ປິດຢູ່ ຊ່ອງນີ້ຈຶ່ງເຂົ້າເຖິງອຸປະກອນທີ່ຢູ່ໃກ້ຜ່ານບລູທູດເທົ່ານັ້ນ ເປີດສະຖານທີ່ເພື່ອເຂົ້າເຖິງຕາລາງພື້ນທີ່ຂອງມັນຜ່ານອິນເຕີເນັດ",
  "chat.info.invite_privacy":
    "ມີແຕ່ຄົນທີ່ທ່ານເຊີນຜ່ານລິ້ງທີ່ອ່ານໄດ້ ມັນຖືກເຊື່ອງໄວ້ຈາກຄົນອື່ນທັງໝົດ ແມ່ນແຕ່ຄົນທີ່ຢູ່ໃກ້",
  "chat.info.public_privacy":
    "ທຸກຄົນທີ່ເຂົ້າຮ່ວມອ່ານທຸກຂໍ້ຄວາມໄດ້ ໃຊ້ຂໍ້ຄວາມໂດຍກົງສຳລັບການສົນທະນາສ່ວນຕົວ ຂໍ້ຄວາມໂດຍກົງເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ",
  "chat.info.remove_member": "ເອົາສະມາຊິກອອກ",
  "chat.info.remove_member_body":
    "ເອົາ {name} ອອກຈາກກຸ່ມບໍ? ກະແຈກຸ່ມຈະຖືກປ່ຽນໃໝ່ ເພື່ອໃຫ້ເຂົາເຈົ້າອ່ານຂໍ້ຄວາມໃໝ່ບໍ່ໄດ້ອີກ",
  "chat.info.message_member": "ສົ່ງຂໍ້ຄວາມຫາ {name}",
  "chat.info.remove_member_a11y": "ເອົາ {name} ອອກ",
  "chat.info.no_addable": "ບໍ່ມີຄົນທີ່ເຂົ້າເຖິງໄດ້ໃຫ້ເພີ່ມ ສະມາຊິກຕ້ອງຢູ່ໃກ້",
  "chat.info.teleported_tag": "{level}  ·  ຈາກທາງໄກ",
  "chat.info.active": "ເຄື່ອນໄຫວ",
  "chat.info.members": "ສະມາຊິກ",
  "chat.info.bookmark": "ບຸກມາກບ່ອນນີ້",
  "chat.info.remove_bookmark": "ເອົາບຸກມາກອອກ",
  "chat.info.default_notice": "ອອກຈາກຊ່ອງເລີ່ມຕົ້ນບໍ່ໄດ້ ມັນເປັນສ່ວນໜຶ່ງຂອງໂປຣໂຕຄໍເມຊ Airhop",
  "chat.info.custom_channel": "ຊ່ອງທີ່ກຳນົດເອງ",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "ສຳເນົາ geohash",
  "chat.info.relays": "ຣີເລ",
  "chat.info.show_relays": "ສະແດງຣີເລທີ່ນຳສົ່ງຊ່ອງນີ້",
  "chat.info.relay_custom": "ກຳນົດເອງ",
  "chat.info.relays_none": "ບໍ່ມີ ຕອນນີ້ຕາລາງນີ້ໃຊ້ບລູທູດເທົ່ານັ້ນ",
  "chat.info.search_members": "ຊອກຫາສະມາຊິກ",
  "chat.info.search_members_placeholder": "ຊອກຫາສະມາຊິກ…",
  "chat.info.teleported": "ຈາກທາງໄກ",
  "chat.info.creator": "ຜູ້ສ້າງ",
  "chat.info.no_matches": "ບໍ່ມີຜົນທີ່ກົງກັນ",
  "chat.info.no_one_here": "ຍັງບໍ່ມີໃຜຢູ່ນີ້",
  "chat.info.add_members": "ເພີ່ມສະມາຊິກ",
  "chat.info.add_selected": "ເພີ່ມສະມາຊິກທີ່ເລືອກ",
  "chat.info.add": "ເພີ່ມ",
  "chat.info.leave_group": "ອອກຈາກກຸ່ມ",
  "chat.info.leave_channel": "ອອກຈາກຊ່ອງ",
  "chat.info.leave": "ອອກ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "ແຊັດກັນນັບແຕ່ {date}",
  "chat.contact.verified_since": "ກວດສອບແລ້ວນັບແຕ່ {date}",
  "chat.contact.anonymous": "ບໍ່ລະບຸຕົວຕົນ",
  "chat.contact.anonymous_desc": "ຊື່ແຝງ geohash ທີ່ບໍ່ມີຕົວຕົນຖາວອນໃຫ້ກວດສອບ",
  "chat.contact.verified": "ກວດສອບແລ້ວ",
  "chat.contact.verified_desc": "ສະແກນລະຫັດ QR ຂອງເຂົາເຈົ້າແລ້ວ",
  "chat.contact.verified_desc_compared": "ທຽບລະຫັດກັບເຂົາເຈົ້າແລ້ວ",
  "chat.contact.not_verified": "ຍັງບໍ່ໄດ້ກວດສອບ",
  "chat.contact.not_verified_desc":
    "ສະແກນລະຫັດຂອງເຂົາເຈົ້າ ຫຼື ທຽບລະຫັດທາງໂທລະສັບ ເພື່ອຢືນຢັນວ່າແມ່ນເຂົາເຈົ້າແທ້",
  "chat.contact.e2ee": "ເຂົ້າລະຫັດຕົ້ນທາງເຖິງປາຍທາງ",
  "chat.contact.e2ee_nostr": "ຫໍ່ແບບ gift wrap ຕາມ NIP-17 ຣີເລຈຶ່ງອ່ານບໍ່ໄດ້",
  "chat.contact.e2ee_mesh": "Noise XX ແລະ Double Ratchet ລະຫວ່າງອຸປະກອນ Airhop",
  "chat.contact.copy_nostr": "ສຳເນົາກະແຈສາທາລະນະ Nostr",
  "chat.contact.nostr_key": "ກະແຈສາທາລະນະ Nostr",
  "chat.contact.cell_key_note":
    "ກະແຈນີ້ເປັນຂອງພື້ນທີ່ທີ່ທ່ານພົບກັນ ມັນຈະປ່ຽນຖ້າຝ່າຍໃດຝ່າຍໜຶ່ງຍ້າຍໄປ ແລະ ການສົນທະນາຈະສິ້ນສຸດໄປພ້ອມກັນ ແລກປ່ຽນຂໍ້ມູນຕິດຕໍ່ເພື່ອລົມກັນຕໍ່ໄດ້ທຸກບ່ອນ",
  "chat.contact.peer_name": "ຊື່ໃນເມຊ",
  "chat.contact.peer_id": "ID ເມຊ",
  "chat.contact.rename": "ປ່ຽນຊື່",
  "chat.contact.rename_needs_contact":
    "ທ່ານປ່ຽນຊື່ຄົນທີ່ທ່ານມີກະແຈໄດ້ ແລກປ່ຽນຂໍ້ມູນຕິດຕໍ່ກ່ອນ ແລ້ວອັນນີ້ຈະເປັນຊື່ທີ່ມີແຕ່ທ່ານເຫັນ",
  "chat.contact.rename_needs_keys":
    "ຍັງບໍ່ມີກະແຈສຳລັບຜູ້ຕິດຕໍ່ນີ້ ສົ່ງຂໍ້ຄວາມຫາເຂົາເຈົ້າ ຫຼື ສະແກນລະຫັດຂອງເຂົາເຈົ້າ ແລ້ວທ່ານຈະຕັ້ງຊື່ທີ່ມີແຕ່ທ່ານເຫັນໃຫ້ເຂົາເຈົ້າໄດ້",
  "chat.contact.renamed_by_you": "ຊື່ທີ່ທ່ານຕັ້ງໃຫ້ເຂົາເຈົ້າ",
  "chat.contact.copy_peer_id": "ສຳເນົາ ID ເມຊ",
  "chat.contact.verify": "ກວດສອບຜູ້ຕິດຕໍ່",
  "chat.contact.allow_ring": "ອະນຸຍາດການກົດກະດິ່ງ",
  "chat.contact.allow_ring_desc":
    "ໃຫ້ເຂົາເຈົ້າກົດກະດິ່ງໂທລະສັບຂອງທ່ານເພື່ອເອີ້ນຄວາມສົນໃຈ ເຖິງວ່າການສົນທະນານີ້ຈະປິດສຽງຢູ່ ໂໝດປິດສຽງ ແລະ ຫ້າມລົບກວນຍັງມີຜົນຢູ່",
  "chat.contact.allow_ring_needs_keys":
    "ຍັງບໍ່ມີກະແຈສຳລັບຜູ້ຕິດຕໍ່ນີ້ ສົ່ງຂໍ້ຄວາມຫາເຂົາເຈົ້າ ຫຼື ສະແກນລະຫັດຂອງເຂົາເຈົ້າ ເພື່ອໃຫ້ເຂົາເຈົ້າກົດກະດິ່ງຫາທ່ານໄດ້",
  "chat.contact.allow_ring_master_off":
    "ບໍ່ມີໃຜກົດກະດິ່ງໂທລະສັບຂອງທ່ານໄດ້ ຈົນກວ່າທ່ານຈະເປີດ {setting} ໃນການຕັ້ງຄ່າ",
  "chat.contact.ring_action": "ກົດກະດິ່ງ",
  "chat.contact.ringing": "ກຳລັງກົດກະດິ່ງ…",
  "chat.contact.ring_hint_nearby": "ກົດກະດິ່ງໄດ້ສະເພາະຕອນທີ່ເຂົາເຈົ້າຢູ່ໃກ້",
  "chat.contact.ring_hint_not_allowed": "ເຂົາເຈົ້າຍັງບໍ່ໄດ້ອະນຸຍາດໃຫ້ທ່ານກົດກະດິ່ງຫາເຂົາເຈົ້າ",
  "chat.contact.ring_hint_snoozed": "ເຂົາເຈົ້າເລື່ອນການກົດກະດິ່ງໄວ້ຊົ່ວຄາວ",
  "chat.contact.ring_hint_too_soon": "ເຂົາເຈົ້າຫາກໍ່ຖືກກົດກະດິ່ງເມື່ອຄູ່ໜຶ່ງ",
  "chat.contact.ring_hint_again_in": "ກົດກະດິ່ງອີກຄັ້ງໃນ {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ປະກາດ",
  "chat.notices.post_area": "ໂພສປະກາດໃນພື້ນທີ່ນີ້",
  "chat.notices.post_mesh": "ໂພສປະກາດໃນເມຊ",
  "chat.notices.mark_urgent": "ໝາຍວ່າດ່ວນ",
  "chat.notices.post": "ໂພສປະກາດ",
  "chat.notices.post_short": "ໂພສ",
  "chat.notices.delete": "ລຶບປະກາດ",
  "chat.notices.delete_title": "ລຶບປະກາດນີ້ບໍ?",
  "chat.notices.delete_body": "ທຸກຄົນທີ່ມີປະກາດນີ້ຈະຖືກຂໍໃຫ້ລຶບມັນ ທ່ານຍົກເລີກຄືນບໍ່ໄດ້",
  "chat.notices.permanent": "ຖາວອນ",
  "chat.notices.fades_soon": "ຈະຫາຍໄປໃນໄວໆນີ້",
  "chat.notices.1_hour": "1 ຊົ່ວໂມງ",
  "chat.notices.6_hours": "6 ຊົ່ວໂມງ",
  "chat.notices.24_hours": "24 ຊົ່ວໂມງ",
  "chat.notices.7_days": "7 ມື້",
  "chat.notices.fading": "ກຳລັງຫາຍໄປ",
  "chat.notices.scope_geo": "ພື້ນທີ່",
  "chat.notices.scope_mesh": "ເມຊ",
  "chat.notices.urgent_short": "ດ່ວນ",
  "chat.notices.permanent_warning":
    "ບໍ່ມີວັນຫາຍໄປ ເປັນສາທາລະນະ ຜູກກັບພື້ນທີ່ນີ້ ແລະ ທ່ານເອົາຄືນບໍ່ໄດ້",
  "chat.notices.none": "ຍັງບໍ່ມີປະກາດ ໂພສປະກາດເພື່ອໃຫ້ມັນຢູ່ທີ່ນີ້ສຳລັບຄົນອື່ນ",

  // ---- Chats: search results ----
  "chat.search.photos": "ຮູບພາບ",
  "chat.search.videos": "ວິດີໂອ",
  "chat.search.audio": "ສຽງ",
  "chat.search.documents": "ເອກະສານ",
  "chat.search.links": "ລິ້ງ",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "ກັ່ນຕອງຕາມ {filter}",
  "chat.search.no_photos": "ຍັງບໍ່ມີຮູບພາບ",
  "chat.search.no_videos": "ຍັງບໍ່ມີວິດີໂອ",
  "chat.search.no_audio": "ຍັງບໍ່ມີສຽງ",
  "chat.search.no_documents": "ຍັງບໍ່ມີເອກະສານ",
  "chat.search.no_links": "ຍັງບໍ່ມີລິ້ງ",
  "chat.search.no_ecash": "ຍັງບໍ່ມີ ecash",
  "chat.search.no_photos_matching": "ບໍ່ມີຮູບພາບທີ່ກົງກັບ “{query}”",
  "chat.search.no_videos_matching": "ບໍ່ມີວິດີໂອທີ່ກົງກັບ “{query}”",
  "chat.search.no_audio_matching": "ບໍ່ມີສຽງທີ່ກົງກັບ “{query}”",
  "chat.search.no_documents_matching": "ບໍ່ມີເອກະສານທີ່ກົງກັບ “{query}”",
  "chat.search.no_links_matching": "ບໍ່ມີລິ້ງທີ່ກົງກັບ “{query}”",
  "chat.search.no_ecash_matching": "ບໍ່ມີ ecash ທີ່ກົງກັບ “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} ຈາກ {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} ທີ່ທ່ານສົ່ງ",
  "chat.search.section_chats": "ແຊັດ",
  "chat.search.section_messages": "ຂໍ້ຄວາມ",
  "chat.search.section_notices": "ປະກາດ",
  "chat.search.hint": "ຊອກຫາຂໍ້ຄວາມ ແລະ ແຊັດ ຫຼື ເລືອກຕົວກັ່ນຕອງຂ້າງເທິງ",
  "chat.search.no_results": "ບໍ່ມີຜົນສຳລັບ “{query}”",
  "chat.search.open_chat": "ເປີດ {name}",
  "chat.search.message_a11y": "{chat}, ຂໍ້ຄວາມຈາກ {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ຂໍ້ຄວາມຂອງທ່ານ: {snippet}",
  "chat.search.notice_a11y": "ປະກາດໃນ {chat} ຈາກ {author}: {snippet}",
  "chat.search.urgent": "ດ່ວນ ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ໝາຍວ່າອ່ານທັງໝົດແລ້ວ",
  "chat.notif.clear_list": "ລ້າງລາຍການ",
  "chat.notif.title": "ການແຈ້ງເຕືອນ",
  "chat.notif.clear_short": "ລ້າງ",
  "chat.notif.close": "ປິດການແຈ້ງເຕືອນ",
  "chat.notif.none": "ຍັງບໍ່ມີການແຈ້ງເຕືອນ",
  "chat.notif.none_desc":
    "ຂໍ້ຄວາມ, ການກ່າວເຖິງ ແລະ ປະກາດຈາກຊ່ອງ ແລະ ແຊັດຂອງທ່ານຈະສະແດງຢູ່ນີ້",
  "chat.notif.new": "ໃໝ່",
  "chat.notif.notice_in": "ປະກາດໃນ {channel}",
  "chat.notif.in_room": "ໃນ {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "ສົ່ງຕໍ່ຫາ…",
  "chat.forward.to": "ສົ່ງຕໍ່ຫາ {name}",
  "chat.forward.cant_send_here": "ສົ່ງຕໍ່ຢູ່ນີ້ບໍ່ໄດ້",
  "chat.forward.cant_send_to": "ສົ່ງຕໍ່ຫາ {name} ບໍ່ໄດ້",
  "chat.forward.too_long_for_dm": "ຍາວເກີນໄປສຳລັບຂໍ້ຄວາມໂດຍກົງ ສົ່ງຕໍ່ຫາຊ່ອງ ຫຼື ກຸ່ມແທນ",
  "chat.forward.too_long_for_public":
    "ຍາວເກີນໄປສຳລັບຫ້ອງສາທາລະນະ ເຊິ່ງມັນຈະຖືກເຊື່ອງໄວ້ເປັນສະແປມ ສົ່ງຕໍ່ຫາກຸ່ມແທນ",
  "chat.forward.channels": "ຊ່ອງ",
  "chat.forward.groups": "ກຸ່ມ",
  "chat.forward.locations": "ພື້ນທີ່",
  "chat.forward.dms": "ຂໍ້ຄວາມໂດຍກົງ",
  "chat.forward.none": "ຍັງບໍ່ມີແຊັດອື່ນ",
  "chat.forward.app_row": "ບໍ່ໄດ້ສົ່ງຕໍ່",
  "chat.forward.app_row_body": "ແຖວນີ້ມາຈາກ Airhop ບໍ່ແມ່ນຈາກຄົນ ຈຶ່ງບໍ່ມີຫຍັງໃຫ້ສົ່ງຕໍ່",
  "chat.forward.has_ecash": "ອັນນີ້ມີ ecash ແລະ ຜູ້ທີ່ເກັບເອົາກ່ອນຈະໄດ້ເງິນໄປ ຈຶ່ງບໍ່ຖືກສົ່ງຕໍ່",
  "chat.forward.public_title": "ສົ່ງຕໍ່ຫາ {name} ບໍ?",
  "chat.forward.public_mesh_body": "ທຸກຄົນທີ່ຢູ່ໃກ້ອ່ານມັນໄດ້ຢູ່ທີ່ນັ້ນ ແລະ ເອົາຄືນບໍ່ໄດ້",
  "chat.forward.public_geo_body":
    "ທຸກຄົນໃນພື້ນທີ່ນີ້ອ່ານມັນໄດ້ຢູ່ທີ່ນັ້ນ ລວມທັງໃນຣີເລອິນເຕີເນັດສາທາລະນະ ແລະ ເອົາຄືນບໍ່ໄດ້",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "ກຳລັງເລີ່ມເມຊ…",
  "mesh.banner.no_bluetooth": "ອຸປະກອນນີ້ບໍ່ມີບລູທູດ · ອິນເຕີເນັດເທົ່ານັ້ນ",
  "mesh.banner.bluetooth_off": "ບລູທູດປິດຢູ່ · ເມຊໃຊ້ບໍ່ໄດ້",
  "mesh.banner.bluetooth_off_wifi": "ບລູທູດປິດຢູ່ · ເມຊເຮັດວຽກຜ່ານ Wi-Fi",
  "mesh.banner.permission_needed": "ຕ້ອງການການອະນຸຍາດບລູທູດ",
  "mesh.banner.blocked": "ບລູທູດຖືກບລັອກ · ອະນຸຍາດໃນການຕັ້ງຄ່າ",
  "mesh.banner.advertising_unsupported": "ໂທລະສັບນີ້ເຫັນເຄື່ອງອື່ນໄດ້ ແຕ່ເຄື່ອງອື່ນຄົ້ນຫາມັນບໍ່ພົບ",
  "mesh.banner.paused": "ເມຊຢຸດຊົ່ວຄາວ · ທ່ານບໍ່ຢູ່",
  "mesh.banner.location_off": "ສະຖານທີ່ປິດຢູ່ · ຊ່ອງພື້ນທີ່ເຂົ້າເຖິງສະເພາະຄົນໃກ້",
  "mesh.banner.battery_saver": "ປະຢັດແບັດເຕີຣີ · ສະແກນໜ້ອຍລົງ",
  "mesh.banner.wipe_incomplete": "ລ້າງບໍ່ສຳເລັດ · ຂໍ້ມູນບາງສ່ວນອາດຍັງເຫຼືອ ເປີດຄືນເພື່ອລອງໃໝ່",
  "mesh.banner.identity_elsewhere": "ຕົວຕົນຂອງທ່ານຢູ່ໃນໂທລະສັບອື່ນນຳ · ລ້າງເຄື່ອງທີ່ທ່ານບໍ່ໃຊ້",
  "mesh.banner.wifi_off": "Wi-Fi ປິດຢູ່ · ໄຟລ໌ໃຫຍ່ສົ່ງຊ້າລົງ",
  "mesh.banner.clock_skew": "ໂມງຂອງໂທລະສັບນີ້ບໍ່ຖືກ · ຕັ້ງວັນທີ ແລະ ເວລາເປັນອັດຕະໂນມັດ",
  "mesh.banner.internet_off": "ອິນເຕີເນັດປິດຢູ່ · ບລູທູດເທົ່ານັ້ນ",
  "mesh.banner.relaying": "ບໍ່ມີຄົນໃນພື້ນທີ່ · ກຳລັງສົ່ງຜ່ານ Nostr",
  "mesh.banner.tor": "Tor ເປີດຢູ່ · ອິນເຕີເນັດຜ່ານ Tor",
  "mesh.banner.tor_starting": "ກຳລັງເລີ່ມ Tor · ກຳລັງເຊື່ອມຕໍ່",
  "mesh.banner.tor_blocked": "Tor ເຊື່ອມຕໍ່ບໍ່ໄດ້ · ເມຊຍັງເຮັດວຽກ",
  "mesh.banner.gateway": "ປະຕູອິນເຕີເນັດເປີດຢູ່ · ກຳລັງສົ່ງຜ່ານໃຫ້ຄົນໃກ້ຄຽງ",
  "mesh.banner.bridge": "ຂົວເມຊເປີດຢູ່ · ແຊັດສາທາລະນະເຊື່ອມຕໍ່ແລ້ວ",
  "mesh.banner.background_limits": "{brand} ອາດຢຸດເມຊຊົ່ວຄາວເມື່ອຢູ່ໃນພື້ນຫຼັງ",
  "mesh.banner.action.turn_on": "ເປີດ",
  "mesh.banner.action.allow": "ອະນຸຍາດ",
  "mesh.banner.action.resume": "ສືບຕໍ່",
  "mesh.banner.action.fix": "ແກ້ໄຂ",
  "mesh.banner.hint.resume": "ເລີ່ມເມຊອີກຄັ້ງ",
  "mesh.banner.hint.enable_bluetooth": "ຂໍໃຫ້ Android ເປີດບລູທູດ",
  "mesh.banner.hint.app_settings": "ເປີດການອະນຸຍາດຂອງ Airhop ໃນການຕັ້ງຄ່າລະບົບ",
  "mesh.banner.hint.battery_settings": "ເປີດການຕັ້ງຄ່າການເຮັດວຽກໃນພື້ນຫຼັງຂອງໂທລະສັບນີ້",
  "mesh.banner.hint.tor_settings": "ເປີດການຕັ້ງຄ່າ Tor ຂອງ Airhop",
  "mesh.banner.hint.enable_location":
    "ຂໍການເຂົ້າເຖິງສະຖານທີ່ ຫຼື ອະທິບາຍວິທີອະນຸຍາດໃນການຕັ້ງຄ່າ",
  "mesh.banner.dismiss": "ປິດ: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "ເຊື່ອງໝາຍເຫດນີ້ຖາວອນ",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "ກຳລັງສະແກນຫາຄົນທີ່ຢູ່ໃກ້…",
  "mesh.radar.starting": "ກຳລັງເລີ່ມເມຊ…",
  "mesh.radar.no_bluetooth": "ອຸປະກອນນີ້ບໍ່ມີບລູທູດ",
  "mesh.radar.bluetooth_off": "ບລູທູດປິດຢູ່ · ບໍ່ໄດ້ສະແກນ",
  "mesh.radar.permission_needed": "ຕ້ອງການການອະນຸຍາດບລູທູດ",
  "mesh.radar.blocked": "ບລູທູດຖືກບລັອກ",
  "mesh.radar.hint_rings": "ວົງສະແດງຄວາມແຮງຂອງສັນຍານ BLE ບໍ່ແມ່ນໄລຍະທາງ",
  "mesh.radar.hint_checking": "ກຳລັງກວດບລູທູດ ແລະ ການອະນຸຍາດ",
  "mesh.radar.hint_internet": "ຂໍ້ຄວາມຍັງເດີນທາງຜ່ານອິນເຕີເນັດໄດ້",
  "mesh.radar.hint_turn_on": "ເປີດບລູທູດເພື່ອຄົ້ນຫາຄົນທີ່ຢູ່ໃກ້",
  "mesh.radar.hint_allow": "ອະນຸຍາດບລູທູດເພື່ອຄົ້ນຫາຄົນທີ່ຢູ່ໃກ້",
  "mesh.radar.hint_allow_settings": "ອະນຸຍາດບລູທູດໃນການຕັ້ງຄ່າເພື່ອຄົ້ນຫາຄົນທີ່ຢູ່ໃກ້",
  "mesh.radar.signal_strong": "ແຮງ",
  "mesh.radar.signal_medium": "ປານກາງ",
  "mesh.radar.signal_weak": "ອ່ອນ",
  "mesh.radar.you_center": "ທ່ານ, ຢູ່ກາງເມຊ",
  "mesh.radar.sonar_hint": "ຫຼິ້ນການກວາດໂຊນາ ການສະແກນເຮັດຢ່າງຕໍ່ເນື່ອງຢູ່ແລ້ວ",
  "mesh.radar.paused": "ເມຊຢຸດຊົ່ວຄາວ · ທ່ານບໍ່ຢູ່",
  "mesh.radar.ring_hint": "ຕຳແໜ່ງວົງສະແດງຄວາມແຮງຂອງສັນຍານ ບໍ່ແມ່ນໄລຍະທາງ",
  "mesh.radar.set_online":
    "ຕັ້ງສະຖານະຂອງທ່ານເປັນ “ອອນລາຍ” ໃນແຖບ “ທ່ານ” ເພື່ອຄົ້ນຫາຄົນທີ່ຢູ່ໃກ້",
  "mesh.radar.peer_in_range": "{name}, ຢູ່ໃນໄລຍະ",
  "mesh.radar.peer_recent": "{name}, ເຫັນເມື່ອບໍ່ດົນມານີ້",
  "mesh.radar.relay_in_range": "{name}, ເຄື່ອງສົ່ງຜ່ານ, ຢູ່ໃນໄລຍະ",
  "mesh.radar.relay_recent": "{name}, ເຄື່ອງສົ່ງຜ່ານ, ເຫັນເມື່ອບໍ່ດົນມານີ້",
  "mesh.radar.peer_hint": "ເປີດຕົວເລືອກເພື່ອສົ່ງຂໍ້ຄວາມ ຫຼື ຈ່າຍເງິນໃຫ້ຄົນນີ້",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "ບໍ່ມີຄົນຢູ່ໃກ້",
  "mesh.peer.none_desc": "ອຸປະກອນ Airhop ຫຼື bitchat ອື່ນທີ່ຢູ່ໃນໄລຍະບລູທູດຈະສະແດງຢູ່ນີ້",
  "mesh.peer.id_copied": "ສຳເນົາ ID ເມຊແລ້ວ",
  "mesh.peer.copy_id": "ສຳເນົາ ID ເມຊ",
  "mesh.peer.their_name": "ໃຊ້ຊື່ {name}",
  "mesh.peer.in_range": "ຢູ່ໃນໄລຍະ",
  "mesh.peer.relay": "ເຄື່ອງສົ່ງຜ່ານ",
  "mesh.peer.relay_body":
    "ວິທະຍຸທີ່ມີຄົນເປີດໄວ້ເພື່ອຂະຫຍາຍເມຊ ມັນນຳສົ່ງຂໍ້ຄວາມທີ່ມັນອ່ານບໍ່ໄດ້ ບໍ່ມີໃຜຢູ່ນີ້ໃຫ້ສົ່ງຂໍ້ຄວາມຫາ",
  "mesh.peer.relay_firmware": "ເຟີມແວ {version}",
  "mesh.peer.relay_named": "{name}, ເຄື່ອງສົ່ງຜ່ານ",
  "mesh.peer.send_dm": "ສົ່ງຂໍ້ຄວາມໂດຍກົງ",
  "mesh.peer.message": "ຂໍ້ຄວາມ",
  "mesh.peer.send_sats": "ສົ່ງ ecash",
  "mesh.peer.view_peer_online": "ເບິ່ງ {name}, ອອນລາຍ",
  "mesh.peer.view_relay_online": "ເບິ່ງ {name}, ອອນລາຍ, ເຄື່ອງສົ່ງຜ່ານ",
  "mesh.peer.last_seen_at": "ເຫັນລ່າສຸດ {ago}",
  "mesh.peer.direct": "ການເຊື່ອມຕໍ່ໂດຍກົງ",
  "mesh.peer.check_distance": "ກວດໄລຍະທາງ",
  "mesh.peer.checking": "ກຳລັງກວດ",
  "mesh.peer.no_reply": "ບໍ່ມີການຕອບກັບ",
  "mesh.peer.no_reply_hint": "ເຂົາເຈົ້າອາດຍ້າຍໄປແລ້ວ ຫຼື ແອັບຂອງເຂົາເຈົ້າອາດບໍ່ຕອບ",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "ພາກພື້ນ",
  "mesh.level.province": "ແຂວງ",
  "mesh.level.city": "ເມືອງ",
  "mesh.level.neighborhood": "ບ້ານ",
  "mesh.level.block": "ຄຸ້ມ",
  "mesh.level.building": "ອາຄານ",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ໃຊ້ໄດ້",
  "wallet.balance.unit_hint": "ສະຫຼັບລະຫວ່າງ satoshi ແລະ bitcoin",
  "wallet.balance.a11y": "ຍອດເງິນ {value} {unit}",
  "wallet.balance.locked":
    "ບ່ອນຈັດເກັບຂໍ້ມູນຂອງກະເປົາເງິນຖືກລັອກ ecash ຂອງທ່ານຖືກເກັບໄວ້ໃນໄຟລ໌ທີ່ເຂົ້າລະຫັດ ເຊິ່ງກະແຈຂອງໄຟລ໌ຢູ່ໃນບ່ອນເກັບກະແຈຂອງອຸປະກອນ ແລະ ເປີດບໍ່ໄດ້ ປົດລັອກອຸປະກອນຂອງທ່ານ ແລ້ວເປີດ Airhop ຄືນໃໝ່",
  "wallet.balance.tor_blocked":
    "Tor ເປີດຢູ່ ຄຳຂໍໄປຫາຜູ້ອອກເງິນຈຶ່ງຖືກບລັອກ: ຄຳຂໍເຫຼົ່ານັ້ນຈະອອກໄປທາງອິນເຕີເນັດທີ່ບໍ່ໄດ້ປິດບັງ ແລະ ເຊື່ອມໂຍງ IP ຂອງທ່ານກັບ ecash ຂອງທ່ານ ການສົ່ງ ແລະ ຮັບຜ່ານເມຊຍັງໃຊ້ໄດ້ຢູ່ ຖ້າຢາກເຊື່ອມຕໍ່ຜູ້ອອກເງິນຢູ່ດີ ໃຫ້ເປີດ {setting} ໃນການຕັ້ງຄ່າ",
  "wallet.balance.offline": "ບໍ່ມີອິນເຕີເນັດ ທ່ານຍັງຈ່າຍໃຫ້ຄົນທີ່ຢູ່ໃກ້ ແລະ ສົ່ງໂທເຄັນໄດ້",
  "wallet.balance.internet_off":
    "ອິນເຕີເນັດປິດຢູ່ ກະເປົາເງິນຈຶ່ງໃຊ້ໄດ້ສະເພາະກັບຄົນທີ່ຢູ່ໃກ້ ເປີດ {setting} ໃນການຕັ້ງຄ່າ ເພື່ອເຊື່ອມຕໍ່ຜູ້ອອກເງິນ",
  "wallet.balance.unconfirmed_note": "{amount} ຍັງບໍ່ໄດ້ຢືນຢັນກັບຜູ້ອອກເງິນ",
  "wallet.balance.reserved_note": "{amount} ຖືກກັນໄວ້ສຳລັບການສົ່ງທີ່ກຳລັງດຳເນີນຢູ່",
  "wallet.balance.other_mint_note": "{amount} ຢູ່ໃນບັນຊີຜູ້ອອກເງິນອື່ນ",
  "wallet.balance.test_mint_note":
    "ລວມເງິນທົດລອງຈາກຜູ້ອອກເງິນທົດສອບ ເງິນນີ້ບໍ່ແມ່ນ bitcoin ແລະ ຖອນເປັນເງິນສົດບໍ່ໄດ້",
  "wallet.token": "ໂທເຄັນ",
  "wallet.action.send_disabled": "ສົ່ງໂທເຄັນ ecash, ໃຊ້ບໍ່ໄດ້ເມື່ອຍອດເງິນເປັນສູນ",
  "wallet.action.scan": "ສະແກນ",
  "wallet.action.scan_a11y": "ສະແກນໂທເຄັນ, ໃບຮຽກເກັບເງິນ ຫຼື npub",
  "wallet.choose.paste": "ວາງໂທເຄັນ",
  "wallet.choose.paste_desc": "ໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ",
  "wallet.choose.scan": "ສະແກນລະຫັດ QR",
  "wallet.choose.scan_desc": "ໂທເຄັນ Cashu ຈາກກະເປົາເງິນໃດກໍໄດ້",
  "wallet.choose.topup": "ເຕີມເງິນຜ່ານ Lightning",
  "wallet.choose.topup_desc": "ຈ່າຍໃບຮຽກເກັບເງິນຈາກກະເປົາເງິນ Lightning ໃດກໍໄດ້",
  "wallet.choose.token": "ສ້າງໂທເຄັນ",
  "wallet.choose.token_desc": "ແບ່ງປັນ ຫຼື ສະແດງລະຫັດ QR ໄດ້ ເຖິງວ່າບໍ່ມີອິນເຕີເນັດ",
  "wallet.choose.zap": "ສົ່ງ zap ໃຫ້ຜູ້ຕິດຕໍ່ Nostr",
  "wallet.choose.zap_desc": "ໄປທີ່ npub ຂອງເຂົາເຈົ້າ ຜ່ານອິນເຕີເນັດ",
  "wallet.choose.invoice": "ຈ່າຍໃບຮຽກເກັບເງິນ Lightning",
  "wallet.choose.invoice_desc": "ຖອນເງິນໄປກະເປົາເງິນ Lightning ໃດກໍໄດ້",
  "wallet.choose.tor_paused": "ຢຸດຊົ່ວຄາວຂະນະທີ່ Tor ເປີດຢູ່",
  "wallet.choose.offline": "ຕ້ອງມີອິນເຕີເນັດ",
  "wallet.choose.internet_off": "ອິນເຕີເນັດປິດຢູ່",
  "wallet.choose.needs_mint": "ເພີ່ມຜູ້ອອກເງິນກ່ອນ",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ສ້າງໂທເຄັນບໍ່ໄດ້",
  "wallet.send.unverified_note": "ສ່ວນໜຶ່ງຂອງການຈ່າຍນີ້ເປັນ ecash ທີ່ຜູ້ອອກເງິນຍັງບໍ່ທັນຢືນຢັນ",
  "wallet.send.title": "ສົ່ງ ecash",
  "wallet.send.amount_in": "ຈຳນວນເປັນ {unit}",
  "wallet.send.body":
    "ສ້າງໂດຍບໍ່ມີອິນເຕີເນັດຈາກ ecash ທີ່ທ່ານມີຢູ່ແລ້ວ ບໍ່ມີເງິນອອກຈາກຍອດເງິນຂອງທ່ານແບບຖາວອນ ຈົນກວ່າທ່ານຈະຢືນຢັນວ່າໂທເຄັນສົ່ງເຖິງແລ້ວ",
  "wallet.send.fee_note":
    "{spend} {unit} ອອກຈາກຍອດເງິນຂອງທ່ານ; {fee} ທີ່ເພີ່ມມາແມ່ນຄ່າທຳນຽມຜູ້ອອກເງິນ ເຊິ່ງຖ້າບໍ່ດັ່ງນັ້ນຜູ້ຮັບຈະຕ້ອງຈ່າຍເອງ",
  "wallet.send.qr_too_big":
    "ໂທເຄັນນີ້ແບ່ງເປັນຫຼຽນຫຼາຍເກີນໄປ ຈົນໃສ່ລະຫັດ QR ບໍ່ໄດ້ ໃຫ້ແບ່ງປັນ ຫຼື ສຳເນົາແທນ ຫຼື ໂຫຼດໃໝ່ທີ່ຜູ້ອອກເງິນເພື່ອລວມຫຼຽນ",
  "wallet.send.bearer_note":
    "ໃຜກໍຕາມທີ່ຖືຊຸດຕົວອັກສອນນີ້ ຜູ້ນັ້ນເປັນເຈົ້າຂອງເງິນ ຫຼຽນຖືກກັນໄວ້ ຍັງບໍ່ໄດ້ໃຊ້: ຖ້າມັນບໍ່ເຖິງມືໃຜເລີຍ ທ່ານເອົາຄືນໄດ້ໃນ ກິດຈະກຳ",
  "wallet.send.qr_too_big_short":
    "ໂທເຄັນນີ້ແບ່ງເປັນຫຼຽນຫຼາຍເກີນໄປ ຈົນໃສ່ລະຫັດ QR ບໍ່ໄດ້ ໃຫ້ແບ່ງປັນ ຫຼື ສຳເນົາແທນ",
  "wallet.send.scan_note":
    "ໃຫ້ເຂົາເຈົ້າສະແກນອັນນີ້ຈາກກະເປົາເງິນຂອງເຂົາເຈົ້າ ຍັງເອົາຄືນໄດ້ຈົນກວ່າທ່ານຈະໝາຍວ່າຮັບແລ້ວ",
  "wallet.send.mesh_note":
    "ໂທເຄັນຈະຖືກສົ່ງເປັນຂໍ້ຄວາມໂດຍກົງທີ່ເຂົ້າລະຫັດຜ່ານເມຊ ບໍ່ຕ້ອງມີອິນເຕີເນັດ",
  "wallet.send.no_peers_note":
    "ເປີດແຖບເມຊ ເພື່ອຊອກຫາອຸປະກອນໃກ້ຄຽງ ຫຼື ແບ່ງປັນໂທເຄັນດ້ວຍວິທີອື່ນ",
  "wallet.send.send_to": "ສົ່ງໃຫ້ {name}",
  "wallet.send.memo": "ໝາຍເຫດ (ບໍ່ບັງຄັບ, ສົ່ງໄປພ້ອມໂທເຄັນ)",
  "wallet.send.building": "ກຳລັງສ້າງ…",
  "wallet.send.build": "ສ້າງໂທເຄັນ",
  "wallet.send.inexact_body":
    "ຫຼຽນຂອງທ່ານລວມເປັນ {amount} {unit} ພໍດີບໍ່ໄດ້ເມື່ອບໍ່ມີອິນເຕີເນັດ ໂທເຄັນນ້ອຍທີ່ສຸດທີ່ທ່ານສ້າງໄດ້ແມ່ນ {spend} {unit} ແລະ ເມື່ອບໍ່ມີອິນເຕີເນັດກໍບໍ່ມີເງິນທອນ: {extra} {unit} ທີ່ເກີນມາຈະເປັນຂອງຜູ້ຮັບ",
  "wallet.send.send_amount": "ສົ່ງ {amount}",
  "wallet.send.sent_to": "ສົ່ງ {amount} {unit} ໃຫ້ {name} ແລ້ວ",
  "wallet.send.sent_to_body":
    "{route} ຍັງເອົາຄືນໄດ້ໃນ ກິດຈະກຳ ຈົນກວ່າທ່ານຈະຢືນຢັນວ່າເຂົາເຈົ້າໄດ້ຮັບແລ້ວ ຫຼື ຈົນກວ່າຜູ້ອອກເງິນລາຍງານວ່າໂທເຄັນຖືກແລກແລ້ວ",
  "wallet.send.copy_token": "ສຳເນົາໂທເຄັນ",
  "wallet.send.share_token": "ແບ່ງປັນໂທເຄັນ",
  "wallet.send.open_in_wallet": "ເປີດໂທເຄັນນີ້ໃນກະເປົາເງິນອື່ນ",
  "wallet.send.open_in_wallet_short": "ເປີດໃນກະເປົາເງິນ",
  "wallet.send.to_peer": "ສົ່ງໂທເຄັນໃຫ້ຄົນທີ່ຢູ່ໃກ້",
  "wallet.send.to_peer_short": "ສົ່ງໃຫ້ຄົນໃກ້",
  "wallet.send.mark_delivered": "ໝາຍວ່າຮັບແລ້ວ",
  "wallet.send.they_got_it": "ເຂົາເຈົ້າໄດ້ຮັບແລ້ວ",
  "wallet.send.keep_pending": "ໃຫ້ການສົ່ງນີ້ລໍຖ້າໄວ້ກ່ອນ",
  "wallet.send.decide_later": "ຕັດສິນໃຈພາຍຫຼັງ",
  "wallet.send.no_peers": "ບໍ່ມີຄົນຢູ່ໃນໄລຍະ",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ນີ້ແມ່ນການຈ່າຍຂອງທ່ານເອງ",
  "wallet.receive.own_payment_body":
    "ຫຼຽນເຫຼົ່ານີ້ຍັງຖືກກັນໄວ້ສຳລັບການສົ່ງທີ່ທ່ານຍັງບໍ່ໄດ້ສະສາງ ຈຶ່ງບໍ່ມີຫຍັງໃຫ້ເກັບເອົາ ໃຊ້ “ເອົາຄືນ” ໃນການຈ່າຍນັ້ນ ເພື່ອໃຫ້ຫຼຽນກັບເຂົ້າຍອດເງິນຂອງທ່ານທັນທີ",
  "wallet.receive.already_have": "ມີຢູ່ໃນກະເປົາເງິນແລ້ວ",
  "wallet.receive.already_have_body":
    "ທຸກຢ່າງໃນໂທເຄັນນີ້ຖືກເກັບໄວ້ທີ່ນີ້ແລ້ວ ຈຶ່ງບໍ່ມີຫຍັງຖືກເພີ່ມ ຍອດເງິນບໍ່ປ່ຽນແປງ",
  "wallet.receive.claiming": "ຍັງລໍຖ້າຜູ້ອອກເງິນຢູ່",
  "wallet.receive.claiming_body":
    "ການເກັບເອົາໂທເຄັນນີ້ຄັ້ງກ່ອນ ຜູ້ອອກເງິນຍັງບໍ່ທັນຢືນຢັນ ຈຶ່ງບໍ່ໄດ້ສົ່ງຫຍັງໃໝ່ ກະເປົາເງິນຈະສະສາງໃຫ້ເອງ ຖ້າຜູ້ອອກເງິນບໍ່ເຄີຍຮັບມັນ ທ່ານເກັບເອົາໄດ້ອີກຄັ້ງ",
  "wallet.receive.stored_unconfirmed":
    "ເກັບໄວ້ຈາກ {mint} ແລ້ວ ແຕ່ຍັງບໍ່ໄດ້ຢືນຢັນກັບຜູ້ອອກເງິນ ({reason})",
  "wallet.receive.offline": "ບໍ່ມີອິນເຕີເນັດ",
  "wallet.receive.redeemed_here":
    "ແລກທີ່ {mint} ແລ້ວ ຕອນນີ້ ecash ນີ້ເປັນຂອງທ່ານຜູ້ດຽວ: ສຳເນົາຂອງຜູ້ສົ່ງໃຊ້ບໍ່ໄດ້ອີກແລ້ວ",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "ແລກທີ່ {mint} ແລ້ວ ຕອນນີ້ພິສູດໄດ້ວ່າເປັນຂອງທ່ານ: ສຳເນົາໂທເຄັນນີ້ຂອງຜູ້ສົ່ງໃຊ້ບໍ່ໄດ້ອີກແລ້ວ",
  "wallet.receive.pending_unconfirmed":
    "ເກັບໄວ້ຈາກ {mint} ແລ້ວ ແຕ່ຜູ້ອອກເງິນຍັງບໍ່ໄດ້ຢືນຢັນວ່າມັນຍັງບໍ່ຖືກໃຊ້ ລາຍເຊັນຖືກຕ້ອງ ໂທເຄັນຈຶ່ງເປັນຂອງແທ້ ຈະຢືນຢັນກັບຜູ້ອອກເງິນໃຫ້ເອງເມື່ອທ່ານອອນລາຍ",
  "wallet.receive.dleq_ok": "ລາຍເຊັນຂອງຜູ້ອອກເງິນຖືກຕ້ອງ ໂທເຄັນຈຶ່ງເປັນຂອງແທ້",
  "wallet.receive.dleq_warning":
    "ຈົນກວ່າຈະຢືນຢັນທາງອອນລາຍ ຕາມຫຼັກການແລ້ວຜູ້ສົ່ງອາດໃຊ້ມັນໄປບ່ອນອື່ນແລ້ວ",
  "wallet.receive.failed": "ຮັບບໍ່ໄດ້",
  "wallet.receive.title": "ຮັບ ecash",
  "wallet.receive.body":
    "ວາງໂທເຄັນ Cashu ເມື່ອອອນລາຍ ໂທເຄັນຈະຖືກແລກທີ່ຜູ້ອອກເງິນທັນທີ; ເມື່ອອອບລາຍ ມັນຈະຖືກເກັບໄວ້ ແລະ ຢືນຢັນກັບຜູ້ອອກເງິນໃຫ້ເອງເມື່ອທ່ານກັບມາອອນລາຍ",
  "wallet.receive.scan": "ສະແກນລະຫັດ QR ecash",
  "wallet.receive.receiving": "ກຳລັງຮັບ…",
  "wallet.receive.paste": "ວາງຈາກຄລິບບອດ",
  "wallet.receive.trust_mint_body":
    "ເພີ່ມ {mint} ສະເພາະເມື່ອທ່ານໄວ້ໃຈຜູ້ທີ່ດຳເນີນການມັນ: ຜູ້ອອກເງິນຖື Bitcoin ທີ່ຄ້ຳປະກັນ ecash ຂອງທ່ານ ການເພີ່ມຕ້ອງໃຊ້ອິນເຕີເນັດຄັ້ງດຽວ; ຫຼັງຈາກນັ້ນ ຮັບໂທເຄັນຂອງມັນໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "ໄດ້ຮັບ nutzap ຈາກ {from}… ແລະ ແລກເຂົ້າກະເປົາເງິນຂອງທ່ານແລ້ວ",
  "wallet.zap.title": "ສົ່ງ zap ໃຫ້ຕົວຕົນ Nostr",
  "wallet.zap.not_npub": "ບໍ່ແມ່ນ npub",
  "wallet.zap.bad_key": "ກະແຈບໍ່ຖືກຕ້ອງ",
  "wallet.zap.invalid_pubkey": "ກະແຈສາທາລະນະບໍ່ຖືກຕ້ອງ",
  "wallet.zap.invalid_pubkey_body":
    "ໃສ່ npub1… ຫຼື ກະແຈສາທາລະນະ Nostr ແບບ hex 64 ຕົວອັກສອນ",
  "wallet.zap.sent": "ສົ່ງ nutzap ແລ້ວ",
  "wallet.zap.body":
    "ຖ້າເຂົາເຈົ້າເຜີຍແຜ່ຂໍ້ມູນ nutzap ແບບ NIP-61 ecash ຈະຖືກລັອກກັບກະແຈຂອງເຂົາເຈົ້າ ເພື່ອບໍ່ໃຫ້ຄົນອື່ນໃຊ້ໄດ້ ແລະ ເອົາຄືນບໍ່ໄດ້ ຖ້າບໍ່ ມັນຈະຖືກສົ່ງເປັນໂທເຄັນທີ່ເອົາຄືນໄດ້ແທນ ທ່ານຈະໄດ້ຮັບແຈ້ງວ່າເປັນແບບໃດ",
  "wallet.zap.contact": "ສົ່ງ zap ໃຫ້ {name}",
  "wallet.zap.pubkey_placeholder": "npub1… ຫຼື hex 64 ຕົວ",
  "wallet.zap.sending": "ກຳລັງສົ່ງ…",
  "wallet.nostr.copied_body":
    "ໃຫ້ອັນນີ້ກັບຜູ້ອື່ນ ແລ້ວເຂົາເຈົ້າຈະສົ່ງ zap ໃຫ້ທ່ານໄດ້ຈາກ Airhop ຫຼື ກະເປົາເງິນ Nostr ອື່ນ ໂດຍບໍ່ຕ້ອງໃຊ້ບລູທູດ",
  "wallet.nostr.copy_key": "ສຳເນົາກະແຈ Nostr ຂອງທ່ານ ເພື່ອໃຫ້ຄົນອື່ນສົ່ງ zap ໃຫ້ທ່ານໄດ້",
  "wallet.nostr.your_key": "ກະແຈ Nostr ຂອງທ່ານ",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ເພີ່ມຜູ້ອອກເງິນແລ້ວ",
  "wallet.mint.add_failed": "ເພີ່ມຜູ້ອອກເງິນບໍ່ໄດ້",
  "wallet.mint.added_named": "ເພີ່ມ {name} ແລ້ວ",
  "wallet.mint.added_body":
    "{mint} ອອກເງິນເປັນ {units} ກະແຈຂອງມັນຖືກເກັບໄວ້ໃນອຸປະກອນນີ້ ດັ່ງນັ້ນຕອນນີ້ຈຶ່ງກວດສອບໂທເຄັນຈາກມັນໄດ້ ເຖິງວ່າບໍ່ມີອິນເຕີເນັດ",
  "wallet.mint.remove_plain":
    "ເອົາ {mint} ອອກຈາກກະເປົາເງິນຂອງທ່ານບໍ? ກະແຈທີ່ເກັບໄວ້ຂອງມັນກໍຈະຖືກລຶບນຳ ດັ່ງນັ້ນຈະກວດສອບໂທເຄັນຈາກມັນໂດຍບໍ່ມີອິນເຕີເນັດບໍ່ໄດ້ອີກ",
  "wallet.mint.remove_holdings":
    "{mint} ຖື:\n{holdings}\nການເອົາອອກຈະລຶບທັງໝົດນີ້ອອກຈາກອຸປະກອນນີ້ ຖອນ ຫຼື ສົ່ງມັນອອກກ່ອນ",
  "wallet.mint.title": "ຜູ້ອອກເງິນ",
  "wallet.mint.none_desc":
    "ຜູ້ອອກເງິນອອກ ແລະ ແລກ ecash ຂອງທ່ານ ເພີ່ມຜູ້ອອກເງິນ ເພື່ອເຕີມເງິນຜ່ານ Lightning ຫຼື ຮັບໂທເຄັນຈາກມັນ",
  "wallet.mint.add": "ເພີ່ມຜູ້ອອກເງິນ",
  "wallet.mint.add_body":
    "ຜູ້ອອກເງິນຖື Bitcoin ທີ່ຄ້ຳປະກັນ ecash ຂອງທ່ານ ຈົ່ງເລືອກຜູ້ທີ່ທ່ານໄວ້ໃຈກັບຍອດເງິນທີ່ທ່ານເກັບໄວ້ນຳ URL ຈະຖືກກວດສອບກ່ອນບັນທຶກ ຕັ້ງຜູ້ອອກເງິນຂອງທ່ານເອງດ້ວຍ Nutshell ຖ້າທ່ານບໍ່ຢາກໄວ້ໃຈໃຜ",
  "wallet.mint.consolidate_body":
    "ໂທເຄັນໜຶ່ງລະບຸໄດ້ພຽງຜູ້ອອກເງິນດຽວ ດັ່ງນັ້ນຍອດເງິນທີ່ກະຈາຍຢູ່ຫຼາຍຜູ້ອອກເງິນ ຈຶ່ງຈ່າຍຈຳນວນທີ່ໃຫຍ່ກວ່າຍອດທີ່ຜູ້ອອກເງິນໃຫຍ່ທີ່ສຸດຖືຢູ່ບໍ່ໄດ້ Airhop ຍ້າຍມັນໄດ້: ຜູ້ອອກເງິນອື່ນແຕ່ລະແຫ່ງຈະຈ່າຍໃບຮຽກເກັບເງິນ Lightning ທີ່ອອກໂດຍຜູ້ອອກເງິນທີ່ທ່ານເລືອກ ມີຄ່າທຳນຽມເສັ້ນທາງເລັກນ້ອຍ ແລະ ຕ້ອງມີອິນເຕີເນັດ",
  "wallet.mint.add_short": "ເພີ່ມຜູ້ອອກເງິນ",
  "wallet.mint.checking": "ກຳລັງກວດສອບ…",
  "wallet.mint.remove_with_balance": "ເອົາຜູ້ອອກເງິນທີ່ມີຍອດເງິນອອກບໍ?",
  "wallet.mint.remove": "ເອົາຜູ້ອອກເງິນອອກ",
  "wallet.mint.delete_anyway": "ລຶບຢູ່ດີ",
  "wallet.mint.consolidate": "ຍ້າຍຍອດເງິນທັງໝົດໄປຜູ້ອອກເງິນດຽວ",
  "wallet.mint.confirm_with": "ກວດຍອດເງິນກັບ {mint}",
  "wallet.mint.available_amount": "{amount} {unit} ທີ່ໃຊ້ໄດ້",
  "wallet.mint.move_everything_to": "ຍ້າຍທັງໝົດໄປ {mint}",
  "wallet.mint.consolidate_title": "ຍ້າຍໄປຜູ້ອອກເງິນດຽວ",
  "wallet.mint.moving": "ກຳລັງຍ້າຍ…",
  "wallet.mint.move": "ຍ້າຍ",
  "wallet.mint.moved": "ຍ້າຍແລ້ວ",
  "wallet.mint.moved_body":
    "ຕອນນີ້ {amount} {unit} ຢູ່ທີ່ {mint} ຫຼັງຈາກຄ່າທຳນຽມເສັ້ນທາງ Lightning {fees} {unit}",
  "wallet.mint.nothing_moved": "ບໍ່ມີຫຍັງຖືກຍ້າຍ",
  "wallet.mint.move_pending": "ກຳລັງໂອນ",
  "wallet.mint.deposit_pending":
    "{amount} {unit} ອອກຈາກ {mint} ແລ້ວ ແລະ ກຳລັງໄປ {target} ຈະມາເຖິງເມື່ອການໂອນຖືກເກັບເອົາ ເຊິ່ງກະເປົາເງິນຈະລອງໃໝ່ເລື້ອຍໆ",
  "wallet.mint.destination": "· ປາຍທາງ",
  "wallet.mint.will_move": "· ຈະຖືກຍ້າຍ",
  "wallet.mint.issued_by": "ອອກໂດຍ",
  "wallet.mint.test_badge": "ທົດສອບ",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "ເຕີມເງິນກະເປົາເງິນ Airhop",
  "wallet.ln.invoice_failed": "ສ້າງໃບຮຽກເກັບເງິນບໍ່ໄດ້",
  "wallet.ln.price_failed": "ຄິດລາຄາໃບຮຽກເກັບເງິນນີ້ບໍ່ໄດ້",
  "wallet.ln.paid": "ຈ່າຍແລ້ວ",
  "wallet.ln.deposit_credited":
    "ຈ່າຍໃບຮຽກເກັບເງິນແລ້ວ ແລະ {mint} ອອກ {amount} {unit} ໃຫ້ແລ້ວ ຍອດເງິນນີ້ຢືນຢັນແລ້ວ: ທ່ານໃຊ້ມັນໄດ້ທັນທີໂດຍບໍ່ມີອິນເຕີເນັດ",
  "wallet.ln.withdrawn":
    "ຈ່າຍ {amount} {unit} ຜ່ານ Lightning ແລ້ວ ຜູ້ອອກເງິນເກັບຄ່າທຳນຽມເສັ້ນທາງ {fee} {unit}",
  "wallet.ln.withdrawn_with_change":
    "ຈ່າຍ {amount} {unit} ຜ່ານ Lightning ແລ້ວ ຜູ້ອອກເງິນເກັບຄ່າທຳນຽມເສັ້ນທາງ {fee} {unit} ແລະ ສົ່ງເງິນສຳຮອງທີ່ເຫຼືອ {change} {unit} ຄືນເຂົ້າຍອດເງິນຂອງທ່ານ",
  "wallet.ln.payment_failed": "ຈ່າຍບໍ່ສຳເລັດ",
  "wallet.ln.deposit_body":
    "ຜູ້ອອກເງິນຈະໃຫ້ໃບຮຽກເກັບເງິນແກ່ທ່ານ ຈ່າຍມັນຈາກກະເປົາເງິນ Lightning ໃດກໍໄດ້ ແລ້ວ sats ຈະກັບມາເປັນ ecash ທີ່ທ່ານໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ",
  "wallet.ln.pay_invoice_for":
    "ຈ່າຍໃບຮຽກເກັບເງິນນີ້ {amount} {unit} ກະເປົາເງິນກຳລັງລໍຖ້າການຈ່າຍ ແລະ ຈະອອກ ecash ໃຫ້ທ່ານເອງ",
  "wallet.ln.expired_body":
    "ໃບຮຽກເກັບເງິນນີ້ໝົດອາຍຸແລ້ວ ຖ້າທ່ານຈ່າຍໄປແລ້ວ ຍອດເງິນຈະຖືກເພີ່ມໃຫ້ເອງ",
  "wallet.ln.waiting_expires": "ລໍຖ້າການຈ່າຍ · ໝົດອາຍຸໃນ {countdown}",
  "wallet.ln.withdraw_body":
    "ວາງໃບຮຽກເກັບເງິນ bolt11 ແລ້ວຜູ້ອອກເງິນຈະຈ່າຍມັນຈາກ ecash ຂອງທ່ານ ທ່ານຈະໄດ້ເຫັນເງິນສຳຮອງຄ່າເສັ້ນທາງກ່ອນ; ສ່ວນທີ່ບໍ່ໄດ້ໃຊ້ຈະກັບຄືນເຂົ້າຍອດເງິນຂອງທ່ານ",
  "wallet.ln.up_to": "ສູງສຸດ {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "ຈ່າຍ {amount} {unit}",
  "wallet.ln.deposit_title": "ເຕີມເງິນຜ່ານ Lightning",
  "wallet.ln.amount_placeholder": "ຈຳນວນເປັນ sats",
  "wallet.ln.requesting": "ກຳລັງຂໍ…",
  "wallet.ln.get_invoice": "ຂໍໃບຮຽກເກັບເງິນ",
  "wallet.ln.copy_invoice": "ສຳເນົາໃບຮຽກເກັບເງິນ",
  "wallet.ln.open_wallet": "ເປີດໃນກະເປົາເງິນ Lightning",
  "wallet.ln.open_wallet_short": "ເປີດໃນກະເປົາເງິນ",
  "wallet.ln.waiting": "ກຳລັງລໍຖ້າການຈ່າຍ…",
  "wallet.ln.new_invoice": "ສ້າງໃບຮຽກເກັບເງິນໃໝ່",
  "wallet.ln.new_invoice_short": "ໃບຮຽກເກັບໃໝ່",
  "wallet.ln.withdraw_title": "ຖອນໄປ Lightning",
  "wallet.ln.scan_invoice": "ສະແກນລະຫັດ QR ໃບຮຽກເກັບເງິນ Lightning",
  "wallet.ln.paid_from": "ຈ່າຍຈາກ",
  "wallet.ln.invoice": "ໃບຮຽກເກັບເງິນ",
  "wallet.ln.routing_reserve": "ເງິນສຳຮອງຄ່າເສັ້ນທາງ",
  "wallet.ln.reserved": "ກັນໄວ້ຈາກຍອດເງິນ",
  "wallet.ln.paying": "ກຳລັງຈ່າຍ…",
  "wallet.ln.get_quote": "ຂໍລາຄາ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "ຕັ້ງຄ່າການສຳຮອງຂໍ້ມູນບໍ່ໄດ້",
  "wallet.backup.on": "ເປີດການສຳຮອງແລ້ວ",
  "wallet.backup.on_body":
    "ຕອນນີ້ຍອດເງິນຂອງທ່ານສ້າງຄືນໄດ້ຈາກ 12 ຄຳນັ້ນ\n\nສິ່ງທີ່ຄົນອື່ນໃຫ້ທ່ານຈະຢູ່ນອກວະລີ ຈົນກວ່າທ່ານຈະໂຫຼດໃໝ່ທີ່ຜູ້ອອກເງິນ ແລະ ການກູ້ຄືນຕ້ອງໃຊ້ລາຍຊື່ຜູ້ອອກເງິນຂອງທ່ານ ດັ່ງນັ້ນໃຫ້ຂຽນມັນໄວ້ຄຽງຂ້າງຄຳເຫຼົ່ານັ້ນ",
  "wallet.backup.no_phrase": "ບໍ່ມີວະລີທີ່ເກັບໄວ້",
  "wallet.backup.no_phrase_body":
    "ອ່ານວະລີກູ້ຄືນຈາກບ່ອນເກັບກະແຈຂອງອຸປະກອນບໍ່ໄດ້ ປົດລັອກອຸປະກອນ ແລ້ວລອງໃໝ່",
  "wallet.backup.replace_title": "ແທນທີ່ວະລີປັດຈຸບັນຂອງທ່ານບໍ?",
  "wallet.backup.replace_body":
    "ທ່ານມີວະລີກູ້ຄືນຢູ່ແລ້ວ ການກູ້ຄືນວະລີອື່ນຈະແທນທີ່ມັນ ຫຼຽນທີ່ວະລີເກົ່າຄຸ້ມຄອງຢູ່ຍັງໃຊ້ໄດ້ໃນອຸປະກອນນີ້ ແຕ່ຈະກູ້ຄືນບໍ່ໄດ້ອີກ ດັ່ງນັ້ນໃຫ້ແນ່ໃຈວ່າໄດ້ຂຽນຄຳເກົ່າໄວ້ແລ້ວກ່ອນສືບຕໍ່",
  "wallet.backup.replace": "ແທນທີ່",
  "wallet.backup.replace_unseen_body":
    "ກະເປົາເງິນນີ້ມີວະລີກູ້ຄືນຢູ່ແລ້ວ ເຊິ່ງສ້າງໃຫ້ທ່ານຕອນຕັ້ງຄ່າ ແລະ ຫຼຽນຂອງທ່ານຖືກສ້າງພາຍໃຕ້ວະລີນັ້ນ ການກູ້ຄືນວະລີອື່ນຈະແທນທີ່ມັນຢ່າງຖາວອນ ຫຼຽນຍັງໃຊ້ໄດ້ໃນອຸປະກອນນີ້ ແລະ ຈະຍ້າຍໄປຢູ່ພາຍໃຕ້ວະລີໃໝ່ ໃນເທື່ອຕໍ່ໄປທີ່ໂຫຼດໃໝ່ແຕ່ລະຜູ້ອອກເງິນ",
  "wallet.backup.invalid_phrase": "ວະລີນັ້ນບໍ່ຖືກຕ້ອງ",
  "wallet.backup.invalid_phrase_body":
    "ວະລີມີຕົວກວດສອບໃນຕົວ ແລະ ວະລີນີ້ກວດບໍ່ຜ່ານ ກວດເບິ່ງຄຳທີ່ພິມຜິດ, ຂາດ ຫຼື ສະຫຼັບກັນ",
  "wallet.backup.not_bip39": "ຄຳເຫຼົ່ານີ້ບໍ່ແມ່ນຄຳ BIP-39: {words} ກວດການສະກົດ",
  "wallet.backup.add_mint_first": "ເພີ່ມຜູ້ອອກເງິນກ່ອນ",
  "wallet.backup.add_mint_first_body":
    "ການກູ້ຄືນເຮັດວຽກໂດຍຖາມຜູ້ອອກເງິນວ່າມັນເຊັນຫຼຽນໃດໃຫ້ທ່ານ ຈຶ່ງຕ້ອງຮູ້ວ່າຈະຖາມຜູ້ອອກເງິນໃດ ເພີ່ມຜູ້ອອກເງິນທີ່ທ່ານເຄີຍໃຊ້ ແລ້ວກູ້ຄືນ",
  "wallet.backup.restore_failed": "ກູ້ຄືນບໍ່ສຳເລັດ",
  "wallet.backup.phrase": "ວະລີກູ້ຄືນ",
  "wallet.backup.auth_prompt": "ຢືນຢັນວ່າແມ່ນທ່ານ ເພື່ອສະແດງວະລີກູ້ຄືນ",
  "wallet.backup.state_unconfirmed": "ການສຳຮອງຂໍ້ມູນເປີດຢູ່ ແຕ່ຍັງບໍ່ໄດ້ຢືນຢັນ",
  "wallet.backup.state_off": "ການສຳຮອງຂໍ້ມູນປິດຢູ່",
  "wallet.backup.badge_on": "ເປີດ",
  "wallet.backup.badge_unconfirmed": "ຍັງບໍ່ຢືນຢັນ",
  "wallet.backup.badge_off": "ປິດ",
  "wallet.backup.view": "ເບິ່ງວະລີກູ້ຄືນ",
  "wallet.backup.setup": "ຕັ້ງຄ່າວະລີກູ້ຄືນ",
  "wallet.backup.view_short": "ເບິ່ງວະລີ",
  "wallet.backup.setup_short": "ຕັ້ງຄ່າ",
  "wallet.backup.restore": "ກູ້ຄືນກະເປົາເງິນຈາກວະລີກູ້ຄືນ",
  "wallet.backup.restore_short": "ກູ້ຄືນ",
  "wallet.backup.setup_title": "ຕັ້ງຄ່າວະລີກູ້ຄືນ",
  "wallet.backup.on_body_short": "ຍອດເງິນຂອງທ່ານສ້າງຄືນໄດ້ໃນອຸປະກອນໃໝ່ຈາກ 12 ຄຳຂອງທ່ານ",
  "wallet.backup.unconfirmed_body":
    "ທ່ານບໍ່ເຄີຍຢືນຢັນສຳເນົາທີ່ຂຽນໄວ້ ຕອນນີ້ຄຳເຫຼົ່ານີ້ມີຢູ່ໃນໂທລະສັບນີ້ເທົ່ານັ້ນ ເຊິ່ງເປັນສິ່ງດຽວທີ່ການສຳຮອງຂໍ້ມູນຄວນຢູ່ລອດຈາກມັນ ເບິ່ງວະລີ ແລະ ຂຽນມັນໄວ້",
  "wallet.backup.not_covered":
    "{amount} ຍັງບໍ່ໄດ້ຄຸ້ມຄອງ ຫຼຽນທີ່ຄົນອື່ນໃຫ້ທ່ານມີຄວາມລັບຂອງຜູ້ສົ່ງຕິດມານຳ ຈຶ່ງຈະຢູ່ພາຍໃຕ້ວະລີຂອງທ່ານກໍຕໍ່ເມື່ອຖືກແລກແລ້ວ ໂຫຼດໃໝ່ທີ່ຜູ້ອອກເງິນເພື່ອປົກປ້ອງມັນ",
  "wallet.backup.off_body":
    "ecash ຂອງທ່ານມີຢູ່ໃນໂທລະສັບນີ້ເທົ່ານັ້ນ ຖ້າທ່ານເຮັດໂທລະສັບເສຍ ບໍ່ມີໃຜກູ້ເງິນຄືນໄດ້ ລວມທັງທ່ານເອງ ວະລີກູ້ຄືນແມ່ນ 12 ຄຳ ທີ່ສ້າງຍອດເງິນຂອງທ່ານຄືນໄດ້ທຸກບ່ອນ",
  "wallet.backup.about_to_see": "ທ່ານກຳລັງຈະເຫັນ 12 ຄຳ ຄຳເຫຼົ່ານີ້ຄືເງິນ",
  "wallet.backup.exact_order": "12 ຄຳ ຕາມລຳດັບນີ້ທຸກປະການ ໃຜມີຄຳເຫຼົ່ານີ້ກໍມີຍອດເງິນຂອງທ່ານ",
  "wallet.backup.verify_body":
    "ວະລີທີ່ບໍ່ມີໃຜຂຽນໄວ້ແມ່ນຮ້າຍກວ່າບໍ່ມີວະລີເລີຍ ເພາະມັນເບິ່ງຄືຕາໜ່າງຄວາມປອດໄພທີ່ບໍ່ມີຢູ່ແທ້ ຢືນຢັນ 2 ຄຳ",
  "wallet.backup.verify_mismatch": "ບໍ່ກົງກັນ ກວດສຳເນົາທີ່ທ່ານຂຽນໄວ້",
  "wallet.backup.restore_body":
    "ໃສ່ 12 ຄຳ Airhop ຈະສ້າງຫຼຽນຂອງທ່ານຄືນ ແລະ ຖາມແຕ່ລະຜູ້ອອກເງິນວ່າມັນເຊັນຫຼຽນໃດ ຍອດເງິນຈຶ່ງກັບມາຈາກບັນທຶກທີ່ຜູ້ອອກເງິນເກັບໄວ້",
  "wallet.backup.warn_secret":
    "ໃຜທີ່ອ່ານຄຳເຫຼົ່ານີ້ ສາມາດເອົາຍອດເງິນຂອງທ່ານໄປໄດ້ ຢ່າຖ່າຍພາບໜ້າຈໍ ແລະ ຢ່າເກັບໄວ້ໃນໂທລະສັບນີ້",
  "wallet.backup.warn_paper":
    "ຂຽນໄວ້ໃນເຈ້ຍ ແລະ ເກັບໄວ້ບ່ອນປອດໄພ Airhop ບໍ່ສາມາດສະແດງໃຫ້ທ່ານເບິ່ງອີກໄດ້ ຖ້າໂທລະສັບເສຍໄປ",
  "wallet.backup.warn_scope":
    "ຄຳເຫຼົ່ານີ້ສ້າງຄືນສະເພາະ ecash ຂອງທ່ານ ຕົວຕົນ, ແຊັດ ແລະ ຜູ້ຕິດຕໍ່ຂອງທ່ານບໍ່ລວມຢູ່",
  "wallet.backup.warn_mints":
    "ການກູ້ຄືນຕ້ອງຖາມຜູ້ອອກເງິນວ່າມັນເຊັນຫຼຽນໃດ ດັ່ງນັ້ນໃຫ້ຂຽນລາຍຊື່ຜູ້ອອກເງິນໄວ້ຄຽງຂ້າງຄຳເຫຼົ່ານີ້",
  "wallet.backup.preparing": "ກຳລັງກະກຽມ…",
  "wallet.backup.show_phrase": "ສະແດງວະລີຂອງຂ້ອຍ",
  "wallet.backup.your_phrase": "ວະລີກູ້ຄືນຂອງທ່ານ",
  "wallet.backup.write_down": "ຂຽນຄຳເຫຼົ່ານີ້ໄວ້",
  "wallet.backup.copy_phrase": "ສຳເນົາວະລີກູ້ຄືນໄປຄລິບບອດ",
  "wallet.backup.copy_clipboard": "ສຳເນົາໄປຄລິບບອດ",
  "wallet.backup.written_down": "ຂ້ອຍຂຽນໄວ້ແລ້ວ",
  "wallet.backup.check_copy": "ກວດສຳເນົາຂອງທ່ານ",
  "wallet.backup.confirm": "ຢືນຢັນ",
  "wallet.backup.restore_title": "ກູ້ຄືນຈາກວະລີ",
  "wallet.backup.phrase_placeholder": "12 ຄຳ, ຄັ່ນດ້ວຍຍະຫວ່າງ",
  "wallet.backup.no_mints_yet":
    "ຍັງບໍ່ໄດ້ເພີ່ມຜູ້ອອກເງິນ ການກູ້ຄືນຕ້ອງຖາມຜູ້ອອກເງິນສະເພາະ ດັ່ງນັ້ນໃຫ້ເພີ່ມຜູ້ອອກເງິນທີ່ທ່ານເຄີຍໃຊ້ກ່ອນ",
  "wallet.backup.scanning": "ກຳລັງສະແກນ…",
  "wallet.backup.restore_progress": "{mint} · ຊຸດກະແຈ {step} ຈາກ {total}",
  "wallet.backup.will_scan":
    "ຈະສະແກນ: {mints} ຜູ້ອອກເງິນທີ່ທ່ານບໍ່ໄດ້ເພີ່ມຈະບໍ່ຖືກຖາມເລີຍ ຍອດເງິນຂອງມັນຈຶ່ງຍັງເບິ່ງບໍ່ເຫັນ",
  "wallet.backup.word_n": "ຄຳທີ {position}",
  "wallet.backup.unreachable_mints":
    "ເຊື່ອມຕໍ່ບໍ່ໄດ້: {mints} ຍອດເງິນໃດໆທີ່ຢູ່ບ່ອນນັ້ນຍັງຢູ່ ລອງໃໝ່ເມື່ອການເຊື່ອມຕໍ່ດີຂຶ້ນ",
  "wallet.backup.nothing_recovered": "ບໍ່ໄດ້ກູ້ຄືນຫຍັງຈາກຜູ້ອອກເງິນທີ່ສະແກນ",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "ໝາຍວ່າຮັບແລ້ວບໍ?",
  "wallet.delivered.body":
    "ອັນນີ້ຈະປ່ອຍ {amount} {unit} ອອກຢ່າງຖາວອນ ຖ້າມັນບໍ່ເຄີຍໄປເຖິງແທ້ ທ່ານຈະເອົາຄືນບໍ່ໄດ້",
  "wallet.delivered.body_generic":
    "ອັນນີ້ຈະປ່ອຍຈຳນວນທີ່ກັນໄວ້ອອກຢ່າງຖາວອນ ຖ້າມັນບໍ່ເຄີຍໄປເຖິງແທ້ ທ່ານຈະເອົາຄືນບໍ່ໄດ້",
  "wallet.delivered.cancel": "ຍັງກ່ອນ",
  "wallet.delivered.confirm": "ເຂົາເຈົ້າໄດ້ຮັບແລ້ວ",
  "wallet.reclaim.title": "ເອົາໂທເຄັນນີ້ຄືນບໍ?",
  "wallet.reclaim.body":
    "{amount} {unit} ຈະກັບເຂົ້າຍອດເງິນຂອງທ່ານ ແລະ ໂທເຄັນທີ່ທ່ານໃຫ້ໄປຈະໃຊ້ບໍ່ໄດ້ ເມື່ອເຊື່ອມຕໍ່ຜູ້ອອກເງິນໄດ້ ຖ້າເຂົາເຈົ້າແລກມັນກ່ອນນັ້ນ ມັນຍັງເປັນຂອງເຂົາເຈົ້າ",
  "wallet.reclaim.keep": "ລໍຖ້າໄວ້",
  "wallet.reclaim.confirm": "ເອົາຄືນ",
  "wallet.reclaim.claimed_title": "ເຂົາເຈົ້າເກັບເອົາໄປແລ້ວ",
  "wallet.reclaim.claimed_body":
    "ຜູ້ອອກເງິນແຈ້ງວ່າໂທເຄັນນີ້ຖືກແລກແລ້ວ ດັ່ງນັ້ນ {amount} {unit} ໄປເຖິງເຂົາເຈົ້າແລ້ວ ແລະ ບໍ່ມີຫຍັງກັບຄືນເຂົ້າຍອດເງິນຂອງທ່ານ",
  "wallet.copied.token_body":
    "ໂທເຄັນຢູ່ໃນຄລິບບອດຂອງທ່ານແລ້ວ ມັນຍັງຖືກກັນໄວ້ທີ່ນີ້ຈົນກວ່າທ່ານຈະໝາຍວ່າຮັບແລ້ວ ທ່ານຈຶ່ງວາງມັນອີກໄດ້ ຖ້າເທື່ອທຳອິດບໍ່ສຳເລັດ",
  "wallet.copied.refused_token_body":
    "ໂທເຄັນຢູ່ໃນຄລິບບອດຂອງທ່ານແລ້ວ ກະເປົາເງິນນີ້ບໍ່ນັບມັນອີກ ທ່ານຈຶ່ງສົ່ງມັນຄືນໃຫ້ຜູ້ທີ່ສົ່ງມາໄດ້",
  "wallet.copied.phrase_body":
    "ວາງມັນໃສ່ແອັບຈັດການລະຫັດຜ່ານ ແລ້ວລ້າງຄລິບບອດ ແອັບອື່ນອ່ານຄລິບບອດໄດ້ ແລະ ໃນບາງການຕັ້ງຄ່າ ມັນຊິງຄ໌ໄປອຸປະກອນອື່ນຂອງທ່ານ",
  "wallet.refresh.failed": "ໂຫຼດໃໝ່ບໍ່ສຳເລັດ",
  "wallet.refresh.partly": "ໂຫຼດໃໝ່ໄດ້ບາງສ່ວນ",
  "wallet.refresh.done": "ໂຫຼດໃໝ່ແລ້ວ",
  "wallet.refresh.unreachable": "ເຊື່ອມຕໍ່ {mints} ບໍ່ໄດ້ ສ່ວນອື່ນທັງໝົດເປັນປັດຈຸບັນແລ້ວ",
  "wallet.refresh.swapped": "{amount} {unit} ຢືນຢັນແລ້ວ ແລະ ແລກເປັນ ecash ໃໝ່ແລ້ວ",
  "wallet.refresh.secured": "ຕອນນີ້ {amount} {unit} ຢູ່ພາຍໃຕ້ວະລີກູ້ຄືນຂອງທ່ານແລ້ວ",
  "wallet.refresh.refused":
    "ຜູ້ອອກເງິນປະຕິເສດ {amount} {unit} ແລະ ເອົາອອກຈາກຍອດເງິນຂອງທ່ານແລ້ວ ກິດຈະກຳ ຍັງເກັບໂທເຄັນໄວ້",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ຍັງລໍຖ້າຜູ້ອອກເງິນຢູ່ ແລະ ຈະຖືກຢືນຢັນພາຍຫຼັງ",
  "wallet.refresh.all_confirmed": "ທຸກຢ່າງທີ່ນີ້ຢືນຢັນກັບຜູ້ອອກເງິນແລ້ວ",
  "wallet.pending.reserved_desc":
    "ສ້າງ ແລະ ກັນໄວ້ແລ້ວ, ຍັງບໍ່ຢືນຢັນການສົ່ງເຖິງ ຫຼຽນຖືກແຍກອອກຈາກຍອດເງິນຂອງທ່ານ ເພື່ອບໍ່ໃຫ້ຖືກໃຊ້ສອງເທື່ອ",
  "wallet.pending.locked_desc":
    "ຖືກລັອກກັບກະແຈຂອງຜູ້ຮັບແລ້ວ ສະເພາະເຂົາເຈົ້າເທົ່ານັ້ນທີ່ໃຊ້ໄດ້ ພຽງແຕ່ມັນຍັງບໍ່ໄປເຖິງເຂົາເຈົ້າ ແບ່ງປັນໂທເຄັນເພື່ອໃຫ້ສຳເລັດ",
  "wallet.pending.show_qr": "ສະແດງໂທເຄັນນີ້ເປັນລະຫັດ QR",
  "wallet.pending.copy_again": "ສຳເນົາໂທເຄັນອີກຄັ້ງ",
  "wallet.pending.share_again": "ແບ່ງປັນໂທເຄັນອີກຄັ້ງ",
  "wallet.pending.mark_delivered": "ໝາຍວ່າຮັບແລ້ວ",
  "wallet.pending.delivered": "ຮັບແລ້ວ",
  "wallet.pending.reclaim_into": "ເອົາໂທເຄັນນີ້ຄືນເຂົ້າຍອດເງິນຂອງທ່ານ",
  "wallet.activity.title": "ກິດຈະກຳ",
  "wallet.activity.none": "ຍັງບໍ່ມີຫຍັງ",
  "wallet.activity.none_hint":
    "ໃໝ່ກັບ ecash ບໍ? ແຕະ {help} ຂ້າງເທິງ ເພື່ອເບິ່ງວ່າມັນເຮັດວຽກແນວໃດ",
  "wallet.activity.show_fewer": "ສະແດງການຈ່າຍໜ້ອຍລົງ",
  "wallet.activity.show_less": "ສະແດງໜ້ອຍລົງ",
  "wallet.activity.received_unconfirmed": "ຮັບແລ້ວ, ຍັງບໍ່ຢືນຢັນ",
  "wallet.activity.received": "ຮັບແລ້ວ",
  "wallet.activity.receive_failed": "ຮັບບໍ່ສຳເລັດ",
  "wallet.activity.reclaimed": "ເອົາຄືນແລ້ວ",
  "wallet.activity.send_failed": "ສົ່ງບໍ່ສຳເລັດ",
  "wallet.activity.sent": "ສົ່ງແລ້ວ",
  "wallet.activity.status_pending": "ລໍຖ້າ",
  "wallet.activity.status_failed": "ບໍ່ສຳເລັດ",
  "wallet.activity.status_reclaimed": "ເອົາຄືນແລ້ວ",
  "wallet.activity.status_expired": "ໝົດອາຍຸ",
  "wallet.activity.ln_deposit": "ເຕີມເງິນ Lightning",
  "wallet.activity.ln_withdrawal": "ຖອນເງິນ Lightning",
  "wallet.activity.nutzap_received": "ໄດ້ຮັບ nutzap",
  "wallet.activity.nutzap_claiming": "nutzap, ກຳລັງເກັບເອົາ",
  "wallet.activity.spent_removed": "ເອົາຫຼຽນທີ່ໃຊ້ແລ້ວອອກແລ້ວ",
  "wallet.activity.refreshed": "ກວດກັບຜູ້ອອກເງິນແລ້ວ",
  "wallet.activity.refreshing": "ກຳລັງກວດກັບຜູ້ອອກເງິນ",
  "wallet.activity.copy_refused": "ສຳເນົາໂທເຄັນທີ່ຖືກປະຕິເສດ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "ເມຊບໍ່ເຮັດວຽກ",
  "wallet.mesh_offline_body":
    "ບໍລິການເມຊບໍ່ໄດ້ເຮັດວຽກ ຈຶ່ງບໍ່ມີບ່ອນໃຫ້ສົ່ງໂທເຄັນໄປ ມັນຍັງຖືກກັນໄວ້ໃນ ກິດຈະກຳ",
  "wallet.xfer.route_mesh": "ສົ່ງເຖິງອຸປະກອນຂອງເຂົາເຈົ້າໂດຍກົງຜ່ານເມຊ",
  "wallet.xfer.route_nostr": "ເຂົາເຈົ້າຢູ່ນອກໄລຍະບລູທູດ ຈຶ່ງສົ່ງຜ່ານອິນເຕີເນັດແທນ",
  "wallet.xfer.route_courier":
    "ຕອນນີ້ບໍ່ມີເສັ້ນທາງໄປຫາເຂົາເຈົ້າ ມັນຈະຖືກຝາກອຸປະກອນອື່ນນຳໄປສົ່ງ ເມື່ອມີອຸປະກອນໃດໄປເຖິງເຂົາເຈົ້າ",
  "wallet.xfer.route_queued": "ຍັງຕິດຕໍ່ເຂົາເຈົ້າບໍ່ໄດ້ ມັນຢູ່ໃນຄິວ ແລະ ຈະສົ່ງທັນທີທີ່ຕິດຕໍ່ໄດ້",
  "wallet.xfer.route_too_large_airhop":
    "ໃຫຍ່ເກີນໄປທີ່ຈະສົ່ງຜ່ານອິນເຕີເນັດ ຫຼື ການຝາກສົ່ງ ມັນຈະສົ່ງຜ່ານບລູທູດເມື່ອເຂົາເຈົ້າກັບມາຢູ່ໃນໄລຍະ ຫຼື ແບ່ງປັນໂທເຄັນຈາກ ກິດຈະກຳ ເພື່ອຈ່າຍເຂົາເຈົ້າດຽວນີ້",
  "wallet.xfer.route_too_large":
    "ໃຫຍ່ເກີນໄປສຳລັບທຸກເສັ້ນທາງໄປຫາເຂົາເຈົ້າ: ໂທເຄັນຂະໜາດນີ້ໄປເຖິງໄດ້ສະເພາະໂທລະສັບ Airhop ຜ່ານບລູທູດ ແບ່ງປັນມັນຈາກ ກິດຈະກຳ ເພື່ອຈ່າຍເຂົາເຈົ້າ",
  "wallet.xfer.mesh_offline_body":
    "ບໍລິການເມຊບໍ່ໄດ້ເຮັດວຽກ ຈຶ່ງບໍ່ມີທາງສົ່ງໂທເຄັນໄປ ບໍ່ມີຫຍັງຖືກຫັກ",
  "wallet.xfer.could_not_send": "ສົ່ງບໍ່ໄດ້",
  "wallet.xfer.inexact_body":
    "ຫຼຽນຂອງທ່ານລວມເປັນ {amount} {unit} ພໍດີບໍ່ໄດ້ເມື່ອບໍ່ມີອິນເຕີເນັດ ໂທເຄັນນ້ອຍທີ່ສຸດທີ່ທ່ານສ້າງໄດ້ແມ່ນ {spend} {unit} ແລະ {extra} {unit} ທີ່ເກີນມາຈະເປັນຂອງເຂົາເຈົ້າ ໂດຍບໍ່ມີທາງເອົາຄືນ",
  "wallet.xfer.send_amount": "ສົ່ງ {amount}",
  "wallet.xfer.mesh_offline": "ເມຊບໍ່ເຮັດວຽກ",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "ລັອກກັບກະແຈຂອງເຂົາເຈົ້າ ແລະ ເຜີຍແຜ່ໄປ Nostr ແລ້ວ ມັນເປັນຂອງເຂົາເຈົ້າ ບໍ່ວ່າເຂົາເຈົ້າຈະອອນລາຍຫຼືບໍ່",
  "wallet.pay.rail_nutzap_dm":
    "ລັອກກັບກະແຈຂອງເຂົາເຈົ້າແລ້ວ ຣີເລບໍ່ຍອມຮັບມັນ ຈຶ່ງສົ່ງໄປຫາເຂົາເຈົ້າເປັນຂໍ້ຄວາມແທນ",
  "wallet.pay.rail_nutzap_undelivered":
    "ລັອກກັບກະແຈຂອງເຂົາເຈົ້າແລ້ວ ແຕ່ຍັງບໍ່ມີຫຍັງນຳມັນໄປໄດ້ ມັນຢູ່ໃນຄິວ ແລະ ໂທເຄັນຢູ່ໃນ ກິດຈະກຳ",
  "wallet.pay.final": "ການຈ່າຍທີ່ລັອກແລ້ວເອົາຄືນບໍ່ໄດ້: ຕອນນີ້ມີແຕ່ກະແຈຂອງເຂົາເຈົ້າທີ່ໃຊ້ຫຼຽນເຫຼົ່ານີ້ໄດ້",
  "wallet.pay.reclaimable": "ຍັງເອົາຄືນໄດ້ໃນ ກິດຈະກຳ ຈົນກວ່າທ່ານຈະຢືນຢັນວ່າມັນໄປເຖິງແລ້ວ",
  "wallet.pay.why_no_relay": "ສົ່ງແບບນີ້ ເພາະບໍ່ມີການເຊື່ອມຕໍ່ຣີເລ",
  "wallet.pay.why_no_shared_mint": "ສົ່ງແບບນີ້ ເພາະທ່ານມີເງິນບໍ່ພໍຢູ່ຜູ້ອອກເງິນໃດທີ່ເຂົາເຈົ້າຍອມຮັບ",
  "wallet.pay.why_no_nutzap_info":
    "ສົ່ງແບບນີ້ ເພາະຜູ້ຮັບບໍ່ໄດ້ເຜີຍແຜ່ຂໍ້ມູນ nutzap (NIP-61 kind 10019)",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} ໃຫ້ {name}",
  "wallet.pay.thread_receipt": "ທ່ານສົ່ງ {amount} {unit} ທີ່ລັອກກັບກະແຈຂອງເຂົາເຈົ້າແລ້ວ",
  "wallet.pay.title": "ສົ່ງ ecash",
  "wallet.pay.to": "ຫາ {name}",
  "wallet.pay.amount": "ຈຳນວນເປັນ sats",
  "wallet.pay.memo": "ໝາຍເຫດ (ບໍ່ບັງຄັບ, ສາທາລະນະ)",
  "wallet.pay.send": "ສົ່ງ",
  "wallet.pay.sending": "ກຳລັງສົ່ງ…",
  "wallet.pay.action": "ສົ່ງ ecash",
  "wallet.pay.confirm_title": "ສົ່ງ {amount} {unit} ໃຫ້ {name} ບໍ?",
  "wallet.pay.confirm_final": "ມັນຖືກລັອກກັບກະແຈຂອງເຂົາເຈົ້າ ເມື່ອສົ່ງແລ້ວ ຈະເອົາຄືນບໍ່ໄດ້",
  "wallet.pay.confirm_reclaimable": "ທ່ານເອົາຄືນໄດ້ຈາກ ກິດຈະກຳ ຈົນກວ່າເຂົາເຈົ້າຈະເກັບເອົາ",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "ການເຂົ້າເຖິງກ້ອງ",
  "wallet.scan.camera_purpose": "ສະແກນລະຫັດ QR ecash",
  "wallet.scan.photo_label": "ການເຂົ້າເຖິງຮູບພາບ",
  "wallet.scan.photo_purpose": "ອ່ານລະຫັດ QR ecash ຈາກຮູບພາບ",
  "wallet.scan.no_token": "ບໍ່ພົບໂທເຄັນ ecash ໃນຮູບນັ້ນ",
  "wallet.scan.no_invoice": "ບໍ່ພົບໃບຮຽກເກັບເງິນ Lightning ໃນຮູບນັ້ນ",
  "wallet.scan.unreadable": "ອ່ານຮູບນັ້ນບໍ່ໄດ້",
  "wallet.scan.camera_failed": "ເປີດກ້ອງບໍ່ໄດ້ ປິດແອັບກ້ອງອື່ນ ແລ້ວລອງໃໝ່",
  "wallet.scan.close": "ປິດຕົວສະແກນ",
  "wallet.scan.on_device": "ອ່ານຢູ່ໃນອຸປະກອນນີ້; ບໍ່ມີຫຍັງຖືກສົ່ງໄປບ່ອນໃດ",
  "wallet.scan.aim_token": "ສ່ອງໃສ່ລະຫັດ QR ecash",
  "wallet.scan.aim_invoice": "ສ່ອງໃສ່ລະຫັດ QR ໃບຮຽກເກັບເງິນ Lightning",
  "wallet.scan.title_token": "ສະແກນ ecash",
  "wallet.scan.title_invoice": "ສະແກນໃບຮຽກເກັບເງິນ",
  "wallet.scan.title_any": "ສະແກນລະຫັດ QR",
  "wallet.scan.aim_any": "ສ່ອງໃສ່ລະຫັດ QR ຂອງໂທເຄັນ, ໃບຮຽກເກັບເງິນ ຫຼື npub",
  "wallet.scan.no_any": "ບໍ່ພົບໂທເຄັນ, ໃບຮຽກເກັບເງິນ ຫຼື npub ໃນຮູບນັ້ນ",
  "wallet.scan.not_usable": "ລະຫັດ QR ນັ້ນບໍ່ແມ່ນອັນທີ່ Airhop ໃຊ້ໄດ້ຢູ່ບ່ອນນີ້",
  "wallet.scan.use_camera_a11y": "ສະແກນດ້ວຍກ້ອງ",
  "wallet.scan.use_camera": "ໃຊ້ກ້ອງ",
  "wallet.scan.pick_image_a11y": "ອ່ານລະຫັດ QR ຈາກຮູບທີ່ບັນທຶກໄວ້",
  "wallet.scan.pick_image": "ເລືອກຈາກຮູບພາບ",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu ແມ່ນຫຍັງ?",
  "wallet.explain.intro":
    "Cashu ແມ່ນ ecash ສຳລັບ Bitcoin ໂທເຄັນແມ່ນຊຸດຕົວອັກສອນທີ່ມີຄ່າເປັນເງິນສຳລັບຜູ້ທີ່ຖືມັນ ເຊິ່ງຜູ້ອອກເງິນເຊັນແບບປິດຕາ ຜູ້ອອກເງິນຈຶ່ງບໍ່ຮູ້ວ່າໃຜໃຊ້ຫຍັງ ບໍ່ມີບັນຊີ, ບໍ່ຕ້ອງເຂົ້າສູ່ລະບົບ Airhop ບໍ່ເຄີຍຖືເງິນຂອງທ່ານ: ຫຼຽນຂອງທ່ານຢູ່ໃນໂທລະສັບນີ້ ແລະ ຜູ້ອອກເງິນທີ່ທ່ານເລືອກເປັນຜູ້ອອກມັນ",
  "wallet.explain.send": "ສົ່ງ",
  "wallet.explain.send_desc":
    "ປ່ຽນຈຳນວນເງິນເປັນໂທເຄັນທີ່ທ່ານສົ່ງໃຫ້ຄົນທີ່ຢູ່ໃກ້ຜ່ານບລູທູດໄດ້ ຫຼື ແບ່ງປັນເປັນຂໍ້ຄວາມ ໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ ຫຼຽນຈະຖືກກັນໄວ້ຈົນກວ່າທ່ານຈະຢືນຢັນວ່າມັນໄປເຖິງແລ້ວ",
  "wallet.explain.receive": "ຮັບ",
  "wallet.explain.receive_desc":
    "ວາງໂທເຄັນເພື່ອເພີ່ມມັນ ເມື່ອອອນລາຍ ມັນຈະຖືກແລກທີ່ຜູ້ອອກເງິນທັນທີ ເຊິ່ງພິສູດໄດ້ວ່າເປັນຂອງທ່ານ ເມື່ອອອບລາຍ ມັນຈະຖືກເກັບໄວ້ແບບຍັງບໍ່ຢືນຢັນ ແລະ ຢືນຢັນກັບຜູ້ອອກເງິນໃຫ້ເອງເມື່ອທ່ານກັບມາອອນລາຍ",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "ຈ່າຍໃຫ້ຕົວຕົນ Nostr ຖ້າເຂົາເຈົ້າເຜີຍແຜ່ຂໍ້ມູນ nutzap ແບບ NIP-61 ecash ຈະຖືກລັອກກັບກະແຈຂອງເຂົາເຈົ້າ ເພື່ອໃຫ້ມີແຕ່ເຂົາເຈົ້າທີ່ໃຊ້ໄດ້ ຖ້າບໍ່ດັ່ງນັ້ນ ຈະສົ່ງເປັນຂໍ້ຄວາມໂດຍກົງທີ່ເຂົ້າລະຫັດແທນ ຕ້ອງມີອິນເຕີເນັດ",
  "wallet.explain.add_mint": "ເພີ່ມຜູ້ອອກເງິນ",
  "wallet.explain.add_mint_desc":
    "ບັນທຶກຜູ້ອອກເງິນທີ່ອອກ ແລະ ແລກ ecash ຂອງທ່ານ ແລະ ເກັບກະແຈສາທາລະນະຂອງມັນໄວ້ ເພື່ອໃຫ້ກວດສອບໂທເຄັນຈາກມັນໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ ເລືອກຜູ້ອອກເງິນທີ່ທ່ານໄວ້ໃຈກັບຍອດເງິນທີ່ທ່ານເກັບໄວ້ນຳ",
  "wallet.explain.phrase": "ວະລີກູ້ຄືນ",
  "wallet.explain.phrase_desc":
    "ຫຼຽນຂອງທ່ານສ້າງມາຈາກ 12 ຄຳທີ່ກະເປົາເງິນສ້າງຂຶ້ນຕອນເລີ່ມຕົ້ນ ໂທລະສັບໃໝ່ຈຶ່ງສ້າງຍອດເງິນຄືນໄດ້ໂດຍຖາມຜູ້ອອກເງິນຂອງທ່ານວ່າເຊັນຫຼຽນໃດ ຈົນກວ່າທ່ານຈະເບິ່ງ ແລະ ຂຽນມັນໄວ້ ຄຳເຫຼົ່ານີ້ມີຢູ່ໃນໂທລະສັບນີ້ເທົ່ານັ້ນ",

  // ---- Wallet: failures ----
  "wallet.err.locked": "ກະເປົາເງິນຖືກລັອກ",
  "wallet.err.mint_unreachable": "ເຊື່ອມຕໍ່ຜູ້ອອກເງິນບໍ່ໄດ້",
  "wallet.err.tor_blocked": "ຖືກບລັອກຂະນະທີ່ Tor ເປີດຢູ່",
  "wallet.err.insufficient": "ຍອດເງິນບໍ່ພໍ",
  "wallet.err.exact_amount": "ສົ່ງຈຳນວນນັ້ນພໍດີບໍ່ໄດ້",
  "wallet.err.no_mint": "ບໍ່ມີຜູ້ອອກເງິນ",
  "wallet.err.mint_unsupported": "ຜູ້ອອກເງິນເຮັດອັນນັ້ນບໍ່ໄດ້",
  "wallet.err.mint_refused": "ຜູ້ອອກເງິນປະຕິເສດ",
  "wallet.err.unreadable": "ອ່ານໂທເຄັນບໍ່ໄດ້",
  "wallet.err.rejected": "ໂທເຄັນຖືກປະຕິເສດ",
  "wallet.err.already_spent": "ໃຊ້ໄປແລ້ວ",
  "wallet.err.change_pending": "ຈ່າຍແລ້ວ, ລໍຖ້າເງິນທອນ",
  "wallet.svc.mint_unreachable": "ເຊື່ອມຕໍ່ຜູ້ອອກເງິນບໍ່ໄດ້",
  "wallet.svc.mint_http_error": "ຜູ້ອອກເງິນຕອບກັບດ້ວຍຂໍ້ຜິດພາດ (HTTP {status})",
  "wallet.svc.tor_ios": "ຄຳຂໍໄປຫາຜູ້ອອກເງິນບໍ່ຜ່ານ Tor ໃນ iOS",
  "wallet.svc.tor_ios_body":
    "ໃນ iOS, Tor ຄຸ້ມຄອງສະເພາະ Nostr ຄຳຂໍນີ້ຈຶ່ງຈະໄປເຖິງຜູ້ອອກເງິນທາງອິນເຕີເນັດທີ່ບໍ່ໄດ້ປິດບັງ ແລະ ເຊື່ອມໂຍງ IP ຂອງທ່ານກັບ ecash ນີ້ ເປີດ {setting} ໃນການຕັ້ງຄ່າ ຫຼື ປິດ Tor ກ່ອນ ການສົ່ງ ແລະ ຮັບ ecash ຜ່ານເມຊຍັງໃຊ້ໄດ້ຢູ່",
  "wallet.svc.internet_off": "ອິນເຕີເນັດປິດຢູ່ ຈຶ່ງເຊື່ອມຕໍ່ຜູ້ອອກເງິນບໍ່ໄດ້",
  "wallet.svc.internet_off_body":
    "ເປີດ {setting} ໃນການຕັ້ງຄ່າ ການສົ່ງ ແລະ ຮັບ ecash ກັບຄົນທີ່ຢູ່ໃກ້ຍັງໃຊ້ໄດ້ຢູ່",
  "wallet.svc.keys_uncached": "ກະແຈຂອງຜູ້ອອກເງິນນີ້ບໍ່ໄດ້ເກັບໄວ້ໃນອຸປະກອນນີ້",
  "wallet.svc.keys_uncached_body": "ເປີດກະເປົາເງິນໜຶ່ງຄັ້ງຂະນະອອນລາຍ ເພື່ອດຶງກະແຈມາ",
  "wallet.svc.phrase_invalid": "ວະລີກູ້ຄືນນັ້ນບໍ່ຖືກຕ້ອງ",
  "wallet.svc.phrase_invalid_body":
    "ກວດເບິ່ງຄຳທີ່ພິມຜິດ ຫຼື ຂາດ ວະລີມີຕົວກວດສອບໃນຕົວ ດັ່ງນັ້ນຄຳຜິດພຽງຄຳດຽວກໍເຮັດໃຫ້ທັງໝົດບໍ່ຖືກຕ້ອງ",
  "wallet.svc.phrase_unreadable": "ອ່ານວະລີກູ້ຄືນຂອງທ່ານໃນໂທລະສັບນີ້ບໍ່ໄດ້",
  "wallet.svc.phrase_unreadable_body":
    "ບໍ່ມີຫຍັງຖືກປ່ຽນ ແລະ ບໍ່ໄດ້ສ້າງວະລີໃໝ່ ລອງໃໝ່ເມື່ອປົດລັອກໂທລະສັບແລ້ວ ໃນລະຫວ່າງນີ້ ecash ຂອງທ່ານຍັງໃຊ້ໄດ້",
  "wallet.svc.need_mint": "ເພີ່ມຜູ້ອອກເງິນຢ່າງໜ້ອຍໜຶ່ງແຫ່ງກ່ອນ",
  "wallet.svc.need_mint_body":
    "ການກູ້ຄືນເຮັດວຽກໂດຍຖາມຜູ້ອອກເງິນວ່າມັນເຊັນຫຼຽນໃດໃຫ້ທ່ານ ຈຶ່ງຕ້ອງຮູ້ວ່າຈະຖາມຜູ້ອອກເງິນໃດ",
  "wallet.svc.restored": "ກູ້ຄືນຈາກວະລີກູ້ຄືນແລ້ວ",
  "wallet.svc.storage_locked": "ບ່ອນຈັດເກັບຂໍ້ມູນຂອງກະເປົາເງິນຖືກລັອກ",
  "wallet.svc.storage_locked_body":
    "Airhop ເກັບ ecash ຂອງທ່ານໄວ້ໃນໄຟລ໌ທີ່ເຂົ້າລະຫັດ ເຊິ່ງກະແຈຂອງໄຟລ໌ຢູ່ໃນບ່ອນເກັບກະແຈຂອງອຸປະກອນ ປົດລັອກອຸປະກອນ ແລ້ວເປີດແອັບຄືນໃໝ່",
  "wallet.svc.bad_url": "ນັ້ນບໍ່ແມ່ນ URL ທີ່ຖືກຕ້ອງ",
  "wallet.svc.needs_https": "URL ຂອງຜູ້ອອກເງິນຕ້ອງຂຶ້ນຕົ້ນດ້ວຍ https://",
  "wallet.svc.refuse_http": "ປະຕິເສດການໃຊ້ຜູ້ອອກເງິນຜ່ານ http ທຳມະດາ",
  "wallet.svc.refuse_http_body":
    "ໃຜກໍໄດ້ທີ່ຢູ່ໃນເສັ້ນທາງເຄືອຂ່າຍສາມາດອ່ານ ຫຼື ແກ້ໄຂ ecash ຂອງທ່ານໄດ້ ໃຊ້ຜູ້ອອກເງິນທີ່ເປັນ https://",
  "wallet.svc.mint_not_saved": "ບັນທຶກຜູ້ອອກເງິນບໍ່ໄດ້",
  "wallet.svc.unreadable_token": "ນັ້ນບໍ່ແມ່ນໂທເຄັນ Cashu ທີ່ອ່ານໄດ້",
  "wallet.svc.unreadable_token_body":
    "ໂທເຄັນຂຶ້ນຕົ້ນດ້ວຍ cashuA ຫຼື cashuB ກວດເບິ່ງວ່າບໍ່ມີສ່ວນໃດຖືກຕັດອອກຕອນສຳເນົາ",
  "wallet.svc.keyset_unknown": "ໂທເຄັນນີ້ໃຊ້ກະແຈໃໝ່ຈາກຜູ້ອອກເງິນຂອງມັນ",
  "wallet.svc.keyset_unknown_body":
    "ຕອນນີ້ເຊື່ອມຕໍ່ຜູ້ອອກເງິນເພື່ອດຶງກະແຈບໍ່ໄດ້ ບໍ່ມີຫຍັງເສຍ: ຮັບມັນອີກຄັ້ງເມື່ອທ່ານອອນລາຍ",
  "wallet.svc.keyset_rotated": "ຜູ້ອອກເງິນຫາກໍ່ປ່ຽນກະແຈຂອງມັນ",
  "wallet.svc.keyset_rotated_body":
    "ມັນປະຕິເສດຄຳຂໍກ່ອນທີ່ຈະມີຫຍັງຍ້າຍ ຍອດເງິນຂອງທ່ານຈຶ່ງບໍ່ປ່ຽນແປງ ລອງໃໝ່ໃນອີກໜຶ່ງນາທີ",
  "wallet.svc.wrong_mint": "ໂທເຄັນນີ້ບໍ່ໄດ້ຖືກເຊັນໂດຍຜູ້ອອກເງິນທີ່ມັນລະບຸ",
  "wallet.svc.wrong_mint_body":
    "ລາຍເຊັນຂອງຫຼຽນຢ່າງໜ້ອຍໜຶ່ງອັນບໍ່ກົງກັບກະແຈຂອງຜູ້ອອກເງິນ ບໍ່ມີຫຍັງຖືກເພີ່ມ",
  "wallet.svc.unit_mismatch": "ຫຼຽນຂອງໂທເຄັນນີ້ບໍ່ແມ່ນສະກຸນເງິນທີ່ມັນລະບຸ",
  "wallet.svc.unit_mismatch_body":
    "ມັນລະບຸວ່າເປັນ {label} ແຕ່ຫຼຽນບາງອັນຂອງມັນຖືກອອກເປັນ {actual} ຂໍໂທເຄັນໃໝ່ຈາກຜູ້ສົ່ງ ບໍ່ມີຫຍັງຖືກເພີ່ມ",
  "wallet.svc.locked_other": "ຫຼຽນເຫຼົ່ານີ້ຖືກລັອກກັບກະເປົາເງິນຂອງຄົນອື່ນ",
  "wallet.svc.locked_other_body": "ມີແຕ່ຄົນທີ່ຫຼຽນຖືກລັອກໄວ້ໃຫ້ເທົ່ານັ້ນທີ່ເກັບເອົາໄດ້ ບໍ່ມີຫຍັງຖືກເພີ່ມ",
  "wallet.svc.coins_refused":
    "ຜູ້ອອກເງິນປະຕິເສດຫຼຽນເຫຼົ່ານີ້ ຈຶ່ງບໍ່ນັບມັນອີກ ໂທເຄັນຖືກເກັບໄວ້ທີ່ນີ້ ຖ້າທ່ານຕ້ອງການສົ່ງມັນຄືນ",
  "wallet.svc.coins_unredeemable":
    "ຫຼຽນເຫຼົ່ານີ້ແລກທີ່ຜູ້ອອກເງິນນີ້ບໍ່ໄດ້ ຈຶ່ງບໍ່ນັບມັນອີກ ໂທເຄັນຖືກເກັບໄວ້ທີ່ນີ້ ຖ້າທ່ານຕ້ອງການສົ່ງມັນຄືນ",
  "wallet.svc.reclaim_refused":
    "ຜູ້ອອກເງິນບໍ່ຍອມຮັບຫຼຽນຈາກການສົ່ງນີ້ຄືນ ຈຶ່ງບໍ່ນັບມັນອີກ ໂທເຄັນຂອງມັນຖືກເກັບໄວ້ທີ່ນີ້ເພື່ອສຳເນົາ",
  "wallet.svc.locked_ours_offline": "ການຈ່າຍນີ້ຖືກລັອກກັບກະເປົາເງິນຂອງທ່ານ",
  "wallet.svc.locked_ours_offline_body":
    "ເກັບເອົາມັນເມື່ອທ່ານອອນລາຍ ໃນລະຫວ່າງນີ້ບໍ່ມີໃຜເອົາມັນໄປໄດ້",
  "wallet.svc.offline_cap":
    "ເມື່ອບໍ່ມີອິນເຕີເນັດ ecash ທີ່ຍັງບໍ່ຢືນຢັນຈຳກັດໄວ້ທີ່ {limit} ຕໍ່ຜູ້ອອກເງິນ",
  "wallet.svc.offline_unchecked": "ecash ນີ້ກວດບໍ່ໄດ້ເມື່ອບໍ່ມີອິນເຕີເນັດ",
  "wallet.svc.claim_online_body": "ເກັບເອົາອັນນີ້ເມື່ອທ່ານອອນລາຍ ຕອນທີ່ຜູ້ອອກເງິນຢືນຢັນມັນໄດ້",
  "wallet.svc.already_spent": "ecash ນີ້ຖືກໃຊ້ໄປແລ້ວ",
  "wallet.svc.already_spent_body": "ຜູ້ທີ່ສົ່ງໂທເຄັນນີ້ແລກມັນກ່ອນ ຫຼື ສົ່ງໂທເຄັນດຽວກັນໃຫ້ຄົນອື່ນ",
  "wallet.svc.amount_positive": "ໃສ່ຈຳນວນທີ່ຫຼາຍກວ່າສູນ",
  "wallet.svc.coins_raced": "ຫຼຽນເຫຼົ່ານັ້ນຫາກໍ່ຖືກໃຊ້ໂດຍການຈ່າຍອື່ນ",
  "wallet.svc.coins_raced_body": "ບໍ່ມີຫຍັງຖືກຫັກ ລອງໃໝ່ ແລ້ວກະເປົາເງິນຈະເລືອກຫຼຽນຊຸດອື່ນ",
  "wallet.svc.no_ecash": "ຍັງບໍ່ມີ ecash",
  "wallet.svc.no_ecash_body":
    "ເພີ່ມຜູ້ອອກເງິນ ແລະ ເຕີມເງິນຜ່ານ Lightning ຫຼື ຮັບໂທເຄັນຈາກໃຜຜູ້ໜຶ່ງ",
  "wallet.svc.split_across_mints": "ຍອດເງິນຂອງທ່ານແຍກຢູ່ຫຼາຍຜູ້ອອກເງິນ",
  "wallet.svc.mint_says_spent": "ຜູ້ອອກເງິນລາຍງານວ່າ ecash ນີ້ຖືກໃຊ້ໄປແລ້ວ",
  "wallet.svc.issue_against_invoice": "ອອກ ecash ຕາມໃບຮຽກເກັບເງິນ Lightning",
  "wallet.svc.pay_invoice": "ຈ່າຍໃບຮຽກເກັບເງິນ Lightning",
  "wallet.svc.unknown_deposit": "ການເຕີມເງິນທີ່ບໍ່ຮູ້ຈັກ",
  "wallet.svc.invoice_expired_before": "ໃບຮຽກເກັບເງິນໝົດອາຍຸກ່ອນຖືກຈ່າຍ",
  "wallet.svc.invoice_expired": "ໃບຮຽກເກັບເງິນນັ້ນໝົດອາຍຸແລ້ວ",
  "wallet.svc.invoice_unpaid": "ໃບຮຽກເກັບເງິນຍັງບໍ່ໄດ້ຖືກຈ່າຍ",
  "wallet.svc.payment_unknown_after":
    "{reason} ບໍ່ຮູ້ສະຖານະການຈ່າຍ; ຈະກວດອີກຄັ້ງໃນການໂຫຼດໃໝ່ເທື່ອຕໍ່ໄປ",
  "wallet.svc.melt_change_pending": "ໃບຮຽກເກັບເງິນຂອງທ່ານຖືກຈ່າຍແລ້ວ",
  "wallet.svc.melt_change_pending_body":
    "ຜູ້ອອກເງິນຍັງບໍ່ໄດ້ສົ່ງຄ່າທຳນຽມເສັ້ນທາງທີ່ບໍ່ໄດ້ໃຊ້ຄືນ ມັນຈະຖືກເກັບເອົາໃຫ້ເອງໃນການໂຫຼດໃໝ່ເທື່ອຕໍ່ໄປ ແລະ ບໍ່ມີຫຍັງເສຍໃນລະຫວ່າງນີ້",
  "wallet.svc.mint_did_not_pay":
    "ຜູ້ອອກເງິນບໍ່ໄດ້ຈ່າຍໃບຮຽກເກັບເງິນນີ້ ຍອດເງິນຂອງທ່ານບໍ່ປ່ຽນແປງ",
  "wallet.svc.not_an_invoice": "ນັ້ນບໍ່ແມ່ນໃບຮຽກເກັບເງິນ Lightning",
  "wallet.svc.not_an_invoice_body": "ວາງໃບຮຽກເກັບເງິນ bolt11 ທີ່ຂຶ້ນຕົ້ນດ້ວຍ lnbc",
  "wallet.svc.insufficient_for_invoice": "ຍອດເງິນບໍ່ພໍສຳລັບໃບຮຽກເກັບເງິນນີ້",
  "wallet.svc.coins_raced_invoice_body":
    "ບໍ່ມີຫຍັງຖືກຫັກ ແລະ ໃບຮຽກເກັບເງິນບໍ່ໄດ້ຖືກຈ່າຍ ລອງໃໝ່",
  "wallet.svc.same_mint": "ເລືອກຜູ້ອອກເງິນປາຍທາງອື່ນ",
  "wallet.svc.same_mint_body": "ຕົ້ນທາງ ແລະ ປາຍທາງແມ່ນຜູ້ອອກເງິນດຽວກັນ ຈຶ່ງບໍ່ມີຫຍັງໃຫ້ຍ້າຍ",
  "wallet.svc.quote_failed_retried": "ຂໍລາຄາບໍ່ສຳເລັດ, ລອງລວມຍອດເງິນໃໝ່ແລ້ວ",
  "wallet.svc.amount_unfit_retried": "ຈຳນວນບໍ່ພໍດີ, ລອງລວມຍອດເງິນໃໝ່ແລ້ວ",
  "wallet.svc.cannot_size": "ກຳນົດຈຳນວນຂອງການໂອນນີ້ບໍ່ໄດ້",
  "wallet.svc.insufficient_at_mint": "ຍອດເງິນທີ່ {mint} ບໍ່ພໍ",
  "wallet.svc.inexact_title":
    "ຫຼຽນຂອງທ່ານລວມເປັນ {amount} {unit} ພໍດີບໍ່ໄດ້ເມື່ອບໍ່ມີອິນເຕີເນັດ",
  "wallet.svc.inexact_detail":
    "ໂທເຄັນນ້ອຍທີ່ສຸດທີ່ທ່ານສົ່ງໄດ້ແມ່ນ {spend} {unit} ເມື່ອບໍ່ມີອິນເຕີເນັດກໍບໍ່ມີເງິນທອນ ດັ່ງນັ້ນ {extra} {unit} ທີ່ເກີນມາຈະເປັນຂອງຜູ້ຮັບ",
  "wallet.svc.spend_changed": "ຕອນນີ້ການສົ່ງນີ້ຈະໃຊ້ {spend} {unit} ຫຼາຍກວ່າທີ່ທ່ານຕົກລົງໄວ້",
  "wallet.svc.spend_changed_body":
    "ຫຼຽນຂອງທ່ານປ່ຽນໄປໃນຂະນະທີ່ທ່ານກຳລັງຕັດສິນໃຈ ບໍ່ມີຫຍັງຖືກສົ່ງ ລອງໃໝ່ເພື່ອເບິ່ງຈຳນວນໃໝ່",
  "wallet.svc.no_single_mint":
    "ບໍ່ມີຜູ້ອອກເງິນໃດແຫ່ງດຽວທີ່ຖື {amount} {unit} ecash ຈາກຜູ້ອອກເງິນຕ່າງກັນ ລວມເປັນໂທເຄັນດຽວບໍ່ໄດ້: ລວມຍອດເງິນໄວ້ທີ່ຜູ້ອອກເງິນດຽວກ່ອນ ຫຼື ສົ່ງເປັນຈຳນວນແຍກກັນ",
  "wallet.svc.have_tried_send": "ທ່ານມີ {total} {unit} ແລະ ພະຍາຍາມສົ່ງ {amount}",
  "wallet.svc.invoice_needs":
    "ໃບຮຽກເກັບເງິນນີ້ຕ້ອງໃຊ້ {total} {unit} ລວມເງິນສຳຮອງຄ່າເສັ້ນທາງ ແລະ ທ່ານມີ {balance}",
  "wallet.svc.nothing_to_move": "{mint} ບໍ່ມີ {unit} ໃຫ້ຍ້າຍ",
  "wallet.svc.consolidate_memo": "ລວມຍອດເງິນຈາກ {mint}",
  "wallet.svc.cannot_size_detail":
    "ຫຼັງຈາກຄ່າທຳນຽມເສັ້ນທາງ Lightning, {from} ຍ້າຍຈຳນວນທີ່ມີປະໂຫຍດໄປ {to} ບໍ່ໄດ້ ລອງຍ້າຍຈຳນວນທີ່ນ້ອຍກວ່າທີ່ລະບຸແທນ",
  "wallet.svc.mint_cannot": "{mint} ບໍ່ສາມາດ {action} ໄດ້",
  "wallet.svc.no_nut": "ຜູ້ອອກເງິນບໍ່ໄດ້ປະກາດຮອງຮັບ NUT-{nut}",
  "wallet.svc.unknown_mint": "ການຈ່າຍນັ້ນລະບຸຜູ້ອອກເງິນທີ່ທ່ານບໍ່ໄດ້ໃຊ້",
  "wallet.svc.unknown_mint_body":
    "ເພີ່ມຜູ້ອອກເງິນນັ້ນເອງກ່ອນ ຖ້າທ່ານໄວ້ໃຈມັນ; ບໍ່ມີຫຍັງຖືກແລກຈາກຜູ້ອອກເງິນທີ່ທ່ານບໍ່ໄດ້ເລືອກ",
  "wallet.svc.locked_undelivered":
    "ລັອກກັບກະແຈຂອງເຂົາເຈົ້າແລ້ວ ແຕ່ຍັງບໍ່ໄດ້ສົ່ງເຖິງ ແບ່ງປັນໂທເຄັນຈາກທຸລະກຳນີ້ເພື່ອໃຫ້ສຳເລັດ",
  "wallet.svc.swap_lost": "ຜູ້ອອກເງິນບໍ່ເຄີຍເຮັດການແລກນີ້ໃຫ້ສຳເລັດ ຈຶ່ງບໍ່ມີຫຍັງຖືກອອກໃຫ້",
  "wallet.svc.mint_lost":
    "ຜູ້ອອກເງິນອອກການເຕີມເງິນນີ້ແລ້ວ ແຕ່ສ້າງຫຼຽນຂອງມັນຄືນບໍ່ໄດ້ ການກູ້ຄືນຈາກວະລີກູ້ຄືນຂອງທ່ານຈະໄດ້ຫຼຽນເຫຼົ່ານັ້ນຄືນ",
  "wallet.svc.swap_unreadable": "ການແລກນີ້ຖືກບັນທຶກໃນຮູບແບບທີ່ເວີຊັນນີ້ເຮັດຊ້ຳບໍ່ໄດ້",
  "wallet.svc.lock_in_doubt": "ການຈ່າຍນີ້ອາດສຳເລັດ ຫຼື ອາດບໍ່ສຳເລັດ",
  "wallet.svc.lock_in_doubt_body":
    "ບໍ່ມີຫຍັງອື່ນຖືກສົ່ງ ຫຼຽນຖືກກັນໄວ້ຈົນກວ່າຜູ້ອອກເງິນຈະຢືນຢັນຜົນ ຖ້າມັນສຳເລັດ ໂທເຄັນທີ່ລັອກແລ້ວຈະປາກົດໃນ ກິດຈະກຳ ເພື່ອໃຫ້ທ່ານສົ່ງໃຫ້ ຖ້າບໍ່ ຫຼຽນຈະກັບຄືນມາ",
  "wallet.svc.send_spent_by_swap":
    "ຫຼຽນເຫຼົ່ານີ້ຖືກແລກຄືນເຂົ້າກະເປົາເງິນຂອງທ່ານກ່ອນໂທເຄັນນີ້ຈະຖືກເກັບເອົາ ຈຶ່ງເກັບເອົາມັນບໍ່ໄດ້ອີກ ມູນຄ່າຢູ່ໃນຍອດເງິນຂອງທ່ານ",
  "wallet.svc.payment_in_doubt_body":
    "ຫຼຽນຖືກກັນໄວ້ຈົນກວ່າຜູ້ອອກເງິນຈະຢືນຢັນຜົນ ເຊິ່ງຈະກວດອີກຄັ້ງໃນການໂຫຼດໃໝ່ເທື່ອຕໍ່ໄປ ຢ່າຈ່າຍໃບຮຽກເກັບເງິນນີ້ອີກຈົນກວ່າຈະເຖິງຕອນນັ້ນ",
  "wallet.svc.mint_removed": "ທ່ານເອົາຜູ້ອອກເງິນນີ້ອອກແລ້ວ ຈຶ່ງບໍ່ຕິດຕາມອັນນີ້ອີກ",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "ກວດສອບຜ່ານ QR ແລ້ວ",
  "contacts.qr.keys_unverified": "ໄດ້ຮັບກະແຈແລ້ວ, ຍັງບໍ່ໄດ້ກວດສອບ",
  "contacts.qr.not_verified": "ຍັງບໍ່ໄດ້ກວດສອບ",
  "contacts.qr.message": "ສົ່ງຂໍ້ຄວາມ",
  "contacts.qr.add": "ເພີ່ມຜູ້ຕິດຕໍ່",
  "contacts.qr.scan_title": "ສະແກນລະຫັດ QR",
  "contacts.qr.aim": "ສ່ອງກ້ອງໃສ່ລະຫັດ QR ຂອງເຂົາເຈົ້າ",
  "contacts.qr.add_desc": "ຕິດຕໍ່ຄົນທີ່ບໍ່ໄດ້ຢູ່ໃກ້ໃນເມຊ",
  "contacts.qr.peer_id_hint": "ID ເມຊມີ 16 ຕົວອັກສອນ ລະຫັດຜູ້ຕິດຕໍ່ຂຶ້ນຕົ້ນດ້ວຍ airhop:",
  "contacts.qr.or_scan": "ຫຼື ສະແກນ QR ຂອງເຂົາເຈົ້າ",
  "contacts.qr.trust_note":
    "ມີແຕ່ QR ທີ່ທ່ານສະແກນດ້ວຍກ້ອງເທົ່ານັ້ນທີ່ກວດສອບກະແຈຂອງເຂົາເຈົ້າ ລະຫັດທີ່ວາງມາມີກະແຈຂອງເຂົາເຈົ້າ ແຕ່ບໍ່ມີຫຼັກຖານວ່າມາຈາກເຂົາເຈົ້າ",
  "contacts.qr.peer_id": "ID ເມຊ ຫຼື ລະຫັດຜູ້ຕິດຕໍ່",
  "contacts.qr.peer_id_placeholder": "ວາງ ID ຫຼື ລະຫັດຜູ້ຕິດຕໍ່",
  "contacts.qr.scan_camera_a11y": "ສະແກນລະຫັດ QR ດ້ວຍກ້ອງ",
  "contacts.qr.scan_camera_desc": "ໃຊ້ກ້ອງຂອງທ່ານ",
  "contacts.qr.upload_a11y": "ອັບໂຫຼດຮູບ QR ຈາກຄັງຮູບພາບ",
  "contacts.qr.upload": "ອັບໂຫຼດຈາກຄັງຮູບພາບ",
  "contacts.qr.upload_desc": "ເລືອກຮູບ QR ທີ່ບັນທຶກໄວ້",
  "contacts.qr.scan_a11y": "ເພີ່ມຜູ້ຕິດຕໍ່ໂດຍສະແກນລະຫັດ QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "ວາງ ID ເມຊ 16 ຕົວອັກສອນ, ລິ້ງ airhop://peer/… ຫຼື ລະຫັດຜູ້ຕິດຕໍ່",
  "contacts.scan.camera_label": "ການເຂົ້າເຖິງກ້ອງ",
  "contacts.scan.camera_purpose": "ສະແກນລະຫັດ QR ຂອງຜູ້ຕິດຕໍ່",
  "contacts.scan.camera_needed":
    "ຕ້ອງອະນຸຍາດໃຫ້ເຂົ້າເຖິງກ້ອງເພື່ອສະແກນ ທ່ານຍັງເພີ່ມດ້ວຍ ID ເມຊໄດ້",
  "contacts.scan.camera_failed": "ເປີດກ້ອງບໍ່ໄດ້ ປິດແອັບກ້ອງອື່ນ ແລ້ວລອງໃໝ່",
  "contacts.scan.photo_label": "ການເຂົ້າເຖິງຮູບພາບ",
  "contacts.scan.photo_purpose": "ສະແກນລະຫັດ QR ທີ່ທ່ານບັນທຶກໄວ້",
  "contacts.scan.photo_needed":
    "ຕ້ອງອະນຸຍາດໃຫ້ເຂົ້າເຖິງຮູບພາບເພື່ອເລືອກຮູບ ທ່ານຍັງເພີ່ມດ້ວຍ ID ເມຊໄດ້",
  "contacts.scan.no_qr": "ບໍ່ພົບລະຫັດ QR ຂອງ Airhop ໃນຮູບນັ້ນ",
  "contacts.scan.unreadable": "ອ່ານລະຫັດ QR ຈາກຮູບນັ້ນບໍ່ໄດ້",
  "contacts.scan.bitchat_expired":
    "ລະຫັດ bitchat ນັ້ນໝົດອາຍຸແລ້ວ ຂໍໃຫ້ເຂົາເຈົ້າເປີດ QR ຂອງເຂົາເຈົ້າອີກຄັ້ງ",
  "contacts.scan.tampered": "ລະຫັດ QR ນີ້ບໍ່ຖືກຕ້ອງ: ກະແຈຂອງມັນກວດບໍ່ຜ່ານ ມັນອາດຖືກດັດແປງ",
  "contacts.scan.key_conflict":
    "ທ່ານມີກະແຈອື່ນຂອງເຂົາເຈົ້າຢູ່ແລ້ວ ຈຶ່ງບໍ່ມີຫຍັງປ່ຽນ ສະແກນລະຫັດຂອງເຂົາເຈົ້າຕໍ່ໜ້າ ເພື່ອແທນທີ່ມັນ",
  "contacts.scan.already_added": "ມີຢູ່ໃນລາຍຊື່ຜູ້ຕິດຕໍ່ແລ້ວ",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "ກຳລັງລໍຖ້າການເຂົ້າເຖິງກ້ອງ…",
  "contacts.verify.camera_off": "ກ້ອງປິດຢູ່",
  "contacts.verify.open_settings": "ເປີດການຕັ້ງຄ່າ",
  "contacts.verify.verified": "ກວດສອບແລ້ວ",
  "contacts.verify.different": "ຜູ້ຕິດຕໍ່ຄົນອື່ນ",
  "contacts.verify.scan_again": "ສະແກນອີກຄັ້ງ",
  "contacts.verify.failed": "ກວດສອບບໍ່ໄດ້",
  "contacts.verify.done": "ແລ້ວໆ",
  "contacts.verify.title": "ກວດສອບ {name}",
  "contacts.verify.aim": "ສ່ອງກ້ອງໃສ່ລະຫັດ QR ຂອງເຂົາເຈົ້າ",
  "contacts.verify.camera_off_body": "ເປີດການເຂົ້າເຖິງກ້ອງໃນການຕັ້ງຄ່າ ເພື່ອກວດສອບດ້ວຍ QR",
  "contacts.verify.match_body": "ກະແຈຂອງ {name} ກົງກັນ ທ່ານໄວ້ໃຈຜູ້ຕິດຕໍ່ນີ້ໄດ້",
  "contacts.verify.different_body":
    "QR ນີ້ເປັນຂອງຄົນອື່ນ ຂໍໃຫ້ {name} ສະແດງລະຫັດຂອງຕົນເອງ",
  "contacts.verify.tampered_body": "QR ນີ້ເບິ່ງຄືຖືກດັດແປງ: ກະແຈຂອງມັນກວດບໍ່ຜ່ານ",
  "contacts.verify.choose_title": "ທ່ານຕ້ອງການກວດແບບໃດ?",
  "contacts.verify.choose_body": "ທັງສອງວິທີຢືນຢັນວ່າກະແຈໃນໂທລະສັບນີ້ເປັນຂອງ {name} ແທ້",
  "contacts.verify.method_scan": "ສະແກນລະຫັດຂອງເຂົາເຈົ້າ",
  "contacts.verify.method_scan_sub": "ເຂົາເຈົ້າຢູ່ນຳທ່ານ",
  "contacts.verify.method_compare": "ທຽບລະຫັດ",
  "contacts.verify.method_compare_sub": "ອ່ານໃຫ້ກັນຟັງທາງໂທລະສັບ",
  "contacts.verify.no_keys":
    "ຍັງບໍ່ມີກະແຈຂອງຜູ້ຕິດຕໍ່ນີ້ ສົ່ງຂໍ້ຄວາມຫາເຂົາເຈົ້າ ຫຼື ສະແກນລະຫັດຂອງເຂົາເຈົ້າເມື່ອພົບກັນ",
  "contacts.verify.compare_title": "ອ່ານອັນນີ້ໃຫ້ກັນຟັງ",
  "contacts.verify.compare_body":
    "ອ່ານລະຫັດຂອງທ່ານໃຫ້ {name} ຟັງ ເພື່ອໃຫ້ເຂົາເຈົ້າກວດໃນໂທລະສັບຂອງເຂົາເຈົ້າ ຈາກນັ້ນກວດລະຫັດທີ່ເຂົາເຈົ້າອ່ານ ທຽບກັບລະຫັດຂອງເຂົາເຈົ້າທີ່ນີ້ ແຕ່ລະຄົນໝາຍອີກຝ່າຍວ່າກວດສອບແລ້ວໃນໂທລະສັບຂອງຕົນເອງ bitchat ບໍ່ສະແດງຄຳແບບນີ້ ດັ່ງນັ້ນໃຫ້ສະແກນລະຫັດຂອງເຂົາເຈົ້າແທນ",
  "contacts.verify.your_code": "ລະຫັດຂອງທ່ານ",
  "contacts.verify.their_code": "ລະຫັດຂອງເຂົາເຈົ້າ",
  "contacts.verify.codes_match": "ລະຫັດຂອງເຂົາເຈົ້າກົງກັນ",
  "contacts.verify.codes_differ": "ລະຫັດຂອງເຂົາເຈົ້າບໍ່ກົງກັນ",
  "contacts.verify.codes_differ_body":
    "ກະແຈໃນໂທລະສັບນີ້ອາດບໍ່ແມ່ນຂອງ {name} ສະແກນລະຫັດຂອງເຂົາເຈົ້າຕໍ່ໜ້າ ກ່ອນທີ່ທ່ານຈະໄວ້ໃຈແຊັດນີ້",
  "contacts.verify.compared_body":
    "ລະຫັດທີ່ {name} ອ່ານກົງກັນ ເຂົາເຈົ້າຈຶ່ງຖືກກວດສອບແລ້ວໃນໂທລະສັບນີ້ ເຂົາເຈົ້າຈະໝາຍທ່ານວ່າກວດສອບແລ້ວໃນໂທລະສັບຂອງເຂົາເຈົ້າ",

  // ---- Settings: shared chrome ----
  "settings.back": "ກັບຄືນ",
  "settings.opens_externally": "{label}, ເປີດນອກແອັບ",
  "settings.share_peer_id": "ແບ່ງປັນ ID ເມຊຂອງທ່ານ",
  "settings.share_id_short": "ແບ່ງປັນ ID",
  "settings.share_app": "ແບ່ງປັນແອັບ Airhop",
  "settings.share_app_short": "ແບ່ງປັນແອັບ",
  "settings.share_app_dialog": "ດາວໂຫຼດ Airhop",
  "settings.share_app_unsupported": "ແບ່ງປັນການຕິດຕັ້ງນີ້ບໍ່ໄດ້",
  "settings.share_app_unsupported_body":
    "Airhop ສະບັບນີ້ຖືກຕິດຕັ້ງເປັນຫຼາຍສ່ວນ ແລະ ບໍ່ສາມາດແບ່ງປັນເປັນໄຟລ໌ດຽວໄດ້ ໃຫ້ດາວໂຫຼດເວີຊັນໄຟລ໌ດຽວຈາກ GitHub Releases ແທນ",
  "settings.peer_id_sheet.title": "ID ເມຊຂອງທ່ານ",
  "settings.peer_id_sheet.copy": "ສຳເນົາ ID ເມຊ",
  "settings.peer_id_sheet.note":
    "ອັນນີ້ໃຊ້ໄດ້ສະເພາະເມື່ອທ່ານທັງສອງຢູ່ໃນໄລຍະບລູທູດ ຫາກຕ້ອງການໃຫ້ຄົນອື່ນສົ່ງຂໍ້ຄວາມຫາທ່ານຈາກທຸກບ່ອນ ໃຫ້ແບ່ງປັນລະຫັດ QR ຂອງທ່ານແທນ",

  // ---- Settings: search ----
  "settings.search.placeholder": "ຊອກຫາການຕັ້ງຄ່າ…",
  "settings.search.a11y": "ຊອກຫາການຕັ້ງຄ່າ",
  "settings.search.close": "ປິດການຊອກຫາ",
  "settings.search.clear": "ລ້າງການຊອກຫາ",
  "settings.search.hint": "ຊອກຫາການຕັ້ງຄ່າຕາມຊື່ ບໍ່ວ່າມັນຈະຢູ່ບ່ອນໃດ",
  "settings.search.no_results": "ບໍ່ມີການຕັ້ງຄ່າທີ່ກົງກັບ “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "ທົ່ວໄປ",
  "settings.section.general_desc": "ຄຸນສົມບັດເສີມ, ຍົກເລີກການສົ່ງ, ສື່, ຣີເຊັດ",
  "settings.section.privacy": "ຄວາມເປັນສ່ວນຕົວ ແລະ ຄວາມປອດໄພ",
  "settings.section.privacy_desc": "ລັອກແອັບ, ການແຈ້ງເຕືອນ, ຄົນທີ່ຖືກບລັອກ",
  "settings.section.network": "ເຄືອຂ່າຍ ແລະ ຣີເລ",
  "settings.section.network_desc":
    "ໃຊ້ອິນເຕີເນັດແທນ, ຣີເລ Nostr, ຄວາມເຂົ້າກັນໄດ້ກັບ bitchat",
  "settings.section.storage": "ບ່ອນຈັດເກັບ ແລະ ຂໍ້ມູນ",
  "settings.section.storage_desc": "ການໃຊ້ງານ ແລະ ແຄຊ",
  "settings.section.permissions": "ການອະນຸຍາດ",
  "settings.section.permissions_desc":
    "ບລູທູດ, ສະຖານທີ່, ການແຈ້ງເຕືອນ, ກ້ອງ, ໄມໂຄຣໂຟນ",
  "settings.section.diagnostics": "ຂໍ້ມູນທາງເທັກນິກ",
  "settings.section.diagnostics_desc": "ສະຖານະການເຊື່ອມຕໍ່ ແລະ ອຸປະກອນໃກ້ຄຽງ",
  "settings.section.appearance": "ຮູບລັກສະນະ",
  "settings.section.appearance_desc": "ຮູບແບບສີ ແລະ ພາສາ",
  "settings.section.help": "ຊ່ວຍເຫຼືອ ແລະ ຄຳຕິຊົມ",
  "settings.section.help_desc": "ຕິດຕໍ່ພວກເຮົາ, ລາຍງານບັກ ຫຼື ອ່ານຄຳຖາມທີ່ພົບເລື້ອຍ",
  "settings.section.support": "ສະໜັບສະໜູນ",
  "settings.section.support_desc": "ຊ່ວຍໃຫ້ການພັດທະນາດຳເນີນຕໍ່ໄປ",
  "settings.section.about": "ກ່ຽວກັບ",
  "settings.section.about_desc": "ເວີຊັນ, ບັນທຶກການປ່ຽນແປງ ແລະ ໂຄດຕົ້ນສະບັບ",

  // ---- Settings: group headings ----
  "settings.group.messages": "ຂໍ້ຄວາມ",
  "settings.group.media": "ສື່",
  "settings.group.reset": "ຣີເຊັດ",
  "settings.group.always_on": "ເປີດຕະຫຼອດ",
  "settings.group.lock": "ລັອກແອັບ",
  "settings.group.notifications": "ການແຈ້ງເຕືອນ",
  "settings.group.blocked": "ຖືກບລັອກ",
  "settings.group.internet": "ອິນເຕີເນັດ",
  "settings.group.local": "ທ້ອງຖິ່ນ",
  "settings.group.transports": "ວິທີການສົ່ງ",
  "settings.group.nearby": "ໃກ້ຄຽງ",
  "settings.group.sync": "ຊິງຄ໌",
  "settings.group.theme": "ຮູບແບບສີ",
  "settings.group.language": "ພາສາ",

  // ---- Settings: general ----
  "settings.general.undo": "ຍົກເລີກການສົ່ງ",
  "settings.general.undo_a11y": "ຍົກເລີກການສົ່ງ: {value}",
  "settings.general.quality_a11y": "ຕັ້ງຄຸນນະພາບການອັບໂຫຼດເປັນ {value}",
  "settings.general.undo_desc": "ກັກຂໍ້ຄວາມທີ່ສົ່ງໄວ້ຊົ່ວຄາວ ເພື່ອໃຫ້ທ່ານດຶງຄືນໄດ້ກ່ອນມັນຖືກສົ່ງອອກ",
  "settings.general.undo_off_desc": "ສົ່ງທັນທີ ບໍ່ມີການຍົກເລີກ",
  "settings.general.undo_2": "2 ວິນາທີ",
  "settings.general.undo_2_desc": "ໂອກາດສັ້ນໆ ເພື່ອດຶງຄືນ",
  "settings.general.undo_10": "10 ວິນາທີ",
  "settings.general.undo_10_desc": "ເວລາດົນທີ່ສຸດ",
  "settings.general.quality": "ຄຸນນະພາບການອັບໂຫຼດ",
  "settings.general.quality_desc":
    "ໃຊ້ກັບຮູບທີ່ສົ່ງຈາກກ້ອງ ຫຼື ຄັງຮູບພາບຂອງທ່ານ ທຸກຮູບຈະຖືກປັບໃຫ້ພໍດີກັບເມຊຢູ່ແລ້ວ",
  "settings.general.quality_low": "ຕ່ຳ",
  "settings.general.quality_low_desc": "ຮູບນ້ອຍທີ່ສຸດ ສົ່ງໄວທີ່ສຸດ",
  "settings.general.quality_medium": "ປານກາງ",
  "settings.general.quality_medium_desc": "ລາຍລະອຽດ ແລະ ຄວາມໄວທີ່ສົມດຸນ",
  "settings.general.quality_high": "ສູງ",
  "settings.general.quality_high_desc": "ເກັບລາຍລະອຽດໄວ້ຫຼາຍທີ່ສຸດ",
  "settings.general.show_media": "ສະແດງສື່ອັດຕະໂນມັດ",
  "settings.general.show_media_desc":
    "ຮູບພາບ ແລະ ວິດີໂອຈະສະແດງໃນແຊັດ ຫຼື ຕ້ອງແຕະກ່ອນຈຶ່ງສະແດງ",
  "settings.general.spam_filter": "ຕົວກັ່ນຕອງສະແປມ",
  "settings.general.spam_filter_desc":
    "ເຊື່ອງຂໍ້ຄວາມສາທາລະນະຈາກຄົນທີ່ໂພສໄວເກີນໄປ, ເວົ້າຊ້ຳໆ ຫຼື ສົ່ງລິ້ງຈຳນວນຫຼາຍ ຂໍ້ຄວາມສ່ວນຕົວຈະບໍ່ຖືກກັ່ນຕອງເລີຍ",
  "settings.general.reset": "ຣີເຊັດການຕັ້ງຄ່າ",
  "settings.general.media_retention": "ເກັບສື່ໄວ້",
  "settings.general.media_retention_desc":
    "ຮູບພາບ, ວິດີໂອ, ຂໍ້ຄວາມສຽງ ແລະ ໄຟລ໌ ຈະຖືກລຶບຫຼັງຈາກເວລາທີ່ເລືອກ",
  "settings.general.media_retention_sheet":
    "ເລືອກໄລຍະເວລາທີ່ສື່ຈະຢູ່ໃນອຸປະກອນນີ້ ສື່ທີ່ລຶບແລ້ວບໍ່ສາມາດກູ້ຄືນໄດ້",
  "settings.general.retention_7_desc": "ເຫຼືອໄວ້ໜ້ອຍທີ່ສຸດ ເໝາະທີ່ສຸດຖ້າໂທລະສັບເອງຄືຄວາມສ່ຽງ",
  "settings.general.retention_14_desc": "ທາງກາງສຳລັບການຢູ່ນອກສັນຍານໜຶ່ງ ຫຼື ສອງອາທິດ",
  "settings.general.retention_30_desc":
    "ຮັກສາແຊັດໃຫ້ອ່ານໄດ້ດົນທີ່ສຸດ ແລະ ເກັບໄວ້ໃນເຄື່ອງຫຼາຍທີ່ສຸດ",
  "settings.general.message_retention": "ຂໍ້ຄວາມທີ່ຫາຍໄປ",
  "settings.general.message_retention_default": "ຕົວຈັບເວລາເລີ່ມຕົ້ນສຳລັບແຊັດໃໝ່",
  "settings.general.message_retention_default_desc":
    "ສຳລັບຂໍ້ຄວາມໂດຍກົງໃໝ່ ແລະ ສຳລັບຫ້ອງ, ຊ່ອງ ແລະ ກຸ່ມໃນໂທລະສັບນີ້",
  "settings.general.message_retention_default_sheet":
    "ຂໍ້ຄວາມໂດຍກົງໃໝ່ຈະເລີ່ມດ້ວຍຕົວຈັບເວລານີ້ ແລະ ທັງສອງຝ່າຍສາມາດປ່ຽນໄດ້ໃນແຊັດ ຫ້ອງ, ຊ່ອງ ແລະ ກຸ່ມຈະໃຊ້ຕາມນີ້ສະເພາະໃນໂທລະສັບນີ້ ນັບຈາກເວລາທີ່ແຕ່ລະຂໍ້ຄວາມມາຮອດ ບໍ່ສາມາດປ້ອງກັນການຖ່າຍພາບໜ້າຈໍໄດ້ ແລະ ເງິນທີ່ສົ່ງຫາທ່ານໃນຂໍ້ຄວາມໂດຍກົງຈະຢູ່ຈົນກວ່າທ່ານຈະເກັບເອົາ",
  "settings.general.message_retention_off_desc":
    "ຂໍ້ຄວາມຈະຢູ່ຈົນກວ່າທ່ານຈະລ້າງແຊັດ ຫຼື ອອກຈາກແຊັດ",
  "settings.general.message_retention_1_desc":
    "ເຫຼືອໄວ້ໜ້ອຍທີ່ສຸດ ຖ້າໂທລະສັບເອງຄືຄວາມສ່ຽງ",
  "settings.general.message_retention_7_desc":
    "ມີເວລາໜຶ່ງອາທິດເພື່ອອ່ານໃຫ້ທັນ ແລ້ວຈະຫາຍໄປ",
  "settings.general.message_retention_30_desc": "ຮັກສາແຊັດໃຫ້ອ່ານໄດ້ດົນທີ່ສຸດ",
  "settings.general.message_retention_confirm_title": "ລຶບຂໍ້ຄວາມເກົ່າບໍ?",
  "settings.general.message_retention_confirm_1":
    "ຂໍ້ຄວາມທີ່ເກົ່າກວ່າ 1 ມື້ ໃນຫ້ອງ, ຊ່ອງ, ກຸ່ມ ແລະ ແຊັດທີ່ເລີ່ມຈາກຊ່ອງພື້ນທີ່ ຈະຖືກລຶບອອກຈາກໂທລະສັບນີ້ດຽວນີ້ ພ້ອມກັບສື່ຂອງມັນ ຂໍ້ຄວາມໂດຍກົງອື່ນໆຍັງໃຊ້ຕົວຈັບເວລາຂອງຕົນເອງ ຍົກເລີກຄືນບໍ່ໄດ້",
  "settings.general.message_retention_confirm_7":
    "ຂໍ້ຄວາມທີ່ເກົ່າກວ່າ 7 ມື້ ໃນຫ້ອງ, ຊ່ອງ, ກຸ່ມ ແລະ ແຊັດທີ່ເລີ່ມຈາກຊ່ອງພື້ນທີ່ ຈະຖືກລຶບອອກຈາກໂທລະສັບນີ້ດຽວນີ້ ພ້ອມກັບສື່ຂອງມັນ ຂໍ້ຄວາມໂດຍກົງອື່ນໆຍັງໃຊ້ຕົວຈັບເວລາຂອງຕົນເອງ ຍົກເລີກຄືນບໍ່ໄດ້",
  "settings.general.message_retention_confirm_30":
    "ຂໍ້ຄວາມທີ່ເກົ່າກວ່າ 30 ມື້ ໃນຫ້ອງ, ຊ່ອງ, ກຸ່ມ ແລະ ແຊັດທີ່ເລີ່ມຈາກຊ່ອງພື້ນທີ່ ຈະຖືກລຶບອອກຈາກໂທລະສັບນີ້ດຽວນີ້ ພ້ອມກັບສື່ຂອງມັນ ຂໍ້ຄວາມໂດຍກົງອື່ນໆຍັງໃຊ້ຕົວຈັບເວລາຂອງຕົນເອງ ຍົກເລີກຄືນບໍ່ໄດ້",
  "settings.general.reset_desc":
    "ປ່ຽນການຕັ້ງຄ່າກັບເປັນຄ່າເລີ່ມຕົ້ນ ໂດຍບໍ່ແຕະຕ້ອງຕົວຕົນ, ຂໍ້ຄວາມ, ຜູ້ຕິດຕໍ່ ແລະ ກະເປົາເງິນຂອງທ່ານ",
  "settings.general.reset_title": "ຣີເຊັດການຕັ້ງຄ່າບໍ?",
  "settings.general.reset_body":
    "ການຕັ້ງຄ່າຈະກັບເປັນຄ່າເລີ່ມຕົ້ນ ລວມທັງຮູບລັກສະນະ, ພາສາ, ການແຈ້ງເຕືອນ, ຍົກເລີກການສົ່ງ ແລະ ການເຊື່ອມຕໍ່ (ປະຕູອິນເຕີເນັດ, ຂົວເມຊ, ຣີເລ) ລັອກແອັບ, ໄລຍະເວລາເກັບຂໍ້ຄວາມ ແລະ ສື່, ສະວິດອິນເຕີເນັດ, Tor ແລະ ຂົວ Tor ຂອງມັນ ແລະ ສະຖານະຂອງທ່ານ ຈະຍັງຄືເກົ່າ ຕົວຕົນ, ຂໍ້ຄວາມ, ຜູ້ຕິດຕໍ່ ແລະ ກະເປົາເງິນຂອງທ່ານຈະບໍ່ຖືກແຕະຕ້ອງ",
  "settings.general.reset_confirm": "ຣີເຊັດ",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ຄວາມລັບລ່ວງໜ້າ",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet ເປີດຢູ່ສະເໝີສຳລັບຂໍ້ຄວາມໂດຍກົງ",
  "settings.security.signed_packets": "ແພັກເກັດທີ່ລົງລາຍເຊັນ",
  "settings.security.signed_packets_desc": "ທຸກແພັກເກັດລົງລາຍເຊັນດ້ວຍ Ed25519",
  "settings.security.hide_previews": "ເຊື່ອງຕົວຢ່າງການແຈ້ງເຕືອນ",
  "settings.security.hide_previews_desc":
    "ບໍ່ໃຫ້ຜູ້ສົ່ງ ແລະ ຂໍ້ຄວາມສະແດງໃນໜ້າຈໍລັອກ ເຊິ່ງສະແດງໂດຍບໍ່ຕ້ອງປົດລັອກ",
  "settings.security.ring_alerts": "ການແຈ້ງເຕືອນສຽງກະດິ່ງ",
  "settings.security.ring_alerts_desc":
    "ສະວິດຫຼັກສຳລັບກົດກະດິ່ງ ເມື່ອປິດ ຈະປະຕິເສດທຸກສຽງກະດິ່ງພ້ອມກັນ ບໍ່ວ່າທ່ານຈະອະນຸຍາດໃຫ້ຜູ້ຕິດຕໍ່ແຕ່ລະຄົນໄວ້ແນວໃດ",
  "settings.security.background_notice": "ການແຈ້ງເຕືອນໃນພື້ນຫຼັງ",
  "settings.security.background_notice_desc":
    "ເຮັດໃຫ້ມັນງຽບ ຫຼື ເຊື່ອງມັນ ການແຈ້ງເຕືອນຂໍ້ຄວາມຍັງເປີດຢູ່",
  "settings.security.no_blocked": "ບໍ່ມີຄົນທີ່ຖືກບລັອກ",
  "settings.security.no_blocked_desc":
    "ຄົນທີ່ຖືກບລັອກບໍ່ສາມາດສົ່ງຂໍ້ຄວາມຫາທ່ານ ຫຼື ປາກົດໃນແຖບເມຊໄດ້",
  "settings.security.unblock_title": "ປົດບລັອກຄົນນີ້",
  "settings.security.unblock": "ປົດບລັອກ",
  "settings.security.unblock_peer": "ປົດບລັອກ {name}",
  "settings.security.unblock_body":
    "{name} ຈະສາມາດສົ່ງຂໍ້ຄວາມຫາທ່ານໄດ້ອີກ ແລະ ຈະປາກົດໃນແຖບເມຊອີກເມື່ອຢູ່ໃກ້",
  "settings.security.app_lock": "ລັອກ Airhop",
  "settings.security.app_lock_desc":
    "ໃຊ້ການລັອກໜ້າຈໍຂອງໂທລະສັບ (Face ID, ລາຍນິ້ວມື ຫຼື ລະຫັດຜ່ານ) ເພື່ອເປີດ Airhop ຖ້າການລັອກໜ້າຈໍຖືກເອົາອອກ ຄຸນສົມບັດນີ້ຈະປິດເອງ ແທນທີ່ຈະລັອກທ່ານໄວ້ຂ້າງນອກ",
  "settings.security.app_lock_auth_prompt": "ຢືນຢັນວ່າແມ່ນທ່ານ ເພື່ອເປີດລັອກແອັບ",
  "settings.security.app_lock_after": "ລັອກອັດຕະໂນມັດ",
  "settings.security.app_lock_after_desc": "Airhop ຢູ່ໃນພື້ນຫຼັງໄດ້ດົນປານໃດ ກ່ອນຈະຖາມອີກ",
  "settings.security.lock_immediately": "ທັນທີ",
  "settings.security.lock_after_1m": "ຫຼັງຈາກ 1 ນາທີ",
  "settings.security.lock_after_5m": "ຫຼັງຈາກ 5 ນາທີ",
  "settings.security.lock_after_30m": "ຫຼັງຈາກ 30 ນາທີ",
  "settings.security.app_lock_no_screen_lock": "ຕັ້ງການລັອກໜ້າຈໍກ່ອນ",
  "settings.security.app_lock_no_screen_lock_body":
    "ລັອກແອັບເປີດ Airhop ດ້ວຍການລັອກໜ້າຈໍຂອງໂທລະສັບເອງ ແລະ ໂທລະສັບນີ້ບໍ່ມີ ເພີ່ມລະຫັດຜ່ານ, PIN ຫຼື ຮູບແບບປົດລັອກໃນການຕັ້ງຄ່າໂທລະສັບ ແລ້ວເປີດອັນນີ້",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ໃຊ້ອິນເຕີເນັດແທນ",
  "settings.network.internet_desc": "ສືບຕໍ່ຜ່ານຣີເລ Nostr ເມື່ອຄົນໃນເມຊຢູ່ນອກໄລຍະ",
  "settings.network.internet_off_title": "ປິດອິນເຕີເນັດບໍ?",
  "settings.network.internet_off_body":
    "Airhop ຈະເຮັດວຽກຜ່ານບລູທູດເທົ່ານັ້ນ ມັນຈະຢຸດຕິດຕໍ່ກັບຣີເລ Nostr ທັງໝົດ ແລະ Tor, ປະຕູອິນເຕີເນັດ ແລະ ຂົວເມຊຈະຢຸດຊົ່ວຄາວຈົນກວ່າອິນເຕີເນັດຈະເປີດຄືນ ແຊັດບລູທູດໃກ້ຄຽງຍັງເຮັດວຽກຕໍ່",
  "settings.network.turn_off": "ປິດ",
  "settings.network.discovery": "ຄົ້ນຫາຣີເລຕາມພື້ນທີ່",
  "settings.network.discovery_desc":
    "ເລືອກຣີເລທີ່ໃກ້ທີ່ສຸດສຳລັບຕາລາງພື້ນທີ່ໂດຍອັດຕະໂນມັດ ຈາກຣີເລທີ່ກະຈາຍຢູ່ກວ່າ 300 ແຫ່ງ",
  "settings.network.discovery_needs_relay": "ເພີ່ມຣີເລທີ່ກຳນົດເອງກ່ອນ",
  "settings.network.discovery_needs_relay_body":
    "ການຄົ້ນຫາອັດຕະໂນມັດຄືສິ່ງທີ່ພາ Airhop ໄປຫາຣີເລທີ່ໃກ້ທີ່ສຸດ ການປິດມັນມີເຫດຜົນກໍຕໍ່ເມື່ອທ່ານປັກໝຸດຣີເລຂອງທ່ານເອງໄວ້ດ້ານລຸ່ມແລ້ວ ສະນັ້ນໃຫ້ເພີ່ມຢ່າງໜ້ອຍໜຶ່ງແຫ່ງກ່ອນ",
  "settings.network.custom_only_title": "ໃຊ້ສະເພາະຣີເລທີ່ກຳນົດເອງບໍ?",
  "settings.network.custom_only_body":
    "ຊ່ອງພື້ນທີ່ ແລະ ຂົວເມຊຈະຢຸດເລືອກຣີເລທີ່ໃກ້ທີ່ສຸດອັດຕະໂນມັດ ແລະ ໃຊ້ສະເພາະຣີເລທີ່ທ່ານເພີ່ມ ອັນນີ້ອາດເຮັດໃຫ້ການເຂົ້າເຖິງຫຼຸດລົງ ແລະ ທ່ານອາດບໍ່ພົບຜູ້ໃຊ້ bitchat ອີກ ເຊິ່ງເຂົາເຈົ້າເຕົ້າໂຮມກັນຢູ່ຣີເລທີ່ໃກ້ທີ່ສຸດ",
  "settings.network.custom": "ຣີເລທີ່ກຳນົດເອງ",
  "settings.network.custom_desc": "ເພີ່ມຣີເລຂອງທ່ານເອງສຳລັບຊ່ອງພື້ນທີ່ ແລະ ຂົວເມຊ",
  "settings.network.dm_relays": "ຣີເລຂໍ້ຄວາມ",
  "settings.network.dm_relays_desc":
    "ຂໍ້ຄວາມໂດຍກົງ ແລະ ຊ່ອງສ່ວນຕົວໃຊ້ຣີເລເຫຼົ່ານີ້ສະເໝີ ຣີເລທີ່ກຳນົດເອງບໍ່ປ່ຽນແປງພວກມັນ",
  "settings.network.discovery_back_on": "ການຄົ້ນຫາຣີເລຕາມພື້ນທີ່ເປີດຄືນແລ້ວ",
  "settings.network.discovery_back_on_body":
    "ນັ້ນແມ່ນຣີເລທີ່ກຳນົດເອງອັນສຸດທ້າຍຂອງທ່ານ ຊ່ອງພື້ນທີ່ຕ້ອງມີບ່ອນເຜີຍແຜ່ ສະນັ້ນ Airhop ຈຶ່ງເລືອກຣີເລທີ່ໃກ້ທີ່ສຸດອັດຕະໂນມັດອີກຄັ້ງ",
  "settings.network.add_relay": "ເພີ່ມຣີເລ",
  "settings.network.remove_relay": "ເອົາ {url} ອອກ",
  "settings.network.add_short": "ເພີ່ມ",
  "settings.network.relay_duplicate": "ຣີເລນັ້ນຢູ່ໃນລາຍການຂອງທ່ານແລ້ວ",
  "settings.network.relay_invalid":
    "ປ້ອນໂຮສຣີເລທີ່ຖືກຕ້ອງ ເຊັ່ນ relay.example.com ຕ້ອງໃສ່ພອດກໍຕໍ່ເມື່ອຣີເລບໍ່ໄດ້ໃຊ້ພອດເລີ່ມຕົ້ນ ບໍ່ອະນຸຍາດທີ່ຢູ່ IP ແລະ ຊື່ໃນເຄືອຂ່າຍທ້ອງຖິ່ນ",
  "settings.network.lan": "ເຄືອຂ່າຍທ້ອງຖິ່ນ",
  "settings.network.lan_desc":
    "ເຂົ້າເຖິງຄົນທີ່ໃຊ້ Wi-Fi ດຽວກັນ ລວມທັງລະຫວ່າງ iPhone ແລະ Android ອຸປະກອນອື່ນໃນເຄືອຂ່າຍສາມາດເຫັນວ່າທ່ານກຳລັງໃຊ້ Airhop",
  "settings.network.lan_searching": "ບໍ່ມີອຸປະກອນ Airhop ໃນເຄືອຂ່າຍນີ້",
  "settings.network.lan_active": "ເຊື່ອມຕໍ່ຢູ່ໃນເຄືອຂ່າຍນີ້ແລ້ວ",
  "settings.network.lan_unavailable": "ບໍ່ໄດ້ຢູ່ໃນເຄືອຂ່າຍ Wi-Fi",
  "settings.network.lan_permission": "ການເຂົ້າເຖິງເຄືອຂ່າຍທ້ອງຖິ່ນປິດຢູ່ສຳລັບ Airhop",
  "settings.network.lan_unsupported": "ບໍ່ມີໃນອຸປະກອນນີ້",
  "settings.network.lan_foreground": "ຢຸດຊົ່ວຄາວເມື່ອ Airhop ຢູ່ໃນພື້ນຫຼັງ ບລູທູດຍັງເຮັດວຽກຕໍ່",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ໂອນຮູບພາບ ແລະ ໄຟລ໌ໄວຂຶ້ນລະຫວ່າງໂທລະສັບສອງເຄື່ອງທີ່ໃຊ້ລະບົບດຽວກັນ ບລູທູດສົ່ງທຸກຢ່າງຢູ່ແລ້ວ",
  "settings.network.wifi_unstable":
    "ຢຸດຊົ່ວຄາວແລ້ວ ມັນລົບກວນ Wi-Fi ໃນໂທລະສັບນີ້ຊ້ຳໆ ປິດແລ້ວເປີດຄືນເພື່ອລອງໃໝ່",
  "settings.network.wifi_pair": "ການຈັບຄູ່",
  "settings.network.wifi_paired": "ອຸປະກອນທີ່ຈັບຄູ່ແລ້ວ",
  "settings.network.wifi_pair_find": "ຊອກຫາອຸປະກອນ",
  "settings.network.wifi_pair_find_desc":
    "ຊອກຫາ iPhone ໃກ້ຄຽງທີ່ກຳລັງສະແດງຕົວ ໂທລະສັບທັງສອງເຄື່ອງຕ້ອງໃຊ້ iOS 26 ຂຶ້ນໄປ",
  "settings.network.wifi_pair_show": "ສະແດງ iPhone ເຄື່ອງນີ້",
  "settings.network.wifi_pair_show_desc":
    "ໃຫ້ iPhone ໃກ້ຄຽງຊອກຫາເຄື່ອງນີ້ໄດ້ ຄົນໜຶ່ງຊອກຫາ ອີກຄົນສະແດງ ໃນເວລາດຽວກັນ",
  "settings.network.wifi_pair_find_action": "ເລືອກ iPhone ໃກ້ຄຽງ",
  "settings.network.wifi_pair_show_action": "ໃຫ້ iPhone ເຄື່ອງນີ້ຖືກຄົ້ນພົບໄດ້",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ບໍ່ພ້ອມໃຊ້ງານໃນຕອນນີ້",
  "settings.network.wifi_pair_forget": "ເອົາການຈັບຄູ່ອອກໃນແອັບການຕັ້ງຄ່າ",
  "settings.network.bitchat": "ຄວາມເຂົ້າກັນໄດ້ກັບ bitchat",
  "settings.network.bitchat_desc":
    "ເມຊ BLE ດຽວກັນກັບ bitchat ເຮັດວຽກຮ່ວມກັນໄດ້ຢ່າງສົມບູນ ອັນນີ້ເປີດຢູ່ສະເໝີ ແລະ ປິດບໍ່ໄດ້",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "ເຮັດວຽກໃນພື້ນຫຼັງ",
  "settings.conn.background_desc": "ໃຫ້ເມຊເຮັດວຽກຕໍ່ເມື່ອປິດ Airhop",
  "settings.conn.background_on_title": "ໃຫ້ເມຊເຮັດວຽກຕໍ່ບໍ?",
  "settings.conn.background_on_body":
    "Airhop ຈະສົ່ງຜ່ານ ແລະ ຮັບຂໍ້ຄວາມຕໍ່ເມື່ອຖືກປິດ ເພື່ອໃຫ້ຂໍ້ຄວາມມາຮອດໃນຂະນະທີ່ທ່ານບໍ່ຢູ່ Android ຈະສະແດງການແຈ້ງເຕືອນຕໍ່ເນື່ອງໃນຂະນະນັ້ນ",
  "settings.conn.background_off_title": "ຢຸດເມຊເມື່ອປິດ Airhop ບໍ?",
  "settings.conn.background_off_body":
    "ຂໍ້ຄວາມຈະມາຮອດສະເພາະເມື່ອ Airhop ເປີດຢູ່ ແລະ ໂທລະສັບນີ້ຈະຢຸດສົ່ງຜ່ານໃຫ້ຄົນໃກ້ຄຽງ ການແຈ້ງເຕືອນຕໍ່ເນື່ອງຈະຫາຍໄປ",
  "settings.conn.autostart": "ເລີ່ມອັດຕະໂນມັດ",
  "settings.conn.autostart_desc": "ເລີ່ມເມຊຄືນຫຼັງຈາກໂທລະສັບຣີສະຕາດ",
  "settings.conn.autostart_on_title": "ເລີ່ມ Airhop ຫຼັງການຣີສະຕາດບໍ?",
  "settings.conn.autostart_on_body":
    "Airhop ຈະເລີ່ມເອງ ແລະ ເຂົ້າຮ່ວມເມຊຄືນໃນຄັ້ງຕໍ່ໄປທີ່ໂທລະສັບຣີສະຕາດ ໂດຍບໍ່ມີການແຈ້ງເຕືອນຈົນກວ່າມັນຈະເລີ່ມ ຜູ້ຜະລິດໂທລະສັບບາງຍີ່ຫໍ້ຈະກັນບໍ່ໃຫ້ເຮັດອັນນີ້ ເວັ້ນເສຍແຕ່ທ່ານຈະອະນຸຍາດໃນການຕັ້ງຄ່າແບັດເຕີຣີຂອງເຂົາເຈົ້ານຳ",
  "settings.conn.autostart_off_title": "ເຊົາເລີ່ມຫຼັງການຣີສະຕາດບໍ?",
  "settings.conn.autostart_off_body":
    "Airhop ຈະປິດຢູ່ຫຼັງຈາກໂທລະສັບຣີສະຕາດ ຈົນກວ່າທ່ານຈະເປີດມັນເອງ",
  "settings.conn.live_voice": "ສຽງສົດ",
  "settings.conn.live_voice_desc": "ລົມກັບຄົນໃກ້ຄຽງຄືກັບວິທະຍຸສື່ສານ",
  "settings.conn.live_voice_on_title": "ເປີດສຽງສົດບໍ?",
  "settings.conn.live_voice_on_body":
    "ການກົດໄມຄ້າງໄວ້ຈະສົ່ງສຽງຂອງທ່ານໄປຫາທຸກຄົນໃນໄລຍະບລູທູດໃນຂະນະທີ່ທ່ານເວົ້າ ແລະ ສຽງຂອງເຂົາເຈົ້າຈະຫຼິ້ນໃນໂທລະສັບຂອງທ່ານ ເມື່ອທ່ານປ່ອຍ ສຽງດຽວກັນຈະຖືກສົ່ງເປັນຂໍ້ຄວາມສຽງນຳ",
  "settings.conn.live_voice_off_title": "ປິດສຽງສົດບໍ?",
  "settings.conn.live_voice_off_body":
    "ທ່ານຈະບໍ່ສາມາດລົມສົດໄດ້ອີກ ແລະ ສຽງສົດຈາກຄົນອື່ນຈະບໍ່ຫຼິ້ນ ມັນຍັງມາຮອດເປັນຂໍ້ຄວາມສຽງ",
  "settings.conn.live_video": "ວິດີໂອສົດ",
  "settings.conn.live_video_desc":
    "ຖ່າຍທອດກ້ອງຂອງທ່ານໄປຫາຄົນໃກ້ຄຽງ ແລະ ເບິ່ງຂອງເຂົາເຈົ້າ",
  "settings.conn.live_video_on_title": "ເປີດວິດີໂອສົດບໍ?",
  "settings.conn.live_video_on_body":
    "ທ່ານສາມາດຖ່າຍທອດສົດຈາກກ້ອງໄປຫາຄົນໃນໄລຍະບລູທູດ ແລະ ການຖ່າຍທອດຂອງເຂົາເຈົ້າຈະສະແດງໃນແຊັດຂອງທ່ານ ແລະ ຖືກບັນທຶກໄວ້ໃນໂທລະສັບນີ້",
  "settings.conn.live_video_off_title": "ປິດວິດີໂອສົດບໍ?",
  "settings.conn.live_video_off_body":
    "ທ່ານຈະບໍ່ສາມາດຖ່າຍທອດສົດໄດ້ອີກ ແລະ ການຖ່າຍທອດຈາກຄົນອື່ນຈະບໍ່ຖືກສະແດງ ຫຼື ບັນທຶກ ການຖ່າຍທອດສັ້ນໆຍັງມາຮອດເປັນວິດີໂອທຳມະດາ",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "ເສັ້ນທາງຜ່ານ Tor",
  "settings.conn.tor_desc": "ສົ່ງການຮັບສົ່ງຂໍ້ມູນ Nostr ຜ່ານ Tor ເພື່ອຄວາມເປັນສ່ວນຕົວຫຼາຍຂຶ້ນ",
  "settings.conn.tor_on_title": "ສົ່ງການຮັບສົ່ງຂໍ້ມູນ Nostr ຜ່ານ Tor ບໍ?",
  "settings.conn.tor_on_body":
    "ຣີເລ Nostr ຈະບໍ່ເຫັນທີ່ຢູ່ IP ຂອງທ່ານອີກ ການເຊື່ອມຕໍ່ໃຊ້ເວລາດົນຂຶ້ນ ແລະ ຂໍ້ຄວາມມາຮອດຊ້າລົງ ບລູທູດບໍ່ໄດ້ຮັບຜົນກະທົບ",
  "settings.conn.tor_off_title": "ປິດເສັ້ນທາງຜ່ານ Tor ບໍ?",
  "settings.conn.tor_off_body":
    "ການຮັບສົ່ງຂໍ້ມູນ Nostr ຈະກັບໄປໃຊ້ການເຊື່ອມຕໍ່ປົກກະຕິຂອງທ່ານ ສະນັ້ນຣີເລຈະເຫັນທີ່ຢູ່ IP ຂອງທ່ານອີກ ບລູທູດບໍ່ໄດ້ຮັບຜົນກະທົບບໍ່ວ່າທາງໃດ",
  "settings.conn.tor_unavailable": "ບໍ່ມີເສັ້ນທາງຜ່ານ Tor ໃນເວີຊັນນີ້",
  "settings.conn.tor_timeout":
    "Tor ຍັງບໍ່ໄດ້ເຊື່ອມຕໍ່ ມັນຍັງເປີດຢູ່ ແລະ ພະຍາຍາມຕໍ່ໄປ ແຖບເມຊຈະບອກເມື່ອມັນກຳລັງສົ່ງຂໍ້ມູນຜ່ານ Tor ຫຼື ຖ້າເຄືອຂ່າຍນີ້ກຳລັງບລັອກມັນ",
  "settings.conn.tor_failed": "ບໍ່ສາມາດເລີ່ມ Tor ໄດ້ ລອງໃໝ່ໃນອີກຈັກໜ່ອຍ",
  "settings.conn.tor_bad_bridges":
    "Tor ບໍ່ສາມາດໃຊ້ແຖວຂົວ Tor ເຫຼົ່ານີ້ໄດ້ ກວດເບິ່ງພວກມັນ ຫຼື ເລືອກການເຊື່ອມຕໍ່ອື່ນ",
  "settings.conn.tor_port_busy":
    "ມີແອັບອື່ນກຳລັງໃຊ້ພອດທີ່ Tor ຕ້ອງການ ເຊິ່ງມັກແມ່ນແອັບອື່ນທີ່ກຳລັງໃຊ້ Tor ປິດມັນ ແລ້ວລອງໃໝ່",
  "settings.tor.status": "ສະຖານະ Tor",
  "settings.tor.connection": "ການເຊື່ອມຕໍ່",
  "settings.tor.mode_off": "ໂດຍກົງ",
  "settings.tor.mode_off_desc":
    "ເຊື່ອມຕໍ່ກັບ Tor ໂດຍກົງ ໄວທີ່ສຸດ ແຕ່ທຸກຄົນທີ່ເຝົ້າເບິ່ງເຄືອຂ່າຍນີ້ສາມາດເຫັນວ່າທ່ານໃຊ້ Tor",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "ເຊື່ອງວ່າທ່ານໃຊ້ Tor ແລະ ຍັງໃຊ້ໄດ້ໃນບ່ອນທີ່ຂົວ Tor ຖືກບລັອກ ເຊື່ອມຕໍ່ຊ້າທີ່ສຸດ",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "ເຊື່ອງວ່າທ່ານໃຊ້ Tor ໄວກວ່າ Snowflake ແຕ່ຂົວ Tor ເຫຼົ່ານີ້ເປັນສາທາລະນະ ແລະ ບາງເຄືອຂ່າຍບລັອກພວກມັນ",
  "settings.tor.mode_custom": "ຂົວ Tor ຂອງທ່ານເອງ",
  "settings.tor.mode_custom_desc":
    "ໃຊ້ແຖວຂົວ Tor ແບບ obfs4 ຫຼື WebTunnel ຈາກ bridges.torproject.org ລອງອັນນີ້ເມື່ອແບບອື່ນໃຊ້ບໍ່ໄດ້",
  "settings.tor.custom_placeholder": "ວາງແຖວຂົວ Tor ແຖວລະໜຶ່ງອັນ",
  "settings.tor.custom_apply_hint": "ແຕະນອກກ່ອງເພື່ອເຊື່ອມຕໍ່",
  "settings.tor.custom_empty": "ເພີ່ມແຖວຂົວ Tor ຢ່າງໜ້ອຍໜຶ່ງແຖວກ່ອນ",
  "settings.tor.recovered":
    "Tor ເລີ່ມບໍ່ສຳເລັດໃນຄັ້ງກ່ອນ ສະນັ້ນການຮັບສົ່ງຂໍ້ມູນອິນເຕີເນັດຈຶ່ງຢຸດຊົ່ວຄາວ ລອງໃໝ່ ຫຼື ປິດ Tor ເພື່ອອອນລາຍໂດຍບໍ່ໃຊ້ມັນ",
  "settings.tor.retry": "ລອງໃໝ່",
  "settings.conn.mint_clearnet": "ອະນຸຍາດການຮັບສົ່ງຂໍ້ມູນກັບຜູ້ອອກເງິນໂດຍບໍ່ຜ່ານ Tor",
  "settings.conn.mint_clearnet_desc":
    "Tor ໃນ iOS ຄຸ້ມຄອງສະເພາະ Nostr ປິດໄວ້ເພື່ອບລັອກຄຳຮ້ອງຂໍໄປຫາຜູ້ອອກເງິນ ecash ຜ່ານເມຊຍັງໃຊ້ໄດ້ບໍ່ວ່າທາງໃດ",
  "settings.conn.gateway": "ປະຕູອິນເຕີເນັດ",
  "settings.conn.gateway_desc":
    "ແບ່ງການເຊື່ອມຕໍ່ຂອງທ່ານໃຫ້ໂທລະສັບໃກ້ຄຽງທີ່ບໍ່ມີອິນເຕີເນັດ ເພື່ອໃຫ້ມັນຍັງເຂົ້າເຖິງຊ່ອງພື້ນທີ່ໄດ້",
  "settings.conn.gateway_on_title": "ເປີດປະຕູອິນເຕີເນັດບໍ?",
  "settings.conn.gateway_on_body":
    "ໂທລະສັບໃກ້ຄຽງທີ່ບໍ່ມີການເຊື່ອມຕໍ່ຂອງຕົນເອງຈະສົ່ງ ແລະ ຮັບຂໍ້ຄວາມຊ່ອງພື້ນທີ່ຜ່ານໂທລະສັບຂອງທ່ານ ມັນໃຊ້ຂໍ້ມູນມືຖື ແລະ ແບັດເຕີຣີຂອງທ່ານ ຂໍ້ຄວາມເຫຼົ່ານັ້ນເປັນໂພສສາທາລະນະທີ່ຜູ້ຂຽນລົງລາຍເຊັນໄວ້ ສະນັ້ນທ່ານອ່ານໄດ້ ແຕ່ປ່ຽນແປງສິ່ງທີ່ຜ່ານໄປບໍ່ໄດ້",
  "settings.conn.gateway_off_title": "ປິດປະຕູອິນເຕີເນັດບໍ?",
  "settings.conn.gateway_off_body":
    "ໂທລະສັບໃກ້ຄຽງທີ່ບໍ່ມີອິນເຕີເນັດຈະບໍ່ສາມາດເຂົ້າເຖິງຊ່ອງພື້ນທີ່ຜ່ານໂທລະສັບຂອງທ່ານອີກ ຂໍ້ຄວາມຂອງທ່ານເອງບໍ່ໄດ້ຮັບຜົນກະທົບ",
  "settings.conn.bridge": "ຂົວເມຊ",
  "settings.conn.bridge_desc":
    "ເຊື່ອມແຊັດ #bluetooth ສາທາລະນະຂອງພື້ນທີ່ນີ້ກັບກຸ່ມຄົນບລູທູດອື່ນທີ່ຢູ່ນອກໄລຍະຜ່ານອິນເຕີເນັດ",
  "settings.conn.bridge_on_title": "ເປີດຂົວເມຊບໍ?",
  "settings.conn.bridge_on_body":
    "ຂໍ້ຄວາມ #bluetooth ສາທາລະນະຂອງທ່ານຈະຖືກເຜີຍແຜ່ໄປຍັງຂອບເຂດບ້ານຂອງທ່ານຜ່ານອິນເຕີເນັດ ເພື່ອໃຫ້ຄົນທີ່ຢູ່ນອກໄລຍະບລູທູດອ່ານໄດ້ ໂທລະສັບຂອງທ່ານຍັງນຳສົ່ງຂໍ້ຄວາມຜ່ານຂົວຂອງໂທລະສັບໃກ້ຄຽງດ້ວຍຂໍ້ມູນຂອງທ່ານ ຂໍ້ຄວາມສ່ວນຕົວຈະບໍ່ຖືກສົ່ງຜ່ານຂົວເລີຍ ແລະ “ສະເພາະຄົນໃກ້” ຈະຮັກສາຂໍ້ຄວາມໃດໜຶ່ງໄວ້ໃນພື້ນທີ່",
  "settings.conn.bridge_off_title": "ປິດຂົວເມຊບໍ?",
  "settings.conn.bridge_off_body":
    "ຂໍ້ຄວາມ #bluetooth ສາທາລະນະຂອງທ່ານຈະຢູ່ໃນໄລຍະບລູທູດຄືເກົ່າ ແລະ ໂທລະສັບຂອງທ່ານຈະຢຸດນຳສົ່ງຂໍ້ຄວາມຜ່ານຂົວໃຫ້ຄົນອື່ນ",
  "settings.conn.bridge_needs_location": "ຂົວເມຊຕ້ອງໃຊ້ສະຖານທີ່",
  "settings.conn.bridge_needs_location_desc":
    "ມັນຊອກຫາຂອບເຂດບ້ານຂອງທ່ານຈາກຕຳແໜ່ງສະຖານທີ່ ອະນຸຍາດສະຖານທີ່ເພື່ອເລີ່ມໃຊ້ຂົວເມຊ",
  "settings.conn.grant_location": "ໃຫ້ການອະນຸຍາດສະຖານທີ່",
  "settings.conn.grant_short": "ອະນຸຍາດ",
  "settings.conn.internet_off": "ອິນເຕີເນັດປິດຢູ່",
  "settings.conn.internet_off_desc":
    "Tor, ຂົວເມຊ ແລະ ປະຕູອິນເຕີເນັດ ລ້ວນແຕ່ໃຊ້ອິນເຕີເນັດ ເປີດ “ໃຊ້ອິນເຕີເນັດແທນ” ໃນໝວດເຄືອຂ່າຍເພື່ອໃຊ້ພວກມັນ",
  "settings.conn.turn_on": "ເປີດ",
  "settings.conn.turn_off": "ປິດ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "ການຮັບສົ່ງຂໍ້ມູນເມຊ",
  "settings.storage.storage_usage": "ການໃຊ້ບ່ອນຈັດເກັບຂໍ້ມູນ",
  "settings.storage.storage_usage_desc": "ຂໍ້ຄວາມ, ecash ແລະ ໄຟລ໌ແນບທີ່ແຄຊໄວ້",
  "settings.storage.session_usage": "ເຊດຊັນນີ້ · ສົ່ງ {sent}, ຮັບ {received}",
  "settings.storage.cache": "ແຄຊ",
  "settings.storage.cache_desc": "ໄຟລ໌ແນບ {size}",
  "settings.storage.clear_cache": "ລ້າງແຄຊໄຟລ໌ແນບ",
  "settings.storage.clear": "ລ້າງ",
  "settings.storage.clear_title": "ລ້າງສື່ທີ່ແຄຊໄວ້ບໍ?",
  "settings.storage.clear_body":
    "ຮູບພາບ, ວິດີໂອ, ຂໍ້ຄວາມສຽງ ແລະ ໄຟລ໌ ຈະຖືກເອົາອອກຈາກອຸປະກອນນີ້ ທັງທີ່ສົ່ງ ແລະ ທີ່ຮັບ ບໍ່ສາມາດດາວໂຫຼດພວກມັນຄືນໄດ້: ຟອງຂໍ້ຄວາມຈະບອກໄວ້ ແລະ ທ່ານສາມາດຂໍໃຫ້ຜູ້ສົ່ງສົ່ງມາໃໝ່ໄດ້ ຂໍ້ຄວາມ ແລະ ກະເປົາເງິນບໍ່ຖືກແຕະຕ້ອງ",
  "settings.storage.cleared": "ລ້າງແຄຊແລ້ວ",
  "settings.storage.freed": "ປ່ອຍພື້ນທີ່ {size} ແລ້ວ",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ບລູທູດ",
  "settings.permissions.bluetooth_desc":
    "ຊອກຫາອຸປະກອນໃກ້ຄຽງ ແລະ ສົ່ງຜ່ານຂໍ້ຄວາມລະຫວ່າງພວກມັນ ຖ້າບໍ່ມີ ເມຊຈະເຮັດວຽກບໍ່ໄດ້",
  "settings.permissions.location": "ສະຖານທີ່",
  "settings.permissions.location_desc":
    "ເປີດຊ່ອງພື້ນທີ່ໃກ້ຄຽງ ຖ້າບໍ່ມີ ຊ່ອງເຫຼົ່ານັ້ນຈະປິດຢູ່ ແລະ ເມຊບລູທູດຍັງເຮັດວຽກຕາມປົກກະຕິ",
  "settings.permissions.notifications": "ການແຈ້ງເຕືອນ",
  "settings.permissions.notifications_desc":
    "ຮັບການແຈ້ງເຕືອນຂໍ້ຄວາມໃໝ່ເມື່ອ Airhop ບໍ່ໄດ້ຢູ່ໃນໜ້າຈໍ ຖ້າບໍ່ມີ ທ່ານຈະເຫັນພວກມັນສະເພາະເມື່ອເປີດ Airhop",
  "settings.permissions.camera": "ກ້ອງ",
  "settings.permissions.camera_desc":
    "ສະແກນລະຫັດ QR ແລະ ຖ່າຍຮູບ ຫຼື ວິດີໂອເພື່ອສົ່ງ ຖ້າບໍ່ມີ ທ່ານຍັງແບ່ງປັນສື່ຈາກຄັງຮູບພາບໄດ້",
  "settings.permissions.photos": "ຮູບພາບ",
  "settings.permissions.photos_desc":
    "ສົ່ງຮູບຈາກຄັງຮູບພາບຂອງທ່ານ ແລະ ບັນທຶກສື່ທີ່ໄດ້ຮັບ ຖ້າບໍ່ມີ ທ່ານຍັງຖ່າຍ ແລະ ສົ່ງຮູບໃໝ່ດ້ວຍກ້ອງໄດ້",
  "settings.permissions.microphone": "ໄມໂຄຣໂຟນ",
  "settings.permissions.microphone_desc":
    "ບັນທຶກ ແລະ ສົ່ງຂໍ້ຄວາມສຽງ ຫຼື ໃຊ້ສຽງສົດ ຖ້າບໍ່ມີ ຂໍ້ຄວາມສຽງ ແລະ ສຽງສົດຈະໃຊ້ບໍ່ໄດ້",
  "settings.permissions.allow": "ໃຫ້ການອະນຸຍາດນີ້",
  "settings.permissions.open_settings": "ເປີດການຕັ້ງຄ່າລະບົບເພື່ອປ່ຽນການອະນຸຍາດນີ້",
  "settings.permissions.system": "ລະບົບ",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ການເຊື່ອມຕໍ່ບລູທູດ",
  "settings.diag.ble_links_desc": "ອຸປະກອນທີ່ໂທລະສັບນີ້ເຊື່ອມຕໍ່ໂດຍກົງ",
  "settings.diag.lan": "ເຄືອຂ່າຍທ້ອງຖິ່ນ",
  "settings.diag.lan_desc": "ໂທລະສັບໃນເຄືອຂ່າຍ Wi-Fi ດຽວກັນ",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ໂທລະສັບຫາໂທລະສັບ ໂດຍບໍ່ມີເຣົາເຕີ",
  "settings.diag.wifi_active": "ກຳລັງເຮັດວຽກ",
  "settings.diag.wifi_unsupported": "ອຸປະກອນນີ້ບໍ່ຮອງຮັບ",
  "settings.diag.wifi_permission": "ຖືກບລັອກໂດຍການອະນຸຍາດ",
  "settings.diag.wifi_unavailable": "ບໍ່ພ້ອມໃຊ້ງານໃນຕອນນີ້",
  "settings.diag.wifi_unpaired": "ບໍ່ມີອຸປະກອນທີ່ຈັບຄູ່",
  "settings.diag.wifi_unknown": "ລໍຖ້າວິທະຍຸ",
  "settings.diag.relays": "ຣີເລ Nostr",
  "settings.diag.relays_desc": "ໃຊ້ສຳລັບຊ່ອງພື້ນທີ່ ແລະ ການເຂົ້າເຖິງຜ່ານອິນເຕີເນັດ",
  "settings.diag.connected": "ເຊື່ອມຕໍ່ແລ້ວ",
  "settings.diag.disconnected": "ບໍ່ໄດ້ເຊື່ອມຕໍ່",
  "settings.diag.peer_direct": "ເຊື່ອມຕໍ່ໂດຍກົງ",
  "settings.diag.peer_relayed": "ໄດ້ຍິນຜ່ານອຸປະກອນອື່ນ",
  "settings.diag.peer_relay_direct": "ເຄື່ອງສົ່ງຜ່ານ · ເຊື່ອມຕໍ່ໂດຍກົງ",
  "settings.diag.peer_relay_relayed": "ເຄື່ອງສົ່ງຜ່ານ · ໄດ້ຍິນຜ່ານອຸປະກອນອື່ນ",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "ບໍ່ມີຄ່າສັນຍານ",
  "settings.diag.no_peers": "ບໍ່ມີໃຜຢູ່ໃນໄລຍະ",
  "settings.diag.gcs_size": "ຂະໜາດຕົວກັ່ນຕອງ",
  "settings.diag.gcs_size_desc": "ຕົວກັ່ນຕອງຊິງຄ໌ທີ່ໃຫຍ່ທີ່ສຸດທີ່ສົ່ງອອກອາກາດ",
  "settings.diag.fpr": "ອັດຕາຜົນບວກລວງ",
  "settings.diag.fpr_desc": "ຕົວກັ່ນຕອງອ້າງວ່າມີແພັກເກັດທີ່ໂທລະສັບນີ້ບໍ່ມີ ເລື້ອຍປານໃດ",
  "settings.diag.footnote":
    "ບໍ່ມີສິ່ງໃດຢູ່ນີ້ທີ່ປ່ຽນແປງໄດ້ ຄ່າເຫຼົ່ານີ້ຖືກກຳນົດໄວ້ຕາຍຕົວ ເພື່ອໃຫ້ Airhop ເຂົ້າກັນໄດ້ກັບ bitchat",
  "settings.diag.share": "ແບ່ງປັນຂໍ້ມູນທາງເທັກນິກ",
  "settings.diag.share_desc":
    "ລາຍລະອຽດການສົ່ງ ແລະ ການຕັ້ງຄ່າສຳລັບລາຍງານບັກ ບໍ່ລວມຂໍ້ຄວາມ, ຊື່ ແລະ ກະແຈ",
  "settings.diag.share_fallback": "ເປີດການແບ່ງປັນບໍ່ໄດ້ ສຳເນົາລາຍງານໄວ້ແທນແລ້ວ",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ຕັ້ງຮູບລັກສະນະເປັນ {value}",
  "settings.theme.light": "ສະຫວ່າງ",
  "settings.theme.light_desc": "ໃຊ້ຊຸດສີສະຫວ່າງສະເໝີ",
  "settings.theme.dark": "ມືດ",
  "settings.theme.dark_desc": "ໃຊ້ຊຸດສີມືດສະເໝີ",
  "settings.language.en": "ອັງກິດ",
  "settings.language.am": "ອຳຮາຣິກ",
  "settings.language.ar": "ອາຣັບ",
  "settings.language.as": "ອັສຊາມີສ",
  "settings.language.bn": "ເບັງກາລີ",
  "settings.language.my": "ມຽນມາ",
  "settings.language.zh_hans": "ຈີນ (ແບບຮຽບງ່າຍ)",
  "settings.language.zh_hant": "ຈີນ (ແບບດັ້ງເດີມ)",
  "settings.language.nl": "ດັຊ",
  "settings.language.fil": "ຟີລິປີໂນ",
  "settings.language.fr": "ຝຣັ່ງ",
  "settings.language.ka": "ຈໍຈຽນ",
  "settings.language.de": "ເຢຍລະມັນ",
  "settings.language.el": "ກຣີກ",
  "settings.language.gu": "ກູຈາຣາຕິ",
  "settings.language.ht": "ໄຮຕຽນ",
  "settings.language.ha": "ເຮົາຊາ",
  "settings.language.hi": "ຮິນດິ",
  "settings.language.id": "ອິນໂດເນຊຽນ",
  "settings.language.it": "ອິຕາລຽນ",
  "settings.language.ja": "ຍີ່ປຸ່ນ",
  "settings.language.kn": "ຄັນນາດາ",
  "settings.language.km": "ຂະເໝນ",
  "settings.language.ko": "ເກົາຫຼີ",
  "settings.language.ku": "ເຄີດິສ (ກູມັນຈີ)",
  "settings.language.ckb": "ເຄີດິສ (ໂຊຣານິ)",
  "settings.language.lo": "ລາວ",
  "settings.language.mg": "ມາລາກາສຊີ",
  "settings.language.ms": "ມາເລ",
  "settings.language.ml": "ມາເລອາລຳ",
  "settings.language.mr": "ມາຣາທີ",
  "settings.language.ne": "ເນປາລີ",
  "settings.language.or": "ໂອເດຍ",
  "settings.language.om": "ໂອໂຣໂມ",
  "settings.language.ps": "ປາສໂຕ",
  "settings.language.fa": "ເປີຊຽນ",
  "settings.language.pl": "ໂປລິຊ",
  "settings.language.pt_br": "ປອກຕຸຍກິສ (ບຣາຊິວ)",
  "settings.language.pt_pt": "ປອກຕຸຍກິສ (ປອກຕຸຍການ)",
  "settings.language.pa": "ປັນຈາບີ",
  "settings.language.ru": "ລັດເຊຍ",
  "settings.language.si": "ສິນຫາລາ",
  "settings.language.so": "ໂຊມາລີ",
  "settings.language.es": "ສະແປນນິຊ",
  "settings.language.sw": "ຊວາຮີລິ",
  "settings.language.sv": "ສະວີດິຊ",
  "settings.language.ta": "ທາມິລ",
  "settings.language.te": "ເຕລູກູ",
  "settings.language.th": "ໄທ",
  "settings.language.ti": "ຕິກຣິນຢາ",
  "settings.language.tr": "ເທີຄິຊ",
  "settings.language.uk": "ຢູເຄຣນຽນ",
  "settings.language.ur": "ອູຣດູ",
  "settings.language.vi": "ຫວຽດນາມ",
  "settings.language.pseudo": "ພາສາທົດສອບ",
  "settings.language.soon": "ມີໄວໆນີ້",
  "settings.language.soon_a11y": "{value}, ມີໄວໆນີ້",
  "settings.language.set_a11y": "ຕັ້ງພາສາເປັນ {value}",
  "settings.language.pending": "ເມື່ອເປີດຄັ້ງຕໍ່ໄປ",
  "settings.language.pending_a11y": "{value}, ມີຜົນເມື່ອທ່ານເປີດ Airhop ຄັ້ງຕໍ່ໄປ",
  "settings.language.phone": "ພາສາຂອງໂທລະສັບ",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ເປີດຄືນດຽວນີ້",
  "settings.language.rtl_title": "ເປີດ Airhop ຄືນເພື່ອໃຫ້ສຳເລັດ",
  "settings.language.rtl_body":
    "ການປ່ຽນເປັນ {value} ຈະປ່ຽນທິດທາງການອ່ານ ແລະ Airhop ປ່ຽນທິດທາງໄດ້ສະເພາະຕອນເລີ່ມເທົ່ານັ້ນ ປິດແລ້ວເປີດຄືນເພື່ອປ່ຽນໃຫ້ສຳເລັດ ບໍ່ມີຫຍັງສູນຫາຍ ແລະ ເມຊຂອງທ່ານຍັງເຊື່ອມຕໍ່ຢູ່ຈົນກວ່າທ່ານຈະເຮັດ",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ອອນລາຍ",
  "settings.status.online_desc": "ຄົ້ນພົບໄດ້, ກະຈາຍສັນຍານ ແລະ ສະແກນ",
  "settings.status.away": "ບໍ່ຢູ່",
  "settings.status.away_desc": "ເມຊຢຸດຊົ່ວຄາວ, ບໍ່ສະແກນ ຫຼື ກະຈາຍສັນຍານ",
  "settings.status.invisible": "ເຊື່ອງຕົວ",
  "settings.status.invisible_desc":
    "ບໍ່ກະຈາຍສັນຍານຜ່ານບລູທູດ ແຕ່ໂທລະສັບທີ່ເຊື່ອມຕໍ່ກັບທ່ານຜ່ານບລູທູດ ຫຼື Wi-Fi ຍັງເຫັນທ່ານ",
  "settings.status.title": "ສະຖານະ",
  "settings.status.set_a11y": "ຕັ້ງສະຖານະເປັນ {value}",
  "settings.status.edit": "ແກ້ໄຂສະຖານະ",
  "settings.status.desc": "ເລືອກວ່າທ່ານຈະປາກົດໃນເມຊຫຼາຍປານໃດ",
  "settings.transfer.identity": "ຕົວຕົນ ແລະ ກະແຈ",
  "settings.transfer.identity_desc": "ID ເມຊ, ຊື່ຜູ້ໃຊ້ ແລະ ຜູ້ຕິດຕໍ່ຂອງທ່ານ",
  "settings.transfer.chats": "ແຊັດ ແລະ ປະຫວັດ",
  "settings.transfer.chats_desc": "ການສົນທະນາ, ກຸ່ມ ແລະ ຊ່ອງທີ່ທ່ານເຂົ້າຮ່ວມ",
  "settings.transfer.chats_without": "ຫ້ອງ ແລະ ກຸ່ມຂອງທ່ານ ໂດຍບໍ່ມີຂໍ້ຄວາມ",
  "settings.transfer.wallet": "ຍອດເງິນໃນກະເປົາ",
  "settings.transfer.wallet_desc": "ecash ແລະ ປະຫວັດທຸລະກຳ",
  "settings.transfer.title": "ຍ້າຍໄປໂທລະສັບໃໝ່",
  "settings.transfer.desc": "ຍ້າຍຕົວຕົນ, ແຊັດ ແລະ ກະເປົາເງິນຂອງທ່ານໄປອຸປະກອນອື່ນ",
  "settings.transfer.intro":
    "ໃນໂທລະສັບໃໝ່ ເປີດ Airhop ແລ້ວເລືອກ “ຍ້າຍມາຈາກໂທລະສັບອື່ນ” ໂທລະສັບທັງສອງຕ້ອງໃຊ້ Wi-Fi ດຽວກັນ ຫຼື ຮັອດສະປອດ ບໍ່ຕ້ອງໃຊ້ອິນເຕີເນັດ",
  "settings.transfer.erase_note":
    "ເມື່ອໂທລະສັບໃໝ່ໄດ້ຮັບທຸກຢ່າງແລ້ວ ໂທລະສັບນີ້ຈະຖືກລ້າງ ຮູບພາບ ແລະ ໄຟລ໌ຈະບໍ່ຖືກຍ້າຍ",
  "settings.transfer.auth_prompt": "ຢືນຢັນວ່າແມ່ນທ່ານ ເພື່ອຍ້າຍຕົວຕົນຂອງທ່ານ",
  "settings.transfer.scan_title": "ສະແກນລະຫັດໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.aim": "ຫັນກ້ອງໄປທີ່ລະຫັດໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.wrong_code": "ນັ້ນແມ່ນລະຫັດຜູ້ຕິດຕໍ່ ສະແກນລະຫັດໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.camera_off_body":
    "ອະນຸຍາດການເຂົ້າເຖິງກ້ອງໃນການຕັ້ງຄ່າ ເພື່ອສະແກນລະຫັດໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.confirm_title": "ຍ້າຍໄປໂທລະສັບນີ້ບໍ?",
  "settings.transfer.verify_body":
    "ໂທລະສັບໃໝ່ຂອງທ່ານຄວນສະແດງຄຳດຽວກັນນີ້ ທຸກຢ່າງຢູ່ນີ້ຈະຍ້າຍໄປຫາມັນ ແລ້ວໂທລະສັບນີ້ຈະຖືກລ້າງ",
  "settings.transfer.confirm_cta": "ຍ້າຍ",
  "settings.transfer.waiting_confirm": "ຢືນຢັນໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.connecting": "ກຳລັງເຊື່ອມຕໍ່ກັບໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.connecting_hint":
    "ຖ້າໂທລະສັບນີ້ຂໍຊອກຫາອຸປະກອນໃນເຄືອຂ່າຍທ້ອງຖິ່ນຂອງທ່ານ ໃຫ້ອະນຸຍາດ",
  "settings.transfer.sending": "ກຳລັງຍ້າຍ {percent}%",
  "settings.transfer.keep_open": "ເປີດໂທລະສັບທັງສອງໄວ້ຈົນກວ່າຈະສຳເລັດ",
  "settings.transfer.finishing": "ກຳລັງດຳເນີນການໃຫ້ສຳເລັດໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.erasing": "ກຳລັງລ້າງໂທລະສັບນີ້",
  "settings.transfer.done_title": "ຍ້າຍແລ້ວ",
  "settings.transfer.done_body": "ຕົວຕົນຂອງທ່ານຢູ່ໃນໂທລະສັບໃໝ່ແລ້ວ ແລະ ໂທລະສັບນີ້ຖືກລ້າງແລ້ວ",
  "settings.transfer.failed_title": "ການຍ້າຍບໍ່ສຳເລັດ",
  "settings.transfer.failed_unreachable":
    "ເຂົ້າເຖິງໂທລະສັບໃໝ່ຂອງທ່ານບໍ່ໄດ້ ໃຫ້ໂທລະສັບທັງສອງໃຊ້ Wi-Fi ດຽວກັນ ຫຼື ເປີດຮັອດສະປອດໃນເຄື່ອງໜຶ່ງ ແລ້ວເຊື່ອມຕໍ່ຈາກອີກເຄື່ອງ",
  "settings.transfer.failed_permission":
    "Airhop ຕ້ອງການການເຂົ້າເຖິງເຄືອຂ່າຍທ້ອງຖິ່ນເພື່ອເຂົ້າເຖິງໂທລະສັບໃໝ່ຂອງທ່ານ ອະນຸຍາດໃນການຕັ້ງຄ່າ ແລ້ວລອງໃໝ່",
  "settings.transfer.failed_wrong_phone": "ໂທລະສັບທີ່ຕອບກັບບໍ່ແມ່ນເຄື່ອງທີ່ທ່ານສະແກນລະຫັດ",
  "settings.transfer.failed_incompatible":
    "ໂທລະສັບໃໝ່ຂອງທ່ານໃຊ້ Airhop ເວີຊັນເກົ່າ ອັບເດດມັນ ແລ້ວລອງໃໝ່",
  "settings.transfer.failed_canceled": "ການຍ້າຍຖືກຍົກເລີກໃນໂທລະສັບໃໝ່ຂອງທ່ານ",
  "settings.transfer.failed_storage": "ໂທລະສັບໃໝ່ຂອງທ່ານບັນທຶກທຸກຢ່າງບໍ່ໄດ້",
  "settings.transfer.failed_interrupted": "ການເຊື່ອມຕໍ່ຂາດກ່ອນທີ່ຈະສົ່ງທຸກຢ່າງ",
  "settings.transfer.unchanged": "ບໍ່ມີຫຍັງຖືກຍ້າຍ ແລະ ໂທລະສັບນີ້ໃຊ້ງານໄດ້ຄືເກົ່າ",
  "settings.transfer.unconfirmed_title": "ການຍ້າຍສຳເລັດແລ້ວບໍ?",
  "settings.transfer.unconfirmed_body":
    "ໂທລະສັບນີ້ຂາດການຕິດຕໍ່ກັບເຄື່ອງໃໝ່ກ່ອນທີ່ມັນຈະຢືນຢັນ ຖ້າໂທລະສັບໃໝ່ສະແດງຊື່ຂອງທ່ານ ໃຫ້ລ້າງໂທລະສັບນີ້ ຖ້າບໍ່ ໃຫ້ໃຊ້ເຄື່ອງນີ້ຕໍ່ ແລະ ລອງໃໝ່",
  "settings.transfer.erase_cta": "ລ້າງໂທລະສັບນີ້",
  "settings.transfer.keep_cta": "ໃຊ້ໂທລະສັບນີ້ຕໍ່",
  "settings.qr.permission_label": "ການເຂົ້າເຖິງຮູບພາບ",
  "settings.qr.permission_purpose": "ບັນທຶກລະຫັດ QR ຂອງທ່ານ",
  "settings.qr.saved": "ບັນທຶກແລ້ວ",
  "settings.qr.saved_body": "ບັນທຶກລະຫັດ QR ໃສ່ຄັງຮູບພາບຂອງທ່ານແລ້ວ",
  "settings.qr.save_failed": "ບັນທຶກບໍ່ໄດ້",
  "settings.qr.save_failed_body": "ບໍ່ສາມາດບັນທຶກລະຫັດ QR ໄດ້ ລອງໃໝ່",
  "settings.qr.share_message": "ເພີ່ມຂ້ອຍໃນ Airhop",
  "settings.qr.share_body":
    "ເພີ່ມຂ້ອຍໃນ Airhop — ການສົ່ງຂໍ້ຄວາມເມຊແບບສ່ວນຕົວ ທີ່ອອກແບບມາໃຫ້ໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ",
  "settings.qr.show_short": "ສະແດງ QR",
  "settings.qr.title": "ລະຫັດ QR ຂອງທ່ານ",
  "settings.qr.note":
    "ອັນນີ້ມີກະແຈສາທາລະນະຂອງທ່ານ ເຊິ່ງເຮັດໃຫ້ຄົນອື່ນສົ່ງຂໍ້ຄວາມຫາທ່ານໄດ້ຈາກທຸກບ່ອນ ແບ່ງປັນໃຫ້ສະເພາະຄົນທີ່ທ່ານໄວ້ໃຈ ມັນຈະບໍ່ປ່ຽນ ເວັ້ນເສຍແຕ່ທ່ານລ້າງຕົວຕົນຂອງທ່ານ",
  "settings.qr.code_label": "ລະຫັດຜູ້ຕິດຕໍ່",
  "settings.qr.copy_code": "ສຳເນົາລະຫັດຜູ້ຕິດຕໍ່",
  "settings.qr.share": "ແບ່ງປັນລະຫັດ QR",
  "settings.qr.share_short": "ແບ່ງປັນ QR",
  "settings.qr.download": "ດາວໂຫຼດລະຫັດ QR",
  "settings.qr.download_short": "ດາວໂຫຼດ QR",
  "settings.qr.show": "ສະແດງລະຫັດ QR",
  "settings.wipe.trigger": "ເລີ່ມລ້າງສຸກເສີນ",
  "settings.wipe.trigger_desc": "ແຕະສາມເທື່ອເພື່ອລ້າງທັນທີໂດຍບໍ່ຕ້ອງຢືນຢັນ",
  "settings.wipe.title": "ລ້າງສຸກເສີນ",
  "settings.wipe.now": "ລ້າງດຽວນີ້",
  "settings.wipe.desc": "ທຳລາຍກະແຈ, ຂໍ້ຄວາມ ແລະ ecash ທັງໝົດທັນທີ",
  "settings.wipe.body":
    "ອັນນີ້ຈະທຳລາຍກະແຈ, ຂໍ້ຄວາມ ແລະ ecash ທັງໝົດຂອງທ່ານທັນທີ ຍົກເລີກຄືນບໍ່ໄດ້ ຮູບພາບທີ່ທ່ານບັນທຶກໄວ້ໃນຄັງຮູບພາບຍັງຢູ່ທີ່ນັ້ນ",
  "settings.wipe.in_progress": "ກຳລັງລ້າງ",
  "settings.wipe.in_progress_body":
    "ກຳລັງທຳລາຍກະແຈ, ຂໍ້ຄວາມ ແລະ ໄຟລ໌ຂອງທ່ານ ອັນນີ້ໃຊ້ເວລາສອງສາມວິນາທີ ແລະ ຈະສຳເລັດເອງ ເຖິງແມ່ນແອັບຈະຖືກປິດ",
  "settings.wipe.keys_failed": "ບໍ່ສາມາດທຳລາຍກະແຈໄດ້",
  "settings.wipe.keys_failed_body":
    "ຂໍ້ຄວາມ, ຜູ້ຕິດຕໍ່ ແລະ ກະເປົາເງິນຂອງທ່ານຫາຍໄປແລ້ວ ແຕ່ອຸປະກອນປະຕິເສດບໍ່ປ່ອຍກະແຈຂອງທ່ານ ປົດລັອກອຸປະກອນ ແລ້ວເປີດ Airhop ຄືນເພື່ອລ້າງໃຫ້ສຳເລັດ",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "ຕິດຕໍ່ພວກເຮົາ",
  "settings.help.contact_a11y": "ສົ່ງອີເມວຫາ {address}",
  "settings.help.bug": "ລາຍງານບັກ",
  "settings.help.bug_desc": "ເປີດລາຍງານບັນຫາໃນ GitHub",
  "settings.help.bug_a11y": "ລາຍງານບັກໃນ GitHub",
  "settings.help.faq": "ຄຳຖາມທີ່ພົບເລື້ອຍ",
  "settings.help.faq_desc": "ຄຳຕອບສຳລັບຄຳຖາມທົ່ວໄປ",
  "settings.help.faq_a11y": "ເປີດຄຳຖາມທີ່ພົບເລື້ອຍ",
  "settings.help.terms_desc": "Airhop ສາມາດໃຊ້ໄດ້ແນວໃດ",
  "settings.help.terms_a11y": "ເປີດເງື່ອນໄຂການໃຫ້ບໍລິການ",
  "settings.help.privacy_desc": "ສິ່ງທີ່ພວກເຮົາບໍ່ເກັບກຳ",
  "settings.help.privacy_a11y": "ເປີດນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ",

  // ---- Settings: support ----
  "settings.support.card": "ບັດ ຫຼື UPI",
  "settings.support.card_desc": "ອິນເຕີເນັດແບັງກິ້ງ ແລະ ກະເປົາເງິນ, ທົ່ວໂລກ",
  "settings.support.card_a11y": "ສະໜັບສະໜູນດ້ວຍບັດ, UPI, ອິນເຕີເນັດແບັງກິ້ງ ຫຼື ກະເປົາເງິນ",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ລາຍເດືອນ ຫຼື ຄັ້ງດຽວ, ບໍ່ມີຄ່າທຳນຽມແພລດຟອມ",
  "settings.support.sponsors_a11y": "ສະໜັບສະໜູນຜ່ານ GitHub Sponsors",
  "settings.support.note":
    "ຂ້ອຍສ້າງ Airhop ໃນເວລາວ່າງ ບໍ່ມີນັກລົງທຶນ ແລະ ບໍ່ມີໂຄສະນາ ຖ້າມັນເປັນປະໂຫຍດຕໍ່ທ່ານ ການປະກອບສ່ວນຈະຊ່ວຍໄດ້ຫຼາຍໃນການໃຫ້ການພັດທະນາດຳເນີນຕໍ່ໄປ ທຸກຄຸນສົມບັດຍັງຟຣີບໍ່ວ່າທາງໃດ",

  // ---- Settings: about and version ----
  "settings.about.version": "ເວີຊັນ",
  "settings.about.version_desc": "ເວີຊັນປັດຈຸບັນ",
  "settings.about.version_a11y": "ເບິ່ງເວີຊັນ ແລະ ກວດຫາອັບເດດ",
  "settings.about.release_notes": "ບັນທຶກການອອກເວີຊັນ",
  "settings.about.release_notes_desc": "ມີຫຍັງໃໝ່ໃນເວີຊັນລ່າສຸດ",
  "settings.about.release_notes_a11y": "ເປີດບັນທຶກການອອກເວີຊັນລ່າສຸດໃນ GitHub",
  "settings.about.source": "ໂຄດຕົ້ນສະບັບ",
  "settings.about.source_a11y": "ເປີດໂຄດຕົ້ນສະບັບໃນ GitHub",
  "settings.about.licenses": "ໃບອະນຸຍາດໂອເພັນຊອດ",
  "settings.about.open_repo": "ເປີດຄັງໂຄດ {name}",
  "settings.about.licenses_desc": "ຊຸດຊອບແວໂອເພັນຊອດຂອງບຸກຄົນທີສາມ",
  "settings.about.licenses_a11y": "ເບິ່ງໃບອະນຸຍາດຂອງບຸກຄົນທີສາມ",
  "settings.version.codename": "ຊື່ລະຫັດ",
  "settings.version.check": "ກວດຫາອັບເດດ",
  "settings.version.credit": "ສ້າງດ້ວຍ {heart} ໂດຍ {author}",
  "settings.version.heart_a11y": "ຄວາມຮັກ",
  "settings.version.number": "ເວີຊັນ {version}",
  "settings.version.released_under": "ເຜີຍແຜ່ພາຍໃຕ້ {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} ມີຂະໜາດ {size} ເກີນຂີດຈຳກັດ {cap}",
  "transfer.failed.malformed":
    "ໄຟລ໌ແນບມາຮອດແບບເສຍຫາຍ ແລະ ເປີດບໍ່ໄດ້ ຂໍໃຫ້ເຂົາເຈົ້າສົ່ງມາອີກຄັ້ງ",
  "transfer.failed.unsupported_type": "ໄຟລ໌ແນບມາຮອດໃນຮູບແບບທີ່ແອັບນີ້ເປີດບໍ່ໄດ້",
  "transfer.failed.type_mismatch": "ໄຟລ໌ແນບຖືກປະຕິເສດ: ເນື້ອໃນບໍ່ກົງກັບປະເພດໄຟລ໌ທີ່ມັນອ້າງ",
  "transfer.failed.storage": "ໄຟລ໌ແນບມາຮອດແລ້ວ ແຕ່ບັນທຶກບໍ່ໄດ້ ກວດເບິ່ງພື້ນທີ່ວ່າງຂອງທ່ານ",
  "transfer.badge.waiting": "ລໍຖ້າ · {name}",
  "transfer.badge.sending": "ກຳລັງສົ່ງ {name}",
  "transfer.badge.receiving": "ກຳລັງຮັບ {name}",
  "transfer.kind.photo": "ຮູບພາບ",
  "transfer.kind.video": "ວິດີໂອ",
  "transfer.kind.voice": "ຂໍ້ຄວາມສຽງ",
  "transfer.this.photo": "ຮູບນີ້",
  "transfer.this.video": "ວິດີໂອນີ້",
  "transfer.this.voice": "ຂໍ້ຄວາມສຽງນີ້",
  "transfer.this.file": "ໄຟລ໌ນີ້",
  "transfer.kind.document": "ເອກະສານ",
  "transfer.kind.voice_preview": "ຂໍ້ຄວາມສຽງ",
  "transfer.kind.photo_preview": "ຮູບພາບ",
  "transfer.kind.video_preview": "ວິດີໂອ",
  "transfer.kind.document_preview": "ເອກະສານ",

  // ---- System notifications ----
  "notif.channel.messages": "ຂໍ້ຄວາມ",
  "notif.channel.nearby": "ຄົນທີ່ຢູ່ໃກ້",
  "notif.channel.nearby_desc": "ການແຈ້ງເຕືອນເປັນບາງຄັ້ງ ເມື່ອເມຊພົບຄົນໃນໄລຍະບລູທູດ",
  "notif.channel.ring": "ສຽງກະດິ່ງ",
  "notif.channel.ring_desc": "ການແຈ້ງເຕືອນຈາກຜູ້ຕິດຕໍ່ທີ່ທ່ານອະນຸຍາດໃຫ້ກົດກະດິ່ງຫາທ່ານ",
  "notif.nearby.body": "ຢູ່ໃນໄລຍະບລູທູດຕອນນີ້ ແຕະເພື່ອເປີດເມຊ",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ບາງຄົນ",
  "notif.notice_urgent": "ປະກາດດ່ວນ · {content}",
  "notif.notice": "ປະກາດ · {content}",
  "notif.incoming_file": "ໄຟລ໌ທີ່ກຳລັງເຂົ້າມາ",
  "notif.preview.photo": "📷 ຮູບພາບ",
  "notif.preview.voice": "🎤 ຂໍ້ຄວາມສຽງ",
  "notif.preview.video": "🎥 ວິດີໂອ",
  "notif.preview.document": "📄 ເອກະສານ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "ຂໍ້ຄວາມໃໝ່",
  "notif.hidden.channel": "ມີການເຄື່ອນໄຫວໃໝ່",
  "notif.hidden.mention": "ທ່ານຖືກກ່າວເຖິງ",
  "notif.mention.title": "{sender} ກ່າວເຖິງທ່ານ",
  "notif.ring.hidden": "ສຽງກະດິ່ງ",
  "notif.ring.title": "{sender} ກຳລັງກົດກະດິ່ງຫາທ່ານ",
  "notif.ring.body": "ກວດເບິ່ງຂໍ້ຄວາມຂອງທ່ານ",
  "notif.action.reply": "ຕອບກັບ",
  "notif.action.send": "ສົ່ງ",
  "notif.action.mark_read": "ໝາຍວ່າອ່ານແລ້ວ",
  "notif.reply.failed_title": "ບໍ່ໄດ້ສົ່ງ",
  "notif.reply.failed_body": "ຄຳຕອບຂອງທ່ານຫາ {chat} ສົ່ງບໍ່ສຳເລັດ ເປີດແຊັດເພື່ອລອງໃໝ່",
  "notif.reply.held_title": "ລໍຖ້າສົ່ງ",
  "notif.reply.held_body": "ຄຳຕອບຂອງທ່ານຫາ {chat} ຈະຖືກສົ່ງເມື່ອ Airhop ເຮັດວຽກ",
  "notif.reply.cut_title": "ສົ່ງໄປບາງສ່ວນ",
  "notif.reply.cut_body": "ຄຳຕອບຂອງທ່ານຫາ {chat} ຍາວເກີນໄປ ສະນັ້ນສ່ວນທ້າຍຈຶ່ງບໍ່ໄດ້ຖືກສົ່ງ",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    other: "{count} ນາທີກ່ອນ",
  },
  "format.hours_ago": {
    other: "{count} ຊົ່ວໂມງກ່ອນ",
  },
  "format.days_ago": {
    other: "{count} ມື້ກ່ອນ",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    other: "{label}, ຍັງບໍ່ໄດ້ອ່ານ {count}",
  },
  "a11y.new_count": {
    other: "{label}, ໃໝ່ {count}",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    other: "ສະແດງອີກ {count}",
  },
  "chat.channels.show_more_a11y": {
    other: "ສະແດງຊ່ອງເລີ່ມຕົ້ນອີກ {count} ຊ່ອງ",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    other: "ຍັງບໍ່ໄດ້ອ່ານ {count}",
  },
  "chat.presence.active": {
    other: "ໃຊ້ງານຢູ່ {count}",
  },
  "chat.presence.nearby": {
    other: "ຢູ່ໃກ້ {count}",
  },
  "chat.presence.members": {
    other: "ສະມາຊິກ {count} ຄົນ",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    other: "ກຸ່ມສ່ວນຕົວ  ·  ສະມາຊິກ {count} ຄົນ",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    other: "ເຫຼືອ {count}",
  },
  "chat.thread.queued_more": {
    other: "ອີກ {count} ລໍຖ້າສົ່ງ",
  },
  "chat.thread.across_bridge": {
    other: "{count} ຄົນຢູ່ອີກຟາກຂົວ",
  },
  "chat.thread.go_back_unread": {
    other: "ກັບຄືນ, ຍັງບໍ່ໄດ້ອ່ານ {count}",
  },
  "chat.thread.notices_new": {
    other: "ປະກາດຂອງຊ່ອງນີ້, ໃໝ່ {count}",
  },
  "chat.thread.jump_latest_new": {
    other: "ໄປຫາຂໍ້ຄວາມລ່າສຸດ, ໃໝ່ {count}",
  },
  "chat.board.urgent_many": {
    other: "ປະກາດດ່ວນໃໝ່ {count} ລາຍການ · ເປີດປະກາດ",
  },
  "chat.select.count": {
    other: "ເລືອກແລ້ວ {count}",
  },
  "chat.select.forward": {
    other: "ສົ່ງຕໍ່ {count} ຂໍ້ຄວາມ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    other: "ເຂົ້າເຖິງໄດ້ {reachable} ຈາກ {count} ສະມາຊິກ",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    other: "{count} ຄົນກຳລັງເວົ້າ",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    other: "ເພີ່ມ {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    other: "ຈະຫາຍໄປໃນ {count} ຊົ່ວໂມງ",
  },
  "chat.notices.fades_in_days": {
    other: "ຈະຫາຍໄປໃນ {count} ມື້",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    other:
      "ມີການແຈ້ງເຕືອນ {count} ລາຍການໃນລາຍຊື່ນີ້ ການລ້າງຈະເອົາອອກຈາກບ່ອນນີ້ເທົ່ານັ້ນ ແລະ ຂໍ້ຄວາມຈະຍັງບໍ່ໄດ້ອ່ານຢູ່ໃນແຊັດຂອງມັນ ການໝາຍວ່າອ່ານທັງໝົດແລ້ວຈະລ້າງທັງສອງຢ່າງ",
  },
  "chat.notif.clear_all_a11y": {
    other: "ລ້າງການແຈ້ງເຕືອນທັງໝົດ {count} ລາຍການ",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    other:
      "ຫ້ອງສາທາລະນະສະແດງຂໍ້ຄວາມຕິດຕໍ່ກັນຈາກຄົນດຽວໄດ້ພຽງ {count} ຂໍ້ຄວາມ ສະນັ້ນສ່ວນທີ່ເຫຼືອຈະສູນຫາຍ ສົ່ງຕໍ່ໃຫ້ໜ້ອຍລົງໃນແຕ່ລະຄັ້ງ",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    other: "ຂົວເມຊເປີດຢູ່ · {count} ຄົນຢູ່ອີກຟາກຂົວ",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    other: "{count} ຄົນຢູ່ໃນໄລຍະ",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    other: "ຫ່າງ {count} ທອດ",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    other:
      "ກວດຄ່າທຳນຽມຄັ້ງລ່າສຸດເມື່ອ {count} ມື້ກ່ອນ ຖ້າຜູ້ອອກເງິນນີ້ຂຶ້ນຄ່າທຳນຽມຕັ້ງແຕ່ນັ້ນ ການສົ່ງອາດມີຄ່າໃຊ້ຈ່າຍຫຼາຍຂຶ້ນເລັກນ້ອຍ",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    other: "ຍອດເງິນແບ່ງຢູ່ກັບຜູ້ອອກເງິນ {count} ແຫ່ງ ຍ້າຍມັນໄປໄວ້ແຫ່ງດຽວ",
  },
  "wallet.mint.unconfirmed_count": {
    other: "ຍັງບໍ່ຢືນຢັນ {count}",
  },
  "wallet.mint.remove_pending": {
    other:
      "ການຈ່າຍເງິນ {count} ລາຍການທີ່ {mint} ຍັງບໍ່ສຳເລັດ ການເອົາຜູ້ອອກເງິນອອກຈະປະຖິ້ມມັນ ພ້ອມກັບທຸກຢ່າງທີ່ມັນຍັງຈະນຳກັບຄືນມາ",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    other: "ການເຕີມເງິນ {count} ລາຍການກຳລັງລໍຖ້າການຈ່າຍ ຈະກວດອີກທຸກຄັ້ງທີ່ເປີດແອັບ",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    other: "ກູ້ຄືນຫຼຽນທີ່ຍັງບໍ່ໄດ້ໃຊ້ {count} ຫຼຽນຈາກ {mints}",
  },
  "wallet.backup.already_held": {
    other: "ພົບ {count} ຫຼຽນທີ່ມີຢູ່ໃນກະເປົາເງິນນີ້ແລ້ວ ສະນັ້ນຈຶ່ງບໍ່ໄດ້ນັບຊ້ຳ",
  },
  "wallet.backup.already_spent": {
    other:
      "ພົບ {count} ຫຼຽນ ແຕ່ຖືກໃຊ້ໄປແລ້ວ ສະນັ້ນຈຶ່ງບໍ່ມີຫຍັງເຂົ້າບັນຊີ ນີ້ເປັນເລື່ອງປົກກະຕິ: ທຸກຫຼຽນທີ່ທ່ານເຄີຍໃຊ້ຍັງປາກົດຢູ່ໃນບັນທຶກທີ່ຜູ້ອອກເງິນເກັບໄວ້",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    other: "{count} ຫຼຽນຖືກໃຊ້ໄປແລ້ວ ແລະ ຖືກເອົາອອກແລ້ວ",
  },
  "wallet.activity.show_more": {
    other: "ສະແດງອີກ {count}",
  },
  "wallet.activity.show_more_a11y": {
    other: "ສະແດງການຈ່າຍເງິນອີກ {count} ລາຍການ",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    other: "{count} ວິນາທີ",
  },
  "settings.general.retention_days": {
    other: "{count} ມື້",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    other: "ເພີ່ມແລ້ວ {count} ຈາກ {max}",
  },
  "settings.network.relay_limit": {
    other: "ທ່ານເພີ່ມຣີເລໄດ້ {count} ແຫ່ງ ເອົາອອກໜຶ່ງແຫ່ງເພື່ອເພີ່ມອັນໃໝ່",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    other: "ການເຊື່ອມຕໍ່ວິທະຍຸເປີດຢູ່ {count} ລາຍການ",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    other: "ການໂອນ {count} ລາຍການ",
  },
  "transfer.badge.a11y": {
    other: "{label}, {count} ເປີເຊັນ ເປີດແຊັດ",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "ມີຄົນໜຶ່ງຢູ່ໃກ້",
    other: "{count} ຄົນຢູ່ໃກ້",
  },
};

export const lo = { strings, plurals };

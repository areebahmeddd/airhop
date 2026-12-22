// km: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "ថយក្រោយ",
  "common.close": "បិទ",
  "common.cancel": "បោះបង់",
  "common.ok": "យល់ព្រម",
  "common.done": "រួចរាល់",
  "common.continue": "បន្ត",
  "common.try_again": "ព្យាយាមម្ដងទៀត",
  "common.camera_failed": "មិនអាចបើកកាមេរ៉ាបាន",
  "common.add": "បន្ថែម",
  "common.remove": "ដកចេញ",
  "common.delete": "លុប",
  "common.copy": "ចម្លង",
  "common.copied": "បានចម្លង",
  "common.share": "ចែករំលែក",
  "common.settings": "ការកំណត់",
  "common.on": "បើក",
  "common.off": "បិទ",

  // ---- Dates ----
  "format.today": "ថ្ងៃនេះ",
  "format.yesterday": "ម្សិលមិញ",
  "format.just_now": "អម្បាញ់មិញ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ជជែក",
  "nav.tab.mesh": "សំណាញ់",
  "nav.tab.wallet": "កាបូប",
  "nav.tab.profile": "អ្នក",
  "a11y.tab.new_peers": "{label}, មានអ្នកថ្មីនៅក្បែរ",
  "nav.notifications": "ការជូនដំណឹង",
  "chat.subtab.channels": "ឆានែល",
  "chat.subtab.direct": "ផ្ទាល់",
  "chat.subtab.dms": "សារផ្ទាល់",
  "chat.search.placeholder": "ស្វែងរកការជជែក…",
  "chat.search.a11y": "ស្វែងរកការជជែក និងសារ",
  "chat.search.close": "បិទការស្វែងរក",
  "chat.search.clear": "សម្អាតការស្វែងរក",
  "chat.filter.a11y": "ត្រងការជជែក",
  "chat.filter.all": "ទាំងអស់",
  "chat.filter.unread": "មិនទាន់អាន",
  "chat.filter.groups": "ក្រុម",
  "chat.filter.verified": "បានផ្ទៀងផ្ទាត់",
  "chat.filter.nearby": "នៅក្បែរ",
  "chat.filter.private": "ឯកជន",
  "chat.filter.none": "គ្មានការជជែកដែលត្រូវនឹងតម្រងនេះ",
  "mesh.view.radar": "ទិដ្ឋភាពរ៉ាដា",
  "mesh.view.list": "ទិដ្ឋភាពបញ្ជី",
  "mesh.view.radar_short": "រ៉ាដា",
  "mesh.view.list_short": "បញ្ជី",

  // ---- Legal document names ----
  "legal.last_updated": "ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ {date}",
  "legal.terms": "លក្ខខណ្ឌសេវាកម្ម",
  "legal.privacy": "គោលការណ៍ឯកជនភាព",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ការទំនាក់ទំនងឯកជនតាមបណ្ដាញសំណាញ់",
  "onboarding.welcome.cta": "ចាប់ផ្ដើម",
  "onboarding.welcome.cta_hint": "សូមយល់ព្រមលើលក្ខខណ្ឌខាងក្រោម ដើម្បីបន្ត",
  "onboarding.welcome.consent_a11y": "យល់ព្រមលើលក្ខខណ្ឌសេវាកម្ម និងគោលការណ៍ឯកជនភាព",
  "onboarding.welcome.open_terms": "បើកលក្ខខណ្ឌសេវាកម្ម",
  "onboarding.welcome.open_privacy": "បើកគោលការណ៍ឯកជនភាព",
  "onboarding.welcome.consent":
    "ដោយចុច {cta} អ្នកយល់ព្រមលើ {terms} និង {privacy} របស់យើង។",
  "onboarding.welcome.transfer": "ផ្ទេរពីទូរស័ព្ទផ្សេង",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "កំពុងបង្កើតអត្តសញ្ញាណរបស់អ្នក",
  "onboarding.identity.body":
    "កំពុងបង្កើតកូនសោគ្រីបតូក្រាហ្វីរបស់អ្នកនៅលើឧបករណ៍នេះ។\nមិនផ្ញើអ្វីទៅកន្លែងណាទេ។",
  "onboarding.identity.failed_heading": "មិនអាចបង្កើតកូនសោរបស់អ្នកបាន",
  "onboarding.identity.failed_body":
    "ឧបករណ៍នេះមិនអនុញ្ញាតឱ្យ Airhop រក្សាទុកកូនសោដោយសុវត្ថិភាពទេ។ សូមព្យាយាមម្ដងទៀត ឬចាប់ផ្ដើមទូរស័ព្ទឡើងវិញ ហើយបើក Airhop ម្ដងទៀត។",
  "onboarding.identity.steps_list_a11y":
    "ជំហាន៖ {first}។ {second}។ {third}។ {fourth}។",
  "onboarding.identity.step.x25519": "កំពុងបង្កើតគូកូនសោឋិតិវន្ត X25519",
  "onboarding.identity.step.ed25519": "កំពុងបង្កើតគូកូនសោចុះហត្ថលេខា Ed25519",
  "onboarding.identity.step.keychain": "កំពុងរក្សាទុកកូនសោក្នុងឃ្លាំងកូនសោរបស់ប្រព័ន្ធ",
  "onboarding.identity.step.peer_id": "កំពុងគណនាលេខសម្គាល់អ្នកប្រើ",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "ឈ្មោះរបស់អ្នកលើបណ្ដាញសំណាញ់",
  "onboarding.username.peer_id": "លេខសម្គាល់អ្នកប្រើ",
  "onboarding.username.card_full_a11y":
    "ឈ្មោះរបស់អ្នកលើបណ្ដាញសំណាញ់គឺ {username}។ លេខសម្គាល់អ្នកប្រើ {peerID}។ ក្បួនដោះស្រាយ៖ {algorithm}។ កន្លែងផ្ទុក៖ {storage}។ ត្រូវការគណនី៖ {account}។",
  "onboarding.username.explanation":
    "ឈ្មោះអ្នកប្រើនេះគណនាចេញពីកូនសោសាធារណៈរបស់អ្នកតាមវិធីថេរ។ វាដូចគ្នានៅលើគ្រប់ឧបករណ៍ដែលឃើញលេខសម្គាល់អ្នកប្រើរបស់អ្នក។",
  "onboarding.username.cta": "ចូល Airhop",
  "onboarding.username.prop.algorithm": "ក្បួនដោះស្រាយ",
  "onboarding.username.prop.storage": "កន្លែងផ្ទុក",
  "onboarding.username.prop.storage_value": "តែឃ្លាំងកូនសោរបស់ប្រព័ន្ធ",
  "onboarding.username.prop.account": "ត្រូវការគណនី",
  "onboarding.username.prop.account_value": "មិនត្រូវការ",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "ផ្ទេរពីទូរស័ព្ទផ្សេង",
  "onboarding.transfer.preparing": "កំពុងរៀបចំ",
  "onboarding.transfer.scan_heading": "ស្កេនកូដនេះដោយប្រើទូរស័ព្ទចាស់របស់អ្នក",
  "onboarding.transfer.step_open": "បើក Airhop លើទូរស័ព្ទចាស់របស់អ្នក",
  "onboarding.transfer.step_go": "ចូលទៅផ្ទាំង “{tab}” បន្ទាប់មក “{row}”",
  "onboarding.transfer.step_scan": "តម្រង់ទូរស័ព្ទនោះទៅកូដនេះ",
  "onboarding.transfer.network_note":
    "ទូរស័ព្ទទាំងពីរត្រូវភ្ជាប់វ៉ាយហ្វាយតែមួយ ឬហតស្ប៉ត។ គ្មានអ្វីឆ្លងកាត់អ៊ីនធឺណិតទេ។",
  "onboarding.transfer.qr_a11y":
    "កូដផ្ទេរ។ ស្កេនវាដោយប្រើ Airhop លើទូរស័ព្ទចាស់របស់អ្នក។",
  "onboarding.transfer.offline_title": "ភ្ជាប់វ៉ាយហ្វាយ",
  "onboarding.transfer.offline_body":
    "សូមភ្ជាប់ទូរស័ព្ទទាំងពីរទៅវ៉ាយហ្វាយតែមួយ ឬបើកហតស្ប៉តលើទូរស័ព្ទមួយ ហើយភ្ជាប់វាពីទូរស័ព្ទមួយទៀត។ មិនត្រូវការអ៊ីនធឺណិតទេ។",
  "onboarding.transfer.incoming": "កំពុងផ្ទេរ {name}",
  "onboarding.transfer.confirm_title": "ពិនិត្យទូរស័ព្ទចាស់របស់អ្នក",
  "onboarding.transfer.confirm_body":
    "ទូរស័ព្ទចាស់របស់អ្នកគួរបង្ហាញពាក្យដូចគ្នានេះ។ បើវាបង្ហាញពាក្យផ្សេង ឬគ្មានពាក្យ សូមបោះបង់។",
  "onboarding.transfer.confirm_cta": "ដូចគ្នា",
  "onboarding.transfer.waiting_old": "ចុច {action} លើទូរស័ព្ទចាស់របស់អ្នក",
  "onboarding.transfer.receiving": "កំពុងទទួល {percent}%",
  "onboarding.transfer.saving": "កំពុងរក្សាទុកក្នុងទូរស័ព្ទនេះ",
  "onboarding.transfer.releasing": "កំពុងបញ្ចប់លើទូរស័ព្ទចាស់របស់អ្នក",
  "onboarding.transfer.keep_open": "សូមទុកទូរស័ព្ទទាំងពីរឱ្យនៅបើក រហូតដល់ការនេះបញ្ចប់។",
  "onboarding.transfer.check_title": "ពិនិត្យទូរស័ព្ទចាស់របស់អ្នក",
  "onboarding.transfer.check_body":
    "អ្វីៗទាំងអស់នៅលើទូរស័ព្ទនេះហើយ។ មុនពេលបន្ត សូមប្រាកដថាទូរស័ព្ទចាស់របស់អ្នកបង្ហាញថាបានលុបសម្អាតរួច ឬជ្រើសរើស “លុបសម្អាតទូរស័ព្ទនេះ” នៅលើវា។",
  "onboarding.transfer.failed_title": "ការផ្ទេរមិនបានបញ្ចប់",
  "onboarding.transfer.failed_canceled":
    "ទូរស័ព្ទចាស់របស់អ្នកបានបោះបង់ការផ្ទេរ។ មិនបានរក្សាទុកអ្វីនៅទីនេះទេ។",
  "onboarding.transfer.failed_interrupted":
    "ការតភ្ជាប់បានដាច់។ មិនបានរក្សាទុកអ្វីនៅទីនេះទេ។",
  "onboarding.transfer.failed_storage":
    "ទូរស័ព្ទនេះមិនអាចរក្សាទុកអ្វីដែលបានមកដល់ទេ ដូច្នេះមិនបានទុកអ្វីសោះ។",
  "onboarding.transfer.failed_incompatible":
    "ទូរស័ព្ទចាស់របស់អ្នកប្រើ Airhop កំណែថ្មីជាង។ សូមធ្វើបច្ចុប្បន្នភាពទូរស័ព្ទនេះ រួចព្យាយាមម្ដងទៀត។",
  "onboarding.transfer.failed_unavailable":
    "ទូរស័ព្ទនេះមិនអាចបើកការតភ្ជាប់បណ្ដាញមូលដ្ឋានបានទេ។",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "សូមស្វាគមន៍មកកាន់ Airhop!",
  "onboarding.hello.p1":
    "Airhop សាងសង់លើមូលដ្ឋាន bitchat ជាគម្រោងផ្ទាល់ខ្លួនឯករាជ្យ និងជាប្រភពបើកចំហ។ វាមិនពាក់ព័ន្ធ ឬទទួលការគាំទ្រពីគម្រោង bitchat ទេ ហើយក៏មិនមែនជាការក្លែងបន្លំកម្មវិធី ឬសេវាណាមួយដែលមានស្រាប់ដែរ គ្រាន់តែជាអ្វីដែលខ្ញុំចូលចិត្តបង្កើត និងចែករំលែកជាមួយសហគមន៍។",
  "onboarding.hello.p2":
    "នេះជាការចេញផ្សាយលើកដំបូងសម្រាប់ iOS និង Android ដូច្នេះទោះបីខ្ញុំបានសាកល្បងវាជាមួយមិត្តភក្ដិក៏ដោយ អ្នកប្រហែលជានឹងជួបកំហុសខ្លះ។ បើអ្នកជួប ឬបើអ្នកមានគំនិតសម្រាប់មុខងារថ្មី ខ្ញុំចង់ឮពីអ្នកណាស់។ សូមរាយការណ៍បញ្ហាលើ {github} ឬផ្ញើអ៊ីមែលមកខ្ញុំតាម {email}។",
  "onboarding.hello.p3":
    "បើ Airhop មានប្រយោជន៍សម្រាប់អ្នក សូមពិចារណាផ្ដល់ផ្កាយលើ {github} ឬវាយតម្លៃលើ {store}។ វាជួយឱ្យមនុស្សកាន់តែច្រើនស្គាល់គម្រោងនេះ។ អរគុណដែលបានសាកល្បងវា!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "មុនពេលទូរស័ព្ទរបស់អ្នកសួរ",
  "onboarding.primer.lede": "នេះជាអ្វីដែលការអនុញ្ញាតនីមួយៗធ្វើ និងអ្វីដែលវាមិនធ្វើ។",
  "onboarding.primer.bluetooth.title": "ប៊្លូធូស",
  "onboarding.primer.bluetooth.body":
    "ស្វែងរកឧបករណ៍នៅក្បែរ និងបញ្ជូនបន្តសាររវាងឧបករណ៍ទាំងនោះ។ វាបង្កើតបណ្ដាញសំណាញ់ ហើយដំណើរការដោយគ្មានការតភ្ជាប់អ៊ីនធឺណិត។",
  "onboarding.primer.location.title": "ទីតាំង",
  "onboarding.primer.location.body":
    "ដាក់អ្នកក្នុងឆានែលតំបន់នៅក្បែរ ចាប់ពីប្លុកផ្ទះរហូតដល់តំបន់។ Airhop មិនតាមដានអ្នកឡើយ ហើយទីតាំងច្បាស់លាស់របស់អ្នកមិនដែលចាកចេញពីឧបករណ៍របស់អ្នកទេ។",
  "onboarding.primer.notifications.title": "ការជូនដំណឹង",
  "onboarding.primer.notifications.body":
    "ទទួលការជូនដំណឹងអំពីសារថ្មី ទោះបីកម្មវិធីបិទក៏ដោយ។ ការជូនដំណឹងបង្កើតឡើងនៅលើឧបករណ៍របស់អ្នកផ្ទាល់ ដោយគ្មានការពាក់ព័ន្ធពីម៉ាស៊ីនមេ។",
  "onboarding.primer.footnote":
    "អ្នកអាចបដិសេធបាន។ សារនៅតែធ្វើដំណើរតាមអ៊ីនធឺណិត ហើយអ្នកអាចប្ដូរចិត្តនៅពេលក្រោយក្នុងការកំណត់។",
  "onboarding.primer.cta_a11y": "បន្តទៅការស្នើសុំការអនុញ្ញាត",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ការចូលប្រើប៊្លូធូស",
  "permission.bluetooth.purpose": "ស្វែងរកឧបករណ៍នៅក្បែរតាមបណ្ដាញសំណាញ់",
  "permission.location.label": "ការចូលប្រើទីតាំង",
  "permission.location.purpose": "ចូលដល់ឆានែលទីតាំងហួសពីរង្វង់ប៊្លូធូស",
  "permission.open_settings": "បើកការកំណត់",
  "permission.not_now": "ពេលក្រោយ",
  "permission.blocked_title": "{label} បិទ",
  "permission.blocked_body": "សូមបើកវាក្នុងការកំណត់ ដើម្បី {purpose}។",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "មានបញ្ហាអ្វីមួយ",
  "error.boundary.body":
    "Airhop បានជួបបញ្ហាដែលមិនបានរំពឹងទុក ហើយត្រូវបញ្ឈប់អ្វីដែលវាកំពុងបង្ហាញ។",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "មិនអាចបើកកូនសោរបស់អ្នកបាន",
  "launch.keys_unreadable_body":
    "ទូរស័ព្ទរបស់អ្នកមិនបានដោះសោកូនសោរបស់ Airhop ទេ។ សូមដោះសោទូរស័ព្ទ រួចព្យាយាមម្ដងទៀត។",
  "launch.start_over": "លុបសម្អាត ហើយចាប់ផ្ដើមថ្មី",
  "launch.start_over_confirm_title": "លុបសម្អាតទូរស័ព្ទនេះឬ?",
  "launch.start_over_confirm_body":
    "ការនេះបំផ្លាញអត្តសញ្ញាណ សារ ទំនាក់ទំនង និងកាបូបរបស់អ្នកនៅលើទូរស័ព្ទនេះ ហើយអ្នកចាប់ផ្ដើមម្ដងទៀតជាមនុស្សថ្មី។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",

  // ---- App lock ----
  "lock.title": "Airhop បានចាក់សោ",
  "lock.body": "សូមដោះសោដោយប្រើការចាក់សោអេក្រង់ទូរស័ព្ទរបស់អ្នក។",
  "lock.unlock": "ដោះសោ",
  "lock.auth_prompt": "បញ្ជាក់ថាជាអ្នក ដើម្បីបើក Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "ឆានែលលំនាំដើម",
  "chat.channels.yours": "ឆានែលរបស់អ្នក",
  "chat.channels.none": "មិនទាន់មានឆានែល",
  "chat.channels.none_hint": "សូមចុច {plus} ខាងលើ ដើម្បីចូលរួម ឬបង្កើតឆានែល។",
  "chat.channels.none_desc":
    "មិនទាន់មានឆានែលទេ។ សូមប្រើប៊ូតុងបន្ថែមនៅក្បាលអេក្រង់ ដើម្បីចូលរួម ឬបង្កើតឆានែល។",
  "chat.channels.show_fewer": "បង្ហាញឆានែលលំនាំដើមតិចជាងនេះ",
  "chat.channels.show_less": "បង្ហាញតិចជាងនេះ",
  "chat.channels.info": "ព័ត៌មានឆានែល",
  "chat.channels.pin": "ខ្ទាស់ឆានែល",
  "chat.channels.unpin": "ដកខ្ទាស់ឆានែល",
  "chat.channels.mute": "បិទសំឡេងឆានែល",
  "chat.channels.unmute": "បើកសំឡេងឆានែល",
  "chat.channels.leave": "ចាកចេញពីឆានែល",
  "chat.channels.leave_confirm": "ចាកចេញ",
  "chat.channels.clear_body":
    "លុបសារទាំងអស់ក្នុង {name} ឬ? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",
  "chat.channels.leave_body":
    "ចាកចេញពី {name} ឬ? អ្នកនឹងឈប់ទទួលសារពីឆានែលនេះ ហើយប្រវត្តិសាររបស់វានឹងលុបចេញពីឧបករណ៍នេះ។",
  "chat.channels.more_options": "ជម្រើសបន្ថែមសម្រាប់ {name}",
  "chat.channels.row_hint": "ចុចពីរដងហើយចុចឱ្យជាប់ ដើម្បីមើលជម្រើសបន្ថែម",
  "chat.channels.teleported_tag": "{level}  ·  ពីចម្ងាយ",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "សម្អាតការជជែក",
  "chat.dm.remove_contact": "ដកទំនាក់ទំនងចេញ",
  "chat.dm.block": "ទប់ស្កាត់អ្នកប្រើនេះ",
  "chat.dm.block_confirm": "ទប់ស្កាត់",
  "chat.dm.delete": "លុបការជជែក",
  "chat.dm.delete_body":
    "ការនេះដកការសន្ទនាចេញពីបញ្ជីរបស់អ្នក ហើយលុបសាររបស់វា។ ទំនាក់ទំនងនៅតែរក្សាទុក ហើយសារថ្មីពីគេនឹងចាប់ផ្ដើមការជជែកថ្មី។",
  "chat.dm.in_range": "ក្នុងរង្វង់",
  "chat.dm.row_hint": "ចុចពីរដងហើយចុចឱ្យជាប់ ដើម្បីមើលជម្រើសបន្ថែម",
  "chat.dm.none": "គ្មានសារផ្ទាល់",
  "chat.dm.none_desc":
    "សូមចូលទៅផ្ទាំង “សំណាញ់” ហើយចុចលើអ្នកប្រើម្នាក់ ដើម្បីចាប់ផ្ដើមសារផ្ទាល់ដែលបានអ៊ិនគ្រីប។",
  "chat.dm.contact_info": "ព័ត៌មានទំនាក់ទំនង",
  "chat.group.info": "ព័ត៌មានក្រុម",
  "chat.dm.pin": "ខ្ទាស់ការជជែក",
  "chat.dm.unpin": "ដកខ្ទាស់ការជជែក",
  "chat.dm.mute": "បិទសំឡេងការជជែក",
  "chat.dm.unmute": "បើកសំឡេងការជជែក",
  "chat.dm.clear_body": "លុបសារទាំងអស់ជាមួយ {name} ឬ? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",
  "chat.dm.remove_contact_body":
    "ដក {name} ចេញឬ? ការនេះលុបការសន្ទនា ហើយបំភ្លេចទំនាក់ទំនងនេះ។ គេនៅតែអាចទាក់ទងអ្នកបាន បើគេផ្ញើសារម្ដងទៀត។",
  "chat.dm.block_body":
    "ទប់ស្កាត់ {name} ឬ? អ្នកនឹងមិនឃើញគេនៅផ្ទាំង “សំណាញ់” ឬទទួលសារពីគេទៀតទេ ទោះបីគេនៅក្បែរក៏ដោយ។",
  "chat.dm.more_options": "ជម្រើសបន្ថែមសម្រាប់ {name}",
  "chat.dm.remove_contact_short": "ដកទំនាក់ទំនងចេញ",
  "chat.dm.block_short": "ទប់ស្កាត់ទំនាក់ទំនង",
  "chat.dm.signing_key_refused":
    "មាននរណាម្នាក់បានបង្ហាញកូនសោផ្សេងសម្រាប់ {name} ហើយ Airhop បានបដិសេធវា។ ការជជែកនេះរក្សាកូនសោដែលវាមានស្រាប់។",
  "chat.dm.delete_short": "លុបការជជែក",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "សម្អាតសារ",
  "chat.clear_confirm": "សម្អាត",
  "chat.group_badge": "ក្រុម",
  "chat.more": "ច្រើនទៀត",
  "chat.no_messages": "មិនទាន់មានសារ",
  "chat.sender_preview": "{sender}៖ {preview}",
  "chat.draft_preview": "សេចក្ដីព្រាង៖ {draft}",
  "chat.presence.nearby_none": "គ្មាននរណានៅក្បែរ",
  "chat.presence.active_none": "គ្មាននរណាសកម្ម",
  "chat.you": "អ្នក",
  "chat.a11y.channel": "ឆានែល {name}",
  "chat.a11y.group": "ក្រុម {name}",
  "chat.a11y.muted": "បានបិទសំឡេង",
  "chat.a11y.pinned": "បានខ្ទាស់",
  "chat.pin_limit": "អ្នកអាចខ្ទាស់ការជជែកបានរហូតដល់ {max}",
  "chat.pin_limit_body": "សូមដកខ្ទាស់មួយ ដើម្បីទុកកន្លែង។",

  // ---- Chats: start something new ----
  "chat.new.title": "ចាប់ផ្ដើមអ្វីថ្មី",
  "chat.new.channel": "បង្កើតឆានែលឯកជន",
  "chat.new.channel_label": "ឆានែលឯកជន",
  "chat.new.channel_desc":
    "បន្ទប់ដែលអ្នកណាមានតំណក៏អាចចូលរួមបាន។ បង្កើតមួយ ឬចូលរួមដោយប្រើតំណដែលគេផ្ញើមកអ្នក។",
  "chat.new.group": "បង្កើតក្រុមឯកជន",
  "chat.new.group_label": "ក្រុមឯកជន",
  "chat.new.group_desc":
    "ជ្រើសរើសមនុស្សជាក់លាក់។ រហូតដល់ 64 នាក់។ តាមប៊្លូធូស និងអ៊ីនធឺណិតពេលវាបើក។",
  "chat.new.place": "ទៅកាន់ទីកន្លែងតាម geohash",
  "chat.new.place_label": "ទៅកាន់ទីកន្លែង",
  "chat.new.place_desc": "បើកឆានែលទីតាំងនៅកន្លែងណាក៏បានតាម geohash របស់វា។",
  "chat.new.reach": "ការឈានដល់",
  "chat.new.reach_internet": "ឈានដល់សមាជិកតាមប៊្លូធូស និងអ៊ីនធឺណិត។",
  "chat.new.reach_mesh": "ដំណើរការក្នុងរង្វង់ប៊្លូធូស មិនមែនតាមអ៊ីនធឺណិតទេ។",
  "chat.new.reach_internet_desc":
    "ឈានដល់សមាជិកតាមអ៊ីនធឺណិតផងដែរ។ ម៉ាស៊ីនមេអាចឃើញថាឆានែលកំពុងសកម្ម ប៉ុន្តែមិនដែលឃើញសាររបស់វា ឬអ្នកដែលនៅក្នុងវាទេ។",
  "chat.new.reach_mesh_desc":
    "នៅតែក្នុងបណ្ដាញសំណាញ់មូលដ្ឋាន។ ឯកជនបំផុត គ្មានអ្វីចេញហួសពីរង្វង់ប៊្លូធូសទេ។",
  "chat.new.join_link": "ចូលរួមឆានែលឯកជនដោយប្រើតំណអញ្ជើញ",
  "chat.new.back_to_chooser": "ថយក្រោយទៅការជ្រើសរើស",
  "chat.new.create_channel": "បង្កើតឆានែល",
  "chat.new.name_required": "សូមបញ្ចូលឈ្មោះឆានែលជាមុនសិន",
  "chat.new.name_taken": "ឈ្មោះនោះមានគេប្រើហើយ",
  "chat.new.create": "បង្កើត",
  "chat.new.e2ee": "អ៊ិនគ្រីបពីចុងដល់ចុង។ មានតែសមាជិកទេដែលអាចអានសារបាន។",
  "chat.new.invite_only":
    "សម្រាប់អ្នកដែលបានអញ្ជើញតែប៉ុណ្ណោះ។ អ្នកណាដែលអ្នកចែករំលែកតំណជាមួយអាចចូលរួមបាន។ វានៅលាក់ពីអ្នកផ្សេងទាំងអស់ សូម្បីតែអ្នកប្រើនៅក្បែរ។",
  "chat.new.name_exists": "មានឆានែលដែលមានឈ្មោះនេះរួចហើយ។",
  "chat.new.reach_bluetooth_chip": "តែប៊្លូធូស",
  "chat.new.reach_internet_chip": "ប៊្លូធូស + អ៊ីនធឺណិត",
  "chat.new.have_link": "ចូលរួមដោយប្រើតំណអញ្ជើញ",

  // ---- Chats: join by link ----
  "chat.join.title": "ចូលរួមដោយប្រើតំណ",
  "chat.join.not_airhop": "នោះមិនមែនជាតំណ Airhop ទេ។",
  "chat.join.reach_internet": "ឈានដល់សមាជិកតាមប៊្លូធូស និងអ៊ីនធឺណិត។",
  "chat.join.reach_mesh": "នៅតែក្នុងរង្វង់ប៊្លូធូស។",
  "chat.join.contact_card": "កូដទំនាក់ទំនង។ បន្ថែមគេទៅទំនាក់ទំនងរបស់អ្នក ហើយបើកការជជែក។",
  "chat.join.unverified": "មិនអាចផ្ទៀងផ្ទាត់តំណនោះបាន",
  "chat.join.unverified_body":
    "កូដទំនាក់ទំនងមិនត្រូវនឹងកូនសោរបស់វាផ្ទាល់ទេ ដូច្នេះមិនបានបន្ថែមទេ។ សូមស្នើឱ្យគេផ្ញើកូដថ្មីមួយ។",
  "chat.join.paste": "បិទភ្ជាប់ពីក្ដារតម្បៀតខ្ទាស់",
  "chat.join.join": "ចូលរួម",
  "chat.join.public_channel": "ឆានែលសាធារណៈ {name}។ អ្នកណានៅក្បែរក៏អាចអានវាបាន។",
  "chat.join.private_channel": "ឆានែលឯកជន {name}។ {reach}",
  "chat.join.dm_with": "សារផ្ទាល់ជាមួយ {name}។",
  "chat.join.joined_as": "បានចូលរួមជា {name}",
  "chat.join.name_clash_body":
    "អ្នកនៅក្នុង {name} ផ្សេងមួយរួចហើយ។ ឈ្មោះឆានែលគ្រាន់តែជាស្លាកប៉ុណ្ណោះ ដូច្នេះការអញ្ជើញនេះបានបើកឆានែលដាច់ដោយឡែក ហើយឆានែលដែលអ្នកនៅមិនប៉ះពាល់ទេ។",
  "chat.join.paste_hint":
    "តំណ Airhop ចាប់ផ្ដើមដោយ airhop://។ សូមបិទភ្ជាប់តំណនៅទីនេះ ឬពិនិត្យតំណដែលបានបំពេញស្រាប់ពីតំណដែលអ្នកបានចុច។",
  "chat.join.key_note":
    "ការអញ្ជើញចូលឆានែលឯកជនមានភ្ជាប់កូនសោ ដូច្នេះការចូលរួមកើតឡើងភ្លាមៗ ហើយមិនចាំបាច់សុំអ្វីពីអ្នកដទៃទេ។",
  "chat.join.offline_note":
    "ដំណើរការដោយគ្មានអ៊ីនធឺណិត។ ឧបករណ៍នេះអានតំណដោយខ្លួនឯង ហើយឆានែលឈានដល់តាមរបៀបដែលអ្នកបង្កើតវាបានកំណត់។",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "មិនអាចបើកក្រឡានោះបានទេ។ សូមរង់ចាំបន្តិច រួចព្យាយាមម្ដងទៀត។",
  "chat.jump.title": "ទៅកាន់ទីកន្លែង",
  "chat.jump.globe": "ជ្រើសរើសលើផែនដី",
  "chat.jump.globe_note": "បង្វិលទៅកន្លែងណាក៏បាន។ ដំណើរការដោយគ្មានអ៊ីនធឺណិត។",
  "chat.jump.saved": "ទីកន្លែងដែលបានរក្សាទុក",
  "chat.jump.nearby": "នៅក្បែរ",
  "chat.jump.anywhere":
    "បើកឆានែលទីតាំងសាធារណៈនៅកន្លែងណាក៏បាន សូម្បីតែកន្លែងដែលអ្នកមិនបាននៅ។",
  "chat.jump.geohash_note":
    "សូមបញ្ចូល geohash របស់វា។ អ្នកដែលមានទីតាំងស្ថិតក្នុងក្រឡានោះទាំងអស់ ប្រើឆានែលនេះរួមគ្នា។",
  "chat.jump.teleport_note":
    "អ្នកបង្ហាញថានៅពីចម្ងាយ មិនមែននៅក្បែរទេ។ វាឈានដល់តាមអ៊ីនធឺណិតតែប៉ុណ្ណោះ។",
  "chat.jump.level_cell": "ក្រឡា {level}",
  "chat.jump.already_here": "អ្នកនៅទីនេះរួចហើយ។ “ទៅ” បើកឆានែល {name} របស់អ្នក។",
  "chat.jump.dir.n": "ជើង",
  "chat.jump.dir.ne": "ឦសាន",
  "chat.jump.dir.e": "កើត",
  "chat.jump.dir.se": "អាគ្នេយ៍",
  "chat.jump.dir.s": "ត្បូង",
  "chat.jump.dir.sw": "និរតី",
  "chat.jump.dir.w": "លិច",
  "chat.jump.dir.nw": "ពាយព្យ",
  "chat.jump.open_n": "បើកក្រឡាខាងជើង",
  "chat.jump.open_ne": "បើកក្រឡាខាងឦសាន",
  "chat.jump.open_e": "បើកក្រឡាខាងកើត",
  "chat.jump.open_se": "បើកក្រឡាខាងអាគ្នេយ៍",
  "chat.jump.open_s": "បើកក្រឡាខាងត្បូង",
  "chat.jump.open_sw": "បើកក្រឡាខាងនិរតី",
  "chat.jump.open_w": "បើកក្រឡាខាងលិច",
  "chat.jump.open_nw": "បើកក្រឡាខាងពាយព្យ",
  "chat.jump.open_place": "បើក {name}",
  "chat.jump.remove_place": "ដក {name} ចេញពីទីកន្លែងដែលបានរក្សាទុក",
  "chat.jump.go": "ទៅ",
  "chat.jump.how": "ដើម្បីរក geohash៖ បើកឆានែលទីតាំង > ចុចឈ្មោះរបស់វា > ចម្លងវាពីទីនោះ។",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "អូសដើម្បីបង្វិល · ច្បិចដើម្បីពង្រីកបង្រួម · ចុចដើម្បីផ្ដោត",
  "chat.globe.zoom_in": "ពង្រីក ដើម្បីជ្រើសរើសក្រឡា",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "ទៅកាន់ {cell}",
  "chat.globe.larger": "ក្រឡាធំជាង",
  "chat.globe.smaller": "ក្រឡាតូចជាង",
  "chat.globe.label": "ផែនដី, ផ្ដោតលើ {cell}",
  "chat.globe.adjust": "អូសឡើងលើ ឬចុះក្រោម ដើម្បីប្ដូរទំហំក្រឡា",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "មិនអាចទាក់ទងសមាជិកទាំងអស់បានទេ។ សូមព្យាយាមម្ដងទៀតពេលគេនៅក្បែរ។",
  "chat.group.you_were_added": "គេបានបន្ថែមអ្នកទៅ {name}។",
  "chat.timer.you_set_1": "អ្នកបានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 1 ថ្ងៃ",
  "chat.timer.you_set_7": "អ្នកបានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 7 ថ្ងៃ",
  "chat.timer.you_set_30": "អ្នកបានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 30 ថ្ងៃ",
  "chat.timer.you_off": "អ្នកបានបិទសារលុបដោយស្វ័យប្រវត្តិ",
  "chat.timer.you_set_local_1": "អ្នកបានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 1 ថ្ងៃលើទូរស័ព្ទនេះ",
  "chat.timer.you_set_local_7": "អ្នកបានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 7 ថ្ងៃលើទូរស័ព្ទនេះ",
  "chat.timer.you_set_local_30": "អ្នកបានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 30 ថ្ងៃលើទូរស័ព្ទនេះ",
  "chat.timer.you_off_local": "អ្នកបានបិទសារលុបដោយស្វ័យប្រវត្តិលើទូរស័ព្ទនេះ",
  "chat.timer.peer_set_1": "{name} បានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 1 ថ្ងៃ",
  "chat.timer.peer_set_7": "{name} បានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 7 ថ្ងៃ",
  "chat.timer.peer_set_30": "{name} បានកំណត់សារលុបដោយស្វ័យប្រវត្តិជា 30 ថ្ងៃ",
  "chat.timer.peer_off": "{name} បានបិទសារលុបដោយស្វ័យប្រវត្តិ",
  "chat.timer.sheet_shared":
    "សម្រាប់សារដែលផ្ញើចាប់ពីពេលនេះតទៅ លើទូរស័ព្ទទាំងពីរ។ សារនីមួយៗរាប់ថយក្រោយចាប់ពីពេលផ្ញើលើទូរស័ព្ទអ្នកផ្ញើ និងចាប់ពីពេលអានលើកដំបូងលើទូរស័ព្ទម្ខាងទៀត។ មិនអាចការពារការថតអេក្រង់បានទេ។",
  "chat.timer.sheet_pending":
    "បានកំណត់លើទូរស័ព្ទនេះ។ វានឹងទៅដល់ {name} នៅពេលអ្នកតភ្ជាប់គ្នាលើកក្រោយ រួចអនុវត្តលើទូរស័ព្ទទាំងពីរ។",
  "chat.timer.sheet_bitchat":
    "តែលើទូរស័ព្ទនេះប៉ុណ្ណោះ។ កម្មវិធីរបស់ {name} មិនគាំទ្រការកំណត់ម៉ោងរួមទេ។",
  "chat.timer.sheet_local":
    "តែលើទូរស័ព្ទនេះសម្រាប់ពេលនេះ។ បើកម្មវិធីរបស់ {name} គាំទ្រការកំណត់ម៉ោងរួម វានឹងទៅដល់គេនៅពេលអ្នកតភ្ជាប់គ្នាលើកក្រោយ។",
  "chat.group.invited": "អ្នកមានការអញ្ជើញចូល {name}។",
  "chat.group.invited_you": "បានអញ្ជើញអ្នកចូល {name}",
  "chat.group.decline": "បដិសេធ",
  "chat.group.decline_title": "បដិសេធការអញ្ជើញចូល {name} ឬ?",
  "chat.group.decline_body":
    "{name} មិនមែនជាទំនាក់ទំនងរបស់អ្នកទេ។ ទប់ស្កាត់គេផងដែរ នោះអ្នកនឹងលែងទទួលការអញ្ជើញ ឬសារពីគេទៀត។",
  "chat.group.decline_block": "បដិសេធ ហើយទប់ស្កាត់",
  "chat.group.you_were_removed":
    "គេបានដកអ្នកចេញពី {name}។ អ្នកមិនអាចអាន ឬផ្ញើសារនៅទីនេះទៀតទេ។",
  "chat.group.removed_you": "បានដកអ្នកចេញពី {name}",
  "chat.group.add_failed": "មិនអាចបន្ថែមគេបាន",
  "chat.group.add_failed_body":
    "គ្មានអ្វីផ្លាស់ប្ដូរទេ។ មូលហេតុអាចជា៖ គេមិនអាចទាក់ទងបានឥឡូវនេះ ក្រុមពេញ 64 នាក់ហើយ ឬអ្នកមិនមែនជាអ្នកបង្កើតក្រុមនេះ។",
  "chat.group.remove_failed": "មិនអាចដកគេចេញបាន",
  "chat.group.remove_failed_body":
    "គ្មានអ្វីផ្លាស់ប្ដូរទេ។ មានតែអ្នកដែលបង្កើតក្រុមទេ ដែលអាចប្ដូរអ្នកនៅក្នុងក្រុមបាន។",
  "chat.group.leave_creator_body":
    "ចាកចេញពី {name} ឬ? អ្នកបានបង្កើតក្រុមនេះ ហើយមានតែអ្នកបង្កើតទេដែលអាចបន្ថែម ឬដកសមាជិកចេញបាន ដូច្នេះនឹងគ្មាននរណាអាចធ្វើបានទេ បន្ទាប់ពីអ្នកចាកចេញ។ ប្រវត្តិសាររបស់ក្រុមនឹងលុបចេញពីឧបករណ៍នេះ។",
  "chat.group.e2ee": "អ៊ិនគ្រីបពីចុងដល់ចុង។ មានតែសមាជិកទេដែលអាចអានសារបាន។",
  "chat.group.cap":
    "រហូតដល់ 64 នាក់ ដែលអ្នកជ្រើសរើស។ គ្មានតំណអញ្ជើញទេ ដូច្នេះគ្មាននរណាអាចចូលរួមដោយសារគេបញ្ជូនតំណបន្តមកឱ្យបានទេ។",
  "chat.group.reach":
    "សមាជិកក្នុងរង្វង់ប៊្លូធូសទទួលសារដោយផ្ទាល់។ សមាជិកផ្សេងទៀតទទួលតាមអ៊ីនធឺណិតពេលវាបើក ឬពេលគេត្រឡប់មកក្នុងរង្វង់វិញ។",
  "chat.group.members_label": "សមាជិក",
  "chat.group.none_in_range":
    "គ្មាននរណានៅក្នុងរង្វង់ទេ។ សមាជិកត្រូវនៅក្បែរពេលអ្នកបង្កើតក្រុម។",
  "chat.group.create_title": "បង្កើតក្រុម",
  "chat.group.name_placeholder": "ឈ្មោះក្រុម",
  "chat.group.create": "បង្កើត",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "បណ្ដាញសំណាញ់មូលដ្ឋាន · តែប៊្លូធូស",
  "chat.scope.mesh_desc":
    "ឈានដល់ឧបករណ៍ក្នុងរង្វង់ប៊្លូធូស (ប្រហែល 10 ដល់ 100 ម៉ែត្រ)។ មិនត្រូវការអ៊ីនធឺណិតទេ។ ល្អសម្រាប់ការសម្របសម្រួលក្នុងមូលដ្ឋាន។",
  "chat.scope.block": "ប្លុកផ្ទះ · ~100m",
  "chat.scope.block_desc":
    "វិសាលភាពកម្រិតប្លុកផ្ទះ។ សារឆ្លងស្ពានតាមអ៊ីនធឺណិត ដូច្នេះអ្នកប្រើដែលនៅក្បែរ ប៉ុន្តែនៅក្រៅរង្វង់ប៊្លូធូស អាចចូលរួមបាន។",
  "chat.scope.neighborhood": "ភូមិ · ~1km",
  "chat.scope.neighborhood_desc":
    "វិសាលភាពកម្រិតភូមិ។ មានម៉ាស៊ីនមេជួយ ដូច្នេះអាចទាក់ទងអ្នកប្រើទូទាំងតំបន់បាន ទោះគ្មានការតភ្ជាប់ប៊្លូធូសផ្ទាល់ក៏ដោយ។",
  "chat.scope.city": "ទីក្រុង · ~10km",
  "chat.scope.city_desc":
    "ឆានែលទូទាំងទីក្រុង។ ប្រើម៉ាស៊ីនមេអ៊ីនធឺណិតតាមទីតាំងភូមិសាស្ត្រ ដើម្បីឈានដល់អ្នកប្រើទូទាំងតំបន់ទីក្រុង។",
  "chat.scope.province": "ខេត្ត ឬរដ្ឋ · ~100km",
  "chat.scope.province_desc":
    "វិសាលភាពកម្រិតខេត្ត ឬរដ្ឋ។ ឆ្លងស្ពានតាមអ៊ីនធឺណិត ដើម្បីឈានដល់តំបន់រាប់រយគីឡូម៉ែត្រ។",
  "chat.scope.country": "ប្រទេស ឬតំបន់ · ~1000km",
  "chat.scope.country_desc":
    "វិសាលភាពទូទាំងប្រទេស។ អ្នកប្រើ Airhop ឬ bitchat ណាម្នាក់ក្នុងតំបន់នេះ អាចចូលរួម និងអានសារបាន។",
  "chat.transport.bluetooth": "តែប៊្លូធូស",
  "chat.transport.both": "ប៊្លូធូស + អ៊ីនធឺណិត",
  "chat.transport.internet": "តែអ៊ីនធឺណិត",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "ពាក្យបញ្ជា /{cmd}៖ {hint}",
  "chat.cmd.hug_hint": "ផ្ញើការឱបដ៏កក់ក្ដៅ",
  "chat.cmd.slap_hint": "ទះដោយត្រីធំមួយក្បាល",
  "chat.cmd.emote_needs_target": "សូមបញ្ជាក់ឈ្មោះ ឧទាហរណ៍ /{command} @ឈ្មោះ",
  "chat.status.sending": "កំពុងផ្ញើ…",
  "chat.status.undo_send": "បោះបង់ការផ្ញើ",
  "chat.status.undo": "មិនធ្វើវិញ",
  "chat.status.sent": "បានផ្ញើ",
  "chat.status.received": "បានទទួល",
  "chat.status.failed": "បរាជ័យ",
  "chat.status.canceled": "បានបោះបង់",
  "chat.status.waiting": "កំពុងរង់ចាំ",
  "chat.status.sending_short": "កំពុងផ្ញើ",
  "chat.status.receiving": "កំពុងទទួល",
  "chat.thread.not_available": "មិនមាននៅទីនេះ",
  "chat.thread.relay_no_media":
    "ឧបករណ៍បញ្ជូនបន្តនាំសារ ប៉ុន្តែមិនបើកឯកសារភ្ជាប់ ឬសារសំឡេងទេ។",
  "chat.thread.private_channel": "ឆានែលឯកជន",
  "chat.thread.location_channel": "ឆានែលទីតាំង",
  "chat.thread.public_channel": "ឆានែលសាធារណៈ",
  "chat.thread.notices": "ប្រកាសសម្រាប់ឆានែលនេះ",
  "chat.thread.invite": "អញ្ជើញនរណាម្នាក់ចូលឆានែលនេះ",
  "chat.thread.location_off": "ទីតាំងបិទ · ឈានដល់តែអ្នកនៅក្បែរ",
  "chat.thread.not_in_range": "មិននៅក្បែរ។ កំពុងបញ្ជូនតាមអ៊ីនធឺណិត។",
  "chat.thread.not_nearby":
    "មិននៅក្បែរ។ យើងនឹងបញ្ជូនពេលគេត្រឡប់មកក្នុងរង្វង់វិញ ឬមានអ៊ីនធឺណិត។",
  "chat.thread.no_keys": "អ្នកត្រូវនៅក្នុងរង្វង់ប៊្លូធូស ឬស្កេនកូដរបស់គេ ដើម្បីផ្ញើសារទៅគេ។",
  "chat.geo.card_received":
    "{name} បានចែករំលែកទំនាក់ទំនងរបស់គេ។ សូមចែករំលែកទំនាក់ទំនងរបស់អ្នកវិញ ដើម្បីបន្តជជែក បន្ទាប់ពីម្នាក់ក្នុងចំណោមអ្នកទាំងពីរផ្លាស់ទីទៅកន្លែងផ្សេង។",
  "chat.geo.exchange_complete":
    "បានផ្លាស់ប្ដូរទំនាក់ទំនង។ ឥឡូវនេះអ្នកទាំងពីរអាចទាក់ទងគ្នាពីគ្រប់ទីកន្លែង។",
  "chat.geo.keep_person": "រក្សាអ្នកនេះទុក",
  "chat.geo.keep_person_desc":
    "ចែករំលែកទំនាក់ទំនងរបស់អ្នក ដើម្បីបន្តជជែក បន្ទាប់ពីម្នាក់ក្នុងចំណោមអ្នកទាំងពីរផ្លាស់ទីទៅកន្លែងផ្សេង។ គេនឹងដឹងអត្តសញ្ញាណអចិន្ត្រៃយ៍របស់អ្នក។",
  "chat.geo.card_sent": "បានចែករំលែក · កំពុងរង់ចាំរបស់គេ",
  "chat.thread.left_cell":
    "អ្នកបានចាកចេញពីតំបន់នេះ ដូច្នេះគេមិនអាចទាក់ទងអ្នកនៅទីនេះបានទេ។ សូមផ្លាស់ប្ដូរទំនាក់ទំនង ដើម្បីបន្តជជែកពីគ្រប់ទីកន្លែង។",
  "chat.thread.no_route": "មិនអាចទាក់ទងគេបានឥឡូវនេះទេ។ សារនឹងផ្ញើនៅពេលមានផ្លូវ។",
  "chat.thread.empty": "មិនទាន់មានសារ",
  "chat.thread.empty_desc": "ចាប់ផ្ដើមការសន្ទនាដែលបានអ៊ិនគ្រីប។",
  "chat.thread.jump_latest": "ទៅសារចុងក្រោយ",
  "chat.thread.nostr_key": "កូនសោសាធារណៈ Nostr",
  "chat.thread.in_range": "ក្នុងរង្វង់",
  "chat.thread.message": "សារ",
  "chat.thread.message_placeholder": "សារ…",
  "chat.thread.length_full": "សារពេញហើយ",
  "chat.thread.waiting_for": "កំពុងរង់ចាំ {name} ត្រឡប់មកវិញ · {percent}",
  "chat.transfer.progress": "{done} នៃ {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "នៅសល់ {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "អ្នកប្រើ",
  "chat.thread.cancel_transfer": "បោះបង់ {name}",
  "chat.thread.hide_transfer": "លាក់វឌ្ឍនភាព",
  "chat.thread.hide_transfer_hint": "ឯកសារនៅតែមកដល់",
  "chat.thread.bridged": "ឆ្លងស្ពាន",
  "chat.thread.invite_body":
    "ចូលរួមជាមួយខ្ញុំក្នុង {channel} លើ Airhop — សារឯកជនតាមបណ្ដាញសំណាញ់ ដែលដំណើរការបានដោយគ្មានអ៊ីនធឺណិត។",
  "chat.thread.view_info": "មើលព័ត៌មានរបស់ {name}",
  "chat.board.urgent_one": "ប្រកាសបន្ទាន់ពី {author} · {content}",
  "chat.board.urgent_one_anon": "ប្រកាសបន្ទាន់ · {content}",
  "chat.thread.say_something": "និយាយអ្វីមួយក្នុង {channel}។",
  "chat.thread.unconfirmed_since": "មិនទាន់មានការបញ្ជាក់ថាបានទៅដល់ចាប់តាំងពី {date}",
  "chat.thread.no_reach": "គ្មានអ្នកប្រើនៅក្បែរ · មិនទាន់មាននរណាទទួល",
  "chat.thread.channel_needs_internet":
    "អ៊ីនធឺណិតបិទ · ឆានែលនេះឈានដល់តែអ្នកក្នុងរង្វង់ប៊្លូធូស",
  "chat.thread.cell_needs_internet": "អ៊ីនធឺណិតបិទ · ក្រឡានេះអាចទៅដល់តាមអ៊ីនធឺណិតតែប៉ុណ្ណោះ",
  "chat.thread.geo_dm_needs_internet":
    "អ៊ីនធឺណិតបិទ · ការសន្ទនានេះធ្វើឡើងតាមអ៊ីនធឺណិតតែប៉ុណ្ណោះ",
  "chat.thread.via_gateway": "អ៊ីនធឺណិតបិទ · ឧបករណ៍មួយនៅក្បែរកំពុងនាំសារនេះទៅអ៊ីនធឺណិតជំនួសអ្នក",
  "chat.thread.group_queued":
    "មិនទាន់មានសមាជិកក្រុមនេះនៅក្បែរទេ។ វានឹងទៅដល់គេនៅពេលគេនៅក្បែរ។",
  "chat.thread.no_group_key": "អ្នកលែងនៅក្នុងក្រុមនេះហើយ ដូច្នេះមិនអាចផ្ញើសារនេះបានទេ",
  "chat.thread.no_reach_offline":
    "អ៊ីនធឺណិតបិទ ហើយគ្មានអ្នកប្រើនៅក្បែរ · មិនទាន់មាននរណាទទួល",
  "chat.thread.mention": "លើកឈ្មោះ {name}",
  "chat.thread.someone_talking": "{hold}។ {name} កំពុងនិយាយ។",
  "chat.thread.attach_note":
    "វីដេអូ និងឯកសារផ្ញើបានតែក្នុងរង្វង់ប៊្លូធូស។ រូបថត និងសារសំឡេងក៏ទៅដល់ទំនាក់ទំនងតាមអ៊ីនធឺណិតដែរ ពេលអ្នកមានអ៊ីនធឺណិត។",
  "chat.thread.media_securing":
    "កំពុងរៀបចំការអ៊ិនគ្រីបជាមួយគេជាមុនសិន។ សូមរង់ចាំបន្តិច រួចព្យាយាមម្ដងទៀត។",
  "chat.thread.media_unsupported":
    "កម្មវិធីរបស់គេមិនអាចទទួលរូបថត ឬសារសំឡេងដែលបានអ៊ិនគ្រីបទេ ដូច្នេះមិនបានផ្ញើវាទេ។",
  "chat.thread.media_tor": "រូបថត និងសារសំឡេងមិនអាចទៅតាមអ៊ីនធឺណិតបានទេ ពេល Tor បើក។",
  "chat.thread.message_peer": "ផ្ញើសារទៅ {name}",
  "chat.thread.send": "ផ្ញើសារ",
  "chat.thread.group": "ក្រុម",
  "chat.bridge.nearby_only": "តែនៅក្បែរ៖ មិនបញ្ជូនសារនេះតាមស្ពានបណ្ដាញសំណាញ់",
  "chat.bridge.nearby_label": "តែនៅក្បែរ · នៅតែលើប៊្លូធូស",
  "chat.bridge.bridging_label": "កំពុងឆ្លងស្ពានទៅតំបន់ជិតខាង · ចុចសម្រាប់តែនៅក្បែរ",
  "chat.screenshot.you_took": "អ្នកបានថតអេក្រង់",
  "chat.screenshot.you_took_private": "អ្នកបានថតអេក្រង់ · មិនបានជូនដំណឹងនរណា",
  "chat.screenshot.peer_took": "{name} បានថតអេក្រង់",
  "chat.screenshot.notified_dm": "{name} បានទទួលដំណឹងថាអ្នកបានថតអេក្រង់ការសន្ទនានេះ។",
  "chat.screenshot.notified": "អ្នកទាំងអស់ក្នុងឆានែលនេះបានទទួលដំណឹងថាអ្នកបានថតអេក្រង់។",
  "chat.screenshot.not_notified":
    "មិនបានជូនដំណឹងនរណាទេ។ ឆានែលនេះជាសាធារណៈ ដូច្នេះការប្រកាសអំពីការថតអេក្រង់នឹងកត់ត្រាថាអ្នកធ្លាប់នៅទីនេះ។",
  "chat.thread.error": "កំហុស",
  "chat.thread.go_back": "ថយក្រោយ",
  "chat.bubble.via_bridge": "តាមស្ពានបណ្ដាញសំណាញ់",
  "chat.bubble.view_profile": "មើលប្រវត្តិរូបរបស់ {name}",
  "chat.bubble.forwarded": "បានបញ្ជូនបន្ត",
  "chat.bubble.attachment": "ឯកសារភ្ជាប់",
  "chat.bubble.a11y": "{sender}៖ {body}",
  "chat.bubble.a11y_hint": "ចុចពីរដងហើយចុចឱ្យជាប់ ដើម្បីមើលជម្រើសបន្ថែម",
  "chat.bubble.more_options": "ជម្រើសបន្ថែម",
  "chat.bubble.open_link": "បើក {link}",
  "chat.bubble.link_confirm_body":
    "បើកក្នុងកម្មវិធីរុករករបស់អ្នក នៅក្រៅ Airhop។ គេហទំព័រនោះអាចឃើញអាសយដ្ឋាន IP របស់អ្នក។",
  "chat.bubble.link_confirm_open": "បើក",
  "chat.bubble.status_delivered": "បានទៅដល់",
  "chat.bubble.status_read": "បានអាន",
  "chat.bubble.failed_retry": "ការផ្ញើបរាជ័យ។ សូមចុចដើម្បីព្យាយាមម្ដងទៀត។",

  // ---- Chats: message actions and info ----
  "chat.info.title": "ព័ត៌មានសារ",
  "chat.info.delivered_to": "បានទៅដល់ {name}",
  "chat.info.read_by": "{name} បានអាន",
  "chat.info.group_reach_desc": "អាចទាក់ទងបានឥឡូវនេះ មិនមែនជាការបញ្ជាក់ថាបានទៅដល់",
  "chat.info.group_alone": "គ្មានសមាជិកផ្សេងទៀត",
  "chat.info.today_at": "ថ្ងៃនេះ {time}",
  "chat.info.sending": "កំពុងផ្ញើ…",
  "chat.info.failed": "ការផ្ញើបរាជ័យ",
  "chat.info.courier": "មិត្តភក្ដិកំពុងនាំយក",
  "chat.info.courier_desc": "បានប្រគល់ឱ្យបណ្ដាញសំណាញ់ ដើម្បីបញ្ជូនតាមលទ្ធភាព",
  "chat.info.sent": "បានផ្ញើ",
  "chat.info.queued": "កំពុងរង់ចាំផ្ញើ",
  "chat.info.queued_desc": "រក្សាទុកលើទូរស័ព្ទនេះ រហូតដល់មានផ្លូវទៅដល់គេ",
  "chat.info.waiting": "កំពុងរង់ចាំ…",
  "chat.info.reclaimed": "បានយកមកវិញ",
  "chat.info.reclaimed_desc":
    "អ្នកបានយកការបង់ប្រាក់នេះមកកាបូបរបស់អ្នកវិញ ដូច្នេះវានឹងមិនទៅដល់ទេ",
  "chat.action.info": "ព័ត៌មានសារ",
  "chat.action.save_photos": "រក្សាទុកក្នុងរូបថត",
  "chat.action.save_copy": "រក្សាទុកច្បាប់ចម្លង",
  "chat.action.forward": "បញ្ជូនបន្ត",
  "chat.action.select": "ជ្រើសរើស",
  "chat.select.cancel": "បោះបង់ការជ្រើសរើស",
  "chat.action.reply": "ឆ្លើយតប",
  "chat.action.react": "បញ្ចេញអារម្មណ៍ដោយ {emoji}",
  "chat.reply.replying_to": "កំពុងឆ្លើយតប {name}",
  "chat.reply.cancel": "បោះបង់ការឆ្លើយតប",
  "chat.reply.a11y": "ការឆ្លើយតបទៅ {name} ({snippet})៖ {body}",
  "chat.reply.show_quoted": "បង្ហាញសារដែលបានដកស្រង់",
  "chat.reaction.chip": "អារម្មណ៍ {emoji}",
  "chat.preview.reaction": "បានបញ្ចេញអារម្មណ៍ {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "បានចែករំលែកពី bitchat។ Airhop មិនអាចបើកវាបានទេ។",
  "chat.remote_media.tap_load": "ចុចដើម្បីផ្ទុក",
  "chat.remote_media.loading": "កំពុងផ្ទុក…",
  "chat.remote_media.failed": "មិនអាចផ្ទុកបានទេ។ សូមចុចដើម្បីព្យាយាមម្ដងទៀត។",
  "chat.remote_media.internet_off": "អ៊ីនធឺណិតបិទ",
  "chat.remote_media.tor_paused": "ផ្អាកពេល Tor បើក",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "កាមេរ៉ា",
  "chat.attach.camera_desc": "ថតរូប ឬវីដេអូ",
  "chat.attach.camera_desc_photo": "ថតរូប",
  "chat.attach.video": "ថតវីដេអូ",
  "chat.attach.video_desc": "ថតឃ្លីបខ្លី",
  "chat.attach.library": "បណ្ណាល័យរូបថត",
  "chat.attach.library_desc": "ជ្រើសរើសពីបណ្ណាល័យរបស់អ្នក",
  "chat.attach.document": "ឯកសារ",
  "chat.attach.document_desc": "ផ្ញើឯកសារណាមួយ ឬ PDF",
  "chat.attach.voice": "សារសំឡេង",
  "chat.attach.voice_desc": "ថត ហើយផ្ញើសារសំឡេង",
  "chat.attach.ecash": "ផ្ញើ ecash",
  "chat.attach.ecash_desc": "ផ្ញើ sats Cashu ពីកាបូបរបស់អ្នក",
  "chat.attach.location": "ទីតាំង",
  "chat.attach.location_desc": "ផ្ញើកន្លែងដែលអ្នកនៅឥឡូវនេះ",
  "chat.attach.live": "ផ្សាយផ្ទាល់",
  "chat.attach.live_desc": "ផ្សាយកាមេរ៉ារបស់អ្នកទៅអ្នកនៅក្បែរ",
  "chat.attach.title": "ភ្ជាប់",
  "chat.attach.send_anyway": "នៅតែផ្ញើ",
  "chat.attach.bitchat_unopenable": "គេប្រហែលជាមិនអាចបើកវាបាន",
  "chat.attach.bitchat_unopenable_body":
    "{name} ប្រើ bitchat ដែលបង្ហាញរូបថត និងសារសំឡេង ប៉ុន្តែបង្ហាញអ្វីផ្សេងទៀតជាឯកសារដែលវាមិនអាចបើកបាន។ វានឹងទៅដល់ ប៉ុន្តែគេប្រហែលជាមិនអាចមើលវាបានទេ។",
  "chat.attach.file": "ភ្ជាប់ឯកសារ",
  "chat.attach.unavailable": "មិនអាចភ្ជាប់ឯកសារនៅទីនេះ",
  "chat.attach.not_sent": "មិនបានផ្ញើឯកសារភ្ជាប់",
  "chat.attach.empty_file": "ឯកសារនោះទទេ ដូច្នេះគ្មានអ្វីត្រូវផ្ញើទេ។",
  "chat.attach.read_failed": "មានបញ្ហាពេលអានឯកសារនោះ។ សូមសាកល្បងឯកសារផ្សេង។",
  "chat.attach.caption": "បន្ថែមចំណងជើង…",
  "chat.attach.send": "ផ្ញើឯកសារភ្ជាប់",
  "chat.attach.generic": "ឯកសារភ្ជាប់",
  "chat.video_prep.preparing": "កំពុងរៀបចំវីដេអូ",
  "chat.video_prep.retrying": "កំពុងបង្រួមទំហំ",
  "chat.video_prep.waiting": "កំពុងរង់ចាំរៀបចំវីដេអូ",
  "chat.video_prep.cancel": "ឈប់រៀបចំវីដេអូនេះ",
  "chat.video_prep.too_large": "មិនអាចបង្រួមវីដេអូនេះឱ្យតូចល្មមសម្រាប់ផ្ញើបានទេ។",
  "chat.video_prep.unreadable": "មិនអាចបើកវីដេអូនេះបានទេ។ សូមសាកល្បងវីដេអូផ្សេង។",
  "chat.video_prep.failed": "មានបញ្ហាពេលរៀបចំវីដេអូនោះ។ សូមព្យាយាមម្ដងទៀត។",
  "chat.video_prep.interrupted":
    "អ្នកបានចាកចេញពី Airhop មុនពេលវីដេអូរួចរាល់។ សូមសាកល្បងផ្ញើវាម្ដងទៀត។",
  "chat.trim.play": "ចាក់ការមើលជាមុន",
  "chat.trim.pause": "ផ្អាកការមើលជាមុន",
  "chat.trim.start": "ចំណុចចាប់ផ្ដើមឃ្លីប",
  "chat.trim.end": "ចំណុចបញ្ចប់ឃ្លីប",
  "chat.media.view_full": "មើលរូបថតពេញអេក្រង់",
  "chat.media.gone_photo": "រូបថតមិននៅលើឧបករណ៍នេះ",
  "chat.media.gone_video": "វីដេអូមិននៅលើឧបករណ៍នេះ",
  "chat.media.gone_voice": "សារសំឡេងមិននៅលើឧបករណ៍នេះ",
  "chat.media.gone_file": "ឯកសារមិននៅលើឧបករណ៍នេះ",
  "chat.media.gone_note": "បានសម្អាតចេញពីទូរស័ព្ទនេះ ឬមិនបានផ្ទេរមកពីទូរស័ព្ទចាស់របស់អ្នក",
  "chat.media.ask_resend": "សុំម្ដងទៀត",
  "chat.media.resend_draft": "តើអ្នកអាចផ្ញើ {kind} នោះម្ដងទៀតបានទេ?",
  "chat.media.kind_photo": "រូបថត",
  "chat.media.kind_video": "វីដេអូ",
  "chat.media.kind_voice": "សារសំឡេង",
  "chat.media.kind_file": "ឯកសារ",
  "chat.media.pause_voice": "ផ្អាកសារសំឡេង",
  "chat.media.play_voice": "ចាក់សារសំឡេង",
  "chat.media.pause_video": "ផ្អាកវីដេអូ",
  "chat.media.play_video": "ចាក់វីដេអូ",
  "chat.media.voice_back": "ថយក្រោយ 5 វិនាទី",
  "chat.media.voice_forward": "ទៅមុខ 5 វិនាទី",
  "chat.media.image": "រូបភាព",
  "chat.media.tap_load_photo": "ចុចដើម្បីផ្ទុករូបថត",
  "chat.media.tap_load_voice": "ចុចដើម្បីផ្ទុកសារសំឡេង",
  "chat.media.open_document": "បើក {name}",
  "chat.media.document": "ឯកសារ",
  "chat.media.tap_load_video": "ចុចដើម្បីផ្ទុកវីដេអូ",
  "chat.media.video": "វីដេអូ",
  "chat.media.photo": "រូបថត",
  "chat.media.close_photo": "បិទរូបថត",
  "chat.media.save_photo": "រក្សាទុករូបថតក្នុងបណ្ណាល័យរូបថត",
  "chat.media.share_photo": "ចែករំលែករូបថត",
  "chat.media.saved_videos": "បានរក្សាទុកក្នុងវីដេអូរបស់អ្នក",
  "chat.media.saved_photos": "បានរក្សាទុកក្នុងរូបថតរបស់អ្នក",
  "chat.media.not_saved": "មិនបានរក្សាទុក",
  "chat.media.cant_open": "មិនអាចបើកឯកសារបាន",
  "chat.media.no_app": "ឧបករណ៍នេះគ្មានកម្មវិធីសម្រាប់បើក ឬចែករំលែកឯកសារនេះទេ។",
  "chat.media.open_failed":
    "មិនអាចបើកឯកសារបានទេ។ ប្រហែលជាវាបានសម្អាតចេញពីឃ្លាំងសម្ងាត់ហើយ។",
  "media.blocked.nostr_only":
    "អ្នកស្គាល់មនុស្សនេះតាមរយៈម៉ាស៊ីនមេតែប៉ុណ្ណោះ។ មានតែអត្ថបទប៉ុណ្ណោះ។ រូបថត ឯកសារ និងសារសំឡេងត្រូវការប៊្លូធូស។",
  "media.blocked.private_channel":
    "ឯកសារភ្ជាប់ដែលផ្សាយទៅទូទៅមានហត្ថលេខា ប៉ុន្តែមិនបានអ៊ិនគ្រីបទេ ដូច្នេះការផ្ញើវាទៅឆានែលឯកជននឹងបង្ហាញវាដោយគ្មានការអ៊ិនគ្រីប ខណៈអត្ថបទនៅទីនេះនៅតែបានអ៊ិនគ្រីប។",
  "media.blocked.private_group":
    "ឯកសារភ្ជាប់ដែលផ្សាយទៅទូទៅមានហត្ថលេខា ប៉ុន្តែមិនបានអ៊ិនគ្រីបទេ ដូច្នេះការផ្ញើវាទៅក្រុមឯកជននឹងបង្ហាញវាដោយគ្មានការអ៊ិនគ្រីប ខណៈអត្ថបទនៅទីនេះនៅតែបានអ៊ិនគ្រីប។",
  "media.blocked.group_voice":
    "សំឡេងផ្ទាល់ទៅដល់សមាជិកក្រុមក្នុងរង្វង់ប៊្លូធូស។ ឥឡូវនេះគ្មានសមាជិកក្រុមនេះនៅក្នុងរង្វង់ទេ។ សារសំឡេងទៅក្រុមត្រូវការអ៊ីនធឺណិត។",
  "media.blocked.group_voice_tor":
    "សំឡេងផ្ទាល់ទៅដល់សមាជិកក្រុមក្នុងរង្វង់ប៊្លូធូស។ ឥឡូវនេះគ្មានសមាជិកក្រុមនេះនៅក្នុងរង្វង់ទេ។ សារសំឡេងមិនអាចទៅតាមអ៊ីនធឺណិតបានទេ ពេល Tor បើក។",
  "media.blocked.group_voice_off":
    "ការនិយាយក្នុងក្រុមប្រើសំឡេងផ្ទាល់ ដែលកំពុងបិទ។ សូមបើកវាក្នុងការកំណត់ ដើម្បីទៅដល់សមាជិកក្នុងរង្វង់ប៊្លូធូស។",
  "media.blocked.location_channel":
    "ឆានែលទីតាំងទៅដល់មនុស្សតាមអ៊ីនធឺណិត ប៉ុន្តែរូបថត ឯកសារ និងសារសំឡេងធ្វើដំណើរតាមប៊្លូធូស ដូច្នេះវានឹងមិនទៅដល់ឡើយ។",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "បានចែករំលែកទីតាំង",
  "chat.location.received_summary": "បានចែករំលែកទីតាំងរបស់គេ",
  "chat.location.title": "ទីតាំង",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "បើកក្នុងផែនទី",
  "chat.location.no_forward": "មិនបញ្ជូនបន្តទីតាំង",
  "chat.location.no_forward_body":
    "ទីតាំងមួយផ្ញើទៅមនុស្សតែម្នាក់។ បើអ្នកចង់ឱ្យអ្នកផ្សេងមានវា សូមចែករំលែកទីតាំងរបស់អ្នកផ្ទាល់ជំនួសវិញ។",
  "chat.location.no_fix": "សូមអនុញ្ញាតទីតាំង ដើម្បីមើលថាវានៅឆ្ងាយប៉ុណ្ណា",
  "chat.location.send_title": "ផ្ញើទីតាំងរបស់អ្នក",
  "chat.location.send_body":
    "{name} នឹងឃើញចំណុចមួយ៖ កន្លែងដែលអ្នកនៅឥឡូវនេះ។ វាមិនធ្វើបច្ចុប្បន្នភាពជាបន្តបន្ទាប់ទេ។",
  "chat.location.send": "ផ្ញើទីតាំង",
  "chat.location.finding": "កំពុងស្វែងរកទីតាំងរបស់អ្នក…",
  "chat.location.no_location": "មិនអាចរកទីតាំងរបស់អ្នកបាន",
  "chat.location.no_location_body":
    "សូមអនុញ្ញាតការចូលប្រើទីតាំង ហើយប្រាកដថាសេវាទីតាំងបើក រួចព្យាយាមម្ដងទៀត។",
  "chat.location.not_delivered": "មិនអាចផ្ញើទីតាំងរបស់អ្នកបាន",
  "chat.location.not_delivered_body":
    "ទីតាំងមានតម្លៃផ្ញើតែពេលវានៅថ្មី ដូច្នេះមិនដាក់វាក្នុងជួររង់ចាំសម្រាប់ពេលក្រោយទេ។ សូមព្យាយាមម្ដងទៀតពេលអាចទាក់ទង {name} បាន។",
  "chat.location.direction.n": "ខាងជើង",
  "chat.location.direction.ne": "ខាងឦសាន",
  "chat.location.direction.e": "ខាងកើត",
  "chat.location.direction.se": "ខាងអាគ្នេយ៍",
  "chat.location.direction.s": "ខាងត្បូង",
  "chat.location.direction.sw": "ខាងនិរតី",
  "chat.location.direction.w": "ខាងលិច",
  "chat.location.direction.nw": "ខាងពាយព្យ",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "បានរោទ៍",
  "chat.ring.received_summary": "បានរោទ៍ដល់អ្នក",
  "chat.ring.alert.title": "{sender} កំពុងរោទ៍ដល់អ្នក",
  "chat.ring.alert.body": "ពិនិត្យសាររបស់អ្នក",
  "chat.ring.alert.open": "បើក",
  "chat.ring.alert.snooze": "ពន្យារពេល 1 ម៉ោង",
  "chat.ring.sent_snoozed": "បានរោទ៍ · គេបានពន្យារពេល",
  "chat.ring.sent_too_soon": "បានរោទ៍ · ឆាប់ពេក",
  "chat.ring.sent_not_allowed": "បានរោទ៍ · មិនអនុញ្ញាត",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "មិនអាចផ្ញើសារសំឡេងនៅទីនេះ",
  "chat.voice.hold_live": "ចុចជាប់ដើម្បីនិយាយផ្ទាល់",
  "chat.voice.hold_record": "ចុចជាប់ដើម្បីថតសារសំឡេង",
  "chat.voice.cancel_recording": "បោះបង់ការថត",
  "chat.voice.slide_cancel": "អូសដើម្បីបោះបង់",
  "chat.voice.release_cancel": "លែងដើម្បីបោះបង់",
  "chat.voice.a11y_toggle": "ចុចពីរដងដើម្បីចាប់ផ្ដើម ឬឈប់និយាយ។",
  "chat.voice.limit_reached": "ដល់ដែនកំណត់ពីរនាទីហើយ លែងដើម្បីផ្ញើ",
  "chat.voice.limit_sent": "ដល់ដែនកំណត់ពីរនាទីហើយ បានផ្ញើសារ",
  "chat.voice.stop_send": "ឈប់ថត ហើយផ្ញើ",
  "chat.voice.not_recorded": "មិនបានថតសារសំឡេង",
  "chat.video_note.hold": "ចុចជាប់ដើម្បីថតសារវីដេអូ",
  "chat.video_note.a11y_toggle": "ចុចពីរដងដើម្បីចាប់ផ្ដើម ឬឈប់ថត។",
  "chat.video_note.not_recorded": "មិនបានថតសារវីដេអូ",
  "chat.video_note.limit_sent": "អស់ពេលហើយ បានផ្ញើសារវីដេអូ",
  "chat.video_note.a11y": "សារវីដេអូ, ចុចពីរដងដើម្បីបើកសំឡេង",
  "chat.video_note.sound_on": "បើកសំឡេង",
  "chat.video_note.sound_off": "បិទសំឡេង",
  "chat.live_video.preview": "វីដេអូផ្ទាល់",
  "chat.live_video.badge": "ផ្ទាល់",
  "chat.live_video.reconnecting": "កំពុងតភ្ជាប់ឡើងវិញ…",
  "chat.live_video.a11y": "{name} កំពុងផ្សាយផ្ទាល់។ ចុចពីរដងដើម្បីមើល។",
  "chat.live_video.live_from": "{name} កំពុងផ្សាយផ្ទាល់",
  "chat.live_video.sound": "សំឡេង",
  "chat.live_video.ended": "ការផ្សាយបានបញ្ចប់",
  "chat.live_video.title": "វីដេអូផ្ទាល់",
  "chat.live_video.go_live": "ផ្សាយផ្ទាល់",
  "chat.live_video.end": "បញ្ចប់",
  "chat.live_video.ending": "កំពុងបញ្ចប់…",
  "chat.live_video.end_title": "បញ្ចប់វីដេអូផ្ទាល់ឬ?",
  "chat.live_video.end_body":
    "ការបញ្ចប់រក្សាទុកការថតក្នុងការជជែកនេះ។ ការបោះចោលប្រាប់អ្នកមើលទាំងអស់ឱ្យលុបវាចោល។",
  "chat.live_video.discard": "បោះចោល",
  "chat.live_video.keep": "បន្តផ្សាយ",
  "chat.live_video.audience_room": "អ្នកទាំងអស់ក្នុងរង្វង់ប៊្លូធូសអាចមើលបាន។",
  "chat.live_video.audience_dm": "មានតែ {name} ទេដែលអាចមើលបាន។",
  "chat.live_video.nobody": "ឥឡូវនេះគ្មាននរណានៅក្នុងរង្វង់ដើម្បីមើលទេ។",
  "chat.live_video.signal_good": "ដំណើរការល្អ",
  "chat.live_video.signal_weak": "កំពុងយឺត",
  "chat.live_video.signal_poor": "យឺតពេកសម្រាប់វីដេអូ កំពុងផ្ញើតែសំឡេង",
  "chat.live_video.mic": "មីក្រូហ្វូន",
  "chat.live_video.no_sound": "គ្មានសំឡេង",
  "chat.live_video.flip": "ប្ដូរកាមេរ៉ា",
  "chat.live_video.camera_lost": "កាមេរ៉ាបានឈប់ ដូច្នេះការផ្សាយបានបញ្ចប់",
  "chat.live_video.failed": "មិនអាចផ្សាយផ្ទាល់បាន",
  "chat.live_video.kept_here":
    "វែងពេកក្នុងការផ្ញើជាឯកសារ។ អ្នកដែលបានមើលម្នាក់ៗរក្សាច្បាប់ចម្លងរបស់ខ្លួន។",
  "chat.voice.lift_lock": "អូសឡើងលើ ដើម្បីថតដោយមិនបាច់ចុចជាប់",
  "chat.voice.live_speaking": "{name} កំពុងនិយាយ",
  "chat.voice.live_ended": "បានបញ្ចប់",
  "chat.voice.live_stopped": "សំឡេងផ្ទាល់បានបញ្ចប់",
  "voice.unavailable": "សំឡេងផ្ទាល់មិនអាចប្រើបាន",
  "voice.recording_stopped": "ការថតបានឈប់",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "ការចូលប្រើកាមេរ៉ា",
  "chat.perm.camera_purpose": "ថតរូបដើម្បីផ្ញើ",
  "chat.perm.photo_label": "ការចូលប្រើរូបថត",
  "chat.perm.photo_purpose": "ជ្រើសរើសរូបថត ឬវីដេអូដើម្បីផ្ញើ",
  "chat.perm.photo_save_purpose": "រក្សាទុកវាក្នុងរូបថតរបស់អ្នក",
  "chat.perm.mic_label": "ការចូលប្រើមីក្រូហ្វូន",
  "chat.perm.mic_live_purpose": "និយាយជាមួយអ្នកនៅក្បែរ",
  "chat.perm.mic_note_purpose": "ថតសារសំឡេង",
  "chat.perm.video_note_purpose": "ថតសារវីដេអូ",
  "chat.perm.live_video_purpose": "ផ្សាយផ្ទាល់",
  "chat.perm.recording_stopped": "ការថតបានឈប់",
  "chat.perm.record_failed": "មិនអាចចាប់ផ្ដើមថតបានទេ។ សូមពិនិត្យការអនុញ្ញាតមីក្រូហ្វូន។",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "បានទទួលយក",
  "chat.ecash.reclaimed": "បានយកមកវិញ",
  "chat.ecash.locked": "ចាក់សោសម្រាប់អ្នកផ្សេង",
  "chat.ecash.claiming": "កំពុងទទួលយក…",
  "chat.ecash.claim": "ទទួលយក",
  "chat.ecash.claim_amount": "ទទួលយក {amount} {unit}",
  "chat.ecash.already_claimed": "បានទទួលយករួចហើយ",
  "chat.ecash.already_claimed_body":
    "អ្វីៗទាំងអស់ក្នុងថូខឹននេះមាននៅក្នុងកាបូបរបស់អ្នករួចហើយ ដូច្នេះមិនបានបន្ថែមអ្វីទេ។",

  // ---- Chats: channel info ----
  "chat.info.about": "អំពី",
  "chat.info.group_desc": "ក្រុមឯកជន។ មានតែសមាជិកទេដែលអាចអានវាបាន តាមប៊្លូធូស ឬអ៊ីនធឺណិត។",
  "chat.info.teleported_desc":
    "ឆានែលទីតាំងសាធារណៈសម្រាប់ក្រឡា geohash នេះ។ អ្នកណាក៏ដោយក្នុងក្រឡានេះ ទោះប្រើ Airhop ឬ bitchat ប្រើវារួមគ្នាតាមអ៊ីនធឺណិត។ អ្នកនៅពីចម្ងាយ មិនមែននៅទីនេះផ្ទាល់ទេ។",
  "chat.info.custom_desc":
    "ឆានែលផ្ទាល់ខ្លួន។ អ្នកណាដែលដឹងឈ្មោះអាចចូលរួមពីឧបករណ៍ Airhop ឬ bitchat ណាមួយ។",
  "chat.info.private_e2ee": "ឯកជន · អ៊ិនគ្រីបពីចុងដល់ចុង",
  "chat.info.public_plain": "សាធារណៈ · មិនបានអ៊ិនគ្រីប",
  "chat.info.teleport_privacy":
    "កន្លែងដែលអ្នកចូលពីចម្ងាយ។ វាទៅដល់អ្នកទាំងអស់ក្នុងក្រឡានេះតាមអ៊ីនធឺណិត ហើយមិនទៅដល់នរណាក្នុងរង្វង់ប៊្លូធូសទេ។",
  "chat.info.location_off_privacy":
    "ទីតាំងបិទ ដូច្នេះឆានែលនេះទៅដល់ឧបករណ៍នៅក្បែរតាមប៊្លូធូសតែប៉ុណ្ណោះ។ សូមបើកទីតាំង ដើម្បីទៅដល់ក្រឡាតំបន់របស់វាតាមអ៊ីនធឺណិត។",
  "chat.info.invite_privacy":
    "មានតែអ្នកដែលអ្នកអញ្ជើញតាមតំណទេដែលអាចអានវាបាន។ វានៅលាក់ពីអ្នកផ្សេងទាំងអស់ សូម្បីតែអ្នកប្រើនៅក្បែរ។",
  "chat.info.public_privacy":
    "អ្នកណាដែលចូលរួមអាចអានសារទាំងអស់។ សូមប្រើសារផ្ទាល់សម្រាប់ការសន្ទនាឯកជន។ សារផ្ទាល់អ៊ិនគ្រីបពីចុងដល់ចុង។",
  "chat.info.remove_member": "ដកសមាជិកចេញ",
  "chat.info.remove_member_body":
    "ដក {name} ចេញពីក្រុមឬ? កូនសោក្រុមនឹងប្ដូរ ដូច្នេះគេមិនអាចអានសារថ្មីទៀតទេ។",
  "chat.info.message_member": "ផ្ញើសារទៅ {name}",
  "chat.info.remove_member_a11y": "ដក {name} ចេញ",
  "chat.info.no_addable":
    "គ្មានអ្នកប្រើដែលអាចទាក់ទងបានដើម្បីបន្ថែមទេ។ សមាជិកត្រូវនៅក្បែរ។",
  "chat.info.teleported_tag": "{level}  ·  ពីចម្ងាយ",
  "chat.info.active": "សកម្ម",
  "chat.info.members": "សមាជិក",
  "chat.info.bookmark": "ចំណាំកន្លែងនេះ",
  "chat.info.remove_bookmark": "ដកចំណាំចេញ",
  "chat.info.default_notice":
    "មិនអាចចាកចេញពីឆានែលលំនាំដើមបានទេ។ វាជាផ្នែកមួយនៃពិធីការបណ្ដាញសំណាញ់ Airhop។",
  "chat.info.custom_channel": "ឆានែលផ្ទាល់ខ្លួន",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "ចម្លង geohash",
  "chat.info.relays": "ម៉ាស៊ីនមេ",
  "chat.info.show_relays": "បង្ហាញម៉ាស៊ីនមេដែលកំពុងនាំឆានែលនេះ",
  "chat.info.relay_custom": "ផ្ទាល់ខ្លួន",
  "chat.info.relays_none": "គ្មាន។ ក្រឡានេះប្រើតែប៊្លូធូសសម្រាប់ពេលនេះ។",
  "chat.info.search_members": "ស្វែងរកសមាជិក",
  "chat.info.search_members_placeholder": "ស្វែងរកសមាជិក…",
  "chat.info.teleported": "ពីចម្ងាយ",
  "chat.info.creator": "អ្នកបង្កើត",
  "chat.info.no_matches": "គ្មានលទ្ធផល",
  "chat.info.no_one_here": "មិនទាន់មាននរណានៅទីនេះ",
  "chat.info.add_members": "បន្ថែមសមាជិក",
  "chat.info.add_selected": "បន្ថែមសមាជិកដែលបានជ្រើសរើស",
  "chat.info.add": "បន្ថែម",
  "chat.info.leave_group": "ចាកចេញពីក្រុម",
  "chat.info.leave_channel": "ចាកចេញពីឆានែល",
  "chat.info.leave": "ចាកចេញ",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "ជជែកតាំងពី {date}",
  "chat.contact.verified_since": "បានផ្ទៀងផ្ទាត់តាំងពី {date}",
  "chat.contact.anonymous": "អនាមិក",
  "chat.contact.anonymous_desc":
    "នាមប្រឌិត geohash ដែលគ្មានអត្តសញ្ញាណយូរអង្វែងសម្រាប់ផ្ទៀងផ្ទាត់",
  "chat.contact.verified": "បានផ្ទៀងផ្ទាត់",
  "chat.contact.verified_desc": "បានស្កេនកូដ QR របស់គេ",
  "chat.contact.verified_desc_compared": "បានប្រៀបធៀបកូដជាមួយគេ",
  "chat.contact.not_verified": "មិនទាន់ផ្ទៀងផ្ទាត់",
  "chat.contact.not_verified_desc":
    "ស្កេនកូដរបស់គេ ឬប្រៀបធៀបកូដតាមការហៅទូរស័ព្ទ ដើម្បីបញ្ជាក់ថាពិតជាគេមែន",
  "chat.contact.e2ee": "អ៊ិនគ្រីបពីចុងដល់ចុង",
  "chat.contact.e2ee_nostr": "រុំកញ្ចប់តាម NIP-17 ដូច្នេះម៉ាស៊ីនមេមិនអាចអានបាន",
  "chat.contact.e2ee_mesh": "Noise XX បូក Double Ratchet រវាងឧបករណ៍ Airhop",
  "chat.contact.copy_nostr": "ចម្លងកូនសោសាធារណៈ Nostr",
  "chat.contact.nostr_key": "កូនសោសាធារណៈ Nostr",
  "chat.contact.cell_key_note":
    "កូនសោនេះជារបស់តំបន់ដែលអ្នកបានជួបគ្នា។ វាប្ដូរបើម្នាក់ក្នុងចំណោមអ្នកទាំងពីរផ្លាស់ទី ហើយការសន្ទនាក៏ឈប់ជាមួយវាដែរ។ សូមផ្លាស់ប្ដូរទំនាក់ទំនង ដើម្បីបន្តជជែកពីគ្រប់ទីកន្លែង។",
  "chat.contact.peer_name": "ឈ្មោះអ្នកប្រើ",
  "chat.contact.peer_id": "លេខសម្គាល់អ្នកប្រើ",
  "chat.contact.rename": "ប្ដូរឈ្មោះ",
  "chat.contact.rename_needs_contact":
    "អ្នកអាចប្ដូរឈ្មោះមនុស្សដែលអ្នកមានកូនសោរបស់គេ។ សូមផ្លាស់ប្ដូរទំនាក់ទំនងជាមុនសិន បន្ទាប់មកវានឹងក្លាយជាឈ្មោះដែលមានតែអ្នកទេដែលឃើញ។",
  "chat.contact.rename_needs_keys":
    "មិនទាន់មានកូនសោសម្រាប់ទំនាក់ទំនងនេះទេ។ សូមផ្ញើសារទៅគេ ឬស្កេនកូដរបស់គេ នោះអ្នកអាចដាក់ឈ្មោះឱ្យគេដែលមានតែអ្នកទេដែលឃើញ។",
  "chat.contact.renamed_by_you": "ឈ្មោះដែលអ្នកដាក់ឱ្យគេ",
  "chat.contact.copy_peer_id": "ចម្លងលេខសម្គាល់អ្នកប្រើ",
  "chat.contact.verify": "ផ្ទៀងផ្ទាត់ទំនាក់ទំនង",
  "chat.contact.allow_ring": "អនុញ្ញាតការរោទ៍",
  "chat.contact.allow_ring_desc":
    "អនុញ្ញាតឱ្យគេរោទ៍ទូរស័ព្ទរបស់អ្នក ដើម្បីទាក់ទាញការចាប់អារម្មណ៍ ទោះបីការសន្ទនានេះបិទសំឡេងក៏ដោយ។ មុខងារស្ងាត់ និង “កុំរំខាន” នៅតែមានប្រសិទ្ធភាព។",
  "chat.contact.allow_ring_needs_keys":
    "មិនទាន់មានកូនសោសម្រាប់ទំនាក់ទំនងនេះទេ។ សូមផ្ញើសារទៅគេ ឬស្កេនកូដរបស់គេ ដើម្បីអនុញ្ញាតឱ្យគេរោទ៍ដល់អ្នក។",
  "chat.contact.allow_ring_master_off":
    "គ្មាននរណាអាចរោទ៍ទូរស័ព្ទរបស់អ្នកបានទេ រហូតដល់អ្នកបើក {setting} ក្នុងការកំណត់។",
  "chat.contact.ring_action": "រោទ៍",
  "chat.contact.ringing": "កំពុងរោទ៍…",
  "chat.contact.ring_hint_nearby": "ការរោទ៍ដំណើរការតែពេលគេនៅក្បែរ",
  "chat.contact.ring_hint_not_allowed": "គេមិនបានអនុញ្ញាតឱ្យអ្នករោទ៍ដល់គេ",
  "chat.contact.ring_hint_snoozed": "គេបានពន្យារពេលការរោទ៍សម្រាប់ពេលនេះ",
  "chat.contact.ring_hint_too_soon": "ទើបតែរោទ៍ដល់គេមុននេះបន្តិច",
  "chat.contact.ring_hint_again_in": "អាចរោទ៍ម្ដងទៀតក្នុង {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "ប្រកាស",
  "chat.notices.post_area": "ដាក់ប្រកាសទៅតំបន់នេះ",
  "chat.notices.post_mesh": "ដាក់ប្រកាសទៅបណ្ដាញសំណាញ់",
  "chat.notices.mark_urgent": "សម្គាល់ថាបន្ទាន់",
  "chat.notices.post": "ដាក់ប្រកាស",
  "chat.notices.post_short": "ប្រកាស",
  "chat.notices.delete": "លុបប្រកាស",
  "chat.notices.delete_title": "លុបប្រកាសនេះឬ?",
  "chat.notices.delete_body":
    "អ្នកដែលមានប្រកាសនេះទាំងអស់នឹងទទួលសំណើឱ្យលុបវា។ អ្នកមិនអាចត្រឡប់ការនេះវិញបានទេ។",
  "chat.notices.permanent": "អចិន្ត្រៃយ៍",
  "chat.notices.fades_soon": "នឹងបាត់ឆាប់ៗ",
  "chat.notices.1_hour": "1 ម៉ោង",
  "chat.notices.6_hours": "6 ម៉ោង",
  "chat.notices.24_hours": "24 ម៉ោង",
  "chat.notices.7_days": "7 ថ្ងៃ",
  "chat.notices.fading": "កំពុងបាត់",
  "chat.notices.scope_geo": "ទីតាំង",
  "chat.notices.scope_mesh": "សំណាញ់",
  "chat.notices.urgent_short": "បន្ទាន់",
  "chat.notices.permanent_warning":
    "មិនដែលបាត់ទេ។ ជាសាធារណៈ និងភ្ជាប់នឹងតំបន់នេះ ហើយអ្នកមិនអាចដកវាវិញបានទេ។",
  "chat.notices.none":
    "មិនទាន់មានប្រកាសទេ។ សូមដាក់ប្រកាសមួយ ដើម្បីឱ្យវានៅទីនេះសម្រាប់អ្នកដទៃ។",

  // ---- Chats: search results ----
  "chat.search.photos": "រូបថត",
  "chat.search.videos": "វីដេអូ",
  "chat.search.audio": "សំឡេង",
  "chat.search.documents": "ឯកសារ",
  "chat.search.links": "តំណ",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "ត្រងតាម {filter}",
  "chat.search.no_photos": "មិនទាន់មានរូបថត",
  "chat.search.no_videos": "មិនទាន់មានវីដេអូ",
  "chat.search.no_audio": "មិនទាន់មានសំឡេង",
  "chat.search.no_documents": "មិនទាន់មានឯកសារ",
  "chat.search.no_links": "មិនទាន់មានតំណ",
  "chat.search.no_ecash": "មិនទាន់មាន ecash",
  "chat.search.no_photos_matching": "គ្មានរូបថតដែលត្រូវនឹង “{query}”",
  "chat.search.no_videos_matching": "គ្មានវីដេអូដែលត្រូវនឹង “{query}”",
  "chat.search.no_audio_matching": "គ្មានសំឡេងដែលត្រូវនឹង “{query}”",
  "chat.search.no_documents_matching": "គ្មានឯកសារដែលត្រូវនឹង “{query}”",
  "chat.search.no_links_matching": "គ្មានតំណដែលត្រូវនឹង “{query}”",
  "chat.search.no_ecash_matching": "គ្មាន ecash ដែលត្រូវនឹង “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} ពី {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} ដែលអ្នកបានផ្ញើ",
  "chat.search.section_chats": "ការជជែក",
  "chat.search.section_messages": "សារ",
  "chat.search.section_notices": "ប្រកាស",
  "chat.search.hint": "ស្វែងរកសារ និងការជជែក ឬជ្រើសរើសតម្រងខាងលើ។",
  "chat.search.no_results": "គ្មានលទ្ធផលសម្រាប់ “{query}”",
  "chat.search.open_chat": "បើក {name}",
  "chat.search.message_a11y": "{chat}, សារពី {sender}៖ {snippet}",
  "chat.search.message_mine_a11y": "{chat}, សាររបស់អ្នក៖ {snippet}",
  "chat.search.notice_a11y": "ប្រកាសក្នុង {chat} ពី {author}៖ {snippet}",
  "chat.search.urgent": "បន្ទាន់ ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "សម្គាល់ទាំងអស់ថាបានអាន",
  "chat.notif.clear_list": "សម្អាតបញ្ជី",
  "chat.notif.title": "ការជូនដំណឹង",
  "chat.notif.clear_short": "សម្អាត",
  "chat.notif.close": "បិទការជូនដំណឹង",
  "chat.notif.none": "មិនទាន់មានការជូនដំណឹង",
  "chat.notif.none_desc":
    "សារ ការលើកឈ្មោះ និងប្រកាសពីឆានែល និងការជជែករបស់អ្នក បង្ហាញនៅទីនេះ។",
  "chat.notif.new": "ថ្មី",
  "chat.notif.notice_in": "ប្រកាសក្នុង {channel}",
  "chat.notif.in_room": "ក្នុង {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "បញ្ជូនបន្តទៅ…",
  "chat.forward.to": "បញ្ជូនបន្តទៅ {name}",
  "chat.forward.cant_send_here": "មិនអាចបញ្ជូនបន្តនៅទីនេះ",
  "chat.forward.cant_send_to": "មិនអាចបញ្ជូនបន្តទៅ {name}",
  "chat.forward.too_long_for_dm":
    "វែងពេកសម្រាប់សារផ្ទាល់។ សូមបញ្ជូនបន្តវាទៅឆានែល ឬក្រុមជំនួសវិញ។",
  "chat.forward.too_long_for_public":
    "វែងពេកសម្រាប់បន្ទប់សាធារណៈ ដែលវានឹងត្រូវលាក់ជាសារឥតបានការ។ សូមបញ្ជូនបន្តវាទៅក្រុមជំនួសវិញ។",
  "chat.forward.channels": "ឆានែល",
  "chat.forward.groups": "ក្រុម",
  "chat.forward.locations": "ទីតាំង",
  "chat.forward.dms": "សារផ្ទាល់",
  "chat.forward.none": "មិនទាន់មានការជជែកផ្សេងទៀត",
  "chat.forward.app_row": "មិនបញ្ជូនបន្ត",
  "chat.forward.app_row_body":
    "បន្ទាត់នេះមកពី Airhop មិនមែនពីមនុស្សទេ ដូច្នេះគ្មានអ្វីត្រូវបញ្ជូនបន្តទេ។",
  "chat.forward.has_ecash":
    "សារនេះមាន ecash ហើយអ្នកដែលទទួលយកមុនគេបានលុយនោះ ដូច្នេះមិនបញ្ជូនបន្តវាទេ។",
  "chat.forward.public_title": "បញ្ជូនបន្តទៅ {name} ឬ?",
  "chat.forward.public_mesh_body":
    "អ្នកណានៅក្បែរក៏អាចអានវានៅទីនោះបាន ហើយមិនអាចដកវាវិញបានទេ។",
  "chat.forward.public_geo_body":
    "អ្នកណាក្នុងតំបន់នេះក៏អាចអានវានៅទីនោះបាន រួមទាំងលើម៉ាស៊ីនមេអ៊ីនធឺណិតសាធារណៈ ហើយមិនអាចដកវាវិញបានទេ។",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "កំពុងចាប់ផ្ដើមបណ្ដាញសំណាញ់…",
  "mesh.banner.no_bluetooth": "ឧបករណ៍នេះគ្មានប៊្លូធូស · តែអ៊ីនធឺណិត",
  "mesh.banner.bluetooth_off": "ប៊្លូធូសបិទ · បណ្ដាញសំណាញ់មិនដំណើរការ",
  "mesh.banner.bluetooth_off_wifi": "ប៊្លូធូសបិទ · បណ្ដាញសំណាញ់ដំណើរការតាមវ៉ាយហ្វាយ",
  "mesh.banner.permission_needed": "ត្រូវការការអនុញ្ញាតប៊្លូធូស",
  "mesh.banner.blocked": "មិនអនុញ្ញាតប៊្លូធូស · សូមអនុញ្ញាតក្នុងការកំណត់",
  "mesh.banner.advertising_unsupported":
    "ទូរស័ព្ទនេះអាចឃើញអ្នកដទៃ ប៉ុន្តែអ្នកដទៃមិនអាចរកឃើញវាទេ",
  "mesh.banner.paused": "បណ្ដាញសំណាញ់ផ្អាក · អ្នកមិននៅ",
  "mesh.banner.location_off": "ទីតាំងបិទ · ឆានែលទីតាំងទៅដល់តែអ្នកនៅក្បែរ",
  "mesh.banner.battery_saver": "សន្សំថ្ម · ស្កេនតិចជាងមុន",
  "mesh.banner.wipe_incomplete":
    "ការលុបសម្អាតមិនពេញលេញ · ទិន្នន័យខ្លះអាចនៅសល់ ពេលបើកឡើងវិញ វានឹងព្យាយាមម្ដងទៀត",
  "mesh.banner.identity_elsewhere":
    "អត្តសញ្ញាណរបស់អ្នកក៏នៅលើទូរស័ព្ទមួយទៀតដែរ · សូមលុបសម្អាតទូរស័ព្ទដែលអ្នកមិនប្រើ",
  "mesh.banner.wifi_off": "វ៉ាយហ្វាយបិទ · ឯកសារធំផ្ញើយឺតជាង",
  "mesh.banner.clock_skew":
    "នាឡិការបស់ទូរស័ព្ទនេះខុស · សូមកំណត់កាលបរិច្ឆេទ និងម៉ោងឱ្យស្វ័យប្រវត្តិ",
  "mesh.banner.internet_off": "អ៊ីនធឺណិតបិទ · តែប៊្លូធូស",
  "mesh.banner.relaying": "គ្មានអ្នកប្រើនៅក្បែរ · កំពុងបញ្ជូនសារតាម Nostr",
  "mesh.banner.tor": "Tor បើក · ចរាចរណ៍អ៊ីនធឺណិតឆ្លងកាត់ Tor",
  "mesh.banner.tor_starting": "កំពុងចាប់ផ្ដើម Tor · កំពុងតភ្ជាប់",
  "mesh.banner.tor_blocked": "Tor មិនអាចតភ្ជាប់បាន · បណ្ដាញសំណាញ់នៅតែដំណើរការ",
  "mesh.banner.gateway": "ច្រកអ៊ីនធឺណិតបើក · កំពុងបញ្ជូនបន្តសារឱ្យអ្នកប្រើនៅក្បែរ",
  "mesh.banner.bridge": "ស្ពានបណ្ដាញសំណាញ់បើក · ការជជែកសាធារណៈបានភ្ជាប់",
  "mesh.banner.background_limits":
    "{brand} អាចផ្អាកបណ្ដាញសំណាញ់ពេលដំណើរការនៅផ្ទៃខាងក្រោយ",
  "mesh.banner.action.turn_on": "បើក",
  "mesh.banner.action.allow": "អនុញ្ញាត",
  "mesh.banner.action.resume": "បន្ត",
  "mesh.banner.action.fix": "ជួសជុល",
  "mesh.banner.hint.resume": "ចាប់ផ្ដើមបណ្ដាញសំណាញ់ម្ដងទៀត",
  "mesh.banner.hint.enable_bluetooth": "ស្នើឱ្យ Android បើកប៊្លូធូស",
  "mesh.banner.hint.app_settings": "បើកការអនុញ្ញាតរបស់ Airhop ក្នុងការកំណត់ប្រព័ន្ធ",
  "mesh.banner.hint.battery_settings": "បើកការកំណត់សកម្មភាពផ្ទៃខាងក្រោយរបស់ទូរស័ព្ទនេះ",
  "mesh.banner.hint.tor_settings": "បើកការកំណត់ Tor របស់ Airhop",
  "mesh.banner.hint.enable_location":
    "ស្នើសុំការចូលប្រើទីតាំង ឬពន្យល់ពីរបៀបអនុញ្ញាតវាក្នុងការកំណត់",
  "mesh.banner.dismiss": "ច្រានចោល៖ {label}",
  "mesh.banner.action_a11y": "{action}៖ {banner}",
  "mesh.banner.hint.dismiss": "លាក់កំណត់សម្គាល់នេះជារៀងរហូត",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "កំពុងស្កេនរកអ្នកប្រើនៅក្បែរ…",
  "mesh.radar.starting": "កំពុងចាប់ផ្ដើមបណ្ដាញសំណាញ់…",
  "mesh.radar.no_bluetooth": "ឧបករណ៍នេះគ្មានប៊្លូធូស",
  "mesh.radar.bluetooth_off": "ប៊្លូធូសបិទ · មិនកំពុងស្កេន",
  "mesh.radar.permission_needed": "ត្រូវការការអនុញ្ញាតប៊្លូធូស",
  "mesh.radar.blocked": "មិនអនុញ្ញាតប៊្លូធូស",
  "mesh.radar.hint_rings": "រង្វង់បង្ហាញកម្លាំងសញ្ញា BLE មិនមែនចម្ងាយទេ",
  "mesh.radar.hint_checking": "កំពុងពិនិត្យប៊្លូធូស និងការអនុញ្ញាត",
  "mesh.radar.hint_internet": "សារនៅតែធ្វើដំណើរតាមអ៊ីនធឺណិត",
  "mesh.radar.hint_turn_on": "សូមបើកប៊្លូធូស ដើម្បីរកអ្នកប្រើ",
  "mesh.radar.hint_allow": "សូមអនុញ្ញាតប៊្លូធូស ដើម្បីរកអ្នកប្រើ",
  "mesh.radar.hint_allow_settings": "សូមអនុញ្ញាតប៊្លូធូសក្នុងការកំណត់ ដើម្បីរកអ្នកប្រើ",
  "mesh.radar.signal_strong": "ខ្លាំង",
  "mesh.radar.signal_medium": "មធ្យម",
  "mesh.radar.signal_weak": "ខ្សោយ",
  "mesh.radar.you_center": "អ្នក នៅចំកណ្ដាលបណ្ដាញសំណាញ់",
  "mesh.radar.sonar_hint": "ចាក់ការបោសសូណា។ ការស្កេនដំណើរការជាប់ជានិច្ចរួចហើយ។",
  "mesh.radar.paused": "បណ្ដាញសំណាញ់ផ្អាក · អ្នកមិននៅ",
  "mesh.radar.ring_hint": "ទីតាំងលើរង្វង់បង្ហាញកម្លាំងសញ្ញា មិនមែនចម្ងាយទេ",
  "mesh.radar.set_online":
    "សូមកំណត់ស្ថានភាពរបស់អ្នកជា “អនឡាញ” ក្នុងផ្ទាំង “អ្នក” ដើម្បីរកអ្នកប្រើ",
  "mesh.radar.peer_in_range": "{name}, ក្នុងរង្វង់",
  "mesh.radar.peer_recent": "{name}, ទើបឃើញថ្មីៗ",
  "mesh.radar.relay_in_range": "{name}, ឧបករណ៍បញ្ជូនបន្ត, ក្នុងរង្វង់",
  "mesh.radar.relay_recent": "{name}, ឧបករណ៍បញ្ជូនបន្ត, ទើបឃើញថ្មីៗ",
  "mesh.radar.peer_hint": "បើកជម្រើសដើម្បីផ្ញើសារ ឬបង់ប្រាក់ឱ្យអ្នកប្រើនេះ",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "គ្មានអ្នកប្រើនៅក្បែរ",
  "mesh.peer.none_desc":
    "ឧបករណ៍ Airhop ឬ bitchat ផ្សេងទៀតក្នុងរង្វង់ប៊្លូធូស បង្ហាញនៅទីនេះ។",
  "mesh.peer.id_copied": "បានចម្លងលេខសម្គាល់អ្នកប្រើ",
  "mesh.peer.copy_id": "ចម្លងលេខសម្គាល់អ្នកប្រើ",
  "mesh.peer.their_name": "ប្រើឈ្មោះ {name}",
  "mesh.peer.in_range": "ក្នុងរង្វង់",
  "mesh.peer.relay": "ឧបករណ៍បញ្ជូនបន្ត",
  "mesh.peer.relay_body":
    "វិទ្យុដែលនរណាម្នាក់ទុកឱ្យដំណើរការ ដើម្បីពង្រីកបណ្ដាញសំណាញ់។ វានាំសារដែលវាមិនអាចអានបាន។ គ្មាននរណានៅទីនេះសម្រាប់ផ្ញើសារទៅទេ។",
  "mesh.peer.relay_firmware": "កម្មវិធីបង្កប់ {version}",
  "mesh.peer.relay_named": "{name}, ឧបករណ៍បញ្ជូនបន្ត",
  "mesh.peer.send_dm": "ផ្ញើសារផ្ទាល់",
  "mesh.peer.message": "ផ្ញើសារ",
  "mesh.peer.send_sats": "ផ្ញើ ecash",
  "mesh.peer.view_peer_online": "មើលអ្នកប្រើ {name}, អនឡាញ",
  "mesh.peer.view_relay_online": "មើលអ្នកប្រើ {name}, អនឡាញ, ឧបករណ៍បញ្ជូនបន្ត",
  "mesh.peer.last_seen_at": "ឃើញចុងក្រោយ {ago}",
  "mesh.peer.direct": "ការតភ្ជាប់ផ្ទាល់",
  "mesh.peer.check_distance": "ពិនិត្យចម្ងាយ",
  "mesh.peer.checking": "កំពុងពិនិត្យ",
  "mesh.peer.no_reply": "គ្មានការឆ្លើយតប",
  "mesh.peer.no_reply_hint": "គេប្រហែលជាបានផ្លាស់ទី ឬកម្មវិធីរបស់គេប្រហែលជាមិនឆ្លើយតប",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "តំបន់",
  "mesh.level.province": "ខេត្ត",
  "mesh.level.city": "ទីក្រុង",
  "mesh.level.neighborhood": "ភូមិ",
  "mesh.level.block": "ប្លុកផ្ទះ",
  "mesh.level.building": "អគារ",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "អាចចាយបាន",
  "wallet.balance.unit_hint": "ប្ដូររវាង satoshi និង bitcoin",
  "wallet.balance.a11y": "សមតុល្យ {value} {unit}",
  "wallet.balance.locked":
    "កន្លែងផ្ទុកទិន្នន័យកាបូបបានចាក់សោ។ ecash របស់អ្នករក្សាទុកក្នុងឯកសារដែលបានអ៊ិនគ្រីប ដែលកូនសោរបស់វានៅក្នុងឃ្លាំងកូនសោរបស់ឧបករណ៍ ហើយមិនអាចបើកវាបានទេ។ សូមដោះសោឧបករណ៍របស់អ្នក រួចបើក Airhop ម្ដងទៀត។",
  "wallet.balance.tor_blocked":
    "Tor កំពុងបើក ដូច្នេះកាបូបទប់ស្កាត់សំណើទៅអ្នកចេញប្រាក់៖ សំណើទាំងនោះនឹងចេញតាមអ៊ីនធឺណិតធម្មតា ហើយភ្ជាប់ IP របស់អ្នកទៅនឹង ecash របស់អ្នក។ ការផ្ញើ និងការទទួលតាមបណ្ដាញសំណាញ់នៅតែដំណើរការ។ ដើម្បីភ្ជាប់ទៅអ្នកចេញប្រាក់ទោះយ៉ាងណាក៏ដោយ សូមបើក {setting} ក្នុងការកំណត់។",
  "wallet.balance.offline":
    "គ្មានអ៊ីនធឺណិត។ អ្នកនៅតែអាចបង់ប្រាក់ឱ្យអ្នកនៅក្បែរ និងផ្ញើថូខឹនបាន។",
  "wallet.balance.internet_off":
    "អ៊ីនធឺណិតបិទ ដូច្នេះកាបូបដំណើរការតែនៅក្បែរប៉ុណ្ណោះ។ សូមបើក {setting} ក្នុងការកំណត់ ដើម្បីភ្ជាប់ទៅអ្នកចេញប្រាក់។",
  "wallet.balance.unconfirmed_note": "{amount} មិនទាន់បានបញ្ជាក់ជាមួយអ្នកចេញប្រាក់",
  "wallet.balance.reserved_note": "{amount} ទុកដោយឡែកសម្រាប់ការផ្ញើដែលកំពុងដំណើរការ",
  "wallet.balance.other_mint_note": "{amount} នៅក្នុងគណនីអ្នកចេញប្រាក់មួយផ្សេងទៀត",
  "wallet.balance.test_mint_note":
    "រួមទាំងប្រាក់សាកល្បងពីអ្នកចេញប្រាក់សាកល្បង។ វាមិនមែនជា bitcoin ទេ ហើយមិនអាចដកជាប្រាក់ពិតបានទេ។",
  "wallet.token": "ថូខឹន",
  "wallet.action.send_disabled": "ផ្ញើថូខឹន ecash, មិនអាចប្រើបានពេលសមតុល្យទទេ",
  "wallet.action.scan": "ស្កេន",
  "wallet.action.scan_a11y": "ស្កេនថូខឹន វិក្កយបត្រ ឬ npub",
  "wallet.choose.paste": "បិទភ្ជាប់ថូខឹន",
  "wallet.choose.paste_desc": "ដំណើរការដោយគ្មានអ៊ីនធឺណិត",
  "wallet.choose.scan": "ស្កេនកូដ QR",
  "wallet.choose.scan_desc": "ថូខឹន Cashu ពីកាបូបណាមួយ",
  "wallet.choose.topup": "បញ្ចូលទឹកប្រាក់តាម Lightning",
  "wallet.choose.topup_desc": "បង់វិក្កយបត្រពីកាបូប Lightning ណាមួយ",
  "wallet.choose.token": "បង្កើតថូខឹន",
  "wallet.choose.token_desc": "ចែករំលែក ឬបង្ហាញកូដ QR ទោះគ្មានអ៊ីនធឺណិតក៏ដោយ",
  "wallet.choose.zap": "ផ្ញើ zap ទៅទំនាក់ទំនង Nostr",
  "wallet.choose.zap_desc": "ទៅ npub របស់អ្នកទទួល តាមអ៊ីនធឺណិត",
  "wallet.choose.invoice": "បង់វិក្កយបត្រ Lightning",
  "wallet.choose.invoice_desc": "ដកប្រាក់ទៅកាបូប Lightning ណាមួយ",
  "wallet.choose.tor_paused": "ផ្អាកពេល Tor បើក",
  "wallet.choose.offline": "ត្រូវការអ៊ីនធឺណិត",
  "wallet.choose.internet_off": "អ៊ីនធឺណិតបិទ",
  "wallet.choose.needs_mint": "បន្ថែមអ្នកចេញប្រាក់ជាមុនសិន",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "មិនអាចបង្កើតថូខឹនបាន",
  "wallet.send.unverified_note":
    "ផ្នែកខ្លះនៃការបង់ប្រាក់នេះជា ecash ដែលអ្នកចេញប្រាក់មិនទាន់បានបញ្ជាក់។",
  "wallet.send.title": "ផ្ញើ ecash",
  "wallet.send.amount_in": "ចំនួនទឹកប្រាក់ជា {unit}",
  "wallet.send.body":
    "បង្កើតដោយគ្មានអ៊ីនធឺណិត ពី ecash ដែលអ្នកមានរួចហើយ។ គ្មានអ្វីចេញពីសមតុល្យរបស់អ្នកជាស្ថាពរទេ រហូតដល់អ្នកបញ្ជាក់ថាថូខឹនបានទៅដល់។",
  "wallet.send.fee_note":
    "{spend} {unit} ចេញពីសមតុល្យរបស់អ្នក {fee} ដែលលើសនោះបង់កម្រៃអ្នកចេញប្រាក់ជំនួសអ្នកទទួល",
  "wallet.send.qr_too_big":
    "ថូខឹននេះបែងចែកជាកាក់ច្រើនពេក មិនអាចដាក់ក្នុងកូដ QR បានទេ។ សូមចែករំលែក ឬចម្លងវាជំនួសវិញ ឬធ្វើឱ្យស្រស់នៅអ្នកចេញប្រាក់ ដើម្បីប្រមូលផ្ដុំកាក់។",
  "wallet.send.bearer_note":
    "អ្នកណាកាន់ខ្សែអក្សរនេះ អ្នកនោះជាម្ចាស់ប្រាក់។ កាក់ទាំងនេះទុកដោយឡែក មិនទាន់ចាយទេ៖ បើវាមិនដល់អ្នកណាទេ អ្នកអាចយកវាមកវិញក្នុងផ្នែកសកម្មភាព។",
  "wallet.send.qr_too_big_short":
    "ថូខឹននេះបែងចែកជាកាក់ច្រើនពេក មិនអាចដាក់ក្នុងកូដ QR បានទេ។ សូមចែករំលែក ឬចម្លងវាជំនួសវិញ។",
  "wallet.send.scan_note":
    "ឱ្យអ្នកទទួលស្កេនវាពីកាបូបរបស់គេ។ នៅតែអាចយកមកវិញបាន រហូតដល់អ្នកសម្គាល់ថាបានទទួល។",
  "wallet.send.mesh_note":
    "ថូខឹនចេញទៅជាសារផ្ទាល់ដែលបានអ៊ិនគ្រីប តាមបណ្ដាញសំណាញ់។ មិនត្រូវការអ៊ីនធឺណិតទេ។",
  "wallet.send.no_peers_note":
    "សូមបើកផ្ទាំង “សំណាញ់” ដើម្បីរកឧបករណ៍នៅក្បែរ ឬចែករំលែកថូខឹនតាមវិធីផ្សេង។",
  "wallet.send.send_to": "ផ្ញើទៅ {name}",
  "wallet.send.memo": "កំណត់ចំណាំ (ស្រេចចិត្ត ភ្ជាប់ទៅជាមួយថូខឹន)",
  "wallet.send.building": "កំពុងបង្កើត…",
  "wallet.send.build": "បង្កើតថូខឹន",
  "wallet.send.inexact_body":
    "កាក់របស់អ្នកមិនអាចផ្សំបាន {amount} {unit} ពិតប្រាកដដោយគ្មានអ៊ីនធឺណិតទេ។ ថូខឹនតូចបំផុតដែលអ្នកអាចបង្កើតបានគឺ {spend} {unit} ហើយពេលគ្មានអ៊ីនធឺណិត គ្មានប្រាក់អាប់ទេ៖ {extra} {unit} ដែលលើសនឹងទៅអ្នកទទួល។",
  "wallet.send.send_amount": "ផ្ញើ {amount}",
  "wallet.send.sent_to": "បានផ្ញើ {amount} {unit} ទៅ {name}",
  "wallet.send.sent_to_body":
    "{route} វានៅតែអាចយកមកវិញបានក្នុងផ្នែកសកម្មភាព រហូតដល់អ្នកបញ្ជាក់ថាថូខឹនបានទៅដល់អ្នកទទួល ឬរហូតដល់អ្នកចេញប្រាក់រាយការណ៍ថាថូខឹនបានដោះប្ដូររួចហើយ។",
  "wallet.send.copy_token": "ចម្លងថូខឹន",
  "wallet.send.share_token": "ចែករំលែកថូខឹន",
  "wallet.send.open_in_wallet": "បើកថូខឹននេះក្នុងកាបូបផ្សេង",
  "wallet.send.open_in_wallet_short": "បើកក្នុងកាបូប",
  "wallet.send.to_peer": "ផ្ញើថូខឹនទៅអ្នកប្រើនៅក្បែរ",
  "wallet.send.to_peer_short": "ផ្ញើទៅអ្នកប្រើ",
  "wallet.send.mark_delivered": "សម្គាល់ថាបានទទួល",
  "wallet.send.they_got_it": "គេបានទទួលហើយ",
  "wallet.send.keep_pending": "ទុកការផ្ញើនេះឱ្យនៅរង់ចាំ",
  "wallet.send.decide_later": "សម្រេចពេលក្រោយ",
  "wallet.send.no_peers": "គ្មានអ្នកប្រើក្នុងរង្វង់",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "នេះជាការបង់ប្រាក់របស់អ្នកផ្ទាល់",
  "wallet.receive.own_payment_body":
    "កាក់ទាំងនេះនៅតែទុកដោយឡែកសម្រាប់ការផ្ញើដែលអ្នកមិនទាន់បានបិទបញ្ចប់ ដូច្នេះគ្មានអ្វីត្រូវទទួលយកទេ។ សូមប្រើ “យកមកវិញ” លើការបង់ប្រាក់នោះ ដើម្បីដាក់កាក់ត្រឡប់ចូលសមតុល្យរបស់អ្នកភ្លាមៗ។",
  "wallet.receive.already_have": "មាននៅក្នុងកាបូបរបស់អ្នករួចហើយ",
  "wallet.receive.already_have_body":
    "អ្វីៗទាំងអស់ក្នុងថូខឹននេះ មានរក្សាទុកនៅទីនេះរួចហើយ ដូច្នេះមិនបានបន្ថែមអ្វីទេ។ សមតុល្យមិនផ្លាស់ប្ដូរទេ។",
  "wallet.receive.claiming": "នៅតែរង់ចាំអ្នកចេញប្រាក់",
  "wallet.receive.claiming_body":
    "អ្នកចេញប្រាក់មិនទាន់បានបញ្ជាក់ការទទួលយកថូខឹននេះពីមុននៅឡើយ ដូច្នេះមិនបានផ្ញើអ្វីថ្មីទេ។ កាបូបដោះស្រាយវាដោយស្វ័យប្រវត្តិ។ បើអ្នកចេញប្រាក់មិនដែលទទួលវាទេ អ្នកអាចទទួលយកវាម្ដងទៀតបាន។",
  "wallet.receive.stored_unconfirmed":
    "បានរក្សាទុកពី {mint} ប៉ុន្តែមិនទាន់បានបញ្ជាក់ជាមួយអ្នកចេញប្រាក់ ({reason})។",
  "wallet.receive.offline": "គ្មានអ៊ីនធឺណិត",
  "wallet.receive.redeemed_here":
    "បានដោះប្ដូរនៅ {mint}។ ឥឡូវ ecash នេះជារបស់អ្នកតែម្នាក់គត់៖ ច្បាប់ចម្លងរបស់អ្នកផ្ញើលែងដំណើរការទៀតហើយ។",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "បានដោះប្ដូរនៅ {mint}។ ឥឡូវវាជារបស់អ្នកដោយមានភស្តុតាង៖ ច្បាប់ចម្លងថូខឹននេះរបស់អ្នកផ្ញើលែងដំណើរការទៀតហើយ។",
  "wallet.receive.pending_unconfirmed":
    "បានរក្សាទុកពី {mint} ប៉ុន្តែអ្នកចេញប្រាក់មិនទាន់បញ្ជាក់ថាវាមិនទាន់ចាយនៅឡើយទេ។ ហត្ថលេខារបស់វាត្រឹមត្រូវ ដូច្នេះថូខឹននេះពិតប្រាកដ។ វានឹងបញ្ជាក់ជាមួយអ្នកចេញប្រាក់ដោយស្វ័យប្រវត្តិ ពេលអ្នកមានអ៊ីនធឺណិត។",
  "wallet.receive.dleq_ok": "ហត្ថលេខារបស់អ្នកចេញប្រាក់ត្រឹមត្រូវ ដូច្នេះថូខឹននេះពិតប្រាកដ។",
  "wallet.receive.dleq_warning":
    "រហូតដល់វាបានបញ្ជាក់តាមអ៊ីនធឺណិត តាមទ្រឹស្ដីអ្នកផ្ញើអាចបានចាយវានៅកន្លែងផ្សេងរួចហើយ។",
  "wallet.receive.failed": "មិនអាចទទួលបាន",
  "wallet.receive.title": "ទទួល ecash",
  "wallet.receive.body":
    "សូមបិទភ្ជាប់ថូខឹន Cashu។ ពេលមានអ៊ីនធឺណិត វាដោះប្ដូរនៅអ្នកចេញប្រាក់ភ្លាមៗ។ ពេលគ្មានអ៊ីនធឺណិត វារក្សាទុក ហើយបញ្ជាក់ជាមួយអ្នកចេញប្រាក់ដោយស្វ័យប្រវត្តិ នៅពេលអ្នកមានអ៊ីនធឺណិតវិញ។",
  "wallet.receive.scan": "ស្កេនកូដ QR ecash",
  "wallet.receive.receiving": "កំពុងទទួល…",
  "wallet.receive.paste": "បិទភ្ជាប់ពីក្ដារតម្បៀតខ្ទាស់",
  "wallet.receive.trust_mint_body":
    "សូមបន្ថែម {mint} លុះត្រាតែអ្នកទុកចិត្តអ្នកដែលដំណើរការវា៖ អ្នកចេញប្រាក់កាន់ Bitcoin ដែលធានា ecash របស់អ្នក។ ការបន្ថែមវាត្រូវការអ៊ីនធឺណិតម្ដង បន្ទាប់មក អ្នកអាចទទួលថូខឹនរបស់វាដោយគ្មានអ៊ីនធឺណិត។",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "បានទទួល nutzap ពី {from}… ហើយដោះប្ដូរចូលកាបូបរបស់អ្នក។",
  "wallet.zap.title": "ផ្ញើ zap ទៅអត្តសញ្ញាណ Nostr",
  "wallet.zap.not_npub": "មិនមែនជា npub",
  "wallet.zap.bad_key": "កូនសោមិនត្រឹមត្រូវ",
  "wallet.zap.invalid_pubkey": "កូនសោសាធារណៈមិនត្រឹមត្រូវ",
  "wallet.zap.invalid_pubkey_body":
    "សូមបញ្ចូល npub1… ឬកូនសោសាធារណៈ Nostr ជា hex 64 តួអក្សរ។",
  "wallet.zap.sent": "បានផ្ញើ nutzap",
  "wallet.zap.body":
    "បើអ្នកទទួលបោះផ្សាយព័ត៌មាន nutzap តាម NIP-61 នោះ ecash នឹងចាក់សោភ្ជាប់នឹងកូនសោរបស់គេ ដើម្បីកុំឱ្យអ្នកផ្សេងអាចចាយវាបាន ហើយមិនអាចយកមកវិញបានទេ។ បើមិនដូច្នោះទេ វានឹងទៅជាថូខឹនដែលអាចយកមកវិញបានជំនួសវិញ។ អ្នកនឹងដឹងថាមួយណាបានកើតឡើង។",
  "wallet.zap.contact": "ផ្ញើ zap ទៅ {name}",
  "wallet.zap.pubkey_placeholder": "npub1… ឬ hex 64 តួ",
  "wallet.zap.sending": "កំពុងផ្ញើ…",
  "wallet.nostr.copied_body":
    "ផ្ដល់វាឱ្យនរណាម្នាក់ នោះគេអាចផ្ញើ zap ឱ្យអ្នកពី Airhop ឬកាបូប Nostr ផ្សេងទៀត ដោយមិនត្រូវការប៊្លូធូស។",
  "wallet.nostr.copy_key": "ចម្លងកូនសោ Nostr របស់អ្នក ដើម្បីឱ្យគេអាចផ្ញើ zap ឱ្យអ្នក",
  "wallet.nostr.your_key": "កូនសោ Nostr របស់អ្នក",

  // ---- Wallet: mints ----
  "wallet.mint.added": "បានបន្ថែមអ្នកចេញប្រាក់",
  "wallet.mint.add_failed": "មិនអាចបន្ថែមអ្នកចេញប្រាក់បាន",
  "wallet.mint.added_named": "បានបន្ថែម {name}",
  "wallet.mint.added_body":
    "{mint} ចេញឯកតា {units}។ កូនសោរបស់វាបានរក្សាទុកនៅលើឧបករណ៍នេះ ដូច្នេះឥឡូវអាចផ្ទៀងផ្ទាត់ថូខឹនពីវាបាន សូម្បីតែគ្មានអ៊ីនធឺណិត។",
  "wallet.mint.remove_plain":
    "ដក {mint} ចេញពីកាបូបរបស់អ្នកឬ? កូនសោដែលរក្សាទុករបស់វានឹងបាត់ដែរ ដូច្នេះលែងអាចផ្ទៀងផ្ទាត់ថូខឹនពីវាដោយគ្មានអ៊ីនធឺណិតបានទៀតហើយ។",
  "wallet.mint.remove_holdings":
    "{mint} មាន៖\n{holdings}\nការដកវាចេញនឹងលុបទាំងអស់នេះពីឧបករណ៍នេះ។ សូមដកប្រាក់ ឬផ្ញើវាចេញជាមុនសិន។",
  "wallet.mint.title": "អ្នកចេញប្រាក់",
  "wallet.mint.none_desc":
    "អ្នកចេញប្រាក់ចេញ និងដោះប្ដូរ ecash របស់អ្នក។ សូមបន្ថែមមួយ ដើម្បីបញ្ចូលទឹកប្រាក់តាម Lightning ឬដើម្បីទទួលថូខឹនពីវា។",
  "wallet.mint.add": "បន្ថែមអ្នកចេញប្រាក់",
  "wallet.mint.add_body":
    "អ្នកចេញប្រាក់កាន់ Bitcoin ដែលធានា ecash របស់អ្នក ដូច្នេះសូមជ្រើសរើសមួយដែលអ្នកទុកចិត្តនឹងសមតុល្យដែលអ្នកទុកនៅទីនោះ។ Airhop ពិនិត្យ URL មុនពេលរក្សាទុក។ បើអ្នកមិនចង់ទុកចិត្តនរណាទេ សូមដំណើរការអ្នកចេញប្រាក់ផ្ទាល់ខ្លួនដោយប្រើ Nutshell។",
  "wallet.mint.consolidate_body":
    "ថូខឹនមួយអាចដាក់ឈ្មោះអ្នកចេញប្រាក់បានតែមួយប៉ុណ្ណោះ ដូច្នេះសមតុល្យដែលបែកនៅអ្នកចេញប្រាក់ច្រើន មិនអាចបង់ចំនួនធំជាងចំនួនដែលអ្នកចេញប្រាក់កាន់ច្រើនបំផុតមានបានទេ។ Airhop អាចផ្លាស់ទីវាបាន៖ អ្នកចេញប្រាក់ផ្សេងទៀតនីមួយៗ បង់វិក្កយបត្រ Lightning ដែលចេញដោយអ្នកចេញប្រាក់ដែលអ្នកជ្រើស។ ត្រូវចំណាយកម្រៃបញ្ជូនតិចតួច និងត្រូវការអ៊ីនធឺណិត។",
  "wallet.mint.add_short": "បន្ថែមអ្នកចេញប្រាក់",
  "wallet.mint.checking": "កំពុងពិនិត្យ…",
  "wallet.mint.remove_with_balance": "ដកអ្នកចេញប្រាក់ដែលនៅមានសមតុល្យឬ?",
  "wallet.mint.remove": "ដកអ្នកចេញប្រាក់ចេញ",
  "wallet.mint.delete_anyway": "នៅតែលុប",
  "wallet.mint.consolidate": "ផ្លាស់ទីសមតុល្យទាំងអស់ទៅអ្នកចេញប្រាក់មួយ",
  "wallet.mint.confirm_with": "ពិនិត្យសមតុល្យជាមួយ {mint}",
  "wallet.mint.available_amount": "{amount} {unit} អាចប្រើបាន",
  "wallet.mint.move_everything_to": "ផ្លាស់ទីទាំងអស់ទៅ {mint}",
  "wallet.mint.consolidate_title": "ផ្លាស់ទីទៅអ្នកចេញប្រាក់មួយ",
  "wallet.mint.moving": "កំពុងផ្លាស់ទី…",
  "wallet.mint.move": "ផ្លាស់ទី",
  "wallet.mint.moved": "បានផ្លាស់ទី",
  "wallet.mint.moved_body":
    "{amount} {unit} ឥឡូវនៅ {mint} បន្ទាប់ពីកម្រៃបញ្ជូន Lightning {fees} {unit}។",
  "wallet.mint.nothing_moved": "មិនបានផ្លាស់ទីអ្វីទេ",
  "wallet.mint.move_pending": "កំពុងផ្ទេរ",
  "wallet.mint.deposit_pending":
    "{amount} {unit} បានចេញពី {mint} ហើយកំពុងផ្ទេរទៅ {target}។ វានឹងមកដល់ពេលកាបូបទទួលយកការផ្ទេរនោះបាន ហើយកាបូបនៅតែព្យាយាមម្ដងហើយម្ដងទៀត។",
  "wallet.mint.destination": "· គោលដៅ",
  "wallet.mint.will_move": "· នឹងផ្លាស់ទី",
  "wallet.mint.issued_by": "ចេញដោយ",
  "wallet.mint.test_badge": "សាកល្បង",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "ការបញ្ចូលទឹកប្រាក់កាបូប Airhop",
  "wallet.ln.invoice_failed": "មិនអាចបង្កើតវិក្កយបត្របាន",
  "wallet.ln.price_failed": "មិនអាចគិតតម្លៃវិក្កយបត្រនេះបាន",
  "wallet.ln.paid": "បានបង់",
  "wallet.ln.deposit_credited":
    "វិក្កយបត្របានបង់ ហើយ {mint} បានចេញ {amount} {unit}។ សមតុល្យនេះបានបញ្ជាក់ហើយ៖ អ្នកអាចចាយវាដោយគ្មានអ៊ីនធឺណិតបានភ្លាមៗ។",
  "wallet.ln.withdrawn":
    "បានបង់ {amount} {unit} តាម Lightning។ អ្នកចេញប្រាក់គិតកម្រៃបញ្ជូន {fee} {unit}។",
  "wallet.ln.withdrawn_with_change":
    "បានបង់ {amount} {unit} តាម Lightning។ អ្នកចេញប្រាក់គិតកម្រៃបញ្ជូន {fee} {unit} ហើយបានប្រគល់ {change} {unit} ពីប្រាក់ទុកដោយឡែក មកសមតុល្យរបស់អ្នកវិញ។",
  "wallet.ln.payment_failed": "ការបង់ប្រាក់បរាជ័យ",
  "wallet.ln.deposit_body":
    "អ្នកចេញប្រាក់ផ្ដល់វិក្កយបត្រមួយឱ្យអ្នក។ សូមបង់វាពីកាបូប Lightning ណាមួយ នោះ sats នឹងត្រឡប់មកវិញជា ecash ដែលអ្នកអាចចាយដោយគ្មានអ៊ីនធឺណិត។",
  "wallet.ln.pay_invoice_for":
    "សូមបង់វិក្កយបត្រនេះចំនួន {amount} {unit}។ កាបូបកំពុងតាមដានការបង់ប្រាក់ ហើយនឹងចេញ ecash ឱ្យអ្នកដោយស្វ័យប្រវត្តិ។",
  "wallet.ln.expired_body":
    "វិក្កយបត្រនេះផុតកំណត់ហើយ។ បើអ្នកបានបង់រួចហើយ សមតុល្យនឹងបញ្ចូលដោយស្វ័យប្រវត្តិ។",
  "wallet.ln.waiting_expires": "កំពុងរង់ចាំការបង់ប្រាក់ · ផុតកំណត់ក្នុង {countdown}",
  "wallet.ln.withdraw_body":
    "សូមបិទភ្ជាប់វិក្កយបត្រ bolt11 នោះអ្នកចេញប្រាក់នឹងបង់វាពី ecash របស់អ្នក។ អ្នកនឹងឃើញប្រាក់ទុកសម្រាប់កម្រៃបញ្ជូនជាមុនសិន ហើយចំនួនណាដែលការបញ្ជូនមិនបានប្រើ នឹងត្រឡប់មកសមតុល្យរបស់អ្នកវិញ។",
  "wallet.ln.up_to": "រហូតដល់ {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "បង់ {amount} {unit}",
  "wallet.ln.deposit_title": "បញ្ចូលទឹកប្រាក់តាម Lightning",
  "wallet.ln.amount_placeholder": "ចំនួនទឹកប្រាក់ជា sats",
  "wallet.ln.requesting": "កំពុងស្នើសុំ…",
  "wallet.ln.get_invoice": "យកវិក្កយបត្រ",
  "wallet.ln.copy_invoice": "ចម្លងវិក្កយបត្រ",
  "wallet.ln.open_wallet": "បើកក្នុងកាបូប Lightning",
  "wallet.ln.open_wallet_short": "បើកក្នុងកាបូប",
  "wallet.ln.waiting": "កំពុងរង់ចាំការបង់ប្រាក់…",
  "wallet.ln.new_invoice": "បង្កើតវិក្កយបត្រថ្មី",
  "wallet.ln.new_invoice_short": "វិក្កយបត្រថ្មី",
  "wallet.ln.withdraw_title": "ដកប្រាក់ទៅ Lightning",
  "wallet.ln.scan_invoice": "ស្កេនកូដ QR វិក្កយបត្រ Lightning",
  "wallet.ln.paid_from": "បង់ពី",
  "wallet.ln.invoice": "វិក្កយបត្រ",
  "wallet.ln.routing_reserve": "ប្រាក់ទុកសម្រាប់កម្រៃបញ្ជូន",
  "wallet.ln.reserved": "ទុកដោយឡែកពីសមតុល្យ",
  "wallet.ln.paying": "កំពុងបង់…",
  "wallet.ln.get_quote": "យកសម្រង់តម្លៃ",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "មិនអាចរៀបចំការបម្រុងទុកបាន",
  "wallet.backup.on": "ការបម្រុងទុកបើក",
  "wallet.backup.on_body":
    "ឥឡូវសមតុល្យរបស់អ្នកអាចបង្កើតឡើងវិញពីពាក្យដប់ពីរនោះបាន។\n\nអ្វីដែលអ្នកទទួលពីអ្នកផ្សេង នៅក្រៅឃ្លានេះ រហូតដល់អ្នកធ្វើឱ្យស្រស់នៅអ្នកចេញប្រាក់ ហើយការស្ដារត្រូវការបញ្ជីអ្នកចេញប្រាក់របស់អ្នក ដូច្នេះសូមសរសេរបញ្ជីនោះទុកជាមួយពាក្យទាំងនោះ។",
  "wallet.backup.no_phrase": "គ្មានឃ្លាដែលបានរក្សាទុក",
  "wallet.backup.no_phrase_body":
    "មិនអាចអានឃ្លាសង្គ្រោះពីឃ្លាំងកូនសោរបស់ឧបករណ៍បានទេ។ សូមដោះសោឧបករណ៍ ហើយព្យាយាមម្ដងទៀត។",
  "wallet.backup.replace_title": "ជំនួសឃ្លាបច្ចុប្បន្នរបស់អ្នកឬ?",
  "wallet.backup.replace_body":
    "អ្នកមានឃ្លាសង្គ្រោះរួចហើយ។ ការស្ដារឃ្លាផ្សេងនឹងជំនួសវា។ កាក់ដែលឃ្លាចាស់គ្របដណ្ដប់រួចហើយ នៅតែអាចចាយបាននៅលើឧបករណ៍នេះ ប៉ុន្តែលែងអាចស្ដារបានទៀត ដូច្នេះសូមប្រាកដថាអ្នកបានសរសេរពាក្យចាស់ទុក មុនពេលបន្ត។",
  "wallet.backup.replace": "ជំនួស",
  "wallet.backup.replace_unseen_body":
    "កាបូបនេះមានឃ្លាសង្គ្រោះរួចហើយ ដែលបានបង្កើតឱ្យអ្នកនៅពេលរៀបចំ ហើយកាក់របស់អ្នកបានបង្កើតក្រោមឃ្លានោះ។ ការស្ដារឃ្លាផ្សេងនឹងជំនួសវាជាស្ថាពរ។ កាក់នៅតែអាចចាយបាននៅលើឧបករណ៍នេះ ហើយផ្លាស់ទៅក្រោមឃ្លាថ្មី នៅពេលធ្វើឱ្យស្រស់អ្នកចេញប្រាក់នីមួយៗលើកក្រោយ។",
  "wallet.backup.invalid_phrase": "ឃ្លានោះមិនត្រឹមត្រូវ",
  "wallet.backup.invalid_phrase_body":
    "ឃ្លានេះមានលេខត្រួតពិនិត្យភ្ជាប់មកជាមួយ ហើយឃ្លានេះមិនឆ្លងកាត់ការត្រួតពិនិត្យទេ។ សូមពិនិត្យរកពាក្យដែលវាយខុស ខ្វះ ឬប្ដូរកន្លែងគ្នា។",
  "wallet.backup.not_bip39":
    "ពាក្យទាំងនេះមិនមែនជាពាក្យ BIP-39 ទេ៖ {words}។ សូមពិនិត្យអក្ខរាវិរុទ្ធ។",
  "wallet.backup.add_mint_first": "បន្ថែមអ្នកចេញប្រាក់ជាមុនសិន",
  "wallet.backup.add_mint_first_body":
    "ការស្ដារដំណើរការដោយសួរអ្នកចេញប្រាក់ថាកាក់ណាខ្លះដែលវាបានចុះហត្ថលេខាឱ្យអ្នក ដូច្នេះវាត្រូវដឹងថាត្រូវសួរអ្នកចេញប្រាក់មួយណា។ សូមបន្ថែមអ្នកចេញប្រាក់ដែលអ្នកធ្លាប់ប្រើ រួចស្ដារ។",
  "wallet.backup.restore_failed": "ការស្ដារបរាជ័យ",
  "wallet.backup.phrase": "ឃ្លាសង្គ្រោះ",
  "wallet.backup.auth_prompt": "បញ្ជាក់ថាជាអ្នក ដើម្បីបង្ហាញឃ្លាសង្គ្រោះរបស់អ្នក",
  "wallet.backup.state_unconfirmed": "ការបម្រុងទុកបើក ប៉ុន្តែមិនទាន់បញ្ជាក់",
  "wallet.backup.state_off": "ការបម្រុងទុកបិទ",
  "wallet.backup.badge_on": "បើក",
  "wallet.backup.badge_unconfirmed": "មិនទាន់បញ្ជាក់",
  "wallet.backup.badge_off": "បិទ",
  "wallet.backup.view": "មើលឃ្លាសង្គ្រោះ",
  "wallet.backup.setup": "រៀបចំឃ្លាសង្គ្រោះ",
  "wallet.backup.view_short": "មើលឃ្លា",
  "wallet.backup.setup_short": "រៀបចំ",
  "wallet.backup.restore": "ស្ដារកាបូបពីឃ្លាសង្គ្រោះ",
  "wallet.backup.restore_short": "ស្ដារ",
  "wallet.backup.setup_title": "រៀបចំឃ្លាសង្គ្រោះ",
  "wallet.backup.on_body_short":
    "សមតុល្យរបស់អ្នកអាចបង្កើតឡើងវិញនៅលើឧបករណ៍ថ្មី ពីពាក្យដប់ពីររបស់អ្នក។",
  "wallet.backup.unconfirmed_body":
    "អ្នកមិនដែលបញ្ជាក់ថាមានច្បាប់សរសេរទុកទេ។ ពេលនេះ ពាក្យទាំងនោះមានតែនៅលើទូរស័ព្ទនេះប៉ុណ្ណោះ ខណៈដែលការបម្រុងទុកមានដើម្បីនៅសល់ ទោះបាត់ទូរស័ព្ទនេះក៏ដោយ។ សូមមើលឃ្លា ហើយសរសេរវាទុក។",
  "wallet.backup.not_covered":
    "{amount} មិនទាន់ស្ថិតក្រោមឃ្លារបស់អ្នកនៅឡើយទេ។ កាក់ដែលអ្នកទទួលពីគេ មានសម្ងាត់របស់អ្នកដែលបានផ្ញើ ដូច្នេះវាស្ថិតក្រោមឃ្លារបស់អ្នក លុះត្រាតែបានប្ដូររួច។ សូមធ្វើឱ្យស្រស់អ្នកចេញប្រាក់ ដើម្បីការពារវា។",
  "wallet.backup.off_body":
    "ecash របស់អ្នកមានតែនៅលើទូរស័ព្ទនេះប៉ុណ្ណោះ។ បើអ្នកបាត់វា គ្មាននរណាអាចស្ដារប្រាក់នោះបានទេ សូម្បីតែអ្នក។ ឃ្លាសង្គ្រោះគឺជាពាក្យដប់ពីរ ដែលអាចបង្កើតសមតុល្យរបស់អ្នកឡើងវិញនៅកន្លែងណាក៏បាន។",
  "wallet.backup.about_to_see": "អ្នកហៀបនឹងឃើញពាក្យដប់ពីរ។ ពាក្យទាំងនោះគឺជាប្រាក់។",
  "wallet.backup.exact_order":
    "ពាក្យដប់ពីរ តាមលំដាប់នេះយ៉ាងពិតប្រាកដ។ អ្នកណាមានពាក្យទាំងនេះ គឺមានសមតុល្យរបស់អ្នក។",
  "wallet.backup.verify_body":
    "ឃ្លាដែលគ្មាននរណាសរសេរទុក អាក្រក់ជាងគ្មានឃ្លាសោះ ព្រោះវាមើលទៅដូចជាមានការការពារ តែតាមពិតគ្មានទេ។ ត្រូវបញ្ជាក់ពាក្យពីរ។",
  "wallet.backup.verify_mismatch": "មិនត្រូវគ្នាទេ។ សូមពិនិត្យច្បាប់ដែលអ្នកបានសរសេរទុក។",
  "wallet.backup.restore_body":
    "សូមបញ្ចូលពាក្យដប់ពីរ។ Airhop គណនាកាក់របស់អ្នកឡើងវិញ ហើយសួរអ្នកចេញប្រាក់នីមួយៗថាកាក់ណាខ្លះដែលវាបានចុះហត្ថលេខា ដូច្នេះសមតុល្យត្រឡប់មកវិញពីកំណត់ត្រាដែលអ្នកចេញប្រាក់រក្សាទុក។",
  "wallet.backup.warn_secret":
    "អ្នកណាដែលអានពាក្យទាំងនេះ អាចយកសមតុល្យរបស់អ្នកបាន។ សូមកុំថតអេក្រង់ពាក្យទាំងនេះ ហើយកុំរក្សាទុកវានៅលើទូរស័ព្ទនេះ។",
  "wallet.backup.warn_paper":
    "សូមសរសេរពាក្យទាំងនេះលើក្រដាស ហើយទុកនៅកន្លែងសុវត្ថិភាព។ Airhop មិនអាចបង្ហាញវាឱ្យអ្នកម្ដងទៀតបានទេ បើទូរស័ព្ទបាត់។",
  "wallet.backup.warn_scope":
    "ពាក្យទាំងនេះបង្កើតតែ ecash របស់អ្នកឡើងវិញប៉ុណ្ណោះ។ អត្តសញ្ញាណ ការជជែក និងទំនាក់ទំនងរបស់អ្នក មិនរួមបញ្ចូលទេ។",
  "wallet.backup.warn_mints":
    "ការស្ដារត្រូវសួរអ្នកចេញប្រាក់ថាកាក់ណាខ្លះដែលវាបានចុះហត្ថលេខា ដូច្នេះសូមសរសេរបញ្ជីអ្នកចេញប្រាក់របស់អ្នកទុកជាមួយពាក្យទាំងនេះ។",
  "wallet.backup.preparing": "កំពុងរៀបចំ…",
  "wallet.backup.show_phrase": "បង្ហាញឃ្លារបស់ខ្ញុំ",
  "wallet.backup.your_phrase": "ឃ្លាសង្គ្រោះរបស់អ្នក",
  "wallet.backup.write_down": "សរសេរពាក្យទាំងនេះទុក",
  "wallet.backup.copy_phrase": "ចម្លងឃ្លាសង្គ្រោះទៅក្ដារតម្បៀតខ្ទាស់",
  "wallet.backup.copy_clipboard": "ចម្លងទៅក្ដារតម្បៀតខ្ទាស់",
  "wallet.backup.written_down": "ខ្ញុំបានសរសេរទុករួចហើយ",
  "wallet.backup.check_copy": "ពិនិត្យច្បាប់ចម្លងរបស់អ្នក",
  "wallet.backup.confirm": "បញ្ជាក់",
  "wallet.backup.restore_title": "ស្ដារពីឃ្លា",
  "wallet.backup.phrase_placeholder": "ពាក្យដប់ពីរ ដែលបំបែកដោយដកឃ្លា",
  "wallet.backup.no_mints_yet":
    "មិនទាន់បានបន្ថែមអ្នកចេញប្រាក់ទេ។ ការស្ដារត្រូវសួរអ្នកចេញប្រាក់ជាក់លាក់ ដូច្នេះសូមបន្ថែមអ្នកចេញប្រាក់ដែលអ្នកធ្លាប់ប្រើជាមុនសិន។",
  "wallet.backup.scanning": "កំពុងស្កេន…",
  "wallet.backup.restore_progress": "{mint} · សំណុំកូនសោទី {step} នៃ {total}",
  "wallet.backup.will_scan":
    "នឹងស្កេន៖ {mints}។ កាបូបមិនដែលសួរអ្នកចេញប្រាក់ដែលអ្នកមិនបានបន្ថែមទេ ដូច្នេះសមតុល្យនៅទីនោះនៅតែមើលមិនឃើញ។",
  "wallet.backup.word_n": "ពាក្យទី {position}",
  "wallet.backup.unreachable_mints":
    "មិនអាចភ្ជាប់ទៅ៖ {mints}។ សមតុល្យណាមួយនៅទីនោះ នៅតែមាន។ សូមព្យាយាមម្ដងទៀត ពេលការតភ្ជាប់របស់អ្នកប្រសើរជាងនេះ។",
  "wallet.backup.nothing_recovered": "មិនបានស្ដារអ្វីមកវិញពីអ្នកចេញប្រាក់ដែលបានស្កេនទេ។",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "សម្គាល់ថាបានទទួលឬ?",
  "wallet.delivered.body":
    "ការនេះនឹងដោះលែង {amount} {unit} ជាស្ថាពរ។ បើវាមិនបានទៅដល់ពិតប្រាកដ អ្នកនឹងមិនអាចយកវាមកវិញបានទេ។",
  "wallet.delivered.body_generic":
    "ការនេះនឹងដោះលែងចំនួនទឹកប្រាក់ដែលទុកដោយឡែកជាស្ថាពរ។ បើវាមិនបានទៅដល់ពិតប្រាកដ អ្នកនឹងមិនអាចយកវាមកវិញបានទេ។",
  "wallet.delivered.cancel": "មិនទាន់ទេ",
  "wallet.delivered.confirm": "គេបានទទួលហើយ",
  "wallet.reclaim.title": "យកថូខឹននេះមកវិញឬ?",
  "wallet.reclaim.body":
    "{amount} {unit} នឹងត្រឡប់ចូលសមតុល្យរបស់អ្នកវិញ ហើយថូខឹនដែលអ្នកបានឱ្យចេញ នឹងឈប់ដំណើរការ ពេលអាចភ្ជាប់ទៅអ្នកចេញប្រាក់បាន។ បើអ្នកទទួលដោះប្ដូរវាមុនពេលនោះ វានៅតែជារបស់គេ។",
  "wallet.reclaim.keep": "ទុកឱ្យនៅរង់ចាំ",
  "wallet.reclaim.confirm": "យកមកវិញ",
  "wallet.reclaim.claimed_title": "គេបានទទួលយកវារួចហើយ",
  "wallet.reclaim.claimed_body":
    "អ្នកចេញប្រាក់ប្រាប់ថាថូខឹននេះបានដោះប្ដូររួចហើយ ដូច្នេះ {amount} {unit} បានទៅដល់អ្នកទទួល ហើយគ្មានអ្វីត្រឡប់មកសមតុល្យរបស់អ្នកវិញទេ។",
  "wallet.copied.token_body":
    "ថូខឹននៅលើក្ដារតម្បៀតខ្ទាស់របស់អ្នក។ វានៅតែទុកដោយឡែកនៅទីនេះ រហូតដល់អ្នកសម្គាល់ថាបានទទួល ដូច្នេះអ្នកអាចបិទភ្ជាប់វាម្ដងទៀត បើការព្យាយាមលើកដំបូងបរាជ័យ។",
  "wallet.copied.refused_token_body":
    "ថូខឹននៅលើក្ដារតម្បៀតខ្ទាស់របស់អ្នក។ កាបូបនេះលែងរាប់វាទៀតហើយ ដូច្នេះអ្នកអាចប្រគល់វាទៅអ្នកដែលបានផ្ញើវាវិញ។",
  "wallet.copied.phrase_body":
    "សូមបិទភ្ជាប់វាទៅក្នុងកម្មវិធីគ្រប់គ្រងពាក្យសម្ងាត់ រួចសម្អាតក្ដារតម្បៀតខ្ទាស់របស់អ្នក។ កម្មវិធីផ្សេងអាចអានក្ដារតម្បៀតខ្ទាស់បាន ហើយលើការកំណត់ខ្លះ វាធ្វើសមកាលកម្មទៅឧបករណ៍ផ្សេងទៀតរបស់អ្នក។",
  "wallet.refresh.failed": "ការធ្វើឱ្យស្រស់បរាជ័យ",
  "wallet.refresh.partly": "បានធ្វើឱ្យស្រស់មួយផ្នែក",
  "wallet.refresh.done": "បានធ្វើឱ្យស្រស់",
  "wallet.refresh.unreachable":
    "មិនអាចភ្ជាប់ទៅ {mints} បានទេ។ អ្វីៗផ្សេងទៀតទាន់សម័យហើយ។",
  "wallet.refresh.swapped": "{amount} {unit} បានបញ្ជាក់ ហើយប្ដូរជា ecash ថ្មី។",
  "wallet.refresh.secured": "{amount} {unit} ឥឡូវស្ថិតក្រោមឃ្លាសង្គ្រោះរបស់អ្នកហើយ។",
  "wallet.refresh.refused":
    "{amount} {unit} ត្រូវអ្នកចេញប្រាក់បដិសេធ ហើយបានដកចេញពីសមតុល្យរបស់អ្នក។ ផ្នែកសកម្មភាពនៅរក្សាថូខឹនទុក។",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} នៅតែរង់ចាំអ្នកចេញប្រាក់ ហើយនឹងបញ្ជាក់នៅពេលក្រោយ។",
  "wallet.refresh.all_confirmed": "អ្វីៗទាំងអស់នៅទីនេះ បានបញ្ជាក់ជាមួយអ្នកចេញប្រាក់រួចហើយ។",
  "wallet.pending.reserved_desc":
    "បានបង្កើត និងទុកដោយឡែក មិនទាន់បញ្ជាក់ការបញ្ជូន។ កាក់ទាំងនេះនៅក្រៅសមតុល្យរបស់អ្នក ដើម្បីកុំឱ្យចាយពីរដង។",
  "wallet.pending.locked_desc":
    "បានចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួលរួចហើយ ដូច្នេះមានតែអ្នកនោះទេដែលអាចចាយវាបាន។ គ្រាន់តែវាមិនទាន់ទៅដល់អ្នកនោះនៅឡើយ។ សូមចែករំលែកថូខឹន ដើម្បីបញ្ចប់។",
  "wallet.pending.show_qr": "បង្ហាញថូខឹននេះជាកូដ QR",
  "wallet.pending.copy_again": "ចម្លងថូខឹនម្ដងទៀត",
  "wallet.pending.share_again": "ចែករំលែកថូខឹនម្ដងទៀត",
  "wallet.pending.mark_delivered": "សម្គាល់ថាបានទទួល",
  "wallet.pending.delivered": "បានទទួល",
  "wallet.pending.reclaim_into": "យកថូខឹននេះមកវិញចូលសមតុល្យរបស់អ្នក",
  "wallet.activity.title": "សកម្មភាព",
  "wallet.activity.none": "មិនទាន់មានអ្វី",
  "wallet.activity.none_hint":
    "ទើបប្រើ ecash លើកដំបូងឬ? សូមចុច {help} ខាងលើ ដើម្បីមើលរបៀបដែលវាដំណើរការ។",
  "wallet.activity.show_fewer": "បង្ហាញការបង់ប្រាក់តិចជាងនេះ",
  "wallet.activity.show_less": "បង្ហាញតិចជាងនេះ",
  "wallet.activity.received_unconfirmed": "បានទទួល មិនទាន់បញ្ជាក់",
  "wallet.activity.received": "បានទទួល",
  "wallet.activity.receive_failed": "ការទទួលបរាជ័យ",
  "wallet.activity.reclaimed": "បានយកមកវិញ",
  "wallet.activity.send_failed": "ការផ្ញើបរាជ័យ",
  "wallet.activity.sent": "បានផ្ញើ",
  "wallet.activity.status_pending": "កំពុងរង់ចាំ",
  "wallet.activity.status_failed": "បរាជ័យ",
  "wallet.activity.status_reclaimed": "បានយកមកវិញ",
  "wallet.activity.status_expired": "ផុតកំណត់",
  "wallet.activity.ln_deposit": "ការបញ្ចូលទឹកប្រាក់តាម Lightning",
  "wallet.activity.ln_withdrawal": "ការដកប្រាក់តាម Lightning",
  "wallet.activity.nutzap_received": "បានទទួល nutzap",
  "wallet.activity.nutzap_claiming": "Nutzap កំពុងទទួលយក",
  "wallet.activity.spent_removed": "បានដកកាក់ដែលចាយរួចចេញ",
  "wallet.activity.refreshed": "បានពិនិត្យជាមួយអ្នកចេញប្រាក់",
  "wallet.activity.refreshing": "កំពុងពិនិត្យជាមួយអ្នកចេញប្រាក់",
  "wallet.activity.copy_refused": "ចម្លងថូខឹនដែលត្រូវបដិសេធ",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "បណ្ដាញសំណាញ់មិនដំណើរការ",
  "wallet.mesh_offline_body":
    "សេវាបណ្ដាញសំណាញ់មិនដំណើរការទេ ដូច្នេះគ្មានកន្លែងប្រគល់ថូខឹនទេ។ វានៅតែទុកដោយឡែកក្នុងផ្នែកសកម្មភាព។",
  "wallet.xfer.route_mesh": "បានប្រគល់ផ្ទាល់ទៅឧបករណ៍របស់អ្នកទទួល តាមបណ្ដាញសំណាញ់។",
  "wallet.xfer.route_nostr": "អ្នកទទួលនៅក្រៅរង្វង់ប៊្លូធូស ដូច្នេះវាបានទៅតាមអ៊ីនធឺណិតជំនួសវិញ។",
  "wallet.xfer.route_courier":
    "ពេលនេះគ្មានផ្លូវទៅដល់អ្នកទទួលទេ។ ឧបករណ៍ផ្សេងទៀតនឹងនាំយកវា ហើយប្រគល់ពេលឧបករណ៍មួយទៅដល់គេ។",
  "wallet.xfer.route_queued":
    "មិនទាន់អាចទាក់ទងអ្នកទទួលបានទេ។ វាស្ថិតក្នុងជួរ ហើយនឹងផ្ញើភ្លាមៗពេលអាចទាក់ទងគេបាន។",
  "wallet.xfer.route_too_large_airhop":
    "ធំពេក មិនអាចទៅតាមអ៊ីនធឺណិត ឬជាមួយអ្នកនាំសារបានទេ។ វានឹងផ្ញើតាមប៊្លូធូស ពេលអ្នកទទួលត្រឡប់មកក្នុងរង្វង់វិញ ឬសូមចែករំលែកថូខឹនពីផ្នែកសកម្មភាព ដើម្បីបង់ឱ្យគេឥឡូវនេះ។",
  "wallet.xfer.route_too_large":
    "ធំពេកសម្រាប់គ្រប់ផ្លូវទៅដល់អ្នកទទួល៖ ថូខឹនទំហំនេះទៅដល់តែទូរស័ព្ទ Airhop តាមប៊្លូធូសប៉ុណ្ណោះ។ សូមចែករំលែកវាពីផ្នែកសកម្មភាព ដើម្បីបង់ឱ្យគេ។",
  "wallet.xfer.mesh_offline_body":
    "សេវាបណ្ដាញសំណាញ់មិនដំណើរការទេ ដូច្នេះគ្មានវិធីប្រគល់ថូខឹនទេ។ មិនបានកាត់ប្រាក់អ្វីទេ។",
  "wallet.xfer.could_not_send": "មិនអាចផ្ញើបាន",
  "wallet.xfer.inexact_body":
    "កាក់របស់អ្នកមិនអាចផ្សំបាន {amount} {unit} ពិតប្រាកដដោយគ្មានអ៊ីនធឺណិតទេ។ ថូខឹនតូចបំផុតដែលអ្នកអាចបង្កើតបានគឺ {spend} {unit} ហើយ {extra} {unit} ដែលលើសនឹងទៅអ្នកទទួល ដោយគ្មានវិធីយកមកវិញទេ។",
  "wallet.xfer.send_amount": "ផ្ញើ {amount}",
  "wallet.xfer.mesh_offline": "បណ្ដាញសំណាញ់មិនដំណើរការ",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "បានចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួល ហើយបោះផ្សាយទៅ Nostr។ វាជារបស់គេ ទោះគេមានអ៊ីនធឺណិតឬអត់ក៏ដោយ។",
  "wallet.pay.rail_nutzap_dm":
    "បានចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួល។ ម៉ាស៊ីនមេ Nostr មិនព្រមទទួលវា ដូច្នេះវាបានទៅដល់គេជាសារជំនួសវិញ។",
  "wallet.pay.rail_nutzap_undelivered":
    "បានចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួល ប៉ុន្តែមិនទាន់មានអ្វីអាចនាំវាទៅបានទេ។ វាស្ថិតក្នុងជួរ ហើយថូខឹននៅក្នុងផ្នែកសកម្មភាព។",
  "wallet.pay.final":
    "ការបង់ប្រាក់ដែលបានចាក់សោ មិនអាចយកមកវិញបានទេ៖ ឥឡូវមានតែកូនសោរបស់អ្នកទទួលទេដែលអាចចាយកាក់ទាំងនេះបាន។",
  "wallet.pay.reclaimable":
    "វានៅតែអាចយកមកវិញបានក្នុងផ្នែកសកម្មភាព រហូតដល់អ្នកបញ្ជាក់ថាវាបានទៅដល់។",
  "wallet.pay.why_no_relay": "បានផ្ញើតាមវិធីនេះ ព្រោះគ្មានការតភ្ជាប់ទៅម៉ាស៊ីនមេ Nostr។",
  "wallet.pay.why_no_shared_mint":
    "បានផ្ញើតាមវិធីនេះ ព្រោះអ្នកមិនមានប្រាក់គ្រប់គ្រាន់នៅអ្នកចេញប្រាក់ណាមួយដែលគេទទួលយក។",
  "wallet.pay.why_no_nutzap_info":
    "បានផ្ញើតាមវិធីនេះ ព្រោះអ្នកទទួលមិនទាន់បោះផ្សាយព័ត៌មាន nutzap (NIP-61 kind 10019)។",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} ទៅ {name}",
  "wallet.pay.thread_receipt":
    "អ្នកបានផ្ញើ {amount} {unit} ដែលចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួល។",
  "wallet.pay.title": "ផ្ញើ ecash",
  "wallet.pay.to": "ទៅ {name}",
  "wallet.pay.amount": "ចំនួនទឹកប្រាក់ជា sats",
  "wallet.pay.memo": "កំណត់ចំណាំ (ស្រេចចិត្ត សាធារណៈ)",
  "wallet.pay.send": "ផ្ញើ",
  "wallet.pay.sending": "កំពុងផ្ញើ…",
  "wallet.pay.action": "ផ្ញើ ecash",
  "wallet.pay.confirm_title": "ផ្ញើ {amount} {unit} ទៅ {name} ឬ?",
  "wallet.pay.confirm_final":
    "វាចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួល។ នៅពេលផ្ញើរួច វាមិនអាចយកមកវិញបានទេ។",
  "wallet.pay.confirm_reclaimable":
    "អ្នកអាចយកវាមកវិញពីផ្នែកសកម្មភាព រហូតដល់គេទទួលយកវា។",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "ការចូលប្រើកាមេរ៉ា",
  "wallet.scan.camera_purpose": "ស្កេនកូដ QR ecash",
  "wallet.scan.photo_label": "ការចូលប្រើរូបថត",
  "wallet.scan.photo_purpose": "អានកូដ QR ecash ពីរូបភាព",
  "wallet.scan.no_token": "រកមិនឃើញថូខឹន ecash ក្នុងរូបភាពនោះទេ។",
  "wallet.scan.no_invoice": "រកមិនឃើញវិក្កយបត្រ Lightning ក្នុងរូបភាពនោះទេ។",
  "wallet.scan.unreadable": "មិនអាចអានរូបភាពនោះបានទេ។",
  "wallet.scan.camera_failed":
    "មិនអាចបើកកាមេរ៉ាបានទេ។ សូមបិទកម្មវិធីកាមេរ៉ាផ្សេងៗ ហើយព្យាយាមម្ដងទៀត។",
  "wallet.scan.close": "បិទកម្មវិធីស្កេន",
  "wallet.scan.on_device": "ការអានកើតឡើងនៅលើឧបករណ៍នេះ៖ គ្មានអ្វីផ្ញើចេញទៅកន្លែងណាទេ។",
  "wallet.scan.aim_token": "សូមតម្រង់ទៅកូដ QR ecash។",
  "wallet.scan.aim_invoice": "សូមតម្រង់ទៅកូដ QR វិក្កយបត្រ Lightning។",
  "wallet.scan.title_token": "ស្កេន ecash",
  "wallet.scan.title_invoice": "ស្កេនវិក្កយបត្រ",
  "wallet.scan.title_any": "ស្កេនកូដ QR",
  "wallet.scan.aim_any": "សូមតម្រង់ទៅកូដ QR ថូខឹន វិក្កយបត្រ ឬ npub។",
  "wallet.scan.no_any": "រកមិនឃើញថូខឹន វិក្កយបត្រ ឬ npub ក្នុងរូបភាពនោះទេ។",
  "wallet.scan.not_usable": "កូដ QR នោះមិនមែនជាកូដដែល Airhop អាចប្រើនៅទីនេះបានទេ។",
  "wallet.scan.use_camera_a11y": "ស្កេនដោយប្រើកាមេរ៉ា",
  "wallet.scan.use_camera": "ប្រើកាមេរ៉ា",
  "wallet.scan.pick_image_a11y": "អានកូដ QR ពីរូបភាពដែលបានរក្សាទុក",
  "wallet.scan.pick_image": "ជ្រើសពីរូបថត",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "តើ Cashu ជាអ្វី?",
  "wallet.explain.intro":
    "Cashu គឺជា ecash សម្រាប់ Bitcoin។ ថូខឹនគឺជាខ្សែអក្សរដែលមានតម្លៃជាប្រាក់សម្រាប់អ្នកណាដែលកាន់វា ហើយអ្នកចេញប្រាក់ចុះហត្ថលេខាលើវាដោយមិនឃើញខ្លឹមសារ ដូច្នេះអ្នកចេញប្រាក់មិនអាចដឹងថានរណាចាយអ្វីនោះទេ។ គ្មានគណនី គ្មានការចូលគណនី។ Airhop មិនដែលកាន់ប្រាក់របស់អ្នកទេ៖ កាក់របស់អ្នកនៅលើទូរស័ព្ទនេះ ហើយអ្នកចេញប្រាក់ដែលអ្នកជ្រើសរើសជាអ្នកចេញកាក់ទាំងនោះ។",
  "wallet.explain.send": "ផ្ញើ",
  "wallet.explain.send_desc":
    "បំប្លែងចំនួនទឹកប្រាក់ទៅជាថូខឹន ដែលអ្នកអាចប្រគល់ឱ្យអ្នកប្រើនៅក្បែរតាមប៊្លូធូស ឬចែករំលែកជាអក្សរ។ ដំណើរការដោយគ្មានអ៊ីនធឺណិត។ កាក់នៅតែទុកដោយឡែក រហូតដល់អ្នកបញ្ជាក់ថាវាបានទៅដល់។",
  "wallet.explain.receive": "ទទួល",
  "wallet.explain.receive_desc":
    "សូមបិទភ្ជាប់ថូខឹន ដើម្បីបន្ថែមវា។ ពេលមានអ៊ីនធឺណិត វាប្ដូរនៅអ្នកចេញប្រាក់ភ្លាមៗ ដែលធ្វើឱ្យវាជារបស់អ្នកដោយមានភស្តុតាង។ ពេលគ្មានអ៊ីនធឺណិត វារក្សាទុកដោយមិនទាន់បញ្ជាក់ ហើយបញ្ជាក់ជាមួយអ្នកចេញប្រាក់ដោយស្វ័យប្រវត្តិ ពេលអ្នកមានអ៊ីនធឺណិតវិញ។",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "បង់ប្រាក់ទៅអត្តសញ្ញាណ Nostr។ បើអ្នកទទួលបោះផ្សាយព័ត៌មាន nutzap តាម NIP-61 នោះ ecash ចាក់សោភ្ជាប់នឹងកូនសោរបស់គេ ដូច្នេះមានតែអ្នកទទួលទេដែលអាចចាយវាបាន។ បើមិនដូច្នោះទេ វាប្ដូរទៅផ្ញើជាសារផ្ទាល់ដែលបានអ៊ិនគ្រីបជំនួសវិញ។ ត្រូវការអ៊ីនធឺណិត។",
  "wallet.explain.add_mint": "បន្ថែមអ្នកចេញប្រាក់",
  "wallet.explain.add_mint_desc":
    "រក្សាទុកអ្នកចេញប្រាក់ដែលចេញ និងដោះប្ដូរ ecash របស់អ្នក ហើយរក្សាទុកកូនសោសាធារណៈរបស់វា ដើម្បីឱ្យអាចផ្ទៀងផ្ទាត់ថូខឹនពីវាដោយគ្មានអ៊ីនធឺណិតបាន។ សូមជ្រើសរើសអ្នកចេញប្រាក់ដែលអ្នកទុកចិត្តនឹងសមតុល្យដែលអ្នកទុកនៅទីនោះ។",
  "wallet.explain.phrase": "ឃ្លាសង្គ្រោះ",
  "wallet.explain.phrase_desc":
    "កាក់របស់អ្នកបង្កើតចេញពីពាក្យដប់ពីរ ដែលកាបូបបង្កើតនៅពេលចាប់ផ្ដើម ដូច្នេះទូរស័ព្ទថ្មីអាចបង្កើតសមតុល្យឡើងវិញ ដោយសួរអ្នកចេញប្រាក់របស់អ្នកថាកាក់ណាខ្លះដែលវាបានចុះហត្ថលេខា។ រហូតដល់អ្នកមើល ហើយសរសេរពាក្យទាំងនោះទុក វាមានតែនៅលើទូរស័ព្ទនេះប៉ុណ្ណោះ។",

  // ---- Wallet: failures ----
  "wallet.err.locked": "កាបូបបានចាក់សោ",
  "wallet.err.mint_unreachable": "មិនអាចភ្ជាប់ទៅអ្នកចេញប្រាក់",
  "wallet.err.tor_blocked": "បានទប់ស្កាត់ពេល Tor បើក",
  "wallet.err.insufficient": "សមតុល្យមិនគ្រប់គ្រាន់",
  "wallet.err.exact_amount": "មិនអាចផ្ញើចំនួនពិតប្រាកដនោះបាន",
  "wallet.err.no_mint": "គ្មានអ្នកចេញប្រាក់",
  "wallet.err.mint_unsupported": "អ្នកចេញប្រាក់មិនអាចធ្វើការនោះបាន",
  "wallet.err.mint_refused": "អ្នកចេញប្រាក់បានបដិសេធ",
  "wallet.err.unreadable": "ថូខឹនមិនអាចអានបាន",
  "wallet.err.rejected": "ថូខឹនត្រូវបដិសេធ",
  "wallet.err.already_spent": "បានចាយរួចហើយ",
  "wallet.err.change_pending": "បានបង់ ប្រាក់អាប់កំពុងរង់ចាំ",
  "wallet.svc.mint_unreachable": "មិនអាចភ្ជាប់ទៅអ្នកចេញប្រាក់បានទេ។",
  "wallet.svc.mint_http_error": "អ្នកចេញប្រាក់ឆ្លើយតបដោយកំហុស (HTTP {status})។",
  "wallet.svc.tor_ios": "សំណើទៅអ្នកចេញប្រាក់មិនឆ្លងកាត់ Tor នៅលើ iOS ទេ។",
  "wallet.svc.tor_ios_body":
    "នៅលើ iOS Tor គ្របដណ្ដប់តែ Nostr ប៉ុណ្ណោះ ដូច្នេះសំណើនេះនឹងទៅដល់អ្នកចេញប្រាក់តាមអ៊ីនធឺណិតធម្មតា ហើយភ្ជាប់ IP របស់អ្នកទៅនឹង ecash នេះ។ សូមបើក {setting} ក្នុងការកំណត់ ឬបិទ Tor ជាមុនសិន។ ការផ្ញើ និងការទទួល ecash តាមបណ្ដាញសំណាញ់នៅតែដំណើរការ។",
  "wallet.svc.internet_off": "អ៊ីនធឺណិតបិទ ដូច្នេះមិនអាចភ្ជាប់ទៅអ្នកចេញប្រាក់បានទេ។",
  "wallet.svc.internet_off_body":
    "សូមបើក {setting} ក្នុងការកំណត់។ ការផ្ញើ និងការទទួល ecash នៅក្បែរនៅតែដំណើរការ។",
  "wallet.svc.keys_uncached": "កូនសោរបស់អ្នកចេញប្រាក់នេះ មិនទាន់រក្សាទុកនៅលើឧបករណ៍នេះទេ។",
  "wallet.svc.keys_uncached_body":
    "សូមបើកកាបូបម្ដង ពេលមានអ៊ីនធឺណិត ដើម្បីទាញយកកូនសោទាំងនោះ។",
  "wallet.svc.phrase_invalid": "ឃ្លាសង្គ្រោះនោះមិនត្រឹមត្រូវទេ។",
  "wallet.svc.phrase_invalid_body":
    "សូមពិនិត្យរកពាក្យដែលវាយខុស ឬខ្វះ។ ឃ្លានេះមានលេខត្រួតពិនិត្យភ្ជាប់មកជាមួយ ដូច្នេះពាក្យខុសតែមួយ ធ្វើឱ្យឃ្លាទាំងមូលមិនត្រឹមត្រូវ។",
  "wallet.svc.phrase_unreadable": "មិនអាចអានឃ្លាសង្គ្រោះរបស់អ្នកនៅលើទូរស័ព្ទនេះបានទេ។",
  "wallet.svc.phrase_unreadable_body":
    "មិនបានផ្លាស់ប្ដូរអ្វីទេ ហើយមិនបានបង្កើតឃ្លាថ្មីទេ។ សូមព្យាយាមម្ដងទៀត ពេលទូរស័ព្ទបានដោះសោ។ ecash របស់អ្នកនៅតែដំណើរការក្នុងពេលនេះ។",
  "wallet.svc.need_mint": "សូមបន្ថែមអ្នកចេញប្រាក់យ៉ាងហោចណាស់មួយជាមុនសិន។",
  "wallet.svc.need_mint_body":
    "ការស្ដារដំណើរការដោយសួរអ្នកចេញប្រាក់ថាកាក់ណាខ្លះដែលវាបានចុះហត្ថលេខាឱ្យអ្នក ដូច្នេះវាត្រូវដឹងថាត្រូវសួរអ្នកចេញប្រាក់មួយណា។",
  "wallet.svc.restored": "បានស្ដារពីឃ្លាសង្គ្រោះ",
  "wallet.svc.storage_locked": "កន្លែងផ្ទុកទិន្នន័យកាបូបបានចាក់សោ។",
  "wallet.svc.storage_locked_body":
    "Airhop រក្សាទុក ecash របស់អ្នកក្នុងឯកសារដែលបានអ៊ិនគ្រីប ដែលកូនសោរបស់វានៅក្នុងឃ្លាំងកូនសោរបស់ឧបករណ៍។ សូមដោះសោឧបករណ៍ ហើយបើកកម្មវិធីម្ដងទៀត។",
  "wallet.svc.bad_url": "នោះមិនមែនជា URL ត្រឹមត្រូវទេ។",
  "wallet.svc.needs_https": "URL អ្នកចេញប្រាក់ត្រូវតែចាប់ផ្ដើមដោយ https://។",
  "wallet.svc.refuse_http": "មិនព្រមប្រើអ្នកចេញប្រាក់តាម http ធម្មតាទេ។",
  "wallet.svc.refuse_http_body":
    "អ្នកណាម្នាក់នៅលើផ្លូវបណ្ដាញ អាចអាន ឬកែប្រែ ecash របស់អ្នកបាន។ សូមប្រើអ្នកចេញប្រាក់ដែលមាន https://។",
  "wallet.svc.mint_not_saved": "មិនអាចរក្សាទុកអ្នកចេញប្រាក់បានទេ។",
  "wallet.svc.unreadable_token": "នោះមិនមែនជាថូខឹន Cashu ដែលអាចអានបានទេ។",
  "wallet.svc.unreadable_token_body":
    "ថូខឹនចាប់ផ្ដើមដោយ cashuA ឬ cashuB។ សូមពិនិត្យថាគ្មានផ្នែកណាបាត់ពេលចម្លង។",
  "wallet.svc.keyset_unknown": "ថូខឹននេះប្រើកូនសោថ្មីពីអ្នកចេញប្រាក់របស់វា។",
  "wallet.svc.keyset_unknown_body":
    "ពេលនេះមិនអាចភ្ជាប់ទៅអ្នកចេញប្រាក់ ដើម្បីទាញយកកូនសោទាំងនោះបានទេ។ គ្មានអ្វីបាត់បង់ទេ៖ សូមទទួលវាម្ដងទៀត ពេលអ្នកមានអ៊ីនធឺណិត។",
  "wallet.svc.keyset_rotated": "អ្នកចេញប្រាក់ទើបតែប្ដូរកូនសោរបស់វា។",
  "wallet.svc.keyset_rotated_body":
    "វាបានបដិសេធសំណើ មុនពេលមានអ្វីផ្លាស់ទី ដូច្នេះសមតុល្យរបស់អ្នកមិនផ្លាស់ប្ដូរទេ។ សូមព្យាយាមម្ដងទៀតក្នុងរយៈពេលមួយនាទី។",
  "wallet.svc.wrong_mint": "ថូខឹននេះមិនមែនចុះហត្ថលេខាដោយអ្នកចេញប្រាក់ដែលវាដាក់ឈ្មោះទេ។",
  "wallet.svc.wrong_mint_body":
    "ហត្ថលេខារបស់កាក់យ៉ាងហោចណាស់មួយ មិនត្រូវនឹងកូនសោរបស់អ្នកចេញប្រាក់ទេ។ មិនបានបន្ថែមអ្វីទេ។",
  "wallet.svc.unit_mismatch": "កាក់របស់ថូខឹននេះ មិនមែនជារូបិយប័ណ្ណដែលវាបញ្ជាក់ទេ។",
  "wallet.svc.unit_mismatch_body":
    "វាមានស្លាក {label} ប៉ុន្តែកាក់ខ្លះរបស់វាចេញជា {actual}។ សូមសុំថូខឹនថ្មីពីអ្នកផ្ញើ។ មិនបានបន្ថែមអ្វីទេ។",
  "wallet.svc.locked_other": "កាក់ទាំងនេះចាក់សោភ្ជាប់នឹងកាបូបរបស់អ្នកផ្សេង។",
  "wallet.svc.locked_other_body":
    "មានតែអ្នកដែលកាក់ទាំងនេះចាក់សោភ្ជាប់ទៅប៉ុណ្ណោះ ទើបអាចទទួលយកវាបាន។ មិនបានបន្ថែមអ្វីទេ។",
  "wallet.svc.coins_refused":
    "អ្នកចេញប្រាក់បានបដិសេធកាក់ទាំងនេះ ដូច្នេះលែងរាប់បញ្ចូលទៀតហើយ។ ថូខឹននៅរក្សាទុកនៅទីនេះ បើអ្នកចង់ផ្ញើវាត្រឡប់ទៅវិញ។",
  "wallet.svc.coins_unredeemable":
    "កាក់ទាំងនេះមិនអាចដោះប្ដូរនៅអ្នកចេញប្រាក់នេះបានទេ ដូច្នេះលែងរាប់បញ្ចូលទៀតហើយ។ ថូខឹននៅរក្សាទុកនៅទីនេះ បើអ្នកចង់ផ្ញើវាត្រឡប់ទៅវិញ។",
  "wallet.svc.reclaim_refused":
    "អ្នកចេញប្រាក់មិនព្រមយកកាក់ពីការផ្ញើនេះមកវិញទេ ដូច្នេះលែងរាប់បញ្ចូលទៀតហើយ។ ថូខឹនរបស់វានៅរក្សាទុកនៅទីនេះសម្រាប់ចម្លង។",
  "wallet.svc.locked_ours_offline": "ការបង់ប្រាក់នេះចាក់សោភ្ជាប់នឹងកាបូបរបស់អ្នក។",
  "wallet.svc.locked_ours_offline_body":
    "សូមទទួលយកវា ពេលអ្នកមានអ៊ីនធឺណិត។ គ្មាននរណាផ្សេងអាចយកវាបានក្នុងពេលនេះទេ។",
  "wallet.svc.offline_cap":
    "ពេលគ្មានអ៊ីនធឺណិត ecash ដែលមិនទាន់បញ្ជាក់ មានដែនកំណត់ {limit} សម្រាប់អ្នកចេញប្រាក់នីមួយៗ។",
  "wallet.svc.offline_unchecked": "ecash នេះមិនអាចពិនិត្យដោយគ្មានអ៊ីនធឺណិតបានទេ។",
  "wallet.svc.claim_online_body":
    "សូមទទួលយកវា ពេលអ្នកមានអ៊ីនធឺណិត នៅពេលដែលអ្នកចេញប្រាក់អាចបញ្ជាក់វាបាន។",
  "wallet.svc.already_spent": "ecash នេះបានចាយរួចហើយ។",
  "wallet.svc.already_spent_body":
    "អ្នកដែលបានផ្ញើថូខឹននេះ បានដោះប្ដូរវាមុន ឬបានផ្ញើថូខឹនដដែលទៅអ្នកផ្សេង។",
  "wallet.svc.amount_positive": "សូមបញ្ចូលចំនួនទឹកប្រាក់ធំជាងសូន្យ។",
  "wallet.svc.coins_raced": "ការបង់ប្រាក់មួយទៀតទើបតែប្រើកាក់ទាំងនោះ។",
  "wallet.svc.coins_raced_body":
    "មិនបានកាត់ប្រាក់អ្វីទេ។ សូមព្យាយាមម្ដងទៀត ហើយកាបូបនឹងជ្រើសកាក់មួយសំណុំផ្សេង។",
  "wallet.svc.no_ecash": "មិនទាន់មាន ecash ទេ។",
  "wallet.svc.no_ecash_body":
    "សូមបន្ថែមអ្នកចេញប្រាក់ ហើយបញ្ចូលទឹកប្រាក់តាម Lightning ឬទទួលថូខឹនពីនរណាម្នាក់។",
  "wallet.svc.split_across_mints": "សមតុល្យរបស់អ្នកបែកនៅអ្នកចេញប្រាក់ច្រើន។",
  "wallet.svc.mint_says_spent": "អ្នកចេញប្រាក់រាយការណ៍ថា ecash នេះបានចាយរួចហើយ។",
  "wallet.svc.issue_against_invoice": "ចេញ ecash ដោយផ្អែកលើវិក្កយបត្រ Lightning",
  "wallet.svc.pay_invoice": "បង់វិក្កយបត្រ Lightning",
  "wallet.svc.unknown_deposit": "ការបញ្ចូលទឹកប្រាក់មិនស្គាល់។",
  "wallet.svc.invoice_expired_before": "វិក្កយបត្រផុតកំណត់មុនពេលបង់។",
  "wallet.svc.invoice_expired": "វិក្កយបត្រនោះផុតកំណត់ហើយ។",
  "wallet.svc.invoice_unpaid": "វិក្កយបត្រមិនទាន់បានបង់នៅឡើយទេ។",
  "wallet.svc.payment_unknown_after":
    "{reason} ស្ថានភាពការបង់ប្រាក់មិនច្បាស់ ហើយនឹងពិនិត្យម្ដងទៀតពេលធ្វើឱ្យស្រស់លើកក្រោយ។",
  "wallet.svc.melt_change_pending": "វិក្កយបត្ររបស់អ្នកបានបង់ហើយ។",
  "wallet.svc.melt_change_pending_body":
    "អ្នកចេញប្រាក់មិនទាន់ប្រគល់កម្រៃបញ្ជូនដែលមិនបានប្រើមកវិញទេ។ កាបូបនឹងទទួលយកវាដោយស្វ័យប្រវត្តិ នៅពេលធ្វើឱ្យស្រស់លើកក្រោយ ហើយគ្មានអ្វីបាត់បង់ក្នុងពេលនេះទេ។",
  "wallet.svc.mint_did_not_pay":
    "អ្នកចេញប្រាក់មិនបានបង់វិក្កយបត្រនេះទេ។ សមតុល្យរបស់អ្នកមិនផ្លាស់ប្ដូរទេ។",
  "wallet.svc.not_an_invoice": "នោះមិនមែនជាវិក្កយបត្រ Lightning ទេ។",
  "wallet.svc.not_an_invoice_body":
    "សូមបិទភ្ជាប់វិក្កយបត្រ bolt11 ដែលចាប់ផ្ដើមដោយ lnbc។",
  "wallet.svc.insufficient_for_invoice": "សមតុល្យមិនគ្រប់គ្រាន់សម្រាប់វិក្កយបត្រនេះទេ។",
  "wallet.svc.coins_raced_invoice_body":
    "មិនបានកាត់ប្រាក់អ្វីទេ ហើយវិក្កយបត្រមិនទាន់បានបង់ទេ។ សូមព្យាយាមម្ដងទៀត។",
  "wallet.svc.same_mint": "សូមជ្រើសអ្នកចេញប្រាក់គោលដៅផ្សេង។",
  "wallet.svc.same_mint_body":
    "ប្រភព និងគោលដៅគឺជាអ្នកចេញប្រាក់តែមួយ ដូច្នេះគ្មានអ្វីត្រូវផ្លាស់ទីទេ។",
  "wallet.svc.quote_failed_retried": "សម្រង់តម្លៃបរាជ័យ បានព្យាយាមប្រមូលផ្ដុំម្ដងទៀត",
  "wallet.svc.amount_unfit_retried": "ចំនួនទឹកប្រាក់មិនសម បានព្យាយាមប្រមូលផ្ដុំម្ដងទៀត",
  "wallet.svc.cannot_size": "មិនអាចកំណត់ទំហំការផ្ទេរនេះបានទេ។",
  "wallet.svc.insufficient_at_mint": "សមតុល្យនៅ {mint} មិនគ្រប់គ្រាន់ទេ។",
  "wallet.svc.inexact_title":
    "កាក់របស់អ្នកមិនអាចផ្សំបាន {amount} {unit} ពិតប្រាកដដោយគ្មានអ៊ីនធឺណិតទេ។",
  "wallet.svc.inexact_detail":
    "ថូខឹនតូចបំផុតដែលអ្នកអាចផ្ញើបានគឺ {spend} {unit}។ ពេលគ្មានអ៊ីនធឺណិត គ្មានប្រាក់អាប់ទេ ដូច្នេះ {extra} {unit} ដែលលើសនឹងទៅអ្នកទទួល។",
  "wallet.svc.spend_changed":
    "ការផ្ញើនេះឥឡូវនឹងប្រើ {spend} {unit} ច្រើនជាងអ្វីដែលអ្នកបានយល់ព្រម។",
  "wallet.svc.spend_changed_body":
    "កាក់របស់អ្នកបានផ្លាស់ប្ដូរ ខណៈពេលអ្នកកំពុងសម្រេចចិត្ត។ មិនបានផ្ញើអ្វីទេ។ សូមព្យាយាមម្ដងទៀត ដើម្បីមើលចំនួនថ្មី។",
  "wallet.svc.no_single_mint":
    "គ្មានអ្នកចេញប្រាក់តែមួយណាដែលកាន់ {amount} {unit} ទេ។ ecash ពីអ្នកចេញប្រាក់ផ្សេងគ្នា មិនអាចផ្សំចូលគ្នាជាថូខឹនតែមួយបានទេ៖ សូមប្រមូលផ្ដុំនៅអ្នកចេញប្រាក់មួយជាមុនសិន ឬផ្ញើជាចំនួនដាច់ៗពីគ្នា។",
  "wallet.svc.have_tried_send":
    "អ្នកមាន {total} {unit} ហើយបានព្យាយាមផ្ញើ {amount}។",
  "wallet.svc.invoice_needs":
    "វិក្កយបត្រនេះត្រូវការ {total} {unit} រួមទាំងប្រាក់ទុកសម្រាប់កម្រៃបញ្ជូន ហើយអ្នកមាន {balance}។",
  "wallet.svc.nothing_to_move": "{mint} គ្មាន {unit} ដើម្បីផ្លាស់ទីទេ។",
  "wallet.svc.consolidate_memo": "ប្រមូលផ្ដុំពី {mint}",
  "wallet.svc.cannot_size_detail":
    "បន្ទាប់ពីកម្រៃបញ្ជូន Lightning {from} មិនអាចផ្លាស់ទីចំនួនដែលមានប្រយោជន៍ទៅ {to} បានទេ។ សូមសាកល្បងផ្លាស់ទីចំនួនជាក់លាក់មួយដែលតិចជាងនេះជំនួសវិញ។",
  "wallet.svc.mint_cannot": "{mint} មិនអាច {action} បានទេ។",
  "wallet.svc.no_nut": "អ្នកចេញប្រាក់មិនប្រកាសថាគាំទ្រ NUT-{nut} ទេ។",
  "wallet.svc.unknown_mint": "ការបង់ប្រាក់នោះដាក់ឈ្មោះអ្នកចេញប្រាក់ដែលអ្នកមិនប្រើ។",
  "wallet.svc.unknown_mint_body":
    "សូមបន្ថែមអ្នកចេញប្រាក់នោះដោយខ្លួនឯងជាមុនសិន បើអ្នកទុកចិត្តវា។ កាបូបមិនដោះប្ដូរអ្វីពីអ្នកចេញប្រាក់ដែលអ្នកមិនបានជ្រើសរើសទេ។",
  "wallet.svc.locked_undelivered":
    "បានចាក់សោភ្ជាប់នឹងកូនសោរបស់អ្នកទទួល ប៉ុន្តែមិនទាន់បានប្រគល់ទេ។ សូមចែករំលែកថូខឹនពីប្រតិបត្តិការនេះ ដើម្បីបញ្ចប់វា។",
  "wallet.svc.swap_lost":
    "អ្នកចេញប្រាក់មិនដែលបញ្ចប់ការប្ដូរនេះទេ ដូច្នេះមិនបានចេញអ្វីសម្រាប់វាទេ។",
  "wallet.svc.mint_lost":
    "អ្នកចេញប្រាក់បានចេញការបញ្ចូលទឹកប្រាក់នេះ ប៉ុន្តែមិនអាចបង្កើតកាក់របស់វាឡើងវិញបានទេ។ ការស្ដារពីឃ្លាសង្គ្រោះរបស់អ្នក នឹងយកកាក់ទាំងនោះមកវិញ។",
  "wallet.svc.swap_unreadable":
    "ការប្ដូរនេះបានរក្សាទុកក្នុងទម្រង់ដែលកំណែនេះមិនអាចដំណើរការឡើងវិញបាន។",
  "wallet.svc.lock_in_doubt": "ការបង់ប្រាក់នេះប្រហែលជាបានសម្រេច ឬប្រហែលជាមិនបានសម្រេច។",
  "wallet.svc.lock_in_doubt_body":
    "មិនបានផ្ញើអ្វីផ្សេងទៀតទេ។ កាបូបរក្សាកាក់ទុក រហូតដល់អ្នកចេញប្រាក់បញ្ជាក់លទ្ធផល។ បើវាបានសម្រេច ថូខឹនដែលបានចាក់សោនឹងបង្ហាញក្នុងផ្នែកសកម្មភាព ដើម្បីឱ្យអ្នកប្រគល់។ បើមិនបានសម្រេចទេ កាក់នឹងត្រឡប់មកវិញ។",
  "wallet.svc.send_spent_by_swap":
    "កាក់ទាំងនេះបានប្ដូរត្រឡប់ចូលកាបូបរបស់អ្នកវិញ មុនពេលមាននរណាទទួលយកថូខឹននេះ ដូច្នេះវាលែងអាចទទួលយកបានទៀតហើយ។ តម្លៃនោះនៅក្នុងសមតុល្យរបស់អ្នក។",
  "wallet.svc.payment_in_doubt_body":
    "កាបូបរក្សាកាក់ទុក រហូតដល់អ្នកចេញប្រាក់បញ្ជាក់លទ្ធផល ដែលនឹងពិនិត្យម្ដងទៀតពេលធ្វើឱ្យស្រស់លើកក្រោយ។ សូមកុំបង់វិក្កយបត្រនេះម្ដងទៀត រហូតដល់ពេលនោះ។",
  "wallet.svc.mint_removed": "អ្នកបានដកអ្នកចេញប្រាក់នេះចេញ ដូច្នេះលែងតាមដានវាទៀតហើយ។",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "បានផ្ទៀងផ្ទាត់តាម QR",
  "contacts.qr.keys_unverified": "បានទទួលកូនសោ មិនទាន់ផ្ទៀងផ្ទាត់",
  "contacts.qr.not_verified": "មិនទាន់ផ្ទៀងផ្ទាត់",
  "contacts.qr.message": "ផ្ញើសារ",
  "contacts.qr.add": "បន្ថែមទំនាក់ទំនង",
  "contacts.qr.scan_title": "ស្កេនកូដ QR",
  "contacts.qr.aim": "តម្រង់កាមេរ៉ារបស់អ្នកទៅកូដ QR របស់គេ",
  "contacts.qr.add_desc": "ទាក់ទងនរណាម្នាក់ដែលមិននៅក្បែរលើបណ្ដាញសំណាញ់។",
  "contacts.qr.peer_id_hint":
    "លេខសម្គាល់អ្នកប្រើមាន 16 តួអក្សរ។ កូដទំនាក់ទំនងចាប់ផ្ដើមដោយ “airhop:”។",
  "contacts.qr.or_scan": "ឬស្កេន QR របស់គេ",
  "contacts.qr.trust_note":
    "មានតែ QR ដែលអ្នកស្កេនដោយកាមេរ៉ារបស់អ្នកប៉ុណ្ណោះ ដែលផ្ទៀងផ្ទាត់កូនសោរបស់ទំនាក់ទំនង។ កូដដែលបិទភ្ជាប់មានកូនសោរបស់គេ ប៉ុន្តែគ្មានភស្តុតាងថាវាមកពីគេទេ។",
  "contacts.qr.peer_id": "លេខសម្គាល់អ្នកប្រើ ឬកូដទំនាក់ទំនង",
  "contacts.qr.peer_id_placeholder": "បិទភ្ជាប់លេខសម្គាល់ ឬកូដទំនាក់ទំនង",
  "contacts.qr.scan_camera_a11y": "ស្កេនកូដ QR ដោយប្រើកាមេរ៉ា",
  "contacts.qr.scan_camera_desc": "ប្រើកាមេរ៉ារបស់អ្នក",
  "contacts.qr.upload_a11y": "បញ្ចូលរូបភាព QR ពីវិចិត្រសាល",
  "contacts.qr.upload": "បញ្ចូលពីវិចិត្រសាល",
  "contacts.qr.upload_desc": "ជ្រើសរូបភាព QR ដែលបានរក្សាទុក",
  "contacts.qr.scan_a11y": "បន្ថែមទំនាក់ទំនងដោយស្កេនកូដ QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "សូមបិទភ្ជាប់លេខសម្គាល់អ្នកប្រើ 16 តួអក្សរ តំណ airhop://peer/… ឬកូដទំនាក់ទំនង។",
  "contacts.scan.camera_label": "ការចូលប្រើកាមេរ៉ា",
  "contacts.scan.camera_purpose": "ស្កេនកូដ QR របស់ទំនាក់ទំនង",
  "contacts.scan.camera_needed":
    "ត្រូវការការចូលប្រើកាមេរ៉ា ដើម្បីស្កេន។ អ្នកនៅតែអាចបន្ថែមតាមលេខសម្គាល់អ្នកប្រើបាន។",
  "contacts.scan.camera_failed":
    "មិនអាចបើកកាមេរ៉ាបានទេ។ សូមបិទកម្មវិធីកាមេរ៉ាផ្សេងៗ ហើយព្យាយាមម្ដងទៀត។",
  "contacts.scan.photo_label": "ការចូលប្រើរូបថត",
  "contacts.scan.photo_purpose": "ស្កេនកូដ QR ដែលអ្នកបានរក្សាទុក",
  "contacts.scan.photo_needed":
    "ត្រូវការការចូលប្រើរូបថត ដើម្បីជ្រើសរូបភាព។ អ្នកនៅតែអាចបន្ថែមតាមលេខសម្គាល់អ្នកប្រើបាន។",
  "contacts.scan.no_qr": "រកមិនឃើញកូដ QR Airhop ក្នុងរូបភាពនោះទេ។",
  "contacts.scan.unreadable": "មិនអាចអានកូដ QR ពីរូបភាពនោះបានទេ។",
  "contacts.scan.bitchat_expired":
    "កូដ bitchat នោះផុតកំណត់ហើយ។ សូមឱ្យម្ចាស់កូដបើក QR របស់គេម្ដងទៀត។",
  "contacts.scan.tampered":
    "កូដ QR នេះមិនត្រឹមត្រូវ៖ កូនសោរបស់វាផ្ទៀងផ្ទាត់មិនកើត។ ប្រហែលជាមាននរណាកែបន្លំវា។",
  "contacts.scan.key_conflict":
    "អ្នកមានកូនសោផ្សេងសម្រាប់ទំនាក់ទំនងនេះរួចហើយ ដូច្នេះមិនបានផ្លាស់ប្ដូរអ្វីទេ។ សូមស្កេនកូដរបស់គេពេលជួបផ្ទាល់ ដើម្បីជំនួសវា។",
  "contacts.scan.already_added": "មាននៅក្នុងទំនាក់ទំនងរបស់អ្នករួចហើយ",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "កំពុងរង់ចាំការចូលប្រើកាមេរ៉ា…",
  "contacts.verify.camera_off": "កាមេរ៉ាបិទ",
  "contacts.verify.open_settings": "បើកការកំណត់",
  "contacts.verify.verified": "បានផ្ទៀងផ្ទាត់",
  "contacts.verify.different": "ទំនាក់ទំនងផ្សេង",
  "contacts.verify.scan_again": "ស្កេនម្ដងទៀត",
  "contacts.verify.failed": "មិនអាចផ្ទៀងផ្ទាត់បាន",
  "contacts.verify.done": "រួចរាល់",
  "contacts.verify.title": "ផ្ទៀងផ្ទាត់ {name}",
  "contacts.verify.aim": "តម្រង់កាមេរ៉ារបស់អ្នកទៅកូដ QR របស់គេ",
  "contacts.verify.camera_off_body":
    "សូមបើកការចូលប្រើកាមេរ៉ាក្នុងការកំណត់ ដើម្បីផ្ទៀងផ្ទាត់តាម QR។",
  "contacts.verify.match_body":
    "កូនសោរបស់ {name} ត្រូវគ្នា។ អ្នកអាចទុកចិត្តទំនាក់ទំនងនេះបាន។",
  "contacts.verify.different_body":
    "QR នេះជារបស់អ្នកផ្សេង។ សូមឱ្យ {name} បង្ហាញកូដផ្ទាល់ខ្លួន។",
  "contacts.verify.tampered_body":
    "QR នេះហាក់ដូចជាមាននរណាកែបន្លំ៖ កូនសោរបស់វាផ្ទៀងផ្ទាត់មិនកើត។",
  "contacts.verify.choose_title": "តើអ្នកចង់ពិនិត្យដោយរបៀបណា?",
  "contacts.verify.choose_body":
    "វិធីទាំងពីរបញ្ជាក់ថា កូនសោនៅលើទូរស័ព្ទនេះពិតជារបស់ {name}។",
  "contacts.verify.method_scan": "ស្កេនកូដរបស់គេ",
  "contacts.verify.method_scan_sub": "អ្នកទាំងពីរនៅជាមួយគ្នា",
  "contacts.verify.method_compare": "ប្រៀបធៀបកូដ",
  "contacts.verify.method_compare_sub": "អានឱ្យគ្នាស្ដាប់តាមការហៅទូរស័ព្ទ",
  "contacts.verify.no_keys":
    "មិនទាន់មានកូនសោសម្រាប់ទំនាក់ទំនងនេះទេ។ សូមផ្ញើសារទៅគេ ឬស្កេនកូដរបស់គេពេលជួបគ្នា។",
  "contacts.verify.compare_title": "អានទាំងនេះឱ្យគ្នាស្ដាប់",
  "contacts.verify.compare_body":
    "សូមអានកូដរបស់អ្នកឱ្យ {name} ស្ដាប់ ដើម្បីឱ្យគេពិនិត្យនៅលើទូរស័ព្ទរបស់គេ។ បន្ទាប់មក សូមពិនិត្យកូដដែលគេអាន ធៀបនឹងកូដរបស់គេនៅទីនេះ។ ម្នាក់ៗសម្គាល់ម្នាក់ទៀតថាបានផ្ទៀងផ្ទាត់ នៅលើទូរស័ព្ទរបស់ខ្លួន។ bitchat មិនបង្ហាញពាក្យបែបនេះទេ ដូច្នេះសូមស្កេនកូដរបស់គេជំនួសវិញ។",
  "contacts.verify.your_code": "កូដរបស់អ្នក",
  "contacts.verify.their_code": "កូដរបស់គេ",
  "contacts.verify.codes_match": "កូដរបស់គេត្រូវគ្នា",
  "contacts.verify.codes_differ": "កូដរបស់គេមិនត្រូវគ្នា",
  "contacts.verify.codes_differ_body":
    "កូនសោនៅលើទូរស័ព្ទនេះ ប្រហែលជាមិនមែនជារបស់ {name} ទេ។ សូមស្កេនកូដរបស់គេពេលជួបផ្ទាល់ មុនពេលអ្នកទុកចិត្តការជជែកនេះ។",
  "contacts.verify.compared_body":
    "កូដដែល {name} អានត្រូវគ្នា ដូច្នេះទំនាក់ទំនងនេះបានផ្ទៀងផ្ទាត់នៅលើទូរស័ព្ទនេះ។ គេសម្គាល់អ្នកថាបានផ្ទៀងផ្ទាត់នៅលើទូរស័ព្ទរបស់គេ។",

  // ---- Settings: shared chrome ----
  "settings.back": "ថយក្រោយ",
  "settings.opens_externally": "{label}, បើកនៅក្រៅកម្មវិធី",
  "settings.share_peer_id": "ចែករំលែកលេខសម្គាល់អ្នកប្រើរបស់អ្នក",
  "settings.share_id_short": "ចែករំលែកលេខសម្គាល់",
  "settings.share_app": "ចែករំលែកកម្មវិធី Airhop",
  "settings.share_app_short": "ចែករំលែកកម្មវិធី",
  "settings.share_app_dialog": "ទាញយក Airhop",
  "settings.share_app_unsupported": "មិនអាចចែករំលែកច្បាប់ចម្លងនេះ",
  "settings.share_app_unsupported_body":
    "ច្បាប់ចម្លង Airhop នេះដំឡើងជាច្រើនផ្នែក ហើយមិនអាចចែករំលែកជាឯកសារតែមួយបានទេ។ សូមទាញយកកំណែឯកសារតែមួយពី GitHub Releases ជំនួសវិញ។",
  "settings.peer_id_sheet.title": "លេខសម្គាល់អ្នកប្រើរបស់អ្នក",
  "settings.peer_id_sheet.copy": "ចម្លងលេខសម្គាល់អ្នកប្រើ",
  "settings.peer_id_sheet.note":
    "វាដំណើរការតែពេលអ្នកទាំងពីរនៅក្នុងរង្វង់ប៊្លូធូសប៉ុណ្ណោះ។ ដើម្បីឱ្យនរណាម្នាក់អាចផ្ញើសារមកអ្នកពីគ្រប់ទីកន្លែង សូមចែករំលែកកូដ QR របស់អ្នកជំនួសវិញ។",

  // ---- Settings: search ----
  "settings.search.placeholder": "ស្វែងរកការកំណត់…",
  "settings.search.a11y": "ស្វែងរកការកំណត់",
  "settings.search.close": "បិទការស្វែងរក",
  "settings.search.clear": "សម្អាតការស្វែងរក",
  "settings.search.hint": "អ្នកអាចរកការកំណត់តាមឈ្មោះ ទោះវានៅទីណាក៏ដោយ។",
  "settings.search.no_results": "គ្មានការកំណត់ណាត្រូវនឹង “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "ទូទៅ",
  "settings.section.general_desc": "មុខងារជាជម្រើស បោះបង់ការផ្ញើ មេឌៀ កំណត់ឡើងវិញ",
  "settings.section.privacy": "ឯកជនភាព និងសុវត្ថិភាព",
  "settings.section.privacy_desc": "ចាក់សោកម្មវិធី ការជូនដំណឹង អ្នកប្រើដែលបានទប់ស្កាត់",
  "settings.section.network": "បណ្ដាញ និងម៉ាស៊ីនមេ",
  "settings.section.network_desc":
    "ប្រើអ៊ីនធឺណិតជំនួស ម៉ាស៊ីនមេ Nostr ភាពត្រូវគ្នាជាមួយ bitchat",
  "settings.section.storage": "ទំហំផ្ទុក និងទិន្នន័យ",
  "settings.section.storage_desc": "ការប្រើប្រាស់ និងឃ្លាំងសម្ងាត់",
  "settings.section.permissions": "ការអនុញ្ញាត",
  "settings.section.permissions_desc": "ប៊្លូធូស ទីតាំង ការជូនដំណឹង កាមេរ៉ា មីក្រូហ្វូន",
  "settings.section.diagnostics": "ព័ត៌មានបច្ចេកទេស",
  "settings.section.diagnostics_desc": "ស្ថានភាពការតភ្ជាប់ និងឧបករណ៍នៅក្បែរ",
  "settings.section.appearance": "រូបរាង",
  "settings.section.appearance_desc": "រចនាប័ទ្ម និងភាសា",
  "settings.section.help": "ជំនួយ និងមតិកែលម្អ",
  "settings.section.help_desc": "ទាក់ទងមកយើង រាយការណ៍បញ្ហា ឬអានសំណួរញឹកញាប់",
  "settings.section.support": "ការគាំទ្រ",
  "settings.section.support_desc": "ជួយឱ្យការអភិវឌ្ឍបន្តដំណើរការ",
  "settings.section.about": "អំពី",
  "settings.section.about_desc": "កំណែ កំណត់ត្រាការផ្លាស់ប្ដូរ និងកូដប្រភព",

  // ---- Settings: group headings ----
  "settings.group.messages": "សារ",
  "settings.group.media": "មេឌៀ",
  "settings.group.reset": "កំណត់ឡើងវិញ",
  "settings.group.always_on": "បើកជានិច្ច",
  "settings.group.lock": "ចាក់សោកម្មវិធី",
  "settings.group.notifications": "ការជូនដំណឹង",
  "settings.group.blocked": "បានទប់ស្កាត់",
  "settings.group.internet": "អ៊ីនធឺណិត",
  "settings.group.local": "មូលដ្ឋាន",
  "settings.group.transports": "មធ្យោបាយបញ្ជូន",
  "settings.group.nearby": "នៅក្បែរ",
  "settings.group.sync": "សមកាលកម្ម",
  "settings.group.theme": "រចនាប័ទ្ម",
  "settings.group.language": "ភាសា",

  // ---- Settings: general ----
  "settings.general.undo": "បោះបង់ការផ្ញើ",
  "settings.general.undo_a11y": "បោះបង់ការផ្ញើ៖ {value}",
  "settings.general.quality_a11y": "កំណត់គុណភាពផ្ទុកឡើងជា {value}",
  "settings.general.undo_desc":
    "ទុកសារដែលបានផ្ញើមួយភ្លែត ដើម្បីឱ្យអ្នកអាចដកវាវិញ មុនពេលវាចេញទៅ",
  "settings.general.undo_off_desc": "ផ្ញើភ្លាមៗ គ្មានការបោះបង់",
  "settings.general.undo_2": "2 វិនាទី",
  "settings.general.undo_2_desc": "ឱកាសខ្លីដើម្បីដកវាវិញ",
  "settings.general.undo_10": "10 វិនាទី",
  "settings.general.undo_10_desc": "រយៈពេលវែងបំផុត",
  "settings.general.quality": "គុណភាពផ្ទុកឡើង",
  "settings.general.quality_desc":
    "អនុវត្តចំពោះរូបថតដែលផ្ញើពីកាមេរ៉ា ឬបណ្ណាល័យរបស់អ្នក។ ទោះជ្រើសកម្រិតណាក៏ដោយ រូបថតនីមួយៗតែងតែបង្រួមឱ្យសមនឹងបណ្ដាញសំណាញ់។",
  "settings.general.quality_low": "ទាប",
  "settings.general.quality_low_desc": "រូបថតតូចបំផុត ផ្ញើលឿនបំផុត",
  "settings.general.quality_medium": "មធ្យម",
  "settings.general.quality_medium_desc": "តុល្យភាពរវាងភាពលម្អិត និងល្បឿន",
  "settings.general.quality_high": "ខ្ពស់",
  "settings.general.quality_high_desc": "រក្សាភាពលម្អិតច្រើនបំផុត",
  "settings.general.show_media": "បង្ហាញមេឌៀដោយស្វ័យប្រវត្តិ",
  "settings.general.show_media_desc":
    "រូបថត និងវីដេអូបង្ហាញក្នុងការជជែក ឬរង់ចាំរហូតដល់អ្នកចុច",
  "settings.general.spam_filter": "តម្រងសារឥតបានការ",
  "settings.general.spam_filter_desc":
    "លាក់សារសាធារណៈពីអ្នកដែលបង្ហោះលឿនពេក និយាយដដែលៗ ឬបញ្ចូលតំណច្រើនពេក។ តម្រងនេះមិនដែលត្រងសារឯកជនទេ។",
  "settings.general.reset": "កំណត់ការកំណត់ឡើងវិញ",
  "settings.general.media_retention": "រក្សាទុកមេឌៀរយៈពេល",
  "settings.general.media_retention_desc":
    "រូបថត វីដេអូ សារសំឡេង និងឯកសារនឹងលុបចោលក្រោយរយៈពេលដែលបានជ្រើស",
  "settings.general.media_retention_sheet":
    "សូមជ្រើសរយៈពេលដែលមេឌៀនៅលើឧបករណ៍នេះ។ មេឌៀដែលបានលុបមិនអាចស្ដារវិញបានទេ។",
  "settings.general.retention_7_desc": "ទុកសល់តិចបំផុត។ ល្អបំផុត បើទូរស័ព្ទខ្លួនឯងជាហានិភ័យ។",
  "settings.general.retention_14_desc":
    "ជម្រើសកណ្ដាល សម្រាប់ពេលគ្មានសញ្ញាមួយ ឬពីរសប្ដាហ៍។",
  "settings.general.retention_30_desc":
    "រក្សាការសន្ទនាឱ្យអានបានយូរបំផុត ហើយទុកច្រើនបំផុតក្នុងទំហំផ្ទុក។",
  "settings.general.message_retention": "សារលុបដោយស្វ័យប្រវត្តិ",
  "settings.general.message_retention_default": "រយៈពេលលំនាំដើមសម្រាប់ការជជែកថ្មី",
  "settings.general.message_retention_default_desc":
    "សម្រាប់សារផ្ទាល់ថ្មី និងសម្រាប់បន្ទប់ ឆានែល និងក្រុមនៅលើទូរស័ព្ទនេះ",
  "settings.general.message_retention_default_sheet":
    "សារផ្ទាល់ថ្មីចាប់ផ្ដើមជាមួយរយៈពេលនេះ ហើយភាគីណាមួយអាចប្ដូរវាក្នុងការជជែក។ បន្ទប់ ឆានែល និងក្រុមអនុវត្តតាមវាតែនៅលើទូរស័ព្ទនេះប៉ុណ្ណោះ ដោយរាប់ចាប់ពីពេលសារនីមួយៗមកដល់។ មិនអាចរារាំងការថតអេក្រង់បានទេ ហើយការបង់ប្រាក់ដែលគេផ្ញើមកអ្នកក្នុងសារផ្ទាល់ នៅតែមានរហូតដល់អ្នកទទួលយក។",
  "settings.general.message_retention_off_desc":
    "សារនៅដដែលរហូតដល់អ្នកសម្អាតការជជែក ឬចាកចេញពីវា",
  "settings.general.message_retention_1_desc": "ទុកសល់តិចបំផុត បើទូរស័ព្ទខ្លួនឯងជាហានិភ័យ",
  "settings.general.message_retention_7_desc": "មួយសប្ដាហ៍ដើម្បីតាមអាន រួចបាត់ទៅ",
  "settings.general.message_retention_30_desc": "រក្សាការសន្ទនាឱ្យអានបានយូរបំផុត",
  "settings.general.message_retention_confirm_title": "លុបសារចាស់ឬ?",
  "settings.general.message_retention_confirm_1":
    "សារដែលចាស់ជាង 1 ថ្ងៃក្នុងបន្ទប់ ឆានែល ក្រុម និងការជជែកដែលចាប់ផ្ដើមពីឆានែលទីតាំង នឹងលុបចេញពីទូរស័ព្ទនេះឥឡូវនេះ រួមទាំងមេឌៀរបស់វាផង។ សារផ្ទាល់ផ្សេងទៀតរក្សារយៈពេលរៀងៗខ្លួន។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",
  "settings.general.message_retention_confirm_7":
    "សារដែលចាស់ជាង 7 ថ្ងៃក្នុងបន្ទប់ ឆានែល ក្រុម និងការជជែកដែលចាប់ផ្ដើមពីឆានែលទីតាំង នឹងលុបចេញពីទូរស័ព្ទនេះឥឡូវនេះ រួមទាំងមេឌៀរបស់វាផង។ សារផ្ទាល់ផ្សេងទៀតរក្សារយៈពេលរៀងៗខ្លួន។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",
  "settings.general.message_retention_confirm_30":
    "សារដែលចាស់ជាង 30 ថ្ងៃក្នុងបន្ទប់ ឆានែល ក្រុម និងការជជែកដែលចាប់ផ្ដើមពីឆានែលទីតាំង នឹងលុបចេញពីទូរស័ព្ទនេះឥឡូវនេះ រួមទាំងមេឌៀរបស់វាផង។ សារផ្ទាល់ផ្សេងទៀតរក្សារយៈពេលរៀងៗខ្លួន។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។",
  "settings.general.reset_desc":
    "ដាក់ការកំណត់ត្រឡប់ទៅលំនាំដើមវិញ ដោយមិនប៉ះពាល់អត្តសញ្ញាណ សារ ទំនាក់ទំនង និងកាបូបរបស់អ្នកឡើយ",
  "settings.general.reset_title": "កំណត់ការកំណត់ឡើងវិញឬ?",
  "settings.general.reset_body":
    "ការកំណត់ត្រឡប់ទៅលំនាំដើមវិញ រួមទាំងរូបរាង ភាសា ការជូនដំណឹង បោះបង់ការផ្ញើ និងការតភ្ជាប់ (ច្រកអ៊ីនធឺណិត ស្ពាន ម៉ាស៊ីនមេ)។ ចាក់សោកម្មវិធី រយៈពេលរក្សាទុកសារ និងមេឌៀ កុងតាក់អ៊ីនធឺណិត Tor និងស្ពាន Tor ព្រមទាំងស្ថានភាពរបស់អ្នក នៅដដែលតាមដែលអ្នកបានកំណត់។ អត្តសញ្ញាណ សារ ទំនាក់ទំនង និងកាបូបរបស់អ្នកមិនរងការប៉ះពាល់ទេ។",
  "settings.general.reset_confirm": "កំណត់ឡើងវិញ",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ភាពសម្ងាត់ទៅមុខ",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet បើកជានិច្ចសម្រាប់សារផ្ទាល់",
  "settings.security.signed_packets": "កញ្ចប់ទិន្នន័យមានហត្ថលេខា",
  "settings.security.signed_packets_desc": "កញ្ចប់ទិន្នន័យនីមួយៗចុះហត្ថលេខាដោយ Ed25519",
  "settings.security.hide_previews": "លាក់ការមើលជាមុនក្នុងការជូនដំណឹង",
  "settings.security.hide_previews_desc":
    "មិនបង្ហាញអ្នកផ្ញើ និងសារលើអេក្រង់ចាក់សោ ដែលបង្ហាញវាដោយមិនចាំបាច់ដោះសោ",
  "settings.security.ring_alerts": "ការជូនដំណឹងរោទ៍",
  "settings.security.ring_alerts_desc":
    "កុងតាក់មេសម្រាប់មុខងាររោទ៍។ ពេលបិទ វាបដិសេធការរោទ៍ទាំងអស់ក្នុងពេលតែមួយ ទោះអ្នកបានអនុញ្ញាតឱ្យទំនាក់ទំនងណាក៏ដោយ។",
  "settings.security.background_notice": "ការជូនដំណឹងផ្ទៃខាងក្រោយ",
  "settings.security.background_notice_desc":
    "អ្នកអាចបិទសំឡេង ឬលាក់វា។ ការជូនដំណឹងសារនៅតែបើក។",
  "settings.security.no_blocked": "គ្មានអ្នកប្រើដែលបានទប់ស្កាត់",
  "settings.security.no_blocked_desc":
    "អ្នកប្រើដែលបានទប់ស្កាត់មិនអាចផ្ញើសារមកអ្នក ឬបង្ហាញលើផ្ទាំង “សំណាញ់” បានទេ",
  "settings.security.unblock_title": "ឈប់ទប់ស្កាត់អ្នកប្រើនេះ",
  "settings.security.unblock": "ឈប់ទប់ស្កាត់",
  "settings.security.unblock_peer": "ឈប់ទប់ស្កាត់ {name}",
  "settings.security.unblock_body":
    "{name} នឹងអាចផ្ញើសារមកអ្នកម្ដងទៀត ហើយនឹងបង្ហាញលើផ្ទាំង “សំណាញ់” វិញ ពេលនៅក្បែរ។",
  "settings.security.app_lock": "ចាក់សោ Airhop",
  "settings.security.app_lock_desc":
    "ទាមទារការចាក់សោអេក្រង់ទូរស័ព្ទរបស់អ្នក (Face ID ស្នាមម្រាមដៃ ឬលេខកូដសម្ងាត់) ដើម្បីបើក Airhop។ បើទូរស័ព្ទលែងមានការចាក់សោអេក្រង់ មុខងារនេះនឹងបិទខ្លួនឯង ជំនួសឱ្យការចាក់សោអ្នកនៅខាងក្រៅ។",
  "settings.security.app_lock_auth_prompt": "បញ្ជាក់ថាជាអ្នក ដើម្បីបើកចាក់សោកម្មវិធី",
  "settings.security.app_lock_after": "ចាក់សោដោយស្វ័យប្រវត្តិ",
  "settings.security.app_lock_after_desc":
    "រយៈពេលដែល Airhop អាចនៅផ្ទៃខាងក្រោយ មុនពេលវាសួរម្ដងទៀត។",
  "settings.security.lock_immediately": "ភ្លាមៗ",
  "settings.security.lock_after_1m": "ក្រោយ 1 នាទី",
  "settings.security.lock_after_5m": "ក្រោយ 5 នាទី",
  "settings.security.lock_after_30m": "ក្រោយ 30 នាទី",
  "settings.security.app_lock_no_screen_lock": "កំណត់ការចាក់សោអេក្រង់ជាមុនសិន",
  "settings.security.app_lock_no_screen_lock_body":
    "“ចាក់សោកម្មវិធី” បើក Airhop ដោយប្រើការចាក់សោអេក្រង់ផ្ទាល់របស់ទូរស័ព្ទ ប៉ុន្តែទូរស័ព្ទនេះគ្មានទេ។ សូមបន្ថែមលេខកូដសម្ងាត់ PIN ឬលំនាំក្នុងការកំណត់ទូរស័ព្ទ រួចបើកមុខងារនេះ។",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ប្រើអ៊ីនធឺណិតជំនួស",
  "settings.network.internet_desc":
    "បន្តតាមម៉ាស៊ីនមេ Nostr ពេលអ្នកប្រើលើបណ្ដាញសំណាញ់នៅក្រៅរង្វង់",
  "settings.network.internet_off_title": "បិទអ៊ីនធឺណិតឬ?",
  "settings.network.internet_off_body":
    "Airhop នឹងដំណើរការតែលើប៊្លូធូសប៉ុណ្ណោះ។ វាឈប់ទាក់ទងម៉ាស៊ីនមេ Nostr ទាំងអស់ ហើយ Tor ច្រកអ៊ីនធឺណិត និងស្ពានបណ្ដាញសំណាញ់ផ្អាក រហូតដល់អ៊ីនធឺណិតបើកវិញ។ ការជជែកតាមប៊្លូធូសនៅក្បែរនៅតែដំណើរការ។",
  "settings.network.turn_off": "បិទ",
  "settings.network.discovery": "ការស្វែងរកម៉ាស៊ីនមេតាមទីតាំង",
  "settings.network.discovery_desc":
    "ជ្រើសម៉ាស៊ីនមេដែលនៅជិតបំផុតសម្រាប់ក្រឡាទីតាំងដោយស្វ័យប្រវត្តិ ពីម៉ាស៊ីនមេជាង 300 ដែលនៅរាយប៉ាយ",
  "settings.network.discovery_needs_relay": "បន្ថែមម៉ាស៊ីនមេផ្ទាល់ខ្លួនជាមុនសិន",
  "settings.network.discovery_needs_relay_body":
    "ការស្វែងរកដោយស្វ័យប្រវត្តិ គឺជាអ្វីដែលនាំ Airhop ទៅកាន់ម៉ាស៊ីនមេដែលនៅជិតបំផុត។ ការបិទវាសមហេតុផលតែពេលអ្នកបានខ្ទាស់ម៉ាស៊ីនមេផ្ទាល់ខ្លួនខាងក្រោមរួចហើយ ដូច្នេះសូមបន្ថែមយ៉ាងហោចណាស់មួយជាមុនសិន។",
  "settings.network.custom_only_title": "ប្រើតែម៉ាស៊ីនមេផ្ទាល់ខ្លួនរបស់អ្នកឬ?",
  "settings.network.custom_only_body":
    "ឆានែលទីតាំង និងស្ពានបណ្ដាញសំណាញ់នឹងឈប់ជ្រើសម៉ាស៊ីនមេដែលនៅជិតបំផុតដោយស្វ័យប្រវត្តិ ហើយប្រើតែម៉ាស៊ីនមេដែលអ្នកបានបន្ថែម។ ការនេះអាចកាត់បន្ថយការឈានដល់ ហើយអ្នកប្រហែលជាលែងជួបអ្នកប្រើ bitchat ដែលប្រមូលផ្ដុំនៅម៉ាស៊ីនមេដែលនៅជិតបំផុត។",
  "settings.network.custom": "ម៉ាស៊ីនមេផ្ទាល់ខ្លួន",
  "settings.network.custom_desc":
    "បន្ថែមម៉ាស៊ីនមេផ្ទាល់ខ្លួនសម្រាប់ឆានែលទីតាំង និងស្ពានបណ្ដាញសំណាញ់",
  "settings.network.dm_relays": "ម៉ាស៊ីនមេសារ",
  "settings.network.dm_relays_desc":
    "សារផ្ទាល់ និងឆានែលឯកជនតែងតែប្រើម៉ាស៊ីនមេទាំងនេះ។ ម៉ាស៊ីនមេផ្ទាល់ខ្លួនមិនប្ដូរពួកវាទេ។",
  "settings.network.discovery_back_on": "ការស្វែងរកម៉ាស៊ីនមេតាមទីតាំងបានបើកវិញ",
  "settings.network.discovery_back_on_body":
    "នោះជាម៉ាស៊ីនមេផ្ទាល់ខ្លួនចុងក្រោយរបស់អ្នក។ ឆានែលទីតាំងត្រូវការកន្លែងបង្ហោះ ដូច្នេះ Airhop កំពុងជ្រើសម៉ាស៊ីនមេដែលនៅជិតបំផុតដោយស្វ័យប្រវត្តិម្ដងទៀត។",
  "settings.network.add_relay": "បន្ថែមម៉ាស៊ីនមេ",
  "settings.network.remove_relay": "ដក {url} ចេញ",
  "settings.network.add_short": "បន្ថែម",
  "settings.network.relay_duplicate": "ម៉ាស៊ីនមេនោះមានក្នុងបញ្ជីរបស់អ្នករួចហើយ។",
  "settings.network.relay_invalid":
    "សូមបញ្ចូលអាសយដ្ឋានម៉ាស៊ីនមេដែលត្រឹមត្រូវ ឧទាហរណ៍ relay.example.com។ ត្រូវការលេខច្រកតែពេលម៉ាស៊ីនមេមិនប្រើលេខច្រកលំនាំដើម។ មិនអនុញ្ញាតអាសយដ្ឋាន IP និងឈ្មោះមូលដ្ឋានទេ។",
  "settings.network.lan": "បណ្ដាញមូលដ្ឋាន",
  "settings.network.lan_desc":
    "ទាក់ទងមនុស្សនៅលើវ៉ាយហ្វាយតែមួយ រួមទាំងរវាង iPhone និង Android។ ឧបករណ៍ផ្សេងទៀតនៅលើបណ្ដាញអាចដឹងថាអ្នកកំពុងប្រើ Airhop។",
  "settings.network.lan_searching": "គ្មានឧបករណ៍ Airhop នៅលើបណ្ដាញនេះ",
  "settings.network.lan_active": "បានភ្ជាប់នៅលើបណ្ដាញនេះ",
  "settings.network.lan_unavailable": "មិនបានភ្ជាប់បណ្ដាញវ៉ាយហ្វាយ",
  "settings.network.lan_permission": "ការចូលប្រើបណ្ដាញមូលដ្ឋានបិទសម្រាប់ Airhop",
  "settings.network.lan_unsupported": "មិនមាននៅលើឧបករណ៍នេះ",
  "settings.network.lan_foreground":
    "ផ្អាកពេល Airhop នៅផ្ទៃខាងក្រោយ។ ប៊្លូធូសនៅតែដំណើរការ។",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ផ្ទេររូបថត និងឯកសារលឿនជាងរវាងទូរស័ព្ទពីរដែលប្រើប្រព័ន្ធដូចគ្នា។ ប៊្លូធូសនៅតែបញ្ជូនអ្វីៗទាំងអស់ ទោះបើក ឬបិទមុខងារនេះ។",
  "settings.network.wifi_unstable":
    "បានផ្អាក។ វារំខានវ៉ាយហ្វាយលើទូរស័ព្ទនេះម្ដងហើយម្ដងទៀត។ សូមបិទ ហើយបើកវាវិញ ដើម្បីព្យាយាមម្ដងទៀត។",
  "settings.network.wifi_pair": "ការផ្គូផ្គង",
  "settings.network.wifi_paired": "ឧបករណ៍ដែលបានផ្គូផ្គង",
  "settings.network.wifi_pair_find": "ស្វែងរកឧបករណ៍",
  "settings.network.wifi_pair_find_desc":
    "ស្វែងរក iPhone នៅក្បែរដែលកំពុងបង្ហាញខ្លួន។ ទូរស័ព្ទទាំងពីរត្រូវការ iOS 26 ឬថ្មីជាងនេះ។",
  "settings.network.wifi_pair_show": "បង្ហាញ iPhone នេះ",
  "settings.network.wifi_pair_show_desc":
    "អនុញ្ញាតឱ្យ iPhone នៅក្បែររកឃើញ iPhone នេះ។ ម្នាក់ស្វែងរក ម្នាក់ទៀតបង្ហាញ ក្នុងពេលតែមួយ។",
  "settings.network.wifi_pair_find_action": "ជ្រើស iPhone នៅក្បែរ",
  "settings.network.wifi_pair_show_action": "ឱ្យគេរកឃើញ iPhone នេះ",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware មិនអាចប្រើបានឥឡូវនេះ",
  "settings.network.wifi_pair_forget": "ដកការផ្គូផ្គងចេញក្នុងកម្មវិធីការកំណត់",
  "settings.network.bitchat": "ភាពត្រូវគ្នាជាមួយ bitchat",
  "settings.network.bitchat_desc":
    "បណ្ដាញសំណាញ់ BLE ដូចគ្នានឹង bitchat ហើយធ្វើការជាមួយគ្នាបានពេញលេញ។ មុខងារនេះបើកជានិច្ច ហើយមិនអាចបិទបានទេ។",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "ដំណើរការនៅផ្ទៃខាងក្រោយ",
  "settings.conn.background_desc": "រក្សាបណ្ដាញសំណាញ់ឱ្យដំណើរការពេល Airhop បិទ",
  "settings.conn.background_on_title": "រក្សាបណ្ដាញសំណាញ់ឱ្យដំណើរការឬ?",
  "settings.conn.background_on_body":
    "Airhop នៅតែបញ្ជូនបន្ត និងទទួលសារ ពេលវាបិទ ដូច្នេះសារមកដល់ពេលអ្នកមិននៅ។ Android បង្ហាញការជូនដំណឹងដែលនៅជាប់ ពេលវាកំពុងដំណើរការ។",
  "settings.conn.background_off_title": "បញ្ឈប់បណ្ដាញសំណាញ់ពេល Airhop បិទឬ?",
  "settings.conn.background_off_body":
    "សារនឹងមកដល់តែពេល Airhop បើកប៉ុណ្ណោះ ហើយទូរស័ព្ទនេះឈប់បញ្ជូនបន្តសារសម្រាប់អ្នកនៅក្បែរ។ ការជូនដំណឹងដែលនៅជាប់នឹងបាត់ទៅ។",
  "settings.conn.autostart": "ចាប់ផ្ដើមដោយស្វ័យប្រវត្តិ",
  "settings.conn.autostart_desc":
    "ចាប់ផ្ដើមបណ្ដាញសំណាញ់ឡើងវិញ បន្ទាប់ពីទូរស័ព្ទរបស់អ្នកចាប់ផ្ដើមឡើងវិញ",
  "settings.conn.autostart_on_title":
    "ចាប់ផ្ដើម Airhop បន្ទាប់ពីចាប់ផ្ដើមទូរស័ព្ទឡើងវិញឬ?",
  "settings.conn.autostart_on_body":
    "Airhop ចាប់ផ្ដើមខ្លួនឯង ហើយចូលរួមបណ្ដាញសំណាញ់វិញ នៅពេលទូរស័ព្ទរបស់អ្នកចាប់ផ្ដើមឡើងវិញលើកក្រោយ ដោយគ្មានការជូនដំណឹងរហូតដល់វាចាប់ផ្ដើម។ ក្រុមហ៊ុនផលិតទូរស័ព្ទខ្លះរារាំងការនេះ លុះត្រាតែអ្នកអនុញ្ញាតវាក្នុងការកំណត់ថ្មរបស់ពួកគេផងដែរ។",
  "settings.conn.autostart_off_title": "ឈប់ចាប់ផ្ដើមបន្ទាប់ពីចាប់ផ្ដើមទូរស័ព្ទឡើងវិញឬ?",
  "settings.conn.autostart_off_body":
    "Airhop នៅតែបិទ បន្ទាប់ពីទូរស័ព្ទរបស់អ្នកចាប់ផ្ដើមឡើងវិញ រហូតដល់អ្នកបើកវាដោយខ្លួនឯង។",
  "settings.conn.live_voice": "សំឡេងផ្ទាល់",
  "settings.conn.live_voice_desc": "និយាយជាមួយអ្នកនៅក្បែរដូចវិទ្យុទាក់ទង",
  "settings.conn.live_voice_on_title": "បើកសំឡេងផ្ទាល់ឬ?",
  "settings.conn.live_voice_on_body":
    "ការចុចមីក្រូហ្វូនឱ្យជាប់ ផ្ញើសំឡេងរបស់អ្នកទៅគ្រប់គ្នាក្នុងរង្វង់ប៊្លូធូសពេលអ្នកនិយាយ ហើយសំឡេងរបស់ពួកគេចាក់លើទូរស័ព្ទរបស់អ្នក។ ពេលអ្នកលែងដៃ សំឡេងដដែលនេះក៏ផ្ញើជាសារសំឡេងផងដែរ។",
  "settings.conn.live_voice_off_title": "បិទសំឡេងផ្ទាល់ឬ?",
  "settings.conn.live_voice_off_body":
    "អ្នកលែងអាចនិយាយផ្ទាល់បានទៀត ហើយសំឡេងផ្ទាល់ពីអ្នកដទៃមិនចាក់ទេ។ វានៅតែមកដល់ជាសារសំឡេង។",
  "settings.conn.live_video": "វីដេអូផ្ទាល់",
  "settings.conn.live_video_desc":
    "ផ្សាយកាមេរ៉ារបស់អ្នកទៅអ្នកនៅក្បែរ ហើយមើលការផ្សាយរបស់ពួកគេ",
  "settings.conn.live_video_on_title": "បើកវីដេអូផ្ទាល់ឬ?",
  "settings.conn.live_video_on_body":
    "អ្នកអាចផ្សាយផ្ទាល់ពីកាមេរ៉ាទៅអ្នកក្នុងរង្វង់ប៊្លូធូស ហើយការផ្សាយរបស់ពួកគេបង្ហាញក្នុងការជជែករបស់អ្នក ព្រមទាំងថតទុកលើទូរស័ព្ទនេះ។",
  "settings.conn.live_video_off_title": "បិទវីដេអូផ្ទាល់ឬ?",
  "settings.conn.live_video_off_body":
    "អ្នកលែងអាចផ្សាយផ្ទាល់បានទៀត ហើយការផ្សាយពីអ្នកដទៃមិនបង្ហាញ ឬថតទុកទេ។ ការផ្សាយខ្លីនៅតែមកដល់ជាវីដេអូធម្មតា។",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "ការបញ្ជូនតាម Tor",
  "settings.conn.tor_desc": "បញ្ជូនចរាចរណ៍ Nostr តាម Tor ដើម្បីឯកជនភាពបន្ថែម",
  "settings.conn.tor_on_title": "បញ្ជូនចរាចរណ៍ Nostr តាម Tor ឬ?",
  "settings.conn.tor_on_body":
    "ម៉ាស៊ីនមេ Nostr ឈប់ឃើញអាសយដ្ឋាន IP របស់អ្នក។ ការតភ្ជាប់ចំណាយពេលយូរជាង ហើយសារមកដល់យឺតជាង។ ប៊្លូធូសមិនរងផលប៉ះពាល់ទេ។",
  "settings.conn.tor_off_title": "បិទការបញ្ជូនតាម Tor ឬ?",
  "settings.conn.tor_off_body":
    "ចរាចរណ៍ Nostr ត្រឡប់ទៅប្រើការតភ្ជាប់ធម្មតារបស់អ្នកវិញ ដូច្នេះម៉ាស៊ីនមេឃើញអាសយដ្ឋាន IP របស់អ្នកម្ដងទៀត។ ប៊្លូធូសមិនរងផលប៉ះពាល់ទេ ទោះបើក ឬបិទ។",
  "settings.conn.tor_unavailable": "ការបញ្ជូនតាម Tor មិនមាននៅក្នុងកំណែនេះទេ។",
  "settings.conn.tor_timeout":
    "Tor មិនទាន់តភ្ជាប់នៅឡើយទេ។ វានៅតែបើក ហើយបន្តព្យាយាម។ ផ្ទាំង “សំណាញ់” នឹងប្រាប់ពេលវាកំពុងបញ្ជូនចរាចរណ៍ ឬប្រសិនបើបណ្ដាញនេះកំពុងរារាំងវា។",
  "settings.conn.tor_failed":
    "មិនអាចចាប់ផ្ដើម Tor បានទេ។ សូមរង់ចាំបន្តិច រួចព្យាយាមម្ដងទៀត។",
  "settings.conn.tor_bad_bridges":
    "Tor មិនអាចប្រើជួរស្ពាន Tor ទាំងនេះបានទេ។ សូមពិនិត្យវា ឬជ្រើសការតភ្ជាប់ផ្សេង។",
  "settings.conn.tor_port_busy":
    "កម្មវិធីផ្សេងកំពុងប្រើលេខច្រកដែល Tor ត្រូវការ ជាញឹកញាប់គឺកម្មវិធីផ្សេងដែលដំណើរការ Tor។ សូមបិទវា រួចព្យាយាមម្ដងទៀត។",
  "settings.tor.status": "ស្ថានភាព Tor",
  "settings.tor.connection": "ការតភ្ជាប់",
  "settings.tor.mode_off": "ផ្ទាល់",
  "settings.tor.mode_off_desc":
    "តភ្ជាប់ទៅ Tor ដោយផ្ទាល់។ លឿនបំផុត ប៉ុន្តែអ្នកណាដែលតាមដានបណ្ដាញនេះអាចឃើញថាអ្នកប្រើ Tor។",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "លាក់ការប្រើ Tor របស់អ្នក ហើយនៅតែដំណើរការនៅកន្លែងដែលគេរារាំងស្ពាន Tor។ ចំណាយពេលតភ្ជាប់យូរបំផុត។",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "លាក់ការប្រើ Tor របស់អ្នក។ លឿនជាង Snowflake ប៉ុន្តែស្ពាន Tor ទាំងនេះជាសាធារណៈ ហើយបណ្ដាញខ្លះរារាំងពួកវា។",
  "settings.tor.mode_custom": "ស្ពាន Tor ផ្ទាល់ខ្លួន",
  "settings.tor.mode_custom_desc":
    "ប្រើជួរស្ពាន Tor ប្រភេទ obfs4 ឬ WebTunnel ពី bridges.torproject.org។ សូមសាកល្បងជម្រើសនេះ ពេលជម្រើសផ្សេងទៀតបរាជ័យ។",
  "settings.tor.custom_placeholder": "បិទភ្ជាប់ជួរស្ពាន Tor មួយក្នុងមួយបន្ទាត់",
  "settings.tor.custom_apply_hint": "សូមចុចនៅក្រៅប្រអប់ ដើម្បីតភ្ជាប់។",
  "settings.tor.custom_empty": "សូមបន្ថែមជួរស្ពាន Tor យ៉ាងហោចណាស់មួយជាមុនសិន។",
  "settings.tor.recovered":
    "Tor មិនបានចាប់ផ្ដើមរួចរាល់កាលពីលើកមុន ដូច្នេះចរាចរណ៍អ៊ីនធឺណិតកំពុងផ្អាក។ សូមព្យាយាមម្ដងទៀត ឬបិទ Tor ដើម្បីប្រើអ៊ីនធឺណិតដោយគ្មានវា។",
  "settings.tor.retry": "ព្យាយាមម្ដងទៀត",
  "settings.conn.mint_clearnet": "អនុញ្ញាតចរាចរណ៍អ្នកចេញប្រាក់តាមអ៊ីនធឺណិតធម្មតា",
  "settings.conn.mint_clearnet_desc":
    "នៅលើ iOS Tor គ្របដណ្ដប់តែ Nostr ប៉ុណ្ណោះ។ សូមទុកឱ្យបិទ ដើម្បីរារាំងសំណើទៅអ្នកចេញប្រាក់។ ecash តាមបណ្ដាញសំណាញ់នៅតែដំណើរការ ទោះបើក ឬបិទ។",
  "settings.conn.gateway": "ច្រកអ៊ីនធឺណិត",
  "settings.conn.gateway_desc":
    "ចែករំលែកការតភ្ជាប់របស់អ្នកឱ្យទូរស័ព្ទនៅក្បែរដែលគ្មានអ៊ីនធឺណិត ដើម្បីឱ្យវានៅតែអាចចូលដល់ឆានែលទីតាំង",
  "settings.conn.gateway_on_title": "បើកច្រកអ៊ីនធឺណិតឬ?",
  "settings.conn.gateway_on_body":
    "ទូរស័ព្ទនៅក្បែរដែលគ្មានការតភ្ជាប់ផ្ទាល់ខ្លួន នឹងផ្ញើ និងទទួលសារឆានែលទីតាំងតាមរយៈការតភ្ជាប់របស់អ្នក។ វាប្រើទិន្នន័យទូរស័ព្ទចល័ត និងថ្មរបស់អ្នក។ សារទាំងនោះជាការបង្ហោះសាធារណៈដែលអ្នកសរសេរបានចុះហត្ថលេខា ដូច្នេះអ្នកអាចអាន ប៉ុន្តែមិនអាចកែប្រែអ្វីដែលឆ្លងកាត់បានទេ។",
  "settings.conn.gateway_off_title": "បិទច្រកអ៊ីនធឺណិតឬ?",
  "settings.conn.gateway_off_body":
    "ទូរស័ព្ទនៅក្បែរដែលគ្មានអ៊ីនធឺណិត ឈប់ចូលដល់ឆានែលទីតាំងតាមរយៈការតភ្ជាប់របស់អ្នក។ សាររបស់អ្នកផ្ទាល់មិនរងផលប៉ះពាល់ទេ។",
  "settings.conn.bridge": "ស្ពានបណ្ដាញសំណាញ់",
  "settings.conn.bridge_desc":
    "ភ្ជាប់ការជជែកសាធារណៈ #bluetooth នៃតំបន់នេះ ជាមួយក្រុមអ្នកប្រើប៊្លូធូសផ្សេងទៀតដែលនៅក្រៅរង្វង់ តាមអ៊ីនធឺណិត",
  "settings.conn.bridge_on_title": "បើកស្ពានបណ្ដាញសំណាញ់ឬ?",
  "settings.conn.bridge_on_body":
    "សារសាធារណៈ #bluetooth របស់អ្នកនឹងបង្ហោះទៅភូមិរបស់អ្នកតាមអ៊ីនធឺណិត ដើម្បីឱ្យមនុស្សនៅក្រៅរង្វង់ប៊្លូធូសអាចអានវាបាន។ ទូរស័ព្ទរបស់អ្នកក៏នាំយកសារឆ្លងស្ពានរបស់ទូរស័ព្ទនៅក្បែរ ដោយប្រើទិន្នន័យរបស់អ្នកផងដែរ។ សារឯកជនមិនដែលឆ្លងស្ពានទេ ហើយ “តែនៅក្បែរ” រក្សាសារនីមួយៗឱ្យនៅតែក្នុងតំបន់។",
  "settings.conn.bridge_off_title": "បិទស្ពានបណ្ដាញសំណាញ់ឬ?",
  "settings.conn.bridge_off_body":
    "សារសាធារណៈ #bluetooth របស់អ្នកនៅក្នុងរង្វង់ប៊្លូធូសវិញ ហើយទូរស័ព្ទរបស់អ្នកឈប់នាំយកសារឆ្លងស្ពានសម្រាប់អ្នកដទៃ។",
  "settings.conn.bridge_needs_location": "ស្ពានបណ្ដាញសំណាញ់ត្រូវការទីតាំង",
  "settings.conn.bridge_needs_location_desc":
    "វារកភូមិរបស់អ្នកដោយការកំណត់ទីតាំង។ សូមអនុញ្ញាតទីតាំង ដើម្បីចាប់ផ្ដើមភ្ជាប់ស្ពាន។",
  "settings.conn.grant_location": "អនុញ្ញាតការចូលប្រើទីតាំង",
  "settings.conn.grant_short": "អនុញ្ញាត",
  "settings.conn.internet_off": "អ៊ីនធឺណិតបិទ",
  "settings.conn.internet_off_desc":
    "Tor ស្ពាន និងច្រកអ៊ីនធឺណិត សុទ្ធតែប្រើអ៊ីនធឺណិត។ សូមបើក “ប្រើអ៊ីនធឺណិតជំនួស” ក្នុងផ្នែក “បណ្ដាញ និងម៉ាស៊ីនមេ” ដើម្បីប្រើពួកវា។",
  "settings.conn.turn_on": "បើក",
  "settings.conn.turn_off": "បិទ",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "ចរាចរណ៍បណ្ដាញសំណាញ់",
  "settings.storage.storage_usage": "ការប្រើប្រាស់ទំហំផ្ទុក",
  "settings.storage.storage_usage_desc": "សារ ecash និងឯកសារភ្ជាប់ក្នុងឃ្លាំងសម្ងាត់",
  "settings.storage.session_usage": "វគ្គនេះ · បានផ្ញើ {sent} បានទទួល {received}",
  "settings.storage.cache": "ឃ្លាំងសម្ងាត់",
  "settings.storage.cache_desc": "ឯកសារភ្ជាប់ {size}",
  "settings.storage.clear_cache": "សម្អាតឃ្លាំងសម្ងាត់ឯកសារភ្ជាប់",
  "settings.storage.clear": "សម្អាត",
  "settings.storage.clear_title": "សម្អាតមេឌៀក្នុងឃ្លាំងសម្ងាត់ឬ?",
  "settings.storage.clear_body":
    "រូបថត វីដេអូ សារសំឡេង និងឯកសារ នឹងដកចេញពីឧបករណ៍នេះ ទាំងដែលបានផ្ញើ និងបានទទួល។ មិនអាចទាញយកវាម្ដងទៀតបានទេ៖ ពពុះសាររបស់វានឹងប្រាប់ដូច្នេះ ហើយអ្នកអាចសុំអ្នកផ្ញើឱ្យផ្ញើម្ដងទៀត។ សារ និងកាបូបមិនរងការប៉ះពាល់ទេ។",
  "settings.storage.cleared": "បានសម្អាតឃ្លាំងសម្ងាត់",
  "settings.storage.freed": "បានសម្អាតទំហំ {size}។",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ប៊្លូធូស",
  "settings.permissions.bluetooth_desc":
    "ស្វែងរកឧបករណ៍នៅក្បែរ និងបញ្ជូនបន្តសាររវាងឧបករណ៍ទាំងនោះ។ បើគ្មានវា បណ្ដាញសំណាញ់មិនអាចដំណើរការបានទេ។",
  "settings.permissions.location": "ទីតាំង",
  "settings.permissions.location_desc":
    "បើកឆានែលតំបន់នៅក្បែរ។ បើគ្មានវា ឆានែលទាំងនោះនៅតែបិទ ហើយបណ្ដាញសំណាញ់ប៊្លូធូសនៅតែដំណើរការដូចធម្មតា។",
  "settings.permissions.notifications": "ការជូនដំណឹង",
  "settings.permissions.notifications_desc":
    "ទទួលការជូនដំណឹងអំពីសារថ្មី ពេល Airhop មិននៅលើអេក្រង់។ បើគ្មានវា អ្នកឃើញសារតែពេលអ្នកបើក Airhop ប៉ុណ្ណោះ។",
  "settings.permissions.camera": "កាមេរ៉ា",
  "settings.permissions.camera_desc":
    "ស្កេនកូដ QR និងថតរូប ឬវីដេអូដើម្បីផ្ញើ។ បើគ្មានវា អ្នកនៅតែអាចចែករំលែកមេឌៀពីបណ្ណាល័យរបស់អ្នកបាន។",
  "settings.permissions.photos": "រូបថត",
  "settings.permissions.photos_desc":
    "ផ្ញើរូបថតពីបណ្ណាល័យរបស់អ្នក និងរក្សាទុកមេឌៀដែលបានទទួល។ បើគ្មានវា អ្នកនៅតែអាចថត និងផ្ញើរូបថតថ្មីដោយប្រើកាមេរ៉ាបាន។",
  "settings.permissions.microphone": "មីក្រូហ្វូន",
  "settings.permissions.microphone_desc":
    "ថត និងផ្ញើសារសំឡេង ឬប្រើសំឡេងផ្ទាល់។ បើគ្មានវា សារសំឡេង និងសំឡេងផ្ទាល់នឹងមិនដំណើរការទេ។",
  "settings.permissions.allow": "ផ្ដល់ការអនុញ្ញាតនេះ",
  "settings.permissions.open_settings": "បើកការកំណត់ប្រព័ន្ធ ដើម្បីប្ដូរការអនុញ្ញាតនេះ",
  "settings.permissions.system": "ប្រព័ន្ធ",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ការតភ្ជាប់ប៊្លូធូស",
  "settings.diag.ble_links_desc": "ឧបករណ៍ដែលទូរស័ព្ទនេះតភ្ជាប់ដោយផ្ទាល់",
  "settings.diag.lan": "បណ្ដាញមូលដ្ឋាន",
  "settings.diag.lan_desc": "ទូរស័ព្ទនៅលើបណ្ដាញវ៉ាយហ្វាយតែមួយ",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ពីទូរស័ព្ទទៅទូរស័ព្ទដោយគ្មានរ៉ោតទ័រ",
  "settings.diag.wifi_active": "កំពុងដំណើរការ",
  "settings.diag.wifi_unsupported": "មិនគាំទ្រលើឧបករណ៍នេះ",
  "settings.diag.wifi_permission": "ត្រូវបានរារាំងដោយការអនុញ្ញាត",
  "settings.diag.wifi_unavailable": "មិនអាចប្រើបានឥឡូវនេះ",
  "settings.diag.wifi_unpaired": "គ្មានឧបករណ៍បានផ្គូផ្គង",
  "settings.diag.wifi_unknown": "កំពុងរង់ចាំវិទ្យុ",
  "settings.diag.relays": "ម៉ាស៊ីនមេ Nostr",
  "settings.diag.relays_desc": "ប្រើសម្រាប់ឆានែលទីតាំង និងការទាក់ទងតាមអ៊ីនធឺណិត",
  "settings.diag.connected": "បានភ្ជាប់",
  "settings.diag.disconnected": "មិនបានភ្ជាប់",
  "settings.diag.peer_direct": "ការតភ្ជាប់ផ្ទាល់",
  "settings.diag.peer_relayed": "ទទួលតាមរយៈឧបករណ៍ផ្សេង",
  "settings.diag.peer_relay_direct": "ឧបករណ៍បញ្ជូនបន្ត · ការតភ្ជាប់ផ្ទាល់",
  "settings.diag.peer_relay_relayed": "ឧបករណ៍បញ្ជូនបន្ត · ទទួលតាមរយៈឧបករណ៍ផ្សេង",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "គ្មានការវាស់សញ្ញា",
  "settings.diag.no_peers": "គ្មាននរណាម្នាក់ក្នុងរង្វង់",
  "settings.diag.gcs_size": "ទំហំតម្រង",
  "settings.diag.gcs_size_desc": "តម្រងសមកាលកម្មធំបំផុតដែលបានផ្សាយចេញ",
  "settings.diag.fpr": "អត្រាវិជ្ជមានមិនពិត",
  "settings.diag.fpr_desc":
    "ញឹកញាប់ប៉ុណ្ណាដែលតម្រងអះអាងថាមានកញ្ចប់ទិន្នន័យដែលទូរស័ព្ទនេះមិនមាន",
  "settings.diag.footnote":
    "មិនអាចប្ដូរអ្វីនៅទីនេះបានទេ។ តម្លៃទាំងនេះថេរ ដើម្បីឱ្យ Airhop នៅតែត្រូវគ្នាជាមួយ bitchat។",
  "settings.diag.share": "ចែករំលែកព័ត៌មានបច្ចេកទេស",
  "settings.diag.share_desc":
    "ព័ត៌មានលម្អិតអំពីមធ្យោបាយបញ្ជូន និងការកំណត់ សម្រាប់របាយការណ៍បញ្ហា។ មិនរួមបញ្ចូលសារ ឈ្មោះ និងកូនសោទេ។",
  "settings.diag.share_fallback":
    "មិនអាចបើកការចែករំលែកបានទេ។ បានចម្លងរបាយការណ៍ជំនួសវិញ។",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "កំណត់រូបរាងជា {value}",
  "settings.theme.light": "ភ្លឺ",
  "settings.theme.light_desc": "ប្រើពណ៌ភ្លឺជានិច្ច",
  "settings.theme.dark": "ងងឹត",
  "settings.theme.dark_desc": "ប្រើពណ៌ងងឹតជានិច្ច",
  "settings.language.en": "អង់គ្លេស",
  "settings.language.am": "អាំហារិក",
  "settings.language.ar": "អារ៉ាប់",
  "settings.language.as": "អាសាមីស",
  "settings.language.bn": "បង់ក្លា",
  "settings.language.my": "ភូមា",
  "settings.language.zh_hans": "ចិន (អក្សរកាត់)",
  "settings.language.zh_hant": "ចិន (អក្សរពេញ)",
  "settings.language.nl": "ហូឡង់",
  "settings.language.fil": "ហ្វ៊ីលីពីន",
  "settings.language.fr": "បារាំង",
  "settings.language.ka": "ហ្សកហ្ស៊ី",
  "settings.language.de": "អាល្លឺម៉ង់",
  "settings.language.el": "ក្រិក",
  "settings.language.gu": "ហ្គុយ៉ារ៉ាទី",
  "settings.language.ht": "ក្រេអូលហៃទី",
  "settings.language.ha": "ហូសា",
  "settings.language.hi": "ហិណ្ឌី",
  "settings.language.id": "ឥណ្ឌូណេស៊ី",
  "settings.language.it": "អ៊ីតាលី",
  "settings.language.ja": "ជប៉ុន",
  "settings.language.kn": "ខាណាដា",
  "settings.language.km": "ខ្មែរ",
  "settings.language.ko": "កូរ៉េ",
  "settings.language.ku": "ឃឺដ (គួម៉ាន់ជី)",
  "settings.language.ckb": "ឃឺដ (សូរ៉ានី)",
  "settings.language.lo": "ឡាវ",
  "settings.language.mg": "ម៉ាឡាហ្គាស៊ី",
  "settings.language.ms": "ម៉ាឡេ",
  "settings.language.ml": "ម៉ាឡាយ៉ាឡាម",
  "settings.language.mr": "ម៉ារ៉ាធី",
  "settings.language.ne": "នេប៉ាល់",
  "settings.language.or": "អូឌៀ",
  "settings.language.om": "អូរ៉ូម៉ូ",
  "settings.language.ps": "បាស្តូ",
  "settings.language.fa": "ភឺសៀន",
  "settings.language.pl": "ប៉ូឡូញ",
  "settings.language.pt_br": "ព័រទុយហ្គាល់ (ប្រេស៊ីល)",
  "settings.language.pt_pt": "ព័រទុយហ្គាល់ (ព័រទុយហ្គាល់)",
  "settings.language.pa": "បឹនជាពិ",
  "settings.language.ru": "រុស្ស៊ី",
  "settings.language.si": "សិង្ហល",
  "settings.language.so": "សូម៉ាលី",
  "settings.language.es": "អេស្ប៉ាញ",
  "settings.language.sw": "ស្វាហ៊ីលី",
  "settings.language.sv": "ស៊ុយអែត",
  "settings.language.ta": "តាមីល",
  "settings.language.te": "តេលុគុ",
  "settings.language.th": "ថៃ",
  "settings.language.ti": "ទីហ្គ្រីញ៉ា",
  "settings.language.tr": "ទួរគី",
  "settings.language.uk": "អ៊ុយក្រែន",
  "settings.language.ur": "អ៊ូរឌូ",
  "settings.language.vi": "វៀតណាម",
  "settings.language.pseudo": "ភាសាសាកល្បង",
  "settings.language.soon": "ឆាប់ៗនេះ",
  "settings.language.soon_a11y": "{value}, ឆាប់ៗនេះ",
  "settings.language.set_a11y": "កំណត់ភាសាជា {value}",
  "settings.language.pending": "ពេលបើកលើកក្រោយ",
  "settings.language.pending_a11y":
    "{value}, មានប្រសិទ្ធភាពពេលអ្នកបើក Airhop លើកក្រោយ",
  "settings.language.phone": "ភាសាទូរស័ព្ទ",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "បើកឡើងវិញឥឡូវ",
  "settings.language.rtl_title": "បើក Airhop ឡើងវិញ ដើម្បីបញ្ចប់",
  "settings.language.rtl_body":
    "ការប្ដូរទៅ {value} ផ្លាស់ប្ដូរទិសដៅនៃការអាន ហើយ Airhop អាចប្ដូរទិសដៅបានតែពេលវាចាប់ផ្ដើមប៉ុណ្ណោះ។ សូមបិទវា ហើយបើកម្ដងទៀត ដើម្បីបញ្ចប់ការប្ដូរ។ គ្មានអ្វីបាត់បង់ទេ ហើយបណ្ដាញសំណាញ់របស់អ្នកនៅតែតភ្ជាប់រហូតដល់អ្នកធ្វើដូច្នេះ។",

  // ---- Settings: profile and identity ----
  "settings.status.online": "អនឡាញ",
  "settings.status.online_desc": "អាចរកឃើញ កំពុងផ្សាយវត្តមាន និងស្កេន",
  "settings.status.away": "អវត្តមាន",
  "settings.status.away_desc": "បណ្ដាញសំណាញ់ផ្អាក មិនស្កេន ឬផ្សាយវត្តមាន",
  "settings.status.invisible": "លាក់ខ្លួន",
  "settings.status.invisible_desc":
    "មិនផ្សាយវត្តមានតាមប៊្លូធូស ប៉ុន្តែទូរស័ព្ទដែលវាភ្ជាប់តាមប៊្លូធូស ឬវ៉ាយហ្វាយ នៅតែឃើញអ្នក",
  "settings.status.title": "ស្ថានភាព",
  "settings.status.set_a11y": "កំណត់ស្ថានភាពជា {value}",
  "settings.status.edit": "កែស្ថានភាព",
  "settings.status.desc": "សូមជ្រើសថាអ្នកចង់ឱ្យគេមើលឃើញអ្នកកម្រិតណាលើបណ្ដាញសំណាញ់។",
  "settings.transfer.identity": "អត្តសញ្ញាណ និងកូនសោ",
  "settings.transfer.identity_desc":
    "លេខសម្គាល់អ្នកប្រើ ឈ្មោះអ្នកប្រើ និងទំនាក់ទំនងរបស់អ្នក",
  "settings.transfer.chats": "ការជជែក និងប្រវត្តិ",
  "settings.transfer.chats_desc": "ការសន្ទនា ក្រុម និងឆានែលដែលអ្នកបានចូលរួម",
  "settings.transfer.chats_without": "បន្ទប់ និងក្រុមរបស់អ្នក ដោយគ្មានសាររបស់វា",
  "settings.transfer.wallet": "សមតុល្យកាបូប",
  "settings.transfer.wallet_desc": "ecash និងប្រវត្តិប្រតិបត្តិការ",
  "settings.transfer.title": "ផ្ទេរទៅទូរស័ព្ទថ្មី",
  "settings.transfer.desc": "ផ្ទេរអត្តសញ្ញាណ ការជជែក និងកាបូបរបស់អ្នកទៅឧបករណ៍ផ្សេង",
  "settings.transfer.intro":
    "នៅលើទូរស័ព្ទថ្មី សូមបើក Airhop ហើយជ្រើស “ផ្ទេរពីទូរស័ព្ទផ្សេង”។ ទូរស័ព្ទទាំងពីរត្រូវការវ៉ាយហ្វាយតែមួយ ឬហតស្ប៉ត មិនមែនអ៊ីនធឺណិតទេ។",
  "settings.transfer.erase_note":
    "ពេលទូរស័ព្ទថ្មីទទួលបានអ្វីៗទាំងអស់ ទូរស័ព្ទនេះនឹងត្រូវលុបសម្អាត។ រូបថត និងឯកសារមិនផ្ទេរទេ។",
  "settings.transfer.auth_prompt": "បញ្ជាក់ថាជាអ្នក ដើម្បីផ្ទេរអត្តសញ្ញាណរបស់អ្នក",
  "settings.transfer.scan_title": "ស្កេនកូដលើទូរស័ព្ទថ្មីរបស់អ្នក",
  "settings.transfer.aim": "តម្រង់កាមេរ៉ាទៅកូដលើទូរស័ព្ទថ្មីរបស់អ្នក",
  "settings.transfer.wrong_code": "នោះជាកូដទំនាក់ទំនង។ សូមស្កេនកូដលើទូរស័ព្ទថ្មីរបស់អ្នក។",
  "settings.transfer.camera_off_body":
    "សូមអនុញ្ញាតការចូលប្រើកាមេរ៉ាក្នុងការកំណត់ ដើម្បីស្កេនកូដលើទូរស័ព្ទថ្មីរបស់អ្នក។",
  "settings.transfer.confirm_title": "ផ្ទេរទៅទូរស័ព្ទនេះឬ?",
  "settings.transfer.verify_body":
    "ទូរស័ព្ទថ្មីរបស់អ្នកគួរបង្ហាញពាក្យដូចគ្នានេះ។ អ្វីៗទាំងអស់នៅទីនេះនឹងផ្ទេរទៅវា បន្ទាប់មកទូរស័ព្ទនេះនឹងត្រូវលុបសម្អាត។",
  "settings.transfer.confirm_cta": "ផ្ទេរ",
  "settings.transfer.waiting_confirm": "បញ្ជាក់លើទូរស័ព្ទថ្មីរបស់អ្នក",
  "settings.transfer.connecting": "កំពុងតភ្ជាប់ទៅទូរស័ព្ទថ្មីរបស់អ្នក",
  "settings.transfer.connecting_hint":
    "បើទូរស័ព្ទនេះសុំស្វែងរកឧបករណ៍នៅលើបណ្ដាញមូលដ្ឋានរបស់អ្នក សូមអនុញ្ញាត។",
  "settings.transfer.sending": "កំពុងផ្ទេរ {percent}%",
  "settings.transfer.keep_open": "សូមទុកទូរស័ព្ទទាំងពីរឱ្យនៅបើក រហូតដល់ការនេះបញ្ចប់។",
  "settings.transfer.finishing": "កំពុងបញ្ចប់លើទូរស័ព្ទថ្មីរបស់អ្នក",
  "settings.transfer.erasing": "កំពុងលុបសម្អាតទូរស័ព្ទនេះ",
  "settings.transfer.done_title": "បានផ្ទេរ",
  "settings.transfer.done_body":
    "អត្តសញ្ញាណរបស់អ្នកនៅលើទូរស័ព្ទថ្មីរបស់អ្នកហើយ ហើយទូរស័ព្ទនេះបានលុបសម្អាតរួចហើយ។",
  "settings.transfer.failed_title": "ការផ្ទេរមិនបានបញ្ចប់",
  "settings.transfer.failed_unreachable":
    "មិនអាចទាក់ទងទូរស័ព្ទថ្មីរបស់អ្នកបានទេ។ សូមភ្ជាប់ទូរស័ព្ទទាំងពីរទៅវ៉ាយហ្វាយតែមួយ ឬបើកហតស្ប៉តលើទូរស័ព្ទមួយ ហើយភ្ជាប់វាពីទូរស័ព្ទមួយទៀត។",
  "settings.transfer.failed_permission":
    "Airhop ត្រូវការការចូលប្រើបណ្ដាញមូលដ្ឋាន ដើម្បីទាក់ទងទូរស័ព្ទថ្មីរបស់អ្នក។ សូមអនុញ្ញាតវាក្នុងការកំណត់ រួចព្យាយាមម្ដងទៀត។",
  "settings.transfer.failed_wrong_phone":
    "ទូរស័ព្ទដែលឆ្លើយតប មិនមែនជាទូរស័ព្ទដែលអ្នកបានស្កេនកូដទេ។",
  "settings.transfer.failed_incompatible":
    "ទូរស័ព្ទថ្មីរបស់អ្នកប្រើ Airhop កំណែចាស់ជាង។ សូមធ្វើបច្ចុប្បន្នភាពវា រួចព្យាយាមម្ដងទៀត។",
  "settings.transfer.failed_canceled": "ទូរស័ព្ទថ្មីរបស់អ្នកបានបោះបង់ការផ្ទេរ។",
  "settings.transfer.failed_storage": "ទូរស័ព្ទថ្មីរបស់អ្នកមិនអាចរក្សាទុកអ្វីៗទាំងអស់បានទេ។",
  "settings.transfer.failed_interrupted": "ការតភ្ជាប់បានដាច់ មុនពេលផ្ញើអ្វីៗទាំងអស់រួច។",
  "settings.transfer.unchanged": "គ្មានអ្វីបានផ្ទេរទេ ហើយទូរស័ព្ទនេះដំណើរការដូចមុន។",
  "settings.transfer.unconfirmed_title": "ការផ្ទេរបានបញ្ចប់ឬ?",
  "settings.transfer.unconfirmed_body":
    "ទូរស័ព្ទនេះបាត់ការតភ្ជាប់ជាមួយទូរស័ព្ទថ្មីរបស់អ្នក មុនពេលវាបញ្ជាក់។ បើទូរស័ព្ទថ្មីរបស់អ្នកបង្ហាញឈ្មោះរបស់អ្នក សូមលុបសម្អាតទូរស័ព្ទនេះ។ បើមិនបង្ហាញទេ សូមបន្តប្រើទូរស័ព្ទនេះ ហើយព្យាយាមម្ដងទៀត។",
  "settings.transfer.erase_cta": "លុបសម្អាតទូរស័ព្ទនេះ",
  "settings.transfer.keep_cta": "បន្តប្រើទូរស័ព្ទនេះ",
  "settings.qr.permission_label": "ការចូលប្រើរូបថត",
  "settings.qr.permission_purpose": "រក្សាទុកកូដ QR របស់អ្នក",
  "settings.qr.saved": "បានរក្សាទុក",
  "settings.qr.saved_body": "បានរក្សាទុកកូដ QR ក្នុងបណ្ណាល័យរូបថតរបស់អ្នក។",
  "settings.qr.save_failed": "មិនអាចរក្សាទុកបាន",
  "settings.qr.save_failed_body": "មិនអាចរក្សាទុកកូដ QR បានទេ។ សូមព្យាយាមម្ដងទៀត។",
  "settings.qr.share_message": "បន្ថែមខ្ញុំនៅលើ Airhop",
  "settings.qr.share_body":
    "បន្ថែមខ្ញុំនៅលើ Airhop — ការផ្ញើសារឯកជនតាមបណ្ដាញសំណាញ់ ដែលដំណើរការដោយគ្មានអ៊ីនធឺណិត។",
  "settings.qr.show_short": "បង្ហាញ QR",
  "settings.qr.title": "កូដ QR របស់អ្នក",
  "settings.qr.note":
    "កូដនេះមានកូនសោសាធារណៈរបស់អ្នក ដែលអនុញ្ញាតឱ្យអ្នកដទៃផ្ញើសារមកអ្នកពីគ្រប់ទីកន្លែង។ សូមចែករំលែកវាតែជាមួយមនុស្សដែលអ្នកទុកចិត្តប៉ុណ្ណោះ។ វានឹងមិនប្ដូរទេ លុះត្រាតែអ្នកលុបសម្អាតអត្តសញ្ញាណរបស់អ្នក។",
  "settings.qr.code_label": "កូដទំនាក់ទំនង",
  "settings.qr.copy_code": "ចម្លងកូដទំនាក់ទំនង",
  "settings.qr.share": "ចែករំលែកកូដ QR",
  "settings.qr.share_short": "ចែករំលែក QR",
  "settings.qr.download": "ទាញយកកូដ QR",
  "settings.qr.download_short": "ទាញយក QR",
  "settings.qr.show": "បង្ហាញកូដ QR",
  "settings.wipe.trigger": "ចាប់ផ្ដើមលុបសម្អាតបន្ទាន់",
  "settings.wipe.trigger_desc": "ចុចបីដង ដើម្បីលុបសម្អាតភ្លាមៗដោយមិនបាច់បញ្ជាក់",
  "settings.wipe.title": "លុបសម្អាតបន្ទាន់",
  "settings.wipe.now": "លុបសម្អាតឥឡូវ",
  "settings.wipe.desc": "បំផ្លាញកូនសោ សារ និង ecash ទាំងអស់ភ្លាមៗ",
  "settings.wipe.body":
    "ការនេះនឹងបំផ្លាញកូនសោ សារ និង ecash ទាំងអស់របស់អ្នកភ្លាមៗ។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។ រូបថតដែលអ្នកបានរក្សាទុកក្នុងវិចិត្រសាល នៅតែនៅទីនោះ។",
  "settings.wipe.in_progress": "កំពុងលុបសម្អាត",
  "settings.wipe.in_progress_body":
    "កំពុងបំផ្លាញកូនសោ សារ និងឯកសាររបស់អ្នក។ ការនេះចំណាយពេលពីរបីវិនាទី ហើយនឹងបញ្ចប់ដោយខ្លួនឯង ទោះបីកម្មវិធីបិទក៏ដោយ។",
  "settings.wipe.keys_failed": "មិនអាចបំផ្លាញកូនសោបាន",
  "settings.wipe.keys_failed_body":
    "សារ ទំនាក់ទំនង និងកាបូបរបស់អ្នកបាត់អស់ហើយ ប៉ុន្តែឧបករណ៍បានបដិសេធមិនបញ្ចេញកូនសោរបស់អ្នក។ សូមដោះសោឧបករណ៍ រួចបើក Airhop ឡើងវិញ ដើម្បីបញ្ចប់ការលុបសម្អាត។",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "ទាក់ទងមកយើង",
  "settings.help.contact_a11y": "ផ្ញើអ៊ីមែលទៅ {address}",
  "settings.help.bug": "រាយការណ៍បញ្ហា",
  "settings.help.bug_desc": "បង្កើតរបាយការណ៍បញ្ហាលើ GitHub",
  "settings.help.bug_a11y": "រាយការណ៍បញ្ហាលើ GitHub",
  "settings.help.faq": "សំណួរដែលសួរញឹកញាប់",
  "settings.help.faq_desc": "ចម្លើយចំពោះសំណួរទូទៅ",
  "settings.help.faq_a11y": "បើកសំណួរញឹកញាប់",
  "settings.help.terms_desc": "របៀបដែលអាចប្រើ Airhop",
  "settings.help.terms_a11y": "បើកលក្ខខណ្ឌសេវាកម្ម",
  "settings.help.privacy_desc": "អ្វីដែលយើងមិនប្រមូល",
  "settings.help.privacy_a11y": "បើកគោលការណ៍ឯកជនភាព",

  // ---- Settings: support ----
  "settings.support.card": "កាត ឬ UPI",
  "settings.support.card_desc": "ធនាគារតាមអ៊ីនធឺណិត និងកាបូបអេឡិចត្រូនិក ទូទាំងពិភពលោក",
  "settings.support.card_a11y": "គាំទ្រតាមកាត UPI ធនាគារតាមអ៊ីនធឺណិត ឬកាបូបអេឡិចត្រូនិក",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ប្រចាំខែ ឬម្ដង គ្មានកម្រៃវេទិកា",
  "settings.support.sponsors_a11y": "គាំទ្រតាមរយៈ GitHub Sponsors",
  "settings.support.note":
    "ខ្ញុំបង្កើត Airhop ក្នុងពេលទំនេររបស់ខ្ញុំ។ គ្មានវិនិយោគិន និងគ្មានការផ្សាយពាណិជ្ជកម្មទេ។ បើវាមានប្រយោជន៍សម្រាប់អ្នក ការរួមចំណែករបស់អ្នកជួយបានច្រើនក្នុងការរក្សាការអភិវឌ្ឍឱ្យបន្តដំណើរការ។ ទោះយ៉ាងណាក៏ដោយ មុខងារទាំងអស់នៅតែឥតគិតថ្លៃ។",

  // ---- Settings: about and version ----
  "settings.about.version": "កំណែ",
  "settings.about.version_desc": "កំណែបច្ចុប្បន្ន",
  "settings.about.version_a11y": "មើលកំណែ និងពិនិត្យរកការធ្វើបច្ចុប្បន្នភាព",
  "settings.about.release_notes": "កំណត់ចំណាំកំណែ",
  "settings.about.release_notes_desc": "អ្វីដែលថ្មីក្នុងកំណែចុងក្រោយ",
  "settings.about.release_notes_a11y": "បើកកំណត់ចំណាំកំណែចុងក្រោយលើ GitHub",
  "settings.about.source": "កូដប្រភព",
  "settings.about.source_a11y": "បើកកូដប្រភពលើ GitHub",
  "settings.about.licenses": "អាជ្ញាប័ណ្ណប្រភពកូដចំហ",
  "settings.about.open_repo": "បើកឃ្លាំងកូដ {name}",
  "settings.about.licenses_desc": "កញ្ចប់ប្រភពកូដចំហរបស់ភាគីទីបី",
  "settings.about.licenses_a11y": "មើលអាជ្ញាប័ណ្ណភាគីទីបី",
  "settings.version.codename": "ឈ្មោះកូដ",
  "settings.version.check": "ពិនិត្យរកការធ្វើបច្ចុប្បន្នភាព",
  "settings.version.credit": "{author} បង្កើតដោយ {heart}",
  "settings.version.heart_a11y": "ក្ដីស្រឡាញ់",
  "settings.version.number": "កំណែ {version}",
  "settings.version.released_under": "ចេញផ្សាយក្រោម {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} មានទំហំ {size} លើសដែនកំណត់ {cap}។",
  "transfer.failed.malformed":
    "ឯកសារភ្ជាប់មួយមកដល់ដោយខូច ហើយមិនអាចបើកបានទេ។ សូមសុំអ្នកផ្ញើឱ្យផ្ញើវាម្ដងទៀត។",
  "transfer.failed.unsupported_type":
    "ឯកសារភ្ជាប់មួយមកដល់ក្នុងទម្រង់ដែលកម្មវិធីនេះមិនអាចបើកបាន។",
  "transfer.failed.type_mismatch":
    "បានបដិសេធឯកសារភ្ជាប់មួយ៖ ខ្លឹមសាររបស់វាមិនត្រូវនឹងប្រភេទឯកសារដែលវាអះអាងទេ។",
  "transfer.failed.storage":
    "ឯកសារភ្ជាប់មួយបានមកដល់ ប៉ុន្តែមិនអាចរក្សាទុកបានទេ។ សូមពិនិត្យទំហំផ្ទុកទំនេររបស់អ្នក។",
  "transfer.badge.waiting": "កំពុងរង់ចាំ · {name}",
  "transfer.badge.sending": "កំពុងផ្ញើ {name}",
  "transfer.badge.receiving": "កំពុងទទួល {name}",
  "transfer.kind.photo": "រូបថត",
  "transfer.kind.video": "វីដេអូ",
  "transfer.kind.voice": "សារសំឡេង",
  "transfer.this.photo": "រូបថតនេះ",
  "transfer.this.video": "វីដេអូនេះ",
  "transfer.this.voice": "សារសំឡេងនេះ",
  "transfer.this.file": "ឯកសារនេះ",
  "transfer.kind.document": "ឯកសារ",
  "transfer.kind.voice_preview": "សារសំឡេង",
  "transfer.kind.photo_preview": "រូបថត",
  "transfer.kind.video_preview": "វីដេអូ",
  "transfer.kind.document_preview": "ឯកសារ",

  // ---- System notifications ----
  "notif.channel.messages": "សារ",
  "notif.channel.nearby": "អ្នកប្រើនៅក្បែរ",
  "notif.channel.nearby_desc":
    "ការជូនដំណឹងម្ដងម្កាល ពេលបណ្ដាញសំណាញ់រកឃើញមនុស្សក្នុងរង្វង់ប៊្លូធូស។",
  "notif.channel.ring": "រោទ៍",
  "notif.channel.ring_desc": "ការជូនដំណឹងពីទំនាក់ទំនងដែលអ្នកបានអនុញ្ញាតឱ្យរោទ៍ដល់អ្នក។",
  "notif.nearby.body": "នៅក្នុងរង្វង់ប៊្លូធូសឥឡូវនេះ។ សូមចុចដើម្បីបើកបណ្ដាញសំណាញ់។",
  "notif.channel_message": "{sender}៖ {preview}",
  "notif.someone": "នរណាម្នាក់",
  "notif.notice_urgent": "ប្រកាសបន្ទាន់ · {content}",
  "notif.notice": "ប្រកាស · {content}",
  "notif.incoming_file": "ឯកសារកំពុងមកដល់",
  "notif.preview.photo": "📷 រូបថត",
  "notif.preview.voice": "🎤 សារសំឡេង",
  "notif.preview.video": "🎥 វីដេអូ",
  "notif.preview.document": "📄 ឯកសារ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "សារថ្មី",
  "notif.hidden.channel": "សកម្មភាពថ្មី",
  "notif.hidden.mention": "មានគេលើកឈ្មោះអ្នក",
  "notif.mention.title": "{sender} បានលើកឈ្មោះអ្នក",
  "notif.ring.hidden": "រោទ៍",
  "notif.ring.title": "{sender} កំពុងរោទ៍ដល់អ្នក",
  "notif.ring.body": "ពិនិត្យសាររបស់អ្នក",
  "notif.action.reply": "ឆ្លើយតប",
  "notif.action.send": "ផ្ញើ",
  "notif.action.mark_read": "សម្គាល់ថាបានអាន",
  "notif.reply.failed_title": "មិនបានផ្ញើ",
  "notif.reply.failed_body":
    "ការឆ្លើយតបរបស់អ្នកទៅ {chat} មិនបានផ្ញើទេ។ សូមបើកការជជែក ដើម្បីព្យាយាមម្ដងទៀត។",
  "notif.reply.held_title": "កំពុងរង់ចាំផ្ញើ",
  "notif.reply.held_body": "ការឆ្លើយតបរបស់អ្នកទៅ {chat} នឹងផ្ញើ ពេល Airhop ដំណើរការ។",
  "notif.reply.cut_title": "បានផ្ញើមួយផ្នែក",
  "notif.reply.cut_body":
    "ការឆ្លើយតបរបស់អ្នកទៅ {chat} វែងពេក ដូច្នេះផ្នែកចុងរបស់វាមិនបានផ្ញើទេ។",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    other: "{count} នាទីមុន",
  },
  "format.hours_ago": {
    other: "{count} ម៉ោងមុន",
  },
  "format.days_ago": {
    other: "{count} ថ្ងៃមុន",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    other: "{label}, មិនទាន់អាន {count}",
  },
  "a11y.new_count": {
    other: "{label}, ថ្មី {count}",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    other: "បង្ហាញ {count} ទៀត",
  },
  "chat.channels.show_more_a11y": {
    other: "បង្ហាញឆានែលលំនាំដើម {count} ទៀត",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    other: "មិនទាន់អាន {count}",
  },
  "chat.presence.active": {
    other: "សកម្ម {count}",
  },
  "chat.presence.nearby": {
    other: "{count} នាក់នៅក្បែរ",
  },
  "chat.presence.members": {
    other: "សមាជិក {count} នាក់",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    other: "ក្រុមឯកជន  ·  សមាជិក {count} នាក់",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    other: "នៅសល់ {count}",
  },
  "chat.thread.queued_more": {
    other: "{count} ទៀតកំពុងរង់ចាំផ្ញើ",
  },
  "chat.thread.across_bridge": {
    other: "{count} នាក់នៅត្រើយម្ខាងស្ពាន",
  },
  "chat.thread.go_back_unread": {
    other: "ថយក្រោយ, មិនទាន់អាន {count}",
  },
  "chat.thread.notices_new": {
    other: "ប្រកាសសម្រាប់ឆានែលនេះ, ថ្មី {count}",
  },
  "chat.thread.jump_latest_new": {
    other: "ទៅសារចុងក្រោយ, ថ្មី {count}",
  },
  "chat.board.urgent_many": {
    other: "ប្រកាសបន្ទាន់ថ្មី {count} · បើកប្រកាស",
  },
  "chat.select.count": {
    other: "បានជ្រើស {count}",
  },
  "chat.select.forward": {
    other: "បញ្ជូនបន្ត {count} សារ",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    other: "អាចទាក់ទងបាន {reachable} ក្នុងចំណោមសមាជិក {count} នាក់",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    other: "{count} នាក់កំពុងនិយាយ",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    other: "បន្ថែម {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    other: "បាត់ក្នុងរយៈពេល {count} ម៉ោង",
  },
  "chat.notices.fades_in_days": {
    other: "បាត់ក្នុងរយៈពេល {count} ថ្ងៃ",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    other:
      "ការជូនដំណឹង {count} ក្នុងបញ្ជីនេះ។ ការសម្អាតដកវាចេញពីទីនេះប៉ុណ្ណោះ ហើយសារនៅតែមិនទាន់អានក្នុងការសន្ទនារបស់វា។ ការសម្គាល់ទាំងអស់ថាបានអាន សម្អាតទាំងពីរ។",
  },
  "chat.notif.clear_all_a11y": {
    other: "សម្អាតការជូនដំណឹងទាំង {count}",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    other:
      "បន្ទប់សាធារណៈបង្ហាញសារជាប់គ្នាពីមនុស្សម្នាក់បានតែ {count} ប៉ុណ្ណោះ ដូច្នេះសារដែលនៅសល់នឹងបាត់បង់។ សូមបញ្ជូនបន្តម្ដងតិចជាងនេះ។",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    other: "ស្ពានបណ្ដាញសំណាញ់បើក · {count} នាក់នៅត្រើយម្ខាងស្ពាន",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    other: "អ្នកប្រើ {count} នាក់ក្នុងរង្វង់",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    other: "ឆ្ងាយ {count} ជំហាន",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    other:
      "បានពិនិត្យកម្រៃចុងក្រោយកាលពី {count} ថ្ងៃមុន។ បើអ្នកចេញប្រាក់នេះបានដំឡើងកម្រៃតាំងពីពេលនោះ ការផ្ញើអាចចំណាយច្រើនជាងបន្តិច។",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    other: "សមតុល្យបែកនៅអ្នកចេញប្រាក់ចំនួន {count}។ សូមផ្លាស់ទីវាទៅអ្នកចេញប្រាក់មួយ។",
  },
  "wallet.mint.unconfirmed_count": {
    other: "មិនទាន់បញ្ជាក់ {count}",
  },
  "wallet.mint.remove_pending": {
    other:
      "ការបង់ប្រាក់ {count} នៅ {mint} មិនទាន់ទូទាត់រួចនៅឡើយទេ។ ការដកអ្នកចេញប្រាក់ចេញ នឹងបោះបង់ការបង់ប្រាក់ទាំងនោះ រួមទាំងអ្វីដែលវានៅតែអាចនាំមកវិញផង។",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    other: "ការបញ្ចូលទឹកប្រាក់ {count} កំពុងរង់ចាំការបង់ប្រាក់។ ពិនិត្យម្ដងទៀតរាល់ពេលបើកកម្មវិធី។",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    other: "បានស្ដារកាក់មិនទាន់ចាយ {count} ពី {mints}។",
  },
  "wallet.backup.already_held": {
    other: "កាក់ {count} ដែលរកឃើញមាននៅក្នុងកាបូបនេះរួចហើយ ដូច្នេះមិនរាប់ម្ដងទៀតទេ។",
  },
  "wallet.backup.already_spent": {
    other:
      "បានរកឃើញកាក់ {count} ប៉ុន្តែបានចាយរួចហើយ ដូច្នេះគ្មានអ្វីបញ្ចូលទេ។ នោះជារឿងធម្មតា៖ កាក់គ្រប់គ្រាប់ដែលអ្នកធ្លាប់ចាយ នៅតែបង្ហាញក្នុងកំណត់ត្រាដែលអ្នកចេញប្រាក់រក្សាទុក។",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    other: "កាក់ {count} បានចាយរួចហើយ ហើយបានដកចេញ។",
  },
  "wallet.activity.show_more": {
    other: "បង្ហាញ {count} ទៀត",
  },
  "wallet.activity.show_more_a11y": {
    other: "បង្ហាញការបង់ប្រាក់ {count} ទៀត",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    other: "{count} វិនាទី",
  },
  "settings.general.retention_days": {
    other: "{count} ថ្ងៃ",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    other: "បានបន្ថែម {count} ក្នុងចំណោម {max}",
  },
  "settings.network.relay_limit": {
    other: "អ្នកអាចបន្ថែមម៉ាស៊ីនមេបាន {count}។ សូមដកមួយចេញ ដើម្បីបន្ថែមមួយទៀត។",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    other: "ការតភ្ជាប់វិទ្យុ {count} កំពុងបើក",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    other: "ការផ្ទេរ {count}",
  },
  "transfer.badge.a11y": {
    other: "{label}, {count} ភាគរយ។ បើកការសន្ទនា។",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "មានម្នាក់នៅក្បែរ",
    other: "{count} នាក់នៅក្បែរ",
  },
};

export const km = { strings, plurals };

import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "ត្រឡប់ទៅទំព័រដើម",
  "common.last_updated": "ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ {date}",
  "common.swipe": "អូសដើម្បីរុករក",

  "nav.aria": "ការរុករកចម្បង",
  "nav.home": "ទំព័រដើម Airhop",
  "nav.skip": "រំលងទៅខ្លឹមសារ",
  "nav.architecture": "ស្ថាបត្យកម្ម",
  "nav.whitepaper": "ឯកសារស",
  "nav.faq": "សំណួរញឹកញាប់",

  "footer.aria": "បាតទំព័រ",
  "footer.tagline": "ការទំនាក់ទំនងឯកជនតាមបណ្ដាញសំណាញ់",
  "footer.group.download": "ទាញយក",
  "footer.group.resources": "ធនធាន",
  "footer.group.social": "បណ្ដាញសង្គម",
  "footer.group.legal": "ផ្លូវច្បាប់",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "ស្ថាបត្យកម្ម",
  "footer.link.brand": "កញ្ចប់ម៉ាក",
  "footer.link.blog": "ប្លុក",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "លក្ខខណ្ឌប្រើប្រាស់",
  "footer.link.privacy": "គោលការណ៍ឯកជនភាព",
  "footer.link.license": "អាជ្ញាប័ណ្ណគម្រោង",
  "footer.credit": "© {author} បង្កើតឡើងដោយ {heart}",

  "settings.language.label": "ភាសា",
  "settings.language.suggestion": "មើលទំព័រនេះជាភាសាខ្មែរ",
  "settings.language.dismiss": "បិទ",
  "settings.theme.group": "រូបរាងពណ៌",
  "settings.theme.light": "រូបរាងភ្លឺ",
  "settings.theme.dark": "រូបរាងងងឹត",

  "home.hero.release": "កំណែចុងក្រោយ",
  "home.hero.title": "ការផ្ញើសារដែលដំណើរការដោយគ្មានអ៊ីនធឺណិត។",
  "home.hero.body":
    "ទូរស័ព្ទនៅក្បែរគ្នាបង្កើតជាបណ្ដាញសំណាញ់ Bluetooth ហើយបញ្ជូនបន្តសាររបស់អ្នក ដោយអ៊ិនគ្រីបពីចុងដល់ចុង។ {no_servers} {no_accounts} {no_tracking}។",
  "home.hero.body.no_servers": "គ្មានម៉ាស៊ីនមេ",
  "home.hero.body.no_accounts": "គ្មានគណនី",
  "home.hero.body.no_tracking": "គ្មានការតាមដាន",
  "home.hero.download": "ទាញយកកម្មវិធី",
  "home.hero.group.mobile": "ទូរស័ព្ទ",
  "home.hero.group.other": "ផ្សេងៗ",
  "home.hero.option.zapstore": "ចុះហត្ថលេខាលើ Nostr",
  "home.hero.option.apk": "ទាញយកផ្ទាល់",
  "home.hero.option.soon": "ឆាប់ៗនេះ",
  "home.hero.option.relay": "ឧបករណ៍បញ្ជូនបន្ត",
  "home.hero.badges":
    "អាជ្ញាប័ណ្ណ MIT · ឥតគិតថ្លៃ និងប្រភពបើកចំហ · ដំណើរការជាមួយ bitchat",

  "home.about.eyebrow": "Airhop ជាអ្វី",
  "home.about.title": "កម្មវិធីភាគច្រើនពឹងលើម៉ាស៊ីនមេកណ្ដាល។",
  "home.about.sub":
    "ម៉ាស៊ីនមេអាចត្រូវគេតាមដាន បិទ ឬទប់ស្កាត់។ Airhop គ្មានម៉ាស៊ីនមេទេ ដូច្នេះគ្មានក្រុមហ៊ុនណាឱ្យគេដាក់សម្ពាធ និងគ្មានសេវាណាឱ្យគេបិទ។",
  "home.about.card": "ទិដ្ឋភាពទូទៅផ្នែកបច្ចេកទេស",
  "home.about.link.mesh": "បណ្ដាញសំណាញ់ Bluetooth Low Energy",
  "home.about.link.wire_protocol": "ពិធីការទំនាក់ទំនង",
  "home.about.link.security_model": "គំរូសុវត្ថិភាព",
  "home.about.body.built":
    "Airhop ជាកម្មវិធីប្រភពបើកចំហដែលដំណើរការលើវេទិកាច្រើន សម្រាប់ផ្ញើសារអ៊ិនគ្រីបពីឧបករណ៍ទៅឧបករណ៍តាម {mesh}។ វាសាងសង់លើមូលដ្ឋានរបស់ {bitchat} ដោយប្រើ {wire_protocol} និង{security_model}របស់វាឡើងវិញ។ វាដំណើរការដោយគ្មានអ៊ីនធឺណិតសោះ ហើយឧបករណ៍នៅក្បែរបញ្ជូនបន្តសារដោយស្វ័យប្រវត្តិ (ប្រហែល 30 ទៅ 50 ម៉ែត្រក្នុងមួយជំហាននៅក្នុងអគារ និងឆ្ងាយជាងនេះនៅទីវាល) រហូតដល់ 7 ជំហាន។",
  "home.about.body.identity":
    "អត្តសញ្ញាណរបស់អ្នកគឺជាគូកូនសោ {ed25519} ដែលបង្កើតនៅលើឧបករណ៍របស់អ្នក ហើយរក្សាទុកក្នុង {ios_keychain} ឬ {android_keystore}។ គ្មានគណនី គ្មានការចុះឈ្មោះ និងគ្មានអ្វីប៉ះពាល់ម៉ាស៊ីនមេណាមួយឡើយ ដូច្នេះការលុបកម្មវិធីមិនទុកអ្វីដែលអាចភ្ជាប់មករកអ្នកវិញទេ។",
  "home.about.body.crypto":
    "គ្រប់វគ្គប្រើពិធីការ {noise} សម្រាប់ការចាប់ដៃដែលបានផ្ទៀងផ្ទាត់។ សារផ្ទាល់ក្នុងពេលជាក់ស្ដែងប្រើក្បួនដោះស្រាយ {ratchet} ដូច្នេះកូនសោដែលលេចធ្លាយពេលក្រោយមិនអាចបើកសារដែលបានផ្ញើរួចបានទេ។ ការលុបសម្អាតបន្ទាន់បំផ្លាញកូនសោ និងសារទាំងអស់ក្នុងរយៈពេលតិចជាងមួយវិនាទី។",
  "home.about.body.internet":
    "ពេលអ្នក និងទំនាក់ទំនងនៅក្រៅរង្វង់ Bluetooth ម៉ាស៊ីនមេ {nostr} ដើរតួជាស្ពានអ៊ីនធឺណិត ដោយប្រើសារផ្ទាល់រុំជាកាដូតាមទម្រង់ {nip17} ដូច្នេះបណ្ដាញសំណាញ់ពង្រីកទូទាំងពិភពលោក រាល់ពេលដែលអ្នកទាំងពីរមានអ៊ីនធឺណិត។ ការគាំទ្រ {tor} មានទាំងលើ iOS និង Android ដោយប្រើ {arti} ជាមួយស្ពាន Tor ប្រភេទ {obfs4} {snowflake} និង {webtunnel} សម្រាប់បណ្ដាញដែលទប់ស្កាត់ Tor។",
  "home.about.optional.title": "Airhop មានមុខងារជម្រើសដែលអ្នកអាចបើកបាន៖",
  "home.about.optional.payments.label": "ការទូទាត់គ្មានអ៊ីនធឺណិត៖",
  "home.about.optional.payments.body":
    "ផ្ញើ និងទទួលការទូទាត់តាមបណ្ដាញសំណាញ់ ដោយប្រើពិធីការ {cashu} {ecash}។",
  "home.about.body.compatible":
    "Airhop ត្រូវគ្នាជាមួយ bitchat នៅកម្រិតពិធីការ។ ឧបករណ៍ Airhop និងឧបករណ៍ bitchat នៅលើបណ្ដាញសំណាញ់តែមួយ រកឃើញគ្នាដោយស្វ័យប្រវត្តិ ហើយអាចផ្លាស់ប្ដូរសារបានដោយមិនចាំបាច់កំណត់អ្វីទាំងអស់។",

  "home.situations.eyebrow": "ពេលអ្នកត្រូវការ",
  "home.situations.title": "សម្រាប់ថ្ងៃដែលបណ្ដាញដាច់។",
  "home.situations.sub":
    "គ្រោះធម្មជាតិ ការបិទអ៊ីនធឺណិត បាតុកម្មធំៗ ឬចុងសប្ដាហ៍ធម្មតាមួយនៅក្រៅតំបន់សេវា។",
  "home.situations.disaster.label": "គ្រោះមហន្តរាយ",
  "home.situations.disaster.line":
    "បង្គោលអង់តែនលែងដំណើរការ។ ប្រកាសនៅលើក្ដារទៅដល់អ្នកណាក៏ដោយដែលដើរកាត់។",
  "home.situations.offgrid.label": "ទីដាច់ស្រយាល",
  "home.situations.offgrid.line": "ដើរព្រៃបានពីរថ្ងៃហើយ។ សញ្ញាចុងក្រោយបាត់តាំងពីម្សិលមិញ។",
  "home.situations.protest.label": "បាតុកម្ម",
  "home.situations.protest.line": "កូដ QR លើខិត្តប័ណ្ណបើកឆានែលអ៊ិនគ្រីបសម្រាប់ក្បួនដង្ហែ។",
  "home.situations.festival.label": "មហោស្រព",
  "home.situations.festival.line":
    "គ្មានសញ្ញានៅទីលាន។ សារឆ្លងតាមទូរស័ព្ទរបស់មនុស្សដែលមិនស្គាល់គ្នា។",

  "home.showcase.eyebrow": "មើលកម្មវិធី",
  "home.showcase.title": "កម្មវិធីផ្ញើសារធម្មតា ដោយគ្មានអ៊ីនធឺណិត។",
  "home.showcase.sub":
    "ការជជែក ឆានែល កាបូប និងអត្តសញ្ញាណ។ ខាងក្រៅមើលទៅធ្លាប់ស្គាល់ ខាងក្រោមមានបណ្ដាញសំណាញ់ធ្វើការងារ។",
  "home.showcase.mesh.title": "សំណាញ់",
  "home.showcase.mesh.caption":
    "អ្នកគ្រប់គ្នាក្នុងរង្វង់ តម្រៀបតាមចម្ងាយជិតឆ្ងាយ។ មិនចាំបាច់បន្ថែមអ្នកណាមុនទេ។",
  "home.showcase.mesh.alt":
    "អេក្រង់សំណាញ់របស់កម្មវិធី Airhop បង្ហាញអ្នកប្រើ 4 នាក់នៅក្បែរ ដែលតម្រៀបលើរ៉ាដាតាមកម្លាំងសញ្ញា។",
  "home.showcase.chats.title": "ជជែក",
  "home.showcase.chats.caption":
    "ការសន្ទនាធម្មតា។ ទូរស័ព្ទដែលបញ្ជូនបន្តសារនីមួយៗមិនអាចបើកវាបានទេ។",
  "home.showcase.chats.alt":
    "ការសន្ទនាសារផ្ទាល់ក្នុង Airhop ពេលដាច់ភ្លើង ដែលបញ្ជូនបន្តតាមទូរស័ព្ទ 3 គ្រឿង។",
  "home.showcase.channels.title": "ឆានែល",
  "home.showcase.channels.caption":
    "បន្ទប់សាធារណៈតូចត្រឹមប្លុកផ្ទះមួយ ឬធំដល់តំបន់មួយ បើកចំហសម្រាប់អ្នកណាក៏ដោយនៅទីនោះ។",
  "home.showcase.channels.alt":
    "អេក្រង់ជជែករបស់កម្មវិធី Airhop បង្ហាញឆានែលសាធារណៈតាមប្លុកផ្ទះ ភូមិ ទីក្រុង និងតំបន់។",
  "home.showcase.wallet.title": "កាបូប",
  "home.showcase.wallet.caption":
    "ឱ្យ ecash ទៅអ្នកនៅក្បែរតាម Bluetooth ដោយទូរស័ព្ទទាំងពីរគ្មានអ៊ីនធឺណិត។",
  "home.showcase.wallet.alt":
    "អេក្រង់កាបូបរបស់កម្មវិធី Airhop បង្ហាញសមតុល្យ ecash ដែលអាចផ្ញើតាម Bluetooth។",
  "home.showcase.identity.title": "អត្តសញ្ញាណ",
  "home.showcase.identity.caption":
    "គ្មានការចុះឈ្មោះ គ្មានលេខទូរស័ព្ទ គ្មានអ៊ីមែល។ មានតែកូនសោមួយដែលនៅតែលើទូរស័ព្ទរបស់អ្នក។",
  "home.showcase.identity.alt":
    "អេក្រង់ប្រវត្តិរូបរបស់កម្មវិធី Airhop បង្ហាញអត្តសញ្ញាណដែលបង្កើតនៅលើឧបករណ៍ដោយគ្មានគណនី។",

  "home.how.eyebrow": "របៀបដំណើរការ",
  "home.how.title": "បណ្ដាញសំណាញ់បង្កើតខ្លួនឯង។",
  "home.how.sub":
    "ឧបករណ៍នៅក្បែរគ្នាបង្កើតបណ្ដាញសំណាញ់ដែលជួសជុលខ្លួនឯងតាម Bluetooth។ ពេលមានអ៊ីនធឺណិត ម៉ាស៊ីនមេ Nostr ពង្រីកវា ដោយគ្មានហេដ្ឋារចនាសម្ព័ន្ធដែលនរណាម្នាក់គ្រប់គ្រង។",
  "home.how.discover.title": "រកឃើញ",
  "home.how.discover.line":
    "ទូរស័ព្ទដែលប្រើ Airhop ឬ bitchat រកឃើញគ្នាដោយស្វ័យប្រវត្តិតាម Bluetooth។ មិនបាច់ផ្គូផ្គង មិនបាច់កំណត់។",
  "home.how.relay.title": "បញ្ជូនបន្តសារ",
  "home.how.relay.line":
    "សារមួយលោតពីទូរស័ព្ទមួយទៅទូរស័ព្ទមួយ រហូតដល់ 7 ជំហាន។ ទូរស័ព្ទនៅចន្លោះមិនដែលឃើញអ្វីដែលវានាំទេ។",
  "home.how.reach.title": "ឈានដល់ឆ្ងាយជាងនេះ",
  "home.how.reach.line":
    "ពេលមានអ៊ីនធឺណិត ម៉ាស៊ីនមេ Nostr នាំការសន្ទនាដដែលទៅឆ្ងាយជាងនេះ ហើយអាចឆ្លងកាត់ Tor បើអ្នកចង់។",
  "home.how.diagram": "បណ្ដាញសំណាញ់ BLE · បណ្ដាញក្នុងតំបន់ពីឧបករណ៍ទៅឧបករណ៍",
  "home.how.legend.node": "ឧបករណ៍បណ្ដាញសំណាញ់ BLE (គ្មានអ៊ីនធឺណិត)",
  "home.how.legend.relay": "ការបញ្ជូនបន្តសារច្រើនជំហាន (អ៊ិនគ្រីបដោយ Noise XX)",
  "home.how.legend.bitchat": "ត្រូវគ្នាជាមួយ bitchat លើបណ្ដាញសំណាញ់តែមួយ",
  "home.how.legend.nostr": "ស្ពាន Nostr (តាមអ៊ីនធឺណិត ពេលអាចភ្ជាប់បាន)",

  "home.map.aria": "ផែនទីពិភពលោកបង្ហាញទីតាំងម៉ាស៊ីនមេ Nostr",
  "home.map.summary": "ស្ពាន Nostr · {relays} នៅ {locations} ទូទាំងពិភពលោក",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "អ្វីដែលវាធ្វើបាន",
  "home.features.title": "កម្មវិធីផ្ញើសារពិតប្រាកដ មិនមែនគំរូសាកល្បងទេ។",
  "home.features.sub":
    "ការជជែក អត្តសញ្ញាណ បណ្ដាញ និងប្រាក់។ ទាំងអស់សាងសង់ឡើងដើម្បីដំណើរការដោយគ្មានសញ្ញា គ្មានគណនី និងគ្មានអ្វីនៅកណ្ដាល។",

  "home.features.messaging.title": "ការផ្ញើសារ",
  "home.features.messaging.summary":
    "អ្វីៗដែលកម្មវិធីផ្ញើសារមាន ដោយគ្មានហេដ្ឋារចនាសម្ព័ន្ធនៅពីក្រោយ។",
  "home.features.messaging.dms.name": "សារផ្ទាល់ឯកជន",
  "home.features.messaging.dms.line":
    "អ៊ិនគ្រីបពីចុងដល់ចុង ជាមួយការបញ្ជាក់ថាបានទៅដល់ និងបានអាន។",
  "home.features.messaging.groups.name": "ឆានែល និងក្រុមឯកជន",
  "home.features.messaging.groups.line":
    "តំណអញ្ជើញសម្រាប់បន្ទប់ ឬបញ្ជីសមាជិកដែលមានហត្ថលេខារហូតដល់ 64 នាក់។",
  "home.features.messaging.location.name": "ឆានែលទីតាំង",
  "home.features.messaging.location.line":
    "បន្ទប់ភ្ជាប់នឹងទីកន្លែង ចាប់ពីប្លុកផ្ទះមួយដល់តំបន់មួយ។",
  "home.features.messaging.board.name": "ក្ដារប្រកាស",
  "home.features.messaging.board.line": "ប្រកាសដែលខ្ទាស់ទៅតំបន់មួយបានរហូតដល់ 7 ថ្ងៃ។",
  "home.features.messaging.files.name": "រូបថត វីដេអូ និងឯកសារ",
  "home.features.messaging.files.line": "គ្រប់ទម្រង់ រហូតដល់ 1 MiB ដោយមិនត្រូវការសញ្ញា។",
  "home.features.messaging.notes.name": "សារសំឡេង",
  "home.features.messaging.notes.line": "សំឡេងដែលថតទុក លឿនជាងវាយអក្សរប្រាប់ផ្លូវ។",
  "home.features.messaging.voice.name": "សំឡេង និងវីដេអូផ្ទាល់",
  "home.features.messaging.voice.line":
    "ចុចមីក្រូហ្វូនជាប់ដើម្បីនិយាយ ឬផ្សាយវីដេអូផ្ទាល់ ទៅអ្នកណាក៏ដោយក្នុងរង្វង់។",
  "home.features.messaging.ring.name": "រោទ៍",
  "home.features.messaging.ring.line":
    "ធ្វើឱ្យទូរស័ព្ទរបស់ទំនាក់ទំនងនៅក្បែររោទ៍ ដើម្បីឱ្យគេពិនិត្យសារ។",
  "home.features.messaging.forward.name": "រក្សាទុក ហើយបញ្ជូនបន្ត",
  "home.features.messaging.forward.line":
    "បិទជិត ហើយមានទូរស័ព្ទនៅក្បែរនាំយក រហូតដល់ដៃអ្នកទទួល។",

  "home.features.identity.title": "អត្តសញ្ញាណ",
  "home.features.identity.summary": "គ្មានអ្វីត្រូវចុះឈ្មោះ គ្មានអ្វីឱ្យគេរឹបអូស។",
  "home.features.identity.keys.name": "អត្តសញ្ញាណជាគូកូនសោ",
  "home.features.identity.keys.line":
    "បង្កើតនៅលើទូរស័ព្ទនេះ ហើយរក្សាទុកក្នុងឃ្លាំងកូនសោរបស់ប្រព័ន្ធ។",
  "home.features.identity.names.name": "ឈ្មោះដែលមនុស្សអានបាន",
  "home.features.identity.names.line":
    "បង្កើតចេញពីកូនសោរបស់អ្នក មិនដែលជ្រើសរើស ឬចុះឈ្មោះទេ។",
  "home.features.identity.qr.name": "ទំនាក់ទំនងតាម QR",
  "home.features.identity.qr.line":
    "ការស្កេនតែម្ដងនាំយកកូនសោរបស់គេ មិនមែនត្រឹមតែឈ្មោះទេ។",
  "home.features.identity.forward.name": "ភាពសម្ងាត់ទៅមុខ",
  "home.features.identity.forward.line": "កូនសោដែលលេចធ្លាយមិនអាចដោះសោសារពីមុនបានទេ។",
  "home.features.identity.move.name": "ផ្ទេរទៅទូរស័ព្ទថ្មី",
  "home.features.identity.move.line":
    "ការជជែក និងកាបូបផ្លាស់ទីទៅ បន្ទាប់មកទូរស័ព្ទចាស់លុបសម្អាតខ្លួនឯង។",
  "home.features.identity.panic.name": "លុបសម្អាតបន្ទាន់",
  "home.features.identity.panic.line":
    "បំផ្លាញគ្រប់កូនសោ និងសារក្នុងរយៈពេលតិចជាងមួយវិនាទី។",

  "home.features.networking.title": "បណ្ដាញ",
  "home.features.networking.summary": "ទូរស័ព្ទគឺជាបណ្ដាញ។",
  "home.features.networking.mesh.name": "បណ្ដាញសំណាញ់ Bluetooth",
  "home.features.networking.mesh.line":
    "គ្មានអ៊ីនធឺណិត គ្មានរ៉ោតទ័រ ប្រើទូរស័ព្ទដែលមនុស្សមានស្រាប់។",
  "home.features.networking.hops.name": "ការបញ្ជូនបន្តសារច្រើនជំហាន",
  "home.features.networking.hops.line": "ទូរស័ព្ទនីមួយៗបញ្ជូនបន្តសារ រហូតដល់ 7 ជំហាន។",
  "home.features.networking.wifi.name": "ផ្លូវលឿនតាម Wi-Fi",
  "home.features.networking.wifi.line":
    "ផ្ទេរលឿនជាងរវាង Android ពីរគ្រឿង ឬ iPhone ពីរគ្រឿង។",
  "home.features.networking.lan.name": "បណ្ដាញក្នុងតំបន់",
  "home.features.networking.lan.line":
    "Wi-Fi រួម ឬហតស្ប៉ត ទាំង iPhone និង Android ជាមួយគ្នា។",
  "home.features.networking.bridge.name": "ស្ពានបណ្ដាញសំណាញ់",
  "home.features.networking.bridge.line":
    "ភ្ជាប់ការជជែកសាធារណៈរបស់អ្នកជាមួយហ្វូងមនុស្សនៅក្រៅរង្វង់ តាមអ៊ីនធឺណិត។",
  "home.features.networking.bitchat.name": "ត្រូវគ្នាជាមួយ bitchat",
  "home.features.networking.bitchat.line":
    "កម្មវិធីទាំងពីរចូលបណ្ដាញសំណាញ់តែមួយ ដោយមិនបាច់កំណត់។",

  "home.features.internet.title": "អ៊ីនធឺណិត",
  "home.features.internet.summary": "ជាការពង្រីក មិនមែនជាតម្រូវការទេ។",
  "home.features.internet.nostr.name": "ប្រើ Nostr ជំនួស",
  "home.features.internet.nostr.line":
    "សារផ្ទាល់ និងឆានែលទីតាំងនៅតែដំណើរការ ហួសពីរង្វង់វិទ្យុ។",
  "home.features.internet.relays.name": "ការស្វែងរកម៉ាស៊ីនមេតាមទីតាំង",
  "home.features.internet.relays.line":
    "ម៉ាស៊ីនមេសាធារណៈឯករាជ្យ 300+ គ្មានមួយណាជារបស់យើងទេ។",
  "home.features.internet.gateway.name": "ច្រកអ៊ីនធឺណិត",
  "home.features.internet.gateway.line":
    "ចែករំលែកការតភ្ជាប់របស់អ្នក ដើម្បីឱ្យទូរស័ព្ទគ្មានអ៊ីនធឺណិតនៅក្បែរចូលដល់ឆានែលទីតាំង។",
  "home.features.internet.tor.name": "ការរួមបញ្ចូល Tor",
  "home.features.internet.tor.line":
    "បញ្ជូនតាម Tor លើវេទិកាទាំងពីរ ដូច្នេះម៉ាស៊ីនមេមិនដែលឃើញ IP របស់អ្នកទេ។",

  "home.features.optional.title": "ជម្រើស",
  "home.features.optional.summary": "បិទតាមលំនាំដើម។ បើកពេលអ្នកចង់។",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "បង់ប្រាក់ឱ្យអ្នកនៅក្បែរ ដោយទូរស័ព្ទទាំងពីរគ្មានអ៊ីនធឺណិត។",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "បញ្ចូលទឹកប្រាក់ ឬដកប្រាក់ជា bitcoin តាមបណ្ដាញ Lightning។",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "បង់ប្រាក់ឱ្យទំនាក់ទំនង Nostr ដោយចាក់សោនឹងកូនសោរបស់គេ ដូច្នេះមានតែគេទេដែលអាចចាយបាន។",
  "home.features.optional.recovery.name": "ការស្ដារកាបូប",
  "home.features.optional.recovery.line": "ពាក្យ 12 ស្ដារសមតុល្យរបស់អ្នកនៅលើទូរស័ព្ទថ្មី។",

  "home.compare.eyebrow": "ការប្រៀបធៀប",
  "home.compare.title": "គ្មានអ៊ីនធឺណិត គ្មានឧបករណ៍បន្ថែម និងបើកចំហ។",
  "home.compare.sub":
    "កម្មវិធីនីមួយៗនៅទីនេះពូកែលើអ្វីមួយ។ មានតែខ្លះប៉ុណ្ណោះដែលនៅតែដំណើរការ ពេលបណ្ដាញមិនដំណើរការ។",
  "home.compare.col.project": "គម្រោង",
  "home.compare.col.transport": "មធ្យោបាយបញ្ជូន",
  "home.compare.col.encryption": "ការអ៊ិនគ្រីប",
  "home.compare.col.offline": "ដំណើរការគ្មានអ៊ីនធឺណិត",
  "home.compare.col.hardware_free": "គ្មានឧបករណ៍បន្ថែម",
  "home.compare.col.open_source": "ប្រភពបើកចំហ",
  "home.compare.mark.yes": "បាទ/ចាស",
  "home.compare.mark.no": "ទេ",
  "home.compare.mark.partial": "មួយផ្នែក កម្មវិធីអតិថិជនជាប្រភពបើកចំហ ប៉ុន្តែម៉ាស៊ីនមេមិនមែនទេ",
  "home.compare.mark.partial_hint": "កម្មវិធីអតិថិជនជាប្រភពបើកចំហ ប៉ុន្តែម៉ាស៊ីនមេមិនមែនទេ",
  "home.compare.transport.servers": "ម៉ាស៊ីនមេកណ្ដាល",
  "home.compare.transport.onion": "ការបញ្ជូនតាមស្រទាប់ Onion (ថ្នាំងសេវា)",
  "home.compare.transport.nostr": "ម៉ាស៊ីនមេ Nostr",
  "home.compare.transport.lora": "វិទ្យុ LoRa",
  "home.compare.transport.sub_ghz": "វិទ្យុ sub-GHz កម្មសិទ្ធិផ្ទាល់",

  "home.explore.eyebrow": "បើកចំហ និងស្មោះត្រង់",
  "home.explore.title": "រាល់ការអះអាងនៅទីនេះអាចពិនិត្យបាន។",
  "home.explore.sub":
    "កូដ ពិធីការ និងផែនការគឺជាសាធារណៈ។ ដែនកំណត់ក៏ដូចគ្នាដែរ។ សូមពិនិត្យដោយខ្លួនឯង មុននឹងជឿពាក្យរបស់យើង។",
  "home.explore.audit.chip": "កំពុងរង់ចាំសវនកម្ម",
  "home.explore.audit.headline":
    "Airhop មិនទាន់ឆ្លងកាត់សវនកម្មសុវត្ថិភាពពីខាងក្រៅនៅឡើយទេ។",
  "home.explore.audit.body":
    "{headline} កូដទាំងអស់ឆ្លងកាត់ការពិនិត្យផ្ទាល់ និង {review} មុនពេលចេញផ្សាយ ហើយបណ្ណាល័យគ្រីបតូក្រាហ្វីដែលវាប្រើបានឆ្លងកាត់សវនកម្មដោយ Cure53 ប៉ុន្តែនោះមិនជំនួសសវនកម្មផ្លូវការលើកម្មវិធីខ្លួនឯងបានទេ។ សវនកម្មមួយគ្រោងធ្វើនៅ {version}។ សូមកុំពឹងលើវាសម្រាប់ករណីប្រើប្រាស់រសើប រហូតដល់ពេលនោះ។",
  "home.explore.audit.link.review": "ភ្នាក់ងារពិនិត្យសុវត្ថិភាព",
  "home.explore.source.title": "កូដប្រភព",
  "home.explore.source.desc":
    "ទាំងអស់នៅលើ GitHub ក្រោមអាជ្ញាប័ណ្ណ MIT។ បញ្ហា pull request និងការពិភាក្សាបើកចំហទាំងអស់។",
  "home.explore.protocol.title": "លក្ខណៈបច្ចេកទេសពិធីការ",
  "home.explore.protocol.desc":
    "ទម្រង់ទិន្នន័យជាក់លាក់ UUID របស់ BLE និងតម្លៃថេរ ដែលប្រើរួមជាមួយ bitchat។",
  "home.explore.architecture.title": "ស្ថាបត្យកម្ម",
  "home.explore.architecture.desc":
    "ការពន្យល់បច្ចេកទេសពេញលេញ ចាប់ពីការចុចផ្ញើ រហូតដល់បៃនៅលើវិទ្យុ។",
  "home.explore.roadmap.title": "ផែនទីបង្ហាញផ្លូវ",
  "home.explore.roadmap.desc":
    "គោលដៅកំណែពី v0.5.0 ដល់ v2.0.0 រួមទាំងសវនកម្មដែលបានគ្រោងទុក។",
  "home.explore.vision.title": "ចក្ខុវិស័យ",
  "home.explore.vision.desc":
    "ហេតុអ្វី Airhop មាន និងគោលការណ៍ដែលមិនផ្លាស់ប្ដូរក្រោមសម្ពាធ។",
  "home.explore.brand.title": "កញ្ចប់ម៉ាក",
  "home.explore.brand.desc":
    "បក្សីភីកសែល ពណ៌ និងពុម្ពអក្សរស្តង់ដារ ឯកសារសម្រាប់សារព័ត៌មាន និងអត្ថបទគំរូ។",

  "home.contribute.eyebrow": "គាំទ្រគម្រោងនេះ",
  "home.contribute.title": "ឯករាជ្យ និងបើកចំហ។",
  "home.contribute.sub":
    "គ្មានអ្នកវិនិយោគ គ្មានពាណិជ្ជកម្ម និងគ្មានកញ្ចប់បង់ប្រាក់។ មុខងារទាំងអស់នៅតែឥតគិតថ្លៃ ហើយការងារនេះទទួលមូលនិធិពីអ្នកដែលយល់ថាវាមានប្រយោជន៍។",
  "home.contribute.sponsor.donate": "បរិច្ចាគម្ដង",
  "home.contribute.sponsor.github": "ឧបត្ថម្ភនៅលើ GitHub",

  "page.architecture.eyebrow": "ឯកសារ",
  "page.architecture.title": "ស្ថាបត្យកម្ម",
  "page.architecture.toc": "នៅលើទំព័រនេះ",

  "page.blog.title": "ប្លុក",
  "page.blog.meta": "អត្ថបទអំពីបណ្ដាញ ការអ៊ិនគ្រីប ការទូទាត់គ្មានអ៊ីនធឺណិត និងវិទ្យុ។",
  "page.blog.back": "ត្រឡប់ទៅប្លុក",

  "page.faq.eyebrow": "សំណួរញឹកញាប់",
  "page.faq.title": "សំណួរដែលសួរញឹកញាប់",
  "page.faq.meta": "សំណួរទូទៅអំពី Airhop។",
  "page.faq.contact":
    "សំណួរដែលមិនមានចម្លើយនៅទីនេះ អាចផ្ញើទៅ {email} ឬបើកការពិភាក្សានៅលើ {github}។",

  "page.brand.eyebrow": "ម៉ាក",
  "page.brand.title": "កញ្ចប់ម៉ាក",
  "page.brand.meta":
    "ឯកសារ និងច្បាប់សម្រាប់ដាក់ Airhop ក្នុងអត្ថបទ ការចុះបញ្ជីក្នុងហាង ការបង្ហាញ ឬ README។ ប្រើដោយឥតគិតថ្លៃសម្រាប់ការយោង និងសារព័ត៌មាន។",

  "page.legal.eyebrow": "ផ្លូវច្បាប់",
  "page.privacy.title": "គោលការណ៍ឯកជនភាព",
  "page.terms.title": "លក្ខខណ្ឌប្រើប្រាស់",

  "page.notfound.title": "រកមិនឃើញទំព័រ",
  "page.notfound.body": "ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមាន ឬបានផ្លាស់ទីទៅកន្លែងផ្សេង។",

  "page.english_only": "ទំព័រនេះមានតែជាភាសាអង់គ្លេសប៉ុណ្ណោះ។",

  "seo.breadcrumb.home": "ទំព័រដើម",

  "seo.home.title": "Airhop — កម្មវិធីផ្ញើសារឯកជន ដំណើរការដោយគ្មានអ៊ីនធឺណិត",
  "seo.home.description":
    "ការផ្ញើសារឯកជនពីឧបករណ៍ទៅឧបករណ៍សម្រាប់ iOS និង Android។ គ្មានអ៊ីនធឺណិត គ្មានម៉ាស៊ីនមេ គ្មានគណនី។ ទំនាក់ទំនងគ្នាតាមបណ្ដាញសំណាញ់ Bluetooth នៅគ្រប់ទីកន្លែង។",

  "seo.architecture.title": "ស្ថាបត្យកម្ម — Airhop",
  "seo.architecture.description":
    "របៀបដែល Airhop ដំណើរការ ពីលើដល់ក្រោម៖ អត្តសញ្ញាណ ការជ្រើសរើសមធ្យោបាយបញ្ជូន បណ្ដាញសំណាញ់ Bluetooth ការអ៊ិនគ្រីប ស្រទាប់អ៊ីនធឺណិត Tor ecash គ្មានអ៊ីនធឺណិត និងទម្រង់ទិន្នន័យដែលត្រូវគ្នាជាមួយ bitchat។",
  "seo.architecture.breadcrumb": "ស្ថាបត្យកម្ម",
  "seo.architecture.headline": "ស្ថាបត្យកម្ម Airhop",
  "seo.architecture.summary":
    "ការពន្យល់បច្ចេកទេសពេញលេញអំពី Airhop៖ អត្តសញ្ញាណ មធ្យោបាយបញ្ជូន បណ្ដាញសំណាញ់ Bluetooth ការអ៊ិនគ្រីប ស្រទាប់អ៊ីនធឺណិត Nostr Tor កាបូប Cashu និងទម្រង់ទិន្នន័យ។",

  "seo.blog.title": "ប្លុក — Airhop",
  "seo.faq.title": "សំណួរដែលសួរញឹកញាប់ — Airhop",
  "seo.faq.description":
    "ចម្លើយអំពីការផ្ញើសារតាមបណ្ដាញសំណាញ់ Bluetooth ការអ៊ិនគ្រីប ការទូទាត់គ្មានអ៊ីនធឺណិត ស្រទាប់អ៊ីនធឺណិត Nostr និងភាពត្រូវគ្នាជាមួយ bitchat របស់ Airhop។",
  "seo.faq.breadcrumb": "សំណួរញឹកញាប់",

  "seo.brand.title": "កញ្ចប់ម៉ាក — Airhop",
  "seo.brand.description":
    "កញ្ចប់ម៉ាក Airhop៖ សញ្ញាបក្សីភីកសែល អក្សរម៉ាក ពណ៌ និងពុម្ពអក្សរស្តង់ដារ ឯកសារសម្រាប់សារព័ត៌មាន និងអត្ថបទគំរូ។",
  "seo.brand.breadcrumb": "កញ្ចប់ម៉ាក",

  "seo.privacy.title": "គោលការណ៍ឯកជនភាព — Airhop",
  "seo.privacy.description":
    "របៀបដែល Airhop គ្រប់គ្រងទិន្នន័យ៖ គ្មានគណនី គ្មានម៉ាស៊ីនមេ គ្មានការតាមដាន។ អត្តសញ្ញាណ និងសាររបស់អ្នកនៅតែលើឧបករណ៍របស់អ្នក។",
  "seo.privacy.breadcrumb": "គោលការណ៍ឯកជនភាព",

  "seo.terms.title": "លក្ខខណ្ឌប្រើប្រាស់ — Airhop",
  "seo.terms.description": "លក្ខខណ្ឌគ្រប់គ្រងការប្រើប្រាស់កម្មវិធី និងគេហទំព័រ Airhop។",
  "seo.terms.breadcrumb": "លក្ខខណ្ឌប្រើប្រាស់",

  "seo.notfound.title": "រកមិនឃើញទំព័រ — Airhop",
  "seo.notfound.description": "ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមាន ឬបានផ្លាស់ទីទៅកន្លែងផ្សេង។",
};

const plurals: Plurals = {
  "home.map.relays": {
    other: "{count} ម៉ាស៊ីនមេ",
  },
  "home.map.locations": {
    other: "{count} ទីតាំង",
  },
};

export const locale: Locale = { strings, plurals };

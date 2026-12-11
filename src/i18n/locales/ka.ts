// ka: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "უკან",
  "common.close": "დახურვა",
  "common.cancel": "გაუქმება",
  "common.ok": "კარგი",
  "common.done": "მზადაა",
  "common.continue": "გაგრძელება",
  "common.try_again": "ხელახლა ცდა",
  "common.camera_failed": "კამერის გახსნა ვერ მოხერხდა",
  "common.add": "დამატება",
  "common.remove": "მოცილება",
  "common.delete": "წაშლა",
  "common.copy": "კოპირება",
  "common.copied": "დაკოპირდა",
  "common.share": "გაზიარება",
  "common.settings": "პარამეტრები",
  "common.on": "ჩართული",
  "common.off": "გამორთული",

  // ---- Dates ----
  "format.today": "დღეს",
  "format.yesterday": "გუშინ",
  "format.just_now": "ახლახან",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "მიმოწერები",
  "nav.tab.mesh": "მეში",
  "nav.tab.wallet": "საფულე",
  "nav.tab.profile": "შენ",
  "a11y.tab.new_peers": "{label}, ახლოს ვიღაც ახალია",
  "nav.notifications": "შეტყობინებები",
  "chat.subtab.channels": "არხები",
  "chat.subtab.direct": "პირადი",
  "chat.subtab.dms": "პირადი შეტყობინებები",
  "chat.search.placeholder": "ძებნა მიმოწერებში…",
  "chat.search.a11y": "ძებნა მიმოწერებსა და შეტყობინებებში",
  "chat.search.close": "ძებნის დახურვა",
  "chat.search.clear": "ძებნის გასუფთავება",
  "chat.filter.a11y": "ჩატების გაფილტვრა",
  "chat.filter.all": "ყველა",
  "chat.filter.unread": "წაუკითხავი",
  "chat.filter.groups": "ჯგუფები",
  "chat.filter.verified": "გადამოწმებულია",
  "chat.filter.nearby": "ახლოს",
  "chat.filter.private": "პირადი",
  "chat.filter.none": "ამ ფილტრს არცერთი ჩატი არ ემთხვევა",
  "mesh.view.radar": "რადარის ხედი",
  "mesh.view.list": "სიის ხედი",
  "mesh.view.radar_short": "რადარი",
  "mesh.view.list_short": "სია",

  // ---- Legal document names ----
  "legal.last_updated": "ბოლო განახლება: {date}",
  "legal.terms": "მომსახურების პირობები",
  "legal.privacy": "კონფიდენციალურობის პოლიტიკა",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "პირადი მეშ-კომუნიკაცია",
  "onboarding.welcome.cta": "დაწყება",
  "onboarding.welcome.cta_hint":
    "გასაგრძელებლად დაეთანხმე ქვემოთ მოცემულ პირობებს",
  "onboarding.welcome.consent_a11y":
    "მომსახურების პირობებსა და კონფიდენციალურობის პოლიტიკაზე დათანხმება",
  "onboarding.welcome.open_terms": "მომსახურების პირობების გახსნა",
  "onboarding.welcome.open_privacy": "კონფიდენციალურობის პოლიტიკის გახსნა",
  "onboarding.welcome.consent":
    "{cta}-ზე შეხებით ეთანხმები ჩვენს {terms}-სა და {privacy}-ს.",
  "onboarding.welcome.transfer": "სხვა ტელეფონიდან გადატანა",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "შენი ვინაობა იქმნება",
  "onboarding.identity.body":
    "ამ მოწყობილობაზე იქმნება შენი კრიპტოგრაფიული გასაღებები.\nარაფერი არსად არ იგზავნება.",
  "onboarding.identity.failed_heading": "შენი გასაღებების შექმნა ვერ მოხერხდა",
  "onboarding.identity.failed_body":
    "ამ მოწყობილობამ Airhop-ს მათი უსაფრთხოდ შენახვის საშუალება არ მისცა. სცადე ხელახლა, ან გადატვირთე ტელეფონი და ხელახლა გახსენი Airhop.",
  "onboarding.identity.steps_list_a11y":
    "ნაბიჯები: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "იქმნება X25519 სტატიკური გასაღებების წყვილი",
  "onboarding.identity.step.ed25519":
    "იქმნება Ed25519 ხელმოწერის გასაღებების წყვილი",
  "onboarding.identity.step.keychain": "გასაღებები ინახება სისტემის საკვანძოში",
  "onboarding.identity.step.peer_id": "გამოითვლება კვანძის ID",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "შენი სახელი მეშში",
  "onboarding.username.peer_id": "კვანძის ID",
  "onboarding.username.card_full_a11y":
    "შენი სახელი მეშში არის {username}. კვანძის ID {peerID}. ალგორითმი: {algorithm}. შენახვა: {storage}. საჭიროა ანგარიში: {account}.",
  "onboarding.username.explanation":
    "ეს მომხმარებლის სახელი დეტერმინისტულად გამოითვლება შენი საჯარო გასაღებიდან. ის ერთი და იგივეა ყველა მოწყობილობაზე, რომელიც შენს კვანძის ID-ს ხედავს.",
  "onboarding.username.cta": "Airhop-ში შესვლა",
  "onboarding.username.prop.algorithm": "ალგორითმი",
  "onboarding.username.prop.storage": "შენახვა",
  "onboarding.username.prop.storage_value": "მხოლოდ სისტემის საკვანძო",
  "onboarding.username.prop.account": "საჭიროა ანგარიში",
  "onboarding.username.prop.account_value": "არა",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "სხვა ტელეფონიდან გადატანა",
  "onboarding.transfer.preparing": "მზადება",
  "onboarding.transfer.scan_heading": "დაასკანერე ეს კოდი ძველი ტელეფონით",
  "onboarding.transfer.step_open": "გახსენი Airhop ძველ ტელეფონზე",
  "onboarding.transfer.step_go": "გახსენი {tab}, შემდეგ {row}",
  "onboarding.transfer.step_scan": "მიმართე ის ამ კოდზე",
  "onboarding.transfer.network_note":
    "ორივე ტელეფონი ერთ Wi-Fi-ზე ან ჰოტსპოტზე უნდა იყოს. ინტერნეტით არაფერი იგზავნება.",
  "onboarding.transfer.qr_a11y":
    "გადატანის კოდი. დაასკანერე ის Airhop-ით ძველ ტელეფონზე.",
  "onboarding.transfer.offline_title": "დაუკავშირდი Wi-Fi-ს",
  "onboarding.transfer.offline_body":
    "ორივე ტელეფონი ერთ Wi-Fi-ს დაუკავშირე, ან ერთზე ჩართე ჰოტსპოტი და მეორით შეუერთდი. ინტერნეტი საჭირო არ არის.",
  "onboarding.transfer.incoming": "{name}-ის გადატანა",
  "onboarding.transfer.confirm_title": "შეამოწმე ძველი ტელეფონი",
  "onboarding.transfer.confirm_body":
    "ძველ ტელეფონზეც ზუსტად ეს სიტყვები უნდა ჩანდეს. თუ სხვა სიტყვები ჩანს ან არცერთი, გააუქმე.",
  "onboarding.transfer.confirm_cta": "ემთხვევა",
  "onboarding.transfer.waiting_old": "ძველ ტელეფონზე შეეხე „{action}“-ს",
  "onboarding.transfer.receiving": "მიღება {percent}%",
  "onboarding.transfer.saving": "ინახება ამ ტელეფონზე",
  "onboarding.transfer.releasing": "სრულდება ძველ ტელეფონზე",
  "onboarding.transfer.keep_open":
    "ორივე ტელეფონი გახსნილი დატოვე, სანამ ეს დასრულდება.",
  "onboarding.transfer.check_title": "შეამოწმე ძველი ტელეფონი",
  "onboarding.transfer.check_body":
    "ყველაფერი ამ ტელეფონზეა. სანამ გააგრძელებ, დარწმუნდი, რომ ძველ ტელეფონზე წერია, რომ წაიშალა, ან აირჩიე მასზე ამ ტელეფონის წაშლა.",
  "onboarding.transfer.failed_title": "გადატანა ვერ დასრულდა",
  "onboarding.transfer.failed_cancelled":
    "გადატანა ძველ ტელეფონზე გაუქმდა. აქ არაფერი შენახულა.",
  "onboarding.transfer.failed_interrupted":
    "კავშირი გაწყდა. აქ არაფერი შენახულა.",
  "onboarding.transfer.failed_storage":
    "ამ ტელეფონმა მიღებულის შენახვა ვერ შეძლო, ამიტომ არაფერი დარჩა.",
  "onboarding.transfer.failed_incompatible":
    "ძველ ტელეფონზე Airhop-ის უფრო ახალი ვერსიაა. განაახლე ეს ტელეფონი და ხელახლა სცადე.",
  "onboarding.transfer.failed_unavailable":
    "ამ ტელეფონს ლოკალურ ქსელთან კავშირის გახსნა არ შეუძლია.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "კეთილი იყოს შენი მობრძანება Airhop-ში!",
  "onboarding.hello.p1":
    "Airhop აგებულია bitchat-ის საფუძველზე, როგორც დამოუკიდებელი, ღია კოდის პარალელური პროექტი. ის არ არის დაკავშირებული bitchat-ის პროექტთან და მისგან მოწონებულიც არ არის, ასევე არ არის რომელიმე არსებული აპლიკაციის ან სერვისის იმიტაცია, უბრალოდ რაღაც, რისი შექმნაც და საზოგადოებასთან გაზიარებაც მსიამოვნებს.",
  "onboarding.hello.p2":
    "ეს პირველი iOS-ისა და Android-ის გამოშვებაა, ამიტომ მიუხედავად იმისა, რომ მეგობრებთან ერთად გამოვცადე, სავარაუდოდ რამდენიმე შეცდომას წააწყდები. თუ ასე მოხდა, ან თუ ფუნქციის იდეა გაქვს, სიამოვნებით მოგისმენ. გახსენი issue {github}-ზე ან მომწერე {email}-ზე.",
  "onboarding.hello.p3":
    "თუ Airhop შენთვის სასარგებლოა, იფიქრე ვარსკვლავის დატოვებაზე {github}-ზე ან შეფასების დაწერაზე {store}-ში. ეს ეხმარება, რომ მეტმა ადამიანმა აღმოაჩინოს პროექტი. მადლობა, რომ სცადე!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "სანამ შენი ტელეფონი გკითხავს",
  "onboarding.primer.lede": "აი, რას აკეთებს თითოეული და რას არა.",
  "onboarding.primer.bluetooth.title": "ბლუთუზი",
  "onboarding.primer.bluetooth.body":
    "პოულობს ახლომდებარე მოწყობილობებს და მათ შორის შეტყობინებებს გადასცემს. სწორედ ასე იქმნება მეში და მუშაობს ინტერნეტ-კავშირის გარეშე.",
  "onboarding.primer.location.title": "მდებარეობა",
  "onboarding.primer.location.body":
    "გათავსებს ახლომდებარე ზონის არხებში, კვარტლიდან რეგიონამდე. Airhop არასოდეს გადევნებს თვალს, შენი ზუსტი მდებარეობა კი მოწყობილობას არასოდეს ტოვებს.",
  "onboarding.primer.notifications.title": "შეტყობინებები",
  "onboarding.primer.notifications.body":
    "მიიღე ახალი შეტყობინებების შესახებ ცნობები მაშინაც, როცა აპლიკაცია დახურულია. შეტყობინებები შენს მოწყობილობაზე იქმნება, სერვერის ჩარევის გარეშე.",
  "onboarding.primer.footnote":
    "შეგიძლია უარი თქვა. შეტყობინებები მაინც ინტერნეტით მოძრაობს, და აზრი მოგვიანებით პარამეტრებში შეგიძლია შეიცვალო.",
  "onboarding.primer.cta_a11y": "გაგრძელება ნებართვების მოთხოვნებამდე",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ბლუთუზთან წვდომა",
  "permission.bluetooth.purpose": "იპოვო ახლომდებარე მოწყობილობები მეშში",
  "permission.location.label": "მდებარეობაზე წვდომა",
  "permission.location.purpose":
    "მისწვდე მდებარეობის არხებს ბლუთუზის დიაპაზონს მიღმა",
  "permission.open_settings": "პარამეტრების გახსნა",
  "permission.not_now": "ახლა არა",
  "permission.blocked_title": "{label} გამორთულია",
  "permission.blocked_body": "ჩართე პარამეტრებში, რომ {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "რაღაც შეცდომა მოხდა",
  "error.boundary.body":
    "Airhop მოულოდნელ პრობლემას წააწყდა და იძულებული გახდა, შეეწყვიტა ის, რასაც აჩვენებდა.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "გასაღებების გახსნა ვერ მოხერხდა",
  "launch.keys_unreadable_body":
    "ტელეფონმა Airhop-ის გასაღებები არ განბლოკა. განბლოკე ტელეფონი და სცადე ხელახლა.",
  "launch.start_over": "წაშლა და თავიდან დაწყება",
  "launch.start_over_confirm_title": "წავშალოთ ეს ტელეფონი?",
  "launch.start_over_confirm_body":
    "ამ ტელეფონზე შენი ვინაობა, შეტყობინებები, კონტაქტები და საფულე განადგურდება და თავიდან დაიწყებ, როგორც ახალი ადამიანი. ამის დაბრუნება შეუძლებელია.",

  // ---- App lock ----
  "lock.title": "Airhop დაბლოკილია",
  "lock.body": "განბლოკე ტელეფონის ეკრანის დაბლოკვით.",
  "lock.unlock": "განბლოკვა",
  "lock.auth_prompt": "Airhop-ის გასახსნელად დაადასტურე, რომ შენ ხარ",

  // ---- Chats: channel list ----
  "chat.channels.default": "ნაგულისხმევი არხები",
  "chat.channels.yours": "შენი არხები",
  "chat.channels.none": "ჯერ არხები არ არის",
  "chat.channels.none_hint":
    "შეეხე ზემოთ {plus}-ს, რომ შეუერთდე ან შექმნა ერთი.",
  "chat.channels.none_desc":
    "ჯერ არხები არ არის. გამოიყენე სათაურის დამატების ღილაკი, რომ შეუერთდე ან შექმნა ერთი.",
  "chat.channels.show_fewer": "ნაკლები ნაგულისხმევი არხის ჩვენება",
  "chat.channels.show_less": "ნაკლების ჩვენება",
  "chat.channels.info": "არხის ინფორმაცია",
  "chat.channels.pin": "არხის მიმაგრება",
  "chat.channels.unpin": "არხის მოხსნა",
  "chat.channels.mute": "არხის დადუმება",
  "chat.channels.unmute": "არხის დადუმების მოხსნა",
  "chat.channels.leave": "არხის დატოვება",
  "chat.channels.leave_confirm": "დატოვება",
  "chat.channels.clear_body":
    "წავშალოთ {name}-ის ყველა შეტყობინება? ამის დაბრუნება შეუძლებელია.",
  "chat.channels.leave_body":
    "დავტოვოთ {name}? მისი შეტყობინებების მიღებას შეწყვეტ, ისტორია კი ამ მოწყობილობიდან წაიშლება.",
  "chat.channels.more_options": "{name}-ის დამატებითი პარამეტრები",
  "chat.channels.teleported_tag": "{level}  ·  შორიდან",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "მიმოწერის გასუფთავება",
  "chat.dm.remove_contact": "კონტაქტის წაშლა",
  "chat.dm.block": "ამ კვანძის დაბლოკვა",
  "chat.dm.block_confirm": "დაბლოკვა",
  "chat.dm.delete": "მიმოწერის წაშლა",
  "chat.dm.delete_body":
    "ეს შლის საუბარს შენი სიიდან და შლის მის შეტყობინებებს. კონტაქტი რჩება, და მისი ახალი შეტყობინება ახალ მიმოწერას იწყებს.",
  "chat.dm.in_range": "მიღწევადია",
  "chat.dm.row_hint": "შეეხე ორჯერ და დააკავე დამატებითი პარამეტრებისთვის",
  "chat.channels.row_hint":
    "შეეხე ორჯერ და დააკავე დამატებითი პარამეტრებისთვის",
  "chat.draft_preview": "მონახაზი: {draft}",
  "chat.dm.none": "პირადი შეტყობინებები არ არის",
  "chat.dm.none_desc":
    "გადადი მეშის ჩანართზე და შეეხე კვანძს, რომ დაიწყო დაშიფრული პირადი მიმოწერა.",
  "chat.dm.contact_info": "კონტაქტის ინფორმაცია",
  "chat.group.info": "ჯგუფის ინფორმაცია",
  "chat.dm.pin": "მიმოწერის მიმაგრება",
  "chat.dm.unpin": "მიმოწერის მოხსნა",
  "chat.pin_limit": "შესაძლებელია მაქსიმუმ {max} მიმოწერის მიმაგრება",
  "chat.pin_limit_body": "ადგილის გასათავისუფლებლად ერთ-ერთი მოხსენით.",
  "chat.dm.mute": "მიმოწერის დადუმება",
  "chat.dm.unmute": "მიმოწერის დადუმების მოხსნა",
  "chat.dm.clear_body":
    "წავშალოთ ყველა შეტყობინება {name}-თან? ამის დაბრუნება შეუძლებელია.",
  "chat.dm.remove_contact_body":
    "წავშალოთ {name}? ეს შლის საუბარს და ივიწყებს კონტაქტს. თუ ისევ მოგწერს, მაინც მოგწვდება.",
  "chat.dm.block_body":
    "დავბლოკოთ {name}? მას მეშის ჩანართზე ვეღარ ნახავ და მისგან შეტყობინებებს ვეღარ მიიღებ, თუნდაც ახლოს იყოს.",
  "chat.dm.more_options": "{name}-ის დამატებითი პარამეტრები",
  "chat.dm.remove_contact_short": "კონტაქტის წაშლა",
  "chat.dm.block_short": "კონტაქტის დაბლოკვა",
  "chat.dm.signing_key_refused":
    "ვიღაცამ {name}-ისთვის სხვა გასაღები წარადგინა და Airhop-მა უარყო. ეს ჩატი ძველ გასაღებს ინარჩუნებს.",
  "chat.dm.delete_short": "მიმოწერის წაშლა",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "შეტყობინებების გასუფთავება",
  "chat.clear_confirm": "გასუფთავება",
  "chat.group_badge": "ჯგუფი",
  "chat.more": "მეტი",
  "chat.no_messages": "ჯერ შეტყობინებები არ არის",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "ახლოს არავინაა",
  "chat.presence.active_none": "აქტიური არავინაა",
  "chat.you": "შენ",
  "chat.a11y.channel": "არხი {name}",
  "chat.a11y.group": "ჯგუფი {name}",
  "chat.a11y.muted": "დადუმებული",
  "chat.a11y.pinned": "მიმაგრებული",

  // ---- Chats: start something new ----
  "chat.new.title": "დაიწყე რაღაც ახალი",
  "chat.new.channel": "პირადი არხის შექმნა",
  "chat.new.channel_label": "პირადი არხი",
  "chat.new.channel_desc":
    "ოთახი, სადაც ბმულის მქონე ნებისმიერს შეუძლია შესვლა. შექმენი ერთი, ან შედი გამოგზავნილი ბმულით.",
  "chat.new.group": "პირადი ჯგუფის შექმნა",
  "chat.new.group_label": "პირადი ჯგუფი",
  "chat.new.group_desc":
    "აირჩიე კონკრეტული ადამიანები. მაქსიმუმ 64. ბლუთუზით და, როცა ჩართულია, ინტერნეტით.",
  "chat.new.place": "გადადი ადგილას geohash-ით",
  "chat.new.place_label": "გადადი ადგილას",
  "chat.new.place_desc":
    "გახსენი ნებისმიერი ადგილის მდებარეობის არხი მისი geohash-ით.",
  "chat.new.reach": "მისაწვდომობა",
  "chat.new.reach_internet": "წევრებს წვდება ბლუთუზითა და ინტერნეტით.",
  "chat.new.reach_mesh": "მუშაობს ბლუთუზის რადიუსში, ინტერნეტით არა.",
  "chat.new.reach_internet_desc":
    "წევრებს ინტერნეტითაც წვდება. რელეები ხედავენ, რომ არხი აქტიურია, მაგრამ არასოდეს მის შეტყობინებებს ან იმას, ვინ არის შიგნით.",
  "chat.new.reach_mesh_desc":
    "რჩება ადგილობრივ მეშში. ყველაზე პირადი: არაფერი გადის ბლუთუზის რადიუსიდან.",
  "chat.new.join_link": "პირად არხში შესვლა მოსაწვევი ბმულით",
  "chat.new.back_to_chooser": "არჩევანთან დაბრუნება",
  "chat.new.create_channel": "არხის შექმნა",
  "chat.new.name_required": "ჯერ შეიყვანე არხის სახელი",
  "chat.new.name_taken": "ეს სახელი უკვე დაკავებულია",
  "chat.new.create": "შექმნა",
  "chat.new.e2ee":
    "ბოლომდე დაშიფრული. შეტყობინებების წაკითხვა მხოლოდ წევრებს შეუძლიათ.",
  "chat.new.invite_only":
    "მხოლოდ მოწვევით. შესვლა შეუძლია ყველას, ვისაც ბმულს გაუზიარებ. დანარჩენებისთვის დამალული რჩება, ახლომდებარე კვანძებისთვისაც კი.",
  "chat.new.name_exists": "ამ სახელით არხი უკვე არსებობს.",
  "chat.new.reach_bluetooth_chip": "მხოლოდ ბლუთუზი",
  "chat.new.reach_internet_chip": "ბლუთუზი + ინტერნეტი",
  "chat.new.have_link": "შესვლა მოსაწვევი ბმულით",

  // ---- Chats: join by link ----
  "chat.join.title": "შესვლა ბმულით",
  "chat.join.not_airhop": "ეს Airhop-ის ბმული არ არის.",
  "chat.join.reach_internet": "წევრებს წვდება ბლუთუზითა და ინტერნეტით.",
  "chat.join.reach_mesh": "რჩება ბლუთუზის რადიუსში.",
  "chat.join.contact_card":
    "საკონტაქტო ბარათი. ამატებს ადამიანს შენს კონტაქტებში და ხსნის მიმოწერას.",
  "chat.join.unverified": "ამ ბმულის გადამოწმება ვერ მოხერხდა",
  "chat.join.unverified_body":
    "საკონტაქტო ბარათი საკუთარ გასაღებებს არ ემთხვევა, ამიტომ არ დამატებულა. სთხოვე, ახალი გამოგზავნოს.",
  "chat.join.paste": "ჩასმა ბუფერიდან",
  "chat.join.join": "შესვლა",
  "chat.join.public_channel":
    "საჯარო არხი {name}. წაკითხვა ახლომდებარე ნებისმიერს შეუძლია.",
  "chat.join.private_channel": "პირადი არხი {name}. {reach}",
  "chat.join.dm_with": "პირადი შეტყობინება {name}-თან.",
  "chat.join.joined_as": "შეხვედი როგორც {name}",
  "chat.join.name_clash_body":
    "შენ უკვე სხვა {name}-ში ხარ. არხის სახელები მხოლოდ იარლიყებია, ამიტომ ამ მოწვევამ საკუთარი არხი გახსნა, ის კი, სადაც იყავი, ხელუხლებელი დარჩა.",
  "chat.join.paste_hint":
    "Airhop-ის ბმული airhop://-ით იწყება. ჩასვი აქ, ან შეამოწმე ის, რაც ბმულზე შეხებისას ჩაიწერა.",
  "chat.join.key_note":
    "პირადი არხის მოწვევას გასაღები თან მოაქვს, ამიტომ შესვლა მყისიერია და არავის არაფერი ეკითხება.",
  "chat.join.offline_note":
    "მუშაობს ოფლაინში. ბმული ამ მოწყობილობაზე იკითხება, არხი კი იქამდე წვდება, სადამდეც შემქმნელმა განსაზღვრა.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "ამ უჯრის გახსნა ვერ მოხერხდა. სცადე ცოტა ხანში.",
  "chat.jump.title": "გადადი ადგილას",
  "chat.jump.globe": "აირჩიე გლობუსზე",
  "chat.jump.globe_note":
    "დაატრიალე ნებისმიერ ადგილამდე. მუშაობს ინტერნეტის გარეშე.",
  "chat.jump.saved": "შენახული ადგილები",
  "chat.jump.nearby": "ახლოს",
  "chat.jump.anywhere":
    "გახსენი ნებისმიერი ადგილის საჯარო მდებარეობის არხი, თუნდაც იმისა, სადაც არ ხარ.",
  "chat.jump.geohash_note":
    "შეიყვანე მისი geohash. ყველა, ვისი მდებარეობაც ამ უჯრაში ხვდება, ამ არხს იზიარებს.",
  "chat.jump.teleport_note":
    "შენ გამოჩნდები როგორც შორიდან მოსული, და არა ახლომდებარე. წვდომა მხოლოდ ინტერნეტითაა.",
  "chat.jump.level_cell": "{level} უჯრა",
  "chat.jump.already_here":
    "შენ უკვე აქ ხარ. გადასვლა შენს {name} არხს გახსნის.",
  "chat.jump.dir.n": "ჩ",
  "chat.jump.dir.ne": "ჩა",
  "chat.jump.dir.e": "ა",
  "chat.jump.dir.se": "სა",
  "chat.jump.dir.s": "ს",
  "chat.jump.dir.sw": "სდ",
  "chat.jump.dir.w": "დ",
  "chat.jump.dir.nw": "ჩდ",
  "chat.jump.open_n": "გახსენი უჯრა ჩრდილოეთით",
  "chat.jump.open_ne": "გახსენი უჯრა ჩრდილო-აღმოსავლეთით",
  "chat.jump.open_e": "გახსენი უჯრა აღმოსავლეთით",
  "chat.jump.open_se": "გახსენი უჯრა სამხრეთ-აღმოსავლეთით",
  "chat.jump.open_s": "გახსენი უჯრა სამხრეთით",
  "chat.jump.open_sw": "გახსენი უჯრა სამხრეთ-დასავლეთით",
  "chat.jump.open_w": "გახსენი უჯრა დასავლეთით",
  "chat.jump.open_nw": "გახსენი უჯრა ჩრდილო-დასავლეთით",
  "chat.jump.open_place": "{name}-ის გახსნა",
  "chat.jump.remove_place": "{name}-ის წაშლა შენახული ადგილებიდან",
  "chat.jump.go": "გადასვლა",
  "chat.jump.how":
    "geohash-ის საპოვნელად: გახსენი მდებარეობის არხი > შეეხე მის სახელს > დააკოპირე იქიდან.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "გადაათრიე დასატრიალებლად · მოჭერი მასშტაბისთვის · შეეხე ფოკუსისთვის",
  "chat.globe.zoom_in": "გაადიდე უჯრის ასარჩევად",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell}-ზე გადასვლა",
  "chat.globe.larger": "უფრო დიდი უჯრა",
  "chat.globe.smaller": "უფრო პატარა უჯრა",
  "chat.globe.label": "გლობუსი, ცენტრში {cell}",
  "chat.globe.adjust": "უჯრის ზომის შესაცვლელად გადაფურცლე ზემოთ ან ქვემოთ",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "ყველა წევრს ვერ მივწვდით. სცადე მაშინ, როცა ახლოს იქნებიან.",
  "chat.group.you_were_added": "დაგამატეს {name}-ში.",
  "chat.timer.you_set_1": "ქრობადი შეტყობინებები 1 დღეზე დააყენეთ",
  "chat.timer.you_set_7": "ქრობადი შეტყობინებები 7 დღეზე დააყენეთ",
  "chat.timer.you_set_30": "ქრობადი შეტყობინებები 30 დღეზე დააყენეთ",
  "chat.timer.you_off": "ქრობადი შეტყობინებები გამორთეთ",
  "chat.timer.you_set_local_1":
    "ამ ტელეფონზე ქრობადი შეტყობინებები 1 დღეზე დააყენეთ",
  "chat.timer.you_set_local_7":
    "ამ ტელეფონზე ქრობადი შეტყობინებები 7 დღეზე დააყენეთ",
  "chat.timer.you_set_local_30":
    "ამ ტელეფონზე ქრობადი შეტყობინებები 30 დღეზე დააყენეთ",
  "chat.timer.you_off_local": "ამ ტელეფონზე ქრობადი შეტყობინებები გამორთეთ",
  "chat.timer.peer_set_1": "{name}-მა ქრობადი შეტყობინებები 1 დღეზე დააყენა",
  "chat.timer.peer_set_7": "{name}-მა ქრობადი შეტყობინებები 7 დღეზე დააყენა",
  "chat.timer.peer_set_30": "{name}-მა ქრობადი შეტყობინებები 30 დღეზე დააყენა",
  "chat.timer.peer_off": "{name}-მა ქრობადი შეტყობინებები გამორთო",
  "chat.timer.sheet_shared":
    "ამიერიდან გაგზავნილი შეტყობინებებისთვის, ორივე ტელეფონზე. გამგზავნის ტელეფონზე თითოეულის დრო გაგზავნიდან აითვლება, მეორე ტელეფონზე კი პირველად წაკითხვიდან. ეკრანის ანაბეჭდების აცილება შეუძლებელია.",
  "chat.timer.sheet_pending":
    "დაყენებულია ამ ტელეფონზე. ტაიმერი {name}-ს მიაღწევს, როცა შემდეგ ჯერზე დაუკავშირდებით ერთმანეთს, შემდეგ კი ორივე ტელეფონზე იმოქმედებს.",
  "chat.timer.sheet_bitchat":
    "მხოლოდ ამ ტელეფონზე. {name}-ის აპი საერთო ტაიმერს მხარს არ უჭერს.",
  "chat.timer.sheet_local":
    "ჯერჯერობით მხოლოდ ეს ტელეფონი. თუ {name}-ის აპი საერთო ტაიმერს უჭერს მხარს, ტაიმერი მას მიაღწევს, როცა შემდეგ ჯერზე დაუკავშირდებით ერთმანეთს.",
  "chat.group.invited": "მოგიწვიეს {name}-ში.",
  "chat.group.invited_you": "მოგიწვია {name}-ში",
  "chat.group.decline": "უარყოფა",
  "chat.group.decline_title": "უარვყოთ მოწვევა {name}-ში?",
  "chat.group.decline_body":
    "{name} შენს კონტაქტებში არ არის. დაბლოკე ისიც და მისგან მოწვევებს ან შეტყობინებებს აღარ მიიღებ.",
  "chat.group.decline_block": "უარყოფა და დაბლოკვა",
  "chat.group.you_were_removed":
    "წაგშალეს {name}-იდან. აქ ვეღარ წაიკითხავ და ვეღარ გააგზავნი შეტყობინებებს.",
  "chat.group.removed_you": "წაგშალა {name}-იდან",
  "chat.group.add_failed": "მისი დამატება ვერ მოხერხდა",
  "chat.group.add_failed_body":
    "არაფერი შეცვლილა. ან ახლა მიუწვდომელია, ან ჯგუფი 64-ზეა შევსებული, ან შენ არ ხარ მისი შემქმნელი.",
  "chat.group.remove_failed": "მისი წაშლა ვერ მოხერხდა",
  "chat.group.remove_failed_body":
    "არაფერი შეცვლილა. ვინ არის ჯგუფში, მხოლოდ მის შემქმნელს შეუძლია შეცვალოს.",
  "chat.group.leave_creator_body":
    "დავტოვოთ {name}? ეს ჯგუფი შენ შექმენი, წევრების დამატება და წაშლა კი მხოლოდ შემქმნელს შეუძლია, ამიტომ შენი წასვლის შემდეგ ამას ვეღარავინ შეძლებს. ისტორია ამ მოწყობილობიდან წაიშლება.",
  "chat.group.e2ee":
    "ბოლომდე დაშიფრული. შეტყობინებების წაკითხვა მხოლოდ წევრებს შეუძლიათ.",
  "chat.group.cap":
    "მაქსიმუმ 64 ადამიანი, შენ მიერ არჩეული. მოსაწვევი ბმული არ არსებობს, ამიტომ გადაგზავნილი ბმულით ვერავინ შემოვა.",
  "chat.group.reach":
    "ბლუთუზის დიაპაზონში მყოფი წევრები შეტყობინებებს პირდაპირ იღებენ. დანარჩენები მათ ინტერნეტით იღებენ, როცა ის ჩართულია, ან დიაპაზონში დაბრუნებისთანავე.",
  "chat.group.members_label": "წევრები",
  "chat.group.none_in_range":
    "მიღწევადობის ზონაში არავინაა. ჯგუფის შექმნისას წევრები ახლოს უნდა იყვნენ.",
  "chat.group.create_title": "ჯგუფის შექმნა",
  "chat.group.name_placeholder": "ჯგუფის სახელი",
  "chat.group.create": "შექმნა",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "ადგილობრივი მეში · მხოლოდ ბლუთუზი",
  "chat.scope.mesh_desc":
    "წვდება ბლუთუზის რადიუსში მყოფ მოწყობილობებს (დაახლოებით 10-დან 100 მეტრამდე). ინტერნეტი არ სჭირდება. იდეალურია ადგილზე შეთანხმებისთვის.",
  "chat.scope.block": "კვარტალი · ~100 მ",
  "chat.scope.block_desc":
    "კვარტლის დონის დაფარვა. შეტყობინებები ინტერნეტით გადადის ხიდით, რომ ბლუთუზის რადიუსს გარეთ, მაგრამ ახლოს მყოფმა კვანძებმაც მიიღონ მონაწილეობა.",
  "chat.scope.neighborhood": "უბანი · ~1 კმ",
  "chat.scope.neighborhood_desc":
    "უბნის დონის დაფარვა. რელეების დახმარებით, მთელი უბნის კვანძები მიღწევადია პირდაპირი ბლუთუზ-კავშირის გარეშეც.",
  "chat.scope.city": "ქალაქი · ~10 კმ",
  "chat.scope.city_desc":
    "მთელი ქალაქის არხი. იყენებს მდებარეობით შერჩეულ ინტერნეტ-რელეებს, რომ მთელი აგლომერაციის კვანძებს მიწვდეს.",
  "chat.scope.province": "მხარე ან შტატი · ~100 კმ",
  "chat.scope.province_desc":
    "მხარის ან შტატის დონის დაფარვა. ინტერნეტით გადებული ხიდი ასობით კილომეტრზე რეგიონულ მისაწვდომობას იძლევა.",
  "chat.scope.country": "ქვეყანა ან რეგიონი · ~1000 კმ",
  "chat.scope.country_desc":
    "მთელი ქვეყნის დაფარვა. რეგიონში მყოფ ნებისმიერ Airhop-ის ან bitchat-ის მომხმარებელს შეუძლია შემოსვლა და შეტყობინებების წაკითხვა.",
  "chat.transport.bluetooth": "მხოლოდ ბლუთუზი",
  "chat.transport.both": "ბლუთუზი + ინტერნეტი",
  "chat.transport.internet": "მხოლოდ ინტერნეტი",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "ბრძანება /{cmd}: {hint}",
  "chat.cmd.hug_hint": "გაუგზავნე თბილი ჩახუტება",
  "chat.cmd.slap_hint": "გააწანწკარე დიდი კალმახით",
  "chat.cmd.emote_needs_target": "მიუთითეთ ვის, მაგალითად /{command} @სახელი",
  "chat.status.sending": "იგზავნება…",
  "chat.status.undo_send": "გაგზავნის გაუქმება",
  "chat.status.undo": "გაუქმება",
  "chat.status.sent": "გაგზავნილია",
  "chat.status.received": "მიღებულია",
  "chat.status.failed": "ვერ მოხერხდა",
  "chat.status.canceled": "გაუქმებულია",
  "chat.status.waiting": "ელოდება",
  "chat.status.sending_short": "იგზავნება",
  "chat.status.receiving": "მიიღება",
  "chat.thread.not_available": "აქ მიუწვდომელია",
  "chat.thread.relay_no_media":
    "სარელეო კვანძი შეტყობინებებს გადასცემს, მაგრამ დანართებსა და ხმოვან შეტყობინებებს არ ხსნის.",
  "chat.thread.private_channel": "პირადი არხი",
  "chat.thread.location_channel": "მდებარეობის არხი",
  "chat.thread.public_channel": "საჯარო არხი",
  "chat.thread.notices": "ამ არხის განცხადებები",
  "chat.thread.invite": "მოიწვიე ვინმე ამ არხში",
  "chat.thread.location_off":
    "მდებარეობა გამორთულია · წვდება მხოლოდ ახლომდებარე ადამიანებს",
  "chat.thread.not_in_range":
    "ახლოს არ არის. მიწოდება ინტერნეტით მიმდინარეობს.",
  "chat.thread.not_nearby":
    "ახლოს არ არის. მივიტანთ, როცა რადიუსში დაბრუნდება ან ონლაინ გამოჩნდება.",
  "chat.thread.no_keys":
    "იმისთვის, რომ მისწერო, ბლუთუზის რადიუსში უნდა იყო, ან მისი კოდი უნდა დაასკანერო.",
  "chat.geo.card_received":
    "{name}-მა თავისი კონტაქტი გაგიზიარა. გაუზიარე შენიც, რომ საუბარი გააგრძელოთ მას შემდეგაც, რაც ერთ-ერთი ადგილს შეიცვლის.",
  "chat.geo.exchange_complete":
    "კონტაქტები გაცვლილია. ახლა ერთმანეთს ნებისმიერი ადგილიდან მისწვდებით.",
  "chat.geo.keep_person": "შეინახე ეს ადამიანი",
  "chat.geo.keep_person_desc":
    "გაუზიარე შენი კონტაქტი, რომ საუბარი გააგრძელოთ მას შემდეგაც, რაც ერთ-ერთი ადგილს შეიცვლის. ის შენს მუდმივ ვინაობას გაიგებს.",
  "chat.geo.card_sent": "გაზიარებულია · ელოდება მისას",
  "chat.thread.left_cell":
    "შენ ეს ზონა დატოვე, ამიტომ აქ ვერ მოგწვდება. გაცვალეთ კოდები, რომ საუბარი ნებისმიერ ადგილას გააგრძელოთ.",
  "chat.thread.no_route":
    "ახლა ვერ მივწვდებით. შეტყობინება გაიგზავნება, როგორც კი გზა გაჩნდება.",
  "chat.thread.empty": "ჯერ შეტყობინებები არ არის",
  "chat.thread.empty_desc": "დაიწყე დაშიფრული საუბარი.",
  "chat.thread.jump_latest": "უახლეს შეტყობინებაზე გადასვლა",
  "chat.thread.nostr_key": "Nostr-ის საჯარო გასაღები",
  "chat.thread.in_range": "მიღწევადია",
  "chat.voice.not_recorded": "ხმოვანი ჩანაწერი არ ჩაიწერა",
  "chat.thread.message": "შეტყობინება",
  "chat.thread.message_placeholder": "შეტყობინება…",
  "chat.thread.length_full": "შეტყობინება სავსეა",
  "chat.thread.waiting_for": "{name}-ის დაბრუნებას ელოდება · {percent}",
  "chat.transfer.progress": "{done} / {total}",
  "chat.transfer.speed": "{size}/წმ",
  "chat.transfer.left": "დარჩა {time}",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "კვანძი",
  "chat.thread.cancel_transfer": "{name}-ის გაუქმება",
  "chat.thread.hide_transfer": "პროგრესის დამალვა",
  "chat.thread.hide_transfer_hint": "ფაილი მაინც მოვა",
  "chat.thread.bridged": "ხიდით გადავიდა",
  "chat.thread.invite_body":
    "შემომიერთდი {channel}-ში Airhop-ზე — პირადი მეშ-შეტყობინებები, უპირველესად ოფლაინისთვის.",
  "chat.thread.view_info": "{name}-ის ინფორმაციის ნახვა",
  "chat.board.urgent_one": "სასწრაფო განცხადება {author}-ისგან · {content}",
  "chat.board.urgent_one_anon": "სასწრაფო განცხადება · {content}",
  "chat.thread.say_something": "თქვი რამე {channel}-ში.",
  "chat.thread.unconfirmed_since": "{date}-იდან მიწოდება არ დადასტურებულა",
  "chat.thread.no_reach": "ახლოს კვანძები არ არის · ეს ჯერ არავის მიუღია",
  "chat.thread.channel_needs_internet":
    "ინტერნეტი გამორთულია · ეს არხი მხოლოდ ბლუთუზის რადიუსში მყოფებს წვდება",
  "chat.thread.cell_needs_internet":
    "ინტერნეტი გამორთულია · ამ უჯრასთან წვდომა მხოლოდ ინტერნეტითაა",
  "chat.thread.geo_dm_needs_internet":
    "ინტერნეტი გამორთულია · ეს საუბარი მხოლოდ ინტერნეტით მიდის",
  "chat.thread.via_gateway":
    "ინტერნეტი გამორთულია · ახლომდებარე მოწყობილობა ამას შენს ნაცვლად ონლაინში გაიტანს",
  "chat.thread.group_queued":
    "ამ ჯგუფიდან ჯერ არავინაა ახლოს. მიაღწევს, როცა იქნებიან.",
  "chat.thread.no_group_key":
    "შენ ამ ჯგუფში აღარ ხარ, ამიტომ ამის გაგზავნა შეუძლებელია",
  "chat.thread.no_reach_offline":
    "ინტერნეტი გამორთულია და ახლოს კვანძებიც არ არის · ეს ჯერ არავის მიუღია",
  "chat.thread.mention": "{name}-ის მოხსენიება",
  "chat.thread.someone_talking": "{hold}. {name} საუბრობს.",
  "chat.thread.attach_note":
    "ვიდეოები და ფაილები მხოლოდ Bluetooth-ის დიაპაზონში იგზავნება. ფოტოები და ხმოვანი ჩანაწერები, სანამ ონლაინ ხარ, ინტერნეტ კონტაქტებსაც აღწევს.",
  "chat.thread.media_securing":
    "ჯერ მასთან დაშიფრული კავშირი მზადდება. სცადე ცოტა ხანში.",
  "chat.thread.media_unsupported":
    "მისი აპლიკაცია ვერ იღებს დაშიფრულ ფოტოებსა და ხმოვან ჩანაწერებს, ამიტომ ეს არ გაიგზავნა.",
  "chat.thread.media_tor":
    "სანამ Tor ჩართულია, ფოტოები და ხმოვანი ჩანაწერები ინტერნეტით ვერ გაიგზავნება.",
  "chat.thread.message_peer": "მისწერე {name}-ს",
  "chat.thread.send": "შეტყობინების გაგზავნა",
  "chat.thread.group": "ჯგუფი",
  "chat.bridge.nearby_only":
    "მხოლოდ ახლოს: დატოვე ეს შეტყობინება მეშ-ხიდის გარეთ",
  "chat.bridge.nearby_label": "მხოლოდ ახლოს · რჩება ბლუთუზზე",
  "chat.bridge.bridging_label":
    "ხიდი ახლომდებარე ზონებთან · შეეხე მხოლოდ ახლოსთვის",
  "chat.screenshot.you_took": "ეკრანის სურათი გადაიღე",
  "chat.screenshot.you_took_private":
    "ეკრანის სურათი გადაიღე · არავის შეუტყვია",
  "chat.screenshot.peer_took": "{name}-მა ეკრანის სურათი გადაიღო",
  "chat.screenshot.notified_dm":
    "{name}-ს ეცნობა, რომ ამ საუბრის ეკრანის სურათი გადაიღე.",
  "chat.screenshot.notified":
    "ამ არხში ყველას ეცნობა, რომ ეკრანის სურათი გადაიღე.",
  "chat.screenshot.not_notified":
    "არავის ეცნობა. ეს არხი საჯაროა, ამიტომ ეკრანის სურათის გამოცხადება იმას დააფიქსირებდა, რომ აქ იყავი.",
  "chat.thread.error": "შეცდომა",
  "chat.thread.go_back": "უკან",
  "chat.bubble.via_bridge": "მეშ-ხიდით",
  "chat.bubble.view_profile": "{name}-ის პროფილის ნახვა",
  "chat.bubble.forwarded": "გადაგზავნილი",
  "chat.bubble.attachment": "დანართი",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "შეეხე ორჯერ და დააკავე დამატებითი პარამეტრებისთვის",
  "chat.bubble.more_options": "დამატებითი პარამეტრები",
  "chat.bubble.open_link": "ბმულის გახსნა: {link}",
  "chat.bubble.link_confirm_body":
    "გაიხსნება შენს ბრაუზერში, Airhop-ის გარეთ. საიტი შენს IP მისამართს დაინახავს.",
  "chat.bubble.link_confirm_open": "გახსნა",
  "chat.bubble.status_delivered": "მიწოდებულია",
  "chat.bubble.status_read": "წაკითხულია",
  "chat.bubble.failed_retry": "გაგზავნა ვერ მოხერხდა. შეეხე ხელახლა საცდელად.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "შეტყობინების ინფორმაცია",
  "chat.info.delivered_to": "მიწოდებულია {name}-ს",
  "chat.info.read_by": "წაიკითხა {name}-მა",
  "chat.info.group_reach_desc": "ახლა მიღწევადია, და არა მიწოდების დადასტურება",
  "chat.info.group_alone": "სხვა წევრები არ არიან",
  "chat.info.today_at": "დღეს {time}",
  "chat.info.sending": "იგზავნება…",
  "chat.info.failed": "გაგზავნა ვერ მოხერხდა",
  "chat.info.courier": "მეგობარმა წაიღო",
  "chat.info.sent": "გაგზავნილია",
  "chat.info.queued": "ელოდება გაგზავნას",
  "chat.info.waiting": "ელოდება…",
  "chat.action.info": "შეტყობინების ინფორმაცია",
  "chat.action.save_photos": "ფოტოებში შენახვა",
  "chat.action.save_copy": "ასლის შენახვა",
  "chat.action.forward": "გადაგზავნა",
  "chat.action.select": "არჩევა",
  "chat.select.cancel": "არჩევის გაუქმება",
  "chat.action.reply": "პასუხი",
  "chat.action.react": "რეაქცია {emoji}-ით",
  "chat.reply.replying_to": "პასუხი {name}-ს",
  "chat.reply.cancel": "პასუხის გაუქმება",
  "chat.reply.a11y": "პასუხი {name}-ს ({snippet}): {body}",
  "chat.reply.show_quoted": "ციტირებული შეტყობინების ჩვენება",
  "chat.reaction.chip": "რეაქცია {emoji}",
  "chat.preview.reaction": "რეაგირა {emoji}-ით",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "გაზიარებულია bitchat-იდან. Airhop ვერ გახსნის მას.",
  "chat.remote_media.tap_load": "შეეხე ჩასატვირთად",
  "chat.remote_media.loading": "იტვირთება…",
  "chat.remote_media.failed": "ჩატვირთვა ვერ მოხერხდა. შეეხე ხელახლა საცდელად.",
  "chat.remote_media.internet_off": "ინტერნეტი გამორთულია",
  "chat.remote_media.tor_paused": "შეჩერებულია, სანამ Tor ჩართულია",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "კამერა",
  "chat.attach.camera_desc": "გადაიღე ფოტო ან ვიდეო",
  "chat.attach.camera_desc_photo": "ფოტოს გადაღება",
  "chat.attach.video": "ვიდეოს ჩაწერა",
  "chat.attach.video_desc": "მოკლე კლიპის ჩაწერა",
  "chat.attach.library": "ფოტოების ბიბლიოთეკა",
  "chat.attach.library_desc": "აირჩიე შენი ბიბლიოთეკიდან",
  "chat.attach.document": "დოკუმენტი",
  "chat.attach.document_desc": "გააგზავნე ნებისმიერი ფაილი ან PDF",
  "chat.attach.voice": "ხმოვანი ჩანაწერი",
  "chat.attach.voice_desc": "ჩაწერე და გააგზავნე ხმოვანი ჩანაწერი",
  "chat.attach.ecash": "ecash-ის გაგზავნა",
  "chat.attach.ecash_desc": "გააგზავნე Cashu sat-ები შენი საფულიდან",
  "chat.attach.location": "მდებარეობა",
  "chat.attach.location_desc": "გააგზავნე, სად ხარ ახლა",
  "chat.attach.live": "პირდაპირ ეთერში გასვლა",
  "chat.attach.live_desc": "გაუზიარე კამერა ახლომყოფებს",
  "chat.attach.title": "მიმაგრება",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "მდებარეობა გაზიარებულია",
  "chat.location.received_summary": "გააზიარა თავისი მდებარეობა",
  "chat.location.title": "მდებარეობა",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "რუკებში გახსნა",
  "chat.location.no_forward": "მდებარეობები არ გადაიგზავნება",
  "chat.location.no_forward_body":
    "მდებარეობა ერთ ადამიანს ეგზავნება. თუ გინდა, სხვასაც ჰქონდეს, გააზიარე შენი.",
  "chat.location.no_fix": "დაუშვი მდებარეობა, რომ ნახო, რამდენად შორსაა ეს",
  "chat.location.send_title": "შენი მდებარეობის გაგზავნა",
  "chat.location.send_body":
    "{name} ერთ წერტილს დაინახავს: სად ხარ ახლა. ის განუწყვეტლივ არ განახლდება.",
  "chat.location.send": "მდებარეობის გაგზავნა",
  "chat.location.finding": "შენი მდებარეობის ძებნა…",
  "chat.location.no_location": "შენი მდებარეობის მიღება ვერ მოხერხდა",
  "chat.location.no_location_body":
    "დაუშვი მდებარეობასთან წვდომა და დარწმუნდი, რომ მდებარეობის სერვისები ჩართულია, შემდეგ კი სცადე ხელახლა.",
  "chat.location.not_delivered": "შენი მდებარეობის გაგზავნა ვერ მოხერხდა",
  "chat.location.not_delivered_body":
    "მდებარეობა მხოლოდ მაშინ ღირს გასაგზავნად, სანამ მიმდინარეა, ამიტომ რიგში არ ჩერდება. სცადე, როცა {name} მიღწევადი იქნება.",
  "chat.location.direction.n": "ჩრდილოეთით",
  "chat.location.direction.ne": "ჩრდილო-აღმოსავლეთით",
  "chat.location.direction.e": "აღმოსავლეთით",
  "chat.location.direction.se": "სამხრეთ-აღმოსავლეთით",
  "chat.location.direction.s": "სამხრეთით",
  "chat.location.direction.sw": "სამხრეთ-დასავლეთით",
  "chat.location.direction.w": "დასავლეთით",
  "chat.location.direction.nw": "ჩრდილო-დასავლეთით",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "ზარი გაიგზავნა",
  "chat.ring.received_summary": "შენ დაგირეკა",
  "chat.ring.alert.title": "{sender} გირეკავს",
  "chat.ring.alert.body": "შეამოწმე შენი შეტყობინებები",
  "chat.ring.alert.open": "გახსნა",
  "chat.ring.alert.snooze": "1 საათით გადადება",
  "chat.ring.sent_snoozed": "ზარი გაიგზავნა · გადადებულია",
  "chat.ring.sent_too_soon": "ზარი გაიგზავნა · ძალიან ადრე",
  "chat.ring.sent_not_allowed": "ზარი გაიგზავნა · არ არის დაშვებული",
  "chat.attach.send_anyway": "მაინც გაგზავნა",
  "chat.attach.bitchat_too_big": "ეს შეიძლება ვერ მივიდეს",
  "chat.attach.bitchat_too_big_body":
    "{name} bitchat-ზეა, რომელიც დიდ ფაილს შუა გზაზე ანებებს თავს. დაახლოებით 350 KiB-ზე ნაკლები საიმედოა. Airhop-ის კონტაქტისთვის გაგზავნას ასეთი ზღვარი არ აქვს.",
  "chat.attach.bitchat_unopenable": "მან შეიძლება ეს ვერ გახსნას",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat-ზეა, რომელიც ფოტოებსა და ხმოვან ჩანაწერებს აჩვენებს, დანარჩენ ყველაფერს კი ისეთ ფაილად ასახელებს, რომელსაც ვერ ხსნის. მივა, უბრალოდ შეიძლება ვერ ნახოს.",
  "chat.attach.file": "ფაილის მიმაგრება",
  "chat.attach.unavailable": "აქ დანართები მიუწვდომელია",
  "chat.attach.not_sent": "დანართი არ გაიგზავნა",
  "chat.attach.empty_file": "ეს ფაილი ცარიელია, ამიტომ გასაგზავნი არაფერია.",
  "chat.attach.read_failed":
    "ამ ფაილის წაკითხვისას რაღაც შეცდომა მოხდა. სცადე სხვა.",
  "chat.attach.caption": "დაამატე წარწერა…",
  "chat.attach.send": "დანართის გაგზავნა",
  "chat.attach.generic": "დანართი",
  "chat.video_prep.preparing": "ვიდეო მზადდება",
  "chat.video_prep.retrying": "კიდევ უფრო მცირდება",
  "chat.video_prep.waiting": "ვიდეო მომზადებას ელოდება",
  "chat.video_prep.cancel": "ამ ვიდეოს მომზადების შეწყვეტა",
  "chat.video_prep.too_large":
    "ამ ვიდეოს გასაგზავნად საკმარისად შემცირება ვერ მოხერხდა.",
  "chat.video_prep.unreadable": "ამ ვიდეოს გახსნა ვერ მოხერხდა. სცადე სხვა.",
  "chat.video_prep.failed":
    "ამ ვიდეოს მომზადებისას რაღაც შეცდომა მოხდა. სცადე ხელახლა.",
  "chat.video_prep.interrupted":
    "Airhop-იდან გახვედი, სანამ ვიდეო მზად იქნებოდა. სცადე ხელახლა გაგზავნა.",
  "chat.trim.play": "გადახედვის დაკვრა",
  "chat.trim.pause": "გადახედვის დაპაუზება",
  "chat.trim.start": "კლიპის დასაწყისი",
  "chat.trim.end": "კლიპის დასასრული",
  "chat.media.view_full": "ფოტოს ნახვა სრულ ეკრანზე",
  "chat.media.gone_photo": "ფოტო ამ მოწყობილობაზე არ არის",
  "chat.media.gone_video": "ვიდეო ამ მოწყობილობაზე არ არის",
  "chat.media.gone_voice": "ხმოვანი ჩანაწერი ამ მოწყობილობაზე არ არის",
  "chat.media.gone_file": "ფაილი ამ მოწყობილობაზე არ არის",
  "chat.media.gone_note": "წაიშალა ამ ტელეფონიდან ან ძველიდან არ გადმოტანილა",
  "chat.media.ask_resend": "ხელახლა თხოვნა",
  "chat.media.resend_draft": "შეგიძლია ის {kind} ხელახლა გამომიგზავნო?",
  "chat.media.kind_photo": "ფოტო",
  "chat.media.kind_video": "ვიდეო",
  "chat.media.kind_voice": "ხმოვანი ჩანაწერი",
  "chat.media.kind_file": "ფაილი",
  "chat.media.pause_voice": "ხმოვანი ჩანაწერის პაუზა",
  "chat.media.play_voice": "ხმოვანი ჩანაწერის დაკვრა",
  "chat.media.pause_video": "ვიდეოს პაუზა",
  "chat.media.play_video": "ვიდეოს დაკვრა",
  "chat.media.voice_back": "5 წამით უკან",
  "chat.media.voice_forward": "5 წამით წინ",
  "chat.media.image": "სურათი",
  "chat.media.tap_load_photo": "შეეხე ფოტოს ჩასატვირთად",
  "chat.media.tap_load_voice": "შეეხე ხმოვანი ჩანაწერის ჩასატვირთად",
  "chat.media.open_document": "{name}-ის გახსნა",
  "chat.media.document": "დოკუმენტი",
  "chat.media.tap_load_video": "შეეხე ვიდეოს ჩასატვირთად",
  "chat.media.video": "ვიდეო",
  "chat.media.photo": "ფოტო",
  "chat.media.close_photo": "ფოტოს დახურვა",
  "chat.media.save_photo": "ფოტოს შენახვა შენს ფოტოებში",
  "chat.media.share_photo": "ფოტოს გაზიარება",
  "chat.media.saved_videos": "შენახულია შენს ვიდეოებში",
  "chat.media.saved_photos": "შენახულია შენს ფოტოებში",
  "chat.media.not_saved": "არ შენახულა",
  "chat.media.cant_open": "ფაილის გახსნა შეუძლებელია",
  "chat.media.no_app":
    "ამ მოწყობილობაზე არ არის აპლიკაცია, რომელიც ამ ფაილს გახსნის ან გააზიარებს.",
  "chat.media.open_failed":
    "ფაილის გახსნა ვერ მოხერხდა. შესაძლოა ქეშიდან წაშლილია.",
  "media.blocked.nostr_only":
    "ამ ადამიანს მხოლოდ რელეს მეშვეობით იცნობ. ხელმისაწვდომია მხოლოდ ტექსტი. ფოტოებს, ფაილებსა და ხმოვან ჩანაწერებს ბლუთუზი სჭირდება.",
  "media.blocked.private_channel":
    "მაუწყებლობის დანართი ხელმოწერილია, მაგრამ არა დაშიფრული, ამიტომ პირად არხში მისი გაგზავნა მას ღიად დატოვებდა, მაშინ როცა აქაური ტექსტი დაშიფრული რჩება.",
  "media.blocked.private_group":
    "მაუწყებლობის დანართი ხელმოწერილია, მაგრამ არა დაშიფრული, ამიტომ პირად ჯგუფში მისი გაგზავნა მას ღიად დატოვებდა, მაშინ როცა აქაური ტექსტი დაშიფრული რჩება.",
  "media.blocked.group_voice":
    "პირდაპირი ხმა აღწევს ჯგუფის წევრებს Bluetooth-ის დიაპაზონში. ახლა ამ ჯგუფიდან დიაპაზონში არავინაა. ჯგუფისთვის ხმოვან ჩანაწერს ინტერნეტი სჭირდება.",
  "media.blocked.group_voice_tor":
    "პირდაპირი ხმა აღწევს ჯგუფის წევრებს Bluetooth-ის დიაპაზონში. ახლა ამ ჯგუფიდან დიაპაზონში არავინაა. სანამ Tor ჩართულია, ხმოვანი ჩანაწერი ინტერნეტით ვერ გაიგზავნება.",
  "media.blocked.group_voice_off":
    "ჯგუფში საუბარი პირდაპირ ხმას იყენებს, რომელიც გამორთულია. ჩართეთ ის პარამეტრებში, რომ Bluetooth-ის დიაპაზონში მყოფ წევრებს მიაღწიოთ.",
  "media.blocked.location_channel":
    "მდებარეობის არხი ადამიანებს ინტერნეტით წვდება, ფოტოები, ფაილები და ხმოვანი ჩანაწერები კი ბლუთუზით მოძრაობს, ამიტომ ისინი ვერასოდეს მიაღწევდნენ.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "აქ ხმოვანი ჩანაწერები მიუწვდომელია",
  "chat.voice.hold_live": "დააკავე პირდაპირ სასაუბროდ",
  "chat.voice.hold_record": "დააკავე ხმოვანი ჩანაწერის ჩასაწერად",
  "chat.voice.cancel_recording": "ჩაწერის გაუქმება",
  "chat.voice.slide_cancel": "გადაასრიალე გასაუქმებლად",
  "chat.voice.release_cancel": "გაუშვი გასაუქმებლად",
  "chat.voice.a11y_toggle": "შეეხე ორჯერ საუბრის დასაწყებად ან შესაწყვეტად.",
  "chat.voice.limit_reached": "ორწუთიან ზღვარს მიაღწიე, გაუშვი გასაგზავნად",
  "chat.voice.limit_sent": "ორწუთიან ზღვარს მიაღწიე, ჩანაწერი გაიგზავნა",
  "chat.voice.stop_send": "ჩაწერის შეწყვეტა და გაგზავნა",
  "chat.video_note.hold": "ვიდეოჩანაწერისთვის ხანგრძლივად დააჭირეთ",
  "chat.video_note.a11y_toggle":
    "ჩაწერის დასაწყებად ან შესაჩერებლად ორჯერ შეეხეთ.",
  "chat.video_note.not_recorded": "ვიდეოჩანაწერი არ ჩაიწერა",
  "chat.video_note.limit_sent": "დრო ამოიწურა, ვიდეოჩანაწერი გაიგზავნა",
  "chat.video_note.a11y": "ვიდეოჩანაწერი, ხმისთვის ორჯერ შეეხეთ",
  "chat.video_note.sound_on": "ხმის ჩართვა",
  "chat.video_note.sound_off": "ხმის გამორთვა",
  "chat.live_video.preview": "პირდაპირი ვიდეო",
  "chat.live_video.badge": "ეთერში",
  "chat.live_video.reconnecting": "ხელახლა დაკავშირება…",
  "chat.live_video.a11y": "{name} პირდაპირ ეთერშია. ორჯერ შეეხე სანახავად.",
  "chat.live_video.live_from": "{name} პირდაპირ ეთერშია",
  "chat.live_video.sound": "ხმა",
  "chat.live_video.ended": "ეთერი დასრულდა",
  "chat.live_video.title": "პირდაპირი ვიდეო",
  "chat.live_video.go_live": "ეთერში გასვლა",
  "chat.live_video.end": "დასრულება",
  "chat.live_video.ending": "სრულდება…",
  "chat.live_video.end_title": "დავასრულოთ პირდაპირი ვიდეო?",
  "chat.live_video.end_body":
    "დასრულებისას ჩანაწერი ამ ჩატში რჩება. გაუქმებისას ყველა მაყურებელს ეთხოვება მისი წაშლა.",
  "chat.live_video.discard": "გაუქმება",
  "chat.live_video.keep": "გაგრძელება",
  "chat.live_video.audience_room":
    "ბლუთუზის დიაპაზონში მყოფ ყველას შეუძლია ყურება.",
  "chat.live_video.audience_dm": "მხოლოდ {name}-ს შეუძლია ყურება.",
  "chat.live_video.nobody": "ახლა დიაპაზონში საყურებლად არავინაა.",
  "chat.live_video.quality_low": "დაბალი",
  "chat.live_video.quality_medium": "საშუალო",
  "chat.live_video.quality_high": "მაღალი",
  "chat.live_video.quality_low_hint":
    "ბლუთუზით აღწევს რამდენიმე ნახტომით დაშორებულ ადამიანებს",
  "chat.live_video.quality_medium_hint":
    "უფრო მკაფიო, მაყურებლებისთვის Wi-Fi Aware-ით ან იმავე Wi-Fi-ში",
  "chat.live_video.quality_high_hint":
    "ყველაზე მკაფიო, მაყურებლებისთვის Wi-Fi Aware-ით ან იმავე Wi-Fi-ში",
  "chat.live_video.quality_needs_wifi": "საჭიროა ახლოს Wi-Fi",
  "chat.live_video.quality_bluetooth_note":
    "საშუალოს და მაღალს ახლოს Wi-Fi სჭირდება",
  "chat.live_video.signal_good": "ასწრებს",
  "chat.live_video.signal_weak": "ჩამორჩება",
  "chat.live_video.signal_poor":
    "ვიდეოსთვის ზედმეტად ნელია, იგზავნება მხოლოდ ხმა",
  "chat.live_video.mic": "მიკროფონი",
  "chat.live_video.no_sound": "ხმის გარეშე",
  "chat.live_video.flip": "კამერის შეცვლა",
  "chat.live_video.camera_lost": "კამერა გაჩერდა, ამიტომ ეთერი დასრულდა",
  "chat.live_video.failed": "ეთერში გასვლა ვერ მოხერხდა",
  "chat.live_video.kept_here":
    "ფაილად გასაგზავნად ზედმეტად გრძელია. ყველა მაყურებელს საკუთარი ასლი რჩება.",
  "chat.voice.lift_lock": "გადაასრიალე ზემოთ ხელის აშვებით ჩასაწერად",
  "chat.voice.live_speaking": "{name} საუბრობს",
  "chat.voice.live_ended": "დასრულდა",
  "chat.voice.live_stopped": "ხმოვანი ეთერი დასრულდა",
  "voice.unavailable": "პირდაპირი ხმა მიუწვდომელია",
  "voice.recording_stopped": "ჩაწერა შეწყდა",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "კამერასთან წვდომა",
  "chat.perm.camera_purpose": "გადაიღო ფოტო გასაგზავნად",
  "chat.perm.photo_label": "ფოტოებთან წვდომა",
  "chat.perm.photo_purpose": "აირჩიო ფოტო ან ვიდეო გასაგზავნად",
  "chat.perm.photo_save_purpose": "შეინახო ეს შენს ფოტოებში",
  "chat.perm.mic_label": "მიკროფონთან წვდომა",
  "chat.perm.mic_live_purpose": "ესაუბრო ახლომდებარე ადამიანებს",
  "chat.perm.mic_note_purpose": "ჩაწერო ხმოვანი ჩანაწერი",
  "chat.perm.video_note_purpose": "ვიდეოჩანაწერის გასაკეთებლად",
  "chat.perm.live_video_purpose": "პირდაპირ ეთერში გასასვლელად",
  "chat.perm.recording_stopped": "ჩაწერა შეწყდა",
  "chat.perm.record_failed":
    "ჩაწერის დაწყება ვერ მოხერხდა. შეამოწმე მიკროფონის ნებართვები.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "მიღებულია",
  "chat.ecash.reclaimed": "დაბრუნებულია",
  "chat.ecash.locked": "სხვაზეა დაკეტილი",
  "chat.ecash.claiming": "მიიღება…",
  "chat.ecash.claim": "მიღება",
  "chat.ecash.claim_amount": "{amount} {unit}-ის მიღება",
  "chat.ecash.already_claimed": "უკვე მიღებულია",
  "chat.ecash.already_claimed_body":
    "ამ ტოკენის მთელი შიგთავსი უკვე შენს საფულეშია, ამიტომ არაფერი დამატებულა.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc": "გადაეცა მეშს, რომ შეძლებისდაგვარად მიიტანოს",
  "chat.info.queued_desc": "ინახება ამ ტელეფონზე, სანამ მისკენ გზა გაჩნდება",
  "chat.info.reclaimed": "დაბრუნებულია",
  "chat.info.reclaimed_desc":
    "ეს გადახდა შენს საფულეში დაიბრუნე, ამიტომ ის არ მიიტანება",
  "chat.info.about": "შესახებ",
  "chat.info.group_desc":
    "პირადი ჯგუფი. მისი წაკითხვა მხოლოდ მის წევრებს შეუძლიათ, ბლუთუზით თუ ინტერნეტით.",
  "chat.info.teleported_desc":
    "ამ geohash უჯრის საჯარო მდებარეობის არხი. უჯრაში მყოფი ნებისმიერი, Airhop-ზე თუ bitchat-ზე, მას ინტერნეტით იზიარებს. შენ შორიდან ხარ მოსული, ფიზიკურად აქ არ ხარ.",
  "chat.info.custom_desc":
    "მორგებული არხი. ნებისმიერს, ვინც სახელს იცის, შეუძლია შემოვიდეს ნებისმიერი Airhop-ის ან bitchat-ის მოწყობილობიდან.",
  "chat.info.private_e2ee": "პირადი · ბოლომდე დაშიფრული",
  "chat.info.public_plain": "საჯარო · დაუშიფრავი",
  "chat.info.teleport_privacy":
    "ადგილი, სადაც შორიდან გადახვედი. ის ამ უჯრაში ყველას წვდება ინტერნეტით, და ბლუთუზის რადიუსში არავის.",
  "chat.info.location_off_privacy":
    "მდებარეობა გამორთულია, ამიტომ ეს არხი ახლომდებარე მოწყობილობებს მხოლოდ ბლუთუზით წვდება. ჩართე მდებარეობა, რომ მის ზონის უჯრას ინტერნეტით მისწვდე.",
  "chat.info.invite_privacy":
    "წაკითხვა მხოლოდ იმათ შეუძლიათ, ვისაც ბმულით მოიწვევ. დანარჩენებისთვის დამალული რჩება, ახლომდებარე კვანძებისთვისაც კი.",
  "chat.info.public_privacy":
    "ნებისმიერს, ვინც შემოვა, ყველა შეტყობინების წაკითხვა შეუძლია. პირადი საუბრისთვის გამოიყენე პირადი შეტყობინება; ისინი ბოლომდე დაშიფრულია.",
  "chat.info.remove_member": "წევრის წაშლა",
  "chat.info.remove_member_body":
    "წავშალოთ {name} ჯგუფიდან? ჯგუფის გასაღები შეიცვლება, ამიტომ ის ახალ შეტყობინებებს ვეღარ წაიკითხავს.",
  "chat.info.message_member": "მისწერე {name}-ს",
  "chat.info.remove_member_a11y": "{name}-ის წაშლა",
  "chat.info.no_addable":
    "დასამატებელი მიღწევადი კვანძები არ არის. წევრები ახლოს უნდა იყვნენ.",
  "chat.info.teleported_tag": "{level}  ·  შორიდან",
  "chat.info.active": "აქტიური",
  "chat.info.members": "წევრები",
  "chat.info.bookmark": "ამ ადგილის შენახვა",
  "chat.info.remove_bookmark": "შენახულებიდან წაშლა",
  "chat.info.default_notice":
    "ნაგულისხმევი არხების დატოვება შეუძლებელია. ისინი Airhop-ის მეშ-პროტოკოლის ნაწილია.",
  "chat.info.custom_channel": "მორგებული არხი",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash-ის კოპირება",
  "chat.info.relays": "რელეები",
  "chat.info.show_relays": "აჩვენე რელეები, რომლებიც ამ არხს ატარებენ",
  "chat.info.relay_custom": "მორგებული",
  "chat.info.relays_none": "არცერთი. ეს უჯრა ახლა მხოლოდ ბლუთუზზეა.",
  "chat.info.search_members": "წევრების ძებნა",
  "chat.info.search_members_placeholder": "წევრების ძებნა…",
  "chat.info.teleported": "შორიდან",
  "chat.info.creator": "შემქმნელი",
  "chat.info.no_matches": "დამთხვევა არ არის",
  "chat.info.no_one_here": "აქ ჯერ არავინაა",
  "chat.info.add_members": "წევრების დამატება",
  "chat.info.add_selected": "არჩეული წევრების დამატება",
  "chat.info.add": "დამატება",
  "chat.info.leave_group": "ჯგუფის დატოვება",
  "chat.info.leave_channel": "არხის დატოვება",
  "chat.info.leave": "დატოვება",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "მიმოწერა {date}-იდან",
  "chat.contact.verified_since": "გადამოწმებულია {date}-იდან",
  "chat.contact.anonymous": "ანონიმური",
  "chat.contact.anonymous_desc":
    "geohash-ფსევდონიმი, რომელსაც გადასამოწმებელი მუდმივი ვინაობა არ აქვს",
  "chat.contact.verified": "გადამოწმებულია",
  "chat.contact.verified_desc": "მისი QR კოდი დაასკანერე",
  "chat.contact.verified_desc_compared": "მასთან კოდები შეადარე",
  "chat.contact.not_verified": "გადამოწმებული არ არის",
  "chat.contact.not_verified_desc":
    "დაასკანერე მისი კოდი, ან შეადარეთ ერთი ზარის დროს, რომ დარწმუნდე, რომ ეს ნამდვილად ისაა",
  "chat.contact.e2ee": "ბოლომდე დაშიფრული",
  "chat.contact.e2ee_nostr":
    "NIP-17-ით შეფუთული, ამიტომ რელეები ვერ კითხულობენ",
  "chat.contact.e2ee_mesh":
    "Noise XX, პლუს Double Ratchet Airhop-ის მოწყობილობებს შორის",
  "chat.contact.copy_nostr": "Nostr-ის საჯარო გასაღების კოპირება",
  "chat.contact.nostr_key": "Nostr-ის საჯარო გასაღები",
  "chat.contact.cell_key_note":
    "ეს გასაღები იმ ზონას ეკუთვნის, სადაც შეხვდით ერთმანეთს. ის იცვლება, თუ ერთ-ერთი ადგილს შეიცვლის, და საუბარიც მასთან ერთად წყდება. გაცვალეთ კონტაქტები, რომ საუბარი ნებისმიერ ადგილას გააგრძელოთ.",
  "chat.contact.peer_name": "კვანძის სახელი",
  "chat.contact.peer_id": "კვანძის ID",
  "chat.contact.rename": "სახელის შეცვლა",
  "chat.contact.rename_needs_contact":
    "სახელი იმათ შეგიძლია შეუცვალო, ვისი გასაღებებიც გაქვს. ჯერ გაცვალეთ საკონტაქტო ბარათები, შემდეგ კი ეს მხოლოდ შენთვის ხილული სახელი გახდება.",
  "chat.contact.rename_needs_keys":
    "ამ კონტაქტის გასაღებები ჯერ არ არის. მისწერე, ან დაასკანერე მისი კოდი, და შემდეგ მხოლოდ შენთვის ხილულ სახელს დაარქმევ.",
  "chat.contact.renamed_by_you": "სახელი, რომელიც შენ დაარქვი",
  "chat.contact.copy_peer_id": "კვანძის ID-ის კოპირება",
  "chat.contact.verify": "კონტაქტის გადამოწმება",
  "chat.contact.allow_ring": "ზარის შეტყობინებების დაშვება",
  "chat.contact.allow_ring_desc":
    "მიეცი მათ საშუალება, დარეკონ შენს ტელეფონზე შენი ყურადღების მისაქცევად, მაშინაც კი, თუ ეს საუბარი დადუმებულია. უხმო რეჟიმი და „არ შემაწუხო“ მაინც მოქმედებს.",
  "chat.contact.allow_ring_needs_keys":
    "ამ კონტაქტის გასაღებები ჯერ არ არის. მისწერე, ან დაასკანერე მისი კოდი, რომ დაგირეკოს.",
  "chat.contact.allow_ring_master_off":
    "სანამ პარამეტრებში {setting}-ს არ ჩართავ, ვერავინ დარეკავს შენს ტელეფონზე.",
  "chat.contact.ring_action": "დარეკვა",
  "chat.contact.ringing": "რეკავს…",
  "chat.contact.ring_hint_nearby":
    "დარეკვა მუშაობს მხოლოდ მაშინ, როცა ისინი ახლოს არიან",
  "chat.contact.ring_hint_not_allowed": "მათ არ დაგრთეს დარეკვის უფლება",
  "chat.contact.ring_hint_snoozed": "მათ ჯერჯერობით გადადეს დარეკვები",
  "chat.contact.ring_hint_too_soon": "მათთან სულ ახლახან დარეკეს",
  "chat.contact.ring_hint_again_in": "ხელახლა დარეკვა {time}-ში",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "განცხადებები",
  "chat.notices.post_area": "გამოაქვეყნე განცხადება ამ ზონაში",
  "chat.notices.post_mesh": "გამოაქვეყნე განცხადება მეშში",
  "chat.notices.mark_urgent": "სასწრაფოდ მონიშვნა",
  "chat.notices.post": "განცხადების გამოქვეყნება",
  "chat.notices.post_short": "გამოქვეყნება",
  "chat.notices.delete": "განცხადების წაშლა",
  "chat.notices.delete_title": "წავშალოთ ეს განცხადება?",
  "chat.notices.delete_body":
    "ყველას, ვისაც ის აქვს, მისი წაშლა ეთხოვება. ამის გაუქმება შეუძლებელია.",
  "chat.notices.permanent": "მუდმივი",
  "chat.notices.fades_soon": "მალე ქრება",
  "chat.notices.1_hour": "1 საათი",
  "chat.notices.6_hours": "6 საათი",
  "chat.notices.24_hours": "24 საათი",
  "chat.notices.7_days": "7 დღე",
  "chat.notices.fading": "ქრება",
  "chat.notices.scope_geo": "გეო",
  "chat.notices.scope_mesh": "მეში",
  "chat.notices.urgent_short": "სასწრაფო",
  "chat.notices.permanent_warning":
    "არასოდეს ქრება. საჯაროა, ამ ზონაზეა მიბმული, და უკან ვერ წაიღებ.",
  "chat.notices.none":
    "ჯერ განცხადებები არ არის. გამოაქვეყნე ერთი, რომ სხვებისთვის აქ დარჩეს.",

  // ---- Chats: search results ----
  "chat.search.photos": "ფოტოები",
  "chat.search.videos": "ვიდეოები",
  "chat.search.audio": "აუდიო",
  "chat.search.documents": "დოკუმენტები",
  "chat.search.links": "ბმულები",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "ფილტრი: {filter}",
  "chat.search.no_photos": "ფოტოები ჯერ არ არის",
  "chat.search.no_videos": "ვიდეოები ჯერ არ არის",
  "chat.search.no_audio": "აუდიო ჯერ არ არის",
  "chat.search.no_documents": "დოკუმენტები ჯერ არ არის",
  "chat.search.no_links": "ბმულები ჯერ არ არის",
  "chat.search.no_ecash": "ecash ჯერ არ არის",
  "chat.search.no_photos_matching": "„{query}“-ს არცერთი ფოტო არ ემთხვევა",
  "chat.search.no_videos_matching": "„{query}“-ს არცერთი ვიდეო არ ემთხვევა",
  "chat.search.no_audio_matching": "„{query}“-ს არცერთი აუდიო არ ემთხვევა",
  "chat.search.no_documents_matching":
    "„{query}“-ს არცერთი დოკუმენტი არ ემთხვევა",
  "chat.search.no_links_matching": "„{query}“-ს არცერთი ბმული არ ემთხვევა",
  "chat.search.no_ecash_matching": "„{query}“-ს ecash არ ემთხვევა",
  "chat.search.result_a11y": "{chat}, {kind} {sender}-ისგან",
  "chat.search.result_mine_a11y": "{chat}, {kind}, შენ მიერ გაგზავნილი",
  "chat.search.section_chats": "მიმოწერები",
  "chat.search.section_messages": "შეტყობინებები",
  "chat.search.section_notices": "განცხადებები",
  "chat.search.hint":
    "მოძებნე შეტყობინებებსა და მიმოწერებში, ან აირჩიე ფილტრი ზემოთ.",
  "chat.search.no_results": "„{query}“-ზე შედეგები არ არის",
  "chat.search.open_chat": "{name}-ის გახსნა",
  "chat.search.message_a11y": "{chat}, შეტყობინება {sender}-ისგან: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, შენი შეტყობინება: {snippet}",
  "chat.search.notice_a11y": "განცხადება {chat}-ში {author}-ისგან: {snippet}",
  "chat.search.urgent": "სასწრაფო ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "ყველას წაკითხულად მონიშვნა",
  "chat.notif.clear_list": "სიის გასუფთავება",
  "chat.notif.title": "შეტყობინებები",
  "chat.notif.clear_short": "გასუფთავება",
  "chat.notif.close": "შეტყობინებების დახურვა",
  "chat.notif.none": "ჯერ შეტყობინებები არ არის",
  "chat.notif.none_desc":
    "შენი არხებისა და მიმოწერების შეტყობინებები, ხსენებები და განცხადებები აქ გამოჩნდება.",
  "chat.notif.new": "ახალი",
  "chat.notif.notice_in": "განცხადება {channel}-ში",
  "chat.notif.in_room": "{room}-ში",

  // ---- Chats: forward ----
  "chat.forward.title": "გადაგზავნა…",
  "chat.forward.to": "გადაგზავნა {name}-ს",
  "chat.forward.cant_send_here": "აქ გადაგზავნა შეუძლებელია",
  "chat.forward.cant_send_to": "{name}-ს გადაგზავნა შეუძლებელია",
  "chat.forward.too_long_for_dm":
    "პირდაპირი შეტყობინებისთვის ძალიან გრძელია. ამის ნაცვლად გადაუგზავნეთ არხს ან ჯგუფს.",
  "chat.forward.too_long_for_public":
    "საჯარო ოთახისთვის ძალიან გრძელია და იქ სპამად დაიმალება. სანაცვლოდ ჯგუფში გადააგზავნეთ.",
  "chat.forward.channels": "არხები",
  "chat.forward.groups": "ჯგუფები",
  "chat.forward.locations": "მდებარეობები",
  "chat.forward.dms": "პირადი შეტყობინებები",
  "chat.forward.none": "ჯერ სხვა მიმოწერები არ არის",
  "chat.forward.app_row": "არ გადაიგზავნა",
  "chat.forward.app_row_body":
    "ეს ხაზი Airhop-ისგანაა და არა ადამიანისგან, ამიტომ გადასაგზავნი არაფერია.",
  "chat.forward.has_ecash":
    "ეს ecash-ს შეიცავს და ფულს ის დაიტოვებს, ვინც მას პირველი მიიღებს, ამიტომ არ გადაიგზავნება.",
  "chat.forward.public_title": "გადავგზავნოთ {name}-ში?",
  "chat.forward.public_mesh_body":
    "იქ მას ახლოს მყოფი ნებისმიერი წაიკითხავს და უკან ვერ წაიღებ.",
  "chat.forward.public_geo_body":
    "იქ მას ამ ზონაში ნებისმიერი წაიკითხავს, მათ შორის საჯარო ინტერნეტ-რელეებზე, და უკან ვერ წაიღებ.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "მეში ეშვება…",
  "mesh.banner.no_bluetooth":
    "ამ მოწყობილობაზე ბლუთუზი არ არის · მხოლოდ ინტერნეტი",
  "mesh.banner.bluetooth_off": "ბლუთუზი გამორთულია · მეში მიუწვდომელია",
  "mesh.banner.bluetooth_off_wifi":
    "ბლუთუზი გამორთულია · მეში მუშაობს Wi-Fi-ით",
  "mesh.banner.permission_needed": "საჭიროა ბლუთუზის ნებართვა",
  "mesh.banner.blocked": "ბლუთუზი დაბლოკილია · დაუშვი პარამეტრებში",
  "mesh.banner.advertising_unsupported":
    "ეს ტელეფონი სხვებს ხედავს, მაგრამ თვითონ ვერ აღმოაჩენენ",
  "mesh.banner.paused": "მეში შეჩერებულია · შენ არ ხარ",
  "mesh.banner.location_off":
    "მდებარეობა გამორთულია · მდებარეობის არხები მხოლოდ ახლომდებარეებს წვდება",
  "mesh.banner.battery_saver": "ბატარეის დაზოგვა · სკანირება უფრო იშვიათად",
  "mesh.banner.wipe_incomplete":
    "წაშლა დაუსრულებელია · შესაძლოა მონაცემები დარჩა, ხელახლა გახსნა კვლავ ცდის",
  "mesh.banner.identity_elsewhere":
    "შენი ვინაობა სხვა ტელეფონზეც არის · წაშალე ის, რომელსაც არ იყენებ",
  "mesh.banner.wifi_off": "Wi-Fi გამორთულია · დიდი ფაილები უფრო ნელა იგზავნება",
  "mesh.banner.clock_skew":
    "ამ ტელეფონის საათი არასწორია · დააყენე თარიღი და დრო ავტომატურზე",
  "mesh.banner.internet_off": "ინტერნეტი გამორთულია · მხოლოდ ბლუთუზი",
  "mesh.banner.relaying": "ადგილობრივი კვანძები არ არის · გადაცემა Nostr-ით",
  "mesh.banner.tor": "Tor ჩართულია · ინტერნეტ-ტრაფიკი მიმართულია",
  "mesh.banner.tor_starting": "Tor ეშვება · უკავშირდება",
  "mesh.banner.tor_blocked": "Tor ვერ დაუკავშირდა · მეში მაინც მუშაობს",
  "mesh.banner.gateway":
    "ინტერნეტ-კარიბჭე ჩართულია · გადასცემს ახლომდებარე კვანძებს",
  "mesh.banner.bridge": "მეშ-ხიდი ჩართულია · საჯარო მიმოწერა დაკავშირებულია",
  "mesh.banner.background_limits":
    "{brand}-მა შესაძლოა მეში ფონურ რეჟიმში შეაჩეროს",
  "mesh.banner.action.turn_on": "ჩართვა",
  "mesh.banner.action.allow": "დაშვება",
  "mesh.banner.action.resume": "გაგრძელება",
  "mesh.banner.action.fix": "გასწორება",
  "mesh.banner.hint.resume": "მეშს ხელახლა რთავს",
  "mesh.banner.hint.enable_bluetooth": "სთხოვს Android-ს ბლუთუზის ჩართვას",
  "mesh.banner.hint.app_settings":
    "ხსნის Airhop-ის ნებართვებს სისტემის პარამეტრებში",
  "mesh.banner.hint.battery_settings":
    "ხსნის ამ ტელეფონის ფონური აქტივობის პარამეტრებს",
  "mesh.banner.hint.tor_settings": "ხსნის Airhop-ის Tor-ის პარამეტრებს",
  "mesh.banner.hint.enable_location":
    "ითხოვს მდებარეობაზე წვდომას, ან განმარტავს, როგორ დაუშვა ის პარამეტრებში",
  "mesh.banner.dismiss": "დახურვა: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "სამუდამოდ მალავს ამ შენიშვნას",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "ახლომდებარე კვანძების ძებნა…",
  "mesh.radar.starting": "მეში ეშვება…",
  "mesh.radar.no_bluetooth": "ამ მოწყობილობას ბლუთუზი არ აქვს",
  "mesh.radar.bluetooth_off": "ბლუთუზი გამორთულია · სკანირება არ მიმდინარეობს",
  "mesh.radar.permission_needed": "საჭიროა ბლუთუზის ნებართვა",
  "mesh.radar.blocked": "ბლუთუზი დაბლოკილია",
  "mesh.radar.hint_rings":
    "რგოლები BLE სიგნალის სიძლიერეს აჩვენებს, და არა მანძილს",
  "mesh.radar.hint_checking": "მოწმდება ბლუთუზი და ნებართვები",
  "mesh.radar.hint_internet": "შეტყობინებები მაინც ინტერნეტით მოძრაობს",
  "mesh.radar.hint_turn_on": "ჩართე ბლუთუზი კვანძების აღმოსაჩენად",
  "mesh.radar.hint_allow": "დაუშვი ბლუთუზი კვანძების აღმოსაჩენად",
  "mesh.radar.hint_allow_settings":
    "დაუშვი ბლუთუზი პარამეტრებში კვანძების აღმოსაჩენად",
  "mesh.radar.signal_strong": "ძლიერი",
  "mesh.radar.signal_medium": "საშუალო",
  "mesh.radar.signal_weak": "სუსტი",
  "mesh.radar.you_center": "შენ, მეშის ცენტრში",
  "mesh.radar.sonar_hint": "უკრავს სონარის ერთ გავლას. ძებნა ისედაც უწყვეტია.",
  "mesh.radar.paused": "მეში შეჩერებულია · შენ არ ხარ",
  "mesh.radar.ring_hint":
    "რგოლზე პოზიცია სიგნალის სიძლიერეს ასახავს, და არა მანძილს",
  "mesh.radar.set_online":
    "დააყენე შენი სტატუსი პროფილში ონლაინზე, რომ კვანძები აღმოაჩინო",
  "mesh.radar.peer_in_range": "{name}, მიღწევადია",
  "mesh.radar.peer_recent": "{name}, ცოტა ხნის წინ ნანახი",
  "mesh.radar.relay_in_range": "{name}, სარელეო კვანძი, მიღწევადია",
  "mesh.radar.relay_recent": "{name}, სარელეო კვანძი, ცოტა ხნის წინ ნანახი",
  "mesh.radar.peer_hint":
    "ხსნის ამ კვანძისთვის მიწერის ან გადახდის პარამეტრებს",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "ახლოს კვანძები არ არის",
  "mesh.peer.none_desc":
    "ბლუთუზის რადიუსში მყოფი სხვა Airhop-ის ან bitchat-ის მოწყობილობები აქ გამოჩნდება.",
  "mesh.peer.id_copied": "კვანძის ID დაკოპირდა",
  "mesh.peer.copy_id": "კვანძის ID-ის კოპირება",
  "mesh.peer.their_name": "ჰქვია {name}",
  "mesh.peer.in_range": "მიღწევადია",
  "mesh.peer.relay": "სარელეო კვანძი",
  "mesh.peer.relay_body":
    "რადიო, რომელიც ვიღაცამ ჩართული დატოვა მეშის გასაფართოებლად. ის ატარებს შეტყობინებებს, რომლებსაც ვერ კითხულობს. აქ არავინაა, ვისაც მისწერდი.",
  "mesh.peer.relay_firmware": "მიკროპროგრამა {version}",
  "mesh.peer.relay_named": "{name}, სარელეო კვანძი",
  "mesh.peer.send_dm": "პირადი შეტყობინების გაგზავნა",
  "mesh.peer.message": "შეტყობინება",
  "mesh.peer.send_sats": "ecash-ის გაგზავნა",
  "mesh.peer.view_peer_online": "კვანძის {name} ნახვა, ონლაინ",
  "mesh.peer.view_relay_online": "კვანძის {name} ნახვა, ონლაინ, სარელეო კვანძი",
  "mesh.peer.last_seen_at": "ბოლოს ნანახი {ago}",
  "mesh.peer.direct": "პირდაპირი კავშირი",
  "mesh.peer.check_distance": "მანძილის შემოწმება",
  "mesh.peer.checking": "მოწმდება",
  "mesh.peer.no_reply": "პასუხი არ არის",
  "mesh.peer.no_reply_hint":
    "შესაძლოა გადავიდნენ, ან მათი აპლიკაცია არ პასუხობს",
  "mesh.peer.rtt": "{ms} მწმ",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "რეგიონი",
  "mesh.level.province": "მხარე",
  "mesh.level.city": "ქალაქი",
  "mesh.level.neighborhood": "უბანი",
  "mesh.level.block": "კვარტალი",
  "mesh.level.building": "შენობა",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "დასახარჯი",
  "wallet.balance.unit_hint": "გადართავს სატოშსა და ბიტკოინს შორის",
  "wallet.balance.a11y": "ბალანსი {value} {unit}",
  "wallet.balance.locked":
    "საფულის საცავი ჩაკეტილია. შენი ecash ინახება დაშიფრულ ფაილში, რომლის გასაღებიც მოწყობილობის საკვანძოშია, და მისი გახსნა ვერ მოხერხდა. განბლოკე მოწყობილობა და ხელახლა გახსენი Airhop.",
  "wallet.balance.tor_blocked":
    "Tor ჩართულია, ამიტომ ზარაფხანასთან მოთხოვნები დაბლოკილია: ისინი ღია ქსელით გავიდოდა და შენს IP-ს შენს ecash-თან დააკავშირებდა. მეშით გაგზავნა და მიღება მაინც მუშაობს. თუ მაინც გსურს ზარაფხანებთან დაკავშირება, ჩართე {setting} პარამეტრებში.",
  "wallet.balance.offline":
    "ხაზგარეშე ხარ. მაინც შეგიძლია ახლომყოფებს გადაუხადო და ტოკენები გაგზავნო.",
  "wallet.balance.internet_off":
    "ინტერნეტი გამორთულია, ამიტომ საფულე მხოლოდ ახლოს მუშაობს. ზარაფხანებთან დასაკავშირებლად ჩართე {setting} პარამეტრებში.",
  "wallet.balance.unconfirmed_note": "{amount} ჯერ არ დადასტურდა ზარაფხანასთან",
  "wallet.balance.reserved_note":
    "{amount} დარეზერვებულია მიმდინარე გაგზავნისთვის",
  "wallet.balance.other_mint_note": "{amount} სხვა ზარაფხანის ანგარიშზე",
  "wallet.balance.test_mint_note":
    "მოიცავს სატესტო ზარაფხანის სათამაშო ფულს. ეს არ არის ბიტკოინი და გატანა შეუძლებელია.",
  "wallet.token": "ტოკენი",
  "wallet.action.send_disabled":
    "ecash ტოკენის გაგზავნა, ნულოვანი ბალანსით მიუწვდომელია",
  "wallet.action.scan": "სკანირება",
  "wallet.action.scan_a11y": "ტოკენის, ინვოისის ან npub-ის სკანირება",
  "wallet.choose.paste": "ტოკენის ჩასმა",
  "wallet.choose.paste_desc": "ხაზგარეშეც მუშაობს",
  "wallet.choose.scan": "QR კოდის სკანირება",
  "wallet.choose.scan_desc": "Cashu ტოკენი ნებისმიერი საფულიდან",
  "wallet.choose.topup": "Lightning-ით შევსება",
  "wallet.choose.topup_desc":
    "გადაიხადე ინვოისი ნებისმიერი Lightning საფულიდან",
  "wallet.choose.token": "ტოკენის შექმნა",
  "wallet.choose.token_desc": "გააზიარე ან აჩვენე QR კოდი, ხაზგარეშეც",
  "wallet.choose.zap": "Nostr-ის კონტაქტისთვის zap-ის გაგზავნა",
  "wallet.choose.zap_desc": "მის npub-ზე, ინტერნეტით",
  "wallet.choose.invoice": "Lightning ინვოისის გადახდა",
  "wallet.choose.invoice_desc": "გაიტანე ნებისმიერ Lightning საფულეში",
  "wallet.choose.tor_paused": "შეჩერებულია, სანამ Tor ჩართულია",
  "wallet.choose.offline": "ინტერნეტი სჭირდება",
  "wallet.choose.internet_off": "ინტერნეტი გამორთულია",
  "wallet.choose.needs_mint": "ჯერ დაამატე ზარაფხანა",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ტოკენის აწყობა ვერ მოხერხდა",
  "wallet.send.unverified_note":
    "ამ გადახდის ნაწილი ისეთი ecash-ია, რომელიც ზარაფხანას ჯერ არ დაუდასტურებია.",
  "wallet.send.title": "ecash-ის გაგზავნა",
  "wallet.send.amount_in": "თანხა {unit}-ში",
  "wallet.send.body":
    "აწყობილია ოფლაინში იმ ecash-ისგან, რომელიც უკვე გაქვს. ბალანსიდან საბოლოოდ არაფერი გადის, სანამ არ დაადასტურებ, რომ ტოკენი მივიდა.",
  "wallet.send.fee_note":
    "{spend} {unit} შენი ბალანსიდან გადის; დამატებული {fee} ფარავს ზარაფხანის საკომისიოს, რომელსაც სხვა შემთხვევაში ის გადაიხდიდა",
  "wallet.send.qr_too_big":
    "ეს ტოკენი ძალიან ბევრ მონეტადაა დაყოფილი, რომ QR კოდში ჩაეტიოს. სანაცვლოდ გააზიარე ან დააკოპირე, ან განაახლე ზარაფხანაში გასაერთიანებლად.",
  "wallet.send.bearer_note":
    "ვისაც ეს სტრიქონი უჭირავს, ფული მისია. მონეტები დარეზერვებულია და არა დახარჯული: თუ ის ვერავის მიაღწევს, შეგიძლია დაიბრუნო „აქტივობიდან“.",
  "wallet.send.qr_too_big_short":
    "ეს ტოკენი ძალიან ბევრ მონეტადაა დაყოფილი, რომ QR კოდში ჩაეტიოს. სანაცვლოდ გააზიარე ან დააკოპირე.",
  "wallet.send.scan_note":
    "სთხოვე, თავისი საფულიდან დაასკანეროს ეს. დაბრუნებადი რჩება, სანამ მიღებულად არ მონიშნავ.",
  "wallet.send.mesh_note":
    "ტოკენი მეშით გადის დაშიფრული პირადი შეტყობინების სახით. ინტერნეტი არ სჭირდება.",
  "wallet.send.no_peers_note":
    "გახსენი მეშის ჩანართი ახლომდებარე მოწყობილობების საპოვნელად, ან ტოკენი სხვაგვარად გააზიარე.",
  "wallet.send.send_to": "გაგზავნა {name}-ს",
  "wallet.send.memo": "შენიშვნა (არასავალდებულო, ტოკენთან ერთად მიდის)",
  "wallet.send.building": "იწყობა…",
  "wallet.send.build": "ტოკენის აწყობა",
  "wallet.send.inexact_body":
    "შენი მონეტები ოფლაინში ზუსტად {amount} {unit}-ს ვერ ქმნიან. ყველაზე პატარა ტოკენი, რომელსაც ააწყობ, არის {spend} {unit}, ოფლაინში კი ხურდა არ არსებობს: დამატებული {extra} {unit} მიმღებს რჩება.\n\nინტერნეტთან დაკავშირებულ მდგომარეობაში ზარაფხანაში განახლება შენს მონეტებს ისეთ ნომინალებად დაყოფდა, რომ ზუსტი გამოსულიყო.",
  "wallet.send.send_amount": "{amount}-ის გაგზავნა",
  "wallet.send.sent_to": "{amount} {unit} გაეგზავნა {name}-ს",
  "wallet.send.sent_to_body":
    "{route} ის „აქტივობაში“ დაბრუნებადი რჩება, სანამ არ დაადასტურებ, რომ მიიღო, ან სანამ ზარაფხანა არ გვეტყვის, რომ ტოკენი გამოსყიდულია.",
  "wallet.send.copy_token": "ტოკენის კოპირება",
  "wallet.send.share_token": "ტოკენის გაზიარება",
  "wallet.send.open_in_wallet": "ამ ტოკენის სხვა საფულეში გახსნა",
  "wallet.send.open_in_wallet_short": "საფულეში გახსნა",
  "wallet.send.to_peer": "ტოკენის გაგზავნა ახლომდებარე კვანძთან",
  "wallet.send.to_peer_short": "კვანძთან გაგზავნა",
  "wallet.send.mark_delivered": "მიღებულად მონიშვნა",
  "wallet.send.they_got_it": "მან მიიღო",
  "wallet.send.keep_pending": "ეს გაგზავნა მოლოდინში დატოვე",
  "wallet.send.decide_later": "მოგვიანებით გადაწყვეტ",
  "wallet.send.no_peers": "მიღწევადობის ზონაში კვანძები არ არის",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "ეს შენივე გადახდაა",
  "wallet.receive.own_payment_body":
    "ეს მონეტები ჯერ კიდევ დარეზერვებულია გაგზავნისთვის, რომელიც არ დაგისრულებია, ამიტომ მისაღები არაფერია. გამოიყენე „დაბრუნება“ იმ გადახდაზე, რომ პირდაპირ ბალანსში დაიბრუნო.",
  "wallet.receive.already_have": "უკვე შენს საფულეშია",
  "wallet.receive.already_have_body":
    "ამ ტოკენის მთელი შიგთავსი უკვე აქ ინახება, ამიტომ არაფერი დამატებულა. ბალანსები არ შეცვლილა.",
  "wallet.receive.claiming": "ზარაფხანას ჯერ კიდევ ველოდებით",
  "wallet.receive.claiming_body":
    "ამ ტოკენის წინა მიღება ზარაფხანას ჯერ არ დაუდასტურებია, ამიტომ ახალი არაფერი გაგზავნილა. საფულე ამას ავტომატურად მოაგვარებს. თუ ზარაფხანამ ის საერთოდ არ მიიღო, შეგიძლია ხელახლა მიიღო.",
  "wallet.receive.stored_unconfirmed":
    "შენახულია {mint}-იდან, მაგრამ ჯერ არ დადასტურებულა ზარაფხანასთან ({reason}).",
  "wallet.receive.offline": "ოფლაინ",
  "wallet.receive.redeemed_here":
    "გამოსყიდულია {mint}-ში. ეს ecash ახლა მხოლოდ შენია: გამგზავნის ასლი აღარ მუშაობს.",
  "wallet.receive.memo_quoted": "\n\n„{memo}“",
  "wallet.receive.redeemed_at":
    "გამოსყიდულია {mint}-ში. ახლა დამტკიცებულად შენია: ამ ტოკენის გამგზავნისეული ასლი აღარ მუშაობს.",
  "wallet.receive.pending_unconfirmed":
    "შენახულია {mint}-იდან, მაგრამ ზარაფხანას ჯერ არ დაუდასტურებია, რომ დაუხარჯავია. მისი ხელმოწერა სწორია, ამიტომ ტოკენი ნამდვილია. ზარაფხანასთან ავტომატურად დადასტურდება, როგორც კი ონლაინ იქნები.",
  "wallet.receive.dleq_ok":
    "ზარაფხანის ხელმოწერა სწორია, ამიტომ ტოკენი ნამდვილია.",
  "wallet.receive.dleq_warning":
    "სანამ ონლაინ არ დადასტურდება, გამგზავნს პრინციპში შეეძლო ის სხვაგან დაეხარჯა.",
  "wallet.receive.failed": "მიღება ვერ მოხერხდა",
  "wallet.receive.title": "ecash-ის მიღება",
  "wallet.receive.body":
    "ჩასვი Cashu ტოკენი. ონლაინ ის მაშინვე გამოისყიდება ზარაფხანაში; ოფლაინში ინახება და ზარაფხანასთან ავტომატურად დასტურდება, როგორც კი ისევ ონლაინ იქნები.",
  "wallet.receive.scan": "ecash QR კოდის სკანირება",
  "wallet.receive.receiving": "მიიღება…",
  "wallet.receive.paste": "ჩასმა ბუფერიდან",
  "wallet.receive.trust_mint_body":
    "{mint} მხოლოდ მაშინ დაამატე, თუ მის მმართველს ენდობი: ზარაფხანა ინახავს ბიტკოინს, რომელიც შენს ecash-ს უზრუნველყოფს. დამატებას ერთხელ სჭირდება ინტერნეტი; ამის შემდეგ მისი ტოკენების მიღება ინტერნეტის გარეშეც შეიძლება.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap მიღებულია {from}…-იდან და გამოსყიდულია შენს საფულეში.",
  "wallet.zap.title": "Nostr-ის ვინაობისთვის zap-ის გაგზავნა",
  "wallet.zap.not_npub": "არ არის npub",
  "wallet.zap.bad_key": "არასწორი გასაღები",
  "wallet.zap.invalid_pubkey": "საჯარო გასაღები არასწორია",
  "wallet.zap.invalid_pubkey_body":
    "შეიყვანე npub1… ან 64-სიმბოლოიანი თექვსმეტობითი Nostr-ის საჯარო გასაღები.",
  "wallet.zap.sent": "Nutzap გაიგზავნა",
  "wallet.zap.body":
    "თუ ის NIP-61 nutzap-ის ინფორმაციას აქვეყნებს, ecash მის გასაღებზე იკეტება, ამიტომ სხვას ვერ დახარჯავს და უკან წაღებაც შეუძლებელია. თუ არა, ის დაბრუნებადი ტოკენის სახით მიდის. შეგატყობინებთ, რომელი მოხდა.",
  "wallet.zap.contact": "{name}-ისთვის zap-ის გაგზავნა",
  "wallet.zap.pubkey_placeholder": "npub1… ან 64-სიმბოლოიანი თექვსმეტობითი",
  "wallet.zap.sending": "იგზავნება…",
  "wallet.nostr.copied_body":
    "მიეცი ეს ვინმეს და შეეძლება, zap გამოგიგზავნოს Airhop-იდან ან ნებისმიერი სხვა Nostr საფულიდან, ბლუთუზის გარეშე.",
  "wallet.nostr.copy_key":
    "დააკოპირე შენი Nostr გასაღები, რომ zap-ები გამოგიგზავნონ",
  "wallet.nostr.your_key": "შენი Nostr გასაღები",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ზარაფხანა დაემატა",
  "wallet.mint.add_failed": "ზარაფხანის დამატება ვერ მოხერხდა",
  "wallet.mint.added_named": "{name} დაემატა",
  "wallet.mint.added_body":
    "{mint} გამოსცემს {units}-ს. მისი გასაღებები ამ მოწყობილობაზე ინახება, ამიტომ მისი ტოკენების შემოწმება ახლა ინტერნეტის გარეშეც შეიძლება.",
  "wallet.mint.remove_plain":
    "წავშალოთ {mint} შენი საფულიდან? მისი შენახული გასაღებებიც წაიშლება, ამიტომ მისი ტოკენების ოფლაინში შემოწმება აღარ იქნება შესაძლებელი.",
  "wallet.mint.remove_holdings":
    "{mint}-ს აქვს:\n{holdings}\nმისი წაშლა ამ ყველაფერს ამ მოწყობილობიდან წაშლის. ჯერ გაიტანე ან გააგზავნე.",
  "wallet.mint.title": "ზარაფხანები",
  "wallet.mint.none_desc":
    "ზარაფხანა გამოსცემს და ანაღდებს შენს ecash-ს. დაამატე, რომ Lightning-ით შეავსო ან მისი ტოკენები მიიღო.",
  "wallet.mint.add": "ზარაფხანის დამატება",
  "wallet.mint.add_body":
    "ზარაფხანა ინახავს ბიტკოინს, რომელიც შენს ecash-ს უზრუნველყოფს, ამიტომ აირჩიე ისეთი, რომელსაც იქ დაგროვილ ბალანსს ანდობდი. URL შენახვამდე მოწმდება. თუ არავის ენდობი, გაუშვი შენი საკუთარი Nutshell-ით.",
  "wallet.mint.consolidate_body":
    "ტოკენს მხოლოდ ერთი ზარაფხანის დასახელება შეუძლია, ამიტომ რამდენიმეზე გაბნეული ბალანსით ვერ გადაიხდი იმაზე მეტს, ვიდრე ყველაზე დიდს აქვს. Airhop-ს შეუძლია გადაიტანოს: დანარჩენი თითოეული ზარაფხანა იხდის Lightning ინვოისს, რომელსაც შენ მიერ არჩეული გამოსცემს. ჯდება მცირე მარშრუტიზაციის საკომისიო და სჭირდება ინტერნეტი.",
  "wallet.mint.add_short": "დამატება",
  "wallet.mint.checking": "მოწმდება…",
  "wallet.mint.remove_with_balance": "წავშალოთ ბალანსიანი ზარაფხანა?",
  "wallet.mint.remove": "ზარაფხანის წაშლა",
  "wallet.mint.delete_anyway": "მაინც წაშლა",
  "wallet.mint.consolidate": "ყველა ბალანსის ერთ ზარაფხანაში გადატანა",
  "wallet.mint.confirm_with": "ბალანსის შემოწმება {mint}-თან",
  "wallet.mint.available_amount": "ხელმისაწვდომია {amount} {unit}",
  "wallet.mint.move_everything_to": "ყველაფრის გადატანა {mint}-ში",
  "wallet.mint.consolidate_title": "ერთ ზარაფხანაში გადატანა",
  "wallet.mint.moving": "გადააქვს…",
  "wallet.mint.move": "გადატანა",
  "wallet.mint.moved": "გადატანილია",
  "wallet.mint.moved_body":
    "{amount} {unit} ახლა {mint}-შია, {fees} {unit} Lightning-ის მარშრუტიზაციის საკომისიოს შემდეგ.",
  "wallet.mint.nothing_moved": "არაფერი გადატანილა",
  "wallet.mint.move_pending": "გზაშია",
  "wallet.mint.deposit_pending":
    "{amount} {unit} გავიდა {mint}-დან და გზაშია {target}-ისკენ. ჩამოვა, როგორც კი გადარიცხვა მიიღება, საფულე კი ცდას განაგრძობს.",
  "wallet.mint.destination": "· დანიშნულება",
  "wallet.mint.will_move": "· გადატანილი იქნება",
  "wallet.mint.issued_by": "გამომცემი",
  "wallet.mint.test_badge": "ტესტი",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop-ის საფულის შევსება",
  "wallet.ln.invoice_failed": "ინვოისის შექმნა ვერ მოხერხდა",
  "wallet.ln.price_failed": "ამ ინვოისის ფასის დათვლა ვერ მოხერხდა",
  "wallet.ln.paid": "გადახდილია",
  "wallet.ln.deposit_credited":
    "ინვოისი გადახდილია და {mint}-მა გამოსცა {amount} {unit}. ეს ბალანსი დადასტურებულია: მაშინვე შეგიძლია ოფლაინში დახარჯო.",
  "wallet.ln.withdrawn":
    "{amount} {unit} გადახდილია Lightning-ით. ზარაფხანამ {fee} {unit} მარშრუტიზაციის საკომისიო ჩამოჭრა.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} გადახდილია Lightning-ით. ზარაფხანამ {fee} {unit} მარშრუტიზაციის საკომისიო ჩამოჭრა და რეზერვიდან {change} {unit} შენს ბალანსს დაუბრუნა.",
  "wallet.ln.payment_failed": "გადახდა ვერ მოხერხდა",
  "wallet.ln.deposit_body":
    "ზარაფხანა გაძლევს ინვოისს. გადაიხადე ნებისმიერი Lightning საფულიდან და sat-ები დაბრუნდება ecash-ად, რომელსაც ოფლაინში დახარჯავ.",
  "wallet.ln.pay_invoice_for":
    "გადაიხადე ეს {amount} {unit}-იანი ინვოისი. საფულე გადახდას აკვირდება და შენს ecash-ს ავტომატურად გამოსცემს.",
  "wallet.ln.expired_body":
    "ამ ინვოისს ვადა გაუვიდა. თუ უკვე გადაიხადე, ბალანსი ავტომატურად ჩაირიცხება.",
  "wallet.ln.waiting_expires": "ელოდება გადახდას · ვადა იწურება {countdown}-ში",
  "wallet.ln.withdraw_body":
    "ჩასვი bolt11 ინვოისი და ზარაფხანა მას შენი ecash-იდან გადაიხდის. ჯერ მარშრუტიზაციის რეზერვს გამოგითვლიან; რასაც მარშრუტიზაცია არ გამოიყენებს, ბალანსში დაბრუნდება.",
  "wallet.ln.up_to": "მაქსიმუმ {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit}-ის გადახდა",
  "wallet.ln.deposit_title": "Lightning-ით შევსება",
  "wallet.ln.amount_placeholder": "თანხა sat-ებში",
  "wallet.ln.requesting": "ითხოვს…",
  "wallet.ln.get_invoice": "ინვოისის მიღება",
  "wallet.ln.copy_invoice": "ინვოისის კოპირება",
  "wallet.ln.open_wallet": "Lightning საფულეში გახსნა",
  "wallet.ln.open_wallet_short": "საფულეში გახსნა",
  "wallet.ln.waiting": "ელოდება გადახდას…",
  "wallet.ln.new_invoice": "ახალი ინვოისის შექმნა",
  "wallet.ln.new_invoice_short": "ახალი ინვოისი",
  "wallet.ln.withdraw_title": "გატანა Lightning-ზე",
  "wallet.ln.scan_invoice": "Lightning ინვოისის QR კოდის სკანირება",
  "wallet.ln.paid_from": "გადახდილია",
  "wallet.ln.invoice": "ინვოისი",
  "wallet.ln.routing_reserve": "მარშრუტიზაციის რეზერვი",
  "wallet.ln.reserved": "დარეზერვებულია ბალანსიდან",
  "wallet.ln.paying": "იხდის…",
  "wallet.ln.get_quote": "შეთავაზების მიღება",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "სარეზერვო ასლის დაყენება ვერ მოხერხდა",
  "wallet.backup.on": "სარეზერვო ასლი ჩართულია",
  "wallet.backup.on_body":
    "შენი ბალანსი ახლა იმ თორმეტი სიტყვიდან აღდგება.\n\nყველაფერი, რაც სხვამ მოგცა, ფრაზის მიღმა რჩება, სანამ ზარაფხანაში არ განაახლებ, აღდგენას კი შენი ზარაფხანების სია სჭირდება, ამიტომ ჩაიწერე ის სიტყვების გვერდით.",
  "wallet.backup.no_phrase": "ფრაზა შენახული არ არის",
  "wallet.backup.no_phrase_body":
    "აღდგენის ფრაზის წაკითხვა მოწყობილობის საკვანძოდან ვერ მოხერხდა. განბლოკე მოწყობილობა და სცადე ხელახლა.",
  "wallet.backup.replace_title": "შევცვალოთ შენი ამჟამინდელი ფრაზა?",
  "wallet.backup.replace_body":
    "შენ უკვე გაქვს აღდგენის ფრაზა. სხვის აღდგენა მას ჩაანაცვლებს. ძველი ფრაზით დაფარული მონეტები ამ მოწყობილობაზე დასახარჯი რჩება, მაგრამ აღდგენადი აღარ იქნება, ამიტომ სანამ გააგრძელებ, დარწმუნდი, რომ ძველი სიტყვები ჩაწერილი გაქვს.",
  "wallet.backup.replace": "ჩანაცვლება",
  "wallet.backup.replace_unseen_body":
    "ამ საფულეს უკვე აქვს აღდგენის ფრაზა, შექმნილი შენთვის დაყენებისას, და შენი მონეტები მასით შეიქმნა. სხვა ფრაზის აღდგენა მას სამუდამოდ ჩაანაცვლებს. მონეტები ამ მოწყობილობაზე ხარჯვადი რჩება და ყოველი ზარაფხანის შემდეგი განახლებისას ახალ ფრაზაზე გადავა.",
  "wallet.backup.invalid_phrase": "ეს ფრაზა არასწორია",
  "wallet.backup.invalid_phrase_body":
    "ფრაზას ჩაშენებული საკონტროლო ჯამი აქვს და ეს მას ვერ გადის. მოძებნე არასწორად აკრეფილი, გამოტოვებული ან ადგილნაცვალი სიტყვა.",
  "wallet.backup.not_bip39":
    "ეს არ არის BIP-39-ის სიტყვები: {words}. შეამოწმე მართლწერა.",
  "wallet.backup.add_mint_first": "ჯერ დაამატე ზარაფხანა",
  "wallet.backup.add_mint_first_body":
    "აღდგენა მუშაობს ზარაფხანისთვის კითხვით, თუ რომელ მონეტებს აწერდა ხელს შენთვის, ამიტომ მან უნდა იცოდეს, ვის ჰკითხოს. დაამატე ის ზარაფხანები, რომლებსაც იყენებდი, და შემდეგ აღადგინე.",
  "wallet.backup.restore_failed": "აღდგენა ვერ მოხერხდა",
  "wallet.backup.phrase": "აღდგენის ფრაზა",
  "wallet.backup.auth_prompt":
    "დაადასტურე, რომ ეს შენ ხარ, რათა აღდგენის ფრაზა ნახო",
  "wallet.backup.state_unconfirmed":
    "სარეზერვო ასლი ჩართულია, მაგრამ დაუდასტურებელია",
  "wallet.backup.state_off": "სარეზერვო ასლი გამორთულია",
  "wallet.backup.badge_on": "ჩართული",
  "wallet.backup.badge_unconfirmed": "დაუდასტურებელი",
  "wallet.backup.badge_off": "გამორთული",
  "wallet.backup.view": "აღდგენის ფრაზის ნახვა",
  "wallet.backup.setup": "აღდგენის ფრაზის დაყენება",
  "wallet.backup.view_short": "ფრაზის ნახვა",
  "wallet.backup.setup_short": "დაყენება",
  "wallet.backup.restore": "საფულის აღდგენა აღდგენის ფრაზიდან",
  "wallet.backup.restore_short": "აღდგენა",
  "wallet.backup.setup_title": "აღდგენის ფრაზის დაყენება",
  "wallet.backup.on_body_short":
    "შენი ბალანსი ახალ მოწყობილობაზე შენი თორმეტი სიტყვიდან აღდგება.",
  "wallet.backup.unconfirmed_body":
    "შენ არასოდეს დაგიდასტურებია, რომ ჩაწერილი ასლი გაქვს. ახლა სიტყვები მხოლოდ ამ ტელეფონზეა, სწორედ იმაზე, რასაც სარეზერვო ასლი უნდა გადაურჩეს. ნახე ფრაზა და ჩაიწერე.",
  "wallet.backup.not_covered":
    "{amount} ჯერ არ არის დაფარული. მონეტებს, რომლებიც მოგცეს, გამგზავნის საიდუმლოები აქვთ, ამიტომ შენს ფრაზაში მხოლოდ გაცვლის შემდეგ ხვდებიან. განაახლე ზარაფხანა, რომ დაიცვა ისინი.",
  "wallet.backup.off_body":
    "შენი ecash მხოლოდ ამ ტელეფონზე არსებობს. თუ დაკარგავ, ფულს ვერავინ დააბრუნებს, შენც კი. აღდგენის ფრაზა თორმეტი სიტყვაა, რომელსაც შენი ბალანსის ნებისმიერ ადგილას აღდგენა შეუძლია.",
  "wallet.backup.about_to_see":
    "შენ თორმეტ სიტყვას დაინახავ. ისინი თავად არის ფული.",
  "wallet.backup.exact_order":
    "თორმეტი სიტყვა, ზუსტად ამ თანმიმდევრობით. ვისაც ისინი აქვს, შენი ბალანსიც აქვს.",
  "wallet.backup.verify_body":
    "ფრაზა, რომელიც არავის ჩაუწერია, უარესია, ვიდრე ფრაზის არქონა, რადგან უსაფრთხოების ბადესავით გამოიყურება, რომელიც სინამდვილეში არ არსებობს. ორი სიტყვა დასადასტურებლად.",
  "wallet.backup.verify_mismatch": "არ ემთხვევა. შეამოწმე შენი ჩაწერილი ასლი.",
  "wallet.backup.restore_body":
    "შეიყვანე თორმეტი სიტყვა. Airhop თავიდან გამოითვლის შენს მონეტებს და თითოეულ ზარაფხანას ჰკითხავს, რომელს აწერდა ხელს, ასე რომ ბალანსი ზარაფხანის ჩანაწერებიდან ბრუნდება.",
  "wallet.backup.warn_secret":
    "ვინც მათ წაიკითხავს, შენს ბალანსს წაიღებს. ნუ გადაიღებ ეკრანის სურათს და ნუ შეინახავ ამ ტელეფონზე.",
  "wallet.backup.warn_paper":
    "ჩაწერე ისინი ქაღალდზე და შეინახე უსაფრთხო ადგილას. თუ ტელეფონი დაიკარგა, Airhop მათ ხელახლა ვერ გაჩვენებს.",
  "wallet.backup.warn_scope":
    "ისინი მხოლოდ შენს ecash-ს აღადგენს. შენი ვინაობა, მიმოწერები და კონტაქტები არ არის დაფარული.",
  "wallet.backup.warn_mints":
    "აღდგენას ზარაფხანისთვის კითხვა უწევს, თუ რომელ მონეტებს აწერდა ხელს, ამიტომ ჩაიწერე შენი ზარაფხანების სია სიტყვების გვერდით.",
  "wallet.backup.preparing": "მზადდება…",
  "wallet.backup.show_phrase": "ჩემი ფრაზის ჩვენება",
  "wallet.backup.your_phrase": "შენი აღდგენის ფრაზა",
  "wallet.backup.write_down": "ჩაიწერე ესენი",
  "wallet.backup.copy_phrase": "აღდგენის ფრაზის კოპირება ბუფერში",
  "wallet.backup.copy_clipboard": "ბუფერში კოპირება",
  "wallet.backup.written_down": "ჩავიწერე",
  "wallet.backup.check_copy": "შეამოწმე შენი ასლი",
  "wallet.backup.confirm": "დადასტურება",
  "wallet.backup.restore_title": "აღდგენა ფრაზიდან",
  "wallet.backup.phrase_placeholder": "თორმეტი სიტყვა, გამოყოფილი ხარვეზებით",
  "wallet.backup.no_mints_yet":
    "ჯერ ზარაფხანები დამატებული არ არის. აღდგენას კონკრეტული ზარაფხანისთვის კითხვა უწევს, ამიტომ ჯერ დაამატე ის, რომლებსაც იყენებდი.",
  "wallet.backup.scanning": "სკანირდება…",
  "wallet.backup.restore_progress":
    "{mint} · გასაღებების ნაკრები {step} / {total}",
  "wallet.backup.will_scan":
    "დასკანერდება: {mints}. ზარაფხანას, რომელიც არ დაგიმატებია, არასოდეს ეკითხებიან, ამიტომ იქაური ბალანსი უხილავი რჩება.",
  "wallet.backup.word_n": "სიტყვა {position}",
  "wallet.backup.unreachable_mints":
    "ვერ მივწვდით: {mints}. იქაური ბალანსი კვლავ არსებობს. სცადე უკეთესი კავშირისას.",
  "wallet.backup.nothing_recovered":
    "დასკანერებული ზარაფხანებიდან არაფერი აღდგა.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "მოვნიშნოთ მიღებულად?",
  "wallet.delivered.body":
    "ეს საბოლოოდ ათავისუფლებს {amount} {unit}-ს. თუ სინამდვილეში არასოდეს მისულა, დაბრუნებას ვეღარ შეძლებ.",
  "wallet.delivered.body_generic":
    "ეს საბოლოოდ ათავისუფლებს დარეზერვებულ თანხას. თუ სინამდვილეში არასოდეს მისულა, დაბრუნებას ვეღარ შეძლებ.",
  "wallet.delivered.cancel": "ჯერ არა",
  "wallet.delivered.confirm": "მან მიიღო",
  "wallet.reclaim.title": "დავაბრუნოთ ეს ტოკენი?",
  "wallet.reclaim.body":
    "{amount} {unit} შენს ბალანსში ბრუნდება, ხოლო შენ მიერ გადაცემული ტოკენი ზარაფხანასთან კავშირისთანავე აღარ იმუშავებს. თუ მანამდე გამოისყიდიან, ფული მათ დარჩებათ.",
  "wallet.reclaim.keep": "მოლოდინში დატოვება",
  "wallet.reclaim.confirm": "დაბრუნება",
  "wallet.reclaim.claimed_title": "მათ ის უკვე გამოისყიდეს",
  "wallet.reclaim.claimed_body":
    "ზარაფხანის თქმით ეს ტოკენი უკვე გამოსყიდულია, ასე რომ {amount} {unit} მათ მიაღწია და შენს ბალანსში არაფერი დაბრუნებულა.",
  "wallet.copied.token_body":
    "ტოკენი შენს ბუფერშია. ის აქ დარეზერვებული რჩება, სანამ მიღებულად არ მონიშნავ, ამიტომ თუ პირველი მცდელობა ჩავარდა, ხელახლა ჩასვამ.",
  "wallet.copied.refused_token_body":
    "ტოკენი შენს ბუფერშია. ეს საფულე მას აღარ ითვლის, ამიტომ შეგიძლია დაუბრუნო მას, ვინც გამოგიგზავნა.",
  "wallet.copied.phrase_body":
    "ჩასვი პაროლების მენეჯერში და შემდეგ გაასუფთავე ბუფერი. სხვა აპლიკაციებს ბუფერის წაკითხვა შეუძლიათ, ზოგიერთ კონფიგურაციაში კი ის შენს სხვა მოწყობილობებზეც სინქრონდება.",
  "wallet.refresh.failed": "განახლება ვერ მოხერხდა",
  "wallet.refresh.partly": "ნაწილობრივ განახლდა",
  "wallet.refresh.done": "განახლდა",
  "wallet.refresh.unreachable":
    "ვერ მივწვდით {mints}-ს. დანარჩენი ყველაფერი განახლებულია.",
  "wallet.refresh.swapped":
    "{amount} {unit} დადასტურდა და ახალ ecash-ზე გაიცვალა.",
  "wallet.refresh.secured":
    "{amount} {unit} ახლა შენი აღდგენის ფრაზითაა დაფარული.",
  "wallet.refresh.refused":
    "{amount} {unit} ზარაფხანამ უარყო და შენი ბალანსიდან მოიხსნა. ტოკენი აქტივობაში რჩება.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ჯერ კიდევ ზარაფხანას ელოდება და მოგვიანებით დადასტურდება.",
  "wallet.refresh.all_confirmed":
    "აქ ყველაფერი უკვე დადასტურებული იყო ზარაფხანასთან.",
  "wallet.pending.reserved_desc":
    "აწყობილი და დარეზერვებული, მიწოდება დაუდასტურებელი. მონეტები შენი ბალანსიდან გამოტანილია, რომ ორჯერ ვერ დაიხარჯოს.",
  "wallet.pending.locked_desc":
    "უკვე დაკეტილია მიმღების გასაღებზე, ამიტომ მხოლოდ მას შეუძლია დახარჯოს. უბრალოდ ჯერ არ მიუღწევია. გააზიარე ტოკენი დასასრულებლად.",
  "wallet.pending.show_qr": "ამ ტოკენის QR კოდად ჩვენება",
  "wallet.pending.copy_again": "ტოკენის ხელახლა კოპირება",
  "wallet.pending.share_again": "ტოკენის ხელახლა გაზიარება",
  "wallet.pending.mark_delivered": "მიღებულად მონიშვნა",
  "wallet.pending.delivered": "მიღებულია",
  "wallet.pending.reclaim_into": "ამ ტოკენის დაბრუნება შენს ბალანსში",
  "wallet.activity.title": "აქტივობა",
  "wallet.activity.none": "ჯერ არაფერია",
  "wallet.activity.none_hint":
    "ecash ახალია შენთვის? შეეხე ზემოთ {help}-ს, რომ ნახო, როგორ მუშაობს.",
  "wallet.activity.show_fewer": "ნაკლები გადახდის ჩვენება",
  "wallet.activity.show_less": "ნაკლების ჩვენება",
  "wallet.activity.received_unconfirmed": "მიღებულია, დაუდასტურებელი",
  "wallet.activity.received": "მიღებულია",
  "wallet.activity.receive_failed": "მიღება ვერ მოხერხდა",
  "wallet.activity.reclaimed": "დაბრუნებულია",
  "wallet.activity.send_failed": "გაგზავნა ვერ მოხერხდა",
  "wallet.activity.sent": "გაგზავნილია",
  "wallet.activity.status_pending": "მოლოდინში",
  "wallet.activity.status_failed": "ვერ მოხერხდა",
  "wallet.activity.status_reclaimed": "დაბრუნებული",
  "wallet.activity.status_expired": "ვადაგასული",
  "wallet.activity.ln_deposit": "შევსება Lightning-ით",
  "wallet.activity.ln_withdrawal": "Lightning-ის გატანა",
  "wallet.activity.nutzap_received": "Nutzap მიღებულია",
  "wallet.activity.nutzap_claiming": "Nutzap, მიმდინარეობს მიღება",
  "wallet.activity.spent_removed": "დახარჯული მონეტები წაიშალა",
  "wallet.activity.refreshed": "ზარაფხანასთან შემოწმდა",
  "wallet.activity.refreshing": "მოწმდება ზარაფხანასთან",
  "wallet.activity.copy_refused": "უარყოფილი ტოკენის კოპირება",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "მეში ოფლაინია",
  "wallet.mesh_offline_body":
    "მეშის სერვისი არ მუშაობს, ამიტომ ტოკენის გადასაცემი არავინაა. ის დარეზერვებული რჩება „აქტივობაში“.",
  "wallet.xfer.route_mesh": "პირდაპირ მის მოწყობილობას გადაეცა მეშით.",
  "wallet.xfer.route_nostr":
    "ის ბლუთუზის რადიუსს გარეთ იყო, ამიტომ ინტერნეტით წავიდა.",
  "wallet.xfer.route_courier":
    "ახლა მისკენ გზა არ არის. სხვა მოწყობილობები წაიღებენ და მიიტანენ, როცა რომელიმე მას მიწვდება.",
  "wallet.xfer.route_queued":
    "ჯერ ვერ მივწვდებით. რიგშია და გაიგზავნება, როგორც კი შესაძლებელი გახდება.",
  "wallet.xfer.route_too_large_airhop":
    "ზედმეტად დიდია ინტერნეტით ან სხვა მოწყობილობებით გასაგზავნად. ბლუთუზით გაიგზავნება, როცა ის ისევ რადიუსში მოხვდება, ან ახლავე გადასახდელად გააზიარე ტოკენი „აქტივობიდან“.",
  "wallet.xfer.route_too_large":
    "ზედმეტად დიდია მისკენ ნებისმიერი გზისთვის: ამ ზომის ტოკენი მხოლოდ Airhop-ის მქონე ტელეფონს აღწევს ბლუთუზით. გადასახდელად გააზიარე ის „აქტივობიდან“.",
  "wallet.xfer.mesh_offline_body":
    "მეშის სერვისი არ მუშაობს, ამიტომ ტოკენის გადაცემის გზა არ არსებობს. არაფერი ჩამოჭრილა.",
  "wallet.xfer.could_not_send": "გაგზავნა ვერ მოხერხდა",
  "wallet.xfer.inexact_body":
    "შენი მონეტები ოფლაინში ზუსტად {amount} {unit}-ს ვერ ქმნიან. ყველაზე პატარა ტოკენი, რომელსაც ააწყობ, არის {spend} {unit}, დამატებული {extra} {unit} კი მას რჩება დაბრუნების გარეშე.\n\nინტერნეტთან დაკავშირებულ მდგომარეობაში ზარაფხანაში განახლება შენს მონეტებს ისეთ ნომინალებად ყოფს, რომ ზუსტი გამოვიდეს.",
  "wallet.xfer.send_amount": "{amount}-ის გაგზავნა",
  "wallet.xfer.mesh_offline": "მეში ოფლაინია",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "დაკეტილია მის გასაღებზე და გამოქვეყნებულია Nostr-ზე. ის მისია, ონლაინ არის თუ არა.",
  "wallet.pay.rail_nutzap_dm":
    "დაკეტილია მის გასაღებზე. რელემ არ მიიღო, ამიტომ შეტყობინების სახით მივიდა.",
  "wallet.pay.rail_nutzap_undelivered":
    "დაკეტილია მის გასაღებზე, მაგრამ ჯერ ვერაფერმა წაიღო. რიგშია, ტოკენი კი „აქტივობაში“.",
  "wallet.pay.final":
    "დაკეტილი გადახდები არ ბრუნდება: ახლა ამ მონეტების დახარჯვა მხოლოდ მის გასაღებს შეუძლია.",
  "wallet.pay.reclaimable":
    "აქტივობის განყოფილებიდან დაბრუნებადი რჩება, სანამ არ დაადასტურებ, რომ მივიდა.",
  "wallet.pay.why_no_relay": "ასე გაიგზავნა, რადგან რელესთან კავშირი არ იყო.",
  "wallet.pay.why_no_shared_mint":
    "ასე გაიგზავნა, რადგან არცერთ ზარაფხანაში, რომელსაც მიმღები იღებს, საკმარისი თანხა არ გაქვს.",
  "wallet.pay.why_no_nutzap_info":
    "ასე გაიგზავნა, რადგან მიმღებს nutzap-ის ინფორმაცია არ გამოუქვეყნებია (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} {name}-ს",
  "wallet.pay.thread_receipt":
    "გააგზავნე {amount} {unit}, დაკეტილი მის გასაღებზე.",
  "wallet.pay.title": "ecash-ის გაგზავნა",
  "wallet.pay.to": "{name}-ს",
  "wallet.pay.amount": "თანხა sat-ებში",
  "wallet.pay.memo": "შენიშვნა (არასავალდებულო, საჯარო)",
  "wallet.pay.send": "გაგზავნა",
  "wallet.pay.sending": "იგზავნება…",
  "wallet.pay.action": "ecash-ის გაგზავნა",
  "wallet.pay.confirm_title": "გაეგზავნოს {amount} {unit} {name}-ს?",
  "wallet.pay.confirm_final":
    "ის მათ გასაღებზეა ჩაკეტილი. გაგზავნის შემდეგ უკან ვეღარ დაიბრუნებთ.",
  "wallet.pay.confirm_reclaimable":
    "სანამ მიიღებენ, შეგიძლია დაიბრუნო აქტივობის განყოფილებიდან.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "კამერასთან წვდომა",
  "wallet.scan.camera_purpose": "დაასკანერო ecash QR კოდი",
  "wallet.scan.photo_label": "ფოტოებთან წვდომა",
  "wallet.scan.photo_purpose": "წაიკითხო ecash QR სურათიდან",
  "wallet.scan.no_token": "ამ სურათში ecash ტოკენი არ მოიძებნა.",
  "wallet.scan.no_invoice": "ამ სურათში Lightning ინვოისი არ მოიძებნა.",
  "wallet.scan.unreadable": "ამ სურათის წაკითხვა ვერ მოხერხდა.",
  "wallet.scan.camera_failed":
    "კამერის გაშვება ვერ მოხერხდა. დახურე სხვა კამერის აპლიკაციები და სცადე ხელახლა.",
  "wallet.scan.close": "სკანერის დახურვა",
  "wallet.scan.on_device":
    "ის ამ მოწყობილობაზე იკითხება; არაფერი არსად არ იგზავნება.",
  "wallet.scan.aim_token": "მიმართე ecash QR კოდზე.",
  "wallet.scan.aim_invoice": "მიმართე Lightning ინვოისის QR კოდზე.",
  "wallet.scan.title_token": "ecash-ის სკანირება",
  "wallet.scan.title_invoice": "ინვოისის სკანირება",
  "wallet.scan.title_any": "QR კოდის სკანირება",
  "wallet.scan.aim_any": "მიმართე ტოკენის, ინვოისის ან npub-ის QR კოდზე.",
  "wallet.scan.no_any": "ამ სურათში ტოკენი, ინვოისი ან npub არ მოიძებნა.",
  "wallet.scan.not_usable": "Airhop-ს აქ ამ QR კოდის გამოყენება არ შეუძლია.",
  "wallet.scan.use_camera_a11y": "სკანირება კამერით",
  "wallet.scan.use_camera": "კამერის გამოყენება",
  "wallet.scan.pick_image_a11y": "QR კოდის წაკითხვა შენახული სურათიდან",
  "wallet.scan.pick_image": "ფოტოებიდან არჩევა",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "რა არის Cashu?",
  "wallet.explain.intro":
    "Cashu არის ecash ბიტკოინისთვის. ტოკენი არის სტრიქონი, რომელიც ფულად ღირს ყველასთვის, ვისაც უჭირავს, და რომელსაც ზარაფხანა ბრმად აწერს ხელს, ისე რომ ვერ იგებს, ვინ რა დახარჯა. ანგარიშების და შესვლის გარეშე. Airhop არასოდეს ინახავს შენს ფულს: შენი მონეტები ამ ტელეფონზეა და მათ შენ მიერ არჩეული ზარაფხანები გამოსცემენ.",
  "wallet.explain.send": "გაგზავნა",
  "wallet.explain.send_desc":
    "თანხას აქცევს ტოკენად, რომელსაც ახლომდებარე კვანძს ბლუთუზით გადასცემ, ან ტექსტად გააზიარებ. მუშაობს ინტერნეტის გარეშე. მონეტები დარეზერვებული რჩება, სანამ არ დაადასტურებ, რომ მივიდა.",
  "wallet.explain.receive": "მიღება",
  "wallet.explain.receive_desc":
    "ჩასვი ტოკენი დასამატებლად. ონლაინ ის მაშინვე იცვლება ზარაფხანაში, რაც მას დამტკიცებულად შენს ხდის. ოფლაინში დაუდასტურებლად ინახება და ზარაფხანასთან ავტომატურად დადასტურდება, როგორც კი ისევ ონლაინ იქნები.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "იხდის Nostr-ის ვინაობისთვის. თუ ის NIP-61 nutzap-ის ინფორმაციას აქვეყნებს, ecash მის გასაღებზე იკეტება, ისე რომ მხოლოდ მას შეუძლია დახარჯოს. თუ არა, უკან იხევს დაშიფრულ პირად შეტყობინებამდე. სჭირდება ინტერნეტი.",
  "wallet.explain.add_mint": "ზარაფხანის დამატება",
  "wallet.explain.add_mint_desc":
    "ინახავს ზარაფხანას, რომელიც შენს ecash-ს გამოსცემს და გამოისყიდის, და ინახავს მის საჯარო გასაღებებს, რომ მისი ტოკენები ოფლაინში შემოწმდეს. აირჩიე ისეთი, რომელსაც იქ დაგროვილ ბალანსს ანდობდი.",
  "wallet.explain.phrase": "აღდგენის ფრაზა",
  "wallet.explain.phrase_desc":
    "შენი მონეტები გამოითვლება თორმეტი სიტყვიდან, რომელსაც საფულე თავიდანვე ქმნის, ამიტომ ახალ ტელეფონს შეუძლია ბალანსი აღადგინოს იმით, რომ შენს ზარაფხანებს ჰკითხოს, რომელ მონეტებს აწერდნენ ხელს. სანამ არ ნახავ და ჩაიწერ, ისინი მხოლოდ ამ ტელეფონზე არსებობს.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "საფულე ჩაკეტილია",
  "wallet.err.mint_unreachable": "ზარაფხანა მიუწვდომელია",
  "wallet.err.tor_blocked": "დაბლოკილია Tor-ის ჩართვისას",
  "wallet.err.insufficient": "ბალანსი არ არის საკმარისი",
  "wallet.err.exact_amount": "ზუსტად ამ თანხის გაგზავნა შეუძლებელია",
  "wallet.err.no_mint": "ზარაფხანა არ არის",
  "wallet.err.mint_unsupported": "ზარაფხანას ეს არ შეუძლია",
  "wallet.err.mint_refused": "ზარაფხანამ უარი თქვა",
  "wallet.err.unreadable": "წაუკითხავი ტოკენი",
  "wallet.err.rejected": "ტოკენი უარყოფილია",
  "wallet.err.already_spent": "უკვე დახარჯულია",
  "wallet.err.change_pending": "გადახდილია, ხურდა მოლოდინშია",
  "wallet.svc.mint_unreachable": "ზარაფხანას ვერ მივწვდით.",
  "wallet.svc.mint_http_error": "ზარაფხანამ შეცდომით უპასუხა (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS-ზე ზარაფხანასთან მოთხოვნები Tor-ით არ გადის.",
  "wallet.svc.tor_ios_body":
    "iOS-ზე Tor მხოლოდ Nostr-ს ფარავს, ამიტომ ეს მოთხოვნა ზარაფხანას ღია ქსელით მიაღწევდა და შენს IP-ს ამ ecash-თან დააკავშირებდა. ჩართე {setting} პარამეტრებში, ან ჯერ გამორთე Tor. მეშით ecash-ის გაგზავნა და მიღება მაინც მუშაობს.",
  "wallet.svc.internet_off":
    "ინტერნეტი გამორთულია, ამიტომ ზარაფხანასთან დაკავშირება შეუძლებელია.",
  "wallet.svc.internet_off_body":
    "ჩართე {setting} პარამეტრებში. ახლომყოფებთან ecash-ის გაგზავნა და მიღება კვლავ მუშაობს.",
  "wallet.svc.keys_uncached":
    "ამ ზარაფხანის გასაღებები ამ მოწყობილობაზე არ ინახება.",
  "wallet.svc.keys_uncached_body":
    "გახსენი საფულე ერთხელ ონლაინ, რომ ჩამოიტანო ისინი.",
  "wallet.svc.phrase_invalid": "ეს აღდგენის ფრაზა არასწორია.",
  "wallet.svc.phrase_invalid_body":
    "მოძებნე არასწორად აკრეფილი ან გამოტოვებული სიტყვა. ფრაზას ჩაშენებული საკონტროლო ჯამი აქვს, ამიტომ ერთი არასწორი სიტყვა მთელს აფუჭებს.",
  "wallet.svc.phrase_unreadable":
    "შენი აღდგენის ფრაზის წაკითხვა ამ ტელეფონზე ვერ მოხერხდა.",
  "wallet.svc.phrase_unreadable_body":
    "არაფერი შეცვლილა და ახალი ფრაზა არ შექმნილა. სცადე ხელახლა, როცა ტელეფონი განბლოკილი იქნება. მანამდე შენი ecash კვლავ მუშაობს.",
  "wallet.svc.need_mint": "ჯერ დაამატე მინიმუმ ერთი ზარაფხანა.",
  "wallet.svc.need_mint_body":
    "აღდგენა მუშაობს ზარაფხანისთვის კითხვით, თუ რომელ მონეტებს აწერდა ხელს შენთვის, ამიტომ მან უნდა იცოდეს, ვის ჰკითხოს.",
  "wallet.svc.restored": "აღდგენილია აღდგენის ფრაზიდან",
  "wallet.svc.storage_locked": "საფულის საცავი ჩაკეტილია.",
  "wallet.svc.storage_locked_body":
    "Airhop შენს ecash-ს ინახავს დაშიფრულ ფაილში, რომლის გასაღებიც მოწყობილობის საკვანძოშია. განბლოკე მოწყობილობა და ხელახლა გახსენი აპლიკაცია.",
  "wallet.svc.bad_url": "ეს სწორი URL არ არის.",
  "wallet.svc.needs_https": "ზარაფხანის URL უნდა იწყებოდეს https://-ით.",
  "wallet.svc.refuse_http":
    "უარს ვამბობთ ზარაფხანის გამოყენებაზე დაუცველი http-ით.",
  "wallet.svc.refuse_http_body":
    "ქსელის გზაზე მყოფ ნებისმიერს შეეძლო შენი ecash-ის წაკითხვა ან შეცვლა. გამოიყენე https:// ზარაფხანა.",
  "wallet.svc.mint_not_saved": "ზარაფხანის შენახვა ვერ მოხერხდა.",
  "wallet.svc.unreadable_token": "ეს წაკითხვადი Cashu ტოკენი არ არის.",
  "wallet.svc.unreadable_token_body":
    "ტოკენები იწყება cashuA-ით ან cashuB-ით. შეამოწმე, ხომ არაფერი მოწყდა კოპირებისას.",
  "wallet.svc.keyset_unknown":
    "ეს ტოკენი თავისი ზარაფხანის ახალ გასაღებებს იყენებს.",
  "wallet.svc.keyset_unknown_body":
    "მათ მისაღებად ზარაფხანასთან დაკავშირება ახლა შეუძლებელია. არაფერი დაკარგულა: ხელახლა მიიღე, როცა ონლაინ იქნები.",
  "wallet.svc.keyset_rotated": "ზარაფხანამ ახლახან შეცვალა თავისი გასაღებები.",
  "wallet.svc.keyset_rotated_body":
    "მან მოთხოვნა უარყო, სანამ რამე გადაადგილდებოდა, ამიტომ შენი ბალანსი არ შეცვლილა. სცადე ხელახლა ერთ წუთში.",
  "wallet.svc.wrong_mint":
    "ამ ტოკენს ხელი არ მოაწერა იმ ზარაფხანამ, რომელსაც ის ასახელებს.",
  "wallet.svc.wrong_mint_body":
    "სულ მცირე ერთი მონეტის ხელმოწერა არ ემთხვევა ზარაფხანის გასაღებებს. არაფერი დამატებულა.",
  "wallet.svc.unit_mismatch":
    "ამ ტოკენის მონეტები არ არის იმ ვალუტაში, რომელსაც ის ასახელებს.",
  "wallet.svc.unit_mismatch_body":
    "მონიშნულია როგორც {label}, მაგრამ მისი ზოგიერთი მონეტა გამოშვებულია {actual}-ში. სთხოვე გამგზავნს ახალი ტოკენი. არაფერი დამატებულა.",
  "wallet.svc.locked_other": "ეს მონეტები სხვის საფულეზეა დაკეტილი.",
  "wallet.svc.locked_other_body":
    "მათი მიღება მხოლოდ იმას შეუძლია, ვისზეც დაიკეტა. არაფერი დამატებულა.",
  "wallet.svc.coins_refused":
    "ზარაფხანამ ეს მონეტები უარყო, ამიტომ ისინი აღარ ითვლება. ტოკენი აქ ინახება, თუ მისი უკან გაგზავნა გინდა.",
  "wallet.svc.coins_unredeemable":
    "ამ მონეტების გამოსყიდვა ამ ზარაფხანაში შეუძლებელია, ამიტომ ისინი აღარ ითვლება. ტოკენი აქ ინახება, თუ მისი უკან გაგზავნა გინდა.",
  "wallet.svc.reclaim_refused":
    "ზარაფხანამ ამ გაგზავნის მონეტები უკან არ მიიღო, ამიტომ ისინი აღარ ითვლება. მათი ტოკენი აქ ინახება, რომ დააკოპირო.",
  "wallet.svc.locked_ours_offline": "ეს გადახდა შენს საფულეზეა დაკეტილი.",
  "wallet.svc.locked_ours_offline_body":
    "მიიღე, როცა ონლაინ იქნები. მანამდე მას სხვა ვერავინ წაიღებს.",
  "wallet.svc.offline_cap":
    "ოფლაინ რეჟიმში დაუდასტურებელი ecash-ის ლიმიტი თითო ზარაფხანაზე არის {limit}.",
  "wallet.svc.offline_unchecked": "ამ ecash-ის შემოწმება ოფლაინ შეუძლებელია.",
  "wallet.svc.claim_online_body":
    "მიიღე, როცა ონლაინ იქნები და ზარაფხანა შეძლებს მის დადასტურებას.",
  "wallet.svc.already_spent": "ეს ecash უკვე დახარჯულია.",
  "wallet.svc.already_spent_body":
    "ვინც ეს ტოკენი გამოგზავნა, ჯერ თვითონ გამოისყიდა, ან იგივე ტოკენი სხვასაც გაუგზავნა.",
  "wallet.svc.amount_positive": "შეიყვანე ნულზე მეტი თანხა.",
  "wallet.svc.coins_raced": "ეს მონეტები ახლახან სხვა გადახდამ გამოიყენა.",
  "wallet.svc.coins_raced_body":
    "არაფერი ჩამოჭრილა. სცადე ხელახლა და საფულე სხვა ნაკრებს აირჩევს.",
  "wallet.svc.no_ecash": "ჯერ ecash არ არის.",
  "wallet.svc.no_ecash_body":
    "დაამატე ზარაფხანა და შეავსე Lightning-ით, ან მიიღე ტოკენი ვინმესგან.",
  "wallet.svc.split_across_mints":
    "შენი ბალანსი რამდენიმე ზარაფხანაშია გაბნეული.",
  "wallet.svc.mint_says_spent":
    "ზარაფხანამ ეს ecash უკვე დახარჯულად დააფიქსირა.",
  "wallet.svc.issue_against_invoice":
    "გამოსცეს ecash Lightning ინვოისის საფუძველზე",
  "wallet.svc.pay_invoice": "გადაიხადოს Lightning ინვოისი",
  "wallet.svc.unknown_deposit": "უცნობი შევსება.",
  "wallet.svc.invoice_expired_before": "ინვოისს ვადა გაუვიდა გადახდამდე.",
  "wallet.svc.invoice_expired": "ამ ინვოისს ვადა გაუვიდა.",
  "wallet.svc.invoice_unpaid": "ინვოისი ჯერ არ გადახდილა.",
  "wallet.svc.payment_unknown_after":
    "{reason} გადახდის სტატუსი უცნობია; შემოწმდება მომდევნო განახლებისას.",
  "wallet.svc.melt_change_pending": "შენი ინვოისი გადახდილია.",
  "wallet.svc.melt_change_pending_body":
    "ზარაფხანას ჯერ არ დაუბრუნებია გამოუყენებელი მარშრუტიზაციის საკომისიო. ის ავტომატურად მიიღება მომდევნო განახლებისას, და ამასობაში არაფერი იკარგება.",
  "wallet.svc.mint_did_not_pay":
    "ზარაფხანამ ეს ინვოისი არ გადაიხადა. შენი ბალანსი არ შეცვლილა.",
  "wallet.svc.not_an_invoice": "ეს Lightning ინვოისი არ არის.",
  "wallet.svc.not_an_invoice_body":
    "ჩასვი bolt11 ინვოისი, რომელიც lnbc-ით იწყება.",
  "wallet.svc.insufficient_for_invoice":
    "ამ ინვოისისთვის ბალანსი არ არის საკმარისი.",
  "wallet.svc.coins_raced_invoice_body":
    "არაფერი ჩამოჭრილა და ინვოისიც არ გადახდილა. სცადე ხელახლა.",
  "wallet.svc.same_mint": "აირჩიე სხვა დანიშნულების ზარაფხანა.",
  "wallet.svc.same_mint_body":
    "წყარო და დანიშნულება ერთი და იგივე ზარაფხანაა, ამიტომ გადასატანი არაფერია.",
  "wallet.svc.quote_failed_retried":
    "შეთავაზება ვერ მოხერხდა, გაერთიანება ხელახლა სცადეს",
  "wallet.svc.amount_unfit_retried":
    "თანხა არ მოერგო, გაერთიანება ხელახლა სცადეს",
  "wallet.svc.cannot_size": "ამ გადარიცხვის ზომის განსაზღვრა ვერ მოხერხდა.",
  "wallet.svc.insufficient_at_mint": "{mint}-ში ბალანსი არ არის საკმარისი.",
  "wallet.svc.inexact_title":
    "შენი მონეტები ოფლაინში ზუსტად {amount} {unit}-ს ვერ ქმნიან.",
  "wallet.svc.inexact_detail":
    "ყველაზე პატარა ტოკენი, რომელსაც გააგზავნი, არის {spend} {unit}. ოფლაინში ხურდა არ არსებობს, ამიტომ დამატებული {extra} {unit} მიმღებს რჩება.",
  "wallet.svc.spend_changed":
    "ეს გაგზავნა ახლა {spend} {unit} დაჯდება, იმაზე მეტი, რაზეც დათანხმდი.",
  "wallet.svc.spend_changed_body":
    "შენი მონეტები შეიცვალა, სანამ ფიქრობდი. არაფერი გაგზავნილა. სცადე ხელახლა, რომ ახალი თანხა ნახო.",
  "wallet.svc.no_single_mint":
    "არცერთ ცალკეულ ზარაფხანას არ აქვს {amount} {unit}. სხვადასხვა ზარაფხანის ecash ერთ ტოკენში ვერ გაერთიანდება: ჯერ გააერთიანე ერთ ზარაფხანაში, ან გააგზავნე ცალკეული თანხებით.",
  "wallet.svc.have_tried_send":
    "გაქვს {total} {unit}, გაგზავნა კი სცადე {amount}.",
  "wallet.svc.invoice_needs":
    "ამ ინვოისს სჭირდება {total} {unit} მარშრუტიზაციის რეზერვის ჩათვლით, შენ კი გაქვს {balance}.",
  "wallet.svc.nothing_to_move": "{mint}-ს გადასატანი {unit} არ აქვს.",
  "wallet.svc.consolidate_memo": "გაერთიანება {mint}-იდან",
  "wallet.svc.cannot_size_detail":
    "Lightning-ის მარშრუტიზაციის საკომისიოს შემდეგ {from}-ს {to}-ში სასარგებლო თანხის გადატანა არ შეუძლია. სცადე კონკრეტული, უფრო მცირე თანხის გადატანა.",
  "wallet.svc.mint_cannot": "{mint}-ს არ შეუძლია {action}.",
  "wallet.svc.no_nut": "ზარაფხანა NUT-{nut}-ს არ აცხადებს.",
  "wallet.svc.unknown_mint":
    "ეს გადახდა ისეთ ზარაფხანას ასახელებს, რომელსაც არ იყენებ.",
  "wallet.svc.unknown_mint_body":
    "თუ ენდობი, ჯერ თვითონ დაამატე ეს ზარაფხანა; არაფერი გამოისყიდება იმ ზარაფხანიდან, რომელიც არ აგირჩევია.",
  "wallet.svc.locked_undelivered":
    "დაკეტილია მის გასაღებზე, მაგრამ ჯერ არ მიწოდებულა. გააზიარე ტოკენი ამ ტრანზაქციიდან დასასრულებლად.",
  "wallet.svc.swap_lost":
    "ზარაფხანამ ეს გაცვლა არასოდეს დაასრულა, ამიტომ მის საფუძველზე არაფერი გამოცემულა.",
  "wallet.svc.mint_lost":
    "ზარაფხანამ ეს შევსება გასცა, მაგრამ მისი მონეტების აღდგენა ვერ მოხერხდა. აღდგენის ფრაზიდან აღდგენა დააბრუნებს მათ.",
  "wallet.svc.swap_unreadable":
    "ეს გაცვლა ისეთი სახით შეინახა, რომელსაც ეს ვერსია ვერ იმეორებს.",
  "wallet.svc.lock_in_doubt": "ეს გადახდა შესაძლოა შესრულდა, შესაძლოა არა.",
  "wallet.svc.lock_in_doubt_body":
    "სხვა არაფერი გაგზავნილა. მონეტები დაკავებულია, სანამ ზარაფხანა შედეგს დაადასტურებს. თუ გადახდა შესრულდა, ჩაკეტილი ტოკენი გამოჩნდება აქტივობაში გადასაცემად. თუ არა, მონეტები დაბრუნდება.",
  "wallet.svc.send_spent_by_swap":
    "ეს მონეტები შენს საფულეში გადაიცვალა, სანამ ტოკენს მიიღებდნენ, ამიტომ მისი მიღება აღარ შეიძლება. თანხა შენს ბალანსშია.",
  "wallet.svc.payment_in_doubt_body":
    "მონეტები დაკავებულია, სანამ ზარაფხანა შედეგს დაადასტურებს, რაც შემდეგი განახლებისას ხელახლა შემოწმდება. მანამდე ეს ინვოისი ხელახლა არ გადაიხადო.",
  "wallet.svc.mint_removed":
    "ეს ზარაფხანა წაშალე, ამიტომ ამას აღარ ვადევნებთ თვალს.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "გადამოწმებულია QR-ით",
  "contacts.qr.keys_unverified": "გასაღებები მიღებულია, გადამოწმებული არა",
  "contacts.qr.not_verified": "ჯერ გადამოწმებული არ არის",
  "contacts.qr.message": "შეტყობინება",
  "contacts.qr.add": "კონტაქტის დამატება",
  "contacts.qr.scan_title": "QR კოდის სკანირება",
  "contacts.qr.aim": "მიმართე კამერა მის QR კოდზე",
  "contacts.qr.add_desc": "მისწვდი იმას, ვინც მეშში ახლოს არ არის.",
  "contacts.qr.peer_id_hint":
    "კვანძის ID 16 სიმბოლოა. საკონტაქტო კოდი airhop:-ით იწყება.",
  "contacts.qr.or_scan": "ან დაასკანერე მისი QR",
  "contacts.qr.trust_note":
    "მხოლოდ ის QR, რომელსაც შენი კამერით სკანერებ, ადასტურებს მის გასაღებს. ჩასმულ კოდს მისი გასაღებები მოაქვს, მაგრამ არა იმის მტკიცებულება, რომ მისგანაა.",
  "contacts.qr.peer_id": "კვანძის ID ან საკონტაქტო კოდი",
  "contacts.qr.peer_id_placeholder": "ჩასვი ID ან საკონტაქტო კოდი",
  "contacts.qr.scan_camera_a11y": "QR კოდის სკანირება კამერით",
  "contacts.qr.scan_camera_desc": "გამოიყენე შენი კამერა",
  "contacts.qr.upload_a11y": "QR სურათის ატვირთვა გალერეიდან",
  "contacts.qr.upload": "ატვირთვა გალერეიდან",
  "contacts.qr.upload_desc": "აირჩიე შენახული QR სურათი",
  "contacts.qr.scan_a11y": "კონტაქტის დამატება QR კოდის სკანირებით",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "ჩასვი 16-სიმბოლოიანი კვანძის ID, airhop://peer/… ბმული, ან საკონტაქტო კოდი.",
  "contacts.scan.camera_label": "კამერასთან წვდომა",
  "contacts.scan.camera_purpose": "დაასკანერო კონტაქტის QR კოდი",
  "contacts.scan.camera_needed":
    "სკანირებისთვის საჭიროა კამერასთან წვდომა. კვანძის ID-ით მაინც შეგიძლია დამატება.",
  "contacts.scan.camera_failed":
    "კამერის გაშვება ვერ მოხერხდა. დახურე სხვა კამერის აპლიკაციები და სცადე ხელახლა.",
  "contacts.scan.photo_label": "ფოტოებთან წვდომა",
  "contacts.scan.photo_purpose": "დაასკანერო შენახული QR კოდი",
  "contacts.scan.photo_needed":
    "სურათის ასარჩევად საჭიროა ფოტოებთან წვდომა. კვანძის ID-ით მაინც შეგიძლია დამატება.",
  "contacts.scan.no_qr": "ამ სურათში Airhop-ის QR კოდი არ მოიძებნა.",
  "contacts.scan.unreadable": "ამ სურათიდან QR კოდის წაკითხვა ვერ მოხერხდა.",
  "contacts.scan.bitchat_expired":
    "ამ bitchat-ის კოდს ვადა გაუვიდა. სთხოვე, ხელახლა გახსნას თავისი QR.",
  "contacts.scan.tampered":
    "ეს QR კოდი არასწორია: მისი გასაღებები შემოწმებას ვერ გადის. შესაძლოა შეცვლილია.",
  "contacts.scan.key_conflict":
    "მისთვის უკვე სხვა გასაღები გაქვს, ამიტომ არაფერი შეცვლილა. მის ჩასანაცვლებლად მისი კოდი პირისპირ დაასკანერე.",
  "contacts.scan.already_added": "უკვე შენს კონტაქტებშია",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "ელოდება კამერასთან წვდომას…",
  "contacts.verify.camera_off": "კამერა გამორთულია",
  "contacts.verify.open_settings": "პარამეტრების გახსნა",
  "contacts.verify.verified": "გადამოწმებულია",
  "contacts.verify.different": "სხვა კონტაქტი",
  "contacts.verify.scan_again": "ხელახლა სკანირება",
  "contacts.verify.failed": "გადამოწმება ვერ მოხერხდა",
  "contacts.verify.done": "მზადაა",
  "contacts.verify.title": "{name}-ის გადამოწმება",
  "contacts.verify.aim": "მიმართე კამერა მის QR კოდზე",
  "contacts.verify.camera_off_body":
    "ჩართე კამერასთან წვდომა პარამეტრებში, რომ QR-ით გადაამოწმო.",
  "contacts.verify.match_body":
    "{name}-ის გასაღები ემთხვევა. ამ კონტაქტს ენდობი.",
  "contacts.verify.different_body":
    "ეს QR სხვას ეკუთვნის. სთხოვე {name}-ს, თავისი კოდი აჩვენოს.",
  "contacts.verify.tampered_body":
    "ეს QR შეცვლილს ჰგავს: მისი გასაღებები შემოწმებას ვერ გადის.",
  "contacts.verify.choose_title": "როგორ გინდა შემოწმება?",
  "contacts.verify.choose_body":
    "ორივე ადასტურებს, რომ ამ ტელეფონზე არსებული გასაღებები ნამდვილად {name}-ისაა.",
  "contacts.verify.method_scan": "მისი კოდის სკანირება",
  "contacts.verify.method_scan_sub": "ის შენთან ერთადაა",
  "contacts.verify.method_compare": "კოდის შედარება",
  "contacts.verify.method_compare_sub": "წაუკითხეთ ერთმანეთს ზარის დროს",
  "contacts.verify.no_keys":
    "ამ კონტაქტის გასაღებები ჯერ არ არის. მისწერე, ან დაასკანერე მისი კოდი, როცა შეხვდებით.",
  "contacts.verify.compare_title": "წაუკითხეთ ეს ერთმანეთს",
  "contacts.verify.compare_body":
    "წაუკითხე შენი კოდი {name}-ს, რომ თავის ტელეფონზე შეამოწმოს. შემდეგ მის მიერ წაკითხული კოდი აქ მის კოდს შეადარე. თითოეული თქვენგანი მეორეს საკუთარ ტელეფონზე ნიშნავს გადამოწმებულად. bitchat ასეთ სიტყვებს არ აჩვენებს, ამიტომ მის ნაცვლად დაასკანერე მისი კოდი.",
  "contacts.verify.your_code": "შენი კოდი",
  "contacts.verify.their_code": "მისი კოდი",
  "contacts.verify.codes_match": "მისი კოდი ემთხვევა",
  "contacts.verify.codes_differ": "მისი კოდი არ ემთხვევა",
  "contacts.verify.codes_differ_body":
    "ამ ტელეფონზე არსებული გასაღებები შეიძლება {name}-ს არ ეკუთვნოდეს. სანამ ამ ჩატს ენდობი, პირადად დაასკანერე მისი კოდი.",
  "contacts.verify.compared_body":
    "{name}-ის წაკითხული კოდი ემთხვევა, ამიტომ ამ ტელეფონზე ის გადამოწმებულია. შენ ის თავის ტელეფონზე გადაგამოწმებს.",

  // ---- Settings: shared chrome ----
  "settings.back": "უკან",
  "settings.opens_externally": "{label}, იხსნება აპლიკაციის გარეთ",
  "settings.share_peer_id": "შენი კვანძის ID-ის გაზიარება",
  "settings.share_id_short": "ID-ის გაზიარება",
  "settings.share_app": "Airhop-ის აპლიკაციის გაზიარება",
  "settings.share_app_short": "აპის გაზიარება",
  "settings.share_app_dialog": "მიიღე Airhop",
  "settings.share_app_unsupported": "ეს დაყენება ვერ გაზიარდება",
  "settings.share_app_unsupported_body":
    "Airhop-ის ეს ასლი რამდენიმე ნაწილად არის დაყენებული და ერთ ფაილად ვერ გაზიარდება. სანაცვლოდ, ჩამოტვირთე ერთფაილიანი ვერსია GitHub Releases-დან.",
  "settings.peer_id_sheet.title": "შენი კვანძის ID",
  "settings.peer_id_sheet.copy": "კვანძის ID-ის კოპირება",
  "settings.peer_id_sheet.note":
    "ეს მხოლოდ მაშინ მუშაობს, როცა ორივე ბლუთუზის რადიუსში ხართ. იმისთვის, რომ ვინმემ ნებისმიერი ადგილიდან მოგწეროს, სანაცვლოდ შენი QR კოდი გააზიარე.",

  // ---- Settings: search ----
  "settings.search.placeholder": "პარამეტრების ძებნა…",
  "settings.search.a11y": "პარამეტრების ძებნა",
  "settings.search.close": "ძებნის დახურვა",
  "settings.search.clear": "ძებნის გასუფთავება",
  "settings.search.hint":
    "იპოვე ნებისმიერი პარამეტრი სახელით, სადაც არ უნდა იყოს.",
  "settings.search.no_results": "„{query}“-ის შესაბამისი პარამეტრი არ არის",

  // ---- Settings: hub rows ----
  "settings.section.general": "ზოგადი",
  "settings.section.general_desc":
    "არჩევითი ფუნქციები, გაგზავნის გაუქმება, მედია, საწყისზე დაბრუნება",
  "settings.section.privacy": "პირადულობა და უსაფრთხოება",
  "settings.section.privacy_desc":
    "Airhop-ის დაბლოკვა, შეტყობინებები, დაბლოკილი კვანძები",
  "settings.section.network": "ქსელი და რელეები",
  "settings.section.network_desc":
    "ინტერნეტზე გადასვლა, Nostr რელეები, bitchat-თან თავსებადობა",
  "settings.section.permissions": "ნებართვები",
  "settings.section.permissions_desc":
    "ბლუთუზი, მდებარეობა, შეტყობინებები, კამერა, მიკროფონი",
  "settings.section.storage": "საცავი და მონაცემები",
  "settings.section.diagnostics": "დიაგნოსტიკა",

  // ---- Settings: group headings ----
  "settings.group.transports": "გადამზიდები",
  "settings.group.internet": "ინტერნეტი",
  "settings.group.nearby": "ახლოს",
  "settings.group.sync": "სინქრონიზაცია",
  "settings.group.messages": "შეტყობინებები",
  "settings.group.local": "ლოკალური",
  "settings.group.media": "მედია",
  "settings.group.reset": "საწყისზე დაბრუნება",
  "settings.group.always_on": "ყოველთვის ჩართული",
  "settings.group.notifications": "შეტყობინებები",
  "settings.group.lock": "აპის დაბლოკვა",
  "settings.group.blocked": "დაბლოკილი",
  "settings.group.theme": "თემა",
  "settings.group.font": "შრიფტი",
  "settings.group.language": "ენა",
  "settings.section.diagnostics_desc":
    "კავშირის მდგომარეობა და ახლომდებარე მოწყობილობები",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ბლუთუზ-კავშირები",
  "settings.diag.ble_links_desc":
    "მოწყობილობები, რომლებთანაც ეს ტელეფონი პირდაპირაა დაკავშირებული",
  "settings.diag.lan": "ლოკალური ქსელი",
  "settings.diag.lan_desc": "ერთ Wi-Fi ქსელში მყოფი ტელეფონები",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ტელეფონიდან ტელეფონამდე როუტერის გარეშე",
  "settings.diag.wifi_active": "მუშაობს",
  "settings.diag.wifi_unsupported": "ამ მოწყობილობაზე მხარდაჭერილი არ არის",
  "settings.diag.wifi_permission": "დაბლოკილია ნებართვით",
  "settings.diag.wifi_unavailable": "ამჟამად მიუწვდომელია",
  "settings.diag.wifi_unpaired": "არაფერია დაწყვილებული",
  "settings.diag.wifi_unknown": "ელოდება რადიოს",
  "settings.diag.relays": "Nostr რელეები",
  "settings.diag.relays_desc":
    "გამოიყენება მდებარეობის არხებისა და ინტერნეტით მისაწვდომობისთვის",
  "settings.diag.connected": "დაკავშირებულია",
  "settings.diag.disconnected": "არ არის დაკავშირებული",
  "settings.diag.peer_direct": "პირდაპირი კავშირი",
  "settings.diag.peer_relayed": "მოისმინა სხვა მოწყობილობის მეშვეობით",
  "settings.diag.peer_relay_direct": "სარელეო კვანძი · პირდაპირი კავშირი",
  "settings.diag.peer_relay_relayed":
    "სარელეო კვანძი · მოისმინა სხვა მოწყობილობის მეშვეობით",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "სიგნალის მაჩვენებელი არ არის",
  "settings.diag.no_peers": "მიღწევადობის ზონაში არავინაა",
  "settings.diag.gcs_size": "ფილტრის ზომა",
  "settings.diag.gcs_size_desc":
    "ყველაზე დიდი სინქრონიზაციის ფილტრი, რომელიც ეთერში გავიდა",
  "settings.diag.fpr": "ცრუ დადებითის მაჩვენებელი",
  "settings.diag.fpr_desc": "რამდენად ხშირად ამბობს ფილტრი, რომ პაკეტი გვაკლია",
  "settings.diag.footnote":
    "აქ არაფრის შეცვლა შეიძლება. ეს მნიშვნელობები ფიქსირებულია, რომ Airhop bitchat-თან თავსებადი დარჩეს.",
  "settings.diag.share": "დიაგნოსტიკის გაზიარება",
  "settings.diag.share_desc":
    "ტრანსპორტისა და პარამეტრების მდგომარეობა ხარვეზის ანგარიშისთვის. არასოდეს შეტყობინებები, სახელები ან გასაღებები.",
  "settings.diag.share_fallback":
    "გაზიარება ვერ გაიხსნა. სანაცვლოდ ანგარიში დაკოპირდა.",
  "settings.section.storage_desc": "მოხმარება და ქეში",
  "settings.section.appearance": "გარეგნობა",
  "settings.section.appearance_desc": "თემა, შრიფტი და ენა",
  "settings.section.help": "დახმარება და უკუკავშირი",
  "settings.section.help_desc":
    "დაგვიკავშირდი, შეგვატყობინე შეცდომა, ან წაიკითხე ხშირად დასმული კითხვები",
  "settings.section.support": "მხარდაჭერა",
  "settings.section.support_desc": "დაეხმარე, რომ განვითარება არ შეწყდეს",
  "settings.section.about": "შესახებ",
  "settings.section.about_desc": "ვერსია, ცვლილებების ჩამონათვალი და კოდი",

  // ---- Settings: general ----
  "settings.general.undo": "გაგზავნის გაუქმება",
  "settings.general.undo_a11y": "გაგზავნის გაუქმება: {value}",
  "settings.general.quality_a11y": "ატვირთვის ხარისხის დაყენება {value}-ზე",
  "settings.general.undo_desc":
    "ცოტა ხნით აკავებს გაგზავნილ შეტყობინებას, რომ გასვლამდე უკან წაიღო",
  "settings.general.undo_off_desc": "იგზავნება მაშინვე, გაუქმების გარეშე",
  "settings.general.undo_2": "2 წამი",
  "settings.general.undo_2_desc": "სწრაფი შანსი, უკან წაიღო",
  "settings.general.undo_10": "10 წამი",
  "settings.general.undo_10_desc": "ყველაზე გრძელი ფანჯარა",
  "settings.general.quality": "ატვირთვის ხარისხი",
  "settings.general.quality_desc":
    "ეხება კამერიდან ან ბიბლიოთეკიდან გაგზავნილ ფოტოებს. ნებისმიერ შემთხვევაში, ყოველი ფოტო მეშისთვის მორგებულია.",
  "settings.general.quality_low": "დაბალი",
  "settings.general.quality_low_desc":
    "ყველაზე პატარა ფოტოები, ყველაზე სწრაფად იგზავნება",
  "settings.general.quality_medium": "საშუალო",
  "settings.general.quality_medium_desc": "დეტალისა და სიჩქარის ბალანსი",
  "settings.general.quality_high": "მაღალი",
  "settings.general.quality_high_desc": "ინარჩუნებს ყველაზე მეტ დეტალს",
  "settings.general.show_media": "მედიის ავტომატური ჩვენება",
  "settings.general.show_media_desc":
    "ფოტოები და ვიდეოები ჩნდება მიმოწერაში, ან შეხებამდე დამალული რჩება",
  "settings.general.spam_filter": "სპამის ფილტრი",
  "settings.general.spam_filter_desc":
    "მალავს საჯარო შეტყობინებებს მათგან, ვინც ძალიან სწრაფად წერს, იმეორებს თავს ან ბმულებით ავსებს ჩატს. პირადი შეტყობინებები არასოდეს იფილტრება.",
  "settings.general.reset": "პარამეტრების საწყისზე დაბრუნება",
  "settings.general.media_retention": "მედიის შენახვა",
  "settings.general.media_retention_desc":
    "ფოტოები, ვიდეოები, ხმოვანი ჩანაწერები და ფაილები არჩეული დროის შემდეგ იშლება",
  "settings.general.media_retention_sheet":
    "აირჩიე, რამდენ ხანს დარჩეს მედია ამ მოწყობილობაზე. წაშლილი მედია აღდგენას არ ექვემდებარება.",
  "settings.general.retention_7_desc":
    "ყველაზე ნაკლები კვალი. საუკეთესოა, თუ რისკი თავად ტელეფონია.",
  "settings.general.retention_14_desc":
    "შუალედური ვარიანტი ერთი-ორი კვირისთვის სიგნალის გარეშე.",
  "settings.general.retention_30_desc":
    "ყველაზე დიდხანს ინახავს მიმოწერებს წასაკითხად და დისკზეც ყველაზე მეტს იკავებს.",
  "settings.general.message_retention": "ქრობადი შეტყობინებები",
  "settings.general.message_retention_default":
    "ნაგულისხმევი ტაიმერი ახალი ჩატებისთვის",
  "settings.general.message_retention_default_desc":
    "ახალი პირადი შეტყობინებებისთვის და ამ ტელეფონზე ოთახების, არხებისა და ჯგუფებისთვის",
  "settings.general.message_retention_default_sheet":
    "ახალი პირადი შეტყობინებები ამ ტაიმერით იწყება და ნებისმიერ თქვენგანს შეუძლია მისი შეცვლა ჩატში. ოთახები, არხები და ჯგუფები მას მხოლოდ ამ ტელეფონზე მისდევენ, თითოეული შეტყობინების მოსვლიდან. ეკრანის ანაბეჭდების აცილება შეუძლებელია, ხოლო პირად შეტყობინებაში გამოგზავნილი გადახდები რჩება, სანამ არ მიიღებთ.",
  "settings.general.message_retention_off_desc":
    "შეტყობინებები რჩება, სანამ ჩატს არ გაასუფთავებ ან არ დატოვებ",
  "settings.general.message_retention_1_desc":
    "ყველაზე ცოტას ტოვებს, თუ რისკი თავად ტელეფონია",
  "settings.general.message_retention_7_desc":
    "ერთი კვირა წასაკითხად, მერე ქრება",
  "settings.general.message_retention_30_desc":
    "საუბრებს ყველაზე დიდხანს ინახავს წასაკითხად",
  "settings.general.message_retention_confirm_title":
    "წაიშალოს ძველი შეტყობინებები?",
  "settings.general.message_retention_confirm_1":
    "ოთახების, არხების, ჯგუფებისა და მდებარეობის არხიდან დაწყებული ჩატების 1 დღეზე ძველი შეტყობინებები მათ მედიასთან ერთად ახლავე წაიშლება ამ ტელეფონიდან. სხვა პირად შეტყობინებებს საკუთარი ტაიმერები აქვს. ამის გაუქმება შეუძლებელია.",
  "settings.general.message_retention_confirm_7":
    "ოთახების, არხების, ჯგუფებისა და მდებარეობის არხიდან დაწყებული ჩატების 7 დღეზე ძველი შეტყობინებები მათ მედიასთან ერთად ახლავე წაიშლება ამ ტელეფონიდან. სხვა პირად შეტყობინებებს საკუთარი ტაიმერები აქვს. ამის გაუქმება შეუძლებელია.",
  "settings.general.message_retention_confirm_30":
    "ოთახების, არხების, ჯგუფებისა და მდებარეობის არხიდან დაწყებული ჩატების 30 დღეზე ძველი შეტყობინებები მათ მედიასთან ერთად ახლავე წაიშლება ამ ტელეფონიდან. სხვა პირად შეტყობინებებს საკუთარი ტაიმერები აქვს. ამის გაუქმება შეუძლებელია.",
  "settings.general.reset_desc":
    "აბრუნებს პარამეტრებს საწყის მდგომარეობაში, შენს ვინაობას, შეტყობინებებს, კონტაქტებსა და საფულეს კი ხელუხლებლად ტოვებს",
  "settings.general.reset_title": "დავაბრუნოთ პარამეტრები საწყისზე?",
  "settings.general.reset_body":
    "პარამეტრები საწყისს უბრუნდება, მათ შორის გარეგნობა, ენა, შეტყობინებები, გაგზავნის გაუქმება და კავშირი (კარიბჭე, მეშ-ხიდი, რელეები). Airhop-ის დაბლოკვა, შეტყობინებებისა და მედიის შენახვის ვადა, ინტერნეტის გადამრთველი, Tor და მისი ხიდები და შენი სტატუსი ისე რჩება, როგორც დააყენე. შენი ვინაობა, შეტყობინებები, კონტაქტები და საფულე ხელუხლებელი რჩება.",
  "settings.general.reset_confirm": "დაბრუნება",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "წინსვლის საიდუმლოება",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet პირად შეტყობინებებზე ყოველთვის ჩართულია",
  "settings.security.signed_packets": "ხელმოწერილი პაკეტები",
  "settings.security.signed_packets_desc":
    "ყოველი პაკეტი ხელმოწერილია Ed25519-ით",
  "settings.security.hide_previews": "შეტყობინებების წინასწარი ხედის დამალვა",
  "settings.security.hide_previews_desc":
    "გამგზავნსა და შეტყობინებას ჩაკეტილი ეკრანიდან შორს ინახავს, რომელიც მათ განბლოკვის გარეშე აჩვენებს",
  "settings.security.ring_alerts": "ზარის შეტყობინებები",
  "settings.security.ring_alerts_desc":
    "ზარის მთავარი გადამრთველი. გამორთვა მაშინვე უარყოფს ყველა ზარს, მიუხედავად იმისა, რაც შენ დართე ცალკეულ კონტაქტებს.",
  "settings.security.background_notice": "ფონური შეტყობინება",
  "settings.security.background_notice_desc":
    "დაადუმეთ ან დამალეთ. შეტყობინებების გაფრთხილებები ჩართული რჩება.",
  "settings.security.no_blocked": "დაბლოკილი კვანძები არ არის",
  "settings.security.no_blocked_desc":
    "დაბლოკილ კვანძებს არ შეუძლიათ მოგწერონ და მეშის ჩანართზეც არ ჩანან",
  "settings.security.unblock_title": "ამ კვანძის განბლოკვა",
  "settings.security.unblock": "განბლოკვა",
  "settings.security.unblock_peer": "{name}-ის განბლოკვა",
  "settings.security.unblock_body":
    "{name} ისევ შეძლებს მოგწეროს და ახლოს ყოფნისას მეშის ჩანართზეც დაბრუნდება.",
  "settings.security.app_lock": "Airhop-ის დაბლოკვა",
  "settings.security.app_lock_desc":
    "Airhop-ის გასახსნელად მოითხოვს ტელეფონის ეკრანის დაბლოკვას (Face ID, თითის ანაბეჭდი ან კოდი). თუ ეკრანის დაბლოკვას ოდესმე მოხსნი, ეს თავისით გაითიშება და გარეთ არ დაგტოვებს.",
  "settings.security.app_lock_auth_prompt":
    "აპის დაბლოკვის ჩასართავად დაადასტურე, რომ შენ ხარ",
  "settings.security.app_lock_after": "ავტომატური დაბლოკვა",
  "settings.security.app_lock_after_desc":
    "რამდენ ხანს შეიძლება დარჩეს Airhop ფონურ რეჟიმში, სანამ ხელახლა მოითხოვს.",
  "settings.security.lock_immediately": "დაუყოვნებლივ",
  "settings.security.lock_after_1m": "1 წუთის შემდეგ",
  "settings.security.lock_after_5m": "5 წუთის შემდეგ",
  "settings.security.lock_after_30m": "30 წუთის შემდეგ",
  "settings.security.app_lock_no_screen_lock": "ჯერ დააყენე ეკრანის დაბლოკვა",
  "settings.security.app_lock_no_screen_lock_body":
    "აპის დაბლოკვა Airhop-ს ტელეფონის საკუთარი ეკრანის დაბლოკვით ხსნის, ამ ტელეფონს კი ის არ აქვს. დაამატე კოდი, PIN ან ნიმუში ტელეფონის პარამეტრებში და მერე ჩართე ეს.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ინტერნეტზე გადასვლა",
  "settings.network.internet_desc":
    "აგრძელებს Nostr რელეებით, როცა მეშის კვანძები რადიუსს გარეთაა",
  "settings.network.internet_off_title": "გამოვრთოთ ინტერნეტი?",
  "settings.network.internet_off_body":
    "Airhop მხოლოდ ბლუთუზზე იმუშავებს. ის წყვეტს ნებისმიერ Nostr რელესთან კავშირს, ხოლო Tor, ინტერნეტ-კარიბჭე და მეშ-ხიდი შეჩერდება, სანამ ინტერნეტი არ დაბრუნდება. ახლომდებარე ბლუთუზ-მიმოწერა მაინც მუშაობს.",
  "settings.network.turn_off": "გამორთვა",
  "settings.network.discovery": "გეო-რელეების აღმოჩენა",
  "settings.network.discovery_desc":
    "ავტომატურად ირჩევს უახლოეს რელეებს მდებარეობის უჯრისთვის 300-ზე მეტი განაწილებული რელედან",
  "settings.network.discovery_needs_relay": "ჯერ დაამატე მორგებული რელე",
  "settings.network.discovery_needs_relay_body":
    "სწორედ ავტომატური აღმოჩენა მიმართავს Airhop-ს უახლოეს რელეებზე. მისი გამორთვა მხოლოდ მაშინ აქვს აზრი, როცა ქვემოთ საკუთარ რელეებს დაამაგრებ, ამიტომ ჯერ დაამატე ერთი მაინც.",
  "settings.network.custom_only_title":
    "გამოვიყენოთ მხოლოდ შენი მორგებული რელეები?",
  "settings.network.custom_only_body":
    "მდებარეობის არხები და მეშ-ხიდი შეწყვეტს უახლოესი რელეების ავტომატურ არჩევას და მხოლოდ შენს დამატებულებს გამოიყენებს. ამან შეიძლება მისაწვდომობა შეამციროს, და შესაძლოა bitchat-ის მომხმარებლებს აღარ შეხვდე, რომლებიც უახლოეს რელეებზე იყრიან თავს.",
  "settings.network.custom": "მორგებული რელეები",
  "settings.network.custom_desc":
    "დაამატე შენი რელეები მდებარეობის არხებისა და მეშ-ხიდისთვის",
  "settings.network.dm_relays": "შეტყობინებების რელეები",
  "settings.network.dm_relays_desc":
    "პირადი შეტყობინებები და პირადი არხები ყოველთვის ამათ იყენებენ. მორგებული რელეები მათ არ ცვლის.",
  "settings.network.discovery_back_on": "გეო-რელეების აღმოჩენა ისევ ჩართულია",
  "settings.network.discovery_back_on_body":
    "ეს შენი უკანასკნელი მორგებული რელე იყო. მდებარეობის არხებს გამოსაქვეყნებელი ადგილი სჭირდებათ, ამიტომ Airhop-მა ისევ დაიწყო უახლოესი რელეების ავტომატური არჩევა.",
  "settings.network.add_relay": "რელეს დამატება",
  "settings.network.remove_relay": "{url}-ის წაშლა",
  "settings.network.add_short": "დამატება",
  "settings.network.relay_duplicate": "ეს რელე უკვე შენს სიაშია.",
  "settings.network.relay_invalid":
    "შეიყვანე რელეს სწორი ჰოსტი, მაგალითად relay.example.com. პორტი მხოლოდ მაშინაა საჭირო, თუ რელე ნაგულისხმევს არ იყენებს. IP მისამართები და ლოკალური სახელები დაუშვებელია.",
  "settings.network.lan": "ლოკალური ქსელი",
  "settings.network.lan_desc":
    "მიაღწიე იმავე Wi-Fi-ზე მყოფებს, iPhone-სა და Android-ს შორისაც. ქსელის სხვა მოწყობილობებს შეუძლიათ დაინახონ, რომ Airhop-ს იყენებ.",
  "settings.network.lan_searching": "ამ ქსელში Airhop-ის მოწყობილობა არ არის",
  "settings.network.lan_active": "დაკავშირებულია ამ ქსელში",
  "settings.network.lan_unavailable": "არ ხარ Wi-Fi ქსელში",
  "settings.network.lan_permission":
    "ლოკალურ ქსელზე წვდომა Airhop-ისთვის გამორთულია",
  "settings.network.lan_unsupported": "ამ მოწყობილობაზე მიუწვდომელია",
  "settings.network.lan_foreground":
    "ჩერდება, როცა Airhop ფონურ რეჟიმშია. Bluetooth აგრძელებს მუშაობას.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "ფოტოებისა და ფაილების უფრო სწრაფი გადაცემა ერთი პლატფორმის ორ ტელეფონს შორის. Bluetooth ყველაფერს მაინც ატარებს.",
  "settings.network.wifi_unstable":
    "შეჩერებულია. ამ ტელეფონზე მუდმივად აფერხებდა Wi-Fi-ს. ხელახლა საცდელად გამორთე და ჩართე.",
  "settings.network.wifi_pair": "დაწყვილება",
  "settings.network.wifi_paired": "დაწყვილებული მოწყობილობები",
  "settings.network.wifi_pair_find": "მოწყობილობის პოვნა",
  "settings.network.wifi_pair_find_desc":
    "მოძებნე ახლომდებარე iPhone, რომელიც თავს აჩვენებს. ორივეს სჭირდება iOS 26 ან უფრო ახალი.",
  "settings.network.wifi_pair_show": "ამ iPhone-ის ჩვენება",
  "settings.network.wifi_pair_show_desc":
    "მიეცი ახლომდებარე iPhone-ს საშუალება იპოვოს ეს. ერთი ეძებს, მეორე თავს აჩვენებს, ერთდროულად.",
  "settings.network.wifi_pair_find_action": "აირჩიე ახლომდებარე iPhone",
  "settings.network.wifi_pair_show_action": "გახადე ეს iPhone აღმოჩენადი",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware ამჟამად მიუწვდომელია",
  "settings.network.wifi_pair_forget": "წაშალე დაწყვილება Settings აპში",
  "settings.network.bitchat": "bitchat-თან თავსებადობა",
  "settings.network.bitchat_desc":
    "იგივე BLE მეში, რაც bitchat-ს, სრულად თავსებადი. ეს ყოველთვის ჩართულია და გამორთვა შეუძლებელია.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "ფონურ რეჟიმში მუშაობა",
  "settings.conn.background_desc":
    "მეში მუშაობს მაშინაც, როცა Airhop დახურულია",
  "settings.conn.background_on_title": "დავტოვოთ მეში მომუშავე?",
  "settings.conn.background_on_body":
    "Airhop აგრძელებს გადაცემასა და მიღებას დახურვის შემდეგაც, ამიტომ შეტყობინებები შენს გარეშეც მოდის. ამ დროს Android მუდმივ შეტყობინებას აჩვენებს.",
  "settings.conn.background_off_title": "შევაჩეროთ მეში Airhop-ის დახურვისას?",
  "settings.conn.background_off_body":
    "შეტყობინებები მხოლოდ Airhop-ის გახსნისას მოვა, და ეს ტელეფონი ახლომდებარეებისთვის გადაცემას შეწყვეტს. მუდმივი შეტყობინება გაქრება.",
  "settings.conn.autostart": "ავტომატური გაშვება",
  "settings.conn.autostart_desc":
    "გადატვირთავს ქსელს ტელეფონის გადატვირთვის შემდეგ",
  "settings.conn.autostart_on_title": "გაეშვას Airhop გადატვირთვის შემდეგ?",
  "settings.conn.autostart_on_body":
    "Airhop თავად გაეშვება და ხელახლა შეუერთდება ქსელს შენი ტელეფონის შემდეგი გადატვირთვისას, ისე რომ ამის შესახებ შეტყობინება არ გამოჩნდება. ზოგიერთი მწარმოებელი ამას ბლოკავს, თუ ამასთანავე საკუთარ ბატარეის პარამეტრებშიც არ დართავ.",
  "settings.conn.autostart_off_title": "შეწყდეს გაშვება გადატვირთვის შემდეგ?",
  "settings.conn.autostart_off_body":
    "Airhop დახურული დარჩება შენი ტელეფონის გადატვირთვის შემდეგ, სანამ თავად არ გახსნი.",
  "settings.conn.live_voice": "პირდაპირი ხმა",
  "settings.conn.live_voice_desc": "ესაუბრე ახლომდებარე ადამიანებს რაციასავით",
  "settings.conn.live_voice_on_title": "ჩავრთოთ პირდაპირი ხმა?",
  "settings.conn.live_voice_on_body":
    "მიკროფონის დაკავებისას შენი ხმა ბლუთუზის რადიუსში ყველას მიდის მაშინვე, როცა ლაპარაკობ, მათი ხმა კი შენს ტელეფონზე ისმის. როცა ხელს გაუშვებ, იგივე აუდიო ხმოვან ჩანაწერადაც გაიგზავნება.",
  "settings.conn.live_voice_off_title": "გამოვრთოთ პირდაპირი ხმა?",
  "settings.conn.live_voice_off_body":
    "მიკროფონის დაკავებისას სანაცვლოდ ხმოვანი ჩანაწერი იწერება. ის იგზავნება, როცა ხელს გაუშვებ, და სანამ არ ჩართავენ, არავინ გაიგონებს.",
  "settings.conn.live_video": "პირდაპირი ვიდეო",
  "settings.conn.live_video_desc":
    "გაუზიარე კამერა ახლომყოფებს და უყურე მათსას",
  "settings.conn.live_video_on_title": "ჩავრთოთ პირდაპირი ვიდეო?",
  "settings.conn.live_video_on_body":
    "შეძლებ კამერით ეთერში გასვლას ბლუთუზის რადიუსში მყოფებისთვის, მათი ეთერები კი შენს ჩატებში გამოჩნდება და ამ ტელეფონზე ჩაიწერება.",
  "settings.conn.live_video_off_title": "გამოვრთოთ პირდაპირი ვიდეო?",
  "settings.conn.live_video_off_body":
    "ეთერში ვეღარ გახვალ, სხვების ეთერები კი აღარ გამოჩნდება და აღარ ჩაიწერება. მოკლე ეთერი მაინც ჩვეულებრივ ვიდეოდ მოვა.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor-ით მიმართვა",
  "settings.conn.tor_desc":
    "მიმართე Nostr-ის ტრაფიკი Tor-ით დამატებითი პირადულობისთვის",
  "settings.conn.tor_on_title": "მივმართოთ Nostr-ის ტრაფიკი Tor-ით?",
  "settings.conn.tor_on_body":
    "რელეები შენს IP მისამართს ვეღარ დაინახავენ. დაკავშირება უფრო დიდხანს გრძელდება და შეტყობინებებიც უფრო ნელა მოდის. ბლუთუზზე ეს არ მოქმედებს.",
  "settings.conn.tor_off_title": "გამოვრთოთ Tor-ით მიმართვა?",
  "settings.conn.tor_off_body":
    "Nostr-ის ტრაფიკი შენს ჩვეულებრივ კავშირს უბრუნდება, ამიტომ რელეები შენს IP მისამართს ისევ დაინახავენ. ორივე შემთხვევაში ბლუთუზზე ეს არ მოქმედებს.",
  "settings.conn.tor_unavailable": "ამ ბილდში Tor-ით მიმართვა მიუწვდომელია.",
  "settings.conn.tor_timeout":
    "Tor ჯერ არ დაკავშირებულა. ის ჩართული რჩება და ცდას აგრძელებს; მეშის ჩანართი გეტყვის, როდის დაიწყო მიმართვა, ან თუ ეს ქსელი მას ბლოკავს.",
  "settings.conn.tor_failed": "Tor ვერ გაეშვა. სცადე ხელახლა ცოტა ხანში.",
  "settings.conn.tor_bad_bridges":
    "Tor-მა ვერ გამოიყენა ეს ხიდის ხაზები. შეამოწმე ისინი ან აირჩიე სხვა კავშირი.",
  "settings.conn.tor_port_busy":
    "პორტს, რომელიც Tor-ს სჭირდება, სხვა აპლიკაცია იყენებს, ხშირად სხვა აპლიკაცია, რომელშიც Tor მუშაობს. დახურე ის და შემდეგ სცადე ხელახლა.",
  "settings.tor.status": "Tor-ის სტატუსი",
  "settings.tor.connection": "კავშირი",
  "settings.tor.mode_off": "პირდაპირი",
  "settings.tor.mode_off_desc":
    "პირდაპირ უკავშირდება Tor-ს. ყველაზე სწრაფი, თუმცა ამ ქსელის დამკვირვებელი დაინახავს, რომ Tor-ს იყენებ.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "მალავს, რომ Tor-ს იყენებ, და მუშაობს იქაც, სადაც ხიდები დაბლოკილია. ყველაზე ნელი დასაკავშირებლად.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "მალავს, რომ Tor-ს იყენებ. Snowflake-ზე სწრაფია, თუმცა ეს ხიდები საჯაროა და ზოგი ქსელი ბლოკავს.",
  "settings.tor.mode_custom": "საკუთარი ხიდები",
  "settings.tor.mode_custom_desc":
    "გამოიყენე obfs4 ან WebTunnel ხიდის ხაზები bridges.torproject.org-იდან. სცადე ეს, როცა დანარჩენები ვერ მუშაობს.",
  "settings.tor.custom_placeholder": "ჩასვი თითო ხიდის ხაზი თითო სტრიქონში",
  "settings.tor.custom_apply_hint": "დასაკავშირებლად შეეხე ველის გარეთ.",
  "settings.tor.custom_empty": "ჯერ დაამატე ერთი ხიდის ხაზი მაინც.",
  "settings.tor.recovered":
    "წინა ჯერზე Tor-ის გაშვება არ დასრულდა, ამიტომ ინტერნეტ-ტრაფიკი შეჩერებულია. სცადე ხელახლა ან გამორთე Tor, რომ მის გარეშე გახვიდე ინტერნეტში.",
  "settings.tor.retry": "ხელახლა ცდა",
  "settings.conn.mint_clearnet": "ზარაფხანის ტრაფიკის დაშვება ღია ქსელით",
  "settings.conn.mint_clearnet_desc":
    "iOS-ზე Tor მხოლოდ Nostr-ს ფარავს. დატოვე გამორთული, რომ ზარაფხანის მოთხოვნები დაიბლოკოს; ორივე შემთხვევაში მეშით ecash მაინც მუშაობს.",
  "settings.conn.gateway": "ინტერნეტ-კარიბჭე",
  "settings.conn.gateway_desc":
    "ასესხე შენი კავშირი ახლომდებარე ოფლაინ ტელეფონს, რომ მან მაინც მისწვდეს მდებარეობის არხებს",
  "settings.conn.gateway_on_title": "ჩავრთოთ ინტერნეტ-კარიბჭე?",
  "settings.conn.gateway_on_body":
    "ახლომდებარე ტელეფონები, რომლებსაც საკუთარი კავშირი არ აქვთ, მდებარეობის არხების შეტყობინებებს შენით გააგზავნიან და მიიღებენ. ეს იყენებს შენს მობილურ ინტერნეტსა და ბატარეას. ეს შეტყობინებები ავტორების მიერ ხელმოწერილი საჯარო პოსტებია, ამიტომ იმას, რაც გადის, წაიკითხავ, მაგრამ ვერ შეცვლი.",
  "settings.conn.gateway_off_title": "გამოვრთოთ ინტერნეტ-კარიბჭე?",
  "settings.conn.gateway_off_body":
    "ახლომდებარე ოფლაინ ტელეფონები შენით მდებარეობის არხებს ვეღარ მისწვდებიან. შენს შეტყობინებებზე ეს არ მოქმედებს.",
  "settings.conn.bridge": "მეშ-ხიდი",
  "settings.conn.bridge_desc":
    "დააკავშირე ამ ზონის საჯარო #bluetooth მიმოწერა რადიუსს გარეთ მყოფ სხვა ბლუთუზ-ჯგუფთან ინტერნეტით",
  "settings.conn.bridge_on_title": "ჩავრთოთ მეშ-ხიდი?",
  "settings.conn.bridge_on_body":
    "შენი საჯარო #bluetooth შეტყობინებები ინტერნეტით შენს უბანში გამოქვეყნდება, ამიტომ ბლუთუზის რადიუსს მიღმა მყოფებიც წაიკითხავენ. შენი ტელეფონი შენი ინტერნეტით ახლომდებარე ტელეფონების ხიდით გადაცემულ შეტყობინებებსაც გადაიტანს. პირადი შეტყობინებები ხიდით არასოდეს გადადის, „მხოლოდ ახლოს“ კი ცალკეულ შეტყობინებას ადგილზე ტოვებს.",
  "settings.conn.bridge_off_title": "გამოვრთოთ მეშ-ხიდი?",
  "settings.conn.bridge_off_body":
    "შენი საჯარო #bluetooth შეტყობინებები ისევ ბლუთუზის რადიუსში რჩება, შენი ტელეფონი კი სხვებისთვის ხიდით გადაცემულ შეტყობინებებს აღარ გადაიტანს. შეტყობინებები, რომლებსაც ახლომდებარე ხიდი ბლუთუზით მოიტანს, აქ მაინც გამოჩნდება.",
  "settings.conn.bridge_needs_location": "მეშ-ხიდს მდებარეობა სჭირდება",
  "settings.conn.bridge_needs_location_desc":
    "ის შენს უბანს მდებარეობის მიხედვით პოულობს. დაუშვი მდებარეობა, რომ ხიდი ამუშავდეს.",
  "settings.conn.grant_location": "მდებარეობის ნებართვის მიცემა",
  "settings.conn.grant_short": "დაშვება",
  "settings.conn.internet_off": "ინტერნეტი გამორთულია",
  "settings.conn.internet_off_desc":
    "Tor, ხიდი და კარიბჭე ინტერნეტს იყენებენ. მათ გამოსაყენებლად ჩართე ინტერნეტზე გადასვლა ქსელის განყოფილებაში.",
  "settings.conn.turn_on": "ჩართვა",
  "settings.conn.turn_off": "გამორთვა",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ბლუთუზი",
  "settings.permissions.bluetooth_desc":
    "პოულობს ახლომდებარე მოწყობილობებს და მათ შორის შეტყობინებებს გადასცემს. ამის გარეშე მეში ვერ იმუშავებს.",
  "settings.permissions.location": "მდებარეობა",
  "settings.permissions.location_desc":
    "ხსნის ახლომდებარე ზონის არხებს. ამის გარეშე ის არხები დახურული რჩება, ბლუთუზ-მეში კი ჩვეულებრივ აგრძელებს.",
  "settings.permissions.notifications": "შეტყობინებები",
  "settings.permissions.notifications_desc":
    "მიიღე ცნობები ახალი შეტყობინებების შესახებ, როცა Airhop ეკრანზე არ არის. ამის გარეშე მათ მხოლოდ Airhop-ის გახსნისას დაინახავ.",
  "settings.permissions.camera": "კამერა",
  "settings.permissions.camera_desc":
    "სკანერებს QR კოდებს და იღებს ფოტოებსა და ვიდეოებს გასაგზავნად. ამის გარეშეც შეგიძლია მედია ბიბლიოთეკიდან გააზიარო.",
  "settings.permissions.photos": "ფოტოები",
  "settings.permissions.photos_desc":
    "აგზავნის ფოტოებს შენი ბიბლიოთეკიდან და ინახავს მიღებულ მედიას. ამის გარეშეც შეგიძლია კამერით ახალი ფოტოები გადაიღო და გააგზავნო.",
  "settings.permissions.microphone": "მიკროფონი",
  "settings.permissions.microphone_desc":
    "იწერს და აგზავნის ხმოვან ჩანაწერებს ან იყენებს პირდაპირ ხმას. ამის გარეშე ხმოვანი ჩანაწერები და პირდაპირი ხმა არ იმუშავებს.",
  "settings.permissions.allow": "ამ ნებართვის დაშვება",
  "settings.permissions.open_settings":
    "სისტემის პარამეტრების გახსნა ამ ნებართვის შესაცვლელად",
  "settings.permissions.system": "სისტემა",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "მეშის ტრაფიკი",
  "settings.storage.storage_usage": "საცავის მოხმარება",
  "settings.storage.storage_usage_desc":
    "შეტყობინებები, ecash და ქეშირებული დანართები",
  "settings.storage.session_usage":
    "ეს სესია · {sent} გაგზავნილი, {received} მიღებული",
  "settings.storage.cache": "ქეში",
  "settings.storage.cache_desc": "{size} დანართები",
  "settings.storage.clear_cache": "დანართების ქეშის გასუფთავება",
  "settings.storage.clear": "გასუფთავება",
  "settings.storage.clear_title": "გავასუფთაოთ ქეშირებული მედია?",
  "settings.storage.clear_body":
    "ფოტოები, ვიდეოები, ხმოვანი ჩანაწერები და ფაილები წაიშლება ამ მოწყობილობიდან, გაგზავნილიც და მიღებულიც. მათი ხელახლა ჩამოტვირთვა შეუძლებელია: მათ ბუშტებში ეს წერია, და გამგზავნს ხელახლა გამოგზავნას სთხოვ. შეტყობინებები და საფულე ხელუხლებელი რჩება.",
  "settings.storage.cleared": "ქეში გასუფთავდა",
  "settings.storage.freed": "გათავისუფლდა {size}.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "გარეგნობის დაყენება {value}-ზე",
  "settings.font.set_a11y": "თანაბარსიგანიანი შრიფტის დაყენება {value}-ზე",
  "settings.font.system": "სისტემური",
  "settings.font.system_desc":
    "იყენებს შენი მოწყობილობის ნაგულისხმევ თანაბარსიგანიან შრიფტს",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "თანამედროვე და ადვილად წასაკითხი",
  "settings.language.en": "ინგლისური",
  "settings.language.am": "ამჰარული",
  "settings.language.ar": "არაბული",
  "settings.language.bn": "ბენგალური",
  "settings.language.my": "ბირმული",
  "settings.language.zh_hans": "ჩინური (გამარტივებული)",
  "settings.language.zh_hant": "ჩინური (ტრადიციული)",
  "settings.language.nl": "ჰოლანდიური",
  "settings.language.fil": "ფილიპინური",
  "settings.language.fr": "ფრანგული",
  "settings.language.ka": "ქართული",
  "settings.language.de": "გერმანული",
  "settings.language.hi": "ჰინდი",
  "settings.language.id": "ინდონეზიური",
  "settings.language.it": "იტალიური",
  "settings.language.ja": "იაპონური",
  "settings.language.ko": "კორეული",
  "settings.language.mg": "მალაგასიური",
  "settings.language.ms": "მალაიური",
  "settings.language.ne": "ნეპალური",
  "settings.language.fa": "სპარსული",
  "settings.language.pl": "პოლონური",
  "settings.language.pt_br": "პორტუგალიური (ბრაზილია)",
  "settings.language.pt_pt": "პორტუგალიური (პორტუგალია)",
  "settings.language.pa": "პენჯაბური",
  "settings.language.ru": "რუსული",
  "settings.language.es": "ესპანური",
  "settings.language.sw": "სუაჰილი",
  "settings.language.sv": "შვედური",
  "settings.language.ta": "ტამილური",
  "settings.language.th": "ტაილანდური",
  "settings.language.tr": "თურქული",
  "settings.language.uk": "უკრაინული",
  "settings.language.ur": "ურდუ",
  "settings.language.vi": "ვიეტნამური",
  "settings.language.pseudo": "ფსევდოლოკალი",
  "settings.language.soon": "მალე",
  "settings.language.soon_a11y": "{value}, მალე",
  "settings.language.set_a11y": "ენის დაყენება {value}-ზე",
  "settings.language.pending": "შემდეგი გახსნისას",
  "settings.language.pending_a11y":
    "{value}, ამოქმედდება Airhop-ის შემდეგი გახსნისას",
  "settings.language.phone": "ტელეფონის ენა",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "ხელახლა გახსნა",
  "settings.language.rtl_title": "დასასრულებლად ხელახლა გახსენი Airhop",
  "settings.language.rtl_body":
    "{value}-ზე გადართვა კითხვის მიმართულებას ცვლის, Airhop-ს კი მიმართულების შეცვლა მხოლოდ გაშვებისას შეუძლია. დახურე და ხელახლა გახსენი, რომ გადართვა დასრულდეს. არაფერი იკარგება, და მანამდე შენი მეში დაკავშირებული რჩება.",
  "settings.theme.light": "ღია",
  "settings.theme.light_desc": "ყოველთვის ღია პალიტრის გამოყენება",
  "settings.theme.dark": "მუქი",
  "settings.theme.dark_desc": "ყოველთვის მუქი პალიტრის გამოყენება",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ონლაინ",
  "settings.status.online_desc": "აღმოჩენადი, აცხადებს და სკანერებს",
  "settings.status.away": "არ არის",
  "settings.status.away_desc": "მეში შეჩერებულია, არ სკანერებს და არ აცხადებს",
  "settings.status.invisible": "უხილავი",
  "settings.status.invisible_desc":
    "ბლუთუზით თავს არ აცხადებს, მაგრამ ტელეფონები, რომლებსაც ბლუთუზით ან Wi-Fi-ით უკავშირდება, მაინც გხედავენ",
  "settings.status.title": "სტატუსი",
  "settings.status.set_a11y": "სტატუსის დაყენება {value}-ზე",
  "settings.status.edit": "სტატუსის რედაქტირება",
  "settings.status.desc": "აირჩიე, რამდენად ხილული ხარ მეშში.",
  "settings.transfer.identity": "ვინაობა და გასაღებები",
  "settings.transfer.identity_desc":
    "შენი კვანძის ID, მომხმარებლის სახელი და კონტაქტები",
  "settings.transfer.chats": "მიმოწერები და ისტორია",
  "settings.transfer.chats_desc":
    "საუბრები, ჯგუფები და არხები, რომლებსაც შეუერთდი",
  "settings.transfer.chats_without":
    "შენი არხები და ჯგუფები, შეტყობინებების გარეშე",
  "settings.transfer.wallet": "საფულის ბალანსი",
  "settings.transfer.wallet_desc": "Ecash და ტრანზაქციების ისტორია",
  "settings.transfer.title": "ახალ ტელეფონზე გადატანა",
  "settings.transfer.desc":
    "გადაიტანე შენი ვინაობა, მიმოწერები და საფულე სხვა მოწყობილობაზე",
  "settings.transfer.intro":
    "ახალ ტელეფონზე გახსენი Airhop და აირჩიე სხვა ტელეფონიდან გადატანა. ორივე ტელეფონი ერთ Wi-Fi-ზე ან ჰოტსპოტზე უნდა იყოს, ინტერნეტი საჭირო არ არის.",
  "settings.transfer.erase_note":
    "როცა ახალ ტელეფონზე ყველაფერი გადავა, ეს ტელეფონი წაიშლება. ფოტოები და ფაილები არ გადაიტანება.",
  "settings.transfer.auth_prompt":
    "დაადასტურე, რომ ეს შენ ხარ, რათა ვინაობა გადაიტანო",
  "settings.transfer.scan_title": "დაასკანერე კოდი ახალ ტელეფონზე",
  "settings.transfer.aim": "მიმართე კამერა ახალი ტელეფონის კოდზე",
  "settings.transfer.wrong_code":
    "ეს კონტაქტის კოდია. დაასკანერე კოდი ახალ ტელეფონზე.",
  "settings.transfer.camera_off_body":
    "დაუშვი კამერასთან წვდომა პარამეტრებში, რომ ახალ ტელეფონზე კოდი დაასკანერო.",
  "settings.transfer.confirm_title": "გადავიტანოთ ამ ტელეფონზე?",
  "settings.transfer.verify_body":
    "ახალ ტელეფონზეც ზუსტად ეს სიტყვები უნდა ჩანდეს. აქ ყველაფერი მასზე გადავა, შემდეგ კი ეს ტელეფონი წაიშლება.",
  "settings.transfer.confirm_cta": "გადატანა",
  "settings.transfer.waiting_confirm": "დაადასტურე ახალ ტელეფონზე",
  "settings.transfer.connecting": "უკავშირდება ახალ ტელეფონს",
  "settings.transfer.connecting_hint":
    "თუ ეს ტელეფონი ლოკალურ ქსელში მოწყობილობების პოვნის ნებართვას მოითხოვს, დაუშვი.",
  "settings.transfer.sending": "გადატანა {percent}%",
  "settings.transfer.keep_open":
    "ორივე ტელეფონი გახსნილი დატოვე, სანამ ეს დასრულდება.",
  "settings.transfer.finishing": "სრულდება ახალ ტელეფონზე",
  "settings.transfer.erasing": "ეს ტელეფონი იშლება",
  "settings.transfer.done_title": "გადატანილია",
  "settings.transfer.done_body":
    "შენი ვინაობა ახლა ახალ ტელეფონზეა, ეს ტელეფონი კი წაიშალა.",
  "settings.transfer.failed_title": "გადატანა ვერ დასრულდა",
  "settings.transfer.failed_unreachable":
    "ახალ ტელეფონს ვერ დავუკავშირდით. ორივე ტელეფონი ერთ Wi-Fi-ს დაუკავშირე, ან ერთზე ჩართე ჰოტსპოტი და მეორით შეუერთდი.",
  "settings.transfer.failed_permission":
    "ახალ ტელეფონთან დასაკავშირებლად Airhop-ს ლოკალურ ქსელთან წვდომა სჭირდება. დაუშვი პარამეტრებში და ხელახლა სცადე.",
  "settings.transfer.failed_wrong_phone":
    "ტელეფონი, რომელმაც უპასუხა, ის არ არის, რომლის კოდიც დაასკანერე.",
  "settings.transfer.failed_incompatible":
    "ახალ ტელეფონზე Airhop-ის უფრო ძველი ვერსიაა. განაახლე და ხელახლა სცადე.",
  "settings.transfer.failed_cancelled": "გადატანა ახალ ტელეფონზე გაუქმდა.",
  "settings.transfer.failed_storage":
    "ახალმა ტელეფონმა ყველაფრის შენახვა ვერ შეძლო.",
  "settings.transfer.failed_interrupted":
    "კავშირი გაწყდა, სანამ ყველაფერი გაიგზავნებოდა.",
  "settings.transfer.unchanged":
    "არაფერი გადატანილა და ეს ტელეფონი ისევე მუშაობს, როგორც ადრე.",
  "settings.transfer.unconfirmed_title": "დასრულდა გადატანა?",
  "settings.transfer.unconfirmed_body":
    "ამ ტელეფონმა ახალთან კავშირი დაკარგა, სანამ ის დაადასტურებდა. თუ ახალ ტელეფონზე შენი სახელი ჩანს, წაშალე ეს ტელეფონი. თუ არა, ისევ ეს გამოიყენე და ხელახლა სცადე.",
  "settings.transfer.erase_cta": "ამ ტელეფონის წაშლა",
  "settings.transfer.keep_cta": "ამ ტელეფონით გაგრძელება",
  "settings.qr.permission_label": "ფოტოებთან წვდომა",
  "settings.qr.permission_purpose": "შეინახო შენი QR კოდი",
  "settings.qr.saved": "შენახულია",
  "settings.qr.saved_body": "QR კოდი შენახულია შენს ფოტოების ბიბლიოთეკაში.",
  "settings.qr.save_failed": "შენახვა ვერ მოხერხდა",
  "settings.qr.save_failed_body":
    "QR კოდის შენახვა ვერ მოხერხდა. სცადე ხელახლა.",
  "settings.qr.share_message": "დამამატე Airhop-ზე",
  "settings.qr.share_body":
    "დამამატე Airhop-ზე — პირადი მეშ-შეტყობინებები, უპირველესად ოფლაინისთვის.",
  "settings.qr.show_short": "QR-ის ჩვენება",
  "settings.qr.title": "შენი QR კოდი",
  "settings.qr.note":
    "ის შენს საჯარო გასაღებებს შეიცავს, რომლებიც სხვებს ნებისმიერი ადგილიდან მოწერის საშუალებას აძლევს. გააზიარე მხოლოდ მათთან, ვისაც ენდობი. ის არ შეიცვლება, სანამ შენს ვინაობას არ წაშლი.",
  "settings.qr.code_label": "საკონტაქტო კოდი",
  "settings.qr.copy_code": "საკონტაქტო კოდის კოპირება",
  "settings.qr.share": "QR კოდის გაზიარება",
  "settings.qr.share_short": "QR-ის გაზიარება",
  "settings.qr.download": "QR კოდის ჩამოტვირთვა",
  "settings.qr.download_short": "QR-ის ჩამოტვირთვა",
  "settings.qr.show": "QR კოდის ჩვენება",
  "settings.wipe.trigger": "საგანგებო წაშლის გაშვება",
  "settings.wipe.trigger_desc":
    "შეეხე სამჯერ, რომ მაშინვე წაშალო დადასტურების გარეშე",
  "settings.wipe.title": "საგანგებო წაშლა",
  "settings.wipe.now": "წაშლა ახლავე",
  "settings.wipe.desc":
    "მაშინვე ანადგურებს ყველა გასაღებს, შეტყობინებასა და ecash-ს",
  "settings.wipe.body":
    "ეს მაშინვე გაანადგურებს შენს ყველა გასაღებს, შეტყობინებასა და ecash-ს. ამის დაბრუნება შეუძლებელია. გალერეაში შენახული ფოტოები იქვე დარჩება.",
  "settings.wipe.in_progress": "იშლება",
  "settings.wipe.in_progress_body":
    "ნადგურდება შენი გასაღებები, შეტყობინებები და ფაილები. ეს რამდენიმე წამს გრძელდება და თავად სრულდება, მაშინაც კი, თუ აპლიკაცია დაიხურა.",
  "settings.wipe.keys_failed": "გასაღებების განადგურება ვერ მოხერხდა",
  "settings.wipe.keys_failed_body":
    "შენი შეტყობინებები, კონტაქტები და საფულე წაშლილია, მაგრამ მოწყობილობამ შენი გასაღებების გათავისუფლებაზე უარი თქვა. განბლოკე მოწყობილობა, შემდეგ ხელახლა გახსენი Airhop, რომ წაშლა დასრულდეს.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "დაგვიკავშირდი",
  "settings.help.contact_a11y": "მიწერე {address}-ზე",
  "settings.help.bug": "შეცდომის შეტყობინება",
  "settings.help.bug_desc": "გახსენი issue GitHub-ზე",
  "settings.help.bug_a11y": "შეცდომის შეტყობინება GitHub-ზე",
  "settings.help.faq": "ხშირად დასმული კითხვები",
  "settings.help.faq_desc": "პასუხები ჩვეულებრივ კითხვებზე",
  "settings.help.faq_a11y": "ხშირად დასმული კითხვების გახსნა",
  "settings.help.terms_desc": "როგორ შეიძლება Airhop-ის გამოყენება",
  "settings.help.terms_a11y": "მომსახურების პირობების გახსნა",
  "settings.help.privacy_desc": "რას არ ვაგროვებთ",
  "settings.help.privacy_a11y": "კონფიდენციალურობის პოლიტიკის გახსნა",

  // ---- Settings: support ----
  "settings.support.card": "ბარათი ან UPI",
  "settings.support.card_desc": "ინტერნეტბანკი და საფულეები, მთელ მსოფლიოში",
  "settings.support.card_a11y":
    "მხარდაჭერა ბარათით, UPI-ით, ინტერნეტბანკით ან საფულით",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "ყოველთვიურად ან ერთჯერადად, პლატფორმის საკომისიოს გარეშე",
  "settings.support.sponsors_a11y": "მხარდაჭერა GitHub Sponsors-ის მეშვეობით",
  "settings.support.note":
    "Airhop-ს თავისუფალ დროს ვაკეთებ. არც ინვესტორები არიან და არც რეკლამა. თუ ის შენთვის სასარგებლოა, შენატანი დიდად ეხმარება იმას, რომ განვითარება არ შეწყდეს. ორივე შემთხვევაში ყველა ფუნქცია უფასო რჩება.",

  // ---- Settings: about and version ----
  "settings.about.version": "ვერსია",
  "settings.about.version_desc": "მიმდინარე გამოშვება",
  "settings.about.version_a11y": "ვერსიის ნახვა და განახლებების შემოწმება",
  "settings.about.release_notes": "გამოშვების შენიშვნები",
  "settings.about.release_notes_desc": "რა არის ახალი უახლეს გამოშვებაში",
  "settings.about.release_notes_a11y":
    "უახლესი გამოშვების შენიშვნების გახსნა GitHub-ზე",
  "settings.about.source": "საწყისი კოდი",
  "settings.about.source_a11y": "საწყისი კოდის გახსნა GitHub-ზე",
  "settings.about.licenses": "ღია კოდის ლიცენზიები",
  "settings.about.open_repo": "{name} რეპოზიტორიის გახსნა",
  "settings.about.licenses_desc": "მესამე მხარის ღია კოდის პაკეტები",
  "settings.about.licenses_a11y": "მესამე მხარის ლიცენზიების ნახვა",
  "settings.version.codename": "კოდური სახელი",
  "settings.version.checking": "მოწმდება",
  "settings.version.check": "განახლებების შემოწმება",
  "settings.version.checking_title": "მოწმდება განახლებები",
  "settings.version.up_to_date": "შენ უახლეს ვერსიაზე ხარ.",
  "settings.version.release_notes": "გამოშვების შენიშვნების ნახვა",
  "settings.version.credit": "შექმნილია {heart}-ით, ავტორი: {author}",
  "settings.version.heart_a11y": "სიყვარული",
  "settings.version.number": "ვერსია {version}",
  "settings.version.update_to": "განახლება {version}-ზე",
  "settings.version.update_to_a11y": "განახლება ვერსია {version}-ზე",
  "settings.version.released_under": "გამოშვებულია {license}-ით",
  "settings.version.notes_a11y":
    "ვერსია {version}-ის გამოშვების შენიშვნების ნახვა",
  "settings.version.tor_paused":
    "განახლებების შემოწმება შეჩერებულია Tor-ის ჩართვისას, რომ შენი IP არ გაჟონოს. ნახე გამოშვებების გვერდი ბრაუზერში.",
  "settings.version.internet_off":
    "განახლებები შეჩერებულია, სანამ ინტერნეტი გამორთულია. ჩართე {setting} პარამეტრებში.",
  "settings.version.check_failed":
    "განახლებების შემოწმება ვერ მოხერხდა. შეამოწმე კავშირი და სცადე ხელახლა.",
  "settings.version.downloading": "ჩამოტვირთვა {percent}%",
  "settings.version.install": "დაყენება",
  "settings.version.download_failed":
    "ჩამოტვირთვა ვერ მოხერხდა. შეამოწმე კავშირი და სცადე ხელახლა.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} არის {size}, რაც {cap}-ის ზღვარს აჭარბებს.",
  "transfer.failed.malformed":
    "დანართი დაზიანებული ჩამოვიდა და ვერ გაიხსნა. სთხოვე, ხელახლა გამოგზავნოს.",
  "transfer.failed.unsupported_type":
    "დანართი ისეთ ფორმატში ჩამოვიდა, რომელსაც ეს აპლიკაცია ვერ ხსნის.",
  "transfer.failed.type_mismatch":
    "დანართი უარყოფილია: მისი შიგთავსი გამოცხადებულ ფაილის ტიპს არ ემთხვევა.",
  "transfer.failed.storage":
    "დანართი ჩამოვიდა, მაგრამ ვერ შეინახა. შეამოწმე თავისუფალი ადგილი.",
  "transfer.badge.waiting": "ელოდება · {name}",
  "transfer.badge.sending": "იგზავნება {name}",
  "transfer.badge.receiving": "მიიღება {name}",
  "transfer.kind.photo": "ფოტო",
  "transfer.kind.video": "ვიდეო",
  "transfer.kind.voice": "ხმოვანი ჩანაწერი",
  "transfer.this.photo": "ეს ფოტო",
  "transfer.this.video": "ეს ვიდეო",
  "transfer.this.voice": "ეს ხმოვანი ჩანაწერი",
  "transfer.this.file": "ეს ფაილი",
  "transfer.kind.document": "დოკუმენტი",
  "transfer.kind.voice_preview": "ხმოვანი ჩანაწერი",
  "transfer.kind.photo_preview": "ფოტო",
  "transfer.kind.video_preview": "ვიდეო",
  "transfer.kind.document_preview": "დოკუმენტი",

  // ---- System notifications ----
  "notif.channel.messages": "შეტყობინებები",
  "notif.channel.nearby": "ახლომდებარე კვანძები",
  "notif.channel.nearby_desc":
    "დროდადრო შეტყობინება, როცა მეში ბლუთუზის რადიუსში ადამიანებს პოულობს.",
  "notif.channel.ring": "ზარი",
  "notif.channel.ring_desc":
    "შეტყობინებები კონტაქტებისგან, ვისაც დაუშვი დარეკვა.",
  "notif.nearby.body": "ახლა ბლუთუზის რადიუსშია. შეეხე მეშის გასახსნელად.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "ვიღაც",
  "notif.notice_urgent": "სასწრაფო განცხადება · {content}",
  "notif.notice": "განცხადება · {content}",
  "notif.incoming_file": "შემომავალი ფაილი",
  "notif.preview.photo": "📷 ფოტო",
  "notif.preview.voice": "🎤 ხმოვანი ჩანაწერი",
  "notif.preview.video": "🎥 ვიდეო",
  "notif.preview.document": "📄 დოკუმენტი",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "ახალი შეტყობინება",
  "notif.hidden.channel": "ახალი აქტივობა",
  "notif.hidden.mention": "შენ მოგიხსენიეს",
  "notif.mention.title": "{sender}-მა შენ მოგიხსენია",
  "notif.ring.hidden": "ზარი",
  "notif.ring.title": "{sender} გირეკავს",
  "notif.ring.body": "შეამოწმე შენი შეტყობინებები",
  "notif.action.reply": "პასუხი",
  "notif.action.send": "გაგზავნა",
  "notif.action.mark_read": "წაკითხულად მონიშვნა",
  "notif.reply.failed_title": "არ გაიგზავნა",
  "notif.reply.failed_body":
    "{chat}: შენი პასუხი არ გაიგზავნა. გახსენი ჩატი და ხელახლა სცადე.",
  "notif.reply.held_title": "გაგზავნის მოლოდინში",
  "notif.reply.held_body":
    "{chat}: შენი პასუხი გაიგზავნება, როცა Airhop ჩაირთვება.",
  "notif.reply.cut_title": "ნაწილობრივ გაიგზავნა",
  "notif.reply.cut_body":
    "{chat}: შენი პასუხი ზედმეტად გრძელი იყო, ამიტომ მისი ბოლო არ გაიგზავნა.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} წუთის წინ",
    other: "{count} წუთის წინ",
  },
  "format.hours_ago": {
    one: "{count} საათის წინ",
    other: "{count} საათის წინ",
  },
  "format.days_ago": {
    one: "{count} დღის წინ",
    other: "{count} დღის წინ",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "კიდევ {count}-ის ჩვენება",
    other: "კიდევ {count}-ის ჩვენება",
  },
  "chat.channels.show_more_a11y": {
    one: "კიდევ {count} ნაგულისხმევი არხის ჩვენება",
    other: "კიდევ {count} ნაგულისხმევი არხის ჩვენება",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} წაუკითხავი",
    other: "{label}, {count} წაუკითხავი",
  },
  "a11y.new_count": {
    one: "{label}, {count} ახალი",
    other: "{label}, {count} ახალი",
  },
  "chat.a11y.unread": {
    one: "{count} წაუკითხავი",
    other: "{count} წაუკითხავი",
  },
  "chat.thread.length_left": {
    one: "დარჩა {count}",
    other: "დარჩა {count}",
  },
  "settings.general.retention_days": {
    one: "{count} დღე",
    other: "{count} დღე",
  },
  "chat.info.group_reach": {
    one: "{count} წევრიდან {reachable} მისაწვდომია",
    other: "{count} წევრიდან {reachable} მისაწვდომია",
  },
  "chat.group_members": {
    one: "პირადი ჯგუფი  ·  {count} წევრი",
    other: "პირადი ჯგუფი  ·  {count} წევრი",
  },
  "chat.select.count": {
    one: "არჩეულია {count}",
    other: "არჩეულია {count}",
  },
  "chat.select.forward": {
    one: "{count} შეტყობინების გადაგზავნა",
    other: "{count} შეტყობინების გადაგზავნა",
  },
  "chat.forward.too_many_public": {
    one: "საჯარო ოთახი ერთი ადამიანისგან ზედიზედ მხოლოდ {count} შეტყობინებას აჩვენებს, ამიტომ დანარჩენი დაიკარგება. ერთდროულად ნაკლები გადააგზავნე.",
    other:
      "საჯარო ოთახი ერთი ადამიანისგან ზედიზედ მხოლოდ {count} შეტყობინებას აჩვენებს, ამიტომ დანარჩენი დაიკარგება. ერთდროულად ნაკლები გადააგზავნე.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} საუბრობს",
    other: "{count} საუბრობს",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "კიდევ {count} ელოდება გაგზავნას",
    other: "კიდევ {count} ელოდება გაგზავნას",
  },
  "chat.thread.across_bridge": {
    one: "{count} ადამიანი ხიდის მიღმა",
    other: "{count} ადამიანი ხიდის მიღმა",
  },
  "chat.thread.go_back_unread": {
    one: "უკან, {count} წაუკითხავი",
    other: "უკან, {count} წაუკითხავი",
  },
  "chat.thread.notices_new": {
    one: "ამ არხის განცხადებები, {count} ახალი",
    other: "ამ არხის განცხადებები, {count} ახალი",
  },
  "chat.thread.jump_latest_new": {
    one: "უახლეს შეტყობინებაზე გადასვლა, {count} ახალი",
    other: "უახლეს შეტყობინებაზე გადასვლა, {count} ახალი",
  },
  "chat.board.urgent_many": {
    one: "{count} ახალი სასწრაფო განცხადება · გახსენი განცხადებები",
    other: "{count} ახალი სასწრაფო განცხადება · გახსენი განცხადებები",
  },
  "chat.info.add_count": {
    one: "{count}-ის დამატება",
    other: "{count}-ის დამატება",
  },
  "chat.notices.fades_in_hours": {
    one: "ქრება {count} საათში",
    other: "ქრება {count} საათში",
  },
  "chat.notices.fades_in_days": {
    one: "ქრება {count} დღეში",
    other: "ქრება {count} დღეში",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "ამ სიაში {count} შეტყობინებაა. გასუფთავება მას მხოლოდ აქედან შლის, საუბარში კი ის წაუკითხავად რჩება. ყველას წაკითხულად მონიშვნა ორივეს ასუფთავებს.",
    other:
      "ამ სიაში {count} შეტყობინებაა. გასუფთავება მათ მხოლოდ აქედან შლის, საუბრებში კი ისინი წაუკითხავად რჩება. ყველას წაკითხულად მონიშვნა ორივეს ასუფთავებს.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} შეტყობინების გასუფთავება",
    other: "ყველა {count} შეტყობინების გასუფთავება",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} კვანძი მიღწევადია",
    other: "{count} კვანძი მიღწევადია",
  },
  "mesh.peer.hops_away": {
    one: "{count} გადასვლის მოშორებით",
    other: "{count} გადასვლის მოშორებით",
  },
  "chat.presence.active": {
    one: "{count} აქტიური",
    other: "{count} აქტიური",
  },
  "chat.presence.nearby": {
    one: "{count} ახლოს",
    other: "{count} ახლოს",
  },
  "chat.presence.members": {
    one: "{count} წევრი",
    other: "{count} წევრი",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "მეშ-ხიდი ჩართულია · {count} ადამიანი ხიდის მიღმა",
    other: "მეშ-ხიდი ჩართულია · {count} ადამიანი ხიდის მიღმა",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "ბალანსი {count} ზარაფხანაშია გაბნეული. გადაიტანე ერთში.",
    other: "ბალანსი {count} ზარაფხანაშია გაბნეული. გადაიტანე ერთში.",
  },
  "wallet.mint.remove_pending": {
    one: "{count} გადახდა {mint}-ში ჯერ არ დასრულებულა. ზარაფხანის წაშლით მასზე უარს ამბობ, იმ ყველაფერთან ერთად, რაც მას ჯერ კიდევ შეეძლო დაებრუნებინა.",
    other:
      "{count} გადახდა {mint}-ში ჯერ არ დასრულებულა. ზარაფხანის წაშლით მათზე უარს ამბობ, იმ ყველაფერთან ერთად, რაც მათ ჯერ კიდევ შეეძლოთ დაებრუნებინათ.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} შევსება გადახდას ელოდება. აპლიკაციის ყოველი გახსნისას ხელახლა მოწმდება.",
    other:
      "{count} შევსება გადახდას ელოდება. აპლიკაციის ყოველი გახსნისას ხელახლა მოწმდება.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints}-იდან აღდგა {count} დაუხარჯავი მონეტა.",
    other: "{mints}-იდან აღდგა {count} დაუხარჯავი მონეტა.",
  },
  "wallet.backup.already_held": {
    one: "ნაპოვნი {count} მონეტა უკვე ამ საფულეშია, ამიტომ ხელახლა არ ჩაითვალა.",
    other:
      "ნაპოვნი {count} მონეტა უკვე ამ საფულეშია, ამიტომ ხელახლა არ ჩაითვალა.",
  },
  "wallet.backup.already_spent": {
    one: "მოიძებნა {count} მონეტა, მაგრამ ის უკვე დახარჯულია, ამიტომ არაფერი ჩაირიცხა. ეს ნორმალურია: ყოველი მონეტა, რომელიც ოდესმე დახარჯე, რჩება ზარაფხანის ჩანაწერებში.",
    other:
      "მოიძებნა {count} მონეტა, მაგრამ ისინი უკვე დახარჯულია, ამიტომ არაფერი ჩაირიცხა. ეს ნორმალურია: ყოველი მონეტა, რომელიც ოდესმე დახარჯე, რჩება ზარაფხანის ჩანაწერებში.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "კიდევ {count}-ის ჩვენება",
    other: "კიდევ {count}-ის ჩვენება",
  },
  "wallet.activity.show_more_a11y": {
    one: "კიდევ {count} გადახდის ჩვენება",
    other: "კიდევ {count} გადახდის ჩვენება",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} დაუდასტურებელი",
    other: "{count} დაუდასტურებელი",
  },
  "wallet.send.stale_fee_note": {
    one: "საკომისიოები ბოლოს {count} დღის წინ შემოწმდა. თუ ამ ზარაფხანამ მას შემდეგ საკომისიო გაზარდა, გაგზავნა ოდნავ მეტი დაჯდება.",
    other:
      "საკომისიოები ბოლოს {count} დღის წინ შემოწმდა. თუ ამ ზარაფხანამ მას შემდეგ საკომისიო გაზარდა, გაგზავნა ოდნავ მეტი დაჯდება.",
  },
  "wallet.spent_removed_detail": {
    one: "{count} მონეტა უკვე დახარჯული იყო და წაიშალა.",
    other: "{count} მონეტა უკვე დახარჯული იყო და წაიშალა.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "გახსნილია {count} რადიოკავშირი",
    other: "გახსნილია {count} რადიოკავშირი",
  },
  "settings.general.undo_seconds": {
    one: "{count} წამი",
    other: "{count} წამი",
  },
  "settings.network.custom_added": {
    one: "დამატებულია {count} / {max}",
    other: "დამატებულია {count} / {max}",
  },
  "settings.network.relay_limit": {
    one: "შეგიძლია {count} რელეს დამატება. წაშალე ის, რომ სხვა დაამატო.",
    other: "შეგიძლია {count} რელეს დამატება. ერთი წაშალე, რომ სხვა დაამატო.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} გადაცემა",
    other: "{count} გადაცემა",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} პროცენტი. საუბრის გახსნა.",
    other: "{label}, {count} პროცენტი. საუბრის გახსნა.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "ახლოს ვიღაცაა",
    one: "ახლოს {count} ადამიანია",
    other: "ახლოს {count} ადამიანია",
  },
};

export const ka = { strings, plurals };

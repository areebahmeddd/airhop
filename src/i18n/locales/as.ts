// as: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "উভতি যাওক",
  "common.close": "বন্ধ কৰক",
  "common.cancel": "বাতিল কৰক",
  "common.ok": "ঠিক আছে",
  "common.done": "হ'ল",
  "common.continue": "অব্যাহত ৰাখক",
  "common.try_again": "পুনৰ চেষ্টা কৰক",
  "common.camera_failed": "কেমেৰা খুলিব পৰা নগ'ল",
  "common.add": "যোগ কৰক",
  "common.remove": "আঁতৰাওক",
  "common.delete": "মচক",
  "common.copy": "কপি কৰক",
  "common.copied": "কপি কৰা হ'ল",
  "common.share": "শ্বেয়াৰ কৰক",
  "common.settings": "ছেটিং",
  "common.on": "অন",
  "common.off": "অফ",

  // ---- Dates ----
  "format.today": "আজি",
  "format.yesterday": "কালি",
  "format.just_now": "এইমাত্ৰ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "চেট",
  "nav.tab.mesh": "মেশ্ব",
  "nav.tab.wallet": "ৱালেট",
  "nav.tab.profile": "আপুনি",
  "a11y.tab.new_peers": "{label}, ওচৰত কোনোবা নতুন",
  "nav.notifications": "জাননী",
  "chat.subtab.channels": "চেনেল",
  "chat.subtab.direct": "সৰাসৰি",
  "chat.subtab.dms": "সৰাসৰি বাৰ্তা",
  "chat.search.placeholder": "চেট সন্ধান কৰক…",
  "chat.search.a11y": "চেট আৰু বাৰ্তা সন্ধান কৰক",
  "chat.search.close": "সন্ধান বন্ধ কৰক",
  "chat.search.clear": "সন্ধান মচক",
  "chat.filter.a11y": "চেট ফিল্টাৰ কৰক",
  "chat.filter.all": "সকলো",
  "chat.filter.unread": "নপঢ়া",
  "chat.filter.groups": "গোট",
  "chat.filter.verified": "সত্যাপিত",
  "chat.filter.nearby": "ওচৰত",
  "chat.filter.private": "ব্যক্তিগত",
  "chat.filter.none": "এই ফিল্টাৰৰ সৈতে কোনো চেট মিলা নাই",
  "mesh.view.radar": "ৰাডাৰ দৃশ্য",
  "mesh.view.list": "তালিকা দৃশ্য",
  "mesh.view.radar_short": "ৰাডাৰ",
  "mesh.view.list_short": "তালিকা",

  // ---- Legal document names ----
  "legal.last_updated": "শেষ আপডে'ট: {date}",
  "legal.terms": "সেৱাৰ চৰ্তাৱলী",
  "legal.privacy": "গোপনীয়তা নীতি",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ব্যক্তিগত মেশ্ব যোগাযোগ",
  "onboarding.welcome.cta": "আৰম্ভ কৰক",
  "onboarding.welcome.cta_hint": "অব্যাহত ৰাখিবলৈ তলৰ চৰ্তাৱলীত সন্মতি দিয়ক",
  "onboarding.welcome.consent_a11y":
    "সেৱাৰ চৰ্তাৱলী আৰু গোপনীয়তা নীতিত সন্মতি দিয়ক",
  "onboarding.welcome.open_terms": "সেৱাৰ চৰ্তাৱলী খোলক",
  "onboarding.welcome.open_privacy": "গোপনীয়তা নীতি খোলক",
  "onboarding.welcome.consent":
    "{cta} টিপি আপুনি আমাৰ {terms} আৰু {privacy} মানি লয়।",
  "onboarding.welcome.transfer": "আন এটা ফ'নৰ পৰা স্থানান্তৰ কৰক",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "আপোনাৰ পৰিচয় সৃষ্টি কৰা হৈছে",
  "onboarding.identity.body":
    "এই ডিভাইচতে আপোনাৰ ক্ৰিপ্ট'গ্ৰাফিক কী সৃষ্টি কৰা হৈছে।\nকোনো ঠাইলৈ একো পঠিওৱা নহয়।",
  "onboarding.identity.failed_heading": "আপোনাৰ কী সৃষ্টি কৰিব পৰা নগ'ল",
  "onboarding.identity.failed_body":
    "এই ডিভাইচে Airhop এপক সেইবোৰ সুৰক্ষিতভাৱে সংৰক্ষণ কৰিবলৈ নিদিলে। পুনৰ চেষ্টা কৰক, নহ'লে আপোনাৰ ফ'ন ৰিষ্টাৰ্ট কৰি Airhop পুনৰ খোলক।",
  "onboarding.identity.steps_list_a11y":
    "পদক্ষেপ: {first}। {second}। {third}। {fourth}।",
  "onboarding.identity.step.x25519": "X25519 স্থায়ী কী-যোৰ সৃষ্টি কৰা হৈছে",
  "onboarding.identity.step.ed25519": "Ed25519 স্বাক্ষৰ কী-যোৰ সৃষ্টি কৰা হৈছে",
  "onboarding.identity.step.keychain": "OS Keychain ব্যৱস্থাত কী সংৰক্ষণ কৰা হৈছে",
  "onboarding.identity.step.peer_id": "পিয়েৰ ID নিৰ্ণয় কৰা হৈছে",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "মেশ্বত আপোনাৰ নাম",
  "onboarding.username.peer_id": "পিয়েৰ ID",
  "onboarding.username.card_full_a11y":
    "মেশ্বত আপোনাৰ নাম {username}। পিয়েৰ ID {peerID}। এলগৰিদম: {algorithm}। সংৰক্ষণ: {storage}। একাউণ্ট লাগে: {account}।",
  "onboarding.username.explanation":
    "এই ব্যৱহাৰকাৰীৰ নামটো আপোনাৰ ৰাজহুৱা কীৰ পৰা নিৰ্দিষ্ট নিয়মেৰে উলিওৱা হয়। আপোনাৰ পিয়েৰ ID দেখা প্ৰতিটো ডিভাইচত ই একেই থাকে।",
  "onboarding.username.cta": "Airhop এপত প্ৰৱেশ কৰক",
  "onboarding.username.prop.algorithm": "এলগৰিদম",
  "onboarding.username.prop.storage": "সংৰক্ষণ",
  "onboarding.username.prop.storage_value": "কেৱল OS Keychain",
  "onboarding.username.prop.account": "একাউণ্ট লাগে",
  "onboarding.username.prop.account_value": "নালাগে",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "আন এটা ফ'নৰ পৰা স্থানান্তৰ কৰক",
  "onboarding.transfer.preparing": "সাজু কৰা হৈছে",
  "onboarding.transfer.scan_heading": "আপোনাৰ পুৰণি ফ'নেৰে এই ক'ডটো স্কেন কৰক",
  "onboarding.transfer.step_open": "আপোনাৰ পুৰণি ফ'নত Airhop খোলক",
  "onboarding.transfer.step_go": "{tab} টেবলৈ যাওক, তাৰ পিছত {row}",
  "onboarding.transfer.step_scan": "ফ'নটো এই ক'ডৰ ফালে ধৰক",
  "onboarding.transfer.network_note":
    "দুয়োটা ফ'ন একেটা ৱাই-ফাই বা হটস্পটত থাকিব লাগিব। ইণ্টাৰনেটেৰে একো নাযায়।",
  "onboarding.transfer.qr_a11y":
    "স্থানান্তৰ ক'ড। আপোনাৰ পুৰণি ফ'নত Airhop এপেৰে ইয়াক স্কেন কৰক।",
  "onboarding.transfer.offline_title": "ৱাই-ফাইৰ সৈতে সংযোগ কৰক",
  "onboarding.transfer.offline_body":
    "দুয়োটা ফ'ন একেটা ৱাই-ফাইত ৰাখক, নহ'লে এটাত হটস্পট অন কৰি আনটোৰ পৰা তাত সংযোগ কৰক। ইণ্টাৰনেট নালাগে।",
  "onboarding.transfer.incoming": "স্থানান্তৰ হৈ আছে: {name}",
  "onboarding.transfer.confirm_title": "আপোনাৰ পুৰণি ফ'নটো চাওক",
  "onboarding.transfer.confirm_body":
    "আপোনাৰ পুৰণি ফ'নত এই একেই শব্দবোৰ দেখুৱাব লাগে। যদি বেলেগ শব্দ দেখুৱায়, বা একো নেদেখুৱায়, বাতিল কৰক।",
  "onboarding.transfer.confirm_cta": "মিলিছে",
  "onboarding.transfer.waiting_old": "আপোনাৰ পুৰণি ফ'নত {action} টিপক",
  "onboarding.transfer.receiving": "লাভ কৰি আছে {percent}%",
  "onboarding.transfer.saving": "এই ফ'নত সংৰক্ষণ কৰা হৈছে",
  "onboarding.transfer.releasing": "আপোনাৰ পুৰণি ফ'নত শেষ কৰা হৈছে",
  "onboarding.transfer.keep_open":
    "এইটো শেষ নোহোৱালৈকে দুয়োটা ফ'নতে এপটো খোলা ৰাখক।",
  "onboarding.transfer.check_title": "আপোনাৰ পুৰণি ফ'নটো চাওক",
  "onboarding.transfer.check_body":
    "সকলো এতিয়া এই ফ'নত আছে। অব্যাহত ৰখাৰ আগতে নিশ্চিত হওক যে আপোনাৰ পুৰণি ফ'নত মচি পেলোৱা হ'ল বুলি দেখুৱাইছে, নহ'লে তাত “এই ফ'নটো মচি পেলাওক” বাছনি কৰক।",
  "onboarding.transfer.failed_title": "স্থানান্তৰ সম্পূৰ্ণ নহ'ল",
  "onboarding.transfer.failed_canceled":
    "আপোনাৰ পুৰণি ফ'নত স্থানান্তৰ বাতিল কৰা হ'ল। ইয়াত একো সংৰক্ষণ কৰা হোৱা নাই।",
  "onboarding.transfer.failed_interrupted":
    "সংযোগ বিচ্ছিন্ন হ'ল। ইয়াত একো সংৰক্ষণ কৰা হোৱা নাই।",
  "onboarding.transfer.failed_storage":
    "এই ফ'নে আহি পোৱা তথ্য সংৰক্ষণ কৰিব নোৱাৰিলে, সেয়ে একো ৰখা হোৱা নাই।",
  "onboarding.transfer.failed_incompatible":
    "আপোনাৰ পুৰণি ফ'নত Airhop এপৰ নতুন সংস্কৰণ চলি আছে। এই ফ'নটো আপডে'ট কৰক, তাৰ পিছত পুনৰ চেষ্টা কৰক।",
  "onboarding.transfer.failed_unavailable":
    "এই ফ'নে স্থানীয় নেটৱৰ্ক সংযোগ খুলিব নোৱাৰে।",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop এপলৈ স্বাগতম!",
  "onboarding.hello.p1":
    "Airhop হৈছে bitchat এপৰ ওপৰত নিৰ্মিত এটা স্বতন্ত্ৰ, মুক্ত উৎসৰ ব্যক্তিগত প্ৰকল্প। ই bitchat প্ৰকল্পৰ সৈতে জড়িত নহয় বা তাৰ দ্বাৰা অনুমোদিত নহয়, আৰু কোনো বৰ্তমানৰ এপ বা সেৱাৰ অনুকৰণো নহয়, কেৱল এনে এটা বস্তু যিটো সমাজৰ সৈতে নিৰ্মাণ কৰি আৰু ভাগ-বতৰা কৰি মই আনন্দ পাওঁ।",
  "onboarding.hello.p2":
    "এইটো প্ৰথম iOS আৰু Android সংস্কৰণ, সেয়ে বন্ধুসকলৰ সৈতে পৰীক্ষা কৰিলেও আপুনি হয়তো কিছুমান বাগ পাব। যদি পায়, বা কোনো সুবিধাৰ বাবে আপোনাৰ ধাৰণা আছে, মই আপোনাৰ পৰা শুনিবলৈ ভাল পাম। {github}ত এটা issue খোলক বা {email} ঠিকনাত মোলৈ ইমেইল পঠিয়াওক।",
  "onboarding.hello.p3":
    "যদি Airhop আপোনাৰ বাবে উপযোগী, তেন্তে {github}ত এটা ষ্টাৰ দিয়াৰ বা {store}ত এটা পৰ্যালোচনা লিখাৰ কথা ভাবক। ই অধিক লোকক প্ৰকল্পটো বিচাৰি পোৱাত সহায় কৰে। চেষ্টা কৰি চোৱাৰ বাবে ধন্যবাদ!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "আপোনাৰ ফ'নে সোধাৰ আগতে",
  "onboarding.primer.lede": "প্ৰতিটোৱে কি কৰে, আৰু কি নকৰে, তলত দিয়া হ'ল।",
  "onboarding.primer.bluetooth.title": "ব্লুটুথ",
  "onboarding.primer.bluetooth.body":
    "ওচৰৰ ডিভাইচ বিচাৰি পায় আৰু সেইবোৰৰ মাজত বাৰ্তা আগবঢ়াই দিয়ে। ইয়াৰ দ্বাৰাই মেশ্ব গঠন হয় আৰু ই ইণ্টাৰনেট সংযোগ নোহোৱাকৈ কাম কৰে।",
  "onboarding.primer.location.title": "অৱস্থান",
  "onboarding.primer.location.body":
    "চহৰৰ ব্লকৰ পৰা অঞ্চললৈকে, ওচৰৰ এলেকাৰ চেনেলত আপোনাক ৰাখে। Airhop এপে আপোনাক কেতিয়াও ট্ৰেক নকৰে, আৰু আপোনাৰ সঠিক অৱস্থান কেতিয়াও আপোনাৰ ডিভাইচৰ বাহিৰলৈ নাযায়।",
  "onboarding.primer.notifications.title": "জাননী",
  "onboarding.primer.notifications.body":
    "এপ বন্ধ থাকিলেও নতুন বাৰ্তাৰ সতৰ্কবাণী লাভ কৰক। জাননীবোৰ আপোনাৰ ডিভাইচতে স্থানীয়ভাৱে সৃষ্টি হয়, কোনো ছাৰ্ভাৰৰ ভূমিকা নাথাকে।",
  "onboarding.primer.footnote":
    "আপুনি নাকচ কৰিব পাৰে। বাৰ্তাবোৰ তেতিয়াও ইণ্টাৰনেটেৰে যায়, আৰু আপুনি পিছত ছেটিঙত মত সলনি কৰিব পাৰে।",
  "onboarding.primer.cta_a11y": "অনুমতিৰ অনুৰোধলৈ অব্যাহত ৰাখক",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "ব্লুটুথ এক্সেছ",
  "permission.bluetooth.purpose": "মেশ্বৰ জৰিয়তে ওচৰৰ ডিভাইচ বিচাৰি পাবলৈ",
  "permission.location.label": "অৱস্থান এক্সেছ",
  "permission.location.purpose": "ব্লুটুথৰ পৰিসৰৰ বাহিৰৰ ঠাইৰ চেনেলত উপস্থিত হ'বলৈ",
  "permission.open_settings": "ছেটিং খোলক",
  "permission.not_now": "এতিয়া নহয়",
  "permission.blocked_title": "{label} অফ আছে",
  "permission.blocked_body": "{purpose} ছেটিঙত ইয়াক অন কৰক।",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "কিবা ভুল হ'ল",
  "error.boundary.body":
    "Airhop এপত এটা অপ্ৰত্যাশিত সমস্যা হ'ল আৰু ই দেখুৱাই থকা বস্তুটো বন্ধ কৰিবলগীয়া হ'ল।",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "আপোনাৰ কী খুলিব পৰা নাই",
  "launch.keys_unreadable_body":
    "আপোনাৰ ফ'নে Airhop এপৰ কী আনলক নকৰিলে। ফ'নটো আনলক কৰক, তাৰ পিছত পুনৰ চেষ্টা কৰক।",
  "launch.start_over": "মচি পেলাই নতুনকৈ আৰম্ভ কৰক",
  "launch.start_over_confirm_title": "এই ফ'নটো মচি পেলাবনে?",
  "launch.start_over_confirm_body":
    "এই ফ'নত থকা আপোনাৰ পৰিচয়, বাৰ্তা, সম্পৰ্ক আৰু ৱালেট ধ্বংস কৰা হয়, আৰু আপুনি নতুন কোনোবা হিচাপে পুনৰ আৰম্ভ কৰে। এইটো পূৰ্বাৱস্থালৈ ঘূৰাই আনিব নোৱাৰি।",

  // ---- App lock ----
  "lock.title": "Airhop লক কৰা আছে",
  "lock.body": "আপোনাৰ ফ'নৰ স্ক্ৰীণ লকেৰে ইয়াক আনলক কৰক।",
  "lock.unlock": "আনলক কৰক",
  "lock.auth_prompt": "Airhop খুলিবলৈ এয়া আপুনিয়েই বুলি নিশ্চিত কৰক",

  // ---- Chats: channel list ----
  "chat.channels.default": "ডিফ'ল্ট চেনেল",
  "chat.channels.yours": "আপোনাৰ চেনেল",
  "chat.channels.none": "এতিয়ালৈকে কোনো চেনেল নাই",
  "chat.channels.none_hint":
    "এটা চেনেলত যোগদান কৰিবলৈ বা সৃষ্টি কৰিবলৈ ওপৰৰ {plus} টিপক।",
  "chat.channels.none_desc":
    "এতিয়ালৈকে কোনো চেনেল নাই। এটাত যোগদান কৰিবলৈ বা সৃষ্টি কৰিবলৈ হেডাৰৰ যোগ কৰাৰ বুটামটো ব্যৱহাৰ কৰক।",
  "chat.channels.show_fewer": "কম ডিফ'ল্ট চেনেল দেখুৱাওক",
  "chat.channels.show_less": "কম দেখুৱাওক",
  "chat.channels.info": "চেনেলৰ তথ্য",
  "chat.channels.pin": "চেনেল পিন কৰক",
  "chat.channels.unpin": "চেনেল আনপিন কৰক",
  "chat.channels.mute": "চেনেল মিউট কৰক",
  "chat.channels.unmute": "চেনেল আনমিউট কৰক",
  "chat.channels.leave": "চেনেল এৰি যাওক",
  "chat.channels.leave_confirm": "এৰি যাওক",
  "chat.channels.clear_body":
    "{name} চেনেলৰ সকলো বাৰ্তা মচিবনে? এইটো পূৰ্বাৱস্থালৈ ঘূৰাই আনিব নোৱাৰি।",
  "chat.channels.leave_body":
    "{name} চেনেল এৰি যাবনে? আপুনি ইয়াৰ বাৰ্তা লাভ কৰা বন্ধ হ'ব, আৰু ইয়াৰ ইতিহাস এই ডিভাইচৰ পৰা আঁতৰোৱা হ'ব।",
  "chat.channels.more_options": "অধিক বিকল্প: {name}",
  "chat.channels.row_hint": "অধিক বিকল্পৰ বাবে দুবাৰ টিপি ধৰি ৰাখক",
  "chat.channels.teleported_tag": "{level}  ·  দূৰৰ পৰা",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "চেট মচক",
  "chat.dm.remove_contact": "সম্পৰ্ক আঁতৰাওক",
  "chat.dm.block": "এই লোকজনক অৱৰোধ কৰক",
  "chat.dm.block_confirm": "অৱৰোধ কৰক",
  "chat.dm.delete": "চেট মচক",
  "chat.dm.delete_body":
    "ই আপোনাৰ তালিকাৰ পৰা কথোপকথনটো আঁতৰায় আৰু ইয়াৰ বাৰ্তাবোৰ মচে। সম্পৰ্কটো ৰখা হয়, আৰু তেওঁৰ পৰা অহা নতুন বাৰ্তাই এটা নতুন চেট আৰম্ভ কৰে।",
  "chat.dm.in_range": "পৰিসৰৰ ভিতৰত",
  "chat.dm.row_hint": "অধিক বিকল্পৰ বাবে দুবাৰ টিপি ধৰি ৰাখক",
  "chat.dm.none": "কোনো সৰাসৰি বাৰ্তা নাই",
  "chat.dm.none_desc":
    "এনক্ৰিপ্ট কৰা সৰাসৰি বাৰ্তা আৰম্ভ কৰিবলৈ মেশ্ব টেবলৈ গৈ এজন লোকক টিপক।",
  "chat.dm.contact_info": "সম্পৰ্কৰ তথ্য",
  "chat.group.info": "গোটৰ তথ্য",
  "chat.dm.pin": "চেট পিন কৰক",
  "chat.dm.unpin": "চেট আনপিন কৰক",
  "chat.dm.mute": "চেট মিউট কৰক",
  "chat.dm.unmute": "চেট আনমিউট কৰক",
  "chat.dm.clear_body":
    "{name} নামৰ লোকজনৰ সৈতে হোৱা সকলো বাৰ্তা মচিবনে? এইটো পূৰ্বাৱস্থালৈ ঘূৰাই আনিব নোৱাৰি।",
  "chat.dm.remove_contact_body":
    "{name} নামৰ সম্পৰ্কটো আঁতৰাবনে? ই কথোপকথনটো মচে আৰু সম্পৰ্কটো পাহৰি যায়। তেওঁ পুনৰ বাৰ্তা পঠিয়ালে তেতিয়াও আপোনাৰ সৈতে যোগাযোগ কৰিব পাৰিব।",
  "chat.dm.block_body":
    "{name} নামৰ লোকজনক অৱৰোধ কৰিবনে? তেওঁ ওচৰত থাকিলেও আপুনি তেওঁক মেশ্ব টেবত নেদেখিব বা তেওঁৰ পৰা বাৰ্তা লাভ নকৰিব।",
  "chat.dm.more_options": "অধিক বিকল্প: {name}",
  "chat.dm.remove_contact_short": "সম্পৰ্ক আঁতৰাওক",
  "chat.dm.block_short": "সম্পৰ্ক অৱৰোধ কৰক",
  "chat.dm.signing_key_refused":
    "কোনোবাই {name} নামৰ লোকজনৰ বাবে এটা বেলেগ কী দাখিল কৰিছিল, আৰু Airhop এপে সেয়া অস্বীকাৰ কৰিলে। এই চেটে আগৰে পৰা থকা কীটোকে ৰাখে।",
  "chat.dm.delete_short": "চেট মচক",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "বাৰ্তা মচক",
  "chat.clear_confirm": "মচক",
  "chat.group_badge": "গোট",
  "chat.more": "অধিক",
  "chat.no_messages": "এতিয়ালৈকে কোনো বাৰ্তা নাই",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "খচৰা: {draft}",
  "chat.presence.nearby_none": "ওচৰত কোনো নাই",
  "chat.presence.active_none": "কোনো সক্ৰিয় নাই",
  "chat.you": "আপুনি",
  "chat.a11y.channel": "চেনেল {name}",
  "chat.a11y.group": "গোট {name}",
  "chat.a11y.muted": "মিউট কৰা",
  "chat.a11y.pinned": "পিন কৰা",
  "chat.pin_limit": "আপুনি সৰ্বাধিক {max}টা চেট পিন কৰিব পাৰে",
  "chat.pin_limit_body": "ঠাই উলিয়াবলৈ এটা আনপিন কৰক।",

  // ---- Chats: start something new ----
  "chat.new.title": "নতুন কিবা আৰম্ভ কৰক",
  "chat.new.channel": "ব্যক্তিগত চেনেল সৃষ্টি কৰক",
  "chat.new.channel_label": "ব্যক্তিগত চেনেল",
  "chat.new.channel_desc":
    "লিংক থকা যিকোনো লোকে যোগদান কৰিব পৰা এটা ৰুম। এটা সৃষ্টি কৰক, বা আপোনালৈ পঠিওৱা লিংকেৰে যোগদান কৰক।",
  "chat.new.group": "ব্যক্তিগত গোট সৃষ্টি কৰক",
  "chat.new.group_label": "ব্যক্তিগত গোট",
  "chat.new.group_desc":
    "নিৰ্দিষ্ট লোক বাছনি কৰক। সৰ্বাধিক 64 জন। ব্লুটুথেৰে, আৰু ইণ্টাৰনেট অন থাকিলে ইণ্টাৰনেটেৰেও।",
  "chat.new.place": "geohash দি এটা ঠাইলৈ যাওক",
  "chat.new.place_label": "এটা ঠাইলৈ যাওক",
  "chat.new.place_desc": "geohash দি যিকোনো স্থানৰ ঠাইৰ চেনেল খোলক।",
  "chat.new.reach": "পৰিসৰ",
  "chat.new.reach_internet": "ব্লুটুথ আৰু ইণ্টাৰনেটেৰে সদস্যসকলৰ ওচৰ পায়।",
  "chat.new.reach_mesh": "ব্লুটুথৰ পৰিসৰত কাম কৰে, ইণ্টাৰনেটেৰে নহয়।",
  "chat.new.reach_internet_desc":
    "ইণ্টাৰনেটেৰেও সদস্যসকলৰ ওচৰ পায়। ৰিলেসমূহে চেনেলটো সক্ৰিয় বুলি দেখিব পাৰে, কিন্তু ইয়াৰ বাৰ্তা বা ইয়াত কোন আছে সেয়া কেতিয়াও দেখা নাপায়।",
  "chat.new.reach_mesh_desc":
    "স্থানীয় মেশ্বতে থাকে। আটাইতকৈ ব্যক্তিগত, ব্লুটুথৰ পৰিসৰৰ বাহিৰলৈ একো নাযায়।",
  "chat.new.join_link": "আমন্ত্ৰণ লিংকেৰে ব্যক্তিগত চেনেলত যোগদান কৰক",
  "chat.new.back_to_chooser": "বাছনিলৈ উভতি যাওক",
  "chat.new.create_channel": "চেনেল সৃষ্টি কৰক",
  "chat.new.name_required": "প্ৰথমে চেনেলৰ নাম লিখক",
  "chat.new.name_taken": "সেই নামটো ইতিমধ্যে লোৱা হৈছে",
  "chat.new.create": "সৃষ্টি কৰক",
  "chat.new.e2ee": "এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰা। কেৱল সদস্যসকলেহে বাৰ্তাবোৰ পঢ়িব পাৰে।",
  "chat.new.invite_only":
    "কেৱল আমন্ত্ৰণেৰে। আপুনি লিংক শ্বেয়াৰ কৰা যিকোনো লোকে যোগদান কৰিব পাৰে। ওচৰৰ লোককে ধৰি আন সকলোৰে পৰা ই লুকুৱাই থাকে।",
  "chat.new.name_exists": "এই নামৰ এটা চেনেল ইতিমধ্যে আছে।",
  "chat.new.reach_bluetooth_chip": "কেৱল ব্লুটুথ",
  "chat.new.reach_internet_chip": "ব্লুটুথ + ইণ্টাৰনেট",
  "chat.new.have_link": "আমন্ত্ৰণ লিংকেৰে যোগদান কৰক",

  // ---- Chats: join by link ----
  "chat.join.title": "লিংকেৰে যোগদান কৰক",
  "chat.join.not_airhop": "সেইটো Airhop লিংক নহয়।",
  "chat.join.reach_internet": "ব্লুটুথ আৰু ইণ্টাৰনেটেৰে সদস্যসকলৰ ওচৰ পায়।",
  "chat.join.reach_mesh": "ব্লুটুথৰ পৰিসৰতে থাকে।",
  "chat.join.contact_card":
    "এটা সম্পৰ্ক ক'ড। তেওঁক আপোনাৰ সম্পৰ্কত যোগ কৰে আৰু চেট খোলে।",
  "chat.join.unverified": "সেই লিংকটো সত্যাপন কৰিব পৰা নগ'ল",
  "chat.join.unverified_body":
    "সম্পৰ্ক ক'ডটো ইয়াৰ নিজৰ কীৰ সৈতে নিমিলে, সেয়ে ইয়াক যোগ কৰা নহ'ল। তেওঁক এটা নতুন ক'ড পঠিয়াবলৈ কওক।",
  "chat.join.paste": "ক্লিপবৰ্ডৰ পৰা পেষ্ট কৰক",
  "chat.join.join": "যোগদান কৰক",
  "chat.join.public_channel":
    "ৰাজহুৱা চেনেল {name}। ওচৰৰ যিকোনো লোকে ইয়াক পঢ়িব পাৰে।",
  "chat.join.private_channel": "ব্যক্তিগত চেনেল {name}। {reach}",
  "chat.join.dm_with": "সৰাসৰি বাৰ্তা: {name}।",
  "chat.join.joined_as": "{name} হিচাপে যোগদান কৰা হ'ল",
  "chat.join.name_clash_body":
    "আপুনি ইতিমধ্যে {name} নামৰ আন এটা চেনেলত আছে। চেনেলৰ নাম কেৱল চিনাকি, সেয়ে এই আমন্ত্ৰণে নিজা চেনেল খুলিলে আৰু আপুনি থকা চেনেলটো অপৰিৱৰ্তিত আছে।",
  "chat.join.paste_hint":
    "Airhop লিংক airhop:// দি আৰম্ভ হয়। ইয়াত এটা পেষ্ট কৰক, বা টিপা লিংকে ভৰাই দিয়াটো পৰীক্ষা কৰক।",
  "chat.join.key_note":
    "ব্যক্তিগত চেনেলৰ আমন্ত্ৰণত কী থাকে, সেয়ে যোগদান তৎক্ষণাৎ হয় আৰু আন কাকো একো সোধা নহয়।",
  "chat.join.offline_note":
    "অফলাইনত কাম কৰে। লিংকটো এই ডিভাইচতে পঢ়া হয়, আৰু চেনেলটোৱে ইয়াৰ সৃষ্টিকৰ্তাই যিদৰে ছেট কৰিছে সেইদৰে সদস্যৰ ওচৰ পায়।",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "সেই খণ্ডটো খুলিব পৰা নগ'ল। অলপ পিছত পুনৰ চেষ্টা কৰক।",
  "chat.jump.title": "এটা ঠাইলৈ যাওক",
  "chat.jump.globe": "গোলকত বাছনি কৰক",
  "chat.jump.globe_note": "যিকোনো ঠাইলৈ ঘূৰাওক। অফলাইনত কাম কৰে।",
  "chat.jump.saved": "সংৰক্ষিত ঠাই",
  "chat.jump.nearby": "ওচৰত",
  "chat.jump.anywhere": "যিকোনো ঠাইৰ ৰাজহুৱা ঠাইৰ চেনেল খোলক, আপুনি নথকা ঠাইৰো।",
  "chat.jump.geohash_note":
    "ইয়াৰ geohash লিখক। যাৰ অৱস্থান সেই খণ্ডত পৰে, তেওঁলোক সকলোৱে চেনেলটো ভাগ কৰে।",
  "chat.jump.teleport_note":
    "আপুনি ওচৰত নহয়, দূৰৰ পৰা দেখা দিছে। ই কেৱল ইণ্টাৰনেটেৰে উপস্থিত হয়।",
  "chat.jump.level_cell": "{level} খণ্ড",
  "chat.jump.already_here":
    "আপুনি ইতিমধ্যে ইয়াতে আছে। “যাওক” টিপিলে আপোনাৰ {name} চেনেল খোল খায়।",
  "chat.jump.dir.n": "উ",
  "chat.jump.dir.ne": "উপূ",
  "chat.jump.dir.e": "পূ",
  "chat.jump.dir.se": "দপূ",
  "chat.jump.dir.s": "দ",
  "chat.jump.dir.sw": "দপ",
  "chat.jump.dir.w": "প",
  "chat.jump.dir.nw": "উপ",
  "chat.jump.open_n": "উত্তৰৰ খণ্ডটো খোলক",
  "chat.jump.open_ne": "উত্তৰ-পূবৰ খণ্ডটো খোলক",
  "chat.jump.open_e": "পূবৰ খণ্ডটো খোলক",
  "chat.jump.open_se": "দক্ষিণ-পূবৰ খণ্ডটো খোলক",
  "chat.jump.open_s": "দক্ষিণৰ খণ্ডটো খোলক",
  "chat.jump.open_sw": "দক্ষিণ-পশ্চিমৰ খণ্ডটো খোলক",
  "chat.jump.open_w": "পশ্চিমৰ খণ্ডটো খোলক",
  "chat.jump.open_nw": "উত্তৰ-পশ্চিমৰ খণ্ডটো খোলক",
  "chat.jump.open_place": "{name} খোলক",
  "chat.jump.remove_place": "সংৰক্ষিত ঠাইৰ পৰা {name} আঁতৰাওক",
  "chat.jump.go": "যাওক",
  "chat.jump.how":
    "geohash বিচাৰিবলৈ: এটা ঠাইৰ চেনেল খোলক > ইয়াৰ নামত টিপক > তাৰ পৰা কপি কৰক।",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ঘূৰাবলৈ টানক · জুম কৰিবলৈ চেপক · ফ'কাছ কৰিবলৈ টিপক",
  "chat.globe.zoom_in": "খণ্ড বাছনি কৰিবলৈ জুম ইন কৰক",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} খণ্ডলৈ যাওক",
  "chat.globe.larger": "ডাঙৰ খণ্ড",
  "chat.globe.smaller": "সৰু খণ্ড",
  "chat.globe.label": "গোলক, কেন্দ্ৰত {cell}",
  "chat.globe.adjust": "খণ্ডৰ আকাৰ সলনি কৰিবলৈ ওপৰলৈ বা তললৈ ছোৱাইপ কৰক",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "সকলো সদস্যৰ ওচৰ পাব পৰা নগ'ল। তেওঁলোক ওচৰত থাকোঁতে পুনৰ চেষ্টা কৰক।",
  "chat.group.you_were_added": "আপোনাক {name} গোটত যোগ কৰা হ'ল।",
  "chat.timer.you_set_1": "আপুনি অদৃশ্য হোৱা বাৰ্তা 1 দিনলৈ ছেট কৰিলে",
  "chat.timer.you_set_7": "আপুনি অদৃশ্য হোৱা বাৰ্তা 7 দিনলৈ ছেট কৰিলে",
  "chat.timer.you_set_30": "আপুনি অদৃশ্য হোৱা বাৰ্তা 30 দিনলৈ ছেট কৰিলে",
  "chat.timer.you_off": "আপুনি অদৃশ্য হোৱা বাৰ্তা অফ কৰিলে",
  "chat.timer.you_set_local_1":
    "আপুনি এই ফ'নত অদৃশ্য হোৱা বাৰ্তা 1 দিনলৈ ছেট কৰিলে",
  "chat.timer.you_set_local_7":
    "আপুনি এই ফ'নত অদৃশ্য হোৱা বাৰ্তা 7 দিনলৈ ছেট কৰিলে",
  "chat.timer.you_set_local_30":
    "আপুনি এই ফ'নত অদৃশ্য হোৱা বাৰ্তা 30 দিনলৈ ছেট কৰিলে",
  "chat.timer.you_off_local": "আপুনি এই ফ'নত অদৃশ্য হোৱা বাৰ্তা অফ কৰিলে",
  "chat.timer.peer_set_1": "{name} দ্বাৰা অদৃশ্য হোৱা বাৰ্তা 1 দিনলৈ ছেট কৰা হ'ল",
  "chat.timer.peer_set_7": "{name} দ্বাৰা অদৃশ্য হোৱা বাৰ্তা 7 দিনলৈ ছেট কৰা হ'ল",
  "chat.timer.peer_set_30": "{name} দ্বাৰা অদৃশ্য হোৱা বাৰ্তা 30 দিনলৈ ছেট কৰা হ'ল",
  "chat.timer.peer_off": "{name} দ্বাৰা অদৃশ্য হোৱা বাৰ্তা অফ কৰা হ'ল",
  "chat.timer.sheet_shared":
    "এতিয়াৰ পৰা পঠিওৱা বাৰ্তাৰ বাবে, দুয়োটা ফ'নতে। প্ৰতিটো বাৰ্তাৰ সময় প্ৰেৰকৰ ফ'নত পঠিওৱাৰ সময়ৰ পৰা, আৰু আনটো ফ'নত প্ৰথম পঢ়াৰ সময়ৰ পৰা গণনা হয়। স্ক্ৰীণশ্বট ৰোধ কৰিব নোৱাৰি।",
  "chat.timer.sheet_pending":
    "এই ফ'নত ছেট কৰা হ'ল। পৰৱৰ্তী বাৰ সংযোগ হ'লে ই {name} নামৰ লোকজনৰ ওচৰ পাব, তাৰ পিছত দুয়োটা ফ'নতে প্ৰযোজ্য হ'ব।",
  "chat.timer.sheet_bitchat":
    "কেৱল এই ফ'নত। {name} নামৰ লোকজনৰ এপে শ্বেয়াৰ কৰা টাইমাৰ সমৰ্থন নকৰে।",
  "chat.timer.sheet_local":
    "এতিয়াৰ বাবে কেৱল এই ফ'নত। যদি {name} নামৰ লোকজনৰ এপে শ্বেয়াৰ কৰা টাইমাৰ সমৰ্থন কৰে, তেন্তে পৰৱৰ্তী বাৰ সংযোগ হ'লে ই তেওঁৰ ওচৰ পাব।",
  "chat.group.invited": "আপোনাক {name} গোটলৈ আমন্ত্ৰণ জনোৱা হৈছে।",
  "chat.group.invited_you": "{name} গোটলৈ আপোনাক আমন্ত্ৰণ জনাইছে",
  "chat.group.decline": "নাকচ কৰক",
  "chat.group.decline_title": "{name} গোটৰ আমন্ত্ৰণ নাকচ কৰিবনে?",
  "chat.group.decline_body":
    "{name} আপোনাৰ সম্পৰ্কত নাই। তেওঁক অৱৰোধো কৰক, তেতিয়া আপুনি তেওঁৰ পৰা পুনৰ আমন্ত্ৰণ বা বাৰ্তা নাপাব।",
  "chat.group.decline_block": "নাকচ আৰু অৱৰোধ কৰক",
  "chat.group.you_were_removed":
    "আপোনাক {name} গোটৰ পৰা আঁতৰোৱা হ'ল। আপুনি ইয়াত আৰু বাৰ্তা পঢ়িব বা পঠিয়াব নোৱাৰে।",
  "chat.group.removed_you": "{name} গোটৰ পৰা আপোনাক আঁতৰাইছে",
  "chat.group.add_failed": "তেওঁক যোগ কৰিব পৰা নগ'ল",
  "chat.group.add_failed_body":
    "একো সলনি হোৱা নাই। হয়তো তেওঁৰ ওচৰ এতিয়া পাব পৰা নাই, গোটটো 64 জনেৰে ভৰি আছে, বা আপুনি ইয়াৰ সৃষ্টিকৰ্তা নহয়।",
  "chat.group.remove_failed": "তেওঁক আঁতৰাব পৰা নগ'ল",
  "chat.group.remove_failed_body":
    "একো সলনি হোৱা নাই। গোটটো সৃষ্টি কৰা লোকজনেহে ইয়াত কোন থাকিব সেয়া সলনি কৰিব পাৰে।",
  "chat.group.leave_creator_body":
    "{name} গোট এৰি যাবনে? আপুনি এই গোটটো সৃষ্টি কৰিছে, আৰু ইয়াৰ সৃষ্টিকৰ্তাইহে সদস্য যোগ কৰিব বা আঁতৰাব পাৰে, সেয়ে আপুনি এৰি যোৱাৰ পিছত কোনেও সেয়া কৰিব নোৱাৰিব। ইয়াৰ ইতিহাস এই ডিভাইচৰ পৰা আঁতৰোৱা হ'ব।",
  "chat.group.e2ee":
    "এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰা। কেৱল সদস্যসকলেহে বাৰ্তাবোৰ পঢ়িব পাৰে।",
  "chat.group.cap":
    "আপুনি বাছনি কৰা সৰ্বাধিক 64 জন লোক। কোনো আমন্ত্ৰণ লিংক নাই, সেয়ে লিংক ফৰৱাৰ্ড কৰি কোনেও যোগদান কৰিব নোৱাৰে।",
  "chat.group.reach":
    "ব্লুটুথৰ পৰিসৰত থকা সদস্যসকলে বাৰ্তা সৰাসৰি পায়। বাকীসকলে ইণ্টাৰনেট অন থাকিলে ইণ্টাৰনেটেৰে, নহ'লে পুনৰ পৰিসৰলৈ অহাৰ পিছত পায়।",
  "chat.group.members_label": "সদস্য",
  "chat.group.none_in_range":
    "পৰিসৰৰ ভিতৰত কোনো নাই। গোট সৃষ্টি কৰাৰ সময়ত সদস্যসকল ওচৰত থাকিব লাগিব।",
  "chat.group.create_title": "গোট সৃষ্টি কৰক",
  "chat.group.name_placeholder": "গোটৰ নাম",
  "chat.group.create": "সৃষ্টি কৰক",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "স্থানীয় মেশ্ব · কেৱল ব্লুটুথ",
  "chat.scope.mesh_desc":
    "ব্লুটুথৰ পৰিসৰৰ (প্ৰায় 10ৰ পৰা 100 মিটাৰ) ভিতৰৰ ডিভাইচৰ ওচৰ পায়। ইণ্টাৰনেট নালাগে। স্থানীয় সমন্বয়ৰ বাবে উপযুক্ত।",
  "chat.scope.block": "চহৰৰ ব্লক · ~100m",
  "chat.scope.block_desc":
    "চহৰৰ ব্লক স্তৰৰ পৰিসৰ। বাৰ্তাবোৰ ইণ্টাৰনেটেৰে দলঙেৰে সংযোগ কৰা হয়, যাতে ব্লুটুথৰ পৰিসৰৰ বাহিৰত কিন্তু ওচৰতে থকা লোকেও অংশ ল'ব পাৰে।",
  "chat.scope.neighborhood": "চুবুৰি · ~1km",
  "chat.scope.neighborhood_desc":
    "চুবুৰিৰ পৰিসৰ। ৰিলেৰ সহায়ত চলে, যাতে সৰাসৰি ব্লুটুথ সংযোগ নাথাকিলেও এলেকাটোৰ সকলো ঠাইৰ লোকৰ ওচৰ পাব পাৰি।",
  "chat.scope.city": "চহৰ · ~10km",
  "chat.scope.city_desc":
    "গোটেই চহৰৰ চেনেল। মহানগৰ এলেকাৰ সকলো ঠাইৰ লোকৰ ওচৰ পাবলৈ ভৌগোলিক অৱস্থান অনুসৰি ইণ্টাৰনেট ৰিলে ব্যৱহাৰ কৰে।",
  "chat.scope.province": "প্ৰদেশ বা ৰাজ্য · ~100km",
  "chat.scope.province_desc":
    "প্ৰদেশ বা ৰাজ্যৰ পৰিসৰ। শ শ কিল'মিটাৰ জুৰি আঞ্চলিক পৰিসৰৰ বাবে ইণ্টাৰনেটেৰে দলঙেৰে সংযোগ কৰা হয়।",
  "chat.scope.country": "দেশ বা অঞ্চল · ~1000km",
  "chat.scope.country_desc":
    "গোটেই দেশৰ পৰিসৰ। অঞ্চলটোৰ যিকোনো Airhop বা bitchat ব্যৱহাৰকাৰীয়ে যোগদান কৰিব আৰু বাৰ্তা পঢ়িব পাৰে।",
  "chat.transport.bluetooth": "কেৱল ব্লুটুথ",
  "chat.transport.both": "ব্লুটুথ + ইণ্টাৰনেট",
  "chat.transport.internet": "কেৱল ইণ্টাৰনেট",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "কমাণ্ড /{cmd}: {hint}",
  "chat.cmd.hug_hint": "এটা উষ্ণ আলিংগন পঠিয়াওক",
  "chat.cmd.slap_hint": "এটা ডাঙৰ ট্ৰাউট মাছেৰে চৰ মাৰক",
  "chat.cmd.emote_needs_target": "কাক, সেয়া কওক, যেনে /{command} @name",
  "chat.status.sending": "পঠিওৱা হৈছে…",
  "chat.status.undo_send": "পঠিওৱা বাতিল",
  "chat.status.undo": "আনডু কৰক",
  "chat.status.sent": "পঠিওৱা হ'ল",
  "chat.status.received": "লাভ কৰা হ'ল",
  "chat.status.failed": "বিফল হ'ল",
  "chat.status.canceled": "বাতিল কৰা হ'ল",
  "chat.status.waiting": "অপেক্ষাৰত",
  "chat.status.sending_short": "পঠিওৱা হৈছে",
  "chat.status.receiving": "লাভ কৰা হৈছে",
  "chat.thread.not_available": "ইয়াত উপলব্ধ নহয়",
  "chat.thread.relay_no_media":
    "ৰেডিঅ' ন'ডে বাৰ্তা কঢ়িয়াই নিয়ে কিন্তু কোনো সংলগ্নক বা ভইচ বাৰ্তা নোখোলে।",
  "chat.thread.private_channel": "ব্যক্তিগত চেনেল",
  "chat.thread.location_channel": "ঠাইৰ চেনেল",
  "chat.thread.public_channel": "ৰাজহুৱা চেনেল",
  "chat.thread.notices": "এই চেনেলৰ বিজ্ঞপ্তি",
  "chat.thread.invite": "এই চেনেললৈ কাৰোবাক আমন্ত্ৰণ জনাওক",
  "chat.thread.location_off": "অৱস্থান অফ · কেৱল ওচৰৰ লোকৰ ওচৰ পায়",
  "chat.thread.not_in_range": "ওচৰত নাই। ইণ্টাৰনেটেৰে পঠিওৱা হৈছে।",
  "chat.thread.not_nearby":
    "ওচৰত নাই। তেওঁ পুনৰ পৰিসৰলৈ আহিলে বা অনলাইন হ'লে আমি পঠিয়াম।",
  "chat.thread.no_keys":
    "তেওঁলৈ বাৰ্তা পঠিয়াবলৈ আপুনি ব্লুটুথৰ পৰিসৰত থাকিব লাগিব, বা তেওঁৰ ক'ড স্কেন কৰিব লাগিব।",
  "chat.geo.card_received":
    "{name} দ্বাৰা সম্পৰ্ক শ্বেয়াৰ কৰা হ'ল। আপোনালোকৰ কোনোবা এজন অন্য ঠাইলৈ গ'লেও কথা পাতি থাকিবলৈ আপোনাৰ সম্পৰ্কও শ্বেয়াৰ কৰক।",
  "chat.geo.exchange_complete":
    "সম্পৰ্ক বিনিময় কৰা হ'ল। এতিয়া আপোনালোকে যিকোনো ঠাইৰ পৰা ইজনে সিজনৰ সৈতে যোগাযোগ কৰিব পাৰে।",
  "chat.geo.keep_person": "এই লোকজনক ৰাখক",
  "chat.geo.keep_person_desc":
    "আপোনালোকৰ কোনোবা এজন অন্য ঠাইলৈ গ'লেও কথা পাতি থাকিবলৈ আপোনাৰ সম্পৰ্ক শ্বেয়াৰ কৰক। তেওঁ আপোনাৰ স্থায়ী পৰিচয় জানিব।",
  "chat.geo.card_sent": "শ্বেয়াৰ কৰা হ'ল · তেওঁৰটোৰ বাবে অপেক্ষা",
  "chat.thread.left_cell":
    "আপুনি এই এলেকা এৰিলে, সেয়ে তেওঁ ইয়াত আপোনাৰ ওচৰ পাব নোৱাৰে। যিকোনো ঠাইত কথা পাতি থাকিবলৈ সম্পৰ্ক বিনিময় কৰক।",
  "chat.thread.no_route":
    "এতিয়া তেওঁৰ ওচৰ পাব পৰা নাই। পথ উপলব্ধ হ'লে বাৰ্তাটো পঠিওৱা হ'ব।",
  "chat.thread.empty": "এতিয়ালৈকে কোনো বাৰ্তা নাই",
  "chat.thread.empty_desc": "এটা এনক্ৰিপ্ট কৰা কথোপকথন আৰম্ভ কৰক।",
  "chat.thread.jump_latest": "শেহতীয়া বাৰ্তালৈ যাওক",
  "chat.thread.nostr_key": "Nostr ৰাজহুৱা কী",
  "chat.thread.in_range": "পৰিসৰৰ ভিতৰত",
  "chat.thread.message": "বাৰ্তা",
  "chat.thread.message_placeholder": "বাৰ্তা…",
  "chat.thread.length_full": "বাৰ্তা ভৰি গ'ল",
  "chat.thread.waiting_for": "উভতি অহালৈ অপেক্ষা: {name} · {percent}",
  "chat.transfer.progress": "{done} / {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} বাকী",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "লোক",
  "chat.thread.cancel_transfer": "বাতিল কৰক: {name}",
  "chat.thread.hide_transfer": "অগ্ৰগতি লুকুৱাওক",
  "chat.thread.hide_transfer_hint": "ফাইলটো তথাপি আহি পাব",
  "chat.thread.bridged": "দলঙেৰে",
  "chat.thread.invite_body":
    "Airhop এপত {channel} চেনেলত মোৰ সৈতে যোগ দিয়ক — ইণ্টাৰনেট নোহোৱাকৈও চলা, ব্যক্তিগত মেশ্ব বাৰ্তালাপ।",
  "chat.thread.view_info": "তথ্য চাওক: {name}",
  "chat.board.urgent_one": "{author} দ্বাৰা জৰুৰী বিজ্ঞপ্তি · {content}",
  "chat.board.urgent_one_anon": "জৰুৰী বিজ্ঞপ্তি · {content}",
  "chat.thread.say_something": "{channel} চেনেলত কিবা কওক।",
  "chat.thread.unconfirmed_since": "{date}ৰ পৰা কোনো প্ৰেৰণ নিশ্চিত হোৱা নাই",
  "chat.thread.no_reach": "ওচৰত কোনো লোক নাই · এতিয়ালৈকে কোনেও এইটো পোৱা নাই",
  "chat.thread.channel_needs_internet":
    "ইণ্টাৰনেট অফ · এই চেনেলে কেৱল ব্লুটুথৰ পৰিসৰত থকা লোকৰ ওচৰ পায়",
  "chat.thread.cell_needs_internet":
    "ইণ্টাৰনেট অফ · এই খণ্ডৰ ওচৰ কেৱল ইণ্টাৰনেটেৰে পাব পাৰি",
  "chat.thread.geo_dm_needs_internet":
    "ইণ্টাৰনেট অফ · এই কথোপকথন কেৱল ইণ্টাৰনেটেৰে কঢ়িয়াই নিয়া হয়",
  "chat.thread.via_gateway":
    "ইণ্টাৰনেট অফ · ওচৰৰ এটা ডিভাইচে আপোনাৰ বাবে ইয়াক অনলাইনলৈ কঢ়িয়াই নিছে",
  "chat.thread.group_queued":
    "এই গোটৰ কোনো এতিয়ালৈকে ওচৰত নাই। তেওঁলোক ওচৰলৈ আহিলে ই তেওঁলোকৰ ওচৰ পাব।",
  "chat.thread.no_group_key": "আপুনি আৰু এই গোটত নাই, সেয়ে এইটো পঠিয়াব নোৱাৰি",
  "chat.thread.no_reach_offline":
    "ইণ্টাৰনেট অফ আৰু ওচৰত কোনো লোক নাই · এতিয়ালৈকে কোনেও এইটো পোৱা নাই",
  "chat.thread.mention": "উল্লেখ কৰক: {name}",
  "chat.thread.someone_talking": "{hold}। {name} কথা কৈ আছে।",
  "chat.thread.attach_note":
    "ভিডিঅ' আৰু ফাইল কেৱল ব্লুটুথৰ পৰিসৰৰ ভিতৰতহে যায়। আপুনি অনলাইন থাকিলে ফট' আৰু ভইচ বাৰ্তা ইণ্টাৰনেটৰ সম্পৰ্কসকলৰ ওচৰো পায়।",
  "chat.thread.media_securing":
    "প্ৰথমে তেওঁৰ সৈতে এনক্ৰিপশ্বন ছেট আপ কৰা হৈছে। অলপ পিছত পুনৰ চেষ্টা কৰক।",
  "chat.thread.media_unsupported":
    "তেওঁৰ এপে এনক্ৰিপ্ট কৰা ফট' বা ভইচ বাৰ্তা লাভ কৰিব নোৱাৰে, সেয়ে এইটো পঠিওৱা নহ'ল।",
  "chat.thread.media_tor":
    "Tor অন থাকোঁতে ফট' আৰু ভইচ বাৰ্তা ইণ্টাৰনেটেৰে যাব নোৱাৰে।",
  "chat.thread.message_peer": "বাৰ্তা পঠিয়াওক: {name}",
  "chat.thread.send": "বাৰ্তা পঠিয়াওক",
  "chat.thread.group": "গোট",
  "chat.bridge.nearby_only": "কেৱল ওচৰত: এই বাৰ্তাটো মেশ্ব দলঙৰ পৰা আঁতৰাই ৰাখক",
  "chat.bridge.nearby_label": "কেৱল ওচৰত · ব্লুটুথতে থাকে",
  "chat.bridge.bridging_label":
    "ওচৰৰ এলেকালৈ দলঙেৰে সংযোগ হৈছে · কেৱল ওচৰৰ বাবে টিপক",
  "chat.screenshot.you_took": "আপুনি এটা স্ক্ৰীণশ্বট ল'লে",
  "chat.screenshot.you_took_private":
    "আপুনি এটা স্ক্ৰীণশ্বট ল'লে · কাকো জনোৱা নহ'ল",
  "chat.screenshot.peer_took": "{name} দ্বাৰা স্ক্ৰীণশ্বট লোৱা হ'ল",
  "chat.screenshot.notified_dm":
    "{name} নামৰ লোকজনক জনোৱা হ'ল যে আপুনি এই কথোপকথনৰ স্ক্ৰীণশ্বট ল'লে।",
  "chat.screenshot.notified":
    "এই চেনেলৰ সকলোকে জনোৱা হ'ল যে আপুনি স্ক্ৰীণশ্বট ল'লে।",
  "chat.screenshot.not_notified":
    "কাকো জনোৱা নহ'ল। এই চেনেলটো ৰাজহুৱা, সেয়ে স্ক্ৰীণশ্বটৰ কথা ঘোষণা কৰিলে আপুনি ইয়াত আছিল বুলি অভিলেখ ৰৈ যাব।",
  "chat.thread.error": "আসোঁৱাহ",
  "chat.thread.go_back": "উভতি যাওক",
  "chat.bubble.via_bridge": "মেশ্ব দলঙেৰে",
  "chat.bubble.view_profile": "প্ৰ'ফাইল চাওক: {name}",
  "chat.bubble.forwarded": "ফৰৱাৰ্ড কৰা",
  "chat.bubble.attachment": "সংলগ্নক",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "অধিক বিকল্পৰ বাবে দুবাৰ টিপি ধৰি ৰাখক",
  "chat.bubble.more_options": "অধিক বিকল্প",
  "chat.bubble.open_link": "খোলক: {link}",
  "chat.bubble.link_confirm_body":
    "Airhop এপৰ বাহিৰত, আপোনাৰ ব্ৰাউজাৰত খোল খায়। ছাইটটোৱে আপোনাৰ IP ঠিকনা দেখিব পাৰে।",
  "chat.bubble.link_confirm_open": "খোলক",
  "chat.bubble.status_delivered": "পাইছেগৈ",
  "chat.bubble.status_read": "পঢ়া হ'ল",
  "chat.bubble.failed_retry": "পঠিয়াব পৰা নগ'ল। পুনৰ চেষ্টা কৰিবলৈ টিপক।",

  // ---- Chats: message actions and info ----
  "chat.info.title": "বাৰ্তাৰ তথ্য",
  "chat.info.delivered_to": "পাইছেগৈ · {name}",
  "chat.info.read_by": "{name} দ্বাৰা পঢ়া হ'ল",
  "chat.info.group_reach_desc": "এতিয়া ওচৰ পাব পাৰি, প্ৰেৰণৰ নিশ্চয়তা নহয়",
  "chat.info.group_alone": "আন কোনো সদস্য নাই",
  "chat.info.today_at": "আজি {time}",
  "chat.info.sending": "পঠিওৱা হৈছে…",
  "chat.info.failed": "পঠিয়াব পৰা নগ'ল",
  "chat.info.courier": "বন্ধু এজনে কঢ়িয়াই নিছে",
  "chat.info.courier_desc": "সাধ্যানুসাৰে প্ৰেৰণৰ বাবে মেশ্বক গতাই দিয়া হ'ল",
  "chat.info.sent": "পঠিওৱা হ'ল",
  "chat.info.queued": "পঠিয়াবলৈ অপেক্ষাৰত",
  "chat.info.queued_desc": "তেওঁলৈ পথ নোপোৱালৈকে এই ফ'নত ৰখা হৈছে",
  "chat.info.waiting": "অপেক্ষাৰত…",
  "chat.info.reclaimed": "ঘূৰাই লোৱা হ'ল",
  "chat.info.reclaimed_desc":
    "আপুনি এই পৰিশোধ আপোনাৰ ৱালেটলৈ ঘূৰাই ল'লে, সেয়ে ই প্ৰেৰণ কৰা নহ'ব",
  "chat.action.info": "বাৰ্তাৰ তথ্য",
  "chat.action.save_photos": "ফট'ত ছেভ কৰক",
  "chat.action.save_copy": "এটা কপি ছেভ কৰক",
  "chat.action.forward": "ফৰৱাৰ্ড কৰক",
  "chat.action.select": "বাছনি কৰক",
  "chat.select.cancel": "বাছনি বাতিল কৰক",
  "chat.action.reply": "উত্তৰ দিয়ক",
  "chat.action.react": "{emoji} দি প্ৰতিক্ৰিয়া দিয়ক",
  "chat.reply.replying_to": "উত্তৰ দিয়া হৈছে: {name}",
  "chat.reply.cancel": "উত্তৰ বাতিল কৰক",
  "chat.reply.a11y": "উত্তৰ · {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "উদ্ধৃত বাৰ্তা দেখুৱাওক",
  "chat.reaction.chip": "{emoji} প্ৰতিক্ৰিয়া",
  "chat.preview.reaction": "প্ৰতিক্ৰিয়া দিলে {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "bitchat এপৰ পৰা শ্বেয়াৰ কৰা। Airhop এপে ইয়াক খুলিব নোৱাৰে।",
  "chat.remote_media.tap_load": "লোড কৰিবলৈ টিপক",
  "chat.remote_media.loading": "লোড হৈছে…",
  "chat.remote_media.failed": "লোড কৰিব পৰা নগ'ল। পুনৰ চেষ্টা কৰিবলৈ টিপক।",
  "chat.remote_media.internet_off": "ইণ্টাৰনেট অফ আছে",
  "chat.remote_media.tor_paused": "Tor অন থকাৰ বাবে ৰখোৱা হৈছে",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "কেমেৰা",
  "chat.attach.camera_desc": "ফট' বা ভিডিঅ' লওক",
  "chat.attach.camera_desc_photo": "ফট' লওক",
  "chat.attach.video": "ভিডিঅ' ৰেকৰ্ড কৰক",
  "chat.attach.video_desc": "এটা চুটি ক্লিপ ৰেকৰ্ড কৰক",
  "chat.attach.library": "গেলেৰী",
  "chat.attach.library_desc": "আপোনাৰ গেলেৰীৰ পৰা বাছনি কৰক",
  "chat.attach.document": "নথি",
  "chat.attach.document_desc": "যিকোনো ফাইল বা PDF পঠিয়াওক",
  "chat.attach.voice": "ভইচ বাৰ্তা",
  "chat.attach.voice_desc": "ভইচ বাৰ্তা ৰেকৰ্ড কৰি পঠিয়াওক",
  "chat.attach.ecash": "ecash পঠিয়াওক",
  "chat.attach.ecash_desc": "আপোনাৰ ৱালেটৰ পৰা Cashu sats পঠিয়াওক",
  "chat.attach.location": "অৱস্থান",
  "chat.attach.location_desc": "আপুনি এই মুহূৰ্তত ক'ত আছে পঠিয়াওক",
  "chat.attach.live": "লাইভ কৰক",
  "chat.attach.live_desc": "ওচৰৰ লোকলৈ আপোনাৰ কেমেৰা লাইভ দেখুৱাওক",
  "chat.attach.title": "সংলগ্ন কৰক",
  "chat.attach.send_anyway": "তথাপি পঠিয়াওক",
  "chat.attach.bitchat_unopenable": "তেওঁ হয়তো এইটো খুলিব নোৱাৰিব",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat এপত আছে, যিয়ে ফট' আৰু ভইচ বাৰ্তা দেখুৱায় কিন্তু আন সকলো বস্তু খুলিব নোৱৰা ফাইল হিচাপে দেখুৱায়। ই গৈ পাব, কেৱল তেওঁ হয়তো ইয়াক চাব নোৱাৰিব।",
  "chat.attach.file": "এটা ফাইল সংলগ্ন কৰক",
  "chat.attach.unavailable": "ইয়াত সংলগ্নক উপলব্ধ নহয়",
  "chat.attach.not_sent": "সংলগ্নক পঠিওৱা নহ'ল",
  "chat.attach.empty_file": "সেই ফাইলটো খালী, সেয়ে পঠিয়াবলৈ একো নাই।",
  "chat.attach.read_failed": "সেই ফাইলটো পঢ়োঁতে কিবা ভুল হ'ল। আন এটা চেষ্টা কৰক।",
  "chat.attach.caption": "কেপশ্বন যোগ কৰক…",
  "chat.attach.send": "সংলগ্নক পঠিয়াওক",
  "chat.attach.generic": "সংলগ্নক",
  "chat.video_prep.preparing": "ভিডিঅ' সাজু কৰা হৈছে",
  "chat.video_prep.retrying": "সৰু কৰা হৈছে",
  "chat.video_prep.waiting": "ভিডিঅ' সাজু কৰিবলৈ অপেক্ষাৰত",
  "chat.video_prep.cancel": "এই ভিডিঅ' সাজু কৰা বন্ধ কৰক",
  "chat.video_prep.too_large": "এই ভিডিঅ'টো পঠিয়াব পৰাকৈ সৰু কৰিব পৰা নগ'ল।",
  "chat.video_prep.unreadable": "এই ভিডিঅ'টো খুলিব পৰা নগ'ল। আন এটা চেষ্টা কৰক।",
  "chat.video_prep.failed":
    "সেই ভিডিঅ'টো সাজু কৰোঁতে কিবা ভুল হ'ল। পুনৰ চেষ্টা কৰক।",
  "chat.video_prep.interrupted":
    "ভিডিঅ'টো সাজু হোৱাৰ আগতে আপুনি Airhop এৰি গ'ল। ইয়াক পুনৰ পঠিয়াবলৈ চেষ্টা কৰক।",
  "chat.trim.play": "প্ৰিভিউ চলাওক",
  "chat.trim.pause": "প্ৰিভিউ পজ কৰক",
  "chat.trim.start": "ক্লিপৰ আৰম্ভণি",
  "chat.trim.end": "ক্লিপৰ শেষ",
  "chat.media.view_full": "ফট' সম্পূৰ্ণ স্ক্ৰীণত চাওক",
  "chat.media.gone_photo": "ফট' এই ডিভাইচত নাই",
  "chat.media.gone_video": "ভিডিঅ' এই ডিভাইচত নাই",
  "chat.media.gone_voice": "ভইচ বাৰ্তা এই ডিভাইচত নাই",
  "chat.media.gone_file": "ফাইল এই ডিভাইচত নাই",
  "chat.media.gone_note":
    "এই ফ'নৰ পৰা মচা হৈছে, বা আপোনাৰ পুৰণি ফ'নৰ পৰা স্থানান্তৰ কৰা হোৱা নাই",
  "chat.media.ask_resend": "আকৌ সোধক",
  "chat.media.resend_draft": "সেই {kind} আকৌ পঠিয়াব পাৰিবনে?",
  "chat.media.kind_photo": "ফট'",
  "chat.media.kind_video": "ভিডিঅ'",
  "chat.media.kind_voice": "ভইচ বাৰ্তা",
  "chat.media.kind_file": "ফাইল",
  "chat.media.pause_voice": "ভইচ বাৰ্তা পজ কৰক",
  "chat.media.play_voice": "ভইচ বাৰ্তা চলাওক",
  "chat.media.pause_video": "ভিডিঅ' পজ কৰক",
  "chat.media.play_video": "ভিডিঅ' চলাওক",
  "chat.media.voice_back": "5 ছেকেণ্ড পিছুৱাওক",
  "chat.media.voice_forward": "5 ছেকেণ্ড আগুৱাওক",
  "chat.media.image": "ছবি",
  "chat.media.tap_load_photo": "ফট' লোড কৰিবলৈ টিপক",
  "chat.media.tap_load_voice": "ভইচ বাৰ্তা লোড কৰিবলৈ টিপক",
  "chat.media.open_document": "খোলক: {name}",
  "chat.media.document": "নথি",
  "chat.media.tap_load_video": "ভিডিঅ' লোড কৰিবলৈ টিপক",
  "chat.media.video": "ভিডিঅ'",
  "chat.media.photo": "ফট'",
  "chat.media.close_photo": "ফট' বন্ধ কৰক",
  "chat.media.save_photo": "ফট'টো আপোনাৰ ফট'ত ছেভ কৰক",
  "chat.media.share_photo": "ফট' শ্বেয়াৰ কৰক",
  "chat.media.saved_videos": "আপোনাৰ ভিডিঅ'ত ছেভ কৰা হ'ল",
  "chat.media.saved_photos": "আপোনাৰ ফট'ত ছেভ কৰা হ'ল",
  "chat.media.not_saved": "ছেভ কৰা নহ'ল",
  "chat.media.cant_open": "ফাইল খুলিব নোৱাৰি",
  "chat.media.no_app":
    "এই ডিভাইচত এই ফাইলটো খুলিব বা শ্বেয়াৰ কৰিব পৰা কোনো এপ নাই।",
  "chat.media.open_failed":
    "ফাইলটো খুলিব পৰা নগ'ল। হয়তো ইয়াক কেশ্বৰ পৰা মচা হৈছে।",
  "media.blocked.nostr_only":
    "আপুনি এই লোকজনক কেৱল এটা ৰিলেৰ জৰিয়তেহে জানে। কেৱল লিখনী উপলব্ধ। ফট', ফাইল আৰু ভইচ বাৰ্তাৰ বাবে ব্লুটুথ লাগে।",
  "media.blocked.private_channel":
    "সকলোলৈ পঠিওৱা সংলগ্নক স্বাক্ষৰিত হয় কিন্তু এনক্ৰিপ্ট কৰা নহয়, সেয়ে ব্যক্তিগত চেনেলত এনে এটা পঠিয়ালে ইয়াৰ লিখনী এনক্ৰিপ্ট কৰা থাকিলেও সংলগ্নকটো উন্মুক্ত হৈ পৰিব।",
  "media.blocked.private_group":
    "সকলোলৈ পঠিওৱা সংলগ্নক স্বাক্ষৰিত হয় কিন্তু এনক্ৰিপ্ট কৰা নহয়, সেয়ে ব্যক্তিগত গোটত এনে এটা পঠিয়ালে ইয়াৰ লিখনী এনক্ৰিপ্ট কৰা থাকিলেও সংলগ্নকটো উন্মুক্ত হৈ পৰিব।",
  "media.blocked.group_voice":
    "লাইভ কণ্ঠ ব্লুটুথৰ পৰিসৰত থকা গোটৰ সদস্যসকলৰ ওচৰ পায়। এই মুহূৰ্তত এই গোটৰ কোনো পৰিসৰত নাই। গোটলৈ ভইচ বাৰ্তা পঠিয়াবলৈ ইণ্টাৰনেট লাগে।",
  "media.blocked.group_voice_tor":
    "লাইভ কণ্ঠ ব্লুটুথৰ পৰিসৰত থকা গোটৰ সদস্যসকলৰ ওচৰ পায়। এই মুহূৰ্তত এই গোটৰ কোনো পৰিসৰত নাই। Tor অন থাকোঁতে ভইচ বাৰ্তা ইণ্টাৰনেটেৰে যাব নোৱাৰে।",
  "media.blocked.group_voice_off":
    "গোটত কথা পাতিবলৈ লাইভ কণ্ঠ ব্যৱহাৰ হয়, যিটো অফ আছে। ব্লুটুথৰ পৰিসৰত থকা সদস্যসকলৰ ওচৰ পাবলৈ ছেটিঙত ইয়াক অন কৰক।",
  "media.blocked.location_channel":
    "ঠাইৰ চেনেলে ইণ্টাৰনেটেৰে লোকৰ ওচৰ পায়, আৰু ফট', ফাইল আৰু ভইচ বাৰ্তা ব্লুটুথেৰে যায়, সেয়ে সেইবোৰ কেতিয়াও গৈ নাপাব।",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "অৱস্থান শ্বেয়াৰ কৰা হ'ল",
  "chat.location.received_summary": "নিজৰ অৱস্থান শ্বেয়াৰ কৰিলে",
  "chat.location.title": "অৱস্থান",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "মেপত খোলক",
  "chat.location.no_forward": "অৱস্থান ফৰৱাৰ্ড কৰা নহয়",
  "chat.location.no_forward_body":
    "অৱস্থান এজন লোকলৈহে পঠিওৱা হয়। আন কাৰোবাক দিব বিচাৰিলে তাৰ সলনি নিজৰ অৱস্থান শ্বেয়াৰ কৰক।",
  "chat.location.no_fix": "এইটো কিমান দূৰত আছে চাবলৈ অৱস্থানৰ অনুমতি দিয়ক",
  "chat.location.send_title": "আপোনাৰ অৱস্থান পঠিয়াওক",
  "chat.location.send_body":
    "{name} নামৰ লোকজনে এটা বিন্দু দেখিব: আপুনি এতিয়া ক'ত আছে। ই আপডে'ট হৈ নাথাকে।",
  "chat.location.send": "অৱস্থান পঠিয়াওক",
  "chat.location.finding": "আপোনাৰ অৱস্থান বিচৰা হৈছে…",
  "chat.location.no_location": "আপোনাৰ অৱস্থান পাব পৰা নগ'ল",
  "chat.location.no_location_body":
    "অৱস্থান এক্সেছৰ অনুমতি দিয়ক আৰু অৱস্থান সেৱা অন আছে বুলি নিশ্চিত কৰক, তাৰ পিছত পুনৰ চেষ্টা কৰক।",
  "chat.location.not_delivered": "আপোনাৰ অৱস্থান পঠিয়াব পৰা নগ'ল",
  "chat.location.not_delivered_body":
    "অৱস্থান শেহতীয়া থাকোঁতেহে পঠিওৱাৰ মূল্য থাকে, সেয়ে ইয়াক পিছলৈ ৰখা নহয়। {name} নামৰ লোকজনৰ ওচৰ পাব পৰা হ'লে পুনৰ চেষ্টা কৰক।",
  "chat.location.direction.n": "উত্তৰফালে",
  "chat.location.direction.ne": "উত্তৰ-পূবফালে",
  "chat.location.direction.e": "পূবফালে",
  "chat.location.direction.se": "দক্ষিণ-পূবফালে",
  "chat.location.direction.s": "দক্ষিণফালে",
  "chat.location.direction.sw": "দক্ষিণ-পশ্চিমফালে",
  "chat.location.direction.w": "পশ্চিমফালে",
  "chat.location.direction.nw": "উত্তৰ-পশ্চিমফালে",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ঘণ্টি পঠিওৱা হ'ল",
  "chat.ring.received_summary": "ঘণ্টি বজালে",
  "chat.ring.alert.title": "ঘণ্টি বাজিছে · {sender}",
  "chat.ring.alert.body": "আপোনাৰ বাৰ্তা চাওক",
  "chat.ring.alert.open": "খোলক",
  "chat.ring.alert.snooze": "1 ঘণ্টাৰ বাবে স্নুজ কৰক",
  "chat.ring.sent_snoozed": "ঘণ্টি পঠিওৱা হ'ল · স্নুজ কৰা আছে",
  "chat.ring.sent_too_soon": "ঘণ্টি পঠিওৱা হ'ল · অতি সোনকালে",
  "chat.ring.sent_not_allowed": "ঘণ্টি পঠিওৱা হ'ল · অনুমতি নাই",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "ইয়াত ভইচ বাৰ্তা উপলব্ধ নহয়",
  "chat.voice.hold_live": "লাইভ কথা ক'বলৈ টিপি ধৰক",
  "chat.voice.hold_record": "ভইচ বাৰ্তা ৰেকৰ্ড কৰিবলৈ টিপি ধৰক",
  "chat.voice.cancel_recording": "ৰেকৰ্ডিং বাতিল কৰক",
  "chat.voice.slide_cancel": "বাতিল কৰিবলৈ স্লাইড কৰক",
  "chat.voice.release_cancel": "বাতিল কৰিবলৈ এৰি দিয়ক",
  "chat.voice.a11y_toggle": "কথা কোৱা আৰম্ভ বা বন্ধ কৰিবলৈ দুবাৰ টিপক।",
  "chat.voice.limit_reached": "দুই মিনিটৰ সীমা পোৱা গ'ল, পঠিয়াবলৈ এৰি দিয়ক",
  "chat.voice.limit_sent": "দুই মিনিটৰ সীমা পোৱা গ'ল, বাৰ্তা পঠিওৱা হ'ল",
  "chat.voice.stop_send": "ৰেকৰ্ডিং বন্ধ কৰি পঠিয়াওক",
  "chat.voice.not_recorded": "ভইচ বাৰ্তা ৰেকৰ্ড নহ'ল",
  "chat.video_note.hold": "ভিডিঅ' বাৰ্তা ৰেকৰ্ড কৰিবলৈ টিপি ধৰক",
  "chat.video_note.a11y_toggle": "ৰেকৰ্ডিং আৰম্ভ বা বন্ধ কৰিবলৈ দুবাৰ টিপক।",
  "chat.video_note.not_recorded": "ভিডিঅ' বাৰ্তা ৰেকৰ্ড নহ'ল",
  "chat.video_note.limit_sent": "সময় শেষ, ভিডিঅ' বাৰ্তা পঠিওৱা হ'ল",
  "chat.video_note.a11y": "ভিডিঅ' বাৰ্তা, শব্দৰ বাবে দুবাৰ টিপক",
  "chat.video_note.sound_on": "শব্দ অন কৰক",
  "chat.video_note.sound_off": "শব্দ অফ কৰক",
  "chat.live_video.preview": "লাইভ ভিডিঅ'",
  "chat.live_video.badge": "লাইভ",
  "chat.live_video.reconnecting": "পুনৰ সংযোগ কৰা হৈছে…",
  "chat.live_video.a11y": "{name} লাইভত আছে। চাবলৈ দুবাৰ টিপক।",
  "chat.live_video.live_from": "{name} লাইভত আছে",
  "chat.live_video.sound": "শব্দ",
  "chat.live_video.ended": "লাইভ শেষ হ'ল",
  "chat.live_video.title": "লাইভ ভিডিঅ'",
  "chat.live_video.go_live": "লাইভ কৰক",
  "chat.live_video.end": "শেষ কৰক",
  "chat.live_video.ending": "শেষ কৰা হৈছে…",
  "chat.live_video.end_title": "লাইভ ভিডিঅ' শেষ কৰিবনে?",
  "chat.live_video.end_body":
    "শেষ কৰিলে ৰেকৰ্ডিংটো এই চেটত থাকে। পেলাই দিলে চাই থকা সকলোকে ইয়াক পেলাই দিবলৈ কোৱা হয়।",
  "chat.live_video.discard": "পেলাই দিয়ক",
  "chat.live_video.keep": "লাইভ চলাই ৰাখক",
  "chat.live_video.audience_room": "ব্লুটুথৰ পৰিসৰত থকা সকলোৱে চাব পাৰে।",
  "chat.live_video.audience_dm": "কেৱল {name} নামৰ লোকজনেহে চাব পাৰে।",
  "chat.live_video.nobody": "এই মুহূৰ্তত চাবলৈ পৰিসৰত কোনো নাই।",
  "chat.live_video.signal_good": "ঠিকমতে চলি আছে",
  "chat.live_video.signal_weak": "পিছ পৰি আছে",
  "chat.live_video.signal_poor":
    "ভিডিঅ'ৰ বাবে অতি লেহেমীয়া, কেৱল শব্দ পঠিওৱা হৈছে",
  "chat.live_video.mic": "মাইক্ৰ'ফ'ন",
  "chat.live_video.no_sound": "শব্দ নাই",
  "chat.live_video.flip": "কেমেৰা সলনি কৰক",
  "chat.live_video.camera_lost": "কেমেৰা বন্ধ হ'ল, সেয়ে লাইভ শেষ হ'ল",
  "chat.live_video.failed": "লাইভ কৰিব পৰা নগ'ল",
  "chat.live_video.kept_here":
    "ফাইল হিচাপে পঠিয়াবলৈ অতি দীঘল। চোৱা প্ৰতিজনে নিজৰ কপি ৰাখে।",
  "chat.voice.lift_lock": "হাত নলগোৱাকৈ ৰেকৰ্ড কৰিবলৈ ওপৰলৈ স্লাইড কৰক",
  "chat.voice.live_speaking": "{name} কথা কৈ আছে",
  "chat.voice.live_ended": "শেষ হ'ল",
  "chat.voice.live_stopped": "লাইভ কণ্ঠ শেষ হ'ল",
  "voice.unavailable": "লাইভ কণ্ঠ উপলব্ধ নহয়",
  "voice.recording_stopped": "ৰেকৰ্ডিং বন্ধ হ'ল",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "কেমেৰা এক্সেছ",
  "chat.perm.camera_purpose": "পঠিয়াবলৈ ফট' ল'বলৈ",
  "chat.perm.photo_label": "ফট' এক্সেছ",
  "chat.perm.photo_purpose": "পঠিয়াবলৈ ফট' বা ভিডিঅ' বাছনি কৰিবলৈ",
  "chat.perm.photo_save_purpose": "এইটো আপোনাৰ ফট'ত ছেভ কৰিবলৈ",
  "chat.perm.mic_label": "মাইক্ৰ'ফ'ন এক্সেছ",
  "chat.perm.mic_live_purpose": "ওচৰৰ লোকৰ সৈতে কথা পাতিবলৈ",
  "chat.perm.mic_note_purpose": "ভইচ বাৰ্তা ৰেকৰ্ড কৰিবলৈ",
  "chat.perm.video_note_purpose": "ভিডিঅ' বাৰ্তা ৰেকৰ্ড কৰিবলৈ",
  "chat.perm.live_video_purpose": "লাইভ কৰিবলৈ",
  "chat.perm.recording_stopped": "ৰেকৰ্ডিং বন্ধ হ'ল",
  "chat.perm.record_failed":
    "ৰেকৰ্ডিং আৰম্ভ কৰিব পৰা নগ'ল। মাইক্ৰ'ফ'নৰ অনুমতি পৰীক্ষা কৰক।",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "সংগ্ৰহ কৰা হ'ল",
  "chat.ecash.reclaimed": "ঘূৰাই লোৱা হ'ল",
  "chat.ecash.locked": "আন কাৰোবাৰ বাবে লক কৰা",
  "chat.ecash.claiming": "সংগ্ৰহ কৰা হৈছে…",
  "chat.ecash.claim": "সংগ্ৰহ কৰক",
  "chat.ecash.claim_amount": "{amount} {unit} সংগ্ৰহ কৰক",
  "chat.ecash.already_claimed": "ইতিমধ্যে সংগ্ৰহ কৰা হৈছে",
  "chat.ecash.already_claimed_body":
    "এই ট'কেনৰ সকলো ইতিমধ্যে আপোনাৰ ৱালেটত আছে, সেয়ে একো যোগ কৰা নহ'ল।",

  // ---- Chats: channel info ----
  "chat.info.about": "বিষয়ে",
  "chat.info.group_desc":
    "এটা ব্যক্তিগত গোট। ব্লুটুথ বা ইণ্টাৰনেটেৰে, কেৱল ইয়াৰ সদস্যসকলেহে ইয়াক পঢ়িব পাৰে।",
  "chat.info.teleported_desc":
    "এই geohash খণ্ডৰ এটা ৰাজহুৱা ঠাইৰ চেনেল। খণ্ডটোত থকা Airhop বা bitchat এপৰ যিকোনো লোকে ইণ্টাৰনেটেৰে ইয়াক ভাগ কৰে। আপুনি দূৰৰ পৰা চাই আছে, শাৰীৰিকভাৱে ইয়াত নাই।",
  "chat.info.custom_desc":
    "এটা কাষ্টম চেনেল। নামটো জনা যিকোনো লোকে যিকোনো Airhop বা bitchat ডিভাইচৰ পৰা যোগদান কৰিব পাৰে।",
  "chat.info.private_e2ee": "ব্যক্তিগত · এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰা",
  "chat.info.public_plain": "ৰাজহুৱা · এনক্ৰিপ্ট কৰা নহয়",
  "chat.info.teleport_privacy":
    "আপুনি দূৰৰ পৰা যোৱা এটা ঠাই। ই ইণ্টাৰনেটেৰে এই খণ্ডৰ সকলোৰে ওচৰ পায়, আৰু ব্লুটুথৰ পৰিসৰত থকা কাৰো ওচৰ নাপায়।",
  "chat.info.location_off_privacy":
    "অৱস্থান অফ আছে, সেয়ে এই চেনেলে কেৱল ব্লুটুথেৰে ওচৰৰ ডিভাইচৰ ওচৰ পায়। ইণ্টাৰনেটেৰে ইয়াৰ এলেকাৰ খণ্ডৰ ওচৰ পাবলৈ অৱস্থান অন কৰক।",
  "chat.info.invite_privacy":
    "আপুনি লিংকৰ জৰিয়তে আমন্ত্ৰণ জনোৱা লোকেহে ইয়াক পঢ়িব পাৰে। ওচৰৰ লোককে ধৰি আন সকলোৰে পৰা ই লুকুৱাই থাকে।",
  "chat.info.public_privacy":
    "যোগদান কৰা যিকোনো লোকে প্ৰতিটো বাৰ্তা পঢ়িব পাৰে। ব্যক্তিগত কথোপকথনৰ বাবে সৰাসৰি বাৰ্তা ব্যৱহাৰ কৰক; সৰাসৰি বাৰ্তা এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰা।",
  "chat.info.remove_member": "সদস্য আঁতৰাওক",
  "chat.info.remove_member_body":
    "{name} নামৰ লোকজনক গোটৰ পৰা আঁতৰাবনে? গোটৰ কী সলনি হয়, যাতে তেওঁ নতুন বাৰ্তা আৰু পঢ়িব নোৱাৰে।",
  "chat.info.message_member": "বাৰ্তা পঠিয়াওক: {name}",
  "chat.info.remove_member_a11y": "আঁতৰাওক: {name}",
  "chat.info.no_addable":
    "যোগ কৰিবলৈ ওচৰ পাব পৰা কোনো লোক নাই। সদস্যসকল ওচৰত থাকিব লাগিব।",
  "chat.info.teleported_tag": "{level}  ·  দূৰৰ পৰা",
  "chat.info.active": "সক্ৰিয়",
  "chat.info.members": "সদস্য",
  "chat.info.bookmark": "এই ঠাই বুকমাৰ্ক কৰক",
  "chat.info.remove_bookmark": "বুকমাৰ্ক আঁতৰাওক",
  "chat.info.default_notice":
    "ডিফ'ল্ট চেনেল এৰি যাব নোৱাৰি। সেইবোৰ Airhop মেশ্ব প্ৰট'কলৰ অংশ।",
  "chat.info.custom_channel": "কাষ্টম চেনেল",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash কপি কৰক",
  "chat.info.relays": "ৰিলে",
  "chat.info.show_relays": "এই চেনেল কঢ়িয়াই নিয়া ৰিলেসমূহ দেখুৱাওক",
  "chat.info.relay_custom": "কাষ্টম",
  "chat.info.relays_none": "নাই। এই মুহূৰ্তত এই খণ্ডটো কেৱল ব্লুটুথৰ।",
  "chat.info.search_members": "সদস্য সন্ধান কৰক",
  "chat.info.search_members_placeholder": "সদস্য সন্ধান কৰক…",
  "chat.info.teleported": "দূৰৰ পৰা",
  "chat.info.creator": "সৃষ্টিকৰ্তা",
  "chat.info.no_matches": "কোনো মিল নাই",
  "chat.info.no_one_here": "এতিয়ালৈকে ইয়াত কোনো নাই",
  "chat.info.add_members": "সদস্য যোগ কৰক",
  "chat.info.add_selected": "বাছনি কৰা সদস্য যোগ কৰক",
  "chat.info.add": "যোগ কৰক",
  "chat.info.leave_group": "গোট এৰি যাওক",
  "chat.info.leave_channel": "চেনেল এৰি যাওক",
  "chat.info.leave": "এৰি যাওক",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date}ৰ পৰা চেট কৰি আছে",
  "chat.contact.verified_since": "{date}ৰ পৰা সত্যাপিত",
  "chat.contact.anonymous": "বেনামী",
  "chat.contact.anonymous_desc":
    "সত্যাপন কৰিবলৈ স্থায়ী পৰিচয় নথকা এটা geohash ছদ্মনাম",
  "chat.contact.verified": "সত্যাপিত",
  "chat.contact.verified_desc": "তেওঁৰ QR ক'ড স্কেন কৰা হৈছে",
  "chat.contact.verified_desc_compared": "তেওঁৰ সৈতে ক'ড মিলাই চোৱা হৈছে",
  "chat.contact.not_verified": "সত্যাপিত নহয়",
  "chat.contact.not_verified_desc":
    "এয়া সঁচাকৈ তেওঁ বুলি নিশ্চিত কৰিবলৈ তেওঁৰ ক'ড স্কেন কৰক, বা কলত এটা ক'ড মিলাই চাওক",
  "chat.contact.e2ee": "এণ্ড-টু-এণ্ড এনক্ৰিপ্ট কৰা",
  "chat.contact.e2ee_nostr":
    "NIP-17 গিফ্ট-ৰেপ কৰা, সেয়ে ৰিলেসমূহে ইয়াক পঢ়িব নোৱাৰে",
  "chat.contact.e2ee_mesh": "Noise XX, লগতে Airhop ডিভাইচৰ মাজত Double Ratchet",
  "chat.contact.copy_nostr": "Nostr ৰাজহুৱা কী কপি কৰক",
  "chat.contact.nostr_key": "Nostr ৰাজহুৱা কী",
  "chat.contact.cell_key_note":
    "এই কী আপোনালোক লগ পোৱা এলেকাৰ। আপোনালোকৰ কোনোবা এজন অন্য ঠাইলৈ গ'লে ই সলনি হয়, আৰু তাৰ লগতে কথোপকথনো বন্ধ হয়। যিকোনো ঠাইত কথা পাতি থাকিবলৈ সম্পৰ্ক বিনিময় কৰক।",
  "chat.contact.peer_name": "লোকৰ নাম",
  "chat.contact.peer_id": "পিয়েৰ ID",
  "chat.contact.rename": "নাম সলনি কৰক",
  "chat.contact.rename_needs_contact":
    "আপুনি যাৰ কী ৰাখে, তেওঁলোকৰহে নাম সলনি কৰিব পাৰে। প্ৰথমে সম্পৰ্ক বিনিময় কৰক, তাৰ পিছত এইটো কেৱল আপুনি দেখা এটা নাম হ'ব।",
  "chat.contact.rename_needs_keys":
    "এই সম্পৰ্কৰ বাবে এতিয়ালৈকে কোনো কী নাই। তেওঁলৈ বাৰ্তা পঠিয়াওক, বা তেওঁৰ ক'ড স্কেন কৰক, তেতিয়া আপুনি তেওঁক কেৱল আপুনি দেখা এটা নাম দিব পাৰিব।",
  "chat.contact.renamed_by_you": "তেওঁৰ বাবে আপোনাৰ দিয়া নাম",
  "chat.contact.copy_peer_id": "পিয়েৰ ID কপি কৰক",
  "chat.contact.verify": "সম্পৰ্ক সত্যাপন কৰক",
  "chat.contact.allow_ring": "ঘণ্টিৰ সতৰ্কবাণীৰ অনুমতি দিয়ক",
  "chat.contact.allow_ring_desc":
    "এই কথোপকথন মিউট কৰা থাকিলেও, আপোনাৰ মনোযোগ আকৰ্ষণ কৰিবলৈ তেওঁক আপোনাৰ ফ'নত ঘণ্টি বজাবলৈ দিয়ক। নীৰৱ ম'ড আৰু অসুবিধা নিদিব তেতিয়াও প্ৰযোজ্য হয়।",
  "chat.contact.allow_ring_needs_keys":
    "এই সম্পৰ্কৰ বাবে এতিয়ালৈকে কোনো কী নাই। তেওঁক আপোনাক ঘণ্টি বজাবলৈ দিবলৈ তেওঁলৈ বাৰ্তা পঠিয়াওক, বা তেওঁৰ ক'ড স্কেন কৰক।",
  "chat.contact.allow_ring_master_off":
    "ছেটিঙলৈ গৈ {setting} অন নকৰালৈকে কোনেও আপোনাৰ ফ'নত ঘণ্টি বজাব নোৱাৰে।",
  "chat.contact.ring_action": "ঘণ্টি বজাওক",
  "chat.contact.ringing": "ঘণ্টি বজোৱা হৈছে…",
  "chat.contact.ring_hint_nearby": "তেওঁ ওচৰত থাকোঁতেহে ঘণ্টি কাম কৰে",
  "chat.contact.ring_hint_not_allowed": "তেওঁ আপোনাক ঘণ্টি বজাবলৈ অনুমতি দিয়া নাই",
  "chat.contact.ring_hint_snoozed": "তেওঁ এতিয়াৰ বাবে ঘণ্টি স্নুজ কৰি ৰাখিছে",
  "chat.contact.ring_hint_too_soon": "অলপ আগতে তেওঁলৈ ঘণ্টি বজোৱা হৈছিল",
  "chat.contact.ring_hint_again_in": "{time} পিছত পুনৰ ঘণ্টি বজাওক",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "বিজ্ঞপ্তি",
  "chat.notices.post_area": "এই এলেকাত এটা বিজ্ঞপ্তি দিয়ক",
  "chat.notices.post_mesh": "মেশ্বত এটা বিজ্ঞপ্তি দিয়ক",
  "chat.notices.mark_urgent": "জৰুৰী বুলি চিহ্নিত কৰক",
  "chat.notices.post": "বিজ্ঞপ্তি দিয়ক",
  "chat.notices.post_short": "দিয়ক",
  "chat.notices.delete": "বিজ্ঞপ্তি মচক",
  "chat.notices.delete_title": "এই বিজ্ঞপ্তি মচিবনে?",
  "chat.notices.delete_body":
    "যাৰ ওচৰত এইটো আছে, সকলোকে ইয়াক আঁতৰাবলৈ কোৱা হয়। আপুনি এইটো পূৰ্বাৱস্থালৈ ঘূৰাই আনিব নোৱাৰে।",
  "chat.notices.permanent": "স্থায়ী",
  "chat.notices.fades_soon": "সোনকালে নোহোৱা হ'ব",
  "chat.notices.1_hour": "1 ঘণ্টা",
  "chat.notices.6_hours": "6 ঘণ্টা",
  "chat.notices.24_hours": "24 ঘণ্টা",
  "chat.notices.7_days": "7 দিন",
  "chat.notices.fading": "নোহোৱা হৈ আছে",
  "chat.notices.scope_geo": "ঠাই",
  "chat.notices.scope_mesh": "মেশ্ব",
  "chat.notices.urgent_short": "জৰুৰী",
  "chat.notices.permanent_warning":
    "কেতিয়াও নোহোৱা নহয়। ৰাজহুৱা আৰু এই এলেকাৰ সৈতে বান্ধ খোৱা, আৰু আপুনি ইয়াক ঘূৰাই ল'ব নোৱাৰে।",
  "chat.notices.none":
    "এতিয়ালৈকে কোনো বিজ্ঞপ্তি নাই। আনৰ বাবে ইয়াত থাকিবলৈ এটা বিজ্ঞপ্তি দিয়ক।",

  // ---- Chats: search results ----
  "chat.search.photos": "ফট'",
  "chat.search.videos": "ভিডিঅ'",
  "chat.search.audio": "অডিঅ'",
  "chat.search.documents": "নথি",
  "chat.search.links": "লিংক",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "ফিল্টাৰ: {filter}",
  "chat.search.no_photos": "এতিয়ালৈকে কোনো ফট' নাই",
  "chat.search.no_videos": "এতিয়ালৈকে কোনো ভিডিঅ' নাই",
  "chat.search.no_audio": "এতিয়ালৈকে কোনো অডিঅ' নাই",
  "chat.search.no_documents": "এতিয়ালৈকে কোনো নথি নাই",
  "chat.search.no_links": "এতিয়ালৈকে কোনো লিংক নাই",
  "chat.search.no_ecash": "এতিয়ালৈকে কোনো ecash নাই",
  "chat.search.no_photos_matching": "“{query}”ৰ সৈতে মিলা কোনো ফট' নাই",
  "chat.search.no_videos_matching": "“{query}”ৰ সৈতে মিলা কোনো ভিডিঅ' নাই",
  "chat.search.no_audio_matching": "“{query}”ৰ সৈতে মিলা কোনো অডিঅ' নাই",
  "chat.search.no_documents_matching": "“{query}”ৰ সৈতে মিলা কোনো নথি নাই",
  "chat.search.no_links_matching": "“{query}”ৰ সৈতে মিলা কোনো লিংক নাই",
  "chat.search.no_ecash_matching": "“{query}”ৰ সৈতে মিলা কোনো ecash নাই",
  "chat.search.result_a11y": "{chat}, {kind}, প্ৰেৰক: {sender}",
  "chat.search.result_mine_a11y": "{chat}, আপুনি পঠিওৱা {kind}",
  "chat.search.section_chats": "চেট",
  "chat.search.section_messages": "বাৰ্তা",
  "chat.search.section_notices": "বিজ্ঞপ্তি",
  "chat.search.hint": "বাৰ্তা আৰু চেট সন্ধান কৰক, বা ওপৰৰ এটা ফিল্টাৰ বাছনি কৰক।",
  "chat.search.no_results": "“{query}”ৰ বাবে কোনো ফলাফল নাই",
  "chat.search.open_chat": "খোলক: {name}",
  "chat.search.message_a11y": "{chat}, প্ৰেৰক {sender}, বাৰ্তা: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, আপোনাৰ বাৰ্তা: {snippet}",
  "chat.search.notice_a11y": "বিজ্ঞপ্তি, {chat}, প্ৰেৰক {author}: {snippet}",
  "chat.search.urgent": "জৰুৰী ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "সকলো পঢ়া বুলি চিহ্নিত কৰক",
  "chat.notif.clear_list": "তালিকা মচক",
  "chat.notif.title": "জাননী",
  "chat.notif.clear_short": "মচক",
  "chat.notif.close": "জাননী বন্ধ কৰক",
  "chat.notif.none": "এতিয়ালৈকে কোনো জাননী নাই",
  "chat.notif.none_desc":
    "আপোনাৰ চেনেল আৰু চেটৰ বাৰ্তা, উল্লেখ আৰু বিজ্ঞপ্তি ইয়াত দেখা যায়।",
  "chat.notif.new": "নতুন",
  "chat.notif.notice_in": "{channel} চেনেলত বিজ্ঞপ্তি",
  "chat.notif.in_room": "· {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "ফৰৱাৰ্ড কৰক…",
  "chat.forward.to": "ফৰৱাৰ্ড কৰক: {name}",
  "chat.forward.cant_send_here": "ইয়াত ফৰৱাৰ্ড কৰিব নোৱাৰি",
  "chat.forward.cant_send_to": "ফৰৱাৰ্ড কৰিব নোৱাৰি: {name}",
  "chat.forward.too_long_for_dm":
    "সৰাসৰি বাৰ্তাৰ বাবে অতি দীঘল। তাৰ সলনি ইয়াক এটা চেনেল বা গোটলৈ ফৰৱাৰ্ড কৰক।",
  "chat.forward.too_long_for_public":
    "ৰাজহুৱা ৰুমৰ বাবে অতি দীঘল, তাত ইয়াক স্পাম হিচাপে লুকুওৱা হ'ব। তাৰ সলনি ইয়াক এটা গোটলৈ ফৰৱাৰ্ড কৰক।",
  "chat.forward.channels": "চেনেল",
  "chat.forward.groups": "গোট",
  "chat.forward.locations": "ঠাই",
  "chat.forward.dms": "সৰাসৰি বাৰ্তা",
  "chat.forward.none": "এতিয়ালৈকে আন কোনো চেট নাই",
  "chat.forward.app_row": "ফৰৱাৰ্ড কৰা নহয়",
  "chat.forward.app_row_body":
    "এই শাৰীটো কোনো লোকৰ পৰা নহয়, Airhop এপৰ পৰা আহিছে, সেয়ে আগবঢ়াই দিবলৈ একো নাই।",
  "chat.forward.has_ecash":
    "ইয়াত ecash আছে, আৰু যিয়ে প্ৰথমে সংগ্ৰহ কৰে তেৱেঁই ধন ৰাখে, সেয়ে ইয়াক ফৰৱাৰ্ড কৰা নহয়।",
  "chat.forward.public_title": "{name} চেনেললৈ ফৰৱাৰ্ড কৰিবনে?",
  "chat.forward.public_mesh_body":
    "তাত ওচৰৰ যিকোনো লোকে ইয়াক পঢ়িব পাৰে, আৰু ইয়াক ঘূৰাই ল'ব নোৱাৰি।",
  "chat.forward.public_geo_body":
    "তাত ৰাজহুৱা ইণ্টাৰনেট ৰিলেসমূহকে ধৰি এই এলেকাৰ যিকোনো লোকে ইয়াক পঢ়িব পাৰে, আৰু ইয়াক ঘূৰাই ল'ব নোৱাৰি।",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "মেশ্ব আৰম্ভ কৰা হৈছে…",
  "mesh.banner.no_bluetooth": "এই ডিভাইচত ব্লুটুথ নাই · কেৱল ইণ্টাৰনেট",
  "mesh.banner.bluetooth_off": "ব্লুটুথ অফ · মেশ্ব উপলব্ধ নহয়",
  "mesh.banner.bluetooth_off_wifi": "ব্লুটুথ অফ · মেশ্ব ৱাই-ফাইত চলি আছে",
  "mesh.banner.permission_needed": "ব্লুটুথৰ অনুমতি লাগে",
  "mesh.banner.blocked": "ব্লুটুথ অৱৰোধ কৰা · ছেটিঙত অনুমতি দিয়ক",
  "mesh.banner.advertising_unsupported":
    "এই ফ'নে আনক দেখিব পাৰে কিন্তু আনে ইয়াক বিচাৰি নাপায়",
  "mesh.banner.paused": "মেশ্ব ৰখোৱা হৈছে · আপুনি অনুপস্থিত",
  "mesh.banner.location_off": "অৱস্থান অফ · ঠাইৰ চেনেল কেৱল ওচৰলৈ যায়",
  "mesh.banner.battery_saver": "বেটাৰী ছেভাৰ · কম সঘনাই স্কেন কৰা হৈছে",
  "mesh.banner.wipe_incomplete":
    "মচি পেলোৱা সম্পূৰ্ণ নহ'ল · কিছু তথ্য থাকি যাব পাৰে, পুনৰ খুলিলে আকৌ চেষ্টা কৰা হ'ব",
  "mesh.banner.identity_elsewhere":
    "আপোনাৰ পৰিচয় আন এটা ফ'নতো আছে · ব্যৱহাৰ নকৰাটো মচি পেলাওক",
  "mesh.banner.wifi_off": "ৱাই-ফাই অফ · ডাঙৰ ফাইল লাহে লাহে যায়",
  "mesh.banner.clock_skew": "এই ফ'নৰ ঘড়ী ভুল · তাৰিখ আৰু সময় স্বয়ংক্ৰিয়লৈ ছেট কৰক",
  "mesh.banner.internet_off": "ইণ্টাৰনেট অফ · কেৱল ব্লুটুথ",
  "mesh.banner.relaying": "স্থানীয় লোক নাই · Nostr ৰিলেৰে পঠিওৱা হৈছে",
  "mesh.banner.tor": "Tor অন · ইণ্টাৰনেট ট্ৰেফিক Tor নেটৱৰ্কেৰে যায়",
  "mesh.banner.tor_starting": "Tor আৰম্ভ কৰা হৈছে · সংযোগ কৰা হৈছে",
  "mesh.banner.tor_blocked": "Tor সংযোগ কৰিব নোৱাৰিলে · মেশ্ব তথাপি চলে",
  "mesh.banner.gateway": "ইণ্টাৰনেট গেটৱে অন · ওচৰৰ লোকৰ বাৰ্তা আগবঢ়াই দিয়া হৈছে",
  "mesh.banner.bridge": "মেশ্ব দলং অন · ৰাজহুৱা চেট সংযোগ কৰা",
  "mesh.banner.background_limits": "{brand} ফ'নে বেকগ্ৰাউণ্ডত মেশ্ব ৰখাব পাৰে",
  "mesh.banner.action.turn_on": "অন কৰক",
  "mesh.banner.action.allow": "অনুমতি দিয়ক",
  "mesh.banner.action.resume": "পুনৰ আৰম্ভ কৰক",
  "mesh.banner.action.fix": "ঠিক কৰক",
  "mesh.banner.hint.resume": "মেশ্ব পুনৰ আৰম্ভ কৰে",
  "mesh.banner.hint.enable_bluetooth": "ব্লুটুথ অন কৰিবলৈ Android ছিষ্টেমক সোধে",
  "mesh.banner.hint.app_settings": "ছিষ্টেম ছেটিঙত Airhop এপৰ অনুমতি খোলে",
  "mesh.banner.hint.battery_settings": "এই ফ'নৰ বেকগ্ৰাউণ্ড কাৰ্যকলাপৰ ছেটিং খোলে",
  "mesh.banner.hint.tor_settings": "Airhop এপৰ Tor ছেটিং খোলে",
  "mesh.banner.hint.enable_location":
    "অৱস্থান এক্সেছৰ অনুমতি সোধে, বা ছেটিঙত কেনেকৈ অনুমতি দিব বুজাই দিয়ে",
  "mesh.banner.dismiss": "আঁতৰাওক: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "এই টোকাটো চিৰদিনৰ বাবে লুকুৱায়",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "ওচৰৰ লোক বিচৰা হৈছে…",
  "mesh.radar.starting": "মেশ্ব আৰম্ভ কৰা হৈছে…",
  "mesh.radar.no_bluetooth": "এই ডিভাইচত ব্লুটুথ নাই",
  "mesh.radar.bluetooth_off": "ব্লুটুথ অফ · স্কেন কৰা হোৱা নাই",
  "mesh.radar.permission_needed": "ব্লুটুথৰ অনুমতি লাগে",
  "mesh.radar.blocked": "ব্লুটুথ অৱৰোধ কৰা",
  "mesh.radar.hint_rings": "বৃত্তবোৰে BLE সংকেতৰ শক্তি দেখুৱায়, দূৰত্ব নহয়",
  "mesh.radar.hint_checking": "ব্লুটুথ আৰু অনুমতি পৰীক্ষা কৰা হৈছে",
  "mesh.radar.hint_internet": "বাৰ্তাবোৰ তথাপি ইণ্টাৰনেটেৰে যায়",
  "mesh.radar.hint_turn_on": "লোক বিচাৰি পাবলৈ ব্লুটুথ অন কৰক",
  "mesh.radar.hint_allow": "লোক বিচাৰি পাবলৈ ব্লুটুথৰ অনুমতি দিয়ক",
  "mesh.radar.hint_allow_settings": "লোক বিচাৰি পাবলৈ ছেটিঙত ব্লুটুথৰ অনুমতি দিয়ক",
  "mesh.radar.signal_strong": "শক্তিশালী",
  "mesh.radar.signal_medium": "মধ্যমীয়া",
  "mesh.radar.signal_weak": "দুৰ্বল",
  "mesh.radar.you_center": "আপুনি, মেশ্বৰ কেন্দ্ৰত",
  "mesh.radar.sonar_hint":
    "এটা ছ'নাৰ স্বীপ বজায়। স্কেনিং ইতিমধ্যে অবিৰতভাৱে চলি আছে।",
  "mesh.radar.paused": "মেশ্ব ৰখোৱা হৈছে · আপুনি অনুপস্থিত",
  "mesh.radar.ring_hint": "বৃত্তৰ অৱস্থানে সংকেতৰ শক্তি দেখুৱায়, দূৰত্ব নহয়",
  "mesh.radar.set_online":
    "লোক বিচাৰি পাবলৈ “আপুনি” টেবত আপোনাৰ স্থিতি অনলাইনলৈ ছেট কৰক",
  "mesh.radar.peer_in_range": "{name}, পৰিসৰৰ ভিতৰত",
  "mesh.radar.peer_recent": "{name}, শেহতীয়াকৈ দেখা গৈছিল",
  "mesh.radar.relay_in_range": "{name}, ৰেডিঅ' ন'ড, পৰিসৰৰ ভিতৰত",
  "mesh.radar.relay_recent": "{name}, ৰেডিঅ' ন'ড, শেহতীয়াকৈ দেখা গৈছিল",
  "mesh.radar.peer_hint": "এই লোকজনলৈ বাৰ্তা পঠিওৱা বা পৰিশোধ কৰাৰ বিকল্প খোলে",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "ওচৰত কোনো লোক নাই",
  "mesh.peer.none_desc":
    "ব্লুটুথৰ পৰিসৰৰ ভিতৰত থকা আন Airhop বা bitchat ডিভাইচ ইয়াত দেখা যায়।",
  "mesh.peer.id_copied": "পিয়েৰ ID কপি কৰা হ'ল",
  "mesh.peer.copy_id": "পিয়েৰ ID কপি কৰক",
  "mesh.peer.their_name": "নিজৰ নাম: {name}",
  "mesh.peer.in_range": "পৰিসৰৰ ভিতৰত",
  "mesh.peer.relay": "ৰেডিঅ' ন'ড",
  "mesh.peer.relay_body":
    "মেশ্ব বহল কৰিবলৈ কোনোবাই চলাই থৈ যোৱা এটা ৰেডিঅ'। ই পঢ়িব নোৱৰা বাৰ্তা কঢ়িয়াই নিয়ে। ইয়াত বাৰ্তা পঠিয়াবলৈ কোনো নাই।",
  "mesh.peer.relay_firmware": "ফাৰ্মৱেৰ {version}",
  "mesh.peer.relay_named": "{name}, ৰেডিঅ' ন'ড",
  "mesh.peer.send_dm": "সৰাসৰি বাৰ্তা পঠিয়াওক",
  "mesh.peer.message": "বাৰ্তা",
  "mesh.peer.send_sats": "ecash পঠিয়াওক",
  "mesh.peer.view_peer_online": "লোক {name} চাওক, অনলাইন",
  "mesh.peer.view_relay_online": "লোক {name} চাওক, অনলাইন, ৰেডিঅ' ন'ড",
  "mesh.peer.last_seen_at": "শেষ দেখা: {ago}",
  "mesh.peer.direct": "সৰাসৰি সংযোগ",
  "mesh.peer.check_distance": "দূৰত্ব পৰীক্ষা কৰক",
  "mesh.peer.checking": "পৰীক্ষা কৰা হৈছে",
  "mesh.peer.no_reply": "কোনো উত্তৰ নাই",
  "mesh.peer.no_reply_hint":
    "তেওঁ হয়তো অন্য ঠাইলৈ গৈছে, বা তেওঁৰ এপে হয়তো উত্তৰ নিদিয়ে",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "অঞ্চল",
  "mesh.level.province": "প্ৰদেশ",
  "mesh.level.city": "চহৰ",
  "mesh.level.neighborhood": "চুবুৰি",
  "mesh.level.block": "চহৰৰ ব্লক",
  "mesh.level.building": "অট্টালিকা",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "খৰচ কৰিব পৰা",
  "wallet.balance.unit_hint": "ছাট'শ্বি আৰু বিটকইনৰ মাজত সলনি কৰে",
  "wallet.balance.a11y": "বেলেঞ্চ {value} {unit}",
  "wallet.balance.locked":
    "ৱালেট ষ্ট'ৰেজ লক হৈ আছে। আপোনাৰ ecash এটা এনক্ৰিপ্ট কৰা ফাইলত ৰখা হয়, যাৰ কী ডিভাইচৰ কীচেইনত থাকে, আৰু সেই ফাইলটো খুলিব পৰা নগ'ল। আপোনাৰ ডিভাইচ আনলক কৰক আৰু Airhop এপটো পুনৰ খোলক।",
  "wallet.balance.tor_blocked":
    "Tor অন আছে, সেয়ে টাকশাললৈ যোৱা অনুৰোধ অৱৰোধ কৰা হৈছে: সেইবোৰ মুকলি ইণ্টাৰনেটেৰে যাব আৰু আপোনাৰ IP ঠিকনাটো আপোনাৰ ecash ধনৰ সৈতে জড়িত কৰিব। মেশ্বৰ জৰিয়তে পঠিওৱা আৰু লাভ কৰা এতিয়াও কাম কৰে। তথাপি টাকশাললৈ যাবলৈ ছেটিঙলৈ গৈ {setting} অন কৰক।",
  "wallet.balance.offline":
    "অফলাইন। আপুনি এতিয়াও ওচৰৰ লোকক পৰিশোধ কৰিব আৰু ট'কেন পঠিয়াব পাৰে।",
  "wallet.balance.internet_off":
    "ইণ্টাৰনেট অফ আছে, সেয়ে ৱালেটে কেৱল ওচৰতহে কাম কৰে। টাকশাললৈ যাবলৈ ছেটিঙলৈ গৈ {setting} অন কৰক।",
  "wallet.balance.unconfirmed_note":
    "{amount} এতিয়াও টাকশালৰ সৈতে নিশ্চিত কৰা হোৱা নাই",
  "wallet.balance.reserved_note": "{amount} চলি থকা এটা পঠিওৱাৰ বাবে সংৰক্ষিত",
  "wallet.balance.other_mint_note": "{amount} এটা পৃথক টাকশাল একাউণ্টত",
  "wallet.balance.test_mint_note":
    "পৰীক্ষামূলক টাকশালৰ খেলৰ ধনো অন্তৰ্ভুক্ত। এয়া বিটকইন নহয় আৰু নগদলৈ সলনি কৰিব নোৱাৰি।",
  "wallet.token": "ট'কেন",
  "wallet.action.send_disabled":
    "ecash ট'কেন পঠিয়াওক, বেলেঞ্চ শূন্য হোৱাৰ বাবে উপলব্ধ নহয়",
  "wallet.action.scan": "স্কেন কৰক",
  "wallet.action.scan_a11y": "ট'কেন, ইনভইচ বা npub স্কেন কৰক",
  "wallet.choose.paste": "ট'কেন পেষ্ট কৰক",
  "wallet.choose.paste_desc": "অফলাইনতো কাম কৰে",
  "wallet.choose.scan": "QR ক'ড স্কেন কৰক",
  "wallet.choose.scan_desc": "যিকোনো ৱালেটৰ পৰা এটা Cashu ট'কেন",
  "wallet.choose.topup": "Lightning নেটৱৰ্কেৰে টপ-আপ কৰক",
  "wallet.choose.topup_desc":
    "যিকোনো Lightning ৱালেটৰ পৰা এখন ইনভইচ পৰিশোধ কৰক",
  "wallet.choose.token": "ট'কেন তৈয়াৰ কৰক",
  "wallet.choose.token_desc": "শ্বেয়াৰ কৰক বা QR ক'ড দেখুৱাওক, অফলাইনতো",
  "wallet.choose.zap": "Nostr সম্পৰ্কলৈ zap পঠিয়াওক",
  "wallet.choose.zap_desc": "তেওঁৰ npub ঠিকনালৈ, ইণ্টাৰনেটেৰে",
  "wallet.choose.invoice": "Lightning ইনভইচ পৰিশোধ কৰক",
  "wallet.choose.invoice_desc": "যিকোনো Lightning ৱালেটলৈ নগদ উলিয়াওক",
  "wallet.choose.tor_paused": "Tor অন থকালৈকে স্থগিত",
  "wallet.choose.offline": "ইণ্টাৰনেট লাগে",
  "wallet.choose.internet_off": "ইণ্টাৰনেট অফ আছে",
  "wallet.choose.needs_mint": "প্ৰথমে এটা টাকশাল যোগ কৰক",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ট'কেন তৈয়াৰ কৰিব পৰা নগ'ল",
  "wallet.send.unverified_note":
    "এই পৰিশোধৰ এটা অংশ এনে ecash, যাক টাকশালে এতিয়াও নিশ্চিত কৰা নাই।",
  "wallet.send.title": "ecash পঠিয়াওক",
  "wallet.send.amount_in": "পৰিমাণ ({unit})",
  "wallet.send.body":
    "আপোনাৰ হাতত থকা ecash ধনৰ পৰা অফলাইনতে তৈয়াৰ কৰা হয়। ট'কেনটো প্ৰাপকে পালে বুলি আপুনি নিশ্চিত নকৰালৈকে আপোনাৰ বেলেঞ্চৰ পৰা একো স্থায়ীভাৱে নাযায়।",
  "wallet.send.fee_note":
    "{spend} {unit} আপোনাৰ বেলেঞ্চৰ পৰা যাব; অতিৰিক্ত {fee} টাকশালৰ মাচুলৰ বাবে, যিটো নহ'লে প্ৰাপকে দিব লাগিলহেঁতেন",
  "wallet.send.qr_too_big":
    "এই ট'কেনটো ইমান বেছি মুদ্ৰাত বিভক্ত যে QR ক'ডত নধৰে। ইয়াৰ সলনি শ্বেয়াৰ বা কপি কৰক, বা একত্ৰিত কৰিবলৈ টাকশালত ৰিফ্ৰেশ্ব কৰক।",
  "wallet.send.bearer_note":
    "এই লেখাটো যাৰ হাতত থাকে, ধন তেওঁৰেই। মুদ্ৰাবোৰ সংৰক্ষিত কৰা হৈছে, খৰচ কৰা হোৱা নাই: যদি ই কাৰো হাতত নপৰে, আপুনি কাৰ্যকলাপত সেইবোৰ ঘূৰাই ল'ব পাৰে।",
  "wallet.send.qr_too_big_short":
    "এই ট'কেনটো ইমান বেছি মুদ্ৰাত বিভক্ত যে QR ক'ডত নধৰে। ইয়াৰ সলনি শ্বেয়াৰ বা কপি কৰক।",
  "wallet.send.scan_note":
    "তেওঁক নিজৰ ৱালেটৰ পৰা এইটো স্কেন কৰিবলৈ কওক। আপুনি লাভ কৰা বুলি চিহ্নিত নকৰালৈকে ইয়াক এতিয়াও ঘূৰাই ল'ব পাৰি।",
  "wallet.send.mesh_note":
    "ট'কেনটো মেশ্বৰ জৰিয়তে এনক্ৰিপ্ট কৰা সৰাসৰি বাৰ্তা হিচাপে যায়। ইণ্টাৰনেট নালাগে।",
  "wallet.send.no_peers_note":
    "ওচৰৰ ডিভাইচ বিচাৰিবলৈ মেশ্ব টেবটো খোলক, বা আন উপায়েৰে ট'কেনটো শ্বেয়াৰ কৰক।",
  "wallet.send.send_to": "পঠিয়াওক: {name}",
  "wallet.send.memo": "টোকা (ঐচ্ছিক, ট'কেনৰ সৈতে যায়)",
  "wallet.send.building": "তৈয়াৰ কৰি আছে…",
  "wallet.send.build": "ট'কেন তৈয়াৰ কৰক",
  "wallet.send.inexact_body":
    "আপোনাৰ মুদ্ৰাৰে অফলাইনত ঠিক {amount} {unit} গঠন কৰিব নোৱাৰি। আপুনি তৈয়াৰ কৰিব পৰা আটাইতকৈ সৰু ট'কেনটো {spend} {unit}, আৰু অফলাইনত বাকী ধন ঘূৰাই পোৱা নাযায়: অতিৰিক্ত {extra} {unit} প্ৰাপকে পাব।",
  "wallet.send.send_amount": "{amount} পঠিয়াওক",
  "wallet.send.sent_to": "{amount} {unit} পঠিওৱা হ'ল · প্ৰাপক: {name}",
  "wallet.send.sent_to_body":
    "{route} তেওঁ পালে বুলি আপুনি নিশ্চিত নকৰালৈকে, বা ট'কেনটো ৰিডিম কৰা হ'ল বুলি টাকশালে নজনোৱালৈকে, ইয়াক কাৰ্যকলাপত ঘূৰাই ল'ব পাৰি।",
  "wallet.send.copy_token": "ট'কেন কপি কৰক",
  "wallet.send.share_token": "ট'কেন শ্বেয়াৰ কৰক",
  "wallet.send.open_in_wallet": "এই ট'কেনটো আন এটা ৱালেটত খোলক",
  "wallet.send.open_in_wallet_short": "ৱালেটত খোলক",
  "wallet.send.to_peer": "ওচৰৰ এজন লোকলৈ ট'কেন পঠিয়াওক",
  "wallet.send.to_peer_short": "লোকলৈ পঠিয়াওক",
  "wallet.send.mark_delivered": "লাভ কৰা বুলি চিহ্নিত কৰক",
  "wallet.send.they_got_it": "তেওঁ পালে",
  "wallet.send.keep_pending": "এই পঠিওৱাটো অপেক্ষাৰত ৰাখক",
  "wallet.send.decide_later": "পিছত সিদ্ধান্ত লওক",
  "wallet.send.no_peers": "পৰিসৰৰ ভিতৰত কোনো লোক নাই",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "এইটো আপোনাৰ নিজৰ পৰিশোধ",
  "wallet.receive.own_payment_body":
    "এই মুদ্ৰাবোৰ এতিয়াও আপুনি নিষ্পত্তি নকৰা এটা পঠিওৱাৰ বাবে সংৰক্ষিত, সেয়ে সংগ্ৰহ কৰিবলৈ একো নাই। সেইবোৰ পোনপটীয়াকৈ আপোনাৰ বেলেঞ্চলৈ ঘূৰাই আনিবলৈ সেই পৰিশোধত “ঘূৰাই লওক” ব্যৱহাৰ কৰক।",
  "wallet.receive.already_have": "ইতিমধ্যে আপোনাৰ ৱালেটত আছে",
  "wallet.receive.already_have_body":
    "এই ট'কেনৰ সকলোখিনি ইতিমধ্যে ইয়াত সংৰক্ষিত, সেয়ে একো যোগ কৰা নহ'ল। বেলেঞ্চ সলনি হোৱা নাই।",
  "wallet.receive.claiming": "এতিয়াও টাকশালৰ বাবে অপেক্ষা কৰি আছে",
  "wallet.receive.claiming_body":
    "এই ট'কেনটোৰ আগৰ এটা সংগ্ৰহ টাকশালে এতিয়াও নিশ্চিত কৰা নাই, সেয়ে নতুনকৈ একো পঠিওৱা নহ'ল। ৱালেটে ইয়াক স্বয়ংক্ৰিয়ভাৱে নিষ্পত্তি কৰে। যদি টাকশালে ইয়াক কেতিয়াও গ্ৰহণ কৰা নাছিল, আপুনি পুনৰ সংগ্ৰহ কৰিব পাৰে।",
  "wallet.receive.stored_unconfirmed":
    "{mint} টাকশালৰ পৰা সংৰক্ষণ কৰা হ'ল, কিন্তু এতিয়াও টাকশালৰ সৈতে নিশ্চিত কৰা হোৱা নাই ({reason})।",
  "wallet.receive.offline": "অফলাইন",
  "wallet.receive.redeemed_here":
    "{mint} টাকশালত ৰিডিম কৰা হ'ল। এই ecash এতিয়া কেৱল আপোনাৰ: প্ৰেৰকৰ কপিটোৱে আৰু কাম নকৰে।",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} টাকশালত ৰিডিম কৰা হ'ল। এতিয়া ই প্ৰমাণিতভাৱে আপোনাৰ: এই ট'কেনৰ প্ৰেৰকৰ কপিটোৱে আৰু কাম নকৰে।",
  "wallet.receive.pending_unconfirmed":
    "{mint} টাকশালৰ পৰা সংৰক্ষণ কৰা হ'ল, কিন্তু ই এতিয়াও খৰচ হোৱা নাই বুলি টাকশালে নিশ্চিত কৰা নাই। ইয়াৰ স্বাক্ষৰ শুদ্ধ, সেয়ে ট'কেনটো প্ৰকৃত। আপুনি অনলাইন হোৱাৰ লগে লগে ইয়াক টাকশালৰ সৈতে স্বয়ংক্ৰিয়ভাৱে নিশ্চিত কৰা হয়।",
  "wallet.receive.dleq_ok": "টাকশালৰ স্বাক্ষৰ শুদ্ধ, সেয়ে ট'কেনটো প্ৰকৃত।",
  "wallet.receive.dleq_warning":
    "অনলাইনত নিশ্চিত নোহোৱালৈকে, তত্ত্বগতভাৱে প্ৰেৰকে ইয়াক আন ঠাইত খৰচ কৰিব পাৰিলেহেঁতেন।",
  "wallet.receive.failed": "লাভ কৰিব পৰা নগ'ল",
  "wallet.receive.title": "ecash লাভ কৰক",
  "wallet.receive.body":
    "এটা Cashu ট'কেন পেষ্ট কৰক। অনলাইনত ইয়াক তৎক্ষণাৎ টাকশালত ৰিডিম কৰা হয়; অফলাইনত ইয়াক সংৰক্ষণ কৰা হয় আৰু আপুনি পুনৰ অনলাইন হোৱাৰ লগে লগে টাকশালৰ সৈতে স্বয়ংক্ৰিয়ভাৱে নিশ্চিত কৰা হয়।",
  "wallet.receive.scan": "ecash QR ক'ড স্কেন কৰক",
  "wallet.receive.receiving": "লাভ কৰি আছে…",
  "wallet.receive.paste": "ক্লিপবৰ্ডৰ পৰা পেষ্ট কৰক",
  "wallet.receive.trust_mint_body":
    "{mint} টাকশালটো কেৱল তেতিয়াহে যোগ কৰক, যদি ইয়াক চলোৱা জনক আপুনি বিশ্বাস কৰে: টাকশালে আপোনাৰ ecash ধনৰ আঁৰৰ বিটকইন ৰাখে। ইয়াক যোগ কৰিবলৈ এবাৰ ইণ্টাৰনেট লাগে; তাৰ পিছত ইয়াৰ ট'কেন অফলাইনতো লাভ কৰিব পাৰি।",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap লাভ কৰা হ'ল (প্ৰেৰক: {from}…) আৰু আপোনাৰ ৱালেটত ৰিডিম কৰা হ'ল।",
  "wallet.zap.title": "Nostr পৰিচয়লৈ zap পঠিয়াওক",
  "wallet.zap.not_npub": "npub নহয়",
  "wallet.zap.bad_key": "ভুল কী",
  "wallet.zap.invalid_pubkey": "অবৈধ ৰাজহুৱা কী",
  "wallet.zap.invalid_pubkey_body":
    "এটা npub1… বা 64-আখৰৰ hex Nostr ৰাজহুৱা কী দিয়ক।",
  "wallet.zap.sent": "Nutzap পঠিওৱা হ'ল",
  "wallet.zap.body":
    "যদি তেওঁ NIP-61 nutzap তথ্য প্ৰকাশ কৰে, ecash তেওঁৰ কীৰ সৈতে লক কৰা হয় যাতে আন কোনেও খৰচ কৰিব নোৱাৰে, আৰু ইয়াক ঘূৰাই ল'ব নোৱাৰি। যদি নকৰে, ই ঘূৰাই ল'ব পৰা ট'কেন হিচাপে যায়। কি হ'ল আপোনাক জনোৱা হ'ব।",
  "wallet.zap.contact": "zap পঠিয়াওক: {name}",
  "wallet.zap.pubkey_placeholder": "npub1… বা 64-আখৰৰ hex",
  "wallet.zap.sending": "পঠিয়াই আছে…",
  "wallet.nostr.copied_body":
    "এইটো কাৰোবাক দিয়ক, তেওঁ Airhop বা আন যিকোনো Nostr ৱালেটৰ পৰা আপোনালৈ zap পঠিয়াব পাৰিব, ব্লুটুথৰ প্ৰয়োজন নোহোৱাকৈ।",
  "wallet.nostr.copy_key":
    "আপোনাৰ Nostr কী কপি কৰক যাতে লোকে আপোনালৈ zap পঠিয়াব পাৰে",
  "wallet.nostr.your_key": "আপোনাৰ Nostr কী",

  // ---- Wallet: mints ----
  "wallet.mint.added": "টাকশাল যোগ কৰা হ'ল",
  "wallet.mint.add_failed": "টাকশাল যোগ কৰিব পৰা নগ'ল",
  "wallet.mint.added_named": "যোগ কৰা হ'ল: {name}",
  "wallet.mint.added_body":
    "{mint} টাকশালে {units} জাৰি কৰে। ইয়াৰ কী এই ডিভাইচত কেশ্ব কৰা হৈছে, সেয়ে ইয়াৰ ট'কেন এতিয়া ইণ্টাৰনেট নোহোৱাকৈও সত্যাপন কৰিব পাৰি।",
  "wallet.mint.remove_plain":
    "আপোনাৰ ৱালেটৰ পৰা {mint} টাকশালটো আঁতৰাবনে? ইয়াৰ কেশ্ব কৰা কীও আঁতৰ হ'ব, সেয়ে ইয়াৰ ট'কেন আৰু অফলাইনত সত্যাপন কৰিব নোৱাৰি।",
  "wallet.mint.remove_holdings":
    "{mint} টাকশালত আছে:\n{holdings}\nইয়াক আঁতৰালে এই সকলোখিনি এই ডিভাইচৰ পৰা মচি পেলোৱা হ'ব। প্ৰথমে উলিয়াই লওক বা পঠিয়াই দিয়ক।",
  "wallet.mint.title": "টাকশালসমূহ",
  "wallet.mint.none_desc":
    "টাকশালে আপোনাৰ ecash জাৰি আৰু ৰিডিম কৰে। Lightning নেটৱৰ্কেৰে টপ-আপ কৰিবলৈ বা তাৰ ট'কেন গ্ৰহণ কৰিবলৈ এটা যোগ কৰক।",
  "wallet.mint.add": "টাকশাল যোগ কৰক",
  "wallet.mint.add_body":
    "টাকশালে আপোনাৰ ecash ধনৰ আঁৰৰ বিটকইন ৰাখে, সেয়ে তাত ৰখা বেলেঞ্চৰ বাবে আপুনি বিশ্বাস কৰিব পৰা এটা বাছি লওক। ছেভ কৰাৰ আগতে URL পৰীক্ষা কৰা হয়। কাকো বিশ্বাস কৰিব নিবিচাৰিলে Nutshell ব্যৱহাৰ কৰি নিজৰ টাকশাল চলাওক।",
  "wallet.mint.consolidate_body":
    "এটা ট'কেনে কেৱল এটা টাকশালৰহে নাম ল'ব পাৰে, সেয়ে কেইবাটাও টাকশালত সিঁচৰতি হৈ থকা বেলেঞ্চে আটাইতকৈ ডাঙৰটোত থকাতকৈ বেছি পৰিমাণ পৰিশোধ কৰিব নোৱাৰে। Airhop এপে ইয়াক স্থানান্তৰ কৰিব পাৰে: আন প্ৰতিটো টাকশালে আপুনি বাছি লোৱা টাকশালটোৱে জাৰি কৰা এখন Lightning ইনভইচ পৰিশোধ কৰে। ইয়াৰ বাবে সামান্য ৰাউটিং মাচুল আৰু ইণ্টাৰনেট লাগে।",
  "wallet.mint.add_short": "টাকশাল যোগ কৰক",
  "wallet.mint.checking": "পৰীক্ষা কৰি আছে…",
  "wallet.mint.remove_with_balance": "বেলেঞ্চ থকা টাকশাল আঁতৰাবনে?",
  "wallet.mint.remove": "টাকশাল আঁতৰাওক",
  "wallet.mint.delete_anyway": "তথাপি মচক",
  "wallet.mint.consolidate": "সকলো বেলেঞ্চ এটা টাকশাললৈ স্থানান্তৰ কৰক",
  "wallet.mint.confirm_with": "{mint} টাকশালৰ সৈতে বেলেঞ্চ পৰীক্ষা কৰক",
  "wallet.mint.available_amount": "{amount} {unit} উপলব্ধ",
  "wallet.mint.move_everything_to": "সকলোখিনি {mint} টাকশাললৈ স্থানান্তৰ কৰক",
  "wallet.mint.consolidate_title": "এটা টাকশাললৈ স্থানান্তৰ",
  "wallet.mint.moving": "স্থানান্তৰ হৈছে…",
  "wallet.mint.move": "স্থানান্তৰ কৰক",
  "wallet.mint.moved": "স্থানান্তৰ হ'ল",
  "wallet.mint.moved_body":
    "Lightning ৰাউটিং মাচুল হিচাপে {fees} {unit} কটাৰ পিছত {amount} {unit} এতিয়া {mint} টাকশালত আছে।",
  "wallet.mint.nothing_moved": "একো স্থানান্তৰ কৰা নহ'ল",
  "wallet.mint.move_pending": "বাটত আছে",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} টাকশালৰ পৰা ওলাই গৈছে আৰু {target} টাকশাললৈ বাটত আছে। স্থানান্তৰটো সংগ্ৰহ কৰাৰ পিছত ই আহি পাব, যাৰ বাবে ৱালেটে বাৰে বাৰে চেষ্টা কৰি থাকে।",
  "wallet.mint.destination": "· গন্তব্য",
  "wallet.mint.will_move": "· স্থানান্তৰ কৰা হ'ব",
  "wallet.mint.issued_by": "জাৰিকৰ্তা",
  "wallet.mint.test_badge": "পৰীক্ষা",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop ৱালেট টপ-আপ",
  "wallet.ln.invoice_failed": "ইনভইচ তৈয়াৰ কৰিব পৰা নগ'ল",
  "wallet.ln.price_failed": "এই ইনভইচৰ দৰ নিৰ্ণয় কৰিব পৰা নগ'ল",
  "wallet.ln.paid": "পৰিশোধ হ'ল",
  "wallet.ln.deposit_credited":
    "ইনভইচ পৰিশোধ হ'ল আৰু {mint} টাকশালে {amount} {unit} জাৰি কৰিলে। এই বেলেঞ্চ নিশ্চিত: আপুনি ইয়াক তৎক্ষণাৎ অফলাইনত খৰচ কৰিব পাৰে।",
  "wallet.ln.withdrawn":
    "Lightning নেটৱৰ্কেৰে {amount} {unit} পৰিশোধ কৰা হ'ল। টাকশালে ৰাউটিং মাচুল হিচাপে {fee} {unit} ল'লে।",
  "wallet.ln.withdrawn_with_change":
    "Lightning নেটৱৰ্কেৰে {amount} {unit} পৰিশোধ কৰা হ'ল। টাকশালে ৰাউটিং মাচুল হিচাপে {fee} {unit} ল'লে, আৰু সংৰক্ষিত ধনৰ {change} {unit} আপোনাৰ বেলেঞ্চলৈ ঘূৰাই দিলে।",
  "wallet.ln.payment_failed": "পৰিশোধ বিফল হ'ল",
  "wallet.ln.deposit_body":
    "টাকশালে আপোনাক এখন ইনভইচ দিয়ে। যিকোনো Lightning ৱালেটৰ পৰা ইয়াক পৰিশোধ কৰক, আৰু sats অফলাইনত খৰচ কৰিব পৰা ecash হৈ ঘূৰি আহিব।",
  "wallet.ln.pay_invoice_for":
    "এই ইনভইচখন পৰিশোধ কৰক: {amount} {unit}। ৱালেটে পৰিশোধলৈ লক্ষ্য ৰাখিছে আৰু আপোনাৰ ecash স্বয়ংক্ৰিয়ভাৱে জাৰি কৰিব।",
  "wallet.ln.expired_body":
    "এই ইনভইচৰ ম্যাদ উকলিছে। যদি আপুনি ইতিমধ্যে পৰিশোধ কৰিছে, বেলেঞ্চ স্বয়ংক্ৰিয়ভাৱে জমা হ'ব।",
  "wallet.ln.waiting_expires": "পৰিশোধৰ অপেক্ষাত · {countdown} পিছত ম্যাদ উকলিব",
  "wallet.ln.withdraw_body":
    "এখন bolt11 ইনভইচ পেষ্ট কৰক আৰু টাকশালে আপোনাৰ ecash ধনৰ পৰা ইয়াক পৰিশোধ কৰিব। প্ৰথমে আপোনাক ৰাউটিং সংৰক্ষণৰ দৰ জনোৱা হয়; ৰাউটিঙত যিমান খৰচ নহয়, সেয়া আপোনাৰ বেলেঞ্চলৈ ঘূৰি আহে।",
  "wallet.ln.up_to": "সৰ্বাধিক {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} পৰিশোধ কৰক",
  "wallet.ln.deposit_title": "Lightning নেটৱৰ্কেৰে টপ-আপ কৰক",
  "wallet.ln.amount_placeholder": "পৰিমাণ (sats)",
  "wallet.ln.requesting": "অনুৰোধ কৰি আছে…",
  "wallet.ln.get_invoice": "ইনভইচ লওক",
  "wallet.ln.copy_invoice": "ইনভইচ কপি কৰক",
  "wallet.ln.open_wallet": "Lightning ৱালেটত খোলক",
  "wallet.ln.open_wallet_short": "ৱালেটত খোলক",
  "wallet.ln.waiting": "পৰিশোধৰ অপেক্ষাত…",
  "wallet.ln.new_invoice": "নতুন ইনভইচ তৈয়াৰ কৰক",
  "wallet.ln.new_invoice_short": "নতুন ইনভইচ",
  "wallet.ln.withdraw_title": "Lightning নেটৱৰ্কলৈ উলিয়াওক",
  "wallet.ln.scan_invoice": "Lightning ইনভইচৰ QR ক'ড স্কেন কৰক",
  "wallet.ln.paid_from": "পৰিশোধৰ উৎস",
  "wallet.ln.invoice": "ইনভইচ",
  "wallet.ln.routing_reserve": "ৰাউটিং সংৰক্ষণ",
  "wallet.ln.reserved": "বেলেঞ্চৰ পৰা সংৰক্ষিত",
  "wallet.ln.paying": "পৰিশোধ কৰি আছে…",
  "wallet.ln.get_quote": "দৰ জানক",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "বেকআপ ছেট আপ কৰিব পৰা নগ'ল",
  "wallet.backup.on": "বেকআপ অন",
  "wallet.backup.on_body":
    "আপোনাৰ বেলেঞ্চ এতিয়া সেই বাৰটা শব্দৰ পৰা পুনৰ গঢ়িব পাৰি।\n\nআনে আপোনাক দিয়া যিকোনো ধন টাকশালত ৰিফ্ৰেশ্ব নকৰালৈকে বাক্যাংশৰ বাহিৰত থাকে, আৰু পুনৰুদ্ধাৰৰ বাবে আপোনাৰ টাকশালৰ তালিকা লাগে, সেয়ে ইয়াক শব্দবোৰৰ কাষতে লিখি ৰাখক।",
  "wallet.backup.no_phrase": "কোনো বাক্যাংশ সংৰক্ষিত নাই",
  "wallet.backup.no_phrase_body":
    "ডিভাইচৰ কীচেইনৰ পৰা পুনৰুদ্ধাৰ বাক্যাংশ পঢ়িব পৰা নগ'ল। ডিভাইচ আনলক কৰক আৰু পুনৰ চেষ্টা কৰক।",
  "wallet.backup.replace_title": "আপোনাৰ বৰ্তমানৰ বাক্যাংশ সলনি কৰিবনে?",
  "wallet.backup.replace_body":
    "আপোনাৰ ইতিমধ্যে এটা পুনৰুদ্ধাৰ বাক্যাংশ আছে। বেলেগ এটা পুনঃস্থাপন কৰিলে ই সলনি হ'ব। পুৰণি বাক্যাংশৰ অধীনত থকা মুদ্ৰা এই ডিভাইচত খৰচ কৰিব পৰা হৈ থাকে, কিন্তু সেইবোৰ আৰু পুনঃস্থাপন কৰিব নোৱাৰি, সেয়ে অব্যাহত ৰখাৰ আগতে পুৰণি শব্দবোৰ লিখি ৰখাটো নিশ্চিত কৰক।",
  "wallet.backup.replace": "সলনি কৰক",
  "wallet.backup.replace_unseen_body":
    "এই ৱালেটত ইতিমধ্যে এটা পুনৰুদ্ধাৰ বাক্যাংশ আছে, যিটো ছেট আপ কৰাৰ সময়ত আপোনাৰ বাবে তৈয়াৰ কৰা হৈছিল, আৰু আপোনাৰ মুদ্ৰাবোৰ তাৰ অধীনতে সৃষ্টি কৰা হৈছিল। বেলেগ বাক্যাংশ পুনঃস্থাপন কৰিলে ই চিৰদিনৰ বাবে সলনি হ'ব। মুদ্ৰাবোৰ এই ডিভাইচত খৰচ কৰিব পৰা হৈ থাকে আৰু পৰৱৰ্তী বাৰ প্ৰতিটো টাকশাল ৰিফ্ৰেশ্ব কৰোঁতে নতুন বাক্যাংশৰ অধীনলৈ যায়।",
  "wallet.backup.invalid_phrase": "সেই বাক্যাংশটো বৈধ নহয়",
  "wallet.backup.invalid_phrase_body":
    "বাক্যাংশটোত এটা নিজস্ব চেকছাম থাকে আৰু এইটো তাত উত্তীৰ্ণ নহয়। ভুলকৈ টাইপ কৰা, বাদ পৰা বা আগপিছ হোৱা শব্দ আছে নেকি চাওক।",
  "wallet.backup.not_bip39": "এইবোৰ BIP-39 শব্দ নহয়: {words}। বানান পৰীক্ষা কৰক।",
  "wallet.backup.add_mint_first": "প্ৰথমে এটা টাকশাল যোগ কৰক",
  "wallet.backup.add_mint_first_body":
    "পুনৰুদ্ধাৰ প্ৰক্ৰিয়াই টাকশালক সুধি জানে যে টাকশালটোৱে আপোনাৰ বাবে কোনবোৰ মুদ্ৰা স্বাক্ষৰ কৰিছিল, সেয়ে কোন টাকশালক সুধিব লাগে সেয়া ইয়াক জানিব লাগে। আপুনি ব্যৱহাৰ কৰা টাকশালবোৰ যোগ কৰক, তাৰ পিছত পুনঃস্থাপন কৰক।",
  "wallet.backup.restore_failed": "পুনঃস্থাপন বিফল হ'ল",
  "wallet.backup.phrase": "পুনৰুদ্ধাৰ বাক্যাংশ",
  "wallet.backup.auth_prompt":
    "আপোনাৰ পুনৰুদ্ধাৰ বাক্যাংশ দেখুৱাবলৈ এয়া আপুনিয়েই বুলি নিশ্চিত কৰক",
  "wallet.backup.state_unconfirmed": "বেকআপ অন, কিন্তু নিশ্চিত কৰা হোৱা নাই",
  "wallet.backup.state_off": "বেকআপ অফ",
  "wallet.backup.badge_on": "অন",
  "wallet.backup.badge_unconfirmed": "নিশ্চিত নোহোৱা",
  "wallet.backup.badge_off": "অফ",
  "wallet.backup.view": "পুনৰুদ্ধাৰ বাক্যাংশ চাওক",
  "wallet.backup.setup": "পুনৰুদ্ধাৰ বাক্যাংশ ছেট আপ কৰক",
  "wallet.backup.view_short": "বাক্যাংশ চাওক",
  "wallet.backup.setup_short": "ছেট আপ কৰক",
  "wallet.backup.restore": "পুনৰুদ্ধাৰ বাক্যাংশৰ পৰা ৱালেট পুনঃস্থাপন কৰক",
  "wallet.backup.restore_short": "পুনঃস্থাপন কৰক",
  "wallet.backup.setup_title": "পুনৰুদ্ধাৰ বাক্যাংশ ছেট আপ কৰক",
  "wallet.backup.on_body_short":
    "আপোনাৰ বাৰটা শব্দৰ পৰা নতুন ডিভাইচত আপোনাৰ বেলেঞ্চ পুনৰ গঢ়িব পাৰি।",
  "wallet.backup.unconfirmed_body":
    "আপুনি কেতিয়াও লিখি ৰখা কপি নিশ্চিত কৰা নাই। এই মুহূৰ্তত শব্দবোৰ কেৱল এই ফ'নতহে আছে, অথচ বেকআপ ঠিক এই ফ'নটো হেৰুৱালেও টিকি থাকিব লাগে। বাক্যাংশটো চাওক আৰু লিখি লওক।",
  "wallet.backup.not_covered":
    "{amount} এতিয়াও বাক্যাংশৰ অধীনত নাই। আপোনাক দিয়া মুদ্ৰাবোৰত প্ৰেৰকৰ গোপন তথ্য থাকে, সেয়ে সেইবোৰ সলনি কৰাৰ পিছতহে আপোনাৰ বাক্যাংশৰ অধীনলৈ আহে। সেইবোৰ সুৰক্ষিত কৰিবলৈ এটা টাকশাল ৰিফ্ৰেশ্ব কৰক।",
  "wallet.backup.off_body":
    "আপোনাৰ ecash কেৱল এই ফ'নতহে আছে। যদি আপুনি ফ'নটো হেৰুৱায়, আপোনাকে ধৰি কোনেও ধন পুনৰুদ্ধাৰ কৰিব নোৱাৰে। পুনৰুদ্ধাৰ বাক্যাংশ হৈছে বাৰটা শব্দ, যিয়ে যিকোনো ঠাইত আপোনাৰ বেলেঞ্চ পুনৰ গঢ়িব পাৰে।",
  "wallet.backup.about_to_see": "আপুনি বাৰটা শব্দ চাবলৈ ওলাইছে। এই শব্দবোৰেই ধন।",
  "wallet.backup.exact_order":
    "বাৰটা শব্দ, ঠিক এই ক্ৰমত। যাৰ হাতত এইবোৰ থাকে, আপোনাৰ বেলেঞ্চ তেওঁৰ হাতত।",
  "wallet.backup.verify_body":
    "কোনেও লিখি নোলোৱা বাক্যাংশ কোনো বাক্যাংশ নথকাতকৈও বেয়া, কাৰণ ই এনে এক সুৰক্ষাৰ ব্যৱস্থাৰ দৰে দেখা যায় যিটো আচলতে নাই। নিশ্চিত কৰিবলৈ দুটা শব্দ।",
  "wallet.backup.verify_mismatch":
    "সেয়া মিলা নাই। আপোনাৰ লিখি ৰখা কপিটো পৰীক্ষা কৰক।",
  "wallet.backup.restore_body":
    "বাৰটা শব্দ দিয়ক। Airhop এপে আপোনাৰ মুদ্ৰাবোৰ পুনৰ গণনা কৰি উলিয়ায় আৰু প্ৰতিটো টাকশালক সোধে যে সেইবোৰৰ কোনবোৰ টাকশালটোৱে স্বাক্ষৰ কৰিছিল, সেয়ে টাকশালে ৰখা তথ্যৰ পৰা বেলেঞ্চ ঘূৰি আহে।",
  "wallet.backup.warn_secret":
    "যিয়ে এইবোৰ পঢ়িব, তেওঁ আপোনাৰ বেলেঞ্চ ল'ব পাৰিব। এইবোৰৰ স্ক্ৰীণশ্বট নল'ব আৰু এই ফ'নত সংৰক্ষণ নকৰিব।",
  "wallet.backup.warn_paper":
    "এইবোৰ কাগজত লিখক আৰু কোনো সুৰক্ষিত ঠাইত ৰাখক। ফ'নটো নাথাকিলে Airhop এপে আপোনাক এইবোৰ পুনৰ দেখুৱাব নোৱাৰে।",
  "wallet.backup.warn_scope":
    "এইবোৰে কেৱল আপোনাৰ ecash পুনৰ গঢ়ে। আপোনাৰ পৰিচয়, চেট আৰু সম্পৰ্কসমূহ ইয়াৰ অন্তৰ্ভুক্ত নহয়।",
  "wallet.backup.warn_mints":
    "পুনৰুদ্ধাৰৰ সময়ত টাকশালক সুধিব লাগে যে টাকশালটোৱে কোনবোৰ মুদ্ৰা স্বাক্ষৰ কৰিছিল, সেয়ে আপোনাৰ টাকশালৰ তালিকা শব্দবোৰৰ কাষতে লিখি ৰাখক।",
  "wallet.backup.preparing": "সাজু কৰি আছে…",
  "wallet.backup.show_phrase": "মোৰ বাক্যাংশ দেখুৱাওক",
  "wallet.backup.your_phrase": "আপোনাৰ পুনৰুদ্ধাৰ বাক্যাংশ",
  "wallet.backup.write_down": "এইবোৰ লিখি লওক",
  "wallet.backup.copy_phrase": "পুনৰুদ্ধাৰ বাক্যাংশ ক্লিপবৰ্ডলৈ কপি কৰক",
  "wallet.backup.copy_clipboard": "ক্লিপবৰ্ডলৈ কপি কৰক",
  "wallet.backup.written_down": "মই এইবোৰ লিখি লৈছোঁ",
  "wallet.backup.check_copy": "আপোনাৰ কপিটো পৰীক্ষা কৰক",
  "wallet.backup.confirm": "নিশ্চিত কৰক",
  "wallet.backup.restore_title": "বাক্যাংশৰ পৰা পুনঃস্থাপন কৰক",
  "wallet.backup.phrase_placeholder": "বাৰটা শব্দ, খালী ঠাইৰে পৃথক কৰা",
  "wallet.backup.no_mints_yet":
    "এতিয়ালৈকে কোনো টাকশাল যোগ কৰা হোৱা নাই। পুনৰুদ্ধাৰৰ সময়ত এটা নিৰ্দিষ্ট টাকশালক সুধিব লাগে, সেয়ে প্ৰথমে আপুনি ব্যৱহাৰ কৰা টাকশালবোৰ যোগ কৰক।",
  "wallet.backup.scanning": "স্কেন কৰি আছে…",
  "wallet.backup.restore_progress": "{mint} · কীছেট {step}/{total}",
  "wallet.backup.will_scan":
    "স্কেন কৰা হ'ব: {mints}। আপুনি যোগ নকৰা টাকশালক কেতিয়াও সোধা নহয়, সেয়ে তাৰ বেলেঞ্চ অদৃশ্য হৈ থাকে।",
  "wallet.backup.word_n": "শব্দ {position}",
  "wallet.backup.unreachable_mints":
    "সংযোগ কৰিব পৰা নগ'ল: {mints}। তাত থকা যিকোনো বেলেঞ্চ এতিয়াও আছে। ভাল সংযোগ পালে পুনৰ চেষ্টা কৰক।",
  "wallet.backup.nothing_recovered":
    "স্কেন কৰা টাকশালবোৰৰ পৰা একো পুনৰুদ্ধাৰ নহ'ল।",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "লাভ কৰা বুলি চিহ্নিত কৰিবনে?",
  "wallet.delivered.body":
    "ইয়াৰ ফলত {amount} {unit} চিৰদিনৰ বাবে মুকলি হৈ যাব। যদি ই আচলতে কেতিয়াও গৈ পোৱা নাছিল, আপুনি ইয়াক ঘূৰাই ল'ব নোৱাৰিব।",
  "wallet.delivered.body_generic":
    "ইয়াৰ ফলত সংৰক্ষিত পৰিমাণ চিৰদিনৰ বাবে মুকলি হৈ যাব। যদি ই আচলতে কেতিয়াও গৈ পোৱা নাছিল, আপুনি ইয়াক ঘূৰাই ল'ব নোৱাৰিব।",
  "wallet.delivered.cancel": "এতিয়াও নহয়",
  "wallet.delivered.confirm": "তেওঁ পালে",
  "wallet.reclaim.title": "এই ট'কেনটো ঘূৰাই ল'বনে?",
  "wallet.reclaim.body":
    "{amount} {unit} আপোনাৰ বেলেঞ্চলৈ ঘূৰি আহিব, আৰু টাকশালৰ সৈতে সংযোগ হোৱাৰ লগে লগে আপুনি দিয়া ট'কেনটোৱে কাম কৰা বন্ধ কৰিব। যদি তেওঁ তাৰ আগতে ইয়াক ৰিডিম কৰে, ই তেওঁৰেই হৈ থাকিব।",
  "wallet.reclaim.keep": "অপেক্ষাৰত ৰাখক",
  "wallet.reclaim.confirm": "ঘূৰাই লওক",
  "wallet.reclaim.claimed_title": "তেওঁ ইতিমধ্যে সংগ্ৰহ কৰিছে",
  "wallet.reclaim.claimed_body":
    "টাকশালৰ মতে এই ট'কেনটো ইতিমধ্যে ৰিডিম কৰা হৈছে, সেয়ে {amount} {unit} তেওঁৰ হাতত পৰিছে আৰু আপোনাৰ বেলেঞ্চলৈ একো ঘূৰি অহা নাই।",
  "wallet.copied.token_body":
    "ট'কেনটো আপোনাৰ ক্লিপবৰ্ডত আছে। আপুনি লাভ কৰা বুলি চিহ্নিত নকৰালৈকে ই ইয়াত সংৰক্ষিত হৈ থাকে, সেয়ে প্ৰথম চেষ্টা বিফল হ'লে আপুনি ইয়াক পুনৰ পেষ্ট কৰিব পাৰে।",
  "wallet.copied.refused_token_body":
    "ট'কেনটো আপোনাৰ ক্লিপবৰ্ডত আছে। এই ৱালেটে ইয়াক আৰু গণনা নকৰে, সেয়ে আপুনি ইয়াক প্ৰেৰকজনক ঘূৰাই দিব পাৰে।",
  "wallet.copied.phrase_body":
    "ইয়াক এটা পাছৱৰ্ড মেনেজাৰত পেষ্ট কৰক, তাৰ পিছত আপোনাৰ ক্লিপবৰ্ড খালী কৰক। আন এপে ক্লিপবৰ্ড পঢ়িব পাৰে, আৰু কিছুমান ছেটআপত ই আপোনাৰ আন ডিভাইচলৈও ছিংক হয়।",
  "wallet.refresh.failed": "ৰিফ্ৰেশ্ব বিফল হ'ল",
  "wallet.refresh.partly": "আংশিকভাৱে ৰিফ্ৰেশ্ব কৰা হ'ল",
  "wallet.refresh.done": "ৰিফ্ৰেশ্ব কৰা হ'ল",
  "wallet.refresh.unreachable":
    "সংযোগ কৰিব পৰা নগ'ল: {mints}। বাকী সকলো শেহতীয়া অৱস্থাত আছে।",
  "wallet.refresh.swapped":
    "{amount} {unit} নিশ্চিত কৰা হ'ল আৰু নতুন ecash ধনৰে সলনি কৰা হ'ল।",
  "wallet.refresh.secured":
    "{amount} {unit} এতিয়া আপোনাৰ পুনৰুদ্ধাৰ বাক্যাংশৰ অধীনত।",
  "wallet.refresh.refused":
    "টাকশালে {amount} {unit} অগ্ৰাহ্য কৰিলে আৰু ইয়াক আপোনাৰ বেলেঞ্চৰ পৰা আঁতৰোৱা হ'ল। কাৰ্যকলাপত ট'কেনটো ৰখা আছে।",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} এতিয়াও টাকশালৰ বাবে অপেক্ষাৰত আৰু পিছত নিশ্চিত কৰা হ'ব।",
  "wallet.refresh.all_confirmed":
    "ইয়াৰ সকলোখিনি ইতিমধ্যে টাকশালৰ সৈতে নিশ্চিত কৰা হৈছিল।",
  "wallet.pending.reserved_desc":
    "তৈয়াৰ আৰু সংৰক্ষিত, পোৱাটো নিশ্চিত নহয়। মুদ্ৰাবোৰ আপোনাৰ বেলেঞ্চৰ পৰা আঁতৰাই ৰখা হৈছে যাতে দুবাৰ খৰচ কৰিব নোৱাৰি।",
  "wallet.pending.locked_desc":
    "ইতিমধ্যে প্ৰাপকৰ কীৰ সৈতে লক কৰা হৈছে, সেয়ে কেৱল তেওঁহে খৰচ কৰিব পাৰে। ই মাত্ৰ এতিয়াও তেওঁৰ ওচৰ পোৱা নাই। শেষ কৰিবলৈ ট'কেনটো শ্বেয়াৰ কৰক।",
  "wallet.pending.show_qr": "এই ট'কেনটো QR ক'ড হিচাপে দেখুৱাওক",
  "wallet.pending.copy_again": "ট'কেনটো পুনৰ কপি কৰক",
  "wallet.pending.share_again": "ট'কেনটো পুনৰ শ্বেয়াৰ কৰক",
  "wallet.pending.mark_delivered": "লাভ কৰা বুলি চিহ্নিত কৰক",
  "wallet.pending.delivered": "লাভ কৰা হ'ল",
  "wallet.pending.reclaim_into": "এই ট'কেনটো আপোনাৰ বেলেঞ্চলৈ ঘূৰাই লওক",
  "wallet.activity.title": "কাৰ্যকলাপ",
  "wallet.activity.none": "এতিয়ালৈকে একো নাই",
  "wallet.activity.none_hint":
    "ecash আপোনাৰ বাবে নতুন নেকি? ই কেনেকৈ কাম কৰে চাবলৈ ওপৰত থকা {help} চিহ্নটোত টিপক।",
  "wallet.activity.show_fewer": "কম পৰিশোধ দেখুৱাওক",
  "wallet.activity.show_less": "কম দেখুৱাওক",
  "wallet.activity.received_unconfirmed": "লাভ কৰা হ'ল, নিশ্চিত নহয়",
  "wallet.activity.received": "লাভ কৰা হ'ল",
  "wallet.activity.receive_failed": "লাভ কৰা বিফল হ'ল",
  "wallet.activity.reclaimed": "ঘূৰাই লোৱা হ'ল",
  "wallet.activity.send_failed": "পঠিওৱা বিফল হ'ল",
  "wallet.activity.sent": "পঠিওৱা হ'ল",
  "wallet.activity.status_pending": "অপেক্ষাৰত",
  "wallet.activity.status_failed": "বিফল",
  "wallet.activity.status_reclaimed": "ঘূৰাই লোৱা",
  "wallet.activity.status_expired": "ম্যাদ উকলিছে",
  "wallet.activity.ln_deposit": "Lightning টপ-আপ",
  "wallet.activity.ln_withdrawal": "Lightning উলিওৱা",
  "wallet.activity.nutzap_received": "Nutzap লাভ কৰা হ'ল",
  "wallet.activity.nutzap_claiming": "Nutzap, সংগ্ৰহ কৰি আছে",
  "wallet.activity.spent_removed": "খৰচ হোৱা মুদ্ৰা আঁতৰোৱা হ'ল",
  "wallet.activity.refreshed": "টাকশালৰ সৈতে পৰীক্ষা কৰা হ'ল",
  "wallet.activity.refreshing": "টাকশালৰ সৈতে পৰীক্ষা কৰি আছে",
  "wallet.activity.copy_refused": "অগ্ৰাহ্য কৰা ট'কেনটো কপি কৰক",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "মেশ্ব অফলাইন",
  "wallet.mesh_offline_body":
    "মেশ্ব সেৱা চলি থকা নাই, সেয়ে ট'কেনটো দিবলৈ কোনো মাধ্যম নাই। ই কাৰ্যকলাপত সংৰক্ষিত হৈ থাকে।",
  "wallet.xfer.route_mesh": "মেশ্বৰ জৰিয়তে পোনপটীয়াকৈ তেওঁৰ ডিভাইচলৈ দিয়া হ'ল।",
  "wallet.xfer.route_nostr":
    "তেওঁ ব্লুটুথৰ পৰিসৰৰ বাহিৰত আছিল, সেয়ে ই ইয়াৰ সলনি ইণ্টাৰনেটেৰে গ'ল।",
  "wallet.xfer.route_courier":
    "এই মুহূৰ্তত তেওঁলৈ কোনো পথ নাই। আন ডিভাইচে ইয়াক কঢ়িয়াই নিব আৰু সেইবোৰৰ কোনোবা এটা তেওঁৰ ওচৰ পালে হস্তান্তৰ কৰিব।",
  "wallet.xfer.route_queued":
    "তেওঁক এতিয়াও পোৱা নাযায়। ই শাৰীত ৰখা হৈছে আৰু তেওঁক পোৱাৰ লগে লগে পঠিওৱা হ'ব।",
  "wallet.xfer.route_too_large_airhop":
    "ইণ্টাৰনেটেৰে বা বাহকৰ জৰিয়তে যাবলৈ ই অতি ডাঙৰ। তেওঁ পুনৰ পৰিসৰলৈ আহিলে ই ব্লুটুথেৰে যাব, বা এতিয়াই পৰিশোধ কৰিবলৈ কাৰ্যকলাপৰ পৰা ট'কেনটো শ্বেয়াৰ কৰক।",
  "wallet.xfer.route_too_large":
    "তেওঁলৈ যোৱা যিকোনো পথৰ বাবে ই অতি ডাঙৰ: এই আকাৰৰ ট'কেন কেৱল ব্লুটুথেৰে Airhop ফ'নলৈহে যায়। তেওঁক পৰিশোধ কৰিবলৈ কাৰ্যকলাপৰ পৰা ইয়াক শ্বেয়াৰ কৰক।",
  "wallet.xfer.mesh_offline_body":
    "মেশ্ব সেৱা চলি থকা নাই, সেয়ে ট'কেনটো দিয়াৰ কোনো উপায় নাই। একো কটা হোৱা নাই।",
  "wallet.xfer.could_not_send": "পঠিয়াব পৰা নগ'ল",
  "wallet.xfer.inexact_body":
    "আপোনাৰ মুদ্ৰাৰে অফলাইনত ঠিক {amount} {unit} গঠন কৰিব নোৱাৰি। আপুনি তৈয়াৰ কৰিব পৰা আটাইতকৈ সৰু ট'কেনটো {spend} {unit}, আৰু অতিৰিক্ত {extra} {unit} তেওঁ পাব, ঘূৰাই পোৱাৰ কোনো উপায় নাথাকিব।",
  "wallet.xfer.send_amount": "{amount} পঠিয়াওক",
  "wallet.xfer.mesh_offline": "মেশ্ব অফলাইন",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "তেওঁৰ কীৰ সৈতে লক কৰি Nostr নেটৱৰ্কত প্ৰকাশ কৰা হ'ল। তেওঁ অনলাইন থাকক বা নাথাকক, এয়া তেওঁৰেই।",
  "wallet.pay.rail_nutzap_dm":
    "তেওঁৰ কীৰ সৈতে লক কৰা হ'ল। ৰিলেয়ে ইয়াক গ্ৰহণ নকৰিলে, সেয়ে ই বাৰ্তা হিচাপে তেওঁলৈ গ'ল।",
  "wallet.pay.rail_nutzap_undelivered":
    "তেওঁৰ কীৰ সৈতে লক কৰা হ'ল, কিন্তু এতিয়ালৈকে কোনো মাধ্যমে ইয়াক কঢ়িয়াই নিব পৰা নাই। ই শাৰীত আছে, আৰু ট'কেনটো কাৰ্যকলাপত আছে।",
  "wallet.pay.final":
    "লক কৰা পৰিশোধ ঘূৰাই ল'ব নোৱাৰি: এতিয়া কেৱল তেওঁৰ কীয়েহে এই মুদ্ৰাবোৰ খৰচ কৰিব পাৰে।",
  "wallet.pay.reclaimable":
    "ই গৈ পালে বুলি আপুনি নিশ্চিত নকৰালৈকে কাৰ্যকলাপত ইয়াক ঘূৰাই ল'ব পাৰি।",
  "wallet.pay.why_no_relay": "ৰিলে সংযোগ নথকাৰ বাবে এইদৰে পঠিওৱা হ'ল।",
  "wallet.pay.why_no_shared_mint":
    "তেওঁ গ্ৰহণ কৰা কোনো টাকশালত আপোনাৰ পৰ্যাপ্ত ধন নথকাৰ বাবে এইদৰে পঠিওৱা হ'ল।",
  "wallet.pay.why_no_nutzap_info":
    "প্ৰাপকে nutzap তথ্য (NIP-61 kind 10019) প্ৰকাশ নকৰাৰ বাবে এইদৰে পঠিওৱা হ'ল।",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} · প্ৰাপক: {name}",
  "wallet.pay.thread_receipt":
    "আপুনি {amount} {unit} পঠিয়ালে, তেওঁৰ কীৰ সৈতে লক কৰা।",
  "wallet.pay.title": "ecash পঠিয়াওক",
  "wallet.pay.to": "প্ৰাপক: {name}",
  "wallet.pay.amount": "পৰিমাণ (sats)",
  "wallet.pay.memo": "টোকা (ঐচ্ছিক, ৰাজহুৱা)",
  "wallet.pay.send": "পঠিয়াওক",
  "wallet.pay.sending": "পঠিয়াই আছে…",
  "wallet.pay.action": "ecash পঠিয়াওক",
  "wallet.pay.confirm_title": "{name} নামৰ লোকজনলৈ {amount} {unit} পঠিয়াবনে?",
  "wallet.pay.confirm_final":
    "ই তেওঁৰ কীৰ সৈতে লক কৰা। এবাৰ পঠিয়ালে ইয়াক ঘূৰাই ল'ব নোৱাৰি।",
  "wallet.pay.confirm_reclaimable":
    "তেওঁ সংগ্ৰহ নকৰালৈকে আপুনি কাৰ্যকলাপৰ পৰা ইয়াক ঘূৰাই ল'ব পাৰে।",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "কেমেৰা এক্সেছ",
  "wallet.scan.camera_purpose": "ecash QR ক'ড স্কেন কৰিবলৈ",
  "wallet.scan.photo_label": "ফট' এক্সেছ",
  "wallet.scan.photo_purpose": "ছবিৰ পৰা ecash QR ক'ড পঢ়িবলৈ",
  "wallet.scan.no_token": "সেই ছবিখনত কোনো ecash ট'কেন পোৱা নগ'ল।",
  "wallet.scan.no_invoice": "সেই ছবিখনত কোনো Lightning ইনভইচ পোৱা নগ'ল।",
  "wallet.scan.unreadable": "সেই ছবিখন পঢ়িব পৰা নগ'ল।",
  "wallet.scan.camera_failed":
    "কেমেৰা আৰম্ভ কৰিব পৰা নগ'ল। আন কেমেৰা এপ বন্ধ কৰক আৰু পুনৰ চেষ্টা কৰক।",
  "wallet.scan.close": "স্কেনাৰ বন্ধ কৰক",
  "wallet.scan.on_device": "ইয়াক এই ডিভাইচতে পঢ়া হয়; কৰবালৈকো একো পঠিওৱা নহয়।",
  "wallet.scan.aim_token": "কেমেৰাটো ecash QR ক'ডৰ ফালে ধৰক।",
  "wallet.scan.aim_invoice": "কেমেৰাটো Lightning ইনভইচৰ QR ক'ডৰ ফালে ধৰক।",
  "wallet.scan.title_token": "ecash স্কেন কৰক",
  "wallet.scan.title_invoice": "ইনভইচ স্কেন কৰক",
  "wallet.scan.title_any": "QR ক'ড স্কেন কৰক",
  "wallet.scan.aim_any": "কেমেৰাটো ট'কেন, ইনভইচ বা npub QR ক'ডৰ ফালে ধৰক।",
  "wallet.scan.no_any": "সেই ছবিখনত কোনো ট'কেন, ইনভইচ বা npub পোৱা নগ'ল।",
  "wallet.scan.not_usable": "এই QR ক'ডটো Airhop এপে ইয়াত ব্যৱহাৰ কৰিব নোৱাৰে।",
  "wallet.scan.use_camera_a11y": "কেমেৰাৰে স্কেন কৰক",
  "wallet.scan.use_camera": "কেমেৰা ব্যৱহাৰ কৰক",
  "wallet.scan.pick_image_a11y": "ছেভ কৰা ছবিৰ পৰা QR ক'ড পঢ়ক",
  "wallet.scan.pick_image": "ফট'ৰ পৰা বাছক",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu কি?",
  "wallet.explain.intro":
    "Cashu হৈছে বিটকইনৰ বাবে ecash। ট'কেন হৈছে এনে এটা লেখা যিটো যাৰ হাতত থাকে তেওঁৰ বাবে ধনৰ সমান, আৰু টাকশালে ইয়াক অন্ধভাৱে স্বাক্ষৰ কৰে যাতে কোনে কি খৰচ কৰিলে টাকশালে জানিব নোৱাৰে। কোনো একাউণ্ট নাই, কোনো লগইন নাই। Airhop এপে কেতিয়াও আপোনাৰ ধন নাৰাখে: আপোনাৰ মুদ্ৰা এই ফ'নত থাকে, আৰু আপুনি বাছি লোৱা টাকশালবোৰে সেইবোৰ জাৰি কৰে।",
  "wallet.explain.send": "পঠিয়াওক",
  "wallet.explain.send_desc":
    "এটা পৰিমাণক ট'কেনলৈ ৰূপান্তৰ কৰে, যিটো আপুনি ব্লুটুথেৰে ওচৰৰ লোকক দিব পাৰে, বা লেখা হিচাপে শ্বেয়াৰ কৰিব পাৰে। ইণ্টাৰনেট নোহোৱাকৈ কাম কৰে। ই গৈ পালে বুলি আপুনি নিশ্চিত নকৰালৈকে মুদ্ৰাবোৰ সংৰক্ষিত হৈ থাকে।",
  "wallet.explain.receive": "লাভ কৰক",
  "wallet.explain.receive_desc":
    "যোগ কৰিবলৈ এটা ট'কেন পেষ্ট কৰক। অনলাইনত ইয়াক তৎক্ষণাৎ টাকশালত সলনি কৰা হয়, যাৰ ফলত ই প্ৰমাণিতভাৱে আপোনাৰ হয়। অফলাইনত ইয়াক নিশ্চিত নোহোৱাকৈ সংৰক্ষণ কৰা হয় আৰু আপুনি পুনৰ অনলাইন হোৱাৰ লগে লগে টাকশালৰ সৈতে স্বয়ংক্ৰিয়ভাৱে নিশ্চিত কৰা হয়।",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "এটা Nostr পৰিচয়লৈ পৰিশোধ কৰে। যদি তেওঁ NIP-61 nutzap তথ্য প্ৰকাশ কৰে, ecash তেওঁৰ কীৰ সৈতে লক কৰা হয় যাতে কেৱল তেওঁহে খৰচ কৰিব পাৰে। নহ'লে ই এনক্ৰিপ্ট কৰা সৰাসৰি বাৰ্তা হিচাপে যায়। ইণ্টাৰনেট লাগে।",
  "wallet.explain.add_mint": "টাকশাল যোগ কৰক",
  "wallet.explain.add_mint_desc":
    "আপোনাৰ ecash জাৰি আৰু ৰিডিম কৰা টাকশালটো ছেভ কৰে, আৰু ইয়াৰ ৰাজহুৱা কী কেশ্ব কৰে যাতে ইয়াৰ ট'কেন অফলাইনত সত্যাপন কৰিব পাৰি। তাত ৰখা বেলেঞ্চৰ বাবে আপুনি বিশ্বাস কৰিব পৰা এটা টাকশাল বাছি লওক।",
  "wallet.explain.phrase": "পুনৰুদ্ধাৰ বাক্যাংশ",
  "wallet.explain.phrase_desc":
    "আপোনাৰ মুদ্ৰাবোৰ ৱালেটে আৰম্ভণিতে তৈয়াৰ কৰা বাৰটা শব্দৰ পৰা উলিওৱা হয়, সেয়ে নতুন ফ'নে আপোনাৰ টাকশালবোৰক কোনবোৰ মুদ্ৰা স্বাক্ষৰ কৰিছিল সুধি বেলেঞ্চ পুনৰ গঢ়িব পাৰে। আপুনি সেইবোৰ চাই লিখি নোলোৱালৈকে, সেইবোৰ কেৱল এই ফ'নতহে থাকে।",

  // ---- Wallet: failures ----
  "wallet.err.locked": "ৱালেট লক কৰা আছে",
  "wallet.err.mint_unreachable": "টাকশালৰ সৈতে সংযোগ নাই",
  "wallet.err.tor_blocked": "Tor অন থকাৰ বাবে অৱৰোধ কৰা হৈছে",
  "wallet.err.insufficient": "পৰ্যাপ্ত বেলেঞ্চ নাই",
  "wallet.err.exact_amount": "ঠিক সেই পৰিমাণ পঠিয়াব নোৱাৰি",
  "wallet.err.no_mint": "কোনো টাকশাল নাই",
  "wallet.err.mint_unsupported": "টাকশালে সেয়া কৰিব নোৱাৰে",
  "wallet.err.mint_refused": "টাকশালে অগ্ৰাহ্য কৰিলে",
  "wallet.err.unreadable": "পঢ়িব নোৱাৰা ট'কেন",
  "wallet.err.rejected": "ট'কেন অগ্ৰাহ্য কৰা হ'ল",
  "wallet.err.already_spent": "ইতিমধ্যে খৰচ হৈছে",
  "wallet.err.change_pending": "পৰিশোধ হ'ল, বাকী ধন অপেক্ষাৰত",
  "wallet.svc.mint_unreachable": "টাকশালৰ সৈতে সংযোগ কৰিব পৰা নগ'ল।",
  "wallet.svc.mint_http_error":
    "টাকশালে এটা আসোঁৱাহৰে উত্তৰ দিলে (HTTP {status})।",
  "wallet.svc.tor_ios": "iOS ছিষ্টেমত টাকশালৰ অনুৰোধ Tor নেটৱৰ্কৰ জৰিয়তে নাযায়।",
  "wallet.svc.tor_ios_body":
    "iOS ছিষ্টেমত Tor নেটৱৰ্কে কেৱল Nostr সামৰি লয়, সেয়ে এই অনুৰোধ মুকলি ইণ্টাৰনেটেৰে টাকশাললৈ যাব আৰু আপোনাৰ IP ঠিকনাটো এই ecash ধনৰ সৈতে জড়িত কৰিব। ছেটিঙলৈ গৈ {setting} অন কৰক, বা প্ৰথমে Tor অফ কৰক। মেশ্বৰ জৰিয়তে ecash পঠিওৱা আৰু লাভ কৰা এতিয়াও কাম কৰে।",
  "wallet.svc.internet_off":
    "ইণ্টাৰনেট অফ আছে, সেয়ে টাকশালৰ সৈতে সংযোগ কৰিব নোৱাৰি।",
  "wallet.svc.internet_off_body":
    "ছেটিঙলৈ গৈ {setting} অন কৰক। ওচৰত ecash পঠিওৱা আৰু লাভ কৰা এতিয়াও কাম কৰে।",
  "wallet.svc.keys_uncached": "এই টাকশালৰ কী এই ডিভাইচত কেশ্ব কৰা নাই।",
  "wallet.svc.keys_uncached_body":
    "সেইবোৰ আনিবলৈ অনলাইন থকা অৱস্থাত ৱালেটটো এবাৰ খোলক।",
  "wallet.svc.phrase_invalid": "সেই পুনৰুদ্ধাৰ বাক্যাংশটো বৈধ নহয়।",
  "wallet.svc.phrase_invalid_body":
    "ভুলকৈ টাইপ কৰা বা বাদ পৰা শব্দ আছে নেকি চাওক। বাক্যাংশটোত এটা নিজস্ব চেকছাম থাকে, সেয়ে এটা শব্দ ভুল হ'লেই গোটেই বাক্যাংশটো অবৈধ হয়।",
  "wallet.svc.phrase_unreadable":
    "এই ফ'নত আপোনাৰ পুনৰুদ্ধাৰ বাক্যাংশ পঢ়িব পৰা নগ'ল।",
  "wallet.svc.phrase_unreadable_body":
    "একো সলনি কৰা হোৱা নাই আৰু কোনো নতুন বাক্যাংশ তৈয়াৰ কৰা হোৱা নাই। ফ'নটো আনলক হোৱাৰ পিছত পুনৰ চেষ্টা কৰক। এই সময়ছোৱাত আপোনাৰ ecash এতিয়াও কাম কৰে।",
  "wallet.svc.need_mint": "প্ৰথমে অন্ততঃ এটা টাকশাল যোগ কৰক।",
  "wallet.svc.need_mint_body":
    "পুনৰুদ্ধাৰ প্ৰক্ৰিয়াই টাকশালক সুধি জানে যে টাকশালটোৱে আপোনাৰ বাবে কোনবোৰ মুদ্ৰা স্বাক্ষৰ কৰিছিল, সেয়ে কোন টাকশালক সুধিব লাগে সেয়া ইয়াক জানিব লাগে।",
  "wallet.svc.restored": "পুনৰুদ্ধাৰ বাক্যাংশৰ পৰা পুনঃস্থাপন কৰা হ'ল",
  "wallet.svc.storage_locked": "ৱালেট ষ্ট'ৰেজ লক হৈ আছে।",
  "wallet.svc.storage_locked_body":
    "Airhop এপে আপোনাৰ ecash এটা এনক্ৰিপ্ট কৰা ফাইলত ৰাখে, যাৰ কী ডিভাইচৰ কীচেইনত থাকে। ডিভাইচ আনলক কৰক আৰু এপটো পুনৰ খোলক।",
  "wallet.svc.bad_url": "সেয়া বৈধ URL নহয়।",
  "wallet.svc.needs_https": "টাকশালৰ URL https:// দি আৰম্ভ হ'ব লাগিব।",
  "wallet.svc.refuse_http":
    "সাধাৰণ http সংযোগেৰে টাকশাল ব্যৱহাৰ কৰিবলৈ অস্বীকাৰ কৰা হৈছে।",
  "wallet.svc.refuse_http_body":
    "নেটৱৰ্কৰ পথত থকা যিকোনো লোকে আপোনাৰ ecash পঢ়িব বা সলনি কৰিব পাৰে। https:// টাকশাল ব্যৱহাৰ কৰক।",
  "wallet.svc.mint_not_saved": "টাকশাল ছেভ কৰিব পৰা নগ'ল।",
  "wallet.svc.unreadable_token": "সেয়া পঢ়িব পৰা Cashu ট'কেন নহয়।",
  "wallet.svc.unreadable_token_body":
    "ট'কেন cashuA বা cashuB দি আৰম্ভ হয়। কপি কৰোঁতে একো কাটি যোৱা নাই নেকি চাওক।",
  "wallet.svc.keyset_unknown": "এই ট'কেনে ইয়াৰ টাকশালৰ নতুন কী ব্যৱহাৰ কৰে।",
  "wallet.svc.keyset_unknown_body":
    "সেইবোৰ আনিবলৈ এই মুহূৰ্তত টাকশালৰ সৈতে সংযোগ কৰিব পৰা নাযায়। একো হেৰোৱা নাই: অনলাইন হোৱাৰ পিছত ইয়াক পুনৰ লাভ কৰক।",
  "wallet.svc.keyset_rotated": "টাকশালে এইমাত্ৰ ইয়াৰ কী সলনি কৰিছে।",
  "wallet.svc.keyset_rotated_body":
    "একো স্থানান্তৰ হোৱাৰ আগতেই টাকশালে অনুৰোধটো নাকচ কৰিলে, সেয়ে আপোনাৰ বেলেঞ্চ সলনি হোৱা নাই। এক মিনিটৰ পিছত পুনৰ চেষ্টা কৰক।",
  "wallet.svc.wrong_mint": "এই ট'কেনত উল্লেখ কৰা টাকশালে ইয়াক স্বাক্ষৰ কৰা নাই।",
  "wallet.svc.wrong_mint_body":
    "অন্ততঃ এটা মুদ্ৰাৰ স্বাক্ষৰ টাকশালৰ কীৰ সৈতে নিমিলে। একো যোগ কৰা নহ'ল।",
  "wallet.svc.unit_mismatch": "এই ট'কেনৰ মুদ্ৰাবোৰ ইয়াত উল্লেখ কৰা এককৰ নহয়।",
  "wallet.svc.unit_mismatch_body":
    "ইয়াক {label} বুলি চিহ্নিত কৰা হৈছে, কিন্তু ইয়াৰ কিছুমান মুদ্ৰা {actual} এককত জাৰি কৰা হৈছিল। প্ৰেৰকক নতুন ট'কেন বিচাৰক। একো যোগ কৰা নহ'ল।",
  "wallet.svc.locked_other": "এই মুদ্ৰাবোৰ আন কাৰোবাৰ ৱালেটৰ সৈতে লক কৰা।",
  "wallet.svc.locked_other_body":
    "যাৰ বাবে লক কৰা হৈছিল, কেৱল তেওঁহে সেইবোৰ সংগ্ৰহ কৰিব পাৰে। একো যোগ কৰা নহ'ল।",
  "wallet.svc.coins_refused":
    "টাকশালে এই মুদ্ৰাবোৰ অগ্ৰাহ্য কৰিলে, সেয়ে সেইবোৰ আৰু গণনা কৰা নহয়। আপুনি ঘূৰাই পঠিয়াব বিচাৰিলে ট'কেনটো ইয়াত ৰখা আছে।",
  "wallet.svc.coins_unredeemable":
    "এই মুদ্ৰাবোৰ এই টাকশালত ৰিডিম কৰিব নোৱাৰি, সেয়ে সেইবোৰ আৰু গণনা কৰা নহয়। আপুনি ঘূৰাই পঠিয়াব বিচাৰিলে ট'কেনটো ইয়াত ৰখা আছে।",
  "wallet.svc.reclaim_refused":
    "টাকশালে এই পঠিওৱাৰ মুদ্ৰাবোৰ ঘূৰাই নল'লে, সেয়ে সেইবোৰ আৰু গণনা কৰা নহয়। কপি কৰিবলৈ সেইবোৰৰ ট'কেন ইয়াত ৰখা আছে।",
  "wallet.svc.locked_ours_offline": "এই পৰিশোধ আপোনাৰ ৱালেটৰ সৈতে লক কৰা।",
  "wallet.svc.locked_ours_offline_body":
    "অনলাইন হোৱাৰ পিছত ইয়াক সংগ্ৰহ কৰক। এই সময়ছোৱাত আন কোনেও ইয়াক ল'ব নোৱাৰে।",
  "wallet.svc.offline_cap":
    "অফলাইনত নিশ্চিত নোহোৱা ecash প্ৰতিটো টাকশালত সৰ্বাধিক {limit} হ'ব পাৰে।",
  "wallet.svc.offline_unchecked": "এই ecash অফলাইনত পৰীক্ষা কৰিব নোৱাৰি।",
  "wallet.svc.claim_online_body":
    "টাকশালে নিশ্চিত কৰিব পৰা অৱস্থাত, অৰ্থাৎ অনলাইন হোৱাৰ পিছত এইটো সংগ্ৰহ কৰক।",
  "wallet.svc.already_spent": "এই ecash ইতিমধ্যে খৰচ কৰা হৈছে।",
  "wallet.svc.already_spent_body":
    "এই ট'কেনৰ প্ৰেৰকে প্ৰথমে ইয়াক ৰিডিম কৰিলে, বা একেটা ট'কেন আন কাৰোবালৈ পঠিয়ালে।",
  "wallet.svc.amount_positive": "শূন্যতকৈ বেছি পৰিমাণ দিয়ক।",
  "wallet.svc.coins_raced": "সেই মুদ্ৰাবোৰ এইমাত্ৰ আন এটা পৰিশোধত ব্যৱহাৰ হ'ল।",
  "wallet.svc.coins_raced_body":
    "একো কটা হোৱা নাই। পুনৰ চেষ্টা কৰক, ৱালেটে বেলেগ এগোট মুদ্ৰা বাছি ল'ব।",
  "wallet.svc.no_ecash": "এতিয়ালৈকে কোনো ecash নাই।",
  "wallet.svc.no_ecash_body":
    "এটা টাকশাল যোগ কৰি Lightning নেটৱৰ্কেৰে টপ-আপ কৰক, বা কাৰোবাৰ পৰা এটা ট'কেন লাভ কৰক।",
  "wallet.svc.split_across_mints": "আপোনাৰ বেলেঞ্চ কেইবাটাও টাকশালত বিভক্ত।",
  "wallet.svc.mint_says_spent": "টাকশালে জনালে যে এই ecash ইতিমধ্যে খৰচ হৈছে।",
  "wallet.svc.issue_against_invoice":
    "Lightning ইনভইচৰ বিপৰীতে ecash জাৰি কৰিব",
  "wallet.svc.pay_invoice": "Lightning ইনভইচ পৰিশোধ কৰিব",
  "wallet.svc.unknown_deposit": "অজ্ঞাত টপ-আপ।",
  "wallet.svc.invoice_expired_before": "পৰিশোধ হোৱাৰ আগতেই ইনভইচৰ ম্যাদ উকলিল।",
  "wallet.svc.invoice_expired": "সেই ইনভইচৰ ম্যাদ উকলিছে।",
  "wallet.svc.invoice_unpaid": "ইনভইচ এতিয়াও পৰিশোধ কৰা হোৱা নাই।",
  "wallet.svc.payment_unknown_after":
    "{reason} পৰিশোধৰ স্থিতি অজ্ঞাত; পৰৱৰ্তী ৰিফ্ৰেশ্বত পুনৰ পৰীক্ষা কৰা হ'ব।",
  "wallet.svc.melt_change_pending": "আপোনাৰ ইনভইচ পৰিশোধ কৰা হ'ল।",
  "wallet.svc.melt_change_pending_body":
    "টাকশালে এতিয়াও অব্যৱহৃত ৰাউটিং মাচুল ঘূৰাই দিয়া নাই। পৰৱৰ্তী ৰিফ্ৰেশ্বত ইয়াক স্বয়ংক্ৰিয়ভাৱে সংগ্ৰহ কৰা হয়, আৰু এই সময়ছোৱাত একো হেৰোৱা নাযায়।",
  "wallet.svc.mint_did_not_pay":
    "টাকশালে এই ইনভইচ পৰিশোধ কৰা নাই। আপোনাৰ বেলেঞ্চ সলনি হোৱা নাই।",
  "wallet.svc.not_an_invoice": "সেয়া Lightning ইনভইচ নহয়।",
  "wallet.svc.not_an_invoice_body":
    "lnbc দি আৰম্ভ হোৱা এখন bolt11 ইনভইচ পেষ্ট কৰক।",
  "wallet.svc.insufficient_for_invoice": "এই ইনভইচৰ বাবে পৰ্যাপ্ত বেলেঞ্চ নাই।",
  "wallet.svc.coins_raced_invoice_body":
    "একো কটা হোৱা নাই আৰু ইনভইচ পৰিশোধ কৰা হোৱা নাই। পুনৰ চেষ্টা কৰক।",
  "wallet.svc.same_mint": "বেলেগ এটা গন্তব্য টাকশাল বাছি লওক।",
  "wallet.svc.same_mint_body":
    "উৎস আৰু গন্তব্য একেটা টাকশাল, সেয়ে স্থানান্তৰ কৰিবলৈ একো নাই।",
  "wallet.svc.quote_failed_retried": "দৰ বিফল হ'ল, একত্ৰীকৰণ পুনৰ চেষ্টা কৰা হ'ল",
  "wallet.svc.amount_unfit_retried":
    "পৰিমাণ খাপ নাখালে, একত্ৰীকৰণ পুনৰ চেষ্টা কৰা হ'ল",
  "wallet.svc.cannot_size": "এই স্থানান্তৰৰ পৰিমাণ নিৰ্ণয় কৰিব পৰা নগ'ল।",
  "wallet.svc.insufficient_at_mint": "{mint} টাকশালত পৰ্যাপ্ত বেলেঞ্চ নাই।",
  "wallet.svc.inexact_title":
    "আপোনাৰ মুদ্ৰাৰে অফলাইনত ঠিক {amount} {unit} গঠন কৰিব নোৱাৰি।",
  "wallet.svc.inexact_detail":
    "আপুনি পঠিয়াব পৰা আটাইতকৈ সৰু ট'কেনটো {spend} {unit}। অফলাইনত বাকী ধন ঘূৰাই পোৱা নাযায়, সেয়ে অতিৰিক্ত {extra} {unit} প্ৰাপকে পাব।",
  "wallet.svc.spend_changed":
    "এই পঠিওৱাত এতিয়া {spend} {unit} লাগিব, আপুনি সন্মতি দিয়াতকৈ বেছি।",
  "wallet.svc.spend_changed_body":
    "আপুনি সিদ্ধান্ত লৈ থাকোঁতে আপোনাৰ মুদ্ৰা সলনি হ'ল। একো পঠিওৱা হোৱা নাই। নতুন পৰিমাণ চাবলৈ পুনৰ চেষ্টা কৰক।",
  "wallet.svc.no_single_mint":
    "কোনো এটা টাকশালতে {amount} {unit} নাই। বেলেগ বেলেগ টাকশালৰ ecash এটা ট'কেনত একত্ৰিত কৰিব নোৱাৰি: প্ৰথমে এটা টাকশালত একত্ৰিত কৰক, বা বেলেগ বেলেগ পৰিমাণত পঠিয়াওক।",
  "wallet.svc.have_tried_send":
    "আপোনাৰ ওচৰত {total} {unit} আছে, আৰু আপুনি {amount} পঠিয়াবলৈ চেষ্টা কৰিলে।",
  "wallet.svc.invoice_needs":
    "ৰাউটিং সংৰক্ষণকে ধৰি এই ইনভইচত {total} {unit} লাগে, আৰু আপোনাৰ ওচৰত {balance} আছে।",
  "wallet.svc.nothing_to_move":
    "{mint} টাকশালত স্থানান্তৰ কৰিবলৈ কোনো {unit} নাই।",
  "wallet.svc.consolidate_memo": "{mint} টাকশালৰ পৰা একত্ৰীকৰণ",
  "wallet.svc.cannot_size_detail":
    "Lightning ৰাউটিং মাচুলৰ পিছত {from} টাকশালে {to} টাকশাললৈ কামত অহাকৈ কোনো পৰিমাণ স্থানান্তৰ কৰিব নোৱাৰে। ইয়াৰ সলনি এটা নিৰ্দিষ্ট সৰু পৰিমাণ স্থানান্তৰ কৰি চাওক।",
  "wallet.svc.mint_cannot": "{mint} টাকশালে {action} নোৱাৰে।",
  "wallet.svc.no_nut": "টাকশালে NUT-{nut} সমৰ্থনৰ কথা ঘোষণা নকৰে।",
  "wallet.svc.unknown_mint":
    "সেই পৰিশোধত আপুনি ব্যৱহাৰ নকৰা এটা টাকশালৰ নাম আছে।",
  "wallet.svc.unknown_mint_body":
    "আপুনি বিশ্বাস কৰিলে প্ৰথমে নিজেই টাকশালটো যোগ কৰক; আপুনি বাছি নোলোৱা টাকশালৰ পৰা একো ৰিডিম কৰা নহয়।",
  "wallet.svc.locked_undelivered":
    "তেওঁৰ কীৰ সৈতে লক কৰা হৈছে, কিন্তু এতিয়াও তেওঁৰ ওচৰ পোৱা নাই। সম্পূৰ্ণ কৰিবলৈ এই লেনদেনৰ পৰা ট'কেনটো শ্বেয়াৰ কৰক।",
  "wallet.svc.swap_lost":
    "টাকশালে এই সলনি কেতিয়াও সম্পূৰ্ণ নকৰিলে, সেয়ে ইয়াৰ বিপৰীতে একো জাৰি কৰা হোৱা নাই।",
  "wallet.svc.mint_lost":
    "টাকশালে এই টপ-আপ জাৰি কৰিছিল, কিন্তু ইয়াৰ মুদ্ৰাবোৰ পুনৰ গঢ়িব পৰা নগ'ল। আপোনাৰ পুনৰুদ্ধাৰ বাক্যাংশৰ পৰা পুনঃস্থাপন কৰিলে সেইবোৰ উভতি আহে।",
  "wallet.svc.swap_unreadable":
    "এই সলনিটো এনে ৰূপত ছেভ কৰা হৈছিল যিটো এই সংস্কৰণে পুনৰ চলাব নোৱাৰে।",
  "wallet.svc.lock_in_doubt": "এই পৰিশোধ সম্পন্ন হৈছে নে নাই নিশ্চিত নহয়।",
  "wallet.svc.lock_in_doubt_body":
    "আন একো পঠিওৱা হোৱা নাই। টাকশালে ফলাফল নিশ্চিত নকৰালৈকে মুদ্ৰাবোৰ ধৰি ৰখা হয়। যদি সম্পন্ন হৈছিল, আপুনি হস্তান্তৰ কৰিবলৈ লক কৰা ট'কেনটো কাৰ্যকলাপত দেখা যাব। যদি হোৱা নাছিল, মুদ্ৰাবোৰ ঘূৰি আহিব।",
  "wallet.svc.send_spent_by_swap":
    "এই ট'কেন সংগ্ৰহ কৰাৰ আগতেই এই মুদ্ৰাবোৰ সলনি কৰি আপোনাৰ ৱালেটলৈ ঘূৰাই অনা হৈছিল, সেয়ে ইয়াক আৰু সংগ্ৰহ কৰিব নোৱাৰি। মূল্যখিনি আপোনাৰ বেলেঞ্চত আছে।",
  "wallet.svc.payment_in_doubt_body":
    "টাকশালে ফলাফল নিশ্চিত নকৰালৈকে মুদ্ৰাবোৰ ধৰি ৰখা হয়, যিটো পৰৱৰ্তী ৰিফ্ৰেশ্বত পুনৰ পৰীক্ষা কৰা হ'ব। তেতিয়ালৈকে এই ইনভইচ পুনৰ পৰিশোধ নকৰিব।",
  "wallet.svc.mint_removed":
    "আপুনি এই টাকশালটো আঁতৰালে, সেয়ে এইটো আৰু অনুসৰণ কৰা নহয়।",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR ক'ডেৰে সত্যাপিত",
  "contacts.qr.keys_unverified": "কী পোৱা গ'ল, সত্যাপিত নহয়",
  "contacts.qr.not_verified": "এতিয়াও সত্যাপিত নহয়",
  "contacts.qr.message": "বাৰ্তা পঠিয়াওক",
  "contacts.qr.add": "সম্পৰ্ক যোগ কৰক",
  "contacts.qr.scan_title": "QR ক'ড স্কেন কৰক",
  "contacts.qr.aim": "আপোনাৰ কেমেৰা তেওঁৰ QR ক'ডৰ ফালে ধৰক",
  "contacts.qr.add_desc": "মেশ্বত ওচৰত নথকা কাৰোবাৰ সৈতে যোগাযোগ কৰক।",
  "contacts.qr.peer_id_hint":
    "পিয়েৰ ID 16টা আখৰৰ। সম্পৰ্ক ক'ড airhop: দি আৰম্ভ হয়।",
  "contacts.qr.or_scan": "বা তেওঁৰ QR ক'ড স্কেন কৰক",
  "contacts.qr.trust_note":
    "কেৱল আপুনি কেমেৰাৰে স্কেন কৰা QR ক'ডেহে তেওঁৰ কী সত্যাপন কৰে। পেষ্ট কৰা ক'ডত তেওঁৰ কী থাকে, কিন্তু সেয়া তেওঁৰ পৰাই অহা বুলি প্ৰমাণ নাথাকে।",
  "contacts.qr.peer_id": "পিয়েৰ ID বা সম্পৰ্ক ক'ড",
  "contacts.qr.peer_id_placeholder": "ID বা সম্পৰ্ক ক'ড পেষ্ট কৰক",
  "contacts.qr.scan_camera_a11y": "কেমেৰাৰে QR ক'ড স্কেন কৰক",
  "contacts.qr.scan_camera_desc": "আপোনাৰ কেমেৰা ব্যৱহাৰ কৰক",
  "contacts.qr.upload_a11y": "গেলেৰীৰ পৰা QR ছবি আপল'ড কৰক",
  "contacts.qr.upload": "গেলেৰীৰ পৰা আপল'ড কৰক",
  "contacts.qr.upload_desc": "ছেভ কৰা QR ছবি বাছক",
  "contacts.qr.scan_a11y": "QR ক'ড স্কেন কৰি সম্পৰ্ক যোগ কৰক",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16-আখৰৰ পিয়েৰ ID, airhop://peer/… লিংক, বা সম্পৰ্ক ক'ড পেষ্ট কৰক।",
  "contacts.scan.camera_label": "কেমেৰা এক্সেছ",
  "contacts.scan.camera_purpose": "সম্পৰ্কৰ QR ক'ড স্কেন কৰিবলৈ",
  "contacts.scan.camera_needed":
    "স্কেন কৰিবলৈ কেমেৰা এক্সেছ লাগে। আপুনি তথাপি পিয়েৰ ID দি যোগ কৰিব পাৰে।",
  "contacts.scan.camera_failed":
    "কেমেৰা আৰম্ভ কৰিব পৰা নগ'ল। আন কেমেৰা এপ বন্ধ কৰক আৰু পুনৰ চেষ্টা কৰক।",
  "contacts.scan.photo_label": "ফট' এক্সেছ",
  "contacts.scan.photo_purpose": "আপুনি ছেভ কৰা QR ক'ড স্কেন কৰিবলৈ",
  "contacts.scan.photo_needed":
    "ছবি বাছিবলৈ ফট' এক্সেছ লাগে। আপুনি তথাপি পিয়েৰ ID দি যোগ কৰিব পাৰে।",
  "contacts.scan.no_qr": "সেই ছবিখনত কোনো Airhop QR ক'ড পোৱা নগ'ল।",
  "contacts.scan.unreadable": "সেই ছবিখনৰ পৰা QR ক'ড পঢ়িব পৰা নগ'ল।",
  "contacts.scan.bitchat_expired":
    "সেই bitchat ক'ডৰ ম্যাদ উকলিছে। তেওঁক নিজৰ QR ক'ড পুনৰ খুলিবলৈ কওক।",
  "contacts.scan.tampered":
    "এই QR ক'ডটো অবৈধ: ইয়াৰ কী শুদ্ধ নহয়। হয়তো কোনোবাই ইয়াক সলনি কৰিছে।",
  "contacts.scan.key_conflict":
    "তেওঁৰ বাবে আপোনাৰ ওচৰত ইতিমধ্যে বেলেগ এটা কী আছে, সেয়ে একো সলনি নহ'ল। সেইটো সলনি কৰিবলৈ তেওঁৰ ক'ড সন্মুখা-সন্মুখিকৈ স্কেন কৰক।",
  "contacts.scan.already_added": "ইতিমধ্যে আপোনাৰ সম্পৰ্কসমূহত আছে",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "কেমেৰা এক্সেছৰ বাবে অপেক্ষা কৰি আছে…",
  "contacts.verify.camera_off": "কেমেৰা অফ আছে",
  "contacts.verify.open_settings": "ছেটিং খোলক",
  "contacts.verify.verified": "সত্যাপিত",
  "contacts.verify.different": "বেলেগ সম্পৰ্ক",
  "contacts.verify.scan_again": "পুনৰ স্কেন কৰক",
  "contacts.verify.failed": "সত্যাপন কৰিব পৰা নগ'ল",
  "contacts.verify.done": "হ'ল",
  "contacts.verify.title": "সত্যাপন কৰক: {name}",
  "contacts.verify.aim": "আপোনাৰ কেমেৰা তেওঁৰ QR ক'ডৰ ফালে ধৰক",
  "contacts.verify.camera_off_body":
    "QR ক'ডেৰে সত্যাপন কৰিবলৈ ছেটিঙত কেমেৰা এক্সেছ অন কৰক।",
  "contacts.verify.match_body":
    "{name} নামৰ সম্পৰ্কজনৰ কী মিলিছে। আপুনি এই সম্পৰ্কক বিশ্বাস কৰিব পাৰে।",
  "contacts.verify.different_body":
    "এই QR ক'ড আন কাৰোবাৰ। {name} নামৰ লোকজনক নিজৰ ক'ড দেখুৱাবলৈ কওক।",
  "contacts.verify.tampered_body":
    "এই QR ক'ডটো কোনোবাই সলনি কৰা যেন লাগে: ইয়াৰ কী শুদ্ধ নহয়।",
  "contacts.verify.choose_title": "আপুনি কেনেকৈ পৰীক্ষা কৰিব বিচাৰে?",
  "contacts.verify.choose_body":
    "দুয়োটা উপায়েই নিশ্চিত কৰে যে এই ফ'নত থকা কী সঁচাকৈয়ে {name} নামৰ সম্পৰ্কজনৰ।",
  "contacts.verify.method_scan": "তেওঁৰ ক'ড স্কেন কৰক",
  "contacts.verify.method_scan_sub": "তেওঁ আপোনাৰ লগত আছে",
  "contacts.verify.method_compare": "ক'ড মিলাই চাওক",
  "contacts.verify.method_compare_sub": "কলত ইজনে সিজনক পঢ়ি শুনাওক",
  "contacts.verify.no_keys":
    "এই সম্পৰ্কৰ বাবে এতিয়ালৈকে কোনো কী নাই। তেওঁক বাৰ্তা পঠিয়াওক, বা লগ পালে তেওঁৰ ক'ড স্কেন কৰক।",
  "contacts.verify.compare_title": "এইবোৰ ইজনে সিজনক পঢ়ি শুনাওক",
  "contacts.verify.compare_body":
    "আপোনাৰ ক'ডটো {name} নামৰ লোকজনক পঢ়ি শুনাওক, যাতে তেওঁ নিজৰ ফ'নত মিলাই চাব পাৰে। তাৰ পিছত তেওঁ পঢ়ি শুনোৱা ক'ডটো ইয়াত থকা তেওঁৰ ক'ডৰ সৈতে মিলাই চাওক। আপোনালোক প্ৰত্যেকে নিজৰ ফ'নত আনজনক সত্যাপিত বুলি চিহ্নিত কৰে। bitchat এপে এনে কোনো শব্দ নেদেখুৱায়, সেয়ে তাৰ সলনি তেওঁৰ ক'ড স্কেন কৰক।",
  "contacts.verify.your_code": "আপোনাৰ ক'ড",
  "contacts.verify.their_code": "তেওঁৰ ক'ড",
  "contacts.verify.codes_match": "তেওঁৰ ক'ড মিলিছে",
  "contacts.verify.codes_differ": "তেওঁৰ ক'ড মিলা নাই",
  "contacts.verify.codes_differ_body":
    "এই ফ'নত থকা কী {name} নামৰ সম্পৰ্কজনৰ নহ'বও পাৰে। এই চেটক বিশ্বাস কৰাৰ আগতে তেওঁৰ ক'ড সন্মুখা-সন্মুখিকৈ স্কেন কৰক।",
  "contacts.verify.compared_body":
    "{name} নামৰ লোকজনে পঢ়ি শুনোৱা ক'ডটো মিলিছে, সেয়ে তেওঁ এই ফ'নত সত্যাপিত। তেওঁ নিজৰ ফ'নত আপোনাক সত্যাপিত বুলি চিহ্নিত কৰে।",

  // ---- Settings: shared chrome ----
  "settings.back": "উভতি যাওক",
  "settings.opens_externally": "{label}, এপৰ বাহিৰত খোলে",
  "settings.share_peer_id": "আপোনাৰ পিয়েৰ ID শ্বেয়াৰ কৰক",
  "settings.share_id_short": "ID শ্বেয়াৰ কৰক",
  "settings.share_app": "Airhop এপটো শ্বেয়াৰ কৰক",
  "settings.share_app_short": "এপ শ্বেয়াৰ কৰক",
  "settings.share_app_dialog": "Airhop এপ লওক",
  "settings.share_app_unsupported": "এই ইনষ্টল শ্বেয়াৰ কৰিব নোৱাৰি",
  "settings.share_app_unsupported_body":
    "Airhop এপৰ এই কপিটো কেইবাটাও অংশত ইনষ্টল কৰা হৈছে আৰু এটা ফাইল হিচাপে শ্বেয়াৰ কৰিব নোৱাৰি। ইয়াৰ সলনি GitHub Releases পৃষ্ঠাৰ পৰা এক-ফাইলৰ সংস্কৰণটো ডাউনলোড কৰক।",
  "settings.peer_id_sheet.title": "আপোনাৰ পিয়েৰ ID",
  "settings.peer_id_sheet.copy": "পিয়েৰ ID কপি কৰক",
  "settings.peer_id_sheet.note":
    "এইটোৱে কেৱল আপোনালোক দুয়োজন ব্লুটুথৰ পৰিসৰৰ ভিতৰত থাকিলেহে কাম কৰে। যিকোনো ঠাইৰ পৰা কোনোবাই আপোনাক বাৰ্তা পঠিয়াব পৰাকৈ, ইয়াৰ সলনি আপোনাৰ QR ক'ড শ্বেয়াৰ কৰক।",

  // ---- Settings: search ----
  "settings.search.placeholder": "ছেটিং সন্ধান কৰক…",
  "settings.search.a11y": "ছেটিং সন্ধান কৰক",
  "settings.search.close": "সন্ধান বন্ধ কৰক",
  "settings.search.clear": "সন্ধান মচক",
  "settings.search.hint": "যিকোনো ছেটিং নামেৰে বিচাৰক, যিখন পৃষ্ঠাতে নাথাকক কিয়।",
  "settings.search.no_results": "কোনো ছেটিং নিমিলে: “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "সাধাৰণ",
  "settings.section.general_desc": "ঐচ্ছিক সুবিধা, পঠিওৱা বাতিল, মিডিয়া, ৰিছেট",
  "settings.section.privacy": "গোপনীয়তা আৰু সুৰক্ষা",
  "settings.section.privacy_desc": "এপ লক, জাননী, অৱৰোধ কৰা লোক",
  "settings.section.network": "নেটৱৰ্ক আৰু ৰিলে",
  "settings.section.network_desc":
    "ইণ্টাৰনেটৰ বিকল্প, Nostr ৰিলে, bitchat এপৰ সৈতে সামঞ্জস্য",
  "settings.section.storage": "ষ্ট'ৰেজ আৰু ডেটা",
  "settings.section.storage_desc": "ব্যৱহাৰ আৰু কেশ্ব",
  "settings.section.permissions": "অনুমতি",
  "settings.section.permissions_desc": "ব্লুটুথ, অৱস্থান, জাননী, কেমেৰা, মাইক্ৰ'ফ'ন",
  "settings.section.diagnostics": "কাৰিকৰী তথ্য",
  "settings.section.diagnostics_desc": "সংযোগৰ স্থিতি আৰু ওচৰৰ ডিভাইচ",
  "settings.section.appearance": "ৰূপ",
  "settings.section.appearance_desc": "থীম আৰু ভাষা",
  "settings.section.help": "সহায় আৰু মতামত",
  "settings.section.help_desc":
    "আমাৰ সৈতে যোগাযোগ কৰক, বাগ ৰিপ'ৰ্ট কৰক বা সঘনাই সোধা প্ৰশ্ন পঢ়ক",
  "settings.section.support": "সমৰ্থন",
  "settings.section.support_desc": "উন্নয়নৰ কাম সক্ৰিয় ৰখাত সহায় কৰক",
  "settings.section.about": "এপৰ বিষয়ে",
  "settings.section.about_desc": "সংস্কৰণ, সলনিৰ তালিকা আৰু উৎস",

  // ---- Settings: group headings ----
  "settings.group.messages": "বাৰ্তা",
  "settings.group.media": "মিডিয়া",
  "settings.group.reset": "ৰিছেট",
  "settings.group.always_on": "সদায় অন",
  "settings.group.lock": "এপ লক",
  "settings.group.notifications": "জাননী",
  "settings.group.blocked": "অৱৰোধ কৰা",
  "settings.group.internet": "ইণ্টাৰনেট",
  "settings.group.local": "স্থানীয়",
  "settings.group.transports": "সংযোগৰ মাধ্যম",
  "settings.group.nearby": "ওচৰত",
  "settings.group.sync": "ছিংক",
  "settings.group.theme": "থীম",
  "settings.group.language": "ভাষা",

  // ---- Settings: general ----
  "settings.general.undo": "পঠিওৱা বাতিল",
  "settings.general.undo_a11y": "পঠিওৱা বাতিল: {value}",
  "settings.general.quality_a11y": "আপল'ডৰ মান ছেট কৰক: {value}",
  "settings.general.undo_desc":
    "পঠিওৱা বাৰ্তা অলপ সময় ধৰি ৰাখে, যাতে সি ওলাই যোৱাৰ আগতে আপুনি ঘূৰাই ল'ব পাৰে",
  "settings.general.undo_off_desc": "লগে লগে পঠিয়াওক, বাতিলৰ সুযোগ নাই",
  "settings.general.undo_2": "2 ছেকেণ্ড",
  "settings.general.undo_2_desc": "ঘূৰাই ল'বলৈ এটা চমু সুযোগ",
  "settings.general.undo_10": "10 ছেকেণ্ড",
  "settings.general.undo_10_desc": "আটাইতকৈ দীঘল সময়",
  "settings.general.quality": "আপল'ডৰ মান",
  "settings.general.quality_desc":
    "আপোনাৰ কেমেৰা বা গেলেৰীৰ পৰা পঠিওৱা ফট'ত প্ৰযোজ্য। যিকোনো ক্ষেত্ৰতে প্ৰতিখন ফট' মেশ্বৰ উপযোগী কৰি লোৱা হয়।",
  "settings.general.quality_low": "কম",
  "settings.general.quality_low_desc": "আটাইতকৈ সৰু ফট', আটাইতকৈ সোনকালে যায়",
  "settings.general.quality_medium": "মধ্যম",
  "settings.general.quality_medium_desc": "বিৱৰণ আৰু গতিৰ মাজত ভাৰসাম্য",
  "settings.general.quality_high": "উচ্চ",
  "settings.general.quality_high_desc": "আটাইতকৈ বেছি বিৱৰণ ৰাখে",
  "settings.general.show_media": "মিডিয়া স্বয়ংক্ৰিয়ভাৱে দেখুৱাওক",
  "settings.general.show_media_desc":
    "ফট' আৰু ভিডিঅ' চেটত দেখা দিয়ে, নহ'লে টিপিলেহে দেখা যায়",
  "settings.general.spam_filter": "স্পাম ফিল্টাৰ",
  "settings.general.spam_filter_desc":
    "অতি খৰকৈ পোষ্ট কৰা, একে কথা বাৰে বাৰে লিখা বা লিংকেৰে ভৰাই দিয়া লোকৰ ৰাজহুৱা বাৰ্তা লুকুৱাই ৰাখে। ব্যক্তিগত বাৰ্তা কেতিয়াও ফিল্টাৰ কৰা নহয়।",
  "settings.general.reset": "ছেটিং ৰিছেট কৰক",
  "settings.general.media_retention": "মিডিয়া ৰখাৰ সময়",
  "settings.general.media_retention_desc":
    "বাছনি কৰা সময়ৰ পিছত ফট', ভিডিঅ', ভইচ বাৰ্তা আৰু ফাইল মচা হয়",
  "settings.general.media_retention_sheet":
    "মিডিয়া এই ডিভাইচত কিমান দিন থাকিব বাছনি কৰক। মচা মিডিয়া পুনৰুদ্ধাৰ কৰিব নোৱাৰি।",
  "settings.general.retention_7_desc":
    "আটাইতকৈ কম চিন ৰৈ যায়। ফ'নটোৱেই যদি বিপদৰ কাৰণ, তেন্তে এইটোৱেই উত্তম।",
  "settings.general.retention_14_desc":
    "এক বা দুই সপ্তাহ নেটৱৰ্কৰ পৰা আঁতৰত থাকিলে মাজৰ বাট।",
  "settings.general.retention_30_desc":
    "কথোপকথন আটাইতকৈ বেছি দিন পঢ়িব পাৰি, আৰু ডিভাইচত আটাইতকৈ বেছি কথা থাকে।",
  "settings.general.message_retention": "অদৃশ্য হোৱা বাৰ্তা",
  "settings.general.message_retention_default": "নতুন চেটৰ বাবে ডিফ'ল্ট টাইমাৰ",
  "settings.general.message_retention_default_desc":
    "নতুন সৰাসৰি বাৰ্তাৰ বাবে, আৰু এই ফ'নত থকা ৰুম, চেনেল আৰু গোটৰ বাবে",
  "settings.general.message_retention_default_sheet":
    "নতুন সৰাসৰি বাৰ্তা এই টাইমাৰেৰে আৰম্ভ হয়, আৰু দুয়োজনৰ যিকোনো এজনে চেটত ইয়াক সলনি কৰিব পাৰে। ৰুম, চেনেল আৰু গোটে কেৱল এই ফ'নতহে ইয়াক মানি চলে, প্ৰতিটো বাৰ্তা অহাৰ সময়ৰ পৰা গণনা কৰি। স্ক্ৰীণশ্বট ৰোধ কৰিব নোৱাৰি, আৰু সৰাসৰি বাৰ্তাত আপোনালৈ পঠিওৱা পৰিশোধ আপুনি সংগ্ৰহ নকৰালৈকে থাকে।",
  "settings.general.message_retention_off_desc":
    "আপুনি চেটটো মচি নিদিয়া বা এৰি নোযোৱালৈকে বাৰ্তা থাকে",
  "settings.general.message_retention_1_desc":
    "আটাইতকৈ কম চিন ৰৈ যায়, ফ'নটোৱেই যদি বিপদৰ কাৰণ",
  "settings.general.message_retention_7_desc":
    "চাই ল'বলৈ এক সপ্তাহ, তাৰ পিছত নাইকিয়া",
  "settings.general.message_retention_30_desc":
    "কথোপকথন আটাইতকৈ বেছি দিন পঢ়িব পাৰি",
  "settings.general.message_retention_confirm_title": "পুৰণি বাৰ্তা মচিবনে?",
  "settings.general.message_retention_confirm_1":
    "ৰুম, চেনেল, গোট আৰু ঠাইৰ চেনেলৰ পৰা আৰম্ভ কৰা চেটত থকা 1 দিনতকৈ পুৰণি বাৰ্তা সিহঁতৰ মিডিয়াৰ সৈতে এতিয়াই এই ফ'নৰ পৰা মচা হ'ব। আন সৰাসৰি বাৰ্তাই নিজৰ টাইমাৰ ৰাখে। ইয়াক ঘূৰাই আনিব নোৱাৰি।",
  "settings.general.message_retention_confirm_7":
    "ৰুম, চেনেল, গোট আৰু ঠাইৰ চেনেলৰ পৰা আৰম্ভ কৰা চেটত থকা 7 দিনতকৈ পুৰণি বাৰ্তা সিহঁতৰ মিডিয়াৰ সৈতে এতিয়াই এই ফ'নৰ পৰা মচা হ'ব। আন সৰাসৰি বাৰ্তাই নিজৰ টাইমাৰ ৰাখে। ইয়াক ঘূৰাই আনিব নোৱাৰি।",
  "settings.general.message_retention_confirm_30":
    "ৰুম, চেনেল, গোট আৰু ঠাইৰ চেনেলৰ পৰা আৰম্ভ কৰা চেটত থকা 30 দিনতকৈ পুৰণি বাৰ্তা সিহঁতৰ মিডিয়াৰ সৈতে এতিয়াই এই ফ'নৰ পৰা মচা হ'ব। আন সৰাসৰি বাৰ্তাই নিজৰ টাইমাৰ ৰাখে। ইয়াক ঘূৰাই আনিব নোৱাৰি।",
  "settings.general.reset_desc":
    "পছন্দসমূহ ডিফ'ল্টলৈ ঘূৰাই নিয়ে, আপোনাৰ পৰিচয়, বাৰ্তা, সম্পৰ্ক আৰু ৱালেট একো নুচুৱাকৈ",
  "settings.general.reset_title": "ছেটিং ৰিছেট কৰিবনে?",
  "settings.general.reset_body":
    "পছন্দসমূহ ডিফ'ল্টলৈ ঘূৰি যায়, ৰূপ, ভাষা, জাননী, পঠিওৱা বাতিল আৰু সংযোগ (গেটৱে, দলং, ৰিলে) সমেত। এপ লক, বাৰ্তা আৰু মিডিয়া কিমান দিন ৰখা হয়, ইণ্টাৰনেটৰ চুইচ, Tor আৰু ইয়াৰ ব্ৰিজ, আৰু আপোনাৰ স্থিতি যেনেকৈ আছে তেনেকৈয়ে থাকে। আপোনাৰ পৰিচয়, বাৰ্তা, সম্পৰ্ক আৰু ৱালেট একো নুচুৱাকৈ থাকে।",
  "settings.general.reset_confirm": "ৰিছেট কৰক",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ফৰৱাৰ্ড ছিক্ৰেচি",
  "settings.security.forward_secrecy_desc":
    "সৰাসৰি বাৰ্তাৰ বাবে Double Ratchet সদায় অন থাকে",
  "settings.security.signed_packets": "স্বাক্ষৰিত পেকেট",
  "settings.security.signed_packets_desc":
    "প্ৰতিটো পেকেট Ed25519 স্বাক্ষৰেৰে স্বাক্ষৰিত",
  "settings.security.hide_previews": "জাননীৰ প্ৰিভিউ লুকুৱাওক",
  "settings.security.hide_previews_desc":
    "প্ৰেৰক আৰু বাৰ্তা আপোনাৰ লক স্ক্ৰীণত দেখুৱাব নিদিয়ে, যিয়ে আনলক নকৰাকৈয়ে সেইবোৰ দেখুৱায়",
  "settings.security.ring_alerts": "ঘণ্টিৰ সতৰ্কবাণী",
  "settings.security.ring_alerts_desc":
    "ঘণ্টিৰ মূল চুইচ। অফ থাকিলে, আপুনি বেলেগ বেলেগ সম্পৰ্কক যিয়েই অনুমতি নিদিয়ক কিয়, সকলো ঘণ্টি একেলগে অস্বীকাৰ কৰা হয়।",
  "settings.security.background_notice": "বেকগ্ৰাউণ্ড জাননী",
  "settings.security.background_notice_desc":
    "ইয়াক নিমাত কৰক বা লুকুৱাওক। বাৰ্তাৰ সতৰ্কবাণী অন থাকে।",
  "settings.security.no_blocked": "অৱৰোধ কৰা কোনো লোক নাই",
  "settings.security.no_blocked_desc":
    "অৱৰোধ কৰা লোকে আপোনাক বাৰ্তা পঠিয়াব নোৱাৰে আৰু মেশ্ব টেবত দেখা নিদিয়ে",
  "settings.security.unblock_title": "এই লোকজনৰ অৱৰোধ আঁতৰাওক",
  "settings.security.unblock": "অৱৰোধ আঁতৰাওক",
  "settings.security.unblock_peer": "অৱৰোধ আঁতৰাওক: {name}",
  "settings.security.unblock_body":
    "{name} নামৰ লোকজনে পুনৰ আপোনাক বাৰ্তা পঠিয়াব পাৰিব আৰু ওচৰত থাকিলে মেশ্ব টেবত আকৌ দেখা দিব।",
  "settings.security.app_lock": "Airhop এপ লক কৰক",
  "settings.security.app_lock_desc":
    "Airhop খুলিবলৈ আপোনাৰ ফ'নৰ স্ক্ৰীণ লক (Face ID, ফিংগাৰপ্ৰিণ্ট বা পাছক'ড) বিচাৰে। স্ক্ৰীণ লক কেতিয়াবা আঁতৰোৱা হ'লে, আপোনাক বাহিৰত লক কৰি ৰখাৰ সলনি এইটো নিজে অফ হৈ যায়।",
  "settings.security.app_lock_auth_prompt":
    "এপ লক অন কৰিবলৈ আপুনিয়েই বুলি নিশ্চিত কৰক",
  "settings.security.app_lock_after": "স্বয়ংক্ৰিয়ভাৱে লক কৰক",
  "settings.security.app_lock_after_desc":
    "পুনৰ সোধাৰ আগতে Airhop এপ কিমান সময় বেকগ্ৰাউণ্ডত থাকিব পাৰে।",
  "settings.security.lock_immediately": "লগে লগে",
  "settings.security.lock_after_1m": "1 মিনিটৰ পিছত",
  "settings.security.lock_after_5m": "5 মিনিটৰ পিছত",
  "settings.security.lock_after_30m": "30 মিনিটৰ পিছত",
  "settings.security.app_lock_no_screen_lock": "প্ৰথমে এটা স্ক্ৰীণ লক ছেট কৰক",
  "settings.security.app_lock_no_screen_lock_body":
    "এপ লকে আপোনাৰ ফ'নৰ নিজৰ স্ক্ৰীণ লকেৰে Airhop খোলে, আৰু এই ফ'নত কোনো স্ক্ৰীণ লক নাই। ফ'নৰ ছেটিঙত এটা পাছক'ড, PIN বা পেটাৰ্ণ যোগ কৰক, তাৰ পিছত এইটো অন কৰক।",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ইণ্টাৰনেটৰ বিকল্প",
  "settings.network.internet_desc":
    "মেশ্বৰ লোক পৰিসৰৰ বাহিৰত থাকিলে Nostr ৰিলেৰ জৰিয়তে অব্যাহত ৰাখক",
  "settings.network.internet_off_title": "ইণ্টাৰনেট অফ কৰিবনে?",
  "settings.network.internet_off_body":
    "Airhop এপ কেৱল ব্লুটুথত চলিব। ই কোনো Nostr ৰিলেৰ সৈতে যোগাযোগ বন্ধ কৰে, আৰু ইণ্টাৰনেট পুনৰ অন নকৰালৈকে Tor নেটৱৰ্ক, ইণ্টাৰনেট গেটৱে আৰু মেশ্ব দলং ৰৈ থাকে। ওচৰৰ ব্লুটুথ চেট চলি থাকে।",
  "settings.network.turn_off": "অফ কৰক",
  "settings.network.discovery": "জিঅ'-ৰিলে বিচাৰি উলিওৱা",
  "settings.network.discovery_desc":
    "300+ বিতৰিত ৰিলেৰ পৰা এটা অৱস্থান খণ্ডৰ বাবে আটাইতকৈ ওচৰৰ ৰিলে স্বয়ংক্ৰিয়ভাৱে বাছনি কৰে",
  "settings.network.discovery_needs_relay": "প্ৰথমে এটা নিজৰ ৰিলে যোগ কৰক",
  "settings.network.discovery_needs_relay_body":
    "স্বয়ংক্ৰিয়ভাৱে বিচাৰি উলিওৱাৰ ফলতহে Airhop এপে আটাইতকৈ ওচৰৰ ৰিলে ব্যৱহাৰ কৰে। আপুনি তলত নিজৰ ৰিলে পিন কৰাৰ পিছতহে ইয়াক অফ কৰাটো যুক্তিসংগত, গতিকে প্ৰথমে অন্ততঃ এটা যোগ কৰক।",
  "settings.network.custom_only_title": "কেৱল নিজৰ ৰিলে ব্যৱহাৰ কৰিবনে?",
  "settings.network.custom_only_body":
    "ঠাইৰ চেনেল আৰু মেশ্ব দলঙে আটাইতকৈ ওচৰৰ ৰিলে স্বয়ংক্ৰিয়ভাৱে বাছনি কৰা বন্ধ কৰিব আৰু কেৱল আপুনি যোগ কৰা ৰিলেহে ব্যৱহাৰ কৰিব। ইয়াৰ ফলত পৰিসৰ কমিব পাৰে, আৰু আপুনি bitchat এপৰ ব্যৱহাৰকাৰীক লগ পোৱা বন্ধ হ'ব পাৰে, যিসকল আটাইতকৈ ওচৰৰ ৰিলেত গোট খায়।",
  "settings.network.custom": "নিজৰ ৰিলে",
  "settings.network.custom_desc":
    "ঠাইৰ চেনেল আৰু মেশ্ব দলঙৰ বাবে নিজৰ ৰিলে যোগ কৰক",
  "settings.network.dm_relays": "বাৰ্তাৰ ৰিলে",
  "settings.network.dm_relays_desc":
    "সৰাসৰি বাৰ্তা আৰু ব্যক্তিগত চেনেলে সদায় এইবোৰ ব্যৱহাৰ কৰে। নিজৰ ৰিলেয়ে এইবোৰ সলনি নকৰে।",
  "settings.network.discovery_back_on": "জিঅ'-ৰিলে বিচাৰি উলিওৱা পুনৰ অন",
  "settings.network.discovery_back_on_body":
    "সেইটোৱেই আপোনাৰ শেষ নিজৰ ৰিলে আছিল। ঠাইৰ চেনেলক প্ৰকাশ কৰিবলৈ কোনো ঠাই লাগে, গতিকে Airhop এপে পুনৰ আটাইতকৈ ওচৰৰ ৰিলে স্বয়ংক্ৰিয়ভাৱে বাছনি কৰিছে।",
  "settings.network.add_relay": "ৰিলে যোগ কৰক",
  "settings.network.remove_relay": "আঁতৰাওক: {url}",
  "settings.network.add_short": "যোগ কৰক",
  "settings.network.relay_duplicate": "সেই ৰিলেটো আপোনাৰ তালিকাত আগৰে পৰা আছে।",
  "settings.network.relay_invalid":
    "এটা বৈধ ৰিলে হ'ষ্ট দিয়ক, যেনে relay.example.com। ৰিলেটোৱে ডিফ'ল্ট প'ৰ্ট ব্যৱহাৰ নকৰিলেহে প'ৰ্ট লাগে। IP ঠিকনা আৰু স্থানীয় নাম অনুমোদিত নহয়।",
  "settings.network.lan": "স্থানীয় নেটৱৰ্ক",
  "settings.network.lan_desc":
    "একেটা ৱাই-ফাইত থকা লোকৰ সৈতে যোগাযোগ কৰক, iPhone আৰু Android ফ'নৰ মাজতো। নেটৱৰ্কৰ আন ডিভাইচে দেখিব পাৰে যে আপুনি Airhop এপ চলাই আছে।",
  "settings.network.lan_searching": "এই নেটৱৰ্কত কোনো Airhop ডিভাইচ নাই",
  "settings.network.lan_active": "এই নেটৱৰ্কত সংযোগ হৈছে",
  "settings.network.lan_unavailable": "কোনো ৱাই-ফাই নেটৱৰ্কত নাই",
  "settings.network.lan_permission":
    "Airhop এপৰ বাবে স্থানীয় নেটৱৰ্কৰ অনুমতি অফ আছে",
  "settings.network.lan_unsupported": "এই ডিভাইচত উপলব্ধ নহয়",
  "settings.network.lan_foreground":
    "Airhop এপ বেকগ্ৰাউণ্ডত থাকিলে ৰৈ যায়। ব্লুটুথ চলি থাকে।",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "একেটা প্লেটফৰ্মৰ দুটা ফ'নৰ মাজত ফট' আৰু ফাইল দ্ৰুতভাৱে স্থানান্তৰ। যিকোনো ক্ষেত্ৰতে ব্লুটুথে সকলো কঢ়িয়াই নিয়ে।",
  "settings.network.wifi_unstable":
    "ৰখোৱা হৈছে। ই এই ফ'নত ৱাই-ফাই বাৰে বাৰে ব্যাহত কৰি আছিল। পুনৰ চেষ্টা কৰিবলৈ ইয়াক অফ কৰি আকৌ অন কৰক।",
  "settings.network.wifi_pair": "পেয়াৰ কৰা",
  "settings.network.wifi_paired": "পেয়াৰ কৰা ডিভাইচ",
  "settings.network.wifi_pair_find": "এটা ডিভাইচ বিচাৰক",
  "settings.network.wifi_pair_find_desc":
    "নিজকে দেখুৱাই থকা ওচৰৰ এটা iPhone বিচাৰক। দুয়োটা ফ'নত iOS 26 বা তাতকৈ নতুন সংস্কৰণ লাগে।",
  "settings.network.wifi_pair_show": "এই iPhone দেখুৱাওক",
  "settings.network.wifi_pair_show_desc":
    "ওচৰৰ এটা iPhone ফ'নক এইটো বিচাৰি পাবলৈ দিয়ক। আপোনালোকৰ এজনে বিচাৰে, আনজনে দেখুৱায়, একে সময়তে।",
  "settings.network.wifi_pair_find_action": "ওচৰৰ এটা iPhone বাছনি কৰক",
  "settings.network.wifi_pair_show_action": "এই iPhone বিচাৰি পোৱাকৈ ৰাখক",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware এতিয়া উপলব্ধ নহয়",
  "settings.network.wifi_pair_forget": "ছেটিং এপত এটা পেয়াৰিং আঁতৰাওক",
  "settings.network.bitchat": "bitchat এপৰ সৈতে সামঞ্জস্য",
  "settings.network.bitchat_desc":
    "bitchat এপৰ দৰে একেটা BLE মেশ্ব, সম্পূৰ্ণৰূপে আন্তঃসংযোগী। এইটো সদায় অন থাকে, আৰু অক্ষম কৰিব নোৱাৰি।",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "বেকগ্ৰাউণ্ডত চলাওক",
  "settings.conn.background_desc": "Airhop এপ বন্ধ থাকিলেও মেশ্ব চলাই ৰাখক",
  "settings.conn.background_on_title": "মেশ্ব চলাই ৰাখিবনে?",
  "settings.conn.background_on_body":
    "Airhop এপ বন্ধ থাকিলেও ই বাৰ্তা আগবঢ়াই দিয়া আৰু লাভ কৰা অব্যাহত ৰাখে, যাতে আপুনি আঁতৰত থাকোঁতে বাৰ্তা আহে। এনে কৰি থাকোঁতে Android ছিষ্টেমে এটা চলিত জাননী দেখুৱায়।",
  "settings.conn.background_off_title": "Airhop বন্ধ হ'লে মেশ্ব বন্ধ কৰিবনে?",
  "settings.conn.background_off_body":
    "Airhop এপ খোলা থাকিলেহে বাৰ্তা আহিব, আৰু এই ফ'নে ওচৰৰ লোকৰ বাবে বাৰ্তা আগবঢ়াই দিয়া বন্ধ কৰে। চলিত জাননীটো আঁতৰি যায়।",
  "settings.conn.autostart": "স্বয়ংক্ৰিয়ভাৱে আৰম্ভ কৰক",
  "settings.conn.autostart_desc":
    "আপোনাৰ ফ'ন পুনৰ আৰম্ভ হোৱাৰ পিছত মেশ্ব পুনৰ আৰম্ভ কৰক",
  "settings.conn.autostart_on_title": "পুনৰাৰম্ভৰ পিছত Airhop আৰম্ভ কৰিবনে?",
  "settings.conn.autostart_on_body":
    "পৰৱৰ্তী বাৰ আপোনাৰ ফ'ন পুনৰ আৰম্ভ হ'লে Airhop এপ নিজে আৰম্ভ হয় আৰু মেশ্বত পুনৰ যোগ হয়, সেয়া নোহোৱালৈকে কোনো জাননী নাথাকে। কিছুমান ফ'ন নিৰ্মাতাই এইটো অৱৰোধ কৰে, যদিহে আপুনি তেওঁলোকৰ নিজৰ বেটাৰী ছেটিঙতো অনুমতি নিদিয়ে।",
  "settings.conn.autostart_off_title": "পুনৰাৰম্ভৰ পিছত আৰম্ভ হোৱা বন্ধ কৰিবনে?",
  "settings.conn.autostart_off_body":
    "আপোনাৰ ফ'ন পুনৰ আৰম্ভ হোৱাৰ পিছত, আপুনি নিজে নোখোলালৈকে Airhop এপ বন্ধ হৈ থাকে।",
  "settings.conn.live_voice": "লাইভ কণ্ঠ",
  "settings.conn.live_voice_desc": "ৱাকি-টকিৰ দৰে ওচৰৰ লোকৰ সৈতে কথা পাতক",
  "settings.conn.live_voice_on_title": "লাইভ কণ্ঠ অন কৰিবনে?",
  "settings.conn.live_voice_on_body":
    "মাইক টিপি ধৰি থাকিলে আপুনি কথা কোৱাৰ লগে লগে আপোনাৰ কণ্ঠ ব্লুটুথৰ পৰিসৰৰ ভিতৰত থকা সকলোলৈ যায়, আৰু তেওঁলোকৰ কণ্ঠ আপোনাৰ ফ'নত বাজে। আপুনি এৰি দিলে, একেটা অডিঅ' এটা ভইচ বাৰ্তা হিচাপেও পঠিওৱা হয়।",
  "settings.conn.live_voice_off_title": "লাইভ কণ্ঠ অফ কৰিবনে?",
  "settings.conn.live_voice_off_body":
    "আপুনি আৰু লাইভ কথা পাতিব নোৱাৰিব, আৰু আনৰ লাইভ কণ্ঠ নাবাজে। ই তথাপি ভইচ বাৰ্তা হিচাপে আহে।",
  "settings.conn.live_video": "লাইভ ভিডিঅ'",
  "settings.conn.live_video_desc":
    "ওচৰৰ লোকলৈ আপোনাৰ কেমেৰা ষ্ট্ৰীম কৰক, আৰু তেওঁলোকৰটো চাওক",
  "settings.conn.live_video_on_title": "লাইভ ভিডিঅ' অন কৰিবনে?",
  "settings.conn.live_video_on_body":
    "আপুনি কেমেৰাৰ পৰা ব্লুটুথৰ পৰিসৰৰ ভিতৰত থকা লোকলৈ লাইভ কৰিব পাৰে, আৰু তেওঁলোকৰ ষ্ট্ৰীম আপোনাৰ চেটত দেখা যায় আৰু এই ফ'নত ৰেকৰ্ড হয়।",
  "settings.conn.live_video_off_title": "লাইভ ভিডিঅ' অফ কৰিবনে?",
  "settings.conn.live_video_off_body":
    "আপুনি আৰু লাইভ কৰিব নোৱাৰিব, আৰু আনৰ ষ্ট্ৰীম দেখুওৱা বা ৰেকৰ্ড কৰা নহয়। চুটি ষ্ট্ৰীম এটা তথাপি সাধাৰণ ভিডিঅ' হিচাপে আহে।",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor ৰাউটিং",
  "settings.conn.tor_desc":
    "অতিৰিক্ত গোপনীয়তাৰ বাবে Nostr ট্ৰেফিক Tor নেটৱৰ্কৰ জৰিয়তে পঠিয়াওক",
  "settings.conn.tor_on_title": "Nostr ট্ৰেফিক Tor নেটৱৰ্কৰ জৰিয়তে পঠিয়াবনে?",
  "settings.conn.tor_on_body":
    "Nostr ৰিলেয়ে আপোনাৰ IP ঠিকনা দেখা বন্ধ কৰে। সংযোগ হ'বলৈ বেছি সময় লাগে আৰু বাৰ্তা লাহে লাহে আহে। ব্লুটুথত কোনো প্ৰভাৱ নপৰে।",
  "settings.conn.tor_off_title": "Tor ৰাউটিং অফ কৰিবনে?",
  "settings.conn.tor_off_body":
    "Nostr ট্ৰেফিক আপোনাৰ সাধাৰণ সংযোগেৰে ঘূৰি যায়, গতিকে ৰিলেয়ে পুনৰ আপোনাৰ IP ঠিকনা দেখে। যিকোনো ক্ষেত্ৰতে ব্লুটুথত কোনো প্ৰভাৱ নপৰে।",
  "settings.conn.tor_unavailable": "এই বিল্ডত Tor ৰাউটিং উপলব্ধ নহয়।",
  "settings.conn.tor_timeout":
    "Tor নেটৱৰ্কৰ সৈতে এতিয়াও সংযোগ হোৱা নাই। ই অন থাকে আৰু চেষ্টা কৰি থাকে; কেতিয়া ৰাউটিং কৰিছে, বা এই নেটৱৰ্কে ইয়াক অৱৰোধ কৰিছে নেকি, মেশ্ব টেবে জনাব।",
  "settings.conn.tor_failed": "Tor আৰম্ভ কৰিব পৰা নগ'ল। অলপ পিছত পুনৰ চেষ্টা কৰক।",
  "settings.conn.tor_bad_bridges":
    "Tor নেটৱৰ্কে এই ব্ৰিজ লাইনবোৰ ব্যৱহাৰ কৰিব নোৱাৰিলে। সেইবোৰ পৰীক্ষা কৰক, বা আন এটা সংযোগ বাছনি কৰক।",
  "settings.conn.tor_port_busy":
    "Tor নেটৱৰ্কৰ বাবে লগা প'ৰ্টটো আন এটা এপে ব্যৱহাৰ কৰি আছে, প্ৰায়ে Tor চলোৱা আন এটা এপ। সেইটো বন্ধ কৰক, তাৰ পিছত পুনৰ চেষ্টা কৰক।",
  "settings.tor.status": "Tor স্থিতি",
  "settings.tor.connection": "সংযোগ",
  "settings.tor.mode_off": "সৰাসৰি",
  "settings.tor.mode_off_desc":
    "পোনপটীয়াকৈ Tor নেটৱৰ্কৰ সৈতে সংযোগ কৰে। আটাইতকৈ দ্ৰুত, কিন্তু এই নেটৱৰ্কৰ ওপৰত চকু ৰখা যিকোনোৱে দেখিব পাৰে যে আপুনি Tor ব্যৱহাৰ কৰে।",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "আপুনি Tor ব্যৱহাৰ কৰা কথাটো লুকুৱাই ৰাখে, আৰু ব্ৰিজ অৱৰোধ কৰা ঠাইতো চলি থাকে। সংযোগ হ'বলৈ আটাইতকৈ লেহেম।",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "আপুনি Tor ব্যৱহাৰ কৰা কথাটো লুকুৱাই ৰাখে। Snowflake পদ্ধতিতকৈ দ্ৰুত, কিন্তু এই ব্ৰিজবোৰ ৰাজহুৱা আৰু কিছুমান নেটৱৰ্কে সেইবোৰ অৱৰোধ কৰে।",
  "settings.tor.mode_custom": "নিজৰ ব্ৰিজ",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org ৱেবছাইটৰ পৰা obfs4 বা WebTunnel ব্ৰিজ লাইন ব্যৱহাৰ কৰক। আনবোৰ বিফল হ'লে এইটো চেষ্টা কৰক।",
  "settings.tor.custom_placeholder": "প্ৰতি শাৰীত এটাকৈ ব্ৰিজ লাইন পেষ্ট কৰক",
  "settings.tor.custom_apply_hint": "সংযোগ কৰিবলৈ বাকচৰ বাহিৰত টিপক।",
  "settings.tor.custom_empty": "প্ৰথমে অন্ততঃ এটা ব্ৰিজ লাইন যোগ কৰক।",
  "settings.tor.recovered":
    "যোৱাবাৰ Tor আৰম্ভ হোৱা শেষ নহ'ল, গতিকে ইণ্টাৰনেট ট্ৰেফিক ৰখোৱা আছে। পুনৰ চেষ্টা কৰক, বা Tor নোহোৱাকৈ অনলাইন হ'বলৈ Tor অফ কৰক।",
  "settings.tor.retry": "পুনৰ চেষ্টা কৰক",
  "settings.conn.mint_clearnet": "টাকশালৰ ট্ৰেফিক সাধাৰণ ইণ্টাৰনেটেৰে যাবলৈ দিয়ক",
  "settings.conn.mint_clearnet_desc":
    "iOS ছিষ্টেমত Tor নেটৱৰ্কে কেৱল Nostr ট্ৰেফিক সামৰি লয়। টাকশালৰ অনুৰোধ অৱৰোধ কৰিবলৈ অফ ৰাখক; যিকোনো ক্ষেত্ৰতে মেশ্বৰ জৰিয়তে ecash চলি থাকে।",
  "settings.conn.gateway": "ইণ্টাৰনেট গেটৱে",
  "settings.conn.gateway_desc":
    "ওচৰৰ অফলাইন ফ'ন এটাক আপোনাৰ সংযোগ ধাৰলৈ দিয়ক, যাতে সি তথাপি ঠাইৰ চেনেললৈ যাব পাৰে",
  "settings.conn.gateway_on_title": "ইণ্টাৰনেট গেটৱে অন কৰিবনে?",
  "settings.conn.gateway_on_body":
    "নিজৰ সংযোগ নথকা ওচৰৰ ফ'নবোৰে আপোনাৰ সংযোগৰ জৰিয়তে ঠাইৰ চেনেলৰ বাৰ্তা পঠিয়াব আৰু লাভ কৰিব। ইয়াত আপোনাৰ মোবাইল ডেটা আৰু বেটাৰী খৰচ হয়। সেই বাৰ্তাবোৰ লেখকসকলৰ স্বাক্ষৰিত ৰাজহুৱা পোষ্ট, গতিকে যি পাৰ হৈ যায় সেয়া আপুনি পঢ়িব পাৰে কিন্তু সলনি কৰিব নোৱাৰে।",
  "settings.conn.gateway_off_title": "ইণ্টাৰনেট গেটৱে অফ কৰিবনে?",
  "settings.conn.gateway_off_body":
    "ওচৰৰ অফলাইন ফ'নবোৰে আপোনাৰ সংযোগৰ জৰিয়তে ঠাইৰ চেনেললৈ যোৱা বন্ধ হয়। আপোনাৰ নিজৰ বাৰ্তাত কোনো প্ৰভাৱ নপৰে।",
  "settings.conn.bridge": "মেশ্ব দলং",
  "settings.conn.bridge_desc":
    "এই অঞ্চলৰ ৰাজহুৱা #bluetooth চেটক ইণ্টাৰনেটৰ জৰিয়তে পৰিসৰৰ বাহিৰৰ আন এটা ব্লুটুথ দলৰ সৈতে সংযোগ কৰক",
  "settings.conn.bridge_on_title": "মেশ্ব দলং অন কৰিবনে?",
  "settings.conn.bridge_on_body":
    "আপোনাৰ ৰাজহুৱা #bluetooth বাৰ্তা ইণ্টাৰনেটৰ জৰিয়তে আপোনাৰ চুবুৰিত প্ৰকাশ কৰা হ'ব, যাতে ব্লুটুথৰ পৰিসৰৰ বাহিৰৰ লোকেও সেইবোৰ পঢ়িব পাৰে। আপোনাৰ ফ'নে ওচৰৰ ফ'নবোৰৰ দলঙেৰে সংযোগ কৰা বাৰ্তাও আপোনাৰ ডেটাৰে কঢ়িয়াই নিয়ে। ব্যক্তিগত বাৰ্তা কেতিয়াও দলঙেৰে পঠিওৱা নহয়, আৰু “কেৱল ওচৰত” বিকল্পই যিকোনো এটা বাৰ্তা স্থানীয় কৰি ৰাখে।",
  "settings.conn.bridge_off_title": "মেশ্ব দলং অফ কৰিবনে?",
  "settings.conn.bridge_off_body":
    "আপোনাৰ ৰাজহুৱা #bluetooth বাৰ্তা পুনৰ ব্লুটুথৰ পৰিসৰৰ ভিতৰতে থাকে, আৰু আপোনাৰ ফ'নে আনৰ বাবে দলঙেৰে সংযোগ কৰা বাৰ্তা কঢ়িয়াই নিয়া বন্ধ কৰে।",
  "settings.conn.bridge_needs_location": "মেশ্ব দলঙৰ বাবে অৱস্থান লাগে",
  "settings.conn.bridge_needs_location_desc":
    "ই অৱস্থান নিৰ্ণয়ৰ পৰা আপোনাৰ চুবুৰি বিচাৰি উলিয়ায়। দলং আৰম্ভ কৰিবলৈ অৱস্থানৰ অনুমতি দিয়ক।",
  "settings.conn.grant_location": "অৱস্থানৰ অনুমতি দিয়ক",
  "settings.conn.grant_short": "অনুমতি দিয়ক",
  "settings.conn.internet_off": "ইণ্টাৰনেট অফ আছে",
  "settings.conn.internet_off_desc":
    "Tor, দলং আৰু গেটৱে সকলোৱে ইণ্টাৰনেট ব্যৱহাৰ কৰে। সেইবোৰ ব্যৱহাৰ কৰিবলৈ নেটৱৰ্কৰ অধীনত ইণ্টাৰনেটৰ বিকল্প অন কৰক।",
  "settings.conn.turn_on": "অন কৰক",
  "settings.conn.turn_off": "অফ কৰক",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "মেশ্বৰ ট্ৰেফিক",
  "settings.storage.storage_usage": "ষ্ট'ৰেজৰ ব্যৱহাৰ",
  "settings.storage.storage_usage_desc": "বাৰ্তা, ecash আৰু কেশ্ব কৰা সংলগ্নক",
  "settings.storage.session_usage":
    "এই ছেশ্বন · পঠিওৱা হ'ল {sent}, লাভ কৰা হ'ল {received}",
  "settings.storage.cache": "কেশ্ব",
  "settings.storage.cache_desc": "সংলগ্নক: {size}",
  "settings.storage.clear_cache": "সংলগ্নকৰ কেশ্ব মচক",
  "settings.storage.clear": "মচক",
  "settings.storage.clear_title": "কেশ্ব কৰা মিডিয়া মচিবনে?",
  "settings.storage.clear_body":
    "পঠিওৱা আৰু লাভ কৰা দুয়োটাই, ফট', ভিডিঅ', ভইচ বাৰ্তা আৰু ফাইল এই ডিভাইচৰ পৰা আঁতৰোৱা হয়। সেইবোৰ পুনৰ ডাউনলোড কৰিব নোৱাৰি: সিহঁতৰ বাবলত সেই কথা লিখা থাকিব, আৰু আপুনি প্ৰেৰকক পুনৰ পঠিয়াবলৈ ক'ব পাৰে। বাৰ্তা আৰু ৱালেট একো নুচুৱাকৈ থাকে।",
  "settings.storage.cleared": "কেশ্ব মচা হ'ল",
  "settings.storage.freed": "{size} খালী কৰা হ'ল।",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "ব্লুটুথ",
  "settings.permissions.bluetooth_desc":
    "ওচৰৰ ডিভাইচ বিচাৰি উলিয়ায় আৰু সিহঁতৰ মাজত বাৰ্তা আগবঢ়াই দিয়ে। ইয়াৰ অবিহনে মেশ্বে কাম কৰিব নোৱাৰে।",
  "settings.permissions.location": "অৱস্থান",
  "settings.permissions.location_desc":
    "ওচৰৰ অঞ্চলৰ চেনেল খোলে। ইয়াৰ অবিহনে সেই চেনেলবোৰ বন্ধ হৈ থাকে আৰু ব্লুটুথ মেশ্ব সদায়ৰ দৰে চলি থাকে।",
  "settings.permissions.notifications": "জাননী",
  "settings.permissions.notifications_desc":
    "Airhop এপ স্ক্ৰীণত নাথাকিলে নতুন বাৰ্তাৰ সতৰ্কবাণী লাভ কৰক। ইয়াৰ অবিহনে, আপুনি Airhop খুলিলেহে সেইবোৰ দেখা পায়।",
  "settings.permissions.camera": "কেমেৰা",
  "settings.permissions.camera_desc":
    "QR ক'ড স্কেন কৰক আৰু পঠিয়াবলৈ ফট' বা ভিডিঅ' লওক। ইয়াৰ অবিহনেও আপুনি গেলেৰীৰ পৰা মিডিয়া শ্বেয়াৰ কৰিব পাৰে।",
  "settings.permissions.photos": "ফট'",
  "settings.permissions.photos_desc":
    "গেলেৰীৰ পৰা ফট' পঠিয়াওক আৰু লাভ কৰা মিডিয়া ছেভ কৰক। ইয়াৰ অবিহনেও আপুনি কেমেৰাৰে নতুন ফট' তুলি পঠিয়াব পাৰে।",
  "settings.permissions.microphone": "মাইক্ৰ'ফ'ন",
  "settings.permissions.microphone_desc":
    "ভইচ বাৰ্তা ৰেকৰ্ড কৰি পঠিয়াওক বা লাইভ কণ্ঠ ব্যৱহাৰ কৰক। ইয়াৰ অবিহনে ভইচ বাৰ্তা আৰু লাইভ কণ্ঠই কাম নকৰে।",
  "settings.permissions.allow": "এই অনুমতি দিয়ক",
  "settings.permissions.open_settings":
    "এই অনুমতি সলনি কৰিবলৈ ছিষ্টেমৰ ছেটিং খোলক",
  "settings.permissions.system": "ছিষ্টেম",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "ব্লুটুথ সংযোগ",
  "settings.diag.ble_links_desc": "এই ফ'নটোৰ সৈতে পোনপটীয়াকৈ সংযুক্ত ডিভাইচ",
  "settings.diag.lan": "স্থানীয় নেটৱৰ্ক",
  "settings.diag.lan_desc": "একেটা ৱাই-ফাই নেটৱৰ্কত থকা ফ'ন",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "ৰাউটাৰ নোহোৱাকৈ ফ'নৰ পৰা ফ'নলৈ",
  "settings.diag.wifi_active": "চলি আছে",
  "settings.diag.wifi_unsupported": "এই ডিভাইচত সমৰ্থিত নহয়",
  "settings.diag.wifi_permission": "এটা অনুমতিয়ে অৱৰোধ কৰিছে",
  "settings.diag.wifi_unavailable": "এতিয়া উপলব্ধ নহয়",
  "settings.diag.wifi_unpaired": "একো পেয়াৰ কৰা নাই",
  "settings.diag.wifi_unknown": "ৰেডিঅ'ৰ বাবে অপেক্ষা কৰি আছে",
  "settings.diag.relays": "Nostr ৰিলে",
  "settings.diag.relays_desc":
    "ঠাইৰ চেনেল আৰু ইণ্টাৰনেটেৰে যোগাযোগৰ বাবে ব্যৱহাৰ কৰা হয়",
  "settings.diag.connected": "সংযুক্ত",
  "settings.diag.disconnected": "সংযুক্ত নহয়",
  "settings.diag.peer_direct": "পোনপটীয়া সংযোগ",
  "settings.diag.peer_relayed": "আন এটা ডিভাইচৰ জৰিয়তে পোৱা",
  "settings.diag.peer_relay_direct": "ৰেডিঅ' ন'ড · পোনপটীয়া সংযোগ",
  "settings.diag.peer_relay_relayed": "ৰেডিঅ' ন'ড · আন এটা ডিভাইচৰ জৰিয়তে পোৱা",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "সংকেতৰ কোনো মাপ নাই",
  "settings.diag.no_peers": "পৰিসৰৰ ভিতৰত কোনো নাই",
  "settings.diag.gcs_size": "ফিল্টাৰৰ আকাৰ",
  "settings.diag.gcs_size_desc": "ৰেডিঅ'ৰে পঠিওৱা আটাইতকৈ ডাঙৰ ছিংক ফিল্টাৰ",
  "settings.diag.fpr": "ভুৱা পজিটিভৰ হাৰ",
  "settings.diag.fpr_desc":
    "এই ডিভাইচত নথকা পেকেট এটা আছে বুলি ফিল্টাৰে কিমান সঘনাই দাবী কৰে",
  "settings.diag.footnote":
    "ইয়াৰ একো সলনি কৰিব নোৱাৰি। Airhop এপ bitchat এপৰ সৈতে সামঞ্জস্যপূৰ্ণ হৈ থাকিবলৈ এই মানবোৰ নিৰ্দিষ্ট কৰা হৈছে।",
  "settings.diag.share": "কাৰিকৰী তথ্য শ্বেয়াৰ কৰক",
  "settings.diag.share_desc":
    "বাগ ৰিপ'ৰ্টৰ বাবে সংযোগৰ মাধ্যম আৰু ছেটিঙৰ বিৱৰণ। বাৰ্তা, নাম আৰু কী বাদ দিয়া হয়।",
  "settings.diag.share_fallback":
    "শ্বেয়াৰিং খুলিব পৰা নগ'ল। ইয়াৰ সলনি ৰিপ'ৰ্ট কপি কৰা হ'ল।",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ৰূপ ছেট কৰক: {value}",
  "settings.theme.light": "পোহৰ",
  "settings.theme.light_desc": "সদায় পোহৰ ৰঙৰ সংমিশ্ৰণ ব্যৱহাৰ কৰক",
  "settings.theme.dark": "আন্ধাৰ",
  "settings.theme.dark_desc": "সদায় আন্ধাৰ ৰঙৰ সংমিশ্ৰণ ব্যৱহাৰ কৰক",
  "settings.language.en": "ইংৰাজী",
  "settings.language.am": "আমহাৰিক",
  "settings.language.ar": "আৰবী",
  "settings.language.as": "অসমীয়া",
  "settings.language.bn": "বাংলা",
  "settings.language.my": "বাৰ্মীজ",
  "settings.language.zh_hans": "চীনা (সৰলীকৃত)",
  "settings.language.zh_hant": "চীনা (পৰম্পৰাগত)",
  "settings.language.nl": "ডাচ",
  "settings.language.fil": "ফিলিপিনো",
  "settings.language.fr": "ফৰাচী",
  "settings.language.ka": "জৰ্জিয়ান",
  "settings.language.de": "জাৰ্মান",
  "settings.language.el": "গ্ৰীক",
  "settings.language.gu": "গুজৰাটী",
  "settings.language.ht": "হেইটিয়ান ক্ৰিয়ল",
  "settings.language.ha": "হাউছা",
  "settings.language.hi": "হিন্দী",
  "settings.language.id": "ইণ্ডোনেচিয়ান",
  "settings.language.it": "ইটালিয়ান",
  "settings.language.ja": "জাপানী",
  "settings.language.kn": "কানাড়া",
  "settings.language.km": "খমেৰ",
  "settings.language.ko": "কোৰিয়ান",
  "settings.language.ku": "কুৰ্ডিচ (কুৰমানজী)",
  "settings.language.ckb": "কুৰ্ডিচ (ছোৰানী)",
  "settings.language.lo": "লাও",
  "settings.language.mg": "মালাগাছী",
  "settings.language.ms": "মালয়",
  "settings.language.ml": "মালায়ালম",
  "settings.language.mr": "মাৰাঠী",
  "settings.language.ne": "নেপালী",
  "settings.language.or": "ওড়িয়া",
  "settings.language.om": "ওৰোমো",
  "settings.language.ps": "পুস্ত",
  "settings.language.fa": "ফাৰ্ছী",
  "settings.language.pl": "প'লিচ",
  "settings.language.pt_br": "পৰ্তুগীজ (ব্ৰাজিল)",
  "settings.language.pt_pt": "পৰ্তুগীজ (পৰ্তুগাল)",
  "settings.language.pa": "পাঞ্জাবী",
  "settings.language.ru": "ৰাছিয়ান",
  "settings.language.si": "সিংহলা",
  "settings.language.so": "ছোমালি",
  "settings.language.es": "স্পেনিচ",
  "settings.language.sw": "স্বাহিলি",
  "settings.language.sv": "ছুইডিচ",
  "settings.language.ta": "তামিল",
  "settings.language.te": "তেলুগু",
  "settings.language.th": "থাই",
  "settings.language.ti": "টিগৰিনিয়া",
  "settings.language.tr": "তুৰ্কী",
  "settings.language.uk": "ইউক্ৰেইনীয়",
  "settings.language.ur": "উৰ্দু",
  "settings.language.vi": "ভিয়েটনামী",
  "settings.language.pseudo": "ছিউড'লোকেল",
  "settings.language.soon": "সোনকালে আহিব",
  "settings.language.soon_a11y": "{value}, সোনকালে আহিব",
  "settings.language.set_a11y": "ভাষা ছেট কৰক: {value}",
  "settings.language.pending": "পৰৱৰ্তী বাৰ খোলোঁতে",
  "settings.language.pending_a11y":
    "{value}, পৰৱৰ্তী বাৰ Airhop এপ খোলোঁতে প্ৰযোজ্য হ'ব",
  "settings.language.phone": "ফ'নৰ ভাষা",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "এতিয়াই পুনৰ খোলক",
  "settings.language.rtl_title": "শেষ কৰিবলৈ Airhop এপ পুনৰ খোলক",
  "settings.language.rtl_body":
    "{value} ভাষালৈ সলনি কৰিলে পঢ়াৰ দিশ সলনি হয়, আৰু Airhop এপে কেৱল আৰম্ভ হওঁতেহে দিশ সলনি কৰিব পাৰে। সলনি কৰা শেষ কৰিবলৈ ইয়াক বন্ধ কৰি পুনৰ খোলক। একো হেৰুৱা নাযায়, আৰু আপুনি পুনৰ নোখোলালৈকে আপোনাৰ মেশ্ব সংযুক্ত হৈ থাকে।",

  // ---- Settings: profile and identity ----
  "settings.status.online": "অনলাইন",
  "settings.status.online_desc":
    "বিচাৰি পোৱা যায়, নিজকে জনাই আছে আৰু স্কেন কৰি আছে",
  "settings.status.away": "আঁতৰত",
  "settings.status.away_desc": "মেশ্ব ৰখোৱা হৈছে, স্কেন বা নিজকে জনোৱা হোৱা নাই",
  "settings.status.invisible": "অদৃশ্য",
  "settings.status.invisible_desc":
    "ব্লুটুথত নিজকে জনোৱা নহয়, কিন্তু ব্লুটুথ বা ৱাই-ফাইৰে সংযুক্ত হোৱা ফ'নে তথাপি আপোনাক দেখে",
  "settings.status.title": "স্থিতি",
  "settings.status.set_a11y": "স্থিতি ছেট কৰক: {value}",
  "settings.status.edit": "স্থিতি সম্পাদনা কৰক",
  "settings.status.desc": "মেশ্বত আপুনি কিমান দৃশ্যমান হ'ব বাছনি কৰক।",
  "settings.transfer.identity": "পৰিচয় আৰু কী",
  "settings.transfer.identity_desc":
    "আপোনাৰ পিয়েৰ ID, ব্যৱহাৰকাৰীৰ নাম আৰু সম্পৰ্ক",
  "settings.transfer.chats": "চেট আৰু ইতিহাস",
  "settings.transfer.chats_desc": "কথোপকথন, গোট আৰু আপুনি যোগদান কৰা চেনেল",
  "settings.transfer.chats_without": "আপোনাৰ ৰুম আৰু গোট, সিহঁতৰ বাৰ্তা অবিহনে",
  "settings.transfer.wallet": "ৱালেটৰ বেলেঞ্চ",
  "settings.transfer.wallet_desc": "ecash আৰু লেনদেনৰ ইতিহাস",
  "settings.transfer.title": "নতুন ফ'নলৈ স্থানান্তৰ",
  "settings.transfer.desc": "আপোনাৰ পৰিচয়, চেট আৰু ৱালেট আন এটা ডিভাইচলৈ নিয়ক",
  "settings.transfer.intro":
    "নতুন ফ'নটোত Airhop এপ খোলক আৰু “আন এটা ফ'নৰ পৰা স্থানান্তৰ কৰক” বাছনি কৰক। দুয়োটা ফ'ন একেটা ৱাই-ফাই বা হটস্পটত থাকিব লাগিব, ইণ্টাৰনেট নালাগে।",
  "settings.transfer.erase_note":
    "নতুন ফ'নটোৱে সকলো পোৱাৰ পিছত এই ফ'নটো মচি পেলোৱা হয়। ফট' আৰু ফাইল স্থানান্তৰ কৰা নহয়।",
  "settings.transfer.auth_prompt":
    "আপোনাৰ পৰিচয় স্থানান্তৰ কৰিবলৈ আপুনিয়েই বুলি নিশ্চিত কৰক",
  "settings.transfer.scan_title": "আপোনাৰ নতুন ফ'নত থকা ক'ডটো স্কেন কৰক",
  "settings.transfer.aim": "আপোনাৰ নতুন ফ'নত থকা ক'ডটোৰ ফালে কেমেৰা ধৰক",
  "settings.transfer.wrong_code":
    "সেইটো এটা সম্পৰ্ক ক'ড। আপোনাৰ নতুন ফ'নত থকা ক'ডটো স্কেন কৰক।",
  "settings.transfer.camera_off_body":
    "আপোনাৰ নতুন ফ'নত থকা ক'ডটো স্কেন কৰিবলৈ ছেটিঙত কেমেৰাৰ অনুমতি দিয়ক।",
  "settings.transfer.confirm_title": "এই ফ'নলৈ স্থানান্তৰ কৰিবনে?",
  "settings.transfer.verify_body":
    "আপোনাৰ নতুন ফ'নত এই একেবোৰ শব্দই দেখা যাব লাগে। ইয়াৰ সকলো তালৈ যায়, তাৰ পিছত এই ফ'নটো মচি পেলোৱা হয়।",
  "settings.transfer.confirm_cta": "স্থানান্তৰ কৰক",
  "settings.transfer.waiting_confirm": "আপোনাৰ নতুন ফ'নত নিশ্চিত কৰক",
  "settings.transfer.connecting": "আপোনাৰ নতুন ফ'নৰ সৈতে সংযোগ কৰি আছে",
  "settings.transfer.connecting_hint":
    "এই ফ'নে আপোনাৰ স্থানীয় নেটৱৰ্কত ডিভাইচ বিচাৰিবলৈ অনুমতি বিচাৰিলে, অনুমতি দিয়ক।",
  "settings.transfer.sending": "স্থানান্তৰ হৈ আছে {percent}%",
  "settings.transfer.keep_open": "এইটো শেষ নোহোৱালৈকে দুয়োটা ফ'ন খোলা ৰাখক।",
  "settings.transfer.finishing": "আপোনাৰ নতুন ফ'নত শেষ কৰি আছে",
  "settings.transfer.erasing": "এই ফ'নটো মচি পেলোৱা হৈছে",
  "settings.transfer.done_title": "স্থানান্তৰ হ'ল",
  "settings.transfer.done_body":
    "আপোনাৰ পৰিচয় এতিয়া আপোনাৰ নতুন ফ'নত আছে, আৰু এই ফ'নটো মচি পেলোৱা হ'ল।",
  "settings.transfer.failed_title": "স্থানান্তৰ সম্পূৰ্ণ নহ'ল",
  "settings.transfer.failed_unreachable":
    "আপোনাৰ নতুন ফ'নৰ সৈতে সংযোগ কৰিব পৰা নগ'ল। দুয়োটা ফ'ন একেটা ৱাই-ফাইত ৰাখক, বা এটাত হটস্পট অন কৰি আনটোৰ পৰা তাত সংযোগ কৰক।",
  "settings.transfer.failed_permission":
    "আপোনাৰ নতুন ফ'নৰ সৈতে সংযোগ কৰিবলৈ Airhop এপক স্থানীয় নেটৱৰ্কৰ অনুমতি লাগে। ছেটিঙত অনুমতি দিয়ক, তাৰ পিছত পুনৰ চেষ্টা কৰক।",
  "settings.transfer.failed_wrong_phone":
    "যি ফ'নে উত্তৰ দিলে, সেইটো আপুনি স্কেন কৰা ক'ডৰ ফ'ন নহয়।",
  "settings.transfer.failed_incompatible":
    "আপোনাৰ নতুন ফ'নত Airhop এপৰ পুৰণি সংস্কৰণ চলি আছে। ইয়াক আপডে'ট কৰক, তাৰ পিছত পুনৰ চেষ্টা কৰক।",
  "settings.transfer.failed_canceled":
    "আপোনাৰ নতুন ফ'নত স্থানান্তৰ বাতিল কৰা হ'ল।",
  "settings.transfer.failed_storage": "আপোনাৰ নতুন ফ'নে সকলো ছেভ কৰিব নোৱাৰিলে।",
  "settings.transfer.failed_interrupted":
    "সকলো পঠিওৱাৰ আগতেই সংযোগ বিচ্ছিন্ন হ'ল।",
  "settings.transfer.unchanged":
    "একো স্থানান্তৰ হোৱা নাই, আৰু এই ফ'নটো আগৰ দৰেই কাম কৰে।",
  "settings.transfer.unconfirmed_title": "স্থানান্তৰ শেষ হ'লনে?",
  "settings.transfer.unconfirmed_body":
    "আপোনাৰ নতুন ফ'নে নিশ্চিত কৰাৰ আগতেই এই ফ'নটোৰ সৈতে তাৰ সংযোগ হেৰাল। আপোনাৰ নতুন ফ'নত আপোনাৰ নাম দেখা গ'লে, এই ফ'নটো মচি পেলাওক। নহ'লে, এইটোকে ব্যৱহাৰ কৰি থাকক আৰু পুনৰ চেষ্টা কৰক।",
  "settings.transfer.erase_cta": "এই ফ'নটো মচি পেলাওক",
  "settings.transfer.keep_cta": "এই ফ'নটোকে ব্যৱহাৰ কৰি থাকক",
  "settings.qr.permission_label": "ফট' এক্সেছ",
  "settings.qr.permission_purpose": "আপোনাৰ QR ক'ড ছেভ কৰিবলৈ",
  "settings.qr.saved": "ছেভ কৰা হ'ল",
  "settings.qr.saved_body": "QR ক'ড আপোনাৰ গেলেৰীত ছেভ কৰা হ'ল।",
  "settings.qr.save_failed": "ছেভ কৰিব পৰা নগ'ল",
  "settings.qr.save_failed_body": "QR ক'ডটো ছেভ কৰিব পৰা নগ'ল। পুনৰ চেষ্টা কৰক।",
  "settings.qr.share_message": "Airhop এপত মোক যোগ কৰক",
  "settings.qr.share_body":
    "Airhop এপত মোক যোগ কৰক — ইণ্টাৰনেট নোহোৱাকৈও চলা, ব্যক্তিগত মেশ্ব বাৰ্তালাপ।",
  "settings.qr.show_short": "QR দেখুৱাওক",
  "settings.qr.title": "আপোনাৰ QR ক'ড",
  "settings.qr.note":
    "ইয়াত আপোনাৰ ৰাজহুৱা কী আছে, যিয়ে আনক যিকোনো ঠাইৰ পৰা আপোনাক বাৰ্তা পঠিয়াবলৈ দিয়ে। কেৱল আপুনি বিশ্বাস কৰা লোকৰ সৈতেহে ইয়াক শ্বেয়াৰ কৰক। আপুনি আপোনাৰ পৰিচয় মচি নেপেলালৈকে ই সলনি নহয়।",
  "settings.qr.code_label": "সম্পৰ্ক ক'ড",
  "settings.qr.copy_code": "সম্পৰ্ক ক'ড কপি কৰক",
  "settings.qr.share": "QR ক'ড শ্বেয়াৰ কৰক",
  "settings.qr.share_short": "QR শ্বেয়াৰ কৰক",
  "settings.qr.download": "QR ক'ড ডাউনলোড কৰক",
  "settings.qr.download_short": "QR ডাউনলোড কৰক",
  "settings.qr.show": "QR ক'ড দেখুৱাওক",
  "settings.wipe.trigger": "জৰুৰীকালীন মচি পেলোৱা আৰম্ভ কৰক",
  "settings.wipe.trigger_desc":
    "নিশ্চিত নকৰাকৈ লগে লগে মচি পেলাবলৈ তিনিবাৰ টিপক",
  "settings.wipe.title": "জৰুৰীকালীন মচি পেলোৱা",
  "settings.wipe.now": "এতিয়াই মচি পেলাওক",
  "settings.wipe.desc": "সকলো কী, বাৰ্তা আৰু ecash লগে লগে ধ্বংস কৰক",
  "settings.wipe.body":
    "ই আপোনাৰ সকলো কী, বাৰ্তা আৰু ecash লগে লগে ধ্বংস কৰিব। ইয়াক ঘূৰাই আনিব নোৱাৰি। আপুনি গেলেৰীত ছেভ কৰা ফট' তাতেই থাকে।",
  "settings.wipe.in_progress": "মচি পেলোৱা হৈছে",
  "settings.wipe.in_progress_body":
    "আপোনাৰ কী, বাৰ্তা আৰু ফাইল ধ্বংস কৰা হৈছে। ইয়াত কেইছেকেণ্ডমান লাগে, আৰু এপটো বন্ধ কৰিলেও ই নিজে শেষ হয়।",
  "settings.wipe.keys_failed": "কী ধ্বংস কৰিব পৰা নগ'ল",
  "settings.wipe.keys_failed_body":
    "আপোনাৰ বাৰ্তা, সম্পৰ্ক আৰু ৱালেট মচি পেলোৱা হৈছে, কিন্তু ডিভাইচটোৱে আপোনাৰ কী এৰি দিবলৈ অস্বীকাৰ কৰিলে। ডিভাইচটো আনলক কৰক, তাৰ পিছত মচি পেলোৱা শেষ কৰিবলৈ Airhop এপ পুনৰ খোলক।",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "আমাৰ সৈতে যোগাযোগ কৰক",
  "settings.help.contact_a11y": "ইমেইল পঠিয়াওক: {address}",
  "settings.help.bug": "বাগ ৰিপ'ৰ্ট কৰক",
  "settings.help.bug_desc": "GitHub পৃষ্ঠাত এটা ইছ্যু খোলক",
  "settings.help.bug_a11y": "GitHub পৃষ্ঠাত বাগ ৰিপ'ৰ্ট কৰক",
  "settings.help.faq": "সঘনাই সোধা প্ৰশ্ন",
  "settings.help.faq_desc": "সাধাৰণ প্ৰশ্নৰ উত্তৰ",
  "settings.help.faq_a11y": "সঘনাই সোধা প্ৰশ্ন খোলক",
  "settings.help.terms_desc": "Airhop এপ কেনেকৈ ব্যৱহাৰ কৰিব পাৰি",
  "settings.help.terms_a11y": "সেৱাৰ চৰ্তাৱলী খোলক",
  "settings.help.privacy_desc": "আমি কি সংগ্ৰহ নকৰোঁ",
  "settings.help.privacy_a11y": "গোপনীয়তা নীতি খোলক",

  // ---- Settings: support ----
  "settings.support.card": "কাৰ্ড বা UPI",
  "settings.support.card_desc": "নেটবেংকিং আৰু ৱালেট, বিশ্বজুৰি",
  "settings.support.card_a11y": "কাৰ্ড, UPI, নেটবেংকিং বা ৱালেটেৰে সমৰ্থন কৰক",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "মাহেকীয়া বা এবাৰীয়া, কোনো প্লেটফৰ্ম মাচুল নাই",
  "settings.support.sponsors_a11y": "GitHub Sponsors সেৱাৰ জৰিয়তে সমৰ্থন কৰক",
  "settings.support.note":
    "মই মোৰ অৱসৰ সময়ত Airhop নিৰ্মাণ কৰোঁ। কোনো বিনিয়োগকাৰী নাই আৰু কোনো বিজ্ঞাপন নাই। যদি ই আপোনাৰ কামত আহে, এটা বৰঙণিয়ে উন্নয়নৰ কাম সক্ৰিয় ৰখাত বহুত সহায় কৰে। যিকোনো ক্ষেত্ৰতে প্ৰতিটো সুবিধা বিনামূলীয়া হৈ থাকে।",

  // ---- Settings: about and version ----
  "settings.about.version": "সংস্কৰণ",
  "settings.about.version_desc": "বৰ্তমানৰ ৰিলিজ",
  "settings.about.version_a11y": "সংস্কৰণ চাওক আৰু আপডে'ট পৰীক্ষা কৰক",
  "settings.about.release_notes": "ৰিলিজৰ টোকা",
  "settings.about.release_notes_desc": "শেহতীয়া ৰিলিজত নতুন কি আছে",
  "settings.about.release_notes_a11y": "GitHub পৃষ্ঠাত শেহতীয়া ৰিলিজৰ টোকা খোলক",
  "settings.about.source": "উৎস ক'ড",
  "settings.about.source_a11y": "GitHub পৃষ্ঠাত উৎস ক'ড খোলক",
  "settings.about.licenses": "মুক্ত উৎসৰ অনুজ্ঞাপত্ৰ",
  "settings.about.open_repo": "{name} ৰিপজিটৰী খোলক",
  "settings.about.licenses_desc": "তৃতীয় পক্ষৰ মুক্ত উৎসৰ পেকেজ",
  "settings.about.licenses_a11y": "তৃতীয় পক্ষৰ অনুজ্ঞাপত্ৰ চাওক",
  "settings.version.codename": "ক'ডনাম",
  "settings.version.check": "আপডে'ট পৰীক্ষা কৰক",
  "settings.version.credit": "{author} দ্বাৰা {heart} সহকাৰে নিৰ্মিত",
  "settings.version.heart_a11y": "মৰম",
  "settings.version.number": "সংস্কৰণ {version}",
  "settings.version.released_under": "{license} অনুজ্ঞাপত্ৰৰ অধীনত প্ৰকাশিত",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} আকাৰত {size}, যি {cap} সীমাতকৈ বেছি।",
  "transfer.failed.malformed":
    "এটা সংলগ্নক ক্ষতিগ্ৰস্ত হৈ আহিল আৰু খুলিব পৰা নগ'ল। তেওঁক পুনৰ পঠিয়াবলৈ কওক।",
  "transfer.failed.unsupported_type":
    "এটা সংলগ্নক এনে এটা ফৰ্মেটত আহিল যিটো এই এপে খুলিব নোৱাৰে।",
  "transfer.failed.type_mismatch":
    "এটা সংলগ্নক অস্বীকাৰ কৰা হ'ল: ইয়াৰ বিষয়বস্তু ই দাবী কৰা ফাইলৰ প্ৰকাৰৰ সৈতে নিমিলে।",
  "transfer.failed.storage":
    "এটা সংলগ্নক আহিল কিন্তু ছেভ কৰিব পৰা নগ'ল। আপোনাৰ খালী ঠাই পৰীক্ষা কৰক।",
  "transfer.badge.waiting": "অপেক্ষাৰত · {name}",
  "transfer.badge.sending": "পঠিয়াই আছে · {name}",
  "transfer.badge.receiving": "লাভ কৰি আছে · {name}",
  "transfer.kind.photo": "ফট'",
  "transfer.kind.video": "ভিডিঅ'",
  "transfer.kind.voice": "ভইচ বাৰ্তা",
  "transfer.this.photo": "এই ফট'খন",
  "transfer.this.video": "এই ভিডিঅ'টো",
  "transfer.this.voice": "এই ভইচ বাৰ্তাটো",
  "transfer.this.file": "এই ফাইলটো",
  "transfer.kind.document": "নথি",
  "transfer.kind.voice_preview": "ভইচ বাৰ্তা",
  "transfer.kind.photo_preview": "ফট'",
  "transfer.kind.video_preview": "ভিডিঅ'",
  "transfer.kind.document_preview": "নথি",

  // ---- System notifications ----
  "notif.channel.messages": "বাৰ্তা",
  "notif.channel.nearby": "ওচৰৰ লোক",
  "notif.channel.nearby_desc":
    "মেশ্বে ব্লুটুথৰ পৰিসৰৰ ভিতৰত লোক বিচাৰি পালে মাজে মাজে দিয়া এটা জাননী।",
  "notif.channel.ring": "ঘণ্টি",
  "notif.channel.ring_desc":
    "আপুনি ঘণ্টি বজাবলৈ অনুমতি দিয়া সম্পৰ্কৰ পৰা অহা সতৰ্কবাণী।",
  "notif.nearby.body": "এতিয়া ব্লুটুথৰ পৰিসৰৰ ভিতৰত। মেশ্ব খুলিবলৈ টিপক।",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "কোনোবা",
  "notif.notice_urgent": "জৰুৰী বিজ্ঞপ্তি · {content}",
  "notif.notice": "বিজ্ঞপ্তি · {content}",
  "notif.incoming_file": "অহা ফাইল",
  "notif.preview.photo": "📷 ফট'",
  "notif.preview.voice": "🎤 ভইচ বাৰ্তা",
  "notif.preview.video": "🎥 ভিডিঅ'",
  "notif.preview.document": "📄 নথি",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "নতুন বাৰ্তা",
  "notif.hidden.channel": "নতুন কাৰ্যকলাপ",
  "notif.hidden.mention": "আপোনাক উল্লেখ কৰা হৈছে",
  "notif.mention.title": "আপোনাক উল্লেখ কৰা হৈছে · {sender}",
  "notif.ring.hidden": "ঘণ্টি",
  "notif.ring.title": "ঘণ্টি বাজিছে · {sender}",
  "notif.ring.body": "আপোনাৰ বাৰ্তা চাওক",
  "notif.action.reply": "উত্তৰ দিয়ক",
  "notif.action.send": "পঠিয়াওক",
  "notif.action.mark_read": "পঢ়া বুলি চিহ্নিত কৰক",
  "notif.reply.failed_title": "পঠিওৱা নহ'ল",
  "notif.reply.failed_body":
    "{chat} চেটলৈ আপোনাৰ উত্তৰ পঠিওৱা নহ'ল। পুনৰ চেষ্টা কৰিবলৈ চেটটো খোলক।",
  "notif.reply.held_title": "পঠিয়াবলৈ অপেক্ষাৰত",
  "notif.reply.held_body":
    "Airhop এপ চলিলেই {chat} চেটলৈ আপোনাৰ উত্তৰ পঠিওৱা হ'ব।",
  "notif.reply.cut_title": "আংশিকভাৱে পঠিওৱা হ'ল",
  "notif.reply.cut_body":
    "{chat} চেটলৈ আপোনাৰ উত্তৰ অতি দীঘল আছিল, গতিকে ইয়াৰ শেষৰ অংশ পঠিওৱা নহ'ল।",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} মিনিট আগতে",
    other: "{count} মিনিট আগতে",
  },
  "format.hours_ago": {
    one: "{count} ঘণ্টা আগতে",
    other: "{count} ঘণ্টা আগতে",
  },
  "format.days_ago": {
    one: "{count} দিন আগতে",
    other: "{count} দিন আগতে",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count}টা নপঢ়া",
    other: "{label}, {count}টা নপঢ়া",
  },
  "a11y.new_count": {
    one: "{label}, {count}টা নতুন",
    other: "{label}, {count}টা নতুন",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "আৰু {count}টা দেখুৱাওক",
    other: "আৰু {count}টা দেখুৱাওক",
  },
  "chat.channels.show_more_a11y": {
    one: "আৰু {count}টা ডিফ'ল্ট চেনেল দেখুৱাওক",
    other: "আৰু {count}টা ডিফ'ল্ট চেনেল দেখুৱাওক",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count}টা নপঢ়া",
    other: "{count}টা নপঢ়া",
  },
  "chat.presence.active": {
    one: "{count} জন সক্ৰিয়",
    other: "{count} জন সক্ৰিয়",
  },
  "chat.presence.nearby": {
    one: "{count} জন ওচৰত",
    other: "{count} জন ওচৰত",
  },
  "chat.presence.members": {
    one: "{count} জন সদস্য",
    other: "{count} জন সদস্য",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "ব্যক্তিগত গোট  ·  {count} জন সদস্য",
    other: "ব্যক্তিগত গোট  ·  {count} জন সদস্য",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} বাকী",
    other: "{count} বাকী",
  },
  "chat.thread.queued_more": {
    one: "আৰু {count}টা পঠিয়াবলৈ অপেক্ষাৰত",
    other: "আৰু {count}টা পঠিয়াবলৈ অপেক্ষাৰত",
  },
  "chat.thread.across_bridge": {
    one: "দলঙৰ সিপাৰে {count} জন লোক",
    other: "দলঙৰ সিপাৰে {count} জন লোক",
  },
  "chat.thread.go_back_unread": {
    one: "উভতি যাওক, {count}টা নপঢ়া",
    other: "উভতি যাওক, {count}টা নপঢ়া",
  },
  "chat.thread.notices_new": {
    one: "এই চেনেলৰ বিজ্ঞপ্তি, {count}টা নতুন",
    other: "এই চেনেলৰ বিজ্ঞপ্তি, {count}টা নতুন",
  },
  "chat.thread.jump_latest_new": {
    one: "শেহতীয়া বাৰ্তালৈ যাওক, {count}টা নতুন",
    other: "শেহতীয়া বাৰ্তালৈ যাওক, {count}টা নতুন",
  },
  "chat.board.urgent_many": {
    one: "{count}টা নতুন জৰুৰী বিজ্ঞপ্তি · বিজ্ঞপ্তি খোলক",
    other: "{count}টা নতুন জৰুৰী বিজ্ঞপ্তি · বিজ্ঞপ্তি খোলক",
  },
  "chat.select.count": {
    one: "{count}টা বাছনি কৰা হ'ল",
    other: "{count}টা বাছনি কৰা হ'ল",
  },
  "chat.select.forward": {
    one: "{count}টা বাৰ্তা ফৰৱাৰ্ড কৰক",
    other: "{count}টা বাৰ্তা ফৰৱাৰ্ড কৰক",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{count} জন সদস্যৰ ভিতৰত {reachable} জনৰ সৈতে যোগাযোগ কৰিব পাৰি",
    other: "{count} জন সদস্যৰ ভিতৰত {reachable} জনৰ সৈতে যোগাযোগ কৰিব পাৰি",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} জনে কথা কৈ আছে",
    other: "{count} জনে কথা কৈ আছে",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} জনক যোগ কৰক",
    other: "{count} জনক যোগ কৰক",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} ঘণ্টাত নাইকিয়া হ'ব",
    other: "{count} ঘণ্টাত নাইকিয়া হ'ব",
  },
  "chat.notices.fades_in_days": {
    one: "{count} দিনত নাইকিয়া হ'ব",
    other: "{count} দিনত নাইকিয়া হ'ব",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "এই তালিকাত {count}টা জাননী আছে। মচিলে ই কেৱল ইয়াৰ পৰাহে আঁতৰে, আৰু বাৰ্তাটো ইয়াৰ কথোপকথনত নপঢ়া হৈ থাকে। সকলো পঢ়া বুলি চিহ্নিত কৰিলে দুয়োটাই মচা যায়।",
    other:
      "এই তালিকাত {count}টা জাননী আছে। মচিলে সেইবোৰ কেৱল ইয়াৰ পৰাহে আঁতৰে, আৰু বাৰ্তাবোৰ নিজৰ কথোপকথনত নপঢ়া হৈ থাকে। সকলো পঢ়া বুলি চিহ্নিত কৰিলে দুয়োটাই মচা যায়।",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count}টা জাননী মচক",
    other: "সকলো {count}টা জাননী মচক",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "এটা ৰাজহুৱা ৰুমত এজন লোকৰ একেলেথাৰিয়ে কেৱল {count}টা বাৰ্তাহে দেখুওৱা হয়, গতিকে বাকীবোৰ হেৰাব। এবাৰত কম বাৰ্তা ফৰৱাৰ্ড কৰক।",
    other:
      "এটা ৰাজহুৱা ৰুমত এজন লোকৰ একেলেথাৰিয়ে কেৱল {count}টা বাৰ্তাহে দেখুওৱা হয়, গতিকে বাকীবোৰ হেৰাব। এবাৰত কম বাৰ্তা ফৰৱাৰ্ড কৰক।",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "মেশ্ব দলং অন · দলঙৰ সিপাৰে {count} জন লোক",
    other: "মেশ্ব দলং অন · দলঙৰ সিপাৰে {count} জন লোক",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "পৰিসৰৰ ভিতৰত {count} জন লোক",
    other: "পৰিসৰৰ ভিতৰত {count} জন লোক",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count}টা ধাপ দূৰত",
    other: "{count}টা ধাপ দূৰত",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "মাচুল শেষবাৰ {count} দিন আগতে পৰীক্ষা কৰা হৈছিল। তাৰ পিছত এই টাকশালে মাচুল বঢ়াইছে যদি, পঠিওৱাত অলপ বেছি খৰচ হ'ব পাৰে।",
    other:
      "মাচুল শেষবাৰ {count} দিন আগতে পৰীক্ষা কৰা হৈছিল। তাৰ পিছত এই টাকশালে মাচুল বঢ়াইছে যদি, পঠিওৱাত অলপ বেছি খৰচ হ'ব পাৰে।",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "বেলেঞ্চ {count}টা টাকশালত ভগাই আছে। ইয়াক এটালৈ নিয়ক।",
    other: "বেলেঞ্চ {count}টা টাকশালত ভগাই আছে। ইয়াক এটালৈ নিয়ক।",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count}টা নিশ্চিত হোৱা নাই",
    other: "{count}টা নিশ্চিত হোৱা নাই",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} টাকশালত {count}টা পৰিশোধ এতিয়াও নিষ্পত্তি হোৱা নাই। টাকশালটো আঁতৰালে সেইটো এৰি দিয়া হয়, তাৰ পৰা এতিয়াও ঘূৰি আহিব পৰা যিকোনো ধনৰ সৈতে।",
    other:
      "{mint} টাকশালত {count}টা পৰিশোধ এতিয়াও নিষ্পত্তি হোৱা নাই। টাকশালটো আঁতৰালে সেইবোৰ এৰি দিয়া হয়, সেইবোৰৰ পৰা এতিয়াও ঘূৰি আহিব পৰা যিকোনো ধনৰ সৈতে।",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count}টা টপ-আপ পৰিশোধৰ বাবে অপেক্ষাৰত। প্ৰতিবাৰ এপ খোলোঁতে পুনৰ পৰীক্ষা কৰা হয়।",
    other:
      "{count}টা টপ-আপ পৰিশোধৰ বাবে অপেক্ষাৰত। প্ৰতিবাৰ এপ খোলোঁতে পুনৰ পৰীক্ষা কৰা হয়।",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} টাকশালৰ পৰা {count}টা খৰচ নোহোৱা মুদ্ৰা পুনৰুদ্ধাৰ কৰা হ'ল।",
    other: "{mints} টাকশালৰ পৰা {count}টা খৰচ নোহোৱা মুদ্ৰা পুনৰুদ্ধাৰ কৰা হ'ল।",
  },
  "wallet.backup.already_held": {
    one: "পোৱা {count}টা মুদ্ৰা এই ৱালেটত আগৰে পৰা আছে, গতিকে ইয়াক পুনৰ গণনা কৰা নহ'ল।",
    other:
      "পোৱা {count}টা মুদ্ৰা এই ৱালেটত আগৰে পৰা আছে, গতিকে সেইবোৰ পুনৰ গণনা কৰা নহ'ল।",
  },
  "wallet.backup.already_spent": {
    one: "{count}টা মুদ্ৰা পোৱা গ'ল কিন্তু আগতেই খৰচ হৈছে, গতিকে একো জমা কৰা নহ'ল। এয়া স্বাভাৱিক: আপুনি কেতিয়াবা খৰচ কৰা প্ৰতিটো মুদ্ৰা টাকশালে ৰখা ৰেকৰ্ডত এতিয়াও দেখা যায়।",
    other:
      "{count}টা মুদ্ৰা পোৱা গ'ল কিন্তু আগতেই খৰচ হৈছে, গতিকে একো জমা কৰা নহ'ল। এয়া স্বাভাৱিক: আপুনি কেতিয়াবা খৰচ কৰা প্ৰতিটো মুদ্ৰা টাকশালে ৰখা ৰেকৰ্ডত এতিয়াও দেখা যায়।",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count}টা মুদ্ৰা আগতেই খৰচ হৈছিল আৰু আঁতৰোৱা হৈছে।",
    other: "{count}টা মুদ্ৰা আগতেই খৰচ হৈছিল আৰু আঁতৰোৱা হৈছে।",
  },
  "wallet.activity.show_more": {
    one: "আৰু {count}টা দেখুৱাওক",
    other: "আৰু {count}টা দেখুৱাওক",
  },
  "wallet.activity.show_more_a11y": {
    one: "আৰু {count}টা পৰিশোধ দেখুৱাওক",
    other: "আৰু {count}টা পৰিশোধ দেখুৱাওক",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ছেকেণ্ড",
    other: "{count} ছেকেণ্ড",
  },
  "settings.general.retention_days": {
    one: "{count} দিন",
    other: "{count} দিন",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max}টাৰ ভিতৰত {count}টা যোগ কৰা হ'ল",
    other: "{max}টাৰ ভিতৰত {count}টা যোগ কৰা হ'ল",
  },
  "settings.network.relay_limit": {
    one: "আপুনি {count}টা ৰিলে যোগ কৰিব পাৰে। আন এটা যোগ কৰিবলৈ সেইটো আঁতৰাওক।",
    other: "আপুনি {count}টা ৰিলে যোগ কৰিব পাৰে। আন এটা যোগ কৰিবলৈ এটা আঁতৰাওক।",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count}টা ৰেডিঅ' সংযোগ খোলা আছে",
    other: "{count}টা ৰেডিঅ' সংযোগ খোলা আছে",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count}টা স্থানান্তৰ",
    other: "{count}টা স্থানান্তৰ",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} শতাংশ। কথোপকথন খোলক।",
    other: "{label}, {count} শতাংশ। কথোপকথন খোলক।",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "ওচৰত কোনোবা এজন আছে",
    one: "ওচৰত {count} জন লোক আছে",
    other: "ওচৰত {count} জন লোক আছে",
  },
};

export const as = { strings, plurals };

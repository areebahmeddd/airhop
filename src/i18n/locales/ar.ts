// ar: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "رجوع",
  "common.close": "إغلاق",
  "common.cancel": "إلغاء",
  "common.ok": "حسنًا",
  "common.done": "تم",
  "common.continue": "متابعة",
  "common.try_again": "حاول مرة أخرى",
  "common.camera_failed": "تعذّر فتح الكاميرا",
  "common.add": "إضافة",
  "common.remove": "إزالة",
  "common.delete": "حذف",
  "common.copy": "نسخ",
  "common.copied": "تم النسخ",
  "common.share": "مشاركة",
  "common.settings": "الإعدادات",
  "common.on": "مفعّل",
  "common.off": "معطّل",

  // ---- Dates ----
  "format.today": "اليوم",
  "format.yesterday": "أمس",
  "format.just_now": "الآن",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "المحادثات",
  "nav.tab.mesh": "الشبكة",
  "nav.tab.wallet": "المحفظة",
  "nav.tab.profile": "أنت",
  "a11y.tab.new_peers": "{label}، شخص جديد بالجوار",
  "nav.notifications": "الإشعارات",
  "chat.subtab.channels": "القنوات",
  "chat.subtab.direct": "مباشرة",
  "chat.subtab.dms": "الرسائل المباشرة",
  "chat.search.placeholder": "ابحث في المحادثات…",
  "chat.search.a11y": "البحث في المحادثات والرسائل",
  "chat.search.close": "إغلاق البحث",
  "chat.search.clear": "مسح البحث",
  "chat.filter.a11y": "تصفية الدردشات",
  "chat.filter.all": "الكل",
  "chat.filter.unread": "غير المقروءة",
  "chat.filter.groups": "المجموعات",
  "chat.filter.verified": "موثّق",
  "chat.filter.nearby": "بالجوار",
  "chat.filter.private": "خاصة",
  "chat.filter.none": "لا توجد دردشات تطابق هذا المرشّح",
  "mesh.view.radar": "عرض الرادار",
  "mesh.view.list": "عرض القائمة",
  "mesh.view.radar_short": "رادار",
  "mesh.view.list_short": "قائمة",

  // ---- Legal document names ----
  "legal.last_updated": "آخر تحديث: {date}",
  "legal.terms": "شروط الخدمة",
  "legal.privacy": "سياسة الخصوصية",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "تواصل خاص عبر الشبكة المتشابكة",
  "onboarding.welcome.cta": "ابدأ الآن",
  "onboarding.welcome.cta_hint": "وافق على الشروط أدناه للمتابعة",
  "onboarding.welcome.consent_a11y": "الموافقة على شروط الخدمة وسياسة الخصوصية",
  "onboarding.welcome.open_terms": "فتح شروط الخدمة",
  "onboarding.welcome.open_privacy": "فتح سياسة الخصوصية",
  "onboarding.welcome.consent":
    "بالضغط على {cta}، فإنك توافق على {terms} و{privacy}.",
  "onboarding.welcome.transfer": "النقل من هاتف آخر",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "جارٍ إنشاء هويتك",
  "onboarding.identity.body":
    "يجري إنشاء مفاتيحك التشفيرية على هذا الجهاز.\nلا يُرسَل أي شيء إلى أي مكان.",
  "onboarding.identity.failed_heading": "تعذّر إنشاء مفاتيحك",
  "onboarding.identity.failed_body":
    "لم يسمح هذا الجهاز لـ Airhop بتخزينها بأمان. حاول مرة أخرى، أو أعد تشغيل هاتفك ثم افتح Airhop من جديد.",
  "onboarding.identity.steps_list_a11y":
    "الخطوات: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "جارٍ إنشاء زوج مفاتيح X25519 الثابت",
  "onboarding.identity.step.ed25519": "جارٍ إنشاء مفتاح التوقيع Ed25519",
  "onboarding.identity.step.keychain":
    "جارٍ تخزين المفاتيح في سلسلة مفاتيح النظام",
  "onboarding.identity.step.peer_id": "جارٍ اشتقاق معرّف النظير",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "اسمك على الشبكة",
  "onboarding.username.peer_id": "معرّف النظير",
  "onboarding.username.card_full_a11y":
    "اسمك على الشبكة هو {username}. معرّف النظير {peerID}. الخوارزمية: {algorithm}. التخزين: {storage}. حساب مطلوب: {account}.",
  "onboarding.username.explanation":
    "هذا الاسم مشتق حتميًا من مفتاحك العام. وهو نفسه على كل جهاز يرى معرّف النظير الخاص بك.",
  "onboarding.username.cta": "ادخل إلى Airhop",
  "onboarding.username.prop.algorithm": "الخوارزمية",
  "onboarding.username.prop.storage": "التخزين",
  "onboarding.username.prop.storage_value": "سلسلة مفاتيح النظام فقط",
  "onboarding.username.prop.account": "حساب مطلوب",
  "onboarding.username.prop.account_value": "لا يوجد",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "النقل من هاتف آخر",
  "onboarding.transfer.preparing": "جارٍ التجهيز",
  "onboarding.transfer.scan_heading": "امسح هذا الرمز بهاتفك القديم",
  "onboarding.transfer.step_open": "افتح Airhop على هاتفك القديم",
  "onboarding.transfer.step_go": "انتقل إلى {tab}، ثم {row}",
  "onboarding.transfer.step_scan": "وجّهه نحو هذا الرمز",
  "onboarding.transfer.network_note":
    "يجب أن يكون الهاتفان على شبكة Wi-Fi نفسها أو على نقطة اتصال واحدة. لا شيء يمر عبر الإنترنت.",
  "onboarding.transfer.qr_a11y":
    "رمز النقل. امسحه باستخدام Airhop على هاتفك القديم.",
  "onboarding.transfer.offline_title": "اتصل بشبكة Wi-Fi",
  "onboarding.transfer.offline_body":
    "صِل الهاتفين بشبكة Wi-Fi نفسها، أو شغّل نقطة الاتصال على أحدهما واتصل بها من الآخر. لا حاجة إلى الإنترنت.",
  "onboarding.transfer.incoming": "جارٍ نقل {name}",
  "onboarding.transfer.confirm_title": "تحقّق من هاتفك القديم",
  "onboarding.transfer.confirm_body":
    "يجب أن يُظهر هاتفك القديم الكلمات نفسها. إن أظهر كلمات مختلفة، أو لم يُظهر شيئًا، فألغِ.",
  "onboarding.transfer.confirm_cta": "متطابقة",
  "onboarding.transfer.waiting_old": "اضغط «{action}» على هاتفك القديم",
  "onboarding.transfer.receiving": "جارٍ الاستلام {percent}%",
  "onboarding.transfer.saving": "جارٍ الحفظ على هذا الهاتف",
  "onboarding.transfer.releasing": "جارٍ الإنهاء على هاتفك القديم",
  "onboarding.transfer.keep_open": "أبقِ الهاتفين مفتوحين حتى ينتهي النقل.",
  "onboarding.transfer.check_title": "تحقّق من هاتفك القديم",
  "onboarding.transfer.check_body":
    "كل شيء صار على هذا الهاتف. قبل المتابعة، تأكّد أن هاتفك القديم يُظهر أنه مُسح، أو اختر «امسح هذا الهاتف» عليه.",
  "onboarding.transfer.failed_title": "لم يكتمل النقل",
  "onboarding.transfer.failed_canceled":
    "أُلغي النقل على هاتفك القديم. لم يُحفظ شيء هنا.",
  "onboarding.transfer.failed_interrupted": "انقطع الاتصال. لم يُحفظ شيء هنا.",
  "onboarding.transfer.failed_storage":
    "تعذّر على هذا الهاتف حفظ ما وصل، لذا لم يُحتفظ بشيء.",
  "onboarding.transfer.failed_incompatible":
    "يعمل هاتفك القديم بإصدار أحدث من Airhop. حدّث هذا الهاتف، ثم أعد المحاولة.",
  "onboarding.transfer.failed_unavailable":
    "لا يستطيع هذا الهاتف فتح اتصال بالشبكة المحلية.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "مرحبًا بك في Airhop!",
  "onboarding.hello.p1":
    "بُني Airhop فوق bitchat كمشروع جانبي مستقل ومفتوح المصدر. وهو غير تابع لمشروع bitchat ولا معتمد منه، وليس تقليدًا لأي تطبيق أو خدمة موجودة، بل هو ببساطة شيء أستمتع ببنائه ومشاركته مع المجتمع.",
  "onboarding.hello.p2":
    "هذا أول إصدار لنظامي iOS وAndroid، ومع أنني اختبرته مع أصدقائي، فمن المرجّح أن تصادف بعض الأخطاء. إن حدث ذلك، أو كانت لديك فكرة لميزة، يسعدني أن أسمع منك. افتح مشكلة على {github} أو راسلني على {email}.",
  "onboarding.hello.p3":
    "إن كان Airhop مفيدًا لك، ففكّر في ترك نجمة على {github} أو تقييم في {store}. هذا يساعد المزيد من الناس على اكتشاف المشروع. شكرًا لتجربتك إياه!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "قبل أن يسألك هاتفك",
  "onboarding.primer.lede": "إليك ما يفعله كل إذن، وما لا يفعله.",
  "onboarding.primer.bluetooth.title": "البلوتوث",
  "onboarding.primer.bluetooth.body":
    "يعثر على الأجهزة القريبة ويمرّر الرسائل بينها. هذا ما يصنع الشبكة، ويعمل دون اتصال بالإنترنت.",
  "onboarding.primer.location.title": "الموقع",
  "onboarding.primer.location.body":
    "يضعك في قنوات المناطق القريبة، من الحي إلى الإقليم. لا يتتبعك Airhop أبدًا، ولا يغادر موقعك الدقيق جهازك أبدًا.",
  "onboarding.primer.notifications.title": "الإشعارات",
  "onboarding.primer.notifications.body":
    "تصلك تنبيهات بالرسائل الجديدة حتى عندما يكون التطبيق مغلقًا. تُنشأ الإشعارات محليًا على جهازك، دون أي خادم.",
  "onboarding.primer.footnote":
    "يمكنك الرفض. ستظل الرسائل تنتقل عبر الإنترنت، ويمكنك تغيير رأيك لاحقًا من الإعدادات.",
  "onboarding.primer.cta_a11y": "المتابعة إلى طلبات الأذونات",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "الوصول إلى البلوتوث",
  "permission.bluetooth.purpose": "العثور على الأجهزة القريبة عبر الشبكة",
  "permission.location.label": "الوصول إلى الموقع",
  "permission.location.purpose": "الوصول إلى قنوات الموقع خارج نطاق البلوتوث",
  "permission.open_settings": "فتح الإعدادات",
  "permission.not_now": "ليس الآن",
  "permission.blocked_title": "{label} معطّل",
  "permission.blocked_body": "فعّله من الإعدادات من أجل {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "حدث خطأ ما",
  "error.boundary.body":
    "واجه Airhop مشكلة غير متوقعة واضطر إلى إيقاف ما كان يعرضه.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "تعذّر فتح مفاتيحك",
  "launch.keys_unreadable_body":
    "لم يفتح هاتفك مفاتيح Airhop. افتح قفل الهاتف، ثم حاول مرة أخرى.",
  "launch.start_over": "امسح وابدأ من جديد",
  "launch.start_over_confirm_title": "مسح هذا الهاتف؟",
  "launch.start_over_confirm_body":
    "ستُدمَّر هويتك ورسائلك وجهات اتصالك ومحفظتك على هذا الهاتف، وتبدأ من الصفر بهوية جديدة. لا يمكن التراجع عن هذا.",

  // ---- App lock ----
  "lock.title": "Airhop مقفل",
  "lock.body": "افتحه بقفل شاشة هاتفك.",
  "lock.unlock": "فتح القفل",
  "lock.auth_prompt": "أكّد أنك أنت لفتح Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "القنوات الافتراضية",
  "chat.channels.yours": "قنواتك",
  "chat.channels.none": "لا توجد قنوات بعد",
  "chat.channels.none_hint":
    "اضغط {plus} في الأعلى للانضمام إلى قناة أو إنشاء واحدة.",
  "chat.channels.none_desc":
    "لا توجد قنوات بعد. استخدم زر الإضافة في الشريط العلوي للانضمام إلى قناة أو إنشاء واحدة.",
  "chat.channels.show_fewer": "عرض عدد أقل من القنوات الافتراضية",
  "chat.channels.show_less": "عرض أقل",
  "chat.channels.info": "معلومات القناة",
  "chat.channels.pin": "تثبيت القناة",
  "chat.channels.unpin": "إلغاء تثبيت القناة",
  "chat.channels.mute": "كتم القناة",
  "chat.channels.unmute": "إلغاء الكتم",
  "chat.channels.leave": "مغادرة القناة",
  "chat.channels.leave_confirm": "مغادرة",
  "chat.channels.clear_body":
    "حذف كل الرسائل في {name}؟ لا يمكن التراجع عن هذا.",
  "chat.channels.leave_body":
    "مغادرة {name}؟ لن تصلك رسائلها بعد الآن، وسيُزال سجلها من هذا الجهاز.",
  "chat.channels.more_options": "خيارات أخرى لـ {name}",
  "chat.channels.row_hint": "اضغط مرتين مع الاستمرار لمزيد من الخيارات",
  "chat.channels.teleported_tag": "{level}  ·  عن بُعد",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "مسح المحادثة",
  "chat.dm.remove_contact": "إزالة جهة الاتصال",
  "chat.dm.block": "حظر هذا النظير",
  "chat.dm.block_confirm": "حظر",
  "chat.dm.delete": "حذف المحادثة",
  "chat.dm.delete_body":
    "يزيل هذا المحادثة من قائمتك ويحذف رسائلها. تبقى جهة الاتصال محفوظة، وأي رسالة جديدة منها تبدأ محادثة جديدة.",
  "chat.dm.in_range": "ضمن النطاق",
  "chat.dm.row_hint": "اضغط مرتين مع الاستمرار لمزيد من الخيارات",
  "chat.dm.none": "لا توجد رسائل مباشرة",
  "chat.dm.none_desc":
    "انتقل إلى تبويب الشبكة واضغط على نظير لبدء رسالة مباشرة مشفّرة.",
  "chat.dm.contact_info": "معلومات جهة الاتصال",
  "chat.group.info": "معلومات المجموعة",
  "chat.dm.pin": "تثبيت المحادثة",
  "chat.dm.unpin": "إلغاء تثبيت المحادثة",
  "chat.dm.mute": "كتم المحادثة",
  "chat.dm.unmute": "إلغاء الكتم",
  "chat.dm.clear_body": "حذف كل الرسائل مع {name}؟ لا يمكن التراجع عن هذا.",
  "chat.dm.remove_contact_body":
    "إزالة {name}؟ يحذف هذا المحادثة وينسى جهة الاتصال. ما زال بإمكانها الوصول إليك إذا راسلتك مجددًا.",
  "chat.dm.block_body":
    "حظر {name}؟ لن تراها في تبويب الشبكة ولن تصلك رسائل منها، حتى لو كانت بالجوار.",
  "chat.dm.more_options": "خيارات أخرى لـ {name}",
  "chat.dm.remove_contact_short": "إزالة جهة الاتصال",
  "chat.dm.block_short": "حظر جهة الاتصال",
  "chat.dm.signing_key_refused":
    "قدّم أحدهم مفتاحاً مختلفاً لـ {name}، ورفضه Airhop. تحتفظ هذه المحادثة بالمفتاح الذي كان لديها.",
  "chat.dm.delete_short": "حذف المحادثة",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "مسح الرسائل",
  "chat.clear_confirm": "مسح",
  "chat.group_badge": "مجموعة",
  "chat.more": "المزيد",
  "chat.no_messages": "لا توجد رسائل بعد",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "مسودة: {draft}",
  "chat.presence.nearby_none": "لا أحد بالجوار",
  "chat.presence.active_none": "لا أحد نشط",
  "chat.you": "أنت",
  "chat.a11y.channel": "القناة {name}",
  "chat.a11y.group": "المجموعة {name}",
  "chat.a11y.muted": "مكتومة",
  "chat.a11y.pinned": "مثبّتة",
  "chat.pin_limit": "يمكن تثبيت {max} محادثات كحد أقصى",
  "chat.pin_limit_body": "ألغِ تثبيت إحداها لإفساح المجال.",

  // ---- Chats: start something new ----
  "chat.new.title": "ابدأ شيئًا جديدًا",
  "chat.new.channel": "إنشاء قناة خاصة",
  "chat.new.channel_label": "قناة خاصة",
  "chat.new.channel_desc":
    "غرفة يمكن لأي شخص لديه الرابط الانضمام إليها. أنشئ واحدة، أو انضم برابط وصلك.",
  "chat.new.group": "إنشاء مجموعة خاصة",
  "chat.new.group_label": "مجموعة خاصة",
  "chat.new.group_desc":
    "اختر أشخاصًا بعينهم. حتى 64. عبر البلوتوث، وعبر الإنترنت حين يكون مفعّلًا.",
  "chat.new.place": "اذهب إلى مكان عبر الجيوهاش",
  "chat.new.place_label": "اذهب إلى مكان",
  "chat.new.place_desc": "افتح قناة موقع في أي مكان عبر الجيوهاش الخاص بها.",
  "chat.new.reach": "المدى",
  "chat.new.reach_internet": "يصل إلى الأعضاء عبر البلوتوث والإنترنت.",
  "chat.new.reach_mesh": "يعمل ضمن نطاق البلوتوث، لا عبر الإنترنت.",
  "chat.new.reach_internet_desc":
    "يصل إلى الأعضاء عبر الإنترنت أيضًا. ترى المُرحِّلات أن القناة نشطة، لكنها لا ترى رسائلها ولا من فيها أبدًا.",
  "chat.new.reach_mesh_desc":
    "تبقى على الشبكة المحلية. الأكثر خصوصية، لا شيء يغادر نطاق البلوتوث.",
  "chat.new.join_link": "الانضمام إلى قناة خاصة برابط دعوة",
  "chat.new.back_to_chooser": "العودة إلى الاختيار",
  "chat.new.create_channel": "إنشاء قناة",
  "chat.new.name_required": "أدخل اسم القناة أولًا",
  "chat.new.name_taken": "هذا الاسم مستخدم بالفعل",
  "chat.new.create": "إنشاء",
  "chat.new.e2ee": "مشفّرة من طرف إلى طرف. الأعضاء وحدهم يمكنهم قراءة الرسائل.",
  "chat.new.invite_only":
    "بالدعوة فقط. أي شخص تشاركه الرابط يمكنه الانضمام. وتبقى مخفية عن الجميع، حتى عن النظراء القريبين.",
  "chat.new.name_exists": "توجد قناة بهذا الاسم بالفعل.",
  "chat.new.reach_bluetooth_chip": "البلوتوث فقط",
  "chat.new.reach_internet_chip": "بلوتوث + إنترنت",
  "chat.new.have_link": "الانضمام برابط دعوة",

  // ---- Chats: join by link ----
  "chat.join.title": "الانضمام برابط",
  "chat.join.not_airhop": "هذا ليس رابط Airhop.",
  "chat.join.reach_internet": "يصل إلى الأعضاء عبر البلوتوث والإنترنت.",
  "chat.join.reach_mesh": "يبقى ضمن نطاق البلوتوث.",
  "chat.join.contact_card":
    "رمز جهة اتصال. يضيفهم إلى جهات اتصالك ويفتح المحادثة.",
  "chat.join.unverified": "تعذّر التحقق من هذا الرابط",
  "chat.join.unverified_body":
    "رمز جهة الاتصال لا يطابق مفاتيحه، لذلك لم يُضَف. اطلب منهم إرسال رمز جديد.",
  "chat.join.paste": "لصق من الحافظة",
  "chat.join.join": "انضمام",
  "chat.join.public_channel": "قناة عامة {name}. يمكن لأي شخص بالجوار قراءتها.",
  "chat.join.private_channel": "قناة خاصة {name}. {reach}",
  "chat.join.dm_with": "رسالة مباشرة مع {name}.",
  "chat.join.joined_as": "انضممت باسم {name}",
  "chat.join.name_clash_body":
    "أنت بالفعل في {name} مختلفة. أسماء القنوات مجرد تسميات، لذلك فتحت هذه الدعوة قناتها الخاصة وبقيت التي كنت فيها كما هي.",
  "chat.join.paste_hint":
    "يبدأ رابط Airhop بـ airhop://. الصق رابطًا هنا، أو راجع ما عبّأه هنا رابطٌ ضغطت عليه.",
  "chat.join.key_note":
    "دعوة القناة الخاصة تحمل المفتاح، لذلك الانضمام فوري ولا يُطلب شيء من أحد آخر.",
  "chat.join.offline_note":
    "يعمل دون اتصال. يُقرأ الرابط على هذا الجهاز، وتصل القناة بحسب ما أعدّه منشئها.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "تعذّر فتح تلك الخلية. حاول بعد قليل.",
  "chat.jump.title": "اذهب إلى مكان",
  "chat.jump.globe": "اختر على الكرة الأرضية",
  "chat.jump.globe_note": "أدِرها إلى أي مكان. تعمل دون إنترنت.",
  "chat.jump.saved": "الأماكن المحفوظة",
  "chat.jump.nearby": "بالجوار",
  "chat.jump.anywhere": "افتح قناة موقع عامة في أي مكان، حتى مكان لست فيه.",
  "chat.jump.geohash_note":
    "أدخل الجيوهاش الخاص به. كل من يقع موقعه في تلك الخلية يشارك القناة.",
  "chat.jump.teleport_note":
    "ستظهر كمنتقل عن بُعد، لا كقريب. وتصل القناة عبر الإنترنت فقط.",
  "chat.jump.level_cell": "خلية {level}",
  "chat.jump.already_here": "أنت هنا بالفعل. اذهب يفتح قناة {name} الخاصة بك.",
  "chat.jump.dir.n": "ش",
  "chat.jump.dir.ne": "ش ق",
  "chat.jump.dir.e": "ق",
  "chat.jump.dir.se": "ج ق",
  "chat.jump.dir.s": "ج",
  "chat.jump.dir.sw": "ج غ",
  "chat.jump.dir.w": "غ",
  "chat.jump.dir.nw": "ش غ",
  "chat.jump.open_n": "افتح الخلية الواقعة إلى الشمال",
  "chat.jump.open_ne": "افتح الخلية الواقعة إلى الشمال الشرقي",
  "chat.jump.open_e": "افتح الخلية الواقعة إلى الشرق",
  "chat.jump.open_se": "افتح الخلية الواقعة إلى الجنوب الشرقي",
  "chat.jump.open_s": "افتح الخلية الواقعة إلى الجنوب",
  "chat.jump.open_sw": "افتح الخلية الواقعة إلى الجنوب الغربي",
  "chat.jump.open_w": "افتح الخلية الواقعة إلى الغرب",
  "chat.jump.open_nw": "افتح الخلية الواقعة إلى الشمال الغربي",
  "chat.jump.open_place": "فتح {name}",
  "chat.jump.remove_place": "إزالة {name} من الأماكن المحفوظة",
  "chat.jump.go": "اذهب",
  "chat.jump.how":
    "للعثور على جيوهاش: افتح قناة موقع > اضغط على اسمها > انسخه من هناك.",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "اسحب للتدوير · اقرص للتكبير · انقر للتركيز",
  "chat.globe.zoom_in": "كبّر لاختيار خلية",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "اذهب إلى {cell}",
  "chat.globe.larger": "خلية أكبر",
  "chat.globe.smaller": "خلية أصغر",
  "chat.globe.label": "الكرة الأرضية، مركزها {cell}",
  "chat.globe.adjust": "اسحب لأعلى أو لأسفل لتغيير حجم الخلية",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "تعذّر الوصول إلى كل الأعضاء. حاول مرة أخرى وهم بالجوار.",
  "chat.group.you_were_added": "تمت إضافتك إلى {name}.",
  "chat.timer.you_set_1": "ضبطت الرسائل المؤقتة على يوم واحد",
  "chat.timer.you_set_7": "ضبطت الرسائل المؤقتة على 7 أيام",
  "chat.timer.you_set_30": "ضبطت الرسائل المؤقتة على 30 يومًا",
  "chat.timer.you_off": "أوقفت الرسائل المؤقتة",
  "chat.timer.you_set_local_1":
    "ضبطت الرسائل المؤقتة على يوم واحد على هذا الهاتف",
  "chat.timer.you_set_local_7":
    "ضبطت الرسائل المؤقتة على 7 أيام على هذا الهاتف",
  "chat.timer.you_set_local_30":
    "ضبطت الرسائل المؤقتة على 30 يومًا على هذا الهاتف",
  "chat.timer.you_off_local": "أوقفت الرسائل المؤقتة على هذا الهاتف",
  "chat.timer.peer_set_1": "ضبط {name} الرسائل المؤقتة على يوم واحد",
  "chat.timer.peer_set_7": "ضبط {name} الرسائل المؤقتة على 7 أيام",
  "chat.timer.peer_set_30": "ضبط {name} الرسائل المؤقتة على 30 يومًا",
  "chat.timer.peer_off": "أوقف {name} الرسائل المؤقتة",
  "chat.timer.sheet_shared":
    "للرسائل المرسلة من الآن فصاعدًا، على الهاتفين. يُحسب وقت كل رسالة من إرسالها على هاتف المرسل، ومن قراءتها لأول مرة على الهاتف الآخر. لا يمكن منع لقطات الشاشة.",
  "chat.timer.sheet_pending":
    "ضُبط على هذا الهاتف. سيصل إلى {name} في المرة القادمة التي تتصلان فيها، ثم يُطبَّق على الهاتفين.",
  "chat.timer.sheet_bitchat":
    "على هذا الهاتف فقط. تطبيق {name} لا يدعم المؤقتات المشتركة.",
  "chat.timer.sheet_local":
    "على هذا الهاتف فقط حاليًا. إذا كان تطبيق {name} يدعم المؤقتات المشتركة، فسيصل إليه المؤقت في المرة القادمة التي تتصلان فيها.",
  "chat.group.invited": "أنت مدعو إلى {name}.",
  "chat.group.invited_you": "دعاك إلى {name}",
  "chat.group.decline": "رفض",
  "chat.group.decline_title": "رفض الدعوة إلى {name}؟",
  "chat.group.decline_body":
    "{name} ليس ضمن جهات اتصالك. احظره أيضًا، ولن تصلك منه دعوات أو رسائل بعد الآن.",
  "chat.group.decline_block": "رفض وحظر",
  "chat.group.you_were_removed":
    "تمت إزالتك من {name}. لم يعد بإمكانك القراءة أو الإرسال هنا.",
  "chat.group.removed_you": "أزالك من {name}",
  "chat.group.add_failed": "تعذّرت إضافتهم",
  "chat.group.add_failed_body":
    "لم يتغير شيء. إما أنهم غير متاحين الآن، أو أن المجموعة مكتملة عند 64، أو أنك لست منشئها.",
  "chat.group.remove_failed": "تعذّرت إزالتهم",
  "chat.group.remove_failed_body":
    "لم يتغير شيء. من أنشأ المجموعة وحده يمكنه تغيير من فيها.",
  "chat.group.leave_creator_body":
    "مغادرة {name}؟ أنت من أنشأ هذه المجموعة، ومنشئها وحده يمكنه إضافة الأعضاء أو إزالتهم، لذا لن يتمكن أحد من ذلك بعد مغادرتك. وسيُزال سجلها من هذا الجهاز.",
  "chat.group.e2ee":
    "مشفّرة من طرف إلى طرف. الأعضاء وحدهم يمكنهم قراءة الرسائل.",
  "chat.group.cap":
    "حتى 64 شخصًا تختارهم بنفسك. لا يوجد رابط دعوة، فلا ينضم أحد لأن أحدهم أعاد توجيه رابط إليه.",
  "chat.group.reach":
    "الأعضاء ضمن نطاق البلوتوث يستلمون الرسائل مباشرة. والبقية يستلمونها عبر الإنترنت حين يكون مفعّلًا، أو بمجرد عودتهم إلى النطاق.",
  "chat.group.members_label": "الأعضاء",
  "chat.group.none_in_range":
    "لا أحد ضمن النطاق. يجب أن يكون الأعضاء بالجوار عند إنشائك المجموعة.",
  "chat.group.create_title": "إنشاء مجموعة",
  "chat.group.name_placeholder": "اسم المجموعة",
  "chat.group.create": "إنشاء",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "شبكة محلية · بلوتوث فقط",
  "chat.scope.mesh_desc":
    "يصل إلى الأجهزة ضمن نطاق البلوتوث (نحو 10 إلى 100 متر). لا يحتاج إنترنت. مثالي للتنسيق المحلي.",
  "chat.scope.block": "حي سكني · ~100 م",
  "chat.scope.block_desc":
    "تغطية على مستوى الحي. تُجسَّر الرسائل عبر الإنترنت ليتمكن النظراء خارج نطاق البلوتوث لكن القريبون من المشاركة.",
  "chat.scope.neighborhood": "منطقة · ~1 كم",
  "chat.scope.neighborhood_desc":
    "تغطية على مستوى المنطقة. مدعومة بالمُرحِّلات ليكون النظراء في أنحائها متاحين حتى دون وصلة بلوتوث مباشرة.",
  "chat.scope.city": "مدينة · ~10 كم",
  "chat.scope.city_desc":
    "قناة على مستوى المدينة. تستخدم مُرحِّلات إنترنت محدّدة جغرافيًا للوصول إلى النظراء في أنحاء الحاضرة.",
  "chat.scope.province": "محافظة أو ولاية · ~100 كم",
  "chat.scope.province_desc":
    "تغطية على مستوى المحافظة أو الولاية. مجسّرة عبر الإنترنت لمدى إقليمي يمتد مئات الكيلومترات.",
  "chat.scope.country": "دولة أو إقليم · ~1000 كم",
  "chat.scope.country_desc":
    "تغطية على مستوى الدولة. يمكن لأي مستخدم Airhop أو bitchat في الإقليم الانضمام وقراءة الرسائل.",
  "chat.transport.bluetooth": "البلوتوث فقط",
  "chat.transport.both": "بلوتوث + إنترنت",
  "chat.transport.internet": "الإنترنت فقط",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "الأمر /{cmd}: {hint}",
  "chat.cmd.hug_hint": "أرسل عناقًا دافئًا",
  "chat.cmd.slap_hint": "اصفع بسمكة كبيرة",
  "chat.cmd.emote_needs_target": "حدّد الشخص، مثل /{command} @الاسم",
  "chat.status.sending": "جارٍ الإرسال…",
  "chat.status.undo_send": "تراجع عن الإرسال",
  "chat.status.undo": "تراجع",
  "chat.status.sent": "أُرسلت",
  "chat.status.received": "استُلمت",
  "chat.status.failed": "فشلت",
  "chat.status.canceled": "أُلغيت",
  "chat.status.waiting": "بالانتظار",
  "chat.status.sending_short": "إرسال",
  "chat.status.receiving": "استقبال",
  "chat.thread.not_available": "غير متاح هنا",
  "chat.thread.relay_no_media":
    "عقدة التمرير تنقل الرسائل لكنها لا تفتح المرفقات ولا الرسائل الصوتية.",
  "chat.thread.private_channel": "قناة خاصة",
  "chat.thread.location_channel": "قناة موقع",
  "chat.thread.public_channel": "قناة عامة",
  "chat.thread.notices": "إعلانات هذه القناة",
  "chat.thread.invite": "دعوة شخص إلى هذه القناة",
  "chat.thread.location_off": "الموقع معطّل · الوصول إلى القريبين فقط",
  "chat.thread.not_in_range": "ليس بالجوار. جارٍ التسليم عبر الإنترنت.",
  "chat.thread.not_nearby":
    "ليس بالجوار. سنسلّم الرسالة عند عودته إلى النطاق أو اتصاله بالإنترنت.",
  "chat.thread.no_keys":
    "يلزم أن تكون ضمن نطاق البلوتوث، أو أن تمسح رمزهم، لمراسلتهم.",
  "chat.geo.card_received":
    "شارك {name} جهة اتصاله. شارك جهتك بالمقابل لتبقيا على تواصل بعد أن يتحرك أي منكما.",
  "chat.geo.exchange_complete":
    "تم تبادل جهات الاتصال. يمكنكما الوصول إلى بعضكما من أي مكان الآن.",
  "chat.geo.keep_person": "احتفظ بهذا الشخص",
  "chat.geo.keep_person_desc":
    "شارك جهة اتصالك لتبقيا على تواصل بعد أن يتحرك أي منكما. سيعرف هويتك الدائمة.",
  "chat.geo.card_sent": "تمت المشاركة · بانتظار جهته",
  "chat.thread.left_cell":
    "لقد غادرت هذه المنطقة، فلم يعد بإمكانهم الوصول إليك هنا. تبادلا جهات الاتصال لتبقيا على تواصل من أي مكان.",
  "chat.thread.no_route":
    "تعذّر الوصول إليهم الآن. ستُرسل الرسالة عند توفر مسار.",
  "chat.thread.empty": "لا توجد رسائل بعد",
  "chat.thread.empty_desc": "ابدأ محادثة مشفّرة.",
  "chat.thread.jump_latest": "الانتقال إلى أحدث رسالة",
  "chat.thread.nostr_key": "مفتاح Nostr العام",
  "chat.thread.in_range": "ضمن النطاق",
  "chat.thread.message": "رسالة",
  "chat.thread.message_placeholder": "رسالة…",
  "chat.thread.length_full": "الرسالة ممتلئة",
  "chat.thread.waiting_for": "بانتظار عودة {name} · {percent}",
  "chat.transfer.progress": "{done} من {total}",
  "chat.transfer.speed": "{size}/ث",
  "chat.transfer.left": "متبقٍ {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "نظير",
  "chat.thread.cancel_transfer": "إلغاء {name}",
  "chat.thread.hide_transfer": "إخفاء التقدّم",
  "chat.thread.hide_transfer_hint": "سيصل الملف رغم ذلك",
  "chat.thread.bridged": "مجسّرة",
  "chat.thread.invite_body":
    "انضم إليّ في {channel} على Airhop — مراسلة خاصة عبر الشبكة تعمل دون إنترنت أولًا.",
  "chat.thread.view_info": "عرض معلومات {name}",
  "chat.board.urgent_one": "إعلان عاجل من {author} · {content}",
  "chat.board.urgent_one_anon": "إعلان عاجل · {content}",
  "chat.thread.say_something": "قل شيئًا في {channel}.",
  "chat.thread.unconfirmed_since": "لم يُؤكَّد أي تسليم منذ {date}",
  "chat.thread.no_reach": "لا نظراء بالجوار · لم يستلمها أحد بعد",
  "chat.thread.channel_needs_internet":
    "الإنترنت معطّل · هذه القناة تصل فقط إلى من هم ضمن نطاق البلوتوث",
  "chat.thread.cell_needs_internet":
    "الإنترنت معطّل · هذه الخلية متاحة عبر الإنترنت فقط",
  "chat.thread.geo_dm_needs_internet":
    "الإنترنت معطّل · هذه المحادثة تُنقل عبر الإنترنت فقط",
  "chat.thread.via_gateway":
    "الإنترنت معطّل · جهاز قريب ينقل هذا عبر الإنترنت نيابة عنك",
  "chat.thread.group_queued":
    "لا أحد من هذه المجموعة بالجوار بعد. ستصلهم عندما يكونون كذلك.",
  "chat.thread.no_group_key": "لم تعد في هذه المجموعة، لذلك لا يمكن إرسال هذا",
  "chat.thread.no_reach_offline":
    "الإنترنت معطّل ولا نظراء بالجوار · لم يستلمها أحد بعد",
  "chat.thread.mention": "الإشارة إلى {name}",
  "chat.thread.someone_talking": "{hold}. {name} يتحدث الآن.",
  "chat.thread.attach_note":
    "لا تُرسل الفيديوهات والملفات إلا ضمن نطاق البلوتوث. أما الصور والرسائل الصوتية فتصل أيضًا إلى جهات الاتصال عبر الإنترنت ما دمت متصلًا.",
  "chat.thread.media_securing":
    "جارٍ إعداد التشفير مع هذا الشخص أولًا. حاول بعد قليل.",
  "chat.thread.media_unsupported":
    "لا يستطيع تطبيقهم استقبال الصور أو الملاحظات الصوتية المشفّرة، لذلك لم يُرسَل هذا.",
  "chat.thread.media_tor":
    "لا يمكن إرسال الصور والرسائل الصوتية عبر الإنترنت أثناء تشغيل Tor.",
  "chat.thread.message_peer": "مراسلة {name}",
  "chat.thread.send": "إرسال الرسالة",
  "chat.thread.group": "مجموعة",
  "chat.bridge.nearby_only": "بالجوار فقط: أبقِ هذه الرسالة خارج جسر الشبكة",
  "chat.bridge.nearby_label": "بالجوار فقط · تبقى على البلوتوث",
  "chat.bridge.bridging_label":
    "يجري التجسير إلى المناطق القريبة · اضغط للجوار فقط",
  "chat.screenshot.you_took": "التقطت لقطة شاشة",
  "chat.screenshot.you_took_private": "التقطت لقطة شاشة · لم يُبلَّغ أحد",
  "chat.screenshot.peer_took": "التقط {name} لقطة شاشة",
  "chat.screenshot.notified_dm":
    "أُبلغ {name} بأنك التقطت لقطة شاشة لهذه المحادثة.",
  "chat.screenshot.notified": "أُبلغ كل من في هذه القناة بأنك التقطت لقطة شاشة.",
  "chat.screenshot.not_notified":
    "لم يُبلَّغ أحد. هذه القناة عامة، والإعلان عن لقطة شاشة سيسجّل أنك كنت هنا.",
  "chat.thread.error": "خطأ",
  "chat.thread.go_back": "رجوع",
  "chat.bubble.via_bridge": "عبر جسر الشبكة",
  "chat.bubble.view_profile": "عرض ملف {name}",
  "chat.bubble.forwarded": "معاد توجيهها",
  "chat.bubble.attachment": "مرفق",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "اضغط مرتين مع الاستمرار لمزيد من الخيارات",
  "chat.bubble.more_options": "مزيد من الخيارات",
  "chat.bubble.open_link": "فتح {link}",
  "chat.bubble.link_confirm_body":
    "يُفتح في متصفحك، خارج Airhop. يمكن للموقع رؤية عنوان IP الخاص بك.",
  "chat.bubble.link_confirm_open": "فتح",
  "chat.bubble.status_delivered": "سُلّمت",
  "chat.bubble.status_read": "قُرئت",
  "chat.bubble.failed_retry": "فشل الإرسال. اضغط لإعادة المحاولة.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "معلومات الرسالة",
  "chat.info.delivered_to": "سُلّمت إلى {name}",
  "chat.info.read_by": "قرأها {name}",
  "chat.info.group_reach_desc": "متاح الآن، وليس تأكيد تسليم",
  "chat.info.group_alone": "لا أعضاء آخرون",
  "chat.info.today_at": "اليوم {time}",
  "chat.info.sending": "جارٍ الإرسال…",
  "chat.info.failed": "فشل الإرسال",
  "chat.info.courier": "حملها شخص آخر",
  "chat.info.courier_desc": "سُلّمت إلى الشبكة للتوصيل قدر المستطاع",
  "chat.info.sent": "أُرسلت",
  "chat.info.queued": "بانتظار الإرسال",
  "chat.info.queued_desc": "محفوظة على هذا الهاتف حتى يتوفر مسار إليهم",
  "chat.info.waiting": "بالانتظار…",
  "chat.info.reclaimed": "تم الاسترجاع",
  "chat.info.reclaimed_desc": "استرجعت هذه الدفعة إلى محفظتك، لذلك لن تُسلَّم",
  "chat.action.info": "معلومات الرسالة",
  "chat.action.save_photos": "حفظ في الصور",
  "chat.action.save_copy": "حفظ نسخة",
  "chat.action.forward": "إعادة توجيه",
  "chat.action.select": "تحديد",
  "chat.select.cancel": "إلغاء التحديد",
  "chat.action.reply": "رد",
  "chat.action.react": "التفاعل بـ {emoji}",
  "chat.reply.replying_to": "الرد على {name}",
  "chat.reply.cancel": "إلغاء الرد",
  "chat.reply.a11y": "ردًا على {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "عرض الرسالة المقتبسة",
  "chat.reaction.chip": "تفاعل {emoji}",
  "chat.preview.reaction": "تفاعل بـ {emoji}",
  "chat.preview.ecash": "النقد الإلكتروني",
  "chat.remote_media.body": "تمت مشاركته من bitchat. لا يستطيع Airhop فتحه.",
  "chat.remote_media.tap_load": "اضغط للتحميل",
  "chat.remote_media.loading": "جارٍ التحميل…",
  "chat.remote_media.failed": "تعذّر التحميل. اضغط لإعادة المحاولة.",
  "chat.remote_media.internet_off": "الإنترنت متوقف",
  "chat.remote_media.tor_paused": "متوقف أثناء تشغيل Tor",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "الكاميرا",
  "chat.attach.camera_desc": "التقط صورة أو فيديو",
  "chat.attach.camera_desc_photo": "التقط صورة",
  "chat.attach.video": "تسجيل فيديو",
  "chat.attach.video_desc": "سجّل مقطعًا قصيرًا",
  "chat.attach.library": "مكتبة الصور",
  "chat.attach.library_desc": "اختر من مكتبتك",
  "chat.attach.document": "مستند",
  "chat.attach.document_desc": "أرسل أي ملف أو PDF",
  "chat.attach.voice": "ملاحظة صوتية",
  "chat.attach.voice_desc": "سجّل ملاحظة صوتية وأرسلها",
  "chat.attach.ecash": "إرسال نقد إلكتروني",
  "chat.attach.ecash_desc": "أرسل ساتس Cashu من محفظتك",
  "chat.attach.location": "الموقع",
  "chat.attach.location_desc": "أرسل مكانك الآن",
  "chat.attach.live": "بث مباشر",
  "chat.attach.live_desc": "بث الكاميرا للأشخاص القريبين",
  "chat.attach.title": "إرفاق",
  "chat.attach.send_anyway": "أرسل على أي حال",
  "chat.attach.bitchat_unopenable": "قد لا يتمكنوا من فتح هذا",
  "chat.attach.bitchat_unopenable_body":
    "{name} يستخدم bitchat، وهو يعرض الصور والملاحظات الصوتية لكنه يدرج ما عداها كملف لا يستطيع فتحه. سيصل الملف، لكنهم قد لا يتمكنوا من عرضه.",
  "chat.attach.file": "إرفاق ملف",
  "chat.attach.unavailable": "المرفقات غير متاحة هنا",
  "chat.attach.not_sent": "لم يُرسل المرفق",
  "chat.attach.empty_file": "هذا الملف فارغ، فلا يوجد ما يُرسل.",
  "chat.attach.read_failed": "حدث خطأ ما أثناء قراءة ذلك الملف. جرّب ملفًا آخر.",
  "chat.attach.caption": "أضف تعليقًا…",
  "chat.attach.send": "إرسال المرفق",
  "chat.attach.generic": "مرفق",
  "chat.video_prep.preparing": "جارٍ تجهيز الفيديو",
  "chat.video_prep.retrying": "جارٍ تصغير الحجم أكثر",
  "chat.video_prep.waiting": "بانتظار تجهيز الفيديو",
  "chat.video_prep.cancel": "أوقف تجهيز هذا الفيديو",
  "chat.video_prep.too_large": "تعذّر تصغير هذا الفيديو بما يكفي لإرساله.",
  "chat.video_prep.unreadable": "تعذّر فتح هذا الفيديو. جرّب فيديو آخر.",
  "chat.video_prep.failed":
    "حدث خطأ ما أثناء تجهيز ذلك الفيديو. حاول مرة أخرى.",
  "chat.video_prep.interrupted":
    "غادرت Airhop قبل أن يجهز الفيديو. حاول إرساله مرة أخرى.",
  "chat.trim.play": "شغّل المعاينة",
  "chat.trim.pause": "أوقف المعاينة مؤقتًا",
  "chat.trim.start": "بداية المقطع",
  "chat.trim.end": "نهاية المقطع",
  "chat.media.view_full": "عرض الصورة بملء الشاشة",
  "chat.media.gone_photo": "الصورة ليست على هذا الجهاز",
  "chat.media.gone_video": "الفيديو ليس على هذا الجهاز",
  "chat.media.gone_voice": "الملاحظة الصوتية ليست على هذا الجهاز",
  "chat.media.gone_file": "الملف ليس على هذا الجهاز",
  "chat.media.gone_note": "أُزيل من هذا الهاتف، أو لم يُنقل من هاتفك القديم",
  "chat.media.ask_resend": "اسأل مرة أخرى",
  "chat.media.resend_draft": "هل يمكنك إرسال {kind} مرة أخرى؟",
  "chat.media.kind_photo": "الصورة",
  "chat.media.kind_video": "الفيديو",
  "chat.media.kind_voice": "الملاحظة الصوتية",
  "chat.media.kind_file": "الملف",
  "chat.media.pause_voice": "إيقاف الملاحظة الصوتية مؤقتًا",
  "chat.media.play_voice": "تشغيل الملاحظة الصوتية",
  "chat.media.pause_video": "إيقاف الفيديو مؤقتًا",
  "chat.media.play_video": "تشغيل الفيديو",
  "chat.media.voice_back": "رجوع 5 ثوانٍ",
  "chat.media.voice_forward": "تقديم 5 ثوانٍ",
  "chat.media.image": "صورة",
  "chat.media.tap_load_photo": "اضغط لتحميل الصورة",
  "chat.media.tap_load_voice": "اضغط لتحميل الملاحظة الصوتية",
  "chat.media.open_document": "فتح {name}",
  "chat.media.document": "مستند",
  "chat.media.tap_load_video": "اضغط لتحميل الفيديو",
  "chat.media.video": "فيديو",
  "chat.media.photo": "صورة",
  "chat.media.close_photo": "إغلاق الصورة",
  "chat.media.save_photo": "حفظ الصورة في صورك",
  "chat.media.share_photo": "مشاركة الصورة",
  "chat.media.saved_videos": "حُفظ في مقاطع الفيديو",
  "chat.media.saved_photos": "حُفظ في صورك",
  "chat.media.not_saved": "لم يُحفظ",
  "chat.media.cant_open": "تعذّر فتح الملف",
  "chat.media.no_app": "لا يوجد على هذا الجهاز تطبيق يفتح هذا الملف أو يشاركه.",
  "chat.media.open_failed": "تعذّر فتح الملف. ربما مُسح من ذاكرة التخزين المؤقت.",
  "media.blocked.nostr_only":
    "أنت تعرف هذا الشخص عبر مُرحِّل فقط. النص وحده متاح. الصور والملفات والملاحظات الصوتية تتطلب بلوتوث.",
  "media.blocked.private_channel":
    "المرفق المُذاع موقَّع لكنه غير مشفّر، لذا إرساله إلى قناة خاصة سيضعه في العلن بينما يبقى النص هنا مشفّرًا.",
  "media.blocked.private_group":
    "المرفق المُذاع موقَّع لكنه غير مشفّر، لذا إرساله إلى مجموعة خاصة سيضعه في العلن بينما يبقى النص هنا مشفّرًا.",
  "media.blocked.group_voice":
    "يصل الصوت المباشر إلى أعضاء المجموعة ضمن نطاق البلوتوث. لا أحد من هذه المجموعة ضمن النطاق الآن. الرسالة الصوتية إلى مجموعة تحتاج إلى الإنترنت.",
  "media.blocked.group_voice_tor":
    "يصل الصوت المباشر إلى أعضاء المجموعة ضمن نطاق البلوتوث. لا أحد من هذه المجموعة ضمن النطاق الآن. لا يمكن إرسال رسالة صوتية عبر الإنترنت أثناء تشغيل Tor.",
  "media.blocked.group_voice_off":
    "التحدث في مجموعة يستخدم الصوت المباشر، وهو متوقف. شغّله من الإعدادات للوصول إلى الأعضاء ضمن نطاق البلوتوث.",
  "media.blocked.location_channel":
    "قناة الموقع تصل إلى الناس عبر الإنترنت، والصور والملفات والملاحظات الصوتية تنتقل عبر البلوتوث، فلن تصل أبدًا.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "تمت مشاركة الموقع",
  "chat.location.received_summary": "شارك موقعه",
  "chat.location.title": "الموقع",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "فتح في الخرائط",
  "chat.location.no_forward": "لا تُعاد المواقع توجيهًا",
  "chat.location.no_forward_body":
    "يُرسل الموقع إلى شخص واحد. شارك موقعك أنت بدلًا من ذلك إن أردت أن يحصل عليه شخص آخر.",
  "chat.location.no_fix": "اسمح بالموقع لترى كم يبعد هذا",
  "chat.location.send_title": "أرسل موقعك",
  "chat.location.send_body":
    "سيرى {name} نقطة واحدة: مكانك الآن. ولا يستمر في التحديث.",
  "chat.location.send": "إرسال الموقع",
  "chat.location.finding": "جارٍ تحديد موقعك…",
  "chat.location.no_location": "تعذّر الحصول على موقعك",
  "chat.location.no_location_body":
    "اسمح بالوصول إلى الموقع وتأكد من تفعيل خدمات الموقع، ثم حاول مرة أخرى.",
  "chat.location.not_delivered": "تعذّر إرسال موقعك",
  "chat.location.not_delivered_body":
    "الموقع لا يستحق الإرسال إلا وهو حديث، لذلك لا يُحفظ لوقت لاحق. حاول مرة أخرى عندما يكون {name} متاحًا.",
  "chat.location.direction.n": "شمالًا",
  "chat.location.direction.ne": "شمال شرق",
  "chat.location.direction.e": "شرقًا",
  "chat.location.direction.se": "جنوب شرق",
  "chat.location.direction.s": "جنوبًا",
  "chat.location.direction.sw": "جنوب غرب",
  "chat.location.direction.w": "غربًا",
  "chat.location.direction.nw": "شمال غرب",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "أُرسل الرنين",
  "chat.ring.received_summary": "رنّ لك",
  "chat.ring.alert.title": "{sender} يرنّ لك",
  "chat.ring.alert.body": "تحقق من رسائلك",
  "chat.ring.alert.open": "فتح",
  "chat.ring.alert.snooze": "تأجيل لمدة ساعة واحدة",
  "chat.ring.sent_snoozed": "أُرسل الرنين · مؤجَّل",
  "chat.ring.sent_too_soon": "أُرسل الرنين · مبكر جدًا",
  "chat.ring.sent_not_allowed": "أُرسل الرنين · غير مسموح",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "الملاحظات الصوتية غير متاحة هنا",
  "chat.voice.hold_live": "اضغط مع الاستمرار للتحدث مباشرة",
  "chat.voice.hold_record": "اضغط مع الاستمرار لتسجيل ملاحظة صوتية",
  "chat.voice.cancel_recording": "إلغاء التسجيل",
  "chat.voice.slide_cancel": "اسحب للإلغاء",
  "chat.voice.release_cancel": "أفلت للإلغاء",
  "chat.voice.a11y_toggle": "اضغط مرتين لبدء التحدث أو إيقافه.",
  "chat.voice.limit_reached": "بلغت حد الدقيقتين، أفلت للإرسال",
  "chat.voice.limit_sent": "بلغت حد الدقيقتين، أُرسلت الملاحظة",
  "chat.voice.stop_send": "إيقاف التسجيل والإرسال",
  "chat.voice.not_recorded": "لم تُسجَّل الملاحظة الصوتية",
  "chat.video_note.hold": "اضغط مطولاً لتسجيل ملاحظة فيديو",
  "chat.video_note.a11y_toggle": "انقر مرتين لبدء التسجيل أو إيقافه.",
  "chat.video_note.not_recorded": "لم تُسجَّل ملاحظة الفيديو",
  "chat.video_note.limit_sent": "انتهى الوقت، أُرسلت ملاحظة الفيديو",
  "chat.video_note.a11y": "ملاحظة فيديو، انقر مرتين للصوت",
  "chat.video_note.sound_on": "تفعيل الصوت",
  "chat.video_note.sound_off": "تعطيل الصوت",
  "chat.live_video.preview": "فيديو مباشر",
  "chat.live_video.badge": "مباشر",
  "chat.live_video.reconnecting": "جارٍ إعادة الاتصال…",
  "chat.live_video.a11y": "{name} يبث مباشرة. انقر مرتين للمشاهدة.",
  "chat.live_video.live_from": "{name} يبث مباشرة",
  "chat.live_video.sound": "الصوت",
  "chat.live_video.ended": "انتهى البث",
  "chat.live_video.title": "فيديو مباشر",
  "chat.live_video.go_live": "ابدأ البث",
  "chat.live_video.end": "إنهاء",
  "chat.live_video.ending": "جارٍ الإنهاء…",
  "chat.live_video.end_title": "إنهاء الفيديو المباشر؟",
  "chat.live_video.end_body":
    "الإنهاء يُبقي التسجيل في هذه المحادثة. أما التجاهل فيطلب من كل من يشاهد حذفه.",
  "chat.live_video.discard": "تجاهل",
  "chat.live_video.keep": "متابعة البث",
  "chat.live_video.audience_room": "يمكن لكل من في نطاق البلوتوث المشاهدة.",
  "chat.live_video.audience_dm": "يمكن لـ {name} وحده المشاهدة.",
  "chat.live_video.nobody": "لا أحد في النطاق للمشاهدة الآن.",
  "chat.live_video.quality_low": "منخفضة",
  "chat.live_video.quality_medium": "متوسطة",
  "chat.live_video.quality_high": "عالية",
  "chat.live_video.quality_low_hint":
    "تصل إلى أشخاص على بُعد عدة قفزات عبر البلوتوث",
  "chat.live_video.quality_medium_hint":
    "أوضح، للمشاهدين عبر Wi-Fi Aware أو شبكة Wi-Fi نفسها",
  "chat.live_video.quality_high_hint":
    "الأوضح، للمشاهدين عبر Wi-Fi Aware أو شبكة Wi-Fi نفسها",
  "chat.live_video.quality_needs_wifi": "تحتاج إلى Wi-Fi قريب",
  "chat.live_video.quality_bluetooth_note":
    "المتوسطة والعالية تحتاجان إلى Wi-Fi قريب",
  "chat.live_video.signal_good": "يواكب",
  "chat.live_video.signal_weak": "يتأخر",
  "chat.live_video.signal_poor": "بطيء جدًا للفيديو، يُرسَل الصوت فقط",
  "chat.live_video.mic": "الميكروفون",
  "chat.live_video.no_sound": "بلا صوت",
  "chat.live_video.flip": "تبديل الكاميرا",
  "chat.live_video.camera_lost": "توقفت الكاميرا، فانتهى البث",
  "chat.live_video.failed": "تعذّر بدء البث المباشر",
  "chat.live_video.kept_here":
    "أطول من أن يُرسَل كملف. يحتفظ كل من شاهد بنسخته الخاصة.",
  "chat.voice.lift_lock": "اسحب لأعلى للتسجيل دون استخدام اليدين",
  "chat.voice.live_speaking": "{name} يتحدث",
  "chat.voice.live_ended": "انتهى",
  "chat.voice.live_stopped": "انتهى الصوت المباشر",
  "voice.unavailable": "الصوت المباشر غير متاح",
  "voice.recording_stopped": "توقف التسجيل",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "الوصول إلى الكاميرا",
  "chat.perm.camera_purpose": "التقاط صورة لإرسالها",
  "chat.perm.photo_label": "الوصول إلى الصور",
  "chat.perm.photo_purpose": "اختيار صورة أو فيديو لإرساله",
  "chat.perm.photo_save_purpose": "حفظ هذا في صورك",
  "chat.perm.mic_label": "الوصول إلى الميكروفون",
  "chat.perm.mic_live_purpose": "التحدث إلى من هم بالجوار",
  "chat.perm.mic_note_purpose": "تسجيل ملاحظة صوتية",
  "chat.perm.video_note_purpose": "لتسجيل ملاحظة فيديو",
  "chat.perm.live_video_purpose": "لبدء بث مباشر",
  "chat.perm.recording_stopped": "توقف التسجيل",
  "chat.perm.record_failed": "تعذّر بدء التسجيل. تحقق من أذونات الميكروفون.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "تم الاستلام",
  "chat.ecash.reclaimed": "تم الاسترجاع",
  "chat.ecash.locked": "مقفلة على شخص آخر",
  "chat.ecash.claiming": "جارٍ الاستلام…",
  "chat.ecash.claim": "استلام",
  "chat.ecash.claim_amount": "استلام {amount} {unit}",
  "chat.ecash.already_claimed": "استُلم بالفعل",
  "chat.ecash.already_claimed_body":
    "كل ما في هذا التوكن موجود في محفظتك بالفعل، فلم يُضَف شيء.",

  // ---- Chats: channel info ----
  "chat.info.about": "حول",
  "chat.info.group_desc":
    "مجموعة خاصة. لا يقرؤها إلا أعضاؤها، عبر البلوتوث أو الإنترنت.",
  "chat.info.teleported_desc":
    "قناة موقع عامة لخلية الجيوهاش هذه. كل من في الخلية، على Airhop أو bitchat، يشاركها عبر الإنترنت. أنت منتقل عن بُعد، لست هنا فعليًا.",
  "chat.info.custom_desc":
    "قناة مخصصة. أي شخص يعرف الاسم يمكنه الانضمام من أي جهاز Airhop أو bitchat.",
  "chat.info.private_e2ee": "خاصة · مشفّرة من طرف إلى طرف",
  "chat.info.public_plain": "عامة · غير مشفّرة",
  "chat.info.teleport_privacy":
    "مكان انتقلت إليه عن بُعد. يصل إلى كل من في هذه الخلية عبر الإنترنت، ولا يصل إلى أحد ضمن نطاق البلوتوث.",
  "chat.info.location_off_privacy":
    "الموقع معطّل، لذا تصل هذه القناة إلى الأجهزة القريبة عبر البلوتوث فقط. فعّل الموقع للوصول إلى خلية منطقتها عبر الإنترنت.",
  "chat.info.invite_privacy":
    "من تدعوهم بالرابط وحدهم يمكنهم القراءة. وتبقى مخفية عن الجميع، حتى عن النظراء القريبين.",
  "chat.info.public_privacy":
    "أي شخص ينضم يمكنه قراءة كل رسالة. استخدم رسالة مباشرة للحديث الخاص؛ الرسائل المباشرة مشفّرة من طرف إلى طرف.",
  "chat.info.remove_member": "إزالة عضو",
  "chat.info.remove_member_body":
    "إزالة {name} من المجموعة؟ يتغير مفتاح المجموعة فلا يعود بإمكانه قراءة الرسائل الجديدة.",
  "chat.info.message_member": "مراسلة {name}",
  "chat.info.remove_member_a11y": "إزالة {name}",
  "chat.info.no_addable":
    "لا نظراء متاحون للإضافة. يجب أن يكون الأعضاء بالجوار.",
  "chat.info.teleported_tag": "{level}  ·  عن بُعد",
  "chat.info.active": "نشط",
  "chat.info.members": "الأعضاء",
  "chat.info.bookmark": "حفظ هذا المكان",
  "chat.info.remove_bookmark": "إزالة من المحفوظات",
  "chat.info.default_notice":
    "لا يمكن مغادرة القنوات الافتراضية. فهي جزء من بروتوكول شبكة Airhop.",
  "chat.info.custom_channel": "قناة مخصصة",
  "chat.info.geohash": "الجيوهاش",
  "chat.info.copy_geohash": "نسخ الجيوهاش",
  "chat.info.relays": "المُرحِّلات",
  "chat.info.show_relays": "عرض المُرحِّلات التي تحمل هذه القناة",
  "chat.info.relay_custom": "مخصص",
  "chat.info.relays_none": "لا شيء. هذه الخلية على البلوتوث فقط الآن.",
  "chat.info.search_members": "البحث في الأعضاء",
  "chat.info.search_members_placeholder": "ابحث في الأعضاء…",
  "chat.info.teleported": "منتقل عن بُعد",
  "chat.info.creator": "المنشئ",
  "chat.info.no_matches": "لا توجد نتائج",
  "chat.info.no_one_here": "لا أحد هنا بعد",
  "chat.info.add_members": "إضافة أعضاء",
  "chat.info.add_selected": "إضافة الأعضاء المحددين",
  "chat.info.add": "إضافة",
  "chat.info.leave_group": "مغادرة المجموعة",
  "chat.info.leave_channel": "مغادرة القناة",
  "chat.info.leave": "مغادرة",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "تتحادثان منذ {date}",
  "chat.contact.verified_since": "موثّق منذ {date}",
  "chat.contact.anonymous": "مجهول",
  "chat.contact.anonymous_desc":
    "اسم مستعار مرتبط بجيوهاش دون هوية دائمة يمكن التحقق منها",
  "chat.contact.verified": "موثّق",
  "chat.contact.verified_desc": "مسحت رمز الاستجابة السريعة الخاص به",
  "chat.contact.verified_desc_compared": "قارنتما الرموز معًا",
  "chat.contact.not_verified": "غير موثّق",
  "chat.contact.not_verified_desc":
    "امسح رمزه، أو قارنا رمزًا في مكالمة، للتأكد أنه هو فعلًا",
  "chat.contact.e2ee": "مشفّرة من طرف إلى طرف",
  "chat.contact.e2ee_nostr": "مغلّفة بـ NIP-17، فلا تستطيع المُرحِّلات قراءتها",
  "chat.contact.e2ee_mesh": "Noise XX، مع Double Ratchet بين أجهزة Airhop",
  "chat.contact.copy_nostr": "نسخ مفتاح Nostr العام",
  "chat.contact.nostr_key": "مفتاح Nostr العام",
  "chat.contact.cell_key_note":
    "هذا المفتاح يخص المنطقة التي التقيتما فيها. يتغير إذا تحرك أي منكما، وتتوقف المحادثة معه. تبادلا جهات الاتصال لتبقيا على تواصل من أي مكان.",
  "chat.contact.peer_name": "اسم النظير",
  "chat.contact.peer_id": "معرّف النظير",
  "chat.contact.rename": "إعادة تسمية",
  "chat.contact.rename_needs_contact":
    "يمكنك إعادة تسمية من تملك مفاتيحهم. تبادلا جهات الاتصال أولًا، عندها يصبح هذا اسمًا تراه أنت وحدك.",
  "chat.contact.rename_needs_keys":
    "لا مفاتيح لجهة الاتصال هذه بعد. راسلهم، أو امسح رمزهم، عندها يمكنك منحهم اسمًا تراه أنت وحدك.",
  "chat.contact.renamed_by_you": "اسمك له",
  "chat.contact.copy_peer_id": "نسخ معرّف النظير",
  "chat.contact.verify": "توثيق جهة الاتصال",
  "chat.contact.allow_ring": "السماح بتنبيهات الرنين",
  "chat.contact.allow_ring_desc":
    "اسمح لهم بجعل هاتفك يرن للفت انتباهك، حتى لو كانت هذه المحادثة صامتة. يبقى الوضع الصامت وعدم الإزعاج ساريين.",
  "chat.contact.allow_ring_needs_keys":
    "لا مفاتيح لجهة الاتصال هذه بعد. راسلهم، أو امسح رمزهم، لتسمح لهم بالرنين لك.",
  "chat.contact.allow_ring_master_off":
    "لا يمكن لأحد أن يجعل هاتفك يرن حتى تشغّل {setting} من الإعدادات.",
  "chat.contact.ring_action": "رنّ",
  "chat.contact.ringing": "يرنّ…",
  "chat.contact.ring_hint_nearby": "يعمل الرنين فقط عندما يكونون قريبين",
  "chat.contact.ring_hint_not_allowed": "لم يسمحوا لك بالرنين لهم",
  "chat.contact.ring_hint_snoozed": "أجّلوا الرنين في الوقت الحالي",
  "chat.contact.ring_hint_too_soon": "تم الرنين لهم قبل لحظات",
  "chat.contact.ring_hint_again_in": "رنّ مجددًا بعد {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "الإعلانات",
  "chat.notices.post_area": "انشر إعلانًا في هذه المنطقة",
  "chat.notices.post_mesh": "انشر إعلانًا على الشبكة",
  "chat.notices.mark_urgent": "وسمه كعاجل",
  "chat.notices.post": "نشر الإعلان",
  "chat.notices.post_short": "نشر",
  "chat.notices.delete": "حذف الإعلان",
  "chat.notices.delete_title": "حذف هذا الإعلان؟",
  "chat.notices.delete_body":
    "سيُطلب من كل من لديه إزالته. لا يمكنك التراجع عن ذلك.",
  "chat.notices.permanent": "دائم",
  "chat.notices.fades_soon": "يختفي قريبًا",
  "chat.notices.1_hour": "ساعة واحدة",
  "chat.notices.6_hours": "6 ساعات",
  "chat.notices.24_hours": "24 ساعة",
  "chat.notices.7_days": "7 أيام",
  "chat.notices.fading": "يختفي",
  "chat.notices.scope_geo": "جغرافي",
  "chat.notices.scope_mesh": "الشبكة",
  "chat.notices.urgent_short": "عاجل",
  "chat.notices.permanent_warning":
    "لا يختفي أبدًا. علني ومرتبط بهذه المنطقة، ولا يمكنك التراجع عنه.",
  "chat.notices.none": "لا إعلانات بعد. انشر واحدًا ليبقى هنا للآخرين.",

  // ---- Chats: search results ----
  "chat.search.photos": "الصور",
  "chat.search.videos": "مقاطع الفيديو",
  "chat.search.audio": "الصوت",
  "chat.search.documents": "المستندات",
  "chat.search.links": "الروابط",
  "chat.search.ecash": "النقد الإلكتروني",
  "chat.search.filter_by": "تصفية حسب {filter}",
  "chat.search.no_photos": "لا صور بعد",
  "chat.search.no_videos": "لا مقاطع فيديو بعد",
  "chat.search.no_audio": "لا مقاطع صوتية بعد",
  "chat.search.no_documents": "لا مستندات بعد",
  "chat.search.no_links": "لا روابط بعد",
  "chat.search.no_ecash": "لا نقد إلكتروني بعد",
  "chat.search.no_photos_matching": "لا صور تطابق «{query}»",
  "chat.search.no_videos_matching": "لا مقاطع فيديو تطابق «{query}»",
  "chat.search.no_audio_matching": "لا مقاطع صوتية تطابق «{query}»",
  "chat.search.no_documents_matching": "لا مستندات تطابق «{query}»",
  "chat.search.no_links_matching": "لا روابط تطابق «{query}»",
  "chat.search.no_ecash_matching": "لا نقد إلكتروني يطابق «{query}»",
  "chat.search.result_a11y": "{chat}، {kind} من {sender}",
  "chat.search.result_mine_a11y": "{chat}، {kind} أرسلتها أنت",
  "chat.search.section_chats": "المحادثات",
  "chat.search.section_messages": "الرسائل",
  "chat.search.section_notices": "الإعلانات",
  "chat.search.hint": "ابحث في الرسائل والمحادثات، أو اختر تصفية من الأعلى.",
  "chat.search.no_results": "لا نتائج لـ «{query}»",
  "chat.search.open_chat": "فتح {name}",
  "chat.search.message_a11y": "{chat}، رسالة من {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}، رسالتك: {snippet}",
  "chat.search.notice_a11y": "إعلان في {chat} من {author}: {snippet}",
  "chat.search.urgent": "عاجل ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "وسم الكل كمقروء",
  "chat.notif.clear_list": "مسح القائمة",
  "chat.notif.title": "الإشعارات",
  "chat.notif.clear_short": "مسح",
  "chat.notif.close": "إغلاق الإشعارات",
  "chat.notif.none": "لا إشعارات بعد",
  "chat.notif.none_desc":
    "الرسائل والإشارات والإعلانات من قنواتك ومحادثاتك تظهر هنا.",
  "chat.notif.new": "جديد",
  "chat.notif.notice_in": "إعلان في {channel}",
  "chat.notif.in_room": "في {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "إعادة التوجيه إلى…",
  "chat.forward.to": "إعادة التوجيه إلى {name}",
  "chat.forward.cant_send_here": "تعذّرت إعادة التوجيه هنا",
  "chat.forward.cant_send_to": "تعذّرت إعادة التوجيه إلى {name}",
  "chat.forward.too_long_for_dm":
    "أطول من أن تُرسل كرسالة مباشرة. أعد توجيهها إلى قناة أو مجموعة بدلًا من ذلك.",
  "chat.forward.too_long_for_public":
    "طويلة جداً لغرفة عامة، إذ ستُخفى كرسالة مزعجة. أعد توجيهها إلى مجموعة بدلاً من ذلك.",
  "chat.forward.channels": "القنوات",
  "chat.forward.groups": "المجموعات",
  "chat.forward.locations": "المواقع",
  "chat.forward.dms": "الرسائل المباشرة",
  "chat.forward.none": "لا محادثات أخرى بعد",
  "chat.forward.app_row": "لم تتم إعادة التوجيه",
  "chat.forward.app_row_body":
    "هذا السطر من Airhop وليس من شخص، فلا يوجد ما يُعاد توجيهه.",
  "chat.forward.has_ecash":
    "تحمل هذه الرسالة نقدًا إلكترونيًا، ومن يستلمه أولًا يحتفظ بالمال، لذا لا يُعاد توجيهها.",
  "chat.forward.public_title": "إعادة التوجيه إلى {name}؟",
  "chat.forward.public_mesh_body":
    "يمكن لأي شخص قريب قراءتها هناك، ولا يمكن استرجاعها.",
  "chat.forward.public_geo_body":
    "يمكن لأي شخص في هذه المنطقة قراءتها هناك، بما في ذلك عبر مُرحِّلات الإنترنت العامة، ولا يمكن استرجاعها.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "جارٍ تشغيل الشبكة…",
  "mesh.banner.no_bluetooth": "لا بلوتوث على هذا الجهاز · الإنترنت فقط",
  "mesh.banner.bluetooth_off": "البلوتوث معطّل · الشبكة غير متاحة",
  "mesh.banner.bluetooth_off_wifi": "البلوتوث معطّل · الشبكة تعمل عبر Wi-Fi",
  "mesh.banner.permission_needed": "إذن البلوتوث مطلوب",
  "mesh.banner.blocked": "البلوتوث محظور · اسمح به من الإعدادات",
  "mesh.banner.advertising_unsupported":
    "هذا الهاتف يرى الآخرين لكن لا يمكن العثور عليه",
  "mesh.banner.paused": "الشبكة متوقفة · أنت غائب",
  "mesh.banner.location_off": "الموقع معطّل · قنوات الموقع تصل إلى القريبين فقط",
  "mesh.banner.battery_saver": "موفّر الطاقة · بحث أقل تكرارًا",
  "mesh.banner.wipe_incomplete":
    "المسح غير مكتمل · قد تبقى بعض البيانات، وتُعاد المحاولة عند إعادة الفتح",
  "mesh.banner.identity_elsewhere":
    "هويتك موجودة على هاتف آخر أيضًا · امسح الهاتف الذي لا تستخدمه",
  "mesh.banner.wifi_off": "Wi-Fi معطّل · الملفات الكبيرة تُرسل أبطأ",
  "mesh.banner.clock_skew":
    "ساعة هذا الهاتف خاطئة · اضبط التاريخ والوقت تلقائيًا",
  "mesh.banner.internet_off": "الإنترنت معطّل · البلوتوث فقط",
  "mesh.banner.relaying": "لا نظراء محليون · جارٍ التمرير عبر Nostr",
  "mesh.banner.tor": "Tor مفعّل · يجري توجيه حركة الإنترنت",
  "mesh.banner.tor_starting": "جارٍ تشغيل Tor · جارٍ الاتصال",
  "mesh.banner.tor_blocked": "تعذّر اتصال Tor · الشبكة تعمل رغم ذلك",
  "mesh.banner.gateway": "بوابة الإنترنت مفعّلة · جارٍ تمرير النظراء القريبين",
  "mesh.banner.bridge": "جسر الشبكة مفعّل · المحادثة العامة موصولة",
  "mesh.banner.background_limits": "قد يوقف {brand} الشبكة في الخلفية",
  "mesh.banner.action.turn_on": "تفعيل",
  "mesh.banner.action.allow": "السماح",
  "mesh.banner.action.resume": "استئناف",
  "mesh.banner.action.fix": "إصلاح",
  "mesh.banner.hint.resume": "يعيد تشغيل الشبكة",
  "mesh.banner.hint.enable_bluetooth": "يطلب من Android تشغيل البلوتوث",
  "mesh.banner.hint.app_settings": "يفتح أذونات Airhop في إعدادات النظام",
  "mesh.banner.hint.battery_settings": "يفتح إعدادات نشاط الخلفية لهذا الهاتف",
  "mesh.banner.hint.tor_settings": "يفتح إعدادات Tor في Airhop",
  "mesh.banner.hint.enable_location":
    "يطلب الوصول إلى الموقع، أو يشرح كيفية السماح به من الإعدادات",
  "mesh.banner.dismiss": "إخفاء: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "يخفي هذه الملاحظة نهائيًا",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "جارٍ البحث عن نظراء بالجوار…",
  "mesh.radar.starting": "جارٍ تشغيل الشبكة…",
  "mesh.radar.no_bluetooth": "لا بلوتوث على هذا الجهاز",
  "mesh.radar.bluetooth_off": "البلوتوث معطّل · لا بحث",
  "mesh.radar.permission_needed": "إذن البلوتوث مطلوب",
  "mesh.radar.blocked": "البلوتوث محظور",
  "mesh.radar.hint_rings": "الحلقات تعرض قوة إشارة BLE، لا المسافة",
  "mesh.radar.hint_checking": "جارٍ فحص البلوتوث والأذونات",
  "mesh.radar.hint_internet": "ما زالت الرسائل تنتقل عبر الإنترنت",
  "mesh.radar.hint_turn_on": "فعّل البلوتوث لاكتشاف النظراء",
  "mesh.radar.hint_allow": "اسمح بالبلوتوث لاكتشاف النظراء",
  "mesh.radar.hint_allow_settings":
    "اسمح بالبلوتوث من الإعدادات لاكتشاف النظراء",
  "mesh.radar.signal_strong": "قوية",
  "mesh.radar.signal_medium": "متوسطة",
  "mesh.radar.signal_weak": "ضعيفة",
  "mesh.radar.you_center": "أنت، في مركز الشبكة",
  "mesh.radar.sonar_hint": "يشغّل نبضة سونار. البحث مستمر أصلًا.",
  "mesh.radar.paused": "الشبكة متوقفة · أنت غائب",
  "mesh.radar.ring_hint": "موضع الحلقة يعكس قوة الإشارة، لا المسافة",
  "mesh.radar.set_online":
    "اضبط حالتك على متصل في الملف الشخصي لاكتشاف النظراء",
  "mesh.radar.peer_in_range": "{name}، ضمن النطاق",
  "mesh.radar.peer_recent": "{name}، شوهد مؤخرًا",
  "mesh.radar.relay_in_range": "{name}، عقدة تمرير، ضمن النطاق",
  "mesh.radar.relay_recent": "{name}، عقدة تمرير، شوهد مؤخرًا",
  "mesh.radar.peer_hint": "يفتح خيارات لمراسلة هذا النظير أو الدفع له",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "لا نظراء بالجوار",
  "mesh.peer.none_desc":
    "أجهزة Airhop أو bitchat الأخرى ضمن نطاق البلوتوث تظهر هنا.",
  "mesh.peer.id_copied": "نُسخ معرّف النظير",
  "mesh.peer.copy_id": "نسخ معرّف النظير",
  "mesh.peer.their_name": "يُعرف باسم {name}",
  "mesh.peer.in_range": "ضمن النطاق",
  "mesh.peer.relay": "عقدة تمرير",
  "mesh.peer.relay_body":
    "جهاز لاسلكي تركه أحدهم يعمل لتوسيع الشبكة. يحمل رسائل لا يستطيع قراءتها. لا أحد هنا لتراسله.",
  "mesh.peer.relay_firmware": "البرنامج الثابت {version}",
  "mesh.peer.relay_named": "{name}، عقدة تمرير",
  "mesh.peer.send_dm": "إرسال رسالة مباشرة",
  "mesh.peer.message": "رسالة",
  "mesh.peer.send_sats": "إرسال نقد إلكتروني",
  "mesh.peer.view_peer_online": "عرض النظير {name}، متصل",
  "mesh.peer.view_relay_online": "عرض النظير {name}، متصل، عقدة تمرير",
  "mesh.peer.last_seen_at": "آخر ظهور {ago}",
  "mesh.peer.direct": "اتصال مباشر",
  "mesh.peer.check_distance": "قياس المسافة",
  "mesh.peer.checking": "جارٍ القياس",
  "mesh.peer.no_reply": "لا رد",
  "mesh.peer.no_reply_hint": "ربما تحركوا، أو أن تطبيقهم لا يجيب",
  "mesh.peer.rtt": "{ms} م.ث",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "إقليم",
  "mesh.level.province": "محافظة",
  "mesh.level.city": "مدينة",
  "mesh.level.neighborhood": "منطقة",
  "mesh.level.block": "حي سكني",
  "mesh.level.building": "مبنى",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "قابل للإنفاق",
  "wallet.balance.unit_hint": "يبدّل بين الساتوشي والبيتكوين",
  "wallet.balance.a11y": "الرصيد {value} {unit}",
  "wallet.balance.locked":
    "تخزين المحفظة مقفل. يُحفظ نقدك الإلكتروني في ملف مشفّر مفتاحه في سلسلة مفاتيح الجهاز، وتعذّر فتحه. افتح قفل جهازك ثم أعد فتح Airhop.",
  "wallet.balance.tor_blocked":
    "Tor مفعّل، لذا طلبات دار السك محظورة: فهي ستخرج عبر الشبكة المكشوفة وتربط عنوان IP الخاص بك بنقدك الإلكتروني. الإرسال والاستقبال عبر الشبكة ما زالا يعملان. للوصول إلى دور السك رغم ذلك، شغّل {setting} من الإعدادات.",
  "wallet.balance.offline":
    "أنت غير متصل. ما زال بإمكانك الدفع للأشخاص القريبين وإرسال التوكنات.",
  "wallet.balance.internet_off":
    "الإنترنت متوقف، لذا تعمل المحفظة مع القريبين فقط. شغّل {setting} من الإعدادات للوصول إلى دور السك.",
  "wallet.balance.unconfirmed_note": "{amount} لم تُؤكَّد بعد مع دار السك",
  "wallet.balance.reserved_note": "{amount} محجوزة لإرسال قيد التنفيذ",
  "wallet.balance.other_mint_note": "{amount} في حساب دار سك منفصل",
  "wallet.balance.test_mint_note":
    "يشمل نقودًا تجريبية من دار سك اختبارية. ليست بيتكوين ولا يمكن صرفها.",
  "wallet.token": "توكن",
  "wallet.action.send_disabled":
    "إرسال توكن نقد إلكتروني، غير متاح مع رصيد فارغ",
  "wallet.action.scan": "مسح",
  "wallet.action.scan_a11y": "امسح توكنًا أو فاتورة أو npub",
  "wallet.choose.paste": "الصق توكنًا",
  "wallet.choose.paste_desc": "يعمل دون اتصال",
  "wallet.choose.scan": "مسح رمز استجابة سريعة",
  "wallet.choose.scan_desc": "توكن Cashu من أي محفظة",
  "wallet.choose.topup": "اشحن عبر Lightning",
  "wallet.choose.topup_desc": "ادفع فاتورة من أي محفظة Lightning",
  "wallet.choose.token": "أنشئ توكنًا",
  "wallet.choose.token_desc": "شاركه أو اعرض رمز استجابة سريعة، حتى دون اتصال",
  "wallet.choose.zap": "أرسل zap إلى جهة اتصال على Nostr",
  "wallet.choose.zap_desc": "إلى npub الخاص به، عبر الإنترنت",
  "wallet.choose.invoice": "ادفع فاتورة Lightning",
  "wallet.choose.invoice_desc": "اسحب إلى أي محفظة Lightning",
  "wallet.choose.tor_paused": "متوقف أثناء تشغيل Tor",
  "wallet.choose.offline": "يحتاج إلى الإنترنت",
  "wallet.choose.internet_off": "الإنترنت متوقف",
  "wallet.choose.needs_mint": "أضف دار سك أولًا",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "تعذّر بناء التوكن",
  "wallet.send.unverified_note":
    "جزء من هذه الدفعة نقد إلكتروني لم تؤكده دار السك بعد.",
  "wallet.send.title": "إرسال نقد إلكتروني",
  "wallet.send.amount_in": "المبلغ بـ {unit}",
  "wallet.send.body":
    "بُني دون اتصال من نقد إلكتروني تملكه بالفعل. لا شيء يغادر رصيدك نهائيًا حتى تؤكد أن التوكن سُلّم.",
  "wallet.send.fee_note":
    "{spend} {unit} تغادر رصيدك؛ والـ {fee} الإضافية تغطي رسوم دار السك التي كانوا سيدفعونها",
  "wallet.send.qr_too_big":
    "هذا التوكن مقسّم على عملات أكثر من أن تتسع في رمز استجابة سريعة. شاركه أو انسخه بدلًا من ذلك، أو حدّثه عند دار السك لتجميعه.",
  "wallet.send.bearer_note":
    "من يحمل هذه السلسلة يملك المال. العملات محجوزة لا منفقة: إن لم تصل أحدًا يمكنك استرجاعها من قسم النشاط.",
  "wallet.send.qr_too_big_short":
    "هذا التوكن مقسّم على عملات أكثر من أن تتسع في رمز استجابة سريعة. شاركه أو انسخه بدلًا من ذلك.",
  "wallet.send.scan_note":
    "اطلب منهم مسحه من محفظتهم. ويبقى قابلًا للاسترجاع حتى تَسِمه كمستلَم.",
  "wallet.send.mesh_note":
    "يخرج التوكن كرسالة مباشرة مشفّرة عبر الشبكة. لا حاجة إلى إنترنت.",
  "wallet.send.no_peers_note":
    "افتح تبويب الشبكة للعثور على أجهزة قريبة، أو شارك التوكن بطريقة أخرى.",
  "wallet.send.send_to": "إرسال إلى {name}",
  "wallet.send.memo": "ملاحظة (اختيارية، تسافر مع التوكن)",
  "wallet.send.building": "جارٍ البناء…",
  "wallet.send.build": "بناء التوكن",
  "wallet.send.inexact_body":
    "لا تستطيع عملاتك تكوين {amount} {unit} بالضبط دون اتصال. أصغر توكن يمكنك بناؤه هو {spend} {unit}، وبلا اتصال لا يوجد باقٍ: الـ {extra} {unit} الإضافية تذهب إلى المستلم.",
  "wallet.send.send_amount": "إرسال {amount}",
  "wallet.send.sent_to": "أُرسلت {amount} {unit} إلى {name}",
  "wallet.send.sent_to_body":
    "{route} ويبقى قابلًا للاسترجاع من قسم النشاط حتى تؤكد استلامهم له، أو حتى تخبرنا دار السك أن التوكن صُرف.",
  "wallet.send.copy_token": "نسخ التوكن",
  "wallet.send.share_token": "مشاركة التوكن",
  "wallet.send.open_in_wallet": "فتح هذا التوكن في محفظة أخرى",
  "wallet.send.open_in_wallet_short": "فتح في محفظة",
  "wallet.send.to_peer": "إرسال التوكن إلى نظير قريب",
  "wallet.send.to_peer_short": "إرسال إلى نظير",
  "wallet.send.mark_delivered": "وسمه كمستلَم",
  "wallet.send.they_got_it": "وصلهم",
  "wallet.send.keep_pending": "أبقِ هذا الإرسال معلّقًا",
  "wallet.send.decide_later": "قرّر لاحقًا",
  "wallet.send.no_peers": "لا نظراء ضمن النطاق",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "هذه دفعتك أنت",
  "wallet.receive.own_payment_body":
    "هذه العملات ما زالت محجوزة لإرسال لم تسوِّه، فلا شيء لاستلامه. استخدم الاسترجاع على تلك الدفعة لإعادتها مباشرة إلى رصيدك.",
  "wallet.receive.already_have": "موجود في محفظتك بالفعل",
  "wallet.receive.already_have_body":
    "كل ما في هذا التوكن مخزّن هنا بالفعل، فلم يُضَف شيء. الأرصدة كما هي.",
  "wallet.receive.claiming": "ما زلنا ننتظر دار السك",
  "wallet.receive.claiming_body":
    "لم تؤكّد دار السك بعدُ استلامًا سابقًا لهذا التوكن، فلم يُرسَل شيء جديد. تسوّيه المحفظة تلقائيًا. وإن لم تكن دار السك قد استلمته قط، يمكنك استلامه مرة أخرى.",
  "wallet.receive.stored_unconfirmed":
    "خُزّن من {mint}، لكنه لم يُؤكَّد بعد مع دار السك ({reason}).",
  "wallet.receive.offline": "دون اتصال",
  "wallet.receive.redeemed_here":
    "صُرف عند {mint}. هذا النقد الإلكتروني لك وحدك الآن: نسخة المرسل لم تعد تعمل.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "صُرف عند {mint}. أصبح لك بشكل مثبت: نسخة المرسل من هذا التوكن لم تعد تعمل.",
  "wallet.receive.pending_unconfirmed":
    "خُزّن من {mint}، لكن دار السك لم تؤكد بعد أنه غير منفق. توقيعه صحيح، فالتوكن أصلي. يُؤكَّد مع دار السك تلقائيًا بمجرد اتصالك.",
  "wallet.receive.dleq_ok": "توقيع دار السك صحيح، فالتوكن أصلي.",
  "wallet.receive.dleq_warning":
    "إلى أن يُؤكَّد عبر الإنترنت، يمكن للمرسل نظريًا أن يكون قد أنفقه في مكان آخر.",
  "wallet.receive.failed": "تعذّر الاستقبال",
  "wallet.receive.title": "استقبال نقد إلكتروني",
  "wallet.receive.body":
    "الصق توكن Cashu. مع الاتصال يُصرف عند دار السك فورًا؛ ودونه يُخزَّن ويُؤكَّد مع دار السك تلقائيًا عند عودتك إلى الاتصال.",
  "wallet.receive.scan": "مسح رمز استجابة سريعة لنقد إلكتروني",
  "wallet.receive.receiving": "جارٍ الاستقبال…",
  "wallet.receive.paste": "لصق من الحافظة",
  "wallet.receive.trust_mint_body":
    "لا تُضف {mint} إلا إن كنت تثق بمن يديرها: فدار السك تحتفظ بالبيتكوين الذي يغطي نقدك الإلكتروني. تحتاج إضافتها إلى الإنترنت مرة واحدة، وبعدها يمكن استلام توكناتها دون إنترنت.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body": "وصل نَتزاب من {from}… وصُرف في محفظتك.",
  "wallet.zap.title": "إرسال زاب إلى هوية على Nostr",
  "wallet.zap.not_npub": "ليس npub",
  "wallet.zap.bad_key": "مفتاح غير صالح",
  "wallet.zap.invalid_pubkey": "مفتاح عام غير صالح",
  "wallet.zap.invalid_pubkey_body":
    "أدخل npub1… أو مفتاح Nostr عامًا من 64 خانة ست عشرية.",
  "wallet.zap.sent": "أُرسل النَتزاب",
  "wallet.zap.body":
    "إن نشروا معلومات نَتزاب وفق NIP-61، يُقفل النقد الإلكتروني على مفتاحهم فلا يستطيع أحد غيرهم إنفاقه، ولا يمكن استرجاعه. وإن لم يفعلوا، يذهب كتوكن قابل للاسترجاع بدلًا من ذلك. وسنخبرك بأيهما حدث.",
  "wallet.zap.contact": "إرسال زاب إلى {name}",
  "wallet.zap.pubkey_placeholder": "npub1… أو 64 خانة ست عشرية",
  "wallet.zap.sending": "جارٍ الإرسال…",
  "wallet.nostr.copied_body":
    "أعطِ هذا لأحدهم فيستطيع إرسال زاب إليك من Airhop أو أي محفظة Nostr أخرى، دون حاجة إلى بلوتوث.",
  "wallet.nostr.copy_key":
    "انسخ مفتاح Nostr الخاص بك ليتمكن الناس من إرسال زاب إليك",
  "wallet.nostr.your_key": "مفتاح Nostr الخاص بك",

  // ---- Wallet: mints ----
  "wallet.mint.added": "أُضيفت دار السك",
  "wallet.mint.add_failed": "تعذّرت إضافة دار السك",
  "wallet.mint.added_named": "أُضيفت {name}",
  "wallet.mint.added_body":
    "{mint} تصدر {units}. مفاتيحها مخزّنة على هذا الجهاز، فأصبح بالإمكان التحقق من التوكنات الصادرة عنها حتى دون إنترنت.",
  "wallet.mint.remove_plain":
    "إزالة {mint} من محفظتك؟ ستُزال مفاتيحها المخزّنة معها، فلن يعود بالإمكان التحقق من توكناتها دون اتصال.",
  "wallet.mint.remove_holdings":
    "تحمل {mint}:\n{holdings}\nإزالتها تحذف كل ذلك من هذا الجهاز. اسحبه أو أرسله أولًا.",
  "wallet.mint.title": "دور السك",
  "wallet.mint.none_desc":
    "دار السك تُصدر نقدك الإلكتروني وتستردّه. أضف واحدة لتشحن عبر Lightning أو لتقبل التوكنات الصادرة عنها.",
  "wallet.mint.add": "إضافة دار سك",
  "wallet.mint.add_body":
    "دار السك تحتفظ بالبيتكوين الذي يغطي نقدك الإلكتروني، فاختر واحدة تأتمنها على الرصيد الذي تبقيه فيها. يُفحص الرابط قبل حفظه. شغّل دارك الخاصة عبر Nutshell إن كنت تفضّل ألا تأتمن أحدًا.",
  "wallet.mint.consolidate_body":
    "لا يمكن للتوكن أن يذكر أكثر من دار سك واحدة، لذا فالرصيد الموزّع على عدة دور لا يستطيع دفع مبلغ أكبر مما تحمله أكبرها. يستطيع Airhop نقله: تدفع كل دار أخرى فاتورة Lightning تصدرها الدار التي تختارها. يكلّف رسوم توجيه صغيرة ويحتاج إنترنت.",
  "wallet.mint.add_short": "إضافة دار سك",
  "wallet.mint.checking": "جارٍ الفحص…",
  "wallet.mint.remove_with_balance": "إزالة دار سك بها رصيد؟",
  "wallet.mint.remove": "إزالة دار السك",
  "wallet.mint.delete_anyway": "احذف على أي حال",
  "wallet.mint.consolidate": "نقل كل الأرصدة إلى دار سك واحدة",
  "wallet.mint.confirm_with": "تحقّق من الرصيد مع {mint}",
  "wallet.mint.available_amount": "{amount} {unit} متاحة",
  "wallet.mint.move_everything_to": "نقل كل شيء إلى {mint}",
  "wallet.mint.consolidate_title": "النقل إلى دار سك واحدة",
  "wallet.mint.moving": "جارٍ النقل…",
  "wallet.mint.move": "نقل",
  "wallet.mint.moved": "نُقل",
  "wallet.mint.moved_body":
    "{amount} {unit} أصبحت الآن في {mint}، بعد {fees} {unit} رسوم توجيه Lightning.",
  "wallet.mint.nothing_moved": "لم يُنقل شيء",
  "wallet.mint.move_pending": "في الطريق",
  "wallet.mint.deposit_pending":
    "غادر {amount} {unit} ‏{mint} وهو في طريقه إلى {target}. يصل بمجرد استلام التحويل، وتواصل المحفظة المحاولة.",
  "wallet.mint.destination": "· الوجهة",
  "wallet.mint.will_move": "· ستُنقل",
  "wallet.mint.issued_by": "صادرة عن",
  "wallet.mint.test_badge": "تجريبية",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "شحن محفظة Airhop",
  "wallet.ln.invoice_failed": "تعذّر إنشاء الفاتورة",
  "wallet.ln.price_failed": "تعذّر تسعير هذه الفاتورة",
  "wallet.ln.paid": "مدفوعة",
  "wallet.ln.deposit_credited":
    "دُفعت الفاتورة وأصدرت {mint} مبلغ {amount} {unit}. هذا الرصيد مؤكد: يمكنك إنفاقه دون اتصال فورًا.",
  "wallet.ln.withdrawn":
    "دُفع {amount} {unit} عبر Lightning. واقتطعت دار السك {fee} {unit} رسوم توجيه.",
  "wallet.ln.withdrawn_with_change":
    "دُفع {amount} {unit} عبر Lightning. واقتطعت دار السك {fee} {unit} رسوم توجيه، وأعادت {change} {unit} من الاحتياطي إلى رصيدك.",
  "wallet.ln.payment_failed": "فشلت الدفعة",
  "wallet.ln.deposit_body":
    "تعطيك دار السك فاتورة. ادفعها من أي محفظة Lightning وتعود الساتس نقدًا إلكترونيًا تنفقه دون اتصال.",
  "wallet.ln.pay_invoice_for":
    "ادفع هذه الفاتورة البالغة {amount} {unit}. المحفظة تراقب الدفعة وستصدر نقدك الإلكتروني تلقائيًا.",
  "wallet.ln.expired_body":
    "انتهت صلاحية هذه الفاتورة. إن كنت قد دفعتها بالفعل، يُضاف الرصيد تلقائيًا.",
  "wallet.ln.waiting_expires": "بانتظار الدفع · تنتهي خلال {countdown}",
  "wallet.ln.withdraw_body":
    "الصق فاتورة bolt11 وتدفعها دار السك من نقدك الإلكتروني. يُعرض عليك احتياطي التوجيه أولًا؛ وما لا يستهلكه التوجيه يعود إلى رصيدك.",
  "wallet.ln.up_to": "حتى {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "دفع {amount} {unit}",
  "wallet.ln.deposit_title": "اشحن عبر Lightning",
  "wallet.ln.amount_placeholder": "المبلغ بالساتس",
  "wallet.ln.requesting": "جارٍ الطلب…",
  "wallet.ln.get_invoice": "احصل على فاتورة",
  "wallet.ln.copy_invoice": "نسخ الفاتورة",
  "wallet.ln.open_wallet": "الفتح في محفظة Lightning",
  "wallet.ln.open_wallet_short": "فتح في محفظة",
  "wallet.ln.waiting": "بانتظار الدفع…",
  "wallet.ln.new_invoice": "إنشاء فاتورة جديدة",
  "wallet.ln.new_invoice_short": "فاتورة جديدة",
  "wallet.ln.withdraw_title": "السحب إلى Lightning",
  "wallet.ln.scan_invoice": "امسح رمز استجابة سريعة لفاتورة Lightning",
  "wallet.ln.paid_from": "مدفوعة من",
  "wallet.ln.invoice": "الفاتورة",
  "wallet.ln.routing_reserve": "احتياطي التوجيه",
  "wallet.ln.reserved": "محجوز من الرصيد",
  "wallet.ln.paying": "جارٍ الدفع…",
  "wallet.ln.get_quote": "احصل على عرض",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "تعذّر إعداد النسخ الاحتياطي",
  "wallet.backup.on": "النسخ الاحتياطي مفعّل",
  "wallet.backup.on_body":
    "يمكن الآن استعادة رصيدك من تلك الكلمات الاثنتي عشرة.\n\nأي شيء أعطاك إياه شخص آخر يبقى خارج العبارة حتى تحدّثه عند دار السك، والاستعادة تحتاج قائمة دور السك لديك، فاكتبها إلى جانب الكلمات.",
  "wallet.backup.no_phrase": "لا عبارة محفوظة",
  "wallet.backup.no_phrase_body":
    "تعذّرت قراءة عبارة الاستعادة من سلسلة مفاتيح الجهاز. افتح قفل الجهاز وحاول مرة أخرى.",
  "wallet.backup.replace_title": "استبدال عبارتك الحالية؟",
  "wallet.backup.replace_body":
    "لديك عبارة استعادة بالفعل. استعادة عبارة مختلفة تستبدلها. العملات التي تغطيها العبارة القديمة تبقى قابلة للإنفاق على هذا الجهاز، لكنها تتوقف عن كونها قابلة للاستعادة، فتأكد من كتابة الكلمات القديمة قبل المتابعة.",
  "wallet.backup.replace": "استبدال",
  "wallet.backup.replace_unseen_body":
    "لهذه المحفظة عبارة استعادة أُنشئت لك عند إعدادها، وقد صُنعت عملاتك بها. استعادة عبارة مختلفة تستبدلها نهائيًا. تبقى العملات قابلة للإنفاق على هذا الجهاز وتنتقل إلى العبارة الجديدة عند تحديث كل دار سك في المرة القادمة.",
  "wallet.backup.invalid_phrase": "هذه العبارة غير صالحة",
  "wallet.backup.invalid_phrase_body":
    "للعبارة مجموع تحقق مدمج وهذه لا تجتازه. تحقق من كلمة مكتوبة خطأ أو ناقصة أو مبدّلة.",
  "wallet.backup.not_bip39": "هذه ليست كلمات BIP-39: {words}. تحقق من الإملاء.",
  "wallet.backup.add_mint_first": "أضف دار سك أولًا",
  "wallet.backup.add_mint_first_body":
    "تعمل الاستعادة بسؤال دار السك عن العملات التي وقّعتها لك، فهي تحتاج أن تعرف أي دار تسأل. أضف دور السك التي كنت تستخدمها، ثم استعِد.",
  "wallet.backup.restore_failed": "فشلت الاستعادة",
  "wallet.backup.phrase": "عبارة الاستعادة",
  "wallet.backup.auth_prompt": "أكّد أنك أنت لعرض عبارة الاستعادة",
  "wallet.backup.state_unconfirmed": "النسخ الاحتياطي مفعّل لكن غير مؤكد",
  "wallet.backup.state_off": "النسخ الاحتياطي معطّل",
  "wallet.backup.badge_on": "مفعّل",
  "wallet.backup.badge_unconfirmed": "غير مؤكد",
  "wallet.backup.badge_off": "معطّل",
  "wallet.backup.view": "عرض عبارة الاستعادة",
  "wallet.backup.setup": "إعداد عبارة استعادة",
  "wallet.backup.view_short": "عرض العبارة",
  "wallet.backup.setup_short": "إعداد",
  "wallet.backup.restore": "استعادة محفظة من عبارة استعادة",
  "wallet.backup.restore_short": "استعادة",
  "wallet.backup.setup_title": "إعداد عبارة استعادة",
  "wallet.backup.on_body_short":
    "يمكن استعادة رصيدك على جهاز جديد من كلماتك الاثنتي عشرة.",
  "wallet.backup.unconfirmed_body":
    "لم تؤكد قط أنك كتبت نسخة منها. الكلمات الآن موجودة على هذا الهاتف وحده، وهو الشيء الوحيد الذي يُفترض أن ينجو منه النسخ الاحتياطي. اعرض العبارة واكتبها.",
  "wallet.backup.not_covered":
    "{amount} غير مغطاة بعد. العملات التي أُعطيت لك تحمل أسرار من أرسلها، فلا تدخل تحت عبارتك إلا بعد تبديلها. حدّث دار سك لتأمينها.",
  "wallet.backup.off_body":
    "نقدك الإلكتروني موجود على هذا الهاتف وحده. إن فقدته، لا يستطيع أحد استرداد المال، ولا أنت. عبارة الاستعادة اثنتا عشرة كلمة تستطيع إعادة بناء رصيدك في أي مكان.",
  "wallet.backup.about_to_see":
    "أنت على وشك رؤية اثنتي عشرة كلمة. إنها المال نفسه.",
  "wallet.backup.exact_order":
    "اثنتا عشرة كلمة، بهذا الترتيب بالضبط. من يملكها يملك رصيدك.",
  "wallet.backup.verify_body":
    "عبارة لم يكتبها أحد أسوأ من عدم وجود عبارة، لأنها تبدو شبكة أمان غير موجودة. كلمتان للتأكيد.",
  "wallet.backup.verify_mismatch": "هذا لا يطابق. راجع نسختك المكتوبة.",
  "wallet.backup.restore_body":
    "أدخل الكلمات الاثنتي عشرة. يعيد Airhop اشتقاق عملاتك ويسأل كل دار سك أيها وقّعت، فيعود الرصيد من السجلات التي تحتفظ بها دار السك.",
  "wallet.backup.warn_secret":
    "من يقرأها يستطيع أخذ رصيدك. لا تلتقط لها صورة شاشة ولا تخزّنها على هذا الهاتف.",
  "wallet.backup.warn_paper":
    "اكتبها على ورق واحفظه في مكان آمن. لا يستطيع Airhop أن يعرضها لك مرة أخرى إن ضاع الهاتف.",
  "wallet.backup.warn_scope":
    "تعيد بناء نقدك الإلكتروني فقط. هويتك ومحادثاتك وجهات اتصالك غير مغطاة.",
  "wallet.backup.warn_mints":
    "الاستعادة مضطرة لسؤال دار سك عن العملات التي وقّعتها، فاكتب قائمة دور السك لديك إلى جانب الكلمات.",
  "wallet.backup.preparing": "جارٍ التحضير…",
  "wallet.backup.show_phrase": "اعرض عبارتي",
  "wallet.backup.your_phrase": "عبارة الاستعادة الخاصة بك",
  "wallet.backup.write_down": "اكتب هذه",
  "wallet.backup.copy_phrase": "نسخ عبارة الاستعادة إلى الحافظة",
  "wallet.backup.copy_clipboard": "نسخ إلى الحافظة",
  "wallet.backup.written_down": "كتبتها",
  "wallet.backup.check_copy": "راجع نسختك",
  "wallet.backup.confirm": "تأكيد",
  "wallet.backup.restore_title": "الاستعادة من عبارة",
  "wallet.backup.phrase_placeholder": "اثنتا عشرة كلمة، تفصل بينها مسافات",
  "wallet.backup.no_mints_yet":
    "لم تُضَف دور سك بعد. الاستعادة مضطرة لسؤال دار سك بعينها، فأضف التي كنت تستخدمها أولًا.",
  "wallet.backup.scanning": "جارٍ الفحص…",
  "wallet.backup.restore_progress":
    "{mint} · مجموعة المفاتيح {step} من {total}",
  "wallet.backup.will_scan":
    "سيُفحص: {mints}. دار سك لم تضفها لا تُسأل أبدًا، فيبقى رصيدها غير مرئي.",
  "wallet.backup.word_n": "الكلمة {position}",
  "wallet.backup.unreachable_mints":
    "تعذّر الوصول إلى: {mints}. أي رصيد هناك ما زال موجودًا. حاول مرة أخرى باتصال أفضل.",
  "wallet.backup.nothing_recovered": "لم يُستعد شيء من دور السك التي فُحصت.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "وسمها كمستلمة؟",
  "wallet.delivered.body":
    "هذا يحرّر {amount} {unit} نهائيًا. إن لم تصل فعلًا، فلن تتمكن من استرجاعها.",
  "wallet.delivered.body_generic":
    "هذا يحرّر المبلغ المحجوز نهائيًا. إن لم يصل فعلًا، فلن تتمكن من استرجاعه.",
  "wallet.delivered.cancel": "ليس بعد",
  "wallet.delivered.confirm": "وصلهم",
  "wallet.reclaim.title": "استرجاع هذا التوكن؟",
  "wallet.reclaim.body":
    "تعود الـ {amount} {unit} إلى رصيدك، ويتوقف التوكن الذي سلّمته عن العمل حالما يمكن الوصول إلى دار السك. إن صرفوه قبل ذلك، يبقى لهم.",
  "wallet.reclaim.keep": "أبقها معلّقة",
  "wallet.reclaim.confirm": "استرجاع",
  "wallet.reclaim.claimed_title": "لقد صرفوه بالفعل",
  "wallet.reclaim.claimed_body":
    "تقول دار السك إن هذا التوكن صُرف بالفعل، لذا وصلتهم الـ {amount} {unit} ولم يعد شيء إلى رصيدك.",
  "wallet.copied.token_body":
    "التوكن في حافظتك. ويبقى محجوزًا هنا حتى تَسِمه كمستلَم، فيمكنك لصقه مرة أخرى إن فشلت المحاولة الأولى.",
  "wallet.copied.refused_token_body":
    "التوكن في حافظتك. لم تعد هذه المحفظة تحسبه، فيمكنك إعادته إلى من أرسله.",
  "wallet.copied.phrase_body":
    "الصقها في مدير كلمات مرور، ثم امسح حافظتك. تستطيع تطبيقات أخرى قراءة الحافظة، وفي بعض الإعدادات تُزامَن مع أجهزتك الأخرى.",
  "wallet.refresh.failed": "فشل التحديث",
  "wallet.refresh.partly": "تحديث جزئي",
  "wallet.refresh.done": "تم التحديث",
  "wallet.refresh.unreachable": "تعذّر الوصول إلى {mints}. كل ما عداها محدَّث.",
  "wallet.refresh.swapped": "أُكدت {amount} {unit} وبُدّلت بنقد إلكتروني جديد.",
  "wallet.refresh.secured":
    "{amount} {unit} أصبحت الآن مغطاة بعبارة الاستعادة الخاصة بك.",
  "wallet.refresh.refused":
    "رفضت دار السك {amount} {unit} فأُزيلت من رصيدك. يبقى التوكن في «النشاط».",
  "wallet.refresh.still_unconfirmed":
    "ما زالت {amount} {unit} بانتظار دار السك، وستُؤكَّد لاحقًا.",
  "wallet.refresh.all_confirmed": "كل ما هنا كان مؤكدًا بالفعل مع دار السك.",
  "wallet.pending.reserved_desc":
    "بُنيت وحُجزت، والتسليم غير مؤكد. تُحجز العملات خارج رصيدك لئلا تُنفق مرتين.",
  "wallet.pending.locked_desc":
    "مقفلة بالفعل على مفتاح المستلم، فلا يستطيع إنفاقها سواه. لكنها لم تصله بعد. شارك التوكن لإتمامها.",
  "wallet.pending.show_qr": "عرض هذا التوكن كرمز استجابة سريعة",
  "wallet.pending.copy_again": "نسخ التوكن مرة أخرى",
  "wallet.pending.share_again": "مشاركة التوكن مرة أخرى",
  "wallet.pending.mark_delivered": "وسمه كمستلَم",
  "wallet.pending.delivered": "استُلم",
  "wallet.pending.reclaim_into": "استرجاع هذا التوكن إلى رصيدك",
  "wallet.activity.title": "النشاط",
  "wallet.activity.none": "لا شيء بعد",
  "wallet.activity.none_hint":
    "جديد على النقد الإلكتروني؟ اضغط {help} في الأعلى لترى كيف يعمل.",
  "wallet.activity.show_fewer": "عرض عدد أقل من المدفوعات",
  "wallet.activity.show_less": "عرض أقل",
  "wallet.activity.received_unconfirmed": "مستلمة، غير مؤكدة",
  "wallet.activity.received": "مستلمة",
  "wallet.activity.receive_failed": "فشل الاستلام",
  "wallet.activity.reclaimed": "مسترجعة",
  "wallet.activity.send_failed": "فشل الإرسال",
  "wallet.activity.sent": "مرسلة",
  "wallet.activity.status_pending": "معلّقة",
  "wallet.activity.status_failed": "فشلت",
  "wallet.activity.status_reclaimed": "مسترجعة",
  "wallet.activity.status_expired": "منتهية",
  "wallet.activity.ln_deposit": "شحن Lightning",
  "wallet.activity.ln_withdrawal": "سحب Lightning",
  "wallet.activity.nutzap_received": "وصل نَتزاب",
  "wallet.activity.nutzap_claiming": "Nutzap، جارٍ الاستلام",
  "wallet.activity.spent_removed": "أُزيلت العملات المنفَقة",
  "wallet.activity.refreshed": "تم التحقق مع دار السك",
  "wallet.activity.refreshing": "جارٍ التحقق مع دار السك",
  "wallet.activity.copy_refused": "نسخ التوكن المرفوض",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "الشبكة غير متصلة",
  "wallet.mesh_offline_body":
    "خدمة الشبكة لا تعمل، فلا يوجد من يُسلَّم إليه التوكن. ويبقى محجوزًا ضمن النشاط.",
  "wallet.xfer.route_mesh": "سُلّم مباشرة إلى جهازهم عبر الشبكة.",
  "wallet.xfer.route_nostr":
    "كانوا خارج نطاق البلوتوث، فذهب عبر الإنترنت بدلًا من ذلك.",
  "wallet.xfer.route_courier":
    "لا مسار إليهم الآن. ستحمله أجهزة أخرى وتسلّمه عندما يصل أحدها إليهم.",
  "wallet.xfer.route_queued":
    "لم يصبحوا متاحين بعد. إنه في قائمة الانتظار وسيُرسل بمجرد أن يصبحوا كذلك.",
  "wallet.xfer.route_too_large_airhop":
    "أكبر من أن يُرسل عبر الإنترنت أو تحمله أجهزة أخرى. سيُرسل عبر البلوتوث عندما يعودون إلى النطاق، أو شارك التوكن من النشاط لتدفع لهم الآن.",
  "wallet.xfer.route_too_large":
    "أكبر من أن يصل إليهم عبر أي مسار: توكن بهذا الحجم لا يصل إلا إلى هاتف عليه Airhop عبر البلوتوث. شاركه من النشاط لتدفع لهم.",
  "wallet.xfer.mesh_offline_body":
    "خدمة الشبكة لا تعمل، فلا سبيل إلى تسليم التوكن. ولم يُخصم شيء.",
  "wallet.xfer.could_not_send": "تعذّر الإرسال",
  "wallet.xfer.inexact_body":
    "لا تستطيع عملاتك تكوين {amount} {unit} بالضبط دون اتصال. أصغر توكن يمكنك بناؤه هو {spend} {unit}، والـ {extra} {unit} الإضافية تذهب إليهم دون سبيل لاستعادتها.",
  "wallet.xfer.send_amount": "إرسال {amount}",
  "wallet.xfer.mesh_offline": "الشبكة غير متصلة",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "مقفلة على مفتاحهم ومنشورة على Nostr. هي لهم سواء كانوا متصلين أم لا.",
  "wallet.pay.rail_nutzap_dm":
    "مقفلة على مفتاحهم. لم يقبلها المُرحِّل، فذهبت إليهم كرسالة بدلًا من ذلك.",
  "wallet.pay.rail_nutzap_undelivered":
    "مقفلة على مفتاحهم، لكن لم يستطع شيء حملها بعد. إنها في قائمة الانتظار، والتوكن ضمن النشاط.",
  "wallet.pay.final":
    "لا يمكن استرجاع المدفوعات المقفلة: مفتاحهم وحده يستطيع إنفاق هذه العملات الآن.",
  "wallet.pay.reclaimable": "تبقى قابلة للاسترجاع من «النشاط» حتى تؤكد وصولها.",
  "wallet.pay.why_no_relay": "أُرسلت بهذه الطريقة لعدم وجود اتصال بمُرحِّل.",
  "wallet.pay.why_no_shared_mint":
    "أُرسلت بهذه الطريقة لأنك لا تملك رصيدًا كافيًا في أي دار سك يقبلها المستلم.",
  "wallet.pay.why_no_nutzap_info":
    "أُرسلت بهذه الطريقة لأن المستلم لم ينشر معلومات نَتزاب (NIP-61 نوع 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} إلى {name}",
  "wallet.pay.thread_receipt": "أرسلت {amount} {unit}، مقفلة على مفتاحهم.",
  "wallet.pay.title": "إرسال نقد إلكتروني",
  "wallet.pay.to": "إلى {name}",
  "wallet.pay.amount": "المبلغ بالساتس",
  "wallet.pay.memo": "ملاحظة (اختيارية، علنية)",
  "wallet.pay.send": "إرسال",
  "wallet.pay.sending": "جارٍ الإرسال…",
  "wallet.pay.action": "إرسال نقد إلكتروني",
  "wallet.pay.confirm_title": "إرسال {amount} {unit} إلى {name}؟",
  "wallet.pay.confirm_final": "إنه مقفل بمفتاحهم. بعد إرساله لا يمكن استرجاعه.",
  "wallet.pay.confirm_reclaimable": "يمكنك استرجاعه من «النشاط» إلى أن يستلمه.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "الوصول إلى الكاميرا",
  "wallet.scan.camera_purpose": "مسح رمز استجابة سريعة لنقد إلكتروني",
  "wallet.scan.photo_label": "الوصول إلى الصور",
  "wallet.scan.photo_purpose": "قراءة رمز نقد إلكتروني من صورة",
  "wallet.scan.no_token": "لم يُعثر على توكن نقد إلكتروني في تلك الصورة.",
  "wallet.scan.no_invoice": "لم يُعثر على فاتورة Lightning في تلك الصورة.",
  "wallet.scan.unreadable": "تعذّرت قراءة تلك الصورة.",
  "wallet.scan.camera_failed":
    "تعذّر تشغيل الكاميرا. أغلق تطبيقات الكاميرا الأخرى وحاول مرة أخرى.",
  "wallet.scan.close": "إغلاق الماسح",
  "wallet.scan.on_device": "تُقرأ على هذا الجهاز؛ ولا يُرسل شيء إلى أي مكان.",
  "wallet.scan.aim_token": "وجّه الكاميرا نحو رمز استجابة سريعة لنقد إلكتروني.",
  "wallet.scan.aim_invoice":
    "وجّه الكاميرا نحو رمز استجابة سريعة لفاتورة Lightning.",
  "wallet.scan.title_token": "مسح نقد إلكتروني",
  "wallet.scan.title_invoice": "مسح فاتورة",
  "wallet.scan.title_any": "مسح رمز استجابة سريعة",
  "wallet.scan.aim_any":
    "وجّه الكاميرا نحو رمز استجابة سريعة لتوكن أو فاتورة أو npub.",
  "wallet.scan.no_any": "لم يُعثر على توكن أو فاتورة أو npub في تلك الصورة.",
  "wallet.scan.not_usable": "لا يستطيع Airhop استخدام رمز QR هذا هنا.",
  "wallet.scan.use_camera_a11y": "المسح بالكاميرا",
  "wallet.scan.use_camera": "استخدام الكاميرا",
  "wallet.scan.pick_image_a11y": "قراءة رمز استجابة سريعة من صورة محفوظة",
  "wallet.scan.pick_image": "اختيار من الصور",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "ما هو Cashu؟",
  "wallet.explain.intro":
    "Cashu نقد إلكتروني للبيتكوين. التوكن سلسلة نصية تساوي مالًا لمن يحملها، موقّعة بشكل أعمى من دار سك فلا تستطيع الدار معرفة من أنفق ماذا. لا حسابات ولا تسجيل دخول. لا يحتفظ Airhop بأموالك أبدًا: عملاتك موجودة على هذا الهاتف، وتصدرها دور السك التي تختارها.",
  "wallet.explain.send": "إرسال",
  "wallet.explain.send_desc":
    "يحوّل مبلغًا إلى توكن تسلّمه إلى نظير قريب عبر البلوتوث، أو تشاركه كنص. يعمل دون إنترنت. تبقى العملات محجوزة حتى تؤكد وصوله.",
  "wallet.explain.receive": "استقبال",
  "wallet.explain.receive_desc":
    "الصق توكنًا لإضافته. مع الاتصال يُبدَّل عند دار السك فورًا، وهذا ما يجعله لك بشكل مثبت. ودونه يُخزَّن غير مؤكد، ويُؤكَّد مع دار السك تلقائيًا حين تعود متصلًا.",
  "wallet.explain.zap": "زاب",
  "wallet.explain.zap_desc":
    "يدفع لهوية على Nostr. إن نشروا معلومات نَتزاب وفق NIP-61، يُقفل النقد الإلكتروني على مفتاحهم فلا ينفقه سواهم. وإلا فيعود إلى رسالة مباشرة مشفّرة. يحتاج إنترنت.",
  "wallet.explain.add_mint": "إضافة دار سك",
  "wallet.explain.add_mint_desc":
    "يحفظ دار السك التي تصدر نقدك الإلكتروني وتصرفه، ويخزّن مفاتيحها العامة ليمكن التحقق من توكناتها دون اتصال. اختر دارًا تأتمنها على الرصيد الذي تبقيه فيها.",
  "wallet.explain.phrase": "عبارة الاستعادة",
  "wallet.explain.phrase_desc":
    "تُشتق عملاتك من اثنتي عشرة كلمة تولّدها المحفظة في البداية، فيستطيع هاتف جديد إعادة بناء الرصيد بسؤال دور السك لديك أي العملات وقّعت. وحتى تعرضها وتكتبها، تبقى موجودة على هذا الهاتف وحده.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "المحفظة مقفلة",
  "wallet.err.mint_unreachable": "دار السك غير متاحة",
  "wallet.err.tor_blocked": "محظور بينما Tor مفعّل",
  "wallet.err.insufficient": "الرصيد غير كافٍ",
  "wallet.err.exact_amount": "تعذّر إرسال هذا المبلغ بالضبط",
  "wallet.err.no_mint": "لا دار سك",
  "wallet.err.mint_unsupported": "دار السك لا تستطيع ذلك",
  "wallet.err.mint_refused": "رفضت دار السك",
  "wallet.err.unreadable": "توكن غير مقروء",
  "wallet.err.rejected": "رُفض التوكن",
  "wallet.err.already_spent": "منفق بالفعل",
  "wallet.err.change_pending": "مدفوعة، والباقي معلّق",
  "wallet.svc.mint_unreachable": "تعذّر الوصول إلى دار السك.",
  "wallet.svc.mint_http_error": "ردّت دار السك بخطأ (HTTP {status}).",
  "wallet.svc.tor_ios": "طلبات دار السك لا تمر عبر Tor على iOS.",
  "wallet.svc.tor_ios_body":
    "على iOS لا يغطي Tor سوى Nostr، فسيصل هذا الطلب إلى دار السك عبر الشبكة المكشوفة ويربط عنوان IP الخاص بك بهذا النقد الإلكتروني. شغّل {setting} من الإعدادات، أو عطّل Tor أولًا. إرسال النقد الإلكتروني واستقباله عبر الشبكة ما زالا يعملان.",
  "wallet.svc.internet_off": "الإنترنت متوقف، لذا لا يمكن الوصول إلى دار السك.",
  "wallet.svc.internet_off_body":
    "شغّل {setting} من الإعدادات. ما زال إرسال النقد الإلكتروني واستقباله مع القريبين يعمل.",
  "wallet.svc.keys_uncached": "مفاتيح دار السك هذه غير مخزّنة على هذا الجهاز.",
  "wallet.svc.keys_uncached_body": "افتح المحفظة مرة واحدة وأنت متصل لجلبها.",
  "wallet.svc.phrase_invalid": "عبارة الاستعادة هذه غير صالحة.",
  "wallet.svc.phrase_invalid_body":
    "تحقق من كلمة مكتوبة خطأ أو ناقصة. للعبارة مجموع تحقق مدمج، فكلمة خاطئة واحدة تبطل العبارة كلها.",
  "wallet.svc.phrase_unreadable": "تعذّرت قراءة عبارة الاستعادة على هذا الهاتف.",
  "wallet.svc.phrase_unreadable_body":
    "لم يتغيّر شيء ولم تُنشأ عبارة جديدة. حاول مرة أخرى بعد فتح قفل الهاتف. نقدك الإلكتروني ما زال يعمل في الأثناء.",
  "wallet.svc.need_mint": "أضف دار سك واحدة على الأقل أولًا.",
  "wallet.svc.need_mint_body":
    "تعمل الاستعادة بسؤال دار السك عن العملات التي وقّعتها لك، فهي تحتاج أن تعرف أي دار تسأل.",
  "wallet.svc.restored": "استُعيدت من عبارة الاستعادة",
  "wallet.svc.storage_locked": "تخزين المحفظة مقفل.",
  "wallet.svc.storage_locked_body":
    "يحفظ Airhop نقدك الإلكتروني في ملف مشفّر مفتاحه في سلسلة مفاتيح الجهاز. افتح قفل الجهاز وأعد فتح التطبيق.",
  "wallet.svc.bad_url": "هذا ليس رابطًا صالحًا.",
  "wallet.svc.needs_https": "يجب أن يبدأ رابط دار السك بـ https://.",
  "wallet.svc.refuse_http": "رفض استخدام دار سك عبر http عادي.",
  "wallet.svc.refuse_http_body":
    "يستطيع أي شخص على مسار الشبكة قراءة نقدك الإلكتروني أو تغييره. استخدم دار سك على https://.",
  "wallet.svc.mint_not_saved": "تعذّر حفظ دار السك.",
  "wallet.svc.unreadable_token": "هذا ليس توكن Cashu مقروءًا.",
  "wallet.svc.unreadable_token_body":
    "تبدأ التوكنات بـ cashuA أو cashuB. تحقق من عدم اقتطاع شيء عند نسخه.",
  "wallet.svc.keyset_unknown":
    "يستخدم هذا الرمز مفاتيح جديدة من دار السك الخاصة به.",
  "wallet.svc.keyset_unknown_body":
    "تعذّر الوصول إلى دار السك الآن لجلبها. لم يضِع شيء: استلمه مرة أخرى عندما تتصل بالإنترنت.",
  "wallet.svc.keyset_rotated": "غيّرت دار السك مفاتيحها للتو.",
  "wallet.svc.keyset_rotated_body":
    "رفضت الطلب قبل أن يتحرك أي شيء، فلم يتغير رصيدك. حاول مرة أخرى بعد دقيقة.",
  "wallet.svc.wrong_mint": "لم توقّع هذا التوكن دار السك التي يذكرها.",
  "wallet.svc.wrong_mint_body":
    "توقيع عملة واحدة على الأقل لا يطابق مفاتيح دار السك. لم يُضَف شيء.",
  "wallet.svc.unit_mismatch":
    "عملات هذا التوكن ليست بالوحدة النقدية التي يذكرها.",
  "wallet.svc.unit_mismatch_body":
    "يحمل وسم {label}، لكن بعض عملاته صدرت بوحدة {actual}. اطلب من المرسل توكنًا جديدًا. لم يُضَف شيء.",
  "wallet.svc.locked_other": "هذه العملات مقفلة على محفظة شخص آخر.",
  "wallet.svc.locked_other_body":
    "لا يستطيع استلامها إلا الشخص الذي قُفلت عليه. لم يُضَف شيء.",
  "wallet.svc.coins_refused":
    "رفضت دار السك هذه العملات، فلم تعد تُحسب. يبقى التوكن هنا إن أردت إعادته.",
  "wallet.svc.coins_unredeemable":
    "لا يمكن صرف هذه العملات عند دار السك هذه، فلم تعد تُحسب. يبقى التوكن هنا إن أردت إعادته.",
  "wallet.svc.reclaim_refused":
    "رفضت دار السك استعادة العملات من هذا الإرسال، لذا لم تعد محسوبة. يبقى التوكن الخاص بها هنا لتنسخه.",
  "wallet.svc.locked_ours_offline": "هذه الدفعة مقفلة على محفظتك.",
  "wallet.svc.locked_ours_offline_body":
    "استلمها عندما تتصل بالإنترنت. لا يستطيع أحد غيرك أخذها في الأثناء.",
  "wallet.svc.offline_cap":
    "دون اتصال، يقتصر النقد الإلكتروني غير المؤكد على {limit} لكل دار سك.",
  "wallet.svc.offline_unchecked":
    "لا يمكن التحقق من هذا النقد الإلكتروني دون اتصال.",
  "wallet.svc.claim_online_body":
    "استلم هذه الدفعة عندما تتصل بالإنترنت، حين تستطيع دار السك تأكيدها.",
  "wallet.svc.already_spent": "هذا النقد الإلكتروني أُنفق بالفعل.",
  "wallet.svc.already_spent_body":
    "من أرسل هذا التوكن صرفه أولًا، أو أرسل التوكن نفسه إلى شخص آخر.",
  "wallet.svc.amount_positive": "أدخل مبلغًا أكبر من صفر.",
  "wallet.svc.coins_raced": "استُخدمت تلك العملات للتو في دفعة أخرى.",
  "wallet.svc.coins_raced_body":
    "لم يُخصم شيء. حاول مرة أخرى وستختار المحفظة مجموعة مختلفة.",
  "wallet.svc.no_ecash": "لا نقد إلكتروني بعد.",
  "wallet.svc.no_ecash_body":
    "أضف دار سك واشحن عبر Lightning، أو استقبل توكنًا من أحدهم.",
  "wallet.svc.split_across_mints": "رصيدك موزّع على عدة دور سك.",
  "wallet.svc.mint_says_spent":
    "أبلغت دار السك أن هذا النقد الإلكتروني منفق بالفعل.",
  "wallet.svc.issue_against_invoice":
    "إصدار نقد إلكتروني مقابل فاتورة Lightning",
  "wallet.svc.pay_invoice": "دفع فاتورة Lightning",
  "wallet.svc.unknown_deposit": "شحن غير معروف.",
  "wallet.svc.invoice_expired_before": "انتهت صلاحية الفاتورة قبل دفعها.",
  "wallet.svc.invoice_expired": "انتهت صلاحية تلك الفاتورة.",
  "wallet.svc.invoice_unpaid": "لم تُدفع الفاتورة بعد.",
  "wallet.svc.payment_unknown_after":
    "{reason} حالة الدفع غير معروفة؛ ستُفحص مرة أخرى عند التحديث القادم.",
  "wallet.svc.melt_change_pending": "دُفعت فاتورتك.",
  "wallet.svc.melt_change_pending_body":
    "لم تُعد دار السك رسوم التوجيه غير المستخدمة بعد. تُطلب تلقائيًا عند التحديث القادم، ولا يضيع شيء في هذه الأثناء.",
  "wallet.svc.mint_did_not_pay": "لم تدفع دار السك هذه الفاتورة. رصيدك كما هو.",
  "wallet.svc.not_an_invoice": "هذه ليست فاتورة Lightning.",
  "wallet.svc.not_an_invoice_body": "الصق فاتورة bolt11 تبدأ بـ lnbc.",
  "wallet.svc.insufficient_for_invoice": "الرصيد لا يكفي لهذه الفاتورة.",
  "wallet.svc.coins_raced_invoice_body":
    "لم يُخصم شيء ولم تُدفع الفاتورة. حاول مرة أخرى.",
  "wallet.svc.same_mint": "اختر دار سك وجهة مختلفة.",
  "wallet.svc.same_mint_body":
    "المصدر والوجهة هما دار السك نفسها، فلا شيء لنقله.",
  "wallet.svc.quote_failed_retried": "فشل العرض، وأُعيدت محاولة التجميع",
  "wallet.svc.amount_unfit_retried": "المبلغ لم يناسب، وأُعيدت محاولة التجميع",
  "wallet.svc.cannot_size": "تعذّر تحديد حجم هذا التحويل.",
  "wallet.svc.insufficient_at_mint": "الرصيد لا يكفي في {mint}.",
  "wallet.svc.inexact_title":
    "لا تستطيع عملاتك تكوين {amount} {unit} بالضبط دون اتصال.",
  "wallet.svc.inexact_detail":
    "أصغر توكن يمكنك إرساله هو {spend} {unit}. وبلا اتصال لا يوجد باقٍ، فالـ {extra} {unit} الإضافية تذهب إلى المستلم.",
  "wallet.svc.spend_changed":
    "سيكلّف هذا الإرسال الآن {spend} {unit}، أي أكثر مما وافقت عليه.",
  "wallet.svc.spend_changed_body":
    "تغيّرت عملاتك بينما كنت تقرر. لم يُرسل أي شيء. حاول مرة أخرى لترى المبلغ الجديد.",
  "wallet.svc.no_single_mint":
    "لا توجد دار سك واحدة تحمل {amount} {unit}. لا يمكن دمج النقد الإلكتروني من دور سك مختلفة في توكن واحد: جمّعه في دار واحدة أولًا، أو أرسله بمبالغ منفصلة.",
  "wallet.svc.have_tried_send": "لديك {total} {unit}، وحاولت إرسال {amount}.",
  "wallet.svc.invoice_needs":
    "تحتاج هذه الفاتورة {total} {unit} بما فيها احتياطي التوجيه، ولديك {balance}.",
  "wallet.svc.nothing_to_move": "لا يوجد لدى {mint} أي {unit} لنقلها.",
  "wallet.svc.consolidate_memo": "تجميع من {mint}",
  "wallet.svc.cannot_size_detail":
    "بعد رسوم توجيه Lightning، لا تستطيع {from} نقل مبلغ مفيد إلى {to}. جرّب نقل مبلغ أصغر محدد بدلًا من ذلك.",
  "wallet.svc.mint_cannot": "لا تستطيع {mint} {action}.",
  "wallet.svc.no_nut": "لا تعلن دار السك دعم NUT-{nut}.",
  "wallet.svc.unknown_mint": "تذكر تلك الدفعة دار سك لا تستخدمها.",
  "wallet.svc.unknown_mint_body":
    "أضف دار السك بنفسك أولًا إن كنت تثق بها؛ فلا يُصرف شيء من دار لم تخترها.",
  "wallet.svc.locked_undelivered":
    "مقفلة على مفتاحهم لكنها لم تُسلَّم بعد. شارك التوكن من هذه المعاملة لإتمامها.",
  "wallet.svc.swap_lost":
    "لم تُكمل دار السك هذا التبديل قط، فلم يُصدر شيء مقابله.",
  "wallet.svc.mint_lost":
    "أصدرت دار السك هذا الشحن، لكن تعذّرت إعادة بناء عملاته. تعيدها الاستعادة من عبارة الاستعادة.",
  "wallet.svc.swap_unreadable":
    "حُفظ هذا التبديل بصيغة لا تستطيع هذه النسخة إعادة تشغيلها.",
  "wallet.svc.lock_in_doubt": "قد يكون هذا الدفع قد تم وقد لا يكون.",
  "wallet.svc.lock_in_doubt_body":
    "لم يُرسل أي شيء آخر. العملات محجوزة حتى تؤكد دار السك النتيجة. إن تمّ الدفع، يظهر التوكن المقفل في «النشاط» لتسلّمه. وإن لم يتم، تعود العملات.",
  "wallet.svc.send_spent_by_swap":
    "استُبدلت هذه العملات عائدةً إلى محفظتك قبل استلام هذا التوكن، فلم يعد بالإمكان استلامه. القيمة موجودة في رصيدك.",
  "wallet.svc.payment_in_doubt_body":
    "العملات محجوزة حتى تؤكد دار السك النتيجة، ويُعاد التحقق منها عند التحديث التالي. لا تدفع هذه الفاتورة مرة أخرى حتى ذلك الحين.",
  "wallet.svc.mint_removed": "أزلت دار السك هذه، لذا لم يعد هذا متتبَّعًا.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "موثّق عبر رمز الاستجابة السريعة",
  "contacts.qr.keys_unverified": "وصلت المفاتيح، لم تُوثَّق",
  "contacts.qr.not_verified": "لم يُوثَّق بعد",
  "contacts.qr.message": "رسالة",
  "contacts.qr.add": "إضافة جهة اتصال",
  "contacts.qr.scan_title": "مسح رمز الاستجابة السريعة",
  "contacts.qr.aim": "وجّه كاميرتك نحو رمزهم",
  "contacts.qr.add_desc": "تواصل مع شخص ليس بالجوار على الشبكة.",
  "contacts.qr.peer_id_hint":
    "معرّف النظير 16 حرفًا. ورمز جهة الاتصال يبدأ بـ airhop:.",
  "contacts.qr.or_scan": "أو امسح رمزهم",
  "contacts.qr.trust_note":
    "الرمز الذي تمسحه بكاميرتك وحده يوثّق مفتاحهم. الرمز الملصوق يحمل مفاتيحهم لكن لا يثبت أنه صادر منهم.",
  "contacts.qr.peer_id": "معرّف النظير أو رمز جهة الاتصال",
  "contacts.qr.peer_id_placeholder": "الصق معرّفًا أو رمز جهة اتصال",
  "contacts.qr.scan_camera_a11y": "مسح رمز الاستجابة السريعة بالكاميرا",
  "contacts.qr.scan_camera_desc": "استخدم كاميرتك",
  "contacts.qr.upload_a11y": "رفع صورة رمز من المعرض",
  "contacts.qr.upload": "رفع من المعرض",
  "contacts.qr.upload_desc": "اختر صورة رمز محفوظة",
  "contacts.qr.scan_a11y": "إضافة جهة اتصال بمسح رمز استجابة سريعة",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "الصق معرّف نظير من 16 حرفًا، أو رابط airhop://peer/…، أو رمز جهة اتصال.",
  "contacts.scan.camera_label": "الوصول إلى الكاميرا",
  "contacts.scan.camera_purpose": "مسح رمز جهة اتصال",
  "contacts.scan.camera_needed":
    "الوصول إلى الكاميرا مطلوب للمسح. ما زال بإمكانك الإضافة بمعرّف النظير.",
  "contacts.scan.camera_failed":
    "تعذّر تشغيل الكاميرا. أغلق تطبيقات الكاميرا الأخرى وحاول مرة أخرى.",
  "contacts.scan.photo_label": "الوصول إلى الصور",
  "contacts.scan.photo_purpose": "مسح رمز استجابة سريعة حفظته",
  "contacts.scan.photo_needed":
    "الوصول إلى الصور مطلوب لاختيار صورة. ما زال بإمكانك الإضافة بمعرّف النظير.",
  "contacts.scan.no_qr": "لم يُعثر على رمز Airhop في تلك الصورة.",
  "contacts.scan.unreadable": "تعذّرت قراءة رمز استجابة سريعة من تلك الصورة.",
  "contacts.scan.bitchat_expired":
    "انتهت صلاحية رمز bitchat ذاك. اطلب منهم فتح رمزهم مرة أخرى.",
  "contacts.scan.tampered":
    "رمز الاستجابة السريعة هذا غير صالح: مفاتيحه لا تجتاز التحقق. ربما جرى العبث به.",
  "contacts.scan.key_conflict":
    "لديك مسبقًا مفتاح مختلف لهم، لذا لم يتغيّر شيء. امسح رمزهم وجهًا لوجه لاستبداله.",
  "contacts.scan.already_added": "موجود في جهات اتصالك بالفعل",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "بانتظار الوصول إلى الكاميرا…",
  "contacts.verify.camera_off": "الكاميرا معطّلة",
  "contacts.verify.open_settings": "فتح الإعدادات",
  "contacts.verify.verified": "موثّق",
  "contacts.verify.different": "جهة اتصال مختلفة",
  "contacts.verify.scan_again": "امسح مرة أخرى",
  "contacts.verify.failed": "تعذّر التوثيق",
  "contacts.verify.done": "تم",
  "contacts.verify.title": "توثيق {name}",
  "contacts.verify.aim": "وجّه كاميرتك نحو رمزهم",
  "contacts.verify.camera_off_body":
    "فعّل الوصول إلى الكاميرا من الإعدادات للتوثيق بالرمز.",
  "contacts.verify.match_body":
    "مفتاح {name} مطابق. يمكنك الوثوق بجهة الاتصال هذه.",
  "contacts.verify.different_body":
    "هذا الرمز يخص شخصًا آخر. اطلب من {name} أن يعرض رمزه هو.",
  "contacts.verify.tampered_body":
    "يبدو أن هذا الرمز عُبث به: مفاتيحه لا تجتاز التحقق.",
  "contacts.verify.choose_title": "كيف تريد التحقق؟",
  "contacts.verify.choose_body":
    "كلاهما يؤكد أن المفاتيح على هذا الهاتف تخص {name} فعلًا.",
  "contacts.verify.method_scan": "امسح رمزهم",
  "contacts.verify.method_scan_sub": "هم معك هنا",
  "contacts.verify.method_compare": "قارن رمزًا",
  "contacts.verify.method_compare_sub": "اقرآه لبعضكما في مكالمة",
  "contacts.verify.no_keys":
    "لا مفاتيح لجهة الاتصال هذه بعد. راسلهم، أو امسح رمزهم عند اللقاء.",
  "contacts.verify.compare_title": "اقرآ هذه لبعضكما",
  "contacts.verify.compare_body":
    "اقرأ رمزك على {name} ليتحقق منه على هاتفه. ثم طابق الرمز الذي يقرؤه مع رمزهم هنا. يوثّق كلٌّ منكما الآخر على هاتفه. لا يعرض bitchat كلمات كهذه، فامسح رمزهم بدلًا من ذلك.",
  "contacts.verify.your_code": "رمزك",
  "contacts.verify.their_code": "رمزهم",
  "contacts.verify.codes_match": "رمزهم مطابق",
  "contacts.verify.codes_differ": "رمزهم غير مطابق",
  "contacts.verify.codes_differ_body":
    "قد لا تكون المفاتيح على هذا الهاتف لـ {name}. امسح رمزهم وجهًا لوجه قبل أن تثق بهذه المحادثة.",
  "contacts.verify.compared_body":
    "الرمز الذي قرأه {name} مطابق، فهو موثّق على هذا الهاتف. وهو يوثّقك على هاتفه.",

  // ---- Settings: shared chrome ----
  "settings.back": "رجوع",
  "settings.opens_externally": "{label}، يفتح خارج التطبيق",
  "settings.share_peer_id": "مشاركة معرّف النظير الخاص بك",
  "settings.share_id_short": "مشاركة المعرّف",
  "settings.share_app": "مشاركة تطبيق Airhop",
  "settings.share_app_short": "مشاركة التطبيق",
  "settings.share_app_dialog": "احصل على Airhop",
  "settings.share_app_unsupported": "تعذّرت مشاركة هذا التثبيت",
  "settings.share_app_unsupported_body":
    "هذا التثبيت من Airhop مقسّم إلى عدة أجزاء ولا يمكن مشاركته كملف واحد. نزّل بدلاً من ذلك نسخة الملف الواحد من GitHub Releases.",
  "settings.peer_id_sheet.title": "معرّف النظير الخاص بك",
  "settings.peer_id_sheet.copy": "نسخ معرّف النظير",
  "settings.peer_id_sheet.note":
    "لا يعمل هذا إلا وأنتما ضمن نطاق البلوتوث. ولتمكين أحدهم من مراسلتك من أي مكان، شارك رمز الاستجابة السريعة الخاص بك بدلًا من ذلك.",

  // ---- Settings: search ----
  "settings.search.placeholder": "ابحث في الإعدادات…",
  "settings.search.a11y": "ابحث في الإعدادات",
  "settings.search.close": "إغلاق البحث",
  "settings.search.clear": "مسح البحث",
  "settings.search.hint": "ابحث عن أي إعداد بالاسم، أينما كان.",
  "settings.search.no_results": "لا إعدادات تطابق «{query}»",

  // ---- Settings: hub rows ----
  "settings.section.general": "عام",
  "settings.section.general_desc":
    "ميزات اختيارية، التراجع عن الإرسال، الوسائط، إعادة الضبط",
  "settings.section.privacy": "الخصوصية والأمان",
  "settings.section.privacy_desc": "قفل Airhop، الإشعارات، النظراء المحظورون",
  "settings.section.network": "الشبكة والمُرحِّلات",
  "settings.section.network_desc":
    "الرجوع إلى الإنترنت، مُرحِّلات Nostr، التوافق مع bitchat",
  "settings.section.storage": "التخزين والبيانات",
  "settings.section.storage_desc": "الاستخدام والتخزين المؤقت",
  "settings.section.permissions": "الأذونات",
  "settings.section.permissions_desc":
    "البلوتوث، الموقع، الإشعارات، الكاميرا، الميكروفون",
  "settings.section.diagnostics": "التشخيص",
  "settings.section.diagnostics_desc": "حالة الاتصال والأجهزة القريبة",
  "settings.section.appearance": "المظهر",
  "settings.section.appearance_desc": "المظهر والخط واللغة",
  "settings.section.help": "المساعدة والملاحظات",
  "settings.section.help_desc":
    "تواصل معنا، أبلغ عن خلل، أو اقرأ الأسئلة الشائعة",
  "settings.section.support": "الدعم",
  "settings.section.support_desc": "ساعد في إبقاء التطوير نشطًا",
  "settings.section.about": "حول",
  "settings.section.about_desc": "الإصدار وسجل التغييرات والمصدر",

  // ---- Settings: group headings ----
  "settings.group.messages": "الرسائل",
  "settings.group.media": "الوسائط",
  "settings.group.reset": "إعادة الضبط",
  "settings.group.always_on": "مفعّل دائمًا",
  "settings.group.lock": "قفل التطبيق",
  "settings.group.notifications": "الإشعارات",
  "settings.group.blocked": "المحظورون",
  "settings.group.internet": "الإنترنت",
  "settings.group.local": "محلي",
  "settings.group.transports": "وسائل النقل",
  "settings.group.nearby": "بالجوار",
  "settings.group.sync": "المزامنة",
  "settings.group.theme": "المظهر",
  "settings.group.font": "الخط",
  "settings.group.language": "اللغة",

  // ---- Settings: general ----
  "settings.general.undo": "التراجع عن الإرسال",
  "settings.general.undo_a11y": "التراجع عن الإرسال: {value}",
  "settings.general.quality_a11y": "ضبط جودة الرفع على {value}",
  "settings.general.undo_desc":
    "يحتجز الرسالة المرسلة لحظة لتتمكن من التراجع قبل خروجها",
  "settings.general.undo_off_desc": "أرسل فورًا، دون تراجع",
  "settings.general.undo_2": "ثانيتان",
  "settings.general.undo_2_desc": "فرصة سريعة للتراجع",
  "settings.general.undo_10": "10 ثوانٍ",
  "settings.general.undo_10_desc": "أطول مهلة",
  "settings.general.quality": "جودة الرفع",
  "settings.general.quality_desc":
    "تنطبق على الصور المرسلة من كاميرتك أو مكتبتك. كل صورة تُلائَم للشبكة في الحالتين.",
  "settings.general.quality_low": "منخفضة",
  "settings.general.quality_low_desc": "أصغر الصور، وأسرعها إرسالًا",
  "settings.general.quality_medium": "متوسطة",
  "settings.general.quality_medium_desc": "توازن بين التفاصيل والسرعة",
  "settings.general.quality_high": "عالية",
  "settings.general.quality_high_desc": "تحتفظ بأكبر قدر من التفاصيل",
  "settings.general.show_media": "عرض الوسائط تلقائيًا",
  "settings.general.show_media_desc":
    "تظهر الصور ومقاطع الفيديو في المحادثة، أو تبقى خلف ضغطة",
  "settings.general.spam_filter": "مرشّح الرسائل المزعجة",
  "settings.general.spam_filter_desc":
    "يخفي الرسائل العامة ممن ينشرون بسرعة كبيرة أو يكررون أنفسهم أو يغرقون المحادثة بالروابط. لا تُرشَّح الرسائل الخاصة أبداً.",
  "settings.general.reset": "إعادة ضبط الإعدادات",
  "settings.general.media_retention": "الاحتفاظ بالوسائط لمدة",
  "settings.general.media_retention_desc":
    "تُحذف الصور ومقاطع الفيديو والملاحظات الصوتية والملفات بعد المدة المختارة",
  "settings.general.media_retention_sheet":
    "اختر كم تبقى الوسائط على هذا الجهاز. الوسائط المحذوفة لا يمكن استردادها.",
  "settings.general.retention_7_desc":
    "أقل ما يُترك خلفك. الأفضل إن كان الهاتف نفسه هو الخطر.",
  "settings.general.retention_14_desc":
    "حل وسط لأسبوع أو أسبوعين بعيدًا عن التغطية.",
  "settings.general.retention_30_desc":
    "يبقي المحادثات مقروءة أطول مدة، ويشغل أكبر مساحة.",
  "settings.general.message_retention": "الرسائل المؤقتة",
  "settings.general.message_retention_default":
    "المؤقت الافتراضي للمحادثات الجديدة",
  "settings.general.message_retention_default_desc":
    "للرسائل المباشرة الجديدة، وللغرف والقنوات والمجموعات على هذا الهاتف",
  "settings.general.message_retention_default_sheet":
    "تبدأ الرسائل المباشرة الجديدة بهذا المؤقت، ويمكن لأي من الطرفين تغييره داخل المحادثة. تتبعه الغرف والقنوات والمجموعات على هذا الهاتف فقط، محسوبًا من وصول كل رسالة. لا يمكن منع لقطات الشاشة، وتبقى المدفوعات المرسلة إليك في رسالة مباشرة حتى تستلمها.",
  "settings.general.message_retention_off_desc":
    "تبقى الرسائل حتى تمسح المحادثة أو تغادرها",
  "settings.general.message_retention_1_desc":
    "أقل ما يُترك خلفك، إن كان الهاتف نفسه هو الخطر",
  "settings.general.message_retention_7_desc": "أسبوع لتلحق بها، ثم تختفي",
  "settings.general.message_retention_30_desc":
    "يبقي المحادثات مقروءة أطول مدة",
  "settings.general.message_retention_confirm_title": "حذف الرسائل الأقدم؟",
  "settings.general.message_retention_confirm_1":
    "ستُحذف الرسائل الأقدم من يوم واحد في الغرف والقنوات والمجموعات والمحادثات التي بدأت من قناة موقع من هذا الهاتف الآن مع وسائطها. تحتفظ الرسائل المباشرة الأخرى بمؤقتاتها الخاصة. لا يمكن التراجع عن ذلك.",
  "settings.general.message_retention_confirm_7":
    "ستُحذف الرسائل الأقدم من 7 أيام في الغرف والقنوات والمجموعات والمحادثات التي بدأت من قناة موقع من هذا الهاتف الآن مع وسائطها. تحتفظ الرسائل المباشرة الأخرى بمؤقتاتها الخاصة. لا يمكن التراجع عن ذلك.",
  "settings.general.message_retention_confirm_30":
    "ستُحذف الرسائل الأقدم من 30 يومًا في الغرف والقنوات والمجموعات والمحادثات التي بدأت من قناة موقع من هذا الهاتف الآن مع وسائطها. تحتفظ الرسائل المباشرة الأخرى بمؤقتاتها الخاصة. لا يمكن التراجع عن ذلك.",
  "settings.general.reset_desc":
    "يعيد التفضيلات إلى قيمها الافتراضية، مع ترك هويتك ورسائلك وجهات اتصالك ومحفظتك دون مساس",
  "settings.general.reset_title": "إعادة ضبط الإعدادات؟",
  "settings.general.reset_body":
    "تعود التفضيلات إلى قيمها الافتراضية، بما فيها المظهر، واللغة، والإشعارات، والتراجع عن الإرسال، والاتصال (البوابة، جسر الشبكة، المُرحِّلات). أما قفل Airhop، ومدة الاحتفاظ بالرسائل والوسائط، ومفتاح الإنترنت، وTor وجسوره، وحالتك فتبقى كما ضبطتها. هويتك ورسائلك وجهات اتصالك ومحفظتك دون مساس.",
  "settings.general.reset_confirm": "إعادة الضبط",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "السرية المستقبلية",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet مفعّل دائمًا للرسائل المباشرة",
  "settings.security.signed_packets": "الحزم الموقّعة",
  "settings.security.signed_packets_desc": "كل حزمة موقّعة بـ Ed25519",
  "settings.security.hide_previews": "إخفاء معاينات الإشعارات",
  "settings.security.hide_previews_desc":
    "يبقي المرسل والرسالة بعيدين عن شاشة القفل، التي تعرضهما دون فتح القفل",
  "settings.security.ring_alerts": "تنبيهات الرنين",
  "settings.security.ring_alerts_desc":
    "مفتاح رئيسي لميزة الرنين. إيقافه يرفض كل رنين على الفور، بغض النظر عمّا منحته لكل جهة اتصال على حدة.",
  "settings.security.background_notice": "إشعار الخلفية",
  "settings.security.background_notice_desc":
    "اجعله صامتًا أو أخفِه. تبقى تنبيهات الرسائل مفعّلة.",
  "settings.security.no_blocked": "لا نظراء محظورون",
  "settings.security.no_blocked_desc":
    "النظراء المحظورون لا يستطيعون مراسلتك ولا يظهرون في تبويب الشبكة",
  "settings.security.unblock_title": "إلغاء حظر هذا النظير",
  "settings.security.unblock": "إلغاء الحظر",
  "settings.security.unblock_peer": "إلغاء حظر {name}",
  "settings.security.unblock_body":
    "سيتمكن {name} من مراسلتك مرة أخرى وسيظهر في تبويب الشبكة عند اقترابه.",
  "settings.security.app_lock": "قفل Airhop",
  "settings.security.app_lock_desc":
    "اطلب قفل شاشة هاتفك (Face ID أو البصمة أو رمز المرور) لفتح Airhop. إن أُزيل قفل الشاشة يومًا، يتوقف هذا من تلقاء نفسه بدل أن يحبسك خارج التطبيق.",
  "settings.security.app_lock_auth_prompt": "أكّد أنك أنت لتشغيل قفل التطبيق",
  "settings.security.app_lock_after": "القفل تلقائيًا",
  "settings.security.app_lock_after_desc":
    "المدة التي يمكن أن يبقى فيها Airhop في الخلفية قبل أن يطلب القفل مجددًا.",
  "settings.security.lock_immediately": "فورًا",
  "settings.security.lock_after_1m": "بعد دقيقة واحدة",
  "settings.security.lock_after_5m": "بعد 5 دقائق",
  "settings.security.lock_after_30m": "بعد 30 دقيقة",
  "settings.security.app_lock_no_screen_lock": "اضبط قفلًا للشاشة أولًا",
  "settings.security.app_lock_no_screen_lock_body":
    "يفتح قفل التطبيق Airhop بقفل شاشة هاتفك نفسه، وهذا الهاتف بلا قفل. أضف رمز مرور أو رقمًا سريًا أو نمطًا من إعدادات الهاتف، ثم شغّل هذا الخيار.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "الرجوع إلى الإنترنت",
  "settings.network.internet_desc":
    "تابع عبر مُرحِّلات Nostr عندما يكون نظراء الشبكة خارج النطاق",
  "settings.network.internet_off_title": "تعطيل الإنترنت؟",
  "settings.network.internet_off_body":
    "سيعمل Airhop على البلوتوث فقط. سيتوقف عن الاتصال بأي مُرحِّل Nostr، ويتوقف Tor وبوابة الإنترنت وجسر الشبكة مؤقتًا حتى يعود الإنترنت. تبقى محادثة البلوتوث القريبة تعمل.",
  "settings.network.turn_off": "تعطيل",
  "settings.network.discovery": "اكتشاف المُرحِّلات الجغرافية",
  "settings.network.discovery_desc":
    "اختيار أقرب المُرحِّلات لخلية موقع تلقائيًا من بين أكثر من 300 مُرحِّل موزّع",
  "settings.network.discovery_needs_relay": "أضف مُرحِّلًا مخصصًا أولًا",
  "settings.network.discovery_needs_relay_body":
    "الاكتشاف التلقائي هو ما يوجّه Airhop إلى أقرب المُرحِّلات. تعطيله لا يكون منطقيًا إلا بعد أن تثبّت مُرحِّلاتك أدناه، فأضف واحدًا على الأقل أولًا.",
  "settings.network.custom_only_title": "استخدام مُرحِّلاتك المخصصة فقط؟",
  "settings.network.custom_only_body":
    "ستتوقف قنوات الموقع وجسر الشبكة عن اختيار أقرب المُرحِّلات تلقائيًا وتستخدم ما أضفته أنت فقط. قد يقلّل هذا المدى، وقد تتوقف عن لقاء مستخدمي bitchat، الذين يتجمعون على أقرب المُرحِّلات.",
  "settings.network.custom": "مُرحِّلات مخصصة",
  "settings.network.custom_desc":
    "أضف مُرحِّلاتك الخاصة لقنوات الموقع وجسر الشبكة",
  "settings.network.dm_relays": "مُرحِّلات الرسائل",
  "settings.network.dm_relays_desc":
    "تستخدم الرسائل المباشرة والقنوات الخاصة هذه دائمًا. والمُرحِّلات المخصصة لا تغيّرها.",
  "settings.network.discovery_back_on": "عاد اكتشاف المُرحِّلات الجغرافية",
  "settings.network.discovery_back_on_body":
    "كان ذلك آخر مُرحِّل مخصص لديك. قنوات الموقع تحتاج مكانًا تنشر فيه، لذا يعود Airhop إلى اختيار أقرب المُرحِّلات تلقائيًا.",
  "settings.network.add_relay": "إضافة مُرحِّل",
  "settings.network.remove_relay": "إزالة {url}",
  "settings.network.add_short": "إضافة",
  "settings.network.relay_duplicate": "هذا المُرحِّل موجود في قائمتك بالفعل.",
  "settings.network.relay_invalid":
    "أدخل مضيف مُرحِّل صالحًا، مثل relay.example.com. المنفذ مطلوب فقط إن كان المُرحِّل لا يستخدم الافتراضي. عناوين IP والأسماء المحلية غير مسموح بها.",
  "settings.network.lan": "الشبكة المحلية",
  "settings.network.lan_desc":
    "تواصل مع من هم على شبكة Wi-Fi نفسها، بما في ذلك بين iPhone وAndroid. يمكن للأجهزة الأخرى على الشبكة أن ترى أنك تشغّل Airhop.",
  "settings.network.lan_searching": "لا توجد أجهزة Airhop على هذه الشبكة",
  "settings.network.lan_active": "متصل على هذه الشبكة",
  "settings.network.lan_unavailable": "لست على شبكة Wi-Fi",
  "settings.network.lan_permission":
    "الوصول إلى الشبكة المحلية معطّل لتطبيق Airhop",
  "settings.network.lan_unsupported": "غير متاح على هذا الجهاز",
  "settings.network.lan_foreground":
    "يتوقف عندما يكون Airhop في الخلفية. تبقى البلوتوث تعمل.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "نقل أسرع للصور والملفات بين هاتفين على نفس المنصة. يحمل البلوتوث كل شيء في كل الأحوال.",
  "settings.network.wifi_unstable":
    "متوقف مؤقتًا. استمر في تعطيل Wi-Fi على هذا الهاتف. أطفئه ثم شغّله للمحاولة مجددًا.",
  "settings.network.wifi_pair": "الاقتران",
  "settings.network.wifi_paired": "الأجهزة المقترنة",
  "settings.network.wifi_pair_find": "ابحث عن جهاز",
  "settings.network.wifi_pair_find_desc":
    "ابحث عن iPhone قريب يعرض نفسه. يحتاج الهاتفان إلى iOS 26 أو أحدث.",
  "settings.network.wifi_pair_show": "أظهر هذا الـ iPhone",
  "settings.network.wifi_pair_show_desc":
    "اسمح لجهاز iPhone قريب بالعثور على هذا الجهاز. أحدكما يبحث والآخر يعرض، في الوقت نفسه.",
  "settings.network.wifi_pair_find_action": "اختر جهاز iPhone قريباً",
  "settings.network.wifi_pair_show_action":
    "اجعل هذا الـ iPhone قابلاً للاكتشاف",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware غير متاح الآن",
  "settings.network.wifi_pair_forget": "أزل اقترانًا من تطبيق الإعدادات",
  "settings.network.bitchat": "التوافق مع bitchat",
  "settings.network.bitchat_desc":
    "نفس شبكة BLE التي يستخدمها bitchat، بتوافق كامل. هذا مفعّل دائمًا ولا يمكن تعطيله.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "التشغيل في الخلفية",
  "settings.conn.background_desc": "أبقِ الشبكة تعمل عندما يكون Airhop مغلقًا",
  "settings.conn.background_on_title": "إبقاء الشبكة تعمل؟",
  "settings.conn.background_on_body":
    "يواصل Airhop التمرير والاستقبال وهو مغلق، فتصلك الرسائل أثناء غيابك. ويعرض Android إشعارًا مستمرًا أثناء ذلك.",
  "settings.conn.background_off_title": "إيقاف الشبكة عند إغلاق Airhop؟",
  "settings.conn.background_off_body":
    "لن تصل الرسائل إلا وAirhop مفتوح، وسيتوقف هذا الهاتف عن التمرير لمن حوله. ويختفي الإشعار المستمر.",
  "settings.conn.autostart": "التشغيل التلقائي",
  "settings.conn.autostart_desc": "يعيد تشغيل الشبكة بعد إعادة تشغيل هاتفك",
  "settings.conn.autostart_on_title": "تشغيل Airhop بعد إعادة التشغيل؟",
  "settings.conn.autostart_on_body":
    "سيبدأ Airhop تلقائيًا وينضم إلى الشبكة مرة أخرى في المرة القادمة التي يُعاد فيها تشغيل هاتفك، دون أي إشعار إلى أن يحدث ذلك. تحظر بعض الشركات المصنعة للهواتف هذا الأمر ما لم تسمح به أيضًا في إعدادات البطارية الخاصة بها.",
  "settings.conn.autostart_off_title": "إيقاف التشغيل بعد إعادة التشغيل؟",
  "settings.conn.autostart_off_body":
    "سيبقى Airhop مغلقًا بعد إعادة تشغيل هاتفك، إلى أن تفتحه بنفسك.",
  "settings.conn.live_voice": "الصوت المباشر",
  "settings.conn.live_voice_desc": "تحدث إلى من هم بالجوار كجهاز لاسلكي",
  "settings.conn.live_voice_on_title": "تفعيل الصوت المباشر؟",
  "settings.conn.live_voice_on_body":
    "الضغط المستمر على الميكروفون يرسل صوتك إلى كل من هم ضمن نطاق البلوتوث وأنت تتكلم، ويُشغَّل صوتهم على هاتفك. وعندما تُفلته، يُرسَل الصوت نفسه أيضًا كملاحظة صوتية.",
  "settings.conn.live_voice_off_title": "تعطيل الصوت المباشر؟",
  "settings.conn.live_voice_off_body":
    "الضغط المستمر على الميكروفون يسجّل ملاحظة صوتية بدلًا من ذلك. تُرسل عندما تفلت، ولا يسمعها أحد حتى يشغّلها.",
  "settings.conn.live_video": "فيديو مباشر",
  "settings.conn.live_video_desc": "بث الكاميرا للأشخاص القريبين، ومشاهدة بثهم",
  "settings.conn.live_video_on_title": "تفعيل الفيديو المباشر؟",
  "settings.conn.live_video_on_body":
    "يمكنك البث مباشرة من الكاميرا إلى من هم ضمن نطاق البلوتوث، وتظهر بثوثهم في محادثاتك وتُسجَّل على هذا الهاتف.",
  "settings.conn.live_video_off_title": "تعطيل الفيديو المباشر؟",
  "settings.conn.live_video_off_body":
    "لن تتمكن من البث المباشر بعد الآن، ولن تُعرض بثوث الآخرين أو تُسجَّل. أما البث القصير فيصل كفيديو عادي.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "توجيه Tor",
  "settings.conn.tor_desc": "وجّه حركة Nostr عبر Tor لخصوصية إضافية",
  "settings.conn.tor_on_title": "توجيه حركة Nostr عبر Tor؟",
  "settings.conn.tor_on_body":
    "تتوقف المُرحِّلات عن رؤية عنوان IP الخاص بك. يستغرق الاتصال وقتًا أطول وتصل الرسائل أبطأ. والبلوتوث لا يتأثر.",
  "settings.conn.tor_off_title": "تعطيل توجيه Tor؟",
  "settings.conn.tor_off_body":
    "تعود حركة Nostr عبر اتصالك العادي، فترى المُرحِّلات عنوان IP الخاص بك مرة أخرى. والبلوتوث لا يتأثر في الحالتين.",
  "settings.conn.tor_unavailable": "توجيه Tor غير متاح في هذه النسخة.",
  "settings.conn.tor_timeout":
    "لم يتصل Tor بعد. يبقى مفعّلًا ويواصل المحاولة؛ وسيخبرك تبويب الشبكة متى بدأ التوجيه، أو إن كانت هذه الشبكة تحجبه.",
  "settings.conn.tor_failed": "تعذّر بدء Tor. أعد المحاولة بعد قليل.",
  "settings.conn.tor_bad_bridges":
    "تعذّر على Tor استخدام أسطر الجسور هذه. تحقق منها، أو اختر اتصالًا آخر.",
  "settings.conn.tor_port_busy":
    "تطبيق آخر يستخدم المنفذ الذي يحتاجه Tor، وغالبًا ما يكون تطبيقًا آخر يشغّل Tor. أغلقه، ثم حاول مرة أخرى.",
  "settings.tor.status": "حالة Tor",
  "settings.tor.connection": "الاتصال",
  "settings.tor.mode_off": "مباشر",
  "settings.tor.mode_off_desc":
    "يتصل بـ Tor مباشرة. الأسرع، لكن يمكن لأي مراقب لهذه الشبكة أن يرى أنك تستخدم Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "يخفي استخدامك لـ Tor، ويظل يعمل حيث تُحجب الجسور. الأبطأ في الاتصال.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "يخفي استخدامك لـ Tor. أسرع من Snowflake، لكن هذه الجسور علنية وبعض الشبكات تحجبها.",
  "settings.tor.mode_custom": "جسور مخصصة",
  "settings.tor.mode_custom_desc":
    "استخدم أسطر جسور obfs4 أو WebTunnel من bridges.torproject.org. جرّب هذا عندما تفشل الخيارات الأخرى.",
  "settings.tor.custom_placeholder": "الصق سطر جسر واحد في كل سطر",
  "settings.tor.custom_apply_hint": "انقر خارج المربع للاتصال.",
  "settings.tor.custom_empty": "أضف سطر جسر واحدًا على الأقل أولًا.",
  "settings.tor.recovered":
    "لم يُكمل Tor التشغيل في المرة السابقة، لذا توقفت حركة الإنترنت مؤقتًا. حاول مرة أخرى، أو أوقف Tor لتتصل بالإنترنت دونه.",
  "settings.tor.retry": "حاول مرة أخرى",
  "settings.conn.mint_clearnet": "السماح بحركة دار السك عبر الشبكة المكشوفة",
  "settings.conn.mint_clearnet_desc":
    "لا يغطي Tor على iOS سوى Nostr. اتركه معطّلًا لحجب طلبات دار السك؛ والنقد الإلكتروني عبر الشبكة يعمل في الحالتين.",
  "settings.conn.gateway": "بوابة الإنترنت",
  "settings.conn.gateway_desc":
    "أعِر اتصالك لهاتف قريب دون إنترنت ليتمكن من الوصول إلى قنوات الموقع",
  "settings.conn.gateway_on_title": "تفعيل بوابة الإنترنت؟",
  "settings.conn.gateway_on_body":
    "ستُرسل الهواتف القريبة التي لا اتصال لها رسائل قنوات الموقع وتستقبلها عبر اتصالك. يستهلك ذلك بياناتك وبطاريتك. هذه الرسائل منشورات عامة موقَّعة من أصحابها، فيمكنك قراءة ما يمر لكن لا يمكنك تغييره.",
  "settings.conn.gateway_off_title": "تعطيل بوابة الإنترنت؟",
  "settings.conn.gateway_off_body":
    "تتوقف الهواتف القريبة غير المتصلة عن الوصول إلى قنوات الموقع عبر هاتفك. ورسائلك أنت لا تتأثر.",
  "settings.conn.bridge": "جسر الشبكة",
  "settings.conn.bridge_desc":
    "اربط محادثة #bluetooth العامة لهذه المنطقة بحشد بلوتوث آخر خارج النطاق عبر الإنترنت",
  "settings.conn.bridge_on_title": "تفعيل جسر الشبكة؟",
  "settings.conn.bridge_on_body":
    "ستُنشر رسائل #bluetooth العامة الخاصة بك إلى منطقتك عبر الإنترنت، فيتمكن من هم خارج نطاق البلوتوث من قراءتها. وينقل هاتفك أيضًا الرسائل المجسّرة للهواتف القريبة عبر بياناتك. الرسائل الخاصة لا تُجسَّر أبدًا، و«بالجوار فقط» تُبقي أي رسالة بعينها محلية.",
  "settings.conn.bridge_off_title": "تعطيل جسر الشبكة؟",
  "settings.conn.bridge_off_body":
    "تعود رسائل #bluetooth العامة الخاصة بك إلى نطاق البلوتوث، ويتوقف هاتفك عن نقل الرسائل المجسّرة للآخرين. أما الرسائل التي يحملها جسر قريب عبر البلوتوث فتظل تظهر هنا.",
  "settings.conn.bridge_needs_location": "يحتاج جسر الشبكة إلى الموقع",
  "settings.conn.bridge_needs_location_desc":
    "يحدد منطقتك من قراءة موقع. امنح إذن الموقع لبدء التجسير.",
  "settings.conn.grant_location": "منح إذن الموقع",
  "settings.conn.grant_short": "منح",
  "settings.conn.internet_off": "الإنترنت معطّل",
  "settings.conn.internet_off_desc":
    "يستخدم Tor والجسر والبوابة الإنترنت جميعًا. فعّل الرجوع إلى الإنترنت من قسم الشبكة لاستخدامها.",
  "settings.conn.turn_on": "تفعيل",
  "settings.conn.turn_off": "تعطيل",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "حركة بيانات الشبكة",
  "settings.storage.storage_usage": "استهلاك التخزين",
  "settings.storage.storage_usage_desc":
    "الرسائل والنقد الإلكتروني والمرفقات المخزّنة مؤقتًا",
  "settings.storage.session_usage":
    "هذه الجلسة · {sent} مرسلة، {received} مستلمة",
  "settings.storage.cache": "التخزين المؤقت",
  "settings.storage.cache_desc": "{size} من المرفقات",
  "settings.storage.clear_cache": "مسح التخزين المؤقت للمرفقات",
  "settings.storage.clear": "مسح",
  "settings.storage.clear_title": "مسح الوسائط المخزّنة مؤقتًا؟",
  "settings.storage.clear_body":
    "تُزال الصور ومقاطع الفيديو والملاحظات الصوتية والملفات من هذا الجهاز، المرسلة والمستلمة على السواء. ولا يمكن تنزيلها مرة أخرى: ستقول فقاعاتها ذلك، ويمكنك أن تطلب من المرسل إعادة الإرسال. الرسائل والمحفظة دون مساس.",
  "settings.storage.cleared": "مُسح التخزين المؤقت",
  "settings.storage.freed": "حُرّرت {size}.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "البلوتوث",
  "settings.permissions.bluetooth_desc":
    "يعثر على الأجهزة القريبة ويمرّر الرسائل بينها. بدونه لا تستطيع الشبكة العمل.",
  "settings.permissions.location": "الموقع",
  "settings.permissions.location_desc":
    "يفتح قنوات المناطق القريبة. بدونه تبقى تلك القنوات مغلقة وتستمر شبكة البلوتوث كالمعتاد.",
  "settings.permissions.notifications": "الإشعارات",
  "settings.permissions.notifications_desc":
    "تصلك تنبيهات بالرسائل الجديدة حين لا يكون Airhop على الشاشة. بدونها لا تراها إلا عند فتح Airhop.",
  "settings.permissions.camera": "الكاميرا",
  "settings.permissions.camera_desc":
    "امسح رموز الاستجابة السريعة والتقط صورًا أو مقاطع فيديو لإرسالها. بدونها ما زال بإمكانك مشاركة الوسائط من مكتبتك.",
  "settings.permissions.photos": "الصور",
  "settings.permissions.photos_desc":
    "أرسل الصور من مكتبتك واحفظ الوسائط المستلمة. بدونها ما زال بإمكانك التقاط صور جديدة بالكاميرا وإرسالها.",
  "settings.permissions.microphone": "الميكروفون",
  "settings.permissions.microphone_desc":
    "سجّل الملاحظات الصوتية وأرسلها أو استخدم الصوت المباشر. بدونه لن تعمل الملاحظات الصوتية ولا الصوت المباشر.",
  "settings.permissions.allow": "منح هذا الإذن",
  "settings.permissions.open_settings": "فتح إعدادات النظام لتغيير هذا الإذن",
  "settings.permissions.system": "النظام",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "وصلات البلوتوث",
  "settings.diag.ble_links_desc": "الأجهزة المتصلة بهذا الهاتف مباشرة",
  "settings.diag.lan": "الشبكة المحلية",
  "settings.diag.lan_desc": "هواتف على شبكة Wi-Fi واحدة",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "من هاتف إلى هاتف دون موجّه",
  "settings.diag.wifi_active": "يعمل",
  "settings.diag.wifi_unsupported": "غير مدعوم على هذا الجهاز",
  "settings.diag.wifi_permission": "محظور بإذن",
  "settings.diag.wifi_unavailable": "غير متاح الآن",
  "settings.diag.wifi_unpaired": "لا يوجد اقتران",
  "settings.diag.wifi_unknown": "بانتظار وحدة الراديو",
  "settings.diag.relays": "مُرحِّلات Nostr",
  "settings.diag.relays_desc": "تُستخدم لقنوات الموقع والوصول عبر الإنترنت",
  "settings.diag.connected": "متصل",
  "settings.diag.disconnected": "غير متصل",
  "settings.diag.peer_direct": "وصلة مباشرة",
  "settings.diag.peer_relayed": "سُمع عبر جهاز آخر",
  "settings.diag.peer_relay_direct": "عقدة تمرير · وصلة مباشرة",
  "settings.diag.peer_relay_relayed": "عقدة تمرير · سُمع عبر جهاز آخر",
  "settings.diag.rssi": "{dbm} ديسيبل مللي",
  "settings.diag.no_rssi": "لا قراءة إشارة",
  "settings.diag.no_peers": "لا أحد ضمن النطاق",
  "settings.diag.gcs_size": "حجم المرشّح",
  "settings.diag.gcs_size_desc": "أكبر مرشّح مزامنة أُرسل عبر الأثير",
  "settings.diag.fpr": "معدّل الإيجابيات الخاطئة",
  "settings.diag.fpr_desc": "كم مرة يدّعي المرشّح وجود حزمة تنقصنا",
  "settings.diag.footnote":
    "لا شيء هنا قابل للتغيير. هذه القيم ثابتة ليبقى Airhop متوافقًا مع bitchat.",
  "settings.diag.share": "مشاركة بيانات التشخيص",
  "settings.diag.share_desc":
    "حالة النقل والإعدادات لتقرير خلل. لا رسائل ولا أسماء ولا مفاتيح أبداً.",
  "settings.diag.share_fallback": "تعذّر فتح المشاركة. نُسخ التقرير بدلاً من ذلك.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ضبط المظهر على {value}",
  "settings.theme.light": "فاتح",
  "settings.theme.light_desc": "استخدم اللوحة الفاتحة دائمًا",
  "settings.theme.dark": "داكن",
  "settings.theme.dark_desc": "استخدم اللوحة الداكنة دائمًا",
  "settings.font.set_a11y": "ضبط الخط أحادي المسافة على {value}",
  "settings.font.system": "النظام",
  "settings.font.system_desc": "يستخدم الخط أحادي المسافة الافتراضي لجهازك",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "عصري وسهل القراءة",
  "settings.language.en": "الإنجليزية",
  "settings.language.am": "الأمهرية",
  "settings.language.ar": "العربية",
  "settings.language.bn": "البنغالية",
  "settings.language.my": "البورمية",
  "settings.language.zh_hans": "الصينية (المبسّطة)",
  "settings.language.zh_hant": "الصينية (التقليدية)",
  "settings.language.nl": "الهولندية",
  "settings.language.fil": "الفلبينية",
  "settings.language.fr": "الفرنسية",
  "settings.language.ka": "الجورجية",
  "settings.language.de": "الألمانية",
  "settings.language.hi": "الهندية",
  "settings.language.id": "الإندونيسية",
  "settings.language.it": "الإيطالية",
  "settings.language.ja": "اليابانية",
  "settings.language.ko": "الكورية",
  "settings.language.mg": "المالاغاشية",
  "settings.language.ms": "الملايوية",
  "settings.language.ne": "النيبالية",
  "settings.language.fa": "الفارسية",
  "settings.language.pl": "البولندية",
  "settings.language.pt_br": "البرتغالية (البرازيل)",
  "settings.language.pt_pt": "البرتغالية (البرتغال)",
  "settings.language.pa": "البنجابية",
  "settings.language.ru": "الروسية",
  "settings.language.es": "الإسبانية",
  "settings.language.sw": "السواحيلية",
  "settings.language.sv": "السويدية",
  "settings.language.ta": "التاميلية",
  "settings.language.th": "التايلاندية",
  "settings.language.tr": "التركية",
  "settings.language.uk": "الأوكرانية",
  "settings.language.ur": "الأردية",
  "settings.language.vi": "الفيتنامية",
  "settings.language.pseudo": "لغة زائفة",
  "settings.language.soon": "قريبًا",
  "settings.language.soon_a11y": "{value}، قريبًا",
  "settings.language.set_a11y": "ضبط اللغة على {value}",
  "settings.language.pending": "عند الفتح القادم",
  "settings.language.pending_a11y":
    "{value}، تُطبَّق في المرة القادمة التي تفتح فيها Airhop",
  "settings.language.phone": "لغة الهاتف",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "إعادة الفتح الآن",
  "settings.language.rtl_title": "أعد فتح Airhop لإتمام التبديل",
  "settings.language.rtl_body":
    "التبديل إلى {value} يغيّر اتجاه القراءة، ولا يستطيع Airhop تغيير الاتجاه إلا عند بدء تشغيله. أغلقه وافتحه من جديد لإتمام التبديل. لا يضيع شيء، وتبقى شبكتك متصلة حتى تفعل ذلك.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "متصل",
  "settings.status.online_desc": "قابل للاكتشاف، يبث ويبحث",
  "settings.status.away": "غائب",
  "settings.status.away_desc": "الشبكة متوقفة، لا بحث ولا بث",
  "settings.status.invisible": "خفي",
  "settings.status.invisible_desc":
    "لا بث عبر البلوتوث، لكن الهواتف المتصلة بهذا الهاتف عبر البلوتوث أو Wi-Fi لا تزال تراك",
  "settings.status.title": "الحالة",
  "settings.status.set_a11y": "ضبط الحالة على {value}",
  "settings.status.edit": "تعديل الحالة",
  "settings.status.desc": "اختر مدى ظهورك على الشبكة.",
  "settings.transfer.identity": "الهوية والمفاتيح",
  "settings.transfer.identity_desc": "معرّف النظير واسم المستخدم وجهات الاتصال",
  "settings.transfer.chats": "المحادثات والسجل",
  "settings.transfer.chats_desc":
    "المحادثات والمجموعات والقنوات التي انضممت إليها",
  "settings.transfer.chats_without": "غرفك ومجموعاتك، دون رسائلها",
  "settings.transfer.wallet": "رصيد المحفظة",
  "settings.transfer.wallet_desc": "النقد الإلكتروني وسجل المعاملات",
  "settings.transfer.title": "النقل إلى هاتف جديد",
  "settings.transfer.desc": "انقل هويتك ومحادثاتك ومحفظتك إلى جهاز آخر",
  "settings.transfer.intro":
    "على الهاتف الجديد، افتح Airhop واختر «النقل من هاتف آخر». يجب أن يكون الهاتفان على شبكة Wi-Fi نفسها أو على نقطة اتصال، ولا حاجة إلى الإنترنت.",
  "settings.transfer.erase_note":
    "بمجرد أن يصل كل شيء إلى الهاتف الجديد، يُمسح هذا الهاتف. الصور والملفات لا تُنقل.",
  "settings.transfer.auth_prompt": "أكّد أنك أنت لنقل هويتك",
  "settings.transfer.scan_title": "امسح الرمز على هاتفك الجديد",
  "settings.transfer.aim": "وجّه الكاميرا نحو الرمز على هاتفك الجديد",
  "settings.transfer.wrong_code":
    "هذا رمز جهة اتصال. امسح الرمز على هاتفك الجديد.",
  "settings.transfer.camera_off_body":
    "فعّل الوصول إلى الكاميرا من الإعدادات لمسح الرمز على هاتفك الجديد.",
  "settings.transfer.confirm_title": "النقل إلى هذا الهاتف؟",
  "settings.transfer.verify_body":
    "يجب أن يُظهر هاتفك الجديد الكلمات نفسها. سينتقل كل ما هنا إليه، ثم يُمسح هذا الهاتف.",
  "settings.transfer.confirm_cta": "انقل",
  "settings.transfer.waiting_confirm": "أكّد على هاتفك الجديد",
  "settings.transfer.connecting": "جارٍ الاتصال بهاتفك الجديد",
  "settings.transfer.connecting_hint":
    "إذا طلب هذا الهاتف إذنًا للعثور على الأجهزة في شبكتك المحلية، فاسمح بذلك.",
  "settings.transfer.sending": "جارٍ النقل {percent}%",
  "settings.transfer.keep_open": "أبقِ الهاتفين مفتوحين حتى ينتهي النقل.",
  "settings.transfer.finishing": "جارٍ الإنهاء على هاتفك الجديد",
  "settings.transfer.erasing": "جارٍ مسح هذا الهاتف",
  "settings.transfer.done_title": "اكتمل النقل",
  "settings.transfer.done_body":
    "هويتك الآن على هاتفك الجديد، وقد مُسح هذا الهاتف.",
  "settings.transfer.failed_title": "لم يكتمل النقل",
  "settings.transfer.failed_unreachable":
    "تعذّر الوصول إلى هاتفك الجديد. صِل الهاتفين بشبكة Wi-Fi نفسها، أو شغّل نقطة الاتصال على أحدهما واتصل بها من الآخر.",
  "settings.transfer.failed_permission":
    "يحتاج Airhop إلى الوصول إلى الشبكة المحلية ليصل إلى هاتفك الجديد. اسمح بذلك من الإعدادات، ثم أعد المحاولة.",
  "settings.transfer.failed_wrong_phone":
    "الهاتف الذي ردّ ليس الهاتف الذي مسحت رمزه.",
  "settings.transfer.failed_incompatible":
    "يعمل هاتفك الجديد بإصدار أقدم من Airhop. حدّثه، ثم أعد المحاولة.",
  "settings.transfer.failed_canceled": "أُلغي النقل على هاتفك الجديد.",
  "settings.transfer.failed_storage": "تعذّر على هاتفك الجديد حفظ كل شيء.",
  "settings.transfer.failed_interrupted": "انقطع الاتصال قبل إرسال كل شيء.",
  "settings.transfer.unchanged": "لم يُنقل شيء، ويعمل هذا الهاتف كما كان.",
  "settings.transfer.unconfirmed_title": "هل اكتمل النقل؟",
  "settings.transfer.unconfirmed_body":
    "فقد هذا الهاتف الاتصال بهاتفك الجديد قبل أن يؤكّد. إذا كان هاتفك الجديد يعرض اسمك، فامسح هذا الهاتف. وإلا، فتابع استخدام هذا الهاتف وأعد المحاولة.",
  "settings.transfer.erase_cta": "امسح هذا الهاتف",
  "settings.transfer.keep_cta": "تابع استخدام هذا الهاتف",
  "settings.qr.permission_label": "الوصول إلى الصور",
  "settings.qr.permission_purpose": "حفظ رمز الاستجابة السريعة الخاص بك",
  "settings.qr.saved": "حُفظ",
  "settings.qr.saved_body": "حُفظ رمز الاستجابة السريعة في مكتبة صورك.",
  "settings.qr.save_failed": "تعذّر الحفظ",
  "settings.qr.save_failed_body":
    "تعذّر حفظ رمز الاستجابة السريعة. حاول مرة أخرى.",
  "settings.qr.share_message": "أضفني على Airhop",
  "settings.qr.share_body":
    "أضفني على Airhop — مراسلة خاصة عبر الشبكة تعمل دون إنترنت أولًا.",
  "settings.qr.show_short": "عرض الرمز",
  "settings.qr.title": "رمز الاستجابة السريعة الخاص بك",
  "settings.qr.note":
    "يحتوي على مفاتيحك العامة، التي تتيح للآخرين مراسلتك من أي مكان. شاركه فقط مع من تثق بهم. ولن يتغير ما لم تمسح هويتك.",
  "settings.qr.code_label": "رمز جهة الاتصال",
  "settings.qr.copy_code": "نسخ رمز جهة الاتصال",
  "settings.qr.share": "مشاركة رمز الاستجابة السريعة",
  "settings.qr.share_short": "مشاركة الرمز",
  "settings.qr.download": "تنزيل رمز الاستجابة السريعة",
  "settings.qr.download_short": "تنزيل الرمز",
  "settings.qr.show": "عرض رمز الاستجابة السريعة",
  "settings.wipe.trigger": "تشغيل المسح الطارئ",
  "settings.wipe.trigger_desc": "اضغط ثلاث مرات للمسح فورًا دون تأكيد",
  "settings.wipe.title": "المسح الطارئ",
  "settings.wipe.now": "امسح الآن",
  "settings.wipe.desc": "دمّر كل المفاتيح والرسائل والنقد الإلكتروني فورًا",
  "settings.wipe.body":
    "سيدمّر هذا فورًا كل مفاتيحك ورسائلك ونقدك الإلكتروني. لا يمكن التراجع عن هذا. الصور التي حفظتها في المعرض تبقى هناك.",
  "settings.wipe.in_progress": "جارٍ المسح",
  "settings.wipe.in_progress_body":
    "يجري تدمير مفاتيحك ورسائلك وملفاتك. يستغرق هذا ثوانيَ قليلة، ويكتمل من تلقاء نفسه إن أُغلق التطبيق.",
  "settings.wipe.keys_failed": "تعذّر تدمير المفاتيح",
  "settings.wipe.keys_failed_body":
    "ذهبت رسائلك وجهات اتصالك ومحفظتك، لكن الجهاز رفض تسليم مفاتيحك. افتح قفل الجهاز، ثم أعد فتح Airhop لإكمال المسح.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "تواصل معنا",
  "settings.help.contact_a11y": "مراسلة {address}",
  "settings.help.bug": "الإبلاغ عن خلل",
  "settings.help.bug_desc": "افتح مشكلة على GitHub",
  "settings.help.bug_a11y": "الإبلاغ عن خلل على GitHub",
  "settings.help.faq": "الأسئلة الشائعة",
  "settings.help.faq_desc": "إجابات عن الأسئلة المتكررة",
  "settings.help.faq_a11y": "فتح الأسئلة الشائعة",
  "settings.help.terms_desc": "كيف يمكن استخدام Airhop",
  "settings.help.terms_a11y": "فتح شروط الخدمة",
  "settings.help.privacy_desc": "ما الذي لا نجمعه",
  "settings.help.privacy_a11y": "فتح سياسة الخصوصية",

  // ---- Settings: support ----
  "settings.support.card": "بطاقة أو UPI",
  "settings.support.card_desc": "الخدمات المصرفية الإلكترونية والمحافظ، عالميًا",
  "settings.support.card_a11y":
    "الدعم ببطاقة أو UPI أو خدمة مصرفية إلكترونية أو محفظة",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "شهريًا أو مرة واحدة، دون رسوم منصة",
  "settings.support.sponsors_a11y": "الدعم عبر GitHub Sponsors",
  "settings.support.note":
    "أبني Airhop في وقت فراغي. لا مستثمرين ولا إعلانات. إن كان مفيدًا لك، فالمساهمة تقطع شوطًا طويلًا في إبقاء التطوير نشطًا. وتبقى كل ميزة مجانية في الحالتين.",

  // ---- Settings: about and version ----
  "settings.about.version": "الإصدار",
  "settings.about.version_desc": "الإصدار الحالي",
  "settings.about.version_a11y": "عرض الإصدار والبحث عن تحديثات",
  "settings.about.release_notes": "ملاحظات الإصدار",
  "settings.about.release_notes_desc": "ما الجديد في أحدث إصدار",
  "settings.about.release_notes_a11y": "فتح أحدث ملاحظات إصدار على GitHub",
  "settings.about.source": "الشيفرة المصدرية",
  "settings.about.source_a11y": "فتح الشيفرة المصدرية على GitHub",
  "settings.about.licenses": "تراخيص المصادر المفتوحة",
  "settings.about.open_repo": "فتح مستودع {name}",
  "settings.about.licenses_desc": "حزم مفتوحة المصدر من أطراف أخرى",
  "settings.about.licenses_a11y": "عرض تراخيص الأطراف الأخرى",
  "settings.version.codename": "الاسم الرمزي",
  "settings.version.checking": "جارٍ الفحص",
  "settings.version.check": "البحث عن تحديثات",
  "settings.version.checking_title": "جارٍ البحث عن تحديثات",
  "settings.version.up_to_date": "أنت على أحدث إصدار.",
  "settings.version.release_notes": "عرض ملاحظات الإصدار",
  "settings.version.credit": "صُنع بـ {heart} على يد {author}",
  "settings.version.heart_a11y": "حب",
  "settings.version.number": "الإصدار {version}",
  "settings.version.update_to": "التحديث إلى {version}",
  "settings.version.update_to_a11y": "التحديث إلى الإصدار {version}",
  "settings.version.released_under": "منشور تحت {license}",
  "settings.version.notes_a11y": "عرض ملاحظات الإصدار {version}",
  "settings.version.tor_paused":
    "فحص التحديثات متوقف بينما Tor مفعّل، لئلا يكشف عنوان IP الخاص بك. راجع صفحة الإصدارات في متصفح.",
  "settings.version.internet_off":
    "التحديثات متوقفة ما دام الإنترنت معطّلًا. شغّل {setting} من الإعدادات.",
  "settings.version.check_failed":
    "تعذّر البحث عن تحديثات. تحقق من اتصالك وحاول مرة أخرى.",
  "settings.version.downloading": "جارٍ التنزيل {percent}%",
  "settings.version.install": "تثبيت",
  "settings.version.download_failed":
    "فشل التنزيل. تحقق من اتصالك وحاول مرة أخرى.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} حجمه {size}، أي فوق حد {cap}.",
  "transfer.failed.malformed":
    "وصل مرفق تالفًا وتعذّر فتحه. اطلب منهم إرساله مرة أخرى.",
  "transfer.failed.unsupported_type":
    "وصل مرفق بصيغة لا يستطيع هذا التطبيق فتحها.",
  "transfer.failed.type_mismatch":
    "رُفض مرفق: محتواه لا يطابق نوع الملف الذي ادّعاه.",
  "transfer.failed.storage": "وصل مرفق لكن تعذّر حفظه. تحقق من مساحتك الفارغة.",
  "transfer.badge.waiting": "بالانتظار · {name}",
  "transfer.badge.sending": "جارٍ إرسال {name}",
  "transfer.badge.receiving": "جارٍ استقبال {name}",
  "transfer.kind.photo": "صورة",
  "transfer.kind.video": "فيديو",
  "transfer.kind.voice": "ملاحظة صوتية",
  "transfer.this.photo": "هذه الصورة",
  "transfer.this.video": "هذا الفيديو",
  "transfer.this.voice": "هذه الملاحظة الصوتية",
  "transfer.this.file": "هذا الملف",
  "transfer.kind.document": "مستند",
  "transfer.kind.voice_preview": "ملاحظة صوتية",
  "transfer.kind.photo_preview": "صورة",
  "transfer.kind.video_preview": "فيديو",
  "transfer.kind.document_preview": "مستند",

  // ---- System notifications ----
  "notif.channel.messages": "الرسائل",
  "notif.channel.nearby": "النظراء القريبون",
  "notif.channel.nearby_desc":
    "تنبيه عرضي عندما تعثر الشبكة على أشخاص ضمن نطاق البلوتوث.",
  "notif.channel.ring": "رنين",
  "notif.channel.ring_desc":
    "تنبيهات من جهات الاتصال التي سمحت لها بالرنين لك.",
  "notif.nearby.body": "ضمن نطاق البلوتوث الآن. اضغط لفتح الشبكة.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "أحدهم",
  "notif.notice_urgent": "إعلان عاجل · {content}",
  "notif.notice": "إعلان · {content}",
  "notif.incoming_file": "ملف وارد",
  "notif.preview.photo": "📷 صورة",
  "notif.preview.voice": "🎤 ملاحظة صوتية",
  "notif.preview.video": "🎥 فيديو",
  "notif.preview.document": "📄 مستند",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "النقد الإلكتروني · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "رسالة جديدة",
  "notif.hidden.channel": "نشاط جديد",
  "notif.hidden.mention": "أشار إليك أحدهم",
  "notif.mention.title": "أشار إليك {sender}",
  "notif.ring.hidden": "رنين",
  "notif.ring.title": "{sender} يرنّ لك",
  "notif.ring.body": "تحقق من رسائلك",
  "notif.action.reply": "رد",
  "notif.action.send": "إرسال",
  "notif.action.mark_read": "وسم كمقروء",
  "notif.reply.failed_title": "لم يُرسل",
  "notif.reply.failed_body":
    "لم يُرسل ردك إلى {chat}. افتح المحادثة لتحاول مرة أخرى.",
  "notif.reply.held_title": "بانتظار الإرسال",
  "notif.reply.held_body": "سيُرسل ردك إلى {chat} عندما يعمل Airhop.",
  "notif.reply.cut_title": "أُرسل جزئيًا",
  "notif.reply.cut_body": "كان ردك إلى {chat} طويلًا جدًا، فلم تُرسل نهايته.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    zero: "قبل {count} دقيقة",
    one: "قبل {count} دقيقة",
    two: "قبل دقيقتين",
    few: "قبل {count} دقائق",
    many: "قبل {count} دقيقةً",
    other: "قبل {count} دقيقة",
  },
  "format.hours_ago": {
    zero: "قبل {count} ساعة",
    one: "قبل {count} ساعة",
    two: "قبل ساعتين",
    few: "قبل {count} ساعات",
    many: "قبل {count} ساعةً",
    other: "قبل {count} ساعة",
  },
  "format.days_ago": {
    zero: "قبل {count} يوم",
    one: "قبل {count} يوم",
    two: "قبل يومين",
    few: "قبل {count} أيام",
    many: "قبل {count} يومًا",
    other: "قبل {count} يوم",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    zero: "{label}، {count} غير مقروءة",
    one: "{label}، {count} غير مقروءة",
    two: "{label}، اثنتان غير مقروءتين",
    few: "{label}، {count} غير مقروءة",
    many: "{label}، {count} غير مقروءة",
    other: "{label}، {count} غير مقروءة",
  },
  "a11y.new_count": {
    zero: "{label}، {count} جديدة",
    one: "{label}، {count} جديدة",
    two: "{label}، اثنتان جديدتان",
    few: "{label}، {count} جديدة",
    many: "{label}، {count} جديدة",
    other: "{label}، {count} جديدة",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    zero: "عرض {count} أخرى",
    one: "عرض {count} أخرى",
    two: "عرض اثنتين أخريين",
    few: "عرض {count} أخرى",
    many: "عرض {count} أخرى",
    other: "عرض {count} أخرى",
  },
  "chat.channels.show_more_a11y": {
    zero: "عرض {count} قناة افتراضية أخرى",
    one: "عرض {count} قناة افتراضية أخرى",
    two: "عرض قناتين افتراضيتين أخريين",
    few: "عرض {count} قنوات افتراضية أخرى",
    many: "عرض {count} قناة افتراضية أخرى",
    other: "عرض {count} قناة افتراضية أخرى",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    zero: "{count} غير مقروءة",
    one: "{count} غير مقروءة",
    two: "اثنتان غير مقروءتين",
    few: "{count} غير مقروءة",
    many: "{count} غير مقروءة",
    other: "{count} غير مقروءة",
  },
  "chat.presence.active": {
    zero: "{count} نشط",
    one: "{count} نشط",
    two: "اثنان نشطان",
    few: "{count} نشطون",
    many: "{count} نشطًا",
    other: "{count} نشط",
  },
  "chat.presence.nearby": {
    zero: "{count} بالجوار",
    one: "{count} بالجوار",
    two: "اثنان بالجوار",
    few: "{count} بالجوار",
    many: "{count} بالجوار",
    other: "{count} بالجوار",
  },
  "chat.presence.members": {
    zero: "{count} عضو",
    one: "{count} عضو",
    two: "عضوان",
    few: "{count} أعضاء",
    many: "{count} عضوًا",
    other: "{count} عضو",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    zero: "مجموعة خاصة  ·  {count} عضو",
    one: "مجموعة خاصة  ·  {count} عضو",
    two: "مجموعة خاصة  ·  عضوان",
    few: "مجموعة خاصة  ·  {count} أعضاء",
    many: "مجموعة خاصة  ·  {count} عضوًا",
    other: "مجموعة خاصة  ·  {count} عضو",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    zero: "بقي {count}",
    one: "بقي {count} حرف",
    two: "بقي حرفان",
    few: "بقي {count} أحرف",
    many: "بقي {count} حرفًا",
    other: "بقي {count}",
  },
  "chat.thread.queued_more": {
    zero: "{count} رسالة أخرى بانتظار الإرسال",
    one: "{count} رسالة أخرى بانتظار الإرسال",
    two: "رسالتان أخريان بانتظار الإرسال",
    few: "{count} رسائل أخرى بانتظار الإرسال",
    many: "{count} رسالةً أخرى بانتظار الإرسال",
    other: "{count} رسالة أخرى بانتظار الإرسال",
  },
  "chat.thread.across_bridge": {
    zero: "{count} شخص عبر الجسر",
    one: "{count} شخص عبر الجسر",
    two: "شخصان عبر الجسر",
    few: "{count} أشخاص عبر الجسر",
    many: "{count} شخصًا عبر الجسر",
    other: "{count} شخص عبر الجسر",
  },
  "chat.thread.go_back_unread": {
    zero: "رجوع، {count} غير مقروءة",
    one: "رجوع، {count} غير مقروءة",
    two: "رجوع، {count} غير مقروءة",
    few: "رجوع، {count} غير مقروءة",
    many: "رجوع، {count} غير مقروءة",
    other: "رجوع، {count} غير مقروءة",
  },
  "chat.thread.notices_new": {
    zero: "إعلانات هذه القناة، {count} جديدة",
    one: "إعلانات هذه القناة، {count} جديد",
    two: "إعلانات هذه القناة، {count} جديدان",
    few: "إعلانات هذه القناة، {count} جديدة",
    many: "إعلانات هذه القناة، {count} جديدًا",
    other: "إعلانات هذه القناة، {count} جديد",
  },
  "chat.thread.jump_latest_new": {
    zero: "الانتقال إلى أحدث رسالة، {count} جديدة",
    one: "الانتقال إلى أحدث رسالة، {count} جديدة",
    two: "الانتقال إلى أحدث رسالة، {count} جديدتان",
    few: "الانتقال إلى أحدث رسالة، {count} جديدة",
    many: "الانتقال إلى أحدث رسالة، {count} جديدة",
    other: "الانتقال إلى أحدث رسالة، {count} جديدة",
  },
  "chat.board.urgent_many": {
    zero: "{count} إعلان عاجل جديد · افتح الإعلانات",
    one: "{count} إعلان عاجل جديد · افتح الإعلانات",
    two: "إعلانان عاجلان جديدان · افتح الإعلانات",
    few: "{count} إعلانات عاجلة جديدة · افتح الإعلانات",
    many: "{count} إعلانًا عاجلًا جديدًا · افتح الإعلانات",
    other: "{count} إعلان عاجل جديد · افتح الإعلانات",
  },
  "chat.select.count": {
    zero: "{count} محددة",
    one: "{count} محددة",
    two: "اثنتان محددتان",
    few: "{count} محددة",
    many: "{count} محددة",
    other: "{count} محددة",
  },
  "chat.select.forward": {
    zero: "إعادة توجيه {count} رسالة",
    one: "إعادة توجيه {count} رسالة",
    two: "إعادة توجيه رسالتين",
    few: "إعادة توجيه {count} رسائل",
    many: "إعادة توجيه {count} رسالة",
    other: "إعادة توجيه {count} رسالة",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    zero: "يمكن الوصول إلى {reachable} من {count} عضو",
    one: "يمكن الوصول إلى {reachable} من {count} عضو",
    two: "يمكن الوصول إلى {reachable} من عضوين",
    few: "يمكن الوصول إلى {reachable} من {count} أعضاء",
    many: "يمكن الوصول إلى {reachable} من {count} عضوًا",
    other: "يمكن الوصول إلى {reachable} من {count} عضو",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    zero: "{count} يتحدثون",
    one: "{count} يتحدث",
    two: "اثنان يتحدثان",
    few: "{count} يتحدثون",
    many: "{count} يتحدثون",
    other: "{count} يتحدثون",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    zero: "إضافة {count}",
    one: "إضافة {count}",
    two: "إضافة {count}",
    few: "إضافة {count}",
    many: "إضافة {count}",
    other: "إضافة {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    zero: "يختفي خلال {count} ساعة",
    one: "يختفي خلال {count} ساعة",
    two: "يختفي خلال ساعتين",
    few: "يختفي خلال {count} ساعات",
    many: "يختفي خلال {count} ساعةً",
    other: "يختفي خلال {count} ساعة",
  },
  "chat.notices.fades_in_days": {
    zero: "يختفي خلال {count} يوم",
    one: "يختفي خلال {count} يوم",
    two: "يختفي خلال يومين",
    few: "يختفي خلال {count} أيام",
    many: "يختفي خلال {count} يومًا",
    other: "يختفي خلال {count} يوم",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    zero: "{count} إشعار في هذه القائمة. المسح يزيلها من هنا فقط، وتبقى الرسائل غير مقروءة في محادثاتها. وسم الكل كمقروء ينظّف الاثنين معًا.",
    one: "{count} إشعار في هذه القائمة. المسح يزيله من هنا فقط، وتبقى الرسالة غير مقروءة في محادثتها. وسم الكل كمقروء ينظّف الاثنين معًا.",
    two: "إشعاران في هذه القائمة. المسح يزيلهما من هنا فقط، وتبقى الرسالتان غير مقروءتين في محادثتيهما. وسم الكل كمقروء ينظّف الاثنين معًا.",
    few: "{count} إشعارات في هذه القائمة. المسح يزيلها من هنا فقط، وتبقى الرسائل غير مقروءة في محادثاتها. وسم الكل كمقروء ينظّف الاثنين معًا.",
    many: "{count} إشعارًا في هذه القائمة. المسح يزيلها من هنا فقط، وتبقى الرسائل غير مقروءة في محادثاتها. وسم الكل كمقروء ينظّف الاثنين معًا.",
    other:
      "{count} إشعار في هذه القائمة. المسح يزيلها من هنا فقط، وتبقى الرسائل غير مقروءة في محادثاتها. وسم الكل كمقروء ينظّف الاثنين معًا.",
  },
  "chat.notif.clear_all_a11y": {
    zero: "مسح كل الإشعارات البالغة {count}",
    one: "مسح {count} إشعار",
    two: "مسح الإشعارين كليهما",
    few: "مسح كل الإشعارات البالغة {count}",
    many: "مسح كل الإشعارات البالغة {count}",
    other: "مسح كل الإشعارات البالغة {count}",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    zero: "لا تعرض الغرفة العامة إلا {count} رسالة متتالية من الشخص الواحد، فيضيع الباقي. أعد توجيه عدد أقل في كل مرة.",
    one: "لا تعرض الغرفة العامة إلا {count} رسالة متتالية من الشخص الواحد، فيضيع الباقي. أعد توجيه عدد أقل في كل مرة.",
    two: "لا تعرض الغرفة العامة إلا رسالتين متتاليتين من الشخص الواحد، فيضيع الباقي. أعد توجيه عدد أقل في كل مرة.",
    few: "لا تعرض الغرفة العامة إلا {count} رسائل متتالية من الشخص الواحد، فيضيع الباقي. أعد توجيه عدد أقل في كل مرة.",
    many: "لا تعرض الغرفة العامة إلا {count} رسالةً متتالية من الشخص الواحد، فيضيع الباقي. أعد توجيه عدد أقل في كل مرة.",
    other:
      "لا تعرض الغرفة العامة إلا {count} رسالة متتالية من الشخص الواحد، فيضيع الباقي. أعد توجيه عدد أقل في كل مرة.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    zero: "جسر الشبكة مفعّل · {count} شخص عبر الجسر",
    one: "جسر الشبكة مفعّل · {count} شخص عبر الجسر",
    two: "جسر الشبكة مفعّل · شخصان عبر الجسر",
    few: "جسر الشبكة مفعّل · {count} أشخاص عبر الجسر",
    many: "جسر الشبكة مفعّل · {count} شخصًا عبر الجسر",
    other: "جسر الشبكة مفعّل · {count} شخص عبر الجسر",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    zero: "{count} نظير ضمن النطاق",
    one: "{count} نظير ضمن النطاق",
    two: "نظيران ضمن النطاق",
    few: "{count} نظراء ضمن النطاق",
    many: "{count} نظيرًا ضمن النطاق",
    other: "{count} نظير ضمن النطاق",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    zero: "على بعد {count} قفزة",
    one: "على بعد {count} قفزة",
    two: "على بعد قفزتين",
    few: "على بعد {count} قفزات",
    many: "على بعد {count} قفزة",
    other: "على بعد {count} قفزة",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    zero: "فُحصت الرسوم آخر مرة قبل {count} يوم. إن رفعت دار السك هذه رسومها منذ ذلك الحين، فقد يكلّف الإرسال أكثر قليلًا.",
    one: "فُحصت الرسوم آخر مرة قبل {count} يوم. إن رفعت دار السك هذه رسومها منذ ذلك الحين، فقد يكلّف الإرسال أكثر قليلًا.",
    two: "فُحصت الرسوم آخر مرة قبل يومين. إن رفعت دار السك هذه رسومها منذ ذلك الحين، فقد يكلّف الإرسال أكثر قليلًا.",
    few: "فُحصت الرسوم آخر مرة قبل {count} أيام. إن رفعت دار السك هذه رسومها منذ ذلك الحين، فقد يكلّف الإرسال أكثر قليلًا.",
    many: "فُحصت الرسوم آخر مرة قبل {count} يومًا. إن رفعت دار السك هذه رسومها منذ ذلك الحين، فقد يكلّف الإرسال أكثر قليلًا.",
    other:
      "فُحصت الرسوم آخر مرة قبل {count} يوم. إن رفعت دار السك هذه رسومها منذ ذلك الحين، فقد يكلّف الإرسال أكثر قليلًا.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    zero: "الرصيد موزّع على {count} دار سك. انقله إلى واحدة.",
    one: "الرصيد موزّع على {count} دار سك. انقله إلى واحدة.",
    two: "الرصيد موزّع على داري سك. انقله إلى واحدة.",
    few: "الرصيد موزّع على {count} دور سك. انقله إلى واحدة.",
    many: "الرصيد موزّع على {count} دار سك. انقله إلى واحدة.",
    other: "الرصيد موزّع على {count} دار سك. انقله إلى واحدة.",
  },
  "wallet.mint.unconfirmed_count": {
    zero: "{count} غير مؤكدة",
    one: "{count} غير مؤكدة",
    two: "اثنتان غير مؤكدتين",
    few: "{count} غير مؤكدة",
    many: "{count} غير مؤكدة",
    other: "{count} غير مؤكدة",
  },
  "wallet.mint.remove_pending": {
    zero: "هناك {count} دفعة لدى {mint} لم تُسوَّ بعد. إزالة دار السك تتخلى عنها، مع كل ما كانت ستعيده.",
    one: "هناك {count} دفعة لدى {mint} لم تُسوَّ بعد. إزالة دار السك تتخلى عنها، مع كل ما كانت ستعيده.",
    two: "هناك دفعتان لدى {mint} لم تُسوَّيا بعد. إزالة دار السك تتخلى عنهما، مع كل ما كانتا ستعيدانه.",
    few: "هناك {count} دفعات لدى {mint} لم تُسوَّ بعد. إزالة دار السك تتخلى عنها، مع كل ما كانت ستعيده.",
    many: "هناك {count} دفعةً لدى {mint} لم تُسوَّ بعد. إزالة دار السك تتخلى عنها، مع كل ما كانت ستعيده.",
    other:
      "هناك {count} دفعة لدى {mint} لم تُسوَّ بعد. إزالة دار السك تتخلى عنها، مع كل ما كانت ستعيده.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    zero: "{count} عملية شحن بانتظار الدفع. تُفحص مرة أخرى في كل مرة يُفتح فيها التطبيق.",
    one: "{count} عملية شحن بانتظار الدفع. تُفحص مرة أخرى في كل مرة يُفتح فيها التطبيق.",
    two: "عمليتا شحن بانتظار الدفع. تُفحصان مرة أخرى في كل مرة يُفتح فيها التطبيق.",
    few: "{count} عمليات شحن بانتظار الدفع. تُفحص مرة أخرى في كل مرة يُفتح فيها التطبيق.",
    many: "{count} عمليةَ شحن بانتظار الدفع. تُفحص مرة أخرى في كل مرة يُفتح فيها التطبيق.",
    other:
      "{count} عملية شحن بانتظار الدفع. تُفحص مرة أخرى في كل مرة يُفتح فيها التطبيق.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    zero: "استُعيدت {count} عملة غير منفقة من {mints}.",
    one: "استُعيدت {count} عملة غير منفقة من {mints}.",
    two: "استُعيدت عملتان غير منفقتين من {mints}.",
    few: "استُعيدت {count} عملات غير منفقة من {mints}.",
    many: "استُعيدت {count} عملةً غير منفقة من {mints}.",
    other: "استُعيدت {count} عملة غير منفقة من {mints}.",
  },
  "wallet.backup.already_held": {
    zero: "عُثر على {count} عملة موجودة بالفعل في هذه المحفظة، فلم تُحتسب مرة أخرى.",
    one: "عُثر على {count} عملة موجودة بالفعل في هذه المحفظة، فلم تُحتسب مرة أخرى.",
    two: "عُثر على عملتين موجودتين بالفعل في هذه المحفظة، فلم تُحتسبا مرة أخرى.",
    few: "عُثر على {count} عملات موجودة بالفعل في هذه المحفظة، فلم تُحتسب مرة أخرى.",
    many: "عُثر على {count} عملةً موجودة بالفعل في هذه المحفظة، فلم تُحتسب مرة أخرى.",
    other:
      "عُثر على {count} عملة موجودة بالفعل في هذه المحفظة، فلم تُحتسب مرة أخرى.",
  },
  "wallet.backup.already_spent": {
    zero: "عُثر على {count} عملة لكنها منفقة بالفعل، فلم يُضَف شيء. وهذا طبيعي: كل عملة أنفقتها يومًا تبقى ظاهرة في السجلات التي تحتفظ بها دار السك.",
    one: "عُثر على {count} عملة لكنها منفقة بالفعل، فلم يُضَف شيء. وهذا طبيعي: كل عملة أنفقتها يومًا تبقى ظاهرة في السجلات التي تحتفظ بها دار السك.",
    two: "عُثر على عملتين لكنهما منفقتان بالفعل، فلم يُضَف شيء. وهذا طبيعي: كل عملة أنفقتها يومًا تبقى ظاهرة في السجلات التي تحتفظ بها دار السك.",
    few: "عُثر على {count} عملات لكنها منفقة بالفعل، فلم يُضَف شيء. وهذا طبيعي: كل عملة أنفقتها يومًا تبقى ظاهرة في السجلات التي تحتفظ بها دار السك.",
    many: "عُثر على {count} عملةً لكنها منفقة بالفعل، فلم يُضَف شيء. وهذا طبيعي: كل عملة أنفقتها يومًا تبقى ظاهرة في السجلات التي تحتفظ بها دار السك.",
    other:
      "عُثر على {count} عملة لكنها منفقة بالفعل، فلم يُضَف شيء. وهذا طبيعي: كل عملة أنفقتها يومًا تبقى ظاهرة في السجلات التي تحتفظ بها دار السك.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    zero: "{count} عملة كانت منفقة بالفعل وقد أُزيلت.",
    one: "{count} عملة كانت منفقة بالفعل وقد أُزيلت.",
    two: "عملتان كانتا منفقتين بالفعل وقد أُزيلتا.",
    few: "{count} عملات كانت منفقة بالفعل وقد أُزيلت.",
    many: "{count} عملةً كانت منفقة بالفعل وقد أُزيلت.",
    other: "{count} عملة كانت منفقة بالفعل وقد أُزيلت.",
  },
  "wallet.activity.show_more": {
    zero: "عرض {count} أخرى",
    one: "عرض {count} أخرى",
    two: "عرض اثنتين أخريين",
    few: "عرض {count} أخرى",
    many: "عرض {count} أخرى",
    other: "عرض {count} أخرى",
  },
  "wallet.activity.show_more_a11y": {
    zero: "عرض {count} دفعة أخرى",
    one: "عرض {count} دفعة أخرى",
    two: "عرض دفعتين أخريين",
    few: "عرض {count} دفعات أخرى",
    many: "عرض {count} دفعة أخرى",
    other: "عرض {count} دفعة أخرى",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    zero: "{count} ثانية",
    one: "{count} ثانية",
    two: "ثانيتان",
    few: "{count} ثوانٍ",
    many: "{count} ثانيةً",
    other: "{count} ثانية",
  },
  "settings.general.retention_days": {
    zero: "{count} يوم",
    one: "{count} يوم",
    two: "يومان",
    few: "{count} أيام",
    many: "{count} يومًا",
    other: "{count} يوم",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    zero: "أُضيف {count} من {max}",
    one: "أُضيف {count} من {max}",
    two: "أُضيف {count} من {max}",
    few: "أُضيف {count} من {max}",
    many: "أُضيف {count} من {max}",
    other: "أُضيف {count} من {max}",
  },
  "settings.network.relay_limit": {
    zero: "يمكنك إضافة {count} مُرحِّل. أزل واحدًا لإضافة آخر.",
    one: "يمكنك إضافة {count} مُرحِّل. أزله لإضافة آخر.",
    two: "يمكنك إضافة مُرحِّلين. أزل واحدًا لإضافة آخر.",
    few: "يمكنك إضافة {count} مُرحِّلات. أزل واحدًا لإضافة آخر.",
    many: "يمكنك إضافة {count} مُرحِّلًا. أزل واحدًا لإضافة آخر.",
    other: "يمكنك إضافة {count} مُرحِّل. أزل واحدًا لإضافة آخر.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    zero: "{count} وصلة لاسلكية مفتوحة",
    one: "{count} وصلة لاسلكية مفتوحة",
    two: "وصلتان لاسلكيتان مفتوحتان",
    few: "{count} وصلات لاسلكية مفتوحة",
    many: "{count} وصلةً لاسلكية مفتوحة",
    other: "{count} وصلة لاسلكية مفتوحة",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    zero: "{count} عملية نقل",
    one: "{count} عملية نقل",
    two: "عمليتا نقل",
    few: "{count} عمليات نقل",
    many: "{count} عمليةَ نقل",
    other: "{count} عملية نقل",
  },
  "transfer.badge.a11y": {
    zero: "{label}، {count} بالمئة. افتح المحادثة.",
    one: "{label}، {count} بالمئة. افتح المحادثة.",
    two: "{label}، {count} بالمئة. افتح المحادثة.",
    few: "{label}، {count} بالمئة. افتح المحادثة.",
    many: "{label}، {count} بالمئة. افتح المحادثة.",
    other: "{label}، {count} بالمئة. افتح المحادثة.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "أحدهم بالجوار",
    zero: "{count} شخص بالجوار",
    one: "{count} شخص بالجوار",
    two: "شخصان بالجوار",
    few: "{count} أشخاص بالجوار",
    many: "{count} شخصًا بالجوار",
    other: "{count} شخص بالجوار",
  },
};

export const ar = { strings, plurals };

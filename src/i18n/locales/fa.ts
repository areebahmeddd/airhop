// fa: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "بازگشت",
  "common.close": "بستن",
  "common.cancel": "لغو",
  "common.ok": "باشه",
  "common.done": "انجام شد",
  "common.continue": "ادامه",
  "common.try_again": "دوباره تلاش کنید",
  "common.camera_failed": "دوربین باز نشد",
  "common.add": "افزودن",
  "common.remove": "برداشتن",
  "common.delete": "حذف",
  "common.copy": "کپی",
  "common.copied": "کپی شد",
  "common.share": "هم‌رسانی",
  "common.settings": "تنظیمات",
  "common.on": "روشن",
  "common.off": "خاموش",

  // ---- Dates ----
  "format.today": "امروز",
  "format.yesterday": "دیروز",
  "format.just_now": "همین حالا",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "گفتگوها",
  "nav.tab.mesh": "مش",
  "nav.tab.wallet": "کیف پول",
  "nav.tab.profile": "شما",
  "a11y.tab.new_peers": "{label}، فردی تازه در نزدیکی",
  "nav.notifications": "اعلان‌ها",
  "chat.subtab.channels": "کانال‌ها",
  "chat.subtab.direct": "مستقیم",
  "chat.subtab.dms": "پیام‌های مستقیم",
  "chat.search.placeholder": "جستجوی گفتگوها…",
  "chat.search.a11y": "جستجوی گفتگوها و پیام‌ها",
  "chat.search.close": "بستن جستجو",
  "chat.search.clear": "پاک کردن جستجو",
  "chat.filter.a11y": "فیلتر گفتگوها",
  "chat.filter.all": "همه",
  "chat.filter.unread": "خوانده‌نشده",
  "chat.filter.groups": "گروه‌ها",
  "chat.filter.verified": "تأییدشده",
  "chat.filter.nearby": "نزدیک",
  "chat.filter.private": "خصوصی",
  "chat.filter.none": "هیچ گفتگویی با این فیلتر مطابقت ندارد",
  "mesh.view.radar": "نمای رادار",
  "mesh.view.list": "نمای فهرست",
  "mesh.view.radar_short": "رادار",
  "mesh.view.list_short": "فهرست",

  // ---- Legal document names ----
  "legal.last_updated": "آخرین به‌روزرسانی: {date}",
  "legal.terms": "شرایط استفاده از خدمات",
  "legal.privacy": "سیاست حریم خصوصی",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ارتباط مش خصوصی",
  "onboarding.welcome.cta": "شروع کنید",
  "onboarding.welcome.cta_hint": "برای ادامه با شرایط زیر موافقت کنید",
  "onboarding.welcome.consent_a11y":
    "موافقت با شرایط استفاده از خدمات و سیاست حریم خصوصی",
  "onboarding.welcome.open_terms": "باز کردن شرایط استفاده از خدمات",
  "onboarding.welcome.open_privacy": "باز کردن سیاست حریم خصوصی",
  "onboarding.welcome.consent":
    "با زدن {cta}، شما با {terms} و {privacy} ما موافقت می‌کنید.",
  "onboarding.welcome.transfer": "انتقال از گوشی دیگر",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "در حال ساخت هویت شما",
  "onboarding.identity.body":
    "کلیدهای رمزنگاری شما روی همین دستگاه ساخته می‌شوند.\nهیچ چیزی به جایی فرستاده نمی‌شود.",
  "onboarding.identity.failed_heading": "کلیدهای شما ساخته نشد",
  "onboarding.identity.failed_body":
    "این دستگاه به Airhop اجازه نداد کلیدها را ایمن ذخیره کند. دوباره تلاش کنید، یا گوشی را دوباره روشن کنید و Airhop را باز کنید.",
  "onboarding.identity.steps_list_a11y":
    "مراحل: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "ساخت جفت کلید ثابت X25519",
  "onboarding.identity.step.ed25519": "ساخت جفت کلید امضای Ed25519",
  "onboarding.identity.step.keychain": "ذخیرهٔ کلیدها در کلیدان سیستم‌عامل",
  "onboarding.identity.step.peer_id": "استخراج شناسهٔ همتا",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "نام شما روی مش",
  "onboarding.username.peer_id": "شناسهٔ همتا",
  "onboarding.username.card_full_a11y":
    "نام شما روی مش {username} است. شناسهٔ همتا {peerID}. الگوریتم: {algorithm}. محل ذخیره: {storage}. نیاز به حساب: {account}.",
  "onboarding.username.explanation":
    "این نام کاربری به شکل قطعی از کلید عمومی شما ساخته می‌شود. روی هر دستگاهی که شناسهٔ همتای شما را ببیند یکسان است.",
  "onboarding.username.cta": "ورود به Airhop",
  "onboarding.username.prop.algorithm": "الگوریتم",
  "onboarding.username.prop.storage": "محل ذخیره",
  "onboarding.username.prop.storage_value": "فقط کلیدان سیستم‌عامل",
  "onboarding.username.prop.account": "نیاز به حساب",
  "onboarding.username.prop.account_value": "ندارد",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "انتقال از گوشی دیگر",
  "onboarding.transfer.preparing": "در حال آماده‌سازی",
  "onboarding.transfer.scan_heading": "این کد را با گوشی قدیمی‌تان اسکن کنید",
  "onboarding.transfer.step_open": "Airhop را روی گوشی قدیمی‌تان باز کنید",
  "onboarding.transfer.step_go": "به {tab} بروید، سپس {row}",
  "onboarding.transfer.step_scan": "آن را رو به این کد بگیرید",
  "onboarding.transfer.network_note":
    "هر دو گوشی باید روی یک Wi-Fi یا یک هات‌اسپات باشند. چیزی از اینترنت نمی‌گذرد.",
  "onboarding.transfer.qr_a11y":
    "کد انتقال. آن را با Airhop روی گوشی قدیمی‌تان اسکن کنید.",
  "onboarding.transfer.offline_title": "به Wi-Fi وصل شوید",
  "onboarding.transfer.offline_body":
    "هر دو گوشی را به یک Wi-Fi وصل کنید، یا هات‌اسپات یکی را روشن کنید و با دیگری به آن بپیوندید. نیازی به اینترنت نیست.",
  "onboarding.transfer.incoming": "در حال انتقال {name}",
  "onboarding.transfer.confirm_title": "گوشی قدیمی‌تان را بررسی کنید",
  "onboarding.transfer.confirm_body":
    "گوشی قدیمی‌تان باید همین واژه‌ها را نشان دهد. اگر واژه‌های دیگری نشان می‌دهد، یا هیچ واژه‌ای، لغو کنید.",
  "onboarding.transfer.confirm_cta": "یکی هستند",
  "onboarding.transfer.waiting_old": "روی گوشی قدیمی‌تان «{action}» را بزنید",
  "onboarding.transfer.receiving": "در حال دریافت {percent}%",
  "onboarding.transfer.saving": "در حال ذخیره روی این گوشی",
  "onboarding.transfer.releasing": "در حال پایان کار روی گوشی قدیمی‌تان",
  "onboarding.transfer.keep_open": "تا پایان کار، هر دو گوشی را باز نگه دارید.",
  "onboarding.transfer.check_title": "گوشی قدیمی‌تان را بررسی کنید",
  "onboarding.transfer.check_body":
    "همه چیز روی این گوشی است. پیش از ادامه، مطمئن شوید گوشی قدیمی‌تان می‌گوید پاک شده است، یا روی آن «پاک کردن این گوشی» را بزنید.",
  "onboarding.transfer.failed_title": "انتقال کامل نشد",
  "onboarding.transfer.failed_canceled":
    "انتقال روی گوشی قدیمی‌تان لغو شد. چیزی اینجا ذخیره نشد.",
  "onboarding.transfer.failed_interrupted":
    "اتصال قطع شد. چیزی اینجا ذخیره نشد.",
  "onboarding.transfer.failed_storage":
    "این گوشی نتوانست آنچه رسید را ذخیره کند، پس چیزی نگه داشته نشد.",
  "onboarding.transfer.failed_incompatible":
    "گوشی قدیمی‌تان نسخهٔ تازه‌تری از Airhop دارد. این گوشی را به‌روز کنید و دوباره امتحان کنید.",
  "onboarding.transfer.failed_unavailable":
    "این گوشی نمی‌تواند اتصال شبکهٔ محلی برقرار کند.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "به Airhop خوش آمدید!",
  "onboarding.hello.p1":
    "Airhop روی بستر bitchat و به عنوان یک پروژهٔ جانبی مستقل و متن‌باز ساخته شده است. وابسته به پروژهٔ bitchat نیست و مورد تأیید آن هم نیست، و همچنین تقلیدی از هیچ اپلیکیشن یا سرویس موجودی نیست، فقط چیزی است که از ساختن و به اشتراک گذاشتنش با جامعه لذت می‌برم.",
  "onboarding.hello.p2":
    "این نخستین انتشار برای iOS و Android است، پس با اینکه آن را با دوستانم آزمایش کرده‌ام، احتمالاً به چند اشکال برمی‌خورید. اگر چنین شد، یا اگر ایده‌ای برای یک قابلیت دارید، خوشحال می‌شوم بشنوم. در {github} یک issue باز کنید یا به {email} ایمیل بزنید.",
  "onboarding.hello.p3":
    "اگر Airhop برایتان مفید بود، ستاره‌ای در {github} یا نقدی در {store} بگذارید. این کار کمک می‌کند افراد بیشتری این پروژه را پیدا کنند. ممنون که امتحانش کردید!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "پیش از آنکه گوشی‌تان بپرسد",
  "onboarding.primer.lede":
    "این‌ها کاری است که هر کدام انجام می‌دهند، و کاری که انجام نمی‌دهند.",
  "onboarding.primer.bluetooth.title": "بلوتوث",
  "onboarding.primer.bluetooth.body":
    "دستگاه‌های نزدیک را پیدا می‌کند و پیام‌ها را میانشان جابه‌جا می‌کند. مش از همین ساخته می‌شود و بدون اتصال اینترنت کار می‌کند.",
  "onboarding.primer.location.title": "موقعیت مکانی",
  "onboarding.primer.location.body":
    "شما را در کانال‌های منطقهٔ نزدیک قرار می‌دهد، از یک محله تا یک استان. Airhop هرگز شما را ردیابی نمی‌کند، و موقعیت دقیقتان هرگز از دستگاهتان بیرون نمی‌رود.",
  "onboarding.primer.notifications.title": "اعلان‌ها",
  "onboarding.primer.notifications.body":
    "حتی وقتی برنامه بسته است، از پیام‌های تازه باخبر شوید. اعلان‌ها روی خود دستگاه شما ساخته می‌شوند و هیچ سروری در کار نیست.",
  "onboarding.primer.footnote":
    "می‌توانید نه بگویید. پیام‌ها همچنان از راه اینترنت می‌روند و می‌آیند، و بعداً می‌توانید در تنظیمات نظرتان را عوض کنید.",
  "onboarding.primer.cta_a11y": "ادامه به درخواست‌های دسترسی",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "دسترسی بلوتوث",
  "permission.bluetooth.purpose": "یافتن دستگاه‌های نزدیک روی مش",
  "permission.location.label": "دسترسی موقعیت مکانی",
  "permission.location.purpose":
    "رسیدن به کانال‌های موقعیت فراتر از برد بلوتوث",
  "permission.open_settings": "باز کردن تنظیمات",
  "permission.not_now": "الان نه",
  "permission.blocked_title": "{label} خاموش است",
  "permission.blocked_body": "برای {purpose} آن را در تنظیمات روشن کنید.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "مشکلی پیش آمد",
  "error.boundary.body":
    "Airhop به مشکلی غیرمنتظره برخورد و ناچار شد آنچه را نشان می‌داد متوقف کند.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "کلیدهایتان باز نمی‌شوند",
  "launch.keys_unreadable_body":
    "گوشی‌تان قفل کلیدهای Airhop را باز نکرد. قفل گوشی را باز کنید، سپس دوباره تلاش کنید.",
  "launch.start_over": "پاک کردن و شروع از نو",
  "launch.start_over_confirm_title": "این گوشی پاک شود؟",
  "launch.start_over_confirm_body":
    "هویت، پیام‌ها، مخاطبان و کیف پول شما روی این گوشی نابود می‌شوند و از نو، به‌عنوان کسی تازه، شروع می‌کنید. این کار برگشت‌پذیر نیست.",

  // ---- App lock ----
  "lock.title": "Airhop قفل است",
  "lock.body": "آن را با قفل صفحهٔ گوشی‌تان باز کنید.",
  "lock.unlock": "باز کردن قفل",
  "lock.auth_prompt": "برای باز کردن Airhop تأیید کنید که خودتان هستید",

  // ---- Chats: channel list ----
  "chat.channels.default": "کانال‌های پیش‌فرض",
  "chat.channels.yours": "کانال‌های شما",
  "chat.channels.none": "هنوز کانالی نیست",
  "chat.channels.none_hint": "برای پیوستن یا ساختن، {plus} بالا را بزنید.",
  "chat.channels.none_desc":
    "هنوز کانالی نیست. برای پیوستن یا ساختن، از دکمهٔ افزودن در سربرگ استفاده کنید.",
  "chat.channels.show_fewer": "نمایش کانال‌های پیش‌فرض کمتر",
  "chat.channels.show_less": "کمتر نشان بده",
  "chat.channels.info": "اطلاعات کانال",
  "chat.channels.pin": "سنجاق کردن کانال",
  "chat.channels.unpin": "برداشتن سنجاق کانال",
  "chat.channels.mute": "بی‌صدا کردن کانال",
  "chat.channels.unmute": "باصدا کردن کانال",
  "chat.channels.leave": "ترک کانال",
  "chat.channels.leave_confirm": "ترک کن",
  "chat.channels.clear_body":
    "همهٔ پیام‌های {name} حذف شود؟ این کار برگشت‌پذیر نیست.",
  "chat.channels.leave_body":
    "{name} را ترک می‌کنید؟ دیگر پیام‌هایش را نمی‌گیرید، و تاریخچه‌اش از این دستگاه برداشته می‌شود.",
  "chat.channels.more_options": "گزینه‌های بیشتر برای {name}",
  "chat.channels.row_hint": "برای گزینه‌های بیشتر دو بار بزنید و نگه دارید",
  "chat.channels.teleported_tag": "{level}  ·  از راه دور",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "پاک کردن گفتگو",
  "chat.dm.remove_contact": "برداشتن مخاطب",
  "chat.dm.block": "مسدود کردن این همتا",
  "chat.dm.block_confirm": "مسدود کن",
  "chat.dm.delete": "حذف گفتگو",
  "chat.dm.delete_body":
    "این کار گفتگو را از فهرست شما برمی‌دارد و پیام‌هایش را حذف می‌کند. مخاطب می‌ماند، و پیامی تازه از او گفتگویی تازه آغاز می‌کند.",
  "chat.dm.in_range": "در محدوده",
  "chat.dm.row_hint": "برای گزینه‌های بیشتر دو بار بزنید و نگه دارید",
  "chat.dm.none": "پیام مستقیمی نیست",
  "chat.dm.none_desc":
    "به زبانهٔ مش بروید و روی یک همتا بزنید تا یک پیام مستقیم رمزگذاری‌شده آغاز شود.",
  "chat.dm.contact_info": "اطلاعات مخاطب",
  "chat.group.info": "اطلاعات گروه",
  "chat.dm.pin": "سنجاق کردن گفتگو",
  "chat.dm.unpin": "برداشتن سنجاق گفتگو",
  "chat.dm.mute": "بی‌صدا کردن گفتگو",
  "chat.dm.unmute": "باصدا کردن گفتگو",
  "chat.dm.clear_body":
    "همهٔ پیام‌ها با {name} حذف شود؟ این کار برگشت‌پذیر نیست.",
  "chat.dm.remove_contact_body":
    "{name} برداشته شود؟ این کار گفتگو را حذف و مخاطب را فراموش می‌کند. اگر دوباره پیام بدهند باز هم به شما می‌رسند.",
  "chat.dm.block_body":
    "{name} مسدود شود؟ او را در زبانهٔ مش نمی‌بینید و پیامی از او نمی‌گیرید، حتی اگر نزدیک باشد.",
  "chat.dm.more_options": "گزینه‌های بیشتر برای {name}",
  "chat.dm.remove_contact_short": "برداشتن مخاطب",
  "chat.dm.block_short": "مسدود کردن مخاطب",
  "chat.dm.signing_key_refused":
    "کسی کلید دیگری برای {name} ارائه کرد و Airhop آن را رد کرد. این گفتگو همان کلیدی را که داشت نگه می‌دارد.",
  "chat.dm.delete_short": "حذف گفتگو",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "پاک کردن پیام‌ها",
  "chat.clear_confirm": "پاک کن",
  "chat.group_badge": "گروه",
  "chat.more": "بیشتر",
  "chat.no_messages": "هنوز پیامی نیست",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "پیش‌نویس: {draft}",
  "chat.presence.nearby_none": "کسی نزدیک نیست",
  "chat.presence.active_none": "کسی فعال نیست",
  "chat.you": "شما",
  "chat.a11y.channel": "کانال {name}",
  "chat.a11y.group": "گروه {name}",
  "chat.a11y.muted": "بی‌صدا",
  "chat.a11y.pinned": "سنجاق‌شده",
  "chat.pin_limit": "حداکثر {max} گفتگو را می‌توان سنجاق کرد",
  "chat.pin_limit_body": "برای باز شدن جا، یکی را از سنجاق بردارید.",

  // ---- Chats: start something new ----
  "chat.new.title": "چیزی تازه آغاز کنید",
  "chat.new.channel": "ساخت یک کانال خصوصی",
  "chat.new.channel_label": "کانال خصوصی",
  "chat.new.channel_desc":
    "اتاقی که هر کس پیوند را داشته باشد می‌تواند به آن بپیوندد. یکی بسازید، یا با پیوندی که برایتان فرستاده‌اند بپیوندید.",
  "chat.new.group": "ساخت یک گروه خصوصی",
  "chat.new.group_label": "گروه خصوصی",
  "chat.new.group_desc":
    "افراد مشخصی را برگزینید. تا 64 نفر. از راه بلوتوث، و وقتی اینترنت روشن است از راه آن.",
  "chat.new.place": "رفتن به جایی با ژئوهش",
  "chat.new.place_label": "رفتن به یک جا",
  "chat.new.place_desc": "کانال موقعیت هر جایی را با ژئوهش آن باز کنید.",
  "chat.new.reach": "دسترس",
  "chat.new.reach_internet": "از راه بلوتوث و اینترنت به اعضا می‌رسد.",
  "chat.new.reach_mesh": "در محدودهٔ بلوتوث کار می‌کند، نه از راه اینترنت.",
  "chat.new.reach_internet_desc":
    "از راه اینترنت هم به اعضا می‌رسد. رله‌ها می‌بینند کانال فعال است، اما هرگز پیام‌هایش یا اینکه چه کسی در آن است را نمی‌بینند.",
  "chat.new.reach_mesh_desc":
    "روی مش محلی می‌ماند. خصوصی‌ترین حالت، چیزی از محدودهٔ بلوتوث بیرون نمی‌رود.",
  "chat.new.join_link": "پیوستن به یک کانال خصوصی با پیوند دعوت",
  "chat.new.back_to_chooser": "بازگشت به گزینه‌ها",
  "chat.new.create_channel": "ساخت کانال",
  "chat.new.name_required": "اول نام کانال را وارد کنید",
  "chat.new.name_taken": "آن نام از پیش گرفته شده است",
  "chat.new.create": "بساز",
  "chat.new.e2ee":
    "سرتاسر رمزگذاری‌شده. تنها اعضا می‌توانند پیام‌ها را بخوانند.",
  "chat.new.invite_only":
    "تنها با دعوت. هر کس پیوند را با او هم‌رسانی کنید می‌تواند بپیوندد. از دید بقیه پنهان می‌ماند، حتی همتاهای نزدیک.",
  "chat.new.name_exists": "کانالی با این نام از پیش هست.",
  "chat.new.reach_bluetooth_chip": "فقط بلوتوث",
  "chat.new.reach_internet_chip": "بلوتوث + اینترنت",
  "chat.new.have_link": "پیوستن با پیوند دعوت",

  // ---- Chats: join by link ----
  "chat.join.title": "پیوستن با یک پیوند",
  "chat.join.not_airhop": "این پیوند Airhop نیست.",
  "chat.join.reach_internet": "از راه بلوتوث و اینترنت به اعضا می‌رسد.",
  "chat.join.reach_mesh": "در محدودهٔ بلوتوث می‌ماند.",
  "chat.join.contact_card":
    "یک کد مخاطب. او را به مخاطبان شما می‌افزاید و گفتگو را باز می‌کند.",
  "chat.join.unverified": "آن پیوند تأیید نشد",
  "chat.join.unverified_body":
    "کد مخاطب با کلیدهای خودش نمی‌خواند، پس افزوده نشد. از آن‌ها بخواهید کد تازه‌ای بفرستند.",
  "chat.join.paste": "چسباندن از بریده‌دان",
  "chat.join.join": "بپیوند",
  "chat.join.public_channel":
    "کانال عمومی {name}. هر کس نزدیک باشد می‌تواند بخواندش.",
  "chat.join.private_channel": "کانال خصوصی {name}. {reach}",
  "chat.join.dm_with": "پیام مستقیم با {name}.",
  "chat.join.joined_as": "با نام {name} پیوستید",
  "chat.join.name_clash_body":
    "شما از پیش در یک {name} دیگر هستید. نام کانال‌ها فقط برچسب‌اند، پس این دعوت کانال خودش را باز کرد و آنکه در آن بودید دست‌نخورده ماند.",
  "chat.join.paste_hint":
    "پیوند Airhop با airhop:// آغاز می‌شود. یکی را اینجا بچسبانید، یا آنچه را زدن روی یک پیوند اینجا پر کرده بررسی کنید.",
  "chat.join.key_note":
    "دعوت یک کانال خصوصی کلید را با خود می‌آورد، پس پیوستن آنی است و از کس دیگری چیزی خواسته نمی‌شود.",
  "chat.join.offline_note":
    "برون‌خط کار می‌کند. پیوند روی همین دستگاه خوانده می‌شود، و کانال به همان اندازه‌ای می‌رسد که سازنده‌اش تنظیم کرده است.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "آن سلول باز نشد. کمی بعد دوباره تلاش کنید.",
  "chat.jump.title": "رفتن به یک جا",
  "chat.jump.globe": "انتخاب روی کره",
  "chat.jump.globe_note": "به هر جایی بچرخانید. بدون اینترنت کار می‌کند.",
  "chat.jump.saved": "جاهای ذخیره‌شده",
  "chat.jump.nearby": "اطراف",
  "chat.jump.anywhere":
    "کانال موقعیت عمومی هر جایی را باز کنید، حتی جایی که در آن نیستید.",
  "chat.jump.geohash_note":
    "ژئوهش آن را وارد کنید. هر کس موقعیتش در آن سلول بیفتد در این کانال شریک است.",
  "chat.jump.teleport_note":
    "شما به شکل «از راه دور» نمایان می‌شوید، نه نزدیک. تنها از راه اینترنت می‌رسد.",
  "chat.jump.level_cell": "سلول {level}",
  "chat.jump.already_here":
    "شما همین حالا اینجا هستید. «برو» کانال {name} شما را باز می‌کند.",
  "chat.jump.dir.n": "شمال",
  "chat.jump.dir.ne": "شمال‌شرق",
  "chat.jump.dir.e": "شرق",
  "chat.jump.dir.se": "جنوب‌شرق",
  "chat.jump.dir.s": "جنوب",
  "chat.jump.dir.sw": "جنوب‌غرب",
  "chat.jump.dir.w": "غرب",
  "chat.jump.dir.nw": "شمال‌غرب",
  "chat.jump.open_n": "باز کردن سلول سمت شمال",
  "chat.jump.open_ne": "باز کردن سلول سمت شمال‌شرق",
  "chat.jump.open_e": "باز کردن سلول سمت شرق",
  "chat.jump.open_se": "باز کردن سلول سمت جنوب‌شرق",
  "chat.jump.open_s": "باز کردن سلول سمت جنوب",
  "chat.jump.open_sw": "باز کردن سلول سمت جنوب‌غرب",
  "chat.jump.open_w": "باز کردن سلول سمت غرب",
  "chat.jump.open_nw": "باز کردن سلول سمت شمال‌غرب",
  "chat.jump.open_place": "باز کردن {name}",
  "chat.jump.remove_place": "برداشتن {name} از جاهای ذخیره‌شده",
  "chat.jump.go": "برو",
  "chat.jump.how":
    "برای یافتن یک ژئوهش: یک کانال موقعیت را باز کنید > روی نامش بزنید > از همان‌جا کپی کنید.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "بکشید تا بچرخد · با دو انگشت بزرگ‌نمایی کنید · ضربه بزنید تا وسط بیاید",
  "chat.globe.zoom_in": "برای انتخاب سلول بزرگ‌نمایی کنید",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "رفتن به {cell}",
  "chat.globe.larger": "سلول بزرگ‌تر",
  "chat.globe.smaller": "سلول کوچک‌تر",
  "chat.globe.label": "کره، با مرکز {cell}",
  "chat.globe.adjust": "برای تغییر اندازهٔ سلول، به بالا یا پایین بکشید",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "به همهٔ اعضا نرسید. وقتی نزدیک بودند دوباره تلاش کنید.",
  "chat.group.you_were_added": "شما به {name} افزوده شدید.",
  "chat.timer.you_set_1": "پیام‌های ناپدیدشونده را روی 1 روز گذاشتید",
  "chat.timer.you_set_7": "پیام‌های ناپدیدشونده را روی 7 روز گذاشتید",
  "chat.timer.you_set_30": "پیام‌های ناپدیدشونده را روی 30 روز گذاشتید",
  "chat.timer.you_off": "پیام‌های ناپدیدشونده را خاموش کردید",
  "chat.timer.you_set_local_1":
    "پیام‌های ناپدیدشونده را در همین گوشی روی 1 روز گذاشتید",
  "chat.timer.you_set_local_7":
    "پیام‌های ناپدیدشونده را در همین گوشی روی 7 روز گذاشتید",
  "chat.timer.you_set_local_30":
    "پیام‌های ناپدیدشونده را در همین گوشی روی 30 روز گذاشتید",
  "chat.timer.you_off_local":
    "پیام‌های ناپدیدشونده را در همین گوشی خاموش کردید",
  "chat.timer.peer_set_1": "{name} پیام‌های ناپدیدشونده را روی 1 روز گذاشت",
  "chat.timer.peer_set_7": "{name} پیام‌های ناپدیدشونده را روی 7 روز گذاشت",
  "chat.timer.peer_set_30": "{name} پیام‌های ناپدیدشونده را روی 30 روز گذاشت",
  "chat.timer.peer_off": "{name} پیام‌های ناپدیدشونده را خاموش کرد",
  "chat.timer.sheet_shared":
    "برای پیام‌هایی که از این پس فرستاده می‌شوند، روی هر دو گوشی. زمان هر پیام روی گوشی فرستنده از فرستادن، و روی گوشی دیگر از نخستین خواندن شمرده می‌شود. جلوی گرفتن نماگرفت را نمی‌توان گرفت.",
  "chat.timer.sheet_pending":
    "روی همین گوشی تنظیم شد. دفعهٔ بعد که به هم وصل شوید به {name} می‌رسد و بعد روی هر دو گوشی اعمال می‌شود.",
  "chat.timer.sheet_bitchat":
    "فقط روی همین گوشی. برنامهٔ {name} از زمان‌سنج مشترک پشتیبانی نمی‌کند.",
  "chat.timer.sheet_local":
    "فعلا فقط روی همین گوشی. اگر برنامهٔ {name} از زمان‌سنج مشترک پشتیبانی کند، دفعهٔ بعد که به هم وصل شوید به او می‌رسد.",
  "chat.group.invited": "شما به {name} دعوت شدید.",
  "chat.group.invited_you": "شما را به {name} دعوت کرد",
  "chat.group.decline": "رد کردن",
  "chat.group.decline_title": "دعوت به {name} رد شود؟",
  "chat.group.decline_body":
    "{name} در مخاطبان شما نیست. او را هم مسدود کنید تا دیگر دعوت یا پیامی از او نگیرید.",
  "chat.group.decline_block": "رد کردن و مسدود کردن",
  "chat.group.you_were_removed":
    "شما از {name} برداشته شدید. دیگر نمی‌توانید اینجا بخوانید یا بفرستید.",
  "chat.group.removed_you": "شما را از {name} برداشت",
  "chat.group.add_failed": "افزودنشان ممکن نشد",
  "chat.group.add_failed_body":
    "چیزی تغییر نکرد. یا همین حالا در دسترس نیستند، یا گروه با 64 نفر پر است، یا شما سازنده‌اش نیستید.",
  "chat.group.remove_failed": "برداشتنشان ممکن نشد",
  "chat.group.remove_failed_body":
    "چیزی تغییر نکرد. تنها کسی که گروه را ساخته می‌تواند اعضایش را عوض کند.",
  "chat.group.leave_creator_body":
    "{name} را ترک می‌کنید؟ شما این گروه را ساخته‌اید، و تنها سازنده‌اش می‌تواند اعضا را بیفزاید یا بردارد، بنابراین پس از رفتن شما دیگر کسی نمی‌تواند چنین کند. تاریخچه‌اش از این دستگاه برداشته می‌شود.",
  "chat.group.e2ee":
    "سرتاسر رمزگذاری‌شده. تنها اعضا می‌توانند پیام‌ها را بخوانند.",
  "chat.group.cap":
    "تا 64 نفر، به انتخاب شما. پیوند دعوتی در کار نیست، پس کسی با هدایت پیوند وارد نمی‌شود.",
  "chat.group.reach":
    "اعضای درون محدودهٔ بلوتوث پیام‌ها را مستقیم می‌گیرند. بقیه وقتی اینترنت روشن است از راه آن، یا همین که به محدوده برگردند، می‌گیرندشان.",
  "chat.group.members_label": "اعضا",
  "chat.group.none_in_range":
    "کسی در محدوده نیست. هنگام ساخت گروه، اعضا باید نزدیک باشند.",
  "chat.group.create_title": "ساخت یک گروه",
  "chat.group.name_placeholder": "نام گروه",
  "chat.group.create": "بساز",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "مش محلی · فقط بلوتوث",
  "chat.scope.mesh_desc":
    "به دستگاه‌های داخل محدودهٔ بلوتوث (تقریباً 10 تا 100 متر) می‌رسد. اینترنت لازم نیست. برای هماهنگی محلی عالی است.",
  "chat.scope.block": "بلوک شهری · حدود 100 متر",
  "chat.scope.block_desc":
    "پوشش در حد یک بلوک شهری. پیام‌ها از راه اینترنت پل زده می‌شوند تا همتاهای بیرون از محدودهٔ بلوتوث اما نزدیک هم بتوانند شرکت کنند.",
  "chat.scope.neighborhood": "محله · حدود 1 کیلومتر",
  "chat.scope.neighborhood_desc":
    "پوشش در حد یک محله. با کمک رله، همتاهای سراسر منطقه حتی بدون پیوند مستقیم بلوتوثی هم در دسترس‌اند.",
  "chat.scope.city": "شهر · حدود 10 کیلومتر",
  "chat.scope.city_desc":
    "کانالی در پهنهٔ شهر. از رله‌های اینترنتی مکان‌دار استفاده می‌کند تا به همتاهای سراسر کلان‌شهر برسد.",
  "chat.scope.province": "استان · حدود 100 کیلومتر",
  "chat.scope.province_desc":
    "پوشش در حد استان. از راه اینترنت پل زده می‌شود تا در پهنه‌ای چندصد کیلومتری برسد.",
  "chat.scope.country": "کشور یا منطقه · حدود 1000 کیلومتر",
  "chat.scope.country_desc":
    "پوشش سراسر کشور. هر کاربر Airhop یا bitchat در آن منطقه می‌تواند بپیوندد و پیام‌ها را بخواند.",
  "chat.transport.bluetooth": "فقط بلوتوث",
  "chat.transport.both": "بلوتوث + اینترنت",
  "chat.transport.internet": "فقط اینترنت",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "فرمان /{cmd}: {hint}",
  "chat.cmd.hug_hint": "یک آغوش گرم بفرست",
  "chat.cmd.slap_hint": "با یک ماهی قزل‌آلای بزرگ بزن",
  "chat.cmd.emote_needs_target": "بگویید چه کسی، مثل /{command} @نام",
  "chat.status.sending": "در حال فرستادن…",
  "chat.status.undo_send": "لغو ارسال",
  "chat.status.undo": "لغو",
  "chat.status.sent": "فرستاده شد",
  "chat.status.received": "دریافت شد",
  "chat.status.failed": "ناموفق",
  "chat.status.canceled": "لغو شد",
  "chat.status.waiting": "در انتظار",
  "chat.status.sending_short": "در حال فرستادن",
  "chat.status.receiving": "در حال دریافت",
  "chat.thread.not_available": "اینجا در دسترس نیست",
  "chat.thread.relay_no_media":
    "گرهٔ بازپخش پیام‌ها را جابه‌جا می‌کند، اما هیچ پیوست یا پیام صوتی را باز نمی‌کند.",
  "chat.thread.private_channel": "کانال خصوصی",
  "chat.thread.location_channel": "کانال موقعیت",
  "chat.thread.public_channel": "کانال عمومی",
  "chat.thread.notices": "اطلاعیه‌های این کانال",
  "chat.thread.invite": "دعوت کسی به این کانال",
  "chat.thread.location_off": "موقعیت مکانی خاموش · فقط به افراد نزدیک می‌رسد",
  "chat.thread.not_in_range": "نزدیک نیست. از راه اینترنت تحویل می‌شود.",
  "chat.thread.not_nearby":
    "نزدیک نیست. هر وقت به محدوده بازگردند یا برخط شوند تحویل می‌دهیم.",
  "chat.thread.no_keys":
    "برای پیام دادن به آن‌ها باید در محدودهٔ بلوتوث باشید، یا کدشان را بپویید.",
  "chat.geo.card_received":
    "{name} مخاطب خود را هم‌رسانی کرد. مال خودتان را هم بفرستید تا پس از جابه‌جا شدن هر کدامتان بتوانید حرف زدن را ادامه دهید.",
  "chat.geo.exchange_complete":
    "مخاطبان رد و بدل شد. اکنون از هر جایی به هم می‌رسید.",
  "chat.geo.keep_person": "این فرد را نگه دار",
  "chat.geo.keep_person_desc":
    "مخاطب خود را هم‌رسانی کنید تا پس از جابه‌جا شدن هر کدامتان بتوانید حرف زدن را ادامه دهید. آن‌ها هویت همیشگی شما را خواهند دانست.",
  "chat.geo.card_sent": "هم‌رسانی شد · در انتظار مال آن‌ها",
  "chat.thread.left_cell":
    "شما این منطقه را ترک کرده‌اید، پس آن‌ها اینجا به شما نمی‌رسند. برای ادامهٔ گفتگو از هر جایی، مخاطبان را رد و بدل کنید.",
  "chat.thread.no_route":
    "همین حالا نمی‌شود به آن‌ها رسید. پیام هر وقت راهی پیدا شود فرستاده می‌شود.",
  "chat.thread.empty": "هنوز پیامی نیست",
  "chat.thread.empty_desc": "یک گفتگوی رمزگذاری‌شده آغاز کنید.",
  "chat.thread.jump_latest": "پرش به تازه‌ترین پیام",
  "chat.thread.nostr_key": "کلید عمومی Nostr",
  "chat.thread.in_range": "در محدوده",
  "chat.thread.message": "پیام",
  "chat.thread.message_placeholder": "پیام…",
  "chat.thread.length_full": "پیام پر است",
  "chat.thread.waiting_for": "در انتظار بازگشت {name} · {percent}",
  "chat.transfer.progress": "{done} از {total}",
  "chat.transfer.speed": "{size}/ث",
  "chat.transfer.left": "{time} مانده",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "همتا",
  "chat.thread.cancel_transfer": "لغو {name}",
  "chat.thread.hide_transfer": "پنهان کردن پیشرفت",
  "chat.thread.hide_transfer_hint": "فایل همچنان می‌رسد",
  "chat.thread.bridged": "پل‌خورده",
  "chat.thread.invite_body":
    "در {channel} روی Airhop به من بپیوندید — پیام‌رسان مش خصوصی با اولویت برون‌خط.",
  "chat.thread.view_info": "دیدن اطلاعات {name}",
  "chat.board.urgent_one": "اطلاعیهٔ فوری از {author} · {content}",
  "chat.board.urgent_one_anon": "اطلاعیهٔ فوری · {content}",
  "chat.thread.say_something": "در {channel} چیزی بگویید.",
  "chat.thread.unconfirmed_since": "از {date} تحویلی تأیید نشده است",
  "chat.thread.no_reach": "همتایی در نزدیکی نیست · هنوز کسی این را نگرفته است",
  "chat.thread.channel_needs_internet":
    "اینترنت خاموش · این کانال تنها به کسانی می‌رسد که در محدودهٔ بلوتوث‌اند",
  "chat.thread.cell_needs_internet":
    "اینترنت خاموش · به این سلول تنها از راه اینترنت می‌شود رسید",
  "chat.thread.geo_dm_needs_internet":
    "اینترنت خاموش · این گفتگو تنها از راه اینترنت جابه‌جا می‌شود",
  "chat.thread.via_gateway":
    "اینترنت خاموش · دستگاهی نزدیک این را برای شما برخط می‌برد",
  "chat.thread.group_queued":
    "هنوز کسی از این گروه نزدیک نیست. هر وقت باشند به آن‌ها می‌رسد.",
  "chat.thread.no_group_key":
    "شما دیگر در این گروه نیستید، پس این فرستاده نمی‌شود",
  "chat.thread.no_reach_offline":
    "اینترنت خاموش و همتایی هم نزدیک نیست · هنوز کسی این را نگرفته است",
  "chat.thread.mention": "نام بردن از {name}",
  "chat.thread.someone_talking": "{hold}. {name} در حال صحبت است.",
  "chat.thread.attach_note":
    "ویدیوها و فایل‌ها فقط در برد بلوتوث فرستاده می‌شوند. عکس‌ها و پیام‌های صوتی تا وقتی آنلاین هستید به مخاطبان اینترنتی هم می‌رسند.",
  "chat.thread.media_securing":
    "نخست باید رمزگذاری با این فرد برقرار شود. کمی بعد دوباره تلاش کنید.",
  "chat.thread.media_unsupported":
    "برنامه‌شان نمی‌تواند عکس یا پیام صوتی رمزگذاری‌شده دریافت کند، پس این فرستاده نشد.",
  "chat.thread.media_tor":
    "تا وقتی Tor روشن است، عکس‌ها و پیام‌های صوتی از راه اینترنت فرستاده نمی‌شوند.",
  "chat.thread.message_peer": "پیام به {name}",
  "chat.thread.send": "فرستادن پیام",
  "chat.thread.group": "گروه",
  "chat.bridge.nearby_only": "فقط نزدیک: این پیام را از پل مش دور نگه دار",
  "chat.bridge.nearby_label": "فقط نزدیک · روی بلوتوث می‌ماند",
  "chat.bridge.bridging_label":
    "در حال پل زدن به مناطق نزدیک · برای فقط نزدیک بزنید",
  "chat.screenshot.you_took": "شما عکس صفحه گرفتید",
  "chat.screenshot.you_took_private": "شما عکس صفحه گرفتید · به کسی گفته نشد",
  "chat.screenshot.peer_took": "{name} عکس صفحه گرفت",
  "chat.screenshot.notified_dm":
    "به {name} خبر داده شد که شما از این گفتگو عکس صفحه گرفتید.",
  "chat.screenshot.notified":
    "به همهٔ کسانی که در این کانال‌اند خبر داده شد که شما عکس صفحه گرفتید.",
  "chat.screenshot.not_notified":
    "به کسی خبر داده نشد. این کانال عمومی است، پس اعلام عکس صفحه ثبت می‌کرد که شما اینجا بوده‌اید.",
  "chat.thread.error": "خطا",
  "chat.thread.go_back": "بازگشت",
  "chat.bubble.via_bridge": "از راه پل مش",
  "chat.bubble.view_profile": "دیدن نمایهٔ {name}",
  "chat.bubble.forwarded": "هدایت‌شده",
  "chat.bubble.attachment": "پیوست",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "برای گزینه‌های بیشتر دو بار بزنید و نگه دارید",
  "chat.bubble.more_options": "گزینه‌های بیشتر",
  "chat.bubble.open_link": "باز کردن {link}",
  "chat.bubble.link_confirm_body":
    "در مرورگر شما باز می‌شود، بیرون از Airhop. سایت می‌تواند نشانی IP شما را ببیند.",
  "chat.bubble.link_confirm_open": "باز کردن",
  "chat.bubble.status_delivered": "رسیده",
  "chat.bubble.status_read": "خوانده‌شده",
  "chat.bubble.failed_retry": "فرستادن ناموفق بود. برای تلاش دوباره بزنید.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "اطلاعات پیام",
  "chat.info.delivered_to": "به {name} رسید",
  "chat.info.read_by": "{name} خواند",
  "chat.info.group_reach_desc": "همین حالا در دسترس، نه تأیید تحویل",
  "chat.info.group_alone": "عضو دیگری نیست",
  "chat.info.today_at": "امروز {time}",
  "chat.info.sending": "در حال فرستادن…",
  "chat.info.failed": "فرستادن ناموفق بود",
  "chat.info.courier": "دستگاهی دیگر آن را برد",
  "chat.info.courier_desc": "برای تحویل با بیشترین تلاش به مش سپرده شد",
  "chat.info.sent": "فرستاده شد",
  "chat.info.queued": "در انتظار ارسال",
  "chat.info.queued_desc":
    "تا وقتی راهی به آن‌ها باز شود روی همین گوشی نگه داشته می‌شود",
  "chat.info.waiting": "در انتظار…",
  "chat.info.reclaimed": "پس گرفته شد",
  "chat.info.reclaimed_desc":
    "شما این پرداخت را به کیف پول خود بازگرداندید، پس تحویل نخواهد شد",
  "chat.action.info": "اطلاعات پیام",
  "chat.action.save_photos": "ذخیره در عکس‌ها",
  "chat.action.save_copy": "ذخیرهٔ یک نسخه",
  "chat.action.forward": "هدایت",
  "chat.action.select": "انتخاب",
  "chat.select.cancel": "لغو انتخاب",
  "chat.action.reply": "پاسخ",
  "chat.action.react": "واکنش با {emoji}",
  "chat.reply.replying_to": "در پاسخ به {name}",
  "chat.reply.cancel": "لغو پاسخ",
  "chat.reply.a11y": "در پاسخ به {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "نمایش پیام نقل‌شده",
  "chat.reaction.chip": "واکنش {emoji}",
  "chat.preview.reaction": "با {emoji} واکنش نشان داد",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "از bitchat هم‌رسانی شده است. Airhop نمی‌تواند آن را باز کند.",
  "chat.remote_media.tap_load": "برای بارگذاری بزنید",
  "chat.remote_media.loading": "در حال بارگذاری…",
  "chat.remote_media.failed": "بارگذاری ناموفق بود. برای تلاش دوباره بزنید.",
  "chat.remote_media.internet_off": "اینترنت خاموش است",
  "chat.remote_media.tor_paused": "تا وقتی Tor روشن است متوقف است",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "دوربین",
  "chat.attach.camera_desc": "گرفتن عکس یا ویدیو",
  "chat.attach.camera_desc_photo": "گرفتن عکس",
  "chat.attach.video": "ضبط ویدیو",
  "chat.attach.video_desc": "ضبط یک کلیپ کوتاه",
  "chat.attach.library": "گالری عکس",
  "chat.attach.library_desc": "انتخاب از گالری شما",
  "chat.attach.document": "سند",
  "chat.attach.document_desc": "فرستادن هر فایل یا PDF",
  "chat.attach.voice": "پیام صوتی",
  "chat.attach.voice_desc": "ضبط و فرستادن یک پیام صوتی",
  "chat.attach.ecash": "فرستادن ecash",
  "chat.attach.ecash_desc": "فرستادن Cashu sats از کیف پول شما",
  "chat.attach.location": "موقعیت مکانی",
  "chat.attach.location_desc": "بفرستید همین حالا کجا هستید",
  "chat.attach.live": "پخش زنده",
  "chat.attach.live_desc": "دوربینت را برای افراد نزدیک پخش کن",
  "chat.attach.title": "پیوست",
  "chat.attach.send_anyway": "به هر حال بفرست",
  "chat.attach.bitchat_unopenable": "شاید نتوانند این را باز کنند",
  "chat.attach.bitchat_unopenable_body":
    "{name} روی bitchat است، که عکس و پیام صوتی را نشان می‌دهد اما هر چیز دیگر را فایلی می‌شمارد که نمی‌تواند بازش کند. می‌رسد، فقط شاید نتوانند ببینندش.",
  "chat.attach.file": "پیوست کردن یک فایل",
  "chat.attach.unavailable": "اینجا پیوست در دسترس نیست",
  "chat.attach.not_sent": "پیوست فرستاده نشد",
  "chat.attach.empty_file": "این فایل خالی است، پس چیزی برای ارسال وجود ندارد.",
  "chat.attach.read_failed":
    "در خواندن آن فایل مشکلی پیش آمد. یکی دیگر را امتحان کنید.",
  "chat.attach.caption": "افزودن یک زیرنویس…",
  "chat.attach.send": "فرستادن پیوست",
  "chat.attach.generic": "پیوست",
  "chat.video_prep.preparing": "در حال آماده‌سازی ویدیو",
  "chat.video_prep.retrying": "در حال کوچک کردن بیشتر",
  "chat.video_prep.waiting": "در انتظار آماده‌سازی ویدیو",
  "chat.video_prep.cancel": "توقف آماده‌سازی این ویدیو",
  "chat.video_prep.too_large":
    "این ویدیو را نشد آن‌قدر کوچک کرد که فرستاده شود.",
  "chat.video_prep.unreadable": "این ویدیو باز نشد. یکی دیگر را امتحان کنید.",
  "chat.video_prep.failed":
    "در آماده‌سازی آن ویدیو مشکلی پیش آمد. دوباره امتحان کنید.",
  "chat.video_prep.interrupted":
    "پیش از آماده شدن ویدیو از Airhop بیرون رفتید. دوباره بفرستیدش.",
  "chat.trim.play": "پخش پیش‌نمایش",
  "chat.trim.pause": "توقف پیش‌نمایش",
  "chat.trim.start": "آغاز کلیپ",
  "chat.trim.end": "پایان کلیپ",
  "chat.media.view_full": "دیدن عکس در تمام‌صفحه",
  "chat.media.gone_photo": "عکس روی این دستگاه نیست",
  "chat.media.gone_video": "ویدیو روی این دستگاه نیست",
  "chat.media.gone_voice": "پیام صوتی روی این دستگاه نیست",
  "chat.media.gone_file": "فایل روی این دستگاه نیست",
  "chat.media.gone_note":
    "از این گوشی پاک شده، یا از گوشی قدیمی‌تان منتقل نشده است",
  "chat.media.ask_resend": "دوباره بپرس",
  "chat.media.resend_draft": "می‌شود آن {kind} را دوباره بفرستید؟",
  "chat.media.kind_photo": "عکس",
  "chat.media.kind_video": "ویدیو",
  "chat.media.kind_voice": "پیام صوتی",
  "chat.media.kind_file": "فایل",
  "chat.media.pause_voice": "مکث پیام صوتی",
  "chat.media.play_voice": "پخش پیام صوتی",
  "chat.media.pause_video": "مکث ویدیو",
  "chat.media.play_video": "پخش ویدیو",
  "chat.media.voice_back": "5 ثانیه عقب",
  "chat.media.voice_forward": "5 ثانیه جلو",
  "chat.media.image": "تصویر",
  "chat.media.tap_load_photo": "برای بارگذاری عکس بزنید",
  "chat.media.tap_load_voice": "برای بارگذاری پیام صوتی بزنید",
  "chat.media.open_document": "باز کردن {name}",
  "chat.media.document": "سند",
  "chat.media.tap_load_video": "برای بارگذاری ویدیو بزنید",
  "chat.media.video": "ویدیو",
  "chat.media.photo": "عکس",
  "chat.media.close_photo": "بستن عکس",
  "chat.media.save_photo": "ذخیرهٔ عکس در عکس‌های شما",
  "chat.media.share_photo": "هم‌رسانی عکس",
  "chat.media.saved_videos": "در ویدیوهای شما ذخیره شد",
  "chat.media.saved_photos": "در عکس‌های شما ذخیره شد",
  "chat.media.not_saved": "ذخیره نشد",
  "chat.media.cant_open": "فایل باز نمی‌شود",
  "chat.media.no_app":
    "این دستگاه برنامه‌ای برای باز کردن یا هم‌رسانی این فایل ندارد.",
  "chat.media.open_failed": "فایل باز نشد. شاید از حافظهٔ نهان پاک شده باشد.",
  "media.blocked.nostr_only":
    "شما این فرد را فقط از راه یک رله می‌شناسید. تنها متن در دسترس است. عکس، فایل و پیام صوتی به بلوتوث نیاز دارند.",
  "media.blocked.private_channel":
    "پیوست همگانی امضا می‌شود اما رمزگذاری نمی‌شود، پس فرستادن آن به یک کانال خصوصی آن را آشکار می‌گذارد، در حالی که متن اینجا رمزگذاری‌شده می‌ماند.",
  "media.blocked.private_group":
    "پیوست همگانی امضا می‌شود اما رمزگذاری نمی‌شود، پس فرستادن آن به یک گروه خصوصی آن را آشکار می‌گذارد، در حالی که متن اینجا رمزگذاری‌شده می‌ماند.",
  "media.blocked.group_voice":
    "صدای زنده به اعضای گروه در محدودهٔ بلوتوث می‌رسد. الان هیچ‌کس از این گروه در محدوده نیست. پیام صوتی به گروه به اینترنت نیاز دارد.",
  "media.blocked.group_voice_tor":
    "صدای زنده به اعضای گروه در محدودهٔ بلوتوث می‌رسد. الان هیچ‌کس از این گروه در محدوده نیست. تا وقتی Tor روشن است، پیام صوتی از راه اینترنت فرستاده نمی‌شود.",
  "media.blocked.group_voice_off":
    "صحبت در گروه از صدای زنده استفاده می‌کند که خاموش است. برای رسیدن به اعضای درون محدودهٔ بلوتوث، آن را در تنظیمات روشن کنید.",
  "media.blocked.location_channel":
    "کانال موقعیت از راه اینترنت به مردم می‌رسد، و عکس و فایل و پیام صوتی از راه بلوتوث می‌روند، پس هرگز نمی‌رسند.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "موقعیت هم‌رسانی شد",
  "chat.location.received_summary": "موقعیت خود را هم‌رسانی کرد",
  "chat.location.title": "موقعیت مکانی",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "باز کردن در Maps",
  "chat.location.no_forward": "موقعیت‌ها هدایت نمی‌شوند",
  "chat.location.no_forward_body":
    "یک موقعیت به یک نفر فرستاده می‌شود. اگر می‌خواهید کس دیگری هم آن را داشته باشد، به جایش موقعیت خودتان را هم‌رسانی کنید.",
  "chat.location.no_fix": "برای دیدن فاصله، به موقعیت مکانی اجازه دهید",
  "chat.location.send_title": "فرستادن موقعیت شما",
  "chat.location.send_body":
    "{name} تنها یک نقطه می‌بیند: جایی که همین حالا هستید. پیوسته به‌روز نمی‌شود.",
  "chat.location.send": "فرستادن موقعیت",
  "chat.location.finding": "در حال یافتن موقعیت شما…",
  "chat.location.no_location": "موقعیت شما به دست نیامد",
  "chat.location.no_location_body":
    "به موقعیت مکانی اجازه دهید و مطمئن شوید خدمات موقعیت روشن است، سپس دوباره تلاش کنید.",
  "chat.location.not_delivered": "موقعیت شما فرستاده نشد",
  "chat.location.not_delivered_body":
    "موقعیت تنها تا وقتی تازه است ارزش فرستادن دارد، پس برای بعد در صف نمی‌ماند. هر وقت {name} در دسترس بود دوباره تلاش کنید.",
  "chat.location.direction.n": "شمال",
  "chat.location.direction.ne": "شمال شرق",
  "chat.location.direction.e": "شرق",
  "chat.location.direction.se": "جنوب شرق",
  "chat.location.direction.s": "جنوب",
  "chat.location.direction.sw": "جنوب غرب",
  "chat.location.direction.w": "غرب",
  "chat.location.direction.nw": "شمال غرب",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "زنگ فرستاده شد",
  "chat.ring.received_summary": "برایتان زنگ زد",
  "chat.ring.alert.title": "{sender} برای شما زنگ می‌زند",
  "chat.ring.alert.body": "پیام‌هایتان را بررسی کنید",
  "chat.ring.alert.open": "باز کردن",
  "chat.ring.alert.snooze": "به تعویق انداختن 1 ساعت",
  "chat.ring.sent_snoozed": "زنگ فرستاده شد · به تعویق افتاده",
  "chat.ring.sent_too_soon": "زنگ فرستاده شد · خیلی زود",
  "chat.ring.sent_not_allowed": "زنگ فرستاده شد · مجاز نیست",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "اینجا پیام صوتی در دسترس نیست",
  "chat.voice.hold_live": "برای صحبت زنده نگه دارید",
  "chat.voice.hold_record": "برای ضبط یک پیام صوتی نگه دارید",
  "chat.voice.cancel_recording": "لغو ضبط",
  "chat.voice.slide_cancel": "برای لغو بکشید",
  "chat.voice.release_cancel": "برای لغو رها کنید",
  "chat.voice.a11y_toggle": "برای آغاز یا پایان صحبت دو بار بزنید.",
  "chat.voice.limit_reached": "به مرز دو دقیقه رسید، برای فرستادن رها کنید",
  "chat.voice.limit_sent": "به مرز دو دقیقه رسید و پیام فرستاده شد",
  "chat.voice.stop_send": "توقف ضبط و فرستادن",
  "chat.voice.not_recorded": "پیام صوتی ضبط نشد",
  "chat.video_note.hold": "برای ضبط یادداشت ویدیویی نگه دارید",
  "chat.video_note.a11y_toggle": "برای شروع یا توقف ضبط دو بار ضربه بزنید.",
  "chat.video_note.not_recorded": "یادداشت ویدیویی ضبط نشد",
  "chat.video_note.limit_sent": "زمان تمام شد، یادداشت ویدیویی فرستاده شد",
  "chat.video_note.a11y": "یادداشت ویدیویی، برای صدا دو بار ضربه بزنید",
  "chat.video_note.sound_on": "صدا را روشن کن",
  "chat.video_note.sound_off": "صدا را خاموش کن",
  "chat.live_video.preview": "ویدیوی زنده",
  "chat.live_video.badge": "زنده",
  "chat.live_video.reconnecting": "در حال اتصال دوباره…",
  "chat.live_video.a11y":
    "{name} در حال پخش زنده است. برای تماشا دو بار ضربه بزنید.",
  "chat.live_video.live_from": "{name} در حال پخش زنده است",
  "chat.live_video.sound": "صدا",
  "chat.live_video.ended": "پخش زنده تمام شد",
  "chat.live_video.title": "ویدیوی زنده",
  "chat.live_video.go_live": "شروع پخش زنده",
  "chat.live_video.end": "پایان",
  "chat.live_video.ending": "در حال پایان…",
  "chat.live_video.end_title": "ویدیوی زنده تمام شود؟",
  "chat.live_video.end_body":
    "با پایان دادن، ضبط در همین گفتگو می‌ماند. با دور انداختن، از همه بینندگان خواسته می‌شود آن را پاک کنند.",
  "chat.live_video.discard": "دور انداختن",
  "chat.live_video.keep": "ادامهٔ پخش",
  "chat.live_video.audience_room": "همه در محدودهٔ بلوتوث می‌توانند تماشا کنند.",
  "chat.live_video.audience_dm": "فقط {name} می‌تواند تماشا کند.",
  "chat.live_video.nobody": "الان کسی در محدوده نیست که تماشا کند.",
  "chat.live_video.quality_low": "کم",
  "chat.live_video.quality_medium": "متوسط",
  "chat.live_video.quality_high": "زیاد",
  "chat.live_video.quality_low_hint":
    "از راه بلوتوث به افرادی در چند پرش دورتر می‌رسد",
  "chat.live_video.quality_medium_hint":
    "واضح‌تر، برای بینندگانی که روی Wi-Fi Aware یا همان Wi-Fi هستند",
  "chat.live_video.quality_high_hint":
    "واضح‌ترین، برای بینندگانی که روی Wi-Fi Aware یا همان Wi-Fi هستند",
  "chat.live_video.quality_needs_wifi": "به Wi-Fi در نزدیکی نیاز دارد",
  "chat.live_video.quality_bluetooth_note":
    "متوسط و زیاد به Wi-Fi در نزدیکی نیاز دارند",
  "chat.live_video.signal_good": "همگام است",
  "chat.live_video.signal_weak": "عقب می‌افتد",
  "chat.live_video.signal_poor":
    "برای ویدیو خیلی کند است، فقط صدا فرستاده می‌شود",
  "chat.live_video.mic": "میکروفون",
  "chat.live_video.no_sound": "بدون صدا",
  "chat.live_video.flip": "تعویض دوربین",
  "chat.live_video.camera_lost": "دوربین متوقف شد، پس پخش تمام شد",
  "chat.live_video.failed": "پخش زنده شروع نشد",
  "chat.live_video.kept_here":
    "برای فرستادن به‌عنوان فایل خیلی طولانی است. هر کسی که تماشا کرد نسخهٔ خودش را نگه می‌دارد.",
  "chat.voice.lift_lock": "برای ضبط بدون نگه داشتن، به بالا بکشید",
  "chat.voice.live_speaking": "{name} در حال صحبت",
  "chat.voice.live_ended": "پایان یافت",
  "chat.voice.live_stopped": "صدای زنده تمام شد",
  "voice.unavailable": "صدای زنده در دسترس نیست",
  "voice.recording_stopped": "ضبط متوقف شد",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "دسترسی دوربین",
  "chat.perm.camera_purpose": "گرفتن عکسی برای فرستادن",
  "chat.perm.photo_label": "دسترسی عکس",
  "chat.perm.photo_purpose": "برگزیدن عکس یا ویدیویی برای فرستادن",
  "chat.perm.photo_save_purpose": "ذخیرهٔ این در عکس‌های شما",
  "chat.perm.mic_label": "دسترسی میکروفون",
  "chat.perm.mic_live_purpose": "صحبت با آدم‌های نزدیک",
  "chat.perm.mic_note_purpose": "ضبط یک پیام صوتی",
  "chat.perm.video_note_purpose": "ضبط یادداشت ویدیویی",
  "chat.perm.live_video_purpose": "پخش زنده",
  "chat.perm.recording_stopped": "ضبط متوقف شد",
  "chat.perm.record_failed": "ضبط آغاز نشد. دسترسی‌های میکروفون را بررسی کنید.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "دریافت شد",
  "chat.ecash.reclaimed": "پس گرفته شد",
  "chat.ecash.locked": "قفل‌شده برای کس دیگر",
  "chat.ecash.claiming": "در حال دریافت…",
  "chat.ecash.claim": "دریافت",
  "chat.ecash.claim_amount": "دریافت {amount} {unit}",
  "chat.ecash.already_claimed": "از پیش دریافت شده",
  "chat.ecash.already_claimed_body":
    "همهٔ محتوای این توکن از پیش در کیف پول شماست، پس چیزی اضافه نشد.",

  // ---- Chats: channel info ----
  "chat.info.about": "درباره",
  "chat.info.group_desc":
    "یک گروه خصوصی. تنها اعضایش می‌توانند بخوانندش، از راه بلوتوث یا اینترنت.",
  "chat.info.teleported_desc":
    "یک کانال موقعیت عمومی برای این سلول ژئوهش. هر کس در این سلول باشد، چه روی Airhop چه bitchat، از راه اینترنت در آن شریک است. شما از راه دور آمده‌اید، نه اینکه واقعاً اینجا باشید.",
  "chat.info.custom_desc":
    "یک کانال دلخواه. هر کس نامش را بداند می‌تواند از هر دستگاه Airhop یا bitchat بپیوندد.",
  "chat.info.private_e2ee": "خصوصی · سرتاسر رمزگذاری‌شده",
  "chat.info.public_plain": "عمومی · رمزگذاری‌نشده",
  "chat.info.teleport_privacy":
    "جایی که از راه دور به آن رفته‌اید. از راه اینترنت به همهٔ کسانی که در این سلول‌اند می‌رسد، و به هیچ‌کس در محدودهٔ بلوتوث.",
  "chat.info.location_off_privacy":
    "موقعیت مکانی خاموش است، پس این کانال تنها از راه بلوتوث به دستگاه‌های نزدیک می‌رسد. برای رسیدن به سلول منطقه‌اش از راه اینترنت، موقعیت مکانی را روشن کنید.",
  "chat.info.invite_privacy":
    "تنها کسانی که با پیوند دعوت می‌کنید می‌توانند بخوانندش. از دید بقیه پنهان می‌ماند، حتی همتاهای نزدیک.",
  "chat.info.public_privacy":
    "هر کس بپیوندد می‌تواند همهٔ پیام‌ها را بخواند. برای گفتگوی خصوصی از پیام مستقیم استفاده کنید؛ پیام‌های مستقیم سرتاسر رمزگذاری‌شده‌اند.",
  "chat.info.remove_member": "برداشتن عضو",
  "chat.info.remove_member_body":
    "{name} از گروه برداشته شود؟ کلید گروه چرخانده می‌شود تا دیگر نتوانند پیام‌های تازه را بخوانند.",
  "chat.info.message_member": "پیام به {name}",
  "chat.info.remove_member_a11y": "برداشتن {name}",
  "chat.info.no_addable":
    "همتای در دسترسی برای افزودن نیست. اعضا باید نزدیک باشند.",
  "chat.info.teleported_tag": "{level}  ·  از راه دور",
  "chat.info.active": "فعال",
  "chat.info.members": "اعضا",
  "chat.info.bookmark": "نشانه‌گذاری این جا",
  "chat.info.remove_bookmark": "برداشتن نشانه",
  "chat.info.default_notice":
    "کانال‌های پیش‌فرض ترک‌شدنی نیستند. آن‌ها بخشی از پروتکل مش Airhop هستند.",
  "chat.info.custom_channel": "کانال دلخواه",
  "chat.info.geohash": "ژئوهش",
  "chat.info.copy_geohash": "کپی ژئوهش",
  "chat.info.relays": "رله‌ها",
  "chat.info.show_relays": "نمایش رله‌هایی که این کانال را می‌برند",
  "chat.info.relay_custom": "دلخواه",
  "chat.info.relays_none": "هیچ‌کدام. این سلول همین حالا تنها بلوتوثی است.",
  "chat.info.search_members": "جستجوی اعضا",
  "chat.info.search_members_placeholder": "جستجوی اعضا…",
  "chat.info.teleported": "از راه دور",
  "chat.info.creator": "سازنده",
  "chat.info.no_matches": "چیزی نمی‌خواند",
  "chat.info.no_one_here": "هنوز کسی اینجا نیست",
  "chat.info.add_members": "افزودن اعضا",
  "chat.info.add_selected": "افزودن اعضای برگزیده",
  "chat.info.add": "افزودن",
  "chat.info.leave_group": "ترک گروه",
  "chat.info.leave_channel": "ترک کانال",
  "chat.info.leave": "ترک کن",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "از {date} در حال گفتگو",
  "chat.contact.verified_since": "از {date} تأییدشده",
  "chat.contact.anonymous": "ناشناس",
  "chat.contact.anonymous_desc":
    "نامی مستعار بر پایهٔ ژئوهش، بدون هویتی ماندگار برای تأیید",
  "chat.contact.verified": "تأییدشده",
  "chat.contact.verified_desc": "کد QR آن‌ها را پویید",
  "chat.contact.verified_desc_compared": "کدها را با آن‌ها مقایسه کرد",
  "chat.contact.not_verified": "تأیید نشده",
  "chat.contact.not_verified_desc":
    "برای اطمینان از اینکه واقعاً خودشان‌اند، کدشان را بپویید یا در یک تماس کدی را مقایسه کنید",
  "chat.contact.e2ee": "سرتاسر رمزگذاری‌شده",
  "chat.contact.e2ee_nostr":
    "با NIP-17 در بسته‌بندی هدیه، پس رله‌ها نمی‌توانند بخوانندش",
  "chat.contact.e2ee_mesh":
    "Noise XX، به‌علاوهٔ Double Ratchet میان دستگاه‌های Airhop",
  "chat.contact.copy_nostr": "کپی کلید عمومی Nostr",
  "chat.contact.nostr_key": "کلید عمومی Nostr",
  "chat.contact.cell_key_note":
    "این کلید به منطقه‌ای تعلق دارد که در آن همدیگر را دیدید. اگر هر کدامتان جابه‌جا شود عوض می‌شود، و گفتگو هم با آن پایان می‌یابد. برای ادامهٔ گفتگو از هر جایی، مخاطبان را رد و بدل کنید.",
  "chat.contact.peer_name": "نام همتا",
  "chat.contact.peer_id": "شناسهٔ همتا",
  "chat.contact.rename": "تغییر نام",
  "chat.contact.rename_needs_contact":
    "می‌توانید نام کسانی را عوض کنید که کلیدهایشان را دارید. اول مخاطبان را رد و بدل کنید، آن‌گاه این نامی می‌شود که تنها خودتان می‌بینید.",
  "chat.contact.rename_needs_keys":
    "هنوز کلیدی برای این مخاطب نیست. به آن‌ها پیام بدهید، یا کدشان را بپویید، تا بتوانید نامی به آن‌ها بدهید که تنها خودتان می‌بینید.",
  "chat.contact.renamed_by_you": "نامی که شما گذاشته‌اید",
  "chat.contact.copy_peer_id": "کپی شناسهٔ همتا",
  "chat.contact.verify": "تأیید مخاطب",
  "chat.contact.allow_ring": "اجازهٔ هشدار زنگ",
  "chat.contact.allow_ring_desc":
    "به آن‌ها اجازه دهید برای جلب توجه شما، حتی اگر این گفتگو بی‌صدا باشد، تلفن‌تان را به صدا درآورند. حالت بی‌صدا و مزاحم نشوید همچنان اعمال می‌شوند.",
  "chat.contact.allow_ring_needs_keys":
    "هنوز کلیدی برای این مخاطب نیست. به آن‌ها پیام بدهید، یا کدشان را بپویید، تا بتوانند برایتان زنگ بزنند.",
  "chat.contact.allow_ring_master_off":
    "تا {setting} را در تنظیمات روشن نکنید، هیچ‌کس نمی‌تواند تلفن‌تان را به صدا درآورد.",
  "chat.contact.ring_action": "زنگ زدن",
  "chat.contact.ringing": "در حال زنگ زدن…",
  "chat.contact.ring_hint_nearby":
    "زنگ زدن فقط وقتی کار می‌کند که آن‌ها نزدیک باشند",
  "chat.contact.ring_hint_not_allowed": "به شما اجازه زنگ زدن نداده‌اند",
  "chat.contact.ring_hint_snoozed": "فعلاً زنگ‌ها را به تعویق انداخته‌اند",
  "chat.contact.ring_hint_too_soon": "لحظاتی پیش به آن‌ها زنگ زده شد",
  "chat.contact.ring_hint_again_in": "زنگ دوباره تا {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "اطلاعیه‌ها",
  "chat.notices.post_area": "گذاشتن یک اطلاعیه در این منطقه",
  "chat.notices.post_mesh": "گذاشتن یک اطلاعیه روی مش",
  "chat.notices.mark_urgent": "نشان‌دار کردن به عنوان فوری",
  "chat.notices.post": "گذاشتن اطلاعیه",
  "chat.notices.post_short": "بگذار",
  "chat.notices.delete": "حذف اطلاعیه",
  "chat.notices.delete_title": "این اطلاعیه حذف شود؟",
  "chat.notices.delete_body":
    "از همهٔ کسانی که آن را دارند خواسته می‌شود پاکش کنند. این کار برگشت‌پذیر نیست.",
  "chat.notices.permanent": "دائمی",
  "chat.notices.fades_soon": "به‌زودی محو می‌شود",
  "chat.notices.1_hour": "1 ساعت",
  "chat.notices.6_hours": "6 ساعت",
  "chat.notices.24_hours": "24 ساعت",
  "chat.notices.7_days": "7 روز",
  "chat.notices.fading": "در حال محو شدن",
  "chat.notices.scope_geo": "جغرافیایی",
  "chat.notices.scope_mesh": "مش",
  "chat.notices.urgent_short": "فوری",
  "chat.notices.permanent_warning":
    "هرگز محو نمی‌شود. عمومی است و به این منطقه گره خورده، و نمی‌توانید پسش بگیرید.",
  "chat.notices.none":
    "هنوز اطلاعیه‌ای نیست. یکی بگذارید تا برای دیگران اینجا بماند.",

  // ---- Chats: search results ----
  "chat.search.photos": "عکس‌ها",
  "chat.search.videos": "ویدیوها",
  "chat.search.audio": "صدا",
  "chat.search.documents": "اسناد",
  "chat.search.links": "پیوندها",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "پالایش بر پایهٔ {filter}",
  "chat.search.no_photos": "هنوز عکسی نیست",
  "chat.search.no_videos": "هنوز ویدیویی نیست",
  "chat.search.no_audio": "هنوز صدایی نیست",
  "chat.search.no_documents": "هنوز سندی نیست",
  "chat.search.no_links": "هنوز پیوندی نیست",
  "chat.search.no_ecash": "هنوز ecash‌ای نیست",
  "chat.search.no_photos_matching": "هیچ عکسی با «{query}» نمی‌خواند",
  "chat.search.no_videos_matching": "هیچ ویدیویی با «{query}» نمی‌خواند",
  "chat.search.no_audio_matching": "هیچ صدایی با «{query}» نمی‌خواند",
  "chat.search.no_documents_matching": "هیچ سندی با «{query}» نمی‌خواند",
  "chat.search.no_links_matching": "هیچ پیوندی با «{query}» نمی‌خواند",
  "chat.search.no_ecash_matching": "هیچ ecash‌ای با «{query}» نمی‌خواند",
  "chat.search.result_a11y": "{chat}، {kind} از {sender}",
  "chat.search.result_mine_a11y": "{chat}، {kind} فرستادهٔ شما",
  "chat.search.section_chats": "گفتگوها",
  "chat.search.section_messages": "پیام‌ها",
  "chat.search.section_notices": "اطلاعیه‌ها",
  "chat.search.hint":
    "پیام‌ها و گفتگوها را بجویید، یا از بالا یک پالایه برگزینید.",
  "chat.search.no_results": "نتیجه‌ای برای «{query}» نیست",
  "chat.search.open_chat": "باز کردن {name}",
  "chat.search.message_a11y": "{chat}، پیام از {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}، پیام شما: {snippet}",
  "chat.search.notice_a11y": "اطلاعیه در {chat} از {author}: {snippet}",
  "chat.search.urgent": "فوری ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "همه را خوانده‌شده علامت بزن",
  "chat.notif.clear_list": "پاک کردن فهرست",
  "chat.notif.title": "اعلان‌ها",
  "chat.notif.clear_short": "پاک کن",
  "chat.notif.close": "بستن اعلان‌ها",
  "chat.notif.none": "هنوز اعلانی نیست",
  "chat.notif.none_desc":
    "پیام‌ها، نام بردن‌ها و اطلاعیه‌های کانال‌ها و گفتگوهای شما اینجا نمایان می‌شوند.",
  "chat.notif.new": "تازه",
  "chat.notif.notice_in": "اطلاعیه در {channel}",
  "chat.notif.in_room": "در {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "هدایت به…",
  "chat.forward.to": "هدایت به {name}",
  "chat.forward.cant_send_here": "اینجا هدایت ممکن نیست",
  "chat.forward.cant_send_to": "هدایت به {name} ممکن نیست",
  "chat.forward.too_long_for_dm":
    "برای پیام مستقیم بیش از حد طولانی است. به‌جای آن به یک کانال یا گروه بازارسال کنید.",
  "chat.forward.too_long_for_public":
    "برای اتاق عمومی بیش از حد طولانی است و آنجا به‌عنوان هرزنامه پنهان می‌شود. به‌جای آن به یک گروه بازارسال کنید.",
  "chat.forward.channels": "کانال‌ها",
  "chat.forward.groups": "گروه‌ها",
  "chat.forward.locations": "موقعیت‌ها",
  "chat.forward.dms": "پیام‌های مستقیم",
  "chat.forward.none": "هنوز گفتگوی دیگری نیست",
  "chat.forward.app_row": "هدایت نشد",
  "chat.forward.app_row_body":
    "این خط از طرف Airhop است، نه از طرف یک شخص، پس چیزی برای هدایت وجود ندارد.",
  "chat.forward.has_ecash":
    "این پیام ecash دارد و هر کس اول دریافتش کند پول را نگه می‌دارد، پس هدایت نمی‌شود.",
  "chat.forward.public_title": "هدایت به {name}؟",
  "chat.forward.public_mesh_body":
    "هر کسی در نزدیکی می‌تواند آن را آنجا بخواند، و پس گرفتنی نیست.",
  "chat.forward.public_geo_body":
    "هر کسی در این منطقه می‌تواند آن را آنجا بخواند، از جمله روی رله‌های عمومی اینترنت، و پس گرفتنی نیست.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "در حال راه‌اندازی مش…",
  "mesh.banner.no_bluetooth": "این دستگاه بلوتوث ندارد · فقط اینترنت",
  "mesh.banner.bluetooth_off": "بلوتوث خاموش · مش در دسترس نیست",
  "mesh.banner.bluetooth_off_wifi": "بلوتوث خاموش · مش روی Wi-Fi کار می‌کند",
  "mesh.banner.permission_needed": "به اجازهٔ بلوتوث نیاز است",
  "mesh.banner.blocked": "بلوتوث مسدود است · در تنظیمات اجازه دهید",
  "mesh.banner.advertising_unsupported":
    "این گوشی دیگران را می‌بیند اما خودش دیده نمی‌شود",
  "mesh.banner.paused": "مش متوقف است · شما دور هستید",
  "mesh.banner.location_off":
    "موقعیت مکانی خاموش · کانال‌های موقعیت فقط به نزدیکان می‌رسند",
  "mesh.banner.battery_saver": "ذخیرهٔ باتری · پویش کم‌تر",
  "mesh.banner.wipe_incomplete":
    "پاک‌سازی ناتمام · ممکن است داده‌هایی مانده باشد، با باز کردن دوباره تلاش می‌شود",
  "mesh.banner.identity_elsewhere":
    "هویت شما روی گوشی دیگری هم هست · گوشی‌ای را که استفاده نمی‌کنید پاک کنید",
  "mesh.banner.wifi_off": "Wi-Fi خاموش · فایل‌های بزرگ کندتر می‌روند",
  "mesh.banner.clock_skew":
    "ساعت این گوشی نادرست است · تاریخ و ساعت را روی خودکار بگذارید",
  "mesh.banner.internet_off": "اینترنت خاموش · فقط بلوتوث",
  "mesh.banner.relaying": "همتایی در نزدیکی نیست · بازپخش از راه Nostr",
  "mesh.banner.tor": "Tor روشن · ترافیک اینترنت مسیردهی شد",
  "mesh.banner.tor_starting": "در حال راه‌اندازی Tor · اتصال",
  "mesh.banner.tor_blocked": "Tor نتوانست وصل شود · مش همچنان کار می‌کند",
  "mesh.banner.gateway": "دروازهٔ اینترنت روشن · بازپخش برای همتاهای نزدیک",
  "mesh.banner.bridge": "پل مش روشن · گفتگوی عمومی پیوند خورد",
  "mesh.banner.background_limits":
    "{brand} ممکن است مش را در پس‌زمینه متوقف کند",
  "mesh.banner.action.turn_on": "روشن کن",
  "mesh.banner.action.allow": "اجازه بده",
  "mesh.banner.action.resume": "از سر بگیر",
  "mesh.banner.action.fix": "درست کن",
  "mesh.banner.hint.resume": "مش را دوباره راه‌اندازی می‌کند",
  "mesh.banner.hint.enable_bluetooth": "از Android می‌خواهد بلوتوث را روشن کند",
  "mesh.banner.hint.app_settings":
    "دسترسی‌های Airhop را در تنظیمات سیستم باز می‌کند",
  "mesh.banner.hint.battery_settings":
    "تنظیمات فعالیت پس‌زمینهٔ این گوشی را باز می‌کند",
  "mesh.banner.hint.tor_settings": "تنظیمات Tor در Airhop را باز می‌کند",
  "mesh.banner.hint.enable_location":
    "دسترسی به موقعیت مکانی را درخواست می‌کند، یا توضیح می‌دهد چطور آن را در تنظیمات مجاز کنید",
  "mesh.banner.dismiss": "بستن: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "این یادداشت را برای همیشه پنهان می‌کند",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "در حال جستجوی همتاهای نزدیک…",
  "mesh.radar.starting": "در حال راه‌اندازی مش…",
  "mesh.radar.no_bluetooth": "این دستگاه بلوتوث ندارد",
  "mesh.radar.bluetooth_off": "بلوتوث خاموش · پویشی انجام نمی‌شود",
  "mesh.radar.permission_needed": "به اجازهٔ بلوتوث نیاز است",
  "mesh.radar.blocked": "بلوتوث مسدود است",
  "mesh.radar.hint_rings":
    "حلقه‌ها قدرت سیگنال BLE را نشان می‌دهند، نه فاصله را",
  "mesh.radar.hint_checking": "در حال بررسی بلوتوث و دسترسی‌ها",
  "mesh.radar.hint_internet": "پیام‌ها همچنان از راه اینترنت می‌روند و می‌آیند",
  "mesh.radar.hint_turn_on": "برای یافتن همتاها بلوتوث را روشن کنید",
  "mesh.radar.hint_allow": "برای یافتن همتاها به بلوتوث اجازه دهید",
  "mesh.radar.hint_allow_settings":
    "برای یافتن همتاها در تنظیمات به بلوتوث اجازه دهید",
  "mesh.radar.signal_strong": "قوی",
  "mesh.radar.signal_medium": "متوسط",
  "mesh.radar.signal_weak": "ضعیف",
  "mesh.radar.you_center": "شما، در مرکز مش",
  "mesh.radar.sonar_hint":
    "یک جاروب سونار پخش می‌کند. پویش از پیش پیوسته در جریان است.",
  "mesh.radar.paused": "مش متوقف است · شما دور هستید",
  "mesh.radar.ring_hint": "جای حلقه بازتاب قدرت سیگنال است، نه فاصله",
  "mesh.radar.set_online":
    "برای یافتن همتاها وضعیت خود را در نمایه روی برخط بگذارید",
  "mesh.radar.peer_in_range": "{name}، در محدوده",
  "mesh.radar.peer_recent": "{name}، به‌تازگی دیده شده",
  "mesh.radar.relay_in_range": "{name}، گرهٔ بازپخش، در محدوده",
  "mesh.radar.relay_recent": "{name}، گرهٔ بازپخش، به‌تازگی دیده شده",
  "mesh.radar.peer_hint":
    "گزینه‌های پیام دادن یا پرداخت به این همتا را باز می‌کند",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "همتایی در نزدیکی نیست",
  "mesh.peer.none_desc":
    "دستگاه‌های دیگر Airhop یا bitchat که در محدودهٔ بلوتوث باشند اینجا نمایان می‌شوند.",
  "mesh.peer.id_copied": "شناسهٔ همتا کپی شد",
  "mesh.peer.copy_id": "کپی شناسهٔ همتا",
  "mesh.peer.their_name": "با نام {name} شناخته می‌شود",
  "mesh.peer.in_range": "در محدوده",
  "mesh.peer.relay": "گرهٔ بازپخش",
  "mesh.peer.relay_body":
    "رادیویی که کسی روشن گذاشته تا مش را گسترده‌تر کند. پیام‌هایی را جابه‌جا می‌کند که خودش نمی‌تواند بخواند. اینجا کسی نیست که به او پیام بدهید.",
  "mesh.peer.relay_firmware": "میان‌افزار {version}",
  "mesh.peer.relay_named": "{name}، گرهٔ بازپخش",
  "mesh.peer.send_dm": "فرستادن پیام مستقیم",
  "mesh.peer.message": "پیام",
  "mesh.peer.send_sats": "فرستادن ecash",
  "mesh.peer.view_peer_online": "دیدن همتا {name}، برخط",
  "mesh.peer.view_relay_online": "دیدن همتا {name}، برخط، گرهٔ بازپخش",
  "mesh.peer.last_seen_at": "آخرین بازدید {ago}",
  "mesh.peer.direct": "اتصال مستقیم",
  "mesh.peer.check_distance": "بررسی فاصله",
  "mesh.peer.checking": "در حال بررسی",
  "mesh.peer.no_reply": "پاسخی نیامد",
  "mesh.peer.no_reply_hint":
    "شاید جابه‌جا شده‌اند، یا شاید برنامه‌شان پاسخ نمی‌دهد",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "منطقه",
  "mesh.level.province": "استان",
  "mesh.level.city": "شهر",
  "mesh.level.neighborhood": "محله",
  "mesh.level.block": "بلوک شهری",
  "mesh.level.building": "ساختمان",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "قابل خرج",
  "wallet.balance.unit_hint": "میان ساتوشی و بیت‌کوین جابه‌جا می‌شود",
  "wallet.balance.a11y": "موجودی {value} {unit}",
  "wallet.balance.locked":
    "حافظهٔ کیف پول قفل است. ecash شما در فایلی رمزگذاری‌شده نگه‌داری می‌شود که کلیدش در کلیدان دستگاه است، و آن فایل باز نشد. قفل دستگاه را باز کنید و Airhop را دوباره باز کنید.",
  "wallet.balance.tor_blocked":
    "Tor روشن است، پس درخواست‌های ضراب‌خانه مسدودند: آن‌ها از شبکهٔ باز بیرون می‌روند و نشانی IP شما را به ecash شما گره می‌زنند. فرستادن و گرفتن روی مش همچنان کار می‌کند. اگر باز هم می‌خواهید به ضراب‌خانه‌ها برسید، {setting} را در تنظیمات روشن کنید.",
  "wallet.balance.offline":
    "آفلاین هستید. هنوز می‌توانید به افراد نزدیک پرداخت کنید و توکن بفرستید.",
  "wallet.balance.internet_off":
    "اینترنت خاموش است، پس کیف پول فقط در نزدیکی کار می‌کند. برای رسیدن به ضراب‌خانه‌ها، {setting} را در تنظیمات روشن کنید.",
  "wallet.balance.unconfirmed_note": "{amount} هنوز با ضراب‌خانه تأیید نشده",
  "wallet.balance.reserved_note":
    "{amount} برای ارسالی در جریان کنار گذاشته شده",
  "wallet.balance.other_mint_note": "{amount} در حساب ضراب‌خانه‌ای جداگانه",
  "wallet.balance.test_mint_note":
    "شامل پول آزمایشی از یک ضراب‌خانهٔ تستی است. بیت‌کوین نیست و نمی‌توان نقدش کرد.",
  "wallet.token": "توکن",
  "wallet.action.send_disabled":
    "فرستادن توکن ecash، با موجودی خالی در دسترس نیست",
  "wallet.action.scan": "اسکن",
  "wallet.action.scan_a11y": "اسکن توکن، صورتحساب یا npub",
  "wallet.choose.paste": "چسباندن توکن",
  "wallet.choose.paste_desc": "آفلاین هم کار می‌کند",
  "wallet.choose.scan": "اسکن کد QR",
  "wallet.choose.scan_desc": "توکن Cashu از هر کیف پولی",
  "wallet.choose.topup": "شارژ با Lightning",
  "wallet.choose.topup_desc": "صورتحساب را از هر کیف پول Lightning بپردازید",
  "wallet.choose.token": "ساخت توکن",
  "wallet.choose.token_desc": "هم‌رسانی کنید یا کد QR نشان دهید، حتی آفلاین",
  "wallet.choose.zap": "zap به یک مخاطب Nostr",
  "wallet.choose.zap_desc": "به npub او، از راه اینترنت",
  "wallet.choose.invoice": "پرداخت صورتحساب Lightning",
  "wallet.choose.invoice_desc": "برداشت به هر کیف پول Lightning",
  "wallet.choose.tor_paused": "تا وقتی Tor روشن است متوقف است",
  "wallet.choose.offline": "به اینترنت نیاز دارد",
  "wallet.choose.internet_off": "اینترنت خاموش است",
  "wallet.choose.needs_mint": "اول یک ضراب‌خانه اضافه کنید",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "توکن ساخته نشد",
  "wallet.send.unverified_note":
    "بخشی از این پرداخت ecash است که ضراب‌خانه هنوز آن را تأیید نکرده است.",
  "wallet.send.title": "فرستادن ecash",
  "wallet.send.amount_in": "مبلغ به {unit}",
  "wallet.send.body":
    "به شکل برون‌خط از ecash موجودتان ساخته می‌شود. تا وقتی تأیید نکنید توکن رسیده است، چیزی برای همیشه از موجودی شما بیرون نمی‌رود.",
  "wallet.send.fee_note":
    "{spend} {unit} از موجودی شما بیرون می‌رود؛ {fee} اضافی همان کارمزد ضراب‌خانه‌ای را می‌پوشاند که وگرنه خودشان می‌پرداختند",
  "wallet.send.qr_too_big":
    "این توکن میان سکه‌های بیش از حد زیادی پخش شده و در یک کد QR جا نمی‌شود. به جایش هم‌رسانی یا کپی کنید، یا برای یکپارچه‌سازی در ضراب‌خانه تازه‌سازی کنید.",
  "wallet.send.bearer_note":
    "هر کس این رشته را داشته باشد صاحب پول است. سکه‌ها کنار گذاشته شده‌اند، نه خرج‌شده: اگر هرگز به کسی نرسد می‌توانید زیر بخش فعالیت پسشان بگیرید.",
  "wallet.send.qr_too_big_short":
    "این توکن میان سکه‌های بیش از حد زیادی پخش شده و در یک کد QR جا نمی‌شود. به جایش هم‌رسانی یا کپی کنید.",
  "wallet.send.scan_note":
    "از آن‌ها بخواهید این را از کیف پول خودشان بپویند. تا وقتی آن را دریافت‌شده علامت نزنید همچنان پس‌گرفتنی است.",
  "wallet.send.mesh_note":
    "توکن به شکل یک پیام مستقیم رمزگذاری‌شده روی مش می‌رود. نیازی به اینترنت نیست.",
  "wallet.send.no_peers_note":
    "برای یافتن دستگاه‌های نزدیک زبانهٔ مش را باز کنید، یا توکن را جور دیگری هم‌رسانی کنید.",
  "wallet.send.send_to": "فرستادن به {name}",
  "wallet.send.memo": "یادداشت (اختیاری، همراه توکن می‌رود)",
  "wallet.send.building": "در حال ساخت…",
  "wallet.send.build": "ساخت توکن",
  "wallet.send.inexact_body":
    "سکه‌های شما به شکل برون‌خط دقیقاً {amount} {unit} نمی‌سازند. کوچک‌ترین توکنی که می‌توانید بسازید {spend} {unit} است، و برون‌خط باقیمانده‌ای در کار نیست: {extra} {unit} اضافی به گیرنده می‌رسد.",
  "wallet.send.send_amount": "فرستادن {amount}",
  "wallet.send.sent_to": "{amount} {unit} به {name} فرستاده شد",
  "wallet.send.sent_to_body":
    "{route} تا وقتی تأیید کنید که گرفته‌اند، یا تا وقتی ضراب‌خانه به ما بگوید توکن بازخرید شده است، زیر بخش فعالیت پس‌گرفتنی می‌ماند.",
  "wallet.send.copy_token": "کپی توکن",
  "wallet.send.share_token": "هم‌رسانی توکن",
  "wallet.send.open_in_wallet": "باز کردن این توکن در کیف پولی دیگر",
  "wallet.send.open_in_wallet_short": "باز کردن در کیف پول",
  "wallet.send.to_peer": "فرستادن توکن به یک همتای نزدیک",
  "wallet.send.to_peer_short": "فرستادن به همتا",
  "wallet.send.mark_delivered": "علامت‌گذاری به عنوان دریافت‌شده",
  "wallet.send.they_got_it": "گرفتند",
  "wallet.send.keep_pending": "این ارسال را در انتظار نگه دار",
  "wallet.send.decide_later": "بعداً تصمیم می‌گیرم",
  "wallet.send.no_peers": "همتایی در محدوده نیست",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "این پرداخت خودتان است",
  "wallet.receive.own_payment_body":
    "این سکه‌ها هنوز برای ارسالی که تسویه‌اش نکرده‌اید کنار گذاشته شده‌اند، پس چیزی برای دریافت نیست. روی همان پرداخت از پس‌گرفتن استفاده کنید تا یک‌راست به موجودی‌تان بازگردند.",
  "wallet.receive.already_have": "از پیش در کیف پول شماست",
  "wallet.receive.already_have_body":
    "همهٔ محتوای این توکن همین حالا اینجا ذخیره است، پس چیزی اضافه نشد. موجودی‌ها تغییری نکردند.",
  "wallet.receive.claiming": "هنوز در انتظار ضراب‌خانه",
  "wallet.receive.claiming_body":
    "دریافت قبلی این توکن هنوز از سوی ضراب‌خانه تأیید نشده است، پس چیز تازه‌ای فرستاده نشد. کیف پول خودش آن را تسویه می‌کند. اگر ضراب‌خانه هرگز آن را نگرفته باشد، می‌توانید دوباره دریافتش کنید.",
  "wallet.receive.stored_unconfirmed":
    "از {mint} ذخیره شد، اما هنوز با ضراب‌خانه تأیید نشده ({reason}).",
  "wallet.receive.offline": "برون‌خط",
  "wallet.receive.redeemed_here":
    "در {mint} بازخرید شد. این ecash اکنون تنها از آن شماست: نسخهٔ فرستنده دیگر کار نمی‌کند.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "در {mint} بازخرید شد. اکنون به شکل اثبات‌پذیر از آن شماست: نسخهٔ فرستنده از این توکن دیگر کار نمی‌کند.",
  "wallet.receive.pending_unconfirmed":
    "از {mint} ذخیره شد، اما ضراب‌خانه هنوز تأیید نکرده که خرج‌نشده است. امضایش درست است، پس توکن اصل است. همین که برخط شوید، خودکار با ضراب‌خانه تأیید می‌شود.",
  "wallet.receive.dleq_ok":
    "امضای ضراب‌خانه درست از آب درمی‌آید، پس توکن اصل است.",
  "wallet.receive.dleq_warning":
    "تا وقتی برخط تأیید نشده، در اصل ممکن است فرستنده آن را جای دیگری خرج کرده باشد.",
  "wallet.receive.failed": "دریافت نشد",
  "wallet.receive.title": "گرفتن ecash",
  "wallet.receive.body":
    "یک توکن Cashu بچسبانید. برخط که باشید بی‌درنگ در ضراب‌خانه بازخرید می‌شود؛ برون‌خط ذخیره می‌شود و همین که دوباره برخط شوید، خودکار با ضراب‌خانه تأیید می‌شود.",
  "wallet.receive.scan": "پویش یک کد QR مربوط به ecash",
  "wallet.receive.receiving": "در حال دریافت…",
  "wallet.receive.paste": "چسباندن از بریده‌دان",
  "wallet.receive.trust_mint_body":
    "{mint} را فقط وقتی اضافه کنید که به گردانندهٔ آن اعتماد دارید: ضراب‌خانه همان Bitcoin پشتوانهٔ ecash شما را نگه می‌دارد. افزودنش یک بار اینترنت می‌خواهد؛ پس از آن توکن‌هایش بدون اینترنت هم دریافت می‌شوند.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "یک Nutzap از {from}… رسید و در کیف پول شما بازخرید شد.",
  "wallet.zap.title": "زپ به یک هویت Nostr",
  "wallet.zap.not_npub": "npub نیست",
  "wallet.zap.bad_key": "کلید نادرست",
  "wallet.zap.invalid_pubkey": "کلید عمومی نامعتبر",
  "wallet.zap.invalid_pubkey_body":
    "یک npub1… یا یک کلید عمومی Nostr شانزده‌شانزدهی 64 نویسه‌ای وارد کنید.",
  "wallet.zap.sent": "Nutzap فرستاده شد",
  "wallet.zap.body":
    "اگر آن‌ها اطلاعات nutzap مطابق NIP-61 منتشر کرده باشند، ecash به کلیدشان قفل می‌شود تا کس دیگری نتواند خرجش کند، و دیگر پس گرفته نمی‌شود. اگر نه، به جایش به شکل توکنی پس‌گرفتنی می‌رود. به شما گفته می‌شود کدام یک رخ داده است.",
  "wallet.zap.contact": "زپ به {name}",
  "wallet.zap.pubkey_placeholder": "npub1… یا 64 نویسهٔ شانزده‌شانزدهی",
  "wallet.zap.sending": "در حال فرستادن…",
  "wallet.nostr.copied_body":
    "این را به کسی بدهید تا بتواند از Airhop یا هر کیف پول Nostr دیگری به شما زپ کند، بی‌آنکه بلوتوثی لازم باشد.",
  "wallet.nostr.copy_key":
    "کلید Nostr خود را کپی کنید تا مردم بتوانند به شما زپ کنند",
  "wallet.nostr.your_key": "کلید Nostr شما",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ضراب‌خانه افزوده شد",
  "wallet.mint.add_failed": "ضراب‌خانه افزوده نشد",
  "wallet.mint.added_named": "{name} افزوده شد",
  "wallet.mint.added_body":
    "{mint} واحد {units} صادر می‌کند. کلیدهایش روی این دستگاه ذخیره شده‌اند، پس توکن‌های آن اکنون حتی بدون اینترنت هم قابل راستی‌آزمایی‌اند.",
  "wallet.mint.remove_plain":
    "{mint} از کیف پول شما برداشته شود؟ کلیدهای ذخیره‌شده‌اش هم می‌روند، پس توکن‌های آن دیگر به شکل برون‌خط راستی‌آزمایی نمی‌شوند.",
  "wallet.mint.remove_holdings":
    "{mint} این‌ها را نگه داشته است:\n{holdings}\nبا حذف آن، همهٔ این‌ها از این دستگاه پاک می‌شود. اول آن را برداشت یا ارسال کنید.",
  "wallet.mint.title": "ضراب‌خانه‌ها",
  "wallet.mint.none_desc":
    "ضراب‌خانه ecash شما را صادر و بازخرید می‌کند. یکی اضافه کنید تا با Lightning شارژ کنید یا توکن‌هایش را بپذیرید.",
  "wallet.mint.add": "افزودن یک ضراب‌خانه",
  "wallet.mint.add_body":
    "ضراب‌خانه همان Bitcoin پشتوانهٔ ecash شما را نگه می‌دارد، پس یکی را برگزینید که به اندازهٔ موجودی‌تان به آن اعتماد دارید. نشانی پیش از ذخیره بررسی می‌شود. اگر ترجیح می‌دهید به کسی اعتماد نکنید، با Nutshell یکی از خودتان راه بیندازید.",
  "wallet.mint.consolidate_body":
    "یک توکن همیشه تنها می‌تواند نام یک ضراب‌خانه را ببرد، پس موجودی پخش‌شده میان چند ضراب‌خانه نمی‌تواند مبلغی بزرگ‌تر از آنچه بزرگ‌ترینشان دارد بپردازد. Airhop می‌تواند جابه‌جایش کند: هر ضراب‌خانهٔ دیگر یک صورتحساب Lightning را می‌پردازد که ضراب‌خانهٔ برگزیدهٔ شما صادر کرده است. کارمزد مسیریابی اندکی دارد و به اینترنت نیاز است.",
  "wallet.mint.add_short": "افزودن ضراب‌خانه",
  "wallet.mint.checking": "در حال بررسی…",
  "wallet.mint.remove_with_balance": "ضراب‌خانه‌ای که موجودی دارد برداشته شود؟",
  "wallet.mint.remove": "برداشتن ضراب‌خانه",
  "wallet.mint.delete_anyway": "به هر حال حذف کن",
  "wallet.mint.consolidate": "بردن همهٔ موجودی‌ها به یک ضراب‌خانه",
  "wallet.mint.confirm_with": "بررسی موجودی با {mint}",
  "wallet.mint.available_amount": "{amount} {unit} در دسترس",
  "wallet.mint.move_everything_to": "بردن همه چیز به {mint}",
  "wallet.mint.consolidate_title": "بردن به یک ضراب‌خانه",
  "wallet.mint.moving": "در حال جابه‌جایی…",
  "wallet.mint.move": "جابه‌جا کن",
  "wallet.mint.moved": "جابه‌جا شد",
  "wallet.mint.moved_body":
    "پس از {fees} {unit} کارمزد مسیریابی Lightning، اکنون {amount} {unit} در {mint} است.",
  "wallet.mint.nothing_moved": "چیزی جابه‌جا نشد",
  "wallet.mint.move_pending": "در راه است",
  "wallet.mint.deposit_pending":
    "{amount} {unit} از {mint} خارج شد و در راه {target} است. به محض دریافت انتقال می‌رسد و کیف پول مدام دوباره تلاش می‌کند.",
  "wallet.mint.destination": "· مقصد",
  "wallet.mint.will_move": "· جابه‌جا خواهد شد",
  "wallet.mint.issued_by": "صادرکننده",
  "wallet.mint.test_badge": "آزمایشی",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "شارژ کیف پول Airhop",
  "wallet.ln.invoice_failed": "صورتحساب ساخته نشد",
  "wallet.ln.price_failed": "قیمت این صورتحساب محاسبه نشد",
  "wallet.ln.paid": "پرداخت شد",
  "wallet.ln.deposit_credited":
    "صورتحساب پرداخت شد و {mint} مبلغ {amount} {unit} صادر کرد. این موجودی تأییدشده است: می‌توانید بی‌درنگ به شکل برون‌خط خرجش کنید.",
  "wallet.ln.withdrawn":
    "{amount} {unit} از راه Lightning پرداخت شد. ضراب‌خانه {fee} {unit} کارمزد مسیریابی گرفت.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} از راه Lightning پرداخت شد. ضراب‌خانه {fee} {unit} کارمزد مسیریابی گرفت و {change} {unit} از مبلغ کنارگذاشته را به موجودی شما بازگرداند.",
  "wallet.ln.payment_failed": "پرداخت ناموفق بود",
  "wallet.ln.deposit_body":
    "ضراب‌خانه به شما یک صورتحساب می‌دهد. از هر کیف پول Lightning پرداختش کنید تا sats به شکل ecash‌ای که برون‌خط خرج می‌شود بازگردد.",
  "wallet.ln.pay_invoice_for":
    "این صورتحساب به مبلغ {amount} {unit} را بپردازید. کیف پول مراقب پرداخت است و ecash شما را خودکار صادر می‌کند.",
  "wallet.ln.expired_body":
    "این صورتحساب منقضی شد. اگر پیش‌تر پرداختش کرده باشید، موجودی خودکار افزوده می‌شود.",
  "wallet.ln.waiting_expires":
    "در انتظار پرداخت · تا {countdown} دیگر منقضی می‌شود",
  "wallet.ln.withdraw_body":
    "یک صورتحساب bolt11 بچسبانید تا ضراب‌خانه از ecash شما بپردازدش. اول مبلغ کنارگذاشته برای مسیریابی به شما گفته می‌شود؛ هر چه مسیریابی مصرف نکند به موجودی شما بازمی‌گردد.",
  "wallet.ln.up_to": "تا {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "پرداخت {amount} {unit}",
  "wallet.ln.deposit_title": "شارژ با Lightning",
  "wallet.ln.amount_placeholder": "مبلغ به sats",
  "wallet.ln.requesting": "در حال درخواست…",
  "wallet.ln.get_invoice": "گرفتن صورتحساب",
  "wallet.ln.copy_invoice": "کپی صورتحساب",
  "wallet.ln.open_wallet": "باز کردن در یک کیف پول Lightning",
  "wallet.ln.open_wallet_short": "باز کردن در کیف پول",
  "wallet.ln.waiting": "در انتظار پرداخت…",
  "wallet.ln.new_invoice": "ساخت یک صورتحساب تازه",
  "wallet.ln.new_invoice_short": "صورتحساب تازه",
  "wallet.ln.withdraw_title": "برداشت به Lightning",
  "wallet.ln.scan_invoice": "پویش کد QR یک صورتحساب Lightning",
  "wallet.ln.paid_from": "پرداخت از",
  "wallet.ln.invoice": "صورتحساب",
  "wallet.ln.routing_reserve": "ذخیرهٔ مسیریابی",
  "wallet.ln.reserved": "کنارگذاشته از موجودی",
  "wallet.ln.paying": "در حال پرداخت…",
  "wallet.ln.get_quote": "گرفتن برآورد",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "پشتیبان‌گیری راه‌اندازی نشد",
  "wallet.backup.on": "پشتیبان‌گیری روشن",
  "wallet.backup.on_body":
    "اکنون موجودی شما از آن دوازده واژه دوباره ساخته می‌شود.\n\nهر چه دیگری به شما داده باشد تا وقتی در ضراب‌خانه تازه‌سازی نکنید بیرون از این عبارت می‌ماند، و بازیابی به فهرست ضراب‌خانه‌های شما نیاز دارد، پس آن را کنار واژه‌ها بنویسید.",
  "wallet.backup.no_phrase": "عبارتی ذخیره نشده",
  "wallet.backup.no_phrase_body":
    "عبارت بازیابی از کلیدان دستگاه خوانده نشد. قفل دستگاه را باز کنید و دوباره تلاش کنید.",
  "wallet.backup.replace_title": "عبارت کنونی شما جایگزین شود؟",
  "wallet.backup.replace_body":
    "شما از پیش یک عبارت بازیابی دارید. بازگرداندن عبارتی دیگر جای آن را می‌گیرد. سکه‌هایی که عبارت قدیمی پوشش می‌داد روی این دستگاه همچنان قابل خرج می‌مانند، اما دیگر قابل بازگرداندن نیستند، پس پیش از ادامه مطمئن شوید واژه‌های قدیمی را نوشته‌اید.",
  "wallet.backup.replace": "جایگزین کن",
  "wallet.backup.replace_unseen_body":
    "این کیف پول از قبل یک عبارت بازیابی دارد که هنگام راه‌اندازی برای شما ساخته شد و سکه‌هایتان با آن ایجاد شده‌اند. بازیابی عبارتی دیگر آن را برای همیشه جایگزین می‌کند. سکه‌ها روی این دستگاه قابل خرج می‌مانند و دفعهٔ بعد که هر ضراب‌خانه تازه‌سازی شود، زیر عبارت جدید می‌روند.",
  "wallet.backup.invalid_phrase": "آن عبارت معتبر نیست",
  "wallet.backup.invalid_phrase_body":
    "عبارت یک کد وارسی درونی دارد و این یکی از آن رد نمی‌شود. دنبال واژه‌ای بگردید که بد تایپ شده، جا افتاده یا جابه‌جا شده باشد.",
  "wallet.backup.not_bip39":
    "این‌ها واژه‌های BIP-39 نیستند: {words}. املا را بررسی کنید.",
  "wallet.backup.add_mint_first": "اول یک ضراب‌خانه اضافه کنید",
  "wallet.backup.add_mint_first_body":
    "بازیابی با پرسیدن از یک ضراب‌خانه کار می‌کند که کدام سکه‌ها را برای شما امضا کرده، پس باید بداند از کدام ضراب‌خانه بپرسد. ضراب‌خانه‌هایی را که به کار می‌بردید اضافه کنید، سپس بازگردانید.",
  "wallet.backup.restore_failed": "بازگرداندن ناموفق بود",
  "wallet.backup.phrase": "عبارت بازیابی",
  "wallet.backup.auth_prompt":
    "برای نمایش عبارت بازیابی‌تان تأیید کنید که خودتان هستید",
  "wallet.backup.state_unconfirmed": "پشتیبان‌گیری روشن اما تأییدنشده",
  "wallet.backup.state_off": "پشتیبان‌گیری خاموش",
  "wallet.backup.badge_on": "روشن",
  "wallet.backup.badge_unconfirmed": "تأییدنشده",
  "wallet.backup.badge_off": "خاموش",
  "wallet.backup.view": "دیدن عبارت بازیابی",
  "wallet.backup.setup": "راه‌اندازی عبارت بازیابی",
  "wallet.backup.view_short": "دیدن عبارت",
  "wallet.backup.setup_short": "راه‌اندازی",
  "wallet.backup.restore": "بازگرداندن یک کیف پول از روی عبارت بازیابی",
  "wallet.backup.restore_short": "بازگرداندن",
  "wallet.backup.setup_title": "راه‌اندازی یک عبارت بازیابی",
  "wallet.backup.on_body_short":
    "موجودی شما روی دستگاهی تازه از دوازده واژه‌تان دوباره ساخته می‌شود.",
  "wallet.backup.unconfirmed_body":
    "شما هرگز تأیید نکردید نسخه‌ای نوشته‌اید. همین حالا این واژه‌ها تنها روی همین گوشی‌اند، و دقیقاً همان چیزی است که پشتیبان باید از آن جان سالم به در ببرد. عبارت را ببینید و بنویسیدش.",
  "wallet.backup.not_covered":
    "{amount} هنوز پوشش داده نشده است. سکه‌هایی که به شما داده‌اند رازهای فرستنده‌شان را با خود دارند، پس تنها پس از تعویض زیر پوشش عبارت شما می‌آیند. برای ایمن کردنشان یک ضراب‌خانه را تازه‌سازی کنید.",
  "wallet.backup.off_body":
    "ecash شما تنها روی همین گوشی وجود دارد. اگر گمش کنید، هیچ‌کس نمی‌تواند پول را بازگرداند، از جمله خودتان. عبارت بازیابی دوازده واژه است که موجودی شما را هر جایی دوباره می‌سازد.",
  "wallet.backup.about_to_see":
    "می‌خواهید دوازده واژه ببینید. آن‌ها خودِ پول‌اند.",
  "wallet.backup.exact_order":
    "دوازده واژه، دقیقاً به همین ترتیب. هر کس آن‌ها را داشته باشد موجودی شما را دارد.",
  "wallet.backup.verify_body":
    "عبارتی که کسی ننوشته باشد بدتر از نداشتن عبارت است، چون شبیه تور نجاتی است که وجود ندارد. دو واژه برای تأیید.",
  "wallet.backup.verify_mismatch":
    "این نمی‌خواند. نسخهٔ نوشته‌شدهٔ خود را بررسی کنید.",
  "wallet.backup.restore_body":
    "دوازده واژه را وارد کنید. Airhop سکه‌های شما را دوباره استخراج می‌کند و از هر ضراب‌خانه می‌پرسد کدامشان را امضا کرده، تا موجودی از سوابقی که ضراب‌خانه نگه می‌دارد بازگردد.",
  "wallet.backup.warn_secret":
    "هر کس این‌ها را بخواند می‌تواند موجودی شما را ببرد. از آن‌ها عکس صفحه نگیرید و روی این گوشی نگهشان ندارید.",
  "wallet.backup.warn_paper":
    "آن‌ها را روی کاغذ بنویسید و جایی امن نگه دارید. اگر گوشی از دست برود، Airhop نمی‌تواند دوباره نشانتان دهد.",
  "wallet.backup.warn_scope":
    "این‌ها تنها ecash شما را بازمی‌سازند. هویت، گفتگوها و مخاطبان شما پوشش داده نمی‌شوند.",
  "wallet.backup.warn_mints":
    "بازیابی ناچار است از یک ضراب‌خانه بپرسد کدام سکه‌ها را امضا کرده، پس فهرست ضراب‌خانه‌هایتان را کنار واژه‌ها بنویسید.",
  "wallet.backup.preparing": "در حال آماده‌سازی…",
  "wallet.backup.show_phrase": "عبارتم را نشان بده",
  "wallet.backup.your_phrase": "عبارت بازیابی شما",
  "wallet.backup.write_down": "این‌ها را بنویسید",
  "wallet.backup.copy_phrase": "کپی عبارت بازیابی در بریده‌دان",
  "wallet.backup.copy_clipboard": "کپی در بریده‌دان",
  "wallet.backup.written_down": "نوشتمشان",
  "wallet.backup.check_copy": "نسخهٔ خود را بررسی کنید",
  "wallet.backup.confirm": "تأیید",
  "wallet.backup.restore_title": "بازگرداندن از یک عبارت",
  "wallet.backup.phrase_placeholder": "دوازده واژه، جداشده با فاصله",
  "wallet.backup.no_mints_yet":
    "هنوز ضراب‌خانه‌ای افزوده نشده. بازیابی ناچار است از ضراب‌خانه‌ای مشخص بپرسد، پس اول آن‌هایی را که به کار می‌بردید اضافه کنید.",
  "wallet.backup.scanning": "در حال جستجو…",
  "wallet.backup.restore_progress": "{mint} · مجموعه‌کلید {step} از {total}",
  "wallet.backup.will_scan":
    "جستجو خواهد شد: {mints}. از ضراب‌خانه‌ای که نیفزوده‌اید هرگز پرسیده نمی‌شود، پس موجودی آنجا نادیده می‌ماند.",
  "wallet.backup.word_n": "واژهٔ {position}",
  "wallet.backup.unreachable_mints":
    "دسترسی ممکن نشد به: {mints}. هر موجودی آنجا همچنان سر جایش است. با اتصالی بهتر دوباره تلاش کنید.",
  "wallet.backup.nothing_recovered":
    "از ضراب‌خانه‌های جستجوشده چیزی بازیابی نشد.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "به عنوان دریافت‌شده علامت بزنیم؟",
  "wallet.delivered.body":
    "این کار {amount} {unit} را برای همیشه آزاد می‌کند. اگر واقعاً هرگز نرسیده باشد، دیگر نمی‌توانید پسش بگیرید.",
  "wallet.delivered.body_generic":
    "این کار مبلغ کنارگذاشته را برای همیشه آزاد می‌کند. اگر واقعاً هرگز نرسیده باشد، دیگر نمی‌توانید پسش بگیرید.",
  "wallet.delivered.cancel": "هنوز نه",
  "wallet.delivered.confirm": "گرفتند",
  "wallet.reclaim.title": "این توکن پس گرفته شود؟",
  "wallet.reclaim.body":
    "مبلغ {amount} {unit} به موجودی شما بازمی‌گردد، و توکنی که داده‌اید به محض دسترسی به ضراب‌خانه دیگر کار نمی‌کند. اگر پیش از آن بازخریدش کنند، مال خودشان می‌ماند.",
  "wallet.reclaim.keep": "در انتظار نگه دار",
  "wallet.reclaim.confirm": "پس گرفتن",
  "wallet.reclaim.claimed_title": "از پیش بازخریدش کرده‌اند",
  "wallet.reclaim.claimed_body":
    "ضراب‌خانه می‌گوید این توکن از پیش بازخرید شده است، پس {amount} {unit} به دستشان رسید و چیزی به موجودی شما بازنگشت.",
  "wallet.copied.token_body":
    "توکن در بریده‌دان شماست. تا وقتی آن را دریافت‌شده علامت نزنید اینجا کنارگذاشته می‌ماند، پس اگر تلاش نخست شکست خورد می‌توانید دوباره بچسبانیدش.",
  "wallet.copied.refused_token_body":
    "توکن در بریده‌دان شماست. این کیف پول دیگر آن را به حساب نمی‌آورد، پس می‌توانید آن را به فرستنده‌اش برگردانید.",
  "wallet.copied.phrase_body":
    "آن را در یک مدیر گذرواژه بچسبانید، سپس بریده‌دان خود را پاک کنید. برنامه‌های دیگر می‌توانند بریده‌دان را بخوانند، و در برخی پیکربندی‌ها با دستگاه‌های دیگر شما همگام می‌شود.",
  "wallet.refresh.failed": "تازه‌سازی ناموفق بود",
  "wallet.refresh.partly": "بخشی تازه‌سازی شد",
  "wallet.refresh.done": "تازه‌سازی شد",
  "wallet.refresh.unreachable":
    "دسترسی به {mints} ممکن نشد. باقی همه به‌روز است.",
  "wallet.refresh.swapped": "{amount} {unit} تأیید و با ecash تازه تعویض شد.",
  "wallet.refresh.secured":
    "اکنون {amount} {unit} زیر پوشش عبارت بازیابی شماست.",
  "wallet.refresh.refused":
    "ضراب‌خانه {amount} {unit} را رد کرد و از موجودی شما برداشته شد. توکن در «فعالیت» می‌ماند.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} هنوز در انتظار ضراب‌خانه است و بعداً تأیید می‌شود.",
  "wallet.refresh.all_confirmed":
    "هر چه اینجا بود از پیش با ضراب‌خانه تأیید شده بود.",
  "wallet.pending.reserved_desc":
    "ساخته و کنارگذاشته شده، رسیدنش تأیید نشده. سکه‌ها بیرون از موجودی شما نگه داشته می‌شوند تا دو بار خرج نشوند.",
  "wallet.pending.locked_desc":
    "از پیش به کلید گیرنده قفل شده، پس تنها خودشان می‌توانند خرجش کنند. فقط هنوز به دستشان نرسیده. برای پایان کار توکن را هم‌رسانی کنید.",
  "wallet.pending.show_qr": "نمایش این توکن به شکل یک کد QR",
  "wallet.pending.copy_again": "کپی دوبارهٔ توکن",
  "wallet.pending.share_again": "هم‌رسانی دوبارهٔ توکن",
  "wallet.pending.mark_delivered": "علامت‌گذاری به عنوان دریافت‌شده",
  "wallet.pending.delivered": "دریافت شد",
  "wallet.pending.reclaim_into": "پس گرفتن این توکن به موجودی شما",
  "wallet.activity.title": "فعالیت",
  "wallet.activity.none": "هنوز چیزی نیست",
  "wallet.activity.none_hint":
    "با ecash آشنا نیستید؟ برای دیدن طرز کارش، {help} بالا را بزنید.",
  "wallet.activity.show_fewer": "نمایش پرداخت‌های کمتر",
  "wallet.activity.show_less": "کمتر نشان بده",
  "wallet.activity.received_unconfirmed": "دریافت‌شده، تأییدنشده",
  "wallet.activity.received": "دریافت شد",
  "wallet.activity.receive_failed": "دریافت ناموفق بود",
  "wallet.activity.reclaimed": "پس گرفته شد",
  "wallet.activity.send_failed": "ارسال ناموفق بود",
  "wallet.activity.sent": "فرستاده شد",
  "wallet.activity.status_pending": "در انتظار",
  "wallet.activity.status_failed": "ناموفق",
  "wallet.activity.status_reclaimed": "پس گرفته شد",
  "wallet.activity.status_expired": "منقضی شد",
  "wallet.activity.ln_deposit": "شارژ Lightning",
  "wallet.activity.ln_withdrawal": "برداشت Lightning",
  "wallet.activity.nutzap_received": "Nutzap دریافت شد",
  "wallet.activity.nutzap_claiming": "Nutzap، در حال دریافت",
  "wallet.activity.spent_removed": "سکه‌های خرج‌شده حذف شدند",
  "wallet.activity.refreshed": "با ضراب‌خانه بررسی شد",
  "wallet.activity.refreshing": "در حال بررسی با ضراب‌خانه",
  "wallet.activity.copy_refused": "کپی توکن ردشده",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "مش برون‌خط",
  "wallet.mesh_offline_body":
    "سرویس مش در حال اجرا نیست، پس چیزی نیست که توکن را به آن بسپاریم. زیر بخش فعالیت کنارگذاشته می‌ماند.",
  "wallet.xfer.route_mesh": "یک‌راست از راه مش به دستگاهشان سپرده شد.",
  "wallet.xfer.route_nostr":
    "بیرون از محدودهٔ بلوتوث بودند، پس به جایش از راه اینترنت رفت.",
  "wallet.xfer.route_courier":
    "همین حالا راهی به آن‌ها نیست. دستگاه‌های دیگر آن را با خود می‌برند و هر وقت یکی به آن‌ها رسید تحویل می‌دهند.",
  "wallet.xfer.route_queued":
    "هنوز در دسترس نیستند. در صف است و همین که در دسترس شدند فرستاده می‌شود.",
  "wallet.xfer.route_too_large_airhop":
    "بزرگ‌تر از آن است که از راه اینترنت برود یا دستگاه‌های دیگر آن را ببرند. هر وقت دوباره در محدوده باشند از راه بلوتوث فرستاده می‌شود، یا برای پرداخت همین حالا، توکن را از بخش فعالیت هم‌رسانی کنید.",
  "wallet.xfer.route_too_large":
    "هیچ راهی به آن‌ها گنجایش آن را ندارد: توکنی به این بزرگی تنها از راه بلوتوث به گوشی دارای Airhop می‌رسد. برای پرداخت، آن را از بخش فعالیت هم‌رسانی کنید.",
  "wallet.xfer.mesh_offline_body":
    "سرویس مش در حال اجرا نیست، پس راهی برای سپردن توکن نیست. چیزی کسر نشده است.",
  "wallet.xfer.could_not_send": "فرستاده نشد",
  "wallet.xfer.inexact_body":
    "سکه‌های شما به شکل برون‌خط دقیقاً {amount} {unit} نمی‌سازند. کوچک‌ترین توکنی که می‌توانید بسازید {spend} {unit} است، و {extra} {unit} اضافی بی‌آنکه راهی برای پس گرفتنش باشد به آن‌ها می‌رسد.",
  "wallet.xfer.send_amount": "فرستادن {amount}",
  "wallet.xfer.mesh_offline": "مش برون‌خط",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "به کلیدشان قفل و در Nostr منتشر شد. چه برخط باشند چه نه، از آن آن‌هاست.",
  "wallet.pay.rail_nutzap_dm":
    "به کلیدشان قفل شد. رله آن را نپذیرفت، پس به جایش به شکل یک پیام به آن‌ها رفت.",
  "wallet.pay.rail_nutzap_undelivered":
    "به کلیدشان قفل شد، اما هنوز چیزی نتوانست آن را ببرد. در صف است، و توکن زیر بخش فعالیت قرار دارد.",
  "wallet.pay.final":
    "پرداخت‌های قفل‌شده پس گرفته نمی‌شوند: اکنون تنها کلید خودشان می‌تواند این سکه‌ها را خرج کند.",
  "wallet.pay.reclaimable":
    "تا وقتی رسیدنش را تأیید کنید از «فعالیت» پس‌گرفتنی می‌ماند.",
  "wallet.pay.why_no_relay": "به این شیوه فرستاده شد چون اتصالی به رله نبود.",
  "wallet.pay.why_no_shared_mint":
    "به این شیوه فرستاده شد چون در هیچ ضراب‌خانه‌ای که گیرنده می‌پذیرد موجودی کافی ندارید.",
  "wallet.pay.why_no_nutzap_info":
    "به این شیوه فرستاده شد چون گیرنده اطلاعات nutzap منتشر نکرده است (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} به {name}",
  "wallet.pay.thread_receipt":
    "شما {amount} {unit} فرستادید، قفل‌شده به کلید خودشان.",
  "wallet.pay.title": "فرستادن ecash",
  "wallet.pay.to": "به {name}",
  "wallet.pay.amount": "مبلغ به sats",
  "wallet.pay.memo": "یادداشت (اختیاری، همگانی)",
  "wallet.pay.send": "بفرست",
  "wallet.pay.sending": "در حال فرستادن…",
  "wallet.pay.action": "فرستادن ecash",
  "wallet.pay.confirm_title": "{amount} {unit} برای {name} فرستاده شود؟",
  "wallet.pay.confirm_final":
    "به کلید آن‌ها قفل می‌شود. پس از ارسال، پس‌گرفتنی نیست.",
  "wallet.pay.confirm_reclaimable":
    "تا وقتی آن را دریافت نکرده‌اند، می‌توانید از «فعالیت» پسش بگیرید.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "دسترسی دوربین",
  "wallet.scan.camera_purpose": "پویش یک کد QR مربوط به ecash",
  "wallet.scan.photo_label": "دسترسی عکس",
  "wallet.scan.photo_purpose": "خواندن یک QR مربوط به ecash از روی تصویر",
  "wallet.scan.no_token": "در آن تصویر توکن ecash پیدا نشد.",
  "wallet.scan.no_invoice": "در آن تصویر صورتحساب Lightning پیدا نشد.",
  "wallet.scan.unreadable": "آن تصویر خوانده نشد.",
  "wallet.scan.camera_failed":
    "دوربین راه‌اندازی نشد. برنامه‌های دوربین دیگر را ببندید و دوباره تلاش کنید.",
  "wallet.scan.close": "بستن پویشگر",
  "wallet.scan.on_device":
    "روی همین دستگاه خوانده می‌شود؛ چیزی به جایی فرستاده نمی‌شود.",
  "wallet.scan.aim_token": "روی یک کد QR مربوط به ecash بگیرید.",
  "wallet.scan.aim_invoice": "روی کد QR یک صورتحساب Lightning بگیرید.",
  "wallet.scan.title_token": "پویش ecash",
  "wallet.scan.title_invoice": "پویش صورتحساب",
  "wallet.scan.title_any": "اسکن کد QR",
  "wallet.scan.aim_any": "روی کد QR یک توکن، صورتحساب یا npub بگیرید.",
  "wallet.scan.no_any": "در آن تصویر توکن، صورتحساب یا npub پیدا نشد.",
  "wallet.scan.not_usable": "Airhop نمی‌تواند از این کد QR اینجا استفاده کند.",
  "wallet.scan.use_camera_a11y": "پویش با دوربین",
  "wallet.scan.use_camera": "استفاده از دوربین",
  "wallet.scan.pick_image_a11y": "خواندن یک کد QR از تصویری ذخیره‌شده",
  "wallet.scan.pick_image": "انتخاب از عکس‌ها",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu چیست؟",
  "wallet.explain.intro":
    "Cashu همان ecash برای Bitcoin است. توکن رشته‌ای است که برای هر کس آن را در دست دارد ارزش پول دارد، و ضراب‌خانه آن را کورکورانه امضا می‌کند تا نتواند بگوید چه کسی چه چیزی خرج کرده است. نه حسابی، نه ورودی. Airhop هرگز پول شما را نگه نمی‌دارد: سکه‌های شما روی همین گوشی است و ضراب‌خانه‌هایی که انتخاب می‌کنید آن‌ها را صادر می‌کنند.",
  "wallet.explain.send": "فرستادن",
  "wallet.explain.send_desc":
    "مبلغی را به توکنی بدل می‌کند که می‌توانید از راه بلوتوث به همتایی نزدیک بسپارید، یا به شکل متن هم‌رسانی کنید. بدون اینترنت کار می‌کند. سکه‌ها تا وقتی رسیدنش را تأیید نکنید کنارگذاشته می‌مانند.",
  "wallet.explain.receive": "گرفتن",
  "wallet.explain.receive_desc":
    "برای افزودن یک توکن، آن را بچسبانید. برخط که باشید بی‌درنگ در ضراب‌خانه تعویض می‌شود، که آن را به شکل اثبات‌پذیر از آن شما می‌کند. برون‌خط تأییدنشده ذخیره می‌شود و وقتی دوباره برخط شوید، خودکار با ضراب‌خانه تأیید می‌شود.",
  "wallet.explain.zap": "زپ",
  "wallet.explain.zap_desc":
    "به یک هویت Nostr پرداخت می‌کند. اگر آن‌ها اطلاعات nutzap مطابق NIP-61 منتشر کرده باشند، ecash به کلیدشان قفل می‌شود تا تنها خودشان بتوانند خرجش کنند. وگرنه به یک پیام مستقیم رمزگذاری‌شده برمی‌گردد. به اینترنت نیاز دارد.",
  "wallet.explain.add_mint": "افزودن ضراب‌خانه",
  "wallet.explain.add_mint_desc":
    "ضراب‌خانه‌ای را که ecash شما را صادر و بازخرید می‌کند ذخیره می‌کند، و کلیدهای عمومی‌اش را نگه می‌دارد تا توکن‌های آن به شکل برون‌خط راستی‌آزمایی شوند. ضراب‌خانه‌ای برگزینید که به اندازهٔ موجودی‌تان به آن اعتماد دارید.",
  "wallet.explain.phrase": "عبارت بازیابی",
  "wallet.explain.phrase_desc":
    "سکه‌های شما از دوازده واژه‌ای استخراج می‌شوند که کیف پول در آغاز می‌سازد، پس گوشی تازه می‌تواند با پرسیدن از ضراب‌خانه‌هایتان که کدام سکه‌ها را امضا کرده‌اند موجودی را دوباره بسازد. تا وقتی آن‌ها را نبینید و ننویسید، تنها روی همین گوشی وجود دارند.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "کیف پول قفل است",
  "wallet.err.mint_unreachable": "ضراب‌خانه در دسترس نیست",
  "wallet.err.tor_blocked": "تا وقتی Tor روشن است مسدود",
  "wallet.err.insufficient": "موجودی کافی نیست",
  "wallet.err.exact_amount": "دقیقاً همان مبلغ فرستاده نمی‌شود",
  "wallet.err.no_mint": "ضراب‌خانه‌ای نیست",
  "wallet.err.mint_unsupported": "ضراب‌خانه این کار را نمی‌تواند",
  "wallet.err.mint_refused": "ضراب‌خانه رد کرد",
  "wallet.err.unreadable": "توکن ناخوانا",
  "wallet.err.rejected": "توکن رد شد",
  "wallet.err.already_spent": "از پیش خرج شده",
  "wallet.err.change_pending": "پرداخت شد، باقیمانده در انتظار",
  "wallet.svc.mint_unreachable": "دسترسی به ضراب‌خانه ممکن نشد.",
  "wallet.svc.mint_http_error": "ضراب‌خانه با خطا پاسخ داد (HTTP {status}).",
  "wallet.svc.tor_ios": "روی iOS درخواست‌های ضراب‌خانه از Tor نمی‌گذرند.",
  "wallet.svc.tor_ios_body":
    "Tor روی iOS تنها Nostr را پوشش می‌دهد، پس این درخواست از شبکهٔ باز به ضراب‌خانه می‌رسد و نشانی IP شما را به این ecash گره می‌زند. {setting} را در تنظیمات روشن کنید، یا اول Tor را خاموش کنید. فرستادن و گرفتن ecash روی مش همچنان کار می‌کند.",
  "wallet.svc.internet_off":
    "اینترنت خاموش است، پس دسترسی به ضراب‌خانه ممکن نیست.",
  "wallet.svc.internet_off_body":
    "{setting} را در تنظیمات روشن کنید. فرستادن و گرفتن ecash در نزدیکی همچنان کار می‌کند.",
  "wallet.svc.keys_uncached":
    "کلیدهای این ضراب‌خانه روی این دستگاه ذخیره نشده‌اند.",
  "wallet.svc.keys_uncached_body":
    "برای گرفتنشان یک بار کیف پول را هنگام برخط بودن باز کنید.",
  "wallet.svc.phrase_invalid": "آن عبارت بازیابی معتبر نیست.",
  "wallet.svc.phrase_invalid_body":
    "دنبال واژه‌ای بگردید که بد تایپ شده یا جا افتاده. عبارت یک کد وارسی درونی دارد، پس یک واژهٔ نادرست کل آن را بی‌اعتبار می‌کند.",
  "wallet.svc.phrase_unreadable": "عبارت بازیابی شما روی این گوشی خوانده نشد.",
  "wallet.svc.phrase_unreadable_body":
    "چیزی تغییر نکرد و عبارت تازه‌ای ساخته نشد. وقتی قفل گوشی باز شد دوباره تلاش کنید. در این میان ecash شما همچنان کار می‌کند.",
  "wallet.svc.need_mint": "اول دست‌کم یک ضراب‌خانه اضافه کنید.",
  "wallet.svc.need_mint_body":
    "بازیابی با پرسیدن از یک ضراب‌خانه کار می‌کند که کدام سکه‌ها را برای شما امضا کرده، پس باید بداند از کدام ضراب‌خانه بپرسد.",
  "wallet.svc.restored": "از روی عبارت بازیابی بازگردانده شد",
  "wallet.svc.storage_locked": "حافظهٔ کیف پول قفل است.",
  "wallet.svc.storage_locked_body":
    "Airhop ecash شما را در فایلی رمزگذاری‌شده نگه می‌دارد که کلیدش در کلیدان دستگاه است. قفل دستگاه را باز کنید و برنامه را دوباره باز کنید.",
  "wallet.svc.bad_url": "این یک نشانی معتبر نیست.",
  "wallet.svc.needs_https": "نشانی ضراب‌خانه باید با https:// آغاز شود.",
  "wallet.svc.refuse_http":
    "از به کار بردن ضراب‌خانه روی http ساده خودداری می‌شود.",
  "wallet.svc.refuse_http_body":
    "هر کسی سر راه شبکه می‌تواند ecash شما را بخواند یا دستکاری کند. از ضراب‌خانه‌ای با https:// استفاده کنید.",
  "wallet.svc.mint_not_saved": "ضراب‌خانه ذخیره نشد.",
  "wallet.svc.unreadable_token": "این یک توکن Cashu خواندنی نیست.",
  "wallet.svc.unreadable_token_body":
    "توکن‌ها با cashuA یا cashuB آغاز می‌شوند. بررسی کنید هنگام کپی چیزی بریده نشده باشد.",
  "wallet.svc.keyset_unknown":
    "این توکن از کلیدهای تازهٔ ضراب‌خانهٔ خود استفاده می‌کند.",
  "wallet.svc.keyset_unknown_body":
    "اکنون برای دریافت آن‌ها به ضراب‌خانه دسترسی نیست. چیزی از دست نرفته است: وقتی آنلاین شدید دوباره آن را دریافت کنید.",
  "wallet.svc.keyset_rotated": "ضراب‌خانه همین حالا کلیدهایش را عوض کرده است.",
  "wallet.svc.keyset_rotated_body":
    "درخواست را پیش از آنکه چیزی جابه‌جا شود رد کرد، پس موجودی شما تغییری نکرده است. یک دقیقهٔ دیگر دوباره تلاش کنید.",
  "wallet.svc.wrong_mint":
    "این توکن را ضراب‌خانه‌ای که نامش را می‌برد امضا نکرده است.",
  "wallet.svc.wrong_mint_body":
    "امضای دست‌کم یک سکه با کلیدهای ضراب‌خانه جور درنمی‌آید. چیزی اضافه نشد.",
  "wallet.svc.unit_mismatch": "سکه‌های این توکن به ارزی که نام می‌برد نیستند.",
  "wallet.svc.unit_mismatch_body":
    "برچسبش {label} است، اما برخی از سکه‌هایش به {actual} صادر شده‌اند. از فرستنده یک توکن تازه بخواهید. چیزی اضافه نشد.",
  "wallet.svc.locked_other": "این سکه‌ها به کیف پول کس دیگری قفل شده‌اند.",
  "wallet.svc.locked_other_body":
    "تنها کسی که به او قفل شده‌اند می‌تواند آن‌ها را دریافت کند. چیزی اضافه نشد.",
  "wallet.svc.coins_refused":
    "ضراب‌خانه این سکه‌ها را رد کرد، پس دیگر به حساب نمی‌آیند. اگر بخواهید پسش بفرستید، توکن اینجا نگه داشته می‌شود.",
  "wallet.svc.coins_unredeemable":
    "این سکه‌ها در این ضراب‌خانه بازخریدپذیر نیستند، پس دیگر به حساب نمی‌آیند. اگر بخواهید پسش بفرستید، توکن اینجا نگه داشته می‌شود.",
  "wallet.svc.reclaim_refused":
    "ضراب‌خانه سکه‌های این ارسال را پس نگرفت، پس دیگر شمرده نمی‌شوند. توکن آن‌ها برای کپی همین‌جا نگه داشته شده است.",
  "wallet.svc.locked_ours_offline": "این پرداخت به کیف پول شما قفل شده است.",
  "wallet.svc.locked_ours_offline_body":
    "وقتی برخط شدید آن را دریافت کنید. در این میان هیچ‌کس دیگری نمی‌تواند آن را بردارد.",
  "wallet.svc.offline_cap":
    "در حالت برون‌خط، ecash تأییدنشده به {limit} برای هر ضراب‌خانه محدود است.",
  "wallet.svc.offline_unchecked": "این ecash را نمی‌توان برون‌خط بررسی کرد.",
  "wallet.svc.claim_online_body":
    "این یکی را وقتی برخط شدید دریافت کنید، زمانی که ضراب‌خانه بتواند آن را تأیید کند.",
  "wallet.svc.already_spent": "این ecash از پیش خرج شده است.",
  "wallet.svc.already_spent_body":
    "هر کس این توکن را فرستاده زودتر بازخریدش کرده، یا همان توکن را به کس دیگری هم داده است.",
  "wallet.svc.amount_positive": "مبلغی بزرگ‌تر از صفر وارد کنید.",
  "wallet.svc.coins_raced": "آن سکه‌ها همین حالا در پرداختی دیگر به کار رفتند.",
  "wallet.svc.coins_raced_body":
    "چیزی کسر نشد. دوباره تلاش کنید تا کیف پول مجموعه‌ای دیگر برگزیند.",
  "wallet.svc.no_ecash": "هنوز ecash‌ای نیست.",
  "wallet.svc.no_ecash_body":
    "یک ضراب‌خانه اضافه کنید و با Lightning شارژ کنید، یا از کسی توکنی بگیرید.",
  "wallet.svc.split_across_mints": "موجودی شما میان چند ضراب‌خانه پخش است.",
  "wallet.svc.mint_says_spent":
    "ضراب‌خانه این ecash را از پیش خرج‌شده گزارش کرد.",
  "wallet.svc.issue_against_invoice":
    "صدور ecash در برابر یک صورتحساب Lightning",
  "wallet.svc.pay_invoice": "پرداخت یک صورتحساب Lightning",
  "wallet.svc.unknown_deposit": "شارژ ناشناخته.",
  "wallet.svc.invoice_expired_before": "صورتحساب پیش از پرداخت شدن منقضی شد.",
  "wallet.svc.invoice_expired": "آن صورتحساب منقضی شد.",
  "wallet.svc.invoice_unpaid": "صورتحساب هنوز پرداخت نشده است.",
  "wallet.svc.payment_unknown_after":
    "{reason} وضعیت پرداخت نامعلوم است؛ در تازه‌سازی بعدی دوباره بررسی می‌شود.",
  "wallet.svc.melt_change_pending": "صورتحساب شما پرداخت شد.",
  "wallet.svc.melt_change_pending_body":
    "ضراب‌خانه هنوز کارمزد مسیریابی مصرف‌نشده را برنگردانده است. در تازه‌سازی بعدی خودکار مطالبه می‌شود، و در این میان چیزی از دست نمی‌رود.",
  "wallet.svc.mint_did_not_pay":
    "ضراب‌خانه این صورتحساب را نپرداخت. موجودی شما تغییری نکرده است.",
  "wallet.svc.not_an_invoice": "این یک صورتحساب Lightning نیست.",
  "wallet.svc.not_an_invoice_body":
    "یک صورتحساب bolt11 که با lnbc آغاز می‌شود بچسبانید.",
  "wallet.svc.insufficient_for_invoice": "موجودی برای این صورتحساب کافی نیست.",
  "wallet.svc.coins_raced_invoice_body":
    "چیزی کسر نشد و صورتحساب پرداخت نشد. دوباره تلاش کنید.",
  "wallet.svc.same_mint": "ضراب‌خانهٔ مقصد دیگری برگزینید.",
  "wallet.svc.same_mint_body":
    "مبدأ و مقصد یک ضراب‌خانه‌اند، پس چیزی برای جابه‌جایی نیست.",
  "wallet.svc.quote_failed_retried":
    "برآورد ناموفق بود، یکپارچه‌سازی دوباره تلاش شد",
  "wallet.svc.amount_unfit_retried": "مبلغ جا نشد، یکپارچه‌سازی دوباره تلاش شد",
  "wallet.svc.cannot_size": "اندازهٔ این انتقال تعیین نشد.",
  "wallet.svc.insufficient_at_mint": "موجودی در {mint} کافی نیست.",
  "wallet.svc.inexact_title":
    "سکه‌های شما به شکل برون‌خط دقیقاً {amount} {unit} نمی‌سازند.",
  "wallet.svc.inexact_detail":
    "کوچک‌ترین توکنی که می‌توانید بفرستید {spend} {unit} است. برون‌خط باقیمانده‌ای در کار نیست، پس {extra} {unit} اضافی به گیرنده می‌رسد.",
  "wallet.svc.spend_changed":
    "این ارسال اکنون {spend} {unit} می‌برد، بیشتر از آنچه پذیرفتید.",
  "wallet.svc.spend_changed_body":
    "سکه‌هایتان در حالی که تصمیم می‌گرفتید تغییر کردند. چیزی فرستاده نشد. دوباره تلاش کنید تا مبلغ تازه را ببینید.",
  "wallet.svc.no_single_mint":
    "هیچ ضراب‌خانه‌ای به تنهایی {amount} {unit} ندارد. ecash از ضراب‌خانه‌های گوناگون در یک توکن جمع نمی‌شود: اول در یک ضراب‌خانه یکپارچه کنید، یا در مبالغ جداگانه بفرستید.",
  "wallet.svc.have_tried_send":
    "شما {total} {unit} دارید و کوشیدید {amount} بفرستید.",
  "wallet.svc.invoice_needs":
    "این صورتحساب با احتساب ذخیرهٔ مسیریابی {total} {unit} لازم دارد، و شما {balance} دارید.",
  "wallet.svc.nothing_to_move": "{mint} هیچ {unit} برای جابه‌جایی ندارد.",
  "wallet.svc.consolidate_memo": "یکپارچه‌سازی از {mint}",
  "wallet.svc.cannot_size_detail":
    "پس از کارمزدهای مسیریابی Lightning، {from} نمی‌تواند مبلغ به‌دردبخوری به {to} ببرد. به جایش مبلغ کوچک‌تر مشخصی را جابه‌جا کنید.",
  "wallet.svc.mint_cannot": "{mint} نمی‌تواند {action}.",
  "wallet.svc.no_nut": "ضراب‌خانه از پشتیبانی NUT-{nut} خبر نمی‌دهد.",
  "wallet.svc.unknown_mint":
    "آن پرداخت نام ضراب‌خانه‌ای را می‌برد که شما به کار نمی‌برید.",
  "wallet.svc.unknown_mint_body":
    "اگر به آن اعتماد دارید اول خودتان اضافه‌اش کنید؛ از ضراب‌خانه‌ای که برنگزیده‌اید چیزی بازخرید نمی‌شود.",
  "wallet.svc.locked_undelivered":
    "به کلیدشان قفل شده اما هنوز نرسیده است. برای تکمیلش توکن این تراکنش را هم‌رسانی کنید.",
  "wallet.svc.swap_lost":
    "ضراب‌خانه این تعویض را هرگز کامل نکرد، پس چیزی در برابرش صادر نشد.",
  "wallet.svc.mint_lost":
    "ضراب‌خانه این شارژ را صادر کرده، اما سکه‌هایش بازسازی نشدند. بازیابی از عبارت بازیابی آن‌ها را برمی‌گرداند.",
  "wallet.svc.swap_unreadable":
    "این تعویض به شکلی ذخیره شده که این نسخه نمی‌تواند دوباره اجرایش کند.",
  "wallet.svc.lock_in_doubt": "ممکن است این پرداخت انجام شده باشد یا نه.",
  "wallet.svc.lock_in_doubt_body":
    "چیز دیگری فرستاده نشد. سکه‌ها تا وقتی ضراب‌خانه نتیجه را تأیید کند نگه داشته می‌شوند. اگر انجام شده باشد، توکن قفل‌شده در «فعالیت» ظاهر می‌شود تا آن را تحویل دهید. اگر نه، سکه‌ها برمی‌گردند.",
  "wallet.svc.send_spent_by_swap":
    "این سکه‌ها پیش از دریافت این توکن دوباره به کیف پول شما مبادله شدند، پس دیگر قابل دریافت نیست. مبلغ در موجودی شماست.",
  "wallet.svc.payment_in_doubt_body":
    "سکه‌ها تا وقتی ضراب‌خانه نتیجه را تأیید کند نگه داشته می‌شوند، و این در به‌روزرسانی بعدی دوباره بررسی می‌شود. تا آن زمان این صورتحساب را دوباره نپردازید.",
  "wallet.svc.mint_removed":
    "شما این ضراب‌خانه را حذف کردید، پس این مورد دیگر پیگیری نمی‌شود.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "با QR تأیید شد",
  "contacts.qr.keys_unverified": "کلیدها دریافت شد، تأیید نشده",
  "contacts.qr.not_verified": "هنوز تأیید نشده",
  "contacts.qr.message": "پیام",
  "contacts.qr.add": "افزودن مخاطب",
  "contacts.qr.scan_title": "پویش کد QR",
  "contacts.qr.aim": "دوربین را روی کد QR آن‌ها بگیرید",
  "contacts.qr.add_desc": "به کسی برسید که روی مش نزدیک شما نیست.",
  "contacts.qr.peer_id_hint":
    "شناسهٔ همتا 16 نویسه دارد. کد مخاطب با airhop: آغاز می‌شود.",
  "contacts.qr.or_scan": "یا QR آن‌ها را بپویید",
  "contacts.qr.trust_note":
    "تنها QR‌ای که با دوربین خودتان می‌پویید کلید آن‌ها را تأیید می‌کند. کدی که چسبانده می‌شود کلیدهایشان را می‌آورد اما گواهی نمی‌آورد که از خودشان آمده باشد.",
  "contacts.qr.peer_id": "شناسهٔ همتا یا کد مخاطب",
  "contacts.qr.peer_id_placeholder": "یک شناسه یا کد مخاطب بچسبانید",
  "contacts.qr.scan_camera_a11y": "پویش کد QR با دوربین",
  "contacts.qr.scan_camera_desc": "از دوربین خود استفاده کنید",
  "contacts.qr.upload_a11y": "بارگذاری تصویر QR از گالری",
  "contacts.qr.upload": "بارگذاری از گالری",
  "contacts.qr.upload_desc": "یک تصویر QR ذخیره‌شده را انتخاب کنید",
  "contacts.qr.scan_a11y": "افزودن مخاطب با پویش کد QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "یک شناسهٔ همتای 16 نویسه‌ای، یک پیوند airhop://peer/… یا یک کد مخاطب بچسبانید.",
  "contacts.scan.camera_label": "دسترسی دوربین",
  "contacts.scan.camera_purpose": "پویش کد QR یک مخاطب",
  "contacts.scan.camera_needed":
    "برای پویش به دسترسی دوربین نیاز است. همچنان می‌توانید با شناسهٔ همتا اضافه کنید.",
  "contacts.scan.camera_failed":
    "دوربین راه‌اندازی نشد. برنامه‌های دوربین دیگر را ببندید و دوباره تلاش کنید.",
  "contacts.scan.photo_label": "دسترسی عکس",
  "contacts.scan.photo_purpose": "پویش کد QR‌ای که ذخیره کرده‌اید",
  "contacts.scan.photo_needed":
    "برای انتخاب تصویر به دسترسی عکس نیاز است. همچنان می‌توانید با شناسهٔ همتا اضافه کنید.",
  "contacts.scan.no_qr": "در آن تصویر کد QR مربوط به Airhop پیدا نشد.",
  "contacts.scan.unreadable": "کد QR از آن تصویر خوانده نشد.",
  "contacts.scan.bitchat_expired":
    "آن کد bitchat منقضی شده است. از آن‌ها بخواهید QR خود را دوباره باز کنند.",
  "contacts.scan.tampered":
    "این کد QR نامعتبر است: کلیدهایش تأیید نمی‌شوند. ممکن است دستکاری شده باشد.",
  "contacts.scan.key_conflict":
    "شما از قبل کلید دیگری برای آن‌ها دارید، پس چیزی تغییر نکرد. برای جایگزینی آن، کدشان را حضوری اسکن کنید.",
  "contacts.scan.already_added": "از پیش در مخاطبان شماست",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "در انتظار دسترسی دوربین…",
  "contacts.verify.camera_off": "دوربین خاموش است",
  "contacts.verify.open_settings": "باز کردن تنظیمات",
  "contacts.verify.verified": "تأیید شد",
  "contacts.verify.different": "مخاطب دیگری",
  "contacts.verify.scan_again": "دوباره بپویید",
  "contacts.verify.failed": "تأیید نشد",
  "contacts.verify.done": "انجام شد",
  "contacts.verify.title": "تأیید {name}",
  "contacts.verify.aim": "دوربین را روی کد QR آن‌ها بگیرید",
  "contacts.verify.camera_off_body":
    "برای تأیید با QR، دسترسی دوربین را در تنظیمات روشن کنید.",
  "contacts.verify.match_body":
    "کلید {name} می‌خواند. می‌توانید به این مخاطب اعتماد کنید.",
  "contacts.verify.different_body":
    "این QR متعلق به کس دیگری است. از {name} بخواهید کد خودش را نشان دهد.",
  "contacts.verify.tampered_body":
    "این QR دستکاری‌شده به نظر می‌رسد: کلیدهایش تأیید نمی‌شوند.",
  "contacts.verify.choose_title": "چطور می‌خواهید بررسی کنید؟",
  "contacts.verify.choose_body":
    "هر دو تأیید می‌کنند که کلیدهای روی این گوشی واقعاً متعلق به {name} هستند.",
  "contacts.verify.method_scan": "پویش کد آن‌ها",
  "contacts.verify.method_scan_sub": "همین‌جا کنار شما هستند",
  "contacts.verify.method_compare": "مقایسهٔ یک کد",
  "contacts.verify.method_compare_sub": "در یک تماس برای هم بخوانید",
  "contacts.verify.no_keys":
    "هنوز کلیدی برای این مخاطب نیست. به آن‌ها پیام بدهید، یا وقتی دیدارشان کردید کدشان را بپویید.",
  "contacts.verify.compare_title": "این‌ها را برای هم بخوانید",
  "contacts.verify.compare_body":
    "کد خود را برای {name} بخوانید تا روی گوشی خودش بررسی کند. سپس کدی را که می‌خواند با کد او در اینجا مقایسه کنید. هر کدام از شما دیگری را روی گوشی خودش تأییدشده علامت می‌زند. bitchat چنین واژه‌هایی نشان نمی‌دهد، پس به‌جای آن کدشان را بپویید.",
  "contacts.verify.your_code": "کد شما",
  "contacts.verify.their_code": "کد او",
  "contacts.verify.codes_match": "کد او یکی است",
  "contacts.verify.codes_differ": "کد او یکی نیست",
  "contacts.verify.codes_differ_body":
    "شاید کلیدهای این گوشی مال {name} نباشند. پیش از اعتماد به این گفتگو، کدشان را حضوری بپویید.",
  "contacts.verify.compared_body":
    "کدی که {name} خواند یکی است، پس روی این گوشی تأیید شد. او هم شما را روی گوشی خودش تأیید می‌کند.",

  // ---- Settings: shared chrome ----
  "settings.back": "بازگشت",
  "settings.opens_externally": "{label}، بیرون از برنامه باز می‌شود",
  "settings.share_peer_id": "هم‌رسانی شناسهٔ همتای شما",
  "settings.share_id_short": "هم‌رسانی شناسه",
  "settings.share_app": "هم‌رسانی برنامهٔ Airhop",
  "settings.share_app_short": "هم‌رسانی برنامه",
  "settings.share_app_dialog": "Airhop را دریافت کنید",
  "settings.share_app_unsupported": "هم‌رسانی این نصب ممکن نیست",
  "settings.share_app_unsupported_body":
    "این نسخهٔ Airhop در چند بخش نصب شده و نمی‌توان آن را به‌صورت یک فایل هم‌رسانی کرد. در عوض، نسخهٔ تک‌فایلی را از GitHub Releases دانلود کنید.",
  "settings.peer_id_sheet.title": "شناسهٔ همتای شما",
  "settings.peer_id_sheet.copy": "کپی شناسهٔ همتا",
  "settings.peer_id_sheet.note":
    "این تنها زمانی کار می‌کند که هر دوی شما در محدودهٔ بلوتوث باشید. برای اینکه کسی از هر جایی به شما پیام بدهد، به جایش کد QR خود را هم‌رسانی کنید.",

  // ---- Settings: search ----
  "settings.search.placeholder": "جستجوی تنظیمات…",
  "settings.search.a11y": "جستجوی تنظیمات",
  "settings.search.close": "بستن جستجو",
  "settings.search.clear": "پاک کردن جستجو",
  "settings.search.hint": "هر تنظیمی را با نامش بیابید، هر جا که باشد.",
  "settings.search.no_results": "تنظیمی همخوان با «{query}» نیست",

  // ---- Settings: hub rows ----
  "settings.section.general": "عمومی",
  "settings.section.general_desc":
    "قابلیت‌های اختیاری، لغو ارسال، رسانه، بازنشانی",
  "settings.section.privacy": "حریم خصوصی و امنیت",
  "settings.section.privacy_desc": "قفل Airhop، اعلان‌ها، همتاهای مسدود",
  "settings.section.network": "شبکه و رله‌ها",
  "settings.section.network_desc":
    "اینترنت جایگزین، رله‌های Nostr، سازگاری با bitchat",
  "settings.section.storage": "حافظه و داده‌ها",
  "settings.section.storage_desc": "مصرف و حافظهٔ نهان",
  "settings.section.permissions": "دسترسی‌ها",
  "settings.section.permissions_desc":
    "بلوتوث، موقعیت مکانی، اعلان‌ها، دوربین، میکروفون",
  "settings.section.diagnostics": "عیب‌یابی",
  "settings.section.diagnostics_desc": "وضعیت اتصال و دستگاه‌های نزدیک",
  "settings.section.appearance": "ظاهر",
  "settings.section.appearance_desc": "پوسته، قلم و زبان",
  "settings.section.help": "راهنما و بازخورد",
  "settings.section.help_desc":
    "با ما تماس بگیرید، اشکالی را گزارش کنید، یا پرسش‌های پرتکرار را بخوانید",
  "settings.section.support": "پشتیبانی",
  "settings.section.support_desc": "کمک کنید توسعه ادامه یابد",
  "settings.section.about": "درباره",
  "settings.section.about_desc": "نسخه، سیاههٔ تغییرات و کد منبع",

  // ---- Settings: group headings ----
  "settings.group.messages": "پیام‌ها",
  "settings.group.media": "رسانه",
  "settings.group.reset": "بازنشانی",
  "settings.group.always_on": "همیشه روشن",
  "settings.group.lock": "قفل برنامه",
  "settings.group.notifications": "اعلان‌ها",
  "settings.group.blocked": "مسدودشده",
  "settings.group.internet": "اینترنت",
  "settings.group.local": "محلی",
  "settings.group.transports": "بسترهای انتقال",
  "settings.group.nearby": "نزدیک",
  "settings.group.sync": "همگام‌سازی",
  "settings.group.theme": "پوسته",
  "settings.group.font": "قلم",
  "settings.group.language": "زبان",

  // ---- Settings: general ----
  "settings.general.undo": "لغو ارسال",
  "settings.general.undo_a11y": "لغو ارسال: {value}",
  "settings.general.quality_a11y": "کیفیت بارگذاری روی {value} تنظیم شود",
  "settings.general.undo_desc":
    "پیام فرستاده‌شده را کمی نگه می‌دارد تا پیش از رفتنش بتوانید پسش بگیرید",
  "settings.general.undo_off_desc": "بی‌درنگ بفرست، بدون امکان لغو",
  "settings.general.undo_2": "2 ثانیه",
  "settings.general.undo_2_desc": "فرصتی کوتاه برای پس گرفتن",
  "settings.general.undo_10": "10 ثانیه",
  "settings.general.undo_10_desc": "بلندترین بازه",
  "settings.general.quality": "کیفیت بارگذاری",
  "settings.general.quality_desc":
    "بر عکس‌هایی اعمال می‌شود که از دوربین یا گالری می‌فرستید. در هر حال هر عکس متناسب با مش تنظیم می‌شود.",
  "settings.general.quality_low": "پایین",
  "settings.general.quality_low_desc": "کوچک‌ترین عکس‌ها، سریع‌ترین ارسال",
  "settings.general.quality_medium": "متوسط",
  "settings.general.quality_medium_desc": "توازن میان جزئیات و سرعت",
  "settings.general.quality_high": "بالا",
  "settings.general.quality_high_desc": "بیشترین جزئیات را نگه می‌دارد",
  "settings.general.show_media": "نمایش خودکار رسانه",
  "settings.general.show_media_desc":
    "عکس‌ها و ویدیوها در گفتگو نمایان شوند، یا پشت یک ضربه بمانند",
  "settings.general.spam_filter": "فیلتر هرزنامه",
  "settings.general.spam_filter_desc":
    "پیام‌های عمومی کسانی را که خیلی سریع می‌فرستند، خود را تکرار می‌کنند یا پیوند می‌ریزند پنهان می‌کند. پیام‌های خصوصی هرگز فیلتر نمی‌شوند.",
  "settings.general.reset": "بازنشانی تنظیمات",
  "settings.general.media_retention": "نگهداری رسانه به مدت",
  "settings.general.media_retention_desc":
    "عکس‌ها، ویدیوها، پیام‌های صوتی و فایل‌ها پس از زمان انتخابی حذف می‌شوند",
  "settings.general.media_retention_sheet":
    "انتخاب کنید رسانه چه مدت روی این دستگاه بماند. رسانهٔ حذف‌شده بازیابی نمی‌شود.",
  "settings.general.retention_7_desc":
    "کم‌ترین رد را باقی می‌گذارد. بهترین گزینه وقتی خطر خود گوشی است.",
  "settings.general.retention_14_desc":
    "حد میانه برای یکی دو هفته دوری از آنتن.",
  "settings.general.retention_30_desc":
    "گفتگوها را بیش از همه خواندنی نگه می‌دارد و بیشترین فضا را هم می‌گیرد.",
  "settings.general.message_retention": "پیام‌های ناپدیدشونده",
  "settings.general.message_retention_default":
    "زمان‌سنج پیش‌فرض برای گفت‌وگوهای تازه",
  "settings.general.message_retention_default_desc":
    "برای پیام‌های مستقیم تازه، و برای اتاق‌ها، کانال‌ها و گروه‌ها روی همین گوشی",
  "settings.general.message_retention_default_sheet":
    "پیام‌های مستقیم تازه با این زمان‌سنج شروع می‌شوند و هر دو نفر می‌توانند آن را در گفت‌وگو تغییر دهند. اتاق‌ها، کانال‌ها و گروه‌ها فقط روی همین گوشی از آن پیروی می‌کنند، از زمان رسیدن هر پیام. جلوی گرفتن نماگرفت را نمی‌توان گرفت، و پرداخت‌هایی که در پیام مستقیم برایتان فرستاده می‌شود تا زمانی که دریافتشان کنید می‌مانند.",
  "settings.general.message_retention_off_desc":
    "پیام‌ها می‌مانند تا گفتگو را پاک کنید یا از آن خارج شوید",
  "settings.general.message_retention_1_desc":
    "کمترین ردپا، اگر خطر خود گوشی است",
  "settings.general.message_retention_7_desc":
    "یک هفته برای خواندن، بعد پاک می‌شوند",
  "settings.general.message_retention_30_desc":
    "گفتگوها را طولانی‌ترین مدت خواندنی نگه می‌دارد",
  "settings.general.message_retention_confirm_title":
    "پیام‌های قدیمی‌تر حذف شوند؟",
  "settings.general.message_retention_confirm_1":
    "پیام‌های قدیمی‌تر از 1 روز در اتاق‌ها، کانال‌ها، گروه‌ها و گفت‌وگوهایی که از یک کانال موقعیت شروع شده‌اند همین حالا همراه با رسانه‌هایشان از این گوشی حذف می‌شوند. سایر پیام‌های مستقیم زمان‌سنج خودشان را نگه می‌دارند. این کار برگشت‌پذیر نیست.",
  "settings.general.message_retention_confirm_7":
    "پیام‌های قدیمی‌تر از 7 روز در اتاق‌ها، کانال‌ها، گروه‌ها و گفت‌وگوهایی که از یک کانال موقعیت شروع شده‌اند همین حالا همراه با رسانه‌هایشان از این گوشی حذف می‌شوند. سایر پیام‌های مستقیم زمان‌سنج خودشان را نگه می‌دارند. این کار برگشت‌پذیر نیست.",
  "settings.general.message_retention_confirm_30":
    "پیام‌های قدیمی‌تر از 30 روز در اتاق‌ها، کانال‌ها، گروه‌ها و گفت‌وگوهایی که از یک کانال موقعیت شروع شده‌اند همین حالا همراه با رسانه‌هایشان از این گوشی حذف می‌شوند. سایر پیام‌های مستقیم زمان‌سنج خودشان را نگه می‌دارند. این کار برگشت‌پذیر نیست.",
  "settings.general.reset_desc":
    "ترجیحات را به حالت پیش‌فرض بازمی‌گرداند و هویت، پیام‌ها، مخاطبان و کیف پول شما را دست‌نخورده می‌گذارد",
  "settings.general.reset_title": "تنظیمات بازنشانی شود؟",
  "settings.general.reset_body":
    "ترجیحات به پیش‌فرض بازمی‌گردند، از جمله ظاهر، زبان، اعلان‌ها، لغو ارسال، و اتصال (دروازه، پل مش، رله‌ها). قفل Airhop، مدت نگهداری پیام‌ها و رسانه، روشن یا خاموش بودن اینترنت، Tor و پل‌هایش، و وضعیت شما همان‌طور که تنظیم کرده‌اید می‌مانند. هویت، پیام‌ها، مخاطبان و کیف پول شما دست‌نخورده می‌مانند.",
  "settings.general.reset_confirm": "بازنشانی",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "رازداری پیش‌رو",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet برای پیام‌های مستقیم همیشه روشن است",
  "settings.security.signed_packets": "بسته‌های امضاشده",
  "settings.security.signed_packets_desc": "هر بسته با Ed25519 امضا می‌شود",
  "settings.security.hide_previews": "پنهان کردن پیش‌نمایش اعلان‌ها",
  "settings.security.hide_previews_desc":
    "فرستنده و پیام را از صفحهٔ قفل دور نگه می‌دارد، چون آن صفحه بدون باز کردن قفل نشانشان می‌دهد",
  "settings.security.ring_alerts": "هشدارهای زنگ",
  "settings.security.ring_alerts_desc":
    "کلید اصلی زنگ. خاموش کردن آن هر زنگی را فوراً رد می‌کند، صرف‌نظر از اجازه‌ای که به هر مخاطب داده‌اید.",
  "settings.security.background_notice": "اعلان پس‌زمینه",
  "settings.security.background_notice_desc":
    "بی‌صدا یا پنهانش کن. هشدارهای پیام روشن می‌مانند.",
  "settings.security.no_blocked": "همتای مسدودی نیست",
  "settings.security.no_blocked_desc":
    "همتاهای مسدود نمی‌توانند به شما پیام بدهند و در زبانهٔ مش نمایان نمی‌شوند",
  "settings.security.unblock_title": "رفع مسدودی این همتا",
  "settings.security.unblock": "رفع مسدودی",
  "settings.security.unblock_peer": "رفع مسدودی {name}",
  "settings.security.unblock_body":
    "{name} دوباره می‌تواند به شما پیام بدهد و هر وقت نزدیک باشد در زبانهٔ مش نمایان می‌شود.",
  "settings.security.app_lock": "قفل کردن Airhop",
  "settings.security.app_lock_desc":
    "برای باز کردن Airhop قفل صفحهٔ گوشی‌تان (Face ID، اثر انگشت یا رمز عبور) خواسته می‌شود. اگر قفل صفحه روزی برداشته شود، این قفل به‌جای بیرون نگه داشتن شما خودش خاموش می‌شود.",
  "settings.security.app_lock_auth_prompt":
    "برای روشن کردن قفل برنامه تأیید کنید که خودتان هستید",
  "settings.security.app_lock_after": "قفل خودکار",
  "settings.security.app_lock_after_desc":
    "مدتی که Airhop می‌تواند در پس‌زمینه بماند تا دوباره بپرسد.",
  "settings.security.lock_immediately": "بی‌درنگ",
  "settings.security.lock_after_1m": "پس از 1 دقیقه",
  "settings.security.lock_after_5m": "پس از 5 دقیقه",
  "settings.security.lock_after_30m": "پس از 30 دقیقه",
  "settings.security.app_lock_no_screen_lock": "اول یک قفل صفحه تنظیم کنید",
  "settings.security.app_lock_no_screen_lock_body":
    "قفل برنامه Airhop را با قفل صفحهٔ خود گوشی باز می‌کند، و این گوشی قفلی ندارد. در تنظیمات گوشی یک رمز عبور، پین یا الگو بگذارید، سپس این را روشن کنید.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "اینترنت جایگزین",
  "settings.network.internet_desc":
    "وقتی همتاهای مش بیرون از محدوده‌اند، از راه رله‌های Nostr ادامه بده",
  "settings.network.internet_off_title": "اینترنت خاموش شود؟",
  "settings.network.internet_off_body":
    "Airhop فقط روی بلوتوث کار خواهد کرد. تماس با هر رلهٔ Nostr قطع می‌شود، و Tor و دروازهٔ اینترنت و پل مش تا روشن شدن دوبارهٔ اینترنت متوقف می‌مانند. گفتگوی بلوتوثی نزدیک به کار خود ادامه می‌دهد.",
  "settings.network.turn_off": "خاموش کن",
  "settings.network.discovery": "کشف رلهٔ جغرافیایی",
  "settings.network.discovery_desc":
    "از میان بیش از 300 رلهٔ توزیع‌شده، نزدیک‌ترین رله‌ها به یک سلول موقعیت را خودکار انتخاب کن",
  "settings.network.discovery_needs_relay": "اول یک رلهٔ دلخواه اضافه کنید",
  "settings.network.discovery_needs_relay_body":
    "کشف خودکار همان چیزی است که Airhop را به نزدیک‌ترین رله‌ها می‌رساند. خاموش کردنش تنها وقتی معنا دارد که رله‌های خودتان را پایین تعیین کرده باشید، پس اول دست‌کم یکی اضافه کنید.",
  "settings.network.custom_only_title": "فقط از رله‌های خودتان استفاده شود؟",
  "settings.network.custom_only_body":
    "کانال‌های موقعیت و پل مش دیگر نزدیک‌ترین رله‌ها را خودکار انتخاب نمی‌کنند و فقط از رله‌هایی که افزوده‌اید استفاده می‌کنند. این کار می‌تواند دسترسی را کم کند، و ممکن است دیگر کاربران bitchat را نبینید، چون آن‌ها گرد نزدیک‌ترین رله‌ها جمع می‌شوند.",
  "settings.network.custom": "رله‌های دلخواه",
  "settings.network.custom_desc":
    "برای کانال‌های موقعیت و پل مش رله‌های خودتان را اضافه کنید",
  "settings.network.dm_relays": "رله‌های پیام",
  "settings.network.dm_relays_desc":
    "پیام‌های مستقیم و کانال‌های خصوصی همیشه از این‌ها استفاده می‌کنند. رله‌های دلخواه آن‌ها را تغییر نمی‌دهند.",
  "settings.network.discovery_back_on": "کشف رلهٔ جغرافیایی دوباره روشن شد",
  "settings.network.discovery_back_on_body":
    "آن آخرین رلهٔ دلخواه شما بود. کانال‌های موقعیت جایی برای انتشار لازم دارند، پس Airhop دوباره نزدیک‌ترین رله‌ها را خودکار انتخاب می‌کند.",
  "settings.network.add_relay": "افزودن رله",
  "settings.network.remove_relay": "حذف {url}",
  "settings.network.add_short": "افزودن",
  "settings.network.relay_duplicate": "آن رله از پیش در فهرست شماست.",
  "settings.network.relay_invalid":
    "یک میزبان رلهٔ معتبر وارد کنید، مثلاً relay.example.com. درگاه تنها وقتی لازم است که رله از مقدار پیش‌فرض استفاده نکند. نشانی‌های IP و نام‌های محلی مجاز نیستند.",
  "settings.network.lan": "شبکه محلی",
  "settings.network.lan_desc":
    "به افرادی که روی همان Wi-Fi هستند برسید، حتی بین iPhone و Android. دستگاه‌های دیگر شبکه می‌توانند ببینند که Airhop را اجرا می‌کنید.",
  "settings.network.lan_searching": "هیچ دستگاه Airhop روی این شبکه نیست",
  "settings.network.lan_active": "در این شبکه متصل است",
  "settings.network.lan_unavailable": "به هیچ شبکهٔ Wi-Fi وصل نیستید",
  "settings.network.lan_permission":
    "دسترسی به شبکه محلی برای Airhop خاموش است",
  "settings.network.lan_unsupported": "روی این دستگاه در دسترس نیست",
  "settings.network.lan_foreground":
    "وقتی Airhop در پس‌زمینه باشد متوقف می‌شود. بلوتوث همچنان کار می‌کند.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "انتقال سریع‌تر عکس‌ها و فایل‌ها بین دو گوشی هم‌پلتفرم. بلوتوث در هر صورت همه‌چیز را منتقل می‌کند.",
  "settings.network.wifi_unstable":
    "متوقف شد. مدام Wi-Fi این گوشی را مختل می‌کرد. برای تلاش دوباره خاموش و روشن کنید.",
  "settings.network.wifi_pair": "جفت‌شدن",
  "settings.network.wifi_paired": "دستگاه‌های جفت‌شده",
  "settings.network.wifi_pair_find": "یافتن یک دستگاه",
  "settings.network.wifi_pair_find_desc":
    "دنبال iPhone نزدیکی بگردید که خود را نشان می‌دهد. هر دو گوشی به iOS 26 یا بالاتر نیاز دارند.",
  "settings.network.wifi_pair_show": "نمایش این iPhone",
  "settings.network.wifi_pair_show_desc":
    "بگذارید یک iPhone نزدیک این یکی را پیدا کند. یکی می‌گردد و دیگری خود را نشان می‌دهد، هم‌زمان.",
  "settings.network.wifi_pair_find_action": "یک iPhone نزدیک انتخاب کنید",
  "settings.network.wifi_pair_show_action": "این iPhone را قابل کشف کنید",
  "settings.network.wifi_pair_unavailable":
    "Wi-Fi Aware در حال حاضر در دسترس نیست",
  "settings.network.wifi_pair_forget":
    "یک جفت‌شدن را در برنامهٔ تنظیمات حذف کنید",
  "settings.network.bitchat": "سازگاری با bitchat",
  "settings.network.bitchat_desc":
    "همان مش BLE که bitchat دارد، با هم‌کارکردی کامل. این همیشه روشن است و نمی‌توان خاموشش کرد.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "اجرا در پس‌زمینه",
  "settings.conn.background_desc": "مش را وقتی Airhop بسته است روشن نگه دار",
  "settings.conn.background_on_title": "مش روشن بماند؟",
  "settings.conn.background_on_body":
    "Airhop حتی وقتی بسته است بازپخش و دریافت را ادامه می‌دهد، پس در نبودتان پیام‌ها می‌رسند. Android در این مدت یک اعلان پایدار نشان می‌دهد.",
  "settings.conn.background_off_title": "با بسته شدن Airhop مش هم متوقف شود؟",
  "settings.conn.background_off_body":
    "پیام‌ها فقط وقتی می‌رسند که Airhop باز باشد، و این گوشی بازپخش برای اطرافیان را متوقف می‌کند. اعلان پایدار از میان می‌رود.",
  "settings.conn.autostart": "شروع خودکار",
  "settings.conn.autostart_desc":
    "شبکه را پس از راه‌اندازی مجدد گوشی از نو شروع می‌کند",
  "settings.conn.autostart_on_title": "Airhop پس از راه‌اندازی مجدد شروع شود؟",
  "settings.conn.autostart_on_body":
    "Airhop خودش شروع می‌شود و در راه‌اندازی مجدد بعدی گوشی‌تان دوباره به شبکه می‌پیوندد، بدون هیچ اعلانی تا زمانی که این کار را انجام دهد. برخی سازندگان گوشی این کار را مسدود می‌کنند مگر آنکه آن را در تنظیمات باتری خودشان هم مجاز کنید.",
  "settings.conn.autostart_off_title": "شروع پس از راه‌اندازی مجدد متوقف شود؟",
  "settings.conn.autostart_off_body":
    "Airhop پس از راه‌اندازی مجدد گوشی‌تان بسته می‌ماند، تا زمانی که خودتان آن را باز کنید.",
  "settings.conn.live_voice": "صدای زنده",
  "settings.conn.live_voice_desc": "مانند بی‌سیم با آدم‌های نزدیک حرف بزنید",
  "settings.conn.live_voice_on_title": "صدای زنده روشن شود؟",
  "settings.conn.live_voice_on_body":
    "با نگه داشتن میکروفون، صدای شما همان‌طور که حرف می‌زنید به همهٔ کسانی که در محدودهٔ بلوتوث‌اند می‌رسد، و صدای آن‌ها هم روی گوشی شما پخش می‌شود. وقتی رهایش کنید، همان صدا به‌صورت پیام صوتی هم فرستاده می‌شود.",
  "settings.conn.live_voice_off_title": "صدای زنده خاموش شود؟",
  "settings.conn.live_voice_off_body":
    "نگه داشتن میکروفون به جایش یک پیام صوتی ضبط می‌کند. با رها کردن فرستاده می‌شود، و تا کسی پخشش نکند نمی‌شنود.",
  "settings.conn.live_video": "ویدیوی زنده",
  "settings.conn.live_video_desc":
    "دوربینت را برای افراد نزدیک پخش کن و پخش آن‌ها را ببین",
  "settings.conn.live_video_on_title": "ویدیوی زنده روشن شود؟",
  "settings.conn.live_video_on_body":
    "می‌توانید با دوربین برای کسانی که در محدودهٔ بلوتوث‌اند پخش زنده کنید، و پخش‌های آن‌ها در گفتگوهایتان نمایش داده و روی این گوشی ضبط می‌شود.",
  "settings.conn.live_video_off_title": "ویدیوی زنده خاموش شود؟",
  "settings.conn.live_video_off_body":
    "دیگر نمی‌توانید پخش زنده کنید، و پخش‌های دیگران نه نمایش داده می‌شود و نه ضبط. پخش کوتاه همچنان به‌صورت یک ویدیوی معمولی می‌رسد.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "مسیردهی Tor",
  "settings.conn.tor_desc":
    "برای حریم خصوصی بیشتر، ترافیک Nostr را از Tor بفرست",
  "settings.conn.tor_on_title": "ترافیک Nostr از Tor برود؟",
  "settings.conn.tor_on_body":
    "رله‌ها دیگر نشانی IP شما را نمی‌بینند. اتصال بیشتر طول می‌کشد و پیام‌ها کندتر می‌رسند. بلوتوث بی‌تأثیر می‌ماند.",
  "settings.conn.tor_off_title": "مسیردهی Tor خاموش شود؟",
  "settings.conn.tor_off_body":
    "ترافیک Nostr به اتصال معمولی شما بازمی‌گردد، پس رله‌ها دوباره نشانی IP شما را می‌بینند. در هر حال بلوتوث بی‌تأثیر است.",
  "settings.conn.tor_unavailable": "مسیردهی Tor در این نسخه در دسترس نیست.",
  "settings.conn.tor_timeout":
    "Tor هنوز متصل نشده است. روشن می‌ماند و تلاش را ادامه می‌دهد؛ زبانهٔ مش خواهد گفت کِی مسیردهی برقرار شده، یا اینکه این شبکه جلویش را گرفته است.",
  "settings.conn.tor_failed": "Tor شروع نشد. کمی بعد دوباره تلاش کنید.",
  "settings.conn.tor_bad_bridges":
    "Tor نتوانست از این خط‌های پل استفاده کند. آن‌ها را بررسی کنید، یا اتصال دیگری انتخاب کنید.",
  "settings.conn.tor_port_busy":
    "برنامهٔ دیگری از درگاهی که Tor لازم دارد استفاده می‌کند، اغلب برنامه‌ای دیگر که Tor را اجرا می‌کند. آن را ببندید، سپس دوباره تلاش کنید.",
  "settings.tor.status": "وضعیت Tor",
  "settings.tor.connection": "اتصال",
  "settings.tor.mode_off": "مستقیم",
  "settings.tor.mode_off_desc":
    "مستقیم به Tor وصل می‌شود. سریع‌ترین، اما هر کسی که این شبکه را می‌بیند متوجه می‌شود از Tor استفاده می‌کنید.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "پنهان می‌کند که از Tor استفاده می‌کنید و جایی که پل‌ها مسدودند هم کار می‌کند. کندترین در اتصال.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "پنهان می‌کند که از Tor استفاده می‌کنید. سریع‌تر از Snowflake، اما این پل‌ها عمومی‌اند و برخی شبکه‌ها آنها را مسدود می‌کنند.",
  "settings.tor.mode_custom": "پل‌های دلخواه",
  "settings.tor.mode_custom_desc":
    "از خطوط پل obfs4 یا WebTunnel از bridges.torproject.org استفاده کنید. وقتی بقیه کار نکردند این را امتحان کنید.",
  "settings.tor.custom_placeholder": "در هر خط یک خط پل را بچسبانید",
  "settings.tor.custom_apply_hint": "برای اتصال، بیرون کادر را لمس کنید.",
  "settings.tor.custom_empty": "ابتدا دست‌کم یک خط پل اضافه کنید.",
  "settings.tor.recovered":
    "Tor بار قبل راه‌اندازی‌اش را کامل نکرد، پس ترافیک اینترنت متوقف است. دوباره تلاش کنید، یا Tor را خاموش کنید تا بدون آن برخط شوید.",
  "settings.tor.retry": "دوباره تلاش کنید",
  "settings.conn.mint_clearnet": "اجازه به ترافیک ضراب‌خانه روی شبکهٔ باز",
  "settings.conn.mint_clearnet_desc":
    "Tor روی iOS تنها Nostr را پوشش می‌دهد. برای مسدود کردن درخواست‌های ضراب‌خانه خاموش بگذارید؛ در هر حال ecash روی مش کار می‌کند.",
  "settings.conn.gateway": "دروازهٔ اینترنت",
  "settings.conn.gateway_desc":
    "اتصال خود را به گوشی برون‌خطی نزدیک قرض بدهید تا آن هم بتواند به کانال‌های موقعیت برسد",
  "settings.conn.gateway_on_title": "دروازهٔ اینترنت روشن شود؟",
  "settings.conn.gateway_on_body":
    "گوشی‌های نزدیک که اتصال خودشان را ندارند، پیام‌های کانال موقعیت را از راه شما می‌فرستند و می‌گیرند. این کار از دادهٔ همراه و باتری شما مصرف می‌کند. این پیام‌ها پست‌های عمومی‌اند که نویسندگانشان امضا کرده‌اند، پس آنچه را می‌گذرد می‌توانید بخوانید اما نمی‌توانید تغییر دهید.",
  "settings.conn.gateway_off_title": "دروازهٔ اینترنت خاموش شود؟",
  "settings.conn.gateway_off_body":
    "گوشی‌های برون‌خط نزدیک دیگر از راه شما به کانال‌های موقعیت نمی‌رسند. پیام‌های خودتان بی‌تأثیر می‌مانند.",
  "settings.conn.bridge": "پل مش",
  "settings.conn.bridge_desc":
    "گفتگوی عمومی #bluetooth این منطقه را از راه اینترنت به جمع بلوتوثی دیگری بیرون از محدوده پیوند بده",
  "settings.conn.bridge_on_title": "پل مش روشن شود؟",
  "settings.conn.bridge_on_body":
    "پیام‌های عمومی #bluetooth شما از راه اینترنت در محلهٔ شما منتشر می‌شوند، تا کسانی بیرون از محدودهٔ بلوتوث هم بتوانند بخوانند. گوشی شما پیام‌های پل‌خوردهٔ گوشی‌های نزدیک را هم با دادهٔ شما می‌رساند. پیام‌های خصوصی هرگز از پل نمی‌گذرند، و «فقط نزدیک» هر پیام مشخصی را محلی نگه می‌دارد.",
  "settings.conn.bridge_off_title": "پل مش خاموش شود؟",
  "settings.conn.bridge_off_body":
    "پیام‌های عمومی #bluetooth شما دوباره در محدودهٔ بلوتوث می‌مانند، و گوشی شما دیگر پیام‌های پل‌خورده را برای دیگران نمی‌رساند. پیام‌هایی که یک پل نزدیک از راه بلوتوث می‌آورد همچنان اینجا نشان داده می‌شوند.",
  "settings.conn.bridge_needs_location": "پل مش به موقعیت مکانی نیاز دارد",
  "settings.conn.bridge_needs_location_desc":
    "محلهٔ شما را از روی یک تثبیت موقعیت پیدا می‌کند. برای آغاز پل‌زدن به موقعیت مکانی اجازه بدهید.",
  "settings.conn.grant_location": "اجازهٔ موقعیت مکانی",
  "settings.conn.grant_short": "اجازه بده",
  "settings.conn.internet_off": "اینترنت خاموش است",
  "settings.conn.internet_off_desc":
    "Tor و پل و دروازه همگی از اینترنت استفاده می‌کنند. برای به کار بردنشان، اینترنت جایگزین را زیر بخش شبکه روشن کنید.",
  "settings.conn.turn_on": "روشن کن",
  "settings.conn.turn_off": "خاموش کن",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "ترافیک مش",
  "settings.storage.storage_usage": "مصرف حافظه",
  "settings.storage.storage_usage_desc": "پیام‌ها، ecash و پیوست‌های ذخیره‌شده",
  "settings.storage.session_usage":
    "این نشست · {sent} ارسال، {received} دریافت",
  "settings.storage.cache": "حافظهٔ نهان",
  "settings.storage.cache_desc": "{size} پیوست",
  "settings.storage.clear_cache": "پاک کردن حافظهٔ نهان پیوست‌ها",
  "settings.storage.clear": "پاک کن",
  "settings.storage.clear_title": "رسانهٔ ذخیره‌شده پاک شود؟",
  "settings.storage.clear_body":
    "عکس‌ها، ویدیوها، پیام‌های صوتی و فایل‌ها از این دستگاه برداشته می‌شوند، چه فرستاده چه دریافت‌شده. دیگر نمی‌شود دوباره دانلودشان کرد: حباب‌هایشان همین را می‌گویند، و می‌توانید از فرستنده بخواهید دوباره بفرستد. پیام‌ها و کیف پول دست‌نخورده می‌مانند.",
  "settings.storage.cleared": "حافظهٔ نهان پاک شد",
  "settings.storage.freed": "{size} آزاد شد.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "بلوتوث",
  "settings.permissions.bluetooth_desc":
    "دستگاه‌های نزدیک را پیدا می‌کند و پیام‌ها را میانشان جابه‌جا می‌کند. بدون آن، مش نمی‌تواند کار کند.",
  "settings.permissions.location": "موقعیت مکانی",
  "settings.permissions.location_desc":
    "کانال‌های منطقهٔ نزدیک را باز می‌کند. بدون آن، آن کانال‌ها بسته می‌مانند و مش بلوتوثی مثل همیشه کار می‌کند.",
  "settings.permissions.notifications": "اعلان‌ها",
  "settings.permissions.notifications_desc":
    "وقتی Airhop روی صفحه نیست از پیام‌های تازه باخبر شوید. بدون آن، تنها وقتی Airhop را باز کنید آن‌ها را می‌بینید.",
  "settings.permissions.camera": "دوربین",
  "settings.permissions.camera_desc":
    "کدهای QR را بپویید و برای فرستادن عکس یا ویدیو بگیرید. بدون آن هم می‌توانید رسانه را از گالری خود هم‌رسانی کنید.",
  "settings.permissions.photos": "عکس‌ها",
  "settings.permissions.photos_desc":
    "از گالری خود عکس بفرستید و رسانهٔ دریافتی را ذخیره کنید. بدون آن هم می‌توانید با دوربین عکس تازه بگیرید و بفرستید.",
  "settings.permissions.microphone": "میکروفون",
  "settings.permissions.microphone_desc":
    "پیام صوتی ضبط و ارسال کنید یا صدای زنده به کار ببرید. بدون آن، پیام صوتی و صدای زنده کار نمی‌کنند.",
  "settings.permissions.allow": "اجازه دادن به این دسترسی",
  "settings.permissions.open_settings":
    "برای تغییر این دسترسی، تنظیمات سیستم را باز کنید",
  "settings.permissions.system": "سیستم",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "پیوندهای بلوتوث",
  "settings.diag.ble_links_desc":
    "دستگاه‌هایی که این گوشی مستقیم به آن‌ها وصل است",
  "settings.diag.lan": "شبکه محلی",
  "settings.diag.lan_desc": "گوشی‌های روی یک شبکه Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "گوشی به گوشی بدون روتر",
  "settings.diag.wifi_active": "در حال اجرا",
  "settings.diag.wifi_unsupported": "روی این دستگاه پشتیبانی نمی‌شود",
  "settings.diag.wifi_permission": "به سبب یک دسترسی مسدود است",
  "settings.diag.wifi_unavailable": "همین حالا در دسترس نیست",
  "settings.diag.wifi_unpaired": "چیزی جفت نشده",
  "settings.diag.wifi_unknown": "در انتظار رادیو",
  "settings.diag.relays": "رله‌های Nostr",
  "settings.diag.relays_desc":
    "برای کانال‌های موقعیت و دسترسی از راه اینترنت به کار می‌روند",
  "settings.diag.connected": "متصل",
  "settings.diag.disconnected": "متصل نیست",
  "settings.diag.peer_direct": "پیوند مستقیم",
  "settings.diag.peer_relayed": "از راه دستگاهی دیگر شنیده شد",
  "settings.diag.peer_relay_direct": "گرهٔ بازپخش · پیوند مستقیم",
  "settings.diag.peer_relay_relayed":
    "گرهٔ بازپخش · از راه دستگاهی دیگر شنیده شد",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "خوانشی از سیگنال نیست",
  "settings.diag.no_peers": "کسی در محدوده نیست",
  "settings.diag.gcs_size": "اندازهٔ صافی",
  "settings.diag.gcs_size_desc":
    "بزرگ‌ترین صافی همگام‌سازی که روی آنتن رفته است",
  "settings.diag.fpr": "نرخ مثبت کاذب",
  "settings.diag.fpr_desc":
    "هر چند وقت یک بار صافی بسته‌ای را که نداریم موجود اعلام می‌کند",
  "settings.diag.footnote":
    "اینجا چیزی قابل تغییر نیست. این مقادیر ثابت‌اند تا Airhop با bitchat سازگار بماند.",
  "settings.diag.share": "هم‌رسانی عیب‌یابی",
  "settings.diag.share_desc":
    "وضعیت انتقال و تنظیمات برای گزارش خطا. هرگز پیام، نام یا کلید نه.",
  "settings.diag.share_fallback":
    "اشتراک‌گذاری باز نشد. گزارش به‌جای آن کپی شد.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "ظاهر روی {value} تنظیم شود",
  "settings.theme.light": "روشن",
  "settings.theme.light_desc": "همیشه از پالت روشن استفاده کن",
  "settings.theme.dark": "تیره",
  "settings.theme.dark_desc": "همیشه از پالت تیره استفاده کن",
  "settings.font.set_a11y": "قلم تک‌عرض روی {value} تنظیم شود",
  "settings.font.system": "سیستم",
  "settings.font.system_desc":
    "از قلم تک‌عرض پیش‌فرض دستگاه شما استفاده می‌کند",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "امروزی و خوانا",
  "settings.language.en": "انگلیسی",
  "settings.language.am": "امهری",
  "settings.language.ar": "عربی",
  "settings.language.bn": "بنگالی",
  "settings.language.my": "برمه‌ای",
  "settings.language.zh_hans": "چینی (ساده‌شده)",
  "settings.language.zh_hant": "چینی (سنتی)",
  "settings.language.nl": "هلندی",
  "settings.language.fil": "فیلیپینی",
  "settings.language.fr": "فرانسوی",
  "settings.language.ka": "گرجی",
  "settings.language.de": "آلمانی",
  "settings.language.hi": "هندی",
  "settings.language.id": "اندونزیایی",
  "settings.language.it": "ایتالیایی",
  "settings.language.ja": "ژاپنی",
  "settings.language.ko": "کره‌ای",
  "settings.language.mg": "مالاگاسی",
  "settings.language.ms": "مالایی",
  "settings.language.ne": "نپالی",
  "settings.language.fa": "فارسی",
  "settings.language.pl": "لهستانی",
  "settings.language.pt_br": "پرتغالی (برزیل)",
  "settings.language.pt_pt": "پرتغالی (پرتغال)",
  "settings.language.pa": "پنجابی",
  "settings.language.ru": "روسی",
  "settings.language.es": "اسپانیایی",
  "settings.language.sw": "سواحیلی",
  "settings.language.sv": "سوئدی",
  "settings.language.ta": "تامیلی",
  "settings.language.th": "تایلندی",
  "settings.language.tr": "ترکی",
  "settings.language.uk": "اوکراینی",
  "settings.language.ur": "اردو",
  "settings.language.vi": "ویتنامی",
  "settings.language.pseudo": "زبان آزمایشی",
  "settings.language.soon": "به‌زودی",
  "settings.language.soon_a11y": "{value}، به‌زودی",
  "settings.language.set_a11y": "زبان روی {value} تنظیم شود",
  "settings.language.pending": "در باز شدن بعدی",
  "settings.language.pending_a11y":
    "{value}، دفعهٔ بعد که Airhop را باز کنید اعمال می‌شود",
  "settings.language.phone": "زبان گوشی",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "اکنون باز کنید",
  "settings.language.rtl_title": "برای پایان کار Airhop را دوباره باز کنید",
  "settings.language.rtl_body":
    "جابه‌جایی به {value} جهت خواندن را تغییر می‌دهد، و Airhop تنها هنگام راه‌اندازی می‌تواند جهت را عوض کند. برای پایان جابه‌جایی آن را ببندید و دوباره باز کنید. چیزی از دست نمی‌رود، و تا آن وقت مش شما متصل می‌ماند.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "برخط",
  "settings.status.online_desc": "قابل کشف، در حال پخش و پویش",
  "settings.status.away": "دور",
  "settings.status.away_desc": "مش متوقف، نه پویش نه پخش",
  "settings.status.invisible": "نامرئی",
  "settings.status.invisible_desc":
    "روی بلوتوث اعلام نمی‌شود، ولی گوشی‌هایی که این گوشی از راه بلوتوث یا Wi-Fi به آن‌ها وصل است همچنان شما را می‌بینند",
  "settings.status.title": "وضعیت",
  "settings.status.set_a11y": "وضعیت روی {value} تنظیم شود",
  "settings.status.edit": "ویرایش وضعیت",
  "settings.status.desc": "انتخاب کنید روی مش چقدر پیدا باشید.",
  "settings.transfer.identity": "هویت و کلیدها",
  "settings.transfer.identity_desc": "شناسهٔ همتا، نام کاربری و مخاطبان شما",
  "settings.transfer.chats": "گفتگوها و تاریخچه",
  "settings.transfer.chats_desc":
    "گفتگوها، گروه‌ها و کانال‌هایی که به آن‌ها پیوسته‌اید",
  "settings.transfer.chats_without": "اتاق‌ها و گروه‌هایتان، بدون پیام‌هایشان",
  "settings.transfer.wallet": "موجودی کیف پول",
  "settings.transfer.wallet_desc": "Ecash و تاریخچهٔ تراکنش‌ها",
  "settings.transfer.title": "انتقال به گوشی تازه",
  "settings.transfer.desc":
    "هویت، گفتگوها و کیف پول خود را به دستگاهی دیگر ببرید",
  "settings.transfer.intro":
    "روی گوشی تازه، Airhop را باز کنید و «انتقال از گوشی دیگر» را بزنید. هر دو گوشی باید روی یک Wi-Fi یا یک هات‌اسپات باشند، نه اینترنت.",
  "settings.transfer.erase_note":
    "وقتی همه چیز به گوشی تازه رسید، این گوشی پاک می‌شود. عکس‌ها و فایل‌ها منتقل نمی‌شوند.",
  "settings.transfer.auth_prompt":
    "برای انتقال هویت‌تان تأیید کنید که خودتان هستید",
  "settings.transfer.scan_title": "کد روی گوشی تازه‌تان را اسکن کنید",
  "settings.transfer.aim": "دوربین را رو به کد روی گوشی تازه‌تان بگیرید",
  "settings.transfer.wrong_code":
    "این کد یک مخاطب است. کد روی گوشی تازه‌تان را اسکن کنید.",
  "settings.transfer.camera_off_body":
    "برای اسکن کد روی گوشی تازه‌تان، دسترسی دوربین را در تنظیمات روشن کنید.",
  "settings.transfer.confirm_title": "انتقال به این گوشی؟",
  "settings.transfer.verify_body":
    "گوشی تازه‌تان باید همین واژه‌ها را نشان دهد. همه چیز اینجا به آن منتقل می‌شود، سپس این گوشی پاک می‌شود.",
  "settings.transfer.confirm_cta": "انتقال",
  "settings.transfer.waiting_confirm": "روی گوشی تازه‌تان تأیید کنید",
  "settings.transfer.connecting": "در حال اتصال به گوشی تازه‌تان",
  "settings.transfer.connecting_hint":
    "اگر این گوشی برای یافتن دستگاه‌های شبکهٔ محلی اجازه خواست، اجازه دهید.",
  "settings.transfer.sending": "در حال انتقال {percent}%",
  "settings.transfer.keep_open": "تا پایان کار، هر دو گوشی را باز نگه دارید.",
  "settings.transfer.finishing": "در حال پایان کار روی گوشی تازه‌تان",
  "settings.transfer.erasing": "در حال پاک کردن این گوشی",
  "settings.transfer.done_title": "منتقل شد",
  "settings.transfer.done_body":
    "هویت شما اکنون روی گوشی تازه‌تان است و این گوشی پاک شده است.",
  "settings.transfer.failed_title": "انتقال کامل نشد",
  "settings.transfer.failed_unreachable":
    "به گوشی تازه‌تان دسترسی پیدا نشد. هر دو گوشی را به یک Wi-Fi وصل کنید، یا هات‌اسپات یکی را روشن کنید و با دیگری به آن بپیوندید.",
  "settings.transfer.failed_permission":
    "Airhop برای رسیدن به گوشی تازه‌تان به دسترسی شبکهٔ محلی نیاز دارد. آن را در تنظیمات مجاز کنید و دوباره امتحان کنید.",
  "settings.transfer.failed_wrong_phone":
    "گوشی‌ای که پاسخ داد همان گوشی‌ای نیست که کدش را اسکن کردید.",
  "settings.transfer.failed_incompatible":
    "گوشی تازه‌تان نسخهٔ قدیمی‌تری از Airhop دارد. آن را به‌روز کنید و دوباره امتحان کنید.",
  "settings.transfer.failed_canceled": "انتقال روی گوشی تازه‌تان لغو شد.",
  "settings.transfer.failed_storage":
    "گوشی تازه‌تان نتوانست همه چیز را ذخیره کند.",
  "settings.transfer.failed_interrupted": "اتصال پیش از ارسال همه چیز قطع شد.",
  "settings.transfer.unchanged":
    "چیزی منتقل نشد و این گوشی مثل قبل کار می‌کند.",
  "settings.transfer.unconfirmed_title": "انتقال کامل شد؟",
  "settings.transfer.unconfirmed_body":
    "ارتباط این گوشی با گوشی تازه‌تان پیش از تأیید قطع شد. اگر گوشی تازه‌تان نام شما را نشان می‌دهد، این گوشی را پاک کنید. اگر نه، با همین گوشی ادامه دهید و دوباره امتحان کنید.",
  "settings.transfer.erase_cta": "پاک کردن این گوشی",
  "settings.transfer.keep_cta": "ادامه با همین گوشی",
  "settings.qr.permission_label": "دسترسی عکس",
  "settings.qr.permission_purpose": "ذخیرهٔ کد QR شما",
  "settings.qr.saved": "ذخیره شد",
  "settings.qr.saved_body": "کد QR در گالری عکس شما ذخیره شد.",
  "settings.qr.save_failed": "ذخیره نشد",
  "settings.qr.save_failed_body": "کد QR ذخیره نشد. دوباره تلاش کنید.",
  "settings.qr.share_message": "من را در Airhop اضافه کنید",
  "settings.qr.share_body":
    "من را در Airhop اضافه کنید — پیام‌رسان مش خصوصی با اولویت برون‌خط.",
  "settings.qr.show_short": "نمایش QR",
  "settings.qr.title": "کد QR شما",
  "settings.qr.note":
    "این کلیدهای عمومی شما را در بر دارد، که به دیگران اجازه می‌دهد از هر جایی به شما پیام بدهند. تنها با کسانی که به آن‌ها اعتماد دارید هم‌رسانی کنید. تا وقتی هویت خود را پاک نکنید تغییر نمی‌کند.",
  "settings.qr.code_label": "کد مخاطب",
  "settings.qr.copy_code": "کپی کد مخاطب",
  "settings.qr.share": "هم‌رسانی کد QR",
  "settings.qr.share_short": "هم‌رسانی QR",
  "settings.qr.download": "دانلود کد QR",
  "settings.qr.download_short": "دانلود QR",
  "settings.qr.show": "نمایش کد QR",
  "settings.wipe.trigger": "اجرای پاک‌سازی اضطراری",
  "settings.wipe.trigger_desc":
    "برای پاک کردن بی‌درنگ و بدون تأیید، سه بار بزنید",
  "settings.wipe.title": "پاک‌سازی اضطراری",
  "settings.wipe.now": "همین حالا پاک کن",
  "settings.wipe.desc": "بی‌درنگ همهٔ کلیدها، پیام‌ها و ecash را نابود می‌کند",
  "settings.wipe.body":
    "این کار بی‌درنگ همهٔ کلیدها، پیام‌ها و ecash شما را نابود می‌کند. این کار برگشت‌پذیر نیست. عکس‌هایی که در گالری ذخیره کرده‌اید همان‌جا می‌مانند.",
  "settings.wipe.in_progress": "در حال پاک کردن",
  "settings.wipe.in_progress_body":
    "کلیدها، پیام‌ها و فایل‌های شما نابود می‌شوند. چند ثانیه طول می‌کشد، و اگر برنامه بسته شود خودش تا پایان می‌رود.",
  "settings.wipe.keys_failed": "کلیدها نابود نشدند",
  "settings.wipe.keys_failed_body":
    "پیام‌ها، مخاطبان و کیف پول شما رفته‌اند، اما دستگاه از رها کردن کلیدهای شما سر باز زد. قفل دستگاه را باز کنید، سپس Airhop را دوباره باز کنید تا پاک‌سازی تمام شود.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "تماس با ما",
  "settings.help.contact_a11y": "ایمیل به {address}",
  "settings.help.bug": "گزارش اشکال",
  "settings.help.bug_desc": "باز کردن یک issue در GitHub",
  "settings.help.bug_a11y": "گزارش اشکال در GitHub",
  "settings.help.faq": "پرسش‌های پرتکرار",
  "settings.help.faq_desc": "پاسخ پرسش‌های رایج",
  "settings.help.faq_a11y": "باز کردن پرسش‌های پرتکرار",
  "settings.help.terms_desc": "Airhop چگونه می‌تواند به کار رود",
  "settings.help.terms_a11y": "باز کردن شرایط استفاده از خدمات",
  "settings.help.privacy_desc": "آنچه ما جمع نمی‌کنیم",
  "settings.help.privacy_a11y": "باز کردن سیاست حریم خصوصی",

  // ---- Settings: support ----
  "settings.support.card": "کارت یا UPI",
  "settings.support.card_desc": "بانکداری اینترنتی و کیف پول‌ها، در سراسر جهان",
  "settings.support.card_a11y":
    "پشتیبانی با کارت، UPI، بانکداری اینترنتی یا کیف پول",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "ماهانه یا یک‌باره، بدون کارمزد سکو",
  "settings.support.sponsors_a11y": "پشتیبانی از راه GitHub Sponsors",
  "settings.support.note":
    "من Airhop را در وقت آزادم می‌سازم. نه سرمایه‌گذاری در کار است نه تبلیغاتی. اگر برایتان مفید است، یک کمک مالی راه درازی در ادامه دادن توسعه می‌رود. در هر حال همهٔ قابلیت‌ها رایگان می‌مانند.",

  // ---- Settings: about and version ----
  "settings.about.version": "نسخه",
  "settings.about.version_desc": "انتشار کنونی",
  "settings.about.version_a11y": "دیدن نسخه و بررسی به‌روزرسانی",
  "settings.about.release_notes": "یادداشت‌های انتشار",
  "settings.about.release_notes_desc": "تازه‌های آخرین انتشار",
  "settings.about.release_notes_a11y":
    "باز کردن یادداشت‌های آخرین انتشار در GitHub",
  "settings.about.source": "کد منبع",
  "settings.about.source_a11y": "باز کردن کد منبع در GitHub",
  "settings.about.licenses": "پروانه‌های متن‌باز",
  "settings.about.open_repo": "باز کردن مخزن {name}",
  "settings.about.licenses_desc": "بسته‌های متن‌باز شخص ثالث",
  "settings.about.licenses_a11y": "دیدن پروانه‌های شخص ثالث",
  "settings.version.codename": "نام رمز",
  "settings.version.checking": "در حال بررسی",
  "settings.version.check": "بررسی به‌روزرسانی",
  "settings.version.checking_title": "در حال بررسی به‌روزرسانی",
  "settings.version.up_to_date": "شما آخرین نسخه را دارید.",
  "settings.version.release_notes": "دیدن یادداشت‌های انتشار",
  "settings.version.credit": "ساخته‌شده با {heart} توسط {author}",
  "settings.version.heart_a11y": "عشق",
  "settings.version.number": "نسخهٔ {version}",
  "settings.version.update_to": "به‌روزرسانی به {version}",
  "settings.version.update_to_a11y": "به‌روزرسانی به نسخهٔ {version}",
  "settings.version.released_under": "منتشرشده تحت {license}",
  "settings.version.notes_a11y": "دیدن یادداشت‌های انتشار نسخهٔ {version}",
  "settings.version.tor_paused":
    "تا وقتی Tor روشن است بررسی به‌روزرسانی متوقف می‌ماند، تا نشانی IP شما درز نکند. صفحهٔ انتشارها را در مرورگر ببینید.",
  "settings.version.internet_off":
    "تا وقتی اینترنت خاموش است، به‌روزرسانی‌ها متوقف‌اند. {setting} را در تنظیمات روشن کنید.",
  "settings.version.check_failed":
    "به‌روزرسانی بررسی نشد. اتصال خود را وارسی کنید و دوباره تلاش کنید.",
  "settings.version.downloading": "در حال دانلود {percent}%",
  "settings.version.install": "نصب",
  "settings.version.download_failed":
    "دانلود ناموفق بود. اتصال خود را بررسی کنید و دوباره تلاش کنید.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} برابر {size} است، بیش از حد {cap}.",
  "transfer.failed.malformed":
    "یک پیوست آسیب‌دیده رسید و باز نشد. از آن‌ها بخواهید دوباره بفرستند.",
  "transfer.failed.unsupported_type":
    "یک پیوست با قالبی رسید که این برنامه نمی‌تواند بازش کند.",
  "transfer.failed.type_mismatch":
    "یک پیوست رد شد: محتوایش با نوع فایلی که ادعا کرده بود نمی‌خواند.",
  "transfer.failed.storage":
    "یک پیوست رسید اما ذخیره نشد. فضای خالی خود را بررسی کنید.",
  "transfer.badge.waiting": "در انتظار · {name}",
  "transfer.badge.sending": "در حال فرستادن {name}",
  "transfer.badge.receiving": "در حال دریافت {name}",
  "transfer.kind.photo": "عکس",
  "transfer.kind.video": "ویدیو",
  "transfer.kind.voice": "پیام صوتی",
  "transfer.this.photo": "این عکس",
  "transfer.this.video": "این ویدیو",
  "transfer.this.voice": "این پیام صوتی",
  "transfer.this.file": "این فایل",
  "transfer.kind.document": "سند",
  "transfer.kind.voice_preview": "پیام صوتی",
  "transfer.kind.photo_preview": "عکس",
  "transfer.kind.video_preview": "ویدیو",
  "transfer.kind.document_preview": "سند",

  // ---- System notifications ----
  "notif.channel.messages": "پیام‌ها",
  "notif.channel.nearby": "همتاهای نزدیک",
  "notif.channel.nearby_desc":
    "هر از گاهی وقتی مش کسانی را در محدودهٔ بلوتوث پیدا می‌کند خبر می‌دهد.",
  "notif.channel.ring": "زنگ",
  "notif.channel.ring_desc":
    "هشدار از مخاطبانی که اجازهٔ زنگ زدن به آن‌ها داده‌اید.",
  "notif.nearby.body": "همین حالا در محدودهٔ بلوتوث. برای باز کردن مش بزنید.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "کسی",
  "notif.notice_urgent": "اطلاعیهٔ فوری · {content}",
  "notif.notice": "اطلاعیه · {content}",
  "notif.incoming_file": "فایل ورودی",
  "notif.preview.photo": "📷 عکس",
  "notif.preview.voice": "🎤 پیام صوتی",
  "notif.preview.video": "🎥 ویدیو",
  "notif.preview.document": "📄 سند",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "پیام تازه",
  "notif.hidden.channel": "فعالیت تازه",
  "notif.hidden.mention": "از شما نام برده شد",
  "notif.mention.title": "{sender} از شما نام برد",
  "notif.ring.hidden": "زنگ",
  "notif.ring.title": "{sender} برای شما زنگ می‌زند",
  "notif.ring.body": "پیام‌هایتان را بررسی کنید",
  "notif.action.reply": "پاسخ",
  "notif.action.send": "بفرست",
  "notif.action.mark_read": "خوانده‌شده علامت بزن",
  "notif.reply.failed_title": "فرستاده نشد",
  "notif.reply.failed_body":
    "پاسخ شما به {chat} فرستاده نشد. برای تلاش دوباره، گفتگو را باز کنید.",
  "notif.reply.held_title": "در انتظار ارسال",
  "notif.reply.held_body":
    "پاسخ شما به {chat} وقتی Airhop در حال اجرا باشد فرستاده می‌شود.",
  "notif.reply.cut_title": "بخشی فرستاده شد",
  "notif.reply.cut_body":
    "پاسخ شما به {chat} خیلی طولانی بود، برای همین انتهای آن فرستاده نشد.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} دقیقه پیش",
    other: "{count} دقیقه پیش",
  },
  "format.hours_ago": {
    one: "{count} ساعت پیش",
    other: "{count} ساعت پیش",
  },
  "format.days_ago": {
    one: "{count} روز پیش",
    other: "{count} روز پیش",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}، {count} خوانده‌نشده",
    other: "{label}، {count} خوانده‌نشده",
  },
  "a11y.new_count": {
    one: "{label}، {count} مورد جدید",
    other: "{label}، {count} مورد جدید",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "نمایش {count} مورد دیگر",
    other: "نمایش {count} مورد دیگر",
  },
  "chat.channels.show_more_a11y": {
    one: "نمایش {count} کانال پیش‌فرض دیگر",
    other: "نمایش {count} کانال پیش‌فرض دیگر",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} خوانده‌نشده",
    other: "{count} خوانده‌نشده",
  },
  "chat.presence.active": {
    one: "{count} فعال",
    other: "{count} فعال",
  },
  "chat.presence.nearby": {
    one: "{count} نفر نزدیک",
    other: "{count} نفر نزدیک",
  },
  "chat.presence.members": {
    one: "{count} عضو",
    other: "{count} عضو",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "گروه خصوصی  ·  {count} عضو",
    other: "گروه خصوصی  ·  {count} عضو",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} باقی‌مانده",
    other: "{count} باقی‌مانده",
  },
  "chat.thread.queued_more": {
    one: "{count} مورد دیگر در انتظار ارسال",
    other: "{count} مورد دیگر در انتظار ارسال",
  },
  "chat.thread.across_bridge": {
    one: "{count} نفر آن سوی پل",
    other: "{count} نفر آن سوی پل",
  },
  "chat.thread.go_back_unread": {
    one: "بازگشت، {count} خوانده‌نشده",
    other: "بازگشت، {count} خوانده‌نشده",
  },
  "chat.thread.notices_new": {
    one: "اطلاعیه‌های این کانال، {count} تازه",
    other: "اطلاعیه‌های این کانال، {count} تازه",
  },
  "chat.thread.jump_latest_new": {
    one: "پرش به تازه‌ترین پیام، {count} تازه",
    other: "پرش به تازه‌ترین پیام، {count} تازه",
  },
  "chat.board.urgent_many": {
    one: "{count} اطلاعیهٔ فوری تازه · اطلاعیه‌ها را باز کنید",
    other: "{count} اطلاعیهٔ فوری تازه · اطلاعیه‌ها را باز کنید",
  },
  "chat.select.count": {
    one: "{count} مورد انتخاب شد",
    other: "{count} مورد انتخاب شد",
  },
  "chat.select.forward": {
    one: "هدایت {count} پیام",
    other: "هدایت {count} پیام",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{reachable} نفر از {count} عضو در دسترس",
    other: "{reachable} نفر از {count} عضو در دسترس",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} نفر در حال صحبت",
    other: "{count} نفر در حال صحبت",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "افزودن {count}",
    other: "افزودن {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "تا {count} ساعت دیگر محو می‌شود",
    other: "تا {count} ساعت دیگر محو می‌شود",
  },
  "chat.notices.fades_in_days": {
    one: "تا {count} روز دیگر محو می‌شود",
    other: "تا {count} روز دیگر محو می‌شود",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} اعلان در این فهرست است. پاک کردن تنها آن را از اینجا برمی‌دارد، و پیام در گفتگویش خوانده‌نشده می‌ماند. علامت زدن همه به عنوان خوانده‌شده هر دو را پاک می‌کند.",
    other:
      "{count} اعلان در این فهرست است. پاک کردن تنها آن‌ها را از اینجا برمی‌دارد، و پیام‌ها در گفتگوهایشان خوانده‌نشده می‌مانند. علامت زدن همه به عنوان خوانده‌شده هر دو را پاک می‌کند.",
  },
  "chat.notif.clear_all_a11y": {
    one: "پاک کردن {count} اعلان",
    other: "پاک کردن هر {count} اعلان",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "یک اتاق عمومی فقط {count} پیام پشت سر هم از یک نفر را نشان می‌دهد، پس بقیه از دست می‌روند. هر بار تعداد کمتری هدایت کنید.",
    other:
      "یک اتاق عمومی فقط {count} پیام پشت سر هم از یک نفر را نشان می‌دهد، پس بقیه از دست می‌روند. هر بار تعداد کمتری هدایت کنید.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "پل مش روشن · {count} نفر آن سوی پل",
    other: "پل مش روشن · {count} نفر آن سوی پل",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} همتا در محدوده",
    other: "{count} همتا در محدوده",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} پرش فاصله",
    other: "{count} پرش فاصله",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "کارمزدها آخرین بار {count} روز پیش بررسی شدند. اگر این ضراب‌خانه از آن زمان کارمزدش را بالا برده باشد، این ارسال کمی بیشتر هزینه می‌برد.",
    other:
      "کارمزدها آخرین بار {count} روز پیش بررسی شدند. اگر این ضراب‌خانه از آن زمان کارمزدش را بالا برده باشد، این ارسال کمی بیشتر هزینه می‌برد.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "موجودی میان {count} ضراب‌خانه پخش شده است. به یکی ببریدش.",
    other: "موجودی میان {count} ضراب‌خانه پخش شده است. به یکی ببریدش.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} تأییدنشده",
    other: "{count} تأییدنشده",
  },
  "wallet.mint.remove_pending": {
    one: "{count} پرداخت در {mint} هنوز تسویه نشده است. حذف ضراب‌خانه آن را رها می‌کند، همراه با هر چیزی که هنوز ممکن بود برگرداند.",
    other:
      "{count} پرداخت در {mint} هنوز تسویه نشده‌اند. حذف ضراب‌خانه آن‌ها را رها می‌کند، همراه با هر چیزی که هنوز ممکن بود برگردانند.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} شارژ در انتظار پرداخت است. هر بار که برنامه باز می‌شود دوباره بررسی می‌شود.",
    other:
      "{count} شارژ در انتظار پرداخت هستند. هر بار که برنامه باز می‌شود دوباره بررسی می‌شوند.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{count} سکهٔ خرج‌نشده از {mints} بازیابی شد.",
    other: "{count} سکهٔ خرج‌نشده از {mints} بازیابی شد.",
  },
  "wallet.backup.already_held": {
    one: "{count} سکهٔ پیداشده از پیش در این کیف پول است، پس دوباره شمرده نشد.",
    other:
      "{count} سکهٔ پیداشده از پیش در این کیف پول هستند، پس دوباره شمرده نشدند.",
  },
  "wallet.backup.already_spent": {
    one: "{count} سکه پیدا شد اما قبلاً خرج شده بود، بنابراین چیزی به موجودی اضافه نشد. این طبیعی است: هر سکه‌ای که تا به حال خرج کرده‌اید همچنان در سوابق ضراب‌خانه می‌ماند.",
    other:
      "{count} سکه پیدا شد اما قبلاً خرج شده بودند، بنابراین چیزی به موجودی اضافه نشد. این طبیعی است: هر سکه‌ای که تا به حال خرج کرده‌اید همچنان در سوابق ضراب‌خانه می‌ماند.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} سکه قبلاً خرج شده بود و حذف شد.",
    other: "{count} سکه قبلاً خرج شده بودند و حذف شدند.",
  },
  "wallet.activity.show_more": {
    one: "نمایش {count} مورد دیگر",
    other: "نمایش {count} مورد دیگر",
  },
  "wallet.activity.show_more_a11y": {
    one: "نمایش {count} پرداخت دیگر",
    other: "نمایش {count} پرداخت دیگر",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} ثانیه",
    other: "{count} ثانیه",
  },
  "settings.general.retention_days": {
    one: "{count} روز",
    other: "{count} روز",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} از {max} افزوده شد",
    other: "{count} از {max} افزوده شد",
  },
  "settings.network.relay_limit": {
    one: "می‌توانید {count} رله اضافه کنید. برای افزودن یکی دیگر، آن را حذف کنید.",
    other:
      "می‌توانید {count} رله اضافه کنید. برای افزودن یکی دیگر، یکی را حذف کنید.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} پیوند رادیویی باز است",
    other: "{count} پیوند رادیویی باز است",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} انتقال",
    other: "{count} انتقال",
  },
  "transfer.badge.a11y": {
    one: "{label}، {count} درصد. باز کردن گفتگو.",
    other: "{label}، {count} درصد. باز کردن گفتگو.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "یک نفر نزدیک شماست",
    one: "{count} نفر نزدیک شماست",
    other: "{count} نفر نزدیک شما هستند",
  },
};

export const fa = { strings, plurals };

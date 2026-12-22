// ha: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Baya",
  "common.close": "Rufe",
  "common.cancel": "Soke",
  "common.ok": "To",
  "common.done": "An gama",
  "common.continue": "Ci gaba",
  "common.try_again": "Sake gwadawa",
  "common.camera_failed": "An kasa buɗe kyamara",
  "common.add": "Ƙara",
  "common.remove": "Cire",
  "common.delete": "Goge",
  "common.copy": "Kwafi",
  "common.copied": "An kwafe",
  "common.share": "Raba",
  "common.settings": "Saituna",
  "common.on": "A kunne",
  "common.off": "A kashe",

  // ---- Dates ----
  "format.today": "Yau",
  "format.yesterday": "Jiya",
  "format.just_now": "yanzu-yanzu",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Hirarraki",
  "nav.tab.mesh": "Raga",
  "nav.tab.wallet": "Walat",
  "nav.tab.profile": "Bayananku",
  "a11y.tab.new_peers": "{label}, wani sabo a kusa",
  "nav.notifications": "Sanarwa",
  "chat.subtab.channels": "Tashoshi",
  "chat.subtab.direct": "Keɓaɓɓu",
  "chat.subtab.dms": "Keɓaɓɓun saƙonni",
  "chat.search.placeholder": "Bincika hirarraki…",
  "chat.search.a11y": "Bincika hirarraki da saƙonni",
  "chat.search.close": "Rufe bincike",
  "chat.search.clear": "Share bincike",
  "chat.filter.a11y": "Tace hirarraki",
  "chat.filter.all": "Duka",
  "chat.filter.unread": "Ba a karanta ba",
  "chat.filter.groups": "Ƙungiyoyi",
  "chat.filter.verified": "An tantance",
  "chat.filter.nearby": "A kusa",
  "chat.filter.private": "Na sirri",
  "chat.filter.none": "Babu hirar da ta dace da wannan tacewa",
  "mesh.view.radar": "Kallon radar",
  "mesh.view.list": "Kallon jeri",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Jeri",

  // ---- Legal document names ----
  "legal.last_updated": "Sabuntawa ta ƙarshe: {date}",
  "legal.terms": "Sharuɗɗan amfani",
  "legal.privacy": "Manufar tsare sirri",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Sadarwar sirri ta raga",
  "onboarding.welcome.cta": "Fara",
  "onboarding.welcome.cta_hint": "Amince da sharuɗɗan da ke ƙasa don ci gaba",
  "onboarding.welcome.consent_a11y":
    "Amince da Sharuɗɗan amfani da Manufar tsare sirri",
  "onboarding.welcome.open_terms": "Buɗe Sharuɗɗan amfani",
  "onboarding.welcome.open_privacy": "Buɗe Manufar tsare sirri",
  "onboarding.welcome.consent":
    "Ta hanyar taɓa {cta}, kun amince da {terms} da {privacy} namu.",
  "onboarding.welcome.transfer": "Ƙaura daga wata waya",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Ana ƙirƙirar shaidarku",
  "onboarding.identity.body":
    "Ana ƙirƙirar maɓallanku na rufin sirri a wannan na'urar.\nBa a aika komai ko'ina ba.",
  "onboarding.identity.failed_heading": "An kasa ƙirƙirar maɓallanku",
  "onboarding.identity.failed_body":
    "Wannan na'urar ba ta bari Airhop ya adana su cikin tsaro ba. Sake gwadawa, ko sake kunna wayar, sannan sake buɗe Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Matakai: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Ana ƙirƙirar maɓallai biyu na dindindin na X25519",
  "onboarding.identity.step.ed25519":
    "Ana ƙirƙirar maɓallai biyu na sa hannu na Ed25519",
  "onboarding.identity.step.keychain":
    "Ana adana maɓallai a ma'ajiyar maɓallai ta waya",
  "onboarding.identity.step.peer_id": "Ana samar da ID na raga",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Sunanku a raga",
  "onboarding.username.peer_id": "ID na raga",
  "onboarding.username.card_full_a11y":
    "Sunanku a raga shi ne {username}. ID na raga {peerID}. Tsarin lissafi: {algorithm}. Ma'aji: {storage}. Ana buƙatar asusu: {account}.",
  "onboarding.username.explanation":
    "An samo wannan sunan daga maɓallinku na jama'a ta hanyar lissafi mara sauyi. Iri ɗaya ne a kowace na'ura da ke ganin ID ɗinku na raga.",
  "onboarding.username.cta": "Shiga Airhop",
  "onboarding.username.prop.algorithm": "Tsarin lissafi",
  "onboarding.username.prop.storage": "Ma'aji",
  "onboarding.username.prop.storage_value": "Ma'ajiyar maɓallai ta waya kawai",
  "onboarding.username.prop.account": "Ana buƙatar asusu",
  "onboarding.username.prop.account_value": "Babu",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Ƙaura daga wata waya",
  "onboarding.transfer.preparing": "Ana shiryawa",
  "onboarding.transfer.scan_heading":
    "Sikana wannan lambar da tsohuwar wayarku",
  "onboarding.transfer.step_open": "Buɗe Airhop a tsohuwar wayarku",
  "onboarding.transfer.step_go": "Je zuwa {tab}, sannan {row}",
  "onboarding.transfer.step_scan": "Nuna wayar ga wannan lambar",
  "onboarding.transfer.network_note":
    "Dole wayoyin biyu su kasance a Wi-Fi ɗaya ko hotspot ɗaya. Babu abin da ke bi ta intanet.",
  "onboarding.transfer.qr_a11y":
    "Lambar ƙaura. Sikana ta da Airhop a tsohuwar wayarku.",
  "onboarding.transfer.offline_title": "Haɗa da Wi-Fi",
  "onboarding.transfer.offline_body":
    "Sanya wayoyin biyu a Wi-Fi ɗaya, ko kunna hotspot a ɗaya sannan a shiga shi daga ɗayar. Ba a buƙatar intanet.",
  "onboarding.transfer.incoming": "Ana ƙaura da {name}",
  "onboarding.transfer.confirm_title": "Duba tsohuwar wayarku",
  "onboarding.transfer.confirm_body":
    "Ya kamata tsohuwar wayarku ta nuna waɗannan kalmomin. Idan ta nuna kalmomi daban, ko ba ta nuna komai ba, soke.",
  "onboarding.transfer.confirm_cta": "Sun yi daidai",
  "onboarding.transfer.waiting_old": "Taɓa {action} a tsohuwar wayarku",
  "onboarding.transfer.receiving": "Ana karɓa {percent}%",
  "onboarding.transfer.saving": "Ana adanawa a wannan wayar",
  "onboarding.transfer.releasing": "Ana kammalawa a tsohuwar wayarku",
  "onboarding.transfer.keep_open":
    "Bar wayoyin biyu a buɗe har sai wannan ya kammala.",
  "onboarding.transfer.check_title": "Duba tsohuwar wayarku",
  "onboarding.transfer.check_body":
    "Komai yana kan wannan wayar. Kafin ku ci gaba, tabbatar tsohuwar wayarku ta ce an shafe ta, ko zaɓi “Shafe wannan wayar” a kanta.",
  "onboarding.transfer.failed_title": "Ƙaurar ba ta kammala ba",
  "onboarding.transfer.failed_canceled":
    "An soke ƙaurar a tsohuwar wayarku. Ba a adana komai a nan ba.",
  "onboarding.transfer.failed_interrupted":
    "Haɗin ya katse. Ba a adana komai a nan ba.",
  "onboarding.transfer.failed_storage":
    "Wannan wayar ta kasa adana abin da ya iso, don haka ba a ajiye komai ba.",
  "onboarding.transfer.failed_incompatible":
    "Tsohuwar wayarku na amfani da sabuwar siga ta Airhop. Sabunta wannan wayar, sannan sake gwadawa.",
  "onboarding.transfer.failed_unavailable":
    "Wannan wayar ba za ta iya buɗe haɗin hanyar sadarwa ta gida ba.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Barka da zuwa Airhop!",
  "onboarding.hello.p1":
    "An gina Airhop a kan bitchat a matsayin aiki mai zaman kansa na gefe, mai buɗaɗɗen tushe. Ba shi da alaƙa da aikin bitchat, kuma aikin bitchat bai amince da shi ba. Haka kuma ba kwaikwayon wata manhaja ko sabis da ke akwai ba ne, kawai wani abu ne da nake jin daɗin ginawa da rabawa ga al'umma.",
  "onboarding.hello.p2":
    "Wannan ita ce sigar farko ta iOS da Android, don haka duk da na gwada ta tare da abokai, wataƙila za ku ci karo da wasu kurakurai. Idan hakan ya faru, ko kuna da ra'ayin wani sabon fasali, zan so in ji daga gare ku. Ku buɗe rahoto a {github} ko ku aiko min da imel a {email}.",
  "onboarding.hello.p3":
    "Idan Airhop yana da amfani a gare ku, ku yi la'akari da ba shi tauraro a {github} ko rubuta bita a {store}. Hakan na taimaka wa ƙarin mutane su gano aikin. Na gode da gwada shi!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Kafin wayarku ta tambaya",
  "onboarding.primer.lede": "Ga abin da kowanne ke yi, da abin da ba ya yi.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Yana nemo na'urori na kusa kuma yana isar da saƙonni a tsakaninsu. Wannan ne ke samar da ragar, kuma yana aiki ba tare da haɗin intanet ba.",
  "onboarding.primer.location.title": "Wuri",
  "onboarding.primer.location.body":
    "Yana sanya ku a tashoshin wuri na kusa, daga layi zuwa yanki. Airhop ba ya bin diddiginku, kuma ainihin wurinku ba ya taɓa barin na'urarku.",
  "onboarding.primer.notifications.title": "Sanarwa",
  "onboarding.primer.notifications.body":
    "Yana kawo muku sanarwar sabbin saƙonni ko da manhajar a rufe take. Ana ƙirƙirar sanarwar a cikin na'urarku, ba tare da wata sabar ba.",
  "onboarding.primer.footnote":
    "Za ku iya ƙi. Saƙonni na ci gaba da tafiya ta intanet, kuma za ku iya canza ra'ayi daga baya a Saituna.",
  "onboarding.primer.cta_a11y": "Ci gaba zuwa tambayoyin izini",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Izinin Bluetooth",
  "permission.bluetooth.purpose": "gano na'urorin kusa ta raga",
  "permission.location.label": "Izinin wuri",
  "permission.location.purpose":
    "isa ga tashoshin wuri fiye da zangon Bluetooth",
  "permission.open_settings": "Buɗe Saituna",
  "permission.not_now": "Ba yanzu ba",
  "permission.blocked_title": "An kashe {label}",
  "permission.blocked_body": "Kunna shi a Saituna don {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "An samu matsala",
  "error.boundary.body":
    "Airhop ya ci karo da matsalar da ba a zata ba, kuma dole ya dakatar da abin da yake nunawa.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Ba a iya buɗe maɓallanku ba",
  "launch.keys_unreadable_body":
    "Wayarku ba ta buɗe maɓallan Airhop ba. Buɗe ta, sannan sake gwadawa.",
  "launch.start_over": "Shafe sannan fara sabo",
  "launch.start_over_confirm_title": "A shafe wannan wayar?",
  "launch.start_over_confirm_body":
    "Za a lalata shaidarku, saƙonninku, abokan hulɗarku da walat ɗinku a wannan wayar, kuma za ku fara sabo a matsayin sabon mutum. Ba za a iya mayar da wannan baya ba.",

  // ---- App lock ----
  "lock.title": "An kulle Airhop",
  "lock.body": "Buɗe shi da kullen allon wayarku.",
  "lock.unlock": "Buɗe",
  "lock.auth_prompt": "Tabbatar cewa ku ne don buɗe Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Tashoshin asali",
  "chat.channels.yours": "Tashoshinku",
  "chat.channels.none": "Babu tashoshi tukuna",
  "chat.channels.none_hint": "Taɓa {plus} a sama don shiga ko ƙirƙirar ɗaya.",
  "chat.channels.none_desc":
    "Babu tashoshi tukuna. Taɓa alamar ƙari a saman shafin don shiga ko ƙirƙirar ɗaya.",
  "chat.channels.show_fewer": "Nuna tashoshin asali kaɗan",
  "chat.channels.show_less": "Nuna kaɗan",
  "chat.channels.info": "Bayanan tasha",
  "chat.channels.pin": "Kafe tasha",
  "chat.channels.unpin": "Cire kafewar tasha",
  "chat.channels.mute": "Kashe sautin tasha",
  "chat.channels.unmute": "Kunna sautin tasha",
  "chat.channels.leave": "Fita daga tasha",
  "chat.channels.leave_confirm": "Fita",
  "chat.channels.clear_body":
    "A goge duk saƙonni a {name}? Ba za a iya mayar da wannan baya ba.",
  "chat.channels.leave_body":
    "A fita daga {name}? Ba za ku ƙara karɓar saƙonninta ba, kuma za a cire tarihinta daga wannan na'urar.",
  "chat.channels.more_options": "Ƙarin zaɓuɓɓuka na {name}",
  "chat.channels.row_hint": "Taɓa sau biyu sannan riƙe don ƙarin zaɓuɓɓuka",
  "chat.channels.teleported_tag": "{level}  ·  daga nesa",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Share hira",
  "chat.dm.remove_contact": "Cire abokin hulɗa",
  "chat.dm.block": "Toshe wannan mutumin",
  "chat.dm.block_confirm": "Toshe",
  "chat.dm.delete": "Goge hira",
  "chat.dm.delete_body":
    "Wannan yana cire hirar daga jerinku kuma yana goge saƙonninta. Za a ajiye abokin hulɗar, kuma idan suka sake aiko da saƙo, za a fara sabuwar hira.",
  "chat.dm.in_range": "cikin zango",
  "chat.dm.row_hint": "Taɓa sau biyu sannan riƙe don ƙarin zaɓuɓɓuka",
  "chat.dm.none": "Babu keɓaɓɓun saƙonni",
  "chat.dm.none_desc":
    "Je zuwa shafin Raga sannan taɓa wani mutum don fara keɓaɓɓiyar hira mai rufin sirri.",
  "chat.dm.contact_info": "Bayanan abokin hulɗa",
  "chat.group.info": "Bayanan ƙungiya",
  "chat.dm.pin": "Kafe hira",
  "chat.dm.unpin": "Cire kafewar hira",
  "chat.dm.mute": "Kashe sautin hira",
  "chat.dm.unmute": "Kunna sautin hira",
  "chat.dm.clear_body":
    "A goge duk saƙonnin da ke tsakaninku da {name}? Ba za a iya mayar da wannan baya ba.",
  "chat.dm.remove_contact_body":
    "A cire {name}? Wannan yana goge hirar kuma yana manta da abokin hulɗar. Har yanzu za su iya tuntuɓarku idan suka sake aiko muku da saƙo.",
  "chat.dm.block_body":
    "A toshe {name}? Ba za ku ƙara ganin su a shafin Raga ba, kuma ba za ku karɓi saƙonni daga gare su ba, ko da suna kusa.",
  "chat.dm.more_options": "Ƙarin zaɓuɓɓuka na {name}",
  "chat.dm.remove_contact_short": "Cire abokin hulɗa",
  "chat.dm.block_short": "Toshe abokin hulɗa",
  "chat.dm.signing_key_refused":
    "Wani ya gabatar da wani maɓalli daban na {name}, kuma Airhop ya ƙi karɓa. Wannan hirar na riƙe maɓallin da take da shi a da.",
  "chat.dm.delete_short": "Goge hira",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Share saƙonni",
  "chat.clear_confirm": "Share",
  "chat.group_badge": "Ƙungiya",
  "chat.more": "Ƙari",
  "chat.no_messages": "Babu saƙonni tukuna",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Daftari: {draft}",
  "chat.presence.nearby_none": "Babu kowa a kusa",
  "chat.presence.active_none": "Babu wanda ke aiki",
  "chat.you": "Ku",
  "chat.a11y.channel": "Tashar {name}",
  "chat.a11y.group": "Ƙungiyar {name}",
  "chat.a11y.muted": "an kashe sauti",
  "chat.a11y.pinned": "an kafe",
  "chat.pin_limit": "Za ku iya kafe hira har guda {max}",
  "chat.pin_limit_body": "Cire kafewar ɗaya don samun wuri.",

  // ---- Chats: start something new ----
  "chat.new.title": "Fara wani sabon abu",
  "chat.new.channel": "Ƙirƙiri tasha ta sirri",
  "chat.new.channel_label": "Tasha ta sirri",
  "chat.new.channel_desc":
    "Ɗaki ne da duk wanda ke da mahaɗin zai iya shiga. Ƙirƙiri ɗaya, ko shiga da mahaɗin da aka aiko muku.",
  "chat.new.group": "Ƙirƙiri ƙungiya ta sirri",
  "chat.new.group_label": "Ƙungiya ta sirri",
  "chat.new.group_desc":
    "Zaɓi takamaiman mutane. Har mutum 64. Ta Bluetooth, da kuma intanet idan an kunna shi.",
  "chat.new.place": "Je wani wuri ta geohash",
  "chat.new.place_label": "Je wani wuri",
  "chat.new.place_desc": "Buɗe tashar wuri a ko'ina ta geohash ɗinsa.",
  "chat.new.reach": "Hanyar isa",
  "chat.new.reach_internet": "Yana isa ga mambobi ta Bluetooth da intanet.",
  "chat.new.reach_mesh": "Yana aiki cikin zangon Bluetooth, ba ta intanet ba.",
  "chat.new.reach_internet_desc":
    "Yana isa ga mambobi ta intanet ma. Sabobin Nostr na iya ganin cewa tashar na aiki, amma ba za su taɓa ganin saƙonninta ko waɗanda ke cikinta ba.",
  "chat.new.reach_mesh_desc":
    "Yana zama a ragar kusa. Shi ne mafi sirri, babu abin da ke barin zangon Bluetooth.",
  "chat.new.join_link": "Shiga tasha ta sirri da mahaɗin gayyata",
  "chat.new.back_to_chooser": "Koma wurin zaɓi",
  "chat.new.create_channel": "Ƙirƙiri tasha",
  "chat.new.name_required": "Rubuta sunan tasha tukuna",
  "chat.new.name_taken": "An riga an yi amfani da wannan sunan",
  "chat.new.create": "Ƙirƙiri",
  "chat.new.e2ee":
    "Rufin sirri daga farko zuwa ƙarshe. Mambobi ne kaɗai ke iya karanta saƙonnin.",
  "chat.new.invite_only":
    "Ta gayyata kawai. Duk wanda kuka raba masa mahaɗin zai iya shiga. Tana ɓoye ga kowa, har da mutanen da ke kusa.",
  "chat.new.name_exists": "Akwai tasha mai wannan sunan tuni.",
  "chat.new.reach_bluetooth_chip": "Bluetooth kawai",
  "chat.new.reach_internet_chip": "Bluetooth + Intanet",
  "chat.new.have_link": "Shiga da mahaɗin gayyata",

  // ---- Chats: join by link ----
  "chat.join.title": "Shiga da mahaɗi",
  "chat.join.not_airhop": "Wannan ba mahaɗin Airhop ba ne.",
  "chat.join.reach_internet": "Yana isa ga mambobi ta Bluetooth da intanet.",
  "chat.join.reach_mesh": "Yana zama cikin zangon Bluetooth.",
  "chat.join.contact_card":
    "Lambar abokin hulɗa. Tana ƙara su cikin abokan hulɗarku sannan ta buɗe hirar.",
  "chat.join.unverified": "Ba a iya tantance wannan mahaɗin ba",
  "chat.join.unverified_body":
    "Lambar abokin hulɗar ba ta dace da maɓallanta ba, don haka ba a ƙara ta ba. Ku nemi a aiko muku da sabuwa.",
  "chat.join.paste": "Liƙa daga allon kwafi",
  "chat.join.join": "Shiga",
  "chat.join.public_channel":
    "Tashar jama'a {name}. Duk wanda ke kusa zai iya karanta ta.",
  "chat.join.private_channel": "Tasha ta sirri {name}. {reach}",
  "chat.join.dm_with": "Keɓaɓɓiyar hira da {name}.",
  "chat.join.joined_as": "An shiga a matsayin {name}",
  "chat.join.name_clash_body":
    "Kuna cikin wata tasha daban mai suna {name} tuni. Sunan tasha alama ce kawai, don haka wannan gayyatar ta buɗe tasharta ta kanta, kuma ba a taɓa wadda kuke ciki ba.",
  "chat.join.paste_hint":
    "Mahaɗin Airhop yana farawa da airhop://. Liƙa ɗaya a nan, ko duba wanda aka cike daga mahaɗin da aka taɓa.",
  "chat.join.key_note":
    "Gayyatar tasha ta sirri tana ƙunshe da maɓallin, don haka shiga nan take ne kuma ba a tambayi kowa komai ba.",
  "chat.join.offline_note":
    "Yana aiki ba tare da intanet ba. Ana karanta mahaɗin a wannan na'urar, kuma tashar na isa yadda wanda ya ƙirƙire ta ya saita ta.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "An kasa buɗe wannan sashen. Sake gwadawa nan da ɗan lokaci.",
  "chat.jump.title": "Je wani wuri",
  "chat.jump.globe": "Zaɓa a ƙwallon duniya",
  "chat.jump.globe_note":
    "Juya zuwa kowane wuri. Yana aiki ba tare da intanet ba.",
  "chat.jump.saved": "Wuraren da aka ajiye",
  "chat.jump.nearby": "A kusa",
  "chat.jump.anywhere":
    "Buɗe tashar wuri ta jama'a a ko'ina, har ma a wurin da ba ku ciki.",
  "chat.jump.geohash_note":
    "Shigar da geohash ɗinsa. Duk wanda wurinsa ke cikin wannan sashen na raba tashar.",
  "chat.jump.teleport_note":
    "Ana ganin ku daga nesa, ba a kusa ba. Yana isa ta intanet kawai.",
  "chat.jump.level_cell": "Sashen {level}",
  "chat.jump.already_here": "Kuna nan tuni. “Je” zai buɗe tasharku ta {name}.",
  "chat.jump.dir.n": "A",
  "chat.jump.dir.ne": "AG",
  "chat.jump.dir.e": "G",
  "chat.jump.dir.se": "KG",
  "chat.jump.dir.s": "K",
  "chat.jump.dir.sw": "KY",
  "chat.jump.dir.w": "Y",
  "chat.jump.dir.nw": "AY",
  "chat.jump.open_n": "Buɗe sashen da ke arewa",
  "chat.jump.open_ne": "Buɗe sashen da ke arewa maso gabas",
  "chat.jump.open_e": "Buɗe sashen da ke gabas",
  "chat.jump.open_se": "Buɗe sashen da ke kudu maso gabas",
  "chat.jump.open_s": "Buɗe sashen da ke kudu",
  "chat.jump.open_sw": "Buɗe sashen da ke kudu maso yamma",
  "chat.jump.open_w": "Buɗe sashen da ke yamma",
  "chat.jump.open_nw": "Buɗe sashen da ke arewa maso yamma",
  "chat.jump.open_place": "Buɗe {name}",
  "chat.jump.remove_place": "Cire {name} daga wuraren da aka ajiye",
  "chat.jump.go": "Je",
  "chat.jump.how":
    "Don samun geohash: buɗe tashar wuri > taɓa sunanta > kwafe shi daga can.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Ja don juyawa · tsunkula don zuƙowa · taɓa don mayar da hankali",
  "chat.globe.zoom_in": "Zuƙa kusa don zaɓar sashe",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Je zuwa {cell}",
  "chat.globe.larger": "Babban sashe",
  "chat.globe.smaller": "Ƙaramin sashe",
  "chat.globe.label": "Ƙwallon duniya, {cell} a tsakiya",
  "chat.globe.adjust": "Shafa sama ko ƙasa don canza girman sashe",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "An kasa isa ga duk mambobi. Sake gwadawa lokacin da suke kusa.",
  "chat.group.you_were_added": "An ƙara ku a {name}.",
  "chat.timer.you_set_1": "Kun saita saƙonni masu ɓacewa zuwa kwana 1",
  "chat.timer.you_set_7": "Kun saita saƙonni masu ɓacewa zuwa kwana 7",
  "chat.timer.you_set_30": "Kun saita saƙonni masu ɓacewa zuwa kwana 30",
  "chat.timer.you_off": "Kun kashe saƙonni masu ɓacewa",
  "chat.timer.you_set_local_1":
    "Kun saita saƙonni masu ɓacewa zuwa kwana 1 a wannan wayar",
  "chat.timer.you_set_local_7":
    "Kun saita saƙonni masu ɓacewa zuwa kwana 7 a wannan wayar",
  "chat.timer.you_set_local_30":
    "Kun saita saƙonni masu ɓacewa zuwa kwana 30 a wannan wayar",
  "chat.timer.you_off_local": "Kun kashe saƙonni masu ɓacewa a wannan wayar",
  "chat.timer.peer_set_1": "{name} sun saita saƙonni masu ɓacewa zuwa kwana 1",
  "chat.timer.peer_set_7": "{name} sun saita saƙonni masu ɓacewa zuwa kwana 7",
  "chat.timer.peer_set_30":
    "{name} sun saita saƙonni masu ɓacewa zuwa kwana 30",
  "chat.timer.peer_off": "{name} sun kashe saƙonni masu ɓacewa",
  "chat.timer.sheet_shared":
    "Ga saƙonnin da aka aika daga yanzu, a wayoyin biyu. Kowanne na fara ƙirga daga lokacin da aka aika shi a wayar mai aikawa, da kuma daga lokacin da aka fara karanta shi a ɗayar. Ba za a iya hana ɗaukar hoton allo ba.",
  "chat.timer.sheet_pending":
    "An saita a wannan wayar. Zai isa ga {name} a lokaci na gaba da kuka haɗu, sannan ya fara aiki a wayoyin biyu.",
  "chat.timer.sheet_bitchat":
    "A wannan wayar kawai. Manhajar {name} ba ta goyon bayan agogon ƙirga na tare.",
  "chat.timer.sheet_local":
    "A wannan wayar kawai a yanzu. Idan manhajar {name} na goyon bayan agogon ƙirga na tare, saitin zai isa can a lokaci na gaba da kuka haɗu.",
  "chat.group.invited": "An gayyace ku zuwa {name}.",
  "chat.group.invited_you": "An gayyace ku zuwa {name}",
  "chat.group.decline": "Ƙi",
  "chat.group.decline_title": "A ƙi gayyatar zuwa {name}?",
  "chat.group.decline_body":
    "Babu {name} a cikin abokan hulɗarku. Toshe su ma, kuma ba za ku sake samun gayyata ko saƙonni daga gare su ba.",
  "chat.group.decline_block": "Ƙi kuma toshe",
  "chat.group.you_were_removed":
    "An cire ku daga {name}. Ba za ku iya ƙara karantawa ko aika saƙonni a nan ba.",
  "chat.group.removed_you": "An cire ku daga {name}",
  "chat.group.add_failed": "An kasa ƙara su",
  "chat.group.add_failed_body":
    "Babu abin da ya canza. Ko dai ba a iya isa gare su a yanzu, ko ƙungiyar ta cika da mutum 64, ko kuma ba ku ne kuka ƙirƙire ta ba.",
  "chat.group.remove_failed": "An kasa cire su",
  "chat.group.remove_failed_body":
    "Babu abin da ya canza. Wanda ya ƙirƙiri ƙungiyar ne kaɗai zai iya canza waɗanda ke cikinta.",
  "chat.group.leave_creator_body":
    "A fita daga {name}? Ku ne kuka ƙirƙiri wannan ƙungiyar, kuma mai ƙirƙira ne kaɗai zai iya ƙara ko cire mambobi, don haka babu wanda zai iya yin hakan bayan kun fita. Za a cire tarihinta daga wannan na'urar.",
  "chat.group.e2ee":
    "Rufin sirri daga farko zuwa ƙarshe. Mambobi ne kaɗai ke iya karanta saƙonnin.",
  "chat.group.cap":
    "Har mutum 64, waɗanda ku kuka zaɓa. Babu mahaɗin gayyata, don haka babu wanda zai shiga ta hanyar tura masa mahaɗi.",
  "chat.group.reach":
    "Mambobin da ke cikin zangon Bluetooth na samun saƙonni kai tsaye. Sauran na samun su ta intanet idan an kunna shi, ko kuma da zarar sun dawo cikin zango.",
  "chat.group.members_label": "Mambobi",
  "chat.group.none_in_range":
    "Babu kowa cikin zango. Dole mambobi su kasance a kusa lokacin da kuke ƙirƙirar ƙungiyar.",
  "chat.group.create_title": "Ƙirƙiri ƙungiya",
  "chat.group.name_placeholder": "Sunan ƙungiya",
  "chat.group.create": "Ƙirƙiri",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Ragar kusa · Bluetooth kawai",
  "chat.scope.mesh_desc":
    "Yana isa ga na'urori cikin zangon Bluetooth (kusan mita 10 zuwa 100). Ba a buƙatar intanet. Ya dace da haɗa kai a wuri guda.",
  "chat.scope.block": "Layi · ~100m",
  "chat.scope.block_desc":
    "Faɗin layi. Ana haɗa saƙonni ta intanet domin mutanen da ke kusa amma a wajen zangon Bluetooth su iya shiga.",
  "chat.scope.neighborhood": "Unguwa · ~1km",
  "chat.scope.neighborhood_desc":
    "Faɗin unguwa. Sabobin Nostr na taimakawa domin a iya isa ga mutane a faɗin wurin ko da babu haɗin Bluetooth kai tsaye.",
  "chat.scope.city": "Birni · ~10km",
  "chat.scope.city_desc":
    "Tasha mai faɗin birni. Tana amfani da sabobin Nostr na wurin domin isa ga mutane a faɗin birnin.",
  "chat.scope.province": "Lardi ko jiha · ~100km",
  "chat.scope.province_desc":
    "Faɗin lardi ko jiha. Ana haɗa saƙonni ta intanet domin isa a faɗin yanki na ɗaruruwan kilomita.",
  "chat.scope.country": "Ƙasa ko yanki · ~1000km",
  "chat.scope.country_desc":
    "Faɗin ƙasa. Duk mai amfani da Airhop ko bitchat a yankin zai iya shiga ya karanta saƙonni.",
  "chat.transport.bluetooth": "Bluetooth kawai",
  "chat.transport.both": "Bluetooth + Intanet",
  "chat.transport.internet": "Intanet kawai",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Umarni /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Aika runguma mai ɗumi",
  "chat.cmd.slap_hint": "Mari da wani babban kifi",
  "chat.cmd.emote_needs_target": "Faɗi wane ne, kamar /{command} @suna",
  "chat.status.sending": "Ana aikawa…",
  "chat.status.undo_send": "Soke aikawa",
  "chat.status.undo": "Soke",
  "chat.status.sent": "An aika",
  "chat.status.received": "An karɓa",
  "chat.status.failed": "Bai yi nasara ba",
  "chat.status.canceled": "An soke",
  "chat.status.waiting": "Ana jira",
  "chat.status.sending_short": "Ana aikawa",
  "chat.status.receiving": "Ana karɓa",
  "chat.thread.not_available": "Babu shi a nan",
  "chat.thread.relay_no_media":
    "Na'urar isarwa na kai saƙonni, amma ba ta buɗe abin haɗe ko saƙon murya ko ɗaya ba.",
  "chat.thread.private_channel": "Tasha ta sirri",
  "chat.thread.location_channel": "Tashar wuri",
  "chat.thread.public_channel": "Tashar jama'a",
  "chat.thread.notices": "Sheloli na wannan tashar",
  "chat.thread.invite": "Gayyaci wani zuwa wannan tashar",
  "chat.thread.location_off": "Wuri a kashe · ana isa ga mutanen kusa kawai",
  "chat.thread.not_in_range": "Ba a kusa ba. Ana isarwa ta intanet.",
  "chat.thread.not_nearby":
    "Ba a kusa ba. Za a isar da saƙon idan suka dawo cikin zango ko suka hau layi.",
  "chat.thread.no_keys":
    "Sai kun kasance cikin zangon Bluetooth, ko kun sikana lambarsu, kafin ku iya aika musu saƙo.",
  "chat.geo.card_received":
    "An karɓi bayanan tuntuɓa daga {name}. Ku raba naku ma domin ku ci gaba da magana ko da ɗayanku ya koma wani wuri.",
  "chat.geo.exchange_complete":
    "An raba bayanan tuntuɓa tsakaninku. Yanzu za ku iya tuntuɓar juna daga ko'ina.",
  "chat.geo.keep_person": "Riƙe wannan mutumin",
  "chat.geo.keep_person_desc":
    "Raba bayanan tuntuɓarku domin ku ci gaba da magana ko da ɗayanku ya koma wani wuri. Za su san shaidarku ta dindindin.",
  "chat.geo.card_sent": "An raba · ana jiran na ɗayan",
  "chat.thread.left_cell":
    "Kun bar wannan wurin, don haka ba za a iya tuntuɓarku a nan ba. Ku raba bayanan tuntuɓa da juna domin ku ci gaba da magana a ko'ina.",
  "chat.thread.no_route":
    "Ba a iya isa gare su a yanzu. Za a aika saƙon idan aka samu hanya.",
  "chat.thread.empty": "Babu saƙonni tukuna",
  "chat.thread.empty_desc": "Fara hira mai rufin sirri.",
  "chat.thread.jump_latest": "Je zuwa saƙo na baya-bayan nan",
  "chat.thread.nostr_key": "Maɓallin jama'a na Nostr",
  "chat.thread.in_range": "Cikin zango",
  "chat.thread.message": "Saƙo",
  "chat.thread.message_placeholder": "Saƙo…",
  "chat.thread.length_full": "Saƙon ya cika",
  "chat.thread.waiting_for": "Ana jiran dawowar {name} · {percent}",
  "chat.transfer.progress": "{done} cikin {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "saura {time}",
  "chat.transfer.title": "{status}: {name}",
  "chat.transfer.title_peer": "{status}: {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "mutum",
  "chat.thread.cancel_transfer": "Soke {name}",
  "chat.thread.hide_transfer": "Ɓoye ma'aunin ci gaba",
  "chat.thread.hide_transfer_hint": "Fayil ɗin zai iso duk da haka",
  "chat.thread.bridged": "ta gada",
  "chat.thread.invite_body":
    "Ku zo mu haɗu a {channel} a Airhop — saƙonnin sirri ta raga, masu aiki ba tare da intanet ba.",
  "chat.thread.view_info": "Duba bayanan {name}",
  "chat.board.urgent_one": "Shelar gaggawa daga {author} · {content}",
  "chat.board.urgent_one_anon": "Shelar gaggawa · {content}",
  "chat.thread.say_something": "Faɗi wani abu a {channel}.",
  "chat.thread.unconfirmed_since":
    "Ba a tabbatar da isar da saƙo ba tun {date}",
  "chat.thread.no_reach":
    "Babu mutane a kusa · babu wanda ya karɓi wannan tukuna",
  "chat.thread.channel_needs_internet":
    "Intanet a kashe · wannan tashar na isa ga mutanen da ke cikin zangon Bluetooth kawai",
  "chat.thread.cell_needs_internet":
    "Intanet a kashe · ana isa ga wannan sashen ta intanet kawai",
  "chat.thread.geo_dm_needs_internet":
    "Intanet a kashe · ana gudanar da wannan hirar ta intanet kawai",
  "chat.thread.via_gateway":
    "Intanet a kashe · wata na'ura ta kusa na kai wannan zuwa intanet domin ku",
  "chat.thread.group_queued":
    "Babu kowa daga wannan ƙungiyar a kusa tukuna. Zai isa gare su idan suka zo kusa.",
  "chat.thread.no_group_key":
    "Ba ku cikin wannan ƙungiyar yanzu, don haka ba za a iya aika wannan ba",
  "chat.thread.no_reach_offline":
    "Intanet a kashe kuma babu mutane a kusa · babu wanda ya karɓi wannan tukuna",
  "chat.thread.mention": "Ambaci {name}",
  "chat.thread.someone_talking": "{hold}. {name} na magana.",
  "chat.thread.attach_note":
    "Bidiyo da fayiloli na tafiya ne cikin zangon Bluetooth kawai. Hotuna da saƙonnin murya na isa ga abokan hulɗa ta intanet ma lokacin da kuke kan layi.",
  "chat.thread.media_securing":
    "Ana fara saita rufin sirri da su tukuna. Sake gwadawa nan da ɗan lokaci.",
  "chat.thread.media_unsupported":
    "Manhajarsu ba za ta iya karɓar hotuna ko saƙonnin murya masu rufin sirri ba, don haka ba a aika wannan ba.",
  "chat.thread.media_tor":
    "Hotuna da saƙonnin murya ba za su iya bi ta intanet ba yayin da Tor ke kunne.",
  "chat.thread.message_peer": "Aika saƙo ga {name}",
  "chat.thread.send": "Aika saƙo",
  "chat.thread.group": "Ƙungiya",
  "chat.bridge.nearby_only":
    "A kusa kawai: kar a tura wannan saƙon ta gadar raga",
  "chat.bridge.nearby_label": "A kusa kawai · yana zama a Bluetooth",
  "chat.bridge.bridging_label":
    "Ana haɗawa da wuraren kusa · taɓa don a kusa kawai",
  "chat.screenshot.you_took": "Kun ɗauki hoton allo",
  "chat.screenshot.you_took_private":
    "Kun ɗauki hoton allo · ba a sanar da kowa ba",
  "chat.screenshot.peer_took": "{name} sun ɗauki hoton allo",
  "chat.screenshot.notified_dm":
    "An sanar da {name} cewa kun ɗauki hoton allon wannan hirar.",
  "chat.screenshot.notified":
    "An sanar da kowa a wannan tashar cewa kun ɗauki hoton allo.",
  "chat.screenshot.not_notified":
    "Ba a sanar da kowa ba. Wannan tashar ta jama'a ce, don haka sanar da hoton allo zai nuna cewa kun kasance a nan.",
  "chat.thread.error": "Kuskure",
  "chat.thread.go_back": "Koma baya",
  "chat.bubble.via_bridge": "ta gadar raga",
  "chat.bubble.view_profile": "Duba bayanan kai na {name}",
  "chat.bubble.forwarded": "An tura",
  "chat.bubble.attachment": "abin haɗe",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Taɓa sau biyu sannan riƙe don ƙarin zaɓuɓɓuka",
  "chat.bubble.more_options": "Ƙarin zaɓuɓɓuka",
  "chat.bubble.open_link": "Buɗe {link}",
  "chat.bubble.link_confirm_body":
    "Zai buɗe a burauzarku, a wajen Airhop. Shafin zai iya ganin adireshin IP ɗinku.",
  "chat.bubble.link_confirm_open": "Buɗe",
  "chat.bubble.status_delivered": "An isar",
  "chat.bubble.status_read": "An karanta",
  "chat.bubble.failed_retry": "An kasa aikawa. Taɓa don sake gwadawa.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Bayanan saƙo",
  "chat.info.delivered_to": "An isar ga {name}",
  "chat.info.read_by": "{name} sun karanta",
  "chat.info.group_reach_desc":
    "Ana iya isa yanzu, ba tabbacin isar da saƙo ba ne",
  "chat.info.group_alone": "Babu sauran mambobi",
  "chat.info.today_at": "Yau {time}",
  "chat.info.sending": "Ana aikawa…",
  "chat.info.failed": "An kasa aikawa",
  "chat.info.courier": "Aboki ne ke kai shi",
  "chat.info.courier_desc": "An miƙa wa raga don isarwa gwargwadon iko",
  "chat.info.sent": "An aika",
  "chat.info.queued": "Ana jiran aikawa",
  "chat.info.queued_desc":
    "Ana riƙe shi a wannan wayar har sai an samu hanya zuwa gare su",
  "chat.info.waiting": "Ana jira…",
  "chat.info.reclaimed": "An janye",
  "chat.info.reclaimed_desc":
    "Kun janye wannan biyan zuwa walat ɗinku, don haka ba za a isar da shi ba",
  "chat.action.info": "Bayanan saƙo",
  "chat.action.save_photos": "Ajiye a hotuna",
  "chat.action.save_copy": "Ajiye kwafi",
  "chat.action.forward": "Tura",
  "chat.action.select": "Zaɓi",
  "chat.select.cancel": "Soke zaɓi",
  "chat.action.reply": "Amsa",
  "chat.action.react": "Yi martani da {emoji}",
  "chat.reply.replying_to": "Ana amsa wa {name}",
  "chat.reply.cancel": "Soke amsa",
  "chat.reply.a11y": "Amsa ga {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Nuna saƙon da aka ambata",
  "chat.reaction.chip": "Martanin {emoji}",
  "chat.preview.reaction": "An yi martani da {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "An raba daga bitchat. Airhop ba zai iya buɗe shi ba.",
  "chat.remote_media.tap_load": "Taɓa don lodawa",
  "chat.remote_media.loading": "Ana lodawa…",
  "chat.remote_media.failed": "An kasa lodawa. Taɓa don sake gwadawa.",
  "chat.remote_media.internet_off": "Intanet a kashe",
  "chat.remote_media.tor_paused": "An dakatar yayin da Tor ke kunne",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Kyamara",
  "chat.attach.camera_desc": "Ɗauki hoto ko bidiyo",
  "chat.attach.camera_desc_photo": "Ɗauki hoto",
  "chat.attach.video": "Naɗa bidiyo",
  "chat.attach.video_desc": "Naɗa gajeren bidiyo",
  "chat.attach.library": "Ɗakin hotuna",
  "chat.attach.library_desc": "Zaɓa daga ɗakin hotunanku",
  "chat.attach.document": "Takarda",
  "chat.attach.document_desc": "Aika kowane fayil ko PDF",
  "chat.attach.voice": "Saƙon murya",
  "chat.attach.voice_desc": "Naɗa sannan aika saƙon murya",
  "chat.attach.ecash": "Aika ecash",
  "chat.attach.ecash_desc": "Aika sats na Cashu daga walat ɗinku",
  "chat.attach.location": "Wuri",
  "chat.attach.location_desc": "Aika inda kuke a yanzu",
  "chat.attach.live": "Watsa kai tsaye",
  "chat.attach.live_desc": "Watsa kyamararku ga mutanen da ke kusa",
  "chat.attach.title": "Haɗa",
  "chat.attach.send_anyway": "Aika duk da haka",
  "chat.attach.bitchat_unopenable": "Wataƙila ba za su iya buɗe wannan ba",
  "chat.attach.bitchat_unopenable_body":
    "{name} na amfani da bitchat, wanda ke nuna hotuna da saƙonnin murya amma yana nuna duk wani abu a matsayin fayil da ba zai iya buɗewa ba. Zai iso, amma wataƙila ba za su iya ganinsa ba.",
  "chat.attach.file": "Haɗa fayil",
  "chat.attach.unavailable": "Ba a iya haɗa fayil a nan",
  "chat.attach.not_sent": "Ba a aika abin haɗe ba",
  "chat.attach.empty_file":
    "Babu komai a cikin wannan fayil ɗin, don haka babu abin da za a aika.",
  "chat.attach.read_failed":
    "An samu matsala wajen karanta wannan fayil ɗin. Gwada wani.",
  "chat.attach.caption": "Ƙara bayani…",
  "chat.attach.send": "Aika abin haɗe",
  "chat.attach.generic": "Abin haɗe",
  "chat.video_prep.preparing": "Ana shirya bidiyo",
  "chat.video_prep.retrying": "Ana rage girmansa",
  "chat.video_prep.waiting": "Ana jiran shirya bidiyo",
  "chat.video_prep.cancel": "Dakatar da shirya wannan bidiyon",
  "chat.video_prep.too_large":
    "An kasa rage girman wannan bidiyon har zuwa yadda za a iya aika shi.",
  "chat.video_prep.unreadable": "Ba a iya buɗe wannan bidiyon ba. Gwada wani.",
  "chat.video_prep.failed":
    "An samu matsala wajen shirya wannan bidiyon. Sake gwadawa.",
  "chat.video_prep.interrupted":
    "Kun bar Airhop kafin bidiyon ya kammala. Sake gwada aika shi.",
  "chat.trim.play": "Kunna don dubawa",
  "chat.trim.pause": "Dakatar da dubawa",
  "chat.trim.start": "Farkon bidiyon",
  "chat.trim.end": "Ƙarshen bidiyon",
  "chat.media.view_full": "Duba hoto a cikakken allo",
  "chat.media.gone_photo": "Babu hoton a wannan na'urar",
  "chat.media.gone_video": "Babu bidiyon a wannan na'urar",
  "chat.media.gone_voice": "Babu saƙon muryar a wannan na'urar",
  "chat.media.gone_file": "Babu fayil ɗin a wannan na'urar",
  "chat.media.gone_note":
    "An share shi daga wannan wayar, ko ba a kawo shi daga tsohuwar wayarku ba",
  "chat.media.ask_resend": "Sake nema",
  "chat.media.resend_draft": "Za ku iya sake aiko da wannan {kind}?",
  "chat.media.kind_photo": "hoto",
  "chat.media.kind_video": "bidiyo",
  "chat.media.kind_voice": "saƙon murya",
  "chat.media.kind_file": "fayil",
  "chat.media.pause_voice": "Dakatar da saƙon murya",
  "chat.media.play_voice": "Kunna saƙon murya",
  "chat.media.pause_video": "Dakatar da bidiyo",
  "chat.media.play_video": "Kunna bidiyo",
  "chat.media.voice_back": "Koma daƙiƙa 5 baya",
  "chat.media.voice_forward": "Tsallake daƙiƙa 5 gaba",
  "chat.media.image": "Hoto",
  "chat.media.tap_load_photo": "Taɓa don loda hoto",
  "chat.media.tap_load_voice": "Taɓa don loda saƙon murya",
  "chat.media.open_document": "Buɗe {name}",
  "chat.media.document": "takarda",
  "chat.media.tap_load_video": "Taɓa don loda bidiyo",
  "chat.media.video": "Bidiyo",
  "chat.media.photo": "Hoto",
  "chat.media.close_photo": "Rufe hoto",
  "chat.media.save_photo": "Ajiye hoto a hotunanku",
  "chat.media.share_photo": "Raba hoto",
  "chat.media.saved_videos": "An ajiye a bidiyonku",
  "chat.media.saved_photos": "An ajiye a hotunanku",
  "chat.media.not_saved": "Ba a ajiye ba",
  "chat.media.cant_open": "Ba a iya buɗe fayil ba",
  "chat.media.no_app":
    "Babu wata manhaja a wannan na'urar da za ta iya buɗewa ko raba wannan fayil ɗin.",
  "chat.media.open_failed":
    "Ba a iya buɗe fayil ɗin ba. Wataƙila an share shi daga ma'ajiyar wucin gadi.",
  "media.blocked.nostr_only":
    "Kun san wannan mutumin ta sabar Nostr kawai. Rubutu kawai ake iya aikawa. Hotuna, fayiloli da saƙonnin murya na buƙatar Bluetooth.",
  "media.blocked.private_channel":
    "Abin haɗe da ake watsawa ga kowa yana da sa hannu amma ba shi da rufin sirri, don haka aika shi cikin tasha ta sirri zai bar shi a fili alhali rubutun nan yana da rufin sirri.",
  "media.blocked.private_group":
    "Abin haɗe da ake watsawa ga kowa yana da sa hannu amma ba shi da rufin sirri, don haka aika shi cikin ƙungiya ta sirri zai bar shi a fili alhali rubutun nan yana da rufin sirri.",
  "media.blocked.group_voice":
    "Murya kai tsaye na isa ga mambobin ƙungiya da ke cikin zangon Bluetooth. Babu kowa daga wannan ƙungiyar cikin zango a yanzu. Saƙon murya zuwa ƙungiya yana buƙatar intanet.",
  "media.blocked.group_voice_tor":
    "Murya kai tsaye na isa ga mambobin ƙungiya da ke cikin zangon Bluetooth. Babu kowa daga wannan ƙungiyar cikin zango a yanzu. Saƙon murya ba zai iya bi ta intanet ba yayin da Tor ke kunne.",
  "media.blocked.group_voice_off":
    "Magana a ƙungiya na amfani da murya kai tsaye, wadda aka kashe. Kunna ta a Saituna don isa ga mambobin da ke cikin zangon Bluetooth.",
  "media.blocked.location_channel":
    "Tashar wuri na isa ga mutane ta intanet, alhali hotuna, fayiloli da saƙonnin murya na tafiya ta Bluetooth, don haka ba za su taɓa isowa ba.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "An raba wuri",
  "chat.location.received_summary": "An aiko da wuri",
  "chat.location.title": "Wuri",
  "chat.location.away": "{distance} zuwa {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Buɗe a taswira",
  "chat.location.no_forward": "Ba a tura wuri",
  "chat.location.no_forward_body":
    "Ana aika wuri ga mutum ɗaya. Ku raba naku idan kuna son wani ya same shi.",
  "chat.location.no_fix": "Ba da izinin wuri don ganin nisan wannan",
  "chat.location.send_title": "Aika wurinku",
  "chat.location.send_body":
    "Za a nuna wa {name} wuri guda: inda kuke yanzu. Ba ya ci gaba da sabuntawa.",
  "chat.location.send": "Aika wuri",
  "chat.location.finding": "Ana nemo wurinku…",
  "chat.location.no_location": "An kasa samun wurinku",
  "chat.location.no_location_body":
    "Ba da izinin wuri kuma tabbatar ayyukan wuri a kunne suke, sannan sake gwadawa.",
  "chat.location.not_delivered": "An kasa aika wurinku",
  "chat.location.not_delivered_body":
    "Wuri yana da amfani ne kawai idan na yanzu ne, don haka ba a ajiye shi don daga baya ba. Sake gwadawa idan za a iya isa ga {name}.",
  "chat.location.direction.n": "arewa",
  "chat.location.direction.ne": "arewa maso gabas",
  "chat.location.direction.e": "gabas",
  "chat.location.direction.se": "kudu maso gabas",
  "chat.location.direction.s": "kudu",
  "chat.location.direction.sw": "kudu maso yamma",
  "chat.location.direction.w": "yamma",
  "chat.location.direction.nw": "arewa maso yamma",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "An buga ƙararrawa",
  "chat.ring.received_summary": "An buga muku ƙararrawa",
  "chat.ring.alert.title": "{sender} na buga muku ƙararrawa",
  "chat.ring.alert.body": "Duba saƙonninku",
  "chat.ring.alert.open": "Buɗe",
  "chat.ring.alert.snooze": "Dakatar na awa 1",
  "chat.ring.sent_snoozed": "An buga ƙararrawa · an dakatar",
  "chat.ring.sent_too_soon": "An buga ƙararrawa · ya yi wuri",
  "chat.ring.sent_not_allowed": "An buga ƙararrawa · ba a yarda ba",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Saƙon murya ba ya aiki a nan",
  "chat.voice.hold_live": "Riƙe don magana kai tsaye",
  "chat.voice.hold_record": "Riƙe don naɗa saƙon murya",
  "chat.voice.cancel_recording": "Soke naɗi",
  "chat.voice.slide_cancel": "Ja don sokewa",
  "chat.voice.release_cancel": "Saki don sokewa",
  "chat.voice.a11y_toggle": "Taɓa sau biyu don fara ko dakatar da magana.",
  "chat.voice.limit_reached": "Iyakar minti biyu ta cika, saki don aikawa",
  "chat.voice.limit_sent": "Iyakar minti biyu ta cika, an aika saƙon",
  "chat.voice.stop_send": "Dakatar da naɗi sannan aika",
  "chat.voice.not_recorded": "Ba a naɗa saƙon murya ba",
  "chat.video_note.hold": "Riƙe don naɗa saƙon bidiyo",
  "chat.video_note.a11y_toggle": "Taɓa sau biyu don fara ko dakatar da naɗi.",
  "chat.video_note.not_recorded": "Ba a naɗa saƙon bidiyo ba",
  "chat.video_note.limit_sent": "Lokaci ya ƙare, an aika saƙon bidiyo",
  "chat.video_note.a11y": "Saƙon bidiyo, taɓa sau biyu don jin sauti",
  "chat.video_note.sound_on": "Kunna sauti",
  "chat.video_note.sound_off": "Kashe sauti",
  "chat.live_video.preview": "Bidiyo kai tsaye",
  "chat.live_video.badge": "Kai tsaye",
  "chat.live_video.reconnecting": "Ana sake haɗawa…",
  "chat.live_video.a11y": "{name} na watsa kai tsaye. Taɓa sau biyu don kallo.",
  "chat.live_video.live_from": "{name} na watsa kai tsaye",
  "chat.live_video.sound": "Sauti",
  "chat.live_video.ended": "Watsawa ta ƙare",
  "chat.live_video.title": "Bidiyo kai tsaye",
  "chat.live_video.go_live": "Watsa kai tsaye",
  "chat.live_video.end": "Kammala",
  "chat.live_video.ending": "Ana kammalawa…",
  "chat.live_video.end_title": "A kammala bidiyo kai tsaye?",
  "chat.live_video.end_body":
    "Idan aka kammala, za a ajiye naɗin a wannan hirar. Idan aka yar da shi, za a gaya wa duk masu kallo su share shi.",
  "chat.live_video.discard": "Yar da",
  "chat.live_video.keep": "Ci gaba da watsawa",
  "chat.live_video.audience_room":
    "Duk wanda ke cikin zangon Bluetooth zai iya kallo.",
  "chat.live_video.audience_dm": "{name} kaɗai ke iya kallo.",
  "chat.live_video.nobody": "Babu kowa cikin zango da zai kalla a yanzu.",
  "chat.live_video.signal_good": "Yana tafiya daidai",
  "chat.live_video.signal_weak": "Yana jinkiri",
  "chat.live_video.signal_poor":
    "Ya yi jinkiri sosai don bidiyo, ana aika sauti kawai",
  "chat.live_video.mic": "Makirufo",
  "chat.live_video.no_sound": "Babu sauti",
  "chat.live_video.flip": "Sauya kyamara",
  "chat.live_video.camera_lost": "Kyamara ta tsaya, don haka watsawar ta ƙare",
  "chat.live_video.failed": "An kasa fara watsawa kai tsaye",
  "chat.live_video.kept_here":
    "Ya yi tsawo sosai da za a aika a matsayin fayil. Duk wanda ya kalla na riƙe nasa kwafin.",
  "chat.voice.lift_lock": "Ja sama don naɗa ba tare da riƙewa ba",
  "chat.voice.live_speaking": "{name} na magana",
  "chat.voice.live_ended": "An ƙare",
  "chat.voice.live_stopped": "Murya kai tsaye ta ƙare",
  "voice.unavailable": "Murya kai tsaye ba ta samuwa",
  "voice.recording_stopped": "An dakatar da naɗi",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Izinin kyamara",
  "chat.perm.camera_purpose": "ɗaukar hoto don aikawa",
  "chat.perm.photo_label": "Izinin hotuna",
  "chat.perm.photo_purpose": "zaɓar hoto ko bidiyo don aikawa",
  "chat.perm.photo_save_purpose": "ajiye wannan a hotunanku",
  "chat.perm.mic_label": "Izinin makirufo",
  "chat.perm.mic_live_purpose": "yin magana da mutanen kusa",
  "chat.perm.mic_note_purpose": "naɗa saƙon murya",
  "chat.perm.video_note_purpose": "naɗa saƙon bidiyo",
  "chat.perm.live_video_purpose": "watsa kai tsaye",
  "chat.perm.recording_stopped": "An dakatar da naɗi",
  "chat.perm.record_failed": "An kasa fara naɗi. Duba izinin makirufo.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "An ɗauka",
  "chat.ecash.reclaimed": "An janye",
  "chat.ecash.locked": "An kulle shi ga wani daban",
  "chat.ecash.claiming": "Ana ɗauka…",
  "chat.ecash.claim": "Ɗauka",
  "chat.ecash.claim_amount": "Ɗauki {amount} {unit}",
  "chat.ecash.already_claimed": "An riga an ɗauka",
  "chat.ecash.already_claimed_body":
    "Komai da ke cikin wannan token ɗin yana cikin walat ɗinku tuni, don haka ba a ƙara komai ba.",

  // ---- Chats: channel info ----
  "chat.info.about": "Game da",
  "chat.info.group_desc":
    "Ƙungiya ta sirri. Mambobinta ne kaɗai ke iya karanta ta, ta Bluetooth ko intanet.",
  "chat.info.teleported_desc":
    "Tashar wuri ta jama'a ta wannan sashen geohash. Duk wanda ke cikin sashen, a Airhop ko bitchat, na raba ta ta intanet. Kun shigo daga nesa, ba ku nan a zahiri ba.",
  "chat.info.custom_desc":
    "Tasha ta musamman. Duk wanda ya san sunan zai iya shiga daga kowace na'urar Airhop ko bitchat.",
  "chat.info.private_e2ee": "Ta sirri · rufin sirri daga farko zuwa ƙarshe",
  "chat.info.public_plain": "Ta jama'a · babu rufin sirri",
  "chat.info.teleport_privacy":
    "Wurin da kuka shiga daga nesa. Yana isa ga kowa a wannan sashen ta intanet, kuma ba ya isa ga kowa a zangon Bluetooth.",
  "chat.info.location_off_privacy":
    "Wuri a kashe yake, don haka wannan tashar na isa ga na'urorin kusa ta Bluetooth kawai. Kunna wuri don isa ga sashenta ta intanet.",
  "chat.info.invite_privacy":
    "Mutanen da kuka gayyata ta mahaɗin ne kaɗai ke iya karanta ta. Tana ɓoye ga kowa, har da mutanen da ke kusa.",
  "chat.info.public_privacy":
    "Duk wanda ya shiga zai iya karanta kowane saƙo. Yi amfani da keɓaɓɓen saƙo don hira ta sirri; keɓaɓɓun saƙonni na da rufin sirri daga farko zuwa ƙarshe.",
  "chat.info.remove_member": "Cire mamba",
  "chat.info.remove_member_body":
    "A cire {name} daga ƙungiyar? Za a sauya maɓallin ƙungiyar don kada su ƙara karanta sabbin saƙonni.",
  "chat.info.message_member": "Aika saƙo ga {name}",
  "chat.info.remove_member_a11y": "Cire {name}",
  "chat.info.no_addable":
    "Babu mutanen da za a iya ƙarawa. Dole mambobi su kasance a kusa.",
  "chat.info.teleported_tag": "{level}  ·  daga nesa",
  "chat.info.active": "Masu aiki",
  "chat.info.members": "Mambobi",
  "chat.info.bookmark": "Ajiye wannan wurin",
  "chat.info.remove_bookmark": "Cire wurin da aka ajiye",
  "chat.info.default_notice":
    "Ba za a iya fita daga tashoshin asali ba. Suna cikin ka'idar ragar Airhop.",
  "chat.info.custom_channel": "Tasha ta musamman",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Kwafi geohash",
  "chat.info.relays": "Sabobin Nostr",
  "chat.info.show_relays": "Nuna sabobin Nostr da ke gudanar da wannan tashar",
  "chat.info.relay_custom": "na musamman",
  "chat.info.relays_none": "Babu. Wannan sashen Bluetooth kawai ne a yanzu.",
  "chat.info.search_members": "Bincika mambobi",
  "chat.info.search_members_placeholder": "Bincika mambobi…",
  "chat.info.teleported": "Daga nesa",
  "chat.info.creator": "Mai ƙirƙira",
  "chat.info.no_matches": "Babu abin da ya dace",
  "chat.info.no_one_here": "Babu kowa a nan tukuna",
  "chat.info.add_members": "Ƙara mambobi",
  "chat.info.add_selected": "Ƙara mambobin da aka zaɓa",
  "chat.info.add": "Ƙara",
  "chat.info.leave_group": "Fita daga ƙungiya",
  "chat.info.leave_channel": "Fita daga tasha",
  "chat.info.leave": "Fita",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Kuna hira tun {date}",
  "chat.contact.verified_since": "An tantance tun {date}",
  "chat.contact.anonymous": "Ba a sani ba",
  "chat.contact.anonymous_desc":
    "Sunan wucin gadi na geohash, ba tare da shaida ta dindindin da za a tantance ba",
  "chat.contact.verified": "An tantance",
  "chat.contact.verified_desc": "An sikana lambarsu ta QR",
  "chat.contact.verified_desc_compared": "An kwatanta lambobi da su",
  "chat.contact.not_verified": "Ba a tantance ba",
  "chat.contact.not_verified_desc":
    "Sikana lambarsu, ko kwatanta lamba yayin kira, don tabbatar da cewa su ne da gaske",
  "chat.contact.e2ee": "Rufin sirri daga farko zuwa ƙarshe",
  "chat.contact.e2ee_nostr":
    "An naɗe shi ta NIP-17, don haka sabobin Nostr ba za su iya karanta shi ba",
  "chat.contact.e2ee_mesh":
    "Noise XX, da Double Ratchet tsakanin na'urorin Airhop",
  "chat.contact.copy_nostr": "Kwafi maɓallin jama'a na Nostr",
  "chat.contact.nostr_key": "Maɓallin jama'a na Nostr",
  "chat.contact.cell_key_note":
    "Wannan maɓallin na wurin da kuka haɗu ne. Yana canzawa idan ɗayanku ya koma wani wuri, kuma hirar na tsayawa tare da shi. Ku raba bayanan tuntuɓa da juna domin ku ci gaba da magana a ko'ina.",
  "chat.contact.peer_name": "Sunan mutum",
  "chat.contact.peer_id": "ID na raga",
  "chat.contact.rename": "Sauya suna",
  "chat.contact.rename_needs_contact":
    "Za ku iya sauya sunan mutanen da kuke da maɓallansu. Ku fara raba bayanan tuntuɓa da juna, sannan wannan zai zama sunan da ku kaɗai kuke gani.",
  "chat.contact.rename_needs_keys":
    "Babu maɓallai na wannan abokin hulɗa tukuna. Aika musu saƙo, ko sikana lambarsu, sannan za ku iya sanya musu sunan da ku kaɗai kuke gani.",
  "chat.contact.renamed_by_you": "Sunan da kuka zaɓa",
  "chat.contact.copy_peer_id": "Kwafi ID na raga",
  "chat.contact.verify": "Tantance abokin hulɗa",
  "chat.contact.allow_ring": "Ba da izinin ƙararrawa",
  "chat.contact.allow_ring_desc":
    "Bari su buga ƙararrawa a wayarku don jan hankalinku, ko da an kashe sautin wannan hirar. Yanayin shiru da “Kar a dame ni” na nan suna aiki.",
  "chat.contact.allow_ring_needs_keys":
    "Babu maɓallai na wannan abokin hulɗa tukuna. Aika musu saƙo, ko sikana lambarsu, don ba su damar buga muku ƙararrawa.",
  "chat.contact.allow_ring_master_off":
    "Babu wanda zai iya buga ƙararrawa a wayarku har sai kun kunna {setting} a Saituna.",
  "chat.contact.ring_action": "Buga ƙararrawa",
  "chat.contact.ringing": "Ana bugawa…",
  "chat.contact.ring_hint_nearby":
    "Ƙararrawa na aiki ne kawai lokacin da suke kusa",
  "chat.contact.ring_hint_not_allowed":
    "Ba su ba ku izinin buga musu ƙararrawa ba",
  "chat.contact.ring_hint_snoozed": "Sun dakatar da ƙararrawa na ɗan lokaci",
  "chat.contact.ring_hint_too_soon": "An buga musu ƙararrawa yanzu-yanzu",
  "chat.contact.ring_hint_again_in": "Sake buga ƙararrawa bayan {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Sheloli",
  "chat.notices.post_area": "Sanya shela a wannan wurin",
  "chat.notices.post_mesh": "Sanya shela a raga",
  "chat.notices.mark_urgent": "Yi alamar gaggawa",
  "chat.notices.post": "Sanya shela",
  "chat.notices.post_short": "Sanya",
  "chat.notices.delete": "Goge shela",
  "chat.notices.delete_title": "A goge wannan shelar?",
  "chat.notices.delete_body":
    "Za a nemi duk wanda ke da ita ya cire ta. Ba za a iya mayar da wannan baya ba.",
  "chat.notices.permanent": "Ta dindindin",
  "chat.notices.fades_soon": "tana gab da ɓacewa",
  "chat.notices.1_hour": "Awa 1",
  "chat.notices.6_hours": "Awa 6",
  "chat.notices.24_hours": "Awa 24",
  "chat.notices.7_days": "Kwana 7",
  "chat.notices.fading": "tana ɓacewa",
  "chat.notices.scope_geo": "Wuri",
  "chat.notices.scope_mesh": "Raga",
  "chat.notices.urgent_short": "Gaggawa",
  "chat.notices.permanent_warning":
    "Ba za ta taɓa ɓacewa ba. Ta jama'a ce kuma tana da alaƙa da wannan wurin, kuma ba za ku iya mayar da ita ba.",
  "chat.notices.none":
    "Babu sheloli tukuna. Sanya ɗaya domin ta zauna a nan ga wasu.",

  // ---- Chats: search results ----
  "chat.search.photos": "Hotuna",
  "chat.search.videos": "Bidiyo",
  "chat.search.audio": "Sauti",
  "chat.search.documents": "Takardu",
  "chat.search.links": "Mahaɗai",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Tace ta {filter}",
  "chat.search.no_photos": "Babu hotuna tukuna",
  "chat.search.no_videos": "Babu bidiyo tukuna",
  "chat.search.no_audio": "Babu sauti tukuna",
  "chat.search.no_documents": "Babu takardu tukuna",
  "chat.search.no_links": "Babu mahaɗai tukuna",
  "chat.search.no_ecash": "Babu ecash tukuna",
  "chat.search.no_photos_matching": "Babu hotuna masu dacewa da “{query}”",
  "chat.search.no_videos_matching": "Babu bidiyo masu dacewa da “{query}”",
  "chat.search.no_audio_matching": "Babu sauti mai dacewa da “{query}”",
  "chat.search.no_documents_matching": "Babu takardu masu dacewa da “{query}”",
  "chat.search.no_links_matching": "Babu mahaɗai masu dacewa da “{query}”",
  "chat.search.no_ecash_matching": "Babu ecash mai dacewa da “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} daga {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} da kuka aika",
  "chat.search.section_chats": "Hirarraki",
  "chat.search.section_messages": "Saƙonni",
  "chat.search.section_notices": "Sheloli",
  "chat.search.hint": "Bincika saƙonni da hirarraki, ko zaɓi tacewa a sama.",
  "chat.search.no_results": "Babu sakamako don “{query}”",
  "chat.search.open_chat": "Buɗe {name}",
  "chat.search.message_a11y": "{chat}, saƙo daga {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, saƙonku: {snippet}",
  "chat.search.notice_a11y": "Shela a {chat} daga {author}: {snippet}",
  "chat.search.urgent": "Gaggawa ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Yi alamar an karanta duka",
  "chat.notif.clear_list": "Share jeri",
  "chat.notif.title": "Sanarwa",
  "chat.notif.clear_short": "Share",
  "chat.notif.close": "Rufe sanarwa",
  "chat.notif.none": "Babu sanarwa tukuna",
  "chat.notif.none_desc":
    "Saƙonni, ambato, da sheloli daga tashoshinku da hirarrakinku za su bayyana a nan.",
  "chat.notif.new": "Sabo",
  "chat.notif.notice_in": "shela a {channel}",
  "chat.notif.in_room": "a {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Tura zuwa…",
  "chat.forward.to": "Tura zuwa {name}",
  "chat.forward.cant_send_here": "Ba za a iya turawa a nan ba",
  "chat.forward.cant_send_to": "Ba za a iya turawa zuwa {name} ba",
  "chat.forward.too_long_for_dm":
    "Ya yi tsawo sosai don keɓaɓɓen saƙo. Tura shi zuwa tasha ko ƙungiya maimakon haka.",
  "chat.forward.too_long_for_public":
    "Ya yi tsawo sosai don ɗakin jama'a, inda za a ɓoye shi a matsayin saƙon banza. Tura shi zuwa ƙungiya maimakon haka.",
  "chat.forward.channels": "Tashoshi",
  "chat.forward.groups": "Ƙungiyoyi",
  "chat.forward.locations": "Wurare",
  "chat.forward.dms": "Keɓaɓɓun saƙonni",
  "chat.forward.none": "Babu wasu hirarraki tukuna",
  "chat.forward.app_row": "Ba a tura ba",
  "chat.forward.app_row_body":
    "Wannan layin daga Airhop ne, ba daga mutum ba, don haka babu abin da za a tura.",
  "chat.forward.has_ecash":
    "Wannan yana ƙunshe da ecash, kuma duk wanda ya fara ɗaukarsa ne zai riƙe kuɗin, don haka ba a tura shi ba.",
  "chat.forward.public_title": "A tura zuwa {name}?",
  "chat.forward.public_mesh_body":
    "Duk wanda ke kusa zai iya karanta shi a can, kuma ba za a iya mayar da shi ba.",
  "chat.forward.public_geo_body":
    "Duk wanda ke wannan wurin zai iya karanta shi a can, har ma a sabobin Nostr na jama'a, kuma ba za a iya mayar da shi ba.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Ana kunna raga…",
  "mesh.banner.no_bluetooth": "Babu Bluetooth a wannan na'urar · intanet kawai",
  "mesh.banner.bluetooth_off": "Bluetooth a kashe · raga ba ta aiki",
  "mesh.banner.bluetooth_off_wifi": "Bluetooth a kashe · raga na aiki ta Wi-Fi",
  "mesh.banner.permission_needed": "Ana buƙatar izinin Bluetooth",
  "mesh.banner.blocked": "An toshe Bluetooth · ba da izini a Saituna",
  "mesh.banner.advertising_unsupported":
    "Wannan wayar na ganin wasu amma ba za a iya gano ta ba",
  "mesh.banner.paused": "An dakatar da raga · ba ku nan",
  "mesh.banner.location_off":
    "Wuri a kashe · tashoshin wuri na isa ga na kusa kawai",
  "mesh.banner.battery_saver": "Mai ajiye batir · ana sikani lokaci-lokaci",
  "mesh.banner.wipe_incomplete":
    "Shafewa ba ta kammala ba · wasu bayanai na iya saura, sake buɗewa zai sake gwadawa",
  "mesh.banner.identity_elsewhere":
    "Shaidarku na kan wata waya ma · shafe wadda ba ku amfani da ita",
  "mesh.banner.wifi_off": "Wi-Fi a kashe · manyan fayiloli na tafiya a hankali",
  "mesh.banner.clock_skew":
    "Agogon wannan wayar ba daidai ba ne · saita kwanan wata da lokaci zuwa atomatik",
  "mesh.banner.internet_off": "Intanet a kashe · Bluetooth kawai",
  "mesh.banner.relaying": "Babu mutane a kusa · ana isarwa ta Nostr",
  "mesh.banner.tor": "Tor a kunne · ana tura zirga-zirgar intanet ta Tor",
  "mesh.banner.tor_starting": "Ana kunna Tor · ana haɗawa",
  "mesh.banner.tor_blocked": "Tor ya kasa haɗawa · raga na aiki har yanzu",
  "mesh.banner.gateway":
    "Ƙofar intanet a kunne · ana isar da saƙonnin mutanen kusa",
  "mesh.banner.bridge": "Gadar raga a kunne · an haɗa hirar jama'a",
  "mesh.banner.background_limits":
    "{brand} na iya dakatar da raga a bayan fage",
  "mesh.banner.action.turn_on": "Kunna",
  "mesh.banner.action.allow": "Ba da izini",
  "mesh.banner.action.resume": "Ci gaba",
  "mesh.banner.action.fix": "Gyara",
  "mesh.banner.hint.resume": "Yana sake kunna raga",
  "mesh.banner.hint.enable_bluetooth": "Yana roƙon Android ya kunna Bluetooth",
  "mesh.banner.hint.app_settings": "Yana buɗe izinin Airhop a saitunan waya",
  "mesh.banner.hint.battery_settings":
    "Yana buɗe saitunan ayyukan bayan fage na wannan wayar",
  "mesh.banner.hint.tor_settings": "Yana buɗe saitunan Tor na Airhop",
  "mesh.banner.hint.enable_location":
    "Yana neman izinin wuri, ko ya bayyana yadda za a ba da shi a Saituna",
  "mesh.banner.dismiss": "Rufe: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Yana ɓoye wannan bayani har abada",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Ana neman mutanen kusa…",
  "mesh.radar.starting": "Ana kunna raga…",
  "mesh.radar.no_bluetooth": "Babu Bluetooth a wannan na'urar",
  "mesh.radar.bluetooth_off": "Bluetooth a kashe · ba a sikani",
  "mesh.radar.permission_needed": "Ana buƙatar izinin Bluetooth",
  "mesh.radar.blocked": "An toshe Bluetooth",
  "mesh.radar.hint_rings": "Da'irori na nuna ƙarfin siginar BLE, ba nisa ba",
  "mesh.radar.hint_checking": "Ana duba Bluetooth da izini",
  "mesh.radar.hint_internet": "Saƙonni na ci gaba da tafiya ta intanet",
  "mesh.radar.hint_turn_on": "Kunna Bluetooth don gano mutane",
  "mesh.radar.hint_allow": "Ba da izinin Bluetooth don gano mutane",
  "mesh.radar.hint_allow_settings":
    "Ba da izinin Bluetooth a Saituna don gano mutane",
  "mesh.radar.signal_strong": "Mai ƙarfi",
  "mesh.radar.signal_medium": "Matsakaici",
  "mesh.radar.signal_weak": "Mara ƙarfi",
  "mesh.radar.you_center": "Ku, a tsakiyar raga",
  "mesh.radar.sonar_hint":
    "Yana kunna sautin sonar. Sikanin na gudana a kai a kai tuni.",
  "mesh.radar.paused": "An dakatar da raga · ba ku nan",
  "mesh.radar.ring_hint": "Matsayin da'ira na nuna ƙarfin sigina, ba nisa ba",
  "mesh.radar.set_online":
    "Saita matsayinku zuwa “A kan layi” a shafin Bayananku don gano mutane",
  "mesh.radar.peer_in_range": "{name}, cikin zango",
  "mesh.radar.peer_recent": "{name}, an gani kwanan nan",
  "mesh.radar.relay_in_range": "{name}, na'urar isarwa, cikin zango",
  "mesh.radar.relay_recent": "{name}, na'urar isarwa, an gani kwanan nan",
  "mesh.radar.peer_hint":
    "Yana buɗe zaɓuɓɓukan aika saƙo ko biyan wannan mutumin",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Babu mutane a kusa",
  "mesh.peer.none_desc":
    "Sauran na'urorin Airhop ko bitchat da ke cikin zangon Bluetooth za su bayyana a nan.",
  "mesh.peer.id_copied": "An kwafe ID na raga",
  "mesh.peer.copy_id": "Kwafi ID na raga",
  "mesh.peer.their_name": "Laƙabi: {name}",
  "mesh.peer.in_range": "Cikin zango",
  "mesh.peer.relay": "Na'urar isarwa",
  "mesh.peer.relay_body":
    "Rediyo ne da wani ya bari yana aiki don faɗaɗa ragar. Yana kai saƙonnin da ba zai iya karantawa ba. Babu kowa a nan da za a aika wa saƙo.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, na'urar isarwa",
  "mesh.peer.send_dm": "Aika keɓaɓɓen saƙo",
  "mesh.peer.message": "Aika saƙo",
  "mesh.peer.send_sats": "Aika ecash",
  "mesh.peer.view_peer_online": "Duba mutum {name}, a kan layi",
  "mesh.peer.view_relay_online":
    "Duba mutum {name}, a kan layi, na'urar isarwa",
  "mesh.peer.last_seen_at": "An gani a ƙarshe {ago}",
  "mesh.peer.direct": "Haɗi kai tsaye",
  "mesh.peer.check_distance": "Duba nisa",
  "mesh.peer.checking": "Ana dubawa",
  "mesh.peer.no_reply": "Babu amsa",
  "mesh.peer.no_reply_hint":
    "Wataƙila sun koma wani wuri, ko manhajarsu ba ta amsawa",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Yanki",
  "mesh.level.province": "Lardi",
  "mesh.level.city": "Birni",
  "mesh.level.neighborhood": "Unguwa",
  "mesh.level.block": "Layi",
  "mesh.level.building": "Gini",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Ana iya kashewa",
  "wallet.balance.unit_hint": "Yana sauyawa tsakanin satoshi da bitcoin",
  "wallet.balance.a11y": "Ragowar kuɗi {value} {unit}",
  "wallet.balance.locked":
    "Ma'ajiyar walat na kulle. Ana ajiye ecash ɗinku a fayil mai rufin sirri wanda maɓallinsa ke cikin ma'ajiyar maɓallai ta na'urar, kuma an kasa buɗe shi. Buɗe na'urar, sannan sake buɗe Airhop.",
  "wallet.balance.tor_blocked":
    "Tor a kunne yake, don haka an toshe haɗi da masu buga ecash: da ya bi buɗaɗɗiyar intanet, da ya haɗa adireshin IP ɗinku da ecash ɗinku. Aikawa da karɓa ta raga na aiki har yanzu. Don isa ga masu buga ecash duk da haka, kunna {setting} a Saituna.",
  "wallet.balance.offline":
    "Babu intanet. Har yanzu ana iya biyan mutanen da ke kusa da aika token.",
  "wallet.balance.internet_off":
    "An kashe intanet, don haka walat ɗin na aiki a kusa kawai. Kunna {setting} a Saituna don isa ga masu buga ecash.",
  "wallet.balance.unconfirmed_note":
    "{amount} da mai buga ecash bai tabbatar ba tukuna",
  "wallet.balance.reserved_note":
    "{amount} an keɓe don aikawar da ke kan hanya",
  "wallet.balance.other_mint_note":
    "{amount} a wani asusu na daban na mai buga ecash",
  "wallet.balance.test_mint_note":
    "Ya ƙunshi kuɗin wasa daga mai buga ecash na gwaji. Ba bitcoin ba ne, kuma ba za a iya fitar da shi a matsayin kuɗi ba.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Aika token na ecash, ba ya aiki idan babu ragowar kuɗi",
  "wallet.action.scan": "Sikana",
  "wallet.action.scan_a11y": "Sikana token, buƙatar biya ko npub",
  "wallet.choose.paste": "Liƙa token",
  "wallet.choose.paste_desc": "Yana aiki babu intanet",
  "wallet.choose.scan": "Sikana lambar QR",
  "wallet.choose.scan_desc": "Token na Cashu daga kowane walat",
  "wallet.choose.topup": "Ƙara kuɗi ta Lightning",
  "wallet.choose.topup_desc":
    "Cika buƙatar biya daga kowane walat na Lightning",
  "wallet.choose.token": "Ƙirƙiri token",
  "wallet.choose.token_desc": "Raba shi ko nuna lambar QR, ko da babu intanet",
  "wallet.choose.zap": "Aika zap ga abokin hulɗa na Nostr",
  "wallet.choose.zap_desc": "Zuwa npub ɗinsu, ta intanet",
  "wallet.choose.invoice": "Cika buƙatar biya ta Lightning",
  "wallet.choose.invoice_desc": "Fitar da kuɗi zuwa kowane walat na Lightning",
  "wallet.choose.tor_paused": "An dakatar yayin da Tor ke kunne",
  "wallet.choose.offline": "Yana buƙatar intanet",
  "wallet.choose.internet_off": "Intanet a kashe",
  "wallet.choose.needs_mint": "Ƙara mai buga ecash da farko",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "An kasa haɗa token ɗin",
  "wallet.send.unverified_note":
    "Wani ɓangare na wannan biya ecash ne da mai buga ecash bai tabbatar ba tukuna.",
  "wallet.send.title": "Aika ecash",
  "wallet.send.amount_in": "Adadi cikin {unit}",
  "wallet.send.body":
    "Ana haɗa shi ba tare da intanet ba daga ecash ɗin da kuke da shi tuni. Babu abin da zai bar ragowar kuɗinku dindindin sai kun tabbatar an isar da token ɗin.",
  "wallet.send.fee_note":
    "{spend} {unit} zai fita daga ragowar kuɗinku; ƙarin {fee} na rufe kuɗin aikin mai buga ecash, wanda in ba haka ba mai karɓa ne zai biya",
  "wallet.send.qr_too_big":
    "An raba wannan token cikin tsabar kuɗi da yawa da ba za su shiga lambar QR ba. Maimakon haka, raba shi ko kwafe shi, ko sabunta a wurin mai buga ecash don haɗa su wuri ɗaya.",
  "wallet.send.bearer_note":
    "Duk wanda ke riƙe da wannan rubutu, kuɗin nasa ne. An keɓe tsabar kuɗin ne, ba a kashe su ba: idan bai kai ga kowa ba, za a iya janye su a Hada-hada.",
  "wallet.send.qr_too_big_short":
    "An raba wannan token cikin tsabar kuɗi da yawa da ba za su shiga lambar QR ba. Maimakon haka, raba shi ko kwafe shi.",
  "wallet.send.scan_note":
    "Bari su sikana wannan da walat ɗinsu. Ana iya janye shi har sai kun yi alamar an karɓa.",
  "wallet.send.mesh_note":
    "Token ɗin zai tafi a matsayin keɓaɓɓen saƙo mai rufin sirri ta raga. Ba a buƙatar intanet.",
  "wallet.send.no_peers_note":
    "Buɗe shafin Raga don nemo na'urorin da ke kusa, ko raba token ɗin ta wata hanya.",
  "wallet.send.send_to": "Aika ga {name}",
  "wallet.send.memo": "Bayani (na zaɓi, yana tafiya tare da token ɗin)",
  "wallet.send.building": "Ana haɗa token…",
  "wallet.send.build": "Haɗa token",
  "wallet.send.inexact_body":
    "Idan babu intanet, tsabar kuɗinku ba za su iya haɗa daidai {amount} {unit} ba. Mafi ƙanƙantar token da za a iya haɗawa shi ne {spend} {unit}, kuma babu canji idan babu intanet: ƙarin {extra} {unit} zai tafi ga mai karɓa.",
  "wallet.send.send_amount": "Aika {amount}",
  "wallet.send.sent_to": "An aika {amount} {unit} ga {name}",
  "wallet.send.sent_to_body":
    "{route} Ana iya janye shi a Hada-hada har sai kun tabbatar an karɓa, ko har sai mai buga ecash ya ba da rahoton an musanya token ɗin.",
  "wallet.send.copy_token": "Kwafi token",
  "wallet.send.share_token": "Raba token",
  "wallet.send.open_in_wallet": "Buɗe wannan token a wani walat",
  "wallet.send.open_in_wallet_short": "Buɗe a walat",
  "wallet.send.to_peer": "Aika token ga mutumin da ke kusa",
  "wallet.send.to_peer_short": "Aika ga mutum",
  "wallet.send.mark_delivered": "Yi alamar an karɓa",
  "wallet.send.they_got_it": "Sun karɓa",
  "wallet.send.keep_pending": "Bar wannan aikawa a jira",
  "wallet.send.decide_later": "Yanke shawara daga baya",
  "wallet.send.no_peers": "Babu mutane cikin zango",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Wannan biyan da kuka yi ne",
  "wallet.receive.own_payment_body":
    "Har yanzu an keɓe waɗannan tsabar kuɗi don aikawar da ba ku kammala ba, don haka babu abin ɗauka. Yi amfani da “Janye” a kan wannan biyan don mayar da su cikin ragowar kuɗinku nan take.",
  "wallet.receive.already_have": "Tuni yana cikin walat ɗinku",
  "wallet.receive.already_have_body":
    "Duk abin da ke cikin wannan token an riga an ajiye shi a nan, don haka ba a ƙara komai ba. Ba a sauya ragowar kuɗi ba.",
  "wallet.receive.claiming": "Har yanzu ana jiran mai buga ecash",
  "wallet.receive.claiming_body":
    "Mai buga ecash bai tabbatar da ɗaukar wannan token da aka yi a baya ba tukuna, don haka ba a aika sabon abu ba. Walat ɗin zai daidaita shi da kansa. Idan mai buga ecash bai karɓe shi ba kwata-kwata, za a iya sake ɗaukarsa.",
  "wallet.receive.stored_unconfirmed":
    "An ajiye daga {mint}, amma ba a tabbatar da shi a wurin mai buga ecash ba tukuna ({reason}).",
  "wallet.receive.offline": "babu intanet",
  "wallet.receive.redeemed_here":
    "An musanya a {mint}. Wannan ecash naku ne kaɗai yanzu: kwafin mai aikawa ba ya aiki kuma.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "An musanya a {mint}. Yanzu akwai hujja cewa naku ne: kwafin wannan token da ke hannun mai aikawa ba ya aiki kuma.",
  "wallet.receive.pending_unconfirmed":
    "An ajiye daga {mint}, amma mai buga ecash bai tabbatar cewa ba a kashe shi ba tukuna. Sa hannun da ke kansa sahihi ne, don haka token ɗin na gaske ne. Za a tabbatar da shi a wurin mai buga ecash da kansa da zarar kun samu intanet.",
  "wallet.receive.dleq_ok":
    "Sa hannun mai buga ecash sahihi ne, don haka token ɗin na gaske ne.",
  "wallet.receive.dleq_warning":
    "Har sai an tabbatar da shi ta intanet, a ƙa'ida mai yiwuwa mai aikawa ya riga ya kashe shi a wani wuri.",
  "wallet.receive.failed": "An kasa karɓa",
  "wallet.receive.title": "Karɓi ecash",
  "wallet.receive.body":
    "Liƙa token na Cashu. Idan akwai intanet, ana musanya shi a wurin mai buga ecash nan take; idan babu, ana ajiye shi kuma a tabbatar da shi a wurin mai buga ecash da kansa da zarar kun samu intanet.",
  "wallet.receive.scan": "Sikana lambar QR ta ecash",
  "wallet.receive.receiving": "Ana karɓa…",
  "wallet.receive.paste": "Liƙa daga allon kwafi",
  "wallet.receive.trust_mint_body":
    "Ƙara {mint} ne kawai idan kun amince da wanda ke gudanar da shi: mai buga ecash ne ke riƙe da Bitcoin da ke goyon bayan ecash ɗinku. Ƙara shi na buƙatar intanet sau ɗaya; bayan haka, za a iya karɓar token ɗinsa ba tare da intanet ba.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "An karɓi nutzap daga {from}… kuma an musanya shi cikin walat ɗinku.",
  "wallet.zap.title": "Aika zap ga shaidar Nostr",
  "wallet.zap.not_npub": "ba npub ba ne",
  "wallet.zap.bad_key": "maɓalli mara kyau",
  "wallet.zap.invalid_pubkey": "Maɓallin jama'a mara inganci",
  "wallet.zap.invalid_pubkey_body":
    "Shigar da npub1… ko maɓallin jama'a na Nostr a hex mai harafi 64.",
  "wallet.zap.sent": "An aika nutzap",
  "wallet.zap.body":
    "Idan suna wallafa bayanan nutzap na NIP-61, ana kulle ecash ɗin ga maɓallinsu ta yadda babu wani da zai iya kashe shi, kuma ba za a iya janye shi ba. Idan ba haka ba, zai tafi a matsayin token da za a iya janyewa. Za a sanar da ku abin da ya faru.",
  "wallet.zap.contact": "Aika zap ga {name}",
  "wallet.zap.pubkey_placeholder": "npub1… ko hex mai harafi 64",
  "wallet.zap.sending": "Ana aikawa…",
  "wallet.nostr.copied_body":
    "Ba da wannan ga wani, kuma za su iya aiko muku zap daga Airhop ko kowane walat na Nostr, ba tare da buƙatar Bluetooth ba.",
  "wallet.nostr.copy_key":
    "Kwafi maɓallinku na Nostr don mutane su iya aiko muku zap",
  "wallet.nostr.your_key": "Maɓallinku na Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "An ƙara mai buga ecash",
  "wallet.mint.add_failed": "An kasa ƙara mai buga ecash",
  "wallet.mint.added_named": "An ƙara {name}",
  "wallet.mint.added_body":
    "{mint} na buga {units}. An adana maɓallan mai buga ecash ɗin a wannan na'urar, don haka yanzu za a iya tantance token ɗinsa ko da babu intanet.",
  "wallet.mint.remove_plain":
    "A cire {mint} daga walat ɗinku? Maɓallan mai buga ecash ɗin da aka adana su ma za su tafi, don haka idan babu intanet ba za a ƙara iya tantance token ɗinsa ba.",
  "wallet.mint.remove_holdings":
    "{mint} na riƙe da:\n{holdings}\nCirewa zai goge duk wannan daga wannan na'urar. Fitar da shi ko aika shi tukuna.",
  "wallet.mint.title": "Masu buga ecash",
  "wallet.mint.none_desc":
    "Mai buga ecash na bugawa da musanya ecash ɗinku. Ƙara ɗaya domin ƙara kuɗi ta Lightning ko karɓar token daga gare shi.",
  "wallet.mint.add": "Ƙara mai buga ecash",
  "wallet.mint.add_body":
    "Mai buga ecash ne ke riƙe da Bitcoin da ke goyon bayan ecash ɗinku, don haka zaɓi wanda za ku amince da shi da kuɗin da kuke ajiyewa a wurinsa. Ana duba URL ɗin kafin a ajiye shi. Gudanar da naku da Nutshell idan ba ku son amincewa da kowa.",
  "wallet.mint.consolidate_body":
    "Token zai iya ambaton mai buga ecash ɗaya kawai, don haka idan kuɗinku sun warwatse a wurin masu buga ecash da dama, ba za a iya biyan adadin da ya fi abin da mafi girmansu ke riƙe ba. Airhop zai iya matsar da su: kowane ɗaya daga cikin sauran zai cika buƙatar biya ta Lightning da wanda kuka zaɓa ya bayar. Akwai ɗan ƙaramin kuɗin hanya, kuma ana buƙatar intanet.",
  "wallet.mint.add_short": "Ƙara mai buga ecash",
  "wallet.mint.checking": "Ana dubawa…",
  "wallet.mint.remove_with_balance": "A cire mai buga ecash da ke da kuɗi?",
  "wallet.mint.remove": "Cire mai buga ecash",
  "wallet.mint.delete_anyway": "Goge duk da haka",
  "wallet.mint.consolidate": "Matsar da duk kuɗi zuwa mai buga ecash ɗaya",
  "wallet.mint.confirm_with": "Duba ragowar kuɗi a {mint}",
  "wallet.mint.available_amount": "Akwai {amount} {unit}",
  "wallet.mint.move_everything_to": "Matsar da komai zuwa {mint}",
  "wallet.mint.consolidate_title": "Matsar zuwa mai buga ecash ɗaya",
  "wallet.mint.moving": "Ana matsarwa…",
  "wallet.mint.move": "Matsar",
  "wallet.mint.moved": "An matsar",
  "wallet.mint.moved_body":
    "Yanzu {amount} {unit} na wurin {mint}, bayan an biya {fees} {unit} na kuɗin hanyar Lightning.",
  "wallet.mint.nothing_moved": "Ba abin da aka matsar",
  "wallet.mint.move_pending": "Yana kan hanya",
  "wallet.mint.deposit_pending":
    "An fitar da {amount} {unit} daga {mint}, kuma kuɗin na kan hanyar zuwa {target}. Za su iso da zarar an ɗauki kuɗin da aka tura, wanda walat ɗin ke ci gaba da sake gwadawa.",
  "wallet.mint.destination": "· makoma",
  "wallet.mint.will_move": "· za a matsar",
  "wallet.mint.issued_by": "Mai bugawa",
  "wallet.mint.test_badge": "Gwaji",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Ƙarin kuɗin walat na Airhop",
  "wallet.ln.invoice_failed": "An kasa ƙirƙirar buƙatar biya",
  "wallet.ln.price_failed": "An kasa kimanta farashin wannan buƙatar biya",
  "wallet.ln.paid": "An biya",
  "wallet.ln.deposit_credited":
    "An cika buƙatar biya, kuma an buga {amount} {unit} a {mint}. An tabbatar da wannan kuɗin: za ku iya kashe su ko da babu intanet nan take.",
  "wallet.ln.withdrawn":
    "An biya {amount} {unit} ta Lightning. Mai buga ecash ya karɓi {fee} {unit} a matsayin kuɗin hanya.",
  "wallet.ln.withdrawn_with_change":
    "An biya {amount} {unit} ta Lightning. Mai buga ecash ya karɓi {fee} {unit} a matsayin kuɗin hanya, kuma ya mayar da {change} {unit} daga ajiyar cikin ragowar kuɗinku.",
  "wallet.ln.payment_failed": "An kasa biya",
  "wallet.ln.deposit_body":
    "Mai buga ecash zai ba ku buƙatar biya. Cika ta daga kowane walat na Lightning, kuma sats ɗin za su dawo a matsayin ecash da za ku iya kashewa ba tare da intanet ba.",
  "wallet.ln.pay_invoice_for":
    "Cika wannan buƙatar biya ta {amount} {unit}. Walat ɗin na jiran biyan, kuma zai samar muku da ecash ɗinku da kansa.",
  "wallet.ln.expired_body":
    "Lokacin wannan buƙatar biya ya ƙare. Idan kun riga kun cika ta, za a ƙara kuɗin cikin ragowar kuɗinku da kansa.",
  "wallet.ln.waiting_expires":
    "Ana jiran biya · lokaci zai ƙare cikin {countdown}",
  "wallet.ln.withdraw_body":
    "Liƙa buƙatar biya ta bolt11, kuma mai buga ecash zai cika ta daga ecash ɗinku. Za a fara faɗa muku ajiyar kuɗin hanya; duk abin da hanyar ba ta yi amfani da shi ba zai dawo cikin ragowar kuɗinku.",
  "wallet.ln.up_to": "har zuwa {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Biya {amount} {unit}",
  "wallet.ln.deposit_title": "Ƙara kuɗi ta Lightning",
  "wallet.ln.amount_placeholder": "Adadi cikin sats",
  "wallet.ln.requesting": "Ana nema…",
  "wallet.ln.get_invoice": "Samo buƙatar biya",
  "wallet.ln.copy_invoice": "Kwafi buƙatar biya",
  "wallet.ln.open_wallet": "Buɗe a walat na Lightning",
  "wallet.ln.open_wallet_short": "Buɗe a walat",
  "wallet.ln.waiting": "Ana jiran biya…",
  "wallet.ln.new_invoice": "Ƙirƙiri sabuwar buƙatar biya",
  "wallet.ln.new_invoice_short": "Sabuwar buƙatar biya",
  "wallet.ln.withdraw_title": "Fitar zuwa Lightning",
  "wallet.ln.scan_invoice": "Sikana lambar QR ta buƙatar biya ta Lightning",
  "wallet.ln.paid_from": "An biya daga",
  "wallet.ln.invoice": "Buƙatar biya",
  "wallet.ln.routing_reserve": "Ajiyar kuɗin hanya",
  "wallet.ln.reserved": "An keɓe daga ragowar kuɗi",
  "wallet.ln.paying": "Ana biya…",
  "wallet.ln.get_quote": "Samo farashi",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "An kasa saita kwafin ajiya",
  "wallet.backup.on": "Kwafin ajiya a kunne",
  "wallet.backup.on_body":
    "Yanzu za a iya sake gina ragowar kuɗinku daga waɗannan kalmomi goma sha biyu.\n\nDuk abin da wani ya ba ku zai kasance a waje da kalmomin har sai kun sabunta a wurin mai buga ecash, kuma dawo da kuɗin na buƙatar jerin masu buga ecash ɗinku, don haka ku ajiye shi a rubuce kusa da kalmomin.",
  "wallet.backup.no_phrase": "Babu kalmomin da aka ajiye",
  "wallet.backup.no_phrase_body":
    "An kasa karanta kalmomin dawowa daga ma'ajiyar maɓallai ta na'urar. Buɗe na'urar, sannan sake gwadawa.",
  "wallet.backup.replace_title": "A maye gurbin kalmomin dawowa na yanzu?",
  "wallet.backup.replace_body":
    "Kuna da kalmomin dawowa tuni. Dawo da walat da wasu kalmomi daban zai maye gurbinsu. Tsabar kuɗin da tsofaffin kalmomin suka riga suka rufe za su ci gaba da zama abin kashewa a wannan na'urar, amma ba za a ƙara iya dawo da su ba, don haka ku tabbatar kun rubuta tsofaffin kalmomin kafin ku ci gaba.",
  "wallet.backup.replace": "Maye gurbi",
  "wallet.backup.replace_unseen_body":
    "Wannan walat na da kalmomin dawowa tuni, waɗanda aka ƙirƙira muku lokacin da aka saita shi, kuma a ƙarƙashinsu aka ƙirƙiri tsabar kuɗinku. Dawo da walat da wasu kalmomi daban zai maye gurbinsu dindindin. Tsabar kuɗin za su ci gaba da zama abin kashewa a wannan na'urar, kuma za su koma ƙarƙashin sabbin kalmomin a lokaci na gaba da aka sabunta kowane mai buga ecash.",
  "wallet.backup.invalid_phrase": "Waɗannan kalmomin ba su da inganci",
  "wallet.backup.invalid_phrase_body":
    "Kalmomin na da lambar dubawa a ciki, kuma waɗannan ba su wuce ta ba. Duba ko akwai kalmar da aka rubuta ba daidai ba, ko wadda ta ɓace, ko aka musanya wurinta.",
  "wallet.backup.not_bip39":
    "Waɗannan ba kalmomin BIP-39 ba ne: {words}. Duba rubutunsu.",
  "wallet.backup.add_mint_first": "Ƙara mai buga ecash da farko",
  "wallet.backup.add_mint_first_body":
    "Dawo da walat na aiki ne ta hanyar tambayar mai buga ecash waɗanne tsabar kuɗi ya sa wa hannu domin ku, don haka ana buƙatar sanin wanda za a tambaya. Ƙara masu buga ecash da kuke amfani da su, sannan dawo da walat.",
  "wallet.backup.restore_failed": "An kasa dawo da walat",
  "wallet.backup.phrase": "Kalmomin dawowa",
  "wallet.backup.auth_prompt": "Tabbatar cewa ku ne don nuna kalmomin dawowa",
  "wallet.backup.state_unconfirmed":
    "Kwafin ajiya a kunne amma ba a tabbatar ba",
  "wallet.backup.state_off": "Kwafin ajiya a kashe",
  "wallet.backup.badge_on": "A kunne",
  "wallet.backup.badge_unconfirmed": "Ba a tabbatar ba",
  "wallet.backup.badge_off": "A kashe",
  "wallet.backup.view": "Duba kalmomin dawowa",
  "wallet.backup.setup": "Saita kalmomin dawowa",
  "wallet.backup.view_short": "Duba kalmomin",
  "wallet.backup.setup_short": "Saita",
  "wallet.backup.restore": "Dawo da walat daga kalmomin dawowa",
  "wallet.backup.restore_short": "Dawo da walat",
  "wallet.backup.setup_title": "Saita kalmomin dawowa",
  "wallet.backup.on_body_short":
    "Za a iya sake gina ragowar kuɗinku a sabuwar na'ura daga kalmominku goma sha biyu.",
  "wallet.backup.unconfirmed_body":
    "Ba ku taɓa tabbatar da rubutaccen kwafi ba. A yanzu kalmomin na kan wannan wayar kawai, alhali an yi kwafin ajiya ne domin ya tsira ko da wayar ta ɓace. Duba kalmomin, sannan rubuta su.",
  "wallet.backup.not_covered":
    "Ba a rufe {amount} ba tukuna. Tsabar kuɗin da aka ba ku na ɗauke da sirrin wanda ya aiko su, don haka sai an musanya su ne za su shiga ƙarƙashin kalmominku. Sabunta mai buga ecash don tsare su.",
  "wallet.backup.off_body":
    "Ecash ɗinku na kan wannan wayar kawai. Idan kuka rasa ta, babu wanda zai iya dawo da kuɗin, har da ku. Kalmomin dawowa kalmomi goma sha biyu ne da za su iya sake gina ragowar kuɗinku a ko'ina.",
  "wallet.backup.about_to_see":
    "Za ku ga kalmomi goma sha biyu yanzu. Su ne kuɗin.",
  "wallet.backup.exact_order":
    "Kalmomi goma sha biyu, a wannan tsari daidai. Duk wanda ke da su ya mallaki ragowar kuɗinku.",
  "wallet.backup.verify_body":
    "Kalmomin da ba wanda ya rubuta sun fi rashin kalmomi muni, domin suna kama da kariya da babu ita. Kalmomi biyu don tabbatarwa.",
  "wallet.backup.verify_mismatch":
    "Wannan bai yi daidai ba. Duba abin da kuka rubuta.",
  "wallet.backup.restore_body":
    "Shigar da kalmomin goma sha biyu. Airhop zai sake samar da tsabar kuɗinku, kuma ya tambayi kowane mai buga ecash waɗanne daga cikinsu ya sa wa hannu, don haka kuɗin za su dawo daga bayanan da mai buga ecash ke ajiyewa.",
  "wallet.backup.warn_secret":
    "Duk wanda ya karanta su zai iya kwashe ragowar kuɗinku. Kada a ɗauki hotonsu na allo, kuma kada a ajiye su a wannan wayar.",
  "wallet.backup.warn_paper":
    "Rubuta su a takarda, kuma ajiye su a wuri mai tsaro. Airhop ba zai iya sake nuna muku su ba idan wayar ta ɓace.",
  "wallet.backup.warn_scope":
    "Suna sake gina ecash ɗinku ne kawai. Shaidarku, hirarraki da abokan hulɗa ba sa cikin wannan.",
  "wallet.backup.warn_mints":
    "Dawo da walat na buƙatar tambayar mai buga ecash waɗanne tsabar kuɗi ya sa wa hannu, don haka ku rubuta jerin masu buga ecash ɗinku kusa da kalmomin.",
  "wallet.backup.preparing": "Ana shiryawa…",
  "wallet.backup.show_phrase": "Nuna kalmomina",
  "wallet.backup.your_phrase": "Kalmominku na dawowa",
  "wallet.backup.write_down": "Rubuta waɗannan",
  "wallet.backup.copy_phrase": "Kwafi kalmomin dawowa zuwa allon kwafi",
  "wallet.backup.copy_clipboard": "Kwafi zuwa allon kwafi",
  "wallet.backup.written_down": "Na rubuta su",
  "wallet.backup.check_copy": "Duba abin da kuka rubuta",
  "wallet.backup.confirm": "Tabbatar",
  "wallet.backup.restore_title": "Dawo da walat daga kalmomi",
  "wallet.backup.phrase_placeholder":
    "kalmomi goma sha biyu, a raba su da sarari",
  "wallet.backup.no_mints_yet":
    "Ba a ƙara mai buga ecash ba tukuna. Dawo da walat na buƙatar tambayar takamaiman mai buga ecash, don haka ƙara waɗanda kuke amfani da su da farko.",
  "wallet.backup.scanning": "Ana dubawa…",
  "wallet.backup.restore_progress":
    "{mint} · rukunin maɓallai {step} cikin {total}",
  "wallet.backup.will_scan":
    "Za a duba: {mints}. Ba a taɓa tambayar mai buga ecash da ba ku ƙara ba, don haka kuɗin da ke wurinsa ba za su bayyana ba.",
  "wallet.backup.word_n": "Kalma ta {position}",
  "wallet.backup.unreachable_mints":
    "An kasa isa ga: {mints}. Duk kuɗin da ke can na nan har yanzu. Sake gwadawa idan kun samu haɗi mafi kyau.",
  "wallet.backup.nothing_recovered":
    "Ba a dawo da komai daga masu buga ecash da aka duba ba.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "A yi alamar an karɓa?",
  "wallet.delivered.body":
    "Wannan zai saki {amount} {unit} dindindin. Idan bai iso da gaske ba, ba za ku iya janye shi ba.",
  "wallet.delivered.body_generic":
    "Wannan zai saki adadin da aka keɓe dindindin. Idan bai iso da gaske ba, ba za ku iya janye shi ba.",
  "wallet.delivered.cancel": "Ba tukuna",
  "wallet.delivered.confirm": "Sun karɓa",
  "wallet.reclaim.title": "A janye wannan token?",
  "wallet.reclaim.body":
    "Za a mayar da {amount} {unit} cikin ragowar kuɗinku, kuma token ɗin da kuka bayar zai daina aiki da zarar an iya isa ga mai buga ecash. Idan sun musanya shi kafin lokacin, zai ci gaba da zama nasu.",
  "wallet.reclaim.keep": "Bar shi a jira",
  "wallet.reclaim.confirm": "Janye",
  "wallet.reclaim.claimed_title": "Sun riga sun ɗauke shi",
  "wallet.reclaim.claimed_body":
    "Mai buga ecash ya ce an riga an musanya wannan token, don haka an isar musu da {amount} {unit}, kuma babu abin da ya dawo cikin ragowar kuɗinku.",
  "wallet.copied.token_body":
    "Token ɗin na kan allon kwafi. Zai ci gaba da kasancewa a keɓe a nan har sai kun yi alamar an karɓa, don haka za ku iya sake liƙa shi idan ƙoƙarin farko bai yi nasara ba.",
  "wallet.copied.refused_token_body":
    "Token ɗin na kan allon kwafi. Wannan walat ba ya ƙirga shi kuma, don haka za ku iya mayar da shi ga wanda ya aiko shi.",
  "wallet.copied.phrase_body":
    "Liƙa su a manhajar sarrafa kalmomin sirri, sannan share allon kwafi. Wasu manhajoji na iya karanta allon kwafi, kuma a wasu saituna yana daidaita zuwa sauran na'urorinku.",
  "wallet.refresh.failed": "An kasa sabuntawa",
  "wallet.refresh.partly": "An sabunta wani ɓangare",
  "wallet.refresh.done": "An sabunta",
  "wallet.refresh.unreachable":
    "An kasa isa ga {mints}. Sauran duka an sabunta su.",
  "wallet.refresh.swapped":
    "An tabbatar da {amount} {unit}, kuma an musanya su da sabon ecash.",
  "wallet.refresh.secured":
    "Yanzu kalmominku na dawowa sun rufe {amount} {unit}.",
  "wallet.refresh.refused":
    "Mai buga ecash ya ƙi karɓar {amount} {unit}, kuma an cire su daga ragowar kuɗinku. Token ɗin na nan a Hada-hada.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} na jiran mai buga ecash har yanzu, kuma za a tabbatar da su daga baya.",
  "wallet.refresh.all_confirmed":
    "Duk abin da ke nan an riga an tabbatar da shi a wurin mai buga ecash.",
  "wallet.pending.reserved_desc":
    "An haɗa kuma an keɓe, ba a tabbatar an isar ba. An ware tsabar kuɗin daga ragowar kuɗinku ta yadda ba za a iya kashe su sau biyu ba.",
  "wallet.pending.locked_desc":
    "An riga an kulle shi ga maɓallin mai karɓa, don haka mai karɓa kaɗai ne zai iya kashe shi. Kawai bai isa ba tukuna. Raba token ɗin don kammalawa.",
  "wallet.pending.show_qr": "Nuna wannan token a matsayin lambar QR",
  "wallet.pending.copy_again": "Sake kwafi token ɗin",
  "wallet.pending.share_again": "Sake raba token ɗin",
  "wallet.pending.mark_delivered": "Yi alamar an karɓa",
  "wallet.pending.delivered": "An karɓa",
  "wallet.pending.reclaim_into": "Janye wannan token zuwa ragowar kuɗinku",
  "wallet.activity.title": "Hada-hada",
  "wallet.activity.none": "Babu komai tukuna",
  "wallet.activity.none_hint":
    "Ecash sabo ne a gare ku? Taɓa {help} a sama don ganin yadda yake aiki.",
  "wallet.activity.show_fewer": "Nuna biya kaɗan",
  "wallet.activity.show_less": "Nuna kaɗan",
  "wallet.activity.received_unconfirmed": "An karɓa, ba a tabbatar ba",
  "wallet.activity.received": "An karɓa",
  "wallet.activity.receive_failed": "An kasa karɓa",
  "wallet.activity.reclaimed": "An janye",
  "wallet.activity.send_failed": "An kasa aikawa",
  "wallet.activity.sent": "An aika",
  "wallet.activity.status_pending": "ana jira",
  "wallet.activity.status_failed": "bai yi nasara ba",
  "wallet.activity.status_reclaimed": "an janye",
  "wallet.activity.status_expired": "lokaci ya ƙare",
  "wallet.activity.ln_deposit": "Ƙarin kuɗi ta Lightning",
  "wallet.activity.ln_withdrawal": "Fitar da kuɗi ta Lightning",
  "wallet.activity.nutzap_received": "An karɓi nutzap",
  "wallet.activity.nutzap_claiming": "Nutzap, ana ɗauka",
  "wallet.activity.spent_removed": "An cire tsabar kuɗin da aka kashe",
  "wallet.activity.refreshed": "An duba a wurin mai buga ecash",
  "wallet.activity.refreshing": "Ana dubawa a wurin mai buga ecash",
  "wallet.activity.copy_refused": "Kwafi token ɗin da aka ƙi",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Raga ba ta aiki",
  "wallet.mesh_offline_body":
    "Sabis ɗin raga ba ya aiki, don haka babu wanda za a miƙa wa token ɗin. Zai ci gaba da kasancewa a keɓe a Hada-hada.",
  "wallet.xfer.route_mesh": "An miƙa shi har na'urarsu ta raga.",
  "wallet.xfer.route_nostr":
    "Ba sa cikin zangon Bluetooth, don haka ya tafi ta intanet maimakon haka.",
  "wallet.xfer.route_courier":
    "Babu hanyar isa gare su a yanzu. Wasu na'urori za su kai shi, kuma zai isa da zarar ɗaya daga cikinsu ta haɗu da su.",
  "wallet.xfer.route_queued":
    "Ba a iya isa gare su ba tukuna. An saka shi a jerin jira, kuma zai tafi da zarar an iya isa gare su.",
  "wallet.xfer.route_too_large_airhop":
    "Ya yi girma da yawa don tafiya ta intanet ko ta hannun ɗan aike. Zai tafi ta Bluetooth idan suka dawo cikin zango, ko kuma raba token ɗin daga Hada-hada don biyan su yanzu.",
  "wallet.xfer.route_too_large":
    "Ya yi girma da yawa ga kowace hanya zuwa gare su: token mai wannan girma yana isa ne kawai ga wayar Airhop ta Bluetooth. Raba shi daga Hada-hada don biyan su.",
  "wallet.xfer.mesh_offline_body":
    "Sabis ɗin raga ba ya aiki, don haka babu hanyar miƙa token ɗin. Ba a zare komai ba.",
  "wallet.xfer.could_not_send": "An kasa aikawa",
  "wallet.xfer.inexact_body":
    "Idan babu intanet, tsabar kuɗinku ba za su iya haɗa daidai {amount} {unit} ba. Mafi ƙanƙantar token da za a iya haɗawa shi ne {spend} {unit}, kuma ƙarin {extra} {unit} zai tafi gare su ba tare da hanyar dawo da shi ba.",
  "wallet.xfer.send_amount": "Aika {amount}",
  "wallet.xfer.mesh_offline": "Raga ba ta aiki",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "An kulle shi ga maɓallinsu, kuma an wallafa shi a Nostr. Nasu ne ko suna kan layi ko ba sa kan layi.",
  "wallet.pay.rail_nutzap_dm":
    "An kulle shi ga maɓallinsu. Ba a karɓe shi a sabar Nostr ba, don haka ya tafi gare su a matsayin saƙo maimakon haka.",
  "wallet.pay.rail_nutzap_undelivered":
    "An kulle shi ga maɓallinsu, amma babu abin da ya iya kai shi tukuna. An saka shi a jerin jira, kuma token ɗin na nan a Hada-hada.",
  "wallet.pay.final":
    "Ba za a iya janye biyan da aka kulle ba: maɓallinsu kaɗai ne zai iya kashe waɗannan tsabar kuɗi yanzu.",
  "wallet.pay.reclaimable":
    "Za a iya janye shi a Hada-hada har sai kun tabbatar ya isa.",
  "wallet.pay.why_no_relay":
    "An aika ta wannan hanya saboda babu haɗi da sabar Nostr.",
  "wallet.pay.why_no_shared_mint":
    "An aika ta wannan hanya saboda ba ku da isasshen kuɗi a wurin kowane mai buga ecash da suke karɓa.",
  "wallet.pay.why_no_nutzap_info":
    "An aika ta wannan hanya saboda mai karɓa bai wallafa bayanan nutzap ba (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} ga {name}",
  "wallet.pay.thread_receipt":
    "Kun aika {amount} {unit}, a kulle ga maɓallinsu.",
  "wallet.pay.title": "Aika ecash",
  "wallet.pay.to": "Ga {name}",
  "wallet.pay.amount": "Adadi cikin sats",
  "wallet.pay.memo": "Bayani (na zaɓi, na jama'a)",
  "wallet.pay.send": "Aika",
  "wallet.pay.sending": "Ana aikawa…",
  "wallet.pay.action": "Aika ecash",
  "wallet.pay.confirm_title": "A aika {amount} {unit} ga {name}?",
  "wallet.pay.confirm_final":
    "An kulle shi ga maɓallinsu. Da zarar an aika, ba za a iya janye shi ba.",
  "wallet.pay.confirm_reclaimable":
    "Za a iya janye shi daga Hada-hada har sai sun ɗauke shi.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Izinin kyamara",
  "wallet.scan.camera_purpose": "sikana lambar QR ta ecash",
  "wallet.scan.photo_label": "Izinin hotuna",
  "wallet.scan.photo_purpose": "karanta lambar QR ta ecash daga hoto",
  "wallet.scan.no_token": "Ba a samu token na ecash a wannan hoton ba.",
  "wallet.scan.no_invoice":
    "Ba a samu buƙatar biya ta Lightning a wannan hoton ba.",
  "wallet.scan.unreadable": "An kasa karanta wannan hoton.",
  "wallet.scan.camera_failed":
    "An kasa buɗe kyamara. Rufe sauran manhajojin kyamara, sannan sake gwadawa.",
  "wallet.scan.close": "Rufe sikanin",
  "wallet.scan.on_device":
    "Ana karanta shi a wannan na'urar; ba a aika komai ko'ina ba.",
  "wallet.scan.aim_token": "Nuna kyamara ga lambar QR ta ecash.",
  "wallet.scan.aim_invoice":
    "Nuna kyamara ga lambar QR ta buƙatar biya ta Lightning.",
  "wallet.scan.title_token": "Sikana ecash",
  "wallet.scan.title_invoice": "Sikana buƙatar biya",
  "wallet.scan.title_any": "Sikana lambar QR",
  "wallet.scan.aim_any":
    "Nuna kyamara ga lambar QR ta token, buƙatar biya ko npub.",
  "wallet.scan.no_any":
    "Ba a samu token, buƙatar biya ko npub a wannan hoton ba.",
  "wallet.scan.not_usable":
    "Airhop ba zai iya amfani da wannan lambar QR a nan ba.",
  "wallet.scan.use_camera_a11y": "Sikana da kyamara",
  "wallet.scan.use_camera": "Yi amfani da kyamara",
  "wallet.scan.pick_image_a11y": "Karanta lambar QR daga hoton da aka ajiye",
  "wallet.scan.pick_image": "Zaɓi daga hotuna",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Menene Cashu?",
  "wallet.explain.intro":
    "Cashu ecash ne na Bitcoin. Token rubutu ne da ke da darajar kuɗi ga duk wanda ke riƙe da shi, wanda mai buga ecash ya sa wa hannu a makance ta yadda ba zai iya sanin wa ya kashe me ba. Babu asusu, babu shiga. Airhop ba ya taɓa riƙe kuɗinku: tsabar kuɗinku na kan wannan wayar, kuma masu buga ecash da kuka zaɓa ne ke buga su.",
  "wallet.explain.send": "Aika",
  "wallet.explain.send_desc":
    "Yana mayar da adadi zuwa token da za ku iya miƙa wa mutumin da ke kusa ta Bluetooth, ko ku raba shi a matsayin rubutu. Yana aiki ba tare da intanet ba. Tsabar kuɗin na kasancewa a keɓe har sai kun tabbatar ya isa.",
  "wallet.explain.receive": "Karɓa",
  "wallet.explain.receive_desc":
    "Liƙa token don ƙara shi. Idan akwai intanet, ana musanya shi a wurin mai buga ecash nan take, abin da ke ba da hujjar cewa naku ne. Idan babu, ana ajiye shi ba tare da tabbatarwa ba, kuma a tabbatar da shi a wurin mai buga ecash da kansa da zarar kun samu intanet.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Yana biyan shaidar Nostr. Idan suna wallafa bayanan nutzap na NIP-61, ana kulle ecash ɗin ga maɓallinsu ta yadda su kaɗai ne za su iya kashe shi. In ba haka ba, zai koma keɓaɓɓen saƙo mai rufin sirri. Yana buƙatar intanet.",
  "wallet.explain.add_mint": "Ƙara mai buga ecash",
  "wallet.explain.add_mint_desc":
    "Yana ajiye mai buga ecash da ke bugawa da musanya ecash ɗinku, kuma yana adana maɓallansa na jama'a don a iya tantance token daga gare shi ba tare da intanet ba. Zaɓi mai buga ecash da za ku amince da shi da kuɗin da kuke ajiyewa a wurinsa.",
  "wallet.explain.phrase": "Kalmomin dawowa",
  "wallet.explain.phrase_desc":
    "Ana samar da tsabar kuɗinku daga kalmomi goma sha biyu da walat ɗin ke ƙirƙira a farko, don haka sabuwar waya za ta iya sake gina ragowar kuɗin ta hanyar tambayar masu buga ecash ɗinku waɗanne tsabar kuɗi suka sa wa hannu. Har sai kun duba su kuma kun rubuta su, suna kan wannan wayar kawai.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Walat a kulle",
  "wallet.err.mint_unreachable": "Ba a iya isa ga mai buga ecash",
  "wallet.err.tor_blocked": "An toshe yayin da Tor ke kunne",
  "wallet.err.insufficient": "Babu isasshen kuɗi",
  "wallet.err.exact_amount": "Ba za a iya aika wannan adadi daidai ba",
  "wallet.err.no_mint": "Babu mai buga ecash",
  "wallet.err.mint_unsupported": "Mai buga ecash ba zai iya yin hakan ba",
  "wallet.err.mint_refused": "Mai buga ecash ya ƙi",
  "wallet.err.unreadable": "Ba a iya karanta token ɗin ba",
  "wallet.err.rejected": "An ƙi token ɗin",
  "wallet.err.already_spent": "An riga an kashe shi",
  "wallet.err.change_pending": "An biya, ana jiran canji",
  "wallet.svc.mint_unreachable": "An kasa isa ga mai buga ecash.",
  "wallet.svc.mint_http_error":
    "Mai buga ecash ya amsa da kuskure (HTTP {status}).",
  "wallet.svc.tor_ios": "A iOS, haɗi da masu buga ecash ba ya bi ta Tor.",
  "wallet.svc.tor_ios_body":
    "A iOS, Tor na rufe Nostr ne kawai, don haka wannan haɗin zai isa ga mai buga ecash ta buɗaɗɗiyar intanet, kuma ya haɗa adireshin IP ɗinku da wannan ecash. Kunna {setting} a Saituna, ko kashe Tor da farko. Aikawa da karɓar ecash ta raga na aiki har yanzu.",
  "wallet.svc.internet_off":
    "An kashe intanet, don haka ba za a iya isa ga mai buga ecash ba.",
  "wallet.svc.internet_off_body":
    "Kunna {setting} a Saituna. Aikawa da karɓar ecash a kusa na aiki har yanzu.",
  "wallet.svc.keys_uncached":
    "Ba a adana maɓallan wannan mai buga ecash a wannan na'urar ba.",
  "wallet.svc.keys_uncached_body":
    "Buɗe walat sau ɗaya yayin da akwai intanet don samo su.",
  "wallet.svc.phrase_invalid": "Waɗannan kalmomin dawowa ba su da inganci.",
  "wallet.svc.phrase_invalid_body":
    "Duba ko akwai kalmar da aka rubuta ba daidai ba ko wadda ta ɓace. Kalmomin na da lambar dubawa a ciki, don haka kalma ɗaya da ba daidai ba na sa dukkansu su zama marasa inganci.",
  "wallet.svc.phrase_unreadable":
    "An kasa karanta kalmominku na dawowa a wannan wayar.",
  "wallet.svc.phrase_unreadable_body":
    "Ba a canza komai ba, kuma ba a ƙirƙiri sabbin kalmomi ba. Sake gwadawa da zarar an buɗe wayar. Ecash ɗinku na ci gaba da aiki a halin yanzu.",
  "wallet.svc.need_mint": "Ƙara aƙalla mai buga ecash ɗaya da farko.",
  "wallet.svc.need_mint_body":
    "Dawo da walat na aiki ne ta hanyar tambayar mai buga ecash waɗanne tsabar kuɗi ya sa wa hannu domin ku, don haka ana buƙatar sanin wanda za a tambaya.",
  "wallet.svc.restored": "An dawo da walat daga kalmomin dawowa",
  "wallet.svc.storage_locked": "Ma'ajiyar walat na kulle.",
  "wallet.svc.storage_locked_body":
    "Airhop na ajiye ecash ɗinku a fayil mai rufin sirri wanda maɓallinsa ke cikin ma'ajiyar maɓallai ta na'urar. Buɗe na'urar, sannan sake buɗe manhajar.",
  "wallet.svc.bad_url": "Wannan ba URL mai inganci ba ne.",
  "wallet.svc.needs_https": "Dole URL na mai buga ecash ya fara da https://.",
  "wallet.svc.refuse_http": "An ƙi amfani da mai buga ecash ta http zalla.",
  "wallet.svc.refuse_http_body":
    "Duk wanda ke kan hanyar sadarwar zai iya karanta ko sauya ecash ɗinku. Yi amfani da mai buga ecash na https://.",
  "wallet.svc.mint_not_saved": "An kasa ajiye mai buga ecash.",
  "wallet.svc.unreadable_token":
    "Wannan ba token na Cashu da za a iya karantawa ba ne.",
  "wallet.svc.unreadable_token_body":
    "Token na farawa da cashuA ko cashuB. Duba cewa ba a yanke wani ɓangare ba lokacin da aka kwafe shi.",
  "wallet.svc.keyset_unknown":
    "Wannan token na amfani da sabbin maɓallai daga mai buga ecash ɗinsa.",
  "wallet.svc.keyset_unknown_body":
    "Ba a iya isa ga mai buga ecash a yanzu don samo su. Ba abin da ya ɓace: sake karɓar shi da zarar kun samu intanet.",
  "wallet.svc.keyset_rotated":
    "Mai buga ecash ya canza maɓallansa yanzu-yanzu.",
  "wallet.svc.keyset_rotated_body":
    "Ya ƙi aikin kafin wani abu ya motsa, don haka ba a sauya ragowar kuɗinku ba. Sake gwadawa nan da minti ɗaya.",
  "wallet.svc.wrong_mint":
    "Mai buga ecash da wannan token ya ambata bai sa masa hannu ba.",
  "wallet.svc.wrong_mint_body":
    "Aƙalla sa hannun tsabar kuɗi ɗaya bai dace da maɓallan mai buga ecash ba. Ba a ƙara komai ba.",
  "wallet.svc.unit_mismatch":
    "Tsabar kuɗin wannan token ba sa cikin nau'in kuɗin da ya ambata.",
  "wallet.svc.unit_mismatch_body":
    "Alamarsa ta ce {label}, amma an buga wasu tsabar kuɗinsa a {actual}. Nemi sabon token daga mai aikawa. Ba a ƙara komai ba.",
  "wallet.svc.locked_other": "An kulle waɗannan tsabar kuɗi ga walat na wani.",
  "wallet.svc.locked_other_body":
    "Sai wanda aka kulle su gare shi ne kaɗai zai iya ɗaukar su. Ba a ƙara komai ba.",
  "wallet.svc.coins_refused":
    "Mai buga ecash ya ƙi waɗannan tsabar kuɗi, don haka ba a ƙirga su kuma. An ajiye token ɗin a nan idan kuna son mayar da shi.",
  "wallet.svc.coins_unredeemable":
    "Ba za a iya musanya waɗannan tsabar kuɗi a wannan mai buga ecash ba, don haka ba a ƙirga su kuma. An ajiye token ɗin a nan idan kuna son mayar da shi.",
  "wallet.svc.reclaim_refused":
    "Mai buga ecash bai yarda ya karɓi tsabar kuɗin wannan aikawa ba, don haka ba a ƙirga su kuma. Token ɗinsu na nan don a kwafe shi.",
  "wallet.svc.locked_ours_offline": "An kulle wannan biya ga walat ɗinku.",
  "wallet.svc.locked_ours_offline_body":
    "Ɗauke shi da zarar kun samu intanet. Babu wani da zai iya ɗaukarsa a halin yanzu.",
  "wallet.svc.offline_cap":
    "Idan babu intanet, iyakar ecash da ba a tabbatar ba ita ce {limit} ga kowane mai buga ecash.",
  "wallet.svc.offline_unchecked":
    "Ba za a iya duba wannan ecash ba tare da intanet ba.",
  "wallet.svc.claim_online_body":
    "Ɗauki wannan da zarar kun samu intanet, lokacin da mai buga ecash zai iya tabbatar da shi.",
  "wallet.svc.already_spent": "An riga an kashe wannan ecash.",
  "wallet.svc.already_spent_body":
    "Wanda ya aiko token ɗin ya riga ya musanya shi, ko kuma ya aika wannan token ga wani.",
  "wallet.svc.amount_positive": "Shigar da adadi fiye da sifili.",
  "wallet.svc.coins_raced":
    "Wani biya ya yi amfani da waɗannan tsabar kuɗi yanzu-yanzu.",
  "wallet.svc.coins_raced_body":
    "Ba a zare komai ba. Sake gwadawa, kuma walat ɗin zai zaɓi wasu tsabar kuɗi daban.",
  "wallet.svc.no_ecash": "Babu ecash tukuna.",
  "wallet.svc.no_ecash_body":
    "Ƙara mai buga ecash sannan ƙara kuɗi ta Lightning, ko karɓi token daga wani.",
  "wallet.svc.split_across_mints":
    "Kuɗinku sun rarrabu a wurin masu buga ecash daban-daban.",
  "wallet.svc.mint_says_spent":
    "Mai buga ecash ya ba da rahoton cewa an riga an kashe wannan ecash.",
  "wallet.svc.issue_against_invoice":
    "buga ecash kan buƙatar biya ta Lightning",
  "wallet.svc.pay_invoice": "cika buƙatar biya ta Lightning",
  "wallet.svc.unknown_deposit": "Ƙarin kuɗi da ba a sani ba.",
  "wallet.svc.invoice_expired_before":
    "Lokacin buƙatar biya ya ƙare kafin a cika ta.",
  "wallet.svc.invoice_expired": "Lokacin wannan buƙatar biya ya ƙare.",
  "wallet.svc.invoice_unpaid": "Ba a cika buƙatar biya ba tukuna.",
  "wallet.svc.payment_unknown_after":
    "{reason} Ba a san matsayin biyan ba; za a sake dubawa a sabuntawa ta gaba.",
  "wallet.svc.melt_change_pending": "An cika buƙatar biyanku.",
  "wallet.svc.melt_change_pending_body":
    "Mai buga ecash bai mayar da ragowar kuɗin hanya ba tukuna. Za a ɗauke su da kansa a sabuntawa ta gaba, kuma babu abin da zai ɓace a halin yanzu.",
  "wallet.svc.mint_did_not_pay":
    "Mai buga ecash bai cika wannan buƙatar biya ba. Ba a sauya ragowar kuɗinku ba.",
  "wallet.svc.not_an_invoice": "Wannan ba buƙatar biya ta Lightning ba ce.",
  "wallet.svc.not_an_invoice_body":
    "Liƙa buƙatar biya ta bolt11 da ke farawa da lnbc.",
  "wallet.svc.insufficient_for_invoice":
    "Babu isasshen kuɗi don wannan buƙatar biya.",
  "wallet.svc.coins_raced_invoice_body":
    "Ba a zare komai ba, kuma ba a cika buƙatar biya ba. Sake gwadawa.",
  "wallet.svc.same_mint": "Zaɓi wani mai buga ecash daban a matsayin makoma.",
  "wallet.svc.same_mint_body":
    "Mai buga ecash na tushe da na makoma ɗaya ne, don haka babu abin da za a matsar.",
  "wallet.svc.quote_failed_retried":
    "An kasa samun farashi, an sake gwada haɗawa wuri ɗaya",
  "wallet.svc.amount_unfit_retried":
    "Adadin bai dace ba, an sake gwada haɗawa wuri ɗaya",
  "wallet.svc.cannot_size": "An kasa ƙididdige adadin wannan tura kuɗi.",
  "wallet.svc.insufficient_at_mint": "Babu isasshen kuɗi a {mint}.",
  "wallet.svc.inexact_title":
    "Idan babu intanet, tsabar kuɗinku ba za su iya haɗa daidai {amount} {unit} ba.",
  "wallet.svc.inexact_detail":
    "Mafi ƙanƙantar token da za a iya aikawa shi ne {spend} {unit}. Babu canji idan babu intanet, don haka ƙarin {extra} {unit} zai tafi ga mai karɓa.",
  "wallet.svc.spend_changed":
    "Wannan aikawa yanzu za ta buƙaci {spend} {unit}, fiye da abin da kuka amince da shi.",
  "wallet.svc.spend_changed_body":
    "Tsabar kuɗinku sun canza yayin da kuke yanke shawara. Ba a aika komai ba. Sake gwadawa don ganin sabon adadi.",
  "wallet.svc.no_single_mint":
    "Babu mai buga ecash guda da ke riƙe da {amount} {unit}. Ba za a iya haɗa ecash daga masu buga ecash daban-daban cikin token ɗaya ba: haɗa kuɗi wuri ɗaya a mai buga ecash guda da farko, ko aika a adadi daban-daban.",
  "wallet.svc.have_tried_send":
    "Kuna da {total} {unit}, kuma kun yi ƙoƙarin aika {amount}.",
  "wallet.svc.invoice_needs":
    "Wannan buƙatar biya tana neman {total} {unit} har da ajiyar kuɗin hanya, kuma kuna da {balance}.",
  "wallet.svc.nothing_to_move": "Babu {unit} da za a matsar a {mint}.",
  "wallet.svc.consolidate_memo": "Haɗa kuɗi wuri ɗaya daga {mint}",
  "wallet.svc.cannot_size_detail":
    "Bayan kuɗin hanyar Lightning, ba za a iya matsar da adadi mai amfani daga {from} zuwa {to} ba. Gwada matsar da wani takamaiman ƙaramin adadi maimakon haka.",
  "wallet.svc.mint_cannot": "Ba za a iya {action} a {mint} ba.",
  "wallet.svc.no_nut":
    "Mai buga ecash bai bayyana cewa yana goyon bayan NUT-{nut} ba.",
  "wallet.svc.unknown_mint":
    "Wannan biya ya ambaci mai buga ecash da ba ku amfani da shi.",
  "wallet.svc.unknown_mint_body":
    "Ƙara mai buga ecash ɗin da kanku da farko idan kun amince da shi; ba a musanya komai daga mai buga ecash da ba ku zaɓa ba.",
  "wallet.svc.locked_undelivered":
    "An kulle shi ga maɓallinsu amma ba a isar da shi ba tukuna. Raba token ɗin daga wannan hada-hada don kammala shi.",
  "wallet.svc.swap_lost":
    "Mai buga ecash bai taɓa kammala wannan musanya ba, don haka ba a buga komai a kansa ba.",
  "wallet.svc.mint_lost":
    "Mai buga ecash ya buga wannan ƙarin kuɗi, amma an kasa sake gina tsabar kuɗinsa. Dawo da walat daga kalmominku na dawowa zai dawo da su.",
  "wallet.svc.swap_unreadable":
    "An ajiye wannan musanya a tsarin da wannan siga ba za ta iya maimaitawa ba.",
  "wallet.svc.lock_in_doubt":
    "Ba a sani ba ko wannan biya ya tafi ko bai tafi ba.",
  "wallet.svc.lock_in_doubt_body":
    "Ba a aika wani abu dabam ba. An riƙe tsabar kuɗin har sai mai buga ecash ya tabbatar da sakamakon. Idan ya tafi, token ɗin da aka kulle zai bayyana a Hada-hada domin ku miƙa shi. Idan bai tafi ba, tsabar kuɗin za su dawo.",
  "wallet.svc.send_spent_by_swap":
    "An musanya waɗannan tsabar kuɗi zuwa walat ɗinku kafin a ɗauki wannan token, don haka ba za a iya ɗaukarsa kuma ba. Kuɗin na cikin ragowar kuɗinku.",
  "wallet.svc.payment_in_doubt_body":
    "An riƙe tsabar kuɗin har sai mai buga ecash ya tabbatar da sakamakon, wanda za a sake dubawa a sabuntawa ta gaba. Kada a sake cika wannan buƙatar biya har sai lokacin.",
  "wallet.svc.mint_removed":
    "Kun cire wannan mai buga ecash, don haka ba a bin diddigin wannan kuma.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "An tantance ta QR",
  "contacts.qr.keys_unverified": "An karɓi maɓallai, ba a tantance ba",
  "contacts.qr.not_verified": "Ba a tantance ba tukuna",
  "contacts.qr.message": "Aika saƙo",
  "contacts.qr.add": "Ƙara abokin hulɗa",
  "contacts.qr.scan_title": "Sikana lambar QR",
  "contacts.qr.aim": "Nuna kyamara ga lambar QR ɗinsu",
  "contacts.qr.add_desc": "Isa ga mutumin da ba ya kusa a raga.",
  "contacts.qr.peer_id_hint":
    "ID na raga yana da harafi 16. Lambar abokin hulɗa na farawa da airhop:.",
  "contacts.qr.or_scan": "ko sikana QR ɗinsu",
  "contacts.qr.trust_note":
    "QR da kuka sikana da kyamararku ne kaɗai ke tantance maɓallinsu. Lambar da aka liƙa na ɗauke da maɓallansu amma ba hujjar cewa daga gare su ta fito ba.",
  "contacts.qr.peer_id": "ID na raga ko lambar abokin hulɗa",
  "contacts.qr.peer_id_placeholder": "Liƙa ID ko lambar abokin hulɗa",
  "contacts.qr.scan_camera_a11y": "Sikana lambar QR da kyamara",
  "contacts.qr.scan_camera_desc": "Yi amfani da kyamara",
  "contacts.qr.upload_a11y": "Ɗora hoton QR daga ɗakin hotuna",
  "contacts.qr.upload": "Ɗora daga ɗakin hotuna",
  "contacts.qr.upload_desc": "Zaɓi hoton QR da aka ajiye",
  "contacts.qr.scan_a11y": "Ƙara abokin hulɗa ta hanyar sikana lambar QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Liƙa ID na raga mai harafi 16, mahaɗin airhop://peer/…, ko lambar abokin hulɗa.",
  "contacts.scan.camera_label": "Izinin kyamara",
  "contacts.scan.camera_purpose": "sikana lambar QR ta abokin hulɗa",
  "contacts.scan.camera_needed":
    "Ana buƙatar izinin kyamara don yin sikana. Har yanzu za a iya ƙarawa ta ID na raga.",
  "contacts.scan.camera_failed":
    "An kasa buɗe kyamara. Rufe sauran manhajojin kyamara, sannan sake gwadawa.",
  "contacts.scan.photo_label": "Izinin hotuna",
  "contacts.scan.photo_purpose": "sikana lambar QR da kuka ajiye",
  "contacts.scan.photo_needed":
    "Ana buƙatar izinin hotuna don zaɓar hoto. Har yanzu za a iya ƙarawa ta ID na raga.",
  "contacts.scan.no_qr": "Ba a samu lambar QR ta Airhop a wannan hoton ba.",
  "contacts.scan.unreadable": "An kasa karanta lambar QR daga wannan hoton.",
  "contacts.scan.bitchat_expired":
    "Lokacin wannan lambar bitchat ya ƙare. Roƙe su su sake buɗe QR ɗinsu.",
  "contacts.scan.tampered":
    "Wannan lambar QR ba ta da inganci: maɓallanta ba su yi daidai ba. Mai yiwuwa an sauya ta ba bisa ƙa'ida ba.",
  "contacts.scan.key_conflict":
    "Kuna riƙe da wani maɓalli daban nasu tuni, don haka babu abin da ya canza. Sikana lambarsu ido da ido don maye gurbinsa.",
  "contacts.scan.already_added": "Tuni a cikin abokan hulɗarku",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Ana jiran izinin kyamara…",
  "contacts.verify.camera_off": "Kyamara a kashe",
  "contacts.verify.open_settings": "Buɗe Saituna",
  "contacts.verify.verified": "An tantance",
  "contacts.verify.different": "Abokin hulɗa daban",
  "contacts.verify.scan_again": "Sake sikana",
  "contacts.verify.failed": "An kasa tantancewa",
  "contacts.verify.done": "An gama",
  "contacts.verify.title": "Tantance {name}",
  "contacts.verify.aim": "Nuna kyamara ga lambar QR ɗinsu",
  "contacts.verify.camera_off_body":
    "Kunna izinin kyamara a Saituna don tantancewa ta QR.",
  "contacts.verify.match_body":
    "Maɓallin {name} ya yi daidai. Za ku iya amincewa da wannan abokin hulɗa.",
  "contacts.verify.different_body":
    "Wannan QR na wani ne daban. Roƙi {name} su nuna lambarsu ta kansu.",
  "contacts.verify.tampered_body":
    "Wannan QR kamar an sauya shi ba bisa ƙa'ida ba: maɓallansa ba su yi daidai ba.",
  "contacts.verify.choose_title": "Ta yaya kuke son tantancewa?",
  "contacts.verify.choose_body":
    "Hanyoyin biyu duka na tabbatar da cewa maɓallan da ke wannan wayar na {name} ne da gaske.",
  "contacts.verify.method_scan": "Sikana lambarsu",
  "contacts.verify.method_scan_sub": "Suna nan tare da ku",
  "contacts.verify.method_compare": "Kwatanta lamba",
  "contacts.verify.method_compare_sub": "Karanta wa juna a kiran waya",
  "contacts.verify.no_keys":
    "Babu maɓallai na wannan abokin hulɗa tukuna. Aika musu saƙo, ko sikana lambarsu idan kun haɗu.",
  "contacts.verify.compare_title": "Karanta waɗannan wa juna",
  "contacts.verify.compare_body":
    "Karanta wa {name} lambarku domin su duba ta a wayarsu. Sannan kwatanta lambar da suka karanta da lambarsu da ke nan. Kowannenku zai yi wa ɗayan alamar an tantance a wayarsa. bitchat ba ya nuna irin waɗannan kalmomi, don haka sikana lambarsu maimakon haka.",
  "contacts.verify.your_code": "Lambarku",
  "contacts.verify.their_code": "Lambarsu",
  "contacts.verify.codes_match": "Lambarsu ta yi daidai",
  "contacts.verify.codes_differ": "Lambarsu ba ta yi daidai ba",
  "contacts.verify.codes_differ_body":
    "Mai yiwuwa maɓallan da ke wannan wayar ba na {name} ba ne. Sikana lambarsu ido da ido kafin ku amince da wannan hira.",
  "contacts.verify.compared_body":
    "Lambar {name} da aka karanta ta yi daidai, don haka an tantance su a wannan wayar. Su ma za su yi muku alamar an tantance a tasu.",

  // ---- Settings: shared chrome ----
  "settings.back": "Koma baya",
  "settings.opens_externally": "{label}, za a buɗe a wajen manhajar",
  "settings.share_peer_id": "Raba ID na raga",
  "settings.share_id_short": "Raba ID",
  "settings.share_app": "Raba manhajar Airhop",
  "settings.share_app_short": "Raba manhaja",
  "settings.share_app_dialog": "Samu Airhop",
  "settings.share_app_unsupported": "Ba za a iya raba wannan kwafin ba",
  "settings.share_app_unsupported_body":
    "An shigar da wannan kwafin Airhop kashi-kashi, don haka ba za a iya raba shi a matsayin fayil ɗaya ba. Sauke sigar fayil ɗaya daga GitHub Releases maimakon haka.",
  "settings.peer_id_sheet.title": "ID ɗinku na raga",
  "settings.peer_id_sheet.copy": "Kwafi ID na raga",
  "settings.peer_id_sheet.note":
    "Wannan yana aiki ne kawai idan ku biyu kuna cikin zangon Bluetooth. Don wani ya iya aiko muku da saƙo daga ko'ina, raba lambar QR ɗinku maimakon haka.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Bincika saituna…",
  "settings.search.a11y": "Bincika saituna",
  "settings.search.close": "Rufe bincike",
  "settings.search.clear": "Share bincike",
  "settings.search.hint": "Nemo saiti da sunansa, a duk inda yake.",
  "settings.search.no_results": "Babu saitin da ya dace da “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Gaba ɗaya",
  "settings.section.general_desc":
    "Ƙarin fasaloli, soke aikawa, hotuna da bidiyo, mayar da asali",
  "settings.section.privacy": "Sirri da tsaro",
  "settings.section.privacy_desc":
    "Kullen manhaja, sanarwa, mutanen da aka toshe",
  "settings.section.network": "Hanyar sadarwa da sabobi",
  "settings.section.network_desc":
    "Intanet a madadi, sabobin Nostr, dacewa da bitchat",
  "settings.section.storage": "Ma'aji da bayanai",
  "settings.section.storage_desc": "Yawan amfani da ma'ajiyar wucin gadi",
  "settings.section.permissions": "Izini",
  "settings.section.permissions_desc":
    "Bluetooth, wuri, sanarwa, kyamara, makirufo",
  "settings.section.diagnostics": "Bayanan fasaha",
  "settings.section.diagnostics_desc": "Matsayin haɗi da na'urorin kusa",
  "settings.section.appearance": "Kamanni",
  "settings.section.appearance_desc": "Jigo da harshe",
  "settings.section.help": "Taimako da ra'ayi",
  "settings.section.help_desc":
    "Tuntuɓe mu, ba da rahoton matsala, ko karanta tambayoyin da aka fi yi",
  "settings.section.support": "Tallafi",
  "settings.section.support_desc": "Taimaka a ci gaba da haɓaka manhajar",
  "settings.section.about": "Game da manhajar",
  "settings.section.about_desc": "Siga, jerin sauye-sauye, da lambar tushe",

  // ---- Settings: group headings ----
  "settings.group.messages": "Saƙonni",
  "settings.group.media": "Hotuna da bidiyo",
  "settings.group.reset": "Mayar da asali",
  "settings.group.always_on": "Koyaushe a kunne",
  "settings.group.lock": "Kullen manhaja",
  "settings.group.notifications": "Sanarwa",
  "settings.group.blocked": "Waɗanda aka toshe",
  "settings.group.internet": "Intanet",
  "settings.group.local": "Na gida",
  "settings.group.transports": "Hanyoyin haɗi",
  "settings.group.nearby": "Na kusa",
  "settings.group.sync": "Daidaitawa",
  "settings.group.theme": "Jigo",
  "settings.group.language": "Harshe",

  // ---- Settings: general ----
  "settings.general.undo": "Soke aikawa",
  "settings.general.undo_a11y": "Soke aikawa: {value}",
  "settings.general.quality_a11y": "Saita ingancin lodawa zuwa {value}",
  "settings.general.undo_desc":
    "Riƙe saƙon da aka aika na ɗan lokaci domin ku iya soke shi kafin ya fita",
  "settings.general.undo_off_desc": "Aika nan take, ba tare da sokewa ba",
  "settings.general.undo_2": "Daƙiƙa 2",
  "settings.general.undo_2_desc": "'Yar damar soke shi cikin sauri",
  "settings.general.undo_10": "Daƙiƙa 10",
  "settings.general.undo_10_desc": "Lokaci mafi tsawo",
  "settings.general.quality": "Ingancin lodawa",
  "settings.general.quality_desc":
    "Ya shafi hotunan da ake aikawa daga kyamara ko ɗakin hotuna. Ko ta yaya, ana daidaita kowane hoto don ya dace da ragar.",
  "settings.general.quality_low": "Ƙasa",
  "settings.general.quality_low_desc":
    "Hotuna mafi ƙanƙanta, mafi saurin aikawa",
  "settings.general.quality_medium": "Matsakaici",
  "settings.general.quality_medium_desc": "Daidaito tsakanin inganci da sauri",
  "settings.general.quality_high": "Sama",
  "settings.general.quality_high_desc": "Yana riƙe mafi yawan cikakkun bayanai",
  "settings.general.show_media": "Nuna hotuna da bidiyo nan take",
  "settings.general.show_media_desc":
    "Hotuna da bidiyo suna bayyana a cikin hira, ko su jira sai an taɓa",
  "settings.general.spam_filter": "Tace saƙonnin banza",
  "settings.general.spam_filter_desc":
    "Yana ɓoye saƙonnin jama'a daga mutanen da ke aikawa da sauri sosai, ke maimaita kansu ko ke cika hira da mahaɗai. Ba a taɓa tace keɓaɓɓun saƙonni ba.",
  "settings.general.reset": "Mayar da saituna na asali",
  "settings.general.media_retention": "Ajiye abubuwan haɗe na tsawon",
  "settings.general.media_retention_desc":
    "Ana goge hotuna, bidiyo, saƙonnin murya da fayiloli bayan lokacin da aka zaɓa",
  "settings.general.media_retention_sheet":
    "Zaɓi tsawon lokacin da abubuwan haɗe za su zauna a wannan na'urar. Ba za a iya dawo da abubuwan haɗe da aka goge ba.",
  "settings.general.retention_7_desc":
    "Mafi ƙarancin abin da zai rage. Ya fi dacewa idan wayar kanta ce haɗarin.",
  "settings.general.retention_14_desc":
    "Tsaka-tsaki ga mako ɗaya ko biyu ba tare da siginar sadarwa ba.",
  "settings.general.retention_30_desc":
    "Yana barin hirarraki a karance mafi tsawon lokaci, kuma yana ajiye mafi yawa a cikin ma'aji.",
  "settings.general.message_retention": "Saƙonni masu ɓacewa",
  "settings.general.message_retention_default":
    "Agogon ƙirga na asali don sabbin hirarraki",
  "settings.general.message_retention_default_desc":
    "Ga sabbin keɓaɓɓun saƙonni, da ɗakuna, tashoshi da ƙungiyoyi a wannan wayar",
  "settings.general.message_retention_default_sheet":
    "Sabbin keɓaɓɓun saƙonni suna farawa da wannan agogon ƙirga, kuma kowanne cikin mutanen biyu zai iya canza shi a cikin hirar. Ɗakuna, tashoshi da ƙungiyoyi suna bin sa a wannan wayar kawai, ana ƙirga daga lokacin da kowane saƙo ya iso. Ba za a iya hana ɗaukar hoton allo ba, kuma kuɗin da aka aiko muku a keɓaɓɓen saƙo suna nan har sai kun ɗauke su.",
  "settings.general.message_retention_off_desc":
    "Saƙonni suna nan har sai kun share hirar ko kun fita daga cikinta",
  "settings.general.message_retention_1_desc":
    "Mafi ƙarancin abin da zai rage, idan wayar kanta ce haɗarin",
  "settings.general.message_retention_7_desc":
    "Mako ɗaya don a karanta, sannan su ɓace",
  "settings.general.message_retention_30_desc":
    "Yana barin hirarraki a karance mafi tsawon lokaci",
  "settings.general.message_retention_confirm_title":
    "A goge tsofaffin saƙonni?",
  "settings.general.message_retention_confirm_1":
    "Saƙonnin da suka wuce kwana 1 a ɗakuna, tashoshi, ƙungiyoyi da hirarrakin da aka fara daga tashar wuri za a goge su daga wannan wayar yanzu, tare da abubuwan haɗensu. Sauran keɓaɓɓun saƙonni suna riƙe da nasu lokacin. Ba za a iya mayar da wannan baya ba.",
  "settings.general.message_retention_confirm_7":
    "Saƙonnin da suka wuce kwana 7 a ɗakuna, tashoshi, ƙungiyoyi da hirarrakin da aka fara daga tashar wuri za a goge su daga wannan wayar yanzu, tare da abubuwan haɗensu. Sauran keɓaɓɓun saƙonni suna riƙe da nasu lokacin. Ba za a iya mayar da wannan baya ba.",
  "settings.general.message_retention_confirm_30":
    "Saƙonnin da suka wuce kwana 30 a ɗakuna, tashoshi, ƙungiyoyi da hirarrakin da aka fara daga tashar wuri za a goge su daga wannan wayar yanzu, tare da abubuwan haɗensu. Sauran keɓaɓɓun saƙonni suna riƙe da nasu lokacin. Ba za a iya mayar da wannan baya ba.",
  "settings.general.reset_desc":
    "Yana mayar da zaɓuɓɓuka zuwa na asali, ba tare da taɓa shaidarku, saƙonni, abokan hulɗa da walat ba",
  "settings.general.reset_title": "A mayar da saituna na asali?",
  "settings.general.reset_body":
    "Zaɓuɓɓuka za su koma na asali, har da kamanni, harshe, sanarwa, soke aikawa, da haɗi (ƙofar intanet, gadar raga, sabobin Nostr). Kullen manhaja, tsawon lokacin ajiye saƙonni da abubuwan haɗe, makunnin intanet, Tor da gadojinsa, da matsayinku za su kasance yadda aka saita su. Ba za a taɓa shaidarku, saƙonni, abokan hulɗa, da walat ba.",
  "settings.general.reset_confirm": "Mayar da asali",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Kariyar saƙonnin baya",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet koyaushe a kunne yake a keɓaɓɓun saƙonni",
  "settings.security.signed_packets": "Fakitoci masu sa hannu",
  "settings.security.signed_packets_desc":
    "Kowane fakiti na da sa hannun Ed25519",
  "settings.security.hide_previews": "Ɓoye hangen saƙo a sanarwa",
  "settings.security.hide_previews_desc":
    "Yana hana mai aikawa da saƙon bayyana a allon kulle, wanda ke nuna su ba tare da buɗewa ba",
  "settings.security.ring_alerts": "Faɗakarwar ƙararrawa",
  "settings.security.ring_alerts_desc":
    "Babban makunnin ƙararrawa. Idan a kashe yake, ana ƙin kowace ƙararrawa gaba ɗaya, ko da wane izini kuka ba wa abokan hulɗa ɗaiɗai.",
  "settings.security.background_notice": "Sanarwar bayan fage",
  "settings.security.background_notice_desc":
    "Sanya ta shiru ko ɓoye ta. Faɗakarwar saƙonni na nan a kunne.",
  "settings.security.no_blocked": "Babu mutanen da aka toshe",
  "settings.security.no_blocked_desc":
    "Mutanen da aka toshe ba za su iya aiko muku da saƙo ko bayyana a shafin Raga ba",
  "settings.security.unblock_title": "Cire toshewar wannan mutum",
  "settings.security.unblock": "Cire toshewa",
  "settings.security.unblock_peer": "Cire toshewar {name}",
  "settings.security.unblock_body":
    "{name} na iya sake aiko muku da saƙo, kuma za su sake bayyana a shafin Raga idan suna kusa.",
  "settings.security.app_lock": "Kulle Airhop",
  "settings.security.app_lock_desc":
    "Nemi kullen allon wayar (Face ID, zanen yatsa ko lambar sirri) kafin a buɗe Airhop. Idan aka taɓa cire kullen allon, wannan zai kashe kansa maimakon ya hana ku shiga.",
  "settings.security.app_lock_auth_prompt":
    "Tabbatar cewa ku ne don kunna kullen manhaja",
  "settings.security.app_lock_after": "Kulle da kansa",
  "settings.security.app_lock_after_desc":
    "Tsawon lokacin da Airhop zai iya zama a bayan fage kafin ya sake nema.",
  "settings.security.lock_immediately": "Nan take",
  "settings.security.lock_after_1m": "Bayan minti 1",
  "settings.security.lock_after_5m": "Bayan minti 5",
  "settings.security.lock_after_30m": "Bayan minti 30",
  "settings.security.app_lock_no_screen_lock": "Saita kullen allo tukuna",
  "settings.security.app_lock_no_screen_lock_body":
    "Kullen manhaja yana buɗe Airhop da kullen allon wayar kanta, kuma wannan wayar ba ta da shi. Ƙara lambar sirri, PIN ko zanen buɗewa a saitunan waya, sannan kunna wannan.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Intanet a madadi",
  "settings.network.internet_desc":
    "Ci gaba ta sabobin Nostr idan mutanen raga ba sa cikin zango",
  "settings.network.internet_off_title": "A kashe intanet?",
  "settings.network.internet_off_body":
    "Airhop zai yi aiki da Bluetooth kawai. Zai daina tuntuɓar kowace sabar Nostr, kuma Tor, ƙofar intanet, da gadar raga za su tsaya har sai an sake kunna intanet. Hirar Bluetooth ta kusa za ta ci gaba da aiki.",
  "settings.network.turn_off": "Kashe",
  "settings.network.discovery": "Gano sabobi bisa wuri",
  "settings.network.discovery_desc":
    "Airhop na zaɓar sabobi mafi kusa ga sashen wuri da kansa, daga sabobi 300+ a wurare daban-daban",
  "settings.network.discovery_needs_relay":
    "Ƙara sabar Nostr ta musamman tukuna",
  "settings.network.discovery_needs_relay_body":
    "Gano sabobi bisa wuri ne ke nuna wa Airhop sabobi mafi kusa. Kashe shi yana da ma'ana ne kawai idan kun riga kun sanya sabobinku a ƙasa, don haka ƙara aƙalla ɗaya tukuna.",
  "settings.network.custom_only_title":
    "A yi amfani da sabobinku na musamman kawai?",
  "settings.network.custom_only_body":
    "Tashoshin wuri da gadar raga za su daina zaɓar sabobi mafi kusa da kansu, su yi amfani da waɗanda kuka ƙara kawai. Wannan na iya rage isa, kuma ƙila ku daina haɗuwa da masu amfani da bitchat, waɗanda ke taruwa a sabobi mafi kusa.",
  "settings.network.custom": "Sabobi na musamman",
  "settings.network.custom_desc":
    "Ƙara sabobinku don tashoshin wuri da gadar raga",
  "settings.network.dm_relays": "Sabobin saƙonni",
  "settings.network.dm_relays_desc":
    "Keɓaɓɓun saƙonni da tashoshi na sirri koyaushe suna amfani da waɗannan. Sabobi na musamman ba sa canza su.",
  "settings.network.discovery_back_on": "An sake kunna gano sabobi bisa wuri",
  "settings.network.discovery_back_on_body":
    "Wannan ce sabarku ta musamman ta ƙarshe. Tashoshin wuri suna buƙatar inda za a wallafa, don haka Airhop na sake zaɓar sabobi mafi kusa da kansa.",
  "settings.network.add_relay": "Ƙara sabar Nostr",
  "settings.network.remove_relay": "Cire {url}",
  "settings.network.add_short": "Ƙara",
  "settings.network.relay_duplicate": "Wannan sabar tana cikin jerinku tuni.",
  "settings.network.relay_invalid":
    "Shigar da ingantaccen adireshin sabar Nostr, misali relay.example.com. Ana buƙatar port ne kawai idan sabar ba ta amfani da na asali. Ba a yarda da adireshin IP ko sunayen cikin gida ba.",
  "settings.network.lan": "Hanyar sadarwa ta gida",
  "settings.network.lan_desc":
    "Yana haɗa ku da mutanen da ke kan Wi-Fi ɗaya, har tsakanin iPhone da Android. Sauran na'urori a kan hanyar sadarwar za su iya ganin cewa kuna amfani da Airhop.",
  "settings.network.lan_searching":
    "Babu na'urorin Airhop a wannan hanyar sadarwar",
  "settings.network.lan_active": "An haɗa a wannan hanyar sadarwar",
  "settings.network.lan_unavailable": "Ba a kan hanyar sadarwar Wi-Fi",
  "settings.network.lan_permission":
    "Damar hanyar sadarwa ta gida a kashe take ga Airhop",
  "settings.network.lan_unsupported": "Babu shi a wannan na'urar",
  "settings.network.lan_foreground":
    "Yana tsayawa idan Airhop na bayan fage. Bluetooth na ci gaba da aiki.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Tura hotuna da fayiloli cikin sauri tsakanin wayoyi biyu masu tsarin aiki iri ɗaya. Ko ta yaya, komai na tafiya ta Bluetooth.",
  "settings.network.wifi_unstable":
    "An dakatar. Yana ta katse Wi-Fi a wannan wayar. Kashe shi sannan kunna shi don sake gwadawa.",
  "settings.network.wifi_pair": "Haɗawa",
  "settings.network.wifi_paired": "Na'urorin da aka haɗa",
  "settings.network.wifi_pair_find": "Nemo na'ura",
  "settings.network.wifi_pair_find_desc":
    "Nemi iPhone na kusa da ke nuna kansa. Wayoyin biyu suna buƙatar iOS 26 ko sama da haka.",
  "settings.network.wifi_pair_show": "Nuna wannan iPhone ɗin",
  "settings.network.wifi_pair_show_desc":
    "Bari iPhone na kusa ya gano wannan. A wata waya a nema, a ɗayar a nuna, a lokaci guda.",
  "settings.network.wifi_pair_find_action": "Zaɓi iPhone na kusa",
  "settings.network.wifi_pair_show_action": "Bari a iya gano wannan iPhone ɗin",
  "settings.network.wifi_pair_unavailable": "Babu Wi-Fi Aware a yanzu",
  "settings.network.wifi_pair_forget": "Cire haɗi a manhajar Saituna",
  "settings.network.bitchat": "Dacewa da bitchat",
  "settings.network.bitchat_desc":
    "Ragar BLE ɗaya da ta bitchat, suna aiki tare gaba ɗaya. Wannan koyaushe a kunne yake, kuma ba za a iya kashe shi ba.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Aiki a bayan fage",
  "settings.conn.background_desc":
    "Ragar ta ci gaba da aiki idan an rufe Airhop",
  "settings.conn.background_on_title": "A bar ragar tana aiki?",
  "settings.conn.background_on_body":
    "Airhop zai ci gaba da isar da saƙonni da karɓa ko da an rufe shi, don saƙonni su iso yayin da ba ku nan. Android na nuna sanarwa mai ci gaba a lokacin.",
  "settings.conn.background_off_title":
    "A dakatar da ragar idan an rufe Airhop?",
  "settings.conn.background_off_body":
    "Saƙonni za su iso ne kawai lokacin da Airhop ke buɗe, kuma wannan wayar za ta daina isar da saƙonnin mutanen kusa. Sanarwar mai ci gaba za ta tafi.",
  "settings.conn.autostart": "Fara da kansa",
  "settings.conn.autostart_desc": "Sake fara ragar bayan an sake kunna wayar",
  "settings.conn.autostart_on_title": "A fara Airhop bayan sake kunna waya?",
  "settings.conn.autostart_on_body":
    "Airhop zai fara da kansa ya sake shiga ragar idan an sake kunna wayar, ba tare da sanarwa ba har sai ya yi haka. Wasu kamfanonin waya suna hana wannan sai dai idan kun kuma ba da izini a saitunan batir ɗinsu.",
  "settings.conn.autostart_off_title": "A daina farawa bayan sake kunna waya?",
  "settings.conn.autostart_off_body":
    "Airhop zai kasance a rufe bayan an sake kunna wayar, har sai kun buɗe shi da kanku.",
  "settings.conn.live_voice": "Murya kai tsaye",
  "settings.conn.live_voice_desc": "Yi magana da mutanen kusa kamar woki-toki",
  "settings.conn.live_voice_on_title": "A kunna murya kai tsaye?",
  "settings.conn.live_voice_on_body":
    "Riƙe makirufo yana aika muryarku ga duk wanda ke cikin zangon Bluetooth yayin da kuke magana, kuma muryarsu na fitowa a wayarku. Idan kun saki, ana kuma aika wannan sautin a matsayin saƙon murya.",
  "settings.conn.live_voice_off_title": "A kashe murya kai tsaye?",
  "settings.conn.live_voice_off_body":
    "Ba za ku ƙara iya magana kai tsaye ba, kuma ba za a kunna murya kai tsaye daga wasu ba. Za ta ci gaba da isowa a matsayin saƙon murya.",
  "settings.conn.live_video": "Bidiyo kai tsaye",
  "settings.conn.live_video_desc":
    "Watsa kyamararku ga mutanen kusa, ku kalli tasu",
  "settings.conn.live_video_on_title": "A kunna bidiyo kai tsaye?",
  "settings.conn.live_video_on_body":
    "Za ku iya watsa bidiyo kai tsaye daga kyamara ga mutanen da ke cikin zangon Bluetooth, kuma bidiyonsu kai tsaye za su bayyana a hirarrakinku, a kuma naɗa su a wannan wayar.",
  "settings.conn.live_video_off_title": "A kashe bidiyo kai tsaye?",
  "settings.conn.live_video_off_body":
    "Ba za ku ƙara iya watsa kai tsaye ba, kuma ba za a nuna ko naɗa bidiyon kai tsaye na wasu ba. Gajere zai ci gaba da isowa a matsayin bidiyo na yau da kullum.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Bin hanyar Tor",
  "settings.conn.tor_desc": "Tura zirga-zirgar Nostr ta Tor don ƙarin sirri",
  "settings.conn.tor_on_title": "A tura zirga-zirgar Nostr ta Tor?",
  "settings.conn.tor_on_body":
    "Sabobin Nostr za su daina ganin adireshin IP ɗinku. Haɗawa zai ɗauki lokaci mai tsawo, kuma saƙonni za su iso a hankali. Hakan bai shafi Bluetooth ba.",
  "settings.conn.tor_off_title": "A kashe bin hanyar Tor?",
  "settings.conn.tor_off_body":
    "Zirga-zirgar Nostr za ta koma kan haɗinku na yau da kullum, don haka sabobi za su sake ganin adireshin IP ɗinku. Ko ta yaya, hakan bai shafi Bluetooth ba.",
  "settings.conn.tor_unavailable":
    "Babu bin hanyar Tor a wannan ginin manhajar.",
  "settings.conn.tor_timeout":
    "Tor bai haɗu ba tukuna. Yana nan a kunne kuma yana ci gaba da ƙoƙari; shafin Raga zai nuna lokacin da yake aiki, ko idan wannan hanyar sadarwar tana toshe shi.",
  "settings.conn.tor_failed":
    "An kasa fara Tor. Sake gwadawa nan ba da jimawa ba.",
  "settings.conn.tor_bad_bridges":
    "Tor ya kasa amfani da waɗannan layukan gadar Tor. Duba su, ko zaɓi wani haɗi.",
  "settings.conn.tor_port_busy":
    "Wata manhaja na amfani da port ɗin da Tor ke buƙata, galibi wata manhaja mai gudanar da Tor. Rufe ta, sannan sake gwadawa.",
  "settings.tor.status": "Matsayin Tor",
  "settings.tor.connection": "Haɗi",
  "settings.tor.mode_off": "Kai tsaye",
  "settings.tor.mode_off_desc":
    "Yana haɗawa da Tor kai tsaye. Shi ne mafi sauri, amma duk mai sa ido kan wannan hanyar sadarwar zai iya ganin cewa kuna amfani da Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Yana ɓoye cewa kuna amfani da Tor, kuma yana ci gaba da aiki inda aka toshe gadojin Tor. Shi ne mafi jinkirin haɗuwa.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Yana ɓoye cewa kuna amfani da Tor. Ya fi Snowflake sauri, amma waɗannan gadojin Tor sanannu ne ga kowa, kuma wasu hanyoyin sadarwa suna toshe su.",
  "settings.tor.mode_custom": "Gadojin Tor na musamman",
  "settings.tor.mode_custom_desc":
    "Yi amfani da layukan gadar Tor na obfs4 ko WebTunnel daga bridges.torproject.org. Gwada wannan idan sauran sun kasa.",
  "settings.tor.custom_placeholder": "Liƙa layin gadar Tor ɗaya a kowane layi",
  "settings.tor.custom_apply_hint": "Taɓa wajen akwatin don haɗawa.",
  "settings.tor.custom_empty": "Ƙara aƙalla layin gadar Tor ɗaya tukuna.",
  "settings.tor.recovered":
    "Tor bai gama farawa ba a karo na ƙarshe, don haka an dakatar da zirga-zirgar intanet. Sake gwadawa, ko kashe Tor don shiga intanet ba tare da shi ba.",
  "settings.tor.retry": "Sake gwadawa",
  "settings.conn.mint_clearnet":
    "Bar masu buga ecash su bi intanet ba ta Tor ba",
  "settings.conn.mint_clearnet_desc":
    "A iOS, Tor na rufe Nostr ne kawai. Bar shi a kashe don toshe haɗi da masu buga ecash; ecash ta raga na ci gaba da aiki ko ta yaya.",
  "settings.conn.gateway": "Ƙofar intanet",
  "settings.conn.gateway_desc":
    "Ara haɗinku ga wayar kusa da babu intanet domin ta iya shiga tashoshin wuri",
  "settings.conn.gateway_on_title": "A kunna ƙofar intanet?",
  "settings.conn.gateway_on_body":
    "Wayoyin kusa da ba su da nasu haɗi za su aika da karɓar saƙonnin tashar wuri ta naku. Hakan na amfani da datar wayarku da batir. Waɗannan saƙonni rubuce-rubucen jama'a ne da marubutansu suka sa wa hannu, don haka za ku iya karanta abin da ke wucewa amma ba za ku iya canza shi ba.",
  "settings.conn.gateway_off_title": "A kashe ƙofar intanet?",
  "settings.conn.gateway_off_body":
    "Wayoyin kusa da babu intanet za su daina shiga tashoshin wuri ta naku. Hakan bai shafi saƙonninku ba.",
  "settings.conn.bridge": "Gadar raga",
  "settings.conn.bridge_desc":
    "Haɗa hirar jama'a ta #bluetooth ta wannan wurin da wani taron Bluetooth da ke wajen zango, ta intanet",
  "settings.conn.bridge_on_title": "A kunna gadar raga?",
  "settings.conn.bridge_on_body":
    "Za a wallafa saƙonninku na jama'a a #bluetooth zuwa unguwarku ta intanet, don mutanen da ke wajen zangon Bluetooth su iya karanta su. Wayarku za ta kuma kai saƙonnin wayoyin kusa da ke bi ta gada, ta amfani da datarku. Ba a taɓa tura keɓaɓɓun saƙonni ta gada ba, kuma “a kusa kawai” na barin kowane saƙo ɗaya a wurin.",
  "settings.conn.bridge_off_title": "A kashe gadar raga?",
  "settings.conn.bridge_off_body":
    "Saƙonninku na jama'a a #bluetooth za su sake zama cikin zangon Bluetooth, kuma wayarku za ta daina kai saƙonnin wasu da ke bi ta gada.",
  "settings.conn.bridge_needs_location": "Gadar raga na buƙatar wuri",
  "settings.conn.bridge_needs_location_desc":
    "Tana gano unguwarku ta hanyar wurinku. Ba da izinin wuri don fara haɗa gada.",
  "settings.conn.grant_location": "Ba da izinin wuri",
  "settings.conn.grant_short": "Ba da izini",
  "settings.conn.internet_off": "Intanet a kashe",
  "settings.conn.internet_off_desc":
    "Tor, gadar raga, da ƙofar intanet duk suna amfani da intanet. Kunna Intanet a madadi a cikin “Hanyar sadarwa da sabobi” don amfani da su.",
  "settings.conn.turn_on": "Kunna",
  "settings.conn.turn_off": "Kashe",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Zirga-zirgar raga",
  "settings.storage.storage_usage": "Amfanin ma'aji",
  "settings.storage.storage_usage_desc":
    "Saƙonni, ecash, da abubuwan haɗe a ma'ajiyar wucin gadi",
  "settings.storage.session_usage":
    "Wannan zaman · an aika {sent}, an karɓa {received}",
  "settings.storage.cache": "Ma'ajiyar wucin gadi",
  "settings.storage.cache_desc": "{size} na abubuwan haɗe",
  "settings.storage.clear_cache": "Share ma'ajiyar wucin gadi ta abubuwan haɗe",
  "settings.storage.clear": "Share",
  "settings.storage.clear_title": "A share ma'ajiyar abubuwan haɗe?",
  "settings.storage.clear_body":
    "Za a cire hotuna, bidiyo, saƙonnin murya da fayiloli daga wannan na'urar, waɗanda aka aika da waɗanda aka karɓa duka. Ba za a iya sake sauke su ba: akwatin saƙonsu zai nuna haka, kuma za ku iya roƙon wanda ya aiko ya sake aikawa. Ba za a taɓa saƙonni da walat ba.",
  "settings.storage.cleared": "An share ma'ajiyar wucin gadi",
  "settings.storage.freed": "An samar da sarari {size}.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Yana gano na'urorin kusa kuma yana isar da saƙonni tsakaninsu. Ba tare da shi ba, ragar ba za ta iya aiki ba.",
  "settings.permissions.location": "Wuri",
  "settings.permissions.location_desc":
    "Yana buɗe tashoshin wuraren kusa. Ba tare da shi ba, waɗannan tashoshi za su kasance a rufe, kuma ragar Bluetooth za ta ci gaba kamar yadda ta saba.",
  "settings.permissions.notifications": "Sanarwa",
  "settings.permissions.notifications_desc":
    "Karɓi faɗakarwa don sabbin saƙonni idan Airhop ba ya kan allo. Ba tare da shi ba, za ku gan su ne kawai idan kun buɗe Airhop.",
  "settings.permissions.camera": "Kyamara",
  "settings.permissions.camera_desc":
    "Sikana lambobin QR kuma ɗauki hotuna ko bidiyo don aikawa. Ba tare da shi ba, har yanzu za ku iya raba hotuna da bidiyo daga ɗakin hotuna.",
  "settings.permissions.photos": "Hotuna",
  "settings.permissions.photos_desc":
    "Aika hotuna daga ɗakin hotuna kuma ajiye abubuwan haɗe da aka karɓa. Ba tare da shi ba, har yanzu za ku iya ɗaukar sabbin hotuna da kyamara ku aika.",
  "settings.permissions.microphone": "Makirufo",
  "settings.permissions.microphone_desc":
    "Naɗa kuma aika saƙonnin murya ko yi amfani da murya kai tsaye. Ba tare da shi ba, saƙonnin murya da murya kai tsaye ba za su yi aiki ba.",
  "settings.permissions.allow": "Ba da wannan izini",
  "settings.permissions.open_settings":
    "Buɗe saitunan waya don canza wannan izini",
  "settings.permissions.system": "Tsarin waya",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Haɗin Bluetooth",
  "settings.diag.ble_links_desc":
    "Na'urorin da wannan wayar ke haɗe da su kai tsaye",
  "settings.diag.lan": "Hanyar sadarwa ta gida",
  "settings.diag.lan_desc": "Wayoyi a hanyar sadarwar Wi-Fi ɗaya",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Daga waya zuwa waya ba tare da rauta ba",
  "settings.diag.wifi_active": "Yana aiki",
  "settings.diag.wifi_unsupported": "Wannan na'urar ba ta goyon bayansa",
  "settings.diag.wifi_permission": "Wani izini ya hana",
  "settings.diag.wifi_unavailable": "Babu shi a yanzu",
  "settings.diag.wifi_unpaired": "Babu abin da aka haɗa",
  "settings.diag.wifi_unknown": "Ana jiran rediyo",
  "settings.diag.relays": "Sabobin Nostr",
  "settings.diag.relays_desc":
    "Ana amfani da su don tashoshin wuri da isa ta intanet",
  "settings.diag.connected": "An haɗa",
  "settings.diag.disconnected": "Ba a haɗa ba",
  "settings.diag.peer_direct": "Haɗi kai tsaye",
  "settings.diag.peer_relayed": "An ji ta wata na'ura",
  "settings.diag.peer_relay_direct": "Na'urar isarwa · Haɗi kai tsaye",
  "settings.diag.peer_relay_relayed": "Na'urar isarwa · An ji ta wata na'ura",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Babu karatun sigina",
  "settings.diag.no_peers": "Babu kowa cikin zango",
  "settings.diag.gcs_size": "Girman matattara",
  "settings.diag.gcs_size_desc":
    "Matattarar daidaitawa mafi girma da aka watsa",
  "settings.diag.fpr": "Yawan tabbacin ƙarya",
  "settings.diag.fpr_desc":
    "Sau nawa matattarar ke cewa muna da fakitin da ba mu da shi",
  "settings.diag.footnote":
    "Ba za a iya canza komai a nan ba. An kafa waɗannan ƙimomi domin Airhop ya ci gaba da dacewa da bitchat.",
  "settings.diag.share": "Raba bayanan fasaha",
  "settings.diag.share_desc":
    "Bayanan hanyoyin haɗi da saituna don rahoton matsala. Ba a saka saƙonni, sunaye, da maɓallai ba.",
  "settings.diag.share_fallback":
    "An kasa buɗe rabawa. An kwafe rahoton maimakon haka.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Saita kamanni zuwa {value}",
  "settings.theme.light": "Haske",
  "settings.theme.light_desc": "Koyaushe a yi amfani da launuka masu haske",
  "settings.theme.dark": "Duhu",
  "settings.theme.dark_desc": "Koyaushe a yi amfani da launuka masu duhu",
  "settings.language.en": "Turanci",
  "settings.language.am": "Amharik",
  "settings.language.ar": "Larabci",
  "settings.language.as": "Asamisanci",
  "settings.language.bn": "Bengali",
  "settings.language.my": "Burmanci",
  "settings.language.zh_hans": "Harshen Sinanci (Sauƙaƙaƙƙe)",
  "settings.language.zh_hant": "Harshen Sinanci (Na gargajiya)",
  "settings.language.nl": "Holanci",
  "settings.language.fil": "Harshen Filifin",
  "settings.language.fr": "Faransanci",
  "settings.language.ka": "Jojiyanci",
  "settings.language.de": "Jamusanci",
  "settings.language.el": "Girkanci",
  "settings.language.gu": "Gujarati",
  "settings.language.ht": "Kiriyol na Haiti",
  "settings.language.ha": "Hausa",
  "settings.language.hi": "Harshen Hindi",
  "settings.language.id": "Harshen Indunusiya",
  "settings.language.it": "Italiyanci",
  "settings.language.ja": "Japananci",
  "settings.language.kn": "Kannada",
  "settings.language.km": "Harshen Kimar",
  "settings.language.ko": "Harshen Koriya",
  "settings.language.ku": "Kurdanci (Kurmanji)",
  "settings.language.ckb": "Kurdanci (Sorani)",
  "settings.language.lo": "Lao",
  "settings.language.mg": "Malagasi",
  "settings.language.ms": "Harshen Malay",
  "settings.language.ml": "Malayalamci",
  "settings.language.mr": "Maratinci",
  "settings.language.ne": "Nepali",
  "settings.language.or": "Odiya",
  "settings.language.om": "Oromo",
  "settings.language.ps": "Pashtanci",
  "settings.language.fa": "Farisanci",
  "settings.language.pl": "Harshen Polan",
  "settings.language.pt_br": "Harshen Potugis (Birazil)",
  "settings.language.pt_pt": "Harshen Potugis (Portugal)",
  "settings.language.pa": "Punjabi",
  "settings.language.ru": "Rashanci",
  "settings.language.si": "Sinhalanci",
  "settings.language.so": "Somalianci",
  "settings.language.es": "Sifaniyanci",
  "settings.language.sw": "Harshen Suwahili",
  "settings.language.sv": "Harshen Suwedan",
  "settings.language.ta": "Tamil",
  "settings.language.te": "Telugu",
  "settings.language.th": "Thai",
  "settings.language.ti": "Tigrinyanci",
  "settings.language.tr": "Harshen Turkiyya",
  "settings.language.uk": "Harshen Yukuren",
  "settings.language.ur": "Urdanci",
  "settings.language.vi": "Harshen Biyetinam",
  "settings.language.pseudo": "Harshen gwaji",
  "settings.language.soon": "Yana nan tafe",
  "settings.language.soon_a11y": "{value}, yana nan tafe",
  "settings.language.set_a11y": "Saita harshe zuwa {value}",
  "settings.language.pending": "A buɗewa ta gaba",
  "settings.language.pending_a11y":
    "{value}, zai fara aiki idan kun sake buɗe Airhop",
  "settings.language.phone": "Harshen waya",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Sake buɗe yanzu",
  "settings.language.rtl_title": "Sake buɗe Airhop don kammalawa",
  "settings.language.rtl_body":
    "Sauyawa zuwa {value} na canza alƙiblar karatu, kuma Airhop zai iya canza alƙibla ne kawai lokacin da yake farawa. Rufe shi sannan sake buɗe shi don kammala sauyawar. Babu abin da zai ɓace, kuma ragarku za ta ci gaba da haɗuwa har sai kun yi haka.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "A kan layi",
  "settings.status.online_desc":
    "Ana iya ganin ku, ana yaɗa alama kuma ana neman na'urori",
  "settings.status.away": "Ba a nan",
  "settings.status.away_desc": "An dakatar da raga, babu nema ko yaɗa alama",
  "settings.status.invisible": "A ɓoye",
  "settings.status.invisible_desc":
    "Ba a yaɗa alama ta Bluetooth, amma wayoyin da aka haɗa da su ta Bluetooth ko Wi-Fi na ganin ku har yanzu",
  "settings.status.title": "Matsayi",
  "settings.status.set_a11y": "Saita matsayi zuwa {value}",
  "settings.status.edit": "Gyara matsayi",
  "settings.status.desc": "Zaɓi yadda za a riƙa ganin ku a ragar.",
  "settings.transfer.identity": "Shaida da maɓallai",
  "settings.transfer.identity_desc":
    "ID ɗinku na raga, sunan mai amfani, da abokan hulɗa",
  "settings.transfer.chats": "Hirarraki da tarihi",
  "settings.transfer.chats_desc":
    "Hirarraki, ƙungiyoyi, da tashoshin da kuka shiga",
  "settings.transfer.chats_without":
    "Ɗakunanku da ƙungiyoyinku, ba tare da saƙonninsu ba",
  "settings.transfer.wallet": "Ragowar kuɗin walat",
  "settings.transfer.wallet_desc": "Ecash da tarihin hada-hada",
  "settings.transfer.title": "Ƙaura zuwa sabuwar waya",
  "settings.transfer.desc":
    "Mayar da shaidarku, hirarraki, da walat zuwa wata na'ura",
  "settings.transfer.intro":
    "A sabuwar wayar, buɗe Airhop sannan zaɓi “Ƙaura daga wata waya”. Wayoyin biyu suna buƙatar Wi-Fi ɗaya ko hotspot, ba intanet ba.",
  "settings.transfer.erase_note":
    "Da zarar sabuwar wayar ta karɓi komai, za a shafe wannan wayar. Ba a mayar da hotuna da fayiloli ba.",
  "settings.transfer.auth_prompt": "Tabbatar cewa ku ne don mayar da shaidarku",
  "settings.transfer.scan_title": "Sikana lambar da ke kan sabuwar wayarku",
  "settings.transfer.aim": "Nuna kyamara ga lambar da ke kan sabuwar wayarku",
  "settings.transfer.wrong_code":
    "Wannan lambar abokin hulɗa ce. Sikana lambar da ke kan sabuwar wayarku.",
  "settings.transfer.camera_off_body":
    "Ba da izinin kyamara a Saituna don sikana lambar da ke kan sabuwar wayarku.",
  "settings.transfer.confirm_title": "A yi ƙaura zuwa wannan wayar?",
  "settings.transfer.verify_body":
    "Ya kamata sabuwar wayarku ta nuna waɗannan kalmomi iri ɗaya. Komai da ke nan zai koma gare ta, sannan a shafe wannan wayar.",
  "settings.transfer.confirm_cta": "Ƙaura",
  "settings.transfer.waiting_confirm": "Tabbatar a sabuwar wayarku",
  "settings.transfer.connecting": "Ana haɗawa da sabuwar wayarku",
  "settings.transfer.connecting_hint":
    "Idan wannan wayar ta nemi izinin gano na'urori a hanyar sadarwarku ta gida, ba da izini.",
  "settings.transfer.sending": "Ana ƙaura {percent}%",
  "settings.transfer.keep_open":
    "Bar wayoyin biyu a buɗe har sai wannan ya kammala.",
  "settings.transfer.finishing": "Ana kammalawa a sabuwar wayarku",
  "settings.transfer.erasing": "Ana shafe wannan wayar",
  "settings.transfer.done_title": "An yi ƙaura",
  "settings.transfer.done_body":
    "Shaidarku tana kan sabuwar wayarku yanzu, kuma an shafe wannan wayar.",
  "settings.transfer.failed_title": "Ƙaurar ba ta kammala ba",
  "settings.transfer.failed_unreachable":
    "An kasa isa ga sabuwar wayarku. Sanya wayoyin biyu a kan Wi-Fi ɗaya, ko kunna hotspot a ɗaya sannan shiga shi daga ɗayar.",
  "settings.transfer.failed_permission":
    "Airhop na buƙatar damar hanyar sadarwa ta gida don isa ga sabuwar wayarku. Ba da izini a Saituna, sannan sake gwadawa.",
  "settings.transfer.failed_wrong_phone":
    "Wayar da ta amsa ba ita ce wadda kuka sikana lambarta ba.",
  "settings.transfer.failed_incompatible":
    "Sabuwar wayarku na amfani da tsohuwar sigar Airhop. Sabunta Airhop a can, sannan sake gwadawa.",
  "settings.transfer.failed_canceled": "An soke ƙaurar a sabuwar wayarku.",
  "settings.transfer.failed_storage": "Sabuwar wayarku ta kasa ajiye komai.",
  "settings.transfer.failed_interrupted": "Haɗin ya katse kafin a aika komai.",
  "settings.transfer.unchanged":
    "Babu abin da ya koma, kuma wannan wayar na aiki kamar da.",
  "settings.transfer.unconfirmed_title": "Ƙaurar ta kammala?",
  "settings.transfer.unconfirmed_body":
    "Wannan wayar ta rasa haɗi da sabuwar wayar kafin ta tabbatar. Idan sabuwar wayarku na nuna sunanku, shafe wannan wayar. Idan ba haka ba, ci gaba da amfani da wannan sannan sake gwadawa.",
  "settings.transfer.erase_cta": "Shafe wannan wayar",
  "settings.transfer.keep_cta": "Ci gaba da amfani da wannan wayar",
  "settings.qr.permission_label": "Izinin hotuna",
  "settings.qr.permission_purpose": "ajiye lambar QR ɗinku",
  "settings.qr.saved": "An ajiye",
  "settings.qr.saved_body": "An ajiye lambar QR a ɗakin hotunanku.",
  "settings.qr.save_failed": "An kasa ajiyewa",
  "settings.qr.save_failed_body": "An kasa ajiye lambar QR. Sake gwadawa.",
  "settings.qr.share_message": "Ƙara ni a Airhop",
  "settings.qr.share_body":
    "Ƙara ni a Airhop — saƙon sirri ta raga, mai aiki ba tare da intanet ba.",
  "settings.qr.show_short": "Nuna QR",
  "settings.qr.title": "Lambar QR ɗinku",
  "settings.qr.note":
    "Wannan na ɗauke da maɓallanku na jama'a, waɗanda ke ba wasu damar aiko muku da saƙo daga ko'ina. Raba shi ne kawai da mutanen da kuka amince da su. Ba zai canza ba sai idan kun shafe shaidarku.",
  "settings.qr.code_label": "Lambar abokin hulɗa",
  "settings.qr.copy_code": "Kwafi lambar abokin hulɗa",
  "settings.qr.share": "Raba lambar QR",
  "settings.qr.share_short": "Raba QR",
  "settings.qr.download": "Sauke lambar QR",
  "settings.qr.download_short": "Sauke QR",
  "settings.qr.show": "Nuna lambar QR",
  "settings.wipe.trigger": "Fara shafewar gaggawa",
  "settings.wipe.trigger_desc":
    "Taɓa sau uku don shafewa nan take ba tare da tabbatarwa ba",
  "settings.wipe.title": "Shafewar gaggawa",
  "settings.wipe.now": "Shafe yanzu",
  "settings.wipe.desc": "Lalata dukkan maɓallai, saƙonni, da ecash nan take",
  "settings.wipe.body":
    "Wannan zai lalata dukkan maɓallanku, saƙonni, da ecash nan take. Ba za a iya mayar da wannan baya ba. Hotunan da kuka ajiye a ɗakin hotuna za su kasance a can.",
  "settings.wipe.in_progress": "Ana shafewa",
  "settings.wipe.in_progress_body":
    "Ana lalata maɓallanku, saƙonni da fayiloli. Wannan na ɗaukar 'yan daƙiƙoƙi, kuma zai kammala da kansa idan an rufe manhajar.",
  "settings.wipe.keys_failed": "An kasa lalata maɓallai",
  "settings.wipe.keys_failed_body":
    "Saƙonninku, abokan hulɗa da walat sun tafi, amma na'urar ta ƙi sakin maɓallanku. Buɗe kullen na'urar, sannan sake buɗe Airhop don kammala shafewar.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Tuntuɓe mu",
  "settings.help.contact_a11y": "Aika imel zuwa {address}",
  "settings.help.bug": "Ba da rahoton matsala",
  "settings.help.bug_desc": "Buɗe batu a GitHub",
  "settings.help.bug_a11y": "Ba da rahoton matsala a GitHub",
  "settings.help.faq": "Tambayoyin da aka fi yi",
  "settings.help.faq_desc": "Amsoshin tambayoyin da aka saba yi",
  "settings.help.faq_a11y": "Buɗe tambayoyin da aka fi yi",
  "settings.help.terms_desc": "Yadda za a iya amfani da Airhop",
  "settings.help.terms_a11y": "Buɗe Sharuɗɗan amfani",
  "settings.help.privacy_desc": "Abubuwan da ba ma tattarawa",
  "settings.help.privacy_a11y": "Buɗe Manufar tsare sirri",

  // ---- Settings: support ----
  "settings.support.card": "Kati ko UPI",
  "settings.support.card_desc": "Bankin intanet da walat, a duk duniya",
  "settings.support.card_a11y":
    "Tallafa da kati, UPI, bankin intanet, ko walat",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Kowane wata ko sau ɗaya, babu kuɗin dandali",
  "settings.support.sponsors_a11y": "Tallafa ta GitHub Sponsors",
  "settings.support.note":
    "Ina gina Airhop a lokacin hutuna. Babu masu zuba jari, kuma babu tallace-tallace. Idan yana da amfani a gare ku, gudummawa tana taimakawa sosai wajen ci gaba da haɓaka shi. Ko ta yaya, kowane fasali zai ci gaba da kasancewa kyauta.",

  // ---- Settings: about and version ----
  "settings.about.version": "Siga",
  "settings.about.version_desc": "Sigar yanzu",
  "settings.about.version_a11y": "Duba siga kuma bincika sabuntawa",
  "settings.about.release_notes": "Bayanan fitowa",
  "settings.about.release_notes_desc": "Sabbin abubuwa a sabuwar fitowa",
  "settings.about.release_notes_a11y": "Buɗe bayanan sabuwar fitowa a GitHub",
  "settings.about.source": "Lambar tushe",
  "settings.about.source_a11y": "Buɗe lambar tushe a GitHub",
  "settings.about.licenses": "Lasisin buɗaɗɗiyar manhaja",
  "settings.about.open_repo": "Buɗe rumbun lambar {name}",
  "settings.about.licenses_desc": "Kunshe-kunshen buɗaɗɗiyar manhaja daga wasu",
  "settings.about.licenses_a11y": "Duba lasisin kunshe-kunshen wasu",
  "settings.version.codename": "Sunan siga",
  "settings.version.check": "Bincika sabuntawa",
  "settings.version.credit": "An ƙera da {heart} daga {author}",
  "settings.version.heart_a11y": "ƙauna",
  "settings.version.number": "Siga {version}",
  "settings.version.released_under": "An fitar da shi ƙarƙashin {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} na da girman {size}, fiye da iyakar {cap}.",
  "transfer.failed.malformed":
    "Wani abin haɗe ya iso a lalace kuma an kasa buɗe shi. Roƙe su su sake aiko shi.",
  "transfer.failed.unsupported_type":
    "Wani abin haɗe ya iso a tsarin da wannan manhajar ba za ta iya buɗewa ba.",
  "transfer.failed.type_mismatch":
    "An ƙi wani abin haɗe: abin da ke cikinsa bai dace da nau'in fayil ɗin da ya ce shi ne ba.",
  "transfer.failed.storage":
    "Wani abin haɗe ya iso amma an kasa ajiye shi. Duba sararin da ya rage a ma'aji.",
  "transfer.badge.waiting": "Ana jira · {name}",
  "transfer.badge.sending": "Ana aika {name}",
  "transfer.badge.receiving": "Ana karɓar {name}",
  "transfer.kind.photo": "Hoto",
  "transfer.kind.video": "Bidiyo",
  "transfer.kind.voice": "Saƙon murya",
  "transfer.this.photo": "Wannan hoton",
  "transfer.this.video": "Wannan bidiyon",
  "transfer.this.voice": "Wannan saƙon muryar",
  "transfer.this.file": "Wannan fayil ɗin",
  "transfer.kind.document": "Takarda",
  "transfer.kind.voice_preview": "Saƙon murya",
  "transfer.kind.photo_preview": "Hoto",
  "transfer.kind.video_preview": "Bidiyo",
  "transfer.kind.document_preview": "Takarda",

  // ---- System notifications ----
  "notif.channel.messages": "Saƙonni",
  "notif.channel.nearby": "Mutanen kusa",
  "notif.channel.nearby_desc":
    "Sanarwa lokaci-lokaci idan ragar ta gano mutane a cikin zangon Bluetooth.",
  "notif.channel.ring": "Ƙararrawa",
  "notif.channel.ring_desc":
    "Faɗakarwa daga abokan hulɗar da kuka ba izinin buga muku ƙararrawa.",
  "notif.nearby.body": "A cikin zangon Bluetooth yanzu. Taɓa don buɗe ragar.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Wani",
  "notif.notice_urgent": "Shelar gaggawa · {content}",
  "notif.notice": "Shela · {content}",
  "notif.incoming_file": "Fayil mai shigowa",
  "notif.preview.photo": "📷 Hoto",
  "notif.preview.voice": "🎤 Saƙon murya",
  "notif.preview.video": "🎥 Bidiyo",
  "notif.preview.document": "📄 Takarda",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Sabon saƙo",
  "notif.hidden.channel": "Sabbin abubuwa",
  "notif.hidden.mention": "An ambace ku",
  "notif.mention.title": "Ambato daga {sender}",
  "notif.ring.hidden": "Ƙararrawa",
  "notif.ring.title": "{sender} na buga muku ƙararrawa",
  "notif.ring.body": "Duba saƙonninku",
  "notif.action.reply": "Amsa",
  "notif.action.send": "Aika",
  "notif.action.mark_read": "Yi alamar an karanta",
  "notif.reply.failed_title": "Ba a aika ba",
  "notif.reply.failed_body":
    "Ba a aika amsarku ga {chat} ba. Buɗe hirar don sake gwadawa.",
  "notif.reply.held_title": "Ana jiran aikawa",
  "notif.reply.held_body":
    "Za a aika amsarku ga {chat} da zarar Airhop ya fara aiki.",
  "notif.reply.cut_title": "An aika wani ɓangare",
  "notif.reply.cut_body":
    "Amsarku ga {chat} ta yi tsawo sosai, don haka ba a aika ƙarshenta ba.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "minti {count} da ya wuce",
    other: "minti {count} da suka wuce",
  },
  "format.hours_ago": {
    one: "awa {count} da ta wuce",
    other: "awa {count} da suka wuce",
  },
  "format.days_ago": {
    one: "kwana {count} da ya wuce",
    other: "kwana {count} da suka wuce",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} da ba a karanta ba",
    other: "{label}, {count} da ba a karanta ba",
  },
  "a11y.new_count": {
    one: "{label}, sabo {count}",
    other: "{label}, sababbi {count}",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Nuna ƙarin {count}",
    other: "Nuna ƙarin {count}",
  },
  "chat.channels.show_more_a11y": {
    one: "Nuna ƙarin tashar asali {count}",
    other: "Nuna ƙarin tashar asali {count}",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} da ba a karanta ba",
    other: "{count} da ba a karanta ba",
  },
  "chat.presence.active": {
    one: "Mutum {count} na aiki",
    other: "Mutum {count} suna aiki",
  },
  "chat.presence.nearby": {
    one: "Mutum {count} a kusa",
    other: "Mutum {count} a kusa",
  },
  "chat.presence.members": {
    one: "Mamba {count}",
    other: "Mamba {count}",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Ƙungiya ta sirri  ·  mamba {count}",
    other: "Ƙungiya ta sirri  ·  mamba {count}",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "Saura {count}",
    other: "Saura {count}",
  },
  "chat.thread.queued_more": {
    one: "Ƙarin {count} na jiran aikawa",
    other: "Ƙarin {count} suna jiran aikawa",
  },
  "chat.thread.across_bridge": {
    one: "Mutum {count} a ɗaya gefen gadar",
    other: "Mutum {count} a ɗaya gefen gadar",
  },
  "chat.thread.go_back_unread": {
    one: "Koma baya, {count} da ba a karanta ba",
    other: "Koma baya, {count} da ba a karanta ba",
  },
  "chat.thread.notices_new": {
    one: "Shelolin wannan tasha, sabuwa {count}",
    other: "Shelolin wannan tasha, sababbi {count}",
  },
  "chat.thread.jump_latest_new": {
    one: "Je zuwa saƙo na baya-bayan nan, sabo {count}",
    other: "Je zuwa saƙo na baya-bayan nan, sababbi {count}",
  },
  "chat.board.urgent_many": {
    one: "Sabuwar shelar gaggawa {count} · buɗe Sheloli",
    other: "Sababbin shelolin gaggawa {count} · buɗe Sheloli",
  },
  "chat.select.count": {
    one: "An zaɓi {count}",
    other: "An zaɓi {count}",
  },
  "chat.select.forward": {
    one: "Tura saƙo {count}",
    other: "Tura saƙo {count}",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "Ana iya isa ga {reachable} cikin mamba {count}",
    other: "Ana iya isa ga {reachable} cikin mamba {count}",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "Mutum {count} na magana",
    other: "Mutum {count} suna magana",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "Ƙara {count}",
    other: "Ƙara {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "za ta ɓace cikin awa {count}",
    other: "za ta ɓace cikin awa {count}",
  },
  "chat.notices.fades_in_days": {
    one: "za ta ɓace cikin kwana {count}",
    other: "za ta ɓace cikin kwana {count}",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Sanarwa {count} a wannan jerin. Sharewa na cire ta daga nan kawai, kuma saƙon zai kasance ba a karanta ba a hirarsa. Yin alamar an karanta duka na share duka biyun.",
    other:
      "Sanarwa {count} a wannan jerin. Sharewa na cire su daga nan kawai, kuma saƙonnin za su kasance ba a karanta ba a hirarrakinsu. Yin alamar an karanta duka na share duka biyun.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Share sanarwa {count}",
    other: "Share dukkan sanarwa {count}",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Ɗakin jama'a na nuna saƙo {count} ne kawai a jere daga mutum ɗaya, don haka sauran za su ɓace. Tura kaɗan a lokaci guda.",
    other:
      "Ɗakin jama'a na nuna saƙo {count} ne kawai a jere daga mutum ɗaya, don haka sauran za su ɓace. Tura kaɗan a lokaci guda.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Gadar raga a kunne · mutum {count} a ɗaya gefen gadar",
    other: "Gadar raga a kunne · mutum {count} a ɗaya gefen gadar",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "Mutum {count} na cikin zango",
    other: "Mutum {count} suna cikin zango",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "Nisan mataki {count}",
    other: "Nisan mataki {count}",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "An duba kuɗin aiki na ƙarshe kwana {count} da ya wuce. Idan wannan mai buga ecash ya ƙara kuɗin aikinsa tun daga lokacin, aikawar na iya ɗan ƙara tsada.",
    other:
      "An duba kuɗin aiki na ƙarshe kwana {count} da suka wuce. Idan wannan mai buga ecash ya ƙara kuɗin aikinsa tun daga lokacin, aikawar na iya ɗan ƙara tsada.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "An raba ragowar kuɗi tsakanin mai buga ecash {count}. Mayar da shi zuwa ɗaya.",
    other:
      "An raba ragowar kuɗi tsakanin masu buga ecash {count}. Mayar da shi zuwa ɗaya.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} da ba a tabbatar ba",
    other: "{count} da ba a tabbatar ba",
  },
  "wallet.mint.remove_pending": {
    one: "Biyan kuɗi {count} a {mint} bai kammala ba tukuna. Cire mai buga ecash ɗin zai watsar da shi, tare da duk abin da zai iya dawo da shi.",
    other:
      "Biyan kuɗi {count} a {mint} ba su kammala ba tukuna. Cire mai buga ecash ɗin zai watsar da su, tare da duk abin da za su iya dawo da shi.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "Ƙarin kuɗi {count} na jiran biya. Ana sake dubawa duk lokacin da aka buɗe manhajar.",
    other:
      "Ƙarin kuɗi {count} suna jiran biya. Ana sake dubawa duk lokacin da aka buɗe manhajar.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "An dawo da tsabar kuɗi {count} da ba a kashe ba daga {mints}.",
    other: "An dawo da tsabar kuɗi {count} da ba a kashe ba daga {mints}.",
  },
  "wallet.backup.already_held": {
    one: "Tsabar kuɗi {count} da aka samu tana cikin wannan walat tuni, don haka ba a sake ƙirga ta ba.",
    other:
      "Tsabar kuɗi {count} da aka samu suna cikin wannan walat tuni, don haka ba a sake ƙirga su ba.",
  },
  "wallet.backup.already_spent": {
    one: "An samu tsabar kuɗi {count} amma an riga an kashe ta, don haka ba a ƙara komai ba. Wannan al'ada ce: kowace tsabar kuɗi da kuka taɓa kashewa tana nan a bayanan da mai buga ecash ke ajiyewa.",
    other:
      "An samu tsabar kuɗi {count} amma an riga an kashe su, don haka ba a ƙara komai ba. Wannan al'ada ce: kowace tsabar kuɗi da kuka taɓa kashewa tana nan a bayanan da mai buga ecash ke ajiyewa.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "An riga an kashe tsabar kuɗi {count}, kuma an cire ta.",
    other: "An riga an kashe tsabar kuɗi {count}, kuma an cire su.",
  },
  "wallet.activity.show_more": {
    one: "Nuna ƙarin {count}",
    other: "Nuna ƙarin {count}",
  },
  "wallet.activity.show_more_a11y": {
    one: "Nuna ƙarin biyan kuɗi {count}",
    other: "Nuna ƙarin biyan kuɗi {count}",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "Daƙiƙa {count}",
    other: "Daƙiƙa {count}",
  },
  "settings.general.retention_days": {
    one: "Kwana {count}",
    other: "Kwana {count}",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "An ƙara {count} cikin {max}",
    other: "An ƙara {count} cikin {max}",
  },
  "settings.network.relay_limit": {
    one: "Za a iya ƙara sabar {count}. Cire ta don ƙara wata.",
    other: "Za a iya ƙara sabar {count}. Cire ɗaya don ƙara wata.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "Haɗin rediyo {count} a buɗe",
    other: "Haɗin rediyo {count} a buɗe",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "Fayil {count} na tafiya",
    other: "Fayil {count} suna tafiya",
  },
  "transfer.badge.a11y": {
    one: "{label}, kashi {count} cikin ɗari. Buɗe hira.",
    other: "{label}, kashi {count} cikin ɗari. Buɗe hira.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Wani na kusa",
    one: "Mutum {count} na kusa",
    other: "Mutum {count} suna kusa",
  },
};

export const ha = { strings, plurals };

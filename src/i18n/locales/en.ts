// English: the source of truth for every other locale.
//
// `locales/types.ts` derives `TranslationKey` and `PluralKey` from this file, and
// every locale is annotated with them, so a key added here is a compile error
// elsewhere until it is filled in. There is no runtime fallback.
//
// Sections follow the app: shell, onboarding, chats, mesh, wallet, contacts,
// settings in the hub's row order, then transfers and system notifications,
// which no single screen owns. Keys are flat and dotted,
// `<area>.<screen>.<thing>`. `scripts/i18n-build-locale.js` lifts the order and
// the section banners from here, so every locale mirrors both.
//
// Rules. `__tests__/catalog.test.ts` enforces all but Whole sentences and
// Never claim, which are the reviewer's:
//
//   Punctuation      Having started a second sentence, finish it. Titles,
//                    buttons and one-line row subtitles take no full stop;
//                    modal bodies and anything reaching two sentences take one
//                    on every sentence. Every catalog follows this in its own
//                    script's punctuation.
//   Placeholders     Named (`{count}`), never positional. Anything inside them
//                    is user content and is never translated.
//   Plurals          Through `tPlural`, never by appending to a stem, and
//                    every string that carries a count is one. Counts
//                    measured in bytes say so: a UTF-8 budget is not characters,
//                    since one emoji spends four.
//   Exactly one      `one` always shows `{count}`, since in many languages it
//                    covers 21 or 5 as well. Wording that means exactly one
//                    ("Someone nearby") is the `=1` form.
//   Whole sentences  A value is never a fragment spliced into another string:
//                    a label lower-cased into a sentence, or a reason clause.
//                    Give each case its own key.
//   Never in here    Anything that crosses the wire or derives an identity: the
//                    username word lists, the transmitted /hug and /slap text
//                    (bitchat matches it as an English substring), command
//                    tokens, channel names, geohashes, user content, license
//                    texts. Localize the hint describing a command, never the
//                    command. The wordmark "airhop" is drawn as part of the
//                    brand mark and is never translated or transliterated, and
//                    the endonyms in src/i18n/languages.ts stay in their own
//                    script.
//   US English       Spelling and grammar, not units: distances stay metric.
//   Typography       Typographic apostrophes and quotes, never straight ones.
//   Never claim      That Android needs location to find Bluetooth devices (the
//                    manifest asserts neverForLocation on BLUETOOTH_SCAN), or
//                    that clearing the cache can retrieve a file again (there is
//                    no request-that-file protocol). Both mislead about what the
//                    app can do.
//
// See docs/spec/ARCHITECTURE.md.

export const strings = {
  // ---- Common vocabulary ----
  "common.back": "Back",
  "common.close": "Close",
  "common.cancel": "Cancel",
  "common.ok": "OK",
  "common.done": "Done",
  "common.continue": "Continue",
  "common.try_again": "Try again",
  "common.camera_failed": "Couldn’t open the camera",
  "common.add": "Add",
  "common.remove": "Remove",
  "common.delete": "Delete",
  "common.copy": "Copy",
  "common.copied": "Copied",
  "common.share": "Share",
  "common.settings": "Settings",
  "common.on": "On",
  "common.off": "Off",

  // ---- Dates ----
  "format.today": "Today",
  "format.yesterday": "Yesterday",
  "format.just_now": "just now",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Chats",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Wallet",
  "nav.tab.profile": "You",
  "a11y.tab.new_peers": "{label}, someone new nearby",
  "nav.notifications": "Notifications",
  "chat.subtab.channels": "Channels",
  "chat.subtab.direct": "Direct",
  "chat.subtab.dms": "Direct messages",
  "chat.search.placeholder": "Search chats…",
  "chat.search.a11y": "Search chats and messages",
  "chat.search.close": "Close search",
  "chat.search.clear": "Clear search",
  "chat.filter.a11y": "Filter chats",
  "chat.filter.all": "All",
  "chat.filter.unread": "Unread",
  "chat.filter.groups": "Groups",
  "chat.filter.verified": "Verified",
  "chat.filter.nearby": "Nearby",
  "chat.filter.private": "Private",
  "chat.filter.none": "No chats match this filter",
  "mesh.view.radar": "Radar view",
  "mesh.view.list": "List view",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "List",

  // ---- Legal document names ----
  "legal.last_updated": "Last updated: {date}",
  "legal.terms": "Terms of Service",
  "legal.privacy": "Privacy Policy",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Private mesh communication",
  "onboarding.welcome.cta": "Get started",
  "onboarding.welcome.cta_hint": "Agree to the terms below to continue",
  "onboarding.welcome.consent_a11y":
    "Agree to the Terms of Service and Privacy Policy",
  "onboarding.welcome.open_terms": "Open Terms of Service",
  "onboarding.welcome.open_privacy": "Open Privacy Policy",
  "onboarding.welcome.consent":
    "By tapping {cta}, you agree to our {terms} and {privacy}.",
  "onboarding.welcome.transfer": "Transfer from another phone",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Generating your identity",
  "onboarding.identity.body":
    "Creating your cryptographic keys on this device.\nNothing is sent anywhere.",
  "onboarding.identity.failed_heading": "Couldn’t create your keys",
  "onboarding.identity.failed_body":
    "This device wouldn’t let Airhop store them securely. Try again, or restart your phone and reopen Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Steps: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "Generating X25519 static key pair",
  "onboarding.identity.step.ed25519": "Generating Ed25519 signing key pair",
  "onboarding.identity.step.keychain": "Storing keys in OS Keychain",
  "onboarding.identity.step.peer_id": "Deriving peer ID",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Your name on the mesh",
  "onboarding.username.peer_id": "Peer ID",
  "onboarding.username.card_full_a11y":
    "Your name on the mesh is {username}. Peer ID {peerID}. Algorithm: {algorithm}. Storage: {storage}. Account required: {account}.",
  "onboarding.username.explanation":
    "This username is deterministically derived from your public key. It is the same on every device that sees your peer ID.",
  "onboarding.username.cta": "Enter Airhop",
  "onboarding.username.prop.algorithm": "Algorithm",
  "onboarding.username.prop.storage": "Storage",
  "onboarding.username.prop.storage_value": "OS Keychain only",
  "onboarding.username.prop.account": "Account required",
  "onboarding.username.prop.account_value": "None",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Transfer from another phone",
  "onboarding.transfer.preparing": "Getting ready",
  "onboarding.transfer.scan_heading": "Scan this code with your old phone",
  "onboarding.transfer.step_open": "Open Airhop on your old phone",
  "onboarding.transfer.step_go": "Go to {tab}, then {row}",
  "onboarding.transfer.step_scan": "Point it at this code",
  "onboarding.transfer.network_note":
    "Both phones need the same Wi-Fi or a hotspot. Nothing goes over the internet.",
  "onboarding.transfer.qr_a11y":
    "Transfer code. Scan it with Airhop on your old phone.",
  "onboarding.transfer.offline_title": "Connect to Wi-Fi",
  "onboarding.transfer.offline_body":
    "Put both phones on the same Wi-Fi, or turn on the hotspot on one and join it from the other. No internet needed.",
  "onboarding.transfer.incoming": "Transferring {name}",
  "onboarding.transfer.confirm_title": "Check your old phone",
  "onboarding.transfer.confirm_body":
    "Your old phone should show these same words. If it shows different words, or none, cancel.",
  "onboarding.transfer.confirm_cta": "They match",
  "onboarding.transfer.waiting_old": "Tap {action} on your old phone",
  "onboarding.transfer.receiving": "Receiving {percent}%",
  "onboarding.transfer.saving": "Saving to this phone",
  "onboarding.transfer.releasing": "Finishing on your old phone",
  "onboarding.transfer.keep_open": "Keep both phones open until this finishes.",
  "onboarding.transfer.check_title": "Check your old phone",
  "onboarding.transfer.check_body":
    "Everything is on this phone. Before you continue, make sure your old phone says it was erased, or choose Erase this phone on it.",
  "onboarding.transfer.failed_title": "Transfer didn’t finish",
  "onboarding.transfer.failed_canceled":
    "The transfer was canceled on your old phone. Nothing was saved here.",
  "onboarding.transfer.failed_interrupted":
    "The connection dropped. Nothing was saved here.",
  "onboarding.transfer.failed_storage":
    "This phone couldn’t save what arrived, so nothing was kept.",
  "onboarding.transfer.failed_incompatible":
    "Your old phone runs a newer Airhop. Update this phone, then try again.",
  "onboarding.transfer.failed_unavailable":
    "This phone can’t open a local network connection.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Welcome to Airhop!",
  "onboarding.hello.p1":
    "Airhop is built on top of bitchat as an independent, open source side project. It’s not affiliated with or endorsed by the bitchat project, and not an impersonation of any existing app or service, just something I enjoy building and sharing with the community.",
  "onboarding.hello.p2":
    "This is the first iOS and Android release, so while I’ve tested it with friends, you’ll probably run into a few bugs. If you do, or if you have an idea for a feature, I’d love to hear from you. Open an issue on {github} or send me an email at {email}.",
  "onboarding.hello.p3":
    "If Airhop is useful to you, consider leaving a star on {github} or a review on the {store}. It helps more people discover the project. Thanks for giving it a try!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Before your phone asks",
  "onboarding.primer.lede": "Here is what each one does, and what it does not.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Finds nearby devices and relays messages between them. This creates the mesh and works without an internet connection.",
  "onboarding.primer.location.title": "Location",
  "onboarding.primer.location.body":
    "Places you in nearby area channels, from a block to a region. Airhop never tracks you, and your precise location never leaves your device.",
  "onboarding.primer.notifications.title": "Notifications",
  "onboarding.primer.notifications.body":
    "Receive alerts for new messages even when the app is closed. Notifications are created locally on your device, with no server involvement.",
  "onboarding.primer.footnote":
    "You can say no. Messages still travel over the internet, and you can change your mind later in Settings.",
  "onboarding.primer.cta_a11y": "Continue to the permission prompts",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Bluetooth access",
  "permission.bluetooth.purpose": "discover nearby devices over the mesh",
  "permission.location.label": "Location access",
  "permission.location.purpose":
    "reach location channels beyond Bluetooth range",
  "permission.open_settings": "Open Settings",
  "permission.not_now": "Not now",
  "permission.blocked_title": "{label} is off",
  "permission.blocked_body": "Turn it on in Settings to {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Something went wrong",
  "error.boundary.body":
    "Airhop hit an unexpected problem and had to stop what it was showing.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Can’t open your keys",
  "launch.keys_unreadable_body":
    "Your phone didn’t unlock Airhop’s keys. Unlock it, then try again.",
  "launch.start_over": "Erase and start over",
  "launch.start_over_confirm_title": "Erase this phone?",
  "launch.start_over_confirm_body":
    "Your identity, messages, contacts and wallet on this phone are destroyed, and you start again as someone new. This cannot be undone.",

  // ---- App lock ----
  "lock.title": "Airhop is locked",
  "lock.body": "Unlock it with your phone’s screen lock.",
  "lock.unlock": "Unlock",
  "lock.auth_prompt": "Confirm it’s you to open Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Default channels",
  "chat.channels.yours": "Your channels",
  "chat.channels.none": "No channels yet",
  "chat.channels.none_hint": "Tap {plus} above to join or create one.",
  "chat.channels.none_desc":
    "No channels yet. Use the add button in the header to join or create one.",
  "chat.channels.show_fewer": "Show fewer default channels",
  "chat.channels.show_less": "Show less",
  "chat.channels.info": "Channel info",
  "chat.channels.pin": "Pin channel",
  "chat.channels.unpin": "Unpin channel",
  "chat.channels.mute": "Mute channel",
  "chat.channels.unmute": "Unmute channel",
  "chat.channels.leave": "Leave channel",
  "chat.channels.leave_confirm": "Leave",
  "chat.channels.clear_body":
    "Delete all messages in {name}? This can’t be undone.",
  "chat.channels.leave_body":
    "Leave {name}? You will stop receiving its messages, and its history is removed from this device.",
  "chat.channels.more_options": "More options for {name}",
  "chat.channels.row_hint": "Double tap and hold for more options",
  "chat.channels.teleported_tag": "{level}  ·  teleported",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Clear chat",
  "chat.dm.remove_contact": "Remove contact",
  "chat.dm.block": "Block this peer",
  "chat.dm.block_confirm": "Block",
  "chat.dm.delete": "Delete chat",
  "chat.dm.delete_body":
    "This removes the conversation from your list and deletes its messages. The contact is kept, and a new message from them starts a fresh chat.",
  "chat.dm.in_range": "in range",
  "chat.dm.row_hint": "Double tap and hold for more options",
  "chat.dm.none": "No direct messages",
  "chat.dm.none_desc":
    "Go to the Mesh tab and tap a peer to start an encrypted DM.",
  "chat.dm.contact_info": "Contact info",
  "chat.group.info": "Group info",
  "chat.dm.pin": "Pin chat",
  "chat.dm.unpin": "Unpin chat",
  "chat.dm.mute": "Mute chat",
  "chat.dm.unmute": "Unmute chat",
  "chat.dm.clear_body":
    "Delete all messages with {name}? This can’t be undone.",
  "chat.dm.remove_contact_body":
    "Remove {name}? This deletes the conversation and forgets the contact. They can still reach you if they message again.",
  "chat.dm.block_body":
    "Block {name}? You won’t see them on the Mesh tab or receive messages from them, even if they’re nearby.",
  "chat.dm.more_options": "More options for {name}",
  "chat.dm.remove_contact_short": "Remove contact",
  "chat.dm.block_short": "Block contact",
  "chat.dm.signing_key_refused":
    "Someone presented a different key for {name}, and Airhop refused it. This chat keeps the key it already had.",
  "chat.dm.delete_short": "Delete chat",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Clear messages",
  "chat.clear_confirm": "Clear",
  "chat.group_badge": "Group",
  "chat.more": "More",
  "chat.no_messages": "No messages yet",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Draft: {draft}",
  "chat.presence.nearby_none": "No one nearby",
  "chat.presence.active_none": "No one active",
  "chat.you": "You",
  "chat.a11y.channel": "Channel {name}",
  "chat.a11y.group": "Group {name}",
  "chat.a11y.muted": "muted",
  "chat.a11y.pinned": "pinned",
  "chat.pin_limit": "You can pin up to {max} chats",
  "chat.pin_limit_body": "Unpin one to make room.",

  // ---- Chats: start something new ----
  "chat.new.title": "Start something new",
  "chat.new.channel": "Create a private channel",
  "chat.new.channel_label": "Private channel",
  "chat.new.channel_desc":
    "A room anyone with the link can join. Create one, or join with a link you were sent.",
  "chat.new.group": "Create a private group",
  "chat.new.group_label": "Private group",
  "chat.new.group_desc":
    "Pick specific people. Up to 64. Over Bluetooth, and the internet when it is on.",
  "chat.new.place": "Go to a place by geohash",
  "chat.new.place_label": "Go to a place",
  "chat.new.place_desc": "Open a location channel anywhere by its geohash.",
  "chat.new.reach": "Reach",
  "chat.new.reach_internet": "Reaches members over Bluetooth and the internet.",
  "chat.new.reach_mesh": "Works in Bluetooth range, not over the internet.",
  "chat.new.reach_internet_desc":
    "Reaches members over the internet too. Relays can see the channel is active, never its messages or who is in it.",
  "chat.new.reach_mesh_desc":
    "Stays on the local mesh. Most private, nothing leaves Bluetooth range.",
  "chat.new.join_link": "Join a private channel with an invite link",
  "chat.new.back_to_chooser": "Back to the chooser",
  "chat.new.create_channel": "Create channel",
  "chat.new.name_required": "Enter a channel name first",
  "chat.new.name_taken": "That name is already taken",
  "chat.new.create": "Create",
  "chat.new.e2ee": "End-to-end encrypted. Only members can read the messages.",
  "chat.new.invite_only":
    "Invite only. Anyone you share the link with can join. It stays hidden from everyone else, even peers nearby.",
  "chat.new.name_exists": "A channel with this name already exists.",
  "chat.new.reach_bluetooth_chip": "Bluetooth only",
  "chat.new.reach_internet_chip": "Bluetooth + Internet",
  "chat.new.have_link": "Join with an invite link",

  // ---- Chats: join by link ----
  "chat.join.title": "Join with a link",
  "chat.join.not_airhop": "That is not an Airhop link.",
  "chat.join.reach_internet":
    "Reaches members over Bluetooth and the internet.",
  "chat.join.reach_mesh": "Stays in Bluetooth range.",
  "chat.join.contact_card":
    "A contact code. Adds them to your contacts and opens the chat.",
  "chat.join.unverified": "That link could not be verified",
  "chat.join.unverified_body":
    "The contact code does not match its own keys, so it was not added. Ask them to send a fresh one.",
  "chat.join.paste": "Paste from clipboard",
  "chat.join.join": "Join",
  "chat.join.public_channel":
    "Public channel {name}. Anyone nearby can read it.",
  "chat.join.private_channel": "Private channel {name}. {reach}",
  "chat.join.dm_with": "Direct message with {name}.",
  "chat.join.joined_as": "Joined as {name}",
  "chat.join.name_clash_body":
    "You are already in a different {name}. Channel names are just labels, so this invite opened its own channel and the one you were in is untouched.",
  "chat.join.paste_hint":
    "An Airhop link starts with airhop://. Paste one here, or check the one a tapped link filled in.",
  "chat.join.key_note":
    "A private channel invite carries the key, so joining is instant and nothing is asked of anyone else.",
  "chat.join.offline_note":
    "Works offline. The link is read on this device, and the channel reaches however its creator set it up.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "Could not open that cell. Try again in a moment.",
  "chat.jump.title": "Go to a place",
  "chat.jump.globe": "Pick on the globe",
  "chat.jump.globe_note": "Spin to any place. Works offline.",
  "chat.jump.saved": "Saved places",
  "chat.jump.nearby": "Nearby",
  "chat.jump.anywhere":
    "Open a public location channel anywhere, even a place you are not.",
  "chat.jump.geohash_note":
    "Enter its geohash. Everyone whose location falls in that cell shares the channel.",
  "chat.jump.teleport_note":
    "You show as teleported, not nearby. It reaches over the internet only.",
  "chat.jump.level_cell": "{level} cell",
  "chat.jump.already_here":
    "You are already here. Go opens your {name} channel.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "Open the cell to the north",
  "chat.jump.open_ne": "Open the cell to the northeast",
  "chat.jump.open_e": "Open the cell to the east",
  "chat.jump.open_se": "Open the cell to the southeast",
  "chat.jump.open_s": "Open the cell to the south",
  "chat.jump.open_sw": "Open the cell to the southwest",
  "chat.jump.open_w": "Open the cell to the west",
  "chat.jump.open_nw": "Open the cell to the northwest",
  "chat.jump.open_place": "Open {name}",
  "chat.jump.remove_place": "Remove {name} from saved places",
  "chat.jump.go": "Go",
  "chat.jump.how":
    "To find a geohash: open a location channel > tap its name > copy it from there.",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "Drag to spin · pinch to zoom · tap to focus",
  "chat.globe.zoom_in": "Zoom in to choose a cell",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Go to {cell}",
  "chat.globe.larger": "Larger cell",
  "chat.globe.smaller": "Smaller cell",
  "chat.globe.label": "Globe, centered on {cell}",
  "chat.globe.adjust": "Swipe up or down to change the cell size",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Could not reach every member. Try again while they’re nearby.",
  "chat.group.you_were_added": "You were added to {name}.",
  "chat.timer.you_set_1": "You set disappearing messages to 1 day",
  "chat.timer.you_set_7": "You set disappearing messages to 7 days",
  "chat.timer.you_set_30": "You set disappearing messages to 30 days",
  "chat.timer.you_off": "You turned off disappearing messages",
  "chat.timer.you_set_local_1":
    "You set disappearing messages to 1 day on this phone",
  "chat.timer.you_set_local_7":
    "You set disappearing messages to 7 days on this phone",
  "chat.timer.you_set_local_30":
    "You set disappearing messages to 30 days on this phone",
  "chat.timer.you_off_local":
    "You turned off disappearing messages on this phone",
  "chat.timer.peer_set_1": "{name} set disappearing messages to 1 day",
  "chat.timer.peer_set_7": "{name} set disappearing messages to 7 days",
  "chat.timer.peer_set_30": "{name} set disappearing messages to 30 days",
  "chat.timer.peer_off": "{name} turned off disappearing messages",
  "chat.timer.sheet_shared":
    "For messages sent from now on, on both phones. Each one counts down from when it’s sent on the sender’s phone, and from when it’s first read on the other. Screenshots can’t be prevented.",
  "chat.timer.sheet_pending":
    "Set on this phone. It reaches {name} the next time you’re connected, then applies on both phones.",
  "chat.timer.sheet_bitchat":
    "Only on this phone. {name}’s app doesn’t support shared timers.",
  "chat.timer.sheet_local":
    "Only on this phone for now. If {name}’s app supports shared timers, it reaches them the next time you connect.",
  "chat.group.invited": "You’re invited to {name}.",
  "chat.group.invited_you": "Invited you to {name}",
  "chat.group.decline": "Decline",
  "chat.group.decline_title": "Decline the invite to {name}?",
  "chat.group.decline_body":
    "{name} isn’t in your contacts. Block them too, and you won’t get invites or messages from them again.",
  "chat.group.decline_block": "Decline and block",
  "chat.group.you_were_removed":
    "You were removed from {name}. You can no longer read or send messages here.",
  "chat.group.removed_you": "Removed you from {name}",
  "chat.group.add_failed": "Could not add them",
  "chat.group.add_failed_body":
    "Nothing changed. Either they are not reachable right now, the group is full at 64, or you are not its creator.",
  "chat.group.remove_failed": "Could not remove them",
  "chat.group.remove_failed_body":
    "Nothing changed. Only the person who created the group can change who is in it.",
  "chat.group.leave_creator_body":
    "Leave {name}? You created this group, and only its creator can add or remove members, so no one will be able to after you leave. Its history is removed from this device.",
  "chat.group.e2ee":
    "End-to-end encrypted. Only members can read the messages.",
  "chat.group.cap":
    "Up to 64 people, chosen by you. There is no invite link, so nobody joins by being forwarded one.",
  "chat.group.reach":
    "Members in Bluetooth range get messages directly. The rest get them over the internet when it is on, or once they are back in range.",
  "chat.group.members_label": "Members",
  "chat.group.none_in_range":
    "No one is in range. Members must be nearby when you create the group.",
  "chat.group.create_title": "Create a group",
  "chat.group.name_placeholder": "Group name",
  "chat.group.create": "Create",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Local mesh · Bluetooth only",
  "chat.scope.mesh_desc":
    "Reaches devices within Bluetooth range (roughly 10 to 100 meters). No internet required. Ideal for local coordination.",
  "chat.scope.block": "City block · ~100m",
  "chat.scope.block_desc":
    "City-block level coverage. Messages are bridged over the internet so peers outside Bluetooth range but nearby can participate.",
  "chat.scope.neighborhood": "Neighborhood · ~1km",
  "chat.scope.neighborhood_desc":
    "Neighborhood coverage. Relay-assisted so peers across the area are reachable even without a direct Bluetooth link.",
  "chat.scope.city": "City · ~10km",
  "chat.scope.city_desc":
    "City-wide channel. Uses geo-located internet relays to reach peers across the metro area.",
  "chat.scope.province": "Province or state · ~100km",
  "chat.scope.province_desc":
    "Provincial or state coverage. Bridged over the internet for regional reach across hundreds of kilometers.",
  "chat.scope.country": "Country or region · ~1000km",
  "chat.scope.country_desc":
    "Country-wide coverage. Any Airhop or bitchat user in the region can join and read messages.",
  "chat.transport.bluetooth": "Bluetooth only",
  "chat.transport.both": "Bluetooth + Internet",
  "chat.transport.internet": "Internet only",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Command /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Send a warm hug",
  "chat.cmd.slap_hint": "Slap with a large trout",
  "chat.cmd.emote_needs_target": "Say who, like /{command} @name",
  "chat.status.sending": "Sending…",
  "chat.status.undo_send": "Undo send",
  "chat.status.undo": "Undo",
  "chat.status.sent": "Sent",
  "chat.status.received": "Received",
  "chat.status.failed": "Failed",
  "chat.status.canceled": "Canceled",
  "chat.status.waiting": "Waiting",
  "chat.status.sending_short": "Sending",
  "chat.status.receiving": "Receiving",
  "chat.thread.not_available": "Not available here",
  "chat.thread.relay_no_media":
    "A relay node carries messages but opens no attachments or voice messages.",
  "chat.thread.private_channel": "Private channel",
  "chat.thread.location_channel": "Location channel",
  "chat.thread.public_channel": "Public channel",
  "chat.thread.notices": "Notices for this channel",
  "chat.thread.invite": "Invite someone to this channel",
  "chat.thread.location_off": "Location off · reaching people nearby only",
  "chat.thread.not_in_range": "Not nearby. Delivering over the internet.",
  "chat.thread.not_nearby":
    "Not nearby. We’ll deliver when they’re back in range or online.",
  "chat.thread.no_keys":
    "You’ll need to be in Bluetooth range, or scan their code, to message them.",
  "chat.geo.card_received":
    "{name} shared their contact. Share yours back to keep talking after either of you moves.",
  "chat.geo.exchange_complete":
    "Contacts exchanged. You can reach each other from anywhere now.",
  "chat.geo.keep_person": "Keep this person",
  "chat.geo.keep_person_desc":
    "Share your contact so you can keep talking after either of you moves. They’ll learn your permanent identity.",
  "chat.geo.card_sent": "Shared · waiting for theirs",
  "chat.thread.left_cell":
    "You’ve left this area, so they can’t reach you here. Exchange contacts to keep talking anywhere.",
  "chat.thread.no_route":
    "Can’t reach them right now. Message will send when a route is available.",
  "chat.thread.empty": "No messages yet",
  "chat.thread.empty_desc": "Start an encrypted conversation.",
  "chat.thread.jump_latest": "Jump to latest message",
  "chat.thread.nostr_key": "Nostr public key",
  "chat.thread.in_range": "In range",
  "chat.thread.message": "Message",
  "chat.thread.message_placeholder": "Message…",
  "chat.thread.length_full": "Message is full",
  "chat.thread.waiting_for": "Waiting for {name} to return · {percent}",
  "chat.transfer.progress": "{done} of {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} left",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "peer",
  "chat.thread.cancel_transfer": "Cancel {name}",
  "chat.thread.hide_transfer": "Hide progress",
  "chat.thread.hide_transfer_hint": "The file still arrives",
  "chat.thread.bridged": "bridged",
  "chat.thread.invite_body":
    "Join me in {channel} on Airhop — offline-first, private mesh messaging.",
  "chat.thread.view_info": "View info for {name}",
  "chat.board.urgent_one": "Urgent notice from {author} · {content}",
  "chat.board.urgent_one_anon": "Urgent notice · {content}",
  "chat.thread.say_something": "Say something in {channel}.",
  "chat.thread.unconfirmed_since": "No delivery confirmed since {date}",
  "chat.thread.no_reach": "No peers nearby · nobody received this yet",
  "chat.thread.channel_needs_internet":
    "Internet off · this channel only reaches people in Bluetooth range",
  "chat.thread.cell_needs_internet":
    "Internet off · this cell is reachable over the internet only",
  "chat.thread.geo_dm_needs_internet":
    "Internet off · this conversation is carried over the internet only",
  "chat.thread.via_gateway":
    "Internet off · a nearby device is carrying this online for you",
  "chat.thread.group_queued":
    "Nobody from this group is nearby yet. It will reach them when they are.",
  "chat.thread.no_group_key":
    "You are no longer in this group, so this cannot be sent",
  "chat.thread.no_reach_offline":
    "Internet off and no peers nearby · nobody received this yet",
  "chat.thread.mention": "Mention {name}",
  "chat.thread.someone_talking": "{hold}. {name} is talking.",
  "chat.thread.attach_note":
    "Videos and files send over Bluetooth range only. Photos and voice notes also reach internet contacts while you’re online.",
  "chat.thread.media_securing":
    "Setting up encryption with them first. Try again in a moment.",
  "chat.thread.media_unsupported":
    "Their app cannot receive encrypted photos or voice notes, so this was not sent.",
  "chat.thread.media_tor":
    "Photos and voice notes can’t go over the internet while Tor is on.",
  "chat.thread.message_peer": "Message {name}",
  "chat.thread.send": "Send message",
  "chat.thread.group": "Group",
  "chat.bridge.nearby_only":
    "Nearby only: keep this message off the mesh bridge",
  "chat.bridge.nearby_label": "Nearby only · stays on Bluetooth",
  "chat.bridge.bridging_label":
    "Bridging to nearby areas · tap for nearby only",
  "chat.screenshot.you_took": "You took a screenshot",
  "chat.screenshot.you_took_private": "You took a screenshot · nobody was told",
  "chat.screenshot.peer_took": "{name} took a screenshot",
  "chat.screenshot.notified_dm":
    "{name} was notified that you took a screenshot of this conversation.",
  "chat.screenshot.notified":
    "Everyone in this channel was notified that you took a screenshot.",
  "chat.screenshot.not_notified":
    "Nobody was notified. This channel is public, so announcing a screenshot would record that you were here.",
  "chat.thread.error": "Error",
  "chat.thread.go_back": "Go back",
  "chat.bubble.via_bridge": "via the mesh bridge",
  "chat.bubble.view_profile": "View {name}’s profile",
  "chat.bubble.forwarded": "Forwarded",
  "chat.bubble.attachment": "attachment",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Double tap and hold for more options",
  "chat.bubble.more_options": "More options",
  "chat.bubble.open_link": "Open {link}",
  "chat.bubble.link_confirm_body":
    "Opens in your browser, outside Airhop. The site can see your IP address.",
  "chat.bubble.link_confirm_open": "Open",
  "chat.bubble.status_delivered": "Delivered",
  "chat.bubble.status_read": "Read",
  "chat.bubble.failed_retry": "Failed to send. Tap to retry.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Message info",
  "chat.info.delivered_to": "Delivered to {name}",
  "chat.info.read_by": "Read by {name}",
  "chat.info.group_reach_desc": "Reachable now, not a delivery confirmation",
  "chat.info.group_alone": "No other members",
  "chat.info.today_at": "Today {time}",
  "chat.info.sending": "Sending…",
  "chat.info.failed": "Failed to send",
  "chat.info.courier": "Carried by a friend",
  "chat.info.courier_desc": "Handed to the mesh for best-effort delivery",
  "chat.info.sent": "Sent",
  "chat.info.queued": "Waiting to send",
  "chat.info.queued_desc": "Held on this phone until there is a route to them",
  "chat.info.waiting": "Waiting…",
  "chat.info.reclaimed": "Reclaimed",
  "chat.info.reclaimed_desc":
    "You took this payment back into your wallet, so it will not be delivered",
  "chat.action.info": "Message info",
  "chat.action.save_photos": "Save to photos",
  "chat.action.save_copy": "Save a copy",
  "chat.action.forward": "Forward",
  "chat.action.select": "Select",
  "chat.select.cancel": "Cancel selection",
  "chat.action.reply": "Reply",
  "chat.action.react": "React with {emoji}",
  "chat.reply.replying_to": "Replying to {name}",
  "chat.reply.cancel": "Cancel reply",
  "chat.reply.a11y": "In reply to {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Show quoted message",
  "chat.reaction.chip": "{emoji} reaction",
  "chat.preview.reaction": "Reacted {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "Shared from bitchat. Airhop can’t open it.",
  "chat.remote_media.tap_load": "Tap to load",
  "chat.remote_media.loading": "Loading…",
  "chat.remote_media.failed": "Couldn’t load. Tap to retry.",
  "chat.remote_media.internet_off": "Internet is off",
  "chat.remote_media.tor_paused": "Paused while Tor is on",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Camera",
  "chat.attach.camera_desc": "Take a photo or video",
  "chat.attach.camera_desc_photo": "Take a photo",
  "chat.attach.video": "Record video",
  "chat.attach.video_desc": "Record a short clip",
  "chat.attach.library": "Photo library",
  "chat.attach.library_desc": "Choose from your library",
  "chat.attach.document": "Document",
  "chat.attach.document_desc": "Send any file or PDF",
  "chat.attach.voice": "Voice note",
  "chat.attach.voice_desc": "Record and send a voice note",
  "chat.attach.ecash": "Send ecash",
  "chat.attach.ecash_desc": "Send Cashu sats from your wallet",
  "chat.attach.location": "Location",
  "chat.attach.location_desc": "Send where you are right now",
  "chat.attach.live": "Go live",
  "chat.attach.live_desc": "Stream your camera to people nearby",
  "chat.attach.title": "Attach",
  "chat.attach.send_anyway": "Send anyway",
  "chat.attach.bitchat_unopenable": "They may not be able to open this",
  "chat.attach.bitchat_unopenable_body":
    "{name} is on bitchat, which shows photos and voice notes but lists anything else as a file it cannot open. It will arrive, they just may not be able to view it.",
  "chat.attach.file": "Attach a file",
  "chat.attach.unavailable": "Attachments not available here",
  "chat.attach.not_sent": "Attachment not sent",
  "chat.attach.empty_file": "That file is empty, so there is nothing to send.",
  "chat.attach.read_failed":
    "Something went wrong reading that file. Try another one.",
  "chat.attach.caption": "Add a caption…",
  "chat.attach.send": "Send attachment",
  "chat.attach.generic": "Attachment",
  "chat.video_prep.preparing": "Preparing video",
  "chat.video_prep.retrying": "Making it smaller",
  "chat.video_prep.waiting": "Waiting to prepare video",
  "chat.video_prep.cancel": "Stop preparing this video",
  "chat.video_prep.too_large":
    "This video could not be made small enough to send.",
  "chat.video_prep.unreadable":
    "This video could not be opened. Try another one.",
  "chat.video_prep.failed":
    "Something went wrong preparing that video. Try again.",
  "chat.video_prep.interrupted":
    "You left Airhop before the video was ready. Try sending it again.",
  "chat.trim.play": "Play preview",
  "chat.trim.pause": "Pause preview",
  "chat.trim.start": "Start of the clip",
  "chat.trim.end": "End of the clip",
  "chat.media.view_full": "View photo full screen",
  "chat.media.gone_photo": "Photo not on this device",
  "chat.media.gone_video": "Video not on this device",
  "chat.media.gone_voice": "Voice note not on this device",
  "chat.media.gone_file": "File not on this device",
  "chat.media.gone_note":
    "Cleared from this phone, or not moved over from your old one",
  "chat.media.ask_resend": "Ask again",
  "chat.media.resend_draft": "Could you send that {kind} again?",
  "chat.media.kind_photo": "photo",
  "chat.media.kind_video": "video",
  "chat.media.kind_voice": "voice note",
  "chat.media.kind_file": "file",
  "chat.media.pause_voice": "Pause voice note",
  "chat.media.play_voice": "Play voice note",
  "chat.media.pause_video": "Pause video",
  "chat.media.play_video": "Play video",
  "chat.media.voice_back": "Back 5 seconds",
  "chat.media.voice_forward": "Forward 5 seconds",
  "chat.media.image": "Image",
  "chat.media.tap_load_photo": "Tap to load photo",
  "chat.media.tap_load_voice": "Tap to load voice note",
  "chat.media.open_document": "Open {name}",
  "chat.media.document": "document",
  "chat.media.tap_load_video": "Tap to load video",
  "chat.media.video": "Video",
  "chat.media.photo": "Photo",
  "chat.media.close_photo": "Close photo",
  "chat.media.save_photo": "Save photo to your photos",
  "chat.media.share_photo": "Share photo",
  "chat.media.saved_videos": "Saved to your videos",
  "chat.media.saved_photos": "Saved to your photos",
  "chat.media.not_saved": "Not saved",
  "chat.media.cant_open": "Can’t open file",
  "chat.media.no_app":
    "This device has no app available to open or share this file.",
  "chat.media.open_failed":
    "The file could not be opened. It may have been cleared from the cache.",
  "media.blocked.nostr_only":
    "You only know this person through a relay. Only text is available. Photos, files, and voice notes require Bluetooth.",
  "media.blocked.private_channel":
    "A broadcast attachment is signed but not encrypted, so sending one into a private channel would put it in the clear while the text here stays encrypted.",
  "media.blocked.private_group":
    "A broadcast attachment is signed but not encrypted, so sending one into a private group would put it in the clear while the text here stays encrypted.",
  "media.blocked.group_voice":
    "Live voice reaches group members in Bluetooth range. Nobody from this group is in range right now. A voice note to a group needs the internet.",
  "media.blocked.group_voice_tor":
    "Live voice reaches group members in Bluetooth range. Nobody from this group is in range right now. A voice note can’t go over the internet while Tor is on.",
  "media.blocked.group_voice_off":
    "Talking in a group uses live voice, which is off. Turn it on in Settings to reach members in Bluetooth range.",
  "media.blocked.location_channel":
    "A location channel reaches people over the internet, and photos, files and voice notes travel over Bluetooth, so they would never arrive.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Location shared",
  "chat.location.received_summary": "Shared their location",
  "chat.location.title": "Location",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Open in Maps",
  "chat.location.no_forward": "Locations are not forwarded",
  "chat.location.no_forward_body":
    "A location is sent to one person. Share your own instead if you want somebody else to have it.",
  "chat.location.no_fix": "Allow location to see how far away this is",
  "chat.location.send_title": "Send your location",
  "chat.location.send_body":
    "{name} will see one point: where you are now. It does not keep updating.",
  "chat.location.send": "Send location",
  "chat.location.finding": "Finding your location…",
  "chat.location.no_location": "Could not get your location",
  "chat.location.no_location_body":
    "Allow location access and make sure location services are on, then try again.",
  "chat.location.not_delivered": "Could not send your location",
  "chat.location.not_delivered_body":
    "A location is only worth sending while it is current, so it is not queued for later. Try again when {name} is reachable.",
  "chat.location.direction.n": "north",
  "chat.location.direction.ne": "northeast",
  "chat.location.direction.e": "east",
  "chat.location.direction.se": "southeast",
  "chat.location.direction.s": "south",
  "chat.location.direction.sw": "southwest",
  "chat.location.direction.w": "west",
  "chat.location.direction.nw": "northwest",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Ring sent",
  "chat.ring.received_summary": "Rang you",
  "chat.ring.alert.title": "{sender} is ringing",
  "chat.ring.alert.body": "Check your messages",
  "chat.ring.alert.open": "Open",
  "chat.ring.alert.snooze": "Snooze for 1 hour",
  "chat.ring.sent_snoozed": "Ring sent · snoozed",
  "chat.ring.sent_too_soon": "Ring sent · too soon",
  "chat.ring.sent_not_allowed": "Ring sent · not allowed",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Voice notes not available here",
  "chat.voice.hold_live": "Hold to talk live",
  "chat.voice.hold_record": "Hold to record a voice note",
  "chat.voice.cancel_recording": "Cancel recording",
  "chat.voice.slide_cancel": "Slide to cancel",
  "chat.voice.release_cancel": "Release to cancel",
  "chat.voice.a11y_toggle": "Double tap to start or stop talking.",
  "chat.voice.limit_reached": "Two minute limit reached, release to send",
  "chat.voice.limit_sent": "Two minute limit reached, note sent",
  "chat.voice.stop_send": "Stop recording and send",
  "chat.voice.not_recorded": "Voice note didn’t record",
  "chat.video_note.hold": "Hold to record a video note",
  "chat.video_note.a11y_toggle": "Double tap to start or stop recording.",
  "chat.video_note.not_recorded": "Video note didn’t record",
  "chat.video_note.limit_sent": "Time’s up, video note sent",
  "chat.video_note.a11y": "Video note, double tap for sound",
  "chat.video_note.sound_on": "Turn sound on",
  "chat.video_note.sound_off": "Turn sound off",
  "chat.live_video.preview": "Live video",
  "chat.live_video.badge": "Live",
  "chat.live_video.reconnecting": "Reconnecting…",
  "chat.live_video.a11y": "{name} is live. Double tap to watch.",
  "chat.live_video.live_from": "{name} is live",
  "chat.live_video.sound": "Sound",
  "chat.live_video.ended": "Stream ended",
  "chat.live_video.title": "Live video",
  "chat.live_video.go_live": "Go live",
  "chat.live_video.end": "End",
  "chat.live_video.ending": "Ending…",
  "chat.live_video.end_title": "End live video?",
  "chat.live_video.end_body":
    "Ending keeps the recording in this chat. Discarding tells everyone watching to drop it.",
  "chat.live_video.discard": "Discard",
  "chat.live_video.keep": "Keep streaming",
  "chat.live_video.audience_room": "Everyone in Bluetooth range can watch.",
  "chat.live_video.audience_dm": "Only {name} can watch.",
  "chat.live_video.nobody": "Nobody is in range to watch right now.",
  "chat.live_video.quality_low": "Low",
  "chat.live_video.quality_medium": "Medium",
  "chat.live_video.quality_high": "High",
  "chat.live_video.quality_low_hint":
    "Reaches people several hops away over Bluetooth",
  "chat.live_video.quality_medium_hint":
    "Sharper, for viewers on Wi-Fi Aware or the same Wi-Fi",
  "chat.live_video.quality_high_hint":
    "Sharpest, for viewers on Wi-Fi Aware or the same Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Needs Wi-Fi nearby",
  "chat.live_video.quality_bluetooth_note": "Medium and High need Wi-Fi nearby",
  "chat.live_video.signal_good": "Keeping up",
  "chat.live_video.signal_weak": "Falling behind",
  "chat.live_video.signal_poor": "Too slow for video, sending sound only",
  "chat.live_video.mic": "Microphone",
  "chat.live_video.no_sound": "No sound",
  "chat.live_video.flip": "Switch camera",
  "chat.live_video.camera_lost": "The camera stopped, so the stream ended",
  "chat.live_video.failed": "Couldn’t go live",
  "chat.live_video.kept_here":
    "Too long to send as a file. Everyone who watched keeps their own copy.",
  "chat.voice.lift_lock": "Slide up to record hands-free",
  "chat.voice.live_speaking": "{name} speaking",
  "chat.voice.live_ended": "Ended",
  "chat.voice.live_stopped": "Live voice ended",
  "voice.unavailable": "Live voice not available",
  "voice.recording_stopped": "Recording stopped",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Camera access",
  "chat.perm.camera_purpose": "take a photo to send",
  "chat.perm.photo_label": "Photo access",
  "chat.perm.photo_purpose": "pick a photo or video to send",
  "chat.perm.photo_save_purpose": "save this to your photos",
  "chat.perm.mic_label": "Microphone access",
  "chat.perm.mic_live_purpose": "talk to people nearby",
  "chat.perm.mic_note_purpose": "record a voice note",
  "chat.perm.video_note_purpose": "record a video note",
  "chat.perm.live_video_purpose": "go live",
  "chat.perm.recording_stopped": "Recording stopped",
  "chat.perm.record_failed":
    "Could not start recording. Check microphone permissions.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Claimed",
  "chat.ecash.reclaimed": "Reclaimed",
  "chat.ecash.locked": "Locked to someone else",
  "chat.ecash.claiming": "Claiming…",
  "chat.ecash.claim": "Claim",
  "chat.ecash.claim_amount": "Claim {amount} {unit}",
  "chat.ecash.already_claimed": "Already claimed",
  "chat.ecash.already_claimed_body":
    "Everything in this token is already in your wallet, so nothing was added.",

  // ---- Chats: channel info ----
  "chat.info.about": "About",
  "chat.info.group_desc":
    "A private group. Only its members can read it, over Bluetooth or the internet.",
  "chat.info.teleported_desc":
    "A public location channel for this geohash cell. Anyone in the cell, on Airhop or bitchat, shares it over the internet. You are teleported, not physically here.",
  "chat.info.custom_desc":
    "A custom channel. Anyone who knows the name can join from any Airhop or bitchat device.",
  "chat.info.private_e2ee": "Private · end-to-end encrypted",
  "chat.info.public_plain": "Public · unencrypted",
  "chat.info.teleport_privacy":
    "A place you teleported to. It reaches everyone in this cell over the internet, and nobody in Bluetooth range.",
  "chat.info.location_off_privacy":
    "Location is off, so this channel reaches nearby devices over Bluetooth only. Turn on location to reach its area cell over the internet.",
  "chat.info.invite_privacy":
    "Only people you invite via the link can read it. It stays hidden from everyone else, even peers nearby.",
  "chat.info.public_privacy":
    "Anyone who joins can read every message. Use a direct message for private conversation; DMs are end-to-end encrypted.",
  "chat.info.remove_member": "Remove member",
  "chat.info.remove_member_body":
    "Remove {name} from the group? The group key rotates so they can no longer read new messages.",
  "chat.info.message_member": "Message {name}",
  "chat.info.remove_member_a11y": "Remove {name}",
  "chat.info.no_addable": "No reachable peers to add. Members must be nearby.",
  "chat.info.teleported_tag": "{level}  ·  teleported",
  "chat.info.active": "Active",
  "chat.info.members": "Members",
  "chat.info.bookmark": "Bookmark this place",
  "chat.info.remove_bookmark": "Remove bookmark",
  "chat.info.default_notice":
    "Default channels cannot be left. They are part of the Airhop mesh protocol.",
  "chat.info.custom_channel": "Custom channel",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Copy geohash",
  "chat.info.relays": "Relays",
  "chat.info.show_relays": "Show the relays carrying this channel",
  "chat.info.relay_custom": "custom",
  "chat.info.relays_none": "None. This cell is Bluetooth only right now.",
  "chat.info.search_members": "Search members",
  "chat.info.search_members_placeholder": "Search members…",
  "chat.info.teleported": "Teleported",
  "chat.info.creator": "Creator",
  "chat.info.no_matches": "No matches",
  "chat.info.no_one_here": "No one here yet",
  "chat.info.add_members": "Add members",
  "chat.info.add_selected": "Add selected members",
  "chat.info.add": "Add",
  "chat.info.leave_group": "Leave group",
  "chat.info.leave_channel": "Leave channel",
  "chat.info.leave": "Leave",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Chatting since {date}",
  "chat.contact.verified_since": "Verified since {date}",
  "chat.contact.anonymous": "Anonymous",
  "chat.contact.anonymous_desc":
    "A geohash pseudonym with no lasting identity to verify",
  "chat.contact.verified": "Verified",
  "chat.contact.verified_desc": "Scanned their QR code",
  "chat.contact.verified_desc_compared": "Compared codes with them",
  "chat.contact.not_verified": "Not verified",
  "chat.contact.not_verified_desc":
    "Scan their code, or compare one on a call, to confirm this is really them",
  "chat.contact.e2ee": "End-to-end encrypted",
  "chat.contact.e2ee_nostr": "NIP-17 gift-wrapped, so relays cannot read it",
  "chat.contact.e2ee_mesh":
    "Noise XX, plus Double Ratchet between Airhop devices",
  "chat.contact.copy_nostr": "Copy Nostr public key",
  "chat.contact.nostr_key": "Nostr public key",
  "chat.contact.cell_key_note":
    "This key belongs to the area you met in. It changes if either of you moves, and the conversation stops with it. Exchange contacts to keep talking anywhere.",
  "chat.contact.peer_name": "Peer name",
  "chat.contact.peer_id": "Peer ID",
  "chat.contact.rename": "Rename",
  "chat.contact.rename_needs_contact":
    "You can rename people whose keys you hold. Exchange contacts first, then this becomes a name only you see.",
  "chat.contact.rename_needs_keys":
    "No keys for this contact yet. Message them, or scan their code, and you can give them a name only you see.",
  "chat.contact.renamed_by_you": "Your name for them",
  "chat.contact.copy_peer_id": "Copy peer ID",
  "chat.contact.verify": "Verify contact",
  "chat.contact.allow_ring": "Allow ring alerts",
  "chat.contact.allow_ring_desc":
    "Let them ring your phone to get your attention, even if this conversation is muted. Silent mode and Do Not Disturb still apply.",
  "chat.contact.allow_ring_needs_keys":
    "No keys for this contact yet. Message them, or scan their code, to let them ring you.",
  "chat.contact.allow_ring_master_off":
    "Nobody can ring your phone until you turn on {setting} in Settings.",
  "chat.contact.ring_action": "Ring",
  "chat.contact.ringing": "Ringing…",
  "chat.contact.ring_hint_nearby": "Ring works only while they are nearby",
  "chat.contact.ring_hint_not_allowed":
    "They have not allowed you to ring them",
  "chat.contact.ring_hint_snoozed": "They snoozed rings for now",
  "chat.contact.ring_hint_too_soon": "They were rung a moment ago",
  "chat.contact.ring_hint_again_in": "Ring again in {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Notices",
  "chat.notices.post_area": "Post a notice to this area",
  "chat.notices.post_mesh": "Post a notice to the mesh",
  "chat.notices.mark_urgent": "Mark urgent",
  "chat.notices.post": "Post notice",
  "chat.notices.post_short": "Post",
  "chat.notices.delete": "Delete notice",
  "chat.notices.delete_title": "Delete this notice?",
  "chat.notices.delete_body":
    "Everyone who has it is asked to remove it. You cannot undo this.",
  "chat.notices.permanent": "Permanent",
  "chat.notices.fades_soon": "fades soon",
  "chat.notices.1_hour": "1 hour",
  "chat.notices.6_hours": "6 hours",
  "chat.notices.24_hours": "24 hours",
  "chat.notices.7_days": "7 days",
  "chat.notices.fading": "fading",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Urgent",
  "chat.notices.permanent_warning":
    "Never fades. Public and tied to this area, and you cannot take it back.",
  "chat.notices.none": "No notices yet. Post one so it stays here for others.",

  // ---- Chats: search results ----
  "chat.search.photos": "Photos",
  "chat.search.videos": "Videos",
  "chat.search.audio": "Audio",
  "chat.search.documents": "Documents",
  "chat.search.links": "Links",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filter by {filter}",
  "chat.search.no_photos": "No photos yet",
  "chat.search.no_videos": "No videos yet",
  "chat.search.no_audio": "No audio yet",
  "chat.search.no_documents": "No documents yet",
  "chat.search.no_links": "No links yet",
  "chat.search.no_ecash": "No ecash yet",
  "chat.search.no_photos_matching": "No photos matching “{query}”",
  "chat.search.no_videos_matching": "No videos matching “{query}”",
  "chat.search.no_audio_matching": "No audio matching “{query}”",
  "chat.search.no_documents_matching": "No documents matching “{query}”",
  "chat.search.no_links_matching": "No links matching “{query}”",
  "chat.search.no_ecash_matching": "No ecash matching “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} from {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} you sent",
  "chat.search.section_chats": "Chats",
  "chat.search.section_messages": "Messages",
  "chat.search.section_notices": "Notices",
  "chat.search.hint": "Search messages and chats, or pick a filter above.",
  "chat.search.no_results": "No results for “{query}”",
  "chat.search.open_chat": "Open {name}",
  "chat.search.message_a11y": "{chat}, message from {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, your message: {snippet}",
  "chat.search.notice_a11y": "Notice in {chat} from {author}: {snippet}",
  "chat.search.urgent": "Urgent ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Mark all read",
  "chat.notif.clear_list": "Clear list",
  "chat.notif.title": "Notifications",
  "chat.notif.clear_short": "Clear",
  "chat.notif.close": "Close notifications",
  "chat.notif.none": "No notifications yet",
  "chat.notif.none_desc":
    "Messages, mentions, and notices from your channels and chats show up here.",
  "chat.notif.new": "New",
  "chat.notif.notice_in": "notice in {channel}",
  "chat.notif.in_room": "in {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Forward to…",
  "chat.forward.to": "Forward to {name}",
  "chat.forward.cant_send_here": "Can’t forward here",
  "chat.forward.cant_send_to": "Can’t forward to {name}",
  "chat.forward.too_long_for_dm":
    "Too long for a direct message. Forward it to a channel or group instead.",
  "chat.forward.too_long_for_public":
    "Too long for a public room, where it would be hidden as spam. Forward it to a group instead.",
  "chat.forward.channels": "Channels",
  "chat.forward.groups": "Groups",
  "chat.forward.locations": "Locations",
  "chat.forward.dms": "Direct messages",
  "chat.forward.none": "No other chats yet",
  "chat.forward.app_row": "Not forwarded",
  "chat.forward.app_row_body":
    "This line is from Airhop, not from a person, so there is nothing to pass on.",
  "chat.forward.has_ecash":
    "This holds ecash, and whoever claims it first keeps the money, so it is not forwarded.",
  "chat.forward.public_title": "Forward to {name}?",
  "chat.forward.public_mesh_body":
    "Anyone nearby can read it there, and it cannot be taken back.",
  "chat.forward.public_geo_body":
    "Anyone in this area can read it there, including on public internet relays, and it cannot be taken back.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Starting the mesh…",
  "mesh.banner.no_bluetooth": "No Bluetooth on this device · internet only",
  "mesh.banner.bluetooth_off": "Bluetooth off · mesh unavailable",
  "mesh.banner.bluetooth_off_wifi": "Bluetooth off · mesh running over Wi-Fi",
  "mesh.banner.permission_needed": "Bluetooth permission needed",
  "mesh.banner.blocked": "Bluetooth blocked · allow it in Settings",
  "mesh.banner.advertising_unsupported":
    "This phone can see others but cannot be discovered",
  "mesh.banner.paused": "Mesh paused · you’re away",
  "mesh.banner.location_off":
    "Location off · location channels reach nearby only",
  "mesh.banner.battery_saver": "Battery saver · scanning less often",
  "mesh.banner.wipe_incomplete":
    "Wipe incomplete · some data may remain, reopening retries",
  "mesh.banner.identity_elsewhere":
    "Your identity is on another phone too · erase the one you don’t use",
  "mesh.banner.wifi_off": "Wi-Fi off · large files send slower",
  "mesh.banner.clock_skew":
    "This phone’s clock is wrong · set the date and time to automatic",
  "mesh.banner.internet_off": "Internet off · Bluetooth only",
  "mesh.banner.relaying": "No local peers · relaying via Nostr",
  "mesh.banner.tor": "Tor on · internet traffic routed",
  "mesh.banner.tor_starting": "Starting Tor · connecting",
  "mesh.banner.tor_blocked": "Tor could not connect · mesh still works",
  "mesh.banner.gateway": "Internet gateway on · relaying nearby peers",
  "mesh.banner.bridge": "Mesh bridge on · public chat linked",
  "mesh.banner.background_limits":
    "{brand} may pause the mesh in the background",
  "mesh.banner.action.turn_on": "Turn on",
  "mesh.banner.action.allow": "Allow",
  "mesh.banner.action.resume": "Resume",
  "mesh.banner.action.fix": "Fix",
  "mesh.banner.hint.resume": "Starts the mesh again",
  "mesh.banner.hint.enable_bluetooth": "Asks Android to switch Bluetooth on",
  "mesh.banner.hint.app_settings":
    "Opens Airhop’s permissions in system settings",
  "mesh.banner.hint.battery_settings":
    "Opens this phone’s background activity settings",
  "mesh.banner.hint.tor_settings": "Opens Airhop’s Tor settings",
  "mesh.banner.hint.enable_location":
    "Asks for location access, or explains how to allow it in Settings",
  "mesh.banner.dismiss": "Dismiss: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Hides this note for good",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Scanning for nearby peers…",
  "mesh.radar.starting": "Starting the mesh…",
  "mesh.radar.no_bluetooth": "No Bluetooth on this device",
  "mesh.radar.bluetooth_off": "Bluetooth off · not scanning",
  "mesh.radar.permission_needed": "Bluetooth permission needed",
  "mesh.radar.blocked": "Bluetooth blocked",
  "mesh.radar.hint_rings": "Rings show BLE signal strength, not distance",
  "mesh.radar.hint_checking": "Checking Bluetooth and permissions",
  "mesh.radar.hint_internet": "Messages still travel over the internet",
  "mesh.radar.hint_turn_on": "Turn Bluetooth on to discover peers",
  "mesh.radar.hint_allow": "Allow Bluetooth to discover peers",
  "mesh.radar.hint_allow_settings":
    "Allow Bluetooth in Settings to discover peers",
  "mesh.radar.signal_strong": "Strong",
  "mesh.radar.signal_medium": "Medium",
  "mesh.radar.signal_weak": "Weak",
  "mesh.radar.you_center": "You, at the center of the mesh",
  "mesh.radar.sonar_hint":
    "Plays a sonar sweep. Scanning is already continuous.",
  "mesh.radar.paused": "Mesh paused · you’re away",
  "mesh.radar.ring_hint":
    "Ring position reflects signal strength, not distance",
  "mesh.radar.set_online":
    "Set your status to Online in Profile to discover peers",
  "mesh.radar.peer_in_range": "{name}, in range",
  "mesh.radar.peer_recent": "{name}, recently seen",
  "mesh.radar.relay_in_range": "{name}, relay node, in range",
  "mesh.radar.relay_recent": "{name}, relay node, recently seen",
  "mesh.radar.peer_hint": "Opens options to message or pay this peer",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "No peers nearby",
  "mesh.peer.none_desc":
    "Other Airhop or bitchat devices within Bluetooth range appear here.",
  "mesh.peer.id_copied": "Peer ID copied",
  "mesh.peer.copy_id": "Copy peer ID",
  "mesh.peer.their_name": "Goes by {name}",
  "mesh.peer.in_range": "In range",
  "mesh.peer.relay": "Relay node",
  "mesh.peer.relay_body":
    "A radio someone left running to widen the mesh. It carries messages it cannot read. There is nobody here to message.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, relay node",
  "mesh.peer.send_dm": "Send a direct message",
  "mesh.peer.message": "Message",
  "mesh.peer.send_sats": "Send ecash",
  "mesh.peer.view_peer_online": "View peer {name}, online",
  "mesh.peer.view_relay_online": "View peer {name}, online, relay node",
  "mesh.peer.last_seen_at": "Last seen {ago}",
  "mesh.peer.direct": "Direct connection",
  "mesh.peer.check_distance": "Check distance",
  "mesh.peer.checking": "Checking",
  "mesh.peer.no_reply": "No reply",
  "mesh.peer.no_reply_hint": "They may have moved, or their app may not answer",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Region",
  "mesh.level.province": "Province",
  "mesh.level.city": "City",
  "mesh.level.neighborhood": "Neighborhood",
  "mesh.level.block": "City block",
  "mesh.level.building": "Building",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Spendable",
  "wallet.balance.unit_hint": "Switches between satoshis and bitcoin",
  "wallet.balance.a11y": "Balance {value} {unit}",
  "wallet.balance.locked":
    "Wallet storage is locked. Your ecash is kept in an encrypted file whose key lives in the device keychain, and it could not be opened. Unlock your device and reopen Airhop.",
  "wallet.balance.tor_blocked":
    "Tor is on, so mint requests are blocked: they would go out over the clear net and link your IP to your ecash. Sending and receiving over the mesh still works. To reach mints anyway, turn on {setting} in Settings.",
  "wallet.balance.offline":
    "Offline. You can still pay people nearby and send tokens.",
  "wallet.balance.internet_off":
    "Internet is off, so the wallet works nearby only. Turn on {setting} in Settings to reach mints.",
  "wallet.balance.unconfirmed_note": "{amount} not yet confirmed with the mint",
  "wallet.balance.reserved_note": "{amount} reserved for a send in flight",
  "wallet.balance.other_mint_note": "{amount} at a separate mint account",
  "wallet.balance.test_mint_note":
    "Includes play money from a test mint. It is not bitcoin and cannot be cashed out.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Send ecash token, unavailable with an empty balance",
  "wallet.action.scan": "Scan",
  "wallet.action.scan_a11y": "Scan a token, invoice or npub",
  "wallet.choose.paste": "Paste a token",
  "wallet.choose.paste_desc": "Works offline",
  "wallet.choose.scan": "Scan a QR code",
  "wallet.choose.scan_desc": "A Cashu token from any wallet",
  "wallet.choose.topup": "Top up over Lightning",
  "wallet.choose.topup_desc": "Pay an invoice from any Lightning wallet",
  "wallet.choose.token": "Create a token",
  "wallet.choose.token_desc": "Share it or show a QR code, even offline",
  "wallet.choose.zap": "Zap a Nostr contact",
  "wallet.choose.zap_desc": "To their npub, over the internet",
  "wallet.choose.invoice": "Pay a Lightning invoice",
  "wallet.choose.invoice_desc": "Cash out to any Lightning wallet",
  "wallet.choose.tor_paused": "Paused while Tor is on",
  "wallet.choose.offline": "Needs internet",
  "wallet.choose.internet_off": "Internet is off",
  "wallet.choose.needs_mint": "Add a mint first",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Could not build the token",
  "wallet.send.unverified_note":
    "Part of this payment is ecash the mint has not confirmed yet.",
  "wallet.send.title": "Send ecash",
  "wallet.send.amount_in": "Amount in {unit}",
  "wallet.send.body":
    "Built offline from ecash you already hold. Nothing leaves your balance for good until you confirm the token was delivered.",
  "wallet.send.fee_note":
    "{spend} {unit} leaves your balance; the extra {fee} covers the mint fee they would otherwise pay",
  "wallet.send.qr_too_big":
    "This token is split across too many coins to fit in a QR code. Share or copy it instead, or refresh at the mint to consolidate.",
  "wallet.send.bearer_note":
    "Whoever holds this string owns the money. The coins are reserved, not spent: if it never reaches anyone you can reclaim them in Activity.",
  "wallet.send.qr_too_big_short":
    "This token is split across too many coins to fit in a QR code. Share or copy it instead.",
  "wallet.send.scan_note":
    "Have them scan this from their wallet. Still reclaimable until you mark it as received.",
  "wallet.send.mesh_note":
    "The token goes out as an encrypted DM over the mesh. No internet needed.",
  "wallet.send.no_peers_note":
    "Open the Mesh tab to find nearby devices, or share the token another way.",
  "wallet.send.send_to": "Send to {name}",
  "wallet.send.memo": "Memo (optional, travels with the token)",
  "wallet.send.building": "Building…",
  "wallet.send.build": "Build token",
  "wallet.send.inexact_body":
    "Your coins can’t make exactly {amount} {unit} offline. The smallest token you can build is {spend} {unit}, and offline there is no change: the extra {extra} {unit} goes to the recipient.",
  "wallet.send.send_amount": "Send {amount}",
  "wallet.send.sent_to": "{amount} {unit} sent to {name}",
  "wallet.send.sent_to_body":
    "{route} It stays reclaimable in Activity until you confirm they got it, or until the mint tells us the token was redeemed.",
  "wallet.send.copy_token": "Copy token",
  "wallet.send.share_token": "Share token",
  "wallet.send.open_in_wallet": "Open this token in another wallet",
  "wallet.send.open_in_wallet_short": "Open in wallet",
  "wallet.send.to_peer": "Send token to a nearby peer",
  "wallet.send.to_peer_short": "Send to peer",
  "wallet.send.mark_delivered": "Mark as received",
  "wallet.send.they_got_it": "They got it",
  "wallet.send.keep_pending": "Keep this send pending",
  "wallet.send.decide_later": "Decide later",
  "wallet.send.no_peers": "No peers in range",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "This is your own payment",
  "wallet.receive.own_payment_body":
    "These coins are still reserved for a send you have not settled, so there is nothing to claim. Use Reclaim on that payment to put them straight back in your balance.",
  "wallet.receive.already_have": "Already in your wallet",
  "wallet.receive.already_have_body":
    "Everything in this token is already stored here, so nothing was added. Balances are unchanged.",
  "wallet.receive.claiming": "Still waiting on the mint",
  "wallet.receive.claiming_body":
    "An earlier claim of this token has not been confirmed by the mint yet, so nothing new was sent. The wallet settles it automatically. If the mint never took it, you can claim it again.",
  "wallet.receive.stored_unconfirmed":
    "Stored from {mint}, but not yet confirmed with the mint ({reason}).",
  "wallet.receive.offline": "offline",
  "wallet.receive.redeemed_here":
    "Redeemed at {mint}. This ecash is now yours alone: the sender’s copy no longer works.",
  "wallet.receive.memo_quoted": "\n\n\u201c{memo}\u201d",
  "wallet.receive.redeemed_at":
    "Redeemed at {mint}. It is provably yours now: the sender’s copy of this token no longer works.",
  "wallet.receive.pending_unconfirmed":
    "Stored from {mint}, but the mint has not confirmed it is unspent yet. Its signature checks out, so the token is genuine. It is confirmed with the mint automatically once you are online.",
  "wallet.receive.dleq_ok":
    "The mint’s signature checks out, so the token is genuine.",
  "wallet.receive.dleq_warning":
    "Until it is confirmed online, the sender could in principle have spent it elsewhere.",
  "wallet.receive.failed": "Could not receive",
  "wallet.receive.title": "Receive ecash",
  "wallet.receive.body":
    "Paste a Cashu token. Online it is redeemed at the mint straight away; offline it is stored and confirmed with the mint automatically once you are back online.",
  "wallet.receive.scan": "Scan an ecash QR code",
  "wallet.receive.receiving": "Receiving…",
  "wallet.receive.paste": "Paste from clipboard",
  "wallet.receive.trust_mint_body":
    "Add {mint} only if you trust whoever runs it: a mint holds the Bitcoin backing your ecash. Adding it needs internet once; after that, its tokens can be received offline.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap received from {from}… and redeemed into your wallet.",
  "wallet.zap.title": "Zap a Nostr identity",
  "wallet.zap.not_npub": "not an npub",
  "wallet.zap.bad_key": "bad key",
  "wallet.zap.invalid_pubkey": "Invalid pubkey",
  "wallet.zap.invalid_pubkey_body":
    "Enter an npub1… or a 64-character hex Nostr pubkey.",
  "wallet.zap.sent": "Nutzap sent",
  "wallet.zap.body":
    "If they publish NIP-61 nutzap info, the ecash is locked to their key so nobody else can spend it, and cannot be taken back. If not, it goes as a reclaimable token instead. You will be told which happened.",
  "wallet.zap.contact": "Zap {name}",
  "wallet.zap.pubkey_placeholder": "npub1… or 64-char hex",
  "wallet.zap.sending": "Sending…",
  "wallet.nostr.copied_body":
    "Give this to someone and they can zap you from Airhop or any other Nostr wallet, with no Bluetooth needed.",
  "wallet.nostr.copy_key": "Copy your Nostr key so people can zap you",
  "wallet.nostr.your_key": "Your Nostr key",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Mint added",
  "wallet.mint.add_failed": "Could not add mint",
  "wallet.mint.added_named": "Added {name}",
  "wallet.mint.added_body":
    "{mint} issues {units}. Its keys are cached on this device, so tokens from it can now be verified even with no internet.",
  "wallet.mint.remove_plain":
    "Remove {mint} from your wallet? Its cached keys go too, so tokens from it can no longer be verified offline.",
  "wallet.mint.remove_holdings":
    "{mint} holds:\n{holdings}\nRemoving it deletes all of this from this device. Withdraw or send it first.",
  "wallet.mint.title": "Mints",
  "wallet.mint.none_desc":
    "A mint issues and redeems your ecash. Add one to top up over Lightning or to accept tokens from it.",
  "wallet.mint.add": "Add a mint",
  "wallet.mint.add_body":
    "A mint holds the Bitcoin backing your ecash, so pick one you would trust with the balance you keep there. The URL is checked before it is saved. Run your own with Nutshell if you would rather not trust anyone.",
  "wallet.mint.consolidate_body":
    "A token can only ever name one mint, so a balance spread across several cannot pay an amount larger than the biggest one holds. Airhop can move it: each other mint pays a Lightning invoice issued by the one you pick. Costs a small routing fee and needs internet.",
  "wallet.mint.add_short": "Add mint",
  "wallet.mint.checking": "Checking…",
  "wallet.mint.remove_with_balance": "Remove mint with a balance?",
  "wallet.mint.remove": "Remove mint",
  "wallet.mint.delete_anyway": "Delete anyway",
  "wallet.mint.consolidate": "Move all balances to one mint",
  "wallet.mint.confirm_with": "Check balance with {mint}",
  "wallet.mint.available_amount": "{amount} {unit} available",
  "wallet.mint.move_everything_to": "Move everything to {mint}",
  "wallet.mint.consolidate_title": "Move to one mint",
  "wallet.mint.moving": "Moving…",
  "wallet.mint.move": "Move",
  "wallet.mint.moved": "Moved",
  "wallet.mint.moved_body":
    "{amount} {unit} now sits at {mint}, after {fees} {unit} in Lightning routing fees.",
  "wallet.mint.nothing_moved": "Nothing moved",
  "wallet.mint.move_pending": "On its way",
  "wallet.mint.deposit_pending":
    "{amount} {unit} left {mint} and is on its way to {target}. It arrives once the transfer is claimed, which the wallet keeps retrying.",
  "wallet.mint.destination": "· destination",
  "wallet.mint.will_move": "· will be moved",
  "wallet.mint.issued_by": "Issued by",
  "wallet.mint.test_badge": "Test",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop wallet top-up",
  "wallet.ln.invoice_failed": "Could not create the invoice",
  "wallet.ln.price_failed": "Could not price this invoice",
  "wallet.ln.paid": "Paid",
  "wallet.ln.deposit_credited":
    "Invoice paid and {amount} {unit} issued by {mint}. This balance is confirmed: you can spend it offline right away.",
  "wallet.ln.withdrawn":
    "{amount} {unit} paid over Lightning. The mint charged {fee} {unit} in routing fees.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} paid over Lightning. The mint charged {fee} {unit} in routing fees, and returned {change} {unit} of the reserve to your balance.",
  "wallet.ln.payment_failed": "Payment failed",
  "wallet.ln.deposit_body":
    "The mint gives you an invoice. Pay it from any Lightning wallet and the sats come back as ecash you can spend offline.",
  "wallet.ln.pay_invoice_for":
    "Pay this invoice for {amount} {unit}. The wallet is watching for the payment and will issue your ecash automatically.",
  "wallet.ln.expired_body":
    "This invoice expired. If you already paid it, the balance is credited automatically.",
  "wallet.ln.waiting_expires": "Waiting for payment · expires in {countdown}",
  "wallet.ln.withdraw_body":
    "Paste a bolt11 invoice and the mint pays it from your ecash. You are quoted the routing reserve first; whatever routing does not use comes back to your balance.",
  "wallet.ln.up_to": "up to {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Pay {amount} {unit}",
  "wallet.ln.deposit_title": "Top up over Lightning",
  "wallet.ln.amount_placeholder": "Amount in sats",
  "wallet.ln.requesting": "Requesting…",
  "wallet.ln.get_invoice": "Get invoice",
  "wallet.ln.copy_invoice": "Copy invoice",
  "wallet.ln.open_wallet": "Open in a Lightning wallet",
  "wallet.ln.open_wallet_short": "Open in wallet",
  "wallet.ln.waiting": "Waiting for payment…",
  "wallet.ln.new_invoice": "Create a new invoice",
  "wallet.ln.new_invoice_short": "New invoice",
  "wallet.ln.withdraw_title": "Withdraw to Lightning",
  "wallet.ln.scan_invoice": "Scan a Lightning invoice QR code",
  "wallet.ln.paid_from": "Paid from",
  "wallet.ln.invoice": "Invoice",
  "wallet.ln.routing_reserve": "Routing reserve",
  "wallet.ln.reserved": "Reserved from balance",
  "wallet.ln.paying": "Paying…",
  "wallet.ln.get_quote": "Get quote",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Could not set up backup",
  "wallet.backup.on": "Backup on",
  "wallet.backup.on_body":
    "Your balance can now be rebuilt from those twelve words.\n\nAnything you were given by someone else stays outside the phrase until you refresh at the mint, and recovery needs your mint list, so keep it written down beside the words.",
  "wallet.backup.no_phrase": "No phrase stored",
  "wallet.backup.no_phrase_body":
    "The recovery phrase could not be read from the device keychain. Unlock the device and try again.",
  "wallet.backup.replace_title": "Replace your current phrase?",
  "wallet.backup.replace_body":
    "You already have a recovery phrase. Restoring a different one replaces it. Coins already covered by the old phrase stay spendable on this device, but they stop being restorable, so make sure the old words are written down before you continue.",
  "wallet.backup.replace": "Replace",
  "wallet.backup.replace_unseen_body":
    "This wallet already has a recovery phrase, made for you when it was set up, and your coins were created under it. Restoring a different phrase replaces it for good. The coins stay spendable on this device and move under the new phrase the next time each mint is refreshed.",
  "wallet.backup.invalid_phrase": "That phrase is not valid",
  "wallet.backup.invalid_phrase_body":
    "The phrase has a built-in checksum and this one does not pass. Check for a mistyped, missing or swapped word.",
  "wallet.backup.not_bip39":
    "These are not BIP-39 words: {words}. Check the spelling.",
  "wallet.backup.add_mint_first": "Add a mint first",
  "wallet.backup.add_mint_first_body":
    "Recovery works by asking a mint which coins it signed for you, so it needs to know which mint to ask. Add the mints you were using, then restore.",
  "wallet.backup.restore_failed": "Restore failed",
  "wallet.backup.phrase": "Recovery phrase",
  "wallet.backup.auth_prompt": "Confirm it’s you to show your recovery phrase",
  "wallet.backup.state_unconfirmed": "Backup on but not confirmed",
  "wallet.backup.state_off": "Backup off",
  "wallet.backup.badge_on": "On",
  "wallet.backup.badge_unconfirmed": "Unconfirmed",
  "wallet.backup.badge_off": "Off",
  "wallet.backup.view": "View recovery phrase",
  "wallet.backup.setup": "Set up recovery phrase",
  "wallet.backup.view_short": "View phrase",
  "wallet.backup.setup_short": "Set up",
  "wallet.backup.restore": "Restore a wallet from a recovery phrase",
  "wallet.backup.restore_short": "Restore",
  "wallet.backup.setup_title": "Set up a recovery phrase",
  "wallet.backup.on_body_short":
    "Your balance can be rebuilt on a new device from your twelve words.",
  "wallet.backup.unconfirmed_body":
    "You never confirmed a written copy. Right now the words exist only on this phone, which is the one thing a backup is supposed to survive. View the phrase and write it down.",
  "wallet.backup.not_covered":
    "{amount} is not covered yet. Coins you were given carry the secrets of whoever sent them, so they only come under your phrase once they are swapped. Refresh a mint to secure them.",
  "wallet.backup.off_body":
    "Your ecash exists only on this phone. If you lose it, nobody can recover the money, including you. A recovery phrase is twelve words that can rebuild your balance anywhere.",
  "wallet.backup.about_to_see":
    "You are about to see twelve words. They are the money.",
  "wallet.backup.exact_order":
    "Twelve words, in this exact order. Anyone who has them has your balance.",
  "wallet.backup.verify_body":
    "A phrase nobody wrote down is worse than no phrase, because it looks like a safety net that is not there. Two words to confirm.",
  "wallet.backup.verify_mismatch":
    "That does not match. Check your written copy.",
  "wallet.backup.restore_body":
    "Enter the twelve words. Airhop re-derives your coins and asks each mint which of them it signed, so the balance comes back from the records the mint keeps.",
  "wallet.backup.warn_secret":
    "Anyone who reads them can take your balance. Do not screenshot them and do not store them on this phone.",
  "wallet.backup.warn_paper":
    "Write them on paper and keep them somewhere safe. Airhop cannot show them to you again if the phone is gone.",
  "wallet.backup.warn_scope":
    "They rebuild your ecash only. Your identity, chats and contacts are not covered.",
  "wallet.backup.warn_mints":
    "Recovery has to ask a mint which coins it signed, so write your mint list down beside the words.",
  "wallet.backup.preparing": "Preparing…",
  "wallet.backup.show_phrase": "Show my phrase",
  "wallet.backup.your_phrase": "Your recovery phrase",
  "wallet.backup.write_down": "Write these down",
  "wallet.backup.copy_phrase": "Copy recovery phrase to the clipboard",
  "wallet.backup.copy_clipboard": "Copy to clipboard",
  "wallet.backup.written_down": "I have written them down",
  "wallet.backup.check_copy": "Check your copy",
  "wallet.backup.confirm": "Confirm",
  "wallet.backup.restore_title": "Restore from a phrase",
  "wallet.backup.phrase_placeholder": "twelve words, separated by spaces",
  "wallet.backup.no_mints_yet":
    "No mints added yet. Recovery has to ask a specific mint, so add the ones you were using first.",
  "wallet.backup.scanning": "Scanning…",
  "wallet.backup.restore_progress": "{mint} · keyset {step} of {total}",
  "wallet.backup.will_scan":
    "Will scan: {mints}. A mint you have not added is never asked, so its balance stays invisible.",
  "wallet.backup.word_n": "Word {position}",
  "wallet.backup.unreachable_mints":
    "Could not reach: {mints}. Any balance there is still out there. Try again when you have a better connection.",
  "wallet.backup.nothing_recovered":
    "Nothing was recovered from the mints scanned.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Mark as received?",
  "wallet.delivered.body":
    "This releases {amount} {unit} for good. If it never actually arrived, you will not be able to reclaim it.",
  "wallet.delivered.body_generic":
    "This releases the reserved amount for good. If it never actually arrived, you will not be able to reclaim it.",
  "wallet.delivered.cancel": "Not yet",
  "wallet.delivered.confirm": "They got it",
  "wallet.reclaim.title": "Reclaim this token?",
  "wallet.reclaim.body":
    "The {amount} {unit} goes back into your balance, and the token you handed out stops working once the mint can be reached. If they redeem it before then, it stays theirs.",
  "wallet.reclaim.keep": "Keep pending",
  "wallet.reclaim.confirm": "Reclaim",
  "wallet.reclaim.claimed_title": "They already claimed it",
  "wallet.reclaim.claimed_body":
    "The mint says this token was already redeemed, so the {amount} {unit} reached them and nothing came back to your balance.",
  "wallet.copied.token_body":
    "The token is on your clipboard. It stays reserved here until you mark it as received, so you can paste it again if the first attempt fails.",
  "wallet.copied.refused_token_body":
    "The token is on your clipboard. This wallet no longer counts it, so you can give it back to whoever sent it.",
  "wallet.copied.phrase_body":
    "Paste it into a password manager, then clear your clipboard. Other apps can read the clipboard, and on some setups it syncs to your other devices.",
  "wallet.refresh.failed": "Refresh failed",
  "wallet.refresh.partly": "Partly refreshed",
  "wallet.refresh.done": "Refreshed",
  "wallet.refresh.unreachable":
    "Could not reach {mints}. Everything else is up to date.",
  "wallet.refresh.swapped":
    "{amount} {unit} confirmed and swapped for fresh ecash.",
  "wallet.refresh.secured":
    "{amount} {unit} is now covered by your recovery phrase.",
  "wallet.refresh.refused":
    "{amount} {unit} was refused by the mint and removed from your balance. Activity keeps the token.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} is still waiting on the mint and will be confirmed later.",
  "wallet.refresh.all_confirmed":
    "Everything here was already confirmed with the mint.",
  "wallet.pending.reserved_desc":
    "Built and reserved, delivery unconfirmed. The coins are held out of your balance so they cannot be spent twice.",
  "wallet.pending.locked_desc":
    "Already locked to the recipient’s key, so only they can spend it. It just has not reached them yet. Share the token to finish.",
  "wallet.pending.show_qr": "Show this token as a QR code",
  "wallet.pending.copy_again": "Copy the token again",
  "wallet.pending.share_again": "Share the token again",
  "wallet.pending.mark_delivered": "Mark as received",
  "wallet.pending.delivered": "Received",
  "wallet.pending.reclaim_into": "Reclaim this token into your balance",
  "wallet.activity.title": "Activity",
  "wallet.activity.none": "Nothing yet",
  "wallet.activity.none_hint":
    "New to ecash? Tap {help} above to see how it works.",
  "wallet.activity.show_fewer": "Show fewer payments",
  "wallet.activity.show_less": "Show less",
  "wallet.activity.received_unconfirmed": "Received, unconfirmed",
  "wallet.activity.received": "Received",
  "wallet.activity.receive_failed": "Receive failed",
  "wallet.activity.reclaimed": "Reclaimed",
  "wallet.activity.send_failed": "Send failed",
  "wallet.activity.sent": "Sent",
  "wallet.activity.status_pending": "pending",
  "wallet.activity.status_failed": "failed",
  "wallet.activity.status_reclaimed": "reclaimed",
  "wallet.activity.status_expired": "expired",
  "wallet.activity.ln_deposit": "Lightning top-up",
  "wallet.activity.ln_withdrawal": "Lightning withdrawal",
  "wallet.activity.nutzap_received": "Nutzap received",
  "wallet.activity.nutzap_claiming": "Nutzap, claiming",
  "wallet.activity.spent_removed": "Spent coins removed",
  "wallet.activity.refreshed": "Checked with mint",
  "wallet.activity.refreshing": "Checking with mint",
  "wallet.activity.copy_refused": "Copy the refused token",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh offline",
  "wallet.mesh_offline_body":
    "The mesh service is not running, so there is nothing to hand the token to. It stays reserved in Activity.",
  "wallet.xfer.route_mesh": "Handed straight to their device over the mesh.",
  "wallet.xfer.route_nostr":
    "They were out of Bluetooth range, so it went over the internet instead.",
  "wallet.xfer.route_courier":
    "No route to them right now. It will be carried by other devices and delivered when one reaches them.",
  "wallet.xfer.route_queued":
    "They are not reachable yet. It is queued and will send as soon as they are.",
  "wallet.xfer.route_too_large_airhop":
    "Too large to go over the internet or with a courier. It sends over Bluetooth when they are back in range, or share the token from Activity to pay them now.",
  "wallet.xfer.route_too_large":
    "Too large for any route to them: a token this size reaches only an Airhop phone over Bluetooth. Share it from Activity to pay them.",
  "wallet.xfer.mesh_offline_body":
    "The mesh service is not running, so there is no way to hand the token over. Nothing has been deducted.",
  "wallet.xfer.could_not_send": "Could not send",
  "wallet.xfer.inexact_body":
    "Your coins can’t make exactly {amount} {unit} offline. The smallest token you can build is {spend} {unit}, and the extra {extra} {unit} goes to them with no way to get it back.",
  "wallet.xfer.send_amount": "Send {amount}",
  "wallet.xfer.mesh_offline": "Mesh offline",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Locked to their key and published to Nostr. It is theirs whether or not they are online.",
  "wallet.pay.rail_nutzap_dm":
    "Locked to their key. The relay would not take it, so it went to them as a message instead.",
  "wallet.pay.rail_nutzap_undelivered":
    "Locked to their key, but nothing could carry it yet. It is queued, and the token is in Activity.",
  "wallet.pay.final":
    "Locked payments cannot be reclaimed: only their key can spend these coins now.",
  "wallet.pay.reclaimable":
    "It stays reclaimable in Activity until you confirm it arrived.",
  "wallet.pay.why_no_relay":
    "Sent this way because there was no relay connection.",
  "wallet.pay.why_no_shared_mint":
    "Sent this way because you do not hold enough at any mint they accept.",
  "wallet.pay.why_no_nutzap_info":
    "Sent this way because the recipient has not published nutzap info (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} to {name}",
  "wallet.pay.thread_receipt": "You sent {amount} {unit}, locked to their key.",
  "wallet.pay.title": "Send ecash",
  "wallet.pay.to": "To {name}",
  "wallet.pay.amount": "Amount in sats",
  "wallet.pay.memo": "Memo (optional, public)",
  "wallet.pay.send": "Send",
  "wallet.pay.sending": "Sending…",
  "wallet.pay.action": "Send ecash",
  "wallet.pay.confirm_title": "Send {amount} {unit} to {name}?",
  "wallet.pay.confirm_final":
    "It is locked to their key. Once sent, it cannot be taken back.",
  "wallet.pay.confirm_reclaimable":
    "You can reclaim it from Activity until they claim it.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Camera access",
  "wallet.scan.camera_purpose": "scan an ecash QR code",
  "wallet.scan.photo_label": "Photo access",
  "wallet.scan.photo_purpose": "read an ecash QR from an image",
  "wallet.scan.no_token": "No ecash token found in that image.",
  "wallet.scan.no_invoice": "No Lightning invoice found in that image.",
  "wallet.scan.unreadable": "Could not read that image.",
  "wallet.scan.camera_failed":
    "Couldn’t start the camera. Close other camera apps and try again.",
  "wallet.scan.close": "Close scanner",
  "wallet.scan.on_device":
    "It is read on this device; nothing is sent anywhere.",
  "wallet.scan.aim_token": "Point at an ecash QR code.",
  "wallet.scan.aim_invoice": "Point at a Lightning invoice QR code.",
  "wallet.scan.title_token": "Scan ecash",
  "wallet.scan.title_invoice": "Scan invoice",
  "wallet.scan.title_any": "Scan a QR code",
  "wallet.scan.aim_any": "Point at a token, invoice or npub QR code.",
  "wallet.scan.no_any": "No token, invoice or npub found in that image.",
  "wallet.scan.not_usable": "That QR code isn’t one Airhop can use here.",
  "wallet.scan.use_camera_a11y": "Scan with the camera",
  "wallet.scan.use_camera": "Use camera",
  "wallet.scan.pick_image_a11y": "Read a QR code from a saved image",
  "wallet.scan.pick_image": "Pick from photos",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "What is Cashu?",
  "wallet.explain.intro":
    "Cashu is ecash for Bitcoin. A token is a string that is worth money to whoever holds it, signed blindly by a mint so the mint cannot tell who spent what. No accounts, no logins. Airhop never holds your money: your coins live on this phone, and the mints you choose issue them.",
  "wallet.explain.send": "Send",
  "wallet.explain.send_desc":
    "Turns an amount into a token you can hand to a nearby peer over Bluetooth, or share as text. Works with no internet. The coins stay reserved until you confirm it landed.",
  "wallet.explain.receive": "Receive",
  "wallet.explain.receive_desc":
    "Paste a token to add it. Online it is swapped at the mint immediately, which makes it provably yours. Offline it is stored unconfirmed and confirmed with the mint automatically once you are back online.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Pays a Nostr identity. If they publish NIP-61 nutzap info, the ecash is locked to their key so only they can spend it. Otherwise it falls back to an encrypted DM. Needs internet.",
  "wallet.explain.add_mint": "Add mint",
  "wallet.explain.add_mint_desc":
    "Saves the mint that issues and redeems your ecash, and caches its public keys so tokens from it can be verified offline. Choose a mint you would trust with the balance you keep there.",
  "wallet.explain.phrase": "Recovery phrase",
  "wallet.explain.phrase_desc":
    "Your coins are derived from twelve words the wallet generates at the start, so a new phone can rebuild the balance by asking your mints which coins they signed. Until you view and write them down, they exist only on this phone.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Wallet locked",
  "wallet.err.mint_unreachable": "Mint unreachable",
  "wallet.err.tor_blocked": "Blocked while Tor is on",
  "wallet.err.insufficient": "Not enough balance",
  "wallet.err.exact_amount": "Can’t send that exact amount",
  "wallet.err.no_mint": "No mint",
  "wallet.err.mint_unsupported": "Mint can’t do that",
  "wallet.err.mint_refused": "Mint refused",
  "wallet.err.unreadable": "Unreadable token",
  "wallet.err.rejected": "Token rejected",
  "wallet.err.already_spent": "Already spent",
  "wallet.err.change_pending": "Paid, change pending",
  "wallet.svc.mint_unreachable": "Could not reach the mint.",
  "wallet.svc.mint_http_error":
    "The mint answered with an error (HTTP {status}).",
  "wallet.svc.tor_ios": "Mint requests do not go through Tor on iOS.",
  "wallet.svc.tor_ios_body":
    "On iOS, Tor only covers Nostr, so this request would reach the mint over the clear net and link your IP to this ecash. Turn on {setting} in Settings, or turn Tor off first. Sending and receiving ecash over the mesh still works.",
  "wallet.svc.internet_off": "Internet is off, so the mint cannot be reached.",
  "wallet.svc.internet_off_body":
    "Turn on {setting} in Settings. Sending and receiving ecash nearby still works.",
  "wallet.svc.keys_uncached": "This mint’s keys are not cached on this device.",
  "wallet.svc.keys_uncached_body":
    "Open the wallet once while online to fetch them.",
  "wallet.svc.phrase_invalid": "That recovery phrase is not valid.",
  "wallet.svc.phrase_invalid_body":
    "Check for a mistyped or missing word. The phrase has a built-in checksum, so a single wrong word makes the whole thing invalid.",
  "wallet.svc.phrase_unreadable":
    "Your recovery phrase could not be read on this phone.",
  "wallet.svc.phrase_unreadable_body":
    "Nothing was changed and no new phrase was made. Try again once the phone is unlocked. Your ecash still works meanwhile.",
  "wallet.svc.need_mint": "Add at least one mint first.",
  "wallet.svc.need_mint_body":
    "Recovery works by asking a mint which coins it signed for you, so it needs to know which mint to ask.",
  "wallet.svc.restored": "Restored from recovery phrase",
  "wallet.svc.storage_locked": "Wallet storage is locked.",
  "wallet.svc.storage_locked_body":
    "Airhop keeps your ecash in an encrypted file whose key lives in the device keychain. Unlock the device and reopen the app.",
  "wallet.svc.bad_url": "That is not a valid URL.",
  "wallet.svc.needs_https": "A mint URL must start with https://.",
  "wallet.svc.refuse_http": "Refusing to use a mint over plain http.",
  "wallet.svc.refuse_http_body":
    "Anyone on the network path could read or alter your ecash. Use an https:// mint.",
  "wallet.svc.mint_not_saved": "Mint could not be saved.",
  "wallet.svc.unreadable_token": "That is not a readable Cashu token.",
  "wallet.svc.unreadable_token_body":
    "Tokens start with cashuA or cashuB. Check nothing was cut off when it was copied.",
  "wallet.svc.keyset_unknown": "This token uses new keys from its mint.",
  "wallet.svc.keyset_unknown_body":
    "The mint can’t be reached right now to fetch them. Nothing is lost: receive it again once you’re online.",
  "wallet.svc.keyset_rotated": "The mint has just changed its keys.",
  "wallet.svc.keyset_rotated_body":
    "It turned the request down before anything moved, so your balance is unchanged. Try again in a minute.",
  "wallet.svc.wrong_mint": "This token was not signed by the mint it names.",
  "wallet.svc.wrong_mint_body":
    "At least one coin’s signature does not match the mint’s keys. Nothing was added.",
  "wallet.svc.unit_mismatch":
    "This token’s coins are not in the currency it names.",
  "wallet.svc.unit_mismatch_body":
    "It is labeled {label}, but some of its coins were issued in {actual}. Ask the sender for a new token. Nothing was added.",
  "wallet.svc.locked_other": "These coins are locked to someone else’s wallet.",
  "wallet.svc.locked_other_body":
    "Only the person they were locked to can claim them. Nothing was added.",
  "wallet.svc.coins_refused":
    "The mint refused these coins, so they are no longer counted. The token is kept here if you want to send it back.",
  "wallet.svc.coins_unredeemable":
    "These coins cannot be redeemed at this mint, so they are no longer counted. The token is kept here if you want to send it back.",
  "wallet.svc.reclaim_refused":
    "The mint would not take back the coins from this send, so they are no longer counted. Their token is kept here to copy.",
  "wallet.svc.locked_ours_offline": "This payment is locked to your wallet.",
  "wallet.svc.locked_ours_offline_body":
    "Claim it once you are online. Nobody else can take it meanwhile.",
  "wallet.svc.offline_cap":
    "Offline, unconfirmed ecash is limited to {limit} per mint.",
  "wallet.svc.offline_unchecked": "This ecash can’t be checked offline.",
  "wallet.svc.claim_online_body":
    "Claim this one once you are online, when the mint can confirm it.",
  "wallet.svc.already_spent": "This ecash has already been spent.",
  "wallet.svc.already_spent_body":
    "Whoever sent this token redeemed it first, or sent the same token to someone else.",
  "wallet.svc.amount_positive": "Enter an amount greater than zero.",
  "wallet.svc.coins_raced": "Those coins were just used by another payment.",
  "wallet.svc.coins_raced_body":
    "Nothing was deducted. Try again and the wallet will pick a different set.",
  "wallet.svc.no_ecash": "No ecash yet.",
  "wallet.svc.no_ecash_body":
    "Add a mint and top up over Lightning, or receive a token from someone.",
  "wallet.svc.split_across_mints": "Your balance is split across mints.",
  "wallet.svc.mint_says_spent":
    "The mint reported this ecash as already spent.",
  "wallet.svc.issue_against_invoice": "issue ecash against a Lightning invoice",
  "wallet.svc.pay_invoice": "pay a Lightning invoice",
  "wallet.svc.unknown_deposit": "Unknown top-up.",
  "wallet.svc.invoice_expired_before":
    "The invoice expired before it was paid.",
  "wallet.svc.invoice_expired": "That invoice expired.",
  "wallet.svc.invoice_unpaid": "The invoice has not been paid yet.",
  "wallet.svc.payment_unknown_after":
    "{reason} Payment status unknown; checked again on next refresh.",
  "wallet.svc.melt_change_pending": "Your invoice was paid.",
  "wallet.svc.melt_change_pending_body":
    "The mint has not returned the unused routing fee yet. It is claimed automatically on the next refresh, and nothing is lost in the meantime.",
  "wallet.svc.mint_did_not_pay":
    "The mint did not pay this invoice. Your balance is unchanged.",
  "wallet.svc.not_an_invoice": "That is not a Lightning invoice.",
  "wallet.svc.not_an_invoice_body":
    "Paste a bolt11 invoice starting with lnbc.",
  "wallet.svc.insufficient_for_invoice": "Not enough balance for this invoice.",
  "wallet.svc.coins_raced_invoice_body":
    "Nothing was deducted and the invoice was not paid. Try again.",
  "wallet.svc.same_mint": "Pick a different destination mint.",
  "wallet.svc.same_mint_body":
    "The source and destination are the same mint, so there is nothing to move.",
  "wallet.svc.quote_failed_retried": "Quote failed, consolidation retried",
  "wallet.svc.amount_unfit_retried":
    "Amount did not fit, consolidation retried",
  "wallet.svc.cannot_size": "Could not size this transfer.",
  "wallet.svc.insufficient_at_mint": "Not enough balance at {mint}.",
  "wallet.svc.inexact_title":
    "Your coins cannot make exactly {amount} {unit} offline.",
  "wallet.svc.inexact_detail":
    "The smallest token you can send is {spend} {unit}. Offline there is no change, so the extra {extra} {unit} goes to the recipient.",
  "wallet.svc.spend_changed":
    "This send would now take {spend} {unit}, more than you agreed to.",
  "wallet.svc.spend_changed_body":
    "Your coins changed while you were deciding. Nothing was sent. Try again to see the new amount.",
  "wallet.svc.no_single_mint":
    "No single mint holds {amount} {unit}. Ecash from different mints cannot be combined into one token: consolidate at one mint first, or send in separate amounts.",
  "wallet.svc.have_tried_send":
    "You have {total} {unit}, and tried to send {amount}.",
  "wallet.svc.invoice_needs":
    "This invoice needs {total} {unit} including the routing reserve, and you have {balance}.",
  "wallet.svc.nothing_to_move": "{mint} has no {unit} to move.",
  "wallet.svc.consolidate_memo": "Consolidate from {mint}",
  "wallet.svc.cannot_size_detail":
    "After Lightning routing fees, {from} cannot move a useful amount to {to}. Try moving a specific smaller amount instead.",
  "wallet.svc.mint_cannot": "{mint} cannot {action}.",
  "wallet.svc.no_nut": "The mint does not advertise NUT-{nut}.",
  "wallet.svc.unknown_mint": "That payment names a mint you do not use.",
  "wallet.svc.unknown_mint_body":
    "Add the mint yourself first if you trust it; nothing is redeemed from a mint you have not chosen.",
  "wallet.svc.locked_undelivered":
    "Locked to their key but not yet delivered. Share the token from this transaction to complete it.",
  "wallet.svc.swap_lost":
    "The mint never completed this swap, so nothing was issued against it.",
  "wallet.svc.mint_lost":
    "The mint issued this top-up, but its coins could not be rebuilt. Restoring from your recovery phrase recovers them.",
  "wallet.svc.swap_unreadable":
    "This swap was saved in a form this version cannot replay.",
  "wallet.svc.lock_in_doubt": "This payment may or may not have gone through.",
  "wallet.svc.lock_in_doubt_body":
    "Nothing else was sent. The coins are held until the mint confirms the outcome. If it went through, the locked token appears in Activity for you to hand over. If not, the coins come back.",
  "wallet.svc.send_spent_by_swap":
    "These coins were swapped back into your wallet before this token was claimed, so it can no longer be claimed. The value is in your balance.",
  "wallet.svc.payment_in_doubt_body":
    "The coins are held until the mint confirms the outcome, which is checked again on the next refresh. Do not pay this invoice again until then.",
  "wallet.svc.mint_removed":
    "You removed this mint, so this is no longer tracked.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Verified via QR",
  "contacts.qr.keys_unverified": "Keys received, not verified",
  "contacts.qr.not_verified": "Not verified yet",
  "contacts.qr.message": "Message",
  "contacts.qr.add": "Add contact",
  "contacts.qr.scan_title": "Scan QR code",
  "contacts.qr.aim": "Point your camera at their QR code",
  "contacts.qr.add_desc": "Reach someone who isn’t nearby on the mesh.",
  "contacts.qr.peer_id_hint":
    "A peer ID is 16 characters. A contact code starts with airhop:.",
  "contacts.qr.or_scan": "or scan their QR",
  "contacts.qr.trust_note":
    "Only a QR you scan with your camera verifies their key. A pasted code carries their keys but not proof it came from them.",
  "contacts.qr.peer_id": "Peer ID or contact code",
  "contacts.qr.peer_id_placeholder": "Paste an ID or contact code",
  "contacts.qr.scan_camera_a11y": "Scan QR code with camera",
  "contacts.qr.scan_camera_desc": "Use your camera",
  "contacts.qr.upload_a11y": "Upload QR image from gallery",
  "contacts.qr.upload": "Upload from gallery",
  "contacts.qr.upload_desc": "Pick a saved QR image",
  "contacts.qr.scan_a11y": "Add contact by scanning a QR code",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Paste a 16-character peer ID, an airhop://peer/… link, or a contact code.",
  "contacts.scan.camera_label": "Camera access",
  "contacts.scan.camera_purpose": "scan a contact’s QR code",
  "contacts.scan.camera_needed":
    "Camera access is needed to scan. You can still add by peer ID.",
  "contacts.scan.camera_failed":
    "Couldn’t start the camera. Close other camera apps and try again.",
  "contacts.scan.photo_label": "Photo access",
  "contacts.scan.photo_purpose": "scan a QR code you’ve saved",
  "contacts.scan.photo_needed":
    "Photo access is needed to pick an image. You can still add by peer ID.",
  "contacts.scan.no_qr": "No Airhop QR code found in that image.",
  "contacts.scan.unreadable": "Couldn’t read a QR code from that image.",
  "contacts.scan.bitchat_expired":
    "That bitchat code has expired. Ask them to open their QR again.",
  "contacts.scan.tampered":
    "This QR code is invalid: its keys don’t check out. It may have been tampered with.",
  "contacts.scan.key_conflict":
    "You already hold a different key for them, so nothing changed. Scan their code in person to replace it.",
  "contacts.scan.already_added": "Already in your contacts",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Waiting for camera access…",
  "contacts.verify.camera_off": "Camera is off",
  "contacts.verify.open_settings": "Open Settings",
  "contacts.verify.verified": "Verified",
  "contacts.verify.different": "Different contact",
  "contacts.verify.scan_again": "Scan again",
  "contacts.verify.failed": "Couldn’t verify",
  "contacts.verify.done": "Done",
  "contacts.verify.title": "Verify {name}",
  "contacts.verify.aim": "Point your camera at their QR code",
  "contacts.verify.camera_off_body":
    "Turn on camera access in Settings to verify by QR.",
  "contacts.verify.match_body":
    "{name}’s key matches. You can trust this contact.",
  "contacts.verify.different_body":
    "This QR belongs to someone else. Ask {name} to show their own code.",
  "contacts.verify.tampered_body":
    "This QR looks tampered with: its keys don’t check out.",
  "contacts.verify.choose_title": "How do you want to check?",
  "contacts.verify.choose_body":
    "Both confirm that the keys on this phone really belong to {name}.",
  "contacts.verify.method_scan": "Scan their code",
  "contacts.verify.method_scan_sub": "They’re here with you",
  "contacts.verify.method_compare": "Compare a code",
  "contacts.verify.method_compare_sub": "Read it to each other on a call",
  "contacts.verify.no_keys":
    "No keys for this contact yet. Message them, or scan their code when you meet.",
  "contacts.verify.compare_title": "Read these to each other",
  "contacts.verify.compare_body":
    "Read your code to {name} for them to check on their phone. Then check the code they read against their code here. Each of you marks the other verified on your own phone. bitchat shows no such words, so scan their code instead.",
  "contacts.verify.your_code": "Your code",
  "contacts.verify.their_code": "Their code",
  "contacts.verify.codes_match": "Their code matches",
  "contacts.verify.codes_differ": "Their code doesn’t match",
  "contacts.verify.codes_differ_body":
    "The keys on this phone may not be {name}’s. Scan their code in person before you trust this chat.",
  "contacts.verify.compared_body":
    "The code {name} read matches, so they’re verified on this phone. They mark you verified on theirs.",

  // ---- Settings: shared chrome ----
  "settings.back": "Go back",
  "settings.opens_externally": "{label}, opens outside the app",
  "settings.share_peer_id": "Share your peer ID",
  "settings.share_id_short": "Share ID",
  "settings.share_app": "Share the Airhop app",
  "settings.share_app_short": "Share app",
  "settings.share_app_dialog": "Get Airhop",
  "settings.share_app_unsupported": "Can’t share this install",
  "settings.share_app_unsupported_body":
    "This copy of Airhop is installed in multiple parts and can’t be shared as one file. Download the single-file version from GitHub Releases instead.",
  "settings.peer_id_sheet.title": "Your peer ID",
  "settings.peer_id_sheet.copy": "Copy peer ID",
  "settings.peer_id_sheet.note":
    "This only works when you’re both within Bluetooth range. To let someone message you from anywhere, share your QR code instead.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Search settings…",
  "settings.search.a11y": "Search settings",
  "settings.search.close": "Close search",
  "settings.search.clear": "Clear search",
  "settings.search.hint": "Find a setting by name, wherever it lives.",
  "settings.search.no_results": "No settings match “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "General",
  "settings.section.general_desc": "Optional features, undo send, media, reset",
  "settings.section.privacy": "Privacy & security",
  "settings.section.privacy_desc": "App lock, notifications, blocked peers",
  "settings.section.network": "Network & relays",
  "settings.section.network_desc":
    "Internet fallback, Nostr relays, bitchat compatibility",
  "settings.section.storage": "Storage & data",
  "settings.section.storage_desc": "Usage and cache",
  "settings.section.permissions": "Permissions",
  "settings.section.permissions_desc":
    "Bluetooth, location, notifications, camera, mic",
  "settings.section.diagnostics": "Diagnostics",
  "settings.section.diagnostics_desc": "Connection status and nearby devices",
  "settings.section.appearance": "Appearance",
  "settings.section.appearance_desc": "Theme, font, and language",
  "settings.section.help": "Help & feedback",
  "settings.section.help_desc": "Contact us, report a bug, or read the FAQ",
  "settings.section.support": "Support",
  "settings.section.support_desc": "Help keep development active",
  "settings.section.about": "About",
  "settings.section.about_desc": "Version, changelog, and source",

  // ---- Settings: group headings ----
  "settings.group.messages": "Messages",
  "settings.group.media": "Media",
  "settings.group.reset": "Reset",
  "settings.group.always_on": "Always on",
  "settings.group.lock": "App lock",
  "settings.group.notifications": "Notifications",
  "settings.group.blocked": "Blocked",
  "settings.group.internet": "Internet",
  "settings.group.local": "Local",
  "settings.group.transports": "Transports",
  "settings.group.nearby": "Nearby",
  "settings.group.sync": "Sync",
  "settings.group.theme": "Theme",
  "settings.group.font": "Font",
  "settings.group.language": "Language",

  // ---- Settings: general ----
  "settings.general.undo": "Undo send",
  "settings.general.undo_a11y": "Undo send: {value}",
  "settings.general.quality_a11y": "Set upload quality to {value}",
  "settings.general.undo_desc":
    "Hold a sent message briefly so you can take it back before it goes out",
  "settings.general.undo_off_desc": "Send right away, no undo",
  "settings.general.undo_2": "2 seconds",
  "settings.general.undo_2_desc": "A quick chance to take it back",
  "settings.general.undo_10": "10 seconds",
  "settings.general.undo_10_desc": "The longest window",
  "settings.general.quality": "Upload quality",
  "settings.general.quality_desc":
    "Applies to photos sent from your camera or library. Every photo is fitted to the mesh either way.",
  "settings.general.quality_low": "Low",
  "settings.general.quality_low_desc": "Smallest photos, quickest to send",
  "settings.general.quality_medium": "Medium",
  "settings.general.quality_medium_desc": "Balanced detail and speed",
  "settings.general.quality_high": "High",
  "settings.general.quality_high_desc": "Keeps the most detail",
  "settings.general.show_media": "Show media automatically",
  "settings.general.show_media_desc":
    "Photos and videos appear in the chat, or stay behind a tap",
  "settings.general.spam_filter": "Spam filter",
  "settings.general.spam_filter_desc":
    "Hides public messages from people who post too fast, repeat themselves or flood links. Private messages are never filtered.",
  "settings.general.reset": "Reset settings",
  "settings.general.media_retention": "Keep media for",
  "settings.general.media_retention_desc":
    "Photos, videos, voice notes and files are deleted after the selected time",
  "settings.general.media_retention_sheet":
    "Choose how long media stays on this device. Deleted media can’t be recovered.",
  "settings.general.retention_7_desc":
    "Least left behind. Best if the phone itself is the risk.",
  "settings.general.retention_14_desc":
    "A middle ground for a week or two away from signal.",
  "settings.general.retention_30_desc":
    "Keeps threads readable longest, and keeps the most on disk.",
  "settings.general.message_retention": "Disappearing messages",
  "settings.general.message_retention_default": "Default timer for new chats",
  "settings.general.message_retention_default_desc":
    "For new direct messages, and for rooms, channels and groups on this phone",
  "settings.general.message_retention_default_sheet":
    "New direct messages start with this timer, and either person can change it in the chat. Rooms, channels and groups follow it on this phone only, counted from when each message arrived. Screenshots can’t be prevented, and payments sent to you in a direct message stay until you claim them.",
  "settings.general.message_retention_off_desc":
    "Messages stay until you clear the chat or leave it",
  "settings.general.message_retention_1_desc":
    "Least left behind, if the phone itself is the risk",
  "settings.general.message_retention_7_desc": "A week to catch up, then gone",
  "settings.general.message_retention_30_desc":
    "Keeps threads readable longest",
  "settings.general.message_retention_confirm_title": "Delete older messages?",
  "settings.general.message_retention_confirm_1":
    "Messages older than 1 day in rooms, channels, groups and chats started from a location channel will be deleted from this phone now, with their media. Other direct messages keep their own timers. This can’t be undone.",
  "settings.general.message_retention_confirm_7":
    "Messages older than 7 days in rooms, channels, groups and chats started from a location channel will be deleted from this phone now, with their media. Other direct messages keep their own timers. This can’t be undone.",
  "settings.general.message_retention_confirm_30":
    "Messages older than 30 days in rooms, channels, groups and chats started from a location channel will be deleted from this phone now, with their media. Other direct messages keep their own timers. This can’t be undone.",
  "settings.general.reset_desc":
    "Puts preferences back to their defaults, leaving your identity, messages, contacts and wallet untouched",
  "settings.general.reset_title": "Reset settings?",
  "settings.general.reset_body":
    "Preferences go back to their defaults, including appearance, language, notifications, undo send, and connectivity (gateway, bridge, relays). App lock, how long messages and media are kept, the internet switch, Tor and its bridges, and your status stay as set. Your identity, messages, contacts, and wallet are untouched.",
  "settings.general.reset_confirm": "Reset",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Forward secrecy",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet is always on for DMs",
  "settings.security.signed_packets": "Signed packets",
  "settings.security.signed_packets_desc": "Every packet is Ed25519-signed",
  "settings.security.hide_previews": "Hide notification previews",
  "settings.security.hide_previews_desc":
    "Keeps the sender and message off your lock screen, which shows them without unlocking",
  "settings.security.ring_alerts": "Ring alerts",
  "settings.security.ring_alerts_desc":
    "Master switch for Ring. Off refuses every ring at once, whatever you have granted individual contacts.",
  "settings.security.background_notice": "Background notification",
  "settings.security.background_notice_desc":
    "Quiet or hide it. Message alerts stay on.",
  "settings.security.no_blocked": "No blocked peers",
  "settings.security.no_blocked_desc":
    "Blocked peers can’t message you or appear on the Mesh tab",
  "settings.security.unblock_title": "Unblock this peer",
  "settings.security.unblock": "Unblock",
  "settings.security.unblock_peer": "Unblock {name}",
  "settings.security.unblock_body":
    "{name} will be able to message you again and will reappear on the Mesh tab when nearby.",
  "settings.security.app_lock": "Lock Airhop",
  "settings.security.app_lock_desc":
    "Ask for your phone’s screen lock (Face ID, fingerprint or passcode) to open Airhop. If the screen lock is ever removed, this turns itself off rather than locking you out.",
  "settings.security.app_lock_auth_prompt":
    "Confirm it’s you to turn on app lock",
  "settings.security.app_lock_after": "Lock automatically",
  "settings.security.app_lock_after_desc":
    "How long Airhop can stay in the background before it asks again.",
  "settings.security.lock_immediately": "Immediately",
  "settings.security.lock_after_1m": "After 1 minute",
  "settings.security.lock_after_5m": "After 5 minutes",
  "settings.security.lock_after_30m": "After 30 minutes",
  "settings.security.app_lock_no_screen_lock": "Set a screen lock first",
  "settings.security.app_lock_no_screen_lock_body":
    "App lock opens Airhop with your phone’s own screen lock, and this phone has none. Add a passcode, PIN or pattern in the phone’s settings, then turn this on.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Internet fallback",
  "settings.network.internet_desc":
    "Continue over Nostr relays when mesh peers are out of range",
  "settings.network.internet_off_title": "Turn off the internet?",
  "settings.network.internet_off_body":
    "Airhop will run on Bluetooth only. It stops contacting any Nostr relay, and Tor, the internet gateway, and the mesh bridge pause until the internet is back on. Nearby Bluetooth chat keeps working.",
  "settings.network.turn_off": "Turn off",
  "settings.network.discovery": "Geo-relay discovery",
  "settings.network.discovery_desc":
    "Auto-select the nearest relays for a location cell from 300+ distributed relays",
  "settings.network.discovery_needs_relay": "Add a custom relay first",
  "settings.network.discovery_needs_relay_body":
    "Auto-discovery is what points Airhop at the nearest relays. Turning it off only makes sense once you have pinned your own relays below, so add at least one first.",
  "settings.network.custom_only_title": "Use only your custom relays?",
  "settings.network.custom_only_body":
    "Location channels and the mesh bridge will stop auto-selecting the nearest relays and use only the ones you added. This can reduce reach, and you may stop meeting bitchat users, who converge on the nearest relays.",
  "settings.network.custom": "Custom relays",
  "settings.network.custom_desc":
    "Add your own relays for location channels and the mesh bridge",
  "settings.network.dm_relays": "Message relays",
  "settings.network.dm_relays_desc":
    "Direct messages and private channels always use these. Custom relays do not change them.",
  "settings.network.discovery_back_on": "Geo-relay discovery back on",
  "settings.network.discovery_back_on_body":
    "That was your last custom relay. Location channels need somewhere to publish, so Airhop is auto-selecting the nearest relays again.",
  "settings.network.add_relay": "Add relay",
  "settings.network.remove_relay": "Remove {url}",
  "settings.network.add_short": "Add",
  "settings.network.relay_duplicate": "That relay is already in your list.",
  "settings.network.relay_invalid":
    "Enter a valid relay host, e.g. relay.example.com. A port is only needed if the relay does not use the default. IP addresses and local names are not allowed.",
  "settings.network.lan": "Local network",
  "settings.network.lan_desc":
    "Reach people on the same Wi-Fi, including across iPhone and Android. Other devices on the network can see that you are running Airhop.",
  "settings.network.lan_searching": "No Airhop devices on this network",
  "settings.network.lan_active": "Connected on this network",
  "settings.network.lan_unavailable": "Not on a Wi-Fi network",
  "settings.network.lan_permission": "Local network access is off for Airhop",
  "settings.network.lan_unsupported": "Not available on this device",
  "settings.network.lan_foreground":
    "Pauses when Airhop is in the background. Bluetooth keeps running.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Faster photo and file transfers between two phones on the same platform. Bluetooth carries everything either way.",
  "settings.network.wifi_unstable":
    "Paused. It kept disrupting Wi-Fi on this phone. Switch it off and on to try again.",
  "settings.network.wifi_pair": "Pairing",
  "settings.network.wifi_paired": "Paired devices",
  "settings.network.wifi_pair_find": "Find a device",
  "settings.network.wifi_pair_find_desc":
    "Look for a nearby iPhone that is showing itself. Both phones need iOS 26 or later.",
  "settings.network.wifi_pair_show": "Show this iPhone",
  "settings.network.wifi_pair_show_desc":
    "Let a nearby iPhone find this one. One of you finds, the other shows, at the same time.",
  "settings.network.wifi_pair_find_action": "Choose a nearby iPhone",
  "settings.network.wifi_pair_show_action": "Make this iPhone discoverable",
  "settings.network.wifi_pair_unavailable":
    "Wi-Fi Aware is not available right now",
  "settings.network.wifi_pair_forget": "Remove a pairing in the Settings app",
  "settings.network.bitchat": "bitchat compatibility",
  "settings.network.bitchat_desc":
    "Same BLE mesh as bitchat, fully interoperable. This is always on, and cannot be disabled.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Run in background",
  "settings.conn.background_desc":
    "Keep the mesh running when Airhop is closed",
  "settings.conn.background_on_title": "Keep the mesh running?",
  "settings.conn.background_on_body":
    "Airhop keeps relaying and receiving when it is closed, so messages arrive while you are away. Android shows an ongoing notification while it does.",
  "settings.conn.background_off_title": "Stop the mesh when Airhop closes?",
  "settings.conn.background_off_body":
    "Messages will only arrive while Airhop is open, and this phone stops relaying for people nearby. The ongoing notification goes away.",
  "settings.conn.autostart": "Start automatically",
  "settings.conn.autostart_desc": "Restart the mesh after your phone restarts",
  "settings.conn.autostart_on_title": "Start Airhop after a restart?",
  "settings.conn.autostart_on_body":
    "Airhop starts itself and rejoins the mesh the next time your phone restarts, with no notification until it does. Some phone makers block this unless you also allow it in their own battery settings.",
  "settings.conn.autostart_off_title": "Stop starting after a restart?",
  "settings.conn.autostart_off_body":
    "Airhop stays closed after your phone restarts, until you open it yourself.",
  "settings.conn.live_voice": "Live voice",
  "settings.conn.live_voice_desc": "Talk to nearby people like a walkie-talkie",
  "settings.conn.live_voice_on_title": "Turn on live voice?",
  "settings.conn.live_voice_on_body":
    "Holding the mic sends your voice to everyone in Bluetooth range as you speak, and their voice plays on your phone. When you let go, the same audio is also sent as a voice note.",
  "settings.conn.live_voice_off_title": "Turn off live voice?",
  "settings.conn.live_voice_off_body":
    "Holding the mic records a voice note instead. It sends when you let go, and nobody hears it until they play it.",
  "settings.conn.live_video": "Live video",
  "settings.conn.live_video_desc":
    "Stream your camera to people nearby, and watch theirs",
  "settings.conn.live_video_on_title": "Turn on live video?",
  "settings.conn.live_video_on_body":
    "You can go live from the camera to people in Bluetooth range, and their streams show in your chats and are recorded on this phone.",
  "settings.conn.live_video_off_title": "Turn off live video?",
  "settings.conn.live_video_off_body":
    "You can no longer go live, and streams from others are not shown or recorded. A short one still arrives as an ordinary video.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor routing",
  "settings.conn.tor_desc": "Route Nostr traffic through Tor for extra privacy",
  "settings.conn.tor_on_title": "Route Nostr traffic through Tor?",
  "settings.conn.tor_on_body":
    "Relays stop seeing your IP address. Connecting takes longer and messages arrive slower. Bluetooth is unaffected.",
  "settings.conn.tor_off_title": "Turn off Tor routing?",
  "settings.conn.tor_off_body":
    "Nostr traffic goes back over your ordinary connection, so relays see your IP address again. Bluetooth is unaffected either way.",
  "settings.conn.tor_unavailable":
    "Tor routing is not available in this build.",
  "settings.conn.tor_timeout":
    "Tor has not connected yet. It stays on and keeps trying; the Mesh tab will say when it is routing, or if this network is blocking it.",
  "settings.conn.tor_failed": "Could not start Tor. Try again in a moment.",
  "settings.conn.tor_bad_bridges":
    "Tor could not use these bridge lines. Check them, or choose another connection.",
  "settings.conn.tor_port_busy":
    "Another app is using the port Tor needs, often another app running Tor. Close it, then try again.",
  "settings.tor.status": "Tor status",
  "settings.tor.connection": "Connection",
  "settings.tor.mode_off": "Direct",
  "settings.tor.mode_off_desc":
    "Connects straight to Tor. Fastest, but anyone watching this network can see that you use Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Hides that you use Tor, and keeps working where bridges are blocked. Slowest to connect.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Hides that you use Tor. Faster than Snowflake, but these bridges are public and some networks block them.",
  "settings.tor.mode_custom": "Custom bridges",
  "settings.tor.mode_custom_desc":
    "Use obfs4 or WebTunnel bridge lines from bridges.torproject.org. Try this when the others fail.",
  "settings.tor.custom_placeholder": "Paste one bridge line per line",
  "settings.tor.custom_apply_hint": "Tap outside the box to connect.",
  "settings.tor.custom_empty": "Add at least one bridge line first.",
  "settings.tor.recovered":
    "Tor did not finish starting last time, so internet traffic is paused. Try again, or turn Tor off to go online without it.",
  "settings.tor.retry": "Try again",
  "settings.conn.mint_clearnet": "Allow mint traffic over clear net",
  "settings.conn.mint_clearnet_desc":
    "Tor on iOS only covers Nostr. Leave off to block mint requests; ecash over the mesh keeps working either way.",
  "settings.conn.gateway": "Internet gateway",
  "settings.conn.gateway_desc":
    "Lend your connection to a nearby offline phone so it can still reach the location channels",
  "settings.conn.gateway_on_title": "Turn on the internet gateway?",
  "settings.conn.gateway_on_body":
    "Nearby phones with no connection of their own will send and receive location-channel messages through yours. It uses your mobile data and battery. Those messages are public posts signed by their authors, so you can read but not change what passes through.",
  "settings.conn.gateway_off_title": "Turn off the internet gateway?",
  "settings.conn.gateway_off_body":
    "Nearby offline phones stop reaching the location channels through yours. Your own messages are unaffected.",
  "settings.conn.bridge": "Mesh bridge",
  "settings.conn.bridge_desc":
    "Link this area’s public #bluetooth chat with another out-of-range Bluetooth crowd over the internet",
  "settings.conn.bridge_on_title": "Turn on the mesh bridge?",
  "settings.conn.bridge_on_body":
    "Your public #bluetooth messages will be published to your neighborhood over the internet, so people beyond Bluetooth range can read them. Your phone also carries nearby phones’ bridged messages over your data. Private messages are never bridged, and “nearby only” keeps any single message local.",
  "settings.conn.bridge_off_title": "Turn off the mesh bridge?",
  "settings.conn.bridge_off_body":
    "Your public #bluetooth messages stay in Bluetooth range again, and your phone stops carrying bridged messages for others. Messages a nearby bridge carries over Bluetooth still appear here.",
  "settings.conn.bridge_needs_location": "Mesh bridge needs location",
  "settings.conn.bridge_needs_location_desc":
    "It finds your neighborhood from a location fix. Grant location to start bridging.",
  "settings.conn.grant_location": "Grant location permission",
  "settings.conn.grant_short": "Grant",
  "settings.conn.internet_off": "Internet is off",
  "settings.conn.internet_off_desc":
    "Tor, the bridge, and the gateway all use the internet. Turn on Internet fallback under Network to use them.",
  "settings.conn.turn_on": "Turn on",
  "settings.conn.turn_off": "Turn off",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Mesh traffic",
  "settings.storage.storage_usage": "Storage usage",
  "settings.storage.storage_usage_desc":
    "Messages, ecash, and cached attachments",
  "settings.storage.session_usage":
    "This session · {sent} sent, {received} received",
  "settings.storage.cache": "Cache",
  "settings.storage.cache_desc": "{size} of attachments",
  "settings.storage.clear_cache": "Clear attachment cache",
  "settings.storage.clear": "Clear",
  "settings.storage.clear_title": "Clear cached media?",
  "settings.storage.clear_body":
    "Photos, videos, voice notes and files are removed from this device, sent and received alike. They cannot be downloaded again: their bubbles will say so, and you can ask the sender to resend. Messages and wallet are untouched.",
  "settings.storage.cleared": "Cache cleared",
  "settings.storage.freed": "Freed {size}.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Finds nearby devices and relays messages between them. Without it, the mesh cannot work.",
  "settings.permissions.location": "Location",
  "settings.permissions.location_desc":
    "Opens nearby area channels. Without it, those channels stay closed and the Bluetooth mesh carries on as normal.",
  "settings.permissions.notifications": "Notifications",
  "settings.permissions.notifications_desc":
    "Receive alerts for new messages when Airhop isn’t on screen. Without it, you only see them when you open Airhop.",
  "settings.permissions.camera": "Camera",
  "settings.permissions.camera_desc":
    "Scan QR codes and capture photos or videos to send. Without it, you can still share media from your library.",
  "settings.permissions.photos": "Photos",
  "settings.permissions.photos_desc":
    "Send photos from your library and save received media. Without it, you can still take and send new photos with the camera.",
  "settings.permissions.microphone": "Microphone",
  "settings.permissions.microphone_desc":
    "Record and send voice notes or use live voice. Without it, voice notes and live voice won’t work.",
  "settings.permissions.allow": "Allow this permission",
  "settings.permissions.open_settings":
    "Open system settings to change this permission",
  "settings.permissions.system": "System",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Bluetooth links",
  "settings.diag.ble_links_desc": "Devices this phone is connected to directly",
  "settings.diag.lan": "Local network",
  "settings.diag.lan_desc": "Phones on one Wi-Fi network",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Phone to phone with no router",
  "settings.diag.wifi_active": "Running",
  "settings.diag.wifi_unsupported": "Not supported on this device",
  "settings.diag.wifi_permission": "Blocked by a permission",
  "settings.diag.wifi_unavailable": "Not available right now",
  "settings.diag.wifi_unpaired": "Nothing paired",
  "settings.diag.wifi_unknown": "Waiting for the radio",
  "settings.diag.relays": "Nostr relays",
  "settings.diag.relays_desc": "Used for location channels and internet reach",
  "settings.diag.connected": "Connected",
  "settings.diag.disconnected": "Not connected",
  "settings.diag.peer_direct": "Direct link",
  "settings.diag.peer_relayed": "Heard through another device",
  "settings.diag.peer_relay_direct": "Relay node · Direct link",
  "settings.diag.peer_relay_relayed":
    "Relay node · Heard through another device",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "No signal reading",
  "settings.diag.no_peers": "Nobody in range",
  "settings.diag.gcs_size": "Filter size",
  "settings.diag.gcs_size_desc": "Largest sync filter put on the air",
  "settings.diag.fpr": "False positive rate",
  "settings.diag.fpr_desc": "How often the filter claims a packet we lack",
  "settings.diag.footnote":
    "Nothing here can be changed. These values are fixed so Airhop stays compatible with bitchat.",
  "settings.diag.share": "Share diagnostics",
  "settings.diag.share_desc":
    "Transport and settings details for a bug report. Messages, names, and keys are excluded.",
  "settings.diag.share_fallback":
    "Couldn’t open sharing. Report copied instead.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Set appearance to {value}",
  "settings.theme.light": "Light",
  "settings.theme.light_desc": "Always use the light palette",
  "settings.theme.dark": "Dark",
  "settings.theme.dark_desc": "Always use the dark palette",
  "settings.font.set_a11y": "Set monospace font to {value}",
  "settings.font.system": "System",
  "settings.font.system_desc": "Uses your device’s default monospace font",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Modern and easy to read",
  "settings.language.en": "English",
  "settings.language.am": "Amharic",
  "settings.language.ar": "Arabic",
  "settings.language.bn": "Bengali",
  "settings.language.my": "Burmese",
  "settings.language.zh_hans": "Chinese (Simplified)",
  "settings.language.zh_hant": "Chinese (Traditional)",
  "settings.language.nl": "Dutch",
  "settings.language.fil": "Filipino",
  "settings.language.fr": "French",
  "settings.language.ka": "Georgian",
  "settings.language.de": "German",
  "settings.language.hi": "Hindi",
  "settings.language.id": "Indonesian",
  "settings.language.it": "Italian",
  "settings.language.ja": "Japanese",
  "settings.language.ko": "Korean",
  "settings.language.mg": "Malagasy",
  "settings.language.ms": "Malay",
  "settings.language.ne": "Nepali",
  "settings.language.fa": "Persian",
  "settings.language.pl": "Polish",
  "settings.language.pt_br": "Portuguese (Brazil)",
  "settings.language.pt_pt": "Portuguese (Portugal)",
  "settings.language.pa": "Punjabi",
  "settings.language.ru": "Russian",
  "settings.language.es": "Spanish",
  "settings.language.sw": "Swahili",
  "settings.language.sv": "Swedish",
  "settings.language.ta": "Tamil",
  "settings.language.th": "Thai",
  "settings.language.tr": "Turkish",
  "settings.language.uk": "Ukrainian",
  "settings.language.ur": "Urdu",
  "settings.language.vi": "Vietnamese",
  "settings.language.pseudo": "Pseudolocale",
  "settings.language.soon": "Coming soon",
  "settings.language.soon_a11y": "{value}, coming soon",
  "settings.language.set_a11y": "Set language to {value}",
  "settings.language.pending": "On next open",
  "settings.language.pending_a11y":
    "{value}, applies the next time you open Airhop",
  "settings.language.phone": "Phone language",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Reopen now",
  "settings.language.rtl_title": "Reopen Airhop to finish",
  "settings.language.rtl_body":
    "Switching to {value} changes the reading direction, and Airhop can only change direction when it starts. Close it and open it again to finish switching. Nothing is lost, and your mesh stays connected until you do.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Online",
  "settings.status.online_desc": "Discoverable, advertising and scanning",
  "settings.status.away": "Away",
  "settings.status.away_desc": "Mesh paused, not scanning or advertising",
  "settings.status.invisible": "Invisible",
  "settings.status.invisible_desc":
    "Not advertised over Bluetooth, but phones it links to over Bluetooth or Wi-Fi still see you",
  "settings.status.title": "Status",
  "settings.status.set_a11y": "Set status to {value}",
  "settings.status.edit": "Edit status",
  "settings.status.desc": "Choose how visible you are on the mesh.",
  "settings.transfer.identity": "Identity and keys",
  "settings.transfer.identity_desc": "Your peer ID, username, and contacts",
  "settings.transfer.chats": "Chats and history",
  "settings.transfer.chats_desc":
    "Conversations, groups, and the channels you have joined",
  "settings.transfer.chats_without":
    "Your rooms and groups, without their messages",
  "settings.transfer.wallet": "Wallet balance",
  "settings.transfer.wallet_desc": "Ecash and transaction history",
  "settings.transfer.title": "Transfer to a new phone",
  "settings.transfer.desc":
    "Move your identity, chats, and wallet to another device",
  "settings.transfer.intro":
    "On the new phone, open Airhop and choose Transfer from another phone. Both phones need the same Wi-Fi or a hotspot, not the internet.",
  "settings.transfer.erase_note":
    "Once the new phone has everything, this phone is erased. Photos and files aren’t transferred.",
  "settings.transfer.auth_prompt": "Confirm it’s you to transfer your identity",
  "settings.transfer.scan_title": "Scan the code on your new phone",
  "settings.transfer.aim": "Point the camera at the code on your new phone",
  "settings.transfer.wrong_code":
    "That’s a contact code. Scan the code on your new phone.",
  "settings.transfer.camera_off_body":
    "Allow camera access in Settings to scan the code on your new phone.",
  "settings.transfer.confirm_title": "Transfer to this phone?",
  "settings.transfer.verify_body":
    "Your new phone should show these same words. Everything here moves to it, then this phone is erased.",
  "settings.transfer.confirm_cta": "Transfer",
  "settings.transfer.waiting_confirm": "Confirm on your new phone",
  "settings.transfer.connecting": "Connecting to your new phone",
  "settings.transfer.connecting_hint":
    "If this phone asks to find devices on your local network, allow it.",
  "settings.transfer.sending": "Transferring {percent}%",
  "settings.transfer.keep_open": "Keep both phones open until this finishes.",
  "settings.transfer.finishing": "Finishing on your new phone",
  "settings.transfer.erasing": "Erasing this phone",
  "settings.transfer.done_title": "Transferred",
  "settings.transfer.done_body":
    "Your identity is on your new phone now, and this phone has been erased.",
  "settings.transfer.failed_title": "Transfer didn’t finish",
  "settings.transfer.failed_unreachable":
    "Couldn’t reach your new phone. Put both phones on the same Wi-Fi, or turn on the hotspot on one and join it from the other.",
  "settings.transfer.failed_permission":
    "Airhop needs local network access to reach your new phone. Allow it in Settings, then try again.",
  "settings.transfer.failed_wrong_phone":
    "The phone that answered isn’t the one whose code you scanned.",
  "settings.transfer.failed_incompatible":
    "Your new phone runs an older Airhop. Update it, then try again.",
  "settings.transfer.failed_canceled":
    "The transfer was canceled on your new phone.",
  "settings.transfer.failed_storage":
    "Your new phone couldn’t save everything.",
  "settings.transfer.failed_interrupted":
    "The connection dropped before everything was sent.",
  "settings.transfer.unchanged":
    "Nothing moved, and this phone works as before.",
  "settings.transfer.unconfirmed_title": "Did the transfer finish?",
  "settings.transfer.unconfirmed_body":
    "This phone lost touch with your new one before it confirmed. If your new phone shows your name, erase this phone. If not, keep using this one and try again.",
  "settings.transfer.erase_cta": "Erase this phone",
  "settings.transfer.keep_cta": "Keep using this phone",
  "settings.qr.permission_label": "Photo access",
  "settings.qr.permission_purpose": "save your QR code",
  "settings.qr.saved": "Saved",
  "settings.qr.saved_body": "QR code saved to your photo library.",
  "settings.qr.save_failed": "Couldn’t save",
  "settings.qr.save_failed_body": "The QR code could not be saved. Try again.",
  "settings.qr.share_message": "Add me on Airhop",
  "settings.qr.share_body":
    "Add me on Airhop — offline-first, private mesh messaging.",
  "settings.qr.show_short": "Show QR",
  "settings.qr.title": "Your QR code",
  "settings.qr.note":
    "This contains your public keys, which allow others to message you from anywhere. Share it only with people you trust. It won’t change unless you wipe your identity.",
  "settings.qr.code_label": "Contact code",
  "settings.qr.copy_code": "Copy contact code",
  "settings.qr.share": "Share QR code",
  "settings.qr.share_short": "Share QR",
  "settings.qr.download": "Download QR code",
  "settings.qr.download_short": "Download QR",
  "settings.qr.show": "Show QR code",
  "settings.wipe.trigger": "Trigger panic wipe",
  "settings.wipe.trigger_desc":
    "Triple-tap to wipe immediately without confirming",
  "settings.wipe.title": "Panic wipe",
  "settings.wipe.now": "Wipe now",
  "settings.wipe.desc": "Instantly destroy all keys, messages, and ecash",
  "settings.wipe.body":
    "This will instantly destroy all your keys, messages, and ecash. This cannot be undone. Photos you saved to your gallery stay there.",
  "settings.wipe.in_progress": "Wiping",
  "settings.wipe.in_progress_body":
    "Destroying your keys, messages and files. This takes a few seconds, and finishes on its own if the app is closed.",
  "settings.wipe.keys_failed": "Keys could not be destroyed",
  "settings.wipe.keys_failed_body":
    "Your messages, contacts and wallet are gone, but the device refused to release your keys. Unlock the device, then reopen Airhop to finish the wipe.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Contact us",
  "settings.help.contact_a11y": "Email {address}",
  "settings.help.bug": "Report a bug",
  "settings.help.bug_desc": "Open an issue on GitHub",
  "settings.help.bug_a11y": "Report a bug on GitHub",
  "settings.help.faq": "Frequently asked questions",
  "settings.help.faq_desc": "Answers to common questions",
  "settings.help.faq_a11y": "Open FAQ",
  "settings.help.terms_desc": "How Airhop can be used",
  "settings.help.terms_a11y": "Open Terms of Service",
  "settings.help.privacy_desc": "What we don’t collect",
  "settings.help.privacy_a11y": "Open Privacy Policy",

  // ---- Settings: support ----
  "settings.support.card": "Card or UPI",
  "settings.support.card_desc": "Netbanking and wallets, worldwide",
  "settings.support.card_a11y": "Support by card, UPI, netbanking, or wallet",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "Monthly or one-time, no platform fee",
  "settings.support.sponsors_a11y": "Support through GitHub Sponsors",
  "settings.support.note":
    "I build Airhop in my free time. There are no investors and no ads. If it is useful to you, a contribution goes a long way toward keeping development active. Every feature stays free either way.",

  // ---- Settings: about and version ----
  "settings.about.version": "Version",
  "settings.about.version_desc": "Current release",
  "settings.about.version_a11y": "View version and check for updates",
  "settings.about.release_notes": "Release notes",
  "settings.about.release_notes_desc": "What’s new in the latest release",
  "settings.about.release_notes_a11y":
    "Open the latest release notes on GitHub",
  "settings.about.source": "Source code",
  "settings.about.source_a11y": "Open source code on GitHub",
  "settings.about.licenses": "Open source licenses",
  "settings.about.open_repo": "Open the {name} repository",
  "settings.about.licenses_desc": "Third-party open source packages",
  "settings.about.licenses_a11y": "View third-party licenses",
  "settings.version.codename": "Codename",
  "settings.version.checking": "Checking",
  "settings.version.check": "Check for updates",
  "settings.version.checking_title": "Checking for updates",
  "settings.version.up_to_date": "You are on the latest version.",
  "settings.version.release_notes": "View release notes",
  "settings.version.credit": "Made with {heart} by {author}",
  "settings.version.heart_a11y": "love",
  "settings.version.number": "Version {version}",
  "settings.version.update_to": "Update to {version}",
  "settings.version.update_to_a11y": "Update to version {version}",
  "settings.version.released_under": "Released under {license}",
  "settings.version.notes_a11y": "View release notes for version {version}",
  "settings.version.tor_paused":
    "Update check is paused while Tor is on, so it cannot leak your IP. Check the releases page in a browser.",
  "settings.version.internet_off":
    "Updates are paused while the internet is off. Turn on {setting} in Settings.",
  "settings.version.check_failed":
    "Could not check for updates. Check your connection and try again.",
  "settings.version.downloading": "Downloading {percent}%",
  "settings.version.install": "Install",
  "settings.version.download_failed":
    "Download failed. Check your connection and try again.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} is {size}, over the {cap} limit.",
  "transfer.failed.malformed":
    "An attachment arrived damaged and could not be opened. Ask them to send it again.",
  "transfer.failed.unsupported_type":
    "An attachment arrived in a format this app cannot open.",
  "transfer.failed.type_mismatch":
    "An attachment was refused: its contents do not match the file type it claimed.",
  "transfer.failed.storage":
    "An attachment arrived but could not be saved. Check your free space.",
  "transfer.badge.waiting": "Waiting · {name}",
  "transfer.badge.sending": "Sending {name}",
  "transfer.badge.receiving": "Receiving {name}",
  "transfer.kind.photo": "Photo",
  "transfer.kind.video": "Video",
  "transfer.kind.voice": "Voice note",
  "transfer.this.photo": "This photo",
  "transfer.this.video": "This video",
  "transfer.this.voice": "This voice note",
  "transfer.this.file": "This file",
  "transfer.kind.document": "Document",
  "transfer.kind.voice_preview": "Voice note",
  "transfer.kind.photo_preview": "Photo",
  "transfer.kind.video_preview": "Video",
  "transfer.kind.document_preview": "Document",

  // ---- System notifications ----
  "notif.channel.messages": "Messages",
  "notif.channel.nearby": "Nearby peers",
  "notif.channel.nearby_desc":
    "An occasional notice when the mesh finds people in Bluetooth range.",
  "notif.channel.ring": "Ring",
  "notif.channel.ring_desc":
    "Alerts from contacts you have allowed to ring you.",
  "notif.nearby.body": "In Bluetooth range now. Tap to open the mesh.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Someone",
  "notif.notice_urgent": "Urgent notice · {content}",
  "notif.notice": "Notice · {content}",
  "notif.incoming_file": "Incoming file",
  "notif.preview.photo": "📷 Photo",
  "notif.preview.voice": "🎤 Voice note",
  "notif.preview.video": "🎥 Video",
  "notif.preview.document": "📄 Document",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "New message",
  "notif.hidden.channel": "New activity",
  "notif.hidden.mention": "You were mentioned",
  "notif.mention.title": "{sender} mentioned you",
  "notif.ring.hidden": "Ring",
  "notif.ring.title": "{sender} is ringing you",
  "notif.ring.body": "Check your messages",
  "notif.action.reply": "Reply",
  "notif.action.send": "Send",
  "notif.action.mark_read": "Mark as read",
  "notif.reply.failed_title": "Not sent",
  "notif.reply.failed_body":
    "Your reply to {chat} didn’t send. Open the chat to try again.",
  "notif.reply.held_title": "Waiting to send",
  "notif.reply.held_body":
    "Your reply to {chat} will send once Airhop is running.",
  "notif.reply.cut_title": "Partly sent",
  "notif.reply.cut_body":
    "Your reply to {chat} was too long, so its end wasn’t sent.",
} as const;

// Plural forms live apart from the flat strings because plural categories are
// per-language: English needs one/other, Russian one/few/many/other, Arabic all
// six. A locale supplies only the categories its language uses, and `other` is
// required everywhere, plus `=1` exactly where English has one. See
// `locales/types.ts`. Each key sits under the banner of the strings section
// its screen uses.
export const plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} minute ago",
    other: "{count} minutes ago",
  },
  "format.hours_ago": {
    one: "{count} hour ago",
    other: "{count} hours ago",
  },
  "format.days_ago": {
    one: "{count} day ago",
    other: "{count} days ago",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} unread",
    other: "{label}, {count} unread",
  },
  "a11y.new_count": {
    one: "{label}, {count} new",
    other: "{label}, {count} new",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Show {count} more",
    other: "Show {count} more",
  },
  "chat.channels.show_more_a11y": {
    one: "Show {count} more default channel",
    other: "Show {count} more default channels",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} unread",
    other: "{count} unread",
  },
  "chat.presence.active": {
    one: "{count} active",
    other: "{count} active",
  },
  "chat.presence.nearby": {
    one: "{count} nearby",
    other: "{count} nearby",
  },
  "chat.presence.members": {
    one: "{count} member",
    other: "{count} members",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Private group  ·  {count} member",
    other: "Private group  ·  {count} members",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} left",
    other: "{count} left",
  },
  "chat.thread.queued_more": {
    one: "{count} more waiting to send",
    other: "{count} more waiting to send",
  },
  "chat.thread.across_bridge": {
    one: "{count} person across the bridge",
    other: "{count} people across the bridge",
  },
  "chat.thread.go_back_unread": {
    one: "Go back, {count} unread",
    other: "Go back, {count} unread",
  },
  "chat.thread.notices_new": {
    one: "Notices for this channel, {count} new",
    other: "Notices for this channel, {count} new",
  },
  "chat.thread.jump_latest_new": {
    one: "Jump to latest message, {count} new",
    other: "Jump to latest message, {count} new",
  },
  "chat.board.urgent_many": {
    one: "{count} new urgent notice · open Notices",
    other: "{count} new urgent notices · open Notices",
  },
  "chat.select.count": {
    one: "{count} selected",
    other: "{count} selected",
  },
  "chat.select.forward": {
    one: "Forward {count} message",
    other: "Forward {count} messages",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{reachable} of {count} member reachable",
    other: "{reachable} of {count} members reachable",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} speaking",
    other: "{count} speaking",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "Add {count}",
    other: "Add {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "fades in {count} hour",
    other: "fades in {count} hours",
  },
  "chat.notices.fades_in_days": {
    one: "fades in {count} day",
    other: "fades in {count} days",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} notification in this list. Clearing removes it from here only, and the message stays unread in its conversation. Marking all read clears both.",
    other:
      "{count} notifications in this list. Clearing removes them from here only, and the messages stay unread in their conversations. Marking all read clears both.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Clear {count} notification",
    other: "Clear all {count} notifications",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "A public room shows only {count} message in a row from one person, so the rest would be lost. Forward fewer at a time.",
    other:
      "A public room shows only {count} messages in a row from one person, so the rest would be lost. Forward fewer at a time.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Mesh bridge on · {count} person across the bridge",
    other: "Mesh bridge on · {count} people across the bridge",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} peer in range",
    other: "{count} peers in range",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} hop away",
    other: "{count} hops away",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Fees were last checked {count} day ago. If this mint has raised its fee since, the send may cost a little more.",
    other:
      "Fees were last checked {count} days ago. If this mint has raised its fee since, the send may cost a little more.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Balance split across {count} mint. Move it to one.",
    other: "Balance split across {count} mints. Move it to one.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} unconfirmed",
    other: "{count} unconfirmed",
  },
  "wallet.mint.remove_pending": {
    one: "{count} payment at {mint} has not settled yet. Removing the mint abandons it, with anything it would still bring back.",
    other:
      "{count} payments at {mint} have not settled yet. Removing the mint abandons them, with anything they would still bring back.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} top-up waiting on payment. Checked again each time the app opens.",
    other:
      "{count} top-ups waiting on payment. Checked again each time the app opens.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Recovered {count} unspent coin from {mints}.",
    other: "Recovered {count} unspent coins from {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} coin found is already in this wallet, so it was not counted again.",
    other:
      "{count} coins found are already in this wallet, so they were not counted again.",
  },
  "wallet.backup.already_spent": {
    one: "{count} coin was found but already spent, so nothing was credited. That is normal: every coin you have ever spent still appears in the records the mint keeps.",
    other:
      "{count} coins were found but already spent, so nothing was credited. That is normal: every coin you have ever spent still appears in the records the mint keeps.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} coin was already spent and has been removed.",
    other: "{count} coins were already spent and have been removed.",
  },
  "wallet.activity.show_more": {
    one: "Show {count} more",
    other: "Show {count} more",
  },
  "wallet.activity.show_more_a11y": {
    one: "Show {count} more payment",
    other: "Show {count} more payments",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} second",
    other: "{count} seconds",
  },
  "settings.general.retention_days": {
    one: "{count} day",
    other: "{count} days",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{count} of {max} added",
    other: "{count} of {max} added",
  },
  "settings.network.relay_limit": {
    one: "You can add {count} relay. Remove it to add another.",
    other: "You can add {count} relays. Remove one to add another.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} radio link open",
    other: "{count} radio links open",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} transfer",
    other: "{count} transfers",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} percent. Open conversation.",
    other: "{label}, {count} percent. Open conversation.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Someone nearby",
    one: "{count} person nearby",
    other: "{count} people nearby",
  },
} as const;

export const en = { strings, plurals };

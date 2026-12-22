// gu: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "પાછળ",
  "common.close": "બંધ કરો",
  "common.cancel": "રદ કરો",
  "common.ok": "ઠીક છે",
  "common.done": "થઈ ગયું",
  "common.continue": "ચાલુ રાખો",
  "common.try_again": "ફરી પ્રયાસ કરો",
  "common.camera_failed": "કૅમેરા ખોલી શકાયો નહીં",
  "common.add": "ઉમેરો",
  "common.remove": "દૂર કરો",
  "common.delete": "ડિલીટ કરો",
  "common.copy": "કૉપિ કરો",
  "common.copied": "કૉપિ થયું",
  "common.share": "શેર કરો",
  "common.settings": "સેટિંગ",
  "common.on": "ચાલુ",
  "common.off": "બંધ",

  // ---- Dates ----
  "format.today": "આજે",
  "format.yesterday": "ગઈકાલે",
  "format.just_now": "હમણાં જ",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "ચેટ",
  "nav.tab.mesh": "મેશ",
  "nav.tab.wallet": "વૉલેટ",
  "nav.tab.profile": "તમે",
  "a11y.tab.new_peers": "{label}, નજીકમાં કોઈ નવી વ્યક્તિ",
  "nav.notifications": "નોટિફિકેશન",
  "chat.subtab.channels": "ચેનલ",
  "chat.subtab.direct": "સીધી ચેટ",
  "chat.subtab.dms": "સીધા સંદેશા",
  "chat.search.placeholder": "ચેટ શોધો…",
  "chat.search.a11y": "ચેટ અને સંદેશા શોધો",
  "chat.search.close": "શોધ બંધ કરો",
  "chat.search.clear": "શોધ સાફ કરો",
  "chat.filter.a11y": "ચેટ ફિલ્ટર કરો",
  "chat.filter.all": "બધી",
  "chat.filter.unread": "ન વાંચેલ",
  "chat.filter.groups": "ગ્રુપ",
  "chat.filter.verified": "ચકાસાયેલ",
  "chat.filter.nearby": "નજીકમાં",
  "chat.filter.private": "ખાનગી",
  "chat.filter.none": "આ ફિલ્ટર સાથે કોઈ ચેટ મેળ ખાતી નથી",
  "mesh.view.radar": "રડાર વ્યૂ",
  "mesh.view.list": "સૂચિ વ્યૂ",
  "mesh.view.radar_short": "રડાર",
  "mesh.view.list_short": "સૂચિ",

  // ---- Legal document names ----
  "legal.last_updated": "છેલ્લે અપડેટ: {date}",
  "legal.terms": "સેવાની શરતો",
  "legal.privacy": "ગોપનીયતા નીતિ",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "ખાનગી મેશ સંચાર",
  "onboarding.welcome.cta": "શરૂ કરો",
  "onboarding.welcome.cta_hint": "ચાલુ રાખવા માટે નીચેની શરતો સાથે સંમત થાઓ",
  "onboarding.welcome.consent_a11y": "સેવાની શરતો અને ગોપનીયતા નીતિ સાથે સંમત થાઓ",
  "onboarding.welcome.open_terms": "સેવાની શરતો ખોલો",
  "onboarding.welcome.open_privacy": "ગોપનીયતા નીતિ ખોલો",
  "onboarding.welcome.consent":
    "{cta} પર ટૅપ કરીને, તમે અમારી {terms} અને {privacy} સાથે સંમત થાઓ છો.",
  "onboarding.welcome.transfer": "બીજા ફોનથી ટ્રાન્સફર કરો",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "તમારી ઓળખ બની રહી છે",
  "onboarding.identity.body":
    "આ ડિવાઇસ પર તમારી ક્રિપ્ટોગ્રાફિક કી બની રહી છે.\nક્યાંય કશું મોકલાતું નથી.",
  "onboarding.identity.failed_heading": "તમારી કી બનાવી શકાઈ નહીં",
  "onboarding.identity.failed_body":
    "આ ડિવાઇસે Airhop ને કી સુરક્ષિત રીતે સાચવવા દીધી નહીં. ફરી પ્રયાસ કરો, અથવા તમારો ફોન રિસ્ટાર્ટ કરીને Airhop ફરી ખોલો.",
  "onboarding.identity.steps_list_a11y":
    "પગલાં: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519 સ્ટૅટિક કી જોડી બની રહી છે",
  "onboarding.identity.step.ed25519": "Ed25519 સહી કી જોડી બની રહી છે",
  "onboarding.identity.step.keychain": "OS કીચેનમાં કી સચવાઈ રહી છે",
  "onboarding.identity.step.peer_id": "પીઅર ID મેળવાઈ રહ્યું છે",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "મેશ પર તમારું નામ",
  "onboarding.username.peer_id": "પીઅર ID",
  "onboarding.username.card_full_a11y":
    "મેશ પર તમારું નામ {username} છે. પીઅર ID {peerID}. અલ્ગોરિધમ: {algorithm}. સ્ટોરેજ: {storage}. એકાઉન્ટ જરૂરી: {account}.",
  "onboarding.username.explanation":
    "આ નામ તમારી સાર્વજનિક કી પરથી નિશ્ચિત રીતે બને છે. તમારું પીઅર ID જોતા દરેક ડિવાઇસ પર તે એક જ રહે છે.",
  "onboarding.username.cta": "Airhop માં પ્રવેશો",
  "onboarding.username.prop.algorithm": "અલ્ગોરિધમ",
  "onboarding.username.prop.storage": "સ્ટોરેજ",
  "onboarding.username.prop.storage_value": "માત્ર OS કીચેન",
  "onboarding.username.prop.account": "એકાઉન્ટ જરૂરી",
  "onboarding.username.prop.account_value": "કોઈ નહીં",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "બીજા ફોનથી ટ્રાન્સફર કરો",
  "onboarding.transfer.preparing": "તૈયારી ચાલુ છે",
  "onboarding.transfer.scan_heading": "તમારા જૂના ફોનથી આ કોડ સ્કૅન કરો",
  "onboarding.transfer.step_open": "તમારા જૂના ફોન પર Airhop ખોલો",
  "onboarding.transfer.step_go": "{tab} ખોલો, પછી {row} પર ટૅપ કરો",
  "onboarding.transfer.step_scan": "તેને આ કોડ તરફ રાખો",
  "onboarding.transfer.network_note":
    "બંને ફોન એક જ વાઇ-ફાઇ અથવા હૉટસ્પૉટ પર હોવા જોઈએ. ઇન્ટરનેટ પર કશું જતું નથી.",
  "onboarding.transfer.qr_a11y":
    "ટ્રાન્સફર કોડ. તમારા જૂના ફોન પરના Airhop થી તેને સ્કૅન કરો.",
  "onboarding.transfer.offline_title": "વાઇ-ફાઇ સાથે કનેક્ટ કરો",
  "onboarding.transfer.offline_body":
    "બંને ફોનને એક જ વાઇ-ફાઇ પર રાખો, અથવા એક પર હૉટસ્પૉટ ચાલુ કરીને બીજા ફોનથી તેમાં જોડાઓ. ઇન્ટરનેટની જરૂર નથી.",
  "onboarding.transfer.incoming": "{name} ટ્રાન્સફર થઈ રહ્યું છે",
  "onboarding.transfer.confirm_title": "તમારો જૂનો ફોન તપાસો",
  "onboarding.transfer.confirm_body":
    "તમારા જૂના ફોન પર આ જ શબ્દો દેખાવા જોઈએ. જો જુદા શબ્દો દેખાય, અથવા કોઈ ન દેખાય, તો રદ કરો.",
  "onboarding.transfer.confirm_cta": "મેળ ખાય છે",
  "onboarding.transfer.waiting_old": "તમારા જૂના ફોન પર {action} પર ટૅપ કરો",
  "onboarding.transfer.receiving": "પ્રાપ્ત થઈ રહ્યું છે {percent}%",
  "onboarding.transfer.saving": "આ ફોન પર સચવાઈ રહ્યું છે",
  "onboarding.transfer.releasing": "તમારા જૂના ફોન પર પૂર્ણ થઈ રહ્યું છે",
  "onboarding.transfer.keep_open": "આ પૂરું થાય ત્યાં સુધી બંને ફોન ખુલ્લા રાખો.",
  "onboarding.transfer.check_title": "તમારો જૂનો ફોન તપાસો",
  "onboarding.transfer.check_body":
    "બધું આ ફોન પર આવી ગયું છે. ચાલુ રાખતા પહેલાં, ખાતરી કરો કે તમારો જૂનો ફોન ભૂંસાઈ ગયો હોવાનું બતાવે છે, અથવા તેના પર “આ ફોન ભૂંસી નાખો” પસંદ કરો.",
  "onboarding.transfer.failed_title": "ટ્રાન્સફર પૂરું થયું નહીં",
  "onboarding.transfer.failed_canceled":
    "તમારા જૂના ફોન પર ટ્રાન્સફર રદ કરાયું. અહીં કશું સચવાયું નથી.",
  "onboarding.transfer.failed_interrupted": "કનેક્શન તૂટી ગયું. અહીં કશું સચવાયું નથી.",
  "onboarding.transfer.failed_storage":
    "જે આવ્યું તે આ ફોન સાચવી શક્યો નહીં, તેથી કશું રાખવામાં આવ્યું નથી.",
  "onboarding.transfer.failed_incompatible":
    "તમારા જૂના ફોનમાં Airhop નું નવું વર્ઝન છે. આ ફોન અપડેટ કરો, પછી ફરી પ્રયાસ કરો.",
  "onboarding.transfer.failed_unavailable":
    "આ ફોન સ્થાનિક નેટવર્ક કનેક્શન ખોલી શકતો નથી.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Airhop માં તમારું સ્વાગત છે!",
  "onboarding.hello.p1":
    "Airhop એ bitchat ના આધારે બનેલો એક સ્વતંત્ર, ઓપન સોર્સ સાઇડ પ્રોજેક્ટ છે. તે bitchat પ્રોજેક્ટ સાથે સંકળાયેલો નથી કે તેના દ્વારા સમર્થિત નથી, અને કોઈ હાલની ઍપ કે સેવાની નકલ નથી, બસ એવું કંઈક છે જે બનાવવામાં અને સમુદાય સાથે શેર કરવામાં મને આનંદ આવે છે.",
  "onboarding.hello.p2":
    "આ પહેલું iOS અને Android રિલીઝ છે, તેથી મેં મિત્રો સાથે તેનું પરીક્ષણ કર્યું હોવા છતાં, તમને કદાચ થોડી ખામીઓ મળશે. જો એવું થાય, અથવા તમારી પાસે કોઈ ફીચરનો વિચાર હોય, તો મને તમારી પાસેથી સાંભળવું ગમશે. {github} પર ઇશ્યૂ ખોલો અથવા મને {email} પર ઇમેઇલ મોકલો.",
  "onboarding.hello.p3":
    "જો Airhop તમને ઉપયોગી લાગે, તો {github} પર સ્ટાર અથવા {store} પર રિવ્યૂ આપવાનું વિચારો. તેનાથી વધુ લોકોને આ પ્રોજેક્ટ વિશે જાણવા મળે છે. અજમાવવા બદલ આભાર!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "તમારો ફોન પૂછે તે પહેલાં",
  "onboarding.primer.lede": "દરેક શું કરે છે, અને શું નથી કરતું, તે અહીં છે.",
  "onboarding.primer.bluetooth.title": "બ્લૂટૂથ",
  "onboarding.primer.bluetooth.body":
    "નજીકના ડિવાઇસ શોધે છે અને તેમની વચ્ચે સંદેશા આગળ મોકલે છે. તેનાથી મેશ બને છે અને તે ઇન્ટરનેટ કનેક્શન વિના કામ કરે છે.",
  "onboarding.primer.location.title": "લોકેશન",
  "onboarding.primer.location.body":
    "તમને શેરીથી લઈને પ્રદેશ સુધીની નજીકના વિસ્તારની ચેનલોમાં મૂકે છે. Airhop તમને ક્યારેય ટ્રૅક કરતું નથી, અને તમારું ચોક્કસ લોકેશન ક્યારેય તમારા ડિવાઇસની બહાર જતું નથી.",
  "onboarding.primer.notifications.title": "નોટિફિકેશન",
  "onboarding.primer.notifications.body":
    "ઍપ બંધ હોય ત્યારે પણ નવા સંદેશાના અલર્ટ મેળવો. નોટિફિકેશન તમારા ડિવાઇસ પર જ બને છે, કોઈ સર્વરની સંડોવણી વિના.",
  "onboarding.primer.footnote":
    "તમે ના પાડી શકો છો. સંદેશા ત્યારે પણ ઇન્ટરનેટ પર જાય છે, અને તમે પછીથી સેટિંગમાં તમારો નિર્ણય બદલી શકો છો.",
  "onboarding.primer.cta_a11y": "પરવાનગીની વિનંતીઓ પર આગળ વધો",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "બ્લૂટૂથ ઍક્સેસ",
  "permission.bluetooth.purpose": "મેશ પર નજીકના ડિવાઇસ શોધવા",
  "permission.location.label": "લોકેશન ઍક્સેસ",
  "permission.location.purpose": "બ્લૂટૂથ રેન્જની બહારની સ્થળ ચેનલો સુધી પહોંચવા",
  "permission.open_settings": "સેટિંગ ખોલો",
  "permission.not_now": "હમણાં નહીં",
  "permission.blocked_title": "{label} બંધ છે",
  "permission.blocked_body": "{purpose} માટે સેટિંગમાં તેને ચાલુ કરો.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "કંઈક ખોટું થયું",
  "error.boundary.body":
    "Airhop ને અણધારી સમસ્યા આવી અને તે જે બતાવી રહ્યું હતું તે બંધ કરવું પડ્યું.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "તમારી કી ખોલી શકાતી નથી",
  "launch.keys_unreadable_body":
    "તમારા ફોને Airhop ની કી અનલૉક કરી નહીં. ફોન અનલૉક કરો, પછી ફરી પ્રયાસ કરો.",
  "launch.start_over": "ભૂંસીને ફરી શરૂ કરો",
  "launch.start_over_confirm_title": "આ ફોન ભૂંસી નાખીએ?",
  "launch.start_over_confirm_body":
    "આ ફોન પરની તમારી ઓળખ, સંદેશા, સંપર્કો અને વૉલેટ નષ્ટ થાય છે, અને તમે નવી વ્યક્તિ તરીકે ફરી શરૂ કરો છો. આ પૂર્વવત્ કરી શકાતું નથી.",

  // ---- App lock ----
  "lock.title": "Airhop લૉક છે",
  "lock.body": "તમારા ફોનના સ્ક્રીન લૉકથી તેને અનલૉક કરો.",
  "lock.unlock": "અનલૉક કરો",
  "lock.auth_prompt": "Airhop ખોલવા માટે આ તમે જ છો તેની પુષ્ટિ કરો",

  // ---- Chats: channel list ----
  "chat.channels.default": "ડિફૉલ્ટ ચેનલ",
  "chat.channels.yours": "તમારી ચેનલ",
  "chat.channels.none": "હજી કોઈ ચેનલ નથી",
  "chat.channels.none_hint": "જોડાવા અથવા નવી બનાવવા માટે ઉપર {plus} પર ટૅપ કરો.",
  "chat.channels.none_desc":
    "હજી કોઈ ચેનલ નથી. જોડાવા અથવા નવી બનાવવા માટે હેડરમાંના ઉમેરો બટનનો ઉપયોગ કરો.",
  "chat.channels.show_fewer": "ઓછી ડિફૉલ્ટ ચેનલ બતાવો",
  "chat.channels.show_less": "ઓછું બતાવો",
  "chat.channels.info": "ચેનલની માહિતી",
  "chat.channels.pin": "ચેનલ પિન કરો",
  "chat.channels.unpin": "ચેનલ અનપિન કરો",
  "chat.channels.mute": "ચેનલ મ્યૂટ કરો",
  "chat.channels.unmute": "ચેનલ અનમ્યૂટ કરો",
  "chat.channels.leave": "ચેનલ છોડો",
  "chat.channels.leave_confirm": "છોડો",
  "chat.channels.clear_body":
    "{name} માંના બધા સંદેશા ડિલીટ કરીએ? આ પૂર્વવત્ કરી શકાતું નથી.",
  "chat.channels.leave_body":
    "{name} છોડીએ? તમને તેના સંદેશા મળવાનું બંધ થશે, અને તેનો ઇતિહાસ આ ડિવાઇસ પરથી દૂર થશે.",
  "chat.channels.more_options": "{name} માટે વધુ વિકલ્પો",
  "chat.channels.row_hint": "વધુ વિકલ્પો માટે બે વાર ટૅપ કરીને દબાવી રાખો",
  "chat.channels.teleported_tag": "{level}  ·  દૂરથી",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "ચેટ સાફ કરો",
  "chat.dm.remove_contact": "સંપર્ક દૂર કરો",
  "chat.dm.block": "આ વ્યક્તિને બ્લૉક કરો",
  "chat.dm.block_confirm": "બ્લૉક કરો",
  "chat.dm.delete": "ચેટ ડિલીટ કરો",
  "chat.dm.delete_body":
    "આનાથી વાતચીત તમારી સૂચિમાંથી દૂર થાય છે અને તેના સંદેશા ડિલીટ થાય છે. સંપર્ક રહે છે, અને તેમના તરફથી નવો સંદેશ આવે તો નવી ચેટ શરૂ થાય છે.",
  "chat.dm.in_range": "રેન્જમાં",
  "chat.dm.row_hint": "વધુ વિકલ્પો માટે બે વાર ટૅપ કરીને દબાવી રાખો",
  "chat.dm.none": "કોઈ સીધા સંદેશા નથી",
  "chat.dm.none_desc":
    "એન્ક્રિપ્ટેડ સીધો સંદેશ શરૂ કરવા માટે “મેશ” ટૅબ પર જાઓ અને કોઈ વ્યક્તિ પર ટૅપ કરો.",
  "chat.dm.contact_info": "સંપર્કની માહિતી",
  "chat.group.info": "ગ્રુપની માહિતી",
  "chat.dm.pin": "ચેટ પિન કરો",
  "chat.dm.unpin": "ચેટ અનપિન કરો",
  "chat.dm.mute": "ચેટ મ્યૂટ કરો",
  "chat.dm.unmute": "ચેટ અનમ્યૂટ કરો",
  "chat.dm.clear_body":
    "{name} સાથેના બધા સંદેશા ડિલીટ કરીએ? આ પૂર્વવત્ કરી શકાતું નથી.",
  "chat.dm.remove_contact_body":
    "{name} ને દૂર કરીએ? આનાથી વાતચીત ડિલીટ થાય છે અને સંપર્ક ભૂલી જવાય છે. તેઓ ફરી સંદેશ મોકલે તો હજી પણ તમારો સંપર્ક કરી શકે છે.",
  "chat.dm.block_body":
    "{name} ને બ્લૉક કરીએ? તેઓ નજીકમાં હોય તો પણ તમે તેમને “મેશ” ટૅબ પર જોશો નહીં કે તેમના તરફથી સંદેશા મેળવશો નહીં.",
  "chat.dm.more_options": "{name} માટે વધુ વિકલ્પો",
  "chat.dm.remove_contact_short": "સંપર્ક દૂર કરો",
  "chat.dm.block_short": "સંપર્ક બ્લૉક કરો",
  "chat.dm.signing_key_refused":
    "કોઈએ {name} માટે જુદી કી રજૂ કરી, અને Airhop એ તેને નકારી. આ ચેટ પહેલેથી જે કી હતી તે જ રાખે છે.",
  "chat.dm.delete_short": "ચેટ ડિલીટ કરો",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "સંદેશા સાફ કરો",
  "chat.clear_confirm": "સાફ કરો",
  "chat.group_badge": "ગ્રુપ",
  "chat.more": "વધુ",
  "chat.no_messages": "હજી કોઈ સંદેશ નથી",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "ડ્રાફ્ટ: {draft}",
  "chat.presence.nearby_none": "નજીકમાં કોઈ નથી",
  "chat.presence.active_none": "કોઈ સક્રિય નથી",
  "chat.you": "તમે",
  "chat.a11y.channel": "ચેનલ {name}",
  "chat.a11y.group": "ગ્રુપ {name}",
  "chat.a11y.muted": "મ્યૂટ કરેલ",
  "chat.a11y.pinned": "પિન કરેલ",
  "chat.pin_limit": "તમે વધુમાં વધુ {max} ચેટ પિન કરી શકો છો",
  "chat.pin_limit_body": "જગ્યા કરવા માટે એક ચેટ અનપિન કરો.",

  // ---- Chats: start something new ----
  "chat.new.title": "કંઈક નવું શરૂ કરો",
  "chat.new.channel": "ખાનગી ચેનલ બનાવો",
  "chat.new.channel_label": "ખાનગી ચેનલ",
  "chat.new.channel_desc":
    "એવો રૂમ જેમાં લિંક ધરાવતું કોઈપણ જોડાઈ શકે. નવો બનાવો, અથવા તમને મળેલી લિંકથી જોડાઓ.",
  "chat.new.group": "ખાનગી ગ્રુપ બનાવો",
  "chat.new.group_label": "ખાનગી ગ્રુપ",
  "chat.new.group_desc":
    "ચોક્કસ લોકો પસંદ કરો. વધુમાં વધુ 64. બ્લૂટૂથ પર, અને ઇન્ટરનેટ ચાલુ હોય ત્યારે તેના પર પણ.",
  "chat.new.place": "geohash થી કોઈ સ્થળે જાઓ",
  "chat.new.place_label": "કોઈ સ્થળે જાઓ",
  "chat.new.place_desc": "કોઈપણ જગ્યાની સ્થળ ચેનલ તેના geohash થી ખોલો.",
  "chat.new.reach": "પહોંચ",
  "chat.new.reach_internet": "બ્લૂટૂથ અને ઇન્ટરનેટ પર સભ્યો સુધી પહોંચે છે.",
  "chat.new.reach_mesh": "બ્લૂટૂથ રેન્જમાં કામ કરે છે, ઇન્ટરનેટ પર નહીં.",
  "chat.new.reach_internet_desc":
    "ઇન્ટરનેટ પર પણ સભ્યો સુધી પહોંચે છે. રિલે જોઈ શકે છે કે ચેનલ સક્રિય છે, પણ તેના સંદેશા કે તેમાં કોણ છે તે ક્યારેય નહીં.",
  "chat.new.reach_mesh_desc":
    "સ્થાનિક મેશ પર જ રહે છે. સૌથી ખાનગી, કશું બ્લૂટૂથ રેન્જની બહાર જતું નથી.",
  "chat.new.join_link": "આમંત્રણ લિંકથી ખાનગી ચેનલમાં જોડાઓ",
  "chat.new.back_to_chooser": "પસંદગી પર પાછા જાઓ",
  "chat.new.create_channel": "ચેનલ બનાવો",
  "chat.new.name_required": "પહેલાં ચેનલનું નામ દાખલ કરો",
  "chat.new.name_taken": "આ નામ પહેલેથી લેવાયેલું છે",
  "chat.new.create": "બનાવો",
  "chat.new.e2ee": "એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ. માત્ર સભ્યો જ સંદેશા વાંચી શકે છે.",
  "chat.new.invite_only":
    "માત્ર આમંત્રણથી. તમે જેની સાથે લિંક શેર કરો તે કોઈપણ જોડાઈ શકે છે. તે બીજા બધાથી છુપી રહે છે, નજીકના લોકોથી પણ.",
  "chat.new.name_exists": "આ નામની ચેનલ પહેલેથી અસ્તિત્વમાં છે.",
  "chat.new.reach_bluetooth_chip": "માત્ર બ્લૂટૂથ",
  "chat.new.reach_internet_chip": "બ્લૂટૂથ + ઇન્ટરનેટ",
  "chat.new.have_link": "આમંત્રણ લિંકથી જોડાઓ",

  // ---- Chats: join by link ----
  "chat.join.title": "લિંકથી જોડાઓ",
  "chat.join.not_airhop": "આ Airhop લિંક નથી.",
  "chat.join.reach_internet": "બ્લૂટૂથ અને ઇન્ટરનેટ પર સભ્યો સુધી પહોંચે છે.",
  "chat.join.reach_mesh": "બ્લૂટૂથ રેન્જમાં જ રહે છે.",
  "chat.join.contact_card": "સંપર્ક કોડ. તેમને તમારા સંપર્કોમાં ઉમેરે છે અને ચેટ ખોલે છે.",
  "chat.join.unverified": "આ લિંક ચકાસી શકાઈ નહીં",
  "chat.join.unverified_body":
    "સંપર્ક કોડ તેની પોતાની કી સાથે મેળ ખાતો નથી, તેથી તે ઉમેરાયો નથી. તેમને નવો કોડ મોકલવા કહો.",
  "chat.join.paste": "ક્લિપબોર્ડમાંથી પેસ્ટ કરો",
  "chat.join.join": "જોડાઓ",
  "chat.join.public_channel": "જાહેર ચેનલ {name}. નજીકમાં કોઈપણ તેને વાંચી શકે છે.",
  "chat.join.private_channel": "ખાનગી ચેનલ {name}. {reach}",
  "chat.join.dm_with": "{name} સાથે સીધો સંદેશ.",
  "chat.join.joined_as": "{name} તરીકે જોડાયા",
  "chat.join.name_clash_body":
    "તમે પહેલેથી {name} નામની બીજી ચેનલમાં છો. ચેનલનાં નામ માત્ર લેબલ છે, તેથી આ આમંત્રણે તેની પોતાની ચેનલ ખોલી અને તમે જેમાં હતા તે એમ ને એમ છે.",
  "chat.join.paste_hint":
    "Airhop લિંક airhop:// થી શરૂ થાય છે. અહીં એક પેસ્ટ કરો, અથવા ટૅપ કરેલી લિંકે ભરેલી લિંક તપાસો.",
  "chat.join.key_note":
    "ખાનગી ચેનલનું આમંત્રણ કી સાથે આવે છે, તેથી તરત જોડાઈ શકાય છે અને બીજા કોઈને કશું પૂછવામાં આવતું નથી.",
  "chat.join.offline_note":
    "ઑફલાઇન કામ કરે છે. લિંક આ ડિવાઇસ પર જ વંચાય છે, અને ચેનલ તેના બનાવનારે ગોઠવી હોય તે રીતે પહોંચે છે.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "આ ખાનું ખોલી શકાયું નહીં. થોડી વારમાં ફરી પ્રયાસ કરો.",
  "chat.jump.title": "કોઈ સ્થળે જાઓ",
  "chat.jump.globe": "ગ્લોબ પર પસંદ કરો",
  "chat.jump.globe_note": "ગ્લોબ ફેરવીને કોઈપણ સ્થળે જાઓ. ઑફલાઇન કામ કરે છે.",
  "chat.jump.saved": "સાચવેલાં સ્થળો",
  "chat.jump.nearby": "નજીકમાં",
  "chat.jump.anywhere": "કોઈપણ જગ્યાની જાહેર સ્થળ ચેનલ ખોલો, તમે ત્યાં ન હો તો પણ.",
  "chat.jump.geohash_note":
    "તેનો geohash દાખલ કરો. જેમનું લોકેશન તે ખાનામાં આવે છે તે બધા ચેનલ શેર કરે છે.",
  "chat.jump.teleport_note":
    "તમે નજીક નહીં, દૂરથી જોડાયેલા દેખાઓ છો. તે માત્ર ઇન્ટરનેટ પર પહોંચે છે.",
  "chat.jump.level_cell": "{level} ખાનું",
  "chat.jump.already_here": "તમે પહેલેથી અહીં છો. “જાઓ” તમારી {name} ચેનલ ખોલે છે.",
  "chat.jump.dir.n": "ઉ",
  "chat.jump.dir.ne": "ઉપૂ",
  "chat.jump.dir.e": "પૂ",
  "chat.jump.dir.se": "દપૂ",
  "chat.jump.dir.s": "દ",
  "chat.jump.dir.sw": "દપ",
  "chat.jump.dir.w": "પ",
  "chat.jump.dir.nw": "ઉપ",
  "chat.jump.open_n": "ઉત્તર તરફનું ખાનું ખોલો",
  "chat.jump.open_ne": "ઈશાન તરફનું ખાનું ખોલો",
  "chat.jump.open_e": "પૂર્વ તરફનું ખાનું ખોલો",
  "chat.jump.open_se": "અગ્નિ તરફનું ખાનું ખોલો",
  "chat.jump.open_s": "દક્ષિણ તરફનું ખાનું ખોલો",
  "chat.jump.open_sw": "નૈઋત્ય તરફનું ખાનું ખોલો",
  "chat.jump.open_w": "પશ્ચિમ તરફનું ખાનું ખોલો",
  "chat.jump.open_nw": "વાયવ્ય તરફનું ખાનું ખોલો",
  "chat.jump.open_place": "{name} ખોલો",
  "chat.jump.remove_place": "સાચવેલાં સ્થળોમાંથી {name} દૂર કરો",
  "chat.jump.go": "જાઓ",
  "chat.jump.how":
    "geohash શોધવા માટે: સ્થળ ચેનલ ખોલો > તેના નામ પર ટૅપ કરો > ત્યાંથી કૉપિ કરો.",

  // ---- Chats: globe picker ----
  "chat.globe.hint": "ફેરવવા ખેંચો · ઝૂમ કરવા પિંચ કરો · ફોકસ કરવા ટૅપ કરો",
  "chat.globe.zoom_in": "ખાનું પસંદ કરવા ઝૂમ ઇન કરો",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "{cell} પર જાઓ",
  "chat.globe.larger": "મોટું ખાનું",
  "chat.globe.smaller": "નાનું ખાનું",
  "chat.globe.label": "ગ્લોબ, {cell} પર કેન્દ્રિત",
  "chat.globe.adjust": "ખાનાનું કદ બદલવા ઉપર અથવા નીચે સ્વાઇપ કરો",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "દરેક સભ્ય સુધી પહોંચી શકાયું નહીં. તેઓ નજીક હોય ત્યારે ફરી પ્રયાસ કરો.",
  "chat.group.you_were_added": "તમને {name} માં ઉમેરવામાં આવ્યા.",
  "chat.timer.you_set_1": "તમે અદૃશ્ય થતા સંદેશા 1 દિવસ પર સેટ કર્યા",
  "chat.timer.you_set_7": "તમે અદૃશ્ય થતા સંદેશા 7 દિવસ પર સેટ કર્યા",
  "chat.timer.you_set_30": "તમે અદૃશ્ય થતા સંદેશા 30 દિવસ પર સેટ કર્યા",
  "chat.timer.you_off": "તમે અદૃશ્ય થતા સંદેશા બંધ કર્યા",
  "chat.timer.you_set_local_1": "તમે આ ફોન પર અદૃશ્ય થતા સંદેશા 1 દિવસ પર સેટ કર્યા",
  "chat.timer.you_set_local_7": "તમે આ ફોન પર અદૃશ્ય થતા સંદેશા 7 દિવસ પર સેટ કર્યા",
  "chat.timer.you_set_local_30": "તમે આ ફોન પર અદૃશ્ય થતા સંદેશા 30 દિવસ પર સેટ કર્યા",
  "chat.timer.you_off_local": "તમે આ ફોન પર અદૃશ્ય થતા સંદેશા બંધ કર્યા",
  "chat.timer.peer_set_1": "{name} એ અદૃશ્ય થતા સંદેશા 1 દિવસ પર સેટ કર્યા",
  "chat.timer.peer_set_7": "{name} એ અદૃશ્ય થતા સંદેશા 7 દિવસ પર સેટ કર્યા",
  "chat.timer.peer_set_30": "{name} એ અદૃશ્ય થતા સંદેશા 30 દિવસ પર સેટ કર્યા",
  "chat.timer.peer_off": "{name} એ અદૃશ્ય થતા સંદેશા બંધ કર્યા",
  "chat.timer.sheet_shared":
    "હવેથી મોકલાતા સંદેશા માટે, બંને ફોન પર. દરેક સંદેશ મોકલનારના ફોન પર મોકલાય ત્યારથી, અને બીજા ફોન પર પહેલી વાર વંચાય ત્યારથી ગણાવા લાગે છે. સ્ક્રીનશૉટ રોકી શકાતા નથી.",
  "chat.timer.sheet_pending":
    "આ ફોન પર સેટ થયું. તમે આગલી વાર કનેક્ટ થશો ત્યારે તે {name} સુધી પહોંચશે, પછી બંને ફોન પર લાગુ થશે.",
  "chat.timer.sheet_bitchat":
    "માત્ર આ ફોન પર. {name} ની ઍપ શેર કરેલા ટાઇમરને સપોર્ટ કરતી નથી.",
  "chat.timer.sheet_local":
    "હમણાં માત્ર આ ફોન પર. જો {name} ની ઍપ શેર કરેલા ટાઇમરને સપોર્ટ કરતી હોય, તો તમે આગલી વાર કનેક્ટ થશો ત્યારે તે તેમના સુધી પહોંચશે.",
  "chat.group.invited": "તમને {name} માં આમંત્રિત કરાયા છે.",
  "chat.group.invited_you": "તમને {name} માં આમંત્રિત કર્યા",
  "chat.group.decline": "નકારો",
  "chat.group.decline_title": "{name} નું આમંત્રણ નકારીએ?",
  "chat.group.decline_body":
    "{name} તમારા સંપર્કોમાં નથી. તેમને બ્લૉક પણ કરો, તો તમને તેમના તરફથી ફરી આમંત્રણ કે સંદેશા નહીં મળે.",
  "chat.group.decline_block": "નકારો અને બ્લૉક કરો",
  "chat.group.you_were_removed":
    "તમને {name} માંથી દૂર કરવામાં આવ્યા. તમે હવે અહીં સંદેશા વાંચી કે મોકલી શકતા નથી.",
  "chat.group.removed_you": "તમને {name} માંથી દૂર કર્યા",
  "chat.group.add_failed": "તેમને ઉમેરી શકાયા નહીં",
  "chat.group.add_failed_body":
    "કશું બદલાયું નથી. કાં તો તેઓ હમણાં પહોંચમાં નથી, ગ્રુપ 64 સભ્યોથી ભરાઈ ગયું છે, અથવા તમે તેના બનાવનાર નથી.",
  "chat.group.remove_failed": "તેમને દૂર કરી શકાયા નહીં",
  "chat.group.remove_failed_body":
    "કશું બદલાયું નથી. ગ્રુપ બનાવનાર વ્યક્તિ જ તેમાં કોણ છે તે બદલી શકે છે.",
  "chat.group.leave_creator_body":
    "{name} છોડીએ? આ ગ્રુપ તમે બનાવ્યું છે, અને ફક્ત તેના બનાવનાર જ સભ્યો ઉમેરી કે દૂર કરી શકે છે, તેથી તમે છોડ્યા પછી કોઈ તે કરી શકશે નહીં. તેનો ઇતિહાસ આ ડિવાઇસ પરથી દૂર થશે.",
  "chat.group.e2ee": "એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ. માત્ર સભ્યો જ સંદેશા વાંચી શકે છે.",
  "chat.group.cap":
    "વધુમાં વધુ 64 લોકો, તમે પસંદ કરેલા. કોઈ આમંત્રણ લિંક નથી, તેથી લિંક ફોરવર્ડ થવાથી કોઈ જોડાઈ શકતું નથી.",
  "chat.group.reach":
    "બ્લૂટૂથ રેન્જમાંના સભ્યોને સંદેશા સીધા મળે છે. બાકીનાને ઇન્ટરનેટ ચાલુ હોય ત્યારે તેના પર, અથવા તેઓ ફરી રેન્જમાં આવે ત્યારે મળે છે.",
  "chat.group.members_label": "સભ્યો",
  "chat.group.none_in_range":
    "રેન્જમાં કોઈ નથી. તમે ગ્રુપ બનાવો ત્યારે સભ્યો નજીકમાં હોવા જોઈએ.",
  "chat.group.create_title": "ગ્રુપ બનાવો",
  "chat.group.name_placeholder": "ગ્રુપનું નામ",
  "chat.group.create": "બનાવો",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "સ્થાનિક મેશ · માત્ર બ્લૂટૂથ",
  "chat.scope.mesh_desc":
    "બ્લૂટૂથ રેન્જમાંના (આશરે 10 થી 100 મીટર) ડિવાઇસ સુધી પહોંચે છે. ઇન્ટરનેટની જરૂર નથી. સ્થાનિક સંકલન માટે યોગ્ય.",
  "chat.scope.block": "શેરી · ~100m",
  "chat.scope.block_desc":
    "શેરી જેટલો વ્યાપ. સંદેશા ઇન્ટરનેટ પર બ્રિજ થાય છે, જેથી બ્લૂટૂથ રેન્જની બહાર પણ નજીકમાં રહેલા લોકો ભાગ લઈ શકે.",
  "chat.scope.neighborhood": "પડોશ · ~1km",
  "chat.scope.neighborhood_desc":
    "પડોશ જેટલો વ્યાપ. રિલેની મદદથી, જેથી સીધી બ્લૂટૂથ લિંક વિના પણ આખા વિસ્તારના લોકો સુધી પહોંચી શકાય.",
  "chat.scope.city": "શહેર · ~10km",
  "chat.scope.city_desc":
    "આખા શહેરની ચેનલ. આખા મહાનગર વિસ્તારના લોકો સુધી પહોંચવા સ્થાન આધારિત ઇન્ટરનેટ રિલેનો ઉપયોગ કરે છે.",
  "chat.scope.province": "પ્રાંત અથવા રાજ્ય · ~100km",
  "chat.scope.province_desc":
    "પ્રાંત અથવા રાજ્ય જેટલો વ્યાપ. સેંકડો કિલોમીટર સુધીની પ્રાદેશિક પહોંચ માટે ઇન્ટરનેટ પર બ્રિજ થાય છે.",
  "chat.scope.country": "દેશ અથવા પ્રદેશ · ~1000km",
  "chat.scope.country_desc":
    "આખા દેશ જેટલો વ્યાપ. પ્રદેશનો કોઈપણ Airhop અથવા bitchat વપરાશકર્તા જોડાઈ શકે છે અને સંદેશા વાંચી શકે છે.",
  "chat.transport.bluetooth": "માત્ર બ્લૂટૂથ",
  "chat.transport.both": "બ્લૂટૂથ + ઇન્ટરનેટ",
  "chat.transport.internet": "માત્ર ઇન્ટરનેટ",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "આદેશ /{cmd}: {hint}",
  "chat.cmd.hug_hint": "પ્રેમભર્યું આલિંગન મોકલો",
  "chat.cmd.slap_hint": "મોટી ટ્રાઉટ માછલીથી થપ્પડ મારો",
  "chat.cmd.emote_needs_target": "કોને, તે કહો, જેમ કે /{command} @નામ",
  "chat.status.sending": "મોકલાઈ રહ્યું છે…",
  "chat.status.undo_send": "મોકલવાનું પૂર્વવત્ કરો",
  "chat.status.undo": "પૂર્વવત્ કરો",
  "chat.status.sent": "મોકલેલ",
  "chat.status.received": "પ્રાપ્ત થયેલ",
  "chat.status.failed": "નિષ્ફળ",
  "chat.status.canceled": "રદ કરેલ",
  "chat.status.waiting": "રાહ જોવાય છે",
  "chat.status.sending_short": "મોકલાય છે",
  "chat.status.receiving": "આવી રહ્યું છે",
  "chat.thread.not_available": "અહીં ઉપલબ્ધ નથી",
  "chat.thread.relay_no_media":
    "રેડિયો નોડ સંદેશા પહોંચાડે છે પણ કોઈ જોડાણ કે વૉઇસ નોટ ખોલતો નથી.",
  "chat.thread.private_channel": "ખાનગી ચેનલ",
  "chat.thread.location_channel": "સ્થળ ચેનલ",
  "chat.thread.public_channel": "જાહેર ચેનલ",
  "chat.thread.notices": "આ ચેનલની નોટિસ",
  "chat.thread.invite": "આ ચેનલમાં કોઈને આમંત્રિત કરો",
  "chat.thread.location_off": "લોકેશન બંધ · માત્ર નજીકના લોકો સુધી પહોંચે છે",
  "chat.thread.not_in_range": "નજીક નથી. ઇન્ટરનેટ પર પહોંચાડાય છે.",
  "chat.thread.not_nearby":
    "નજીક નથી. તેઓ ફરી રેન્જમાં કે ઑનલાઇન આવશે ત્યારે પહોંચાડાશે.",
  "chat.thread.no_keys":
    "તેમને સંદેશ મોકલવા માટે તમારે બ્લૂટૂથ રેન્જમાં હોવું પડશે, અથવા તેમનો કોડ સ્કૅન કરવો પડશે.",
  "chat.geo.card_received":
    "{name} એ પોતાનો સંપર્ક શેર કર્યો. તમારામાંથી કોઈ પણ સ્થળ બદલે પછી પણ વાત ચાલુ રાખવા, તમારો સંપર્ક પણ શેર કરો.",
  "chat.geo.exchange_complete":
    "સંપર્કોની આપ-લે થઈ. હવે તમે ગમે ત્યાંથી એકબીજા સુધી પહોંચી શકો છો.",
  "chat.geo.keep_person": "આ વ્યક્તિને રાખો",
  "chat.geo.keep_person_desc":
    "તમારો સંપર્ક શેર કરો, જેથી તમારામાંથી કોઈ પણ સ્થળ બદલે પછી પણ વાત ચાલુ રહે. તેમને તમારી કાયમી ઓળખ જાણવા મળશે.",
  "chat.geo.card_sent": "શેર કર્યો · તેમના સંપર્કની રાહ",
  "chat.thread.left_cell":
    "તમે આ વિસ્તાર છોડી દીધો છે, તેથી તેઓ અહીં તમારા સુધી પહોંચી શકતા નથી. ગમે ત્યાં વાત ચાલુ રાખવા સંપર્કોની આપ-લે કરો.",
  "chat.thread.no_route":
    "હમણાં તેમના સુધી પહોંચી શકાતું નથી. માર્ગ ઉપલબ્ધ થશે ત્યારે સંદેશ મોકલાશે.",
  "chat.thread.empty": "હજી કોઈ સંદેશ નથી",
  "chat.thread.empty_desc": "એન્ક્રિપ્ટેડ વાતચીત શરૂ કરો.",
  "chat.thread.jump_latest": "નવીનતમ સંદેશ પર જાઓ",
  "chat.thread.nostr_key": "Nostr સાર્વજનિક કી",
  "chat.thread.in_range": "રેન્જમાં",
  "chat.thread.message": "સંદેશ",
  "chat.thread.message_placeholder": "સંદેશ…",
  "chat.thread.length_full": "સંદેશ ભરાઈ ગયો છે",
  "chat.thread.waiting_for": "{name} પાછા આવે તેની રાહ · {percent}",
  "chat.transfer.progress": "{total} માંથી {done}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} બાકી",
  "chat.transfer.title": "{name} {status}",
  "chat.transfer.title_peer": "{name} {status} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "વ્યક્તિ",
  "chat.thread.cancel_transfer": "{name} રદ કરો",
  "chat.thread.hide_transfer": "પ્રગતિ છુપાવો",
  "chat.thread.hide_transfer_hint": "ફાઇલ તો પણ આવશે",
  "chat.thread.bridged": "બ્રિજ થયેલ",
  "chat.thread.invite_body":
    "Airhop પર {channel} માં મારી સાથે જોડાઓ — ઇન્ટરનેટ વિના પણ ચાલતું, ખાનગી મેશ મેસેજિંગ.",
  "chat.thread.view_info": "{name} ની માહિતી જુઓ",
  "chat.board.urgent_one": "{author} તરફથી તાત્કાલિક નોટિસ · {content}",
  "chat.board.urgent_one_anon": "તાત્કાલિક નોટિસ · {content}",
  "chat.thread.say_something": "{channel} માં કંઈક કહો.",
  "chat.thread.unconfirmed_since": "{date} થી કોઈ ડિલિવરીની પુષ્ટિ થઈ નથી",
  "chat.thread.no_reach": "નજીકમાં કોઈ નથી · હજી કોઈને આ મળ્યું નથી",
  "chat.thread.channel_needs_internet":
    "ઇન્ટરનેટ બંધ · આ ચેનલ માત્ર બ્લૂટૂથ રેન્જમાંના લોકો સુધી પહોંચે છે",
  "chat.thread.cell_needs_internet":
    "ઇન્ટરનેટ બંધ · આ ખાના સુધી માત્ર ઇન્ટરનેટ પર પહોંચી શકાય છે",
  "chat.thread.geo_dm_needs_internet":
    "ઇન્ટરનેટ બંધ · આ વાતચીત માત્ર ઇન્ટરનેટ પર પહોંચાડાય છે",
  "chat.thread.via_gateway":
    "ઇન્ટરનેટ બંધ · નજીકનું એક ડિવાઇસ તમારા માટે આને ઑનલાઇન પહોંચાડે છે",
  "chat.thread.group_queued":
    "આ ગ્રુપમાંથી હજી કોઈ નજીકમાં નથી. તેઓ નજીક આવશે ત્યારે તેમના સુધી પહોંચશે.",
  "chat.thread.no_group_key": "તમે હવે આ ગ્રુપમાં નથી, તેથી આ મોકલી શકાતું નથી",
  "chat.thread.no_reach_offline":
    "ઇન્ટરનેટ બંધ અને નજીકમાં કોઈ નથી · હજી કોઈને આ મળ્યું નથી",
  "chat.thread.mention": "{name} નો ઉલ્લેખ કરો",
  "chat.thread.someone_talking": "{hold}. {name} બોલી રહ્યા છે.",
  "chat.thread.attach_note":
    "વીડિયો અને ફાઇલો માત્ર બ્લૂટૂથ રેન્જમાં જ મોકલાય છે. તમે ઑનલાઇન હો ત્યારે ફોટા અને વૉઇસ નોટ ઇન્ટરનેટ પરના સંપર્કો સુધી પણ પહોંચે છે.",
  "chat.thread.media_securing":
    "પહેલાં તેમની સાથે એન્ક્રિપ્શન ગોઠવાઈ રહ્યું છે. થોડી વારમાં ફરી પ્રયાસ કરો.",
  "chat.thread.media_unsupported":
    "તેમની ઍપ એન્ક્રિપ્ટેડ ફોટા કે વૉઇસ નોટ પ્રાપ્ત કરી શકતી નથી, તેથી આ મોકલાયું નથી.",
  "chat.thread.media_tor":
    "Tor ચાલુ હોય ત્યારે ફોટા અને વૉઇસ નોટ ઇન્ટરનેટ પર જઈ શકતા નથી.",
  "chat.thread.message_peer": "{name} ને સંદેશ મોકલો",
  "chat.thread.send": "સંદેશ મોકલો",
  "chat.thread.group": "ગ્રુપ",
  "chat.bridge.nearby_only": "માત્ર નજીકમાં: આ સંદેશને મેશ બ્રિજથી દૂર રાખો",
  "chat.bridge.nearby_label": "માત્ર નજીકમાં · બ્લૂટૂથ પર જ રહે છે",
  "chat.bridge.bridging_label":
    "નજીકના વિસ્તારો સુધી બ્રિજ થાય છે · માત્ર નજીક માટે ટૅપ કરો",
  "chat.screenshot.you_took": "તમે સ્ક્રીનશૉટ લીધો",
  "chat.screenshot.you_took_private": "તમે સ્ક્રીનશૉટ લીધો · કોઈને જણાવાયું નથી",
  "chat.screenshot.peer_took": "{name} એ સ્ક્રીનશૉટ લીધો",
  "chat.screenshot.notified_dm":
    "{name} ને જણાવાયું કે તમે આ વાતચીતનો સ્ક્રીનશૉટ લીધો.",
  "chat.screenshot.notified": "આ ચેનલમાંના દરેકને જણાવાયું કે તમે સ્ક્રીનશૉટ લીધો.",
  "chat.screenshot.not_notified":
    "કોઈને જણાવાયું નથી. આ ચેનલ જાહેર છે, તેથી સ્ક્રીનશૉટની જાહેરાત કરવાથી તમે અહીં હતા તેની નોંધ થઈ જાય.",
  "chat.thread.error": "ભૂલ",
  "chat.thread.go_back": "પાછા જાઓ",
  "chat.bubble.via_bridge": "મેશ બ્રિજ દ્વારા",
  "chat.bubble.view_profile": "{name} ની પ્રોફાઇલ જુઓ",
  "chat.bubble.forwarded": "ફોરવર્ડ કરેલ",
  "chat.bubble.attachment": "જોડાણ",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "વધુ વિકલ્પો માટે બે વાર ટૅપ કરીને દબાવી રાખો",
  "chat.bubble.more_options": "વધુ વિકલ્પો",
  "chat.bubble.open_link": "{link} ખોલો",
  "chat.bubble.link_confirm_body":
    "Airhop ની બહાર, તમારા બ્રાઉઝરમાં ખુલે છે. સાઇટ તમારું IP સરનામું જોઈ શકે છે.",
  "chat.bubble.link_confirm_open": "ખોલો",
  "chat.bubble.status_delivered": "પહોંચાડેલ",
  "chat.bubble.status_read": "વાંચેલ",
  "chat.bubble.failed_retry": "મોકલી શકાયું નહીં. ફરી પ્રયાસ કરવા ટૅપ કરો.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "સંદેશની માહિતી",
  "chat.info.delivered_to": "{name} ને પહોંચાડેલ",
  "chat.info.read_by": "{name} દ્વારા વાંચેલ",
  "chat.info.group_reach_desc": "હમણાં પહોંચમાં છે, ડિલિવરીની પુષ્ટિ નથી",
  "chat.info.group_alone": "બીજા કોઈ સભ્ય નથી",
  "chat.info.today_at": "આજે {time}",
  "chat.info.sending": "મોકલાઈ રહ્યું છે…",
  "chat.info.failed": "મોકલી શકાયું નહીં",
  "chat.info.courier": "મિત્ર દ્વારા પહોંચાડાય છે",
  "chat.info.courier_desc": "શક્ય હોય ત્યારે પહોંચાડવા મેશને સોંપાયો, ખાતરી નથી",
  "chat.info.sent": "મોકલેલ",
  "chat.info.queued": "મોકલવાની રાહ",
  "chat.info.queued_desc": "તેમના સુધીનો માર્ગ મળે ત્યાં સુધી આ ફોન પર રાખેલ",
  "chat.info.waiting": "રાહ જોવાય છે…",
  "chat.info.reclaimed": "પાછું મેળવેલ",
  "chat.info.reclaimed_desc":
    "તમે આ ચુકવણી તમારા વૉલેટમાં પાછી લઈ લીધી, તેથી તે પહોંચાડાશે નહીં",
  "chat.action.info": "સંદેશની માહિતી",
  "chat.action.save_photos": "ફોટામાં સાચવો",
  "chat.action.save_copy": "કૉપિ સાચવો",
  "chat.action.forward": "ફોરવર્ડ કરો",
  "chat.action.select": "પસંદ કરો",
  "chat.select.cancel": "પસંદગી રદ કરો",
  "chat.action.reply": "જવાબ આપો",
  "chat.action.react": "{emoji} થી પ્રતિક્રિયા આપો",
  "chat.reply.replying_to": "{name} ને જવાબ",
  "chat.reply.cancel": "જવાબ રદ કરો",
  "chat.reply.a11y": "{name} ને જવાબમાં ({snippet}): {body}",
  "chat.reply.show_quoted": "ટાંકેલો સંદેશ બતાવો",
  "chat.reaction.chip": "{emoji} પ્રતિક્રિયા",
  "chat.preview.reaction": "{emoji} થી પ્રતિક્રિયા આપી",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "bitchat પરથી શેર કરેલ. Airhop તેને ખોલી શકતું નથી.",
  "chat.remote_media.tap_load": "લોડ કરવા ટૅપ કરો",
  "chat.remote_media.loading": "લોડ થઈ રહ્યું છે…",
  "chat.remote_media.failed": "લોડ થઈ શક્યું નહીં. ફરી પ્રયાસ કરવા ટૅપ કરો.",
  "chat.remote_media.internet_off": "ઇન્ટરનેટ બંધ છે",
  "chat.remote_media.tor_paused": "Tor ચાલુ હોવાથી થોભાવેલ",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "કૅમેરા",
  "chat.attach.camera_desc": "ફોટો કે વીડિયો લો",
  "chat.attach.camera_desc_photo": "ફોટો લો",
  "chat.attach.video": "વીડિયો રેકૉર્ડ કરો",
  "chat.attach.video_desc": "નાની ક્લિપ રેકૉર્ડ કરો",
  "chat.attach.library": "ફોટો ગૅલેરી",
  "chat.attach.library_desc": "તમારી ગૅલેરીમાંથી પસંદ કરો",
  "chat.attach.document": "દસ્તાવેજ",
  "chat.attach.document_desc": "કોઈપણ ફાઇલ કે PDF મોકલો",
  "chat.attach.voice": "વૉઇસ નોટ",
  "chat.attach.voice_desc": "વૉઇસ નોટ રેકૉર્ડ કરીને મોકલો",
  "chat.attach.ecash": "ecash મોકલો",
  "chat.attach.ecash_desc": "તમારા વૉલેટમાંથી Cashu sats મોકલો",
  "chat.attach.location": "લોકેશન",
  "chat.attach.location_desc": "તમે અત્યારે ક્યાં છો તે મોકલો",
  "chat.attach.live": "લાઇવ થાઓ",
  "chat.attach.live_desc": "નજીકના લોકોને તમારો કૅમેરા લાઇવ બતાવો",
  "chat.attach.title": "જોડો",
  "chat.attach.send_anyway": "તો પણ મોકલો",
  "chat.attach.bitchat_unopenable": "કદાચ તેઓ આ ખોલી ન શકે",
  "chat.attach.bitchat_unopenable_body":
    "{name} bitchat પર છે, જે ફોટા અને વૉઇસ નોટ બતાવે છે પણ બાકીનું બધું ન ખૂલી શકે તેવી ફાઇલ તરીકે બતાવે છે. તે પહોંચશે, બસ કદાચ તેઓ તેને જોઈ ન શકે.",
  "chat.attach.file": "ફાઇલ જોડો",
  "chat.attach.unavailable": "અહીં જોડાણ ઉપલબ્ધ નથી",
  "chat.attach.not_sent": "જોડાણ મોકલાયું નહીં",
  "chat.attach.empty_file": "આ ફાઇલ ખાલી છે, તેથી મોકલવા જેવું કશું નથી.",
  "chat.attach.read_failed": "આ ફાઇલ વાંચવામાં કંઈક ખોટું થયું. બીજી ફાઇલ અજમાવો.",
  "chat.attach.caption": "કૅપ્શન ઉમેરો…",
  "chat.attach.send": "જોડાણ મોકલો",
  "chat.attach.generic": "જોડાણ",
  "chat.video_prep.preparing": "વીડિયો તૈયાર થઈ રહ્યો છે",
  "chat.video_prep.retrying": "તેને નાનો કરાઈ રહ્યો છે",
  "chat.video_prep.waiting": "વીડિયો તૈયાર કરવાની રાહ",
  "chat.video_prep.cancel": "આ વીડિયો તૈયાર કરવાનું બંધ કરો",
  "chat.video_prep.too_large": "આ વીડિયોને મોકલી શકાય એટલો નાનો કરી શકાયો નહીં.",
  "chat.video_prep.unreadable": "આ વીડિયો ખોલી શકાયો નહીં. બીજો અજમાવો.",
  "chat.video_prep.failed": "આ વીડિયો તૈયાર કરવામાં કંઈક ખોટું થયું. ફરી પ્રયાસ કરો.",
  "chat.video_prep.interrupted":
    "વીડિયો તૈયાર થાય તે પહેલાં તમે Airhop છોડી દીધું. તેને ફરી મોકલવાનો પ્રયાસ કરો.",
  "chat.trim.play": "પ્રીવ્યૂ ચલાવો",
  "chat.trim.pause": "પ્રીવ્યૂ થોભાવો",
  "chat.trim.start": "ક્લિપની શરૂઆત",
  "chat.trim.end": "ક્લિપનો અંત",
  "chat.media.view_full": "ફોટો પૂર્ણ સ્ક્રીન પર જુઓ",
  "chat.media.gone_photo": "ફોટો આ ડિવાઇસ પર નથી",
  "chat.media.gone_video": "વીડિયો આ ડિવાઇસ પર નથી",
  "chat.media.gone_voice": "વૉઇસ નોટ આ ડિવાઇસ પર નથી",
  "chat.media.gone_file": "ફાઇલ આ ડિવાઇસ પર નથી",
  "chat.media.gone_note":
    "આ ફોન પરથી સાફ થયું, અથવા તમારા જૂના ફોનમાંથી ટ્રાન્સફર થયું નથી",
  "chat.media.ask_resend": "ફરી માગો",
  "chat.media.resend_draft": "શું તમે તે {kind} ફરી મોકલી શકશો?",
  "chat.media.kind_photo": "ફોટો",
  "chat.media.kind_video": "વીડિયો",
  "chat.media.kind_voice": "વૉઇસ નોટ",
  "chat.media.kind_file": "ફાઇલ",
  "chat.media.pause_voice": "વૉઇસ નોટ થોભાવો",
  "chat.media.play_voice": "વૉઇસ નોટ ચલાવો",
  "chat.media.pause_video": "વીડિયો થોભાવો",
  "chat.media.play_video": "વીડિયો ચલાવો",
  "chat.media.voice_back": "5 સેકન્ડ પાછળ",
  "chat.media.voice_forward": "5 સેકન્ડ આગળ",
  "chat.media.image": "છબી",
  "chat.media.tap_load_photo": "ફોટો લોડ કરવા ટૅપ કરો",
  "chat.media.tap_load_voice": "વૉઇસ નોટ લોડ કરવા ટૅપ કરો",
  "chat.media.open_document": "{name} ખોલો",
  "chat.media.document": "દસ્તાવેજ",
  "chat.media.tap_load_video": "વીડિયો લોડ કરવા ટૅપ કરો",
  "chat.media.video": "વીડિયો",
  "chat.media.photo": "ફોટો",
  "chat.media.close_photo": "ફોટો બંધ કરો",
  "chat.media.save_photo": "ફોટો તમારા ફોટામાં સાચવો",
  "chat.media.share_photo": "ફોટો શેર કરો",
  "chat.media.saved_videos": "તમારા વીડિયોમાં સાચવ્યો",
  "chat.media.saved_photos": "તમારા ફોટામાં સાચવ્યો",
  "chat.media.not_saved": "સાચવ્યું નહીં",
  "chat.media.cant_open": "ફાઇલ ખોલી શકાતી નથી",
  "chat.media.no_app":
    "આ ડિવાઇસમાં આ ફાઇલ ખોલવા કે શેર કરવા માટે કોઈ ઍપ ઉપલબ્ધ નથી.",
  "chat.media.open_failed":
    "ફાઇલ ખોલી શકાઈ નહીં. કદાચ તે અસ્થાયી ફાઇલોમાંથી સાફ થઈ ગઈ હોય.",
  "media.blocked.nostr_only":
    "તમે આ વ્યક્તિને માત્ર રિલે દ્વારા ઓળખો છો. માત્ર ટેક્સ્ટ ઉપલબ્ધ છે. ફોટા, ફાઇલો અને વૉઇસ નોટ માટે બ્લૂટૂથ જરૂરી છે.",
  "media.blocked.private_channel":
    "બ્રૉડકાસ્ટ જોડાણ પર સહી હોય છે પણ તે એન્ક્રિપ્ટેડ હોતું નથી, તેથી તેને ખાનગી ચેનલમાં મોકલવાથી તે ખુલ્લું રહે, જ્યારે અહીંનું ટેક્સ્ટ એન્ક્રિપ્ટેડ રહે છે.",
  "media.blocked.private_group":
    "બ્રૉડકાસ્ટ જોડાણ પર સહી હોય છે પણ તે એન્ક્રિપ્ટેડ હોતું નથી, તેથી તેને ખાનગી ગ્રુપમાં મોકલવાથી તે ખુલ્લું રહે, જ્યારે અહીંનું ટેક્સ્ટ એન્ક્રિપ્ટેડ રહે છે.",
  "media.blocked.group_voice":
    "લાઇવ અવાજ બ્લૂટૂથ રેન્જમાંના ગ્રુપ સભ્યો સુધી પહોંચે છે. આ ગ્રુપમાંથી હમણાં કોઈ રેન્જમાં નથી. ગ્રુપને વૉઇસ નોટ મોકલવા ઇન્ટરનેટ જરૂરી છે.",
  "media.blocked.group_voice_tor":
    "લાઇવ અવાજ બ્લૂટૂથ રેન્જમાંના ગ્રુપ સભ્યો સુધી પહોંચે છે. આ ગ્રુપમાંથી હમણાં કોઈ રેન્જમાં નથી. Tor ચાલુ હોય ત્યારે વૉઇસ નોટ ઇન્ટરનેટ પર જઈ શકતી નથી.",
  "media.blocked.group_voice_off":
    "ગ્રુપમાં વાત કરવા લાઇવ અવાજનો ઉપયોગ થાય છે, જે બંધ છે. બ્લૂટૂથ રેન્જમાંના સભ્યો સુધી પહોંચવા સેટિંગમાં તેને ચાલુ કરો.",
  "media.blocked.location_channel":
    "સ્થળ ચેનલ ઇન્ટરનેટ પર લોકો સુધી પહોંચે છે, અને ફોટા, ફાઇલો અને વૉઇસ નોટ બ્લૂટૂથ પર જાય છે, તેથી તે ક્યારેય પહોંચશે નહીં.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "લોકેશન શેર કર્યું",
  "chat.location.received_summary": "પોતાનું લોકેશન શેર કર્યું",
  "chat.location.title": "લોકેશન",
  "chat.location.away": "{direction} તરફ {distance}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "નકશામાં ખોલો",
  "chat.location.no_forward": "લોકેશન ફોરવર્ડ થતું નથી",
  "chat.location.no_forward_body":
    "લોકેશન એક વ્યક્તિને મોકલાય છે. બીજા કોઈને તે આપવું હોય તો તેના બદલે તમારું પોતાનું લોકેશન શેર કરો.",
  "chat.location.no_fix": "આ કેટલું દૂર છે તે જોવા લોકેશનની મંજૂરી આપો",
  "chat.location.send_title": "તમારું લોકેશન મોકલો",
  "chat.location.send_body":
    "{name} ને એક જ બિંદુ દેખાશે: તમે અત્યારે ક્યાં છો તે. તે સતત અપડેટ થતું નથી.",
  "chat.location.send": "લોકેશન મોકલો",
  "chat.location.finding": "તમારું લોકેશન શોધાઈ રહ્યું છે…",
  "chat.location.no_location": "તમારું લોકેશન મેળવી શકાયું નહીં",
  "chat.location.no_location_body":
    "લોકેશન ઍક્સેસની મંજૂરી આપો અને લોકેશન સેવાઓ ચાલુ છે તેની ખાતરી કરો, પછી ફરી પ્રયાસ કરો.",
  "chat.location.not_delivered": "તમારું લોકેશન મોકલી શકાયું નહીં",
  "chat.location.not_delivered_body":
    "લોકેશન તાજું હોય ત્યારે જ મોકલવાનો અર્થ છે, તેથી તેને પછી માટે રાખવામાં આવતું નથી. {name} પહોંચમાં હોય ત્યારે ફરી પ્રયાસ કરો.",
  "chat.location.direction.n": "ઉત્તર",
  "chat.location.direction.ne": "ઈશાન",
  "chat.location.direction.e": "પૂર્વ",
  "chat.location.direction.se": "અગ્નિ",
  "chat.location.direction.s": "દક્ષિણ",
  "chat.location.direction.sw": "નૈઋત્ય",
  "chat.location.direction.w": "પશ્ચિમ",
  "chat.location.direction.nw": "વાયવ્ય",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "ઘંટડી મોકલી",
  "chat.ring.received_summary": "તમારા માટે ઘંટડી વગાડી",
  "chat.ring.alert.title": "{sender} ઘંટડી વગાડે છે",
  "chat.ring.alert.body": "તમારા સંદેશા તપાસો",
  "chat.ring.alert.open": "ખોલો",
  "chat.ring.alert.snooze": "1 કલાક માટે સ્નૂઝ કરો",
  "chat.ring.sent_snoozed": "ઘંટડી મોકલી · સ્નૂઝ કરેલ",
  "chat.ring.sent_too_soon": "ઘંટડી મોકલી · બહુ જલદી",
  "chat.ring.sent_not_allowed": "ઘંટડી મોકલી · મંજૂરી નથી",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "અહીં વૉઇસ નોટ ઉપલબ્ધ નથી",
  "chat.voice.hold_live": "લાઇવ બોલવા દબાવી રાખો",
  "chat.voice.hold_record": "વૉઇસ નોટ રેકૉર્ડ કરવા દબાવી રાખો",
  "chat.voice.cancel_recording": "રેકૉર્ડિંગ રદ કરો",
  "chat.voice.slide_cancel": "રદ કરવા સ્લાઇડ કરો",
  "chat.voice.release_cancel": "રદ કરવા છોડો",
  "chat.voice.a11y_toggle": "બોલવાનું શરૂ કે બંધ કરવા બે વાર ટૅપ કરો.",
  "chat.voice.limit_reached": "બે મિનિટની મર્યાદા પૂરી, મોકલવા છોડો",
  "chat.voice.limit_sent": "બે મિનિટની મર્યાદા પૂરી, નોટ મોકલી",
  "chat.voice.stop_send": "રેકૉર્ડિંગ બંધ કરીને મોકલો",
  "chat.voice.not_recorded": "વૉઇસ નોટ રેકૉર્ડ થઈ નહીં",
  "chat.video_note.hold": "વીડિયો નોટ રેકૉર્ડ કરવા દબાવી રાખો",
  "chat.video_note.a11y_toggle": "રેકૉર્ડિંગ શરૂ કે બંધ કરવા બે વાર ટૅપ કરો.",
  "chat.video_note.not_recorded": "વીડિયો નોટ રેકૉર્ડ થઈ નહીં",
  "chat.video_note.limit_sent": "સમય પૂરો, વીડિયો નોટ મોકલી",
  "chat.video_note.a11y": "વીડિયો નોટ, અવાજ માટે બે વાર ટૅપ કરો",
  "chat.video_note.sound_on": "અવાજ ચાલુ કરો",
  "chat.video_note.sound_off": "અવાજ બંધ કરો",
  "chat.live_video.preview": "લાઇવ વીડિયો",
  "chat.live_video.badge": "લાઇવ",
  "chat.live_video.reconnecting": "ફરી કનેક્ટ થઈ રહ્યું છે…",
  "chat.live_video.a11y": "{name} લાઇવ છે. જોવા માટે બે વાર ટૅપ કરો.",
  "chat.live_video.live_from": "{name} લાઇવ છે",
  "chat.live_video.sound": "અવાજ",
  "chat.live_video.ended": "સ્ટ્રીમ સમાપ્ત",
  "chat.live_video.title": "લાઇવ વીડિયો",
  "chat.live_video.go_live": "લાઇવ થાઓ",
  "chat.live_video.end": "સમાપ્ત કરો",
  "chat.live_video.ending": "સમાપ્ત થાય છે…",
  "chat.live_video.end_title": "લાઇવ વીડિયો સમાપ્ત કરીએ?",
  "chat.live_video.end_body":
    "સમાપ્ત કરવાથી રેકૉર્ડિંગ આ ચેટમાં રહે છે. કાઢી નાખવાથી જોનારા બધાને તેને કાઢી નાખવાનું કહેવાય છે.",
  "chat.live_video.discard": "કાઢી નાખો",
  "chat.live_video.keep": "સ્ટ્રીમિંગ ચાલુ રાખો",
  "chat.live_video.audience_room": "બ્લૂટૂથ રેન્જમાંના બધા જોઈ શકે છે.",
  "chat.live_video.audience_dm": "માત્ર {name} જોઈ શકે છે.",
  "chat.live_video.nobody": "હમણાં જોવા માટે રેન્જમાં કોઈ નથી.",
  "chat.live_video.signal_good": "બરાબર ચાલે છે",
  "chat.live_video.signal_weak": "પાછળ પડે છે",
  "chat.live_video.signal_poor": "વીડિયો માટે બહુ ધીમું, માત્ર અવાજ મોકલાય છે",
  "chat.live_video.mic": "માઇક્રોફોન",
  "chat.live_video.no_sound": "અવાજ નથી",
  "chat.live_video.flip": "કૅમેરા બદલો",
  "chat.live_video.camera_lost": "કૅમેરા બંધ થઈ ગયો, તેથી સ્ટ્રીમ સમાપ્ત થયું",
  "chat.live_video.failed": "લાઇવ થઈ શકાયું નહીં",
  "chat.live_video.kept_here":
    "ફાઇલ તરીકે મોકલવા માટે બહુ લાંબું છે. જોનાર દરેક પાસે પોતાની કૉપિ રહે છે.",
  "chat.voice.lift_lock": "હાથ વિના રેકૉર્ડ કરવા ઉપર સ્લાઇડ કરો",
  "chat.voice.live_speaking": "{name} બોલે છે",
  "chat.voice.live_ended": "સમાપ્ત",
  "chat.voice.live_stopped": "લાઇવ અવાજ સમાપ્ત",
  "voice.unavailable": "લાઇવ અવાજ ઉપલબ્ધ નથી",
  "voice.recording_stopped": "રેકૉર્ડિંગ બંધ થયું",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "કૅમેરા ઍક્સેસ",
  "chat.perm.camera_purpose": "મોકલવા માટેનો ફોટો લેવા",
  "chat.perm.photo_label": "ફોટો ઍક્સેસ",
  "chat.perm.photo_purpose": "મોકલવા માટેનો ફોટો કે વીડિયો પસંદ કરવા",
  "chat.perm.photo_save_purpose": "આને તમારા ફોટામાં સાચવવા",
  "chat.perm.mic_label": "માઇક્રોફોન ઍક્સેસ",
  "chat.perm.mic_live_purpose": "નજીકના લોકો સાથે વાત કરવા",
  "chat.perm.mic_note_purpose": "વૉઇસ નોટ રેકૉર્ડ કરવા",
  "chat.perm.video_note_purpose": "વીડિયો નોટ રેકૉર્ડ કરવા",
  "chat.perm.live_video_purpose": "લાઇવ થવા",
  "chat.perm.recording_stopped": "રેકૉર્ડિંગ બંધ થયું",
  "chat.perm.record_failed":
    "રેકૉર્ડિંગ શરૂ કરી શકાયું નહીં. માઇક્રોફોનની પરવાનગી તપાસો.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "મેળવેલ",
  "chat.ecash.reclaimed": "પાછું મેળવેલ",
  "chat.ecash.locked": "બીજા કોઈ માટે લૉક કરેલ",
  "chat.ecash.claiming": "મેળવાઈ રહ્યું છે…",
  "chat.ecash.claim": "મેળવો",
  "chat.ecash.claim_amount": "{amount} {unit} મેળવો",
  "chat.ecash.already_claimed": "પહેલેથી મેળવેલ",
  "chat.ecash.already_claimed_body":
    "આ ટોકનમાંનું બધું પહેલેથી તમારા વૉલેટમાં છે, તેથી કશું ઉમેરાયું નથી.",

  // ---- Chats: channel info ----
  "chat.info.about": "વિશે",
  "chat.info.group_desc":
    "ખાનગી ગ્રુપ. બ્લૂટૂથ કે ઇન્ટરનેટ પર, માત્ર તેના સભ્યો જ તેને વાંચી શકે છે.",
  "chat.info.teleported_desc":
    "આ geohash ખાનાની જાહેર સ્થળ ચેનલ. ખાનામાંના Airhop કે bitchat પરના બધા તેને ઇન્ટરનેટ પર શેર કરે છે. તમે અહીં શારીરિક રીતે નહીં, દૂરથી જોડાયેલા છો.",
  "chat.info.custom_desc":
    "કસ્ટમ ચેનલ. નામ જાણનાર કોઈપણ, કોઈપણ Airhop કે bitchat ડિવાઇસ પરથી જોડાઈ શકે છે.",
  "chat.info.private_e2ee": "ખાનગી · એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ",
  "chat.info.public_plain": "જાહેર · એન્ક્રિપ્ટેડ નથી",
  "chat.info.teleport_privacy":
    "તમે દૂરથી જોડાયા હો તે સ્થળ. તે ઇન્ટરનેટ પર આ ખાનામાંના બધા સુધી પહોંચે છે, અને બ્લૂટૂથ રેન્જમાંના કોઈ સુધી નહીં.",
  "chat.info.location_off_privacy":
    "લોકેશન બંધ છે, તેથી આ ચેનલ માત્ર બ્લૂટૂથ પર નજીકના ડિવાઇસ સુધી પહોંચે છે. ઇન્ટરનેટ પર તેના વિસ્તારના ખાના સુધી પહોંચવા લોકેશન ચાલુ કરો.",
  "chat.info.invite_privacy":
    "તમે લિંક દ્વારા આમંત્રિત કરો તે લોકો જ તેને વાંચી શકે છે. તે બીજા બધાથી છુપી રહે છે, નજીકના લોકોથી પણ.",
  "chat.info.public_privacy":
    "જોડાનાર કોઈપણ દરેક સંદેશ વાંચી શકે છે. ખાનગી વાતચીત માટે સીધો સંદેશ વાપરો; સીધા સંદેશા એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ હોય છે.",
  "chat.info.remove_member": "સભ્યને દૂર કરો",
  "chat.info.remove_member_body":
    "{name} ને ગ્રુપમાંથી દૂર કરીએ? ગ્રુપની કી બદલાય છે, જેથી તેઓ નવા સંદેશા વાંચી ન શકે.",
  "chat.info.message_member": "{name} ને સંદેશ મોકલો",
  "chat.info.remove_member_a11y": "{name} ને દૂર કરો",
  "chat.info.no_addable": "ઉમેરવા માટે પહોંચમાં કોઈ નથી. સભ્યો નજીકમાં હોવા જોઈએ.",
  "chat.info.teleported_tag": "{level}  ·  દૂરથી",
  "chat.info.active": "સક્રિય",
  "chat.info.members": "સભ્યો",
  "chat.info.bookmark": "આ સ્થળ બુકમાર્ક કરો",
  "chat.info.remove_bookmark": "બુકમાર્ક દૂર કરો",
  "chat.info.default_notice":
    "ડિફૉલ્ટ ચેનલ છોડી શકાતી નથી. તે Airhop મેશ પ્રોટોકૉલનો ભાગ છે.",
  "chat.info.custom_channel": "કસ્ટમ ચેનલ",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "geohash કૉપિ કરો",
  "chat.info.relays": "રિલે",
  "chat.info.show_relays": "આ ચેનલ પહોંચાડતા રિલે બતાવો",
  "chat.info.relay_custom": "કસ્ટમ",
  "chat.info.relays_none": "કોઈ નહીં. આ ખાનું હમણાં માત્ર બ્લૂટૂથ પર છે.",
  "chat.info.search_members": "સભ્યો શોધો",
  "chat.info.search_members_placeholder": "સભ્યો શોધો…",
  "chat.info.teleported": "દૂરથી",
  "chat.info.creator": "બનાવનાર",
  "chat.info.no_matches": "કોઈ મેળ નથી",
  "chat.info.no_one_here": "હજી અહીં કોઈ નથી",
  "chat.info.add_members": "સભ્યો ઉમેરો",
  "chat.info.add_selected": "પસંદ કરેલા સભ્યો ઉમેરો",
  "chat.info.add": "ઉમેરો",
  "chat.info.leave_group": "ગ્રુપ છોડો",
  "chat.info.leave_channel": "ચેનલ છોડો",
  "chat.info.leave": "છોડો",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "{date} થી વાતચીત",
  "chat.contact.verified_since": "{date} થી ચકાસાયેલ",
  "chat.contact.anonymous": "અનામી",
  "chat.contact.anonymous_desc":
    "geohash નું કામચલાઉ નામ, જેની ચકાસવા જેવી કોઈ કાયમી ઓળખ નથી",
  "chat.contact.verified": "ચકાસાયેલ",
  "chat.contact.verified_desc": "તેમનો QR કોડ સ્કૅન કર્યો",
  "chat.contact.verified_desc_compared": "તેમની સાથે કોડ સરખાવ્યા",
  "chat.contact.not_verified": "ચકાસાયેલ નથી",
  "chat.contact.not_verified_desc":
    "આ ખરેખર તેઓ જ છે તેની પુષ્ટિ કરવા, તેમનો કોડ સ્કૅન કરો અથવા કૉલ પર કોડ સરખાવો",
  "chat.contact.e2ee": "એન્ડ-ટુ-એન્ડ એન્ક્રિપ્ટેડ",
  "chat.contact.e2ee_nostr": "NIP-17 ગિફ્ટ-રૅપ કરેલ, તેથી રિલે તેને વાંચી શકતા નથી",
  "chat.contact.e2ee_mesh": "Noise XX, અને Airhop ડિવાઇસ વચ્ચે Double Ratchet",
  "chat.contact.copy_nostr": "Nostr સાર્વજનિક કી કૉપિ કરો",
  "chat.contact.nostr_key": "Nostr સાર્વજનિક કી",
  "chat.contact.cell_key_note":
    "આ કી તમે જે વિસ્તારમાં મળ્યા તેની છે. તમારામાંથી કોઈ પણ સ્થળ બદલે તો તે બદલાય છે, અને તેની સાથે વાતચીત અટકી જાય છે. ગમે ત્યાં વાત ચાલુ રાખવા સંપર્કોની આપ-લે કરો.",
  "chat.contact.peer_name": "વ્યક્તિનું નામ",
  "chat.contact.peer_id": "પીઅર ID",
  "chat.contact.rename": "નામ બદલો",
  "chat.contact.rename_needs_contact":
    "જેમની કી તમારી પાસે છે તેમનું નામ તમે બદલી શકો છો. પહેલાં સંપર્કોની આપ-લે કરો, પછી આ એવું નામ બનશે જે માત્ર તમે જ જુઓ છો.",
  "chat.contact.rename_needs_keys":
    "આ સંપર્કની હજી કોઈ કી નથી. તેમને સંદેશ મોકલો, અથવા તેમનો કોડ સ્કૅન કરો, પછી તમે તેમને એવું નામ આપી શકશો જે માત્ર તમે જ જુઓ છો.",
  "chat.contact.renamed_by_you": "તમે આપેલું નામ",
  "chat.contact.copy_peer_id": "પીઅર ID કૉપિ કરો",
  "chat.contact.verify": "સંપર્ક ચકાસો",
  "chat.contact.allow_ring": "ઘંટડી અલર્ટની મંજૂરી આપો",
  "chat.contact.allow_ring_desc":
    "આ વાતચીત મ્યૂટ હોય તો પણ, તમારું ધ્યાન ખેંચવા તેમને તમારા ફોનમાં ઘંટડી વગાડવા દો. સાઇલન્ટ મોડ અને “ખલેલ પાડશો નહીં” તો પણ લાગુ રહે છે.",
  "chat.contact.allow_ring_needs_keys":
    "આ સંપર્કની હજી કોઈ કી નથી. તેમને ઘંટડી વગાડવા દેવા, તેમને સંદેશ મોકલો અથવા તેમનો કોડ સ્કૅન કરો.",
  "chat.contact.allow_ring_master_off":
    "તમે સેટિંગમાં {setting} ચાલુ ન કરો ત્યાં સુધી કોઈ તમારા ફોનમાં ઘંટડી વગાડી શકશે નહીં.",
  "chat.contact.ring_action": "ઘંટડી વગાડો",
  "chat.contact.ringing": "ઘંટડી વાગે છે…",
  "chat.contact.ring_hint_nearby": "તેઓ નજીકમાં હોય ત્યારે જ ઘંટડી કામ કરે છે",
  "chat.contact.ring_hint_not_allowed": "તેમણે તમને ઘંટડી વગાડવાની મંજૂરી આપી નથી",
  "chat.contact.ring_hint_snoozed": "તેમણે હમણાં માટે ઘંટડી સ્નૂઝ કરી છે",
  "chat.contact.ring_hint_too_soon": "તેમના માટે હમણાં જ ઘંટડી વગાડાઈ હતી",
  "chat.contact.ring_hint_again_in": "{time} પછી ફરી ઘંટડી વગાડો",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "નોટિસ",
  "chat.notices.post_area": "આ વિસ્તારમાં નોટિસ મૂકો",
  "chat.notices.post_mesh": "મેશ પર નોટિસ મૂકો",
  "chat.notices.mark_urgent": "તાત્કાલિક ચિહ્નિત કરો",
  "chat.notices.post": "નોટિસ મૂકો",
  "chat.notices.post_short": "મૂકો",
  "chat.notices.delete": "નોટિસ ડિલીટ કરો",
  "chat.notices.delete_title": "આ નોટિસ ડિલીટ કરીએ?",
  "chat.notices.delete_body":
    "જેમની પાસે તે છે તે દરેકને તેને દૂર કરવા કહેવાય છે. તમે આ પૂર્વવત્ કરી શકતા નથી.",
  "chat.notices.permanent": "કાયમી",
  "chat.notices.fades_soon": "જલદી હટી જશે",
  "chat.notices.1_hour": "1 કલાક",
  "chat.notices.6_hours": "6 કલાક",
  "chat.notices.24_hours": "24 કલાક",
  "chat.notices.7_days": "7 દિવસ",
  "chat.notices.fading": "હટી રહી છે",
  "chat.notices.scope_geo": "સ્થળ",
  "chat.notices.scope_mesh": "મેશ",
  "chat.notices.urgent_short": "તાત્કાલિક",
  "chat.notices.permanent_warning":
    "ક્યારેય હટતી નથી. જાહેર અને આ વિસ્તાર સાથે જોડાયેલી, અને તમે તેને પાછી લઈ શકતા નથી.",
  "chat.notices.none": "હજી કોઈ નોટિસ નથી. એક મૂકો, જેથી તે બીજાઓ માટે અહીં રહે.",

  // ---- Chats: search results ----
  "chat.search.photos": "ફોટા",
  "chat.search.videos": "વીડિયો",
  "chat.search.audio": "ઑડિયો",
  "chat.search.documents": "દસ્તાવેજો",
  "chat.search.links": "લિંક",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "{filter} થી ફિલ્ટર કરો",
  "chat.search.no_photos": "હજી કોઈ ફોટો નથી",
  "chat.search.no_videos": "હજી કોઈ વીડિયો નથી",
  "chat.search.no_audio": "હજી કોઈ ઑડિયો નથી",
  "chat.search.no_documents": "હજી કોઈ દસ્તાવેજ નથી",
  "chat.search.no_links": "હજી કોઈ લિંક નથી",
  "chat.search.no_ecash": "હજી કોઈ ecash નથી",
  "chat.search.no_photos_matching": "“{query}” સાથે મેળ ખાતો કોઈ ફોટો નથી",
  "chat.search.no_videos_matching": "“{query}” સાથે મેળ ખાતો કોઈ વીડિયો નથી",
  "chat.search.no_audio_matching": "“{query}” સાથે મેળ ખાતો કોઈ ઑડિયો નથી",
  "chat.search.no_documents_matching": "“{query}” સાથે મેળ ખાતો કોઈ દસ્તાવેજ નથી",
  "chat.search.no_links_matching": "“{query}” સાથે મેળ ખાતી કોઈ લિંક નથી",
  "chat.search.no_ecash_matching": "“{query}” સાથે મેળ ખાતું કોઈ ecash નથી",
  "chat.search.result_a11y": "{chat}, {sender} તરફથી {kind}",
  "chat.search.result_mine_a11y": "{chat}, તમે મોકલેલ {kind}",
  "chat.search.section_chats": "ચેટ",
  "chat.search.section_messages": "સંદેશા",
  "chat.search.section_notices": "નોટિસ",
  "chat.search.hint": "સંદેશા અને ચેટ શોધો, અથવા ઉપરથી ફિલ્ટર પસંદ કરો.",
  "chat.search.no_results": "“{query}” માટે કોઈ પરિણામ નથી",
  "chat.search.open_chat": "{name} ખોલો",
  "chat.search.message_a11y": "{chat}, {sender} તરફથી સંદેશ: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, તમારો સંદેશ: {snippet}",
  "chat.search.notice_a11y": "{chat} માં {author} તરફથી નોટિસ: {snippet}",
  "chat.search.urgent": "તાત્કાલિક ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "બધું વાંચેલ ચિહ્નિત કરો",
  "chat.notif.clear_list": "સૂચિ સાફ કરો",
  "chat.notif.title": "નોટિફિકેશન",
  "chat.notif.clear_short": "સાફ કરો",
  "chat.notif.close": "નોટિફિકેશન બંધ કરો",
  "chat.notif.none": "હજી કોઈ નોટિફિકેશન નથી",
  "chat.notif.none_desc":
    "તમારી ચેનલ અને ચેટમાંથી આવતા સંદેશા, ઉલ્લેખો અને નોટિસ અહીં દેખાય છે.",
  "chat.notif.new": "નવું",
  "chat.notif.notice_in": "{channel} માં નોટિસ",
  "chat.notif.in_room": "{room} માં",

  // ---- Chats: forward ----
  "chat.forward.title": "આને ફોરવર્ડ કરો…",
  "chat.forward.to": "{name} ને ફોરવર્ડ કરો",
  "chat.forward.cant_send_here": "અહીં ફોરવર્ડ કરી શકાતું નથી",
  "chat.forward.cant_send_to": "{name} ને ફોરવર્ડ કરી શકાતું નથી",
  "chat.forward.too_long_for_dm":
    "સીધા સંદેશ માટે બહુ લાંબું છે. તેના બદલે તેને ચેનલ કે ગ્રુપમાં ફોરવર્ડ કરો.",
  "chat.forward.too_long_for_public":
    "જાહેર રૂમ માટે બહુ લાંબું છે, ત્યાં તે સ્પામ તરીકે છુપાવાશે. તેના બદલે તેને ગ્રુપમાં ફોરવર્ડ કરો.",
  "chat.forward.channels": "ચેનલ",
  "chat.forward.groups": "ગ્રુપ",
  "chat.forward.locations": "સ્થળો",
  "chat.forward.dms": "સીધા સંદેશા",
  "chat.forward.none": "હજી બીજી કોઈ ચેટ નથી",
  "chat.forward.app_row": "ફોરવર્ડ થતું નથી",
  "chat.forward.app_row_body":
    "આ લાઇન Airhop તરફથી છે, કોઈ વ્યક્તિ તરફથી નહીં, તેથી આગળ મોકલવા જેવું કશું નથી.",
  "chat.forward.has_ecash":
    "આમાં ecash છે, અને જે પહેલાં મેળવે તે પૈસા રાખે છે, તેથી તે ફોરવર્ડ થતું નથી.",
  "chat.forward.public_title": "{name} ને ફોરવર્ડ કરીએ?",
  "chat.forward.public_mesh_body":
    "ત્યાં નજીકમાં કોઈપણ તેને વાંચી શકે છે, અને તે પાછું લઈ શકાતું નથી.",
  "chat.forward.public_geo_body":
    "ત્યાં આ વિસ્તારમાં કોઈપણ તેને વાંચી શકે છે, જાહેર ઇન્ટરનેટ રિલે પર પણ, અને તે પાછું લઈ શકાતું નથી.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "મેશ શરૂ થઈ રહ્યું છે…",
  "mesh.banner.no_bluetooth": "આ ડિવાઇસમાં બ્લૂટૂથ નથી · માત્ર ઇન્ટરનેટ",
  "mesh.banner.bluetooth_off": "બ્લૂટૂથ બંધ · મેશ ઉપલબ્ધ નથી",
  "mesh.banner.bluetooth_off_wifi": "બ્લૂટૂથ બંધ · મેશ વાઇ-ફાઇ પર ચાલે છે",
  "mesh.banner.permission_needed": "બ્લૂટૂથની પરવાનગી જરૂરી છે",
  "mesh.banner.blocked": "બ્લૂટૂથ અવરોધિત · સેટિંગમાં મંજૂરી આપો",
  "mesh.banner.advertising_unsupported":
    "આ ફોન બીજાને જોઈ શકે છે પણ પોતે શોધી શકાતો નથી",
  "mesh.banner.paused": "મેશ થોભાવેલ · તમે દૂર છો",
  "mesh.banner.location_off": "લોકેશન બંધ · સ્થળ ચેનલો માત્ર નજીક સુધી પહોંચે છે",
  "mesh.banner.battery_saver": "બૅટરી સેવર · સ્કૅન ઓછી વાર થાય છે",
  "mesh.banner.wipe_incomplete":
    "ભૂંસવાનું અધૂરું રહ્યું · થોડો ડેટા બાકી હોઈ શકે, ફરી ખોલવાથી ફરી પ્રયાસ થાય છે",
  "mesh.banner.identity_elsewhere":
    "તમારી ઓળખ બીજા ફોન પર પણ છે · જે વાપરતા નથી તે ભૂંસી નાખો",
  "mesh.banner.wifi_off": "વાઇ-ફાઇ બંધ · મોટી ફાઇલો ધીમી મોકલાય છે",
  "mesh.banner.clock_skew":
    "આ ફોનની ઘડિયાળ ખોટી છે · તારીખ અને સમય આપમેળે પર સેટ કરો",
  "mesh.banner.internet_off": "ઇન્ટરનેટ બંધ · માત્ર બ્લૂટૂથ",
  "mesh.banner.relaying": "નજીકમાં કોઈ નથી · Nostr દ્વારા આગળ મોકલાય છે",
  "mesh.banner.tor": "Tor ચાલુ · ઇન્ટરનેટ ટ્રાફિક તેના દ્વારા જાય છે",
  "mesh.banner.tor_starting": "Tor શરૂ થઈ રહ્યું છે · કનેક્ટ થાય છે",
  "mesh.banner.tor_blocked": "Tor કનેક્ટ થઈ શક્યું નહીં · મેશ હજી ચાલે છે",
  "mesh.banner.gateway": "ઇન્ટરનેટ ગેટવે ચાલુ · નજીકના લોકોના સંદેશા આગળ મોકલે છે",
  "mesh.banner.bridge": "મેશ બ્રિજ ચાલુ · જાહેર ચેટ જોડાયેલી છે",
  "mesh.banner.background_limits": "{brand} બૅકગ્રાઉન્ડમાં મેશ થોભાવી શકે છે",
  "mesh.banner.action.turn_on": "ચાલુ કરો",
  "mesh.banner.action.allow": "મંજૂરી આપો",
  "mesh.banner.action.resume": "ફરી શરૂ કરો",
  "mesh.banner.action.fix": "ઠીક કરો",
  "mesh.banner.hint.resume": "મેશ ફરી શરૂ કરે છે",
  "mesh.banner.hint.enable_bluetooth": "Android ને બ્લૂટૂથ ચાલુ કરવા કહે છે",
  "mesh.banner.hint.app_settings": "સિસ્ટમ સેટિંગમાં Airhop ની પરવાનગીઓ ખોલે છે",
  "mesh.banner.hint.battery_settings": "આ ફોનના બૅકગ્રાઉન્ડ પ્રવૃત્તિ સેટિંગ ખોલે છે",
  "mesh.banner.hint.tor_settings": "Airhop ના Tor સેટિંગ ખોલે છે",
  "mesh.banner.hint.enable_location":
    "લોકેશન ઍક્સેસ માગે છે, અથવા સેટિંગમાં તેની મંજૂરી કેવી રીતે આપવી તે સમજાવે છે",
  "mesh.banner.dismiss": "છુપાવો: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "આ નોંધ કાયમ માટે છુપાવે છે",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "નજીકના લોકોની શોધ ચાલુ છે…",
  "mesh.radar.starting": "મેશ શરૂ થઈ રહ્યું છે…",
  "mesh.radar.no_bluetooth": "આ ડિવાઇસમાં બ્લૂટૂથ નથી",
  "mesh.radar.bluetooth_off": "બ્લૂટૂથ બંધ · સ્કૅન થતું નથી",
  "mesh.radar.permission_needed": "બ્લૂટૂથની પરવાનગી જરૂરી છે",
  "mesh.radar.blocked": "બ્લૂટૂથ અવરોધિત",
  "mesh.radar.hint_rings": "વર્તુળો BLE સિગ્નલની તાકાત બતાવે છે, અંતર નહીં",
  "mesh.radar.hint_checking": "બ્લૂટૂથ અને પરવાનગીઓ તપાસાઈ રહી છે",
  "mesh.radar.hint_internet": "સંદેશા હજી ઇન્ટરનેટ પર જાય છે",
  "mesh.radar.hint_turn_on": "લોકોને શોધવા બ્લૂટૂથ ચાલુ કરો",
  "mesh.radar.hint_allow": "લોકોને શોધવા બ્લૂટૂથની મંજૂરી આપો",
  "mesh.radar.hint_allow_settings": "લોકોને શોધવા સેટિંગમાં બ્લૂટૂથની મંજૂરી આપો",
  "mesh.radar.signal_strong": "મજબૂત",
  "mesh.radar.signal_medium": "મધ્યમ",
  "mesh.radar.signal_weak": "નબળું",
  "mesh.radar.you_center": "તમે, મેશના કેન્દ્રમાં",
  "mesh.radar.sonar_hint": "સોનાર સ્વીપ વગાડે છે. સ્કૅનિંગ પહેલેથી સતત ચાલુ છે.",
  "mesh.radar.paused": "મેશ થોભાવેલ · તમે દૂર છો",
  "mesh.radar.ring_hint": "વર્તુળમાંની જગ્યા સિગ્નલની તાકાત બતાવે છે, અંતર નહીં",
  "mesh.radar.set_online":
    "લોકોને શોધવા “તમે” ટૅબ પર તમારી સ્થિતિ “ઑનલાઇન” પર સેટ કરો",
  "mesh.radar.peer_in_range": "{name}, રેન્જમાં",
  "mesh.radar.peer_recent": "{name}, તાજેતરમાં જોવા મળેલ",
  "mesh.radar.relay_in_range": "{name}, રેડિયો નોડ, રેન્જમાં",
  "mesh.radar.relay_recent": "{name}, રેડિયો નોડ, તાજેતરમાં જોવા મળેલ",
  "mesh.radar.peer_hint": "આ વ્યક્તિને સંદેશ મોકલવા કે ચુકવણી કરવાના વિકલ્પો ખોલે છે",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "નજીકમાં કોઈ નથી",
  "mesh.peer.none_desc":
    "બ્લૂટૂથ રેન્જમાંના બીજા Airhop કે bitchat ડિવાઇસ અહીં દેખાય છે.",
  "mesh.peer.id_copied": "પીઅર ID કૉપિ થયું",
  "mesh.peer.copy_id": "પીઅર ID કૉપિ કરો",
  "mesh.peer.their_name": "નામ: {name}",
  "mesh.peer.in_range": "રેન્જમાં",
  "mesh.peer.relay": "રેડિયો નોડ",
  "mesh.peer.relay_body":
    "મેશ વિસ્તારવા માટે કોઈએ ચાલુ રાખેલો રેડિયો. તે એવા સંદેશા પહોંચાડે છે જે તે વાંચી શકતો નથી. અહીં સંદેશ મોકલવા માટે કોઈ નથી.",
  "mesh.peer.relay_firmware": "ફર્મવેર {version}",
  "mesh.peer.relay_named": "{name}, રેડિયો નોડ",
  "mesh.peer.send_dm": "સીધો સંદેશ મોકલો",
  "mesh.peer.message": "સંદેશ",
  "mesh.peer.send_sats": "ecash મોકલો",
  "mesh.peer.view_peer_online": "{name} ને જુઓ, ઑનલાઇન",
  "mesh.peer.view_relay_online": "{name} ને જુઓ, ઑનલાઇન, રેડિયો નોડ",
  "mesh.peer.last_seen_at": "છેલ્લે જોયા: {ago}",
  "mesh.peer.direct": "સીધું કનેક્શન",
  "mesh.peer.check_distance": "અંતર તપાસો",
  "mesh.peer.checking": "તપાસાઈ રહ્યું છે",
  "mesh.peer.no_reply": "જવાબ નથી",
  "mesh.peer.no_reply_hint": "કદાચ તેઓ દૂર ગયા હોય, અથવા તેમની ઍપ જવાબ ન આપતી હોય",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "પ્રદેશ",
  "mesh.level.province": "પ્રાંત",
  "mesh.level.city": "શહેર",
  "mesh.level.neighborhood": "પડોશ",
  "mesh.level.block": "શેરી",
  "mesh.level.building": "ઇમારત",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "ખર્ચી શકાય તેવું",
  "wallet.balance.unit_hint": "સાતોશી અને બિટકૉઇન વચ્ચે બદલે છે",
  "wallet.balance.a11y": "બૅલેન્સ {value} {unit}",
  "wallet.balance.locked":
    "વૉલેટ સ્ટોરેજ લૉક છે. તમારું ecash એક એન્ક્રિપ્ટેડ ફાઇલમાં રાખેલું છે, જેની કી ડિવાઇસના કીચેનમાં છે, અને તે ખોલી શકાઈ નહીં. તમારું ડિવાઇસ અનલૉક કરો અને Airhop ફરી ખોલો.",
  "wallet.balance.tor_blocked":
    "Tor ચાલુ છે, તેથી ટંકશાળની વિનંતીઓ અવરોધિત છે: તે Tor વિના સીધી ઇન્ટરનેટ પર જાય અને તમારા IP ને તમારા ecash સાથે જોડી દે. મેશ પર મોકલવું અને પ્રાપ્ત કરવું હજી કામ કરે છે. છતાં ટંકશાળ સુધી પહોંચવા માટે, સેટિંગમાં {setting} ચાલુ કરો.",
  "wallet.balance.offline":
    "ઑફલાઇન. તમે હજી પણ નજીકના લોકોને ચુકવણી કરી શકો છો અને ટોકન મોકલી શકો છો.",
  "wallet.balance.internet_off":
    "ઇન્ટરનેટ બંધ છે, તેથી વૉલેટ ફક્ત નજીકમાં કામ કરે છે. ટંકશાળ સુધી પહોંચવા માટે સેટિંગમાં {setting} ચાલુ કરો.",
  "wallet.balance.unconfirmed_note": "{amount} ની ટંકશાળ સાથે હજી પુષ્ટિ થઈ નથી",
  "wallet.balance.reserved_note": "{amount} ચાલુ મોકલવા માટે અનામત",
  "wallet.balance.other_mint_note": "{amount} અલગ ટંકશાળના ખાતામાં",
  "wallet.balance.test_mint_note":
    "તેમાં પરીક્ષણ ટંકશાળના ડેમો પૈસા શામેલ છે. તે બિટકૉઇન નથી અને ઉપાડી શકાતા નથી.",
  "wallet.token": "ટોકન",
  "wallet.action.send_disabled": "ecash ટોકન મોકલો, બૅલેન્સ ખાલી હોવાથી ઉપલબ્ધ નથી",
  "wallet.action.scan": "સ્કૅન કરો",
  "wallet.action.scan_a11y": "ટોકન, ઇન્વૉઇસ અથવા npub સ્કૅન કરો",
  "wallet.choose.paste": "ટોકન પેસ્ટ કરો",
  "wallet.choose.paste_desc": "ઑફલાઇન કામ કરે છે",
  "wallet.choose.scan": "QR કોડ સ્કૅન કરો",
  "wallet.choose.scan_desc": "કોઈ પણ વૉલેટમાંથી Cashu ટોકન",
  "wallet.choose.topup": "Lightning દ્વારા ટૉપ-અપ કરો",
  "wallet.choose.topup_desc": "કોઈ પણ Lightning વૉલેટમાંથી ઇન્વૉઇસ ચૂકવો",
  "wallet.choose.token": "ટોકન બનાવો",
  "wallet.choose.token_desc": "તેને શેર કરો અથવા QR કોડ બતાવો, ઑફલાઇન પણ",
  "wallet.choose.zap": "Nostr સંપર્કને zap મોકલો",
  "wallet.choose.zap_desc": "તેમના npub પર, ઇન્ટરનેટ દ્વારા",
  "wallet.choose.invoice": "Lightning ઇન્વૉઇસ ચૂકવો",
  "wallet.choose.invoice_desc": "કોઈ પણ Lightning વૉલેટમાં ઉપાડો",
  "wallet.choose.tor_paused": "Tor ચાલુ હોય ત્યાં સુધી થોભાવેલ",
  "wallet.choose.offline": "ઇન્ટરનેટ જરૂરી",
  "wallet.choose.internet_off": "ઇન્ટરનેટ બંધ છે",
  "wallet.choose.needs_mint": "પહેલાં ટંકશાળ ઉમેરો",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "ટોકન બનાવી શકાયું નહીં",
  "wallet.send.unverified_note":
    "આ ચુકવણીનો અમુક ભાગ એવું ecash છે જેની ટંકશાળે હજી પુષ્ટિ કરી નથી.",
  "wallet.send.title": "ecash મોકલો",
  "wallet.send.amount_in": "{unit} માં રકમ",
  "wallet.send.body":
    "તમારી પાસે પહેલેથી રહેલા ecash માંથી ઑફલાઇન બને છે. ટોકન પહોંચી ગયું છે તેની તમે પુષ્ટિ ન કરો ત્યાં સુધી તમારા બૅલેન્સમાંથી કંઈ કાયમ માટે જતું નથી.",
  "wallet.send.fee_note":
    "{spend} {unit} તમારા બૅલેન્સમાંથી જાય છે; વધારાના {fee} ટંકશાળની એ ફી ભરે છે જે અન્યથા તેમણે ભરવી પડત",
  "wallet.send.qr_too_big":
    "આ ટોકન એટલા બધા સિક્કામાં વહેંચાયેલું છે કે તે QR કોડમાં સમાતું નથી. તેના બદલે તેને શેર કે કૉપિ કરો, અથવા એકત્ર કરવા માટે ટંકશાળ પર રિફ્રેશ કરો.",
  "wallet.send.bearer_note":
    "જેની પાસે આ સ્ટ્રિંગ હોય તે જ પૈસાનો માલિક છે. સિક્કા ખર્ચાયા નથી, અનામત રખાયા છે: જો તે ક્યારેય કોઈ સુધી ન પહોંચે, તો તમે તેને “પ્રવૃત્તિ” માં પાછા મેળવી શકો છો.",
  "wallet.send.qr_too_big_short":
    "આ ટોકન એટલા બધા સિક્કામાં વહેંચાયેલું છે કે તે QR કોડમાં સમાતું નથી. તેના બદલે તેને શેર કે કૉપિ કરો.",
  "wallet.send.scan_note":
    "તેમને આ તેમના વૉલેટથી સ્કૅન કરવા કહો. તમે તેને પ્રાપ્ત થયું તરીકે ચિહ્નિત ન કરો ત્યાં સુધી તે પાછું મેળવી શકાય છે.",
  "wallet.send.mesh_note":
    "ટોકન મેશ પર એન્ક્રિપ્ટેડ સીધા સંદેશ તરીકે જાય છે. ઇન્ટરનેટની જરૂર નથી.",
  "wallet.send.no_peers_note":
    "નજીકના ડિવાઇસ શોધવા માટે “મેશ” ટૅબ ખોલો, અથવા ટોકન બીજી રીતે શેર કરો.",
  "wallet.send.send_to": "{name} ને મોકલો",
  "wallet.send.memo": "નોંધ (વૈકલ્પિક, ટોકન સાથે જાય છે)",
  "wallet.send.building": "બની રહ્યું છે…",
  "wallet.send.build": "ટોકન બનાવો",
  "wallet.send.inexact_body":
    "તમારા સિક્કા ઑફલાઇન બરાબર {amount} {unit} બનાવી શકતા નથી. તમે બનાવી શકો તે સૌથી નાનું ટોકન {spend} {unit} નું છે, અને ઑફલાઇન છુટ્ટા પાછા મળતા નથી: વધારાના {extra} {unit} પ્રાપ્તકર્તાને જાય છે.",
  "wallet.send.send_amount": "{amount} મોકલો",
  "wallet.send.sent_to": "{amount} {unit} {name} ને મોકલાયા",
  "wallet.send.sent_to_body":
    "{route} તેમને મળી ગયું છે તેની તમે પુષ્ટિ ન કરો, અથવા ટંકશાળ ટોકન રિડીમ થયાની જાણ ન કરે, ત્યાં સુધી તે “પ્રવૃત્તિ” માં પાછું મેળવી શકાય છે.",
  "wallet.send.copy_token": "ટોકન કૉપિ કરો",
  "wallet.send.share_token": "ટોકન શેર કરો",
  "wallet.send.open_in_wallet": "આ ટોકન બીજા વૉલેટમાં ખોલો",
  "wallet.send.open_in_wallet_short": "વૉલેટમાં ખોલો",
  "wallet.send.to_peer": "નજીકની વ્યક્તિને ટોકન મોકલો",
  "wallet.send.to_peer_short": "વ્યક્તિને મોકલો",
  "wallet.send.mark_delivered": "પ્રાપ્ત થયું તરીકે ચિહ્નિત કરો",
  "wallet.send.they_got_it": "તેમને મળી ગયું",
  "wallet.send.keep_pending": "આ ચુકવણી બાકી રાખો",
  "wallet.send.decide_later": "પછી નક્કી કરો",
  "wallet.send.no_peers": "રેન્જમાં કોઈ નથી",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "આ તમારી પોતાની ચુકવણી છે",
  "wallet.receive.own_payment_body":
    "આ સિક્કા હજી પણ એવા મોકલેલા ટોકન માટે અનામત છે જેનો તમે નિકાલ કર્યો નથી, તેથી મેળવવા માટે કંઈ નથી. તેમને સીધા તમારા બૅલેન્સમાં પાછા મૂકવા માટે તે ચુકવણી પર “પાછું મેળવો” નો ઉપયોગ કરો.",
  "wallet.receive.already_have": "પહેલેથી તમારા વૉલેટમાં છે",
  "wallet.receive.already_have_body":
    "આ ટોકનમાંનું બધું પહેલેથી અહીં સંગ્રહિત છે, તેથી કંઈ ઉમેરાયું નથી. બૅલેન્સમાં કોઈ ફેરફાર નથી.",
  "wallet.receive.claiming": "હજી ટંકશાળની રાહ જોવાય છે",
  "wallet.receive.claiming_body":
    "આ ટોકન અગાઉ મેળવવાના પ્રયાસની ટંકશાળે હજી પુષ્ટિ કરી નથી, તેથી કંઈ નવું મોકલાયું નથી. વૉલેટ તેનો આપમેળે નિકાલ કરે છે. જો ટંકશાળે તે ક્યારેય સ્વીકાર્યું ન હોય, તો તમે તેને ફરી મેળવી શકો છો.",
  "wallet.receive.stored_unconfirmed":
    "{mint} માંથી સંગ્રહિત, પરંતુ ટંકશાળ સાથે હજી પુષ્ટિ થઈ નથી ({reason}).",
  "wallet.receive.offline": "ઑફલાઇન",
  "wallet.receive.redeemed_here":
    "{mint} પર રિડીમ થયું. આ ecash હવે ફક્ત તમારું છે: મોકલનારની નકલ હવે કામ કરતી નથી.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "{mint} પર રિડીમ થયું. હવે તે સાબિત રીતે તમારું છે: મોકલનાર પાસેની આ ટોકનની નકલ હવે કામ કરતી નથી.",
  "wallet.receive.pending_unconfirmed":
    "{mint} માંથી સંગ્રહિત, પરંતુ તે ખર્ચાયું નથી તેની ટંકશાળે હજી પુષ્ટિ કરી નથી. તેની સહી સાચી છે, તેથી ટોકન અસલી છે. તમે ઑનલાઇન થાઓ એટલે ટંકશાળ સાથે તેની આપમેળે પુષ્ટિ થાય છે.",
  "wallet.receive.dleq_ok": "ટંકશાળની સહી સાચી છે, તેથી ટોકન અસલી છે.",
  "wallet.receive.dleq_warning":
    "ઑનલાઇન પુષ્ટિ ન થાય ત્યાં સુધી, સૈદ્ધાંતિક રીતે મોકલનારે તેને બીજે ખર્ચી નાખ્યું હોઈ શકે.",
  "wallet.receive.failed": "પ્રાપ્ત કરી શકાયું નહીં",
  "wallet.receive.title": "ecash પ્રાપ્ત કરો",
  "wallet.receive.body":
    "Cashu ટોકન પેસ્ટ કરો. ઑનલાઇન હો તો તે તરત જ ટંકશાળ પર રિડીમ થાય છે; ઑફલાઇન હો તો તે સંગ્રહિત થાય છે અને તમે ફરી ઑનલાઇન થાઓ એટલે ટંકશાળ સાથે તેની આપમેળે પુષ્ટિ થાય છે.",
  "wallet.receive.scan": "ecash QR કોડ સ્કૅન કરો",
  "wallet.receive.receiving": "પ્રાપ્ત થઈ રહ્યું છે…",
  "wallet.receive.paste": "ક્લિપબોર્ડમાંથી પેસ્ટ કરો",
  "wallet.receive.trust_mint_body":
    "{mint} ને ફક્ત ત્યારે જ ઉમેરો જ્યારે તમે તેને ચલાવનાર પર વિશ્વાસ કરતા હો: ટંકશાળ તમારા ecash ના આધાર રૂપ બિટકૉઇન રાખે છે. તેને ઉમેરવા માટે એક વાર ઇન્ટરનેટ જરૂરી છે; તે પછી તેના ટોકન ઑફલાઇન પ્રાપ્ત કરી શકાય છે.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "{from}… તરફથી nutzap પ્રાપ્ત થયું અને તમારા વૉલેટમાં રિડીમ થયું.",
  "wallet.zap.title": "Nostr ઓળખને zap મોકલો",
  "wallet.zap.not_npub": "npub નથી",
  "wallet.zap.bad_key": "ખોટી કી",
  "wallet.zap.invalid_pubkey": "અમાન્ય pubkey",
  "wallet.zap.invalid_pubkey_body":
    "npub1… અથવા 64 અક્ષરની hex Nostr pubkey દાખલ કરો.",
  "wallet.zap.sent": "nutzap મોકલાયું",
  "wallet.zap.body":
    "જો તેઓ NIP-61 nutzap માહિતી પ્રકાશિત કરતા હોય, તો ecash તેમની કી સાથે લૉક થાય છે જેથી બીજું કોઈ તેને ખર્ચી ન શકે, અને તે પાછું લઈ શકાતું નથી. જો નહીં, તો તે પાછું મેળવી શકાય તેવા ટોકન તરીકે જાય છે. શું થયું તે તમને જણાવવામાં આવશે.",
  "wallet.zap.contact": "{name} ને zap મોકલો",
  "wallet.zap.pubkey_placeholder": "npub1… અથવા 64 અક્ષરની hex",
  "wallet.zap.sending": "મોકલાઈ રહ્યું છે…",
  "wallet.nostr.copied_body":
    "આ કોઈને આપો અને તેઓ Airhop અથવા બીજા કોઈ પણ Nostr વૉલેટમાંથી તમને zap મોકલી શકે, બ્લૂટૂથની જરૂર વિના.",
  "wallet.nostr.copy_key": "તમારી Nostr કી કૉપિ કરો જેથી લોકો તમને zap મોકલી શકે",
  "wallet.nostr.your_key": "તમારી Nostr કી",

  // ---- Wallet: mints ----
  "wallet.mint.added": "ટંકશાળ ઉમેરાઈ",
  "wallet.mint.add_failed": "ટંકશાળ ઉમેરી શકાઈ નહીં",
  "wallet.mint.added_named": "{name} ઉમેરાઈ",
  "wallet.mint.added_body":
    "{mint} {units} જારી કરે છે. તેની કી આ ડિવાઇસ પર સંગ્રહિત છે, તેથી તેના ટોકન હવે ઇન્ટરનેટ વિના પણ ચકાસી શકાય છે.",
  "wallet.mint.remove_plain":
    "{mint} ને તમારા વૉલેટમાંથી દૂર કરીએ? તેની સંગ્રહિત કી પણ જશે, તેથી તેના ટોકન હવે ઑફલાઇન ચકાસી શકાશે નહીં.",
  "wallet.mint.remove_holdings":
    "{mint} પાસે છે:\n{holdings}\nતેને દૂર કરવાથી આ બધું આ ડિવાઇસમાંથી ડિલીટ થઈ જાય છે. પહેલાં તેને ઉપાડો અથવા મોકલો.",
  "wallet.mint.title": "ટંકશાળો",
  "wallet.mint.none_desc":
    "ટંકશાળ તમારું ecash જારી કરે છે અને રિડીમ કરે છે. Lightning દ્વારા ટૉપ-અપ કરવા અથવા તેના ટોકન સ્વીકારવા માટે એક ટંકશાળ ઉમેરો.",
  "wallet.mint.add": "ટંકશાળ ઉમેરો",
  "wallet.mint.add_body":
    "ટંકશાળ તમારા ecash ના આધાર રૂપ બિટકૉઇન રાખે છે, તેથી એવી ટંકશાળ પસંદ કરો જેના પર તમે ત્યાં રાખેલા બૅલેન્સ માટે વિશ્વાસ કરી શકો. URL સાચવતા પહેલાં ચકાસાય છે. જો તમે કોઈ પર વિશ્વાસ કરવા ન ઇચ્છતા હો, તો Nutshell વડે તમારી પોતાની ટંકશાળ ચલાવો.",
  "wallet.mint.consolidate_body":
    "એક ટોકનમાં હંમેશાં ફક્ત એક જ ટંકશાળ હોઈ શકે, તેથી ઘણી ટંકશાળોમાં વહેંચાયેલું બૅલેન્સ સૌથી મોટી ટંકશાળ પાસે હોય તેના કરતાં મોટી રકમ ચૂકવી શકતું નથી. Airhop તેને ખસેડી શકે છે: બીજી દરેક ટંકશાળ તમે પસંદ કરો તે ટંકશાળે જારી કરેલું Lightning ઇન્વૉઇસ ચૂકવે છે. તેમાં થોડી રૂટિંગ ફી લાગે છે અને ઇન્ટરનેટ જરૂરી છે.",
  "wallet.mint.add_short": "ટંકશાળ ઉમેરો",
  "wallet.mint.checking": "ચકાસણી ચાલુ છે…",
  "wallet.mint.remove_with_balance": "બૅલેન્સવાળી ટંકશાળ દૂર કરીએ?",
  "wallet.mint.remove": "ટંકશાળ દૂર કરો",
  "wallet.mint.delete_anyway": "છતાં ડિલીટ કરો",
  "wallet.mint.consolidate": "બધું બૅલેન્સ એક ટંકશાળમાં ખસેડો",
  "wallet.mint.confirm_with": "{mint} સાથે બૅલેન્સ ચકાસો",
  "wallet.mint.available_amount": "{amount} {unit} ઉપલબ્ધ",
  "wallet.mint.move_everything_to": "બધું {mint} માં ખસેડો",
  "wallet.mint.consolidate_title": "એક ટંકશાળમાં ખસેડો",
  "wallet.mint.moving": "ખસેડાય છે…",
  "wallet.mint.move": "ખસેડો",
  "wallet.mint.moved": "ખસેડાયું",
  "wallet.mint.moved_body":
    "Lightning રૂટિંગ ફીના {fees} {unit} પછી, {amount} {unit} હવે {mint} પાસે છે.",
  "wallet.mint.nothing_moved": "કંઈ ખસેડાયું નહીં",
  "wallet.mint.move_pending": "રસ્તામાં છે",
  "wallet.mint.deposit_pending":
    "{amount} {unit} {mint} માંથી નીકળી ગયા છે અને {target} તરફ જઈ રહ્યા છે. ટ્રાન્સફર મેળવાય એટલે તે પહોંચે છે, જેનો વૉલેટ વારંવાર પ્રયાસ કરતું રહે છે.",
  "wallet.mint.destination": "· ગંતવ્ય",
  "wallet.mint.will_move": "· ખસેડાશે",
  "wallet.mint.issued_by": "જારી કરનાર",
  "wallet.mint.test_badge": "પરીક્ષણ",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop વૉલેટ ટૉપ-અપ",
  "wallet.ln.invoice_failed": "ઇન્વૉઇસ બનાવી શકાયું નહીં",
  "wallet.ln.price_failed": "આ ઇન્વૉઇસની કિંમત નક્કી કરી શકાઈ નહીં",
  "wallet.ln.paid": "ચૂકવાયું",
  "wallet.ln.deposit_credited":
    "ઇન્વૉઇસ ચૂકવાયું અને {mint} એ {amount} {unit} જારી કર્યા. આ બૅલેન્સની પુષ્ટિ થઈ ગઈ છે: તમે તેને તરત જ ઑફલાઇન ખર્ચી શકો છો.",
  "wallet.ln.withdrawn":
    "Lightning દ્વારા {amount} {unit} ચૂકવાયા. ટંકશાળે રૂટિંગ ફીના {fee} {unit} લીધા.",
  "wallet.ln.withdrawn_with_change":
    "Lightning દ્વારા {amount} {unit} ચૂકવાયા. ટંકશાળે રૂટિંગ ફીના {fee} {unit} લીધા, અને અનામતમાંથી {change} {unit} તમારા બૅલેન્સમાં પાછા આપ્યા.",
  "wallet.ln.payment_failed": "ચુકવણી નિષ્ફળ",
  "wallet.ln.deposit_body":
    "ટંકશાળ તમને એક ઇન્વૉઇસ આપે છે. તેને કોઈ પણ Lightning વૉલેટમાંથી ચૂકવો અને sats એવા ecash તરીકે પાછા આવે છે જે તમે ઑફલાઇન ખર્ચી શકો.",
  "wallet.ln.pay_invoice_for":
    "{amount} {unit} માટે આ ઇન્વૉઇસ ચૂકવો. વૉલેટ ચુકવણી પર નજર રાખે છે અને તમારું ecash આપમેળે જારી કરશે.",
  "wallet.ln.expired_body":
    "આ ઇન્વૉઇસની સમયસીમા સમાપ્ત થઈ ગઈ. જો તમે તે પહેલેથી ચૂકવી દીધું હોય, તો બૅલેન્સ આપમેળે જમા થાય છે.",
  "wallet.ln.waiting_expires":
    "ચુકવણીની રાહ જોવાય છે · {countdown} માં સમયસીમા સમાપ્ત",
  "wallet.ln.withdraw_body":
    "bolt11 ઇન્વૉઇસ પેસ્ટ કરો અને ટંકશાળ તેને તમારા ecash માંથી ચૂકવે છે. તમને પહેલાં રૂટિંગ અનામત જણાવવામાં આવે છે; રૂટિંગમાં જે ન વપરાય તે તમારા બૅલેન્સમાં પાછું આવે છે.",
  "wallet.ln.up_to": "વધુમાં વધુ {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} ચૂકવો",
  "wallet.ln.deposit_title": "Lightning દ્વારા ટૉપ-અપ કરો",
  "wallet.ln.amount_placeholder": "sats માં રકમ",
  "wallet.ln.requesting": "વિનંતી ચાલુ છે…",
  "wallet.ln.get_invoice": "ઇન્વૉઇસ મેળવો",
  "wallet.ln.copy_invoice": "ઇન્વૉઇસ કૉપિ કરો",
  "wallet.ln.open_wallet": "Lightning વૉલેટમાં ખોલો",
  "wallet.ln.open_wallet_short": "વૉલેટમાં ખોલો",
  "wallet.ln.waiting": "ચુકવણીની રાહ જોવાય છે…",
  "wallet.ln.new_invoice": "નવું ઇન્વૉઇસ બનાવો",
  "wallet.ln.new_invoice_short": "નવું ઇન્વૉઇસ",
  "wallet.ln.withdraw_title": "Lightning માં ઉપાડો",
  "wallet.ln.scan_invoice": "Lightning ઇન્વૉઇસનો QR કોડ સ્કૅન કરો",
  "wallet.ln.paid_from": "આમાંથી ચૂકવાયું",
  "wallet.ln.invoice": "ઇન્વૉઇસ",
  "wallet.ln.routing_reserve": "રૂટિંગ અનામત",
  "wallet.ln.reserved": "બૅલેન્સમાંથી અનામત",
  "wallet.ln.paying": "ચુકવણી ચાલુ છે…",
  "wallet.ln.get_quote": "ભાવ મેળવો",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "બૅકઅપ સેટ કરી શકાયું નહીં",
  "wallet.backup.on": "બૅકઅપ ચાલુ",
  "wallet.backup.on_body":
    "તમારું બૅલેન્સ હવે તે બાર શબ્દોમાંથી ફરી બનાવી શકાય છે.\n\nબીજા કોઈએ તમને આપેલું કંઈ પણ, તમે ટંકશાળ પર રિફ્રેશ ન કરો ત્યાં સુધી શબ્દસમૂહની બહાર રહે છે, અને રિકવરી માટે તમારી ટંકશાળોની સૂચિ જરૂરી છે, તેથી તેને શબ્દોની સાથે લખી રાખો.",
  "wallet.backup.no_phrase": "કોઈ શબ્દસમૂહ સંગ્રહિત નથી",
  "wallet.backup.no_phrase_body":
    "રિકવરી શબ્દસમૂહ ડિવાઇસના કીચેનમાંથી વાંચી શકાયો નહીં. ડિવાઇસ અનલૉક કરો અને ફરી પ્રયાસ કરો.",
  "wallet.backup.replace_title": "તમારો હાલનો શબ્દસમૂહ બદલીએ?",
  "wallet.backup.replace_body":
    "તમારી પાસે પહેલેથી એક રિકવરી શબ્દસમૂહ છે. બીજો શબ્દસમૂહ રિસ્ટોર કરવાથી તે બદલાઈ જાય છે. જૂના શબ્દસમૂહ હેઠળના સિક્કા આ ડિવાઇસ પર ખર્ચી શકાય તેવા રહે છે, પરંતુ તે રિસ્ટોર કરી શકાશે નહીં, તેથી ચાલુ રાખતા પહેલાં ખાતરી કરો કે જૂના શબ્દો લખેલા છે.",
  "wallet.backup.replace": "બદલો",
  "wallet.backup.replace_unseen_body":
    "આ વૉલેટમાં પહેલેથી એક રિકવરી શબ્દસમૂહ છે, જે તે સેટ થયું ત્યારે તમારા માટે બન્યો હતો, અને તમારા સિક્કા તેના હેઠળ બન્યા હતા. બીજો શબ્દસમૂહ રિસ્ટોર કરવાથી તે કાયમ માટે બદલાઈ જાય છે. સિક્કા આ ડિવાઇસ પર ખર્ચી શકાય તેવા રહે છે અને દરેક ટંકશાળ આગલી વાર રિફ્રેશ થાય ત્યારે નવા શબ્દસમૂહ હેઠળ આવે છે.",
  "wallet.backup.invalid_phrase": "તે શબ્દસમૂહ માન્ય નથી",
  "wallet.backup.invalid_phrase_body":
    "શબ્દસમૂહમાં બિલ્ટ-ઇન ચેકસમ હોય છે અને આ શબ્દસમૂહ તેમાં પાસ થતો નથી. ખોટો ટાઇપ થયેલો, ખૂટતો કે અદલાબદલી થયેલો શબ્દ તપાસો.",
  "wallet.backup.not_bip39": "આ BIP-39 શબ્દો નથી: {words}. જોડણી તપાસો.",
  "wallet.backup.add_mint_first": "પહેલાં ટંકશાળ ઉમેરો",
  "wallet.backup.add_mint_first_body":
    "રિકવરી ટંકશાળને પૂછીને કામ કરે છે કે તેણે તમારા માટે કયા સિક્કા પર સહી કરી હતી, તેથી કઈ ટંકશાળને પૂછવું તે તેને ખબર હોવી જોઈએ. તમે વાપરતા હતા તે ટંકશાળો ઉમેરો, પછી રિસ્ટોર કરો.",
  "wallet.backup.restore_failed": "રિસ્ટોર નિષ્ફળ",
  "wallet.backup.phrase": "રિકવરી શબ્દસમૂહ",
  "wallet.backup.auth_prompt":
    "તમારો રિકવરી શબ્દસમૂહ બતાવવા માટે આ તમે જ છો તેની પુષ્ટિ કરો",
  "wallet.backup.state_unconfirmed": "બૅકઅપ ચાલુ પણ પુષ્ટિ થઈ નથી",
  "wallet.backup.state_off": "બૅકઅપ બંધ",
  "wallet.backup.badge_on": "ચાલુ",
  "wallet.backup.badge_unconfirmed": "પુષ્ટિ બાકી",
  "wallet.backup.badge_off": "બંધ",
  "wallet.backup.view": "રિકવરી શબ્દસમૂહ જુઓ",
  "wallet.backup.setup": "રિકવરી શબ્દસમૂહ સેટ કરો",
  "wallet.backup.view_short": "શબ્દસમૂહ જુઓ",
  "wallet.backup.setup_short": "સેટ કરો",
  "wallet.backup.restore": "રિકવરી શબ્દસમૂહમાંથી વૉલેટ રિસ્ટોર કરો",
  "wallet.backup.restore_short": "રિસ્ટોર કરો",
  "wallet.backup.setup_title": "રિકવરી શબ્દસમૂહ સેટ કરો",
  "wallet.backup.on_body_short":
    "તમારું બૅલેન્સ તમારા બાર શબ્દોમાંથી નવા ડિવાઇસ પર ફરી બનાવી શકાય છે.",
  "wallet.backup.unconfirmed_body":
    "તમે ક્યારેય લખેલી નકલની પુષ્ટિ કરી નથી. અત્યારે શબ્દો ફક્ત આ ફોન પર છે, જ્યારે બૅકઅપનો હેતુ જ આ ફોન ગુમાવાય તો પણ ટકી રહેવાનો છે. શબ્દસમૂહ જુઓ અને તેને લખી લો.",
  "wallet.backup.not_covered":
    "{amount} હજી આવરી લેવાયા નથી. તમને આપેલા સિક્કામાં તે મોકલનારનાં રહસ્યો હોય છે, તેથી તે અદલાબદલી થાય પછી જ તમારા શબ્દસમૂહ હેઠળ આવે છે. તેમને સુરક્ષિત કરવા માટે ટંકશાળ રિફ્રેશ કરો.",
  "wallet.backup.off_body":
    "તમારું ecash ફક્ત આ ફોન પર છે. જો તમે તે ગુમાવો, તો કોઈ પણ પૈસા પાછા મેળવી શકે નહીં, તમે પણ નહીં. રિકવરી શબ્દસમૂહ બાર શબ્દો છે જે તમારું બૅલેન્સ ગમે ત્યાં ફરી બનાવી શકે છે.",
  "wallet.backup.about_to_see": "તમે બાર શબ્દો જોવાના છો. એ જ પૈસા છે.",
  "wallet.backup.exact_order":
    "બાર શબ્દો, બરાબર આ જ ક્રમમાં. જેની પાસે તે હોય તેની પાસે તમારું બૅલેન્સ છે.",
  "wallet.backup.verify_body":
    "કોઈએ ન લખેલો શબ્દસમૂહ શબ્દસમૂહ ન હોવા કરતાં પણ ખરાબ છે, કારણ કે તે એવા સુરક્ષા કવચ જેવો લાગે છે જે ખરેખર છે જ નહીં. પુષ્ટિ માટે બે શબ્દો.",
  "wallet.backup.verify_mismatch": "તે મેળ ખાતું નથી. તમારી લખેલી નકલ તપાસો.",
  "wallet.backup.restore_body":
    "બાર શબ્દો દાખલ કરો. Airhop તમારા સિક્કા ફરી મેળવે છે અને દરેક ટંકશાળને પૂછે છે કે તેણે તેમાંથી કયા પર સહી કરી હતી, તેથી બૅલેન્સ ટંકશાળે રાખેલા રેકૉર્ડમાંથી પાછું આવે છે.",
  "wallet.backup.warn_secret":
    "જે કોઈ તે વાંચે તે તમારું બૅલેન્સ લઈ શકે છે. તેનો સ્ક્રીનશૉટ ન લો અને તેને આ ફોન પર સંગ્રહિત ન કરો.",
  "wallet.backup.warn_paper":
    "તેને કાગળ પર લખો અને ક્યાંક સુરક્ષિત રાખો. જો ફોન ન રહે, તો Airhop તમને તે ફરી બતાવી શકતું નથી.",
  "wallet.backup.warn_scope":
    "તે ફક્ત તમારું ecash ફરી બનાવે છે. તમારી ઓળખ, ચેટ અને સંપર્કો તેમાં આવરી લેવાતા નથી.",
  "wallet.backup.warn_mints":
    "રિકવરીએ ટંકશાળને પૂછવું પડે છે કે તેણે કયા સિક્કા પર સહી કરી હતી, તેથી તમારી ટંકશાળોની સૂચિ શબ્દોની સાથે લખી રાખો.",
  "wallet.backup.preparing": "તૈયારી ચાલુ છે…",
  "wallet.backup.show_phrase": "મારો શબ્દસમૂહ બતાવો",
  "wallet.backup.your_phrase": "તમારો રિકવરી શબ્દસમૂહ",
  "wallet.backup.write_down": "આ લખી લો",
  "wallet.backup.copy_phrase": "રિકવરી શબ્દસમૂહ ક્લિપબોર્ડ પર કૉપિ કરો",
  "wallet.backup.copy_clipboard": "ક્લિપબોર્ડ પર કૉપિ કરો",
  "wallet.backup.written_down": "મેં તે લખી લીધા છે",
  "wallet.backup.check_copy": "તમારી નકલ તપાસો",
  "wallet.backup.confirm": "પુષ્ટિ કરો",
  "wallet.backup.restore_title": "શબ્દસમૂહમાંથી રિસ્ટોર કરો",
  "wallet.backup.phrase_placeholder": "બાર શબ્દો, સ્પેસથી અલગ કરેલા",
  "wallet.backup.no_mints_yet":
    "હજી કોઈ ટંકશાળ ઉમેરાઈ નથી. રિકવરીએ ચોક્કસ ટંકશાળને પૂછવું પડે છે, તેથી પહેલાં તમે વાપરતા હતા તે ટંકશાળો ઉમેરો.",
  "wallet.backup.scanning": "સ્કૅન ચાલુ છે…",
  "wallet.backup.restore_progress": "{mint} · કીસેટ {step} / {total}",
  "wallet.backup.will_scan":
    "આ સ્કૅન થશે: {mints}. તમે ન ઉમેરેલી ટંકશાળને ક્યારેય પૂછવામાં આવતું નથી, તેથી તેનું બૅલેન્સ દેખાતું નથી.",
  "wallet.backup.word_n": "શબ્દ {position}",
  "wallet.backup.unreachable_mints":
    "આના સુધી પહોંચી શકાયું નહીં: {mints}. ત્યાંનું કોઈ પણ બૅલેન્સ હજી ત્યાં જ છે. સારું કનેક્શન મળે ત્યારે ફરી પ્રયાસ કરો.",
  "wallet.backup.nothing_recovered": "સ્કૅન કરેલી ટંકશાળોમાંથી કંઈ પાછું મળ્યું નહીં.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "પ્રાપ્ત થયું તરીકે ચિહ્નિત કરીએ?",
  "wallet.delivered.body":
    "આનાથી {amount} {unit} કાયમ માટે છૂટા થાય છે. જો તે ખરેખર ક્યારેય પહોંચ્યું ન હોય, તો તમે તેને પાછું મેળવી શકશો નહીં.",
  "wallet.delivered.body_generic":
    "આનાથી અનામત રકમ કાયમ માટે છૂટી થાય છે. જો તે ખરેખર ક્યારેય પહોંચી ન હોય, તો તમે તેને પાછી મેળવી શકશો નહીં.",
  "wallet.delivered.cancel": "હજી નહીં",
  "wallet.delivered.confirm": "તેમને મળી ગયું",
  "wallet.reclaim.title": "આ ટોકન પાછું મેળવીએ?",
  "wallet.reclaim.body":
    "{amount} {unit} તમારા બૅલેન્સમાં પાછા જાય છે, અને ટંકશાળ સુધી પહોંચી શકાય એટલે તમે આપેલું ટોકન કામ કરતું બંધ થઈ જાય છે. જો તેઓ તે પહેલાં તેને રિડીમ કરી લે, તો તે તેમનું જ રહે છે.",
  "wallet.reclaim.keep": "બાકી રાખો",
  "wallet.reclaim.confirm": "પાછું મેળવો",
  "wallet.reclaim.claimed_title": "તેમણે તે પહેલેથી મેળવી લીધું છે",
  "wallet.reclaim.claimed_body":
    "ટંકશાળ કહે છે કે આ ટોકન પહેલેથી રિડીમ થઈ ગયું છે, તેથી {amount} {unit} તેમના સુધી પહોંચી ગયા અને તમારા બૅલેન્સમાં કંઈ પાછું આવ્યું નહીં.",
  "wallet.copied.token_body":
    "ટોકન તમારા ક્લિપબોર્ડ પર છે. તમે તેને પ્રાપ્ત થયું તરીકે ચિહ્નિત ન કરો ત્યાં સુધી તે અહીં અનામત રહે છે, તેથી પહેલો પ્રયાસ નિષ્ફળ જાય તો તમે તેને ફરી પેસ્ટ કરી શકો છો.",
  "wallet.copied.refused_token_body":
    "ટોકન તમારા ક્લિપબોર્ડ પર છે. આ વૉલેટ હવે તેને ગણતું નથી, તેથી તમે તેને મોકલનારને પાછું આપી શકો છો.",
  "wallet.copied.phrase_body":
    "તેને પાસવર્ડ મેનેજરમાં પેસ્ટ કરો, પછી તમારું ક્લિપબોર્ડ સાફ કરો. બીજી ઍપ ક્લિપબોર્ડ વાંચી શકે છે, અને કેટલીક ગોઠવણીમાં તે તમારા બીજા ડિવાઇસ સાથે સિંક થાય છે.",
  "wallet.refresh.failed": "રિફ્રેશ નિષ્ફળ",
  "wallet.refresh.partly": "આંશિક રીતે રિફ્રેશ થયું",
  "wallet.refresh.done": "રિફ્રેશ થયું",
  "wallet.refresh.unreachable":
    "{mints} સુધી પહોંચી શકાયું નહીં. બાકીનું બધું અપ ટુ ડેટ છે.",
  "wallet.refresh.swapped":
    "{amount} {unit} ની પુષ્ટિ થઈ અને તે નવા ecash સાથે અદલાબદલી થયા.",
  "wallet.refresh.secured":
    "{amount} {unit} હવે તમારા રિકવરી શબ્દસમૂહથી આવરી લેવાયા છે.",
  "wallet.refresh.refused":
    "ટંકશાળે {amount} {unit} નકાર્યા અને તે તમારા બૅલેન્સમાંથી દૂર થયા. “પ્રવૃત્તિ” માં ટોકન રહે છે.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} હજી ટંકશાળની રાહ જુએ છે અને પછીથી તેની પુષ્ટિ થશે.",
  "wallet.refresh.all_confirmed":
    "અહીંની દરેક વસ્તુની ટંકશાળ સાથે પહેલેથી પુષ્ટિ થઈ ગઈ હતી.",
  "wallet.pending.reserved_desc":
    "બનેલું અને અનામત, પહોંચ્યાની પુષ્ટિ બાકી. સિક્કા તમારા બૅલેન્સની બહાર રખાયા છે જેથી તે બે વાર ખર્ચી ન શકાય.",
  "wallet.pending.locked_desc":
    "પહેલેથી પ્રાપ્તકર્તાની કી સાથે લૉક છે, તેથી ફક્ત તેઓ જ તેને ખર્ચી શકે. બસ તે હજી તેમના સુધી પહોંચ્યું નથી. પૂરું કરવા માટે ટોકન શેર કરો.",
  "wallet.pending.show_qr": "આ ટોકન QR કોડ તરીકે બતાવો",
  "wallet.pending.copy_again": "ટોકન ફરી કૉપિ કરો",
  "wallet.pending.share_again": "ટોકન ફરી શેર કરો",
  "wallet.pending.mark_delivered": "પ્રાપ્ત થયું તરીકે ચિહ્નિત કરો",
  "wallet.pending.delivered": "પ્રાપ્ત થયું",
  "wallet.pending.reclaim_into": "આ ટોકન તમારા બૅલેન્સમાં પાછું મેળવો",
  "wallet.activity.title": "પ્રવૃત્તિ",
  "wallet.activity.none": "હજી કંઈ નથી",
  "wallet.activity.none_hint":
    "ecash માં નવા છો? તે કેવી રીતે કામ કરે છે તે જોવા માટે ઉપર {help} પર ટૅપ કરો.",
  "wallet.activity.show_fewer": "ઓછી ચુકવણીઓ બતાવો",
  "wallet.activity.show_less": "ઓછું બતાવો",
  "wallet.activity.received_unconfirmed": "પ્રાપ્ત થયું, પુષ્ટિ બાકી",
  "wallet.activity.received": "પ્રાપ્ત થયું",
  "wallet.activity.receive_failed": "પ્રાપ્તિ નિષ્ફળ",
  "wallet.activity.reclaimed": "પાછું મેળવેલ",
  "wallet.activity.send_failed": "મોકલવાનું નિષ્ફળ",
  "wallet.activity.sent": "મોકલેલ",
  "wallet.activity.status_pending": "બાકી",
  "wallet.activity.status_failed": "નિષ્ફળ",
  "wallet.activity.status_reclaimed": "પાછું મેળવેલ",
  "wallet.activity.status_expired": "સમયસીમા સમાપ્ત",
  "wallet.activity.ln_deposit": "Lightning ટૉપ-અપ",
  "wallet.activity.ln_withdrawal": "Lightning માં ઉપાડ",
  "wallet.activity.nutzap_received": "nutzap પ્રાપ્ત થયું",
  "wallet.activity.nutzap_claiming": "nutzap, મેળવાઈ રહ્યું છે",
  "wallet.activity.spent_removed": "ખર્ચાયેલા સિક્કા દૂર કર્યા",
  "wallet.activity.refreshed": "ટંકશાળ સાથે ચકાસ્યું",
  "wallet.activity.refreshing": "ટંકશાળ સાથે ચકાસણી ચાલુ",
  "wallet.activity.copy_refused": "નકારાયેલું ટોકન કૉપિ કરો",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "મેશ ઑફલાઇન",
  "wallet.mesh_offline_body":
    "મેશ સેવા ચાલુ નથી, તેથી ટોકન સોંપવા માટે કોઈ નથી. તે “પ્રવૃત્તિ” માં અનામત રહે છે.",
  "wallet.xfer.route_mesh": "મેશ પર સીધું તેમના ડિવાઇસને સોંપાયું.",
  "wallet.xfer.route_nostr": "તેઓ બ્લૂટૂથ રેન્જની બહાર હતા, તેથી તે ઇન્ટરનેટ દ્વારા ગયું.",
  "wallet.xfer.route_courier":
    "અત્યારે તેમના સુધી કોઈ માર્ગ નથી. તે બીજા ડિવાઇસ દ્વારા લઈ જવાશે અને કોઈ ડિવાઇસ તેમના સુધી પહોંચે ત્યારે પહોંચાડાશે.",
  "wallet.xfer.route_queued":
    "તેઓ હજી પહોંચમાં નથી. તે કતારમાં છે અને તેઓ પહોંચમાં આવે કે તરત મોકલાશે.",
  "wallet.xfer.route_too_large_airhop":
    "ઇન્ટરનેટ દ્વારા કે કુરિયર સાથે મોકલવા માટે ખૂબ મોટું છે. તેઓ ફરી રેન્જમાં આવે ત્યારે તે બ્લૂટૂથ પર જાય છે, અથવા તેમને હમણાં ચૂકવવા માટે “પ્રવૃત્તિ” માંથી ટોકન શેર કરો.",
  "wallet.xfer.route_too_large":
    "તેમના સુધીના કોઈ પણ માર્ગ માટે ખૂબ મોટું છે: આટલા કદનું ટોકન ફક્ત બ્લૂટૂથ પર Airhop ફોન સુધી જ પહોંચે છે. તેમને ચૂકવવા માટે તેને “પ્રવૃત્તિ” માંથી શેર કરો.",
  "wallet.xfer.mesh_offline_body":
    "મેશ સેવા ચાલુ નથી, તેથી ટોકન સોંપવાની કોઈ રીત નથી. કંઈ કપાયું નથી.",
  "wallet.xfer.could_not_send": "મોકલી શકાયું નહીં",
  "wallet.xfer.inexact_body":
    "તમારા સિક્કા ઑફલાઇન બરાબર {amount} {unit} બનાવી શકતા નથી. તમે બનાવી શકો તે સૌથી નાનું ટોકન {spend} {unit} નું છે, અને વધારાના {extra} {unit} તેમને જાય છે, જે પાછા મેળવવાની કોઈ રીત નથી.",
  "wallet.xfer.send_amount": "{amount} મોકલો",
  "wallet.xfer.mesh_offline": "મેશ ઑફલાઇન",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "તેમની કી સાથે લૉક કરીને Nostr પર પ્રકાશિત કર્યું. તેઓ ઑનલાઇન હોય કે ન હોય, તે તેમનું છે.",
  "wallet.pay.rail_nutzap_dm":
    "તેમની કી સાથે લૉક કર્યું. રિલેએ તે સ્વીકાર્યું નહીં, તેથી તે સંદેશ તરીકે તેમને ગયું.",
  "wallet.pay.rail_nutzap_undelivered":
    "તેમની કી સાથે લૉક કર્યું, પરંતુ હજી કંઈ તેને લઈ જઈ શક્યું નથી. તે કતારમાં છે, અને ટોકન “પ્રવૃત્તિ” માં છે.",
  "wallet.pay.final":
    "લૉક કરેલી ચુકવણીઓ પાછી મેળવી શકાતી નથી: હવે ફક્ત તેમની કી જ આ સિક્કા ખર્ચી શકે છે.",
  "wallet.pay.reclaimable":
    "તે પહોંચ્યું છે તેની તમે પુષ્ટિ ન કરો ત્યાં સુધી તે “પ્રવૃત્તિ” માં પાછું મેળવી શકાય છે.",
  "wallet.pay.why_no_relay": "રિલે કનેક્શન ન હોવાથી આ રીતે મોકલાયું.",
  "wallet.pay.why_no_shared_mint":
    "તેઓ સ્વીકારે તેવી કોઈ પણ ટંકશાળમાં તમારી પાસે પૂરતું બૅલેન્સ ન હોવાથી આ રીતે મોકલાયું.",
  "wallet.pay.why_no_nutzap_info":
    "પ્રાપ્તકર્તાએ nutzap માહિતી (NIP-61 kind 10019) પ્રકાશિત કરી ન હોવાથી આ રીતે મોકલાયું.",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{name} ને {amount} {unit}",
  "wallet.pay.thread_receipt":
    "તમે {amount} {unit} મોકલ્યા, તેમની કી સાથે લૉક કરીને.",
  "wallet.pay.title": "ecash મોકલો",
  "wallet.pay.to": "પ્રતિ: {name}",
  "wallet.pay.amount": "sats માં રકમ",
  "wallet.pay.memo": "નોંધ (વૈકલ્પિક, જાહેર)",
  "wallet.pay.send": "મોકલો",
  "wallet.pay.sending": "મોકલાઈ રહ્યું છે…",
  "wallet.pay.action": "ecash મોકલો",
  "wallet.pay.confirm_title": "{name} ને {amount} {unit} મોકલીએ?",
  "wallet.pay.confirm_final":
    "તે તેમની કી સાથે લૉક છે. એક વાર મોકલ્યા પછી, તે પાછું લઈ શકાતું નથી.",
  "wallet.pay.confirm_reclaimable":
    "તેઓ તેને મેળવે નહીં ત્યાં સુધી તમે “પ્રવૃત્તિ” માંથી તેને પાછું મેળવી શકો છો.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "કૅમેરા ઍક્સેસ",
  "wallet.scan.camera_purpose": "ecash QR કોડ સ્કૅન કરવા",
  "wallet.scan.photo_label": "ફોટો ઍક્સેસ",
  "wallet.scan.photo_purpose": "છબીમાંથી ecash QR વાંચવા",
  "wallet.scan.no_token": "તે છબીમાં કોઈ ecash ટોકન મળ્યું નહીં.",
  "wallet.scan.no_invoice": "તે છબીમાં કોઈ Lightning ઇન્વૉઇસ મળ્યું નહીં.",
  "wallet.scan.unreadable": "તે છબી વાંચી શકાઈ નહીં.",
  "wallet.scan.camera_failed":
    "કૅમેરા શરૂ કરી શકાયો નહીં. કૅમેરા વાપરતી બીજી ઍપ બંધ કરો અને ફરી પ્રયાસ કરો.",
  "wallet.scan.close": "સ્કૅનર બંધ કરો",
  "wallet.scan.on_device": "તે આ ડિવાઇસ પર જ વંચાય છે; ક્યાંય કંઈ મોકલાતું નથી.",
  "wallet.scan.aim_token": "ecash QR કોડ તરફ કૅમેરા રાખો.",
  "wallet.scan.aim_invoice": "Lightning ઇન્વૉઇસના QR કોડ તરફ કૅમેરા રાખો.",
  "wallet.scan.title_token": "ecash સ્કૅન કરો",
  "wallet.scan.title_invoice": "ઇન્વૉઇસ સ્કૅન કરો",
  "wallet.scan.title_any": "QR કોડ સ્કૅન કરો",
  "wallet.scan.aim_any": "ટોકન, ઇન્વૉઇસ અથવા npub ના QR કોડ તરફ કૅમેરા રાખો.",
  "wallet.scan.no_any": "તે છબીમાં કોઈ ટોકન, ઇન્વૉઇસ કે npub મળ્યું નહીં.",
  "wallet.scan.not_usable": "આ QR કોડ Airhop અહીં વાપરી શકે તેવો નથી.",
  "wallet.scan.use_camera_a11y": "કૅમેરાથી સ્કૅન કરો",
  "wallet.scan.use_camera": "કૅમેરા વાપરો",
  "wallet.scan.pick_image_a11y": "સાચવેલી છબીમાંથી QR કોડ વાંચો",
  "wallet.scan.pick_image": "ફોટામાંથી પસંદ કરો",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Cashu શું છે?",
  "wallet.explain.intro":
    "Cashu એ બિટકૉઇન માટેનું ecash છે. ટોકન એક સ્ટ્રિંગ છે જે તેને રાખનાર માટે પૈસા જેટલું મૂલ્ય ધરાવે છે, અને ટંકશાળ ટોકન જોયા વિના તેના પર સહી કરે છે જેથી કોણે શું ખર્ચ્યું તે ટંકશાળ જાણી ન શકે. કોઈ ખાતું નહીં, કોઈ લૉગિન નહીં. Airhop ક્યારેય તમારા પૈસા રાખતું નથી: તમારા સિક્કા આ ફોન પર રહે છે, અને તમે પસંદ કરો તે ટંકશાળો તેને જારી કરે છે.",
  "wallet.explain.send": "મોકલો",
  "wallet.explain.send_desc":
    "રકમને એવા ટોકનમાં ફેરવે છે જે તમે બ્લૂટૂથ પર નજીકની વ્યક્તિને સોંપી શકો, અથવા ટેક્સ્ટ તરીકે શેર કરી શકો. ઇન્ટરનેટ વિના કામ કરે છે. તે પહોંચ્યું છે તેની તમે પુષ્ટિ ન કરો ત્યાં સુધી સિક્કા અનામત રહે છે.",
  "wallet.explain.receive": "પ્રાપ્ત કરો",
  "wallet.explain.receive_desc":
    "ટોકન ઉમેરવા માટે તેને પેસ્ટ કરો. ઑનલાઇન હો તો તે તરત જ ટંકશાળ પર અદલાબદલી થાય છે, જેનાથી તે સાબિત રીતે તમારું બને છે. ઑફલાઇન હો તો તે પુષ્ટિ વિના સંગ્રહિત થાય છે અને તમે ફરી ઑનલાઇન થાઓ એટલે ટંકશાળ સાથે તેની આપમેળે પુષ્ટિ થાય છે.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Nostr ઓળખને ચુકવણી કરે છે. જો તેઓ NIP-61 nutzap માહિતી પ્રકાશિત કરતા હોય, તો ecash તેમની કી સાથે લૉક થાય છે જેથી ફક્ત તેઓ જ તેને ખર્ચી શકે. નહીં તો તે એન્ક્રિપ્ટેડ સીધા સંદેશ તરીકે જાય છે. ઇન્ટરનેટ જરૂરી છે.",
  "wallet.explain.add_mint": "ટંકશાળ ઉમેરો",
  "wallet.explain.add_mint_desc":
    "તમારું ecash જારી કરનાર અને રિડીમ કરનાર ટંકશાળને સાચવે છે, અને તેની સાર્વજનિક કી સંગ્રહિત કરે છે જેથી તેના ટોકન ઑફલાઇન ચકાસી શકાય. એવી ટંકશાળ પસંદ કરો જેના પર તમે ત્યાં રાખેલા બૅલેન્સ માટે વિશ્વાસ કરી શકો.",
  "wallet.explain.phrase": "રિકવરી શબ્દસમૂહ",
  "wallet.explain.phrase_desc":
    "તમારા સિક્કા વૉલેટ શરૂઆતમાં બનાવે તે બાર શબ્દોમાંથી બને છે, તેથી નવો ફોન તમારી ટંકશાળોને પૂછીને કે તેમણે કયા સિક્કા પર સહી કરી હતી, બૅલેન્સ ફરી બનાવી શકે છે. તમે તેને જોઈને લખી ન લો ત્યાં સુધી, તે ફક્ત આ ફોન પર જ હોય છે.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "વૉલેટ લૉક છે",
  "wallet.err.mint_unreachable": "ટંકશાળ સુધી પહોંચી શકાતું નથી",
  "wallet.err.tor_blocked": "Tor ચાલુ હોવાથી અવરોધિત",
  "wallet.err.insufficient": "પૂરતું બૅલેન્સ નથી",
  "wallet.err.exact_amount": "આ ચોક્કસ રકમ મોકલી શકાતી નથી",
  "wallet.err.no_mint": "કોઈ ટંકશાળ નથી",
  "wallet.err.mint_unsupported": "ટંકશાળ આ કરી શકતી નથી",
  "wallet.err.mint_refused": "ટંકશાળે નકાર્યું",
  "wallet.err.unreadable": "ટોકન વાંચી શકાતું નથી",
  "wallet.err.rejected": "ટોકન નકારાયું",
  "wallet.err.already_spent": "પહેલેથી ખર્ચાયેલ",
  "wallet.err.change_pending": "ચૂકવાયું, છુટ્ટા બાકી",
  "wallet.svc.mint_unreachable": "ટંકશાળ સુધી પહોંચી શકાયું નહીં.",
  "wallet.svc.mint_http_error": "ટંકશાળે ભૂલ સાથે જવાબ આપ્યો (HTTP {status}).",
  "wallet.svc.tor_ios": "iOS પર ટંકશાળની વિનંતીઓ Tor દ્વારા જતી નથી.",
  "wallet.svc.tor_ios_body":
    "iOS પર Tor ફક્ત Nostr ને આવરી લે છે, તેથી આ વિનંતી Tor વિના સીધી ઇન્ટરનેટ પર ટંકશાળ સુધી પહોંચે અને તમારા IP ને આ ecash સાથે જોડી દે. સેટિંગમાં {setting} ચાલુ કરો, અથવા પહેલાં Tor બંધ કરો. મેશ પર ecash મોકલવું અને પ્રાપ્ત કરવું હજી કામ કરે છે.",
  "wallet.svc.internet_off": "ઇન્ટરનેટ બંધ છે, તેથી ટંકશાળ સુધી પહોંચી શકાતું નથી.",
  "wallet.svc.internet_off_body":
    "સેટિંગમાં {setting} ચાલુ કરો. નજીકમાં ecash મોકલવું અને પ્રાપ્ત કરવું હજી કામ કરે છે.",
  "wallet.svc.keys_uncached": "આ ટંકશાળની કી આ ડિવાઇસ પર સંગ્રહિત નથી.",
  "wallet.svc.keys_uncached_body":
    "તેને મેળવવા માટે ઑનલાઇન હો ત્યારે એક વાર વૉલેટ ખોલો.",
  "wallet.svc.phrase_invalid": "તે રિકવરી શબ્દસમૂહ માન્ય નથી.",
  "wallet.svc.phrase_invalid_body":
    "ખોટો ટાઇપ થયેલો કે ખૂટતો શબ્દ તપાસો. શબ્દસમૂહમાં બિલ્ટ-ઇન ચેકસમ હોય છે, તેથી એક પણ ખોટો શબ્દ આખા શબ્દસમૂહને અમાન્ય બનાવે છે.",
  "wallet.svc.phrase_unreadable":
    "તમારો રિકવરી શબ્દસમૂહ આ ફોન પર વાંચી શકાયો નહીં.",
  "wallet.svc.phrase_unreadable_body":
    "કંઈ બદલાયું નથી અને કોઈ નવો શબ્દસમૂહ બન્યો નથી. ફોન અનલૉક થાય પછી ફરી પ્રયાસ કરો. ત્યાં સુધી તમારું ecash કામ કરતું રહે છે.",
  "wallet.svc.need_mint": "પહેલાં ઓછામાં ઓછી એક ટંકશાળ ઉમેરો.",
  "wallet.svc.need_mint_body":
    "રિકવરી ટંકશાળને પૂછીને કામ કરે છે કે તેણે તમારા માટે કયા સિક્કા પર સહી કરી હતી, તેથી કઈ ટંકશાળને પૂછવું તે તેને ખબર હોવી જોઈએ.",
  "wallet.svc.restored": "રિકવરી શબ્દસમૂહમાંથી રિસ્ટોર થયું",
  "wallet.svc.storage_locked": "વૉલેટ સ્ટોરેજ લૉક છે.",
  "wallet.svc.storage_locked_body":
    "Airhop તમારું ecash એક એન્ક્રિપ્ટેડ ફાઇલમાં રાખે છે, જેની કી ડિવાઇસના કીચેનમાં છે. ડિવાઇસ અનલૉક કરો અને ઍપ ફરી ખોલો.",
  "wallet.svc.bad_url": "તે માન્ય URL નથી.",
  "wallet.svc.needs_https": "ટંકશાળનું URL https:// થી શરૂ થવું જોઈએ.",
  "wallet.svc.refuse_http": "સાદા http પર ટંકશાળ વાપરવાનો ઇનકાર.",
  "wallet.svc.refuse_http_body":
    "નેટવર્ક માર્ગ પરનું કોઈ પણ તમારું ecash વાંચી કે બદલી શકે. https:// ટંકશાળ વાપરો.",
  "wallet.svc.mint_not_saved": "ટંકશાળ સાચવી શકાઈ નહીં.",
  "wallet.svc.unreadable_token": "તે વાંચી શકાય તેવું Cashu ટોકન નથી.",
  "wallet.svc.unreadable_token_body":
    "ટોકન cashuA અથવા cashuB થી શરૂ થાય છે. કૉપિ કરતી વખતે કંઈ કપાઈ ગયું નથી તે તપાસો.",
  "wallet.svc.keyset_unknown": "આ ટોકન તેની ટંકશાળની નવી કી વાપરે છે.",
  "wallet.svc.keyset_unknown_body":
    "તેને મેળવવા માટે અત્યારે ટંકશાળ સુધી પહોંચી શકાતું નથી. કંઈ ગુમાવાયું નથી: તમે ઑનલાઇન થાઓ એટલે તેને ફરી પ્રાપ્ત કરો.",
  "wallet.svc.keyset_rotated": "ટંકશાળે હમણાં જ તેની કી બદલી છે.",
  "wallet.svc.keyset_rotated_body":
    "કંઈ ખસે તે પહેલાં તેણે વિનંતી નકારી, તેથી તમારા બૅલેન્સમાં કોઈ ફેરફાર નથી. એક મિનિટમાં ફરી પ્રયાસ કરો.",
  "wallet.svc.wrong_mint": "આ ટોકન પર તેમાં જણાવેલી ટંકશાળે સહી કરી નથી.",
  "wallet.svc.wrong_mint_body":
    "ઓછામાં ઓછા એક સિક્કાની સહી ટંકશાળની કી સાથે મેળ ખાતી નથી. કંઈ ઉમેરાયું નથી.",
  "wallet.svc.unit_mismatch": "આ ટોકનના સિક્કા તેમાં જણાવેલા ચલણમાં નથી.",
  "wallet.svc.unit_mismatch_body":
    "તેના પર {label} લખેલું છે, પરંતુ તેના અમુક સિક્કા {actual} માં જારી થયા હતા. મોકલનાર પાસે નવું ટોકન માગો. કંઈ ઉમેરાયું નથી.",
  "wallet.svc.locked_other": "આ સિક્કા બીજા કોઈના વૉલેટ સાથે લૉક છે.",
  "wallet.svc.locked_other_body":
    "જેની સાથે તે લૉક કરાયા હતા તે વ્યક્તિ જ તેને મેળવી શકે. કંઈ ઉમેરાયું નથી.",
  "wallet.svc.coins_refused":
    "ટંકશાળે આ સિક્કા નકાર્યા, તેથી હવે તે ગણાતા નથી. જો તમે તેને પાછું મોકલવા ઇચ્છતા હો, તો ટોકન અહીં રાખેલું છે.",
  "wallet.svc.coins_unredeemable":
    "આ સિક્કા આ ટંકશાળ પર રિડીમ થઈ શકતા નથી, તેથી હવે તે ગણાતા નથી. જો તમે તેને પાછું મોકલવા ઇચ્છતા હો, તો ટોકન અહીં રાખેલું છે.",
  "wallet.svc.reclaim_refused":
    "ટંકશાળે આ મોકલેલા ટોકનના સિક્કા પાછા લીધા નહીં, તેથી હવે તે ગણાતા નથી. તેનું ટોકન કૉપિ કરવા માટે અહીં રાખેલું છે.",
  "wallet.svc.locked_ours_offline": "આ ચુકવણી તમારા વૉલેટ સાથે લૉક છે.",
  "wallet.svc.locked_ours_offline_body":
    "તમે ઑનલાઇન થાઓ એટલે તેને મેળવો. ત્યાં સુધી બીજું કોઈ તેને લઈ શકતું નથી.",
  "wallet.svc.offline_cap":
    "ઑફલાઇન, પુષ્ટિ વિનાનું ecash દરેક ટંકશાળ દીઠ {limit} સુધી મર્યાદિત છે.",
  "wallet.svc.offline_unchecked": "આ ecash ઑફલાઇન ચકાસી શકાતું નથી.",
  "wallet.svc.claim_online_body":
    "તમે ઑનલાઇન થાઓ, જ્યારે ટંકશાળ તેની પુષ્ટિ કરી શકે, ત્યારે તેને મેળવો.",
  "wallet.svc.already_spent": "આ ecash પહેલેથી ખર્ચાઈ ગયું છે.",
  "wallet.svc.already_spent_body":
    "આ ટોકન મોકલનારે તેને પહેલાં રિડીમ કરી લીધું, અથવા એ જ ટોકન બીજા કોઈને મોકલ્યું.",
  "wallet.svc.amount_positive": "શૂન્ય કરતાં મોટી રકમ દાખલ કરો.",
  "wallet.svc.coins_raced": "તે સિક્કા હમણાં જ બીજી ચુકવણીમાં વપરાયા.",
  "wallet.svc.coins_raced_body":
    "કંઈ કપાયું નથી. ફરી પ્રયાસ કરો અને વૉલેટ સિક્કાનો બીજો સમૂહ પસંદ કરશે.",
  "wallet.svc.no_ecash": "હજી કોઈ ecash નથી.",
  "wallet.svc.no_ecash_body":
    "ટંકશાળ ઉમેરો અને Lightning દ્વારા ટૉપ-અપ કરો, અથવા કોઈ પાસેથી ટોકન પ્રાપ્ત કરો.",
  "wallet.svc.split_across_mints": "તમારું બૅલેન્સ ઘણી ટંકશાળોમાં વહેંચાયેલું છે.",
  "wallet.svc.mint_says_spent": "ટંકશાળે જણાવ્યું કે આ ecash પહેલેથી ખર્ચાઈ ગયું છે.",
  "wallet.svc.issue_against_invoice": "Lightning ઇન્વૉઇસ સામે ecash જારી કરવું",
  "wallet.svc.pay_invoice": "Lightning ઇન્વૉઇસ ચૂકવવું",
  "wallet.svc.unknown_deposit": "અજાણ્યું ટૉપ-અપ.",
  "wallet.svc.invoice_expired_before":
    "ઇન્વૉઇસ ચૂકવાય તે પહેલાં તેની સમયસીમા સમાપ્ત થઈ ગઈ.",
  "wallet.svc.invoice_expired": "તે ઇન્વૉઇસની સમયસીમા સમાપ્ત થઈ ગઈ.",
  "wallet.svc.invoice_unpaid": "ઇન્વૉઇસ હજી ચૂકવાયું નથી.",
  "wallet.svc.payment_unknown_after":
    "{reason} ચુકવણીની સ્થિતિ અજાણ છે; આગલા રિફ્રેશ પર ફરી ચકાસાશે.",
  "wallet.svc.melt_change_pending": "તમારું ઇન્વૉઇસ ચૂકવાયું.",
  "wallet.svc.melt_change_pending_body":
    "ટંકશાળે હજી ન વપરાયેલી રૂટિંગ ફી પાછી આપી નથી. તે આગલા રિફ્રેશ પર આપમેળે મેળવાય છે, અને ત્યાં સુધી કંઈ ગુમાવાતું નથી.",
  "wallet.svc.mint_did_not_pay":
    "ટંકશાળે આ ઇન્વૉઇસ ચૂકવ્યું નહીં. તમારા બૅલેન્સમાં કોઈ ફેરફાર નથી.",
  "wallet.svc.not_an_invoice": "તે Lightning ઇન્વૉઇસ નથી.",
  "wallet.svc.not_an_invoice_body": "lnbc થી શરૂ થતું bolt11 ઇન્વૉઇસ પેસ્ટ કરો.",
  "wallet.svc.insufficient_for_invoice": "આ ઇન્વૉઇસ માટે પૂરતું બૅલેન્સ નથી.",
  "wallet.svc.coins_raced_invoice_body":
    "કંઈ કપાયું નથી અને ઇન્વૉઇસ ચૂકવાયું નથી. ફરી પ્રયાસ કરો.",
  "wallet.svc.same_mint": "બીજી ગંતવ્ય ટંકશાળ પસંદ કરો.",
  "wallet.svc.same_mint_body":
    "સ્રોત અને ગંતવ્ય એક જ ટંકશાળ છે, તેથી ખસેડવા માટે કંઈ નથી.",
  "wallet.svc.quote_failed_retried": "ભાવ નિષ્ફળ, એકત્રીકરણનો ફરી પ્રયાસ થયો",
  "wallet.svc.amount_unfit_retried":
    "રકમ બંધબેસતી ન હતી, એકત્રીકરણનો ફરી પ્રયાસ થયો",
  "wallet.svc.cannot_size": "આ ટ્રાન્સફરની રકમ નક્કી કરી શકાઈ નહીં.",
  "wallet.svc.insufficient_at_mint": "{mint} પર પૂરતું બૅલેન્સ નથી.",
  "wallet.svc.inexact_title":
    "તમારા સિક્કા ઑફલાઇન બરાબર {amount} {unit} બનાવી શકતા નથી.",
  "wallet.svc.inexact_detail":
    "તમે મોકલી શકો તે સૌથી નાનું ટોકન {spend} {unit} નું છે. ઑફલાઇન છુટ્ટા પાછા મળતા નથી, તેથી વધારાના {extra} {unit} પ્રાપ્તકર્તાને જાય છે.",
  "wallet.svc.spend_changed":
    "આ મોકલવામાં હવે {spend} {unit} લાગશે, જે તમે સંમત થયા હતા તેના કરતાં વધુ છે.",
  "wallet.svc.spend_changed_body":
    "તમે નક્કી કરી રહ્યા હતા ત્યારે તમારા સિક્કા બદલાયા. કંઈ મોકલાયું નથી. નવી રકમ જોવા માટે ફરી પ્રયાસ કરો.",
  "wallet.svc.no_single_mint":
    "કોઈ એક ટંકશાળ પાસે {amount} {unit} નથી. જુદી જુદી ટંકશાળોનું ecash એક ટોકનમાં જોડી શકાતું નથી: પહેલાં એક ટંકશાળમાં એકત્ર કરો, અથવા અલગ અલગ રકમમાં મોકલો.",
  "wallet.svc.have_tried_send":
    "તમારી પાસે {total} {unit} છે, અને તમે {amount} મોકલવાનો પ્રયાસ કર્યો.",
  "wallet.svc.invoice_needs":
    "આ ઇન્વૉઇસ માટે રૂટિંગ અનામત સહિત {total} {unit} જોઈએ, અને તમારી પાસે {balance} છે.",
  "wallet.svc.nothing_to_move": "{mint} પાસે ખસેડવા માટે કોઈ {unit} નથી.",
  "wallet.svc.consolidate_memo": "{mint} માંથી એકત્રીકરણ",
  "wallet.svc.cannot_size_detail":
    "Lightning રૂટિંગ ફી પછી, {from} માંથી {to} માં ઉપયોગી રકમ ખસેડી શકાતી નથી. તેના બદલે ચોક્કસ નાની રકમ ખસેડવાનો પ્રયાસ કરો.",
  "wallet.svc.mint_cannot": "{mint} માટે {action} શક્ય નથી.",
  "wallet.svc.no_nut": "ટંકશાળ NUT-{nut} ના સપોર્ટની જાણ કરતી નથી.",
  "wallet.svc.unknown_mint": "તે ચુકવણીમાં એવી ટંકશાળ છે જે તમે વાપરતા નથી.",
  "wallet.svc.unknown_mint_body":
    "જો તમે તેના પર વિશ્વાસ કરતા હો, તો પહેલાં જાતે ટંકશાળ ઉમેરો; તમે પસંદ ન કરેલી ટંકશાળમાંથી કંઈ રિડીમ થતું નથી.",
  "wallet.svc.locked_undelivered":
    "તેમની કી સાથે લૉક છે પરંતુ હજી પહોંચાડાયું નથી. તેને પૂરું કરવા માટે આ વ્યવહારમાંથી ટોકન શેર કરો.",
  "wallet.svc.swap_lost":
    "ટંકશાળે આ અદલાબદલી ક્યારેય પૂરી કરી નથી, તેથી તેની સામે કંઈ જારી થયું નથી.",
  "wallet.svc.mint_lost":
    "ટંકશાળે આ ટૉપ-અપ જારી કર્યું, પરંતુ તેના સિક્કા ફરી બનાવી શકાયા નહીં. તમારા રિકવરી શબ્દસમૂહમાંથી રિસ્ટોર કરવાથી તે પાછા મળે છે.",
  "wallet.svc.swap_unreadable":
    "આ અદલાબદલી એવા સ્વરૂપમાં સચવાઈ હતી જેને આ વર્ઝન ફરી ચલાવી શકતું નથી.",
  "wallet.svc.lock_in_doubt": "આ ચુકવણી થઈ હશે કે નહીં, તે નક્કી નથી.",
  "wallet.svc.lock_in_doubt_body":
    "બીજું કંઈ મોકલાયું નથી. ટંકશાળ પરિણામની પુષ્ટિ ન કરે ત્યાં સુધી સિક્કા રોકી રખાયા છે. જો ચુકવણી થઈ ગઈ હોય, તો લૉક કરેલું ટોકન તમે સોંપી શકો તે માટે “પ્રવૃત્તિ” માં દેખાય છે. જો નહીં, તો સિક્કા પાછા આવે છે.",
  "wallet.svc.send_spent_by_swap":
    "આ ટોકન મેળવાય તે પહેલાં આ સિક્કા અદલાબદલી દ્વારા તમારા વૉલેટમાં પાછા આવી ગયા, તેથી હવે તેને મેળવી શકાતું નથી. તેનું મૂલ્ય તમારા બૅલેન્સમાં છે.",
  "wallet.svc.payment_in_doubt_body":
    "ટંકશાળ પરિણામની પુષ્ટિ ન કરે ત્યાં સુધી સિક્કા રોકી રખાયા છે, જે આગલા રિફ્રેશ પર ફરી ચકાસાય છે. ત્યાં સુધી આ ઇન્વૉઇસ ફરી ન ચૂકવો.",
  "wallet.svc.mint_removed": "તમે આ ટંકશાળ દૂર કરી, તેથી હવે આના પર નજર રખાતી નથી.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "QR દ્વારા ચકાસાયેલ",
  "contacts.qr.keys_unverified": "કી પ્રાપ્ત થઈ, ચકાસાયેલ નથી",
  "contacts.qr.not_verified": "હજી ચકાસાયેલ નથી",
  "contacts.qr.message": "સંદેશ મોકલો",
  "contacts.qr.add": "સંપર્ક ઉમેરો",
  "contacts.qr.scan_title": "QR કોડ સ્કૅન કરો",
  "contacts.qr.aim": "તમારો કૅમેરા તેમના QR કોડ તરફ રાખો",
  "contacts.qr.add_desc": "મેશ પર નજીકમાં ન હોય તેવી વ્યક્તિ સુધી પહોંચો.",
  "contacts.qr.peer_id_hint":
    "પીઅર ID 16 અક્ષરનું હોય છે. સંપર્ક કોડ airhop: થી શરૂ થાય છે.",
  "contacts.qr.or_scan": "અથવા તેમનો QR સ્કૅન કરો",
  "contacts.qr.trust_note":
    "ફક્ત તમે તમારા કૅમેરાથી સ્કૅન કરો તે QR જ તેમની કી ચકાસે છે. પેસ્ટ કરેલા કોડમાં તેમની કી હોય છે, પણ તે તેમના તરફથી આવ્યો છે તેનો પુરાવો નથી.",
  "contacts.qr.peer_id": "પીઅર ID અથવા સંપર્ક કોડ",
  "contacts.qr.peer_id_placeholder": "ID અથવા સંપર્ક કોડ પેસ્ટ કરો",
  "contacts.qr.scan_camera_a11y": "કૅમેરાથી QR કોડ સ્કૅન કરો",
  "contacts.qr.scan_camera_desc": "તમારો કૅમેરા વાપરો",
  "contacts.qr.upload_a11y": "ગૅલેરીમાંથી QR છબી અપલોડ કરો",
  "contacts.qr.upload": "ગૅલેરીમાંથી અપલોડ કરો",
  "contacts.qr.upload_desc": "સાચવેલી QR છબી પસંદ કરો",
  "contacts.qr.scan_a11y": "QR કોડ સ્કૅન કરીને સંપર્ક ઉમેરો",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "16 અક્ષરનું પીઅર ID, airhop://peer/… લિંક, અથવા સંપર્ક કોડ પેસ્ટ કરો.",
  "contacts.scan.camera_label": "કૅમેરા ઍક્સેસ",
  "contacts.scan.camera_purpose": "સંપર્કનો QR કોડ સ્કૅન કરવા",
  "contacts.scan.camera_needed":
    "સ્કૅન કરવા માટે કૅમેરા ઍક્સેસ જરૂરી છે. તમે હજી પણ પીઅર ID થી ઉમેરી શકો છો.",
  "contacts.scan.camera_failed":
    "કૅમેરા શરૂ કરી શકાયો નહીં. કૅમેરા વાપરતી બીજી ઍપ બંધ કરો અને ફરી પ્રયાસ કરો.",
  "contacts.scan.photo_label": "ફોટો ઍક્સેસ",
  "contacts.scan.photo_purpose": "તમે સાચવેલો QR કોડ સ્કૅન કરવા",
  "contacts.scan.photo_needed":
    "છબી પસંદ કરવા માટે ફોટો ઍક્સેસ જરૂરી છે. તમે હજી પણ પીઅર ID થી ઉમેરી શકો છો.",
  "contacts.scan.no_qr": "તે છબીમાં કોઈ Airhop QR કોડ મળ્યો નહીં.",
  "contacts.scan.unreadable": "તે છબીમાંથી QR કોડ વાંચી શકાયો નહીં.",
  "contacts.scan.bitchat_expired":
    "તે bitchat કોડની સમયસીમા સમાપ્ત થઈ ગઈ છે. તેમને તેમનો QR ફરી ખોલવા કહો.",
  "contacts.scan.tampered":
    "આ QR કોડ અમાન્ય છે: તેની કી સાચી નથી. તેની સાથે ચેડાં થયાં હોઈ શકે.",
  "contacts.scan.key_conflict":
    "તમારી પાસે તેમની જુદી કી પહેલેથી છે, તેથી કંઈ બદલાયું નહીં. તેને બદલવા માટે રૂબરૂ તેમનો કોડ સ્કૅન કરો.",
  "contacts.scan.already_added": "પહેલેથી તમારા સંપર્કોમાં છે",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "કૅમેરા ઍક્સેસની રાહ જોવાય છે…",
  "contacts.verify.camera_off": "કૅમેરા બંધ છે",
  "contacts.verify.open_settings": "સેટિંગ ખોલો",
  "contacts.verify.verified": "ચકાસાયેલ",
  "contacts.verify.different": "જુદો સંપર્ક",
  "contacts.verify.scan_again": "ફરી સ્કૅન કરો",
  "contacts.verify.failed": "ચકાસી શકાયું નહીં",
  "contacts.verify.done": "થઈ ગયું",
  "contacts.verify.title": "{name} ને ચકાસો",
  "contacts.verify.aim": "તમારો કૅમેરા તેમના QR કોડ તરફ રાખો",
  "contacts.verify.camera_off_body":
    "QR દ્વારા ચકાસવા માટે સેટિંગમાં કૅમેરા ઍક્સેસ ચાલુ કરો.",
  "contacts.verify.match_body":
    "{name} ની કી મેળ ખાય છે. તમે આ સંપર્ક પર વિશ્વાસ કરી શકો છો.",
  "contacts.verify.different_body":
    "આ QR બીજા કોઈનો છે. {name} ને તેમનો પોતાનો કોડ બતાવવા કહો.",
  "contacts.verify.tampered_body":
    "આ QR સાથે ચેડાં થયાં હોય તેવું લાગે છે: તેની કી સાચી નથી.",
  "contacts.verify.choose_title": "તમે કેવી રીતે ચકાસવા ઇચ્છો છો?",
  "contacts.verify.choose_body":
    "બંને રીત પુષ્ટિ કરે છે કે આ ફોન પરની કી ખરેખર {name} ની જ છે.",
  "contacts.verify.method_scan": "તેમનો કોડ સ્કૅન કરો",
  "contacts.verify.method_scan_sub": "તેઓ અહીં તમારી સાથે છે",
  "contacts.verify.method_compare": "કોડ સરખાવો",
  "contacts.verify.method_compare_sub": "કૉલ પર એકબીજાને વાંચી સંભળાવો",
  "contacts.verify.no_keys":
    "આ સંપર્કની હજી કોઈ કી નથી. તેમને સંદેશ મોકલો, અથવા મળો ત્યારે તેમનો કોડ સ્કૅન કરો.",
  "contacts.verify.compare_title": "આ એકબીજાને વાંચી સંભળાવો",
  "contacts.verify.compare_body":
    "તમારો કોડ {name} ને વાંચી સંભળાવો જેથી તેઓ તેમના ફોન પર તેને ચકાસી શકે. પછી તેઓ વાંચે તે કોડને અહીં બતાવેલા તેમના કોડ સાથે ચકાસો. તમે બંને પોતાના ફોન પર એકબીજાને ચકાસાયેલ તરીકે ચિહ્નિત કરો. bitchat આવા કોઈ શબ્દો બતાવતું નથી, તેથી તેના બદલે તેમનો કોડ સ્કૅન કરો.",
  "contacts.verify.your_code": "તમારો કોડ",
  "contacts.verify.their_code": "તેમનો કોડ",
  "contacts.verify.codes_match": "તેમનો કોડ મેળ ખાય છે",
  "contacts.verify.codes_differ": "તેમનો કોડ મેળ ખાતો નથી",
  "contacts.verify.codes_differ_body":
    "આ ફોન પરની કી કદાચ {name} ની ન હોય. આ ચેટ પર વિશ્વાસ કરતા પહેલાં રૂબરૂ તેમનો કોડ સ્કૅન કરો.",
  "contacts.verify.compared_body":
    "{name} એ વાંચેલો કોડ મેળ ખાય છે, તેથી તેઓ આ ફોન પર ચકાસાયેલ છે. તેઓ તેમના ફોન પર તમને ચકાસાયેલ તરીકે ચિહ્નિત કરે છે.",

  // ---- Settings: shared chrome ----
  "settings.back": "પાછળ જાઓ",
  "settings.opens_externally": "{label}, ઍપની બહાર ખૂલે છે",
  "settings.share_peer_id": "તમારું પીઅર ID શેર કરો",
  "settings.share_id_short": "ID શેર કરો",
  "settings.share_app": "Airhop ઍપ શેર કરો",
  "settings.share_app_short": "ઍપ શેર કરો",
  "settings.share_app_dialog": "Airhop મેળવો",
  "settings.share_app_unsupported": "આ ઇન્સ્ટૉલ શેર કરી શકાતું નથી",
  "settings.share_app_unsupported_body":
    "Airhop ની આ કૉપિ ઘણા ભાગોમાં ઇન્સ્ટૉલ થયેલી છે અને એક ફાઇલ તરીકે શેર કરી શકાતી નથી. તેના બદલે GitHub Releases પરથી એક-ફાઇલ વર્ઝન ડાઉનલોડ કરો.",
  "settings.peer_id_sheet.title": "તમારું પીઅર ID",
  "settings.peer_id_sheet.copy": "પીઅર ID કૉપિ કરો",
  "settings.peer_id_sheet.note":
    "આ ત્યારે જ કામ કરે છે જ્યારે તમે બંને બ્લૂટૂથ રેન્જમાં હો. કોઈ તમને ગમે ત્યાંથી સંદેશ મોકલી શકે તે માટે, તેના બદલે તમારો QR કોડ શેર કરો.",

  // ---- Settings: search ----
  "settings.search.placeholder": "સેટિંગ શોધો…",
  "settings.search.a11y": "સેટિંગ શોધો",
  "settings.search.close": "શોધ બંધ કરો",
  "settings.search.clear": "શોધ સાફ કરો",
  "settings.search.hint": "કોઈ પણ સેટિંગને તેના નામથી શોધો, તે ગમે ત્યાં હોય.",
  "settings.search.no_results": "“{query}” સાથે મેળ ખાતું કોઈ સેટિંગ નથી",

  // ---- Settings: hub rows ----
  "settings.section.general": "સામાન્ય",
  "settings.section.general_desc": "વૈકલ્પિક સુવિધાઓ, મોકલવાનું પૂર્વવત્, મીડિયા, રીસેટ",
  "settings.section.privacy": "ગોપનીયતા અને સુરક્ષા",
  "settings.section.privacy_desc": "ઍપ લૉક, નોટિફિકેશન, બ્લૉક કરેલ લોકો",
  "settings.section.network": "નેટવર્ક અને રિલે",
  "settings.section.network_desc": "ઇન્ટરનેટ માર્ગ, Nostr રિલે, bitchat સુસંગતતા",
  "settings.section.storage": "સ્ટોરેજ અને ડેટા",
  "settings.section.storage_desc": "વપરાશ અને અસ્થાયી ફાઇલો",
  "settings.section.permissions": "પરવાનગીઓ",
  "settings.section.permissions_desc": "બ્લૂટૂથ, લોકેશન, નોટિફિકેશન, કૅમેરા, માઇક",
  "settings.section.diagnostics": "ટેક્નિકલ માહિતી",
  "settings.section.diagnostics_desc": "કનેક્શનની સ્થિતિ અને નજીકના ડિવાઇસ",
  "settings.section.appearance": "દેખાવ",
  "settings.section.appearance_desc": "થીમ અને ભાષા",
  "settings.section.help": "સહાય અને પ્રતિસાદ",
  "settings.section.help_desc": "અમારો સંપર્ક કરો, બગની જાણ કરો અથવા FAQ વાંચો",
  "settings.section.support": "સમર્થન",
  "settings.section.support_desc": "વિકાસ ચાલુ રાખવામાં મદદ કરો",
  "settings.section.about": "વિશે",
  "settings.section.about_desc": "વર્ઝન, ફેરફારોની સૂચિ અને સોર્સ",

  // ---- Settings: group headings ----
  "settings.group.messages": "સંદેશા",
  "settings.group.media": "મીડિયા",
  "settings.group.reset": "રીસેટ",
  "settings.group.always_on": "હંમેશાં ચાલુ",
  "settings.group.lock": "ઍપ લૉક",
  "settings.group.notifications": "નોટિફિકેશન",
  "settings.group.blocked": "બ્લૉક કરેલ",
  "settings.group.internet": "ઇન્ટરનેટ",
  "settings.group.local": "સ્થાનિક",
  "settings.group.transports": "માધ્યમો",
  "settings.group.nearby": "નજીક",
  "settings.group.sync": "સિંક",
  "settings.group.theme": "થીમ",
  "settings.group.language": "ભાષા",

  // ---- Settings: general ----
  "settings.general.undo": "મોકલવાનું પૂર્વવત્",
  "settings.general.undo_a11y": "મોકલવાનું પૂર્વવત્ કરો: {value}",
  "settings.general.quality_a11y": "અપલોડની ગુણવત્તા {value} પર સેટ કરો",
  "settings.general.undo_desc":
    "મોકલેલો સંદેશ થોડી વાર રોકી રાખે છે, જેથી તે જાય તે પહેલાં તમે તેને પાછો લઈ શકો",
  "settings.general.undo_off_desc": "તરત મોકલો, પૂર્વવત્ નહીં",
  "settings.general.undo_2": "2 સેકન્ડ",
  "settings.general.undo_2_desc": "પાછું લેવાની ઝડપી તક",
  "settings.general.undo_10": "10 સેકન્ડ",
  "settings.general.undo_10_desc": "સૌથી લાંબો સમય",
  "settings.general.quality": "અપલોડની ગુણવત્તા",
  "settings.general.quality_desc":
    "તમારા કૅમેરા અથવા ગૅલેરીમાંથી મોકલેલા ફોટા પર લાગુ થાય છે. દરેક ફોટો કોઈ પણ રીતે મેશને અનુરૂપ બનાવાય છે.",
  "settings.general.quality_low": "ઓછી",
  "settings.general.quality_low_desc": "સૌથી નાના ફોટા, મોકલવામાં સૌથી ઝડપી",
  "settings.general.quality_medium": "મધ્યમ",
  "settings.general.quality_medium_desc": "વિગત અને ઝડપ વચ્ચે સંતુલન",
  "settings.general.quality_high": "ઊંચી",
  "settings.general.quality_high_desc": "સૌથી વધુ વિગત રાખે છે",
  "settings.general.show_media": "મીડિયા આપમેળે બતાવો",
  "settings.general.show_media_desc":
    "ફોટા અને વીડિયો ચેટમાં દેખાય છે, અથવા ટૅપ કર્યા પછી જ દેખાય છે",
  "settings.general.spam_filter": "સ્પામ ફિલ્ટર",
  "settings.general.spam_filter_desc":
    "ખૂબ ઝડપથી પોસ્ટ કરતા, પોતાની વાત દોહરાવતા અથવા લિંકનો ભરાવો કરતા લોકોના જાહેર સંદેશા છુપાવે છે. ખાનગી સંદેશા ક્યારેય ફિલ્ટર થતા નથી.",
  "settings.general.reset": "સેટિંગ રીસેટ કરો",
  "settings.general.media_retention": "મીડિયા કેટલો સમય રાખવું",
  "settings.general.media_retention_desc":
    "ફોટા, વીડિયો, વૉઇસ નોટ અને ફાઇલો પસંદ કરેલા સમય પછી ડિલીટ થાય છે",
  "settings.general.media_retention_sheet":
    "મીડિયા આ ડિવાઇસ પર કેટલો સમય રહે તે પસંદ કરો. ડિલીટ થયેલું મીડિયા પાછું મેળવી શકાતું નથી.",
  "settings.general.retention_7_desc":
    "સૌથી ઓછું પાછળ રહે છે. જો ફોન પોતે જ જોખમ હોય તો શ્રેષ્ઠ.",
  "settings.general.retention_14_desc":
    "સિગ્નલથી એક કે બે અઠવાડિયાં દૂર રહેવા માટે વચલો રસ્તો.",
  "settings.general.retention_30_desc":
    "વાતચીત સૌથી લાંબો સમય વાંચી શકાય છે, અને ફોનમાં સૌથી વધુ રહે છે.",
  "settings.general.message_retention": "અદૃશ્ય થતા સંદેશા",
  "settings.general.message_retention_default": "નવી ચેટ માટે ડિફૉલ્ટ ટાઇમર",
  "settings.general.message_retention_default_desc":
    "નવા સીધા સંદેશા માટે, અને આ ફોન પરના રૂમ, ચેનલ અને ગ્રુપ માટે",
  "settings.general.message_retention_default_sheet":
    "નવા સીધા સંદેશા આ ટાઇમરથી શરૂ થાય છે, અને બંનેમાંથી કોઈ પણ વ્યક્તિ ચેટમાં તેને બદલી શકે છે. રૂમ, ચેનલ અને ગ્રુપ ફક્ત આ ફોન પર તેને અનુસરે છે, દરેક સંદેશ આવ્યો ત્યારથી ગણીને. સ્ક્રીનશૉટ રોકી શકાતા નથી, અને સીધા સંદેશમાં તમને મોકલેલી ચુકવણીઓ તમે મેળવો નહીં ત્યાં સુધી રહે છે.",
  "settings.general.message_retention_off_desc":
    "તમે ચેટ સાફ કરો કે છોડો ત્યાં સુધી સંદેશા રહે છે",
  "settings.general.message_retention_1_desc":
    "સૌથી ઓછું પાછળ રહે છે, જો ફોન પોતે જ જોખમ હોય",
  "settings.general.message_retention_7_desc":
    "વાંચી લેવા માટે એક અઠવાડિયું, પછી ગાયબ",
  "settings.general.message_retention_30_desc":
    "વાતચીત સૌથી લાંબો સમય વાંચી શકાય છે",
  "settings.general.message_retention_confirm_title": "જૂના સંદેશા ડિલીટ કરીએ?",
  "settings.general.message_retention_confirm_1":
    "રૂમ, ચેનલ, ગ્રુપ અને સ્થળ ચેનલમાંથી શરૂ થયેલી ચેટમાંના 1 દિવસથી જૂના સંદેશા તેમના મીડિયા સાથે હમણાં જ આ ફોનમાંથી ડિલીટ થશે. બીજા સીધા સંદેશા પોતાના ટાઇમર રાખે છે. આ પૂર્વવત્ કરી શકાતું નથી.",
  "settings.general.message_retention_confirm_7":
    "રૂમ, ચેનલ, ગ્રુપ અને સ્થળ ચેનલમાંથી શરૂ થયેલી ચેટમાંના 7 દિવસથી જૂના સંદેશા તેમના મીડિયા સાથે હમણાં જ આ ફોનમાંથી ડિલીટ થશે. બીજા સીધા સંદેશા પોતાના ટાઇમર રાખે છે. આ પૂર્વવત્ કરી શકાતું નથી.",
  "settings.general.message_retention_confirm_30":
    "રૂમ, ચેનલ, ગ્રુપ અને સ્થળ ચેનલમાંથી શરૂ થયેલી ચેટમાંના 30 દિવસથી જૂના સંદેશા તેમના મીડિયા સાથે હમણાં જ આ ફોનમાંથી ડિલીટ થશે. બીજા સીધા સંદેશા પોતાના ટાઇમર રાખે છે. આ પૂર્વવત્ કરી શકાતું નથી.",
  "settings.general.reset_desc":
    "પસંદગીઓને ડિફૉલ્ટ પર પાછી લાવે છે, તમારી ઓળખ, સંદેશા, સંપર્કો અને વૉલેટને અડ્યા વિના",
  "settings.general.reset_title": "સેટિંગ રીસેટ કરીએ?",
  "settings.general.reset_body":
    "પસંદગીઓ ડિફૉલ્ટ પર પાછી જાય છે, જેમાં દેખાવ, ભાષા, નોટિફિકેશન, મોકલવાનું પૂર્વવત્ અને કનેક્ટિવિટી (ગેટવે, બ્રિજ, રિલે) સામેલ છે. ઍપ લૉક, સંદેશા અને મીડિયા કેટલો સમય રખાય છે, ઇન્ટરનેટ સ્વિચ, Tor અને તેના બ્રિજ, અને તમારી સ્થિતિ જેમ સેટ છે તેમ રહે છે. તમારી ઓળખ, સંદેશા, સંપર્કો અને વૉલેટને કંઈ થતું નથી.",
  "settings.general.reset_confirm": "રીસેટ કરો",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "ફૉરવર્ડ સિક્રસી",
  "settings.security.forward_secrecy_desc":
    "સીધા સંદેશા માટે Double Ratchet હંમેશાં ચાલુ છે",
  "settings.security.signed_packets": "સહી કરેલાં પૅકેટ",
  "settings.security.signed_packets_desc": "દરેક પૅકેટ પર Ed25519 સહી હોય છે",
  "settings.security.hide_previews": "નોટિફિકેશનના પ્રીવ્યૂ છુપાવો",
  "settings.security.hide_previews_desc":
    "મોકલનાર અને સંદેશને તમારી લૉક સ્ક્રીનથી દૂર રાખે છે, જે તેમને અનલૉક કર્યા વિના બતાવે છે",
  "settings.security.ring_alerts": "ઘંટડી અલર્ટ",
  "settings.security.ring_alerts_desc":
    "ઘંટડી માટેની મુખ્ય સ્વિચ. બંધ હોય ત્યારે દરેક ઘંટડી એકસાથે નકારાય છે, ભલે તમે અલગ અલગ સંપર્કોને ગમે તે મંજૂરી આપી હોય.",
  "settings.security.background_notice": "બૅકગ્રાઉન્ડ નોટિફિકેશન",
  "settings.security.background_notice_desc":
    "તેને શાંત કરો અથવા છુપાવો. સંદેશાના અલર્ટ ચાલુ રહે છે.",
  "settings.security.no_blocked": "કોઈ બ્લૉક કરેલ વ્યક્તિ નથી",
  "settings.security.no_blocked_desc":
    "બ્લૉક કરેલ લોકો તમને સંદેશ મોકલી શકતા નથી કે “મેશ” ટૅબ પર દેખાતા નથી",
  "settings.security.unblock_title": "આ વ્યક્તિને અનબ્લૉક કરો",
  "settings.security.unblock": "અનબ્લૉક કરો",
  "settings.security.unblock_peer": "{name} ને અનબ્લૉક કરો",
  "settings.security.unblock_body":
    "{name} તમને ફરી સંદેશ મોકલી શકશે અને નજીક હશે ત્યારે “મેશ” ટૅબ પર ફરી દેખાશે.",
  "settings.security.app_lock": "Airhop લૉક કરો",
  "settings.security.app_lock_desc":
    "Airhop ખોલવા માટે તમારા ફોનનું સ્ક્રીન લૉક (Face ID, ફિંગરપ્રિન્ટ અથવા પાસકોડ) માગો. જો ક્યારેય સ્ક્રીન લૉક કાઢી નખાય, તો તમને બહાર લૉક કરવાને બદલે આ પોતે બંધ થઈ જાય છે.",
  "settings.security.app_lock_auth_prompt":
    "ઍપ લૉક ચાલુ કરવા માટે આ તમે જ છો તેની પુષ્ટિ કરો",
  "settings.security.app_lock_after": "આપમેળે લૉક કરો",
  "settings.security.app_lock_after_desc":
    "ફરી પૂછે તે પહેલાં Airhop બૅકગ્રાઉન્ડમાં કેટલો સમય રહી શકે.",
  "settings.security.lock_immediately": "તરત",
  "settings.security.lock_after_1m": "1 મિનિટ પછી",
  "settings.security.lock_after_5m": "5 મિનિટ પછી",
  "settings.security.lock_after_30m": "30 મિનિટ પછી",
  "settings.security.app_lock_no_screen_lock": "પહેલાં સ્ક્રીન લૉક સેટ કરો",
  "settings.security.app_lock_no_screen_lock_body":
    "ઍપ લૉક તમારા ફોનના પોતાના સ્ક્રીન લૉકથી Airhop ખોલે છે, અને આ ફોનમાં કોઈ સ્ક્રીન લૉક નથી. ફોનના સેટિંગમાં પાસકોડ, PIN અથવા પૅટર્ન ઉમેરો, પછી આ ચાલુ કરો.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "ઇન્ટરનેટ માર્ગ",
  "settings.network.internet_desc":
    "મેશના લોકો રેન્જની બહાર હોય ત્યારે Nostr રિલે દ્વારા ચાલુ રાખો",
  "settings.network.internet_off_title": "ઇન્ટરનેટ બંધ કરીએ?",
  "settings.network.internet_off_body":
    "Airhop ફક્ત બ્લૂટૂથ પર ચાલશે. તે કોઈ પણ Nostr રિલેનો સંપર્ક કરવાનું બંધ કરે છે, અને ઇન્ટરનેટ ફરી ચાલુ ન થાય ત્યાં સુધી Tor, ઇન્ટરનેટ ગેટવે અને મેશ બ્રિજ થોભી જાય છે. નજીકની બ્લૂટૂથ ચેટ ચાલુ રહે છે.",
  "settings.network.turn_off": "બંધ કરો",
  "settings.network.discovery": "જીઓ-રિલે શોધ",
  "settings.network.discovery_desc":
    "300+ વિતરિત રિલેમાંથી લોકેશન ખાના માટે સૌથી નજીકના રિલે આપમેળે પસંદ કરે છે",
  "settings.network.discovery_needs_relay": "પહેલાં કસ્ટમ રિલે ઉમેરો",
  "settings.network.discovery_needs_relay_body":
    "આપમેળે શોધ જ Airhop ને સૌથી નજીકના રિલે તરફ દોરે છે. તમે નીચે તમારા પોતાના રિલે પિન કર્યા હોય ત્યારે જ તેને બંધ કરવાનો અર્થ છે, તેથી પહેલાં ઓછામાં ઓછો એક ઉમેરો.",
  "settings.network.custom_only_title": "ફક્ત તમારા કસ્ટમ રિલે વાપરીએ?",
  "settings.network.custom_only_body":
    "સ્થળ ચેનલ અને મેશ બ્રિજ સૌથી નજીકના રિલે આપમેળે પસંદ કરવાનું બંધ કરશે અને ફક્ત તમે ઉમેરેલા રિલે વાપરશે. આનાથી પહોંચ ઘટી શકે છે, અને તમે bitchat વપરાશકર્તાઓને મળવાનું બંધ કરી શકો છો, જેઓ સૌથી નજીકના રિલે પર ભેગા થાય છે.",
  "settings.network.custom": "કસ્ટમ રિલે",
  "settings.network.custom_desc":
    "સ્થળ ચેનલ અને મેશ બ્રિજ માટે તમારા પોતાના રિલે ઉમેરો",
  "settings.network.dm_relays": "સંદેશ રિલે",
  "settings.network.dm_relays_desc":
    "સીધા સંદેશા અને ખાનગી ચેનલ હંમેશાં આ જ વાપરે છે. કસ્ટમ રિલે તેમને બદલતા નથી.",
  "settings.network.discovery_back_on": "જીઓ-રિલે શોધ ફરી ચાલુ",
  "settings.network.discovery_back_on_body":
    "તે તમારો છેલ્લો કસ્ટમ રિલે હતો. સ્થળ ચેનલને પ્રકાશિત કરવા માટે કોઈ જગ્યા જોઈએ, તેથી Airhop ફરીથી સૌથી નજીકના રિલે આપમેળે પસંદ કરી રહ્યું છે.",
  "settings.network.add_relay": "રિલે ઉમેરો",
  "settings.network.remove_relay": "{url} દૂર કરો",
  "settings.network.add_short": "ઉમેરો",
  "settings.network.relay_duplicate": "તે રિલે પહેલેથી તમારી સૂચિમાં છે.",
  "settings.network.relay_invalid":
    "માન્ય રિલે હોસ્ટ દાખલ કરો, જેમ કે relay.example.com. રિલે ડિફૉલ્ટ પોર્ટ ન વાપરતો હોય ત્યારે જ પોર્ટ જોઈએ. IP સરનામાં અને સ્થાનિક નામોની મંજૂરી નથી.",
  "settings.network.lan": "સ્થાનિક નેટવર્ક",
  "settings.network.lan_desc":
    "એક જ વાઇ-ફાઇ પરના લોકો સુધી પહોંચો, iPhone અને Android વચ્ચે પણ. નેટવર્ક પરના બીજા ડિવાઇસ જોઈ શકે છે કે તમે Airhop ચલાવી રહ્યા છો.",
  "settings.network.lan_searching": "આ નેટવર્ક પર કોઈ Airhop ડિવાઇસ નથી",
  "settings.network.lan_active": "આ નેટવર્ક પર કનેક્ટ થયેલ",
  "settings.network.lan_unavailable": "વાઇ-ફાઇ નેટવર્ક પર નથી",
  "settings.network.lan_permission": "Airhop માટે સ્થાનિક નેટવર્ક ઍક્સેસ બંધ છે",
  "settings.network.lan_unsupported": "આ ડિવાઇસ પર ઉપલબ્ધ નથી",
  "settings.network.lan_foreground":
    "Airhop બૅકગ્રાઉન્ડમાં હોય ત્યારે થોભે છે. બ્લૂટૂથ ચાલુ રહે છે.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "એક જ પ્લેટફોર્મના બે ફોન વચ્ચે ફોટા અને ફાઇલોની ઝડપી ટ્રાન્સફર. બ્લૂટૂથ કોઈ પણ રીતે બધું પહોંચાડે છે.",
  "settings.network.wifi_unstable":
    "થોભાવેલ. તે આ ફોન પર વાઇ-ફાઇમાં વારંવાર ખલેલ પહોંચાડતું હતું. ફરી પ્રયાસ કરવા માટે તેને બંધ કરીને ચાલુ કરો.",
  "settings.network.wifi_pair": "જોડી બનાવવી",
  "settings.network.wifi_paired": "જોડી બનાવેલાં ડિવાઇસ",
  "settings.network.wifi_pair_find": "ડિવાઇસ શોધો",
  "settings.network.wifi_pair_find_desc":
    "પોતાને દેખાડી રહેલો નજીકનો iPhone શોધો. બંને ફોનમાં iOS 26 કે તે પછીનું વર્ઝન જોઈએ.",
  "settings.network.wifi_pair_show": "આ iPhone બતાવો",
  "settings.network.wifi_pair_show_desc":
    "નજીકના iPhone ને આ ફોન શોધવા દો. એક જણ શોધે, બીજો બતાવે, એક જ સમયે.",
  "settings.network.wifi_pair_find_action": "નજીકનો iPhone પસંદ કરો",
  "settings.network.wifi_pair_show_action": "આ iPhone ને શોધી શકાય તેવો બનાવો",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware હમણાં ઉપલબ્ધ નથી",
  "settings.network.wifi_pair_forget": "સેટિંગ ઍપમાં જોડી દૂર કરો",
  "settings.network.bitchat": "bitchat સુસંગતતા",
  "settings.network.bitchat_desc":
    "bitchat જેવું જ BLE મેશ, પૂરેપૂરું સુસંગત. આ હંમેશાં ચાલુ છે અને બંધ કરી શકાતું નથી.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "બૅકગ્રાઉન્ડમાં ચલાવો",
  "settings.conn.background_desc": "Airhop બંધ હોય ત્યારે પણ મેશ ચાલુ રાખો",
  "settings.conn.background_on_title": "મેશ ચાલુ રાખીએ?",
  "settings.conn.background_on_body":
    "Airhop બંધ હોય ત્યારે પણ સંદેશા આગળ મોકલે છે અને પ્રાપ્ત કરે છે, જેથી તમે દૂર હો ત્યારે પણ સંદેશા આવે. તે દરમિયાન Android એક ચાલુ નોટિફિકેશન બતાવે છે.",
  "settings.conn.background_off_title": "Airhop બંધ થાય ત્યારે મેશ બંધ કરીએ?",
  "settings.conn.background_off_body":
    "Airhop ખુલ્લું હોય ત્યારે જ સંદેશા આવશે, અને આ ફોન નજીકના લોકો માટે સંદેશા આગળ મોકલવાનું બંધ કરશે. ચાલુ નોટિફિકેશન દૂર થઈ જાય છે.",
  "settings.conn.autostart": "આપમેળે શરૂ કરો",
  "settings.conn.autostart_desc": "તમારો ફોન ફરી શરૂ થાય પછી મેશ ફરી શરૂ કરો",
  "settings.conn.autostart_on_title": "ફરી શરૂ થયા પછી Airhop શરૂ કરીએ?",
  "settings.conn.autostart_on_body":
    "તમારો ફોન હવે પછી ફરી શરૂ થાય ત્યારે Airhop પોતે શરૂ થાય છે અને મેશમાં ફરી જોડાય છે, અને ત્યાં સુધી કોઈ નોટિફિકેશન નહીં હોય. કેટલીક ફોન કંપનીઓ આને અટકાવે છે, સિવાય કે તમે તેમના પોતાના બૅટરી સેટિંગમાં પણ તેની મંજૂરી આપો.",
  "settings.conn.autostart_off_title": "ફરી શરૂ થયા પછી શરૂ થવાનું બંધ કરીએ?",
  "settings.conn.autostart_off_body":
    "તમારો ફોન ફરી શરૂ થયા પછી, તમે જાતે ન ખોલો ત્યાં સુધી Airhop બંધ રહે છે.",
  "settings.conn.live_voice": "લાઇવ અવાજ",
  "settings.conn.live_voice_desc": "વૉકી-ટૉકીની જેમ નજીકના લોકો સાથે વાત કરો",
  "settings.conn.live_voice_on_title": "લાઇવ અવાજ ચાલુ કરીએ?",
  "settings.conn.live_voice_on_body":
    "માઇક દબાવી રાખવાથી તમે બોલો તેમ તમારો અવાજ બ્લૂટૂથ રેન્જમાંના દરેકને પહોંચે છે, અને તેમનો અવાજ તમારા ફોન પર વાગે છે. તમે છોડો ત્યારે એ જ ઑડિયો વૉઇસ નોટ તરીકે પણ મોકલાય છે.",
  "settings.conn.live_voice_off_title": "લાઇવ અવાજ બંધ કરીએ?",
  "settings.conn.live_voice_off_body":
    "તમે હવે લાઇવ વાત કરી શકશો નહીં, અને બીજાઓનો લાઇવ અવાજ વાગશે નહીં. તે હજી પણ વૉઇસ નોટ તરીકે આવે છે.",
  "settings.conn.live_video": "લાઇવ વીડિયો",
  "settings.conn.live_video_desc":
    "તમારો કૅમેરા નજીકના લોકોને સ્ટ્રીમ કરો, અને તેમનો જુઓ",
  "settings.conn.live_video_on_title": "લાઇવ વીડિયો ચાલુ કરીએ?",
  "settings.conn.live_video_on_body":
    "તમે કૅમેરાથી બ્લૂટૂથ રેન્જમાંના લોકો માટે લાઇવ થઈ શકો છો, અને તેમની સ્ટ્રીમ તમારી ચેટમાં દેખાય છે અને આ ફોન પર રેકૉર્ડ થાય છે.",
  "settings.conn.live_video_off_title": "લાઇવ વીડિયો બંધ કરીએ?",
  "settings.conn.live_video_off_body":
    "તમે હવે લાઇવ થઈ શકશો નહીં, અને બીજાઓની સ્ટ્રીમ બતાવાશે નહીં કે રેકૉર્ડ થશે નહીં. ટૂંકી સ્ટ્રીમ હજી પણ સામાન્ય વીડિયો તરીકે આવે છે.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Tor રાઉટિંગ",
  "settings.conn.tor_desc": "વધારાની ગોપનીયતા માટે Nostr ટ્રાફિક Tor દ્વારા મોકલો",
  "settings.conn.tor_on_title": "Nostr ટ્રાફિક Tor દ્વારા મોકલીએ?",
  "settings.conn.tor_on_body":
    "Nostr રિલે તમારું IP સરનામું જોઈ શકતા નથી. કનેક્ટ થવામાં વધુ સમય લાગે છે અને સંદેશા ધીમા આવે છે. બ્લૂટૂથ પર કોઈ અસર થતી નથી.",
  "settings.conn.tor_off_title": "Tor રાઉટિંગ બંધ કરીએ?",
  "settings.conn.tor_off_body":
    "Nostr ટ્રાફિક ફરી તમારા સામાન્ય કનેક્શન પર જાય છે, તેથી રિલે ફરી તમારું IP સરનામું જુએ છે. બ્લૂટૂથ પર કોઈ પણ રીતે અસર થતી નથી.",
  "settings.conn.tor_unavailable": "આ બિલ્ડમાં Tor રાઉટિંગ ઉપલબ્ધ નથી.",
  "settings.conn.tor_timeout":
    "Tor હજી કનેક્ટ થયું નથી. તે ચાલુ રહે છે અને પ્રયાસ કરતું રહે છે. તે રાઉટિંગ કરતું થાય ત્યારે, અથવા આ નેટવર્ક તેને અટકાવતું હોય તો, “મેશ” ટૅબ જણાવશે.",
  "settings.conn.tor_failed":
    "Tor શરૂ કરી શકાયું નહીં. થોડી વાર પછી ફરી પ્રયાસ કરો.",
  "settings.conn.tor_bad_bridges":
    "Tor આ બ્રિજ લાઇન વાપરી શક્યું નહીં. તેમને તપાસો, અથવા બીજું કનેક્શન પસંદ કરો.",
  "settings.conn.tor_port_busy":
    "Tor ને જોઈતો પોર્ટ બીજી ઍપ વાપરી રહી છે, ઘણી વાર Tor ચલાવતી બીજી ઍપ. તેને બંધ કરો, પછી ફરી પ્રયાસ કરો.",
  "settings.tor.status": "Tor ની સ્થિતિ",
  "settings.tor.connection": "કનેક્શન",
  "settings.tor.mode_off": "સીધું",
  "settings.tor.mode_off_desc":
    "સીધું Tor સાથે કનેક્ટ થાય છે. સૌથી ઝડપી, પણ આ નેટવર્ક પર નજર રાખનાર કોઈ પણ જોઈ શકે છે કે તમે Tor વાપરો છો.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "તમે Tor વાપરો છો તે છુપાવે છે, અને જ્યાં બ્રિજ અટકાવેલા હોય ત્યાં પણ કામ કરતું રહે છે. કનેક્ટ થવામાં સૌથી ધીમું.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "તમે Tor વાપરો છો તે છુપાવે છે. Snowflake કરતાં ઝડપી, પણ આ બ્રિજ જાહેર છે અને કેટલાંક નેટવર્ક તેમને અટકાવે છે.",
  "settings.tor.mode_custom": "કસ્ટમ બ્રિજ",
  "settings.tor.mode_custom_desc":
    "bridges.torproject.org પરથી obfs4 અથવા WebTunnel બ્રિજ લાઇન વાપરો. બીજા વિકલ્પો નિષ્ફળ જાય ત્યારે આ અજમાવો.",
  "settings.tor.custom_placeholder": "દરેક લાઇનમાં એક બ્રિજ લાઇન પેસ્ટ કરો",
  "settings.tor.custom_apply_hint": "કનેક્ટ કરવા માટે બૉક્સની બહાર ટૅપ કરો.",
  "settings.tor.custom_empty": "પહેલાં ઓછામાં ઓછી એક બ્રિજ લાઇન ઉમેરો.",
  "settings.tor.recovered":
    "ગયા વખતે Tor પૂરું શરૂ થયું ન હતું, તેથી ઇન્ટરનેટ ટ્રાફિક થોભાવેલ છે. ફરી પ્રયાસ કરો, અથવા તેના વિના ઑનલાઇન જવા માટે Tor બંધ કરો.",
  "settings.tor.retry": "ફરી પ્રયાસ કરો",
  "settings.conn.mint_clearnet": "ટંકશાળનો ટ્રાફિક Tor વિના મંજૂર કરો",
  "settings.conn.mint_clearnet_desc":
    "iOS પર Tor ફક્ત Nostr ને આવરે છે. ટંકશાળની વિનંતીઓ અટકાવવા માટે બંધ રાખો. મેશ પરનું ecash કોઈ પણ રીતે કામ કરતું રહે છે.",
  "settings.conn.gateway": "ઇન્ટરનેટ ગેટવે",
  "settings.conn.gateway_desc":
    "નજીકના ઑફલાઇન ફોનને તમારું કનેક્શન આપો, જેથી તે હજી પણ સ્થળ ચેનલ સુધી પહોંચી શકે",
  "settings.conn.gateway_on_title": "ઇન્ટરનેટ ગેટવે ચાલુ કરીએ?",
  "settings.conn.gateway_on_body":
    "પોતાનું કનેક્શન ન હોય તેવા નજીકના ફોન તમારા કનેક્શન દ્વારા સ્થળ ચેનલના સંદેશા મોકલશે અને પ્રાપ્ત કરશે. તે તમારો મોબાઇલ ડેટા અને બૅટરી વાપરે છે. તે સંદેશા તેમના લેખકોની સહીવાળી જાહેર પોસ્ટ છે, તેથી જે પસાર થાય છે તે તમે વાંચી શકો છો પણ બદલી શકતા નથી.",
  "settings.conn.gateway_off_title": "ઇન્ટરનેટ ગેટવે બંધ કરીએ?",
  "settings.conn.gateway_off_body":
    "નજીકના ઑફલાઇન ફોન તમારા કનેક્શન દ્વારા સ્થળ ચેનલ સુધી પહોંચવાનું બંધ કરે છે. તમારા પોતાના સંદેશા પર કોઈ અસર થતી નથી.",
  "settings.conn.bridge": "મેશ બ્રિજ",
  "settings.conn.bridge_desc":
    "આ વિસ્તારની જાહેર #bluetooth ચેટને ઇન્ટરનેટ દ્વારા રેન્જ બહારના બીજા બ્લૂટૂથ સમૂહ સાથે જોડો",
  "settings.conn.bridge_on_title": "મેશ બ્રિજ ચાલુ કરીએ?",
  "settings.conn.bridge_on_body":
    "તમારા જાહેર #bluetooth સંદેશા ઇન્ટરનેટ દ્વારા તમારા પડોશમાં પ્રકાશિત થશે, જેથી બ્લૂટૂથ રેન્જની બહારના લોકો તેમને વાંચી શકે. તમારો ફોન તમારા ડેટા પર નજીકના ફોનના મેશ બ્રિજ દ્વારા આવતા સંદેશા પણ પહોંચાડે છે. ખાનગી સંદેશા ક્યારેય મેશ બ્રિજ પર જતા નથી, અને “માત્ર નજીકમાં” કોઈ પણ સંદેશને સ્થાનિક રાખે છે.",
  "settings.conn.bridge_off_title": "મેશ બ્રિજ બંધ કરીએ?",
  "settings.conn.bridge_off_body":
    "તમારા જાહેર #bluetooth સંદેશા ફરી બ્લૂટૂથ રેન્જમાં જ રહે છે, અને તમારો ફોન બીજાઓ માટે મેશ બ્રિજના સંદેશા પહોંચાડવાનું બંધ કરે છે.",
  "settings.conn.bridge_needs_location": "મેશ બ્રિજને લોકેશન જોઈએ",
  "settings.conn.bridge_needs_location_desc":
    "તે લોકેશન પરથી તમારો પડોશ શોધે છે. મેશ બ્રિજ શરૂ કરવા માટે લોકેશનની પરવાનગી આપો.",
  "settings.conn.grant_location": "લોકેશનની પરવાનગી આપો",
  "settings.conn.grant_short": "પરવાનગી આપો",
  "settings.conn.internet_off": "ઇન્ટરનેટ બંધ છે",
  "settings.conn.internet_off_desc":
    "Tor, બ્રિજ અને ગેટવે બધાં ઇન્ટરનેટ વાપરે છે. તેમને વાપરવા માટે “નેટવર્ક” હેઠળ ઇન્ટરનેટ માર્ગ ચાલુ કરો.",
  "settings.conn.turn_on": "ચાલુ કરો",
  "settings.conn.turn_off": "બંધ કરો",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "મેશ ટ્રાફિક",
  "settings.storage.storage_usage": "સ્ટોરેજનો વપરાશ",
  "settings.storage.storage_usage_desc": "સંદેશા, ecash અને સાચવેલાં જોડાણ",
  "settings.storage.session_usage": "આ સત્ર · {sent} મોકલ્યું, {received} પ્રાપ્ત થયું",
  "settings.storage.cache": "અસ્થાયી ફાઇલો",
  "settings.storage.cache_desc": "{size} જોડાણ",
  "settings.storage.clear_cache": "જોડાણની અસ્થાયી ફાઇલો સાફ કરો",
  "settings.storage.clear": "સાફ કરો",
  "settings.storage.clear_title": "સાચવેલું મીડિયા સાફ કરીએ?",
  "settings.storage.clear_body":
    "ફોટા, વીડિયો, વૉઇસ નોટ અને ફાઇલો આ ડિવાઇસમાંથી દૂર થાય છે, મોકલેલી અને પ્રાપ્ત થયેલી બંને. તે ફરી ડાઉનલોડ કરી શકાતી નથી: તેમના બબલમાં તેવું લખેલું દેખાશે, અને તમે મોકલનારને ફરી મોકલવા કહી શકો છો. સંદેશા અને વૉલેટને કંઈ થતું નથી.",
  "settings.storage.cleared": "અસ્થાયી ફાઇલો સાફ થઈ",
  "settings.storage.freed": "{size} ખાલી થયું.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "બ્લૂટૂથ",
  "settings.permissions.bluetooth_desc":
    "નજીકનાં ડિવાઇસ શોધે છે અને તેમની વચ્ચે સંદેશા આગળ મોકલે છે. તેના વિના મેશ કામ કરી શકતું નથી.",
  "settings.permissions.location": "લોકેશન",
  "settings.permissions.location_desc":
    "નજીકના વિસ્તારની ચેનલ ખોલે છે. તેના વિના તે ચેનલ બંધ રહે છે અને બ્લૂટૂથ મેશ સામાન્ય રીતે ચાલુ રહે છે.",
  "settings.permissions.notifications": "નોટિફિકેશન",
  "settings.permissions.notifications_desc":
    "Airhop સ્ક્રીન પર ન હોય ત્યારે નવા સંદેશાના અલર્ટ મેળવો. તેના વિના, તમે Airhop ખોલો ત્યારે જ તે દેખાય છે.",
  "settings.permissions.camera": "કૅમેરા",
  "settings.permissions.camera_desc":
    "QR કોડ સ્કૅન કરો અને મોકલવા માટે ફોટા કે વીડિયો લો. તેના વિના પણ તમે તમારી ગૅલેરીમાંથી મીડિયા શેર કરી શકો છો.",
  "settings.permissions.photos": "ફોટા",
  "settings.permissions.photos_desc":
    "તમારી ગૅલેરીમાંથી ફોટા મોકલો અને પ્રાપ્ત થયેલું મીડિયા સાચવો. તેના વિના પણ તમે કૅમેરાથી નવા ફોટા લઈને મોકલી શકો છો.",
  "settings.permissions.microphone": "માઇક્રોફોન",
  "settings.permissions.microphone_desc":
    "વૉઇસ નોટ રેકૉર્ડ કરીને મોકલો અથવા લાઇવ અવાજ વાપરો. તેના વિના વૉઇસ નોટ અને લાઇવ અવાજ કામ કરશે નહીં.",
  "settings.permissions.allow": "આ પરવાનગી આપો",
  "settings.permissions.open_settings": "આ પરવાનગી બદલવા માટે સિસ્ટમ સેટિંગ ખોલો",
  "settings.permissions.system": "સિસ્ટમ",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "બ્લૂટૂથ લિંક",
  "settings.diag.ble_links_desc": "આ ફોન જેની સાથે સીધો કનેક્ટ છે તે ડિવાઇસ",
  "settings.diag.lan": "સ્થાનિક નેટવર્ક",
  "settings.diag.lan_desc": "એક વાઇ-ફાઇ નેટવર્ક પરના ફોન",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "રાઉટર વિના ફોનથી ફોન",
  "settings.diag.wifi_active": "ચાલુ છે",
  "settings.diag.wifi_unsupported": "આ ડિવાઇસ પર સપોર્ટેડ નથી",
  "settings.diag.wifi_permission": "પરવાનગીને કારણે અટકાવેલ",
  "settings.diag.wifi_unavailable": "હમણાં ઉપલબ્ધ નથી",
  "settings.diag.wifi_unpaired": "કોઈ જોડી બનાવેલ નથી",
  "settings.diag.wifi_unknown": "રેડિયોની રાહ જોવાઈ રહી છે",
  "settings.diag.relays": "Nostr રિલે",
  "settings.diag.relays_desc": "સ્થળ ચેનલ અને ઇન્ટરનેટ પહોંચ માટે વપરાય છે",
  "settings.diag.connected": "કનેક્ટ થયેલ",
  "settings.diag.disconnected": "કનેક્ટ નથી",
  "settings.diag.peer_direct": "સીધી લિંક",
  "settings.diag.peer_relayed": "બીજા ડિવાઇસ દ્વારા મળેલ",
  "settings.diag.peer_relay_direct": "રેડિયો નોડ · સીધી લિંક",
  "settings.diag.peer_relay_relayed": "રેડિયો નોડ · બીજા ડિવાઇસ દ્વારા મળેલ",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "સિગ્નલનું માપ નથી",
  "settings.diag.no_peers": "રેન્જમાં કોઈ નથી",
  "settings.diag.gcs_size": "ફિલ્ટરનું કદ",
  "settings.diag.gcs_size_desc": "પ્રસારિત થયેલું સૌથી મોટું સિંક ફિલ્ટર",
  "settings.diag.fpr": "ખોટા પૉઝિટિવનો દર",
  "settings.diag.fpr_desc":
    "આ ફોન પાસે ન હોય તેવું પૅકેટ ફિલ્ટર કેટલી વાર હોવાનું જણાવે છે",
  "settings.diag.footnote":
    "અહીં કંઈ બદલી શકાતું નથી. આ મૂલ્યો નિશ્ચિત છે, જેથી Airhop bitchat સાથે સુસંગત રહે.",
  "settings.diag.share": "ટેક્નિકલ માહિતી શેર કરો",
  "settings.diag.share_desc":
    "બગ રિપોર્ટ માટે ટ્રાન્સપોર્ટ અને સેટિંગની વિગતો. સંદેશા, નામ અને કી સામેલ નથી.",
  "settings.diag.share_fallback":
    "શેરિંગ ખોલી શકાયું નહીં. તેના બદલે રિપોર્ટ કૉપિ થયો.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "દેખાવ {value} પર સેટ કરો",
  "settings.theme.light": "લાઇટ",
  "settings.theme.light_desc": "હંમેશાં લાઇટ રંગો વાપરો",
  "settings.theme.dark": "ડાર્ક",
  "settings.theme.dark_desc": "હંમેશાં ડાર્ક રંગો વાપરો",
  "settings.language.en": "અંગ્રેજી",
  "settings.language.am": "એમ્હારિક",
  "settings.language.ar": "અરબી",
  "settings.language.as": "આસામી",
  "settings.language.bn": "બાંગ્લા",
  "settings.language.my": "બર્મીઝ",
  "settings.language.zh_hans": "ચાઇનીઝ (સરળીકૃત)",
  "settings.language.zh_hant": "ચાઇનીઝ (પરંપરાગત)",
  "settings.language.nl": "ડચ",
  "settings.language.fil": "ફિલિપિનો",
  "settings.language.fr": "ફ્રેન્ચ",
  "settings.language.ka": "જ્યોર્જિયન",
  "settings.language.de": "જર્મન",
  "settings.language.el": "ગ્રીક",
  "settings.language.gu": "ગુજરાતી",
  "settings.language.ht": "હૈતિયન ક્રેઓલ",
  "settings.language.ha": "હૌસા",
  "settings.language.hi": "હિન્દી",
  "settings.language.id": "ઇન્ડોનેશિયન",
  "settings.language.it": "ઇટાલિયન",
  "settings.language.ja": "જાપાનીઝ",
  "settings.language.kn": "કન્નડ",
  "settings.language.km": "ખ્મેર",
  "settings.language.ko": "કોરિયન",
  "settings.language.ku": "કુર્દિશ (કુર્માન્જી)",
  "settings.language.ckb": "કુર્દિશ (સોરાની)",
  "settings.language.lo": "લાઓ",
  "settings.language.mg": "મલાગસી",
  "settings.language.ms": "મલય",
  "settings.language.ml": "મલયાલમ",
  "settings.language.mr": "મરાઠી",
  "settings.language.ne": "નેપાળી",
  "settings.language.or": "ઉડિયા",
  "settings.language.om": "ઓરોમો",
  "settings.language.ps": "પશ્તો",
  "settings.language.fa": "ફારસી",
  "settings.language.pl": "પોલીશ",
  "settings.language.pt_br": "પોર્ટુગીઝ (બ્રાઝિલ)",
  "settings.language.pt_pt": "પોર્ટુગીઝ (પોર્ટુગલ)",
  "settings.language.pa": "પંજાબી",
  "settings.language.ru": "રશિયન",
  "settings.language.si": "સિંહાલી",
  "settings.language.so": "સોમાલી",
  "settings.language.es": "સ્પેનિશ",
  "settings.language.sw": "સ્વાહિલી",
  "settings.language.sv": "સ્વીડિશ",
  "settings.language.ta": "તમિલ",
  "settings.language.te": "તેલુગુ",
  "settings.language.th": "થાઈ",
  "settings.language.ti": "ટાઇગ્રિનિયા",
  "settings.language.tr": "ટર્કિશ",
  "settings.language.uk": "યુક્રેનિયન",
  "settings.language.ur": "ઉર્દૂ",
  "settings.language.vi": "વિયેતનામીસ",
  "settings.language.pseudo": "સ્યૂડો લોકેલ",
  "settings.language.soon": "ટૂંક સમયમાં",
  "settings.language.soon_a11y": "{value}, ટૂંક સમયમાં",
  "settings.language.set_a11y": "ભાષા {value} પર સેટ કરો",
  "settings.language.pending": "આગલી વાર ખોલો ત્યારે",
  "settings.language.pending_a11y":
    "{value}, તમે આગલી વાર Airhop ખોલો ત્યારે લાગુ થશે",
  "settings.language.phone": "ફોનની ભાષા",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "હમણાં ફરી ખોલો",
  "settings.language.rtl_title": "પૂરું કરવા Airhop ફરી ખોલો",
  "settings.language.rtl_body":
    "{value} પર જવાથી વાંચવાની દિશા બદલાય છે, અને Airhop શરૂ થાય ત્યારે જ દિશા બદલી શકે છે. બદલાવ પૂરો કરવા માટે તેને બંધ કરીને ફરી ખોલો. કંઈ ગુમાવાતું નથી, અને ત્યાં સુધી તમારું મેશ કનેક્ટ રહે છે.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "ઑનલાઇન",
  "settings.status.online_desc": "શોધી શકાય તેવું, પ્રસારણ અને સ્કૅન ચાલુ",
  "settings.status.away": "દૂર",
  "settings.status.away_desc": "મેશ થોભાવેલ, સ્કૅન કે પ્રસારણ બંધ",
  "settings.status.invisible": "અદૃશ્ય",
  "settings.status.invisible_desc":
    "બ્લૂટૂથ પર પ્રસારણ થતું નથી, પણ બ્લૂટૂથ કે વાઇ-ફાઇ પર જોડાયેલા ફોન હજી પણ તમને જુએ છે",
  "settings.status.title": "સ્થિતિ",
  "settings.status.set_a11y": "સ્થિતિ {value} પર સેટ કરો",
  "settings.status.edit": "સ્થિતિ બદલો",
  "settings.status.desc": "મેશ પર તમે કેટલા દેખાઓ છો તે પસંદ કરો.",
  "settings.transfer.identity": "ઓળખ અને કી",
  "settings.transfer.identity_desc": "તમારું પીઅર ID, વપરાશકર્તા નામ અને સંપર્કો",
  "settings.transfer.chats": "ચેટ અને ઇતિહાસ",
  "settings.transfer.chats_desc": "વાતચીત, ગ્રુપ અને તમે જોડાયેલા છો તે ચેનલ",
  "settings.transfer.chats_without": "તમારા રૂમ અને ગ્રુપ, તેમના સંદેશા વિના",
  "settings.transfer.wallet": "વૉલેટ બૅલેન્સ",
  "settings.transfer.wallet_desc": "ecash અને વ્યવહારનો ઇતિહાસ",
  "settings.transfer.title": "નવા ફોન પર ટ્રાન્સફર",
  "settings.transfer.desc": "તમારી ઓળખ, ચેટ અને વૉલેટ બીજા ડિવાઇસ પર ખસેડો",
  "settings.transfer.intro":
    "નવા ફોન પર Airhop ખોલો અને “બીજા ફોનથી ટ્રાન્સફર કરો” પસંદ કરો. બંને ફોનને એક જ વાઇ-ફાઇ કે હૉટસ્પૉટ જોઈએ, ઇન્ટરનેટ નહીં.",
  "settings.transfer.erase_note":
    "નવા ફોનમાં બધું આવી જાય પછી આ ફોન ભૂંસી નખાય છે. ફોટા અને ફાઇલો ટ્રાન્સફર થતી નથી.",
  "settings.transfer.auth_prompt":
    "તમારી ઓળખ ટ્રાન્સફર કરવા માટે આ તમે જ છો તેની પુષ્ટિ કરો",
  "settings.transfer.scan_title": "તમારા નવા ફોન પરનો કોડ સ્કૅન કરો",
  "settings.transfer.aim": "કૅમેરાને તમારા નવા ફોન પરના કોડ તરફ રાખો",
  "settings.transfer.wrong_code":
    "તે સંપર્ક કોડ છે. તમારા નવા ફોન પરનો કોડ સ્કૅન કરો.",
  "settings.transfer.camera_off_body":
    "તમારા નવા ફોન પરનો કોડ સ્કૅન કરવા માટે સેટિંગમાં કૅમેરાની ઍક્સેસની મંજૂરી આપો.",
  "settings.transfer.confirm_title": "આ ફોન પર ટ્રાન્સફર કરીએ?",
  "settings.transfer.verify_body":
    "તમારા નવા ફોનમાં આ જ શબ્દો દેખાવા જોઈએ. અહીંનું બધું તેમાં જાય છે, પછી આ ફોન ભૂંસી નખાય છે.",
  "settings.transfer.confirm_cta": "ટ્રાન્સફર કરો",
  "settings.transfer.waiting_confirm": "તમારા નવા ફોન પર પુષ્ટિ કરો",
  "settings.transfer.connecting": "તમારા નવા ફોન સાથે કનેક્ટ થઈ રહ્યું છે",
  "settings.transfer.connecting_hint":
    "જો આ ફોન તમારા સ્થાનિક નેટવર્ક પરનાં ડિવાઇસ શોધવાની પરવાનગી માગે, તો મંજૂરી આપો.",
  "settings.transfer.sending": "{percent}% ટ્રાન્સફર થયું",
  "settings.transfer.keep_open": "આ પૂરું ન થાય ત્યાં સુધી બંને ફોન ખુલ્લા રાખો.",
  "settings.transfer.finishing": "તમારા નવા ફોન પર પૂરું થઈ રહ્યું છે",
  "settings.transfer.erasing": "આ ફોન ભૂંસાઈ રહ્યો છે",
  "settings.transfer.done_title": "ટ્રાન્સફર થયું",
  "settings.transfer.done_body":
    "તમારી ઓળખ હવે તમારા નવા ફોન પર છે, અને આ ફોન ભૂંસી નખાયો છે.",
  "settings.transfer.failed_title": "ટ્રાન્સફર પૂરું થયું નહીં",
  "settings.transfer.failed_unreachable":
    "તમારા નવા ફોન સુધી પહોંચી શકાયું નહીં. બંને ફોનને એક જ વાઇ-ફાઇ પર રાખો, અથવા એક ફોન પર હૉટસ્પૉટ ચાલુ કરીને બીજાથી તેમાં જોડાઓ.",
  "settings.transfer.failed_permission":
    "તમારા નવા ફોન સુધી પહોંચવા માટે Airhop ને સ્થાનિક નેટવર્કની ઍક્સેસ જોઈએ. સેટિંગમાં તેની મંજૂરી આપો, પછી ફરી પ્રયાસ કરો.",
  "settings.transfer.failed_wrong_phone":
    "જવાબ આપનાર ફોન એ નથી જેનો કોડ તમે સ્કૅન કર્યો હતો.",
  "settings.transfer.failed_incompatible":
    "તમારા નવા ફોનમાં Airhop નું જૂનું વર્ઝન છે. તેને અપડેટ કરો, પછી ફરી પ્રયાસ કરો.",
  "settings.transfer.failed_canceled": "તમારા નવા ફોન પર ટ્રાન્સફર રદ કરાયું.",
  "settings.transfer.failed_storage": "તમારો નવો ફોન બધું સાચવી શક્યો નહીં.",
  "settings.transfer.failed_interrupted": "બધું મોકલાય તે પહેલાં કનેક્શન તૂટી ગયું.",
  "settings.transfer.unchanged": "કંઈ ખસેડાયું નથી, અને આ ફોન પહેલાંની જેમ કામ કરે છે.",
  "settings.transfer.unconfirmed_title": "શું ટ્રાન્સફર પૂરું થયું?",
  "settings.transfer.unconfirmed_body":
    "પુષ્ટિ મળે તે પહેલાં આ ફોનનો તમારા નવા ફોન સાથે સંપર્ક તૂટી ગયો. જો તમારા નવા ફોન પર તમારું નામ દેખાય, તો આ ફોન ભૂંસી નાખો. જો નહીં, તો આ ફોન વાપરતા રહો અને ફરી પ્રયાસ કરો.",
  "settings.transfer.erase_cta": "આ ફોન ભૂંસી નાખો",
  "settings.transfer.keep_cta": "આ ફોન વાપરતા રહો",
  "settings.qr.permission_label": "ફોટો ઍક્સેસ",
  "settings.qr.permission_purpose": "તમારો QR કોડ સાચવવા",
  "settings.qr.saved": "સાચવ્યું",
  "settings.qr.saved_body": "QR કોડ તમારી ફોટો ગૅલેરીમાં સાચવ્યો.",
  "settings.qr.save_failed": "સાચવી શકાયું નહીં",
  "settings.qr.save_failed_body": "QR કોડ સાચવી શકાયો નહીં. ફરી પ્રયાસ કરો.",
  "settings.qr.share_message": "મને Airhop પર ઉમેરો",
  "settings.qr.share_body": "મને Airhop પર ઉમેરો — ઑફલાઇન-પહેલું, ખાનગી મેશ મેસેજિંગ.",
  "settings.qr.show_short": "QR બતાવો",
  "settings.qr.title": "તમારો QR કોડ",
  "settings.qr.note":
    "આમાં તમારી સાર્વજનિક કી છે, જેનાથી બીજા લોકો તમને ગમે ત્યાંથી સંદેશ મોકલી શકે છે. તેને ફક્ત તમે વિશ્વાસ કરતા હો તેવા લોકો સાથે જ શેર કરો. તમે તમારી ઓળખ ભૂંસી ન નાખો ત્યાં સુધી તે બદલાશે નહીં.",
  "settings.qr.code_label": "સંપર્ક કોડ",
  "settings.qr.copy_code": "સંપર્ક કોડ કૉપિ કરો",
  "settings.qr.share": "QR કોડ શેર કરો",
  "settings.qr.share_short": "QR શેર કરો",
  "settings.qr.download": "QR કોડ ડાઉનલોડ કરો",
  "settings.qr.download_short": "QR ડાઉનલોડ કરો",
  "settings.qr.show": "QR કોડ બતાવો",
  "settings.wipe.trigger": "ઇમરજન્સી વાઇપ શરૂ કરો",
  "settings.wipe.trigger_desc": "પુષ્ટિ વિના તરત ભૂંસી નાખવા માટે ત્રણ વાર ટૅપ કરો",
  "settings.wipe.title": "ઇમરજન્સી વાઇપ",
  "settings.wipe.now": "હમણાં ભૂંસી નાખો",
  "settings.wipe.desc": "બધી કી, સંદેશા અને ecash તરત નષ્ટ કરો",
  "settings.wipe.body":
    "આ તમારી બધી કી, સંદેશા અને ecash તરત નષ્ટ કરશે. આ પૂર્વવત્ કરી શકાતું નથી. તમે તમારી ગૅલેરીમાં સાચવેલા ફોટા ત્યાં જ રહે છે.",
  "settings.wipe.in_progress": "ભૂંસાઈ રહ્યું છે",
  "settings.wipe.in_progress_body":
    "તમારી કી, સંદેશા અને ફાઇલો નષ્ટ થઈ રહી છે. આમાં થોડી સેકન્ડ લાગે છે, અને ઍપ બંધ થાય તો પણ તે પોતે પૂરું થાય છે.",
  "settings.wipe.keys_failed": "કી નષ્ટ કરી શકાઈ નહીં",
  "settings.wipe.keys_failed_body":
    "તમારા સંદેશા, સંપર્કો અને વૉલેટ જતા રહ્યા છે, પણ ડિવાઇસે તમારી કી છોડવાનો ઇનકાર કર્યો. ભૂંસવાનું પૂરું કરવા માટે ડિવાઇસ અનલૉક કરો, પછી Airhop ફરી ખોલો.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "અમારો સંપર્ક કરો",
  "settings.help.contact_a11y": "{address} પર ઇમેઇલ કરો",
  "settings.help.bug": "બગની જાણ કરો",
  "settings.help.bug_desc": "GitHub પર ઇશ્યૂ ખોલો",
  "settings.help.bug_a11y": "GitHub પર બગની જાણ કરો",
  "settings.help.faq": "વારંવાર પૂછાતા પ્રશ્નો",
  "settings.help.faq_desc": "સામાન્ય પ્રશ્નોના જવાબ",
  "settings.help.faq_a11y": "FAQ ખોલો",
  "settings.help.terms_desc": "Airhop કેવી રીતે વાપરી શકાય",
  "settings.help.terms_a11y": "સેવાની શરતો ખોલો",
  "settings.help.privacy_desc": "અમે શું એકત્ર કરતા નથી",
  "settings.help.privacy_a11y": "ગોપનીયતા નીતિ ખોલો",

  // ---- Settings: support ----
  "settings.support.card": "કાર્ડ અથવા UPI",
  "settings.support.card_desc": "નેટબૅન્કિંગ અને વૉલેટ, વિશ્વભરમાં",
  "settings.support.card_a11y": "કાર્ડ, UPI, નેટબૅન્કિંગ અથવા વૉલેટથી સમર્થન આપો",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "માસિક અથવા એક વાર, કોઈ પ્લેટફોર્મ ફી નહીં",
  "settings.support.sponsors_a11y": "GitHub Sponsors દ્વારા સમર્થન આપો",
  "settings.support.note":
    "હું મારા ફાજલ સમયમાં Airhop બનાવું છું. કોઈ રોકાણકારો નથી અને કોઈ જાહેરાતો નથી. જો તે તમને ઉપયોગી હોય, તો તમારું યોગદાન વિકાસ ચાલુ રાખવામાં ઘણી મદદ કરે છે. કોઈ પણ રીતે દરેક સુવિધા મફત જ રહે છે.",

  // ---- Settings: about and version ----
  "settings.about.version": "વર્ઝન",
  "settings.about.version_desc": "હાલની રિલીઝ",
  "settings.about.version_a11y": "વર્ઝન જુઓ અને અપડેટ માટે તપાસો",
  "settings.about.release_notes": "રિલીઝ નોટ્સ",
  "settings.about.release_notes_desc": "નવી રિલીઝમાં નવું શું છે",
  "settings.about.release_notes_a11y": "GitHub પર નવી રિલીઝ નોટ્સ ખોલો",
  "settings.about.source": "સોર્સ કોડ",
  "settings.about.source_a11y": "GitHub પર સોર્સ કોડ ખોલો",
  "settings.about.licenses": "ઓપન સોર્સ લાઇસન્સ",
  "settings.about.open_repo": "{name} રિપોઝિટરી ખોલો",
  "settings.about.licenses_desc": "ત્રીજા પક્ષનાં ઓપન સોર્સ પૅકેજ",
  "settings.about.licenses_a11y": "ત્રીજા પક્ષનાં લાઇસન્સ જુઓ",
  "settings.version.codename": "કોડનેમ",
  "settings.version.check": "અપડેટ માટે તપાસો",
  "settings.version.credit": "{author} દ્વારા {heart} સાથે બનાવેલ",
  "settings.version.heart_a11y": "પ્રેમ",
  "settings.version.number": "વર્ઝન {version}",
  "settings.version.released_under": "{license} હેઠળ રિલીઝ",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} {size} નો છે, જે {cap} ની મર્યાદાથી વધુ છે.",
  "transfer.failed.malformed":
    "એક જોડાણ ખરાબ થઈને આવ્યું અને ખોલી શકાયું નહીં. તેમને ફરી મોકલવા કહો.",
  "transfer.failed.unsupported_type":
    "એક જોડાણ એવા ફૉર્મેટમાં આવ્યું જે આ ઍપ ખોલી શકતી નથી.",
  "transfer.failed.type_mismatch":
    "એક જોડાણ નકારાયું: તેની સામગ્રી તેણે જણાવેલા ફાઇલ પ્રકાર સાથે મેળ ખાતી નથી.",
  "transfer.failed.storage":
    "એક જોડાણ આવ્યું પણ સાચવી શકાયું નહીં. તમારી ખાલી જગ્યા તપાસો.",
  "transfer.badge.waiting": "રાહ જોવાઈ રહી છે · {name}",
  "transfer.badge.sending": "{name} મોકલાઈ રહ્યું છે",
  "transfer.badge.receiving": "{name} પ્રાપ્ત થઈ રહ્યું છે",
  "transfer.kind.photo": "ફોટો",
  "transfer.kind.video": "વીડિયો",
  "transfer.kind.voice": "વૉઇસ નોટ",
  "transfer.this.photo": "આ ફોટો",
  "transfer.this.video": "આ વીડિયો",
  "transfer.this.voice": "આ વૉઇસ નોટ",
  "transfer.this.file": "આ ફાઇલ",
  "transfer.kind.document": "દસ્તાવેજ",
  "transfer.kind.voice_preview": "વૉઇસ નોટ",
  "transfer.kind.photo_preview": "ફોટો",
  "transfer.kind.video_preview": "વીડિયો",
  "transfer.kind.document_preview": "દસ્તાવેજ",

  // ---- System notifications ----
  "notif.channel.messages": "સંદેશા",
  "notif.channel.nearby": "નજીકના લોકો",
  "notif.channel.nearby_desc": "મેશને બ્લૂટૂથ રેન્જમાં લોકો મળે ત્યારે ક્યારેક આવતી સૂચના.",
  "notif.channel.ring": "ઘંટડી",
  "notif.channel.ring_desc": "તમે જેમને ઘંટડી વગાડવાની મંજૂરી આપી છે તે સંપર્કોના અલર્ટ.",
  "notif.nearby.body": "હમણાં બ્લૂટૂથ રેન્જમાં. મેશ ખોલવા માટે ટૅપ કરો.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "કોઈ",
  "notif.notice_urgent": "તાત્કાલિક નોટિસ · {content}",
  "notif.notice": "નોટિસ · {content}",
  "notif.incoming_file": "આવતી ફાઇલ",
  "notif.preview.photo": "📷 ફોટો",
  "notif.preview.voice": "🎤 વૉઇસ નોટ",
  "notif.preview.video": "🎥 વીડિયો",
  "notif.preview.document": "📄 દસ્તાવેજ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "નવો સંદેશ",
  "notif.hidden.channel": "નવી પ્રવૃત્તિ",
  "notif.hidden.mention": "તમારો ઉલ્લેખ થયો",
  "notif.mention.title": "{sender} એ તમારો ઉલ્લેખ કર્યો",
  "notif.ring.hidden": "ઘંટડી",
  "notif.ring.title": "{sender} તમારા માટે ઘંટડી વગાડે છે",
  "notif.ring.body": "તમારા સંદેશા તપાસો",
  "notif.action.reply": "જવાબ આપો",
  "notif.action.send": "મોકલો",
  "notif.action.mark_read": "વાંચેલ તરીકે ચિહ્નિત કરો",
  "notif.reply.failed_title": "મોકલાયો નથી",
  "notif.reply.failed_body":
    "{chat} ને તમારો જવાબ મોકલાયો નહીં. ફરી પ્રયાસ કરવા માટે ચેટ ખોલો.",
  "notif.reply.held_title": "મોકલવાની રાહ",
  "notif.reply.held_body": "Airhop ચાલુ થશે ત્યારે {chat} ને તમારો જવાબ મોકલાશે.",
  "notif.reply.cut_title": "અંશતઃ મોકલાયો",
  "notif.reply.cut_body":
    "{chat} ને તમારો જવાબ ખૂબ લાંબો હતો, તેથી તેનો અંતિમ ભાગ મોકલાયો નહીં.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} મિનિટ પહેલાં",
    other: "{count} મિનિટ પહેલાં",
  },
  "format.hours_ago": {
    one: "{count} કલાક પહેલાં",
    other: "{count} કલાક પહેલાં",
  },
  "format.days_ago": {
    one: "{count} દિવસ પહેલાં",
    other: "{count} દિવસ પહેલાં",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} ન વાંચેલ",
    other: "{label}, {count} ન વાંચેલ",
  },
  "a11y.new_count": {
    one: "{label}, {count} નવું",
    other: "{label}, {count} નવાં",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "વધુ {count} બતાવો",
    other: "વધુ {count} બતાવો",
  },
  "chat.channels.show_more_a11y": {
    one: "વધુ {count} ડિફૉલ્ટ ચેનલ બતાવો",
    other: "વધુ {count} ડિફૉલ્ટ ચેનલ બતાવો",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} ન વાંચેલ",
    other: "{count} ન વાંચેલ",
  },
  "chat.presence.active": {
    one: "{count} સક્રિય",
    other: "{count} સક્રિય",
  },
  "chat.presence.nearby": {
    one: "{count} નજીક",
    other: "{count} નજીક",
  },
  "chat.presence.members": {
    one: "{count} સભ્ય",
    other: "{count} સભ્ય",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "ખાનગી ગ્રુપ  ·  {count} સભ્ય",
    other: "ખાનગી ગ્રુપ  ·  {count} સભ્ય",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} બાકી",
    other: "{count} બાકી",
  },
  "chat.thread.queued_more": {
    one: "વધુ {count} મોકલવાની રાહમાં",
    other: "વધુ {count} મોકલવાની રાહમાં",
  },
  "chat.thread.across_bridge": {
    one: "મેશ બ્રિજની પેલે પાર {count} વ્યક્તિ",
    other: "મેશ બ્રિજની પેલે પાર {count} લોકો",
  },
  "chat.thread.go_back_unread": {
    one: "પાછળ જાઓ, {count} ન વાંચેલ",
    other: "પાછળ જાઓ, {count} ન વાંચેલ",
  },
  "chat.thread.notices_new": {
    one: "આ ચેનલની નોટિસ, {count} નવી",
    other: "આ ચેનલની નોટિસ, {count} નવી",
  },
  "chat.thread.jump_latest_new": {
    one: "નવીનતમ સંદેશ પર જાઓ, {count} નવો",
    other: "નવીનતમ સંદેશ પર જાઓ, {count} નવા",
  },
  "chat.board.urgent_many": {
    one: "{count} નવી તાત્કાલિક નોટિસ · “નોટિસ” ખોલો",
    other: "{count} નવી તાત્કાલિક નોટિસ · “નોટિસ” ખોલો",
  },
  "chat.select.count": {
    one: "{count} પસંદ કરેલ",
    other: "{count} પસંદ કરેલ",
  },
  "chat.select.forward": {
    one: "{count} સંદેશ ફોરવર્ડ કરો",
    other: "{count} સંદેશા ફોરવર્ડ કરો",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "{count} માંથી {reachable} સભ્ય સુધી પહોંચી શકાય છે",
    other: "{count} માંથી {reachable} સભ્ય સુધી પહોંચી શકાય છે",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} બોલે છે",
    other: "{count} બોલે છે",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "{count} ઉમેરો",
    other: "{count} ઉમેરો",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "{count} કલાકમાં હટી જશે",
    other: "{count} કલાકમાં હટી જશે",
  },
  "chat.notices.fades_in_days": {
    one: "{count} દિવસમાં હટી જશે",
    other: "{count} દિવસમાં હટી જશે",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "આ સૂચિમાં {count} નોટિફિકેશન છે. સાફ કરવાથી તે ફક્ત અહીંથી દૂર થાય છે, અને સંદેશ તેની વાતચીતમાં ન વાંચેલ રહે છે. બધાને વાંચેલ તરીકે ચિહ્નિત કરવાથી બંને સાફ થાય છે.",
    other:
      "આ સૂચિમાં {count} નોટિફિકેશન છે. સાફ કરવાથી તે ફક્ત અહીંથી દૂર થાય છે, અને સંદેશા તેમની વાતચીતમાં ન વાંચેલ રહે છે. બધાને વાંચેલ તરીકે ચિહ્નિત કરવાથી બંને સાફ થાય છે.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} નોટિફિકેશન સાફ કરો",
    other: "બધાં {count} નોટિફિકેશન સાફ કરો",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "જાહેર રૂમ એક વ્યક્તિના સળંગ ફક્ત {count} સંદેશ જ બતાવે છે, તેથી બાકીના ખોવાઈ જશે. એક વારમાં ઓછા ફોરવર્ડ કરો.",
    other:
      "જાહેર રૂમ એક વ્યક્તિના સળંગ ફક્ત {count} સંદેશા જ બતાવે છે, તેથી બાકીના ખોવાઈ જશે. એક વારમાં ઓછા ફોરવર્ડ કરો.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "મેશ બ્રિજ ચાલુ · પેલે પાર {count} વ્યક્તિ",
    other: "મેશ બ્રિજ ચાલુ · પેલે પાર {count} લોકો",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "રેન્જમાં {count} વ્યક્તિ",
    other: "રેન્જમાં {count} લોકો",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} હૉપ દૂર",
    other: "{count} હૉપ દૂર",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "ફી છેલ્લે {count} દિવસ પહેલાં તપાસાઈ હતી. જો આ ટંકશાળે ત્યાર પછી તેની ફી વધારી હોય, તો મોકલવામાં થોડો વધુ ખર્ચ થઈ શકે છે.",
    other:
      "ફી છેલ્લે {count} દિવસ પહેલાં તપાસાઈ હતી. જો આ ટંકશાળે ત્યાર પછી તેની ફી વધારી હોય, તો મોકલવામાં થોડો વધુ ખર્ચ થઈ શકે છે.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "બૅલેન્સ {count} ટંકશાળમાં વહેંચાયેલું છે. તેને એકમાં ખસેડો.",
    other: "બૅલેન્સ {count} ટંકશાળમાં વહેંચાયેલું છે. તેને એકમાં ખસેડો.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} ની પુષ્ટિ બાકી",
    other: "{count} ની પુષ્ટિ બાકી",
  },
  "wallet.mint.remove_pending": {
    one: "{mint} પર {count} ચુકવણી હજી પૂરી થઈ નથી. ટંકશાળ દૂર કરવાથી તે ચુકવણી છોડી દેવાય છે, અને તેનાથી હજી પાછું મળી શકે તે બધું પણ.",
    other:
      "{mint} પર {count} ચુકવણી હજી પૂરી થઈ નથી. ટંકશાળ દૂર કરવાથી તે ચુકવણીઓ છોડી દેવાય છે, અને તેનાથી હજી પાછું મળી શકે તે બધું પણ.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} ટૉપ-અપ ચુકવણીની રાહમાં છે. દર વખતે ઍપ ખૂલે ત્યારે ફરી તપાસાય છે.",
    other: "{count} ટૉપ-અપ ચુકવણીની રાહમાં છે. દર વખતે ઍપ ખૂલે ત્યારે ફરી તપાસાય છે.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{mints} માંથી ન વપરાયેલો {count} સિક્કો પાછો મેળવ્યો.",
    other: "{mints} માંથી ન વપરાયેલા {count} સિક્કા પાછા મેળવ્યા.",
  },
  "wallet.backup.already_held": {
    one: "મળેલો {count} સિક્કો પહેલેથી આ વૉલેટમાં છે, તેથી તે ફરી ગણાયો નથી.",
    other: "મળેલા {count} સિક્કા પહેલેથી આ વૉલેટમાં છે, તેથી તે ફરી ગણાયા નથી.",
  },
  "wallet.backup.already_spent": {
    one: "{count} સિક્કો મળ્યો પણ પહેલેથી વપરાઈ ગયો હતો, તેથી કંઈ જમા થયું નથી. આ સામાન્ય છે: તમે ક્યારેય વાપરેલો દરેક સિક્કો ટંકશાળ રાખે છે તે રેકૉર્ડમાં હજી પણ દેખાય છે.",
    other:
      "{count} સિક્કા મળ્યા પણ પહેલેથી વપરાઈ ગયા હતા, તેથી કંઈ જમા થયું નથી. આ સામાન્ય છે: તમે ક્યારેય વાપરેલો દરેક સિક્કો ટંકશાળ રાખે છે તે રેકૉર્ડમાં હજી પણ દેખાય છે.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} સિક્કો પહેલેથી વપરાઈ ગયો હતો અને તેને દૂર કરાયો છે.",
    other: "{count} સિક્કા પહેલેથી વપરાઈ ગયા હતા અને તેમને દૂર કરાયા છે.",
  },
  "wallet.activity.show_more": {
    one: "વધુ {count} બતાવો",
    other: "વધુ {count} બતાવો",
  },
  "wallet.activity.show_more_a11y": {
    one: "વધુ {count} ચુકવણી બતાવો",
    other: "વધુ {count} ચુકવણી બતાવો",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} સેકન્ડ",
    other: "{count} સેકન્ડ",
  },
  "settings.general.retention_days": {
    one: "{count} દિવસ",
    other: "{count} દિવસ",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "{max} માંથી {count} ઉમેર્યો",
    other: "{max} માંથી {count} ઉમેર્યા",
  },
  "settings.network.relay_limit": {
    one: "તમે {count} રિલે ઉમેરી શકો છો. બીજો ઉમેરવા માટે તેને દૂર કરો.",
    other: "તમે {count} રિલે ઉમેરી શકો છો. બીજો ઉમેરવા માટે એક દૂર કરો.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} રેડિયો લિંક ખુલ્લી",
    other: "{count} રેડિયો લિંક ખુલ્લી",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} ટ્રાન્સફર",
    other: "{count} ટ્રાન્સફર",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} ટકા. વાતચીત ખોલો.",
    other: "{label}, {count} ટકા. વાતચીત ખોલો.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "નજીકમાં કોઈ છે",
    one: "નજીકમાં {count} વ્યક્તિ",
    other: "નજીકમાં {count} લોકો",
  },
};

export const gu = { strings, plurals };

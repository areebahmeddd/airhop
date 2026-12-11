// nl: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Terug",
  "common.close": "Sluiten",
  "common.cancel": "Annuleren",
  "common.ok": "Oké",
  "common.done": "Klaar",
  "common.continue": "Doorgaan",
  "common.try_again": "Opnieuw proberen",
  "common.camera_failed": "Kan de camera niet openen",
  "common.add": "Toevoegen",
  "common.remove": "Weghalen",
  "common.delete": "Verwijderen",
  "common.copy": "Kopiëren",
  "common.copied": "Gekopieerd",
  "common.share": "Delen",
  "common.settings": "Instellingen",
  "common.on": "Aan",
  "common.off": "Uit",

  // ---- Dates ----
  "format.today": "Vandaag",
  "format.yesterday": "Gisteren",
  "format.just_now": "zojuist",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Chats",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Portemonnee",
  "nav.tab.profile": "Jij",
  "a11y.tab.new_peers": "{label}, iemand nieuw in de buurt",
  "nav.notifications": "Meldingen",
  "chat.subtab.channels": "Kanalen",
  "chat.subtab.direct": "Direct",
  "chat.subtab.dms": "Directe berichten",
  "chat.search.placeholder": "Chats doorzoeken…",
  "chat.search.a11y": "Chats en berichten doorzoeken",
  "chat.search.close": "Zoeken sluiten",
  "chat.search.clear": "Zoekopdracht wissen",
  "chat.filter.a11y": "Chats filteren",
  "chat.filter.all": "Alle",
  "chat.filter.unread": "Ongelezen",
  "chat.filter.groups": "Groepen",
  "chat.filter.verified": "Geverifieerd",
  "chat.filter.nearby": "In de buurt",
  "chat.filter.private": "Privé",
  "chat.filter.none": "Geen chats voldoen aan dit filter",
  "mesh.view.radar": "Radarweergave",
  "mesh.view.list": "Lijstweergave",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Lijst",

  // ---- Legal document names ----
  "legal.last_updated": "Laatst bijgewerkt: {date}",
  "legal.terms": "Servicevoorwaarden",
  "legal.privacy": "Privacybeleid",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Privécommunicatie via mesh",
  "onboarding.welcome.cta": "Aan de slag",
  "onboarding.welcome.cta_hint":
    "Ga akkoord met de voorwaarden hieronder om door te gaan",
  "onboarding.welcome.consent_a11y":
    "Akkoord gaan met de Servicevoorwaarden en het Privacybeleid",
  "onboarding.welcome.open_terms": "Servicevoorwaarden openen",
  "onboarding.welcome.open_privacy": "Privacybeleid openen",
  "onboarding.welcome.consent":
    "Door op {cta} te tikken ga je akkoord met onze {terms} en ons {privacy}.",
  "onboarding.welcome.transfer": "Overzetten van een andere telefoon",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Je identiteit wordt aangemaakt",
  "onboarding.identity.body":
    "Je cryptografische sleutels worden op dit toestel gemaakt.\nEr wordt niets ergens naartoe gestuurd.",
  "onboarding.identity.failed_heading":
    "Je sleutels konden niet worden gemaakt",
  "onboarding.identity.failed_body":
    "Dit toestel liet Airhop ze niet veilig bewaren. Probeer het opnieuw, of herstart je telefoon en open Airhop nog eens.",
  "onboarding.identity.steps_list_a11y":
    "Stappen: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "X25519-sleutelpaar wordt aangemaakt",
  "onboarding.identity.step.ed25519":
    "Ed25519-ondertekeningssleutelpaar wordt aangemaakt",
  "onboarding.identity.step.keychain":
    "Sleutels worden in de sleutelhanger van het systeem gezet",
  "onboarding.identity.step.peer_id": "Peer-ID wordt afgeleid",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Je naam op de mesh",
  "onboarding.username.peer_id": "Peer-ID",
  "onboarding.username.card_full_a11y":
    "Je naam op de mesh is {username}. Peer-ID {peerID}. Algoritme: {algorithm}. Opslag: {storage}. Account nodig: {account}.",
  "onboarding.username.explanation":
    "Deze gebruikersnaam wordt op een vaste manier uit je publieke sleutel afgeleid. Hij is hetzelfde op elk toestel dat je peer-ID ziet.",
  "onboarding.username.cta": "Airhop binnengaan",
  "onboarding.username.prop.algorithm": "Algoritme",
  "onboarding.username.prop.storage": "Opslag",
  "onboarding.username.prop.storage_value":
    "Alleen de sleutelhanger van het systeem",
  "onboarding.username.prop.account": "Account nodig",
  "onboarding.username.prop.account_value": "Geen",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Overzetten van een andere telefoon",
  "onboarding.transfer.preparing": "Voorbereiden",
  "onboarding.transfer.scan_heading": "Scan deze code met je oude telefoon",
  "onboarding.transfer.step_open": "Open Airhop op je oude telefoon",
  "onboarding.transfer.step_go": "Ga naar {tab} en dan naar {row}",
  "onboarding.transfer.step_scan": "Richt hem op deze code",
  "onboarding.transfer.network_note":
    "Beide telefoons moeten op hetzelfde Wi-Fi-netwerk of een hotspot zitten. Er gaat niets via internet.",
  "onboarding.transfer.qr_a11y":
    "Overzetcode. Scan hem met Airhop op je oude telefoon.",
  "onboarding.transfer.offline_title": "Verbind met Wi-Fi",
  "onboarding.transfer.offline_body":
    "Zet beide telefoons op hetzelfde Wi-Fi-netwerk, of zet op de ene de hotspot aan en verbind de andere daarmee. Geen internet nodig.",
  "onboarding.transfer.incoming": "{name} wordt overgezet",
  "onboarding.transfer.confirm_title": "Kijk op je oude telefoon",
  "onboarding.transfer.confirm_body":
    "Je oude telefoon zou precies deze woorden moeten tonen. Toont hij andere woorden, of geen, annuleer dan.",
  "onboarding.transfer.confirm_cta": "Ze komen overeen",
  "onboarding.transfer.waiting_old": "Tik op je oude telefoon op {action}",
  "onboarding.transfer.receiving": "Ontvangen {percent}%",
  "onboarding.transfer.saving": "Opslaan op deze telefoon",
  "onboarding.transfer.releasing": "Afronden op je oude telefoon",
  "onboarding.transfer.keep_open":
    "Houd Airhop op beide telefoons open tot dit klaar is.",
  "onboarding.transfer.check_title": "Kijk op je oude telefoon",
  "onboarding.transfer.check_body":
    "Alles staat op deze telefoon. Controleer voordat je verdergaat of je oude telefoon meldt dat hij gewist is, of kies daar Deze telefoon wissen.",
  "onboarding.transfer.failed_title": "Overzetten niet voltooid",
  "onboarding.transfer.failed_cancelled":
    "Het overzetten is geannuleerd op je oude telefoon. Hier is niets opgeslagen.",
  "onboarding.transfer.failed_interrupted":
    "De verbinding is weggevallen. Hier is niets opgeslagen.",
  "onboarding.transfer.failed_storage":
    "Deze telefoon kon niet opslaan wat er binnenkwam, dus er is niets bewaard.",
  "onboarding.transfer.failed_incompatible":
    "Op je oude telefoon draait een nieuwere Airhop. Werk deze telefoon bij en probeer het opnieuw.",
  "onboarding.transfer.failed_unavailable":
    "Deze telefoon kan geen verbinding via het lokale netwerk openen.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Welkom bij Airhop!",
  "onboarding.hello.p1":
    "Airhop is bovenop bitchat gebouwd als een onafhankelijk, opensource nevenproject. Het is niet verbonden aan of goedgekeurd door het bitchat-project, en het is ook geen imitatie van een bestaande app of dienst; het is gewoon iets wat ik met plezier bouw en met de community deel.",
  "onboarding.hello.p2":
    "Dit is de eerste versie voor iOS en Android, dus ook al heb ik hem met vrienden getest, je loopt vast tegen een paar fouten aan. Als dat gebeurt, of als je een idee voor een functie hebt, hoor ik het graag. Open een issue op {github} of mail me op {email}.",
  "onboarding.hello.p3":
    "Als Airhop nuttig voor je is, overweeg dan een ster op {github} of een recensie in de {store}. Zo vinden meer mensen het project. Bedankt voor het proberen!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Voordat je telefoon het vraagt",
  "onboarding.primer.lede": "Dit doet elke toestemming, en dit doet ze niet.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Vindt toestellen in de buurt en geeft berichten tussen ze door. Zo ontstaat de mesh, en het werkt zonder internetverbinding.",
  "onboarding.primer.location.title": "Locatie",
  "onboarding.primer.location.body":
    "Zet je in de kanalen van gebieden dichtbij, van een huizenblok tot een regio. Airhop volgt je nooit, en je precieze locatie verlaat je toestel nooit.",
  "onboarding.primer.notifications.title": "Meldingen",
  "onboarding.primer.notifications.body":
    "Krijg meldingen van nieuwe berichten, ook als de app dicht is. Meldingen worden op je eigen toestel gemaakt, zonder server ertussen.",
  "onboarding.primer.footnote":
    "Je mag nee zeggen. Berichten blijven via internet gaan, en je kunt later in de instellingen van gedachten veranderen.",
  "onboarding.primer.cta_a11y": "Door naar de toestemmingsverzoeken",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Bluetooth-toegang",
  "permission.bluetooth.purpose": "toestellen in de buurt op de mesh vinden",
  "permission.location.label": "Locatietoegang",
  "permission.location.purpose":
    "locatiekanalen buiten het Bluetooth-bereik te bereiken",
  "permission.open_settings": "Instellingen openen",
  "permission.not_now": "Nu niet",
  "permission.blocked_title": "{label} staat uit",
  "permission.blocked_body": "Zet het aan in de instellingen om {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Er ging iets mis",
  "error.boundary.body":
    "Airhop liep tegen een onverwacht probleem aan en moest stoppen met wat het liet zien.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Je sleutels kunnen niet worden geopend",
  "launch.keys_unreadable_body":
    "Je telefoon heeft de sleutels van Airhop niet ontgrendeld. Ontgrendel hem en probeer het opnieuw.",
  "launch.start_over": "Wissen en opnieuw beginnen",
  "launch.start_over_confirm_title": "Deze telefoon wissen?",
  "launch.start_over_confirm_body":
    "Je identiteit, berichten, contacten en portemonnee op deze telefoon worden vernietigd, en je begint opnieuw als iemand anders. Dit kan niet ongedaan worden gemaakt.",

  // ---- App lock ----
  "lock.title": "Airhop is vergrendeld",
  "lock.body": "Ontgrendel het met de schermvergrendeling van je telefoon.",
  "lock.unlock": "Ontgrendelen",
  "lock.auth_prompt": "Bevestig dat jij het bent om Airhop te openen",

  // ---- Chats: channel list ----
  "chat.channels.default": "Standaardkanalen",
  "chat.channels.yours": "Jouw kanalen",
  "chat.channels.none": "Nog geen kanalen",
  "chat.channels.none_hint":
    "Tik hierboven op {plus} om er een te maken of aan een deel te nemen.",
  "chat.channels.none_desc":
    "Nog geen kanalen. Gebruik de plusknop in de kop om er een te maken of aan een deel te nemen.",
  "chat.channels.show_fewer": "Minder standaardkanalen tonen",
  "chat.channels.show_less": "Minder tonen",
  "chat.channels.info": "Kanaalinfo",
  "chat.channels.pin": "Kanaal vastzetten",
  "chat.channels.unpin": "Kanaal losmaken",
  "chat.channels.mute": "Kanaal dempen",
  "chat.channels.unmute": "Kanaal weer aanzetten",
  "chat.channels.leave": "Kanaal verlaten",
  "chat.channels.leave_confirm": "Verlaten",
  "chat.channels.clear_body":
    "Alle berichten in {name} verwijderen? Dat kan niet ongedaan worden gemaakt.",
  "chat.channels.leave_body":
    "{name} verlaten? Je krijgt de berichten niet meer, en de geschiedenis wordt van dit toestel gehaald.",
  "chat.channels.more_options": "Meer opties voor {name}",
  "chat.channels.teleported_tag": "{level}  ·  geteleporteerd",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Chat leegmaken",
  "chat.dm.remove_contact": "Contact weghalen",
  "chat.dm.block": "Deze peer blokkeren",
  "chat.dm.block_confirm": "Blokkeren",
  "chat.dm.delete": "Chat verwijderen",
  "chat.dm.delete_body":
    "Hiermee haal je het gesprek uit je lijst en verwijder je de berichten. Het contact blijft staan, en een nieuw bericht van diegene begint een nieuwe chat.",
  "chat.dm.in_range": "binnen bereik",
  "chat.dm.row_hint": "Tik twee keer en houd vast voor meer opties",
  "chat.channels.row_hint": "Tik twee keer en houd vast voor meer opties",
  "chat.draft_preview": "Concept: {draft}",
  "chat.dm.none": "Geen directe berichten",
  "chat.dm.none_desc":
    "Ga naar het Mesh-tabblad en tik op een peer om een versleuteld direct bericht te beginnen.",
  "chat.dm.contact_info": "Contactinfo",
  "chat.group.info": "Groepsinfo",
  "chat.dm.pin": "Chat vastzetten",
  "chat.dm.unpin": "Chat losmaken",
  "chat.pin_limit": "Er kunnen maximaal {max} chats worden vastgezet",
  "chat.pin_limit_body": "Maak er een los om ruimte te maken.",
  "chat.dm.mute": "Chat dempen",
  "chat.dm.unmute": "Chat weer aanzetten",
  "chat.dm.clear_body":
    "Alle berichten met {name} verwijderen? Dat kan niet ongedaan worden gemaakt.",
  "chat.dm.remove_contact_body":
    "{name} weghalen? Hiermee verwijder je het gesprek en vergeet je het contact. Diegene kan je nog steeds bereiken door opnieuw te schrijven.",
  "chat.dm.block_body":
    "{name} blokkeren? Je ziet diegene niet meer op het Mesh-tabblad en krijgt geen berichten meer, ook niet als die in de buurt is.",
  "chat.dm.more_options": "Meer opties voor {name}",
  "chat.dm.remove_contact_short": "Contact weghalen",
  "chat.dm.block_short": "Contact blokkeren",
  "chat.dm.signing_key_refused":
    "Iemand bood een andere sleutel aan voor {name}, en Airhop heeft die geweigerd. Deze chat houdt de sleutel die hij al had.",
  "chat.dm.delete_short": "Chat verwijderen",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Berichten leegmaken",
  "chat.clear_confirm": "Leegmaken",
  "chat.group_badge": "Groep",
  "chat.more": "Meer",
  "chat.no_messages": "Nog geen berichten",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Niemand in de buurt",
  "chat.presence.active_none": "Niemand actief",
  "chat.you": "Jij",
  "chat.a11y.channel": "Kanaal {name}",
  "chat.a11y.group": "Groep {name}",
  "chat.a11y.muted": "gedempt",
  "chat.a11y.pinned": "vastgezet",

  // ---- Chats: start something new ----
  "chat.new.title": "Iets nieuws beginnen",
  "chat.new.channel": "Een privékanaal maken",
  "chat.new.channel_label": "Privékanaal",
  "chat.new.channel_desc":
    "Een ruimte waar iedereen met de link aan kan deelnemen. Maak er een, of neem deel met een link die je hebt gekregen.",
  "chat.new.group": "Een privégroep maken",
  "chat.new.group_label": "Privégroep",
  "chat.new.group_desc":
    "Kies bepaalde mensen. Tot 64. Via Bluetooth, en via internet als dat aan staat.",
  "chat.new.place": "Naar een plek via geohash",
  "chat.new.place_label": "Naar een plek",
  "chat.new.place_desc":
    "Open het locatiekanaal van waar dan ook via de geohash.",
  "chat.new.reach": "Bereik",
  "chat.new.reach_internet": "Bereikt leden via Bluetooth en via internet.",
  "chat.new.reach_mesh": "Werkt binnen Bluetooth-bereik, niet via internet.",
  "chat.new.reach_internet_desc":
    "Bereikt leden ook via internet. Relays kunnen zien dat het kanaal actief is, nooit de berichten of wie erin zit.",
  "chat.new.reach_mesh_desc":
    "Blijft op de lokale mesh. Het meest privé; er gaat niets buiten Bluetooth-bereik.",
  "chat.new.join_link":
    "Met een uitnodigingslink aan een privékanaal deelnemen",
  "chat.new.back_to_chooser": "Terug naar de keuze",
  "chat.new.create_channel": "Kanaal maken",
  "chat.new.name_required": "Vul eerst een kanaalnaam in",
  "chat.new.name_taken": "Die naam is al in gebruik",
  "chat.new.create": "Maken",
  "chat.new.e2ee":
    "End-to-end versleuteld. Alleen leden kunnen de berichten lezen.",
  "chat.new.invite_only":
    "Alleen op uitnodiging. Iedereen met wie je de link deelt kan deelnemen. Voor de rest blijft het verborgen, ook voor peers in de buurt.",
  "chat.new.name_exists": "Er bestaat al een kanaal met deze naam.",
  "chat.new.reach_bluetooth_chip": "Alleen Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + internet",
  "chat.new.have_link": "Deelnemen met een uitnodigingslink",

  // ---- Chats: join by link ----
  "chat.join.title": "Deelnemen met een link",
  "chat.join.not_airhop": "Dat is geen Airhop-link.",
  "chat.join.reach_internet": "Bereikt leden via Bluetooth en via internet.",
  "chat.join.reach_mesh": "Blijft binnen Bluetooth-bereik.",
  "chat.join.contact_card":
    "Een contactkaart. Voegt diegene toe aan je contacten en opent de chat.",
  "chat.join.unverified": "Die link kon niet worden geverifieerd",
  "chat.join.unverified_body":
    "De contactkaart komt niet overeen met de eigen sleutels, dus hij is niet toegevoegd. Vraag om een nieuwe.",
  "chat.join.paste": "Plakken vanaf het klembord",
  "chat.join.join": "Deelnemen",
  "chat.join.public_channel":
    "Openbaar kanaal {name}. Iedereen in de buurt kan het lezen.",
  "chat.join.private_channel": "Privékanaal {name}. {reach}",
  "chat.join.dm_with": "Direct bericht met {name}.",
  "chat.join.joined_as": "Deelgenomen als {name}",
  "chat.join.name_clash_body":
    "Je zit al in een ander {name}. Kanaalnamen zijn maar labels, dus deze uitnodiging heeft een eigen kanaal geopend en het kanaal waar je in zat blijft ongemoeid.",
  "chat.join.paste_hint":
    "Een Airhop-link begint met airhop://. Plak er hier een, of controleer wat een aangetikte link heeft ingevuld.",
  "chat.join.key_note":
    "De uitnodiging voor een privékanaal draagt de sleutel mee, dus deelnemen gaat meteen en er wordt niemand anders iets gevraagd.",
  "chat.join.offline_note":
    "Werkt offline. De link wordt op dit toestel gelezen, en het kanaal reikt zo ver als de maker het heeft ingesteld.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Die cel kon niet worden geopend. Probeer het zo nog eens.",
  "chat.jump.title": "Naar een plek",
  "chat.jump.globe": "Kiezen op de wereldbol",
  "chat.jump.globe_note": "Draai naar elke plek. Werkt offline.",
  "chat.jump.saved": "Opgeslagen plekken",
  "chat.jump.nearby": "In de buurt",
  "chat.jump.anywhere":
    "Open het openbare locatiekanaal van waar dan ook, ook van een plek waar je niet bent.",
  "chat.jump.geohash_note":
    "Vul de geohash in. Iedereen wiens locatie in die cel valt deelt het kanaal.",
  "chat.jump.teleport_note":
    "Je verschijnt als geteleporteerd, niet als dichtbij. Het gaat alleen via internet.",
  "chat.jump.level_cell": "Cel op {level}-niveau",
  "chat.jump.already_here": "Je bent hier al. Ga opent je {name}-kanaal.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NO",
  "chat.jump.dir.e": "O",
  "chat.jump.dir.se": "ZO",
  "chat.jump.dir.s": "Z",
  "chat.jump.dir.sw": "ZW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "De cel ten noorden openen",
  "chat.jump.open_ne": "De cel ten noordoosten openen",
  "chat.jump.open_e": "De cel ten oosten openen",
  "chat.jump.open_se": "De cel ten zuidoosten openen",
  "chat.jump.open_s": "De cel ten zuiden openen",
  "chat.jump.open_sw": "De cel ten zuidwesten openen",
  "chat.jump.open_w": "De cel ten westen openen",
  "chat.jump.open_nw": "De cel ten noordwesten openen",
  "chat.jump.open_place": "{name} openen",
  "chat.jump.remove_place": "{name} uit de opgeslagen plekken halen",
  "chat.jump.go": "Ga",
  "chat.jump.how":
    "Een geohash vinden: open een locatiekanaal > tik op de naam > kopieer hem daar.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Sleep om te draaien · knijp om te zoomen · tik om te centreren",
  "chat.globe.zoom_in": "Zoom in om een cel te kiezen",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Naar {cell}",
  "chat.globe.larger": "Grotere cel",
  "chat.globe.smaller": "Kleinere cel",
  "chat.globe.label": "Wereldbol, gecentreerd op {cell}",
  "chat.globe.adjust": "Veeg omhoog of omlaag om de celgrootte te wijzigen",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Niet alle leden konden worden bereikt. Probeer het opnieuw als ze in de buurt zijn.",
  "chat.group.you_were_added": "Je bent toegevoegd aan {name}.",
  "chat.timer.you_set_1": "Je hebt verdwijnende berichten op 1 dag gezet",
  "chat.timer.you_set_7": "Je hebt verdwijnende berichten op 7 dagen gezet",
  "chat.timer.you_set_30": "Je hebt verdwijnende berichten op 30 dagen gezet",
  "chat.timer.you_off": "Je hebt verdwijnende berichten uitgezet",
  "chat.timer.you_set_local_1":
    "Je hebt verdwijnende berichten op deze telefoon op 1 dag gezet",
  "chat.timer.you_set_local_7":
    "Je hebt verdwijnende berichten op deze telefoon op 7 dagen gezet",
  "chat.timer.you_set_local_30":
    "Je hebt verdwijnende berichten op deze telefoon op 30 dagen gezet",
  "chat.timer.you_off_local":
    "Je hebt verdwijnende berichten op deze telefoon uitgezet",
  "chat.timer.peer_set_1": "{name} heeft verdwijnende berichten op 1 dag gezet",
  "chat.timer.peer_set_7":
    "{name} heeft verdwijnende berichten op 7 dagen gezet",
  "chat.timer.peer_set_30":
    "{name} heeft verdwijnende berichten op 30 dagen gezet",
  "chat.timer.peer_off": "{name} heeft verdwijnende berichten uitgezet",
  "chat.timer.sheet_shared":
    "Voor berichten die je vanaf nu stuurt, op beide telefoons. Op de telefoon van de afzender telt elk bericht af vanaf het versturen, op de andere vanaf het eerste lezen. Screenshots zijn niet te voorkomen.",
  "chat.timer.sheet_pending":
    "Ingesteld op deze telefoon. De timer komt bij {name} aan zodra jullie weer verbinding maken, en geldt dan op beide telefoons.",
  "chat.timer.sheet_bitchat":
    "Alleen op deze telefoon. De app van {name} ondersteunt geen gedeelde timers.",
  "chat.timer.sheet_local":
    "Voorlopig alleen op deze telefoon. Als de app van {name} gedeelde timers ondersteunt, komt de timer daar aan zodra jullie weer verbinding maken.",
  "chat.group.invited": "Je bent uitgenodigd voor {name}.",
  "chat.group.invited_you": "Heeft je uitgenodigd voor {name}",
  "chat.group.decline": "Weigeren",
  "chat.group.decline_title": "Uitnodiging voor {name} weigeren?",
  "chat.group.decline_body":
    "{name} staat niet in je contacten. Blokkeer diegene ook, dan krijg je geen uitnodigingen of berichten meer.",
  "chat.group.decline_block": "Weigeren en blokkeren",
  "chat.group.you_were_removed":
    "Je bent weggehaald uit {name}. Je kunt hier niet meer lezen of sturen.",
  "chat.group.removed_you": "Heeft je weggehaald uit {name}",
  "chat.group.add_failed": "Toevoegen lukte niet",
  "chat.group.add_failed_body":
    "Er is niets veranderd. Of ze zijn nu niet bereikbaar, of de groep zit vol met 64, of je bent niet de maker.",
  "chat.group.remove_failed": "Weghalen lukte niet",
  "chat.group.remove_failed_body":
    "Er is niets veranderd. Alleen wie de groep heeft gemaakt kan bepalen wie erin zit.",
  "chat.group.leave_creator_body":
    "{name} verlaten? Jij hebt deze groep gemaakt, en alleen de maker kan leden toevoegen of weghalen, dus na je vertrek kan niemand dat meer. De geschiedenis wordt van dit toestel gehaald.",
  "chat.group.e2ee":
    "End-to-end versleuteld. Alleen leden kunnen de berichten lezen.",
  "chat.group.cap":
    "Tot 64 mensen, door jou gekozen. Er is geen uitnodigingslink, dus niemand komt binnen doordat iemand hem doorstuurt.",
  "chat.group.reach":
    "Leden binnen Bluetooth-bereik krijgen berichten rechtstreeks. De rest krijgt ze via internet als dat aan staat, of zodra ze weer binnen bereik zijn.",
  "chat.group.members_label": "Leden",
  "chat.group.none_in_range":
    "Er is niemand binnen bereik. Leden moeten in de buurt zijn als je de groep maakt.",
  "chat.group.create_title": "Een groep maken",
  "chat.group.name_placeholder": "Groepsnaam",
  "chat.group.create": "Maken",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Lokale mesh · alleen Bluetooth",
  "chat.scope.mesh_desc":
    "Bereikt toestellen binnen Bluetooth-bereik (ruwweg 10 tot 100 meter). Geen internet nodig. Ideaal om ter plekke af te stemmen.",
  "chat.scope.block": "Huizenblok · ~100 m",
  "chat.scope.block_desc":
    "Dekking op de schaal van een huizenblok. Berichten gaan ook via internet zodat peers net buiten Bluetooth-bereik toch mee kunnen doen.",
  "chat.scope.neighborhood": "Buurt · ~1 km",
  "chat.scope.neighborhood_desc":
    "Dekking op buurtniveau. Met hulp van relays zijn peers in de hele omgeving bereikbaar, ook zonder directe Bluetooth-verbinding.",
  "chat.scope.city": "Stad · ~10 km",
  "chat.scope.city_desc":
    "Kanaal voor de hele stad. Gebruikt geolocatie-internetrelays om peers in de hele agglomeratie te bereiken.",
  "chat.scope.province": "Provincie · ~100 km",
  "chat.scope.province_desc":
    "Dekking op provincieniveau. Via internet gekoppeld voor een regionaal bereik van honderden kilometers.",
  "chat.scope.country": "Land of regio · ~1000 km",
  "chat.scope.country_desc":
    "Dekking in het hele land. Elke gebruiker van Airhop of bitchat in de regio kan deelnemen en de berichten lezen.",
  "chat.transport.bluetooth": "Alleen Bluetooth",
  "chat.transport.both": "Bluetooth + internet",
  "chat.transport.internet": "Alleen internet",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Opdracht /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Stuur een warme knuffel",
  "chat.cmd.slap_hint": "Geef een klap met een grote forel",
  "chat.cmd.emote_needs_target": "Zeg wie, bijvoorbeeld /{command} @naam",
  "chat.status.sending": "Bezig met sturen…",
  "chat.status.undo_send": "Verzenden ongedaan maken",
  "chat.status.undo": "Ongedaan maken",
  "chat.status.sent": "Verstuurd",
  "chat.status.received": "Ontvangen",
  "chat.status.failed": "Mislukt",
  "chat.status.canceled": "Geannuleerd",
  "chat.status.waiting": "Wachten",
  "chat.status.sending_short": "Bezig met sturen",
  "chat.status.receiving": "Bezig met ontvangen",
  "chat.thread.not_available": "Hier niet beschikbaar",
  "chat.thread.relay_no_media":
    "Een relayknooppunt geeft berichten door, maar opent geen bijlagen of spraakberichten.",
  "chat.thread.private_channel": "Privékanaal",
  "chat.thread.location_channel": "Locatiekanaal",
  "chat.thread.public_channel": "Openbaar kanaal",
  "chat.thread.notices": "Mededelingen van dit kanaal",
  "chat.thread.invite": "Iemand uitnodigen voor dit kanaal",
  "chat.thread.location_off": "Locatie uit · bereikt alleen mensen in de buurt",
  "chat.thread.not_in_range": "Niet in de buurt. Wordt via internet bezorgd.",
  "chat.thread.not_nearby":
    "Niet in de buurt. We bezorgen het zodra diegene terug binnen bereik of online is.",
  "chat.thread.no_keys":
    "Je moet binnen Bluetooth-bereik zijn, of hun code scannen, om ze te schrijven.",
  "chat.geo.card_received":
    "{name} heeft het contact gedeeld. Deel dat van jou terug zodat jullie kunnen doorpraten nadat een van jullie verhuist.",
  "chat.geo.exchange_complete":
    "Contacten uitgewisseld. Nu kunnen jullie elkaar overal bereiken.",
  "chat.geo.keep_person": "Deze persoon bewaren",
  "chat.geo.keep_person_desc":
    "Deel je contact zodat jullie kunnen doorpraten nadat een van jullie verhuist. Diegene leert dan je vaste identiteit kennen.",
  "chat.geo.card_sent": "Gedeeld · wachten op dat van hen",
  "chat.thread.left_cell":
    "Je bent uit dit gebied vertrokken, dus ze kunnen je hier niet bereiken. Wissel codes uit om overal te kunnen doorpraten.",
  "chat.thread.no_route":
    "Ze zijn nu niet te bereiken. Het bericht gaat weg zodra er een route is.",
  "chat.thread.empty": "Nog geen berichten",
  "chat.thread.empty_desc": "Begin een versleuteld gesprek.",
  "chat.thread.jump_latest": "Naar het laatste bericht",
  "chat.thread.nostr_key": "Publieke Nostr-sleutel",
  "chat.thread.in_range": "Binnen bereik",
  "chat.voice.not_recorded": "Het spraakbericht is niet opgenomen",
  "chat.thread.message": "Bericht",
  "chat.thread.message_placeholder": "Bericht…",
  "chat.thread.length_full": "Het bericht is vol",
  "chat.thread.waiting_for": "Wachten tot {name} terug is · {percent}",
  "chat.transfer.progress": "{done} van {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "nog {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "peer",
  "chat.thread.cancel_transfer": "{name} annuleren",
  "chat.thread.hide_transfer": "Voortgang verbergen",
  "chat.thread.hide_transfer_hint": "Het bestand komt nog steeds binnen",
  "chat.thread.bridged": "via de brug",
  "chat.thread.invite_body":
    "Kom bij me in {channel} op Airhop — privé meshberichten, offline-first.",
  "chat.thread.view_info": "Info van {name} bekijken",
  "chat.board.urgent_one": "Dringende mededeling van {author} · {content}",
  "chat.board.urgent_one_anon": "Dringende mededeling · {content}",
  "chat.thread.say_something": "Zeg iets in {channel}.",
  "chat.thread.unconfirmed_since": "Geen bezorging bevestigd sinds {date}",
  "chat.thread.no_reach":
    "Geen peers in de buurt · nog niemand heeft dit gekregen",
  "chat.thread.channel_needs_internet":
    "Internet uit · dit kanaal bereikt alleen mensen binnen Bluetooth-bereik",
  "chat.thread.cell_needs_internet":
    "Internet uit · deze cel is alleen via internet bereikbaar",
  "chat.thread.geo_dm_needs_internet":
    "Internet uit · dit gesprek gaat alleen via internet",
  "chat.thread.via_gateway":
    "Internet uit · een toestel in de buurt draagt dit voor je online",
  "chat.thread.group_queued":
    "Er is nog niemand uit deze groep in de buurt. Het komt bij ze aan zodra dat wel zo is.",
  "chat.thread.no_group_key":
    "Je zit niet meer in deze groep, dus dit kan niet worden verstuurd",
  "chat.thread.no_reach_offline":
    "Internet uit en geen peers in de buurt · nog niemand heeft dit gekregen",
  "chat.thread.mention": "{name} noemen",
  "chat.thread.someone_talking": "{hold}. {name} is aan het woord.",
  "chat.thread.attach_note":
    "Video’s en bestanden gaan alleen binnen Bluetooth-bereik. Foto’s en spraakberichten bereiken ook internetcontacten zolang je online bent.",
  "chat.thread.media_securing":
    "Eerst wordt een versleutelde verbinding met ze opgezet. Probeer het zo nog eens.",
  "chat.thread.media_unsupported":
    "Hun app kan geen versleutelde foto’s of spraakberichten ontvangen, dus dit is niet verstuurd.",
  "chat.thread.media_tor":
    "Foto’s en spraakberichten kunnen niet via internet zolang Tor aan staat.",
  "chat.thread.message_peer": "{name} schrijven",
  "chat.thread.send": "Bericht sturen",
  "chat.thread.group": "Groep",
  "chat.bridge.nearby_only":
    "Alleen dichtbij: houd dit bericht van de meshbrug af",
  "chat.bridge.nearby_label": "Alleen dichtbij · blijft op Bluetooth",
  "chat.bridge.bridging_label":
    "Gekoppeld met gebieden in de buurt · tik voor alleen dichtbij",
  "chat.screenshot.you_took": "Je hebt een schermafbeelding gemaakt",
  "chat.screenshot.you_took_private":
    "Je hebt een schermafbeelding gemaakt · niemand is ingelicht",
  "chat.screenshot.peer_took": "{name} heeft een schermafbeelding gemaakt",
  "chat.screenshot.notified_dm":
    "{name} is ingelicht dat je een schermafbeelding van dit gesprek hebt gemaakt.",
  "chat.screenshot.notified":
    "Iedereen in dit kanaal is ingelicht dat je een schermafbeelding hebt gemaakt.",
  "chat.screenshot.not_notified":
    "Niemand is ingelicht. Dit kanaal is openbaar, dus een schermafbeelding aankondigen zou vastleggen dat je hier was.",
  "chat.thread.error": "Fout",
  "chat.thread.go_back": "Terug",
  "chat.bubble.via_bridge": "via de meshbrug",
  "chat.bubble.view_profile": "Profiel van {name} bekijken",
  "chat.bubble.forwarded": "Doorgestuurd",
  "chat.bubble.attachment": "bijlage",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Tik twee keer en houd vast voor meer opties",
  "chat.bubble.more_options": "Meer opties",
  "chat.bubble.open_link": "{link} openen",
  "chat.bubble.link_confirm_body":
    "Opent in je browser, buiten Airhop. De site kan je IP-adres zien.",
  "chat.bubble.link_confirm_open": "Openen",
  "chat.bubble.status_delivered": "Bezorgd",
  "chat.bubble.status_read": "Gelezen",
  "chat.bubble.failed_retry":
    "Versturen mislukt. Tik om het opnieuw te proberen.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Berichtinfo",
  "chat.info.delivered_to": "Bezorgd bij {name}",
  "chat.info.read_by": "Gelezen door {name}",
  "chat.info.group_reach_desc": "Nu bereikbaar, geen bevestiging van bezorging",
  "chat.info.group_alone": "Geen andere leden",
  "chat.info.today_at": "Vandaag {time}",
  "chat.info.sending": "Bezig met sturen…",
  "chat.info.failed": "Versturen mislukt",
  "chat.info.courier": "Meegedragen door een vriend",
  "chat.info.sent": "Verstuurd",
  "chat.info.queued": "Wacht om verstuurd te worden",
  "chat.info.waiting": "Wachten…",
  "chat.action.info": "Berichtinfo",
  "chat.action.save_photos": "Opslaan in foto’s",
  "chat.action.save_copy": "Een kopie opslaan",
  "chat.action.forward": "Doorsturen",
  "chat.action.select": "Selecteren",
  "chat.select.cancel": "Selectie annuleren",
  "chat.action.reply": "Beantwoorden",
  "chat.action.react": "Reageren met {emoji}",
  "chat.reply.replying_to": "Antwoord aan {name}",
  "chat.reply.cancel": "Antwoord annuleren",
  "chat.reply.a11y": "Antwoord aan {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Geciteerd bericht tonen",
  "chat.reaction.chip": "Reactie {emoji}",
  "chat.preview.reaction": "Reageerde met {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Gedeeld vanuit bitchat. Airhop kan het niet openen.",
  "chat.remote_media.tap_load": "Tik om te laden",
  "chat.remote_media.loading": "Laden…",
  "chat.remote_media.failed": "Laden mislukt. Tik om het opnieuw te proberen.",
  "chat.remote_media.internet_off": "Internet staat uit",
  "chat.remote_media.tor_paused": "Gepauzeerd zolang Tor aan staat",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Camera",
  "chat.attach.camera_desc": "Maak een foto of video",
  "chat.attach.camera_desc_photo": "Foto maken",
  "chat.attach.video": "Video opnemen",
  "chat.attach.video_desc": "Neem een korte clip op",
  "chat.attach.library": "Fotogalerij",
  "chat.attach.library_desc": "Kies uit je galerij",
  "chat.attach.document": "Document",
  "chat.attach.document_desc": "Stuur elk bestand of pdf",
  "chat.attach.voice": "Spraakbericht",
  "chat.attach.voice_desc": "Neem een spraakbericht op en stuur het",
  "chat.attach.ecash": "Ecash sturen",
  "chat.attach.ecash_desc": "Stuur Cashu-sats uit je portemonnee",
  "chat.attach.location": "Locatie",
  "chat.attach.location_desc": "Stuur waar je nu bent",
  "chat.attach.live": "Live gaan",
  "chat.attach.live_desc": "Stream je camera naar mensen in de buurt",
  "chat.attach.title": "Bijvoegen",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Locatie gedeeld",
  "chat.location.received_summary": "Heeft de locatie gedeeld",
  "chat.location.title": "Locatie",
  "chat.location.away": "{distance} naar het {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Openen in Maps",
  "chat.location.no_forward": "Locaties worden niet doorgestuurd",
  "chat.location.no_forward_body":
    "Een locatie gaat naar één persoon. Deel die van jou als je wilt dat iemand anders hem heeft.",
  "chat.location.no_fix": "Sta locatie toe om te zien hoe ver dit is",
  "chat.location.send_title": "Je locatie sturen",
  "chat.location.send_body":
    "{name} ziet één punt: waar je nu bent. Het blijft niet bijwerken.",
  "chat.location.send": "Locatie sturen",
  "chat.location.finding": "Je locatie zoeken…",
  "chat.location.no_location": "Je locatie kon niet worden opgehaald",
  "chat.location.no_location_body":
    "Sta locatietoegang toe en controleer of locatievoorzieningen aanstaan, en probeer het dan opnieuw.",
  "chat.location.not_delivered": "Je locatie kon niet worden gestuurd",
  "chat.location.not_delivered_body":
    "Een locatie is alleen de moeite waard zolang hij actueel is, dus hij komt niet in de wachtrij voor later. Probeer het opnieuw als {name} bereikbaar is.",
  "chat.location.direction.n": "noorden",
  "chat.location.direction.ne": "noordoosten",
  "chat.location.direction.e": "oosten",
  "chat.location.direction.se": "zuidoosten",
  "chat.location.direction.s": "zuiden",
  "chat.location.direction.sw": "zuidwesten",
  "chat.location.direction.w": "westen",
  "chat.location.direction.nw": "noordwesten",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Gebeld",
  "chat.ring.received_summary": "Heeft je gebeld",
  "chat.ring.alert.title": "{sender} belt je",
  "chat.ring.alert.body": "Bekijk je berichten",
  "chat.ring.alert.open": "Openen",
  "chat.ring.alert.snooze": "1 uur uitstellen",
  "chat.ring.sent_snoozed": "Gebeld · uitgesteld",
  "chat.ring.sent_too_soon": "Gebeld · te vroeg",
  "chat.ring.sent_not_allowed": "Gebeld · niet toegestaan",
  "chat.attach.send_anyway": "Toch sturen",
  "chat.attach.bitchat_too_big": "Dit komt misschien niet aan",
  "chat.attach.bitchat_too_big_body":
    "{name} zit op bitchat, dat halverwege opgeeft bij een groot bestand. Onder ongeveer 350 KiB is betrouwbaar. Naar een Airhop-contact sturen kent die grens niet.",
  "chat.attach.bitchat_unopenable": "Ze kunnen dit misschien niet openen",
  "chat.attach.bitchat_unopenable_body":
    "{name} zit op bitchat, dat foto’s en spraakberichten laat zien maar al het andere als een bestand toont dat het niet kan openen. Het komt aan, ze kunnen het alleen misschien niet bekijken.",
  "chat.attach.file": "Een bestand bijvoegen",
  "chat.attach.unavailable": "Bijlagen zijn hier niet mogelijk",
  "chat.attach.not_sent": "Bijlage niet verstuurd",
  "chat.attach.empty_file":
    "Dat bestand is leeg, er is dus niets om te versturen.",
  "chat.attach.read_failed":
    "Er ging iets mis bij het lezen van dat bestand. Probeer een ander.",
  "chat.attach.caption": "Voeg een bijschrift toe…",
  "chat.attach.send": "Bijlage sturen",
  "chat.attach.generic": "Bijlage",
  "chat.video_prep.preparing": "Video voorbereiden",
  "chat.video_prep.retrying": "Wordt verder verkleind",
  "chat.video_prep.waiting": "Wachten om video voor te bereiden",
  "chat.video_prep.cancel": "Stop met het voorbereiden van deze video",
  "chat.video_prep.too_large":
    "Deze video kon niet klein genoeg worden gemaakt om te versturen.",
  "chat.video_prep.unreadable":
    "Deze video kon niet worden geopend. Probeer een andere.",
  "chat.video_prep.failed":
    "Er ging iets mis bij het voorbereiden van die video. Probeer het opnieuw.",
  "chat.video_prep.interrupted":
    "Je verliet Airhop voordat de video klaar was. Probeer hem opnieuw te versturen.",
  "chat.trim.play": "Voorbeeld afspelen",
  "chat.trim.pause": "Voorbeeld pauzeren",
  "chat.trim.start": "Begin van de clip",
  "chat.trim.end": "Einde van de clip",
  "chat.media.view_full": "Foto op volledig scherm bekijken",
  "chat.media.gone_photo": "De foto staat niet op dit toestel",
  "chat.media.gone_video": "De video staat niet op dit toestel",
  "chat.media.gone_voice": "Het spraakbericht staat niet op dit toestel",
  "chat.media.gone_file": "Het bestand staat niet op dit toestel",
  "chat.media.gone_note":
    "Gewist van deze telefoon, of niet overgezet van je oude",
  "chat.media.ask_resend": "Opnieuw vragen",
  "chat.media.resend_draft": "Kun je {kind} nog eens sturen?",
  "chat.media.kind_photo": "die foto",
  "chat.media.kind_video": "die video",
  "chat.media.kind_voice": "dat spraakbericht",
  "chat.media.kind_file": "dat bestand",
  "chat.media.pause_voice": "Spraakbericht pauzeren",
  "chat.media.play_voice": "Spraakbericht afspelen",
  "chat.media.pause_video": "Video pauzeren",
  "chat.media.play_video": "Video afspelen",
  "chat.media.voice_back": "5 seconden terug",
  "chat.media.voice_forward": "5 seconden vooruit",
  "chat.media.image": "Afbeelding",
  "chat.media.tap_load_photo": "Tik om de foto te laden",
  "chat.media.tap_load_voice": "Tik om het spraakbericht te laden",
  "chat.media.open_document": "{name} openen",
  "chat.media.document": "document",
  "chat.media.tap_load_video": "Tik om de video te laden",
  "chat.media.video": "Video",
  "chat.media.photo": "Foto",
  "chat.media.close_photo": "Foto sluiten",
  "chat.media.save_photo": "Foto opslaan in je foto’s",
  "chat.media.share_photo": "Foto delen",
  "chat.media.saved_videos": "Opgeslagen in je video’s",
  "chat.media.saved_photos": "Opgeslagen in je foto’s",
  "chat.media.not_saved": "Niet opgeslagen",
  "chat.media.cant_open": "Bestand kan niet worden geopend",
  "chat.media.no_app":
    "Dit toestel heeft geen app om dit bestand te openen of te delen.",
  "chat.media.open_failed":
    "Het bestand kon niet worden geopend. Het is misschien uit de cache verwijderd.",
  "media.blocked.nostr_only":
    "Je kent deze persoon alleen via een relay. Alleen tekst kan. Foto’s, bestanden en spraakberichten hebben Bluetooth nodig.",
  "media.blocked.private_channel":
    "Een uitzendbijlage wordt wel ondertekend maar niet versleuteld, dus hem naar een privékanaal sturen zou hem onversleuteld verspreiden terwijl de tekst hier versleuteld blijft.",
  "media.blocked.private_group":
    "Een uitzendbijlage wordt wel ondertekend maar niet versleuteld, dus hem naar een privégroep sturen zou hem onversleuteld verspreiden terwijl de tekst hier versleuteld blijft.",
  "media.blocked.group_voice":
    "Live spraak bereikt groepsleden binnen Bluetooth-bereik. Er is nu niemand uit deze groep binnen bereik. Een spraakbericht aan een groep heeft internet nodig.",
  "media.blocked.group_voice_tor":
    "Live spraak bereikt groepsleden binnen Bluetooth-bereik. Er is nu niemand uit deze groep binnen bereik. Een spraakbericht kan niet via internet zolang Tor aan staat.",
  "media.blocked.group_voice_off":
    "Praten in een groep gebruikt live spraak, en die staat uit. Zet het aan in Instellingen om leden binnen Bluetooth-bereik te bereiken.",
  "media.blocked.location_channel":
    "Een locatiekanaal bereikt mensen via internet, en foto’s, bestanden en spraakberichten gaan via Bluetooth, dus die zouden nooit aankomen.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Spraakberichten zijn hier niet mogelijk",
  "chat.voice.hold_live": "Houd vast om live te praten",
  "chat.voice.hold_record": "Houd vast om een spraakbericht op te nemen",
  "chat.voice.cancel_recording": "Opname annuleren",
  "chat.voice.slide_cancel": "Schuif om te annuleren",
  "chat.voice.release_cancel": "Laat los om te annuleren",
  "chat.voice.a11y_toggle":
    "Tik twee keer om te beginnen of te stoppen met praten.",
  "chat.voice.limit_reached":
    "Grens van twee minuten bereikt, laat los om te versturen",
  "chat.voice.limit_sent": "Grens van twee minuten bereikt, bericht verstuurd",
  "chat.voice.stop_send": "Opname stoppen en versturen",
  "chat.video_note.hold": "Houd ingedrukt voor een videonotitie",
  "chat.video_note.a11y_toggle":
    "Tik twee keer om de opname te starten of te stoppen.",
  "chat.video_note.not_recorded": "Videonotitie is niet opgenomen",
  "chat.video_note.limit_sent": "Tijd is om, videonotitie verstuurd",
  "chat.video_note.a11y": "Videonotitie, tik twee keer voor geluid",
  "chat.video_note.sound_on": "Geluid aanzetten",
  "chat.video_note.sound_off": "Geluid uitzetten",
  "chat.live_video.preview": "Livevideo",
  "chat.live_video.badge": "Live",
  "chat.live_video.reconnecting": "Opnieuw verbinden…",
  "chat.live_video.a11y": "{name} is live. Dubbeltik om te kijken.",
  "chat.live_video.live_from": "{name} is live",
  "chat.live_video.sound": "Geluid",
  "chat.live_video.ended": "Uitzending beëindigd",
  "chat.live_video.title": "Livevideo",
  "chat.live_video.go_live": "Live gaan",
  "chat.live_video.end": "Stoppen",
  "chat.live_video.ending": "Wordt beëindigd…",
  "chat.live_video.end_title": "Livevideo stoppen?",
  "chat.live_video.end_body":
    "Bij stoppen blijft de opname in deze chat. Bij weggooien wordt iedereen die kijkt gevraagd hem te wissen.",
  "chat.live_video.discard": "Weggooien",
  "chat.live_video.keep": "Doorgaan met streamen",
  "chat.live_video.audience_room":
    "Iedereen binnen Bluetooth-bereik kan kijken.",
  "chat.live_video.audience_dm": "Alleen {name} kan kijken.",
  "chat.live_video.nobody": "Er is nu niemand binnen bereik om te kijken.",
  "chat.live_video.quality_low": "Laag",
  "chat.live_video.quality_medium": "Middel",
  "chat.live_video.quality_high": "Hoog",
  "chat.live_video.quality_low_hint":
    "Bereikt via Bluetooth mensen een paar sprongen verderop",
  "chat.live_video.quality_medium_hint":
    "Scherper, voor kijkers via Wi-Fi Aware of hetzelfde Wi-Fi-netwerk",
  "chat.live_video.quality_high_hint":
    "Scherpst, voor kijkers via Wi-Fi Aware of hetzelfde Wi-Fi-netwerk",
  "chat.live_video.quality_needs_wifi": "Heeft Wi-Fi in de buurt nodig",
  "chat.live_video.quality_bluetooth_note":
    "Middel en Hoog hebben Wi-Fi in de buurt nodig",
  "chat.live_video.signal_good": "Houdt het bij",
  "chat.live_video.signal_weak": "Loopt achter",
  "chat.live_video.signal_poor":
    "Te traag voor video, alleen geluid wordt verstuurd",
  "chat.live_video.mic": "Microfoon",
  "chat.live_video.no_sound": "Geen geluid",
  "chat.live_video.flip": "Camera wisselen",
  "chat.live_video.camera_lost": "De camera stopte, dus de stream is afgelopen",
  "chat.live_video.failed": "Kan niet live gaan",
  "chat.live_video.kept_here":
    "Te lang om als bestand te versturen. Iedereen die keek houdt een eigen kopie.",
  "chat.voice.lift_lock": "Schuif omhoog om handsfree op te nemen",
  "chat.voice.live_speaking": "{name} is aan het woord",
  "chat.voice.live_ended": "Beëindigd",
  "chat.voice.live_stopped": "Live spraak beëindigd",
  "voice.unavailable": "Live spraak niet beschikbaar",
  "voice.recording_stopped": "Opname gestopt",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Cameratoegang",
  "chat.perm.camera_purpose": "een foto maken om te versturen",
  "chat.perm.photo_label": "Fototoegang",
  "chat.perm.photo_purpose": "een foto of video kiezen om te versturen",
  "chat.perm.photo_save_purpose": "dit opslaan in je foto’s",
  "chat.perm.mic_label": "Microfoontoegang",
  "chat.perm.mic_live_purpose": "praten met mensen in de buurt",
  "chat.perm.mic_note_purpose": "een spraakbericht opnemen",
  "chat.perm.video_note_purpose": "een videonotitie op te nemen",
  "chat.perm.live_video_purpose": "live te gaan",
  "chat.perm.recording_stopped": "Opname gestopt",
  "chat.perm.record_failed":
    "De opname kon niet starten. Controleer de microfoonrechten.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Opgehaald",
  "chat.ecash.reclaimed": "Teruggenomen",
  "chat.ecash.locked": "Vergrendeld voor iemand anders",
  "chat.ecash.claiming": "Bezig met ophalen…",
  "chat.ecash.claim": "Ophalen",
  "chat.ecash.claim_amount": "{amount} {unit} ophalen",
  "chat.ecash.already_claimed": "Al opgehaald",
  "chat.ecash.already_claimed_body":
    "Alles in dit token zit al in je portemonnee, dus er is niets bijgekomen.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc":
    "Aan de mesh gegeven om zo goed mogelijk te bezorgen",
  "chat.info.queued_desc":
    "Vastgehouden op deze telefoon tot er een route naar ze is",
  "chat.info.reclaimed": "Teruggenomen",
  "chat.info.reclaimed_desc":
    "Je hebt deze betaling teruggenomen in je portemonnee, dus hij wordt niet bezorgd",
  "chat.info.about": "Over",
  "chat.info.group_desc":
    "Een privégroep. Alleen de leden kunnen hem lezen, via Bluetooth of internet.",
  "chat.info.teleported_desc":
    "Een openbaar locatiekanaal voor deze geohashcel. Iedereen in de cel, op Airhop of op bitchat, deelt het via internet. Je bent geteleporteerd, niet fysiek hier.",
  "chat.info.custom_desc":
    "Een eigen kanaal. Iedereen die de naam kent kan meedoen vanaf elk toestel met Airhop of bitchat.",
  "chat.info.private_e2ee": "Privé · end-to-end versleuteld",
  "chat.info.public_plain": "Openbaar · niet versleuteld",
  "chat.info.teleport_privacy":
    "Een plek waar je naartoe bent geteleporteerd. Het bereikt iedereen in deze cel via internet, en niemand binnen Bluetooth-bereik.",
  "chat.info.location_off_privacy":
    "Locatie staat uit, dus dit kanaal bereikt toestellen in de buurt alleen via Bluetooth. Zet locatie aan om de gebiedscel via internet te bereiken.",
  "chat.info.invite_privacy":
    "Alleen mensen die je via de link uitnodigt kunnen het lezen. Voor de rest blijft het verborgen, ook voor peers in de buurt.",
  "chat.info.public_privacy":
    "Iedereen die meedoet kan elk bericht lezen. Gebruik een direct bericht voor een privégesprek; directe berichten zijn end-to-end versleuteld.",
  "chat.info.remove_member": "Lid weghalen",
  "chat.info.remove_member_body":
    "{name} uit de groep halen? De groepssleutel wisselt, zodat diegene nieuwe berichten niet meer kan lezen.",
  "chat.info.message_member": "{name} schrijven",
  "chat.info.remove_member_a11y": "{name} weghalen",
  "chat.info.no_addable":
    "Geen bereikbare peers om toe te voegen. Leden moeten in de buurt zijn.",
  "chat.info.teleported_tag": "{level}  ·  geteleporteerd",
  "chat.info.active": "Actief",
  "chat.info.members": "Leden",
  "chat.info.bookmark": "Deze plek bewaren",
  "chat.info.remove_bookmark": "Uit bewaarde plekken halen",
  "chat.info.default_notice":
    "Standaardkanalen kun je niet verlaten. Ze horen bij het meshprotocol van Airhop.",
  "chat.info.custom_channel": "Eigen kanaal",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Geohash kopiëren",
  "chat.info.relays": "Relays",
  "chat.info.show_relays": "De relays tonen die dit kanaal dragen",
  "chat.info.relay_custom": "eigen",
  "chat.info.relays_none": "Geen. Deze cel is nu alleen Bluetooth.",
  "chat.info.search_members": "Leden zoeken",
  "chat.info.search_members_placeholder": "Leden zoeken…",
  "chat.info.teleported": "Geteleporteerd",
  "chat.info.creator": "Maker",
  "chat.info.no_matches": "Geen resultaten",
  "chat.info.no_one_here": "Nog niemand hier",
  "chat.info.add_members": "Leden toevoegen",
  "chat.info.add_selected": "Geselecteerde leden toevoegen",
  "chat.info.add": "Toevoegen",
  "chat.info.leave_group": "Groep verlaten",
  "chat.info.leave_channel": "Kanaal verlaten",
  "chat.info.leave": "Verlaten",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Aan het praten sinds {date}",
  "chat.contact.verified_since": "Geverifieerd sinds {date}",
  "chat.contact.anonymous": "Anoniem",
  "chat.contact.anonymous_desc":
    "Een geohash-schuilnaam zonder blijvende identiteit om te verifiëren",
  "chat.contact.verified": "Geverifieerd",
  "chat.contact.verified_desc": "Je hebt hun QR-code gescand",
  "chat.contact.verified_desc_compared": "Jullie hebben codes vergeleken",
  "chat.contact.not_verified": "Niet geverifieerd",
  "chat.contact.not_verified_desc":
    "Scan hun code, of vergelijk er een tijdens een gesprek, om te bevestigen dat zij het echt zijn",
  "chat.contact.e2ee": "End-to-end versleuteld",
  "chat.contact.e2ee_nostr":
    "Verpakt volgens NIP-17, dus relays kunnen het niet lezen",
  "chat.contact.e2ee_mesh":
    "Noise XX, plus Double Ratchet tussen Airhop-toestellen",
  "chat.contact.copy_nostr": "Publieke Nostr-sleutel kopiëren",
  "chat.contact.nostr_key": "Publieke Nostr-sleutel",
  "chat.contact.cell_key_note":
    "Deze sleutel hoort bij het gebied waar jullie elkaar tegenkwamen. Hij verandert als een van jullie verhuist, en het gesprek stopt daarmee. Wissel contacten uit om overal te kunnen doorpraten.",
  "chat.contact.peer_name": "Peernaam",
  "chat.contact.peer_id": "Peer-ID",
  "chat.contact.rename": "Hernoemen",
  "chat.contact.rename_needs_contact":
    "Je kunt mensen hernoemen van wie je de sleutels hebt. Wissel eerst contactkaarten uit, dan wordt dit een naam die alleen jij ziet.",
  "chat.contact.rename_needs_keys":
    "Nog geen sleutels voor dit contact. Schrijf ze, of scan hun code, en dan kun je een naam geven die alleen jij ziet.",
  "chat.contact.renamed_by_you": "Jouw naam voor diegene",
  "chat.contact.copy_peer_id": "Peer-ID kopiëren",
  "chat.contact.verify": "Contact verifiëren",
  "chat.contact.allow_ring": "Belmeldingen toestaan",
  "chat.contact.allow_ring_desc":
    "Laat ze je telefoon laten rinkelen om je aandacht te trekken, zelfs als dit gesprek gedempt is. Stille modus en Niet storen blijven gelden.",
  "chat.contact.allow_ring_needs_keys":
    "Nog geen sleutels voor dit contact. Schrijf ze, of scan hun code, om ze bij je te laten aanbellen.",
  "chat.contact.allow_ring_master_off":
    "Niemand kan je telefoon laten rinkelen tot je {setting} aanzet in Instellingen.",
  "chat.contact.ring_action": "Bellen",
  "chat.contact.ringing": "Belt…",
  "chat.contact.ring_hint_nearby":
    "Bellen werkt alleen zolang ze in de buurt zijn",
  "chat.contact.ring_hint_not_allowed":
    "Ze hebben je niet toegestaan om ze te bellen",
  "chat.contact.ring_hint_snoozed": "Ze hebben bellen voorlopig uitgesteld",
  "chat.contact.ring_hint_too_soon": "Ze zijn zojuist al gebeld",
  "chat.contact.ring_hint_again_in": "Opnieuw bellen over {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Mededelingen",
  "chat.notices.post_area": "Een mededeling in dit gebied plaatsen",
  "chat.notices.post_mesh": "Een mededeling op de mesh plaatsen",
  "chat.notices.mark_urgent": "Als dringend markeren",
  "chat.notices.post": "Mededeling plaatsen",
  "chat.notices.post_short": "Plaatsen",
  "chat.notices.delete": "Mededeling verwijderen",
  "chat.notices.delete_title": "Deze mededeling verwijderen?",
  "chat.notices.delete_body":
    "Iedereen die de mededeling heeft, wordt gevraagd die te verwijderen. Je kunt dit niet ongedaan maken.",
  "chat.notices.permanent": "Permanent",
  "chat.notices.fades_soon": "vervaagt binnenkort",
  "chat.notices.1_hour": "1 uur",
  "chat.notices.6_hours": "6 uur",
  "chat.notices.24_hours": "24 uur",
  "chat.notices.7_days": "7 dagen",
  "chat.notices.fading": "aan het vervagen",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Dringend",
  "chat.notices.permanent_warning":
    "Vervaagt nooit. Openbaar en gebonden aan dit gebied, en je kunt het niet terugnemen.",
  "chat.notices.none":
    "Nog geen mededelingen. Plaats er een zodat die hier voor anderen blijft staan.",

  // ---- Chats: search results ----
  "chat.search.photos": "Foto’s",
  "chat.search.videos": "Video’s",
  "chat.search.audio": "Audio",
  "chat.search.documents": "Documenten",
  "chat.search.links": "Links",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filteren op {filter}",
  "chat.search.no_photos": "Nog geen foto’s",
  "chat.search.no_videos": "Nog geen video’s",
  "chat.search.no_audio": "Nog geen audio",
  "chat.search.no_documents": "Nog geen documenten",
  "chat.search.no_links": "Nog geen links",
  "chat.search.no_ecash": "Nog geen ecash",
  "chat.search.no_photos_matching": "Geen foto’s gevonden voor “{query}”",
  "chat.search.no_videos_matching": "Geen video’s gevonden voor “{query}”",
  "chat.search.no_audio_matching": "Geen audio gevonden voor “{query}”",
  "chat.search.no_documents_matching":
    "Geen documenten gevonden voor “{query}”",
  "chat.search.no_links_matching": "Geen links gevonden voor “{query}”",
  "chat.search.no_ecash_matching": "Geen ecash gevonden voor “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} van {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} van jou",
  "chat.search.section_chats": "Chats",
  "chat.search.section_messages": "Berichten",
  "chat.search.section_notices": "Mededelingen",
  "chat.search.hint":
    "Zoek in berichten en chats, of kies hierboven een filter.",
  "chat.search.no_results": "Geen resultaten voor “{query}”",
  "chat.search.open_chat": "{name} openen",
  "chat.search.message_a11y": "{chat}, bericht van {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, jouw bericht: {snippet}",
  "chat.search.notice_a11y": "Mededeling in {chat} van {author}: {snippet}",
  "chat.search.urgent": "Dringend ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Alles als gelezen markeren",
  "chat.notif.clear_list": "Lijst leegmaken",
  "chat.notif.title": "Meldingen",
  "chat.notif.clear_short": "Leegmaken",
  "chat.notif.close": "Meldingen sluiten",
  "chat.notif.none": "Nog geen meldingen",
  "chat.notif.none_desc":
    "Berichten, vermeldingen en mededelingen uit je kanalen en chats komen hier te staan.",
  "chat.notif.new": "Nieuw",
  "chat.notif.notice_in": "mededeling in {channel}",
  "chat.notif.in_room": "in {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Doorsturen naar…",
  "chat.forward.to": "Doorsturen naar {name}",
  "chat.forward.cant_send_here": "Hier kan niet worden doorgestuurd",
  "chat.forward.cant_send_to": "Kan niet worden doorgestuurd naar {name}",
  "chat.forward.too_long_for_dm":
    "Te lang voor een direct bericht. Stuur het in plaats daarvan door naar een kanaal of groep.",
  "chat.forward.too_long_for_public":
    "Te lang voor een openbare ruimte, waar het als spam verborgen zou worden. Stuur het liever door naar een groep.",
  "chat.forward.channels": "Kanalen",
  "chat.forward.groups": "Groepen",
  "chat.forward.locations": "Locaties",
  "chat.forward.dms": "Directe berichten",
  "chat.forward.none": "Nog geen andere chats",
  "chat.forward.app_row": "Niet doorgestuurd",
  "chat.forward.app_row_body":
    "Deze regel komt van Airhop, niet van een persoon, dus er is niets om door te sturen.",
  "chat.forward.has_ecash":
    "Dit bevat ecash, en wie het als eerste ophaalt, houdt het geld, dus het wordt niet doorgestuurd.",
  "chat.forward.public_title": "Doorsturen naar {name}?",
  "chat.forward.public_mesh_body":
    "Iedereen in de buurt kan het daar lezen, en het is niet terug te nemen.",
  "chat.forward.public_geo_body":
    "Iedereen in dit gebied kan het daar lezen, ook via openbare internetrelays, en het is niet terug te nemen.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Mesh wordt gestart…",
  "mesh.banner.no_bluetooth": "Geen Bluetooth op dit toestel · alleen internet",
  "mesh.banner.bluetooth_off": "Bluetooth uit · mesh niet beschikbaar",
  "mesh.banner.bluetooth_off_wifi": "Bluetooth uit · mesh draait via Wi-Fi",
  "mesh.banner.permission_needed": "Bluetooth-toestemming nodig",
  "mesh.banner.blocked":
    "Bluetooth geblokkeerd · sta het toe in de instellingen",
  "mesh.banner.advertising_unsupported":
    "Deze telefoon ziet anderen wel, maar kan zelf niet gevonden worden",
  "mesh.banner.paused": "Mesh gepauzeerd · je bent weg",
  "mesh.banner.location_off": "Locatie uit · locatiekanalen alleen in de buurt",
  "mesh.banner.battery_saver": "Batterijbesparing · minder vaak scannen",
  "mesh.banner.wipe_incomplete":
    "Wissen niet afgemaakt · er kan wat data over zijn, opnieuw openen probeert het nog eens",
  "mesh.banner.identity_elsewhere":
    "Je identiteit staat ook op een andere telefoon · wis de telefoon die je niet gebruikt",
  "mesh.banner.wifi_off": "Wi-Fi uit · grote bestanden gaan langzamer",
  "mesh.banner.clock_skew":
    "De klok van deze telefoon klopt niet · zet datum en tijd op automatisch",
  "mesh.banner.internet_off": "Internet uit · alleen Bluetooth",
  "mesh.banner.relaying": "Geen peers in de buurt · doorgeven via Nostr",
  "mesh.banner.tor": "Tor aan · internetverkeer omgeleid",
  "mesh.banner.tor_starting": "Tor wordt gestart · verbinden",
  "mesh.banner.tor_blocked":
    "Tor kon geen verbinding maken · de mesh werkt gewoon door",
  "mesh.banner.gateway":
    "Internetgateway aan · doorgeven voor peers in de buurt",
  "mesh.banner.bridge": "Meshbrug aan · openbare chat gekoppeld",
  "mesh.banner.background_limits":
    "{brand} kan de mesh op de achtergrond pauzeren",
  "mesh.banner.action.turn_on": "Aanzetten",
  "mesh.banner.action.allow": "Toestaan",
  "mesh.banner.action.resume": "Hervatten",
  "mesh.banner.action.fix": "Oplossen",
  "mesh.banner.hint.resume": "Start de mesh opnieuw",
  "mesh.banner.hint.enable_bluetooth":
    "Vraagt Android om Bluetooth aan te zetten",
  "mesh.banner.hint.app_settings":
    "Opent de rechten van Airhop in de systeeminstellingen",
  "mesh.banner.hint.battery_settings":
    "Opent de achtergrondinstellingen van deze telefoon",
  "mesh.banner.hint.tor_settings": "Opent de Tor-instellingen van Airhop",
  "mesh.banner.hint.enable_location":
    "Vraagt om locatietoegang, of legt uit hoe je die in de instellingen toestaat",
  "mesh.banner.dismiss": "Sluiten: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Verbergt deze melding voorgoed",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Zoeken naar peers in de buurt…",
  "mesh.radar.starting": "Mesh wordt gestart…",
  "mesh.radar.no_bluetooth": "Dit toestel heeft geen Bluetooth",
  "mesh.radar.bluetooth_off": "Bluetooth uit · niet aan het scannen",
  "mesh.radar.permission_needed": "Bluetooth-toestemming nodig",
  "mesh.radar.blocked": "Bluetooth geblokkeerd",
  "mesh.radar.hint_rings":
    "De ringen tonen de sterkte van het BLE-signaal, niet de afstand",
  "mesh.radar.hint_checking": "Bluetooth en rechten worden gecontroleerd",
  "mesh.radar.hint_internet": "Berichten blijven via internet gaan",
  "mesh.radar.hint_turn_on": "Zet Bluetooth aan om peers te vinden",
  "mesh.radar.hint_allow": "Sta Bluetooth toe om peers te vinden",
  "mesh.radar.hint_allow_settings":
    "Sta Bluetooth toe in de instellingen om peers te vinden",
  "mesh.radar.signal_strong": "Sterk",
  "mesh.radar.signal_medium": "Gemiddeld",
  "mesh.radar.signal_weak": "Zwak",
  "mesh.radar.you_center": "Jij, in het midden van de mesh",
  "mesh.radar.sonar_hint":
    "Speelt een sonarveeg af. Het scannen loopt al continu door.",
  "mesh.radar.paused": "Mesh gepauzeerd · je bent weg",
  "mesh.radar.ring_hint":
    "De plek van de ring weerspiegelt de signaalsterkte, niet de afstand",
  "mesh.radar.set_online":
    "Zet je status in je profiel op Online om peers te vinden",
  "mesh.radar.peer_in_range": "{name}, binnen bereik",
  "mesh.radar.peer_recent": "{name}, onlangs gezien",
  "mesh.radar.relay_in_range": "{name}, relayknooppunt, binnen bereik",
  "mesh.radar.relay_recent": "{name}, relayknooppunt, onlangs gezien",
  "mesh.radar.peer_hint":
    "Opent de opties om deze peer te schrijven of te betalen",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Geen peers in de buurt",
  "mesh.peer.none_desc":
    "Andere toestellen met Airhop of bitchat binnen Bluetooth-bereik verschijnen hier.",
  "mesh.peer.id_copied": "Peer-ID gekopieerd",
  "mesh.peer.copy_id": "Peer-ID kopiëren",
  "mesh.peer.their_name": "Noemt zich {name}",
  "mesh.peer.in_range": "Binnen bereik",
  "mesh.peer.relay": "Relayknooppunt",
  "mesh.peer.relay_body":
    "Een radio die iemand aan heeft laten staan om de mesh groter te maken. Hij draagt berichten die hij zelf niet kan lezen. Er is hier niemand om te schrijven.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, relayknooppunt",
  "mesh.peer.send_dm": "Een direct bericht sturen",
  "mesh.peer.message": "Bericht",
  "mesh.peer.send_sats": "Ecash sturen",
  "mesh.peer.view_peer_online": "Peer {name} bekijken, online",
  "mesh.peer.view_relay_online": "Peer {name} bekijken, online, relayknooppunt",
  "mesh.peer.last_seen_at": "Laatst gezien {ago}",
  "mesh.peer.direct": "Directe verbinding",
  "mesh.peer.check_distance": "Afstand nagaan",
  "mesh.peer.checking": "Bezig met nagaan",
  "mesh.peer.no_reply": "Geen antwoord",
  "mesh.peer.no_reply_hint":
    "Misschien zijn ze verder gelopen, of geeft hun app geen antwoord",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Regio",
  "mesh.level.province": "Provincie",
  "mesh.level.city": "Stad",
  "mesh.level.neighborhood": "Buurt",
  "mesh.level.block": "Huizenblok",
  "mesh.level.building": "Gebouw",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Beschikbaar",
  "wallet.balance.unit_hint": "Wisselt tussen satoshi en bitcoin",
  "wallet.balance.a11y": "Saldo {value} {unit}",
  "wallet.balance.locked":
    "De opslag van de portemonnee zit op slot. Je ecash staat in een versleuteld bestand waarvan de sleutel in de sleutelhanger van het toestel zit, en dat bestand ging niet open. Ontgrendel je toestel en open Airhop opnieuw.",
  "wallet.balance.tor_blocked":
    "Tor staat aan, dus mintverzoeken zijn geblokkeerd: ze zouden over het open net gaan en je IP aan je ecash koppelen. Sturen en ontvangen over de mesh werkt gewoon. Wil je toch mints bereiken, zet dan {setting} aan in Instellingen.",
  "wallet.balance.offline":
    "Offline. Je kunt nog steeds mensen in de buurt betalen en tokens sturen.",
  "wallet.balance.internet_off":
    "Internet staat uit, dus de portemonnee werkt alleen in de buurt. Zet {setting} aan in Instellingen om mints te bereiken.",
  "wallet.balance.unconfirmed_note": "{amount} nog niet bevestigd bij de mint",
  "wallet.balance.reserved_note":
    "{amount} apart gezet voor een lopende verzending",
  "wallet.balance.other_mint_note": "{amount} bij een andere mint",
  "wallet.balance.test_mint_note":
    "Bevat speelgeld van een testmint. Dat is geen bitcoin en kan niet worden uitbetaald.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Een ecash-token sturen, niet mogelijk met een leeg saldo",
  "wallet.action.scan": "Scannen",
  "wallet.action.scan_a11y": "Een token, factuur of npub scannen",
  "wallet.choose.paste": "Token plakken",
  "wallet.choose.paste_desc": "Werkt offline",
  "wallet.choose.scan": "QR-code scannen",
  "wallet.choose.scan_desc": "Een Cashu-token uit elke portemonnee",
  "wallet.choose.topup": "Opwaarderen via Lightning",
  "wallet.choose.topup_desc":
    "Betaal een factuur vanuit elke Lightning-portemonnee",
  "wallet.choose.token": "Token maken",
  "wallet.choose.token_desc": "Deel het of toon een QR-code, ook offline",
  "wallet.choose.zap": "Een Nostr-contact zappen",
  "wallet.choose.zap_desc": "Naar hun npub, via internet",
  "wallet.choose.invoice": "Lightning-factuur betalen",
  "wallet.choose.invoice_desc": "Uitbetalen naar elke Lightning-portemonnee",
  "wallet.choose.tor_paused": "Gepauzeerd zolang Tor aan staat",
  "wallet.choose.offline": "Heeft internet nodig",
  "wallet.choose.internet_off": "Internet staat uit",
  "wallet.choose.needs_mint": "Voeg eerst een mint toe",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Het token kon niet worden gemaakt",
  "wallet.send.unverified_note":
    "Een deel van deze betaling is ecash die de mint nog niet heeft bevestigd.",
  "wallet.send.title": "Ecash sturen",
  "wallet.send.amount_in": "Bedrag in {unit}",
  "wallet.send.body":
    "Offline gemaakt uit ecash die je al hebt. Er gaat niets definitief van je saldo af tot je bevestigt dat het token is aangekomen.",
  "wallet.send.fee_note":
    "{spend} {unit} gaat van je saldo af; de extra {fee} dekt de mintkosten die zij anders zouden betalen",
  "wallet.send.qr_too_big":
    "Dit token is over te veel munten verdeeld om in een QR-code te passen. Deel of kopieer het, of ververs bij de mint om het samen te voegen.",
  "wallet.send.bearer_note":
    "Wie deze reeks heeft, is eigenaar van het geld. De munten zijn apart gezet, niet uitgegeven: als hij niemand bereikt, kun je ze terugnemen onder Activiteit.",
  "wallet.send.qr_too_big_short":
    "Dit token is over te veel munten verdeeld om in een QR-code te passen. Deel of kopieer het.",
  "wallet.send.scan_note":
    "Laat ze dit vanuit hun eigen portemonnee scannen. Je kunt het terugnemen tot je het als ontvangen markeert.",
  "wallet.send.mesh_note":
    "Het token gaat als versleuteld direct bericht over de mesh. Geen internet nodig.",
  "wallet.send.no_peers_note":
    "Open het Mesh-tabblad om toestellen in de buurt te vinden, of deel het token op een andere manier.",
  "wallet.send.send_to": "Naar {name} sturen",
  "wallet.send.memo": "Notitie (optioneel, reist mee met het token)",
  "wallet.send.building": "Bezig met maken…",
  "wallet.send.build": "Token maken",
  "wallet.send.inexact_body":
    "Je munten kunnen offline niet precies {amount} {unit} maken. Het kleinste token dat je kunt maken is {spend} {unit}, en offline bestaat er geen wisselgeld: de extra {extra} {unit} gaat naar de ontvanger.\n\nVerversen bij de mint terwijl je online bent zou je munten opsplitsen in coupures die precies uitkomen.",
  "wallet.send.send_amount": "{amount} sturen",
  "wallet.send.sent_to": "{amount} {unit} naar {name} gestuurd",
  "wallet.send.sent_to_body":
    "{route} Je kunt het terugnemen onder Activiteit tot je bevestigt dat ze het hebben, of tot de mint ons vertelt dat het token is ingewisseld.",
  "wallet.send.copy_token": "Token kopiëren",
  "wallet.send.share_token": "Token delen",
  "wallet.send.open_in_wallet": "Dit token in een andere portemonnee openen",
  "wallet.send.open_in_wallet_short": "In portemonnee openen",
  "wallet.send.to_peer": "Het token naar een peer in de buurt sturen",
  "wallet.send.to_peer_short": "Naar peer sturen",
  "wallet.send.mark_delivered": "Als ontvangen markeren",
  "wallet.send.they_got_it": "Ze hebben het",
  "wallet.send.keep_pending": "Deze verzending in afwachting laten",
  "wallet.send.decide_later": "Later beslissen",
  "wallet.send.no_peers": "Geen peers binnen bereik",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Dit is je eigen betaling",
  "wallet.receive.own_payment_body":
    "Deze munten staan nog apart voor een verzending die je niet hebt afgerond, dus er valt niets op te halen. Gebruik Terugnemen bij die betaling om ze meteen terug in je saldo te zetten.",
  "wallet.receive.already_have": "Zit al in je portemonnee",
  "wallet.receive.already_have_body":
    "Alles in dit token staat hier al, dus er is niets bijgekomen. De saldo’s zijn onveranderd.",
  "wallet.receive.claiming": "Wacht nog op de mint",
  "wallet.receive.claiming_body":
    "Een eerdere ophaalpoging van dit token is nog niet bevestigd door de mint, dus er is niets nieuws verstuurd. De portemonnee handelt het vanzelf af. Heeft de mint het nooit ontvangen, dan kun je het opnieuw ophalen.",
  "wallet.receive.stored_unconfirmed":
    "Opgeslagen van {mint}, maar nog niet bevestigd bij de mint ({reason}).",
  "wallet.receive.offline": "offline",
  "wallet.receive.redeemed_here":
    "Ingewisseld bij {mint}. Deze ecash is nu alleen van jou: de kopie van de afzender werkt niet meer.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Ingewisseld bij {mint}. Het is nu aantoonbaar van jou: de kopie van dit token bij de afzender werkt niet meer.",
  "wallet.receive.pending_unconfirmed":
    "Opgeslagen van {mint}, maar de mint heeft nog niet bevestigd dat het onbesteed is. De handtekening klopt wel, dus het token is echt. Het wordt automatisch bij de mint bevestigd zodra je online bent.",
  "wallet.receive.dleq_ok":
    "De handtekening van de mint klopt, dus het token is echt.",
  "wallet.receive.dleq_warning":
    "Tot het online is bevestigd, kan de afzender het in principe elders hebben uitgegeven.",
  "wallet.receive.failed": "Ontvangen lukte niet",
  "wallet.receive.title": "Ecash ontvangen",
  "wallet.receive.body":
    "Plak een Cashu-token. Online wordt het meteen bij de mint ingewisseld; offline wordt het opgeslagen en automatisch bij de mint bevestigd zodra je weer online bent.",
  "wallet.receive.scan": "Een ecash-QR-code scannen",
  "wallet.receive.receiving": "Bezig met ontvangen…",
  "wallet.receive.paste": "Plakken vanaf het klembord",
  "wallet.receive.trust_mint_body":
    "Voeg {mint} alleen toe als je de beheerder vertrouwt: een mint houdt de Bitcoin die achter je ecash zit. Toevoegen vraagt één keer internet; daarna kun je tokens ervan ook offline ontvangen.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap ontvangen van {from}… en in je portemonnee ingewisseld.",
  "wallet.zap.title": "Een Nostr-identiteit zappen",
  "wallet.zap.not_npub": "geen npub",
  "wallet.zap.bad_key": "verkeerde sleutel",
  "wallet.zap.invalid_pubkey": "Ongeldige publieke sleutel",
  "wallet.zap.invalid_pubkey_body":
    "Vul een npub1… of een publieke Nostr-sleutel van 64 hex-tekens in.",
  "wallet.zap.sent": "Nutzap verstuurd",
  "wallet.zap.body":
    "Als ze NIP-61-nutzapgegevens publiceren, wordt de ecash aan hun sleutel vastgezet zodat niemand anders hem kan uitgeven, en kun je hem niet meer terugnemen. Zo niet, dan gaat hij als een token dat je wel kunt terugnemen. Je hoort welke van de twee het werd.",
  "wallet.zap.contact": "{name} zappen",
  "wallet.zap.pubkey_placeholder": "npub1… of 64 hex-tekens",
  "wallet.zap.sending": "Bezig met sturen…",
  "wallet.nostr.copied_body":
    "Geef dit aan iemand en die kan je zappen vanuit Airhop of een andere Nostr-portemonnee, zonder Bluetooth.",
  "wallet.nostr.copy_key":
    "Kopieer je Nostr-sleutel zodat mensen je kunnen zappen",
  "wallet.nostr.your_key": "Jouw Nostr-sleutel",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Mint toegevoegd",
  "wallet.mint.add_failed": "De mint kon niet worden toegevoegd",
  "wallet.mint.added_named": "{name} toegevoegd",
  "wallet.mint.added_body":
    "{mint} geeft {units} uit. De sleutels staan op dit toestel, dus tokens ervan zijn nu ook zonder internet te controleren.",
  "wallet.mint.remove_plain":
    "{mint} uit je portemonnee halen? De opgeslagen sleutels gaan mee, dus tokens ervan zijn dan offline niet meer te controleren.",
  "wallet.mint.remove_holdings":
    "{mint} houdt:\n{holdings}\nVerwijderen wist dit allemaal van dit toestel. Neem het eerst op of stuur het weg.",
  "wallet.mint.title": "Mints",
  "wallet.mint.none_desc":
    "Een mint geeft je ecash uit en wisselt het in. Voeg er een toe om via Lightning op te waarderen of tokens ervan te accepteren.",
  "wallet.mint.add": "Een mint toevoegen",
  "wallet.mint.add_body":
    "Een mint houdt de Bitcoin die achter je ecash zit, dus kies er een die je het saldo toevertrouwt dat je daar bewaart. De URL wordt gecontroleerd voordat hij wordt opgeslagen. Draai je eigen mint met Nutshell als je liever niemand vertrouwt.",
  "wallet.mint.consolidate_body":
    "Een token kan altijd maar één mint noemen, dus een saldo dat over meerdere mints verdeeld is kan geen bedrag betalen dat groter is dan wat de grootste ervan houdt. Airhop kan het verplaatsen: elke andere mint betaalt een Lightning-factuur van de mint die jij kiest. Het kost een kleine routeringsvergoeding en heeft internet nodig.",
  "wallet.mint.add_short": "Mint toevoegen",
  "wallet.mint.checking": "Bezig met controleren…",
  "wallet.mint.remove_with_balance": "Een mint met saldo weghalen?",
  "wallet.mint.remove": "Mint weghalen",
  "wallet.mint.delete_anyway": "Toch verwijderen",
  "wallet.mint.consolidate": "Alle saldo’s naar één mint verplaatsen",
  "wallet.mint.confirm_with": "Saldo controleren bij {mint}",
  "wallet.mint.available_amount": "{amount} {unit} beschikbaar",
  "wallet.mint.move_everything_to": "Alles naar {mint} verplaatsen",
  "wallet.mint.consolidate_title": "Naar één mint verplaatsen",
  "wallet.mint.moving": "Bezig met verplaatsen…",
  "wallet.mint.move": "Verplaatsen",
  "wallet.mint.moved": "Verplaatst",
  "wallet.mint.moved_body":
    "{amount} {unit} staat nu bij {mint}, na {fees} {unit} aan Lightning-routeringskosten.",
  "wallet.mint.nothing_moved": "Er is niets verplaatst",
  "wallet.mint.move_pending": "Onderweg",
  "wallet.mint.deposit_pending":
    "{amount} {unit} heeft {mint} verlaten en is onderweg naar {target}. Het komt aan zodra de overdracht is opgehaald, en de portemonnee blijft het proberen.",
  "wallet.mint.destination": "· bestemming",
  "wallet.mint.will_move": "· wordt verplaatst",
  "wallet.mint.issued_by": "Uitgegeven door",
  "wallet.mint.test_badge": "Test",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Airhop-portemonnee opwaarderen",
  "wallet.ln.invoice_failed": "De factuur kon niet worden gemaakt",
  "wallet.ln.price_failed": "Deze factuur kon niet worden geprijsd",
  "wallet.ln.paid": "Betaald",
  "wallet.ln.deposit_credited":
    "Factuur betaald en {amount} {unit} uitgegeven door {mint}. Dit saldo is bevestigd: je kunt het meteen offline uitgeven.",
  "wallet.ln.withdrawn":
    "{amount} {unit} betaald via Lightning. De mint rekende {fee} {unit} aan routeringskosten.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} betaald via Lightning. De mint rekende {fee} {unit} aan routeringskosten en gaf {change} {unit} van de reserve terug aan je saldo.",
  "wallet.ln.payment_failed": "Betaling mislukt",
  "wallet.ln.deposit_body":
    "De mint geeft je een factuur. Betaal hem vanuit een willekeurige Lightning-portemonnee en de sats komen terug als ecash dat je offline kunt uitgeven.",
  "wallet.ln.pay_invoice_for":
    "Betaal deze factuur van {amount} {unit}. De portemonnee let op de betaling en geeft je ecash vanzelf uit.",
  "wallet.ln.expired_body":
    "Deze factuur is verlopen. Als je hem al hebt betaald, wordt het saldo vanzelf bijgeschreven.",
  "wallet.ln.waiting_expires":
    "Wachten op betaling · verloopt over {countdown}",
  "wallet.ln.withdraw_body":
    "Plak een bolt11-factuur en de mint betaalt hem uit je ecash. Je krijgt eerst de routeringsreserve te horen; wat de routering niet gebruikt komt terug op je saldo.",
  "wallet.ln.up_to": "tot {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "{amount} {unit} betalen",
  "wallet.ln.deposit_title": "Opwaarderen via Lightning",
  "wallet.ln.amount_placeholder": "Bedrag in sats",
  "wallet.ln.requesting": "Bezig met aanvragen…",
  "wallet.ln.get_invoice": "Factuur ophalen",
  "wallet.ln.copy_invoice": "Factuur kopiëren",
  "wallet.ln.open_wallet": "In een Lightning-portemonnee openen",
  "wallet.ln.open_wallet_short": "In portemonnee openen",
  "wallet.ln.waiting": "Wachten op betaling…",
  "wallet.ln.new_invoice": "Een nieuwe factuur maken",
  "wallet.ln.new_invoice_short": "Nieuwe factuur",
  "wallet.ln.withdraw_title": "Uitbetalen naar Lightning",
  "wallet.ln.scan_invoice": "De QR-code van een Lightning-factuur scannen",
  "wallet.ln.paid_from": "Betaald vanaf",
  "wallet.ln.invoice": "Factuur",
  "wallet.ln.routing_reserve": "Routeringsreserve",
  "wallet.ln.reserved": "Apart gezet van het saldo",
  "wallet.ln.paying": "Bezig met betalen…",
  "wallet.ln.get_quote": "Offerte ophalen",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "De back-up kon niet worden ingesteld",
  "wallet.backup.on": "Back-up aan",
  "wallet.backup.on_body":
    "Je saldo kan nu uit die twaalf woorden worden herbouwd.\n\nWat iemand anders je heeft gegeven valt buiten de zin tot je bij de mint ververst, en voor herstel is je lijst met mints nodig, dus schrijf die naast de woorden op.",
  "wallet.backup.no_phrase": "Geen zin opgeslagen",
  "wallet.backup.no_phrase_body":
    "De herstelzin kon niet uit de sleutelhanger van het toestel worden gelezen. Ontgrendel het toestel en probeer het opnieuw.",
  "wallet.backup.replace_title": "Je huidige zin vervangen?",
  "wallet.backup.replace_body":
    "Je hebt al een herstelzin. Een andere terugzetten vervangt hem. Munten die de oude zin al dekte blijven op dit toestel uit te geven, maar zijn niet meer te herstellen, dus zorg dat de oude woorden opgeschreven zijn voordat je doorgaat.",
  "wallet.backup.replace": "Vervangen",
  "wallet.backup.replace_unseen_body":
    "Deze portemonnee heeft al een herstelzin, voor je aangemaakt bij het instellen, en je munten zijn daarmee gemaakt. Een andere zin herstellen vervangt hem voorgoed. De munten blijven uitgeefbaar op dit toestel en gaan bij de volgende vernieuwing van elke mint onder de nieuwe zin vallen.",
  "wallet.backup.invalid_phrase": "Die zin is niet geldig",
  "wallet.backup.invalid_phrase_body":
    "De zin heeft een ingebouwde controlesom en deze komt daar niet doorheen. Zoek naar een verkeerd getypt, ontbrekend of verwisseld woord.",
  "wallet.backup.not_bip39":
    "Dit zijn geen BIP-39-woorden: {words}. Controleer de spelling.",
  "wallet.backup.add_mint_first": "Voeg eerst een mint toe",
  "wallet.backup.add_mint_first_body":
    "Herstel werkt door een mint te vragen welke munten hij voor jou heeft ondertekend, dus moet hij weten welke mint hij moet vragen. Voeg de mints toe die je gebruikte en zet dan terug.",
  "wallet.backup.restore_failed": "Terugzetten mislukt",
  "wallet.backup.phrase": "Herstelzin",
  "wallet.backup.auth_prompt":
    "Bevestig dat jij het bent om je herstelzin te tonen",
  "wallet.backup.state_unconfirmed": "Back-up aan maar niet bevestigd",
  "wallet.backup.state_off": "Back-up uit",
  "wallet.backup.badge_on": "Aan",
  "wallet.backup.badge_unconfirmed": "Niet bevestigd",
  "wallet.backup.badge_off": "Uit",
  "wallet.backup.view": "Herstelzin bekijken",
  "wallet.backup.setup": "Een herstelzin instellen",
  "wallet.backup.view_short": "Zin bekijken",
  "wallet.backup.setup_short": "Instellen",
  "wallet.backup.restore": "Een portemonnee terugzetten met een herstelzin",
  "wallet.backup.restore_short": "Terugzetten",
  "wallet.backup.setup_title": "Een herstelzin instellen",
  "wallet.backup.on_body_short":
    "Je saldo kan op een nieuw toestel worden herbouwd uit je twaalf woorden.",
  "wallet.backup.unconfirmed_body":
    "Je hebt nooit bevestigd dat je ze hebt opgeschreven. Op dit moment bestaan de woorden alleen op deze telefoon, en dat is nu net het ding waar een back-up tegen zou moeten beschermen. Bekijk de zin en schrijf hem op.",
  "wallet.backup.not_covered":
    "{amount} is nog niet gedekt. Munten die je hebt gekregen dragen de geheimen mee van wie ze stuurde, dus ze vallen pas onder jouw zin zodra ze zijn omgeruild. Ververs een mint om ze veilig te stellen.",
  "wallet.backup.off_body":
    "Je ecash bestaat alleen op deze telefoon. Raak je hem kwijt, dan kan niemand het geld terughalen, jij ook niet. Een herstelzin is twaalf woorden waarmee je saldo overal weer opgebouwd kan worden.",
  "wallet.backup.about_to_see":
    "Je gaat zo twaalf woorden zien. Zij zijn het geld.",
  "wallet.backup.exact_order":
    "Twaalf woorden, precies in deze volgorde. Wie ze heeft, heeft je saldo.",
  "wallet.backup.verify_body":
    "Een zin die niemand heeft opgeschreven is erger dan geen zin, want hij lijkt op een vangnet dat er niet is. Twee woorden ter bevestiging.",
  "wallet.backup.verify_mismatch":
    "Dat komt niet overeen. Controleer je opgeschreven kopie.",
  "wallet.backup.restore_body":
    "Vul de twaalf woorden in. Airhop leidt je munten opnieuw af en vraagt elke mint welke hij heeft ondertekend, zodat het saldo terugkomt uit de administratie die de mint bijhoudt.",
  "wallet.backup.warn_secret":
    "Iedereen die ze leest kan je saldo meenemen. Maak er geen schermafbeelding van en bewaar ze niet op deze telefoon.",
  "wallet.backup.warn_paper":
    "Schrijf ze op papier en bewaar ze ergens veilig. Airhop kan ze je niet nog eens laten zien als de telefoon weg is.",
  "wallet.backup.warn_scope":
    "Ze bouwen alleen je ecash weer op. Je identiteit, chats en contacten vallen er niet onder.",
  "wallet.backup.warn_mints":
    "Herstel moet een mint vragen welke munten hij heeft ondertekend, dus schrijf je lijst met mints naast de woorden op.",
  "wallet.backup.preparing": "Bezig met voorbereiden…",
  "wallet.backup.show_phrase": "Mijn zin tonen",
  "wallet.backup.your_phrase": "Jouw herstelzin",
  "wallet.backup.write_down": "Schrijf deze op",
  "wallet.backup.copy_phrase": "Herstelzin naar het klembord kopiëren",
  "wallet.backup.copy_clipboard": "Naar klembord kopiëren",
  "wallet.backup.written_down": "Ik heb ze opgeschreven",
  "wallet.backup.check_copy": "Controleer je kopie",
  "wallet.backup.confirm": "Bevestigen",
  "wallet.backup.restore_title": "Terugzetten met een zin",
  "wallet.backup.phrase_placeholder": "twaalf woorden, gescheiden door spaties",
  "wallet.backup.no_mints_yet":
    "Nog geen mints toegevoegd. Herstel moet een specifieke mint vragen, dus voeg eerst de mints toe die je gebruikte.",
  "wallet.backup.scanning": "Bezig met doorzoeken…",
  "wallet.backup.restore_progress": "{mint} · sleutelset {step} van {total}",
  "wallet.backup.will_scan":
    "Wordt doorzocht: {mints}. Een mint die je niet hebt toegevoegd wordt nooit gevraagd, dus het saldo daar blijft onzichtbaar.",
  "wallet.backup.word_n": "Woord {position}",
  "wallet.backup.unreachable_mints":
    "Niet bereikt: {mints}. Het saldo dat daar staat bestaat nog steeds. Probeer het opnieuw met een betere verbinding.",
  "wallet.backup.nothing_recovered":
    "Er is niets hersteld van de doorzochte mints.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Als ontvangen markeren?",
  "wallet.delivered.body":
    "Hiermee laat je {amount} {unit} definitief los. Als het in werkelijkheid nooit is aangekomen, kun je het niet meer terugnemen.",
  "wallet.delivered.body_generic":
    "Hiermee laat je het gereserveerde bedrag definitief los. Als het in werkelijkheid nooit is aangekomen, kun je het niet meer terugnemen.",
  "wallet.delivered.cancel": "Nog niet",
  "wallet.delivered.confirm": "Ze hebben het",
  "wallet.reclaim.title": "Dit token terugnemen?",
  "wallet.reclaim.body":
    "De {amount} {unit} gaat terug naar je saldo, en het token dat je hebt doorgegeven werkt niet meer zodra de mint bereikbaar is. Wisselen ze het eerder in, dan blijft het geld van hen.",
  "wallet.reclaim.keep": "In afwachting laten",
  "wallet.reclaim.confirm": "Terugnemen",
  "wallet.reclaim.claimed_title": "Ze hebben het al ingewisseld",
  "wallet.reclaim.claimed_body":
    "Volgens de mint is dit token al ingewisseld, dus de {amount} {unit} is bij hen aangekomen en er is niets naar je saldo teruggegaan.",
  "wallet.copied.token_body":
    "Het token staat op je klembord. Het blijft hier apart gezet tot je het als ontvangen markeert, dus je kunt het opnieuw plakken als de eerste poging mislukt.",
  "wallet.copied.refused_token_body":
    "Het token staat op je klembord. Deze portemonnee telt het niet meer mee, dus je kunt het teruggeven aan wie het stuurde.",
  "wallet.copied.phrase_body":
    "Plak hem in een wachtwoordmanager en maak daarna je klembord leeg. Andere apps kunnen het klembord lezen, en bij sommige instellingen synchroniseert het met je andere toestellen.",
  "wallet.refresh.failed": "Verversen mislukt",
  "wallet.refresh.partly": "Gedeeltelijk ververst",
  "wallet.refresh.done": "Ververst",
  "wallet.refresh.unreachable": "{mints} niet bereikt. Al het andere is bij.",
  "wallet.refresh.swapped":
    "{amount} {unit} bevestigd en omgeruild voor nieuwe ecash.",
  "wallet.refresh.secured": "{amount} {unit} valt nu onder je herstelzin.",
  "wallet.refresh.refused":
    "{amount} {unit} is door de mint geweigerd en van je saldo gehaald. Het token blijft bewaard onder Activiteit.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} wacht nog op de mint en wordt later bevestigd.",
  "wallet.refresh.all_confirmed": "Alles hier was al bij de mint bevestigd.",
  "wallet.pending.reserved_desc":
    "Gemaakt en apart gezet, aflevering niet bevestigd. De munten blijven buiten je saldo zodat ze niet twee keer uitgegeven kunnen worden.",
  "wallet.pending.locked_desc":
    "Al vastgezet aan de sleutel van de ontvanger, dus alleen die kan het uitgeven. Het is alleen nog niet bij ze aangekomen. Deel het token om af te ronden.",
  "wallet.pending.show_qr": "Dit token als QR-code tonen",
  "wallet.pending.copy_again": "Het token opnieuw kopiëren",
  "wallet.pending.share_again": "Het token opnieuw delen",
  "wallet.pending.mark_delivered": "Als ontvangen markeren",
  "wallet.pending.delivered": "Ontvangen",
  "wallet.pending.reclaim_into": "Dit token terugnemen in je saldo",
  "wallet.activity.title": "Activiteit",
  "wallet.activity.none": "Nog niets",
  "wallet.activity.none_hint":
    "Nieuw met ecash? Tik hierboven op {help} om te zien hoe het werkt.",
  "wallet.activity.show_fewer": "Minder betalingen tonen",
  "wallet.activity.show_less": "Minder tonen",
  "wallet.activity.received_unconfirmed": "Ontvangen, niet bevestigd",
  "wallet.activity.received": "Ontvangen",
  "wallet.activity.receive_failed": "Ontvangen mislukt",
  "wallet.activity.reclaimed": "Teruggenomen",
  "wallet.activity.send_failed": "Sturen mislukt",
  "wallet.activity.sent": "Verstuurd",
  "wallet.activity.status_pending": "in afwachting",
  "wallet.activity.status_failed": "mislukt",
  "wallet.activity.status_reclaimed": "teruggenomen",
  "wallet.activity.status_expired": "verlopen",
  "wallet.activity.ln_deposit": "Lightning-opwaardering",
  "wallet.activity.ln_withdrawal": "Lightning-uitbetaling",
  "wallet.activity.nutzap_received": "Nutzap ontvangen",
  "wallet.activity.nutzap_claiming": "Nutzap, wordt opgehaald",
  "wallet.activity.spent_removed": "Uitgegeven munten verwijderd",
  "wallet.activity.refreshed": "Gecontroleerd bij de mint",
  "wallet.activity.refreshing": "Controleren bij de mint",
  "wallet.activity.copy_refused": "Het geweigerde token kopiëren",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh offline",
  "wallet.mesh_offline_body":
    "De meshdienst draait niet, dus er is niemand om het token aan te geven. Het blijft apart gezet onder Activiteit.",
  "wallet.xfer.route_mesh":
    "Rechtstreeks aan hun toestel gegeven over de mesh.",
  "wallet.xfer.route_nostr":
    "Ze waren buiten Bluetooth-bereik, dus het ging via internet.",
  "wallet.xfer.route_courier":
    "Er is nu geen route naar ze toe. Andere toestellen dragen het mee en leveren het af zodra een van hen ze bereikt.",
  "wallet.xfer.route_queued":
    "Ze zijn nog niet bereikbaar. Het staat in de wachtrij en gaat weg zodra dat wel zo is.",
  "wallet.xfer.route_too_large_airhop":
    "Te groot om via internet te gaan of door andere toestellen te worden meegedragen. Het gaat via Bluetooth zodra ze weer binnen bereik zijn, of deel het token vanuit Activiteit om ze nu te betalen.",
  "wallet.xfer.route_too_large":
    "Te groot voor elke route naar ze toe: een token van deze omvang bereikt alleen een Airhop-toestel via Bluetooth. Deel het vanuit Activiteit om ze te betalen.",
  "wallet.xfer.mesh_offline_body":
    "De meshdienst draait niet, dus er is geen manier om het token af te geven. Er is niets afgeschreven.",
  "wallet.xfer.could_not_send": "Sturen lukte niet",
  "wallet.xfer.inexact_body":
    "Je munten kunnen offline niet precies {amount} {unit} maken. Het kleinste token dat je kunt maken is {spend} {unit}, en de extra {extra} {unit} gaat naar hen zonder dat je het terug kunt halen.\n\nVerversen bij de mint terwijl je online bent splitst je munten op in coupures die precies uitkomen.",
  "wallet.xfer.send_amount": "{amount} sturen",
  "wallet.xfer.mesh_offline": "Mesh offline",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Vastgezet aan hun sleutel en op Nostr gepubliceerd. Het is van hen, of ze nu online zijn of niet.",
  "wallet.pay.rail_nutzap_dm":
    "Vastgezet aan hun sleutel. De relay nam het niet aan, dus het ging als bericht naar ze toe.",
  "wallet.pay.rail_nutzap_undelivered":
    "Vastgezet aan hun sleutel, maar er kon nog niets het meedragen. Het staat in de wachtrij, en het token staat onder Activiteit.",
  "wallet.pay.final":
    "Vastgezette betalingen kun je niet terugnemen: alleen hun sleutel kan deze munten nu nog uitgeven.",
  "wallet.pay.reclaimable":
    "Je kunt het terugnemen via Activiteit tot je bevestigt dat het is aangekomen.",
  "wallet.pay.why_no_relay":
    "Zo verstuurd omdat er geen verbinding met een relay was.",
  "wallet.pay.why_no_shared_mint":
    "Zo verstuurd omdat je bij geen enkele mint die de ontvanger accepteert genoeg saldo hebt.",
  "wallet.pay.why_no_nutzap_info":
    "Zo verstuurd omdat de ontvanger geen nutzapgegevens heeft gepubliceerd (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} naar {name}",
  "wallet.pay.thread_receipt":
    "Je hebt {amount} {unit} gestuurd, vastgezet aan hun sleutel.",
  "wallet.pay.title": "Ecash sturen",
  "wallet.pay.to": "Aan {name}",
  "wallet.pay.amount": "Bedrag in sats",
  "wallet.pay.memo": "Notitie (optioneel, openbaar)",
  "wallet.pay.send": "Sturen",
  "wallet.pay.sending": "Bezig met sturen…",
  "wallet.pay.action": "Ecash sturen",
  "wallet.pay.confirm_title": "{amount} {unit} naar {name} sturen?",
  "wallet.pay.confirm_final":
    "Het wordt aan hun sleutel vergrendeld. Eenmaal verstuurd kun je het niet terugnemen.",
  "wallet.pay.confirm_reclaimable":
    "Je kunt het terugnemen via Activiteit zolang de ontvanger het niet heeft opgehaald.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Cameratoegang",
  "wallet.scan.camera_purpose": "een ecash-QR-code scannen",
  "wallet.scan.photo_label": "Fototoegang",
  "wallet.scan.photo_purpose": "een ecash-QR uit een afbeelding lezen",
  "wallet.scan.no_token": "Geen ecash-token gevonden in die afbeelding.",
  "wallet.scan.no_invoice":
    "Geen Lightning-factuur gevonden in die afbeelding.",
  "wallet.scan.unreadable": "Die afbeelding kon niet worden gelezen.",
  "wallet.scan.camera_failed":
    "De camera kon niet starten. Sluit andere camera-apps en probeer het opnieuw.",
  "wallet.scan.close": "Scanner sluiten",
  "wallet.scan.on_device":
    "Het wordt op dit toestel gelezen; er gaat niets ergens naartoe.",
  "wallet.scan.aim_token": "Richt op een ecash-QR-code.",
  "wallet.scan.aim_invoice": "Richt op de QR-code van een Lightning-factuur.",
  "wallet.scan.title_token": "Ecash scannen",
  "wallet.scan.title_invoice": "Factuur scannen",
  "wallet.scan.title_any": "QR-code scannen",
  "wallet.scan.aim_any": "Richt op de QR-code van een token, factuur of npub.",
  "wallet.scan.no_any":
    "Geen token, factuur of npub gevonden in die afbeelding.",
  "wallet.scan.not_usable": "Airhop kan deze QR-code hier niet gebruiken.",
  "wallet.scan.use_camera_a11y": "Scannen met de camera",
  "wallet.scan.use_camera": "Camera gebruiken",
  "wallet.scan.pick_image_a11y":
    "Een QR-code uit een opgeslagen afbeelding lezen",
  "wallet.scan.pick_image": "Uit foto’s kiezen",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Wat is Cashu?",
  "wallet.explain.intro":
    "Cashu is ecash voor Bitcoin. Een token is een reeks die geld waard is voor wie hem heeft, blind ondertekend door een mint zodat de mint niet kan zien wie wat heeft uitgegeven. Geen accounts, geen inloggen. Airhop beheert nooit je geld: je munten staan op deze telefoon en worden uitgegeven door de mints die je kiest.",
  "wallet.explain.send": "Sturen",
  "wallet.explain.send_desc":
    "Zet een bedrag om in een token dat je via Bluetooth aan een peer in de buurt kunt geven, of als tekst kunt delen. Werkt zonder internet. De munten blijven apart gezet tot je bevestigt dat het is aangekomen.",
  "wallet.explain.receive": "Ontvangen",
  "wallet.explain.receive_desc":
    "Plak een token om het toe te voegen. Online wordt het meteen bij de mint omgeruild, waardoor het aantoonbaar van jou is. Offline wordt het onbevestigd opgeslagen en automatisch bij de mint bevestigd zodra je weer online bent.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Betaalt een Nostr-identiteit. Als ze NIP-61-nutzapgegevens publiceren, wordt de ecash aan hun sleutel vastgezet zodat alleen zij het kunnen uitgeven. Zo niet, dan valt het terug op een versleuteld direct bericht. Heeft internet nodig.",
  "wallet.explain.add_mint": "Mint toevoegen",
  "wallet.explain.add_mint_desc":
    "Bewaart de mint die je ecash uitgeeft en inwisselt, en houdt de publieke sleutels bij zodat tokens ervan offline te controleren zijn. Kies een mint die je het saldo toevertrouwt dat je daar bewaart.",
  "wallet.explain.phrase": "Herstelzin",
  "wallet.explain.phrase_desc":
    "Je munten worden afgeleid uit twaalf woorden die de portemonnee aan het begin maakt, zodat een nieuwe telefoon het saldo kan herbouwen door je mints te vragen welke munten ze hebben ondertekend. Tot je ze bekijkt en opschrijft, bestaan ze alleen op deze telefoon.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Portemonnee op slot",
  "wallet.err.mint_unreachable": "Mint onbereikbaar",
  "wallet.err.tor_blocked": "Geblokkeerd zolang Tor aanstaat",
  "wallet.err.insufficient": "Niet genoeg saldo",
  "wallet.err.exact_amount": "Dat exacte bedrag kan niet worden gestuurd",
  "wallet.err.no_mint": "Geen mint",
  "wallet.err.mint_unsupported": "De mint kan dat niet",
  "wallet.err.mint_refused": "De mint weigerde",
  "wallet.err.unreadable": "Onleesbaar token",
  "wallet.err.rejected": "Token geweigerd",
  "wallet.err.already_spent": "Al besteed",
  "wallet.err.change_pending": "Betaald, wisselgeld in afwachting",
  "wallet.svc.mint_unreachable": "De mint kon niet worden bereikt.",
  "wallet.svc.mint_http_error":
    "De mint antwoordde met een fout (HTTP {status}).",
  "wallet.svc.tor_ios": "Op iOS gaan mintverzoeken niet via Tor.",
  "wallet.svc.tor_ios_body":
    "Tor op iOS dekt alleen Nostr, dus dit verzoek zou de mint over het open net bereiken en je IP aan deze ecash koppelen. Zet {setting} aan in Instellingen, of zet Tor eerst uit. Ecash sturen en ontvangen over de mesh blijft werken.",
  "wallet.svc.internet_off":
    "Internet staat uit, dus de mint is niet bereikbaar.",
  "wallet.svc.internet_off_body":
    "Zet {setting} aan in Instellingen. Ecash in de buurt sturen en ontvangen werkt nog steeds.",
  "wallet.svc.keys_uncached":
    "De sleutels van deze mint staan niet op dit toestel.",
  "wallet.svc.keys_uncached_body":
    "Open de portemonnee één keer terwijl je online bent om ze op te halen.",
  "wallet.svc.phrase_invalid": "Die herstelzin is niet geldig.",
  "wallet.svc.phrase_invalid_body":
    "Zoek naar een verkeerd getypt of ontbrekend woord. De zin heeft een ingebouwde controlesom, dus één fout woord maakt het geheel ongeldig.",
  "wallet.svc.phrase_unreadable":
    "Je herstelzin kon op deze telefoon niet worden gelezen.",
  "wallet.svc.phrase_unreadable_body":
    "Er is niets veranderd en er is geen nieuwe zin gemaakt. Probeer het opnieuw zodra de telefoon ontgrendeld is. Je ecash werkt ondertussen gewoon.",
  "wallet.svc.need_mint": "Voeg eerst minstens één mint toe.",
  "wallet.svc.need_mint_body":
    "Herstel werkt door een mint te vragen welke munten hij voor jou heeft ondertekend, dus moet hij weten welke mint hij moet vragen.",
  "wallet.svc.restored": "Teruggezet met de herstelzin",
  "wallet.svc.storage_locked": "De opslag van de portemonnee zit op slot.",
  "wallet.svc.storage_locked_body":
    "Airhop bewaart je ecash in een versleuteld bestand waarvan de sleutel in de sleutelhanger van het toestel zit. Ontgrendel het toestel en open de app opnieuw.",
  "wallet.svc.bad_url": "Dat is geen geldige URL.",
  "wallet.svc.needs_https": "De URL van een mint moet met https:// beginnen.",
  "wallet.svc.refuse_http":
    "We weigeren een mint over onversleuteld http te gebruiken.",
  "wallet.svc.refuse_http_body":
    "Iedereen op het netwerkpad zou je ecash kunnen lezen of veranderen. Gebruik een mint met https://.",
  "wallet.svc.mint_not_saved": "De mint kon niet worden opgeslagen.",
  "wallet.svc.unreadable_token": "Dat is geen leesbaar Cashu-token.",
  "wallet.svc.unreadable_token_body":
    "Tokens beginnen met cashuA of cashuB. Controleer of er bij het kopiëren niets is afgeknipt.",
  "wallet.svc.keyset_unknown":
    "Dit token gebruikt nieuwe sleutels van zijn mint.",
  "wallet.svc.keyset_unknown_body":
    "De mint is nu niet bereikbaar om ze op te halen. Er gaat niets verloren: ontvang het opnieuw zodra je online bent.",
  "wallet.svc.keyset_rotated": "De mint heeft net zijn sleutels gewijzigd.",
  "wallet.svc.keyset_rotated_body":
    "Het verzoek is geweigerd voordat er iets verplaatst werd, dus je saldo is onveranderd. Probeer het over een minuut opnieuw.",
  "wallet.svc.wrong_mint":
    "Dit token is niet ondertekend door de mint die het noemt.",
  "wallet.svc.wrong_mint_body":
    "De handtekening van minstens één munt klopt niet met de sleutels van de mint. Er is niets toegevoegd.",
  "wallet.svc.unit_mismatch":
    "De munten van dit token zijn niet in de valuta die het noemt.",
  "wallet.svc.unit_mismatch_body":
    "Het is gelabeld als {label}, maar een deel van de munten is uitgegeven in {actual}. Vraag de afzender om een nieuw token. Er is niets toegevoegd.",
  "wallet.svc.locked_other":
    "Deze munten zijn vergrendeld voor de portemonnee van iemand anders.",
  "wallet.svc.locked_other_body":
    "Alleen degene voor wie ze vergrendeld zijn, kan ze ophalen. Er is niets toegevoegd.",
  "wallet.svc.coins_refused":
    "De mint heeft deze munten geweigerd, dus ze tellen niet meer mee. Het token blijft hier bewaard als je het wilt terugsturen.",
  "wallet.svc.coins_unredeemable":
    "Deze munten kunnen niet worden ingewisseld bij deze mint, dus ze tellen niet meer mee. Het token blijft hier bewaard als je het wilt terugsturen.",
  "wallet.svc.reclaim_refused":
    "De mint wilde de munten van deze verzending niet terugnemen, dus ze tellen niet meer mee. Het token blijft hier bewaard om te kopiëren.",
  "wallet.svc.locked_ours_offline":
    "Deze betaling is vergrendeld voor jouw portemonnee.",
  "wallet.svc.locked_ours_offline_body":
    "Haal hem op zodra je online bent. Niemand anders kan hem ondertussen pakken.",
  "wallet.svc.offline_cap":
    "Offline is onbevestigde ecash beperkt tot {limit} per mint.",
  "wallet.svc.offline_unchecked":
    "Deze ecash kan offline niet worden gecontroleerd.",
  "wallet.svc.claim_online_body":
    "Haal deze op zodra je online bent en de mint hem kan bevestigen.",
  "wallet.svc.already_spent": "Deze ecash is al besteed.",
  "wallet.svc.already_spent_body":
    "Wie dit token stuurde heeft het eerder ingewisseld, of hetzelfde token ook naar iemand anders gestuurd.",
  "wallet.svc.amount_positive": "Vul een bedrag groter dan nul in.",
  "wallet.svc.coins_raced":
    "Die munten zijn net door een andere betaling gebruikt.",
  "wallet.svc.coins_raced_body":
    "Er is niets afgeschreven. Probeer het opnieuw, dan kiest de portemonnee een andere set.",
  "wallet.svc.no_ecash": "Nog geen ecash.",
  "wallet.svc.no_ecash_body":
    "Voeg een mint toe en waardeer op via Lightning, of ontvang een token van iemand.",
  "wallet.svc.split_across_mints": "Je saldo is over meerdere mints verdeeld.",
  "wallet.svc.mint_says_spent": "De mint meldde deze ecash als al besteed.",
  "wallet.svc.issue_against_invoice":
    "ecash uitgeven tegen een Lightning-factuur",
  "wallet.svc.pay_invoice": "een Lightning-factuur betalen",
  "wallet.svc.unknown_deposit": "Onbekende opwaardering.",
  "wallet.svc.invoice_expired_before":
    "De factuur verliep voordat hij betaald was.",
  "wallet.svc.invoice_expired": "Die factuur is verlopen.",
  "wallet.svc.invoice_unpaid": "De factuur is nog niet betaald.",
  "wallet.svc.payment_unknown_after":
    "{reason} Betaalstatus onbekend; wordt bij de volgende keer verversen opnieuw gecontroleerd.",
  "wallet.svc.melt_change_pending": "Je factuur is betaald.",
  "wallet.svc.melt_change_pending_body":
    "De mint heeft de ongebruikte routeringskosten nog niet teruggegeven. Ze worden bij de volgende keer verversen vanzelf opgehaald, en er gaat ondertussen niets verloren.",
  "wallet.svc.mint_did_not_pay":
    "De mint heeft deze factuur niet betaald. Je saldo is onveranderd.",
  "wallet.svc.not_an_invoice": "Dat is geen Lightning-factuur.",
  "wallet.svc.not_an_invoice_body":
    "Plak een bolt11-factuur die met lnbc begint.",
  "wallet.svc.insufficient_for_invoice": "Niet genoeg saldo voor deze factuur.",
  "wallet.svc.coins_raced_invoice_body":
    "Er is niets afgeschreven en de factuur is niet betaald. Probeer het opnieuw.",
  "wallet.svc.same_mint": "Kies een andere doelmint.",
  "wallet.svc.same_mint_body":
    "Bron en bestemming zijn dezelfde mint, dus er valt niets te verplaatsen.",
  "wallet.svc.quote_failed_retried":
    "Offerte mislukt, samenvoegen opnieuw geprobeerd",
  "wallet.svc.amount_unfit_retried":
    "Bedrag paste niet, samenvoegen opnieuw geprobeerd",
  "wallet.svc.cannot_size":
    "De omvang van deze overboeking kon niet worden bepaald.",
  "wallet.svc.insufficient_at_mint": "Niet genoeg saldo bij {mint}.",
  "wallet.svc.inexact_title":
    "Je munten kunnen offline niet precies {amount} {unit} maken.",
  "wallet.svc.inexact_detail":
    "Het kleinste token dat je kunt sturen is {spend} {unit}. Offline bestaat er geen wisselgeld, dus de extra {extra} {unit} gaat naar de ontvanger.",
  "wallet.svc.spend_changed":
    "Deze betaling zou nu {spend} {unit} kosten, meer dan je had goedgekeurd.",
  "wallet.svc.spend_changed_body":
    "Je munten zijn veranderd terwijl je aan het beslissen was. Er is niets verstuurd. Probeer het opnieuw om het nieuwe bedrag te zien.",
  "wallet.svc.no_single_mint":
    "Geen enkele mint houdt in z’n eentje {amount} {unit}. Ecash van verschillende mints kan niet in één token worden samengevoegd: voeg het eerst bij één mint samen, of stuur het in aparte bedragen.",
  "wallet.svc.have_tried_send":
    "Je hebt {total} {unit} en probeerde {amount} te sturen.",
  "wallet.svc.invoice_needs":
    "Deze factuur heeft {total} {unit} nodig inclusief de routeringsreserve, en jij hebt {balance}.",
  "wallet.svc.nothing_to_move": "{mint} heeft geen {unit} om te verplaatsen.",
  "wallet.svc.consolidate_memo": "Samenvoegen vanaf {mint}",
  "wallet.svc.cannot_size_detail":
    "Na de Lightning-routeringskosten kan {from} geen bruikbaar bedrag naar {to} verplaatsen. Probeer in plaats daarvan een specifiek kleiner bedrag.",
  "wallet.svc.mint_cannot": "{mint} kan niet {action}.",
  "wallet.svc.no_nut": "De mint kondigt NUT-{nut} niet aan.",
  "wallet.svc.unknown_mint":
    "Die betaling noemt een mint die je niet gebruikt.",
  "wallet.svc.unknown_mint_body":
    "Voeg de mint zelf toe als je hem vertrouwt; er wordt niets ingewisseld bij een mint die je niet hebt gekozen.",
  "wallet.svc.locked_undelivered":
    "Vastgezet aan hun sleutel maar nog niet afgeleverd. Deel het token van deze transactie om het af te ronden.",
  "wallet.svc.swap_lost":
    "De mint heeft deze omruil nooit afgemaakt, dus er is niets tegenover uitgegeven.",
  "wallet.svc.mint_lost":
    "De mint heeft deze opwaardering uitgegeven, maar de munten konden niet worden hersteld. Herstellen vanuit je herstelzin haalt ze terug.",
  "wallet.svc.swap_unreadable":
    "Deze omruil is opgeslagen in een vorm die deze versie niet opnieuw kan afspelen.",
  "wallet.svc.lock_in_doubt": "Deze betaling is misschien wel of niet gelukt.",
  "wallet.svc.lock_in_doubt_body":
    "Er is verder niets verstuurd. De munten worden vastgehouden tot de mint de uitkomst bevestigt. Is de betaling gelukt, dan verschijnt het vergrendelde token onder Activiteit om over te dragen. Zo niet, dan komen de munten terug.",
  "wallet.svc.send_spent_by_swap":
    "Deze munten zijn teruggewisseld naar je portemonnee voordat dit token werd opgehaald, dus het kan niet meer worden opgehaald. Het bedrag staat in je saldo.",
  "wallet.svc.payment_in_doubt_body":
    "De munten worden vastgehouden tot de mint de uitkomst bevestigt, wat bij de volgende verversing opnieuw wordt gecontroleerd. Betaal deze factuur tot die tijd niet nog een keer.",
  "wallet.svc.mint_removed":
    "Je hebt deze mint verwijderd, dus dit wordt niet meer gevolgd.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Geverifieerd via QR",
  "contacts.qr.keys_unverified": "Sleutels ontvangen, niet geverifieerd",
  "contacts.qr.not_verified": "Nog niet geverifieerd",
  "contacts.qr.message": "Bericht",
  "contacts.qr.add": "Contact toevoegen",
  "contacts.qr.scan_title": "QR-code scannen",
  "contacts.qr.aim": "Richt je camera op hun QR-code",
  "contacts.qr.add_desc": "Bereik iemand die niet in de buurt is op de mesh.",
  "contacts.qr.peer_id_hint":
    "Een peer-ID is 16 tekens. Een contactcode begint met airhop:.",
  "contacts.qr.or_scan": "of scan hun QR",
  "contacts.qr.trust_note":
    "Alleen een QR die je met je eigen camera scant verifieert hun sleutel. Een geplakte code brengt hun sleutels mee, maar niet het bewijs dat hij van hen komt.",
  "contacts.qr.peer_id": "Peer-ID of contactcode",
  "contacts.qr.peer_id_placeholder": "Plak een ID of een contactcode",
  "contacts.qr.scan_camera_a11y": "QR-code scannen met de camera",
  "contacts.qr.scan_camera_desc": "Gebruik je camera",
  "contacts.qr.upload_a11y": "QR-afbeelding uit de galerij uploaden",
  "contacts.qr.upload": "Uploaden uit de galerij",
  "contacts.qr.upload_desc": "Kies een opgeslagen QR-afbeelding",
  "contacts.qr.scan_a11y": "Een contact toevoegen door een QR-code te scannen",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Plak een peer-ID van 16 tekens, een airhop://peer/…-link of een contactcode.",
  "contacts.scan.camera_label": "Cameratoegang",
  "contacts.scan.camera_purpose": "de QR-code van een contact scannen",
  "contacts.scan.camera_needed":
    "Cameratoegang is nodig om te scannen. Je kunt nog steeds toevoegen via peer-ID.",
  "contacts.scan.camera_failed":
    "De camera kon niet starten. Sluit andere camera-apps en probeer het opnieuw.",
  "contacts.scan.photo_label": "Fototoegang",
  "contacts.scan.photo_purpose": "een QR-code scannen die je hebt opgeslagen",
  "contacts.scan.photo_needed":
    "Fototoegang is nodig om een afbeelding te kiezen. Je kunt nog steeds toevoegen via peer-ID.",
  "contacts.scan.no_qr": "Geen Airhop-QR-code gevonden in die afbeelding.",
  "contacts.scan.unreadable":
    "Er kon geen QR-code uit die afbeelding worden gelezen.",
  "contacts.scan.bitchat_expired":
    "Die bitchat-code is verlopen. Vraag ze hun QR opnieuw te openen.",
  "contacts.scan.tampered":
    "Deze QR-code is ongeldig: de sleutels kloppen niet. Er is misschien mee geknoeid.",
  "contacts.scan.key_conflict":
    "Je hebt al een andere sleutel voor deze persoon, dus er is niets veranderd. Scan hun code persoonlijk om die te vervangen.",
  "contacts.scan.already_added": "Staat al in je contacten",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Wachten op cameratoegang…",
  "contacts.verify.camera_off": "De camera staat uit",
  "contacts.verify.open_settings": "Instellingen openen",
  "contacts.verify.verified": "Geverifieerd",
  "contacts.verify.different": "Ander contact",
  "contacts.verify.scan_again": "Opnieuw scannen",
  "contacts.verify.failed": "Verifiëren lukte niet",
  "contacts.verify.done": "Klaar",
  "contacts.verify.title": "{name} verifiëren",
  "contacts.verify.aim": "Richt je camera op hun QR-code",
  "contacts.verify.camera_off_body":
    "Zet cameratoegang aan in de instellingen om via QR te verifiëren.",
  "contacts.verify.match_body":
    "De sleutel van {name} komt overeen. Je kunt dit contact vertrouwen.",
  "contacts.verify.different_body":
    "Deze QR is van iemand anders. Vraag {name} om de eigen code te laten zien.",
  "contacts.verify.tampered_body":
    "Er lijkt met deze QR geknoeid: de sleutels kloppen niet.",
  "contacts.verify.choose_title": "Hoe wil je het nagaan?",
  "contacts.verify.choose_body":
    "Allebei bevestigen ze dat de sleutels op deze telefoon echt van {name} zijn.",
  "contacts.verify.method_scan": "Hun code scannen",
  "contacts.verify.method_scan_sub": "Ze zijn hier bij je",
  "contacts.verify.method_compare": "Een code vergelijken",
  "contacts.verify.method_compare_sub":
    "Lees hem elkaar voor tijdens een gesprek",
  "contacts.verify.no_keys":
    "Nog geen sleutels voor dit contact. Schrijf ze, of scan hun code als jullie elkaar zien.",
  "contacts.verify.compare_title": "Lees deze aan elkaar voor",
  "contacts.verify.compare_body":
    "Lees je code voor aan {name}, die hem op de eigen telefoon controleert. Vergelijk daarna de code die zij voorlezen met hun code hier. Ieder markeert de ander als geverifieerd op de eigen telefoon. bitchat toont zulke woorden niet, dus scan daar hun code.",
  "contacts.verify.your_code": "Jouw code",
  "contacts.verify.their_code": "Hun code",
  "contacts.verify.codes_match": "Hun code klopt",
  "contacts.verify.codes_differ": "Hun code klopt niet",
  "contacts.verify.codes_differ_body":
    "De sleutels op deze telefoon zijn misschien niet van {name}. Scan hun code in persoon voordat je deze chat vertrouwt.",
  "contacts.verify.compared_body":
    "De code die {name} voorlas klopt, dus ze zijn geverifieerd op deze telefoon. Op hun eigen telefoon verifiëren ze jou.",

  // ---- Settings: shared chrome ----
  "settings.back": "Terug",
  "settings.opens_externally": "{label}, opent buiten de app",
  "settings.share_peer_id": "Deel je peer-ID",
  "settings.share_id_short": "ID delen",
  "settings.share_app": "Deel de Airhop-app",
  "settings.share_app_short": "App delen",
  "settings.share_app_dialog": "Probeer Airhop",
  "settings.share_app_unsupported": "Kan deze installatie niet delen",
  "settings.share_app_unsupported_body":
    "Deze installatie van Airhop bestaat uit meerdere bestanden en kan niet als één bestand worden gedeeld. Download in plaats daarvan de versie met één bestand via GitHub Releases.",
  "settings.peer_id_sheet.title": "Jouw peer-ID",
  "settings.peer_id_sheet.copy": "Peer-ID kopiëren",
  "settings.peer_id_sheet.note":
    "Dit werkt alleen als jullie allebei binnen Bluetooth-bereik zijn. Wil je dat iemand je van overal kan schrijven, deel dan je QR-code.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Instellingen doorzoeken…",
  "settings.search.a11y": "Instellingen doorzoeken",
  "settings.search.close": "Zoeken sluiten",
  "settings.search.clear": "Zoekopdracht wissen",
  "settings.search.hint": "Vind elke instelling op naam, waar die ook staat.",
  "settings.search.no_results": "Geen instellingen voor “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Algemeen",
  "settings.section.general_desc":
    "Optionele functies, verzenden ongedaan maken, media, resetten",
  "settings.section.privacy": "Privacy en beveiliging",
  "settings.section.privacy_desc":
    "Airhop-vergrendeling, meldingen, geblokkeerde peers",
  "settings.section.network": "Netwerk en relays",
  "settings.section.network_desc":
    "Terugval op internet, Nostr-relays, bitchat-compatibiliteit",
  "settings.section.permissions": "Rechten",
  "settings.section.permissions_desc":
    "Bluetooth, locatie, meldingen, camera, microfoon",
  "settings.section.storage": "Opslag en gegevens",
  "settings.section.diagnostics": "Diagnostiek",

  // ---- Settings: group headings ----
  "settings.group.transports": "Transporten",
  "settings.group.internet": "Internet",
  "settings.group.nearby": "In de buurt",
  "settings.group.sync": "Synchronisatie",
  "settings.group.messages": "Berichten",
  "settings.group.local": "Lokaal",
  "settings.group.media": "Media",
  "settings.group.reset": "Resetten",
  "settings.group.always_on": "Altijd aan",
  "settings.group.notifications": "Meldingen",
  "settings.group.lock": "App-vergrendeling",
  "settings.group.blocked": "Geblokkeerd",
  "settings.group.theme": "Thema",
  "settings.group.font": "Lettertype",
  "settings.group.language": "Taal",
  "settings.section.diagnostics_desc":
    "Verbindingsstatus en toestellen in de buurt",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Bluetooth-verbindingen",
  "settings.diag.ble_links_desc":
    "Toestellen waarmee deze telefoon rechtstreeks verbonden is",
  "settings.diag.lan": "Lokaal netwerk",
  "settings.diag.lan_desc": "Telefoons op hetzelfde Wi-Fi-netwerk",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Van telefoon naar telefoon zonder router",
  "settings.diag.wifi_active": "Actief",
  "settings.diag.wifi_unsupported": "Niet ondersteund op dit toestel",
  "settings.diag.wifi_permission": "Geblokkeerd door een recht",
  "settings.diag.wifi_unavailable": "Op dit moment niet beschikbaar",
  "settings.diag.wifi_unpaired": "Niets gekoppeld",
  "settings.diag.wifi_unknown": "Wachten op de radio",
  "settings.diag.relays": "Nostr-relays",
  "settings.diag.relays_desc":
    "Gebruikt voor locatiekanalen en bereik via internet",
  "settings.diag.connected": "Verbonden",
  "settings.diag.disconnected": "Niet verbonden",
  "settings.diag.peer_direct": "Directe verbinding",
  "settings.diag.peer_relayed": "Gehoord via een ander toestel",
  "settings.diag.peer_relay_direct": "Relayknooppunt · Directe verbinding",
  "settings.diag.peer_relay_relayed":
    "Relayknooppunt · Gehoord via een ander toestel",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Geen signaalmeting",
  "settings.diag.no_peers": "Niemand binnen bereik",
  "settings.diag.gcs_size": "Filtergrootte",
  "settings.diag.gcs_size_desc":
    "Het grootste synchronisatiefilter dat de lucht in ging",
  "settings.diag.fpr": "Percentage valse positieven",
  "settings.diag.fpr_desc":
    "Hoe vaak het filter een pakket claimt dat wij niet hebben",
  "settings.diag.footnote":
    "Hier valt niets te veranderen. Deze waarden liggen vast zodat Airhop compatibel blijft met bitchat.",
  "settings.diag.share": "Diagnose delen",
  "settings.diag.share_desc":
    "Verbindings- en instellingsdetails voor een bugrapport. Berichten, namen en sleutels worden uitgesloten.",
  "settings.diag.share_fallback":
    "Delen kon niet worden geopend. Rapport in plaats daarvan gekopieerd.",
  "settings.section.storage_desc": "Gebruik en cache",
  "settings.section.appearance": "Weergave",
  "settings.section.appearance_desc": "Thema, lettertype en taal",
  "settings.section.help": "Hulp en feedback",
  "settings.section.help_desc":
    "Neem contact op, meld een fout of lees de veelgestelde vragen",
  "settings.section.support": "Steun",
  "settings.section.support_desc": "Help de ontwikkeling op gang te houden",
  "settings.section.about": "Over",
  "settings.section.about_desc": "Versie, wijzigingslog en broncode",

  // ---- Settings: general ----
  "settings.general.undo": "Verzenden ongedaan maken",
  "settings.general.undo_a11y": "Verzenden ongedaan maken: {value}",
  "settings.general.quality_a11y": "Uploadkwaliteit op {value} zetten",
  "settings.general.undo_desc":
    "Houdt een verstuurd bericht even vast zodat je het kunt terugnemen voordat het weggaat",
  "settings.general.undo_off_desc": "Meteen versturen, niets terug te nemen",
  "settings.general.undo_2": "2 seconden",
  "settings.general.undo_2_desc": "Een korte kans om het terug te nemen",
  "settings.general.undo_10": "10 seconden",
  "settings.general.undo_10_desc": "De langste marge",
  "settings.general.quality": "Uploadkwaliteit",
  "settings.general.quality_desc":
    "Geldt voor foto’s die je vanaf je camera of galerij stuurt. Hoe dan ook wordt elke foto op de mesh afgestemd.",
  "settings.general.quality_low": "Laag",
  "settings.general.quality_low_desc": "Kleinste foto’s, snelst te versturen",
  "settings.general.quality_medium": "Gemiddeld",
  "settings.general.quality_medium_desc": "Evenwicht tussen detail en snelheid",
  "settings.general.quality_high": "Hoog",
  "settings.general.quality_high_desc": "Behoudt de meeste details",
  "settings.general.show_media": "Media automatisch tonen",
  "settings.general.show_media_desc":
    "Foto’s en video’s verschijnen in de chat, of blijven achter een tik",
  "settings.general.spam_filter": "Spamfilter",
  "settings.general.spam_filter_desc":
    "Verbergt openbare berichten van mensen die te snel posten, zichzelf herhalen of links spammen. Privéberichten worden nooit gefilterd.",
  "settings.general.reset": "Instellingen resetten",
  "settings.general.media_retention": "Media bewaren gedurende",
  "settings.general.media_retention_desc":
    "Foto’s, video’s, spraakberichten en bestanden worden na de gekozen tijd verwijderd",
  "settings.general.media_retention_sheet":
    "Kies hoe lang media op dit toestel blijft staan. Verwijderde media is niet terug te halen.",
  "settings.general.retention_7_desc":
    "Laat de minste sporen achter. Het beste als de telefoon zelf het risico is.",
  "settings.general.retention_14_desc":
    "Een middenweg voor een week of twee zonder bereik.",
  "settings.general.retention_30_desc":
    "Houdt gesprekken het langst leesbaar, en neemt de meeste ruimte in.",
  "settings.general.message_retention": "Verdwijnende berichten",
  "settings.general.message_retention_default":
    "Standaardtimer voor nieuwe chats",
  "settings.general.message_retention_default_desc":
    "Voor nieuwe directe berichten, en voor ruimtes, kanalen en groepen op deze telefoon",
  "settings.general.message_retention_default_sheet":
    "Nieuwe directe berichten beginnen met deze timer, en jullie kunnen hem allebei in de chat wijzigen. Ruimtes, kanalen en groepen volgen hem alleen op deze telefoon, gerekend vanaf de aankomst van elk bericht. Screenshots zijn niet te voorkomen, en betalingen die je in een direct bericht ontvangt, blijven tot je ze int.",
  "settings.general.message_retention_off_desc":
    "Berichten blijven tot je de chat leegmaakt of verlaat",
  "settings.general.message_retention_1_desc":
    "Laat het minst achter, als de telefoon zelf het risico is",
  "settings.general.message_retention_7_desc":
    "Een week om bij te lezen, daarna weg",
  "settings.general.message_retention_30_desc":
    "Houdt gesprekken het langst leesbaar",
  "settings.general.message_retention_confirm_title":
    "Oudere berichten verwijderen?",
  "settings.general.message_retention_confirm_1":
    "Berichten ouder dan 1 dag in ruimtes, kanalen, groepen en chats die vanuit een locatiekanaal zijn gestart, worden nu van deze telefoon verwijderd, samen met hun media. Andere directe berichten houden hun eigen timers. Dit kan niet ongedaan worden gemaakt.",
  "settings.general.message_retention_confirm_7":
    "Berichten ouder dan 7 dagen in ruimtes, kanalen, groepen en chats die vanuit een locatiekanaal zijn gestart, worden nu van deze telefoon verwijderd, samen met hun media. Andere directe berichten houden hun eigen timers. Dit kan niet ongedaan worden gemaakt.",
  "settings.general.message_retention_confirm_30":
    "Berichten ouder dan 30 dagen in ruimtes, kanalen, groepen en chats die vanuit een locatiekanaal zijn gestart, worden nu van deze telefoon verwijderd, samen met hun media. Andere directe berichten houden hun eigen timers. Dit kan niet ongedaan worden gemaakt.",
  "settings.general.reset_desc":
    "Zet voorkeuren terug op de standaard en laat je identiteit, berichten, contacten en portemonnee met rust",
  "settings.general.reset_title": "Instellingen resetten?",
  "settings.general.reset_body":
    "Voorkeuren gaan terug naar de standaard, waaronder weergave, taal, meldingen, verzenden ongedaan maken en connectiviteit (gateway, meshbrug, relays). Airhop-vergrendeling, hoe lang berichten en media bewaard blijven, de internetschakelaar, Tor en zijn bridges en je status blijven zoals je ze hebt ingesteld. Je identiteit, berichten, contacten en portemonnee blijven ongemoeid.",
  "settings.general.reset_confirm": "Resetten",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Forward secrecy",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet staat altijd aan voor directe berichten",
  "settings.security.signed_packets": "Ondertekende pakketten",
  "settings.security.signed_packets_desc":
    "Elk pakket wordt met Ed25519 ondertekend",
  "settings.security.hide_previews": "Voorbeelden in meldingen verbergen",
  "settings.security.hide_previews_desc":
    "Houdt afzender en bericht van je vergrendelscherm af, want dat laat ze zien zonder ontgrendelen",
  "settings.security.ring_alerts": "Belmeldingen",
  "settings.security.ring_alerts_desc":
    "Hoofdschakelaar voor Bellen. Uitzetten weigert direct elke oproep, ongeacht wat je afzonderlijke contacten hebt toegestaan.",
  "settings.security.background_notice": "Achtergrondmelding",
  "settings.security.background_notice_desc":
    "Maak hem stil of verberg hem. Berichtmeldingen blijven aan.",
  "settings.security.no_blocked": "Geen geblokkeerde peers",
  "settings.security.no_blocked_desc":
    "Geblokkeerde peers kunnen je niet schrijven en verschijnen niet op het Mesh-tabblad",
  "settings.security.unblock_title": "Deze peer deblokkeren",
  "settings.security.unblock": "Deblokkeren",
  "settings.security.unblock_peer": "{name} deblokkeren",
  "settings.security.unblock_body":
    "{name} kan je weer schrijven en verschijnt weer op het Mesh-tabblad zodra die in de buurt is.",
  "settings.security.app_lock": "Airhop vergrendelen",
  "settings.security.app_lock_desc":
    "Vraagt om de schermvergrendeling van je telefoon (Face ID, vingerafdruk of toegangscode) om Airhop te openen. Wordt de schermvergrendeling ooit verwijderd, dan schakelt dit zichzelf uit in plaats van je buiten te sluiten.",
  "settings.security.app_lock_auth_prompt":
    "Bevestig dat jij het bent om de app-vergrendeling aan te zetten",
  "settings.security.app_lock_after": "Automatisch vergrendelen",
  "settings.security.app_lock_after_desc":
    "Hoe lang Airhop op de achtergrond mag staan voordat het opnieuw vraagt.",
  "settings.security.lock_immediately": "Direct",
  "settings.security.lock_after_1m": "Na 1 minuut",
  "settings.security.lock_after_5m": "Na 5 minuten",
  "settings.security.lock_after_30m": "Na 30 minuten",
  "settings.security.app_lock_no_screen_lock":
    "Stel eerst een schermvergrendeling in",
  "settings.security.app_lock_no_screen_lock_body":
    "De app-vergrendeling opent Airhop met de eigen schermvergrendeling van je telefoon, en deze telefoon heeft er geen. Voeg een toegangscode, pincode of patroon toe in de instellingen van de telefoon en zet dit daarna aan.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Terugval op internet",
  "settings.network.internet_desc":
    "Ga door via Nostr-relays als meshpeers buiten bereik zijn",
  "settings.network.internet_off_title": "Internet uitzetten?",
  "settings.network.internet_off_body":
    "Airhop draait dan alleen op Bluetooth. Het neemt geen contact meer op met Nostr-relays, en Tor, de internetgateway en de meshbrug pauzeren tot het internet weer aan staat. Bluetooth-chat in de buurt blijft werken.",
  "settings.network.turn_off": "Uitzetten",
  "settings.network.discovery": "Geo-relays zoeken",
  "settings.network.discovery_desc":
    "Kiest automatisch de dichtstbijzijnde relays voor een locatiecel uit meer dan 300 verspreide relays",
  "settings.network.discovery_needs_relay": "Voeg eerst een eigen relay toe",
  "settings.network.discovery_needs_relay_body":
    "Het automatisch zoeken wijst Airhop de weg naar de dichtstbijzijnde relays. Uitzetten heeft pas zin als je hieronder je eigen relays hebt vastgezet, dus voeg er eerst minstens één toe.",
  "settings.network.custom_only_title": "Alleen je eigen relays gebruiken?",
  "settings.network.custom_only_body":
    "Locatiekanalen en de meshbrug kiezen dan niet meer automatisch de dichtstbijzijnde relays en gebruiken alleen die van jou. Dat kan het bereik verkleinen, en je loopt bitchat-gebruikers misschien mis, want die verzamelen zich op de dichtstbijzijnde relays.",
  "settings.network.custom": "Eigen relays",
  "settings.network.custom_desc":
    "Voeg je eigen relays toe voor locatiekanalen en de meshbrug",
  "settings.network.dm_relays": "Berichtrelays",
  "settings.network.dm_relays_desc":
    "Directe berichten en privékanalen gebruiken altijd deze. Eigen relays veranderen daar niets aan.",
  "settings.network.discovery_back_on": "Geo-relays zoeken staat weer aan",
  "settings.network.discovery_back_on_body":
    "Dat was je laatste eigen relay. Locatiekanalen hebben ergens nodig om te publiceren, dus Airhop kiest weer automatisch de dichtstbijzijnde relays.",
  "settings.network.add_relay": "Relay toevoegen",
  "settings.network.remove_relay": "{url} weghalen",
  "settings.network.add_short": "Toevoegen",
  "settings.network.relay_duplicate": "Die relay staat al in je lijst.",
  "settings.network.relay_invalid":
    "Vul een geldige relayhost in, bijvoorbeeld relay.example.com. Een poort is alleen nodig als de relay niet de standaardpoort gebruikt. IP-adressen en lokale namen zijn niet toegestaan.",
  "settings.network.lan": "Lokaal netwerk",
  "settings.network.lan_desc":
    "Bereik mensen op hetzelfde Wi-Fi-netwerk, ook tussen iPhone en Android. Andere toestellen op het netwerk kunnen zien dat je Airhop gebruikt.",
  "settings.network.lan_searching": "Geen Airhop-toestellen op dit netwerk",
  "settings.network.lan_active": "Verbonden op dit netwerk",
  "settings.network.lan_unavailable": "Niet op een Wi-Fi-netwerk",
  "settings.network.lan_permission":
    "Toegang tot het lokale netwerk staat uit voor Airhop",
  "settings.network.lan_unsupported": "Niet beschikbaar op dit toestel",
  "settings.network.lan_foreground":
    "Pauzeert wanneer Airhop op de achtergrond staat. Bluetooth blijft draaien.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Snellere overdracht van foto’s en bestanden tussen twee telefoons op hetzelfde platform. Bluetooth draagt hoe dan ook alles.",
  "settings.network.wifi_unstable":
    "Gepauzeerd. Het bleef de Wi-Fi op deze telefoon verstoren. Zet uit en aan om opnieuw te proberen.",
  "settings.network.wifi_pair": "Koppelen",
  "settings.network.wifi_paired": "Gekoppelde toestellen",
  "settings.network.wifi_pair_find": "Een toestel zoeken",
  "settings.network.wifi_pair_find_desc":
    "Zoek een iPhone in de buurt die zichzelf laat zien. Beide hebben iOS 26 of nieuwer nodig.",
  "settings.network.wifi_pair_show": "Deze iPhone tonen",
  "settings.network.wifi_pair_show_desc":
    "Laat een iPhone in de buurt deze vinden. De een zoekt, de ander laat zich zien, op hetzelfde moment.",
  "settings.network.wifi_pair_find_action": "Kies een iPhone in de buurt",
  "settings.network.wifi_pair_show_action": "Deze iPhone vindbaar maken",
  "settings.network.wifi_pair_unavailable":
    "Wi-Fi Aware is nu niet beschikbaar",
  "settings.network.wifi_pair_forget":
    "Verwijder een koppeling in de app Instellingen",
  "settings.network.bitchat": "bitchat-compatibiliteit",
  "settings.network.bitchat_desc":
    "Dezelfde BLE-mesh als bitchat, volledig samenwerkend. Dit staat altijd aan en kan niet uit.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Op de achtergrond draaien",
  "settings.conn.background_desc": "Houd de mesh draaiend als Airhop dicht is",
  "settings.conn.background_on_title": "Mesh laten doordraaien?",
  "settings.conn.background_on_body":
    "Airhop blijft doorgeven en ontvangen als het dicht is, zodat berichten aankomen terwijl je weg bent. Android toont ondertussen een blijvende melding.",
  "settings.conn.background_off_title": "Mesh stoppen als Airhop dichtgaat?",
  "settings.conn.background_off_body":
    "Berichten komen dan alleen aan terwijl Airhop open is, en deze telefoon geeft niets meer door voor mensen in de buurt. De blijvende melding verdwijnt.",
  "settings.conn.autostart": "Automatisch starten",
  "settings.conn.autostart_desc":
    "Start de mesh opnieuw op nadat je telefoon herstart",
  "settings.conn.autostart_on_title": "Airhop starten na een herstart?",
  "settings.conn.autostart_on_body":
    "Airhop start zichzelf en sluit weer aan bij de mesh zodra je telefoon opnieuw opstart, zonder melding totdat dat gebeurt. Sommige telefoonmakers blokkeren dit tenzij je het ook toestaat in hun eigen batterij-instellingen.",
  "settings.conn.autostart_off_title": "Stoppen met starten na een herstart?",
  "settings.conn.autostart_off_body":
    "Airhop blijft gesloten nadat je telefoon herstart, totdat je het zelf opent.",
  "settings.conn.live_voice": "Live spraak",
  "settings.conn.live_voice_desc":
    "Praat met mensen in de buurt als met een portofoon",
  "settings.conn.live_voice_on_title": "Live spraak aanzetten?",
  "settings.conn.live_voice_on_body":
    "Als je de microfoon ingedrukt houdt, gaat je stem terwijl je praat naar iedereen binnen Bluetooth-bereik, en die van hen komt uit jouw telefoon. Als je loslaat, wordt hetzelfde geluid ook als spraakbericht verstuurd.",
  "settings.conn.live_voice_off_title": "Live spraak uitzetten?",
  "settings.conn.live_voice_off_body":
    "De microfoon ingedrukt houden neemt dan een spraakbericht op. Het gaat weg als je loslaat, en niemand hoort het tot ze het afspelen.",
  "settings.conn.live_video": "Livevideo",
  "settings.conn.live_video_desc":
    "Stream je camera naar mensen in de buurt en kijk naar die van hen",
  "settings.conn.live_video_on_title": "Livevideo aanzetten?",
  "settings.conn.live_video_on_body":
    "Je kunt met de camera live gaan voor iedereen binnen Bluetooth-bereik, en hun streams verschijnen in je chats en worden op deze telefoon opgenomen.",
  "settings.conn.live_video_off_title": "Livevideo uitzetten?",
  "settings.conn.live_video_off_body":
    "Je kunt niet meer live gaan, en streams van anderen worden niet getoond of opgenomen. Een korte komt toch aan als gewone video.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Via Tor routeren",
  "settings.conn.tor_desc":
    "Laat Nostr-verkeer via Tor lopen voor extra privacy",
  "settings.conn.tor_on_title": "Nostr-verkeer via Tor laten lopen?",
  "settings.conn.tor_on_body":
    "Relays zien je IP-adres niet meer. Verbinden duurt langer en berichten komen trager aan. Bluetooth verandert niet.",
  "settings.conn.tor_off_title": "Routeren via Tor uitzetten?",
  "settings.conn.tor_off_body":
    "Nostr-verkeer gaat weer over je gewone verbinding, dus relays zien je IP-adres weer. Bluetooth verandert hoe dan ook niet.",
  "settings.conn.tor_unavailable": "Routeren via Tor zit niet in deze build.",
  "settings.conn.tor_timeout":
    "Tor is nog niet verbonden. Het blijft aan en blijft proberen; het Mesh-tabblad laat weten wanneer het routeert, of dat dit netwerk het blokkeert.",
  "settings.conn.tor_failed":
    "Tor kon niet worden gestart. Probeer het zo opnieuw.",
  "settings.conn.tor_bad_bridges":
    "Tor kon deze bridge-regels niet gebruiken. Controleer ze of kies een andere verbinding.",
  "settings.conn.tor_port_busy":
    "Een andere app gebruikt de poort die Tor nodig heeft, vaak een andere app die Tor draait. Sluit die en probeer het dan opnieuw.",
  "settings.tor.status": "Tor-status",
  "settings.tor.connection": "Verbinding",
  "settings.tor.mode_off": "Direct",
  "settings.tor.mode_off_desc":
    "Verbindt rechtstreeks met Tor. Het snelst, maar wie dit netwerk bekijkt ziet dat je Tor gebruikt.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Verbergt dat je Tor gebruikt en werkt ook waar bridges geblokkeerd zijn. Traagst om te verbinden.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Verbergt dat je Tor gebruikt. Sneller dan Snowflake, maar deze bridges zijn openbaar en sommige netwerken blokkeren ze.",
  "settings.tor.mode_custom": "Eigen bridges",
  "settings.tor.mode_custom_desc":
    "Gebruik obfs4- of WebTunnel-bridgeregels van bridges.torproject.org. Probeer dit als de andere niet werken.",
  "settings.tor.custom_placeholder": "Plak één bridge-regel per regel",
  "settings.tor.custom_apply_hint":
    "Tik buiten het vak om verbinding te maken.",
  "settings.tor.custom_empty": "Voeg eerst minstens één bridge-regel toe.",
  "settings.tor.recovered":
    "Tor is de vorige keer niet volledig opgestart, dus internetverkeer staat stil. Probeer het opnieuw, of zet Tor uit om zonder Tor online te gaan.",
  "settings.tor.retry": "Opnieuw proberen",
  "settings.conn.mint_clearnet": "Mintverkeer over het open net toestaan",
  "settings.conn.mint_clearnet_desc":
    "Tor op iOS dekt alleen Nostr. Laat dit uit om mintverzoeken te blokkeren; ecash over de mesh blijft hoe dan ook werken.",
  "settings.conn.gateway": "Internetgateway",
  "settings.conn.gateway_desc":
    "Leen je verbinding uit aan een telefoon in de buurt zonder net, zodat die de locatiekanalen toch bereikt",
  "settings.conn.gateway_on_title": "Internetgateway aanzetten?",
  "settings.conn.gateway_on_body":
    "Telefoons in de buurt zonder eigen verbinding sturen en ontvangen berichten van locatiekanalen via die van jou. Dat kost je mobiele data en je batterij. Die berichten zijn openbare posts, ondertekend door hun schrijvers, dus je kunt lezen wat er langskomt, maar het niet veranderen.",
  "settings.conn.gateway_off_title": "Internetgateway uitzetten?",
  "settings.conn.gateway_off_body":
    "Telefoons in de buurt zonder net bereiken de locatiekanalen niet meer via die van jou. Je eigen berichten veranderen niet.",
  "settings.conn.bridge": "Meshbrug",
  "settings.conn.bridge_desc":
    "Koppel de openbare #bluetooth-chat van dit gebied via internet aan een andere Bluetooth-groep buiten bereik",
  "settings.conn.bridge_on_title": "Meshbrug aanzetten?",
  "settings.conn.bridge_on_body":
    "Je openbare #bluetooth-berichten worden via internet in je buurt gepubliceerd, zodat mensen buiten Bluetooth-bereik ze kunnen lezen. Je telefoon brengt met jouw data ook gekoppelde berichten over voor telefoons in de buurt. Privéberichten gaan nooit over de brug, en “alleen dichtbij” houdt een los bericht lokaal.",
  "settings.conn.bridge_off_title": "Meshbrug uitzetten?",
  "settings.conn.bridge_off_body":
    "Je openbare #bluetooth-berichten blijven weer binnen Bluetooth-bereik, en je telefoon brengt geen gekoppelde berichten meer over voor anderen. Berichten die een brug in de buurt via Bluetooth brengt, verschijnen hier nog steeds.",
  "settings.conn.bridge_needs_location": "De meshbrug heeft locatie nodig",
  "settings.conn.bridge_needs_location_desc":
    "Hij vindt je buurt aan de hand van een locatiemeting. Geef locatietoestemming om te gaan koppelen.",
  "settings.conn.grant_location": "Locatietoestemming geven",
  "settings.conn.grant_short": "Toestaan",
  "settings.conn.internet_off": "Internet staat uit",
  "settings.conn.internet_off_desc":
    "Tor, de brug en de gateway gebruiken allemaal internet. Zet terugval op internet aan onder Netwerk om ze te gebruiken.",
  "settings.conn.turn_on": "Aanzetten",
  "settings.conn.turn_off": "Uitzetten",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Vindt toestellen in de buurt en geeft berichten tussen ze door. Zonder dit kan de mesh niet werken.",
  "settings.permissions.location": "Locatie",
  "settings.permissions.location_desc":
    "Opent de kanalen van gebieden dichtbij. Zonder dit blijven die kanalen dicht en draait de Bluetooth-mesh gewoon door.",
  "settings.permissions.notifications": "Meldingen",
  "settings.permissions.notifications_desc":
    "Krijg meldingen van nieuwe berichten als Airhop niet in beeld is. Zonder dit zie je ze pas als je Airhop opent.",
  "settings.permissions.camera": "Camera",
  "settings.permissions.camera_desc":
    "Scan QR-codes en maak foto’s of video’s om te versturen. Zonder dit kun je nog steeds media uit je galerij delen.",
  "settings.permissions.photos": "Foto’s",
  "settings.permissions.photos_desc":
    "Stuur foto’s uit je galerij en bewaar ontvangen media. Zonder dit kun je nog steeds nieuwe foto’s maken en versturen met de camera.",
  "settings.permissions.microphone": "Microfoon",
  "settings.permissions.microphone_desc":
    "Neem spraakberichten op en verstuur ze, of gebruik live spraak. Zonder dit werken spraakberichten en live spraak niet.",
  "settings.permissions.allow": "Dit recht geven",
  "settings.permissions.open_settings":
    "Systeeminstellingen openen om dit recht te wijzigen",
  "settings.permissions.system": "Systeem",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Meshverkeer",
  "settings.storage.storage_usage": "Opslaggebruik",
  "settings.storage.storage_usage_desc":
    "Berichten, ecash en bijlagen in de cache",
  "settings.storage.session_usage":
    "Deze sessie · {sent} verstuurd, {received} ontvangen",
  "settings.storage.cache": "Cache",
  "settings.storage.cache_desc": "{size} aan bijlagen",
  "settings.storage.clear_cache": "Bijlagecache leegmaken",
  "settings.storage.clear": "Leegmaken",
  "settings.storage.clear_title": "Media in de cache leegmaken?",
  "settings.storage.clear_body":
    "Foto’s, video’s, spraakberichten en bestanden worden van dit toestel gehaald, zowel verstuurd als ontvangen. Ze zijn niet opnieuw te downloaden: hun ballonnen zeggen dat, en je kunt de afzender vragen ze opnieuw te sturen. Berichten en portemonnee blijven ongemoeid.",
  "settings.storage.cleared": "Cache leeggemaakt",
  "settings.storage.freed": "{size} vrijgemaakt.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Weergave op {value} zetten",
  "settings.font.set_a11y": "Vaste-breedtelettertype op {value} zetten",
  "settings.font.system": "Systeem",
  "settings.font.system_desc":
    "Gebruikt het standaard vaste-breedtelettertype van je toestel",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Modern en makkelijk te lezen",
  "settings.language.en": "Engels",
  "settings.language.am": "Amhaars",
  "settings.language.ar": "Arabisch",
  "settings.language.bn": "Bengaals",
  "settings.language.my": "Birmaans",
  "settings.language.zh_hans": "Chinees (vereenvoudigd)",
  "settings.language.zh_hant": "Chinees (traditioneel)",
  "settings.language.nl": "Nederlands",
  "settings.language.fil": "Filipijns",
  "settings.language.fr": "Frans",
  "settings.language.ka": "Georgisch",
  "settings.language.de": "Duits",
  "settings.language.hi": "Hindi",
  "settings.language.id": "Indonesisch",
  "settings.language.it": "Italiaans",
  "settings.language.ja": "Japans",
  "settings.language.ko": "Koreaans",
  "settings.language.mg": "Malagassisch",
  "settings.language.ms": "Maleis",
  "settings.language.ne": "Nepalees",
  "settings.language.fa": "Perzisch",
  "settings.language.pl": "Pools",
  "settings.language.pt_br": "Portugees (Brazilië)",
  "settings.language.pt_pt": "Portugees (Portugal)",
  "settings.language.pa": "Punjabi",
  "settings.language.ru": "Russisch",
  "settings.language.es": "Spaans",
  "settings.language.sw": "Swahili",
  "settings.language.sv": "Zweeds",
  "settings.language.ta": "Tamil",
  "settings.language.th": "Thai",
  "settings.language.tr": "Turks",
  "settings.language.uk": "Oekraïens",
  "settings.language.ur": "Urdu",
  "settings.language.vi": "Vietnamees",
  "settings.language.pseudo": "Pseudotaal",
  "settings.language.soon": "Binnenkort",
  "settings.language.soon_a11y": "{value}, binnenkort",
  "settings.language.set_a11y": "Taal op {value} zetten",
  "settings.language.pending": "Bij de volgende keer openen",
  "settings.language.pending_a11y":
    "{value}, gaat in de volgende keer dat je Airhop opent",
  "settings.language.phone": "Taal van telefoon",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Nu opnieuw openen",
  "settings.language.rtl_title": "Open Airhop opnieuw om het af te maken",
  "settings.language.rtl_body":
    "Overschakelen naar {value} verandert de leesrichting, en Airhop kan de richting alleen bij het starten veranderen. Sluit de app en open hem opnieuw om de overstap af te maken. Er gaat niets verloren, en tot die tijd blijft je mesh verbonden.",
  "settings.theme.light": "Licht",
  "settings.theme.light_desc": "Altijd het lichte palet gebruiken",
  "settings.theme.dark": "Donker",
  "settings.theme.dark_desc": "Altijd het donkere palet gebruiken",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Online",
  "settings.status.online_desc": "Vindbaar, adverteert en scant",
  "settings.status.away": "Afwezig",
  "settings.status.away_desc": "Mesh gepauzeerd, scant niet en adverteert niet",
  "settings.status.invisible": "Onzichtbaar",
  "settings.status.invisible_desc":
    "Adverteert niet via Bluetooth, maar telefoons waarmee dit toestel via Bluetooth of Wi-Fi verbonden is, zien je nog steeds",
  "settings.status.title": "Status",
  "settings.status.set_a11y": "Status op {value} zetten",
  "settings.status.edit": "Status bewerken",
  "settings.status.desc": "Kies hoe zichtbaar je bent op de mesh.",
  "settings.transfer.identity": "Identiteit en sleutels",
  "settings.transfer.identity_desc":
    "Je peer-ID, je gebruikersnaam en je contacten",
  "settings.transfer.chats": "Chats en geschiedenis",
  "settings.transfer.chats_desc":
    "Gesprekken, groepen en de kanalen waar je in zit",
  "settings.transfer.chats_without":
    "Je ruimtes en groepen, zonder hun berichten",
  "settings.transfer.wallet": "Portemonneesaldo",
  "settings.transfer.wallet_desc": "Ecash en transactiegeschiedenis",
  "settings.transfer.title": "Overzetten naar een nieuwe telefoon",
  "settings.transfer.desc":
    "Verhuis je identiteit, chats en portemonnee naar een ander toestel",
  "settings.transfer.intro":
    "Open Airhop op de nieuwe telefoon en kies Overzetten van een andere telefoon. Beide telefoons moeten op hetzelfde Wi-Fi-netwerk of een hotspot zitten, internet is niet nodig.",
  "settings.transfer.erase_note":
    "Zodra de nieuwe telefoon alles heeft, wordt deze telefoon gewist. Foto’s en bestanden gaan niet mee.",
  "settings.transfer.auth_prompt":
    "Bevestig dat jij het bent om je identiteit over te zetten",
  "settings.transfer.scan_title": "Scan de code op je nieuwe telefoon",
  "settings.transfer.aim": "Richt de camera op de code op je nieuwe telefoon",
  "settings.transfer.wrong_code":
    "Dat is een contactcode. Scan de code op je nieuwe telefoon.",
  "settings.transfer.camera_off_body":
    "Zet cameratoegang aan in de instellingen om de code op je nieuwe telefoon te scannen.",
  "settings.transfer.confirm_title": "Overzetten naar deze telefoon?",
  "settings.transfer.verify_body":
    "Je nieuwe telefoon zou precies deze woorden moeten tonen. Alles hier gaat ernaartoe, daarna wordt deze telefoon gewist.",
  "settings.transfer.confirm_cta": "Overzetten",
  "settings.transfer.waiting_confirm": "Bevestig op je nieuwe telefoon",
  "settings.transfer.connecting": "Verbinden met je nieuwe telefoon",
  "settings.transfer.connecting_hint":
    "Als deze telefoon vraagt om apparaten op je lokale netwerk te zoeken, sta dat toe.",
  "settings.transfer.sending": "Overzetten {percent}%",
  "settings.transfer.keep_open":
    "Houd Airhop op beide telefoons open tot dit klaar is.",
  "settings.transfer.finishing": "Afronden op je nieuwe telefoon",
  "settings.transfer.erasing": "Deze telefoon wordt gewist",
  "settings.transfer.done_title": "Overgezet",
  "settings.transfer.done_body":
    "Je identiteit staat nu op je nieuwe telefoon, en deze telefoon is gewist.",
  "settings.transfer.failed_title": "Overzetten niet voltooid",
  "settings.transfer.failed_unreachable":
    "Je nieuwe telefoon is niet bereikbaar. Zet beide telefoons op hetzelfde Wi-Fi-netwerk, of zet op de ene de hotspot aan en verbind de andere daarmee.",
  "settings.transfer.failed_permission":
    "Airhop heeft toegang tot het lokale netwerk nodig om je nieuwe telefoon te bereiken. Sta het toe in de instellingen en probeer het opnieuw.",
  "settings.transfer.failed_wrong_phone":
    "De telefoon die antwoordde is niet de telefoon waarvan je de code hebt gescand.",
  "settings.transfer.failed_incompatible":
    "Op je nieuwe telefoon draait een oudere Airhop. Werk hem bij en probeer het opnieuw.",
  "settings.transfer.failed_cancelled":
    "Het overzetten is geannuleerd op je nieuwe telefoon.",
  "settings.transfer.failed_storage":
    "Je nieuwe telefoon kon niet alles opslaan.",
  "settings.transfer.failed_interrupted":
    "De verbinding viel weg voordat alles was verstuurd.",
  "settings.transfer.unchanged":
    "Er is niets verplaatst, en deze telefoon werkt zoals eerst.",
  "settings.transfer.unconfirmed_title": "Is het overzetten klaar?",
  "settings.transfer.unconfirmed_body":
    "Deze telefoon verloor het contact met je nieuwe telefoon voordat die het bevestigde. Toont je nieuwe telefoon je naam, wis dan deze telefoon. Zo niet, blijf deze gebruiken en probeer het opnieuw.",
  "settings.transfer.erase_cta": "Deze telefoon wissen",
  "settings.transfer.keep_cta": "Deze telefoon blijven gebruiken",
  "settings.qr.permission_label": "Fototoegang",
  "settings.qr.permission_purpose": "je QR-code opslaan",
  "settings.qr.saved": "Opgeslagen",
  "settings.qr.saved_body": "QR-code opgeslagen in je fotogalerij.",
  "settings.qr.save_failed": "Opslaan lukte niet",
  "settings.qr.save_failed_body":
    "De QR-code kon niet worden opgeslagen. Probeer het opnieuw.",
  "settings.qr.share_message": "Voeg me toe op Airhop",
  "settings.qr.share_body":
    "Voeg me toe op Airhop — privé meshberichten, offline-first.",
  "settings.qr.show_short": "QR tonen",
  "settings.qr.title": "Jouw QR-code",
  "settings.qr.note":
    "Hij bevat je publieke sleutels, waarmee anderen je van overal kunnen schrijven. Deel hem alleen met mensen die je vertrouwt. Hij verandert niet, tenzij je je identiteit wist.",
  "settings.qr.code_label": "Contactcode",
  "settings.qr.copy_code": "Contactcode kopiëren",
  "settings.qr.share": "QR-code delen",
  "settings.qr.share_short": "QR delen",
  "settings.qr.download": "QR-code downloaden",
  "settings.qr.download_short": "QR downloaden",
  "settings.qr.show": "QR-code tonen",
  "settings.wipe.trigger": "Noodwissen starten",
  "settings.wipe.trigger_desc":
    "Tik drie keer om meteen te wissen zonder te bevestigen",
  "settings.wipe.title": "Noodwissen",
  "settings.wipe.now": "Nu wissen",
  "settings.wipe.desc": "Vernietigt op slag alle sleutels, berichten en ecash",
  "settings.wipe.body":
    "Hiermee worden op slag al je sleutels, berichten en ecash vernietigd. Dit kan niet ongedaan worden gemaakt. Foto’s die je in je galerij hebt bewaard, blijven daar.",
  "settings.wipe.in_progress": "Bezig met wissen",
  "settings.wipe.in_progress_body":
    "Je sleutels, berichten en bestanden worden vernietigd. Dat duurt een paar seconden en maakt zichzelf af, ook als de app dichtgaat.",
  "settings.wipe.keys_failed": "De sleutels konden niet worden vernietigd",
  "settings.wipe.keys_failed_body":
    "Je berichten, contacten en portemonnee zijn weg, maar het toestel weigerde je sleutels los te laten. Ontgrendel het toestel en open Airhop opnieuw om het wissen af te maken.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Neem contact op",
  "settings.help.contact_a11y": "E-mail naar {address}",
  "settings.help.bug": "Een fout melden",
  "settings.help.bug_desc": "Open een issue op GitHub",
  "settings.help.bug_a11y": "Een fout melden op GitHub",
  "settings.help.faq": "Veelgestelde vragen",
  "settings.help.faq_desc": "Antwoorden op veelvoorkomende vragen",
  "settings.help.faq_a11y": "Veelgestelde vragen openen",
  "settings.help.terms_desc": "Hoe Airhop gebruikt mag worden",
  "settings.help.terms_a11y": "Servicevoorwaarden openen",
  "settings.help.privacy_desc": "Wat we niet verzamelen",
  "settings.help.privacy_a11y": "Privacybeleid openen",

  // ---- Settings: support ----
  "settings.support.card": "Kaart of UPI",
  "settings.support.card_desc": "Internetbankieren en wallets, wereldwijd",
  "settings.support.card_a11y":
    "Steun met kaart, UPI, internetbankieren of wallet",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Maandelijks of eenmalig, zonder platformkosten",
  "settings.support.sponsors_a11y": "Steunen via GitHub Sponsors",
  "settings.support.note":
    "Ik bouw Airhop in mijn vrije tijd. Er zijn geen investeerders en geen advertenties. Als het nuttig voor je is, helpt een bijdrage enorm om de ontwikkeling op gang te houden. Elke functie blijft hoe dan ook gratis.",

  // ---- Settings: about and version ----
  "settings.about.version": "Versie",
  "settings.about.version_desc": "Huidige uitgave",
  "settings.about.version_a11y": "Versie bekijken en op updates controleren",
  "settings.about.release_notes": "Release-opmerkingen",
  "settings.about.release_notes_desc": "Wat er nieuw is in de laatste uitgave",
  "settings.about.release_notes_a11y":
    "De laatste release-opmerkingen op GitHub openen",
  "settings.about.source": "Broncode",
  "settings.about.source_a11y": "Broncode op GitHub openen",
  "settings.about.licenses": "Opensourcelicenties",
  "settings.about.open_repo": "De repository van {name} openen",
  "settings.about.licenses_desc": "Opensourcepakketten van derden",
  "settings.about.licenses_a11y": "Licenties van derden bekijken",
  "settings.version.codename": "Codenaam",
  "settings.version.checking": "Bezig met controleren",
  "settings.version.check": "Op updates controleren",
  "settings.version.checking_title": "Op updates aan het controleren",
  "settings.version.up_to_date": "Je hebt de nieuwste versie.",
  "settings.version.release_notes": "Release-opmerkingen bekijken",
  "settings.version.credit": "Gemaakt met {heart} door {author}",
  "settings.version.heart_a11y": "liefde",
  "settings.version.number": "Versie {version}",
  "settings.version.update_to": "Bijwerken naar {version}",
  "settings.version.update_to_a11y": "Bijwerken naar versie {version}",
  "settings.version.released_under": "Uitgebracht onder {license}",
  "settings.version.notes_a11y":
    "Release-opmerkingen van versie {version} bekijken",
  "settings.version.tor_paused":
    "De updatecontrole staat stil zolang Tor aanstaat, zodat je IP niet uitlekt. Bekijk de releasepagina in een browser.",
  "settings.version.internet_off":
    "Updates staan stil zolang internet uit staat. Zet {setting} aan in Instellingen.",
  "settings.version.check_failed":
    "Er kon niet op updates worden gecontroleerd. Controleer je verbinding en probeer het opnieuw.",
  "settings.version.downloading": "Downloaden {percent}%",
  "settings.version.install": "Installeren",
  "settings.version.download_failed":
    "Downloaden mislukt. Controleer je verbinding en probeer het opnieuw.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large":
    "{kind} is {size} en gaat over de grens van {cap} heen.",
  "transfer.failed.malformed":
    "Er kwam een beschadigde bijlage binnen die niet geopend kon worden. Vraag ze hem opnieuw te sturen.",
  "transfer.failed.unsupported_type":
    "Er kwam een bijlage binnen in een formaat dat deze app niet kan openen.",
  "transfer.failed.type_mismatch":
    "Een bijlage is geweigerd: de inhoud komt niet overeen met het opgegeven bestandstype.",
  "transfer.failed.storage":
    "Er kwam een bijlage binnen, maar die kon niet worden opgeslagen. Controleer je vrije ruimte.",
  "transfer.badge.waiting": "Wachten · {name}",
  "transfer.badge.sending": "{name} wordt verstuurd",
  "transfer.badge.receiving": "{name} wordt ontvangen",
  "transfer.kind.photo": "Foto",
  "transfer.kind.video": "Video",
  "transfer.kind.voice": "Spraakbericht",
  "transfer.this.photo": "Deze foto",
  "transfer.this.video": "Deze video",
  "transfer.this.voice": "Dit spraakbericht",
  "transfer.this.file": "Dit bestand",
  "transfer.kind.document": "Document",
  "transfer.kind.voice_preview": "Spraakbericht",
  "transfer.kind.photo_preview": "Foto",
  "transfer.kind.video_preview": "Video",
  "transfer.kind.document_preview": "Document",

  // ---- System notifications ----
  "notif.channel.messages": "Berichten",
  "notif.channel.nearby": "Peers in de buurt",
  "notif.channel.nearby_desc":
    "Af en toe een melding als de mesh mensen binnen Bluetooth-bereik vindt.",
  "notif.channel.ring": "Bellen",
  "notif.channel.ring_desc":
    "Meldingen van contacten die je hebt toegestaan je te bellen.",
  "notif.nearby.body": "Nu binnen Bluetooth-bereik. Tik om de mesh te openen.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Iemand",
  "notif.notice_urgent": "Dringende mededeling · {content}",
  "notif.notice": "Mededeling · {content}",
  "notif.incoming_file": "Binnenkomend bestand",
  "notif.preview.photo": "📷 Foto",
  "notif.preview.voice": "🎤 Spraakbericht",
  "notif.preview.video": "🎥 Video",
  "notif.preview.document": "📄 Document",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Nieuw bericht",
  "notif.hidden.channel": "Nieuwe activiteit",
  "notif.hidden.mention": "Je bent genoemd",
  "notif.mention.title": "{sender} heeft je genoemd",
  "notif.ring.hidden": "Bellen",
  "notif.ring.title": "{sender} belt je",
  "notif.ring.body": "Bekijk je berichten",
  "notif.action.reply": "Beantwoorden",
  "notif.action.send": "Sturen",
  "notif.action.mark_read": "Als gelezen markeren",
  "notif.reply.failed_title": "Niet verstuurd",
  "notif.reply.failed_body":
    "Je antwoord aan {chat} is niet verstuurd. Open de chat om het opnieuw te proberen.",
  "notif.reply.held_title": "Wacht op verzending",
  "notif.reply.held_body":
    "Je antwoord aan {chat} wordt verstuurd zodra Airhop draait.",
  "notif.reply.cut_title": "Deels verstuurd",
  "notif.reply.cut_body":
    "Je antwoord aan {chat} was te lang, dus het einde is niet verstuurd.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} minuut geleden",
    other: "{count} minuten geleden",
  },
  "format.hours_ago": {
    one: "{count} uur geleden",
    other: "{count} uur geleden",
  },
  "format.days_ago": {
    one: "{count} dag geleden",
    other: "{count} dagen geleden",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Nog {count} tonen",
    other: "Nog {count} tonen",
  },
  "chat.channels.show_more_a11y": {
    one: "Nog {count} standaardkanaal tonen",
    other: "Nog {count} standaardkanalen tonen",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} ongelezen",
    other: "{label}, {count} ongelezen",
  },
  "a11y.new_count": {
    one: "{label}, {count} nieuw",
    other: "{label}, {count} nieuw",
  },
  "chat.a11y.unread": {
    one: "{count} ongelezen",
    other: "{count} ongelezen",
  },
  "chat.thread.length_left": {
    one: "{count} over",
    other: "{count} over",
  },
  "settings.general.retention_days": {
    one: "{count} dag",
    other: "{count} dagen",
  },
  "chat.info.group_reach": {
    one: "{reachable} van {count} lid bereikbaar",
    other: "{reachable} van {count} leden bereikbaar",
  },
  "chat.group_members": {
    one: "Privégroep  ·  {count} lid",
    other: "Privégroep  ·  {count} leden",
  },
  "chat.select.count": {
    one: "{count} geselecteerd",
    other: "{count} geselecteerd",
  },
  "chat.select.forward": {
    one: "{count} bericht doorsturen",
    other: "{count} berichten doorsturen",
  },
  "chat.forward.too_many_public": {
    one: "Een openbare ruimte toont maar {count} bericht achter elkaar van één persoon, dus de rest zou verloren gaan. Stuur er minder tegelijk door.",
    other:
      "Een openbare ruimte toont maar {count} berichten achter elkaar van één persoon, dus de rest zou verloren gaan. Stuur er minder tegelijk door.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} aan het woord",
    other: "{count} aan het woord",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "Nog {count} in de wachtrij",
    other: "Nog {count} in de wachtrij",
  },
  "chat.thread.across_bridge": {
    one: "{count} persoon aan de overkant van de brug",
    other: "{count} mensen aan de overkant van de brug",
  },
  "chat.thread.go_back_unread": {
    one: "Terug, {count} ongelezen",
    other: "Terug, {count} ongelezen",
  },
  "chat.thread.notices_new": {
    one: "Mededelingen van dit kanaal, {count} nieuw",
    other: "Mededelingen van dit kanaal, {count} nieuw",
  },
  "chat.thread.jump_latest_new": {
    one: "Naar het laatste bericht, {count} nieuw",
    other: "Naar het laatste bericht, {count} nieuw",
  },
  "chat.board.urgent_many": {
    one: "{count} nieuwe dringende mededeling · open Mededelingen",
    other: "{count} nieuwe dringende mededelingen · open Mededelingen",
  },
  "chat.info.add_count": {
    one: "{count} toevoegen",
    other: "{count} toevoegen",
  },
  "chat.notices.fades_in_hours": {
    one: "vervaagt over {count} uur",
    other: "vervaagt over {count} uur",
  },
  "chat.notices.fades_in_days": {
    one: "vervaagt over {count} dag",
    other: "vervaagt over {count} dagen",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Er staat {count} melding in deze lijst. Leegmaken haalt hem alleen hier weg, en het bericht blijft ongelezen in zijn gesprek. Alles als gelezen markeren ruimt beide op.",
    other:
      "Er staan {count} meldingen in deze lijst. Leegmaken haalt ze alleen hier weg, en de berichten blijven ongelezen in hun gesprekken. Alles als gelezen markeren ruimt beide op.",
  },
  "chat.notif.clear_all_a11y": {
    one: "{count} melding leegmaken",
    other: "Alle {count} meldingen leegmaken",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} peer binnen bereik",
    other: "{count} peers binnen bereik",
  },
  "mesh.peer.hops_away": {
    one: "{count} hop verderop",
    other: "{count} hops verderop",
  },
  "chat.presence.active": {
    one: "{count} actief",
    other: "{count} actief",
  },
  "chat.presence.nearby": {
    one: "{count} in de buurt",
    other: "{count} in de buurt",
  },
  "chat.presence.members": {
    one: "{count} lid",
    other: "{count} leden",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Meshbrug aan · {count} persoon aan de overkant van de brug",
    other: "Meshbrug aan · {count} mensen aan de overkant van de brug",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Saldo verdeeld over {count} mint. Verplaats het naar één.",
    other: "Saldo verdeeld over {count} mints. Verplaats het naar één.",
  },
  "wallet.mint.remove_pending": {
    one: "{count} betaling bij {mint} is nog niet afgerond. Als je de mint verwijdert, wordt die opgegeven, met alles wat die nog zou terugbrengen.",
    other:
      "{count} betalingen bij {mint} zijn nog niet afgerond. Als je de mint verwijdert, worden die opgegeven, met alles wat ze nog zouden terugbrengen.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} opwaardering wacht op betaling. Wordt opnieuw gecontroleerd elke keer dat de app opengaat.",
    other:
      "{count} opwaarderingen wachten op betaling. Worden opnieuw gecontroleerd elke keer dat de app opengaat.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{count} onbestede munt hersteld van {mints}.",
    other: "{count} onbestede munten hersteld van {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} gevonden munt zit al in deze portemonnee, dus die is niet opnieuw meegeteld.",
    other:
      "{count} gevonden munten zitten al in deze portemonnee, dus die zijn niet opnieuw meegeteld.",
  },
  "wallet.backup.already_spent": {
    one: "{count} munt gevonden, maar die was al besteed, dus er is niets bijgeschreven. Dat is normaal: elke munt die je ooit hebt uitgegeven blijft staan in de administratie die de mint bijhoudt.",
    other:
      "{count} munten gevonden, maar die waren al besteed, dus er is niets bijgeschreven. Dat is normaal: elke munt die je ooit hebt uitgegeven blijft staan in de administratie die de mint bijhoudt.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Nog {count} tonen",
    other: "Nog {count} tonen",
  },
  "wallet.activity.show_more_a11y": {
    one: "Nog {count} betaling tonen",
    other: "Nog {count} betalingen tonen",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} onbevestigd",
    other: "{count} onbevestigd",
  },
  "wallet.send.stale_fee_note": {
    one: "De kosten zijn voor het laatst {count} dag geleden gecontroleerd. Als deze mint ze sindsdien heeft verhoogd, kan de verzending iets meer kosten.",
    other:
      "De kosten zijn voor het laatst {count} dagen geleden gecontroleerd. Als deze mint ze sindsdien heeft verhoogd, kan de verzending iets meer kosten.",
  },
  "wallet.spent_removed_detail": {
    one: "{count} munt was al besteed en is verwijderd.",
    other: "{count} munten waren al besteed en zijn verwijderd.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "{count} radioverbinding open",
    other: "{count} radioverbindingen open",
  },
  "settings.general.undo_seconds": {
    one: "{count} seconde",
    other: "{count} seconden",
  },
  "settings.network.custom_added": {
    one: "{count} van {max} toegevoegd",
    other: "{count} van {max} toegevoegd",
  },
  "settings.network.relay_limit": {
    one: "Je kunt {count} relay toevoegen. Haal die weg om er een andere toe te voegen.",
    other:
      "Je kunt {count} relays toevoegen. Haal er een weg om er nog een toe te voegen.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} overdracht",
    other: "{count} overdrachten",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} procent. Gesprek openen.",
    other: "{label}, {count} procent. Gesprek openen.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Iemand in de buurt",
    one: "{count} persoon in de buurt",
    other: "{count} mensen in de buurt",
  },
};

export const nl = { strings, plurals };

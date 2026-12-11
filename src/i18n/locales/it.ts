// it: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Indietro",
  "common.close": "Chiudi",
  "common.cancel": "Annulla",
  "common.ok": "OK",
  "common.done": "Fatto",
  "common.continue": "Continua",
  "common.try_again": "Riprova",
  "common.camera_failed": "Impossibile aprire la fotocamera",
  "common.add": "Aggiungi",
  "common.remove": "Rimuovi",
  "common.delete": "Elimina",
  "common.copy": "Copia",
  "common.copied": "Copiato",
  "common.share": "Condividi",
  "common.settings": "Impostazioni",
  "common.on": "Attivo",
  "common.off": "Disattivo",

  // ---- Dates ----
  "format.today": "Oggi",
  "format.yesterday": "Ieri",
  "format.just_now": "proprio ora",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Chat",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Portafoglio",
  "nav.tab.profile": "Tu",
  "a11y.tab.new_peers": "{label}, qualcuno di nuovo nelle vicinanze",
  "nav.notifications": "Notifiche",
  "chat.subtab.channels": "Canali",
  "chat.subtab.direct": "Diretti",
  "chat.subtab.dms": "Messaggi diretti",
  "chat.search.placeholder": "Cerca nelle chat…",
  "chat.search.a11y": "Cerca nelle chat e nei messaggi",
  "chat.search.close": "Chiudi la ricerca",
  "chat.search.clear": "Cancella la ricerca",
  "chat.filter.a11y": "Filtra le chat",
  "chat.filter.all": "Tutte",
  "chat.filter.unread": "Non lette",
  "chat.filter.groups": "Gruppi",
  "chat.filter.verified": "Verificate",
  "chat.filter.nearby": "Vicinanze",
  "chat.filter.private": "Private",
  "chat.filter.none": "Nessuna chat corrisponde a questo filtro",
  "mesh.view.radar": "Vista radar",
  "mesh.view.list": "Vista elenco",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Elenco",

  // ---- Legal document names ----
  "legal.last_updated": "Ultimo aggiornamento: {date}",
  "legal.terms": "Termini di servizio",
  "legal.privacy": "Informativa sulla privacy",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Comunicazione mesh privata",
  "onboarding.welcome.cta": "Inizia",
  "onboarding.welcome.cta_hint": "Accetta i termini qui sotto per continuare",
  "onboarding.welcome.consent_a11y":
    "Accetta i Termini di servizio e l’Informativa sulla privacy",
  "onboarding.welcome.open_terms": "Apri i Termini di servizio",
  "onboarding.welcome.open_privacy": "Apri l’Informativa sulla privacy",
  "onboarding.welcome.consent":
    "Toccando {cta} accetti i nostri {terms} e la nostra {privacy}.",
  "onboarding.welcome.transfer": "Trasferisci da un altro telefono",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Creazione della tua identità",
  "onboarding.identity.body":
    "Creazione delle tue chiavi crittografiche su questo dispositivo.\nNulla viene inviato da nessuna parte.",
  "onboarding.identity.failed_heading":
    "Non è stato possibile creare le tue chiavi",
  "onboarding.identity.failed_body":
    "Questo dispositivo non ha permesso ad Airhop di conservarle in modo sicuro. Riprova, oppure riavvia il telefono e riapri Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Passaggi: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Creazione della coppia di chiavi statiche X25519",
  "onboarding.identity.step.ed25519":
    "Creazione della coppia di chiavi di firma Ed25519",
  "onboarding.identity.step.keychain":
    "Salvataggio delle chiavi nel portachiavi di sistema",
  "onboarding.identity.step.peer_id": "Derivazione dell’ID peer",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Il tuo nome sulla mesh",
  "onboarding.username.peer_id": "ID peer",
  "onboarding.username.card_full_a11y":
    "Il tuo nome sulla mesh è {username}. ID peer {peerID}. Algoritmo: {algorithm}. Archiviazione: {storage}. Account necessario: {account}.",
  "onboarding.username.explanation":
    "Questo nome utente è derivato in modo deterministico dalla tua chiave pubblica. È lo stesso su ogni dispositivo che vede il tuo ID peer.",
  "onboarding.username.cta": "Entra in Airhop",
  "onboarding.username.prop.algorithm": "Algoritmo",
  "onboarding.username.prop.storage": "Archiviazione",
  "onboarding.username.prop.storage_value": "Solo il portachiavi di sistema",
  "onboarding.username.prop.account": "Account necessario",
  "onboarding.username.prop.account_value": "Nessuno",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Trasferisci da un altro telefono",
  "onboarding.transfer.preparing": "Preparazione in corso",
  "onboarding.transfer.scan_heading":
    "Scansiona questo codice con il vecchio telefono",
  "onboarding.transfer.step_open": "Apri Airhop sul vecchio telefono",
  "onboarding.transfer.step_go": "Vai in {tab}, poi in {row}",
  "onboarding.transfer.step_scan": "Inquadra questo codice",
  "onboarding.transfer.network_note":
    "Entrambi i telefoni devono essere sulla stessa rete Wi-Fi o su un hotspot. Nulla passa da internet.",
  "onboarding.transfer.qr_a11y":
    "Codice di trasferimento. Scansionalo con Airhop sul vecchio telefono.",
  "onboarding.transfer.offline_title": "Connettiti al Wi-Fi",
  "onboarding.transfer.offline_body":
    "Metti entrambi i telefoni sulla stessa rete Wi-Fi, oppure attiva l’hotspot su uno e collega l’altro. Non serve internet.",
  "onboarding.transfer.incoming": "Trasferimento di {name}",
  "onboarding.transfer.confirm_title": "Controlla il vecchio telefono",
  "onboarding.transfer.confirm_body":
    "Il vecchio telefono dovrebbe mostrare queste stesse parole. Se mostra parole diverse, o nessuna, annulla.",
  "onboarding.transfer.confirm_cta": "Corrispondono",
  "onboarding.transfer.waiting_old": "Tocca {action} sul vecchio telefono",
  "onboarding.transfer.receiving": "Ricezione in corso {percent}%",
  "onboarding.transfer.saving": "Salvataggio su questo telefono",
  "onboarding.transfer.releasing": "Completamento sul vecchio telefono",
  "onboarding.transfer.keep_open":
    "Tieni Airhop aperto su entrambi i telefoni fino alla fine.",
  "onboarding.transfer.check_title": "Controlla il vecchio telefono",
  "onboarding.transfer.check_body":
    "Ora è tutto su questo telefono. Prima di continuare, verifica che il vecchio telefono dica di essere stato cancellato, oppure scegli lì Cancella questo telefono.",
  "onboarding.transfer.failed_title": "Il trasferimento non è stato completato",
  "onboarding.transfer.failed_cancelled":
    "Il trasferimento è stato annullato sul vecchio telefono. Qui non è stato salvato nulla.",
  "onboarding.transfer.failed_interrupted":
    "La connessione si è interrotta. Qui non è stato salvato nulla.",
  "onboarding.transfer.failed_storage":
    "Questo telefono non è riuscito a salvare ciò che è arrivato, quindi non è stato tenuto nulla.",
  "onboarding.transfer.failed_incompatible":
    "Il vecchio telefono ha una versione più recente di Airhop. Aggiorna questo telefono, poi riprova.",
  "onboarding.transfer.failed_unavailable":
    "Questo telefono non riesce ad aprire una connessione sulla rete locale.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Benvenuto in Airhop!",
  "onboarding.hello.p1":
    "Airhop è costruito su bitchat come progetto parallelo indipendente e open source. Non è affiliato né approvato dal progetto bitchat, né è un’imitazione di alcuna app o servizio esistente: è semplicemente qualcosa che mi piace costruire e condividere con la comunità.",
  "onboarding.hello.p2":
    "Questa è la prima versione per iOS e Android, quindi anche se l’ho provata con degli amici probabilmente incontrerai qualche errore. Se succede, o se hai un’idea per una funzione, mi farebbe piacere saperlo. Apri una segnalazione su {github} oppure scrivimi a {email}.",
  "onboarding.hello.p3":
    "Se Airhop ti è utile, valuta di lasciare una stella su {github} o una recensione su {store}. Aiuta più persone a scoprire il progetto. Grazie per averlo provato!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Prima che il telefono te lo chieda",
  "onboarding.primer.lede":
    "Ecco che cosa fa ciascun permesso, e che cosa non fa.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Trova i dispositivi vicini e inoltra i messaggi tra loro. È così che nasce la mesh, e funziona senza connessione a internet.",
  "onboarding.primer.location.title": "Posizione",
  "onboarding.primer.location.body":
    "Ti colloca nei canali delle zone vicine, dall’isolato alla regione. Airhop non ti traccia mai, e la tua posizione precisa non lascia mai il tuo dispositivo.",
  "onboarding.primer.notifications.title": "Notifiche",
  "onboarding.primer.notifications.body":
    "Ricevi avvisi per i nuovi messaggi anche ad app chiusa. Le notifiche vengono create sul tuo dispositivo, senza alcun server coinvolto.",
  "onboarding.primer.footnote":
    "Puoi dire di no. I messaggi continueranno a viaggiare su internet e potrai cambiare idea più tardi nelle impostazioni.",
  "onboarding.primer.cta_a11y": "Continua alle richieste di permesso",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Accesso al Bluetooth",
  "permission.bluetooth.purpose": "trovare i dispositivi vicini sulla mesh",
  "permission.location.label": "Accesso alla posizione",
  "permission.location.purpose":
    "raggiungere i canali di posizione oltre la portata del Bluetooth",
  "permission.open_settings": "Apri le impostazioni",
  "permission.not_now": "Non ora",
  "permission.blocked_title": "{label} è disattivato",
  "permission.blocked_body": "Attivalo nelle impostazioni per {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Qualcosa è andato storto",
  "error.boundary.body":
    "Airhop ha incontrato un problema imprevisto e ha dovuto interrompere ciò che stava mostrando.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Impossibile aprire le tue chiavi",
  "launch.keys_unreadable_body":
    "Il telefono non ha sbloccato le chiavi di Airhop. Sbloccalo, poi riprova.",
  "launch.start_over": "Cancella e ricomincia",
  "launch.start_over_confirm_title": "Cancellare questo telefono?",
  "launch.start_over_confirm_body":
    "La tua identità, i messaggi, i contatti e il portafoglio su questo telefono vengono distrutti, e ricominci come una persona nuova. Non si può annullare.",

  // ---- App lock ----
  "lock.title": "Airhop è bloccato",
  "lock.body": "Sbloccalo con il blocco schermo del telefono.",
  "lock.unlock": "Sblocca",
  "lock.auth_prompt": "Conferma che sei tu per aprire Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Canali predefiniti",
  "chat.channels.yours": "I tuoi canali",
  "chat.channels.none": "Ancora nessun canale",
  "chat.channels.none_hint":
    "Tocca {plus} qui sopra per unirti a uno o crearne uno.",
  "chat.channels.none_desc":
    "Ancora nessun canale. Usa il pulsante di aggiunta nell’intestazione per unirti a uno o crearne uno.",
  "chat.channels.show_fewer": "Mostra meno canali predefiniti",
  "chat.channels.show_less": "Mostra meno",
  "chat.channels.info": "Informazioni sul canale",
  "chat.channels.pin": "Fissa il canale",
  "chat.channels.unpin": "Togli il canale dai fissati",
  "chat.channels.mute": "Silenzia il canale",
  "chat.channels.unmute": "Riattiva l’audio del canale",
  "chat.channels.leave": "Lascia il canale",
  "chat.channels.leave_confirm": "Lascia",
  "chat.channels.clear_body":
    "Eliminare tutti i messaggi in {name}? Non si può annullare.",
  "chat.channels.leave_body":
    "Lasciare {name}? Smetterai di ricevere i suoi messaggi e la sua cronologia verrà rimossa da questo dispositivo.",
  "chat.channels.more_options": "Altre opzioni per {name}",
  "chat.channels.teleported_tag": "{level}  ·  teletrasportato",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Svuota la chat",
  "chat.dm.remove_contact": "Rimuovi il contatto",
  "chat.dm.block": "Blocca questo peer",
  "chat.dm.block_confirm": "Blocca",
  "chat.dm.delete": "Elimina la chat",
  "chat.dm.delete_body":
    "Questo toglie la conversazione dal tuo elenco ed elimina i suoi messaggi. Il contatto resta, e un loro nuovo messaggio avvia una chat nuova.",
  "chat.dm.in_range": "nel raggio",
  "chat.dm.row_hint": "Tocca due volte e tieni premuto per altre opzioni",
  "chat.channels.row_hint": "Tocca due volte e tieni premuto per altre opzioni",
  "chat.draft_preview": "Bozza: {draft}",
  "chat.dm.none": "Nessun messaggio diretto",
  "chat.dm.none_desc":
    "Vai alla scheda Mesh e tocca un peer per avviare un messaggio diretto cifrato.",
  "chat.dm.contact_info": "Informazioni sul contatto",
  "chat.group.info": "Informazioni sul gruppo",
  "chat.dm.pin": "Fissa la chat",
  "chat.dm.unpin": "Togli la chat dai fissati",
  "chat.pin_limit": "Si possono fissare fino a {max} chat",
  "chat.pin_limit_body": "Rimuovine una dai fissati per fare spazio.",
  "chat.dm.mute": "Silenzia la chat",
  "chat.dm.unmute": "Riattiva l’audio della chat",
  "chat.dm.clear_body":
    "Eliminare tutti i messaggi con {name}? Non si può annullare.",
  "chat.dm.remove_contact_body":
    "Rimuovere {name}? Questo elimina la conversazione e dimentica il contatto. Potrà comunque raggiungerti se ti scrive di nuovo.",
  "chat.dm.block_body":
    "Bloccare {name}? Non vedrai più questa persona nella scheda Mesh e non riceverai i suoi messaggi, nemmeno se è nelle vicinanze.",
  "chat.dm.more_options": "Altre opzioni per {name}",
  "chat.dm.remove_contact_short": "Rimuovi il contatto",
  "chat.dm.block_short": "Blocca il contatto",
  "chat.dm.signing_key_refused":
    "Qualcuno ha presentato una chiave diversa per {name} e Airhop l’ha rifiutata. Questa chat mantiene la chiave che aveva già.",
  "chat.dm.delete_short": "Elimina la chat",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Svuota i messaggi",
  "chat.clear_confirm": "Svuota",
  "chat.group_badge": "Gruppo",
  "chat.more": "Altro",
  "chat.no_messages": "Ancora nessun messaggio",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Nessuno nelle vicinanze",
  "chat.presence.active_none": "Nessuno attivo",
  "chat.you": "Tu",
  "chat.a11y.channel": "Canale {name}",
  "chat.a11y.group": "Gruppo {name}",
  "chat.a11y.muted": "silenziato",
  "chat.a11y.pinned": "fissato",

  // ---- Chats: start something new ----
  "chat.new.title": "Inizia qualcosa di nuovo",
  "chat.new.channel": "Crea un canale privato",
  "chat.new.channel_label": "Canale privato",
  "chat.new.channel_desc":
    "Una stanza a cui può unirsi chiunque abbia il link. Creane una, oppure unisciti con un link che ti hanno mandato.",
  "chat.new.group": "Crea un gruppo privato",
  "chat.new.group_label": "Gruppo privato",
  "chat.new.group_desc":
    "Scegli persone precise. Fino a 64. Via Bluetooth, e via internet quando è attivo.",
  "chat.new.place": "Vai in un luogo tramite geohash",
  "chat.new.place_label": "Vai in un luogo",
  "chat.new.place_desc":
    "Apri il canale di posizione di qualsiasi luogo tramite il suo geohash.",
  "chat.new.reach": "Portata",
  "chat.new.reach_internet": "Raggiunge i membri via Bluetooth e via internet.",
  "chat.new.reach_mesh": "Funziona nel raggio del Bluetooth, non via internet.",
  "chat.new.reach_internet_desc":
    "Raggiunge i membri anche via internet. I relay possono vedere che il canale è attivo, mai i suoi messaggi né chi ne fa parte.",
  "chat.new.reach_mesh_desc":
    "Resta sulla mesh locale. È il più riservato: nulla esce dal raggio del Bluetooth.",
  "chat.new.join_link": "Unisciti a un canale privato con un link di invito",
  "chat.new.back_to_chooser": "Torna alla scelta",
  "chat.new.create_channel": "Crea il canale",
  "chat.new.name_required": "Inserisci prima un nome per il canale",
  "chat.new.name_taken": "Quel nome è già in uso",
  "chat.new.create": "Crea",
  "chat.new.e2ee":
    "Cifrato da un capo all’altro. Solo i membri possono leggere i messaggi.",
  "chat.new.invite_only":
    "Solo su invito. Può unirsi chiunque riceva il link da te. Resta nascosto a tutti gli altri, anche ai peer vicini.",
  "chat.new.name_exists": "Esiste già un canale con questo nome.",
  "chat.new.reach_bluetooth_chip": "Solo Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + internet",
  "chat.new.have_link": "Unisciti con un link di invito",

  // ---- Chats: join by link ----
  "chat.join.title": "Unisciti con un link",
  "chat.join.not_airhop": "Quello non è un link di Airhop.",
  "chat.join.reach_internet":
    "Raggiunge i membri via Bluetooth e via internet.",
  "chat.join.reach_mesh": "Resta nel raggio del Bluetooth.",
  "chat.join.contact_card":
    "Una scheda contatto. Aggiunge questa persona ai tuoi contatti e apre la chat.",
  "chat.join.unverified": "Non è stato possibile verificare quel link",
  "chat.join.unverified_body":
    "La scheda contatto non corrisponde alle proprie chiavi, quindi non è stata aggiunta. Chiedi di mandartene una nuova.",
  "chat.join.paste": "Incolla dagli appunti",
  "chat.join.join": "Unisciti",
  "chat.join.public_channel":
    "Canale pubblico {name}. Può leggerlo chiunque sia nelle vicinanze.",
  "chat.join.private_channel": "Canale privato {name}. {reach}",
  "chat.join.dm_with": "Messaggio diretto con {name}.",
  "chat.join.joined_as": "Ti sei unito come {name}",
  "chat.join.name_clash_body":
    "Sei già in un altro {name}. I nomi dei canali sono solo etichette, quindi questo invito ha aperto un canale a sé e quello in cui eri resta intatto.",
  "chat.join.paste_hint":
    "Un link di Airhop inizia con airhop://. Incollane uno qui, oppure controlla quello inserito da un link che hai toccato.",
  "chat.join.key_note":
    "L’invito a un canale privato porta con sé la chiave, quindi l’ingresso è immediato e a nessun altro viene chiesto nulla.",
  "chat.join.offline_note":
    "Funziona offline. Il link viene letto su questo dispositivo, e il canale arriva fin dove l’ha impostato chi l’ha creato.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Non è stato possibile aprire quella cella. Riprova tra un momento.",
  "chat.jump.title": "Vai in un luogo",
  "chat.jump.globe": "Scegli sul globo",
  "chat.jump.globe_note": "Ruotalo verso qualsiasi luogo. Funziona offline.",
  "chat.jump.saved": "Luoghi salvati",
  "chat.jump.nearby": "Nelle vicinanze",
  "chat.jump.anywhere":
    "Apri il canale di posizione pubblico di qualsiasi luogo, anche di uno in cui non sei.",
  "chat.jump.geohash_note":
    "Inserisci il suo geohash. Chiunque si trovi in quella cella condivide il canale.",
  "chat.jump.teleport_note":
    "Risulti teletrasportato, non nelle vicinanze. Arriva solo via internet.",
  "chat.jump.level_cell": "Cella di livello {level}",
  "chat.jump.already_here": "Sei già qui. Vai apre il tuo canale {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SO",
  "chat.jump.dir.w": "O",
  "chat.jump.dir.nw": "NO",
  "chat.jump.open_n": "Apri la cella a nord",
  "chat.jump.open_ne": "Apri la cella a nord-est",
  "chat.jump.open_e": "Apri la cella a est",
  "chat.jump.open_se": "Apri la cella a sud-est",
  "chat.jump.open_s": "Apri la cella a sud",
  "chat.jump.open_sw": "Apri la cella a sud-ovest",
  "chat.jump.open_w": "Apri la cella a ovest",
  "chat.jump.open_nw": "Apri la cella a nord-ovest",
  "chat.jump.open_place": "Apri {name}",
  "chat.jump.remove_place": "Rimuovi {name} dai luoghi salvati",
  "chat.jump.go": "Vai",
  "chat.jump.how":
    "Per trovare un geohash: apri un canale di posizione > tocca il suo nome > copialo da lì.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Trascina per ruotare · pizzica per lo zoom · tocca per centrare",
  "chat.globe.zoom_in": "Ingrandisci per scegliere una cella",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Vai a {cell}",
  "chat.globe.larger": "Cella più grande",
  "chat.globe.smaller": "Cella più piccola",
  "chat.globe.label": "Globo, centrato su {cell}",
  "chat.globe.adjust": "Scorri su o giù per cambiare la dimensione della cella",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Non è stato possibile raggiungere tutti i membri. Riprova quando sono nelle vicinanze.",
  "chat.group.you_were_added": "Sei stato aggiunto a {name}.",
  "chat.timer.you_set_1": "Hai impostato i messaggi effimeri su 1 giorno",
  "chat.timer.you_set_7": "Hai impostato i messaggi effimeri su 7 giorni",
  "chat.timer.you_set_30": "Hai impostato i messaggi effimeri su 30 giorni",
  "chat.timer.you_off": "Hai disattivato i messaggi effimeri",
  "chat.timer.you_set_local_1":
    "Su questo telefono hai impostato i messaggi effimeri su 1 giorno",
  "chat.timer.you_set_local_7":
    "Su questo telefono hai impostato i messaggi effimeri su 7 giorni",
  "chat.timer.you_set_local_30":
    "Su questo telefono hai impostato i messaggi effimeri su 30 giorni",
  "chat.timer.you_off_local":
    "Su questo telefono hai disattivato i messaggi effimeri",
  "chat.timer.peer_set_1":
    "{name} ha impostato i messaggi effimeri su 1 giorno",
  "chat.timer.peer_set_7":
    "{name} ha impostato i messaggi effimeri su 7 giorni",
  "chat.timer.peer_set_30":
    "{name} ha impostato i messaggi effimeri su 30 giorni",
  "chat.timer.peer_off": "{name} ha disattivato i messaggi effimeri",
  "chat.timer.sheet_shared":
    "Per i messaggi inviati da ora in poi, su entrambi i telefoni. Sul telefono di chi invia, il tempo di ognuno parte dall’invio, e sull’altro dalla prima lettura. Gli screenshot non si possono impedire.",
  "chat.timer.sheet_pending":
    "Impostato su questo telefono. Arriverà a {name} la prossima volta che vi collegate, poi varrà su entrambi i telefoni.",
  "chat.timer.sheet_bitchat":
    "Solo su questo telefono. L’app di {name} non supporta i timer condivisi.",
  "chat.timer.sheet_local":
    "Per ora solo su questo telefono. Se l’app di {name} supporta i timer condivisi, il timer le arriverà la prossima volta che vi collegate.",
  "chat.group.invited": "Sei stato invitato a {name}.",
  "chat.group.invited_you": "Ti ha invitato a {name}",
  "chat.group.decline": "Rifiuta",
  "chat.group.decline_title": "Rifiutare l’invito a {name}?",
  "chat.group.decline_body":
    "{name} non è tra i tuoi contatti. Blocca anche questa persona e non riceverai più i suoi inviti o messaggi.",
  "chat.group.decline_block": "Rifiuta e blocca",
  "chat.group.you_were_removed":
    "Sei stato rimosso da {name}. Qui non puoi più leggere né inviare messaggi.",
  "chat.group.removed_you": "Ti ha rimosso da {name}",
  "chat.group.add_failed": "Non è stato possibile aggiungerli",
  "chat.group.add_failed_body":
    "Non è cambiato nulla. O non sono raggiungibili adesso, o il gruppo è pieno con 64 membri, oppure non sei tu ad averlo creato.",
  "chat.group.remove_failed": "Non è stato possibile rimuoverli",
  "chat.group.remove_failed_body":
    "Non è cambiato nulla. Solo chi ha creato il gruppo può cambiarne i membri.",
  "chat.group.leave_creator_body":
    "Lasciare {name}? Hai creato tu questo gruppo, e solo il suo creatore può aggiungere o rimuovere membri, quindi nessuno potrà più farlo dopo che te ne sarai andato. La sua cronologia verrà rimossa da questo dispositivo.",
  "chat.group.e2ee":
    "Cifrato da un capo all’altro. Solo i membri possono leggere i messaggi.",
  "chat.group.cap":
    "Fino a 64 persone, scelte da te. Non c’è un link di invito, quindi nessuno entra perché gliel’hanno inoltrato.",
  "chat.group.reach":
    "I membri nel raggio Bluetooth ricevono i messaggi direttamente. Gli altri li ricevono via internet quando è attivo, o quando tornano nel raggio.",
  "chat.group.members_label": "Membri",
  "chat.group.none_in_range":
    "Non c’è nessuno nel raggio. I membri devono essere vicini quando crei il gruppo.",
  "chat.group.create_title": "Crea un gruppo",
  "chat.group.name_placeholder": "Nome del gruppo",
  "chat.group.create": "Crea",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Mesh locale · solo Bluetooth",
  "chat.scope.mesh_desc":
    "Raggiunge i dispositivi nel raggio del Bluetooth (grosso modo da 10 a 100 metri). Non serve internet. Ideale per coordinarsi sul posto.",
  "chat.scope.block": "Isolato · ~100 m",
  "chat.scope.block_desc":
    "Copertura a livello di isolato. I messaggi passano anche da internet così possono partecipare i peer vicini ma fuori dal raggio del Bluetooth.",
  "chat.scope.neighborhood": "Quartiere · ~1 km",
  "chat.scope.neighborhood_desc":
    "Copertura di quartiere. Con l’aiuto dei relay si raggiungono i peer di tutta la zona anche senza un collegamento Bluetooth diretto.",
  "chat.scope.city": "Città · ~10 km",
  "chat.scope.city_desc":
    "Canale per tutta la città. Usa relay internet geolocalizzati per raggiungere i peer dell’intera area metropolitana.",
  "chat.scope.province": "Provincia o regione · ~100 km",
  "chat.scope.province_desc":
    "Copertura provinciale o regionale. Collegata via internet per una portata di centinaia di chilometri.",
  "chat.scope.country": "Paese o area · ~1000 km",
  "chat.scope.country_desc":
    "Copertura nazionale. Qualsiasi utente di Airhop o bitchat nella zona può unirsi e leggere i messaggi.",
  "chat.transport.bluetooth": "Solo Bluetooth",
  "chat.transport.both": "Bluetooth + internet",
  "chat.transport.internet": "Solo internet",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Comando /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Manda un abbraccio",
  "chat.cmd.slap_hint": "Dai uno schiaffo con una grossa trota",
  "chat.cmd.emote_needs_target": "Indica chi, ad esempio /{command} @nome",
  "chat.status.sending": "Invio…",
  "chat.status.undo_send": "Annulla l’invio",
  "chat.status.undo": "Annulla",
  "chat.status.sent": "Inviato",
  "chat.status.received": "Ricevuto",
  "chat.status.failed": "Non riuscito",
  "chat.status.canceled": "Annullato",
  "chat.status.waiting": "In attesa",
  "chat.status.sending_short": "Invio",
  "chat.status.receiving": "Ricezione",
  "chat.thread.not_available": "Non disponibile qui",
  "chat.thread.relay_no_media":
    "Un nodo relay trasporta i messaggi, ma non apre allegati né messaggi vocali.",
  "chat.thread.private_channel": "Canale privato",
  "chat.thread.location_channel": "Canale di posizione",
  "chat.thread.public_channel": "Canale pubblico",
  "chat.thread.notices": "Avvisi di questo canale",
  "chat.thread.invite": "Invita qualcuno in questo canale",
  "chat.thread.location_off":
    "Posizione disattivata · raggiungi solo chi è vicino",
  "chat.thread.not_in_range": "Non è nelle vicinanze. Consegna via internet.",
  "chat.thread.not_nearby":
    "Non è nelle vicinanze. Consegneremo quando torna nel raggio o va online.",
  "chat.thread.no_keys":
    "Per scrivergli dovrai essere nel raggio del Bluetooth, oppure scansionare il suo codice.",
  "chat.geo.card_received":
    "{name} ha condiviso il proprio contatto. Condividi il tuo per continuare a parlare dopo che uno di voi due si sposta.",
  "chat.geo.exchange_complete":
    "Contatti scambiati. Ora potete raggiungervi da ovunque.",
  "chat.geo.keep_person": "Conserva questa persona",
  "chat.geo.keep_person_desc":
    "Condividi il tuo contatto per continuare a parlare dopo che uno di voi due si sposta. Conosceranno la tua identità permanente.",
  "chat.geo.card_sent": "Condiviso · in attesa del suo",
  "chat.thread.left_cell":
    "Hai lasciato questa zona, quindi qui non possono raggiungerti. Scambiatevi i codici per continuare a parlare da ovunque.",
  "chat.thread.no_route":
    "Al momento non si riesce a raggiungerli. Il messaggio partirà quando ci sarà un percorso disponibile.",
  "chat.thread.empty": "Ancora nessun messaggio",
  "chat.thread.empty_desc": "Avvia una conversazione cifrata.",
  "chat.thread.jump_latest": "Vai all’ultimo messaggio",
  "chat.thread.nostr_key": "Chiave pubblica Nostr",
  "chat.thread.in_range": "Nel raggio",
  "chat.voice.not_recorded": "La nota vocale non è stata registrata",
  "chat.thread.message": "Messaggio",
  "chat.thread.message_placeholder": "Messaggio…",
  "chat.thread.length_full": "Il messaggio è pieno",
  "chat.thread.waiting_for": "In attesa del ritorno di {name} · {percent}",
  "chat.transfer.progress": "{done} di {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "{time} rimanenti",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "peer",
  "chat.thread.cancel_transfer": "Annulla {name}",
  "chat.thread.hide_transfer": "Nascondi avanzamento",
  "chat.thread.hide_transfer_hint": "Il file continua ad arrivare",
  "chat.thread.bridged": "via ponte",
  "chat.thread.invite_body":
    "Raggiungimi in {channel} su Airhop — messaggistica mesh privata, pensata prima di tutto per l’offline.",
  "chat.thread.view_info": "Vedi le informazioni di {name}",
  "chat.board.urgent_one": "Avviso urgente da {author} · {content}",
  "chat.board.urgent_one_anon": "Avviso urgente · {content}",
  "chat.thread.say_something": "Di’ qualcosa in {channel}.",
  "chat.thread.unconfirmed_since": "Nessuna consegna confermata dal {date}",
  "chat.thread.no_reach":
    "Nessun peer nelle vicinanze · finora non l’ha ricevuto nessuno",
  "chat.thread.channel_needs_internet":
    "Internet disattivato · questo canale raggiunge solo chi è nel raggio del Bluetooth",
  "chat.thread.cell_needs_internet":
    "Internet disattivato · questa cella è raggiungibile solo via internet",
  "chat.thread.geo_dm_needs_internet":
    "Internet disattivato · questa conversazione viaggia solo via internet",
  "chat.thread.via_gateway":
    "Internet disattivato · un dispositivo vicino lo sta portando online per te",
  "chat.thread.group_queued":
    "Nessuno di questo gruppo è ancora nelle vicinanze. Arriverà loro quando lo saranno.",
  "chat.thread.no_group_key":
    "Non fai più parte di questo gruppo, quindi non si può inviare",
  "chat.thread.no_reach_offline":
    "Internet disattivato e nessun peer nelle vicinanze · finora non l’ha ricevuto nessuno",
  "chat.thread.mention": "Menziona {name}",
  "chat.thread.someone_talking": "{hold}. {name} sta parlando.",
  "chat.thread.attach_note":
    "Video e file partono solo nel raggio del Bluetooth. Foto e note vocali raggiungono anche i contatti via Internet finché sei online.",
  "chat.thread.media_securing":
    "La cifratura con questa persona è ancora in preparazione. Riprova tra un momento.",
  "chat.thread.media_unsupported":
    "L’app di questa persona non può ricevere foto o note vocali cifrate, quindi non è stato inviato.",
  "chat.thread.media_tor":
    "Foto e note vocali non possono passare da Internet finché Tor è attivo.",
  "chat.thread.message_peer": "Scrivi a {name}",
  "chat.thread.send": "Invia il messaggio",
  "chat.thread.group": "Gruppo",
  "chat.bridge.nearby_only":
    "Solo vicino: tieni questo messaggio fuori dal ponte mesh",
  "chat.bridge.nearby_label": "Solo vicino · resta sul Bluetooth",
  "chat.bridge.bridging_label":
    "Collegamento con le zone vicine · tocca per solo vicino",
  "chat.screenshot.you_took": "Hai fatto uno screenshot",
  "chat.screenshot.you_took_private":
    "Hai fatto uno screenshot · nessuno è stato avvisato",
  "chat.screenshot.peer_took": "{name} ha fatto uno screenshot",
  "chat.screenshot.notified_dm":
    "{name} è stato avvisato che hai fatto uno screenshot di questa conversazione.",
  "chat.screenshot.notified":
    "Tutti in questo canale sono stati avvisati che hai fatto uno screenshot.",
  "chat.screenshot.not_notified":
    "Nessuno è stato avvisato. Questo canale è pubblico, quindi annunciare uno screenshot avrebbe lasciato traccia del fatto che eri qui.",
  "chat.thread.error": "Errore",
  "chat.thread.go_back": "Torna indietro",
  "chat.bubble.via_bridge": "tramite il ponte mesh",
  "chat.bubble.view_profile": "Vedi il profilo di {name}",
  "chat.bubble.forwarded": "Inoltrato",
  "chat.bubble.attachment": "allegato",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Tocca due volte e tieni premuto per altre opzioni",
  "chat.bubble.more_options": "Altre opzioni",
  "chat.bubble.open_link": "Apri {link}",
  "chat.bubble.link_confirm_body":
    "Si apre nel browser, fuori da Airhop. Il sito può vedere il tuo indirizzo IP.",
  "chat.bubble.link_confirm_open": "Apri",
  "chat.bubble.status_delivered": "Consegnato",
  "chat.bubble.status_read": "Letto",
  "chat.bubble.failed_retry": "Invio non riuscito. Tocca per riprovare.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Informazioni sul messaggio",
  "chat.info.delivered_to": "Consegnato a {name}",
  "chat.info.read_by": "Letto da {name}",
  "chat.info.group_reach_desc":
    "Raggiungibili ora, non è una conferma di consegna",
  "chat.info.group_alone": "Nessun altro membro",
  "chat.info.today_at": "Oggi alle {time}",
  "chat.info.sending": "Invio…",
  "chat.info.failed": "Invio non riuscito",
  "chat.info.courier": "Trasportato da un amico",
  "chat.info.sent": "Inviato",
  "chat.info.queued": "In attesa di partire",
  "chat.info.waiting": "In attesa…",
  "chat.action.info": "Informazioni sul messaggio",
  "chat.action.save_photos": "Salva nelle foto",
  "chat.action.save_copy": "Salva una copia",
  "chat.action.forward": "Inoltra",
  "chat.action.select": "Seleziona",
  "chat.select.cancel": "Annulla la selezione",
  "chat.action.reply": "Rispondi",
  "chat.action.react": "Reagisci con {emoji}",
  "chat.reply.replying_to": "Risposta a {name}",
  "chat.reply.cancel": "Annulla la risposta",
  "chat.reply.a11y": "In risposta a {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Mostra il messaggio citato",
  "chat.reaction.chip": "Reazione {emoji}",
  "chat.preview.reaction": "Ha reagito con {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body": "Condiviso da bitchat. Airhop non può aprirlo.",
  "chat.remote_media.tap_load": "Tocca per caricare",
  "chat.remote_media.loading": "Caricamento…",
  "chat.remote_media.failed": "Caricamento non riuscito. Tocca per riprovare.",
  "chat.remote_media.internet_off": "Internet disattivato",
  "chat.remote_media.tor_paused": "In pausa finché Tor è attivo",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Fotocamera",
  "chat.attach.camera_desc": "Scatta una foto o registra un video",
  "chat.attach.camera_desc_photo": "Scatta una foto",
  "chat.attach.video": "Registra video",
  "chat.attach.video_desc": "Registra una breve clip",
  "chat.attach.library": "Galleria foto",
  "chat.attach.library_desc": "Scegli dalla tua galleria",
  "chat.attach.document": "Documento",
  "chat.attach.document_desc": "Invia qualsiasi file o PDF",
  "chat.attach.voice": "Nota vocale",
  "chat.attach.voice_desc": "Registra e invia una nota vocale",
  "chat.attach.ecash": "Invia ecash",
  "chat.attach.ecash_desc": "Invia sats Cashu dal tuo portafoglio",
  "chat.attach.location": "Posizione",
  "chat.attach.location_desc": "Invia dove ti trovi adesso",
  "chat.attach.live": "Vai in diretta",
  "chat.attach.live_desc": "Trasmetti la fotocamera alle persone vicine",
  "chat.attach.title": "Allega",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Posizione condivisa",
  "chat.location.received_summary": "Ha condiviso la sua posizione",
  "chat.location.title": "Posizione",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Apri in Maps",
  "chat.location.no_forward": "Le posizioni non si inoltrano",
  "chat.location.no_forward_body":
    "Una posizione si invia a una sola persona. Condividi la tua se vuoi che l’abbia anche qualcun altro.",
  "chat.location.no_fix": "Consenti la posizione per vedere quanto dista",
  "chat.location.send_title": "Invia la tua posizione",
  "chat.location.send_body":
    "{name} vedrà un solo punto: dove ti trovi adesso. Non continua ad aggiornarsi.",
  "chat.location.send": "Invia la posizione",
  "chat.location.finding": "Ricerca della tua posizione…",
  "chat.location.no_location":
    "Non è stato possibile ottenere la tua posizione",
  "chat.location.no_location_body":
    "Consenti l’accesso alla posizione e verifica che i servizi di localizzazione siano attivi, poi riprova.",
  "chat.location.not_delivered":
    "Non è stato possibile inviare la tua posizione",
  "chat.location.not_delivered_body":
    "Una posizione vale la pena di essere inviata solo finché è attuale, quindi non viene messa in coda per dopo. Riprova quando {name} sarà raggiungibile.",
  "chat.location.direction.n": "a nord",
  "chat.location.direction.ne": "a nord-est",
  "chat.location.direction.e": "a est",
  "chat.location.direction.se": "a sud-est",
  "chat.location.direction.s": "a sud",
  "chat.location.direction.sw": "a sud-ovest",
  "chat.location.direction.w": "a ovest",
  "chat.location.direction.nw": "a nord-ovest",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Squillo inviato",
  "chat.ring.received_summary": "Ti ha fatto uno squillo",
  "chat.ring.alert.title": "{sender} ti sta facendo uno squillo",
  "chat.ring.alert.body": "Controlla i tuoi messaggi",
  "chat.ring.alert.open": "Apri",
  "chat.ring.alert.snooze": "Posticipa di 1 ora",
  "chat.ring.sent_snoozed": "Squillo inviato · rimandato",
  "chat.ring.sent_too_soon": "Squillo inviato · troppo presto",
  "chat.ring.sent_not_allowed": "Squillo inviato · non consentito",
  "chat.attach.send_anyway": "Invia comunque",
  "chat.attach.bitchat_too_big": "Potrebbe non arrivare",
  "chat.attach.bitchat_too_big_body":
    "{name} usa bitchat, che si arrende a metà strada con i file grandi. Sotto i 350 KiB circa è affidabile. Inviarlo a un contatto Airhop non ha questo limite.",
  "chat.attach.bitchat_unopenable": "Potrebbe non riuscire ad aprirlo",
  "chat.attach.bitchat_unopenable_body":
    "{name} usa bitchat, che mostra foto e note vocali ma elenca tutto il resto come un file che non riesce ad aprire. Arriverà, solo che forse non potrà vederlo.",
  "chat.attach.file": "Allega un file",
  "chat.attach.unavailable": "Qui gli allegati non sono disponibili",
  "chat.attach.not_sent": "Allegato non inviato",
  "chat.attach.empty_file": "Il file è vuoto, quindi non c’è nulla da inviare.",
  "chat.attach.read_failed":
    "Qualcosa è andato storto nella lettura di quel file. Provane un altro.",
  "chat.attach.caption": "Aggiungi una didascalia…",
  "chat.attach.send": "Invia l’allegato",
  "chat.attach.generic": "Allegato",
  "chat.video_prep.preparing": "Preparazione del video",
  "chat.video_prep.retrying": "Riduzione ulteriore in corso",
  "chat.video_prep.waiting": "In attesa di preparare il video",
  "chat.video_prep.cancel": "Interrompi la preparazione di questo video",
  "chat.video_prep.too_large":
    "Non è stato possibile ridurre abbastanza questo video per inviarlo.",
  "chat.video_prep.unreadable":
    "Non è stato possibile aprire questo video. Provane un altro.",
  "chat.video_prep.failed":
    "Qualcosa è andato storto nella preparazione di quel video. Riprova.",
  "chat.video_prep.interrupted":
    "Hai lasciato Airhop prima che il video fosse pronto. Prova a rinviarlo.",
  "chat.trim.play": "Riproduci anteprima",
  "chat.trim.pause": "Metti in pausa l’anteprima",
  "chat.trim.start": "Inizio della clip",
  "chat.trim.end": "Fine della clip",
  "chat.media.view_full": "Vedi la foto a schermo intero",
  "chat.media.gone_photo": "La foto non è su questo dispositivo",
  "chat.media.gone_video": "Il video non è su questo dispositivo",
  "chat.media.gone_voice": "La nota vocale non è su questo dispositivo",
  "chat.media.gone_file": "Il file non è su questo dispositivo",
  "chat.media.gone_note":
    "Cancellato da questo telefono, o non trasferito da quello vecchio",
  "chat.media.ask_resend": "Chiedi di nuovo",
  "chat.media.resend_draft": "Puoi rimandarmi {kind}?",
  "chat.media.kind_photo": "quella foto",
  "chat.media.kind_video": "quel video",
  "chat.media.kind_voice": "quella nota vocale",
  "chat.media.kind_file": "quel file",
  "chat.media.pause_voice": "Metti in pausa la nota vocale",
  "chat.media.play_voice": "Riproduci la nota vocale",
  "chat.media.pause_video": "Metti in pausa il video",
  "chat.media.play_video": "Riproduci il video",
  "chat.media.voice_back": "Indietro di 5 secondi",
  "chat.media.voice_forward": "Avanti di 5 secondi",
  "chat.media.image": "Immagine",
  "chat.media.tap_load_photo": "Tocca per caricare la foto",
  "chat.media.tap_load_voice": "Tocca per caricare la nota vocale",
  "chat.media.open_document": "Apri {name}",
  "chat.media.document": "documento",
  "chat.media.tap_load_video": "Tocca per caricare il video",
  "chat.media.video": "Video",
  "chat.media.photo": "Foto",
  "chat.media.close_photo": "Chiudi la foto",
  "chat.media.save_photo": "Salva la foto nelle tue foto",
  "chat.media.share_photo": "Condividi la foto",
  "chat.media.saved_videos": "Salvato nei tuoi video",
  "chat.media.saved_photos": "Salvato nelle tue foto",
  "chat.media.not_saved": "Non salvato",
  "chat.media.cant_open": "Non si riesce ad aprire il file",
  "chat.media.no_app":
    "Questo dispositivo non ha un’app per aprire o condividere questo file.",
  "chat.media.open_failed":
    "Non è stato possibile aprire il file. Potrebbe essere stato svuotato dalla cache.",
  "media.blocked.nostr_only":
    "Conosci questa persona solo tramite un relay. È disponibile solo il testo. Foto, file e note vocali richiedono il Bluetooth.",
  "media.blocked.private_channel":
    "Un allegato in broadcast è firmato ma non cifrato, quindi inviarlo in un canale privato lo lascerebbe in chiaro mentre il testo qui resta cifrato.",
  "media.blocked.private_group":
    "Un allegato in broadcast è firmato ma non cifrato, quindi inviarlo in un gruppo privato lo lascerebbe in chiaro mentre il testo qui resta cifrato.",
  "media.blocked.group_voice":
    "La voce in diretta raggiunge i membri del gruppo nel raggio Bluetooth. Al momento nessuno di questo gruppo è nel raggio. Una nota vocale a un gruppo ha bisogno di Internet.",
  "media.blocked.group_voice_tor":
    "La voce in diretta raggiunge i membri del gruppo nel raggio Bluetooth. Al momento nessuno di questo gruppo è nel raggio. Una nota vocale non può passare da Internet finché Tor è attivo.",
  "media.blocked.group_voice_off":
    "Parlare in un gruppo usa la voce in diretta, che è disattivata. Attivala nelle Impostazioni per raggiungere i membri nel raggio Bluetooth.",
  "media.blocked.location_channel":
    "Un canale di posizione raggiunge le persone via internet, mentre foto, file e note vocali viaggiano via Bluetooth, quindi non arriverebbero mai.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Qui le note vocali non sono disponibili",
  "chat.voice.hold_live": "Tieni premuto per parlare in diretta",
  "chat.voice.hold_record": "Tieni premuto per registrare una nota vocale",
  "chat.voice.cancel_recording": "Annulla la registrazione",
  "chat.voice.slide_cancel": "Scorri per annullare",
  "chat.voice.release_cancel": "Rilascia per annullare",
  "chat.voice.a11y_toggle":
    "Tocca due volte per iniziare o smettere di parlare.",
  "chat.voice.limit_reached":
    "Raggiunto il limite di due minuti, rilascia per inviare",
  "chat.voice.limit_sent": "Raggiunto il limite di due minuti, nota inviata",
  "chat.voice.stop_send": "Interrompi la registrazione e invia",
  "chat.video_note.hold": "Tieni premuto per registrare una nota video",
  "chat.video_note.a11y_toggle":
    "Tocca due volte per avviare o fermare la registrazione.",
  "chat.video_note.not_recorded": "La nota video non è stata registrata",
  "chat.video_note.limit_sent": "Tempo scaduto, nota video inviata",
  "chat.video_note.a11y": "Nota video, tocca due volte per l’audio",
  "chat.video_note.sound_on": "Attiva l’audio",
  "chat.video_note.sound_off": "Disattiva l’audio",
  "chat.live_video.preview": "Video in diretta",
  "chat.live_video.badge": "In diretta",
  "chat.live_video.reconnecting": "Riconnessione…",
  "chat.live_video.a11y": "{name} è in diretta. Tocca due volte per guardare.",
  "chat.live_video.live_from": "{name} è in diretta",
  "chat.live_video.sound": "Audio",
  "chat.live_video.ended": "Diretta terminata",
  "chat.live_video.title": "Video in diretta",
  "chat.live_video.go_live": "Vai in diretta",
  "chat.live_video.end": "Termina",
  "chat.live_video.ending": "Chiusura in corso…",
  "chat.live_video.end_title": "Terminare il video in diretta?",
  "chat.live_video.end_body":
    "Terminando, la registrazione resta in questa chat. Scartandola, chi guarda riceve la richiesta di eliminarla.",
  "chat.live_video.discard": "Scarta",
  "chat.live_video.keep": "Continua la diretta",
  "chat.live_video.audience_room":
    "Chiunque nel raggio Bluetooth può guardare.",
  "chat.live_video.audience_dm": "Solo {name} può guardare.",
  "chat.live_video.nobody": "Al momento nessuno è nel raggio per guardare.",
  "chat.live_video.quality_low": "Bassa",
  "chat.live_video.quality_medium": "Media",
  "chat.live_video.quality_high": "Alta",
  "chat.live_video.quality_low_hint":
    "Raggiunge persone a diversi salti di distanza via Bluetooth",
  "chat.live_video.quality_medium_hint":
    "Più nitida, per chi guarda via Wi-Fi Aware o sulla stessa Wi-Fi",
  "chat.live_video.quality_high_hint":
    "La più nitida, per chi guarda via Wi-Fi Aware o sulla stessa Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Serve una Wi-Fi vicina",
  "chat.live_video.quality_bluetooth_note":
    "Media e Alta richiedono una Wi-Fi vicina",
  "chat.live_video.signal_good": "Tiene il passo",
  "chat.live_video.signal_weak": "Resta indietro",
  "chat.live_video.signal_poor":
    "Troppo lento per il video, si invia solo l’audio",
  "chat.live_video.mic": "Microfono",
  "chat.live_video.no_sound": "Senza audio",
  "chat.live_video.flip": "Cambia fotocamera",
  "chat.live_video.camera_lost":
    "La fotocamera si è fermata, quindi la diretta è finita",
  "chat.live_video.failed": "Impossibile andare in diretta",
  "chat.live_video.kept_here":
    "Troppo lungo per inviarlo come file. Chi ha guardato tiene la propria copia.",
  "chat.voice.lift_lock": "Scorri verso l’alto per registrare a mani libere",
  "chat.voice.live_speaking": "{name} sta parlando",
  "chat.voice.live_ended": "Terminato",
  "chat.voice.live_stopped": "Voce in diretta terminata",
  "voice.unavailable": "Voce in diretta non disponibile",
  "voice.recording_stopped": "Registrazione interrotta",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Accesso alla fotocamera",
  "chat.perm.camera_purpose": "scattare una foto da inviare",
  "chat.perm.photo_label": "Accesso alle foto",
  "chat.perm.photo_purpose": "scegliere una foto o un video da inviare",
  "chat.perm.photo_save_purpose": "salvare questo nelle tue foto",
  "chat.perm.mic_label": "Accesso al microfono",
  "chat.perm.mic_live_purpose": "parlare con chi è nelle vicinanze",
  "chat.perm.mic_note_purpose": "registrare una nota vocale",
  "chat.perm.video_note_purpose": "registrare una nota video",
  "chat.perm.live_video_purpose": "andare in diretta",
  "chat.perm.recording_stopped": "Registrazione interrotta",
  "chat.perm.record_failed":
    "Non è stato possibile avviare la registrazione. Controlla i permessi del microfono.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Riscosso",
  "chat.ecash.reclaimed": "Recuperato",
  "chat.ecash.locked": "Vincolato a qualcun altro",
  "chat.ecash.claiming": "Riscossione…",
  "chat.ecash.claim": "Riscuoti",
  "chat.ecash.claim_amount": "Riscuoti {amount} {unit}",
  "chat.ecash.already_claimed": "Già riscosso",
  "chat.ecash.already_claimed_body":
    "Tutto il contenuto di questo token è già nel tuo portafoglio, quindi non è stato aggiunto nulla.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc":
    "Affidato alla mesh perché faccia del suo meglio per consegnarlo",
  "chat.info.queued_desc":
    "Trattenuto su questo telefono finché non c’è un percorso fino a loro",
  "chat.info.reclaimed": "Recuperato",
  "chat.info.reclaimed_desc":
    "Hai riportato questo pagamento nel tuo portafoglio, quindi non verrà consegnato",
  "chat.info.about": "Informazioni",
  "chat.info.group_desc":
    "Un gruppo privato. Possono leggerlo solo i suoi membri, via Bluetooth o via internet.",
  "chat.info.teleported_desc":
    "Un canale di posizione pubblico per questa cella geohash. Chiunque si trovi nella cella, con Airhop o con bitchat, lo condivide via internet. Sei teletrasportato, non fisicamente qui.",
  "chat.info.custom_desc":
    "Un canale personalizzato. Chiunque conosca il nome può unirsi da qualsiasi dispositivo con Airhop o bitchat.",
  "chat.info.private_e2ee": "Privato · cifrato da un capo all’altro",
  "chat.info.public_plain": "Pubblico · non cifrato",
  "chat.info.teleport_privacy":
    "Un luogo in cui ti sei teletrasportato. Raggiunge tutti quelli in questa cella via internet, e nessuno nel raggio del Bluetooth.",
  "chat.info.location_off_privacy":
    "La posizione è disattivata, quindi questo canale raggiunge i dispositivi vicini solo via Bluetooth. Attivala per raggiungere la sua cella di zona via internet.",
  "chat.info.invite_privacy":
    "Possono leggerlo solo le persone che inviti tramite il link. Resta nascosto a tutti gli altri, anche ai peer vicini.",
  "chat.info.public_privacy":
    "Chiunque si unisca può leggere ogni messaggio. Per parlare in privato usa un messaggio diretto; i messaggi diretti sono cifrati da un capo all’altro.",
  "chat.info.remove_member": "Rimuovi il membro",
  "chat.info.remove_member_body":
    "Rimuovere {name} dal gruppo? La chiave del gruppo ruota, così non potrà più leggere i nuovi messaggi.",
  "chat.info.message_member": "Scrivi a {name}",
  "chat.info.remove_member_a11y": "Rimuovi {name}",
  "chat.info.no_addable":
    "Nessun peer raggiungibile da aggiungere. I membri devono essere nelle vicinanze.",
  "chat.info.teleported_tag": "{level}  ·  teletrasportato",
  "chat.info.active": "Attivo",
  "chat.info.members": "Membri",
  "chat.info.bookmark": "Salva questo luogo",
  "chat.info.remove_bookmark": "Togli dai salvati",
  "chat.info.default_notice":
    "Dai canali predefiniti non si può uscire. Fanno parte del protocollo mesh di Airhop.",
  "chat.info.custom_channel": "Canale personalizzato",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Copia il geohash",
  "chat.info.relays": "Relay",
  "chat.info.show_relays": "Mostra i relay che trasportano questo canale",
  "chat.info.relay_custom": "personalizzato",
  "chat.info.relays_none": "Nessuno. Al momento questa cella è solo Bluetooth.",
  "chat.info.search_members": "Cerca tra i membri",
  "chat.info.search_members_placeholder": "Cerca tra i membri…",
  "chat.info.teleported": "Teletrasportato",
  "chat.info.creator": "Creatore",
  "chat.info.no_matches": "Nessun risultato",
  "chat.info.no_one_here": "Ancora nessuno qui",
  "chat.info.add_members": "Aggiungi membri",
  "chat.info.add_selected": "Aggiungi i membri selezionati",
  "chat.info.add": "Aggiungi",
  "chat.info.leave_group": "Lascia il gruppo",
  "chat.info.leave_channel": "Lascia il canale",
  "chat.info.leave": "Lascia",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Vi scrivete dal {date}",
  "chat.contact.verified_since": "Verificato dal {date}",
  "chat.contact.anonymous": "Anonimo",
  "chat.contact.anonymous_desc":
    "Uno pseudonimo geohash senza un’identità duratura da verificare",
  "chat.contact.verified": "Verificato",
  "chat.contact.verified_desc": "Hai scansionato il suo codice QR",
  "chat.contact.verified_desc_compared": "Avete confrontato i codici",
  "chat.contact.not_verified": "Non verificato",
  "chat.contact.not_verified_desc":
    "Scansiona il suo codice, o confrontane uno durante una chiamata, per confermare che sia davvero questa persona",
  "chat.contact.e2ee": "Cifrato da un capo all’altro",
  "chat.contact.e2ee_nostr":
    "Impacchettato con NIP-17, così i relay non possono leggerlo",
  "chat.contact.e2ee_mesh":
    "Noise XX, più Double Ratchet tra dispositivi Airhop",
  "chat.contact.copy_nostr": "Copia la chiave pubblica Nostr",
  "chat.contact.nostr_key": "Chiave pubblica Nostr",
  "chat.contact.cell_key_note":
    "Questa chiave appartiene alla zona in cui vi siete conosciuti. Cambia se uno di voi due si sposta, e la conversazione finisce con essa. Scambiatevi i contatti per continuare a parlare da ovunque.",
  "chat.contact.peer_name": "Nome del peer",
  "chat.contact.peer_id": "ID peer",
  "chat.contact.rename": "Rinomina",
  "chat.contact.rename_needs_contact":
    "Puoi rinominare le persone di cui possiedi le chiavi. Scambiatevi prima le schede contatto, poi questo diventa un nome che vedi solo tu.",
  "chat.contact.rename_needs_keys":
    "Non ci sono ancora chiavi per questo contatto. Scrivigli, oppure scansiona il suo codice, e potrai dargli un nome che vedi solo tu.",
  "chat.contact.renamed_by_you": "Il nome che gli hai dato",
  "chat.contact.copy_peer_id": "Copia l’ID peer",
  "chat.contact.verify": "Verifica il contatto",
  "chat.contact.allow_ring": "Consenti gli squilli",
  "chat.contact.allow_ring_desc":
    "Consenti a questa persona di far squillare il tuo telefono per attirare la tua attenzione, anche se questa conversazione è silenziata. La modalità silenziosa e Non disturbare restano valide.",
  "chat.contact.allow_ring_needs_keys":
    "Non ci sono ancora chiavi per questo contatto. Scrivigli, oppure scansiona il suo codice, per consentirgli di farti squillare.",
  "chat.contact.allow_ring_master_off":
    "Nessuno può far squillare il tuo telefono finché non attivi {setting} nelle Impostazioni.",
  "chat.contact.ring_action": "Squilla",
  "chat.contact.ringing": "Squillo in corso…",
  "chat.contact.ring_hint_nearby":
    "Lo squillo funziona solo mentre questa persona è nelle vicinanze",
  "chat.contact.ring_hint_not_allowed":
    "Questa persona non ti ha consentito di farle squillare il telefono",
  "chat.contact.ring_hint_snoozed":
    "Questa persona ha rimandato gli squilli per ora",
  "chat.contact.ring_hint_too_soon":
    "Questa persona ha ricevuto uno squillo un attimo fa",
  "chat.contact.ring_hint_again_in": "Squilla di nuovo tra {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Avvisi",
  "chat.notices.post_area": "Pubblica un avviso in questa zona",
  "chat.notices.post_mesh": "Pubblica un avviso sulla mesh",
  "chat.notices.mark_urgent": "Segna come urgente",
  "chat.notices.post": "Pubblica l’avviso",
  "chat.notices.post_short": "Pubblica",
  "chat.notices.delete": "Elimina l’avviso",
  "chat.notices.delete_title": "Eliminare questo avviso?",
  "chat.notices.delete_body":
    "A chiunque lo abbia verrà chiesto di rimuoverlo. Non puoi annullare questa azione.",
  "chat.notices.permanent": "Permanente",
  "chat.notices.fades_soon": "svanisce presto",
  "chat.notices.1_hour": "1 ora",
  "chat.notices.6_hours": "6 ore",
  "chat.notices.24_hours": "24 ore",
  "chat.notices.7_days": "7 giorni",
  "chat.notices.fading": "in dissolvenza",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Urgente",
  "chat.notices.permanent_warning":
    "Non svanisce mai. È pubblico, legato a questa zona, e non puoi ritirarlo.",
  "chat.notices.none":
    "Ancora nessun avviso. Pubblicane uno perché resti qui per gli altri.",

  // ---- Chats: search results ----
  "chat.search.photos": "Foto",
  "chat.search.videos": "Video",
  "chat.search.audio": "Audio",
  "chat.search.documents": "Documenti",
  "chat.search.links": "Link",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filtra per {filter}",
  "chat.search.no_photos": "Ancora nessuna foto",
  "chat.search.no_videos": "Ancora nessun video",
  "chat.search.no_audio": "Ancora nessun audio",
  "chat.search.no_documents": "Ancora nessun documento",
  "chat.search.no_links": "Ancora nessun link",
  "chat.search.no_ecash": "Ancora nessun ecash",
  "chat.search.no_photos_matching": "Nessuna foto corrisponde a «{query}»",
  "chat.search.no_videos_matching": "Nessun video corrisponde a «{query}»",
  "chat.search.no_audio_matching": "Nessun audio corrisponde a «{query}»",
  "chat.search.no_documents_matching":
    "Nessun documento corrisponde a «{query}»",
  "chat.search.no_links_matching": "Nessun link corrisponde a «{query}»",
  "chat.search.no_ecash_matching": "Nessun ecash corrisponde a «{query}»",
  "chat.search.result_a11y": "{chat}, {kind} da {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} da te",
  "chat.search.section_chats": "Chat",
  "chat.search.section_messages": "Messaggi",
  "chat.search.section_notices": "Avvisi",
  "chat.search.hint":
    "Cerca tra messaggi e chat, oppure scegli un filtro qui sopra.",
  "chat.search.no_results": "Nessun risultato per «{query}»",
  "chat.search.open_chat": "Apri {name}",
  "chat.search.message_a11y": "{chat}, messaggio da {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, il tuo messaggio: {snippet}",
  "chat.search.notice_a11y": "Avviso in {chat} da {author}: {snippet}",
  "chat.search.urgent": "Urgente ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Segna tutto come letto",
  "chat.notif.clear_list": "Svuota l’elenco",
  "chat.notif.title": "Notifiche",
  "chat.notif.clear_short": "Svuota",
  "chat.notif.close": "Chiudi le notifiche",
  "chat.notif.none": "Ancora nessuna notifica",
  "chat.notif.none_desc":
    "Qui compaiono i messaggi, le menzioni e gli avvisi dei tuoi canali e delle tue chat.",
  "chat.notif.new": "Nuovo",
  "chat.notif.notice_in": "avviso in {channel}",
  "chat.notif.in_room": "in {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Inoltra a…",
  "chat.forward.to": "Inoltra a {name}",
  "chat.forward.cant_send_here": "Qui non si può inoltrare",
  "chat.forward.cant_send_to": "Non si può inoltrare a {name}",
  "chat.forward.too_long_for_dm":
    "Troppo lungo per un messaggio diretto. Inoltralo invece a un canale o a un gruppo.",
  "chat.forward.too_long_for_public":
    "Troppo lungo per una stanza pubblica, dove verrebbe nascosto come spam. Inoltralo invece a un gruppo.",
  "chat.forward.channels": "Canali",
  "chat.forward.groups": "Gruppi",
  "chat.forward.locations": "Posizioni",
  "chat.forward.dms": "Messaggi diretti",
  "chat.forward.none": "Ancora nessun’altra chat",
  "chat.forward.app_row": "Non inoltrato",
  "chat.forward.app_row_body":
    "Questa riga viene da Airhop, non da una persona, quindi non c’è nulla da inoltrare.",
  "chat.forward.has_ecash":
    "Contiene ecash, e chi lo riscuote per primo tiene il denaro, quindi non viene inoltrato.",
  "chat.forward.public_title": "Inoltrare a {name}?",
  "chat.forward.public_mesh_body":
    "Chiunque sia nelle vicinanze potrà leggerlo lì, e non si potrà ritirare.",
  "chat.forward.public_geo_body":
    "Chiunque in questa zona potrà leggerlo lì, anche sui relay internet pubblici, e non si potrà ritirare.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Avvio della mesh…",
  "mesh.banner.no_bluetooth":
    "Nessun Bluetooth su questo dispositivo · solo internet",
  "mesh.banner.bluetooth_off": "Bluetooth disattivato · mesh non disponibile",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth disattivato · mesh attiva via Wi-Fi",
  "mesh.banner.permission_needed": "Serve il permesso Bluetooth",
  "mesh.banner.blocked": "Bluetooth bloccato · consentilo nelle impostazioni",
  "mesh.banner.advertising_unsupported":
    "Questo telefono può vedere gli altri ma non essere scoperto",
  "mesh.banner.paused": "Mesh in pausa · sei assente",
  "mesh.banner.location_off":
    "Posizione disattivata · canali di posizione solo per chi è vicino",
  "mesh.banner.battery_saver":
    "Risparmio energetico · scansioni meno frequenti",
  "mesh.banner.wipe_incomplete":
    "Cancellazione incompleta · potrebbero restare dei dati, riaprendo si riprova",
  "mesh.banner.identity_elsewhere":
    "La tua identità è anche su un altro telefono · cancella quello che non usi",
  "mesh.banner.wifi_off":
    "Wi-Fi disattivato · i file grandi partono più lentamente",
  "mesh.banner.clock_skew":
    "L’orologio di questo telefono è sbagliato · imposta data e ora su automatico",
  "mesh.banner.internet_off": "Internet disattivato · solo Bluetooth",
  "mesh.banner.relaying": "Nessun peer nelle vicinanze · inoltro tramite Nostr",
  "mesh.banner.tor": "Tor attivo · traffico internet instradato",
  "mesh.banner.tor_starting": "Avvio di Tor · connessione in corso",
  "mesh.banner.tor_blocked":
    "Tor non è riuscito a connettersi · la mesh funziona comunque",
  "mesh.banner.gateway": "Gateway internet attivo · inoltro per i peer vicini",
  "mesh.banner.bridge": "Ponte mesh attivo · chat pubblica collegata",
  "mesh.banner.background_limits":
    "{brand} può mettere in pausa la mesh in background",
  "mesh.banner.action.turn_on": "Attiva",
  "mesh.banner.action.allow": "Consenti",
  "mesh.banner.action.resume": "Riprendi",
  "mesh.banner.action.fix": "Risolvi",
  "mesh.banner.hint.resume": "Riavvia la mesh",
  "mesh.banner.hint.enable_bluetooth":
    "Chiede ad Android di attivare il Bluetooth",
  "mesh.banner.hint.app_settings":
    "Apre i permessi di Airhop nelle impostazioni di sistema",
  "mesh.banner.hint.battery_settings":
    "Apre le impostazioni di attività in background di questo telefono",
  "mesh.banner.hint.tor_settings": "Apre le impostazioni Tor di Airhop",
  "mesh.banner.hint.enable_location":
    "Chiede l’accesso alla posizione, o spiega come consentirlo nelle impostazioni",
  "mesh.banner.dismiss": "Ignora: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Nasconde questo avviso per sempre",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Ricerca di peer nelle vicinanze…",
  "mesh.radar.starting": "Avvio della mesh…",
  "mesh.radar.no_bluetooth": "Questo dispositivo non ha il Bluetooth",
  "mesh.radar.bluetooth_off": "Bluetooth disattivato · nessuna scansione",
  "mesh.radar.permission_needed": "Serve il permesso Bluetooth",
  "mesh.radar.blocked": "Bluetooth bloccato",
  "mesh.radar.hint_rings":
    "Gli anelli indicano la potenza del segnale BLE, non la distanza",
  "mesh.radar.hint_checking": "Controllo del Bluetooth e dei permessi",
  "mesh.radar.hint_internet": "I messaggi continuano a viaggiare su internet",
  "mesh.radar.hint_turn_on": "Attiva il Bluetooth per trovare i peer",
  "mesh.radar.hint_allow": "Consenti il Bluetooth per trovare i peer",
  "mesh.radar.hint_allow_settings":
    "Consenti il Bluetooth nelle impostazioni per trovare i peer",
  "mesh.radar.signal_strong": "Forte",
  "mesh.radar.signal_medium": "Medio",
  "mesh.radar.signal_weak": "Debole",
  "mesh.radar.you_center": "Tu, al centro della mesh",
  "mesh.radar.sonar_hint":
    "Riproduce una spazzata sonar. La scansione è già continua.",
  "mesh.radar.paused": "Mesh in pausa · sei assente",
  "mesh.radar.ring_hint":
    "La posizione dell’anello riflette la potenza del segnale, non la distanza",
  "mesh.radar.set_online":
    "Imposta il tuo stato su Online nel profilo per trovare i peer",
  "mesh.radar.peer_in_range": "{name}, nel raggio",
  "mesh.radar.peer_recent": "{name}, visto di recente",
  "mesh.radar.relay_in_range": "{name}, nodo relay, nel raggio",
  "mesh.radar.relay_recent": "{name}, nodo relay, visto di recente",
  "mesh.radar.peer_hint": "Apre le opzioni per scrivere o pagare questo peer",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Nessun peer nelle vicinanze",
  "mesh.peer.none_desc":
    "Qui compaiono gli altri dispositivi con Airhop o bitchat che si trovano nel raggio del Bluetooth.",
  "mesh.peer.id_copied": "ID peer copiato",
  "mesh.peer.copy_id": "Copia l’ID peer",
  "mesh.peer.their_name": "Si fa chiamare {name}",
  "mesh.peer.in_range": "Nel raggio",
  "mesh.peer.relay": "Nodo relay",
  "mesh.peer.relay_body":
    "Una radio che qualcuno ha lasciato accesa per allargare la mesh. Trasporta messaggi che non può leggere. Qui non c’è nessuno a cui scrivere.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, nodo relay",
  "mesh.peer.send_dm": "Invia un messaggio diretto",
  "mesh.peer.message": "Messaggio",
  "mesh.peer.send_sats": "Invia ecash",
  "mesh.peer.view_peer_online": "Vedi il peer {name}, online",
  "mesh.peer.view_relay_online": "Vedi il peer {name}, online, nodo relay",
  "mesh.peer.last_seen_at": "Visto l’ultima volta {ago}",
  "mesh.peer.direct": "Connessione diretta",
  "mesh.peer.check_distance": "Controlla la distanza",
  "mesh.peer.checking": "Controllo in corso",
  "mesh.peer.no_reply": "Nessuna risposta",
  "mesh.peer.no_reply_hint":
    "Potrebbero essersi spostati, o la loro app potrebbe non rispondere",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Regione",
  "mesh.level.province": "Provincia",
  "mesh.level.city": "Città",
  "mesh.level.neighborhood": "Quartiere",
  "mesh.level.block": "Isolato",
  "mesh.level.building": "Edificio",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Disponibile",
  "wallet.balance.unit_hint": "Alterna tra satoshi e bitcoin",
  "wallet.balance.a11y": "Saldo {value} {unit}",
  "wallet.balance.locked":
    "L’archivio del portafoglio è bloccato. Il tuo ecash è conservato in un file cifrato la cui chiave sta nel portachiavi del dispositivo, e non è stato possibile aprirlo. Sblocca il dispositivo e riapri Airhop.",
  "wallet.balance.tor_blocked":
    "Tor è attivo, quindi le richieste al mint sono bloccate: uscirebbero sulla rete in chiaro e collegherebbero il tuo IP al tuo ecash. Inviare e ricevere sulla mesh continua a funzionare. Per raggiungere comunque i mint, attiva {setting} nelle Impostazioni.",
  "wallet.balance.offline":
    "Offline. Puoi comunque pagare le persone vicine e inviare token.",
  "wallet.balance.internet_off":
    "Internet è disattivato, quindi il portafoglio funziona solo nelle vicinanze. Attiva {setting} nelle Impostazioni per raggiungere i mint.",
  "wallet.balance.unconfirmed_note":
    "{amount} non ancora confermati con il mint",
  "wallet.balance.reserved_note": "{amount} riservati per un invio in corso",
  "wallet.balance.other_mint_note": "{amount} su un conto presso un altro mint",
  "wallet.balance.test_mint_note":
    "Include denaro finto di un mint di prova. Non è bitcoin e non si può incassare.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Invia un token ecash, non disponibile con saldo a zero",
  "wallet.action.scan": "Scansiona",
  "wallet.action.scan_a11y": "Scansiona un token, una fattura o un npub",
  "wallet.choose.paste": "Incolla un token",
  "wallet.choose.paste_desc": "Funziona offline",
  "wallet.choose.scan": "Scansiona un codice QR",
  "wallet.choose.scan_desc": "Un token Cashu da qualsiasi portafoglio",
  "wallet.choose.topup": "Ricarica tramite Lightning",
  "wallet.choose.topup_desc":
    "Paga una fattura da qualsiasi portafoglio Lightning",
  "wallet.choose.token": "Crea un token",
  "wallet.choose.token_desc":
    "Condividilo o mostra un codice QR, anche offline",
  "wallet.choose.zap": "Invia uno zap a un contatto Nostr",
  "wallet.choose.zap_desc": "Al suo npub, via internet",
  "wallet.choose.invoice": "Paga una fattura Lightning",
  "wallet.choose.invoice_desc": "Preleva verso qualsiasi portafoglio Lightning",
  "wallet.choose.tor_paused": "In pausa finché Tor è attivo",
  "wallet.choose.offline": "Serve internet",
  "wallet.choose.internet_off": "Internet disattivato",
  "wallet.choose.needs_mint": "Aggiungi prima un mint",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Non è stato possibile costruire il token",
  "wallet.send.unverified_note":
    "Parte di questo pagamento è ecash che il mint non ha ancora confermato.",
  "wallet.send.title": "Invia ecash",
  "wallet.send.amount_in": "Importo in {unit}",
  "wallet.send.body":
    "Costruito offline dall’ecash che possiedi già. Nulla lascia il tuo saldo in via definitiva finché non confermi che il token è arrivato.",
  "wallet.send.fee_note":
    "{spend} {unit} lasciano il tuo saldo; i {fee} in più coprono la commissione del mint che altrimenti pagherebbe il destinatario",
  "wallet.send.qr_too_big":
    "Questo token è suddiviso tra troppe monete per entrare in un codice QR. Condividilo o copialo, oppure aggiorna presso il mint per consolidarlo.",
  "wallet.send.bearer_note":
    "Chi possiede questa stringa possiede il denaro. Le monete sono riservate, non spese: se non arriva a nessuno puoi riprendertele in Attività.",
  "wallet.send.qr_too_big_short":
    "Questo token è suddiviso tra troppe monete per entrare in un codice QR. Condividilo o copialo.",
  "wallet.send.scan_note":
    "Fallo scansionare dal suo portafoglio. Resta recuperabile finché non lo segni come ricevuto.",
  "wallet.send.mesh_note":
    "Il token parte come messaggio diretto cifrato sulla mesh. Non serve internet.",
  "wallet.send.no_peers_note":
    "Apri la scheda Mesh per trovare i dispositivi vicini, oppure condividi il token in un altro modo.",
  "wallet.send.send_to": "Invia a {name}",
  "wallet.send.memo": "Nota (facoltativa, viaggia con il token)",
  "wallet.send.building": "Costruzione…",
  "wallet.send.build": "Costruisci il token",
  "wallet.send.inexact_body":
    "Le tue monete non possono comporre esattamente {amount} {unit} offline. Il token più piccolo che puoi costruire è di {spend} {unit}, e offline non esiste il resto: i {extra} {unit} in più vanno al destinatario.\n\nAggiornare presso il mint quando sei online dividerebbe le tue monete in tagli che danno la cifra esatta.",
  "wallet.send.send_amount": "Invia {amount}",
  "wallet.send.sent_to": "{amount} {unit} inviati a {name}",
  "wallet.send.sent_to_body":
    "{route} Resta recuperabile in Attività finché non confermi che l’hanno ricevuto, o finché il mint non ci dice che il token è stato riscosso.",
  "wallet.send.copy_token": "Copia il token",
  "wallet.send.share_token": "Condividi il token",
  "wallet.send.open_in_wallet": "Apri questo token in un altro portafoglio",
  "wallet.send.open_in_wallet_short": "Apri nel portafoglio",
  "wallet.send.to_peer": "Invia il token a un peer vicino",
  "wallet.send.to_peer_short": "Invia a un peer",
  "wallet.send.mark_delivered": "Segna come ricevuto",
  "wallet.send.they_got_it": "L’hanno ricevuto",
  "wallet.send.keep_pending": "Lascia questo invio in sospeso",
  "wallet.send.decide_later": "Decidi più tardi",
  "wallet.send.no_peers": "Nessun peer nel raggio",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Questo è il tuo stesso pagamento",
  "wallet.receive.own_payment_body":
    "Queste monete sono ancora riservate per un invio che non hai chiuso, quindi non c’è nulla da riscuotere. Usa Recupera su quel pagamento per riportarle direttamente nel tuo saldo.",
  "wallet.receive.already_have": "È già nel tuo portafoglio",
  "wallet.receive.already_have_body":
    "Tutto il contenuto di questo token è già conservato qui, quindi non è stato aggiunto nulla. I saldi non cambiano.",
  "wallet.receive.claiming": "Ancora in attesa del mint",
  "wallet.receive.claiming_body":
    "Il mint non ha ancora confermato una riscossione precedente di questo token, quindi non è stato inviato nulla di nuovo. Il portafoglio la sistema da solo. Se il mint non l’ha mai ricevuta, puoi riscuotere di nuovo il token.",
  "wallet.receive.stored_unconfirmed":
    "Token di {mint} conservato, ma non ancora confermato con il mint ({reason}).",
  "wallet.receive.offline": "offline",
  "wallet.receive.redeemed_here":
    "Riscosso presso {mint}. Questo ecash ora è solo tuo: la copia del mittente non funziona più.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "Riscosso presso {mint}. Ora è tuo in modo dimostrabile: la copia di questo token che ha il mittente non funziona più.",
  "wallet.receive.pending_unconfirmed":
    "Token di {mint} conservato, ma il mint non ha ancora confermato che non sia stato speso. La sua firma risulta valida, quindi il token è autentico. Viene confermato automaticamente con il mint appena sei online.",
  "wallet.receive.dleq_ok":
    "La firma del mint risulta valida, quindi il token è autentico.",
  "wallet.receive.dleq_warning":
    "Finché non viene confermato online, il mittente potrebbe in linea di principio averlo speso altrove.",
  "wallet.receive.failed": "Non è stato possibile ricevere",
  "wallet.receive.title": "Ricevi ecash",
  "wallet.receive.body":
    "Incolla un token Cashu. Online viene riscosso subito presso il mint; offline viene conservato e confermato automaticamente con il mint appena torni online.",
  "wallet.receive.scan": "Scansiona un codice QR ecash",
  "wallet.receive.receiving": "Ricezione…",
  "wallet.receive.paste": "Incolla dagli appunti",
  "wallet.receive.trust_mint_body":
    "Aggiungi {mint} solo se ti fidi di chi lo gestisce: un mint custodisce il Bitcoin che garantisce il tuo ecash. Aggiungerlo richiede internet una volta; poi i suoi token si possono ricevere anche offline.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap ricevuto da {from}… e riscosso nel tuo portafoglio.",
  "wallet.zap.title": "Manda uno zap a un’identità Nostr",
  "wallet.zap.not_npub": "non è un npub",
  "wallet.zap.bad_key": "chiave errata",
  "wallet.zap.invalid_pubkey": "Chiave pubblica non valida",
  "wallet.zap.invalid_pubkey_body":
    "Inserisci un npub1… o una chiave pubblica Nostr esadecimale di 64 caratteri.",
  "wallet.zap.sent": "Nutzap inviato",
  "wallet.zap.body":
    "Se pubblicano le informazioni nutzap di NIP-61, l’ecash viene vincolato alla loro chiave così nessun altro può spenderlo, e non può essere ripreso. Altrimenti parte come token recuperabile. Ti diremo quale dei due è successo.",
  "wallet.zap.contact": "Manda uno zap a {name}",
  "wallet.zap.pubkey_placeholder": "npub1… o esadecimale di 64 caratteri",
  "wallet.zap.sending": "Invio…",
  "wallet.nostr.copied_body":
    "Dallo a qualcuno e potrà mandarti uno zap da Airhop o da qualsiasi altro portafoglio Nostr, senza bisogno del Bluetooth.",
  "wallet.nostr.copy_key":
    "Copia la tua chiave Nostr così potranno mandarti zap",
  "wallet.nostr.your_key": "La tua chiave Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Mint aggiunto",
  "wallet.mint.add_failed": "Non è stato possibile aggiungere il mint",
  "wallet.mint.added_named": "{name} aggiunto",
  "wallet.mint.added_body":
    "{mint} emette {units}. Le sue chiavi sono conservate su questo dispositivo, quindi i suoi token si possono verificare anche senza internet.",
  "wallet.mint.remove_plain":
    "Rimuovere {mint} dal tuo portafoglio? Anche le chiavi conservate spariscono, quindi i suoi token non si potranno più verificare offline.",
  "wallet.mint.remove_holdings":
    "{mint} contiene:\n{holdings}\nRimuoverlo elimina tutto questo da questo dispositivo. Prelevalo o invialo prima.",
  "wallet.mint.title": "Mint",
  "wallet.mint.none_desc":
    "Un mint emette e riscatta il tuo ecash. Aggiungine uno per ricaricare tramite Lightning o accettarne i token.",
  "wallet.mint.add": "Aggiungi un mint",
  "wallet.mint.add_body":
    "Un mint custodisce il Bitcoin che garantisce il tuo ecash, quindi scegline uno a cui affideresti il saldo che tieni lì. L’URL viene controllato prima del salvataggio. Se preferisci non fidarti di nessuno, gestiscine uno tuo con Nutshell.",
  "wallet.mint.consolidate_body":
    "Un token può nominare un solo mint, quindi un saldo distribuito su più mint non può pagare una cifra maggiore di quella custodita dal più capiente. Airhop può spostarlo: ogni altro mint paga una fattura Lightning emessa da quello che scegli. Costa una piccola commissione di instradamento e richiede internet.",
  "wallet.mint.add_short": "Aggiungi",
  "wallet.mint.checking": "Controllo…",
  "wallet.mint.remove_with_balance": "Rimuovere un mint con del saldo?",
  "wallet.mint.remove": "Rimuovi il mint",
  "wallet.mint.delete_anyway": "Elimina comunque",
  "wallet.mint.consolidate": "Sposta tutti i saldi su un solo mint",
  "wallet.mint.confirm_with": "Verifica il saldo con {mint}",
  "wallet.mint.available_amount": "{amount} {unit} disponibili",
  "wallet.mint.move_everything_to": "Sposta tutto su {mint}",
  "wallet.mint.consolidate_title": "Sposta su un solo mint",
  "wallet.mint.moving": "Spostamento…",
  "wallet.mint.move": "Sposta",
  "wallet.mint.moved": "Spostato",
  "wallet.mint.moved_body":
    "{amount} {unit} ora si trovano presso {mint}, dopo {fees} {unit} di commissioni di instradamento Lightning.",
  "wallet.mint.nothing_moved": "Non è stato spostato nulla",
  "wallet.mint.move_pending": "In arrivo",
  "wallet.mint.deposit_pending":
    "{amount} {unit} hanno lasciato {mint} e sono in arrivo su {target}. Arrivano appena il trasferimento viene riscosso, e il portafoglio continua a riprovare.",
  "wallet.mint.destination": "· destinazione",
  "wallet.mint.will_move": "· verrà spostato",
  "wallet.mint.issued_by": "Emesso da",
  "wallet.mint.test_badge": "Prova",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Ricarica del portafoglio Airhop",
  "wallet.ln.invoice_failed": "Non è stato possibile creare la fattura",
  "wallet.ln.price_failed": "Non è stato possibile quotare questa fattura",
  "wallet.ln.paid": "Pagata",
  "wallet.ln.deposit_credited":
    "Fattura pagata e {amount} {unit} emessi da {mint}. Questo saldo è confermato: puoi spenderlo offline fin da subito.",
  "wallet.ln.withdrawn":
    "{amount} {unit} pagati tramite Lightning. Il mint ha addebitato {fee} {unit} di commissioni di instradamento.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} pagati tramite Lightning. Il mint ha addebitato {fee} {unit} di commissioni di instradamento e ha restituito {change} {unit} della riserva al tuo saldo.",
  "wallet.ln.payment_failed": "Pagamento non riuscito",
  "wallet.ln.deposit_body":
    "Il mint ti dà una fattura. Pagala da qualsiasi portafoglio Lightning e i sats tornano come ecash che puoi spendere offline.",
  "wallet.ln.pay_invoice_for":
    "Paga questa fattura da {amount} {unit}. Il portafoglio sta attendendo il pagamento ed emetterà il tuo ecash automaticamente.",
  "wallet.ln.expired_body":
    "Questa fattura è scaduta. Se l’hai già pagata, il saldo viene accreditato automaticamente.",
  "wallet.ln.waiting_expires":
    "In attesa del pagamento · scade tra {countdown}",
  "wallet.ln.withdraw_body":
    "Incolla una fattura bolt11 e il mint la paga con il tuo ecash. Prima ti viene indicata la riserva di instradamento; tutto ciò che l’instradamento non usa torna nel tuo saldo.",
  "wallet.ln.up_to": "fino a {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Paga {amount} {unit}",
  "wallet.ln.deposit_title": "Ricarica tramite Lightning",
  "wallet.ln.amount_placeholder": "Importo in sats",
  "wallet.ln.requesting": "Richiesta…",
  "wallet.ln.get_invoice": "Ottieni una fattura",
  "wallet.ln.copy_invoice": "Copia la fattura",
  "wallet.ln.open_wallet": "Apri in un portafoglio Lightning",
  "wallet.ln.open_wallet_short": "Apri nel portafoglio",
  "wallet.ln.waiting": "In attesa del pagamento…",
  "wallet.ln.new_invoice": "Crea una nuova fattura",
  "wallet.ln.new_invoice_short": "Nuova fattura",
  "wallet.ln.withdraw_title": "Preleva su Lightning",
  "wallet.ln.scan_invoice": "Scansiona il codice QR di una fattura Lightning",
  "wallet.ln.paid_from": "Pagato da",
  "wallet.ln.invoice": "Fattura",
  "wallet.ln.routing_reserve": "Riserva di instradamento",
  "wallet.ln.reserved": "Riservato dal saldo",
  "wallet.ln.paying": "Pagamento…",
  "wallet.ln.get_quote": "Ottieni un preventivo",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Non è stato possibile configurare il backup",
  "wallet.backup.on": "Backup attivo",
  "wallet.backup.on_body":
    "Il tuo saldo ora può essere ricostruito da quelle dodici parole.\n\nTutto ciò che ti è stato dato da qualcun altro resta fuori dalla frase finché non aggiorni presso il mint, e il ripristino richiede il tuo elenco di mint, quindi annotalo accanto alle parole.",
  "wallet.backup.no_phrase": "Nessuna frase conservata",
  "wallet.backup.no_phrase_body":
    "Non è stato possibile leggere la frase di recupero dal portachiavi del dispositivo. Sbloccalo e riprova.",
  "wallet.backup.replace_title": "Sostituire la tua frase attuale?",
  "wallet.backup.replace_body":
    "Hai già una frase di recupero. Ripristinarne un’altra la sostituisce. Le monete già coperte dalla vecchia frase restano spendibili su questo dispositivo, ma smettono di essere ripristinabili, quindi assicurati di aver annotato le vecchie parole prima di continuare.",
  "wallet.backup.replace": "Sostituisci",
  "wallet.backup.replace_unseen_body":
    "Questo portafoglio ha già una frase di recupero, creata per te alla configurazione, e le tue monete sono state create con essa. Ripristinare una frase diversa la sostituisce per sempre. Le monete restano spendibili su questo dispositivo e passano sotto la nuova frase al prossimo aggiornamento di ciascun mint.",
  "wallet.backup.invalid_phrase": "Quella frase non è valida",
  "wallet.backup.invalid_phrase_body":
    "La frase ha un codice di controllo incorporato e questa non lo supera. Cerca una parola scritta male, mancante o scambiata.",
  "wallet.backup.not_bip39":
    "Queste non sono parole BIP-39: {words}. Controlla l’ortografia.",
  "wallet.backup.add_mint_first": "Aggiungi prima un mint",
  "wallet.backup.add_mint_first_body":
    "Il ripristino funziona chiedendo a un mint quali monete ha firmato per te, quindi deve sapere a quale rivolgersi. Aggiungi i mint che usavi, poi ripristina.",
  "wallet.backup.restore_failed": "Ripristino non riuscito",
  "wallet.backup.phrase": "Frase di recupero",
  "wallet.backup.auth_prompt":
    "Conferma che sei tu per mostrare la tua frase di recupero",
  "wallet.backup.state_unconfirmed": "Backup attivo ma non confermato",
  "wallet.backup.state_off": "Backup disattivato",
  "wallet.backup.badge_on": "Attivo",
  "wallet.backup.badge_unconfirmed": "Non confermato",
  "wallet.backup.badge_off": "Disattivo",
  "wallet.backup.view": "Vedi la frase di recupero",
  "wallet.backup.setup": "Configura una frase di recupero",
  "wallet.backup.view_short": "Vedi la frase",
  "wallet.backup.setup_short": "Configura",
  "wallet.backup.restore": "Ripristina un portafoglio da una frase di recupero",
  "wallet.backup.restore_short": "Ripristina",
  "wallet.backup.setup_title": "Configura una frase di recupero",
  "wallet.backup.on_body_short":
    "Il tuo saldo può essere ricostruito su un nuovo dispositivo dalle tue dodici parole.",
  "wallet.backup.unconfirmed_body":
    "Non hai mai confermato di averne una copia scritta. In questo momento le parole esistono solo su questo telefono, che è proprio la cosa a cui un backup dovrebbe sopravvivere. Guarda la frase e annotala.",
  "wallet.backup.not_covered":
    "{amount} non sono ancora coperti. Le monete che ti sono state date portano i segreti di chi te le ha inviate, quindi rientrano sotto la tua frase solo una volta scambiate. Aggiorna un mint per metterle al sicuro.",
  "wallet.backup.off_body":
    "Il tuo ecash esiste solo su questo telefono. Se lo perdi, nessuno può recuperare il denaro, tu compreso. Una frase di recupero è fatta di dodici parole che possono ricostruire il tuo saldo ovunque.",
  "wallet.backup.about_to_see":
    "Stai per vedere dodici parole. Sono il denaro.",
  "wallet.backup.exact_order":
    "Dodici parole, esattamente in quest’ordine. Chi le ha, ha il tuo saldo.",
  "wallet.backup.verify_body":
    "Una frase che nessuno ha annotato è peggio di nessuna frase, perché sembra una rete di sicurezza che non c’è. Due parole per confermare.",
  "wallet.backup.verify_mismatch":
    "Non corrisponde. Controlla la tua copia scritta.",
  "wallet.backup.restore_body":
    "Inserisci le dodici parole. Airhop ricava di nuovo le tue monete e chiede a ogni mint quali ha firmato, così il saldo torna dai registri che il mint conserva.",
  "wallet.backup.warn_secret":
    "Chiunque le legga può prendersi il tuo saldo. Non farne screenshot e non conservarle su questo telefono.",
  "wallet.backup.warn_paper":
    "Scrivile su carta e tienile al sicuro. Airhop non può mostrartele di nuovo se il telefono sparisce.",
  "wallet.backup.warn_scope":
    "Ricostruiscono solo il tuo ecash. Identità, chat e contatti non sono coperti.",
  "wallet.backup.warn_mints":
    "Il ripristino deve chiedere a un mint quali monete ha firmato, quindi annota il tuo elenco di mint accanto alle parole.",
  "wallet.backup.preparing": "Preparazione…",
  "wallet.backup.show_phrase": "Mostra la mia frase",
  "wallet.backup.your_phrase": "La tua frase di recupero",
  "wallet.backup.write_down": "Annota queste parole",
  "wallet.backup.copy_phrase": "Copia la frase di recupero negli appunti",
  "wallet.backup.copy_clipboard": "Copia negli appunti",
  "wallet.backup.written_down": "Le ho annotate",
  "wallet.backup.check_copy": "Controlla la tua copia",
  "wallet.backup.confirm": "Conferma",
  "wallet.backup.restore_title": "Ripristina da una frase",
  "wallet.backup.phrase_placeholder": "dodici parole separate da spazi",
  "wallet.backup.no_mints_yet":
    "Non hai ancora aggiunto alcun mint. Il ripristino deve rivolgersi a un mint preciso, quindi aggiungi prima quelli che usavi.",
  "wallet.backup.scanning": "Scansione…",
  "wallet.backup.restore_progress": "{mint} · keyset {step} di {total}",
  "wallet.backup.will_scan":
    "Verranno esaminati: {mints}. A un mint che non hai aggiunto non viene mai chiesto nulla, quindi il saldo lì resta invisibile.",
  "wallet.backup.word_n": "Parola {position}",
  "wallet.backup.unreachable_mints":
    "Non è stato possibile raggiungere: {mints}. Il saldo eventualmente presente lì esiste ancora. Riprova con una connessione migliore.",
  "wallet.backup.nothing_recovered":
    "Non è stato recuperato nulla dai mint esaminati.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Segnare come ricevuto?",
  "wallet.delivered.body":
    "Questo rilascia {amount} {unit} in via definitiva. Se in realtà non è mai arrivato, non potrai recuperarlo.",
  "wallet.delivered.body_generic":
    "Questo rilascia in via definitiva l’importo riservato. Se in realtà non è mai arrivato, non potrai recuperarlo.",
  "wallet.delivered.cancel": "Non ancora",
  "wallet.delivered.confirm": "L’hanno ricevuto",
  "wallet.reclaim.title": "Recuperare questo token?",
  "wallet.reclaim.body":
    "I {amount} {unit} tornano nel tuo saldo, e il token che hai consegnato smette di funzionare non appena il mint è raggiungibile. Se lo riscuotono prima, resta loro.",
  "wallet.reclaim.keep": "Lascia in sospeso",
  "wallet.reclaim.confirm": "Recupera",
  "wallet.reclaim.claimed_title": "L’hanno già riscosso",
  "wallet.reclaim.claimed_body":
    "Il mint dice che questo token è già stato riscosso, quindi i {amount} {unit} sono arrivati a loro e al tuo saldo non è tornato nulla.",
  "wallet.copied.token_body":
    "Il token è nei tuoi appunti. Resta riservato qui finché non lo segni come ricevuto, quindi puoi incollarlo di nuovo se il primo tentativo fallisce.",
  "wallet.copied.refused_token_body":
    "Il token è nei tuoi appunti. Questo portafoglio non lo conta più, quindi puoi restituirlo a chi te l’ha inviato.",
  "wallet.copied.phrase_body":
    "Incollala in un gestore di password, poi svuota gli appunti. Altre app possono leggerli, e in alcune configurazioni si sincronizzano con i tuoi altri dispositivi.",
  "wallet.refresh.failed": "Aggiornamento non riuscito",
  "wallet.refresh.partly": "Aggiornato in parte",
  "wallet.refresh.done": "Aggiornato",
  "wallet.refresh.unreachable":
    "Non è stato possibile raggiungere {mints}. Tutto il resto è aggiornato.",
  "wallet.refresh.swapped":
    "{amount} {unit} confermati e scambiati con ecash nuovo.",
  "wallet.refresh.secured":
    "{amount} {unit} ora sono coperti dalla tua frase di recupero.",
  "wallet.refresh.refused":
    "{amount} {unit} sono stati rifiutati dal mint e tolti dal tuo saldo. Il token resta in Attività.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} sono ancora in attesa del mint e verranno confermati più tardi.",
  "wallet.refresh.all_confirmed":
    "Tutto quello che c’è qui era già confermato con il mint.",
  "wallet.pending.reserved_desc":
    "Costruito e riservato, consegna non confermata. Le monete sono tenute fuori dal tuo saldo così non possono essere spese due volte.",
  "wallet.pending.locked_desc":
    "Già vincolato alla chiave del destinatario, quindi solo lui può spenderlo. Semplicemente non gli è ancora arrivato. Condividi il token per concludere.",
  "wallet.pending.show_qr": "Mostra questo token come codice QR",
  "wallet.pending.copy_again": "Copia di nuovo il token",
  "wallet.pending.share_again": "Condividi di nuovo il token",
  "wallet.pending.mark_delivered": "Segna come ricevuto",
  "wallet.pending.delivered": "Ricevuto",
  "wallet.pending.reclaim_into": "Recupera questo token nel tuo saldo",
  "wallet.activity.title": "Attività",
  "wallet.activity.none": "Ancora nulla",
  "wallet.activity.none_hint":
    "Non conosci l’ecash? Tocca {help} qui sopra per vedere come funziona.",
  "wallet.activity.show_fewer": "Mostra meno pagamenti",
  "wallet.activity.show_less": "Mostra meno",
  "wallet.activity.received_unconfirmed": "Ricevuto, non confermato",
  "wallet.activity.received": "Ricevuto",
  "wallet.activity.receive_failed": "Ricezione non riuscita",
  "wallet.activity.reclaimed": "Recuperato",
  "wallet.activity.send_failed": "Invio non riuscito",
  "wallet.activity.sent": "Inviato",
  "wallet.activity.status_pending": "in sospeso",
  "wallet.activity.status_failed": "non riuscito",
  "wallet.activity.status_reclaimed": "recuperato",
  "wallet.activity.status_expired": "scaduto",
  "wallet.activity.ln_deposit": "Ricarica Lightning",
  "wallet.activity.ln_withdrawal": "Prelievo Lightning",
  "wallet.activity.nutzap_received": "Nutzap ricevuto",
  "wallet.activity.nutzap_claiming": "Nutzap, riscossione in corso",
  "wallet.activity.spent_removed": "Monete spese rimosse",
  "wallet.activity.refreshed": "Verificato con il mint",
  "wallet.activity.refreshing": "Verifica con il mint in corso",
  "wallet.activity.copy_refused": "Copia il token rifiutato",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh offline",
  "wallet.mesh_offline_body":
    "Il servizio mesh non è in funzione, quindi non c’è a chi consegnare il token. Resta riservato in Attività.",
  "wallet.xfer.route_mesh":
    "Consegnato direttamente al loro dispositivo sulla mesh.",
  "wallet.xfer.route_nostr":
    "Erano fuori dal raggio del Bluetooth, quindi è passato da internet.",
  "wallet.xfer.route_courier":
    "Al momento non c’è un percorso fino a loro. Verrà trasportato da altri dispositivi e consegnato quando uno di essi li raggiungerà.",
  "wallet.xfer.route_queued":
    "Non sono ancora raggiungibili. È in coda e partirà appena lo saranno.",
  "wallet.xfer.route_too_large_airhop":
    "Troppo grande per passare da internet o essere trasportato da altri dispositivi. Partirà via Bluetooth quando torneranno nel raggio, oppure condividi il token da Attività per pagarli subito.",
  "wallet.xfer.route_too_large":
    "Troppo grande per qualsiasi percorso fino a loro: un token di queste dimensioni raggiunge solo un telefono con Airhop, via Bluetooth. Condividilo da Attività per pagarli.",
  "wallet.xfer.mesh_offline_body":
    "Il servizio mesh non è in funzione, quindi non c’è modo di consegnare il token. Non è stato detratto nulla.",
  "wallet.xfer.could_not_send": "Non è stato possibile inviare",
  "wallet.xfer.inexact_body":
    "Le tue monete non possono comporre esattamente {amount} {unit} offline. Il token più piccolo che puoi costruire è di {spend} {unit}, e i {extra} {unit} in più vanno a loro senza alcun modo di riaverli.\n\nAggiornare presso il mint quando sei online divide le tue monete in tagli che danno la cifra esatta.",
  "wallet.xfer.send_amount": "Invia {amount}",
  "wallet.xfer.mesh_offline": "Mesh offline",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Vincolato alla loro chiave e pubblicato su Nostr. È loro, che siano online o meno.",
  "wallet.pay.rail_nutzap_dm":
    "Vincolato alla loro chiave. Il relay non l’ha accettato, quindi è arrivato loro come messaggio.",
  "wallet.pay.rail_nutzap_undelivered":
    "Vincolato alla loro chiave, ma finora nulla è riuscito a trasportarlo. È in coda e il token è in Attività.",
  "wallet.pay.final":
    "I pagamenti vincolati non si possono recuperare: ora solo la loro chiave può spendere queste monete.",
  "wallet.pay.reclaimable":
    "Resta recuperabile da Attività finché non confermi che è arrivato.",
  "wallet.pay.why_no_relay":
    "Inviato così perché non c’era alcuna connessione a un relay.",
  "wallet.pay.why_no_shared_mint":
    "Inviato così perché non hai abbastanza saldo presso nessun mint accettato dal destinatario.",
  "wallet.pay.why_no_nutzap_info":
    "Inviato così perché il destinatario non ha pubblicato le informazioni nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} a {name}",
  "wallet.pay.thread_receipt":
    "Hai inviato {amount} {unit}, vincolati alla loro chiave.",
  "wallet.pay.title": "Invia ecash",
  "wallet.pay.to": "A {name}",
  "wallet.pay.amount": "Importo in sats",
  "wallet.pay.memo": "Nota (facoltativa, pubblica)",
  "wallet.pay.send": "Invia",
  "wallet.pay.sending": "Invio…",
  "wallet.pay.action": "Invia ecash",
  "wallet.pay.confirm_title": "Inviare {amount} {unit} a {name}?",
  "wallet.pay.confirm_final":
    "È vincolato alla chiave del destinatario. Una volta inviato, non si può riprendere.",
  "wallet.pay.confirm_reclaimable":
    "Puoi recuperarlo da Attività finché il destinatario non lo riscuote.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Accesso alla fotocamera",
  "wallet.scan.camera_purpose": "scansionare un codice QR ecash",
  "wallet.scan.photo_label": "Accesso alle foto",
  "wallet.scan.photo_purpose": "leggere un QR ecash da un’immagine",
  "wallet.scan.no_token": "Nessun token ecash trovato in quell’immagine.",
  "wallet.scan.no_invoice":
    "Nessuna fattura Lightning trovata in quell’immagine.",
  "wallet.scan.unreadable": "Non è stato possibile leggere quell’immagine.",
  "wallet.scan.camera_failed":
    "Non è stato possibile avviare la fotocamera. Chiudi le altre app che la usano e riprova.",
  "wallet.scan.close": "Chiudi lo scanner",
  "wallet.scan.on_device":
    "Viene letto su questo dispositivo; nulla viene inviato da nessuna parte.",
  "wallet.scan.aim_token": "Inquadra un codice QR ecash.",
  "wallet.scan.aim_invoice": "Inquadra il codice QR di una fattura Lightning.",
  "wallet.scan.title_token": "Scansiona ecash",
  "wallet.scan.title_invoice": "Scansiona una fattura",
  "wallet.scan.title_any": "Scansiona un codice QR",
  "wallet.scan.aim_any":
    "Inquadra il codice QR di un token, una fattura o un npub.",
  "wallet.scan.no_any":
    "Nessun token, fattura o npub trovato in quell’immagine.",
  "wallet.scan.not_usable": "Airhop non può usare questo codice QR qui.",
  "wallet.scan.use_camera_a11y": "Scansiona con la fotocamera",
  "wallet.scan.use_camera": "Usa la fotocamera",
  "wallet.scan.pick_image_a11y": "Leggi un codice QR da un’immagine salvata",
  "wallet.scan.pick_image": "Scegli dalle foto",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Che cos’è Cashu?",
  "wallet.explain.intro":
    "Cashu è ecash per Bitcoin. Un token è una stringa che vale denaro per chi la possiede, firmata alla cieca da un mint così che il mint non possa sapere chi ha speso cosa. Nessun account, nessun accesso. Airhop non custodisce mai il tuo denaro: le tue monete stanno su questo telefono e le emettono i mint che scegli.",
  "wallet.explain.send": "Invia",
  "wallet.explain.send_desc":
    "Trasforma un importo in un token che puoi consegnare a un peer vicino via Bluetooth, o condividere come testo. Funziona senza internet. Le monete restano riservate finché non confermi che è arrivato.",
  "wallet.explain.receive": "Ricevi",
  "wallet.explain.receive_desc":
    "Incolla un token per aggiungerlo. Online viene scambiato subito presso il mint, il che lo rende tuo in modo dimostrabile. Offline viene conservato come non confermato e confermato automaticamente con il mint appena torni online.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Paga un’identità Nostr. Se pubblicano le informazioni nutzap di NIP-61, l’ecash viene vincolato alla loro chiave così solo loro possono spenderlo. Altrimenti si ripiega su un messaggio diretto cifrato. Richiede internet.",
  "wallet.explain.add_mint": "Aggiungi un mint",
  "wallet.explain.add_mint_desc":
    "Salva il mint che emette e riscuote il tuo ecash, e conserva le sue chiavi pubbliche così i suoi token si possono verificare offline. Scegli un mint a cui affideresti il saldo che tieni lì.",
  "wallet.explain.phrase": "Frase di recupero",
  "wallet.explain.phrase_desc":
    "Le tue monete derivano da dodici parole che il portafoglio genera all’inizio, così un telefono nuovo può ricostruire il saldo chiedendo ai tuoi mint quali monete hanno firmato. Finché non le guardi e non le annoti, esistono solo su questo telefono.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Portafoglio bloccato",
  "wallet.err.mint_unreachable": "Mint irraggiungibile",
  "wallet.err.tor_blocked": "Bloccato mentre Tor è attivo",
  "wallet.err.insufficient": "Saldo insufficiente",
  "wallet.err.exact_amount": "Non si può inviare quella cifra esatta",
  "wallet.err.no_mint": "Nessun mint",
  "wallet.err.mint_unsupported": "Il mint non può farlo",
  "wallet.err.mint_refused": "Il mint ha rifiutato",
  "wallet.err.unreadable": "Token illeggibile",
  "wallet.err.rejected": "Token rifiutato",
  "wallet.err.already_spent": "Già speso",
  "wallet.err.change_pending": "Pagato, resto in sospeso",
  "wallet.svc.mint_unreachable": "Non è stato possibile raggiungere il mint.",
  "wallet.svc.mint_http_error":
    "Il mint ha risposto con un errore (HTTP {status}).",
  "wallet.svc.tor_ios": "Su iOS le richieste al mint non passano da Tor.",
  "wallet.svc.tor_ios_body":
    "Su iOS Tor copre solo Nostr, quindi questa richiesta raggiungerebbe il mint sulla rete in chiaro e collegherebbe il tuo IP a questo ecash. Attiva {setting} nelle Impostazioni, oppure disattiva prima Tor. Inviare e ricevere ecash sulla mesh continua a funzionare.",
  "wallet.svc.internet_off":
    "Internet è disattivato, quindi il mint non è raggiungibile.",
  "wallet.svc.internet_off_body":
    "Attiva {setting} nelle Impostazioni. Inviare e ricevere ecash nelle vicinanze funziona comunque.",
  "wallet.svc.keys_uncached":
    "Le chiavi di questo mint non sono conservate su questo dispositivo.",
  "wallet.svc.keys_uncached_body":
    "Apri il portafoglio una volta mentre sei online per scaricarle.",
  "wallet.svc.phrase_invalid": "Quella frase di recupero non è valida.",
  "wallet.svc.phrase_invalid_body":
    "Cerca una parola scritta male o mancante. La frase ha un codice di controllo incorporato, quindi una sola parola sbagliata invalida tutto.",
  "wallet.svc.phrase_unreadable":
    "Non è stato possibile leggere la tua frase di recupero su questo telefono.",
  "wallet.svc.phrase_unreadable_body":
    "Non è stato cambiato nulla e non è stata creata una nuova frase. Riprova quando il telefono è sbloccato. Nel frattempo il tuo ecash funziona comunque.",
  "wallet.svc.need_mint": "Aggiungi prima almeno un mint.",
  "wallet.svc.need_mint_body":
    "Il ripristino funziona chiedendo a un mint quali monete ha firmato per te, quindi deve sapere a quale rivolgersi.",
  "wallet.svc.restored": "Ripristinato dalla frase di recupero",
  "wallet.svc.storage_locked": "L’archivio del portafoglio è bloccato.",
  "wallet.svc.storage_locked_body":
    "Airhop conserva il tuo ecash in un file cifrato la cui chiave sta nel portachiavi del dispositivo. Sbloccalo e riapri l’app.",
  "wallet.svc.bad_url": "Non è un URL valido.",
  "wallet.svc.needs_https": "L’URL di un mint deve iniziare con https://.",
  "wallet.svc.refuse_http": "Rifiutiamo di usare un mint su http in chiaro.",
  "wallet.svc.refuse_http_body":
    "Chiunque si trovi lungo il percorso di rete potrebbe leggere o alterare il tuo ecash. Usa un mint con https://.",
  "wallet.svc.mint_not_saved": "Non è stato possibile salvare il mint.",
  "wallet.svc.unreadable_token": "Non è un token Cashu leggibile.",
  "wallet.svc.unreadable_token_body":
    "I token iniziano con cashuA o cashuB. Controlla che non sia stato troncato durante la copia.",
  "wallet.svc.keyset_unknown": "Questo token usa nuove chiavi del suo mint.",
  "wallet.svc.keyset_unknown_body":
    "Al momento il mint non è raggiungibile per recuperarle. Non si perde nulla: ricevilo di nuovo quando sei online.",
  "wallet.svc.keyset_rotated": "Il mint ha appena cambiato le sue chiavi.",
  "wallet.svc.keyset_rotated_body":
    "Ha rifiutato la richiesta prima che si muovesse qualcosa, quindi il tuo saldo non è cambiato. Riprova tra un minuto.",
  "wallet.svc.wrong_mint":
    "Questo token non è stato firmato dal mint che dichiara.",
  "wallet.svc.wrong_mint_body":
    "La firma di almeno una moneta non corrisponde alle chiavi del mint. Non è stato aggiunto nulla.",
  "wallet.svc.unit_mismatch":
    "Le monete di questo token non sono nella valuta che dichiara.",
  "wallet.svc.unit_mismatch_body":
    "È etichettato come {label}, ma alcune sue monete sono state emesse in {actual}. Chiedi al mittente un nuovo token. Non è stato aggiunto nulla.",
  "wallet.svc.locked_other":
    "Queste monete sono vincolate al portafoglio di qualcun altro.",
  "wallet.svc.locked_other_body":
    "Solo la persona a cui sono vincolate può riscuoterle. Non è stato aggiunto nulla.",
  "wallet.svc.coins_refused":
    "Il mint ha rifiutato queste monete, quindi non vengono più conteggiate. Il token resta qui se vuoi rimandarlo indietro.",
  "wallet.svc.coins_unredeemable":
    "Queste monete non si possono riscuotere presso questo mint, quindi non vengono più conteggiate. Il token resta qui se vuoi rimandarlo indietro.",
  "wallet.svc.reclaim_refused":
    "Il mint non ha voluto riprendere le monete di questo invio, quindi non vengono più conteggiate. Il loro token resta qui da copiare.",
  "wallet.svc.locked_ours_offline":
    "Questo pagamento è vincolato al tuo portafoglio.",
  "wallet.svc.locked_ours_offline_body":
    "Riscuotilo quando sei online. Nel frattempo nessun altro può prenderlo.",
  "wallet.svc.offline_cap":
    "Offline, l’ecash non confermato è limitato a {limit} per mint.",
  "wallet.svc.offline_unchecked": "Questo ecash non si può verificare offline.",
  "wallet.svc.claim_online_body":
    "Riscuoti questo quando sei online e il mint può confermarlo.",
  "wallet.svc.already_spent": "Questo ecash è già stato speso.",
  "wallet.svc.already_spent_body":
    "Chi ha inviato questo token l’ha riscosso prima, oppure ha mandato lo stesso token a qualcun altro.",
  "wallet.svc.amount_positive": "Inserisci un importo maggiore di zero.",
  "wallet.svc.coins_raced":
    "Quelle monete sono appena state usate da un altro pagamento.",
  "wallet.svc.coins_raced_body":
    "Non è stato detratto nulla. Riprova e il portafoglio sceglierà un insieme diverso.",
  "wallet.svc.no_ecash": "Ancora nessun ecash.",
  "wallet.svc.no_ecash_body":
    "Aggiungi un mint e ricarica tramite Lightning, oppure ricevi un token da qualcuno.",
  "wallet.svc.split_across_mints": "Il tuo saldo è distribuito su più mint.",
  "wallet.svc.mint_says_spent":
    "Il mint ha segnalato questo ecash come già speso.",
  "wallet.svc.issue_against_invoice":
    "emettere ecash a fronte di una fattura Lightning",
  "wallet.svc.pay_invoice": "pagare una fattura Lightning",
  "wallet.svc.unknown_deposit": "Ricarica sconosciuta.",
  "wallet.svc.invoice_expired_before":
    "La fattura è scaduta prima di essere pagata.",
  "wallet.svc.invoice_expired": "Quella fattura è scaduta.",
  "wallet.svc.invoice_unpaid": "La fattura non è ancora stata pagata.",
  "wallet.svc.payment_unknown_after":
    "{reason} Stato del pagamento sconosciuto; verrà ricontrollato al prossimo aggiornamento.",
  "wallet.svc.melt_change_pending": "La tua fattura è stata pagata.",
  "wallet.svc.melt_change_pending_body":
    "Il mint non ha ancora restituito la commissione di instradamento non utilizzata. Viene riscossa automaticamente al prossimo aggiornamento e nel frattempo non si perde nulla.",
  "wallet.svc.mint_did_not_pay":
    "Il mint non ha pagato questa fattura. Il tuo saldo è invariato.",
  "wallet.svc.not_an_invoice": "Non è una fattura Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Incolla una fattura bolt11 che inizia con lnbc.",
  "wallet.svc.insufficient_for_invoice":
    "Saldo insufficiente per questa fattura.",
  "wallet.svc.coins_raced_invoice_body":
    "Non è stato detratto nulla e la fattura non è stata pagata. Riprova.",
  "wallet.svc.same_mint": "Scegli un mint di destinazione diverso.",
  "wallet.svc.same_mint_body":
    "Origine e destinazione sono lo stesso mint, quindi non c’è nulla da spostare.",
  "wallet.svc.quote_failed_retried":
    "Preventivo non riuscito, consolidamento ritentato",
  "wallet.svc.amount_unfit_retried":
    "L’importo non rientrava, consolidamento ritentato",
  "wallet.svc.cannot_size":
    "Non è stato possibile dimensionare questo trasferimento.",
  "wallet.svc.insufficient_at_mint": "Saldo insufficiente presso {mint}.",
  "wallet.svc.inexact_title":
    "Le tue monete non possono comporre esattamente {amount} {unit} offline.",
  "wallet.svc.inexact_detail":
    "Il token più piccolo che puoi inviare è di {spend} {unit}. Offline non esiste il resto, quindi i {extra} {unit} in più vanno al destinatario.",
  "wallet.svc.spend_changed":
    "Questo invio ora costerebbe {spend} {unit}, più di quanto hai accettato.",
  "wallet.svc.spend_changed_body":
    "Le tue monete sono cambiate mentre decidevi. Non è stato inviato nulla. Riprova per vedere il nuovo importo.",
  "wallet.svc.no_single_mint":
    "Nessun singolo mint custodisce {amount} {unit}. L’ecash di mint diversi non si può unire in un solo token: consolida prima presso un mint, oppure invia in importi separati.",
  "wallet.svc.have_tried_send":
    "Hai {total} {unit} e hai provato a inviare {amount}.",
  "wallet.svc.invoice_needs":
    "Questa fattura richiede {total} {unit} compresa la riserva di instradamento, e tu hai {balance}.",
  "wallet.svc.nothing_to_move": "{mint} non ha {unit} da spostare.",
  "wallet.svc.consolidate_memo": "Consolidamento da {mint}",
  "wallet.svc.cannot_size_detail":
    "Dopo le commissioni di instradamento Lightning, {from} non può spostare un importo utile verso {to}. Prova invece a spostare un importo più piccolo e preciso.",
  "wallet.svc.mint_cannot": "{mint} non può {action}.",
  "wallet.svc.no_nut": "Il mint non dichiara il supporto per NUT-{nut}.",
  "wallet.svc.unknown_mint": "Quel pagamento nomina un mint che non usi.",
  "wallet.svc.unknown_mint_body":
    "Aggiungilo tu se ti fidi; non viene riscosso nulla da un mint che non hai scelto.",
  "wallet.svc.locked_undelivered":
    "Vincolato alla loro chiave ma non ancora consegnato. Condividi il token di questa transazione per completarla.",
  "wallet.svc.swap_lost":
    "Il mint non ha mai completato questo scambio, quindi non è stato emesso nulla in cambio.",
  "wallet.svc.mint_lost":
    "Il mint ha emesso questa ricarica, ma le sue monete non sono state ricostruite. Il ripristino dalla frase di recupero le recupera.",
  "wallet.svc.swap_unreadable":
    "Questo scambio è stato salvato in un formato che questa versione non può rieseguire.",
  "wallet.svc.lock_in_doubt":
    "Questo pagamento potrebbe essere andato a buon fine oppure no.",
  "wallet.svc.lock_in_doubt_body":
    "Non è stato inviato altro. Le monete restano trattenute finché il mint non conferma l’esito. Se è andato a buon fine, il token vincolato compare in Attività da consegnare. Altrimenti le monete tornano.",
  "wallet.svc.send_spent_by_swap":
    "Queste monete sono state scambiate di nuovo nel tuo portafoglio prima che il token venisse riscosso, quindi non si può più riscuotere. L’importo è nel tuo saldo.",
  "wallet.svc.payment_in_doubt_body":
    "Le monete restano trattenute finché il mint non conferma l’esito, che viene ricontrollato al prossimo aggiornamento. Fino ad allora non pagare di nuovo questa fattura.",
  "wallet.svc.mint_removed":
    "Hai rimosso questo mint, quindi non viene più monitorato.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Verificato tramite QR",
  "contacts.qr.keys_unverified": "Chiavi ricevute, non verificate",
  "contacts.qr.not_verified": "Non ancora verificato",
  "contacts.qr.message": "Messaggio",
  "contacts.qr.add": "Aggiungi contatto",
  "contacts.qr.scan_title": "Scansiona il codice QR",
  "contacts.qr.aim": "Inquadra il loro codice QR con la fotocamera",
  "contacts.qr.add_desc": "Raggiungi qualcuno che non è vicino sulla mesh.",
  "contacts.qr.peer_id_hint":
    "Un ID peer ha 16 caratteri. Un codice contatto inizia con airhop:.",
  "contacts.qr.or_scan": "oppure scansiona il loro QR",
  "contacts.qr.trust_note":
    "Solo un QR che scansioni con la tua fotocamera verifica la loro chiave. Un codice incollato porta le loro chiavi, ma non la prova che venga da loro.",
  "contacts.qr.peer_id": "ID peer o codice contatto",
  "contacts.qr.peer_id_placeholder": "Incolla un ID o un codice contatto",
  "contacts.qr.scan_camera_a11y": "Scansiona il codice QR con la fotocamera",
  "contacts.qr.scan_camera_desc": "Usa la fotocamera",
  "contacts.qr.upload_a11y": "Carica un’immagine QR dalla galleria",
  "contacts.qr.upload": "Carica dalla galleria",
  "contacts.qr.upload_desc": "Scegli un’immagine QR salvata",
  "contacts.qr.scan_a11y": "Aggiungi un contatto scansionando un codice QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Incolla un ID peer di 16 caratteri, un link airhop://peer/… oppure un codice contatto.",
  "contacts.scan.camera_label": "Accesso alla fotocamera",
  "contacts.scan.camera_purpose": "scansionare il codice QR di un contatto",
  "contacts.scan.camera_needed":
    "Serve l’accesso alla fotocamera per scansionare. Puoi comunque aggiungerlo tramite ID peer.",
  "contacts.scan.camera_failed":
    "Non è stato possibile avviare la fotocamera. Chiudi le altre app che la usano e riprova.",
  "contacts.scan.photo_label": "Accesso alle foto",
  "contacts.scan.photo_purpose": "scansionare un codice QR che hai salvato",
  "contacts.scan.photo_needed":
    "Serve l’accesso alle foto per scegliere un’immagine. Puoi comunque aggiungerlo tramite ID peer.",
  "contacts.scan.no_qr":
    "Nessun codice QR di Airhop trovato in quell’immagine.",
  "contacts.scan.unreadable":
    "Non è stato possibile leggere un codice QR da quell’immagine.",
  "contacts.scan.bitchat_expired":
    "Quel codice bitchat è scaduto. Chiedi loro di riaprire il proprio QR.",
  "contacts.scan.tampered":
    "Questo codice QR non è valido: le sue chiavi non superano i controlli. Potrebbe essere stato manomesso.",
  "contacts.scan.key_conflict":
    "Hai già una chiave diversa per questa persona, quindi non è cambiato nulla. Scansiona il suo codice di persona per sostituirla.",
  "contacts.scan.already_added": "È già tra i tuoi contatti",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "In attesa dell’accesso alla fotocamera…",
  "contacts.verify.camera_off": "La fotocamera è disattivata",
  "contacts.verify.open_settings": "Apri le impostazioni",
  "contacts.verify.verified": "Verificato",
  "contacts.verify.different": "Contatto diverso",
  "contacts.verify.scan_again": "Scansiona di nuovo",
  "contacts.verify.failed": "Non è stato possibile verificare",
  "contacts.verify.done": "Fatto",
  "contacts.verify.title": "Verifica {name}",
  "contacts.verify.aim": "Inquadra il loro codice QR con la fotocamera",
  "contacts.verify.camera_off_body":
    "Attiva l’accesso alla fotocamera nelle impostazioni per verificare tramite QR.",
  "contacts.verify.match_body":
    "La chiave di {name} corrisponde. Puoi fidarti di questo contatto.",
  "contacts.verify.different_body":
    "Questo QR appartiene a un’altra persona. Chiedi a {name} di mostrare il proprio codice.",
  "contacts.verify.tampered_body":
    "Questo QR sembra manomesso: le sue chiavi non superano i controlli.",
  "contacts.verify.choose_title": "Come vuoi controllare?",
  "contacts.verify.choose_body":
    "Entrambi confermano che le chiavi su questo telefono appartengono davvero a {name}.",
  "contacts.verify.method_scan": "Scansiona il loro codice",
  "contacts.verify.method_scan_sub": "Sono qui con te",
  "contacts.verify.method_compare": "Confronta un codice",
  "contacts.verify.method_compare_sub":
    "Leggetelo a vicenda durante una chiamata",
  "contacts.verify.no_keys":
    "Non ci sono ancora chiavi per questo contatto. Scrivi loro, oppure scansiona il loro codice quando vi incontrate.",
  "contacts.verify.compare_title": "Leggete questi a vicenda",
  "contacts.verify.compare_body":
    "Leggi il tuo codice a {name}, che lo controllerà sul suo telefono. Poi confronta il codice che ti legge con il suo codice qui. Ognuno segna l’altro come verificato sul proprio telefono. bitchat non mostra queste parole, quindi scansiona il suo codice.",
  "contacts.verify.your_code": "Il tuo codice",
  "contacts.verify.their_code": "Il suo codice",
  "contacts.verify.codes_match": "Il suo codice corrisponde",
  "contacts.verify.codes_differ": "Il suo codice non corrisponde",
  "contacts.verify.codes_differ_body":
    "Le chiavi su questo telefono potrebbero non essere di {name}. Scansiona il suo codice di persona prima di fidarti di questa chat.",
  "contacts.verify.compared_body":
    "Il codice letto da {name} corrisponde, quindi il contatto è verificato su questo telefono. Sul suo telefono, verifica te.",

  // ---- Settings: shared chrome ----
  "settings.back": "Torna indietro",
  "settings.opens_externally": "{label}, si apre fuori dall’app",
  "settings.share_peer_id": "Condividi il tuo ID peer",
  "settings.share_id_short": "Condividi ID",
  "settings.share_app": "Condividi l’app Airhop",
  "settings.share_app_short": "Condividi app",
  "settings.share_app_dialog": "Ottieni Airhop",
  "settings.share_app_unsupported":
    "Non si può condividere questa installazione",
  "settings.share_app_unsupported_body":
    "Questa copia di Airhop è installata in più parti e non può essere condivisa come un unico file. Scarica invece la versione a file singolo da GitHub Releases.",
  "settings.peer_id_sheet.title": "Il tuo ID peer",
  "settings.peer_id_sheet.copy": "Copia l’ID peer",
  "settings.peer_id_sheet.note":
    "Funziona solo quando siete entrambi nel raggio del Bluetooth. Per farti scrivere da ovunque, condividi invece il tuo codice QR.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Cerca nelle impostazioni…",
  "settings.search.a11y": "Cerca nelle impostazioni",
  "settings.search.close": "Chiudi la ricerca",
  "settings.search.clear": "Cancella la ricerca",
  "settings.search.hint":
    "Trova qualsiasi impostazione dal nome, ovunque si trovi.",
  "settings.search.no_results": "Nessuna impostazione per «{query}»",

  // ---- Settings: hub rows ----
  "settings.section.general": "Generali",
  "settings.section.general_desc":
    "Funzioni opzionali, annulla invio, media, ripristino",
  "settings.section.privacy": "Privacy e sicurezza",
  "settings.section.privacy_desc": "Blocco di Airhop, notifiche, peer bloccati",
  "settings.section.network": "Rete e relay",
  "settings.section.network_desc":
    "Ripiego su internet, relay Nostr, compatibilità con bitchat",
  "settings.section.permissions": "Permessi",
  "settings.section.permissions_desc":
    "Bluetooth, posizione, notifiche, fotocamera, microfono",
  "settings.section.storage": "Archiviazione e dati",
  "settings.section.diagnostics": "Diagnostica",

  // ---- Settings: group headings ----
  "settings.group.transports": "Trasporti",
  "settings.group.internet": "Internet",
  "settings.group.nearby": "Vicinanze",
  "settings.group.sync": "Sincronizzazione",
  "settings.group.messages": "Messaggi",
  "settings.group.local": "Locale",
  "settings.group.media": "Media",
  "settings.group.reset": "Ripristino",
  "settings.group.always_on": "Sempre attivo",
  "settings.group.notifications": "Notifiche",
  "settings.group.lock": "Blocco app",
  "settings.group.blocked": "Bloccati",
  "settings.group.theme": "Tema",
  "settings.group.font": "Carattere",
  "settings.group.language": "Lingua",
  "settings.section.diagnostics_desc":
    "Stato della connessione e dispositivi vicini",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Collegamenti Bluetooth",
  "settings.diag.ble_links_desc":
    "Dispositivi a cui questo telefono è connesso direttamente",
  "settings.diag.lan": "Rete locale",
  "settings.diag.lan_desc": "Telefoni sulla stessa rete Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Da telefono a telefono senza router",
  "settings.diag.wifi_active": "In funzione",
  "settings.diag.wifi_unsupported": "Non supportato su questo dispositivo",
  "settings.diag.wifi_permission": "Bloccato da un permesso",
  "settings.diag.wifi_unavailable": "Non disponibile al momento",
  "settings.diag.wifi_unpaired": "Nessun abbinamento",
  "settings.diag.wifi_unknown": "In attesa della radio",
  "settings.diag.relays": "Relay Nostr",
  "settings.diag.relays_desc":
    "Usati per i canali di posizione e la portata via internet",
  "settings.diag.connected": "Connesso",
  "settings.diag.disconnected": "Non connesso",
  "settings.diag.peer_direct": "Collegamento diretto",
  "settings.diag.peer_relayed": "Sentito tramite un altro dispositivo",
  "settings.diag.peer_relay_direct": "Nodo relay · Collegamento diretto",
  "settings.diag.peer_relay_relayed":
    "Nodo relay · Sentito tramite un altro dispositivo",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Nessuna lettura del segnale",
  "settings.diag.no_peers": "Nessuno nel raggio",
  "settings.diag.gcs_size": "Dimensione del filtro",
  "settings.diag.gcs_size_desc":
    "Il filtro di sincronizzazione più grande trasmesso",
  "settings.diag.fpr": "Tasso di falsi positivi",
  "settings.diag.fpr_desc":
    "Con quale frequenza il filtro dichiara un pacchetto che non abbiamo",
  "settings.diag.footnote":
    "Qui non si può cambiare nulla. Questi valori sono fissi perché Airhop resti compatibile con bitchat.",
  "settings.diag.share": "Condividi diagnostica",
  "settings.diag.share_desc":
    "Stato di trasporti e impostazioni per una segnalazione. Mai messaggi, nomi o chiavi.",
  "settings.diag.share_fallback":
    "Impossibile aprire la condivisione. Rapporto copiato al suo posto.",
  "settings.section.storage_desc": "Utilizzo e cache",
  "settings.section.appearance": "Aspetto",
  "settings.section.appearance_desc": "Tema, carattere e lingua",
  "settings.section.help": "Aiuto e riscontri",
  "settings.section.help_desc":
    "Scrivici, segnala un problema o leggi le domande frequenti",
  "settings.section.support": "Sostegno",
  "settings.section.support_desc": "Aiuta a mantenere attivo lo sviluppo",
  "settings.section.about": "Informazioni",
  "settings.section.about_desc":
    "Versione, registro delle modifiche e sorgente",

  // ---- Settings: general ----
  "settings.general.undo": "Annulla invio",
  "settings.general.undo_a11y": "Annulla invio: {value}",
  "settings.general.quality_a11y":
    "Imposta la qualità di caricamento su {value}",
  "settings.general.undo_desc":
    "Trattiene per un attimo il messaggio inviato così puoi ritirarlo prima che parta",
  "settings.general.undo_off_desc":
    "Invia subito, senza possibilità di annullare",
  "settings.general.undo_2": "2 secondi",
  "settings.general.undo_2_desc": "Un attimo per ritirarlo",
  "settings.general.undo_10": "10 secondi",
  "settings.general.undo_10_desc": "La finestra più lunga",
  "settings.general.quality": "Qualità di caricamento",
  "settings.general.quality_desc":
    "Vale per le foto inviate dalla fotocamera o dalla galleria. In ogni caso ogni foto viene adattata alla mesh.",
  "settings.general.quality_low": "Bassa",
  "settings.general.quality_low_desc": "Foto più piccole, invio più rapido",
  "settings.general.quality_medium": "Media",
  "settings.general.quality_medium_desc": "Equilibrio tra dettaglio e velocità",
  "settings.general.quality_high": "Alta",
  "settings.general.quality_high_desc": "Conserva il massimo dettaglio",
  "settings.general.show_media": "Mostra i media automaticamente",
  "settings.general.show_media_desc":
    "Le foto e i video compaiono nella chat, oppure restano dietro un tocco",
  "settings.general.spam_filter": "Filtro antispam",
  "settings.general.spam_filter_desc":
    "Nasconde i messaggi pubblici di chi scrive troppo in fretta, si ripete o inonda di link. I messaggi privati non vengono mai filtrati.",
  "settings.general.reset": "Ripristina le impostazioni",
  "settings.general.media_retention": "Conserva i media per",
  "settings.general.media_retention_desc":
    "Foto, video, note vocali e file vengono eliminati dopo il tempo scelto",
  "settings.general.media_retention_sheet":
    "Scegli per quanto tempo i media restano su questo dispositivo. I media eliminati non si possono recuperare.",
  "settings.general.retention_7_desc":
    "Lascia meno tracce di tutti. È la scelta migliore se il rischio è il telefono stesso.",
  "settings.general.retention_14_desc":
    "Una via di mezzo per una o due settimane lontano dal segnale.",
  "settings.general.retention_30_desc":
    "Mantiene le conversazioni leggibili più a lungo e occupa più spazio.",
  "settings.general.message_retention": "Messaggi effimeri",
  "settings.general.message_retention_default":
    "Timer predefinito per le nuove chat",
  "settings.general.message_retention_default_desc":
    "Per i nuovi messaggi diretti, e per stanze, canali e gruppi su questo telefono",
  "settings.general.message_retention_default_sheet":
    "I nuovi messaggi diretti partono con questo timer, e ciascuno dei due può cambiarlo nella chat. Stanze, canali e gruppi lo seguono solo su questo telefono, contando dall’arrivo di ogni messaggio. Gli screenshot non si possono impedire, e i pagamenti ricevuti in un messaggio diretto restano finché non li riscuoti.",
  "settings.general.message_retention_off_desc":
    "I messaggi restano finché non svuoti la chat o la abbandoni",
  "settings.general.message_retention_1_desc":
    "Lascia meno tracce, se il rischio è il telefono stesso",
  "settings.general.message_retention_7_desc":
    "Una settimana per recuperare, poi spariscono",
  "settings.general.message_retention_30_desc":
    "Mantiene le conversazioni leggibili più a lungo",
  "settings.general.message_retention_confirm_title":
    "Eliminare i messaggi più vecchi?",
  "settings.general.message_retention_confirm_1":
    "I messaggi più vecchi di 1 giorno in stanze, canali, gruppi e chat avviate da un canale di posizione verranno eliminati ora da questo telefono, insieme ai loro media. Gli altri messaggi diretti mantengono i propri timer. Non si può annullare.",
  "settings.general.message_retention_confirm_7":
    "I messaggi più vecchi di 7 giorni in stanze, canali, gruppi e chat avviate da un canale di posizione verranno eliminati ora da questo telefono, insieme ai loro media. Gli altri messaggi diretti mantengono i propri timer. Non si può annullare.",
  "settings.general.message_retention_confirm_30":
    "I messaggi più vecchi di 30 giorni in stanze, canali, gruppi e chat avviate da un canale di posizione verranno eliminati ora da questo telefono, insieme ai loro media. Gli altri messaggi diretti mantengono i propri timer. Non si può annullare.",
  "settings.general.reset_desc":
    "Riporta le preferenze ai valori predefiniti, lasciando intatti identità, messaggi, contatti e portafoglio",
  "settings.general.reset_title": "Ripristinare le impostazioni?",
  "settings.general.reset_body":
    "Le preferenze tornano ai valori predefiniti, compresi aspetto, lingua, notifiche, annulla invio e connettività (gateway, ponte mesh, relay). Il blocco di Airhop, la durata di conservazione di messaggi e media, l’interruttore di internet, Tor e i suoi bridge e il tuo stato restano come li hai impostati. Identità, messaggi, contatti e portafoglio restano intatti.",
  "settings.general.reset_confirm": "Ripristina",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Forward secrecy",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet è sempre attivo per i messaggi diretti",
  "settings.security.signed_packets": "Pacchetti firmati",
  "settings.security.signed_packets_desc":
    "Ogni pacchetto è firmato con Ed25519",
  "settings.security.hide_previews": "Nascondi le anteprime delle notifiche",
  "settings.security.hide_previews_desc":
    "Tiene mittente e messaggio fuori dalla schermata di blocco, che li mostra senza sbloccare",
  "settings.security.ring_alerts": "Avvisi di squillo",
  "settings.security.ring_alerts_desc":
    "Interruttore principale degli squilli. Disattivarlo rifiuta ogni squillo all’istante, indipendentemente da ciò che hai concesso ai singoli contatti.",
  "settings.security.background_notice": "Notifica in background",
  "settings.security.background_notice_desc":
    "Silenziala o nascondila. Gli avvisi dei messaggi restano attivi.",
  "settings.security.no_blocked": "Nessun peer bloccato",
  "settings.security.no_blocked_desc":
    "I peer bloccati non possono scriverti e non compaiono nella scheda Mesh",
  "settings.security.unblock_title": "Sblocca questo peer",
  "settings.security.unblock": "Sblocca",
  "settings.security.unblock_peer": "Sblocca {name}",
  "settings.security.unblock_body":
    "{name} potrà scriverti di nuovo e ricomparirà nella scheda Mesh quando sarà nelle vicinanze.",
  "settings.security.app_lock": "Blocca Airhop",
  "settings.security.app_lock_desc":
    "Chiede il blocco schermo del telefono (Face ID, impronta o codice) per aprire Airhop. Se il blocco schermo viene rimosso, questo si disattiva da solo invece di chiuderti fuori.",
  "settings.security.app_lock_auth_prompt":
    "Conferma che sei tu per attivare il blocco app",
  "settings.security.app_lock_after": "Blocca automaticamente",
  "settings.security.app_lock_after_desc":
    "Quanto Airhop può restare in background prima di chiederlo di nuovo.",
  "settings.security.lock_immediately": "Subito",
  "settings.security.lock_after_1m": "Dopo 1 minuto",
  "settings.security.lock_after_5m": "Dopo 5 minuti",
  "settings.security.lock_after_30m": "Dopo 30 minuti",
  "settings.security.app_lock_no_screen_lock":
    "Imposta prima un blocco schermo",
  "settings.security.app_lock_no_screen_lock_body":
    "Il blocco app apre Airhop con il blocco schermo del telefono stesso, e questo telefono non ne ha uno. Aggiungi un codice, un PIN o una sequenza nelle impostazioni del telefono, poi attiva questa opzione.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Ripiego su internet",
  "settings.network.internet_desc":
    "Prosegui tramite i relay Nostr quando i peer della mesh sono fuori portata",
  "settings.network.internet_off_title": "Disattivare internet?",
  "settings.network.internet_off_body":
    "Airhop funzionerà solo via Bluetooth. Smetterà di contattare qualsiasi relay Nostr, e Tor, il gateway internet e il ponte mesh resteranno in pausa finché internet non torna attivo. La chat Bluetooth nelle vicinanze continua a funzionare.",
  "settings.network.turn_off": "Disattiva",
  "settings.network.discovery": "Ricerca geografica dei relay",
  "settings.network.discovery_desc":
    "Seleziona automaticamente i relay più vicini a una cella di posizione tra oltre 300 relay distribuiti",
  "settings.network.discovery_needs_relay":
    "Aggiungi prima un relay personalizzato",
  "settings.network.discovery_needs_relay_body":
    "È la ricerca automatica a indirizzare Airhop verso i relay più vicini. Disattivarla ha senso solo dopo aver fissato i tuoi relay qui sotto, quindi aggiungine almeno uno.",
  "settings.network.custom_only_title": "Usare solo i tuoi relay?",
  "settings.network.custom_only_body":
    "I canali di posizione e il ponte mesh smetteranno di scegliere automaticamente i relay più vicini e useranno solo quelli che hai aggiunto. Questo può ridurre la portata, e potresti smettere di incontrare gli utenti bitchat, che si concentrano sui relay più vicini.",
  "settings.network.custom": "Relay personalizzati",
  "settings.network.custom_desc":
    "Aggiungi i tuoi relay per i canali di posizione e il ponte mesh",
  "settings.network.dm_relays": "Relay dei messaggi",
  "settings.network.dm_relays_desc":
    "I messaggi diretti e i canali privati usano sempre questi. I relay personalizzati non li cambiano.",
  "settings.network.discovery_back_on":
    "Ricerca geografica dei relay riattivata",
  "settings.network.discovery_back_on_body":
    "Quello era il tuo ultimo relay personalizzato. I canali di posizione hanno bisogno di un posto dove pubblicare, quindi Airhop torna a selezionare automaticamente i relay più vicini.",
  "settings.network.add_relay": "Aggiungi un relay",
  "settings.network.remove_relay": "Rimuovi {url}",
  "settings.network.add_short": "Aggiungi",
  "settings.network.relay_duplicate": "Quel relay è già nel tuo elenco.",
  "settings.network.relay_invalid":
    "Inserisci un host relay valido, ad esempio relay.example.com. La porta serve solo se il relay non usa quella predefinita. Gli indirizzi IP e i nomi locali non sono ammessi.",
  "settings.network.lan": "Rete locale",
  "settings.network.lan_desc":
    "Raggiungi le persone sulla stessa rete Wi-Fi, anche tra iPhone e Android. Gli altri dispositivi sulla rete possono vedere che stai usando Airhop.",
  "settings.network.lan_searching": "Nessun dispositivo Airhop su questa rete",
  "settings.network.lan_active": "Connesso su questa rete",
  "settings.network.lan_unavailable": "Non sei su una rete Wi-Fi",
  "settings.network.lan_permission":
    "L’accesso alla rete locale è disattivato per Airhop",
  "settings.network.lan_unsupported": "Non disponibile su questo dispositivo",
  "settings.network.lan_foreground":
    "Si interrompe quando Airhop è in background. Il Bluetooth continua.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Trasferimento più rapido di foto e file tra due telefoni della stessa piattaforma. Il Bluetooth trasporta comunque tutto.",
  "settings.network.wifi_unstable":
    "In pausa. Continuava a disturbare il Wi-Fi di questo telefono. Spegni e riaccendi per riprovare.",
  "settings.network.wifi_pair": "Abbinamento",
  "settings.network.wifi_paired": "Dispositivi abbinati",
  "settings.network.wifi_pair_find": "Trova un dispositivo",
  "settings.network.wifi_pair_find_desc":
    "Cerca un iPhone vicino che si sta mostrando. Servono iOS 26 o successivo su entrambi.",
  "settings.network.wifi_pair_show": "Mostra questo iPhone",
  "settings.network.wifi_pair_show_desc":
    "Lascia che un iPhone vicino trovi questo. Uno cerca, l’altro si mostra, nello stesso momento.",
  "settings.network.wifi_pair_find_action": "Scegli un iPhone vicino",
  "settings.network.wifi_pair_show_action": "Rendi rilevabile questo iPhone",
  "settings.network.wifi_pair_unavailable":
    "Wi-Fi Aware non è disponibile al momento",
  "settings.network.wifi_pair_forget":
    "Rimuovi un abbinamento nell’app Impostazioni",
  "settings.network.bitchat": "Compatibilità con bitchat",
  "settings.network.bitchat_desc":
    "La stessa mesh BLE di bitchat, pienamente interoperabile. È sempre attiva e non si può disattivare.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Esegui in background",
  "settings.conn.background_desc":
    "Tieni la mesh in funzione quando Airhop è chiuso",
  "settings.conn.background_on_title": "Tenere la mesh in funzione?",
  "settings.conn.background_on_body":
    "Airhop continua a inoltrare e ricevere anche da chiuso, così i messaggi arrivano mentre sei via. Android mostra una notifica permanente mentre lo fa.",
  "settings.conn.background_off_title":
    "Fermare la mesh alla chiusura di Airhop?",
  "settings.conn.background_off_body":
    "I messaggi arriveranno solo con Airhop aperto, e questo telefono smetterà di inoltrare per chi è nelle vicinanze. La notifica permanente sparisce.",
  "settings.conn.autostart": "Avvio automatico",
  "settings.conn.autostart_desc":
    "Riavvia la rete mesh dopo il riavvio del telefono",
  "settings.conn.autostart_on_title": "Avviare Airhop dopo un riavvio?",
  "settings.conn.autostart_on_body":
    "Airhop si avvia da solo e torna a far parte della rete mesh al prossimo riavvio del telefono, senza alcuna notifica finché non lo fa. Alcuni produttori bloccano questa funzione a meno che tu non la consenta anche nelle loro impostazioni della batteria.",
  "settings.conn.autostart_off_title": "Smettere di avviarsi dopo un riavvio?",
  "settings.conn.autostart_off_body":
    "Airhop resterà chiuso dopo il riavvio del telefono, finché non lo apri tu stesso.",
  "settings.conn.live_voice": "Voce in diretta",
  "settings.conn.live_voice_desc":
    "Parla con chi è vicino come con un walkie-talkie",
  "settings.conn.live_voice_on_title": "Attivare la voce in diretta?",
  "settings.conn.live_voice_on_body":
    "Tenendo premuto il microfono, la tua voce raggiunge tutti quelli nel raggio del Bluetooth mentre parli, e la loro esce dal tuo telefono. Quando lo rilasci, lo stesso audio viene inviato anche come nota vocale.",
  "settings.conn.live_voice_off_title": "Disattivare la voce in diretta?",
  "settings.conn.live_voice_off_body":
    "Tenere premuto il microfono registrerà invece una nota vocale. Parte quando lasci, e nessuno la sente finché non la riproduce.",
  "settings.conn.live_video": "Video in diretta",
  "settings.conn.live_video_desc":
    "Trasmetti la fotocamera alle persone vicine e guarda la loro",
  "settings.conn.live_video_on_title": "Attivare il video in diretta?",
  "settings.conn.live_video_on_body":
    "Potrai andare in diretta con la fotocamera per chi è nel raggio del Bluetooth, e le loro dirette compariranno nelle tue chat e verranno registrate su questo telefono.",
  "settings.conn.live_video_off_title": "Disattivare il video in diretta?",
  "settings.conn.live_video_off_body":
    "Non potrai più andare in diretta, e le dirette degli altri non verranno mostrate né registrate. Una diretta breve arriva comunque come un normale video.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Instradamento su Tor",
  "settings.conn.tor_desc":
    "Instrada il traffico Nostr attraverso Tor per maggiore riservatezza",
  "settings.conn.tor_on_title": "Instradare il traffico Nostr su Tor?",
  "settings.conn.tor_on_body":
    "I relay smetteranno di vedere il tuo indirizzo IP. La connessione richiede più tempo e i messaggi arrivano più lentamente. Il Bluetooth non è toccato.",
  "settings.conn.tor_off_title": "Disattivare l’instradamento su Tor?",
  "settings.conn.tor_off_body":
    "Il traffico Nostr torna sulla tua connessione normale, quindi i relay rivedranno il tuo indirizzo IP. In ogni caso il Bluetooth non è toccato.",
  "settings.conn.tor_unavailable":
    "L’instradamento su Tor non è disponibile in questa build.",
  "settings.conn.tor_timeout":
    "Tor non si è ancora connesso. Resta attivo e continua a provare; la scheda Mesh dirà quando sta instradando, o se questa rete lo sta bloccando.",
  "settings.conn.tor_failed":
    "Impossibile avviare Tor. Riprova tra un momento.",
  "settings.conn.tor_bad_bridges":
    "Tor non è riuscito a usare queste righe bridge. Controllale o scegli un’altra connessione.",
  "settings.conn.tor_port_busy":
    "Un’altra app sta usando la porta che serve a Tor, spesso un’altra app che esegue Tor. Chiudila e poi riprova.",
  "settings.tor.status": "Stato di Tor",
  "settings.tor.connection": "Connessione",
  "settings.tor.mode_off": "Diretta",
  "settings.tor.mode_off_desc":
    "Si collega direttamente a Tor. Il più veloce, ma chi osserva questa rete vede che usi Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Nasconde che usi Tor e continua a funzionare dove i bridge sono bloccati. Il più lento a connettersi.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Nasconde che usi Tor. Più veloce di Snowflake, ma questi bridge sono pubblici e alcune reti li bloccano.",
  "settings.tor.mode_custom": "Bridge personali",
  "settings.tor.mode_custom_desc":
    "Usa righe bridge obfs4 o WebTunnel da bridges.torproject.org. Prova questo quando le altre non funzionano.",
  "settings.tor.custom_placeholder": "Incolla una riga bridge per riga",
  "settings.tor.custom_apply_hint": "Tocca fuori dal riquadro per connetterti.",
  "settings.tor.custom_empty": "Aggiungi prima almeno una riga bridge.",
  "settings.tor.recovered":
    "L’ultima volta Tor non ha completato l’avvio, quindi il traffico internet è sospeso. Riprova, oppure disattiva Tor per andare online senza.",
  "settings.tor.retry": "Riprova",
  "settings.conn.mint_clearnet":
    "Consenti il traffico verso il mint sulla rete in chiaro",
  "settings.conn.mint_clearnet_desc":
    "Su iOS Tor copre solo Nostr. Lascialo disattivato per bloccare le richieste al mint; in ogni caso l’ecash sulla mesh continua a funzionare.",
  "settings.conn.gateway": "Gateway internet",
  "settings.conn.gateway_desc":
    "Presta la tua connessione a un telefono vicino senza rete perché possa comunque raggiungere i canali di posizione",
  "settings.conn.gateway_on_title": "Attivare il gateway internet?",
  "settings.conn.gateway_on_body":
    "I telefoni vicini senza una connessione propria invieranno e riceveranno i messaggi dei canali di posizione tramite la tua. Consuma i tuoi dati mobili e la tua batteria. Quei messaggi sono post pubblici firmati dai loro autori, quindi puoi leggere ciò che passa ma non modificarlo.",
  "settings.conn.gateway_off_title": "Disattivare il gateway internet?",
  "settings.conn.gateway_off_body":
    "I telefoni vicini senza rete smetteranno di raggiungere i canali di posizione tramite la tua. I tuoi messaggi non sono toccati.",
  "settings.conn.bridge": "Ponte mesh",
  "settings.conn.bridge_desc":
    "Collega la chat pubblica #bluetooth di questa zona con un altro gruppo Bluetooth fuori portata tramite internet",
  "settings.conn.bridge_on_title": "Attivare il ponte mesh?",
  "settings.conn.bridge_on_body":
    "I tuoi messaggi pubblici su #bluetooth verranno pubblicati nel tuo quartiere tramite internet, così potranno leggerli anche persone fuori dal raggio del Bluetooth. Il tuo telefono porterà anche i messaggi collegati dei telefoni vicini con i tuoi dati. I messaggi privati non passano mai dal ponte, e «solo vicino» mantiene locale un singolo messaggio.",
  "settings.conn.bridge_off_title": "Disattivare il ponte mesh?",
  "settings.conn.bridge_off_body":
    "I tuoi messaggi pubblici su #bluetooth restano di nuovo nel raggio del Bluetooth, e il tuo telefono smette di portare i messaggi collegati per gli altri. I messaggi che un ponte vicino porta via Bluetooth continuano a comparire qui.",
  "settings.conn.bridge_needs_location": "Il ponte mesh richiede la posizione",
  "settings.conn.bridge_needs_location_desc":
    "Individua il tuo quartiere da una rilevazione di posizione. Concedi la posizione per iniziare a collegare.",
  "settings.conn.grant_location": "Concedi il permesso di posizione",
  "settings.conn.grant_short": "Concedi",
  "settings.conn.internet_off": "Internet è disattivato",
  "settings.conn.internet_off_desc":
    "Tor, il ponte e il gateway usano tutti internet. Attiva il ripiego su internet sotto Rete per usarli.",
  "settings.conn.turn_on": "Attiva",
  "settings.conn.turn_off": "Disattiva",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Trova i dispositivi vicini e inoltra i messaggi tra loro. Senza, la mesh non può funzionare.",
  "settings.permissions.location": "Posizione",
  "settings.permissions.location_desc":
    "Apre i canali delle zone vicine. Senza, quei canali restano chiusi e la mesh Bluetooth prosegue normalmente.",
  "settings.permissions.notifications": "Notifiche",
  "settings.permissions.notifications_desc":
    "Ricevi avvisi per i nuovi messaggi quando Airhop non è sullo schermo. Senza, li vedrai solo aprendo Airhop.",
  "settings.permissions.camera": "Fotocamera",
  "settings.permissions.camera_desc":
    "Scansiona codici QR e scatta foto o video da inviare. Senza, puoi comunque condividere media dalla galleria.",
  "settings.permissions.photos": "Foto",
  "settings.permissions.photos_desc":
    "Invia foto dalla galleria e salva i media ricevuti. Senza, puoi comunque scattare e inviare foto nuove con la fotocamera.",
  "settings.permissions.microphone": "Microfono",
  "settings.permissions.microphone_desc":
    "Registra e invia note vocali o usa la voce in diretta. Senza, le note vocali e la voce in diretta non funzioneranno.",
  "settings.permissions.allow": "Concedi questo permesso",
  "settings.permissions.open_settings":
    "Apri le impostazioni di sistema per cambiare questo permesso",
  "settings.permissions.system": "Sistema",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Traffico mesh",
  "settings.storage.storage_usage": "Utilizzo dell’archiviazione",
  "settings.storage.storage_usage_desc": "Messaggi, ecash e allegati in cache",
  "settings.storage.session_usage":
    "Questa sessione · {sent} inviati, {received} ricevuti",
  "settings.storage.cache": "Cache",
  "settings.storage.cache_desc": "{size} di allegati",
  "settings.storage.clear_cache": "Svuota la cache degli allegati",
  "settings.storage.clear": "Svuota",
  "settings.storage.clear_title": "Svuotare i media in cache?",
  "settings.storage.clear_body":
    "Foto, video, note vocali e file vengono rimossi da questo dispositivo, sia quelli inviati sia quelli ricevuti. Non si possono scaricare di nuovo: i loro fumetti lo indicheranno e potrai chiedere al mittente di rimandarli. Messaggi e portafoglio restano intatti.",
  "settings.storage.cleared": "Cache svuotata",
  "settings.storage.freed": "Liberati {size}.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Imposta l’aspetto su {value}",
  "settings.font.set_a11y":
    "Imposta il carattere a spaziatura fissa su {value}",
  "settings.font.system": "Sistema",
  "settings.font.system_desc":
    "Usa il carattere a spaziatura fissa predefinito del dispositivo",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Moderno e facile da leggere",
  "settings.language.en": "Inglese",
  "settings.language.am": "Amarico",
  "settings.language.ar": "Arabo",
  "settings.language.bn": "Bengalese",
  "settings.language.my": "Birmano",
  "settings.language.zh_hans": "Cinese (semplificato)",
  "settings.language.zh_hant": "Cinese (tradizionale)",
  "settings.language.nl": "Olandese",
  "settings.language.fil": "Filippino",
  "settings.language.fr": "Francese",
  "settings.language.ka": "Georgiano",
  "settings.language.de": "Tedesco",
  "settings.language.hi": "Hindi",
  "settings.language.id": "Indonesiano",
  "settings.language.it": "Italiano",
  "settings.language.ja": "Giapponese",
  "settings.language.ko": "Coreano",
  "settings.language.mg": "Malgascio",
  "settings.language.ms": "Malese",
  "settings.language.ne": "Nepalese",
  "settings.language.fa": "Persiano",
  "settings.language.pl": "Polacco",
  "settings.language.pt_br": "Portoghese (Brasile)",
  "settings.language.pt_pt": "Portoghese (Portogallo)",
  "settings.language.pa": "Punjabi",
  "settings.language.ru": "Russo",
  "settings.language.es": "Spagnolo",
  "settings.language.sw": "Swahili",
  "settings.language.sv": "Svedese",
  "settings.language.ta": "Tamil",
  "settings.language.th": "Thai",
  "settings.language.tr": "Turco",
  "settings.language.uk": "Ucraino",
  "settings.language.ur": "Urdu",
  "settings.language.vi": "Vietnamita",
  "settings.language.pseudo": "Pseudolingua",
  "settings.language.soon": "In arrivo",
  "settings.language.soon_a11y": "{value}, in arrivo",
  "settings.language.set_a11y": "Imposta la lingua su {value}",
  "settings.language.pending": "Alla prossima apertura",
  "settings.language.pending_a11y":
    "{value}, si applica alla prossima apertura di Airhop",
  "settings.language.phone": "Lingua del telefono",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Riapri ora",
  "settings.language.rtl_title": "Riapri Airhop per completare",
  "settings.language.rtl_body":
    "Passare a {value} cambia la direzione di lettura, e Airhop può cambiare direzione solo all’avvio. Chiudilo e riaprilo per completare il passaggio. Non si perde nulla, e fino ad allora la tua mesh resta connessa.",
  "settings.theme.light": "Chiaro",
  "settings.theme.light_desc": "Usa sempre la tavolozza chiara",
  "settings.theme.dark": "Scuro",
  "settings.theme.dark_desc": "Usa sempre la tavolozza scura",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Online",
  "settings.status.online_desc": "Individuabile, in annuncio e in scansione",
  "settings.status.away": "Assente",
  "settings.status.away_desc": "Mesh in pausa, senza scansione né annuncio",
  "settings.status.invisible": "Invisibile",
  "settings.status.invisible_desc":
    "Non annunciato via Bluetooth, ma i telefoni a cui è collegato via Bluetooth o Wi-Fi ti vedono ancora",
  "settings.status.title": "Stato",
  "settings.status.set_a11y": "Imposta lo stato su {value}",
  "settings.status.edit": "Modifica lo stato",
  "settings.status.desc": "Scegli quanto sei visibile sulla mesh.",
  "settings.transfer.identity": "Identità e chiavi",
  "settings.transfer.identity_desc":
    "Il tuo ID peer, il nome utente e i contatti",
  "settings.transfer.chats": "Chat e cronologia",
  "settings.transfer.chats_desc":
    "Conversazioni, gruppi e i canali a cui ti sei unito",
  "settings.transfer.chats_without":
    "Le tue stanze e i tuoi gruppi, senza i messaggi",
  "settings.transfer.wallet": "Saldo del portafoglio",
  "settings.transfer.wallet_desc": "Ecash e cronologia delle transazioni",
  "settings.transfer.title": "Passa a un telefono nuovo",
  "settings.transfer.desc":
    "Sposta identità, chat e portafoglio su un altro dispositivo",
  "settings.transfer.intro":
    "Sul telefono nuovo, apri Airhop e scegli Trasferisci da un altro telefono. Entrambi i telefoni devono essere sulla stessa rete Wi-Fi o su un hotspot, non serve internet.",
  "settings.transfer.erase_note":
    "Quando il telefono nuovo ha ricevuto tutto, questo telefono viene cancellato. Foto e file non vengono trasferiti.",
  "settings.transfer.auth_prompt":
    "Conferma che sei tu per trasferire la tua identità",
  "settings.transfer.scan_title": "Scansiona il codice sul telefono nuovo",
  "settings.transfer.aim":
    "Inquadra con la fotocamera il codice sul telefono nuovo",
  "settings.transfer.wrong_code":
    "Questo è il codice di un contatto. Scansiona il codice sul telefono nuovo.",
  "settings.transfer.camera_off_body":
    "Attiva l’accesso alla fotocamera nelle impostazioni per scansionare il codice sul telefono nuovo.",
  "settings.transfer.confirm_title": "Trasferire su questo telefono?",
  "settings.transfer.verify_body":
    "Il telefono nuovo dovrebbe mostrare queste stesse parole. Tutto ciò che c’è qui passa lì, poi questo telefono viene cancellato.",
  "settings.transfer.confirm_cta": "Trasferisci",
  "settings.transfer.waiting_confirm": "Conferma sul telefono nuovo",
  "settings.transfer.connecting": "Connessione al telefono nuovo",
  "settings.transfer.connecting_hint":
    "Se questo telefono chiede di trovare dispositivi sulla rete locale, consentilo.",
  "settings.transfer.sending": "Trasferimento in corso {percent}%",
  "settings.transfer.keep_open":
    "Tieni Airhop aperto su entrambi i telefoni fino alla fine.",
  "settings.transfer.finishing": "Completamento sul telefono nuovo",
  "settings.transfer.erasing": "Cancellazione di questo telefono",
  "settings.transfer.done_title": "Trasferito",
  "settings.transfer.done_body":
    "La tua identità ora è sul telefono nuovo, e questo telefono è stato cancellato.",
  "settings.transfer.failed_title": "Il trasferimento non è stato completato",
  "settings.transfer.failed_unreachable":
    "Impossibile raggiungere il telefono nuovo. Metti entrambi i telefoni sulla stessa rete Wi-Fi, oppure attiva l’hotspot su uno e collega l’altro.",
  "settings.transfer.failed_permission":
    "Airhop ha bisogno dell’accesso alla rete locale per raggiungere il telefono nuovo. Consentilo nelle impostazioni, poi riprova.",
  "settings.transfer.failed_wrong_phone":
    "Il telefono che ha risposto non è quello di cui hai scansionato il codice.",
  "settings.transfer.failed_incompatible":
    "Il telefono nuovo ha una versione meno recente di Airhop. Aggiornalo, poi riprova.",
  "settings.transfer.failed_cancelled":
    "Il trasferimento è stato annullato sul telefono nuovo.",
  "settings.transfer.failed_storage":
    "Il telefono nuovo non è riuscito a salvare tutto.",
  "settings.transfer.failed_interrupted":
    "La connessione si è interrotta prima che tutto fosse inviato.",
  "settings.transfer.unchanged":
    "Non è stato spostato nulla, e questo telefono funziona come prima.",
  "settings.transfer.unconfirmed_title": "Il trasferimento è finito?",
  "settings.transfer.unconfirmed_body":
    "Questo telefono ha perso il contatto con quello nuovo prima della conferma. Se il telefono nuovo mostra il tuo nome, cancella questo telefono. Altrimenti continua a usare questo e riprova.",
  "settings.transfer.erase_cta": "Cancella questo telefono",
  "settings.transfer.keep_cta": "Continua a usare questo telefono",
  "settings.qr.permission_label": "Accesso alle foto",
  "settings.qr.permission_purpose": "salvare il tuo codice QR",
  "settings.qr.saved": "Salvato",
  "settings.qr.saved_body": "Codice QR salvato nella tua galleria foto.",
  "settings.qr.save_failed": "Non è stato possibile salvare",
  "settings.qr.save_failed_body":
    "Non è stato possibile salvare il codice QR. Riprova.",
  "settings.qr.share_message": "Aggiungimi su Airhop",
  "settings.qr.share_body":
    "Aggiungimi su Airhop — messaggistica mesh privata, pensata prima di tutto per l’offline.",
  "settings.qr.show_short": "Mostra QR",
  "settings.qr.title": "Il tuo codice QR",
  "settings.qr.note":
    "Contiene le tue chiavi pubbliche, che permettono agli altri di scriverti da ovunque. Condividilo solo con persone di cui ti fidi. Non cambierà a meno che tu non cancelli la tua identità.",
  "settings.qr.code_label": "Codice contatto",
  "settings.qr.copy_code": "Copia il codice contatto",
  "settings.qr.share": "Condividi il codice QR",
  "settings.qr.share_short": "Condividi QR",
  "settings.qr.download": "Scarica il codice QR",
  "settings.qr.download_short": "Scarica QR",
  "settings.qr.show": "Mostra il codice QR",
  "settings.wipe.trigger": "Avvia la cancellazione d’emergenza",
  "settings.wipe.trigger_desc":
    "Tocca tre volte per cancellare subito senza conferma",
  "settings.wipe.title": "Cancellazione d’emergenza",
  "settings.wipe.now": "Cancella ora",
  "settings.wipe.desc":
    "Distrugge all’istante tutte le chiavi, i messaggi e l’ecash",
  "settings.wipe.body":
    "Questo distruggerà all’istante tutte le tue chiavi, i messaggi e l’ecash. Non si può annullare. Le foto salvate nella tua galleria restano lì.",
  "settings.wipe.in_progress": "Cancellazione in corso",
  "settings.wipe.in_progress_body":
    "Distruzione di chiavi, messaggi e file. Richiede qualche secondo e si completa da sola anche se l’app viene chiusa.",
  "settings.wipe.keys_failed": "Non è stato possibile distruggere le chiavi",
  "settings.wipe.keys_failed_body":
    "Messaggi, contatti e portafoglio sono spariti, ma il dispositivo si è rifiutato di rilasciare le tue chiavi. Sbloccalo, poi riapri Airhop per completare la cancellazione.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Scrivici",
  "settings.help.contact_a11y": "Manda un’email a {address}",
  "settings.help.bug": "Segnala un problema",
  "settings.help.bug_desc": "Apri una segnalazione su GitHub",
  "settings.help.bug_a11y": "Segnala un problema su GitHub",
  "settings.help.faq": "Domande frequenti",
  "settings.help.faq_desc": "Risposte alle domande più comuni",
  "settings.help.faq_a11y": "Apri le domande frequenti",
  "settings.help.terms_desc": "Come si può usare Airhop",
  "settings.help.terms_a11y": "Apri i Termini di servizio",
  "settings.help.privacy_desc": "Quello che non raccogliamo",
  "settings.help.privacy_a11y": "Apri l’Informativa sulla privacy",

  // ---- Settings: support ----
  "settings.support.card": "Carta o UPI",
  "settings.support.card_desc": "Home banking e portafogli, in tutto il mondo",
  "settings.support.card_a11y":
    "Sostieni con carta, UPI, home banking o portafoglio",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Mensile o una tantum, senza commissioni di piattaforma",
  "settings.support.sponsors_a11y": "Sostieni tramite GitHub Sponsors",
  "settings.support.note":
    "Costruisco Airhop nel tempo libero. Non ci sono investitori né pubblicità. Se ti è utile, un contributo aiuta molto a mantenere attivo lo sviluppo. In ogni caso ogni funzione resta gratuita.",

  // ---- Settings: about and version ----
  "settings.about.version": "Versione",
  "settings.about.version_desc": "Versione attuale",
  "settings.about.version_a11y":
    "Vedi la versione e controlla gli aggiornamenti",
  "settings.about.release_notes": "Note di rilascio",
  "settings.about.release_notes_desc": "Le novità dell’ultima versione",
  "settings.about.release_notes_a11y":
    "Apri le note dell’ultima versione su GitHub",
  "settings.about.source": "Codice sorgente",
  "settings.about.source_a11y": "Apri il codice sorgente su GitHub",
  "settings.about.licenses": "Licenze open source",
  "settings.about.open_repo": "Apri il repository di {name}",
  "settings.about.licenses_desc": "Pacchetti open source di terze parti",
  "settings.about.licenses_a11y": "Vedi le licenze di terze parti",
  "settings.version.codename": "Nome in codice",
  "settings.version.checking": "Controllo in corso",
  "settings.version.check": "Cerca aggiornamenti",
  "settings.version.checking_title": "Ricerca di aggiornamenti",
  "settings.version.up_to_date": "Stai usando l’ultima versione.",
  "settings.version.release_notes": "Vedi le note di rilascio",
  "settings.version.credit": "Fatto con {heart} da {author}",
  "settings.version.heart_a11y": "amore",
  "settings.version.number": "Versione {version}",
  "settings.version.update_to": "Aggiorna a {version}",
  "settings.version.update_to_a11y": "Aggiorna alla versione {version}",
  "settings.version.released_under": "Distribuito con licenza {license}",
  "settings.version.notes_a11y":
    "Vedi le note di rilascio della versione {version}",
  "settings.version.tor_paused":
    "Il controllo degli aggiornamenti è sospeso mentre Tor è attivo, per non esporre il tuo IP. Consulta la pagina delle versioni in un browser.",
  "settings.version.internet_off":
    "Gli aggiornamenti sono sospesi mentre internet è disattivato. Attiva {setting} nelle Impostazioni.",
  "settings.version.check_failed":
    "Non è stato possibile cercare aggiornamenti. Controlla la connessione e riprova.",
  "settings.version.downloading": "Download in corso {percent}%",
  "settings.version.install": "Installa",
  "settings.version.download_failed":
    "Download non riuscito. Controlla la connessione e riprova.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} pesa {size} e supera il limite di {cap}.",
  "transfer.failed.malformed":
    "È arrivato un allegato danneggiato che non è stato possibile aprire. Chiedi di inviarlo di nuovo.",
  "transfer.failed.unsupported_type":
    "È arrivato un allegato in un formato che questa app non può aprire.",
  "transfer.failed.type_mismatch":
    "Un allegato è stato rifiutato: il contenuto non corrisponde al tipo di file dichiarato.",
  "transfer.failed.storage":
    "È arrivato un allegato ma non è stato possibile salvarlo. Controlla lo spazio libero.",
  "transfer.badge.waiting": "In attesa · {name}",
  "transfer.badge.sending": "Invio di {name}",
  "transfer.badge.receiving": "Ricezione di {name}",
  "transfer.kind.photo": "Foto",
  "transfer.kind.video": "Video",
  "transfer.kind.voice": "Nota vocale",
  "transfer.this.photo": "Questa foto",
  "transfer.this.video": "Questo video",
  "transfer.this.voice": "Questa nota vocale",
  "transfer.this.file": "Questo file",
  "transfer.kind.document": "Documento",
  "transfer.kind.voice_preview": "Nota vocale",
  "transfer.kind.photo_preview": "Foto",
  "transfer.kind.video_preview": "Video",
  "transfer.kind.document_preview": "Documento",

  // ---- System notifications ----
  "notif.channel.messages": "Messaggi",
  "notif.channel.nearby": "Peer nelle vicinanze",
  "notif.channel.nearby_desc":
    "Un avviso occasionale quando la mesh trova persone nel raggio del Bluetooth.",
  "notif.channel.ring": "Squilli",
  "notif.channel.ring_desc":
    "Avvisi dai contatti a cui hai consentito di farti uno squillo.",
  "notif.nearby.body":
    "Ora nel raggio del Bluetooth. Tocca per aprire la mesh.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Qualcuno",
  "notif.notice_urgent": "Avviso urgente · {content}",
  "notif.notice": "Avviso · {content}",
  "notif.incoming_file": "File in arrivo",
  "notif.preview.photo": "📷 Foto",
  "notif.preview.voice": "🎤 Nota vocale",
  "notif.preview.video": "🎥 Video",
  "notif.preview.document": "📄 Documento",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Nuovo messaggio",
  "notif.hidden.channel": "Nuova attività",
  "notif.hidden.mention": "Sei stato menzionato",
  "notif.mention.title": "{sender} ti ha menzionato",
  "notif.ring.hidden": "Squillo",
  "notif.ring.title": "{sender} ti sta facendo uno squillo",
  "notif.ring.body": "Controlla i tuoi messaggi",
  "notif.action.reply": "Rispondi",
  "notif.action.send": "Invia",
  "notif.action.mark_read": "Segna come letto",
  "notif.reply.failed_title": "Non inviato",
  "notif.reply.failed_body":
    "La tua risposta a {chat} non è stata inviata. Apri la chat per riprovare.",
  "notif.reply.held_title": "In attesa di invio",
  "notif.reply.held_body":
    "La tua risposta a {chat} verrà inviata quando Airhop sarà attivo.",
  "notif.reply.cut_title": "Inviato in parte",
  "notif.reply.cut_body":
    "La tua risposta a {chat} era troppo lunga, quindi la parte finale non è stata inviata.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} minuto fa",
    many: "{count} minuti fa",
    other: "{count} minuti fa",
  },
  "format.hours_ago": {
    one: "{count} ora fa",
    many: "{count} ore fa",
    other: "{count} ore fa",
  },
  "format.days_ago": {
    one: "{count} giorno fa",
    many: "{count} giorni fa",
    other: "{count} giorni fa",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Mostra altri {count}",
    many: "Mostra altri {count}",
    other: "Mostra altri {count}",
  },
  "chat.channels.show_more_a11y": {
    one: "Mostra {count} altro canale predefinito",
    many: "Mostra altri {count} canali predefiniti",
    other: "Mostra altri {count} canali predefiniti",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} non letto",
    many: "{label}, {count} non letti",
    other: "{label}, {count} non letti",
  },
  "a11y.new_count": {
    one: "{label}, {count} nuovo",
    many: "{label}, {count} nuovi",
    other: "{label}, {count} nuovi",
  },
  "chat.a11y.unread": {
    one: "{count} non letto",
    many: "{count} non letti",
    other: "{count} non letti",
  },
  "chat.thread.length_left": {
    one: "{count} rimasto",
    many: "{count} rimasti",
    other: "{count} rimasti",
  },
  "settings.general.retention_days": {
    one: "{count} giorno",
    many: "{count} giorni",
    other: "{count} giorni",
  },
  "chat.info.group_reach": {
    one: "{reachable} membro su {count} raggiungibile",
    many: "{reachable} membri su {count} raggiungibili",
    other: "{reachable} membri su {count} raggiungibili",
  },
  "chat.group_members": {
    one: "Gruppo privato  ·  {count} membro",
    many: "Gruppo privato  ·  {count} membri",
    other: "Gruppo privato  ·  {count} membri",
  },
  "chat.select.count": {
    one: "{count} selezionato",
    many: "{count} selezionati",
    other: "{count} selezionati",
  },
  "chat.select.forward": {
    one: "Inoltra {count} messaggio",
    many: "Inoltra {count} messaggi",
    other: "Inoltra {count} messaggi",
  },
  "chat.forward.too_many_public": {
    one: "Una stanza pubblica mostra solo {count} messaggio di fila dalla stessa persona, quindi il resto andrebbe perso. Inoltrane meno alla volta.",
    many: "Una stanza pubblica mostra solo {count} messaggi di fila dalla stessa persona, quindi il resto andrebbe perso. Inoltrane meno alla volta.",
    other:
      "Una stanza pubblica mostra solo {count} messaggi di fila dalla stessa persona, quindi il resto andrebbe perso. Inoltrane meno alla volta.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} sta parlando",
    many: "{count} stanno parlando",
    other: "{count} stanno parlando",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "{count} altro in attesa di partire",
    many: "Altri {count} in attesa di partire",
    other: "Altri {count} in attesa di partire",
  },
  "chat.thread.across_bridge": {
    one: "{count} persona dall’altra parte del ponte",
    many: "{count} persone dall’altra parte del ponte",
    other: "{count} persone dall’altra parte del ponte",
  },
  "chat.thread.go_back_unread": {
    one: "Torna indietro, {count} non letto",
    many: "Torna indietro, {count} non letti",
    other: "Torna indietro, {count} non letti",
  },
  "chat.thread.notices_new": {
    one: "Avvisi di questo canale, {count} nuovo",
    many: "Avvisi di questo canale, {count} nuovi",
    other: "Avvisi di questo canale, {count} nuovi",
  },
  "chat.thread.jump_latest_new": {
    one: "Vai all’ultimo messaggio, {count} nuovo",
    many: "Vai all’ultimo messaggio, {count} nuovi",
    other: "Vai all’ultimo messaggio, {count} nuovi",
  },
  "chat.board.urgent_many": {
    one: "{count} nuovo avviso urgente · apri Avvisi",
    many: "{count} nuovi avvisi urgenti · apri Avvisi",
    other: "{count} nuovi avvisi urgenti · apri Avvisi",
  },
  "chat.info.add_count": {
    one: "Aggiungi {count}",
    many: "Aggiungi {count}",
    other: "Aggiungi {count}",
  },
  "chat.notices.fades_in_hours": {
    one: "svanisce tra {count} ora",
    many: "svanisce tra {count} ore",
    other: "svanisce tra {count} ore",
  },
  "chat.notices.fades_in_days": {
    one: "svanisce tra {count} giorno",
    many: "svanisce tra {count} giorni",
    other: "svanisce tra {count} giorni",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "In questo elenco c’è {count} notifica. Svuotarlo la toglie solo da qui, e il messaggio resta non letto nella sua conversazione. Segnare tutto come letto libera entrambi.",
    many: "In questo elenco ci sono {count} notifiche. Svuotarlo le toglie solo da qui, e i messaggi restano non letti nelle rispettive conversazioni. Segnare tutto come letto libera entrambi.",
    other:
      "In questo elenco ci sono {count} notifiche. Svuotarlo le toglie solo da qui, e i messaggi restano non letti nelle rispettive conversazioni. Segnare tutto come letto libera entrambi.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Svuota {count} notifica",
    many: "Svuota tutte le {count} notifiche",
    other: "Svuota tutte le {count} notifiche",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} peer nel raggio",
    many: "{count} peer nel raggio",
    other: "{count} peer nel raggio",
  },
  "mesh.peer.hops_away": {
    one: "a {count} salto",
    many: "a {count} salti",
    other: "a {count} salti",
  },
  "chat.presence.active": {
    one: "{count} attivo",
    many: "{count} attivi",
    other: "{count} attivi",
  },
  "chat.presence.nearby": {
    one: "{count} nelle vicinanze",
    many: "{count} nelle vicinanze",
    other: "{count} nelle vicinanze",
  },
  "chat.presence.members": {
    one: "{count} membro",
    many: "{count} membri",
    other: "{count} membri",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Ponte mesh attivo · {count} persona dall’altra parte del ponte",
    many: "Ponte mesh attivo · {count} persone dall’altra parte del ponte",
    other: "Ponte mesh attivo · {count} persone dall’altra parte del ponte",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Saldo distribuito su {count} mint. Spostalo su uno solo.",
    many: "Saldo distribuito su {count} mint. Spostalo su uno solo.",
    other: "Saldo distribuito su {count} mint. Spostalo su uno solo.",
  },
  "wallet.mint.remove_pending": {
    one: "{count} pagamento presso {mint} non è ancora concluso. Rimuovere il mint lo abbandona, insieme a tutto ciò che potrebbe ancora restituire.",
    many: "{count} pagamenti presso {mint} non sono ancora conclusi. Rimuovere il mint li abbandona, insieme a tutto ciò che potrebbero ancora restituire.",
    other:
      "{count} pagamenti presso {mint} non sono ancora conclusi. Rimuovere il mint li abbandona, insieme a tutto ciò che potrebbero ancora restituire.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} ricarica in attesa di pagamento. Viene ricontrollata a ogni apertura dell’app.",
    many: "{count} ricariche in attesa di pagamento. Vengono ricontrollate a ogni apertura dell’app.",
    other:
      "{count} ricariche in attesa di pagamento. Vengono ricontrollate a ogni apertura dell’app.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Recuperata {count} moneta non spesa da {mints}.",
    many: "Recuperate {count} monete non spese da {mints}.",
    other: "Recuperate {count} monete non spese da {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} moneta trovata è già in questo portafoglio, quindi non è stata contata di nuovo.",
    many: "{count} monete trovate sono già in questo portafoglio, quindi non sono state contate di nuovo.",
    other:
      "{count} monete trovate sono già in questo portafoglio, quindi non sono state contate di nuovo.",
  },
  "wallet.backup.already_spent": {
    one: "È stata trovata {count} moneta, ma era già spesa, quindi non è stato accreditato nulla. È normale: ogni moneta che hai speso resta nei registri conservati dal mint.",
    many: "Sono state trovate {count} monete, ma erano già spese, quindi non è stato accreditato nulla. È normale: ogni moneta che hai speso resta nei registri conservati dal mint.",
    other:
      "Sono state trovate {count} monete, ma erano già spese, quindi non è stato accreditato nulla. È normale: ogni moneta che hai speso resta nei registri conservati dal mint.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Mostra altri {count}",
    many: "Mostra altri {count}",
    other: "Mostra altri {count}",
  },
  "wallet.activity.show_more_a11y": {
    one: "Mostra {count} altro pagamento",
    many: "Mostra altri {count} pagamenti",
    other: "Mostra altri {count} pagamenti",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} non confermato",
    many: "{count} non confermati",
    other: "{count} non confermati",
  },
  "wallet.send.stale_fee_note": {
    one: "Le commissioni sono state controllate {count} giorno fa. Se da allora questo mint ha alzato la sua, l’invio potrebbe costare un po’ di più.",
    many: "Le commissioni sono state controllate {count} giorni fa. Se da allora questo mint ha alzato la sua, l’invio potrebbe costare un po’ di più.",
    other:
      "Le commissioni sono state controllate {count} giorni fa. Se da allora questo mint ha alzato la sua, l’invio potrebbe costare un po’ di più.",
  },
  "wallet.spent_removed_detail": {
    one: "{count} moneta era già spesa ed è stata rimossa.",
    many: "{count} monete erano già spese e sono state rimosse.",
    other: "{count} monete erano già spese e sono state rimosse.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "{count} collegamento radio aperto",
    many: "{count} collegamenti radio aperti",
    other: "{count} collegamenti radio aperti",
  },
  "settings.general.undo_seconds": {
    one: "{count} secondo",
    many: "{count} secondi",
    other: "{count} secondi",
  },
  "settings.network.custom_added": {
    one: "{count} di {max} aggiunto",
    many: "{count} di {max} aggiunti",
    other: "{count} di {max} aggiunti",
  },
  "settings.network.relay_limit": {
    one: "Puoi aggiungere {count} relay. Rimuovilo per aggiungerne un altro.",
    many: "Puoi aggiungere {count} relay. Rimuovine uno per aggiungerne un altro.",
    other:
      "Puoi aggiungere {count} relay. Rimuovine uno per aggiungerne un altro.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} trasferimento",
    many: "{count} trasferimenti",
    other: "{count} trasferimenti",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} per cento. Apri la conversazione.",
    many: "{label}, {count} per cento. Apri la conversazione.",
    other: "{label}, {count} per cento. Apri la conversazione.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Qualcuno nelle vicinanze",
    one: "{count} persona nelle vicinanze",
    many: "{count} persone nelle vicinanze",
    other: "{count} persone nelle vicinanze",
  },
};

export const it = { strings, plurals };

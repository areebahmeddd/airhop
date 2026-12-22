// el: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Πίσω",
  "common.close": "Κλείσιμο",
  "common.cancel": "Ακύρωση",
  "common.ok": "OK",
  "common.done": "Τέλος",
  "common.continue": "Συνέχεια",
  "common.try_again": "Επανάληψη",
  "common.camera_failed": "Δεν ήταν δυνατό το άνοιγμα της κάμερας",
  "common.add": "Προσθήκη",
  "common.remove": "Αφαίρεση",
  "common.delete": "Διαγραφή",
  "common.copy": "Αντιγραφή",
  "common.copied": "Αντιγράφηκε",
  "common.share": "Κοινοποίηση",
  "common.settings": "Ρυθμίσεις",
  "common.on": "Ενεργό",
  "common.off": "Ανενεργό",

  // ---- Dates ----
  "format.today": "Σήμερα",
  "format.yesterday": "Χθες",
  "format.just_now": "μόλις τώρα",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Συνομιλίες",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Πορτοφόλι",
  "nav.tab.profile": "Εσείς",
  "a11y.tab.new_peers": "{label}, νέο άτομο κοντά",
  "nav.notifications": "Ειδοποιήσεις",
  "chat.subtab.channels": "Κανάλια",
  "chat.subtab.direct": "Προσωπικά",
  "chat.subtab.dms": "Προσωπικά μηνύματα",
  "chat.search.placeholder": "Αναζήτηση συνομιλιών…",
  "chat.search.a11y": "Αναζήτηση συνομιλιών και μηνυμάτων",
  "chat.search.close": "Κλείσιμο αναζήτησης",
  "chat.search.clear": "Εκκαθάριση αναζήτησης",
  "chat.filter.a11y": "Φιλτράρισμα συνομιλιών",
  "chat.filter.all": "Όλες",
  "chat.filter.unread": "Αδιάβαστες",
  "chat.filter.groups": "Ομάδες",
  "chat.filter.verified": "Επαληθευμένες",
  "chat.filter.nearby": "Κοντά",
  "chat.filter.private": "Ιδιωτικές",
  "chat.filter.none": "Καμία συνομιλία δεν ταιριάζει σε αυτό το φίλτρο",
  "mesh.view.radar": "Προβολή ραντάρ",
  "mesh.view.list": "Προβολή λίστας",
  "mesh.view.radar_short": "Ραντάρ",
  "mesh.view.list_short": "Λίστα",

  // ---- Legal document names ----
  "legal.last_updated": "Τελευταία ενημέρωση: {date}",
  "legal.terms": "Όροι παροχής υπηρεσιών",
  "legal.privacy": "Πολιτική απορρήτου",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Ιδιωτική επικοινωνία μέσω mesh",
  "onboarding.welcome.cta": "Έναρξη",
  "onboarding.welcome.cta_hint":
    "Αποδεχτείτε τους παρακάτω όρους για να συνεχίσετε",
  "onboarding.welcome.consent_a11y":
    "Αποδοχή των Όρων παροχής υπηρεσιών και της Πολιτικής απορρήτου",
  "onboarding.welcome.open_terms": "Άνοιγμα των Όρων παροχής υπηρεσιών",
  "onboarding.welcome.open_privacy": "Άνοιγμα της Πολιτικής απορρήτου",
  "onboarding.welcome.consent":
    "Πατώντας «{cta}», αποδέχεστε τα εξής: {terms} και {privacy}.",
  "onboarding.welcome.transfer": "Μεταφορά από άλλο τηλέφωνο",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Δημιουργία της ταυτότητάς σας",
  "onboarding.identity.body":
    "Δημιουργούνται τα κρυπτογραφικά σας κλειδιά σε αυτή τη συσκευή.\nΤίποτα δεν αποστέλλεται πουθενά.",
  "onboarding.identity.failed_heading":
    "Δεν ήταν δυνατή η δημιουργία των κλειδιών σας",
  "onboarding.identity.failed_body":
    "Αυτή η συσκευή δεν επέτρεψε στο Airhop να τα αποθηκεύσει με ασφάλεια. Δοκιμάστε ξανά ή επανεκκινήστε το τηλέφωνο και ανοίξτε ξανά το Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Βήματα: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Δημιουργία στατικού ζεύγους κλειδιών X25519",
  "onboarding.identity.step.ed25519":
    "Δημιουργία ζεύγους κλειδιών υπογραφής Ed25519",
  "onboarding.identity.step.keychain":
    "Αποθήκευση κλειδιών στον χώρο κλειδιών του συστήματος",
  "onboarding.identity.step.peer_id": "Παραγωγή αναγνωριστικού mesh",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Το όνομά σας στο mesh",
  "onboarding.username.peer_id": "Αναγνωριστικό mesh",
  "onboarding.username.card_full_a11y":
    "Το όνομά σας στο mesh είναι {username}. Αναγνωριστικό mesh {peerID}. Αλγόριθμος: {algorithm}. Αποθήκευση: {storage}. Απαιτούμενος λογαριασμός: {account}.",
  "onboarding.username.explanation":
    "Αυτό το όνομα χρήστη προκύπτει ντετερμινιστικά από το δημόσιο κλειδί σας. Είναι ίδιο σε κάθε συσκευή που βλέπει το αναγνωριστικό mesh σας.",
  "onboarding.username.cta": "Είσοδος στο Airhop",
  "onboarding.username.prop.algorithm": "Αλγόριθμος",
  "onboarding.username.prop.storage": "Αποθήκευση",
  "onboarding.username.prop.storage_value": "Μόνο χώρος κλειδιών συστήματος",
  "onboarding.username.prop.account": "Απαιτούμενος λογαριασμός",
  "onboarding.username.prop.account_value": "Κανένας",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Μεταφορά από άλλο τηλέφωνο",
  "onboarding.transfer.preparing": "Προετοιμασία",
  "onboarding.transfer.scan_heading":
    "Σαρώστε αυτόν τον κωδικό με το παλιό σας τηλέφωνο",
  "onboarding.transfer.step_open": "Ανοίξτε το Airhop στο παλιό σας τηλέφωνο",
  "onboarding.transfer.step_go":
    "Ανοίξτε την καρτέλα {tab} και μετά την επιλογή {row}",
  "onboarding.transfer.step_scan": "Στρέψτε το προς αυτόν τον κωδικό",
  "onboarding.transfer.network_note":
    "Και τα δύο τηλέφωνα χρειάζονται το ίδιο Wi-Fi ή ένα σημείο πρόσβασης. Τίποτα δεν περνά από το διαδίκτυο.",
  "onboarding.transfer.qr_a11y":
    "Κωδικός μεταφοράς. Σαρώστε τον με το Airhop στο παλιό σας τηλέφωνο.",
  "onboarding.transfer.offline_title": "Σύνδεση σε Wi-Fi",
  "onboarding.transfer.offline_body":
    "Συνδέστε και τα δύο τηλέφωνα στο ίδιο Wi-Fi ή ενεργοποιήστε το σημείο πρόσβασης στο ένα και συνδεθείτε σε αυτό από το άλλο. Δεν χρειάζεται διαδίκτυο.",
  "onboarding.transfer.incoming": "Μεταφορά: {name}",
  "onboarding.transfer.confirm_title": "Ελέγξτε το παλιό σας τηλέφωνο",
  "onboarding.transfer.confirm_body":
    "Το παλιό σας τηλέφωνο πρέπει να δείχνει τις ίδιες λέξεις. Αν δείχνει διαφορετικές λέξεις ή καμία, επιλέξτε «Ακύρωση».",
  "onboarding.transfer.confirm_cta": "Ταιριάζουν",
  "onboarding.transfer.waiting_old":
    "Πατήστε «{action}» στο παλιό σας τηλέφωνο",
  "onboarding.transfer.receiving": "Λήψη {percent}%",
  "onboarding.transfer.saving": "Αποθήκευση σε αυτό το τηλέφωνο",
  "onboarding.transfer.releasing": "Ολοκλήρωση στο παλιό σας τηλέφωνο",
  "onboarding.transfer.keep_open":
    "Κρατήστε και τα δύο τηλέφωνα ανοιχτά μέχρι να ολοκληρωθεί.",
  "onboarding.transfer.check_title": "Ελέγξτε το παλιό σας τηλέφωνο",
  "onboarding.transfer.check_body":
    "Όλα βρίσκονται πλέον σε αυτό το τηλέφωνο. Πριν συνεχίσετε, βεβαιωθείτε ότι το παλιό σας τηλέφωνο δείχνει ότι διαγράφηκε πλήρως ή επιλέξτε σε αυτό «Πλήρης διαγραφή αυτού του τηλεφώνου».",
  "onboarding.transfer.failed_title": "Η μεταφορά δεν ολοκληρώθηκε",
  "onboarding.transfer.failed_canceled":
    "Η μεταφορά ακυρώθηκε στο παλιό σας τηλέφωνο. Δεν αποθηκεύτηκε τίποτα εδώ.",
  "onboarding.transfer.failed_interrupted":
    "Η σύνδεση διακόπηκε. Δεν αποθηκεύτηκε τίποτα εδώ.",
  "onboarding.transfer.failed_storage":
    "Αυτό το τηλέφωνο δεν μπόρεσε να αποθηκεύσει όσα έφτασαν, οπότε δεν κρατήθηκε τίποτα.",
  "onboarding.transfer.failed_incompatible":
    "Το παλιό σας τηλέφωνο έχει νεότερη έκδοση του Airhop. Ενημερώστε αυτό το τηλέφωνο και δοκιμάστε ξανά.",
  "onboarding.transfer.failed_unavailable":
    "Αυτό το τηλέφωνο δεν μπορεί να ανοίξει σύνδεση τοπικού δικτύου.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Καλώς ήρθατε στο Airhop!",
  "onboarding.hello.p1":
    "Το Airhop βασίζεται στο bitchat και είναι ένα ανεξάρτητο προσωπικό έργο ανοιχτού κώδικα. Δεν συνδέεται με το έργο bitchat ούτε έχει την έγκρισή του, και δεν μιμείται καμία υπάρχουσα εφαρμογή ή υπηρεσία. Είναι απλώς κάτι που μου αρέσει να φτιάχνω και να μοιράζομαι με την κοινότητα.",
  "onboarding.hello.p2":
    "Αυτή είναι η πρώτη έκδοση για iOS και Android, οπότε, αν και τη δοκίμασα με φίλους, πιθανότατα θα συναντήσετε μερικά σφάλματα. Αν συμβεί αυτό ή αν έχετε μια ιδέα για κάποια λειτουργία, θα χαρώ πολύ να τα ακούσω. Ανοίξτε ένα issue στο {github} ή στείλτε μου email στο {email}.",
  "onboarding.hello.p3":
    "Αν το Airhop σας φαίνεται χρήσιμο, σκεφτείτε να αφήσετε ένα αστέρι στο {github} ή μια κριτική στο {store}. Έτσι περισσότεροι άνθρωποι ανακαλύπτουν το έργο. Ευχαριστώ που το δοκιμάζετε!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Πριν σας ρωτήσει το τηλέφωνο",
  "onboarding.primer.lede": "Δείτε τι κάνει η καθεμία άδεια και τι δεν κάνει.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Εντοπίζει κοντινές συσκευές και αναμεταδίδει μηνύματα μεταξύ τους. Έτσι δημιουργείται το mesh, που λειτουργεί χωρίς σύνδεση στο διαδίκτυο.",
  "onboarding.primer.location.title": "Τοποθεσία",
  "onboarding.primer.location.body":
    "Σας εντάσσει σε κανάλια κοντινών περιοχών, από ένα τετράγωνο έως μια περιοχή. Το Airhop δεν σας παρακολουθεί ποτέ και η ακριβής τοποθεσία σας δεν φεύγει ποτέ από τη συσκευή σας.",
  "onboarding.primer.notifications.title": "Ειδοποιήσεις",
  "onboarding.primer.notifications.body":
    "Λαμβάνετε ειδοποιήσεις για νέα μηνύματα ακόμη και όταν η εφαρμογή είναι κλειστή. Οι ειδοποιήσεις δημιουργούνται τοπικά στη συσκευή σας, χωρίς συμμετοχή διακομιστή.",
  "onboarding.primer.footnote":
    "Μπορείτε να αρνηθείτε. Τα μηνύματα εξακολουθούν να ταξιδεύουν μέσω διαδικτύου και μπορείτε να αλλάξετε γνώμη αργότερα στις Ρυθμίσεις.",
  "onboarding.primer.cta_a11y": "Συνέχεια στα αιτήματα αδειών",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Πρόσβαση στο Bluetooth",
  "permission.bluetooth.purpose":
    "για να εντοπίζετε κοντινές συσκευές μέσω του mesh",
  "permission.location.label": "Πρόσβαση στην τοποθεσία",
  "permission.location.purpose":
    "για να φτάνετε σε κανάλια τοποθεσίας πέρα από την εμβέλεια Bluetooth",
  "permission.open_settings": "Άνοιγμα Ρυθμίσεων",
  "permission.not_now": "Όχι τώρα",
  "permission.blocked_title": "{label}: ανενεργή",
  "permission.blocked_body": "Ενεργοποιήστε τη στις Ρυθμίσεις {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Κάτι πήγε στραβά",
  "error.boundary.body":
    "Το Airhop αντιμετώπισε ένα απρόσμενο πρόβλημα και χρειάστηκε να σταματήσει αυτό που εμφάνιζε.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title":
    "Δεν είναι δυνατό το άνοιγμα των κλειδιών σας",
  "launch.keys_unreadable_body":
    "Το τηλέφωνό σας δεν ξεκλείδωσε τα κλειδιά του Airhop. Ξεκλειδώστε το και δοκιμάστε ξανά.",
  "launch.start_over": "Πλήρης διαγραφή και νέα αρχή",
  "launch.start_over_confirm_title": "Πλήρης διαγραφή αυτού του τηλεφώνου;",
  "launch.start_over_confirm_body":
    "Η ταυτότητα, τα μηνύματα, οι επαφές και το πορτοφόλι σας σε αυτό το τηλέφωνο καταστρέφονται και ξεκινάτε ξανά ως νέο άτομο. Αυτή η ενέργεια δεν αναιρείται.",

  // ---- App lock ----
  "lock.title": "Το Airhop είναι κλειδωμένο",
  "lock.body": "Ξεκλειδώστε το με το κλείδωμα οθόνης του τηλεφώνου σας.",
  "lock.unlock": "Ξεκλείδωμα",
  "lock.auth_prompt": "Επιβεβαιώστε ότι είστε εσείς για να ανοίξετε το Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Προεπιλεγμένα κανάλια",
  "chat.channels.yours": "Τα κανάλια σας",
  "chat.channels.none": "Δεν υπάρχουν κανάλια ακόμη",
  "chat.channels.none_hint":
    "Πατήστε {plus} επάνω για να συμμετάσχετε σε ένα ή να δημιουργήσετε ένα.",
  "chat.channels.none_desc":
    "Δεν υπάρχουν κανάλια ακόμη. Χρησιμοποιήστε το κουμπί προσθήκης στην κεφαλίδα για να συμμετάσχετε σε ένα ή να δημιουργήσετε ένα.",
  "chat.channels.show_fewer": "Εμφάνιση λιγότερων προεπιλεγμένων καναλιών",
  "chat.channels.show_less": "Λιγότερα",
  "chat.channels.info": "Πληροφορίες καναλιού",
  "chat.channels.pin": "Καρφίτσωμα καναλιού",
  "chat.channels.unpin": "Ξεκαρφίτσωμα καναλιού",
  "chat.channels.mute": "Σίγαση καναλιού",
  "chat.channels.unmute": "Κατάργηση σίγασης καναλιού",
  "chat.channels.leave": "Αποχώρηση από το κανάλι",
  "chat.channels.leave_confirm": "Αποχώρηση",
  "chat.channels.clear_body":
    "Διαγραφή όλων των μηνυμάτων στο κανάλι {name}; Αυτή η ενέργεια δεν αναιρείται.",
  "chat.channels.leave_body":
    "Αποχώρηση από το κανάλι {name}; Θα σταματήσετε να λαμβάνετε τα μηνύματά του και το ιστορικό του αφαιρείται από αυτή τη συσκευή.",
  "chat.channels.more_options": "Περισσότερες επιλογές για το κανάλι {name}",
  "chat.channels.row_hint":
    "Πατήστε δύο φορές και κρατήστε για περισσότερες επιλογές",
  "chat.channels.teleported_tag": "{level}  ·  από απόσταση",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Εκκαθάριση συνομιλίας",
  "chat.dm.remove_contact": "Αφαίρεση επαφής",
  "chat.dm.block": "Αποκλεισμός αυτού του ατόμου",
  "chat.dm.block_confirm": "Αποκλεισμός",
  "chat.dm.delete": "Διαγραφή συνομιλίας",
  "chat.dm.delete_body":
    "Η συνομιλία αφαιρείται από τη λίστα σας και τα μηνύματά της διαγράφονται. Η επαφή διατηρείται και ένα νέο μήνυμα από αυτήν ξεκινά νέα συνομιλία.",
  "chat.dm.in_range": "εντός εμβέλειας",
  "chat.dm.row_hint":
    "Πατήστε δύο φορές και κρατήστε για περισσότερες επιλογές",
  "chat.dm.none": "Δεν υπάρχουν προσωπικά μηνύματα",
  "chat.dm.none_desc":
    "Μεταβείτε στην καρτέλα Mesh και πατήστε σε ένα άτομο για να ξεκινήσετε κρυπτογραφημένο προσωπικό μήνυμα.",
  "chat.dm.contact_info": "Πληροφορίες επαφής",
  "chat.group.info": "Πληροφορίες ομάδας",
  "chat.dm.pin": "Καρφίτσωμα συνομιλίας",
  "chat.dm.unpin": "Ξεκαρφίτσωμα συνομιλίας",
  "chat.dm.mute": "Σίγαση συνομιλίας",
  "chat.dm.unmute": "Κατάργηση σίγασης συνομιλίας",
  "chat.dm.clear_body":
    "Διαγραφή όλων των μηνυμάτων με {name}; Αυτή η ενέργεια δεν αναιρείται.",
  "chat.dm.remove_contact_body":
    "Αφαίρεση της επαφής {name}; Η συνομιλία διαγράφεται και η επαφή ξεχνιέται. Το άτομο μπορεί ακόμη να επικοινωνήσει μαζί σας αν σας στείλει ξανά μήνυμα.",
  "chat.dm.block_body":
    "Αποκλεισμός του ατόμου {name}; Δεν θα βλέπετε αυτό το άτομο στην καρτέλα Mesh ούτε θα λαμβάνετε μηνύματά του, ακόμη κι αν βρίσκεται κοντά.",
  "chat.dm.more_options": "Περισσότερες επιλογές για {name}",
  "chat.dm.remove_contact_short": "Αφαίρεση επαφής",
  "chat.dm.block_short": "Αποκλεισμός επαφής",
  "chat.dm.signing_key_refused":
    "Κάποιος παρουσίασε διαφορετικό κλειδί για την επαφή {name} και το Airhop το απέρριψε. Αυτή η συνομιλία διατηρεί το κλειδί που είχε ήδη.",
  "chat.dm.delete_short": "Διαγραφή συνομιλίας",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Εκκαθάριση μηνυμάτων",
  "chat.clear_confirm": "Εκκαθάριση",
  "chat.group_badge": "Ομάδα",
  "chat.more": "Περισσότερα",
  "chat.no_messages": "Δεν υπάρχουν μηνύματα ακόμη",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Πρόχειρο: {draft}",
  "chat.presence.nearby_none": "Κανείς κοντά",
  "chat.presence.active_none": "Κανείς ενεργός",
  "chat.you": "Εσείς",
  "chat.a11y.channel": "Κανάλι {name}",
  "chat.a11y.group": "Ομάδα {name}",
  "chat.a11y.muted": "σε σίγαση",
  "chat.a11y.pinned": "στα καρφιτσωμένα",
  "chat.pin_limit": "Μπορείτε να καρφιτσώσετε έως {max} συνομιλίες",
  "chat.pin_limit_body": "Ξεκαρφιτσώστε μία για να ελευθερωθεί χώρος.",

  // ---- Chats: start something new ----
  "chat.new.title": "Ξεκινήστε κάτι νέο",
  "chat.new.channel": "Δημιουργία ιδιωτικού καναλιού",
  "chat.new.channel_label": "Ιδιωτικό κανάλι",
  "chat.new.channel_desc":
    "Ένα δωμάτιο στο οποίο μπορεί να συμμετάσχει όποιος έχει τον σύνδεσμο. Δημιουργήστε ένα ή συμμετάσχετε με έναν σύνδεσμο που σας στάλθηκε.",
  "chat.new.group": "Δημιουργία ιδιωτικής ομάδας",
  "chat.new.group_label": "Ιδιωτική ομάδα",
  "chat.new.group_desc":
    "Επιλέξτε συγκεκριμένα άτομα. Έως 64. Μέσω Bluetooth και μέσω διαδικτύου όταν είναι ενεργό.",
  "chat.new.place": "Μετάβαση σε ένα μέρος μέσω geohash",
  "chat.new.place_label": "Μετάβαση σε ένα μέρος",
  "chat.new.place_desc":
    "Ανοίξτε ένα κανάλι τοποθεσίας οπουδήποτε μέσω του geohash του.",
  "chat.new.reach": "Εμβέλεια",
  "chat.new.reach_internet": "Φτάνει στα μέλη μέσω Bluetooth και διαδικτύου.",
  "chat.new.reach_mesh":
    "Λειτουργεί εντός εμβέλειας Bluetooth, όχι μέσω διαδικτύου.",
  "chat.new.reach_internet_desc":
    "Φτάνει στα μέλη και μέσω διαδικτύου. Οι διακομιστές μπορούν να δουν ότι το κανάλι είναι ενεργό, ποτέ όμως τα μηνύματά του ή ποιοι συμμετέχουν.",
  "chat.new.reach_mesh_desc":
    "Μένει στο τοπικό mesh. Το πιο ιδιωτικό, τίποτα δεν βγαίνει από την εμβέλεια Bluetooth.",
  "chat.new.join_link": "Συμμετοχή σε ιδιωτικό κανάλι με σύνδεσμο πρόσκλησης",
  "chat.new.back_to_chooser": "Πίσω στην επιλογή",
  "chat.new.create_channel": "Δημιουργία καναλιού",
  "chat.new.name_required": "Εισαγάγετε πρώτα όνομα καναλιού",
  "chat.new.name_taken": "Αυτό το όνομα χρησιμοποιείται ήδη",
  "chat.new.create": "Δημιουργία",
  "chat.new.e2ee":
    "Με κρυπτογράφηση από άκρο σε άκρο. Μόνο τα μέλη μπορούν να διαβάσουν τα μηνύματα.",
  "chat.new.invite_only":
    "Μόνο με πρόσκληση. Όποιος λάβει από εσάς τον σύνδεσμο μπορεί να συμμετάσχει. Παραμένει κρυφό από όλους τους άλλους, ακόμη και από άτομα κοντά.",
  "chat.new.name_exists": "Υπάρχει ήδη κανάλι με αυτό το όνομα.",
  "chat.new.reach_bluetooth_chip": "Μόνο Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + Διαδίκτυο",
  "chat.new.have_link": "Συμμετοχή με σύνδεσμο πρόσκλησης",

  // ---- Chats: join by link ----
  "chat.join.title": "Συμμετοχή με σύνδεσμο",
  "chat.join.not_airhop": "Αυτός δεν είναι σύνδεσμος Airhop.",
  "chat.join.reach_internet": "Φτάνει στα μέλη μέσω Bluetooth και διαδικτύου.",
  "chat.join.reach_mesh": "Μένει εντός εμβέλειας Bluetooth.",
  "chat.join.contact_card":
    "Ένας κωδικός επαφής. Προσθέτει το άτομο στις επαφές σας και ανοίγει τη συνομιλία.",
  "chat.join.unverified": "Δεν ήταν δυνατή η επαλήθευση αυτού του συνδέσμου",
  "chat.join.unverified_body":
    "Ο κωδικός επαφής δεν ταιριάζει με τα δικά του κλειδιά, οπότε δεν προστέθηκε. Ζητήστε από το άτομο να στείλει νέο.",
  "chat.join.paste": "Επικόλληση από το πρόχειρο",
  "chat.join.join": "Συμμετοχή",
  "chat.join.public_channel":
    "Δημόσιο κανάλι {name}. Όποιος βρίσκεται κοντά μπορεί να το διαβάσει.",
  "chat.join.private_channel": "Ιδιωτικό κανάλι {name}. {reach}",
  "chat.join.dm_with": "Προσωπικό μήνυμα με {name}.",
  "chat.join.joined_as": "Συμμετοχή ως {name}",
  "chat.join.name_clash_body":
    "Συμμετέχετε ήδη σε ένα διαφορετικό κανάλι {name}. Τα ονόματα καναλιών είναι απλώς ετικέτες, οπότε αυτή η πρόσκληση άνοιξε ξεχωριστό κανάλι και εκείνο στο οποίο συμμετείχατε δεν άλλαξε.",
  "chat.join.paste_hint":
    "Ένας σύνδεσμος Airhop ξεκινά με airhop://. Επικολλήστε έναν εδώ ή ελέγξτε αυτόν που συμπλήρωσε ένας σύνδεσμος που πατήσατε.",
  "chat.join.key_note":
    "Μια πρόσκληση σε ιδιωτικό κανάλι περιέχει το κλειδί, οπότε η συμμετοχή είναι άμεση και δεν ζητείται τίποτα από κανέναν άλλον.",
  "chat.join.offline_note":
    "Λειτουργεί εκτός σύνδεσης. Ο σύνδεσμος διαβάζεται σε αυτή τη συσκευή και το κανάλι φτάνει όπως το ρύθμισε ο δημιουργός του.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Δεν ήταν δυνατό το άνοιγμα αυτού του κελιού. Δοκιμάστε ξανά σε λίγο.",
  "chat.jump.title": "Μετάβαση σε ένα μέρος",
  "chat.jump.globe": "Επιλογή στην υδρόγειο",
  "chat.jump.globe_note":
    "Περιστρέψτε την προς οποιοδήποτε μέρος. Λειτουργεί εκτός σύνδεσης.",
  "chat.jump.saved": "Αποθηκευμένα μέρη",
  "chat.jump.nearby": "Κοντά",
  "chat.jump.anywhere":
    "Ανοίξτε ένα δημόσιο κανάλι τοποθεσίας οπουδήποτε, ακόμη και σε μέρος όπου δεν βρίσκεστε.",
  "chat.jump.geohash_note":
    "Εισαγάγετε το geohash του. Όσοι η τοποθεσία τους πέφτει σε αυτό το κελί μοιράζονται το κανάλι.",
  "chat.jump.teleport_note":
    "Εμφανίζεστε από απόσταση, όχι κοντά. Φτάνει μόνο μέσω διαδικτύου.",
  "chat.jump.level_cell": "Κελί: {level}",
  "chat.jump.already_here":
    "Βρίσκεστε ήδη εδώ. Η «Μετάβαση» ανοίγει το κανάλι σας «{name}».",
  "chat.jump.dir.n": "Β",
  "chat.jump.dir.ne": "ΒΑ",
  "chat.jump.dir.e": "Α",
  "chat.jump.dir.se": "ΝΑ",
  "chat.jump.dir.s": "Ν",
  "chat.jump.dir.sw": "ΝΔ",
  "chat.jump.dir.w": "Δ",
  "chat.jump.dir.nw": "ΒΔ",
  "chat.jump.open_n": "Άνοιγμα του κελιού στα βόρεια",
  "chat.jump.open_ne": "Άνοιγμα του κελιού στα βορειοανατολικά",
  "chat.jump.open_e": "Άνοιγμα του κελιού στα ανατολικά",
  "chat.jump.open_se": "Άνοιγμα του κελιού στα νοτιοανατολικά",
  "chat.jump.open_s": "Άνοιγμα του κελιού στα νότια",
  "chat.jump.open_sw": "Άνοιγμα του κελιού στα νοτιοδυτικά",
  "chat.jump.open_w": "Άνοιγμα του κελιού στα δυτικά",
  "chat.jump.open_nw": "Άνοιγμα του κελιού στα βορειοδυτικά",
  "chat.jump.open_place": "Άνοιγμα: {name}",
  "chat.jump.remove_place": "Αφαίρεση του μέρους {name} από τα αποθηκευμένα",
  "chat.jump.go": "Μετάβαση",
  "chat.jump.how":
    "Για να βρείτε ένα geohash: ανοίξτε ένα κανάλι τοποθεσίας > πατήστε το όνομά του > αντιγράψτε το από εκεί.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Σύρετε για περιστροφή · τσιμπήστε για ζουμ · πατήστε για εστίαση",
  "chat.globe.zoom_in": "Μεγεθύνετε για να επιλέξετε κελί",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Μετάβαση σε {cell}",
  "chat.globe.larger": "Μεγαλύτερο κελί",
  "chat.globe.smaller": "Μικρότερο κελί",
  "chat.globe.label": "Υδρόγειος, κέντρο: {cell}",
  "chat.globe.adjust":
    "Σύρετε προς τα πάνω ή προς τα κάτω για να αλλάξετε το μέγεθος του κελιού",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Δεν ήταν δυνατό να φτάσει σε όλα τα μέλη. Δοκιμάστε ξανά όταν βρίσκονται κοντά.",
  "chat.group.you_were_added": "Προστεθήκατε στην ομάδα {name}.",
  "chat.timer.you_set_1": "Ορίσατε τα μηνύματα που εξαφανίζονται σε 1 ημέρα",
  "chat.timer.you_set_7": "Ορίσατε τα μηνύματα που εξαφανίζονται σε 7 ημέρες",
  "chat.timer.you_set_30": "Ορίσατε τα μηνύματα που εξαφανίζονται σε 30 ημέρες",
  "chat.timer.you_off": "Απενεργοποιήσατε τα μηνύματα που εξαφανίζονται",
  "chat.timer.you_set_local_1":
    "Ορίσατε τα μηνύματα που εξαφανίζονται σε 1 ημέρα σε αυτό το τηλέφωνο",
  "chat.timer.you_set_local_7":
    "Ορίσατε τα μηνύματα που εξαφανίζονται σε 7 ημέρες σε αυτό το τηλέφωνο",
  "chat.timer.you_set_local_30":
    "Ορίσατε τα μηνύματα που εξαφανίζονται σε 30 ημέρες σε αυτό το τηλέφωνο",
  "chat.timer.you_off_local":
    "Απενεργοποιήσατε τα μηνύματα που εξαφανίζονται σε αυτό το τηλέφωνο",
  "chat.timer.peer_set_1":
    "{name} όρισε τα μηνύματα που εξαφανίζονται σε 1 ημέρα",
  "chat.timer.peer_set_7":
    "{name} όρισε τα μηνύματα που εξαφανίζονται σε 7 ημέρες",
  "chat.timer.peer_set_30":
    "{name} όρισε τα μηνύματα που εξαφανίζονται σε 30 ημέρες",
  "chat.timer.peer_off": "{name} απενεργοποίησε τα μηνύματα που εξαφανίζονται",
  "chat.timer.sheet_shared":
    "Για μηνύματα που στέλνονται από εδώ και πέρα, και στα δύο τηλέφωνα. Η αντίστροφη μέτρηση για το καθένα ξεκινά από τη στιγμή που στέλνεται στο τηλέφωνο του αποστολέα και από τη στιγμή που διαβάζεται για πρώτη φορά στο άλλο. Τα στιγμιότυπα οθόνης δεν μπορούν να αποτραπούν.",
  "chat.timer.sheet_pending":
    "Ορίστηκε σε αυτό το τηλέφωνο. Θα φτάσει στο άτομο {name} την επόμενη φορά που θα συνδεθείτε και μετά θα ισχύσει και στα δύο τηλέφωνα.",
  "chat.timer.sheet_bitchat":
    "Μόνο σε αυτό το τηλέφωνο. Η εφαρμογή του ατόμου {name} δεν υποστηρίζει κοινά χρονόμετρα.",
  "chat.timer.sheet_local":
    "Μόνο σε αυτό το τηλέφωνο προς το παρόν. Αν η εφαρμογή του ατόμου {name} υποστηρίζει κοινά χρονόμετρα, η ρύθμιση θα φτάσει σε αυτό την επόμενη φορά που θα συνδεθείτε.",
  "chat.group.invited": "Έχετε πρόσκληση στην ομάδα {name}.",
  "chat.group.invited_you": "Σας προσκάλεσε στην ομάδα {name}",
  "chat.group.decline": "Απόρριψη",
  "chat.group.decline_title": "Απόρριψη της πρόσκλησης στην ομάδα {name};",
  "chat.group.decline_body":
    "Το άτομο {name} δεν είναι στις επαφές σας. Αποκλείστε το επίσης και δεν θα λαμβάνετε ξανά προσκλήσεις ή μηνύματα από αυτό.",
  "chat.group.decline_block": "Απόρριψη και αποκλεισμός",
  "chat.group.you_were_removed":
    "Αφαιρεθήκατε από την ομάδα {name}. Δεν μπορείτε πλέον να διαβάζετε ή να στέλνετε μηνύματα εδώ.",
  "chat.group.removed_you": "Σας αφαίρεσε από την ομάδα {name}",
  "chat.group.add_failed": "Δεν ήταν δυνατή η προσθήκη",
  "chat.group.add_failed_body":
    "Δεν άλλαξε τίποτα. Είτε τα άτομα δεν είναι προσβάσιμα αυτή τη στιγμή, είτε η ομάδα είναι πλήρης με 64 μέλη, είτε δεν τη δημιουργήσατε εσείς.",
  "chat.group.remove_failed": "Δεν ήταν δυνατή η αφαίρεση",
  "chat.group.remove_failed_body":
    "Δεν άλλαξε τίποτα. Μόνο το άτομο που δημιούργησε την ομάδα μπορεί να αλλάξει ποιοι συμμετέχουν σε αυτήν.",
  "chat.group.leave_creator_body":
    "Αποχώρηση από την ομάδα {name}; Δημιουργήσατε αυτή την ομάδα και μόνο ο δημιουργός της μπορεί να προσθέτει ή να αφαιρεί μέλη, οπότε μετά την αποχώρησή σας δεν θα μπορεί κανείς. Το ιστορικό της αφαιρείται από αυτή τη συσκευή.",
  "chat.group.e2ee":
    "Με κρυπτογράφηση από άκρο σε άκρο. Μόνο τα μέλη μπορούν να διαβάσουν τα μηνύματα.",
  "chat.group.cap":
    "Έως 64 άτομα, που επιλέγετε εσείς. Δεν υπάρχει σύνδεσμος πρόσκλησης, οπότε κανείς δεν συμμετέχει επειδή του τον προώθησαν.",
  "chat.group.reach":
    "Τα μέλη εντός εμβέλειας Bluetooth λαμβάνουν τα μηνύματα απευθείας. Τα υπόλοιπα τα λαμβάνουν μέσω διαδικτύου όταν είναι ενεργό ή μόλις επιστρέψουν σε εμβέλεια.",
  "chat.group.members_label": "Μέλη",
  "chat.group.none_in_range":
    "Κανείς δεν είναι εντός εμβέλειας. Τα μέλη πρέπει να βρίσκονται κοντά όταν δημιουργείτε την ομάδα.",
  "chat.group.create_title": "Δημιουργία ομάδας",
  "chat.group.name_placeholder": "Όνομα ομάδας",
  "chat.group.create": "Δημιουργία",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Τοπικό mesh · Μόνο Bluetooth",
  "chat.scope.mesh_desc":
    "Φτάνει σε συσκευές εντός εμβέλειας Bluetooth (περίπου 10 έως 100 μέτρα). Δεν απαιτείται διαδίκτυο. Ιδανικό για τοπικό συντονισμό.",
  "chat.scope.block": "Τετράγωνο · ~100m",
  "chat.scope.block_desc":
    "Κάλυψη επιπέδου τετραγώνου. Τα μηνύματα περνούν μέσω γέφυρας από το διαδίκτυο, ώστε να συμμετέχουν και άτομα που είναι κοντά αλλά εκτός εμβέλειας Bluetooth.",
  "chat.scope.neighborhood": "Γειτονιά · ~1km",
  "chat.scope.neighborhood_desc":
    "Κάλυψη γειτονιάς. Με τη βοήθεια διακομιστών, άτομα σε όλη την περιοχή είναι προσβάσιμα ακόμη και χωρίς άμεση σύνδεση Bluetooth.",
  "chat.scope.city": "Πόλη · ~10km",
  "chat.scope.city_desc":
    "Κανάλι για όλη την πόλη. Χρησιμοποιεί διακομιστές διαδικτύου ανά γεωγραφική θέση για να φτάσει σε άτομα σε όλη τη μητροπολιτική περιοχή.",
  "chat.scope.province": "Επαρχία ή πολιτεία · ~100km",
  "chat.scope.province_desc":
    "Κάλυψη επαρχίας ή πολιτείας. Μέσω γέφυρας από το διαδίκτυο, για περιφερειακή εμβέλεια εκατοντάδων χιλιομέτρων.",
  "chat.scope.country": "Χώρα ή περιοχή · ~1000km",
  "chat.scope.country_desc":
    "Κάλυψη σε όλη τη χώρα. Οποιοσδήποτε χρήστης του Airhop ή του bitchat στην περιοχή μπορεί να συμμετάσχει και να διαβάσει μηνύματα.",
  "chat.transport.bluetooth": "Μόνο Bluetooth",
  "chat.transport.both": "Bluetooth + Διαδίκτυο",
  "chat.transport.internet": "Μόνο διαδίκτυο",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Εντολή /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Αποστολή μιας ζεστής αγκαλιάς",
  "chat.cmd.slap_hint": "Χαστούκι με μια μεγάλη πέστροφα",
  "chat.cmd.emote_needs_target":
    "Πείτε σε ποιον, για παράδειγμα /{command} @όνομα",
  "chat.status.sending": "Αποστολή…",
  "chat.status.undo_send": "Αναίρεση αποστολής",
  "chat.status.undo": "Αναίρεση",
  "chat.status.sent": "Στάλθηκε",
  "chat.status.received": "Λήφθηκε",
  "chat.status.failed": "Απέτυχε",
  "chat.status.canceled": "Ακυρώθηκε",
  "chat.status.waiting": "Σε αναμονή",
  "chat.status.sending_short": "Αποστολή",
  "chat.status.receiving": "Λήψη",
  "chat.thread.not_available": "Μη διαθέσιμο εδώ",
  "chat.thread.relay_no_media":
    "Ένας αναμεταδότης μεταφέρει μηνύματα αλλά δεν ανοίγει συνημμένα ή φωνητικά μηνύματα.",
  "chat.thread.private_channel": "Ιδιωτικό κανάλι",
  "chat.thread.location_channel": "Κανάλι τοποθεσίας",
  "chat.thread.public_channel": "Δημόσιο κανάλι",
  "chat.thread.notices": "Ανακοινώσεις για αυτό το κανάλι",
  "chat.thread.invite": "Πρόσκληση ατόμου σε αυτό το κανάλι",
  "chat.thread.location_off": "Τοποθεσία ανενεργή · μόνο προς άτομα κοντά",
  "chat.thread.not_in_range": "Όχι κοντά. Παράδοση μέσω διαδικτύου.",
  "chat.thread.not_nearby":
    "Όχι κοντά. Θα παραδοθεί όταν το άτομο επιστρέψει σε εμβέλεια ή συνδεθεί.",
  "chat.thread.no_keys":
    "Για να στείλετε μήνυμα σε αυτό το άτομο, πρέπει να βρίσκεστε εντός εμβέλειας Bluetooth ή να σαρώσετε τον κωδικό του.",
  "chat.geo.card_received":
    "{name} κοινοποίησε στοιχεία επαφής. Κοινοποιήστε και τα δικά σας για να συνεχίσετε να μιλάτε όταν κάποιος από τους δύο μετακινηθεί.",
  "chat.geo.exchange_complete":
    "Οι επαφές ανταλλάχθηκαν. Τώρα μπορείτε να επικοινωνείτε από οπουδήποτε.",
  "chat.geo.keep_person": "Διατήρηση αυτού του ατόμου",
  "chat.geo.keep_person_desc":
    "Κοινοποιήστε τα στοιχεία επαφής σας για να συνεχίσετε να μιλάτε όταν κάποιος από τους δύο μετακινηθεί. Το άτομο θα μάθει τη μόνιμη ταυτότητά σας.",
  "chat.geo.card_sent": "Κοινοποιήθηκε · αναμονή για τα δικά του",
  "chat.thread.left_cell":
    "Φύγατε από αυτή την περιοχή, οπότε δεν μπορούν να σας βρουν εδώ. Ανταλλάξτε επαφές για να συνεχίσετε να μιλάτε από οπουδήποτε.",
  "chat.thread.no_route":
    "Δεν είναι δυνατό να φτάσει στο άτομο αυτή τη στιγμή. Το μήνυμα θα σταλεί όταν βρεθεί διαδρομή.",
  "chat.thread.empty": "Δεν υπάρχουν μηνύματα ακόμη",
  "chat.thread.empty_desc": "Ξεκινήστε μια κρυπτογραφημένη συνομιλία.",
  "chat.thread.jump_latest": "Μετάβαση στο πιο πρόσφατο μήνυμα",
  "chat.thread.nostr_key": "Δημόσιο κλειδί Nostr",
  "chat.thread.in_range": "Εντός εμβέλειας",
  "chat.thread.message": "Μήνυμα",
  "chat.thread.message_placeholder": "Μήνυμα…",
  "chat.thread.length_full": "Το μήνυμα είναι πλήρες",
  "chat.thread.waiting_for": "Αναμονή για επιστροφή: {name} · {percent}",
  "chat.transfer.progress": "{done} από {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "Απομένουν {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "άτομο",
  "chat.thread.cancel_transfer": "Ακύρωση: {name}",
  "chat.thread.hide_transfer": "Απόκρυψη προόδου",
  "chat.thread.hide_transfer_hint": "Το αρχείο εξακολουθεί να έρχεται",
  "chat.thread.bridged": "μέσω γέφυρας mesh",
  "chat.thread.invite_body":
    "Ελάτε μαζί μου στο {channel} στο Airhop — ιδιωτικά μηνύματα μέσω mesh, χωρίς να χρειάζεται διαδίκτυο.",
  "chat.thread.view_info": "Προβολή πληροφοριών για {name}",
  "chat.board.urgent_one": "Επείγουσα ανακοίνωση από {author} · {content}",
  "chat.board.urgent_one_anon": "Επείγουσα ανακοίνωση · {content}",
  "chat.thread.say_something": "Πείτε κάτι στο κανάλι {channel}.",
  "chat.thread.unconfirmed_since": "Καμία επιβεβαιωμένη παράδοση από {date}",
  "chat.thread.no_reach": "Κανένα άτομο κοντά · κανείς δεν το έχει λάβει ακόμη",
  "chat.thread.channel_needs_internet":
    "Διαδίκτυο ανενεργό · αυτό το κανάλι φτάνει μόνο σε άτομα εντός εμβέλειας Bluetooth",
  "chat.thread.cell_needs_internet":
    "Διαδίκτυο ανενεργό · αυτό το κελί είναι προσβάσιμο μόνο μέσω διαδικτύου",
  "chat.thread.geo_dm_needs_internet":
    "Διαδίκτυο ανενεργό · αυτή η συνομιλία μεταφέρεται μόνο μέσω διαδικτύου",
  "chat.thread.via_gateway":
    "Διαδίκτυο ανενεργό · μια κοντινή συσκευή το μεταφέρει στο διαδίκτυο για εσάς",
  "chat.thread.group_queued":
    "Κανείς από αυτή την ομάδα δεν βρίσκεται κοντά ακόμη. Θα φτάσει στα μέλη όταν βρεθούν κοντά.",
  "chat.thread.no_group_key":
    "Δεν είστε πλέον σε αυτή την ομάδα, οπότε αυτό δεν μπορεί να σταλεί",
  "chat.thread.no_reach_offline":
    "Διαδίκτυο ανενεργό και κανένα άτομο κοντά · κανείς δεν το έχει λάβει ακόμη",
  "chat.thread.mention": "Αναφορά σε {name}",
  "chat.thread.someone_talking": "{hold}. {name} μιλάει.",
  "chat.thread.attach_note":
    "Τα βίντεο και τα αρχεία στέλνονται μόνο εντός εμβέλειας Bluetooth. Οι φωτογραφίες και τα φωνητικά μηνύματα φτάνουν και σε επαφές μέσω διαδικτύου όταν είστε σε σύνδεση.",
  "chat.thread.media_securing":
    "Πρώτα ρυθμίζεται η κρυπτογράφηση με αυτό το άτομο. Δοκιμάστε ξανά σε λίγο.",
  "chat.thread.media_unsupported":
    "Η εφαρμογή του άλλου ατόμου δεν μπορεί να λάβει κρυπτογραφημένες φωτογραφίες ή φωνητικά μηνύματα, οπότε αυτό δεν στάλθηκε.",
  "chat.thread.media_tor":
    "Οι φωτογραφίες και τα φωνητικά μηνύματα δεν μπορούν να σταλούν μέσω διαδικτύου όσο το Tor είναι ενεργό.",
  "chat.thread.message_peer": "Μήνυμα σε {name}",
  "chat.thread.send": "Αποστολή μηνύματος",
  "chat.thread.group": "Ομάδα",
  "chat.bridge.nearby_only":
    "Μόνο κοντά: αυτό το μήνυμα μένει εκτός γέφυρας mesh",
  "chat.bridge.nearby_label": "Μόνο κοντά · μένει στο Bluetooth",
  "chat.bridge.bridging_label":
    "Γέφυρα προς κοντινές περιοχές · πατήστε για μόνο κοντά",
  "chat.screenshot.you_took": "Τραβήξατε στιγμιότυπο οθόνης",
  "chat.screenshot.you_took_private":
    "Τραβήξατε στιγμιότυπο οθόνης · δεν ενημερώθηκε κανείς",
  "chat.screenshot.peer_took": "{name} τράβηξε στιγμιότυπο οθόνης",
  "chat.screenshot.notified_dm":
    "{name} ενημερώθηκε ότι τραβήξατε στιγμιότυπο οθόνης αυτής της συνομιλίας.",
  "chat.screenshot.notified":
    "Όλοι σε αυτό το κανάλι ενημερώθηκαν ότι τραβήξατε στιγμιότυπο οθόνης.",
  "chat.screenshot.not_notified":
    "Δεν ενημερώθηκε κανείς. Αυτό το κανάλι είναι δημόσιο, οπότε η ανακοίνωση ενός στιγμιότυπου οθόνης θα κατέγραφε ότι ήσασταν εδώ.",
  "chat.thread.error": "Σφάλμα",
  "chat.thread.go_back": "Επιστροφή",
  "chat.bubble.via_bridge": "μέσω της γέφυρας mesh",
  "chat.bubble.view_profile": "Προβολή προφίλ: {name}",
  "chat.bubble.forwarded": "Προωθήθηκε",
  "chat.bubble.attachment": "συνημμένο",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint":
    "Πατήστε δύο φορές και κρατήστε για περισσότερες επιλογές",
  "chat.bubble.more_options": "Περισσότερες επιλογές",
  "chat.bubble.open_link": "Άνοιγμα {link}",
  "chat.bubble.link_confirm_body":
    "Ανοίγει στο πρόγραμμα περιήγησης, εκτός Airhop. Ο ιστότοπος μπορεί να δει τη διεύθυνση IP σας.",
  "chat.bubble.link_confirm_open": "Άνοιγμα",
  "chat.bubble.status_delivered": "Παραδόθηκε",
  "chat.bubble.status_read": "Διαβάστηκε",
  "chat.bubble.failed_retry": "Η αποστολή απέτυχε. Πατήστε για επανάληψη.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Πληροφορίες μηνύματος",
  "chat.info.delivered_to": "Παραδόθηκε σε {name}",
  "chat.info.read_by": "Διαβάστηκε από {name}",
  "chat.info.group_reach_desc": "Προσβάσιμα τώρα, όχι επιβεβαίωση παράδοσης",
  "chat.info.group_alone": "Δεν υπάρχουν άλλα μέλη",
  "chat.info.today_at": "Σήμερα {time}",
  "chat.info.sending": "Αποστολή…",
  "chat.info.failed": "Η αποστολή απέτυχε",
  "chat.info.courier": "Το μεταφέρει ένας φίλος",
  "chat.info.courier_desc":
    "Δόθηκε στο mesh για παράδοση με καλύτερη δυνατή προσπάθεια",
  "chat.info.sent": "Στάλθηκε",
  "chat.info.queued": "Αναμονή για αποστολή",
  "chat.info.queued_desc":
    "Παραμένει σε αυτό το τηλέφωνο μέχρι να βρεθεί διαδρομή προς το άτομο",
  "chat.info.waiting": "Αναμονή…",
  "chat.info.reclaimed": "Ανακλήθηκε",
  "chat.info.reclaimed_desc":
    "Πήρατε πίσω αυτή την πληρωμή στο πορτοφόλι σας, οπότε δεν θα παραδοθεί",
  "chat.action.info": "Πληροφορίες μηνύματος",
  "chat.action.save_photos": "Αποθήκευση στις φωτογραφίες",
  "chat.action.save_copy": "Αποθήκευση αντιγράφου",
  "chat.action.forward": "Προώθηση",
  "chat.action.select": "Επιλογή",
  "chat.select.cancel": "Ακύρωση επιλογής",
  "chat.action.reply": "Απάντηση",
  "chat.action.react": "Αντίδραση με {emoji}",
  "chat.reply.replying_to": "Απάντηση σε {name}",
  "chat.reply.cancel": "Ακύρωση απάντησης",
  "chat.reply.a11y": "Απάντηση σε {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Εμφάνιση μηνύματος σε παράθεση",
  "chat.reaction.chip": "Αντίδραση {emoji}",
  "chat.preview.reaction": "Αντίδραση {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Κοινοποιήθηκε από το bitchat. Το Airhop δεν μπορεί να το ανοίξει.",
  "chat.remote_media.tap_load": "Πατήστε για φόρτωση",
  "chat.remote_media.loading": "Φόρτωση…",
  "chat.remote_media.failed": "Η φόρτωση απέτυχε. Πατήστε για επανάληψη.",
  "chat.remote_media.internet_off": "Το διαδίκτυο είναι ανενεργό",
  "chat.remote_media.tor_paused": "Σε παύση όσο το Tor είναι ενεργό",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Κάμερα",
  "chat.attach.camera_desc": "Λήψη φωτογραφίας ή βίντεο",
  "chat.attach.camera_desc_photo": "Λήψη φωτογραφίας",
  "chat.attach.video": "Εγγραφή βίντεο",
  "chat.attach.video_desc": "Εγγραφή σύντομου κλιπ",
  "chat.attach.library": "Βιβλιοθήκη φωτογραφιών",
  "chat.attach.library_desc": "Επιλογή από τη βιβλιοθήκη σας",
  "chat.attach.document": "Έγγραφο",
  "chat.attach.document_desc": "Αποστολή οποιουδήποτε αρχείου ή PDF",
  "chat.attach.voice": "Φωνητικό μήνυμα",
  "chat.attach.voice_desc": "Εγγραφή και αποστολή φωνητικού μηνύματος",
  "chat.attach.ecash": "Αποστολή ecash",
  "chat.attach.ecash_desc": "Αποστολή sats Cashu από το πορτοφόλι σας",
  "chat.attach.location": "Τοποθεσία",
  "chat.attach.location_desc": "Αποστολή του σημείου όπου βρίσκεστε τώρα",
  "chat.attach.live": "Ζωντανή μετάδοση",
  "chat.attach.live_desc": "Μετάδοση της κάμεράς σας σε άτομα κοντά",
  "chat.attach.title": "Επισύναψη",
  "chat.attach.send_anyway": "Αποστολή ούτως ή άλλως",
  "chat.attach.bitchat_unopenable":
    "Ίσως το άλλο άτομο να μην μπορεί να το ανοίξει",
  "chat.attach.bitchat_unopenable_body":
    "{name} χρησιμοποιεί το bitchat, που εμφανίζει φωτογραφίες και φωνητικά μηνύματα αλλά ό,τι άλλο το παρουσιάζει ως αρχείο που δεν μπορεί να ανοίξει. Θα φτάσει, απλώς ίσως να μην μπορεί να το δει.",
  "chat.attach.file": "Επισύναψη αρχείου",
  "chat.attach.unavailable": "Τα συνημμένα δεν είναι διαθέσιμα εδώ",
  "chat.attach.not_sent": "Το συνημμένο δεν στάλθηκε",
  "chat.attach.empty_file":
    "Αυτό το αρχείο είναι κενό, οπότε δεν υπάρχει τίποτα για αποστολή.",
  "chat.attach.read_failed":
    "Κάτι πήγε στραβά κατά την ανάγνωση αυτού του αρχείου. Δοκιμάστε άλλο.",
  "chat.attach.caption": "Προσθήκη λεζάντας…",
  "chat.attach.send": "Αποστολή συνημμένου",
  "chat.attach.generic": "Συνημμένο",
  "chat.video_prep.preparing": "Προετοιμασία βίντεο",
  "chat.video_prep.retrying": "Μείωση μεγέθους",
  "chat.video_prep.waiting": "Αναμονή για προετοιμασία βίντεο",
  "chat.video_prep.cancel": "Διακοπή προετοιμασίας αυτού του βίντεο",
  "chat.video_prep.too_large":
    "Δεν ήταν δυνατό να μικρύνει αρκετά αυτό το βίντεο για αποστολή.",
  "chat.video_prep.unreadable":
    "Δεν ήταν δυνατό το άνοιγμα αυτού του βίντεο. Δοκιμάστε άλλο.",
  "chat.video_prep.failed":
    "Κάτι πήγε στραβά κατά την προετοιμασία αυτού του βίντεο. Δοκιμάστε ξανά.",
  "chat.video_prep.interrupted":
    "Φύγατε από το Airhop πριν ετοιμαστεί το βίντεο. Δοκιμάστε να το στείλετε ξανά.",
  "chat.trim.play": "Αναπαραγωγή προεπισκόπησης",
  "chat.trim.pause": "Παύση προεπισκόπησης",
  "chat.trim.start": "Αρχή του κλιπ",
  "chat.trim.end": "Τέλος του κλιπ",
  "chat.media.view_full": "Προβολή φωτογραφίας σε πλήρη οθόνη",
  "chat.media.gone_photo": "Η φωτογραφία δεν βρίσκεται σε αυτή τη συσκευή",
  "chat.media.gone_video": "Το βίντεο δεν βρίσκεται σε αυτή τη συσκευή",
  "chat.media.gone_voice":
    "Το φωνητικό μήνυμα δεν βρίσκεται σε αυτή τη συσκευή",
  "chat.media.gone_file": "Το αρχείο δεν βρίσκεται σε αυτή τη συσκευή",
  "chat.media.gone_note":
    "Εκκαθαρίστηκε από αυτό το τηλέφωνο ή δεν μεταφέρθηκε από το παλιό σας",
  "chat.media.ask_resend": "Νέο αίτημα",
  "chat.media.resend_draft": "Μπορείτε να μου ξαναστείλετε {kind};",
  "chat.media.kind_photo": "τη φωτογραφία",
  "chat.media.kind_video": "το βίντεο",
  "chat.media.kind_voice": "το φωνητικό μήνυμα",
  "chat.media.kind_file": "το αρχείο",
  "chat.media.pause_voice": "Παύση φωνητικού μηνύματος",
  "chat.media.play_voice": "Αναπαραγωγή φωνητικού μηνύματος",
  "chat.media.pause_video": "Παύση βίντεο",
  "chat.media.play_video": "Αναπαραγωγή βίντεο",
  "chat.media.voice_back": "Πίσω 5 δευτερόλεπτα",
  "chat.media.voice_forward": "Μπροστά 5 δευτερόλεπτα",
  "chat.media.image": "Εικόνα",
  "chat.media.tap_load_photo": "Πατήστε για φόρτωση φωτογραφίας",
  "chat.media.tap_load_voice": "Πατήστε για φόρτωση φωνητικού μηνύματος",
  "chat.media.open_document": "Άνοιγμα: {name}",
  "chat.media.document": "έγγραφο",
  "chat.media.tap_load_video": "Πατήστε για φόρτωση βίντεο",
  "chat.media.video": "Βίντεο",
  "chat.media.photo": "Φωτογραφία",
  "chat.media.close_photo": "Κλείσιμο φωτογραφίας",
  "chat.media.save_photo": "Αποθήκευση φωτογραφίας στις φωτογραφίες σας",
  "chat.media.share_photo": "Κοινοποίηση φωτογραφίας",
  "chat.media.saved_videos": "Αποθηκεύτηκε στα βίντεό σας",
  "chat.media.saved_photos": "Αποθηκεύτηκε στις φωτογραφίες σας",
  "chat.media.not_saved": "Δεν αποθηκεύτηκε",
  "chat.media.cant_open": "Το αρχείο δεν ανοίγει",
  "chat.media.no_app":
    "Αυτή η συσκευή δεν έχει διαθέσιμη εφαρμογή για το άνοιγμα ή την κοινοποίηση αυτού του αρχείου.",
  "chat.media.open_failed":
    "Δεν ήταν δυνατό το άνοιγμα του αρχείου. Ίσως έχει εκκαθαριστεί από την κρυφή μνήμη.",
  "media.blocked.nostr_only":
    "Γνωρίζετε αυτό το άτομο μόνο μέσω διακομιστή. Είναι διαθέσιμο μόνο κείμενο. Οι φωτογραφίες, τα αρχεία και τα φωνητικά μηνύματα απαιτούν Bluetooth.",
  "media.blocked.private_channel":
    "Ένα συνημμένο μετάδοσης είναι υπογεγραμμένο αλλά όχι κρυπτογραφημένο, οπότε αν το στείλετε σε ιδιωτικό κανάλι θα είναι ανοιχτό για όλους, ενώ το κείμενο εδώ παραμένει κρυπτογραφημένο.",
  "media.blocked.private_group":
    "Ένα συνημμένο μετάδοσης είναι υπογεγραμμένο αλλά όχι κρυπτογραφημένο, οπότε αν το στείλετε σε ιδιωτική ομάδα θα είναι ανοιχτό για όλους, ενώ το κείμενο εδώ παραμένει κρυπτογραφημένο.",
  "media.blocked.group_voice":
    "Η ζωντανή φωνή φτάνει στα μέλη της ομάδας εντός εμβέλειας Bluetooth. Κανείς από αυτή την ομάδα δεν είναι εντός εμβέλειας αυτή τη στιγμή. Ένα φωνητικό μήνυμα προς ομάδα χρειάζεται διαδίκτυο.",
  "media.blocked.group_voice_tor":
    "Η ζωντανή φωνή φτάνει στα μέλη της ομάδας εντός εμβέλειας Bluetooth. Κανείς από αυτή την ομάδα δεν είναι εντός εμβέλειας αυτή τη στιγμή. Ένα φωνητικό μήνυμα δεν μπορεί να σταλεί μέσω διαδικτύου όσο το Tor είναι ενεργό.",
  "media.blocked.group_voice_off":
    "Η ομιλία σε ομάδα χρησιμοποιεί ζωντανή φωνή, η οποία είναι ανενεργή. Ενεργοποιήστε τη στις Ρυθμίσεις για να φτάνετε στα μέλη εντός εμβέλειας Bluetooth.",
  "media.blocked.location_channel":
    "Ένα κανάλι τοποθεσίας φτάνει σε άτομα μέσω διαδικτύου, ενώ οι φωτογραφίες, τα αρχεία και τα φωνητικά μηνύματα ταξιδεύουν μέσω Bluetooth, οπότε δεν θα έφταναν ποτέ.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Η τοποθεσία κοινοποιήθηκε",
  "chat.location.received_summary": "Κοινοποίησε τοποθεσία",
  "chat.location.title": "Τοποθεσία",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Άνοιγμα στους Χάρτες",
  "chat.location.no_forward": "Οι τοποθεσίες δεν προωθούνται",
  "chat.location.no_forward_body":
    "Μια τοποθεσία στέλνεται σε ένα άτομο. Κοινοποιήστε τη δική σας τοποθεσία αν θέλετε να την έχει κάποιος άλλος.",
  "chat.location.no_fix":
    "Επιτρέψτε την τοποθεσία για να δείτε πόσο μακριά είναι",
  "chat.location.send_title": "Αποστολή της τοποθεσίας σας",
  "chat.location.send_body":
    "{name} θα δει ένα σημείο: πού βρίσκεστε τώρα. Δεν ενημερώνεται συνεχώς.",
  "chat.location.send": "Αποστολή τοποθεσίας",
  "chat.location.finding": "Εύρεση της τοποθεσίας σας…",
  "chat.location.no_location": "Δεν ήταν δυνατή η λήψη της τοποθεσίας σας",
  "chat.location.no_location_body":
    "Επιτρέψτε την πρόσβαση στην τοποθεσία και βεβαιωθείτε ότι οι υπηρεσίες τοποθεσίας είναι ενεργές. Μετά δοκιμάστε ξανά.",
  "chat.location.not_delivered":
    "Δεν ήταν δυνατή η αποστολή της τοποθεσίας σας",
  "chat.location.not_delivered_body":
    "Μια τοποθεσία αξίζει να σταλεί μόνο όσο είναι τρέχουσα, οπότε δεν μπαίνει σε αναμονή για αργότερα. Δοκιμάστε ξανά όταν το άτομο {name} είναι προσβάσιμο.",
  "chat.location.direction.n": "βόρεια",
  "chat.location.direction.ne": "βορειοανατολικά",
  "chat.location.direction.e": "ανατολικά",
  "chat.location.direction.se": "νοτιοανατολικά",
  "chat.location.direction.s": "νότια",
  "chat.location.direction.sw": "νοτιοδυτικά",
  "chat.location.direction.w": "δυτικά",
  "chat.location.direction.nw": "βορειοδυτικά",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Στάλθηκε κουδούνισμα",
  "chat.ring.received_summary": "Σας κουδούνισε",
  "chat.ring.alert.title": "{sender} σας κουδουνίζει",
  "chat.ring.alert.body": "Ελέγξτε τα μηνύματά σας",
  "chat.ring.alert.open": "Άνοιγμα",
  "chat.ring.alert.snooze": "Αναβολή για 1 ώρα",
  "chat.ring.sent_snoozed": "Στάλθηκε κουδούνισμα · σε αναβολή",
  "chat.ring.sent_too_soon": "Στάλθηκε κουδούνισμα · πολύ νωρίς",
  "chat.ring.sent_not_allowed": "Στάλθηκε κουδούνισμα · δεν επιτρέπεται",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Τα φωνητικά μηνύματα δεν είναι διαθέσιμα εδώ",
  "chat.voice.hold_live": "Πατήστε παρατεταμένα για ζωντανή ομιλία",
  "chat.voice.hold_record":
    "Πατήστε παρατεταμένα για εγγραφή φωνητικού μηνύματος",
  "chat.voice.cancel_recording": "Ακύρωση εγγραφής",
  "chat.voice.slide_cancel": "Σύρετε για ακύρωση",
  "chat.voice.release_cancel": "Αφήστε για ακύρωση",
  "chat.voice.a11y_toggle": "Πατήστε δύο φορές για έναρξη ή διακοπή ομιλίας.",
  "chat.voice.limit_reached":
    "Συμπληρώθηκε το όριο των δύο λεπτών, αφήστε για αποστολή",
  "chat.voice.limit_sent":
    "Συμπληρώθηκε το όριο των δύο λεπτών, το μήνυμα στάλθηκε",
  "chat.voice.stop_send": "Διακοπή εγγραφής και αποστολή",
  "chat.voice.not_recorded": "Το φωνητικό μήνυμα δεν εγγράφηκε",
  "chat.video_note.hold": "Πατήστε παρατεταμένα για εγγραφή βιντεομηνύματος",
  "chat.video_note.a11y_toggle":
    "Πατήστε δύο φορές για έναρξη ή διακοπή εγγραφής.",
  "chat.video_note.not_recorded": "Το βιντεομήνυμα δεν εγγράφηκε",
  "chat.video_note.limit_sent": "Ο χρόνος τελείωσε, το βιντεομήνυμα στάλθηκε",
  "chat.video_note.a11y": "Βιντεομήνυμα, πατήστε δύο φορές για ήχο",
  "chat.video_note.sound_on": "Ενεργοποίηση ήχου",
  "chat.video_note.sound_off": "Απενεργοποίηση ήχου",
  "chat.live_video.preview": "Ζωντανό βίντεο",
  "chat.live_video.badge": "Ζωντανά",
  "chat.live_video.reconnecting": "Επανασύνδεση…",
  "chat.live_video.a11y":
    "{name} μεταδίδει ζωντανά. Πατήστε δύο φορές για παρακολούθηση.",
  "chat.live_video.live_from": "{name} μεταδίδει ζωντανά",
  "chat.live_video.sound": "Ήχος",
  "chat.live_video.ended": "Η μετάδοση τελείωσε",
  "chat.live_video.title": "Ζωντανό βίντεο",
  "chat.live_video.go_live": "Ζωντανή μετάδοση",
  "chat.live_video.end": "Λήξη",
  "chat.live_video.ending": "Λήξη…",
  "chat.live_video.end_title": "Λήξη ζωντανού βίντεο;",
  "chat.live_video.end_body":
    "Με τη λήξη, η εγγραφή παραμένει σε αυτή τη συνομιλία. Με την απόρριψη, όσοι παρακολουθούν ειδοποιούνται να τη διαγράψουν.",
  "chat.live_video.discard": "Απόρριψη",
  "chat.live_video.keep": "Συνέχεια μετάδοσης",
  "chat.live_video.audience_room":
    "Όλοι εντός εμβέλειας Bluetooth μπορούν να παρακολουθήσουν.",
  "chat.live_video.audience_dm": "Μόνο {name} μπορεί να παρακολουθήσει.",
  "chat.live_video.nobody":
    "Κανείς δεν είναι εντός εμβέλειας για να παρακολουθήσει αυτή τη στιγμή.",
  "chat.live_video.signal_good": "Σταθερή ροή",
  "chat.live_video.signal_weak": "Καθυστερεί",
  "chat.live_video.signal_poor": "Πολύ αργό για βίντεο, αποστολή μόνο ήχου",
  "chat.live_video.mic": "Μικρόφωνο",
  "chat.live_video.no_sound": "Χωρίς ήχο",
  "chat.live_video.flip": "Εναλλαγή κάμερας",
  "chat.live_video.camera_lost":
    "Η κάμερα σταμάτησε, οπότε η μετάδοση τελείωσε",
  "chat.live_video.failed": "Η ζωντανή μετάδοση απέτυχε",
  "chat.live_video.kept_here":
    "Πολύ μεγάλο για αποστολή ως αρχείο. Όσοι το παρακολούθησαν κρατούν το δικό τους αντίγραφο.",
  "chat.voice.lift_lock":
    "Σύρετε προς τα πάνω για εγγραφή χωρίς να κρατάτε πατημένο",
  "chat.voice.live_speaking": "{name} μιλάει",
  "chat.voice.live_ended": "Τελείωσε",
  "chat.voice.live_stopped": "Η ζωντανή φωνή τελείωσε",
  "voice.unavailable": "Η ζωντανή φωνή δεν είναι διαθέσιμη",
  "voice.recording_stopped": "Η εγγραφή σταμάτησε",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Πρόσβαση στην κάμερα",
  "chat.perm.camera_purpose": "για να τραβήξετε φωτογραφία για αποστολή",
  "chat.perm.photo_label": "Πρόσβαση στις φωτογραφίες",
  "chat.perm.photo_purpose":
    "για να επιλέξετε φωτογραφία ή βίντεο για αποστολή",
  "chat.perm.photo_save_purpose": "για να το αποθηκεύσετε στις φωτογραφίες σας",
  "chat.perm.mic_label": "Πρόσβαση στο μικρόφωνο",
  "chat.perm.mic_live_purpose": "για να μιλάτε με άτομα κοντά",
  "chat.perm.mic_note_purpose": "για να εγγράψετε φωνητικό μήνυμα",
  "chat.perm.video_note_purpose": "για να εγγράψετε βιντεομήνυμα",
  "chat.perm.live_video_purpose": "για να κάνετε ζωντανή μετάδοση",
  "chat.perm.recording_stopped": "Η εγγραφή σταμάτησε",
  "chat.perm.record_failed":
    "Δεν ήταν δυνατή η έναρξη εγγραφής. Ελέγξτε τις άδειες μικροφώνου.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Παραλήφθηκε",
  "chat.ecash.reclaimed": "Ανακλήθηκε",
  "chat.ecash.locked": "Κλειδωμένο σε άλλο άτομο",
  "chat.ecash.claiming": "Παραλαβή…",
  "chat.ecash.claim": "Παραλαβή",
  "chat.ecash.claim_amount": "Παραλαβή {amount} {unit}",
  "chat.ecash.already_claimed": "Έχει ήδη παραληφθεί",
  "chat.ecash.already_claimed_body":
    "Όλο το περιεχόμενο αυτού του διακριτικού βρίσκεται ήδη στο πορτοφόλι σας, οπότε δεν προστέθηκε τίποτα.",

  // ---- Chats: channel info ----
  "chat.info.about": "Πληροφορίες",
  "chat.info.group_desc":
    "Μια ιδιωτική ομάδα. Μόνο τα μέλη της μπορούν να τη διαβάσουν, μέσω Bluetooth ή διαδικτύου.",
  "chat.info.teleported_desc":
    "Ένα δημόσιο κανάλι τοποθεσίας για αυτό το κελί geohash. Όσοι βρίσκονται στο κελί, στο Airhop ή στο bitchat, το μοιράζονται μέσω διαδικτύου. Συμμετέχετε από απόσταση, δεν βρίσκεστε φυσικά εδώ.",
  "chat.info.custom_desc":
    "Ένα προσαρμοσμένο κανάλι. Όποιος γνωρίζει το όνομα μπορεί να συμμετάσχει από οποιαδήποτε συσκευή Airhop ή bitchat.",
  "chat.info.private_e2ee": "Ιδιωτικό · με κρυπτογράφηση από άκρο σε άκρο",
  "chat.info.public_plain": "Δημόσιο · χωρίς κρυπτογράφηση",
  "chat.info.teleport_privacy":
    "Ένα μέρος στο οποίο μεταβήκατε από απόσταση. Φτάνει σε όλους σε αυτό το κελί μέσω διαδικτύου και σε κανέναν εντός εμβέλειας Bluetooth.",
  "chat.info.location_off_privacy":
    "Η τοποθεσία είναι ανενεργή, οπότε αυτό το κανάλι φτάνει σε κοντινές συσκευές μόνο μέσω Bluetooth. Ενεργοποιήστε την τοποθεσία για να φτάσετε στο κελί της περιοχής του μέσω διαδικτύου.",
  "chat.info.invite_privacy":
    "Μόνο όσοι προσκαλείτε μέσω του συνδέσμου μπορούν να το διαβάσουν. Παραμένει κρυφό από όλους τους άλλους, ακόμη και από άτομα κοντά.",
  "chat.info.public_privacy":
    "Όποιος συμμετέχει μπορεί να διαβάσει κάθε μήνυμα. Για ιδιωτική συνομιλία χρησιμοποιήστε προσωπικό μήνυμα. Τα προσωπικά μηνύματα έχουν κρυπτογράφηση από άκρο σε άκρο.",
  "chat.info.remove_member": "Αφαίρεση μέλους",
  "chat.info.remove_member_body":
    "Αφαίρεση του μέλους {name} από την ομάδα; Το κλειδί της ομάδας αλλάζει, ώστε να μην μπορεί πλέον να διαβάζει νέα μηνύματα.",
  "chat.info.message_member": "Μήνυμα σε {name}",
  "chat.info.remove_member_a11y": "Αφαίρεση: {name}",
  "chat.info.no_addable":
    "Δεν υπάρχουν προσβάσιμα άτομα για προσθήκη. Τα μέλη πρέπει να βρίσκονται κοντά.",
  "chat.info.teleported_tag": "{level}  ·  από απόσταση",
  "chat.info.active": "Ενεργά άτομα",
  "chat.info.members": "Μέλη",
  "chat.info.bookmark": "Προσθήκη σελιδοδείκτη για αυτό το μέρος",
  "chat.info.remove_bookmark": "Αφαίρεση σελιδοδείκτη",
  "chat.info.default_notice":
    "Δεν μπορείτε να αποχωρήσετε από τα προεπιλεγμένα κανάλια. Αποτελούν μέρος του πρωτοκόλλου mesh του Airhop.",
  "chat.info.custom_channel": "Προσαρμοσμένο κανάλι",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Αντιγραφή geohash",
  "chat.info.relays": "Διακομιστές",
  "chat.info.show_relays":
    "Εμφάνιση των διακομιστών που μεταφέρουν αυτό το κανάλι",
  "chat.info.relay_custom": "δικός σας",
  "chat.info.relays_none":
    "Κανένας. Αυτό το κελί είναι μόνο Bluetooth αυτή τη στιγμή.",
  "chat.info.search_members": "Αναζήτηση μελών",
  "chat.info.search_members_placeholder": "Αναζήτηση μελών…",
  "chat.info.teleported": "Από απόσταση",
  "chat.info.creator": "Δημιουργός",
  "chat.info.no_matches": "Κανένα αποτέλεσμα",
  "chat.info.no_one_here": "Κανείς εδώ ακόμη",
  "chat.info.add_members": "Προσθήκη μελών",
  "chat.info.add_selected": "Προσθήκη επιλεγμένων μελών",
  "chat.info.add": "Προσθήκη",
  "chat.info.leave_group": "Αποχώρηση από την ομάδα",
  "chat.info.leave_channel": "Αποχώρηση από το κανάλι",
  "chat.info.leave": "Αποχώρηση",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Συνομιλείτε από {date}",
  "chat.contact.verified_since": "Επαληθευμένη από {date}",
  "chat.contact.anonymous": "Ανώνυμο",
  "chat.contact.anonymous_desc":
    "Ένα προσωρινό όνομα geohash χωρίς μόνιμη ταυτότητα για επαλήθευση",
  "chat.contact.verified": "Επαληθευμένη",
  "chat.contact.verified_desc": "Ο κωδικός QR σαρώθηκε",
  "chat.contact.verified_desc_compared": "Οι κωδικοί συγκρίθηκαν",
  "chat.contact.not_verified": "Μη επαληθευμένη",
  "chat.contact.not_verified_desc":
    "Σαρώστε τον κωδικό του ατόμου ή συγκρίνετε έναν σε κλήση, για να επιβεβαιώσετε ότι είναι πράγματι αυτό το άτομο",
  "chat.contact.e2ee": "Με κρυπτογράφηση από άκρο σε άκρο",
  "chat.contact.e2ee_nostr":
    "Με gift wrap NIP-17, οπότε οι διακομιστές δεν μπορούν να το διαβάσουν",
  "chat.contact.e2ee_mesh":
    "Noise XX, συν Double Ratchet μεταξύ συσκευών Airhop",
  "chat.contact.copy_nostr": "Αντιγραφή δημόσιου κλειδιού Nostr",
  "chat.contact.nostr_key": "Δημόσιο κλειδί Nostr",
  "chat.contact.cell_key_note":
    "Αυτό το κλειδί ανήκει στην περιοχή όπου γνωριστήκατε. Αλλάζει αν κάποιος από τους δύο μετακινηθεί, και μαζί του σταματά και η συνομιλία. Ανταλλάξτε επαφές για να συνεχίσετε να μιλάτε από οπουδήποτε.",
  "chat.contact.peer_name": "Όνομα στο mesh",
  "chat.contact.peer_id": "Αναγνωριστικό mesh",
  "chat.contact.rename": "Μετονομασία",
  "chat.contact.rename_needs_contact":
    "Μπορείτε να μετονομάσετε άτομα των οποίων έχετε τα κλειδιά. Ανταλλάξτε πρώτα επαφές και τότε αυτό γίνεται ένα όνομα που βλέπετε μόνο εσείς.",
  "chat.contact.rename_needs_keys":
    "Δεν υπάρχουν ακόμη κλειδιά για αυτή την επαφή. Στείλτε της μήνυμα ή σαρώστε τον κωδικό της και θα μπορείτε να της δώσετε ένα όνομα που βλέπετε μόνο εσείς.",
  "chat.contact.renamed_by_you": "Το όνομα που δώσατε εσείς",
  "chat.contact.copy_peer_id": "Αντιγραφή αναγνωριστικού mesh",
  "chat.contact.verify": "Επαλήθευση επαφής",
  "chat.contact.allow_ring": "Να επιτρέπονται τα κουδουνίσματα",
  "chat.contact.allow_ring_desc":
    "Η επαφή μπορεί να κουδουνίζει το τηλέφωνό σας για να τραβήξει την προσοχή σας, ακόμη κι αν αυτή η συνομιλία είναι σε σίγαση. Η αθόρυβη λειτουργία και η λειτουργία «Μην ενοχλείτε» εξακολουθούν να ισχύουν.",
  "chat.contact.allow_ring_needs_keys":
    "Δεν υπάρχουν ακόμη κλειδιά για αυτή την επαφή. Στείλτε της μήνυμα ή σαρώστε τον κωδικό της, για να μπορεί να σας κουδουνίζει.",
  "chat.contact.allow_ring_master_off":
    "Κανείς δεν μπορεί να κουδουνίσει το τηλέφωνό σας μέχρι να ενεργοποιήσετε τη ρύθμιση «{setting}» στις Ρυθμίσεις.",
  "chat.contact.ring_action": "Κουδούνισμα",
  "chat.contact.ringing": "Κουδουνίζει…",
  "chat.contact.ring_hint_nearby":
    "Το κουδούνισμα λειτουργεί μόνο όσο η επαφή βρίσκεται κοντά",
  "chat.contact.ring_hint_not_allowed":
    "Η επαφή δεν σας έχει επιτρέψει το κουδούνισμα",
  "chat.contact.ring_hint_snoozed":
    "Η επαφή έχει θέσει τα κουδουνίσματα σε αναβολή προς το παρόν",
  "chat.contact.ring_hint_too_soon":
    "Η επαφή δέχτηκε κουδούνισμα πριν από λίγο",
  "chat.contact.ring_hint_again_in": "Νέο κουδούνισμα σε {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Ανακοινώσεις",
  "chat.notices.post_area": "Δημοσίευση ανακοίνωσης σε αυτή την περιοχή",
  "chat.notices.post_mesh": "Δημοσίευση ανακοίνωσης στο mesh",
  "chat.notices.mark_urgent": "Σήμανση ως επείγουσα",
  "chat.notices.post": "Δημοσίευση ανακοίνωσης",
  "chat.notices.post_short": "Δημοσίευση",
  "chat.notices.delete": "Διαγραφή ανακοίνωσης",
  "chat.notices.delete_title": "Διαγραφή αυτής της ανακοίνωσης;",
  "chat.notices.delete_body":
    "Όσοι την έχουν θα κληθούν να την αφαιρέσουν. Αυτή η ενέργεια δεν αναιρείται.",
  "chat.notices.permanent": "Μόνιμη",
  "chat.notices.fades_soon": "λήγει σύντομα",
  "chat.notices.1_hour": "1 ώρα",
  "chat.notices.6_hours": "6 ώρες",
  "chat.notices.24_hours": "24 ώρες",
  "chat.notices.7_days": "7 ημέρες",
  "chat.notices.fading": "λήγει",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Επείγον",
  "chat.notices.permanent_warning":
    "Δεν λήγει ποτέ. Είναι δημόσια, συνδέεται με αυτή την περιοχή και δεν μπορείτε να την πάρετε πίσω.",
  "chat.notices.none":
    "Δεν υπάρχουν ανακοινώσεις ακόμη. Δημοσιεύστε μία για να μείνει εδώ για τους άλλους.",

  // ---- Chats: search results ----
  "chat.search.photos": "Φωτογραφίες",
  "chat.search.videos": "Βίντεο",
  "chat.search.audio": "Ήχος",
  "chat.search.documents": "Έγγραφα",
  "chat.search.links": "Σύνδεσμοι",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Φιλτράρισμα: {filter}",
  "chat.search.no_photos": "Δεν υπάρχουν φωτογραφίες ακόμη",
  "chat.search.no_videos": "Δεν υπάρχουν βίντεο ακόμη",
  "chat.search.no_audio": "Δεν υπάρχει ήχος ακόμη",
  "chat.search.no_documents": "Δεν υπάρχουν έγγραφα ακόμη",
  "chat.search.no_links": "Δεν υπάρχουν σύνδεσμοι ακόμη",
  "chat.search.no_ecash": "Δεν υπάρχει ecash ακόμη",
  "chat.search.no_photos_matching": "Καμία φωτογραφία για «{query}»",
  "chat.search.no_videos_matching": "Κανένα βίντεο για «{query}»",
  "chat.search.no_audio_matching": "Κανένας ήχος για «{query}»",
  "chat.search.no_documents_matching": "Κανένα έγγραφο για «{query}»",
  "chat.search.no_links_matching": "Κανένας σύνδεσμος για «{query}»",
  "chat.search.no_ecash_matching": "Κανένα ecash για «{query}»",
  "chat.search.result_a11y": "{chat}, {kind} από {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} που στείλατε",
  "chat.search.section_chats": "Συνομιλίες",
  "chat.search.section_messages": "Μηνύματα",
  "chat.search.section_notices": "Ανακοινώσεις",
  "chat.search.hint":
    "Αναζητήστε μηνύματα και συνομιλίες ή επιλέξτε ένα φίλτρο παραπάνω.",
  "chat.search.no_results": "Κανένα αποτέλεσμα για «{query}»",
  "chat.search.open_chat": "Άνοιγμα: {name}",
  "chat.search.message_a11y": "{chat}, μήνυμα από {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, το μήνυμά σας: {snippet}",
  "chat.search.notice_a11y": "Ανακοίνωση σε {chat} από {author}: {snippet}",
  "chat.search.urgent": "Επείγον ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Σήμανση όλων ως αναγνωσμένων",
  "chat.notif.clear_list": "Εκκαθάριση λίστας",
  "chat.notif.title": "Ειδοποιήσεις",
  "chat.notif.clear_short": "Εκκαθάριση",
  "chat.notif.close": "Κλείσιμο ειδοποιήσεων",
  "chat.notif.none": "Δεν υπάρχουν ειδοποιήσεις ακόμη",
  "chat.notif.none_desc":
    "Τα μηνύματα, οι αναφορές και οι ανακοινώσεις από τα κανάλια και τις συνομιλίες σας εμφανίζονται εδώ.",
  "chat.notif.new": "Νέα",
  "chat.notif.notice_in": "ανακοίνωση σε {channel}",
  "chat.notif.in_room": "σε {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Προώθηση σε…",
  "chat.forward.to": "Προώθηση σε {name}",
  "chat.forward.cant_send_here": "Δεν είναι δυνατή η προώθηση εδώ",
  "chat.forward.cant_send_to": "Δεν είναι δυνατή η προώθηση σε {name}",
  "chat.forward.too_long_for_dm":
    "Πολύ μεγάλο για προσωπικό μήνυμα. Προωθήστε το σε κανάλι ή ομάδα.",
  "chat.forward.too_long_for_public":
    "Πολύ μεγάλο για δημόσιο δωμάτιο, όπου θα αποκρυπτόταν ως ανεπιθύμητο. Προωθήστε το σε ομάδα.",
  "chat.forward.channels": "Κανάλια",
  "chat.forward.groups": "Ομάδες",
  "chat.forward.locations": "Τοποθεσίες",
  "chat.forward.dms": "Προσωπικά μηνύματα",
  "chat.forward.none": "Δεν υπάρχουν άλλες συνομιλίες ακόμη",
  "chat.forward.app_row": "Δεν προωθείται",
  "chat.forward.app_row_body":
    "Αυτή η γραμμή είναι από το Airhop, όχι από κάποιο άτομο, οπότε δεν υπάρχει τίποτα για προώθηση.",
  "chat.forward.has_ecash":
    "Περιέχει ecash και όποιος το παραλάβει πρώτος κρατά τα χρήματα, οπότε δεν προωθείται.",
  "chat.forward.public_title": "Προώθηση σε {name};",
  "chat.forward.public_mesh_body":
    "Όποιος βρίσκεται κοντά μπορεί να το διαβάσει εκεί και δεν μπορεί να ανακληθεί.",
  "chat.forward.public_geo_body":
    "Όποιος βρίσκεται σε αυτή την περιοχή μπορεί να το διαβάσει εκεί, μεταξύ άλλων και σε δημόσιους διακομιστές του διαδικτύου, και δεν μπορεί να ανακληθεί.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Εκκίνηση του mesh…",
  "mesh.banner.no_bluetooth":
    "Δεν υπάρχει Bluetooth σε αυτή τη συσκευή · μόνο διαδίκτυο",
  "mesh.banner.bluetooth_off":
    "Bluetooth ανενεργό · το mesh δεν είναι διαθέσιμο",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth ανενεργό · το mesh λειτουργεί μέσω Wi-Fi",
  "mesh.banner.permission_needed": "Απαιτείται άδεια Bluetooth",
  "mesh.banner.blocked": "Bluetooth αποκλεισμένο · επιτρέψτε το στις Ρυθμίσεις",
  "mesh.banner.advertising_unsupported":
    "Αυτό το τηλέφωνο βλέπει άλλους αλλά δεν μπορεί να εντοπιστεί",
  "mesh.banner.paused": "Mesh σε παύση · κατάσταση «Εκτός»",
  "mesh.banner.location_off":
    "Τοποθεσία ανενεργή · τα κανάλια τοποθεσίας φτάνουν μόνο κοντά",
  "mesh.banner.battery_saver": "Εξοικονόμηση μπαταρίας · λιγότερο συχνή σάρωση",
  "mesh.banner.wipe_incomplete":
    "Η πλήρης διαγραφή δεν ολοκληρώθηκε · ίσως παραμένουν δεδομένα, επανάληψη στο επόμενο άνοιγμα",
  "mesh.banner.identity_elsewhere":
    "Η ταυτότητά σας είναι και σε άλλο τηλέφωνο · διαγράψτε πλήρως αυτό που δεν χρησιμοποιείτε",
  "mesh.banner.wifi_off":
    "Wi-Fi ανενεργό · τα μεγάλα αρχεία στέλνονται πιο αργά",
  "mesh.banner.clock_skew":
    "Το ρολόι αυτού του τηλεφώνου είναι λάθος · ορίστε αυτόματη ημερομηνία και ώρα",
  "mesh.banner.internet_off": "Διαδίκτυο ανενεργό · μόνο Bluetooth",
  "mesh.banner.relaying": "Κανένα άτομο τοπικά · αναμετάδοση μέσω Nostr",
  "mesh.banner.tor": "Tor ενεργό · η κίνηση διαδικτύου περνά από το Tor",
  "mesh.banner.tor_starting": "Εκκίνηση Tor · σύνδεση",
  "mesh.banner.tor_blocked":
    "Το Tor δεν μπόρεσε να συνδεθεί · το mesh λειτουργεί κανονικά",
  "mesh.banner.gateway": "Πύλη διαδικτύου ενεργή · αναμετάδοση για άτομα κοντά",
  "mesh.banner.bridge":
    "Γέφυρα mesh ενεργή · η δημόσια συνομιλία είναι συνδεδεμένη",
  "mesh.banner.background_limits":
    "Οι συσκευές {brand} μπορεί να θέτουν το mesh σε παύση στο παρασκήνιο",
  "mesh.banner.action.turn_on": "Ενεργοποίηση",
  "mesh.banner.action.allow": "Να επιτρέπεται",
  "mesh.banner.action.resume": "Συνέχιση",
  "mesh.banner.action.fix": "Διόρθωση",
  "mesh.banner.hint.resume": "Ξεκινά ξανά το mesh",
  "mesh.banner.hint.enable_bluetooth":
    "Ζητά από το Android να ενεργοποιήσει το Bluetooth",
  "mesh.banner.hint.app_settings":
    "Ανοίγει τις άδειες του Airhop στις ρυθμίσεις συστήματος",
  "mesh.banner.hint.battery_settings":
    "Ανοίγει τις ρυθμίσεις δραστηριότητας παρασκηνίου αυτού του τηλεφώνου",
  "mesh.banner.hint.tor_settings": "Ανοίγει τις ρυθμίσεις Tor του Airhop",
  "mesh.banner.hint.enable_location":
    "Ζητά πρόσβαση στην τοποθεσία ή εξηγεί πώς να την επιτρέψετε στις Ρυθμίσεις",
  "mesh.banner.dismiss": "Παράβλεψη: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Κρύβει οριστικά αυτή τη σημείωση",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Σάρωση για άτομα κοντά…",
  "mesh.radar.starting": "Εκκίνηση του mesh…",
  "mesh.radar.no_bluetooth": "Δεν υπάρχει Bluetooth σε αυτή τη συσκευή",
  "mesh.radar.bluetooth_off": "Bluetooth ανενεργό · χωρίς σάρωση",
  "mesh.radar.permission_needed": "Απαιτείται άδεια Bluetooth",
  "mesh.radar.blocked": "Bluetooth αποκλεισμένο",
  "mesh.radar.hint_rings":
    "Οι κύκλοι δείχνουν την ισχύ σήματος BLE, όχι την απόσταση",
  "mesh.radar.hint_checking": "Έλεγχος Bluetooth και αδειών",
  "mesh.radar.hint_internet":
    "Τα μηνύματα εξακολουθούν να ταξιδεύουν μέσω διαδικτύου",
  "mesh.radar.hint_turn_on":
    "Ενεργοποιήστε το Bluetooth για να εντοπίζετε άτομα",
  "mesh.radar.hint_allow": "Επιτρέψτε το Bluetooth για να εντοπίζετε άτομα",
  "mesh.radar.hint_allow_settings":
    "Επιτρέψτε το Bluetooth στις Ρυθμίσεις για να εντοπίζετε άτομα",
  "mesh.radar.signal_strong": "Ισχυρό",
  "mesh.radar.signal_medium": "Μέτριο",
  "mesh.radar.signal_weak": "Ασθενές",
  "mesh.radar.you_center": "Εσείς, στο κέντρο του mesh",
  "mesh.radar.sonar_hint":
    "Αναπαράγει έναν ήχο σάρωσης σόναρ. Η σάρωση είναι ήδη συνεχής.",
  "mesh.radar.paused": "Mesh σε παύση · κατάσταση «Εκτός»",
  "mesh.radar.ring_hint":
    "Η θέση στους κύκλους δείχνει την ισχύ σήματος, όχι την απόσταση",
  "mesh.radar.set_online":
    "Ορίστε την κατάστασή σας σε «Σε σύνδεση» στην καρτέλα «Εσείς» για να εντοπίζετε άτομα",
  "mesh.radar.peer_in_range": "{name}, εντός εμβέλειας",
  "mesh.radar.peer_recent": "{name}, εμφανίστηκε πρόσφατα",
  "mesh.radar.relay_in_range": "{name}, αναμεταδότης, εντός εμβέλειας",
  "mesh.radar.relay_recent": "{name}, αναμεταδότης, εμφανίστηκε πρόσφατα",
  "mesh.radar.peer_hint":
    "Ανοίγει επιλογές για μήνυμα ή πληρωμή σε αυτό το άτομο",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Κανένα άτομο κοντά",
  "mesh.peer.none_desc":
    "Άλλες συσκευές Airhop ή bitchat εντός εμβέλειας Bluetooth εμφανίζονται εδώ.",
  "mesh.peer.id_copied": "Το αναγνωριστικό mesh αντιγράφηκε",
  "mesh.peer.copy_id": "Αντιγραφή αναγνωριστικού mesh",
  "mesh.peer.their_name": "Εμφανίζεται ως {name}",
  "mesh.peer.in_range": "Εντός εμβέλειας",
  "mesh.peer.relay": "Αναμεταδότης",
  "mesh.peer.relay_body":
    "Ένας πομποδέκτης που άφησε κάποιος σε λειτουργία για να επεκτείνει το mesh. Μεταφέρει μηνύματα που δεν μπορεί να διαβάσει. Δεν υπάρχει κανείς εδώ για να του στείλετε μήνυμα.",
  "mesh.peer.relay_firmware": "Υλικολογισμικό {version}",
  "mesh.peer.relay_named": "{name}, αναμεταδότης",
  "mesh.peer.send_dm": "Αποστολή προσωπικού μηνύματος",
  "mesh.peer.message": "Μήνυμα",
  "mesh.peer.send_sats": "Αποστολή ecash",
  "mesh.peer.view_peer_online": "Προβολή: {name}, σε σύνδεση",
  "mesh.peer.view_relay_online": "Προβολή: {name}, σε σύνδεση, αναμεταδότης",
  "mesh.peer.last_seen_at": "Τελευταία εμφάνιση: {ago}",
  "mesh.peer.direct": "Άμεση σύνδεση",
  "mesh.peer.check_distance": "Έλεγχος απόστασης",
  "mesh.peer.checking": "Έλεγχος",
  "mesh.peer.no_reply": "Καμία απάντηση",
  "mesh.peer.no_reply_hint":
    "Ίσως το άτομο μετακινήθηκε ή η εφαρμογή του δεν απαντά",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Περιοχή",
  "mesh.level.province": "Επαρχία",
  "mesh.level.city": "Πόλη",
  "mesh.level.neighborhood": "Γειτονιά",
  "mesh.level.block": "Τετράγωνο",
  "mesh.level.building": "Κτίριο",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Διαθέσιμο",
  "wallet.balance.unit_hint": "Εναλλάσσει μεταξύ satoshi και bitcoin",
  "wallet.balance.a11y": "Υπόλοιπο {value} {unit}",
  "wallet.balance.locked":
    "Ο αποθηκευτικός χώρος του πορτοφολιού είναι κλειδωμένος. Το ecash σας φυλάσσεται σε κρυπτογραφημένο αρχείο του οποίου το κλειδί βρίσκεται στον χώρο κλειδιών της συσκευής, και δεν ήταν δυνατό να ανοίξει. Ξεκλειδώστε τη συσκευή σας και ανοίξτε ξανά το Airhop.",
  "wallet.balance.tor_blocked":
    "Το Tor είναι ενεργό, οπότε τα αιτήματα προς νομισματοκοπεία αποκλείονται: θα έβγαιναν στο διαδίκτυο εκτός Tor και θα συνέδεαν τη διεύθυνση IP σας με το ecash σας. Η αποστολή και η λήψη μέσω του mesh εξακολουθούν να λειτουργούν. Για να συνδεθείτε με νομισματοκοπεία ούτως ή άλλως, ενεργοποιήστε τη ρύθμιση «{setting}» στις Ρυθμίσεις.",
  "wallet.balance.offline":
    "Εκτός σύνδεσης. Μπορείτε ακόμη να πληρώνετε άτομα κοντά σας και να στέλνετε διακριτικά.",
  "wallet.balance.internet_off":
    "Το διαδίκτυο είναι ανενεργό, οπότε το πορτοφόλι λειτουργεί μόνο με άτομα κοντά σας. Ενεργοποιήστε τη ρύθμιση «{setting}» στις Ρυθμίσεις για σύνδεση με νομισματοκοπεία.",
  "wallet.balance.unconfirmed_note":
    "{amount} χωρίς επιβεβαίωση ακόμη από το νομισματοκοπείο",
  "wallet.balance.reserved_note":
    "{amount} σε δέσμευση για αποστολή σε εξέλιξη",
  "wallet.balance.other_mint_note":
    "{amount} σε ξεχωριστό λογαριασμό νομισματοκοπείου",
  "wallet.balance.test_mint_note":
    "Περιλαμβάνει δοκιμαστικά χρήματα από νομισματοκοπείο δοκιμών. Αυτά δεν είναι bitcoin και δεν ρευστοποιούνται.",
  "wallet.token": "Διακριτικό",
  "wallet.action.send_disabled":
    "Αποστολή διακριτικού ecash, μη διαθέσιμη με μηδενικό υπόλοιπο",
  "wallet.action.scan": "Σάρωση",
  "wallet.action.scan_a11y": "Σάρωση διακριτικού, αιτήματος πληρωμής ή npub",
  "wallet.choose.paste": "Επικόλληση διακριτικού",
  "wallet.choose.paste_desc": "Λειτουργεί εκτός σύνδεσης",
  "wallet.choose.scan": "Σάρωση κωδικού QR",
  "wallet.choose.scan_desc": "Διακριτικό Cashu από οποιοδήποτε πορτοφόλι",
  "wallet.choose.topup": "Κατάθεση μέσω Lightning",
  "wallet.choose.topup_desc":
    "Εξοφλήστε ένα αίτημα πληρωμής από οποιοδήποτε πορτοφόλι Lightning",
  "wallet.choose.token": "Δημιουργία διακριτικού",
  "wallet.choose.token_desc":
    "Κοινοποιήστε το ή δείξτε έναν κωδικό QR, ακόμη και εκτός σύνδεσης",
  "wallet.choose.zap": "Zap σε επαφή Nostr",
  "wallet.choose.zap_desc": "Στο npub του άλλου ατόμου, μέσω διαδικτύου",
  "wallet.choose.invoice": "Εξόφληση αιτήματος πληρωμής Lightning",
  "wallet.choose.invoice_desc": "Ανάληψη σε οποιοδήποτε πορτοφόλι Lightning",
  "wallet.choose.tor_paused": "Σε παύση όσο το Tor είναι ενεργό",
  "wallet.choose.offline": "Απαιτεί διαδίκτυο",
  "wallet.choose.internet_off": "Το διαδίκτυο είναι ανενεργό",
  "wallet.choose.needs_mint": "Προσθέστε πρώτα νομισματοκοπείο",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Δεν ήταν δυνατή η δημιουργία του διακριτικού",
  "wallet.send.unverified_note":
    "Μέρος αυτής της πληρωμής είναι ecash που το νομισματοκοπείο δεν έχει επιβεβαιώσει ακόμη.",
  "wallet.send.title": "Αποστολή ecash",
  "wallet.send.amount_in": "Ποσό σε {unit}",
  "wallet.send.body":
    "Δημιουργείται εκτός σύνδεσης από ecash που ήδη έχετε. Τίποτα δεν φεύγει οριστικά από το υπόλοιπό σας μέχρι να επιβεβαιώσετε ότι το διακριτικό παραδόθηκε.",
  "wallet.send.fee_note":
    "Από το υπόλοιπό σας φεύγουν {spend} {unit}, τα επιπλέον {fee} καλύπτουν την προμήθεια του νομισματοκοπείου που αλλιώς θα πλήρωνε ο παραλήπτης",
  "wallet.send.qr_too_big":
    "Αυτό το διακριτικό είναι μοιρασμένο σε πάρα πολλά νομίσματα για να χωρέσει σε κωδικό QR. Κοινοποιήστε ή αντιγράψτε το, ή κάντε ανανέωση στο νομισματοκοπείο για ενοποίηση.",
  "wallet.send.bearer_note":
    "Όποιος έχει αυτή τη συμβολοσειρά κατέχει τα χρήματα. Τα νομίσματα είναι δεσμευμένα, όχι ξοδεμένα: αν δεν φτάσει ποτέ σε κανέναν, μπορείτε να τα ανακαλέσετε στη Δραστηριότητα.",
  "wallet.send.qr_too_big_short":
    "Αυτό το διακριτικό είναι μοιρασμένο σε πάρα πολλά νομίσματα για να χωρέσει σε κωδικό QR. Κοινοποιήστε ή αντιγράψτε το.",
  "wallet.send.scan_note":
    "Ζητήστε από το άλλο άτομο να το σαρώσει από το πορτοφόλι του. Μπορείτε να το ανακαλέσετε μέχρι να σημειώσετε την παραλαβή.",
  "wallet.send.mesh_note":
    "Το διακριτικό στέλνεται ως κρυπτογραφημένο προσωπικό μήνυμα μέσω του mesh. Δεν χρειάζεται διαδίκτυο.",
  "wallet.send.no_peers_note":
    "Ανοίξτε την καρτέλα Mesh για να βρείτε συσκευές κοντά σας, ή κοινοποιήστε το διακριτικό με άλλον τρόπο.",
  "wallet.send.send_to": "Αποστολή σε {name}",
  "wallet.send.memo": "Σημείωμα (προαιρετικό, συνοδεύει το διακριτικό)",
  "wallet.send.building": "Δημιουργία…",
  "wallet.send.build": "Δημιουργία διακριτικού",
  "wallet.send.inexact_body":
    "Τα νομίσματά σας δεν μπορούν να σχηματίσουν ακριβώς {amount} {unit} εκτός σύνδεσης. Το μικρότερο διακριτικό που μπορείτε να δημιουργήσετε είναι {spend} {unit}, και εκτός σύνδεσης δεν υπάρχουν ρέστα: τα επιπλέον {extra} {unit} πηγαίνουν στον παραλήπτη.",
  "wallet.send.send_amount": "Αποστολή {amount}",
  "wallet.send.sent_to": "Ποσό {amount} {unit} στάλθηκε σε {name}",
  "wallet.send.sent_to_body":
    "{route} Μπορείτε να το ανακαλέσετε στη Δραστηριότητα μέχρι να επιβεβαιώσετε ότι το έλαβε το άλλο άτομο, ή μέχρι το νομισματοκοπείο να αναφέρει ότι το διακριτικό εξαργυρώθηκε.",
  "wallet.send.copy_token": "Αντιγραφή διακριτικού",
  "wallet.send.share_token": "Κοινοποίηση διακριτικού",
  "wallet.send.open_in_wallet":
    "Άνοιγμα αυτού του διακριτικού σε άλλο πορτοφόλι",
  "wallet.send.open_in_wallet_short": "Άνοιγμα σε πορτοφόλι",
  "wallet.send.to_peer": "Αποστολή διακριτικού σε άτομο κοντά σας",
  "wallet.send.to_peer_short": "Αποστολή σε άτομο",
  "wallet.send.mark_delivered": "Σήμανση παραλαβής",
  "wallet.send.they_got_it": "Το έλαβε",
  "wallet.send.keep_pending": "Διατήρηση της αποστολής σε αναμονή",
  "wallet.send.decide_later": "Απόφαση αργότερα",
  "wallet.send.no_peers": "Κανένα άτομο εντός εμβέλειας",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Αυτή είναι δική σας πληρωμή",
  "wallet.receive.own_payment_body":
    "Αυτά τα νομίσματα είναι ακόμη δεσμευμένα για μια αποστολή που δεν έχετε διευθετήσει, οπότε δεν υπάρχει κάτι για παραλαβή. Χρησιμοποιήστε την Ανάκληση σε εκείνη την πληρωμή για να επιστρέψουν απευθείας στο υπόλοιπό σας.",
  "wallet.receive.already_have": "Ήδη στο πορτοφόλι σας",
  "wallet.receive.already_have_body":
    "Όλο το περιεχόμενο αυτού του διακριτικού είναι ήδη αποθηκευμένο εδώ, οπότε δεν προστέθηκε τίποτα. Τα υπόλοιπα δεν άλλαξαν.",
  "wallet.receive.claiming": "Αναμονή για το νομισματοκοπείο",
  "wallet.receive.claiming_body":
    "Μια προηγούμενη παραλαβή αυτού του διακριτικού δεν έχει επιβεβαιωθεί ακόμη από το νομισματοκοπείο, οπότε δεν στάλθηκε τίποτα νέο. Το πορτοφόλι τη διευθετεί αυτόματα. Αν το νομισματοκοπείο δεν τη δέχτηκε ποτέ, μπορείτε να το παραλάβετε ξανά.",
  "wallet.receive.stored_unconfirmed":
    "Αποθηκεύτηκε από {mint}, αλλά δεν έχει επιβεβαιωθεί ακόμη από το νομισματοκοπείο ({reason}).",
  "wallet.receive.offline": "εκτός σύνδεσης",
  "wallet.receive.redeemed_here":
    "Εξαργυρώθηκε σε {mint}. Αυτό το ecash είναι πλέον μόνο δικό σας: το αντίγραφο του αποστολέα δεν λειτουργεί πια.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "Εξαργυρώθηκε σε {mint}. Είναι πλέον αποδεδειγμένα δικό σας: το αντίγραφο του αποστολέα για αυτό το διακριτικό δεν λειτουργεί πια.",
  "wallet.receive.pending_unconfirmed":
    "Αποθηκεύτηκε από {mint}, αλλά το νομισματοκοπείο δεν έχει επιβεβαιώσει ακόμη ότι δεν έχει ξοδευτεί. Η υπογραφή του είναι έγκυρη, άρα το διακριτικό είναι γνήσιο. Επιβεβαιώνεται αυτόματα με το νομισματοκοπείο μόλις συνδεθείτε.",
  "wallet.receive.dleq_ok":
    "Η υπογραφή του νομισματοκοπείου είναι έγκυρη, άρα το διακριτικό είναι γνήσιο.",
  "wallet.receive.dleq_warning":
    "Μέχρι να επιβεβαιωθεί σε σύνδεση, ο αποστολέας θα μπορούσε θεωρητικά να το έχει ξοδέψει αλλού.",
  "wallet.receive.failed": "Δεν ήταν δυνατή η λήψη",
  "wallet.receive.title": "Λήψη ecash",
  "wallet.receive.body":
    "Επικολλήστε ένα διακριτικό Cashu. Με σύνδεση εξαργυρώνεται αμέσως στο νομισματοκοπείο. Χωρίς σύνδεση αποθηκεύεται και επιβεβαιώνεται αυτόματα με το νομισματοκοπείο μόλις συνδεθείτε ξανά.",
  "wallet.receive.scan": "Σάρωση κωδικού QR ecash",
  "wallet.receive.receiving": "Λήψη…",
  "wallet.receive.paste": "Επικόλληση από το πρόχειρο",
  "wallet.receive.trust_mint_body":
    "Προσθέστε το νομισματοκοπείο {mint} μόνο αν εμπιστεύεστε όποιον το διαχειρίζεται: ένα νομισματοκοπείο φυλάσσει το Bitcoin που καλύπτει το ecash σας. Η προσθήκη χρειάζεται διαδίκτυο μία φορά. Μετά, τα διακριτικά του μπορούν να ληφθούν εκτός σύνδεσης.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Λήφθηκε nutzap από {from}… και εξαργυρώθηκε στο πορτοφόλι σας.",
  "wallet.zap.title": "Zap σε ταυτότητα Nostr",
  "wallet.zap.not_npub": "δεν είναι npub",
  "wallet.zap.bad_key": "μη έγκυρο κλειδί",
  "wallet.zap.invalid_pubkey": "Μη έγκυρο δημόσιο κλειδί",
  "wallet.zap.invalid_pubkey_body":
    "Εισαγάγετε ένα npub1… ή ένα δημόσιο κλειδί Nostr 64 δεκαεξαδικών χαρακτήρων.",
  "wallet.zap.sent": "Το nutzap στάλθηκε",
  "wallet.zap.body":
    "Αν το άλλο άτομο δημοσιεύει πληροφορίες nutzap NIP-61, το ecash κλειδώνεται στο κλειδί του ώστε να μην μπορεί να το ξοδέψει κανείς άλλος, και δεν μπορεί να ανακληθεί. Αν όχι, στέλνεται ως διακριτικό που μπορεί να ανακληθεί. Θα ενημερωθείτε τι από τα δύο συνέβη.",
  "wallet.zap.contact": "Zap σε {name}",
  "wallet.zap.pubkey_placeholder": "npub1… ή hex 64 χαρακτήρων",
  "wallet.zap.sending": "Αποστολή…",
  "wallet.nostr.copied_body":
    "Δώστε το σε κάποιον και θα μπορεί να σας στείλει zap από το Airhop ή οποιοδήποτε άλλο πορτοφόλι Nostr, χωρίς να χρειάζεται Bluetooth.",
  "wallet.nostr.copy_key":
    "Αντιγραφή του κλειδιού Nostr σας για να σας στέλνουν zap",
  "wallet.nostr.your_key": "Το κλειδί Nostr σας",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Το νομισματοκοπείο προστέθηκε",
  "wallet.mint.add_failed": "Δεν ήταν δυνατή η προσθήκη νομισματοκοπείου",
  "wallet.mint.added_named": "Προστέθηκε: {name}",
  "wallet.mint.added_body":
    "Το νομισματοκοπείο {mint} εκδίδει {units}. Τα κλειδιά του έχουν αποθηκευτεί σε αυτή τη συσκευή, οπότε τα διακριτικά του μπορούν πλέον να επαληθεύονται ακόμη και χωρίς διαδίκτυο.",
  "wallet.mint.remove_plain":
    "Αφαίρεση του νομισματοκοπείου {mint} από το πορτοφόλι σας; Αφαιρούνται και τα αποθηκευμένα κλειδιά του, οπότε τα διακριτικά του δεν θα μπορούν πλέον να επαληθεύονται εκτός σύνδεσης.",
  "wallet.mint.remove_holdings":
    "Το νομισματοκοπείο {mint} έχει:\n{holdings}\nΗ αφαίρεσή του διαγράφει όλα αυτά από αυτή τη συσκευή. Κάντε πρώτα ανάληψη ή αποστολή.",
  "wallet.mint.title": "Νομισματοκοπεία",
  "wallet.mint.none_desc":
    "Ένα νομισματοκοπείο εκδίδει και εξαργυρώνει το ecash σας. Προσθέστε ένα για να κάνετε καταθέσεις μέσω Lightning ή για να δέχεστε διακριτικά από αυτό.",
  "wallet.mint.add": "Προσθήκη νομισματοκοπείου",
  "wallet.mint.add_body":
    "Ένα νομισματοκοπείο φυλάσσει το Bitcoin που καλύπτει το ecash σας, οπότε επιλέξτε ένα που θα εμπιστευόσασταν με το υπόλοιπο που κρατάτε εκεί. Η διεύθυνση URL ελέγχεται πριν αποθηκευτεί. Στήστε το δικό σας με το Nutshell αν προτιμάτε να μην εμπιστεύεστε κανέναν.",
  "wallet.mint.consolidate_body":
    "Ένα διακριτικό μπορεί να αναφέρει μόνο ένα νομισματοκοπείο, οπότε ένα υπόλοιπο μοιρασμένο σε πολλά δεν μπορεί να πληρώσει ποσό μεγαλύτερο από αυτό που έχει το μεγαλύτερο. Το Airhop μπορεί να το μεταφέρει: κάθε άλλο νομισματοκοπείο εξοφλεί ένα αίτημα πληρωμής Lightning που εκδίδει αυτό που επιλέγετε. Κοστίζει μια μικρή προμήθεια δρομολόγησης και απαιτεί διαδίκτυο.",
  "wallet.mint.add_short": "Προσθήκη",
  "wallet.mint.checking": "Έλεγχος…",
  "wallet.mint.remove_with_balance": "Αφαίρεση νομισματοκοπείου με υπόλοιπο;",
  "wallet.mint.remove": "Αφαίρεση νομισματοκοπείου",
  "wallet.mint.delete_anyway": "Διαγραφή ούτως ή άλλως",
  "wallet.mint.consolidate":
    "Μεταφορά όλων των υπολοίπων σε ένα νομισματοκοπείο",
  "wallet.mint.confirm_with": "Έλεγχος υπολοίπου με {mint}",
  "wallet.mint.available_amount": "Διαθέσιμο: {amount} {unit}",
  "wallet.mint.move_everything_to": "Μεταφορά όλων σε {mint}",
  "wallet.mint.consolidate_title": "Μεταφορά σε ένα νομισματοκοπείο",
  "wallet.mint.moving": "Μεταφορά…",
  "wallet.mint.move": "Μεταφορά",
  "wallet.mint.moved": "Μεταφέρθηκε",
  "wallet.mint.moved_body":
    "Το νομισματοκοπείο {mint} έχει τώρα {amount} {unit}, μετά από προμήθειες δρομολόγησης Lightning {fees} {unit}.",
  "wallet.mint.nothing_moved": "Δεν μεταφέρθηκε τίποτα",
  "wallet.mint.move_pending": "Σε μεταφορά",
  "wallet.mint.deposit_pending":
    "Ποσό {amount} {unit} έφυγε από {mint} και μεταφέρεται σε {target}. Φτάνει μόλις γίνει η παραλαβή της μεταφοράς, την οποία το πορτοφόλι συνεχίζει να επιχειρεί.",
  "wallet.mint.destination": "· προορισμός",
  "wallet.mint.will_move": "· θα μεταφερθεί",
  "wallet.mint.issued_by": "Εκδότης",
  "wallet.mint.test_badge": "Δοκιμή",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Κατάθεση στο πορτοφόλι Airhop",
  "wallet.ln.invoice_failed":
    "Δεν ήταν δυνατή η δημιουργία του αιτήματος πληρωμής",
  "wallet.ln.price_failed":
    "Δεν ήταν δυνατή η κοστολόγηση αυτού του αιτήματος πληρωμής",
  "wallet.ln.paid": "Πληρώθηκε",
  "wallet.ln.deposit_credited":
    "Το αίτημα πληρωμής εξοφλήθηκε και το νομισματοκοπείο {mint} εξέδωσε {amount} {unit}. Αυτό το υπόλοιπο είναι επιβεβαιωμένο: μπορείτε να το ξοδέψετε εκτός σύνδεσης αμέσως.",
  "wallet.ln.withdrawn":
    "Ποσό {amount} {unit} πληρώθηκε μέσω Lightning. Το νομισματοκοπείο χρέωσε {fee} {unit} σε προμήθειες δρομολόγησης.",
  "wallet.ln.withdrawn_with_change":
    "Ποσό {amount} {unit} πληρώθηκε μέσω Lightning. Το νομισματοκοπείο χρέωσε {fee} {unit} σε προμήθειες δρομολόγησης και επέστρεψε {change} {unit} από το απόθεμα στο υπόλοιπό σας.",
  "wallet.ln.payment_failed": "Η πληρωμή απέτυχε",
  "wallet.ln.deposit_body":
    "Το νομισματοκοπείο σάς δίνει ένα αίτημα πληρωμής. Εξοφλήστε το από οποιοδήποτε πορτοφόλι Lightning και τα sats επιστρέφουν ως ecash που μπορείτε να ξοδέψετε εκτός σύνδεσης.",
  "wallet.ln.pay_invoice_for":
    "Εξοφλήστε αυτό το αίτημα πληρωμής για {amount} {unit}. Το πορτοφόλι περιμένει την πληρωμή και θα εκδώσει αυτόματα το ecash σας.",
  "wallet.ln.expired_body":
    "Αυτό το αίτημα πληρωμής έληξε. Αν το έχετε ήδη εξοφλήσει, το υπόλοιπο πιστώνεται αυτόματα.",
  "wallet.ln.waiting_expires": "Αναμονή για πληρωμή · λήγει σε {countdown}",
  "wallet.ln.withdraw_body":
    "Επικολλήστε ένα αίτημα πληρωμής bolt11 και το νομισματοκοπείο το εξοφλεί από το ecash σας. Πρώτα βλέπετε το απόθεμα δρομολόγησης. Ό,τι δεν χρησιμοποιηθεί για τη δρομολόγηση επιστρέφει στο υπόλοιπό σας.",
  "wallet.ln.up_to": "έως {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Πληρωμή {amount} {unit}",
  "wallet.ln.deposit_title": "Κατάθεση μέσω Lightning",
  "wallet.ln.amount_placeholder": "Ποσό σε sats",
  "wallet.ln.requesting": "Υποβολή αιτήματος…",
  "wallet.ln.get_invoice": "Δημιουργία αιτήματος",
  "wallet.ln.copy_invoice": "Αντιγραφή αιτήματος",
  "wallet.ln.open_wallet": "Άνοιγμα σε πορτοφόλι Lightning",
  "wallet.ln.open_wallet_short": "Άνοιγμα σε πορτοφόλι",
  "wallet.ln.waiting": "Αναμονή για πληρωμή…",
  "wallet.ln.new_invoice": "Δημιουργία νέου αιτήματος πληρωμής",
  "wallet.ln.new_invoice_short": "Νέο αίτημα",
  "wallet.ln.withdraw_title": "Ανάληψη σε Lightning",
  "wallet.ln.scan_invoice": "Σάρωση κωδικού QR αιτήματος πληρωμής Lightning",
  "wallet.ln.paid_from": "Πληρωμή από",
  "wallet.ln.invoice": "Αίτημα πληρωμής",
  "wallet.ln.routing_reserve": "Απόθεμα δρομολόγησης",
  "wallet.ln.reserved": "Δεσμευμένο από το υπόλοιπο",
  "wallet.ln.paying": "Πληρωμή…",
  "wallet.ln.get_quote": "Υπολογισμός κόστους",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed":
    "Δεν ήταν δυνατή η ρύθμιση αντιγράφου ασφαλείας",
  "wallet.backup.on": "Αντίγραφο ασφαλείας ενεργό",
  "wallet.backup.on_body":
    "Το υπόλοιπό σας μπορεί πλέον να ανακατασκευαστεί από αυτές τις δώδεκα λέξεις.\n\nΌ,τι σας έδωσε κάποιος άλλος μένει εκτός της φράσης μέχρι να κάνετε ανανέωση στο νομισματοκοπείο, και η ανάκτηση χρειάζεται τη λίστα νομισματοκοπείων σας, οπότε κρατήστε τη γραμμένη δίπλα στις λέξεις.",
  "wallet.backup.no_phrase": "Δεν υπάρχει αποθηκευμένη φράση",
  "wallet.backup.no_phrase_body":
    "Δεν ήταν δυνατή η ανάγνωση της φράσης ανάκτησης από τον χώρο κλειδιών της συσκευής. Ξεκλειδώστε τη συσκευή και δοκιμάστε ξανά.",
  "wallet.backup.replace_title": "Αντικατάσταση της τρέχουσας φράσης σας;",
  "wallet.backup.replace_body":
    "Έχετε ήδη φράση ανάκτησης. Η επαναφορά μιας διαφορετικής την αντικαθιστά. Τα νομίσματα που καλύπτει ήδη η παλιά φράση μένουν διαθέσιμα για χρήση σε αυτή τη συσκευή, αλλά δεν θα μπορούν πλέον να επαναφερθούν, οπότε βεβαιωθείτε ότι οι παλιές λέξεις είναι γραμμένες πριν συνεχίσετε.",
  "wallet.backup.replace": "Αντικατάσταση",
  "wallet.backup.replace_unseen_body":
    "Αυτό το πορτοφόλι έχει ήδη φράση ανάκτησης, που δημιουργήθηκε για εσάς κατά τη ρύθμισή του, και τα νομίσματά σας δημιουργήθηκαν με αυτήν. Η επαναφορά μιας διαφορετικής φράσης την αντικαθιστά οριστικά. Τα νομίσματα μένουν διαθέσιμα για χρήση σε αυτή τη συσκευή και περνούν στη νέα φράση την επόμενη φορά που θα γίνει ανανέωση σε κάθε νομισματοκοπείο.",
  "wallet.backup.invalid_phrase": "Αυτή η φράση δεν είναι έγκυρη",
  "wallet.backup.invalid_phrase_body":
    "Η φράση έχει ενσωματωμένο άθροισμα ελέγχου και αυτή δεν περνά τον έλεγχο. Ελέγξτε για λέξη με τυπογραφικό λάθος, λέξη που λείπει ή λέξεις που άλλαξαν θέση.",
  "wallet.backup.not_bip39":
    "Αυτές δεν είναι λέξεις BIP-39: {words}. Ελέγξτε την ορθογραφία.",
  "wallet.backup.add_mint_first": "Προσθέστε πρώτα νομισματοκοπείο",
  "wallet.backup.add_mint_first_body":
    "Η ανάκτηση λειτουργεί ρωτώντας ένα νομισματοκοπείο ποια νομίσματα υπέγραψε για εσάς, οπότε πρέπει να ξέρει ποιο νομισματοκοπείο να ρωτήσει. Προσθέστε τα νομισματοκοπεία που χρησιμοποιούσατε και μετά κάντε επαναφορά.",
  "wallet.backup.restore_failed": "Η επαναφορά απέτυχε",
  "wallet.backup.phrase": "Φράση ανάκτησης",
  "wallet.backup.auth_prompt":
    "Επιβεβαιώστε ότι είστε εσείς για να εμφανιστεί η φράση ανάκτησης",
  "wallet.backup.state_unconfirmed":
    "Αντίγραφο ασφαλείας ενεργό αλλά ανεπιβεβαίωτο",
  "wallet.backup.state_off": "Αντίγραφο ασφαλείας ανενεργό",
  "wallet.backup.badge_on": "Ενεργό",
  "wallet.backup.badge_unconfirmed": "Ανεπιβεβαίωτο",
  "wallet.backup.badge_off": "Ανενεργό",
  "wallet.backup.view": "Προβολή φράσης ανάκτησης",
  "wallet.backup.setup": "Ρύθμιση φράσης ανάκτησης",
  "wallet.backup.view_short": "Προβολή φράσης",
  "wallet.backup.setup_short": "Ρύθμιση",
  "wallet.backup.restore": "Επαναφορά πορτοφολιού από φράση ανάκτησης",
  "wallet.backup.restore_short": "Επαναφορά",
  "wallet.backup.setup_title": "Ρύθμιση φράσης ανάκτησης",
  "wallet.backup.on_body_short":
    "Το υπόλοιπό σας μπορεί να ανακατασκευαστεί σε νέα συσκευή από τις δώδεκα λέξεις σας.",
  "wallet.backup.unconfirmed_body":
    "Δεν επιβεβαιώσατε ποτέ ένα γραπτό αντίγραφο. Αυτή τη στιγμή οι λέξεις υπάρχουν μόνο σε αυτό το τηλέφωνο, ενώ ένα αντίγραφο ασφαλείας υπάρχει ακριβώς για την περίπτωση που χαθεί αυτό το τηλέφωνο. Δείτε τη φράση και γράψτε την.",
  "wallet.backup.not_covered":
    "Ποσό {amount} δεν καλύπτεται ακόμη. Τα νομίσματα που σας έδωσαν φέρουν τα μυστικά του αποστολέα, οπότε περνούν στη φράση σας μόνο αφού ανταλλαχθούν. Κάντε ανανέωση σε ένα νομισματοκοπείο για να τα ασφαλίσετε.",
  "wallet.backup.off_body":
    "Το ecash σας υπάρχει μόνο σε αυτό το τηλέφωνο. Αν το χάσετε, κανείς δεν μπορεί να ανακτήσει τα χρήματα, ούτε εσείς. Η φράση ανάκτησης είναι δώδεκα λέξεις που μπορούν να ανακατασκευάσουν το υπόλοιπό σας οπουδήποτε.",
  "wallet.backup.about_to_see":
    "Πρόκειται να δείτε δώδεκα λέξεις. Αυτές είναι τα χρήματα.",
  "wallet.backup.exact_order":
    "Δώδεκα λέξεις, σε αυτή ακριβώς τη σειρά. Όποιος τις έχει, έχει και το υπόλοιπό σας.",
  "wallet.backup.verify_body":
    "Μια φράση που δεν έγραψε κανείς είναι χειρότερη από καμία φράση, γιατί μοιάζει με δίχτυ ασφαλείας που δεν υπάρχει. Δύο λέξεις για επιβεβαίωση.",
  "wallet.backup.verify_mismatch":
    "Δεν ταιριάζει. Ελέγξτε το γραπτό σας αντίγραφο.",
  "wallet.backup.restore_body":
    "Εισαγάγετε τις δώδεκα λέξεις. Το Airhop ξαναπαράγει τα νομίσματά σας και ρωτά κάθε νομισματοκοπείο ποια από αυτά υπέγραψε, ώστε το υπόλοιπο να επιστρέψει από τα αρχεία που τηρεί το νομισματοκοπείο.",
  "wallet.backup.warn_secret":
    "Όποιος τις διαβάσει μπορεί να πάρει το υπόλοιπό σας. Μην τραβάτε στιγμιότυπο οθόνης και μην τις αποθηκεύετε σε αυτό το τηλέφωνο.",
  "wallet.backup.warn_paper":
    "Γράψτε τις σε χαρτί και φυλάξτε τις σε ασφαλές μέρος. Το Airhop δεν μπορεί να σας τις δείξει ξανά αν χαθεί το τηλέφωνο.",
  "wallet.backup.warn_scope":
    "Ανακατασκευάζουν μόνο το ecash σας. Η ταυτότητα, οι συνομιλίες και οι επαφές σας δεν καλύπτονται.",
  "wallet.backup.warn_mints":
    "Η ανάκτηση πρέπει να ρωτήσει ένα νομισματοκοπείο ποια νομίσματα υπέγραψε, οπότε γράψτε τη λίστα νομισματοκοπείων σας δίπλα στις λέξεις.",
  "wallet.backup.preparing": "Προετοιμασία…",
  "wallet.backup.show_phrase": "Εμφάνιση της φράσης μου",
  "wallet.backup.your_phrase": "Η φράση ανάκτησής σας",
  "wallet.backup.write_down": "Καταγράψτε τις",
  "wallet.backup.copy_phrase": "Αντιγραφή φράσης ανάκτησης στο πρόχειρο",
  "wallet.backup.copy_clipboard": "Αντιγραφή στο πρόχειρο",
  "wallet.backup.written_down": "Τις έχω γράψει",
  "wallet.backup.check_copy": "Έλεγχος του αντιγράφου σας",
  "wallet.backup.confirm": "Επιβεβαίωση",
  "wallet.backup.restore_title": "Επαναφορά από φράση",
  "wallet.backup.phrase_placeholder": "δώδεκα λέξεις, χωρισμένες με κενά",
  "wallet.backup.no_mints_yet":
    "Δεν έχουν προστεθεί ακόμη νομισματοκοπεία. Η ανάκτηση πρέπει να ρωτήσει ένα συγκεκριμένο νομισματοκοπείο, οπότε προσθέστε πρώτα αυτά που χρησιμοποιούσατε.",
  "wallet.backup.scanning": "Σάρωση…",
  "wallet.backup.restore_progress":
    "{mint} · σύνολο κλειδιών {step} από {total}",
  "wallet.backup.will_scan":
    "Θα σαρωθούν: {mints}. Ένα νομισματοκοπείο που δεν έχετε προσθέσει δεν ερωτάται ποτέ, οπότε το υπόλοιπό του μένει αόρατο.",
  "wallet.backup.word_n": "Λέξη {position}",
  "wallet.backup.unreachable_mints":
    "Δεν ήταν δυνατή η σύνδεση με: {mints}. Τυχόν υπόλοιπο εκεί εξακολουθεί να υπάρχει. Δοκιμάστε ξανά όταν έχετε καλύτερη σύνδεση.",
  "wallet.backup.nothing_recovered":
    "Δεν ανακτήθηκε τίποτα από τα νομισματοκοπεία που σαρώθηκαν.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Σήμανση παραλαβής;",
  "wallet.delivered.body":
    "Αυτό αφαιρεί οριστικά {amount} {unit} από το πορτοφόλι σας. Αν δεν έφτασε ποτέ στην πραγματικότητα, δεν θα μπορείτε να το ανακαλέσετε.",
  "wallet.delivered.body_generic":
    "Αυτό αφαιρεί οριστικά το δεσμευμένο ποσό από το πορτοφόλι σας. Αν δεν έφτασε ποτέ στην πραγματικότητα, δεν θα μπορείτε να το ανακαλέσετε.",
  "wallet.delivered.cancel": "Όχι ακόμη",
  "wallet.delivered.confirm": "Το έλαβε",
  "wallet.reclaim.title": "Ανάκληση αυτού του διακριτικού;",
  "wallet.reclaim.body":
    "Το ποσό {amount} {unit} επιστρέφει στο υπόλοιπό σας, και το διακριτικό που δώσατε παύει να λειτουργεί μόλις γίνει δυνατή η σύνδεση με το νομισματοκοπείο. Αν το άλλο άτομο το εξαργυρώσει πριν από αυτό, παραμένει δικό του.",
  "wallet.reclaim.keep": "Διατήρηση σε αναμονή",
  "wallet.reclaim.confirm": "Ανάκληση",
  "wallet.reclaim.claimed_title": "Το έχει ήδη παραλάβει",
  "wallet.reclaim.claimed_body":
    "Το νομισματοκοπείο αναφέρει ότι αυτό το διακριτικό έχει ήδη εξαργυρωθεί, οπότε το ποσό {amount} {unit} έφτασε στον προορισμό του και δεν επέστρεψε τίποτα στο υπόλοιπό σας.",
  "wallet.copied.token_body":
    "Το διακριτικό βρίσκεται στο πρόχειρο. Παραμένει δεσμευμένο εδώ μέχρι να σημειώσετε την παραλαβή, ώστε να μπορείτε να το επικολλήσετε ξανά αν η πρώτη προσπάθεια αποτύχει.",
  "wallet.copied.refused_token_body":
    "Το διακριτικό βρίσκεται στο πρόχειρο. Αυτό το πορτοφόλι δεν το υπολογίζει πλέον, οπότε μπορείτε να το επιστρέψετε σε όποιον το έστειλε.",
  "wallet.copied.phrase_body":
    "Επικολλήστε τη σε έναν διαχειριστή συνθηματικών και μετά εκκαθαρίστε το πρόχειρο. Άλλες εφαρμογές μπορούν να διαβάσουν το πρόχειρο, και σε ορισμένες ρυθμίσεις συγχρονίζεται με τις άλλες συσκευές σας.",
  "wallet.refresh.failed": "Η ανανέωση απέτυχε",
  "wallet.refresh.partly": "Μερική ανανέωση",
  "wallet.refresh.done": "Ανανεώθηκε",
  "wallet.refresh.unreachable":
    "Δεν ήταν δυνατή η σύνδεση με: {mints}. Όλα τα άλλα είναι ενημερωμένα.",
  "wallet.refresh.swapped":
    "Ποσό {amount} {unit} επιβεβαιώθηκε και ανταλλάχθηκε με νέο ecash.",
  "wallet.refresh.secured":
    "Ποσό {amount} {unit} καλύπτεται πλέον από τη φράση ανάκτησής σας.",
  "wallet.refresh.refused":
    "Ποσό {amount} {unit} απορρίφθηκε από το νομισματοκοπείο και αφαιρέθηκε από το υπόλοιπό σας. Η Δραστηριότητα κρατά το διακριτικό.",
  "wallet.refresh.still_unconfirmed":
    "Ποσό {amount} {unit} περιμένει ακόμη το νομισματοκοπείο και θα επιβεβαιωθεί αργότερα.",
  "wallet.refresh.all_confirmed":
    "Όλα εδώ είχαν ήδη επιβεβαιωθεί με το νομισματοκοπείο.",
  "wallet.pending.reserved_desc":
    "Δημιουργήθηκε και δεσμεύτηκε, η παράδοση δεν έχει επιβεβαιωθεί. Τα νομίσματα κρατούνται εκτός του υπολοίπου σας ώστε να μην μπορούν να ξοδευτούν δύο φορές.",
  "wallet.pending.locked_desc":
    "Είναι ήδη κλειδωμένο στο κλειδί του παραλήπτη, οπότε μόνο με αυτό το κλειδί μπορεί να ξοδευτεί. Απλώς δεν έχει φτάσει ακόμη στον προορισμό του. Κοινοποιήστε το διακριτικό για να ολοκληρωθεί.",
  "wallet.pending.show_qr": "Εμφάνιση αυτού του διακριτικού ως κωδικού QR",
  "wallet.pending.copy_again": "Αντιγραφή του διακριτικού ξανά",
  "wallet.pending.share_again": "Κοινοποίηση του διακριτικού ξανά",
  "wallet.pending.mark_delivered": "Σήμανση παραλαβής",
  "wallet.pending.delivered": "Παραλήφθηκε",
  "wallet.pending.reclaim_into":
    "Ανάκληση αυτού του διακριτικού στο υπόλοιπό σας",
  "wallet.activity.title": "Δραστηριότητα",
  "wallet.activity.none": "Τίποτα ακόμη",
  "wallet.activity.none_hint":
    "Πρώτη φορά με ecash; Πατήστε {help} παραπάνω για να δείτε πώς λειτουργεί.",
  "wallet.activity.show_fewer": "Εμφάνιση λιγότερων πληρωμών",
  "wallet.activity.show_less": "Εμφάνιση λιγότερων",
  "wallet.activity.received_unconfirmed": "Λήφθηκε, χωρίς επιβεβαίωση",
  "wallet.activity.received": "Λήφθηκε",
  "wallet.activity.receive_failed": "Η λήψη απέτυχε",
  "wallet.activity.reclaimed": "Ανακλήθηκε",
  "wallet.activity.send_failed": "Η αποστολή απέτυχε",
  "wallet.activity.sent": "Στάλθηκε",
  "wallet.activity.status_pending": "σε αναμονή",
  "wallet.activity.status_failed": "απέτυχε",
  "wallet.activity.status_reclaimed": "ανακλήθηκε",
  "wallet.activity.status_expired": "έληξε",
  "wallet.activity.ln_deposit": "Κατάθεση μέσω Lightning",
  "wallet.activity.ln_withdrawal": "Ανάληψη μέσω Lightning",
  "wallet.activity.nutzap_received": "Λήφθηκε nutzap",
  "wallet.activity.nutzap_claiming": "Nutzap, σε παραλαβή",
  "wallet.activity.spent_removed": "Αφαιρέθηκαν ξοδεμένα νομίσματα",
  "wallet.activity.refreshed": "Ελέγχθηκε με το νομισματοκοπείο",
  "wallet.activity.refreshing": "Έλεγχος με το νομισματοκοπείο",
  "wallet.activity.copy_refused": "Αντιγραφή του διακριτικού που απορρίφθηκε",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Mesh εκτός σύνδεσης",
  "wallet.mesh_offline_body":
    "Η υπηρεσία mesh δεν εκτελείται, οπότε δεν υπάρχει πού να παραδοθεί το διακριτικό. Παραμένει δεσμευμένο στη Δραστηριότητα.",
  "wallet.xfer.route_mesh":
    "Παραδόθηκε απευθείας στη συσκευή του άλλου ατόμου μέσω του mesh.",
  "wallet.xfer.route_nostr":
    "Το άλλο άτομο ήταν εκτός εμβέλειας Bluetooth, οπότε στάλθηκε μέσω διαδικτύου.",
  "wallet.xfer.route_courier":
    "Δεν υπάρχει διαδρομή προς το άλλο άτομο αυτή τη στιγμή. Θα το μεταφέρουν άλλες συσκευές και θα παραδοθεί όταν κάποια φτάσει κοντά του.",
  "wallet.xfer.route_queued":
    "Το άλλο άτομο δεν είναι ακόμη προσβάσιμο. Μπήκε σε ουρά και θα σταλεί μόλις γίνει.",
  "wallet.xfer.route_too_large_airhop":
    "Πολύ μεγάλο για αποστολή μέσω διαδικτύου ή με κούριερ. Στέλνεται μέσω Bluetooth όταν το άλλο άτομο επιστρέψει εντός εμβέλειας, ή κοινοποιήστε το διακριτικό από τη Δραστηριότητα για να πληρώσετε τώρα.",
  "wallet.xfer.route_too_large":
    "Πολύ μεγάλο για οποιαδήποτε διαδρομή: ένα διακριτικό αυτού του μεγέθους φτάνει μόνο σε τηλέφωνο με Airhop μέσω Bluetooth. Κοινοποιήστε το από τη Δραστηριότητα για να πληρώσετε.",
  "wallet.xfer.mesh_offline_body":
    "Η υπηρεσία mesh δεν εκτελείται, οπότε δεν υπάρχει τρόπος να παραδοθεί το διακριτικό. Δεν χρεώθηκε τίποτα.",
  "wallet.xfer.could_not_send": "Δεν ήταν δυνατή η αποστολή",
  "wallet.xfer.inexact_body":
    "Τα νομίσματά σας δεν μπορούν να σχηματίσουν ακριβώς {amount} {unit} εκτός σύνδεσης. Το μικρότερο διακριτικό που μπορείτε να δημιουργήσετε είναι {spend} {unit}, και τα επιπλέον {extra} {unit} πηγαίνουν στο άλλο άτομο χωρίς δυνατότητα επιστροφής.",
  "wallet.xfer.send_amount": "Αποστολή {amount}",
  "wallet.xfer.mesh_offline": "Mesh εκτός σύνδεσης",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Κλειδώθηκε στο κλειδί του άλλου ατόμου και δημοσιεύτηκε στο Nostr. Του ανήκει είτε είναι σε σύνδεση είτε όχι.",
  "wallet.pay.rail_nutzap_dm":
    "Κλειδώθηκε στο κλειδί του άλλου ατόμου. Ο διακομιστής δεν το δέχτηκε, οπότε στάλθηκε ως μήνυμα.",
  "wallet.pay.rail_nutzap_undelivered":
    "Κλειδώθηκε στο κλειδί του άλλου ατόμου, αλλά τίποτα δεν μπόρεσε να το μεταφέρει ακόμη. Βρίσκεται σε ουρά, και το διακριτικό είναι στη Δραστηριότητα.",
  "wallet.pay.final":
    "Οι κλειδωμένες πληρωμές δεν ανακαλούνται: μόνο το κλειδί του άλλου ατόμου μπορεί πλέον να ξοδέψει αυτά τα νομίσματα.",
  "wallet.pay.reclaimable":
    "Μπορείτε να το ανακαλέσετε στη Δραστηριότητα μέχρι να επιβεβαιώσετε ότι έφτασε.",
  "wallet.pay.why_no_relay":
    "Στάλθηκε έτσι επειδή δεν υπήρχε σύνδεση με διακομιστή.",
  "wallet.pay.why_no_shared_mint":
    "Στάλθηκε έτσι επειδή δεν έχετε αρκετό ποσό σε κανένα νομισματοκοπείο που δέχεται το άλλο άτομο.",
  "wallet.pay.why_no_nutzap_info":
    "Στάλθηκε έτσι επειδή ο παραλήπτης δεν έχει δημοσιεύσει πληροφορίες nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} προς {name}",
  "wallet.pay.thread_receipt":
    "Στείλατε {amount} {unit}, με κλείδωμα στο κλειδί του άλλου ατόμου.",
  "wallet.pay.title": "Αποστολή ecash",
  "wallet.pay.to": "Προς {name}",
  "wallet.pay.amount": "Ποσό σε sats",
  "wallet.pay.memo": "Σημείωμα (προαιρετικό, δημόσιο)",
  "wallet.pay.send": "Αποστολή",
  "wallet.pay.sending": "Αποστολή…",
  "wallet.pay.action": "Αποστολή ecash",
  "wallet.pay.confirm_title": "Αποστολή {amount} {unit} σε {name};",
  "wallet.pay.confirm_final":
    "Κλειδώνεται στο κλειδί του άλλου ατόμου. Μετά την αποστολή, δεν μπορεί να ανακληθεί.",
  "wallet.pay.confirm_reclaimable":
    "Μπορείτε να το ανακαλέσετε από τη Δραστηριότητα μέχρι να το παραλάβει το άλλο άτομο.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Πρόσβαση στην κάμερα",
  "wallet.scan.camera_purpose": "για να σαρώσετε έναν κωδικό QR ecash",
  "wallet.scan.photo_label": "Πρόσβαση στις φωτογραφίες",
  "wallet.scan.photo_purpose":
    "για να διαβάσετε έναν κωδικό QR ecash από μια εικόνα",
  "wallet.scan.no_token": "Δεν βρέθηκε διακριτικό ecash σε αυτή την εικόνα.",
  "wallet.scan.no_invoice":
    "Δεν βρέθηκε αίτημα πληρωμής Lightning σε αυτή την εικόνα.",
  "wallet.scan.unreadable": "Δεν ήταν δυνατή η ανάγνωση αυτής της εικόνας.",
  "wallet.scan.camera_failed":
    "Δεν ήταν δυνατή η εκκίνηση της κάμερας. Κλείστε άλλες εφαρμογές κάμερας και δοκιμάστε ξανά.",
  "wallet.scan.close": "Κλείσιμο σαρωτή",
  "wallet.scan.on_device":
    "Η ανάγνωση γίνεται σε αυτή τη συσκευή. Τίποτα δεν στέλνεται πουθενά.",
  "wallet.scan.aim_token": "Στρέψτε την κάμερα σε κωδικό QR ecash.",
  "wallet.scan.aim_invoice":
    "Στρέψτε την κάμερα σε κωδικό QR αιτήματος πληρωμής Lightning.",
  "wallet.scan.title_token": "Σάρωση ecash",
  "wallet.scan.title_invoice": "Σάρωση αιτήματος",
  "wallet.scan.title_any": "Σάρωση κωδικού QR",
  "wallet.scan.aim_any":
    "Στρέψτε την κάμερα σε κωδικό QR διακριτικού, αιτήματος πληρωμής ή npub.",
  "wallet.scan.no_any":
    "Δεν βρέθηκε διακριτικό, αίτημα πληρωμής ή npub σε αυτή την εικόνα.",
  "wallet.scan.not_usable":
    "Αυτός ο κωδικός QR δεν μπορεί να χρησιμοποιηθεί εδώ από το Airhop.",
  "wallet.scan.use_camera_a11y": "Σάρωση με την κάμερα",
  "wallet.scan.use_camera": "Χρήση κάμερας",
  "wallet.scan.pick_image_a11y": "Ανάγνωση κωδικού QR από αποθηκευμένη εικόνα",
  "wallet.scan.pick_image": "Επιλογή από φωτογραφίες",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Τι είναι το Cashu;",
  "wallet.explain.intro":
    "Το Cashu είναι ecash για το Bitcoin. Ένα διακριτικό είναι μια συμβολοσειρά που αξίζει χρήματα για όποιον την κατέχει, υπογεγραμμένη τυφλά από ένα νομισματοκοπείο ώστε το νομισματοκοπείο να μην μπορεί να ξέρει ποιος ξόδεψε τι. Χωρίς λογαριασμούς, χωρίς στοιχεία σύνδεσης. Το Airhop δεν κρατά ποτέ τα χρήματά σας: τα νομίσματά σας βρίσκονται σε αυτό το τηλέφωνο, και τα εκδίδουν τα νομισματοκοπεία που επιλέγετε.",
  "wallet.explain.send": "Αποστολή",
  "wallet.explain.send_desc":
    "Μετατρέπει ένα ποσό σε διακριτικό που μπορείτε να δώσετε σε άτομο κοντά σας μέσω Bluetooth ή να κοινοποιήσετε ως κείμενο. Λειτουργεί χωρίς διαδίκτυο. Τα νομίσματα μένουν δεσμευμένα μέχρι να επιβεβαιώσετε ότι έφτασε.",
  "wallet.explain.receive": "Λήψη",
  "wallet.explain.receive_desc":
    "Επικολλήστε ένα διακριτικό για να το προσθέσετε. Με σύνδεση ανταλλάσσεται αμέσως στο νομισματοκοπείο, κάτι που το κάνει αποδεδειγμένα δικό σας. Χωρίς σύνδεση αποθηκεύεται ανεπιβεβαίωτο και επιβεβαιώνεται αυτόματα με το νομισματοκοπείο μόλις συνδεθείτε ξανά.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Πληρώνει μια ταυτότητα Nostr. Αν το άλλο άτομο δημοσιεύει πληροφορίες nutzap NIP-61, το ecash κλειδώνεται στο κλειδί του ώστε μόνο αυτό να μπορεί να το ξοδέψει. Διαφορετικά στέλνεται ως κρυπτογραφημένο προσωπικό μήνυμα. Απαιτεί διαδίκτυο.",
  "wallet.explain.add_mint": "Προσθήκη νομισματοκοπείου",
  "wallet.explain.add_mint_desc":
    "Αποθηκεύει το νομισματοκοπείο που εκδίδει και εξαργυρώνει το ecash σας και κρατά τα δημόσια κλειδιά του, ώστε τα διακριτικά του να επαληθεύονται εκτός σύνδεσης. Επιλέξτε ένα νομισματοκοπείο που θα εμπιστευόσασταν με το υπόλοιπο που κρατάτε εκεί.",
  "wallet.explain.phrase": "Φράση ανάκτησης",
  "wallet.explain.phrase_desc":
    "Τα νομίσματά σας παράγονται από δώδεκα λέξεις που δημιουργεί το πορτοφόλι στην αρχή, οπότε ένα νέο τηλέφωνο μπορεί να ανακατασκευάσει το υπόλοιπο ρωτώντας τα νομισματοκοπεία σας ποια νομίσματα υπέγραψαν. Μέχρι να τις δείτε και να τις γράψετε, υπάρχουν μόνο σε αυτό το τηλέφωνο.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Πορτοφόλι κλειδωμένο",
  "wallet.err.mint_unreachable": "Νομισματοκοπείο μη προσβάσιμο",
  "wallet.err.tor_blocked": "Αποκλείεται όσο το Tor είναι ενεργό",
  "wallet.err.insufficient": "Ανεπαρκές υπόλοιπο",
  "wallet.err.exact_amount": "Αδύνατη η αποστολή αυτού του ακριβούς ποσού",
  "wallet.err.no_mint": "Κανένα νομισματοκοπείο",
  "wallet.err.mint_unsupported": "Το νομισματοκοπείο δεν το υποστηρίζει",
  "wallet.err.mint_refused": "Άρνηση νομισματοκοπείου",
  "wallet.err.unreadable": "Μη αναγνώσιμο διακριτικό",
  "wallet.err.rejected": "Το διακριτικό απορρίφθηκε",
  "wallet.err.already_spent": "Έχει ήδη ξοδευτεί",
  "wallet.err.change_pending": "Πληρώθηκε, ρέστα σε αναμονή",
  "wallet.svc.mint_unreachable":
    "Δεν ήταν δυνατή η σύνδεση με το νομισματοκοπείο.",
  "wallet.svc.mint_http_error":
    "Το νομισματοκοπείο απάντησε με σφάλμα (HTTP {status}).",
  "wallet.svc.tor_ios":
    "Τα αιτήματα προς νομισματοκοπεία δεν περνούν μέσω Tor στο iOS.",
  "wallet.svc.tor_ios_body":
    "Στο iOS, το Tor καλύπτει μόνο το Nostr, οπότε αυτό το αίτημα θα έφτανε στο νομισματοκοπείο μέσω του διαδικτύου εκτός Tor και θα συνέδεε τη διεύθυνση IP σας με αυτό το ecash. Ενεργοποιήστε τη ρύθμιση «{setting}» στις Ρυθμίσεις ή απενεργοποιήστε πρώτα το Tor. Η αποστολή και η λήψη ecash μέσω του mesh εξακολουθούν να λειτουργούν.",
  "wallet.svc.internet_off":
    "Το διαδίκτυο είναι ανενεργό, οπότε δεν είναι δυνατή η σύνδεση με το νομισματοκοπείο.",
  "wallet.svc.internet_off_body":
    "Ενεργοποιήστε τη ρύθμιση «{setting}» στις Ρυθμίσεις. Η αποστολή και η λήψη ecash κοντά σας εξακολουθούν να λειτουργούν.",
  "wallet.svc.keys_uncached":
    "Τα κλειδιά αυτού του νομισματοκοπείου δεν είναι αποθηκευμένα σε αυτή τη συσκευή.",
  "wallet.svc.keys_uncached_body":
    "Ανοίξτε το πορτοφόλι μία φορά ενώ είστε σε σύνδεση για να τα λάβετε.",
  "wallet.svc.phrase_invalid": "Αυτή η φράση ανάκτησης δεν είναι έγκυρη.",
  "wallet.svc.phrase_invalid_body":
    "Ελέγξτε για λέξη με τυπογραφικό λάθος ή λέξη που λείπει. Η φράση έχει ενσωματωμένο άθροισμα ελέγχου, οπότε μία μόνο λάθος λέξη κάνει ολόκληρη τη φράση άκυρη.",
  "wallet.svc.phrase_unreadable":
    "Δεν ήταν δυνατή η ανάγνωση της φράσης ανάκτησής σας σε αυτό το τηλέφωνο.",
  "wallet.svc.phrase_unreadable_body":
    "Δεν άλλαξε τίποτα και δεν δημιουργήθηκε νέα φράση. Δοκιμάστε ξανά μόλις ξεκλειδωθεί το τηλέφωνο. Στο μεταξύ, το ecash σας εξακολουθεί να λειτουργεί.",
  "wallet.svc.need_mint": "Προσθέστε πρώτα τουλάχιστον ένα νομισματοκοπείο.",
  "wallet.svc.need_mint_body":
    "Η ανάκτηση λειτουργεί ρωτώντας ένα νομισματοκοπείο ποια νομίσματα υπέγραψε για εσάς, οπότε πρέπει να ξέρει ποιο νομισματοκοπείο να ρωτήσει.",
  "wallet.svc.restored": "Έγινε επαναφορά από φράση ανάκτησης",
  "wallet.svc.storage_locked":
    "Ο αποθηκευτικός χώρος του πορτοφολιού είναι κλειδωμένος.",
  "wallet.svc.storage_locked_body":
    "Το Airhop κρατά το ecash σας σε κρυπτογραφημένο αρχείο του οποίου το κλειδί βρίσκεται στον χώρο κλειδιών της συσκευής. Ξεκλειδώστε τη συσκευή και ανοίξτε ξανά την εφαρμογή.",
  "wallet.svc.bad_url": "Αυτή δεν είναι έγκυρη διεύθυνση URL.",
  "wallet.svc.needs_https":
    "Η διεύθυνση URL ενός νομισματοκοπείου πρέπει να ξεκινά με https://.",
  "wallet.svc.refuse_http": "Άρνηση χρήσης νομισματοκοπείου μέσω απλού http.",
  "wallet.svc.refuse_http_body":
    "Οποιοσδήποτε στη διαδρομή του δικτύου θα μπορούσε να διαβάσει ή να αλλοιώσει το ecash σας. Χρησιμοποιήστε νομισματοκοπείο με https://.",
  "wallet.svc.mint_not_saved":
    "Δεν ήταν δυνατή η αποθήκευση του νομισματοκοπείου.",
  "wallet.svc.unreadable_token": "Αυτό δεν είναι αναγνώσιμο διακριτικό Cashu.",
  "wallet.svc.unreadable_token_body":
    "Τα διακριτικά ξεκινούν με cashuA ή cashuB. Ελέγξτε ότι δεν κόπηκε κάτι κατά την αντιγραφή.",
  "wallet.svc.keyset_unknown":
    "Αυτό το διακριτικό χρησιμοποιεί νέα κλειδιά από το νομισματοκοπείο του.",
  "wallet.svc.keyset_unknown_body":
    "Δεν είναι δυνατή η σύνδεση με το νομισματοκοπείο αυτή τη στιγμή για τη λήψη τους. Δεν χάθηκε τίποτα: κάντε ξανά λήψη μόλις συνδεθείτε.",
  "wallet.svc.keyset_rotated":
    "Το νομισματοκοπείο μόλις άλλαξε τα κλειδιά του.",
  "wallet.svc.keyset_rotated_body":
    "Απέρριψε το αίτημα πριν μετακινηθεί οτιδήποτε, οπότε το υπόλοιπό σας δεν άλλαξε. Δοκιμάστε ξανά σε ένα λεπτό.",
  "wallet.svc.wrong_mint":
    "Αυτό το διακριτικό δεν υπογράφηκε από το νομισματοκοπείο που αναφέρει.",
  "wallet.svc.wrong_mint_body":
    "Η υπογραφή τουλάχιστον ενός νομίσματος δεν ταιριάζει με τα κλειδιά του νομισματοκοπείου. Δεν προστέθηκε τίποτα.",
  "wallet.svc.unit_mismatch":
    "Τα νομίσματα αυτού του διακριτικού δεν είναι στη μονάδα που αναφέρει.",
  "wallet.svc.unit_mismatch_body":
    "Φέρει την ετικέτα {label}, αλλά ορισμένα από τα νομίσματά του εκδόθηκαν σε {actual}. Ζητήστε νέο διακριτικό από τον αποστολέα. Δεν προστέθηκε τίποτα.",
  "wallet.svc.locked_other":
    "Αυτά τα νομίσματα είναι κλειδωμένα στο πορτοφόλι κάποιου άλλου.",
  "wallet.svc.locked_other_body":
    "Μόνο το άτομο στο οποίο κλειδώθηκαν μπορεί να τα παραλάβει. Δεν προστέθηκε τίποτα.",
  "wallet.svc.coins_refused":
    "Το νομισματοκοπείο απέρριψε αυτά τα νομίσματα, οπότε δεν υπολογίζονται πλέον. Το διακριτικό φυλάσσεται εδώ αν θέλετε να το επιστρέψετε.",
  "wallet.svc.coins_unredeemable":
    "Αυτά τα νομίσματα δεν μπορούν να εξαργυρωθούν σε αυτό το νομισματοκοπείο, οπότε δεν υπολογίζονται πλέον. Το διακριτικό φυλάσσεται εδώ αν θέλετε να το επιστρέψετε.",
  "wallet.svc.reclaim_refused":
    "Το νομισματοκοπείο δεν δέχτηκε πίσω τα νομίσματα αυτής της αποστολής, οπότε δεν υπολογίζονται πλέον. Το διακριτικό τους φυλάσσεται εδώ για αντιγραφή.",
  "wallet.svc.locked_ours_offline":
    "Αυτή η πληρωμή είναι κλειδωμένη στο πορτοφόλι σας.",
  "wallet.svc.locked_ours_offline_body":
    "Παραλάβετέ τη μόλις συνδεθείτε. Κανείς άλλος δεν μπορεί να την πάρει στο μεταξύ.",
  "wallet.svc.offline_cap":
    "Εκτός σύνδεσης, το ανεπιβεβαίωτο ecash περιορίζεται σε {limit} ανά νομισματοκοπείο.",
  "wallet.svc.offline_unchecked":
    "Αυτό το ecash δεν μπορεί να ελεγχθεί εκτός σύνδεσης.",
  "wallet.svc.claim_online_body":
    "Παραλάβετέ το μόλις συνδεθείτε, όταν το νομισματοκοπείο μπορεί να το επιβεβαιώσει.",
  "wallet.svc.already_spent": "Αυτό το ecash έχει ήδη ξοδευτεί.",
  "wallet.svc.already_spent_body":
    "Όποιος έστειλε αυτό το διακριτικό το εξαργύρωσε πρώτα ή έστειλε το ίδιο διακριτικό σε κάποιον άλλο.",
  "wallet.svc.amount_positive": "Εισαγάγετε ποσό μεγαλύτερο από μηδέν.",
  "wallet.svc.coins_raced":
    "Αυτά τα νομίσματα μόλις χρησιμοποιήθηκαν από άλλη πληρωμή.",
  "wallet.svc.coins_raced_body":
    "Δεν χρεώθηκε τίποτα. Δοκιμάστε ξανά και το πορτοφόλι θα επιλέξει διαφορετικά νομίσματα.",
  "wallet.svc.no_ecash": "Δεν υπάρχει ecash ακόμη.",
  "wallet.svc.no_ecash_body":
    "Προσθέστε ένα νομισματοκοπείο και κάντε κατάθεση μέσω Lightning, ή λάβετε ένα διακριτικό από κάποιον.",
  "wallet.svc.split_across_mints":
    "Το υπόλοιπό σας είναι μοιρασμένο σε πολλά νομισματοκοπεία.",
  "wallet.svc.mint_says_spent":
    "Το νομισματοκοπείο ανέφερε ότι αυτό το ecash έχει ήδη ξοδευτεί.",
  "wallet.svc.issue_against_invoice":
    "εκδώσει ecash έναντι αιτήματος πληρωμής Lightning",
  "wallet.svc.pay_invoice": "εξοφλήσει αίτημα πληρωμής Lightning",
  "wallet.svc.unknown_deposit": "Άγνωστη κατάθεση.",
  "wallet.svc.invoice_expired_before":
    "Το αίτημα πληρωμής έληξε πριν εξοφληθεί.",
  "wallet.svc.invoice_expired": "Αυτό το αίτημα πληρωμής έληξε.",
  "wallet.svc.invoice_unpaid": "Το αίτημα πληρωμής δεν έχει εξοφληθεί ακόμη.",
  "wallet.svc.payment_unknown_after":
    "{reason} Η κατάσταση της πληρωμής είναι άγνωστη. Θα ελεγχθεί ξανά στην επόμενη ανανέωση.",
  "wallet.svc.melt_change_pending": "Το αίτημα πληρωμής σας εξοφλήθηκε.",
  "wallet.svc.melt_change_pending_body":
    "Το νομισματοκοπείο δεν έχει επιστρέψει ακόμη την αχρησιμοποίητη προμήθεια δρομολόγησης. Θα παραληφθεί αυτόματα στην επόμενη ανανέωση, και στο μεταξύ δεν χάνεται τίποτα.",
  "wallet.svc.mint_did_not_pay":
    "Το νομισματοκοπείο δεν εξόφλησε αυτό το αίτημα πληρωμής. Το υπόλοιπό σας δεν άλλαξε.",
  "wallet.svc.not_an_invoice": "Αυτό δεν είναι αίτημα πληρωμής Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Επικολλήστε ένα αίτημα πληρωμής bolt11 που ξεκινά με lnbc.",
  "wallet.svc.insufficient_for_invoice":
    "Ανεπαρκές υπόλοιπο για αυτό το αίτημα πληρωμής.",
  "wallet.svc.coins_raced_invoice_body":
    "Δεν χρεώθηκε τίποτα και το αίτημα πληρωμής δεν εξοφλήθηκε. Δοκιμάστε ξανά.",
  "wallet.svc.same_mint": "Επιλέξτε διαφορετικό νομισματοκοπείο προορισμού.",
  "wallet.svc.same_mint_body":
    "Η πηγή και ο προορισμός είναι το ίδιο νομισματοκοπείο, οπότε δεν υπάρχει κάτι να μεταφερθεί.",
  "wallet.svc.quote_failed_retried":
    "Ο υπολογισμός κόστους απέτυχε, έγινε νέα προσπάθεια ενοποίησης",
  "wallet.svc.amount_unfit_retried":
    "Το ποσό δεν χωρούσε, έγινε νέα προσπάθεια ενοποίησης",
  "wallet.svc.cannot_size":
    "Δεν ήταν δυνατός ο υπολογισμός του μεγέθους αυτής της μεταφοράς.",
  "wallet.svc.insufficient_at_mint": "Ανεπαρκές υπόλοιπο σε {mint}.",
  "wallet.svc.inexact_title":
    "Τα νομίσματά σας δεν μπορούν να σχηματίσουν ακριβώς {amount} {unit} εκτός σύνδεσης.",
  "wallet.svc.inexact_detail":
    "Το μικρότερο διακριτικό που μπορείτε να στείλετε είναι {spend} {unit}. Εκτός σύνδεσης δεν υπάρχουν ρέστα, οπότε τα επιπλέον {extra} {unit} πηγαίνουν στον παραλήπτη.",
  "wallet.svc.spend_changed":
    "Αυτή η αποστολή θα απαιτούσε τώρα {spend} {unit}, περισσότερα από όσα συμφωνήσατε.",
  "wallet.svc.spend_changed_body":
    "Τα νομίσματά σας άλλαξαν όσο αποφασίζατε. Δεν στάλθηκε τίποτα. Δοκιμάστε ξανά για να δείτε το νέο ποσό.",
  "wallet.svc.no_single_mint":
    "Κανένα νομισματοκοπείο δεν έχει μόνο του {amount} {unit}. Το ecash από διαφορετικά νομισματοκοπεία δεν μπορεί να συνδυαστεί σε ένα διακριτικό: κάντε πρώτα ενοποίηση σε ένα νομισματοκοπείο ή στείλτε σε ξεχωριστά ποσά.",
  "wallet.svc.have_tried_send":
    "Έχετε {total} {unit} και προσπαθήσατε να στείλετε {amount}.",
  "wallet.svc.invoice_needs":
    "Αυτό το αίτημα πληρωμής χρειάζεται {total} {unit} μαζί με το απόθεμα δρομολόγησης, και έχετε {balance}.",
  "wallet.svc.nothing_to_move":
    "Το νομισματοκοπείο {mint} δεν έχει {unit} για μεταφορά.",
  "wallet.svc.consolidate_memo": "Ενοποίηση από {mint}",
  "wallet.svc.cannot_size_detail":
    "Μετά τις προμήθειες δρομολόγησης Lightning, δεν είναι δυνατή η μεταφορά χρήσιμου ποσού από {from} σε {to}. Δοκιμάστε να μεταφέρετε ένα συγκεκριμένο μικρότερο ποσό.",
  "wallet.svc.mint_cannot": "Το νομισματοκοπείο {mint} δεν μπορεί να {action}.",
  "wallet.svc.no_nut":
    "Το νομισματοκοπείο δεν δηλώνει υποστήριξη για NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "Αυτή η πληρωμή αναφέρει νομισματοκοπείο που δεν χρησιμοποιείτε.",
  "wallet.svc.unknown_mint_body":
    "Προσθέστε πρώτα το νομισματοκοπείο εσείς, αν το εμπιστεύεστε. Τίποτα δεν εξαργυρώνεται από νομισματοκοπείο που δεν έχετε επιλέξει.",
  "wallet.svc.locked_undelivered":
    "Κλειδώθηκε στο κλειδί του άλλου ατόμου αλλά δεν έχει παραδοθεί ακόμη. Κοινοποιήστε το διακριτικό από αυτή τη συναλλαγή για να ολοκληρωθεί.",
  "wallet.svc.swap_lost":
    "Το νομισματοκοπείο δεν ολοκλήρωσε ποτέ αυτή την ανταλλαγή, οπότε δεν εκδόθηκε τίποτα με βάση αυτήν.",
  "wallet.svc.mint_lost":
    "Το νομισματοκοπείο εξέδωσε αυτή την κατάθεση, αλλά τα νομίσματά της δεν ήταν δυνατό να ανακατασκευαστούν. Η επαναφορά από τη φράση ανάκτησής σας τα ανακτά.",
  "wallet.svc.swap_unreadable":
    "Αυτή η ανταλλαγή αποθηκεύτηκε σε μορφή που αυτή η έκδοση δεν μπορεί να επαναλάβει.",
  "wallet.svc.lock_in_doubt":
    "Αυτή η πληρωμή μπορεί να έχει ολοκληρωθεί ή όχι.",
  "wallet.svc.lock_in_doubt_body":
    "Δεν στάλθηκε τίποτα άλλο. Τα νομίσματα κρατούνται μέχρι το νομισματοκοπείο να επιβεβαιώσει το αποτέλεσμα. Αν ολοκληρώθηκε, το κλειδωμένο διακριτικό εμφανίζεται στη Δραστηριότητα για να το παραδώσετε. Αν όχι, τα νομίσματα επιστρέφουν.",
  "wallet.svc.send_spent_by_swap":
    "Αυτά τα νομίσματα ανταλλάχθηκαν πίσω στο πορτοφόλι σας πριν παραληφθεί αυτό το διακριτικό, οπότε δεν μπορεί πλέον να παραληφθεί. Η αξία βρίσκεται στο υπόλοιπό σας.",
  "wallet.svc.payment_in_doubt_body":
    "Τα νομίσματα κρατούνται μέχρι το νομισματοκοπείο να επιβεβαιώσει το αποτέλεσμα, κάτι που ελέγχεται ξανά στην επόμενη ανανέωση. Μην εξοφλήσετε ξανά αυτό το αίτημα πληρωμής μέχρι τότε.",
  "wallet.svc.mint_removed":
    "Αφαιρέσατε αυτό το νομισματοκοπείο, οπότε αυτό δεν παρακολουθείται πλέον.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Επαληθεύτηκε μέσω QR",
  "contacts.qr.keys_unverified": "Τα κλειδιά λήφθηκαν, χωρίς επαλήθευση",
  "contacts.qr.not_verified": "Δεν έχει επαληθευτεί ακόμη",
  "contacts.qr.message": "Μήνυμα",
  "contacts.qr.add": "Προσθήκη επαφής",
  "contacts.qr.scan_title": "Σάρωση κωδικού QR",
  "contacts.qr.aim": "Στρέψτε την κάμερα στον κωδικό QR του άλλου ατόμου",
  "contacts.qr.add_desc":
    "Επικοινωνήστε με κάποιον που δεν βρίσκεται κοντά σας στο mesh.",
  "contacts.qr.peer_id_hint":
    "Ένα αναγνωριστικό mesh έχει 16 χαρακτήρες. Ένας κωδικός επαφής ξεκινά με airhop:.",
  "contacts.qr.or_scan": "ή σαρώστε τον κωδικό QR",
  "contacts.qr.trust_note":
    "Μόνο ένας κωδικός QR που σαρώνετε με την κάμερά σας επαληθεύει το κλειδί του άλλου ατόμου. Ένας κωδικός που επικολλάτε φέρει τα κλειδιά του, αλλά όχι απόδειξη ότι προήλθε από αυτό.",
  "contacts.qr.peer_id": "Αναγνωριστικό mesh ή κωδικός επαφής",
  "contacts.qr.peer_id_placeholder":
    "Επικολλήστε αναγνωριστικό ή κωδικό επαφής",
  "contacts.qr.scan_camera_a11y": "Σάρωση κωδικού QR με την κάμερα",
  "contacts.qr.scan_camera_desc": "Χρήση της κάμεράς σας",
  "contacts.qr.upload_a11y": "Μεταφόρτωση εικόνας QR από τη συλλογή",
  "contacts.qr.upload": "Μεταφόρτωση από τη συλλογή",
  "contacts.qr.upload_desc": "Επιλογή αποθηκευμένης εικόνας QR",
  "contacts.qr.scan_a11y": "Προσθήκη επαφής με σάρωση κωδικού QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Επικολλήστε ένα αναγνωριστικό mesh 16 χαρακτήρων, έναν σύνδεσμο airhop://peer/… ή έναν κωδικό επαφής.",
  "contacts.scan.camera_label": "Πρόσβαση στην κάμερα",
  "contacts.scan.camera_purpose": "για να σαρώσετε τον κωδικό QR μιας επαφής",
  "contacts.scan.camera_needed":
    "Απαιτείται πρόσβαση στην κάμερα για σάρωση. Μπορείτε ακόμη να προσθέσετε με αναγνωριστικό mesh.",
  "contacts.scan.camera_failed":
    "Δεν ήταν δυνατή η εκκίνηση της κάμερας. Κλείστε άλλες εφαρμογές κάμερας και δοκιμάστε ξανά.",
  "contacts.scan.photo_label": "Πρόσβαση στις φωτογραφίες",
  "contacts.scan.photo_purpose":
    "για να σαρώσετε έναν κωδικό QR που έχετε αποθηκεύσει",
  "contacts.scan.photo_needed":
    "Απαιτείται πρόσβαση στις φωτογραφίες για να επιλέξετε εικόνα. Μπορείτε ακόμη να προσθέσετε με αναγνωριστικό mesh.",
  "contacts.scan.no_qr":
    "Δεν βρέθηκε κωδικός QR του Airhop σε αυτή την εικόνα.",
  "contacts.scan.unreadable":
    "Δεν ήταν δυνατή η ανάγνωση κωδικού QR από αυτή την εικόνα.",
  "contacts.scan.bitchat_expired":
    "Αυτός ο κωδικός bitchat έχει λήξει. Ζητήστε από το άλλο άτομο να ανοίξει ξανά τον κωδικό QR του.",
  "contacts.scan.tampered":
    "Αυτός ο κωδικός QR δεν είναι έγκυρος: τα κλειδιά του δεν επαληθεύονται. Μπορεί να έχει αλλοιωθεί.",
  "contacts.scan.key_conflict":
    "Έχετε ήδη διαφορετικό κλειδί για αυτό το άτομο, οπότε δεν άλλαξε τίποτα. Σαρώστε τον κωδικό του αυτοπροσώπως για να το αντικαταστήσετε.",
  "contacts.scan.already_added": "Υπάρχει ήδη στις επαφές σας",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Αναμονή για πρόσβαση στην κάμερα…",
  "contacts.verify.camera_off": "Η κάμερα είναι ανενεργή",
  "contacts.verify.open_settings": "Άνοιγμα Ρυθμίσεων",
  "contacts.verify.verified": "Επαληθεύτηκε",
  "contacts.verify.different": "Διαφορετική επαφή",
  "contacts.verify.scan_again": "Νέα σάρωση",
  "contacts.verify.failed": "Δεν ήταν δυνατή η επαλήθευση",
  "contacts.verify.done": "Τέλος",
  "contacts.verify.title": "Επαλήθευση επαφής {name}",
  "contacts.verify.aim": "Στρέψτε την κάμερα στον κωδικό QR του άλλου ατόμου",
  "contacts.verify.camera_off_body":
    "Ενεργοποιήστε την πρόσβαση στην κάμερα στις Ρυθμίσεις για επαλήθευση μέσω QR.",
  "contacts.verify.match_body":
    "Το κλειδί της επαφής {name} ταιριάζει. Μπορείτε να εμπιστευτείτε αυτή την επαφή.",
  "contacts.verify.different_body":
    "Αυτός ο κωδικός QR ανήκει σε κάποιον άλλο. Ζητήστε από την επαφή {name} να δείξει τον δικό της κωδικό.",
  "contacts.verify.tampered_body":
    "Αυτός ο κωδικός QR φαίνεται αλλοιωμένος: τα κλειδιά του δεν επαληθεύονται.",
  "contacts.verify.choose_title": "Πώς θέλετε να γίνει ο έλεγχος;",
  "contacts.verify.choose_body":
    "Και οι δύο τρόποι επιβεβαιώνουν ότι τα κλειδιά σε αυτό το τηλέφωνο ανήκουν πράγματι στην επαφή {name}.",
  "contacts.verify.method_scan": "Σάρωση του κωδικού",
  "contacts.verify.method_scan_sub": "Βρίσκεται εδώ μαζί σας",
  "contacts.verify.method_compare": "Σύγκριση κωδικού",
  "contacts.verify.method_compare_sub":
    "Διαβάστε τον ο ένας στον άλλον σε μια κλήση",
  "contacts.verify.no_keys":
    "Δεν υπάρχουν ακόμη κλειδιά για αυτή την επαφή. Στείλτε της μήνυμα ή σαρώστε τον κωδικό της όταν συναντηθείτε.",
  "contacts.verify.compare_title": "Ανάγνωση κωδικών μεταξύ σας",
  "contacts.verify.compare_body":
    "Διαβάστε τον κωδικό σας στην επαφή {name} για να τον ελέγξει στο τηλέφωνό της. Μετά συγκρίνετε τον κωδικό που σας διαβάζει με τον κωδικό της εδώ. Ο καθένας σας σημειώνει την επαλήθευση του άλλου στο δικό του τηλέφωνο. Το bitchat δεν εμφανίζει τέτοιες λέξεις, οπότε σαρώστε καλύτερα τον κωδικό της.",
  "contacts.verify.your_code": "Ο κωδικός σας",
  "contacts.verify.their_code": "Ο κωδικός της επαφής",
  "contacts.verify.codes_match": "Ο κωδικός της επαφής ταιριάζει",
  "contacts.verify.codes_differ": "Ο κωδικός της επαφής δεν ταιριάζει",
  "contacts.verify.codes_differ_body":
    "Τα κλειδιά σε αυτό το τηλέφωνο μπορεί να μην ανήκουν στην επαφή {name}. Σαρώστε τον κωδικό της αυτοπροσώπως πριν εμπιστευτείτε αυτή τη συνομιλία.",
  "contacts.verify.compared_body":
    "Ο κωδικός που διάβασε η επαφή {name} ταιριάζει, οπότε είναι επαληθευμένη σε αυτό το τηλέφωνο. Η επαφή σημειώνει την επαλήθευσή σας στο δικό της.",

  // ---- Settings: shared chrome ----
  "settings.back": "Πίσω",
  "settings.opens_externally": "{label}, ανοίγει εκτός της εφαρμογής",
  "settings.share_peer_id": "Κοινοποίηση του αναγνωριστικού mesh σας",
  "settings.share_id_short": "Κοινοποίηση ID",
  "settings.share_app": "Κοινοποίηση της εφαρμογής Airhop",
  "settings.share_app_short": "Κοινοποίηση",
  "settings.share_app_dialog": "Αποκτήστε το Airhop",
  "settings.share_app_unsupported": "Δεν είναι δυνατή η κοινοποίηση",
  "settings.share_app_unsupported_body":
    "Αυτό το αντίγραφο του Airhop είναι εγκατεστημένο σε πολλά τμήματα και δεν μπορεί να κοινοποιηθεί ως ένα αρχείο. Κατεβάστε την έκδοση ενός αρχείου από τα GitHub Releases.",
  "settings.peer_id_sheet.title": "Το αναγνωριστικό mesh σας",
  "settings.peer_id_sheet.copy": "Αντιγραφή αναγνωριστικού mesh",
  "settings.peer_id_sheet.note":
    "Λειτουργεί μόνο όταν βρίσκεστε και οι δύο εντός εμβέλειας Bluetooth. Για να μπορεί κάποιος να σας στέλνει μηνύματα από οπουδήποτε, κοινοποιήστε τον κωδικό QR σας.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Αναζήτηση ρυθμίσεων…",
  "settings.search.a11y": "Αναζήτηση ρυθμίσεων",
  "settings.search.close": "Κλείσιμο αναζήτησης",
  "settings.search.clear": "Εκκαθάριση αναζήτησης",
  "settings.search.hint":
    "Βρείτε μια ρύθμιση με το όνομά της, όπου κι αν βρίσκεται.",
  "settings.search.no_results": "Καμία ρύθμιση δεν ταιριάζει με «{query}»",

  // ---- Settings: hub rows ----
  "settings.section.general": "Γενικά",
  "settings.section.general_desc":
    "Προαιρετικές λειτουργίες, αναίρεση αποστολής, πολυμέσα, επαναφορά",
  "settings.section.privacy": "Απόρρητο και ασφάλεια",
  "settings.section.privacy_desc":
    "Κλείδωμα εφαρμογής, ειδοποιήσεις, αποκλεισμένα άτομα",
  "settings.section.network": "Δίκτυο και διακομιστές",
  "settings.section.network_desc":
    "Εναλλακτική μέσω διαδικτύου, διακομιστές Nostr, συμβατότητα με bitchat",
  "settings.section.storage": "Αποθήκευση και δεδομένα",
  "settings.section.storage_desc": "Χρήση και κρυφή μνήμη",
  "settings.section.permissions": "Άδειες",
  "settings.section.permissions_desc":
    "Bluetooth, τοποθεσία, ειδοποιήσεις, κάμερα, μικρόφωνο",
  "settings.section.diagnostics": "Διαγνωστικά",
  "settings.section.diagnostics_desc":
    "Κατάσταση σύνδεσης και κοντινές συσκευές",
  "settings.section.appearance": "Εμφάνιση",
  "settings.section.appearance_desc": "Θέμα και γλώσσα",
  "settings.section.help": "Βοήθεια και σχόλια",
  "settings.section.help_desc":
    "Επικοινωνία, αναφορά σφάλματος ή συχνές ερωτήσεις",
  "settings.section.support": "Υποστήριξη",
  "settings.section.support_desc": "Βοηθήστε να συνεχιστεί η ανάπτυξη",
  "settings.section.about": "Πληροφορίες",
  "settings.section.about_desc": "Έκδοση, αλλαγές και πηγαίος κώδικας",

  // ---- Settings: group headings ----
  "settings.group.messages": "Μηνύματα",
  "settings.group.media": "Πολυμέσα",
  "settings.group.reset": "Επαναφορά",
  "settings.group.always_on": "Πάντα ενεργά",
  "settings.group.lock": "Κλείδωμα εφαρμογής",
  "settings.group.notifications": "Ειδοποιήσεις",
  "settings.group.blocked": "Αποκλεισμένα",
  "settings.group.internet": "Διαδίκτυο",
  "settings.group.local": "Τοπικά",
  "settings.group.transports": "Μέσα μεταφοράς",
  "settings.group.nearby": "Κοντά",
  "settings.group.sync": "Συγχρονισμός",
  "settings.group.theme": "Θέμα",
  "settings.group.language": "Γλώσσα",

  // ---- Settings: general ----
  "settings.general.undo": "Αναίρεση αποστολής",
  "settings.general.undo_a11y": "Αναίρεση αποστολής: {value}",
  "settings.general.quality_a11y": "Ορισμός ποιότητας μεταφόρτωσης: {value}",
  "settings.general.undo_desc":
    "Κρατά για λίγο ένα σταλμένο μήνυμα, ώστε να μπορείτε να το πάρετε πίσω πριν φύγει",
  "settings.general.undo_off_desc": "Άμεση αποστολή, χωρίς αναίρεση",
  "settings.general.undo_2": "2 δευτερόλεπτα",
  "settings.general.undo_2_desc": "Μια γρήγορη ευκαιρία να το πάρετε πίσω",
  "settings.general.undo_10": "10 δευτερόλεπτα",
  "settings.general.undo_10_desc": "Το μεγαλύτερο περιθώριο",
  "settings.general.quality": "Ποιότητα μεταφόρτωσης",
  "settings.general.quality_desc":
    "Ισχύει για φωτογραφίες που στέλνονται από την κάμερα ή τη βιβλιοθήκη σας. Κάθε φωτογραφία προσαρμόζεται στο mesh σε κάθε περίπτωση.",
  "settings.general.quality_low": "Χαμηλή",
  "settings.general.quality_low_desc":
    "Οι μικρότερες φωτογραφίες, η ταχύτερη αποστολή",
  "settings.general.quality_medium": "Μέτρια",
  "settings.general.quality_medium_desc":
    "Ισορροπία λεπτομέρειας και ταχύτητας",
  "settings.general.quality_high": "Υψηλή",
  "settings.general.quality_high_desc":
    "Διατηρεί τις περισσότερες λεπτομέρειες",
  "settings.general.show_media": "Αυτόματη εμφάνιση πολυμέσων",
  "settings.general.show_media_desc":
    "Οι φωτογραφίες και τα βίντεο εμφανίζονται στη συνομιλία ή μένουν πίσω από ένα πάτημα",
  "settings.general.spam_filter": "Φίλτρο ανεπιθύμητων",
  "settings.general.spam_filter_desc":
    "Κρύβει δημόσια μηνύματα από όσους δημοσιεύουν πολύ γρήγορα, επαναλαμβάνονται ή πλημμυρίζουν με συνδέσμους. Τα προσωπικά μηνύματα δεν φιλτράρονται ποτέ.",
  "settings.general.reset": "Επαναφορά ρυθμίσεων",
  "settings.general.media_retention": "Διατήρηση πολυμέσων για",
  "settings.general.media_retention_desc":
    "Οι φωτογραφίες, τα βίντεο, τα φωνητικά μηνύματα και τα αρχεία διαγράφονται μετά τον επιλεγμένο χρόνο",
  "settings.general.media_retention_sheet":
    "Επιλέξτε πόσο καιρό μένουν τα πολυμέσα σε αυτή τη συσκευή. Τα διαγραμμένα πολυμέσα δεν ανακτώνται.",
  "settings.general.retention_7_desc":
    "Μένουν τα λιγότερα. Ιδανικό αν ο κίνδυνος είναι το ίδιο το τηλέφωνο.",
  "settings.general.retention_14_desc":
    "Μια μέση λύση για μία ή δύο εβδομάδες χωρίς σήμα.",
  "settings.general.retention_30_desc":
    "Οι συνομιλίες μένουν αναγνώσιμες περισσότερο, αλλά μένουν και τα περισσότερα στη συσκευή.",
  "settings.general.message_retention": "Μηνύματα που εξαφανίζονται",
  "settings.general.message_retention_default":
    "Προεπιλεγμένος χρόνος για νέες συνομιλίες",
  "settings.general.message_retention_default_desc":
    "Για νέα προσωπικά μηνύματα, και για δωμάτια, κανάλια και ομάδες σε αυτό το τηλέφωνο",
  "settings.general.message_retention_default_sheet":
    "Τα νέα προσωπικά μηνύματα ξεκινούν με αυτόν τον χρόνο, και οποιοσδήποτε από τους δύο μπορεί να τον αλλάξει στη συνομιλία. Τα δωμάτια, τα κανάλια και οι ομάδες τον ακολουθούν μόνο σε αυτό το τηλέφωνο, με μέτρηση από τη στιγμή που έφτασε κάθε μήνυμα. Τα στιγμιότυπα οθόνης δεν μπορούν να αποτραπούν, και οι πληρωμές που σας στέλνονται σε προσωπικό μήνυμα μένουν μέχρι να τις παραλάβετε.",
  "settings.general.message_retention_off_desc":
    "Τα μηνύματα μένουν μέχρι να εκκαθαρίσετε τη συνομιλία ή να αποχωρήσετε",
  "settings.general.message_retention_1_desc":
    "Μένουν τα λιγότερα, αν ο κίνδυνος είναι το ίδιο το τηλέφωνο",
  "settings.general.message_retention_7_desc":
    "Μια εβδομάδα για να ενημερωθείτε, μετά χάνονται",
  "settings.general.message_retention_30_desc":
    "Οι συνομιλίες μένουν αναγνώσιμες περισσότερο",
  "settings.general.message_retention_confirm_title":
    "Διαγραφή παλαιότερων μηνυμάτων;",
  "settings.general.message_retention_confirm_1":
    "Τα μηνύματα παλαιότερα από 1 ημέρα σε δωμάτια, κανάλια, ομάδες και συνομιλίες που ξεκίνησαν από κανάλι τοποθεσίας θα διαγραφούν τώρα από αυτό το τηλέφωνο, μαζί με τα πολυμέσα τους. Τα άλλα προσωπικά μηνύματα κρατούν τους δικούς τους χρόνους. Αυτή η ενέργεια δεν αναιρείται.",
  "settings.general.message_retention_confirm_7":
    "Τα μηνύματα παλαιότερα από 7 ημέρες σε δωμάτια, κανάλια, ομάδες και συνομιλίες που ξεκίνησαν από κανάλι τοποθεσίας θα διαγραφούν τώρα από αυτό το τηλέφωνο, μαζί με τα πολυμέσα τους. Τα άλλα προσωπικά μηνύματα κρατούν τους δικούς τους χρόνους. Αυτή η ενέργεια δεν αναιρείται.",
  "settings.general.message_retention_confirm_30":
    "Τα μηνύματα παλαιότερα από 30 ημέρες σε δωμάτια, κανάλια, ομάδες και συνομιλίες που ξεκίνησαν από κανάλι τοποθεσίας θα διαγραφούν τώρα από αυτό το τηλέφωνο, μαζί με τα πολυμέσα τους. Τα άλλα προσωπικά μηνύματα κρατούν τους δικούς τους χρόνους. Αυτή η ενέργεια δεν αναιρείται.",
  "settings.general.reset_desc":
    "Επαναφέρει τις προτιμήσεις στις προεπιλογές, χωρίς να αγγίζει την ταυτότητα, τα μηνύματα, τις επαφές και το πορτοφόλι σας",
  "settings.general.reset_title": "Επαναφορά ρυθμίσεων;",
  "settings.general.reset_body":
    "Οι προτιμήσεις επιστρέφουν στις προεπιλογές, μαζί με την εμφάνιση, τη γλώσσα, τις ειδοποιήσεις, την αναίρεση αποστολής και τη συνδεσιμότητα (πύλη, γέφυρα, διακομιστές). Το κλείδωμα εφαρμογής, ο χρόνος διατήρησης μηνυμάτων και πολυμέσων, ο διακόπτης διαδικτύου, το Tor και οι γέφυρές του, καθώς και η κατάστασή σας μένουν όπως είναι. Η ταυτότητα, τα μηνύματα, οι επαφές και το πορτοφόλι σας δεν αλλάζουν.",
  "settings.general.reset_confirm": "Επαναφορά",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Εμπρόσθια μυστικότητα",
  "settings.security.forward_secrecy_desc":
    "Το Double Ratchet είναι πάντα ενεργό στα προσωπικά μηνύματα",
  "settings.security.signed_packets": "Υπογεγραμμένα πακέτα",
  "settings.security.signed_packets_desc": "Κάθε πακέτο φέρει υπογραφή Ed25519",
  "settings.security.hide_previews": "Απόκρυψη προεπισκοπήσεων ειδοποιήσεων",
  "settings.security.hide_previews_desc":
    "Κρατά τον αποστολέα και το μήνυμα εκτός της οθόνης κλειδώματος, που τα δείχνει χωρίς ξεκλείδωμα",
  "settings.security.ring_alerts": "Ειδοποιήσεις κουδουνίσματος",
  "settings.security.ring_alerts_desc":
    "Κεντρικός διακόπτης για το κουδούνισμα. Όταν είναι ανενεργός, απορρίπτει κάθε κουδούνισμα ταυτόχρονα, ό,τι κι αν έχετε επιτρέψει σε μεμονωμένες επαφές.",
  "settings.security.background_notice": "Ειδοποίηση παρασκηνίου",
  "settings.security.background_notice_desc":
    "Κάντε την αθόρυβη ή κρύψτε την. Οι ειδοποιήσεις μηνυμάτων μένουν ενεργές.",
  "settings.security.no_blocked": "Κανένα αποκλεισμένο άτομο",
  "settings.security.no_blocked_desc":
    "Τα αποκλεισμένα άτομα δεν μπορούν να σας στείλουν μήνυμα ή να εμφανιστούν στην καρτέλα Mesh",
  "settings.security.unblock_title": "Άρση αποκλεισμού αυτού του ατόμου",
  "settings.security.unblock": "Άρση αποκλεισμού",
  "settings.security.unblock_peer": "Άρση αποκλεισμού για {name}",
  "settings.security.unblock_body":
    "{name} θα μπορεί ξανά να σας στέλνει μηνύματα και θα εμφανίζεται ξανά στην καρτέλα Mesh όταν είναι κοντά.",
  "settings.security.app_lock": "Κλείδωμα του Airhop",
  "settings.security.app_lock_desc":
    "Ζητά το κλείδωμα οθόνης του τηλεφώνου σας (Face ID, δακτυλικό αποτύπωμα ή κωδικό) για να ανοίξει το Airhop. Αν το κλείδωμα οθόνης καταργηθεί ποτέ, αυτή η ρύθμιση απενεργοποιείται αντί να σας κλειδώσει έξω.",
  "settings.security.app_lock_auth_prompt":
    "Επιβεβαιώστε ότι είστε εσείς για να ενεργοποιήσετε το κλείδωμα εφαρμογής",
  "settings.security.app_lock_after": "Αυτόματο κλείδωμα",
  "settings.security.app_lock_after_desc":
    "Πόση ώρα μπορεί το Airhop να μείνει στο παρασκήνιο πριν ζητήσει ξανά.",
  "settings.security.lock_immediately": "Αμέσως",
  "settings.security.lock_after_1m": "Μετά από 1 λεπτό",
  "settings.security.lock_after_5m": "Μετά από 5 λεπτά",
  "settings.security.lock_after_30m": "Μετά από 30 λεπτά",
  "settings.security.app_lock_no_screen_lock": "Ορίστε πρώτα κλείδωμα οθόνης",
  "settings.security.app_lock_no_screen_lock_body":
    "Το κλείδωμα εφαρμογής ανοίγει το Airhop με το κλείδωμα οθόνης του τηλεφώνου σας, και αυτό το τηλέφωνο δεν έχει. Προσθέστε κωδικό, PIN ή μοτίβο στις ρυθμίσεις του τηλεφώνου και μετά ενεργοποιήστε το.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Εναλλακτική μέσω διαδικτύου",
  "settings.network.internet_desc":
    "Συνέχεια μέσω διακομιστών Nostr όταν τα άτομα του mesh είναι εκτός εμβέλειας",
  "settings.network.internet_off_title": "Απενεργοποίηση του διαδικτύου;",
  "settings.network.internet_off_body":
    "Το Airhop θα λειτουργεί μόνο με Bluetooth. Σταματά να επικοινωνεί με οποιονδήποτε διακομιστή Nostr, και το Tor, η πύλη διαδικτύου και η γέφυρα mesh τίθενται σε παύση μέχρι να ενεργοποιηθεί ξανά το διαδίκτυο. Η συνομιλία Bluetooth κοντά σας συνεχίζει να λειτουργεί.",
  "settings.network.turn_off": "Απενεργοποίηση",
  "settings.network.discovery": "Εντοπισμός γεω-διακομιστών",
  "settings.network.discovery_desc":
    "Αυτόματη επιλογή των πλησιέστερων διακομιστών για ένα κελί τοποθεσίας από 300+ κατανεμημένους διακομιστές",
  "settings.network.discovery_needs_relay":
    "Προσθέστε πρώτα έναν δικό σας διακομιστή",
  "settings.network.discovery_needs_relay_body":
    "Ο αυτόματος εντοπισμός είναι αυτό που κατευθύνει το Airhop στους πλησιέστερους διακομιστές. Η απενεργοποίησή του έχει νόημα μόνο αφού καρφιτσώσετε δικούς σας διακομιστές παρακάτω, οπότε προσθέστε πρώτα τουλάχιστον έναν.",
  "settings.network.custom_only_title": "Χρήση μόνο των δικών σας διακομιστών;",
  "settings.network.custom_only_body":
    "Τα κανάλια τοποθεσίας και η γέφυρα mesh θα σταματήσουν να επιλέγουν αυτόματα τους πλησιέστερους διακομιστές και θα χρησιμοποιούν μόνο όσους προσθέσατε. Αυτό μπορεί να μειώσει την εμβέλεια, και ίσως σταματήσετε να συναντάτε χρήστες του bitchat, που συγκλίνουν στους πλησιέστερους διακομιστές.",
  "settings.network.custom": "Δικοί σας διακομιστές",
  "settings.network.custom_desc":
    "Προσθέστε δικούς σας διακομιστές για κανάλια τοποθεσίας και τη γέφυρα mesh",
  "settings.network.dm_relays": "Διακομιστές μηνυμάτων",
  "settings.network.dm_relays_desc":
    "Τα προσωπικά μηνύματα και τα ιδιωτικά κανάλια χρησιμοποιούν πάντα αυτούς. Οι δικοί σας διακομιστές δεν τους αλλάζουν.",
  "settings.network.discovery_back_on":
    "Ο εντοπισμός γεω-διακομιστών ενεργοποιήθηκε ξανά",
  "settings.network.discovery_back_on_body":
    "Αυτός ήταν ο τελευταίος δικός σας διακομιστής. Τα κανάλια τοποθεσίας χρειάζονται κάπου να δημοσιεύουν, οπότε το Airhop επιλέγει ξανά αυτόματα τους πλησιέστερους διακομιστές.",
  "settings.network.add_relay": "Προσθήκη διακομιστή",
  "settings.network.remove_relay": "Αφαίρεση {url}",
  "settings.network.add_short": "Προσθήκη",
  "settings.network.relay_duplicate":
    "Αυτός ο διακομιστής υπάρχει ήδη στη λίστα σας.",
  "settings.network.relay_invalid":
    "Εισαγάγετε έγκυρο όνομα διακομιστή, π.χ. relay.example.com. Θύρα χρειάζεται μόνο αν ο διακομιστής δεν χρησιμοποιεί την προεπιλεγμένη. Διευθύνσεις IP και τοπικά ονόματα δεν επιτρέπονται.",
  "settings.network.lan": "Τοπικό δίκτυο",
  "settings.network.lan_desc":
    "Επικοινωνία με άτομα στο ίδιο Wi-Fi, ακόμη και μεταξύ iPhone και Android. Άλλες συσκευές στο δίκτυο μπορούν να δουν ότι χρησιμοποιείτε το Airhop.",
  "settings.network.lan_searching": "Καμία συσκευή Airhop σε αυτό το δίκτυο",
  "settings.network.lan_active": "Συνδεδεμένο σε αυτό το δίκτυο",
  "settings.network.lan_unavailable": "Δεν υπάρχει σύνδεση σε δίκτυο Wi-Fi",
  "settings.network.lan_permission":
    "Η πρόσβαση στο τοπικό δίκτυο είναι ανενεργή για το Airhop",
  "settings.network.lan_unsupported": "Δεν είναι διαθέσιμο σε αυτή τη συσκευή",
  "settings.network.lan_foreground":
    "Τίθεται σε παύση όταν το Airhop είναι στο παρασκήνιο. Το Bluetooth συνεχίζει να λειτουργεί.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Ταχύτερη μεταφορά φωτογραφιών και αρχείων μεταξύ δύο τηλεφώνων της ίδιας πλατφόρμας. Το Bluetooth μεταφέρει τα πάντα σε κάθε περίπτωση.",
  "settings.network.wifi_unstable":
    "Σε παύση. Διατάρασσε συνεχώς το Wi-Fi σε αυτό το τηλέφωνο. Απενεργοποιήστε το και ενεργοποιήστε το ξανά για νέα δοκιμή.",
  "settings.network.wifi_pair": "Σύζευξη",
  "settings.network.wifi_paired": "Συζευγμένες συσκευές",
  "settings.network.wifi_pair_find": "Εύρεση συσκευής",
  "settings.network.wifi_pair_find_desc":
    "Αναζητήστε ένα κοντινό iPhone που είναι ορατό. Και τα δύο τηλέφωνα χρειάζονται iOS 26 ή νεότερο.",
  "settings.network.wifi_pair_show": "Εμφάνιση αυτού του iPhone",
  "settings.network.wifi_pair_show_desc":
    "Επιτρέψτε σε ένα κοντινό iPhone να βρει αυτό. Ο ένας αναζητά και ο άλλος εμφανίζεται, ταυτόχρονα.",
  "settings.network.wifi_pair_find_action": "Επιλογή κοντινού iPhone",
  "settings.network.wifi_pair_show_action": "Ορατότητα αυτού του iPhone",
  "settings.network.wifi_pair_unavailable":
    "Το Wi-Fi Aware δεν είναι διαθέσιμο αυτή τη στιγμή",
  "settings.network.wifi_pair_forget":
    "Αφαιρέστε μια σύζευξη από την εφαρμογή Ρυθμίσεις",
  "settings.network.bitchat": "Συμβατότητα με bitchat",
  "settings.network.bitchat_desc":
    "Το ίδιο mesh BLE με το bitchat, πλήρως διαλειτουργικό. Είναι πάντα ενεργό και δεν μπορεί να απενεργοποιηθεί.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Λειτουργία στο παρασκήνιο",
  "settings.conn.background_desc":
    "Το mesh συνεχίζει να λειτουργεί όταν το Airhop είναι κλειστό",
  "settings.conn.background_on_title": "Συνέχιση λειτουργίας του mesh;",
  "settings.conn.background_on_body":
    "Το Airhop συνεχίζει να αναμεταδίδει και να λαμβάνει όταν είναι κλειστό, ώστε τα μηνύματα να φτάνουν όσο λείπετε. Το Android εμφανίζει μια μόνιμη ειδοποίηση όσο συμβαίνει αυτό.",
  "settings.conn.background_off_title":
    "Διακοπή του mesh όταν κλείνει το Airhop;",
  "settings.conn.background_off_body":
    "Τα μηνύματα θα φτάνουν μόνο όσο το Airhop είναι ανοιχτό, και αυτό το τηλέφωνο σταματά να αναμεταδίδει για άτομα κοντά. Η μόνιμη ειδοποίηση εξαφανίζεται.",
  "settings.conn.autostart": "Αυτόματη έναρξη",
  "settings.conn.autostart_desc":
    "Επανεκκίνηση του mesh μετά από επανεκκίνηση του τηλεφώνου",
  "settings.conn.autostart_on_title":
    "Έναρξη του Airhop μετά από επανεκκίνηση;",
  "settings.conn.autostart_on_body":
    "Το Airhop ξεκινά μόνο του και επανασυνδέεται στο mesh την επόμενη φορά που θα γίνει επανεκκίνηση του τηλεφώνου, χωρίς ειδοποίηση μέχρι τότε. Ορισμένοι κατασκευαστές τηλεφώνων το εμποδίζουν, εκτός αν το επιτρέψετε και στις δικές τους ρυθμίσεις μπαταρίας.",
  "settings.conn.autostart_off_title":
    "Διακοπή αυτόματης έναρξης μετά από επανεκκίνηση;",
  "settings.conn.autostart_off_body":
    "Το Airhop μένει κλειστό μετά την επανεκκίνηση του τηλεφώνου, μέχρι να το ανοίξετε εσείς.",
  "settings.conn.live_voice": "Ζωντανή φωνή",
  "settings.conn.live_voice_desc": "Μιλήστε σε άτομα κοντά σας σαν γουόκι-τόκι",
  "settings.conn.live_voice_on_title": "Ενεργοποίηση ζωντανής φωνής;",
  "settings.conn.live_voice_on_body":
    "Όσο πατάτε παρατεταμένα το μικρόφωνο, η φωνή σας στέλνεται σε όλους εντός εμβέλειας Bluetooth καθώς μιλάτε, και η φωνή τους ακούγεται στο τηλέφωνό σας. Όταν το αφήσετε, ο ίδιος ήχος στέλνεται και ως φωνητικό μήνυμα.",
  "settings.conn.live_voice_off_title": "Απενεργοποίηση ζωντανής φωνής;",
  "settings.conn.live_voice_off_body":
    "Δεν θα μπορείτε πλέον να μιλάτε ζωντανά, και η ζωντανή φωνή άλλων δεν θα ακούγεται. Θα φτάνει όμως ως φωνητικό μήνυμα.",
  "settings.conn.live_video": "Ζωντανό βίντεο",
  "settings.conn.live_video_desc":
    "Μεταδώστε την κάμερά σας σε άτομα κοντά σας και δείτε τις δικές τους",
  "settings.conn.live_video_on_title": "Ενεργοποίηση ζωντανού βίντεο;",
  "settings.conn.live_video_on_body":
    "Μπορείτε να κάνετε ζωντανή μετάδοση από την κάμερα σε άτομα εντός εμβέλειας Bluetooth, και οι μεταδόσεις τους εμφανίζονται στις συνομιλίες σας και καταγράφονται σε αυτό το τηλέφωνο.",
  "settings.conn.live_video_off_title": "Απενεργοποίηση ζωντανού βίντεο;",
  "settings.conn.live_video_off_body":
    "Δεν θα μπορείτε πλέον να κάνετε ζωντανή μετάδοση, και οι μεταδόσεις άλλων δεν θα εμφανίζονται ούτε θα καταγράφονται. Μια σύντομη μετάδοση θα φτάνει ως κανονικό βίντεο.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Δρομολόγηση μέσω Tor",
  "settings.conn.tor_desc":
    "Δρομολόγηση της κίνησης Nostr μέσω Tor για επιπλέον απόρρητο",
  "settings.conn.tor_on_title": "Δρομολόγηση της κίνησης Nostr μέσω Tor;",
  "settings.conn.tor_on_body":
    "Οι διακομιστές Nostr δεν βλέπουν πλέον τη διεύθυνση IP σας. Η σύνδεση διαρκεί περισσότερο και τα μηνύματα φτάνουν πιο αργά. Το Bluetooth δεν επηρεάζεται.",
  "settings.conn.tor_off_title": "Απενεργοποίηση δρομολόγησης μέσω Tor;",
  "settings.conn.tor_off_body":
    "Η κίνηση Nostr επιστρέφει στην κανονική σας σύνδεση, οπότε οι διακομιστές βλέπουν ξανά τη διεύθυνση IP σας. Το Bluetooth δεν επηρεάζεται σε καμία περίπτωση.",
  "settings.conn.tor_unavailable":
    "Η δρομολόγηση μέσω Tor δεν είναι διαθέσιμη σε αυτή την έκδοση.",
  "settings.conn.tor_timeout":
    "Το Tor δεν έχει συνδεθεί ακόμη. Παραμένει ενεργό και συνεχίζει να προσπαθεί. Η καρτέλα Mesh θα δείξει πότε δρομολογεί ή αν αυτό το δίκτυο το αποκλείει.",
  "settings.conn.tor_failed":
    "Δεν ήταν δυνατή η έναρξη του Tor. Δοκιμάστε ξανά σε λίγο.",
  "settings.conn.tor_bad_bridges":
    "Το Tor δεν μπόρεσε να χρησιμοποιήσει αυτές τις γραμμές γέφυρας. Ελέγξτε τις ή επιλέξτε άλλη σύνδεση.",
  "settings.conn.tor_port_busy":
    "Μια άλλη εφαρμογή χρησιμοποιεί τη θύρα που χρειάζεται το Tor, συχνά μια άλλη εφαρμογή που εκτελεί Tor. Κλείστε την και δοκιμάστε ξανά.",
  "settings.tor.status": "Κατάσταση Tor",
  "settings.tor.connection": "Σύνδεση",
  "settings.tor.mode_off": "Άμεση",
  "settings.tor.mode_off_desc":
    "Συνδέεται απευθείας στο Tor. Η ταχύτερη, αλλά όποιος παρακολουθεί αυτό το δίκτυο μπορεί να δει ότι χρησιμοποιείτε Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Κρύβει ότι χρησιμοποιείτε Tor και λειτουργεί ακόμη κι εκεί όπου οι γέφυρες αποκλείονται. Η πιο αργή σύνδεση.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Κρύβει ότι χρησιμοποιείτε Tor. Ταχύτερο από το Snowflake, αλλά αυτές οι γέφυρες είναι δημόσιες και ορισμένα δίκτυα τις αποκλείουν.",
  "settings.tor.mode_custom": "Δικές σας γέφυρες",
  "settings.tor.mode_custom_desc":
    "Χρησιμοποιήστε γραμμές γέφυρας obfs4 ή WebTunnel από το bridges.torproject.org. Δοκιμάστε το όταν αποτυγχάνουν οι άλλες επιλογές.",
  "settings.tor.custom_placeholder":
    "Επικολλήστε μία γραμμή γέφυρας ανά γραμμή",
  "settings.tor.custom_apply_hint": "Πατήστε έξω από το πλαίσιο για σύνδεση.",
  "settings.tor.custom_empty":
    "Προσθέστε πρώτα τουλάχιστον μία γραμμή γέφυρας.",
  "settings.tor.recovered":
    "Το Tor δεν ολοκλήρωσε την έναρξη την προηγούμενη φορά, οπότε η κίνηση στο διαδίκτυο είναι σε παύση. Δοκιμάστε ξανά ή απενεργοποιήστε το Tor για σύνδεση χωρίς αυτό.",
  "settings.tor.retry": "Επανάληψη",
  "settings.conn.mint_clearnet":
    "Να επιτρέπεται η κίνηση νομισματοκοπείων εκτός Tor",
  "settings.conn.mint_clearnet_desc":
    "Στο iOS το Tor καλύπτει μόνο το Nostr. Αφήστε το ανενεργό για να αποκλείονται τα αιτήματα προς νομισματοκοπεία. Το ecash μέσω του mesh λειτουργεί σε κάθε περίπτωση.",
  "settings.conn.gateway": "Πύλη διαδικτύου",
  "settings.conn.gateway_desc":
    "Δανείστε τη σύνδεσή σας σε ένα κοντινό τηλέφωνο χωρίς σύνδεση, ώστε να φτάνει στα κανάλια τοποθεσίας",
  "settings.conn.gateway_on_title": "Ενεργοποίηση της πύλης διαδικτύου;",
  "settings.conn.gateway_on_body":
    "Κοντινά τηλέφωνα χωρίς δική τους σύνδεση θα στέλνουν και θα λαμβάνουν μηνύματα καναλιών τοποθεσίας μέσω της δικής σας. Χρησιμοποιεί τα δεδομένα κινητής και την μπαταρία σας. Αυτά τα μηνύματα είναι δημόσιες αναρτήσεις υπογεγραμμένες από τους συντάκτες τους, οπότε μπορείτε να διαβάσετε αλλά όχι να αλλάξετε ό,τι περνά.",
  "settings.conn.gateway_off_title": "Απενεργοποίηση της πύλης διαδικτύου;",
  "settings.conn.gateway_off_body":
    "Τα κοντινά τηλέφωνα χωρίς σύνδεση σταματούν να φτάνουν στα κανάλια τοποθεσίας μέσω του δικού σας. Τα δικά σας μηνύματα δεν επηρεάζονται.",
  "settings.conn.bridge": "Γέφυρα mesh",
  "settings.conn.bridge_desc":
    "Σύνδεση της δημόσιας συνομιλίας #bluetooth αυτής της περιοχής με μια άλλη ομάδα Bluetooth εκτός εμβέλειας μέσω διαδικτύου",
  "settings.conn.bridge_on_title": "Ενεργοποίηση της γέφυρας mesh;",
  "settings.conn.bridge_on_body":
    "Τα δημόσια μηνύματά σας στο #bluetooth θα δημοσιεύονται στη γειτονιά σας μέσω διαδικτύου, ώστε να τα διαβάζουν άτομα πέρα από την εμβέλεια Bluetooth. Το τηλέφωνό σας μεταφέρει επίσης τα μηνύματα μέσω γέφυρας mesh κοντινών τηλεφώνων με τα δεδομένα σας. Τα προσωπικά μηνύματα δεν περνούν ποτέ από τη γέφυρα, και η επιλογή «μόνο κοντά» κρατά οποιοδήποτε μεμονωμένο μήνυμα τοπικό.",
  "settings.conn.bridge_off_title": "Απενεργοποίηση της γέφυρας mesh;",
  "settings.conn.bridge_off_body":
    "Τα δημόσια μηνύματά σας στο #bluetooth μένουν ξανά εντός εμβέλειας Bluetooth, και το τηλέφωνό σας σταματά να μεταφέρει μηνύματα μέσω γέφυρας mesh για άλλους.",
  "settings.conn.bridge_needs_location": "Η γέφυρα mesh χρειάζεται τοποθεσία",
  "settings.conn.bridge_needs_location_desc":
    "Βρίσκει τη γειτονιά σας από τον προσδιορισμό τοποθεσίας. Δώστε άδεια τοποθεσίας για να ξεκινήσει η γέφυρα.",
  "settings.conn.grant_location": "Παραχώρηση άδειας τοποθεσίας",
  "settings.conn.grant_short": "Παραχώρηση",
  "settings.conn.internet_off": "Το διαδίκτυο είναι ανενεργό",
  "settings.conn.internet_off_desc":
    "Το Tor, η γέφυρα και η πύλη χρησιμοποιούν όλα το διαδίκτυο. Ενεργοποιήστε την «Εναλλακτική μέσω διαδικτύου» στην ενότητα «Δίκτυο» για να τα χρησιμοποιήσετε.",
  "settings.conn.turn_on": "Ενεργοποίηση",
  "settings.conn.turn_off": "Απενεργοποίηση",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Κίνηση mesh",
  "settings.storage.storage_usage": "Χρήση αποθηκευτικού χώρου",
  "settings.storage.storage_usage_desc":
    "Μηνύματα, ecash και συνημμένα στην κρυφή μνήμη",
  "settings.storage.session_usage":
    "Αυτή η συνεδρία · {sent} απεσταλμένα, {received} ληφθέντα",
  "settings.storage.cache": "Κρυφή μνήμη",
  "settings.storage.cache_desc": "{size} συνημμένων",
  "settings.storage.clear_cache": "Εκκαθάριση κρυφής μνήμης συνημμένων",
  "settings.storage.clear": "Εκκαθάριση",
  "settings.storage.clear_title": "Εκκαθάριση πολυμέσων στην κρυφή μνήμη;",
  "settings.storage.clear_body":
    "Οι φωτογραφίες, τα βίντεο, τα φωνητικά μηνύματα και τα αρχεία αφαιρούνται από αυτή τη συσκευή, απεσταλμένα και ληφθέντα. Δεν μπορούν να ληφθούν ξανά: τα πλαίσιά τους θα το αναφέρουν, και μπορείτε να ζητήσετε από τον αποστολέα να τα στείλει ξανά. Τα μηνύματα και το πορτοφόλι δεν επηρεάζονται.",
  "settings.storage.cleared": "Η κρυφή μνήμη εκκαθαρίστηκε",
  "settings.storage.freed": "Ελευθερώθηκαν {size}.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Βρίσκει κοντινές συσκευές και αναμεταδίδει μηνύματα μεταξύ τους. Χωρίς αυτό, το mesh δεν μπορεί να λειτουργήσει.",
  "settings.permissions.location": "Τοποθεσία",
  "settings.permissions.location_desc":
    "Ανοίγει τα κανάλια της κοντινής περιοχής. Χωρίς αυτήν, τα κανάλια αυτά μένουν κλειστά και το mesh Bluetooth συνεχίζει κανονικά.",
  "settings.permissions.notifications": "Ειδοποιήσεις",
  "settings.permissions.notifications_desc":
    "Λάβετε ειδοποιήσεις για νέα μηνύματα όταν το Airhop δεν είναι στην οθόνη. Χωρίς αυτές, τα βλέπετε μόνο όταν ανοίγετε το Airhop.",
  "settings.permissions.camera": "Κάμερα",
  "settings.permissions.camera_desc":
    "Σαρώστε κωδικούς QR και τραβήξτε φωτογραφίες ή βίντεο για αποστολή. Χωρίς αυτήν, μπορείτε ακόμη να κοινοποιείτε πολυμέσα από τη βιβλιοθήκη σας.",
  "settings.permissions.photos": "Φωτογραφίες",
  "settings.permissions.photos_desc":
    "Στείλτε φωτογραφίες από τη βιβλιοθήκη σας και αποθηκεύστε ληφθέντα πολυμέσα. Χωρίς αυτήν, μπορείτε ακόμη να τραβάτε και να στέλνετε νέες φωτογραφίες με την κάμερα.",
  "settings.permissions.microphone": "Μικρόφωνο",
  "settings.permissions.microphone_desc":
    "Ηχογραφήστε και στείλτε φωνητικά μηνύματα ή χρησιμοποιήστε τη ζωντανή φωνή. Χωρίς αυτό, τα φωνητικά μηνύματα και η ζωντανή φωνή δεν θα λειτουργούν.",
  "settings.permissions.allow": "Παραχώρηση αυτής της άδειας",
  "settings.permissions.open_settings":
    "Άνοιγμα ρυθμίσεων συστήματος για αλλαγή αυτής της άδειας",
  "settings.permissions.system": "Σύστημα",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Συνδέσεις Bluetooth",
  "settings.diag.ble_links_desc":
    "Συσκευές με τις οποίες αυτό το τηλέφωνο συνδέεται απευθείας",
  "settings.diag.lan": "Τοπικό δίκτυο",
  "settings.diag.lan_desc": "Τηλέφωνα σε ένα δίκτυο Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Από τηλέφωνο σε τηλέφωνο χωρίς δρομολογητή",
  "settings.diag.wifi_active": "Σε λειτουργία",
  "settings.diag.wifi_unsupported": "Δεν υποστηρίζεται σε αυτή τη συσκευή",
  "settings.diag.wifi_permission": "Αποκλείεται από μια άδεια",
  "settings.diag.wifi_unavailable": "Δεν είναι διαθέσιμο αυτή τη στιγμή",
  "settings.diag.wifi_unpaired": "Καμία σύζευξη",
  "settings.diag.wifi_unknown": "Αναμονή για τον πομποδέκτη",
  "settings.diag.relays": "Διακομιστές Nostr",
  "settings.diag.relays_desc":
    "Για κανάλια τοποθεσίας και πρόσβαση μέσω διαδικτύου",
  "settings.diag.connected": "Συνδεδεμένο",
  "settings.diag.disconnected": "Μη συνδεδεμένο",
  "settings.diag.peer_direct": "Άμεση σύνδεση",
  "settings.diag.peer_relayed": "Μέσω άλλης συσκευής",
  "settings.diag.peer_relay_direct": "Αναμεταδότης · Άμεση σύνδεση",
  "settings.diag.peer_relay_relayed": "Αναμεταδότης · Μέσω άλλης συσκευής",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Καμία μέτρηση σήματος",
  "settings.diag.no_peers": "Κανείς εντός εμβέλειας",
  "settings.diag.gcs_size": "Μέγεθος φίλτρου",
  "settings.diag.gcs_size_desc":
    "Το μεγαλύτερο φίλτρο συγχρονισμού που εκπέμπεται",
  "settings.diag.fpr": "Ποσοστό ψευδώς θετικών",
  "settings.diag.fpr_desc":
    "Πόσο συχνά το φίλτρο δηλώνει ένα πακέτο που δεν έχουμε",
  "settings.diag.footnote":
    "Τίποτα εδώ δεν αλλάζει. Αυτές οι τιμές είναι σταθερές ώστε το Airhop να παραμένει συμβατό με το bitchat.",
  "settings.diag.share": "Κοινοποίηση διαγνωστικών",
  "settings.diag.share_desc":
    "Στοιχεία μεταφοράς και ρυθμίσεων για αναφορά σφάλματος. Τα μηνύματα, τα ονόματα και τα κλειδιά εξαιρούνται.",
  "settings.diag.share_fallback":
    "Δεν ήταν δυνατό το άνοιγμα της κοινοποίησης. Η αναφορά αντιγράφηκε.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Ορισμός εμφάνισης: {value}",
  "settings.theme.light": "Φωτεινό",
  "settings.theme.light_desc": "Πάντα η φωτεινή παλέτα",
  "settings.theme.dark": "Σκούρο",
  "settings.theme.dark_desc": "Πάντα η σκούρα παλέτα",
  "settings.language.en": "Αγγλικά",
  "settings.language.am": "Αμχαρικά",
  "settings.language.ar": "Αραβικά",
  "settings.language.as": "Ασαμικά",
  "settings.language.bn": "Βεγγαλικά",
  "settings.language.my": "Βιρμανικά",
  "settings.language.zh_hans": "Κινεζικά (Απλοποιημένα)",
  "settings.language.zh_hant": "Κινεζικά (Παραδοσιακά)",
  "settings.language.nl": "Ολλανδικά",
  "settings.language.fil": "Φιλιππινικά",
  "settings.language.fr": "Γαλλικά",
  "settings.language.ka": "Γεωργιανά",
  "settings.language.de": "Γερμανικά",
  "settings.language.el": "Ελληνικά",
  "settings.language.gu": "Γκουτζαρατικά",
  "settings.language.ht": "Κρεολικά Αϊτής",
  "settings.language.ha": "Χάουσα",
  "settings.language.hi": "Χίντι",
  "settings.language.id": "Ινδονησιακά",
  "settings.language.it": "Ιταλικά",
  "settings.language.ja": "Ιαπωνικά",
  "settings.language.kn": "Κανάντα",
  "settings.language.km": "Χμερ",
  "settings.language.ko": "Κορεατικά",
  "settings.language.ku": "Κουρδικά (Κουρμαντζί)",
  "settings.language.ckb": "Κουρδικά (Σορανί)",
  "settings.language.lo": "Λαοτινά",
  "settings.language.mg": "Μαλγασικά",
  "settings.language.ms": "Μαλαισιανά",
  "settings.language.ml": "Μαλαγιαλαμικά",
  "settings.language.mr": "Μαραθικά",
  "settings.language.ne": "Νεπαλικά",
  "settings.language.or": "Όντια",
  "settings.language.om": "Ορόμο",
  "settings.language.ps": "Πάστο",
  "settings.language.fa": "Περσικά",
  "settings.language.pl": "Πολωνικά",
  "settings.language.pt_br": "Πορτογαλικά (Βραζιλίας)",
  "settings.language.pt_pt": "Πορτογαλικά (Πορτογαλίας)",
  "settings.language.pa": "Παντζαπικά",
  "settings.language.ru": "Ρωσικά",
  "settings.language.si": "Σινχαλεζικά",
  "settings.language.so": "Σομαλικά",
  "settings.language.es": "Ισπανικά",
  "settings.language.sw": "Σουαχίλι",
  "settings.language.sv": "Σουηδικά",
  "settings.language.ta": "Ταμιλικά",
  "settings.language.te": "Τελούγκου",
  "settings.language.th": "Ταϊλανδικά",
  "settings.language.ti": "Τιγκρινικά",
  "settings.language.tr": "Τουρκικά",
  "settings.language.uk": "Ουκρανικά",
  "settings.language.ur": "Ούρντου",
  "settings.language.vi": "Βιετναμικά",
  "settings.language.pseudo": "Ψευδογλώσσα",
  "settings.language.soon": "Σύντομα",
  "settings.language.soon_a11y": "{value}, σύντομα",
  "settings.language.set_a11y": "Ορισμός γλώσσας: {value}",
  "settings.language.pending": "Στο επόμενο άνοιγμα",
  "settings.language.pending_a11y":
    "{value}, ισχύει την επόμενη φορά που θα ανοίξετε το Airhop",
  "settings.language.phone": "Γλώσσα τηλεφώνου",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Άνοιγμα ξανά τώρα",
  "settings.language.rtl_title": "Ανοίξτε ξανά το Airhop για ολοκλήρωση",
  "settings.language.rtl_body":
    "Η αλλαγή σε {value} αλλάζει την κατεύθυνση ανάγνωσης, και το Airhop μπορεί να αλλάξει κατεύθυνση μόνο κατά την εκκίνηση. Κλείστε το και ανοίξτε το ξανά για να ολοκληρωθεί η αλλαγή. Δεν χάνεται τίποτα, και το mesh σας μένει συνδεδεμένο μέχρι τότε.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Σε σύνδεση",
  "settings.status.online_desc": "Ορατό, με εκπομπή και σάρωση",
  "settings.status.away": "Εκτός",
  "settings.status.away_desc": "Το mesh σε παύση, χωρίς σάρωση ή εκπομπή",
  "settings.status.invisible": "Αόρατο",
  "settings.status.invisible_desc":
    "Χωρίς εκπομπή μέσω Bluetooth, αλλά τα τηλέφωνα με τα οποία συνδέεται μέσω Bluetooth ή Wi-Fi εξακολουθούν να σας βλέπουν",
  "settings.status.title": "Κατάσταση",
  "settings.status.set_a11y": "Ορισμός κατάστασης: {value}",
  "settings.status.edit": "Επεξεργασία κατάστασης",
  "settings.status.desc": "Επιλέξτε πόσο ορατή είναι η παρουσία σας στο mesh.",
  "settings.transfer.identity": "Ταυτότητα και κλειδιά",
  "settings.transfer.identity_desc":
    "Το αναγνωριστικό mesh, το όνομα χρήστη και οι επαφές σας",
  "settings.transfer.chats": "Συνομιλίες και ιστορικό",
  "settings.transfer.chats_desc":
    "Συνομιλίες, ομάδες και τα κανάλια στα οποία συμμετέχετε",
  "settings.transfer.chats_without":
    "Τα δωμάτια και οι ομάδες σας, χωρίς τα μηνύματά τους",
  "settings.transfer.wallet": "Υπόλοιπο πορτοφολιού",
  "settings.transfer.wallet_desc": "Ecash και ιστορικό συναλλαγών",
  "settings.transfer.title": "Μεταφορά σε νέο τηλέφωνο",
  "settings.transfer.desc":
    "Μεταφέρετε την ταυτότητα, τις συνομιλίες και το πορτοφόλι σας σε άλλη συσκευή",
  "settings.transfer.intro":
    "Στο νέο τηλέφωνο, ανοίξτε το Airhop και επιλέξτε «Μεταφορά από άλλο τηλέφωνο». Και τα δύο τηλέφωνα χρειάζονται το ίδιο Wi-Fi ή ένα σημείο πρόσβασης, όχι διαδίκτυο.",
  "settings.transfer.erase_note":
    "Μόλις το νέο τηλέφωνο έχει τα πάντα, αυτό το τηλέφωνο διαγράφεται πλήρως. Οι φωτογραφίες και τα αρχεία δεν μεταφέρονται.",
  "settings.transfer.auth_prompt":
    "Επιβεβαιώστε ότι είστε εσείς για να μεταφέρετε την ταυτότητά σας",
  "settings.transfer.scan_title": "Σαρώστε τον κωδικό στο νέο σας τηλέφωνο",
  "settings.transfer.aim":
    "Στρέψτε την κάμερα στον κωδικό του νέου σας τηλεφώνου",
  "settings.transfer.wrong_code":
    "Αυτός είναι κωδικός επαφής. Σαρώστε τον κωδικό στο νέο σας τηλέφωνο.",
  "settings.transfer.camera_off_body":
    "Επιτρέψτε την πρόσβαση στην κάμερα στις Ρυθμίσεις για να σαρώσετε τον κωδικό στο νέο σας τηλέφωνο.",
  "settings.transfer.confirm_title": "Μεταφορά σε αυτό το τηλέφωνο;",
  "settings.transfer.verify_body":
    "Το νέο σας τηλέφωνο πρέπει να δείχνει τις ίδιες λέξεις. Όλα όσα υπάρχουν εδώ μεταφέρονται σε αυτό και μετά αυτό το τηλέφωνο διαγράφεται πλήρως.",
  "settings.transfer.confirm_cta": "Μεταφορά",
  "settings.transfer.waiting_confirm": "Επιβεβαιώστε στο νέο σας τηλέφωνο",
  "settings.transfer.connecting": "Σύνδεση με το νέο σας τηλέφωνο",
  "settings.transfer.connecting_hint":
    "Αν αυτό το τηλέφωνο ζητήσει να βρει συσκευές στο τοπικό σας δίκτυο, επιτρέψτε το.",
  "settings.transfer.sending": "Μεταφορά {percent}%",
  "settings.transfer.keep_open":
    "Κρατήστε και τα δύο τηλέφωνα ανοιχτά μέχρι να ολοκληρωθεί.",
  "settings.transfer.finishing": "Ολοκλήρωση στο νέο σας τηλέφωνο",
  "settings.transfer.erasing": "Γίνεται πλήρης διαγραφή αυτού του τηλεφώνου",
  "settings.transfer.done_title": "Η μεταφορά ολοκληρώθηκε",
  "settings.transfer.done_body":
    "Η ταυτότητά σας βρίσκεται πλέον στο νέο σας τηλέφωνο, και αυτό το τηλέφωνο διαγράφηκε πλήρως.",
  "settings.transfer.failed_title": "Η μεταφορά δεν ολοκληρώθηκε",
  "settings.transfer.failed_unreachable":
    "Δεν ήταν δυνατή η σύνδεση με το νέο σας τηλέφωνο. Συνδέστε και τα δύο τηλέφωνα στο ίδιο Wi-Fi ή ενεργοποιήστε το σημείο πρόσβασης στο ένα και συνδεθείτε σε αυτό από το άλλο.",
  "settings.transfer.failed_permission":
    "Το Airhop χρειάζεται πρόσβαση στο τοπικό δίκτυο για να φτάσει στο νέο σας τηλέφωνο. Επιτρέψτε τη στις Ρυθμίσεις και δοκιμάστε ξανά.",
  "settings.transfer.failed_wrong_phone":
    "Το τηλέφωνο που απάντησε δεν είναι αυτό του οποίου τον κωδικό σαρώσατε.",
  "settings.transfer.failed_incompatible":
    "Το νέο σας τηλέφωνο έχει παλαιότερη έκδοση του Airhop. Ενημερώστε το και δοκιμάστε ξανά.",
  "settings.transfer.failed_canceled":
    "Η μεταφορά ακυρώθηκε στο νέο σας τηλέφωνο.",
  "settings.transfer.failed_storage":
    "Το νέο σας τηλέφωνο δεν μπόρεσε να αποθηκεύσει τα πάντα.",
  "settings.transfer.failed_interrupted":
    "Η σύνδεση διακόπηκε πριν σταλούν όλα.",
  "settings.transfer.unchanged":
    "Τίποτα δεν μεταφέρθηκε, και αυτό το τηλέφωνο λειτουργεί όπως πριν.",
  "settings.transfer.unconfirmed_title": "Ολοκληρώθηκε η μεταφορά;",
  "settings.transfer.unconfirmed_body":
    "Αυτό το τηλέφωνο έχασε την επαφή με το νέο πριν αυτό επιβεβαιώσει. Αν το νέο σας τηλέφωνο δείχνει το όνομά σας, διαγράψτε πλήρως αυτό το τηλέφωνο. Αν όχι, συνεχίστε να χρησιμοποιείτε αυτό και δοκιμάστε ξανά.",
  "settings.transfer.erase_cta": "Πλήρης διαγραφή αυτού του τηλεφώνου",
  "settings.transfer.keep_cta": "Συνέχεια σε αυτό το τηλέφωνο",
  "settings.qr.permission_label": "Πρόσβαση στις φωτογραφίες",
  "settings.qr.permission_purpose": "για να αποθηκεύσετε τον κωδικό QR σας",
  "settings.qr.saved": "Αποθηκεύτηκε",
  "settings.qr.saved_body":
    "Ο κωδικός QR αποθηκεύτηκε στη βιβλιοθήκη φωτογραφιών σας.",
  "settings.qr.save_failed": "Δεν ήταν δυνατή η αποθήκευση",
  "settings.qr.save_failed_body":
    "Δεν ήταν δυνατή η αποθήκευση του κωδικού QR. Δοκιμάστε ξανά.",
  "settings.qr.share_message": "Προσθέστε με στο Airhop",
  "settings.qr.share_body":
    "Προσθέστε με στο Airhop — ιδιωτικά μηνύματα μέσω mesh, χωρίς να χρειάζεται διαδίκτυο.",
  "settings.qr.show_short": "Εμφάνιση QR",
  "settings.qr.title": "Ο κωδικός QR σας",
  "settings.qr.note":
    "Περιέχει τα δημόσια κλειδιά σας, που επιτρέπουν σε άλλους να σας στέλνουν μηνύματα από οπουδήποτε. Κοινοποιήστε τον μόνο σε άτομα που εμπιστεύεστε. Δεν θα αλλάξει, εκτός αν διαγράψετε πλήρως την ταυτότητά σας.",
  "settings.qr.code_label": "Κωδικός επαφής",
  "settings.qr.copy_code": "Αντιγραφή κωδικού επαφής",
  "settings.qr.share": "Κοινοποίηση κωδικού QR",
  "settings.qr.share_short": "Κοινοποίηση QR",
  "settings.qr.download": "Λήψη κωδικού QR",
  "settings.qr.download_short": "Λήψη QR",
  "settings.qr.show": "Εμφάνιση κωδικού QR",
  "settings.wipe.trigger": "Εκτέλεση διαγραφής έκτακτης ανάγκης",
  "settings.wipe.trigger_desc":
    "Πατήστε τρεις φορές για άμεση πλήρη διαγραφή χωρίς επιβεβαίωση",
  "settings.wipe.title": "Διαγραφή έκτακτης ανάγκης",
  "settings.wipe.now": "Διαγραφή τώρα",
  "settings.wipe.desc":
    "Άμεση καταστροφή όλων των κλειδιών, μηνυμάτων και του ecash",
  "settings.wipe.body":
    "Αυτό θα καταστρέψει αμέσως όλα τα κλειδιά, τα μηνύματα και το ecash σας. Αυτή η ενέργεια δεν αναιρείται. Οι φωτογραφίες που αποθηκεύσατε στη συλλογή σας παραμένουν εκεί.",
  "settings.wipe.in_progress": "Διαγραφή σε εξέλιξη",
  "settings.wipe.in_progress_body":
    "Καταστρέφονται τα κλειδιά, τα μηνύματα και τα αρχεία σας. Η διαδικασία διαρκεί λίγα δευτερόλεπτα και ολοκληρώνεται από μόνη της αν κλείσει η εφαρμογή.",
  "settings.wipe.keys_failed": "Δεν ήταν δυνατή η καταστροφή των κλειδιών",
  "settings.wipe.keys_failed_body":
    "Τα μηνύματα, οι επαφές και το πορτοφόλι σας έχουν διαγραφεί, αλλά η συσκευή δεν άφησε το Airhop να καταστρέψει τα κλειδιά σας. Ξεκλειδώστε τη συσκευή και ανοίξτε ξανά το Airhop για να ολοκληρωθεί η πλήρης διαγραφή.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Επικοινωνία",
  "settings.help.contact_a11y": "Email στο {address}",
  "settings.help.bug": "Αναφορά σφάλματος",
  "settings.help.bug_desc": "Άνοιγμα ζητήματος στο GitHub",
  "settings.help.bug_a11y": "Αναφορά σφάλματος στο GitHub",
  "settings.help.faq": "Συχνές ερωτήσεις",
  "settings.help.faq_desc": "Απαντήσεις σε συνηθισμένες ερωτήσεις",
  "settings.help.faq_a11y": "Άνοιγμα συχνών ερωτήσεων",
  "settings.help.terms_desc": "Πώς μπορεί να χρησιμοποιηθεί το Airhop",
  "settings.help.terms_a11y": "Άνοιγμα των Όρων παροχής υπηρεσιών",
  "settings.help.privacy_desc": "Τι δεν συλλέγουμε",
  "settings.help.privacy_a11y": "Άνοιγμα της Πολιτικής απορρήτου",

  // ---- Settings: support ----
  "settings.support.card": "Κάρτα ή UPI",
  "settings.support.card_desc":
    "Ηλεκτρονική τραπεζική και πορτοφόλια, παγκοσμίως",
  "settings.support.card_a11y":
    "Υποστήριξη με κάρτα, UPI, ηλεκτρονική τραπεζική ή πορτοφόλι",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc": "Μηνιαία ή εφάπαξ, χωρίς χρέωση πλατφόρμας",
  "settings.support.sponsors_a11y": "Υποστήριξη μέσω GitHub Sponsors",
  "settings.support.note":
    "Φτιάχνω το Airhop στον ελεύθερο χρόνο μου. Δεν υπάρχουν επενδυτές ούτε διαφημίσεις. Αν σας είναι χρήσιμο, μια συνεισφορά βοηθά πολύ να συνεχιστεί η ανάπτυξη. Κάθε λειτουργία παραμένει δωρεάν σε κάθε περίπτωση.",

  // ---- Settings: about and version ----
  "settings.about.version": "Έκδοση",
  "settings.about.version_desc": "Τρέχουσα έκδοση",
  "settings.about.version_a11y": "Προβολή έκδοσης και έλεγχος για ενημερώσεις",
  "settings.about.release_notes": "Σημειώσεις έκδοσης",
  "settings.about.release_notes_desc": "Τι νέο υπάρχει στην τελευταία έκδοση",
  "settings.about.release_notes_a11y":
    "Άνοιγμα των σημειώσεων της τελευταίας έκδοσης στο GitHub",
  "settings.about.source": "Πηγαίος κώδικας",
  "settings.about.source_a11y": "Άνοιγμα του πηγαίου κώδικα στο GitHub",
  "settings.about.licenses": "Άδειες χρήσης ανοιχτού κώδικα",
  "settings.about.open_repo": "Άνοιγμα του αποθετηρίου {name}",
  "settings.about.licenses_desc": "Πακέτα ανοιχτού κώδικα τρίτων",
  "settings.about.licenses_a11y": "Προβολή αδειών χρήσης τρίτων",
  "settings.version.codename": "Κωδική ονομασία",
  "settings.version.check": "Έλεγχος για ενημερώσεις",
  "settings.version.credit": "Φτιαγμένο με {heart} από {author}",
  "settings.version.heart_a11y": "αγάπη",
  "settings.version.number": "Έκδοση {version}",
  "settings.version.released_under": "Διατίθεται με την άδεια χρήσης {license}",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large":
    "{kind} έχει μέγεθος {size}, πάνω από το όριο των {cap}.",
  "transfer.failed.malformed":
    "Ένα συνημμένο έφτασε κατεστραμμένο και δεν ήταν δυνατό να ανοίξει. Ζητήστε από τον αποστολέα να το στείλει ξανά.",
  "transfer.failed.unsupported_type":
    "Ένα συνημμένο έφτασε σε μορφή που αυτή η εφαρμογή δεν μπορεί να ανοίξει.",
  "transfer.failed.type_mismatch":
    "Ένα συνημμένο απορρίφθηκε: το περιεχόμενό του δεν ταιριάζει με τον τύπο αρχείου που δήλωνε.",
  "transfer.failed.storage":
    "Ένα συνημμένο έφτασε αλλά δεν ήταν δυνατή η αποθήκευσή του. Ελέγξτε τον ελεύθερο χώρο σας.",
  "transfer.badge.waiting": "Σε αναμονή · {name}",
  "transfer.badge.sending": "Αποστολή {name}",
  "transfer.badge.receiving": "Λήψη {name}",
  "transfer.kind.photo": "Φωτογραφία",
  "transfer.kind.video": "Βίντεο",
  "transfer.kind.voice": "Φωνητικό μήνυμα",
  "transfer.this.photo": "Αυτή η φωτογραφία",
  "transfer.this.video": "Αυτό το βίντεο",
  "transfer.this.voice": "Αυτό το φωνητικό μήνυμα",
  "transfer.this.file": "Αυτό το αρχείο",
  "transfer.kind.document": "Έγγραφο",
  "transfer.kind.voice_preview": "Φωνητικό μήνυμα",
  "transfer.kind.photo_preview": "Φωτογραφία",
  "transfer.kind.video_preview": "Βίντεο",
  "transfer.kind.document_preview": "Έγγραφο",

  // ---- System notifications ----
  "notif.channel.messages": "Μηνύματα",
  "notif.channel.nearby": "Άτομα κοντά",
  "notif.channel.nearby_desc":
    "Μια περιστασιακή ειδοποίηση όταν το mesh βρίσκει άτομα εντός εμβέλειας Bluetooth.",
  "notif.channel.ring": "Κουδούνισμα",
  "notif.channel.ring_desc":
    "Ειδοποιήσεις από επαφές στις οποίες έχετε επιτρέψει να σας κουδουνίζουν.",
  "notif.nearby.body":
    "Εντός εμβέλειας Bluetooth τώρα. Πατήστε για να ανοίξετε το mesh.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Κάποιος",
  "notif.notice_urgent": "Επείγουσα ανακοίνωση · {content}",
  "notif.notice": "Ανακοίνωση · {content}",
  "notif.incoming_file": "Εισερχόμενο αρχείο",
  "notif.preview.photo": "📷 Φωτογραφία",
  "notif.preview.voice": "🎤 Φωνητικό μήνυμα",
  "notif.preview.video": "🎥 Βίντεο",
  "notif.preview.document": "📄 Έγγραφο",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Νέο μήνυμα",
  "notif.hidden.channel": "Νέα δραστηριότητα",
  "notif.hidden.mention": "Σας ανέφεραν",
  "notif.mention.title": "{sender} σας ανέφερε",
  "notif.ring.hidden": "Κουδούνισμα",
  "notif.ring.title": "{sender} σας κουδουνίζει",
  "notif.ring.body": "Ελέγξτε τα μηνύματά σας",
  "notif.action.reply": "Απάντηση",
  "notif.action.send": "Αποστολή",
  "notif.action.mark_read": "Σήμανση ως αναγνωσμένο",
  "notif.reply.failed_title": "Δεν στάλθηκε",
  "notif.reply.failed_body":
    "Η απάντησή σας στη συνομιλία {chat} δεν στάλθηκε. Ανοίξτε τη συνομιλία για να δοκιμάσετε ξανά.",
  "notif.reply.held_title": "Σε αναμονή αποστολής",
  "notif.reply.held_body":
    "Η απάντησή σας στη συνομιλία {chat} θα σταλεί μόλις τεθεί σε λειτουργία το Airhop.",
  "notif.reply.cut_title": "Στάλθηκε εν μέρει",
  "notif.reply.cut_body":
    "Η απάντησή σας στη συνομιλία {chat} ήταν πολύ μεγάλη, οπότε το τέλος της δεν στάλθηκε.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "πριν από {count} λεπτό",
    other: "πριν από {count} λεπτά",
  },
  "format.hours_ago": {
    one: "πριν από {count} ώρα",
    other: "πριν από {count} ώρες",
  },
  "format.days_ago": {
    one: "πριν από {count} ημέρα",
    other: "πριν από {count} ημέρες",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} μη αναγνωσμένο",
    other: "{label}, {count} μη αναγνωσμένα",
  },
  "a11y.new_count": {
    one: "{label}, {count} νέο",
    other: "{label}, {count} νέα",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Εμφάνιση {count} ακόμη",
    other: "Εμφάνιση {count} ακόμη",
  },
  "chat.channels.show_more_a11y": {
    one: "Εμφάνιση {count} ακόμη προεπιλεγμένου καναλιού",
    other: "Εμφάνιση {count} ακόμη προεπιλεγμένων καναλιών",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} μη αναγνωσμένο",
    other: "{count} μη αναγνωσμένα",
  },
  "chat.presence.active": {
    one: "{count} ενεργό",
    other: "{count} ενεργά",
  },
  "chat.presence.nearby": {
    one: "{count} κοντά",
    other: "{count} κοντά",
  },
  "chat.presence.members": {
    one: "{count} μέλος",
    other: "{count} μέλη",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Ιδιωτική ομάδα  ·  {count} μέλος",
    other: "Ιδιωτική ομάδα  ·  {count} μέλη",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "{count} απομένει",
    other: "{count} απομένουν",
  },
  "chat.thread.queued_more": {
    one: "{count} ακόμη σε αναμονή αποστολής",
    other: "{count} ακόμη σε αναμονή αποστολής",
  },
  "chat.thread.across_bridge": {
    one: "{count} άτομο πέρα από τη γέφυρα",
    other: "{count} άτομα πέρα από τη γέφυρα",
  },
  "chat.thread.go_back_unread": {
    one: "Πίσω, {count} μη αναγνωσμένο",
    other: "Πίσω, {count} μη αναγνωσμένα",
  },
  "chat.thread.notices_new": {
    one: "Ανακοινώσεις αυτού του καναλιού, {count} νέα",
    other: "Ανακοινώσεις αυτού του καναλιού, {count} νέες",
  },
  "chat.thread.jump_latest_new": {
    one: "Μετάβαση στο πιο πρόσφατο μήνυμα, {count} νέο",
    other: "Μετάβαση στο πιο πρόσφατο μήνυμα, {count} νέα",
  },
  "chat.board.urgent_many": {
    one: "{count} νέα επείγουσα ανακοίνωση · ανοίξτε τις Ανακοινώσεις",
    other: "{count} νέες επείγουσες ανακοινώσεις · ανοίξτε τις Ανακοινώσεις",
  },
  "chat.select.count": {
    one: "{count} επιλεγμένο",
    other: "{count} επιλεγμένα",
  },
  "chat.select.forward": {
    one: "Προώθηση {count} μηνύματος",
    other: "Προώθηση {count} μηνυμάτων",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "Προσβάσιμα: {reachable} από {count} μέλος",
    other: "Προσβάσιμα: {reachable} από {count} μέλη",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} μιλά",
    other: "{count} μιλούν",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "Προσθήκη {count}",
    other: "Προσθήκη {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "λήγει σε {count} ώρα",
    other: "λήγει σε {count} ώρες",
  },
  "chat.notices.fades_in_days": {
    one: "λήγει σε {count} ημέρα",
    other: "λήγει σε {count} ημέρες",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} ειδοποίηση σε αυτή τη λίστα. Η εκκαθάριση την αφαιρεί μόνο από εδώ, και το μήνυμα μένει μη αναγνωσμένο στη συνομιλία του. Η σήμανση όλων ως αναγνωσμένων εκκαθαρίζει και τα δύο.",
    other:
      "{count} ειδοποιήσεις σε αυτή τη λίστα. Η εκκαθάριση τις αφαιρεί μόνο από εδώ, και τα μηνύματα μένουν μη αναγνωσμένα στις συνομιλίες τους. Η σήμανση όλων ως αναγνωσμένων εκκαθαρίζει και τα δύο.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Εκκαθάριση {count} ειδοποίησης",
    other: "Εκκαθάριση και των {count} ειδοποιήσεων",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Ένα δημόσιο δωμάτιο εμφανίζει μόνο {count} μήνυμα στη σειρά από ένα άτομο, οπότε τα υπόλοιπα θα χαθούν. Προωθήστε λιγότερα κάθε φορά.",
    other:
      "Ένα δημόσιο δωμάτιο εμφανίζει μόνο {count} μηνύματα στη σειρά από ένα άτομο, οπότε τα υπόλοιπα θα χαθούν. Προωθήστε λιγότερα κάθε φορά.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Γέφυρα mesh ενεργή · {count} άτομο πέρα από τη γέφυρα",
    other: "Γέφυρα mesh ενεργή · {count} άτομα πέρα από τη γέφυρα",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} άτομο εντός εμβέλειας",
    other: "{count} άτομα εντός εμβέλειας",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "{count} άλμα μακριά",
    other: "{count} άλματα μακριά",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Οι προμήθειες ελέγχθηκαν τελευταία φορά πριν από {count} ημέρα. Αν αυτό το νομισματοκοπείο έχει αυξήσει την προμήθειά του από τότε, η αποστολή μπορεί να κοστίσει λίγο περισσότερο.",
    other:
      "Οι προμήθειες ελέγχθηκαν τελευταία φορά πριν από {count} ημέρες. Αν αυτό το νομισματοκοπείο έχει αυξήσει την προμήθειά του από τότε, η αποστολή μπορεί να κοστίσει λίγο περισσότερο.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Το υπόλοιπο είναι μοιρασμένο σε {count} νομισματοκοπείο. Μεταφέρετέ το σε ένα.",
    other:
      "Το υπόλοιπο είναι μοιρασμένο σε {count} νομισματοκοπεία. Μεταφέρετέ το σε ένα.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} μη επιβεβαιωμένο",
    other: "{count} μη επιβεβαιωμένα",
  },
  "wallet.mint.remove_pending": {
    one: "{count} πληρωμή στο νομισματοκοπείο {mint} δεν έχει ολοκληρωθεί ακόμη. Η αφαίρεση του νομισματοκοπείου την εγκαταλείπει, μαζί με ό,τι θα επέστρεφε ακόμη.",
    other:
      "{count} πληρωμές στο νομισματοκοπείο {mint} δεν έχουν ολοκληρωθεί ακόμη. Η αφαίρεση του νομισματοκοπείου τις εγκαταλείπει, μαζί με ό,τι θα επέστρεφαν ακόμη.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} κατάθεση σε αναμονή πληρωμής. Ελέγχεται ξανά κάθε φορά που ανοίγει η εφαρμογή.",
    other:
      "{count} καταθέσεις σε αναμονή πληρωμής. Ελέγχονται ξανά κάθε φορά που ανοίγει η εφαρμογή.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Ανακτήθηκε {count} αδαπάνητο νόμισμα από {mints}.",
    other: "Ανακτήθηκαν {count} αδαπάνητα νομίσματα από {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} νόμισμα που βρέθηκε υπάρχει ήδη σε αυτό το πορτοφόλι, οπότε δεν μετρήθηκε ξανά.",
    other:
      "{count} νομίσματα που βρέθηκαν υπάρχουν ήδη σε αυτό το πορτοφόλι, οπότε δεν μετρήθηκαν ξανά.",
  },
  "wallet.backup.already_spent": {
    one: "{count} νόμισμα βρέθηκε αλλά είχε ήδη ξοδευτεί, οπότε δεν πιστώθηκε τίποτα. Αυτό είναι φυσιολογικό: κάθε νόμισμα που έχετε ξοδέψει ποτέ εμφανίζεται ακόμη στα αρχεία που τηρεί το νομισματοκοπείο.",
    other:
      "{count} νομίσματα βρέθηκαν αλλά είχαν ήδη ξοδευτεί, οπότε δεν πιστώθηκε τίποτα. Αυτό είναι φυσιολογικό: κάθε νόμισμα που έχετε ξοδέψει ποτέ εμφανίζεται ακόμη στα αρχεία που τηρεί το νομισματοκοπείο.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} νόμισμα είχε ήδη ξοδευτεί και αφαιρέθηκε.",
    other: "{count} νομίσματα είχαν ήδη ξοδευτεί και αφαιρέθηκαν.",
  },
  "wallet.activity.show_more": {
    one: "Εμφάνιση {count} ακόμη",
    other: "Εμφάνιση {count} ακόμη",
  },
  "wallet.activity.show_more_a11y": {
    one: "Εμφάνιση {count} ακόμη πληρωμής",
    other: "Εμφάνιση {count} ακόμη πληρωμών",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} δευτερόλεπτο",
    other: "{count} δευτερόλεπτα",
  },
  "settings.general.retention_days": {
    one: "{count} ημέρα",
    other: "{count} ημέρες",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "Προστέθηκε {count} από {max}",
    other: "Προστέθηκαν {count} από {max}",
  },
  "settings.network.relay_limit": {
    one: "Μπορείτε να προσθέσετε {count} διακομιστή. Αφαιρέστε τον για να προσθέσετε άλλον.",
    other:
      "Μπορείτε να προσθέσετε {count} διακομιστές. Αφαιρέστε έναν για να προσθέσετε άλλον.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "{count} ανοιχτή ραδιοσύνδεση",
    other: "{count} ανοιχτές ραδιοσυνδέσεις",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} μεταφορά",
    other: "{count} μεταφορές",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} τοις εκατό. Άνοιγμα συνομιλίας.",
    other: "{label}, {count} τοις εκατό. Άνοιγμα συνομιλίας.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Ένα άτομο κοντά",
    one: "{count} άτομο κοντά",
    other: "{count} άτομα κοντά",
  },
};

export const el = { strings, plurals };

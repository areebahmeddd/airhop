import type { Locale, Plurals, Strings } from "./types.ts";

const strings: Strings = {
  "common.back_to_home": "Επιστροφή στην αρχική",
  "common.last_updated": "Τελευταία ενημέρωση: {date}",
  "common.swipe": "σύρετε για εξερεύνηση",

  "nav.aria": "Κύρια",
  "nav.home": "Αρχική σελίδα του Airhop",
  "nav.skip": "Μετάβαση στο περιεχόμενο",
  "nav.architecture": "Αρχιτεκτονική",
  "nav.whitepaper": "Λευκή βίβλος",
  "nav.faq": "Συχνές ερωτήσεις",

  "footer.aria": "Υποσέλιδο",
  "footer.tagline": "Ιδιωτική επικοινωνία mesh",
  "footer.group.download": "Λήψη",
  "footer.group.resources": "Πόροι",
  "footer.group.social": "Κοινωνικά δίκτυα",
  "footer.group.legal": "Νομικά",
  "footer.link.app_store": "App Store",
  "footer.link.play_store": "Google Play",
  "footer.link.zapstore": "Zapstore",
  "footer.link.architecture": "Αρχιτεκτονική",
  "footer.link.brand": "Υλικό μάρκας",
  "footer.link.blog": "Ιστολόγιο",
  "footer.link.x": "X",
  "footer.link.nostr": "Nostr",
  "footer.link.linkedin": "LinkedIn",
  "footer.link.terms": "Όροι χρήσης",
  "footer.link.privacy": "Πολιτική απορρήτου",
  "footer.link.license": "Άδεια χρήσης του έργου",
  "footer.credit": "© Φτιαγμένο με {heart} από {author}",

  "settings.language.label": "Γλώσσα",
  "settings.language.suggestion": "Δείτε αυτή τη σελίδα στα ελληνικά",
  "settings.language.dismiss": "Παράβλεψη",
  "settings.theme.group": "Θέμα χρωμάτων",
  "settings.theme.light": "Φωτεινό θέμα",
  "settings.theme.dark": "Σκούρο θέμα",

  "home.hero.release": "Τελευταία έκδοση",
  "home.hero.title": "Μηνύματα που λειτουργούν χωρίς διαδίκτυο.",
  "home.hero.body":
    "Τα κοντινά τηλέφωνα σχηματίζουν ένα mesh Bluetooth και αναμεταδίδουν τα μηνύματά σας, με κρυπτογράφηση από άκρο σε άκρο. {no_servers}, {no_accounts}, {no_tracking}.",
  "home.hero.body.no_servers": "Χωρίς διακομιστές",
  "home.hero.body.no_accounts": "χωρίς λογαριασμούς",
  "home.hero.body.no_tracking": "χωρίς παρακολούθηση",
  "home.hero.download": "Λήψη της εφαρμογής",
  "home.hero.group.mobile": "Κινητά",
  "home.hero.group.other": "Άλλα",
  "home.hero.option.zapstore": "Υπογεγραμμένο στο Nostr",
  "home.hero.option.apk": "Άμεση λήψη",
  "home.hero.option.soon": "Έρχεται σύντομα",
  "home.hero.option.relay": "Αναμεταδότης",
  "home.hero.badges":
    "Άδεια MIT · Δωρεάν και ανοιχτού κώδικα · Λειτουργεί με το bitchat",

  "home.about.eyebrow": "Τι είναι το Airhop",
  "home.about.title":
    "Οι περισσότερες εφαρμογές εξαρτώνται από έναν κεντρικό διακομιστή.",
  "home.about.sub":
    "Ένας διακομιστής μπορεί να παρακολουθηθεί, να κλείσει ή να αποκλειστεί. Το Airhop δεν έχει διακομιστή, οπότε δεν υπάρχει εταιρεία για να δεχτεί πιέσεις ούτε υπηρεσία για να κλείσει.",
  "home.about.card": "Τεχνική επισκόπηση",
  "home.about.link.mesh": "δικτύου mesh Bluetooth Low Energy",
  "home.about.link.wire_protocol": "πρωτόκολλο μετάδοσης",
  "home.about.link.security_model": "μοντέλο ασφάλειάς",
  "home.about.body.built":
    "Το Airhop είναι μια πολυπλατφορμική εφαρμογή ανοιχτού κώδικα για κρυπτογραφημένα μηνύματα από συσκευή σε συσκευή μέσω {mesh}. Είναι χτισμένο πάνω στα θεμέλια του {bitchat} και επαναχρησιμοποιεί το {wire_protocol} και το {security_model} του. Λειτουργεί χωρίς καμία σύνδεση στο διαδίκτυο, και τα μηνύματα αναμεταδίδονται αυτόματα μέσω κοντινών συσκευών (περίπου 30 έως 50 μέτρα ανά άλμα σε εσωτερικό χώρο, περισσότερο σε ανοιχτό χώρο), έως 7 άλματα.",
  "home.about.body.identity":
    "Η ταυτότητά σας είναι ένα ζεύγος κλειδιών {ed25519} που δημιουργείται στη συσκευή σας και αποθηκεύεται στο {ios_keychain} ή στο {android_keystore}. Δεν υπάρχουν λογαριασμοί, ούτε εγγραφές, ούτε τίποτα που να αγγίζει κάποιον διακομιστή, οπότε αν διαγράψετε την εφαρμογή δεν μένει τίποτα που να οδηγεί σε εσάς.",
  "home.about.body.crypto":
    "Κάθε συνεδρία χρησιμοποιεί το πρωτόκολλο {noise} για πιστοποιημένη χειραψία. Τα ζωντανά προσωπικά μηνύματα χρησιμοποιούν τον αλγόριθμο {ratchet}, ώστε ένα κλειδί που θα διαρρεύσει αργότερα να μην μπορεί να ανοίξει μηνύματα που έχουν ήδη σταλεί. Η διαγραφή έκτακτης ανάγκης καταστρέφει όλα τα κλειδιά και τα μηνύματα σε λιγότερο από ένα δευτερόλεπτο.",
  "home.about.body.internet":
    "Όταν εσείς και μια επαφή σας βρίσκεστε εκτός εμβέλειας Bluetooth, οι διακομιστές {nostr} λειτουργούν ως γέφυρα μέσω διαδικτύου, με προσωπικά μηνύματα σε gift wrap κατά το {nip17}, ώστε το mesh να επεκτείνεται σε όλο τον κόσμο όποτε υπάρχει σύνδεση και στις δύο πλευρές. Η υποστήριξη {tor} είναι διαθέσιμη σε iOS και Android, μέσω {arti}, με γέφυρες {obfs4}, {snowflake} και {webtunnel} για δίκτυα που αποκλείουν το Tor.",
  "home.about.optional.title":
    "Το Airhop έχει προαιρετικές λειτουργίες που μπορείτε να ενεργοποιήσετε:",
  "home.about.optional.payments.label": "Πληρωμές εκτός σύνδεσης:",
  "home.about.optional.payments.body":
    "Στείλτε και λάβετε πληρωμές μέσω του mesh με το πρωτόκολλο {cashu} {ecash}.",
  "home.about.body.compatible":
    "Το Airhop είναι συμβατό με το bitchat σε επίπεδο πρωτοκόλλου. Μια συσκευή Airhop και μια συσκευή bitchat στο ίδιο mesh εντοπίζουν αυτόματα η μία την άλλη και ανταλλάσσουν μηνύματα χωρίς καμία ρύθμιση.",

  "home.situations.eyebrow": "Πότε το χρειάζεστε",
  "home.situations.title": "Για τη μέρα που πέφτει το δίκτυο.",
  "home.situations.sub":
    "Φυσικές καταστροφές, διακοπές του διαδικτύου, μαζικές διαδηλώσεις ή ένα απλό Σαββατοκύριακο εκτός κάλυψης.",
  "home.situations.disaster.label": "Καταστροφή",
  "home.situations.disaster.line":
    "Οι κεραίες έχουν πέσει. Μια ανακοίνωση στον πίνακα φτάνει σε όποιον περνά από εκεί.",
  "home.situations.offgrid.label": "Εκτός δικτύου",
  "home.situations.offgrid.line":
    "Δύο μέρες στο μονοπάτι. Η τελευταία γραμμή σήματος χάθηκε χθες.",
  "home.situations.protest.label": "Διαδήλωση",
  "home.situations.protest.line":
    "Ένας κωδικός QR σε ένα φυλλάδιο ανοίγει ένα κρυπτογραφημένο κανάλι για την πορεία.",
  "home.situations.festival.label": "Φεστιβάλ",
  "home.situations.festival.line":
    "Δεν υπάρχει σήμα στον χώρο. Τα μηνύματα περνούν από τηλέφωνα αγνώστων.",

  "home.showcase.eyebrow": "Δείτε την εφαρμογή",
  "home.showcase.title": "Μια συνηθισμένη εφαρμογή μηνυμάτων, εκτός σύνδεσης.",
  "home.showcase.sub":
    "Συνομιλίες, κανάλια, ένα πορτοφόλι και μια ταυτότητα. Οικεία στην επιφάνεια, με ένα mesh από κάτω να κάνει τη δουλειά.",
  "home.showcase.mesh.title": "Mesh",
  "home.showcase.mesh.caption":
    "Όλα τα άτομα εντός εμβέλειας, τοποθετημένα ανάλογα με την απόστασή τους. Δεν χρειάζεται να προσθέσετε κανέναν πρώτα.",
  "home.showcase.mesh.alt":
    "Η οθόνη «Mesh» της εφαρμογής Airhop, με τέσσερα κοντινά άτομα σε ραντάρ ανάλογα με την ισχύ του σήματος.",
  "home.showcase.chats.title": "Συνομιλίες",
  "home.showcase.chats.caption":
    "Συνηθισμένες συνομιλίες. Τα τηλέφωνα που μεταφέρουν κάθε μήνυμα δεν μπορούν να το ανοίξουν.",
  "home.showcase.chats.alt":
    "Μια προσωπική συνομιλία στο Airhop κατά τη διάρκεια διακοπής ρεύματος, με αναμετάδοση μέσω τριών τηλεφώνων.",
  "home.showcase.channels.title": "Κανάλια",
  "home.showcase.channels.caption":
    "Δημόσια δωμάτια από ένα τετράγωνο έως μια ολόκληρη περιοχή, ανοιχτά σε όποιον βρίσκεται εκεί.",
  "home.showcase.channels.alt":
    "Η οθόνη «Συνομιλίες» της εφαρμογής Airhop, με δημόσια κανάλια για τετράγωνο, γειτονιά, πόλη και περιοχή.",
  "home.showcase.wallet.title": "Πορτοφόλι",
  "home.showcase.wallet.caption":
    "Δώστε ecash στο άτομο δίπλα σας μέσω Bluetooth, χωρίς κανένα από τα δύο τηλέφωνα σε σύνδεση.",
  "home.showcase.wallet.alt":
    "Η οθόνη πορτοφολιού της εφαρμογής Airhop, με υπόλοιπο ecash που μπορεί να σταλεί μέσω Bluetooth.",
  "home.showcase.identity.title": "Ταυτότητα",
  "home.showcase.identity.caption":
    "Χωρίς εγγραφή, χωρίς αριθμό τηλεφώνου, χωρίς email. Μόνο ένα κλειδί που υπάρχει μόνο στο τηλέφωνό σας.",
  "home.showcase.identity.alt":
    "Η οθόνη προφίλ της εφαρμογής Airhop, με μια ταυτότητα που δημιουργήθηκε στη συσκευή χωρίς λογαριασμό.",

  "home.how.eyebrow": "Πώς λειτουργεί",
  "home.how.title": "Το mesh σχηματίζεται μόνο του.",
  "home.how.sub":
    "Οι κοντινοί κόμβοι σχηματίζουν μέσω Bluetooth ένα mesh που επιδιορθώνεται μόνο του. Όταν υπάρχει διαδίκτυο, οι διακομιστές Nostr το επεκτείνουν, χωρίς υποδομή που να ελέγχει κανείς.",
  "home.how.discover.title": "Εντοπισμός",
  "home.how.discover.line":
    "Τα τηλέφωνα με Airhop ή bitchat βρίσκουν αυτόματα το ένα το άλλο μέσω Bluetooth. Χωρίς σύζευξη, χωρίς ρυθμίσεις.",
  "home.how.relay.title": "Αναμετάδοση",
  "home.how.relay.line":
    "Ένα μήνυμα περνά από τηλέφωνο σε τηλέφωνο, έως 7 άλματα. Τα ενδιάμεσα τηλέφωνα δεν βλέπουν ποτέ τι μεταφέρουν.",
  "home.how.reach.title": "Πιο μακριά",
  "home.how.reach.line":
    "Όταν υπάρχει διαδίκτυο, οι διακομιστές Nostr μεταφέρουν την ίδια συνομιλία πιο μακριά, προαιρετικά μέσω Tor.",
  "home.how.diagram": "BLE mesh · τοπικό δίκτυο από συσκευή σε συσκευή",
  "home.how.legend.node": "Κόμβος BLE mesh (εκτός σύνδεσης)",
  "home.how.legend.relay":
    "Αναμετάδοση πολλαπλών αλμάτων (κρυπτογράφηση Noise XX)",
  "home.how.legend.bitchat": "Συμβατό με bitchat στο ίδιο mesh",
  "home.how.legend.nostr": "Γέφυρα Nostr (διαδίκτυο, όταν υπάρχει σύνδεση)",

  "home.map.aria": "Παγκόσμιος χάρτης με τις τοποθεσίες των διακομιστών Nostr",
  "home.map.summary": "Γέφυρα Nostr · {relays} σε {locations} παγκοσμίως",
  "home.map.detail": "{place} · {relays} · {hosts}",
  "home.map.site_aria": "{host}, {relays}",

  "home.features.eyebrow": "Τι κάνει",
  "home.features.title": "Μια πραγματική εφαρμογή μηνυμάτων, όχι επίδειξη.",
  "home.features.sub":
    "Συνομιλία, ταυτότητα, δικτύωση και χρήματα. Όλα φτιαγμένα για να λειτουργούν χωρίς σήμα, χωρίς λογαριασμό και χωρίς τίποτα στη μέση.",

  "home.features.messaging.title": "Μηνύματα",
  "home.features.messaging.summary":
    "Ό,τι έχει μια εφαρμογή μηνυμάτων, χωρίς καμία υποδομή από πίσω.",
  "home.features.messaging.dms.name": "Προσωπικά μηνύματα",
  "home.features.messaging.dms.line":
    "Με κρυπτογράφηση από άκρο σε άκρο, με επιβεβαιώσεις παράδοσης και ανάγνωσης.",
  "home.features.messaging.groups.name": "Ιδιωτικά κανάλια και ομάδες",
  "home.features.messaging.groups.line":
    "Σύνδεσμοι πρόσκλησης για ένα δωμάτιο ή μια υπογεγραμμένη λίστα έως 64 μελών.",
  "home.features.messaging.location.name": "Κανάλια τοποθεσίας",
  "home.features.messaging.location.line":
    "Δωμάτια συνδεδεμένα με ένα μέρος, από ένα τετράγωνο έως μια περιοχή.",
  "home.features.messaging.board.name": "Πίνακας ανακοινώσεων",
  "home.features.messaging.board.line":
    "Ανακοινώσεις καρφιτσωμένες σε μια περιοχή για έως 7 ημέρες.",
  "home.features.messaging.files.name": "Φωτογραφίες, βίντεο και αρχεία",
  "home.features.messaging.files.line":
    "Οποιαδήποτε μορφή, έως 1 MiB, χωρίς να χρειάζεται σήμα.",
  "home.features.messaging.notes.name": "Φωνητικά μηνύματα",
  "home.features.messaging.notes.line":
    "Ηχογραφημένος ήχος, πιο γρήγορος από την πληκτρολόγηση οδηγιών.",
  "home.features.messaging.voice.name": "Ζωντανή φωνή και βίντεο",
  "home.features.messaging.voice.line":
    "Πατήστε παρατεταμένα το μικρόφωνο για ομιλία ή μεταδώστε ζωντανό βίντεο, σε όποιον είναι εντός εμβέλειας.",
  "home.features.messaging.ring.name": "Κουδούνισμα",
  "home.features.messaging.ring.line":
    "Κάντε το τηλέφωνο μιας κοντινής επαφής να κουδουνίσει, ώστε να δει τα μηνύματά της.",
  "home.features.messaging.forward.name": "Αποθήκευση και προώθηση",
  "home.features.messaging.forward.line":
    "Σφραγίζεται και το μεταφέρει ένα κοντινό τηλέφωνο μέχρι να φτάσει στον προορισμό του.",

  "home.features.identity.title": "Ταυτότητα",
  "home.features.identity.summary": "Τίποτα για εγγραφή, τίποτα για κατάσχεση.",
  "home.features.identity.keys.name": "Ταυτότητα με ζεύγος κλειδιών",
  "home.features.identity.keys.line":
    "Δημιουργείται σε αυτό το τηλέφωνο και αποθηκεύεται στον χώρο κλειδιών του συστήματος.",
  "home.features.identity.names.name": "Ευανάγνωστα ονόματα",
  "home.features.identity.names.line":
    "Προκύπτουν από το κλειδί σας, ποτέ δεν επιλέγονται ούτε καταχωρίζονται.",
  "home.features.identity.qr.name": "Επαφές με QR",
  "home.features.identity.qr.line":
    "Μία σάρωση μεταφέρει τα κλειδιά της επαφής, όχι μόνο το όνομα.",
  "home.features.identity.forward.name": "Εμπρόσθια μυστικότητα",
  "home.features.identity.forward.line":
    "Ένα κλειδί που διέρρευσε δεν ξεκλειδώνει παλαιότερα μηνύματα.",
  "home.features.identity.move.name": "Μεταφορά σε νέο τηλέφωνο",
  "home.features.identity.move.line":
    "Οι συνομιλίες και το πορτοφόλι μεταφέρονται και μετά το παλιό τηλέφωνο διαγράφεται πλήρως.",
  "home.features.identity.panic.name": "Διαγραφή έκτακτης ανάγκης",
  "home.features.identity.panic.line":
    "Κάθε κλειδί και μήνυμα καταστρέφεται σε λιγότερο από ένα δευτερόλεπτο.",

  "home.features.networking.title": "Δικτύωση",
  "home.features.networking.summary": "Τα τηλέφωνα είναι το δίκτυο.",
  "home.features.networking.mesh.name": "Mesh Bluetooth",
  "home.features.networking.mesh.line":
    "Χωρίς διαδίκτυο, χωρίς ρούτερ, σε τηλέφωνα που έχει ήδη ο κόσμος.",
  "home.features.networking.hops.name": "Αναμετάδοση πολλαπλών αλμάτων",
  "home.features.networking.hops.line":
    "Κάθε τηλέφωνο αναμεταδίδει τα μηνύματα, έως 7 άλματα.",
  "home.features.networking.wifi.name": "Γρήγορη διαδρομή Wi-Fi",
  "home.features.networking.wifi.line":
    "Ταχύτερες μεταφορές ανάμεσα σε δύο Android ή δύο iPhone.",
  "home.features.networking.lan.name": "Τοπικό δίκτυο",
  "home.features.networking.lan.line":
    "Κοινό Wi-Fi ή σημείο πρόσβασης, iPhone και Android μαζί.",
  "home.features.networking.bridge.name": "Γέφυρα mesh",
  "home.features.networking.bridge.line":
    "Συνδέει τη δημόσια συνομιλία σας με ένα πλήθος εκτός εμβέλειας, μέσω διαδικτύου.",
  "home.features.networking.bitchat.name": "Συμβατό με bitchat",
  "home.features.networking.bitchat.line":
    "Οι δύο εφαρμογές συνδέονται στο ίδιο mesh χωρίς ρυθμίσεις.",

  "home.features.internet.title": "Διαδίκτυο",
  "home.features.internet.summary": "Μια επέκταση, ποτέ προϋπόθεση.",
  "home.features.internet.nostr.name": "Εναλλακτική μέσω Nostr",
  "home.features.internet.nostr.line":
    "Τα προσωπικά μηνύματα και τα κανάλια τοποθεσίας συνεχίζουν πέρα από την ασύρματη εμβέλεια.",
  "home.features.internet.relays.name": "Εύρεση διακομιστών ανά τοποθεσία",
  "home.features.internet.relays.line":
    "300+ ανεξάρτητοι δημόσιοι διακομιστές, κανένας δικός μας.",
  "home.features.internet.gateway.name": "Πύλη διαδικτύου",
  "home.features.internet.gateway.line":
    "Δανείστε τη σύνδεσή σας, ώστε ένα κοντινό τηλέφωνο χωρίς σύνδεση να φτάνει στα κανάλια τοποθεσίας.",
  "home.features.internet.tor.name": "Ενσωμάτωση Tor",
  "home.features.internet.tor.line":
    "Δρομολόγηση και στις δύο πλατφόρμες, ώστε οι διακομιστές να μη βλέπουν ποτέ τη διεύθυνση IP σας.",

  "home.features.optional.title": "Προαιρετικά",
  "home.features.optional.summary":
    "Ανενεργά από προεπιλογή. Ενεργά όταν τα θέλετε.",
  "home.features.optional.cashu.name": "Cashu ecash",
  "home.features.optional.cashu.line":
    "Πληρώστε το άτομο δίπλα σας χωρίς κανένα από τα δύο τηλέφωνα σε σύνδεση.",
  "home.features.optional.lightning.name": "Lightning",
  "home.features.optional.lightning.line":
    "Κατάθεση ή ανάληψη σε bitcoin μέσω του δικτύου Lightning.",
  "home.features.optional.nutzaps.name": "Nutzaps",
  "home.features.optional.nutzaps.line":
    "Πληρώστε μια επαφή στο Nostr με πληρωμή κλειδωμένη στο κλειδί της, ώστε να μπορεί να την ξοδέψει μόνο εκείνη.",
  "home.features.optional.recovery.name": "Ανάκτηση πορτοφολιού",
  "home.features.optional.recovery.line":
    "12 λέξεις επαναφέρουν το υπόλοιπό σας σε νέο τηλέφωνο.",

  "home.compare.eyebrow": "Σύγκριση",
  "home.compare.title": "Εκτός σύνδεσης, χωρίς επιπλέον υλικό και ανοιχτό.",
  "home.compare.sub":
    "Κάθε εφαρμογή εδώ είναι καλή σε κάτι. Μόνο μερικές λειτουργούν ακόμη όταν το δίκτυο δεν λειτουργεί.",
  "home.compare.col.project": "Έργο",
  "home.compare.col.transport": "Μετάδοση",
  "home.compare.col.encryption": "Κρυπτογράφηση",
  "home.compare.col.offline": "Λειτουργεί εκτός σύνδεσης",
  "home.compare.col.hardware_free": "Χωρίς επιπλέον υλικό",
  "home.compare.col.open_source": "Ανοιχτός κώδικας",
  "home.compare.mark.yes": "Ναι",
  "home.compare.mark.no": "Όχι",
  "home.compare.mark.partial":
    "Μερικώς, οι εφαρμογές πελάτη είναι ανοιχτού κώδικα, οι διακομιστές όχι",
  "home.compare.mark.partial_hint":
    "Οι εφαρμογές πελάτη είναι ανοιχτού κώδικα, οι διακομιστές όχι",
  "home.compare.transport.servers": "Κεντρικοί διακομιστές",
  "home.compare.transport.onion": "Δρομολόγηση onion (κόμβοι υπηρεσίας)",
  "home.compare.transport.nostr": "Διακομιστές Nostr",
  "home.compare.transport.lora": "Ασύρματο LoRa",
  "home.compare.transport.sub_ghz": "Ιδιοταγές ασύρματο sub-GHz",

  "home.explore.eyebrow": "Ανοιχτά και ειλικρινά",
  "home.explore.title": "Κάθε ισχυρισμός εδώ μπορεί να ελεγχθεί.",
  "home.explore.sub":
    "Ο κώδικας, το πρωτόκολλο και τα σχέδια είναι δημόσια. Το ίδιο και οι περιορισμοί. Ελέγξτε τα πριν μας εμπιστευτείτε.",
  "home.explore.audit.chip": "Έλεγχος σε αναμονή",
  "home.explore.audit.headline":
    "Το Airhop δεν έχει περάσει ακόμη από εξωτερικό έλεγχο ασφάλειας.",
  "home.explore.audit.body":
    "{headline} Όλος ο κώδικας ελέγχεται προσωπικά και περνά από έναν {review} πριν από κάθε κυκλοφορία, και η κρυπτογραφική βιβλιοθήκη που χρησιμοποιεί έχει ελεγχθεί από την Cure53, αλλά αυτό δεν υποκαθιστά έναν επίσημο έλεγχο της ίδιας της εφαρμογής. Ένας τέτοιος έλεγχος έχει προγραμματιστεί για την έκδοση {version}. Μέχρι τότε, μη βασίζεστε σε αυτήν για ευαίσθητες χρήσεις.",
  "home.explore.audit.link.review": "πράκτορα ελέγχου ασφάλειας",
  "home.explore.source.title": "Πηγαίος κώδικας",
  "home.explore.source.desc":
    "Όλα στο GitHub με άδεια MIT. Τα issues, τα pull requests και οι συζητήσεις είναι ανοιχτά.",
  "home.explore.protocol.title": "Προδιαγραφή πρωτοκόλλου",
  "home.explore.protocol.desc":
    "Η ακριβής μορφή μετάδοσης, τα BLE UUID και οι σταθερές, κοινά με το bitchat.",
  "home.explore.architecture.title": "Αρχιτεκτονική",
  "home.explore.architecture.desc":
    "Η πλήρης τεχνική ανάλυση, από το πάτημα της αποστολής έως τα bytes στον ασύρματο.",
  "home.explore.roadmap.title": "Οδικός χάρτης",
  "home.explore.roadmap.desc":
    "Στόχοι εκδόσεων από v0.5.0 έως v2.0.0, μαζί με τον προγραμματισμένο έλεγχο.",
  "home.explore.vision.title": "Όραμα",
  "home.explore.vision.desc":
    "Γιατί υπάρχει το Airhop και οι αρχές που δεν αλλάζουν υπό πίεση.",
  "home.explore.brand.title": "Υλικό μάρκας",
  "home.explore.brand.desc":
    "Το πουλί σε pixel, οι τιμές χρωμάτων και τυπογραφίας, υλικό για τον Τύπο και έτοιμα κείμενα.",

  "home.contribute.eyebrow": "Υποστηρίξτε το έργο",
  "home.contribute.title": "Ανεξάρτητο και ανοιχτό.",
  "home.contribute.sub":
    "Δεν υπάρχουν επενδυτές, διαφημίσεις ή επί πληρωμή πακέτο. Κάθε λειτουργία μένει δωρεάν σε κάθε περίπτωση, και η δουλειά χρηματοδοτείται από όσους τη βρίσκουν χρήσιμη.",
  "home.contribute.sponsor.donate": "Εφάπαξ δωρεά",
  "home.contribute.sponsor.github": "Χορηγία στο GitHub",

  "page.architecture.eyebrow": "Τεκμηρίωση",
  "page.architecture.title": "Αρχιτεκτονική",
  "page.architecture.toc": "Σε αυτή τη σελίδα",

  "page.blog.title": "Ιστολόγιο",
  "page.blog.meta":
    "Άρθρα για δίκτυα, κρυπτογράφηση, πληρωμές εκτός σύνδεσης και ραδιοεπικοινωνία.",
  "page.blog.back": "Επιστροφή στο ιστολόγιο",

  "page.faq.eyebrow": "Συχνές ερωτήσεις",
  "page.faq.title": "Συχνές ερωτήσεις",
  "page.faq.meta": "Συνήθεις ερωτήσεις για το Airhop.",
  "page.faq.contact":
    "Ερωτήσεις που δεν απαντώνται εδώ μπορούν να σταλούν στο {email} ή να τεθούν ανοίγοντας μια συζήτηση στο {github}.",

  "page.brand.eyebrow": "Μάρκα",
  "page.brand.title": "Υλικό μάρκας",
  "page.brand.meta":
    "Υλικό και κανόνες για να παρουσιάσετε το Airhop σε ένα άρθρο, μια καταχώριση σε κατάστημα εφαρμογών, μια ομιλία ή ένα README. Ελεύθερο για αναφορά και για τον Τύπο.",

  "page.legal.eyebrow": "Νομικά",
  "page.privacy.title": "Πολιτική απορρήτου",
  "page.terms.title": "Όροι χρήσης",

  "page.notfound.title": "Η σελίδα δεν βρέθηκε",
  "page.notfound.body":
    "Η σελίδα που αναζητάτε δεν υπάρχει ή έχει μετακινηθεί.",

  "page.english_only": "Αυτή η σελίδα είναι διαθέσιμη μόνο στα αγγλικά.",

  "seo.breadcrumb.home": "Αρχική",

  "seo.home.title":
    "Airhop — Ιδιωτική εφαρμογή μηνυμάτων που λειτουργεί εκτός σύνδεσης",
  "seo.home.description":
    "Ιδιωτικά μηνύματα από συσκευή σε συσκευή για iOS και Android. Χωρίς διαδίκτυο, χωρίς διακομιστές, χωρίς λογαριασμούς. Επικοινωνήστε οπουδήποτε μέσω mesh Bluetooth.",

  "seo.architecture.title": "Αρχιτεκτονική — Airhop",
  "seo.architecture.description":
    "Πώς λειτουργεί το Airhop από πάνω έως κάτω: ταυτότητα, επιλογή μέσου μετάδοσης, το mesh Bluetooth, κρυπτογράφηση, το επίπεδο διαδικτύου, Tor, ecash εκτός σύνδεσης και η μορφή μετάδοσης που είναι συμβατή με το bitchat.",
  "seo.architecture.breadcrumb": "Αρχιτεκτονική",
  "seo.architecture.headline": "Η αρχιτεκτονική του Airhop",
  "seo.architecture.summary":
    "Πλήρης τεχνική ανάλυση του Airhop: ταυτότητα, μέσα μετάδοσης, το mesh Bluetooth, κρυπτογράφηση, το επίπεδο διαδικτύου Nostr, Tor, το πορτοφόλι Cashu και η μορφή μετάδοσης.",

  "seo.blog.title": "Ιστολόγιο — Airhop",
  "seo.faq.title": "Συχνές ερωτήσεις — Airhop",
  "seo.faq.description":
    "Απαντήσεις για τα μηνύματα μέσω mesh Bluetooth του Airhop, την κρυπτογράφηση, τις πληρωμές εκτός σύνδεσης, το επίπεδο διαδικτύου Nostr και τη συμβατότητα με το bitchat.",
  "seo.faq.breadcrumb": "Συχνές ερωτήσεις",

  "seo.brand.title": "Υλικό μάρκας — Airhop",
  "seo.brand.description":
    "Το υλικό μάρκας του Airhop: το σήμα με το πουλί σε pixel, το λογότυπο, οι τιμές χρωμάτων και τυπογραφίας, υλικό για τον Τύπο και έτοιμα κείμενα.",
  "seo.brand.breadcrumb": "Υλικό μάρκας",

  "seo.privacy.title": "Πολιτική απορρήτου — Airhop",
  "seo.privacy.description":
    "Πώς χειρίζεται το Airhop τα δεδομένα: χωρίς λογαριασμούς, χωρίς διακομιστές, χωρίς παρακολούθηση. Η ταυτότητα και τα μηνύματά σας μένουν στη συσκευή σας.",
  "seo.privacy.breadcrumb": "Πολιτική απορρήτου",

  "seo.terms.title": "Όροι χρήσης — Airhop",
  "seo.terms.description":
    "Οι όροι που διέπουν τη χρήση της εφαρμογής και του ιστότοπου Airhop.",
  "seo.terms.breadcrumb": "Όροι χρήσης",

  "seo.notfound.title": "Η σελίδα δεν βρέθηκε — Airhop",
  "seo.notfound.description":
    "Η σελίδα που αναζητάτε δεν υπάρχει ή έχει μετακινηθεί.",
};

const plurals: Plurals = {
  "home.map.relays": {
    one: "{count} διακομιστής",
    other: "{count} διακομιστές",
  },
  "home.map.locations": {
    one: "{count} τοποθεσία",
    other: "{count} τοποθεσίες",
  },
};

export const locale: Locale = { strings, plurals };

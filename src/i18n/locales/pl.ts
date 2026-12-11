// pl: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Wstecz",
  "common.close": "Zamknij",
  "common.cancel": "Anuluj",
  "common.ok": "OK",
  "common.done": "Gotowe",
  "common.continue": "Dalej",
  "common.try_again": "Spróbuj ponownie",
  "common.camera_failed": "Nie udało się otworzyć kamery",
  "common.add": "Dodaj",
  "common.remove": "Usuń",
  "common.delete": "Usuń",
  "common.copy": "Kopiuj",
  "common.copied": "Skopiowano",
  "common.share": "Udostępnij",
  "common.settings": "Ustawienia",
  "common.on": "Włączone",
  "common.off": "Wyłączone",

  // ---- Dates ----
  "format.today": "Dziś",
  "format.yesterday": "Wczoraj",
  "format.just_now": "przed chwilą",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Czaty",
  "nav.tab.mesh": "Mesh",
  "nav.tab.wallet": "Portfel",
  "nav.tab.profile": "Ty",
  "a11y.tab.new_peers": "{label}, ktoś nowy w pobliżu",
  "nav.notifications": "Powiadomienia",
  "chat.subtab.channels": "Kanały",
  "chat.subtab.direct": "Bezpośrednie",
  "chat.subtab.dms": "Wiadomości bezpośrednie",
  "chat.search.placeholder": "Szukaj w czatach…",
  "chat.search.a11y": "Szukaj w czatach i wiadomościach",
  "chat.search.close": "Zamknij wyszukiwanie",
  "chat.search.clear": "Wyczyść wyszukiwanie",
  "chat.filter.a11y": "Filtruj czaty",
  "chat.filter.all": "Wszystkie",
  "chat.filter.unread": "Nieprzeczytane",
  "chat.filter.groups": "Grupy",
  "chat.filter.verified": "Zweryfikowane",
  "chat.filter.nearby": "W pobliżu",
  "chat.filter.private": "Prywatne",
  "chat.filter.none": "Żaden czat nie pasuje do tego filtra",
  "mesh.view.radar": "Widok radaru",
  "mesh.view.list": "Widok listy",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Lista",

  // ---- Legal document names ----
  "legal.last_updated": "Ostatnia aktualizacja: {date}",
  "legal.terms": "Regulamin",
  "legal.privacy": "Polityka prywatności",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Prywatna łączność w sieci mesh",
  "onboarding.welcome.cta": "Zaczynajmy",
  "onboarding.welcome.cta_hint":
    "Zaakceptuj poniższe warunki, żeby przejść dalej",
  "onboarding.welcome.consent_a11y":
    "Zaakceptuj regulamin i politykę prywatności",
  "onboarding.welcome.open_terms": "Otwórz regulamin",
  "onboarding.welcome.open_privacy": "Otwórz politykę prywatności",
  "onboarding.welcome.consent":
    "Naciskając {cta}, akceptujesz dokumenty: {terms} i {privacy}.",
  "onboarding.welcome.transfer": "Przenieś z innego telefonu",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Tworzenie tożsamości",
  "onboarding.identity.body":
    "Na tym urządzeniu powstają twoje klucze kryptograficzne.\nNic nigdzie nie jest wysyłane.",
  "onboarding.identity.failed_heading": "Nie udało się utworzyć kluczy",
  "onboarding.identity.failed_body":
    "To urządzenie nie pozwoliło Airhop bezpiecznie ich zapisać. Spróbuj ponownie albo uruchom telefon na nowo i otwórz Airhop jeszcze raz.",
  "onboarding.identity.steps_list_a11y":
    "Kroki: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "Tworzenie statycznej pary kluczy X25519",
  "onboarding.identity.step.ed25519":
    "Tworzenie pary kluczy podpisujących Ed25519",
  "onboarding.identity.step.keychain":
    "Zapisywanie kluczy w pęku kluczy systemu",
  "onboarding.identity.step.peer_id": "Wyprowadzanie identyfikatora peera",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Twoja nazwa w sieci mesh",
  "onboarding.username.peer_id": "Identyfikator peera",
  "onboarding.username.card_full_a11y":
    "Twoja nazwa w sieci mesh to {username}. Identyfikator peera {peerID}. Algorytm: {algorithm}. Przechowywanie: {storage}. Wymagane konto: {account}.",
  "onboarding.username.explanation":
    "Ta nazwa jest deterministycznie wyprowadzona z twojego klucza publicznego. Jest taka sama na każdym urządzeniu, które widzi twój identyfikator peera.",
  "onboarding.username.cta": "Wejdź do Airhop",
  "onboarding.username.prop.algorithm": "Algorytm",
  "onboarding.username.prop.storage": "Przechowywanie",
  "onboarding.username.prop.storage_value": "Tylko pęk kluczy systemu",
  "onboarding.username.prop.account": "Wymagane konto",
  "onboarding.username.prop.account_value": "Brak",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Przenieś z innego telefonu",
  "onboarding.transfer.preparing": "Przygotowywanie",
  "onboarding.transfer.scan_heading": "Zeskanuj ten kod starym telefonem",
  "onboarding.transfer.step_open": "Otwórz Airhop na starym telefonie",
  "onboarding.transfer.step_go": "Otwórz {tab}, a potem {row}",
  "onboarding.transfer.step_scan": "Skieruj go na ten kod",
  "onboarding.transfer.network_note":
    "Oba telefony muszą być w tej samej sieci Wi-Fi lub na hotspocie. Nic nie przechodzi przez internet.",
  "onboarding.transfer.qr_a11y":
    "Kod przeniesienia. Zeskanuj go w Airhop na starym telefonie.",
  "onboarding.transfer.offline_title": "Połącz się z Wi-Fi",
  "onboarding.transfer.offline_body":
    "Połącz oba telefony z tą samą siecią Wi-Fi albo włącz hotspot na jednym i połącz z nim drugi. Internet nie jest potrzebny.",
  "onboarding.transfer.incoming": "Przenoszenie: {name}",
  "onboarding.transfer.confirm_title": "Sprawdź stary telefon",
  "onboarding.transfer.confirm_body":
    "Stary telefon powinien pokazywać te same słowa. Jeśli pokazuje inne słowa albo żadnych, anuluj.",
  "onboarding.transfer.confirm_cta": "Zgadzają się",
  "onboarding.transfer.waiting_old": "Naciśnij {action} na starym telefonie",
  "onboarding.transfer.receiving": "Odbieranie {percent}%",
  "onboarding.transfer.saving": "Zapisywanie na tym telefonie",
  "onboarding.transfer.releasing": "Kończenie na starym telefonie",
  "onboarding.transfer.keep_open":
    "Nie zamykaj Airhop na żadnym z telefonów, dopóki to się nie skończy.",
  "onboarding.transfer.check_title": "Sprawdź stary telefon",
  "onboarding.transfer.check_body":
    "Wszystko jest już na tym telefonie. Zanim przejdziesz dalej, upewnij się, że stary telefon pokazuje, że został wyczyszczony, albo wybierz na nim Wyczyść ten telefon.",
  "onboarding.transfer.failed_title": "Przenoszenie nie zostało ukończone",
  "onboarding.transfer.failed_cancelled":
    "Przenoszenie anulowano na starym telefonie. Nic tu nie zapisano.",
  "onboarding.transfer.failed_interrupted":
    "Połączenie zostało przerwane. Nic tu nie zapisano.",
  "onboarding.transfer.failed_storage":
    "Ten telefon nie zdołał zapisać odebranych danych, więc nic nie zostało zachowane.",
  "onboarding.transfer.failed_incompatible":
    "Na starym telefonie działa nowsza wersja Airhop. Zaktualizuj ten telefon i spróbuj ponownie.",
  "onboarding.transfer.failed_unavailable":
    "Ten telefon nie może otworzyć połączenia w sieci lokalnej.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Witaj w Airhop!",
  "onboarding.hello.p1":
    "Airhop powstał na bazie aplikacji bitchat jako niezależny projekt poboczny o otwartym kodzie. Nie jest powiązany z projektem bitchat ani przez niego firmowany, ani nie jest imitacją żadnej istniejącej aplikacji czy usługi, to po prostu coś, co lubię budować i dzielić się tym ze społecznością.",
  "onboarding.hello.p2":
    "To pierwsze wydanie na iOS i Androida, więc choć testowałem je ze znajomymi, pewnie natrafisz na kilka błędów. Jeśli tak, albo jeśli masz pomysł na funkcję, chętnie o tym usłyszę. Załóż zgłoszenie na {github} albo napisz do mnie na {email}.",
  "onboarding.hello.p3":
    "Jeśli Airhop ci się przydaje, zostaw gwiazdkę na {github} albo opinię w {store}. To pomaga dotrzeć do większej liczby osób. Dzięki, że próbujesz!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Zanim telefon zapyta",
  "onboarding.primer.lede": "Oto co każde z nich robi, a czego nie.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Znajduje urządzenia w pobliżu i przekazuje wiadomości między nimi. Tak powstaje sieć mesh i działa bez internetu.",
  "onboarding.primer.location.title": "Lokalizacja",
  "onboarding.primer.location.body":
    "Umieszcza cię w kanałach okolicy, od kwartału po region. Airhop nigdy cię nie śledzi, a twoja dokładna lokalizacja nigdy nie opuszcza urządzenia.",
  "onboarding.primer.notifications.title": "Powiadomienia",
  "onboarding.primer.notifications.body":
    "Dostajesz alerty o nowych wiadomościach, nawet gdy aplikacja jest zamknięta. Powiadomienia powstają lokalnie na urządzeniu, bez udziału serwera.",
  "onboarding.primer.footnote":
    "Możesz odmówić. Wiadomości i tak podróżują przez internet, a zdanie możesz zmienić później w Ustawieniach.",
  "onboarding.primer.cta_a11y": "Przejdź do pytań o uprawnienia",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Dostęp do Bluetooth",
  "permission.bluetooth.purpose":
    "znajdować urządzenia w pobliżu przez sieć mesh",
  "permission.location.label": "Dostęp do lokalizacji",
  "permission.location.purpose":
    "docierać do kanałów lokalizacyjnych poza zasięgiem Bluetooth",
  "permission.open_settings": "Otwórz Ustawienia",
  "permission.not_now": "Nie teraz",
  "permission.blocked_title": "{label} jest wyłączony",
  "permission.blocked_body": "Włącz go w Ustawieniach, żeby {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Coś poszło nie tak",
  "error.boundary.body":
    "Airhop natrafił na nieoczekiwany problem i musiał przerwać to, co pokazywał.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Nie można otworzyć twoich kluczy",
  "launch.keys_unreadable_body":
    "Telefon nie odblokował kluczy Airhop. Odblokuj go, a potem spróbuj ponownie.",
  "launch.start_over": "Wyczyść i zacznij od nowa",
  "launch.start_over_confirm_title": "Wyczyścić ten telefon?",
  "launch.start_over_confirm_body":
    "Twoja tożsamość, wiadomości, kontakty i portfel na tym telefonie zostaną zniszczone, a ty zaczniesz od nowa jako ktoś nowy. Nie da się tego cofnąć.",

  // ---- App lock ----
  "lock.title": "Airhop jest zablokowany",
  "lock.body": "Odblokuj go blokadą ekranu telefonu.",
  "lock.unlock": "Odblokuj",
  "lock.auth_prompt": "Potwierdź, że to ty, aby otworzyć Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Kanały domyślne",
  "chat.channels.yours": "Twoje kanały",
  "chat.channels.none": "Jeszcze żadnych kanałów",
  "chat.channels.none_hint":
    "Naciśnij {plus} powyżej, żeby dołączyć do jakiegoś albo utworzyć własny.",
  "chat.channels.none_desc":
    "Jeszcze żadnych kanałów. Użyj przycisku dodawania w nagłówku, żeby dołączyć do jakiegoś albo utworzyć własny.",
  "chat.channels.show_fewer": "Pokaż mniej kanałów domyślnych",
  "chat.channels.show_less": "Pokaż mniej",
  "chat.channels.info": "Informacje o kanale",
  "chat.channels.pin": "Przypnij kanał",
  "chat.channels.unpin": "Odepnij kanał",
  "chat.channels.mute": "Wycisz kanał",
  "chat.channels.unmute": "Wyłącz wyciszenie kanału",
  "chat.channels.leave": "Opuść kanał",
  "chat.channels.leave_confirm": "Opuść",
  "chat.channels.clear_body":
    "Usunąć wszystkie wiadomości w {name}? Nie da się tego cofnąć.",
  "chat.channels.leave_body":
    "Opuścić {name}? Przestaniesz dostawać jego wiadomości, a historia zniknie z tego urządzenia.",
  "chat.channels.more_options": "Więcej opcji dla {name}",
  "chat.channels.teleported_tag": "{level}  ·  teleportacja",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Wyczyść czat",
  "chat.dm.remove_contact": "Usuń kontakt",
  "chat.dm.block": "Zablokuj tego peera",
  "chat.dm.block_confirm": "Zablokuj",
  "chat.dm.delete": "Usuń czat",
  "chat.dm.delete_body":
    "To usuwa rozmowę z twojej listy i kasuje jej wiadomości. Kontakt zostaje, a nowa wiadomość od tej osoby zaczyna świeży czat.",
  "chat.dm.in_range": "w zasięgu",
  "chat.dm.row_hint":
    "Naciśnij dwukrotnie i przytrzymaj, żeby zobaczyć więcej opcji",
  "chat.channels.row_hint":
    "Naciśnij dwukrotnie i przytrzymaj, żeby zobaczyć więcej opcji",
  "chat.draft_preview": "Szkic: {draft}",
  "chat.dm.none": "Brak wiadomości bezpośrednich",
  "chat.dm.none_desc":
    "Przejdź do zakładki Mesh i naciśnij peera, żeby zacząć zaszyfrowaną rozmowę bezpośrednią.",
  "chat.dm.contact_info": "Informacje o kontakcie",
  "chat.group.info": "Informacje o grupie",
  "chat.dm.pin": "Przypnij czat",
  "chat.dm.unpin": "Odepnij czat",
  "chat.pin_limit": "Można przypiąć najwyżej {max} czaty",
  "chat.pin_limit_body": "Odepnij jeden, aby zrobić miejsce.",
  "chat.dm.mute": "Wycisz czat",
  "chat.dm.unmute": "Wyłącz wyciszenie czatu",
  "chat.dm.clear_body":
    "Usunąć wszystkie wiadomości z {name}? Nie da się tego cofnąć.",
  "chat.dm.remove_contact_body":
    "Usunąć {name}? To kasuje rozmowę i zapomina kontakt. Ta osoba nadal może się do ciebie odezwać, pisząc ponownie.",
  "chat.dm.block_body":
    "Zablokować {name}? Nie zobaczysz tej osoby w zakładce Mesh ani nie dostaniesz od niej wiadomości, nawet gdy będzie w pobliżu.",
  "chat.dm.more_options": "Więcej opcji dla {name}",
  "chat.dm.remove_contact_short": "Usuń kontakt",
  "chat.dm.block_short": "Zablokuj kontakt",
  "chat.dm.signing_key_refused":
    "Ktoś przedstawił inny klucz dla {name}, a Airhop go odrzucił. Ten czat zachowuje dotychczasowy klucz.",
  "chat.dm.delete_short": "Usuń czat",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Wyczyść wiadomości",
  "chat.clear_confirm": "Wyczyść",
  "chat.group_badge": "Grupa",
  "chat.more": "Więcej",
  "chat.no_messages": "Jeszcze żadnych wiadomości",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Nikogo w pobliżu",
  "chat.presence.active_none": "Nikt nie jest aktywny",
  "chat.you": "Ty",
  "chat.a11y.channel": "Kanał {name}",
  "chat.a11y.group": "Grupa {name}",
  "chat.a11y.muted": "wyciszony",
  "chat.a11y.pinned": "przypięty",

  // ---- Chats: start something new ----
  "chat.new.title": "Zacznij coś nowego",
  "chat.new.channel": "Utwórz kanał prywatny",
  "chat.new.channel_label": "Kanał prywatny",
  "chat.new.channel_desc":
    "Pokój, do którego dołączy każdy, kto ma link. Utwórz własny albo dołącz linkiem, który dostałeś.",
  "chat.new.group": "Utwórz grupę prywatną",
  "chat.new.group_label": "Grupa prywatna",
  "chat.new.group_desc":
    "Wybierz konkretne osoby. Do 64. Przez Bluetooth, a gdy internet jest włączony, także przez internet.",
  "chat.new.place": "Przejdź do miejsca po geohashu",
  "chat.new.place_label": "Przejdź do miejsca",
  "chat.new.place_desc":
    "Otwórz kanał lokalizacyjny gdziekolwiek po jego geohashu.",
  "chat.new.reach": "Zasięg",
  "chat.new.reach_internet": "Dociera do członków przez Bluetooth i internet.",
  "chat.new.reach_mesh": "Działa w zasięgu Bluetooth, nie przez internet.",
  "chat.new.reach_internet_desc":
    "Dociera do członków także przez internet. Przekaźniki widzą, że kanał jest aktywny, nigdy jego wiadomości ani tego, kto w nim jest.",
  "chat.new.reach_mesh_desc":
    "Zostaje w lokalnej sieci mesh. Najbardziej prywatne, nic nie opuszcza zasięgu Bluetooth.",
  "chat.new.join_link": "Dołącz do kanału prywatnego linkiem z zaproszeniem",
  "chat.new.back_to_chooser": "Wróć do wyboru",
  "chat.new.create_channel": "Utwórz kanał",
  "chat.new.name_required": "Najpierw podaj nazwę kanału",
  "chat.new.name_taken": "Ta nazwa jest już zajęta",
  "chat.new.create": "Utwórz",
  "chat.new.e2ee":
    "Szyfrowanie na całej trasie. Tylko członkowie mogą czytać wiadomości.",
  "chat.new.invite_only":
    "Tylko z zaproszenia. Dołączy każdy, komu udostępnisz link. Przed resztą pozostaje ukryty, nawet przed peerami w pobliżu.",
  "chat.new.name_exists": "Kanał o tej nazwie już istnieje.",
  "chat.new.reach_bluetooth_chip": "Tylko Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + internet",
  "chat.new.have_link": "Dołącz linkiem z zaproszeniem",

  // ---- Chats: join by link ----
  "chat.join.title": "Dołącz linkiem",
  "chat.join.not_airhop": "To nie jest link Airhop.",
  "chat.join.reach_internet": "Dociera do członków przez Bluetooth i internet.",
  "chat.join.reach_mesh": "Zostaje w zasięgu Bluetooth.",
  "chat.join.contact_card":
    "Wizytówka kontaktu. Dodaje tę osobę do twoich kontaktów i otwiera czat.",
  "chat.join.unverified": "Nie udało się zweryfikować tego linku",
  "chat.join.unverified_body":
    "Wizytówka nie zgadza się z własnymi kluczami, więc nie została dodana. Poproś o świeżą.",
  "chat.join.paste": "Wklej ze schowka",
  "chat.join.join": "Dołącz",
  "chat.join.public_channel":
    "Kanał publiczny {name}. Każdy w pobliżu może go czytać.",
  "chat.join.private_channel": "Kanał prywatny {name}. {reach}",
  "chat.join.dm_with": "Rozmowa bezpośrednia z {name}.",
  "chat.join.joined_as": "Dołączono jako {name}",
  "chat.join.name_clash_body":
    "Jesteś już w innym {name}. Nazwy kanałów to tylko etykiety, więc to zaproszenie otworzyło własny kanał, a ten, w którym byłeś, pozostaje nietknięty.",
  "chat.join.paste_hint":
    "Link Airhop zaczyna się od airhop://. Wklej go tutaj albo sprawdź ten, który wpisał naciśnięty link.",
  "chat.join.key_note":
    "Zaproszenie do kanału prywatnego niesie klucz, więc dołączenie jest natychmiastowe i nikt inny o nic nie jest pytany.",
  "chat.join.offline_note":
    "Działa offline. Link jest odczytywany na tym urządzeniu, a kanał sięga tam, gdzie ustawił to jego twórca.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "Nie udało się otworzyć tej komórki. Spróbuj za chwilę.",
  "chat.jump.title": "Przejdź do miejsca",
  "chat.jump.globe": "Wybierz na globusie",
  "chat.jump.globe_note": "Obróć w dowolne miejsce. Działa offline.",
  "chat.jump.saved": "Zapisane miejsca",
  "chat.jump.nearby": "W pobliżu",
  "chat.jump.anywhere":
    "Otwórz publiczny kanał lokalizacyjny gdziekolwiek, nawet w miejscu, w którym cię nie ma.",
  "chat.jump.geohash_note":
    "Podaj jego geohash. Kanał dzielą wszyscy, których lokalizacja wypada w tej komórce.",
  "chat.jump.teleport_note":
    "Pokazujesz się jako teleportowany, nie jako obecny w pobliżu. Dociera to wyłącznie przez internet.",
  "chat.jump.level_cell": "Komórka na poziomie: {level}",
  "chat.jump.already_here": "Już tu jesteś. Idź otwiera twój kanał {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SW",
  "chat.jump.dir.w": "W",
  "chat.jump.dir.nw": "NW",
  "chat.jump.open_n": "Otwórz komórkę na północ",
  "chat.jump.open_ne": "Otwórz komórkę na północny wschód",
  "chat.jump.open_e": "Otwórz komórkę na wschód",
  "chat.jump.open_se": "Otwórz komórkę na południowy wschód",
  "chat.jump.open_s": "Otwórz komórkę na południe",
  "chat.jump.open_sw": "Otwórz komórkę na południowy zachód",
  "chat.jump.open_w": "Otwórz komórkę na zachód",
  "chat.jump.open_nw": "Otwórz komórkę na północny zachód",
  "chat.jump.open_place": "Otwórz {name}",
  "chat.jump.remove_place": "Usuń {name} z zapisanych miejsc",
  "chat.jump.go": "Idź",
  "chat.jump.how":
    "Jak znaleźć geohash: otwórz kanał lokalizacyjny > naciśnij jego nazwę > skopiuj go stamtąd.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Przeciągnij, by obrócić · uszczypnij, by powiększyć · dotknij, by wyśrodkować",
  "chat.globe.zoom_in": "Powiększ, by wybrać komórkę",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Przejdź do {cell}",
  "chat.globe.larger": "Większa komórka",
  "chat.globe.smaller": "Mniejsza komórka",
  "chat.globe.label": "Globus, wyśrodkowany na {cell}",
  "chat.globe.adjust": "Przesuń w górę lub w dół, by zmienić rozmiar komórki",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Nie udało się dotrzeć do każdego członka. Spróbuj ponownie, gdy będą w pobliżu.",
  "chat.group.you_were_added": "Dodano cię do {name}.",
  "chat.timer.you_set_1": "Ustawiono znikające wiadomości na 1 dzień",
  "chat.timer.you_set_7": "Ustawiono znikające wiadomości na 7 dni",
  "chat.timer.you_set_30": "Ustawiono znikające wiadomości na 30 dni",
  "chat.timer.you_off": "Wyłączono znikające wiadomości",
  "chat.timer.you_set_local_1":
    "Ustawiono znikające wiadomości na 1 dzień na tym telefonie",
  "chat.timer.you_set_local_7":
    "Ustawiono znikające wiadomości na 7 dni na tym telefonie",
  "chat.timer.you_set_local_30":
    "Ustawiono znikające wiadomości na 30 dni na tym telefonie",
  "chat.timer.you_off_local": "Wyłączono znikające wiadomości na tym telefonie",
  "chat.timer.peer_set_1": "{name} ustawia znikające wiadomości na 1 dzień",
  "chat.timer.peer_set_7": "{name} ustawia znikające wiadomości na 7 dni",
  "chat.timer.peer_set_30": "{name} ustawia znikające wiadomości na 30 dni",
  "chat.timer.peer_off": "{name} wyłącza znikające wiadomości",
  "chat.timer.sheet_shared":
    "Dla wiadomości wysyłanych od teraz, na obu telefonach. Na telefonie nadawcy czas każdej liczy się od wysłania, a na drugim od pierwszego przeczytania. Zrzutów ekranu nie da się zablokować.",
  "chat.timer.sheet_pending":
    "Ustawiono na tym telefonie. {name} otrzyma licznik przy następnym połączeniu, a potem zacznie on działać na obu telefonach.",
  "chat.timer.sheet_bitchat":
    "Tylko na tym telefonie. Aplikacja {name} nie obsługuje wspólnych liczników.",
  "chat.timer.sheet_local":
    "Na razie tylko na tym telefonie. Jeśli aplikacja {name} obsługuje wspólne liczniki, licznik dotrze do tej osoby przy następnym połączeniu.",
  "chat.group.invited": "Zaproszono cię do {name}.",
  "chat.group.invited_you": "Zaprosił cię do {name}",
  "chat.group.decline": "Odrzuć",
  "chat.group.decline_title": "Odrzucić zaproszenie do {name}?",
  "chat.group.decline_body":
    "{name} nie ma w twoich kontaktach. Zablokuj tę osobę, a nie dostaniesz od niej więcej zaproszeń ani wiadomości.",
  "chat.group.decline_block": "Odrzuć i zablokuj",
  "chat.group.you_were_removed":
    "Usunięto cię z {name}. Nie możesz już tu czytać ani wysyłać wiadomości.",
  "chat.group.removed_you": "Usunął cię z {name}",
  "chat.group.add_failed": "Nie udało się ich dodać",
  "chat.group.add_failed_body":
    "Nic się nie zmieniło. Albo w tej chwili nie da się do nich dotrzeć, albo grupa jest pełna przy 64, albo nie jesteś jej twórcą.",
  "chat.group.remove_failed": "Nie udało się ich usunąć",
  "chat.group.remove_failed_body":
    "Nic się nie zmieniło. Tylko osoba, która utworzyła grupę, może zmieniać jej skład.",
  "chat.group.leave_creator_body":
    "Opuścić {name}? Jesteś twórcą tej grupy, a tylko twórca może dodawać i usuwać członków, więc po twoim odejściu nikt już tego nie zrobi. Historia zniknie z tego urządzenia.",
  "chat.group.e2ee":
    "Szyfrowanie na całej trasie. Tylko członkowie mogą czytać wiadomości.",
  "chat.group.cap":
    "Do 64 osób wybranych przez ciebie. Nie ma linku z zaproszeniem, więc nikt nie wejdzie dzięki przesłaniu go dalej.",
  "chat.group.reach":
    "Członkowie w zasięgu Bluetooth dostają wiadomości bezpośrednio. Pozostali dostają je przez internet, gdy jest włączony, albo gdy wrócą w zasięg.",
  "chat.group.members_label": "Członkowie",
  "chat.group.none_in_range":
    "Nikogo nie ma w zasięgu. Członkowie muszą być w pobliżu, gdy tworzysz grupę.",
  "chat.group.create_title": "Utwórz grupę",
  "chat.group.name_placeholder": "Nazwa grupy",
  "chat.group.create": "Utwórz",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Lokalna sieć mesh · tylko Bluetooth",
  "chat.scope.mesh_desc":
    "Dociera do urządzeń w zasięgu Bluetooth (mniej więcej 10 do 100 metrów). Internet niepotrzebny. Idealne do koordynacji na miejscu.",
  "chat.scope.block": "Kwartał · ~100 m",
  "chat.scope.block_desc":
    "Zasięg na skalę kwartału. Wiadomości idą też przez internet, żeby peerzy tuż poza zasięgiem Bluetooth mogli brać udział.",
  "chat.scope.neighborhood": "Dzielnica · ~1 km",
  "chat.scope.neighborhood_desc":
    "Zasięg na poziomie dzielnicy. Z pomocą przekaźników peerzy z całej okolicy są osiągalni nawet bez bezpośredniego łącza Bluetooth.",
  "chat.scope.city": "Miasto · ~10 km",
  "chat.scope.city_desc":
    "Kanał na całe miasto. Korzysta z geolokalizowanych przekaźników internetowych, żeby dosięgnąć peerów w całej aglomeracji.",
  "chat.scope.province": "Województwo · ~100 km",
  "chat.scope.province_desc":
    "Zasięg wojewódzki. Połączony przez internet, sięga regionalnie na setki kilometrów.",
  "chat.scope.country": "Kraj albo region · ~1000 km",
  "chat.scope.country_desc":
    "Zasięg ogólnokrajowy. Każdy użytkownik Airhop albo bitchat w regionie może dołączyć i czytać wiadomości.",
  "chat.transport.bluetooth": "Tylko Bluetooth",
  "chat.transport.both": "Bluetooth + internet",
  "chat.transport.internet": "Tylko internet",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Polecenie /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Wyślij ciepły uścisk",
  "chat.cmd.slap_hint": "Uderz dużym pstrągiem",
  "chat.cmd.emote_needs_target": "Wskaż kogo, na przykład /{command} @nazwa",
  "chat.status.sending": "Wysyłanie…",
  "chat.status.undo_send": "Cofnij wysyłkę",
  "chat.status.undo": "Cofnij",
  "chat.status.sent": "Wysłane",
  "chat.status.received": "Odebrane",
  "chat.status.failed": "Nieudane",
  "chat.status.canceled": "Anulowane",
  "chat.status.waiting": "Czekanie",
  "chat.status.sending_short": "Wysyłanie",
  "chat.status.receiving": "Odbieranie",
  "chat.thread.not_available": "Niedostępne tutaj",
  "chat.thread.relay_no_media":
    "Węzeł przekaźnikowy przenosi wiadomości, ale nie otwiera załączników ani wiadomości głosowych.",
  "chat.thread.private_channel": "Kanał prywatny",
  "chat.thread.location_channel": "Kanał lokalizacyjny",
  "chat.thread.public_channel": "Kanał publiczny",
  "chat.thread.notices": "Ogłoszenia z tego kanału",
  "chat.thread.invite": "Zaproś kogoś do tego kanału",
  "chat.thread.location_off":
    "Lokalizacja wyłączona · docierasz tylko do osób w pobliżu",
  "chat.thread.not_in_range":
    "Nie ma tej osoby w pobliżu. Dostarczamy przez internet.",
  "chat.thread.not_nearby":
    "Nie ma tej osoby w pobliżu. Dostarczymy, gdy wróci w zasięg albo pojawi się online.",
  "chat.thread.no_keys":
    "Żeby do nich napisać, musisz być w zasięgu Bluetooth albo zeskanować ich kod.",
  "chat.geo.card_received":
    "{name} udostępnił swój kontakt. Udostępnij swój w zamian, żeby dało się rozmawiać dalej, gdy któreś z was się przeniesie.",
  "chat.geo.exchange_complete":
    "Kontakty wymienione. Teraz możecie się nawzajem dosięgnąć skądkolwiek.",
  "chat.geo.keep_person": "Zachowaj tę osobę",
  "chat.geo.keep_person_desc":
    "Udostępnij swój kontakt, żeby dało się rozmawiać dalej, gdy któreś z was się przeniesie. Ta osoba pozna twoją stałą tożsamość.",
  "chat.geo.card_sent": "Udostępniono · czekanie na kontakt tej osoby",
  "chat.thread.left_cell":
    "Opuściłeś tę okolicę, więc nie dosięgną cię tutaj. Wymieńcie kontakty, żeby rozmawiać dalej gdziekolwiek.",
  "chat.thread.no_route":
    "W tej chwili nie da się do nich dotrzeć. Wiadomość wyjdzie, gdy pojawi się trasa.",
  "chat.thread.empty": "Jeszcze żadnych wiadomości",
  "chat.thread.empty_desc": "Zacznij zaszyfrowaną rozmowę.",
  "chat.thread.jump_latest": "Przejdź do najnowszej wiadomości",
  "chat.thread.nostr_key": "Klucz publiczny Nostr",
  "chat.thread.in_range": "W zasięgu",
  "chat.voice.not_recorded": "Notatka głosowa się nie nagrała",
  "chat.thread.message": "Wiadomość",
  "chat.thread.message_placeholder": "Wiadomość…",
  "chat.thread.length_full": "Wiadomość jest pełna",
  "chat.thread.waiting_for": "Czekanie na powrót osoby {name} · {percent}",
  "chat.transfer.progress": "{done} z {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "zostało {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "peer",
  "chat.thread.cancel_transfer": "Anuluj {name}",
  "chat.thread.hide_transfer": "Ukryj postęp",
  "chat.thread.hide_transfer_hint": "Plik i tak dotrze",
  "chat.thread.bridged": "przez most",
  "chat.thread.invite_body":
    "Dołącz do mnie w {channel} na Airhop — prywatne wiadomości w sieci mesh, działające przede wszystkim offline.",
  "chat.thread.view_info": "Pokaż informacje o {name}",
  "chat.board.urgent_one": "Pilne ogłoszenie od {author} · {content}",
  "chat.board.urgent_one_anon": "Pilne ogłoszenie · {content}",
  "chat.thread.say_something": "Powiedz coś w {channel}.",
  "chat.thread.unconfirmed_since": "Brak potwierdzonej dostawy od {date}",
  "chat.thread.no_reach":
    "Brak peerów w pobliżu · nikt tego jeszcze nie dostał",
  "chat.thread.channel_needs_internet":
    "Internet wyłączony · ten kanał dociera tylko do ludzi w zasięgu Bluetooth",
  "chat.thread.cell_needs_internet":
    "Internet wyłączony · do tej komórki da się dotrzeć wyłącznie przez internet",
  "chat.thread.geo_dm_needs_internet":
    "Internet wyłączony · ta rozmowa idzie wyłącznie przez internet",
  "chat.thread.via_gateway":
    "Internet wyłączony · urządzenie w pobliżu wynosi to za ciebie do sieci",
  "chat.thread.group_queued":
    "Nikogo z tej grupy nie ma jeszcze w pobliżu. Dotrze do nich, gdy się pojawią.",
  "chat.thread.no_group_key":
    "Nie jesteś już w tej grupie, więc nie da się tego wysłać",
  "chat.thread.no_reach_offline":
    "Internet wyłączony i brak peerów w pobliżu · nikt tego jeszcze nie dostał",
  "chat.thread.mention": "Wspomnij o {name}",
  "chat.thread.someone_talking": "{hold}. {name} mówi.",
  "chat.thread.attach_note":
    "Filmy i pliki wychodzą tylko w zasięgu Bluetooth. Zdjęcia i notatki głosowe docierają też do kontaktów przez internet, gdy jesteś online.",
  "chat.thread.media_securing":
    "Najpierw trwa zestawianie szyfrowanego połączenia z tą osobą. Spróbuj za chwilę.",
  "chat.thread.media_unsupported":
    "Aplikacja tej osoby nie może odbierać szyfrowanych zdjęć ani notatek głosowych, więc tego nie wysłano.",
  "chat.thread.media_tor":
    "Zdjęcia i notatki głosowe nie mogą iść przez internet, gdy Tor jest włączony.",
  "chat.thread.message_peer": "Napisz do {name}",
  "chat.thread.send": "Wyślij wiadomość",
  "chat.thread.group": "Grupa",
  "chat.bridge.nearby_only":
    "Tylko w pobliżu: trzymaj tę wiadomość z dala od mostu mesh",
  "chat.bridge.nearby_label": "Tylko w pobliżu · zostaje na Bluetooth",
  "chat.bridge.bridging_label":
    "Mostkowanie do okolicznych obszarów · naciśnij, żeby zostawić tylko w pobliżu",
  "chat.screenshot.you_took": "Zrobiłeś zrzut ekranu",
  "chat.screenshot.you_took_private":
    "Zrobiłeś zrzut ekranu · nikomu nie powiedziano",
  "chat.screenshot.peer_took": "Osoba {name} zrobiła zrzut ekranu",
  "chat.screenshot.notified_dm":
    "{name} został poinformowany, że zrobiłeś zrzut ekranu tej rozmowy.",
  "chat.screenshot.notified":
    "Wszyscy w tym kanale zostali poinformowani, że zrobiłeś zrzut ekranu.",
  "chat.screenshot.not_notified":
    "Nikogo nie poinformowano. Ten kanał jest publiczny, więc ogłoszenie zrzutu ekranu odnotowałoby, że tu byłeś.",
  "chat.thread.error": "Błąd",
  "chat.thread.go_back": "Wstecz",
  "chat.bubble.via_bridge": "przez most mesh",
  "chat.bubble.view_profile": "Pokaż profil osoby {name}",
  "chat.bubble.forwarded": "Przesłane dalej",
  "chat.bubble.attachment": "załącznik",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint":
    "Naciśnij dwukrotnie i przytrzymaj, żeby zobaczyć więcej opcji",
  "chat.bubble.more_options": "Więcej opcji",
  "chat.bubble.open_link": "Otwórz {link}",
  "chat.bubble.link_confirm_body":
    "Otworzy się w przeglądarce, poza Airhop. Strona może zobaczyć twój adres IP.",
  "chat.bubble.link_confirm_open": "Otwórz",
  "chat.bubble.status_delivered": "Dostarczono",
  "chat.bubble.status_read": "Przeczytano",
  "chat.bubble.failed_retry":
    "Nie udało się wysłać. Naciśnij, żeby spróbować ponownie.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Informacje o wiadomości",
  "chat.info.delivered_to": "Dostarczono do {name}",
  "chat.info.read_by": "Przeczytane przez {name}",
  "chat.info.group_reach_desc": "Osiągalni teraz, to nie potwierdzenie dostawy",
  "chat.info.group_alone": "Brak innych członków",
  "chat.info.today_at": "Dziś {time}",
  "chat.info.sending": "Wysyłanie…",
  "chat.info.failed": "Nie udało się wysłać",
  "chat.info.courier": "Niesione przez znajomego",
  "chat.info.sent": "Wysłane",
  "chat.info.queued": "Czeka na wysłanie",
  "chat.info.waiting": "Czekanie…",
  "chat.action.info": "Informacje o wiadomości",
  "chat.action.save_photos": "Zapisz w zdjęciach",
  "chat.action.save_copy": "Zapisz kopię",
  "chat.action.forward": "Prześlij dalej",
  "chat.action.select": "Wybierz",
  "chat.select.cancel": "Anuluj wybór",
  "chat.action.reply": "Odpowiedz",
  "chat.action.react": "Zareaguj: {emoji}",
  "chat.reply.replying_to": "Odpowiedź dla {name}",
  "chat.reply.cancel": "Anuluj odpowiedź",
  "chat.reply.a11y": "W odpowiedzi do {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Pokaż cytowaną wiadomość",
  "chat.reaction.chip": "Reakcja {emoji}",
  "chat.preview.reaction": "Dodano reakcję {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Udostępnione z bitchat. Airhop nie może tego otworzyć.",
  "chat.remote_media.tap_load": "Naciśnij, żeby wczytać",
  "chat.remote_media.loading": "Wczytywanie…",
  "chat.remote_media.failed":
    "Nie udało się wczytać. Naciśnij, żeby spróbować ponownie.",
  "chat.remote_media.internet_off": "Internet wyłączony",
  "chat.remote_media.tor_paused": "Wstrzymane, gdy Tor jest włączony",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Aparat",
  "chat.attach.camera_desc": "Zrób zdjęcie albo film",
  "chat.attach.camera_desc_photo": "Zrób zdjęcie",
  "chat.attach.video": "Nagraj wideo",
  "chat.attach.video_desc": "Nagraj krótki klip",
  "chat.attach.library": "Galeria zdjęć",
  "chat.attach.library_desc": "Wybierz z galerii",
  "chat.attach.document": "Dokument",
  "chat.attach.document_desc": "Wyślij dowolny plik albo PDF",
  "chat.attach.voice": "Notatka głosowa",
  "chat.attach.voice_desc": "Nagraj i wyślij notatkę głosową",
  "chat.attach.ecash": "Wyślij ecash",
  "chat.attach.ecash_desc": "Wyślij saty Cashu ze swojego portfela",
  "chat.attach.location": "Lokalizacja",
  "chat.attach.location_desc": "Wyślij, gdzie teraz jesteś",
  "chat.attach.live": "Transmisja na żywo",
  "chat.attach.live_desc": "Transmituj kamerę do osób w pobliżu",
  "chat.attach.title": "Załącz",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Udostępniono lokalizację",
  "chat.location.received_summary": "Udostępnił swoją lokalizację",
  "chat.location.title": "Lokalizacja",
  "chat.location.away": "{distance} na {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Otwórz w Mapach",
  "chat.location.no_forward": "Lokalizacje nie są przesyłane dalej",
  "chat.location.no_forward_body":
    "Lokalizacja idzie do jednej osoby. Udostępnij swoją, jeśli chcesz, żeby miał ją ktoś inny.",
  "chat.location.no_fix":
    "Zezwól na lokalizację, żeby zobaczyć, jak daleko to jest",
  "chat.location.send_title": "Wyślij swoją lokalizację",
  "chat.location.send_body":
    "{name} zobaczy jeden punkt: gdzie jesteś teraz. Nie będzie się dalej odświeżać.",
  "chat.location.send": "Wyślij lokalizację",
  "chat.location.finding": "Ustalanie twojej lokalizacji…",
  "chat.location.no_location": "Nie udało się pobrać twojej lokalizacji",
  "chat.location.no_location_body":
    "Zezwól na dostęp do lokalizacji i upewnij się, że usługi lokalizacji są włączone, a potem spróbuj ponownie.",
  "chat.location.not_delivered": "Nie udało się wysłać twojej lokalizacji",
  "chat.location.not_delivered_body":
    "Lokalizację warto wysyłać, tylko dopóki jest aktualna, więc nie czeka w kolejce na później. Spróbuj ponownie, gdy da się dotrzeć do {name}.",
  "chat.location.direction.n": "północ",
  "chat.location.direction.ne": "północny wschód",
  "chat.location.direction.e": "wschód",
  "chat.location.direction.se": "południowy wschód",
  "chat.location.direction.s": "południe",
  "chat.location.direction.sw": "południowy zachód",
  "chat.location.direction.w": "zachód",
  "chat.location.direction.nw": "północny zachód",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Zadzwoniono",
  "chat.ring.received_summary": "Zadzwonił do ciebie",
  "chat.ring.alert.title": "{sender} dzwoni do ciebie",
  "chat.ring.alert.body": "Sprawdź swoje wiadomości",
  "chat.ring.alert.open": "Otwórz",
  "chat.ring.alert.snooze": "Odłóż na 1 godzinę",
  "chat.ring.sent_snoozed": "Zadzwoniono · odłożone",
  "chat.ring.sent_too_soon": "Zadzwoniono · za wcześnie",
  "chat.ring.sent_not_allowed": "Zadzwoniono · niedozwolone",
  "chat.attach.send_anyway": "Wyślij mimo to",
  "chat.attach.bitchat_too_big": "To może nie dotrzeć",
  "chat.attach.bitchat_too_big_body":
    "{name} używa aplikacji bitchat, która poddaje się w połowie przy dużym pliku. Poniżej mniej więcej 350 KiB jest niezawodnie. Wysyłka do kontaktu z Airhop nie ma takiego limitu.",
  "chat.attach.bitchat_unopenable": "Mogą tego nie otworzyć",
  "chat.attach.bitchat_unopenable_body":
    "{name} używa aplikacji bitchat, która pokazuje zdjęcia i notatki głosowe, ale wszystko inne wypisuje jako plik, którego nie umie otworzyć. Dotrze, tylko mogą nie dać rady tego obejrzeć.",
  "chat.attach.file": "Załącz plik",
  "chat.attach.unavailable": "Załączniki są tutaj niedostępne",
  "chat.attach.not_sent": "Załącznik niewysłany",
  "chat.attach.empty_file": "Ten plik jest pusty, więc nie ma czego wysłać.",
  "chat.attach.read_failed":
    "Coś poszło nie tak przy odczycie tego pliku. Spróbuj innego.",
  "chat.attach.caption": "Dodaj podpis…",
  "chat.attach.send": "Wyślij załącznik",
  "chat.attach.generic": "Załącznik",
  "chat.video_prep.preparing": "Przygotowywanie wideo",
  "chat.video_prep.retrying": "Dalsze zmniejszanie",
  "chat.video_prep.waiting": "Wideo czeka na przygotowanie",
  "chat.video_prep.cancel": "Przerwij przygotowywanie tego wideo",
  "chat.video_prep.too_large":
    "Nie udało się zmniejszyć tego wideo na tyle, by je wysłać.",
  "chat.video_prep.unreadable":
    "Nie udało się otworzyć tego wideo. Spróbuj innego.",
  "chat.video_prep.failed":
    "Coś poszło nie tak przy przygotowywaniu tego wideo. Spróbuj ponownie.",
  "chat.video_prep.interrupted":
    "Opuszczono Airhop, zanim wideo było gotowe. Spróbuj wysłać je ponownie.",
  "chat.trim.play": "Odtwórz podgląd",
  "chat.trim.pause": "Wstrzymaj podgląd",
  "chat.trim.start": "Początek klipu",
  "chat.trim.end": "Koniec klipu",
  "chat.media.view_full": "Pokaż zdjęcie na pełnym ekranie",
  "chat.media.gone_photo": "Zdjęcia nie ma na tym urządzeniu",
  "chat.media.gone_video": "Filmu nie ma na tym urządzeniu",
  "chat.media.gone_voice": "Notatki głosowej nie ma na tym urządzeniu",
  "chat.media.gone_file": "Pliku nie ma na tym urządzeniu",
  "chat.media.gone_note":
    "Usunięte z tego telefonu albo nieprzeniesione ze starego",
  "chat.media.ask_resend": "Poproś ponownie",
  "chat.media.resend_draft": "Możesz wysłać {kind} jeszcze raz?",
  "chat.media.kind_photo": "tamto zdjęcie",
  "chat.media.kind_video": "tamten film",
  "chat.media.kind_voice": "tamtą notatkę głosową",
  "chat.media.kind_file": "tamten plik",
  "chat.media.pause_voice": "Wstrzymaj notatkę głosową",
  "chat.media.play_voice": "Odtwórz notatkę głosową",
  "chat.media.pause_video": "Wstrzymaj wideo",
  "chat.media.play_video": "Odtwórz wideo",
  "chat.media.voice_back": "5 sekund do tyłu",
  "chat.media.voice_forward": "5 sekund do przodu",
  "chat.media.image": "Obraz",
  "chat.media.tap_load_photo": "Naciśnij, żeby wczytać zdjęcie",
  "chat.media.tap_load_voice": "Naciśnij, żeby wczytać notatkę głosową",
  "chat.media.open_document": "Otwórz {name}",
  "chat.media.document": "dokument",
  "chat.media.tap_load_video": "Naciśnij, żeby wczytać film",
  "chat.media.video": "Wideo",
  "chat.media.photo": "Zdjęcie",
  "chat.media.close_photo": "Zamknij zdjęcie",
  "chat.media.save_photo": "Zapisz zdjęcie w swoich zdjęciach",
  "chat.media.share_photo": "Udostępnij zdjęcie",
  "chat.media.saved_videos": "Zapisano w twoich filmach",
  "chat.media.saved_photos": "Zapisano w twoich zdjęciach",
  "chat.media.not_saved": "Niezapisane",
  "chat.media.cant_open": "Nie da się otworzyć pliku",
  "chat.media.no_app":
    "To urządzenie nie ma aplikacji, która otworzy albo udostępni ten plik.",
  "chat.media.open_failed":
    "Nie udało się otworzyć pliku. Mógł zostać usunięty z pamięci podręcznej.",
  "media.blocked.nostr_only":
    "Znasz tę osobę tylko przez przekaźnik. Dostępny jest wyłącznie tekst. Zdjęcia, pliki i notatki głosowe wymagają Bluetooth.",
  "media.blocked.private_channel":
    "Rozgłaszany załącznik jest podpisany, ale nieszyfrowany, więc wysłanie go na kanał prywatny wystawiłoby go otwarcie, podczas gdy tekst tutaj pozostaje zaszyfrowany.",
  "media.blocked.private_group":
    "Rozgłaszany załącznik jest podpisany, ale nieszyfrowany, więc wysłanie go do grupy prywatnej wystawiłoby go otwarcie, podczas gdy tekst tutaj pozostaje zaszyfrowany.",
  "media.blocked.group_voice":
    "Głos na żywo dociera do członków grupy w zasięgu Bluetooth. Teraz nikt z tej grupy nie jest w zasięgu. Notatka głosowa do grupy wymaga internetu.",
  "media.blocked.group_voice_tor":
    "Głos na żywo dociera do członków grupy w zasięgu Bluetooth. Teraz nikt z tej grupy nie jest w zasięgu. Notatka głosowa nie może iść przez internet, gdy Tor jest włączony.",
  "media.blocked.group_voice_off":
    "Mówienie w grupie korzysta z głosu na żywo, który jest wyłączony. Włącz go w Ustawieniach, aby dotrzeć do członków w zasięgu Bluetooth.",
  "media.blocked.location_channel":
    "Kanał lokalizacyjny dociera przez internet, a zdjęcia, pliki i notatki głosowe idą przez Bluetooth, więc nigdy by nie dotarły.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Notatki głosowe są tutaj niedostępne",
  "chat.voice.hold_live": "Przytrzymaj, żeby mówić na żywo",
  "chat.voice.hold_record": "Przytrzymaj, żeby nagrać notatkę głosową",
  "chat.voice.cancel_recording": "Anuluj nagrywanie",
  "chat.voice.slide_cancel": "Przesuń, żeby anulować",
  "chat.voice.release_cancel": "Puść, żeby anulować",
  "chat.voice.a11y_toggle":
    "Naciśnij dwukrotnie, żeby zacząć albo przestać mówić.",
  "chat.voice.limit_reached": "Osiągnięto limit dwóch minut, puść, żeby wysłać",
  "chat.voice.limit_sent": "Osiągnięto limit dwóch minut, notatka wysłana",
  "chat.voice.stop_send": "Zatrzymaj nagrywanie i wyślij",
  "chat.video_note.hold": "Przytrzymaj, aby nagrać notatkę wideo",
  "chat.video_note.a11y_toggle":
    "Stuknij dwukrotnie, aby rozpocząć lub zatrzymać nagrywanie.",
  "chat.video_note.not_recorded": "Notatka wideo się nie nagrała",
  "chat.video_note.limit_sent": "Czas minął, notatka wideo wysłana",
  "chat.video_note.a11y":
    "Notatka wideo, stuknij dwukrotnie, aby włączyć dźwięk",
  "chat.video_note.sound_on": "Włącz dźwięk",
  "chat.video_note.sound_off": "Wyłącz dźwięk",
  "chat.live_video.preview": "Wideo na żywo",
  "chat.live_video.badge": "Na żywo",
  "chat.live_video.reconnecting": "Ponowne łączenie…",
  "chat.live_video.a11y":
    "{name} nadaje na żywo. Stuknij dwukrotnie, żeby oglądać.",
  "chat.live_video.live_from": "{name} nadaje na żywo",
  "chat.live_video.sound": "Dźwięk",
  "chat.live_video.ended": "Transmisja zakończona",
  "chat.live_video.title": "Wideo na żywo",
  "chat.live_video.go_live": "Zacznij nadawać",
  "chat.live_video.end": "Zakończ",
  "chat.live_video.ending": "Kończenie…",
  "chat.live_video.end_title": "Zakończyć wideo na żywo?",
  "chat.live_video.end_body":
    "Zakończenie zostawia nagranie w tym czacie. Odrzucenie prosi wszystkich oglądających o jego usunięcie.",
  "chat.live_video.discard": "Odrzuć",
  "chat.live_video.keep": "Nadawaj dalej",
  "chat.live_video.audience_room": "Każdy w zasięgu Bluetooth może oglądać.",
  "chat.live_video.audience_dm": "Tylko {name} może oglądać.",
  "chat.live_video.nobody": "Teraz nikt w zasięgu nie może oglądać.",
  "chat.live_video.quality_low": "Niska",
  "chat.live_video.quality_medium": "Średnia",
  "chat.live_video.quality_high": "Wysoka",
  "chat.live_video.quality_low_hint":
    "Dociera przez Bluetooth do osób kilka przeskoków dalej",
  "chat.live_video.quality_medium_hint":
    "Ostrzejsza, dla widzów przez Wi-Fi Aware lub w tej samej sieci Wi-Fi",
  "chat.live_video.quality_high_hint":
    "Najostrzejsza, dla widzów przez Wi-Fi Aware lub w tej samej sieci Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Wymaga Wi-Fi w pobliżu",
  "chat.live_video.quality_bluetooth_note":
    "Średnia i Wysoka wymagają Wi-Fi w pobliżu",
  "chat.live_video.signal_good": "Nadąża",
  "chat.live_video.signal_weak": "Zostaje w tyle",
  "chat.live_video.signal_poor":
    "Za wolno na wideo, wysyłany jest tylko dźwięk",
  "chat.live_video.mic": "Mikrofon",
  "chat.live_video.no_sound": "Bez dźwięku",
  "chat.live_video.flip": "Przełącz kamerę",
  "chat.live_video.camera_lost":
    "Kamera się zatrzymała, więc transmisja się zakończyła",
  "chat.live_video.failed": "Nie udało się zacząć transmisji",
  "chat.live_video.kept_here":
    "Za długie, żeby wysłać jako plik. Każdy, kto oglądał, zachowuje własną kopię.",
  "chat.voice.lift_lock": "Przesuń w górę, żeby nagrywać bez trzymania",
  "chat.voice.live_speaking": "{name} mówi",
  "chat.voice.live_ended": "Zakończono",
  "chat.voice.live_stopped": "Głos na żywo zakończony",
  "voice.unavailable": "Głos na żywo niedostępny",
  "voice.recording_stopped": "Nagrywanie zatrzymane",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Dostęp do aparatu",
  "chat.perm.camera_purpose": "zrobić zdjęcie do wysłania",
  "chat.perm.photo_label": "Dostęp do zdjęć",
  "chat.perm.photo_purpose": "wybrać zdjęcie albo film do wysłania",
  "chat.perm.photo_save_purpose": "zapisać to w twoich zdjęciach",
  "chat.perm.mic_label": "Dostęp do mikrofonu",
  "chat.perm.mic_live_purpose": "rozmawiać z ludźmi w pobliżu",
  "chat.perm.mic_note_purpose": "nagrać notatkę głosową",
  "chat.perm.video_note_purpose": "nagrać notatkę wideo",
  "chat.perm.live_video_purpose": "nadawać na żywo",
  "chat.perm.recording_stopped": "Nagrywanie zatrzymane",
  "chat.perm.record_failed":
    "Nie udało się rozpocząć nagrywania. Sprawdź uprawnienia do mikrofonu.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Odebrane",
  "chat.ecash.reclaimed": "Odzyskane",
  "chat.ecash.locked": "Zablokowane dla kogoś innego",
  "chat.ecash.claiming": "Odbieranie…",
  "chat.ecash.claim": "Odbierz",
  "chat.ecash.claim_amount": "Odbierz {amount} {unit}",
  "chat.ecash.already_claimed": "Już odebrane",
  "chat.ecash.already_claimed_body":
    "Wszystko z tego tokena już jest w twoim portfelu, więc nic nie przybyło.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc":
    "Przekazane sieci mesh z dostawą w miarę możliwości",
  "chat.info.queued_desc":
    "Trzymane na tym telefonie, dopóki nie pojawi się do nich trasa",
  "chat.info.reclaimed": "Odzyskane",
  "chat.info.reclaimed_desc":
    "Wziąłeś tę płatność z powrotem do portfela, więc nie zostanie dostarczona",
  "chat.info.about": "O tym",
  "chat.info.group_desc":
    "Grupa prywatna. Czytać mogą ją tylko jej członkowie, przez Bluetooth lub internet.",
  "chat.info.teleported_desc":
    "Publiczny kanał lokalizacyjny dla tej komórki geohash. Dzielą go przez internet wszyscy w tej komórce, na Airhop albo bitchat. Jesteś teleportowany, nie ma cię tu fizycznie.",
  "chat.info.custom_desc":
    "Kanał własny. Dołączy każdy, kto zna nazwę, z dowolnego urządzenia z Airhop albo bitchat.",
  "chat.info.private_e2ee": "Prywatny · szyfrowany na całej trasie",
  "chat.info.public_plain": "Publiczny · nieszyfrowany",
  "chat.info.teleport_privacy":
    "Miejsce, do którego się teleportowałeś. Dociera przez internet do wszystkich w tej komórce i do nikogo w zasięgu Bluetooth.",
  "chat.info.location_off_privacy":
    "Lokalizacja jest wyłączona, więc ten kanał dociera do urządzeń w pobliżu wyłącznie przez Bluetooth. Włącz lokalizację, żeby sięgnąć jego komórki obszaru przez internet.",
  "chat.info.invite_privacy":
    "Czytać mogą go tylko ludzie zaproszeni przez ciebie linkiem. Przed resztą pozostaje ukryty, nawet przed peerami w pobliżu.",
  "chat.info.public_privacy":
    "Każdy, kto dołączy, może przeczytać każdą wiadomość. Do prywatnej rozmowy użyj wiadomości bezpośredniej; te są szyfrowane na całej trasie.",
  "chat.info.remove_member": "Usuń członka",
  "chat.info.remove_member_body":
    "Usunąć {name} z grupy? Klucz grupy zostanie wymieniony, więc ta osoba nie przeczyta już nowych wiadomości.",
  "chat.info.message_member": "Napisz do {name}",
  "chat.info.remove_member_a11y": "Usuń {name}",
  "chat.info.no_addable":
    "Brak osiągalnych peerów do dodania. Członkowie muszą być w pobliżu.",
  "chat.info.teleported_tag": "{level}  ·  teleportacja",
  "chat.info.active": "Aktywni",
  "chat.info.members": "Członkowie",
  "chat.info.bookmark": "Zapisz to miejsce",
  "chat.info.remove_bookmark": "Usuń z zapisanych miejsc",
  "chat.info.default_notice":
    "Kanałów domyślnych nie da się opuścić. Należą do protokołu sieci mesh aplikacji Airhop.",
  "chat.info.custom_channel": "Kanał własny",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Kopiuj geohash",
  "chat.info.relays": "Przekaźniki",
  "chat.info.show_relays": "Pokaż przekaźniki niosące ten kanał",
  "chat.info.relay_custom": "własny",
  "chat.info.relays_none":
    "Żadnych. Ta komórka jest w tej chwili tylko na Bluetooth.",
  "chat.info.search_members": "Szukaj członków",
  "chat.info.search_members_placeholder": "Szukaj członków…",
  "chat.info.teleported": "Teleportowany",
  "chat.info.creator": "Twórca",
  "chat.info.no_matches": "Brak wyników",
  "chat.info.no_one_here": "Jeszcze nikogo tu nie ma",
  "chat.info.add_members": "Dodaj członków",
  "chat.info.add_selected": "Dodaj wybranych członków",
  "chat.info.add": "Dodaj",
  "chat.info.leave_group": "Opuść grupę",
  "chat.info.leave_channel": "Opuść kanał",
  "chat.info.leave": "Opuść",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Rozmawiacie od {date}",
  "chat.contact.verified_since": "Zweryfikowany od {date}",
  "chat.contact.anonymous": "Anonimowy",
  "chat.contact.anonymous_desc":
    "Pseudonim z geohasha bez trwałej tożsamości do zweryfikowania",
  "chat.contact.verified": "Zweryfikowany",
  "chat.contact.verified_desc": "Zeskanowałeś ich kod QR",
  "chat.contact.verified_desc_compared": "Porównaliście kody",
  "chat.contact.not_verified": "Niezweryfikowany",
  "chat.contact.not_verified_desc":
    "Zeskanuj ich kod albo porównajcie jakiś przez telefon, żeby potwierdzić, że to naprawdę oni",
  "chat.contact.e2ee": "Szyfrowane na całej trasie",
  "chat.contact.e2ee_nostr":
    "Opakowane wedle NIP-17, więc przekaźniki tego nie odczytają",
  "chat.contact.e2ee_mesh":
    "Noise XX, plus Double Ratchet między urządzeniami z Airhop",
  "chat.contact.copy_nostr": "Kopiuj klucz publiczny Nostr",
  "chat.contact.nostr_key": "Klucz publiczny Nostr",
  "chat.contact.cell_key_note":
    "Ten klucz należy do okolicy, w której się spotkaliście. Zmienia się, gdy któreś z was się przeniesie, i rozmowa kończy się razem z nim. Wymieńcie kontakty, żeby rozmawiać dalej gdziekolwiek.",
  "chat.contact.peer_name": "Nazwa peera",
  "chat.contact.peer_id": "Identyfikator peera",
  "chat.contact.rename": "Zmień nazwę",
  "chat.contact.rename_needs_contact":
    "Możesz zmieniać nazwy osobom, których klucze masz. Najpierw wymieńcie kontakty, a wtedy stanie się to nazwą, którą widzisz tylko ty.",
  "chat.contact.rename_needs_keys":
    "Brak jeszcze kluczy do tego kontaktu. Napisz do nich albo zeskanuj ich kod, a wtedy nadasz im nazwę, którą widzisz tylko ty.",
  "chat.contact.renamed_by_you": "Twoja nazwa dla tej osoby",
  "chat.contact.copy_peer_id": "Kopiuj identyfikator peera",
  "chat.contact.verify": "Zweryfikuj kontakt",
  "chat.contact.allow_ring": "Zezwól na alerty dzwonienia",
  "chat.contact.allow_ring_desc":
    "Pozwól im sprawić, by twój telefon zadzwonił, aby zwrócić twoją uwagę, nawet jeśli ta rozmowa jest wyciszona. Tryb cichy i Nie przeszkadzać nadal obowiązują.",
  "chat.contact.allow_ring_needs_keys":
    "Brak jeszcze kluczy do tego kontaktu. Napisz do nich albo zeskanuj ich kod, aby pozwolić im do ciebie dzwonić.",
  "chat.contact.allow_ring_master_off":
    "Nikt nie może sprawić, by twój telefon zadzwonił, dopóki nie włączysz {setting} w Ustawieniach.",
  "chat.contact.ring_action": "Zadzwoń",
  "chat.contact.ringing": "Dzwoni…",
  "chat.contact.ring_hint_nearby":
    "Dzwonienie działa tylko wtedy, gdy są w pobliżu",
  "chat.contact.ring_hint_not_allowed": "Nie pozwolili ci do siebie dzwonić",
  "chat.contact.ring_hint_snoozed": "Na razie odłożyli dzwonienie",
  "chat.contact.ring_hint_too_soon": "Dzwoniono do nich przed chwilą",
  "chat.contact.ring_hint_again_in": "Zadzwoń ponownie za {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Ogłoszenia",
  "chat.notices.post_area": "Wywieś ogłoszenie w tej okolicy",
  "chat.notices.post_mesh": "Wywieś ogłoszenie w sieci mesh",
  "chat.notices.mark_urgent": "Oznacz jako pilne",
  "chat.notices.post": "Wywieś ogłoszenie",
  "chat.notices.post_short": "Wywieś",
  "chat.notices.delete": "Usuń ogłoszenie",
  "chat.notices.delete_title": "Usunąć to ogłoszenie?",
  "chat.notices.delete_body":
    "Każdy, kto je ma, zostanie poproszony o jego usunięcie. Tego nie da się cofnąć.",
  "chat.notices.permanent": "Bezterminowo",
  "chat.notices.fades_soon": "wkrótce zniknie",
  "chat.notices.1_hour": "1 godzina",
  "chat.notices.6_hours": "6 godzin",
  "chat.notices.24_hours": "24 godziny",
  "chat.notices.7_days": "7 dni",
  "chat.notices.fading": "znika",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Mesh",
  "chat.notices.urgent_short": "Pilne",
  "chat.notices.permanent_warning":
    "Nigdy nie znika. Publiczne i przypisane do tej okolicy, a ty nie możesz tego cofnąć.",
  "chat.notices.none":
    "Jeszcze żadnych ogłoszeń. Wywieś jedno, żeby zostało tu dla innych.",

  // ---- Chats: search results ----
  "chat.search.photos": "Zdjęcia",
  "chat.search.videos": "Filmy",
  "chat.search.audio": "Dźwięk",
  "chat.search.documents": "Dokumenty",
  "chat.search.links": "Linki",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filtruj: {filter}",
  "chat.search.no_photos": "Nie ma jeszcze zdjęć",
  "chat.search.no_videos": "Nie ma jeszcze filmów",
  "chat.search.no_audio": "Nie ma jeszcze nagrań audio",
  "chat.search.no_documents": "Nie ma jeszcze dokumentów",
  "chat.search.no_links": "Nie ma jeszcze linków",
  "chat.search.no_ecash": "Nie ma jeszcze ecash",
  "chat.search.no_photos_matching": "Brak zdjęć dla „{query}”",
  "chat.search.no_videos_matching": "Brak filmów dla „{query}”",
  "chat.search.no_audio_matching": "Brak nagrań audio dla „{query}”",
  "chat.search.no_documents_matching": "Brak dokumentów dla „{query}”",
  "chat.search.no_links_matching": "Brak linków dla „{query}”",
  "chat.search.no_ecash_matching": "Brak ecash dla „{query}”",
  "chat.search.result_a11y": "{chat}, {kind} od {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} od ciebie",
  "chat.search.section_chats": "Czaty",
  "chat.search.section_messages": "Wiadomości",
  "chat.search.section_notices": "Ogłoszenia",
  "chat.search.hint":
    "Szukaj w wiadomościach i czatach albo wybierz filtr powyżej.",
  "chat.search.no_results": "Brak wyników dla „{query}”",
  "chat.search.open_chat": "Otwórz {name}",
  "chat.search.message_a11y": "{chat}, wiadomość od {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, twoja wiadomość: {snippet}",
  "chat.search.notice_a11y": "Ogłoszenie w {chat} od {author}: {snippet}",
  "chat.search.urgent": "Pilne ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Oznacz wszystkie jako przeczytane",
  "chat.notif.clear_list": "Wyczyść listę",
  "chat.notif.title": "Powiadomienia",
  "chat.notif.clear_short": "Wyczyść",
  "chat.notif.close": "Zamknij powiadomienia",
  "chat.notif.none": "Jeszcze żadnych powiadomień",
  "chat.notif.none_desc":
    "Wiadomości, wzmianki i ogłoszenia z twoich kanałów i czatów pojawiają się tutaj.",
  "chat.notif.new": "Nowe",
  "chat.notif.notice_in": "ogłoszenie w {channel}",
  "chat.notif.in_room": "w {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Prześlij dalej do…",
  "chat.forward.to": "Prześlij dalej do {name}",
  "chat.forward.cant_send_here": "Nie da się tu przesłać dalej",
  "chat.forward.cant_send_to": "Nie da się przesłać dalej do {name}",
  "chat.forward.too_long_for_dm":
    "Za długa na wiadomość bezpośrednią. Przekaż ją zamiast tego na kanał lub do grupy.",
  "chat.forward.too_long_for_public":
    "Za długie na pokój publiczny, gdzie zostałoby ukryte jako spam. Przekaż to zamiast tego do grupy.",
  "chat.forward.channels": "Kanały",
  "chat.forward.groups": "Grupy",
  "chat.forward.locations": "Lokalizacje",
  "chat.forward.dms": "Wiadomości bezpośrednie",
  "chat.forward.none": "Jeszcze żadnych innych czatów",
  "chat.forward.app_row": "Nie przesłano dalej",
  "chat.forward.app_row_body":
    "Ten wiersz pochodzi od Airhop, a nie od osoby, więc nie ma czego przesyłać dalej.",
  "chat.forward.has_ecash":
    "To zawiera ecash, a pieniądze zatrzyma ten, kto odbierze go pierwszy, więc nie jest przesyłane dalej.",
  "chat.forward.public_title": "Przesłać dalej do {name}?",
  "chat.forward.public_mesh_body":
    "Każdy w pobliżu może to tam przeczytać i nie da się tego cofnąć.",
  "chat.forward.public_geo_body":
    "Każdy w tej okolicy może to tam przeczytać, również przez publiczne przekaźniki internetowe, i nie da się tego cofnąć.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Uruchamianie sieci mesh…",
  "mesh.banner.no_bluetooth":
    "Brak Bluetooth na tym urządzeniu · tylko internet",
  "mesh.banner.bluetooth_off": "Bluetooth wyłączony · sieć mesh niedostępna",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth wyłączony · sieć mesh działa przez Wi-Fi",
  "mesh.banner.permission_needed": "Potrzebne uprawnienie do Bluetooth",
  "mesh.banner.blocked":
    "Bluetooth zablokowany · zezwól na niego w Ustawieniach",
  "mesh.banner.advertising_unsupported":
    "Ten telefon widzi innych, ale sam nie da się wykryć",
  "mesh.banner.paused": "Sieć mesh wstrzymana · jesteś niedostępny",
  "mesh.banner.location_off":
    "Lokalizacja wyłączona · kanały lokalizacyjne tylko w pobliżu",
  "mesh.banner.battery_saver": "Oszczędzanie baterii · rzadsze skanowanie",
  "mesh.banner.wipe_incomplete":
    "Czyszczenie niedokończone · część danych może zostać, ponowna próba po otwarciu",
  "mesh.banner.identity_elsewhere":
    "Twoja tożsamość jest też na innym telefonie · wyczyść ten, którego nie używasz",
  "mesh.banner.wifi_off": "Wi-Fi wyłączone · duże pliki idą wolniej",
  "mesh.banner.clock_skew":
    "Zegar tego telefonu jest przestawiony · ustaw datę i godzinę na automatyczne",
  "mesh.banner.internet_off": "Internet wyłączony · tylko Bluetooth",
  "mesh.banner.relaying": "Brak peerów w pobliżu · przekazywanie przez Nostr",
  "mesh.banner.tor": "Tor włączony · ruch internetowy przekierowany",
  "mesh.banner.tor_starting": "Uruchamianie Tor · łączenie",
  "mesh.banner.tor_blocked":
    "Tor nie mógł się połączyć · sieć mesh nadal działa",
  "mesh.banner.gateway":
    "Brama internetowa włączona · przekazywanie dla peerów w pobliżu",
  "mesh.banner.bridge": "Most mesh włączony · czat publiczny połączony",
  "mesh.banner.background_limits": "{brand} może wstrzymać sieć mesh w tle",
  "mesh.banner.action.turn_on": "Włącz",
  "mesh.banner.action.allow": "Zezwól",
  "mesh.banner.action.resume": "Wznów",
  "mesh.banner.action.fix": "Napraw",
  "mesh.banner.hint.resume": "Ponownie uruchamia sieć mesh",
  "mesh.banner.hint.enable_bluetooth": "Prosi Androida o włączenie Bluetooth",
  "mesh.banner.hint.app_settings":
    "Otwiera uprawnienia aplikacji Airhop w ustawieniach systemu",
  "mesh.banner.hint.battery_settings":
    "Otwiera ustawienia aktywności w tle tego telefonu",
  "mesh.banner.hint.tor_settings": "Otwiera ustawienia Tor w Airhop",
  "mesh.banner.hint.enable_location":
    "Prosi o dostęp do lokalizacji albo wyjaśnia, jak zezwolić na niego w Ustawieniach",
  "mesh.banner.dismiss": "Odrzuć: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Ukrywa tę informację na dobre",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Szukanie peerów w pobliżu…",
  "mesh.radar.starting": "Uruchamianie sieci mesh…",
  "mesh.radar.no_bluetooth": "Brak Bluetooth na tym urządzeniu",
  "mesh.radar.bluetooth_off": "Bluetooth wyłączony · brak skanowania",
  "mesh.radar.permission_needed": "Potrzebne uprawnienie do Bluetooth",
  "mesh.radar.blocked": "Bluetooth zablokowany",
  "mesh.radar.hint_rings":
    "Pierścienie pokazują siłę sygnału BLE, nie odległość",
  "mesh.radar.hint_checking": "Sprawdzanie Bluetooth i uprawnień",
  "mesh.radar.hint_internet": "Wiadomości i tak podróżują przez internet",
  "mesh.radar.hint_turn_on": "Włącz Bluetooth, żeby znaleźć peerów",
  "mesh.radar.hint_allow": "Zezwól na Bluetooth, żeby znaleźć peerów",
  "mesh.radar.hint_allow_settings":
    "Zezwól na Bluetooth w Ustawieniach, żeby znaleźć peerów",
  "mesh.radar.signal_strong": "Silny",
  "mesh.radar.signal_medium": "Średni",
  "mesh.radar.signal_weak": "Słaby",
  "mesh.radar.you_center": "Ty, w środku sieci mesh",
  "mesh.radar.sonar_hint":
    "Odtwarza omiatanie sonaru. Skanowanie i tak trwa bez przerwy.",
  "mesh.radar.paused": "Sieć mesh wstrzymana · jesteś niedostępny",
  "mesh.radar.ring_hint":
    "Położenie na pierścieniu odzwierciedla siłę sygnału, nie odległość",
  "mesh.radar.set_online":
    "Ustaw status na Dostępny w zakładce Ty, żeby znaleźć peerów",
  "mesh.radar.peer_in_range": "{name}, w zasięgu",
  "mesh.radar.peer_recent": "{name}, widziano niedawno",
  "mesh.radar.relay_in_range": "{name}, węzeł przekaźnikowy, w zasięgu",
  "mesh.radar.relay_recent": "{name}, węzeł przekaźnikowy, widziano niedawno",
  "mesh.radar.peer_hint":
    "Otwiera opcje napisania do tego peera albo zapłacenia mu",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Brak peerów w pobliżu",
  "mesh.peer.none_desc":
    "Inne urządzenia z Airhop albo bitchat w zasięgu Bluetooth pojawiają się tutaj.",
  "mesh.peer.id_copied": "Skopiowano identyfikator peera",
  "mesh.peer.copy_id": "Kopiuj identyfikator peera",
  "mesh.peer.their_name": "Przedstawia się jako {name}",
  "mesh.peer.in_range": "W zasięgu",
  "mesh.peer.relay": "Węzeł przekaźnikowy",
  "mesh.peer.relay_body":
    "Radio, które ktoś zostawił włączone, żeby poszerzyć sieć mesh. Przenosi wiadomości, których nie potrafi odczytać. Nie ma tu do kogo napisać.",
  "mesh.peer.relay_firmware": "Oprogramowanie układowe {version}",
  "mesh.peer.relay_named": "{name}, węzeł przekaźnikowy",
  "mesh.peer.send_dm": "Wyślij wiadomość bezpośrednią",
  "mesh.peer.message": "Wiadomość",
  "mesh.peer.send_sats": "Wyślij ecash",
  "mesh.peer.view_peer_online": "Pokaż peera {name}, dostępny",
  "mesh.peer.view_relay_online":
    "Pokaż peera {name}, dostępny, węzeł przekaźnikowy",
  "mesh.peer.last_seen_at": "Ostatnio widziany {ago}",
  "mesh.peer.direct": "Połączenie bezpośrednie",
  "mesh.peer.check_distance": "Sprawdź odległość",
  "mesh.peer.checking": "Sprawdzanie",
  "mesh.peer.no_reply": "Brak odpowiedzi",
  "mesh.peer.no_reply_hint":
    "Mogli się przemieścić albo ich aplikacja nie odpowiada",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Region",
  "mesh.level.province": "Województwo",
  "mesh.level.city": "Miasto",
  "mesh.level.neighborhood": "Dzielnica",
  "mesh.level.block": "Kwartał",
  "mesh.level.building": "Budynek",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Do wydania",
  "wallet.balance.unit_hint": "Przełącza między satoshi a bitcoinem",
  "wallet.balance.a11y": "Saldo {value} {unit}",
  "wallet.balance.locked":
    "Pamięć portfela jest zablokowana. Twój ecash leży w zaszyfrowanym pliku, którego klucz mieszka w pęku kluczy urządzenia, i nie dało się go otworzyć. Odblokuj urządzenie i otwórz Airhop ponownie.",
  "wallet.balance.tor_blocked":
    "Tor jest włączony, więc zapytania do mennicy są blokowane: poszłyby otwartą siecią i powiązały twoje IP z twoim ecash. Wysyłanie i odbieranie przez sieć mesh działa dalej. Aby mimo to łączyć się z mennicami, włącz {setting} w Ustawieniach.",
  "wallet.balance.offline":
    "Offline. Nadal możesz płacić osobom w pobliżu i wysyłać tokeny.",
  "wallet.balance.internet_off":
    "Internet jest wyłączony, więc portfel działa tylko w pobliżu. Włącz {setting} w Ustawieniach, aby łączyć się z mennicami.",
  "wallet.balance.unconfirmed_note":
    "{amount} jeszcze niepotwierdzone przez mennicę",
  "wallet.balance.reserved_note": "{amount} zarezerwowane na wysyłkę w drodze",
  "wallet.balance.other_mint_note": "{amount} w innej mennicy",
  "wallet.balance.test_mint_note":
    "Zawiera zabawkowe pieniądze z mennicy testowej. To nie jest bitcoin i nie da się tego wypłacić.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Wyślij token ecash, niedostępne przy pustym saldzie",
  "wallet.action.scan": "Skanuj",
  "wallet.action.scan_a11y": "Zeskanuj token, fakturę lub npub",
  "wallet.choose.paste": "Wklej token",
  "wallet.choose.paste_desc": "Działa offline",
  "wallet.choose.scan": "Zeskanuj kod QR",
  "wallet.choose.scan_desc": "Token Cashu z dowolnego portfela",
  "wallet.choose.topup": "Doładuj przez Lightning",
  "wallet.choose.topup_desc": "Opłać fakturę z dowolnego portfela Lightning",
  "wallet.choose.token": "Utwórz token",
  "wallet.choose.token_desc": "Udostępnij lub pokaż kod QR, nawet offline",
  "wallet.choose.zap": "Wyślij zap do kontaktu w Nostr",
  "wallet.choose.zap_desc": "Na jego npub, przez internet",
  "wallet.choose.invoice": "Opłać fakturę Lightning",
  "wallet.choose.invoice_desc": "Wypłać do dowolnego portfela Lightning",
  "wallet.choose.tor_paused": "Wstrzymane, gdy Tor jest włączony",
  "wallet.choose.offline": "Wymaga internetu",
  "wallet.choose.internet_off": "Internet wyłączony",
  "wallet.choose.needs_mint": "Najpierw dodaj mennicę",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Nie udało się zbudować tokena",
  "wallet.send.unverified_note":
    "Część tej płatności to ecash, którego mennica jeszcze nie potwierdziła.",
  "wallet.send.title": "Wyślij ecash",
  "wallet.send.amount_in": "Kwota w {unit}",
  "wallet.send.body":
    "Zbudowany offline z ecash, który już masz. Nic nie znika z salda na dobre, dopóki nie potwierdzisz, że token dotarł.",
  "wallet.send.fee_note":
    "{spend} {unit} znika z twojego salda; dodatkowe {fee} pokrywa opłatę mennicy, którą inaczej zapłaciliby oni",
  "wallet.send.qr_too_big":
    "Ten token jest rozbity na zbyt wiele monet, żeby zmieścił się w kodzie QR. Udostępnij go albo skopiuj, albo odśwież w mennicy, żeby go scalić.",
  "wallet.send.bearer_note":
    "Kto ma ten ciąg znaków, ten ma pieniądze. Monety są zarezerwowane, nie wydane: jeśli token nigdy do nikogo nie dotrze, możesz je odzyskać w sekcji Aktywność.",
  "wallet.send.qr_too_big_short":
    "Ten token jest rozbity na zbyt wiele monet, żeby zmieścił się w kodzie QR. Udostępnij go albo skopiuj.",
  "wallet.send.scan_note":
    "Niech ta osoba zeskanuje to w swoim portfelu. Da się to odzyskać, dopóki nie oznaczysz tego jako odebrane.",
  "wallet.send.mesh_note":
    "Token idzie jako zaszyfrowana wiadomość bezpośrednia przez sieć mesh. Internet niepotrzebny.",
  "wallet.send.no_peers_note":
    "Otwórz zakładkę Mesh, żeby znaleźć urządzenia w pobliżu, albo udostępnij token inaczej.",
  "wallet.send.send_to": "Wyślij do {name}",
  "wallet.send.memo": "Notatka (opcjonalna, podróżuje z tokenem)",
  "wallet.send.building": "Budowanie…",
  "wallet.send.build": "Zbuduj token",
  "wallet.send.inexact_body":
    "Twoje monety nie złożą offline dokładnie {amount} {unit}. Najmniejszy token, jaki możesz zbudować, to {spend} {unit}, a offline nie ma reszty: dodatkowe {extra} {unit} trafia do odbiorcy.\n\nOdświeżenie w mennicy przy internecie rozbiłoby twoje monety na nominały, które zejdą się co do jednostki.",
  "wallet.send.send_amount": "Wyślij {amount}",
  "wallet.send.sent_to": "Wysłano {amount} {unit} do {name}",
  "wallet.send.sent_to_body":
    "{route} Da się to odzyskać w sekcji Aktywność, dopóki nie potwierdzisz, że dostali, albo dopóki mennica nie powie nam, że token został zrealizowany.",
  "wallet.send.copy_token": "Kopiuj token",
  "wallet.send.share_token": "Udostępnij token",
  "wallet.send.open_in_wallet": "Otwórz ten token w innym portfelu",
  "wallet.send.open_in_wallet_short": "Otwórz w portfelu",
  "wallet.send.to_peer": "Wyślij token peerowi w pobliżu",
  "wallet.send.to_peer_short": "Wyślij peerowi",
  "wallet.send.mark_delivered": "Oznacz jako odebrane",
  "wallet.send.they_got_it": "Dostali",
  "wallet.send.keep_pending": "Zostaw tę wysyłkę jako oczekującą",
  "wallet.send.decide_later": "Zdecyduj później",
  "wallet.send.no_peers": "Brak peerów w zasięgu",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "To twoja własna płatność",
  "wallet.receive.own_payment_body":
    "Te monety wciąż są zarezerwowane na wysyłkę, której nie rozliczyłeś, więc nie ma czego odbierać. Użyj Odzyskaj przy tej płatności, żeby wrzucić je prosto z powrotem na saldo.",
  "wallet.receive.already_have": "Już jest w twoim portfelu",
  "wallet.receive.already_have_body":
    "Wszystko z tego tokena już tu leży, więc nic nie przybyło. Salda bez zmian.",
  "wallet.receive.claiming": "Wciąż czekamy na mennicę",
  "wallet.receive.claiming_body":
    "Wcześniejsze odebranie tego tokena nie zostało jeszcze potwierdzone przez mennicę, więc nic nowego nie wysłano. Portfel rozliczy to automatycznie. Jeśli mennica nigdy go nie przyjęła, możesz odebrać go ponownie.",
  "wallet.receive.stored_unconfirmed":
    "Zapisane z {mint}, ale jeszcze niepotwierdzone przez mennicę ({reason}).",
  "wallet.receive.offline": "offline",
  "wallet.receive.redeemed_here":
    "Zrealizowane w {mint}. Ten ecash należy teraz wyłącznie do ciebie: kopia nadawcy już nie działa.",
  "wallet.receive.memo_quoted": "\n\n„{memo}”",
  "wallet.receive.redeemed_at":
    "Zrealizowane w {mint}. Teraz w sposób sprawdzalny należy do ciebie: kopia tego tokena u nadawcy już nie działa.",
  "wallet.receive.pending_unconfirmed":
    "Zapisane z {mint}, ale mennica jeszcze nie potwierdziła, że jest niewydane. Podpis się zgadza, więc token jest prawdziwy. Zostanie automatycznie potwierdzone w mennicy, gdy będziesz online.",
  "wallet.receive.dleq_ok":
    "Podpis mennicy się zgadza, więc token jest prawdziwy.",
  "wallet.receive.dleq_warning":
    "Dopóki nie zostanie potwierdzone online, nadawca mógł w zasadzie wydać to gdzie indziej.",
  "wallet.receive.failed": "Nie udało się odebrać",
  "wallet.receive.title": "Odbierz ecash",
  "wallet.receive.body":
    "Wklej token Cashu. Przy internecie realizuje się w mennicy od razu; offline zostaje zapisany i automatycznie potwierdzony w mennicy, gdy znów będziesz online.",
  "wallet.receive.scan": "Zeskanuj kod QR z ecash",
  "wallet.receive.receiving": "Odbieranie…",
  "wallet.receive.paste": "Wklej ze schowka",
  "wallet.receive.trust_mint_body":
    "Dodaj {mint} tylko wtedy, gdy ufasz temu, kto ją prowadzi: mennica trzyma bitcoiny stojące za twoim ecashem. Dodanie wymaga raz internetu; potem tokeny z niej da się odbierać offline.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap odebrany od {from}… i zrealizowany do twojego portfela.",
  "wallet.zap.title": "Wyślij zap do tożsamości Nostr",
  "wallet.zap.not_npub": "to nie jest npub",
  "wallet.zap.bad_key": "zły klucz",
  "wallet.zap.invalid_pubkey": "Nieprawidłowy klucz publiczny",
  "wallet.zap.invalid_pubkey_body":
    "Podaj npub1… albo 64-znakowy szesnastkowy klucz publiczny Nostr.",
  "wallet.zap.sent": "Nutzap wysłany",
  "wallet.zap.body":
    "Jeśli publikują dane nutzap wedle NIP-61, ecash zostaje przypisany do ich klucza, więc nikt inny go nie wyda i nie da się go cofnąć. Jeśli nie, idzie jako token, który możesz odzyskać. Dowiesz się, co się stało.",
  "wallet.zap.contact": "Wyślij zap do {name}",
  "wallet.zap.pubkey_placeholder": "npub1… albo 64 znaki szesnastkowe",
  "wallet.zap.sending": "Wysyłanie…",
  "wallet.nostr.copied_body":
    "Daj to komuś, a będzie mógł wysłać ci zap z Airhop albo dowolnego innego portfela Nostr, bez Bluetooth.",
  "wallet.nostr.copy_key":
    "Skopiuj swój klucz Nostr, żeby ludzie mogli wysyłać ci zapy",
  "wallet.nostr.your_key": "Twój klucz Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Mennica dodana",
  "wallet.mint.add_failed": "Nie udało się dodać mennicy",
  "wallet.mint.added_named": "Dodano {name}",
  "wallet.mint.added_body":
    "{mint} wydaje {units}. Jej klucze leżą na tym urządzeniu, więc tokeny z niej da się teraz sprawdzić nawet bez internetu.",
  "wallet.mint.remove_plain":
    "Usunąć {mint} z portfela? Zapisane klucze znikają razem z nią, więc tokenów z niej nie da się już sprawdzić offline.",
  "wallet.mint.remove_holdings":
    "{mint} przechowuje:\n{holdings}\nUsunięcie skasuje to wszystko z tego urządzenia. Najpierw to wypłać albo wyślij.",
  "wallet.mint.title": "Mennice",
  "wallet.mint.none_desc":
    "Mennica wydaje i wykupuje twój ecash. Dodaj jedną, aby doładować przez Lightning lub przyjmować jej tokeny.",
  "wallet.mint.add": "Dodaj mennicę",
  "wallet.mint.add_body":
    "Mennica trzyma bitcoiny stojące za twoim ecashem, więc wybierz taką, której powierzyłbyś trzymane tam saldo. Adres jest sprawdzany przed zapisaniem. Postaw własną na Nutshellu, jeśli wolisz nikomu nie ufać.",
  "wallet.mint.consolidate_body":
    "Token zawsze wskazuje tylko jedną mennicę, więc saldo rozrzucone po kilku nie zapłaci kwoty większej niż to, co trzyma największa z nich. Airhop potrafi je przenieść: każda inna mennica opłaca fakturę Lightning wystawioną przez tę, którą wybierzesz. Kosztuje to niewielką opłatę za trasowanie i wymaga internetu.",
  "wallet.mint.add_short": "Dodaj mennicę",
  "wallet.mint.checking": "Sprawdzanie…",
  "wallet.mint.remove_with_balance": "Usunąć mennicę z saldem?",
  "wallet.mint.remove": "Usuń mennicę",
  "wallet.mint.delete_anyway": "Mimo to usuń",
  "wallet.mint.consolidate": "Przenieś wszystkie salda do jednej mennicy",
  "wallet.mint.confirm_with": "Sprawdź saldo w {mint}",
  "wallet.mint.available_amount": "dostępne: {amount} {unit}",
  "wallet.mint.move_everything_to": "Przenieś wszystko do {mint}",
  "wallet.mint.consolidate_title": "Przenieś do jednej mennicy",
  "wallet.mint.moving": "Przenoszenie…",
  "wallet.mint.move": "Przenieś",
  "wallet.mint.moved": "Przeniesiono",
  "wallet.mint.moved_body":
    "{amount} {unit} leży teraz w {mint}, po {fees} {unit} opłat za trasowanie w Lightning.",
  "wallet.mint.nothing_moved": "Nic nie przeniesiono",
  "wallet.mint.move_pending": "W drodze",
  "wallet.mint.deposit_pending":
    "{amount} {unit} opuściło {mint} i jest w drodze do {target}. Dotrze, gdy przelew zostanie odebrany, a portfel ponawia próby.",
  "wallet.mint.destination": "· cel",
  "wallet.mint.will_move": "· zostanie przeniesione",
  "wallet.mint.issued_by": "Wydane przez",
  "wallet.mint.test_badge": "Test",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Doładowanie portfela Airhop",
  "wallet.ln.invoice_failed": "Nie udało się utworzyć faktury",
  "wallet.ln.price_failed": "Nie udało się wycenić tej faktury",
  "wallet.ln.paid": "Opłacone",
  "wallet.ln.deposit_credited":
    "Faktura opłacona, a {mint} wydała {amount} {unit}. To saldo jest potwierdzone: możesz je wydać offline od razu.",
  "wallet.ln.withdrawn":
    "Zapłacono {amount} {unit} przez Lightning. Mennica pobrała {fee} {unit} opłat za trasowanie.",
  "wallet.ln.withdrawn_with_change":
    "Zapłacono {amount} {unit} przez Lightning. Mennica pobrała {fee} {unit} opłat za trasowanie i zwróciła {change} {unit} rezerwy na twoje saldo.",
  "wallet.ln.payment_failed": "Płatność się nie powiodła",
  "wallet.ln.deposit_body":
    "Mennica daje ci fakturę. Opłać ją z dowolnego portfela Lightning, a saty wrócą jako ecash, który wydasz offline.",
  "wallet.ln.pay_invoice_for":
    "Opłać tę fakturę na {amount} {unit}. Portfel wypatruje płatności i wyda twój ecash automatycznie.",
  "wallet.ln.expired_body":
    "Ta faktura wygasła. Jeśli już ją opłaciłeś, saldo zostanie dopisane automatycznie.",
  "wallet.ln.waiting_expires": "Czekanie na płatność · wygasa za {countdown}",
  "wallet.ln.withdraw_body":
    "Wklej fakturę bolt11, a mennica opłaci ją z twojego ecasha. Najpierw dostajesz wycenę rezerwy na trasowanie; czego trasowanie nie zużyje, wraca na twoje saldo.",
  "wallet.ln.up_to": "do {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Zapłać {amount} {unit}",
  "wallet.ln.deposit_title": "Doładuj przez Lightning",
  "wallet.ln.amount_placeholder": "Kwota w satach",
  "wallet.ln.requesting": "Wysyłanie żądania…",
  "wallet.ln.get_invoice": "Pobierz fakturę",
  "wallet.ln.copy_invoice": "Kopiuj fakturę",
  "wallet.ln.open_wallet": "Otwórz w portfelu Lightning",
  "wallet.ln.open_wallet_short": "Otwórz w portfelu",
  "wallet.ln.waiting": "Czekanie na płatność…",
  "wallet.ln.new_invoice": "Utwórz nową fakturę",
  "wallet.ln.new_invoice_short": "Nowa faktura",
  "wallet.ln.withdraw_title": "Wypłata na Lightning",
  "wallet.ln.scan_invoice": "Zeskanuj kod QR faktury Lightning",
  "wallet.ln.paid_from": "Opłacone z",
  "wallet.ln.invoice": "Faktura",
  "wallet.ln.routing_reserve": "Rezerwa na trasowanie",
  "wallet.ln.reserved": "Zarezerwowane z salda",
  "wallet.ln.paying": "Płacenie…",
  "wallet.ln.get_quote": "Pobierz wycenę",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Nie udało się skonfigurować kopii zapasowej",
  "wallet.backup.on": "Kopia zapasowa włączona",
  "wallet.backup.on_body":
    "Twoje saldo da się teraz odtworzyć z tych dwunastu słów.\n\nTo, co dostałeś od kogoś innego, zostaje poza frazą, dopóki nie odświeżysz w mennicy, a odzyskiwanie potrzebuje twojej listy mennic, więc zapisz ją obok słów.",
  "wallet.backup.no_phrase": "Nie zapisano frazy",
  "wallet.backup.no_phrase_body":
    "Nie udało się odczytać frazy odzyskiwania z pęku kluczy urządzenia. Odblokuj urządzenie i spróbuj ponownie.",
  "wallet.backup.replace_title": "Zastąpić obecną frazę?",
  "wallet.backup.replace_body":
    "Masz już frazę odzyskiwania. Przywrócenie innej ją zastąpi. Monety, które stara fraza już obejmowała, dalej da się wydać na tym urządzeniu, ale przestają być odzyskiwalne, więc upewnij się, że stare słowa są zapisane, zanim przejdziesz dalej.",
  "wallet.backup.replace": "Zastąp",
  "wallet.backup.replace_unseen_body":
    "Ten portfel ma już frazę odzyskiwania, utworzoną dla ciebie przy konfiguracji, i twoje monety powstały z jej użyciem. Przywrócenie innej frazy zastąpi ją na zawsze. Monety pozostaną do wydania na tym urządzeniu i przejdą pod nową frazę przy następnym odświeżeniu każdej mennicy.",
  "wallet.backup.invalid_phrase": "Ta fraza jest nieprawidłowa",
  "wallet.backup.invalid_phrase_body":
    "Fraza ma wbudowaną sumę kontrolną, a ta jej nie przechodzi. Poszukaj źle wpisanego, brakującego albo zamienionego słowa.",
  "wallet.backup.not_bip39":
    "To nie są słowa BIP-39: {words}. Sprawdź pisownię.",
  "wallet.backup.add_mint_first": "Najpierw dodaj mennicę",
  "wallet.backup.add_mint_first_body":
    "Odzyskiwanie polega na pytaniu mennicy, które monety dla ciebie podpisała, więc musi wiedzieć, którą mennicę zapytać. Dodaj mennice, z których korzystałeś, a potem przywróć.",
  "wallet.backup.restore_failed": "Przywracanie się nie powiodło",
  "wallet.backup.phrase": "Fraza odzyskiwania",
  "wallet.backup.auth_prompt":
    "Potwierdź, że to ty, aby wyświetlić swoją frazę odzyskiwania",
  "wallet.backup.state_unconfirmed":
    "Kopia zapasowa włączona, ale niepotwierdzona",
  "wallet.backup.state_off": "Kopia zapasowa wyłączona",
  "wallet.backup.badge_on": "Wł.",
  "wallet.backup.badge_unconfirmed": "Niepotwierdzona",
  "wallet.backup.badge_off": "Wył.",
  "wallet.backup.view": "Pokaż frazę odzyskiwania",
  "wallet.backup.setup": "Ustaw frazę odzyskiwania",
  "wallet.backup.view_short": "Pokaż frazę",
  "wallet.backup.setup_short": "Ustaw",
  "wallet.backup.restore": "Przywróć portfel z frazy odzyskiwania",
  "wallet.backup.restore_short": "Przywróć",
  "wallet.backup.setup_title": "Ustaw frazę odzyskiwania",
  "wallet.backup.on_body_short":
    "Twoje saldo da się odtworzyć na nowym urządzeniu z twoich dwunastu słów.",
  "wallet.backup.unconfirmed_body":
    "Nigdy nie potwierdziłeś, że masz je zapisane. W tej chwili słowa istnieją tylko na tym telefonie, a to właśnie jego utratę kopia zapasowa ma przetrwać. Pokaż frazę i zapisz ją.",
  "wallet.backup.not_covered":
    "{amount} nie jest jeszcze objęte. Monety, które dostałeś, niosą sekrety tego, kto je wysłał, więc trafiają pod twoją frazę dopiero po wymianie. Odśwież mennicę, żeby je zabezpieczyć.",
  "wallet.backup.off_body":
    "Twój ecash istnieje tylko na tym telefonie. Jeśli go zgubisz, nikt nie odzyska pieniędzy, ty też nie. Fraza odzyskiwania to dwanaście słów, które odtworzą twoje saldo gdziekolwiek.",
  "wallet.backup.about_to_see":
    "Za chwilę zobaczysz dwanaście słów. To one są pieniędzmi.",
  "wallet.backup.exact_order":
    "Dwanaście słów, dokładnie w tej kolejności. Kto je ma, ma twoje saldo.",
  "wallet.backup.verify_body":
    "Fraza, której nikt nie zapisał, jest gorsza niż jej brak, bo wygląda na zabezpieczenie, którego nie ma. Dwa słowa dla potwierdzenia.",
  "wallet.backup.verify_mismatch":
    "To się nie zgadza. Sprawdź swoją zapisaną kopię.",
  "wallet.backup.restore_body":
    "Wpisz dwanaście słów. Airhop wyprowadzi twoje monety na nowo i zapyta każdą mennicę, które z nich podpisała, więc saldo wraca z rejestru prowadzonego przez mennicę.",
  "wallet.backup.warn_secret":
    "Każdy, kto je przeczyta, może zabrać twoje saldo. Nie rób z nich zrzutu ekranu i nie trzymaj ich na tym telefonie.",
  "wallet.backup.warn_paper":
    "Zapisz je na papierze i schowaj w bezpiecznym miejscu. Airhop nie pokaże ci ich ponownie, gdy telefonu zabraknie.",
  "wallet.backup.warn_scope":
    "Odtwarzają tylko twój ecash. Tożsamość, czaty i kontakty nie są objęte.",
  "wallet.backup.warn_mints":
    "Odzyskiwanie musi zapytać mennicę, które monety podpisała, więc zapisz swoją listę mennic obok słów.",
  "wallet.backup.preparing": "Przygotowywanie…",
  "wallet.backup.show_phrase": "Pokaż moją frazę",
  "wallet.backup.your_phrase": "Twoja fraza odzyskiwania",
  "wallet.backup.write_down": "Zapisz je",
  "wallet.backup.copy_phrase": "Kopiuj frazę odzyskiwania do schowka",
  "wallet.backup.copy_clipboard": "Kopiuj do schowka",
  "wallet.backup.written_down": "Zapisałem je",
  "wallet.backup.check_copy": "Sprawdź swoją kopię",
  "wallet.backup.confirm": "Potwierdź",
  "wallet.backup.restore_title": "Przywracanie z frazy",
  "wallet.backup.phrase_placeholder": "dwanaście słów oddzielonych spacjami",
  "wallet.backup.no_mints_yet":
    "Nie dodano jeszcze żadnej mennicy. Odzyskiwanie musi zapytać konkretną mennicę, więc najpierw dodaj te, z których korzystałeś.",
  "wallet.backup.scanning": "Przeszukiwanie…",
  "wallet.backup.restore_progress": "{mint} · zestaw kluczy {step} z {total}",
  "wallet.backup.will_scan":
    "Zostaną przeszukane: {mints}. Mennica, której nie dodałeś, nigdy nie zostanie zapytana, więc jej saldo pozostaje niewidoczne.",
  "wallet.backup.word_n": "Słowo {position}",
  "wallet.backup.unreachable_mints":
    "Nie udało się połączyć z: {mints}. Saldo, które tam leży, wciąż tam jest. Spróbuj ponownie przy lepszym połączeniu.",
  "wallet.backup.nothing_recovered":
    "Z przeszukanych mennic nic nie odzyskano.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Oznaczyć jako odebrane?",
  "wallet.delivered.body":
    "To zwalnia {amount} {unit} na dobre. Jeśli w rzeczywistości nigdy nie dotarło, nie odzyskasz tego.",
  "wallet.delivered.body_generic":
    "To zwalnia zarezerwowaną kwotę na dobre. Jeśli w rzeczywistości nigdy nie dotarła, nie odzyskasz jej.",
  "wallet.delivered.cancel": "Jeszcze nie",
  "wallet.delivered.confirm": "Dostali",
  "wallet.reclaim.title": "Odzyskać ten token?",
  "wallet.reclaim.body":
    "{amount} {unit} wraca na twoje saldo, a przekazany przez ciebie token przestaje działać, gdy tylko mennica będzie osiągalna. Jeśli zrealizują go wcześniej, pieniądze zostają u nich.",
  "wallet.reclaim.keep": "Zostaw jako oczekujące",
  "wallet.reclaim.confirm": "Odzyskaj",
  "wallet.reclaim.claimed_title": "Już go zrealizowali",
  "wallet.reclaim.claimed_body":
    "Mennica podaje, że ten token został już zrealizowany, więc {amount} {unit} do nich dotarło i nic nie wróciło na twoje saldo.",
  "wallet.copied.token_body":
    "Token jest w schowku. Zostaje tu zarezerwowany, dopóki nie oznaczysz go jako odebranego, więc możesz go wkleić ponownie, jeśli pierwsza próba się nie uda.",
  "wallet.copied.refused_token_body":
    "Token jest w schowku. Ten portfel już go nie liczy, więc możesz go oddać osobie, która go wysłała.",
  "wallet.copied.phrase_body":
    "Wklej ją do menedżera haseł, a potem wyczyść schowek. Inne aplikacje potrafią czytać schowek, a przy niektórych ustawieniach synchronizuje się on z twoimi innymi urządzeniami.",
  "wallet.refresh.failed": "Odświeżanie się nie powiodło",
  "wallet.refresh.partly": "Częściowo odświeżone",
  "wallet.refresh.done": "Odświeżone",
  "wallet.refresh.unreachable":
    "Nie udało się połączyć z {mints}. Cała reszta jest aktualna.",
  "wallet.refresh.swapped":
    "{amount} {unit} potwierdzone i wymienione na świeży ecash.",
  "wallet.refresh.secured":
    "{amount} {unit} jest teraz objęte twoją frazą odzyskiwania.",
  "wallet.refresh.refused":
    "{amount} {unit} odrzucone przez mennicę i usunięte z twojego salda. Token zostaje w Aktywności.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} wciąż czeka na mennicę i zostanie potwierdzone później.",
  "wallet.refresh.all_confirmed":
    "Wszystko tutaj było już potwierdzone przez mennicę.",
  "wallet.pending.reserved_desc":
    "Zbudowane i zarezerwowane, dostawa niepotwierdzona. Monety są trzymane poza saldem, żeby nie dało się ich wydać dwa razy.",
  "wallet.pending.locked_desc":
    "Już przypisane do klucza odbiorcy, więc tylko on może to wydać. Po prostu jeszcze do niego nie dotarło. Udostępnij token, żeby zakończyć.",
  "wallet.pending.show_qr": "Pokaż ten token jako kod QR",
  "wallet.pending.copy_again": "Skopiuj token ponownie",
  "wallet.pending.share_again": "Udostępnij token ponownie",
  "wallet.pending.mark_delivered": "Oznacz jako odebrane",
  "wallet.pending.delivered": "Odebrane",
  "wallet.pending.reclaim_into": "Odzyskaj ten token na swoje saldo",
  "wallet.activity.title": "Aktywność",
  "wallet.activity.none": "Jeszcze nic",
  "wallet.activity.none_hint":
    "Nie znasz jeszcze ecash? Naciśnij {help} powyżej, żeby zobaczyć, jak to działa.",
  "wallet.activity.show_fewer": "Pokaż mniej płatności",
  "wallet.activity.show_less": "Pokaż mniej",
  "wallet.activity.received_unconfirmed": "Odebrane, niepotwierdzone",
  "wallet.activity.received": "Odebrane",
  "wallet.activity.receive_failed": "Odbiór się nie powiódł",
  "wallet.activity.reclaimed": "Odzyskane",
  "wallet.activity.send_failed": "Wysyłka się nie powiodła",
  "wallet.activity.sent": "Wysłane",
  "wallet.activity.status_pending": "oczekujące",
  "wallet.activity.status_failed": "nieudane",
  "wallet.activity.status_reclaimed": "odzyskane",
  "wallet.activity.status_expired": "wygasłe",
  "wallet.activity.ln_deposit": "Doładowanie przez Lightning",
  "wallet.activity.ln_withdrawal": "Wypłata przez Lightning",
  "wallet.activity.nutzap_received": "Odebrano nutzapa",
  "wallet.activity.nutzap_claiming": "Nutzap, trwa odbieranie",
  "wallet.activity.spent_removed": "Usunięto wydane monety",
  "wallet.activity.refreshed": "Sprawdzono w mennicy",
  "wallet.activity.refreshing": "Sprawdzanie w mennicy",
  "wallet.activity.copy_refused": "Skopiuj odrzucony token",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Sieć mesh offline",
  "wallet.mesh_offline_body":
    "Usługa sieci mesh nie działa, więc nie ma komu wręczyć tokena. Zostaje zarezerwowany w sekcji Aktywność.",
  "wallet.xfer.route_mesh": "Wręczone prosto ich urządzeniu przez sieć mesh.",
  "wallet.xfer.route_nostr":
    "Byli poza zasięgiem Bluetooth, więc poszło przez internet.",
  "wallet.xfer.route_courier":
    "Na razie nie ma do nich trasy. Poniosą to inne urządzenia i dostarczą, gdy któreś do nich dotrze.",
  "wallet.xfer.route_queued":
    "Jeszcze nie da się do nich dotrzeć. Czeka w kolejce i wyjdzie, gdy tylko będzie można.",
  "wallet.xfer.route_too_large_airhop":
    "Za duży na internet i na przekazanie przez inne urządzenia. Pójdzie przez Bluetooth, gdy znów będą w zasięgu, albo udostępnij token z sekcji Aktywność, żeby zapłacić im teraz.",
  "wallet.xfer.route_too_large":
    "Za duży na każdą trasę do nich: token tej wielkości dociera tylko do telefonu z Airhop przez Bluetooth. Udostępnij go z sekcji Aktywność, żeby im zapłacić.",
  "wallet.xfer.mesh_offline_body":
    "Usługa sieci mesh nie działa, więc nie ma jak przekazać tokena. Nic nie zostało pobrane.",
  "wallet.xfer.could_not_send": "Nie udało się wysłać",
  "wallet.xfer.inexact_body":
    "Twoje monety nie złożą offline dokładnie {amount} {unit}. Najmniejszy token, jaki możesz zbudować, to {spend} {unit}, a dodatkowe {extra} {unit} trafia do nich bez możliwości odzyskania.\n\nOdświeżenie w mennicy przy internecie rozbija twoje monety na nominały, które zejdą się co do jednostki.",
  "wallet.xfer.send_amount": "Wyślij {amount}",
  "wallet.xfer.mesh_offline": "Sieć mesh offline",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Przypisane do ich klucza i opublikowane w sieci Nostr. Należy do nich, niezależnie od tego, czy są online.",
  "wallet.pay.rail_nutzap_dm":
    "Przypisane do ich klucza. Przekaźnik tego nie przyjął, więc poszło do nich jako wiadomość.",
  "wallet.pay.rail_nutzap_undelivered":
    "Przypisane do ich klucza, ale nic nie mogło tego jeszcze ponieść. Czeka w kolejce, a token jest w sekcji Aktywność.",
  "wallet.pay.final":
    "Przypisanych płatności nie da się odzyskać: tylko ich klucz może teraz wydać te monety.",
  "wallet.pay.reclaimable":
    "Da się to odzyskać w sekcji Aktywność, dopóki nie potwierdzisz, że dotarło.",
  "wallet.pay.why_no_relay":
    "Wysłane tą drogą, ponieważ nie było połączenia z przekaźnikiem.",
  "wallet.pay.why_no_shared_mint":
    "Wysłane tą drogą, ponieważ nie masz wystarczających środków w żadnej mennicy, którą akceptuje odbiorca.",
  "wallet.pay.why_no_nutzap_info":
    "Wysłane tą drogą, ponieważ odbiorca nie opublikował danych nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} do {name}",
  "wallet.pay.thread_receipt":
    "Wysłałeś {amount} {unit}, przypisane do ich klucza.",
  "wallet.pay.title": "Wyślij ecash",
  "wallet.pay.to": "Do {name}",
  "wallet.pay.amount": "Kwota w satach",
  "wallet.pay.memo": "Notatka (opcjonalna, publiczna)",
  "wallet.pay.send": "Wyślij",
  "wallet.pay.sending": "Wysyłanie…",
  "wallet.pay.action": "Wyślij ecash",
  "wallet.pay.confirm_title": "Wysłać {amount} {unit} do {name}?",
  "wallet.pay.confirm_final":
    "Jest zablokowane na ich klucz. Po wysłaniu nie da się go cofnąć.",
  "wallet.pay.confirm_reclaimable":
    "Możesz je odzyskać w sekcji Aktywność, dopóki go nie odbiorą.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Dostęp do aparatu",
  "wallet.scan.camera_purpose": "zeskanować kod QR z ecash",
  "wallet.scan.photo_label": "Dostęp do zdjęć",
  "wallet.scan.photo_purpose": "odczytać kod QR z ecash z obrazu",
  "wallet.scan.no_token": "Nie znaleziono tokena ecash na tym obrazie.",
  "wallet.scan.no_invoice": "Nie znaleziono faktury Lightning na tym obrazie.",
  "wallet.scan.unreadable": "Nie udało się odczytać tego obrazu.",
  "wallet.scan.camera_failed":
    "Nie udało się uruchomić aparatu. Zamknij inne aplikacje aparatu i spróbuj ponownie.",
  "wallet.scan.close": "Zamknij skaner",
  "wallet.scan.on_device":
    "Odczyt odbywa się na tym urządzeniu; nic nigdzie nie jest wysyłane.",
  "wallet.scan.aim_token": "Wyceluj w kod QR z ecash.",
  "wallet.scan.aim_invoice": "Wyceluj w kod QR faktury Lightning.",
  "wallet.scan.title_token": "Skanowanie ecash",
  "wallet.scan.title_invoice": "Skanowanie faktury",
  "wallet.scan.title_any": "Zeskanuj kod QR",
  "wallet.scan.aim_any": "Wyceluj w kod QR tokena, faktury lub npub.",
  "wallet.scan.no_any":
    "Nie znaleziono tokena, faktury ani npub na tym obrazie.",
  "wallet.scan.not_usable": "Airhop nie może tu użyć tego kodu QR.",
  "wallet.scan.use_camera_a11y": "Skanuj aparatem",
  "wallet.scan.use_camera": "Użyj aparatu",
  "wallet.scan.pick_image_a11y": "Odczytaj kod QR z zapisanego obrazu",
  "wallet.scan.pick_image": "Wybierz ze zdjęć",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Czym jest Cashu?",
  "wallet.explain.intro":
    "Cashu to ecash dla Bitcoina. Token to ciąg znaków wart pieniądze dla tego, kto go ma, podpisany na ślepo przez mennicę, żeby mennica nie widziała, kto co wydał. Bez kont, bez logowania. Airhop nigdy nie przechowuje twoich pieniędzy: twoje monety są na tym telefonie, a wydają je mennice, które wybierasz.",
  "wallet.explain.send": "Wyślij",
  "wallet.explain.send_desc":
    "Zamienia kwotę w token, który wręczysz peerowi w pobliżu przez Bluetooth albo udostępnisz jako tekst. Działa bez internetu. Monety zostają zarezerwowane, dopóki nie potwierdzisz, że dotarło.",
  "wallet.explain.receive": "Odbierz",
  "wallet.explain.receive_desc":
    "Wklej token, żeby go dodać. Przy internecie wymienia się w mennicy od razu, co czyni go sprawdzalnie twoim. Offline zostaje zapisany jako niepotwierdzony i automatycznie potwierdzony w mennicy, gdy wrócisz do sieci.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Płaci tożsamości Nostr. Jeśli publikują dane nutzap wedle NIP-61, ecash zostaje przypisany do ich klucza, więc tylko oni mogą go wydać. Inaczej wraca do zaszyfrowanej wiadomości bezpośredniej. Wymaga internetu.",
  "wallet.explain.add_mint": "Dodaj mennicę",
  "wallet.explain.add_mint_desc":
    "Zapisuje mennicę, która wydaje i realizuje twój ecash, i przechowuje jej klucze publiczne, żeby tokeny z niej dało się sprawdzić offline. Wybierz mennicę, której powierzyłbyś trzymane tam saldo.",
  "wallet.explain.phrase": "Fraza odzyskiwania",
  "wallet.explain.phrase_desc":
    "Twoje monety wyprowadzane są z dwunastu słów, które portfel tworzy na początku, więc nowy telefon odtworzy saldo, pytając twoje mennice, które monety podpisały. Dopóki ich nie zobaczysz i nie zapiszesz, istnieją tylko na tym telefonie.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Portfel zablokowany",
  "wallet.err.mint_unreachable": "Mennica nieosiągalna",
  "wallet.err.tor_blocked": "Zablokowane, gdy Tor jest włączony",
  "wallet.err.insufficient": "Za małe saldo",
  "wallet.err.exact_amount": "Nie da się wysłać dokładnie tej kwoty",
  "wallet.err.no_mint": "Brak mennicy",
  "wallet.err.mint_unsupported": "Mennica tego nie potrafi",
  "wallet.err.mint_refused": "Mennica odmówiła",
  "wallet.err.unreadable": "Nieczytelny token",
  "wallet.err.rejected": "Token odrzucony",
  "wallet.err.already_spent": "Już wydane",
  "wallet.err.change_pending": "Opłacone, reszta oczekuje",
  "wallet.svc.mint_unreachable": "Nie udało się połączyć z mennicą.",
  "wallet.svc.mint_http_error": "Mennica odpowiedziała błędem (HTTP {status}).",
  "wallet.svc.tor_ios": "Zapytania do mennicy nie idą przez Tor na iOS.",
  "wallet.svc.tor_ios_body":
    "Tor na iOS obejmuje tylko Nostr, więc to zapytanie dotarłoby do mennicy otwartą siecią i powiązało twoje IP z tym ecash. Włącz {setting} w Ustawieniach albo najpierw wyłącz Tor. Wysyłanie i odbieranie ecash przez sieć mesh działa dalej.",
  "wallet.svc.internet_off":
    "Internet jest wyłączony, więc nie można połączyć się z mennicą.",
  "wallet.svc.internet_off_body":
    "Włącz {setting} w Ustawieniach. Wysyłanie i odbieranie ecash w pobliżu nadal działa.",
  "wallet.svc.keys_uncached": "Kluczy tej mennicy nie ma na tym urządzeniu.",
  "wallet.svc.keys_uncached_body":
    "Otwórz portfel raz przy internecie, żeby je pobrać.",
  "wallet.svc.phrase_invalid": "Ta fraza odzyskiwania jest nieprawidłowa.",
  "wallet.svc.phrase_invalid_body":
    "Poszukaj źle wpisanego albo brakującego słowa. Fraza ma wbudowaną sumę kontrolną, więc jedno złe słowo unieważnia całość.",
  "wallet.svc.phrase_unreadable":
    "Nie udało się odczytać twojej frazy odzyskiwania na tym telefonie.",
  "wallet.svc.phrase_unreadable_body":
    "Nic nie zostało zmienione i nie utworzono nowej frazy. Spróbuj ponownie, gdy telefon będzie odblokowany. Twój ecash w międzyczasie nadal działa.",
  "wallet.svc.need_mint": "Najpierw dodaj przynajmniej jedną mennicę.",
  "wallet.svc.need_mint_body":
    "Odzyskiwanie polega na pytaniu mennicy, które monety dla ciebie podpisała, więc musi wiedzieć, którą mennicę zapytać.",
  "wallet.svc.restored": "Przywrócono z frazy odzyskiwania",
  "wallet.svc.storage_locked": "Pamięć portfela jest zablokowana.",
  "wallet.svc.storage_locked_body":
    "Airhop trzyma twój ecash w zaszyfrowanym pliku, którego klucz mieszka w pęku kluczy urządzenia. Odblokuj urządzenie i otwórz aplikację ponownie.",
  "wallet.svc.bad_url": "To nie jest prawidłowy adres URL.",
  "wallet.svc.needs_https": "Adres mennicy musi zaczynać się od https://.",
  "wallet.svc.refuse_http": "Odmawiamy korzystania z mennicy po zwykłym http.",
  "wallet.svc.refuse_http_body":
    "Każdy po drodze w sieci mógłby odczytać albo zmienić twój ecash. Użyj mennicy z https://.",
  "wallet.svc.mint_not_saved": "Nie udało się zapisać mennicy.",
  "wallet.svc.unreadable_token": "To nie jest czytelny token Cashu.",
  "wallet.svc.unreadable_token_body":
    "Tokeny zaczynają się od cashuA albo cashuB. Sprawdź, czy przy kopiowaniu nic nie zostało ucięte.",
  "wallet.svc.keyset_unknown": "Ten token używa nowych kluczy swojej mennicy.",
  "wallet.svc.keyset_unknown_body":
    "Nie można teraz połączyć się z mennicą, aby je pobrać. Nic nie przepadło: odbierz go ponownie, gdy będziesz online.",
  "wallet.svc.keyset_rotated": "Mennica właśnie zmieniła klucze.",
  "wallet.svc.keyset_rotated_body":
    "Odrzuciła żądanie, zanim cokolwiek się przesunęło, więc twoje saldo się nie zmieniło. Spróbuj ponownie za minutę.",
  "wallet.svc.wrong_mint":
    "Ten token nie został podpisany przez mennicę, którą wskazuje.",
  "wallet.svc.wrong_mint_body":
    "Podpis co najmniej jednej monety nie pasuje do kluczy mennicy. Nic nie dodano.",
  "wallet.svc.unit_mismatch":
    "Monety tego tokena nie są w walucie, którą on podaje.",
  "wallet.svc.unit_mismatch_body":
    "Jest oznaczony jako {label}, ale część jego monet wydano w {actual}. Poproś nadawcę o nowy token. Nic nie dodano.",
  "wallet.svc.locked_other":
    "Te monety są zablokowane dla portfela kogoś innego.",
  "wallet.svc.locked_other_body":
    "Odebrać je może tylko osoba, dla której je zablokowano. Nic nie dodano.",
  "wallet.svc.coins_refused":
    "Mennica odrzuciła te monety, więc nie są już liczone. Token zostaje tutaj, jeśli chcesz go odesłać.",
  "wallet.svc.coins_unredeemable":
    "Tych monet nie da się zrealizować w tej mennicy, więc nie są już liczone. Token zostaje tutaj, jeśli chcesz go odesłać.",
  "wallet.svc.reclaim_refused":
    "Mennica nie przyjęła z powrotem monet z tej wysyłki, więc nie są już liczone. Ich token zostaje tutaj do skopiowania.",
  "wallet.svc.locked_ours_offline":
    "Ta płatność jest zablokowana dla twojego portfela.",
  "wallet.svc.locked_ours_offline_body":
    "Odbierz ją, gdy będziesz online. Nikt inny nie może jej w międzyczasie zabrać.",
  "wallet.svc.offline_cap":
    "Offline niepotwierdzony ecash jest ograniczony do {limit} na mennicę.",
  "wallet.svc.offline_unchecked": "Tego ecash nie da się sprawdzić offline.",
  "wallet.svc.claim_online_body":
    "Odbierz tę płatność, gdy będziesz online i mennica będzie mogła ją potwierdzić.",
  "wallet.svc.already_spent": "Ten ecash został już wydany.",
  "wallet.svc.already_spent_body":
    "Ten, kto wysłał ten token, zrealizował go pierwszy albo wysłał ten sam token jeszcze komuś innemu.",
  "wallet.svc.amount_positive": "Podaj kwotę większą od zera.",
  "wallet.svc.coins_raced": "Tych monet przed chwilą użyła inna płatność.",
  "wallet.svc.coins_raced_body":
    "Nic nie zostało pobrane. Spróbuj ponownie, a portfel wybierze inny zestaw.",
  "wallet.svc.no_ecash": "Jeszcze żadnego ecasha.",
  "wallet.svc.no_ecash_body":
    "Dodaj mennicę i doładuj przez Lightning albo odbierz od kogoś token.",
  "wallet.svc.split_across_mints": "Twoje saldo jest rozbite na kilka mennic.",
  "wallet.svc.mint_says_spent": "Mennica zgłosiła ten ecash jako już wydany.",
  "wallet.svc.issue_against_invoice": "wydać ecash pod fakturę Lightning",
  "wallet.svc.pay_invoice": "opłacić faktury Lightning",
  "wallet.svc.unknown_deposit": "Nieznane doładowanie.",
  "wallet.svc.invoice_expired_before":
    "Faktura wygasła, zanim została opłacona.",
  "wallet.svc.invoice_expired": "Ta faktura wygasła.",
  "wallet.svc.invoice_unpaid": "Faktura nie została jeszcze opłacona.",
  "wallet.svc.payment_unknown_after":
    "{reason} Stan płatności nieznany; sprawdzony ponownie przy następnym odświeżeniu.",
  "wallet.svc.melt_change_pending": "Twoja faktura została opłacona.",
  "wallet.svc.melt_change_pending_body":
    "Mennica nie zwróciła jeszcze niewykorzystanej opłaty za trasowanie. Zostanie odebrana automatycznie przy następnym odświeżeniu i nic w międzyczasie nie ginie.",
  "wallet.svc.mint_did_not_pay":
    "Mennica nie opłaciła tej faktury. Twoje saldo bez zmian.",
  "wallet.svc.not_an_invoice": "To nie jest faktura Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Wklej fakturę bolt11 zaczynającą się od lnbc.",
  "wallet.svc.insufficient_for_invoice": "Za małe saldo na tę fakturę.",
  "wallet.svc.coins_raced_invoice_body":
    "Nic nie zostało pobrane, a faktura nie została opłacona. Spróbuj ponownie.",
  "wallet.svc.same_mint": "Wybierz inną mennicę docelową.",
  "wallet.svc.same_mint_body":
    "Źródło i cel to ta sama mennica, więc nie ma czego przenosić.",
  "wallet.svc.quote_failed_retried":
    "Wycena się nie powiodła, ponowiono scalanie",
  "wallet.svc.amount_unfit_retried": "Kwota nie pasowała, ponowiono scalanie",
  "wallet.svc.cannot_size": "Nie udało się ustalić wielkości tego przelewu.",
  "wallet.svc.insufficient_at_mint": "Za małe saldo w {mint}.",
  "wallet.svc.inexact_title":
    "Twoje monety nie złożą offline dokładnie {amount} {unit}.",
  "wallet.svc.inexact_detail":
    "Najmniejszy token, jaki możesz wysłać, to {spend} {unit}. Offline nie ma reszty, więc dodatkowe {extra} {unit} trafia do odbiorcy.",
  "wallet.svc.spend_changed":
    "Ta wysyłka kosztowałaby teraz {spend} {unit}, czyli więcej, niż zaakceptowano.",
  "wallet.svc.spend_changed_body":
    "Twoje monety zmieniły się w trakcie podejmowania decyzji. Nic nie wysłano. Spróbuj ponownie, żeby zobaczyć nową kwotę.",
  "wallet.svc.no_single_mint":
    "Żadna pojedyncza mennica nie trzyma {amount} {unit}. Ecasha z różnych mennic nie da się złączyć w jeden token: najpierw scal go w jednej mennicy albo wyślij w osobnych kwotach.",
  "wallet.svc.have_tried_send":
    "Masz {total} {unit}, a próbowałeś wysłać {amount}.",
  "wallet.svc.invoice_needs":
    "Ta faktura wymaga {total} {unit} razem z rezerwą na trasowanie, a ty masz {balance}.",
  "wallet.svc.nothing_to_move": "{mint} nie ma {unit} do przeniesienia.",
  "wallet.svc.consolidate_memo": "Scalanie z {mint}",
  "wallet.svc.cannot_size_detail":
    "Po opłatach za trasowanie w Lightning {from} nie przeniesie sensownej kwoty do {to}. Spróbuj zamiast tego przenieść konkretną mniejszą kwotę.",
  "wallet.svc.mint_cannot": "{mint} nie potrafi {action}.",
  "wallet.svc.no_nut": "Mennica nie ogłasza NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "Ta płatność wskazuje mennicę, z której nie korzystasz.",
  "wallet.svc.unknown_mint_body":
    "Dodaj tę mennicę sam, jeśli jej ufasz; nic nie jest realizowane w mennicy, której nie wybrałeś.",
  "wallet.svc.locked_undelivered":
    "Przypisane do ich klucza, ale jeszcze niedostarczone. Udostępnij token z tej transakcji, żeby ją dokończyć.",
  "wallet.svc.swap_lost":
    "Mennica nigdy nie dokończyła tej wymiany, więc nic pod nią nie wydano.",
  "wallet.svc.mint_lost":
    "Mennica wydała to doładowanie, ale nie udało się odtworzyć jego monet. Przywrócenie z frazy odzyskiwania je odzyska.",
  "wallet.svc.swap_unreadable":
    "Ta wymiana została zapisana w postaci, której ta wersja nie odtworzy.",
  "wallet.svc.lock_in_doubt": "Ta płatność mogła przejść albo nie.",
  "wallet.svc.lock_in_doubt_body":
    "Nic więcej nie wysłano. Monety są wstrzymane, dopóki mennica nie potwierdzi wyniku. Jeśli płatność przeszła, zablokowany token pojawi się w Aktywności do przekazania. Jeśli nie, monety wrócą.",
  "wallet.svc.send_spent_by_swap":
    "Te monety zostały wymienione z powrotem do twojego portfela, zanim token odebrano, więc nie da się go już odebrać. Kwota jest na twoim saldzie.",
  "wallet.svc.payment_in_doubt_body":
    "Monety są wstrzymane, dopóki mennica nie potwierdzi wyniku, co zostanie ponownie sprawdzone przy następnym odświeżeniu. Do tego czasu nie płać tej faktury ponownie.",
  "wallet.svc.mint_removed":
    "Usunięto tę mennicę, więc nie jest to już śledzone.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Zweryfikowany kodem QR",
  "contacts.qr.keys_unverified": "Klucze odebrane, niezweryfikowane",
  "contacts.qr.not_verified": "Jeszcze niezweryfikowany",
  "contacts.qr.message": "Wiadomość",
  "contacts.qr.add": "Dodaj kontakt",
  "contacts.qr.scan_title": "Zeskanuj kod QR",
  "contacts.qr.aim": "Wyceluj aparat w ich kod QR",
  "contacts.qr.add_desc":
    "Dotrzyj do kogoś, kogo nie ma w pobliżu w sieci mesh.",
  "contacts.qr.peer_id_hint":
    "Identyfikator peera ma 16 znaków. Kod kontaktu zaczyna się od airhop:.",
  "contacts.qr.or_scan": "albo zeskanuj ich kod QR",
  "contacts.qr.trust_note":
    "Tylko kod QR zeskanowany aparatem weryfikuje ich klucz. Wklejony kod niesie ich klucze, ale nie dowód, że pochodzi od nich.",
  "contacts.qr.peer_id": "Identyfikator peera albo kod kontaktu",
  "contacts.qr.peer_id_placeholder": "Wklej identyfikator albo kod kontaktu",
  "contacts.qr.scan_camera_a11y": "Zeskanuj kod QR aparatem",
  "contacts.qr.scan_camera_desc": "Użyj aparatu",
  "contacts.qr.upload_a11y": "Wgraj obraz kodu QR z galerii",
  "contacts.qr.upload": "Wgraj z galerii",
  "contacts.qr.upload_desc": "Wybierz zapisany obraz kodu QR",
  "contacts.qr.scan_a11y": "Dodaj kontakt, skanując kod QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Wklej 16-znakowy identyfikator peera, link airhop://peer/… albo kod kontaktu.",
  "contacts.scan.camera_label": "Dostęp do aparatu",
  "contacts.scan.camera_purpose": "zeskanować kod QR kontaktu",
  "contacts.scan.camera_needed":
    "Do skanowania potrzebny jest dostęp do aparatu. Nadal możesz dodać kogoś po identyfikatorze peera.",
  "contacts.scan.camera_failed":
    "Nie udało się uruchomić aparatu. Zamknij inne aplikacje aparatu i spróbuj ponownie.",
  "contacts.scan.photo_label": "Dostęp do zdjęć",
  "contacts.scan.photo_purpose": "zeskanować zapisany kod QR",
  "contacts.scan.photo_needed":
    "Do wybrania obrazu potrzebny jest dostęp do zdjęć. Nadal możesz dodać kogoś po identyfikatorze peera.",
  "contacts.scan.no_qr": "Nie znaleziono kodu QR Airhop na tym obrazie.",
  "contacts.scan.unreadable": "Nie udało się odczytać kodu QR z tego obrazu.",
  "contacts.scan.bitchat_expired":
    "Ten kod bitchat wygasł. Poproś, żeby otworzyli swój kod QR jeszcze raz.",
  "contacts.scan.tampered":
    "Ten kod QR jest nieprawidłowy: jego klucze nie przechodzą weryfikacji. Mógł zostać podmieniony.",
  "contacts.scan.key_conflict":
    "Masz już inny klucz dla tej osoby, więc nic się nie zmieniło. Aby go zastąpić, zeskanuj jej kod przy spotkaniu.",
  "contacts.scan.already_added": "Już jest w twoich kontaktach",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Czekanie na dostęp do aparatu…",
  "contacts.verify.camera_off": "Aparat jest wyłączony",
  "contacts.verify.open_settings": "Otwórz Ustawienia",
  "contacts.verify.verified": "Zweryfikowany",
  "contacts.verify.different": "Inny kontakt",
  "contacts.verify.scan_again": "Zeskanuj ponownie",
  "contacts.verify.failed": "Nie udało się zweryfikować",
  "contacts.verify.done": "Gotowe",
  "contacts.verify.title": "Zweryfikuj {name}",
  "contacts.verify.aim": "Wyceluj aparat w ich kod QR",
  "contacts.verify.camera_off_body":
    "Włącz dostęp do aparatu w Ustawieniach, żeby zweryfikować kodem QR.",
  "contacts.verify.match_body":
    "Klucz osoby {name} się zgadza. Możesz zaufać temu kontaktowi.",
  "contacts.verify.different_body":
    "Ten kod QR należy do kogoś innego. Poproś {name} o pokazanie własnego kodu.",
  "contacts.verify.tampered_body":
    "Ten kod QR wygląda na podmieniony: jego klucze nie przechodzą weryfikacji.",
  "contacts.verify.choose_title": "Jak chcesz to sprawdzić?",
  "contacts.verify.choose_body":
    "Oba sposoby potwierdzają, że klucze na tym telefonie naprawdę należą do {name}.",
  "contacts.verify.method_scan": "Zeskanuj ich kod",
  "contacts.verify.method_scan_sub": "Są tutaj z tobą",
  "contacts.verify.method_compare": "Porównajcie kod",
  "contacts.verify.method_compare_sub": "Odczytajcie go sobie przez telefon",
  "contacts.verify.no_keys":
    "Brak jeszcze kluczy do tego kontaktu. Napisz do nich albo zeskanuj ich kod, gdy się spotkacie.",
  "contacts.verify.compare_title": "Odczytajcie to sobie nawzajem",
  "contacts.verify.compare_body":
    "Przeczytaj swój kod osobie {name}, żeby sprawdziła go na swoim telefonie. Potem porównaj kod, który przeczyta, z jej kodem tutaj. Każde z was oznacza drugie jako zweryfikowane na własnym telefonie. bitchat nie pokazuje takich słów, więc zamiast tego zeskanuj ich kod.",
  "contacts.verify.your_code": "Twój kod",
  "contacts.verify.their_code": "Kod tej osoby",
  "contacts.verify.codes_match": "Kod tej osoby się zgadza",
  "contacts.verify.codes_differ": "Kod tej osoby się nie zgadza",
  "contacts.verify.codes_differ_body":
    "Klucze na tym telefonie mogą nie należeć do {name}. Zeskanuj ich kod osobiście, zanim zaufasz tej rozmowie.",
  "contacts.verify.compared_body":
    "Kod przeczytany przez {name} się zgadza, więc ta osoba jest zweryfikowana na tym telefonie. Ciebie weryfikuje na swoim.",

  // ---- Settings: shared chrome ----
  "settings.back": "Wstecz",
  "settings.opens_externally": "{label}, otwiera się poza aplikacją",
  "settings.share_peer_id": "Udostępnij swój identyfikator peera",
  "settings.share_id_short": "Udostępnij ID",
  "settings.share_app": "Udostępnij aplikację Airhop",
  "settings.share_app_short": "Udostępnij aplikację",
  "settings.share_app_dialog": "Pobierz Airhop",
  "settings.share_app_unsupported": "Nie da się udostępnić tej instalacji",
  "settings.share_app_unsupported_body":
    "Ta instalacja Airhop składa się z wielu plików i nie można jej udostępnić jako jednego pliku. Zamiast tego pobierz z GitHub Releases wersję z jednym plikiem.",
  "settings.peer_id_sheet.title": "Twój identyfikator peera",
  "settings.peer_id_sheet.copy": "Kopiuj identyfikator peera",
  "settings.peer_id_sheet.note":
    "Działa tylko wtedy, gdy oboje jesteście w zasięgu Bluetooth. Żeby ktoś mógł napisać do ciebie skądkolwiek, udostępnij zamiast tego swój kod QR.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Szukaj w ustawieniach…",
  "settings.search.a11y": "Szukaj w ustawieniach",
  "settings.search.close": "Zamknij wyszukiwanie",
  "settings.search.clear": "Wyczyść wyszukiwanie",
  "settings.search.hint":
    "Znajdź dowolne ustawienie po nazwie, gdziekolwiek jest.",
  "settings.search.no_results": "Brak ustawień dla „{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Ogólne",
  "settings.section.general_desc":
    "Funkcje opcjonalne, cofanie wysyłki, multimedia, reset",
  "settings.section.privacy": "Prywatność i bezpieczeństwo",
  "settings.section.privacy_desc":
    "Blokada Airhop, powiadomienia, zablokowani peerzy",
  "settings.section.network": "Sieć i przekaźniki",
  "settings.section.network_desc":
    "Internet zapasowo, przekaźniki Nostr, zgodność z bitchat",
  "settings.section.permissions": "Uprawnienia",
  "settings.section.permissions_desc":
    "Bluetooth, lokalizacja, powiadomienia, aparat, mikrofon",
  "settings.section.storage": "Pamięć i dane",
  "settings.section.diagnostics": "Diagnostyka",

  // ---- Settings: group headings ----
  "settings.group.transports": "Transporty",
  "settings.group.internet": "Internet",
  "settings.group.nearby": "W pobliżu",
  "settings.group.sync": "Synchronizacja",
  "settings.group.messages": "Wiadomości",
  "settings.group.local": "Lokalnie",
  "settings.group.media": "Multimedia",
  "settings.group.reset": "Reset",
  "settings.group.always_on": "Zawsze włączone",
  "settings.group.notifications": "Powiadomienia",
  "settings.group.lock": "Blokada aplikacji",
  "settings.group.blocked": "Zablokowani",
  "settings.group.theme": "Motyw",
  "settings.group.font": "Czcionka",
  "settings.group.language": "Język",
  "settings.section.diagnostics_desc": "Stan połączenia i urządzenia w pobliżu",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Łącza Bluetooth",
  "settings.diag.ble_links_desc":
    "Urządzenia, z którymi ten telefon jest połączony bezpośrednio",
  "settings.diag.lan": "Sieć lokalna",
  "settings.diag.lan_desc": "Telefony w jednej sieci Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Telefon do telefonu bez routera",
  "settings.diag.wifi_active": "Działa",
  "settings.diag.wifi_unsupported": "Nieobsługiwane na tym urządzeniu",
  "settings.diag.wifi_permission": "Zablokowane przez uprawnienie",
  "settings.diag.wifi_unavailable": "Chwilowo niedostępne",
  "settings.diag.wifi_unpaired": "Nic nie sparowano",
  "settings.diag.wifi_unknown": "Czekanie na radio",
  "settings.diag.relays": "Przekaźniki Nostr",
  "settings.diag.relays_desc":
    "Używane do kanałów lokalizacyjnych i zasięgu przez internet",
  "settings.diag.connected": "Połączono",
  "settings.diag.disconnected": "Brak połączenia",
  "settings.diag.peer_direct": "Łącze bezpośrednie",
  "settings.diag.peer_relayed": "Słyszany przez inne urządzenie",
  "settings.diag.peer_relay_direct": "Węzeł przekaźnikowy · Łącze bezpośrednie",
  "settings.diag.peer_relay_relayed":
    "Węzeł przekaźnikowy · Słyszany przez inne urządzenie",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Brak odczytu sygnału",
  "settings.diag.no_peers": "Nikogo w zasięgu",
  "settings.diag.gcs_size": "Rozmiar filtra",
  "settings.diag.gcs_size_desc":
    "Największy filtr synchronizacji wypuszczony w eter",
  "settings.diag.fpr": "Odsetek fałszywych trafień",
  "settings.diag.fpr_desc":
    "Jak często filtr twierdzi, że mamy pakiet, którego nam brakuje",
  "settings.diag.footnote":
    "Nic tutaj nie da się zmienić. Te wartości są ustalone, żeby Airhop pozostał zgodny z bitchat.",
  "settings.diag.share": "Udostępnij diagnostykę",
  "settings.diag.share_desc":
    "Szczegóły połączenia i ustawień do zgłoszenia błędu. Wiadomości, nazwy i klucze są wykluczone.",
  "settings.diag.share_fallback":
    "Nie udało się otworzyć udostępniania. Raport skopiowano zamiast tego.",
  "settings.section.storage_desc": "Zużycie i pamięć podręczna",
  "settings.section.appearance": "Wygląd",
  "settings.section.appearance_desc": "Motyw, czcionka i język",
  "settings.section.help": "Pomoc i opinie",
  "settings.section.help_desc": "Napisz do nas, zgłoś błąd albo przeczytaj FAQ",
  "settings.section.support": "Wsparcie",
  "settings.section.support_desc": "Pomóż utrzymać rozwój w toku",
  "settings.section.about": "O aplikacji",
  "settings.section.about_desc": "Wersja, lista zmian i kod źródłowy",

  // ---- Settings: general ----
  "settings.general.undo": "Cofanie wysyłki",
  "settings.general.undo_a11y": "Cofanie wysyłki: {value}",
  "settings.general.quality_a11y": "Ustaw jakość przesyłania na {value}",
  "settings.general.undo_desc":
    "Przytrzymuje wysłaną wiadomość przez chwilę, żebyś zdążył ją wycofać, zanim pójdzie dalej",
  "settings.general.undo_off_desc": "Wysyłaj od razu, bez cofania",
  "settings.general.undo_2": "2 sekundy",
  "settings.general.undo_2_desc": "Szybka szansa na wycofanie",
  "settings.general.undo_10": "10 sekund",
  "settings.general.undo_10_desc": "Najdłuższe okno",
  "settings.general.quality": "Jakość przesyłania",
  "settings.general.quality_desc":
    "Dotyczy zdjęć wysyłanych z aparatu albo z galerii. Każde zdjęcie i tak jest dopasowywane do sieci mesh.",
  "settings.general.quality_low": "Niska",
  "settings.general.quality_low_desc":
    "Najmniejsze zdjęcia, najszybsze do wysłania",
  "settings.general.quality_medium": "Średnia",
  "settings.general.quality_medium_desc": "Równowaga szczegółów i szybkości",
  "settings.general.quality_high": "Wysoka",
  "settings.general.quality_high_desc": "Zachowuje najwięcej szczegółów",
  "settings.general.show_media": "Pokazuj multimedia automatycznie",
  "settings.general.show_media_desc":
    "Zdjęcia i filmy pojawiają się w czacie albo czekają na dotknięcie",
  "settings.general.spam_filter": "Filtr spamu",
  "settings.general.spam_filter_desc":
    "Ukrywa publiczne wiadomości od osób, które piszą zbyt szybko, powtarzają się lub zalewają czat linkami. Wiadomości prywatne nigdy nie są filtrowane.",
  "settings.general.reset": "Zresetuj ustawienia",
  "settings.general.media_retention": "Przechowuj multimedia przez",
  "settings.general.media_retention_desc":
    "Zdjęcia, filmy, notatki głosowe i pliki są usuwane po wybranym czasie",
  "settings.general.media_retention_sheet":
    "Wybierz, jak długo multimedia zostają na tym urządzeniu. Usuniętych nie da się odzyskać.",
  "settings.general.retention_7_desc":
    "Najmniej zostaje po sobie. Najlepsze, jeśli ryzykiem jest sam telefon.",
  "settings.general.retention_14_desc":
    "Złoty środek na tydzień albo dwa bez zasięgu.",
  "settings.general.retention_30_desc":
    "Najdłużej utrzymuje wątki czytelnymi i najwięcej trzyma na dysku.",
  "settings.general.message_retention": "Znikające wiadomości",
  "settings.general.message_retention_default":
    "Domyślny licznik dla nowych czatów",
  "settings.general.message_retention_default_desc":
    "Dla nowych wiadomości bezpośrednich oraz dla pokojów, kanałów i grup na tym telefonie",
  "settings.general.message_retention_default_sheet":
    "Nowe wiadomości bezpośrednie zaczynają z tym licznikiem, a każda ze stron może go zmienić w czacie. Pokoje, kanały i grupy stosują go tylko na tym telefonie, licząc od nadejścia każdej wiadomości. Zrzutów ekranu nie da się zablokować, a płatności wysłane ci w wiadomości bezpośredniej zostają, dopóki ich nie odbierzesz.",
  "settings.general.message_retention_off_desc":
    "Wiadomości zostają, dopóki nie wyczyścisz czatu lub go nie opuścisz",
  "settings.general.message_retention_1_desc":
    "Zostawia najmniej, gdy ryzykiem jest sam telefon",
  "settings.general.message_retention_7_desc":
    "Tydzień na nadrobienie, potem znikają",
  "settings.general.message_retention_30_desc":
    "Najdłużej utrzymuje wątki do przeczytania",
  "settings.general.message_retention_confirm_title":
    "Usunąć starsze wiadomości?",
  "settings.general.message_retention_confirm_1":
    "Wiadomości z pokojów, kanałów, grup i czatów rozpoczętych z kanału lokalizacyjnego starsze niż 1 dzień zostaną teraz usunięte z tego telefonu razem z multimediami. Pozostałe wiadomości bezpośrednie zachowują własne liczniki. Tego nie da się cofnąć.",
  "settings.general.message_retention_confirm_7":
    "Wiadomości z pokojów, kanałów, grup i czatów rozpoczętych z kanału lokalizacyjnego starsze niż 7 dni zostaną teraz usunięte z tego telefonu razem z multimediami. Pozostałe wiadomości bezpośrednie zachowują własne liczniki. Tego nie da się cofnąć.",
  "settings.general.message_retention_confirm_30":
    "Wiadomości z pokojów, kanałów, grup i czatów rozpoczętych z kanału lokalizacyjnego starsze niż 30 dni zostaną teraz usunięte z tego telefonu razem z multimediami. Pozostałe wiadomości bezpośrednie zachowują własne liczniki. Tego nie da się cofnąć.",
  "settings.general.reset_desc":
    "Przywraca ustawieniom wartości domyślne, nie ruszając tożsamości, wiadomości, kontaktów ani portfela",
  "settings.general.reset_title": "Zresetować ustawienia?",
  "settings.general.reset_body":
    "Ustawienia wracają do wartości domyślnych, w tym wygląd, język, powiadomienia, cofanie wysyłki i łączność (brama, most mesh, przekaźniki). Blokada Airhop, czas przechowywania wiadomości i multimediów, przełącznik internetu, Tor i jego mostki oraz twój status pozostają bez zmian. Twoja tożsamość, wiadomości, kontakty i portfel pozostają nietknięte.",
  "settings.general.reset_confirm": "Zresetuj",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Forward secrecy",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet jest zawsze włączony dla wiadomości bezpośrednich",
  "settings.security.signed_packets": "Podpisane pakiety",
  "settings.security.signed_packets_desc":
    "Każdy pakiet jest podpisany kluczem Ed25519",
  "settings.security.hide_previews": "Ukryj podgląd w powiadomieniach",
  "settings.security.hide_previews_desc":
    "Trzyma nadawcę i treść z dala od ekranu blokady, który pokazuje je bez odblokowania",
  "settings.security.ring_alerts": "Alerty dzwonienia",
  "settings.security.ring_alerts_desc":
    "Główny przełącznik dzwonienia. Wyłączenie odrzuca natychmiast każde dzwonienie, niezależnie od tego, na co zezwoliłeś poszczególnym kontaktom.",
  "settings.security.background_notice": "Powiadomienie w tle",
  "settings.security.background_notice_desc":
    "Wycisz je lub ukryj. Alerty o wiadomościach pozostaną włączone.",
  "settings.security.no_blocked": "Brak zablokowanych peerów",
  "settings.security.no_blocked_desc":
    "Zablokowani peerzy nie mogą do ciebie pisać ani pojawiać się w zakładce Mesh",
  "settings.security.unblock_title": "Odblokuj tego peera",
  "settings.security.unblock": "Odblokuj",
  "settings.security.unblock_peer": "Odblokuj {name}",
  "settings.security.unblock_body":
    "{name} znów będzie mógł do ciebie pisać i pojawi się w zakładce Mesh, gdy będzie w pobliżu.",
  "settings.security.app_lock": "Blokuj Airhop",
  "settings.security.app_lock_desc":
    "Do otwarcia Airhop potrzebna będzie blokada ekranu telefonu (Face ID, odcisk palca lub kod). Jeśli blokada ekranu kiedyś zniknie, ta blokada sama się wyłączy, zamiast odciąć cię od aplikacji.",
  "settings.security.app_lock_auth_prompt":
    "Potwierdź, że to ty, aby włączyć blokadę aplikacji",
  "settings.security.app_lock_after": "Blokuj automatycznie",
  "settings.security.app_lock_after_desc":
    "Jak długo Airhop może być w tle, zanim znowu poprosi o odblokowanie.",
  "settings.security.lock_immediately": "Natychmiast",
  "settings.security.lock_after_1m": "Po 1 minucie",
  "settings.security.lock_after_5m": "Po 5 minutach",
  "settings.security.lock_after_30m": "Po 30 minutach",
  "settings.security.app_lock_no_screen_lock": "Najpierw ustaw blokadę ekranu",
  "settings.security.app_lock_no_screen_lock_body":
    "Blokada aplikacji otwiera Airhop za pomocą blokady ekranu samego telefonu, a ten telefon jej nie ma. Dodaj kod, PIN lub wzór w ustawieniach telefonu, a potem włącz tę opcję.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Internet zapasowo",
  "settings.network.internet_desc":
    "Kontynuuj przez przekaźniki Nostr, gdy peerzy w sieci mesh są poza zasięgiem",
  "settings.network.internet_off_title": "Wyłączyć internet?",
  "settings.network.internet_off_body":
    "Airhop będzie działać wyłącznie na Bluetooth. Przestaje kontaktować się z jakimkolwiek przekaźnikiem Nostr, a Tor, brama internetowa i most mesh wstrzymują działanie, dopóki internet nie zostanie ponownie włączony. Czat przez Bluetooth w pobliżu działa dalej.",
  "settings.network.turn_off": "Wyłącz",
  "settings.network.discovery": "Wykrywanie geoprzekaźników",
  "settings.network.discovery_desc":
    "Automatycznie wybieraj najbliższe przekaźniki dla komórki lokalizacji spośród ponad 300 rozproszonych przekaźników",
  "settings.network.discovery_needs_relay": "Najpierw dodaj własny przekaźnik",
  "settings.network.discovery_needs_relay_body":
    "To automatyczne wykrywanie kieruje Airhop do najbliższych przekaźników. Wyłączenie go ma sens dopiero wtedy, gdy poniżej przypniesz własne przekaźniki, więc dodaj najpierw przynajmniej jeden.",
  "settings.network.custom_only_title": "Używać tylko własnych przekaźników?",
  "settings.network.custom_only_body":
    "Kanały lokalizacyjne i most mesh przestaną automatycznie wybierać najbliższe przekaźniki i będą korzystać wyłącznie z dodanych przez ciebie. Może to zmniejszyć zasięg i możesz przestać spotykać użytkowników aplikacji bitchat, którzy zbierają się na najbliższych przekaźnikach.",
  "settings.network.custom": "Własne przekaźniki",
  "settings.network.custom_desc":
    "Dodaj własne przekaźniki dla kanałów lokalizacyjnych i mostu mesh",
  "settings.network.dm_relays": "Przekaźniki wiadomości",
  "settings.network.dm_relays_desc":
    "Wiadomości bezpośrednie i kanały prywatne zawsze korzystają z tych. Własne przekaźniki tego nie zmieniają.",
  "settings.network.discovery_back_on":
    "Wykrywanie geoprzekaźników znów włączone",
  "settings.network.discovery_back_on_body":
    "To był twój ostatni własny przekaźnik. Kanały lokalizacyjne potrzebują gdzieś publikować, więc Airhop znów automatycznie wybiera najbliższe przekaźniki.",
  "settings.network.add_relay": "Dodaj przekaźnik",
  "settings.network.remove_relay": "Usuń {url}",
  "settings.network.add_short": "Dodaj",
  "settings.network.relay_duplicate":
    "Ten przekaźnik już jest na twojej liście.",
  "settings.network.relay_invalid":
    "Podaj prawidłowy adres przekaźnika, np. relay.example.com. Port jest potrzebny tylko wtedy, gdy przekaźnik nie używa domyślnego. Adresy IP i nazwy lokalne są niedozwolone.",
  "settings.network.lan": "Sieć lokalna",
  "settings.network.lan_desc":
    "Docieraj do osób w tej samej sieci Wi-Fi, także między iPhone'em a Androidem. Inne urządzenia w sieci widzą, że używasz Airhop.",
  "settings.network.lan_searching": "Brak urządzeń Airhop w tej sieci",
  "settings.network.lan_active": "Połączono w tej sieci",
  "settings.network.lan_unavailable": "Brak połączenia z siecią Wi-Fi",
  "settings.network.lan_permission":
    "Dostęp do sieci lokalnej jest wyłączony dla Airhop",
  "settings.network.lan_unsupported": "Niedostępne na tym urządzeniu",
  "settings.network.lan_foreground":
    "Zatrzymuje się, gdy Airhop działa w tle. Bluetooth działa dalej.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Szybszy transfer zdjęć i plików między dwoma telefonami na tej samej platformie. Bluetooth i tak przenosi wszystko.",
  "settings.network.wifi_unstable":
    "Wstrzymane. Ciągle zakłócało Wi-Fi w tym telefonie. Wyłącz i włącz, aby spróbować ponownie.",
  "settings.network.wifi_pair": "Parowanie",
  "settings.network.wifi_paired": "Sparowane urządzenia",
  "settings.network.wifi_pair_find": "Znajdź urządzenie",
  "settings.network.wifi_pair_find_desc":
    "Poszukaj pobliskiego iPhone'a, który się pokazuje. Oba telefony potrzebują iOS 26 lub nowszego.",
  "settings.network.wifi_pair_show": "Pokaż tego iPhone'a",
  "settings.network.wifi_pair_show_desc":
    "Pozwól pobliskiemu iPhone'owi znaleźć ten. Jedna osoba szuka, druga się pokazuje, w tym samym czasie.",
  "settings.network.wifi_pair_find_action": "Wybierz pobliskiego iPhone'a",
  "settings.network.wifi_pair_show_action": "Uczyń tego iPhone'a wykrywalnym",
  "settings.network.wifi_pair_unavailable":
    "Wi-Fi Aware jest teraz niedostępne",
  "settings.network.wifi_pair_forget": "Usuń sparowanie w aplikacji Ustawienia",
  "settings.network.bitchat": "Zgodność z bitchat",
  "settings.network.bitchat_desc":
    "Ta sama sieć mesh BLE co w bitchat, w pełni współdziałająca. To jest zawsze włączone i nie da się tego wyłączyć.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Działaj w tle",
  "settings.conn.background_desc":
    "Utrzymuj sieć mesh, gdy Airhop jest zamknięty",
  "settings.conn.background_on_title": "Utrzymywać sieć mesh?",
  "settings.conn.background_on_body":
    "Airhop dalej przekazuje i odbiera, gdy jest zamknięty, więc wiadomości docierają, gdy cię nie ma. Android pokazuje w tym czasie stałe powiadomienie.",
  "settings.conn.background_off_title":
    "Zatrzymać sieć mesh po zamknięciu Airhop?",
  "settings.conn.background_off_body":
    "Wiadomości będą docierać tylko wtedy, gdy Airhop jest otwarty, a ten telefon przestanie przekazywać dla ludzi w pobliżu. Stałe powiadomienie znika.",
  "settings.conn.autostart": "Uruchamiaj automatycznie",
  "settings.conn.autostart_desc":
    "Uruchamia sieć ponownie po restarcie telefonu",
  "settings.conn.autostart_on_title": "Uruchamiać Airhop po restarcie?",
  "settings.conn.autostart_on_body":
    "Airhop uruchomi się sam i ponownie dołączy do sieci przy następnym restarcie telefonu, bez żadnego powiadomienia, dopóki to nie nastąpi. Niektórzy producenci telefonów blokują to, jeśli nie zezwolisz na to również we własnych ustawieniach baterii.",
  "settings.conn.autostart_off_title": "Przestać uruchamiać po restarcie?",
  "settings.conn.autostart_off_body":
    "Airhop pozostanie zamknięty po restarcie telefonu, dopóki sam go nie otworzysz.",
  "settings.conn.live_voice": "Głos na żywo",
  "settings.conn.live_voice_desc":
    "Rozmawiaj z ludźmi w pobliżu jak przez krótkofalówkę",
  "settings.conn.live_voice_on_title": "Włączyć głos na żywo?",
  "settings.conn.live_voice_on_body":
    "Przytrzymanie mikrofonu wysyła twój głos do wszystkich w zasięgu Bluetooth na bieżąco, a ich głos odtwarza się w twoim telefonie. Gdy go puścisz, to samo nagranie zostanie też wysłane jako notatka głosowa.",
  "settings.conn.live_voice_off_title": "Wyłączyć głos na żywo?",
  "settings.conn.live_voice_off_body":
    "Przytrzymanie mikrofonu nagrywa zamiast tego notatkę głosową. Wysyła się po puszczeniu i nikt jej nie usłyszy, dopóki jej nie odtworzy.",
  "settings.conn.live_video": "Wideo na żywo",
  "settings.conn.live_video_desc":
    "Transmituj kamerę do osób w pobliżu i oglądaj ich transmisje",
  "settings.conn.live_video_on_title": "Włączyć wideo na żywo?",
  "settings.conn.live_video_on_body":
    "Możesz nadawać na żywo z kamery do osób w zasięgu Bluetooth, a ich transmisje pojawią się w twoich czatach i zostaną nagrane na tym telefonie.",
  "settings.conn.live_video_off_title": "Wyłączyć wideo na żywo?",
  "settings.conn.live_video_off_body":
    "Nie możesz już nadawać na żywo, a transmisje innych nie są pokazywane ani nagrywane. Krótka i tak dotrze jako zwykłe wideo.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Trasowanie przez Tor",
  "settings.conn.tor_desc":
    "Kieruj ruch Nostr przez Tor dla większej prywatności",
  "settings.conn.tor_on_title": "Kierować ruch Nostr przez Tor?",
  "settings.conn.tor_on_body":
    "Przekaźniki przestają widzieć twój adres IP. Łączenie trwa dłużej, a wiadomości docierają wolniej. Bluetooth pozostaje bez zmian.",
  "settings.conn.tor_off_title": "Wyłączyć trasowanie przez Tor?",
  "settings.conn.tor_off_body":
    "Ruch Nostr wraca na zwykłe połączenie, więc przekaźniki znów widzą twój adres IP. Bluetooth tak czy inaczej pozostaje bez zmian.",
  "settings.conn.tor_unavailable":
    "Trasowanie przez Tor jest niedostępne w tej kompilacji.",
  "settings.conn.tor_timeout":
    "Tor jeszcze się nie połączył. Zostaje włączony i próbuje dalej; zakładka Mesh powie, kiedy trasuje ruch albo czy ta sieć go blokuje.",
  "settings.conn.tor_failed":
    "Nie udało się uruchomić Tor. Spróbuj ponownie za chwilę.",
  "settings.conn.tor_bad_bridges":
    "Tor nie mógł użyć tych linii mostków. Sprawdź je albo wybierz inne połączenie.",
  "settings.conn.tor_port_busy":
    "Port potrzebny Tor zajmuje inna aplikacja, często inna aplikacja z Tor. Zamknij ją i spróbuj ponownie.",
  "settings.tor.status": "Status Tor",
  "settings.tor.connection": "Połączenie",
  "settings.tor.mode_off": "Bezpośrednie",
  "settings.tor.mode_off_desc":
    "Łączy się bezpośrednio z Tor. Najszybsze, ale każdy obserwujący tę sieć zobaczy, że używasz Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Ukrywa, że używasz Tor, i działa tam, gdzie mostki są blokowane. Łączy się najwolniej.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Ukrywa, że używasz Tor. Szybsze niż Snowflake, ale te mostki są publiczne i część sieci je blokuje.",
  "settings.tor.mode_custom": "Własne mostki",
  "settings.tor.mode_custom_desc":
    "Użyj linii mostków obfs4 lub WebTunnel z bridges.torproject.org. Spróbuj tego, gdy inne zawiodą.",
  "settings.tor.custom_placeholder": "Wklej jedną linię mostka w wierszu",
  "settings.tor.custom_apply_hint": "Dotknij poza polem, aby połączyć.",
  "settings.tor.custom_empty": "Najpierw dodaj co najmniej jedną linię mostka.",
  "settings.tor.recovered":
    "Tor poprzednim razem nie zakończył uruchamiania, więc ruch internetowy jest wstrzymany. Spróbuj ponownie albo wyłącz Tor, żeby połączyć się bez niego.",
  "settings.tor.retry": "Spróbuj ponownie",
  "settings.conn.mint_clearnet": "Zezwól na ruch do mennicy przez otwartą sieć",
  "settings.conn.mint_clearnet_desc":
    "Tor na iOS obejmuje tylko Nostr. Zostaw wyłączone, żeby blokować zapytania do mennicy; ecash przez sieć mesh działa tak czy inaczej.",
  "settings.conn.gateway": "Brama internetowa",
  "settings.conn.gateway_desc":
    "Użycz swojego połączenia telefonowi bez internetu w pobliżu, żeby wciąż sięgał kanałów lokalizacyjnych",
  "settings.conn.gateway_on_title": "Włączyć bramę internetową?",
  "settings.conn.gateway_on_body":
    "Telefony w pobliżu bez własnego połączenia będą wysyłać i odbierać wiadomości z kanałów lokalizacyjnych przez twoje. Zużywa to twój transfer i baterię. Te wiadomości to publiczne wpisy podpisane przez ich autorów, więc możesz czytać to, co przez ciebie przechodzi, ale nie możesz tego zmienić.",
  "settings.conn.gateway_off_title": "Wyłączyć bramę internetową?",
  "settings.conn.gateway_off_body":
    "Telefony bez internetu w pobliżu przestaną sięgać kanałów lokalizacyjnych przez twoje. Twoje własne wiadomości pozostają bez zmian.",
  "settings.conn.bridge": "Most mesh",
  "settings.conn.bridge_desc":
    "Połącz publiczny czat #bluetooth tej okolicy z inną grupą poza zasięgiem Bluetooth przez internet",
  "settings.conn.bridge_on_title": "Włączyć most mesh?",
  "settings.conn.bridge_on_body":
    "Twoje publiczne wiadomości #bluetooth będą publikowane w twojej dzielnicy przez internet, więc ludzie poza zasięgiem Bluetooth będą mogli je czytać. Twój telefon będzie też przenosić wiadomości z mostu dla telefonów w pobliżu, korzystając z twojego transferu. Wiadomości prywatne nigdy nie idą przez most, a „tylko w pobliżu” zatrzymuje pojedynczą wiadomość lokalnie.",
  "settings.conn.bridge_off_title": "Wyłączyć most mesh?",
  "settings.conn.bridge_off_body":
    "Twoje publiczne wiadomości #bluetooth znów zostają w zasięgu Bluetooth, a twój telefon przestaje przenosić wiadomości z mostu dla innych. Wiadomości, które most w pobliżu przynosi przez Bluetooth, nadal będą się tu pojawiać.",
  "settings.conn.bridge_needs_location": "Most mesh potrzebuje lokalizacji",
  "settings.conn.bridge_needs_location_desc":
    "Znajduje twoją dzielnicę na podstawie ustalenia pozycji. Przyznaj lokalizację, żeby zacząć mostkowanie.",
  "settings.conn.grant_location": "Przyznaj uprawnienie do lokalizacji",
  "settings.conn.grant_short": "Przyznaj",
  "settings.conn.internet_off": "Internet jest wyłączony",
  "settings.conn.internet_off_desc":
    "Tor, most i brama korzystają z internetu. Włącz Internet zapasowo w sekcji Sieć, żeby ich używać.",
  "settings.conn.turn_on": "Włącz",
  "settings.conn.turn_off": "Wyłącz",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Znajduje urządzenia w pobliżu i przekazuje wiadomości między nimi. Bez tego sieć mesh nie zadziała.",
  "settings.permissions.location": "Lokalizacja",
  "settings.permissions.location_desc":
    "Otwiera kanały okolicy. Bez niej te kanały pozostają zamknięte, a sieć mesh na Bluetooth działa normalnie.",
  "settings.permissions.notifications": "Powiadomienia",
  "settings.permissions.notifications_desc":
    "Dostajesz alerty o nowych wiadomościach, gdy Airhop nie jest na ekranie. Bez nich zobaczysz je dopiero po otwarciu Airhop.",
  "settings.permissions.camera": "Aparat",
  "settings.permissions.camera_desc":
    "Skanuje kody QR i robi zdjęcia albo filmy do wysłania. Bez niego nadal możesz udostępniać multimedia z galerii.",
  "settings.permissions.photos": "Zdjęcia",
  "settings.permissions.photos_desc":
    "Wysyła zdjęcia z galerii i zapisuje odebrane multimedia. Bez tego nadal możesz robić i wysyłać nowe zdjęcia aparatem.",
  "settings.permissions.microphone": "Mikrofon",
  "settings.permissions.microphone_desc":
    "Nagrywa i wysyła notatki głosowe albo obsługuje głos na żywo. Bez niego notatki głosowe i głos na żywo nie zadziałają.",
  "settings.permissions.allow": "Zezwól na to uprawnienie",
  "settings.permissions.open_settings":
    "Otwórz ustawienia systemu, żeby zmienić to uprawnienie",
  "settings.permissions.system": "System",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Ruch w sieci mesh",
  "settings.storage.storage_usage": "Zużycie pamięci",
  "settings.storage.storage_usage_desc":
    "Wiadomości, ecash i załączniki w pamięci podręcznej",
  "settings.storage.session_usage":
    "Ta sesja · wysłano {sent}, odebrano {received}",
  "settings.storage.cache": "Pamięć podręczna",
  "settings.storage.cache_desc": "{size} załączników",
  "settings.storage.clear_cache": "Wyczyść pamięć podręczną załączników",
  "settings.storage.clear": "Wyczyść",
  "settings.storage.clear_title": "Wyczyścić multimedia z pamięci podręcznej?",
  "settings.storage.clear_body":
    "Zdjęcia, filmy, notatki głosowe i pliki znikają z tego urządzenia, zarówno wysłane, jak i odebrane. Nie da się ich pobrać ponownie: ich dymki to powiedzą, a ty możesz poprosić nadawcę o ponowne wysłanie. Wiadomości i portfel pozostają nietknięte.",
  "settings.storage.cleared": "Pamięć podręczna wyczyszczona",
  "settings.storage.freed": "Zwolniono {size}.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Ustaw wygląd na {value}",
  "settings.font.set_a11y": "Ustaw czcionkę o stałej szerokości na {value}",
  "settings.font.system": "Systemowa",
  "settings.font.system_desc":
    "Używa domyślnej czcionki o stałej szerokości z twojego urządzenia",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Nowoczesna i łatwa do czytania",
  "settings.language.en": "angielski",
  "settings.language.am": "amharski",
  "settings.language.ar": "arabski",
  "settings.language.bn": "bengalski",
  "settings.language.my": "birmański",
  "settings.language.zh_hans": "chiński (uproszczony)",
  "settings.language.zh_hant": "chiński (tradycyjny)",
  "settings.language.nl": "niderlandzki",
  "settings.language.fil": "filipiński",
  "settings.language.fr": "francuski",
  "settings.language.ka": "gruziński",
  "settings.language.de": "niemiecki",
  "settings.language.hi": "hindi",
  "settings.language.id": "indonezyjski",
  "settings.language.it": "włoski",
  "settings.language.ja": "japoński",
  "settings.language.ko": "koreański",
  "settings.language.mg": "malgaski",
  "settings.language.ms": "malajski",
  "settings.language.ne": "nepalski",
  "settings.language.fa": "perski",
  "settings.language.pl": "polski",
  "settings.language.pt_br": "portugalski (Brazylia)",
  "settings.language.pt_pt": "portugalski (Portugalia)",
  "settings.language.pa": "pendżabski",
  "settings.language.ru": "rosyjski",
  "settings.language.es": "hiszpański",
  "settings.language.sw": "suahili",
  "settings.language.sv": "szwedzki",
  "settings.language.ta": "tamilski",
  "settings.language.th": "tajski",
  "settings.language.tr": "turecki",
  "settings.language.uk": "ukraiński",
  "settings.language.ur": "urdu",
  "settings.language.vi": "wietnamski",
  "settings.language.pseudo": "pseudojęzyk",
  "settings.language.soon": "Wkrótce",
  "settings.language.soon_a11y": "{value}, wkrótce",
  "settings.language.set_a11y": "Ustaw język na {value}",
  "settings.language.pending": "Po następnym otwarciu",
  "settings.language.pending_a11y":
    "{value}, zadziała przy następnym otwarciu Airhop",
  "settings.language.phone": "Język telefonu",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Otwórz ponownie",
  "settings.language.rtl_title": "Otwórz Airhop ponownie, żeby dokończyć",
  "settings.language.rtl_body":
    "Przejście na {value} zmienia kierunek czytania, a Airhop może zmienić kierunek tylko przy starcie. Zamknij aplikację i otwórz ją ponownie, żeby dokończyć zmianę. Nic nie ginie, a twoja sieć mesh zostaje połączona, dopóki tego nie zrobisz.",
  "settings.theme.light": "Jasny",
  "settings.theme.light_desc": "Zawsze używaj jasnej palety",
  "settings.theme.dark": "Ciemny",
  "settings.theme.dark_desc": "Zawsze używaj ciemnej palety",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Dostępny",
  "settings.status.online_desc": "Wykrywalny, rozgłasza i skanuje",
  "settings.status.away": "Niedostępny",
  "settings.status.away_desc":
    "Sieć mesh wstrzymana, brak skanowania i rozgłaszania",
  "settings.status.invisible": "Niewidoczny",
  "settings.status.invisible_desc":
    "Nie rozgłasza przez Bluetooth, ale telefony, z którymi ten telefon łączy się przez Bluetooth lub Wi-Fi, nadal cię widzą",
  "settings.status.title": "Status",
  "settings.status.set_a11y": "Ustaw status na {value}",
  "settings.status.edit": "Zmień status",
  "settings.status.desc": "Wybierz, jak bardzo jesteś widoczny w sieci mesh.",
  "settings.transfer.identity": "Tożsamość i klucze",
  "settings.transfer.identity_desc":
    "Twój identyfikator peera, nazwa i kontakty",
  "settings.transfer.chats": "Czaty i historia",
  "settings.transfer.chats_desc":
    "Rozmowy, grupy i kanały, do których dołączyłeś",
  "settings.transfer.chats_without": "Twoje pokoje i grupy, bez wiadomości",
  "settings.transfer.wallet": "Saldo portfela",
  "settings.transfer.wallet_desc": "Ecash i historia transakcji",
  "settings.transfer.title": "Przenieś na nowy telefon",
  "settings.transfer.desc":
    "Przenieś tożsamość, czaty i portfel na inne urządzenie",
  "settings.transfer.intro":
    "Na nowym telefonie otwórz Airhop i wybierz Przenieś z innego telefonu. Oba telefony muszą być w tej samej sieci Wi-Fi lub na hotspocie, internet nie jest potrzebny.",
  "settings.transfer.erase_note":
    "Gdy nowy telefon otrzyma wszystko, ten telefon zostanie wyczyszczony. Zdjęcia i pliki nie są przenoszone.",
  "settings.transfer.auth_prompt":
    "Potwierdź, że to ty, aby przenieść swoją tożsamość",
  "settings.transfer.scan_title": "Zeskanuj kod na nowym telefonie",
  "settings.transfer.aim": "Skieruj aparat na kod na nowym telefonie",
  "settings.transfer.wrong_code":
    "To kod kontaktu. Zeskanuj kod na nowym telefonie.",
  "settings.transfer.camera_off_body":
    "Włącz dostęp do aparatu w Ustawieniach, żeby zeskanować kod na nowym telefonie.",
  "settings.transfer.confirm_title": "Przenieść na ten telefon?",
  "settings.transfer.verify_body":
    "Nowy telefon powinien pokazywać te same słowa. Wszystko stąd trafi na niego, a potem ten telefon zostanie wyczyszczony.",
  "settings.transfer.confirm_cta": "Przenieś",
  "settings.transfer.waiting_confirm": "Potwierdź na nowym telefonie",
  "settings.transfer.connecting": "Łączenie z nowym telefonem",
  "settings.transfer.connecting_hint":
    "Jeśli ten telefon zapyta o wyszukiwanie urządzeń w sieci lokalnej, zezwól na to.",
  "settings.transfer.sending": "Przenoszenie {percent}%",
  "settings.transfer.keep_open":
    "Nie zamykaj Airhop na żadnym z telefonów, dopóki to się nie skończy.",
  "settings.transfer.finishing": "Kończenie na nowym telefonie",
  "settings.transfer.erasing": "Czyszczenie tego telefonu",
  "settings.transfer.done_title": "Przeniesiono",
  "settings.transfer.done_body":
    "Twoja tożsamość jest teraz na nowym telefonie, a ten telefon został wyczyszczony.",
  "settings.transfer.failed_title": "Przenoszenie nie zostało ukończone",
  "settings.transfer.failed_unreachable":
    "Nie udało się połączyć z nowym telefonem. Połącz oba telefony z tą samą siecią Wi-Fi albo włącz hotspot na jednym i połącz z nim drugi.",
  "settings.transfer.failed_permission":
    "Airhop potrzebuje dostępu do sieci lokalnej, aby połączyć się z nowym telefonem. Zezwól na to w Ustawieniach i spróbuj ponownie.",
  "settings.transfer.failed_wrong_phone":
    "Odpowiedział inny telefon niż ten, którego kod zeskanowano.",
  "settings.transfer.failed_incompatible":
    "Na nowym telefonie działa starsza wersja Airhop. Zaktualizuj go i spróbuj ponownie.",
  "settings.transfer.failed_cancelled":
    "Przenoszenie anulowano na nowym telefonie.",
  "settings.transfer.failed_storage":
    "Nowy telefon nie zdołał zapisać wszystkiego.",
  "settings.transfer.failed_interrupted":
    "Połączenie zostało przerwane, zanim wszystko zostało wysłane.",
  "settings.transfer.unchanged":
    "Nic nie zostało przeniesione, a ten telefon działa jak dotąd.",
  "settings.transfer.unconfirmed_title": "Czy przenoszenie się zakończyło?",
  "settings.transfer.unconfirmed_body":
    "Ten telefon stracił kontakt z nowym, zanim ten potwierdził odbiór. Jeśli nowy telefon pokazuje twoją nazwę, wyczyść ten telefon. Jeśli nie, dalej używaj tego i spróbuj ponownie.",
  "settings.transfer.erase_cta": "Wyczyść ten telefon",
  "settings.transfer.keep_cta": "Nadal używaj tego telefonu",
  "settings.qr.permission_label": "Dostęp do zdjęć",
  "settings.qr.permission_purpose": "zapisać twój kod QR",
  "settings.qr.saved": "Zapisano",
  "settings.qr.saved_body": "Kod QR zapisany w galerii zdjęć.",
  "settings.qr.save_failed": "Nie udało się zapisać",
  "settings.qr.save_failed_body":
    "Nie udało się zapisać kodu QR. Spróbuj ponownie.",
  "settings.qr.share_message": "Dodaj mnie w Airhop",
  "settings.qr.share_body":
    "Dodaj mnie w Airhop — prywatne wiadomości w sieci mesh, działające przede wszystkim offline.",
  "settings.qr.show_short": "Pokaż QR",
  "settings.qr.title": "Twój kod QR",
  "settings.qr.note":
    "Zawiera twoje klucze publiczne, dzięki którym inni mogą napisać do ciebie skądkolwiek. Udostępniaj go tylko osobom, którym ufasz. Nie zmieni się, dopóki nie wyczyścisz swojej tożsamości.",
  "settings.qr.code_label": "Kod kontaktu",
  "settings.qr.copy_code": "Kopiuj kod kontaktu",
  "settings.qr.share": "Udostępnij kod QR",
  "settings.qr.share_short": "Udostępnij QR",
  "settings.qr.download": "Pobierz kod QR",
  "settings.qr.download_short": "Pobierz QR",
  "settings.qr.show": "Pokaż kod QR",
  "settings.wipe.trigger": "Uruchom awaryjne czyszczenie",
  "settings.wipe.trigger_desc":
    "Trzykrotne dotknięcie czyści natychmiast, bez potwierdzania",
  "settings.wipe.title": "Awaryjne czyszczenie",
  "settings.wipe.now": "Wyczyść teraz",
  "settings.wipe.desc":
    "Natychmiast niszczy wszystkie klucze, wiadomości i ecash",
  "settings.wipe.body":
    "To natychmiast zniszczy wszystkie twoje klucze, wiadomości i ecash. Nie da się tego cofnąć. Zdjęcia zapisane w galerii zostaną tam.",
  "settings.wipe.in_progress": "Czyszczenie",
  "settings.wipe.in_progress_body":
    "Niszczenie kluczy, wiadomości i plików. Trwa to kilka sekund i kończy się samo, nawet gdy aplikacja zostanie zamknięta.",
  "settings.wipe.keys_failed": "Nie udało się zniszczyć kluczy",
  "settings.wipe.keys_failed_body":
    "Twoje wiadomości, kontakty i portfel zniknęły, ale urządzenie nie chciało wydać twoich kluczy. Odblokuj urządzenie, a potem otwórz Airhop ponownie, żeby dokończyć czyszczenie.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Napisz do nas",
  "settings.help.contact_a11y": "Wyślij e-mail na {address}",
  "settings.help.bug": "Zgłoś błąd",
  "settings.help.bug_desc": "Załóż zgłoszenie w serwisie GitHub",
  "settings.help.bug_a11y": "Zgłoś błąd w serwisie GitHub",
  "settings.help.faq": "Najczęstsze pytania",
  "settings.help.faq_desc": "Odpowiedzi na typowe pytania",
  "settings.help.faq_a11y": "Otwórz FAQ",
  "settings.help.terms_desc": "Jak można korzystać z Airhop",
  "settings.help.terms_a11y": "Otwórz regulamin",
  "settings.help.privacy_desc": "Czego nie zbieramy",
  "settings.help.privacy_a11y": "Otwórz politykę prywatności",

  // ---- Settings: support ----
  "settings.support.card": "Karta albo UPI",
  "settings.support.card_desc":
    "Bankowość internetowa i portfele, na całym świecie",
  "settings.support.card_a11y":
    "Wesprzyj kartą, przez UPI, bankowość internetową albo portfel",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Co miesiąc albo jednorazowo, bez prowizji platformy",
  "settings.support.sponsors_a11y": "Wesprzyj przez GitHub Sponsors",
  "settings.support.note":
    "Buduję Airhop po godzinach. Nie ma inwestorów ani reklam. Jeśli aplikacja ci się przydaje, wpłata bardzo pomaga utrzymać rozwój w toku. Każda funkcja i tak zostaje darmowa.",

  // ---- Settings: about and version ----
  "settings.about.version": "Wersja",
  "settings.about.version_desc": "Bieżące wydanie",
  "settings.about.version_a11y": "Pokaż wersję i sprawdź aktualizacje",
  "settings.about.release_notes": "Informacje o wydaniu",
  "settings.about.release_notes_desc": "Co nowego w najnowszym wydaniu",
  "settings.about.release_notes_a11y":
    "Otwórz najnowsze informacje o wydaniu w serwisie GitHub",
  "settings.about.source": "Kod źródłowy",
  "settings.about.source_a11y": "Otwórz kod źródłowy w serwisie GitHub",
  "settings.about.licenses": "Licencje otwartego oprogramowania",
  "settings.about.open_repo": "Otwórz repozytorium {name}",
  "settings.about.licenses_desc":
    "Pakiety otwartego oprogramowania od innych twórców",
  "settings.about.licenses_a11y": "Pokaż licencje innych twórców",
  "settings.version.codename": "Nazwa kodowa",
  "settings.version.checking": "Sprawdzanie",
  "settings.version.check": "Sprawdź aktualizacje",
  "settings.version.checking_title": "Sprawdzanie aktualizacji",
  "settings.version.up_to_date": "Masz najnowszą wersję.",
  "settings.version.release_notes": "Pokaż informacje o wydaniu",
  "settings.version.credit": "Zrobione z {heart} przez {author}",
  "settings.version.heart_a11y": "miłością",
  "settings.version.number": "Wersja {version}",
  "settings.version.update_to": "Zaktualizuj do {version}",
  "settings.version.update_to_a11y": "Zaktualizuj do wersji {version}",
  "settings.version.released_under": "Wydane na licencji {license}",
  "settings.version.notes_a11y": "Pokaż informacje o wydaniu wersji {version}",
  "settings.version.tor_paused":
    "Sprawdzanie aktualizacji jest wstrzymane, gdy Tor jest włączony, żeby nie ujawniło twojego IP. Zajrzyj na stronę wydań w przeglądarce.",
  "settings.version.internet_off":
    "Aktualizacje są wstrzymane, gdy internet jest wyłączony. Włącz {setting} w Ustawieniach.",
  "settings.version.check_failed":
    "Nie udało się sprawdzić aktualizacji. Sprawdź połączenie i spróbuj ponownie.",
  "settings.version.downloading": "Pobieranie {percent}%",
  "settings.version.install": "Zainstaluj",
  "settings.version.download_failed":
    "Pobieranie nie powiodło się. Sprawdź połączenie i spróbuj ponownie.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} ma {size}, ponad limit {cap}.",
  "transfer.failed.malformed":
    "Załącznik dotarł uszkodzony i nie dało się go otworzyć. Poproś o ponowne wysłanie.",
  "transfer.failed.unsupported_type":
    "Załącznik dotarł w formacie, którego ta aplikacja nie otworzy.",
  "transfer.failed.type_mismatch":
    "Załącznik został odrzucony: jego zawartość nie zgadza się z deklarowanym typem pliku.",
  "transfer.failed.storage":
    "Załącznik dotarł, ale nie dało się go zapisać. Sprawdź wolne miejsce.",
  "transfer.badge.waiting": "Czekanie · {name}",
  "transfer.badge.sending": "Wysyłanie: {name}",
  "transfer.badge.receiving": "Odbieranie: {name}",
  "transfer.kind.photo": "Zdjęcie",
  "transfer.kind.video": "Wideo",
  "transfer.kind.voice": "Notatka głosowa",
  "transfer.this.photo": "To zdjęcie",
  "transfer.this.video": "To wideo",
  "transfer.this.voice": "Ta notatka głosowa",
  "transfer.this.file": "Ten plik",
  "transfer.kind.document": "Dokument",
  "transfer.kind.voice_preview": "Notatka głosowa",
  "transfer.kind.photo_preview": "Zdjęcie",
  "transfer.kind.video_preview": "Wideo",
  "transfer.kind.document_preview": "Dokument",

  // ---- System notifications ----
  "notif.channel.messages": "Wiadomości",
  "notif.channel.nearby": "Peerzy w pobliżu",
  "notif.channel.nearby_desc":
    "Sporadyczna informacja, gdy sieć mesh znajdzie ludzi w zasięgu Bluetooth.",
  "notif.channel.ring": "Dzwonienie",
  "notif.channel.ring_desc":
    "Alerty od kontaktów, którym zezwoliłeś na dzwonienie do ciebie.",
  "notif.nearby.body":
    "W zasięgu Bluetooth. Naciśnij, żeby otworzyć sieć mesh.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Ktoś",
  "notif.notice_urgent": "Pilne ogłoszenie · {content}",
  "notif.notice": "Ogłoszenie · {content}",
  "notif.incoming_file": "Plik przychodzący",
  "notif.preview.photo": "📷 Zdjęcie",
  "notif.preview.voice": "🎤 Notatka głosowa",
  "notif.preview.video": "🎥 Wideo",
  "notif.preview.document": "📄 Dokument",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Nowa wiadomość",
  "notif.hidden.channel": "Nowa aktywność",
  "notif.hidden.mention": "Ktoś o tobie wspomniał",
  "notif.mention.title": "{sender} wspomina o tobie",
  "notif.ring.hidden": "Dzwonienie",
  "notif.ring.title": "{sender} dzwoni do ciebie",
  "notif.ring.body": "Sprawdź swoje wiadomości",
  "notif.action.reply": "Odpowiedz",
  "notif.action.send": "Wyślij",
  "notif.action.mark_read": "Oznacz jako przeczytane",
  "notif.reply.failed_title": "Nie wysłano",
  "notif.reply.failed_body":
    "Nie wysłano odpowiedzi ({chat}). Otwórz czat, aby spróbować ponownie.",
  "notif.reply.held_title": "Czeka na wysłanie",
  "notif.reply.held_body":
    "Odpowiedź ({chat}) zostanie wysłana, gdy Airhop będzie działać.",
  "notif.reply.cut_title": "Wysłano częściowo",
  "notif.reply.cut_body":
    "Odpowiedź ({chat}) była za długa, więc jej koniec nie został wysłany.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} minutę temu",
    few: "{count} minuty temu",
    many: "{count} minut temu",
    other: "{count} minuty temu",
  },
  "format.hours_ago": {
    one: "{count} godzinę temu",
    few: "{count} godziny temu",
    many: "{count} godzin temu",
    other: "{count} godziny temu",
  },
  "format.days_ago": {
    one: "{count} dzień temu",
    few: "{count} dni temu",
    many: "{count} dni temu",
    other: "{count} dnia temu",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Pokaż jeszcze {count}",
    few: "Pokaż jeszcze {count}",
    many: "Pokaż jeszcze {count}",
    other: "Pokaż jeszcze {count}",
  },
  "chat.channels.show_more_a11y": {
    one: "Pokaż jeszcze {count} kanał domyślny",
    few: "Pokaż jeszcze {count} kanały domyślne",
    many: "Pokaż jeszcze {count} kanałów domyślnych",
    other: "Pokaż jeszcze {count} kanału domyślnego",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} nieprzeczytana",
    few: "{label}, {count} nieprzeczytane",
    many: "{label}, {count} nieprzeczytanych",
    other: "{label}, {count} nieprzeczytanej",
  },
  "a11y.new_count": {
    one: "{label}, {count} nowa",
    few: "{label}, {count} nowe",
    many: "{label}, {count} nowych",
    other: "{label}, {count} nowej",
  },
  "chat.a11y.unread": {
    one: "{count} nieprzeczytana",
    few: "{count} nieprzeczytane",
    many: "{count} nieprzeczytanych",
    other: "{count} nieprzeczytanej",
  },
  "chat.thread.length_left": {
    one: "pozostało {count}",
    few: "pozostało {count}",
    many: "pozostało {count}",
    other: "pozostało {count}",
  },
  "settings.general.retention_days": {
    one: "{count} dzień",
    few: "{count} dni",
    many: "{count} dni",
    other: "{count} dnia",
  },
  "chat.info.group_reach": {
    one: "{reachable} z {count} członka w zasięgu",
    few: "{reachable} z {count} członków w zasięgu",
    many: "{reachable} z {count} członków w zasięgu",
    other: "{reachable} z {count} członka w zasięgu",
  },
  "chat.group_members": {
    one: "Grupa prywatna  ·  {count} członek",
    few: "Grupa prywatna  ·  {count} członkowie",
    many: "Grupa prywatna  ·  {count} członków",
    other: "Grupa prywatna  ·  {count} członka",
  },
  "chat.select.count": {
    one: "{count} wybrana",
    few: "{count} wybrane",
    many: "{count} wybranych",
    other: "{count} wybranej",
  },
  "chat.select.forward": {
    one: "Prześlij dalej {count} wiadomość",
    few: "Prześlij dalej {count} wiadomości",
    many: "Prześlij dalej {count} wiadomości",
    other: "Prześlij dalej {count} wiadomości",
  },
  "chat.forward.too_many_public": {
    one: "Pokój publiczny pokazuje tylko {count} wiadomość z rzędu od jednej osoby, więc reszta by przepadła. Przesyłaj dalej mniej naraz.",
    few: "Pokój publiczny pokazuje tylko {count} wiadomości z rzędu od jednej osoby, więc reszta by przepadła. Przesyłaj dalej mniej naraz.",
    many: "Pokój publiczny pokazuje tylko {count} wiadomości z rzędu od jednej osoby, więc reszta by przepadła. Przesyłaj dalej mniej naraz.",
    other:
      "Pokój publiczny pokazuje tylko {count} wiadomości z rzędu od jednej osoby, więc reszta by przepadła. Przesyłaj dalej mniej naraz.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} osoba mówi",
    few: "{count} osoby mówią",
    many: "{count} osób mówi",
    other: "{count} osoby mówi",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "jeszcze {count} czeka na wysłanie",
    few: "jeszcze {count} czekają na wysłanie",
    many: "jeszcze {count} czeka na wysłanie",
    other: "jeszcze {count} czeka na wysłanie",
  },
  "chat.thread.across_bridge": {
    one: "{count} osoba po drugiej stronie mostu",
    few: "{count} osoby po drugiej stronie mostu",
    many: "{count} osób po drugiej stronie mostu",
    other: "{count} osoby po drugiej stronie mostu",
  },
  "chat.thread.go_back_unread": {
    one: "Wstecz, {count} nieprzeczytana wiadomość",
    few: "Wstecz, {count} nieprzeczytane wiadomości",
    many: "Wstecz, {count} nieprzeczytanych wiadomości",
    other: "Wstecz, {count} nieprzeczytanej wiadomości",
  },
  "chat.thread.notices_new": {
    one: "Ogłoszenia z tego kanału, {count} nowe",
    few: "Ogłoszenia z tego kanału, {count} nowe",
    many: "Ogłoszenia z tego kanału, {count} nowych",
    other: "Ogłoszenia z tego kanału, {count} nowego",
  },
  "chat.thread.jump_latest_new": {
    one: "Przejdź do najnowszej wiadomości, {count} nowa",
    few: "Przejdź do najnowszej wiadomości, {count} nowe",
    many: "Przejdź do najnowszej wiadomości, {count} nowych",
    other: "Przejdź do najnowszej wiadomości, {count} nowej",
  },
  "chat.board.urgent_many": {
    one: "{count} nowe pilne ogłoszenie · otwórz Ogłoszenia",
    few: "{count} nowe pilne ogłoszenia · otwórz Ogłoszenia",
    many: "{count} nowych pilnych ogłoszeń · otwórz Ogłoszenia",
    other: "{count} nowego pilnego ogłoszenia · otwórz Ogłoszenia",
  },
  "chat.info.add_count": {
    one: "Dodaj {count}",
    few: "Dodaj {count}",
    many: "Dodaj {count}",
    other: "Dodaj {count}",
  },
  "chat.notices.fades_in_hours": {
    one: "zniknie za {count} godzinę",
    few: "zniknie za {count} godziny",
    many: "zniknie za {count} godzin",
    other: "zniknie za {count} godziny",
  },
  "chat.notices.fades_in_days": {
    one: "zniknie za {count} dzień",
    few: "zniknie za {count} dni",
    many: "zniknie za {count} dni",
    other: "zniknie za {count} dnia",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Na tej liście jest {count} powiadomienie. Wyczyszczenie usuwa je tylko stąd, a wiadomość zostaje nieprzeczytana w swojej rozmowie. Oznaczenie wszystkich jako przeczytane czyści jedno i drugie.",
    few: "Na tej liście są {count} powiadomienia. Wyczyszczenie usuwa je tylko stąd, a wiadomości zostają nieprzeczytane w swoich rozmowach. Oznaczenie wszystkich jako przeczytane czyści jedno i drugie.",
    many: "Na tej liście jest {count} powiadomień. Wyczyszczenie usuwa je tylko stąd, a wiadomości zostają nieprzeczytane w swoich rozmowach. Oznaczenie wszystkich jako przeczytane czyści jedno i drugie.",
    other:
      "Na tej liście jest {count} powiadomienia. Wyczyszczenie usuwa je tylko stąd, a wiadomości zostają nieprzeczytane w swoich rozmowach. Oznaczenie wszystkich jako przeczytane czyści jedno i drugie.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Wyczyść {count} powiadomienie",
    few: "Wyczyść wszystkie {count} powiadomienia",
    many: "Wyczyść wszystkie {count} powiadomień",
    other: "Wyczyść wszystkie {count} powiadomienia",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} peer w zasięgu",
    few: "{count} peery w zasięgu",
    many: "{count} peerów w zasięgu",
    other: "{count} peera w zasięgu",
  },
  "mesh.peer.hops_away": {
    one: "{count} przeskok stąd",
    few: "{count} przeskoki stąd",
    many: "{count} przeskoków stąd",
    other: "{count} przeskoku stąd",
  },
  "chat.presence.active": {
    one: "{count} aktywny",
    few: "{count} aktywni",
    many: "{count} aktywnych",
    other: "{count} aktywnego",
  },
  "chat.presence.nearby": {
    one: "{count} w pobliżu",
    few: "{count} w pobliżu",
    many: "{count} w pobliżu",
    other: "{count} w pobliżu",
  },
  "chat.presence.members": {
    one: "{count} członek",
    few: "{count} członkowie",
    many: "{count} członków",
    other: "{count} członka",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Most mesh włączony · {count} osoba po drugiej stronie mostu",
    few: "Most mesh włączony · {count} osoby po drugiej stronie mostu",
    many: "Most mesh włączony · {count} osób po drugiej stronie mostu",
    other: "Most mesh włączony · {count} osoby po drugiej stronie mostu",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Saldo rozbite na {count} mennicę. Przenieś je do jednej.",
    few: "Saldo rozbite na {count} mennice. Przenieś je do jednej.",
    many: "Saldo rozbite na {count} mennic. Przenieś je do jednej.",
    other: "Saldo rozbite na {count} mennicy. Przenieś je do jednej.",
  },
  "wallet.mint.remove_pending": {
    one: "{count} płatność w {mint} nie została jeszcze rozliczona. Usunięcie mennicy porzuci ją razem ze wszystkim, co mogłaby jeszcze zwrócić.",
    few: "{count} płatności w {mint} nie zostały jeszcze rozliczone. Usunięcie mennicy porzuci je razem ze wszystkim, co mogłyby jeszcze zwrócić.",
    many: "{count} płatności w {mint} nie zostało jeszcze rozliczonych. Usunięcie mennicy porzuci je razem ze wszystkim, co mogłyby jeszcze zwrócić.",
    other:
      "{count} płatności w {mint} nie zostało jeszcze rozliczone. Usunięcie mennicy porzuci je razem ze wszystkim, co mogłyby jeszcze zwrócić.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} doładowanie czeka na płatność. Sprawdzane ponownie przy każdym otwarciu aplikacji.",
    few: "{count} doładowania czekają na płatność. Sprawdzane ponownie przy każdym otwarciu aplikacji.",
    many: "{count} doładowań czeka na płatność. Sprawdzane ponownie przy każdym otwarciu aplikacji.",
    other:
      "{count} doładowania czeka na płatność. Sprawdzane ponownie przy każdym otwarciu aplikacji.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Odzyskano {count} niewydaną monetę z {mints}.",
    few: "Odzyskano {count} niewydane monety z {mints}.",
    many: "Odzyskano {count} niewydanych monet z {mints}.",
    other: "Odzyskano {count} niewydanej monety z {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} znaleziona moneta jest już w tym portfelu, więc nie została policzona ponownie.",
    few: "{count} znalezione monety są już w tym portfelu, więc nie zostały policzone ponownie.",
    many: "{count} znalezionych monet jest już w tym portfelu, więc nie zostały policzone ponownie.",
    other:
      "{count} znalezionej monety jest już w tym portfelu, więc nie została policzona ponownie.",
  },
  "wallet.backup.already_spent": {
    one: "Znaleziono {count} monetę, ale była już wydana, więc nic nie dopisano. To normalne: każda moneta, którą kiedykolwiek wydałeś, zostaje w rejestrze prowadzonym przez mennicę.",
    few: "Znaleziono {count} monety, ale były już wydane, więc nic nie dopisano. To normalne: każda moneta, którą kiedykolwiek wydałeś, zostaje w rejestrze prowadzonym przez mennicę.",
    many: "Znaleziono {count} monet, ale były już wydane, więc nic nie dopisano. To normalne: każda moneta, którą kiedykolwiek wydałeś, zostaje w rejestrze prowadzonym przez mennicę.",
    other:
      "Znaleziono {count} monety, ale były już wydane, więc nic nie dopisano. To normalne: każda moneta, którą kiedykolwiek wydałeś, zostaje w rejestrze prowadzonym przez mennicę.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Pokaż jeszcze {count}",
    few: "Pokaż jeszcze {count}",
    many: "Pokaż jeszcze {count}",
    other: "Pokaż jeszcze {count}",
  },
  "wallet.activity.show_more_a11y": {
    one: "Pokaż jeszcze {count} płatność",
    few: "Pokaż jeszcze {count} płatności",
    many: "Pokaż jeszcze {count} płatności",
    other: "Pokaż jeszcze {count} płatności",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} niepotwierdzony",
    few: "{count} niepotwierdzone",
    many: "{count} niepotwierdzonych",
    other: "{count} niepotwierdzonego",
  },
  "wallet.send.stale_fee_note": {
    one: "Opłaty sprawdzano ostatnio {count} dzień temu. Jeśli ta mennica od tego czasu je podniosła, wysyłka może kosztować odrobinę więcej.",
    few: "Opłaty sprawdzano ostatnio {count} dni temu. Jeśli ta mennica od tego czasu je podniosła, wysyłka może kosztować odrobinę więcej.",
    many: "Opłaty sprawdzano ostatnio {count} dni temu. Jeśli ta mennica od tego czasu je podniosła, wysyłka może kosztować odrobinę więcej.",
    other:
      "Opłaty sprawdzano ostatnio {count} dnia temu. Jeśli ta mennica od tego czasu je podniosła, wysyłka może kosztować odrobinę więcej.",
  },
  "wallet.spent_removed_detail": {
    one: "{count} moneta była już wydana i została usunięta.",
    few: "{count} monety były już wydane i zostały usunięte.",
    many: "{count} monet było już wydanych i zostało usuniętych.",
    other: "Usunięto {count} już wydanej monety.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "{count} otwarte łącze radiowe",
    few: "{count} otwarte łącza radiowe",
    many: "{count} otwartych łączy radiowych",
    other: "{count} otwartego łącza radiowego",
  },
  "settings.general.undo_seconds": {
    one: "{count} sekunda",
    few: "{count} sekundy",
    many: "{count} sekund",
    other: "{count} sekundy",
  },
  "settings.network.custom_added": {
    one: "dodano {count} z {max}",
    few: "dodano {count} z {max}",
    many: "dodano {count} z {max}",
    other: "dodano {count} z {max}",
  },
  "settings.network.relay_limit": {
    one: "Możesz dodać {count} przekaźnik. Usuń go, żeby dodać inny.",
    few: "Możesz dodać {count} przekaźniki. Usuń jeden, żeby dodać kolejny.",
    many: "Możesz dodać {count} przekaźników. Usuń jeden, żeby dodać kolejny.",
    other: "Możesz dodać {count} przekaźnika. Usuń jeden, żeby dodać kolejny.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} transfer",
    few: "{count} transfery",
    many: "{count} transferów",
    other: "{count} transferu",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} procent. Otwórz rozmowę.",
    few: "{label}, {count} procent. Otwórz rozmowę.",
    many: "{label}, {count} procent. Otwórz rozmowę.",
    other: "{label}, {count} procent. Otwórz rozmowę.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Ktoś w pobliżu",
    one: "{count} osoba w pobliżu",
    few: "{count} osoby w pobliżu",
    many: "{count} osób w pobliżu",
    other: "{count} osoby w pobliżu",
  },
};

export const pl = { strings, plurals };

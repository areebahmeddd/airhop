// ru: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Назад",
  "common.close": "Закрыть",
  "common.cancel": "Отмена",
  "common.ok": "ОК",
  "common.done": "Готово",
  "common.continue": "Продолжить",
  "common.try_again": "Попробовать снова",
  "common.camera_failed": "Не удалось открыть камеру",
  "common.add": "Добавить",
  "common.remove": "Убрать",
  "common.delete": "Удалить",
  "common.copy": "Копировать",
  "common.copied": "Скопировано",
  "common.share": "Поделиться",
  "common.settings": "Настройки",
  "common.on": "Включено",
  "common.off": "Выкл.",

  // ---- Dates ----
  "format.today": "Сегодня",
  "format.yesterday": "Вчера",
  "format.just_now": "только что",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Чаты",
  "nav.tab.mesh": "Сеть",
  "nav.tab.wallet": "Кошелёк",
  "nav.tab.profile": "Вы",
  "a11y.tab.new_peers": "{label}, рядом кто-то новый",
  "nav.notifications": "Уведомления",
  "chat.subtab.channels": "Каналы",
  "chat.subtab.direct": "Личные",
  "chat.subtab.dms": "Личные сообщения",
  "chat.search.placeholder": "Поиск по чатам…",
  "chat.search.a11y": "Поиск по чатам и сообщениям",
  "chat.search.close": "Закрыть поиск",
  "chat.search.clear": "Очистить поиск",
  "chat.filter.a11y": "Фильтр чатов",
  "chat.filter.all": "Все",
  "chat.filter.unread": "Непрочитанные",
  "chat.filter.groups": "Группы",
  "chat.filter.verified": "Подтверждён",
  "chat.filter.nearby": "Поблизости",
  "chat.filter.private": "Приватные",
  "chat.filter.none": "Ни один чат не соответствует этому фильтру",
  "mesh.view.radar": "Вид радара",
  "mesh.view.list": "Вид списка",
  "mesh.view.radar_short": "Радар",
  "mesh.view.list_short": "Список",

  // ---- Legal document names ----
  "legal.last_updated": "Обновлено: {date}",
  "legal.terms": "Условия использования",
  "legal.privacy": "Политика конфиденциальности",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Приватное общение по mesh-сети",
  "onboarding.welcome.cta": "Начать",
  "onboarding.welcome.cta_hint": "Примите условия ниже, чтобы продолжить",
  "onboarding.welcome.consent_a11y":
    "Принять условия использования и политику конфиденциальности",
  "onboarding.welcome.open_terms": "Открыть условия использования",
  "onboarding.welcome.open_privacy": "Открыть политику конфиденциальности",
  "onboarding.welcome.consent":
    "Нажимая {cta}, вы принимаете наши {terms} и {privacy}.",
  "onboarding.welcome.transfer": "Перенести с другого телефона",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Создаём вашу личность",
  "onboarding.identity.body":
    "На этом устройстве создаются ваши криптографические ключи.\nНичего никуда не отправляется.",
  "onboarding.identity.failed_heading": "Не удалось создать ключи",
  "onboarding.identity.failed_body":
    "Устройство не позволило Airhop сохранить их безопасно. Попробуйте снова или перезагрузите телефон и откройте Airhop заново.",
  "onboarding.identity.steps_list_a11y":
    "Шаги: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "Создаём статическую пару ключей X25519",
  "onboarding.identity.step.ed25519": "Создаём ключ подписи Ed25519",
  "onboarding.identity.step.keychain": "Сохраняем ключи в хранилище ОС",
  "onboarding.identity.step.peer_id": "Выводим идентификатор узла",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Ваше имя в сети",
  "onboarding.username.peer_id": "Идентификатор узла",
  "onboarding.username.card_full_a11y":
    "Ваше имя в сети: {username}. Идентификатор узла {peerID}. Алгоритм: {algorithm}. Хранение: {storage}. Нужен аккаунт: {account}.",
  "onboarding.username.explanation":
    "Это имя детерминированно выводится из вашего публичного ключа. Оно одинаково на каждом устройстве, которое видит ваш идентификатор узла.",
  "onboarding.username.cta": "Войти в Airhop",
  "onboarding.username.prop.algorithm": "Алгоритм",
  "onboarding.username.prop.storage": "Хранение",
  "onboarding.username.prop.storage_value": "Только хранилище ОС",
  "onboarding.username.prop.account": "Нужен аккаунт",
  "onboarding.username.prop.account_value": "Нет",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Перенести с другого телефона",
  "onboarding.transfer.preparing": "Подготовка",
  "onboarding.transfer.scan_heading": "Отсканируйте этот код старым телефоном",
  "onboarding.transfer.step_open": "Откройте Airhop на старом телефоне",
  "onboarding.transfer.step_go": "Перейдите в {tab}, затем в {row}",
  "onboarding.transfer.step_scan": "Наведите камеру на этот код",
  "onboarding.transfer.network_note":
    "Оба телефона должны быть в одной сети Wi-Fi или на одной точке доступа. Через интернет ничего не передаётся.",
  "onboarding.transfer.qr_a11y":
    "Код переноса. Отсканируйте его в Airhop на старом телефоне.",
  "onboarding.transfer.offline_title": "Подключитесь к Wi-Fi",
  "onboarding.transfer.offline_body":
    "Подключите оба телефона к одной сети Wi-Fi или включите точку доступа на одном и подключитесь к ней с другого. Интернет не нужен.",
  "onboarding.transfer.incoming": "Переносим {name}",
  "onboarding.transfer.confirm_title": "Проверьте старый телефон",
  "onboarding.transfer.confirm_body":
    "На старом телефоне должны быть те же слова. Если там другие слова или их нет, отмените.",
  "onboarding.transfer.confirm_cta": "Совпадают",
  "onboarding.transfer.waiting_old": "Нажмите {action} на старом телефоне",
  "onboarding.transfer.receiving": "Получение {percent}%",
  "onboarding.transfer.saving": "Сохраняем на этот телефон",
  "onboarding.transfer.releasing": "Завершаем на старом телефоне",
  "onboarding.transfer.keep_open":
    "Не закрывайте приложение на обоих телефонах, пока перенос не завершится.",
  "onboarding.transfer.check_title": "Проверьте старый телефон",
  "onboarding.transfer.check_body":
    "Всё уже на этом телефоне. Прежде чем продолжить, убедитесь, что старый телефон сообщил о стирании, или выберите на нём «Стереть этот телефон».",
  "onboarding.transfer.failed_title": "Перенос не завершён",
  "onboarding.transfer.failed_canceled":
    "Перенос отменён на старом телефоне. Здесь ничего не сохранено.",
  "onboarding.transfer.failed_interrupted":
    "Соединение прервалось. Здесь ничего не сохранено.",
  "onboarding.transfer.failed_storage":
    "Этот телефон не смог сохранить полученные данные, поэтому ничего не сохранено.",
  "onboarding.transfer.failed_incompatible":
    "На старом телефоне более новая версия Airhop. Обновите этот телефон и попробуйте снова.",
  "onboarding.transfer.failed_unavailable":
    "Этот телефон не может открыть соединение по локальной сети.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Добро пожаловать в Airhop!",
  "onboarding.hello.p1":
    "Airhop построен на основе bitchat как независимый проект с открытым исходным кодом. Он не связан с проектом bitchat и не одобрен им, а также не является имитацией какого-либо существующего приложения или сервиса, это просто то, что мне нравится делать и чем я делюсь с сообществом.",
  "onboarding.hello.p2":
    "Это первый выпуск для iOS и Android, и хотя я тестировал его с друзьями, вы наверняка наткнётесь на пару ошибок. Если так — или если у вас есть идея для функции, — буду рад услышать. Откройте issue на {github} или напишите мне на {email}.",
  "onboarding.hello.p3":
    "Если Airhop вам пригодился, поставьте звезду на {github} или оставьте отзыв в {store}. Это помогает большему числу людей найти проект. Спасибо, что попробовали!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Прежде чем телефон спросит",
  "onboarding.primer.lede":
    "Вот что делает каждое разрешение и чего не делает.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Находит устройства поблизости и передаёт сообщения между ними. Так возникает сеть, и она работает без интернета.",
  "onboarding.primer.location.title": "Геопозиция",
  "onboarding.primer.location.body":
    "Помещает вас в каналы окрестных зон, от квартала до региона. Airhop никогда не отслеживает вас, а ваша точная геопозиция никогда не покидает устройство.",
  "onboarding.primer.notifications.title": "Уведомления",
  "onboarding.primer.notifications.body":
    "Получайте оповещения о новых сообщениях, даже когда приложение закрыто. Уведомления создаются локально на вашем устройстве, без участия сервера.",
  "onboarding.primer.footnote":
    "Вы можете отказаться. Сообщения всё равно будут идти через интернет, а передумать можно позже в настройках.",
  "onboarding.primer.cta_a11y": "Перейти к запросам разрешений",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Доступ к Bluetooth",
  "permission.bluetooth.purpose": "находить устройства поблизости через сеть",
  "permission.location.label": "Доступ к геопозиции",
  "permission.location.purpose":
    "достигать каналов местоположения за пределами радиуса Bluetooth",
  "permission.open_settings": "Открыть настройки",
  "permission.not_now": "Не сейчас",
  "permission.blocked_title": "{label} отключён",
  "permission.blocked_body": "Включите его в настройках, чтобы {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Что-то пошло не так",
  "error.boundary.body":
    "Airhop столкнулся с неожиданной проблемой и был вынужден прервать отображение.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Не удаётся открыть ключи",
  "launch.keys_unreadable_body":
    "Телефон не открыл доступ к ключам Airhop. Разблокируйте его и попробуйте снова.",
  "launch.start_over": "Стереть и начать заново",
  "launch.start_over_confirm_title": "Стереть этот телефон?",
  "launch.start_over_confirm_body":
    "Ваша личность, сообщения, контакты и кошелёк на этом телефоне будут уничтожены, и вы начнёте заново с новой личностью. Отменить это нельзя.",

  // ---- App lock ----
  "lock.title": "Airhop заблокирован",
  "lock.body": "Разблокируйте его блокировкой экрана телефона.",
  "lock.unlock": "Разблокировать",
  "lock.auth_prompt": "Подтвердите, что это вы, чтобы открыть Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Стандартные каналы",
  "chat.channels.yours": "Ваши каналы",
  "chat.channels.none": "Каналов пока нет",
  "chat.channels.none_hint":
    "Нажмите {plus} вверху, чтобы присоединиться к каналу или создать свой.",
  "chat.channels.none_desc":
    "Каналов пока нет. Используйте кнопку добавления в шапке, чтобы присоединиться к каналу или создать свой.",
  "chat.channels.show_fewer": "Показать меньше стандартных каналов",
  "chat.channels.show_less": "Показать меньше",
  "chat.channels.info": "О канале",
  "chat.channels.pin": "Закрепить канал",
  "chat.channels.unpin": "Открепить канал",
  "chat.channels.mute": "Отключить уведомления канала",
  "chat.channels.unmute": "Включить уведомления",
  "chat.channels.leave": "Покинуть канал",
  "chat.channels.leave_confirm": "Покинуть",
  "chat.channels.clear_body":
    "Удалить все сообщения в {name}? Это нельзя отменить.",
  "chat.channels.leave_body":
    "Покинуть {name}? Вы перестанете получать сообщения, а история будет удалена с этого устройства.",
  "chat.channels.more_options": "Ещё действия для {name}",
  "chat.channels.row_hint":
    "Дважды коснитесь и удерживайте для других действий",
  "chat.channels.teleported_tag": "{level}  ·  телепорт",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Очистить чат",
  "chat.dm.remove_contact": "Удалить контакт",
  "chat.dm.block": "Заблокировать узел",
  "chat.dm.block_confirm": "Заблокировать",
  "chat.dm.delete": "Удалить чат",
  "chat.dm.delete_body":
    "Разговор исчезнет из списка, а его сообщения будут удалены. Контакт сохранится, и новое сообщение от него начнёт чат заново.",
  "chat.dm.in_range": "в зоне действия",
  "chat.dm.row_hint": "Дважды коснитесь и удерживайте для других действий",
  "chat.dm.none": "Личных сообщений нет",
  "chat.dm.none_desc":
    "Перейдите на вкладку «Сеть» и коснитесь узла, чтобы начать зашифрованную переписку.",
  "chat.dm.contact_info": "О контакте",
  "chat.group.info": "О группе",
  "chat.dm.pin": "Закрепить чат",
  "chat.dm.unpin": "Открепить чат",
  "chat.dm.mute": "Отключить уведомления чата",
  "chat.dm.unmute": "Включить уведомления",
  "chat.dm.clear_body": "Удалить все сообщения с {name}? Это нельзя отменить.",
  "chat.dm.remove_contact_body":
    "Удалить {name}? Разговор будет удалён, а контакт забыт. Этот человек по-прежнему сможет написать вам снова.",
  "chat.dm.block_body":
    "Заблокировать {name}? Вы не увидите этого человека на вкладке «Сеть» и не получите от него сообщений, даже если он рядом.",
  "chat.dm.more_options": "Ещё действия для {name}",
  "chat.dm.remove_contact_short": "Удалить контакт",
  "chat.dm.block_short": "Заблокировать контакт",
  "chat.dm.signing_key_refused":
    "Кто-то предъявил другой ключ для {name}, и Airhop его отклонил. Этот чат сохраняет прежний ключ.",
  "chat.dm.delete_short": "Удалить чат",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Очистить сообщения",
  "chat.clear_confirm": "Очистить",
  "chat.group_badge": "Группа",
  "chat.more": "Ещё",
  "chat.no_messages": "Сообщений пока нет",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.draft_preview": "Черновик: {draft}",
  "chat.presence.nearby_none": "Никого поблизости",
  "chat.presence.active_none": "Никто не активен",
  "chat.you": "Вы",
  "chat.a11y.channel": "Канал {name}",
  "chat.a11y.group": "Группа {name}",
  "chat.a11y.muted": "без уведомлений",
  "chat.a11y.pinned": "закреплён",
  "chat.pin_limit": "Можно закрепить не более {max} чатов",
  "chat.pin_limit_body": "Открепите один, чтобы освободить место.",

  // ---- Chats: start something new ----
  "chat.new.title": "Начать что-то новое",
  "chat.new.channel": "Создать приватный канал",
  "chat.new.channel_label": "Приватный канал",
  "chat.new.channel_desc":
    "Комната, куда может войти любой, у кого есть ссылка. Создайте свою или войдите по присланной ссылке.",
  "chat.new.group": "Создать приватную группу",
  "chat.new.group_label": "Приватная группа",
  "chat.new.group_desc":
    "Выберите конкретных людей. До 64. Через Bluetooth, а когда интернет включён, и через него.",
  "chat.new.place": "Перейти к месту по geohash",
  "chat.new.place_label": "Перейти к месту",
  "chat.new.place_desc":
    "Откройте канал местоположения где угодно по его geohash.",
  "chat.new.reach": "Охват",
  "chat.new.reach_internet":
    "Доходит до участников через Bluetooth и интернет.",
  "chat.new.reach_mesh":
    "Работает в зоне действия Bluetooth, не через интернет.",
  "chat.new.reach_internet_desc":
    "Доходит до участников и через интернет. Ретрансляторы видят, что канал активен, но никогда не видят его сообщений и того, кто в нём.",
  "chat.new.reach_mesh_desc":
    "Остаётся в локальной сети. Максимум приватности: ничего не покидает зону действия Bluetooth.",
  "chat.new.join_link": "Войти в приватный канал по ссылке-приглашению",
  "chat.new.back_to_chooser": "Назад к выбору",
  "chat.new.create_channel": "Создать канал",
  "chat.new.name_required": "Сначала введите название канала",
  "chat.new.name_taken": "Это название уже занято",
  "chat.new.create": "Создать",
  "chat.new.e2ee":
    "Сквозное шифрование. Читать сообщения могут только участники.",
  "chat.new.invite_only":
    "Только по приглашению. Войти может любой, кому вы дадите ссылку. От всех остальных канал скрыт, даже от узлов поблизости.",
  "chat.new.name_exists": "Канал с таким названием уже существует.",
  "chat.new.reach_bluetooth_chip": "Только Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + интернет",
  "chat.new.have_link": "Войти по ссылке-приглашению",

  // ---- Chats: join by link ----
  "chat.join.title": "Вход по ссылке",
  "chat.join.not_airhop": "Это не ссылка Airhop.",
  "chat.join.reach_internet":
    "Доходит до участников через Bluetooth и интернет.",
  "chat.join.reach_mesh": "Остаётся в зоне действия Bluetooth.",
  "chat.join.contact_card":
    "Код контакта. Добавит человека в контакты и откроет чат.",
  "chat.join.unverified": "Не удалось проверить эту ссылку",
  "chat.join.unverified_body":
    "Код контакта не совпадает со своими же ключами, поэтому не был добавлен. Попросите прислать новый.",
  "chat.join.paste": "Вставить из буфера обмена",
  "chat.join.join": "Войти",
  "chat.join.public_channel":
    "Открытый канал {name}. Читать может любой, кто рядом.",
  "chat.join.private_channel": "Приватный канал {name}. {reach}",
  "chat.join.dm_with": "Личная переписка с {name}.",
  "chat.join.joined_as": "Вы вошли как {name}",
  "chat.join.name_clash_body":
    "Вы уже состоите в другом {name}. Названия каналов просто ярлыки, поэтому это приглашение открыло собственный канал, а тот, в котором вы были, не затронут.",
  "chat.join.paste_hint":
    "Ссылка Airhop начинается с airhop://. Вставьте её сюда или проверьте ту, что подставилась после нажатия на ссылку.",
  "chat.join.key_note":
    "Приглашение в приватный канал несёт ключ, поэтому вход мгновенный и ни от кого больше ничего не требуется.",
  "chat.join.offline_note":
    "Работает офлайн. Ссылка читается на этом устройстве, а охват канала такой, каким его задал создатель.",

  // ---- Chats: go to a place ----
  "chat.jump.failed": "Не удалось открыть эту ячейку. Попробуйте через минуту.",
  "chat.jump.title": "Перейти к месту",
  "chat.jump.globe": "Выбрать на глобусе",
  "chat.jump.globe_note": "Поверните к любому месту. Работает без интернета.",
  "chat.jump.saved": "Сохранённые места",
  "chat.jump.nearby": "Рядом",
  "chat.jump.anywhere":
    "Откройте открытый канал местоположения где угодно, даже там, где вас нет.",
  "chat.jump.geohash_note":
    "Введите его geohash. Канал разделяют все, чья геопозиция попадает в эту ячейку.",
  "chat.jump.teleport_note":
    "Вы отображаетесь как телепортировавшийся, а не как находящийся рядом. Канал доходит только через интернет.",
  "chat.jump.level_cell": "Ячейка: {level}",
  "chat.jump.already_here": "Вы уже здесь. «Перейти» откроет ваш канал {name}.",
  "chat.jump.dir.n": "С",
  "chat.jump.dir.ne": "СВ",
  "chat.jump.dir.e": "В",
  "chat.jump.dir.se": "ЮВ",
  "chat.jump.dir.s": "Ю",
  "chat.jump.dir.sw": "ЮЗ",
  "chat.jump.dir.w": "З",
  "chat.jump.dir.nw": "СЗ",
  "chat.jump.open_n": "Открыть ячейку к северу",
  "chat.jump.open_ne": "Открыть ячейку к северо-востоку",
  "chat.jump.open_e": "Открыть ячейку к востоку",
  "chat.jump.open_se": "Открыть ячейку к юго-востоку",
  "chat.jump.open_s": "Открыть ячейку к югу",
  "chat.jump.open_sw": "Открыть ячейку к юго-западу",
  "chat.jump.open_w": "Открыть ячейку к западу",
  "chat.jump.open_nw": "Открыть ячейку к северо-западу",
  "chat.jump.open_place": "Открыть {name}",
  "chat.jump.remove_place": "Убрать {name} из сохранённых мест",
  "chat.jump.go": "Перейти",
  "chat.jump.how":
    "Как найти geohash: откройте канал местоположения > коснитесь его названия > скопируйте оттуда.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Перетащите, чтобы вращать · сведите пальцы для масштаба · коснитесь, чтобы навести",
  "chat.globe.zoom_in": "Приблизьте, чтобы выбрать ячейку",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Перейти к {cell}",
  "chat.globe.larger": "Ячейка крупнее",
  "chat.globe.smaller": "Ячейка мельче",
  "chat.globe.label": "Глобус, в центре {cell}",
  "chat.globe.adjust": "Проведите вверх или вниз, чтобы изменить размер ячейки",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Удалось связаться не со всеми участниками. Попробуйте снова, когда они будут рядом.",
  "chat.group.you_were_added": "Вас добавили в {name}.",
  "chat.timer.you_set_1": "Вы включили исчезающие сообщения на 1 день",
  "chat.timer.you_set_7": "Вы включили исчезающие сообщения на 7 дней",
  "chat.timer.you_set_30": "Вы включили исчезающие сообщения на 30 дней",
  "chat.timer.you_off": "Вы выключили исчезающие сообщения",
  "chat.timer.you_set_local_1":
    "Вы включили исчезающие сообщения на 1 день на этом телефоне",
  "chat.timer.you_set_local_7":
    "Вы включили исчезающие сообщения на 7 дней на этом телефоне",
  "chat.timer.you_set_local_30":
    "Вы включили исчезающие сообщения на 30 дней на этом телефоне",
  "chat.timer.you_off_local":
    "Вы выключили исчезающие сообщения на этом телефоне",
  "chat.timer.peer_set_1": "{name} включает исчезающие сообщения на 1 день",
  "chat.timer.peer_set_7": "{name} включает исчезающие сообщения на 7 дней",
  "chat.timer.peer_set_30": "{name} включает исчезающие сообщения на 30 дней",
  "chat.timer.peer_off": "{name} выключает исчезающие сообщения",
  "chat.timer.sheet_shared":
    "Для сообщений, отправленных с этого момента, на обоих телефонах. На телефоне отправителя отсчёт для каждого начинается с отправки, а на другом с первого прочтения. Скриншоты запретить нельзя.",
  "chat.timer.sheet_pending":
    "Задано на этом телефоне. {name} получит таймер при следующем соединении, и тогда он заработает на обоих телефонах.",
  "chat.timer.sheet_bitchat":
    "Только на этом телефоне. Приложение {name} не поддерживает общие таймеры.",
  "chat.timer.sheet_local":
    "Пока только на этом телефоне. Если приложение {name} поддерживает общие таймеры, таймер дойдёт до собеседника при следующем соединении.",
  "chat.group.invited": "Вас пригласили в {name}.",
  "chat.group.invited_you": "Пригласил вас в {name}",
  "chat.group.decline": "Отклонить",
  "chat.group.decline_title": "Отклонить приглашение в {name}?",
  "chat.group.decline_body":
    "{name} нет в ваших контактах. Заблокируйте и этого человека, и вы больше не получите от него приглашений и сообщений.",
  "chat.group.decline_block": "Отклонить и заблокировать",
  "chat.group.you_were_removed":
    "Вас удалили из {name}. Здесь больше нельзя читать и писать.",
  "chat.group.removed_you": "Удалил вас из {name}",
  "chat.group.add_failed": "Не удалось добавить",
  "chat.group.add_failed_body":
    "Ничего не изменилось. Либо человек сейчас недоступен, либо в группе уже 64 участников, либо вы не её создатель.",
  "chat.group.remove_failed": "Не удалось удалить",
  "chat.group.remove_failed_body":
    "Ничего не изменилось. Менять состав может только тот, кто создал группу.",
  "chat.group.leave_creator_body":
    "Покинуть {name}? Вы создали эту группу, а добавлять и удалять участников может только её создатель, поэтому после вашего выхода этого не сможет никто. История будет удалена с этого устройства.",
  "chat.group.e2ee":
    "Сквозное шифрование. Читать сообщения могут только участники.",
  "chat.group.cap":
    "До 64 человек, которых выбираете вы. Ссылки-приглашения нет, поэтому никто не войдёт из-за того, что ему её переслали.",
  "chat.group.reach":
    "Участники в радиусе Bluetooth получают сообщения напрямую. Остальные получают их через интернет, когда он включён, или как только вернутся в радиус.",
  "chat.group.members_label": "Участники",
  "chat.group.none_in_range":
    "Рядом никого нет. При создании группы участники должны быть поблизости.",
  "chat.group.create_title": "Создать группу",
  "chat.group.name_placeholder": "Название группы",
  "chat.group.create": "Создать",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Локальная сеть · только Bluetooth",
  "chat.scope.mesh_desc":
    "Доходит до устройств в зоне действия Bluetooth (примерно 10–100 метров). Интернет не нужен. Идеально для координации на месте.",
  "chat.scope.block": "Квартал · ~100 м",
  "chat.scope.block_desc":
    "Охват уровня квартала. Сообщения передаются через интернет, чтобы участвовать могли и те, кто вне зоны Bluetooth, но поблизости.",
  "chat.scope.neighborhood": "Район · ~1 км",
  "chat.scope.neighborhood_desc":
    "Охват района. С помощью ретрансляторов узлы по всей округе доступны даже без прямой связи по Bluetooth.",
  "chat.scope.city": "Город · ~10 км",
  "chat.scope.city_desc":
    "Общегородской канал. Использует геопривязанные интернет-ретрансляторы, чтобы дотянуться до узлов по всей агломерации.",
  "chat.scope.province": "Область или штат · ~100 км",
  "chat.scope.province_desc":
    "Охват области или штата. Передаётся через интернет для регионального охвата в сотни километров.",
  "chat.scope.country": "Страна или регион · ~1000 км",
  "chat.scope.country_desc":
    "Охват уровня страны. Присоединиться и читать может любой пользователь Airhop или bitchat в регионе.",
  "chat.transport.bluetooth": "Только Bluetooth",
  "chat.transport.both": "Bluetooth + интернет",
  "chat.transport.internet": "Только интернет",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Команда /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Отправить тёплые объятия",
  "chat.cmd.slap_hint": "Шлёпнуть большой форелью",
  "chat.cmd.emote_needs_target": "Укажите кого, например /{command} @имя",
  "chat.status.sending": "Отправка…",
  "chat.status.undo_send": "Отменить отправку",
  "chat.status.undo": "Отменить",
  "chat.status.sent": "Отправлено",
  "chat.status.received": "Получено",
  "chat.status.failed": "Ошибка",
  "chat.status.canceled": "Отменено",
  "chat.status.waiting": "Ожидание",
  "chat.status.sending_short": "Отправка",
  "chat.status.receiving": "Приём",
  "chat.thread.not_available": "Здесь недоступно",
  "chat.thread.relay_no_media":
    "Узел-ретранслятор передаёт сообщения, но не открывает вложения и голосовые сообщения.",
  "chat.thread.private_channel": "Приватный канал",
  "chat.thread.location_channel": "Канал местоположения",
  "chat.thread.public_channel": "Открытый канал",
  "chat.thread.notices": "Объявления этого канала",
  "chat.thread.invite": "Пригласить кого-нибудь в этот канал",
  "chat.thread.location_off":
    "Геопозиция выключена · доходит только до людей поблизости",
  "chat.thread.not_in_range": "Нет рядом. Доставляем через интернет.",
  "chat.thread.not_nearby":
    "Нет рядом. Доставим, когда человек вернётся в зону действия или выйдет в сеть.",
  "chat.thread.no_keys":
    "Чтобы написать, нужно быть в зоне действия Bluetooth или отсканировать их код.",
  "chat.geo.card_received":
    "{name} поделился контактом. Поделитесь своим в ответ, чтобы продолжить общение, когда кто-то из вас уйдёт.",
  "chat.geo.exchange_complete":
    "Контактами обменялись. Теперь вы можете связаться друг с другом откуда угодно.",
  "chat.geo.keep_person": "Сохранить этого человека",
  "chat.geo.keep_person_desc":
    "Поделитесь своим контактом, чтобы продолжить общение, когда кто-то из вас уйдёт. Человек узнает вашу постоянную личность.",
  "chat.geo.card_sent": "Отправлено · ждём их карточку",
  "chat.thread.left_cell":
    "Вы покинули эту зону, поэтому здесь до вас не дотянуться. Обменяйтесь контактами, чтобы общаться откуда угодно.",
  "chat.thread.no_route":
    "Сейчас не дотянуться. Сообщение уйдёт, как только появится маршрут.",
  "chat.thread.empty": "Сообщений пока нет",
  "chat.thread.empty_desc": "Начните зашифрованный разговор.",
  "chat.thread.jump_latest": "Перейти к последнему сообщению",
  "chat.thread.nostr_key": "Публичный ключ Nostr",
  "chat.thread.in_range": "В зоне действия",
  "chat.thread.message": "Сообщение",
  "chat.thread.message_placeholder": "Сообщение…",
  "chat.thread.length_full": "Сообщение заполнено",
  "chat.thread.waiting_for": "Ждём возвращения {name} · {percent}",
  "chat.transfer.progress": "{done} из {total}",
  "chat.transfer.speed": "{size}/с",
  "chat.transfer.left": "осталось {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "узел",
  "chat.thread.cancel_transfer": "Отменить {name}",
  "chat.thread.hide_transfer": "Скрыть прогресс",
  "chat.thread.hide_transfer_hint": "Файл всё равно придёт",
  "chat.thread.bridged": "через мост",
  "chat.thread.invite_body":
    "Присоединяйтесь ко мне в {channel} на Airhop — приватные сообщения по mesh-сети, работающие без интернета.",
  "chat.thread.view_info": "Показать сведения о {name}",
  "chat.board.urgent_one": "Срочное объявление от {author} · {content}",
  "chat.board.urgent_one_anon": "Срочное объявление · {content}",
  "chat.thread.say_something": "Скажите что-нибудь в {channel}.",
  "chat.thread.unconfirmed_since": "С {date} доставка не подтверждалась",
  "chat.thread.no_reach": "Рядом нет узлов · это ещё никто не получил",
  "chat.thread.channel_needs_internet":
    "Интернет выключен · этот канал доходит только до тех, кто в зоне действия Bluetooth",
  "chat.thread.cell_needs_internet":
    "Интернет выключен · эта ячейка доступна только через интернет",
  "chat.thread.geo_dm_needs_internet":
    "Интернет выключен · этот разговор идёт только через интернет",
  "chat.thread.via_gateway":
    "Интернет выключен · устройство поблизости выводит это в сеть за вас",
  "chat.thread.group_queued":
    "Пока никого из этой группы нет рядом. Сообщение дойдёт, когда они появятся.",
  "chat.thread.no_group_key":
    "Вы больше не в этой группе, поэтому отправить не получится",
  "chat.thread.no_reach_offline":
    "Интернет выключен и рядом нет узлов · это ещё никто не получил",
  "chat.thread.mention": "Упомянуть {name}",
  "chat.thread.someone_talking": "{hold}. Сейчас говорит {name}.",
  "chat.thread.attach_note":
    "Видео и файлы отправляются только в зоне Bluetooth. Фото и голосовые заметки доходят и до интернет-контактов, пока вы в сети.",
  "chat.thread.media_securing":
    "Сначала настраивается шифрование с этим человеком. Попробуйте через минуту.",
  "chat.thread.media_unsupported":
    "Приложение этого человека не принимает зашифрованные фото и голосовые заметки, поэтому отправка отменена.",
  "chat.thread.media_tor":
    "Фото и голосовые заметки не уходят через интернет, пока включён Tor.",
  "chat.thread.message_peer": "Написать {name}",
  "chat.thread.send": "Отправить сообщение",
  "chat.thread.group": "Группа",
  "chat.bridge.nearby_only":
    "Только рядом: не пускать это сообщение на мост сети",
  "chat.bridge.nearby_label": "Только рядом · остаётся на Bluetooth",
  "chat.bridge.bridging_label":
    "Передаётся в соседние зоны · нажмите, чтобы оставить только рядом",
  "chat.screenshot.you_took": "Вы сделали снимок экрана",
  "chat.screenshot.you_took_private":
    "Вы сделали снимок экрана · никого не уведомили",
  "chat.screenshot.peer_took": "{name} сделал снимок экрана",
  "chat.screenshot.notified_dm":
    "{name} уведомлён о том, что вы сделали снимок экрана этого разговора.",
  "chat.screenshot.notified":
    "Все в этом канале уведомлены о том, что вы сделали снимок экрана.",
  "chat.screenshot.not_notified":
    "Никого не уведомили. Этот канал открытый, и объявление о снимке экрана зафиксировало бы, что вы здесь были.",
  "chat.thread.error": "Ошибка",
  "chat.thread.go_back": "Назад",
  "chat.bubble.via_bridge": "через мост сети",
  "chat.bubble.view_profile": "Открыть профиль {name}",
  "chat.bubble.forwarded": "Переслано",
  "chat.bubble.attachment": "вложение",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Дважды коснитесь и удерживайте для других действий",
  "chat.bubble.more_options": "Другие действия",
  "chat.bubble.open_link": "Открыть {link}",
  "chat.bubble.link_confirm_body":
    "Откроется в браузере, вне Airhop. Сайт сможет увидеть ваш IP-адрес.",
  "chat.bubble.link_confirm_open": "Открыть",
  "chat.bubble.status_delivered": "Доставлено",
  "chat.bubble.status_read": "Прочитано",
  "chat.bubble.failed_retry": "Не отправлено. Нажмите, чтобы повторить.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Сведения о сообщении",
  "chat.info.delivered_to": "Доставлено: {name}",
  "chat.info.read_by": "Прочитано: {name}",
  "chat.info.group_reach_desc":
    "Доступны сейчас, это не подтверждение доставки",
  "chat.info.group_alone": "Других участников нет",
  "chat.info.today_at": "Сегодня {time}",
  "chat.info.sending": "Отправка…",
  "chat.info.failed": "Не отправлено",
  "chat.info.courier": "Несёт другой человек",
  "chat.info.courier_desc": "Передано сети для доставки по возможности",
  "chat.info.sent": "Отправлено",
  "chat.info.queued": "Ждёт отправки",
  "chat.info.queued_desc":
    "Хранится на этом телефоне, пока не появится маршрут",
  "chat.info.waiting": "Ожидание…",
  "chat.info.reclaimed": "Возвращено",
  "chat.info.reclaimed_desc":
    "Вы вернули этот платёж в кошелёк, поэтому он не будет доставлен",
  "chat.action.info": "Сведения о сообщении",
  "chat.action.save_photos": "Сохранить в фото",
  "chat.action.save_copy": "Сохранить копию",
  "chat.action.forward": "Переслать",
  "chat.action.select": "Выбрать",
  "chat.select.cancel": "Отменить выбор",
  "chat.action.reply": "Ответить",
  "chat.action.react": "Отреагировать {emoji}",
  "chat.reply.replying_to": "Ответ для {name}",
  "chat.reply.cancel": "Отменить ответ",
  "chat.reply.a11y": "В ответ {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Показать цитируемое сообщение",
  "chat.reaction.chip": "Реакция {emoji}",
  "chat.preview.reaction": "Поставлена реакция {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Отправлено из bitchat. Airhop не может это открыть.",
  "chat.remote_media.tap_load": "Нажмите, чтобы загрузить",
  "chat.remote_media.loading": "Загрузка…",
  "chat.remote_media.failed": "Не загружено. Нажмите, чтобы повторить.",
  "chat.remote_media.internet_off": "Интернет выключен",
  "chat.remote_media.tor_paused": "Приостановлено, пока включён Tor",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Камера",
  "chat.attach.camera_desc": "Снять фото или видео",
  "chat.attach.camera_desc_photo": "Сделать фото",
  "chat.attach.video": "Снять видео",
  "chat.attach.video_desc": "Снять короткий клип",
  "chat.attach.library": "Медиатека",
  "chat.attach.library_desc": "Выбрать из медиатеки",
  "chat.attach.document": "Документ",
  "chat.attach.document_desc": "Отправить любой файл или PDF",
  "chat.attach.voice": "Голосовая заметка",
  "chat.attach.voice_desc": "Записать и отправить голосовую заметку",
  "chat.attach.ecash": "Отправить ecash",
  "chat.attach.ecash_desc": "Отправить сатоши Cashu из кошелька",
  "chat.attach.location": "Геопозиция",
  "chat.attach.location_desc": "Отправить, где вы сейчас",
  "chat.attach.live": "Начать эфир",
  "chat.attach.live_desc": "Транслируйте камеру людям поблизости",
  "chat.attach.title": "Вложить",
  "chat.attach.send_anyway": "Всё равно отправить",
  "chat.attach.bitchat_unopenable": "Возможно, они не смогут это открыть",
  "chat.attach.bitchat_unopenable_body":
    "{name} пользуется bitchat: он показывает фото и голосовые заметки, а всё остальное перечисляет как файл, который не может открыть. Файл дойдёт, но открыть его может не получиться.",
  "chat.attach.file": "Вложить файл",
  "chat.attach.unavailable": "Вложения здесь недоступны",
  "chat.attach.not_sent": "Вложение не отправлено",
  "chat.attach.empty_file": "Этот файл пуст, отправлять нечего.",
  "chat.attach.read_failed":
    "Что-то пошло не так при чтении файла. Попробуйте другой.",
  "chat.attach.caption": "Добавить подпись…",
  "chat.attach.send": "Отправить вложение",
  "chat.attach.generic": "Вложение",
  "chat.video_prep.preparing": "Подготовка видео",
  "chat.video_prep.retrying": "Дополнительное сжатие",
  "chat.video_prep.waiting": "Видео ждёт подготовки",
  "chat.video_prep.cancel": "Остановить подготовку этого видео",
  "chat.video_prep.too_large":
    "Не удалось уменьшить это видео настолько, чтобы его отправить.",
  "chat.video_prep.unreadable":
    "Не удалось открыть это видео. Попробуйте другое.",
  "chat.video_prep.failed":
    "Что-то пошло не так при подготовке видео. Попробуйте ещё раз.",
  "chat.video_prep.interrupted":
    "Вы вышли из Airhop до того, как видео было готово. Попробуйте отправить его снова.",
  "chat.trim.play": "Воспроизвести превью",
  "chat.trim.pause": "Приостановить превью",
  "chat.trim.start": "Начало клипа",
  "chat.trim.end": "Конец клипа",
  "chat.media.view_full": "Открыть фото на весь экран",
  "chat.media.gone_photo": "Фото нет на этом устройстве",
  "chat.media.gone_video": "Видео нет на этом устройстве",
  "chat.media.gone_voice": "Голосовой заметки нет на этом устройстве",
  "chat.media.gone_file": "Файла нет на этом устройстве",
  "chat.media.gone_note":
    "Удалено с этого телефона или не перенесено со старого",
  "chat.media.ask_resend": "Попросить снова",
  "chat.media.resend_draft": "Можешь ещё раз прислать {kind}?",
  "chat.media.kind_photo": "фото",
  "chat.media.kind_video": "видео",
  "chat.media.kind_voice": "голосовую заметку",
  "chat.media.kind_file": "файл",
  "chat.media.pause_voice": "Пауза голосовой заметки",
  "chat.media.play_voice": "Воспроизвести голосовую заметку",
  "chat.media.pause_video": "Приостановить видео",
  "chat.media.play_video": "Воспроизвести видео",
  "chat.media.voice_back": "Назад на 5 секунд",
  "chat.media.voice_forward": "Вперёд на 5 секунд",
  "chat.media.image": "Изображение",
  "chat.media.tap_load_photo": "Нажмите, чтобы загрузить фото",
  "chat.media.tap_load_voice": "Нажмите, чтобы загрузить голосовую заметку",
  "chat.media.open_document": "Открыть {name}",
  "chat.media.document": "документ",
  "chat.media.tap_load_video": "Нажмите, чтобы загрузить видео",
  "chat.media.video": "Видео",
  "chat.media.photo": "Фото",
  "chat.media.close_photo": "Закрыть фото",
  "chat.media.save_photo": "Сохранить фото в вашу медиатеку",
  "chat.media.share_photo": "Поделиться фото",
  "chat.media.saved_videos": "Сохранено в ваши видео",
  "chat.media.saved_photos": "Сохранено в ваши фото",
  "chat.media.not_saved": "Не сохранено",
  "chat.media.cant_open": "Не удалось открыть файл",
  "chat.media.no_app":
    "На этом устройстве нет приложения, способного открыть этот файл или поделиться им.",
  "chat.media.open_failed": "Файл не открылся. Возможно, он удалён из кэша.",
  "media.blocked.nostr_only":
    "Вы знаете этого человека только через ретранслятор. Доступен только текст. Для фото, файлов и голосовых заметок нужен Bluetooth.",
  "media.blocked.private_channel":
    "Широковещательное вложение подписано, но не зашифровано, поэтому в приватном канале оно оказалось бы открытым, тогда как текст здесь остаётся зашифрованным.",
  "media.blocked.private_group":
    "Широковещательное вложение подписано, но не зашифровано, поэтому в приватной группе оно оказалось бы открытым, тогда как текст здесь остаётся зашифрованным.",
  "media.blocked.group_voice":
    "Голосовая связь доходит до участников группы в радиусе Bluetooth. Сейчас никого из этой группы нет в радиусе. Для голосовой заметки в группу нужен интернет.",
  "media.blocked.group_voice_tor":
    "Голосовая связь доходит до участников группы в радиусе Bluetooth. Сейчас никого из этой группы нет в радиусе. Голосовая заметка не уходит через интернет, пока включён Tor.",
  "media.blocked.group_voice_off":
    "Разговор в группе идёт через голосовую связь, а она выключена. Включите её в настройках, чтобы вас слышали участники в радиусе Bluetooth.",
  "media.blocked.location_channel":
    "Канал местоположения доходит до людей через интернет, а фото, файлы и голосовые заметки идут по Bluetooth, поэтому они никогда не дойдут.",

  // ---- Chats: location pin ----
  "chat.location.sent_summary": "Геопозиция отправлена",
  "chat.location.received_summary": "Поделился геопозицией",
  "chat.location.title": "Геопозиция",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Открыть в картах",
  "chat.location.no_forward": "Геопозиция не пересылается",
  "chat.location.no_forward_body":
    "Геопозиция отправляется одному человеку. Если она нужна кому-то ещё, отправьте свою.",
  "chat.location.no_fix": "Разрешите геопозицию, чтобы увидеть расстояние",
  "chat.location.send_title": "Отправить геопозицию",
  "chat.location.send_body":
    "{name} увидит одну точку: где вы сейчас. Она не обновляется.",
  "chat.location.send": "Отправить геопозицию",
  "chat.location.finding": "Определяем вашу геопозицию…",
  "chat.location.no_location": "Не удалось определить геопозицию",
  "chat.location.no_location_body":
    "Разрешите доступ к геопозиции, убедитесь, что службы геолокации включены, и попробуйте снова.",
  "chat.location.not_delivered": "Не удалось отправить геопозицию",
  "chat.location.not_delivered_body":
    "Геопозицию стоит отправлять, только пока она актуальна, поэтому она не откладывается на потом. Попробуйте снова, когда {name} будет доступен.",
  "chat.location.direction.n": "к северу",
  "chat.location.direction.ne": "к северо-востоку",
  "chat.location.direction.e": "к востоку",
  "chat.location.direction.se": "к юго-востоку",
  "chat.location.direction.s": "к югу",
  "chat.location.direction.sw": "к юго-западу",
  "chat.location.direction.w": "к западу",
  "chat.location.direction.nw": "к северо-западу",

  // ---- Chats: ring ----
  "chat.ring.sent_summary": "Звонок отправлен",
  "chat.ring.received_summary": "Позвонил вам",
  "chat.ring.alert.title": "{sender} звонит вам",
  "chat.ring.alert.body": "Проверьте свои сообщения",
  "chat.ring.alert.open": "Открыть",
  "chat.ring.alert.snooze": "Отложить на 1 час",
  "chat.ring.sent_snoozed": "Звонок отправлен · отложено",
  "chat.ring.sent_too_soon": "Звонок отправлен · слишком рано",
  "chat.ring.sent_not_allowed": "Звонок отправлен · не разрешено",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Голосовые заметки здесь недоступны",
  "chat.voice.hold_live": "Удерживайте, чтобы говорить в эфир",
  "chat.voice.hold_record": "Удерживайте, чтобы записать голосовую заметку",
  "chat.voice.cancel_recording": "Отменить запись",
  "chat.voice.slide_cancel": "Проведите, чтобы отменить",
  "chat.voice.release_cancel": "Отпустите, чтобы отменить",
  "chat.voice.a11y_toggle":
    "Дважды коснитесь, чтобы начать или закончить говорить.",
  "chat.voice.limit_reached":
    "Достигнут предел в две минуты, отпустите для отправки",
  "chat.voice.limit_sent": "Достигнут предел в две минуты, заметка отправлена",
  "chat.voice.stop_send": "Остановить запись и отправить",
  "chat.voice.not_recorded": "Голосовая заметка не записалась",
  "chat.video_note.hold": "Удерживайте, чтобы записать видеосообщение",
  "chat.video_note.a11y_toggle":
    "Дважды коснитесь, чтобы начать или остановить запись.",
  "chat.video_note.not_recorded": "Видеосообщение не записалось",
  "chat.video_note.limit_sent": "Время вышло, видеосообщение отправлено",
  "chat.video_note.a11y": "Видеосообщение, дважды коснитесь для звука",
  "chat.video_note.sound_on": "Включить звук",
  "chat.video_note.sound_off": "Выключить звук",
  "chat.live_video.preview": "Прямой эфир",
  "chat.live_video.badge": "Эфир",
  "chat.live_video.reconnecting": "Переподключение…",
  "chat.live_video.a11y": "{name} в эфире. Коснитесь дважды, чтобы смотреть.",
  "chat.live_video.live_from": "{name} в эфире",
  "chat.live_video.sound": "Звук",
  "chat.live_video.ended": "Эфир завершён",
  "chat.live_video.title": "Прямой эфир",
  "chat.live_video.go_live": "Начать эфир",
  "chat.live_video.end": "Завершить",
  "chat.live_video.ending": "Завершение…",
  "chat.live_video.end_title": "Завершить эфир?",
  "chat.live_video.end_body":
    "При завершении запись останется в этом чате. При удалении всех зрителей попросят её стереть.",
  "chat.live_video.discard": "Удалить",
  "chat.live_video.keep": "Продолжить эфир",
  "chat.live_video.audience_room": "Смотреть могут все в радиусе Bluetooth.",
  "chat.live_video.audience_dm": "Смотреть может только {name}.",
  "chat.live_video.nobody": "Сейчас рядом нет никого, кто мог бы смотреть.",
  "chat.live_video.quality_low": "Низкое",
  "chat.live_video.quality_medium": "Среднее",
  "chat.live_video.quality_high": "Высокое",
  "chat.live_video.quality_low_hint":
    "По Bluetooth доходит до людей за несколько переходов",
  "chat.live_video.quality_medium_hint":
    "Чётче, для зрителей по Wi-Fi Aware или в той же сети Wi-Fi",
  "chat.live_video.quality_high_hint":
    "Чётче всего, для зрителей по Wi-Fi Aware или в той же сети Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Нужен Wi-Fi рядом",
  "chat.live_video.quality_bluetooth_note":
    "Среднему и Высокому нужен Wi-Fi рядом",
  "chat.live_video.signal_good": "Успевает",
  "chat.live_video.signal_weak": "Отстаёт",
  "chat.live_video.signal_poor":
    "Слишком медленно для видео, передаётся только звук",
  "chat.live_video.mic": "Микрофон",
  "chat.live_video.no_sound": "Без звука",
  "chat.live_video.flip": "Сменить камеру",
  "chat.live_video.camera_lost": "Камера остановилась, поэтому эфир завершён",
  "chat.live_video.failed": "Не удалось начать эфир",
  "chat.live_video.kept_here":
    "Слишком длинно, чтобы отправить файлом. У каждого зрителя остаётся своя копия.",
  "chat.voice.lift_lock": "Проведите вверх для записи без рук",
  "chat.voice.live_speaking": "{name} говорит",
  "chat.voice.live_ended": "Завершено",
  "chat.voice.live_stopped": "Голосовой эфир завершён",
  "voice.unavailable": "Голосовая связь недоступна",
  "voice.recording_stopped": "Запись остановлена",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Доступ к камере",
  "chat.perm.camera_purpose": "снять фото для отправки",
  "chat.perm.photo_label": "Доступ к фото",
  "chat.perm.photo_purpose": "выбрать фото или видео для отправки",
  "chat.perm.photo_save_purpose": "сохранить это в ваши фото",
  "chat.perm.mic_label": "Доступ к микрофону",
  "chat.perm.mic_live_purpose": "говорить с людьми поблизости",
  "chat.perm.mic_note_purpose": "записать голосовую заметку",
  "chat.perm.video_note_purpose": "записать видеосообщение",
  "chat.perm.live_video_purpose": "начать прямой эфир",
  "chat.perm.recording_stopped": "Запись остановлена",
  "chat.perm.record_failed":
    "Не удалось начать запись. Проверьте разрешения микрофона.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Получено",
  "chat.ecash.reclaimed": "Возвращено",
  "chat.ecash.locked": "Привязано к другому человеку",
  "chat.ecash.claiming": "Получаем…",
  "chat.ecash.claim": "Получить",
  "chat.ecash.claim_amount": "Получить {amount} {unit}",
  "chat.ecash.already_claimed": "Уже получено",
  "chat.ecash.already_claimed_body":
    "Всё из этого токена уже в вашем кошельке, поэтому ничего не добавилось.",

  // ---- Chats: channel info ----
  "chat.info.about": "Описание",
  "chat.info.group_desc":
    "Приватная группа. Читать её могут только участники, через Bluetooth или интернет.",
  "chat.info.teleported_desc":
    "Открытый канал местоположения для этой ячейки geohash. Им делятся через интернет все, кто в ячейке, на Airhop или bitchat. Вы телепортировались, а не находитесь здесь физически.",
  "chat.info.custom_desc":
    "Свой канал. Присоединиться может любой, кто знает название, с любого устройства Airhop или bitchat.",
  "chat.info.private_e2ee": "Приватный · сквозное шифрование",
  "chat.info.public_plain": "Открытый · без шифрования",
  "chat.info.teleport_privacy":
    "Место, куда вы телепортировались. Канал доходит через интернет до всех в этой ячейке и ни до кого в зоне действия Bluetooth.",
  "chat.info.location_off_privacy":
    "Геопозиция отключена, поэтому этот канал доходит только до устройств поблизости по Bluetooth. Включите геопозицию, чтобы дотянуться до его зоны через интернет.",
  "chat.info.invite_privacy":
    "Читать могут только те, кого вы пригласили по ссылке. От всех остальных канал скрыт, даже от узлов поблизости.",
  "chat.info.public_privacy":
    "Любой, кто присоединится, может читать все сообщения. Для приватного разговора используйте личные сообщения: в них сквозное шифрование.",
  "chat.info.remove_member": "Удалить участника",
  "chat.info.remove_member_body":
    "Удалить {name} из группы? Ключ группы сменится, поэтому новые сообщения человек читать не сможет.",
  "chat.info.message_member": "Написать {name}",
  "chat.info.remove_member_a11y": "Удалить {name}",
  "chat.info.no_addable":
    "Нет доступных узлов для добавления. Участники должны быть поблизости.",
  "chat.info.teleported_tag": "{level}  ·  телепорт",
  "chat.info.active": "Активные",
  "chat.info.members": "Участники",
  "chat.info.bookmark": "Сохранить это место",
  "chat.info.remove_bookmark": "Убрать из сохранённых",
  "chat.info.default_notice":
    "Стандартные каналы нельзя покинуть. Они часть протокола сети Airhop.",
  "chat.info.custom_channel": "Свой канал",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Копировать geohash",
  "chat.info.relays": "Ретрансляторы",
  "chat.info.show_relays": "Показать ретрансляторы, несущие этот канал",
  "chat.info.relay_custom": "свой",
  "chat.info.relays_none":
    "Нет. Сейчас эта ячейка работает только по Bluetooth.",
  "chat.info.search_members": "Поиск участников",
  "chat.info.search_members_placeholder": "Поиск участников…",
  "chat.info.teleported": "Телепорт",
  "chat.info.creator": "Создатель",
  "chat.info.no_matches": "Совпадений нет",
  "chat.info.no_one_here": "Здесь пока никого нет",
  "chat.info.add_members": "Добавить участников",
  "chat.info.add_selected": "Добавить выбранных участников",
  "chat.info.add": "Добавить",
  "chat.info.leave_group": "Покинуть группу",
  "chat.info.leave_channel": "Покинуть канал",
  "chat.info.leave": "Покинуть",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Общаетесь с {date}",
  "chat.contact.verified_since": "Подтверждён с {date}",
  "chat.contact.anonymous": "Аноним",
  "chat.contact.anonymous_desc":
    "Псевдоним, привязанный к geohash, без постоянной личности для проверки",
  "chat.contact.verified": "Подтверждён",
  "chat.contact.verified_desc": "Вы отсканировали их QR-код",
  "chat.contact.verified_desc_compared": "Вы сверили коды друг с другом",
  "chat.contact.not_verified": "Не подтверждён",
  "chat.contact.not_verified_desc":
    "Отсканируйте код или сверьте его по звонку, чтобы убедиться, что это действительно он",
  "chat.contact.e2ee": "Сквозное шифрование",
  "chat.contact.e2ee_nostr":
    "Упаковано по NIP-17, поэтому ретрансляторы не могут это прочитать",
  "chat.contact.e2ee_mesh":
    "Noise XX плюс Double Ratchet между устройствами Airhop",
  "chat.contact.copy_nostr": "Копировать публичный ключ Nostr",
  "chat.contact.nostr_key": "Публичный ключ Nostr",
  "chat.contact.cell_key_note":
    "Этот ключ принадлежит зоне, где вы встретились. Он изменится, если кто-то из вас уйдёт, и разговор на этом закончится. Обменяйтесь контактами, чтобы общаться откуда угодно.",
  "chat.contact.peer_name": "Имя узла",
  "chat.contact.peer_id": "Идентификатор узла",
  "chat.contact.rename": "Переименовать",
  "chat.contact.rename_needs_contact":
    "Переименовывать можно тех, чьи ключи у вас есть. Сначала обменяйтесь контактами, и тогда это станет именем, которое видите только вы.",
  "chat.contact.rename_needs_keys":
    "Для этого контакта пока нет ключей. Напишите человеку или отсканируйте его код, и тогда сможете дать ему имя, которое видите только вы.",
  "chat.contact.renamed_by_you": "Ваше имя для него",
  "chat.contact.copy_peer_id": "Копировать идентификатор узла",
  "chat.contact.verify": "Подтвердить контакт",
  "chat.contact.allow_ring": "Разрешить уведомления о звонке",
  "chat.contact.allow_ring_desc":
    "Разрешите им заставить ваш телефон звонить, чтобы привлечь ваше внимание, даже если этот разговор заглушён. Беззвучный режим и «Не беспокоить» по-прежнему действуют.",
  "chat.contact.allow_ring_needs_keys":
    "Для этого контакта пока нет ключей. Напишите человеку или отсканируйте его код, чтобы разрешить ему звонить вам.",
  "chat.contact.allow_ring_master_off":
    "Никто не сможет заставить ваш телефон звонить, пока вы не включите {setting} в Настройках.",
  "chat.contact.ring_action": "Позвонить",
  "chat.contact.ringing": "Звонит…",
  "chat.contact.ring_hint_nearby": "Звонок работает, только пока они рядом",
  "chat.contact.ring_hint_not_allowed": "Они не разрешили вам им звонить",
  "chat.contact.ring_hint_snoozed": "Они пока отложили звонки",
  "chat.contact.ring_hint_too_soon": "Им звонили только что",
  "chat.contact.ring_hint_again_in": "Позвонить снова через {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Объявления",
  "chat.notices.post_area": "Опубликовать объявление в этой зоне",
  "chat.notices.post_mesh": "Опубликовать объявление в сети",
  "chat.notices.mark_urgent": "Пометить как срочное",
  "chat.notices.post": "Опубликовать объявление",
  "chat.notices.post_short": "Опубликовать",
  "chat.notices.delete": "Удалить объявление",
  "chat.notices.delete_title": "Удалить это объявление?",
  "chat.notices.delete_body":
    "Всех, у кого оно есть, попросят его удалить. Это действие нельзя отменить.",
  "chat.notices.permanent": "Бессрочно",
  "chat.notices.fades_soon": "скоро исчезнет",
  "chat.notices.1_hour": "1 час",
  "chat.notices.6_hours": "6 часов",
  "chat.notices.24_hours": "24 часа",
  "chat.notices.7_days": "7 дней",
  "chat.notices.fading": "исчезает",
  "chat.notices.scope_geo": "Гео",
  "chat.notices.scope_mesh": "Сеть",
  "chat.notices.urgent_short": "Срочно",
  "chat.notices.permanent_warning":
    "Не исчезает никогда. Публично и привязано к этой зоне, отозвать нельзя.",
  "chat.notices.none":
    "Объявлений пока нет. Опубликуйте своё, и оно останется здесь для других.",

  // ---- Chats: search results ----
  "chat.search.photos": "Фото",
  "chat.search.videos": "Видео",
  "chat.search.audio": "Аудио",
  "chat.search.documents": "Документы",
  "chat.search.links": "Ссылки",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Фильтр: {filter}",
  "chat.search.no_photos": "Фото пока нет",
  "chat.search.no_videos": "Видео пока нет",
  "chat.search.no_audio": "Аудио пока нет",
  "chat.search.no_documents": "Документов пока нет",
  "chat.search.no_links": "Ссылок пока нет",
  "chat.search.no_ecash": "Ecash пока нет",
  "chat.search.no_photos_matching": "Нет фото по запросу «{query}»",
  "chat.search.no_videos_matching": "Нет видео по запросу «{query}»",
  "chat.search.no_audio_matching": "Нет аудио по запросу «{query}»",
  "chat.search.no_documents_matching": "Нет документов по запросу «{query}»",
  "chat.search.no_links_matching": "Нет ссылок по запросу «{query}»",
  "chat.search.no_ecash_matching": "Нет ecash по запросу «{query}»",
  "chat.search.result_a11y": "{chat}, {kind} от {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind}, отправлено вами",
  "chat.search.section_chats": "Чаты",
  "chat.search.section_messages": "Сообщения",
  "chat.search.section_notices": "Объявления",
  "chat.search.hint": "Ищите по сообщениям и чатам или выберите фильтр выше.",
  "chat.search.no_results": "Нет результатов по запросу «{query}»",
  "chat.search.open_chat": "Открыть {name}",
  "chat.search.message_a11y": "{chat}, сообщение от {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, ваше сообщение: {snippet}",
  "chat.search.notice_a11y": "Объявление в {chat} от {author}: {snippet}",
  "chat.search.urgent": "Срочно ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Отметить все прочитанными",
  "chat.notif.clear_list": "Очистить список",
  "chat.notif.title": "Уведомления",
  "chat.notif.clear_short": "Очистить",
  "chat.notif.close": "Закрыть уведомления",
  "chat.notif.none": "Уведомлений пока нет",
  "chat.notif.none_desc":
    "Сообщения, упоминания и объявления из ваших каналов и чатов появятся здесь.",
  "chat.notif.new": "Новое",
  "chat.notif.notice_in": "объявление в {channel}",
  "chat.notif.in_room": "в {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Переслать в…",
  "chat.forward.to": "Переслать: {name}",
  "chat.forward.cant_send_here": "Сюда переслать нельзя",
  "chat.forward.cant_send_to": "Нельзя переслать: {name}",
  "chat.forward.too_long_for_dm":
    "Слишком длинное для личного сообщения. Перешлите его в канал или группу.",
  "chat.forward.too_long_for_public":
    "Слишком длинно для публичной комнаты, там это скроют как спам. Перешлите в группу.",
  "chat.forward.channels": "Каналы",
  "chat.forward.groups": "Группы",
  "chat.forward.locations": "Места",
  "chat.forward.dms": "Личные сообщения",
  "chat.forward.none": "Других чатов пока нет",
  "chat.forward.app_row": "Не переслано",
  "chat.forward.app_row_body":
    "Эта строка от Airhop, а не от человека, так что пересылать нечего.",
  "chat.forward.has_ecash":
    "Здесь есть ecash, и деньги достанутся тому, кто заберёт его первым, поэтому это не пересылается.",
  "chat.forward.public_title": "Переслать в {name}?",
  "chat.forward.public_mesh_body":
    "Там это сможет прочитать любой поблизости, и вернуть это будет нельзя.",
  "chat.forward.public_geo_body":
    "Там это сможет прочитать любой в этой зоне, в том числе через публичные интернет-ретрансляторы, и вернуть это будет нельзя.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Запускаем сеть…",
  "mesh.banner.no_bluetooth":
    "На этом устройстве нет Bluetooth · только интернет",
  "mesh.banner.bluetooth_off": "Bluetooth выключен · сеть недоступна",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth выключен · сеть работает через Wi-Fi",
  "mesh.banner.permission_needed": "Нужно разрешение на Bluetooth",
  "mesh.banner.blocked": "Bluetooth заблокирован · разрешите его в настройках",
  "mesh.banner.advertising_unsupported":
    "Этот телефон видит других, но его самого найти нельзя",
  "mesh.banner.paused": "Сеть приостановлена · вы отошли",
  "mesh.banner.location_off":
    "Геопозиция выключена · каналы местоположения только поблизости",
  "mesh.banner.battery_saver": "Энергосбережение · сканируем реже",
  "mesh.banner.wipe_incomplete":
    "Очистка не завершена · часть данных могла остаться, повторим при открытии",
  "mesh.banner.identity_elsewhere":
    "Ваша личность есть и на другом телефоне · сотрите тот, которым не пользуетесь",
  "mesh.banner.wifi_off": "Wi-Fi выключен · большие файлы уходят медленнее",
  "mesh.banner.clock_skew":
    "Часы этого телефона идут неверно · включите автоматические дату и время",
  "mesh.banner.internet_off": "Интернет выключен · только Bluetooth",
  "mesh.banner.relaying": "Локальных узлов нет · передаём через Nostr",
  "mesh.banner.tor": "Tor включён · трафик направляется через него",
  "mesh.banner.tor_starting": "Запускаем Tor · подключаемся",
  "mesh.banner.tor_blocked":
    "Tor не смог подключиться · сеть всё равно работает",
  "mesh.banner.gateway":
    "Интернет-шлюз включён · передаём для узлов поблизости",
  "mesh.banner.bridge": "Мост сети включён · открытый чат связан",
  "mesh.banner.background_limits": "{brand} может приостанавливать сеть в фоне",
  "mesh.banner.action.turn_on": "Включить",
  "mesh.banner.action.allow": "Разрешить",
  "mesh.banner.action.resume": "Возобновить",
  "mesh.banner.action.fix": "Исправить",
  "mesh.banner.hint.resume": "Снова запускает сеть",
  "mesh.banner.hint.enable_bluetooth": "Просит Android включить Bluetooth",
  "mesh.banner.hint.app_settings":
    "Открывает разрешения Airhop в системных настройках",
  "mesh.banner.hint.battery_settings":
    "Открывает настройки фоновой активности этого телефона",
  "mesh.banner.hint.tor_settings": "Открывает настройки Tor в Airhop",
  "mesh.banner.hint.enable_location":
    "Запрашивает доступ к геопозиции или объясняет, как разрешить его в настройках",
  "mesh.banner.dismiss": "Скрыть: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Скрывает это уведомление насовсем",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Ищем узлы поблизости…",
  "mesh.radar.starting": "Запускаем сеть…",
  "mesh.radar.no_bluetooth": "На этом устройстве нет Bluetooth",
  "mesh.radar.bluetooth_off": "Bluetooth выключен · не сканируем",
  "mesh.radar.permission_needed": "Нужно разрешение на Bluetooth",
  "mesh.radar.blocked": "Bluetooth заблокирован",
  "mesh.radar.hint_rings":
    "Кольца показывают силу сигнала BLE, а не расстояние",
  "mesh.radar.hint_checking": "Проверяем Bluetooth и разрешения",
  "mesh.radar.hint_internet": "Сообщения всё равно идут через интернет",
  "mesh.radar.hint_turn_on": "Включите Bluetooth, чтобы находить узлы",
  "mesh.radar.hint_allow": "Разрешите Bluetooth, чтобы находить узлы",
  "mesh.radar.hint_allow_settings":
    "Разрешите Bluetooth в настройках, чтобы находить узлы",
  "mesh.radar.signal_strong": "Сильный",
  "mesh.radar.signal_medium": "Средний",
  "mesh.radar.signal_weak": "Слабый",
  "mesh.radar.you_center": "Вы, в центре сети",
  "mesh.radar.sonar_hint":
    "Проигрывает звук сонара. Сканирование и так идёт постоянно.",
  "mesh.radar.paused": "Сеть приостановлена · вы отошли",
  "mesh.radar.ring_hint":
    "Положение кольца отражает силу сигнала, а не расстояние",
  "mesh.radar.set_online":
    "Поставьте статус «В сети» в профиле, чтобы находить узлы",
  "mesh.radar.peer_in_range": "{name}, в зоне действия",
  "mesh.radar.peer_recent": "{name}, недавно виден",
  "mesh.radar.relay_in_range": "{name}, узел-ретранслятор, в зоне действия",
  "mesh.radar.relay_recent": "{name}, узел-ретранслятор, недавно виден",
  "mesh.radar.peer_hint":
    "Открывает действия: написать этому узлу или заплатить",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Узлов поблизости нет",
  "mesh.peer.none_desc":
    "Другие устройства Airhop или bitchat в зоне действия Bluetooth появятся здесь.",
  "mesh.peer.id_copied": "Идентификатор узла скопирован",
  "mesh.peer.copy_id": "Копировать идентификатор узла",
  "mesh.peer.their_name": "Известен как {name}",
  "mesh.peer.in_range": "В зоне действия",
  "mesh.peer.relay": "Узел-ретранслятор",
  "mesh.peer.relay_body":
    "Приёмник, который кто-то оставил работать, чтобы расширить сеть. Он несёт сообщения, которые не может прочитать. Здесь некому писать.",
  "mesh.peer.relay_firmware": "Прошивка {version}",
  "mesh.peer.relay_named": "{name}, узел-ретранслятор",
  "mesh.peer.send_dm": "Отправить личное сообщение",
  "mesh.peer.message": "Сообщение",
  "mesh.peer.send_sats": "Отправить ecash",
  "mesh.peer.view_peer_online": "Открыть узел {name}, в сети",
  "mesh.peer.view_relay_online":
    "Открыть узел {name}, в сети, узел-ретранслятор",
  "mesh.peer.last_seen_at": "Был в сети {ago}",
  "mesh.peer.direct": "Прямое соединение",
  "mesh.peer.check_distance": "Измерить расстояние",
  "mesh.peer.checking": "Измеряем",
  "mesh.peer.no_reply": "Нет ответа",
  "mesh.peer.no_reply_hint":
    "Возможно, человек ушёл или его приложение не отвечает",
  "mesh.peer.rtt": "{ms} мс",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Регион",
  "mesh.level.province": "Область",
  "mesh.level.city": "Город",
  "mesh.level.neighborhood": "Район",
  "mesh.level.block": "Квартал",
  "mesh.level.building": "Здание",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Доступно",
  "wallet.balance.unit_hint": "Переключает между сатоши и биткойном",
  "wallet.balance.a11y": "Баланс {value} {unit}",
  "wallet.balance.locked":
    "Хранилище кошелька заблокировано. Ваш ecash лежит в зашифрованном файле, ключ от которого хранится в связке ключей устройства, и открыть его не удалось. Разблокируйте устройство и откройте Airhop заново.",
  "wallet.balance.tor_blocked":
    "Tor включён, поэтому запросы к монетному двору заблокированы: они пошли бы по открытой сети и связали ваш IP с вашим ecash. Отправка и приём через сеть по-прежнему работают. Чтобы всё же связаться с монетными дворами, включите {setting} в Настройках.",
  "wallet.balance.offline":
    "Нет сети. Вы по-прежнему можете платить людям рядом и отправлять токены.",
  "wallet.balance.internet_off":
    "Интернет выключен, поэтому кошелёк работает только рядом. Включите {setting} в Настройках, чтобы связаться с монетными дворами.",
  "wallet.balance.unconfirmed_note":
    "{amount} ещё не подтверждено монетным двором",
  "wallet.balance.reserved_note":
    "{amount} зарезервировано для отправки в процессе",
  "wallet.balance.other_mint_note": "{amount} на счёте другого монетного двора",
  "wallet.balance.test_mint_note":
    "Включает игровые деньги с тестового монетного двора. Это не биткойн, и обналичить их нельзя.",
  "wallet.token": "Токен",
  "wallet.action.send_disabled":
    "Отправить токен ecash — недоступно при нулевом балансе",
  "wallet.action.scan": "Сканировать",
  "wallet.action.scan_a11y": "Сканировать токен, счёт или npub",
  "wallet.choose.paste": "Вставить токен",
  "wallet.choose.paste_desc": "Работает без сети",
  "wallet.choose.scan": "Сканировать QR-код",
  "wallet.choose.scan_desc": "Токен Cashu из любого кошелька",
  "wallet.choose.topup": "Пополнить через Lightning",
  "wallet.choose.topup_desc": "Оплатите счёт из любого кошелька Lightning",
  "wallet.choose.token": "Создать токен",
  "wallet.choose.token_desc": "Поделитесь или покажите QR-код, даже без сети",
  "wallet.choose.zap": "Отправить zap контакту в Nostr",
  "wallet.choose.zap_desc": "На его npub, через интернет",
  "wallet.choose.invoice": "Оплатить счёт Lightning",
  "wallet.choose.invoice_desc": "Выведите на любой кошелёк Lightning",
  "wallet.choose.tor_paused": "Приостановлено, пока включён Tor",
  "wallet.choose.offline": "Нужен интернет",
  "wallet.choose.internet_off": "Интернет выключен",
  "wallet.choose.needs_mint": "Сначала добавьте монетный двор",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Не удалось собрать токен",
  "wallet.send.unverified_note":
    "Часть этого платежа составляет ecash, который монетный двор ещё не подтвердил.",
  "wallet.send.title": "Отправить ecash",
  "wallet.send.amount_in": "Сумма в {unit}",
  "wallet.send.body":
    "Собран офлайн из ecash, который у вас уже есть. Ничего не уходит с баланса окончательно, пока вы не подтвердите доставку токена.",
  "wallet.send.fee_note":
    "{spend} {unit} уходит с баланса; дополнительные {fee} покрывают комиссию монетного двора, которую иначе заплатил бы получатель",
  "wallet.send.qr_too_big":
    "Этот токен разбит на слишком много монет, чтобы поместиться в QR-код. Поделитесь им или скопируйте его либо обновите доказательства у монетного двора, чтобы объединить их.",
  "wallet.send.bearer_note":
    "Деньги принадлежат тому, у кого эта строка. Монеты зарезервированы, а не потрачены: если строка никого не достигнет, их можно вернуть в разделе «Активность».",
  "wallet.send.qr_too_big_short":
    "Этот токен разбит на слишком много монет, чтобы поместиться в QR-код. Поделитесь им или скопируйте его.",
  "wallet.send.scan_note":
    "Попросите получателя отсканировать это в своём кошельке. Токен можно вернуть, пока вы не отметите его как полученный.",
  "wallet.send.mesh_note":
    "Токен уходит как зашифрованное личное сообщение по сети. Интернет не нужен.",
  "wallet.send.no_peers_note":
    "Откройте вкладку «Сеть», чтобы найти устройства поблизости, или передайте токен другим способом.",
  "wallet.send.send_to": "Отправить: {name}",
  "wallet.send.memo": "Заметка (необязательно, идёт вместе с токеном)",
  "wallet.send.building": "Собираем…",
  "wallet.send.build": "Собрать токен",
  "wallet.send.inexact_body":
    "Ваши монеты не составляют ровно {amount} {unit} офлайн. Наименьший токен, который можно собрать, равен {spend} {unit}, а офлайн сдачи не бывает: лишние {extra} {unit} достанутся получателю.",
  "wallet.send.send_amount": "Отправить {amount}",
  "wallet.send.sent_to": "{amount} {unit} отправлено: {name}",
  "wallet.send.sent_to_body":
    "{route} Токен остаётся возвратным в разделе «Активность», пока вы не подтвердите получение или пока монетный двор не сообщит, что токен погашен.",
  "wallet.send.copy_token": "Копировать токен",
  "wallet.send.share_token": "Поделиться токеном",
  "wallet.send.open_in_wallet": "Открыть этот токен в другом кошельке",
  "wallet.send.open_in_wallet_short": "Открыть в кошельке",
  "wallet.send.to_peer": "Отправить токен узлу поблизости",
  "wallet.send.to_peer_short": "Отправить узлу",
  "wallet.send.mark_delivered": "Отметить как полученное",
  "wallet.send.they_got_it": "Получено",
  "wallet.send.keep_pending": "Оставить отправку в ожидании",
  "wallet.send.decide_later": "Решить позже",
  "wallet.send.no_peers": "В зоне действия нет узлов",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Это ваш собственный платёж",
  "wallet.receive.own_payment_body":
    "Эти монеты всё ещё зарезервированы под неурегулированную отправку, поэтому получать нечего. Нажмите «Вернуть» у того платежа, чтобы сразу положить их обратно на баланс.",
  "wallet.receive.already_have": "Уже в вашем кошельке",
  "wallet.receive.already_have_body":
    "Всё из этого токена уже хранится здесь, поэтому ничего не добавилось. Балансы не изменились.",
  "wallet.receive.claiming": "Всё ещё ждём монетный двор",
  "wallet.receive.claiming_body":
    "Предыдущее получение этого токена ещё не подтверждено монетным двором, поэтому ничего нового не отправлено. Кошелёк урегулирует это автоматически. Если монетный двор так и не принял токен, вы сможете получить его снова.",
  "wallet.receive.stored_unconfirmed":
    "Сохранено от {mint}, но ещё не подтверждено монетным двором ({reason}).",
  "wallet.receive.offline": "офлайн",
  "wallet.receive.redeemed_here":
    "Погашено в {mint}. Этот ecash теперь только ваш: копия отправителя больше не работает.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "Погашено в {mint}. Теперь это доказуемо ваше: копия этого токена у отправителя больше не работает.",
  "wallet.receive.pending_unconfirmed":
    "Сохранено от {mint}, но монетный двор ещё не подтвердил, что оно не потрачено. Подпись сходится, так что токен подлинный. Подтверждение у монетного двора пройдёт автоматически, как только вы выйдете в сеть.",
  "wallet.receive.dleq_ok":
    "Подпись монетного двора сходится, значит токен подлинный.",
  "wallet.receive.dleq_warning":
    "Пока это не подтверждено в сети, отправитель в принципе мог потратить их где-то ещё.",
  "wallet.receive.failed": "Не удалось получить",
  "wallet.receive.title": "Получить ecash",
  "wallet.receive.body":
    "Вставьте токен Cashu. В сети он сразу гасится у монетного двора; офлайн сохраняется и автоматически подтверждается у монетного двора, как только вы снова выйдете в сеть.",
  "wallet.receive.scan": "Отсканировать QR-код ecash",
  "wallet.receive.receiving": "Получаем…",
  "wallet.receive.paste": "Вставить из буфера обмена",
  "wallet.receive.trust_mint_body":
    "Добавляйте {mint}, только если доверяете тем, кто его ведёт: монетный двор держит биткойн, обеспечивающий ваши ecash. Для добавления один раз нужен интернет; после этого его токены можно получать офлайн.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap получен от {from}… и зачислен в ваш кошелёк.",
  "wallet.zap.title": "Отправить zap личности в Nostr",
  "wallet.zap.not_npub": "не npub",
  "wallet.zap.bad_key": "неверный ключ",
  "wallet.zap.invalid_pubkey": "Неверный публичный ключ",
  "wallet.zap.invalid_pubkey_body":
    "Введите npub1… или 64-символьный шестнадцатеричный публичный ключ Nostr.",
  "wallet.zap.sent": "Nutzap отправлен",
  "wallet.zap.body":
    "Если человек публикует сведения nutzap по NIP-61, ecash привязывается к его ключу, так что потратить их не может никто другой и вернуть их нельзя. Если нет, платёж уйдёт возвратным токеном. Мы сообщим, что именно произошло.",
  "wallet.zap.contact": "Отправить zap: {name}",
  "wallet.zap.pubkey_placeholder": "npub1… или 64 символа hex",
  "wallet.zap.sending": "Отправка…",
  "wallet.nostr.copied_body":
    "Передайте это кому-нибудь, и он сможет отправить вам zap из Airhop или любого другого кошелька Nostr, без всякого Bluetooth.",
  "wallet.nostr.copy_key":
    "Скопируйте свой ключ Nostr, чтобы вам могли отправлять zap",
  "wallet.nostr.your_key": "Ваш ключ Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Монетный двор добавлен",
  "wallet.mint.add_failed": "Не удалось добавить монетный двор",
  "wallet.mint.added_named": "Добавлен {name}",
  "wallet.mint.added_body":
    "{mint} выпускает {units}. Его ключи сохранены на этом устройстве, поэтому токены от него теперь можно проверять даже без интернета.",
  "wallet.mint.remove_plain":
    "Убрать {mint} из кошелька? Сохранённые ключи уйдут вместе с ним, и токены от него больше нельзя будет проверить офлайн.",
  "wallet.mint.remove_holdings":
    "{mint} держит:\n{holdings}\nУдаление сотрёт всё это с этого устройства. Сначала выведите или отправьте средства.",
  "wallet.mint.title": "Монетные дворы",
  "wallet.mint.none_desc":
    "Монетный двор выпускает и погашает ваш ecash. Добавьте его, чтобы пополнять через Lightning или принимать его токены.",
  "wallet.mint.add": "Добавить монетный двор",
  "wallet.mint.add_body":
    "Монетный двор держит биткойн, обеспечивающий ваши ecash, поэтому выбирайте тот, которому доверили бы хранимый там баланс. Адрес проверяется перед сохранением. Запустите свой через Nutshell, если не хотите доверять никому.",
  "wallet.mint.consolidate_body":
    "Токен всегда указывает только один монетный двор, поэтому баланс, разбросанный по нескольким, не оплатит сумму больше той, что лежит в самом крупном. Airhop может его перенести: каждый другой двор оплатит счёт Lightning, выставленный выбранным вами. Это стоит небольшой комиссии за маршрутизацию и требует интернета.",
  "wallet.mint.add_short": "Добавить двор",
  "wallet.mint.checking": "Проверяем…",
  "wallet.mint.remove_with_balance": "Убрать монетный двор с балансом?",
  "wallet.mint.remove": "Убрать монетный двор",
  "wallet.mint.delete_anyway": "Всё равно удалить",
  "wallet.mint.consolidate": "Перенести все балансы в один двор",
  "wallet.mint.confirm_with": "Проверить баланс в {mint}",
  "wallet.mint.available_amount": "Доступно {amount} {unit}",
  "wallet.mint.move_everything_to": "Перенести всё в {mint}",
  "wallet.mint.consolidate_title": "Перенос в один монетный двор",
  "wallet.mint.moving": "Переносим…",
  "wallet.mint.move": "Перенести",
  "wallet.mint.moved": "Перенесено",
  "wallet.mint.moved_body":
    "{amount} {unit} теперь лежит в {mint}, после {fees} {unit} комиссии за маршрутизацию Lightning.",
  "wallet.mint.nothing_moved": "Ничего не перенесено",
  "wallet.mint.move_pending": "В пути",
  "wallet.mint.deposit_pending":
    "{amount} {unit} ушли с {mint} и уже в пути к {target}. Они поступят, как только перевод будет получен, а кошелёк продолжает попытки.",
  "wallet.mint.destination": "· назначение",
  "wallet.mint.will_move": "· будет перенесено",
  "wallet.mint.issued_by": "Выпущено",
  "wallet.mint.test_badge": "Тест",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Пополнение кошелька Airhop",
  "wallet.ln.invoice_failed": "Не удалось создать счёт",
  "wallet.ln.price_failed": "Не удалось рассчитать этот счёт",
  "wallet.ln.paid": "Оплачено",
  "wallet.ln.deposit_credited":
    "Счёт оплачен, и {mint} выпустил {amount} {unit}. Этот баланс подтверждён: тратить его офлайн можно сразу.",
  "wallet.ln.withdrawn":
    "{amount} {unit} оплачено через Lightning. Монетный двор удержал {fee} {unit} комиссии за маршрутизацию.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} оплачено через Lightning. Монетный двор удержал {fee} {unit} комиссии за маршрутизацию и вернул {change} {unit} резерва на ваш баланс.",
  "wallet.ln.payment_failed": "Платёж не прошёл",
  "wallet.ln.deposit_body":
    "Монетный двор выставит вам счёт. Оплатите его из любого кошелька Lightning, и сатоши вернутся как ecash, который можно тратить офлайн.",
  "wallet.ln.pay_invoice_for":
    "Оплатите этот счёт на {amount} {unit}. Кошелёк следит за платежом и выпустит ваши ecash автоматически.",
  "wallet.ln.expired_body":
    "Срок действия счёта истёк. Если вы уже оплатили его, баланс зачислится автоматически.",
  "wallet.ln.waiting_expires": "Ждём оплату · истекает через {countdown}",
  "wallet.ln.withdraw_body":
    "Вставьте счёт bolt11, и монетный двор оплатит его из ваших ecash. Сначала вам назовут резерв на маршрутизацию; всё, что маршрутизация не израсходует, вернётся на баланс.",
  "wallet.ln.up_to": "до {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Оплатить {amount} {unit}",
  "wallet.ln.deposit_title": "Пополнить через Lightning",
  "wallet.ln.amount_placeholder": "Сумма в сатоши",
  "wallet.ln.requesting": "Запрашиваем…",
  "wallet.ln.get_invoice": "Получить счёт",
  "wallet.ln.copy_invoice": "Копировать счёт",
  "wallet.ln.open_wallet": "Открыть в кошельке Lightning",
  "wallet.ln.open_wallet_short": "Открыть в кошельке",
  "wallet.ln.waiting": "Ждём оплату…",
  "wallet.ln.new_invoice": "Создать новый счёт",
  "wallet.ln.new_invoice_short": "Новый счёт",
  "wallet.ln.withdraw_title": "Вывод в Lightning",
  "wallet.ln.scan_invoice": "Отсканировать QR-код счёта Lightning",
  "wallet.ln.paid_from": "Оплачено из",
  "wallet.ln.invoice": "Счёт",
  "wallet.ln.routing_reserve": "Резерв на маршрутизацию",
  "wallet.ln.reserved": "Зарезервировано с баланса",
  "wallet.ln.paying": "Оплачиваем…",
  "wallet.ln.get_quote": "Получить расчёт",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Не удалось настроить резервную копию",
  "wallet.backup.on": "Резервная копия включена",
  "wallet.backup.on_body":
    "Теперь ваш баланс можно восстановить по этим двенадцати словам.\n\nВсё, что вам передали другие, остаётся вне фразы, пока вы не обновите доказательства у монетного двора, а для восстановления нужен список ваших дворов, так что запишите его рядом со словами.",
  "wallet.backup.no_phrase": "Фраза не сохранена",
  "wallet.backup.no_phrase_body":
    "Не удалось прочитать фразу восстановления из связки ключей устройства. Разблокируйте устройство и попробуйте снова.",
  "wallet.backup.replace_title": "Заменить текущую фразу?",
  "wallet.backup.replace_body":
    "У вас уже есть фраза восстановления. Восстановление другой заменит её. Монеты, уже покрытые старой фразой, останутся доступными на этом устройстве, но перестанут быть восстановимыми, поэтому убедитесь, что старые слова записаны, прежде чем продолжать.",
  "wallet.backup.replace": "Заменить",
  "wallet.backup.replace_unseen_body":
    "У этого кошелька уже есть фраза восстановления, созданная для вас при настройке, и ваши монеты созданы с ней. Восстановление другой фразы заменит её навсегда. Монеты останутся доступны на этом устройстве и перейдут под новую фразу при следующем обновлении каждого монетного двора.",
  "wallet.backup.invalid_phrase": "Эта фраза недействительна",
  "wallet.backup.invalid_phrase_body":
    "У фразы есть встроенная контрольная сумма, и эта её не проходит. Проверьте, нет ли опечатки, пропущенного или переставленного слова.",
  "wallet.backup.not_bip39":
    "Это не слова BIP-39: {words}. Проверьте написание.",
  "wallet.backup.add_mint_first": "Сначала добавьте монетный двор",
  "wallet.backup.add_mint_first_body":
    "Восстановление работает так: у монетного двора спрашивают, какие монеты он вам подписал, поэтому нужно знать, у какого именно спрашивать. Добавьте дворы, которыми пользовались, и затем восстанавливайте.",
  "wallet.backup.restore_failed": "Восстановление не удалось",
  "wallet.backup.phrase": "Фраза восстановления",
  "wallet.backup.auth_prompt":
    "Подтвердите, что это вы, чтобы показать фразу восстановления",
  "wallet.backup.state_unconfirmed":
    "Резервная копия включена, но не подтверждена",
  "wallet.backup.state_off": "Резервная копия выключена",
  "wallet.backup.badge_on": "Вкл.",
  "wallet.backup.badge_unconfirmed": "Не подтверждено",
  "wallet.backup.badge_off": "Выкл.",
  "wallet.backup.view": "Показать фразу восстановления",
  "wallet.backup.setup": "Настроить фразу восстановления",
  "wallet.backup.view_short": "Показать фразу",
  "wallet.backup.setup_short": "Настроить",
  "wallet.backup.restore": "Восстановить кошелёк по фразе восстановления",
  "wallet.backup.restore_short": "Восстановить",
  "wallet.backup.setup_title": "Настройка фразы восстановления",
  "wallet.backup.on_body_short":
    "Ваш баланс можно восстановить на новом устройстве по вашим двенадцати словам.",
  "wallet.backup.unconfirmed_body":
    "Вы так и не подтвердили, что записали их. Сейчас слова есть только на этом телефоне, а ведь именно его потерю резервная копия и должна пережить. Откройте фразу и запишите её.",
  "wallet.backup.not_covered":
    "{amount} пока не покрыто. Монеты, которые вам передали, несут секреты отправителя, поэтому попадают под вашу фразу только после обмена. Обновите доказательства у монетного двора, чтобы защитить их.",
  "wallet.backup.off_body":
    "Ваши ecash существуют только на этом телефоне. Если вы его потеряете, деньги не восстановит никто, включая вас. Фраза восстановления — двенадцать слов, по которым баланс можно собрать заново где угодно.",
  "wallet.backup.about_to_see":
    "Сейчас вы увидите двенадцать слов. Это и есть деньги.",
  "wallet.backup.exact_order":
    "Двенадцать слов, ровно в этом порядке. У кого они есть, у того и ваш баланс.",
  "wallet.backup.verify_body":
    "Фраза, которую никто не записал, хуже её отсутствия: она выглядит страховкой, которой нет. Два слова для подтверждения.",
  "wallet.backup.verify_mismatch": "Не совпадает. Сверьтесь со своей записью.",
  "wallet.backup.restore_body":
    "Введите двенадцать слов. Airhop заново выведет ваши монеты и спросит у каждого монетного двора, какие из них он подписал, и баланс вернётся из записей, которые двор ведёт.",
  "wallet.backup.warn_secret":
    "Кто их прочитает, тот заберёт ваш баланс. Не делайте снимков экрана и не храните их на этом телефоне.",
  "wallet.backup.warn_paper":
    "Запишите их на бумаге и храните в надёжном месте. Airhop не сможет показать их снова, если телефон пропадёт.",
  "wallet.backup.warn_scope":
    "Они восстанавливают только ваши ecash. Личность, чаты и контакты не покрываются.",
  "wallet.backup.warn_mints":
    "Восстановление вынуждено спрашивать монетный двор, какие монеты он подписал, поэтому запишите список ваших дворов рядом со словами.",
  "wallet.backup.preparing": "Готовим…",
  "wallet.backup.show_phrase": "Показать мою фразу",
  "wallet.backup.your_phrase": "Ваша фраза восстановления",
  "wallet.backup.write_down": "Запишите это",
  "wallet.backup.copy_phrase": "Копировать фразу восстановления в буфер обмена",
  "wallet.backup.copy_clipboard": "Копировать в буфер обмена",
  "wallet.backup.written_down": "Слова записаны",
  "wallet.backup.check_copy": "Сверьтесь со своей записью",
  "wallet.backup.confirm": "Подтвердить",
  "wallet.backup.restore_title": "Восстановление по фразе",
  "wallet.backup.phrase_placeholder": "двенадцать слов через пробел",
  "wallet.backup.no_mints_yet":
    "Монетные дворы пока не добавлены. Восстановление должно спрашивать конкретный двор, поэтому сначала добавьте те, которыми вы пользовались.",
  "wallet.backup.scanning": "Сканируем…",
  "wallet.backup.restore_progress": "{mint} · набор ключей {step} из {total}",
  "wallet.backup.will_scan":
    "Будут просканированы: {mints}. Двор, который вы не добавили, никогда не спрашивают, поэтому его баланс останется невидимым.",
  "wallet.backup.word_n": "Слово {position}",
  "wallet.backup.unreachable_mints":
    "Не удалось связаться: {mints}. Баланс там никуда не делся. Попробуйте снова при лучшем соединении.",
  "wallet.backup.nothing_recovered":
    "С просканированных монетных дворов ничего не восстановлено.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Отметить как полученное?",
  "wallet.delivered.body":
    "Это окончательно освободит {amount} {unit}. Если платёж на самом деле не дошёл, вернуть его будет нельзя.",
  "wallet.delivered.body_generic":
    "Это окончательно освободит зарезервированную сумму. Если она на самом деле не дошла, вернуть её будет нельзя.",
  "wallet.delivered.cancel": "Ещё нет",
  "wallet.delivered.confirm": "Получено",
  "wallet.reclaim.title": "Вернуть этот токен?",
  "wallet.reclaim.body":
    "{amount} {unit} вернутся на ваш баланс, а выданный вами токен перестанет работать, как только монетный двор станет доступен. Если они погасят его раньше, деньги останутся у них.",
  "wallet.reclaim.keep": "Оставить в ожидании",
  "wallet.reclaim.confirm": "Вернуть",
  "wallet.reclaim.claimed_title": "Они уже погасили его",
  "wallet.reclaim.claimed_body":
    "Монетный двор сообщает, что этот токен уже погашен, так что {amount} {unit} дошли до них и на ваш баланс ничего не вернулось.",
  "wallet.copied.token_body":
    "Токен в буфере обмена. Он остаётся зарезервированным здесь, пока вы не отметите его как полученный, так что при неудачной первой попытке его можно вставить снова.",
  "wallet.copied.refused_token_body":
    "Токен в буфере обмена. Этот кошелёк его больше не учитывает, так что вы можете вернуть его отправителю.",
  "wallet.copied.phrase_body":
    "Вставьте её в менеджер паролей, затем очистите буфер обмена. Другие приложения могут читать буфер, а в некоторых конфигурациях он синхронизируется с вашими другими устройствами.",
  "wallet.refresh.failed": "Обновление не удалось",
  "wallet.refresh.partly": "Обновлено частично",
  "wallet.refresh.done": "Обновлено",
  "wallet.refresh.unreachable":
    "Не удалось связаться: {mints}. Всё остальное актуально.",
  "wallet.refresh.swapped":
    "{amount} {unit} подтверждено и обменяно на свежий ecash.",
  "wallet.refresh.secured":
    "{amount} {unit} теперь покрыто вашей фразой восстановления.",
  "wallet.refresh.refused":
    "{amount} {unit} отклонено монетным двором и убрано с баланса. Токен сохранён в разделе «Активность».",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} всё ещё ждёт ответа монетного двора и будет подтверждено позже.",
  "wallet.refresh.all_confirmed":
    "Здесь всё уже было подтверждено монетным двором.",
  "wallet.pending.reserved_desc":
    "Собрано и зарезервировано, доставка не подтверждена. Монеты выведены из баланса, чтобы их нельзя было потратить дважды.",
  "wallet.pending.locked_desc":
    "Уже привязано к ключу получателя, поэтому потратить может только он. Просто пока не дошло. Передайте токен, чтобы завершить.",
  "wallet.pending.show_qr": "Показать этот токен как QR-код",
  "wallet.pending.copy_again": "Снова скопировать токен",
  "wallet.pending.share_again": "Снова поделиться токеном",
  "wallet.pending.mark_delivered": "Отметить как полученное",
  "wallet.pending.delivered": "Получено",
  "wallet.pending.reclaim_into": "Вернуть этот токен на баланс",
  "wallet.activity.title": "Активность",
  "wallet.activity.none": "Пока ничего",
  "wallet.activity.none_hint":
    "Впервые пользуетесь ecash? Нажмите {help} вверху, чтобы узнать, как это работает.",
  "wallet.activity.show_fewer": "Показать меньше платежей",
  "wallet.activity.show_less": "Показать меньше",
  "wallet.activity.received_unconfirmed": "Получено, не подтверждено",
  "wallet.activity.received": "Получено",
  "wallet.activity.receive_failed": "Приём не удался",
  "wallet.activity.reclaimed": "Возвращено",
  "wallet.activity.send_failed": "Отправка не удалась",
  "wallet.activity.sent": "Отправлено",
  "wallet.activity.status_pending": "в ожидании",
  "wallet.activity.status_failed": "ошибка",
  "wallet.activity.status_reclaimed": "возвращено",
  "wallet.activity.status_expired": "истекло",
  "wallet.activity.ln_deposit": "Пополнение через Lightning",
  "wallet.activity.ln_withdrawal": "Вывод через Lightning",
  "wallet.activity.nutzap_received": "Nutzap получен",
  "wallet.activity.nutzap_claiming": "Nutzap, получение",
  "wallet.activity.spent_removed": "Потраченные монеты удалены",
  "wallet.activity.refreshed": "Проверено у монетного двора",
  "wallet.activity.refreshing": "Проверка у монетного двора",
  "wallet.activity.copy_refused": "Копировать отклонённый токен",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Сеть отключена",
  "wallet.mesh_offline_body":
    "Служба сети не работает, поэтому передать токен некому. Он остаётся зарезервированным в разделе «Активность».",
  "wallet.xfer.route_mesh": "Передано прямо на их устройство по сети.",
  "wallet.xfer.route_nostr":
    "Человек был вне зоны действия Bluetooth, поэтому платёж ушёл через интернет.",
  "wallet.xfer.route_courier":
    "Сейчас маршрута до него нет. Токен понесут другие устройства и доставят, когда одно из них его встретит.",
  "wallet.xfer.route_queued":
    "Человек пока недоступен. Платёж в очереди и уйдёт, как только он появится.",
  "wallet.xfer.route_too_large_airhop":
    "Слишком большой для интернета и для передачи через другие устройства. Он уйдёт по Bluetooth, когда человек снова окажется в зоне действия, или передайте токен из раздела «Активность», чтобы заплатить сейчас.",
  "wallet.xfer.route_too_large":
    "Слишком большой для любого маршрута к этому человеку: токен такого размера доходит только до телефона с Airhop по Bluetooth. Передайте его из раздела «Активность», чтобы заплатить.",
  "wallet.xfer.mesh_offline_body":
    "Служба сети не работает, поэтому передать токен невозможно. Ничего не списано.",
  "wallet.xfer.could_not_send": "Не удалось отправить",
  "wallet.xfer.inexact_body":
    "Ваши монеты не составляют ровно {amount} {unit} офлайн. Наименьший токен, который можно собрать, равен {spend} {unit}, и лишние {extra} {unit} уйдут им без возможности вернуть.",
  "wallet.xfer.send_amount": "Отправить {amount}",
  "wallet.xfer.mesh_offline": "Сеть отключена",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Привязано к их ключу и опубликовано в Nostr. Платёж принадлежит им, в сети они или нет.",
  "wallet.pay.rail_nutzap_dm":
    "Привязано к их ключу. Ретранслятор его не принял, поэтому платёж ушёл им сообщением.",
  "wallet.pay.rail_nutzap_undelivered":
    "Привязано к их ключу, но донести пока не удалось. Платёж в очереди, а токен в разделе «Активность».",
  "wallet.pay.final":
    "Привязанные платежи вернуть нельзя: потратить эти монеты теперь может только их ключ.",
  "wallet.pay.reclaimable":
    "Платёж можно вернуть в разделе «Активность», пока вы не подтвердите получение.",
  "wallet.pay.why_no_relay":
    "Отправлено так, потому что не было связи с ретранслятором.",
  "wallet.pay.why_no_shared_mint":
    "Отправлено так, потому что ни в одном монетном дворе, который принимает получатель, у вас недостаточно средств.",
  "wallet.pay.why_no_nutzap_info":
    "Отправлено так, потому что получатель не опубликовал сведения nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} для {name}",
  "wallet.pay.thread_receipt":
    "Вы отправили {amount} {unit} с привязкой к их ключу.",
  "wallet.pay.title": "Отправить ecash",
  "wallet.pay.to": "Кому: {name}",
  "wallet.pay.amount": "Сумма в сатоши",
  "wallet.pay.memo": "Заметка (необязательно, публичная)",
  "wallet.pay.send": "Отправить",
  "wallet.pay.sending": "Отправка…",
  "wallet.pay.action": "Отправить ecash",
  "wallet.pay.confirm_title": "Отправить {amount} {unit} для {name}?",
  "wallet.pay.confirm_final":
    "Он будет привязан к их ключу. После отправки его нельзя вернуть.",
  "wallet.pay.confirm_reclaimable":
    "Вы можете вернуть его в разделе «Активность», пока получатель его не заберёт.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Доступ к камере",
  "wallet.scan.camera_purpose": "отсканировать QR-код ecash",
  "wallet.scan.photo_label": "Доступ к фото",
  "wallet.scan.photo_purpose": "прочитать QR-код ecash с изображения",
  "wallet.scan.no_token": "На этом изображении не найден токен ecash.",
  "wallet.scan.no_invoice": "На этом изображении не найден счёт Lightning.",
  "wallet.scan.unreadable": "Не удалось прочитать это изображение.",
  "wallet.scan.camera_failed":
    "Не удалось запустить камеру. Закройте другие приложения камеры и попробуйте снова.",
  "wallet.scan.close": "Закрыть сканер",
  "wallet.scan.on_device":
    "Читается на этом устройстве; никуда ничего не отправляется.",
  "wallet.scan.aim_token": "Наведите камеру на QR-код ecash.",
  "wallet.scan.aim_invoice": "Наведите камеру на QR-код счёта Lightning.",
  "wallet.scan.title_token": "Сканировать ecash",
  "wallet.scan.title_invoice": "Сканировать счёт",
  "wallet.scan.title_any": "Сканировать QR-код",
  "wallet.scan.aim_any": "Наведите камеру на QR-код токена, счёта или npub.",
  "wallet.scan.no_any": "На этом изображении не найден токен, счёт или npub.",
  "wallet.scan.not_usable": "Airhop не может использовать этот QR-код здесь.",
  "wallet.scan.use_camera_a11y": "Сканировать камерой",
  "wallet.scan.use_camera": "Использовать камеру",
  "wallet.scan.pick_image_a11y": "Прочитать QR-код из сохранённого изображения",
  "wallet.scan.pick_image": "Выбрать из фото",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "Что такое Cashu?",
  "wallet.explain.intro":
    "Cashu — это ecash для биткойна. Токен — строка, которая стоит денег тому, у кого она есть, вслепую подписанная монетным двором, так что двор не может определить, кто и что потратил. Ни аккаунтов, ни входов. Airhop никогда не хранит ваши деньги: ваши монеты лежат на этом телефоне, а выпускают их монетные дворы, которые вы выбрали.",
  "wallet.explain.send": "Отправка",
  "wallet.explain.send_desc":
    "Превращает сумму в токен, который можно передать узлу поблизости по Bluetooth или отправить текстом. Работает без интернета. Монеты остаются зарезервированными, пока вы не подтвердите доставку.",
  "wallet.explain.receive": "Приём",
  "wallet.explain.receive_desc":
    "Вставьте токен, чтобы добавить его. В сети он сразу обменивается у монетного двора, и это делает его доказуемо вашим. Офлайн он сохраняется неподтверждённым и автоматически подтверждается у монетного двора, когда вы снова в сети.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Платит личности в Nostr. Если человек публикует сведения nutzap по NIP-61, ecash привязывается к его ключу, так что потратить может только он. Иначе платёж уходит зашифрованным личным сообщением. Нужен интернет.",
  "wallet.explain.add_mint": "Добавить монетный двор",
  "wallet.explain.add_mint_desc":
    "Сохраняет монетный двор, который выпускает и гасит ваши ecash, и кэширует его публичные ключи, чтобы токены от него можно было проверять офлайн. Выбирайте двор, которому доверили бы хранимый там баланс.",
  "wallet.explain.phrase": "Фраза восстановления",
  "wallet.explain.phrase_desc":
    "Ваши монеты выводятся из двенадцати слов, которые кошелёк создаёт в самом начале, поэтому новый телефон может собрать баланс заново, спросив у ваших монетных дворов, какие монеты они подписали. Пока вы их не откроете и не запишете, они существуют только на этом телефоне.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Кошелёк заблокирован",
  "wallet.err.mint_unreachable": "Монетный двор недоступен",
  "wallet.err.tor_blocked": "Заблокировано, пока включён Tor",
  "wallet.err.insufficient": "Недостаточно средств",
  "wallet.err.exact_amount": "Такую точную сумму отправить нельзя",
  "wallet.err.no_mint": "Нет монетного двора",
  "wallet.err.mint_unsupported": "Монетный двор так не умеет",
  "wallet.err.mint_refused": "Монетный двор отказал",
  "wallet.err.unreadable": "Нечитаемый токен",
  "wallet.err.rejected": "Токен отклонён",
  "wallet.err.already_spent": "Уже потрачено",
  "wallet.err.change_pending": "Оплачено, сдача в ожидании",
  "wallet.svc.mint_unreachable": "Не удалось связаться с монетным двором.",
  "wallet.svc.mint_http_error":
    "Монетный двор ответил ошибкой (HTTP {status}).",
  "wallet.svc.tor_ios": "Запросы к монетному двору на iOS не идут через Tor.",
  "wallet.svc.tor_ios_body":
    "На iOS Tor покрывает только Nostr, поэтому этот запрос дошёл бы до монетного двора по открытой сети и связал ваш IP с этим ecash. Включите {setting} в Настройках или сначала выключите Tor. Отправка и приём ecash по сети по-прежнему работают.",
  "wallet.svc.internet_off":
    "Интернет выключен, поэтому с монетным двором не связаться.",
  "wallet.svc.internet_off_body":
    "Включите {setting} в Настройках. Отправка и приём ecash рядом по-прежнему работают.",
  "wallet.svc.keys_uncached":
    "Ключи этого монетного двора не сохранены на этом устройстве.",
  "wallet.svc.keys_uncached_body":
    "Откройте кошелёк один раз в сети, чтобы получить их.",
  "wallet.svc.phrase_invalid": "Эта фраза восстановления недействительна.",
  "wallet.svc.phrase_invalid_body":
    "Проверьте, нет ли опечатки или пропущенного слова. У фразы есть встроенная контрольная сумма, поэтому одно неверное слово делает недействительной всю фразу.",
  "wallet.svc.phrase_unreadable":
    "Не удалось прочитать фразу восстановления на этом телефоне.",
  "wallet.svc.phrase_unreadable_body":
    "Ничего не изменено, новая фраза не создана. Попробуйте снова, когда телефон будет разблокирован. Ваш ecash пока продолжает работать.",
  "wallet.svc.need_mint": "Сначала добавьте хотя бы один монетный двор.",
  "wallet.svc.need_mint_body":
    "Восстановление работает так: у монетного двора спрашивают, какие монеты он вам подписал, поэтому нужно знать, у какого именно спрашивать.",
  "wallet.svc.restored": "Восстановлено по фразе восстановления",
  "wallet.svc.storage_locked": "Хранилище кошелька заблокировано.",
  "wallet.svc.storage_locked_body":
    "Airhop хранит ваш ecash в зашифрованном файле, ключ от которого лежит в связке ключей устройства. Разблокируйте устройство и откройте приложение заново.",
  "wallet.svc.bad_url": "Это недействительный адрес.",
  "wallet.svc.needs_https":
    "Адрес монетного двора должен начинаться с https://.",
  "wallet.svc.refuse_http":
    "Отказываемся работать с монетным двором по обычному http.",
  "wallet.svc.refuse_http_body":
    "Любой на пути в сети смог бы прочитать или изменить ваш ecash. Используйте монетный двор на https://.",
  "wallet.svc.mint_not_saved": "Не удалось сохранить монетный двор.",
  "wallet.svc.unreadable_token": "Это не читаемый токен Cashu.",
  "wallet.svc.unreadable_token_body":
    "Токены начинаются с cashuA или cashuB. Проверьте, не обрезалось ли что-то при копировании.",
  "wallet.svc.keyset_unknown":
    "Этот токен использует новые ключи своего монетного двора.",
  "wallet.svc.keyset_unknown_body":
    "Сейчас не удаётся связаться с монетным двором, чтобы получить их. Ничего не потеряно: примите токен снова, когда будете в сети.",
  "wallet.svc.keyset_rotated": "Монетный двор только что сменил ключи.",
  "wallet.svc.keyset_rotated_body":
    "Он отклонил запрос до того, как что-либо переместилось, поэтому ваш баланс не изменился. Попробуйте снова через минуту.",
  "wallet.svc.wrong_mint":
    "Этот токен подписан не тем монетным двором, который в нём указан.",
  "wallet.svc.wrong_mint_body":
    "Подпись как минимум одной монеты не совпадает с ключами монетного двора. Ничего не добавлено.",
  "wallet.svc.unit_mismatch":
    "Монеты этого токена не в той валюте, которая в нём указана.",
  "wallet.svc.unit_mismatch_body":
    "Он помечен как {label}, но часть его монет выпущена в {actual}. Попросите у отправителя новый токен. Ничего не добавлено.",
  "wallet.svc.locked_other": "Эти монеты привязаны к чужому кошельку.",
  "wallet.svc.locked_other_body":
    "Забрать их может только тот, к кому они привязаны. Ничего не добавлено.",
  "wallet.svc.coins_refused":
    "Монетный двор отклонил эти монеты, поэтому они больше не учитываются. Токен сохранён здесь, если захотите вернуть его.",
  "wallet.svc.coins_unredeemable":
    "Эти монеты нельзя погасить у этого монетного двора, поэтому они больше не учитываются. Токен сохранён здесь, если захотите вернуть его.",
  "wallet.svc.reclaim_refused":
    "Монетный двор не принял обратно монеты из этой отправки, поэтому они больше не учитываются. Их токен сохранён здесь, чтобы его можно было скопировать.",
  "wallet.svc.locked_ours_offline": "Этот платёж привязан к вашему кошельку.",
  "wallet.svc.locked_ours_offline_body":
    "Получите его, когда будете в сети. Пока никто другой не сможет его забрать.",
  "wallet.svc.offline_cap":
    "Офлайн неподтверждённый ecash ограничен суммой {limit} на монетный двор.",
  "wallet.svc.offline_unchecked": "Этот ecash нельзя проверить офлайн.",
  "wallet.svc.claim_online_body":
    "Получите этот платёж, когда будете в сети и монетный двор сможет его подтвердить.",
  "wallet.svc.already_spent": "Этот ecash уже потрачен.",
  "wallet.svc.already_spent_body":
    "Отправитель погасил токен первым или отправил тот же токен кому-то ещё.",
  "wallet.svc.amount_positive": "Введите сумму больше нуля.",
  "wallet.svc.coins_raced": "Эти монеты только что использовал другой платёж.",
  "wallet.svc.coins_raced_body":
    "Ничего не списано. Попробуйте снова, и кошелёк выберет другой набор.",
  "wallet.svc.no_ecash": "Ecash пока нет.",
  "wallet.svc.no_ecash_body":
    "Добавьте монетный двор и пополните через Lightning или получите токен от кого-нибудь.",
  "wallet.svc.split_across_mints":
    "Ваш баланс разбит по нескольким монетным дворам.",
  "wallet.svc.mint_says_spent":
    "Монетный двор сообщил, что этот ecash уже потрачен.",
  "wallet.svc.issue_against_invoice": "выпустить ecash под счёт Lightning",
  "wallet.svc.pay_invoice": "оплатить счёт Lightning",
  "wallet.svc.unknown_deposit": "Неизвестное пополнение.",
  "wallet.svc.invoice_expired_before": "Срок действия счёта истёк до оплаты.",
  "wallet.svc.invoice_expired": "Срок действия этого счёта истёк.",
  "wallet.svc.invoice_unpaid": "Счёт ещё не оплачен.",
  "wallet.svc.payment_unknown_after":
    "{reason} Статус платежа неизвестен; проверим снова при следующем обновлении.",
  "wallet.svc.melt_change_pending": "Ваш счёт оплачен.",
  "wallet.svc.melt_change_pending_body":
    "Монетный двор ещё не вернул неизрасходованную комиссию за маршрутизацию. Она будет получена автоматически при следующем обновлении, и ничего тем временем не теряется.",
  "wallet.svc.mint_did_not_pay":
    "Монетный двор не оплатил этот счёт. Ваш баланс не изменился.",
  "wallet.svc.not_an_invoice": "Это не счёт Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Вставьте счёт bolt11, начинающийся с lnbc.",
  "wallet.svc.insufficient_for_invoice":
    "На балансе не хватает средств для этого счёта.",
  "wallet.svc.coins_raced_invoice_body":
    "Ничего не списано, и счёт не оплачен. Попробуйте снова.",
  "wallet.svc.same_mint": "Выберите другой монетный двор назначения.",
  "wallet.svc.same_mint_body":
    "Источник и назначение — один и тот же монетный двор, поэтому переносить нечего.",
  "wallet.svc.quote_failed_retried": "Расчёт не удался, объединение повторено",
  "wallet.svc.amount_unfit_retried": "Сумма не подошла, объединение повторено",
  "wallet.svc.cannot_size": "Не удалось рассчитать размер этого перевода.",
  "wallet.svc.insufficient_at_mint": "Недостаточно средств в {mint}.",
  "wallet.svc.inexact_title":
    "Ваши монеты не составляют ровно {amount} {unit} офлайн.",
  "wallet.svc.inexact_detail":
    "Наименьший токен, который можно отправить, — {spend} {unit}. Офлайн сдачи не бывает, поэтому лишние {extra} {unit} достанутся получателю.",
  "wallet.svc.spend_changed":
    "Теперь эта отправка обойдётся в {spend} {unit}, больше, чем вы подтвердили.",
  "wallet.svc.spend_changed_body":
    "Ваши монеты изменились, пока вы решали. Ничего не отправлено. Повторите попытку, чтобы увидеть новую сумму.",
  "wallet.svc.no_single_mint":
    "Ни один монетный двор не держит {amount} {unit}. Ecash с разных дворов нельзя объединить в один токен: сначала соберите всё в одном дворе или отправляйте отдельными суммами.",
  "wallet.svc.have_tried_send":
    "У вас {total} {unit}, а вы пытались отправить {amount}.",
  "wallet.svc.invoice_needs":
    "Этому счёту нужно {total} {unit} вместе с резервом на маршрутизацию, а у вас {balance}.",
  "wallet.svc.nothing_to_move": "В {mint} нет {unit} для переноса.",
  "wallet.svc.consolidate_memo": "Объединение из {mint}",
  "wallet.svc.cannot_size_detail":
    "После комиссий за маршрутизацию Lightning {from} не может перенести полезную сумму в {to}. Попробуйте перенести конкретную меньшую сумму.",
  "wallet.svc.mint_cannot": "{mint} не может {action}.",
  "wallet.svc.no_nut": "Монетный двор не заявляет поддержку NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "В этом платеже указан монетный двор, которым вы не пользуетесь.",
  "wallet.svc.unknown_mint_body":
    "Сначала добавьте двор сами, если доверяете ему; с двора, который вы не выбирали, ничего не гасится.",
  "wallet.svc.locked_undelivered":
    "Привязано к их ключу, но пока не доставлено. Передайте токен из этой операции, чтобы завершить её.",
  "wallet.svc.swap_lost":
    "Монетный двор так и не завершил этот обмен, поэтому взамен ничего не выпущено.",
  "wallet.svc.mint_lost":
    "Монетный двор выпустил это пополнение, но его монеты не удалось восстановить. Восстановление из фразы восстановления вернёт их.",
  "wallet.svc.swap_unreadable":
    "Этот обмен сохранён в формате, который эта версия не может воспроизвести.",
  "wallet.svc.lock_in_doubt": "Неизвестно, прошёл ли этот платёж.",
  "wallet.svc.lock_in_doubt_body":
    "Больше ничего не отправлено. Монеты удерживаются, пока монетный двор не подтвердит результат. Если платёж прошёл, заблокированный токен появится в разделе «Активность», чтобы вы его передали. Если нет, монеты вернутся.",
  "wallet.svc.send_spent_by_swap":
    "Эти монеты были обменяны обратно в ваш кошелёк до того, как токен забрали, поэтому забрать его больше нельзя. Сумма на вашем балансе.",
  "wallet.svc.payment_in_doubt_body":
    "Монеты удерживаются, пока монетный двор не подтвердит результат; это снова проверится при следующем обновлении. До тех пор не оплачивайте этот счёт повторно.",
  "wallet.svc.mint_removed":
    "Вы удалили этот монетный двор, поэтому это больше не отслеживается.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Подтверждён по QR-коду",
  "contacts.qr.keys_unverified": "Ключи получены, не подтверждены",
  "contacts.qr.not_verified": "Пока не подтверждён",
  "contacts.qr.message": "Сообщение",
  "contacts.qr.add": "Добавить контакт",
  "contacts.qr.scan_title": "Сканировать QR-код",
  "contacts.qr.aim": "Наведите камеру на их QR-код",
  "contacts.qr.add_desc": "Свяжитесь с тем, кого нет рядом в сети.",
  "contacts.qr.peer_id_hint":
    "Идентификатор узла — 16 символов. Код контакта начинается с airhop:.",
  "contacts.qr.or_scan": "или отсканируйте их QR",
  "contacts.qr.trust_note":
    "Только QR-код, отсканированный вашей камерой, подтверждает их ключ. Вставленный код несёт их ключи, но не доказывает, что он от них.",
  "contacts.qr.peer_id": "Идентификатор узла или код контакта",
  "contacts.qr.peer_id_placeholder": "Вставьте идентификатор или код контакта",
  "contacts.qr.scan_camera_a11y": "Сканировать QR-код камерой",
  "contacts.qr.scan_camera_desc": "Используйте камеру",
  "contacts.qr.upload_a11y": "Загрузить изображение QR-кода из галереи",
  "contacts.qr.upload": "Загрузить из галереи",
  "contacts.qr.upload_desc": "Выберите сохранённое изображение QR-кода",
  "contacts.qr.scan_a11y": "Добавить контакт, отсканировав QR-код",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Вставьте 16-символьный идентификатор узла, ссылку airhop://peer/… или код контакта.",
  "contacts.scan.camera_label": "Доступ к камере",
  "contacts.scan.camera_purpose": "отсканировать QR-код контакта",
  "contacts.scan.camera_needed":
    "Для сканирования нужен доступ к камере. Добавить по идентификатору узла всё ещё можно.",
  "contacts.scan.camera_failed":
    "Не удалось запустить камеру. Закройте другие приложения камеры и попробуйте снова.",
  "contacts.scan.photo_label": "Доступ к фото",
  "contacts.scan.photo_purpose": "отсканировать сохранённый QR-код",
  "contacts.scan.photo_needed":
    "Для выбора изображения нужен доступ к фото. Добавить по идентификатору узла всё ещё можно.",
  "contacts.scan.no_qr": "На этом изображении не найден QR-код Airhop.",
  "contacts.scan.unreadable":
    "Не удалось прочитать QR-код с этого изображения.",
  "contacts.scan.bitchat_expired":
    "Срок действия этого кода bitchat истёк. Попросите открыть их QR заново.",
  "contacts.scan.tampered":
    "Этот QR-код недействителен: его ключи не проходят проверку. Возможно, его подменили.",
  "contacts.scan.key_conflict":
    "У вас уже есть другой ключ этого человека, поэтому ничего не изменилось. Чтобы заменить его, отсканируйте код при личной встрече.",
  "contacts.scan.already_added": "Уже в ваших контактах",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Ждём доступ к камере…",
  "contacts.verify.camera_off": "Камера отключена",
  "contacts.verify.open_settings": "Открыть настройки",
  "contacts.verify.verified": "Подтверждён",
  "contacts.verify.different": "Другой контакт",
  "contacts.verify.scan_again": "Сканировать снова",
  "contacts.verify.failed": "Не удалось подтвердить",
  "contacts.verify.done": "Готово",
  "contacts.verify.title": "Подтвердить {name}",
  "contacts.verify.aim": "Наведите камеру на их QR-код",
  "contacts.verify.camera_off_body":
    "Включите доступ к камере в настройках, чтобы подтвердить по QR-коду.",
  "contacts.verify.match_body":
    "Ключ {name} совпадает. Этому контакту можно доверять.",
  "contacts.verify.different_body":
    "Этот QR-код принадлежит другому человеку. Попросите {name} показать свой код.",
  "contacts.verify.tampered_body":
    "Похоже, этот QR-код подменили: его ключи не проходят проверку.",
  "contacts.verify.choose_title": "Как хотите проверить?",
  "contacts.verify.choose_body":
    "Оба способа подтверждают, что ключи на этом телефоне действительно принадлежат {name}.",
  "contacts.verify.method_scan": "Отсканировать их код",
  "contacts.verify.method_scan_sub": "Человек рядом с вами",
  "contacts.verify.method_compare": "Сверить код",
  "contacts.verify.method_compare_sub": "Прочитайте его друг другу по звонку",
  "contacts.verify.no_keys":
    "Для этого контакта пока нет ключей. Напишите человеку или отсканируйте его код при встрече.",
  "contacts.verify.compare_title": "Прочитайте это друг другу",
  "contacts.verify.compare_body":
    "Прочитайте свой код собеседнику {name}, чтобы он сверил его на своём телефоне. Затем сверьте код, который он прочитает, с кодом собеседника здесь. Каждый из вас отмечает другого как подтверждённого на своём телефоне. В bitchat таких слов нет, поэтому отсканируйте его код.",
  "contacts.verify.your_code": "Ваш код",
  "contacts.verify.their_code": "Код собеседника",
  "contacts.verify.codes_match": "Код собеседника совпадает",
  "contacts.verify.codes_differ": "Код собеседника не совпадает",
  "contacts.verify.codes_differ_body":
    "Возможно, ключи на этом телефоне принадлежат не {name}. Прежде чем доверять этому чату, отсканируйте его код при встрече.",
  "contacts.verify.compared_body":
    "Код, который прочитал {name}, совпадает, поэтому на этом телефоне контакт подтверждён. Вас он подтверждает на своём телефоне.",

  // ---- Settings: shared chrome ----
  "settings.back": "Назад",
  "settings.opens_externally": "{label}, открывается вне приложения",
  "settings.share_peer_id": "Поделиться своим идентификатором узла",
  "settings.share_id_short": "Поделиться ID",
  "settings.share_app": "Поделиться приложением Airhop",
  "settings.share_app_short": "Поделиться приложением",
  "settings.share_app_dialog": "Получите Airhop",
  "settings.share_app_unsupported": "Не удаётся поделиться этой установкой",
  "settings.share_app_unsupported_body":
    "Эта копия Airhop установлена в виде нескольких частей, и её нельзя отправить одним файлом. Вместо этого скачайте однофайловую версию с GitHub Releases.",
  "settings.peer_id_sheet.title": "Ваш идентификатор узла",
  "settings.peer_id_sheet.copy": "Копировать идентификатор узла",
  "settings.peer_id_sheet.note":
    "Это работает, только когда вы оба в зоне действия Bluetooth. Чтобы вам могли писать откуда угодно, поделитесь своим QR-кодом.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Поиск по настройкам…",
  "settings.search.a11y": "Поиск по настройкам",
  "settings.search.close": "Закрыть поиск",
  "settings.search.clear": "Очистить поиск",
  "settings.search.hint":
    "Находите любую настройку по названию, где бы она ни была.",
  "settings.search.no_results": "Нет настроек по запросу «{query}»",

  // ---- Settings: hub rows ----
  "settings.section.general": "Основные",
  "settings.section.general_desc":
    "Дополнительные функции, отмена отправки, медиа, сброс",
  "settings.section.privacy": "Приватность и безопасность",
  "settings.section.privacy_desc":
    "Блокировка Airhop, уведомления, заблокированные узлы",
  "settings.section.network": "Сеть и ретрансляторы",
  "settings.section.network_desc":
    "Резервный интернет, ретрансляторы Nostr, совместимость с bitchat",
  "settings.section.storage": "Хранилище и данные",
  "settings.section.storage_desc": "Использование и кэш",
  "settings.section.permissions": "Разрешения",
  "settings.section.permissions_desc":
    "Bluetooth, геопозиция, уведомления, камера, микрофон",
  "settings.section.diagnostics": "Диагностика",
  "settings.section.diagnostics_desc":
    "Состояние соединения и устройства поблизости",
  "settings.section.appearance": "Оформление",
  "settings.section.appearance_desc": "Тема, шрифт и язык",
  "settings.section.help": "Помощь и отзывы",
  "settings.section.help_desc":
    "Свяжитесь с нами, сообщите об ошибке или прочитайте вопросы и ответы",
  "settings.section.support": "Поддержка",
  "settings.section.support_desc": "Помогите продолжать разработку",
  "settings.section.about": "О приложении",
  "settings.section.about_desc": "Версия, список изменений и исходный код",

  // ---- Settings: group headings ----
  "settings.group.messages": "Сообщения",
  "settings.group.media": "Медиа",
  "settings.group.reset": "Сброс",
  "settings.group.always_on": "Всегда включено",
  "settings.group.lock": "Блокировка приложения",
  "settings.group.notifications": "Уведомления",
  "settings.group.blocked": "Заблокированные",
  "settings.group.internet": "Интернет",
  "settings.group.local": "Локально",
  "settings.group.transports": "Транспорты",
  "settings.group.nearby": "Поблизости",
  "settings.group.sync": "Синхронизация",
  "settings.group.theme": "Оформление",
  "settings.group.font": "Шрифт",
  "settings.group.language": "Язык",

  // ---- Settings: general ----
  "settings.general.undo": "Отмена отправки",
  "settings.general.undo_a11y": "Отмена отправки: {value}",
  "settings.general.quality_a11y": "Установить качество загрузки: {value}",
  "settings.general.undo_desc":
    "Ненадолго придерживает отправленное сообщение, чтобы его можно было вернуть до отправки",
  "settings.general.undo_off_desc": "Отправлять сразу, без отмены",
  "settings.general.undo_2": "2 секунды",
  "settings.general.undo_2_desc": "Быстрая возможность передумать",
  "settings.general.undo_10": "10 секунд",
  "settings.general.undo_10_desc": "Самое длинное окно",
  "settings.general.quality": "Качество загрузки",
  "settings.general.quality_desc":
    "Относится к фото, отправленным с камеры или из медиатеки. Каждое фото в любом случае подгоняется под сеть.",
  "settings.general.quality_low": "Низкое",
  "settings.general.quality_low_desc":
    "Самые маленькие фото, быстрее всего отправляются",
  "settings.general.quality_medium": "Среднее",
  "settings.general.quality_medium_desc": "Баланс детализации и скорости",
  "settings.general.quality_high": "Высокое",
  "settings.general.quality_high_desc": "Сохраняет больше всего деталей",
  "settings.general.show_media": "Показывать медиа автоматически",
  "settings.general.show_media_desc":
    "Фото и видео появляются в чате или остаются за одним касанием",
  "settings.general.spam_filter": "Фильтр спама",
  "settings.general.spam_filter_desc":
    "Скрывает публичные сообщения тех, кто пишет слишком часто, повторяется или заваливает чат ссылками. Личные сообщения никогда не фильтруются.",
  "settings.general.reset": "Сбросить настройки",
  "settings.general.media_retention": "Хранить медиа",
  "settings.general.media_retention_desc":
    "Фото, видео, голосовые заметки и файлы удаляются по истечении выбранного срока",
  "settings.general.media_retention_sheet":
    "Выберите, сколько медиа остаётся на этом устройстве. Удалённые медиа восстановить нельзя.",
  "settings.general.retention_7_desc":
    "Оставляет меньше всего следов. Лучше всего, если риск — сам телефон.",
  "settings.general.retention_14_desc":
    "Золотая середина на неделю-другую без связи.",
  "settings.general.retention_30_desc":
    "Дольше всего сохраняет переписку читаемой и занимает больше всего места.",
  "settings.general.message_retention": "Исчезающие сообщения",
  "settings.general.message_retention_default":
    "Таймер по умолчанию для новых чатов",
  "settings.general.message_retention_default_desc":
    "Для новых личных сообщений, а также комнат, каналов и групп на этом телефоне",
  "settings.general.message_retention_default_sheet":
    "В новых личных сообщениях сначала действует этот таймер, и любой из собеседников может изменить его в чате. Комнаты, каналы и группы следуют ему только на этом телефоне, считая с момента получения каждого сообщения. Скриншоты запретить нельзя, а платежи, отправленные вам в личном сообщении, остаются, пока вы их не заберёте.",
  "settings.general.message_retention_off_desc":
    "Сообщения хранятся, пока вы не очистите чат или не покинете его",
  "settings.general.message_retention_1_desc":
    "Остаётся меньше всего, если риск в самом телефоне",
  "settings.general.message_retention_7_desc":
    "Неделя, чтобы всё прочитать, потом они исчезают",
  "settings.general.message_retention_30_desc":
    "Дольше всего сохраняет переписку читаемой",
  "settings.general.message_retention_confirm_title":
    "Удалить старые сообщения?",
  "settings.general.message_retention_confirm_1":
    "Сообщения комнат, каналов, групп и чатов, начатых из канала местоположения, старше 1 дня будут удалены с этого телефона сейчас вместе с их медиа. У остальных личных сообщений свои таймеры. Это нельзя отменить.",
  "settings.general.message_retention_confirm_7":
    "Сообщения комнат, каналов, групп и чатов, начатых из канала местоположения, старше 7 дней будут удалены с этого телефона сейчас вместе с их медиа. У остальных личных сообщений свои таймеры. Это нельзя отменить.",
  "settings.general.message_retention_confirm_30":
    "Сообщения комнат, каналов, групп и чатов, начатых из канала местоположения, старше 30 дней будут удалены с этого телефона сейчас вместе с их медиа. У остальных личных сообщений свои таймеры. Это нельзя отменить.",
  "settings.general.reset_desc":
    "Возвращает настройки к значениям по умолчанию, не трогая вашу личность, сообщения, контакты и кошелёк",
  "settings.general.reset_title": "Сбросить настройки?",
  "settings.general.reset_body":
    "Настройки вернутся к значениям по умолчанию, включая оформление, язык, уведомления, отмену отправки и подключения (шлюз, мост сети, ретрансляторы). Блокировка Airhop, срок хранения сообщений и медиа, переключатель интернета, Tor и его мосты, а также ваш статус останутся как есть. Ваша личность, сообщения, контакты и кошелёк не затрагиваются.",
  "settings.general.reset_confirm": "Сбросить",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Прямая секретность",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet всегда включён для личных сообщений",
  "settings.security.signed_packets": "Подписанные пакеты",
  "settings.security.signed_packets_desc": "Каждый пакет подписан Ed25519",
  "settings.security.hide_previews": "Скрывать содержимое в уведомлениях",
  "settings.security.hide_previews_desc":
    "Убирает отправителя и текст с экрана блокировки, который показывает их без разблокировки",
  "settings.security.ring_alerts": "Уведомления о звонке",
  "settings.security.ring_alerts_desc":
    "Главный переключатель звонка. Выключение мгновенно отклоняет любой звонок, независимо от того, что вы разрешили отдельным контактам.",
  "settings.security.background_notice": "Фоновое уведомление",
  "settings.security.background_notice_desc":
    "Сделайте его беззвучным или скройте. Оповещения о сообщениях останутся.",
  "settings.security.no_blocked": "Заблокированных узлов нет",
  "settings.security.no_blocked_desc":
    "Заблокированные узлы не могут вам писать и не появляются на вкладке «Сеть»",
  "settings.security.unblock_title": "Разблокировать этот узел",
  "settings.security.unblock": "Разблокировать",
  "settings.security.unblock_peer": "Разблокировать {name}",
  "settings.security.unblock_body":
    "{name} снова сможет вам писать и появится на вкладке «Сеть», когда будет поблизости.",
  "settings.security.app_lock": "Блокировать Airhop",
  "settings.security.app_lock_desc":
    "Для открытия Airhop запрашивается блокировка экрана телефона (Face ID, отпечаток пальца или код). Если блокировку экрана когда-нибудь снимут, эта функция выключится сама, а не запрёт вас снаружи.",
  "settings.security.app_lock_auth_prompt":
    "Подтвердите, что это вы, чтобы включить блокировку приложения",
  "settings.security.app_lock_after": "Блокировать автоматически",
  "settings.security.app_lock_after_desc":
    "Сколько Airhop может пробыть в фоне, прежде чем снова попросить разблокировку.",
  "settings.security.lock_immediately": "Сразу",
  "settings.security.lock_after_1m": "Через 1 минуту",
  "settings.security.lock_after_5m": "Через 5 минут",
  "settings.security.lock_after_30m": "Через 30 минут",
  "settings.security.app_lock_no_screen_lock":
    "Сначала настройте блокировку экрана",
  "settings.security.app_lock_no_screen_lock_body":
    "Блокировка приложения открывает Airhop с помощью блокировки экрана самого телефона, а на этом телефоне её нет. Добавьте код, PIN-код или графический ключ в настройках телефона, затем включите эту функцию.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Резервный интернет",
  "settings.network.internet_desc":
    "Продолжать через ретрансляторы Nostr, когда узлы сети вне зоны действия",
  "settings.network.internet_off_title": "Отключить интернет?",
  "settings.network.internet_off_body":
    "Airhop будет работать только по Bluetooth. Он перестанет обращаться к ретрансляторам Nostr, а Tor, интернет-шлюз и мост сети приостановятся, пока интернет снова не включится. Чат по Bluetooth поблизости продолжит работать.",
  "settings.network.turn_off": "Отключить",
  "settings.network.discovery": "Поиск гео-ретрансляторов",
  "settings.network.discovery_desc":
    "Автоматически выбирать ближайшие ретрансляторы для ячейки местоположения из 300 с лишним распределённых",
  "settings.network.discovery_needs_relay":
    "Сначала добавьте свой ретранслятор",
  "settings.network.discovery_needs_relay_body":
    "Автопоиск и указывает Airhop на ближайшие ретрансляторы. Отключать его имеет смысл только после того, как вы задали свои ниже, поэтому сначала добавьте хотя бы один.",
  "settings.network.custom_only_title":
    "Использовать только свои ретрансляторы?",
  "settings.network.custom_only_body":
    "Каналы местоположения и мост сети перестанут автоматически выбирать ближайшие ретрансляторы и будут использовать только добавленные вами. Это может сузить охват, и вы можете перестать встречать пользователей bitchat, которые сходятся на ближайших ретрансляторах.",
  "settings.network.custom": "Свои ретрансляторы",
  "settings.network.custom_desc":
    "Добавьте свои ретрансляторы для каналов местоположения и моста сети",
  "settings.network.dm_relays": "Ретрансляторы сообщений",
  "settings.network.dm_relays_desc":
    "Личные сообщения и приватные каналы всегда используют их. Свои ретрансляторы этого не меняют.",
  "settings.network.discovery_back_on":
    "Поиск гео-ретрансляторов снова включён",
  "settings.network.discovery_back_on_body":
    "Это был ваш последний свой ретранслятор. Каналам местоположения нужно куда-то публиковать, поэтому Airhop снова подбирает ближайшие ретрансляторы автоматически.",
  "settings.network.add_relay": "Добавить ретранслятор",
  "settings.network.remove_relay": "Убрать {url}",
  "settings.network.add_short": "Добавить",
  "settings.network.relay_duplicate":
    "Этот ретранслятор уже есть в вашем списке.",
  "settings.network.relay_invalid":
    "Введите корректный хост ретранслятора, например relay.example.com. Порт нужен, только если ретранслятор не использует стандартный. IP-адреса и локальные имена не допускаются.",
  "settings.network.lan": "Локальная сеть",
  "settings.network.lan_desc":
    "Связывайтесь с теми, кто в той же сети Wi-Fi, в том числе между iPhone и Android. Другие устройства в сети видят, что вы используете Airhop.",
  "settings.network.lan_searching": "В этой сети нет устройств Airhop",
  "settings.network.lan_active": "Подключено в этой сети",
  "settings.network.lan_unavailable": "Вы не в сети Wi-Fi",
  "settings.network.lan_permission":
    "Доступ к локальной сети для Airhop выключен",
  "settings.network.lan_unsupported": "Недоступно на этом устройстве",
  "settings.network.lan_foreground":
    "Останавливается, когда Airhop уходит в фон. Bluetooth продолжает работать.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Более быстрая передача фото и файлов между двумя телефонами одной платформы. Bluetooth в любом случае переносит всё.",
  "settings.network.wifi_unstable":
    "Приостановлено. Постоянно нарушало Wi-Fi на этом телефоне. Выключите и включите, чтобы попробовать снова.",
  "settings.network.wifi_pair": "Сопряжение",
  "settings.network.wifi_paired": "Связанные устройства",
  "settings.network.wifi_pair_find": "Найти устройство",
  "settings.network.wifi_pair_find_desc":
    "Искать ближайший iPhone, который показывает себя. Обоим нужна iOS 26 или новее.",
  "settings.network.wifi_pair_show": "Показать этот iPhone",
  "settings.network.wifi_pair_show_desc":
    "Позвольте ближайшему iPhone найти этот. Один ищет, другой показывает себя, в одно и то же время.",
  "settings.network.wifi_pair_find_action": "Выберите ближайший iPhone",
  "settings.network.wifi_pair_show_action": "Сделать этот iPhone видимым",
  "settings.network.wifi_pair_unavailable": "Wi-Fi Aware сейчас недоступен",
  "settings.network.wifi_pair_forget": "Удалите связь в приложении «Настройки»",
  "settings.network.bitchat": "Совместимость с bitchat",
  "settings.network.bitchat_desc":
    "Та же BLE-сеть, что и у bitchat, полностью совместима. Это всегда включено и не отключается.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Работать в фоне",
  "settings.conn.background_desc":
    "Держать сеть работающей, когда Airhop закрыт",
  "settings.conn.background_on_title": "Держать сеть работающей?",
  "settings.conn.background_on_body":
    "Airhop продолжит передавать и принимать в закрытом виде, поэтому сообщения будут приходить, пока вас нет. Android при этом показывает постоянное уведомление.",
  "settings.conn.background_off_title":
    "Останавливать сеть при закрытии Airhop?",
  "settings.conn.background_off_body":
    "Сообщения будут приходить, только пока Airhop открыт, и этот телефон перестанет передавать для тех, кто рядом. Постоянное уведомление исчезнет.",
  "settings.conn.autostart": "Запускать автоматически",
  "settings.conn.autostart_desc":
    "Перезапускает сеть после перезагрузки телефона",
  "settings.conn.autostart_on_title": "Запускать Airhop после перезагрузки?",
  "settings.conn.autostart_on_body":
    "Airhop запустится сам и снова присоединится к сети при следующей перезагрузке вашего телефона, без какого-либо уведомления, пока это не произойдёт. Некоторые производители телефонов блокируют это, если вы не разрешите это также в их собственных настройках батареи.",
  "settings.conn.autostart_off_title":
    "Перестать запускаться после перезагрузки?",
  "settings.conn.autostart_off_body":
    "Airhop останется закрытым после перезагрузки телефона, пока вы не откроете его сами.",
  "settings.conn.live_voice": "Голосовая связь",
  "settings.conn.live_voice_desc": "Говорите с людьми поблизости как по рации",
  "settings.conn.live_voice_on_title": "Включить голосовую связь?",
  "settings.conn.live_voice_on_body":
    "Пока вы удерживаете микрофон, ваш голос идёт всем в зоне действия Bluetooth, а их голос звучит на вашем телефоне. Когда вы его отпустите, тот же звук будет отправлен и как голосовая заметка.",
  "settings.conn.live_voice_off_title": "Выключить голосовую связь?",
  "settings.conn.live_voice_off_body":
    "Удержание микрофона будет записывать голосовую заметку. Она уйдёт, когда вы отпустите, и никто не услышит её, пока не включит.",
  "settings.conn.live_video": "Прямой эфир",
  "settings.conn.live_video_desc":
    "Транслируйте камеру людям поблизости и смотрите их эфиры",
  "settings.conn.live_video_on_title": "Включить прямой эфир?",
  "settings.conn.live_video_on_body":
    "Вы сможете выходить в эфир с камеры для тех, кто в зоне действия Bluetooth, а их эфиры будут появляться в ваших чатах и записываться на этот телефон.",
  "settings.conn.live_video_off_title": "Выключить прямой эфир?",
  "settings.conn.live_video_off_body":
    "Вы больше не сможете выходить в эфир, а чужие эфиры не будут показываться и записываться. Короткий всё равно придёт как обычное видео.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Маршрутизация через Tor",
  "settings.conn.tor_desc":
    "Направлять трафик Nostr через Tor для большей приватности",
  "settings.conn.tor_on_title": "Направлять трафик Nostr через Tor?",
  "settings.conn.tor_on_body":
    "Ретрансляторы перестанут видеть ваш IP-адрес. Подключение займёт больше времени, а сообщения будут приходить медленнее. Bluetooth это не затрагивает.",
  "settings.conn.tor_off_title": "Выключить маршрутизацию через Tor?",
  "settings.conn.tor_off_body":
    "Трафик Nostr вернётся на обычное соединение, и ретрансляторы снова увидят ваш IP-адрес. Bluetooth это не затрагивает в любом случае.",
  "settings.conn.tor_unavailable":
    "Маршрутизация через Tor недоступна в этой сборке.",
  "settings.conn.tor_timeout":
    "Tor ещё не подключился. Он остаётся включённым и продолжает попытки; вкладка «Сеть» сообщит, когда маршрутизация заработает или если эта сеть её блокирует.",
  "settings.conn.tor_failed":
    "Не удалось запустить Tor. Повторите попытку через мгновение.",
  "settings.conn.tor_bad_bridges":
    "Tor не смог использовать эти строки мостов. Проверьте их или выберите другое подключение.",
  "settings.conn.tor_port_busy":
    "Порт, нужный Tor, занят другим приложением, часто другим приложением с Tor. Закройте его и повторите попытку.",
  "settings.tor.status": "Состояние Tor",
  "settings.tor.connection": "Подключение",
  "settings.tor.mode_off": "Напрямую",
  "settings.tor.mode_off_desc":
    "Подключается прямо к Tor. Быстрее всего, но любой наблюдающий за этой сетью увидит, что вы используете Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Скрывает использование Tor и работает там, где мосты заблокированы. Подключается медленнее всего.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Скрывает использование Tor. Быстрее Snowflake, но эти мосты общедоступны и часть сетей их блокирует.",
  "settings.tor.mode_custom": "Свои мосты",
  "settings.tor.mode_custom_desc":
    "Используйте строки мостов obfs4 или WebTunnel с bridges.torproject.org. Попробуйте это, когда остальные не работают.",
  "settings.tor.custom_placeholder": "Вставьте по одной строке моста в строке",
  "settings.tor.custom_apply_hint": "Нажмите вне поля, чтобы подключиться.",
  "settings.tor.custom_empty": "Сначала добавьте хотя бы одну строку моста.",
  "settings.tor.recovered":
    "В прошлый раз запуск Tor не завершился, поэтому интернет-трафик приостановлен. Попробуйте снова или выключите Tor, чтобы выйти в сеть без него.",
  "settings.tor.retry": "Попробовать снова",
  "settings.conn.mint_clearnet":
    "Разрешить трафик к монетному двору по открытой сети",
  "settings.conn.mint_clearnet_desc":
    "На iOS Tor покрывает только Nostr. Оставьте выключенным, чтобы блокировать запросы к монетному двору; ecash по сети работает в любом случае.",
  "settings.conn.gateway": "Интернет-шлюз",
  "settings.conn.gateway_desc":
    "Одолжите своё соединение телефону поблизости без интернета, чтобы он всё же добрался до каналов местоположения",
  "settings.conn.gateway_on_title": "Включить интернет-шлюз?",
  "settings.conn.gateway_on_body":
    "Телефоны поблизости без собственного соединения будут отправлять и получать сообщения каналов местоположения через ваше. Это расходует ваш мобильный трафик и батарею. Эти сообщения являются открытыми публикациями, подписанными их авторами, поэтому проходящее вы можете прочитать, но не изменить.",
  "settings.conn.gateway_off_title": "Выключить интернет-шлюз?",
  "settings.conn.gateway_off_body":
    "Телефоны поблизости без интернета перестанут добираться до каналов местоположения через ваш. Ваши собственные сообщения это не затрагивает.",
  "settings.conn.bridge": "Мост сети",
  "settings.conn.bridge_desc":
    "Свяжите открытый чат #bluetooth этой зоны с другой группой Bluetooth вне зоны действия через интернет",
  "settings.conn.bridge_on_title": "Включить мост сети?",
  "settings.conn.bridge_on_body":
    "Ваши открытые сообщения #bluetooth будут публиковаться в вашем районе через интернет, чтобы их могли читать люди вне зоны действия Bluetooth. Ваш телефон также будет передавать сообщения через мост для телефонов поблизости, используя ваш трафик. Личные сообщения через мост не идут никогда, а «только рядом» оставляет любое отдельное сообщение локальным.",
  "settings.conn.bridge_off_title": "Выключить мост сети?",
  "settings.conn.bridge_off_body":
    "Ваши открытые сообщения #bluetooth снова останутся в зоне действия Bluetooth, а ваш телефон перестанет передавать сообщения через мост для других. Сообщения, которые мост поблизости приносит по Bluetooth, по-прежнему будут появляться здесь.",
  "settings.conn.bridge_needs_location": "Мосту сети нужна геопозиция",
  "settings.conn.bridge_needs_location_desc":
    "Он определяет ваш район по геопозиции. Разрешите её, чтобы начать связывание.",
  "settings.conn.grant_location": "Дать разрешение на геопозицию",
  "settings.conn.grant_short": "Разрешить",
  "settings.conn.internet_off": "Интернет выключен",
  "settings.conn.internet_off_desc":
    "Tor, мост и шлюз используют интернет. Включите резервный интернет в разделе «Сеть», чтобы пользоваться ими.",
  "settings.conn.turn_on": "Включить",
  "settings.conn.turn_off": "Выключить",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Трафик сети",
  "settings.storage.storage_usage": "Использование памяти",
  "settings.storage.storage_usage_desc":
    "Сообщения, ecash и кэшированные вложения",
  "settings.storage.session_usage":
    "Эта сессия · отправлено {sent}, получено {received}",
  "settings.storage.cache": "Кэш",
  "settings.storage.cache_desc": "{size} вложений",
  "settings.storage.clear_cache": "Очистить кэш вложений",
  "settings.storage.clear": "Очистить",
  "settings.storage.clear_title": "Очистить кэшированные медиа?",
  "settings.storage.clear_body":
    "Фото, видео, голосовые заметки и файлы будут удалены с этого устройства — и отправленные, и полученные. Скачать их снова нельзя: их сообщения так и скажут, а отправителя можно попросить прислать заново. Сообщения и кошелёк не затрагиваются.",
  "settings.storage.cleared": "Кэш очищен",
  "settings.storage.freed": "Освобождено {size}.",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Находит устройства поблизости и передаёт сообщения между ними. Без него сеть работать не может.",
  "settings.permissions.location": "Геопозиция",
  "settings.permissions.location_desc":
    "Открывает каналы окрестных зон. Без неё эти каналы остаются закрытыми, а сеть Bluetooth работает как обычно.",
  "settings.permissions.notifications": "Уведомления",
  "settings.permissions.notifications_desc":
    "Получайте оповещения о новых сообщениях, когда Airhop не на экране. Без них вы увидите их только при открытии Airhop.",
  "settings.permissions.camera": "Камера",
  "settings.permissions.camera_desc":
    "Сканируйте QR-коды и снимайте фото или видео для отправки. Без неё вы всё ещё можете делиться медиа из медиатеки.",
  "settings.permissions.photos": "Фото",
  "settings.permissions.photos_desc":
    "Отправляйте фото из медиатеки и сохраняйте полученные медиа. Без этого вы всё ещё можете снимать и отправлять новые фото камерой.",
  "settings.permissions.microphone": "Микрофон",
  "settings.permissions.microphone_desc":
    "Записывайте и отправляйте голосовые заметки или пользуйтесь голосовой связью. Без него голосовые заметки и голосовая связь работать не будут.",
  "settings.permissions.allow": "Дать это разрешение",
  "settings.permissions.open_settings":
    "Открыть системные настройки, чтобы изменить это разрешение",
  "settings.permissions.system": "Система",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Соединения Bluetooth",
  "settings.diag.ble_links_desc":
    "Устройства, с которыми этот телефон соединён напрямую",
  "settings.diag.lan": "Локальная сеть",
  "settings.diag.lan_desc": "Телефоны в одной сети Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "Телефон к телефону без роутера",
  "settings.diag.wifi_active": "Работает",
  "settings.diag.wifi_unsupported": "Не поддерживается на этом устройстве",
  "settings.diag.wifi_permission": "Заблокировано разрешением",
  "settings.diag.wifi_unavailable": "Сейчас недоступно",
  "settings.diag.wifi_unpaired": "Ничего не связано",
  "settings.diag.wifi_unknown": "Ждём радиомодуль",
  "settings.diag.relays": "Ретрансляторы Nostr",
  "settings.diag.relays_desc":
    "Используются для каналов местоположения и охвата через интернет",
  "settings.diag.connected": "Подключено",
  "settings.diag.disconnected": "Не подключено",
  "settings.diag.peer_direct": "Прямая связь",
  "settings.diag.peer_relayed": "Слышно через другое устройство",
  "settings.diag.peer_relay_direct": "Узел-ретранслятор · Прямая связь",
  "settings.diag.peer_relay_relayed":
    "Узел-ретранслятор · Слышно через другое устройство",
  "settings.diag.rssi": "{dbm} дБм",
  "settings.diag.no_rssi": "Нет данных о сигнале",
  "settings.diag.no_peers": "В зоне действия никого",
  "settings.diag.gcs_size": "Размер фильтра",
  "settings.diag.gcs_size_desc":
    "Самый большой фильтр синхронизации, отправленный в эфир",
  "settings.diag.fpr": "Доля ложных срабатываний",
  "settings.diag.fpr_desc":
    "Как часто фильтр заявляет о пакете, которого у нас нет",
  "settings.diag.footnote":
    "Здесь ничего нельзя изменить. Эти значения зафиксированы, чтобы Airhop оставался совместимым с bitchat.",
  "settings.diag.share": "Поделиться диагностикой",
  "settings.diag.share_desc":
    "Сведения о подключении и настройках для отчёта об ошибке. Сообщения, имена и ключи не включаются.",
  "settings.diag.share_fallback":
    "Не удалось открыть меню «Поделиться». Отчёт скопирован.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Установить оформление: {value}",
  "settings.theme.light": "Светлое",
  "settings.theme.light_desc": "Всегда использовать светлую палитру",
  "settings.theme.dark": "Тёмное",
  "settings.theme.dark_desc": "Всегда использовать тёмную палитру",
  "settings.font.set_a11y": "Установить моноширинный шрифт: {value}",
  "settings.font.system": "Системный",
  "settings.font.system_desc":
    "Использует моноширинный шрифт вашего устройства по умолчанию",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Современный и легко читается",
  "settings.language.en": "Английский",
  "settings.language.am": "Амхарский",
  "settings.language.ar": "Арабский",
  "settings.language.bn": "Бенгальский",
  "settings.language.my": "Бирманский",
  "settings.language.zh_hans": "Китайский (упрощённый)",
  "settings.language.zh_hant": "Китайский (традиционный)",
  "settings.language.nl": "Нидерландский",
  "settings.language.fil": "Филиппинский",
  "settings.language.fr": "Французский",
  "settings.language.ka": "Грузинский",
  "settings.language.de": "Немецкий",
  "settings.language.hi": "Хинди",
  "settings.language.id": "Индонезийский",
  "settings.language.it": "Итальянский",
  "settings.language.ja": "Японский",
  "settings.language.ko": "Корейский",
  "settings.language.mg": "Малагасийский",
  "settings.language.ms": "Малайский",
  "settings.language.ne": "Непальский",
  "settings.language.fa": "Персидский",
  "settings.language.pl": "Польский",
  "settings.language.pt_br": "Португальский (Бразилия)",
  "settings.language.pt_pt": "Португальский (Португалия)",
  "settings.language.pa": "Панджаби",
  "settings.language.ru": "Русский",
  "settings.language.es": "Испанский",
  "settings.language.sw": "Суахили",
  "settings.language.sv": "Шведский",
  "settings.language.ta": "Тамильский",
  "settings.language.th": "Тайский",
  "settings.language.tr": "Турецкий",
  "settings.language.uk": "Украинский",
  "settings.language.ur": "Урду",
  "settings.language.vi": "Вьетнамский",
  "settings.language.pseudo": "Псевдоязык",
  "settings.language.soon": "Скоро",
  "settings.language.soon_a11y": "{value}, скоро",
  "settings.language.set_a11y": "Установить язык: {value}",
  "settings.language.pending": "При следующем запуске",
  "settings.language.pending_a11y":
    "{value}, применится при следующем открытии Airhop",
  "settings.language.phone": "Язык телефона",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Открыть заново",
  "settings.language.rtl_title": "Откройте Airhop заново, чтобы завершить",
  "settings.language.rtl_body":
    "Переключение на {value} меняет направление чтения, а Airhop может сменить направление только при запуске. Закройте приложение и откройте снова, чтобы завершить переключение. Ничего не потеряется, и до тех пор ваша сеть остаётся на связи.",

  // ---- Settings: profile and identity ----
  "settings.status.online": "В сети",
  "settings.status.online_desc": "Виден другим, вещает и сканирует",
  "settings.status.away": "Нет на месте",
  "settings.status.away_desc": "Сеть приостановлена, не сканирует и не вещает",
  "settings.status.invisible": "Невидимка",
  "settings.status.invisible_desc":
    "Не вещает по Bluetooth, но телефоны, с которыми этот телефон связан по Bluetooth или Wi-Fi, всё равно вас видят",
  "settings.status.title": "Статус",
  "settings.status.set_a11y": "Установить статус: {value}",
  "settings.status.edit": "Изменить статус",
  "settings.status.desc": "Выберите, насколько вы заметны в сети.",
  "settings.transfer.identity": "Личность и ключи",
  "settings.transfer.identity_desc": "Ваш идентификатор узла, имя и контакты",
  "settings.transfer.chats": "Чаты и история",
  "settings.transfer.chats_desc":
    "Разговоры, группы и каналы, к которым вы присоединились",
  "settings.transfer.chats_without": "Ваши комнаты и группы, но без сообщений",
  "settings.transfer.wallet": "Баланс кошелька",
  "settings.transfer.wallet_desc": "Ecash и история операций",
  "settings.transfer.title": "Перенос на новый телефон",
  "settings.transfer.desc":
    "Перенесите вашу личность, чаты и кошелёк на другое устройство",
  "settings.transfer.intro":
    "На новом телефоне откройте Airhop и выберите «Перенести с другого телефона». Оба телефона должны быть в одной сети Wi-Fi или на одной точке доступа, интернет не нужен.",
  "settings.transfer.erase_note":
    "Когда новый телефон получит всё, этот телефон будет стёрт. Фото и файлы не переносятся.",
  "settings.transfer.auth_prompt":
    "Подтвердите, что это вы, чтобы перенести личность",
  "settings.transfer.scan_title": "Отсканируйте код на новом телефоне",
  "settings.transfer.aim": "Наведите камеру на код на новом телефоне",
  "settings.transfer.wrong_code":
    "Это код контакта. Отсканируйте код на новом телефоне.",
  "settings.transfer.camera_off_body":
    "Включите доступ к камере в настройках, чтобы отсканировать код на новом телефоне.",
  "settings.transfer.confirm_title": "Перенести на этот телефон?",
  "settings.transfer.verify_body":
    "На новом телефоне должны быть те же слова. Всё отсюда перейдёт на него, после чего этот телефон будет стёрт.",
  "settings.transfer.confirm_cta": "Перенести",
  "settings.transfer.waiting_confirm": "Подтвердите на новом телефоне",
  "settings.transfer.connecting": "Подключаемся к новому телефону",
  "settings.transfer.connecting_hint":
    "Если телефон попросит разрешение на поиск устройств в локальной сети, разрешите.",
  "settings.transfer.sending": "Перенос {percent}%",
  "settings.transfer.keep_open":
    "Не закрывайте приложение на обоих телефонах, пока перенос не завершится.",
  "settings.transfer.finishing": "Завершаем на новом телефоне",
  "settings.transfer.erasing": "Стираем этот телефон",
  "settings.transfer.done_title": "Перенесено",
  "settings.transfer.done_body":
    "Ваша личность теперь на новом телефоне, а этот телефон стёрт.",
  "settings.transfer.failed_title": "Перенос не завершён",
  "settings.transfer.failed_unreachable":
    "Не удалось связаться с новым телефоном. Подключите оба телефона к одной сети Wi-Fi или включите точку доступа на одном и подключитесь к ней с другого.",
  "settings.transfer.failed_permission":
    "Airhop нужен доступ к локальной сети, чтобы связаться с новым телефоном. Разрешите его в настройках и попробуйте снова.",
  "settings.transfer.failed_wrong_phone":
    "Ответил не тот телефон, чей код вы отсканировали.",
  "settings.transfer.failed_incompatible":
    "На новом телефоне более старая версия Airhop. Обновите её и попробуйте снова.",
  "settings.transfer.failed_canceled": "Перенос отменён на новом телефоне.",
  "settings.transfer.failed_storage": "Новый телефон не смог сохранить всё.",
  "settings.transfer.failed_interrupted":
    "Соединение прервалось до того, как всё было отправлено.",
  "settings.transfer.unchanged":
    "Ничего не перенесено, этот телефон работает как прежде.",
  "settings.transfer.unconfirmed_title": "Перенос завершён?",
  "settings.transfer.unconfirmed_body":
    "Этот телефон потерял связь с новым до подтверждения. Если новый телефон показывает ваше имя, сотрите этот телефон. Если нет, продолжайте пользоваться этим и попробуйте снова.",
  "settings.transfer.erase_cta": "Стереть этот телефон",
  "settings.transfer.keep_cta": "Оставить этот телефон",
  "settings.qr.permission_label": "Доступ к фото",
  "settings.qr.permission_purpose": "сохранить ваш QR-код",
  "settings.qr.saved": "Сохранено",
  "settings.qr.saved_body": "QR-код сохранён в вашу медиатеку.",
  "settings.qr.save_failed": "Не удалось сохранить",
  "settings.qr.save_failed_body": "QR-код не сохранился. Попробуйте снова.",
  "settings.qr.share_message": "Добавьте меня в Airhop",
  "settings.qr.share_body":
    "Добавьте меня в Airhop — приватные сообщения по mesh-сети, работающие без интернета.",
  "settings.qr.show_short": "Показать QR",
  "settings.qr.title": "Ваш QR-код",
  "settings.qr.note":
    "В нём ваши публичные ключи, которые позволяют другим писать вам откуда угодно. Делитесь им только с теми, кому доверяете. Он не изменится, пока вы не сотрёте свою личность.",
  "settings.qr.code_label": "Код контакта",
  "settings.qr.copy_code": "Копировать код контакта",
  "settings.qr.share": "Поделиться QR-кодом",
  "settings.qr.share_short": "Поделиться QR",
  "settings.qr.download": "Скачать QR-код",
  "settings.qr.download_short": "Скачать QR",
  "settings.qr.show": "Показать QR-код",
  "settings.wipe.trigger": "Запустить экстренную очистку",
  "settings.wipe.trigger_desc":
    "Тройное касание стирает всё немедленно, без подтверждения",
  "settings.wipe.title": "Экстренная очистка",
  "settings.wipe.now": "Стереть сейчас",
  "settings.wipe.desc": "Немедленно уничтожить все ключи, сообщения и ecash",
  "settings.wipe.body":
    "Это немедленно уничтожит все ваши ключи, сообщения и ecash. Отменить это нельзя. Фото, сохранённые в галерею, останутся там.",
  "settings.wipe.in_progress": "Стираем",
  "settings.wipe.in_progress_body":
    "Уничтожаем ваши ключи, сообщения и файлы. Это займёт несколько секунд и завершится само, даже если приложение закрыть.",
  "settings.wipe.keys_failed": "Не удалось уничтожить ключи",
  "settings.wipe.keys_failed_body":
    "Ваши сообщения, контакты и кошелёк удалены, но устройство отказалось отдать ключи. Разблокируйте устройство и снова откройте Airhop, чтобы завершить стирание.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Свяжитесь с нами",
  "settings.help.contact_a11y": "Написать на {address}",
  "settings.help.bug": "Сообщить об ошибке",
  "settings.help.bug_desc": "Открыть issue на GitHub",
  "settings.help.bug_a11y": "Сообщить об ошибке на GitHub",
  "settings.help.faq": "Частые вопросы",
  "settings.help.faq_desc": "Ответы на распространённые вопросы",
  "settings.help.faq_a11y": "Открыть частые вопросы",
  "settings.help.terms_desc": "Как можно пользоваться Airhop",
  "settings.help.terms_a11y": "Открыть условия использования",
  "settings.help.privacy_desc": "Что мы не собираем",
  "settings.help.privacy_a11y": "Открыть политику конфиденциальности",

  // ---- Settings: support ----
  "settings.support.card": "Карта или UPI",
  "settings.support.card_desc": "Интернет-банк и кошельки, по всему миру",
  "settings.support.card_a11y":
    "Поддержать картой, UPI, через интернет-банк или кошелёк",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Ежемесячно или разово, без комиссии платформы",
  "settings.support.sponsors_a11y": "Поддержать через GitHub Sponsors",
  "settings.support.note":
    "Я делаю Airhop в свободное время. Ни инвесторов, ни рекламы. Если он вам пригодился, взнос очень помогает продолжать разработку. Все функции в любом случае остаются бесплатными.",

  // ---- Settings: about and version ----
  "settings.about.version": "Версия",
  "settings.about.version_desc": "Текущий выпуск",
  "settings.about.version_a11y": "Посмотреть версию и проверить обновления",
  "settings.about.release_notes": "Что нового",
  "settings.about.release_notes_desc": "Что нового в последнем выпуске",
  "settings.about.release_notes_a11y":
    "Открыть заметки о последнем выпуске на GitHub",
  "settings.about.source": "Исходный код",
  "settings.about.source_a11y": "Открыть исходный код на GitHub",
  "settings.about.licenses": "Лицензии открытого кода",
  "settings.about.open_repo": "Открыть репозиторий {name}",
  "settings.about.licenses_desc": "Сторонние пакеты с открытым кодом",
  "settings.about.licenses_a11y": "Посмотреть лицензии сторонних пакетов",
  "settings.version.codename": "Кодовое имя",
  "settings.version.checking": "Проверяем",
  "settings.version.check": "Проверить обновления",
  "settings.version.checking_title": "Проверяем обновления",
  "settings.version.up_to_date": "У вас последняя версия.",
  "settings.version.release_notes": "Посмотреть, что нового",
  "settings.version.credit": "Сделано с {heart}. Автор: {author}",
  "settings.version.heart_a11y": "любовью",
  "settings.version.number": "Версия {version}",
  "settings.version.update_to": "Обновить до {version}",
  "settings.version.update_to_a11y": "Обновить до версии {version}",
  "settings.version.released_under": "Выпущено под {license}",
  "settings.version.notes_a11y": "Посмотреть, что нового в версии {version}",
  "settings.version.tor_paused":
    "Проверка обновлений приостановлена, пока включён Tor, чтобы не раскрыть ваш IP. Загляните на страницу выпусков в браузере.",
  "settings.version.internet_off":
    "Обновления приостановлены, пока интернет выключен. Включите {setting} в Настройках.",
  "settings.version.check_failed":
    "Не удалось проверить обновления. Проверьте соединение и попробуйте снова.",
  "settings.version.downloading": "Загрузка {percent}%",
  "settings.version.install": "Установить",
  "settings.version.download_failed":
    "Не удалось загрузить. Проверьте подключение и повторите попытку.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind}: {size}, это больше предела в {cap}.",
  "transfer.failed.malformed":
    "Вложение пришло повреждённым и не открылось. Попросите отправить его снова.",
  "transfer.failed.unsupported_type":
    "Вложение пришло в формате, который это приложение открыть не может.",
  "transfer.failed.type_mismatch":
    "Вложение отклонено: его содержимое не соответствует заявленному типу файла.",
  "transfer.failed.storage":
    "Вложение пришло, но сохранить его не удалось. Проверьте свободное место.",
  "transfer.badge.waiting": "Ожидание · {name}",
  "transfer.badge.sending": "Отправляем {name}",
  "transfer.badge.receiving": "Получаем {name}",
  "transfer.kind.photo": "Фото",
  "transfer.kind.video": "Видео",
  "transfer.kind.voice": "Голосовая заметка",
  "transfer.this.photo": "Это фото",
  "transfer.this.video": "Это видео",
  "transfer.this.voice": "Эта голосовая заметка",
  "transfer.this.file": "Этот файл",
  "transfer.kind.document": "Документ",
  "transfer.kind.voice_preview": "Голосовая заметка",
  "transfer.kind.photo_preview": "Фото",
  "transfer.kind.video_preview": "Видео",
  "transfer.kind.document_preview": "Документ",

  // ---- System notifications ----
  "notif.channel.messages": "Сообщения",
  "notif.channel.nearby": "Узлы поблизости",
  "notif.channel.nearby_desc":
    "Редкое уведомление, когда сеть находит людей в зоне действия Bluetooth.",
  "notif.channel.ring": "Звонок",
  "notif.channel.ring_desc":
    "Уведомления от контактов, которым вы разрешили звонить вам.",
  "notif.nearby.body":
    "Сейчас в зоне действия Bluetooth. Нажмите, чтобы открыть сеть.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Кто-то",
  "notif.notice_urgent": "Срочное объявление · {content}",
  "notif.notice": "Объявление · {content}",
  "notif.incoming_file": "Входящий файл",
  "notif.preview.photo": "📷 Фото",
  "notif.preview.voice": "🎤 Голосовая заметка",
  "notif.preview.video": "🎥 Видео",
  "notif.preview.document": "📄 Документ",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Новое сообщение",
  "notif.hidden.channel": "Новая активность",
  "notif.hidden.mention": "Вас упомянули",
  "notif.mention.title": "{sender} упомянул вас",
  "notif.ring.hidden": "Звонок",
  "notif.ring.title": "{sender} звонит вам",
  "notif.ring.body": "Проверьте свои сообщения",
  "notif.action.reply": "Ответить",
  "notif.action.send": "Отправить",
  "notif.action.mark_read": "Отметить прочитанным",
  "notif.reply.failed_title": "Не отправлено",
  "notif.reply.failed_body":
    "Ваш ответ ({chat}) не отправлен. Откройте чат, чтобы попробовать снова.",
  "notif.reply.held_title": "Ожидает отправки",
  "notif.reply.held_body":
    "Ваш ответ ({chat}) отправится, когда Airhop будет запущен.",
  "notif.reply.cut_title": "Отправлено частично",
  "notif.reply.cut_body":
    "Ваш ответ ({chat}) оказался слишком длинным, поэтому его конец не отправлен.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "{count} минуту назад",
    few: "{count} минуты назад",
    many: "{count} минут назад",
    other: "{count} минуты назад",
  },
  "format.hours_ago": {
    one: "{count} час назад",
    few: "{count} часа назад",
    many: "{count} часов назад",
    other: "{count} часа назад",
  },
  "format.days_ago": {
    one: "{count} день назад",
    few: "{count} дня назад",
    many: "{count} дней назад",
    other: "{count} дня назад",
  },

  // ---- App shell: tabs, sub-tabs, search ----
  "a11y.unread_count": {
    one: "{label}, {count} непрочитанное",
    few: "{label}, {count} непрочитанных",
    many: "{label}, {count} непрочитанных",
    other: "{label}, {count} непрочитанного",
  },
  "a11y.new_count": {
    one: "{label}, {count} новое",
    few: "{label}, {count} новых",
    many: "{label}, {count} новых",
    other: "{label}, {count} нового",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Показать ещё {count}",
    few: "Показать ещё {count}",
    many: "Показать ещё {count}",
    other: "Показать ещё {count}",
  },
  "chat.channels.show_more_a11y": {
    one: "Показать ещё {count} стандартный канал",
    few: "Показать ещё {count} стандартных канала",
    many: "Показать ещё {count} стандартных каналов",
    other: "Показать ещё {count} стандартного канала",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "chat.a11y.unread": {
    one: "{count} непрочитанное",
    few: "{count} непрочитанных",
    many: "{count} непрочитанных",
    other: "{count} непрочитанного",
  },
  "chat.presence.active": {
    one: "{count} активен",
    few: "{count} активны",
    many: "{count} активны",
    other: "{count} активно",
  },
  "chat.presence.nearby": {
    one: "{count} поблизости",
    few: "{count} поблизости",
    many: "{count} поблизости",
    other: "{count} поблизости",
  },
  "chat.presence.members": {
    one: "{count} участник",
    few: "{count} участника",
    many: "{count} участников",
    other: "{count} участника",
  },

  // ---- Chats: private groups ----
  "chat.group_members": {
    one: "Приватная группа  ·  {count} участник",
    few: "Приватная группа  ·  {count} участника",
    many: "Приватная группа  ·  {count} участников",
    other: "Приватная группа  ·  {count} участника",
  },

  // ---- Chats: message thread ----
  "chat.thread.length_left": {
    one: "остался {count}",
    few: "осталось {count}",
    many: "осталось {count}",
    other: "осталось {count}",
  },
  "chat.thread.queued_more": {
    one: "Ещё {count} ждёт отправки",
    few: "Ещё {count} ждут отправки",
    many: "Ещё {count} ждут отправки",
    other: "Ещё {count} ждут отправки",
  },
  "chat.thread.across_bridge": {
    one: "{count} человек через мост",
    few: "{count} человека через мост",
    many: "{count} человек через мост",
    other: "{count} человека через мост",
  },
  "chat.thread.go_back_unread": {
    one: "Назад, {count} непрочитанное",
    few: "Назад, {count} непрочитанных",
    many: "Назад, {count} непрочитанных",
    other: "Назад, {count} непрочитанного",
  },
  "chat.thread.notices_new": {
    one: "Объявления этого канала, {count} новое",
    few: "Объявления этого канала, {count} новых",
    many: "Объявления этого канала, {count} новых",
    other: "Объявления этого канала, {count} нового",
  },
  "chat.thread.jump_latest_new": {
    one: "Перейти к последнему сообщению, {count} новое",
    few: "Перейти к последнему сообщению, {count} новых",
    many: "Перейти к последнему сообщению, {count} новых",
    other: "Перейти к последнему сообщению, {count} нового",
  },
  "chat.board.urgent_many": {
    one: "{count} новое срочное объявление · открыть Объявления",
    few: "{count} новых срочных объявления · открыть Объявления",
    many: "{count} новых срочных объявлений · открыть Объявления",
    other: "{count} нового срочного объявления · открыть Объявления",
  },
  "chat.select.count": {
    one: "Выбрано {count}",
    few: "Выбрано {count}",
    many: "Выбрано {count}",
    other: "Выбрано {count}",
  },
  "chat.select.forward": {
    one: "Переслать {count} сообщение",
    few: "Переслать {count} сообщения",
    many: "Переслать {count} сообщений",
    other: "Переслать {count} сообщения",
  },

  // ---- Chats: message actions and info ----
  "chat.info.group_reach": {
    one: "Доступно: {reachable} из {count} участника",
    few: "Доступно: {reachable} из {count} участников",
    many: "Доступно: {reachable} из {count} участников",
    other: "Доступно: {reachable} из {count} участника",
  },

  // ---- Chats: voice ----
  "chat.voice.live_speaking_count": {
    one: "{count} говорит",
    few: "{count} говорят",
    many: "{count} говорят",
    other: "{count} говорит",
  },

  // ---- Chats: channel info ----
  "chat.info.add_count": {
    one: "Добавить: {count}",
    few: "Добавить: {count}",
    many: "Добавить: {count}",
    other: "Добавить: {count}",
  },

  // ---- Chats: bulletin board notices ----
  "chat.notices.fades_in_hours": {
    one: "исчезнет через {count} час",
    few: "исчезнет через {count} часа",
    many: "исчезнет через {count} часов",
    other: "исчезнет через {count} часа",
  },
  "chat.notices.fades_in_days": {
    one: "исчезнет через {count} день",
    few: "исчезнет через {count} дня",
    many: "исчезнет через {count} дней",
    other: "исчезнет через {count} дня",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "{count} уведомление в этом списке. Очистка убирает уведомления только отсюда, а сообщения остаются непрочитанными в своих разговорах. «Отметить все прочитанными» очищает и то, и другое.",
    few: "{count} уведомления в этом списке. Очистка убирает их только отсюда, а сообщения остаются непрочитанными в своих разговорах. «Отметить все прочитанными» очищает и то, и другое.",
    many: "{count} уведомлений в этом списке. Очистка убирает их только отсюда, а сообщения остаются непрочитанными в своих разговорах. «Отметить все прочитанными» очищает и то, и другое.",
    other:
      "{count} уведомления в этом списке. Очистка убирает их только отсюда, а сообщения остаются непрочитанными в своих разговорах. «Отметить все прочитанными» очищает и то, и другое.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Очистить {count} уведомление",
    few: "Очистить все {count} уведомления",
    many: "Очистить все {count} уведомлений",
    other: "Очистить все {count} уведомления",
  },

  // ---- Chats: forward ----
  "chat.forward.too_many_public": {
    one: "Публичная комната показывает только {count} сообщение подряд от одного человека, поэтому остальные пропадут. Пересылайте меньше за раз.",
    few: "Публичная комната показывает только {count} сообщения подряд от одного человека, поэтому остальные пропадут. Пересылайте меньше за раз.",
    many: "Публичная комната показывает только {count} сообщений подряд от одного человека, поэтому остальные пропадут. Пересылайте меньше за раз.",
    other:
      "Публичная комната показывает только {count} сообщения подряд от одного человека, поэтому остальные пропадут. Пересылайте меньше за раз.",
  },

  // ---- Mesh: status banner ----
  "mesh.banner.bridge_across": {
    one: "Мост сети включён · {count} человек через мост",
    few: "Мост сети включён · {count} человека через мост",
    many: "Мост сети включён · {count} человек через мост",
    other: "Мост сети включён · {count} человека через мост",
  },

  // ---- Mesh: radar ----
  "mesh.peers_in_range": {
    one: "{count} узел в зоне действия",
    few: "{count} узла в зоне действия",
    many: "{count} узлов в зоне действия",
    other: "{count} узла в зоне действия",
  },

  // ---- Mesh: peer list ----
  "mesh.peer.hops_away": {
    one: "в {count} переходе",
    few: "в {count} переходах",
    many: "в {count} переходах",
    other: "в {count} перехода",
  },

  // ---- Wallet: send ----
  "wallet.send.stale_fee_note": {
    one: "Комиссии проверялись {count} день назад. Если этот монетный двор с тех пор поднял комиссию, отправка может стоить чуть дороже.",
    few: "Комиссии проверялись {count} дня назад. Если этот монетный двор с тех пор поднял комиссию, отправка может стоить чуть дороже.",
    many: "Комиссии проверялись {count} дней назад. Если этот монетный двор с тех пор поднял комиссию, отправка может стоить чуть дороже.",
    other:
      "Комиссии проверялись {count} дня назад. Если этот монетный двор с тех пор поднял комиссию, отправка может стоить чуть дороже.",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Баланс разбит по {count} монетному двору. Перенесите его в один.",
    few: "Баланс разбит по {count} монетным дворам. Перенесите его в один.",
    many: "Баланс разбит по {count} монетным дворам. Перенесите его в один.",
    other: "Баланс разбит по {count} монетным дворам. Перенесите его в один.",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} не подтверждено",
    few: "{count} не подтверждено",
    many: "{count} не подтверждено",
    other: "{count} не подтверждено",
  },
  "wallet.mint.remove_pending": {
    one: "{count} платёж в {mint} ещё не завершён. Удалив монетный двор, вы откажетесь от него вместе со всем, что он ещё мог бы вернуть.",
    few: "{count} платежа в {mint} ещё не завершены. Удалив монетный двор, вы откажетесь от них вместе со всем, что они ещё могли бы вернуть.",
    many: "{count} платежей в {mint} ещё не завершены. Удалив монетный двор, вы откажетесь от них вместе со всем, что они ещё могли бы вернуть.",
    other:
      "{count} платежа в {mint} ещё не завершены. Удалив монетный двор, вы откажетесь от них вместе со всем, что они ещё могли бы вернуть.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} пополнение ждёт оплаты. Проверяется заново при каждом открытии приложения.",
    few: "{count} пополнения ждут оплаты. Проверяются заново при каждом открытии приложения.",
    many: "{count} пополнений ждут оплаты. Проверяются заново при каждом открытии приложения.",
    other:
      "{count} пополнения ждут оплаты. Проверяются заново при каждом открытии приложения.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Восстановлена {count} непотраченная монета из {mints}.",
    few: "Восстановлено {count} непотраченные монеты из {mints}.",
    many: "Восстановлено {count} непотраченных монет из {mints}.",
    other: "Восстановлено {count} непотраченной монеты из {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} найденная монета уже есть в этом кошельке, поэтому повторно она не учтена.",
    few: "{count} найденные монеты уже есть в этом кошельке, поэтому повторно они не учтены.",
    many: "{count} найденных монет уже есть в этом кошельке, поэтому повторно они не учтены.",
    other:
      "{count} найденной монеты уже есть в этом кошельке, поэтому повторно они не учтены.",
  },
  "wallet.backup.already_spent": {
    one: "Найдена {count} уже потраченная монета, поэтому ничего не зачислено. Это нормально: каждая когда-либо потраченная вами монета остаётся в записях монетного двора.",
    few: "Найдено {count} монеты, но они уже потрачены, поэтому ничего не зачислено. Это нормально: каждая когда-либо потраченная вами монета остаётся в записях монетного двора.",
    many: "Найдено {count} монет, но они уже потрачены, поэтому ничего не зачислено. Это нормально: каждая когда-либо потраченная вами монета остаётся в записях монетного двора.",
    other:
      "Найдено {count} монеты, но они уже потрачены, поэтому ничего не зачислено. Это нормально: каждая когда-либо потраченная вами монета остаётся в записях монетного двора.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.spent_removed_detail": {
    one: "{count} монета была уже потрачена и удалена.",
    few: "{count} монеты были уже потрачены и удалены.",
    many: "{count} монет были уже потрачены и удалены.",
    other: "{count} монеты были уже потрачены и удалены.",
  },
  "wallet.activity.show_more": {
    one: "Показать ещё {count}",
    few: "Показать ещё {count}",
    many: "Показать ещё {count}",
    other: "Показать ещё {count}",
  },
  "wallet.activity.show_more_a11y": {
    one: "Показать ещё {count} платёж",
    few: "Показать ещё {count} платежа",
    many: "Показать ещё {count} платежей",
    other: "Показать ещё {count} платежа",
  },

  // ---- Settings: general ----
  "settings.general.undo_seconds": {
    one: "{count} секунда",
    few: "{count} секунды",
    many: "{count} секунд",
    other: "{count} секунды",
  },
  "settings.general.retention_days": {
    one: "{count} день",
    few: "{count} дня",
    many: "{count} дней",
    other: "{count} дня",
  },

  // ---- Settings: network and relays ----
  "settings.network.custom_added": {
    one: "Добавлено {count} из {max}",
    few: "Добавлено {count} из {max}",
    many: "Добавлено {count} из {max}",
    other: "Добавлено {count} из {max}",
  },
  "settings.network.relay_limit": {
    one: "Можно добавить {count} ретранслятор. Уберите один, чтобы добавить другой.",
    few: "Можно добавить {count} ретранслятора. Уберите один, чтобы добавить другой.",
    many: "Можно добавить {count} ретрансляторов. Уберите один, чтобы добавить другой.",
    other:
      "Можно добавить {count} ретранслятора. Уберите один, чтобы добавить другой.",
  },

  // ---- Settings: diagnostics ----
  "settings.diag.no_peers_desc": {
    one: "Открыто {count} радиосоединение",
    few: "Открыто {count} радиосоединения",
    many: "Открыто {count} радиосоединений",
    other: "Открыто {count} радиосоединения",
  },

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.badge.active_count": {
    one: "{count} передача",
    few: "{count} передачи",
    many: "{count} передач",
    other: "{count} передачи",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} процент. Открыть разговор.",
    few: "{label}, {count} процента. Открыть разговор.",
    many: "{label}, {count} процентов. Открыть разговор.",
    other: "{label}, {count} процента. Открыть разговор.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Кто-то поблизости",
    one: "{count} человек поблизости",
    few: "{count} человека поблизости",
    many: "{count} человек поблизости",
    other: "{count} человека поблизости",
  },
};

export const ru = { strings, plurals };

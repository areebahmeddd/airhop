// es: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Atrás",
  "common.close": "Cerrar",
  "common.cancel": "Cancelar",
  "common.ok": "Aceptar",
  "common.done": "Listo",
  "common.continue": "Continuar",
  "common.try_again": "Inténtalo de nuevo",
  "common.camera_failed": "No se pudo abrir la cámara",
  "common.add": "Añadir",
  "common.remove": "Quitar",
  "common.delete": "Eliminar",
  "common.copy": "Copiar",
  "common.copied": "Copiado",
  "common.share": "Compartir",
  "common.settings": "Ajustes",
  "common.on": "Activado",
  "common.off": "Desactivado",

  // ---- Dates ----
  "format.today": "Hoy",
  "format.yesterday": "Ayer",
  "format.just_now": "ahora mismo",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Chats",
  "nav.tab.mesh": "Malla",
  "nav.tab.wallet": "Cartera",
  "nav.tab.profile": "Tú",
  "a11y.tab.new_peers": "{label}, alguien nuevo cerca",
  "nav.notifications": "Notificaciones",
  "chat.subtab.channels": "Canales",
  "chat.subtab.direct": "Directos",
  "chat.subtab.dms": "Mensajes directos",
  "chat.search.placeholder": "Buscar en los chats…",
  "chat.search.a11y": "Buscar en chats y mensajes",
  "chat.search.close": "Cerrar la búsqueda",
  "chat.search.clear": "Borrar la búsqueda",
  "chat.filter.a11y": "Filtrar chats",
  "chat.filter.all": "Todos",
  "chat.filter.unread": "No leídos",
  "chat.filter.groups": "Grupos",
  "chat.filter.verified": "Verificado",
  "chat.filter.nearby": "Cerca",
  "chat.filter.private": "Privados",
  "chat.filter.none": "Ningún chat coincide con este filtro",
  "mesh.view.radar": "Vista de radar",
  "mesh.view.list": "Vista de lista",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Lista",

  // ---- Legal document names ----
  "legal.last_updated": "Última actualización: {date}",
  "legal.terms": "Términos del servicio",
  "legal.privacy": "Política de privacidad",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Comunicación privada en malla",
  "onboarding.welcome.cta": "Empezar",
  "onboarding.welcome.cta_hint": "Acepta los términos de abajo para continuar",
  "onboarding.welcome.consent_a11y":
    "Aceptar los Términos del servicio y la Política de privacidad",
  "onboarding.welcome.open_terms": "Abrir los Términos del servicio",
  "onboarding.welcome.open_privacy": "Abrir la Política de privacidad",
  "onboarding.welcome.consent":
    "Al tocar {cta}, aceptas nuestros {terms} y nuestra {privacy}.",
  "onboarding.welcome.transfer": "Pasar desde otro teléfono",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Generando tu identidad",
  "onboarding.identity.body":
    "Creando tus claves criptográficas en este dispositivo.\nNo se envía nada a ninguna parte.",
  "onboarding.identity.failed_heading": "No se pudieron crear tus claves",
  "onboarding.identity.failed_body":
    "Este dispositivo no dejó que Airhop las guardara de forma segura. Inténtalo de nuevo o reinicia el teléfono y vuelve a abrir Airhop.",
  "onboarding.identity.steps_list_a11y":
    "Pasos: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519":
    "Generando el par de claves estáticas X25519",
  "onboarding.identity.step.ed25519":
    "Generando el par de claves de firma Ed25519",
  "onboarding.identity.step.keychain":
    "Guardando las claves en el llavero del sistema",
  "onboarding.identity.step.peer_id": "Derivando el ID de par",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Tu nombre en la malla",
  "onboarding.username.peer_id": "ID de par",
  "onboarding.username.card_full_a11y":
    "Tu nombre en la malla es {username}. ID de par {peerID}. Algoritmo: {algorithm}. Almacenamiento: {storage}. Cuenta necesaria: {account}.",
  "onboarding.username.explanation":
    "Este nombre de usuario se deriva de forma determinista de tu clave pública. Es el mismo en todos los dispositivos que vean tu ID de par.",
  "onboarding.username.cta": "Entrar en Airhop",
  "onboarding.username.prop.algorithm": "Algoritmo",
  "onboarding.username.prop.storage": "Almacenamiento",
  "onboarding.username.prop.storage_value": "Solo el llavero del sistema",
  "onboarding.username.prop.account": "Cuenta necesaria",
  "onboarding.username.prop.account_value": "Ninguna",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Pasar desde otro teléfono",
  "onboarding.transfer.preparing": "Preparando",
  "onboarding.transfer.scan_heading":
    "Escanea este código con tu teléfono antiguo",
  "onboarding.transfer.step_open": "Abre Airhop en tu teléfono antiguo",
  "onboarding.transfer.step_go": "Ve a {tab} y luego a {row}",
  "onboarding.transfer.step_scan": "Apunta a este código",
  "onboarding.transfer.network_note":
    "Los dos teléfonos deben estar en la misma red Wi-Fi o en un punto de acceso. Nada pasa por internet.",
  "onboarding.transfer.qr_a11y":
    "Código de transferencia. Escanéalo con Airhop en tu teléfono antiguo.",
  "onboarding.transfer.offline_title": "Conéctate a una red Wi-Fi",
  "onboarding.transfer.offline_body":
    "Pon los dos teléfonos en la misma red Wi-Fi, o activa el punto de acceso en uno y conecta el otro a él. No hace falta internet.",
  "onboarding.transfer.incoming": "Transfiriendo a {name}",
  "onboarding.transfer.confirm_title": "Revisa tu teléfono antiguo",
  "onboarding.transfer.confirm_body":
    "Tu teléfono antiguo debería mostrar estas mismas palabras. Si muestra otras palabras, o ninguna, cancela.",
  "onboarding.transfer.confirm_cta": "Coinciden",
  "onboarding.transfer.waiting_old": "Toca {action} en tu teléfono antiguo",
  "onboarding.transfer.receiving": "Recibiendo {percent}%",
  "onboarding.transfer.saving": "Guardando en este teléfono",
  "onboarding.transfer.releasing": "Terminando en tu teléfono antiguo",
  "onboarding.transfer.keep_open":
    "Mantén Airhop abierto en los dos teléfonos hasta que termine.",
  "onboarding.transfer.check_title": "Revisa tu teléfono antiguo",
  "onboarding.transfer.check_body":
    "Todo está en este teléfono. Antes de seguir, comprueba que tu teléfono antiguo indica que se ha borrado, o elige Borrar este teléfono en él.",
  "onboarding.transfer.failed_title": "La transferencia no terminó",
  "onboarding.transfer.failed_cancelled":
    "La transferencia se canceló en tu teléfono antiguo. No se guardó nada aquí.",
  "onboarding.transfer.failed_interrupted":
    "Se cortó la conexión. No se guardó nada aquí.",
  "onboarding.transfer.failed_storage":
    "Este teléfono no pudo guardar lo recibido, así que no se conservó nada.",
  "onboarding.transfer.failed_incompatible":
    "Tu teléfono antiguo tiene una versión más reciente de Airhop. Actualiza este teléfono e inténtalo de nuevo.",
  "onboarding.transfer.failed_unavailable":
    "Este teléfono no puede abrir una conexión de red local.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "¡Te damos la bienvenida a Airhop!",
  "onboarding.hello.p1":
    "Airhop está construido sobre bitchat como un proyecto paralelo independiente y de código abierto. No está afiliado ni respaldado por el proyecto bitchat, ni es una imitación de ninguna aplicación o servicio existente; simplemente es algo que disfruto construyendo y compartiendo con la comunidad.",
  "onboarding.hello.p2":
    "Esta es la primera versión para iOS y Android, así que aunque la he probado con amigos, seguramente te encuentres con algún fallo. Si es así, o si tienes una idea para una función, me encantaría saberlo. Abre una incidencia en {github} o escríbeme a {email}.",
  "onboarding.hello.p3":
    "Si Airhop te resulta útil, plantéate dejar una estrella en {github} o una reseña en {store}. Ayuda a que más gente descubra el proyecto. ¡Gracias por probarlo!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Antes de que tu teléfono pregunte",
  "onboarding.primer.lede":
    "Esto es lo que hace cada permiso, y lo que no hace.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Encuentra dispositivos cercanos y retransmite mensajes entre ellos. Así se crea la malla, y funciona sin conexión a internet.",
  "onboarding.primer.location.title": "Ubicación",
  "onboarding.primer.location.body":
    "Te sitúa en los canales de las zonas cercanas, desde una manzana hasta una región. Airhop nunca te rastrea, y tu ubicación exacta nunca sale de tu dispositivo.",
  "onboarding.primer.notifications.title": "Notificaciones",
  "onboarding.primer.notifications.body":
    "Recibe avisos de mensajes nuevos incluso con la app cerrada. Las notificaciones se crean en tu dispositivo, sin que intervenga ningún servidor.",
  "onboarding.primer.footnote":
    "Puedes decir que no. Los mensajes seguirán viajando por internet y podrás cambiar de opinión más adelante en los ajustes.",
  "onboarding.primer.cta_a11y": "Continuar a las solicitudes de permisos",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Acceso al Bluetooth",
  "permission.bluetooth.purpose": "descubrir dispositivos cercanos en la malla",
  "permission.location.label": "Acceso a la ubicación",
  "permission.location.purpose":
    "llegar a los canales de ubicación más allá del alcance del Bluetooth",
  "permission.open_settings": "Abrir ajustes",
  "permission.not_now": "Ahora no",
  "permission.blocked_title": "{label} está desactivado",
  "permission.blocked_body": "Actívalo en los ajustes para {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Algo ha salido mal",
  "error.boundary.body":
    "Airhop encontró un problema inesperado y tuvo que detener lo que estaba mostrando.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "No se pueden abrir tus claves",
  "launch.keys_unreadable_body":
    "Tu teléfono no desbloqueó las claves de Airhop. Desbloquéalo y vuelve a intentarlo.",
  "launch.start_over": "Borrar y empezar de cero",
  "launch.start_over_confirm_title": "¿Borrar este teléfono?",
  "launch.start_over_confirm_body":
    "Tu identidad, tus mensajes, contactos y cartera de este teléfono se destruyen, y empiezas de nuevo como otra persona. No se puede deshacer.",

  // ---- App lock ----
  "lock.title": "Airhop está bloqueado",
  "lock.body": "Desbloquéalo con el bloqueo de pantalla de tu teléfono.",
  "lock.unlock": "Desbloquear",
  "lock.auth_prompt": "Confirma que eres tú para abrir Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Canales predeterminados",
  "chat.channels.yours": "Tus canales",
  "chat.channels.none": "Todavía no hay canales",
  "chat.channels.none_hint":
    "Toca {plus} arriba para unirte a uno o crear uno.",
  "chat.channels.none_desc":
    "Todavía no hay canales. Usa el botón de añadir de la cabecera para unirte a uno o crear uno.",
  "chat.channels.show_fewer": "Mostrar menos canales predeterminados",
  "chat.channels.show_less": "Mostrar menos",
  "chat.channels.info": "Información del canal",
  "chat.channels.pin": "Fijar el canal",
  "chat.channels.unpin": "Dejar de fijar el canal",
  "chat.channels.mute": "Silenciar el canal",
  "chat.channels.unmute": "Dejar de silenciar el canal",
  "chat.channels.leave": "Salir del canal",
  "chat.channels.leave_confirm": "Salir",
  "chat.channels.clear_body":
    "¿Eliminar todos los mensajes de {name}? No se puede deshacer.",
  "chat.channels.leave_body":
    "¿Salir de {name}? Dejarás de recibir sus mensajes y su historial se borrará de este dispositivo.",
  "chat.channels.more_options": "Más opciones para {name}",
  "chat.channels.teleported_tag": "{level}  ·  teletransportado",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Vaciar el chat",
  "chat.dm.remove_contact": "Quitar el contacto",
  "chat.dm.block": "Bloquear a este par",
  "chat.dm.block_confirm": "Bloquear",
  "chat.dm.delete": "Eliminar el chat",
  "chat.dm.delete_body":
    "Esto quita la conversación de tu lista y elimina sus mensajes. El contacto se conserva, y un mensaje nuevo suyo iniciará un chat nuevo.",
  "chat.dm.in_range": "al alcance",
  "chat.dm.row_hint": "Toca dos veces y mantén para ver más opciones",
  "chat.channels.row_hint": "Toca dos veces y mantén para ver más opciones",
  "chat.draft_preview": "Borrador: {draft}",
  "chat.dm.none": "No hay mensajes directos",
  "chat.dm.none_desc":
    "Ve a la pestaña Malla y toca un par para empezar un mensaje directo cifrado.",
  "chat.dm.contact_info": "Información del contacto",
  "chat.group.info": "Información del grupo",
  "chat.dm.pin": "Fijar el chat",
  "chat.dm.unpin": "Dejar de fijar el chat",
  "chat.pin_limit": "Se pueden fijar hasta {max} chats",
  "chat.pin_limit_body": "Desfija uno para hacer sitio.",
  "chat.dm.mute": "Silenciar el chat",
  "chat.dm.unmute": "Dejar de silenciar el chat",
  "chat.dm.clear_body":
    "¿Eliminar todos los mensajes con {name}? No se puede deshacer.",
  "chat.dm.remove_contact_body":
    "¿Quitar a {name}? Esto elimina la conversación y olvida el contacto. Aún podrá contactarte si vuelve a escribirte.",
  "chat.dm.block_body":
    "¿Bloquear a {name}? No aparecerá en la pestaña Malla ni recibirás sus mensajes, aunque esté cerca.",
  "chat.dm.more_options": "Más opciones para {name}",
  "chat.dm.remove_contact_short": "Quitar el contacto",
  "chat.dm.block_short": "Bloquear el contacto",
  "chat.dm.signing_key_refused":
    "Alguien presentó una clave distinta para {name} y Airhop la rechazó. Este chat conserva la clave que ya tenía.",
  "chat.dm.delete_short": "Eliminar el chat",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Vaciar los mensajes",
  "chat.clear_confirm": "Vaciar",
  "chat.group_badge": "Grupo",
  "chat.more": "Más",
  "chat.no_messages": "Todavía no hay mensajes",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Nadie cerca",
  "chat.presence.active_none": "Nadie activo",
  "chat.you": "Tú",
  "chat.a11y.channel": "Canal {name}",
  "chat.a11y.group": "Grupo {name}",
  "chat.a11y.muted": "silenciado",
  "chat.a11y.pinned": "fijado",

  // ---- Chats: start something new ----
  "chat.new.title": "Empezar algo nuevo",
  "chat.new.channel": "Crear un canal privado",
  "chat.new.channel_label": "Canal privado",
  "chat.new.channel_desc":
    "Una sala a la que puede unirse cualquiera con el enlace. Crea una o únete con un enlace que te hayan enviado.",
  "chat.new.group": "Crear un grupo privado",
  "chat.new.group_label": "Grupo privado",
  "chat.new.group_desc":
    "Elige personas concretas. Hasta 64. Por Bluetooth, y por internet cuando está activado.",
  "chat.new.place": "Ir a un lugar por geohash",
  "chat.new.place_label": "Ir a un lugar",
  "chat.new.place_desc":
    "Abre el canal de ubicación de cualquier sitio por su geohash.",
  "chat.new.reach": "Alcance",
  "chat.new.reach_internet":
    "Llega a los miembros por Bluetooth y por internet.",
  "chat.new.reach_mesh": "Funciona al alcance del Bluetooth, no por internet.",
  "chat.new.reach_internet_desc":
    "También llega a los miembros por internet. Los relés pueden ver que el canal está activo, nunca sus mensajes ni quién está en él.",
  "chat.new.reach_mesh_desc":
    "Se queda en la malla local. Lo más privado; nada sale del alcance del Bluetooth.",
  "chat.new.join_link": "Unirse a un canal privado con un enlace de invitación",
  "chat.new.back_to_chooser": "Volver a la selección",
  "chat.new.create_channel": "Crear el canal",
  "chat.new.name_required": "Introduce antes un nombre de canal",
  "chat.new.name_taken": "Ese nombre ya está ocupado",
  "chat.new.create": "Crear",
  "chat.new.e2ee":
    "Cifrado de extremo a extremo. Solo los miembros pueden leer los mensajes.",
  "chat.new.invite_only":
    "Solo por invitación. Puede unirse cualquiera con quien compartas el enlace. Permanece oculto para el resto, incluso para los pares cercanos.",
  "chat.new.name_exists": "Ya existe un canal con este nombre.",
  "chat.new.reach_bluetooth_chip": "Solo Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + internet",
  "chat.new.have_link": "Unirse con un enlace de invitación",

  // ---- Chats: join by link ----
  "chat.join.title": "Unirse con un enlace",
  "chat.join.not_airhop": "Ese no es un enlace de Airhop.",
  "chat.join.reach_internet":
    "Llega a los miembros por Bluetooth y por internet.",
  "chat.join.reach_mesh": "Se queda al alcance del Bluetooth.",
  "chat.join.contact_card":
    "Una tarjeta de contacto. Añade a esa persona a tus contactos y abre el chat.",
  "chat.join.unverified": "No se pudo verificar ese enlace",
  "chat.join.unverified_body":
    "La tarjeta de contacto no coincide con sus propias claves, así que no se añadió. Pídele que envíe una nueva.",
  "chat.join.paste": "Pegar del portapapeles",
  "chat.join.join": "Unirse",
  "chat.join.public_channel":
    "Canal público {name}. Puede leerlo cualquiera que esté cerca.",
  "chat.join.private_channel": "Canal privado {name}. {reach}",
  "chat.join.dm_with": "Mensaje directo con {name}.",
  "chat.join.joined_as": "Te has unido como {name}",
  "chat.join.name_clash_body":
    "Ya estás en otro {name} distinto. Los nombres de canal son solo etiquetas, así que esta invitación abrió su propio canal y el que ya tenías queda intacto.",
  "chat.join.paste_hint":
    "Un enlace de Airhop empieza por airhop://. Pega uno aquí o revisa el que ha rellenado un enlace que tocaste.",
  "chat.join.key_note":
    "La invitación a un canal privado lleva la clave, así que unirse es inmediato y no se le pide nada a nadie más.",
  "chat.join.offline_note":
    "Funciona sin conexión. El enlace se lee en este dispositivo, y el canal llega hasta donde lo configurara quien lo creó.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "No se pudo abrir esa celda. Inténtalo dentro de un momento.",
  "chat.jump.title": "Ir a un lugar",
  "chat.jump.globe": "Elegir en el globo",
  "chat.jump.globe_note":
    "Gíralo hacia cualquier lugar. Funciona sin conexión.",
  "chat.jump.saved": "Lugares guardados",
  "chat.jump.nearby": "Cerca",
  "chat.jump.anywhere":
    "Abre un canal de ubicación público de cualquier sitio, incluso de uno en el que no estés.",
  "chat.jump.geohash_note":
    "Introduce su geohash. Todo el que esté dentro de esa celda comparte el canal.",
  "chat.jump.teleport_note":
    "Apareces como teletransportado, no como cercano. Solo llega por internet.",
  "chat.jump.level_cell": "Celda de {level}",
  "chat.jump.already_here": "Ya estás aquí. Ir abre tu canal {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "E",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SO",
  "chat.jump.dir.w": "O",
  "chat.jump.dir.nw": "NO",
  "chat.jump.open_n": "Abrir la celda al norte",
  "chat.jump.open_ne": "Abrir la celda al noreste",
  "chat.jump.open_e": "Abrir la celda al este",
  "chat.jump.open_se": "Abrir la celda al sureste",
  "chat.jump.open_s": "Abrir la celda al sur",
  "chat.jump.open_sw": "Abrir la celda al suroeste",
  "chat.jump.open_w": "Abrir la celda al oeste",
  "chat.jump.open_nw": "Abrir la celda al noroeste",
  "chat.jump.open_place": "Abrir {name}",
  "chat.jump.remove_place": "Quitar {name} de los lugares guardados",
  "chat.jump.go": "Ir",
  "chat.jump.how":
    "Para encontrar un geohash: abre un canal de ubicación > toca su nombre > cópialo de ahí.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Arrastra para girar · pellizca para ampliar · toca para centrar",
  "chat.globe.zoom_in": "Acerca para elegir una celda",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Ir a {cell}",
  "chat.globe.larger": "Celda más grande",
  "chat.globe.smaller": "Celda más pequeña",
  "chat.globe.label": "Globo, centrado en {cell}",
  "chat.globe.adjust":
    "Desliza hacia arriba o hacia abajo para cambiar el tamaño de la celda",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "No se pudo llegar a todos los miembros. Inténtalo cuando estén cerca.",
  "chat.group.you_were_added": "Te han añadido a {name}.",
  "chat.timer.you_set_1": "Configuraste los mensajes temporales en 1 día",
  "chat.timer.you_set_7": "Configuraste los mensajes temporales en 7 días",
  "chat.timer.you_set_30": "Configuraste los mensajes temporales en 30 días",
  "chat.timer.you_off": "Desactivaste los mensajes temporales",
  "chat.timer.you_set_local_1":
    "Configuraste los mensajes temporales en 1 día en este teléfono",
  "chat.timer.you_set_local_7":
    "Configuraste los mensajes temporales en 7 días en este teléfono",
  "chat.timer.you_set_local_30":
    "Configuraste los mensajes temporales en 30 días en este teléfono",
  "chat.timer.you_off_local":
    "Desactivaste los mensajes temporales en este teléfono",
  "chat.timer.peer_set_1": "{name} configuró los mensajes temporales en 1 día",
  "chat.timer.peer_set_7": "{name} configuró los mensajes temporales en 7 días",
  "chat.timer.peer_set_30":
    "{name} configuró los mensajes temporales en 30 días",
  "chat.timer.peer_off": "{name} desactivó los mensajes temporales",
  "chat.timer.sheet_shared":
    "Para los mensajes enviados desde ahora, en ambos teléfonos. En el teléfono de quien envía, el tiempo de cada uno cuenta desde el envío, y en el otro, desde la primera lectura. No se pueden evitar las capturas de pantalla.",
  "chat.timer.sheet_pending":
    "Configurado en este teléfono. Le llegará a {name} la próxima vez que se conecten, y luego se aplicará en ambos teléfonos.",
  "chat.timer.sheet_bitchat":
    "Solo en este teléfono. La app de {name} no admite temporizadores compartidos.",
  "chat.timer.sheet_local":
    "Solo en este teléfono por ahora. Si la app de {name} admite temporizadores compartidos, le llegará la próxima vez que se conecten.",
  "chat.group.invited": "Te han invitado a {name}.",
  "chat.group.invited_you": "Te invitó a {name}",
  "chat.group.decline": "Rechazar",
  "chat.group.decline_title": "¿Rechazar la invitación a {name}?",
  "chat.group.decline_body":
    "{name} no está en tus contactos. Bloquea también a esta persona y no recibirás más invitaciones ni mensajes suyos.",
  "chat.group.decline_block": "Rechazar y bloquear",
  "chat.group.you_were_removed":
    "Te han quitado de {name}. Ya no puedes leer ni enviar mensajes aquí.",
  "chat.group.removed_you": "Te quitó de {name}",
  "chat.group.add_failed": "No se pudo añadirlos",
  "chat.group.add_failed_body":
    "No ha cambiado nada. O no se puede contactar con ellos ahora, o el grupo está lleno con 64, o no eres quien lo creó.",
  "chat.group.remove_failed": "No se pudo quitarlos",
  "chat.group.remove_failed_body":
    "No ha cambiado nada. Solo quien creó el grupo puede cambiar quién está en él.",
  "chat.group.leave_creator_body":
    "¿Salir de {name}? Tú creaste este grupo y solo quien lo creó puede añadir o quitar miembros, así que nadie podrá hacerlo cuando salgas. Su historial se borrará de este dispositivo.",
  "chat.group.e2ee":
    "Cifrado de extremo a extremo. Solo los miembros pueden leer los mensajes.",
  "chat.group.cap":
    "Hasta 64 personas, elegidas por ti. No hay enlace de invitación, así que nadie entra por reenvío.",
  "chat.group.reach":
    "Los miembros al alcance de Bluetooth reciben los mensajes directamente. El resto los recibe por internet cuando está activado, o cuando vuelven al alcance.",
  "chat.group.members_label": "Miembros",
  "chat.group.none_in_range":
    "No hay nadie al alcance. Los miembros deben estar cerca cuando creas el grupo.",
  "chat.group.create_title": "Crear un grupo",
  "chat.group.name_placeholder": "Nombre del grupo",
  "chat.group.create": "Crear",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Malla local · solo Bluetooth",
  "chat.scope.mesh_desc":
    "Llega a los dispositivos al alcance del Bluetooth (entre 10 y 100 metros aproximadamente). No requiere internet. Ideal para coordinarse sobre el terreno.",
  "chat.scope.block": "Manzana · ~100 m",
  "chat.scope.block_desc":
    "Cobertura a nivel de manzana. Los mensajes se enlazan por internet para que también participen pares cercanos que estén fuera del alcance del Bluetooth.",
  "chat.scope.neighborhood": "Barrio · ~1 km",
  "chat.scope.neighborhood_desc":
    "Cobertura de barrio. Con ayuda de relés, se llega a pares de toda la zona incluso sin un enlace Bluetooth directo.",
  "chat.scope.city": "Ciudad · ~10 km",
  "chat.scope.city_desc":
    "Canal para toda la ciudad. Usa relés de internet geolocalizados para llegar a pares de toda el área metropolitana.",
  "chat.scope.province": "Provincia o comunidad · ~100 km",
  "chat.scope.province_desc":
    "Cobertura provincial o autonómica. Enlazada por internet para un alcance regional de cientos de kilómetros.",
  "chat.scope.country": "País o región · ~1000 km",
  "chat.scope.country_desc":
    "Cobertura de todo el país. Cualquier usuario de Airhop o bitchat de la región puede unirse y leer los mensajes.",
  "chat.transport.bluetooth": "Solo Bluetooth",
  "chat.transport.both": "Bluetooth + internet",
  "chat.transport.internet": "Solo internet",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Comando /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Manda un abrazo",
  "chat.cmd.slap_hint": "Da un tortazo con una trucha grande",
  "chat.cmd.emote_needs_target": "Di a quién, como /{command} @nombre",
  "chat.status.sending": "Enviando…",
  "chat.status.undo_send": "Deshacer el envío",
  "chat.status.undo": "Deshacer",
  "chat.status.sent": "Enviado",
  "chat.status.received": "Recibido",
  "chat.status.failed": "Fallido",
  "chat.status.canceled": "Cancelado",
  "chat.status.waiting": "Esperando",
  "chat.status.sending_short": "Enviando",
  "chat.status.receiving": "Recibiendo",
  "chat.thread.not_available": "No disponible aquí",
  "chat.thread.relay_no_media":
    "Un nodo repetidor transmite mensajes, pero no abre archivos adjuntos ni mensajes de voz.",
  "chat.thread.private_channel": "Canal privado",
  "chat.thread.location_channel": "Canal de ubicación",
  "chat.thread.public_channel": "Canal público",
  "chat.thread.notices": "Avisos de este canal",
  "chat.thread.invite": "Invitar a alguien a este canal",
  "chat.thread.location_off":
    "Ubicación desactivada · solo llega a quien está cerca",
  "chat.thread.not_in_range": "No está cerca. Entregando por internet.",
  "chat.thread.not_nearby":
    "No está cerca. Lo entregaremos cuando vuelva al alcance o se conecte.",
  "chat.thread.no_keys":
    "Tendrás que estar al alcance del Bluetooth, o escanear su código, para escribirle.",
  "chat.geo.card_received":
    "{name} ha compartido su contacto. Comparte el tuyo para seguir hablando después de que cualquiera de los dos se mueva.",
  "chat.geo.exchange_complete":
    "Contactos intercambiados. Ya pueden localizarse desde cualquier sitio.",
  "chat.geo.keep_person": "Conservar a esta persona",
  "chat.geo.keep_person_desc":
    "Comparte tu contacto para seguir hablando después de que cualquiera de los dos se mueva. Conocerán tu identidad permanente.",
  "chat.geo.card_sent": "Compartido · esperando el suyo",
  "chat.thread.left_cell":
    "Has salido de esta zona, así que no pueden localizarte aquí. Intercambien códigos para seguir hablando desde cualquier sitio.",
  "chat.thread.no_route":
    "Ahora mismo no se puede llegar a esta persona. El mensaje se enviará cuando haya una ruta disponible.",
  "chat.thread.empty": "Todavía no hay mensajes",
  "chat.thread.empty_desc": "Empieza una conversación cifrada.",
  "chat.thread.jump_latest": "Ir al último mensaje",
  "chat.thread.nostr_key": "Clave pública de Nostr",
  "chat.thread.in_range": "Al alcance",
  "chat.voice.not_recorded": "La nota de voz no se grabó",
  "chat.thread.message": "Mensaje",
  "chat.thread.message_placeholder": "Mensaje…",
  "chat.thread.length_full": "El mensaje está lleno",
  "chat.thread.waiting_for": "Esperando a que vuelva {name} · {percent}",
  "chat.transfer.progress": "{done} de {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "quedan {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "par",
  "chat.thread.cancel_transfer": "Cancelar {name}",
  "chat.thread.hide_transfer": "Ocultar progreso",
  "chat.thread.hide_transfer_hint": "El archivo sigue llegando",
  "chat.thread.bridged": "enlazado",
  "chat.thread.invite_body":
    "Únete a mí en {channel} en Airhop — mensajería en malla privada y con prioridad sin conexión.",
  "chat.thread.view_info": "Ver la información de {name}",
  "chat.board.urgent_one": "Aviso urgente de {author} · {content}",
  "chat.board.urgent_one_anon": "Aviso urgente · {content}",
  "chat.thread.say_something": "Di algo en {channel}.",
  "chat.thread.unconfirmed_since": "Sin entregas confirmadas desde el {date}",
  "chat.thread.no_reach": "No hay pares cerca · nadie lo ha recibido todavía",
  "chat.thread.channel_needs_internet":
    "Internet desactivado · este canal solo llega a quien esté al alcance del Bluetooth",
  "chat.thread.cell_needs_internet":
    "Internet desactivado · a esta celda solo se llega por internet",
  "chat.thread.geo_dm_needs_internet":
    "Internet desactivado · esta conversación viaja solo por internet",
  "chat.thread.via_gateway":
    "Internet desactivado · un dispositivo cercano lo está llevando en línea por ti",
  "chat.thread.group_queued":
    "Todavía no hay nadie de este grupo cerca. Les llegará cuando lo estén.",
  "chat.thread.no_group_key":
    "Ya no estás en este grupo, así que esto no se puede enviar",
  "chat.thread.no_reach_offline":
    "Internet desactivado y sin pares cerca · nadie lo ha recibido todavía",
  "chat.thread.mention": "Mencionar a {name}",
  "chat.thread.someone_talking": "{hold}. {name} está hablando.",
  "chat.thread.attach_note":
    "Los videos y archivos solo se envían dentro del alcance de Bluetooth. Las fotos y notas de voz también llegan a contactos por internet mientras estés en línea.",
  "chat.thread.media_securing":
    "Aún se está estableciendo el cifrado con esta persona. Inténtalo dentro de un momento.",
  "chat.thread.media_unsupported":
    "Su app no puede recibir fotos ni notas de voz cifradas, así que esto no se envió.",
  "chat.thread.media_tor":
    "Las fotos y notas de voz no pueden ir por internet mientras Tor está activado.",
  "chat.thread.message_peer": "Escribir a {name}",
  "chat.thread.send": "Enviar el mensaje",
  "chat.thread.group": "Grupo",
  "chat.bridge.nearby_only":
    "Solo cerca: mantén este mensaje fuera del puente de malla",
  "chat.bridge.nearby_label": "Solo cerca · se queda en Bluetooth",
  "chat.bridge.bridging_label":
    "Enlazando con zonas cercanas · toca para solo cerca",
  "chat.screenshot.you_took": "Has hecho una captura de pantalla",
  "chat.screenshot.you_took_private":
    "Has hecho una captura de pantalla · no se avisó a nadie",
  "chat.screenshot.peer_took": "{name} ha hecho una captura de pantalla",
  "chat.screenshot.notified_dm":
    "Se avisó a {name} de que hiciste una captura de esta conversación.",
  "chat.screenshot.notified":
    "Se avisó a todos los de este canal de que hiciste una captura.",
  "chat.screenshot.not_notified":
    "No se avisó a nadie. Este canal es público, así que anunciar una captura dejaría constancia de que estuviste aquí.",
  "chat.thread.error": "Error",
  "chat.thread.go_back": "Volver",
  "chat.bubble.via_bridge": "por el puente de malla",
  "chat.bubble.view_profile": "Ver el perfil de {name}",
  "chat.bubble.forwarded": "Reenviado",
  "chat.bubble.attachment": "adjunto",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Toca dos veces y mantén para ver más opciones",
  "chat.bubble.more_options": "Más opciones",
  "chat.bubble.open_link": "Abrir {link}",
  "chat.bubble.link_confirm_body":
    "Se abre en tu navegador, fuera de Airhop. El sitio puede ver tu dirección IP.",
  "chat.bubble.link_confirm_open": "Abrir",
  "chat.bubble.status_delivered": "Entregado",
  "chat.bubble.status_read": "Leído",
  "chat.bubble.failed_retry": "No se pudo enviar. Toca para reintentar.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Información del mensaje",
  "chat.info.delivered_to": "Entregado a {name}",
  "chat.info.read_by": "Leído por {name}",
  "chat.info.group_reach_desc":
    "Accesibles ahora, no es una confirmación de entrega",
  "chat.info.group_alone": "No hay más miembros",
  "chat.info.today_at": "Hoy a las {time}",
  "chat.info.sending": "Enviando…",
  "chat.info.failed": "No se pudo enviar",
  "chat.info.courier": "Transportado por un amigo",
  "chat.info.sent": "Enviado",
  "chat.info.queued": "Esperando para enviarse",
  "chat.info.waiting": "Esperando…",
  "chat.action.info": "Información del mensaje",
  "chat.action.save_photos": "Guardar en las fotos",
  "chat.action.save_copy": "Guardar una copia",
  "chat.action.forward": "Reenviar",
  "chat.action.select": "Seleccionar",
  "chat.select.cancel": "Cancelar la selección",
  "chat.action.reply": "Responder",
  "chat.action.react": "Reaccionar con {emoji}",
  "chat.reply.replying_to": "Respondiendo a {name}",
  "chat.reply.cancel": "Cancelar la respuesta",
  "chat.reply.a11y": "En respuesta a {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Mostrar el mensaje citado",
  "chat.reaction.chip": "Reacción {emoji}",
  "chat.preview.reaction": "Reaccionó con {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Compartido desde bitchat. Airhop no puede abrirlo.",
  "chat.remote_media.tap_load": "Toca para cargar",
  "chat.remote_media.loading": "Cargando…",
  "chat.remote_media.failed": "No se pudo cargar. Toca para reintentar.",
  "chat.remote_media.internet_off": "Internet desactivado",
  "chat.remote_media.tor_paused": "En pausa mientras Tor está activado",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Cámara",
  "chat.attach.camera_desc": "Haz una foto o un vídeo",
  "chat.attach.camera_desc_photo": "Hacer una foto",
  "chat.attach.video": "Grabar vídeo",
  "chat.attach.video_desc": "Graba un clip corto",
  "chat.attach.library": "Galería de fotos",
  "chat.attach.library_desc": "Elige de tu galería",
  "chat.attach.document": "Documento",
  "chat.attach.document_desc": "Envía cualquier archivo o PDF",
  "chat.attach.voice": "Nota de voz",
  "chat.attach.voice_desc": "Graba y envía una nota de voz",
  "chat.attach.ecash": "Enviar ecash",
  "chat.attach.ecash_desc": "Envía sats de Cashu desde tu cartera",
  "chat.attach.location": "Ubicación",
  "chat.attach.location_desc": "Envía dónde estás ahora mismo",
  "chat.attach.live": "Emitir en directo",
  "chat.attach.live_desc": "Transmite tu cámara a la gente cercana",
  "chat.attach.title": "Adjuntar",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Ubicación compartida",
  "chat.location.received_summary": "Compartió su ubicación",
  "chat.location.title": "Ubicación",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Abrir en Maps",
  "chat.location.no_forward": "Las ubicaciones no se reenvían",
  "chat.location.no_forward_body":
    "Una ubicación se envía a una sola persona. Comparte la tuya si quieres que la tenga alguien más.",
  "chat.location.no_fix": "Permite la ubicación para ver a qué distancia está",
  "chat.location.send_title": "Enviar tu ubicación",
  "chat.location.send_body":
    "{name} verá un solo punto: dónde estás ahora. No se sigue actualizando.",
  "chat.location.send": "Enviar la ubicación",
  "chat.location.finding": "Buscando tu ubicación…",
  "chat.location.no_location": "No se pudo obtener tu ubicación",
  "chat.location.no_location_body":
    "Permite el acceso a la ubicación y comprueba que los servicios de ubicación estén activados; luego inténtalo de nuevo.",
  "chat.location.not_delivered": "No se pudo enviar tu ubicación",
  "chat.location.not_delivered_body":
    "Una ubicación solo vale la pena mientras es actual, así que no se pone en cola para más tarde. Inténtalo cuando se pueda contactar con {name}.",
  "chat.location.direction.n": "al norte",
  "chat.location.direction.ne": "al noreste",
  "chat.location.direction.e": "al este",
  "chat.location.direction.se": "al sureste",
  "chat.location.direction.s": "al sur",
  "chat.location.direction.sw": "al suroeste",
  "chat.location.direction.w": "al oeste",
  "chat.location.direction.nw": "al noroeste",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Llamada enviada",
  "chat.ring.received_summary": "Te llamó",
  "chat.ring.alert.title": "{sender} te está llamando",
  "chat.ring.alert.body": "Revisa tus mensajes",
  "chat.ring.alert.open": "Abrir",
  "chat.ring.alert.snooze": "Posponer 1 hora",
  "chat.ring.sent_snoozed": "Llamada enviada · pospuesta",
  "chat.ring.sent_too_soon": "Llamada enviada · demasiado pronto",
  "chat.ring.sent_not_allowed": "Llamada enviada · no permitida",
  "chat.attach.send_anyway": "Enviar igualmente",
  "chat.attach.bitchat_too_big": "Puede que no llegue",
  "chat.attach.bitchat_too_big_body":
    "{name} usa bitchat, que abandona a medio camino con archivos grandes. Por debajo de unos 350 KiB es fiable. Enviárselo a un contacto de Airhop no tiene ese límite.",
  "chat.attach.bitchat_unopenable": "Quizá no pueda abrirlo",
  "chat.attach.bitchat_unopenable_body":
    "{name} usa bitchat, que muestra fotos y notas de voz pero lista todo lo demás como un archivo que no puede abrir. Llegará, solo que quizá no pueda verlo.",
  "chat.attach.file": "Adjuntar un archivo",
  "chat.attach.unavailable": "Aquí no hay adjuntos disponibles",
  "chat.attach.not_sent": "Adjunto no enviado",
  "chat.attach.empty_file":
    "Ese archivo está vacío, así que no hay nada que enviar.",
  "chat.attach.read_failed":
    "Algo salió mal al leer ese archivo. Prueba con otro.",
  "chat.attach.caption": "Añade un pie…",
  "chat.attach.send": "Enviar el adjunto",
  "chat.attach.generic": "Adjunto",
  "chat.video_prep.preparing": "Preparando vídeo",
  "chat.video_prep.retrying": "Reduciendo más el tamaño",
  "chat.video_prep.waiting": "Esperando para preparar el vídeo",
  "chat.video_prep.cancel": "Dejar de preparar este vídeo",
  "chat.video_prep.too_large":
    "No se pudo reducir este vídeo lo suficiente para enviarlo.",
  "chat.video_prep.unreadable": "No se pudo abrir este vídeo. Prueba con otro.",
  "chat.video_prep.failed":
    "Algo salió mal al preparar ese vídeo. Inténtalo de nuevo.",
  "chat.video_prep.interrupted":
    "Saliste de Airhop antes de que el vídeo estuviera listo. Vuelve a enviarlo.",
  "chat.trim.play": "Reproducir vista previa",
  "chat.trim.pause": "Pausar vista previa",
  "chat.trim.start": "Inicio del clip",
  "chat.trim.end": "Final del clip",
  "chat.media.view_full": "Ver la foto a pantalla completa",
  "chat.media.gone_photo": "La foto no está en este dispositivo",
  "chat.media.gone_video": "El vídeo no está en este dispositivo",
  "chat.media.gone_voice": "La nota de voz no está en este dispositivo",
  "chat.media.gone_file": "El archivo no está en este dispositivo",
  "chat.media.gone_note":
    "Se borró de este teléfono o no se pasó desde el antiguo",
  "chat.media.ask_resend": "Volver a pedirlo",
  "chat.media.resend_draft": "¿Puedes enviarme otra vez {kind}?",
  "chat.media.kind_photo": "esa foto",
  "chat.media.kind_video": "ese vídeo",
  "chat.media.kind_voice": "esa nota de voz",
  "chat.media.kind_file": "ese archivo",
  "chat.media.pause_voice": "Pausar la nota de voz",
  "chat.media.play_voice": "Reproducir la nota de voz",
  "chat.media.pause_video": "Pausar el vídeo",
  "chat.media.play_video": "Reproducir el vídeo",
  "chat.media.voice_back": "Retroceder 5 segundos",
  "chat.media.voice_forward": "Avanzar 5 segundos",
  "chat.media.image": "Imagen",
  "chat.media.tap_load_photo": "Toca para cargar la foto",
  "chat.media.tap_load_voice": "Toca para cargar la nota de voz",
  "chat.media.open_document": "Abrir {name}",
  "chat.media.document": "documento",
  "chat.media.tap_load_video": "Toca para cargar el vídeo",
  "chat.media.video": "Vídeo",
  "chat.media.photo": "Foto",
  "chat.media.close_photo": "Cerrar la foto",
  "chat.media.save_photo": "Guardar la foto en tus fotos",
  "chat.media.share_photo": "Compartir la foto",
  "chat.media.saved_videos": "Guardado en tus vídeos",
  "chat.media.saved_photos": "Guardado en tus fotos",
  "chat.media.not_saved": "No se guardó",
  "chat.media.cant_open": "No se puede abrir el archivo",
  "chat.media.no_app":
    "Este dispositivo no tiene ninguna app para abrir o compartir este archivo.",
  "chat.media.open_failed":
    "No se pudo abrir el archivo. Puede que se haya vaciado de la caché.",
  "media.blocked.nostr_only":
    "Solo conoces a esta persona a través de un relé. Únicamente se puede enviar texto. Las fotos, los archivos y las notas de voz requieren Bluetooth.",
  "media.blocked.private_channel":
    "Un adjunto de difusión va firmado pero no cifrado, así que enviarlo a un canal privado lo dejaría al descubierto mientras el texto de aquí sigue cifrado.",
  "media.blocked.private_group":
    "Un adjunto de difusión va firmado pero no cifrado, así que enviarlo a un grupo privado lo dejaría al descubierto mientras el texto de aquí sigue cifrado.",
  "media.blocked.group_voice":
    "La voz en directo llega a los miembros del grupo al alcance de Bluetooth. Ahora mismo no hay nadie de este grupo al alcance. Una nota de voz a un grupo necesita internet.",
  "media.blocked.group_voice_tor":
    "La voz en directo llega a los miembros del grupo al alcance de Bluetooth. Ahora mismo no hay nadie de este grupo al alcance. Una nota de voz no puede ir por internet mientras Tor está activado.",
  "media.blocked.group_voice_off":
    "Hablar en un grupo usa la voz en directo, que está desactivada. Actívala en Ajustes para llegar a los miembros al alcance de Bluetooth.",
  "media.blocked.location_channel":
    "Un canal de ubicación llega a la gente por internet, y las fotos, los archivos y las notas de voz viajan por Bluetooth, así que nunca llegarían.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Aquí no hay notas de voz disponibles",
  "chat.voice.hold_live": "Mantén pulsado para hablar en directo",
  "chat.voice.hold_record": "Mantén pulsado para grabar una nota de voz",
  "chat.voice.cancel_recording": "Cancelar la grabación",
  "chat.voice.slide_cancel": "Desliza para cancelar",
  "chat.voice.release_cancel": "Suelta para cancelar",
  "chat.voice.a11y_toggle": "Toca dos veces para empezar o dejar de hablar.",
  "chat.voice.limit_reached":
    "Límite de dos minutos alcanzado, suelta para enviar",
  "chat.voice.limit_sent": "Límite de dos minutos alcanzado, nota enviada",
  "chat.voice.stop_send": "Detener la grabación y enviar",
  "chat.video_note.hold": "Mantén pulsado para grabar una nota de vídeo",
  "chat.video_note.a11y_toggle":
    "Toca dos veces para iniciar o detener la grabación.",
  "chat.video_note.not_recorded": "La nota de vídeo no se grabó",
  "chat.video_note.limit_sent": "Se acabó el tiempo, nota de vídeo enviada",
  "chat.video_note.a11y": "Nota de vídeo, toca dos veces para el sonido",
  "chat.video_note.sound_on": "Activar el sonido",
  "chat.video_note.sound_off": "Desactivar el sonido",
  "chat.live_video.preview": "Vídeo en directo",
  "chat.live_video.badge": "En directo",
  "chat.live_video.reconnecting": "Reconectando…",
  "chat.live_video.a11y": "{name} está en directo. Toca dos veces para verlo.",
  "chat.live_video.live_from": "{name} está en directo",
  "chat.live_video.sound": "Sonido",
  "chat.live_video.ended": "Emisión finalizada",
  "chat.live_video.title": "Vídeo en directo",
  "chat.live_video.go_live": "Emitir",
  "chat.live_video.end": "Terminar",
  "chat.live_video.ending": "Terminando…",
  "chat.live_video.end_title": "¿Terminar el vídeo en directo?",
  "chat.live_video.end_body":
    "Al terminar, la grabación se queda en este chat. Al descartarla, se pide a quienes miran que la borren.",
  "chat.live_video.discard": "Descartar",
  "chat.live_video.keep": "Seguir emitiendo",
  "chat.live_video.audience_room":
    "Cualquiera en el alcance de Bluetooth puede verlo.",
  "chat.live_video.audience_dm": "Solo {name} puede verlo.",
  "chat.live_video.nobody": "Ahora mismo no hay nadie en alcance para verlo.",
  "chat.live_video.quality_low": "Baja",
  "chat.live_video.quality_medium": "Media",
  "chat.live_video.quality_high": "Alta",
  "chat.live_video.quality_low_hint":
    "Llega a gente a varios saltos por Bluetooth",
  "chat.live_video.quality_medium_hint":
    "Más nítida, para quien vea por Wi-Fi Aware o la misma Wi-Fi",
  "chat.live_video.quality_high_hint":
    "La más nítida, para quien vea por Wi-Fi Aware o la misma Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Necesita Wi-Fi cerca",
  "chat.live_video.quality_bluetooth_note":
    "Media y Alta necesitan Wi-Fi cerca",
  "chat.live_video.signal_good": "Va al día",
  "chat.live_video.signal_weak": "Se está retrasando",
  "chat.live_video.signal_poor":
    "Demasiado lento para vídeo, solo se envía el sonido",
  "chat.live_video.mic": "Micrófono",
  "chat.live_video.no_sound": "Sin sonido",
  "chat.live_video.flip": "Cambiar de cámara",
  "chat.live_video.camera_lost":
    "La cámara se detuvo, así que la emisión terminó",
  "chat.live_video.failed": "No se pudo emitir en directo",
  "chat.live_video.kept_here":
    "Es demasiado largo para enviarlo como archivo. Quienes lo vieron conservan su propia copia.",
  "chat.voice.lift_lock": "Desliza hacia arriba para grabar sin manos",
  "chat.voice.live_speaking": "{name} está hablando",
  "chat.voice.live_ended": "Finalizado",
  "chat.voice.live_stopped": "La voz en directo terminó",
  "voice.unavailable": "Voz en directo no disponible",
  "voice.recording_stopped": "Grabación detenida",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Acceso a la cámara",
  "chat.perm.camera_purpose": "hacer una foto para enviar",
  "chat.perm.photo_label": "Acceso a las fotos",
  "chat.perm.photo_purpose": "elegir una foto o un vídeo para enviar",
  "chat.perm.photo_save_purpose": "guardar esto en tus fotos",
  "chat.perm.mic_label": "Acceso al micrófono",
  "chat.perm.mic_live_purpose": "hablar con quien esté cerca",
  "chat.perm.mic_note_purpose": "grabar una nota de voz",
  "chat.perm.video_note_purpose": "grabar una nota de vídeo",
  "chat.perm.live_video_purpose": "emitir en directo",
  "chat.perm.recording_stopped": "Grabación detenida",
  "chat.perm.record_failed":
    "No se pudo iniciar la grabación. Revisa los permisos del micrófono.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Reclamado",
  "chat.ecash.reclaimed": "Recuperado",
  "chat.ecash.locked": "Bloqueado para otra persona",
  "chat.ecash.claiming": "Reclamando…",
  "chat.ecash.claim": "Reclamar",
  "chat.ecash.claim_amount": "Reclamar {amount} {unit}",
  "chat.ecash.already_claimed": "Ya reclamado",
  "chat.ecash.already_claimed_body":
    "Todo lo de este token ya está en tu cartera, así que no se ha añadido nada.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc":
    "Entregado a la malla para que haga lo posible por llevarlo",
  "chat.info.queued_desc":
    "Retenido en este teléfono hasta que haya una ruta hasta ellos",
  "chat.info.reclaimed": "Recuperado",
  "chat.info.reclaimed_desc":
    "Devolviste este pago a tu cartera, así que no se entregará",
  "chat.info.about": "Acerca de",
  "chat.info.group_desc":
    "Un grupo privado. Solo sus miembros pueden leerlo, por Bluetooth o por internet.",
  "chat.info.teleported_desc":
    "Un canal de ubicación público para esta celda de geohash. Cualquiera dentro de la celda, con Airhop o con bitchat, lo comparte por internet. Estás teletransportado, no físicamente aquí.",
  "chat.info.custom_desc":
    "Un canal personalizado. Cualquiera que sepa el nombre puede unirse desde cualquier dispositivo con Airhop o bitchat.",
  "chat.info.private_e2ee": "Privado · cifrado de extremo a extremo",
  "chat.info.public_plain": "Público · sin cifrar",
  "chat.info.teleport_privacy":
    "Un lugar al que te has teletransportado. Llega a todos los de esta celda por internet, y a nadie al alcance del Bluetooth.",
  "chat.info.location_off_privacy":
    "La ubicación está desactivada, así que este canal solo llega a los dispositivos cercanos por Bluetooth. Actívala para alcanzar su celda de zona por internet.",
  "chat.info.invite_privacy":
    "Solo pueden leerlo las personas a las que invites con el enlace. Permanece oculto para el resto, incluso para los pares cercanos.",
  "chat.info.public_privacy":
    "Cualquiera que se una puede leer todos los mensajes. Usa un mensaje directo para hablar en privado; los mensajes directos van cifrados de extremo a extremo.",
  "chat.info.remove_member": "Quitar al miembro",
  "chat.info.remove_member_body":
    "¿Quitar a {name} del grupo? La clave del grupo rota para que ya no pueda leer los mensajes nuevos.",
  "chat.info.message_member": "Escribir a {name}",
  "chat.info.remove_member_a11y": "Quitar a {name}",
  "chat.info.no_addable":
    "No hay pares accesibles que añadir. Los miembros deben estar cerca.",
  "chat.info.teleported_tag": "{level}  ·  teletransportado",
  "chat.info.active": "Activo",
  "chat.info.members": "Miembros",
  "chat.info.bookmark": "Guardar este lugar",
  "chat.info.remove_bookmark": "Quitar de los guardados",
  "chat.info.default_notice":
    "No se puede salir de los canales predeterminados. Forman parte del protocolo de malla de Airhop.",
  "chat.info.custom_channel": "Canal personalizado",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Copiar el geohash",
  "chat.info.relays": "Relés",
  "chat.info.show_relays": "Mostrar los relés que transportan este canal",
  "chat.info.relay_custom": "propio",
  "chat.info.relays_none": "Ninguno. Ahora mismo esta celda es solo Bluetooth.",
  "chat.info.search_members": "Buscar miembros",
  "chat.info.search_members_placeholder": "Buscar miembros…",
  "chat.info.teleported": "Teletransportado",
  "chat.info.creator": "Creador",
  "chat.info.no_matches": "Sin coincidencias",
  "chat.info.no_one_here": "Todavía no hay nadie aquí",
  "chat.info.add_members": "Añadir miembros",
  "chat.info.add_selected": "Añadir los miembros seleccionados",
  "chat.info.add": "Añadir",
  "chat.info.leave_group": "Salir del grupo",
  "chat.info.leave_channel": "Salir del canal",
  "chat.info.leave": "Salir",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Hablando desde el {date}",
  "chat.contact.verified_since": "Verificado desde el {date}",
  "chat.contact.anonymous": "Anónimo",
  "chat.contact.anonymous_desc":
    "Un seudónimo de geohash sin una identidad duradera que verificar",
  "chat.contact.verified": "Verificado",
  "chat.contact.verified_desc": "Escaneaste su código QR",
  "chat.contact.verified_desc_compared": "Comparaste códigos con esta persona",
  "chat.contact.not_verified": "Sin verificar",
  "chat.contact.not_verified_desc":
    "Escanea su código, o comparen uno en una llamada, para confirmar que es realmente esta persona",
  "chat.contact.e2ee": "Cifrado de extremo a extremo",
  "chat.contact.e2ee_nostr":
    "Envuelto con NIP-17, así que los relés no pueden leerlo",
  "chat.contact.e2ee_mesh":
    "Noise XX, más Double Ratchet entre dispositivos con Airhop",
  "chat.contact.copy_nostr": "Copiar la clave pública de Nostr",
  "chat.contact.nostr_key": "Clave pública de Nostr",
  "chat.contact.cell_key_note":
    "Esta clave pertenece a la zona donde se conocieron. Cambia si cualquiera de los dos se mueve, y la conversación termina con ella. Intercambien contactos para seguir hablando desde cualquier sitio.",
  "chat.contact.peer_name": "Nombre del par",
  "chat.contact.peer_id": "ID de par",
  "chat.contact.rename": "Renombrar",
  "chat.contact.rename_needs_contact":
    "Puedes renombrar a las personas cuyas claves tengas. Intercambien primero las tarjetas de contacto y esto pasará a ser un nombre que solo ves tú.",
  "chat.contact.rename_needs_keys":
    "Todavía no hay claves de este contacto. Escríbele o escanea su código y podrás darle un nombre que solo verás tú.",
  "chat.contact.renamed_by_you": "Tu nombre para esta persona",
  "chat.contact.copy_peer_id": "Copiar el ID de par",
  "chat.contact.verify": "Verificar el contacto",
  "chat.contact.allow_ring": "Permitir alertas de llamada",
  "chat.contact.allow_ring_desc":
    "Permite que esta persona haga sonar tu teléfono para llamar tu atención, incluso si esta conversación está silenciada. El modo silencio y No molestar siguen aplicándose.",
  "chat.contact.allow_ring_needs_keys":
    "Todavía no hay claves de este contacto. Escríbele o escanea su código para permitir que te llame.",
  "chat.contact.allow_ring_master_off":
    "Nadie puede hacer sonar tu teléfono hasta que actives {setting} en Ajustes.",
  "chat.contact.ring_action": "Llamar",
  "chat.contact.ringing": "Llamando…",
  "chat.contact.ring_hint_nearby":
    "Llamar solo funciona mientras esta persona esté cerca",
  "chat.contact.ring_hint_not_allowed":
    "No tienes permiso para llamar a esta persona",
  "chat.contact.ring_hint_snoozed": "Ha pospuesto las llamadas por ahora",
  "chat.contact.ring_hint_too_soon": "Llamaste a esta persona hace un momento",
  "chat.contact.ring_hint_again_in": "Llamar de nuevo en {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Avisos",
  "chat.notices.post_area": "Publicar un aviso en esta zona",
  "chat.notices.post_mesh": "Publicar un aviso en la malla",
  "chat.notices.mark_urgent": "Marcar como urgente",
  "chat.notices.post": "Publicar el aviso",
  "chat.notices.post_short": "Publicar",
  "chat.notices.delete": "Eliminar el aviso",
  "chat.notices.delete_title": "¿Eliminar este aviso?",
  "chat.notices.delete_body":
    "Se pedirá a todos los que lo tengan que lo quiten. No puedes deshacerlo.",
  "chat.notices.permanent": "Permanente",
  "chat.notices.fades_soon": "desaparece pronto",
  "chat.notices.1_hour": "1 hora",
  "chat.notices.6_hours": "6 horas",
  "chat.notices.24_hours": "24 horas",
  "chat.notices.7_days": "7 días",
  "chat.notices.fading": "desapareciendo",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Malla",
  "chat.notices.urgent_short": "Urgente",
  "chat.notices.permanent_warning":
    "No desaparece nunca. Es público, está ligado a esta zona y no puedes retirarlo.",
  "chat.notices.none":
    "Todavía no hay avisos. Publica uno para que se quede aquí para los demás.",

  // ---- Chats: search results ----
  "chat.search.photos": "Fotos",
  "chat.search.videos": "Vídeos",
  "chat.search.audio": "Audio",
  "chat.search.documents": "Documentos",
  "chat.search.links": "Enlaces",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filtrar por {filter}",
  "chat.search.no_photos": "Aún no hay fotos",
  "chat.search.no_videos": "Aún no hay vídeos",
  "chat.search.no_audio": "Aún no hay audio",
  "chat.search.no_documents": "Aún no hay documentos",
  "chat.search.no_links": "Aún no hay enlaces",
  "chat.search.no_ecash": "Aún no hay ecash",
  "chat.search.no_photos_matching": "No hay fotos que coincidan con «{query}»",
  "chat.search.no_videos_matching": "No hay vídeos que coincidan con «{query}»",
  "chat.search.no_audio_matching": "No hay audio que coincida con «{query}»",
  "chat.search.no_documents_matching":
    "No hay documentos que coincidan con «{query}»",
  "chat.search.no_links_matching": "No hay enlaces que coincidan con «{query}»",
  "chat.search.no_ecash_matching": "No hay ecash que coincida con «{query}»",
  "chat.search.result_a11y": "{chat}, {kind} de {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} que enviaste",
  "chat.search.section_chats": "Chats",
  "chat.search.section_messages": "Mensajes",
  "chat.search.section_notices": "Avisos",
  "chat.search.hint": "Busca mensajes y chats, o elige un filtro arriba.",
  "chat.search.no_results": "Sin resultados para «{query}»",
  "chat.search.open_chat": "Abrir {name}",
  "chat.search.message_a11y": "{chat}, mensaje de {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, tu mensaje: {snippet}",
  "chat.search.notice_a11y": "Aviso en {chat} de {author}: {snippet}",
  "chat.search.urgent": "Urgente ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Marcar todo como leído",
  "chat.notif.clear_list": "Vaciar la lista",
  "chat.notif.title": "Notificaciones",
  "chat.notif.clear_short": "Vaciar",
  "chat.notif.close": "Cerrar las notificaciones",
  "chat.notif.none": "Todavía no hay notificaciones",
  "chat.notif.none_desc":
    "Aquí aparecen los mensajes, las menciones y los avisos de tus canales y chats.",
  "chat.notif.new": "Nuevo",
  "chat.notif.notice_in": "aviso en {channel}",
  "chat.notif.in_room": "en {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Reenviar a…",
  "chat.forward.to": "Reenviar a {name}",
  "chat.forward.cant_send_here": "Aquí no se puede reenviar",
  "chat.forward.cant_send_to": "No se puede reenviar a {name}",
  "chat.forward.too_long_for_dm":
    "Demasiado largo para un mensaje directo. Reenvíalo a un canal o grupo.",
  "chat.forward.too_long_for_public":
    "Demasiado largo para una sala pública, donde se ocultaría como spam. Reenvíalo a un grupo.",
  "chat.forward.channels": "Canales",
  "chat.forward.groups": "Grupos",
  "chat.forward.locations": "Ubicaciones",
  "chat.forward.dms": "Mensajes directos",
  "chat.forward.none": "Todavía no hay otros chats",
  "chat.forward.app_row": "No reenviado",
  "chat.forward.app_row_body":
    "Esta línea es de Airhop, no de una persona, así que no hay nada que reenviar.",
  "chat.forward.has_ecash":
    "Esto contiene ecash, y quien lo reclame primero se queda con el dinero, así que no se reenvía.",
  "chat.forward.public_title": "¿Reenviar a {name}?",
  "chat.forward.public_mesh_body":
    "Cualquiera que esté cerca podrá leerlo allí, y no se podrá retirar.",
  "chat.forward.public_geo_body":
    "Cualquiera en esta zona podrá leerlo allí, también en relés públicos de internet, y no se podrá retirar.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Iniciando la malla…",
  "mesh.banner.no_bluetooth":
    "Sin Bluetooth en este dispositivo · solo internet",
  "mesh.banner.bluetooth_off": "Bluetooth desactivado · malla no disponible",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth desactivado · la malla funciona por Wi-Fi",
  "mesh.banner.permission_needed": "Se necesita permiso de Bluetooth",
  "mesh.banner.blocked": "Bluetooth bloqueado · permítelo en los ajustes",
  "mesh.banner.advertising_unsupported":
    "Este teléfono puede ver a otros pero no ser descubierto",
  "mesh.banner.paused": "Malla en pausa · estás ausente",
  "mesh.banner.location_off":
    "Ubicación desactivada · los canales de ubicación solo llegan a quien está cerca",
  "mesh.banner.battery_saver":
    "Ahorro de batería · se busca con menos frecuencia",
  "mesh.banner.wipe_incomplete":
    "Borrado incompleto · pueden quedar datos, al reabrir se reintenta",
  "mesh.banner.identity_elsewhere":
    "Tu identidad también está en otro teléfono · borra el que no uses",
  "mesh.banner.wifi_off":
    "Wi-Fi desactivado · los archivos grandes se envían más despacio",
  "mesh.banner.clock_skew":
    "El reloj de este teléfono está mal · pon la fecha y la hora en automático",
  "mesh.banner.internet_off": "Internet desactivado · solo Bluetooth",
  "mesh.banner.relaying": "Sin pares cerca · retransmitiendo por Nostr",
  "mesh.banner.tor": "Tor activado · tráfico de internet enrutado",
  "mesh.banner.tor_starting": "Iniciando Tor · conectando",
  "mesh.banner.tor_blocked":
    "Tor no pudo conectarse · la malla sigue funcionando",
  "mesh.banner.gateway":
    "Pasarela de internet activada · retransmitiendo a pares cercanos",
  "mesh.banner.bridge": "Puente de malla activado · chat público enlazado",
  "mesh.banner.background_limits":
    "{brand} puede pausar la malla en segundo plano",
  "mesh.banner.action.turn_on": "Activar",
  "mesh.banner.action.allow": "Permitir",
  "mesh.banner.action.resume": "Reanudar",
  "mesh.banner.action.fix": "Arreglar",
  "mesh.banner.hint.resume": "Vuelve a iniciar la malla",
  "mesh.banner.hint.enable_bluetooth": "Pide a Android que active el Bluetooth",
  "mesh.banner.hint.app_settings":
    "Abre los permisos de Airhop en los ajustes del sistema",
  "mesh.banner.hint.battery_settings":
    "Abre los ajustes de actividad en segundo plano de este teléfono",
  "mesh.banner.hint.tor_settings": "Abre los ajustes de Tor de Airhop",
  "mesh.banner.hint.enable_location":
    "Pide acceso a la ubicación o explica cómo permitirlo en los ajustes",
  "mesh.banner.dismiss": "Descartar: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Oculta este aviso para siempre",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Buscando pares cercanos…",
  "mesh.radar.starting": "Iniciando la malla…",
  "mesh.radar.no_bluetooth": "Este dispositivo no tiene Bluetooth",
  "mesh.radar.bluetooth_off": "Bluetooth desactivado · sin buscar",
  "mesh.radar.permission_needed": "Se necesita permiso de Bluetooth",
  "mesh.radar.blocked": "Bluetooth bloqueado",
  "mesh.radar.hint_rings":
    "Los anillos indican la intensidad de la señal BLE, no la distancia",
  "mesh.radar.hint_checking": "Comprobando el Bluetooth y los permisos",
  "mesh.radar.hint_internet": "Los mensajes siguen viajando por internet",
  "mesh.radar.hint_turn_on": "Activa el Bluetooth para descubrir pares",
  "mesh.radar.hint_allow": "Permite el Bluetooth para descubrir pares",
  "mesh.radar.hint_allow_settings":
    "Permite el Bluetooth en los ajustes para descubrir pares",
  "mesh.radar.signal_strong": "Fuerte",
  "mesh.radar.signal_medium": "Media",
  "mesh.radar.signal_weak": "Débil",
  "mesh.radar.you_center": "Tú, en el centro de la malla",
  "mesh.radar.sonar_hint":
    "Reproduce un barrido de sonar. La búsqueda ya es continua.",
  "mesh.radar.paused": "Malla en pausa · estás ausente",
  "mesh.radar.ring_hint":
    "La posición del anillo refleja la intensidad de la señal, no la distancia",
  "mesh.radar.set_online":
    "Pon tu estado en Conectado en el perfil para descubrir pares",
  "mesh.radar.peer_in_range": "{name}, al alcance",
  "mesh.radar.peer_recent": "{name}, visto hace poco",
  "mesh.radar.relay_in_range": "{name}, nodo repetidor, al alcance",
  "mesh.radar.relay_recent": "{name}, nodo repetidor, visto hace poco",
  "mesh.radar.peer_hint": "Abre las opciones para escribir o pagar a este par",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "No hay pares cerca",
  "mesh.peer.none_desc":
    "Aquí aparecen otros dispositivos con Airhop o bitchat que estén al alcance del Bluetooth.",
  "mesh.peer.id_copied": "ID de par copiado",
  "mesh.peer.copy_id": "Copiar el ID de par",
  "mesh.peer.their_name": "Se hace llamar {name}",
  "mesh.peer.in_range": "Al alcance",
  "mesh.peer.relay": "Nodo repetidor",
  "mesh.peer.relay_body":
    "Una radio que alguien dejó encendida para ampliar la malla. Transporta mensajes que no puede leer. Aquí no hay nadie a quien escribir.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, nodo repetidor",
  "mesh.peer.send_dm": "Enviar un mensaje directo",
  "mesh.peer.message": "Mensaje",
  "mesh.peer.send_sats": "Enviar ecash",
  "mesh.peer.view_peer_online": "Ver el par {name}, conectado",
  "mesh.peer.view_relay_online": "Ver el par {name}, conectado, nodo repetidor",
  "mesh.peer.last_seen_at": "Visto por última vez {ago}",
  "mesh.peer.direct": "Conexión directa",
  "mesh.peer.check_distance": "Comprobar la distancia",
  "mesh.peer.checking": "Comprobando",
  "mesh.peer.no_reply": "Sin respuesta",
  "mesh.peer.no_reply_hint":
    "Puede que se hayan movido o que su app no responda",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Región",
  "mesh.level.province": "Provincia",
  "mesh.level.city": "Ciudad",
  "mesh.level.neighborhood": "Barrio",
  "mesh.level.block": "Manzana",
  "mesh.level.building": "Edificio",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Disponible",
  "wallet.balance.unit_hint": "Alterna entre satoshis y bitcoin",
  "wallet.balance.a11y": "Saldo {value} {unit}",
  "wallet.balance.locked":
    "El almacenamiento de la cartera está bloqueado. Tu ecash se guarda en un archivo cifrado cuya clave vive en el llavero del dispositivo, y no se pudo abrir. Desbloquea el dispositivo y vuelve a abrir Airhop.",
  "wallet.balance.tor_blocked":
    "Tor está activo, así que las peticiones a la casa de moneda están bloqueadas: saldrían por la red abierta y vincularían tu IP con tu ecash. Enviar y recibir por la malla sigue funcionando. Para llegar a las casas de moneda de todos modos, activa {setting} en Ajustes.",
  "wallet.balance.offline":
    "Sin conexión. Aún puedes pagar a gente cercana y enviar tokens.",
  "wallet.balance.internet_off":
    "Internet está desactivado, así que la cartera solo funciona con gente cercana. Activa {setting} en Ajustes para llegar a las casas de moneda.",
  "wallet.balance.unconfirmed_note":
    "{amount} sin confirmar aún con la casa de moneda",
  "wallet.balance.reserved_note": "{amount} reservados para un envío en curso",
  "wallet.balance.other_mint_note":
    "{amount} en una cuenta de otra casa de moneda",
  "wallet.balance.test_mint_note":
    "Incluye dinero de prueba de una casa de moneda de pruebas. No es bitcoin y no se puede cobrar.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Enviar un token de ecash, no disponible sin saldo",
  "wallet.action.scan": "Escanear",
  "wallet.action.scan_a11y": "Escanear un token, una factura o un npub",
  "wallet.choose.paste": "Pegar un token",
  "wallet.choose.paste_desc": "Funciona sin conexión",
  "wallet.choose.scan": "Escanear un código QR",
  "wallet.choose.scan_desc": "Un token de Cashu de cualquier cartera",
  "wallet.choose.topup": "Recargar por Lightning",
  "wallet.choose.topup_desc":
    "Paga una factura desde cualquier cartera de Lightning",
  "wallet.choose.token": "Crear un token",
  "wallet.choose.token_desc":
    "Compártelo o muestra un código QR, incluso sin conexión",
  "wallet.choose.zap": "Enviar un zap a un contacto de Nostr",
  "wallet.choose.zap_desc": "A su npub, por internet",
  "wallet.choose.invoice": "Pagar una factura de Lightning",
  "wallet.choose.invoice_desc": "Retira a cualquier cartera de Lightning",
  "wallet.choose.tor_paused": "En pausa mientras Tor está activado",
  "wallet.choose.offline": "Necesita internet",
  "wallet.choose.internet_off": "Internet desactivado",
  "wallet.choose.needs_mint": "Añade primero una casa de moneda",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "No se pudo construir el token",
  "wallet.send.unverified_note":
    "Parte de este pago es ecash que la casa de moneda aún no ha confirmado.",
  "wallet.send.title": "Enviar ecash",
  "wallet.send.amount_in": "Cantidad en {unit}",
  "wallet.send.body":
    "Construido sin conexión a partir del ecash que ya tienes. Nada sale de tu saldo de forma definitiva hasta que confirmes que el token llegó.",
  "wallet.send.fee_note":
    "{spend} {unit} salen de tu saldo; los {fee} adicionales cubren la comisión de la casa de moneda que, de lo contrario, pagaría el destinatario",
  "wallet.send.qr_too_big":
    "Este token está repartido entre demasiadas monedas para caber en un código QR. Compártelo o cópialo, o actualiza en la casa de moneda para consolidarlo.",
  "wallet.send.bearer_note":
    "Quien tenga esta cadena es el dueño del dinero. Las monedas están reservadas, no gastadas: si nunca llega a nadie, puedes recuperarlas en Actividad.",
  "wallet.send.qr_too_big_short":
    "Este token está repartido entre demasiadas monedas para caber en un código QR. Compártelo o cópialo.",
  "wallet.send.scan_note":
    "Pídele que lo escanee desde su cartera. Se puede recuperar hasta que lo marques como recibido.",
  "wallet.send.mesh_note":
    "El token sale como un mensaje directo cifrado por la malla. No hace falta internet.",
  "wallet.send.no_peers_note":
    "Abre la pestaña Malla para encontrar dispositivos cercanos, o comparte el token de otra forma.",
  "wallet.send.send_to": "Enviar a {name}",
  "wallet.send.memo": "Nota (opcional, viaja con el token)",
  "wallet.send.building": "Construyendo…",
  "wallet.send.build": "Construir el token",
  "wallet.send.inexact_body":
    "Tus monedas no pueden formar exactamente {amount} {unit} sin conexión. El token más pequeño que puedes construir es de {spend} {unit}, y sin conexión no hay cambio: los {extra} {unit} de más van al destinatario.\n\nActualizar en la casa de moneda con conexión dividiría tus monedas en denominaciones que dan la cifra exacta.",
  "wallet.send.send_amount": "Enviar {amount}",
  "wallet.send.sent_to": "{amount} {unit} enviados a {name}",
  "wallet.send.sent_to_body":
    "{route} Se puede recuperar en Actividad hasta que confirmes que lo recibieron, o hasta que la casa de moneda nos diga que el token se canjeó.",
  "wallet.send.copy_token": "Copiar el token",
  "wallet.send.share_token": "Compartir el token",
  "wallet.send.open_in_wallet": "Abrir este token en otra cartera",
  "wallet.send.open_in_wallet_short": "Abrir en una cartera",
  "wallet.send.to_peer": "Enviar el token a un par cercano",
  "wallet.send.to_peer_short": "Enviar a un par",
  "wallet.send.mark_delivered": "Marcar como recibido",
  "wallet.send.they_got_it": "Lo han recibido",
  "wallet.send.keep_pending": "Dejar este envío pendiente",
  "wallet.send.decide_later": "Decidir más tarde",
  "wallet.send.no_peers": "No hay pares al alcance",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Este es tu propio pago",
  "wallet.receive.own_payment_body":
    "Estas monedas siguen reservadas para un envío que no has liquidado, así que no hay nada que reclamar. Usa Recuperar en ese pago para devolverlas directamente a tu saldo.",
  "wallet.receive.already_have": "Ya está en tu cartera",
  "wallet.receive.already_have_body":
    "Todo lo de este token ya está guardado aquí, así que no se ha añadido nada. Los saldos no cambian.",
  "wallet.receive.claiming": "Aún esperando a la casa de moneda",
  "wallet.receive.claiming_body":
    "La casa de moneda aún no ha confirmado un intento anterior de reclamar este token, así que no se ha enviado nada nuevo. La cartera lo resuelve sola. Si la casa de moneda nunca lo recibió, puedes volver a reclamarlo.",
  "wallet.receive.stored_unconfirmed":
    "Guardado de {mint}, pero aún sin confirmar con la casa de moneda ({reason}).",
  "wallet.receive.offline": "sin conexión",
  "wallet.receive.redeemed_here":
    "Canjeado en {mint}. Este ecash ahora es solo tuyo: la copia del remitente ya no funciona.",
  "wallet.receive.memo_quoted": "\n\n«{memo}»",
  "wallet.receive.redeemed_at":
    "Canjeado en {mint}. Ahora es tuyo de forma demostrable: la copia de este token que tiene el remitente ya no funciona.",
  "wallet.receive.pending_unconfirmed":
    "Guardado de {mint}, pero la casa de moneda aún no ha confirmado que esté sin gastar. Su firma es válida, así que el token es auténtico. Se confirma con la casa de moneda automáticamente cuando tengas conexión.",
  "wallet.receive.dleq_ok":
    "La firma de la casa de moneda cuadra, así que el token es auténtico.",
  "wallet.receive.dleq_warning":
    "Hasta que se confirme con conexión, el remitente podría en principio haberlo gastado en otro sitio.",
  "wallet.receive.failed": "No se pudo recibir",
  "wallet.receive.title": "Recibir ecash",
  "wallet.receive.body":
    "Pega un token de Cashu. Con conexión se canjea en la casa de moneda al momento; sin conexión se guarda y se confirma con la casa de moneda automáticamente cuando vuelvas a tener conexión.",
  "wallet.receive.scan": "Escanear un código QR de ecash",
  "wallet.receive.receiving": "Recibiendo…",
  "wallet.receive.paste": "Pegar del portapapeles",
  "wallet.receive.trust_mint_body":
    "Añade {mint} solo si confías en quien la gestiona: una casa de moneda guarda el Bitcoin que respalda tu ecash. Añadirla necesita internet una vez; después, sus tokens se pueden recibir sin conexión.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap recibido de {from}… y canjeado en tu cartera.",
  "wallet.zap.title": "Enviar un zap a una identidad de Nostr",
  "wallet.zap.not_npub": "no es un npub",
  "wallet.zap.bad_key": "clave incorrecta",
  "wallet.zap.invalid_pubkey": "Clave pública no válida",
  "wallet.zap.invalid_pubkey_body":
    "Introduce un npub1… o una clave pública de Nostr en hexadecimal de 64 caracteres.",
  "wallet.zap.sent": "Nutzap enviado",
  "wallet.zap.body":
    "Si publican información de nutzap de NIP-61, el ecash queda bloqueado a su clave para que nadie más pueda gastarlo, y no se puede recuperar. Si no, va como un token recuperable. Se te dirá qué ha ocurrido.",
  "wallet.zap.contact": "Enviar un zap a {name}",
  "wallet.zap.pubkey_placeholder": "npub1… o hex de 64 caracteres",
  "wallet.zap.sending": "Enviando…",
  "wallet.nostr.copied_body":
    "Dale esto a alguien y podrá enviarte zaps desde Airhop o desde cualquier otra cartera de Nostr, sin necesidad de Bluetooth.",
  "wallet.nostr.copy_key":
    "Copia tu clave de Nostr para que puedan enviarte zaps",
  "wallet.nostr.your_key": "Tu clave de Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Casa de moneda añadida",
  "wallet.mint.add_failed": "No se pudo añadir la casa de moneda",
  "wallet.mint.added_named": "{name} añadida",
  "wallet.mint.added_body":
    "{mint} emite {units}. Sus claves están guardadas en este dispositivo, así que sus tokens ya se pueden verificar incluso sin internet.",
  "wallet.mint.remove_plain":
    "¿Quitar {mint} de tu cartera? Sus claves guardadas también se van, así que sus tokens ya no se podrán verificar sin conexión.",
  "wallet.mint.remove_holdings":
    "{mint} guarda:\n{holdings}\nQuitarla borra todo esto de este dispositivo. Retíralo o envíalo primero.",
  "wallet.mint.title": "Casas de moneda",
  "wallet.mint.none_desc":
    "Una casa de moneda emite y canjea tu ecash. Añade una para recargar por Lightning o aceptar sus tokens.",
  "wallet.mint.add": "Añadir una casa de moneda",
  "wallet.mint.add_body":
    "Una casa de moneda guarda el Bitcoin que respalda tu ecash, así que elige una a la que confiarías el saldo que mantengas ahí. La URL se comprueba antes de guardarla. Monta la tuya con Nutshell si prefieres no confiar en nadie.",
  "wallet.mint.consolidate_body":
    "Un token solo puede nombrar una casa de moneda, así que un saldo repartido entre varias no puede pagar una cantidad mayor que la que tenga la más grande. Airhop puede moverlo: cada una de las demás paga una factura de Lightning emitida por la que elijas. Cuesta una pequeña comisión de enrutado y necesita internet.",
  "wallet.mint.add_short": "Añadir",
  "wallet.mint.checking": "Comprobando…",
  "wallet.mint.remove_with_balance": "¿Quitar una casa de moneda con saldo?",
  "wallet.mint.remove": "Quitar la casa de moneda",
  "wallet.mint.delete_anyway": "Eliminar igualmente",
  "wallet.mint.consolidate": "Mover todos los saldos a una casa de moneda",
  "wallet.mint.confirm_with": "Comprobar el saldo con {mint}",
  "wallet.mint.available_amount": "{amount} {unit} disponibles",
  "wallet.mint.move_everything_to": "Mover todo a {mint}",
  "wallet.mint.consolidate_title": "Mover a una sola casa de moneda",
  "wallet.mint.moving": "Moviendo…",
  "wallet.mint.move": "Mover",
  "wallet.mint.moved": "Movido",
  "wallet.mint.moved_body":
    "{amount} {unit} están ahora en {mint}, tras {fees} {unit} en comisiones de enrutado de Lightning.",
  "wallet.mint.nothing_moved": "No se movió nada",
  "wallet.mint.move_pending": "En camino",
  "wallet.mint.deposit_pending":
    "{amount} {unit} salieron de {mint} y van camino de {target}. Llegan en cuanto se reclame la transferencia, y la cartera sigue intentándolo.",
  "wallet.mint.destination": "· destino",
  "wallet.mint.will_move": "· se moverá",
  "wallet.mint.issued_by": "Emitido por",
  "wallet.mint.test_badge": "Prueba",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Recarga de la cartera de Airhop",
  "wallet.ln.invoice_failed": "No se pudo crear la factura",
  "wallet.ln.price_failed": "No se pudo calcular el importe de esta factura",
  "wallet.ln.paid": "Pagado",
  "wallet.ln.deposit_credited":
    "Factura pagada y {amount} {unit} emitidos por {mint}. Este saldo está confirmado: puedes gastarlo sin conexión al momento.",
  "wallet.ln.withdrawn":
    "{amount} {unit} pagados por Lightning. La casa de moneda cobró {fee} {unit} en comisiones de enrutado.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} pagados por Lightning. La casa de moneda cobró {fee} {unit} en comisiones de enrutado y devolvió {change} {unit} de la reserva a tu saldo.",
  "wallet.ln.payment_failed": "El pago ha fallado",
  "wallet.ln.deposit_body":
    "La casa de moneda te da una factura. Págala desde cualquier cartera de Lightning y los sats vuelven como ecash que puedes gastar sin conexión.",
  "wallet.ln.pay_invoice_for":
    "Paga esta factura de {amount} {unit}. La cartera está pendiente del pago y emitirá tu ecash automáticamente.",
  "wallet.ln.expired_body":
    "Esta factura ha caducado. Si ya la pagaste, el saldo se acredita automáticamente.",
  "wallet.ln.waiting_expires": "Esperando el pago · caduca en {countdown}",
  "wallet.ln.withdraw_body":
    "Pega una factura bolt11 y la casa de moneda la paga con tu ecash. Primero se te indica la reserva de enrutado; lo que el enrutado no use vuelve a tu saldo.",
  "wallet.ln.up_to": "hasta {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Pagar {amount} {unit}",
  "wallet.ln.deposit_title": "Recargar por Lightning",
  "wallet.ln.amount_placeholder": "Cantidad en sats",
  "wallet.ln.requesting": "Solicitando…",
  "wallet.ln.get_invoice": "Obtener una factura",
  "wallet.ln.copy_invoice": "Copiar la factura",
  "wallet.ln.open_wallet": "Abrir en una cartera de Lightning",
  "wallet.ln.open_wallet_short": "Abrir en una cartera",
  "wallet.ln.waiting": "Esperando el pago…",
  "wallet.ln.new_invoice": "Crear una factura nueva",
  "wallet.ln.new_invoice_short": "Nueva factura",
  "wallet.ln.withdraw_title": "Retirar a Lightning",
  "wallet.ln.scan_invoice": "Escanear el código QR de una factura de Lightning",
  "wallet.ln.paid_from": "Pagado desde",
  "wallet.ln.invoice": "Factura",
  "wallet.ln.routing_reserve": "Reserva de enrutado",
  "wallet.ln.reserved": "Reservado del saldo",
  "wallet.ln.paying": "Pagando…",
  "wallet.ln.get_quote": "Obtener un presupuesto",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "No se pudo configurar la copia de seguridad",
  "wallet.backup.on": "Copia de seguridad activada",
  "wallet.backup.on_body":
    "Tu saldo ya se puede reconstruir a partir de esas doce palabras.\n\nTodo lo que te haya dado otra persona queda fuera de la frase hasta que actualices en la casa de moneda, y la recuperación necesita tu lista de casas de moneda, así que anótala junto a las palabras.",
  "wallet.backup.no_phrase": "No hay ninguna frase guardada",
  "wallet.backup.no_phrase_body":
    "No se pudo leer la frase de recuperación del llavero del dispositivo. Desbloquéalo e inténtalo de nuevo.",
  "wallet.backup.replace_title": "¿Sustituir tu frase actual?",
  "wallet.backup.replace_body":
    "Ya tienes una frase de recuperación. Restaurar otra la sustituye. Las monedas que cubría la frase antigua siguen siendo gastables en este dispositivo, pero dejan de ser restaurables, así que asegúrate de tener anotadas las palabras antiguas antes de continuar.",
  "wallet.backup.replace": "Sustituir",
  "wallet.backup.replace_unseen_body":
    "Esta cartera ya tiene una frase de recuperación, creada para ti al configurarla, y tus monedas se crearon con ella. Restaurar otra frase la reemplaza para siempre. Las monedas siguen gastables en este dispositivo y pasan a la nueva frase la próxima vez que se actualice cada casa de moneda.",
  "wallet.backup.invalid_phrase": "Esa frase no es válida",
  "wallet.backup.invalid_phrase_body":
    "La frase lleva una suma de verificación incorporada y esta no la pasa. Busca una palabra mal escrita, ausente o cambiada de sitio.",
  "wallet.backup.not_bip39":
    "Estas no son palabras BIP-39: {words}. Revisa la ortografía.",
  "wallet.backup.add_mint_first": "Añade antes una casa de moneda",
  "wallet.backup.add_mint_first_body":
    "La recuperación funciona preguntando a una casa de moneda qué monedas firmó para ti, así que necesita saber a cuál preguntar. Añade las que usabas y luego restaura.",
  "wallet.backup.restore_failed": "La restauración ha fallado",
  "wallet.backup.phrase": "Frase de recuperación",
  "wallet.backup.auth_prompt":
    "Confirma que eres tú para ver tu frase de recuperación",
  "wallet.backup.state_unconfirmed": "Copia activada pero sin confirmar",
  "wallet.backup.state_off": "Copia de seguridad desactivada",
  "wallet.backup.badge_on": "Activada",
  "wallet.backup.badge_unconfirmed": "Sin confirmar",
  "wallet.backup.badge_off": "Desactivada",
  "wallet.backup.view": "Ver la frase de recuperación",
  "wallet.backup.setup": "Configurar una frase de recuperación",
  "wallet.backup.view_short": "Ver la frase",
  "wallet.backup.setup_short": "Configurar",
  "wallet.backup.restore":
    "Restaurar una cartera desde una frase de recuperación",
  "wallet.backup.restore_short": "Restaurar",
  "wallet.backup.setup_title": "Configurar una frase de recuperación",
  "wallet.backup.on_body_short":
    "Tu saldo se puede reconstruir en un dispositivo nuevo con tus doce palabras.",
  "wallet.backup.unconfirmed_body":
    "Nunca confirmaste tener una copia escrita. Ahora mismo las palabras solo existen en este teléfono, que es justo lo que una copia de seguridad debería sobrevivir. Mira la frase y anótala.",
  "wallet.backup.not_covered":
    "{amount} aún no están cubiertos. Las monedas que te han dado llevan los secretos de quien las envió, así que solo entran bajo tu frase una vez intercambiadas. Actualiza una casa de moneda para asegurarlas.",
  "wallet.backup.off_body":
    "Tu ecash solo existe en este teléfono. Si lo pierdes, nadie puede recuperar el dinero, tú incluido. Una frase de recuperación son doce palabras que pueden reconstruir tu saldo en cualquier parte.",
  "wallet.backup.about_to_see":
    "Estás a punto de ver doce palabras. Son el dinero.",
  "wallet.backup.exact_order":
    "Doce palabras, exactamente en este orden. Quien las tenga, tiene tu saldo.",
  "wallet.backup.verify_body":
    "Una frase que nadie ha anotado es peor que no tener frase, porque parece una red de seguridad que no está ahí. Dos palabras para confirmar.",
  "wallet.backup.verify_mismatch": "No coincide. Revisa tu copia escrita.",
  "wallet.backup.restore_body":
    "Introduce las doce palabras. Airhop vuelve a derivar tus monedas y pregunta a cada casa de moneda cuáles firmó, así que el saldo regresa desde los registros que ella guarda.",
  "wallet.backup.warn_secret":
    "Cualquiera que las lea puede llevarse tu saldo. No hagas capturas ni las guardes en este teléfono.",
  "wallet.backup.warn_paper":
    "Escríbelas en papel y guárdalas en un sitio seguro. Airhop no puede volver a mostrártelas si pierdes el teléfono.",
  "wallet.backup.warn_scope":
    "Solo reconstruyen tu ecash. Tu identidad, tus chats y tus contactos no están cubiertos.",
  "wallet.backup.warn_mints":
    "La recuperación tiene que preguntar a una casa de moneda qué monedas firmó, así que anota tu lista de casas de moneda junto a las palabras.",
  "wallet.backup.preparing": "Preparando…",
  "wallet.backup.show_phrase": "Mostrar mi frase",
  "wallet.backup.your_phrase": "Tu frase de recuperación",
  "wallet.backup.write_down": "Anota esto",
  "wallet.backup.copy_phrase":
    "Copiar la frase de recuperación al portapapeles",
  "wallet.backup.copy_clipboard": "Copiar al portapapeles",
  "wallet.backup.written_down": "Ya las he anotado",
  "wallet.backup.check_copy": "Revisa tu copia",
  "wallet.backup.confirm": "Confirmar",
  "wallet.backup.restore_title": "Restaurar desde una frase",
  "wallet.backup.phrase_placeholder": "doce palabras separadas por espacios",
  "wallet.backup.no_mints_yet":
    "Aún no has añadido ninguna casa de moneda. La recuperación tiene que preguntar a una en concreto, así que añade antes las que usabas.",
  "wallet.backup.scanning": "Explorando…",
  "wallet.backup.restore_progress":
    "{mint} · conjunto de claves {step} de {total}",
  "wallet.backup.will_scan":
    "Se explorarán: {mints}. A una casa de moneda que no hayas añadido nunca se le pregunta, así que su saldo queda invisible.",
  "wallet.backup.word_n": "Palabra {position}",
  "wallet.backup.unreachable_mints":
    "No se pudo contactar con: {mints}. El saldo que haya ahí sigue existiendo. Inténtalo de nuevo con mejor conexión.",
  "wallet.backup.nothing_recovered":
    "No se recuperó nada de las casas de moneda exploradas.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "¿Marcar como recibido?",
  "wallet.delivered.body":
    "Esto libera {amount} {unit} de forma definitiva. Si en realidad nunca llegó, no podrás recuperarlo.",
  "wallet.delivered.body_generic":
    "Esto libera la cantidad reservada de forma definitiva. Si en realidad nunca llegó, no podrás recuperarla.",
  "wallet.delivered.cancel": "Todavía no",
  "wallet.delivered.confirm": "Lo han recibido",
  "wallet.reclaim.title": "¿Recuperar este token?",
  "wallet.reclaim.body":
    "Los {amount} {unit} vuelven a tu saldo, y el token que entregaste deja de funcionar en cuanto se pueda contactar con la casa de moneda. Si lo canjean antes, se lo quedan.",
  "wallet.reclaim.keep": "Dejar pendiente",
  "wallet.reclaim.confirm": "Recuperar",
  "wallet.reclaim.claimed_title": "Ya lo canjearon",
  "wallet.reclaim.claimed_body":
    "La casa de moneda indica que este token ya se canjeó, así que los {amount} {unit} les llegaron y no volvió nada a tu saldo.",
  "wallet.copied.token_body":
    "El token está en tu portapapeles. Sigue reservado aquí hasta que lo marques como recibido, así que puedes volver a pegarlo si el primer intento falla.",
  "wallet.copied.refused_token_body":
    "El token está en tu portapapeles. Esta cartera ya no lo cuenta, así que puedes devolvérselo a quien te lo envió.",
  "wallet.copied.phrase_body":
    "Pégala en un gestor de contraseñas y luego vacía el portapapeles. Otras apps pueden leerlo, y en algunas configuraciones se sincroniza con tus demás dispositivos.",
  "wallet.refresh.failed": "La actualización ha fallado",
  "wallet.refresh.partly": "Actualizado en parte",
  "wallet.refresh.done": "Actualizado",
  "wallet.refresh.unreachable":
    "No se pudo contactar con {mints}. Todo lo demás está al día.",
  "wallet.refresh.swapped":
    "{amount} {unit} confirmados e intercambiados por ecash nuevo.",
  "wallet.refresh.secured":
    "{amount} {unit} ya están cubiertos por tu frase de recuperación.",
  "wallet.refresh.refused":
    "La casa de moneda rechazó {amount} {unit}, que se han retirado de tu saldo. El token se conserva en Actividad.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} siguen pendientes de la casa de moneda y se confirmarán más tarde.",
  "wallet.refresh.all_confirmed":
    "Todo lo de aquí ya estaba confirmado con la casa de moneda.",
  "wallet.pending.reserved_desc":
    "Construido y reservado, entrega sin confirmar. Las monedas se mantienen fuera de tu saldo para que no se puedan gastar dos veces.",
  "wallet.pending.locked_desc":
    "Ya está bloqueado a la clave del destinatario, así que solo él puede gastarlo. Simplemente aún no le ha llegado. Comparte el token para terminar.",
  "wallet.pending.show_qr": "Mostrar este token como código QR",
  "wallet.pending.copy_again": "Volver a copiar el token",
  "wallet.pending.share_again": "Volver a compartir el token",
  "wallet.pending.mark_delivered": "Marcar como recibido",
  "wallet.pending.delivered": "Recibido",
  "wallet.pending.reclaim_into": "Recuperar este token en tu saldo",
  "wallet.activity.title": "Actividad",
  "wallet.activity.none": "Todavía nada",
  "wallet.activity.none_hint":
    "¿Nuevo en ecash? Toca {help} arriba para ver cómo funciona.",
  "wallet.activity.show_fewer": "Mostrar menos pagos",
  "wallet.activity.show_less": "Mostrar menos",
  "wallet.activity.received_unconfirmed": "Recibido, sin confirmar",
  "wallet.activity.received": "Recibido",
  "wallet.activity.receive_failed": "Fallo al recibir",
  "wallet.activity.reclaimed": "Recuperado",
  "wallet.activity.send_failed": "Fallo al enviar",
  "wallet.activity.sent": "Enviado",
  "wallet.activity.status_pending": "pendiente",
  "wallet.activity.status_failed": "fallido",
  "wallet.activity.status_reclaimed": "recuperado",
  "wallet.activity.status_expired": "caducado",
  "wallet.activity.ln_deposit": "Recarga por Lightning",
  "wallet.activity.ln_withdrawal": "Retirada por Lightning",
  "wallet.activity.nutzap_received": "Nutzap recibido",
  "wallet.activity.nutzap_claiming": "Nutzap, reclamando",
  "wallet.activity.spent_removed": "Monedas gastadas eliminadas",
  "wallet.activity.refreshed": "Comprobado con la casa de moneda",
  "wallet.activity.refreshing": "Comprobando con la casa de moneda",
  "wallet.activity.copy_refused": "Copiar el token rechazado",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Malla sin conexión",
  "wallet.mesh_offline_body":
    "El servicio de malla no está en marcha, así que no hay a quién entregar el token. Sigue reservado en Actividad.",
  "wallet.xfer.route_mesh":
    "Entregado directamente a su dispositivo por la malla.",
  "wallet.xfer.route_nostr":
    "Estaban fuera del alcance del Bluetooth, así que fue por internet.",
  "wallet.xfer.route_courier":
    "Ahora mismo no hay ruta hasta ellos. Otros dispositivos lo transportarán y lo entregarán cuando alguno les alcance.",
  "wallet.xfer.route_queued":
    "Todavía no se puede contactar con ellos. Está en cola y se enviará en cuanto sea posible.",
  "wallet.xfer.route_too_large_airhop":
    "Demasiado grande para ir por internet o con otros dispositivos que lo transporten. Se enviará por Bluetooth cuando vuelvan a estar al alcance, o comparte el token desde Actividad para pagarles ahora.",
  "wallet.xfer.route_too_large":
    "Demasiado grande para cualquier ruta hasta ellos: un token de este tamaño solo llega por Bluetooth a un teléfono con Airhop. Compártelo desde Actividad para pagarles.",
  "wallet.xfer.mesh_offline_body":
    "El servicio de malla no está en marcha, así que no hay forma de entregar el token. No se ha descontado nada.",
  "wallet.xfer.could_not_send": "No se pudo enviar",
  "wallet.xfer.inexact_body":
    "Tus monedas no pueden formar exactamente {amount} {unit} sin conexión. El token más pequeño que puedes construir es de {spend} {unit}, y los {extra} {unit} de más van a parar a ellos sin forma de recuperarlos.\n\nActualizar en la casa de moneda con conexión divide tus monedas en denominaciones que dan la cifra exacta.",
  "wallet.xfer.send_amount": "Enviar {amount}",
  "wallet.xfer.mesh_offline": "Malla sin conexión",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Bloqueado a su clave y publicado en Nostr. Es suyo estén conectados o no.",
  "wallet.pay.rail_nutzap_dm":
    "Bloqueado a su clave. El relé no lo aceptó, así que les llegó como un mensaje.",
  "wallet.pay.rail_nutzap_undelivered":
    "Bloqueado a su clave, pero todavía no ha podido transportarlo nada. Está en cola y el token está en Actividad.",
  "wallet.pay.final":
    "Los pagos bloqueados no se pueden recuperar: ahora solo su clave puede gastar estas monedas.",
  "wallet.pay.reclaimable":
    "Se puede recuperar desde Actividad hasta que confirmes que llegó.",
  "wallet.pay.why_no_relay":
    "Se envió así porque no había conexión con ningún relé.",
  "wallet.pay.why_no_shared_mint":
    "Se envió así porque no tienes saldo suficiente en ninguna casa de moneda que acepte el destinatario.",
  "wallet.pay.why_no_nutzap_info":
    "Se envió así porque el destinatario no ha publicado información de nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} para {name}",
  "wallet.pay.thread_receipt":
    "Has enviado {amount} {unit}, bloqueados a su clave.",
  "wallet.pay.title": "Enviar ecash",
  "wallet.pay.to": "Para {name}",
  "wallet.pay.amount": "Cantidad en sats",
  "wallet.pay.memo": "Nota (opcional, pública)",
  "wallet.pay.send": "Enviar",
  "wallet.pay.sending": "Enviando…",
  "wallet.pay.action": "Enviar ecash",
  "wallet.pay.confirm_title": "¿Enviar {amount} {unit} a {name}?",
  "wallet.pay.confirm_final":
    "Queda bloqueado a su clave. Una vez enviado, no se puede recuperar.",
  "wallet.pay.confirm_reclaimable":
    "Puedes recuperarlo desde Actividad hasta que el destinatario lo reclame.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Acceso a la cámara",
  "wallet.scan.camera_purpose": "escanear un código QR de ecash",
  "wallet.scan.photo_label": "Acceso a las fotos",
  "wallet.scan.photo_purpose": "leer un QR de ecash desde una imagen",
  "wallet.scan.no_token": "No se encontró ningún token de ecash en esa imagen.",
  "wallet.scan.no_invoice":
    "No se encontró ninguna factura de Lightning en esa imagen.",
  "wallet.scan.unreadable": "No se pudo leer esa imagen.",
  "wallet.scan.camera_failed":
    "No se pudo iniciar la cámara. Cierra otras apps de cámara e inténtalo de nuevo.",
  "wallet.scan.close": "Cerrar el escáner",
  "wallet.scan.on_device":
    "Se lee en este dispositivo; no se envía nada a ninguna parte.",
  "wallet.scan.aim_token": "Apunta a un código QR de ecash.",
  "wallet.scan.aim_invoice": "Apunta al código QR de una factura de Lightning.",
  "wallet.scan.title_token": "Escanear ecash",
  "wallet.scan.title_invoice": "Escanear una factura",
  "wallet.scan.title_any": "Escanear un código QR",
  "wallet.scan.aim_any":
    "Apunta al código QR de un token, una factura o un npub.",
  "wallet.scan.no_any":
    "No se encontró ningún token, factura ni npub en esa imagen.",
  "wallet.scan.not_usable": "Airhop no puede usar este código QR aquí.",
  "wallet.scan.use_camera_a11y": "Escanear con la cámara",
  "wallet.scan.use_camera": "Usar la cámara",
  "wallet.scan.pick_image_a11y": "Leer un código QR de una imagen guardada",
  "wallet.scan.pick_image": "Elegir de las fotos",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "¿Qué es Cashu?",
  "wallet.explain.intro":
    "Cashu es ecash para Bitcoin. Un token es una cadena que vale dinero para quien la tenga, firmada a ciegas por una casa de moneda para que esta no pueda saber quién gastó qué. Sin cuentas ni inicios de sesión. Airhop nunca guarda tu dinero: tus monedas viven en este teléfono y las emiten las casas de moneda que elijas.",
  "wallet.explain.send": "Enviar",
  "wallet.explain.send_desc":
    "Convierte una cantidad en un token que puedes entregar a un par cercano por Bluetooth o compartir como texto. Funciona sin internet. Las monedas siguen reservadas hasta que confirmes que llegó.",
  "wallet.explain.receive": "Recibir",
  "wallet.explain.receive_desc":
    "Pega un token para añadirlo. Con conexión se intercambia en la casa de moneda al momento, lo que lo hace tuyo de forma demostrable. Sin conexión se guarda sin confirmar y se confirma con la casa de moneda automáticamente cuando vuelvas a tener conexión.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Paga a una identidad de Nostr. Si publican información de nutzap de NIP-61, el ecash queda bloqueado a su clave para que solo ellos puedan gastarlo. Si no, recurre a un mensaje directo cifrado. Necesita internet.",
  "wallet.explain.add_mint": "Añadir una casa de moneda",
  "wallet.explain.add_mint_desc":
    "Guarda la casa de moneda que emite y canjea tu ecash, y almacena sus claves públicas para poder verificar sus tokens sin conexión. Elige una a la que confiarías el saldo que mantengas ahí.",
  "wallet.explain.phrase": "Frase de recuperación",
  "wallet.explain.phrase_desc":
    "Tus monedas se derivan de doce palabras que la cartera genera al principio, así que un teléfono nuevo puede reconstruir el saldo preguntando a tus casas de moneda qué monedas firmaron. Hasta que las veas y las anotes, solo existen en este teléfono.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Cartera bloqueada",
  "wallet.err.mint_unreachable": "Casa de moneda inaccesible",
  "wallet.err.tor_blocked": "Bloqueado con Tor activo",
  "wallet.err.insufficient": "Saldo insuficiente",
  "wallet.err.exact_amount": "No se puede enviar esa cantidad exacta",
  "wallet.err.no_mint": "Sin casa de moneda",
  "wallet.err.mint_unsupported": "La casa de moneda no puede hacerlo",
  "wallet.err.mint_refused": "La casa de moneda lo rechazó",
  "wallet.err.unreadable": "Token ilegible",
  "wallet.err.rejected": "Token rechazado",
  "wallet.err.already_spent": "Ya gastado",
  "wallet.err.change_pending": "Pagado, cambio pendiente",
  "wallet.svc.mint_unreachable": "No se pudo contactar con la casa de moneda.",
  "wallet.svc.mint_http_error":
    "La casa de moneda respondió con un error (HTTP {status}).",
  "wallet.svc.tor_ios":
    "En iOS, las peticiones a la casa de moneda no pasan por Tor.",
  "wallet.svc.tor_ios_body":
    "En iOS, Tor solo cubre Nostr, así que esta petición llegaría a la casa de moneda por la red abierta y vincularía tu IP con este ecash. Activa {setting} en Ajustes, o desactiva Tor antes. Enviar y recibir ecash por la malla sigue funcionando.",
  "wallet.svc.internet_off":
    "Internet está desactivado, así que no se puede llegar a la casa de moneda.",
  "wallet.svc.internet_off_body":
    "Activa {setting} en Ajustes. Enviar y recibir ecash con gente cercana sigue funcionando.",
  "wallet.svc.keys_uncached":
    "Las claves de esta casa de moneda no están guardadas en este dispositivo.",
  "wallet.svc.keys_uncached_body":
    "Abre la cartera una vez con conexión para obtenerlas.",
  "wallet.svc.phrase_invalid": "Esa frase de recuperación no es válida.",
  "wallet.svc.phrase_invalid_body":
    "Busca una palabra mal escrita o ausente. La frase lleva una suma de verificación incorporada, así que una sola palabra incorrecta invalida el conjunto.",
  "wallet.svc.phrase_unreadable":
    "No se pudo leer tu frase de recuperación en este teléfono.",
  "wallet.svc.phrase_unreadable_body":
    "No se cambió nada ni se creó una frase nueva. Vuelve a intentarlo cuando el teléfono esté desbloqueado. Mientras tanto, tu ecash sigue funcionando.",
  "wallet.svc.need_mint": "Añade antes al menos una casa de moneda.",
  "wallet.svc.need_mint_body":
    "La recuperación funciona preguntando a una casa de moneda qué monedas firmó para ti, así que necesita saber a cuál preguntar.",
  "wallet.svc.restored": "Restaurado desde la frase de recuperación",
  "wallet.svc.storage_locked":
    "El almacenamiento de la cartera está bloqueado.",
  "wallet.svc.storage_locked_body":
    "Airhop guarda tu ecash en un archivo cifrado cuya clave vive en el llavero del dispositivo. Desbloquéalo y vuelve a abrir la app.",
  "wallet.svc.bad_url": "Esa no es una URL válida.",
  "wallet.svc.needs_https":
    "La URL de una casa de moneda debe empezar por https://.",
  "wallet.svc.refuse_http":
    "Nos negamos a usar una casa de moneda por http sin cifrar.",
  "wallet.svc.refuse_http_body":
    "Cualquiera en el camino de la red podría leer o alterar tu ecash. Usa una casa de moneda con https://.",
  "wallet.svc.mint_not_saved": "No se pudo guardar la casa de moneda.",
  "wallet.svc.unreadable_token": "Ese no es un token de Cashu legible.",
  "wallet.svc.unreadable_token_body":
    "Los tokens empiezan por cashuA o cashuB. Comprueba que no se cortara nada al copiarlo.",
  "wallet.svc.keyset_unknown":
    "Este token usa claves nuevas de su casa de moneda.",
  "wallet.svc.keyset_unknown_body":
    "Ahora no se puede contactar con la casa de moneda para obtenerlas. No se pierde nada: vuelve a recibirlo cuando tengas conexión.",
  "wallet.svc.keyset_rotated": "La casa de moneda acaba de renovar sus claves.",
  "wallet.svc.keyset_rotated_body":
    "Rechazó la solicitud antes de que se moviera nada, así que tu saldo no ha cambiado. Inténtalo de nuevo en un minuto.",
  "wallet.svc.wrong_mint": "Este token no lo firmó la casa de moneda que dice.",
  "wallet.svc.wrong_mint_body":
    "La firma de al menos una moneda no coincide con las claves de la casa de moneda. No se añadió nada.",
  "wallet.svc.unit_mismatch":
    "Las monedas de este token no están en la divisa que indica.",
  "wallet.svc.unit_mismatch_body":
    "Está etiquetado como {label}, pero algunas de sus monedas se emitieron en {actual}. Pide al remitente un token nuevo. No se añadió nada.",
  "wallet.svc.locked_other":
    "Estas monedas están bloqueadas para la cartera de otra persona.",
  "wallet.svc.locked_other_body":
    "Solo la persona para la que se bloquearon puede reclamarlas. No se añadió nada.",
  "wallet.svc.coins_refused":
    "La casa de moneda rechazó estas monedas, así que ya no se cuentan. El token se guarda aquí por si quieres devolverlo.",
  "wallet.svc.coins_unredeemable":
    "Estas monedas no se pueden canjear en esta casa de moneda, así que ya no se cuentan. El token se guarda aquí por si quieres devolverlo.",
  "wallet.svc.reclaim_refused":
    "La casa de moneda no aceptó de vuelta las monedas de este envío, así que ya no se cuentan. Su token se guarda aquí para que lo copies.",
  "wallet.svc.locked_ours_offline": "Este pago está bloqueado para tu cartera.",
  "wallet.svc.locked_ours_offline_body":
    "Reclámalo cuando tengas conexión. Mientras tanto, nadie más puede quedárselo.",
  "wallet.svc.offline_cap":
    "Sin conexión, el ecash sin confirmar se limita a {limit} por casa de moneda.",
  "wallet.svc.offline_unchecked":
    "Este ecash no se puede comprobar sin conexión.",
  "wallet.svc.claim_online_body":
    "Reclama este cuando tengas conexión y la casa de moneda pueda confirmarlo.",
  "wallet.svc.already_spent": "Este ecash ya se ha gastado.",
  "wallet.svc.already_spent_body":
    "Quien envió este token lo canjeó antes, o envió el mismo token a otra persona.",
  "wallet.svc.amount_positive": "Introduce una cantidad mayor que cero.",
  "wallet.svc.coins_raced": "Otro pago acaba de usar esas monedas.",
  "wallet.svc.coins_raced_body":
    "No se ha descontado nada. Inténtalo de nuevo y la cartera elegirá otro conjunto.",
  "wallet.svc.no_ecash": "Todavía no tienes ecash.",
  "wallet.svc.no_ecash_body":
    "Añade una casa de moneda y recarga por Lightning, o recibe un token de alguien.",
  "wallet.svc.split_across_mints":
    "Tu saldo está repartido entre varias casas de moneda.",
  "wallet.svc.mint_says_spent":
    "La casa de moneda informó de que este ecash ya estaba gastado.",
  "wallet.svc.issue_against_invoice":
    "emitir ecash contra una factura de Lightning",
  "wallet.svc.pay_invoice": "pagar una factura de Lightning",
  "wallet.svc.unknown_deposit": "Recarga desconocida.",
  "wallet.svc.invoice_expired_before":
    "La factura caducó antes de que se pagara.",
  "wallet.svc.invoice_expired": "Esa factura ha caducado.",
  "wallet.svc.invoice_unpaid": "La factura todavía no se ha pagado.",
  "wallet.svc.payment_unknown_after":
    "{reason} Estado del pago desconocido; se comprobará de nuevo en la próxima actualización.",
  "wallet.svc.melt_change_pending": "Tu factura se ha pagado.",
  "wallet.svc.melt_change_pending_body":
    "La casa de moneda aún no ha devuelto la comisión de enrutado no utilizada. Se reclama automáticamente en la próxima actualización, y mientras tanto no se pierde nada.",
  "wallet.svc.mint_did_not_pay":
    "La casa de moneda no pagó esta factura. Tu saldo no ha cambiado.",
  "wallet.svc.not_an_invoice": "Esa no es una factura de Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Pega una factura bolt11 que empiece por lnbc.",
  "wallet.svc.insufficient_for_invoice":
    "Saldo insuficiente para esta factura.",
  "wallet.svc.coins_raced_invoice_body":
    "No se ha descontado nada y la factura no se pagó. Inténtalo de nuevo.",
  "wallet.svc.same_mint": "Elige otra casa de moneda de destino.",
  "wallet.svc.same_mint_body":
    "El origen y el destino son la misma casa de moneda, así que no hay nada que mover.",
  "wallet.svc.quote_failed_retried":
    "Presupuesto fallido, consolidación reintentada",
  "wallet.svc.amount_unfit_retried":
    "La cantidad no encajaba, consolidación reintentada",
  "wallet.svc.cannot_size":
    "No se pudo calcular el tamaño de esta transferencia.",
  "wallet.svc.insufficient_at_mint": "Saldo insuficiente en {mint}.",
  "wallet.svc.inexact_title":
    "Tus monedas no pueden formar exactamente {amount} {unit} sin conexión.",
  "wallet.svc.inexact_detail":
    "El token más pequeño que puedes enviar es de {spend} {unit}. Sin conexión no hay cambio, así que los {extra} {unit} de más van al destinatario.",
  "wallet.svc.spend_changed":
    "Este envío ahora costaría {spend} {unit}, más de lo que aceptaste.",
  "wallet.svc.spend_changed_body":
    "Tus monedas cambiaron mientras lo decidías. No se envió nada. Inténtalo de nuevo para ver el nuevo importe.",
  "wallet.svc.no_single_mint":
    "Ninguna casa de moneda tiene por sí sola {amount} {unit}. El ecash de casas distintas no se puede combinar en un solo token: consolida antes en una, o envíalo en cantidades separadas.",
  "wallet.svc.have_tried_send":
    "Tienes {total} {unit} y has intentado enviar {amount}.",
  "wallet.svc.invoice_needs":
    "Esta factura necesita {total} {unit} contando la reserva de enrutado, y tú tienes {balance}.",
  "wallet.svc.nothing_to_move": "{mint} no tiene {unit} que mover.",
  "wallet.svc.consolidate_memo": "Consolidación desde {mint}",
  "wallet.svc.cannot_size_detail":
    "Tras las comisiones de enrutado de Lightning, {from} no puede mover una cantidad útil a {to}. Prueba a mover una cantidad concreta más pequeña.",
  "wallet.svc.mint_cannot": "{mint} no puede {action}.",
  "wallet.svc.no_nut": "La casa de moneda no anuncia NUT-{nut}.",
  "wallet.svc.unknown_mint": "Ese pago nombra una casa de moneda que no usas.",
  "wallet.svc.unknown_mint_body":
    "Añádela tú mismo si confías en ella; no se canjea nada de una casa de moneda que no hayas elegido.",
  "wallet.svc.locked_undelivered":
    "Bloqueado a su clave pero aún sin entregar. Comparte el token de esta transacción para completarlo.",
  "wallet.svc.swap_lost":
    "La casa de moneda nunca completó este intercambio, así que no se emitió nada a cambio.",
  "wallet.svc.mint_lost":
    "La casa de moneda emitió esta recarga, pero no se pudieron reconstruir sus monedas. Restaurar desde tu frase de recuperación las recupera.",
  "wallet.svc.swap_unreadable":
    "Este intercambio se guardó en un formato que esta versión no puede reproducir.",
  "wallet.svc.lock_in_doubt": "Puede que este pago se haya realizado o no.",
  "wallet.svc.lock_in_doubt_body":
    "No se envió nada más. Las monedas quedan retenidas hasta que la casa de moneda confirme el resultado. Si se realizó, el token bloqueado aparece en Actividad para que lo entregues. Si no, las monedas vuelven.",
  "wallet.svc.send_spent_by_swap":
    "Estas monedas se canjearon de vuelta a tu cartera antes de que se reclamara este token, así que ya no se puede reclamar. El valor está en tu saldo.",
  "wallet.svc.payment_in_doubt_body":
    "Las monedas quedan retenidas hasta que la casa de moneda confirme el resultado, que se vuelve a comprobar en la próxima actualización. No pagues esta factura otra vez hasta entonces.",
  "wallet.svc.mint_removed":
    "Quitaste esta casa de moneda, así que esto ya no se sigue.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Verificado por QR",
  "contacts.qr.keys_unverified": "Claves recibidas, sin verificar",
  "contacts.qr.not_verified": "Aún sin verificar",
  "contacts.qr.message": "Mensaje",
  "contacts.qr.add": "Añadir contacto",
  "contacts.qr.scan_title": "Escanear código QR",
  "contacts.qr.aim": "Apunta con la cámara a su código QR",
  "contacts.qr.add_desc": "Llega a alguien que no esté cerca en la malla.",
  "contacts.qr.peer_id_hint":
    "Un ID de par tiene 16 caracteres. Un código de contacto empieza por airhop:.",
  "contacts.qr.or_scan": "o escanea su QR",
  "contacts.qr.trust_note":
    "Solo un QR que escanees con tu cámara verifica su clave. Un código pegado trae sus claves, pero no la prueba de que venga de ellos.",
  "contacts.qr.peer_id": "ID de par o código de contacto",
  "contacts.qr.peer_id_placeholder": "Pega un ID o un código de contacto",
  "contacts.qr.scan_camera_a11y": "Escanear el código QR con la cámara",
  "contacts.qr.scan_camera_desc": "Usa tu cámara",
  "contacts.qr.upload_a11y": "Subir una imagen QR desde la galería",
  "contacts.qr.upload": "Subir desde la galería",
  "contacts.qr.upload_desc": "Elige una imagen QR guardada",
  "contacts.qr.scan_a11y": "Añadir un contacto escaneando un código QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Pega un ID de par de 16 caracteres, un enlace airhop://peer/… o un código de contacto.",
  "contacts.scan.camera_label": "Acceso a la cámara",
  "contacts.scan.camera_purpose": "escanear el código QR de un contacto",
  "contacts.scan.camera_needed":
    "Se necesita acceso a la cámara para escanear. Aún puedes añadirlo por ID de par.",
  "contacts.scan.camera_failed":
    "No se pudo iniciar la cámara. Cierra otras apps de cámara e inténtalo de nuevo.",
  "contacts.scan.photo_label": "Acceso a las fotos",
  "contacts.scan.photo_purpose": "escanear un código QR que hayas guardado",
  "contacts.scan.photo_needed":
    "Se necesita acceso a las fotos para elegir una imagen. Aún puedes añadirlo por ID de par.",
  "contacts.scan.no_qr":
    "No se encontró ningún código QR de Airhop en esa imagen.",
  "contacts.scan.unreadable": "No se pudo leer un código QR en esa imagen.",
  "contacts.scan.bitchat_expired":
    "Ese código de bitchat ha caducado. Pídele que vuelva a abrir su QR.",
  "contacts.scan.tampered":
    "Este código QR no es válido: sus claves no superan la comprobación. Puede que lo hayan manipulado.",
  "contacts.scan.key_conflict":
    "Ya tienes otra clave para esta persona, así que no ha cambiado nada. Escanea su código en persona para sustituirla.",
  "contacts.scan.already_added": "Ya está en tus contactos",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Esperando el acceso a la cámara…",
  "contacts.verify.camera_off": "La cámara está desactivada",
  "contacts.verify.open_settings": "Abrir ajustes",
  "contacts.verify.verified": "Verificado",
  "contacts.verify.different": "Contacto distinto",
  "contacts.verify.scan_again": "Escanear de nuevo",
  "contacts.verify.failed": "No se pudo verificar",
  "contacts.verify.done": "Listo",
  "contacts.verify.title": "Verificar a {name}",
  "contacts.verify.aim": "Apunta con la cámara a su código QR",
  "contacts.verify.camera_off_body":
    "Activa el acceso a la cámara en los ajustes para verificar por QR.",
  "contacts.verify.match_body":
    "La clave de {name} coincide. Puedes confiar en este contacto.",
  "contacts.verify.different_body":
    "Este QR pertenece a otra persona. Pide a {name} que muestre su propio código.",
  "contacts.verify.tampered_body":
    "Este QR parece manipulado: sus claves no superan la comprobación.",
  "contacts.verify.choose_title": "¿Cómo quieres comprobarlo?",
  "contacts.verify.choose_body":
    "Ambos métodos confirman que las claves de este teléfono son realmente de {name}.",
  "contacts.verify.method_scan": "Escanear su código",
  "contacts.verify.method_scan_sub": "Está aquí contigo",
  "contacts.verify.method_compare": "Comparar un código",
  "contacts.verify.method_compare_sub": "Leerlo en voz alta en una llamada",
  "contacts.verify.no_keys":
    "Todavía no hay claves de este contacto. Escríbele o escanea su código cuando se vean.",
  "contacts.verify.compare_title": "Léanse esto en voz alta",
  "contacts.verify.compare_body":
    "Lee tu código a {name} para que lo compruebe en su teléfono. Luego compara el código que te lea con su código aquí. Cada uno marca al otro como verificado en su propio teléfono. bitchat no muestra estas palabras, así que escanea su código.",
  "contacts.verify.your_code": "Tu código",
  "contacts.verify.their_code": "Su código",
  "contacts.verify.codes_match": "Su código coincide",
  "contacts.verify.codes_differ": "Su código no coincide",
  "contacts.verify.codes_differ_body":
    "Puede que las claves de este teléfono no sean de {name}. Escanea su código en persona antes de confiar en este chat.",
  "contacts.verify.compared_body":
    "El código que leyó {name} coincide, así que está verificado en este teléfono. En el suyo, te verifica a ti.",

  // ---- Settings: shared chrome ----
  "settings.back": "Volver",
  "settings.opens_externally": "{label}, se abre fuera de la app",
  "settings.share_peer_id": "Comparte tu ID de par",
  "settings.share_id_short": "Compartir ID",
  "settings.share_app": "Comparte la app de Airhop",
  "settings.share_app_short": "Compartir app",
  "settings.share_app_dialog": "Consigue Airhop",
  "settings.share_app_unsupported": "No se puede compartir esta instalación",
  "settings.share_app_unsupported_body":
    "Esta copia de Airhop está instalada en varias partes y no se puede compartir como un solo archivo. Descarga en su lugar la versión de un solo archivo desde GitHub Releases.",
  "settings.peer_id_sheet.title": "Tu ID de par",
  "settings.peer_id_sheet.copy": "Copiar el ID de par",
  "settings.peer_id_sheet.note":
    "Esto solo funciona cuando ambos están al alcance del Bluetooth. Para que alguien pueda escribirte desde cualquier sitio, comparte tu código QR.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Buscar en los ajustes…",
  "settings.search.a11y": "Buscar en los ajustes",
  "settings.search.close": "Cerrar la búsqueda",
  "settings.search.clear": "Borrar la búsqueda",
  "settings.search.hint":
    "Encuentra cualquier ajuste por su nombre, esté donde esté.",
  "settings.search.no_results": "Ningún ajuste coincide con «{query}»",

  // ---- Settings: hub rows ----
  "settings.section.general": "General",
  "settings.section.general_desc":
    "Funciones opcionales, deshacer el envío, medios, restablecer",
  "settings.section.privacy": "Privacidad y seguridad",
  "settings.section.privacy_desc":
    "Bloqueo de Airhop, notificaciones, pares bloqueados",
  "settings.section.network": "Red y relés",
  "settings.section.network_desc":
    "Respaldo por internet, relés de Nostr, compatibilidad con bitchat",
  "settings.section.permissions": "Permisos",
  "settings.section.permissions_desc":
    "Bluetooth, ubicación, notificaciones, cámara, micrófono",
  "settings.section.storage": "Almacenamiento y datos",
  "settings.section.diagnostics": "Diagnóstico",

  // ---- Settings: group headings ----
  "settings.group.transports": "Transportes",
  "settings.group.internet": "Internet",
  "settings.group.nearby": "Cerca",
  "settings.group.sync": "Sincronización",
  "settings.group.messages": "Mensajes",
  "settings.group.local": "Local",
  "settings.group.media": "Medios",
  "settings.group.reset": "Restablecer",
  "settings.group.always_on": "Siempre activo",
  "settings.group.notifications": "Notificaciones",
  "settings.group.lock": "Bloqueo de la app",
  "settings.group.blocked": "Bloqueados",
  "settings.group.theme": "Tema",
  "settings.group.font": "Fuente",
  "settings.group.language": "Idioma",
  "settings.section.diagnostics_desc":
    "Estado de la conexión y dispositivos cercanos",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Enlaces Bluetooth",
  "settings.diag.ble_links_desc":
    "Dispositivos a los que este teléfono está conectado directamente",
  "settings.diag.lan": "Red local",
  "settings.diag.lan_desc": "Teléfonos en una misma red Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "De teléfono a teléfono sin router",
  "settings.diag.wifi_active": "En marcha",
  "settings.diag.wifi_unsupported": "No compatible con este dispositivo",
  "settings.diag.wifi_permission": "Bloqueado por un permiso",
  "settings.diag.wifi_unavailable": "No disponible ahora mismo",
  "settings.diag.wifi_unpaired": "Nada vinculado",
  "settings.diag.wifi_unknown": "Esperando a la radio",
  "settings.diag.relays": "Relés de Nostr",
  "settings.diag.relays_desc":
    "Se usan para los canales de ubicación y el alcance por internet",
  "settings.diag.connected": "Conectado",
  "settings.diag.disconnected": "Sin conexión",
  "settings.diag.peer_direct": "Enlace directo",
  "settings.diag.peer_relayed": "Oído a través de otro dispositivo",
  "settings.diag.peer_relay_direct": "Nodo repetidor · Enlace directo",
  "settings.diag.peer_relay_relayed":
    "Nodo repetidor · Oído a través de otro dispositivo",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Sin lectura de señal",
  "settings.diag.no_peers": "No hay nadie al alcance",
  "settings.diag.gcs_size": "Tamaño del filtro",
  "settings.diag.gcs_size_desc": "El mayor filtro de sincronización emitido",
  "settings.diag.fpr": "Tasa de falsos positivos",
  "settings.diag.fpr_desc":
    "Con qué frecuencia el filtro afirma tener un paquete que nos falta",
  "settings.diag.footnote":
    "Aquí no se puede cambiar nada. Estos valores son fijos para que Airhop siga siendo compatible con bitchat.",
  "settings.diag.share": "Compartir diagnóstico",
  "settings.diag.share_desc":
    "Estado de transportes y ajustes para un informe de error. Nunca mensajes, nombres ni claves.",
  "settings.diag.share_fallback":
    "No se pudo abrir Compartir. Se copió el informe.",
  "settings.section.storage_desc": "Uso y caché",
  "settings.section.appearance": "Apariencia",
  "settings.section.appearance_desc": "Tema, fuente e idioma",
  "settings.section.help": "Ayuda y comentarios",
  "settings.section.help_desc":
    "Escríbenos, informa de un fallo o lee las preguntas frecuentes",
  "settings.section.support": "Apoyo",
  "settings.section.support_desc": "Ayuda a mantener el desarrollo activo",
  "settings.section.about": "Acerca de",
  "settings.section.about_desc": "Versión, registro de cambios y código fuente",

  // ---- Settings: general ----
  "settings.general.undo": "Deshacer el envío",
  "settings.general.undo_a11y": "Deshacer el envío: {value}",
  "settings.general.quality_a11y": "Poner la calidad de subida en {value}",
  "settings.general.undo_desc":
    "Retiene un momento el mensaje enviado para que puedas retirarlo antes de que salga",
  "settings.general.undo_off_desc": "Enviar al momento, sin poder deshacer",
  "settings.general.undo_2": "2 segundos",
  "settings.general.undo_2_desc": "Una oportunidad rápida de retirarlo",
  "settings.general.undo_10": "10 segundos",
  "settings.general.undo_10_desc": "El margen más largo",
  "settings.general.quality": "Calidad de subida",
  "settings.general.quality_desc":
    "Se aplica a las fotos enviadas desde la cámara o la galería. En cualquier caso, todas las fotos se ajustan a la malla.",
  "settings.general.quality_low": "Baja",
  "settings.general.quality_low_desc": "Fotos más pequeñas, envío más rápido",
  "settings.general.quality_medium": "Media",
  "settings.general.quality_medium_desc":
    "Equilibrio entre detalle y velocidad",
  "settings.general.quality_high": "Alta",
  "settings.general.quality_high_desc": "Conserva el máximo detalle",
  "settings.general.show_media": "Mostrar los medios automáticamente",
  "settings.general.show_media_desc":
    "Las fotos y los vídeos aparecen en el chat, o se quedan tras un toque",
  "settings.general.spam_filter": "Filtro de spam",
  "settings.general.spam_filter_desc":
    "Oculta los mensajes públicos de quienes publican demasiado rápido, se repiten o inundan de enlaces. Los mensajes privados nunca se filtran.",
  "settings.general.reset": "Restablecer los ajustes",
  "settings.general.media_retention": "Conservar los medios durante",
  "settings.general.media_retention_desc":
    "Las fotos, los vídeos, las notas de voz y los archivos se eliminan pasado el tiempo elegido",
  "settings.general.media_retention_sheet":
    "Elige cuánto tiempo permanecen los medios en este dispositivo. Los medios eliminados no se pueden recuperar.",
  "settings.general.retention_7_desc":
    "Lo que menos rastro deja. Es lo mejor si el riesgo es el propio teléfono.",
  "settings.general.retention_14_desc":
    "Un término medio para una o dos semanas sin cobertura.",
  "settings.general.retention_30_desc":
    "Mantiene las conversaciones legibles más tiempo y ocupa más disco.",
  "settings.general.message_retention": "Mensajes temporales",
  "settings.general.message_retention_default":
    "Temporizador predeterminado para chats nuevos",
  "settings.general.message_retention_default_desc":
    "Para mensajes directos nuevos, y para salas, canales y grupos en este teléfono",
  "settings.general.message_retention_default_sheet":
    "Los mensajes directos nuevos empiezan con este temporizador, y cualquiera de los dos puede cambiarlo en el chat. Las salas, los canales y los grupos lo siguen solo en este teléfono, contando desde que llegó cada mensaje. No se pueden evitar las capturas de pantalla, y los pagos que te envíen en un mensaje directo se quedan hasta que los cobres.",
  "settings.general.message_retention_off_desc":
    "Los mensajes se quedan hasta que vacíes el chat o salgas de él",
  "settings.general.message_retention_1_desc":
    "Deja lo mínimo, si el riesgo es el propio teléfono",
  "settings.general.message_retention_7_desc":
    "Una semana para ponerte al día, y luego nada",
  "settings.general.message_retention_30_desc":
    "Mantiene las conversaciones legibles más tiempo",
  "settings.general.message_retention_confirm_title":
    "¿Eliminar los mensajes más antiguos?",
  "settings.general.message_retention_confirm_1":
    "Los mensajes de hace más de 1 día en salas, canales, grupos y chats iniciados desde un canal de ubicación se eliminarán ahora de este teléfono, junto con sus medios. Los demás mensajes directos conservan sus propios temporizadores. No se puede deshacer.",
  "settings.general.message_retention_confirm_7":
    "Los mensajes de hace más de 7 días en salas, canales, grupos y chats iniciados desde un canal de ubicación se eliminarán ahora de este teléfono, junto con sus medios. Los demás mensajes directos conservan sus propios temporizadores. No se puede deshacer.",
  "settings.general.message_retention_confirm_30":
    "Los mensajes de hace más de 30 días en salas, canales, grupos y chats iniciados desde un canal de ubicación se eliminarán ahora de este teléfono, junto con sus medios. Los demás mensajes directos conservan sus propios temporizadores. No se puede deshacer.",
  "settings.general.reset_desc":
    "Devuelve las preferencias a su valor por defecto y deja intactos tu identidad, tus mensajes, tus contactos y tu cartera",
  "settings.general.reset_title": "¿Restablecer los ajustes?",
  "settings.general.reset_body":
    "Las preferencias vuelven a sus valores por defecto, incluidos la apariencia, el idioma, las notificaciones, deshacer el envío y la conectividad (pasarela, puente de malla, relés). El bloqueo de Airhop, el tiempo que se conservan los mensajes y los medios, el interruptor de internet, Tor y sus puentes, y tu estado se quedan como los tengas. Tu identidad, tus mensajes, tus contactos y tu cartera quedan intactos.",
  "settings.general.reset_confirm": "Restablecer",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Secreto hacia delante",
  "settings.security.forward_secrecy_desc":
    "Double Ratchet siempre está activo en los mensajes directos",
  "settings.security.signed_packets": "Paquetes firmados",
  "settings.security.signed_packets_desc":
    "Cada paquete va firmado con Ed25519",
  "settings.security.hide_previews":
    "Ocultar las vistas previas de las notificaciones",
  "settings.security.hide_previews_desc":
    "Mantiene al remitente y el mensaje fuera de la pantalla de bloqueo, que los muestra sin desbloquear",
  "settings.security.ring_alerts": "Alertas de llamada",
  "settings.security.ring_alerts_desc":
    "Interruptor principal de Llamada. Desactivarlo rechaza todas las llamadas de inmediato, sin importar lo que hayas concedido a cada contacto.",
  "settings.security.background_notice": "Notificación en segundo plano",
  "settings.security.background_notice_desc":
    "Silénciala u ocúltala. Los avisos de mensajes siguen activos.",
  "settings.security.no_blocked": "No hay pares bloqueados",
  "settings.security.no_blocked_desc":
    "Los pares bloqueados no pueden escribirte ni aparecen en la pestaña Malla",
  "settings.security.unblock_title": "Desbloquear a este par",
  "settings.security.unblock": "Desbloquear",
  "settings.security.unblock_peer": "Desbloquear a {name}",
  "settings.security.unblock_body":
    "{name} podrá volver a escribirte y reaparecerá en la pestaña Malla cuando esté cerca.",
  "settings.security.app_lock": "Bloquear Airhop",
  "settings.security.app_lock_desc":
    "Pide el bloqueo de pantalla de tu teléfono (Face ID, huella o código) para abrir Airhop. Si alguna vez quitas el bloqueo de pantalla, esto se desactiva solo en lugar de dejarte fuera.",
  "settings.security.app_lock_auth_prompt":
    "Confirma que eres tú para activar el bloqueo de la app",
  "settings.security.app_lock_after": "Bloquear automáticamente",
  "settings.security.app_lock_after_desc":
    "Cuánto tiempo puede estar Airhop en segundo plano antes de volver a pedirlo.",
  "settings.security.lock_immediately": "Inmediatamente",
  "settings.security.lock_after_1m": "Después de 1 minuto",
  "settings.security.lock_after_5m": "Después de 5 minutos",
  "settings.security.lock_after_30m": "Después de 30 minutos",
  "settings.security.app_lock_no_screen_lock":
    "Primero configura un bloqueo de pantalla",
  "settings.security.app_lock_no_screen_lock_body":
    "El bloqueo de la app abre Airhop con el propio bloqueo de pantalla de tu teléfono, y este teléfono no tiene ninguno. Añade un código, un PIN o un patrón en los ajustes del teléfono y luego activa esto.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Respaldo por internet",
  "settings.network.internet_desc":
    "Continúa por los relés de Nostr cuando los pares de la malla quedan fuera de alcance",
  "settings.network.internet_off_title": "¿Desactivar internet?",
  "settings.network.internet_off_body":
    "Airhop funcionará solo por Bluetooth. Dejará de contactar con los relés de Nostr, y Tor, la pasarela de internet y el puente de malla quedarán en pausa hasta que vuelva internet. El chat cercano por Bluetooth sigue funcionando.",
  "settings.network.turn_off": "Desactivar",
  "settings.network.discovery": "Descubrimiento geográfico de relés",
  "settings.network.discovery_desc":
    "Selecciona automáticamente los relés más cercanos a una celda de ubicación entre más de 300 relés distribuidos",
  "settings.network.discovery_needs_relay": "Añade antes un relé propio",
  "settings.network.discovery_needs_relay_body":
    "El descubrimiento automático es lo que dirige Airhop a los relés más cercanos. Desactivarlo solo tiene sentido una vez que has fijado tus propios relés abajo, así que añade al menos uno primero.",
  "settings.network.custom_only_title": "¿Usar solo tus relés?",
  "settings.network.custom_only_body":
    "Los canales de ubicación y el puente de malla dejarán de elegir automáticamente los relés más cercanos y usarán solo los que hayas añadido. Esto puede reducir el alcance, y puede que dejes de coincidir con usuarios de bitchat, que se concentran en los relés más cercanos.",
  "settings.network.custom": "Relés propios",
  "settings.network.custom_desc":
    "Añade tus propios relés para los canales de ubicación y el puente de malla",
  "settings.network.dm_relays": "Relés de mensajes",
  "settings.network.dm_relays_desc":
    "Los mensajes directos y los canales privados usan siempre estos. Los relés propios no los cambian.",
  "settings.network.discovery_back_on": "Descubrimiento geográfico reactivado",
  "settings.network.discovery_back_on_body":
    "Ese era tu último relé propio. Los canales de ubicación necesitan dónde publicar, así que Airhop vuelve a elegir automáticamente los relés más cercanos.",
  "settings.network.add_relay": "Añadir un relé",
  "settings.network.remove_relay": "Quitar {url}",
  "settings.network.add_short": "Añadir",
  "settings.network.relay_duplicate": "Ese relé ya está en tu lista.",
  "settings.network.relay_invalid":
    "Introduce un host de relé válido, por ejemplo relay.example.com. El puerto solo hace falta si el relé no usa el predeterminado. No se admiten direcciones IP ni nombres locales.",
  "settings.network.lan": "Red local",
  "settings.network.lan_desc":
    "Llega a quienes están en la misma red Wi-Fi, incluso entre iPhone y Android. Otros dispositivos de la red pueden ver que usas Airhop.",
  "settings.network.lan_searching": "No hay dispositivos Airhop en esta red",
  "settings.network.lan_active": "Conectado en esta red",
  "settings.network.lan_unavailable": "No estás en una red Wi-Fi",
  "settings.network.lan_permission":
    "El acceso a la red local está desactivado para Airhop",
  "settings.network.lan_unsupported": "No disponible en este dispositivo",
  "settings.network.lan_foreground":
    "Se pausa cuando Airhop está en segundo plano. El Bluetooth sigue funcionando.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Transferencia más rápida de fotos y archivos entre dos teléfonos de la misma plataforma. Bluetooth lo lleva todo de todos modos.",
  "settings.network.wifi_unstable":
    "En pausa. Interrumpía el Wi-Fi de este teléfono una y otra vez. Apágalo y enciéndelo para reintentar.",
  "settings.network.wifi_pair": "Vinculación",
  "settings.network.wifi_paired": "Dispositivos vinculados",
  "settings.network.wifi_pair_find": "Buscar un dispositivo",
  "settings.network.wifi_pair_find_desc":
    "Buscar un iPhone cercano que se esté mostrando. Ambos necesitan iOS 26 o posterior.",
  "settings.network.wifi_pair_show": "Mostrar este iPhone",
  "settings.network.wifi_pair_show_desc":
    "Deja que un iPhone cercano encuentre este. Uno busca y el otro se muestra, al mismo tiempo.",
  "settings.network.wifi_pair_find_action": "Elegir un iPhone cercano",
  "settings.network.wifi_pair_show_action": "Hacer visible este iPhone",
  "settings.network.wifi_pair_unavailable":
    "Wi-Fi Aware no está disponible ahora mismo",
  "settings.network.wifi_pair_forget":
    "Quita una vinculación en la app Configuración",
  "settings.network.bitchat": "Compatibilidad con bitchat",
  "settings.network.bitchat_desc":
    "La misma malla BLE que bitchat, totalmente interoperable. Está siempre activa y no se puede desactivar.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Ejecutar en segundo plano",
  "settings.conn.background_desc":
    "Mantén la malla en marcha cuando Airhop esté cerrado",
  "settings.conn.background_on_title": "¿Mantener la malla en marcha?",
  "settings.conn.background_on_body":
    "Airhop sigue retransmitiendo y recibiendo con la app cerrada, así que los mensajes llegan mientras no estás. Android muestra una notificación permanente mientras lo hace.",
  "settings.conn.background_off_title": "¿Detener la malla al cerrar Airhop?",
  "settings.conn.background_off_body":
    "Los mensajes solo llegarán con Airhop abierto, y este teléfono dejará de retransmitir para quienes estén cerca. La notificación permanente desaparece.",
  "settings.conn.autostart": "Iniciar automáticamente",
  "settings.conn.autostart_desc": "Reinicia la malla al reiniciar tu teléfono",
  "settings.conn.autostart_on_title": "¿Iniciar Airhop tras un reinicio?",
  "settings.conn.autostart_on_body":
    "Airhop se inicia solo y se reincorpora a la malla la próxima vez que tu teléfono se reinicie, sin ninguna notificación hasta que lo haga. Algunos fabricantes bloquean esto a menos que también lo permitas en su propia configuración de batería.",
  "settings.conn.autostart_off_title": "¿Dejar de iniciarse tras un reinicio?",
  "settings.conn.autostart_off_body":
    "Airhop permanece cerrado tras reiniciar tu teléfono, hasta que lo abras tú mismo.",
  "settings.conn.live_voice": "Voz en directo",
  "settings.conn.live_voice_desc":
    "Habla con quien esté cerca como con un walkie-talkie",
  "settings.conn.live_voice_on_title": "¿Activar la voz en directo?",
  "settings.conn.live_voice_on_body":
    "Al mantener pulsado el micrófono, tu voz llega a todos los que estén al alcance del Bluetooth según hablas, y la suya suena en tu teléfono. Al soltarlo, el mismo audio también se envía como nota de voz.",
  "settings.conn.live_voice_off_title": "¿Desactivar la voz en directo?",
  "settings.conn.live_voice_off_body":
    "Mantener pulsado el micrófono grabará una nota de voz. Se envía al soltar, y nadie la oye hasta que la reproduce.",
  "settings.conn.live_video": "Vídeo en directo",
  "settings.conn.live_video_desc":
    "Transmite tu cámara a la gente cercana y mira la suya",
  "settings.conn.live_video_on_title": "¿Activar el vídeo en directo?",
  "settings.conn.live_video_on_body":
    "Podrás emitir con la cámara para quienes estén al alcance del Bluetooth, y sus emisiones aparecerán en tus chats y se grabarán en este teléfono.",
  "settings.conn.live_video_off_title": "¿Desactivar el vídeo en directo?",
  "settings.conn.live_video_off_body":
    "Ya no podrás emitir, y las emisiones de otros no se mostrarán ni se grabarán. Una corta llegará igualmente como un vídeo normal.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Enrutado por Tor",
  "settings.conn.tor_desc":
    "Envía el tráfico de Nostr por Tor para más privacidad",
  "settings.conn.tor_on_title": "¿Enviar el tráfico de Nostr por Tor?",
  "settings.conn.tor_on_body":
    "Los relés dejarán de ver tu dirección IP. Conectarse lleva más tiempo y los mensajes llegan más despacio. El Bluetooth no se ve afectado.",
  "settings.conn.tor_off_title": "¿Desactivar el enrutado por Tor?",
  "settings.conn.tor_off_body":
    "El tráfico de Nostr vuelve por tu conexión normal, así que los relés verán de nuevo tu dirección IP. En ambos casos el Bluetooth no se ve afectado.",
  "settings.conn.tor_unavailable":
    "El enrutado por Tor no está disponible en esta versión.",
  "settings.conn.tor_timeout":
    "Tor aún no se ha conectado. Sigue activo e intentándolo; la pestaña Malla dirá cuándo está enrutando, o si esta red lo está bloqueando.",
  "settings.conn.tor_failed":
    "No se pudo iniciar Tor. Inténtalo de nuevo en un momento.",
  "settings.conn.tor_bad_bridges":
    "Tor no pudo usar estas líneas de puente. Revísalas o elige otra conexión.",
  "settings.conn.tor_port_busy":
    "Otra app está usando el puerto que necesita Tor, a menudo otra app que ejecuta Tor. Ciérrala e inténtalo de nuevo.",
  "settings.tor.status": "Estado de Tor",
  "settings.tor.connection": "Conexión",
  "settings.tor.mode_off": "Directa",
  "settings.tor.mode_off_desc":
    "Se conecta directo a Tor. Lo más rápido, pero quien vigile esta red verá que usas Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Oculta que usas Tor y sigue funcionando donde los puentes están bloqueados. Lo más lento en conectar.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Oculta que usas Tor. Más rápido que Snowflake, pero estos puentes son públicos y algunas redes los bloquean.",
  "settings.tor.mode_custom": "Puentes propios",
  "settings.tor.mode_custom_desc":
    "Usa líneas de puente obfs4 o WebTunnel de bridges.torproject.org. Prueba esto cuando fallen las demás.",
  "settings.tor.custom_placeholder": "Pega una línea de puente por línea",
  "settings.tor.custom_apply_hint": "Toca fuera del cuadro para conectar.",
  "settings.tor.custom_empty": "Añade al menos una línea de puente primero.",
  "settings.tor.recovered":
    "Tor no terminó de iniciarse la última vez, así que el tráfico de internet está en pausa. Inténtalo de nuevo, o desactiva Tor para conectarte sin él.",
  "settings.tor.retry": "Inténtalo de nuevo",
  "settings.conn.mint_clearnet":
    "Permitir el tráfico con la casa de moneda por la red abierta",
  "settings.conn.mint_clearnet_desc":
    "En iOS, Tor solo cubre Nostr. Déjalo desactivado para bloquear las peticiones a la casa de moneda; en cualquier caso, el ecash por la malla sigue funcionando.",
  "settings.conn.gateway": "Pasarela de internet",
  "settings.conn.gateway_desc":
    "Presta tu conexión a un teléfono cercano sin acceso para que pueda llegar a los canales de ubicación",
  "settings.conn.gateway_on_title": "¿Activar la pasarela de internet?",
  "settings.conn.gateway_on_body":
    "Los teléfonos cercanos sin conexión propia enviarán y recibirán mensajes de los canales de ubicación a través de la tuya. Usa tus datos móviles y tu batería. Esos mensajes son publicaciones públicas firmadas por sus autores, así que puedes leer lo que pasa por ahí, pero no cambiarlo.",
  "settings.conn.gateway_off_title": "¿Desactivar la pasarela de internet?",
  "settings.conn.gateway_off_body":
    "Los teléfonos cercanos sin conexión dejarán de llegar a los canales de ubicación a través de la tuya. Tus mensajes no se ven afectados.",
  "settings.conn.bridge": "Puente de malla",
  "settings.conn.bridge_desc":
    "Enlaza el chat público #bluetooth de esta zona con otro grupo Bluetooth fuera de alcance a través de internet",
  "settings.conn.bridge_on_title": "¿Activar el puente de malla?",
  "settings.conn.bridge_on_body":
    "Tus mensajes públicos de #bluetooth se publicarán en tu barrio por internet, para que puedan leerlos personas fuera del alcance del Bluetooth. Tu teléfono también llevará los mensajes enlazados de los teléfonos cercanos usando tus datos. Los mensajes privados nunca cruzan el puente, y «solo cerca» mantiene local cualquier mensaje concreto.",
  "settings.conn.bridge_off_title": "¿Desactivar el puente de malla?",
  "settings.conn.bridge_off_body":
    "Tus mensajes públicos de #bluetooth vuelven a quedarse al alcance del Bluetooth, y tu teléfono deja de llevar mensajes enlazados para otros. Los mensajes que un puente cercano trae por Bluetooth siguen apareciendo aquí.",
  "settings.conn.bridge_needs_location":
    "El puente de malla necesita la ubicación",
  "settings.conn.bridge_needs_location_desc":
    "Encuentra tu barrio a partir de una lectura de ubicación. Concede la ubicación para empezar a enlazar.",
  "settings.conn.grant_location": "Conceder el permiso de ubicación",
  "settings.conn.grant_short": "Conceder",
  "settings.conn.internet_off": "Internet está desactivado",
  "settings.conn.internet_off_desc":
    "Tor, el puente y la pasarela usan internet. Activa el respaldo por internet en Red para usarlos.",
  "settings.conn.turn_on": "Activar",
  "settings.conn.turn_off": "Desactivar",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Encuentra dispositivos cercanos y retransmite mensajes entre ellos. Sin él, la malla no puede funcionar.",
  "settings.permissions.location": "Ubicación",
  "settings.permissions.location_desc":
    "Abre los canales de las zonas cercanas. Sin ella, esos canales quedan cerrados y la malla Bluetooth sigue funcionando con normalidad.",
  "settings.permissions.notifications": "Notificaciones",
  "settings.permissions.notifications_desc":
    "Recibe avisos de mensajes nuevos cuando Airhop no está en pantalla. Sin ellas, solo los verás al abrir Airhop.",
  "settings.permissions.camera": "Cámara",
  "settings.permissions.camera_desc":
    "Escanea códigos QR y haz fotos o vídeos para enviar. Sin ella, aún puedes compartir medios desde la galería.",
  "settings.permissions.photos": "Fotos",
  "settings.permissions.photos_desc":
    "Envía fotos desde la galería y guarda los medios recibidos. Sin ellas, aún puedes hacer y enviar fotos nuevas con la cámara.",
  "settings.permissions.microphone": "Micrófono",
  "settings.permissions.microphone_desc":
    "Graba y envía notas de voz o usa la voz en directo. Sin él, las notas de voz y la voz en directo no funcionarán.",
  "settings.permissions.allow": "Conceder este permiso",
  "settings.permissions.open_settings":
    "Abrir los ajustes del sistema para cambiar este permiso",
  "settings.permissions.system": "Sistema",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Tráfico de la malla",
  "settings.storage.storage_usage": "Uso de almacenamiento",
  "settings.storage.storage_usage_desc": "Mensajes, ecash y adjuntos en caché",
  "settings.storage.session_usage":
    "Esta sesión · {sent} enviados, {received} recibidos",
  "settings.storage.cache": "Caché",
  "settings.storage.cache_desc": "{size} de adjuntos",
  "settings.storage.clear_cache": "Vaciar la caché de adjuntos",
  "settings.storage.clear": "Vaciar",
  "settings.storage.clear_title": "¿Vaciar los medios en caché?",
  "settings.storage.clear_body":
    "Las fotos, los vídeos, las notas de voz y los archivos se eliminan de este dispositivo, tanto los enviados como los recibidos. No se pueden volver a descargar: sus burbujas lo indicarán y puedes pedir al remitente que los reenvíe. Los mensajes y la cartera quedan intactos.",
  "settings.storage.cleared": "Caché vaciada",
  "settings.storage.freed": "Se han liberado {size}.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Poner la apariencia en {value}",
  "settings.font.set_a11y": "Poner la fuente monoespaciada en {value}",
  "settings.font.system": "Sistema",
  "settings.font.system_desc":
    "Usa la fuente monoespaciada predeterminada de tu dispositivo",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Moderna y fácil de leer",
  "settings.language.en": "Inglés",
  "settings.language.am": "Amárico",
  "settings.language.ar": "Árabe",
  "settings.language.bn": "Bengalí",
  "settings.language.my": "Birmano",
  "settings.language.zh_hans": "Chino (simplificado)",
  "settings.language.zh_hant": "Chino (tradicional)",
  "settings.language.nl": "Neerlandés",
  "settings.language.fil": "Filipino",
  "settings.language.fr": "Francés",
  "settings.language.ka": "Georgiano",
  "settings.language.de": "Alemán",
  "settings.language.hi": "Hindi",
  "settings.language.id": "Indonesio",
  "settings.language.it": "Italiano",
  "settings.language.ja": "Japonés",
  "settings.language.ko": "Coreano",
  "settings.language.mg": "Malgache",
  "settings.language.ms": "Malayo",
  "settings.language.ne": "Nepalí",
  "settings.language.fa": "Persa",
  "settings.language.pl": "Polaco",
  "settings.language.pt_br": "Portugués (Brasil)",
  "settings.language.pt_pt": "Portugués (Portugal)",
  "settings.language.pa": "Panyabí",
  "settings.language.ru": "Ruso",
  "settings.language.es": "Español",
  "settings.language.sw": "Suajili",
  "settings.language.sv": "Sueco",
  "settings.language.ta": "Tamil",
  "settings.language.th": "Tailandés",
  "settings.language.tr": "Turco",
  "settings.language.uk": "Ucraniano",
  "settings.language.ur": "Urdu",
  "settings.language.vi": "Vietnamita",
  "settings.language.pseudo": "Seudolocalización",
  "settings.language.soon": "Muy pronto",
  "settings.language.soon_a11y": "{value}, muy pronto",
  "settings.language.set_a11y": "Poner el idioma en {value}",
  "settings.language.pending": "Al abrir de nuevo",
  "settings.language.pending_a11y":
    "{value}, se aplicará la próxima vez que abras Airhop",
  "settings.language.phone": "Idioma del teléfono",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Reabrir ahora",
  "settings.language.rtl_title": "Vuelve a abrir Airhop para terminar",
  "settings.language.rtl_body":
    "Pasar a {value} cambia la dirección de lectura, y Airhop solo puede cambiar de dirección al arrancar. Ciérralo y vuelve a abrirlo para terminar el cambio. No se pierde nada, y hasta entonces tu malla sigue conectada.",
  "settings.theme.light": "Claro",
  "settings.theme.light_desc": "Usar siempre la paleta clara",
  "settings.theme.dark": "Oscuro",
  "settings.theme.dark_desc": "Usar siempre la paleta oscura",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Conectado",
  "settings.status.online_desc": "Visible, anunciándose y buscando",
  "settings.status.away": "Ausente",
  "settings.status.away_desc": "Malla en pausa, sin buscar ni anunciarse",
  "settings.status.invisible": "Invisible",
  "settings.status.invisible_desc":
    "No se anuncia por Bluetooth, pero los teléfonos con los que se enlaza por Bluetooth o Wi-Fi aún te ven",
  "settings.status.title": "Estado",
  "settings.status.set_a11y": "Poner el estado en {value}",
  "settings.status.edit": "Editar el estado",
  "settings.status.desc": "Elige cuánto se te ve en la malla.",
  "settings.transfer.identity": "Identidad y claves",
  "settings.transfer.identity_desc":
    "Tu ID de par, tu nombre de usuario y tus contactos",
  "settings.transfer.chats": "Chats e historial",
  "settings.transfer.chats_desc":
    "Conversaciones, grupos y los canales a los que te has unido",
  "settings.transfer.chats_without": "Tus salas y grupos, sin sus mensajes",
  "settings.transfer.wallet": "Saldo de la cartera",
  "settings.transfer.wallet_desc": "Ecash e historial de transacciones",
  "settings.transfer.title": "Pasar a un teléfono nuevo",
  "settings.transfer.desc":
    "Lleva tu identidad, tus chats y tu cartera a otro dispositivo",
  "settings.transfer.intro":
    "En el teléfono nuevo, abre Airhop y elige Pasar desde otro teléfono. Los dos teléfonos deben estar en la misma red Wi-Fi o en un punto de acceso, no hace falta internet.",
  "settings.transfer.erase_note":
    "En cuanto el teléfono nuevo lo tenga todo, este teléfono se borra. Las fotos y los archivos no se pasan.",
  "settings.transfer.auth_prompt":
    "Confirma que eres tú para pasar tu identidad",
  "settings.transfer.scan_title": "Escanea el código de tu teléfono nuevo",
  "settings.transfer.aim":
    "Apunta con la cámara al código de tu teléfono nuevo",
  "settings.transfer.wrong_code":
    "Ese es un código de contacto. Escanea el código de tu teléfono nuevo.",
  "settings.transfer.camera_off_body":
    "Activa el acceso a la cámara en los ajustes para escanear el código de tu teléfono nuevo.",
  "settings.transfer.confirm_title": "¿Pasar a este teléfono?",
  "settings.transfer.verify_body":
    "Tu teléfono nuevo debería mostrar estas mismas palabras. Todo lo que hay aquí pasa a él y luego este teléfono se borra.",
  "settings.transfer.confirm_cta": "Pasar",
  "settings.transfer.waiting_confirm": "Confirma en tu teléfono nuevo",
  "settings.transfer.connecting": "Conectando con tu teléfono nuevo",
  "settings.transfer.connecting_hint":
    "Si este teléfono pide buscar dispositivos en tu red local, permítelo.",
  "settings.transfer.sending": "Transfiriendo {percent}%",
  "settings.transfer.keep_open":
    "Mantén Airhop abierto en los dos teléfonos hasta que termine.",
  "settings.transfer.finishing": "Terminando en tu teléfono nuevo",
  "settings.transfer.erasing": "Borrando este teléfono",
  "settings.transfer.done_title": "Transferido",
  "settings.transfer.done_body":
    "Tu identidad ya está en tu teléfono nuevo, y este teléfono se ha borrado.",
  "settings.transfer.failed_title": "La transferencia no terminó",
  "settings.transfer.failed_unreachable":
    "No se pudo contactar con tu teléfono nuevo. Pon los dos teléfonos en la misma red Wi-Fi, o activa el punto de acceso en uno y conecta el otro a él.",
  "settings.transfer.failed_permission":
    "Airhop necesita acceso a la red local para contactar con tu teléfono nuevo. Permítelo en los ajustes e inténtalo de nuevo.",
  "settings.transfer.failed_wrong_phone":
    "El teléfono que respondió no es el del código que escaneaste.",
  "settings.transfer.failed_incompatible":
    "Tu teléfono nuevo tiene una versión más antigua de Airhop. Actualízalo e inténtalo de nuevo.",
  "settings.transfer.failed_cancelled":
    "La transferencia se canceló en tu teléfono nuevo.",
  "settings.transfer.failed_storage":
    "Tu teléfono nuevo no pudo guardarlo todo.",
  "settings.transfer.failed_interrupted":
    "Se cortó la conexión antes de enviarlo todo.",
  "settings.transfer.unchanged":
    "No se ha movido nada y este teléfono funciona como antes.",
  "settings.transfer.unconfirmed_title": "¿Terminó la transferencia?",
  "settings.transfer.unconfirmed_body":
    "Este teléfono perdió el contacto con el nuevo antes de que confirmara. Si tu teléfono nuevo muestra tu nombre, borra este teléfono. Si no, sigue usando este e inténtalo de nuevo.",
  "settings.transfer.erase_cta": "Borrar este teléfono",
  "settings.transfer.keep_cta": "Seguir usando este teléfono",
  "settings.qr.permission_label": "Acceso a las fotos",
  "settings.qr.permission_purpose": "guardar tu código QR",
  "settings.qr.saved": "Guardado",
  "settings.qr.saved_body": "Código QR guardado en tu galería de fotos.",
  "settings.qr.save_failed": "No se pudo guardar",
  "settings.qr.save_failed_body":
    "No se pudo guardar el código QR. Inténtalo de nuevo.",
  "settings.qr.share_message": "Añádeme en Airhop",
  "settings.qr.share_body":
    "Añádeme en Airhop — mensajería en malla privada y con prioridad sin conexión.",
  "settings.qr.show_short": "Ver QR",
  "settings.qr.title": "Tu código QR",
  "settings.qr.note":
    "Contiene tus claves públicas, que permiten a otros escribirte desde cualquier sitio. Compártelo solo con gente de confianza. No cambiará a menos que borres tu identidad.",
  "settings.qr.code_label": "Código de contacto",
  "settings.qr.copy_code": "Copiar el código de contacto",
  "settings.qr.share": "Compartir el código QR",
  "settings.qr.share_short": "Compartir QR",
  "settings.qr.download": "Descargar el código QR",
  "settings.qr.download_short": "Descargar QR",
  "settings.qr.show": "Ver el código QR",
  "settings.wipe.trigger": "Activar el borrado de emergencia",
  "settings.wipe.trigger_desc":
    "Toca tres veces para borrar al instante sin confirmar",
  "settings.wipe.title": "Borrado de emergencia",
  "settings.wipe.now": "Borrar ahora",
  "settings.wipe.desc":
    "Destruye al instante todas las claves, los mensajes y el ecash",
  "settings.wipe.body":
    "Esto destruirá al instante todas tus claves, tus mensajes y tu ecash. No se puede deshacer. Las fotos que guardaste en tu galería se quedan allí.",
  "settings.wipe.in_progress": "Borrando",
  "settings.wipe.in_progress_body":
    "Destruyendo tus claves, mensajes y archivos. Tarda unos segundos y termina por su cuenta aunque se cierre la app.",
  "settings.wipe.keys_failed": "No se pudieron destruir las claves",
  "settings.wipe.keys_failed_body":
    "Tus mensajes, contactos y cartera han desaparecido, pero el dispositivo se negó a liberar tus claves. Desbloquéalo y vuelve a abrir Airhop para terminar el borrado.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Escríbenos",
  "settings.help.contact_a11y": "Enviar un correo a {address}",
  "settings.help.bug": "Informar de un fallo",
  "settings.help.bug_desc": "Abre una incidencia en GitHub",
  "settings.help.bug_a11y": "Informar de un fallo en GitHub",
  "settings.help.faq": "Preguntas frecuentes",
  "settings.help.faq_desc": "Respuestas a las dudas más comunes",
  "settings.help.faq_a11y": "Abrir las preguntas frecuentes",
  "settings.help.terms_desc": "Cómo se puede usar Airhop",
  "settings.help.terms_a11y": "Abrir los Términos del servicio",
  "settings.help.privacy_desc": "Lo que no recopilamos",
  "settings.help.privacy_a11y": "Abrir la Política de privacidad",

  // ---- Settings: support ----
  "settings.support.card": "Tarjeta o UPI",
  "settings.support.card_desc": "Banca en línea y monederos, en todo el mundo",
  "settings.support.card_a11y":
    "Apoyar con tarjeta, UPI, banca en línea o monedero",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Mensual o una sola vez, sin comisión de plataforma",
  "settings.support.sponsors_a11y": "Apoyar a través de GitHub Sponsors",
  "settings.support.note":
    "Construyo Airhop en mi tiempo libre. No hay inversores ni anuncios. Si te resulta útil, una aportación ayuda mucho a mantener el desarrollo activo. En cualquier caso, todas las funciones seguirán siendo gratuitas.",

  // ---- Settings: about and version ----
  "settings.about.version": "Versión",
  "settings.about.version_desc": "Versión actual",
  "settings.about.version_a11y": "Ver la versión y buscar actualizaciones",
  "settings.about.release_notes": "Notas de la versión",
  "settings.about.release_notes_desc": "Novedades de la última versión",
  "settings.about.release_notes_a11y":
    "Abrir las notas de la última versión en GitHub",
  "settings.about.source": "Código fuente",
  "settings.about.source_a11y": "Abrir el código fuente en GitHub",
  "settings.about.licenses": "Licencias de código abierto",
  "settings.about.open_repo": "Abrir el repositorio de {name}",
  "settings.about.licenses_desc": "Paquetes de código abierto de terceros",
  "settings.about.licenses_a11y": "Ver las licencias de terceros",
  "settings.version.codename": "Nombre en clave",
  "settings.version.checking": "Comprobando",
  "settings.version.check": "Buscar actualizaciones",
  "settings.version.checking_title": "Buscando actualizaciones",
  "settings.version.up_to_date": "Tienes la última versión.",
  "settings.version.release_notes": "Ver las notas de la versión",
  "settings.version.credit": "Hecho con {heart} por {author}",
  "settings.version.heart_a11y": "amor",
  "settings.version.number": "Versión {version}",
  "settings.version.update_to": "Actualizar a {version}",
  "settings.version.update_to_a11y": "Actualizar a la versión {version}",
  "settings.version.released_under": "Publicado bajo {license}",
  "settings.version.notes_a11y": "Ver las notas de la versión {version}",
  "settings.version.tor_paused":
    "La búsqueda de actualizaciones se pausa con Tor activado para no filtrar tu IP. Consulta la página de versiones en un navegador.",
  "settings.version.internet_off":
    "Las actualizaciones están en pausa mientras internet está desactivado. Activa {setting} en Ajustes.",
  "settings.version.check_failed":
    "No se pudieron buscar actualizaciones. Comprueba tu conexión e inténtalo de nuevo.",
  "settings.version.downloading": "Descargando {percent}%",
  "settings.version.install": "Instalar",
  "settings.version.download_failed":
    "Error en la descarga. Comprueba tu conexión e inténtalo de nuevo.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} ocupa {size} y supera el límite de {cap}.",
  "transfer.failed.malformed":
    "Llegó un adjunto dañado que no se pudo abrir. Pídeles que lo envíen otra vez.",
  "transfer.failed.unsupported_type":
    "Llegó un adjunto en un formato que esta app no puede abrir.",
  "transfer.failed.type_mismatch":
    "Se rechazó un adjunto: su contenido no coincide con el tipo de archivo que declaraba.",
  "transfer.failed.storage":
    "Llegó un adjunto pero no se pudo guardar. Comprueba el espacio libre.",
  "transfer.badge.waiting": "Esperando · {name}",
  "transfer.badge.sending": "Enviando {name}",
  "transfer.badge.receiving": "Recibiendo {name}",
  "transfer.kind.photo": "Foto",
  "transfer.kind.video": "Vídeo",
  "transfer.kind.voice": "Nota de voz",
  "transfer.this.photo": "Esta foto",
  "transfer.this.video": "Este vídeo",
  "transfer.this.voice": "Esta nota de voz",
  "transfer.this.file": "Este archivo",
  "transfer.kind.document": "Documento",
  "transfer.kind.voice_preview": "Nota de voz",
  "transfer.kind.photo_preview": "Foto",
  "transfer.kind.video_preview": "Vídeo",
  "transfer.kind.document_preview": "Documento",

  // ---- System notifications ----
  "notif.channel.messages": "Mensajes",
  "notif.channel.nearby": "Pares cercanos",
  "notif.channel.nearby_desc":
    "Un aviso ocasional cuando la malla encuentra gente al alcance del Bluetooth.",
  "notif.channel.ring": "Llamada",
  "notif.channel.ring_desc":
    "Alertas de contactos a los que has permitido llamarte.",
  "notif.nearby.body":
    "Ahora al alcance del Bluetooth. Toca para abrir la malla.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Alguien",
  "notif.notice_urgent": "Aviso urgente · {content}",
  "notif.notice": "Aviso · {content}",
  "notif.incoming_file": "Archivo entrante",
  "notif.preview.photo": "📷 Foto",
  "notif.preview.voice": "🎤 Nota de voz",
  "notif.preview.video": "🎥 Vídeo",
  "notif.preview.document": "📄 Documento",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Mensaje nuevo",
  "notif.hidden.channel": "Actividad nueva",
  "notif.hidden.mention": "Te han mencionado",
  "notif.mention.title": "{sender} te ha mencionado",
  "notif.ring.hidden": "Llamada",
  "notif.ring.title": "{sender} te está llamando",
  "notif.ring.body": "Revisa tus mensajes",
  "notif.action.reply": "Responder",
  "notif.action.send": "Enviar",
  "notif.action.mark_read": "Marcar como leído",
  "notif.reply.failed_title": "No enviado",
  "notif.reply.failed_body":
    "Tu respuesta a {chat} no se envió. Abre el chat para intentarlo de nuevo.",
  "notif.reply.held_title": "Pendiente de envío",
  "notif.reply.held_body":
    "Tu respuesta a {chat} se enviará cuando Airhop esté en marcha.",
  "notif.reply.cut_title": "Enviado en parte",
  "notif.reply.cut_body":
    "Tu respuesta a {chat} era demasiado larga, así que el final no se envió.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "hace {count} minuto",
    many: "hace {count} minutos",
    other: "hace {count} minutos",
  },
  "format.hours_ago": {
    one: "hace {count} hora",
    many: "hace {count} horas",
    other: "hace {count} horas",
  },
  "format.days_ago": {
    one: "hace {count} día",
    many: "hace {count} días",
    other: "hace {count} días",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Mostrar {count} más",
    many: "Mostrar {count} más",
    other: "Mostrar {count} más",
  },
  "chat.channels.show_more_a11y": {
    one: "Mostrar {count} canal predeterminado más",
    many: "Mostrar {count} canales predeterminados más",
    other: "Mostrar {count} canales predeterminados más",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} sin leer",
    many: "{label}, {count} sin leer",
    other: "{label}, {count} sin leer",
  },
  "a11y.new_count": {
    one: "{label}, {count} nuevo",
    many: "{label}, {count} nuevos",
    other: "{label}, {count} nuevos",
  },
  "chat.a11y.unread": {
    one: "{count} sin leer",
    many: "{count} sin leer",
    other: "{count} sin leer",
  },
  "chat.thread.length_left": {
    one: "queda {count}",
    many: "quedan {count}",
    other: "quedan {count}",
  },
  "settings.general.retention_days": {
    one: "{count} día",
    many: "{count} días",
    other: "{count} días",
  },
  "chat.info.group_reach": {
    one: "{reachable} de {count} miembro accesible",
    many: "{reachable} de {count} miembros accesibles",
    other: "{reachable} de {count} miembros accesibles",
  },
  "chat.group_members": {
    one: "Grupo privado  ·  {count} miembro",
    many: "Grupo privado  ·  {count} miembros",
    other: "Grupo privado  ·  {count} miembros",
  },
  "chat.select.count": {
    one: "{count} seleccionado",
    many: "{count} seleccionados",
    other: "{count} seleccionados",
  },
  "chat.select.forward": {
    one: "Reenviar {count} mensaje",
    many: "Reenviar {count} mensajes",
    other: "Reenviar {count} mensajes",
  },
  "chat.forward.too_many_public": {
    one: "Una sala pública solo muestra {count} mensaje seguido de una misma persona, así que el resto se perdería. Reenvía menos a la vez.",
    many: "Una sala pública solo muestra {count} mensajes seguidos de una misma persona, así que el resto se perdería. Reenvía menos a la vez.",
    other:
      "Una sala pública solo muestra {count} mensajes seguidos de una misma persona, así que el resto se perdería. Reenvía menos a la vez.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} hablando",
    many: "{count} hablando",
    other: "{count} hablando",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "{count} más en espera de envío",
    many: "{count} más en espera de envío",
    other: "{count} más en espera de envío",
  },
  "chat.thread.across_bridge": {
    one: "{count} persona al otro lado del puente",
    many: "{count} personas al otro lado del puente",
    other: "{count} personas al otro lado del puente",
  },
  "chat.thread.go_back_unread": {
    one: "Volver, {count} sin leer",
    many: "Volver, {count} sin leer",
    other: "Volver, {count} sin leer",
  },
  "chat.thread.notices_new": {
    one: "Avisos de este canal, {count} nuevo",
    many: "Avisos de este canal, {count} nuevos",
    other: "Avisos de este canal, {count} nuevos",
  },
  "chat.thread.jump_latest_new": {
    one: "Ir al último mensaje, {count} nuevo",
    many: "Ir al último mensaje, {count} nuevos",
    other: "Ir al último mensaje, {count} nuevos",
  },
  "chat.board.urgent_many": {
    one: "{count} aviso urgente nuevo · abre Avisos",
    many: "{count} avisos urgentes nuevos · abre Avisos",
    other: "{count} avisos urgentes nuevos · abre Avisos",
  },
  "chat.info.add_count": {
    one: "Añadir {count}",
    many: "Añadir {count}",
    other: "Añadir {count}",
  },
  "chat.notices.fades_in_hours": {
    one: "desaparece en {count} hora",
    many: "desaparece en {count} horas",
    other: "desaparece en {count} horas",
  },
  "chat.notices.fades_in_days": {
    one: "desaparece en {count} día",
    many: "desaparece en {count} días",
    other: "desaparece en {count} días",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Hay {count} notificación en esta lista. Vaciarla la quita solo de aquí, y el mensaje sigue sin leer en su conversación. Marcar todo como leído despeja ambas cosas.",
    many: "Hay {count} notificaciones en esta lista. Vaciarla las quita solo de aquí, y los mensajes siguen sin leer en sus conversaciones. Marcar todo como leído despeja ambas cosas.",
    other:
      "Hay {count} notificaciones en esta lista. Vaciarla las quita solo de aquí, y los mensajes siguen sin leer en sus conversaciones. Marcar todo como leído despeja ambas cosas.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Vaciar {count} notificación",
    many: "Vaciar las {count} notificaciones",
    other: "Vaciar las {count} notificaciones",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} par al alcance",
    many: "{count} pares al alcance",
    other: "{count} pares al alcance",
  },
  "mesh.peer.hops_away": {
    one: "a {count} salto",
    many: "a {count} saltos",
    other: "a {count} saltos",
  },
  "chat.presence.active": {
    one: "{count} activo",
    many: "{count} activos",
    other: "{count} activos",
  },
  "chat.presence.nearby": {
    one: "{count} cerca",
    many: "{count} cerca",
    other: "{count} cerca",
  },
  "chat.presence.members": {
    one: "{count} miembro",
    many: "{count} miembros",
    other: "{count} miembros",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Puente de malla activado · {count} persona al otro lado del puente",
    many: "Puente de malla activado · {count} personas al otro lado del puente",
    other:
      "Puente de malla activado · {count} personas al otro lado del puente",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Saldo repartido entre {count} casa de moneda. Muévelo a una.",
    many: "Saldo repartido entre {count} casas de moneda. Muévelo a una.",
    other: "Saldo repartido entre {count} casas de moneda. Muévelo a una.",
  },
  "wallet.mint.remove_pending": {
    one: "{count} pago en {mint} aún no se ha liquidado. Quitar la casa de moneda lo abandona, junto con todo lo que todavía podría devolver.",
    many: "{count} pagos en {mint} aún no se han liquidado. Quitar la casa de moneda los abandona, junto con todo lo que todavía podrían devolver.",
    other:
      "{count} pagos en {mint} aún no se han liquidado. Quitar la casa de moneda los abandona, junto con todo lo que todavía podrían devolver.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} recarga esperando el pago. Se comprueba de nuevo cada vez que se abre la app.",
    many: "{count} recargas esperando el pago. Se comprueban de nuevo cada vez que se abre la app.",
    other:
      "{count} recargas esperando el pago. Se comprueban de nuevo cada vez que se abre la app.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "Se recuperó {count} moneda sin gastar de {mints}.",
    many: "Se recuperaron {count} monedas sin gastar de {mints}.",
    other: "Se recuperaron {count} monedas sin gastar de {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} moneda encontrada ya está en esta cartera, así que no se ha vuelto a contar.",
    many: "{count} monedas encontradas ya están en esta cartera, así que no se han vuelto a contar.",
    other:
      "{count} monedas encontradas ya están en esta cartera, así que no se han vuelto a contar.",
  },
  "wallet.backup.already_spent": {
    one: "Se encontró {count} moneda, pero ya estaba gastada, así que no se acreditó nada. Es normal: todas las monedas que has gastado siguen apareciendo en los registros que guarda la casa de moneda.",
    many: "Se encontraron {count} monedas, pero ya estaban gastadas, así que no se acreditó nada. Es normal: todas las monedas que has gastado siguen apareciendo en los registros que guarda la casa de moneda.",
    other:
      "Se encontraron {count} monedas, pero ya estaban gastadas, así que no se acreditó nada. Es normal: todas las monedas que has gastado siguen apareciendo en los registros que guarda la casa de moneda.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Mostrar {count} más",
    many: "Mostrar {count} más",
    other: "Mostrar {count} más",
  },
  "wallet.activity.show_more_a11y": {
    one: "Mostrar {count} pago más",
    many: "Mostrar {count} pagos más",
    other: "Mostrar {count} pagos más",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} sin confirmar",
    many: "{count} sin confirmar",
    other: "{count} sin confirmar",
  },
  "wallet.send.stale_fee_note": {
    one: "Las comisiones se comprobaron por última vez hace {count} día. Si esta casa de moneda ha subido la suya desde entonces, el envío puede costar un poco más.",
    many: "Las comisiones se comprobaron por última vez hace {count} días. Si esta casa de moneda ha subido la suya desde entonces, el envío puede costar un poco más.",
    other:
      "Las comisiones se comprobaron por última vez hace {count} días. Si esta casa de moneda ha subido la suya desde entonces, el envío puede costar un poco más.",
  },
  "wallet.spent_removed_detail": {
    one: "{count} moneda ya estaba gastada y se ha eliminado.",
    many: "{count} monedas ya estaban gastadas y se han eliminado.",
    other: "{count} monedas ya estaban gastadas y se han eliminado.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "{count} enlace de radio abierto",
    many: "{count} enlaces de radio abiertos",
    other: "{count} enlaces de radio abiertos",
  },
  "settings.general.undo_seconds": {
    one: "{count} segundo",
    many: "{count} segundos",
    other: "{count} segundos",
  },
  "settings.network.custom_added": {
    one: "{count} de {max} añadido",
    many: "{count} de {max} añadidos",
    other: "{count} de {max} añadidos",
  },
  "settings.network.relay_limit": {
    one: "Puedes añadir {count} relé. Quítalo para añadir otro.",
    many: "Puedes añadir {count} relés. Quita uno para añadir otro.",
    other: "Puedes añadir {count} relés. Quita uno para añadir otro.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} transferencia",
    many: "{count} transferencias",
    other: "{count} transferencias",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} por ciento. Abrir la conversación.",
    many: "{label}, {count} por ciento. Abrir la conversación.",
    other: "{label}, {count} por ciento. Abrir la conversación.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Alguien cerca",
    one: "{count} persona cerca",
    many: "{count} personas cerca",
    other: "{count} personas cerca",
  },
};

export const es = { strings, plurals };

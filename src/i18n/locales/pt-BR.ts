// pt-BR: translated from src/i18n/locales/en.ts, which carries
// the reasoning behind each section and is meant to be read beside this.
//
// Scaffolded by scripts/i18n-build-locale.js, hand-edited from there on.
// `catalog.test.ts` enforces the same rules on every change.

import type { Plurals, Strings } from "./types";

export const strings: Strings = {
  // ---- Common vocabulary ----
  "common.back": "Voltar",
  "common.close": "Fechar",
  "common.cancel": "Cancelar",
  "common.ok": "OK",
  "common.done": "Pronto",
  "common.continue": "Continuar",
  "common.try_again": "Tentar de novo",
  "common.camera_failed": "Não foi possível abrir a câmera",
  "common.add": "Adicionar",
  "common.remove": "Remover",
  "common.delete": "Excluir",
  "common.copy": "Copiar",
  "common.copied": "Copiado",
  "common.share": "Compartilhar",
  "common.settings": "Configurações",
  "common.on": "Ligado",
  "common.off": "Desligado",

  // ---- Dates ----
  "format.today": "Hoje",
  "format.yesterday": "Ontem",
  "format.just_now": "agora mesmo",

  // ---- App shell: tabs, sub-tabs, search ----
  "nav.tab.chats": "Conversas",
  "nav.tab.mesh": "Malha",
  "nav.tab.wallet": "Carteira",
  "nav.tab.profile": "Você",
  "a11y.tab.new_peers": "{label}, alguém novo por perto",
  "nav.notifications": "Notificações",
  "chat.subtab.channels": "Canais",
  "chat.subtab.direct": "Diretas",
  "chat.subtab.dms": "Mensagens diretas",
  "chat.search.placeholder": "Buscar nas conversas…",
  "chat.search.a11y": "Buscar em conversas e mensagens",
  "chat.search.close": "Fechar a busca",
  "chat.search.clear": "Limpar a busca",
  "chat.filter.a11y": "Filtrar conversas",
  "chat.filter.all": "Todas",
  "chat.filter.unread": "Não lidas",
  "chat.filter.groups": "Grupos",
  "chat.filter.verified": "Verificado",
  "chat.filter.nearby": "Por perto",
  "chat.filter.private": "Privadas",
  "chat.filter.none": "Nenhuma conversa corresponde a este filtro",
  "mesh.view.radar": "Visão de radar",
  "mesh.view.list": "Visão de lista",
  "mesh.view.radar_short": "Radar",
  "mesh.view.list_short": "Lista",

  // ---- Legal document names ----
  "legal.last_updated": "Última atualização: {date}",
  "legal.terms": "Termos de Serviço",
  "legal.privacy": "Política de Privacidade",

  // ---- Onboarding: welcome ----
  "onboarding.welcome.tagline": "Comunicação em malha privada",
  "onboarding.welcome.cta": "Começar",
  "onboarding.welcome.cta_hint": "Aceite os termos abaixo para continuar",
  "onboarding.welcome.consent_a11y":
    "Aceitar os Termos de Serviço e a Política de Privacidade",
  "onboarding.welcome.open_terms": "Abrir os Termos de Serviço",
  "onboarding.welcome.open_privacy": "Abrir a Política de Privacidade",
  "onboarding.welcome.consent":
    "Ao tocar em {cta}, você aceita nossos {terms} e nossa {privacy}.",
  "onboarding.welcome.transfer": "Trazer de outro celular",

  // ---- Onboarding: identity generation ----
  "onboarding.identity.heading": "Gerando sua identidade",
  "onboarding.identity.body":
    "Criando suas chaves criptográficas neste aparelho.\nNada é enviado a lugar nenhum.",
  "onboarding.identity.failed_heading": "Não foi possível criar suas chaves",
  "onboarding.identity.failed_body":
    "Este aparelho não deixou o Airhop guardá-las com segurança. Tente de novo, ou reinicie o celular e abra o Airhop outra vez.",
  "onboarding.identity.steps_list_a11y":
    "Etapas: {first}. {second}. {third}. {fourth}.",
  "onboarding.identity.step.x25519": "Gerando o par de chaves estáticas X25519",
  "onboarding.identity.step.ed25519":
    "Gerando o par de chaves de assinatura Ed25519",
  "onboarding.identity.step.keychain":
    "Guardando as chaves no chaveiro do sistema",
  "onboarding.identity.step.peer_id": "Derivando o ID de par",

  // ---- Onboarding: your identity ----
  "onboarding.username.label": "Seu nome na malha",
  "onboarding.username.peer_id": "ID de par",
  "onboarding.username.card_full_a11y":
    "Seu nome na malha é {username}. ID de par {peerID}. Algoritmo: {algorithm}. Armazenamento: {storage}. Conta necessária: {account}.",
  "onboarding.username.explanation":
    "Este nome de usuário é derivado de forma determinística da sua chave pública. Ele é o mesmo em todo aparelho que enxerga seu ID de par.",
  "onboarding.username.cta": "Entrar no Airhop",
  "onboarding.username.prop.algorithm": "Algoritmo",
  "onboarding.username.prop.storage": "Armazenamento",
  "onboarding.username.prop.storage_value": "Somente o chaveiro do sistema",
  "onboarding.username.prop.account": "Conta necessária",
  "onboarding.username.prop.account_value": "Nenhuma",

  // ---- Onboarding: transfer from another phone ----
  "onboarding.transfer.title": "Trazer de outro celular",
  "onboarding.transfer.preparing": "Preparando",
  "onboarding.transfer.scan_heading":
    "Escaneie este código com o celular antigo",
  "onboarding.transfer.step_open": "Abra o Airhop no celular antigo",
  "onboarding.transfer.step_go": "Vá em {tab} e depois em {row}",
  "onboarding.transfer.step_scan": "Aponte para este código",
  "onboarding.transfer.network_note":
    "Os dois celulares precisam estar no mesmo Wi-Fi ou num ponto de acesso. Nada passa pela internet.",
  "onboarding.transfer.qr_a11y":
    "Código de transferência. Escaneie com o Airhop no celular antigo.",
  "onboarding.transfer.offline_title": "Conecte-se ao Wi-Fi",
  "onboarding.transfer.offline_body":
    "Coloque os dois celulares no mesmo Wi-Fi, ou ative o ponto de acesso em um deles e conecte o outro. Não precisa de internet.",
  "onboarding.transfer.incoming": "Transferindo {name}",
  "onboarding.transfer.confirm_title": "Confira o celular antigo",
  "onboarding.transfer.confirm_body":
    "O celular antigo deve mostrar estas mesmas palavras. Se mostrar outras palavras, ou nenhuma, cancele.",
  "onboarding.transfer.confirm_cta": "São iguais",
  "onboarding.transfer.waiting_old": "Toque em {action} no celular antigo",
  "onboarding.transfer.receiving": "Recebendo {percent}%",
  "onboarding.transfer.saving": "Salvando neste celular",
  "onboarding.transfer.releasing": "Finalizando no celular antigo",
  "onboarding.transfer.keep_open":
    "Deixe os dois celulares com o app aberto até terminar.",
  "onboarding.transfer.check_title": "Confira o celular antigo",
  "onboarding.transfer.check_body":
    "Tudo já está neste celular. Antes de continuar, veja se o celular antigo diz que foi apagado, ou escolha Apagar este celular nele.",
  "onboarding.transfer.failed_title": "A transferência não terminou",
  "onboarding.transfer.failed_cancelled":
    "A transferência foi cancelada no celular antigo. Nada foi salvo aqui.",
  "onboarding.transfer.failed_interrupted":
    "A conexão caiu. Nada foi salvo aqui.",
  "onboarding.transfer.failed_storage":
    "Este celular não conseguiu salvar o que chegou, então nada foi mantido.",
  "onboarding.transfer.failed_incompatible":
    "O celular antigo tem um Airhop mais novo. Atualize este celular e tente de novo.",
  "onboarding.transfer.failed_unavailable":
    "Este celular não consegue abrir uma conexão de rede local.",

  // ---- Onboarding: the author's note ----
  "onboarding.hello.title": "Boas-vindas ao Airhop!",
  "onboarding.hello.p1":
    "O Airhop é construído sobre o bitchat como um projeto paralelo independente e de código aberto. Não tem vínculo nem aval do projeto bitchat, nem é uma imitação de qualquer aplicativo ou serviço existente: é só algo que eu gosto de construir e compartilhar com a comunidade.",
  "onboarding.hello.p2":
    "Esta é a primeira versão para iOS e Android, então mesmo tendo testado com amigos, você provavelmente vai esbarrar em alguns erros. Se isso acontecer, ou se você tiver uma ideia de recurso, eu adoraria saber. Abra uma issue no {github} ou me escreva em {email}.",
  "onboarding.hello.p3":
    "Se o Airhop for útil para você, considere deixar uma estrela no {github} ou uma avaliação na {store}. Isso ajuda mais gente a descobrir o projeto. Obrigado por experimentar!",

  // ---- Onboarding: permission primer ----
  "onboarding.primer.title": "Antes de o seu celular perguntar",
  "onboarding.primer.lede":
    "Veja o que cada permissão faz, e o que ela não faz.",
  "onboarding.primer.bluetooth.title": "Bluetooth",
  "onboarding.primer.bluetooth.body":
    "Encontra aparelhos por perto e repassa mensagens entre eles. É assim que a malha nasce, e funciona sem conexão com a internet.",
  "onboarding.primer.location.title": "Localização",
  "onboarding.primer.location.body":
    "Coloca você nos canais das áreas próximas, da quadra à região. O Airhop nunca rastreia você, e sua localização exata nunca sai do aparelho.",
  "onboarding.primer.notifications.title": "Notificações",
  "onboarding.primer.notifications.body":
    "Receba avisos de mensagens novas mesmo com o app fechado. As notificações são criadas no seu aparelho, sem nenhum servidor envolvido.",
  "onboarding.primer.footnote":
    "Você pode recusar. As mensagens continuam viajando pela internet, e dá para mudar de ideia depois nas configurações.",
  "onboarding.primer.cta_a11y": "Continuar para os pedidos de permissão",

  // ---- Permissions: the ask, and the dead end ----
  "permission.bluetooth.label": "Acesso ao Bluetooth",
  "permission.bluetooth.purpose": "encontrar aparelhos por perto na malha",
  "permission.location.label": "Acesso à localização",
  "permission.location.purpose":
    "alcançar os canais de localização além do alcance do Bluetooth",
  "permission.open_settings": "Abrir configurações",
  "permission.not_now": "Agora não",
  "permission.blocked_title": "{label} está desligado",
  "permission.blocked_body": "Ligue nas configurações para {purpose}.",

  // ---- The screen after an unhandled error ----
  "error.boundary.title": "Algo deu errado",
  "error.boundary.body":
    "O Airhop encontrou um problema inesperado e precisou interromper o que estava mostrando.",

  // ---- Launch: the keychain did not answer ----
  "launch.keys_unreadable_title": "Não foi possível abrir suas chaves",
  "launch.keys_unreadable_body":
    "Seu celular não desbloqueou as chaves do Airhop. Desbloqueie o celular e tente de novo.",
  "launch.start_over": "Apagar e começar do zero",
  "launch.start_over_confirm_title": "Apagar este celular?",
  "launch.start_over_confirm_body":
    "Sua identidade, mensagens, contatos e carteira neste celular são destruídos, e você recomeça como outra pessoa. Não dá para desfazer.",

  // ---- App lock ----
  "lock.title": "O Airhop está bloqueado",
  "lock.body": "Desbloqueie com o bloqueio de tela do seu celular.",
  "lock.unlock": "Desbloquear",
  "lock.auth_prompt": "Confirme que é você para abrir o Airhop",

  // ---- Chats: channel list ----
  "chat.channels.default": "Canais padrão",
  "chat.channels.yours": "Seus canais",
  "chat.channels.none": "Nenhum canal ainda",
  "chat.channels.none_hint":
    "Toque em {plus} acima para entrar num ou criar um.",
  "chat.channels.none_desc":
    "Nenhum canal ainda. Use o botão de adicionar no cabeçalho para entrar num ou criar um.",
  "chat.channels.show_fewer": "Mostrar menos canais padrão",
  "chat.channels.show_less": "Mostrar menos",
  "chat.channels.info": "Informações do canal",
  "chat.channels.pin": "Fixar o canal",
  "chat.channels.unpin": "Desafixar o canal",
  "chat.channels.mute": "Silenciar o canal",
  "chat.channels.unmute": "Reativar o som do canal",
  "chat.channels.leave": "Sair do canal",
  "chat.channels.leave_confirm": "Sair",
  "chat.channels.clear_body":
    "Excluir todas as mensagens de {name}? Não dá para desfazer.",
  "chat.channels.leave_body":
    "Sair de {name}? Você deixa de receber as mensagens dele, e o histórico é removido deste aparelho.",
  "chat.channels.more_options": "Mais opções para {name}",
  "chat.channels.teleported_tag": "{level}  ·  teletransportado",

  // ---- Chats: direct message list ----
  "chat.dm.clear": "Limpar a conversa",
  "chat.dm.remove_contact": "Remover o contato",
  "chat.dm.block": "Bloquear este par",
  "chat.dm.block_confirm": "Bloquear",
  "chat.dm.delete": "Excluir a conversa",
  "chat.dm.delete_body":
    "Isto tira a conversa da sua lista e exclui as mensagens dela. O contato fica, e uma mensagem nova da pessoa começa uma conversa nova.",
  "chat.dm.in_range": "ao alcance",
  "chat.dm.row_hint": "Toque duas vezes e segure para mais opções",
  "chat.channels.row_hint": "Toque duas vezes e segure para mais opções",
  "chat.draft_preview": "Rascunho: {draft}",
  "chat.dm.none": "Nenhuma mensagem direta",
  "chat.dm.none_desc":
    "Vá até a aba Malha e toque num par para começar uma mensagem direta criptografada.",
  "chat.dm.contact_info": "Informações do contato",
  "chat.group.info": "Informações do grupo",
  "chat.dm.pin": "Fixar a conversa",
  "chat.dm.unpin": "Desafixar a conversa",
  "chat.pin_limit": "É possível fixar até {max} conversas",
  "chat.pin_limit_body": "Desafixe uma para liberar espaço.",
  "chat.dm.mute": "Silenciar a conversa",
  "chat.dm.unmute": "Reativar o som da conversa",
  "chat.dm.clear_body":
    "Excluir todas as mensagens com {name}? Não dá para desfazer.",
  "chat.dm.remove_contact_body":
    "Remover {name}? Isto exclui a conversa e esquece o contato. A pessoa ainda consegue te alcançar se escrever de novo.",
  "chat.dm.block_body":
    "Bloquear {name}? Você não vai vê-la na aba Malha nem receber mensagens dela, mesmo se estiver por perto.",
  "chat.dm.more_options": "Mais opções para {name}",
  "chat.dm.remove_contact_short": "Remover o contato",
  "chat.dm.block_short": "Bloquear o contato",
  "chat.dm.signing_key_refused":
    "Alguém apresentou uma chave diferente para {name}, e o Airhop recusou. Esta conversa mantém a chave que já tinha.",
  "chat.dm.delete_short": "Excluir a conversa",

  // ---- Chats: vocabulary shared by both lists ----
  "chat.clear_messages": "Limpar as mensagens",
  "chat.clear_confirm": "Limpar",
  "chat.group_badge": "Grupo",
  "chat.more": "Mais",
  "chat.no_messages": "Nenhuma mensagem ainda",
  "chat.sender_preview": "{sender}: {preview}",
  "chat.presence.nearby_none": "Ninguém por perto",
  "chat.presence.active_none": "Ninguém ativo",
  "chat.you": "Você",
  "chat.a11y.channel": "Canal {name}",
  "chat.a11y.group": "Grupo {name}",
  "chat.a11y.muted": "silenciado",
  "chat.a11y.pinned": "fixado",

  // ---- Chats: start something new ----
  "chat.new.title": "Começar algo novo",
  "chat.new.channel": "Criar um canal privado",
  "chat.new.channel_label": "Canal privado",
  "chat.new.channel_desc":
    "Uma sala em que qualquer um com o link pode entrar. Crie uma, ou entre com um link que te mandaram.",
  "chat.new.group": "Criar um grupo privado",
  "chat.new.group_label": "Grupo privado",
  "chat.new.group_desc":
    "Escolha pessoas específicas. Até 64. Pelo Bluetooth, e pela internet quando ela está ligada.",
  "chat.new.place": "Ir a um lugar por geohash",
  "chat.new.place_label": "Ir a um lugar",
  "chat.new.place_desc":
    "Abra o canal de localização de qualquer lugar pelo geohash dele.",
  "chat.new.reach": "Alcance",
  "chat.new.reach_internet":
    "Alcança os membros por Bluetooth e pela internet.",
  "chat.new.reach_mesh":
    "Funciona dentro do alcance do Bluetooth, não pela internet.",
  "chat.new.reach_internet_desc":
    "Também alcança os membros pela internet. Os relays conseguem ver que o canal está ativo, nunca as mensagens nem quem está nele.",
  "chat.new.reach_mesh_desc":
    "Fica na malha local. O mais privado: nada sai do alcance do Bluetooth.",
  "chat.new.join_link": "Entrar num canal privado com um link de convite",
  "chat.new.back_to_chooser": "Voltar à escolha",
  "chat.new.create_channel": "Criar o canal",
  "chat.new.name_required": "Digite antes um nome de canal",
  "chat.new.name_taken": "Esse nome já está em uso",
  "chat.new.create": "Criar",
  "chat.new.e2ee":
    "Criptografado de ponta a ponta. Só os membros conseguem ler as mensagens.",
  "chat.new.invite_only":
    "Só por convite. Qualquer pessoa com quem você compartilhar o link pode entrar. Ele fica escondido de todo o resto, até dos pares por perto.",
  "chat.new.name_exists": "Já existe um canal com este nome.",
  "chat.new.reach_bluetooth_chip": "Só Bluetooth",
  "chat.new.reach_internet_chip": "Bluetooth + internet",
  "chat.new.have_link": "Entrar com um link de convite",

  // ---- Chats: join by link ----
  "chat.join.title": "Entrar com um link",
  "chat.join.not_airhop": "Esse não é um link do Airhop.",
  "chat.join.reach_internet":
    "Alcança os membros por Bluetooth e pela internet.",
  "chat.join.reach_mesh": "Fica dentro do alcance do Bluetooth.",
  "chat.join.contact_card":
    "Um cartão de contato. Adiciona a pessoa aos seus contatos e abre a conversa.",
  "chat.join.unverified": "Não foi possível verificar esse link",
  "chat.join.unverified_body":
    "O cartão de contato não bate com as próprias chaves, então não foi adicionado. Peça para mandarem um novo.",
  "chat.join.paste": "Colar da área de transferência",
  "chat.join.join": "Entrar",
  "chat.join.public_channel":
    "Canal público {name}. Qualquer um por perto pode ler.",
  "chat.join.private_channel": "Canal privado {name}. {reach}",
  "chat.join.dm_with": "Mensagem direta com {name}.",
  "chat.join.joined_as": "Você entrou como {name}",
  "chat.join.name_clash_body":
    "Você já está em outro {name}. Nomes de canal são só rótulos, então este convite abriu o próprio canal e aquele em que você estava ficou intacto.",
  "chat.join.paste_hint":
    "Um link do Airhop começa com airhop://. Cole um aqui ou confira o que um link tocado preencheu.",
  "chat.join.key_note":
    "O convite de um canal privado carrega a chave, então entrar é imediato e nada é pedido a mais ninguém.",
  "chat.join.offline_note":
    "Funciona offline. O link é lido neste aparelho, e o canal alcança até onde quem o criou configurou.",

  // ---- Chats: go to a place ----
  "chat.jump.failed":
    "Não foi possível abrir essa célula. Tente de novo daqui a pouco.",
  "chat.jump.title": "Ir a um lugar",
  "chat.jump.globe": "Escolher no globo",
  "chat.jump.globe_note": "Gire para qualquer lugar. Funciona offline.",
  "chat.jump.saved": "Lugares salvos",
  "chat.jump.nearby": "Por perto",
  "chat.jump.anywhere":
    "Abra o canal de localização público de qualquer lugar, mesmo de um onde você não está.",
  "chat.jump.geohash_note":
    "Digite o geohash dele. Todo mundo cuja localização cai nessa célula compartilha o canal.",
  "chat.jump.teleport_note":
    "Você aparece como teletransportado, não como por perto. Só alcança pela internet.",
  "chat.jump.level_cell": "Célula de {level}",
  "chat.jump.already_here": "Você já está aqui. Ir abre seu canal {name}.",
  "chat.jump.dir.n": "N",
  "chat.jump.dir.ne": "NE",
  "chat.jump.dir.e": "L",
  "chat.jump.dir.se": "SE",
  "chat.jump.dir.s": "S",
  "chat.jump.dir.sw": "SO",
  "chat.jump.dir.w": "O",
  "chat.jump.dir.nw": "NO",
  "chat.jump.open_n": "Abrir a célula ao norte",
  "chat.jump.open_ne": "Abrir a célula ao nordeste",
  "chat.jump.open_e": "Abrir a célula a leste",
  "chat.jump.open_se": "Abrir a célula ao sudeste",
  "chat.jump.open_s": "Abrir a célula ao sul",
  "chat.jump.open_sw": "Abrir a célula ao sudoeste",
  "chat.jump.open_w": "Abrir a célula a oeste",
  "chat.jump.open_nw": "Abrir a célula ao noroeste",
  "chat.jump.open_place": "Abrir {name}",
  "chat.jump.remove_place": "Remover {name} dos lugares salvos",
  "chat.jump.go": "Ir",
  "chat.jump.how":
    "Para achar um geohash: abra um canal de localização > toque no nome dele > copie de lá.",

  // ---- Chats: globe picker ----
  "chat.globe.hint":
    "Arraste para girar · faça pinça para ampliar · toque para centralizar",
  "chat.globe.zoom_in": "Aproxime para escolher uma célula",
  "chat.globe.coverage": "{level} · ~{size}",
  "chat.globe.go_to": "Ir para {cell}",
  "chat.globe.larger": "Célula maior",
  "chat.globe.smaller": "Célula menor",
  "chat.globe.label": "Globo, centralizado em {cell}",
  "chat.globe.adjust":
    "Deslize para cima ou para baixo para mudar o tamanho da célula",

  // ---- Chats: private groups ----
  "chat.group.unreachable":
    "Não foi possível alcançar todos os membros. Tente de novo quando estiverem por perto.",
  "chat.group.you_were_added": "Você foi adicionado a {name}.",
  "chat.timer.you_set_1": "Você definiu as mensagens temporárias para 1 dia",
  "chat.timer.you_set_7": "Você definiu as mensagens temporárias para 7 dias",
  "chat.timer.you_set_30": "Você definiu as mensagens temporárias para 30 dias",
  "chat.timer.you_off": "Você desativou as mensagens temporárias",
  "chat.timer.you_set_local_1":
    "Você definiu as mensagens temporárias para 1 dia neste celular",
  "chat.timer.you_set_local_7":
    "Você definiu as mensagens temporárias para 7 dias neste celular",
  "chat.timer.you_set_local_30":
    "Você definiu as mensagens temporárias para 30 dias neste celular",
  "chat.timer.you_off_local":
    "Você desativou as mensagens temporárias neste celular",
  "chat.timer.peer_set_1": "{name} definiu as mensagens temporárias para 1 dia",
  "chat.timer.peer_set_7":
    "{name} definiu as mensagens temporárias para 7 dias",
  "chat.timer.peer_set_30":
    "{name} definiu as mensagens temporárias para 30 dias",
  "chat.timer.peer_off": "{name} desativou as mensagens temporárias",
  "chat.timer.sheet_shared":
    "Para as mensagens enviadas a partir de agora, nos dois celulares. No celular de quem envia, o tempo de cada uma conta a partir do envio, e no outro, a partir da primeira leitura. Não dá para impedir capturas de tela.",
  "chat.timer.sheet_pending":
    "Definido neste celular. O temporizador chega a {name} na próxima vez que vocês se conectarem e depois vale nos dois celulares.",
  "chat.timer.sheet_bitchat":
    "Só neste celular. O app de {name} não aceita temporizadores compartilhados.",
  "chat.timer.sheet_local":
    "Só neste celular por enquanto. Se o app de {name} aceitar temporizadores compartilhados, o temporizador chega a essa pessoa na próxima vez que vocês se conectarem.",
  "chat.group.invited": "Você foi convidado para {name}.",
  "chat.group.invited_you": "Convidou você para {name}",
  "chat.group.decline": "Recusar",
  "chat.group.decline_title": "Recusar o convite para {name}?",
  "chat.group.decline_body":
    "{name} não está nos seus contatos. Bloqueie também e você não vai receber mais convites nem mensagens dessa pessoa.",
  "chat.group.decline_block": "Recusar e bloquear",
  "chat.group.you_were_removed":
    "Você foi removido de {name}. Não dá mais para ler nem enviar mensagens aqui.",
  "chat.group.removed_you": "Removeu você de {name}",
  "chat.group.add_failed": "Não foi possível adicionar",
  "chat.group.add_failed_body":
    "Nada mudou. Ou a pessoa não está acessível agora, ou o grupo está cheio com 64, ou você não é quem criou.",
  "chat.group.remove_failed": "Não foi possível remover",
  "chat.group.remove_failed_body":
    "Nada mudou. Só quem criou o grupo pode mudar quem está nele.",
  "chat.group.leave_creator_body":
    "Sair de {name}? Você criou este grupo, e só quem o criou pode adicionar ou remover membros, então ninguém mais poderá fazer isso depois que você sair. O histórico é removido deste aparelho.",
  "chat.group.e2ee":
    "Criptografado de ponta a ponta. Só os membros conseguem ler as mensagens.",
  "chat.group.cap":
    "Até 64 pessoas, escolhidas por você. Não existe link de convite, então ninguém entra por ter recebido um encaminhado.",
  "chat.group.reach":
    "Os membros no alcance do Bluetooth recebem as mensagens diretamente. Os demais recebem pela internet quando ela está ligada, ou quando voltarem ao alcance.",
  "chat.group.members_label": "Membros",
  "chat.group.none_in_range":
    "Ninguém está ao alcance. Os membros precisam estar por perto quando você cria o grupo.",
  "chat.group.create_title": "Criar um grupo",
  "chat.group.name_placeholder": "Nome do grupo",
  "chat.group.create": "Criar",

  // ---- Chats: coverage and transport ----
  "chat.scope.mesh": "Malha local · só Bluetooth",
  "chat.scope.mesh_desc":
    "Alcança os aparelhos dentro do alcance do Bluetooth (mais ou menos de 10 a 100 metros). Não precisa de internet. Ideal para se organizar no local.",
  "chat.scope.block": "Quadra · ~100 m",
  "chat.scope.block_desc":
    "Cobertura no tamanho de uma quadra. As mensagens passam pela internet para que pares fora do alcance do Bluetooth mas por perto também participem.",
  "chat.scope.neighborhood": "Bairro · ~1 km",
  "chat.scope.neighborhood_desc":
    "Cobertura de bairro. Com ajuda dos relays, os pares de toda a área ficam acessíveis mesmo sem um enlace Bluetooth direto.",
  "chat.scope.city": "Cidade · ~10 km",
  "chat.scope.city_desc":
    "Canal para a cidade inteira. Usa relays de internet geolocalizados para alcançar pares de toda a região metropolitana.",
  "chat.scope.province": "Estado · ~100 km",
  "chat.scope.province_desc":
    "Cobertura estadual. Ligada pela internet para um alcance regional de centenas de quilômetros.",
  "chat.scope.country": "País ou região · ~1000 km",
  "chat.scope.country_desc":
    "Cobertura no país inteiro. Qualquer usuário do Airhop ou do bitchat na região pode entrar e ler as mensagens.",
  "chat.transport.bluetooth": "Só Bluetooth",
  "chat.transport.both": "Bluetooth + internet",
  "chat.transport.internet": "Só internet",

  // ---- Chats: message thread ----
  "chat.cmd.a11y": "Comando /{cmd}: {hint}",
  "chat.cmd.hug_hint": "Mande um abraço",
  "chat.cmd.slap_hint": "Dê um tapa com uma truta grande",
  "chat.cmd.emote_needs_target": "Diga quem, como /{command} @nome",
  "chat.status.sending": "Enviando…",
  "chat.status.undo_send": "Desfazer o envio",
  "chat.status.undo": "Desfazer",
  "chat.status.sent": "Enviada",
  "chat.status.received": "Recebida",
  "chat.status.failed": "Falhou",
  "chat.status.canceled": "Cancelada",
  "chat.status.waiting": "Aguardando",
  "chat.status.sending_short": "Enviando",
  "chat.status.receiving": "Recebendo",
  "chat.thread.not_available": "Indisponível aqui",
  "chat.thread.relay_no_media":
    "Um nó repetidor leva mensagens, mas não abre anexos nem mensagens de voz.",
  "chat.thread.private_channel": "Canal privado",
  "chat.thread.location_channel": "Canal de localização",
  "chat.thread.public_channel": "Canal público",
  "chat.thread.notices": "Avisos deste canal",
  "chat.thread.invite": "Convidar alguém para este canal",
  "chat.thread.location_off":
    "Localização desligada · só alcança quem está perto",
  "chat.thread.not_in_range": "Não está por perto. Entregando pela internet.",
  "chat.thread.not_nearby":
    "Não está por perto. Vamos entregar quando voltar ao alcance ou ficar online.",
  "chat.thread.no_keys":
    "Você vai precisar estar dentro do alcance do Bluetooth, ou escanear o código da pessoa, para escrever.",
  "chat.geo.card_received":
    "{name} compartilhou o contato. Compartilhe o seu para continuarem conversando depois que um de vocês se mover.",
  "chat.geo.exchange_complete":
    "Contatos trocados. Agora vocês se alcançam de qualquer lugar.",
  "chat.geo.keep_person": "Guardar esta pessoa",
  "chat.geo.keep_person_desc":
    "Compartilhe seu contato para continuarem conversando depois que um de vocês se mover. Ela vai conhecer sua identidade permanente.",
  "chat.geo.card_sent": "Compartilhado · aguardando o dela",
  "chat.thread.left_cell":
    "Você saiu desta área, então a pessoa não consegue te alcançar aqui. Troquem códigos para continuarem conversando de qualquer lugar.",
  "chat.thread.no_route":
    "Não dá para alcançar a pessoa agora. A mensagem sai quando houver uma rota disponível.",
  "chat.thread.empty": "Nenhuma mensagem ainda",
  "chat.thread.empty_desc": "Comece uma conversa criptografada.",
  "chat.thread.jump_latest": "Ir para a última mensagem",
  "chat.thread.nostr_key": "Chave pública Nostr",
  "chat.thread.in_range": "Ao alcance",
  "chat.voice.not_recorded": "A nota de voz não foi gravada",
  "chat.thread.message": "Mensagem",
  "chat.thread.message_placeholder": "Mensagem…",
  "chat.thread.length_full": "A mensagem está cheia",
  "chat.thread.waiting_for": "Aguardando {name} voltar · {percent}",
  "chat.transfer.progress": "{done} de {total}",
  "chat.transfer.speed": "{size}/s",
  "chat.transfer.left": "faltam {time}",
  "chat.transfer.title": "{status} {name}",
  "chat.transfer.title_peer": "{status} {name} · {peer}",
  "chat.transfer.title_from": "{status} · {peer}",
  "chat.thread.peer": "par",
  "chat.thread.cancel_transfer": "Cancelar {name}",
  "chat.thread.hide_transfer": "Ocultar progresso",
  "chat.thread.hide_transfer_hint": "O arquivo continua chegando",
  "chat.thread.bridged": "pela ponte",
  "chat.thread.invite_body":
    "Me encontre em {channel} no Airhop — mensagens em malha privadas, feitas primeiro para o offline.",
  "chat.thread.view_info": "Ver as informações de {name}",
  "chat.board.urgent_one": "Aviso urgente de {author} · {content}",
  "chat.board.urgent_one_anon": "Aviso urgente · {content}",
  "chat.thread.say_something": "Diga alguma coisa em {channel}.",
  "chat.thread.unconfirmed_since": "Nenhuma entrega confirmada desde {date}",
  "chat.thread.no_reach": "Nenhum par por perto · ninguém recebeu isto ainda",
  "chat.thread.channel_needs_internet":
    "Internet desligada · este canal só alcança quem está dentro do alcance do Bluetooth",
  "chat.thread.cell_needs_internet":
    "Internet desligada · esta célula só é acessível pela internet",
  "chat.thread.geo_dm_needs_internet":
    "Internet desligada · esta conversa trafega só pela internet",
  "chat.thread.via_gateway":
    "Internet desligada · um aparelho por perto está levando isto online por você",
  "chat.thread.group_queued":
    "Ninguém deste grupo está por perto ainda. Vai chegar quando estiverem.",
  "chat.thread.no_group_key":
    "Você não está mais neste grupo, então isto não pode ser enviado",
  "chat.thread.no_reach_offline":
    "Internet desligada e nenhum par por perto · ninguém recebeu isto ainda",
  "chat.thread.mention": "Mencionar {name}",
  "chat.thread.someone_talking": "{hold}. {name} está falando.",
  "chat.thread.attach_note":
    "Vídeos e arquivos só saem dentro do alcance do Bluetooth. Fotos e notas de voz também chegam a contatos pela internet enquanto você estiver online.",
  "chat.thread.media_securing":
    "Configurando a criptografia com a pessoa primeiro. Tente de novo daqui a pouco.",
  "chat.thread.media_unsupported":
    "O app da pessoa não recebe fotos nem notas de voz criptografadas, então isto não foi enviado.",
  "chat.thread.media_tor":
    "Fotos e notas de voz não podem ir pela internet enquanto o Tor está ligado.",
  "chat.thread.message_peer": "Escrever para {name}",
  "chat.thread.send": "Enviar a mensagem",
  "chat.thread.group": "Grupo",
  "chat.bridge.nearby_only":
    "Só por perto: mantenha esta mensagem fora da ponte de malha",
  "chat.bridge.nearby_label": "Só por perto · fica no Bluetooth",
  "chat.bridge.bridging_label":
    "Conectando com áreas próximas · toque para só por perto",
  "chat.screenshot.you_took": "Você tirou um print",
  "chat.screenshot.you_took_private":
    "Você tirou um print · ninguém foi avisado",
  "chat.screenshot.peer_took": "{name} tirou um print",
  "chat.screenshot.notified_dm":
    "{name} foi avisado de que você tirou um print desta conversa.",
  "chat.screenshot.notified":
    "Todo mundo neste canal foi avisado de que você tirou um print.",
  "chat.screenshot.not_notified":
    "Ninguém foi avisado. Este canal é público, então anunciar um print registraria que você esteve aqui.",
  "chat.thread.error": "Erro",
  "chat.thread.go_back": "Voltar",
  "chat.bubble.via_bridge": "pela ponte de malha",
  "chat.bubble.view_profile": "Ver o perfil de {name}",
  "chat.bubble.forwarded": "Encaminhada",
  "chat.bubble.attachment": "anexo",
  "chat.bubble.a11y": "{sender}: {body}",
  "chat.bubble.a11y_hint": "Toque duas vezes e segure para mais opções",
  "chat.bubble.more_options": "Mais opções",
  "chat.bubble.open_link": "Abrir {link}",
  "chat.bubble.link_confirm_body":
    "Abre no seu navegador, fora do Airhop. O site pode ver seu endereço IP.",
  "chat.bubble.link_confirm_open": "Abrir",
  "chat.bubble.status_delivered": "Entregue",
  "chat.bubble.status_read": "Lida",
  "chat.bubble.failed_retry": "Falha ao enviar. Toque para tentar de novo.",

  // ---- Chats: message actions and info ----
  "chat.info.title": "Informações da mensagem",
  "chat.info.delivered_to": "Entregue a {name}",
  "chat.info.read_by": "Lida por {name}",
  "chat.info.group_reach_desc":
    "Acessíveis agora, não é uma confirmação de entrega",
  "chat.info.group_alone": "Nenhum outro membro",
  "chat.info.today_at": "Hoje às {time}",
  "chat.info.sending": "Enviando…",
  "chat.info.failed": "Falha ao enviar",
  "chat.info.courier": "Levada por um amigo",
  "chat.info.sent": "Enviada",
  "chat.info.queued": "Aguardando para sair",
  "chat.info.waiting": "Aguardando…",
  "chat.action.info": "Informações da mensagem",
  "chat.action.save_photos": "Salvar nas fotos",
  "chat.action.save_copy": "Salvar uma cópia",
  "chat.action.forward": "Encaminhar",
  "chat.action.select": "Selecionar",
  "chat.select.cancel": "Cancelar a seleção",
  "chat.action.reply": "Responder",
  "chat.action.react": "Reagir com {emoji}",
  "chat.reply.replying_to": "Respondendo a {name}",
  "chat.reply.cancel": "Cancelar a resposta",
  "chat.reply.a11y": "Em resposta a {name} ({snippet}): {body}",
  "chat.reply.show_quoted": "Mostrar a mensagem citada",
  "chat.reaction.chip": "Reação {emoji}",
  "chat.preview.reaction": "Reagiu com {emoji}",
  "chat.preview.ecash": "Ecash",
  "chat.remote_media.body":
    "Compartilhado do bitchat. O Airhop não consegue abrir.",
  "chat.remote_media.tap_load": "Toque para carregar",
  "chat.remote_media.loading": "Carregando…",
  "chat.remote_media.failed": "Falha ao carregar. Toque para tentar de novo.",
  "chat.remote_media.internet_off": "Internet desligada",
  "chat.remote_media.tor_paused": "Pausado enquanto o Tor está ligado",

  // ---- Chats: attachments and media ----
  "chat.attach.camera": "Câmera",
  "chat.attach.camera_desc": "Tire uma foto ou grave um vídeo",
  "chat.attach.camera_desc_photo": "Tirar uma foto",
  "chat.attach.video": "Gravar vídeo",
  "chat.attach.video_desc": "Grave um clipe curto",
  "chat.attach.library": "Galeria de fotos",
  "chat.attach.library_desc": "Escolha da sua galeria",
  "chat.attach.document": "Documento",
  "chat.attach.document_desc": "Envie qualquer arquivo ou PDF",
  "chat.attach.voice": "Nota de voz",
  "chat.attach.voice_desc": "Grave e envie uma nota de voz",
  "chat.attach.ecash": "Enviar ecash",
  "chat.attach.ecash_desc": "Envie sats Cashu da sua carteira",
  "chat.attach.location": "Localização",
  "chat.attach.location_desc": "Envie onde você está agora",
  "chat.attach.live": "Fazer live",
  "chat.attach.live_desc": "Transmita sua câmera para pessoas por perto",
  "chat.attach.title": "Anexar",

  // ---- Chat: location pin ----
  "chat.location.sent_summary": "Localização compartilhada",
  "chat.location.received_summary": "Compartilhou a localização",
  "chat.location.title": "Localização",
  "chat.location.away": "{distance} {direction}",
  "chat.location.accuracy": "±{distance}",
  "chat.location.open_maps": "Abrir no Maps",
  "chat.location.no_forward": "Localizações não são encaminhadas",
  "chat.location.no_forward_body":
    "Uma localização é enviada a uma só pessoa. Compartilhe a sua se quiser que outra pessoa tenha.",
  "chat.location.no_fix":
    "Libere a localização para ver a que distância isto está",
  "chat.location.send_title": "Enviar sua localização",
  "chat.location.send_body":
    "{name} vai ver um único ponto: onde você está agora. Não fica se atualizando.",
  "chat.location.send": "Enviar a localização",
  "chat.location.finding": "Procurando sua localização…",
  "chat.location.no_location": "Não foi possível obter sua localização",
  "chat.location.no_location_body":
    "Libere o acesso à localização e confira se os serviços de localização estão ligados, depois tente de novo.",
  "chat.location.not_delivered": "Não foi possível enviar sua localização",
  "chat.location.not_delivered_body":
    "Uma localização só vale a pena enquanto está atual, então ela não fica na fila para depois. Tente de novo quando {name} estiver acessível.",
  "chat.location.direction.n": "ao norte",
  "chat.location.direction.ne": "a nordeste",
  "chat.location.direction.e": "a leste",
  "chat.location.direction.se": "a sudeste",
  "chat.location.direction.s": "ao sul",
  "chat.location.direction.sw": "a sudoeste",
  "chat.location.direction.w": "a oeste",
  "chat.location.direction.nw": "a noroeste",

  // ---- Chat: ring ----
  "chat.ring.sent_summary": "Chamada enviada",
  "chat.ring.received_summary": "Chamou você",
  "chat.ring.alert.title": "{sender} está chamando você",
  "chat.ring.alert.body": "Confira suas mensagens",
  "chat.ring.alert.open": "Abrir",
  "chat.ring.alert.snooze": "Adiar por 1 hora",
  "chat.ring.sent_snoozed": "Chamada enviada · adiada",
  "chat.ring.sent_too_soon": "Chamada enviada · cedo demais",
  "chat.ring.sent_not_allowed": "Chamada enviada · não permitida",
  "chat.attach.send_anyway": "Enviar mesmo assim",
  "chat.attach.bitchat_too_big": "Isto pode não chegar",
  "chat.attach.bitchat_too_big_body":
    "{name} está no bitchat, que desiste no meio do caminho com arquivos grandes. Abaixo de uns 350 KiB é confiável. Enviar para um contato do Airhop não tem esse limite.",
  "chat.attach.bitchat_unopenable": "A pessoa pode não conseguir abrir",
  "chat.attach.bitchat_unopenable_body":
    "{name} está no bitchat, que mostra fotos e notas de voz mas lista todo o resto como um arquivo que não consegue abrir. Vai chegar, só que talvez ela não consiga ver.",
  "chat.attach.file": "Anexar um arquivo",
  "chat.attach.unavailable": "Anexos não disponíveis aqui",
  "chat.attach.not_sent": "Anexo não enviado",
  "chat.attach.empty_file":
    "Esse arquivo está vazio, então não há nada para enviar.",
  "chat.attach.read_failed":
    "Algo deu errado ao ler esse arquivo. Tente outro.",
  "chat.attach.caption": "Adicione uma legenda…",
  "chat.attach.send": "Enviar o anexo",
  "chat.attach.generic": "Anexo",
  "chat.video_prep.preparing": "Preparando vídeo",
  "chat.video_prep.retrying": "Diminuindo ainda mais",
  "chat.video_prep.waiting": "Aguardando para preparar o vídeo",
  "chat.video_prep.cancel": "Parar de preparar este vídeo",
  "chat.video_prep.too_large":
    "Não foi possível deixar este vídeo pequeno o bastante para enviar.",
  "chat.video_prep.unreadable":
    "Não foi possível abrir este vídeo. Tente outro.",
  "chat.video_prep.failed":
    "Algo deu errado ao preparar esse vídeo. Tente de novo.",
  "chat.video_prep.interrupted":
    "Você saiu do Airhop antes de o vídeo ficar pronto. Tente enviar de novo.",
  "chat.trim.play": "Reproduzir prévia",
  "chat.trim.pause": "Pausar prévia",
  "chat.trim.start": "Início do clipe",
  "chat.trim.end": "Fim do clipe",
  "chat.media.view_full": "Ver a foto em tela cheia",
  "chat.media.gone_photo": "A foto não está neste aparelho",
  "chat.media.gone_video": "O vídeo não está neste aparelho",
  "chat.media.gone_voice": "A nota de voz não está neste aparelho",
  "chat.media.gone_file": "O arquivo não está neste aparelho",
  "chat.media.gone_note": "Apagado deste celular ou não transferido do antigo",
  "chat.media.ask_resend": "Pedir de novo",
  "chat.media.resend_draft": "Dá para me mandar {kind} de novo?",
  "chat.media.kind_photo": "aquela foto",
  "chat.media.kind_video": "aquele vídeo",
  "chat.media.kind_voice": "aquela nota de voz",
  "chat.media.kind_file": "aquele arquivo",
  "chat.media.pause_voice": "Pausar a nota de voz",
  "chat.media.play_voice": "Tocar a nota de voz",
  "chat.media.pause_video": "Pausar o vídeo",
  "chat.media.play_video": "Reproduzir o vídeo",
  "chat.media.voice_back": "Voltar 5 segundos",
  "chat.media.voice_forward": "Avançar 5 segundos",
  "chat.media.image": "Imagem",
  "chat.media.tap_load_photo": "Toque para carregar a foto",
  "chat.media.tap_load_voice": "Toque para carregar a nota de voz",
  "chat.media.open_document": "Abrir {name}",
  "chat.media.document": "documento",
  "chat.media.tap_load_video": "Toque para carregar o vídeo",
  "chat.media.video": "Vídeo",
  "chat.media.photo": "Foto",
  "chat.media.close_photo": "Fechar a foto",
  "chat.media.save_photo": "Salvar a foto nas suas fotos",
  "chat.media.share_photo": "Compartilhar a foto",
  "chat.media.saved_videos": "Salvo nos seus vídeos",
  "chat.media.saved_photos": "Salvo nas suas fotos",
  "chat.media.not_saved": "Não salvo",
  "chat.media.cant_open": "Não dá para abrir o arquivo",
  "chat.media.no_app":
    "Este aparelho não tem nenhum app para abrir ou compartilhar este arquivo.",
  "chat.media.open_failed":
    "Não foi possível abrir o arquivo. Ele pode ter sido limpo do cache.",
  "media.blocked.nostr_only":
    "Você só conhece esta pessoa por um relay. Só dá para enviar texto. Fotos, arquivos e notas de voz precisam de Bluetooth.",
  "media.blocked.private_channel":
    "Um anexo de difusão é assinado mas não é criptografado, então mandá-lo para um canal privado o deixaria aberto enquanto o texto daqui continua criptografado.",
  "media.blocked.private_group":
    "Um anexo de difusão é assinado mas não é criptografado, então mandá-lo para um grupo privado o deixaria aberto enquanto o texto daqui continua criptografado.",
  "media.blocked.group_voice":
    "A voz ao vivo chega aos membros do grupo no alcance do Bluetooth. Ninguém deste grupo está no alcance agora. Uma nota de voz para um grupo precisa de internet.",
  "media.blocked.group_voice_tor":
    "A voz ao vivo chega aos membros do grupo no alcance do Bluetooth. Ninguém deste grupo está no alcance agora. Uma nota de voz não pode ir pela internet enquanto o Tor está ligado.",
  "media.blocked.group_voice_off":
    "Falar em um grupo usa a voz ao vivo, que está desligada. Ative-a nas Configurações para alcançar os membros no alcance do Bluetooth.",
  "media.blocked.location_channel":
    "Um canal de localização alcança as pessoas pela internet, e fotos, arquivos e notas de voz viajam por Bluetooth, então nunca chegariam.",

  // ---- Chats: voice ----
  "chat.voice.unavailable": "Notas de voz não disponíveis aqui",
  "chat.voice.hold_live": "Segure para falar ao vivo",
  "chat.voice.hold_record": "Segure para gravar uma nota de voz",
  "chat.voice.cancel_recording": "Cancelar a gravação",
  "chat.voice.slide_cancel": "Deslize para cancelar",
  "chat.voice.release_cancel": "Solte para cancelar",
  "chat.voice.a11y_toggle": "Toque duas vezes para começar ou parar de falar.",
  "chat.voice.limit_reached":
    "Limite de dois minutos atingido, solte para enviar",
  "chat.voice.limit_sent": "Limite de dois minutos atingido, nota enviada",
  "chat.voice.stop_send": "Parar a gravação e enviar",
  "chat.video_note.hold": "Segure para gravar uma nota de vídeo",
  "chat.video_note.a11y_toggle":
    "Toque duas vezes para iniciar ou parar a gravação.",
  "chat.video_note.not_recorded": "A nota de vídeo não foi gravada",
  "chat.video_note.limit_sent": "Tempo esgotado, nota de vídeo enviada",
  "chat.video_note.a11y": "Nota de vídeo, toque duas vezes para o som",
  "chat.video_note.sound_on": "Ligar o som",
  "chat.video_note.sound_off": "Desligar o som",
  "chat.live_video.preview": "Vídeo ao vivo",
  "chat.live_video.badge": "Ao vivo",
  "chat.live_video.reconnecting": "Reconectando…",
  "chat.live_video.a11y":
    "{name} está ao vivo. Toque duas vezes para assistir.",
  "chat.live_video.live_from": "{name} está ao vivo",
  "chat.live_video.sound": "Som",
  "chat.live_video.ended": "Transmissão encerrada",
  "chat.live_video.title": "Vídeo ao vivo",
  "chat.live_video.go_live": "Fazer live",
  "chat.live_video.end": "Encerrar",
  "chat.live_video.ending": "Encerrando…",
  "chat.live_video.end_title": "Encerrar o vídeo ao vivo?",
  "chat.live_video.end_body":
    "Encerrar mantém a gravação nesta conversa. Descartar pede a todos que estão assistindo para apagá-la.",
  "chat.live_video.discard": "Descartar",
  "chat.live_video.keep": "Continuar transmitindo",
  "chat.live_video.audience_room":
    "Todos no alcance do Bluetooth podem assistir.",
  "chat.live_video.audience_dm": "Só {name} pode assistir.",
  "chat.live_video.nobody": "Ninguém está no alcance para assistir agora.",
  "chat.live_video.quality_low": "Baixa",
  "chat.live_video.quality_medium": "Média",
  "chat.live_video.quality_high": "Alta",
  "chat.live_video.quality_low_hint":
    "Alcança pessoas a vários saltos de distância pelo Bluetooth",
  "chat.live_video.quality_medium_hint":
    "Mais nítida, para quem assiste por Wi-Fi Aware ou pelo mesmo Wi-Fi",
  "chat.live_video.quality_high_hint":
    "A mais nítida, para quem assiste por Wi-Fi Aware ou pelo mesmo Wi-Fi",
  "chat.live_video.quality_needs_wifi": "Precisa de Wi-Fi por perto",
  "chat.live_video.quality_bluetooth_note":
    "Média e Alta precisam de Wi-Fi por perto",
  "chat.live_video.signal_good": "Acompanhando",
  "chat.live_video.signal_weak": "Ficando para trás",
  "chat.live_video.signal_poor": "Lento demais para vídeo, enviando só o som",
  "chat.live_video.mic": "Microfone",
  "chat.live_video.no_sound": "Sem som",
  "chat.live_video.flip": "Trocar de câmera",
  "chat.live_video.camera_lost": "A câmera parou, então a transmissão terminou",
  "chat.live_video.failed": "Não foi possível fazer live",
  "chat.live_video.kept_here":
    "Longo demais para enviar como arquivo. Todos que assistiram ficam com a própria cópia.",
  "chat.voice.lift_lock": "Deslize para cima para gravar sem segurar",
  "chat.voice.live_speaking": "{name} está falando",
  "chat.voice.live_ended": "Encerrado",
  "chat.voice.live_stopped": "Voz ao vivo encerrada",
  "voice.unavailable": "Voz ao vivo indisponível",
  "voice.recording_stopped": "Gravação interrompida",

  // ---- Chats: permissions asked mid-thread ----
  "chat.perm.camera_label": "Acesso à câmera",
  "chat.perm.camera_purpose": "tirar uma foto para enviar",
  "chat.perm.photo_label": "Acesso às fotos",
  "chat.perm.photo_purpose": "escolher uma foto ou um vídeo para enviar",
  "chat.perm.photo_save_purpose": "salvar isto nas suas fotos",
  "chat.perm.mic_label": "Acesso ao microfone",
  "chat.perm.mic_live_purpose": "falar com quem está por perto",
  "chat.perm.mic_note_purpose": "gravar uma nota de voz",
  "chat.perm.video_note_purpose": "gravar uma nota de vídeo",
  "chat.perm.live_video_purpose": "fazer uma transmissão ao vivo",
  "chat.perm.recording_stopped": "Gravação interrompida",
  "chat.perm.record_failed":
    "Não foi possível iniciar a gravação. Confira as permissões do microfone.",

  // ---- Chats: ecash in a thread ----
  "chat.ecash.claimed": "Resgatado",
  "chat.ecash.reclaimed": "Retomado",
  "chat.ecash.locked": "Travado para outra pessoa",
  "chat.ecash.claiming": "Resgatando…",
  "chat.ecash.claim": "Resgatar",
  "chat.ecash.claim_amount": "Resgatar {amount} {unit}",
  "chat.ecash.already_claimed": "Já resgatado",
  "chat.ecash.already_claimed_body":
    "Tudo o que há neste token já está na sua carteira, então nada foi adicionado.",

  // ---- Chats: channel info ----
  "chat.info.courier_desc": "Entregue à malha para levar como der",
  "chat.info.queued_desc":
    "Guardada neste celular até haver uma rota até a pessoa",
  "chat.info.reclaimed": "Retomado",
  "chat.info.reclaimed_desc":
    "Você trouxe este pagamento de volta para sua carteira, então ele não será entregue",
  "chat.info.about": "Sobre",
  "chat.info.group_desc":
    "Um grupo privado. Só os membros conseguem ler, pelo Bluetooth ou pela internet.",
  "chat.info.teleported_desc":
    "Um canal de localização público para esta célula de geohash. Qualquer um na célula, no Airhop ou no bitchat, compartilha ele pela internet. Você está teletransportado, não fisicamente aqui.",
  "chat.info.custom_desc":
    "Um canal personalizado. Qualquer um que saiba o nome pode entrar de qualquer aparelho com Airhop ou bitchat.",
  "chat.info.private_e2ee": "Privado · criptografado de ponta a ponta",
  "chat.info.public_plain": "Público · sem criptografia",
  "chat.info.teleport_privacy":
    "Um lugar para onde você se teletransportou. Alcança todo mundo nesta célula pela internet, e ninguém dentro do alcance do Bluetooth.",
  "chat.info.location_off_privacy":
    "A localização está desligada, então este canal só alcança aparelhos por perto via Bluetooth. Ligue a localização para alcançar a célula da área pela internet.",
  "chat.info.invite_privacy":
    "Só quem você convidar pelo link consegue ler. Ele fica escondido de todo o resto, até dos pares por perto.",
  "chat.info.public_privacy":
    "Qualquer um que entrar consegue ler toda mensagem. Use uma mensagem direta para conversa privada; as diretas são criptografadas de ponta a ponta.",
  "chat.info.remove_member": "Remover o membro",
  "chat.info.remove_member_body":
    "Remover {name} do grupo? A chave do grupo é trocada para que a pessoa não consiga mais ler as mensagens novas.",
  "chat.info.message_member": "Escrever para {name}",
  "chat.info.remove_member_a11y": "Remover {name}",
  "chat.info.no_addable":
    "Nenhum par acessível para adicionar. Os membros precisam estar por perto.",
  "chat.info.teleported_tag": "{level}  ·  teletransportado",
  "chat.info.active": "Ativo",
  "chat.info.members": "Membros",
  "chat.info.bookmark": "Salvar este lugar",
  "chat.info.remove_bookmark": "Tirar dos salvos",
  "chat.info.default_notice":
    "Não dá para sair dos canais padrão. Eles fazem parte do protocolo de malha do Airhop.",
  "chat.info.custom_channel": "Canal personalizado",
  "chat.info.geohash": "Geohash",
  "chat.info.copy_geohash": "Copiar o geohash",
  "chat.info.relays": "Relays",
  "chat.info.show_relays": "Mostrar os relays que carregam este canal",
  "chat.info.relay_custom": "personalizado",
  "chat.info.relays_none": "Nenhum. Esta célula está só no Bluetooth agora.",
  "chat.info.search_members": "Buscar membros",
  "chat.info.search_members_placeholder": "Buscar membros…",
  "chat.info.teleported": "Teletransportado",
  "chat.info.creator": "Quem criou",
  "chat.info.no_matches": "Nenhum resultado",
  "chat.info.no_one_here": "Ninguém aqui ainda",
  "chat.info.add_members": "Adicionar membros",
  "chat.info.add_selected": "Adicionar os membros selecionados",
  "chat.info.add": "Adicionar",
  "chat.info.leave_group": "Sair do grupo",
  "chat.info.leave_channel": "Sair do canal",
  "chat.info.leave": "Sair",

  // ---- Chats: contact info ----
  "chat.contact.chatting_since": "Conversando desde {date}",
  "chat.contact.verified_since": "Verificado desde {date}",
  "chat.contact.anonymous": "Anônimo",
  "chat.contact.anonymous_desc":
    "Um pseudônimo de geohash sem identidade duradoura para verificar",
  "chat.contact.verified": "Verificado",
  "chat.contact.verified_desc": "Você escaneou o código QR da pessoa",
  "chat.contact.verified_desc_compared": "Vocês compararam os códigos",
  "chat.contact.not_verified": "Não verificado",
  "chat.contact.not_verified_desc":
    "Escaneie o código da pessoa, ou comparem um numa ligação, para confirmar que é mesmo ela",
  "chat.contact.e2ee": "Criptografado de ponta a ponta",
  "chat.contact.e2ee_nostr":
    "Embrulhado pelo NIP-17, então os relays não conseguem ler",
  "chat.contact.e2ee_mesh":
    "Noise XX, mais Double Ratchet entre aparelhos com Airhop",
  "chat.contact.copy_nostr": "Copiar a chave pública Nostr",
  "chat.contact.nostr_key": "Chave pública Nostr",
  "chat.contact.cell_key_note":
    "Esta chave pertence à área em que vocês se encontraram. Ela muda se um de vocês se mover, e a conversa termina junto. Troquem contatos para continuarem conversando de qualquer lugar.",
  "chat.contact.peer_name": "Nome do par",
  "chat.contact.peer_id": "ID de par",
  "chat.contact.rename": "Renomear",
  "chat.contact.rename_needs_contact":
    "Você pode renomear pessoas de quem tem as chaves. Troquem cartões de contato primeiro, e aí isto vira um nome que só você vê.",
  "chat.contact.rename_needs_keys":
    "Ainda não há chaves deste contato. Escreva para a pessoa, ou escaneie o código dela, e você poderá dar um nome que só você vê.",
  "chat.contact.renamed_by_you": "O nome que você deu",
  "chat.contact.copy_peer_id": "Copiar o ID de par",
  "chat.contact.verify": "Verificar o contato",
  "chat.contact.allow_ring": "Permitir alertas de chamada",
  "chat.contact.allow_ring_desc":
    "Deixe que façam seu telefone tocar para chamar sua atenção, mesmo que esta conversa esteja silenciada. O modo silencioso e o Não perturbe continuam valendo.",
  "chat.contact.allow_ring_needs_keys":
    "Ainda não há chaves deste contato. Escreva para a pessoa, ou escaneie o código dela, para permitir que ela chame você.",
  "chat.contact.allow_ring_master_off":
    "Ninguém pode fazer seu telefone tocar até você ativar {setting} em Configurações.",
  "chat.contact.ring_action": "Chamar",
  "chat.contact.ringing": "Chamando…",
  "chat.contact.ring_hint_nearby":
    "Chamar só funciona enquanto estão por perto",
  "chat.contact.ring_hint_not_allowed":
    "A pessoa não permitiu que você a chame",
  "chat.contact.ring_hint_snoozed": "A pessoa adiou as chamadas por enquanto",
  "chat.contact.ring_hint_too_soon": "A pessoa foi chamada há pouco",
  "chat.contact.ring_hint_again_in": "Chamar de novo em {time}",

  // ---- Chats: bulletin board notices ----
  "chat.notices.title": "Avisos",
  "chat.notices.post_area": "Publicar um aviso nesta área",
  "chat.notices.post_mesh": "Publicar um aviso na malha",
  "chat.notices.mark_urgent": "Marcar como urgente",
  "chat.notices.post": "Publicar o aviso",
  "chat.notices.post_short": "Publicar",
  "chat.notices.delete": "Excluir o aviso",
  "chat.notices.delete_title": "Excluir este aviso?",
  "chat.notices.delete_body":
    "Todos que o têm vão receber um pedido para removê-lo. Não dá para desfazer.",
  "chat.notices.permanent": "Permanente",
  "chat.notices.fades_soon": "some logo",
  "chat.notices.1_hour": "1 hora",
  "chat.notices.6_hours": "6 horas",
  "chat.notices.24_hours": "24 horas",
  "chat.notices.7_days": "7 dias",
  "chat.notices.fading": "sumindo",
  "chat.notices.scope_geo": "Geo",
  "chat.notices.scope_mesh": "Malha",
  "chat.notices.urgent_short": "Urgente",
  "chat.notices.permanent_warning":
    "Nunca some. É público, está preso a esta área, e você não pode retirar.",
  "chat.notices.none":
    "Nenhum aviso ainda. Publique um para ficar aqui para os outros.",

  // ---- Chats: search results ----
  "chat.search.photos": "Fotos",
  "chat.search.videos": "Vídeos",
  "chat.search.audio": "Áudio",
  "chat.search.documents": "Documentos",
  "chat.search.links": "Links",
  "chat.search.ecash": "Ecash",
  "chat.search.filter_by": "Filtrar por {filter}",
  "chat.search.no_photos": "Ainda não há fotos",
  "chat.search.no_videos": "Ainda não há vídeos",
  "chat.search.no_audio": "Ainda não há áudio",
  "chat.search.no_documents": "Ainda não há documentos",
  "chat.search.no_links": "Ainda não há links",
  "chat.search.no_ecash": "Ainda não há ecash",
  "chat.search.no_photos_matching": "Nenhuma foto corresponde a “{query}”",
  "chat.search.no_videos_matching": "Nenhum vídeo corresponde a “{query}”",
  "chat.search.no_audio_matching": "Nenhum áudio corresponde a “{query}”",
  "chat.search.no_documents_matching":
    "Nenhum documento corresponde a “{query}”",
  "chat.search.no_links_matching": "Nenhum link corresponde a “{query}”",
  "chat.search.no_ecash_matching": "Nenhum ecash corresponde a “{query}”",
  "chat.search.result_a11y": "{chat}, {kind} de {sender}",
  "chat.search.result_mine_a11y": "{chat}, {kind} que você enviou",
  "chat.search.section_chats": "Conversas",
  "chat.search.section_messages": "Mensagens",
  "chat.search.section_notices": "Avisos",
  "chat.search.hint":
    "Busque mensagens e conversas, ou escolha um filtro acima.",
  "chat.search.no_results": "Nenhum resultado para “{query}”",
  "chat.search.open_chat": "Abrir {name}",
  "chat.search.message_a11y": "{chat}, mensagem de {sender}: {snippet}",
  "chat.search.message_mine_a11y": "{chat}, sua mensagem: {snippet}",
  "chat.search.notice_a11y": "Aviso em {chat} de {author}: {snippet}",
  "chat.search.urgent": "Urgente ·",

  // ---- Chats: notification center ----
  "chat.notif.mark_all_read": "Marcar tudo como lido",
  "chat.notif.clear_list": "Limpar a lista",
  "chat.notif.title": "Notificações",
  "chat.notif.clear_short": "Limpar",
  "chat.notif.close": "Fechar as notificações",
  "chat.notif.none": "Nenhuma notificação ainda",
  "chat.notif.none_desc":
    "Mensagens, menções e avisos dos seus canais e conversas aparecem aqui.",
  "chat.notif.new": "Novo",
  "chat.notif.notice_in": "aviso em {channel}",
  "chat.notif.in_room": "em {room}",

  // ---- Chats: forward ----
  "chat.forward.title": "Encaminhar para…",
  "chat.forward.to": "Encaminhar para {name}",
  "chat.forward.cant_send_here": "Não dá para encaminhar aqui",
  "chat.forward.cant_send_to": "Não dá para encaminhar para {name}",
  "chat.forward.too_long_for_dm":
    "Longa demais para uma mensagem direta. Encaminhe para um canal ou grupo.",
  "chat.forward.too_long_for_public":
    "Longo demais para uma sala pública, onde seria ocultado como spam. Encaminhe para um grupo.",
  "chat.forward.channels": "Canais",
  "chat.forward.groups": "Grupos",
  "chat.forward.locations": "Localizações",
  "chat.forward.dms": "Mensagens diretas",
  "chat.forward.none": "Nenhuma outra conversa ainda",
  "chat.forward.app_row": "Não encaminhado",
  "chat.forward.app_row_body":
    "Esta linha é do Airhop, não de uma pessoa, então não há nada para encaminhar.",
  "chat.forward.has_ecash":
    "Isto contém ecash, e quem resgatar primeiro fica com o dinheiro, então não é encaminhado.",
  "chat.forward.public_title": "Encaminhar para {name}?",
  "chat.forward.public_mesh_body":
    "Qualquer pessoa por perto poderá ler lá, e não dá para voltar atrás.",
  "chat.forward.public_geo_body":
    "Qualquer pessoa nesta área poderá ler lá, inclusive em relays públicos da internet, e não dá para voltar atrás.",

  // ---- Mesh: status banner ----
  "mesh.banner.starting": "Iniciando a malha…",
  "mesh.banner.no_bluetooth": "Sem Bluetooth neste aparelho · só internet",
  "mesh.banner.bluetooth_off": "Bluetooth desligado · malha indisponível",
  "mesh.banner.bluetooth_off_wifi":
    "Bluetooth desligado · malha funcionando por Wi-Fi",
  "mesh.banner.permission_needed": "É preciso a permissão de Bluetooth",
  "mesh.banner.blocked": "Bluetooth bloqueado · libere nas configurações",
  "mesh.banner.advertising_unsupported":
    "Este celular enxerga os outros, mas não pode ser descoberto",
  "mesh.banner.paused": "Malha pausada · você está ausente",
  "mesh.banner.location_off":
    "Localização desligada · canais de localização só alcançam quem está perto",
  "mesh.banner.battery_saver":
    "Economia de bateria · varredura menos frequente",
  "mesh.banner.wipe_incomplete":
    "Limpeza incompleta · pode ter sobrado algum dado; reabrir tenta de novo",
  "mesh.banner.identity_elsewhere":
    "Sua identidade também está em outro celular · apague o que você não usa",
  "mesh.banner.wifi_off":
    "Wi-Fi desligado · arquivos grandes saem mais devagar",
  "mesh.banner.clock_skew":
    "O relógio deste celular está errado · deixe a data e a hora no automático",
  "mesh.banner.internet_off": "Internet desligada · só Bluetooth",
  "mesh.banner.relaying": "Nenhum par por perto · repassando via Nostr",
  "mesh.banner.tor": "Tor ligado · tráfego de internet roteado",
  "mesh.banner.tor_starting": "Iniciando o Tor · conectando",
  "mesh.banner.tor_blocked":
    "O Tor não conseguiu conectar · a malha continua funcionando",
  "mesh.banner.gateway":
    "Ponte de internet ligada · repassando para os pares próximos",
  "mesh.banner.bridge": "Ponte de malha ligada · conversa pública conectada",
  "mesh.banner.background_limits":
    "O {brand} pode pausar a malha em segundo plano",
  "mesh.banner.action.turn_on": "Ligar",
  "mesh.banner.action.allow": "Permitir",
  "mesh.banner.action.resume": "Retomar",
  "mesh.banner.action.fix": "Resolver",
  "mesh.banner.hint.resume": "Inicia a malha de novo",
  "mesh.banner.hint.enable_bluetooth": "Pede ao Android para ligar o Bluetooth",
  "mesh.banner.hint.app_settings":
    "Abre as permissões do Airhop nas configurações do sistema",
  "mesh.banner.hint.battery_settings":
    "Abre as configurações de atividade em segundo plano deste celular",
  "mesh.banner.hint.tor_settings": "Abre as configurações do Tor no Airhop",
  "mesh.banner.hint.enable_location":
    "Pede acesso à localização ou explica como permitir nas configurações",
  "mesh.banner.dismiss": "Dispensar: {label}",
  "mesh.banner.action_a11y": "{action}: {banner}",
  "mesh.banner.hint.dismiss": "Esconde este aviso de vez",

  // ---- Mesh: radar ----
  "mesh.radar.scanning": "Procurando pares por perto…",
  "mesh.radar.starting": "Iniciando a malha…",
  "mesh.radar.no_bluetooth": "Este aparelho não tem Bluetooth",
  "mesh.radar.bluetooth_off": "Bluetooth desligado · sem varredura",
  "mesh.radar.permission_needed": "É preciso a permissão de Bluetooth",
  "mesh.radar.blocked": "Bluetooth bloqueado",
  "mesh.radar.hint_rings":
    "Os anéis mostram a força do sinal BLE, não a distância",
  "mesh.radar.hint_checking": "Verificando o Bluetooth e as permissões",
  "mesh.radar.hint_internet": "As mensagens continuam viajando pela internet",
  "mesh.radar.hint_turn_on": "Ligue o Bluetooth para descobrir pares",
  "mesh.radar.hint_allow": "Libere o Bluetooth para descobrir pares",
  "mesh.radar.hint_allow_settings":
    "Libere o Bluetooth nas configurações para descobrir pares",
  "mesh.radar.signal_strong": "Forte",
  "mesh.radar.signal_medium": "Médio",
  "mesh.radar.signal_weak": "Fraco",
  "mesh.radar.you_center": "Você, no centro da malha",
  "mesh.radar.sonar_hint":
    "Toca uma varredura de sonar. A busca já é contínua.",
  "mesh.radar.paused": "Malha pausada · você está ausente",
  "mesh.radar.ring_hint":
    "A posição do anel reflete a força do sinal, não a distância",
  "mesh.radar.set_online":
    "Deixe seu status como Online no perfil para descobrir pares",
  "mesh.radar.peer_in_range": "{name}, ao alcance",
  "mesh.radar.peer_recent": "{name}, visto há pouco",
  "mesh.radar.relay_in_range": "{name}, nó repetidor, ao alcance",
  "mesh.radar.relay_recent": "{name}, nó repetidor, visto há pouco",
  "mesh.radar.peer_hint": "Abre as opções para escrever ou pagar este par",

  // ---- Mesh: peer list ----
  "mesh.peer.none": "Nenhum par por perto",
  "mesh.peer.none_desc":
    "Outros aparelhos com Airhop ou bitchat dentro do alcance do Bluetooth aparecem aqui.",
  "mesh.peer.id_copied": "ID de par copiado",
  "mesh.peer.copy_id": "Copiar o ID de par",
  "mesh.peer.their_name": "Atende por {name}",
  "mesh.peer.in_range": "Ao alcance",
  "mesh.peer.relay": "Nó repetidor",
  "mesh.peer.relay_body":
    "Um rádio que alguém deixou ligado para ampliar a malha. Ele carrega mensagens que não consegue ler. Não há ninguém aqui para quem escrever.",
  "mesh.peer.relay_firmware": "Firmware {version}",
  "mesh.peer.relay_named": "{name}, nó repetidor",
  "mesh.peer.send_dm": "Enviar uma mensagem direta",
  "mesh.peer.message": "Mensagem",
  "mesh.peer.send_sats": "Enviar ecash",
  "mesh.peer.view_peer_online": "Ver o par {name}, online",
  "mesh.peer.view_relay_online": "Ver o par {name}, online, nó repetidor",
  "mesh.peer.last_seen_at": "Visto por último {ago}",
  "mesh.peer.direct": "Conexão direta",
  "mesh.peer.check_distance": "Conferir a distância",
  "mesh.peer.checking": "Conferindo",
  "mesh.peer.no_reply": "Sem resposta",
  "mesh.peer.no_reply_hint":
    "Pode ser que tenham se afastado, ou que o app deles não responda",
  "mesh.peer.rtt": "{ms} ms",

  // ---- Mesh: coverage level names ----
  "mesh.level.region": "Região",
  "mesh.level.province": "Estado",
  "mesh.level.city": "Cidade",
  "mesh.level.neighborhood": "Bairro",
  "mesh.level.block": "Quadra",
  "mesh.level.building": "Prédio",

  // ---- Wallet: balance and quick actions ----
  "wallet.balance.spendable": "Disponível",
  "wallet.balance.unit_hint": "Alterna entre satoshis e bitcoin",
  "wallet.balance.a11y": "Saldo {value} {unit}",
  "wallet.balance.locked":
    "O armazenamento da carteira está trancado. Seu ecash fica num arquivo criptografado cuja chave vive no chaveiro do aparelho, e não foi possível abri-lo. Desbloqueie o aparelho e abra o Airhop de novo.",
  "wallet.balance.tor_blocked":
    "O Tor está ligado, então os pedidos à casa de emissão estão bloqueados: eles sairiam pela rede aberta e ligariam seu IP ao seu ecash. Enviar e receber pela malha continua funcionando. Para alcançar as casas de emissão mesmo assim, ative {setting} em Configurações.",
  "wallet.balance.offline":
    "Offline. Você ainda pode pagar pessoas por perto e enviar tokens.",
  "wallet.balance.internet_off":
    "A internet está desligada, então a carteira só funciona por perto. Ative {setting} em Configurações para alcançar as casas de emissão.",
  "wallet.balance.unconfirmed_note":
    "{amount} ainda não confirmados com a casa de emissão",
  "wallet.balance.reserved_note":
    "{amount} reservados para um envio em andamento",
  "wallet.balance.other_mint_note":
    "{amount} numa conta de outra casa de emissão",
  "wallet.balance.test_mint_note":
    "Inclui dinheiro de brincadeira de uma casa de emissão de teste. Não é bitcoin e não dá para sacar.",
  "wallet.token": "Token",
  "wallet.action.send_disabled":
    "Enviar um token de ecash, indisponível com saldo zerado",
  "wallet.action.scan": "Escanear",
  "wallet.action.scan_a11y": "Escanear um token, uma fatura ou um npub",
  "wallet.choose.paste": "Colar um token",
  "wallet.choose.paste_desc": "Funciona offline",
  "wallet.choose.scan": "Escanear um código QR",
  "wallet.choose.scan_desc": "Um token Cashu de qualquer carteira",
  "wallet.choose.topup": "Recarregar via Lightning",
  "wallet.choose.topup_desc": "Pague uma fatura de qualquer carteira Lightning",
  "wallet.choose.token": "Criar um token",
  "wallet.choose.token_desc":
    "Compartilhe ou mostre um código QR, mesmo offline",
  "wallet.choose.zap": "Enviar um zap para um contato no Nostr",
  "wallet.choose.zap_desc": "Para o npub da pessoa, pela internet",
  "wallet.choose.invoice": "Pagar uma fatura Lightning",
  "wallet.choose.invoice_desc": "Saque para qualquer carteira Lightning",
  "wallet.choose.tor_paused": "Pausado enquanto o Tor está ligado",
  "wallet.choose.offline": "Precisa de internet",
  "wallet.choose.internet_off": "Internet desligada",
  "wallet.choose.needs_mint": "Adicione uma casa de emissão primeiro",

  // ---- Wallet: send ----
  "wallet.send.build_failed": "Não foi possível montar o token",
  "wallet.send.unverified_note":
    "Parte deste pagamento é ecash que a casa de emissão ainda não confirmou.",
  "wallet.send.title": "Enviar ecash",
  "wallet.send.amount_in": "Valor em {unit}",
  "wallet.send.body":
    "Montado offline a partir do ecash que você já tem. Nada sai do seu saldo em definitivo até você confirmar que o token chegou.",
  "wallet.send.fee_note":
    "{spend} {unit} saem do seu saldo; os {fee} a mais cobrem a taxa da casa de emissão que a pessoa pagaria",
  "wallet.send.qr_too_big":
    "Este token está dividido em moedas demais para caber num código QR. Compartilhe ou copie, ou atualize na casa de emissão para juntá-las.",
  "wallet.send.bearer_note":
    "Quem tiver esta sequência é dono do dinheiro. As moedas estão reservadas, não gastas: se ela não chegar a ninguém, você pode retomá-las em Atividade.",
  "wallet.send.qr_too_big_short":
    "Este token está dividido em moedas demais para caber num código QR. Compartilhe ou copie.",
  "wallet.send.scan_note":
    "Peça para a pessoa escanear isto da carteira dela. Continua retomável até você marcar como recebido.",
  "wallet.send.mesh_note":
    "O token sai como uma mensagem direta criptografada pela malha. Não precisa de internet.",
  "wallet.send.no_peers_note":
    "Abra a aba Malha para achar aparelhos por perto, ou compartilhe o token de outro jeito.",
  "wallet.send.send_to": "Enviar para {name}",
  "wallet.send.memo": "Recado (opcional, viaja com o token)",
  "wallet.send.building": "Montando…",
  "wallet.send.build": "Montar o token",
  "wallet.send.inexact_body":
    "Suas moedas não formam exatamente {amount} {unit} offline. O menor token que dá para montar é de {spend} {unit}, e offline não existe troco: os {extra} {unit} a mais vão para quem receber.\n\nAtualizar na casa de emissão com internet dividiria suas moedas em valores que dão a conta exata.",
  "wallet.send.send_amount": "Enviar {amount}",
  "wallet.send.sent_to": "{amount} {unit} enviados para {name}",
  "wallet.send.sent_to_body":
    "{route} Continua retomável em Atividade até você confirmar que a pessoa recebeu, ou até a casa de emissão avisar que o token foi resgatado.",
  "wallet.send.copy_token": "Copiar o token",
  "wallet.send.share_token": "Compartilhar o token",
  "wallet.send.open_in_wallet": "Abrir este token em outra carteira",
  "wallet.send.open_in_wallet_short": "Abrir numa carteira",
  "wallet.send.to_peer": "Enviar o token para um par por perto",
  "wallet.send.to_peer_short": "Enviar para um par",
  "wallet.send.mark_delivered": "Marcar como recebido",
  "wallet.send.they_got_it": "A pessoa recebeu",
  "wallet.send.keep_pending": "Deixar este envio pendente",
  "wallet.send.decide_later": "Decidir depois",
  "wallet.send.no_peers": "Nenhum par ao alcance",

  // ---- Wallet: receive ----
  "wallet.receive.own_payment": "Este é o seu próprio pagamento",
  "wallet.receive.own_payment_body":
    "Estas moedas ainda estão reservadas para um envio que você não fechou, então não há o que resgatar. Use Retomar nesse pagamento para devolvê-las direto ao seu saldo.",
  "wallet.receive.already_have": "Já está na sua carteira",
  "wallet.receive.already_have_body":
    "Tudo o que há neste token já está guardado aqui, então nada foi adicionado. Os saldos não mudaram.",
  "wallet.receive.claiming": "Ainda aguardando a casa de emissão",
  "wallet.receive.claiming_body":
    "Um resgate anterior deste token ainda não foi confirmado pela casa de emissão, então nada novo foi enviado. A carteira resolve isso automaticamente. Se a casa de emissão nunca o recebeu, você pode resgatá-lo de novo.",
  "wallet.receive.stored_unconfirmed":
    "Guardado de {mint}, mas ainda não confirmado com a casa de emissão ({reason}).",
  "wallet.receive.offline": "offline",
  "wallet.receive.redeemed_here":
    "Resgatado em {mint}. Este ecash agora é só seu: a cópia de quem enviou não funciona mais.",
  "wallet.receive.memo_quoted": "\n\n“{memo}”",
  "wallet.receive.redeemed_at":
    "Resgatado em {mint}. Agora é seu de forma comprovável: a cópia deste token que quem enviou tem não funciona mais.",
  "wallet.receive.pending_unconfirmed":
    "Guardado de {mint}, mas a casa de emissão ainda não confirmou que não foi gasto. A assinatura confere, então o token é autêntico. Ele é confirmado com a casa de emissão automaticamente assim que você estiver online.",
  "wallet.receive.dleq_ok":
    "A assinatura da casa de emissão confere, então o token é autêntico.",
  "wallet.receive.dleq_warning":
    "Até ser confirmado online, quem enviou poderia em princípio já ter gasto em outro lugar.",
  "wallet.receive.failed": "Não foi possível receber",
  "wallet.receive.title": "Receber ecash",
  "wallet.receive.body":
    "Cole um token Cashu. Online ele é resgatado na casa de emissão na hora; offline ele fica guardado e é confirmado com a casa de emissão automaticamente assim que você voltar a ficar online.",
  "wallet.receive.scan": "Escanear um código QR de ecash",
  "wallet.receive.receiving": "Recebendo…",
  "wallet.receive.paste": "Colar da área de transferência",
  "wallet.receive.trust_mint_body":
    "Adicione {mint} só se você confiar em quem a administra: uma casa de emissão guarda o Bitcoin que lastreia seu ecash. Adicioná-la precisa de internet uma vez; depois disso, os tokens dela podem ser recebidos offline.",

  // ---- Wallet: zap ----
  "wallet.nutzap.received_title": "+{amount} {unit}",
  "wallet.nutzap.received_body":
    "Nutzap recebido de {from}… e resgatado na sua carteira.",
  "wallet.zap.title": "Mandar um zap para uma identidade do Nostr",
  "wallet.zap.not_npub": "não é um npub",
  "wallet.zap.bad_key": "chave errada",
  "wallet.zap.invalid_pubkey": "Chave pública inválida",
  "wallet.zap.invalid_pubkey_body":
    "Digite um npub1… ou uma chave pública do Nostr em hexadecimal de 64 caracteres.",
  "wallet.zap.sent": "Nutzap enviado",
  "wallet.zap.body":
    "Se a pessoa publicar informações de nutzap do NIP-61, o ecash fica travado na chave dela para que mais ninguém possa gastar, e não dá para retomar. Se não, ele vai como um token retomável. Você será avisado do que aconteceu.",
  "wallet.zap.contact": "Mandar um zap para {name}",
  "wallet.zap.pubkey_placeholder": "npub1… ou hexadecimal de 64 caracteres",
  "wallet.zap.sending": "Enviando…",
  "wallet.nostr.copied_body":
    "Dê isto para alguém e a pessoa poderá mandar um zap do Airhop ou de qualquer outra carteira Nostr, sem precisar de Bluetooth.",
  "wallet.nostr.copy_key": "Copie sua chave Nostr para que possam mandar zaps",
  "wallet.nostr.your_key": "Sua chave Nostr",

  // ---- Wallet: mints ----
  "wallet.mint.added": "Casa de emissão adicionada",
  "wallet.mint.add_failed": "Não foi possível adicionar a casa de emissão",
  "wallet.mint.added_named": "{name} adicionada",
  "wallet.mint.added_body":
    "{mint} emite {units}. As chaves dela estão guardadas neste aparelho, então os tokens dela já podem ser verificados mesmo sem internet.",
  "wallet.mint.remove_plain":
    "Remover {mint} da sua carteira? As chaves guardadas vão junto, então os tokens dela não poderão mais ser verificados offline.",
  "wallet.mint.remove_holdings":
    "{mint} guarda:\n{holdings}\nRemovê-la apaga tudo isso deste aparelho. Saque ou envie antes.",
  "wallet.mint.title": "Casas de emissão",
  "wallet.mint.none_desc":
    "A casa de emissão emite e resgata seu ecash. Adicione uma para recarregar via Lightning ou aceitar os tokens dela.",
  "wallet.mint.add": "Adicionar uma casa de emissão",
  "wallet.mint.add_body":
    "Uma casa de emissão guarda o Bitcoin que lastreia seu ecash, então escolha uma em que você confiaria o saldo que mantiver lá. A URL é conferida antes de salvar. Rode a sua com o Nutshell se preferir não confiar em ninguém.",
  "wallet.mint.consolidate_body":
    "Um token só pode citar uma casa de emissão, então um saldo espalhado por várias não consegue pagar um valor maior do que o que a maior delas guarda. O Airhop pode mover: cada uma das outras paga uma fatura Lightning emitida pela que você escolher. Custa uma pequena taxa de roteamento e precisa de internet.",
  "wallet.mint.add_short": "Adicionar",
  "wallet.mint.checking": "Conferindo…",
  "wallet.mint.remove_with_balance": "Remover uma casa de emissão com saldo?",
  "wallet.mint.remove": "Remover a casa de emissão",
  "wallet.mint.delete_anyway": "Excluir assim mesmo",
  "wallet.mint.consolidate": "Mover todos os saldos para uma casa de emissão",
  "wallet.mint.confirm_with": "Verificar o saldo com {mint}",
  "wallet.mint.available_amount": "{amount} {unit} disponíveis",
  "wallet.mint.move_everything_to": "Mover tudo para {mint}",
  "wallet.mint.consolidate_title": "Mover para uma casa de emissão",
  "wallet.mint.moving": "Movendo…",
  "wallet.mint.move": "Mover",
  "wallet.mint.moved": "Movido",
  "wallet.mint.moved_body":
    "{amount} {unit} estão agora em {mint}, depois de {fees} {unit} em taxas de roteamento Lightning.",
  "wallet.mint.nothing_moved": "Nada foi movido",
  "wallet.mint.move_pending": "A caminho",
  "wallet.mint.deposit_pending":
    "{amount} {unit} saíram de {mint} e estão a caminho de {target}. Chegam assim que a transferência for resgatada, e a carteira continua tentando.",
  "wallet.mint.destination": "· destino",
  "wallet.mint.will_move": "· será movido",
  "wallet.mint.issued_by": "Emitido por",
  "wallet.mint.test_badge": "Teste",

  // ---- Wallet: Lightning ----
  "wallet.ln.deposit_memo": "Recarga da carteira Airhop",
  "wallet.ln.invoice_failed": "Não foi possível criar a fatura",
  "wallet.ln.price_failed": "Não foi possível calcular o valor desta fatura",
  "wallet.ln.paid": "Paga",
  "wallet.ln.deposit_credited":
    "Fatura paga e {amount} {unit} emitidos por {mint}. Este saldo está confirmado: você pode gastar offline na hora.",
  "wallet.ln.withdrawn":
    "{amount} {unit} pagos por Lightning. A casa de emissão cobrou {fee} {unit} em taxas de roteamento.",
  "wallet.ln.withdrawn_with_change":
    "{amount} {unit} pagos por Lightning. A casa de emissão cobrou {fee} {unit} em taxas de roteamento e devolveu {change} {unit} da reserva ao seu saldo.",
  "wallet.ln.payment_failed": "O pagamento falhou",
  "wallet.ln.deposit_body":
    "A casa de emissão te dá uma fatura. Pague por qualquer carteira Lightning e os sats voltam como ecash que você gasta offline.",
  "wallet.ln.pay_invoice_for":
    "Pague esta fatura de {amount} {unit}. A carteira está de olho no pagamento e vai emitir seu ecash automaticamente.",
  "wallet.ln.expired_body":
    "Esta fatura venceu. Se você já pagou, o saldo é creditado automaticamente.",
  "wallet.ln.waiting_expires": "Aguardando o pagamento · vence em {countdown}",
  "wallet.ln.withdraw_body":
    "Cole uma fatura bolt11 e a casa de emissão paga com o seu ecash. Primeiro você recebe a cotação da reserva de roteamento; o que o roteamento não usar volta ao seu saldo.",
  "wallet.ln.up_to": "até {amount} {unit}",
  "wallet.ln.amount_unit": "{amount} {unit}",
  "wallet.ln.pay_amount": "Pagar {amount} {unit}",
  "wallet.ln.deposit_title": "Recarregar via Lightning",
  "wallet.ln.amount_placeholder": "Valor em sats",
  "wallet.ln.requesting": "Solicitando…",
  "wallet.ln.get_invoice": "Obter uma fatura",
  "wallet.ln.copy_invoice": "Copiar a fatura",
  "wallet.ln.open_wallet": "Abrir numa carteira Lightning",
  "wallet.ln.open_wallet_short": "Abrir numa carteira",
  "wallet.ln.waiting": "Aguardando o pagamento…",
  "wallet.ln.new_invoice": "Criar uma fatura nova",
  "wallet.ln.new_invoice_short": "Nova fatura",
  "wallet.ln.withdraw_title": "Sacar para a Lightning",
  "wallet.ln.scan_invoice": "Escanear o código QR de uma fatura Lightning",
  "wallet.ln.paid_from": "Pago de",
  "wallet.ln.invoice": "Fatura",
  "wallet.ln.routing_reserve": "Reserva de roteamento",
  "wallet.ln.reserved": "Reservado do saldo",
  "wallet.ln.paying": "Pagando…",
  "wallet.ln.get_quote": "Obter uma cotação",

  // ---- Wallet: recovery phrase ----
  "wallet.backup.setup_failed": "Não foi possível configurar o backup",
  "wallet.backup.on": "Backup ligado",
  "wallet.backup.on_body":
    "Seu saldo já pode ser reconstruído a partir daquelas doze palavras.\n\nTudo o que outra pessoa te deu fica fora da frase até você atualizar na casa de emissão, e a recuperação precisa da sua lista de casas de emissão, então anote junto com as palavras.",
  "wallet.backup.no_phrase": "Nenhuma frase guardada",
  "wallet.backup.no_phrase_body":
    "Não foi possível ler a frase de recuperação no chaveiro do aparelho. Desbloqueie o aparelho e tente de novo.",
  "wallet.backup.replace_title": "Substituir sua frase atual?",
  "wallet.backup.replace_body":
    "Você já tem uma frase de recuperação. Restaurar outra substitui a atual. As moedas já cobertas pela frase antiga continuam gastáveis neste aparelho, mas deixam de ser restauráveis, então confira se as palavras antigas estão anotadas antes de continuar.",
  "wallet.backup.replace": "Substituir",
  "wallet.backup.replace_unseen_body":
    "Esta carteira já tem uma frase de recuperação, criada para você na configuração, e suas moedas foram criadas com ela. Restaurar outra frase a substitui para sempre. As moedas continuam gastáveis neste aparelho e passam para a nova frase na próxima atualização de cada casa de emissão.",
  "wallet.backup.invalid_phrase": "Essa frase não é válida",
  "wallet.backup.invalid_phrase_body":
    "A frase tem uma soma de verificação embutida e esta não passa. Procure uma palavra digitada errado, faltando ou trocada de lugar.",
  "wallet.backup.not_bip39":
    "Estas não são palavras BIP-39: {words}. Confira a grafia.",
  "wallet.backup.add_mint_first": "Adicione antes uma casa de emissão",
  "wallet.backup.add_mint_first_body":
    "A recuperação funciona perguntando a uma casa de emissão quais moedas ela assinou para você, então ela precisa saber a quem perguntar. Adicione as que você usava e depois restaure.",
  "wallet.backup.restore_failed": "A restauração falhou",
  "wallet.backup.phrase": "Frase de recuperação",
  "wallet.backup.auth_prompt":
    "Confirme que é você para mostrar sua frase de recuperação",
  "wallet.backup.state_unconfirmed": "Backup ligado mas não confirmado",
  "wallet.backup.state_off": "Backup desligado",
  "wallet.backup.badge_on": "Ligado",
  "wallet.backup.badge_unconfirmed": "Não confirmado",
  "wallet.backup.badge_off": "Desligado",
  "wallet.backup.view": "Ver a frase de recuperação",
  "wallet.backup.setup": "Configurar uma frase de recuperação",
  "wallet.backup.view_short": "Ver a frase",
  "wallet.backup.setup_short": "Configurar",
  "wallet.backup.restore":
    "Restaurar uma carteira a partir de uma frase de recuperação",
  "wallet.backup.restore_short": "Restaurar",
  "wallet.backup.setup_title": "Configurar uma frase de recuperação",
  "wallet.backup.on_body_short":
    "Seu saldo pode ser reconstruído num aparelho novo a partir das suas doze palavras.",
  "wallet.backup.unconfirmed_body":
    "Você nunca confirmou ter uma cópia escrita. No momento as palavras existem só neste celular, que é justamente aquilo a que um backup deveria sobreviver. Veja a frase e anote.",
  "wallet.backup.not_covered":
    "{amount} ainda não estão cobertos. As moedas que te deram carregam os segredos de quem enviou, então só entram sob a sua frase depois de trocadas. Atualize uma casa de emissão para protegê-las.",
  "wallet.backup.off_body":
    "Seu ecash existe só neste celular. Se você perdê-lo, ninguém recupera o dinheiro, nem você. Uma frase de recuperação são doze palavras capazes de reconstruir seu saldo em qualquer lugar.",
  "wallet.backup.about_to_see":
    "Você está prestes a ver doze palavras. Elas são o dinheiro.",
  "wallet.backup.exact_order":
    "Doze palavras, exatamente nesta ordem. Quem as tiver, tem seu saldo.",
  "wallet.backup.verify_body":
    "Uma frase que ninguém anotou é pior do que frase nenhuma, porque parece uma rede de proteção que não existe. Duas palavras para confirmar.",
  "wallet.backup.verify_mismatch": "Não confere. Confira sua cópia escrita.",
  "wallet.backup.restore_body":
    "Digite as doze palavras. O Airhop deriva suas moedas de novo e pergunta a cada casa de emissão quais delas assinou, então o saldo volta dos registros que ela mantém.",
  "wallet.backup.warn_secret":
    "Qualquer um que leia pode levar seu saldo. Não tire print e não guarde neste celular.",
  "wallet.backup.warn_paper":
    "Escreva no papel e guarde em lugar seguro. O Airhop não consegue mostrar de novo se o celular sumir.",
  "wallet.backup.warn_scope":
    "Elas reconstroem só o seu ecash. Sua identidade, suas conversas e seus contatos não estão cobertos.",
  "wallet.backup.warn_mints":
    "A recuperação precisa perguntar a uma casa de emissão quais moedas ela assinou, então anote sua lista de casas de emissão junto com as palavras.",
  "wallet.backup.preparing": "Preparando…",
  "wallet.backup.show_phrase": "Mostrar minha frase",
  "wallet.backup.your_phrase": "Sua frase de recuperação",
  "wallet.backup.write_down": "Anote estas palavras",
  "wallet.backup.copy_phrase":
    "Copiar a frase de recuperação para a área de transferência",
  "wallet.backup.copy_clipboard": "Copiar para a área de transferência",
  "wallet.backup.written_down": "Já anotei",
  "wallet.backup.check_copy": "Confira sua cópia",
  "wallet.backup.confirm": "Confirmar",
  "wallet.backup.restore_title": "Restaurar de uma frase",
  "wallet.backup.phrase_placeholder": "doze palavras separadas por espaços",
  "wallet.backup.no_mints_yet":
    "Nenhuma casa de emissão adicionada ainda. A recuperação precisa perguntar a uma específica, então adicione antes as que você usava.",
  "wallet.backup.scanning": "Varrendo…",
  "wallet.backup.restore_progress":
    "{mint} · conjunto de chaves {step} de {total}",
  "wallet.backup.will_scan":
    "Serão varridas: {mints}. Uma casa de emissão que você não adicionou nunca é consultada, então o saldo lá fica invisível.",
  "wallet.backup.word_n": "Palavra {position}",
  "wallet.backup.unreachable_mints":
    "Não foi possível alcançar: {mints}. O saldo que estiver lá continua existindo. Tente de novo com uma conexão melhor.",
  "wallet.backup.nothing_recovered":
    "Nada foi recuperado das casas de emissão varridas.",

  // ---- Wallet: pending and activity ----
  "wallet.delivered.title": "Marcar como recebido?",
  "wallet.delivered.body":
    "Isto libera {amount} {unit} em definitivo. Se na verdade nunca chegou, você não vai poder retomar.",
  "wallet.delivered.body_generic":
    "Isto libera em definitivo o valor reservado. Se na verdade nunca chegou, você não vai poder retomar.",
  "wallet.delivered.cancel": "Ainda não",
  "wallet.delivered.confirm": "A pessoa recebeu",
  "wallet.reclaim.title": "Retomar este token?",
  "wallet.reclaim.body":
    "Os {amount} {unit} voltam para o seu saldo, e o token que você entregou para de funcionar assim que a casa de emissão estiver acessível. Se a pessoa resgatar antes disso, o dinheiro fica com ela.",
  "wallet.reclaim.keep": "Deixar pendente",
  "wallet.reclaim.confirm": "Retomar",
  "wallet.reclaim.claimed_title": "A pessoa já resgatou",
  "wallet.reclaim.claimed_body":
    "A casa de emissão informa que este token já foi resgatado, então os {amount} {unit} chegaram até a pessoa e nada voltou para o seu saldo.",
  "wallet.copied.token_body":
    "O token está na sua área de transferência. Ele continua reservado aqui até você marcar como recebido, então dá para colar de novo se a primeira tentativa falhar.",
  "wallet.copied.refused_token_body":
    "O token está na sua área de transferência. Esta carteira não conta mais com ele, então você pode devolvê-lo para quem enviou.",
  "wallet.copied.phrase_body":
    "Cole num gerenciador de senhas e depois limpe a área de transferência. Outros apps conseguem ler, e em algumas configurações ela sincroniza com seus outros aparelhos.",
  "wallet.refresh.failed": "A atualização falhou",
  "wallet.refresh.partly": "Atualizado em parte",
  "wallet.refresh.done": "Atualizado",
  "wallet.refresh.unreachable":
    "Não foi possível alcançar {mints}. Todo o resto está em dia.",
  "wallet.refresh.swapped":
    "{amount} {unit} confirmados e trocados por ecash novo.",
  "wallet.refresh.secured":
    "{amount} {unit} agora estão cobertos pela sua frase de recuperação.",
  "wallet.refresh.refused":
    "{amount} {unit} foram recusados pela casa de emissão e removidos do seu saldo. O token continua em Atividade.",
  "wallet.refresh.still_unconfirmed":
    "{amount} {unit} ainda aguardam a casa de emissão e serão confirmados depois.",
  "wallet.refresh.all_confirmed":
    "Tudo aqui já estava confirmado com a casa de emissão.",
  "wallet.pending.reserved_desc":
    "Montado e reservado, entrega não confirmada. As moedas ficam fora do seu saldo para não poderem ser gastas duas vezes.",
  "wallet.pending.locked_desc":
    "Já travado na chave de quem vai receber, então só a pessoa pode gastar. Só que ainda não chegou até ela. Compartilhe o token para concluir.",
  "wallet.pending.show_qr": "Mostrar este token como código QR",
  "wallet.pending.copy_again": "Copiar o token de novo",
  "wallet.pending.share_again": "Compartilhar o token de novo",
  "wallet.pending.mark_delivered": "Marcar como recebido",
  "wallet.pending.delivered": "Recebido",
  "wallet.pending.reclaim_into": "Retomar este token para o seu saldo",
  "wallet.activity.title": "Atividade",
  "wallet.activity.none": "Nada ainda",
  "wallet.activity.none_hint":
    "Primeira vez com ecash? Toque em {help} acima para ver como funciona.",
  "wallet.activity.show_fewer": "Mostrar menos pagamentos",
  "wallet.activity.show_less": "Mostrar menos",
  "wallet.activity.received_unconfirmed": "Recebido, não confirmado",
  "wallet.activity.received": "Recebido",
  "wallet.activity.receive_failed": "Falha ao receber",
  "wallet.activity.reclaimed": "Retomado",
  "wallet.activity.send_failed": "Falha ao enviar",
  "wallet.activity.sent": "Enviado",
  "wallet.activity.status_pending": "pendente",
  "wallet.activity.status_failed": "falhou",
  "wallet.activity.status_reclaimed": "retomado",
  "wallet.activity.status_expired": "vencido",
  "wallet.activity.ln_deposit": "Recarga via Lightning",
  "wallet.activity.ln_withdrawal": "Saque Lightning",
  "wallet.activity.nutzap_received": "Nutzap recebido",
  "wallet.activity.nutzap_claiming": "Nutzap, resgatando",
  "wallet.activity.spent_removed": "Moedas gastas removidas",
  "wallet.activity.refreshed": "Verificado com a casa de emissão",
  "wallet.activity.refreshing": "Verificando com a casa de emissão",
  "wallet.activity.copy_refused": "Copiar o token recusado",

  // ---- Wallet: handing a token to a peer ----
  "wallet.mesh_offline": "Malha offline",
  "wallet.mesh_offline_body":
    "O serviço da malha não está rodando, então não há a quem entregar o token. Ele continua reservado em Atividade.",
  "wallet.xfer.route_mesh": "Entregue direto no aparelho da pessoa pela malha.",
  "wallet.xfer.route_nostr":
    "A pessoa estava fora do alcance do Bluetooth, então foi pela internet.",
  "wallet.xfer.route_courier":
    "Não há rota até a pessoa agora. Outros aparelhos vão carregar e entregar quando um deles a alcançar.",
  "wallet.xfer.route_queued":
    "Ainda não dá para alcançar a pessoa. Está na fila e sai assim que der.",
  "wallet.xfer.route_too_large_airhop":
    "Grande demais para ir pela internet ou ser levado por outros aparelhos. Vai pelo Bluetooth quando a pessoa voltar ao alcance, ou compartilhe o token em Atividade para pagar agora.",
  "wallet.xfer.route_too_large":
    "Grande demais para qualquer rota até a pessoa: um token deste tamanho só chega a um celular com Airhop pelo Bluetooth. Compartilhe o token em Atividade para pagar.",
  "wallet.xfer.mesh_offline_body":
    "O serviço da malha não está rodando, então não há como entregar o token. Nada foi descontado.",
  "wallet.xfer.could_not_send": "Não foi possível enviar",
  "wallet.xfer.inexact_body":
    "Suas moedas não formam exatamente {amount} {unit} offline. O menor token que dá para montar é de {spend} {unit}, e os {extra} {unit} a mais vão para a pessoa sem jeito de recuperar.\n\nAtualizar na casa de emissão com internet divide suas moedas em valores que dão a conta exata.",
  "wallet.xfer.send_amount": "Enviar {amount}",
  "wallet.xfer.mesh_offline": "Malha offline",

  // ---- Wallet: paying a person ----
  "wallet.pay.rail_nutzap":
    "Travado na chave da pessoa e publicado no Nostr. É dela, esteja online ou não.",
  "wallet.pay.rail_nutzap_dm":
    "Travado na chave da pessoa. O relay não aceitou, então chegou como uma mensagem.",
  "wallet.pay.rail_nutzap_undelivered":
    "Travado na chave da pessoa, mas nada conseguiu carregar ainda. Está na fila, e o token está em Atividade.",
  "wallet.pay.final":
    "Pagamentos travados não podem ser retomados: agora só a chave da pessoa pode gastar estas moedas.",
  "wallet.pay.reclaimable":
    "Continua retomável em Atividade até você confirmar que chegou.",
  "wallet.pay.why_no_relay":
    "Enviado assim porque não havia conexão com nenhum relay.",
  "wallet.pay.why_no_shared_mint":
    "Enviado assim porque você não tem saldo suficiente em nenhuma casa de emissão que a pessoa aceita.",
  "wallet.pay.why_no_nutzap_info":
    "Enviado assim porque quem vai receber não publicou informações de nutzap (NIP-61 kind 10019).",
  "wallet.pay.result": "{rail} {finality}",
  "wallet.pay.result_why": "{rail} {reason} {finality}",
  "wallet.pay.sent_title": "{amount} {unit} para {name}",
  "wallet.pay.thread_receipt":
    "Você enviou {amount} {unit}, travados na chave da pessoa.",
  "wallet.pay.title": "Enviar ecash",
  "wallet.pay.to": "Para {name}",
  "wallet.pay.amount": "Valor em sats",
  "wallet.pay.memo": "Recado (opcional, público)",
  "wallet.pay.send": "Enviar",
  "wallet.pay.sending": "Enviando…",
  "wallet.pay.action": "Enviar ecash",
  "wallet.pay.confirm_title": "Enviar {amount} {unit} para {name}?",
  "wallet.pay.confirm_final":
    "Fica travado na chave da pessoa. Depois de enviado, não dá para retomar.",
  "wallet.pay.confirm_reclaimable":
    "Você pode retomá-lo em Atividade até que a pessoa o resgate.",

  // ---- Wallet: QR scanner ----
  "wallet.scan.camera_label": "Acesso à câmera",
  "wallet.scan.camera_purpose": "escanear um código QR de ecash",
  "wallet.scan.photo_label": "Acesso às fotos",
  "wallet.scan.photo_purpose": "ler um QR de ecash de uma imagem",
  "wallet.scan.no_token": "Nenhum token de ecash encontrado nessa imagem.",
  "wallet.scan.no_invoice": "Nenhuma fatura Lightning encontrada nessa imagem.",
  "wallet.scan.unreadable": "Não foi possível ler essa imagem.",
  "wallet.scan.camera_failed":
    "Não foi possível iniciar a câmera. Feche outros apps de câmera e tente de novo.",
  "wallet.scan.close": "Fechar o leitor",
  "wallet.scan.on_device":
    "É lido neste aparelho; nada é enviado a lugar nenhum.",
  "wallet.scan.aim_token": "Aponte para um código QR de ecash.",
  "wallet.scan.aim_invoice": "Aponte para o código QR de uma fatura Lightning.",
  "wallet.scan.title_token": "Escanear ecash",
  "wallet.scan.title_invoice": "Escanear fatura",
  "wallet.scan.title_any": "Escanear um código QR",
  "wallet.scan.aim_any":
    "Aponte para o código QR de um token, uma fatura ou um npub.",
  "wallet.scan.no_any": "Nenhum token, fatura ou npub encontrado nessa imagem.",
  "wallet.scan.not_usable": "O Airhop não consegue usar este código QR aqui.",
  "wallet.scan.use_camera_a11y": "Escanear com a câmera",
  "wallet.scan.use_camera": "Usar a câmera",
  "wallet.scan.pick_image_a11y": "Ler um código QR de uma imagem salva",
  "wallet.scan.pick_image": "Escolher das fotos",

  // ---- Wallet: what is Cashu ----
  "wallet.explain.title": "O que é Cashu?",
  "wallet.explain.intro":
    "Cashu é ecash para Bitcoin. Um token é uma sequência que vale dinheiro para quem a tiver, assinada às cegas por uma casa de emissão para que ela não consiga saber quem gastou o quê. Sem contas, sem logins. O Airhop nunca guarda o seu dinheiro: suas moedas ficam neste celular e são emitidas pelas casas de emissão que você escolher.",
  "wallet.explain.send": "Enviar",
  "wallet.explain.send_desc":
    "Transforma um valor num token que você entrega a um par por perto via Bluetooth, ou compartilha como texto. Funciona sem internet. As moedas ficam reservadas até você confirmar que chegou.",
  "wallet.explain.receive": "Receber",
  "wallet.explain.receive_desc":
    "Cole um token para adicionar. Online ele é trocado na casa de emissão na hora, o que o torna seu de forma comprovável. Offline ele fica guardado sem confirmação e é confirmado com a casa de emissão automaticamente quando você voltar a ficar online.",
  "wallet.explain.zap": "Zap",
  "wallet.explain.zap_desc":
    "Paga uma identidade do Nostr. Se a pessoa publicar informações de nutzap do NIP-61, o ecash fica travado na chave dela para que só ela possa gastar. Se não, recorre a uma mensagem direta criptografada. Precisa de internet.",
  "wallet.explain.add_mint": "Adicionar casa de emissão",
  "wallet.explain.add_mint_desc":
    "Salva a casa de emissão que emite e resgata seu ecash, e guarda as chaves públicas dela para que os tokens possam ser verificados offline. Escolha uma em que você confiaria o saldo que mantiver lá.",
  "wallet.explain.phrase": "Frase de recuperação",
  "wallet.explain.phrase_desc":
    "Suas moedas derivam de doze palavras que a carteira gera no começo, então um celular novo consegue reconstruir o saldo perguntando às suas casas de emissão quais moedas elas assinaram. Até você ver e anotar, elas existem só neste celular.",

  // ---- Wallet: failures ----
  "wallet.err.locked": "Carteira trancada",
  "wallet.err.mint_unreachable": "Casa de emissão inacessível",
  "wallet.err.tor_blocked": "Bloqueado com o Tor ligado",
  "wallet.err.insufficient": "Saldo insuficiente",
  "wallet.err.exact_amount": "Não dá para enviar esse valor exato",
  "wallet.err.no_mint": "Sem casa de emissão",
  "wallet.err.mint_unsupported": "A casa de emissão não faz isso",
  "wallet.err.mint_refused": "A casa de emissão recusou",
  "wallet.err.unreadable": "Token ilegível",
  "wallet.err.rejected": "Token rejeitado",
  "wallet.err.already_spent": "Já gasto",
  "wallet.err.change_pending": "Pago, troco pendente",
  "wallet.svc.mint_unreachable": "Não foi possível alcançar a casa de emissão.",
  "wallet.svc.mint_http_error":
    "A casa de emissão respondeu com um erro (HTTP {status}).",
  "wallet.svc.tor_ios":
    "No iOS os pedidos à casa de emissão não passam pelo Tor.",
  "wallet.svc.tor_ios_body":
    "No iOS o Tor cobre só o Nostr, então este pedido chegaria à casa de emissão pela rede aberta e ligaria seu IP a este ecash. Ative {setting} em Configurações, ou desligue o Tor antes. Enviar e receber ecash pela malha continua funcionando.",
  "wallet.svc.internet_off":
    "A internet está desligada, então não dá para acessar a casa de emissão.",
  "wallet.svc.internet_off_body":
    "Ative {setting} em Configurações. Enviar e receber ecash por perto continua funcionando.",
  "wallet.svc.keys_uncached":
    "As chaves desta casa de emissão não estão guardadas neste aparelho.",
  "wallet.svc.keys_uncached_body":
    "Abra a carteira uma vez com internet para buscá-las.",
  "wallet.svc.phrase_invalid": "Essa frase de recuperação não é válida.",
  "wallet.svc.phrase_invalid_body":
    "Procure uma palavra digitada errado ou faltando. A frase tem uma soma de verificação embutida, então uma única palavra errada invalida tudo.",
  "wallet.svc.phrase_unreadable":
    "Não foi possível ler sua frase de recuperação neste celular.",
  "wallet.svc.phrase_unreadable_body":
    "Nada foi alterado e nenhuma frase nova foi criada. Tente de novo quando o celular estiver desbloqueado. Enquanto isso, seu ecash continua funcionando.",
  "wallet.svc.need_mint": "Adicione antes pelo menos uma casa de emissão.",
  "wallet.svc.need_mint_body":
    "A recuperação funciona perguntando a uma casa de emissão quais moedas ela assinou para você, então ela precisa saber a quem perguntar.",
  "wallet.svc.restored": "Restaurado a partir da frase de recuperação",
  "wallet.svc.storage_locked": "O armazenamento da carteira está trancado.",
  "wallet.svc.storage_locked_body":
    "O Airhop guarda seu ecash num arquivo criptografado cuja chave vive no chaveiro do aparelho. Desbloqueie o aparelho e abra o app de novo.",
  "wallet.svc.bad_url": "Isso não é uma URL válida.",
  "wallet.svc.needs_https":
    "A URL de uma casa de emissão precisa começar com https://.",
  "wallet.svc.refuse_http":
    "Recusamos usar uma casa de emissão em http sem criptografia.",
  "wallet.svc.refuse_http_body":
    "Qualquer um no caminho da rede poderia ler ou alterar seu ecash. Use uma casa de emissão com https://.",
  "wallet.svc.mint_not_saved": "Não foi possível salvar a casa de emissão.",
  "wallet.svc.unreadable_token": "Isso não é um token Cashu legível.",
  "wallet.svc.unreadable_token_body":
    "Os tokens começam com cashuA ou cashuB. Confira se nada foi cortado na cópia.",
  "wallet.svc.keyset_unknown":
    "Este token usa chaves novas da sua casa de emissão.",
  "wallet.svc.keyset_unknown_body":
    "Não dá para acessar a casa de emissão agora para buscá-las. Nada se perde: receba de novo quando estiver online.",
  "wallet.svc.keyset_rotated":
    "A casa de emissão acabou de trocar suas chaves.",
  "wallet.svc.keyset_rotated_body":
    "Ela recusou o pedido antes de qualquer movimentação, então seu saldo não mudou. Tente de novo em um minuto.",
  "wallet.svc.wrong_mint":
    "Este token não foi assinado pela casa de emissão que ele cita.",
  "wallet.svc.wrong_mint_body":
    "A assinatura de pelo menos uma moeda não bate com as chaves da casa de emissão. Nada foi adicionado.",
  "wallet.svc.unit_mismatch":
    "As moedas deste token não estão na unidade monetária que ele indica.",
  "wallet.svc.unit_mismatch_body":
    "Ele está marcado como {label}, mas algumas das moedas foram emitidas em {actual}. Peça um token novo a quem enviou. Nada foi adicionado.",
  "wallet.svc.locked_other":
    "Estas moedas estão travadas para a carteira de outra pessoa.",
  "wallet.svc.locked_other_body":
    "Só a pessoa para quem foram travadas pode resgatá-las. Nada foi adicionado.",
  "wallet.svc.coins_refused":
    "A casa de emissão recusou estas moedas, então elas não contam mais. O token fica guardado aqui caso você queira devolvê-lo.",
  "wallet.svc.coins_unredeemable":
    "Estas moedas não podem ser resgatadas nesta casa de emissão, então elas não contam mais. O token fica guardado aqui caso você queira devolvê-lo.",
  "wallet.svc.reclaim_refused":
    "A casa de emissão não aceitou de volta as moedas deste envio, então elas não contam mais. O token delas fica guardado aqui para copiar.",
  "wallet.svc.locked_ours_offline":
    "Este pagamento está travado para a sua carteira.",
  "wallet.svc.locked_ours_offline_body":
    "Resgate quando estiver online. Ninguém mais pode pegá-lo enquanto isso.",
  "wallet.svc.offline_cap":
    "Offline, o ecash não confirmado é limitado a {limit} por casa de emissão.",
  "wallet.svc.offline_unchecked": "Este ecash não pode ser verificado offline.",
  "wallet.svc.claim_online_body":
    "Resgate este quando estiver online e a casa de emissão puder confirmá-lo.",
  "wallet.svc.already_spent": "Este ecash já foi gasto.",
  "wallet.svc.already_spent_body":
    "Quem enviou este token resgatou primeiro, ou mandou o mesmo token para outra pessoa.",
  "wallet.svc.amount_positive": "Digite um valor maior que zero.",
  "wallet.svc.coins_raced":
    "Essas moedas acabaram de ser usadas por outro pagamento.",
  "wallet.svc.coins_raced_body":
    "Nada foi descontado. Tente de novo e a carteira escolhe outro conjunto.",
  "wallet.svc.no_ecash": "Ainda sem ecash.",
  "wallet.svc.no_ecash_body":
    "Adicione uma casa de emissão e recarregue via Lightning, ou receba um token de alguém.",
  "wallet.svc.split_across_mints":
    "Seu saldo está espalhado por várias casas de emissão.",
  "wallet.svc.mint_says_spent":
    "A casa de emissão informou este ecash como já gasto.",
  "wallet.svc.issue_against_invoice":
    "emitir ecash contra uma fatura Lightning",
  "wallet.svc.pay_invoice": "pagar uma fatura Lightning",
  "wallet.svc.unknown_deposit": "Recarga desconhecida.",
  "wallet.svc.invoice_expired_before": "A fatura venceu antes de ser paga.",
  "wallet.svc.invoice_expired": "Essa fatura venceu.",
  "wallet.svc.invoice_unpaid": "A fatura ainda não foi paga.",
  "wallet.svc.payment_unknown_after":
    "{reason} Situação do pagamento desconhecida; será conferida de novo na próxima atualização.",
  "wallet.svc.melt_change_pending": "Sua fatura foi paga.",
  "wallet.svc.melt_change_pending_body":
    "A casa de emissão ainda não devolveu a taxa de roteamento não usada. Ela é resgatada automaticamente na próxima atualização, e nada se perde enquanto isso.",
  "wallet.svc.mint_did_not_pay":
    "A casa de emissão não pagou esta fatura. Seu saldo não mudou.",
  "wallet.svc.not_an_invoice": "Isso não é uma fatura Lightning.",
  "wallet.svc.not_an_invoice_body":
    "Cole uma fatura bolt11 começando com lnbc.",
  "wallet.svc.insufficient_for_invoice": "Saldo insuficiente para esta fatura.",
  "wallet.svc.coins_raced_invoice_body":
    "Nada foi descontado e a fatura não foi paga. Tente de novo.",
  "wallet.svc.same_mint": "Escolha outra casa de emissão de destino.",
  "wallet.svc.same_mint_body":
    "A origem e o destino são a mesma casa de emissão, então não há o que mover.",
  "wallet.svc.quote_failed_retried": "Cotação falhou, consolidação repetida",
  "wallet.svc.amount_unfit_retried": "O valor não coube, consolidação repetida",
  "wallet.svc.cannot_size": "Não foi possível dimensionar esta transferência.",
  "wallet.svc.insufficient_at_mint": "Saldo insuficiente em {mint}.",
  "wallet.svc.inexact_title":
    "Suas moedas não formam exatamente {amount} {unit} offline.",
  "wallet.svc.inexact_detail":
    "O menor token que você pode enviar é de {spend} {unit}. Offline não existe troco, então os {extra} {unit} a mais vão para quem receber.",
  "wallet.svc.spend_changed":
    "Este envio agora custaria {spend} {unit}, mais do que você aceitou.",
  "wallet.svc.spend_changed_body":
    "Suas moedas mudaram enquanto você decidia. Nada foi enviado. Tente de novo para ver o novo valor.",
  "wallet.svc.no_single_mint":
    "Nenhuma casa de emissão sozinha guarda {amount} {unit}. Ecash de casas diferentes não pode ser juntado num só token: consolide primeiro numa delas, ou envie em valores separados.",
  "wallet.svc.have_tried_send":
    "Você tem {total} {unit} e tentou enviar {amount}.",
  "wallet.svc.invoice_needs":
    "Esta fatura precisa de {total} {unit} incluindo a reserva de roteamento, e você tem {balance}.",
  "wallet.svc.nothing_to_move": "{mint} não tem {unit} para mover.",
  "wallet.svc.consolidate_memo": "Consolidação a partir de {mint}",
  "wallet.svc.cannot_size_detail":
    "Depois das taxas de roteamento Lightning, {from} não consegue mover um valor útil para {to}. Tente mover um valor menor e específico.",
  "wallet.svc.mint_cannot": "{mint} não consegue {action}.",
  "wallet.svc.no_nut": "A casa de emissão não anuncia o NUT-{nut}.",
  "wallet.svc.unknown_mint":
    "Esse pagamento cita uma casa de emissão que você não usa.",
  "wallet.svc.unknown_mint_body":
    "Adicione você mesmo se confiar nela; nada é resgatado de uma casa de emissão que você não escolheu.",
  "wallet.svc.locked_undelivered":
    "Travado na chave da pessoa mas ainda não entregue. Compartilhe o token desta transação para concluir.",
  "wallet.svc.swap_lost":
    "A casa de emissão nunca concluiu esta troca, então nada foi emitido em contrapartida.",
  "wallet.svc.mint_lost":
    "A casa de emissão emitiu esta recarga, mas as moedas dela não puderam ser reconstruídas. Restaurar a partir da sua frase de recuperação as recupera.",
  "wallet.svc.swap_unreadable":
    "Esta troca foi salva num formato que esta versão não consegue repetir.",
  "wallet.svc.lock_in_doubt": "Este pagamento pode ou não ter sido feito.",
  "wallet.svc.lock_in_doubt_body":
    "Nada mais foi enviado. As moedas ficam retidas até a casa de emissão confirmar o resultado. Se o pagamento passou, o token travado aparece em Atividade para você entregar. Se não, as moedas voltam.",
  "wallet.svc.send_spent_by_swap":
    "Essas moedas foram trocadas de volta para sua carteira antes de este token ser resgatado, então ele não pode mais ser resgatado. O valor está no seu saldo.",
  "wallet.svc.payment_in_doubt_body":
    "As moedas ficam retidas até a casa de emissão confirmar o resultado, que é verificado de novo na próxima atualização. Não pague esta fatura de novo até lá.",
  "wallet.svc.mint_removed":
    "Você removeu esta casa de emissão, então isto não é mais acompanhado.",

  // ---- Contacts: add and share ----
  "contacts.qr.verified": "Verificado por QR",
  "contacts.qr.keys_unverified": "Chaves recebidas, não verificadas",
  "contacts.qr.not_verified": "Ainda não verificado",
  "contacts.qr.message": "Mensagem",
  "contacts.qr.add": "Adicionar contato",
  "contacts.qr.scan_title": "Escanear código QR",
  "contacts.qr.aim": "Aponte a câmera para o código QR da pessoa",
  "contacts.qr.add_desc": "Alcance alguém que não está por perto na malha.",
  "contacts.qr.peer_id_hint":
    "Um ID de par tem 16 caracteres. Um código de contato começa com airhop:.",
  "contacts.qr.or_scan": "ou escaneie o QR da pessoa",
  "contacts.qr.trust_note":
    "Só um QR que você escaneia com a sua câmera verifica a chave da pessoa. Um código colado traz as chaves dela, mas não a prova de que veio dela.",
  "contacts.qr.peer_id": "ID de par ou código de contato",
  "contacts.qr.peer_id_placeholder": "Cole um ID ou um código de contato",
  "contacts.qr.scan_camera_a11y": "Escanear o código QR com a câmera",
  "contacts.qr.scan_camera_desc": "Use sua câmera",
  "contacts.qr.upload_a11y": "Enviar uma imagem de QR da galeria",
  "contacts.qr.upload": "Enviar da galeria",
  "contacts.qr.upload_desc": "Escolha uma imagem de QR salva",
  "contacts.qr.scan_a11y": "Adicionar um contato escaneando um código QR",

  // ---- Contacts: scanning a code ----
  "contacts.scan.invalid_id":
    "Cole um ID de par de 16 caracteres, um link airhop://peer/… ou um código de contato.",
  "contacts.scan.camera_label": "Acesso à câmera",
  "contacts.scan.camera_purpose": "escanear o código QR de um contato",
  "contacts.scan.camera_needed":
    "É preciso acesso à câmera para escanear. Você ainda pode adicionar pelo ID de par.",
  "contacts.scan.camera_failed":
    "Não foi possível iniciar a câmera. Feche outros apps de câmera e tente de novo.",
  "contacts.scan.photo_label": "Acesso às fotos",
  "contacts.scan.photo_purpose": "escanear um código QR que você salvou",
  "contacts.scan.photo_needed":
    "É preciso acesso às fotos para escolher uma imagem. Você ainda pode adicionar pelo ID de par.",
  "contacts.scan.no_qr": "Nenhum código QR do Airhop encontrado nessa imagem.",
  "contacts.scan.unreadable": "Não foi possível ler um código QR nessa imagem.",
  "contacts.scan.bitchat_expired":
    "Esse código do bitchat expirou. Peça para a pessoa abrir o QR de novo.",
  "contacts.scan.tampered":
    "Este código QR não é válido: as chaves não passam na verificação. Pode ter sido adulterado.",
  "contacts.scan.key_conflict":
    "Você já tem outra chave para essa pessoa, então nada mudou. Escaneie o código dela pessoalmente para substituir.",
  "contacts.scan.already_added": "Já está nos seus contatos",

  // ---- Contacts: verifying by QR ----
  "contacts.verify.waiting_camera": "Aguardando o acesso à câmera…",
  "contacts.verify.camera_off": "A câmera está desligada",
  "contacts.verify.open_settings": "Abrir configurações",
  "contacts.verify.verified": "Verificado",
  "contacts.verify.different": "Contato diferente",
  "contacts.verify.scan_again": "Escanear de novo",
  "contacts.verify.failed": "Não foi possível verificar",
  "contacts.verify.done": "Pronto",
  "contacts.verify.title": "Verificar {name}",
  "contacts.verify.aim": "Aponte a câmera para o código QR da pessoa",
  "contacts.verify.camera_off_body":
    "Ligue o acesso à câmera nas configurações para verificar por QR.",
  "contacts.verify.match_body":
    "A chave de {name} confere. Você pode confiar neste contato.",
  "contacts.verify.different_body":
    "Este QR é de outra pessoa. Peça para {name} mostrar o próprio código.",
  "contacts.verify.tampered_body":
    "Este QR parece adulterado: as chaves não passam na verificação.",
  "contacts.verify.choose_title": "Como você quer conferir?",
  "contacts.verify.choose_body":
    "As duas formas confirmam que as chaves deste celular são mesmo de {name}.",
  "contacts.verify.method_scan": "Escanear o código da pessoa",
  "contacts.verify.method_scan_sub": "Ela está aqui com você",
  "contacts.verify.method_compare": "Comparar um código",
  "contacts.verify.method_compare_sub": "Leiam um para o outro numa ligação",
  "contacts.verify.no_keys":
    "Ainda não há chaves deste contato. Escreva para a pessoa, ou escaneie o código dela quando se encontrarem.",
  "contacts.verify.compare_title": "Leiam isto um para o outro",
  "contacts.verify.compare_body":
    "Leia seu código para {name} conferir no celular dela. Depois confira o código que a pessoa ler com o código dela aqui. Cada um marca o outro como verificado no próprio celular. O bitchat não mostra essas palavras, então escaneie o código da pessoa.",
  "contacts.verify.your_code": "Seu código",
  "contacts.verify.their_code": "Código da pessoa",
  "contacts.verify.codes_match": "O código da pessoa bate",
  "contacts.verify.codes_differ": "O código da pessoa não bate",
  "contacts.verify.codes_differ_body":
    "As chaves neste telefone podem não ser de {name}. Escaneie o código da pessoa pessoalmente antes de confiar nesta conversa.",
  "contacts.verify.compared_body":
    "O código que {name} leu bate, então a pessoa está verificada neste celular. No celular dela, ela verifica você.",

  // ---- Settings: shared chrome ----
  "settings.back": "Voltar",
  "settings.opens_externally": "{label}, abre fora do app",
  "settings.share_peer_id": "Compartilhe seu ID de par",
  "settings.share_id_short": "Compartilhar ID",
  "settings.share_app": "Compartilhe o app Airhop",
  "settings.share_app_short": "Compartilhar app",
  "settings.share_app_dialog": "Baixe o Airhop",
  "settings.share_app_unsupported": "Não dá para compartilhar essa instalação",
  "settings.share_app_unsupported_body":
    "Esta cópia do Airhop está instalada em várias partes e não pode ser compartilhada como um único arquivo. Em vez disso, baixe a versão de arquivo único no GitHub Releases.",
  "settings.peer_id_sheet.title": "Seu ID de par",
  "settings.peer_id_sheet.copy": "Copiar o ID de par",
  "settings.peer_id_sheet.note":
    "Isto só funciona quando vocês dois estão dentro do alcance do Bluetooth. Para alguém escrever de qualquer lugar, compartilhe seu código QR.",

  // ---- Settings: search ----
  "settings.search.placeholder": "Buscar nas configurações…",
  "settings.search.a11y": "Buscar nas configurações",
  "settings.search.close": "Fechar a busca",
  "settings.search.clear": "Limpar a busca",
  "settings.search.hint":
    "Encontre qualquer configuração pelo nome, onde quer que ela esteja.",
  "settings.search.no_results": "Nenhuma configuração para “{query}”",

  // ---- Settings: hub rows ----
  "settings.section.general": "Geral",
  "settings.section.general_desc":
    "Recursos opcionais, desfazer envio, mídia, redefinição",
  "settings.section.privacy": "Privacidade e segurança",
  "settings.section.privacy_desc":
    "Bloqueio do Airhop, notificações, pares bloqueados",
  "settings.section.network": "Rede e relays",
  "settings.section.network_desc":
    "Alternativa por internet, relays Nostr, compatibilidade com bitchat",
  "settings.section.permissions": "Permissões",
  "settings.section.permissions_desc":
    "Bluetooth, localização, notificações, câmera, microfone",
  "settings.section.storage": "Armazenamento e dados",
  "settings.section.diagnostics": "Diagnóstico",

  // ---- Settings: group headings ----
  "settings.group.transports": "Transportes",
  "settings.group.internet": "Internet",
  "settings.group.nearby": "Por perto",
  "settings.group.sync": "Sincronização",
  "settings.group.messages": "Mensagens",
  "settings.group.local": "Local",
  "settings.group.media": "Mídia",
  "settings.group.reset": "Redefinição",
  "settings.group.always_on": "Sempre ligado",
  "settings.group.notifications": "Notificações",
  "settings.group.lock": "Bloqueio do app",
  "settings.group.blocked": "Bloqueados",
  "settings.group.theme": "Tema",
  "settings.group.font": "Fonte",
  "settings.group.language": "Idioma",
  "settings.section.diagnostics_desc":
    "Estado da conexão e aparelhos por perto",

  // ---- Settings: diagnostics ----
  "settings.diag.ble_links": "Enlaces Bluetooth",
  "settings.diag.ble_links_desc":
    "Aparelhos aos quais este celular está conectado diretamente",
  "settings.diag.lan": "Rede local",
  "settings.diag.lan_desc": "Celulares na mesma rede Wi-Fi",
  "settings.diag.wifi": "Wi-Fi Aware",
  "settings.diag.wifi_about": "De celular para celular sem roteador",
  "settings.diag.wifi_active": "Em funcionamento",
  "settings.diag.wifi_unsupported": "Sem suporte neste aparelho",
  "settings.diag.wifi_permission": "Bloqueado por uma permissão",
  "settings.diag.wifi_unavailable": "Indisponível no momento",
  "settings.diag.wifi_unpaired": "Nada pareado",
  "settings.diag.wifi_unknown": "Aguardando o rádio",
  "settings.diag.relays": "Relays Nostr",
  "settings.diag.relays_desc":
    "Usados para os canais de localização e o alcance pela internet",
  "settings.diag.connected": "Conectado",
  "settings.diag.disconnected": "Sem conexão",
  "settings.diag.peer_direct": "Enlace direto",
  "settings.diag.peer_relayed": "Ouvido por meio de outro aparelho",
  "settings.diag.peer_relay_direct": "Nó repetidor · Enlace direto",
  "settings.diag.peer_relay_relayed":
    "Nó repetidor · Ouvido por meio de outro aparelho",
  "settings.diag.rssi": "{dbm} dBm",
  "settings.diag.no_rssi": "Sem leitura de sinal",
  "settings.diag.no_peers": "Ninguém ao alcance",
  "settings.diag.gcs_size": "Tamanho do filtro",
  "settings.diag.gcs_size_desc":
    "O maior filtro de sincronização colocado no ar",
  "settings.diag.fpr": "Taxa de falsos positivos",
  "settings.diag.fpr_desc":
    "Com que frequência o filtro afirma ter um pacote que não temos",
  "settings.diag.footnote":
    "Nada aqui pode ser alterado. Estes valores são fixos para que o Airhop continue compatível com o bitchat.",
  "settings.diag.share": "Compartilhar diagnóstico",
  "settings.diag.share_desc":
    "Detalhes de conexão e ajustes para um relatório de bug. Mensagens, nomes e chaves são excluídos.",
  "settings.diag.share_fallback":
    "Não foi possível abrir o compartilhamento. O relatório foi copiado.",
  "settings.section.storage_desc": "Uso e cache",
  "settings.section.appearance": "Aparência",
  "settings.section.appearance_desc": "Tema, fonte e idioma",
  "settings.section.help": "Ajuda e comentários",
  "settings.section.help_desc":
    "Fale com a gente, relate um erro ou leia as perguntas frequentes",
  "settings.section.support": "Apoio",
  "settings.section.support_desc": "Ajude a manter o desenvolvimento ativo",
  "settings.section.about": "Sobre",
  "settings.section.about_desc": "Versão, histórico de mudanças e código-fonte",

  // ---- Settings: general ----
  "settings.general.undo": "Desfazer envio",
  "settings.general.undo_a11y": "Desfazer envio: {value}",
  "settings.general.quality_a11y": "Definir a qualidade de envio como {value}",
  "settings.general.undo_desc":
    "Segura a mensagem enviada por um instante para você poder recolhê-la antes que ela saia",
  "settings.general.undo_off_desc": "Enviar na hora, sem desfazer",
  "settings.general.undo_2": "2 segundos",
  "settings.general.undo_2_desc": "Uma chance rápida de recolher",
  "settings.general.undo_10": "10 segundos",
  "settings.general.undo_10_desc": "A janela mais longa",
  "settings.general.quality": "Qualidade de envio",
  "settings.general.quality_desc":
    "Vale para as fotos enviadas da câmera ou da galeria. De um jeito ou de outro, toda foto é ajustada à malha.",
  "settings.general.quality_low": "Baixa",
  "settings.general.quality_low_desc": "Fotos menores, envio mais rápido",
  "settings.general.quality_medium": "Média",
  "settings.general.quality_medium_desc":
    "Equilíbrio entre detalhe e velocidade",
  "settings.general.quality_high": "Alta",
  "settings.general.quality_high_desc": "Guarda o máximo de detalhe",
  "settings.general.show_media": "Mostrar mídia automaticamente",
  "settings.general.show_media_desc":
    "Fotos e vídeos aparecem na conversa, ou ficam atrás de um toque",
  "settings.general.spam_filter": "Filtro de spam",
  "settings.general.spam_filter_desc":
    "Oculta mensagens públicas de quem posta rápido demais, se repete ou inunda de links. Mensagens privadas nunca são filtradas.",
  "settings.general.reset": "Redefinir as configurações",
  "settings.general.media_retention": "Guardar mídia por",
  "settings.general.media_retention_desc":
    "Fotos, vídeos, notas de voz e arquivos são apagados depois do tempo escolhido",
  "settings.general.media_retention_sheet":
    "Escolha por quanto tempo a mídia fica neste aparelho. Mídia apagada não pode ser recuperada.",
  "settings.general.retention_7_desc":
    "Deixa o menor rastro. É o melhor se o risco for o próprio celular.",
  "settings.general.retention_14_desc":
    "Um meio-termo para uma ou duas semanas longe do sinal.",
  "settings.general.retention_30_desc":
    "Mantém as conversas legíveis por mais tempo e ocupa mais disco.",
  "settings.general.message_retention": "Mensagens temporárias",
  "settings.general.message_retention_default":
    "Temporizador padrão para novos chats",
  "settings.general.message_retention_default_desc":
    "Para novas mensagens diretas, e para salas, canais e grupos neste celular",
  "settings.general.message_retention_default_sheet":
    "Novas mensagens diretas começam com este temporizador, e qualquer um dos dois pode mudá-lo no chat. Salas, canais e grupos o seguem só neste celular, contando a partir da chegada de cada mensagem. Não dá para impedir capturas de tela, e os pagamentos enviados a você em uma mensagem direta ficam até você resgatá-los.",
  "settings.general.message_retention_off_desc":
    "As mensagens ficam até você limpar a conversa ou sair dela",
  "settings.general.message_retention_1_desc":
    "Deixa o mínimo para trás, se o risco é o próprio aparelho",
  "settings.general.message_retention_7_desc":
    "Uma semana para pôr o papo em dia, depois some",
  "settings.general.message_retention_30_desc":
    "Mantém as conversas legíveis por mais tempo",
  "settings.general.message_retention_confirm_title":
    "Apagar mensagens mais antigas?",
  "settings.general.message_retention_confirm_1":
    "Mensagens com mais de 1 dia em salas, canais, grupos e chats iniciados a partir de um canal de localização serão apagadas deste aparelho agora, junto com suas mídias. As demais mensagens diretas mantêm seus próprios temporizadores. Isso não pode ser desfeito.",
  "settings.general.message_retention_confirm_7":
    "Mensagens com mais de 7 dias em salas, canais, grupos e chats iniciados a partir de um canal de localização serão apagadas deste aparelho agora, junto com suas mídias. As demais mensagens diretas mantêm seus próprios temporizadores. Isso não pode ser desfeito.",
  "settings.general.message_retention_confirm_30":
    "Mensagens com mais de 30 dias em salas, canais, grupos e chats iniciados a partir de um canal de localização serão apagadas deste aparelho agora, junto com suas mídias. As demais mensagens diretas mantêm seus próprios temporizadores. Isso não pode ser desfeito.",
  "settings.general.reset_desc":
    "Devolve as preferências ao padrão, sem mexer na sua identidade, mensagens, contatos e carteira",
  "settings.general.reset_title": "Redefinir as configurações?",
  "settings.general.reset_body":
    "As preferências voltam ao padrão, incluindo aparência, idioma, notificações, desfazer envio e conectividade (ponte de internet, ponte de malha, relays). O bloqueio do Airhop, por quanto tempo as mensagens e a mídia são guardadas, a chave de internet, o Tor e suas pontes, e seu status ficam como estão. Sua identidade, mensagens, contatos e carteira ficam intactos.",
  "settings.general.reset_confirm": "Redefinir",

  // ---- Settings: privacy and security ----
  "settings.security.forward_secrecy": "Sigilo futuro",
  "settings.security.forward_secrecy_desc":
    "O Double Ratchet fica sempre ligado nas mensagens diretas",
  "settings.security.signed_packets": "Pacotes assinados",
  "settings.security.signed_packets_desc": "Cada pacote é assinado com Ed25519",
  "settings.security.hide_previews": "Esconder as prévias das notificações",
  "settings.security.hide_previews_desc":
    "Mantém o remetente e a mensagem fora da tela de bloqueio, que os mostra sem desbloquear",
  "settings.security.ring_alerts": "Alertas de chamada",
  "settings.security.ring_alerts_desc":
    "Interruptor principal da Chamada. Desativar recusa toda chamada instantaneamente, independentemente do que você concedeu a contatos individuais.",
  "settings.security.background_notice": "Notificação em segundo plano",
  "settings.security.background_notice_desc":
    "Silencie ou oculte. Os alertas de mensagens continuam ativos.",
  "settings.security.no_blocked": "Nenhum par bloqueado",
  "settings.security.no_blocked_desc":
    "Pares bloqueados não conseguem escrever para você nem aparecem na aba Malha",
  "settings.security.unblock_title": "Desbloquear este par",
  "settings.security.unblock": "Desbloquear",
  "settings.security.unblock_peer": "Desbloquear {name}",
  "settings.security.unblock_body":
    "{name} poderá escrever para você de novo e vai reaparecer na aba Malha quando estiver por perto.",
  "settings.security.app_lock": "Bloquear o Airhop",
  "settings.security.app_lock_desc":
    "Pede o bloqueio de tela do seu celular (Face ID, digital ou código) para abrir o Airhop. Se o bloqueio de tela for removido algum dia, isto se desliga sozinho em vez de deixar você de fora.",
  "settings.security.app_lock_auth_prompt":
    "Confirme que é você para ativar o bloqueio do app",
  "settings.security.app_lock_after": "Bloquear automaticamente",
  "settings.security.app_lock_after_desc":
    "Quanto tempo o Airhop pode ficar em segundo plano antes de pedir de novo.",
  "settings.security.lock_immediately": "Imediatamente",
  "settings.security.lock_after_1m": "Após 1 minuto",
  "settings.security.lock_after_5m": "Após 5 minutos",
  "settings.security.lock_after_30m": "Após 30 minutos",
  "settings.security.app_lock_no_screen_lock":
    "Configure um bloqueio de tela primeiro",
  "settings.security.app_lock_no_screen_lock_body":
    "O bloqueio do app abre o Airhop com o próprio bloqueio de tela do seu celular, e este celular não tem nenhum. Adicione um código, PIN ou padrão nas configurações do celular e depois ative isto.",

  // ---- Settings: network and relays ----
  "settings.network.internet": "Alternativa por internet",
  "settings.network.internet_desc":
    "Continue pelos relays Nostr quando os pares da malha estiverem fora de alcance",
  "settings.network.internet_off_title": "Desligar a internet?",
  "settings.network.internet_off_body":
    "O Airhop vai funcionar só por Bluetooth. Ele para de contatar qualquer relay Nostr, e o Tor, a ponte de internet e a ponte de malha ficam pausados até a internet voltar. A conversa por Bluetooth por perto continua funcionando.",
  "settings.network.turn_off": "Desligar",
  "settings.network.discovery": "Descoberta geográfica de relays",
  "settings.network.discovery_desc":
    "Escolhe automaticamente os relays mais próximos de uma célula de localização entre mais de 300 relays distribuídos",
  "settings.network.discovery_needs_relay":
    "Adicione antes um relay personalizado",
  "settings.network.discovery_needs_relay_body":
    "É a descoberta automática que aponta o Airhop para os relays mais próximos. Desligá-la só faz sentido depois que você fixar seus próprios relays abaixo, então adicione pelo menos um antes.",
  "settings.network.custom_only_title": "Usar só os seus relays?",
  "settings.network.custom_only_body":
    "Os canais de localização e a ponte de malha vão parar de escolher automaticamente os relays mais próximos e usar só os que você adicionou. Isso pode reduzir o alcance, e você pode deixar de encontrar usuários do bitchat, que se juntam nos relays mais próximos.",
  "settings.network.custom": "Relays personalizados",
  "settings.network.custom_desc":
    "Adicione seus próprios relays para os canais de localização e a ponte de malha",
  "settings.network.dm_relays": "Relays de mensagens",
  "settings.network.dm_relays_desc":
    "As mensagens diretas e os canais privados usam sempre estes. Os relays personalizados não os mudam.",
  "settings.network.discovery_back_on": "Descoberta geográfica religada",
  "settings.network.discovery_back_on_body":
    "Esse era seu último relay personalizado. Os canais de localização precisam de algum lugar para publicar, então o Airhop voltou a escolher automaticamente os relays mais próximos.",
  "settings.network.add_relay": "Adicionar um relay",
  "settings.network.remove_relay": "Remover {url}",
  "settings.network.add_short": "Adicionar",
  "settings.network.relay_duplicate": "Esse relay já está na sua lista.",
  "settings.network.relay_invalid":
    "Digite um host de relay válido, por exemplo relay.example.com. A porta só é necessária se o relay não usar a padrão. Endereços IP e nomes locais não são aceitos.",
  "settings.network.lan": "Rede local",
  "settings.network.lan_desc":
    "Alcance quem está no mesmo Wi-Fi, inclusive entre iPhone e Android. Outros aparelhos na rede podem ver que você usa o Airhop.",
  "settings.network.lan_searching": "Nenhum aparelho Airhop nesta rede",
  "settings.network.lan_active": "Conectado nesta rede",
  "settings.network.lan_unavailable": "Você não está em uma rede Wi-Fi",
  "settings.network.lan_permission":
    "O acesso à rede local está desligado para o Airhop",
  "settings.network.lan_unsupported": "Não disponível neste aparelho",
  "settings.network.lan_foreground":
    "Pausa quando o Airhop fica em segundo plano. O Bluetooth continua.",
  "settings.network.wifi_aware": "Wi-Fi Aware",
  "settings.network.wifi_aware_desc":
    "Transferências de fotos e arquivos mais rápidas entre dois celulares da mesma plataforma. O Bluetooth leva tudo de qualquer forma.",
  "settings.network.wifi_unstable":
    "Pausado. Ficava interrompendo o Wi-Fi deste celular. Desligue e ligue para tentar de novo.",
  "settings.network.wifi_pair": "Pareamento",
  "settings.network.wifi_paired": "Dispositivos pareados",
  "settings.network.wifi_pair_find": "Encontrar um dispositivo",
  "settings.network.wifi_pair_find_desc":
    "Procurar um iPhone por perto que esteja se mostrando. Os dois precisam de iOS 26 ou posterior.",
  "settings.network.wifi_pair_show": "Mostrar este iPhone",
  "settings.network.wifi_pair_show_desc":
    "Deixe um iPhone por perto encontrar este. Um procura e o outro se mostra, ao mesmo tempo.",
  "settings.network.wifi_pair_find_action": "Escolher um iPhone por perto",
  "settings.network.wifi_pair_show_action": "Tornar este iPhone detectável",
  "settings.network.wifi_pair_unavailable":
    "O Wi-Fi Aware não está disponível agora",
  "settings.network.wifi_pair_forget": "Remova um pareamento no app Ajustes",
  "settings.network.bitchat": "Compatibilidade com bitchat",
  "settings.network.bitchat_desc":
    "A mesma malha BLE do bitchat, totalmente interoperável. Fica sempre ligada e não dá para desligar.",

  // ---- Settings: connectivity toggles ----
  "settings.conn.background": "Rodar em segundo plano",
  "settings.conn.background_desc":
    "Mantenha a malha funcionando quando o Airhop estiver fechado",
  "settings.conn.background_on_title": "Manter a malha funcionando?",
  "settings.conn.background_on_body":
    "O Airhop continua repassando e recebendo mesmo fechado, então as mensagens chegam enquanto você está longe. O Android mostra uma notificação fixa enquanto isso.",
  "settings.conn.background_off_title": "Parar a malha quando o Airhop fechar?",
  "settings.conn.background_off_body":
    "As mensagens só vão chegar com o Airhop aberto, e este celular para de repassar para quem está por perto. A notificação fixa some.",
  "settings.conn.autostart": "Iniciar automaticamente",
  "settings.conn.autostart_desc":
    "Reinicia a malha depois que seu celular reinicia",
  "settings.conn.autostart_on_title":
    "Iniciar o Airhop após uma reinicialização?",
  "settings.conn.autostart_on_body":
    "O Airhop inicia sozinho e volta a participar da malha na próxima vez que seu celular reiniciar, sem nenhuma notificação até que isso aconteça. Alguns fabricantes bloqueiam isso, a menos que você também permita nas configurações de bateria deles.",
  "settings.conn.autostart_off_title":
    "Parar de iniciar após uma reinicialização?",
  "settings.conn.autostart_off_body":
    "O Airhop permanece fechado depois que seu celular reinicia, até que você mesmo o abra.",
  "settings.conn.live_voice": "Voz ao vivo",
  "settings.conn.live_voice_desc":
    "Fale com quem está por perto como num walkie-talkie",
  "settings.conn.live_voice_on_title": "Ligar a voz ao vivo?",
  "settings.conn.live_voice_on_body":
    "Segurando o microfone, sua voz vai para todo mundo dentro do alcance do Bluetooth enquanto você fala, e a deles sai no seu celular. Quando você solta, o mesmo áudio também é enviado como nota de voz.",
  "settings.conn.live_voice_off_title": "Desligar a voz ao vivo?",
  "settings.conn.live_voice_off_body":
    "Segurar o microfone passa a gravar uma nota de voz. Ela sai quando você solta, e ninguém ouve até tocar.",
  "settings.conn.live_video": "Vídeo ao vivo",
  "settings.conn.live_video_desc":
    "Transmita sua câmera para pessoas por perto e assista às delas",
  "settings.conn.live_video_on_title": "Ligar o vídeo ao vivo?",
  "settings.conn.live_video_on_body":
    "Você pode fazer live com a câmera para quem estiver no alcance do Bluetooth, e as lives deles aparecem nas suas conversas e são gravadas neste celular.",
  "settings.conn.live_video_off_title": "Desligar o vídeo ao vivo?",
  "settings.conn.live_video_off_body":
    "Você não pode mais fazer live, e as lives dos outros não são mostradas nem gravadas. Uma live curta ainda chega como um vídeo comum.",
  "settings.conn.tor_short": "Tor",
  "settings.conn.tor": "Roteamento por Tor",
  "settings.conn.tor_desc":
    "Faça o tráfego Nostr passar pelo Tor para mais privacidade",
  "settings.conn.tor_on_title": "Fazer o tráfego Nostr passar pelo Tor?",
  "settings.conn.tor_on_body":
    "Os relays deixam de ver seu endereço IP. Conectar demora mais e as mensagens chegam mais devagar. O Bluetooth não é afetado.",
  "settings.conn.tor_off_title": "Desligar o roteamento por Tor?",
  "settings.conn.tor_off_body":
    "O tráfego Nostr volta pela sua conexão comum, então os relays veem seu endereço IP de novo. De um jeito ou de outro, o Bluetooth não é afetado.",
  "settings.conn.tor_unavailable":
    "O roteamento por Tor não está disponível nesta versão.",
  "settings.conn.tor_timeout":
    "O Tor ainda não conectou. Ele continua ligado e tentando; a aba Malha vai dizer quando estiver roteando, ou se esta rede o estiver bloqueando.",
  "settings.conn.tor_failed":
    "Não foi possível iniciar o Tor. Tente de novo em instantes.",
  "settings.conn.tor_bad_bridges":
    "O Tor não conseguiu usar estas linhas de ponte. Confira as linhas ou escolha outra conexão.",
  "settings.conn.tor_port_busy":
    "Outro app está usando a porta de que o Tor precisa, muitas vezes outro app que roda o Tor. Feche esse app e tente de novo.",
  "settings.tor.status": "Status do Tor",
  "settings.tor.connection": "Conexão",
  "settings.tor.mode_off": "Direta",
  "settings.tor.mode_off_desc":
    "Conecta direto ao Tor. O mais rápido, mas quem observa esta rede vê que você usa Tor.",
  "settings.tor.mode_snowflake": "Snowflake",
  "settings.tor.mode_snowflake_desc":
    "Esconde que você usa Tor e continua funcionando onde as pontes estão bloqueadas. O mais lento para conectar.",
  "settings.tor.mode_obfs4": "obfs4",
  "settings.tor.mode_obfs4_desc":
    "Esconde que você usa Tor. Mais rápido que o Snowflake, mas estas pontes são públicas e algumas redes as bloqueiam.",
  "settings.tor.mode_custom": "Pontes próprias",
  "settings.tor.mode_custom_desc":
    "Use linhas de ponte obfs4 ou WebTunnel de bridges.torproject.org. Tente isto quando as outras falharem.",
  "settings.tor.custom_placeholder": "Cole uma linha de ponte por linha",
  "settings.tor.custom_apply_hint": "Toque fora da caixa para conectar.",
  "settings.tor.custom_empty": "Adicione ao menos uma linha de ponte primeiro.",
  "settings.tor.recovered":
    "O Tor não terminou de iniciar da última vez, então o tráfego de internet está pausado. Tente de novo, ou desligue o Tor para ficar online sem ele.",
  "settings.tor.retry": "Tentar de novo",
  "settings.conn.mint_clearnet":
    "Permitir o tráfego com a casa de emissão pela rede aberta",
  "settings.conn.mint_clearnet_desc":
    "No iOS o Tor cobre só o Nostr. Deixe desligado para bloquear os pedidos à casa de emissão; de um jeito ou de outro, o ecash pela malha continua funcionando.",
  "settings.conn.gateway": "Ponte de internet",
  "settings.conn.gateway_desc":
    "Empreste sua conexão a um celular por perto sem rede para que ele ainda alcance os canais de localização",
  "settings.conn.gateway_on_title": "Ligar a ponte de internet?",
  "settings.conn.gateway_on_body":
    "Celulares por perto sem conexão própria vão enviar e receber mensagens dos canais de localização pela sua. Isso usa seus dados móveis e sua bateria. Essas mensagens são publicações públicas assinadas pelos autores, então você consegue ler o que passa, mas não alterar.",
  "settings.conn.gateway_off_title": "Desligar a ponte de internet?",
  "settings.conn.gateway_off_body":
    "Celulares por perto sem rede deixam de alcançar os canais de localização pela sua. Suas próprias mensagens não são afetadas.",
  "settings.conn.bridge": "Ponte de malha",
  "settings.conn.bridge_desc":
    "Conecte a conversa pública #bluetooth desta área a outro grupo de Bluetooth fora de alcance, pela internet",
  "settings.conn.bridge_on_title": "Ligar a ponte de malha?",
  "settings.conn.bridge_on_body":
    "Suas mensagens públicas no #bluetooth serão publicadas no seu bairro pela internet, para que pessoas fora do alcance do Bluetooth possam ler. Seu celular também vai levar as mensagens da ponte dos celulares por perto usando seus dados. Mensagens privadas nunca cruzam a ponte, e “só por perto” mantém qualquer mensagem específica na área.",
  "settings.conn.bridge_off_title": "Desligar a ponte de malha?",
  "settings.conn.bridge_off_body":
    "Suas mensagens públicas no #bluetooth voltam a ficar dentro do alcance do Bluetooth, e seu celular para de levar mensagens da ponte para os outros. As mensagens que uma ponte por perto traz pelo Bluetooth continuam aparecendo aqui.",
  "settings.conn.bridge_needs_location":
    "A ponte de malha precisa da localização",
  "settings.conn.bridge_needs_location_desc":
    "Ela descobre seu bairro a partir de uma leitura de posição. Conceda a localização para começar a conectar.",
  "settings.conn.grant_location": "Conceder a permissão de localização",
  "settings.conn.grant_short": "Conceder",
  "settings.conn.internet_off": "A internet está desligada",
  "settings.conn.internet_off_desc":
    "O Tor, a ponte de malha e a ponte de internet usam internet. Ligue a alternativa por internet em Rede para usá-los.",
  "settings.conn.turn_on": "Ligar",
  "settings.conn.turn_off": "Desligar",

  // ---- Settings: permissions ----
  "settings.permissions.bluetooth": "Bluetooth",
  "settings.permissions.bluetooth_desc":
    "Encontra aparelhos por perto e repassa mensagens entre eles. Sem ele, a malha não funciona.",
  "settings.permissions.location": "Localização",
  "settings.permissions.location_desc":
    "Abre os canais das áreas próximas. Sem ela, esses canais ficam fechados e a malha Bluetooth segue normalmente.",
  "settings.permissions.notifications": "Notificações",
  "settings.permissions.notifications_desc":
    "Receba avisos de mensagens novas quando o Airhop não está na tela. Sem elas, você só vê ao abrir o Airhop.",
  "settings.permissions.camera": "Câmera",
  "settings.permissions.camera_desc":
    "Escaneia códigos QR e tira fotos ou vídeos para enviar. Sem ela, você ainda pode compartilhar mídia da galeria.",
  "settings.permissions.photos": "Fotos",
  "settings.permissions.photos_desc":
    "Envie fotos da galeria e salve a mídia recebida. Sem elas, você ainda pode tirar e enviar fotos novas com a câmera.",
  "settings.permissions.microphone": "Microfone",
  "settings.permissions.microphone_desc":
    "Grave e envie notas de voz ou use a voz ao vivo. Sem ele, as notas de voz e a voz ao vivo não funcionam.",
  "settings.permissions.allow": "Conceder esta permissão",
  "settings.permissions.open_settings":
    "Abrir as configurações do sistema para mudar esta permissão",
  "settings.permissions.system": "Sistema",

  // ---- Settings: storage and data ----
  "settings.storage.mesh_traffic": "Tráfego da malha",
  "settings.storage.storage_usage": "Uso de armazenamento",
  "settings.storage.storage_usage_desc": "Mensagens, ecash e anexos em cache",
  "settings.storage.session_usage":
    "Esta sessão · {sent} enviados, {received} recebidos",
  "settings.storage.cache": "Cache",
  "settings.storage.cache_desc": "{size} de anexos",
  "settings.storage.clear_cache": "Limpar o cache de anexos",
  "settings.storage.clear": "Limpar",
  "settings.storage.clear_title": "Limpar a mídia em cache?",
  "settings.storage.clear_body":
    "Fotos, vídeos, notas de voz e arquivos são removidos deste aparelho, tanto os enviados quanto os recebidos. Não dá para baixar de novo: os balões vão dizer isso, e você pode pedir para a pessoa reenviar. Mensagens e carteira não são tocadas.",
  "settings.storage.cleared": "Cache limpo",
  "settings.storage.freed": "{size} liberados.",

  // ---- Settings: appearance ----
  "settings.theme.set_a11y": "Definir a aparência como {value}",
  "settings.font.set_a11y": "Definir a fonte monoespaçada como {value}",
  "settings.font.system": "Sistema",
  "settings.font.system_desc":
    "Usa a fonte monoespaçada padrão do seu aparelho",
  "settings.font.jetbrains": "JetBrains Mono",
  "settings.font.jetbrains_desc": "Moderna e fácil de ler",
  "settings.language.en": "Inglês",
  "settings.language.am": "Amárico",
  "settings.language.ar": "Árabe",
  "settings.language.bn": "Bengali",
  "settings.language.my": "Birmanês",
  "settings.language.zh_hans": "Chinês (simplificado)",
  "settings.language.zh_hant": "Chinês (tradicional)",
  "settings.language.nl": "Holandês",
  "settings.language.fil": "Filipino",
  "settings.language.fr": "Francês",
  "settings.language.ka": "Georgiano",
  "settings.language.de": "Alemão",
  "settings.language.hi": "Híndi",
  "settings.language.id": "Indonésio",
  "settings.language.it": "Italiano",
  "settings.language.ja": "Japonês",
  "settings.language.ko": "Coreano",
  "settings.language.mg": "Malgaxe",
  "settings.language.ms": "Malaio",
  "settings.language.ne": "Nepalês",
  "settings.language.fa": "Persa",
  "settings.language.pl": "Polonês",
  "settings.language.pt_br": "Português (Brasil)",
  "settings.language.pt_pt": "Português (Portugal)",
  "settings.language.pa": "Panjabi",
  "settings.language.ru": "Russo",
  "settings.language.es": "Espanhol",
  "settings.language.sw": "Suaíli",
  "settings.language.sv": "Sueco",
  "settings.language.ta": "Tâmil",
  "settings.language.th": "Tailandês",
  "settings.language.tr": "Turco",
  "settings.language.uk": "Ucraniano",
  "settings.language.ur": "Urdu",
  "settings.language.vi": "Vietnamita",
  "settings.language.pseudo": "Pseudoidioma",
  "settings.language.soon": "Em breve",
  "settings.language.soon_a11y": "{value}, em breve",
  "settings.language.set_a11y": "Definir o idioma como {value}",
  "settings.language.pending": "Na próxima abertura",
  "settings.language.pending_a11y":
    "{value}, vale a partir da próxima vez que você abrir o Airhop",
  "settings.language.phone": "Idioma do celular",
  "settings.language.name_endonym_a11y": "{name} ({endonym})",
  "settings.language.rtl_restart": "Reabrir agora",
  "settings.language.rtl_title": "Abra o Airhop de novo para concluir",
  "settings.language.rtl_body":
    "Mudar para {value} altera a direção de leitura, e o Airhop só consegue mudar de direção ao iniciar. Feche e abra de novo para concluir a troca. Nada se perde, e até lá sua malha continua conectada.",
  "settings.theme.light": "Claro",
  "settings.theme.light_desc": "Usar sempre a paleta clara",
  "settings.theme.dark": "Escuro",
  "settings.theme.dark_desc": "Usar sempre a paleta escura",

  // ---- Settings: profile and identity ----
  "settings.status.online": "Online",
  "settings.status.online_desc": "Descobrível, anunciando e varrendo",
  "settings.status.away": "Ausente",
  "settings.status.away_desc": "Malha pausada, sem varredura nem anúncio",
  "settings.status.invisible": "Invisível",
  "settings.status.invisible_desc":
    "Não anunciado por Bluetooth, mas os celulares a que ele se liga por Bluetooth ou Wi-Fi ainda veem você",
  "settings.status.title": "Status",
  "settings.status.set_a11y": "Definir o status como {value}",
  "settings.status.edit": "Editar o status",
  "settings.status.desc": "Escolha o quanto você aparece na malha.",
  "settings.transfer.identity": "Identidade e chaves",
  "settings.transfer.identity_desc":
    "Seu ID de par, seu nome de usuário e seus contatos",
  "settings.transfer.chats": "Conversas e histórico",
  "settings.transfer.chats_desc":
    "Conversas, grupos e os canais em que você entrou",
  "settings.transfer.chats_without": "Suas salas e grupos, sem as mensagens",
  "settings.transfer.wallet": "Saldo da carteira",
  "settings.transfer.wallet_desc": "Ecash e histórico de transações",
  "settings.transfer.title": "Passar para um celular novo",
  "settings.transfer.desc":
    "Leve sua identidade, suas conversas e sua carteira para outro aparelho",
  "settings.transfer.intro":
    "No celular novo, abra o Airhop e escolha Trazer de outro celular. Os dois celulares precisam estar no mesmo Wi-Fi ou num ponto de acesso, não na internet.",
  "settings.transfer.erase_note":
    "Quando o celular novo tiver tudo, este celular será apagado. Fotos e arquivos não são transferidos.",
  "settings.transfer.auth_prompt":
    "Confirme que é você para transferir sua identidade",
  "settings.transfer.scan_title": "Escaneie o código no celular novo",
  "settings.transfer.aim": "Aponte a câmera para o código no celular novo",
  "settings.transfer.wrong_code":
    "Esse é o código de um contato. Escaneie o código no celular novo.",
  "settings.transfer.camera_off_body":
    "Ligue o acesso à câmera nas configurações para escanear o código no celular novo.",
  "settings.transfer.confirm_title": "Transferir para este celular?",
  "settings.transfer.verify_body":
    "O celular novo deve mostrar estas mesmas palavras. Tudo o que está aqui vai para ele, e depois este celular é apagado.",
  "settings.transfer.confirm_cta": "Transferir",
  "settings.transfer.waiting_confirm": "Confirme no celular novo",
  "settings.transfer.connecting": "Conectando ao celular novo",
  "settings.transfer.connecting_hint":
    "Se este celular pedir para encontrar dispositivos na rede local, permita.",
  "settings.transfer.sending": "Transferindo {percent}%",
  "settings.transfer.keep_open":
    "Deixe os dois celulares com o app aberto até terminar.",
  "settings.transfer.finishing": "Finalizando no celular novo",
  "settings.transfer.erasing": "Apagando este celular",
  "settings.transfer.done_title": "Transferido",
  "settings.transfer.done_body":
    "Sua identidade agora está no celular novo, e este celular foi apagado.",
  "settings.transfer.failed_title": "A transferência não terminou",
  "settings.transfer.failed_unreachable":
    "Não foi possível alcançar o celular novo. Coloque os dois celulares no mesmo Wi-Fi, ou ative o ponto de acesso em um deles e conecte o outro.",
  "settings.transfer.failed_permission":
    "O Airhop precisa de acesso à rede local para alcançar o celular novo. Permita nas configurações e tente de novo.",
  "settings.transfer.failed_wrong_phone":
    "O celular que respondeu não é o do código que você escaneou.",
  "settings.transfer.failed_incompatible":
    "O celular novo tem um Airhop mais antigo. Atualize o app nele e tente de novo.",
  "settings.transfer.failed_cancelled":
    "A transferência foi cancelada no celular novo.",
  "settings.transfer.failed_storage":
    "O celular novo não conseguiu salvar tudo.",
  "settings.transfer.failed_interrupted":
    "A conexão caiu antes de tudo ser enviado.",
  "settings.transfer.unchanged":
    "Nada foi movido, e este celular funciona como antes.",
  "settings.transfer.unconfirmed_title": "A transferência terminou?",
  "settings.transfer.unconfirmed_body":
    "Este celular perdeu contato com o novo antes da confirmação. Se o celular novo mostra o seu nome, apague este celular. Se não, continue usando este e tente de novo.",
  "settings.transfer.erase_cta": "Apagar este celular",
  "settings.transfer.keep_cta": "Continuar usando este celular",
  "settings.qr.permission_label": "Acesso às fotos",
  "settings.qr.permission_purpose": "salvar seu código QR",
  "settings.qr.saved": "Salvo",
  "settings.qr.saved_body": "Código QR salvo na sua galeria de fotos.",
  "settings.qr.save_failed": "Não foi possível salvar",
  "settings.qr.save_failed_body":
    "Não foi possível salvar o código QR. Tente de novo.",
  "settings.qr.share_message": "Me adicione no Airhop",
  "settings.qr.share_body":
    "Me adicione no Airhop — mensagens em malha privadas, feitas primeiro para o offline.",
  "settings.qr.show_short": "Ver QR",
  "settings.qr.title": "Seu código QR",
  "settings.qr.note":
    "Ele contém suas chaves públicas, que permitem escreverem para você de qualquer lugar. Compartilhe só com gente de confiança. Ele não muda a menos que você apague sua identidade.",
  "settings.qr.code_label": "Código de contato",
  "settings.qr.copy_code": "Copiar o código de contato",
  "settings.qr.share": "Compartilhar o código QR",
  "settings.qr.share_short": "Compartilhar QR",
  "settings.qr.download": "Baixar o código QR",
  "settings.qr.download_short": "Baixar QR",
  "settings.qr.show": "Ver o código QR",
  "settings.wipe.trigger": "Acionar a limpeza de emergência",
  "settings.wipe.trigger_desc":
    "Toque três vezes para apagar na hora, sem confirmar",
  "settings.wipe.title": "Limpeza de emergência",
  "settings.wipe.now": "Apagar agora",
  "settings.wipe.desc": "Destrói na hora todas as chaves, mensagens e ecash",
  "settings.wipe.body":
    "Isto vai destruir na hora todas as suas chaves, mensagens e ecash. Não dá para desfazer. As fotos que você salvou na galeria continuam lá.",
  "settings.wipe.in_progress": "Apagando",
  "settings.wipe.in_progress_body":
    "Destruindo suas chaves, mensagens e arquivos. Leva alguns segundos e termina sozinho mesmo se o app for fechado.",
  "settings.wipe.keys_failed": "Não foi possível destruir as chaves",
  "settings.wipe.keys_failed_body":
    "Suas mensagens, contatos e carteira já foram, mas o aparelho se recusou a liberar suas chaves. Desbloqueie o aparelho e abra o Airhop de novo para terminar de apagar.",

  // ---- Settings: help and feedback ----
  "settings.help.contact": "Fale com a gente",
  "settings.help.contact_a11y": "Enviar um e-mail para {address}",
  "settings.help.bug": "Relatar um erro",
  "settings.help.bug_desc": "Abra uma issue no GitHub",
  "settings.help.bug_a11y": "Relatar um erro no GitHub",
  "settings.help.faq": "Perguntas frequentes",
  "settings.help.faq_desc": "Respostas para as dúvidas mais comuns",
  "settings.help.faq_a11y": "Abrir as perguntas frequentes",
  "settings.help.terms_desc": "Como o Airhop pode ser usado",
  "settings.help.terms_a11y": "Abrir os Termos de Serviço",
  "settings.help.privacy_desc": "O que não coletamos",
  "settings.help.privacy_a11y": "Abrir a Política de Privacidade",

  // ---- Settings: support ----
  "settings.support.card": "Cartão ou UPI",
  "settings.support.card_desc":
    "Internet banking e carteiras digitais, no mundo todo",
  "settings.support.card_a11y":
    "Apoiar por cartão, UPI, internet banking ou carteira digital",
  "settings.support.sponsors": "GitHub Sponsors",
  "settings.support.sponsors_desc":
    "Mensal ou uma única vez, sem taxa da plataforma",
  "settings.support.sponsors_a11y": "Apoiar pelo GitHub Sponsors",
  "settings.support.note":
    "Eu construo o Airhop no meu tempo livre. Não há investidores nem anúncios. Se ele for útil para você, uma contribuição ajuda muito a manter o desenvolvimento ativo. De todo jeito, todo recurso continua gratuito.",

  // ---- Settings: about and version ----
  "settings.about.version": "Versão",
  "settings.about.version_desc": "Versão atual",
  "settings.about.version_a11y": "Ver a versão e procurar atualizações",
  "settings.about.release_notes": "Notas da versão",
  "settings.about.release_notes_desc": "O que há de novo na última versão",
  "settings.about.release_notes_a11y":
    "Abrir as notas da última versão no GitHub",
  "settings.about.source": "Código-fonte",
  "settings.about.source_a11y": "Abrir o código-fonte no GitHub",
  "settings.about.licenses": "Licenças de código aberto",
  "settings.about.open_repo": "Abrir o repositório do {name}",
  "settings.about.licenses_desc": "Pacotes de código aberto de terceiros",
  "settings.about.licenses_a11y": "Ver as licenças de terceiros",
  "settings.version.codename": "Codinome",
  "settings.version.checking": "Verificando",
  "settings.version.check": "Procurar atualizações",
  "settings.version.checking_title": "Procurando atualizações",
  "settings.version.up_to_date": "Você está na versão mais recente.",
  "settings.version.release_notes": "Ver as notas da versão",
  "settings.version.credit": "Feito com {heart} por {author}",
  "settings.version.heart_a11y": "amor",
  "settings.version.number": "Versão {version}",
  "settings.version.update_to": "Atualizar para {version}",
  "settings.version.update_to_a11y": "Atualizar para a versão {version}",
  "settings.version.released_under": "Publicado sob a licença {license}",
  "settings.version.notes_a11y": "Ver as notas da versão {version}",
  "settings.version.tor_paused":
    "A busca por atualizações fica pausada enquanto o Tor está ligado, para não vazar seu IP. Veja a página de versões no navegador.",
  "settings.version.internet_off":
    "As atualizações ficam pausadas enquanto a internet está desligada. Ative {setting} em Configurações.",
  "settings.version.check_failed":
    "Não foi possível procurar atualizações. Verifique sua conexão e tente de novo.",
  "settings.version.downloading": "Baixando {percent}%",
  "settings.version.install": "Instalar",
  "settings.version.download_failed":
    "Falha no download. Verifique sua conexão e tente novamente.",

  // ---- Transfers: attachment kinds and the floating badge ----
  "transfer.too_large": "{kind} tem {size} e passa do limite de {cap}.",
  "transfer.failed.malformed":
    "Um anexo chegou danificado e não abriu. Peça para a pessoa enviar de novo.",
  "transfer.failed.unsupported_type":
    "Um anexo chegou num formato que este app não consegue abrir.",
  "transfer.failed.type_mismatch":
    "Um anexo foi recusado: o conteúdo não bate com o tipo de arquivo declarado.",
  "transfer.failed.storage":
    "Um anexo chegou mas não pôde ser salvo. Confira seu espaço livre.",
  "transfer.badge.waiting": "Aguardando · {name}",
  "transfer.badge.sending": "Enviando {name}",
  "transfer.badge.receiving": "Recebendo {name}",
  "transfer.kind.photo": "Foto",
  "transfer.kind.video": "Vídeo",
  "transfer.kind.voice": "Nota de voz",
  "transfer.this.photo": "Esta foto",
  "transfer.this.video": "Este vídeo",
  "transfer.this.voice": "Esta nota de voz",
  "transfer.this.file": "Este arquivo",
  "transfer.kind.document": "Documento",
  "transfer.kind.voice_preview": "Nota de voz",
  "transfer.kind.photo_preview": "Foto",
  "transfer.kind.video_preview": "Vídeo",
  "transfer.kind.document_preview": "Documento",

  // ---- System notifications ----
  "notif.channel.messages": "Mensagens",
  "notif.channel.nearby": "Pares por perto",
  "notif.channel.nearby_desc":
    "Um aviso ocasional quando a malha encontra gente dentro do alcance do Bluetooth.",
  "notif.channel.ring": "Chamada",
  "notif.channel.ring_desc":
    "Alertas de contatos que você permitiu chamar você.",
  "notif.nearby.body":
    "Dentro do alcance do Bluetooth agora. Toque para abrir a malha.",
  "notif.channel_message": "{sender}: {preview}",
  "notif.someone": "Alguém",
  "notif.notice_urgent": "Aviso urgente · {content}",
  "notif.notice": "Aviso · {content}",
  "notif.incoming_file": "Arquivo chegando",
  "notif.preview.photo": "📷 Foto",
  "notif.preview.voice": "🎤 Nota de voz",
  "notif.preview.video": "🎥 Vídeo",
  "notif.preview.document": "📄 Documento",
  "notif.preview.document_named": "📄 {name}",
  "notif.preview.ecash": "Ecash · {amount} {unit}",
  "notif.hidden.title": "Airhop",
  "notif.hidden.dm": "Mensagem nova",
  "notif.hidden.channel": "Atividade nova",
  "notif.hidden.mention": "Você foi mencionado",
  "notif.mention.title": "{sender} mencionou você",
  "notif.ring.hidden": "Chamada",
  "notif.ring.title": "{sender} está chamando você",
  "notif.ring.body": "Confira suas mensagens",
  "notif.action.reply": "Responder",
  "notif.action.send": "Enviar",
  "notif.action.mark_read": "Marcar como lido",
  "notif.reply.failed_title": "Não enviada",
  "notif.reply.failed_body":
    "Sua resposta para {chat} não foi enviada. Abra a conversa para tentar de novo.",
  "notif.reply.held_title": "Aguardando envio",
  "notif.reply.held_body":
    "Sua resposta para {chat} será enviada quando o Airhop estiver em execução.",
  "notif.reply.cut_title": "Enviada em parte",
  "notif.reply.cut_body":
    "Sua resposta para {chat} era longa demais, então o final não foi enviado.",
};

export const plurals: Plurals = {
  // ---- Dates ----
  "format.minutes_ago": {
    one: "há {count} minuto",
    many: "há {count} minutos",
    other: "há {count} minutos",
  },
  "format.hours_ago": {
    one: "há {count} hora",
    many: "há {count} horas",
    other: "há {count} horas",
  },
  "format.days_ago": {
    one: "há {count} dia",
    many: "há {count} dias",
    other: "há {count} dias",
  },

  // ---- Chats: channel list ----
  "chat.channels.show_more": {
    one: "Mostrar mais {count}",
    many: "Mostrar mais {count}",
    other: "Mostrar mais {count}",
  },
  "chat.channels.show_more_a11y": {
    one: "Mostrar mais {count} canal padrão",
    many: "Mostrar mais {count} canais padrão",
    other: "Mostrar mais {count} canais padrão",
  },

  // ---- Chats: vocabulary shared by both lists ----
  "a11y.unread_count": {
    one: "{label}, {count} não lida",
    many: "{label}, {count} não lidas",
    other: "{label}, {count} não lidas",
  },
  "a11y.new_count": {
    one: "{label}, {count} nova",
    many: "{label}, {count} novas",
    other: "{label}, {count} novas",
  },
  "chat.a11y.unread": {
    one: "{count} não lida",
    many: "{count} não lidas",
    other: "{count} não lidas",
  },
  "chat.thread.length_left": {
    one: "resta {count}",
    many: "restam {count}",
    other: "restam {count}",
  },
  "settings.general.retention_days": {
    one: "{count} dia",
    many: "{count} dias",
    other: "{count} dias",
  },
  "chat.info.group_reach": {
    one: "{reachable} de {count} membro alcançável",
    many: "{reachable} de {count} membros alcançáveis",
    other: "{reachable} de {count} membros alcançáveis",
  },
  "chat.group_members": {
    one: "Grupo privado  ·  {count} membro",
    many: "Grupo privado  ·  {count} membros",
    other: "Grupo privado  ·  {count} membros",
  },
  "chat.select.count": {
    one: "{count} selecionada",
    many: "{count} selecionadas",
    other: "{count} selecionadas",
  },
  "chat.select.forward": {
    one: "Encaminhar {count} mensagem",
    many: "Encaminhar {count} mensagens",
    other: "Encaminhar {count} mensagens",
  },
  "chat.forward.too_many_public": {
    one: "Uma sala pública mostra só {count} mensagem seguida de uma mesma pessoa, então o resto se perderia. Encaminhe menos de cada vez.",
    many: "Uma sala pública mostra só {count} mensagens seguidas de uma mesma pessoa, então o resto se perderia. Encaminhe menos de cada vez.",
    other:
      "Uma sala pública mostra só {count} mensagens seguidas de uma mesma pessoa, então o resto se perderia. Encaminhe menos de cada vez.",
  },
  "chat.voice.live_speaking_count": {
    one: "{count} falando",
    many: "{count} falando",
    other: "{count} falando",
  },

  // ---- Chats: thread ----
  "chat.thread.queued_more": {
    one: "Mais {count} aguardando para sair",
    many: "Mais {count} aguardando para sair",
    other: "Mais {count} aguardando para sair",
  },
  "chat.thread.across_bridge": {
    one: "{count} pessoa do outro lado da ponte",
    many: "{count} pessoas do outro lado da ponte",
    other: "{count} pessoas do outro lado da ponte",
  },
  "chat.thread.go_back_unread": {
    one: "Voltar, {count} não lida",
    many: "Voltar, {count} não lidas",
    other: "Voltar, {count} não lidas",
  },
  "chat.thread.notices_new": {
    one: "Avisos deste canal, {count} novo",
    many: "Avisos deste canal, {count} novos",
    other: "Avisos deste canal, {count} novos",
  },
  "chat.thread.jump_latest_new": {
    one: "Ir para a última mensagem, {count} nova",
    many: "Ir para a última mensagem, {count} novas",
    other: "Ir para a última mensagem, {count} novas",
  },
  "chat.board.urgent_many": {
    one: "{count} novo aviso urgente · abrir Avisos",
    many: "{count} novos avisos urgentes · abrir Avisos",
    other: "{count} novos avisos urgentes · abrir Avisos",
  },
  "chat.info.add_count": {
    one: "Adicionar {count}",
    many: "Adicionar {count}",
    other: "Adicionar {count}",
  },
  "chat.notices.fades_in_hours": {
    one: "some em {count} hora",
    many: "some em {count} horas",
    other: "some em {count} horas",
  },
  "chat.notices.fades_in_days": {
    one: "some em {count} dia",
    many: "some em {count} dias",
    other: "some em {count} dias",
  },

  // ---- Chats: notification center ----
  "chat.notif.actions_body": {
    one: "Há {count} notificação nesta lista. Limpar tira só daqui, e a mensagem continua não lida na conversa dela. Marcar tudo como lido limpa os dois.",
    many: "Há {count} notificações nesta lista. Limpar tira só daqui, e as mensagens continuam não lidas nas conversas delas. Marcar tudo como lido limpa os dois.",
    other:
      "Há {count} notificações nesta lista. Limpar tira só daqui, e as mensagens continuam não lidas nas conversas delas. Marcar tudo como lido limpa os dois.",
  },
  "chat.notif.clear_all_a11y": {
    one: "Limpar {count} notificação",
    many: "Limpar todas as {count} notificações",
    other: "Limpar todas as {count} notificações",
  },

  // ---- Mesh: peer list ----
  "mesh.peers_in_range": {
    one: "{count} par ao alcance",
    many: "{count} pares ao alcance",
    other: "{count} pares ao alcance",
  },
  "mesh.peer.hops_away": {
    one: "a {count} salto",
    many: "a {count} saltos",
    other: "a {count} saltos",
  },
  "chat.presence.active": {
    one: "{count} ativo",
    many: "{count} ativos",
    other: "{count} ativos",
  },
  "chat.presence.nearby": {
    one: "{count} por perto",
    many: "{count} por perto",
    other: "{count} por perto",
  },
  "chat.presence.members": {
    one: "{count} membro",
    many: "{count} membros",
    other: "{count} membros",
  },

  // ---- Mesh: status banners ----
  "mesh.banner.bridge_across": {
    one: "Ponte de malha ligada · {count} pessoa do outro lado da ponte",
    many: "Ponte de malha ligada · {count} pessoas do outro lado da ponte",
    other: "Ponte de malha ligada · {count} pessoas do outro lado da ponte",
  },

  // ---- Wallet: mints ----
  "wallet.mint.split_across": {
    one: "Saldo espalhado por {count} casa de emissão. Mova para uma só.",
    many: "Saldo espalhado por {count} casas de emissão. Mova para uma só.",
    other: "Saldo espalhado por {count} casas de emissão. Mova para uma só.",
  },
  "wallet.mint.remove_pending": {
    one: "{count} pagamento em {mint} ainda não foi concluído. Remover a casa de emissão o abandona, com tudo o que ele ainda traria de volta.",
    many: "{count} pagamentos em {mint} ainda não foram concluídos. Remover a casa de emissão os abandona, com tudo o que eles ainda trariam de volta.",
    other:
      "{count} pagamentos em {mint} ainda não foram concluídos. Remover a casa de emissão os abandona, com tudo o que eles ainda trariam de volta.",
  },

  // ---- Wallet: Lightning ----
  "wallet.ln.pending_deposits": {
    one: "{count} recarga aguardando pagamento. Verificada de novo sempre que o app abre.",
    many: "{count} recargas aguardando pagamento. Verificadas de novo sempre que o app abre.",
    other:
      "{count} recargas aguardando pagamento. Verificadas de novo sempre que o app abre.",
  },

  // ---- Wallet: recovery phrase ----
  "wallet.backup.recovered": {
    one: "{count} moeda não gasta recuperada de {mints}.",
    many: "{count} moedas não gastas recuperadas de {mints}.",
    other: "{count} moedas não gastas recuperadas de {mints}.",
  },
  "wallet.backup.already_held": {
    one: "{count} moeda encontrada já está nesta carteira, então não foi contada de novo.",
    many: "{count} moedas encontradas já estão nesta carteira, então não foram contadas de novo.",
    other:
      "{count} moedas encontradas já estão nesta carteira, então não foram contadas de novo.",
  },
  "wallet.backup.already_spent": {
    one: "{count} moeda foi encontrada, mas já estava gasta, então nada foi creditado. Isso é normal: toda moeda que você já gastou continua aparecendo nos registros que a casa de emissão mantém.",
    many: "{count} moedas foram encontradas, mas já estavam gastas, então nada foi creditado. Isso é normal: toda moeda que você já gastou continua aparecendo nos registros que a casa de emissão mantém.",
    other:
      "{count} moedas foram encontradas, mas já estavam gastas, então nada foi creditado. Isso é normal: toda moeda que você já gastou continua aparecendo nos registros que a casa de emissão mantém.",
  },

  // ---- Wallet: pending and activity ----
  "wallet.activity.show_more": {
    one: "Mostrar mais {count}",
    many: "Mostrar mais {count}",
    other: "Mostrar mais {count}",
  },
  "wallet.activity.show_more_a11y": {
    one: "Mostrar mais {count} pagamento",
    many: "Mostrar mais {count} pagamentos",
    other: "Mostrar mais {count} pagamentos",
  },
  "wallet.mint.unconfirmed_count": {
    one: "{count} não confirmado",
    many: "{count} não confirmados",
    other: "{count} não confirmados",
  },
  "wallet.send.stale_fee_note": {
    one: "As taxas foram conferidas pela última vez há {count} dia. Se esta casa de emissão aumentou a dela desde então, o envio pode custar um pouco mais.",
    many: "As taxas foram conferidas pela última vez há {count} dias. Se esta casa de emissão aumentou a dela desde então, o envio pode custar um pouco mais.",
    other:
      "As taxas foram conferidas pela última vez há {count} dias. Se esta casa de emissão aumentou a dela desde então, o envio pode custar um pouco mais.",
  },
  "wallet.spent_removed_detail": {
    one: "{count} moeda já estava gasta e foi removida.",
    many: "{count} moedas já estavam gastas e foram removidas.",
    other: "{count} moedas já estavam gastas e foram removidas.",
  },

  // ---- Settings ----
  "settings.diag.no_peers_desc": {
    one: "{count} enlace de rádio aberto",
    many: "{count} enlaces de rádio abertos",
    other: "{count} enlaces de rádio abertos",
  },
  "settings.general.undo_seconds": {
    one: "{count} segundo",
    many: "{count} segundos",
    other: "{count} segundos",
  },
  "settings.network.custom_added": {
    one: "{count} de {max} adicionado",
    many: "{count} de {max} adicionados",
    other: "{count} de {max} adicionados",
  },
  "settings.network.relay_limit": {
    one: "Você pode adicionar {count} relay. Remova-o para adicionar outro.",
    many: "Você pode adicionar {count} relays. Remova um para adicionar outro.",
    other:
      "Você pode adicionar {count} relays. Remova um para adicionar outro.",
  },

  // ---- Transfers ----
  "transfer.badge.active_count": {
    one: "{count} transferência",
    many: "{count} transferências",
    other: "{count} transferências",
  },
  "transfer.badge.a11y": {
    one: "{label}, {count} por cento. Abrir a conversa.",
    many: "{label}, {count} por cento. Abrir a conversa.",
    other: "{label}, {count} por cento. Abrir a conversa.",
  },

  // ---- System notifications ----
  "notif.nearby.title": {
    "=1": "Alguém por perto",
    one: "{count} pessoa por perto",
    many: "{count} pessoas por perto",
    other: "{count} pessoas por perto",
  },
};

export const ptBR = { strings, plurals };

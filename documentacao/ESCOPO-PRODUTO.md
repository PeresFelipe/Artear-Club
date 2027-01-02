# Artear Club — Escopo do Produto e Fundação Técnica

> **Documento de escopo funcional (v0.2)**
>
> Data: 02/01/2027
> Status: decisões de produto registradas; pendências identificadas na seção 16
> Repositório: https://github.com/PeresFelipe/Artear-Club

---

## 1. Visão do produto

O **Artear Club** será uma plataforma web responsiva para divulgar, organizar e vender experiências presenciais de atividades manuais e artísticas promovidas pelo Artear.

Exemplos de experiências: pintura em tela, pintura em taças, oficinas artesanais e outras atividades criativas. O catálogo deve permitir que novas modalidades sejam cadastradas sem exigir mudanças estruturais no sistema.

A plataforma deve substituir processos hoje distribuídos entre conversas, planilhas, calendários, transferências e mensagens manuais por uma jornada centralizada, clara e rastreável.

### 1.1 Problema que queremos resolver

- O cliente precisa consultar informações em diferentes canais para descobrir uma experiência e concluir uma reserva.
- A disponibilidade de vagas, os pagamentos e a lista de participantes podem ficar espalhados em controles separados.
- Confirmações, comprovantes, endereços, lembretes e links de grupos são enviados manualmente.
- O proprietário perde tempo conciliando informações e corre o risco de trabalhar com dados desatualizados.
- O cliente não tem necessariamente um local único para consultar seus próximos eventos.

### 1.2 Visão

> Permitir que uma pessoa descubra uma experiência, escolha uma data, reserve e pague sua vaga e receba todas as orientações para participar — enquanto o Artear administra a operação em um único painel.

### 1.3 Resultados esperados

1. Reduzir o trabalho operacional repetitivo.
2. Evitar reservas duplicadas e vendas acima da capacidade.
3. Diminuir dúvidas e mensagens necessárias antes do evento.
4. Dar visibilidade de agenda, ocupação, pagamentos e participantes.
5. Criar uma experiência de compra simples em celular e computador.
6. Manter histórico confiável de reservas, pagamentos e comunicações.

---

## 2. Objetivos, limites e princípios

### 2.1 Objetivos do MVP

- Ter uma área pública para conhecer o Artear e suas experiências.
- Exibir calendário e lista de sessões com disponibilidade.
- Permitir cadastro/login e identificação do cliente.
- Permitir reservar uma ou mais vagas em uma sessão.
- Gerar uma cobrança Pix por meio de um provedor de pagamento.
- Confirmar pagamentos por notificação confiável do provedor (webhook).
- Exibir o estado da reserva e o histórico do cliente.
- Enviar confirmação, comprovante/recibo operacional e instruções por e-mail e WhatsApp, conforme integrações e consentimentos disponíveis.
- Permitir adicionar a sessão à agenda do cliente, começando por link de Google Agenda e/ou arquivo ICS.
- Disponibilizar ao proprietário um painel para administrar experiências, sessões, vagas, reservas e pagamentos.
- Permitir configurar endereço, instruções de chegada e link de grupo de WhatsApp por sessão.
- Funcionar em telas pequenas, médias e grandes.

### 2.2 Fora do MVP (planejado para fases futuras)

- Aplicativo nativo Android/iOS.
- Marketplace com vários organizadores independentes.
- Planos de assinatura, clube de membros ou recorrência.
- Programa de pontos, gamificação e indicação.
- Cupons complexos, campanhas automatizadas e precificação dinâmica.
- Transferência de titularidade e venda secundária de vagas.
- Integração bidirecional completa com Google Calendar via OAuth.
- Chat interno.
- Emissão fiscal integrada. A necessidade de nota fiscal deve ser levantada com a contabilidade e tratada em escopo próprio.
- Automação de inclusão de participantes em grupos de WhatsApp. O MVP pode fornecer um link de convite controlado pelo proprietário.

Esses itens não estão descartados; apenas não devem atrasar a validação da jornada principal.

### 2.3 Princípios de produto

- **Mobile-first, não mobile-only:** a experiência deve ser excelente em celular e também aproveitar telas maiores.
- **Uma fonte de verdade:** calendário, capacidade, reservas e pagamentos devem usar os mesmos dados centrais.
- **Automatizar com rastreabilidade:** toda automação relevante deve registrar o que aconteceu e seu resultado.
- **Falha segura:** falha de integração não pode criar pagamento aprovado ou reserva confirmada indevidamente.
- **Simplicidade operacional:** telas administrativas devem priorizar tarefas frequentes, não apenas gráficos.
- **Evolução gradual:** começar com um produto coeso, sem construir uma arquitetura distribuída desnecessária.
- **Privacidade por padrão:** coletar somente os dados necessários para a operação.

---

## 3. Público-alvo e personas

As personas abaixo são hipóteses iniciais de produto. Devem ser confirmadas com conversas com clientes atuais e observação do processo de venda.

### 3.1 Cliente que busca uma atividade diferente

- Quer sair da rotina e fazer algo manual, artístico ou criativo.
- Descobre o evento por Instagram, indicação, WhatsApp ou busca.
- Precisa entender rapidamente o que será feito, quanto custa, quando acontece, onde será e o que está incluso.
- Valoriza fotos reais, linguagem acolhedora e instruções claras.
- Pode não ter familiaridade com processos digitais complexos.

**Necessidade principal:** reservar e pagar sem precisar negociar cada etapa por mensagem.

### 3.2 Cliente que organiza uma saída em grupo

- Quer comprar duas ou mais vagas para amigos, família ou casal.
- Precisa visualizar a disponibilidade de uma sessão e entender como informar os participantes.
- Quer compartilhar facilmente a página da experiência.

**Necessidade principal:** conseguir reservar mais de uma vaga sem risco de separar o grupo em sessões diferentes.

### 3.3 Proprietário/organizador do Artear

- Cria experiências e define quando serão realizadas.
- Precisa controlar capacidade, preço, endereço, materiais e orientações.
- Acompanha pagamentos pendentes, confirmados, cancelamentos e lista de participantes.
- Precisa enviar comunicados sem reconstruir manualmente listas de contatos.

**Necessidade principal:** controlar a operação em um painel confiável e reduzir tarefas repetitivas.

### 3.4 Colaborador operacional (possível perfil futuro)

- Pode apoiar check-in, recepção e organização no dia do evento.
- Não precisa necessariamente ter acesso a configurações, relatórios financeiros ou dados administrativos sensíveis.

**Necessidade principal:** consultar apenas a lista e as informações necessárias para executar o evento.

Este perfil é uma possibilidade futura, sem acesso ou área própria no lançamento. A decisão aprovada para o MVP mantém o Administrativo acessível somente às proprietárias.

---

## 4. Perfis, permissões e áreas do sistema

A plataforma deve separar claramente a experiência pública/cliente da experiência administrativa. A separação deve ser feita por autorização no servidor, não apenas escondendo botões na interface.

| Perfil | Permissões principais |
|---|---|
| Visitante | Ver páginas públicas, experiências, sessões, preços e disponibilidade aproximada. |
| Cliente autenticado | Gerenciar seus dados, criar reservas, pagar, consultar reservas e acessar instruções liberadas para suas reservas. |
| Proprietárias | Acesso total à área Administrativo, incluindo operação, configurações, catálogo, agenda, reservas, pagamentos, clientes e relatórios. |

Um usuário pode comprar como cliente e, se autorizado, também ter acesso administrativo. O sistema deve permitir múltiplos papéis sem confundir permissões.

### 4.1 Área do cliente

- Início e apresentação do Artear.
- Catálogo de experiências.
- Página de detalhes de uma experiência.
- Calendário/listagem de sessões.
- Detalhe da sessão e disponibilidade.
- Cadastro, login, recuperação de acesso e perfil.
- Checkout e pagamento.
- Tela de confirmação/estado da reserva.
- Minhas reservas.
- Detalhe da reserva: data, horário, endereço, instruções, status e participantes.
- Ações de adicionar à agenda, abrir rota, compartilhar e acessar grupo de WhatsApp quando liberado.
- Central de avisos ou histórico de comunicações (pode ser simplificado no MVP).

### 4.2 Área Administrativo

A área Administrativo é exclusiva das proprietárias no lançamento. A permissão fica vinculada à conta autenticada da proprietária; um contato de e-mail verificado pode ser usado para convidar e identificar a conta, mas digitar um endereço não concede acesso. Cliente e Administrativo são as duas áreas principais do produto; não haverá uma terceira visão para financeiro ou check-in. As informações e ações administrativas abaixo ficam reunidas nessa área. A autorização deve ser aplicada no servidor, não apenas ocultando controles na interface.

- Visão geral da operação: próximas sessões, ocupação, pagamentos pendentes e alertas.
- Calendário administrativo por dia/semana/mês.
- Cadastro e edição de experiências.
- Cadastro e edição de sessões.
- Configuração de local, capacidade, preço, duração e orientações.
- Lista de reservas por sessão.
- Detalhes de clientes e participantes, com acesso mínimo necessário.
- Consulta de pagamentos e conciliação de status.
- Consulta de tentativas de pagamento, estado da cobrança Pix e conciliação com o provedor.
- Cancelamento de sessão, cancelamento individual e registro de reembolso.
- Envio de avisos para uma sessão ou reserva.
- Configuração de modelos e canais de comunicação.
- Configuração de endereço e link de grupo de WhatsApp.
- Relatórios básicos de vendas, ocupação e cancelamentos.
- Auditoria de ações administrativas.

---

## 5. Conceitos centrais do domínio

É importante separar **experiência** de **sessão**:

- **Experiência:** o produto/oficina que o Artear oferece, por exemplo, “Pintura em taça”.
- **Sessão:** uma ocorrência dessa experiência em uma data e horário específicos, com local, preço e capacidade definidos.

Uma experiência pode ter várias sessões. Cada sessão pode ter capacidade, preço, local e instruções próprios. Essa separação permite abrir novas datas sem duplicar a descrição e as imagens da experiência.

Outros conceitos:

- **Reserva:** intenção confirmável de ocupar uma ou mais vagas em uma sessão.
- **Participante:** pessoa que efetivamente comparecerá; pode ser diferente de quem pagou.
- **Pagamento:** operação financeira vinculada à reserva.
- **Comprovante:** documento/registro de pagamento; deve ser distinguido de uma captura enviada pelo cliente para análise manual.
- **Aviso:** comunicação operacional enviada ao cliente ou a um grupo de clientes.
- **Local:** endereço físico onde uma sessão acontecerá.

---

## 6. Fluxos principais

### 6.1 Jornada do cliente — descobrir, reservar e participar

1. Acessa o site por celular ou computador.
2. Visualiza experiências em destaque e próximas datas.
3. Filtra/consulta o calendário.
4. Abre um evento e entende atividade, duração, preço, materiais, a exigência de participação exclusiva para maiores de 18 anos, o que está incluso e o que precisa levar.
5. Escolhe um evento com vagas disponíveis ou entra na lista de espera se estiver esgotado.
6. Informa quantidade de vagas e os dados necessários de cada participante; o sistema valida a idade mínima de 18 anos na data da experiência.
7. Faz login/cadastro ou se identifica antes de concluir a reserva.
8. Confere resumo, política de cancelamento e valor total.
9. Inicia pagamento.
10. Acompanha o status sem precisar reenviar mensagens.
11. Após confirmação, recebe os detalhes da reserva e instruções.
12. Adiciona a sessão à agenda, consulta o endereço e acessa o link do grupo, caso exista.
13. Recebe lembrete antes da sessão.
14. Comparece; o proprietário pode realizar check-in.
15. A reserva permanece no histórico.

### 6.2 Fluxograma da jornada do cliente

```mermaid
flowchart TD
    A[Entrar no site] --> B[Explorar experiências]
    B --> C[Consultar calendário e sessões]
    C --> D[Selecionar sessão]
    D --> E{Há vagas disponíveis?}
    E -- Não --> F[Exibir indisponibilidade]
    F --> C
    E -- Sim --> G[Escolher quantidade de vagas]
    G --> H[Login ou cadastro]
    H --> I[Conferir resumo e política]
    I --> J[Criar reserva temporária]
    J --> K[Iniciar pagamento]
    K --> L{Pagamento confirmado?}
    L -- Sim --> M[Confirmar reserva]
    M --> N[Enviar confirmação e instruções]
    N --> O[Adicionar à agenda e preparar participação]
    O --> P[Check-in no evento]
    L -- Não / expirado --> Q[Exibir status e opções de nova tentativa]
    Q --> R[Expirar/liberar vagas conforme regra]
```

### 6.3 Jornada do proprietário

1. Entra no painel administrativo.
2. Consulta resumo de operação e alertas.
3. Cadastra uma experiência ou reutiliza uma já existente.
4. Cria uma ou várias sessões com data, hora, duração, local, preço e capacidade.
5. Publica as sessões.
6. Acompanha reservas e pagamentos.
7. Trata exceções: cobrança Pix não conciliada, pagamento tardio, cancelamento ou reembolso.
8. Envia avisos sobre uma sessão.
9. Consulta lista de participantes e realiza check-in.
10. Finaliza a sessão e acompanha indicadores.

### 6.4 Fluxograma da operação do proprietário

```mermaid
flowchart TD
    A[Login administrativo] --> B[Painel de operação]
    B --> C{O que precisa fazer?}
    C --> D[Criar/editar experiência]
    C --> E[Criar/editar sessão]
    C --> F[Consultar reservas e pagamentos]
    C --> G[Enviar aviso]
    C --> H[Consultar participantes e check-in]
    D --> I[Salvar rascunho]
    E --> J[Validar data, local, preço e capacidade]
    J --> K[Publicar sessão]
    F --> L{Existe pendência?}
    L -- Sim --> M[Analisar pagamento ou solicitação]
    L -- Não --> B
    M --> B
    G --> B
    H --> B
    I --> B
    K --> B
```

### 6.5 Fluxo de pagamento e confirmação

O front-end nunca deve ser a autoridade final sobre o pagamento. A confirmação deve vir do provedor por webhook autenticado e validado. A consulta de status no servidor também pode ser usada como reconciliação, mas não se deve confiar apenas no retorno visual do navegador.

```mermaid
sequenceDiagram
    actor Cliente
    participant Web as Plataforma
    participant DB as Banco de dados
    participant PSP as Provedor de pagamento
    participant Msg as Serviço de notificações

    Cliente->>Web: Solicita reserva
    Web->>DB: Cria reserva temporária e bloqueia vagas
    Web->>PSP: Cria cobrança Pix
    PSP-->>Web: Retorna cobrança/QR Code
    Web-->>Cliente: Exibe QR Code e prazo
    PSP->>Web: Webhook de pagamento
    Web->>Web: Valida assinatura e idempotência
    Web->>DB: Atualiza pagamento e reserva em transação
    Web->>Msg: Solicita confirmação
    Msg-->>Cliente: Envia e-mail/WhatsApp
    Web-->>Cliente: Exibe reserva confirmada
```

### 6.6 Regras obrigatórias para pagamentos e vagas

- O bloqueio de vagas deve ser atômico/transacional para impedir que duas compras ocupem a última vaga simultaneamente.
- A vaga ficará retida por **10 minutos**, contados da criação da cobrança Pix e da apresentação dos dados de pagamento ao cliente.
- O prazo de expiração da cobrança Pix no provedor deverá ser compatível com esses 10 minutos.
- Ao atingir o limite, o servidor consultará o provedor antes de liberar a vaga, para não confundir atraso de webhook com ausência de pagamento.
- Se o provedor confirmar o pagamento, a reserva será confirmada mesmo que o webhook tenha chegado depois do prazo.
- Se o provedor confirmar que não houve pagamento ou que a cobrança expirou, a reserva temporária será expirada e a vaga liberada.
- Se o estado permanecer inconclusivo por indisponibilidade do provedor, não confirmar a reserva nem liberar a vaga às cegas; gerar alerta e executar conciliação segura.
- Pagamentos confirmados depois de a reserva ter expirado e a vaga ter sido disponibilizada devem ser tratados como pagamento tardio, sem ultrapassar a capacidade. O sistema deverá gerar exceção para conciliação e solução financeira, sem confirmar uma vaga já ocupada.

- Webhooks podem chegar repetidos ou fora de ordem: processar com idempotência e validar transições de estado.
- A aplicação deve guardar o identificador externo da cobrança e o histórico dos eventos financeiros relevantes.
- Um pagamento confirmado não deve ser revertido por um webhook atrasado de falha.
- Reembolso é uma operação própria, rastreável e vinculada ao pagamento original.
- O status de pagamento e o status da reserva são conceitos separados.
- O sistema deve possuir rotina de reconciliação para cobranças que ficaram em estado desconhecido.
- Nunca armazenar dados de cartão; cartão não será aceito no MVP. Os dados e referências Pix devem ser armazenados somente no mínimo necessário para operação, auditoria e conciliação.

### 6.7 Pagamento exclusivamente integrado

O MVP aceitará **somente Pix por meio de um provedor integrado**. A confirmação da reserva ocorrerá exclusivamente após confirmação autêntica do provedor, por webhook validado e/ou consulta de status no servidor.

- O cliente não enviará imagem, PDF ou captura de tela de comprovante.
- Não haverá fila administrativa para aprovar/rejeitar comprovantes manuais.
- A plataforma exibirá o estado da cobrança e, após confirmação do provedor, a confirmação/recibo operacional definido para o produto.
- Comprovante gerado pelo banco ou provedor continua sendo distinto de recibo operacional emitido pela plataforma.
- Pagamentos manuais por chave Pix estática ou transferência fora da cobrança integrada não fazem parte do MVP.


---


### 6.8 Check-in, saída antecipada e solicitações após a chegada

**Status:** diretriz operacional proposta pelo fornecedor da solução; confirmar com as proprietárias e revisar juridicamente antes de publicar os termos.

- O check-in é o registro operacional de que o participante chegou e teve sua entrada confirmada. Ele não deve ser tratado pelo sistema como prova de permanência até o fim da experiência.
- Depois que o check-in for registrado, a ação de **cancelamento automático pelo próprio cliente** ficará indisponível na plataforma.
- No lugar da ação automática, a reserva deverá exibir um caminho direto, claro e fácil para **solicitar cancelamento ou falar sobre a reserva com as responsáveis**. O canal indicado deverá levar ao contato oficial definido pelas proprietárias, sem etapas desnecessárias.
- A solicitação será recebida e tratada diretamente pelas responsáveis. O sistema não aprovará automaticamente reembolso proporcional nem rejeitará toda solicitação apenas porque existe um check-in.
- Se o participante decidir sair antes do encerramento, não haverá cálculo automático de reembolso proporcional pelo tempo não utilizado, nem cobrança adicional separada pelos materiais. Situações excepcionais e reclamações sobre falha ou divergência na experiência serão avaliadas pelas responsáveis, observados os direitos legais aplicáveis.
- O preço deverá ser apresentado como valor único da experiência, incluindo a participação e os materiais previstos na oferta. Custos de materiais preparados ou separados são controles operacionais internos; não devem virar uma dívida adicional do participante nem, isoladamente, fundamento automático para negar direito legal.
- Oferecer duas formas de realizar o check-in, disponíveis no mesmo painel administrativo:
  1. **Manual:** a responsável abre a lista da sessão, pesquisa/localiza o participante e confirma o check-in.
  2. **QR Code:** a responsável usa a câmera do celular/dispositivo para ler o QR Code individual do ingresso/participante e confirma o check-in.
- As duas formas devem chamar a mesma operação no servidor e produzir exatamente o mesmo registro. O check-in é por participante/ingresso, mesmo quando uma compra contém várias vagas.
- O QR Code deve conter somente um identificador/token aleatório e não dados pessoais. O servidor valida o token, a sessão, o estado da reserva e se aquele participante já teve check-in; não confiar apenas no conteúdo visual do QR Code.
- O token do QR Code deve ser único e não previsível. Armazenar no banco somente seu hash, não o token em texto puro. A emissão, eventual regeneração e invalidação devem ser controladas pelo servidor.
- A leitura deve ocorrer em uma tela administrativa autenticada por pessoa autorizada, nunca por uma página pública que permita ao próprio participante marcar sua entrada sem conferência.
- Se o QR Code estiver indisponível, ilegível ou o dispositivo não permitir leitura, a responsável poderá concluir o check-in pela lista manual.
- Se o participante já estiver com check-in registrado, uma nova leitura ou tentativa manual deverá informar que ele já entrou, sem criar outro registro ou duplicar a operação.
- Registrar método utilizado (manual ou QR Code), data/hora e responsável pelo check-in para auditoria.
- Não criar controle de saída, duração individual de permanência ou status automático de “experiência concluída”.
- A interface e os termos não devem afirmar que o check-in representa renúncia a direitos legais. A aplicabilidade do art. 49 do CDC e do art. 16 do Decreto nº 13.108/2026 às experiências e ingressos do Artear deverá ser confirmada com assessoria jurídica. Se o Decreto for aplicável, o canal de arrependimento deverá permanecer específico, claro e de fácil acesso, sem procedimento que dificulte ou retarde o cancelamento.

Referências normativas para revisão:
- [Código de Defesa do Consumidor — art. 49](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm).
- [Decreto nº 13.108/2026 — arts. 1º e 16](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13108.htm).


### 6.9 Cancelamento voluntário, reembolso e liberação de vagas

**Status:** decisões informadas pelo fornecedor durante a descoberta; confirmar com as proprietárias e validar juridicamente antes de publicar os termos.

#### 6.9.1 Prazo e cancelamento pelo cliente

- Permitir cancelamento comercial pelo autoatendimento da área da reserva até **24 horas antes do horário exato de início** da sessão, considerando o fuso do evento.
- Ao confirmar o cancelamento dentro do prazo, o sistema cancela a(s) vaga(s) selecionada(s), solicita automaticamente o reembolso integral do valor pago correspondente e libera a capacidade para nova compra.
- Permitir cancelamento total ou parcial: em uma compra com várias vagas, o cliente pode selecionar quais participantes/ingressos deseja cancelar. As demais vagas permanecem ativas.
- Em cancelamento parcial, o reembolso corresponde ao valor efetivamente pago e alocado à(s) vaga(s) cancelada(s), conforme a discriminação registrada na compra. O valor atribuído a cada ingresso deve ser preservado para evitar recálculos com preços ou regras posteriores.
- A confirmação do cancelamento deve atualizar os estados das vagas e a capacidade em uma única operação transacional. A vaga é liberada uma única vez, sem risco de venda duplicada.
- O reembolso é solicitado automaticamente ao provedor, mas seu processamento financeiro possui estado próprio: solicitado, em processamento, concluído ou com falha. A interface não deve prometer que o dinheiro estará disponível instantaneamente.
- Se o provedor falhar ou não confirmar o reembolso, a reserva continua cancelada e a vaga permanece liberada; o sistema gera alerta administrativo, mantém o reembolso pendente/ com falha e permite conciliação e nova tentativa controlada, sem duplicar estorno.
- Todas as ações devem ser idempotentes e auditáveis: pedido, confirmação, ingressos afetados, valor, responsável (quando houver ação administrativa), resposta do provedor e liberação da capacidade.

#### 6.9.2 Últimas 24 horas e direitos legais

- Nas últimas 24 horas anteriores ao início, o cancelamento comercial automático deixa de ser oferecido. A reserva mantém um canal direto e acessível para registrar o pedido e encaminhá-lo às responsáveis.
- O prazo comercial de 24 horas não limita direitos legais de arrependimento que sejam aplicáveis. O canal legal deve permanecer claro e acessível, observando o CDC, art. 49, e, se as experiências forem abrangidas pelo Decreto nº 13.108/2026, seu art. 16. A incidência e o fluxo exato precisam de validação jurídica.
- Esta política trata da desistência iniciada pelo cliente. Cancelamento, adiamento ou alteração relevante promovidos pela organização seguem política própria e revisão jurídica separada.

#### 6.9.3 Não comparecimento

- Se o participante não tiver check-in até o encerramento da sessão, poderá ser registrado como não comparecimento (*no-show*), com possibilidade de correção administrativa auditada em caso de falha no registro de entrada.
- Não gerar reembolso automático por não comparecimento.
- Solicitações excepcionais e direitos legais aplicáveis continuam podendo ser avaliados pelas responsáveis; a ausência não deve ser usada pelo sistema como motivo para rejeição automática de todo e qualquer pedido.


## 7. Requisitos funcionais

Prioridade: **P0** = indispensável para o MVP; **P1** = importante, pode entrar após o fluxo principal; **P2** = evolução.

| ID | Requisito | Prioridade |
|---|---|---|
| RF-001 | Exibir página institucional e catálogo de experiências | P0 |
| RF-002 | Exibir calendário/lista de sessões e disponibilidade | P0 |
| RF-003 | Exibir página de detalhes da experiência e da sessão | P0 |
| RF-004 | Permitir cadastro, login, logout e recuperação de acesso | P0 |
| RF-005 | Permitir reservar uma ou mais vagas em uma sessão | P0 |
| RF-006 | Bloquear vagas temporariamente durante o checkout | P0 |
| RF-007 | Criar cobrança Pix com QR Code e código copia-e-cola pelo provedor | P0 |
| RF-008 | Confirmar pagamento por webhook e atualizar a reserva | P0 |
| RF-009 | Exibir status de reserva e histórico para o cliente | P0 |
| RF-010 | Enviar confirmação transacional por e-mail e WhatsApp após pagamento confirmado | P0 |
| RF-011 | Permitir ao proprietário cadastrar experiências e sessões | P0 |
| RF-012 | Permitir ao proprietário consultar reservas, participantes e pagamentos | P0 |
| RF-013 | Permitir configurar local e instruções da sessão | P0 |
| RF-014 | Gerar link de Google Agenda e/ou arquivo ICS | P1 |
| RF-015 | Enviar confirmação e lembretes por WhatsApp por provedor oficial | P1 |
| RF-016 | Permitir configurar link do grupo de WhatsApp por sessão | P1 |
| RF-017 | Permitir ao proprietário enviar avisos por sessão | P1 |
| RF-018 | Permitir cancelamento total ou parcial até 24 horas antes, com reembolso integral automático e liberação segura das vagas | P1 |
| RF-019 | Solicitar reembolsos automaticamente ao provedor e acompanhar seus estados, falhas e conciliação | P1 |
| RF-020 | Não oferecer upload/análise manual de comprovantes; confirmar reservas exclusivamente pelo provedor Pix integrado | P0 |
| RF-021 | Relatório básico de vendas, ocupação e cancelamentos | P1 |
| RF-022 | Check-in de participantes pela lista manual ou leitura de QR Code individual | P1 |
| RF-023 | Exibir evento esgotado e permitir entrada em lista de espera, notificando clientes quando uma vaga reabrir | P1 |
| RF-024 | Integração OAuth bidirecional com Google Calendar | P2 |
| RF-025 | Cupons, campanhas e automações avançadas | P2 |
| RF-026 | Restringir inscrições e participação a pessoas com 18 anos ou mais na data da experiência | P0 |
| RF-027 | Nas últimas 24 horas ou após check-in, encaminhar solicitações às responsáveis, preservando o canal e os direitos legais aplicáveis | P1 |
| RF-028 | Permitir cancelamento parcial de participantes/ingressos, mantendo as demais vagas da compra ativas | P1 |
| RF-029 | Registrar não comparecimento após encerramento da sessão, sem reembolso automático | P1 |
| RF-030 | Enviar confirmação por WhatsApp e e-mail após pagamento, com endereço liberado imediatamente | P0 |
| RF-031 | Emitir QR Code individual por participante; enviar cópia ao comprador e o código individual ao participante por WhatsApp e e-mail quando disponível | P0 |
| RF-032 | Enviar lembretes automáticos 24 horas e 2 horas antes da sessão por WhatsApp e e-mail | P1 |
| RF-033 | Publicar imediatamente eventos criados pelas pessoas autorizadas, sem aprovação adicional | P0 |
| RF-034 | Duplicar evento anterior como novo rascunho, sem copiar reservas, pagamentos, participantes ou check-ins | P1 |
| RF-035 | Exibir evento esgotado e permitir cadastro em lista de espera com notificação quando houver vaga | P1 |
| RF-036 | Permitir personalização individual de textos, imagens, logotipos e elementos visuais por evento | P1 |
| RF-037 | Após a primeira venda confirmada, permitir somente correções textuais; bloquear edição de data, horário e demais campos não textuais | P0 |

---

## 8. Requisitos não funcionais e boas práticas

### 8.1 Responsividade e experiência

- Projetar mobile-first com layouts fluidos e pontos de quebra definidos pelo conteúdo, não por modelos específicos de aparelho.
- Validar larguras pequenas, tablets, notebooks, monitores grandes e orientação horizontal.
- Não permitir rolagem horizontal acidental em páginas comuns.
- Usar imagens responsivas, dimensões reservadas e formatos otimizados.
- Manter formulários curtos, com validação próxima ao campo e mensagens de erro compreensíveis.
- No celular, priorizar ações principais acessíveis com uma mão.
- Calendário deve ter alternativa em lista para telas estreitas e tecnologias assistivas.
- Considerar estados de carregamento, vazio, erro, sucesso e conexão instável em todas as jornadas.
- Evitar depender exclusivamente de cor para comunicar disponibilidade ou status.

### 8.2 Acessibilidade

Meta recomendada: **WCAG 2.2 nível AA**, sujeita a validação por testes automatizados e avaliação manual.

- Contraste adequado e foco visível.
- Navegação completa por teclado.
- Campos com rótulos e instruções associados.
- Mensagens de erro anunciáveis por leitores de tela.
- Alvos de toque confortáveis.
- Hierarquia semântica de títulos e regiões.
- Respeitar preferência por movimento reduzido.
- Testar zoom, leitores de tela e navegação sem mouse.

### 8.3 Segurança

- Autenticação segura, sessões protegidas e recuperação de conta sem revelar se um e-mail está cadastrado.
- Autorização no servidor para cada recurso e ação administrativa.
- Senhas com algoritmo moderno de hash quando a autenticação não for delegada a um provedor.
- MFA recomendado para contas administrativas.
- Segredos somente em ambiente seguro; nunca no front-end ou no repositório.
- HTTPS em todos os ambientes públicos.
- Validação de entrada no servidor e consultas parametrizadas.
- Proteção contra CSRF, XSS, SQL injection, abuso de endpoint e tentativas automatizadas de login.
- Rate limiting para login, checkout, geração de cobranças e endpoints públicos.
- Uploads privados, limite de tamanho, validação de MIME/assinatura e análise de arquivos quando apropriado.
- Logs sem senhas, tokens, dados completos de cartão ou dados pessoais desnecessários.
- Auditoria de ações sensíveis: alteração de sessão, capacidade, preço, status de pagamento, cancelamento e reembolso.
- Backups testados e política de restauração.
- Dependências atualizadas, análise de vulnerabilidades e revisão de permissões.
- Utilizar OWASP ASVS como checklist de verificação de segurança.

### 8.4 Privacidade e LGPD

O Artear deverá mapear os dados pessoais tratados e documentar finalidade, base legal, compartilhamentos, retenção e medidas de segurança. O enquadramento jurídico de cada tratamento precisa ser confirmado com orientação adequada; não presumir que consentimento seja sempre a base legal correta.

- Coletar somente nome, contato e informações indispensáveis para a reserva e execução da experiência.
- Separar mensagens transacionais (reserva, pagamento, instruções) de marketing.
- Registrar preferências e consentimentos quando necessários.
- Informar política de privacidade e canal para solicitações do titular.
- Definir prazo de retenção para reservas, comprovantes, logs e dados financeiros de acordo com obrigações legais e operacionais.
- Permitir correção e atendimento de solicitações aplicáveis aos dados pessoais.
- Compartilhar dados com provedores apenas quando necessário, com avaliação contratual e de segurança.
- Não expor lista de participantes ou dados pessoais por meio de links públicos.

### 8.5 Confiabilidade, desempenho e observabilidade

- Operações financeiras e de reserva devem ser transacionais e idempotentes.
- Integrar serviços externos por adaptadores para facilitar substituição de fornecedores.
- Processos de e-mail, WhatsApp e lembretes devem usar fila/tarefa assíncrona, com retentativa controlada.
- Falhas de envio não devem desfazer uma reserva paga.
- Registrar logs estruturados, métricas e erros sem vazar informações sensíveis.
- Ter alertas para falhas de webhook, falhas de fila, inconsistências de capacidade e pagamentos sem conciliação.
- Definir metas de desempenho depois de escolher infraestrutura; páginas públicas devem priorizar carregamento rápido em conexão móvel.
- Ter ambientes separados de desenvolvimento, homologação e produção.

---

## 9. Modelagem de dados inicial

A modelagem abaixo é conceitual e deve ser refinada em um diagrama lógico e migrations após as decisões de tecnologia e pagamento.

### 9.1 Entidades principais

| Entidade | Responsabilidade | Campos principais sugeridos |
|---|---|---|
| `users` | Identidade e acesso | id, nome, e-mail, telefone, status, created_at, updated_at |
| `roles` / `user_roles` | Papéis e permissões | user_id, role, escopo |
| `experiences` | Catálogo de atividades | id, slug, título, descrição, duração padrão, mídia, status |
| `venues` | Locais físicos | id, nome, endereço, CEP, complemento, referência, link de mapa |
| `sessions` | Data/ocorrência da experiência | id, experience_id, venue_id, início, fim, capacidade, preço, status, instruções |
| `bookings` | Reserva de vagas | id, código público aleatório, customer_id, session_id, quantidade, total, status, expires_at |
| `booking_attendees` | Participantes/ingressos individuais | id, booking_id, nome, CPF, data_nascimento, telefone, ticket_status, valor_pago_alocado_centavos, check_in_at, check_in_by, check_in_method, check_in_token_hash, attendance_status (presente/não compareceu) |
| `payment_attempts` | Tentativas/cobranças | id, booking_id, provedor, referência externa, método, valor, status, expiração, paid_at |
| `payment_events` | Eventos recebidos do provedor | id, payment_attempt_id, referência do evento, tipo, recebido_em, processado_em |
| `refunds` | Reembolsos | id, payment_attempt_id, booking_attendee_id (quando parcial), referência externa, valor_centavos, status, chave_idempotencia, motivo, datas |
| `notifications` | Histórico de comunicações | id, user_id, booking_id/session_id, canal, template, status, provider_reference, sent_at |
| `session_resources` | Informações compartilhadas com participantes | id, session_id, tipo, valor protegido, regra de liberação |
| `audit_logs` | Ações administrativas relevantes | id, actor_user_id, ação, entidade, entity_id, dados mínimos da alteração, created_at |

Observações:

- A autenticação pode ser gerenciada por um serviço externo. Nesse caso, armazenar o identificador do provedor e os dados de perfil necessários, não reinventar armazenamento de credenciais.
- Preços devem ser armazenados em centavos como inteiro, com moeda explícita (por exemplo, BRL); nunca usar ponto flutuante para cálculos monetários.
- Datas devem ser armazenadas em formato temporal com fuso considerado. Para a operação inicial, o fuso de exibição/configuração padrão será `America/Sao_Paulo`.
- O código público da reserva deve ser imprevisível; não expor IDs sequenciais.
- Não armazenar dados sensíveis de cartão.
- Arquivos de comprovante não devem ficar em diretório público nem ser acessíveis por URL permanente.
- Link de grupo de WhatsApp pode ser configurado como recurso da sessão e liberado somente para reservas elegíveis.
- Evitar armazenar contadores redundantes de vagas sem estratégia de consistência. A disponibilidade deve ser garantida por transação/lock ou mecanismo equivalente.

### 9.2 Relacionamentos

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : realiza
    EXPERIENCES ||--o{ SESSIONS : possui
    VENUES ||--o{ SESSIONS : recebe
    SESSIONS ||--o{ BOOKINGS : recebe
    BOOKINGS ||--o{ BOOKING_ATTENDEES : inclui
    BOOKINGS ||--o{ PAYMENT_ATTEMPTS : possui
    PAYMENT_ATTEMPTS ||--o{ PAYMENT_EVENTS : recebe
    PAYMENT_ATTEMPTS ||--o{ REFUNDS : pode_gerar
    USERS ||--o{ NOTIFICATIONS : recebe
    BOOKINGS ||--o{ NOTIFICATIONS : referencia
    SESSIONS ||--o{ SESSION_RESOURCES : disponibiliza
    USERS ||--o{ AUDIT_LOGS : executa
```

### 9.3 Estados e transições

**Sessão**
- `draft`: ainda não publicada.
- `published`: disponível para reservas.
- `sold_out`: sem vagas disponíveis (pode ser calculado, não necessariamente persistido).
- `cancelled`: cancelada pelo proprietário.
- `completed`: realizada.

**Reserva**
- `pending_payment`: criada e aguardando pagamento.
- `confirmed`: pagamento confirmado pelo provedor Pix integrado.
- `expired`: prazo de pagamento encerrado sem confirmação.
- `cancelled`: cancelada conforme regra.
- `refunded`: reembolso concluído (ou considerar status financeiro separado se houver reembolso parcial).

**Pagamento**
- `created`: tentativa registrada.
- `pending`: aguardando confirmação.
- `paid`: confirmado pelo provedor.
- `failed`: falhou.
- `expired`: cobrança expirou.
- `cancelled`: cancelado.
- `partially_refunded`: parcialmente reembolsado.
- `refunded`: reembolsado.

As transições devem ser explícitas e validadas no domínio. Não permitir que uma requisição do navegador altere diretamente o pagamento para `paid`.

---

## 10. Integrações externas

As integrações devem ficar atrás de interfaces/adaptadores próprios. Assim, trocar um provedor não exige reescrever o domínio de reservas.

### 10.1 Pagamentos

Selecionar um provedor que ofereça Pix dinâmico, QR Code, código copia-e-cola, expiração configurável em 10 minutos, webhooks assinados, consulta de cobrança, reembolso total/parcial e conciliação. Cartão não faz parte do MVP.

Critérios de avaliação:
- Taxas e prazo de recebimento.
- Qualidade e documentação da API.
- Ambiente sandbox.
- Webhooks assinados, retentativas e consulta de status.
- Suporte a estorno e conciliação.
- Métodos de pagamento necessários.
- Requisitos de cadastro e operação comercial.

O provedor específico ainda não foi escolhido. Não desenvolver a integração antes de comparar pelo menos duas opções adequadas à operação do Artear.

### 10.2 WhatsApp

Usar integração oficial compatível com WhatsApp Business Platform ou fornecedor autorizado. Não construir automação baseada em sessão pessoal, scraping ou biblioteca não oficial.

Usos previstos:
- Confirmação da reserva e do pagamento.
- Lembrete antes do evento.
- Aviso de alteração/cancelamento.
- Envio de instruções e link de grupo, quando aplicável.

WhatsApp e e-mail serão canais transacionais simultâneos no MVP, não alternativos. Considerar autorização/ciência para mensagens transacionais, modelos aprovados e políticas vigentes do canal. Registrar resultado de envio por canal e permitir retentativas controladas. Marketing permanece separado.

### 10.3 E-mail

Usar um serviço transacional com domínio autenticado (SPF, DKIM e DMARC), modelos versionados e registro do resultado do envio.

Mensagens mínimas:
- Confirmação de cadastro (se aplicável).
- Reserva iniciada e pagamento pendente.
- Pagamento confirmado.
- Reserva cancelada/reembolsada.
- Alteração de horário/local.
- Lembretes do evento, programados para 24 horas e 2 horas antes.
- Instruções de participação, incluindo endereço completo após confirmação do pagamento.
- Ingresso/QR Code individual de cada participante.

### 10.4 Google Agenda

Estratégia inicial recomendada:
1. Gerar um link para adicionar a sessão ao Google Calendar.
2. Oferecer também arquivo `.ics` para calendários compatíveis.
3. Incluir título, data, hora, fuso, endereço e link de detalhes.
4. Não pedir acesso à agenda pessoal do cliente no MVP.

Integração com OAuth para criar/editar eventos diretamente na conta do cliente pode ser avaliada depois, pois exige autorização, gestão de tokens e tratamento de revogação.

### 10.5 Mapas e endereço

- Guardar endereço estruturado e uma URL de mapa.
- Exibir endereço e instruções conforme política definida pelo proprietário.
- **Decisão registrada:** liberar o endereço completo e as instruções de chegada imediatamente após a confirmação do pagamento pelo provedor.
- Exibir os dados na área da reserva e incluí-los na comunicação transacional de confirmação.
- Informações gerais da região/local podem permanecer públicas antes da compra.

### 10.6 Grupos de WhatsApp

- O proprietário cadastra o link de convite para cada sessão.
- O link só aparece para clientes com reserva elegível.
- O proprietário deve poder trocar ou desativar o link.
- Não adicionar pessoas automaticamente a grupos.
- Informar ao cliente que entrar no grupo pode tornar seu número visível aos demais participantes.

---

## 11. Arquitetura recomendada

Como o repositório está vazio e o negócio começa com uma operação centralizada, recomenda-se iniciar com um **monólito modular**, bem separado por domínio. Microserviços aumentariam custo operacional sem benefício claro nesta fase.

### 11.1 Blocos lógicos

```mermaid
flowchart TB
    Browser[Cliente / Proprietário<br/>Navegador responsivo]
    Frontend[Aplicação web]
    API[API / Camada de aplicação]
    Domain[Domínio<br/>experiências, sessões, reservas, pagamentos]
    DB[(Banco relacional)]
    Jobs[Fila e tarefas agendadas]
    Payment[Provedor de pagamento]
    Email[Provedor de e-mail]
    WhatsApp[WhatsApp Business Platform]
    Calendar[Google Agenda / ICS]
    Storage[Armazenamento privado de arquivos]

    Browser <--> Frontend
    Frontend <--> API
    API --> Domain
    Domain <--> DB
    API --> Jobs
    Jobs --> Email
    Jobs --> WhatsApp
    API <--> Payment
    Payment --> API
    API --> Calendar
    API --> Storage
```

### 11.2 Módulos de domínio sugeridos

- **Identidade e acesso:** usuários, papéis e autorização.
- **Catálogo:** experiências, imagens, descrições e regras.
- **Agenda:** sessões, locais, capacidade e disponibilidade.
- **Reservas:** checkout, bloqueio de vagas, cancelamentos e check-in.
- **Pagamentos:** cobranças, webhooks, conciliação e reembolsos.
- **Comunicações:** templates, preferências, filas e histórico.
- **Administração:** painel, configurações e relatórios.
- **Auditoria:** trilha de ações sensíveis.

### 11.3 Princípios de implementação

- Separar interface, aplicação, domínio e infraestrutura.
- Regras de capacidade e transição de status pertencem ao domínio/servidor, nunca somente à interface.
- Não duplicar regra de negócio em componentes visuais.
- Usar migrations versionadas para o banco.
- Validar contratos de API e tipar entradas/saídas.
- Criar adaptadores para PSP, e-mail, WhatsApp e armazenamento.
- Usar fila para tarefas que não precisam responder imediatamente ao navegador.
- Versionar templates e manter compatibilidade de eventos/webhooks.
- Manter documentação de decisões arquiteturais (ADRs) para escolhas importantes.
- Evitar abstrações genéricas antes de haver necessidade real.

A linguagem, framework, banco, hospedagem e provedor de autenticação ainda devem ser escolhidos em uma etapa técnica própria, após avaliar custo, experiência de desenvolvimento, manutenção e suporte.

---

## 12. Estrutura de telas sugerida

### Área pública/cliente

1. **Página inicial:** proposta do Artear, experiências em destaque e próximas sessões.
2. **Experiências:** catálogo com filtros simples.
3. **Detalhes da experiência:** fotos, descrição, duração, materiais, preço inicial e próximas datas.
4. **Calendário:** visualização mensal e alternativa em lista.
5. **Detalhe da sessão:** data, hora, vagas, preço, local geral e condições.
6. **Autenticação:** login, cadastro e recuperação.
7. **Checkout:** participantes, resumo, política e pagamento.
8. **Resultado do pagamento:** aguardando, confirmado ou falhou.
9. **Minhas reservas:** próximas e passadas.
10. **Detalhe da reserva:** instruções, endereço, agenda, grupo e status.

### Área administrativa

1. **Visão geral:** próximos eventos e pendências.
2. **Calendário administrativo:** sessões e ocupação.
3. **Eventos:** criar, editar conforme as regras pós-venda, publicar imediatamente, duplicar e arquivar.
4. **Sessões:** configurar data, horário, local, preço e capacidade antes da primeira venda; após a primeira venda confirmada, esses campos ficam bloqueados.
5. **Reservas:** lista, filtros e detalhe.
6. **Pagamentos:** status, tentativas, conciliação e reembolsos.
7. **Clientes:** consulta mínima necessária.
8. **Comunicações:** avisos, modelos e histórico.
9. **Check-in:** lista de participantes por sessão.
10. **Relatórios:** vendas, ocupação e cancelamentos.
11. **Configurações:** locais, políticas, integrações e dados do negócio.

---

## 13. Métricas de sucesso

As métricas devem ajudar a responder se o produto reduz trabalho manual e melhora a conversão, não apenas medir acessos.

- Conversão de visualização de sessão em reserva.
- Conversão de reserva iniciada em pagamento confirmado.
- Taxa de abandono no checkout.
- Tempo médio entre início da reserva e confirmação do pagamento.
- Ocupação média por sessão.
- Quantidade de reservas e vagas vendidas.
- Taxa de cancelamento e reembolso.
- Percentual de mensagens enviadas automaticamente com sucesso.
- Quantidade de intervenções manuais por reserva.
- Volume de contatos de suporte por evento.
- Comparecimento (check-in) em relação às vagas confirmadas.

A linha de base deve ser levantada com a operação atual antes de definir metas numéricas.

---

## 14. Estratégia de testes e qualidade

### Testes automatizados

- Unitários para regras de preço, capacidade, status, expiração e cancelamento.
- Integração para persistência, transações e autorização.
- Contrato para APIs externas e webhooks.
- Testes de idempotência e eventos repetidos.
- Testes ponta a ponta das jornadas de cliente e proprietário.
- Testes de acessibilidade automatizados como apoio, nunca como única validação.

### Casos críticos obrigatórios

1. Duas pessoas tentam comprar a última vaga ao mesmo tempo.
2. O cliente fecha a página depois de gerar o Pix.
3. O webhook é recebido mais de uma vez.
4. O pagamento é confirmado após uma retentativa ou expiração.
5. Um webhook antigo chega depois de um evento mais recente.
6. A notificação falha, mas o pagamento foi confirmado.
7. O proprietário cancela uma sessão com reservas existentes.
8. O reembolso é parcial ou falha no provedor.
9. Cliente tenta consultar reserva de outra pessoa.
10. Usuário comum tenta acessar o painel administrativo.
11. Sessão muda de horário ou endereço após a reserva.
12. Aplicação é acessada em larguras pequenas e grandes, com teclado e leitor de tela.

### Critérios de aceite do MVP

- O cliente consegue completar a jornada de uma experiência até a confirmação.
- A capacidade nunca ultrapassa o limite configurado.
- O estado da reserva corresponde ao estado financeiro validado.
- O proprietário consegue criar sessão e consultar seus participantes.
- Mensagens essenciais são disparadas sem bloquear operações confirmadas.
- O cliente consegue acessar local e instruções conforme a política de liberação.
- Nenhuma rota ou dado administrativo fica acessível sem autorização.
- As jornadas principais funcionam em celular, tablet e computador.
- Os testes críticos e a revisão de segurança passam antes da publicação.

---

## 15. Plano de entrega por fases

### Fase 0 — Descoberta e decisões

- Conversar com clientes atuais e observar o processo real de reserva.
- Mapear todas as etapas manuais, planilhas, mensagens e exceções.
- Definir política de cancelamento, reembolso e prazo de pagamento.
- Comparar provedores de pagamento.
- Definir canais e regras de comunicação.
- Confirmar dados obrigatórios do cliente e participante.
- Escolher stack e infraestrutura.
- Validar protótipos das jornadas principais.

**Saída:** requisitos priorizados, decisões registradas, protótipo validado e arquitetura técnica aprovada.

### Fase 1 — Fundação técnica

- Configurar repositório, ambientes e integração contínua.
- Implementar autenticação e autorização.
- Criar banco, migrations e módulos centrais.
- Implementar catálogo, locais, sessões e disponibilidade.
- Implementar layout responsivo e estrutura visual.

**Saída:** experiências publicáveis e sessões consultáveis.

### Fase 2 — Reservas e pagamentos

- Implementar reserva temporária e controle atômico de capacidade.
- Integrar Pix e checkout do provedor.
- Implementar webhooks, idempotência e conciliação.
- Implementar status e histórico da reserva.
- Construir painel administrativo de reservas e pagamentos.

**Saída:** cliente consegue reservar e pagar com confirmação segura.

### Fase 3 — Comunicação e participação

- Integrar e-mail transacional e WhatsApp Business oficial; ambos serão usados para confirmações e comunicações operacionais.
- Entregar ingresso/QR Code ao comprador e QR Code individual a cada participante.
- Implementar lembretes automáticos 24 horas e 2 horas antes.
- Liberar endereço e instruções imediatamente após pagamento confirmado.
- Adicionar Google Agenda/ICS.
- Configurar link de grupo por sessão.
- Implementar check-in básico.

**Saída:** cliente recebe as orientações e o proprietário coordena a sessão.

### Fase 4 — Homologação e lançamento

- Testar fluxos críticos, segurança, acessibilidade e responsividade.
- Simular pagamento aprovado, pendente, expirado, duplicado e reembolsado.
- Testar restauração de backup.
- Revisar textos, política de privacidade e termos.
- Fazer piloto com poucas sessões reais.
- Corrigir problemas observados antes de ampliar a operação.

**Saída:** MVP em produção com monitoramento e processo de suporte.

### Fase 5 — Evolução

- Cupons e campanhas.
- Relatórios e automações mais avançadas.
- Integração OAuth com Google Calendar.
- Check-in aprimorado e gestão de colaboradores.
- Avaliação pós-evento e recursos de fidelização.

---

## 16. Decisões aprovadas e pendências do escopo

Os itens marcados como pendentes impactam produto, regras e modelagem e não devem ser resolvidos por suposição durante a implementação.

| Tema | Decisão necessária |
|---|---|
| Operação | Definido: uma sessão pode ter seu próprio local/endereço. |
| Experiências | Definido: um preço uniforme por participante dentro de cada sessão; o preço pode variar entre sessões. |
| Participantes | Definido: o comprador pode comprar para terceiros. Cada participante terá nome, CPF, telefone e data de nascimento próprios; a conta do convidado pode ser ativada depois da compra. Validar 18 anos completos na data da sessão. Revisar necessidade, finalidade e proteção dos dados antes de produção. |
| Capacidade | Definido: não há quantidade mínima de participantes para uma sessão acontecer. |
| Pagamento | Definido: o MVP aceitará somente Pix integrado. Cartão e outros meios ficam para uma fase posterior. |
| Provedor | Pendente: Pix integrado para pessoa física com tarifa zero. Nubank sem API PF comprovada; Banrisul documenta Pix Cobrança/API PF, mas tarifa zero e requisitos técnicos ainda precisam confirmação. |
| Prazo | A vaga fica retida por 10 minutos a partir da geração da cobrança Pix. |
| Confirmação | Somente confirmação do provedor Pix integrado (webhook validado/consulta de status); não haverá comprovante nem aprovação manual. |
| Cancelamento solicitado pelo cliente | Definido: até 24 horas antes, cancelamento com reembolso integral; dentro das últimas 24 horas, contato com as responsáveis. Direitos legais preservados. |
| Não comparecimento | Sem reembolso automático; exceções e direitos legais aplicáveis poderão ser analisados pelas responsáveis. |
| Cancelamento pela organização | Quando o Artear cancelar um evento, as reservas pagas terão reembolso integral. Não haverá crédito, saldo para evento futuro ou conversão automática em remarcação. |
| Endereço | Liberar endereço completo imediatamente após confirmação do pagamento. |
| Publicação | Evento criado pelas responsáveis será publicado imediatamente, sem etapa de aprovação adicional. |
| Duplicação | Permitir duplicar evento anterior como novo rascunho, sem copiar dados transacionais ou participantes. |
| Esgotamento | Manter evento visível como esgotado e permitir lista de espera com aviso quando houver vaga. |
| Edição após venda | Após a primeira venda confirmada, permitir somente correções textuais; data, horário e demais campos não textuais ficam bloqueados. |
| Canais | Definido: autenticação por código de uso único poderá usar WhatsApp ou e-mail. Pendente: contratação/configuração de provedores e definição de canais, avisos e templates transacionais. |
| Grupo | Existe grupo oficial. Pendentes: grupos por sessão, participação opcional e momento do convite. |
| Comunicação | Aprovados: pagamento, ingresso individual, lembretes 24h/2h, cancelamento/reembolso e lista de espera. Suporte por WhatsApp e e-mail. Templates/provedores pendentes. |

Decisões operacionais complementares:
- Priorizar infraestrutura gratuita; Cloudflare somente para demonstração. Produção ainda não escolhida.
- Proprietárias responsáveis pelas contas e custos; domínio, e-mail do negócio e número dedicado ainda não definidos.
- Duas proprietárias: a primeira convida a segunda por e-mail verificado; permissão vinculada ao usuário autenticado.
- Convidado deve ativar a conta antes do check-in, admitindo exceção pelas proprietárias com registro de responsável e motivo e preservação das validações do ingresso.
- Sem prazo de lançamento ou volume estimado. Revisão de privacidade/termos e enquadramento fiscal pendentes; integração fiscal permanece para fase posterior.
- Pesquisa e responsáveis: [Pix e infraestrutura gratuita](./AVALIACAO-PIX-E-INFRAESTRUTURA-GRATUITA.md).

---

## 17. Riscos e decisões preventivas

| Risco | Prevenção |
|---|---|
| Venda de mais vagas que a capacidade | Transação atômica, expiração de bloqueios e teste concorrente |
| Pagamento aprovado sem reserva confirmada | Webhook idempotente, reconciliação e transição de estado transacional |
| Reserva confirmada sem pagamento | Não confiar no front-end ou em imagem de comprovante |
| Mensagem duplicada | Chave de idempotência por evento/canal e registro de notificações |
| WhatsApp indisponível | E-mail alternativo e retentativa controlada |
| Cliente não encontra endereço | Instruções claras, link de mapa e lembrete |
| Exposição de dados dos participantes | Autorização por reserva, links protegidos e acesso mínimo |
| Cancelamento sem regra definida | Política aprovada antes do checkout |
| Dependência de um fornecedor | Adaptadores e contratos internos para integrações |
| Escopo crescer antes de validar a jornada | Priorizar MVP e tratar melhorias como fases separadas |

---

## 18. Definição de pronto para cada funcionalidade

Uma funcionalidade só será considerada concluída quando:

- O comportamento estiver descrito e aceito.
- A regra de negócio estiver implementada no servidor/domínio.
- As permissões estiverem validadas no servidor.
- Estados de erro, vazio, carregamento e sucesso estiverem tratados.
- A interface estiver validada em celular, tablet e computador.
- Os testes relevantes estiverem automatizados.
- Logs e auditoria necessários estiverem disponíveis sem expor dados sensíveis.
- A documentação correspondente estiver atualizada.
- Não houver regressão nas jornadas já existentes.

---

## 19. Referências técnicas e normativas

Fontes oficiais consultadas para orientar os princípios deste documento. A aplicabilidade deve ser confirmada durante o desenho técnico e jurídico do produto.

- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — recomendações de acessibilidade para conteúdo web em diferentes dispositivos.
- [OWASP — Application Security Verification Standard (ASVS)](https://asvs.owasp.org/) — catálogo de requisitos para projetar, desenvolver e testar aplicações web seguras.
- [ANPD — Guia de Segurança da Informação para Agentes de Tratamento de Pequeno Porte](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_seguranca_da_informacao_para_atpps___defeso_eleitoral.pdf) — medidas de segurança para tratamento de dados pessoais.
- [Planalto — Lei nº 13.709/2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) — legislação de proteção de dados pessoais.
- [PCI Security Standards Council — Document Library](https://www.pcisecuritystandards.org/document_library/) — padrões para proteção de dados de pagamento com cartão.
- [Google for Developers — Calendar API: Events.insert](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert) — documentação para criação de eventos no Google Calendar.

---

## 20. Status deste documento

Este documento registra o escopo funcional e as decisões aprovadas pelas responsáveis no histórico do projeto. As linhas da seção 16 marcadas como pendentes ainda precisam de decisão; requisitos legais, fiscais, de privacidade e segurança precisam de revisão apropriada antes da produção.

Próximo passo recomendado: concluir a Fase 0, decidir as regras comerciais e selecionar os provedores externos antes de iniciar a implementação do sistema.


## 30. Confirmações, ingressos, endereço e lembretes

**Status:** decisões informadas pelo fornecedor durante a descoberta; confirmar disponibilidade dos canais oficiais e modelos de mensagem com as proprietárias.

### 30.1 Confirmação após pagamento

- Após o provedor confirmar o Pix, enviar confirmação transacional por **WhatsApp e e-mail**.
- A confirmação informa que a vaga está garantida, identifica experiência/sessão, data, horário, valor e apresenta o próximo passo.
- Os dois canais são usados em paralelo; um não substitui o outro. Registrar estado de envio/entrega por canal e permitir retentativa controlada.
- Mensagens transacionais não devem ser misturadas com marketing.

### 30.2 Ingressos e QR Codes

- Cada participante/ingresso terá seu próprio QR Code individual.
- O comprador receberá a confirmação da compra e uma cópia de todos os ingressos/QR Codes vinculados à reserva.
- Cada participante receberá somente seu próprio ingresso/QR Code no WhatsApp e também por e-mail quando tiver informado esse endereço.
- Como o e-mail do participante é opcional, o WhatsApp será o canal individual disponível a partir do telefone obrigatório cadastrado. A ausência de e-mail não bloqueará o envio do ingresso.
- Se comprador e participante forem a mesma pessoa ou compartilharem o mesmo destino de contato, evitar mensagens idênticas duplicadas sem deixar de fornecer ao comprador a visão de todos os ingressos.
- QR Codes são credenciais de acesso: enviar por canais privados, não expor em páginas públicas e não incluir dados pessoais no código. Aplicam-se as regras de token e validação descritas na seção de check-in.

### 30.3 Endereço e instruções

- **Decisão registrada:** liberar endereço completo e instruções de chegada imediatamente após a confirmação do pagamento.
- Exibir endereço, mapa e orientações na área da reserva e incluí-los na confirmação enviada pelos canais definidos.
- Antes do pagamento, a página pública pode apresentar informações gerais sobre a região, sem revelar o endereço completo.

### 30.4 Lembretes

Enviar dois lembretes automáticos:
- **24 horas antes** do início da sessão;
- **2 horas antes** do início da sessão.

Enviar por WhatsApp e e-mail aos participantes ativos e ao comprador, evitando duplicidade quando forem a mesma pessoa/destino. Incluir nome da experiência, data, horário, endereço e orientações essenciais.

Cancelar lembretes pendentes quando a vaga for cancelada/reembolsada ou a sessão for cancelada. Em caso de troca de participante, usar os dados do participante atualmente associado ao ingresso. Registrar o estado de cada envio.

### 30.5 Dependências operacionais

- As proprietárias deverão disponibilizar número/conta oficial do WhatsApp Business, acesso ao provedor autorizado e aprovar os templates necessários.
- Configurar domínio de e-mail com autenticação (SPF, DKIM e DMARC).
- Confirmar custos e limites de mensagens dos fornecedores.
- Respeitar preferências, autorizações e regras aplicáveis a comunicações transacionais em ambos os canais.


## 31. Criação, publicação, lista de espera e edição após vendas

**Status:** decisões informadas pelo fornecedor durante a descoberta; confirmar fluxo operacional e textos com as proprietárias.

### 31.1 Publicação e duplicação

- Evento criado pelas pessoas autorizadas será publicado imediatamente, sem aprovação adicional de outra pessoa.
- O painel deverá permitir duplicar um evento anterior para acelerar a criação de uma nova edição.
- A duplicação criará um **novo rascunho independente**. Poderá reutilizar textos, imagens, logotipos e configuração visual, mas não copiará reservas, pagamentos, participantes, QR Codes, check-ins, lista de espera ou histórico transacional.
- A pessoa responsável deverá revisar os dados da nova edição antes de publicá-la.

### 31.2 Personalização por evento

Cada evento poderá ter identidade própria, incluindo textos, descrição, imagens, logotipos, elementos visuais, emojis e composição do conteúdo, dentro dos componentes disponíveis no editor. A personalização de um evento não deverá alterar outros eventos.

### 31.3 Evento esgotado e lista de espera

- Quando a capacidade se esgotar, manter a página do evento visível com estado **Esgotado** e opção para entrar na lista de espera.
- A lista será privada: o cliente não verá sua posição nem a quantidade de pessoas à sua frente.
- A prioridade será definida pela ordem cronológica de entrada. Quem se inscrever primeiro será notificado primeiro.
- A entrada será gratuita e não criará compromisso de compra.
- Quando uma ou mais vagas reabrirem, notificar simultaneamente pessoas suficientes para preencher a quantidade de vagas disponíveis, respeitando a ordem da fila.
- Cada pessoa notificada terá **1 hora** para concluir a compra pelo checkout normal. A notificação não reserva a vaga nem inicia cobrança.
- - Cada pessoa notificada poderá comprar **apenas 1 ingresso** naquela oportunidade; não haverá campo para informar quantidade desejada na lista de espera.
- O prazo de 1 hora começa no registro do envio da notificação pelo sistema/provedor; não depende de confirmação de entrega, abertura ou leitura pelo cliente.
- Se o prazo terminar sem compra concluída, a oportunidade passa automaticamente à próxima pessoa elegível da fila, respeitando a quantidade de vagas ainda disponível.
- Quem não comprar dentro do prazo perde somente aquela oportunidade e permanece na lista. Só poderá receber uma nova oportunidade depois que todas as pessoas elegíveis que ainda não tiveram sua vez naquela rodada forem notificadas; depois disso, a fila poderá iniciar nova rodada, preservando a ordem de prioridade.
- Se várias pessoas notificadas não concluírem a compra, continuar avançando na fila até que as vagas sejam ocupadas ou não haja mais pessoas elegíveis.
- Registrar posição/prioridade internamente, data/hora de entrada, notificações, prazo, resultado e histórico. A posição interna não será exposta ao cliente.
- Permitir sair da lista e impedir inscrições duplicadas do mesmo cliente no mesmo evento.
- Quem sair voluntariamente da lista poderá se inscrever novamente, mas a nova inscrição será registrada no final da fila, com novo horário de entrada e sem recuperar a prioridade anterior.

### 31.4 Edição depois da primeira venda confirmada

Após a primeira venda confirmada para o evento:
- Permitir somente correções textuais, como erros de digitação, ortografia e clareza, sem alterar o conteúdo material da oferta.
- Bloquear edição de data, horário, preço, capacidade, local, duração, formato, imagens, logotipos e demais campos não textuais.
- Não permitir que uma correção textual altere silenciosamente materiais incluídos, condições, regras ou promessas já apresentadas aos compradores.
- Registrar histórico da correção, responsável, data/hora e texto anterior/novo.
- Se houver necessidade real de alterar data, horário ou outra condição não textual, tratar como exceção operacional separada, com contato com as responsáveis e tratamento dos participantes afetados; não editar diretamente o evento como se fosse uma correção simples.

Antes da primeira venda confirmada, as pessoas autorizadas poderão editar a configuração do evento normalmente.



## 32. Conta do cliente, autenticação e histórico

### 32.1 Acesso e autenticação

- O visitante poderá navegar pelo site, consultar experiências, sessões, preços e disponibilidade sem criar conta.
- Exigir identificação/autenticação ao iniciar uma compra ou ao entrar na lista de espera.
- O comprador pode incluir participantes convidados sem que eles já tenham conta. A compra pode ser concluída antes; cada convidado ativa sua própria conta depois, com um vínculo seguro ao ingresso e sem compartilhar a conta do comprador.
- Oferecer duas formas de autenticação, à escolha do cliente: código de uso único enviado ao telefone por WhatsApp ou código de uso único enviado por e-mail.
- Não exigir senha no fluxo inicial. Os códigos devem ter validade limitada, uso único, proteção contra tentativas abusivas e registro seguro.
- O cliente poderá escolher o canal disponível e validado para sua conta; a falta de e-mail não impede o acesso por WhatsApp.

### 32.2 Dados do comprador e participantes

- Salvar os dados cadastrais do comprador para facilitar compras futuras e permitir que ele atualize seus próprios dados.
- Manter os dados dos participantes vinculados à compra/ingresso, mas **não criar uma agenda reutilizável de participantes** nem sugerir automaticamente pessoas de compras anteriores.
- Em cada nova compra, solicitar e validar novamente os dados de cada participante conforme os requisitos do evento e as regras de idade.
- Para cada participante, coletar nome, CPF, telefone e data de nascimento. A data de nascimento é necessária para validar que a pessoa terá 18 anos completos na data da sessão. Definir finalidade, retenção, acesso e base legal desses dados antes de habilitar compras reais.
- Separar claramente os dados e permissões do comprador dos dados de cada participante.

### 32.3 Histórico e área do cliente

A conta deverá apresentar:
- próximos eventos e reservas ativas;
- ingressos e QR Codes individuais;
- compras anteriores;
- cancelamentos e reembolsos, com seus estados;
- pagamentos e respectivos status.

O cliente deve conseguir abrir os detalhes da reserva e consultar as informações necessárias à participação. O histórico deve refletir os estados reais do sistema e do provedor, sem indicar reembolso concluído antes da confirmação.



### 32.4 Segurança, dados de acesso e exclusão da conta

- O cliente poderá solicitar a exclusão da própria conta pela área autenticada.
- Antes de executar a exclusão, exigir confirmação reforçada de identidade e explicar o impacto sobre acesso, reservas e histórico.
- A exclusão da conta não deverá apagar registros de compras, pagamentos, reembolsos, ingressos ou documentos que precisem ser preservados por obrigação legal, fiscal, regulatória ou para exercício regular de direitos. Aplicar retenção pelo prazo necessário e, quando possível, eliminar ou anonimizar dados que não precisem mais ser identificáveis.
- O cliente poderá alterar telefone e e-mail pela própria conta, mediante verificação do novo contato por código de uso único. Manter o contato anterior até a validação do novo, evitando perda acidental de acesso.
- Disponibilizar área de gerenciamento de sessões/dispositivos autenticados, com informações úteis para reconhecimento e opção de encerrar sessões individualmente ou todas as demais sessões.
- Se perder acesso aos dois canais (WhatsApp/telefone e e-mail), oferecer recuperação por atendimento. A equipe deverá seguir procedimento de verificação de identidade, registrar a solicitação e não liberar acesso apenas com dados facilmente conhecidos por terceiros.
- Alterações de contato, recuperação de conta, exclusão e encerramento de sessões devem gerar registros de segurança e notificações aos contatos previamente verificados, quando possível.

### 32.5 Foto e dados pessoais do perfil

- Permitir foto de perfil opcional. A conta funciona normalmente sem foto.
- Permitir que o cliente altere nome e data de nascimento, com validações adequadas.
- Validar formato e consistência da data de nascimento e aplicar novamente as regras de elegibilidade etária quando ela for relevante para uma inscrição/participação.
- Alterações de dados pessoais devem ser protegidas por autenticação, registradas quando relevantes para segurança e refletidas nos dados cadastrais sem alterar indevidamente registros históricos de compras e participantes.

### 32.7 Preferências de comunicação e perfil

- Foto de perfil opcional.
- Cliente pode alterar nome e data de nascimento, com validações de formato, consistência e segurança.
- Não coletar nem armazenar endereço residencial no perfil.
- Permitir consentimento opcional e separado para receber novidades e ofertas por WhatsApp e/ou e-mail.
- Consentimentos de marketing devem ser independentes das comunicações transacionais necessárias à compra, ao ingresso e ao evento. Registrar canal, finalidade, versão do texto de consentimento, data/hora e estado; permitir revogação simples a qualquer momento.

### 32.9 Preferências de notificações

- Disponibilizar em **Minha Conta → Notificações** controles para o cliente ativar ou desativar cada categoria de comunicação.
- Categorias configuráveis: confirmações de pagamento e ingressos; lembretes do evento; alterações, cancelamentos e avisos operacionais; lista de espera; novidades e ofertas.
- Permitir controlar WhatsApp e e-mail separadamente em cada categoria, conforme os canais de contato disponíveis e verificados.
- Respeitar as preferências também para mensagens transacionais. O cliente pode optar por não receber uma categoria ou canal; as informações continuam acessíveis na conta, como status da compra e ingressos.
- Preferências de marketing permanecem sujeitas a consentimento específico por canal. Desativar marketing não altera mensagens de outras categorias.
- Registrar alterações de preferência com categoria, canal, estado e data/hora. Permitir alteração a qualquer momento.

### 32.11 Área Minha Conta

A área autenticada **Minha Conta** deve reunir:

- Visão inicial com próximos eventos e ingressos, reservas pendentes de pagamento, histórico de participações, cancelamentos e reembolsos, dados do perfil e acesso às notificações.
- Gestão dos ingressos: visualizar QR Code individual, consultar data, horário, endereço e orientações do evento, verificar situação do ingresso e solicitar substituição de participante dentro do prazo definido para o evento.
- Histórico de compras com evento, data, valor, participantes, situação do pagamento, cancelamentos e reembolsos.
- Acesso às funções de perfil, alteração e verificação de contatos, sessões/dispositivos, preferências de notificações e solicitação de exclusão da conta.

### 32.12 Compartilhamento de ingressos

- Permitir compartilhar o ingresso por duas formas: imagem do QR Code e link individual do ingresso.
- Cada ingresso mantém QR Code e credencial próprios; compartilhar um ingresso não compartilha automaticamente os demais ingressos da compra.
- O link deve usar identificador/token individual, não conter dados pessoais na URL e permitir acesso apenas às informações necessárias do ingresso.
- Tratar QR Code e link como credenciais privadas: qualquer pessoa que os receba poderá tentar utilizá-los. Exibir aviso antes do compartilhamento para o cliente compartilhar somente com o participante correto.
- O compartilhamento não altera titularidade, não substitui o processo formal de troca de participante e não permite reutilizar o mesmo ingresso após validação no check-in.

### 33. Fluxo de compra

- Uma compra contempla ingressos de um único evento. Não haverá carrinho com eventos diferentes no MVP.
- Limite padrão de até 5 ingressos por compra, configurável pelos responsáveis em cada evento.
- O comprador não precisa ser participante; pode adquirir ingressos exclusivamente para outras pessoas.
- Cada ingresso corresponde a um participante individual, com os dados obrigatórios já definidos no cadastro de participantes.
- O comprador autenticado pode ter seus dados preenchidos a partir do perfil. Os dados de cada participante devem ser informados e validados para aquela compra.
- Antes de gerar a cobrança, apresentar revisão com evento, data/horário, participantes, quantidade, valor total e regras aplicáveis de cancelamento e substituição.
- O cliente pode voltar e editar os participantes enquanto a cobrança Pix ainda não tiver sido gerada.
- Depois de gerada a cobrança, os dados da tentativa ficam congelados. Para alterar participantes, o cliente deve cancelar/encerrar a tentativa de pagamento e iniciar uma nova compra; não editar dados vinculados a uma cobrança ativa.
- O Pix tem validade de 10 minutos. Ao expirar, a tentativa é encerrada e a vaga só pode ser liberada após consulta ao provedor para confirmar que não houve pagamento. Em caso de indisponibilidade ou estado inconclusivo, manter a situação em reconciliação e não liberar capacidade às cegas.
- Se a tentativa expirar sem pagamento, o cliente pode iniciar uma nova compra, sujeita à disponibilidade atual de vagas. Não garantir a vaga anterior.
- A confirmação depende exclusivamente de confirmação autenticada do provedor (webhook e/ou consulta de status), nunca de comprovante enviado pelo cliente.

### 33.1 Etapas da experiência

1. Página do evento com descrição, mídia, data, horário, duração, local, preço, disponibilidade, itens incluídos e regras.
2. Seleção da quantidade de ingressos, respeitando limite configurado e capacidade disponível.
3. Identificação do comprador e cadastro/validação individual dos participantes.
4. Revisão dos dados e condições antes de gerar Pix.
5. Cobrança Pix dinâmica com QR Code, código copia e cola e prazo de 10 minutos.
6. Confirmação automática do pagamento, emissão dos ingressos individuais e atualização de Minha Conta.

### 34. Tratamento de pagamentos, estornos e reembolsos

- Manter registro financeiro por tentativa de cobrança, com identificador do provedor, valor, estado, datas, eventos recebidos e histórico de reconciliação. Não confiar apenas no retorno visual do navegador.
- Estados mínimos da cobrança: criada/aguardando pagamento, paga, expirada, cancelada, em análise/reconciliação e falha. Estados de reembolso: solicitado, em processamento, concluído e falhou/necessita intervenção.
- Webhooks devem ter assinatura/autenticidade verificadas e processamento idempotente. Repetição do mesmo evento não pode criar ingressos, confirmar duas vezes a compra ou executar reembolso duplicado.
- Se o pagamento chegar após o prazo ou após a vaga ter sido liberada, consultar capacidade e estado real da cobrança. Confirmar somente se ainda houver capacidade disponível e a operação puder ser concluída sem exceder o limite do evento; caso contrário, iniciar reembolso integral do valor recebido. Nunca exceder a capacidade.
- Se houver pagamento duplicado para a mesma compra ou cobrança, emitir somente os ingressos correspondentes a uma única compra e iniciar reembolso integral dos valores excedentes. Registrar e acompanhar cada transação separadamente.
- Se o valor recebido divergir do valor esperado, não confirmar automaticamente a compra nem emitir ingressos. Encaminhar para reconciliação; devolver integralmente quando não for possível regularizar com segurança.
- Cancelamento elegível de ingresso individual deve reembolsar integralmente o valor correspondente àquele ingresso, mantendo os demais ingressos da compra ativos. Cancelamento elegível de toda a compra reembolsa integralmente os valores correspondentes.
- Reembolso só é apresentado como concluído depois da confirmação do provedor. Enquanto estiver pendente, mostrar claramente “reembolso em processamento”; em falha, abrir pendência para atuação dos responsáveis e informar o cliente.
- Para cancelamento de evento pela organização, registrar a decisão e processar o reembolso conforme a política aplicável e os direitos legais do consumidor; não oferecer crédito ou remarcação como substitutos automáticos sem escolha válida do cliente quando a legislação exigir alternativas.
- Não criar saldo interno, carteira ou crédito automático para substituir dinheiro devolvido.
- Disponibilizar ao cliente, em Minha Conta, o estado do pagamento e do reembolso, valor, data da solicitação e referência/protocolo quando disponível.
- Casos inconclusivos, falha de provedor, pagamento tardio, divergência de valor e reembolso recusado devem aparecer em fila administrativa de reconciliação, com histórico, responsável e resolução registrada.

### 34.1 Regras operacionais de segurança financeira

- A confirmação de pagamento, emissão de ingresso, cancelamento e reembolso devem ser operações idempotentes e auditáveis.
- Nunca emitir ingressos apenas porque o cliente retornou à página de sucesso ou apresentou comprovante.
- Nunca liberar vaga enquanto o provedor indicar pagamento confirmado ou estado inconclusivo.
- Nunca emitir ingressos acima da capacidade, mesmo diante de pagamento tardio; priorizar devolução integral quando não houver vaga.
- Não apagar transações financeiras: preservar trilha de auditoria e registros necessários às obrigações legais.
- A integração com o provedor deve oferecer consulta de status, webhooks autenticados, reembolso total e parcial, identificação de transações duplicadas e ambiente de testes.

### 35. Operação e administração dos eventos

- Disponibilizar painel administrativo próprio para as proprietárias, sem depender do fornecedor de software para tarefas rotineiras.
- Usuários administrativos autorizados podem criar eventos como rascunho, editar antes da primeira venda confirmada, visualizar prévia e publicar diretamente, sem aprovação adicional.
- Permitir duplicar evento anterior como novo rascunho, reutilizando conteúdo e configuração visual, mas nunca copiar vendas, pagamentos, participantes, ingressos/QR Codes, check-ins ou lista de espera.
- Painel de eventos deve apresentar estado (rascunho, publicado, esgotado, encerrado ou cancelado), data, capacidade, vagas disponíveis, vendas confirmadas, pagamentos pendentes e lista de espera.
- Após a primeira venda confirmada, manter os bloqueios de edição já definidos: somente correções textuais não materiais; alterações de data, horário, preço, capacidade, local, duração, formato, imagens, logos e demais condições não textuais não são permitidas como edição comum. Situações excepcionais exigem fluxo administrativo próprio, registro de motivo e comunicação aos participantes.
- Disponibilizar lista de participantes por evento, com pesquisa por nome/CPF e visualização apenas dos dados necessários à operação. Restringir acesso por perfil administrativo e registrar ações sensíveis.
- Permitir visualizar estado de cada ingresso (válido, check-in realizado, cancelado, substituído ou reembolsado) e histórico de alterações.
- Check-in por leitura do QR Code individual. Ao validar, mostrar confirmação clara com nome do participante e evento, registrar data/hora e operador, e impedir reutilização do mesmo ingresso.
- Se leitura não funcionar, permitir localizar participante por pesquisa manual e validar o ingresso com confirmação explícita. A alternativa manual deve aplicar as mesmas verificações contra duplicidade, cancelamento e substituição.
- Após check-in, bloquear cancelamento pelo autoatendimento do cliente. Reclamações e situações excepcionais seguem atendimento das proprietárias; check-in não comprova, por si só, entrega de materiais ou qualidade integral da experiência.
- Operação terá somente check-in, sem check-out, cronômetro de permanência ou marcação automática de conclusão.
- Disponibilizar visão de acompanhamento no dia do evento: total de ingressos válidos, check-ins realizados, ausências ainda não registradas e ocorrências que exigem atenção.
- Permitir registrar observações operacionais internas vinculadas ao evento/ingresso, sem expô-las ao cliente e com controle de acesso.
- Cancelamento do evento deve exigir confirmação reforçada, motivo, registro de responsável e início do fluxo de comunicação e tratamento financeiro definido na seção 34.
- Não disponibilizar portal administrativo para parceiros no MVP. Parceiros não recebem acesso ao painel nem a dados de participantes.

### 35.1 Perfis e segurança administrativa

- No lançamento, somente as proprietárias acessam o Administrativo e executam ações administrativas, inclusive operação financeira e check-in. Financeiro e check-in organizam funções dentro dessa área; não são áreas ou perfis de acesso para colaboradores.
- Qualquer perfil operacional limitado é evolução futura e exige decisão explícita antes de implementação.
- Cada ação administrativa relevante deve registrar usuário, ação, data/hora e objeto afetado.
- Revogar imediatamente o acesso de usuário administrativo desligado ou não autorizado.
- Proteger exportações e consultas de dados pessoais; disponibilizar somente os campos necessários à finalidade operacional e manter registros de acesso quando aplicável.

### 36. Editor de conteúdo e identidade visual dos eventos

- Disponibilizar editor visual em blocos, sem exigir conhecimento de programação e sem permitir inserção livre de HTML, CSS ou JavaScript.
- Oferecer modelos iniciais reutilizáveis e seções configuráveis para: capa, título, resumo, descrição, galeria de fotos/vídeos, programação, informações do local, o que está incluído, preço/vagas, perguntas frequentes, regras e chamada para inscrição.
- Permitir adicionar, remover, reordenar e ocultar blocos, respeitando estrutura e acessibilidade do modelo.
- Permitir personalizar por evento cores dentro de paletas aprovadas, tipografia entre opções pré-definidas, imagens, logos, emojis, alinhamento e variantes de layout. Preservar legibilidade, contraste e consistência da marca.
- Oferecer pré-visualização responsiva para celular e computador antes da publicação.
- Disponibilizar biblioteca de mídia e conteúdo reutilizável, com organização, busca e indicação de onde cada item é utilizado.
- Permitir upload de imagens e vídeos curtos com validação de formato, tamanho, resolução e duração; otimizar imagens e gerar variantes responsivas. Não aceitar arquivos executáveis ou formatos não permitidos.
- Registrar autor, data e alterações relevantes no conteúdo. Permitir salvar rascunho e recuperar alterações não publicadas.
- Exigir confirmação de que a organização possui direitos de uso dos materiais enviados e autorizações necessárias para imagens de participantes. Oferecer sinalização de conteúdo com autorização pendente e impedir publicação de mídia marcada como não autorizada.
- Permitir texto alternativo em imagens, legendas/transcrições quando aplicável a vídeos e garantir navegação por teclado, contraste e hierarquia semântica.
- Conteúdo e identidade visual podem ser ajustados livremente antes da primeira venda confirmada. Após a primeira venda, aplicar os bloqueios definidos: somente correções textuais não materiais em edição comum; imagens, logos, layout e demais elementos não textuais ficam bloqueados.
- Duplicar evento pode reutilizar blocos, textos e mídia como base de um novo rascunho, respeitando permissões e direitos de uso, sem copiar dados transacionais.

### 36.1 Governança de mídia e armazenamento

- Armazenar mídia em serviço apropriado, separado do banco transacional, com controle de acesso e URLs seguras quando necessário.
- Validar arquivos no servidor, não apenas no navegador; remover metadados desnecessários e gerar versões otimizadas.
- Definir limites configuráveis de tamanho e duração para manter desempenho e custos previsíveis.
- Registrar origem, autor/crédito e situação de autorização dos materiais quando aplicável.
- Permitir substituir ou retirar mídia de biblioteca conforme permissões e regras de retenção; alterações em eventos com venda confirmada devem respeitar os bloqueios de edição e o fluxo excepcional.

### 37. Relatórios, indicadores e visão financeira

- Disponibilizar painel gerencial na área Administrativo, acessível somente às proprietárias, com filtros por período e evento.
- Indicadores gerais: ingressos vendidos/confirmados, quantidade de participantes, capacidade total, ocupação percentual, vagas disponíveis, lista de espera, cancelamentos, ausências e check-ins realizados.
- Indicadores financeiros separados por conceito: valor bruto de vendas confirmadas, valores efetivamente recebidos, pagamentos pendentes, pagamentos expirados/falhos, reembolsos solicitados/em processamento/concluídos, taxas cobradas pelo provedor quando disponíveis e valor líquido recebido após taxas e reembolsos.
- Não apresentar reservas pendentes como receita recebida. Não somar reembolsos pendentes aos concluídos. Exibir período, data de atualização e critérios de cálculo de cada indicador.
- Visão por evento: vendas por período, ingressos confirmados, ocupação, receita bruta, recebimentos, reembolsos, taxas, check-ins e lista de espera.
- Visão consolidada: comparar eventos e períodos, identificar evolução de vendas e ocupação e visualizar indicadores operacionais.
- Permitir filtrar por intervalo de datas, evento e estado da transação. Oferecer exportação CSV de relatórios para usuários autorizados.
- Disponibilizar relatório de transações com identificador interno e do provedor, data, valor, estado, taxas, reembolso e referência da compra, preservando trilha de auditoria.
- Não expor CPF, telefone, e-mail ou outros dados pessoais em relatórios financeiros por padrão. Dados pessoais só podem ser acessados em telas operacionais com permissão e finalidade justificadas.
- No MVP, não declarar lucro, margem ou resultado contábil, pois isso exige cadastro completo de custos e despesas. Se futuramente houver módulo de despesas, separar claramente dados informados manualmente de dados obtidos automaticamente.
- Indicadores devem derivar dos registros transacionais e de check-in, não de planilhas paralelas ou números digitados sem rastreabilidade.
- Exibir alertas para pagamentos inconclusivos, divergências, reembolsos com falha e inconsistências de reconciliação, com link para a pendência administrativa correspondente.

### 37.1 Acesso e integridade dos relatórios

- Somente proprietárias podem visualizar valores financeiros, taxas e reembolsos e exportar relatórios financeiros no lançamento.
- As ferramentas de check-in ficam na mesma área Administrativo das proprietárias; não há login de check-in separado nesta fase.
- Exportações devem respeitar as mesmas permissões da interface, registrar usuário, data/hora, filtros e tipo de relatório e evitar inclusão de dados pessoais desnecessários.
- Cálculos devem ser documentados e consistentes entre painel, detalhes do evento e exportações.

### 38. LGPD, privacidade e proteção de dados

- Tratar dados pessoais conforme a Lei nº 13.709/2018 (LGPD), observando finalidade, adequação, necessidade, transparência, segurança, prevenção, não discriminação e responsabilização.
- Antes da operação, formalizar contratualmente os papéis de controladora e operadora entre proprietárias/empresa responsável pelo Artear Club, fornecedor do software, provedor de pagamento, mensageria, hospedagem e demais terceiros. Os papéis devem refletir as decisões e atividades reais, não apenas o nome dado no contrato.
- Manter inventário de dados pessoais com categorias, titulares, finalidades, base legal, origem, sistemas, compartilhamentos, prazos de retenção e medidas de proteção.
- Coletar somente dados necessários para conta, compra, validação de participante, emissão de ingresso, check-in, atendimento, segurança e obrigações legais. Não coletar endereço residencial no MVP.
- Separar dados do comprador e de cada participante, limitando o uso de cada conjunto à finalidade correspondente. Não reutilizar dados de participantes em compras futuras como agenda ou cadastro permanente sem finalidade e base legal adequadas.
- Disponibilizar aviso de privacidade claro e acessível antes da coleta, informando controlador, finalidades, bases legais, compartilhamentos, retenção, direitos, canal de contato e eventual transferência internacional.
- Não usar consentimento como base genérica para todo tratamento. Definir base legal por finalidade; consentimento de marketing permanece opcional, específico por canal e revogável, conforme seção 32.
- Implementar canal para solicitações dos titulares: confirmação de tratamento, acesso, correção, informação sobre compartilhamento, oposição quando cabível, revogação de consentimento, anonimização/bloqueio/eliminação quando aplicável e demais direitos legais. Verificar identidade proporcionalmente ao risco e registrar pedido, prazo, análise, resposta e eventual justificativa de retenção.
- Solicitações de exclusão de conta devem remover ou anonimizar dados que não precisem ser mantidos, preservando apenas registros necessários para cumprimento de obrigação legal/regulatória, exercício regular de direitos, prevenção a fraude e outras hipóteses legais aplicáveis. Explicar ao titular o que será eliminado e o que será retido e por quê.
- Definir tabela de retenção por categoria de dado e finalidade, com prazos aprovados pelas responsáveis e revisão periódica. Não manter dados indefinidamente por conveniência. Ao fim do prazo, eliminar ou anonimizar de forma segura, inclusive em cópias e sistemas de terceiros conforme viabilidade e obrigações contratuais.
- Restringir acesso por função e menor privilégio, exigir autenticação forte para administração, proteger sessões, aplicar criptografia em trânsito e em repouso quando suportada, armazenar segredos fora do código, manter atualizações e backups protegidos e testar restauração.
- Registrar acesso e operações sensíveis sobre dados pessoais, especialmente consulta, exportação, alteração, exclusão, recuperação de conta e ações administrativas. Logs devem evitar armazenar dados pessoais desnecessários e ter acesso restrito.
- Proteger QR Codes, links de ingresso e tokens como credenciais. Não incluir CPF, telefone, e-mail ou outros dados pessoais diretamente no QR Code ou na URL. Utilizar tokens aleatórios, revogáveis quando necessário e não previsíveis.
- Não armazenar dados completos de cartão ou credenciais bancárias. Para Pix, manter apenas identificadores e informações de transação estritamente necessários à operação e auditoria.
- Formalizar contratos com operadores e fornecedores, incluindo instruções de tratamento, confidencialidade, controles de segurança, subcontratação, apoio a direitos dos titulares, retenção, eliminação, auditoria e comunicação de incidentes.
- Avaliar transferências internacionais e localização de dados dos fornecedores; quando ocorrerem, adotar mecanismo válido nos termos da LGPD e regulamentação da ANPD.
- Manter procedimento de resposta a incidentes: identificar, conter, preservar evidências, avaliar risco/dano relevante, documentar decisões, corrigir causa e comunicar ANPD e titulares nos prazos e condições da regulamentação aplicável.
- Disponibilizar canal de privacidade para titulares e ponto de contato interno responsável por receber e coordenar solicitações e incidentes. A necessidade de encarregado formal e suas atribuições deve ser avaliada conforme porte, enquadramento e regulamentação aplicável.
- Não usar dados pessoais de clientes para publicidade, perfilamento ou compartilhamento com parceiros sem finalidade, base legal, transparência e salvaguardas apropriadas. Parceiros não recebem acesso a dados de participantes no MVP.
- Antes do lançamento, realizar avaliação de riscos de privacidade e segurança, revisar contratos, aviso de privacidade, tabela de retenção, controles de acesso, backups e plano de incidentes.

### 38.1 Critérios mínimos de conformidade e validação

- Cada campo de cadastro possui finalidade documentada e é necessário ao fluxo correspondente.
- Aviso de privacidade está acessível no cadastro, compra e área da conta.
- Cliente consegue localizar o canal de privacidade e registrar solicitação de titular.
- Correção de dados atualiza cadastro sem corromper registros históricos e transacionais.
- Exclusão de conta aplica a política de retenção e registra justificativas para dados preservados.
- Exportações e consultas administrativas respeitam permissões e deixam trilha de auditoria.
- Tokens de ingresso e QR Codes não revelam dados pessoais.
- Acesso administrativo exige autenticação forte e menor privilégio.
- Existe procedimento documentado de resposta a incidentes e avaliação de comunicação.
- Fornecedores que tratam dados possuem contratos e controles compatíveis com suas funções.

### 39. Arquitetura técnica de referência

- A arquitetura de referência, stack candidata, módulos, dados, integrações, segurança, ambientes, observabilidade, estratégia de testes e prova técnica estão detalhados em [ARQUITETURA-TECNICA.md](./ARQUITETURA-TECNICA.md).
- Direção recomendada: monólito modular, com aplicação web e worker assíncrono separados, PostgreSQL como fonte de verdade e adaptadores para serviços externos.
- TypeScript, Next.js, PostgreSQL, Prisma e fila persistida no PostgreSQL são candidatos iniciais, sujeitos a prova técnica antes de fixação.
- Nenhum provedor de pagamento, autenticação, mensageria, hospedagem ou armazenamento está contratado ou escolhido por esta proposta.
- A arquitetura deve respeitar os requisitos de produto já registrados neste documento, especialmente capacidade, pagamentos, idempotência, privacidade, permissões, auditoria e comunicação.

### 40. Infraestrutura e seleção de fornecedores

- A avaliação comparativa de hospedagem, banco, armazenamento, Pix, WhatsApp, e-mail, OTP, domínio, custos e contratação está em [INFRAESTRUTURA-E-FORNECEDORES.md](./INFRAESTRUTURA-E-FORNECEDORES.md).
- Fornecedores permanecem candidatos até prova técnica, análise contratual e aprovação das proprietárias.
- Requisito eliminatório do PSP: cobrança/QR Code individual, de uso único, com expiração efetiva de 600 segundos, consulta de status, webhooks autenticáveis, idempotência e reembolsos total/parcial.
- Titularidade das contas e contratos deve permanecer com as proprietárias/empresa responsável; o fornecedor de software recebe acesso técnico mínimo.

### 41. Modelagem lógica de dados

- O modelo lógico de entidades, relacionamentos, estados, invariantes e transações críticas está em [MODELAGEM-DE-DADOS.md](./MODELAGEM-DE-DADOS.md).
- A modelagem deve refletir os requisitos funcionais deste escopo e não introduzir funcionalidades além do MVP.
- A migration física depende de validar os pontos pendentes do modelo, o provedor Pix escolhido, a política de retenção e os testes de concorrência.

### 42. Contratos de API e fluxos técnicos

- A proposta de endpoints, payloads, respostas, erros, permissões, webhooks e fluxos técnicos está em [CONTRATOS-API-E-FLUXOS.md](./CONTRATOS-API-E-FLUXOS.md).
- A API deve implementar os requisitos deste escopo, sem criar funcionalidades adicionais por conveniência técnica.
- A especificação OpenAPI final deve ser validada com os fluxos reais e com os contratos dos fornecedores selecionados antes de estabilizar o cliente frontend.

### 43. Plano de implementação

- A sequência de implementação e seus critérios de aceite estão em [PLANO-DE-IMPLEMENTACAO.md](./PLANO-DE-IMPLEMENTACAO.md).
- O plano organiza as entregas sem alterar o escopo funcional definido neste documento.
- Nenhuma venda em produção deve ocorrer antes dos gates de segurança, pagamentos, privacidade, restauração e aceite operacional.

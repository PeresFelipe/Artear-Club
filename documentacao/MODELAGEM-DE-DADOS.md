# Artear Club — Modelagem de Dados

> Modelo lógico de referência para orientar o esquema PostgreSQL e as migrations. Não é ainda uma migration executável nem substitui revisão de segurança, privacidade e regras de negócio.
>
> Branch: `produto/consolidacao-estrategica`  
> Estado: proposta lógica para implementação e validação.

## 1. Princípios

- PostgreSQL é a fonte de verdade para estado de negócio, capacidade, pagamentos, ingressos e auditoria.
- Modelar entidades por responsabilidade; não armazenar estado derivado como fonte independente quando puder ser calculado com segurança.
- Usar UUID (ou identificador aleatório equivalente) como chave primária interna; nunca expor sequenciais como credenciais públicas.
- Valores monetários em inteiros de centavos, com moeda ISO 4217 explícita (MVP: BRL).
- Instantes em UTC (`timestamptz`); horários de evento guardam também o fuso IANA, inicialmente `America/Sao_Paulo`.
- Campos mutáveis de cadastro não devem reescrever fatos históricos. Compra, ingresso, pagamento e check-in guardam snapshots mínimos necessários.
- Dados pessoais devem ser minimizados, protegidos e acessíveis apenas por finalidade e permissão.
- Estados devem ser explícitos e transições validadas por casos de uso; evitar flags contraditórias.
- Operações financeiras e de capacidade devem ser transacionais, idempotentes e auditáveis.

## 2. Convenções

- Todas as tabelas de negócio usam `id`, `created_at`, `updated_at`; adicionar `deleted_at` somente quando exclusão lógica fizer sentido e não comprometer integridade/auditoria.
- Colunas de estado usam enums PostgreSQL ou tabelas de referência versionadas; escolher uma abordagem consistente durante implementação.
- Índices únicos parciais devem proteger invariantes como um único hold ativo por vaga/reserva e uma única credencial ativa por ingresso.
- Não armazenar OTP, token de sessão ou token QR em texto puro. Persistir hash e metadados de validade/uso.
- JSONB fica reservado a payloads externos minimizados, metadados flexíveis de conteúdo e snapshots versionados; não substituir relações centrais por JSON.
- Valores e campos sensíveis não entram em logs de aplicação.

## 3. Domínios e entidades

### 3.1 Identidade, clientes e equipe

**users**
- id, status (active, deletion_requested, suspended, anonymized), display_name, birth_date (opcional no perfil), profile_photo_media_id (nullable), created_at, updated_at.
- O nome e nascimento editáveis do perfil não sobrescrevem snapshots de compra/participante.

**user_contacts**
- id, user_id, channel (whatsapp, email), normalized_value, verified_at, is_primary, status, created_at.
- Unique (channel, normalized_value) para contato ativo/verificado conforme política de produto.
- Não permitir remover o último canal de recuperação sem fluxo alternativo seguro.

**auth_challenges**
- id, user_id nullable, contact_id, channel, code_hash, expires_at, attempts, max_attempts, consumed_at, invalidated_at, request_ip_hash, created_at.
- Rate limit adicional por contato e IP em cache/infra; não guardar OTP em texto puro.

**user_sessions**
- id, user_id, session_token_hash, device_label, user_agent_summary, ip_prefix_hash, created_at, last_seen_at, expires_at, revoked_at.
- Token secreto só é entregue ao cliente; banco armazena hash.

**admin_memberships**
- id, user_id, role (owner), status, invited_by_user_id, created_at, revoked_at.
- No lançamento, apenas proprietárias recebem associação administrativa. A associação aponta para o ID da conta; e-mail verificado pode identificar o convite, mas não concede permissão sozinho. Aceitar convite exige autenticação da conta correspondente.
- Financeiro e check-in são funções dentro da área Administrativo, não papéis ou áreas acessíveis a colaboradores.
- Ações autorizadas são avaliadas no servidor em cada operação.

### 3.2 Eventos, sessões e conteúdo

**events**
- id, slug, title, summary, description, status (draft, published, sold_out, closed, cancelled), created_by, published_at, created_at, updated_at.
- Dados gerais e conteúdo editorial. Status esgotado pode ser derivado da capacidade; persistir apenas se houver necessidade de workflow, mantendo reconciliação com vagas.

**event_sessions**
- id, event_id, starts_at, ends_at, timezone, venue_name, venue_address_private, arrival_instructions_private, capacity, max_tickets_per_purchase (default 5), unit_price_cents, currency, cancellation_cutoff_at/configuration, replacement_cutoff_hours (default 24), status.
- Uma sessão representa uma realização específica com data, hora, local, preço e capacidade. Índice por event_id/status/starts_at.
- Endereço completo e instruções só são disponibilizados conforme regra de confirmação da compra; armazenar com controle de acesso.

**event_content_versions**
- id, event_id, version, content_schema_version, content_json, created_by, created_at, published_at, is_current.
- Conteúdo em blocos validado por schema; guardar versões para auditoria e renderização consistente.
- Após primeira venda confirmada, edição comum só pode criar correção textual não material. Campos não textuais ficam bloqueados; exceções passam por workflow próprio e auditado.

**media_assets**
- id, storage_provider, bucket, object_key, media_type, mime_type, size_bytes, width, height, duration_seconds, alt_text, caption, rights_status (pending, authorized, rejected), rights_basis/notes, uploaded_by, created_at, deleted_at.
- Object key não deve ser caminho público previsível; validar arquivo no servidor.

**event_media**
- event_id, media_asset_id, usage_role, display_order.

**event_partners**
- id, event_id, display_name, logo_media_id nullable, public_url nullable, display_order.
- Sem usuário/portal de parceiro no MVP e sem acesso a dados de participantes.

### 3.3 Checkout, reservas e participantes

**reservations**
- id, public_reference, event_session_id, buyer_user_id, status (awaiting_payment, confirmed, expired, cancelled, refund_pending, refunded, reconciliation_required), ticket_count, subtotal_cents, total_cents, currency, hold_expires_at, confirmed_at, cancelled_at, created_at, updated_at.
- Uma reserva/compra pertence a uma única sessão de evento. Limite de 5 ingressos por padrão, sobrescrito pela configuração da sessão.
- `ticket_count` deve corresponder à quantidade de tickets associados. Total deve corresponder à soma de preços congelados dos tickets e regras aplicáveis.
- Criar reserva e reter capacidade atomicamente. Não confiar apenas em contador enviado pelo cliente.

**reservation_items**
- id, reservation_id, item_type, description_snapshot, quantity, unit_price_cents, total_cents, currency.
- MVP pode representar um item por ingresso para permitir alocação e reembolso individual sem rateio ambíguo.

**tickets**
- id, reservation_id, reservation_item_id, event_session_id, attendee_id, status (valid, checked_in, cancelled, replaced, refunded), price_cents, currency, issued_at, cancelled_at.
- Um ingresso corresponde a uma pessoa. Cada ticket tem identidade estável; troca de participante atualiza o vínculo atual e registra histórico em attendee_changes.
- Check-in único por ticket; tickets cancelados, reembolsados ou substituídos não podem validar.

**attendees**
- id, full_name, cpf_encrypted, cpf_lookup_hash, birth_date, phone_encrypted, email_encrypted nullable, created_at.
- Dados do participante são coletados para a compra/evento; não criar agenda reutilizável por padrão.
- O ingresso pode ser comprado antes da ativação da conta do participante. Quando o participante ativar a própria conta, associá-la ao ingresso por um fluxo de reivindicação autenticado, com token de uso único, expiração e auditoria; não vincular contas só por coincidência de nome ou telefone.
- Definir finalidade, base legal, retenção e campos obrigatórios com revisão apropriada antes da produção. A demonstração não coleta valores reais.
- CPF deve ser validado no servidor. Hash de busca deve usar HMAC com segredo separado; não usar hash simples vulnerável a enumeração.
- Guardar somente dados necessários; snapshots e retenção precisam de política definida.

**attendee_changes**
- id, ticket_id, previous_attendee_snapshot_encrypted, new_attendee_id, changed_by_user_id, reason, changed_at.
- Validar prazo por sessão (padrão T-24h configurável), CPF, nascimento e regra 18+ na data do evento. Reavaliar implicações legais de transferência gratuita de titularidade antes de produção.
- Preservar histórico mínimo necessário, com proteção e retenção definidas.

**capacity_holds**
- id, event_session_id, reservation_id, quantity, status (active, consumed, released), expires_at, released_at, release_reason, created_at.
- A reserva temporária ocupa capacidade até ser consumida ou liberada. Garantir no máximo um hold ativo por reserva.
- A capacidade disponível é calculada considerando tickets confirmados não cancelados/reembolsados e holds ativos; transação/lock serializa criação e liberação.

### 3.4 Pagamentos e reembolsos

**payment_attempts**
- id, reservation_id, provider, provider_account_ref, provider_charge_id, idempotency_key, status (creating, pending, paid, expired, cancelled, failed, reconciliation_required), amount_cents, currency, expires_at, paid_at, raw_reference_minimized, created_at, updated_at.
- Uma tentativa de pagamento não pode ter valor diferente do total congelado da reserva. Unique(provider, provider_charge_id) quando não nulo e unique(idempotency_key).
- Após gerar cobrança, participantes e valores vinculados à tentativa ficam congelados. Nova compra/alteração exige encerrar tentativa e iniciar nova reserva.

**payment_webhook_events**
- id, provider, provider_event_id, received_at, signature_valid, processing_status, processed_at, payload_minimized_json, error_code.
- Unique(provider, provider_event_id). Rejeitar assinatura inválida. Eventos repetidos não repetem efeitos.

**refunds**
- id, payment_attempt_id, reservation_id, ticket_id nullable, provider_refund_id, idempotency_key, amount_cents, currency, reason, status (requested, processing, completed, failed, reconciliation_required), requested_by, requested_at, completed_at, failure_code.
- Refund ligado a ticket representa cancelamento individual; refund sem ticket representa estorno integral/ajuste da reserva.
- Restrições de soma: total reembolsado + reembolso pendente não pode exceder o valor efetivamente pago. Confirmar status no PSP antes de marcar completed.

**financial_reconciliations**
- id, reservation_id, payment_attempt_id nullable, refund_id nullable, reason, status (open, investigating, resolved, escalated), assigned_to, resolution, created_at, resolved_at.
- Casos de pagamento tardio, duplicado, divergência, saldo insuficiente ou resposta ambígua.

### 3.5 Lista de espera

**waitlist_entries**
- id, event_session_id, user_id, status (active, paused, removed, fulfilled), joined_at, removed_at.
- Unique(event_session_id, user_id) para impedir duplicidade; reentrada após saída cria nova entrada/posição ou nova versão com timestamp posterior.

**waitlist_rounds**
- id, event_session_id, round_number, status (open, completed, cancelled), started_at, completed_at.

**waitlist_offers**
- id, waitlist_entry_id, waitlist_round_id, position_snapshot, status (queued, sent, expired, purchased, skipped, cancelled), sent_at, expires_at, reservation_id nullable.
- Unique(waitlist_entry_id, waitlist_round_id). Cada oferta dá direito a comprar um ingresso e dura uma hora a partir do registro de envio pelo sistema/provedor, não da leitura.
- Ao abrir vagas, ofertar simultaneamente a quantidade necessária de vagas aos próximos elegíveis, respeitando FIFO.
- Quem não compra no prazo continua na lista. Só recebe nova oportunidade após todos os elegíveis que ainda não tiveram sua vez na rodada atual receberem oferta. Reentrada voluntária recebe nova posição no fim.
- Oferta não reserva vaga, não cobra automaticamente e não garante disponibilidade após o período.

### 3.6 Check-in e presença

**checkin_credentials**
- id, ticket_id, token_hash, status (active, revoked), issued_at, expires_at nullable, revoked_at.
- Token aleatório e opaco. Substituição de participante pode revogar credencial anterior e emitir nova, mantendo ticket individual.
- Unique(ticket_id) para credencial ativa, por índice parcial.

**checkins**
- id, ticket_id, checked_in_at, checked_in_by_user_id, method (qr, manual), result (accepted), notes_internal nullable.
- Unique(ticket_id) garante somente um check-in aceito por ingresso. Tentativas rejeitadas podem ir para log de segurança separado.
- Validar estado do ingresso e sessão dentro de transação antes de inserir check-in.

### 3.7 Preferências e comunicação

**notification_preferences**
- id, user_id, category (payment_ticket, event_reminder, event_operations, waitlist, marketing), channel (whatsapp, email), enabled, updated_at.
- Unique(user_id, category, channel). O padrão de preferência e o efeito de ausência de registro devem ser explícitos no código e na interface; marketing inicia desativado até consentimento.

**marketing_consents**
- id, user_id, channel, purpose, status (granted, revoked), notice_version, granted_at, revoked_at, source.
- Consentimento específico por canal, finalidade e versão do texto; não inferir consentimento de transações.

**message_templates**
- id, provider, channel, category, template_key, provider_template_ref, version, locale, status, content_reference.
- Templates não devem guardar segredos; respeitar aprovação do provedor.

**notification_deliveries**
- id, user_id, reservation_id nullable, ticket_id nullable, category, channel, provider, provider_message_id, status (queued, sent, delivered, failed, suppressed), scheduled_at, sent_at, delivered_at, failed_at, attempts, last_error_code.
- Aplicar preferência imediatamente antes do envio e registrar suppress quando cliente desativou a categoria/canal.

### 3.8 Administração, auditoria e tarefas

**audit_logs**
- id, actor_user_id nullable, actor_type, action, entity_type, entity_id, event_id nullable, occurred_at, correlation_id, metadata_minimized_json.
- Append-only, acesso restrito, sem CPF, OTP, token ou conteúdo sensível em texto puro.

**outbox_messages**
- id, aggregate_type, aggregate_id, event_type, payload_minimized_json, idempotency_key, status (pending, processing, sent, failed), available_at, attempts, processed_at, last_error_code.
- Criada na mesma transação da alteração de domínio; worker processa após commit. Unique(idempotency_key).

**privacy_requests**
- id, user_id nullable, request_type, status, identity_verified_at, received_at, due_at, responded_at, response_summary, retention_justification.
- Evitar copiar dados pessoais desnecessários para o registro da solicitação.

**media_uploads** (opcional, caso seja necessário rastrear upload temporário)
- id, media_asset_id nullable, uploaded_by_user_id, status, expires_at, failure_reason.

## 4. Relacionamentos principais

- user 1:N contacts, sessions, reservations, waitlist_entries, notification_preferences, marketing_consents.
- event 1:N event_sessions, content_versions, event_partners.
- event_session 1:N reservations, waitlist_entries, tickets, capacity_holds.
- reservation 1:N tickets, payment_attempts (histórico de tentativas), refunds e reconciliations.
- ticket N:1 attendee atual; ticket 1:N attendee_changes, checkins (com no máximo um aceito) e credenciais ao longo do tempo.
- payment_attempt 1:N refunds e webhook_events/reconciliations.
- waitlist_entry 1:N waitlist_offers, com uma oferta por rodada.
- user 1:N admin_memberships e audit_logs.

## 5. Estados e transições essenciais

### 5.1 Reserva
- awaiting_payment → confirmed após pagamento validado e capacidade garantida.
- awaiting_payment → expired somente depois da consulta ao PSP e confirmação de ausência de pagamento.
- awaiting_payment → cancelled por encerramento explícito, sujeito à consulta ao PSP.
- Qualquer estado inconclusivo → reconciliation_required; não liberar capacidade até resolver.
- confirmed → refund_pending/refunded conforme cancelamentos e reembolsos aplicáveis; estados por ticket são a fonte para cancelamento parcial.

### 5.2 Pagamento
- creating → pending → paid.
- pending → expired/cancelled/failed conforme estado confirmado pelo PSP.
- Estado contraditório, tardio ou ambíguo → reconciliation_required.
- Nunca regredir paid para pending por webhook fora de ordem.

### 5.3 Ingresso
- valid → checked_in após check-in aceito.
- valid → cancelled/refunded conforme política.
- valid → replaced quando a titularidade/participante é substituída, mantendo histórico e invalidando credencial antiga.
- checked_in não pode ser cancelado pelo autoatendimento.
- Ingresso substituído, cancelado ou reembolsado não pode fazer check-in.

### 5.4 Reembolso
- requested → processing → completed.
- processing → failed/reconciliation_required.
- Só completed após confirmação do PSP.
- Não exceder valor pago nem somar solicitações concorrentes acima do saldo reembolsável.

## 6. Invariantes que devem ser garantidas no banco e na aplicação

1. Capacidade confirmada + holds ativos nunca excede capacidade da sessão.
2. Um ticket representa exatamente um participante.
3. Uma compra contém ingressos de uma única sessão.
4. Máximo de ingressos por compra respeita configuração da sessão (padrão 5).
5. Reserva e participantes ficam congelados após cobrança gerada.
6. Não confirmar pagamento sem confirmação autenticada/consulta do PSP.
7. Evento webhook de um provedor é processado no máximo uma vez em seus efeitos.
8. Soma de reembolsos não excede valor efetivamente pago.
9. Um ticket possui no máximo um check-in aceito.
10. Credencial revogada não valida e QR/link não contém PII.
11. Oferta de lista de espera não retém capacidade nem cobra cliente.
12. Uma entrada por cliente/sessão; reentrada após saída recebe prioridade nova.
13. Preferências são verificadas por categoria e canal antes de cada envio.
14. Consentimento de marketing é independente e revogável.
15. Dados pessoais e snapshots históricos têm retenção e acesso limitados.

## 7. Índices e restrições recomendados

- Unique `user_contacts(channel, normalized_value)` para contatos ativos, com índice parcial quando necessário.
- Unique `events(slug)`.
- Index `event_sessions(status, starts_at)`.
- Index `reservations(event_session_id, status, created_at)`.
- Index `capacity_holds(event_session_id, status, expires_at)`; unique parcial por reservation_id quando status=active.
- Unique `payment_attempts(provider, provider_charge_id)` quando provider_charge_id não nulo.
- Unique `payment_attempts(idempotency_key)`.
- Unique `payment_webhook_events(provider, provider_event_id)`.
- Unique `waitlist_entries(event_session_id, user_id)`.
- Unique `waitlist_offers(waitlist_entry_id, waitlist_round_id)`.
- Unique `checkins(ticket_id)`.
- Unique parcial de credencial ativa por ticket.
- Unique `notification_preferences(user_id, category, channel)`.
- Unique `outbox_messages(idempotency_key)`.
- Índices de busca para slug, nome normalizado de participante e referência pública; busca por CPF apenas via HMAC e com permissão.

## 8. Concorrência e transações críticas

### 8.1 Criar reserva
1. Iniciar transação.
2. Bloquear a linha de event_session (ou executar update condicional atômico).
3. Calcular capacidade comprometida: tickets confirmados ativos + holds ativos não expirados.
4. Validar limite, status e vagas.
5. Criar reservation, tickets preliminares, participantes e capacity_hold.
6. Commit.
7. Criar cobrança PSP fora da transação; atualizar payment_attempt por idempotência.
8. Se PSP falhar, consultar se cobrança foi criada antes de liberar hold; estados ambíguos seguem reconciliação.

### 8.2 Confirmar pagamento
1. Validar assinatura do webhook.
2. Registrar evento com unique(provider, provider_event_id).
3. Consultar PSP quando payload não for conclusivo.
4. Iniciar transação e bloquear reserva/hold/sessão.
5. Validar valor, moeda, status e capacidade.
6. Marcar pagamento pago e reserva confirmada; consumir hold.
7. Emitir credenciais individuais e gravar outbox para mensagens.
8. Commit; worker envia notificações.

### 8.3 Expirar cobrança
1. Worker identifica hold vencido.
2. Consultar estado no PSP.
3. Se pago, seguir confirmação com validação de capacidade.
4. Se não pago e terminal, marcar tentativa expirada e liberar hold em transação.
5. Se inconclusivo/PSP indisponível, manter hold e criar reconciliação.
6. Se pagamento tardio sem capacidade, não emitir ticket; iniciar reembolso integral.

## 9. Decisões a validar antes da migration física

- Se participantes devem ser deduplicados entre tickets ou se cada compra cria um registro isolado; recomendação: registro isolado por compra no MVP, sem agenda reutilizável.
- Política exata de retenção e criptografia de CPF/telefone/e-mail e snapshots.
- Como o PSP escolhido modela cobrança, pagamento e estorno parcial.
- Se uma sessão pode ter múltiplos preços/lotes ou apenas um preço por ticket no MVP.
- Se cancelamento parcial permite reembolso de taxas do PSP (depende do provedor/contrato).
- Regras legais aplicáveis a transferência de titularidade e prazo T-24h.
- Política de preferência padrão para mensagens transacionais: produto decidiu que o cliente pode desligar todos os canais/categorias; definir comportamento inicial e fallback sem contrariar essa escolha.

## 10. Plano de validação do esquema

- Criar testes de constraints e migrations em PostgreSQL real.
- Simular 100 compras concorrentes disputando a última vaga: exatamente uma deve reservar, conforme quantidade de ingressos.
- Simular webhooks duplicados, fora de ordem, inválidos e atrasados.
- Simular pagamentos duplicados, tardios, valor divergente e reembolso parcial concorrente.
- Verificar que expiração não libera hold quando PSP está indisponível.
- Verificar que check-in concorrente do mesmo QR gera apenas um sucesso.
- Verificar FIFO e rodadas da lista de espera, incluindo cliente que perdeu janela e continua na fila.
- Verificar isolamento por papel/evento e exportações sem PII desnecessária.
- Verificar remoção/anonimização e retenção de snapshots conforme política aprovada.
- Gerar diagrama ERD a partir do esquema implementado e comparar com este modelo lógico.

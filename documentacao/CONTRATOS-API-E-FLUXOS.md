# Artear Club — Contratos da API e Fluxos Técnicos

> Contrato lógico de referência para implementação. Os caminhos e payloads são proposta de API própria, não endpoints já implementados. A especificação OpenAPI executável deverá ser gerada e validada durante a implementação.
>
> Branch: `produto/consolidacao-estrategica`  
> Estado: proposta para orientar frontend, backend, integrações e testes.

## 1. Princípios do contrato

- API HTTP JSON versionada em `/api/v1`.
- Contratos de entrada/saída tipados e validados no servidor.
- Datas em ISO 8601 com offset; persistência UTC e fuso IANA da sessão.
- Dinheiro em centavos inteiros e moeda explícita (BRL).
- IDs internos não são credenciais; referências públicas aleatórias e tokens opacos.
- Erros seguem formato uniforme e não revelam dados sensíveis.
- Toda operação mutável valida autenticação, autorização, estado atual e invariantes no servidor.
- Operações repetíveis usam idempotência quando possam criar efeitos financeiros, reserva, emissão ou envio.
- Nenhuma rota de navegador pode confirmar pagamento, liberar capacidade ou marcar reembolso como concluído por conta própria.
- Não retornar CPF completo, tokens secretos, OTP, segredos de provedor ou dados de outros clientes.

## 2. Convenções HTTP

### 2.1 Cabeçalhos

- `Content-Type: application/json`.
- `Authorization` não é necessário para sessão web quando autenticação usa cookie seguro HttpOnly; API deve validar sessão e proteção CSRF.
- `Idempotency-Key` obrigatório em criação de checkout/reserva, cancelamento com efeito financeiro, reembolso e ações de retry que possam duplicar efeito.
- `X-Correlation-Id` pode ser enviado pelo cliente; servidor valida ou gera um e o propaga em logs.
- Webhooks têm autenticação própria do provedor e não usam sessão de cliente.

### 2.2 Envelope de sucesso

```json
{
  "data": {},
  "meta": {
    "requestId": "identificador-de-correlacao"
  }
}
```

Listas incluem paginação em `meta.pagination` com `cursor`, `hasMore` e limite efetivo. Não expor contagens privadas da lista de espera.

### 2.3 Envelope de erro

```json
{
  "error": {
    "code": "CAPACITY_UNAVAILABLE",
    "message": "Não há vagas suficientes para esta compra.",
    "fields": [],
    "requestId": "identificador-de-correlacao"
  }
}
```

Códigos HTTP usuais:
- 400: payload inválido ou regra de formato.
- 401: autenticação ausente/inválida.
- 403: usuário autenticado sem permissão.
- 404: recurso inexistente ou não visível para o usuário.
- 409: conflito de estado, capacidade, duplicidade ou idempotência.
- 422: dados semanticamente inválidos.
- 429: limite de tentativas/requisições.
- 500/502/503: falha interna ou indisponibilidade de dependência.

Mensagens públicas não devem confirmar se determinado e-mail/telefone possui conta. Respostas de autenticação evitam enumeração.

## 3. Áreas públicas

### 3.1 Descoberta e páginas de evento

| Método e rota | Objetivo | Acesso |
|---|---|---|
| GET `/events` | Listar eventos publicados, com filtros e paginação. | Público |
| GET `/events/{slug}` | Consultar página pública e próximas sessões. | Público |
| GET `/events/{slug}/sessions/{sessionId}` | Consultar disponibilidade pública, preço e regras da sessão. | Público |
| GET `/media/{publicMediaId}` | Obter metadados/URL de mídia pública aprovada. | Público |

Resposta de sessão deve informar estado de venda (disponível/esgotado/encerrado), preço, datas, fuso, capacidade pública quando autorizada pela experiência e regras relevantes. Nunca expor lista de compradores ou dados de participantes.

### 3.2 Autenticação OTP

| Método e rota | Objetivo |
|---|---|
| POST `/auth/challenges` | Solicitar código para contato e canal escolhidos. |
| POST `/auth/challenges/verify` | Validar código e criar sessão. |
| POST `/auth/logout` | Revogar sessão atual. |
| GET `/auth/sessions` | Listar sessões/dispositivos da conta autenticada. |
| DELETE `/auth/sessions/{sessionId}` | Revogar uma sessão. |
| DELETE `/auth/sessions` | Revogar todas as demais sessões, preservando a atual mediante confirmação. |

Regras:
- Resposta de solicitação de código é genérica e não revela se a conta existe.
- Código de uso único, expiração curta, tentativas limitadas, rate limit por contato/IP e proteção contra abuso.
- Nunca retornar ou registrar OTP.
- Verificação de código é atômica e invalida o desafio após sucesso.
- Novo código invalida o anterior conforme política de segurança.
- Troca de contato exige OTP enviado ao novo contato; contato anterior permanece ativo até confirmação.
- Recuperação sem acesso a ambos os canais é fluxo manual de suporte, com verificação de identidade e auditoria.

## 4. Conta e perfil

| Método e rota | Objetivo |
|---|---|
| GET `/me` | Consultar perfil e contatos verificados da conta atual. |
| PATCH `/me` | Atualizar nome, data de nascimento e foto opcional, com validação. |
| POST `/me/contacts` | Iniciar adição/troca de telefone ou e-mail e enviar OTP ao novo contato. |
| POST `/me/contacts/verify` | Confirmar novo contato após OTP. |
| DELETE `/me/contacts/{contactId}` | Remover contato, se não eliminar último meio de acesso/recuperação. |
| GET `/me/preferences` | Consultar preferências por categoria/canal. |
| PUT `/me/preferences` | Atualizar preferências e consentimentos conforme finalidade. |
| POST `/me/privacy-requests` | Abrir solicitação de titular ou exclusão de conta. |
| GET `/me/privacy-requests` | Consultar solicitações próprias e estado. |

A atualização do perfil não altera snapshots de pedidos e participantes. Preferências de marketing são específicas por canal e começam desativadas até consentimento. Mensagens transacionais seguem regras próprias e preferências do produto, sem confundir com marketing.

## 5. Checkout, reserva e pagamento

| Método e rota | Objetivo |
|---|---|
| POST `/checkout/reservations` | Criar reserva temporária e iniciar cobrança Pix. |
| GET `/reservations/{publicReference}` | Consultar reserva própria e estado do pagamento. |
| POST `/reservations/{publicReference}/payment/refresh` | Solicitar consulta de estado ao servidor/PSP, com rate limit. |
| POST `/reservations/{publicReference}/cancel` | Solicitar cancelamento elegível antes do limite. |
| GET `/me/reservations` | Listar reservas e histórico da conta. |

Exemplo de criação:

```json
{
  "eventSessionId": "uuid-da-sessao",
  "attendees": [
    {
      "fullName": "Nome completo",
      "cpf": "apenas-no-canal-seguro",
      "birthDate": "1990-01-01",
      "phone": "+5511999999999",
      "email": null
    }
  ],
  "acceptedTermsVersion": "versao-publicada"
}
```

Resposta proposta:
- referência pública da reserva;
- estado `awaiting_payment`;
- valor e moeda;
- QR Code/copia-e-cola retornados pelo adaptador do PSP, com expiração;
- instante de expiração da retenção de 10 minutos;
- instruções seguras de acompanhamento.

Regras obrigatórias:
- Exigir autenticação ao iniciar checkout.
- Uma reserva contém ingressos de uma única sessão e um ingresso por participante.
- O comprador autenticado pode informar participantes convidados sem conta. A compra e os ingressos são registrados antes da ativação da conta do convidado; a associação posterior exige reivindicação autenticada, token de uso único com expiração e auditoria. Não vincular contas automaticamente apenas por dados coincidentes.
- Limite de ingressos por compra: 5 por padrão, configurável na sessão.
- Para cada participante, validar os campos aprovados e a idade mínima de 18 anos completos na data do evento. A lista de campos de produção exige revisão de privacidade antes de implementação; testes e demonstração usam exclusivamente dados sintéticos.
- Criar reserva e hold de capacidade atomicamente.
- A cobrança deve corresponder ao total congelado e usar idempotência.
- Não manter transação de banco aberta durante chamada ao PSP.
- Se criação da cobrança falhar ou ficar ambígua, reconciliar antes de liberar a vaga.
- Expiração em 10 minutos só libera capacidade depois de consultar o PSP e confirmar estado terminal não pago.
- Pagamento confirmado por webhook autenticado/consulta server-side; nunca por retorno do browser.
- Pagamento tardio sem capacidade não emite ingresso; abre reembolso integral e pendência financeira.
- Endereço completo e instruções de chegada só aparecem após confirmação do pagamento.

## 6. Ingressos, compartilhamento e substituição

| Método e rota | Objetivo |
|---|---|
| GET `/me/tickets` | Listar ingressos da conta compradora. |
| GET `/tickets/{ticketId}` | Consultar ingresso autorizado, status e QR Code. |
| POST `/tickets/{ticketId}/share` | Criar compartilhamento seguro de ingresso, quando permitido. |
| POST `/me/tickets/{ticketId}/claim` | Associar à conta autenticada um ingresso comprado para o cliente, mediante token de reivindicação de uso único. |
| POST `/tickets/{ticketId}/replace-attendee` | Solicitar substituição do participante. |
| GET `/tickets/{ticketId}/history` | Consultar histórico autorizado de alterações. |

Regras:
- Reivindicar um ingresso não transfere a titularidade financeira da compra; exige conta autenticada do participante, prova de posse do convite e token de uso único com expiração. Revogar o token após sucesso e registrar auditoria.
- QR Code contém token opaco, aleatório e revogável; nunca PII.
- Compartilhamento não transfere propriedade financeira da reserva nem revela dados de outros participantes.
- A substituição é permitida até o limite configurado (padrão T-24h), valida CPF, nascimento e regra 18+ na data do evento.
- A substituição invalida credencial anterior e emite nova, mantendo histórico mínimo protegido.
- Revalidar regra legal de transferência gratuita de titularidade e o prazo antes de produção.
- Ingresso com check-in não pode ser cancelado pelo autoatendimento.

## 7. Lista de espera

| Método e rota | Objetivo |
|---|---|
| POST `/sessions/{sessionId}/waitlist` | Entrar na lista de espera, autenticado. |
| GET `/me/waitlist` | Consultar próprias inscrições e oportunidades. |
| DELETE `/sessions/{sessionId}/waitlist` | Sair da lista. |
| POST `/waitlist/offers/{offerId}/dismiss` | Dispensar oportunidade, se aplicável. |

Regras:
- Uma inscrição ativa por cliente/sessão.
- Entrada gratuita, sem compromisso de compra.
- Ordem FIFO privada; não mostrar posição nem tamanho da fila.
- Cada oferta permite comprar um ingresso e dura uma hora a partir do registro de envio pelo sistema/provedor.
- Ofertas não reservam vaga e não cobram automaticamente.
- Quando várias vagas abrem, ofertar simultaneamente o número necessário de oportunidades, respeitando ordem.
- Quem não compra no prazo permanece na lista e só recebe nova oportunidade depois de todos os elegíveis da rodada atual terem tido sua vez.
- Sair e entrar novamente recebe timestamp novo e vai ao fim.

## 8. Check-in

| Método e rota | Objetivo | Acesso |
|---|---|---|
| POST `/admin/checkins/validate` | Validar token QR sem confirmar presença ainda. | Check-in autorizado |
| POST `/admin/checkins` | Registrar check-in único. | Check-in autorizado |
| GET `/admin/events/{eventId}/checkins` | Consultar lista operacional do evento. | Check-in autorizado |

O servidor valida token, sessão, estado do ingresso e permissões dentro de transação. Inserção única por ticket impede dois check-ins aceitos. Não existe check-out nem timer de permanência. Depois do check-in, auto cancelamento fica indisponível; reclamações são tratadas com as proprietárias.

## 9. Administração de eventos e conteúdo

| Método e rota | Objetivo |
|---|---|
| POST `/admin/events` | Criar evento em rascunho. |
| GET `/admin/events` | Listar eventos conforme permissão. |
| GET `/admin/events/{eventId}` | Consultar evento e sessões. |
| PATCH `/admin/events/{eventId}` | Editar evento respeitando trava após primeira venda. |
| POST `/admin/events/{eventId}/publish` | Publicar imediatamente por usuário autorizado. |
| POST `/admin/events/{eventId}/duplicate` | Duplicar conteúdo/configuração para novo rascunho. |
| POST `/admin/events/{eventId}/sessions` | Criar sessão. |
| PATCH `/admin/sessions/{sessionId}` | Editar sessão se ainda permitido. |
| POST `/admin/media/uploads` | Criar upload temporário seguro. |
| POST `/admin/media/{mediaId}/finalize` | Validar e finalizar upload. |

Regras:
- Publicação por proprietária/administradora autorizada é imediata, sem aprovação adicional.
- Duplicação copia texto, imagens, logos e configuração visual, mas nunca reservas, pagamentos, participantes, QR Codes, check-ins, lista de espera ou histórico financeiro.
- Depois da primeira venda confirmada, somente correções textuais não materiais são permitidas no fluxo normal; registrar texto anterior/novo, autor e horário.
- Campos materiais ficam bloqueados no fluxo normal. Mudança excepcional exige procedimento operacional específico e comunicação aos clientes.
- Upload valida tipo real, tamanho, direitos de uso e estado de autorização da mídia.

## 10. Administração financeira e relatórios

| Método e rota | Objetivo |
|---|---|
| GET `/admin/financial/transactions` | Listar transações autorizadas. |
| GET `/admin/financial/reconciliations` | Listar divergências e pendências. |
| POST `/admin/financial/reconciliations/{id}/resolve` | Registrar resolução auditada. |
| POST `/admin/refunds` | Solicitar reembolso autorizado, conforme política. |
| GET `/admin/reports/events` | Indicadores por evento/período. |
| GET `/admin/reports/financial/export` | Exportar relatório financeiro autorizado. |

Regras:
- Somente proprietárias acessam os recursos financeiros e administrativos no lançamento. Financeiro e check-in são funções dentro da área Administrativo, sem papéis separados para colaboradores.
- Reembolso é iniciado no servidor e só muda para concluído após confirmação do PSP.
- Não exceder valor pago, mesmo com pedidos concorrentes.
- Exportação registra ator, data, filtros e tipo; PII omitida por padrão.
- O painel não deve afirmar lucro/margem sem dados de custos completos.

## 11. Webhooks externos

| Método e rota | Objetivo |
|---|---|
| POST `/webhooks/payments/{provider}` | Receber eventos Pix do PSP. |
| POST `/webhooks/messaging/{provider}` | Receber status de entrega de mensagens. |

Regras:
- Validar assinatura/autenticidade antes de aceitar evento.
- Persistir evento com unique(provider, provider_event_id).
- Responder rapidamente após persistência segura; processamento pesado ocorre no worker.
- Repetição de evento não repete efeitos.
- Eventos fora de ordem exigem consulta ao PSP e máquina de estados monotônica.
- Nunca aceitar status pago enviado pelo frontend.
- Não registrar payload integral se contiver dados pessoais ou financeiros desnecessários.

## 12. Matriz de autorização resumida

| Recurso/ação | Público | Cliente | Check-in | Financeiro | Administradora | Proprietária |
|---|---:|---:|---:|---:|---:|---:|
| Ver eventos publicados | Sim | Sim | Sim | Sim | Sim | Sim |
| Gerenciar própria conta | Não | Sim | Sim | Sim | Sim | Sim |
| Comprar/gerenciar próprios tickets | Não | Sim | Conforme política | Conforme política | Conforme política | Conforme política |
| Ver dados de participantes | Não | Apenas os autorizados da compra | Mínimo para validar | Não por padrão | Sim, conforme finalidade | Sim |
| Fazer check-in | Não | Não | Sim | Não | Se concedido | Sim |
| Ver valores e reembolsos | Não | Próprios | Não | Sim | Conforme permissão | Sim |
| Criar/editar/publicar evento | Não | Não | Não | Não | Sim | Sim |
| Gerenciar equipe/permissões | Não | Não | Não | Não | Conforme delegação | Sim |
| Resolver divergência financeira | Não | Não | Não | Sim | Conforme delegação | Sim |

A matriz é base; implementação deve aplicar RBAC e escopo por evento, com menor privilégio. Proprietária mantém autoridade de gestão do negócio.

## 13. Estados e erros de domínio padronizados

- `CAPACITY_UNAVAILABLE`: vagas insuficientes.
- `CHECKOUT_LIMIT_EXCEEDED`: quantidade acima do limite.
- `ATTENDEE_UNDERAGE`: participante não tem 18 anos na data do evento.
- `CPF_INVALID`: CPF inválido.
- `PAYMENT_PENDING`: provedor ainda não confirmou.
- `PAYMENT_RECONCILIATION_REQUIRED`: estado inconclusivo.
- `PAYMENT_AMOUNT_MISMATCH`: valor divergente.
- `RESERVATION_EXPIRED`: reserva expirada após reconciliação.
- `CANCELLATION_WINDOW_CLOSED`: prazo de auto cancelamento encerrado.
- `TICKET_ALREADY_CHECKED_IN`: ingresso já utilizado.
- `TICKET_NOT_VALID`: ingresso inválido/revogado/cancelado.
- `ATTENDEE_CHANGE_WINDOW_CLOSED`: prazo de substituição encerrado.
- `WAITLIST_ALREADY_JOINED`: inscrição ativa já existe.
- `OFFER_EXPIRED`: oportunidade passou do prazo.
- `FORBIDDEN`: ação não permitida.
- `IDEMPOTENCY_CONFLICT`: chave reutilizada com payload diferente.

## 14. Fluxos técnicos ponta a ponta

### 14.1 Compra Pix

1. Cliente autentica por OTP.
2. Consulta evento e sessão pública.
3. Envia participantes e inicia checkout com Idempotency-Key.
4. Backend valida idade, CPF, limite e disponibilidade.
5. Transação cria reserva e hold de 10 minutos.
6. Backend cria cobrança no PSP usando adaptador e idempotência.
7. Frontend exibe QR/copia-e-cola e acompanha estado.
8. PSP envia webhook autenticado; backend persiste evento e agenda processamento.
9. Worker/caso de uso consulta PSP se necessário, confirma pagamento e reserva em transação.
10. Emite ingresso individual e QR opaco para cada participante.
11. Outbox agenda confirmação por WhatsApp/e-mail e lembretes.
12. Endereço completo e instruções ficam disponíveis após confirmação.

### 14.2 Expiração

1. Worker encontra hold vencido.
2. Consulta cobrança no PSP.
3. Se paga, tenta confirmar e validar capacidade.
4. Se não paga em estado terminal, expira reserva e libera hold atomicamente.
5. Se inconclusivo, mantém capacidade comprometida e abre reconciliação.
6. Se pagamento chegou tarde e não há capacidade, não emite ingresso e inicia reembolso.

### 14.3 Cancelamento e reembolso

1. Cliente solicita cancelamento dentro da janela de autoatendimento.
2. Backend valida estado e prazo; check-in impede cancelamento self-service.
3. Cancelamento de ingresso individual preserva os demais da reserva.
4. Backend solicita reembolso ao PSP com idempotência.
5. Estado permanece pendente até confirmação do PSP.
6. Após confirmação, marca ticket cancelado/reembolsado e libera capacidade conforme política.
7. Notificações são atualizadas; auditoria registra ator e transição.

### 14.4 Lista de espera

1. Cliente autenticado entra em fila FIFO privada.
2. Vagas reabrem.
3. Sistema cria ofertas para o número de vagas, seguindo prioridade.
4. Worker registra envio e inicia janela de uma hora.
5. Cliente inicia checkout normal, limitado a um ticket por oferta.
6. Se prazo passa sem compra, oportunidade expira e fila avança.
7. Cliente permanece na fila para rodada posterior conforme regra definida.

### 14.5 Check-in

1. Operador autenticado lê QR Code.
2. Backend valida token, sessão e ticket.
3. Operador confirma presença.
4. Transação registra check-in único.
5. Resposta mostra apenas o mínimo necessário ao operador.

## 15. Observabilidade, limites e segurança

- Rate limits por IP, conta, contato, sessão e endpoint sensível.
- Paginação com limite máximo; não permitir consultas sem limite.
- Validar schemas e tamanho máximo de payload.
- Uploads fora do endpoint JSON principal e com URLs assinadas temporárias.
- Auditoria para publicação, alteração, exportação, reembolso, troca de participante, check-in e permissões.
- Logs com correlation ID, sem tokens, CPF completo, OTP ou payloads pessoais desnecessários.
- Métricas para checkout, conversão, falha PSP, webhooks, reconciliação, fila, mensagens e check-in.
- Respostas de erro não revelam existência de conta nem dados de terceiros.

## 16. Testes de contrato obrigatórios

- Validar schemas de request/response com testes automatizados.
- Testar autenticação, CSRF, RBAC e escopo de evento.
- Testar repetição de Idempotency-Key com payload igual e diferente.
- Testar duas compras disputando última vaga.
- Testar webhook inválido, duplicado, atrasado e fora de ordem.
- Testar retorno de pagamento sem webhook e consulta server-side.
- Testar cancelamento parcial, reembolso concorrente e falha do PSP.
- Testar substituição de participante e revogação de QR antigo.
- Testar check-in concorrente do mesmo ingresso.
- Testar lista FIFO, janela de uma hora e reentrada no fim.
- Testar não exposição de PII em logs, erros, URLs e relatórios.
- Gerar OpenAPI e verificar compatibilidade frontend/backend no CI.

## 17. Decisões que permanecem abertas

- Convenção final de IDs públicos e referências de reserva.
- Paginação por cursor ou offset por recurso.
- Formato final de autenticação web e proteção CSRF.
- Campos exatos de snapshots de participante e compra.
- Contratos específicos do PSP, WhatsApp e e-mail após seleção.
- Política de rate limit e limites de payload baseada em tráfego esperado.
- Versão OpenAPI e geração de cliente tipado.
- Estratégia de API pública para compartilhamento de ingresso, caso seja habilitada no MVP.

Esses itens não bloqueiam o desenho lógico, mas devem ser fechados antes de publicar a especificação OpenAPI estável.

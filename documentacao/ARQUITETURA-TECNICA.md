# Artear Club — Arquitetura Técnica de Referência

> Atualização de 02/01/2027: propostas de fornecedores abaixo não constituem seleção. A exigência atual é Pix PF sem tarifas e infraestrutura inicialmente gratuita. Consultar a [pesquisa atual](./AVALIACAO-PIX-E-INFRAESTRUTURA-GRATUITA.md) antes de escolher serviços.

> **Documento de arquitetura proposta.** As tecnologias abaixo são recomendações para validação técnica, não contratos com fornecedores nem decisões comerciais definitivas.
>
> Branch de trabalho: `produto/consolidacao-estrategica`  
> Data: 31/12/2026  
> Estado: proposta inicial para orientar protótipo técnico, estimativa e implementação.

## 1. Objetivos arquiteturais

A arquitetura deve:
- Sustentar o fluxo público, checkout, conta do cliente, administração, pagamentos, comunicação e check-in.
- Impedir excesso de capacidade, duplicação de ingressos e confirmação financeira indevida.
- Manter privacidade, segurança, rastreabilidade e recuperação operacional.
- Permitir substituir provedores de pagamento, WhatsApp, e-mail e armazenamento sem reescrever regras de negócio.
- Ser simples de operar para um negócio inicial, sem microserviços prematuros.
- Permitir evolução gradual sem comprometer dados ou histórico.

## 2. Decisão arquitetural recomendada

**Monólito modular com processos de aplicação e trabalhador assíncrono separados, compartilhando módulos de domínio e banco de dados.**

Não iniciar com microserviços. Separar módulos por domínio e impor dependências claras no código. O processo web atende páginas e APIs; o trabalhador executa notificações, lembretes, expiração de cobranças, reconciliação e tarefas agendadas.

### 2.1 Stack candidata

| Camada | Recomendação inicial | Motivo / ressalva |
|---|---|---|
| Linguagem | TypeScript | Tipagem compartilhável entre interface, contratos e servidor. |
| Web | Next.js com React | Páginas públicas, conta e painel em uma aplicação web responsiva. |
| API | Route handlers/server actions somente como adaptadores finos; casos de uso em serviços de aplicação | Evitar regra de negócio dentro de componentes ou rotas. |
| Banco principal | PostgreSQL gerenciado | Transações, integridade relacional, bloqueio concorrente e consultas gerenciais. |
| Acesso a dados | Prisma ORM e migrations versionadas | Produtividade, tipagem e histórico explícito de esquema; validar compatibilidade com consultas transacionais críticas. |
| Tarefas assíncronas | Fila persistida no PostgreSQL, com trabalhador separado (ex.: pg-boss) | Evitar Redis no início; avaliar limites e operação em prova técnica. |
| Arquivos | Armazenamento de objetos compatível com S3 | Mídia separada do banco, URLs assinadas e políticas de acesso. |
| Autenticação | OTP por e-mail/WhatsApp com adaptadores de canal e tokens de uso único armazenados de forma protegida | Escolher serviço/provedor após validar entrega, segurança, custo e suporte a verificação. |
| Pagamentos | Adaptador de provedor Pix (PSP) | Provedor ainda não escolhido; exigir sandbox, webhooks autenticados, consulta, expiração e reembolso. |
| Comunicação | Adaptadores oficiais de WhatsApp Business e e-mail transacional | Templates versionados, consentimentos e histórico de entrega. |
| Hospedagem | Plataforma gerenciada com suporte a Node.js, PostgreSQL, processos web/worker, jobs e backups | Selecionar após prova técnica, análise de custo, região, disponibilidade e portabilidade. |
| Observabilidade | Logs estruturados, métricas, rastreamento de erros e alertas | Ferramentas específicas podem ser escolhidas depois; não registrar segredos ou dados pessoais desnecessários. |

A escolha de Next.js, Prisma e pg-boss deve passar por uma prova técnica curta de transação concorrente, webhook, worker e deploy. Se a execução de worker ou jobs não for confiável no ambiente escolhido, selecionar fila/worker gerenciado ou Redis somente com justificativa operacional.

## 3. Visão de componentes

```mermaid
flowchart TB
    C[Cliente / navegador]
    A[Área administrativa / navegador]
    W[Aplicação web Next.js]
    APP[Casos de uso e módulos de domínio]
    DB[(PostgreSQL)]
    JOB[Worker assíncrono]
    OBJ[(Armazenamento de objetos)]
    PSP[Provedor Pix]
    WA[WhatsApp Business]
    MAIL[E-mail transacional]
    AUTH[Entrega de OTP]
    OBS[Logs, métricas e alertas]

    C --> W
    A --> W
    W --> APP
    APP <--> DB
    APP <--> OBJ
    PSP -->|Webhook autenticado| W
    APP -->|Cria/consulta cobrança| PSP
    APP -->|Outbox / jobs| DB
    DB --> JOB
    JOB --> WA
    JOB --> MAIL
    JOB --> AUTH
    W --> OBS
    JOB --> OBS
```

O banco transacional é a fonte de verdade. Serviços externos não atualizam diretamente o domínio; suas respostas entram por adaptadores, validações, idempotência e casos de uso.

## 4. Módulos e limites

1. **Identidade e acesso:** OTP, sessões, contatos verificados, perfis, papéis e permissões.
2. **Catálogo e conteúdo:** experiências, páginas, blocos, mídia, modelos e biblioteca de conteúdo.
3. **Agenda e locais:** sessões, local, capacidade, preço, horários e instruções.
4. **Checkout e reservas:** carrinho de um evento, limite de ingressos, participantes, retenção temporária de vagas e estados da reserva.
5. **Pagamentos:** cobranças Pix, webhooks, eventos externos, reconciliação, taxas e reembolsos.
6. **Ingressos e presença:** credenciais, QR Codes, substituição de participante, check-in e ocorrências.
7. **Lista de espera:** entradas FIFO, rodadas, notificações e janelas de uma hora.
8. **Comunicações:** preferências, consentimentos, templates, agendamentos, tentativas e entregas.
9. **Administração e relatórios:** eventos, equipe, painel operacional, indicadores e exportações.
10. **Privacidade e auditoria:** solicitações de titulares, retenção, trilha de auditoria e incidentes.

Um módulo não deve acessar tabelas internas de outro diretamente sem contrato definido. Casos de uso coordenam operações entre módulos.

## 5. Dados e persistência

PostgreSQL é a fonte de verdade para dados transacionais. Entidades mínimas:
- usuários, contatos verificados, sessões de autenticação, dispositivos, papéis e permissões;
- experiências, sessões/eventos, locais, blocos de conteúdo, mídia e versões;
- reservas, participantes/ingressos, substituições e check-ins;
- tentativas de pagamento, eventos de webhook, reconciliações, reembolsos e taxas;
- entradas e oportunidades de lista de espera;
- preferências, consentimentos, notificações, templates e tentativas de entrega;
- tarefas/outbox, auditoria, solicitações de privacidade e registros de incidentes.

### 5.1 Regras de modelagem

- Identificadores internos não sequenciais para exposição pública; tokens públicos aleatórios e não previsíveis.
- Valores monetários em inteiro de centavos e moeda explícita (BRL); nunca usar ponto flutuante.
- Instantes armazenados em UTC e apresentados no fuso IANA da sessão, inicialmente `America/Sao_Paulo`.
- CPF armazenado com proteção apropriada, acesso restrito e sem exposição em logs, URLs, QR Codes ou relatórios padrão.
- Restrições únicas para tokens, referências externas de pagamento, eventos de webhook e operações idempotentes.
- Soft delete não deve ser padrão para todos os dados; retenção e anonimização devem seguir finalidade e obrigação aplicável.
- Mídia fica no armazenamento de objetos; o banco guarda metadados, proprietário, autorização, localização e estado.
- Migrações são versionadas e aplicadas em deploy controlado; mudanças destrutivas exigem plano de compatibilidade e reversão.

## 6. Concorrência, capacidade e checkout

- Ao iniciar checkout, executar transação no banco e bloquear a linha da sessão/capacidade (ou usar atualização condicional atômica) antes de reservar temporariamente as vagas.
- Validar capacidade, limite por compra e estado da sessão dentro da mesma transação.
- Criar reserva temporária e prazo de 10 minutos; registrar cobrança Pix e identificador do provedor.
- Não manter transação aberta enquanto aguarda chamada externa. Criar estado intermediário e usar compensação/reconciliação se a chamada ao PSP falhar.
- A expiração é processada pelo worker, mas a vaga só é liberada depois de consultar o PSP. Estado inconclusivo mantém a reserva em reconciliação, sem liberar capacidade cegamente.
- Todas as rotinas de expiração, pagamento, cancelamento e liberação devem ser idempotentes.
- Testar corrida de duas compras pela última vaga e garantir que a capacidade nunca seja excedida.

## 7. Pagamentos, webhooks e reconciliação

- Cada tentativa de cobrança tem identificador interno, referência externa, valor esperado, validade e estado próprio.
- Verificar assinatura/autenticidade do webhook, registrar payload mínimo necessário e identificador do evento antes de processar.
- Aplicar chave única por provedor + evento externo; repetição não pode duplicar efeitos.
- Validar valor, moeda, cobrança, reserva e estado atual antes de confirmar.
- Usar transação para atualizar pagamento/reserva e registrar evento de domínio.
- Persistir mensagem na tabela outbox na mesma transação; worker envia mensagens após commit.
- Consultar o PSP em eventos fora de ordem, atrasados ou ambíguos.
- Pagamento tardio sem capacidade: não emitir ingresso; iniciar reembolso integral e acompanhar até confirmação.
- Pagamento duplicado: emitir uma única compra e reembolsar valores excedentes.
- Falhas de reembolso e divergências entram em fila administrativa com responsável e histórico.

## 8. Comunicação e tarefas assíncronas

- E-mails, WhatsApp, lembretes, lista de espera, expiração e reconciliação não devem depender da sessão do navegador.
- Usar padrão transactional outbox: registrar a intenção de envio junto com a transação de negócio; worker processa depois.
- Guardar chave de idempotência, tentativas, estado, referência do provedor e próximo horário de tentativa.
- Retentativas com backoff e limite; erros permanentes vão para fila de falhas (dead-letter) e painel administrativo.
- Aplicar preferências por categoria/canal imediatamente antes do envio.
- Não enviar marketing sem consentimento válido para o canal.
- Lembretes de 24h e 2h devem ser recalculáveis/canceláveis quando evento ou participante mudar.
- Entrega confirmada, enviada, falha e estado desconhecido devem ser distinguidos.

## 9. Autenticação e autorização

- OTP de uso único com expiração curta, limite de tentativas, rate limit por contato/IP e proteção contra enumeração de contas.
- Armazenar hash do OTP, nunca o código em texto puro; invalidar após uso ou nova emissão.
- Sessões com cookies HttpOnly, Secure e SameSite, rotação e revogação no servidor.
- MFA para administradores, preferencialmente obrigatório.
- Autorização no servidor em cada operação; esconder botão na interface não é controle de acesso.
- RBAC com dois tipos de acesso no lançamento: cliente e proprietária. Apenas proprietárias acessam a área Administrativo e suas ações; não criar visões ou papéis administrativos separados de financeiro e check-in no MVP.
- Toda exportação e ação administrativa sensível gera auditoria.

## 10. Segurança, privacidade e arquivos

- HTTPS obrigatório; criptografia em repouso fornecida pela infraestrutura e gestão de chaves/secrets fora do código.
- Validar entradas no servidor, consultas parametrizadas, proteção CSRF/XSS, rate limiting e cabeçalhos de segurança.
- Separar ambientes e credenciais; produção nunca usa dados reais em desenvolvimento/homologação sem anonimização e autorização.
- Upload validado no servidor por tipo real, tamanho e extensão; gerar nomes aleatórios, otimizar e armazenar fora da raiz pública.
- Usar URLs assinadas de curta duração para mídia privada e ingressos quando aplicável.
- QR Code/link contém token opaco aleatório; guardar hash do token quando possível e permitir revogação/rotação em substituição.
- Backups criptografados, acesso restrito e testes periódicos de restauração.
- Logs não devem conter OTP, tokens de sessão, tokens de ingresso, CPF completo ou payloads financeiros desnecessários.
- Aplicar requisitos de privacidade e retenção descritos na seção 38 do Escopo do Produto.

## 11. Ambientes e entrega

Ambientes mínimos:
- **Desenvolvimento:** dados fictícios, integrações sandbox e execução local.
- **Homologação:** infraestrutura semelhante à produção, PSP sandbox e canais de teste.
- **Produção:** contas e segredos próprios, acesso restrito, backups e monitoramento ativos.

Pipeline recomendado:
1. lint, formatação e verificação de tipos;
2. testes unitários e de integração;
3. análise de dependências e segredos;
4. build reproduzível;
5. migrações compatíveis;
6. deploy em homologação e testes de fumaça;
7. aprovação de release e deploy de produção;
8. verificação pós-deploy e plano de rollback.

Não executar migrações destrutivas automaticamente sem backup e plano de recuperação. Não utilizar dados reais em testes automatizados.

## 12. Observabilidade e continuidade

- Logs estruturados com correlação por reserva, cobrança e evento, sem expor dados pessoais.
- Métricas para taxa de checkout concluído, falha de pagamento, webhook atrasado/rejeitado, fila pendente, falha de comunicação, reembolso pendente e divergência de capacidade.
- Alertas acionáveis para falha de webhook, worker parado, fila acumulada, pagamento inconclusivo e backup falho.
- Painel de saúde de integrações.
- Definir RPO/RTO com as proprietárias conforme impacto e custo antes de contratar produção.
- Documentar restauração de backup, indisponibilidade do PSP, indisponibilidade de mensageria e recuperação de worker.

## 13. Estratégia de testes técnicos

Obrigatórios:
- testes unitários de regras de preço, capacidade, idade, cancelamento, substituição, lista de espera e permissões;
- integração de transações concorrentes e bloqueio da última vaga;
- webhooks assinados, inválidos, repetidos e fora de ordem;
- pagamentos atrasados, duplicados, divergentes e reembolsos com falha;
- outbox, retentativas e falhas permanentes;
- isolamento de dados entre clientes e papéis administrativos;
- tokens de ingresso, revogação e check-in duplicado;
- acessibilidade, responsividade e fluxo completo em celular;
- testes de backup/restauração e smoke tests de deploy.

## 14. Prova técnica antes de fixar a stack

Implementar um spike pequeno, descartável ou reaproveitável, para comprovar:
1. Next.js + TypeScript executando em ambiente de hospedagem candidato.
2. PostgreSQL + Prisma realizando reserva concorrente sem ultrapassar capacidade.
3. Worker persistente executando job agendado e retentativa.
4. Recepção e validação de webhook de sandbox.
5. Outbox transacional enviando notificação de teste sem duplicidade.
6. Upload privado com URL assinada.
7. Deploy, logs, backup e restauração em homologação.

Se algum ponto falhar, revisar a escolha tecnológica antes de construir os módulos completos.

## 15. Decisões ainda pendentes

- Provedor Pix e condições comerciais.
- Provedor oficial de WhatsApp e estratégia de templates.
- Provedor de e-mail transacional.
- Serviço de OTP/autenticação e entrega de códigos.
- Hospedagem, região, banco gerenciado e armazenamento de objetos.
- Custos mensais, limites, suporte, disponibilidade e política de backup.
- RPO/RTO e metas de desempenho.
- Papéis contratuais de privacidade, propriedade do código, dados, contas e responsabilidades operacionais.

Essas escolhas devem ser comparadas em matriz técnica/comercial e aprovadas antes da produção. A arquitetura não presume fornecedor ou contrato em nome das proprietárias.

## 16. Infraestrutura e fornecedores

A avaliação comparativa, preços consultados, ressalvas de contratação e plano de prova técnica estão em [INFRAESTRUTURA-E-FORNECEDORES.md](./INFRAESTRUTURA-E-FORNECEDORES.md).

Direção inicial:
- Render para aplicação web, worker e primeira avaliação de PostgreSQL gerenciado.
- Cloudflare R2 para mídia.
- Asaas como primeiro candidato a prova técnica Pix, condicionado a comprovar QR Code individual de uso único com expiração de 600 segundos; Pagar.me como alternativa com suporte documentado a `expires_in` em segundos.
- Meta WhatsApp Cloud API direta para mensagens transacionais.
- Resend para e-mail transacional.
- Twilio Verify como candidato para OTP por WhatsApp/e-mail, condicionado à cotação e teste com números brasileiros.

Nenhum fornecedor está contratado. A aprovação comercial, titularidade das contas e custos recorrentes pertencem às proprietárias. A stack deve ser revista se a prova técnica ou análise de segurança não atender aos requisitos.

## 17. Modelagem lógica do banco de dados

A modelagem lógica completa, entidades, relacionamentos, estados, invariantes, índices e transações críticas estão em [MODELAGEM-DE-DADOS.md](./MODELAGEM-DE-DADOS.md).

A implementação deve preservar:
- capacidade protegida por transações/locks e holds;
- separação entre comprador, participante e snapshots históricos;
- pagamento, webhook e reembolso idempotentes;
- um ingresso por participante e um check-in aceito por ingresso;
- lista de espera FIFO por rodadas e ofertas sem reserva automática;
- preferências e consentimentos por categoria/canal;
- auditoria append-only e transactional outbox.

## 18. Contratos de API e fluxos técnicos

Os contratos HTTP, endpoints, envelopes de resposta/erro, permissões, webhooks, estados e fluxos ponta a ponta estão em [CONTRATOS-API-E-FLUXOS.md](./CONTRATOS-API-E-FLUXOS.md).

A implementação deve manter:
- API versionada em `/api/v1`, com validação de schemas no servidor.
- Autenticação e autorização em cada operação sensível.
- Idempotência para checkout, pagamentos, cancelamentos e reembolsos.
- Webhooks autenticados, deduplicados e processados de forma assíncrona.
- OpenAPI gerada/validada no CI e contratos tipados entre frontend e backend.
- Nenhuma confirmação financeira ou liberação de capacidade baseada somente em estado informado pelo navegador.

## 19. Plano de implementação

A sequência de fases, dependências, critérios de aceite, gates de produção e Definition of Done estão em [PLANO-DE-IMPLEMENTACAO.md](./PLANO-DE-IMPLEMENTACAO.md). A execução deve começar com auditoria do repositório e prova técnica, não presumindo que a stack ou infraestrutura já estejam implementadas.

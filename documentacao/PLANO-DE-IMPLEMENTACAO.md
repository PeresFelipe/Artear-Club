# Artear Club — Plano de Implementação

> Roadmap técnico proposto. Não representa código já implementado, cronograma contratado ou aprovação de fornecedores.
>
> Branch de referência: produto/consolidacao-estrategica.

## 1. Objetivo

Construir o MVP em fluxos completos, com segurança, testes e critérios de aceite. Regras de negócio ficam no servidor; PostgreSQL é a fonte de verdade. Não desenvolver diretamente em main. Criar branch de implementação após auditoria do repositório e revisão da base.

## 2. Pré-requisitos e bloqueios

Antes de produção:
- Revisar políticas de cancelamento, transferência de titularidade, termos e avisos com assessoria jurídica.
- Definir titularidade e responsáveis pelas contas de domínio, hospedagem, PSP, Meta WhatsApp, e-mail e armazenamento.
- Aprovar orçamento e contratos.
- Provar em sandbox Pix individual de uso único, expiração efetiva de 600 segundos, consulta, webhook autenticado, idempotência e reembolso parcial.
- Definir papéis LGPD, bases legais, retenção, contratos com operadores e plano de incidentes.
- Aprovar backup, RPO/RTO e suporte.
- Obter autorização para marca, imagens, vídeos e conteúdo.

## 3. Fases de implementação

### Fase 0 — Preparação do repositório
**Entregas:** auditar estrutura e branch base; criar branch de implementação; fixar Node/pnpm; configurar TypeScript strict, lint, formatação, testes, scripts, CI com instalação `pnpm install --frozen-lockfile`, `.env.example`, gestão de segredos e proteção de branches.

**Aceite:** instalação e build limpos; CI executa lint, tipos, testes e build; nenhum segredo/dado real no repositório.

### Fase 1 — Fundação e homologação
**Entregas:** Next.js/React/TypeScript; aplicação web e worker separados; PostgreSQL e armazenamento de objetos em homologação; logs estruturados, correlation ID, health checks; ambientes isolados; deploy e rollback.

**Aceite:** web e worker sobem separadamente; conexão segura; logs sem dados sensíveis; backup e restauração demonstrados.

### Fase 2 — Domínio, banco e contratos
**Entregas:** migrations PostgreSQL; constraints, índices e estados; módulos de domínio e casos de uso; OpenAPI; contratos compartilhados; dados fictícios; auditoria append-only e transactional outbox.

**Aceite:** migrations aplicam em banco vazio; constraints e transições inválidas testadas; esquema confere com MODELAGEM-DE-DADOS.md; OpenAPI validada.

### Fase 3 — Identidade e autorização
**Entregas:** OTP por e-mail/WhatsApp via adaptadores; hash, expiração, limites e rate limit; sessões e revogação; perfil e contatos verificados; acesso Cliente e associação administrativa de proprietária ligada à conta autenticada (e-mail verificado pode identificar convite); preferências e consentimentos; solicitações de privacidade.

**Aceite:** OTP não enumerável, expirado/reutilizado recusado; troca de contato só após verificação; permissões testadas no servidor; cliente gerencia sessões.

### Fase 4 — Eventos, conteúdo e administração
**Entregas:** CRUD de eventos/sessões; rascunho, prévia e publicação; editor por blocos; biblioteca e upload seguro; duplicação sem transações; bloqueio de campos após primeira venda; gestão de equipe.

**Aceite:** proprietárias criam e publicam sem intervenção técnica; upload inválido/não autorizado bloqueado; duplicação não copia dados transacionais; campos bloqueados não podem ser alterados via API.

### Fase 5 — Checkout, capacidade e Pix
**Entregas:** checkout autenticado; um ingresso por participante; validação CPF, nascimento e 18+ na data do evento; hold de 10 minutos; adaptador PSP; webhooks autenticados, idempotência e reconciliação.

**Aceite:** concorrência não excede capacidade; browser não confirma pagamento; webhook repetido não duplica efeitos; hold só é liberado após consulta terminal não paga; Pix 600 s e reembolso parcial comprovados no sandbox.

### Fase 6 — Ingressos, cancelamento e check-in
**Entregas:** QR opaco e revogável; área do cliente; substituição de participante; cancelamento individual; reembolso acompanhado até confirmação do PSP; check-in QR e manual; painel do dia.

**Aceite:** QR antigo revogado não valida; ingresso inválido não faz check-in; um único check-in aceito; cancelamento parcial preserva outros tickets; pós-check-in bloqueia auto cancelamento; falha de reembolso gera pendência.

### Fase 7 — Lista de espera
**Entregas:** entrada/saída/reentrada FIFO; rodadas; ofertas de uma hora; ofertas sem hold ou cobrança; checkout limitado a um ingresso por oferta.

**Aceite:** sem inscrição duplicada; posição privada; janela contada do envio registrado; oferta não reserva vaga; reentrada vai ao fim.

### Fase 8 — Comunicação e worker
**Entregas:** WhatsApp oficial e e-mail; templates e status; confirmações, tickets individuais, lembretes 24h/2h e lista de espera; outbox, retries, expiração e reconciliação.

**Aceite:** falha não perde mensagem nem duplica indevidamente; lembretes recalculados após mudanças; marketing separado de transacional; estados de entrega rastreáveis.

### Fase 9 — Relatórios, privacidade e endurecimento
**Entregas:** painel operacional/financeiro; CSV autorizado; alertas; inventário de dados, retenção e eliminação; revisão de segurança, acessibilidade, carga, backup e incidentes.

**Aceite:** indicadores batem com origem; permissões financeiras respeitadas; exportação minimiza PII; restauração testada; vulnerabilidades críticas/altas mitigadas ou formalmente aceitas.

### Fase 10 — Homologação, piloto e lançamento
**Entregas:** jornadas E2E em sandbox; simulação de evento; treinamento; checklist de produção; piloto acordado; suporte, rollback e comunicação.

**Aceite:** compra, pagamento, ingresso, mensagem, cancelamento, reembolso, lista de espera e check-in testados; proprietárias operam tarefas rotineiras; sem falhas críticas abertas; aprovação explícita antes de abrir vendas.

## 4. Dependências

- Fases 0–2 formam a fundação.
- Fase 3 habilita checkout e administração.
- Fase 4 antecede abertura de vendas.
- Fase 5 depende da seleção e prova do PSP.
- Fase 6 depende de pagamento e política jurídica/comercial aprovada.
- Fase 7 depende de capacidade, checkout e worker.
- Fase 8 pode ser desenvolvida com mocks em paralelo, mas produção depende de contas e templates.
- Segurança e privacidade acompanham todas as fases, não apenas a fase 9.
- Fase 10 só começa após integração dos fluxos críticos.

## 5. Testes obrigatórios

- Unitários para preço, idade, cancelamento, substituição, estados e autorização.
- Integração com PostgreSQL real, migrations, locks, constraints e outbox.
- Contrato OpenAPI e webhooks.
- E2E de compra, conta e operação administrativa.
- Carga de checkout e filas.
- Segurança: RBAC, CSRF, XSS, rate limit, upload, sessão e PII.
- Recuperação: backup, restauração e indisponibilidade de PSP/worker/mensageria.

Cenários bloqueadores: duas compras na última vaga; webhook inválido/repetido/atrasado/fora de ordem; pagamento tardio; reembolso concorrente; check-in simultâneo; QR substituído; oferta expirada; operador tentando acessar financeiro; exclusão com registros retidos; worker reiniciado sem duplicar efeitos.

## 6. Riscos e gates

| Risco | Mitigação | Gate |
|---|---|---|
| PSP não atende 600 s ou estorno | Sandbox e comparação | Antes de venda real |
| Capacidade excedida | Locks, constraints e carga | Antes de checkout |
| Webhook perdido/repetido | Idempotência e reconciliação | Antes de pagamento |
| Mensageria indisponível | Outbox e retries | Antes do piloto |
| Custo imprevisível | Limites, métricas e orçamento | Antes de produção |
| Dados excessivos | Inventário, minimização e retenção | Antes de produção |
| Backup não recuperável | Restauração e RPO/RTO | Antes de produção |

## 7. Fora do MVP

Aplicativos nativos; portal de parceiros; carteira interna; check-out/cronômetro; contabilidade completa; editor de código livre; microserviços sem necessidade comprovada; CRM/marketing avançado; múltiplos PSPs ativos simultaneamente.

## 8. Definition of Done global

O MVP só está pronto quando todos os fluxos críticos passam em homologação; lint, tipos, testes e build passam; capacidade e integridade financeira estão comprovadas; backups/restauração funcionam; privacidade, contratos e responsabilidades foram revisados; proprietárias aprovaram operação; suporte, monitoramento e rollback estão disponíveis.

## 9. Próximos passos de engenharia

1. Auditar repositório e branch base.
2. Consolidar documentos em branch de implementação sem alterar main.
3. Executar spike de infraestrutura e PSP em sandbox.
4. Estimar fases com base na equipe e dependências reais.
5. Iniciar Fase 0 com critérios de aceite por PR.


## 10. Primeira entrega: protótipo simbólico de validação

Antes de integrar serviços reais, a primeira entrega executável será o protótipo navegável descrito em [FLUXOGRAMA-FUNCIONAMENTO.md](./FLUXOGRAMA-FUNCIONAMENTO.md) e [GUIA-DE-PROGRAMACAO-IA.md](./GUIA-DE-PROGRAMACAO-IA.md).

- Todos os eventos, pessoas, reservas, pagamentos, ingressos, mensagens e check-ins são fictícios.
- Usar dados sintéticos, estado em memória e adaptadores mock.
- Não chamar PSP, WhatsApp, e-mail, OTP externo ou qualquer serviço de produção.
- Não coletar CPF ou dados pessoais verdadeiros.
- Pix e QR Code são apenas ilustrativos e devem mostrar aviso de não validade.
- Relógios de 10 minutos e uma hora são controláveis para testar cenários.
- O protótipo deve validar UX e regras de negócio antes da persistência e integrações reais.
- A primeira entrega não é uma plataforma pronta para venda ou operação de eventos.

**Gate de saída:** jornadas de cliente e administração demonstráveis; cenários de pagamento, expiração, lista de espera, substituição, cancelamento e check-in testados; interface responsiva e acessível; ausência comprovada de chamadas externas e de dados reais.

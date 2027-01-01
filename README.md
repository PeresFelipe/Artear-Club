# Artear Club

Aplicação web para descoberta e gestão de experiências criativas, com protótipo navegável de cliente e administração.

## Estado do produto

O repositório contém a primeira entrega simbólica do Artear Club. O catálogo é fictício e os fluxos de login, checkout, pagamento, reserva, cancelamento, lista de espera, ingresso, editor e check-in rodam apenas na memória do navegador.

**AMBIENTE DE DEMONSTRAÇÃO — DADOS E OPERAÇÕES FICTÍCIOS. NENHUMA COMPRA, COBRANÇA OU RESERVA REAL É REALIZADA.**

Não existe integração com PSP, Pix, WhatsApp, e-mail, Google, Meta, analytics ou serviços externos. Não são solicitados CPF, telefone, e-mail, endereço ou nome real. O QR ilustrativo não valida entrada.

## Começar

### Requisitos
- Node.js 24 ou superior
- pnpm 12 ou superior

### Desenvolvimento local
\`\`\`bash
corepack enable
pnpm install
pnpm dev
\`\`\`

Acesse http://localhost:3000.

## Jornadas disponíveis

| Rota | O que validar |
|---|---|
| \`/\` | Página inicial e experiências em destaque |
| \`/experiencias\` | Catálogo, filtros e estados de disponibilidade |
| \`/experiencias/[id]\` | Detalhes e próxima ação de cada experiência |
| \`/checkout/[id]\` | Quantidade, limite de cinco, capacidade e idade mínima |
| \`/pagamento/[reservaId]\` | Estados aprovado, pendente, falho, expirado e inconclusivo |
| \`/confirmacao/[reservaId]\` | Confirmação fictícia, tickets e prévias de comunicação |
| \`/lista-de-espera/[id]\` | Fila privada FIFO e oferta de uma hora |
| \`/login\` | Entrada por perfil fictício |
| \`/minha-conta\` | Histórico, ingressos, cancelamento, substituição e preferências |
| \`/admin\` | Painel operacional e financeiro por permissão |
| \`/admin/eventos\` | Criação, duplicação e editor visual por blocos |
| \`/admin/checkin\` | Leitor manual de código fictício e controle de presença |
| \`/admin/relatorios\` | Indicadores sintéticos |
| \`/demonstracao\` | Relógio acelerado, vagas, papéis, pagamentos e reset |

### Acesso demonstrativo

- Código fictício visível na tela de login: **246810**
- Perfis: Cliente, Proprietária, Financeiro e Operação de check-in.
- Não informe credenciais ou dados pessoais reais.

O relógio do laboratório pode ser pausado ou acelerado em 1×, 10× e 60×. O botão de reinício descarta os dados temporários e restaura os cenários iniciais.

## Regras demonstradas

- Cada ingresso corresponde a um participante fictício; limite padrão de cinco por compra.
- A maioridade é avaliada na data do evento.
- A reserva inicia um hold ilustrativo de dez minutos.
- Um pagamento pendente não confirma a reserva. Estado inconclusivo mantém a vaga retida até reconciliação simulada.
- Cada participante recebe um ticket individual. O QR é ilustrativo, não contém PII e não é válido para acesso.
- Cancelamento parcial e reembolso são encenados; autoatendimento fica indisponível após check-in ou dentro da janela de 24 horas.
- Substituição revoga o código anterior e emite outro.
- Lista de espera é privada e FIFO; uma oferta dura uma hora simulada, não reserva vaga e não cobra automaticamente.
- Após a primeira venda fictícia, campos materiais do evento ficam bloqueados; correções textuais continuam permitidas.
- Duplicação copia conteúdo e identidade visual, nunca reservas, pagamentos, participantes, ingressos ou presença.
- Perfil de check-in não acessa dados financeiros.

## Verificações

\`\`\`bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
\`\`\`

## Estrutura

- \`src/app\`: rotas Next.js e estilos globais.
- \`src/components\`: interface pública e telas de demonstração.
- \`src/data\`: catálogo e conteúdo sintético.
- \`src/domain\`: tipos e regras puras de domínio.
- \`src/demo\`: estado em memória, cenários e relógio acelerado.
- \`documentacao\`: escopo, arquitetura, fluxos, guia de programação e evidências.

## Limites conhecidos

- O estado é volátil e reinicia ao atualizar a página ou encerrar a sessão.
- Autenticação é seleção de papel com código público de demonstração; não representa segurança de produção.
- Pagamentos, reembolsos, notificações, QR, presença e relatórios são apenas cenários locais.
- Editor trabalha com blocos e referências fictícias; upload real de mídia não está ativo.
- Endereço demonstrativo não identifica um local verdadeiro.
- Integrações, banco, worker, persistência, logs de produção, webhooks e implantação permanecem fora desta entrega simbólica.

Leia \`documentacao/GUIA-DE-PROGRAMACAO-IA.md\` antes de continuar o desenvolvimento. O status de implementação, validações e pendências está em \`documentacao/VALIDACAO-PROTOTIPO-SIMBOLICO.md\`.

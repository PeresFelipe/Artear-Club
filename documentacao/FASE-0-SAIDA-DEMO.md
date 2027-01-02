# Fase 0 — decisões e gates para sair da demonstração

Este documento consolida o que precisa ser aprovado ou comprovado antes de receber clientes, pagamentos ou reservas reais. Ele organiza as pendências existentes; não escolhe fornecedores nem altera regras do produto por conta própria.

## Atualização da pesquisa — 02/01/2027

Pesquisa na branch `fase-0/pix-mvp`. A [avaliação de Pix e infraestrutura gratuita](./AVALIACAO-PIX-E-INFRAESTRUTURA-GRATUITA.md) contém fontes, limitações e pendências por responsável e momento de decisão. Esta atualização prevalece sobre as propostas históricas de fornecedores abaixo; não houve contratação.

- Recebimento como pessoa física pelo Nubank, exigência de tarifa zero; API PF compatível ainda não comprovada.
- Infraestrutura inicialmente gratuita; Cloudflare somente demo. Produção não escolhida.
- Proprietárias responsáveis por contas e custos. Domínio/e-mail do negócio e número dedicado ainda não definidos.
- Grupo oficial existente; grupos por sessão, participação opcional e liberação do convite seguem pendentes.
- Avisos aprovados: pagamento, ingresso individual, lembretes 24h/2h, cancelamento/reembolso e lista de espera. Suporte por WhatsApp e e-mail; faltam templates/provedores.
- Duas proprietárias: primeira convida a segunda por e-mail verificado; autorização vinculada à conta autenticada.
- Ativação do convidado antes do check-in, com exceção pelas proprietárias mediante registro e validação do ingresso.
- Revisão de privacidade/termos e enquadramento fiscal pendentes; sem prazo de lançamento ou volume estimado.

Essas pendências não impedem especificações e testes locais com dados sintéticos. A integração real depende de fornecedor aprovado e prova técnica; recomendações pagas anteriores não atendem automaticamente à exigência atual de tarifa zero.

## Estado atual

- A aplicação navegável é uma demonstração: estado local, dados sintéticos, sem banco, backend, autenticação real, pagamentos ou comunicações externas.
- O código atual valida interface e parte das regras de domínio; não está pronto para operar eventos reais.
- O escopo funcional contém decisões aprovadas e pendências identificadas. A seção 16 do escopo é a referência de estado; itens pendentes não devem ser inferidos pela implementação.
- Next.js, React e TypeScript formam a base atual. A arquitetura documenta um monólito modular com banco relacional e worker como direção candidata, não como infraestrutura contratada.
- As opções de hospedagem, banco, mídia, PSP, mensagens e OTP são recomendações para avaliação. Nenhuma contratação está registrada.

## Trabalho concluído nesta etapa

- Conferidos os documentos de escopo, arquitetura, fluxograma e guia de programação, além do plano, modelagem e contratos existentes.
- Confirmada a branch `identidade-visual/artear-club`; o trabalho permanece fora de `main`.
- Atualizados escopo, modelagem e contratos para refletir as decisões aprovadas: convidado ativa sua própria conta depois da compra e somente proprietárias acessam o Administrativo.
- Ajustada a demonstração para oferecer somente os acessos Cliente e Administrativo; gestão financeira, relatórios e check-in ficam dentro do acesso das proprietárias.
- Registrada reivindicação autenticada de ingresso como fluxo de domínio a especificar antes de implementar; dados de contato não devem vincular contas automaticamente.
- Nenhum serviço, banco, provedor ou dado real foi conectado.
- O workflow do GitHub Actions exige `pnpm install --frozen-lockfile`, usando o lockfile versionado como fonte para a instalação de CI; a instalação passou localmente com pnpm 12.29.0.

## Bloqueios para implementação de produção

- Definir privacidade por finalidade: necessidade, base legal, retenção e acesso para os dados pessoais solicitados de participantes.
- Escolher o provedor de Pix para prova em sandbox.
- Definir detalhes de comunicação transacional e grupos por sessão.
- Selecionar e validar hospedagem, banco, worker, armazenamento e autenticação antes de criar infraestrutura ou migrations de produção.

## Decisões registradas

As decisões abaixo foram respondidas pelas responsáveis durante o planejamento da Fase 0 em 2 de janeiro de 2027 e registradas também na seção 16 de `ESCOPO-PRODUTO.md`:

- Local configurado por sessão.
- Pix integrado é o único meio de pagamento do MVP.
- Preço uniforme para todos os participantes de uma sessão, podendo variar de uma sessão para outra.
- Compra para terceiros permitida. Cada participante informa nome, CPF, telefone e data de nascimento; deve ter conta própria, mas pode ativá-la depois da compra. A regra de 18 anos completos será validada pela data de nascimento na data da sessão.
- Sem mínimo de participantes para a sessão acontecer.
- Cancelamento pelo cliente com reembolso integral até 24 horas antes; dentro das últimas 24 horas, contato com as responsáveis. Cancelamento pela organização gera reembolso integral. Direitos legais preservados.
- Login com código de uso único disponível por WhatsApp e por e-mail.
- Emissão fiscal integrada fica para fase posterior.
- Duas áreas principais: cliente e Administrativo. Somente as proprietárias têm acesso à área Administrativo, que reúne as funções administrativas existentes.
- A permissão administrativa será vinculada à conta autenticada da proprietária; e-mail verificado poderá identificar convites, sem conceder acesso por si só.

Os dados pessoais definidos para participantes são requisitos de produção, não autorização para coletar dados reais na demonstração. A demonstração continua usando dados sintéticos. Antes de produção, definir e revisar finalidade, base legal, retenção, controles de acesso e medidas de segurança para CPF, telefone e data de nascimento.

## Decisões que ainda precisam ser aprovadas

| Tema | O que precisa ficar decidido | Referência existente | Responsável pela decisão |
|---|---|---|---|
| Provedor | PSP para sandbox e produção, após avaliação de custo, suporte, segurança e requisitos | Escopo, seção 16; infraestrutura | Responsáveis do Artear |
| Grupo | Se cada sessão terá grupo, se a participação será opcional e quando liberar o convite | Escopo, seções 16 e 30 | Responsáveis do Artear |
| Comunicação | Cronograma aprovado acima; faltam templates, contratação e configuração dos canais | Escopo, seções 16 e 30 | Responsáveis do Artear |
| Privacidade | Controladora/operadores, finalidades e bases legais, retenção por categoria, aviso de privacidade e processo para direitos dos titulares | Escopo, seção 38; plano de implementação, seção 2 | Responsáveis do Artear, com assessoria apropriada |
| Titularidade e orçamento | Proprietárias responsáveis; faltam titular formal por conta, fornecedores e limites. Priorizar infraestrutura gratuita e Pix sem tarifa | Infraestrutura, seções 1, 12 e 13 | Responsáveis do Artear |

Itens definidos e pendentes ficam no documento funcional. As decisões jurídicas, fiscais e comerciais devem ser revisadas por quem responde por elas; a implementação não deve preencher essas lacunas por suposição.

## Avaliações técnicas que posso preparar

| Avaliação | Critérios de aceite antes de produção | Opções já registradas |
|---|---|---|
| PSP Pix | Cobrança individual e uso único, validade real de 600 segundos, consulta server-side, webhook autenticável e idempotente, sandbox, reembolso total/parcial e conciliação | Asaas, Pagar.me e Mercado Pago; critérios eliminatórios na avaliação de fornecedores |
| Hospedagem, banco e worker | Web e worker separados; PostgreSQL; conexões seguras; jobs idempotentes; custo previsível; backups e restauração demonstrada | Render é primeira opção de prova; Vercel e Railway permanecem alternativas |
| Mídia | Bucket privado para originais, validação de tipo/tamanho, otimização, autorização de uso e acesso assinado quando necessário | Cloudflare R2 é candidato; não contratado |
| OTP e comunicação | Canais suportados no Brasil, templates, estados de entrega, custos totais, webhooks e processo de suporte | Meta WhatsApp Cloud API, Resend/Postmark e Twilio Verify são candidatos |

Eu posso montar a matriz comparativa atualizada, implementar o spike em sandbox e reportar evidência técnica. Contratos, titulares das contas, aprovação de taxas e ativação de produção ficam com as responsáveis.

## Sequência depois das aprovações

1. Registrar as decisões de produto, privacidade, operação e orçamento.
2. Selecionar os fornecedores para prova técnica e criar contas de teste sob titularidade do negócio.
3. Criar ambientes isolados de desenvolvimento e homologação, com configuração de segredos e sem dados reais em testes.
4. Provar PostgreSQL, worker, reserva concorrente, webhook, consulta e reembolso no sandbox do PSP.
5. Implementar backend modular, migrations, autorização no servidor e trilha de auditoria.
6. Conectar uma jornada de cada vez: publicação, conta, checkout, reserva, pagamento, ingresso, cancelamento, comunicação, lista de espera e check-in.
7. Testar falhas e concorrência em homologação; testar backup e restauração; revisar acessibilidade, privacidade e segurança.
8. Fazer piloto limitado após aprovação explícita, operar suporte e corrigir pendências antes de ampliar.

## Gates de saída

### Gate A — produto aprovado

- Regras de compra, participantes, capacidade, cancelamento, reembolso, comunicação e papéis têm decisão registrada.
- Aviso de privacidade, termos e responsabilidades foram revisados pelas responsáveis e assessorias pertinentes.
- Titularidade de contas e orçamento foram definidos.

### Gate B — prova técnica aprovada

- PSP comprova no sandbox validade de 600 segundos, consulta, webhook, idempotência e reembolso.
- Reserva concorrente da última vaga não ultrapassa capacidade.
- Worker e outbox sobrevivem a reinício sem perder ou duplicar efeitos.
- Backup é restaurado num ambiente isolado com procedimento documentado.

### Gate C — piloto autorizado

- Fluxos críticos passam em homologação com contas de teste.
- Permissões são aplicadas no servidor; dados pessoais são minimizados e protegidos.
- Monitoramento, suporte, reconciliação financeira e rollback estão operáveis.
- As responsáveis aprovam expressamente a abertura do piloto e os limites de operação.

## Primeiro pacote de trabalho

Enquanto as decisões comerciais são respondidas, engenharia pode preparar sem conectar produção:

- revisar a branch-base e manter desenvolvimento numa branch de implementação;
- fechar instalação reproduzível, lint, tipos, testes e build no CI;
- desenhar o esquema PostgreSQL e contratos internos a partir das regras aprovadas;
- preparar `.env.example`, sem segredos, e ambientes isolados;
- criar o spike de persistência/reserva com dados sintéticos;
- elaborar critérios de segurança, privacidade, observabilidade e restauração.

Não migrar a demonstração para um serviço real com regras ainda pendentes. Manter mocks e dados sintéticos até cada integração ter contrato, sandbox e gate aprovados.

## Documentos de referência

- [Escopo do produto](./ESCOPO-PRODUTO.md)
- [Arquitetura técnica](./ARQUITETURA-TECNICA.md)
- [Modelagem de dados](./MODELAGEM-DE-DADOS.md)
- [Contratos de API e fluxos](./CONTRATOS-API-E-FLUXOS.md)
- [Infraestrutura e fornecedores](./INFRAESTRUTURA-E-FORNECEDORES.md)
- [Plano de implementação](./PLANO-DE-IMPLEMENTACAO.md)
- [Validação do protótipo simbólico](./VALIDACAO-PROTOTIPO-SIMBOLICO.md)

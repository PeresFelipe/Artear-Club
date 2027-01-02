# Artear Club — Decisões técnicas do protótipo

> Registro restrito à primeira entrega simbólica. Não substitui decisões comerciais, jurídicas, de infraestrutura ou contratação das proprietárias.

## 1. Estado e persistência

- A primeira entrega executa em cliente e mantém o estado em memória por meio de um provider React.
- Atualizar a página ou encerrar a sessão restaura a demonstração inicial. O laboratório oferece ação explícita para reiniciar.
- Não há banco de dados, API própria, worker, migrations, armazenamento remoto ou persistência de dados de participantes.
- Esta opção favorece a validação visual e funcional sem criar a impressão de que a operação está pronta para receber clientes.

## 2. Dados e privacidade

- Catálogo, datas, participantes, reservas, ingressos, endereços e métricas são sintéticos.
- O checkout não coleta CPF, data de nascimento digitada, telefone, e-mail, endereço ou nome verdadeiro.
- A validação de maioridade usa perfis de teste predefinidos (adulto fictício e menor fictício), calculados em relação à data da sessão.
- A conta demonstra preferências e sessões locais; não cria identidade real.
- Não incluir dados de clientes, credenciais, tokens, segredos ou comprovantes reais no repositório.

## 3. Pagamento e comunicação

- O pagamento apresenta somente uma ilustração identificada como DEMO. Não gera QR Pix, código copia-e-cola nem cobrança.
- Estados aprovado, pendente, falho, expirado e inconclusivo são comandos locais do laboratório.
- A reserva expirada entra em reconciliação e mantém a capacidade retida até resolução fictícia. Falha ou não pagamento terminal libera a vaga.
- Confirmação e instruções aparecem como prévias; nenhum WhatsApp ou e-mail é enviado.
- Nenhum provedor foi selecionado ou contratado. As opções e provas de fornecedor permanecem pendentes conforme os documentos estratégicos.

## 4. Ingressos e lista de espera

- Cada participante recebe um ingresso demonstrativo com código opaco sem dados pessoais.
- A arte de QR não representa código operacional e sempre exibe “DEMO — NÃO VÁLIDO PARA ENTRADA”.
- Cancelar ou substituir invalida a credencial anterior; o check-in é único.
- Fila de espera é FIFO, oculta posição e tamanho para o cliente, não reserva capacidade e oferece prazo de uma hora no relógio simulado.
- Uma nova rodada da fila só começa depois de encerrada a oportunidade da rodada anterior.

## 5. Administração e permissões

- A demonstração apresenta duas áreas de acesso: Cliente e Administrativo. Administrativo representa as proprietárias.
- Gestão de eventos, financeiro, relatórios e check-in ficam disponíveis dentro do mesmo Administrativo; não há perfis de demonstração separados de financeiro ou check-in.
- Essas permissões são somente comportamento fictício de interface. Não substituem autorização no servidor quando existir backend.
- Após a primeira venda fictícia, data, horário, local, preço e capacidade ficam bloqueados. Correções textuais são permitidas.
- Duplicação inicia novo rascunho e copia somente conteúdo/estrutura visual.

## 6. Dependências e escopo

Atualização de 02/01/2027: a exigência de Pix PF integrado e sem tarifas ainda não tem fornecedor comprovado. Nubank é o banco atual. Banrisul documenta Pix Cobrança/API para PF, porém sem comprovação de gratuidade e de todos os critérios. Preservar cobrança de 600 segundos e confirmação pelo provedor; não substituir por comprovantes ou aprovação manual. Recomendações anteriores de PSP pago dependem de decisão comercial. Ver [pesquisa e pendências](./AVALIACAO-PIX-E-INFRAESTRUTURA-GRATUITA.md).

- Reaproveitam-se Next.js, React, TypeScript, Vitest e CSS existentes. Não foi adicionada dependência externa.
- Não foram implementados Asaas, Pagar.me, Mercado Pago, WhatsApp Business, e-mail, Google Agenda, mapas, analytics ou autenticação real.
- Upload seguro, biblioteca de mídia e armazenamento privado de objetos continuam pendentes para fase posterior.
- Regras comerciais e jurídicas que os documentos mantêm como pendentes não foram inventadas neste protótipo.

## 7. Execução na branch

A solicitação explícita desta tarefa autorizou alterações diretamente na branch \`main\`, apesar da orientação geral de desenvolvimento por branch separada em \`AGENTS.md\` e no plano. O escopo simbólico e as restrições de segurança permanecem aplicáveis.

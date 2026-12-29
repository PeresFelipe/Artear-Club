# Plano de descoberta e validação — Artear Club

> **Documento de trabalho conjunto para orientar a descoberta do negócio e dos requisitos da solução.**
>
> Versão: 0.1  
> Data de início: 29/12/2026  
> Status: estrutura inicial; hipóteses e critérios ainda precisam ser confirmados.  
> Decisões comerciais: proprietárias do Artear Club.  
> Descoberta e implementação da solução tecnológica: fornecedor do software.

## 1. Objetivo

Reduzir o risco de desenvolver uma solução que não corresponda à operação real do Artear Club.

O plano separa duas validações diferentes:

1. **Validação do negócio:** as proprietárias verificam oferta, público, preço, operação, aquisição e viabilidade das experiências.
2. **Validação da solução:** fornecedor e proprietárias verificam se os fluxos e funcionalidades propostos resolvem necessidades concretas e se o software atende aos critérios de aceite.

O sucesso comercial das experiências não deve ser confundido com o aceite técnico do software. São dimensões relacionadas, mas distintas.

## 2. Princípios

- Começar por entrevistas e observação do processo atual, não por uma lista fechada de funcionalidades.
- Investigar o fluxo completo: divulgação, interesse, reserva, pagamento, confirmação, preparação, realização e pós-evento.
- Solicitar exemplos reais (mensagens, planilhas, comprovantes, calendários e regras), com dados pessoais ocultados quando possível.
- Distinguir problemas frequentes de situações excepcionais.
- Não presumir que o processo atual precisa ser reproduzido integralmente; identificar o que deve ser simplificado.
- Registrar a origem de cada requisito e quem tem autoridade para aprová-lo.
- Entregar por etapas com critérios de aceite verificáveis.
- Evitar desenvolver assinatura, marketplace, CRM avançado ou automações sem necessidade comprovada.

## 3. Etapa A — Descoberta com as proprietárias

### 3.1 Objetivos

Entender:
- o que o Artear vende hoje e o que pretende oferecer;
- quem compra e como descobre as experiências;
- como cada sessão é planejada e executada;
- como são controladas vagas, reservas e pagamentos;
- quais ferramentas são usadas atualmente;
- quais tarefas são manuais, repetitivas ou propensas a erro;
- quais informações as proprietárias precisam acompanhar para gerir a operação.

### 3.2 Materiais úteis

Solicitar, preferencialmente com informações pessoais removidas:
- exemplos de publicações ou páginas de divulgação;
- planilha ou agenda de experiências;
- modelo de lista de participantes;
- mensagens padrão enviadas antes e depois das experiências;
- regras de reserva, pagamento, cancelamento e reembolso;
- exemplos de controle financeiro por evento;
- fluxo utilizado para confirmar pagamentos;
- registros de retirada/entrega de peças, caso existam;
- ferramentas e contas externas utilizadas.

### 3.3 Roteiro de entrevista

As perguntas serão feitas progressivamente, sem transformar a conversa em um questionário excessivo. O roteiro completo está organizado por tema:

**Negócio e oferta**
- Quais experiências são oferecidas atualmente?
- Quais são recorrentes, sazonais ou sob demanda?
- O que está incluído no preço?
- Como são definidos datas, locais, duração e capacidade?

**Clientes e aquisição**
- Como as pessoas descobrem as experiências?
- Por quais canais chegam dúvidas e pedidos de reserva?
- Quais informações são mais solicitadas antes da compra?
- Como as proprietárias identificam clientes novos e recorrentes?

**Reservas e pagamentos**
- Como uma vaga é solicitada, reservada, paga e confirmada?
- Quando uma vaga é considerada realmente ocupada?
- Como se evita vender mais vagas do que a capacidade?
- Como são tratados pagamentos pendentes, duplicados ou não identificados?

**Operação**
- Quem prepara a experiência e acompanha os participantes?
- Como são controlados materiais, listas e presença?
- Existem peças que precisam de secagem, queima, acabamento, armazenamento ou retirada posterior?
- Quais comunicações precisam ocorrer antes e depois do evento?

**Exceções e políticas**
- O que acontece quando o cliente cancela ou não comparece?
- O que acontece quando o Artear precisa cancelar ou reagendar?
- Como são tratadas transferências de titularidade e reembolsos?
- Há experiências privadas, corporativas ou fechadas para grupos?

**Gestão**
- Quais informações são consultadas diariamente?
- Como são calculados custos, recebimentos e resultado de cada sessão?
- Quais relatórios fazem falta?
- Quais tarefas geram maior retrabalho?

## 4. Etapa B — Mapeamento de processos e priorização

Para cada processo identificado, registrar:

| Campo | Descrição |
|---|---|
| Processo | Ex.: registrar uma reserva |
| Responsável | Quem executa hoje |
| Gatilho | O que inicia o processo |
| Entradas | Dados e informações necessários |
| Etapas atuais | Como é feito hoje |
| Problema | Tempo, erro, perda, dúvida ou risco observado |
| Frequência | Quantas vezes ocorre e em que contexto |
| Impacto | Consequência operacional ou para o cliente |
| Exceções | Casos fora do fluxo padrão |
| Solução desejada | Resultado esperado, sem prescrever tecnologia |
| Evidência | Exemplo real, relato ou observação |
| Prioridade | Crítica, alta, média ou baixa |
| Aceite | Como comprovar que o problema foi resolvido |

A priorização deve considerar impacto, frequência, risco, dependências e custo de implementação. A simples preferência por uma funcionalidade não comprova sua prioridade.

## 5. Etapa C — Validação comercial das experiências

Esta etapa é conduzida pelas proprietárias. O fornecedor pode disponibilizar instrumentação e relatórios, mas não decide preços, calendário ou estratégia comercial.

### 5.1 Hipóteses a validar

- Quais formatos de experiência despertam interesse e geram reservas pagas?
- Qual é a disposição de pagamento para cada formato?
- Qual capacidade permite boa experiência e resultado operacional?
- Quais canais geram inscrições?
- Qual é a taxa de comparecimento?
- Há recompra, indicação ou procura por experiências privadas?
- Quais componentes aumentam o valor percebido e quais aumentam demais o custo?

### 5.2 Dados por sessão

Registrar, quando disponíveis:
- modalidade e formato;
- data, local e duração;
- capacidade ofertada e vagas efetivamente vendidas;
- preço anunciado e valor efetivamente recebido;
- descontos e taxas;
- custos de materiais, espaço, alimentação, bebidas, equipe, logística e terceiros;
- custos de pagamento e divulgação;
- cancelamentos, reembolsos e não comparecimentos;
- origem dos interessados e compradores;
- avaliações e comentários;
- procura por novas datas ou outras experiências.

Não confundir faturamento bruto com margem ou lucro. Impostos, taxas, custos variáveis e custos fixos devem ser considerados conforme o modelo financeiro definido pelas proprietárias.

### 5.3 Experiências-piloto

A pesquisa secundária sugere testar formatos diferentes, mas as experiências concretas devem ser escolhidas pelas proprietárias com base em sua capacidade operacional.

Como estrutura de teste, considerar:
- um formato de entrada, de execução mais simples e fácil de compreender;
- um formato mais completo ou especial, com maior duração ou componentes adicionais.

Não definir preço, margem, capacidade ou quantidade de pilotos sem dados reais de custo, demanda e disponibilidade.

## 6. Etapa D — Validação da solução de software

Para cada fluxo priorizado, estabelecer:
- necessidade atendida;
- perfil e permissões do usuário;
- fluxo principal;
- cenários alternativos e exceções;
- dados utilizados;
- integrações necessárias;
- regra de negócio responsável pela decisão;
- comportamento esperado em caso de falha;
- critério de aceite;
- responsável pela aprovação.

### Critérios mínimos a considerar

- Uma reserva não pode ser confirmada sem atender às regras acordadas.
- A capacidade disponível deve ser consistente mesmo com solicitações simultâneas.
- Estados de pagamento devem refletir eventos confirmados pelo provedor, quando houver integração.
- Notificações não devem ser confundidas com confirmação financeira.
- Operações repetidas e webhooks duplicados não devem criar reservas ou cobranças duplicadas.
- A equipe deve conseguir consultar e corrigir situações excepcionais com rastreabilidade e permissões adequadas.
- Dados pessoais devem ser coletados apenas quando necessários e acessados conforme a função do usuário.

Os critérios definitivos dependem da descoberta e da escolha dos fornecedores externos.

## 7. Indicadores

### 7.1 Indicadores do negócio

A definir com as proprietárias, conforme dados disponíveis:
- visualizações e contatos por experiência;
- conversão de interesse em reserva paga;
- ocupação por sessão;
- receita recebida por sessão;
- custos e margem por sessão;
- cancelamentos e não comparecimento;
- origem dos compradores;
- recompra e indicação;
- satisfação dos participantes.

### 7.2 Indicadores da solução

- taxa de sucesso da jornada de reserva;
- erros de pagamento e conciliação;
- conflitos de capacidade;
- falhas de comunicação;
- tempo para executar tarefas administrativas;
- chamados e incidentes;
- disponibilidade e tempo de resposta, conforme nível de serviço acordado.

Cada indicador deve ter definição, fonte de dados, responsável e periodicidade. Não estabelecer metas arbitrárias antes de conhecer a linha de base.

## 8. Modelo de fornecimento e aceite

Antes de produção, alinhar por escrito:
- entregáveis e itens fora do escopo;
- cronograma e dependências;
- ambiente de homologação;
- quem valida cada fluxo;
- prazo e procedimento de aceite;
- tratamento de mudanças;
- implantação e treinamento;
- hospedagem, domínio e serviços de terceiros;
- manutenção, suporte e correções;
- propriedade intelectual, licença de uso e acesso ao código;
- titularidade, exportação e retenção dos dados;
- preço, recorrência e reajustes, quando aplicáveis;
- encerramento e transição.

Este plano não substitui contrato ou proposta comercial.

## 9. Critérios para avançar de etapa

Não avançar diretamente para funcionalidades complexas apenas porque são comuns em outros sistemas.

Considerar uma necessidade pronta para especificação quando:
- o problema está descrito com exemplo ou evidência;
- o responsável pelo processo foi identificado;
- o resultado esperado está claro;
- as exceções mais relevantes foram levantadas;
- as proprietárias confirmaram a regra de negócio;
- há critério verificável de aceite;
- dependências e custos externos foram identificados.

## 10. Registro de descobertas

| ID | Descoberta | Tipo | Evidência | Responsável por confirmar | Status |
|---|---|---|---|---|---|
| D-001 | O fornecedor desenvolverá e fornecerá a solução de software; não é operador nem sócio por definição | Papel e responsabilidade | Declaração do fornecedor em conversa de descoberta | Fornecedor | Confirmado |
| D-002 | O processo atual de divulgação, reserva e pagamento ainda precisa ser mapeado | Descoberta operacional | Pendente | Proprietárias | Em aberto |
| D-003 | O fluxo atual de gestão de vagas e participantes ainda precisa ser mapeado | Descoberta operacional | Pendente | Proprietárias | Em aberto |
| D-004 | O modelo de fornecimento, propriedade intelectual e suporte ainda precisa ser acordado | Comercial/contratual | Pendente | Ambas as partes | Em aberto |

## 11. Próximas ações

1. Identificar a dor principal que levou as proprietárias a considerar um software.
2. Mapear o processo atual com exemplos reais.
3. Separar problemas operacionais de desejos de funcionalidades.
4. Priorizar os fluxos e definir critérios de aceite.
5. Alinhar modelo de fornecimento, responsabilidades e custos recorrentes.
6. Atualizar o [Escopo do Produto](ESCOPO-PRODUTO.md) com requisitos confirmados.

## 12. Relação com os demais documentos

- [Diretrizes Estratégicas](DIRETRIZES-ESTRATEGICAS-ARTEAR-CLUB.md): contexto do negócio, papéis e limites de responsabilidade.
- [Escopo do Produto](ESCOPO-PRODUTO.md): requisitos funcionais e técnicos acordados.
- [Pesquisa aprofundada de mercado](PESQUISA-PROFUNDADA-MERCADO-ARTEAR-CLUB.md): evidências secundárias e referências externas.

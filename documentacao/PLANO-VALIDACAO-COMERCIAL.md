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


## 13. Primeira descoberta operacional registrada

**Origem:** relato compartilhado pelo fornecedor durante a descoberta inicial. Conteúdo sujeito à confirmação e ao detalhamento com as proprietárias.

### 13.1 Processo atual informado

O Artear utiliza Google Forms para receber inscrições. O processo apresenta estes pontos de atrito:

| Etapa | Situação atual relatada | Problema observado |
|---|---|---|
| Encerramento de inscrições | É necessário desativar o formulário manualmente quando as vagas terminam | Esquecimento pode permitir novas inscrições além da capacidade |
| Pagamento | O cliente envia comprovante manualmente | Exige recebimento e conferência manual |
| Informações do evento | Endereço e orientações são enviados pelo WhatsApp manualmente | Repetição de tarefas e risco de atraso ou esquecimento |
| Criação de evento | É criado um formulário diferente para cada evento | Retrabalho e falta de cadastro centralizado |
| Experiência digital | O fluxo é percebido como pouco moderno, pouco cozy e pouco interativo | A jornada não expressa a identidade desejada para a marca |

### 13.2 Problemas a validar e resultados desejados

| Problema | Resultado desejado | Possível capacidade do software | Prioridade provisória |
|---|---|---|---|
| Inscrições além da capacidade | Encerramento confiável ao atingir o limite | Controle de vagas por sessão e bloqueio de novas reservas | Crítica |
| Conferência manual de comprovantes | Pagamentos identificados e estado da reserva atualizado com segurança | Integração com meio/provedor de pagamento, após escolha e análise | Alta |
| Envio manual de endereço e orientações | Cliente recebe as informações corretas no momento adequado | Mensagens transacionais automatizadas por canal escolhido | Alta |
| Recriação de formulário para cada evento | Criar novos eventos sem repetir cadastro e configuração inteira | Cadastro reutilizável de experiências e sessões | Alta |
| Jornada sem identidade visual própria | Experiência acolhedora, clara e memorável | Interface própria com direção visual cozy e interações úteis | Alta |

As prioridades acima são uma hipótese inicial baseada na gravidade do problema relatado. Devem ser confirmadas com as proprietárias e confrontadas com frequência, impacto, custo e dependências.

### 13.3 Regras e cenários que precisam ser esclarecidos

**Capacidade e vagas**
- O limite é sempre por evento/sessão?
- Uma reserva pode incluir mais de um participante?
- A vaga fica ocupada quando o cliente inicia a reserva, quando envia comprovante ou somente quando o pagamento é confirmado?
- Existe prazo para pagamento? O que acontece quando vence?
- Há lista de espera ou possibilidade de abrir vagas extras?
- Como a equipe trata inscrições excepcionais ou cortesia?

**Pagamento**
- Qual meio é usado hoje (Pix, transferência, cartão ou combinação)?
- O pagamento é feito para uma chave Pix, conta ou link?
- Quem confere o comprovante e como identifica o valor e o pagador?
- O pagamento confirma automaticamente a vaga ou depende de aprovação?
- Como são tratados pagamentos duplicados, incompletos, incorretos ou feitos após o limite de vagas?
- Há necessidade de reembolso e como ele é executado?

**Comunicação**
- Quais dados e orientações são enviados depois da inscrição?
- Em qual momento o endereço é enviado?
- O endereço pode mudar por evento?
- São enviados lembretes antes da experiência?
- O WhatsApp é o canal obrigatório ou o e-mail também deve ser utilizado?
- Como o cliente autoriza e pode deixar de receber mensagens?

**Cadastro de eventos**
- Existem formatos de experiência que se repetem?
- Quais campos são iguais entre eventos e quais mudam?
- O mesmo tipo de experiência pode ter várias datas e locais?
- Preço, capacidade, duração e materiais são configurados por experiência ou por sessão?

**Experiência visual**
- Quais elementos visuais e referências representam o cozy desejado?
- O que precisa ser interativo na prática: descoberta, seleção de data, reserva, pagamento ou toda a jornada?
- A experiência deve priorizar celular?
- Há identidade visual, paleta, tipografia, fotografias e materiais de marca existentes?

### 13.4 Hipóteses de solução a investigar

1. Um catálogo único de experiências pode substituir a criação de formulários isolados.
2. Cada experiência pode ter uma ou mais sessões, cada uma com data, local, preço, capacidade e disponibilidade próprios.
3. O sistema pode bloquear novas reservas quando a capacidade for atingida, com proteção contra solicitações simultâneas.
4. A integração com um provedor de pagamento pode eliminar a dependência de comprovantes enviados pelos clientes, desde que o modelo financeiro e as taxas sejam viáveis.
5. Mensagens transacionais podem enviar confirmação, endereço e orientações automaticamente após os eventos corretos do fluxo.
6. Uma identidade visual consistente pode tornar a jornada mais acolhedora e expressar a proposta do Artear.

Estas hipóteses não autorizam a escolha antecipada de gateway, API de WhatsApp, arquitetura ou fornecedor externo.

### 13.5 Risco prioritário

O risco operacional mais crítico identificado até agora é a venda/inscrição acima da capacidade. A solução deverá tratar a disponibilidade como uma regra de negócio central, protegida no servidor e no banco de dados. Não basta ocultar um botão ou desativar visualmente uma página: o sistema precisa impedir que duas solicitações concorrentes ocupem a última vaga.



## 14. Fluxo de pagamento atual — detalhamento informado

**Origem:** relato do fornecedor durante a descoberta. O fluxo deve ser confirmado com as proprietárias e observado em um evento real.

### 14.1 Sequência atual

1. A chave Pix é apresentada dentro do Google Forms.
2. O cliente efetua o pagamento.
3. O cliente anexa o comprovante no próprio formulário.
4. O cliente envia o formulário após anexar o comprovante.

O cliente, portanto, paga antes de concluir o envio da inscrição. O comprovante é anexado ao formulário como parte da submissão.

### 14.2 O que já sabemos e o que ainda não sabemos

| Aspecto | Informação atual | Situação |
|---|---|---|
| Meio de pagamento | Pix | Informado |
| Apresentação dos dados | Chave Pix no Google Forms | Informado |
| Momento do pagamento | Antes do envio do formulário | Informado |
| Comprovante | Cliente anexa ao formulário | Informado |
| Conferência do pagamento | Não foi descrita | Em aberto |
| Momento em que a vaga é considerada confirmada | Ainda não foi esclarecido | Em aberto |
| Prazo para conferir/confirmar | Não foi descrito | Em aberto |
| Tratamento de comprovante inválido ou pagamento divergente | Não foi descrito | Em aberto |
| Tratamento de pagamento após esgotamento | Não foi descrito | Em aberto |
| Reembolso em caso de falta de vaga ou cancelamento | Não foi descrito | Em aberto |

### 14.3 Riscos e perguntas técnicas

O fluxo atual merece atenção porque o pagamento ocorre antes de o cliente concluir a inscrição. A chave Pix pode continuar disponível mesmo quando a capacidade do evento estiver próxima do limite ou já esgotada.

Ainda não sabemos se isso já gerou pagamentos sem vaga, mas a solução precisa evitar que o cliente seja induzido a pagar sem que exista disponibilidade real.

Um fluxo digital futuro pode avaliar:
1. cliente escolhe experiência e sessão;
2. sistema verifica disponibilidade e inicia uma reserva temporária;
3. sistema apresenta instruções de pagamento associadas àquela reserva;
4. o pagamento é identificado exclusivamente pela integração com o provedor Pix;
5. a reserva é confirmada apenas quando a regra acordada for satisfeita;
6. a reserva temporária expira caso o pagamento não seja concluído dentro do prazo definido.

Esta é uma alternativa de desenho a validar, não uma decisão de implementação. A possibilidade de gerar Pix dinâmico, identificar automaticamente a transação, definir prazo de reserva ou conciliar o recebimento depende do provedor escolhido, das taxas e da aprovação das proprietárias.

### 14.4 Próxima investigação sobre pagamento

Antes de especificar gateway ou automatização, descobrir:
- quem verifica os comprovantes recebidos hoje;
- onde o dinheiro é consultado (aplicativo bancário, extrato, plataforma);
- se a conferência é feita comparando valor, horário, nome e identificador da transação;
- como a pessoa recebe a confirmação de que a vaga está garantida;
- qual é o intervalo médio entre o envio do formulário e a confirmação;
- o que acontece quando o comprovante é inválido, incompleto ou não corresponde ao valor;
- como é resolvida uma inscrição paga quando as vagas acabam durante o processo.



## 15. Pós-pagamento, confirmação e preparação para o evento

**Origem:** relato do fornecedor durante a descoberta inicial. A rotina deve ser confirmada com as proprietárias.

### 15.1 Processo atual informado

1. O cliente paga via Pix e anexa o comprovante ao Google Forms.
2. As proprietárias conferem manualmente o pagamento.
3. As informações complementares e o convite com o local/endereço são enviados pelo WhatsApp apenas perto da data do evento.
4. Até receber essa comunicação, o cliente pode permanecer sem clareza sobre a confirmação e os próximos passos.

### 15.2 Necessidade percebida

Foi sugerido que, após a confirmação do pagamento, o participante receba imediatamente uma comunicação clara contendo:
- confirmação de que o pagamento foi reconhecido;
- confirmação de que a reserva/vaga está garantida;
- identificação da experiência e da sessão;
- data, horário e duração, conforme cadastrados;
- valor pago e dados de referência, quando disponíveis;
- um comprovante ou recibo digital apropriado;
- uma opção de adicionar a experiência à agenda pessoal;
- indicação de quando e por qual canal receberá as orientações restantes.

A confirmação transacional e o comprovante de pagamento são conceitos próximos, mas não necessariamente o mesmo documento. Precisamos confirmar se a necessidade é um comprovante de reserva/pagamento gerado pelo sistema, um recibo comercial emitido pelo Artear ou um documento fiscal. Não presumir emissão de nota fiscal pela plataforma.

### 15.3 Possíveis capacidades do software

| Necessidade | Capacidade a avaliar | Observação |
|---|---|---|
| Saber que a inscrição foi aceita | Página/área da reserva com status claro | Exibir somente como confirmada após a regra de validação aprovada |
| Comprovar a reserva e o pagamento | Confirmação digital ou recibo com identificador da reserva | Definir conteúdo, emissor e natureza do documento |
| Lembrar o compromisso | Ação “Adicionar à agenda” | Pode ser arquivo de calendário (.ics) e/ou integração com serviços de agenda; avaliar fusos, atualizações e cancelamentos |
| Reduzir ansiedade e dúvidas | Comunicação imediata de confirmação e próximos passos | Enviar pelo canal escolhido e autorizado |
| Orientar o participante | Mensagens posteriores programadas | Endereço completo e demais instruções dependem da política definida pelas proprietárias |

### 15.4 Política de informações do evento

Hoje, local/endereço e convite são enviados perto do evento. Precisamos esclarecer:
- O endereço completo é mantido reservado por segurança ou apenas por processo manual?
- Antes da compra, o cliente recebe pelo menos bairro/região ou referência de localização?
- Após pagar, quais informações devem estar disponíveis imediatamente?
- Existe um prazo padrão para receber endereço e orientações finais?
- O endereço pode mudar? Como o participante seria avisado?
- Quais instruções são essenciais para planejar a participação (estacionamento, transporte, acessibilidade, roupa, materiais, alimentação, acompanhante)?
- Existe canal para tirar dúvidas antes do evento?

### 15.5 Agenda e alterações

A opção de adicionar à agenda deve contemplar:
- título da experiência;
- data e horários corretos;
- fuso horário;
- local ou informação provisória de local, se o endereço completo ainda não for divulgado;
- descrição com orientações iniciais e link de referência, se houver;
- atualização/cancelamento quando o evento mudar, conforme as capacidades do serviço de agenda utilizado.

É preciso deixar claro que adicionar à agenda não substitui a confirmação da reserva. A reserva é confirmada pelo status do sistema; a agenda é uma conveniência para o participante.

### 15.6 Critérios iniciais de aceite a validar

- Após a aprovação do pagamento, o cliente recebe uma confirmação identificável da reserva.
- A confirmação informa claramente o estado do pagamento e da vaga, sem declarar sucesso antes da conferência ou confirmação pelo meio de pagamento.
- O participante consegue adicionar o compromisso ao calendário com data e horário corretos.
- A comunicação informa quando as orientações complementares serão enviadas.
- Alterações relevantes de data, horário ou local geram comunicação aos participantes afetados.
- O tipo de comprovante emitido é definido pelas proprietárias e não é apresentado como documento fiscal sem que isso seja verdadeiro.



## 16. Falta de confirmação ao participante após a conferência

**Origem:** confirmação do fornecedor durante a descoberta inicial.

Foi esclarecido que, depois que as proprietárias conferem manualmente o pagamento, o cliente continua sem receber retorno. Ele só recebe o convite e as informações do local perto da data do evento.

### 16.1 Consequência para a experiência

Entre o envio do formulário com comprovante e o convite próximo ao evento, o cliente não tem uma resposta do Artear que confirme que:
- o formulário foi recebido e considerado válido;
- o pagamento foi conferido e aprovado;
- a vaga está garantida.

A equipe pode ter conferido o pagamento internamente, mas essa informação não chega ao participante. Isso cria incerteza e pode gerar dúvidas e contatos adicionais.

### 16.2 Requisito de comunicação a validar

Quando a inscrição for recebida, o sistema deve informar o recebimento do pedido, sem antecipar a aprovação do pagamento.

Quando as proprietárias aprovarem o pagamento (ou quando o provedor confirmar a transação, se houver integração), o sistema deve:
- atualizar o estado da reserva;
- comunicar o resultado ao participante;
- deixar claro se a vaga está efetivamente confirmada;
- apresentar os dados essenciais do evento;
- disponibilizar comprovante/recibo apropriado, conforme decisão comercial e contábil;
- permitir adicionar o compromisso à agenda, conforme a política de divulgação do local;
- indicar quando as instruções complementares serão encaminhadas.

### 16.3 Estados que não devem ser confundidos

| Estado | Significado | Comunicação possível |
|---|---|---|
| Inscrição recebida | O sistema recebeu os dados do participante | “Recebemos sua inscrição; pagamento em conferência” |
| Pagamento pendente de conferência | Ainda não há aprovação interna ou confirmação do provedor | Explicar que a vaga ainda não está confirmada, se essa for a regra escolhida |
| Pagamento aprovado | O recebimento foi identificado e aprovado | Informar a aprovação |
| Reserva confirmada | A regra de capacidade e pagamento foi satisfeita | Confirmar explicitamente a vaga |
| Orientações complementares pendentes | A reserva está confirmada, mas há informações a enviar antes do evento | Informar quando e como serão enviadas |
| Orientações enviadas | O cliente recebeu endereço e instruções | Disponibilizar as informações atualizadas |

A redação final das mensagens e o momento exato da confirmação dependem das regras que as proprietárias definirem.



## 17. Controle administrativo atual — planilha compartilhada

**Origem:** relato do fornecedor durante a descoberta inicial.

As proprietárias utilizam uma planilha compartilhada entre elas para registrar e acompanhar as inscrições. O fluxo conhecido, portanto, utiliza:
- Google Forms para coleta de inscrições e comprovantes;
- planilha compartilhada para registrar/acompanhá-las;
- WhatsApp para comunicação com os participantes.

Ainda não foi informado se os dados do Forms alimentam automaticamente a planilha ou se existe cópia, atualização ou conciliação manual entre esses recursos. Isso precisa ser confirmado.

### 17.1 Problema a investigar

A existência de uma planilha não é, isoladamente, uma falha. O risco está em manter o registro operacional separado das regras de capacidade, do pagamento e da comunicação, exigindo que as responsáveis atualizem ou confiram manualmente informações em diferentes ferramentas.

A solução deve investigar se uma área administrativa própria pode se tornar a fonte operacional única, com informações atualizadas a partir das ações do sistema, reduzindo:
- registros duplicados;
- divergência entre formulários e planilha;
- atualizações manuais de status;
- conferência manual de vagas;
- dificuldade de localizar o histórico de uma inscrição;
- dependência de arquivos compartilhados para tarefas do dia a dia.

### 17.2 Levantamento da planilha existente

Antes de desenhar o painel administrativo, solicitar às proprietárias uma cópia ou capturas da planilha, com dados pessoais anonimizados, e mapear:
- nome de cada aba;
- colunas e significado;
- campos preenchidos automaticamente;
- campos preenchidos manualmente;
- fórmulas, filtros e validações;
- quem atualiza cada informação;
- quais visões e relatórios são consultados;
- quais dados são redundantes ou não utilizados;
- como o registro é associado ao evento e ao comprovante.

A planilha será tratada como evidência do processo real e fonte para descobrir regras, não como especificação que precisa ser copiada integralmente.

### 17.3 Hipótese de capacidade administrativa

Uma área administrativa própria pode centralizar:
- cadastro de experiências e sessões;
- lista de participantes por sessão;
- estado de inscrição, pagamento e reserva;
- capacidade e disponibilidade;
- pesquisa, filtros e exportação dos registros;
- histórico de alterações;
- situação das comunicações.

A necessidade de relatórios financeiros, controle de materiais, presença, check-in e gestão de relacionamento deve ser confirmada separadamente. Não presumir que tudo isso pertence à primeira versão.



## 18. Cadastro duplicado: transcrição manual para a planilha

**Origem:** confirmação do fornecedor durante a descoberta inicial.

Foi esclarecido que as informações das inscrições são alimentadas manualmente na planilha compartilhada. Portanto, além de receber os dados pelo Google Forms, as proprietárias precisam registrar novamente essas informações na planilha.

### 18.1 Problema confirmado

- A mesma informação é inserida em mais de um lugar.
- O controle depende de trabalho manual após o recebimento da inscrição.
- Há risco de divergência, omissão, atraso ou erro de digitação entre o formulário e a planilha.
- A visão de vagas e participantes pode depender de a planilha estar atualizada.
- A equipe precisa manter um processo administrativo separado da entrada de dados do cliente.

### 18.2 Resultado desejado

A inscrição deve ser registrada uma única vez na plataforma. Os dados devem alimentar automaticamente:
- lista de participantes da sessão;
- painel de reservas;
- controle de capacidade e disponibilidade;
- acompanhamento de pagamento e confirmação;
- histórico e pesquisa administrativa;
- relatórios e exportações, quando necessários.

A planilha poderá continuar sendo usada para análises pontuais ou exportações, mas não deverá ser exigida para manter o estado operacional atualizado.

### 18.3 Critérios iniciais de aceite a validar

- Uma inscrição concluída aparece no painel sem redigitação.
- A inscrição fica vinculada à sessão correta.
- Alterações de estado são refletidas em todas as visões administrativas relevantes.
- A mesma inscrição não é criada duas vezes por reenvio, atualização de página ou evento repetido.
- A equipe consegue filtrar e exportar dados sem manter uma planilha paralela como fonte principal.
- O histórico permite identificar alterações administrativas relevantes.



## 19. Evento independente, personalização e marcas parceiras

**Origem:** orientação do fornecedor durante a descoberta.

Foi informado que cada evento possui atividade específica, preço, data e formato próprios. O planejamento também inclui várias parcerias, de modo que alguns eventos precisarão apresentar o logotipo de um parceiro.

As proprietárias desejam autonomia para criar e apresentar cada evento, inserindo logotipos, emojis e outros elementos visuais conforme a necessidade, sem solicitar alterações ao desenvolvedor para cada publicação.

### 19.1 Hipótese de estrutura do evento

Cada evento deve poder ser cadastrado como uma unidade comercial e de comunicação independente, contendo sua própria configuração:
- identificação, título e atividade;
- descrição e conteúdo editorial;
- preço e condições da oferta;
- data, horário e duração;
- capacidade e disponibilidade;
- formato da atividade;
- imagens e elementos de apresentação;
- local e instruções;
- parceiro(s) e logotipos, quando aplicável;
- status de rascunho, publicação, inscrições encerradas ou cancelamento.

A modelagem técnica deverá respeitar esse funcionamento real. Não impor a divisão experiência reutilizável + múltiplas sessões se as proprietárias trabalham com eventos singulares e independentes. Ainda será necessário verificar se existem exceções, como uma mesma experiência repetida em várias datas.

### 19.2 Editor administrativo a investigar

Investigar uma interface de criação de evento que permita às proprietárias:
- criar um novo evento do zero;
- inserir e editar textos, imagens e logotipos;
- selecionar emojis e elementos visuais disponíveis;
- organizar e destacar informações relevantes;
- visualizar uma prévia da página antes de publicar;
- salvar como rascunho e editar posteriormente;
- publicar, pausar inscrições ou encerrar inscrições;
- reutilizar uma composição anterior como ponto de partida, se isso for útil, sem transformar todos os eventos em cópias padronizadas.

A autonomia desejada deve ser validada com exemplos concretos. Pode ser atendida por blocos configuráveis, temas e opções visuais sem exigir edição livre de código. A decisão de interface não está fechada.

### 19.3 Co-branding e parceiros

Para eventos com parceiros, avaliar:
- upload do logotipo e regras de formato, tamanho e proporção;
- posição e hierarquia entre a marca Artear e a marca parceira;
- identificação do papel do parceiro (apoio, espaço anfitrião, realização conjunta ou outro);
- texto de crédito e links, caso necessários;
- autorização de uso da marca e materiais.

Exibir um logotipo não deve conceder automaticamente acesso administrativo ao parceiro. Permissões e responsabilidades precisam ser definidas separadamente.

### 19.4 Critérios iniciais de aceite a validar

- As proprietárias conseguem cadastrar e publicar um evento sem intervenção técnica do fornecedor.
- Cada evento pode ter conteúdo, preço, data, formato e elementos visuais próprios.
- É possível adicionar ou remover logotipo de parceiro em eventos específicos.
- Uma prévia representa a página pública antes da publicação.
- A página continua legível, acessível e responsiva em telas pequenas.
- Alterações no cadastro de um evento não modificam indevidamente outros eventos.
- Rascunho, publicação, pausa e encerramento de inscrições são estados distintos.



## 20. Modelo de parceria com estabelecimentos

**Origem:** esclarecimento do fornecedor durante a descoberta.

O parceiro, no formato descrito até aqui:
1. cede ou disponibiliza o espaço onde a experiência acontece;
2. oferece ou participa de um benefício de consumação vinculado ao ingresso, com valores exemplificados de R$ 10 ou R$ 20;
3. recebe visibilidade de sua marca no site do Artear.

Não foi identificada necessidade atual de o parceiro operar a plataforma, cadastrar eventos ou acessar dados de clientes. Não construir portal de parceiros nem permissões administrativas para terceiros sem uma necessidade futura confirmada.

### 20.1 Presença do parceiro no site

Investigar uma área pública de parceiros, gerenciada pelas proprietárias, que possa apresentar:
- logo e nome;
- breve texto institucional;
- site ou redes sociais;
- tipo de parceria;
- imagens autorizadas;
- eventos relacionados, quando fizer sentido.

Além dessa vitrine, a página do evento poderá destacar o parceiro anfitrião e explicar sua participação. A interface deverá preservar a hierarquia da marca Artear e apresentar a marca parceira com o destaque combinado.

### 20.2 Benefício opcional de consumação

O benefício não está presente em todas as parcerias. Quando houver essa condição em um evento, o participante recebe um crédito para consumir no estabelecimento parceiro no momento do evento, fornecido pelo próprio parceiro. Foram citados valores exemplificativos de R$ 10 ou R$ 20.

O site precisa apenas comunicar que aquele evento inclui o bônus, exibindo seu valor e uma descrição clara. As proprietárias devem conseguir ativar/desativar essa informação por evento e informar o valor e o texto correspondente.

Não desenvolver, neste escopo, carteira de crédito, cupom, voucher, QR Code, validação de resgate, controle de saldo ou conciliação de consumo. O benefício é entregue e administrado pelo parceiro durante o evento, fora da plataforma.


### 20.3 Apresentação do benefício no site

Na página pública do evento, exibir o bônus somente quando estiver habilitado para aquela parceria/evento. A informação deve indicar o valor e explicar que o crédito é fornecido pelo estabelecimento parceiro no momento do evento.

A plataforma não participa da concessão ou do resgate. As condições específicas que o participante precisa conhecer devem ser fornecidas pelas proprietárias e apresentadas no texto do evento.


### 20.4 Critérios iniciais de aceite a validar

- As proprietárias conseguem adicionar, editar, ordenar e ocultar parceiros na vitrine pública.
- A página de um evento consegue identificar o parceiro relacionado.
- As marcas são exibidas conforme autorização e orientação visual.
- O bônus de consumação pode ser ativado apenas nos eventos/parcerias em que existir.
- O valor e a descrição do bônus são exibidos claramente na página pública do evento.
- A comunicação deixa claro que o crédito é oferecido pelo parceiro e entregue no momento do evento.
- A plataforma não promete administrar ou validar o resgate do crédito.


## 21. Redes sociais como vitrine principal e portfólio no site

**Origem:** percepção compartilhada pelo fornecedor durante a descoberta.

A expectativa atual é que as redes sociais sejam o principal canal de exposição e divulgação das experiências. No site, o Artear deseja apresentar fotos e demonstrações de eventos anteriores.

### 21.1 Papel de cada canal — hipótese a validar

| Canal | Papel esperado |
|---|---|
| Redes sociais | Descoberta, divulgação de eventos, relacionamento e atração de público |
| Site institucional | Apresentar o Artear, mostrar experiências anteriores, exibir parceiros e transmitir confiança |
| Página individual do evento | Reunir as informações oficiais, condições, disponibilidade e inscrição/compra em um endereço compartilhável |

O site não deve depender exclusivamente das redes sociais. Também deve oferecer uma jornada completa para quem chega por busca, indicação ou link direto.

### 21.2 Galeria de eventos anteriores

Investigar uma área pública do tipo portfólio/galeria que permita às proprietárias:
- cadastrar um registro de experiência realizada;
- inserir fotos e vídeos de demonstração;
- adicionar título, descrição curta, atividade e data, se desejarem;
- associar o registro ao parceiro relacionado, quando fizer sentido;
- selecionar uma imagem de capa;
- organizar a ordem e os destaques;
- publicar, editar ou ocultar o conteúdo sem intervenção técnica.

A galeria deve ser visual, acolhedora e coerente com a identidade cozy do Artear, funcionando como demonstração do ambiente, das atividades e dos resultados produzidos.

### 21.3 Privacidade e autorização de imagem

Fotos ou vídeos com participantes identificáveis só devem ser publicados quando houver base/autorização adequada. O processo de publicação deve deixar essa responsabilidade clara para as administradoras. Deve ser possível remover ou substituir conteúdo quando necessário.

### 21.4 Critérios iniciais de aceite a validar

- As proprietárias conseguem adicionar, editar, ordenar e ocultar registros do portfólio.
- Um registro pode conter uma ou mais fotos e, quando suportado, vídeos.
- Os registros podem ser associados a eventos e parceiros, sem obrigatoriedade.
- A galeria funciona bem em telas móveis e mantém carregamento eficiente.
- Conteúdos sem autorização adequada não devem ser publicados.
- Páginas individuais de eventos podem ser compartilhadas diretamente nas redes sociais.



### 21.5 Formatos de mídia confirmados

Foi confirmado que a galeria deve contemplar **fotos e vídeos**, não apenas fotografias. O portfólio deve permitir demonstrar visualmente tanto os ambientes e momentos das experiências quanto as atividades e resultados produzidos.

A solução deve investigar:
- upload/seleção de fotos e vídeos pelo painel administrativo;
- imagem de capa ou miniatura para cada vídeo;
- pré-visualização antes da publicação;
- ordenação e destaque de mídias;
- compressão, formatos e limites de tamanho;
- hospedagem de vídeo própria ou serviço externo, conforme custo e desempenho;
- reprodução responsiva, com carregamento sob demanda e sem prejudicar a página;
- texto alternativo e legendas quando aplicável;
- autorização de uso de imagem para participantes identificáveis.

A escolha técnica de armazenamento e reprodução não está fechada. Não se deve assumir que todos os vídeos serão armazenados diretamente no servidor da aplicação.



## 22. Participantes por ingresso e prevenção de reservas falsas

**Origem:** orientação do fornecedor durante a descoberta.

### 22.1 Uma vaga para cada pessoa

A experiência é individual: cada ingresso/vaga corresponde a uma pessoa participante.

Quando o comprador adquirir vagas para outras pessoas, deverá preencher todos os dados obrigatórios de cada participante. Não basta informar apenas a quantidade de ingressos ou cadastrar somente os dados do comprador.

O fluxo deve distinguir:
- **comprador/responsável pela transação:** pessoa que conduz a compra e realiza o pagamento;
- **participante:** pessoa que ocupará cada vaga e comparecerá à experiência.

O comprador pode ser também um dos participantes, mas isso não deve ser presumido em todos os pedidos. Os dados obrigatórios de cada pessoa e os campos exigidos por evento ainda precisam ser definidos pelas proprietárias. Evitar coleta de informações que não sejam necessárias à operação.

### 22.2 Questão de abuso e bloqueio indevido de vagas

Foi levantado o risco de pessoas mal-intencionadas criarem pedidos falsos para ocupar ou bloquear vagas/agenda, impedindo que clientes reais consigam comprar.

Esse risco deve ser tratado desde a definição do fluxo de reserva, e não apenas como uma melhoria futura.

### 22.3 Proteções a avaliar

- Validar os campos obrigatórios e normalizar identificadores de contato.
- Confirmar e-mail ou telefone antes de uma etapa que possa consumir vaga por tempo relevante, conforme o equilíbrio desejado entre segurança e facilidade de compra.
- Aplicar limites configuráveis para tentativas e reservas pendentes por contato e janela de tempo.
- Utilizar proteção contra automação abusiva (por exemplo, mecanismos anti-bot ou desafios adaptativos) quando houver sinais de abuso.
- Criar reserva temporária com prazo de expiração curto e explícito, em vez de bloquear vaga indefinidamente.
- Liberar a capacidade automaticamente quando o prazo terminar, o pagamento não ocorrer ou o pedido for cancelado.
- Não considerar um pedido incompleto ou sem validação como vaga definitivamente ocupada.
- Prevenir duplicidade por reenvio, atualização da página ou repetição de chamadas.
- Registrar eventos relevantes para que as responsáveis possam investigar bloqueios indevidos e liberar reservas quando necessário.
- Monitorar padrões anormais sem bloquear automaticamente clientes legítimos por compartilharem rede, aparelho ou endereço.

Nenhuma técnica ou fornecedor anti-fraude está escolhido. A adoção de verificações deve ser proporcional ao risco, às taxas de abuso observadas, à privacidade e à acessibilidade.

### 22.4 Estados e regra de capacidade a especificar

A definição final deve distinguir:
- pedido iniciado/incompleto;
- dados dos participantes preenchidos;
- reserva temporária aguardando pagamento;
- pagamento aguardando confirmação;
- pagamento confirmado;
- reserva confirmada;
- tentativa expirada/cancelada;
- vaga liberada.

A equipe deve conseguir visualizar por que uma vaga está indisponível e quando uma retenção temporária será liberada. O sistema deverá aplicar o controle de capacidade de forma atômica no backend, para impedir que pedidos concorrentes ocupem mais vagas do que a capacidade configurada.

### 22.5 Critérios iniciais de aceite a validar

- Cada vaga/ingresso está vinculada a um participante identificado com os campos obrigatórios preenchidos.
- É possível que uma pessoa compre para mais de um participante sem omitir os dados exigidos dos demais.
- Comprador e participantes ficam registrados com seus papéis distintos quando necessário.
- Pedidos incompletos ou expirados não mantêm vagas bloqueadas indefinidamente.
- Reservas temporárias expiram e liberam capacidade automaticamente conforme prazo acordado.
- Reenvios e chamadas repetidas não duplicam reservas nem consomem capacidade em dobro.
- Existem limites e proteções contra tentativas abusivas, configurados sem prejudicar clientes legítimos.
- A equipe consegue consultar o histórico e resolver falsos positivos ou bloqueios indevidos.
- O fluxo informa ao cliente o tempo disponível para concluir a etapa de pagamento, quando houver retenção temporária.

### 22.6 Decisões pendentes com as proprietárias

- Quais dados são obrigatórios para cada participante?
- O comprador pode alterar participantes depois da compra? Até quando?
- É permitido transferir uma vaga para outra pessoa?
- Qual tempo máximo uma reserva pode permanecer pendente sem pagamento?
- A confirmação de telefone/e-mail deve ocorrer antes de reter vaga ou antes de confirmar a compra?
- Quais limites de tentativas e reservas pendentes são aceitáveis?
- Como será tratada uma pessoa que abandona várias tentativas de compra legítimas?
- Quem pode liberar manualmente uma retenção e como essa ação será auditada?



## 23. Campos de cadastro por participante e privacidade

**Origem:** proposta do fornecedor durante a descoberta; necessidade de confirmar finalidade e adequação da coleta com as proprietárias.

### 23.1 Campos propostos

| Campo | Obrigatório? | Regra inicial |
|---|---|---|
| Nome completo | Sim | Exigido para cada participante |
| CPF | Sim | Finalidade definida: dificultar inscrições falsas; validar dígitos e avaliar conferência cadastral externa |
| Data de nascimento | Sim | Obrigatória para consulta conjunta CPF + nascimento e para validar idade mínima de 18 anos na data da experiência |
| Telefone | Sim | Exigido para cada participante |
| E-mail | Não | Opcional; não bloquear a compra se estiver vazio |

Cada vaga deve ter seu próprio participante. Uma compra para várias pessoas exige os dados obrigatórios de cada uma. O comprador/responsável pelo pagamento deve ser registrado separadamente quando não for também participante.

### 23.2 Campos que não devem ser obrigatórios por padrão

Não incluir como obrigatórios para todos os eventos:
- endereço residencial;
- RG ou cópia de documento;
- gênero;
- informações médicas ou de saúde;
- contato de emergência.

**Exceção já decidida:** data de nascimento é obrigatória para todos os participantes, pois será utilizada junto ao CPF na validação cadastral destinada a reduzir inscrições falsas e para verificar a idade mínima de 18 anos na data da experiência.

Campos adicionais devem ser configuráveis por evento apenas quando a atividade, segurança ou operação realmente exigirem. Informações de saúde são dados pessoais sensíveis e não devem ser coletadas por conveniência.

### 23.3 Validação cadastral conjunta de CPF e data de nascimento

A finalidade do CPF foi definida pelo fornecedor: **dificultar inscrições falsas**. A data de nascimento também passa a ser obrigatória para todos os participantes, pois será utilizada junto ao CPF na validação cadastral e para verificar a idade mínima de 18 anos na data da experiência.

A opção técnica prioritária a avaliar é a API Consulta CPF v3 do Serpro:
- recebe CPF e data de nascimento (formato DDMMAAAA);
- cruza os dois dados com a base da Receita Federal;
- retorna nome e situação cadastral, entre outros campos documentados;
- retorna 404 quando o CPF não existe ou quando a data de nascimento diverge da base cadastral.

A validação local de dígitos do CPF deve ocorrer antes da consulta externa para evitar chamadas desnecessárias. Se a resposta indicar divergência, a interface deve orientar a pessoa a revisar os dados e permitir correção antes de uma nova tentativa.

**Limite da verificação:** a correspondência de CPF e data de nascimento reduz o uso de dados fictícios ou inconsistentes, mas não comprova que a pessoa no dispositivo é titular do CPF e não impede uso de dados legítimos de terceiros. Para reduzir esse risco, avaliar confirmação do telefone por código, limites de tentativas, proteção anti-bot e monitoramento de pedidos suspeitos.

**Contratação e custo:** a documentação do Serpro informa que a contratação online da API exige certificado digital e-CNPJ. As respostas 200, 206 e 404 são contabilizadas no faturamento. A demonstração pública permite conhecer o comportamento do serviço, mas chamadas ao endpoint de produção são cobradas e não há ambiente separado de homologação com dados reais. É necessário obter preço e condições comerciais antes de decidir pela integração.

**Tratamento de respostas:**
- correspondência válida: registrar a validação e prosseguir conforme a política de situação cadastral aprovada;
- CPF inexistente ou data divergente: permitir correção dos dados e impedir a confirmação enquanto houver inconsistência;
- CPF com situação cadastral diferente de regular: aplicar regra aprovada pelas proprietárias, sem presumir que toda situação diferente de regular equivale a fraude;
- indisponibilidade/erro técnico: não classificar como fraude; orientar nova tentativa ou manter o pedido em estado pendente, conforme regra operacional definida.

A plataforma deve evitar chamadas repetidas sem necessidade, armazenar apenas o resultado/metadados necessários para auditoria e proteger os dados pessoais.

### 23.4 Transparência e proteção

Antes da finalização, o cliente deve ter acesso a um aviso de privacidade claro, explicando quais dados são coletados, para quais finalidades, quem é responsável, com quem podem ser compartilhados e como exercer seus direitos.

Também devem ser definidos:
- base legal adequada para cada finalidade;
- prazo de guarda e descarte;
- acesso administrativo por função;
- mascaramento do CPF nas interfaces e exportações;
- criptografia e proteção de credenciais;
- trilha de auditoria para consultas e alterações relevantes;
- política para incidentes e atendimento a solicitações de titulares.

O fornecedor deverá tratar os dados sob instruções documentadas das proprietárias e com responsabilidades contratuais definidas. As proprietárias são, em princípio, quem decide finalidades e meios essenciais do tratamento; a definição formal dos papéis deve ser confirmada no contrato e na operação efetiva.

### 23.5 Outros controles de formulário

- Exigir aceite/ciência dos termos da reserva e da política de cancelamento antes da compra, com acesso aos textos vigentes.
- Informar o aviso de privacidade no contexto da coleta.
- Não misturar aceite operacional com autorização para marketing.
- Caso o Artear queira usar imagem/voz dos participantes em divulgação, tratar a autorização em campo separado, opcional e claro, sem condicionar a compra à autorização de marketing.
- Manter e-mail opcional, conforme orientação inicial; oferecer confirmação e orientações pelo telefone/canal de contato escolhido e validado.

### 23.6 Pontos para confirmação das proprietárias

1. As proprietárias aprovam a consulta contratada ao Serpro ou preferem outra alternativa de custo/risco compatível?
2. Qual situação cadastral será aceita para inscrição e qual exigirá revisão?
3. Qual será o procedimento quando a API estiver indisponível?
4. O telefone obrigatório deve ser o telefone individual de cada participante ou pode ser o contato do comprador/responsável para participantes adicionais?
5. Em quais situações será necessário coletar informações adicionais de segurança, alimentação ou acessibilidade?
6. Qual canal deve receber confirmações quando o participante não informar e-mail?



## 24. Restrição de idade — participação exclusiva para maiores de 18 anos

**Origem:** orientação da proprietária transmitida pelo fornecedor durante a descoberta.

As experiências do Artear Club são destinadas exclusivamente a pessoas com **18 anos ou mais**. Não será permitida inscrição, participação ou permanência de pessoas menores de 18 anos, inclusive como acompanhantes. A presença de pais ou responsáveis não constitui exceção.

### 24.1 Comportamento esperado do sistema

- Utilizar a data de nascimento obrigatória para validar que cada participante tenha 18 anos ou mais na data da experiência.
- Aplicar a validação individualmente a cada vaga, inclusive quando o comprador inscrever terceiros.
- Impedir a conclusão da inscrição de qualquer pessoa que ainda não tenha 18 anos na data do evento.
- Exibir a restrição de idade na página pública e antes da finalização da compra.
- Não criar cadastro de pais/responsáveis, autorização parental, vínculo de acompanhamento, ingresso de acompanhante ou exceção para menores.

A data de nascimento permanece obrigatória por ser necessária à validação cadastral conjunta com o CPF e à aplicação da idade mínima de 18 anos.



## 25. Política de troca de participante

**Origem:** gratuidade, quantidade ilimitada dentro do prazo e configuração do prazo por evento informados pelo fornecedor.

### 25.1 Prazo definido

O participante de um ingresso pago poderá ser substituído quantas vezes forem necessárias enquanto a janela estiver aberta. O prazo padrão de encerramento será **24 horas antes do horário de início**, mas as proprietárias poderão personalizá-lo para cada evento. O limite será calculado pelo horário exato cadastrado para o evento.

### 25.2 Gratuidade definida para a versão inicial

A troca de participante será ilimitada e gratuita na versão inicial, desde que solicitada antes do prazo configurado para o evento. Não haverá taxa por alteração nem cobrança adicional.

### 25.3 Critérios recomendados para aprovação

1. Permitir trocas ilimitadas por ingresso enquanto a janela estiver aberta. A plataforma deverá manter registro de auditoria de cada alteração, sem impor limite de quantidade nesta versão.
2. Exigir todos os dados obrigatórios do novo participante: nome completo, CPF, data de nascimento e telefone; e-mail opcional.
3. Reexecutar a validação de CPF + data de nascimento do substituto, conforme serviço de validação disponível.
4. Manter o ingresso, o evento, a data, o horário e o valor original; a troca não altera o comprador/pagador.
5. Não permitir duplicidade de participante no mesmo evento, salvo exceção administrativa justificada.
7. Exigir ação do comprador autenticado ou de administradora com permissão, com verificação de segurança adequada.
8. Registrar histórico da alteração: quem solicitou, quando, ingresso afetado e resultado. Restringir acesso aos dados pessoais e evitar manter cópias desnecessárias do CPF anterior.
9. Enviar nova confirmação com os dados atualizados e informar que a confirmação anterior foi substituída.
10. Atualizar lista de participantes, contagem para compra/preparo de materiais e dados usados no check-in.

### 25.4 Prazo configurável por evento

O padrão será 24 horas antes do início, mas as proprietárias poderão definir o prazo limite de troca para cada evento. Para experiências com materiais personalizados, compras antecipadas ou preparação específica, poderão escolher um prazo mais antecipado, como 48 ou 72 horas, ou outro intervalo adequado.

A configuração deve:
- ser editável pelas proprietárias no cadastro do evento;
- ser calculada com base na data, hora e fuso do evento;
- ser exibida antes da compra e nos detalhes da reserva;
- ficar registrada como política aplicada ao ingresso no momento da compra;
- não ser reduzida retroativamente para compras já realizadas por uma simples alteração de configuração; mudanças posteriores devem valer para novas compras, salvo comunicação e concordância explícitas com participantes afetados.

### 25.5 Exceções após o prazo

Após o limite configurado para o ingresso, a troca pelo cliente fica bloqueada. Uma administradora poderá avaliar uma exceção manual quando houver viabilidade operacional, registrando justificativa e responsável. A exceção não é garantida e não deve contrariar requisitos de segurança, materiais, lotação ou política do parceiro.

### 25.6 O que a troca não altera

A troca de participante não muda:
- o evento, data ou horário;
- a quantidade de ingressos;
- o comprador ou pagador;
- o valor já pago;
- a condição comercial ou o benefício associado ao ingresso.

Alterações de evento/data, cancelamento e reembolso devem ter regras separadas.

### 25.7 Critérios de aceite a validar

- O sistema calcula o limite de troca pelo horário exato do evento e pela política registrada para o ingresso.
- As proprietárias podem configurar o prazo por evento, com padrão de 24 horas.
- A política comunicada ao comprador não é reduzida retroativamente por alterações posteriores.
- O cliente consegue realizar trocas ilimitadas enquanto a janela estiver aberta.
- A troca é bloqueada após o limite configurado.
- O novo participante passa por todos os campos e validações obrigatórias.
- A regra de idade mínima de 18 anos é aplicada novamente ao participante substituto.
- A vaga e o pagamento original permanecem associados ao ingresso.
- A contagem operacional e os dados necessários ao preparo de materiais são atualizados.
- O comprador recebe confirmação atualizada.
- A ação fica registrada em histórico administrativo restrito.



### 25.8 Preparação técnica para possível política futura de cobrança

Embora a troca seja ilimitada e gratuita na versão inicial, a implementação não deve depender de uma regra fixa de gratuidade ou quantidade ilimitada espalhada pelo código.

A modelagem deve permitir, futuramente e mediante decisão comercial:
- políticas com quantidade de trocas gratuitas incluídas;
- limite total de trocas por ingresso;
- taxa para alterações adicionais;
- preço definido por evento ou categoria de ingresso;
- prazo limite variável por evento;
- isenções e exceções administrativas.

Na primeira entrega, a política aplicada será de trocas ilimitadas e custo zero dentro do prazo configurado. Não desenvolver checkout adicional, cobrança, estorno ou integração financeira para troca neste momento. A preparação técnica deve se limitar a uma política configurável e extensível, sem antecipar complexidade desnecessária.

Qualquer futura cobrança deverá ser comunicada antes da compra e antes da confirmação da alteração, com preço, condições e aceite explícitos.

## 26. Cancelamento de evento pela organização e reembolso integral

**Status:** decisão de produto registrada pelo fornecedor da solução; validar formalmente com as proprietárias e com o provedor de pagamento antes da publicação dos termos.

### 26.1 Decisão registrada

Quando o Artear Club cancelar um evento, os clientes com reservas pagas receberão **reembolso integral do valor efetivamente pago**.

Para esse cenário, haverá somente reembolso. Não oferecer crédito para eventos futuros, saldo no cadastro, carteira digital, cupom de compensação ou remarcação usando o valor da compra cancelada. O cliente não será obrigado a aceitar outra experiência em substituição ao dinheiro pago.

A política de desistência iniciada pelo cliente está consolidada na seção 28 deste plano e ainda depende de confirmação das proprietárias e validação jurídica.

### 26.2 Fluxo e comportamento esperado

1. A administradora registra o cancelamento, motivo e data.
2. O sistema identifica todas as reservas afetadas e seus estados de pagamento.
3. Os participantes são avisados individualmente sobre o cancelamento e o procedimento de devolução.
4. Cada pagamento confirmado gera um registro de reembolso integral vinculado à transação original.
5. O sistema acompanha o processamento, a conclusão ou eventual falha do reembolso por meio das informações disponíveis no provedor.
6. O cliente recebe atualizações claras sobre o andamento e a conclusão da devolução.

Reservas ainda não pagas são canceladas sem gerar reembolso. O fluxo deve evitar que o cliente tenha de iniciar uma solicitação adicional apenas para receber o valor de volta após o cancelamento promovido pela organização.

### 26.3 Validações e critérios de aceite

- Confirmar com as proprietárias a regra de reembolso integral em cancelamento iniciado pelo Artear.
- Definir o provedor, os meios suportados, os prazos e o procedimento para eventuais falhas.
- Validar que todo reembolso está ligado à reserva e ao pagamento originais.
- Impedir reembolsos duplicados e permitir conciliação com o provedor.
- Garantir que nenhum saldo, crédito futuro, carteira ou cupom seja criado por esse fluxo.
- Comunicar individualmente os clientes e registrar o histórico da operação.
- Definir responsáveis financeiros e operacionais; o fornecedor do software não deve ser presumido como responsável por financiar ou aprovar reembolsos.
- Revisar os termos de compra e a política com orientação jurídica/contábil pertinente.

A política de desistência iniciada pelo cliente está registrada na seção 28 e aguarda confirmação das proprietárias e validação jurídica.

## 27. Edição do evento e proteção das condições já compradas

**Status:** recomendação de produto registrada a partir da preocupação levantada pelo fornecedor; validar com as proprietárias.

### 27.1 Antes e depois da primeira venda

- Antes da primeira venda confirmada, pessoas autorizadas podem editar livremente o evento.
- Após a primeira venda confirmada, somente correções textuais são permitidas, sem alterar o conteúdo material da oferta.
- Data, horário, preço, capacidade, local, duração, formato, imagens, logotipos e demais campos não textuais ficam bloqueados.
- Correções devem ser auditadas, com responsável, data/hora e comparação do texto anterior/novo.

### 27.2 Publicação e duplicação

- Evento criado pelas pessoas autorizadas é publicado imediatamente, sem aprovação adicional.
- Duplicar evento cria novo rascunho independente; copiar conteúdo e identidade visual não copia reservas, pagamentos, participantes, QR Codes, check-ins ou lista de espera.
- A nova edição deve ser revisada antes da publicação.

### 27.3 Esgotamento e lista de espera

- Evento esgotado permanece visível com indicação clara de indisponibilidade.
- Cliente pode entrar na lista de espera.
- Quando uma vaga reabrir, os inscritos recebem aviso por WhatsApp e e-mail disponíveis.
- Aviso não cria reserva nem cobrança automática; a vaga será adquirida pelo fluxo normal.
- Impedir cadastros duplicados e permitir saída da lista.
- Ordem de prioridade e prazo para aproveitar a vaga ainda precisam ser definidos.

### 27.4 Exceções

Qualquer necessidade de alterar data, horário ou outro campo bloqueado após a primeira venda deve ser tratada como exceção operacional, com análise das responsáveis, comunicação aos participantes e tratamento das reservas afetadas. Não executar como edição comum.

## 28. Cancelamentos, reembolsos, check-in e não comparecimento

**Status:** decisões propostas pelo fornecedor com base nas respostas da descoberta; confirmar com as proprietárias e validar juridicamente antes do lançamento.

### 28.1 Cancelamento até 24 horas antes

- O cliente poderá cancelar pela área da reserva até **24 horas antes do horário exato de início**.
- O cancelamento poderá ser total ou parcial, selecionando um ou mais participantes/ingressos.
- Ao confirmar, o sistema cancela as vagas selecionadas, solicita automaticamente o reembolso integral do valor pago correspondente e libera as vagas para nova compra.
- Em cancelamento parcial, os ingressos não selecionados continuam ativos.
- O valor pago alocado a cada ingresso deve ser preservado desde a compra para calcular o reembolso sem recalcular valores posteriores.
- A alteração da reserva e a liberação da capacidade devem ser transacionais e idempotentes, sem liberar a mesma vaga duas vezes.

### 28.2 Processamento do reembolso

- Solicitar automaticamente o reembolso ao provedor assim que o cancelamento for confirmado.
- Acompanhar separadamente os estados: solicitado, em processamento, concluído e com falha.
- Não prometer crédito instantâneo: prazo efetivo depende do provedor e do meio de pagamento.
- Se o provedor falhar, manter a reserva cancelada e a vaga liberada; gerar alerta no painel para conciliação e nova tentativa controlada.
- Usar idempotência para impedir reembolsos duplicados e registrar valor, ingressos afetados, referência externa e histórico.

### 28.3 Últimas 24 horas e após check-in

- Nas últimas 24 horas, desabilitar o cancelamento comercial automático e manter canal direto na reserva para registrar o pedido e falar com as responsáveis.
- Após check-in, manter a mesma regra: sem cancelamento automático, com canal direto e acessível às responsáveis.
- Não rejeitar automaticamente solicitações por prazo ou por existência de check-in.
- A janela comercial de 24 horas não reduz direitos legais de arrependimento. Validar o CDC, art. 49, e, quando aplicável, o Decreto nº 13.108/2026, art. 16, antes de publicar os termos.

### 28.4 Não comparecimento (*no-show*)

- Participante sem check-in até o encerramento da sessão poderá ser registrado como não comparecimento.
- Não gerar reembolso automático por não comparecimento.
- Permitir análise de exceções pelas responsáveis e preservar direitos legais aplicáveis.
- Permitir correção administrativa auditada se o check-in não tiver sido registrado por falha operacional.

### 28.5 Materiais e saída antecipada

- Tratar o preço como pacote único, incluindo os materiais descritos na oferta.
- Não cobrar materiais separadamente nem calcular reembolso proporcional automático por saída antecipada voluntária.
- Encaminhar às responsáveis casos de falha, interrupção ou divergência entre a experiência entregue e a oferta.

### 28.6 Check-in manual e por QR Code

O painel administrativo deve oferecer as duas opções, usando a mesma validação e o mesmo registro:

- Manual pela lista: selecionar sessão, localizar participante e confirmar entrada.
- QR Code: escanear o código individual pela câmera do dispositivo autenticado.

Regras:
- QR Code individual por ingresso/participante.
- Código contém token aleatório, sem CPF, nome ou telefone; banco guarda somente hash.
- Validar token, sessão, reserva e estado do check-in no servidor.
- Impedir duplicidade e rejeitar código inválido, de outra sessão ou já utilizado.
- Manter a lista manual como contingência.
- Registrar método, data/hora e responsável.

### 28.7 Critérios de aceite

- Cancelamento total e parcial disponível até 24 horas antes do início.
- Cancelamento confirmado dispara automaticamente reembolso integral do valor atribuído aos ingressos cancelados.
- Ingressos restantes continuam ativos em cancelamento parcial.
- Vagas canceladas são liberadas uma única vez e ficam disponíveis para nova compra.
- Reembolso tem estados próprios e falhas geram alerta administrativo, sem reativar a vaga ou duplicar a operação.
- Nas últimas 24 horas e após check-in, o canal direto continua acessível.
- O canal legal de arrependimento aplicável permanece claro e acessível, sem ser limitado pelo prazo comercial.
- Não comparecimento não gera reembolso automático.
- Check-in manual e QR Code atualizam o mesmo registro e impedem duplicidade.
- Os termos e fluxos foram revisados juridicamente e aprovados pelas proprietárias antes da publicação.

### 28.8 Pendências para fechamento

- Confirmar com as proprietárias a política comercial registrada.
- Definir como será alocado o valor pago a cada ingresso em compras parciais, inclusive diante de descontos futuros.
- Escolher o provedor e confirmar suporte a reembolso total/parcial, estados, prazos e conciliação.
- Definir responsáveis e canal de atendimento para solicitações nas últimas 24 horas e após check-in.
- Validar juridicamente CDC art. 49, Decreto nº 13.108/2026 art. 16 e a política de não comparecimento.
- Revisar cancelamento, adiamento ou alteração relevante pela organização: para eventos abrangidos pelo Decreto nº 13.108/2026, arts. 20 a 22, há opções legalmente previstas ao consumidor; a política anterior de somente reembolso necessita de revisão.

Referências:
- [Código de Defesa do Consumidor — art. 49](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm).
- [Decreto nº 13.108/2026 — arts. 1º, 16 e 20 a 22](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13108.htm).

## 29. Pagamento Pix integrado — decisões registradas

**Origem:** respostas do fornecedor durante a descoberta. Condições, taxas e contratação do provedor ainda precisam ser validadas pelas proprietárias.

### 29.1 Decisões

- **Meio único no MVP:** o Artear Club aceitará somente Pix, por provedor integrado. Cartão e outros meios ficam fora da primeira versão.
- **Retenção de vaga:** 10 minutos a partir da geração da cobrança Pix e apresentação ao cliente.
- **Comprovante manual:** não aceitar upload de imagem/PDF nem criar aprovação manual.
- **Confirmação:** reserva somente é confirmada por retorno autenticado do provedor, via webhook validado e/ou consulta de status.
- Cartão, dinheiro presencial, transferência avulsa e chave Pix estática não fazem parte do MVP.

### 29.2 Fluxo esperado

1. Cliente seleciona a experiência e informa os participantes.
2. Sistema valida capacidade e cria retenção temporária de 10 minutos.
3. Sistema gera cobrança Pix vinculada à reserva e exibe QR Code, código copia-e-cola e contador.
4. Provedor confirma o pagamento por webhook; a plataforma valida origem, assinatura, idempotência e valor.
5. Sistema confirma a reserva e envia a comunicação transacional.
6. Se não houver pagamento, ao final dos 10 minutos a plataforma consulta o provedor e expira/libera a vaga quando o estado de não pagamento estiver confirmado.
7. Se o pagamento tiver sido feito dentro do prazo e o webhook chegar atrasado, a consulta ao provedor evita expiração incorreta.
8. Se o pagamento chegar depois da expiração e a vaga já tiver sido disponibilizada, registrar ocorrência de pagamento tardio, sem exceder a capacidade, e encaminhar para conciliação/solução financeira.

### 29.3 Critérios técnicos e de segurança

- Cobranças Pix individuais, com identificador único associado à reserva.
- Prazo de expiração do provedor compatível com os 10 minutos definidos.
- Webhooks autenticados, idempotentes e tolerantes a duplicidade/ordem incorreta.
- Consulta de status no servidor antes da liberação de vagas no vencimento.
- Nenhuma confirmação baseada em captura de tela, comprovante anexado ou retorno visual do navegador.
- Falha/indisponibilidade do provedor gera estado de conciliação e alerta; não marcar como pago por suposição.
- Não permitir que eventos repetidos confirmem, expirem ou liberem a mesma reserva mais de uma vez.

### 29.4 Seleção do provedor

Comparar opções que ofereçam Pix dinâmico, QR Code, código copia-e-cola, cobrança com expiração de 10 minutos, webhooks assinados, consulta de status, reembolso integral/parcial e conciliação. Avaliar taxas, prazo de recebimento, sandbox, documentação e suporte.

O provedor não está escolhido. A contratação/conta financeira será das proprietárias; o fornecedor do software implementará o serviço aprovado.


## 30. Confirmação, ingresso, endereço e lembretes

**Status:** decisões informadas pelo fornecedor durante a descoberta; confirmar integração/custos e credenciais com as proprietárias.

### 30.1 Decisões

- Confirmação de pagamento/reserva por **WhatsApp e e-mail**.
- O comprador recebe a confirmação e todos os ingressos/QR Codes vinculados à compra.
- Cada participante recebe seu QR Code individual por WhatsApp e por e-mail quando tiver informado e-mail. O e-mail continua opcional; a ausência dele não bloqueia o ingresso.
- Endereço completo e instruções são liberados imediatamente após pagamento confirmado.
- Lembretes automáticos em dois momentos: **24 horas e 2 horas antes** do início, por WhatsApp e e-mail.

### 30.2 Regras de envio

- Enviar apenas depois de o pagamento ser confirmado pelo provedor.
- Destinar a confirmação de compra ao comprador e o ingresso individual ao participante correspondente.
- Enviar lembretes a participantes ativos e ao comprador, sem duplicar mensagens quando forem a mesma pessoa/destino.
- Em troca de participante, atualizar o destinatário do ingresso e dos lembretes futuros.
- Em cancelamento/reembolso, cancelar mensagens futuras daquele ingresso.
- Registrar estado de envio/entrega e tentativas separadamente para WhatsApp e e-mail.
- Não incluir dados pessoais no QR Code. Tratá-lo como credencial de acesso privada.

### 30.3 Conteúdo mínimo

Confirmação: status da reserva, experiência, data/horário, valor e ingressos correspondentes. Incluir o endereço completo e as instruções de chegada após o pagamento confirmado.

Lembretes: experiência, data, horário, endereço, mapa e instruções essenciais. O texto deve ser claro e não promocional.

### 30.4 Dependências e critérios de aceite

- Proprietárias disponibilizam número/conta WhatsApp Business oficial, acesso ao provedor autorizado e aprovam templates.
- Domínio de e-mail autenticado com SPF, DKIM e DMARC.
- Cada comprador recebe o conjunto de ingressos; cada participante recebe somente o próprio QR Code.
- Participante sem e-mail recebe seu ingresso por WhatsApp, sem bloqueio.
- Endereço completo fica disponível imediatamente após confirmação do Pix.
- Os dois lembretes são enviados nos horários definidos, usando fuso da sessão.
- Mensagens não são enviadas para participantes cancelados ou sessões canceladas.
- A equipe consegue consultar histórico e falhas de envio por canal.


## 31. Publicação, duplicação, lista de espera e edição após venda

### 31.1 Decisões registradas

- Publicar imediatamente eventos criados pelas pessoas autorizadas.
- Permitir duplicar eventos anteriores como novos rascunhos independentes.
- Manter eventos esgotados visíveis e oferecer lista de espera.
- Avisar clientes da lista quando uma vaga reabrir, por WhatsApp e e-mail disponíveis.
- Permitir identidade visual e conteúdo próprios em cada evento.
- Depois da primeira venda confirmada, permitir somente correções textuais; data, horário e demais campos não textuais ficam bloqueados.

### 31.2 Critérios de aceite

- Evento criado por pessoa autorizada aparece publicamente sem etapa adicional de aprovação.
- Duplicação não transfere nenhum dado de cliente, compra ou participação.
- Evento sem vagas mostra claramente “Esgotado” e opção de lista de espera.
- Abertura de vaga dispara aviso aos inscritos elegíveis, sem criar reserva ou cobrança automática.
- Cliente consegue entrar e sair da lista de espera; duplicidade é impedida.
- Cada evento mantém sua própria descrição, imagens, logotipos e identidade visual.
- Após a primeira venda, edição de data, horário, preço, capacidade, local, duração, formato, imagens e logotipos é bloqueada.
- Correções textuais ficam registradas e não alteram materialmente a oferta aceita.
- Exceções que exijam mudança não textual são tratadas fora da edição comum e comunicadas aos afetados.

### 31.3 Regras definidas para a lista de espera

- A lista é gratuita e não implica compromisso de compra.
- A lista e a posição são privadas; o cliente não visualiza sua posição nem o tamanho da fila.
- A prioridade segue a ordem cronológica de inscrição.
- Quando reabrirem várias vagas, notificar simultaneamente pessoas suficientes para preencher a quantidade disponível, respeitando a ordem de entrada.
- Cada pessoa notificada tem 1 hora para concluir a compra pelo checkout normal. O aviso não reserva a vaga e não gera cobrança.
- - Cada notificação concede direito de compra de apenas 1 ingresso; a lista não coleta quantidade desejada e não permite compra de múltiplos ingressos pela oportunidade liberada.
- O prazo de 1 hora começa no registro do envio da notificação pelo sistema/provedor; não depende de confirmação de entrega, abertura ou leitura pelo cliente.
- Sem compra concluída dentro de 1 hora, notificar automaticamente a próxima pessoa elegível, respeitando a ordem e as vagas ainda abertas.
- Quem não comprar dentro do prazo perde somente aquela oportunidade e permanece na lista. Só poderá receber uma nova oportunidade depois que todas as pessoas elegíveis que ainda não tiveram sua vez naquela rodada forem notificadas; depois disso, a fila poderá iniciar nova rodada, preservando a ordem de prioridade.
- Repetir o processo até preencher as vagas ou não haver mais pessoas elegíveis.
- Registrar internamente entrada, prioridade, notificações, prazo e resultado. Permitir saída da lista e impedir duplicidade por cliente/evento.
- Quem sair voluntariamente da lista poderá se inscrever novamente, mas a nova inscrição será registrada no final da fila, com novo horário de entrada e sem recuperar a prioridade anterior.

### 31.4 Validações operacionais restantes

- Validar com as proprietárias os textos das notificações e os procedimentos para falha de entrega, indisponibilidade do checkout e abertura de novas vagas durante uma rodada.
- Confirmar que os canais disponíveis (WhatsApp/e-mail) estão aptos a cumprir o prazo de 1 hora e que a mensagem informa claramente o horário limite.


## 32. Cadastro, autenticação e histórico do cliente — decisões

### 32.1 Decisões registradas

- Permitir navegação pública sem cadastro.
- Exigir autenticação ao iniciar uma compra ou entrar na lista de espera.
- Oferecer login sem senha por código de uso único, com escolha entre WhatsApp no telefone ou e-mail.
- Salvar os dados cadastrais do comprador e permitir que ele os atualize.
- Não salvar participantes em uma agenda reutilizável; cada compra deve coletar e validar os dados dos participantes novamente.
- Exibir na área do cliente próximos eventos, ingressos/QR Codes, compras anteriores, cancelamentos, reembolsos e status dos pagamentos.

### 32.2 Critérios de aceite

- Visitante consegue explorar eventos sem criar conta.
- Checkout e entrada na lista de espera solicitam autenticação antes de concluir a ação.
- Código de acesso é de uso único, expira e possui proteção contra tentativas e reenvios abusivos.
- Cliente consegue autenticar por WhatsApp ou e-mail, conforme canal escolhido e disponível.
- Dados do comprador permanecem salvos e podem ser atualizados pelo próprio cliente.
- Dados de participantes não são oferecidos como contatos salvos para compras futuras.
- Histórico apresenta corretamente reservas futuras, ingressos, compras anteriores, cancelamentos, reembolsos e estados de pagamento.
- QR Codes são exibidos somente a pessoas autorizadas e permanecem credenciais privadas.



### 32.3 Segurança e autonomia do cliente — decisões registradas

- Cliente pode solicitar exclusão da própria conta.
- Cliente pode alterar telefone e e-mail sem intervenção das proprietárias, após verificar o novo contato por código de uso único.
- Cliente pode consultar dispositivos/sessões conectados e desconectar uma sessão específica ou todas as demais.
- Se perder acesso ao telefone/WhatsApp e ao e-mail, pode solicitar recuperação assistida por suporte, mediante procedimento de verificação de identidade.

### 32.4 Critérios de aceite e cuidados

- A exclusão exige confirmação reforçada e informa claramente os efeitos sobre a conta.
- Registros transacionais/documentos sujeitos a retenção legal ou necessários ao exercício regular de direitos não são apagados indevidamente; dados sem necessidade de retenção são eliminados ou anonimizados.
- A troca de telefone/e-mail só é concluída após validação do novo contato; o contato anterior não é removido antes disso.
- O cliente visualiza sessões/dispositivos conectados e consegue encerrar sessões individualmente ou todas as demais.
- A recuperação sem acesso aos dois canais exige verificação de identidade, registro da solicitação e trilha de auditoria; não pode depender apenas de informações públicas ou facilmente adivinháveis.
- Alterações relevantes geram notificações aos contatos previamente verificados, quando possível.

### 32.5 Perfil — decisões registradas

- Foto de perfil opcional.
- Cliente pode alterar nome e data de nascimento, com validações adequadas.

### 32.6 Critérios de aceite

- Foto não é obrigatória e a conta funciona sem imagem.
- Nome e data de nascimento podem ser atualizados pelo titular autenticado.
- Data de nascimento passa por validações de formato e consistência; regras etárias são reaplicadas quando relevantes.
- Atualização do perfil não sobrescreve indevidamente dados históricos de compras, ingressos ou participantes.

### 32.7 Preferências e privacidade — decisões registradas

- Foto de perfil opcional.
- Cliente pode alterar nome e data de nascimento mediante validações.
- Endereço residencial não será coletado nem armazenado no perfil.
- Cliente pode optar por receber novidades e ofertas por WhatsApp e/ou e-mail, separadamente por canal.

### 32.8 Critérios de aceite

- Conta e perfil funcionam sem foto.
- Nome e data de nascimento podem ser alterados pelo titular autenticado; os dados passam por validação.
- Formulários e perfil não solicitam endereço residencial.
- Consentimento de marketing é opcional, específico por canal e separado das mensagens transacionais.
- Sistema registra evidência do consentimento e da revogação, com data/hora e versão do texto apresentado.
- Revogar consentimento interrompe comunicações promocionais daquele canal, sem bloquear mensagens transacionais necessárias ao serviço.

### 32.9 Preferências de notificações — decisões registradas

- Cliente controla todas as categorias de notificações.
- WhatsApp e e-mail são configuráveis separadamente por categoria.
- Configuração disponível em **Minha Conta → Notificações**.
- O controle abrange mensagens transacionais e promocionais; marketing mantém consentimento específico e revogável.
- Mesmo com notificações desativadas, status, histórico, reservas e ingressos permanecem acessíveis na conta.

### 32.10 Critérios de aceite

- Cliente consegue ativar e desativar cada categoria de notificação por canal.
- Preferências são persistidas e respeitadas em todos os envios futuros.
- Alterações são registradas com categoria, canal, estado e data/hora.
- Revogar marketing interrompe mensagens promocionais no canal correspondente.
- Desativar uma categoria não apaga nem altera compras, pagamentos, reservas ou ingressos; esses dados continuam disponíveis na conta.
- Não enviar por um canal que o cliente desativou, mesmo para confirmações ou avisos transacionais.

### 32.11 Minha Conta — decisões registradas

- Página inicial reúne próximos eventos/ingressos, reservas pendentes, histórico de participações, cancelamentos/reembolsos, perfil e notificações.
- Cliente consulta cada ingresso, seu QR Code, situação, dados e orientações do evento.
- Cliente pode solicitar substituição de participante dentro do prazo aplicável.
- Histórico de compras apresenta evento, data, valor, participantes e situação de pagamento, cancelamento e reembolso.
- Funções de perfil, contatos, sessões/dispositivos, notificações e exclusão da conta ficam acessíveis na área.

### 32.12 Compartilhamento de ingressos — decisões registradas

- Cliente pode compartilhar o ingresso como imagem do QR Code ou por link individual.
- Cada ingresso possui credencial individual; compartilhar um não expõe os outros ingressos da compra.
- Link não deve expor dados pessoais e deve utilizar credencial individual.
- Compartilhamento não altera titularidade nem substitui a troca formal de participante.

### 32.13 Critérios de aceite

- A página inicial apresenta as áreas e estados definidos para Minha Conta.
- Cliente consegue abrir os detalhes e QR Code de cada ingresso individual.
- Cliente consegue compartilhar a imagem do QR Code e copiar/compartilhar o link individual.
- Link e QR Code não expõem dados pessoais desnecessários.
- A interface alerta que QR Code e link são credenciais privadas.
- Compartilhar não altera o participante cadastrado nem permite validar duas vezes o mesmo ingresso.
- Histórico exibe dados da compra e estados de pagamento, cancelamento e reembolso.

### 33. Fluxo de compra — decisões registradas

- Limite padrão de 5 ingressos por compra, configurável por evento.
- Comprador pode comprar para terceiros e não precisa participar.
- Cada compra contempla um único evento; carrinho multievento fora do MVP.
- Cliente pode editar participantes antes de gerar a cobrança.
- Após gerar o Pix, dados da tentativa ficam congelados. Para alterar participantes, encerrar/cancelar a tentativa e iniciar outra.
- Pix dinâmico expira em 10 minutos. Após expiração, consultar o provedor antes de liberar vaga; estados inconclusivos seguem para reconciliação.
- Após expiração sem pagamento, cliente pode iniciar nova compra conforme disponibilidade.
- Confirmação de pagamento exclusivamente por webhook autenticado e/ou consulta de status ao provedor.

### 33.1 Critérios de aceite

- Sistema impede comprar mais que o limite configurado por evento ou que a capacidade disponível.
- Comprador pode adquirir ingresso sem ser participante.
- Não é possível incluir eventos diferentes na mesma compra.
- Participantes podem ser editados antes da geração da cobrança.
- Dados vinculados a uma cobrança gerada não podem ser alterados; nova tentativa é necessária.
- Tela de revisão apresenta evento, participantes, quantidade, total e regras relevantes.
- Pix apresenta QR Code, código copia e cola e contagem regressiva de 10 minutos.
- Expiração consulta o provedor antes de liberar capacidade; falha/ambiguidade não libera vaga automaticamente.
- Pagamento confirmado atualiza reserva e gera ingressos individuais sem depender de comprovante enviado pelo cliente.

### 34. Pagamentos e reembolsos — decisões registradas

- Confirmação financeira depende de webhook autenticado e/ou consulta de status ao provedor.
- Eventos e operações financeiras devem ser idempotentes e auditáveis.
- Pagamento tardio: confirmar apenas se ainda houver capacidade; sem vaga, iniciar reembolso integral. Nunca exceder capacidade.
- Pagamento duplicado: emitir ingressos uma única vez e reembolsar integralmente valores excedentes.
- Valor divergente ou estado inconclusivo: não confirmar nem emitir ingresso até reconciliação.
- Cancelamento elegível de ingresso individual: reembolso integral do valor daquele ingresso; demais ingressos permanecem ativos.
- Cancelamento elegível da compra inteira: reembolso integral dos valores correspondentes.
- Reembolso só aparece como concluído após confirmação do provedor. Falha exige intervenção administrativa.
- Cancelamento de evento pela organização deve observar direitos legais e alternativas aplicáveis; não substituir automaticamente reembolso por crédito ou remarcação.
- Não existe carteira/saldo interno para substituir reembolsos.
- Cliente consulta status, valor, data e protocolo do reembolso em Minha Conta.

### 34.1 Critérios de aceite

- Webhook inválido é rejeitado; evento repetido não duplica operações.
- Retorno do navegador ou comprovante não confirma pagamento.
- Pagamento tardio sem capacidade não gera ingresso e inicia reembolso integral.
- Pagamento duplicado não gera ingressos duplicados e valores excedentes são rastreados para devolução.
- Divergência de valor bloqueia confirmação automática e gera item de reconciliação.
- Cancelamento de um ingresso reembolsa apenas o valor correspondente e mantém os demais ingressos ativos.
- Reembolso pendente, concluído e falho são exibidos com estados distintos.
- Falha no reembolso gera pendência administrativa com histórico e responsável.
- Nenhum cenário permite exceder a capacidade do evento.
- Histórico financeiro permanece auditável.

### 35. Operação dos eventos — decisões registradas

- Proprietárias/administradores autorizados gerenciam eventos sem depender do fornecedor para tarefas rotineiras.
- Criar rascunho, editar antes da primeira venda, pré-visualizar e publicar diretamente.
- Duplicar evento cria rascunho e copia apenas conteúdo/configuração visual, sem dados transacionais, participantes, QR Codes, check-ins ou lista de espera.
- Painel mostra status, capacidade, vagas, vendas, pagamentos pendentes e lista de espera.
- Após primeira venda confirmada, somente correções textuais não materiais são permitidas em edição comum.
- Participantes e estados dos ingressos podem ser consultados com acesso restrito.
- Check-in por QR Code individual e busca manual de contingência; registrar operador e data/hora; impedir duplicidade.
- Check-in é o único registro de presença. Não há check-out nem cronômetro.
- Após check-in, auto cancelamento fica desabilitado.
- Painel do dia mostra ingressos válidos, check-ins e ocorrências.
- Sem portal de parceiros no MVP.
- Permissões administrativas por função e trilha de auditoria.

### 35.1 Critérios de aceite

- Usuário autorizado cria, edita, pré-visualiza e publica evento.
- Duplicação não copia nenhum dado transacional ou pessoal.
- Campos bloqueados após a primeira venda não podem ser alterados pela edição comum.
- Usuário com permissão somente de check-in não acessa dados financeiros ou configurações administrativas.
- QR Code válido gera um único check-in; segunda leitura informa que já foi utilizado.
- Ingresso cancelado, reembolsado ou substituído não pode realizar check-in.
- Busca manual aplica as mesmas regras da leitura do QR Code.
- Check-in registra usuário e data/hora.
- Após check-in, cliente não consegue cancelar pelo autoatendimento.
- Ações administrativas sensíveis ficam registradas para auditoria.
- Parceiros não conseguem acessar o painel administrativo.

### 36. Editor visual — decisões registradas

- Editor por blocos pré-definidos, sem HTML/CSS/JavaScript livre.
- Modelos reutilizáveis e seções para capa, descrição, galeria, programação, local, itens incluídos, preço/vagas, FAQ, regras e inscrição.
- Blocos podem ser adicionados, removidos, reordenados e ocultados.
- Personalização controlada por evento: paleta aprovada, fontes pré-definidas, imagens, logos, emojis e variantes de layout.
- Pré-visualização para celular e computador.
- Biblioteca de mídia com busca, organização e indicação de uso.
- Upload de imagens e vídeos curtos com validação no servidor e otimização.
- Direitos de uso e autorizações de imagem devem ser confirmados; mídia sem autorização não pode ser publicada.
- Acessibilidade: texto alternativo, legendas/transcrições quando aplicável, contraste e navegação por teclado.
- Após primeira venda confirmada, mídia, logos e layout ficam bloqueados para edição comum.

### 36.1 Critérios de aceite

- Administrador consegue montar página usando blocos sem escrever código.
- É possível reordenar, ocultar, adicionar e remover blocos permitidos.
- Pré-visualização representa corretamente os layouts mobile e desktop.
- Arquivos inválidos, excessivos ou não permitidos são rejeitados no servidor.
- Mídia é otimizada e entregue em variantes adequadas ao dispositivo.
- Imagem sem texto alternativo gera alerta antes da publicação.
- Mídia marcada como sem autorização não pode ser publicada.
- Alterações de conteúdo são salvas como rascunho e têm autoria/data registradas.
- Evento com venda confirmada não permite alteração comum de imagens, logos ou layout.

### 37. Relatórios e indicadores — decisões registradas

- Painel consolidado e visão individual por evento.
- Filtros por período, evento e estado da transação.
- Indicadores operacionais: ingressos vendidos/confirmados, participantes, capacidade, ocupação, vagas, lista de espera, cancelamentos, ausências e check-ins.
- Indicadores financeiros: vendas brutas confirmadas, valores recebidos, pagamentos pendentes/expirados/falhos, reembolsos por estado, taxas do provedor e líquido após taxas e reembolsos.
- Não classificar pagamento pendente como receita recebida; não misturar reembolso solicitado com concluído.
- Não apresentar lucro ou margem no MVP sem cadastro completo de custos e despesas.
- Exportação CSV disponível somente a perfis autorizados.
- Relatórios financeiros não exibem dados pessoais por padrão.
- Alertas para divergências, pagamentos inconclusivos e reembolsos com falha.

### 37.1 Critérios de aceite

- Totais do painel correspondem aos registros financeiros e operacionais de origem.
- Filtros por período, evento e estado retornam dados coerentes.
- Valores brutos, recebidos, taxas, reembolsos e líquido são exibidos separadamente e com critérios de cálculo identificáveis.
- Pagamentos pendentes não entram no total recebido.
- Reembolsos pendentes e concluídos aparecem em estados distintos.
- Indicadores de ocupação e check-in correspondem aos ingressos e validações registrados.
- Exportação CSV respeita filtros e permissões e não inclui dados pessoais desnecessários.
- Perfil sem permissão financeira não acessa valores, taxas ou exportações financeiras.
- Pendências de reconciliação aparecem com acesso ao respectivo registro administrativo.

### 38. LGPD e privacidade — decisões registradas

- Tratamento orientado pela LGPD, com finalidade, necessidade, transparência, segurança e retenção limitada.
- Papéis de controladora e operadora serão definidos conforme as atividades reais e formalizados entre empresa/proprietárias e fornecedores.
- Inventário de dados pessoais com finalidade, base legal, origem, compartilhamentos e retenção.
- Aviso de privacidade acessível nos pontos de coleta e na área do cliente.
- Base legal definida por finalidade; marketing com consentimento opcional, específico por canal e revogável.
- Canal para solicitações de titulares, com verificação de identidade proporcional ao risco e registro do atendimento.
- Exclusão de conta remove ou anonimiza dados não necessários, preservando registros cuja retenção tenha fundamento legal documentado.
- Política de retenção por categoria, com eliminação ou anonimização ao fim do prazo.
- Acesso por função, menor privilégio, autenticação forte, criptografia, gestão segura de segredos, backups protegidos e auditoria de operações sensíveis.
- QR Codes e links não contêm dados pessoais; são credenciais privadas.
- Dados de pagamento limitados a identificadores e informações necessárias; não armazenar credenciais financeiras completas.
- Contratos com fornecedores devem cobrir confidencialidade, segurança, subcontratação, incidentes, retenção, eliminação e apoio aos direitos dos titulares.
- Transferências internacionais devem ser avaliadas e protegidas por mecanismo válido.
- Procedimento de resposta a incidentes e avaliação de comunicação à ANPD e aos titulares conforme regras aplicáveis.
- Parceiros não acessam dados pessoais de participantes no MVP.

### 38.1 Critérios de aceite

- Inventário de dados e bases legais revisado antes do lançamento.
- Aviso de privacidade disponível nos pontos de coleta.
- Canal de privacidade funcional e solicitações registradas com status e resposta.
- Acesso, correção e exclusão tratados conforme direitos e hipóteses legais aplicáveis.
- Retenção e justificativas de preservação documentadas.
- Perfis administrativos respeitam menor privilégio e operações sensíveis são auditadas.
- QR Codes, links e exportações não expõem dados pessoais desnecessários.
- Contratos e avaliações dos fornecedores concluídos antes da produção.
- Plano de resposta a incidentes documentado e validado.
- Restauração de backup e controles de acesso testados antes do lançamento.

### 39. Validação da arquitetura técnica

- Usar [ARQUITETURA-TECNICA.md](./ARQUITETURA-TECNICA.md) como referência para a prova técnica e a avaliação da solução.
- Validar concorrência de capacidade, transações, webhooks idempotentes, outbox, worker, upload privado, autenticação, autorização, backups e restauração.
- Comparar provedores de pagamento, WhatsApp, e-mail, OTP, hospedagem e armazenamento considerando preço, segurança, suporte, disponibilidade, região e portabilidade.
- Não iniciar produção antes de concluir a prova técnica, revisar contratos, definir responsabilidades e aprovar custos recorrentes.
- Critério de aceite: arquitetura consegue executar os fluxos críticos sem exceder capacidade, duplicar ingressos ou confirmar pagamento sem validação do provedor.

### 40. Validação de infraestrutura e fornecedores

- Executar o plano de prova técnica e cotação descrito em [INFRAESTRUTURA-E-FORNECEDORES.md](./INFRAESTRUTURA-E-FORNECEDORES.md).
- Comprovar Pix de uso único e expiração em 600 segundos em sandbox antes de selecionar PSP.
- Comparar taxas e condições reais de Asaas e Pagar.me, incluindo reembolso parcial, saldo para estorno, prazo de liquidação e suporte.
- Testar WhatsApp oficial, OTP, entrega de e-mail, armazenamento privado, backup e restauração.
- Critério de aceite: custos recorrentes e variáveis documentados, contas sob titularidade do negócio, integrações aprovadas e nenhum requisito eliminatório pendente.

### 41. Validação da modelagem de dados

- Revisar [MODELAGEM-DE-DADOS.md](./MODELAGEM-DE-DADOS.md) com arquitetura e regras comerciais.
- Validar constraints, índices, estados e migrations em PostgreSQL real.
- Testar concorrência de capacidade, idempotência financeira, check-in único, FIFO da lista de espera e permissões.
- Critério de aceite: nenhum cenário testado excede capacidade, duplica efeitos financeiros ou permite check-in de ingresso inválido.

### 42. Validação dos contratos de API

- Revisar [CONTRATOS-API-E-FLUXOS.md](./CONTRATOS-API-E-FLUXOS.md) contra o escopo e a modelagem lógica.
- Validar schemas, respostas, erros, autenticação, permissões, idempotência e limites de requisição.
- Testar fluxos de compra, expiração, cancelamento parcial, reembolso, substituição, lista de espera, compartilhamento e check-in.
- Gerar e validar OpenAPI e testes de contrato no CI.
- Critério de aceite: nenhuma operação sensível depende de confiança no cliente e todos os efeitos críticos são auditáveis e idempotentes.

### 43. Validação do plano de implementação

- Usar [PLANO-DE-IMPLEMENTACAO.md](./PLANO-DE-IMPLEMENTACAO.md) para acompanhar fases, dependências e critérios de aceite.
- Registrar evidências de testes por fase e manter bloqueadores de produção visíveis.
- Critério de aceite global: fluxos críticos aprovados em homologação, segurança e privacidade revisadas, backup restaurável, custos e contratos aprovados e aceite explícito das proprietárias.

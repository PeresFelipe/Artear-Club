# Pix para pessoa física e infraestrutura gratuita

Pesquisa em 02/01/2027. Valores públicos são referências, sujeitos às condições da conta e à revisão antes da contratação. Nenhuma conta foi criada, integração ativada ou cobrança realizada.

## Resultado e recomendação

Não foi confirmada uma opção que reúna **pessoa física, tarifa zero e todos os requisitos de Pix integrado do Artear**. Isso não demonstra que tal oferta inexiste; falta, especialmente, confirmação comercial do banco atual, Nubank. Receber gratuitamente por chave no aplicativo não comprova disponibilidade de API, webhook ou expiração da cobrança.

Manter a demonstração na Cloudflare e avançar no desenho e testes locais com dados sintéticos. Avaliar Supabase Free para futura homologação de PostgreSQL e armazenamento, sem contratar agora. A combinação gratuita completa de aplicação, worker confiável, backups, OTP e notificações ainda não está comprovada. Não selecionar um PSP pago sem revisão explícita da exigência de tarifa zero.

Conclusão prática: existem contas e franquias com Pix gratuito para PF, mas a gratuidade não cobre necessariamente recebimento comercial por cobrança dinâmica/API. QR estático pode zerar a taxa em certas franquias, porém não oferece sozinho confirmação automática por reserva. Para o fluxo integrado, o mercado pesquisado cobra por transação ou exige negociação. Não encontrei fornecedor oficial que comprove simultaneamente PF, API dinâmica, webhook, expiração de 600 segundos, reembolso e tarifa zero.

## Comparação de mercado por modelo de cobrança

O ponto decisivo é o modelo. Pix de chave/QR estático pode custar zero dentro de franquias PF, mas não entrega sozinho webhook, expiração e identificação robusta por reserva. QR dinâmico via API costuma cobrar pelo recebimento e automatiza conciliação. A tarifa de API/recebimento comercial pode existir mesmo com conta PF; o Banco Central permite tarifa em casos de finalidade comercial, incluindo QR dinâmico e volume acima de 30 Pix/mês. [FAQ oficial do BCB](https://www.bcb.gov.br/meubc/faqs/p/quanto-o-cidadao-paga-para-usar-o-pix)

| Serviço | Custo público encontrado | O que pode servir | Limite importante para o Artear |
|---|---:|---|---|
| Conta PF Nubank | R$ 0 em recebimento Pix comum, conforme tarifa publicada | Receber pagamentos simples | API de cobrança PF e confirmação automática não comprovadas. |
| Asaas PF | Até 100 recebimentos gratuitos/mês por chave, inserção manual ou QR estático; cobranças pagas via API aparecem a R$ 0,99/transação após preço promocional de R$ 1,99 na página pública | Potencialmente útil para volume baixo se operação manual/QR estático bastar | A gratuidade publicada exclui explicitamente o QR dinâmico de fatura; o preço da cobrança integrada deve ser confirmado na conta. Fontes: [taxas](https://www.asaas.com/precos-e-taxas), [FAQ PF](https://central.ajuda.asaas.com/hc/pt-br/articles/32040230167067-Quais-s%C3%A3o-as-taxas-para-receber-via-Pix), [API Pix](https://docs.asaas.com/docs/pix). |
| Efí Pro / API Pix | R$ 0 mensalidade; 1,19% por Pix recebido via API. App: 30 recebimentos/mês gratuitos segundo a página oficial de tarifas, mas isso é fluxo manual. | API explícita com webhook e cobrança dinâmica; conta Pro anunciada para empreendedores sem CNPJ | Não atende tarifa zero na API. [Tarifas](https://sejaefi.com.br/tarifas), [FAQ](https://sejaefi.com.br/central-de-ajuda/tarifas-e-prazos/tarifas-cobradas-pela-gerencianet). |
| Mercado Pago Checkout | 0,99% por Pix; sem mensalidade, segundo a página de checkout | Checkout pronto ou API com conciliação | Há taxa por venda; confirmar elegibilidade e prazos/tarifas específicos da conta. [Preço](https://www.mercadopago.com.br/ferramentas-para-vender/check-out). |
| PagBank Checkout/API | Página de venda online anuncia 1,89% no Pix recebido na hora; termos podem variar por conta | APIs de pedido/QR, webhook e consulta de pedido documentados | Não atende tarifa zero; produção requer homologação e taxa final depende da conta. [Preço](https://pagbank.com.br/para-seu-negocio/online/), [criar QR/API](https://developer.pagbank.com.br/reference/criar-pedido-com-qr-code-pix-v2), [webhooks](https://developer.pagbank.com.br/reference/webhooks). |
| Inter Empresas | API de integração anunciada gratuita, mas a própria página diz que recebimentos são tarifados; produto é Inter Empresas | API Pix Cob/CobV, webhook e QR dinâmico | Conta/documentação empresarial; preço por recebimento deve vir do contrato. Não comprova opção PF. [API](https://inter.co/empresas/api-pix/), [acesso exige conta PJ ativa](https://blog.inter.co/api-de-pagamento/). |
| Banrisul PF/PJ/MEI | Manual chama custo de “baixo”, sem publicar valor; contrato PF remete API a contrato específico | Pix Cobrança dinâmico, expiração e webhook documentados; é a pista bancária mais concreta para PF | Pedir tarifa escrita e validar exatamente 600s, disponibilidade do sandbox e reembolsos. [Manual](https://lp.banrisul.com.br/bdg/link/midias/49205_Manual-Pix-Cobranca-para-Recebedores.pdf), [contrato PF](https://www.banrisul.com.br/bob/data/Clausulas-Gerais-Conta-Corrente-Poupanca-PF.pdf). |
| Banco do Brasil Developers | Sandbox do portal sem custo; APIs de produção podem ser comercializadas | Possível rota bancária para APIs, conforme contrato e produto | Não encontrei evidência suficiente de preço zero em produção, habilitação PF e todos os critérios. [Portal oficial](https://apoio.developers.bb.com.br/guias-e-tutoriais/introducao/sobre-o-portal-developers). |

### Comparação numérica de taxa por venda

Exemplos ilustrativos com taxas públicas percentuais, sem promoções, sem mensalidade e sem estimar volume. O cálculo não inclui reembolso, saque, transferências, impostos ou negociação individual.

| Valor da reserva | Efí API 1,19% | Mercado Pago 0,99% | PagBank 1,89% | Asaas Pix R$ 0,99¹ |
|---:|---:|---:|---:|---:|
| R$ 50 | R$ 0,60 | R$ 0,50 | R$ 0,95 | R$ 0,99 |
| R$ 100 | R$ 1,19 | R$ 0,99 | R$ 1,89 | R$ 0,99 |
| R$ 200 | R$ 2,38 | R$ 1,98 | R$ 3,78 | R$ 0,99 |

¹ Asaas exibe preço promocional de R$ 0,99/transação por período limitado e preço de referência de R$ 1,99 para Pix; confirmar produto e taxa efetiva da conta. Em reserva de R$ 200 e preço padrão R$ 1,99, a cobrança custaria R$ 1,99, enquanto 1,19% da Efí custaria R$ 2,38. Isso não torna Asaas necessariamente mais barato em todos os cenários, e o QR dinâmico não entra na franquia PF de recebimento gratuito.

Uma eventual franquia de 100 recebimentos gratuitos pode reduzir o custo médio se cada compra gera apenas um recebimento elegível. Porém, não devemos somar essa franquia ao QR dinâmico da API sem confirmação expressa do fornecedor: na documentação do Asaas, 100 grátis se aplica a chave/QR estático e a cobrança por fatura tem preço próprio.

## Pix: opções verificadas

| Opção | Evidência comercial | Compatibilidade com a necessidade atual |
|---|---|---|
| Nubank PF, banco já utilizado | A tabela oficial informa R$ 0 para transferências e recebimentos Pix. [Tarifas](https://nubank.com.br/contratos) | Gratuidade do recebimento confirmada publicamente; API comercial PF, webhook, expiração de 600s e devoluções integradas **não comprovados**. Não está aprovado como PSP do checkout. |
| Efí Pro, negócio sem CNPJ | Conta Pro admite automação por API; Pix recebido via API custa 1,19%. A franquia gratuita do app não se aplica à chave vinculada à API/webhook. [Conta Pro](https://sejaefi.com.br/conta-digital/efi-pro), [tarifas](https://sejaefi.com.br/tarifas) | Candidato técnico para operação sem CNPJ, sujeito a cadastro e homologação. Não atende tarifa zero. |
| Mercado Pago Checkout | Pix anunciado a 0,99%. [Checkout](https://www.mercadopago.com.br/ferramentas-para-vender/check-out) | Não atende tarifa zero. Elegibilidade da conta PF e requisitos técnicos completos ainda precisam ser comprovados; não selecionado. |
| Inter Empresas | Página da API distingue integração gratuita de recebimentos tarifados; há materiais promocionais com condições distintas. [API Pix](https://inter.co/empresas/api-pix/), [conta empresarial](https://inter.co/pro-seu-negocio/) | Oferta empresarial não comprova atendimento à conta PF atual nem custo zero de recebimento. Exigir proposta aplicável à conta, sem extrapolar publicidade. |
| Banrisul Pix Cobrança | Manual oficial declara elegibilidade PF/PJ/MEI, QR dinâmico, expiração, conciliação e webhook da API; informa “custos baixos”, sem tabela de preço na documentação consultada. [Manual oficial](https://lp.banrisul.com.br/bdg/link/midias/49205_Manual-Pix-Cobranca-para-Recebedores.pdf), [API Pix](https://developers.banrisul.com.br/bpi/link/api-pix.html) | Candidato PF mais promissor encontrado para investigar. Não está comprovado grátis: o contrato PF prevê que Pix via API pode seguir tarifa de contrato específico. Confirmar contratação, tarifa, prazo configurável exatamente de 600s, sandbox, reembolso parcial/total e webhook. |
| Banco do Brasil | Portal Developers permite testar APIs sem custo, mas diz que recursos de cada API podem ser comercializados. [Portal oficial](https://apoio.developers.bb.com.br/guias-e-tutoriais/introducao/sobre-o-portal-developers) | “Teste grátis” não comprova produção gratuita nem elegibilidade PF; não encontrado material suficiente que atenda ao checkout. |

O Banco Central admite cobrança em recebimentos de pessoa física com finalidade comercial. Portanto, não tratar gratuidade para PF como garantia legal de API gratuita. [FAQ oficial](https://www.bcb.gov.br/meubc/faqs/p/quais-as-tarifas-relacionadas-ao-pix)

### Próxima verificação: Banrisul e Nubank

O Banrisul é a pista mais concreta para a exigência PF: manual de Pix Cobrança lista clientes PF, cobrança dinâmica e webhook da API. O mesmo material informa custos baixos, não custo zero; contrato PF prevê tarifa específica para uso via API. Perguntar ao Banrisul se uma pessoa física pode contratar a API sem custo por emissão/liquidação e obter condições escritas. Verificar também prazo de expiração de 600 segundos e reembolso parcial. A documentação não confirma estes pontos.

Para o Nubank, as proprietárias devem obter resposta oficial sobre API de cobrança disponível para PF; documentação e credenciais oficiais; tarifa por recebimento e devolução; QR dinâmico individual com expiração efetiva de 600 segundos; consulta de status; webhook autenticável; reembolso total/parcial e sandbox. Registrar a resposta sem dados bancários ou segredos no repositório.

Uma chave Pix ou um QR estático, isoladamente, não permite confirmar pagamento no servidor. Não usar captura de notificações do celular, acesso automatizado ao aplicativo, bibliotecas não oficiais ou comprovantes como substituto da integração aprovada. Se o banco não atender, será necessária decisão comercial sobre provedor/tarifas; não alterar o produto silenciosamente.

### Critérios da futura prova técnica

- Cobrança por tentativa, referência única, valor em centavos e prazo real de 600 segundos.
- Consulta no servidor, autenticidade do webhook e deduplicação de eventos.
- Pagamentos atrasados, divergentes, duplicados e eventos fora de ordem sem ingressos indevidos.
- Reembolso total e parcial rastreáveis; confirmar tarifas e se a tarifa original é devolvida.
- Concorrência pela última vaga, reconciliação após indisponibilidade e credenciais separadas por ambiente.

## Infraestrutura gratuita

| Serviço | Franquia ou restrição verificada | Uso recomendado nesta etapa |
|---|---|---|
| Cloudflare Workers Free | 100 mil requisições/dia; demais recursos têm limites e preços próprios. [Preços](https://developers.cloudflare.com/workers/platform/pricing/) | Continuar como demo, conforme decisão. A configuração vinext usa recursos adicionais; conferir R2, Images e worker auxiliar antes de afirmar custo total zero. |
| Supabase Free | Dois projetos ativos, banco de 500 MB, armazenamento de 1 GB, saída de 5 GB e 5 GB em cache; pausa após uma semana de inatividade. [Preços](https://supabase.com/pricing) | Candidato a homologação com dados sintéticos. Provar restauração, acesso e transações; não presumir disponibilidade contínua nem solução completa para worker. |
| Render Free | Serviço web gratuito; 750 horas/mês por workspace. PostgreSQL gratuito expira em 30 dias e não inclui backups. O fornecedor desaconselha produção nesses serviços. [Limites](https://render.com/docs/free) | Testes temporários. Não resolve o processo worker separado gratuito e permanente da arquitetura. |
| Vercel Hobby | Uso pessoal/não comercial. [Termos, seção 4](https://vercel.com/legal/terms) | Não recomendar para a operação comercial do Artear. |
| Resend Free | 3.000 e-mails/mês e 100/dia. [Preços](https://resend.com/pricing) | Candidato de e-mail transacional. OTP, ingressos e lembretes compartilham a franquia; confirmar domínio remetente e entrega antes de integrar. |

Não há estimativa de público ou vendas, portanto não é possível dimensionar franquias ou afirmar que bastarão. Domínio, WhatsApp/OTP, backups externos, excedentes, retenção de logs e worker continuam pendentes de orçamento. Gratuidade de hospedagem não inclui automaticamente esses serviços. Não reduzir os dois canais aprovados para caber em uma franquia.

## Pendências organizadas

| Prioridade / momento | Entrega pendente | Responsável | Evidência para encerrar |
|---|---|---|---|
| Agora, sem bloquear trabalho local | Pedir ao Banrisul proposta PF/API: tarifa por cobrança, expiração de 600s, webhook, sandbox e reembolso; em paralelo confirmar API PF Nubank | Proprietárias | Resposta oficial e documentação aplicável à conta |
| Antes da integração Pix | Resolver compatibilidade entre tarifa zero e PSP integrado | Proprietárias + engenharia | Fornecedor aprovado e matriz técnica/comercial preenchida |
| Antes de criar infraestrutura | Escolher hospedagem, banco, worker, região e limites de gasto | Proprietárias + engenharia | Plano de ambientes, custos e testes de recuperação; Cloudflare segue apenas demo |
| Antes de mensagens reais | Registrar domínio/e-mail e número dedicado; escolher provedores de WhatsApp, e-mail e OTP | Proprietárias | Titularidade, configuração, preços e templates aprovados |
| Antes do fluxo de grupos | Definir uso do grupo oficial existente, eventual grupo por sessão, participação opcional e momento do convite | Proprietárias | Regra registrada no escopo; existência do grupo não resolve estas escolhas |
| Antes do piloto | Definir estimativa de sessões, participantes, envios e data | Proprietárias | Limites do piloto e orçamento; atualmente sem prazo |
| Antes de dados reais | Revisar privacidade e termos | Proprietárias + assessoria apropriada | Finalidade/necessidade de cada campo, base legal, retenção, direitos, contratos, transferências de dados e resposta a incidentes |
| Antes de vendas reais | Definir enquadramento fiscal e operação por PF | Proprietárias + contabilidade | Orientação para atividade e município, documentação fiscal, tributos, registros e titularidade das receitas |
| Antes do piloto | Provar segurança e continuidade | Engenharia | Autorização no servidor, concorrência, outbox, conciliação, backup/restauração e suporte testados |

### Roteiro de privacidade e fiscal

Preparar para revisão: dados da conta e do participante; justificativa específica para CPF e nascimento; acesso das duas proprietárias; prazo de retenção por categoria; exclusão versus registros obrigatórios; compartilhamento com PSP e mensageria; canal de atendimento e privacidade; autorização de imagem; exposição de contatos em grupos; termos de compra, cancelamento e reembolso. Não adotar prazo ou base legal por suposição.

Levar à contabilidade: descrição das oficinas, município, estimativa de receita, recebimento em conta PF, participação das duas proprietárias e eventual formalização. Solicitar definição de obrigações e comprovantes aplicáveis. Adiar a integração de notas fiscais não equivale a dispensar obrigações fiscais.

## Próximo pacote de engenharia

Pendência técnica identificada na validação: `pnpm lint` inclui arquivos gerados em `.cloudflare/output` e falha em `@typescript-eslint/no-this-alias` no bundle. Revisar exclusões de artefatos gerados em tarefa de manutenção. O typecheck inicial encontrou tipos inconsistentes em `.next`; o build regenerou os tipos e passou, assim como a nova execução do typecheck. Não houve alteração de interface nesta pesquisa; teclado, contraste, reduced motion e larguras de tela não foram reavaliados.

Revisar contratos e modelo de dados com as decisões aprovadas; desenhar os casos de conta própria do convidado, ativação e exceção auditada de check-in; especificar convite da segunda proprietária com e-mail verificado e autorização vinculada ao usuário; preparar cenários de concorrência e pagamento com mocks. As integrações reais dependem das decisões e provas acima. Nenhum destes trabalhos exige coletar dados pessoais reais agora.

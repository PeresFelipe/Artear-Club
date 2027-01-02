# Artear Club — Infraestrutura e Avaliação de Fornecedores

> Atualização de 02/01/2027: a exigência atual é Pix para pessoa física sem tarifas e infraestrutura inicialmente gratuita. As recomendações abaixo não constituem seleção; consultar a [pesquisa atual e pendências](./AVALIACAO-PIX-E-INFRAESTRUTURA-GRATUITA.md) antes de contratar.

> Avaliação preliminar de serviços e fornecedores para o MVP. Preços e condições consultados em 31/12/2026; podem mudar, depender de elegibilidade, volume, contrato, câmbio e impostos. Nenhuma conta foi criada ou contratada.
>
> Branch: `produto/consolidacao-estrategica`  
> Estado: recomendações para prova técnica e cotação comercial.

## 1. Princípios de contratação

- Contas de domínio, hospedagem, banco, pagamento, WhatsApp, e-mail e armazenamento devem pertencer às proprietárias/empresa responsável pelo Artear Club, com acesso administrativo adequado.
- O fornecedor de software recebe somente permissões técnicas necessárias, sem ser titular das contas ou dos recebimentos.
- Usar e-mail corporativo, autenticação multifator e pelo menos dois administradores responsáveis pelas contas críticas.
- Não misturar credenciais de teste e produção.
- Priorizar serviços com exportação de dados, APIs documentadas, portabilidade e encerramento contratual previsível.
- Custos recorrentes e taxas por transação devem ser aprovados antes da contratação.
- Começar com poucos fornecedores, sem sacrificar confiabilidade ou controles necessários.

## 2. Hospedagem e execução da aplicação

### 2.1 Opções comparadas

| Opção | Pontos positivos | Atenções | Referência pública consultada |
|---|---|---|---|
| Render | Executa Next.js como serviço Node contínuo; oferece Postgres, workers e cron na mesma plataforma. Instâncias pagas a partir de US$ 7/mês; Postgres divulgado a partir de US$ 6/mês. | Banco e compute são cobrados separadamente; conferir plano, backups, região, armazenamento e limites. | https://render.com/hosting/nextjs |
| Vercel | Integração nativa com Next.js, CDN e previews de deploy. Pro divulgado a US$ 20/mês por equipe, com créditos de uso conforme plano. | Modelo de funções/serverless exige avaliar limites, jobs persistentes e worker; provavelmente requer serviços externos para banco e tarefas. | https://vercel.com/pricing |
| Railway | Containers de longa duração, serviços, banco e workers juntos; modelo por uso com mínimo do plano. | Conta variável conforme consumo; conferir custo real de banco, compute e tráfego. | https://railway.com/pricing |

### 2.2 Recomendação inicial

**Render como primeira opção para prova técnica**, hospedando:
- aplicação Next.js;
- worker de tarefas;
- PostgreSQL gerenciado.

Estimativa de referência mínima: cerca de US$ 20/mês para uma instância web de US$ 7, uma instância worker de US$ 7 e Postgres a partir de US$ 6. Isso não é orçamento fechado: tamanho de instância, armazenamento, backups, tráfego, impostos e crescimento alteram o total. Não usar plano gratuito como produção: serviços gratuitos podem suspender após inatividade.

A Vercel continua alternativa se a experiência de deploy/preview justificar o custo e a arquitetura de jobs for validada separadamente. Railway é alternativa para operação baseada em containers, após estimar consumo real.

## 3. Banco de dados gerenciado

### 3.1 Opções

| Serviço | Referência pública | Avaliação |
|---|---|---|
| Render Postgres | A partir de US$ 6/mês, conforme página de hospedagem. | Menor número de fornecedores e integração direta com app/worker. Validar política de backup, restauração e recuperação pontual do plano escolhido. |
| Supabase Pro | A partir de US$ 25/mês; inclui 8 GB de disco por projeto e backups diários com retenção de 7 dias. | PostgreSQL gerenciado robusto e ferramentas úteis. Pode ser contratado apenas como banco, sem obrigar uso de Auth/Storage. |
| Neon Launch | Preço por uso; exemplo publicado de aproximadamente US$ 16/mês para cenário de MVP, não uma tarifa fixa universal. | Escala a computação conforme uso e oferece branching; validar comportamento de suspensão, conexões e worker persistente. |

Links:
- https://render.com/pricing
- https://supabase.com/pricing
- https://neon.com/pricing

### 3.2 Recomendação

Começar avaliando Render Postgres junto à hospedagem para reduzir operação. Antes de produção, exigir:
- backup automático documentado;
- teste real de restauração;
- retenção suficiente para o risco do negócio;
- criptografia e controle de acesso;
- conexões TLS e pooling quando necessário;
- procedimento de exportação PostgreSQL padrão.

Se o plano inicial não atender recuperação e retenção necessárias, usar Supabase Pro como banco gerenciado separado ou contratar add-on de backup apropriado. Não depender exclusivamente de snapshots sem teste de restauração.

## 4. Armazenamento de fotos e vídeos

**Cloudflare R2 é a opção inicial recomendada para avaliação**, por compatibilidade S3 e ausência de tarifa de egress direto. A partir de 01/01/2027, novas assinaturas pay-as-you-go Standard passam a US$ 0,0185 por GB-mês; a franquia mensal publicada inclui 10 GB de armazenamento, 1 milhão de operações Class A, 10 milhões Class B e egress gratuito.

- Guardar objetos fora do banco relacional.
- Usar buckets privados para originais e URLs assinadas para acesso.
- Separar mídia pública aprovada de arquivos privados e uploads pendentes.
- Aplicar limite de tamanho, validação de tipo real, otimização e remoção de metadados desnecessários.
- Manter cópia/estratégia de recuperação para mídia essencial e política de retenção.

Fonte: https://developers.cloudflare.com/r2/pricing/

## 5. Pagamentos Pix

A contratação depende de conta e análise comercial das proprietárias. O sistema deve integrar via adaptador, sem acoplar o domínio ao PSP.

### 5.1 Asaas

**Pontos favoráveis**
- API documenta cobrança Pix com QR Code e copia-e-cola.
- Webhooks cobrem confirmação, recebimento, estorno, estorno parcial e processamento/negação.
- Eventos são entregues pelo menos uma vez; a aplicação deve deduplicar pelo ID do evento.
- API permite estorno total ou parcial de cobranças Pix.
- Página pública exibe preço promocional de R$ 0,99 por Pix recebido, com preço padrão indicado de R$ 1,99 e promoção por período limitado; confirmar condição efetiva na conta/contrato.

**Ressalva crítica**
- QR Code da cobrança Pix dinâmica comum segue vencimento longo (por padrão, 12 meses após vencimento da cobrança), não sendo equivalente ao bloqueio de 10 minutos do produto.
- A API de QR Code Pix estático permite informar `expirationSeconds`/`expirationDate` e `allowsMultiplePayments=false`. Isso parece permitir QR Code individual com valor fixo e uso único, mas precisa ser comprovado no sandbox, inclusive associação ao pagador, consulta, webhook e expiração efetiva.
- Estorno Pix pode falhar se o saldo disponível for insuficiente; as taxas da cobrança não são devolvidas.

**Avaliação:** candidato principal para prova técnica devido a documentação, preço público e suporte a reembolso parcial, condicionado à validação do QR Code individual de uso único com expiração de 600 segundos.

Fontes:
- https://docs.asaas.com/docs/cobrancas-via-pix
- https://docs.asaas.com/reference/criar-qrcode-estatico
- https://docs.asaas.com/reference/estornar-cobranca
- https://docs.asaas.com/docs/webhook-para-cobrancas
- https://www.asaas.com/precos-e-taxas

### 5.2 Pagar.me

**Pontos favoráveis**
- API Pix documenta `expires_in` em segundos ou `expires_at`, atendendo tecnicamente à validade curta de 600 segundos.
- Tem idempotência por `Idempotency-Key`, com janela documentada de 24 horas em produção.
- Disponibiliza chaves de sandbox e simulador Pix.
- Documenta webhooks e mecanismos de reenvio/consulta de notificações.
- Documentação Pix descreve transferência e estorno, inclusive parcial conforme condições do produto/API.

**Atenções**
- A documentação informa que Pix via API depende de conta transacional em participante direto do arranjo e configuração/afiliação específica.
- Taxas e condições comerciais devem ser cotadas; não assumir preço público único.
- Confirmar no sandbox o fluxo exato de reembolso parcial e os eventos correspondentes para a versão contratada.

**Avaliação:** alternativa técnica muito forte, especialmente se o Asaas não comprovar expiração e uso único em QR Code por reserva.

Fontes:
- https://docs.pagar.me/reference/pix-2
- https://docs.pagar.me/docs/o-que-%C3%A9
- https://docs.pagar.me/docs/webhooks
- https://docs.pagar.me/docs/simulador-pix
- https://docs.pagar.me/docs/pix-1

### 5.3 Mercado Pago

- Documenta Pix com QR Code e Checkout Transparente.
- Documenta uso de `X-Idempotency-Key` na API.
- Não foi comprovado nesta avaliação que a combinação exata de expiração de 10 minutos, consulta de status, reembolso parcial e sandbox atenda a todos os requisitos sem ajustes.
- Manter como terceiro candidato, condicionado a prova técnica e proposta comercial.

Fontes:
- https://www.mercadopago.com.br/developers/pt/docs/checkout-api-orders/payment-integration/websites/pix
- https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/integration-configuration/integrate-pix

### 5.4 Critérios eliminatórios para o PSP

Não contratar antes de comprovar:
1. QR Code/cobrança individual, valor fixo e expiração real em 600 segundos.
2. Consulta server-side do estado da cobrança.
3. Webhook autenticável, com reenvio e identificação única do evento.
4. Idempotência para criação de cobrança e reembolso.
5. Estorno integral e parcial via API, com consulta do estado.
6. Sandbox que simule pagamento, atraso, falha e reembolso.
7. Conciliação e exportação de extrato.
8. Taxas, prazo de liquidação, saldo necessário para reembolso e suporte documentados.

## 6. WhatsApp

**Preferência: WhatsApp Business Platform — Cloud API diretamente pela Meta**, sem BSP intermediário no primeiro momento, se as proprietárias conseguirem administrar a conta e templates.

- Número e WABA pertencem ao negócio.
- Usar API oficial e templates aprovados para confirmações, lembretes e mensagens iniciadas pela empresa.
- Implementar webhooks de status de envio/entrega/falha.
- Marketing deve continuar separado e sujeito a consentimento.
- Avaliar BSP apenas se onboarding, suporte, coexistência do número, gestão de templates ou atendimento compartilhado justificar a taxa adicional.

A Meta cobra conforme categoria, país do destinatário e mensagens entregues; a tarifa muda periodicamente. A estimativa de custo deve usar a tabela oficial vigente no momento da contratação e considerar eventual tarifa do BSP. Não fixar preço de WhatsApp neste documento.

Fontes:
- https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/
- https://developers.facebook.com/docs/whatsapp/api/messages/message-templates/interactive-message-templates/

## 7. E-mail transacional

| Serviço | Plano público consultado | Avaliação |
|---|---|---|
| Resend | Gratuito: 3.000 e-mails/mês, limite de 100/dia. Pro: US$ 20/mês para 50.000 e-mails. | Recomendado para MVP pela simplicidade de integração e webhooks. |
| Postmark | Gratuito para teste: 100/mês. Basic: US$ 15/mês para 10.000; excedente cobrado à parte. | Alternativa forte quando prioridade for entrega e observabilidade transacional. |
| Amazon SES | Essentials divulgado a US$ 0,16 por 1.000 e-mails na faixa inicial. | Custo por volume baixo, porém exige mais configuração e operação de entregabilidade. |

Recomendação: começar com Resend, mantendo adaptador de e-mail e domínio autenticado por SPF, DKIM e DMARC. Postmark como alternativa caso testes de entregabilidade ou suporte justifiquem. Não usar o mesmo fluxo de e-mail transacional para campanhas de marketing.

Fontes:
- https://resend.com/pricing
- https://postmarkapp.com/pricing
- https://aws.amazon.com/ses/pricing/

## 8. Autenticação e códigos OTP

A experiência exige código de uso único por WhatsApp ou e-mail. Não armazenar OTP em texto puro nem criar autenticação improvisada.

**Candidato para avaliação: Twilio Verify**
- Suporta envio de OTP via WhatsApp com remetente WhatsApp Business próprio.
- Também oferece canal de e-mail.
- Preço base divulgado: US$ 0,05 por verificação concluída, além das tarifas de canal aplicáveis. Tarifas variam por país e canal; conferir Brasil e câmbio na contratação.
- Verificar compatibilidade com o fluxo de troca de telefone/e-mail, recuperação de conta, sessões e auditoria exigidos pelo produto.

Alternativa: autenticação gerenciada com adaptador de canal próprio, desde que seja possível usar WhatsApp oficial e e-mail sem construir armazenamento/validação de OTP inseguro. Não presumir que autenticação por SMS equivale a WhatsApp.

Fontes:
- https://www.twilio.com/docs/verify/whatsapp
- https://www.twilio.com/pt-br/verify/pricing

## 9. Domínio, DNS e proteção de borda

- Registrar domínio em nome das proprietárias/empresa responsável. Para domínio brasileiro, avaliar Registro.br: https://registro.br/
- Usar Cloudflare para DNS, TLS/proteção de borda e configuração de segurança, mantendo controle da conta com o negócio: https://www.cloudflare.com/
- Configurar SPF, DKIM e DMARC para e-mail.
- Separar domínio público e subdomínios operacionais (por exemplo, app, admin e links de comunicação) conforme arquitetura final.
- Ativar MFA e recuperação de conta para registrador, DNS e hospedagem.

## 10. Composição recomendada para o MVP

| Camada | Primeira opção | Alternativa |
|---|---|---|
| Web + worker | Render | Railway ou Vercel + worker dedicado |
| PostgreSQL | Render Postgres | Supabase Pro |
| Mídia | Cloudflare R2 | S3 compatível |
| Pix | Asaas, após prova de QR Code único com expiração de 600 s | Pagar.me, com forte aderência técnica à expiração curta |
| WhatsApp transacional | Meta Cloud API direta | BSP oficial após comparar custo/suporte |
| E-mail | Resend | Postmark |
| OTP | Twilio Verify, após cotar custo Brasil | Provedor gerenciado equivalente com WhatsApp + e-mail |
| Domínio/DNS | Registro.br + Cloudflare | Registrar e DNS equivalentes com titularidade do negócio |

Essa é uma composição candidata, não uma ordem de contratação. As contas e os contratos devem ser aprovados pelas proprietárias.

## 11. Estimativa de custos recorrentes

### 11.1 Infraestrutura fixa inicial

- Render: referência de aproximadamente US$ 20/mês para web + worker + Postgres nos menores planos pagos divulgados.
- R2: pode ficar dentro das franquias mensais para volumes modestos; novas contas pay-as-you-go a partir de 2027 têm US$ 0,0185/GB-mês após franquias.
- Resend: pode iniciar no gratuito se volume e limite diário forem suficientes; Pro US$ 20/mês se ultrapassar.
- Domínio: custo anual conforme extensão/registrador.
- WhatsApp, Pix e OTP: custos variáveis por transação, mensagem ou verificação.
- Câmbio, tributos, tráfego, armazenamento adicional, suporte e serviços extras não estão incluídos.

Não declarar custo total fechado até definir volume mensal, quantidade de eventos, ingressos, mensagens, autenticações, tamanho de mídia e contrato do PSP.

## 12. Plano de contratação e prova técnica

1. Proprietárias confirmam titularidade das contas, domínio e responsáveis financeiros.
2. Solicitar propostas comerciais de Asaas e Pagar.me, comparando taxas, liquidação, estorno e suporte.
3. Abrir sandbox dos dois PSPs e provar expiração de 600 segundos, pagamento único, webhook, consulta e reembolso parcial.
4. Criar ambiente de teste de WhatsApp Cloud API com número de negócio e templates.
5. Comparar Resend e Postmark em envio, bounce, webhooks e autenticação de domínio.
6. Validar Twilio Verify com números brasileiros, canal WhatsApp e e-mail, custo total por verificação.
7. Subir aplicação, worker, banco e R2 em homologação; testar backup/restauração.
8. Elaborar orçamento mensal com tráfego e volume realistas e obter aprovação das proprietárias.
9. Só então contratar e habilitar produção.

## 13. Itens que não podem ser decididos pelo fornecedor de software

- Quem será titular das contas e contratos.
- Conta bancária/recebedora e cadastro no PSP.
- Aceite de taxas, prazo de recebimento e saldo para reembolsos.
- Titularidade do número WhatsApp e acesso à WABA.
- Domínio, marca e propriedade de conteúdo.
- Orçamento recorrente, suporte, SLA e responsabilidades de continuidade.

O fornecedor recomenda, integra, documenta e mantém tecnicamente conforme contrato; as decisões comerciais e a titularidade pertencem às proprietárias.

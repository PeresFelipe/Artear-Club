# Artear Club — Guia de Programação para IA

> Instruções obrigatórias para qualquer agente de IA que implemente o Artear Club. Este documento orienta a execução completa, etapa por etapa, com critérios de aceite e limites explícitos.
>
> **Primeira entrega:** protótipo funcional 100% simbólico para validação de produto e UI/UX. Não conectar serviços reais, não movimentar dinheiro e não coletar dados pessoais verdadeiros.
>
> Branch de referência inicial: implementacao/mvp-simbolico-2026-12-31.

## 1. Missão da IA

Construir o Artear Club como uma experiência digital moderna para descobrir, reservar e participar de oficinas e eventos criativos. O produto deve parecer uma marca criativa viva, e não um painel administrativo genérico.

A IA deve:
- Ler a documentação antes de programar e manter consistência com as decisões aprovadas.
- Implementar fluxos completos, não apenas telas decorativas.
- Priorizar experiência móvel sem comprometer desktop.
- Criar identidade visual rica, com imagens, composição editorial, profundidade, movimento e microinterações.
- Preservar acessibilidade, desempenho e clareza.
- Nesta primeira etapa, simular todos os serviços e estados com dados fictícios.
- Não criar regras comerciais novas por conta própria.
- Não afirmar que uma operação simbólica é real.

## 2. Fontes de verdade e ordem de precedência

Antes de alterar código, ler integralmente:
1. ESCOPO-PRODUTO.md — requisitos e decisões funcionais.
2. DIRETRIZES-ESTRATEGICAS-ARTEAR-CLUB.md — contexto e limites de responsabilidade.
3. FLUXOGRAMA-FUNCIONAMENTO.md — jornadas e estados visuais.
4. CONTRATOS-API-E-FLUXOS.md — contratos lógicos propostos.
5. MODELAGEM-DE-DADOS.md — entidades e invariantes.
6. ARQUITETURA-TECNICA.md — arquitetura candidata.
7. INFRAESTRUTURA-E-FORNECEDORES.md — fornecedores avaliados, ainda não contratados.
8. PLANO-DE-IMPLEMENTACAO.md — fases e gates.
9. Este guia.

Se houver contradição:
- Escopo aprovado prevalece sobre conveniência técnica.
- Regras de negócio não podem ser alteradas para facilitar UI.
- Segurança e privacidade prevalecem sobre atalhos.
- Registrar conflito em documentacao/DECISOES-TECNICAS.md e não inventar resposta para decisões comerciais/jurídicas.
- Se duas regras do escopo se contradisserem, parar a parte afetada e apresentar a divergência de forma objetiva.

## 3. Regra absoluta da primeira etapa: tudo simbólico

O primeiro produto executável é um protótipo navegável e interativo, com comportamento simulado.

### 3.1 Permitido

- Dados sintéticos fixos e cenários editáveis de demonstração.
- Repositórios em memória e adaptadores mock.
- Login com código de demonstração exibido na própria interface.
- Eventos, clientes, participantes, reservas, ingressos e pagamentos fictícios.
- Pix ilustrativo, sem QR Code de pagamento válido.
- QR Codes de ingresso fictícios, marcados como inválidos para acesso real.
- Relógio acelerável para simular 10 minutos e uma hora.
- Simulação controlada de sucesso, pendência, falha, expiração e ambiguidade.
- Prévia de WhatsApp e e-mail sem envio.
- Painel de administração alimentado por dados sintéticos.
- Persistência local temporária apenas para preferências não sensíveis da demonstração, se necessária; preferir estado em memória e botão de reiniciar cenário.

### 3.2 Proibido nesta etapa

- Integração com Asaas, Pagar.me, Mercado Pago ou qualquer PSP.
- QR Code Pix real, cobrança, reembolso ou movimentação financeira.
- Envio de OTP por SMS, WhatsApp ou e-mail.
- Envio de mensagens reais ou campanhas.
- Coleta ou armazenamento de CPF, telefone, e-mail, endereço ou nomes verdadeiros.
- Integração com Google, Meta, analytics de terceiros ou serviços externos.
- Uso de credenciais, secrets ou chaves de produção.
- Afirmar que reserva, pagamento, ingresso, check-in ou comunicação têm validade operacional.
- Publicar eventos para venda real.

### 3.3 Aviso obrigatório

Todas as telas devem exibir um aviso persistente e acessível:

**AMBIENTE DE DEMONSTRAÇÃO — DADOS E OPERAÇÕES FICTÍCIOS. NENHUMA COMPRA, COBRANÇA OU RESERVA REAL É REALIZADA.**

Estados de pagamento devem usar rótulos como “Pagamento simulado como aprovado”. QR Code deve ter marca visual “DEMO — NÃO VÁLIDO PARA ENTRADA”. Não usar logotipos oficiais de PSP como se houvesse integração ativa.

## 4. Auditoria antes de programar

O repositório atual deve ser auditado antes de escolher estrutura de código. No momento desta orientação, a branch main contém documentação em documentacao/; não presumir que já exista aplicação, package.json ou estrutura frontend.

A IA deve:
1. Ler a raiz e todas as pastas existentes.
2. Verificar branches, histórico e estado do Git.
3. Confirmar que está na branch de implementação, nunca em main.
4. Detectar convenções existentes antes de criar novas.
5. Registrar a estrutura encontrada.
6. Propor e criar a menor estrutura funcional coerente com a arquitetura.
7. Não copiar arquivos de outro projeto nem importar dependências sem necessidade.

Se o ambiente não permitir checkout, execução local ou testes, declarar exatamente o que não foi possível validar. Nunca inventar evidência.

## 5. Arquitetura da primeira entrega

A primeira entrega pode ser frontend-first, mas deve separar UI, domínio simulado e dados.

Estrutura sugerida, ajustável após auditoria:

- src/app/(publico)/
- src/app/(cliente)/
- src/app/(administracao)/
- src/app/demonstracao/
- src/components/ui/
- src/components/layout/
- src/components/motion/
- src/components/eventos/
- src/components/reservas/
- src/components/ingressos/
- src/components/checkin/
- src/components/administracao/
- src/features/autenticacao/
- src/features/catalogo/
- src/features/checkout/
- src/features/conta/
- src/features/lista-espera/
- src/features/checkin/
- src/features/eventos-admin/
- src/domain/modelos/
- src/domain/regras/
- src/domain/estados/
- src/demo/dados/
- src/demo/cenarios/
- src/demo/relogio/
- src/demo/adaptadores/
- src/hooks/
- src/styles/
- src/lib/
- src/tests/

Regras:
- Componentes visuais não contêm regra financeira ou de capacidade.
- Regras de domínio são funções puras sempre que possível.
- Adaptadores mock implementam interfaces substituíveis por adaptadores reais futuramente.
- A UI consome casos de uso/serviços de demonstração, não manipula diretamente estruturas globais.
- Não construir uma arquitetura de microserviços ou backend real nesta fase.
- Não criar tabelas ou migrations apenas para dar aparência de implementação.

## 6. Direção visual e experiência

### 6.1 Conceito

Criar uma identidade **atelier contemporâneo + experiências criativas**: calor humano, cor, textura, fotografia editorial, composições assimétricas controladas e sensação de descoberta.

Evitar:
- Dashboard SaaS genérico.
- Excesso de caixas iguais e tabelas como tela inicial.
- Visual corporativo frio.
- Gradientes aleatórios em todos os elementos.
- Animação constante sem função.
- Ícones genéricos substituindo fotografias de experiências.
- Textos longos e densos no fluxo de compra.

Buscar:
- Fotografias grandes de oficinas, materiais, mãos trabalhando e resultados artísticos.
- Cards editoriais com hierarquia e recortes variados.
- Paleta quente e expressiva, com base neutra e cores de destaque coerentes com a marca.
- Tipografia com personalidade para títulos e fonte de leitura muito legível.
- Formas orgânicas, etiquetas, carimbos, linhas e detalhes gráficos sutis.
- Superfícies com profundidade, sombra suave, bordas e texturas discretas.
- Espaço em branco generoso e conteúdo fácil de escanear.
- Painel administrativo com visual da mesma marca, mas priorizando eficiência.

A IA deve criar tokens de cor, tipografia, espaçamento, raio, sombra, elevação, movimento e camadas. Não espalhar valores arbitrários de CSS pelos componentes.

### 6.2 Layout responsivo

- Mobile-first, com experiência completa a partir de 360 px de largura.
- Navegação principal simples, com alvos de toque de pelo menos 44 px.
- Checkout em etapas curtas, indicador de progresso e resumo sempre acessível.
- Desktop aproveita espaço com composição editorial, colunas e prévias maiores.
- Painel administrativo deve ter navegação clara e área de trabalho central.
- Não esconder ações críticas em hover; touch e teclado devem ter equivalentes.
- Respeitar safe areas quando houver execução em navegador móvel instalado.

### 6.3 Movimento e microinterações

Usar movimento para orientar, dar feedback e criar personalidade:
- Entrada suave de seções e cards quando aparecem.
- Transições entre etapas do checkout.
- Hover/press com resposta tátil visual.
- Feedback animado para vaga selecionada, pagamento simulado e ingresso revelado.
- Contadores e barras de capacidade com transição curta.
- Modal de confirmação com animação de entrada/saída.
- Estados vazios com pequenas ilustrações ou motion discreto.
- Animações de fundo leves, com baixa frequência e sem competir com conteúdo.

Regras:
- Preferir CSS e a biblioteca Motion para React se a versão e bundle forem adequados.
- Usar SVG para elementos gráficos simples.
- Não usar GIF pesado.
- Evitar animações infinitas em elementos grandes ou muitos elementos simultâneos.
- Respeitar prefers-reduced-motion; fornecer versão sem movimento.
- Não animar conteúdo essencial de forma que atrase leitura ou interação.
- Garantir que a interface permaneça fluida em celulares intermediários.

### 6.4 Acessibilidade

- Contraste WCAG AA para texto e controles.
- Foco visível e navegação completa por teclado.
- Labels, mensagens de erro e estados anunciados por leitores de tela.
- Não depender apenas de cor para indicar sucesso/falha.
- Movimento reduzido respeitado.
- Texto alternativo em imagens relevantes.
- Alvos de toque adequados e ordem de foco lógica.

## 7. Telas obrigatórias da demonstração

### 7.1 Experiência pública
1. **Página inicial:** hero visual forte, próximas experiências, categorias e destaques.
2. **Explorar eventos:** filtros simples, cards editoriais, estado disponível/esgotado.
3. **Detalhe do evento:** galeria, descrição, materiais, duração, local demonstrativo, sessões e preço.
4. **Lista de espera:** explicação simples e adesão simulada.
5. **Login demonstrativo:** escolher canal e visualizar OTP fictício.
6. **Checkout:** quantidade, dados sintéticos por participante, validações e resumo.
7. **Pagamento demonstrativo:** Pix ilustrativo e painel de cenários.
8. **Confirmação:** animação de sucesso, ingressos fictícios e próximos passos.

### 7.2 Conta do cliente
1. Visão geral com próximas experiências.
2. Ingressos e QR Codes fictícios.
3. Histórico de compras e estados simulados.
4. Cancelamento demonstrativo.
5. Substituição de participante demonstrativa.
6. Preferências de comunicação e perfil com dados fictícios.
7. Sessões/dispositivos demonstrativos.

### 7.3 Administração
1. Visão geral operacional com indicadores sintéticos.
2. Lista e criação de eventos.
3. Editor visual por blocos e prévia responsiva.
4. Gestão de sessões, preço e capacidade.
5. Reservas e participantes fictícios.
6. Pagamentos e reconciliação simulados.
7. Lista de espera.
8. Check-in demonstrativo.
9. Relatórios com dados sintéticos.
10. Configurações e usuários/permissões simulados.

### 7.4 Ferramentas de demonstração

Criar uma área de controle de cenários, visível apenas no modo demo:
- Reiniciar dados.
- Alternar somente entre Cliente e Administrativo (proprietárias); manter gestão financeira, relatórios e check-in dentro do Administrativo.
- Acelerar/pausar relógio.
- Definir pagamento aprovado, pendente, falho, expirado ou inconclusivo.
- Abrir/fechar vagas.
- Criar e expirar oferta de lista de espera.
- Simular QR válido, inválido, cancelado e já utilizado.
- Restaurar cenário padrão.

Esses controles não podem existir habilitados em produção. A arquitetura deve permitir removê-los por build flag e garantir que o modo demo não seja confundido com ambiente real.

## 8. Sequência obrigatória de programação

A IA deve executar na ordem abaixo e concluir os critérios de aceite de cada etapa antes de avançar.

### Etapa 1 — Fundação visual
- Criar aplicação e roteamento.
- Definir tokens de design.
- Criar layout responsivo, tipografia, botões, campos, cards, badges, modais e navegação.
- Adicionar aviso de demonstração persistente.
- Criar estados de loading, vazio, erro e sucesso.
- Testar 360 px, 768 px, 1024 px e desktop amplo.

**Aceite:** identidade consistente, responsiva e acessível; nenhum fluxo de negócio ainda necessário.

### Etapa 2 — Catálogo e detalhe de evento
- Criar dados sintéticos de pelo menos seis experiências diferentes.
- Criar página inicial e exploração com composições visuais variadas.
- Criar detalhe com galeria, sessões, preço, capacidade e regras.
- Implementar filtros e navegação.

**Aceite:** cliente consegue explorar, comparar e abrir detalhes; esgotado/encerrado ficam claros.

### Etapa 3 — Autenticação demonstrativa e conta
- Criar fluxo de OTP fictício.
- Simular sessão e troca de papel no painel de demonstração.
- Criar perfil e histórico com dados sintéticos.
- Criar revogação de sessão simulada.

**Aceite:** nenhuma mensagem externa enviada; acesso e estados visuais funcionam.

### Etapa 4 — Checkout e validação simbólica
- Criar formulário de participantes com validação de campos.
- Usar dados de teste claramente sintéticos; não pedir CPF real.
- Simular validação de CPF por cenários predefinidos, sem processar documentos verdadeiros.
- Validar idade 18+ na data da sessão com datas sintéticas.
- Validar quantidade e capacidade.
- Criar resumo e progressão por etapas.

**Aceite:** erros aparecem junto ao campo, foco é movido para o primeiro erro e usuário consegue corrigir sem perder dados.

### Etapa 5 — Reserva e relógio de demonstração
- Criar motor de estado local para reserva temporária.
- Simular 10 minutos com relógio controlável.
- Exibir contagem regressiva e aviso de expiração.
- Permitir pausar/acelerar apenas no painel de cenários.
- Liberar vagas simuladas quando cenário confirma não pagamento terminal.

**Aceite:** expiração é reproduzível, explicável e não altera dados externos.

### Etapa 6 — Pagamento simbólico
- Criar tela Pix ilustrativa sem QR válido.
- Disponibilizar controles de pagamento aprovado, pendente, falho, expirado e inconclusivo.
- Modelar estados e transições conforme documentação.
- Simular webhook e consulta como eventos internos fictícios.
- Impedir que qualquer callback de UI se apresente como integração PSP real.

**Aceite:** cada cenário leva a estado correto; pagamento pendente não confirma; inconclusivo não libera capacidade sem ação de reconciliação simulada.

### Etapa 7 — Ingressos e conta
- Gerar ingresso visual individual por participante.
- Gerar QR de demonstração com payload fictício sem PII.
- Marcar QR com texto e selo DEMO — NÃO VÁLIDO PARA ENTRADA.
- Criar área do cliente, histórico e detalhes.
- Simular cancelamento parcial e substituição, revogando QR anterior.

**Aceite:** cada participante recebe ingresso individual; histórico e estados atualizam de forma coerente.

### Etapa 8 — Lista de espera
- Criar fila FIFO e entradas duplicadas bloqueadas.
- Simular abertura de vagas e ofertas.
- Implementar relógio de uma hora acelerável.
- Manter cliente na fila após perder a janela.
- Simular rodadas e reentrada no fim.

**Aceite:** ordem e regras correspondem ao fluxograma; não reservar vaga nem cobrar ao criar oferta.

### Etapa 9 — Administração e editor visual
- Criar painel com indicadores e navegação.
- Criar CRUD de evento e sessão em memória.
- Criar editor de blocos com texto, imagem, galeria, chamada, detalhes, parceiro e botão de ação.
- Permitir prévia desktop/mobile.
- Simular duplicação sem dados transacionais.
- Bloquear campos materiais depois de uma venda simulada e permitir correção textual auditada.

**Aceite:** proprietária consegue montar, pré-visualizar, duplicar e publicar evento demonstrativo sem intervenção técnica.

### Etapa 10 — Check-in e operação
- Criar interface de check-in com scanner visual/campo para código fictício.
- Simular QR válido, desconhecido, cancelado, substituído e já utilizado.
- Registrar apenas um check-in aceito por ingresso.
- Criar painel de presença e busca por participante fictício.

**Aceite:** todos os cenários de validação são demonstráveis; nenhum QR funciona fora do protótipo.

### Etapa 11 — Polimento, movimento e validação
- Refinar transições, animações, feedback, skeletons e estados vazios.
- Testar reduced motion, teclado e leitor de tela.
- Testar responsividade e performance.
- Executar jornadas completas com cenários diferentes.
- Corrigir inconsistências visuais e funcionais.
- Documentar limitações e evidências.

**Aceite:** fluxo ponta a ponta funciona em celular e desktop; cada ação tem feedback; não há integração real nem dados pessoais reais.

## 9. Regras de domínio para a demonstração

- Uma reserva corresponde a uma sessão de evento.
- Um ingresso por participante.
- Máximo padrão de cinco ingressos por compra, configurável no cenário.
- Todos os participantes devem ter 18 anos completos na data do evento.
- Hold demonstrativo de 10 minutos.
- Uma oferta de lista de espera vale para um ingresso e uma hora simulada.
- Lista de espera FIFO, privada e sem posição/tamanho exibidos.
- Cancelamento individual não cancela os demais ingressos.
- Após check-in, auto cancelamento fica indisponível.
- Substituição invalida o QR anterior.
- Publicação e edição de evento são simuladas.
- Depois da primeira venda simulada, somente correção textual não material é permitida no fluxo normal.
- Duplicação de evento não copia reservas, pagamentos, participantes, ingressos ou check-ins.

## 10. Padrões de qualidade de código

- TypeScript strict e tipos explícitos nos limites de módulo.
- Componentes pequenos, com responsabilidade clara.
- Hooks e estado compartilhado apenas quando necessário.
- Funções de domínio puras e testáveis.
- Nomes, comentários, documentação e commits em português do Brasil; nomes de APIs externas podem manter convenção original.
- Evitar abstrações prematuras, duplicação de regras e componentes monolíticos.
- Validar entradas com schemas no limite.
- Tratar estados assíncronos, erro e cancelamento de ação.
- Não usar any sem justificativa registrada.
- Não desabilitar lint, tipos ou testes para fazer build passar.
- Não introduzir dependência sem explicar valor, custo de bundle e alternativa.
- Não colocar lógica de negócio dentro de animações ou componentes visuais.

## 11. Testes obrigatórios na etapa simbólica

- Fluxo de compra completo, da descoberta ao ingresso.
- Idade mínima: antes e no dia de completar 18 anos.
- Capacidade disponível, esgotada e última vaga concorrente simulada.
- Pagamento aprovado, pendente, falho, expirado e inconclusivo.
- Expiração de 10 minutos e retomada de estado.
- Cancelamento de um ingresso mantendo os demais.
- Substituição e invalidação de QR anterior.
- Lista FIFO, uma hora, expiração e rodada posterior.
- Check-in válido, inválido, duplicado, cancelado e substituído.
- Duplicação de evento sem dados transacionais.
- Trava de campos materiais após primeira venda.
- Responsividade, teclado, contraste e reduced motion.
- Reinicialização dos dados demo.

## 12. Regras de UI/UX e movimento

- Usar uma linguagem visual coerente e reconhecível em todas as áreas.
- Criar pelo menos três famílias de composição de cards para evitar repetição.
- Priorizar imagem, título, data, preço e CTA na hierarquia dos eventos.
- Mostrar progresso no checkout e reduzir distrações durante preenchimento.
- Usar feedback animado curto para ações, sem bloquear interação.
- Animar números apenas quando a mudança tiver significado.
- Usar transições de 160–320 ms para interações comuns como ponto de partida; ajustar por contexto e acessibilidade.
- Respeitar prefers-reduced-motion e permitir desativar efeitos decorativos.
- Não usar parallax agressivo, autoplay de vídeo com som, flashes ou movimento contínuo excessivo.
- Garantir que a interface permaneça utilizável com animações desativadas.
- Nunca usar cor isolada para comunicar estado; combinar texto, ícone e cor.
- Incluir estados de foco, hover, pressionado, desabilitado, carregando, erro e sucesso.

## 13. Entregáveis que a IA deve produzir

1. Aplicação de demonstração navegável.
2. Sistema visual/tokens documentados.
3. Componentes reutilizáveis e padrões de movimento.
4. Dados e adaptadores de demonstração.
5. Testes unitários, integração local e E2E aplicáveis ao protótipo.
6. Guia de execução local e reinicialização de cenários.
7. Matriz de cenários testados e evidências.
8. Lista de limitações conhecidas.
9. Atualização dos documentos quando uma decisão de produto mudar — nunca alterar regra silenciosamente.

## 14. Critérios de conclusão da primeira etapa

A primeira etapa só está concluída quando:
- Todos os fluxos principais do fluxograma podem ser percorridos.
- As telas públicas, cliente e administração estão navegáveis.
- Os cenários de pagamento, espera, cancelamento e check-in podem ser simulados.
- O design é moderno, rico em elementos visuais e movimento intencional.
- Mobile e desktop foram validados.
- Acessibilidade e reduced motion foram testados.
- Todos os dados são fictícios.
- Nenhum serviço externo é chamado.
- Aviso de demonstração permanece visível.
- Não existe possibilidade de confundir o protótipo com operação real.

## 15. Protocolo de trabalho da IA

Para cada etapa:
1. Ler os documentos e o código relacionado.
2. Declarar objetivo e arquivos que serão afetados.
3. Implementar a menor fatia vertical completa.
4. Rodar lint, tipos, testes e build disponíveis.
5. Corrigir falhas causadas pela alteração.
6. Testar manualmente a jornada visual em viewport móvel e desktop quando possível.
7. Atualizar documentação e evidências.
8. Revisar diff procurando regressões, dados reais, segredos e escopo indevido.
9. Commit em português do Brasil.
10. Só avançar quando os critérios de aceite forem cumpridos.

Ao reportar:
- Separar concluído, testado, não testado e bloqueado.
- Informar comandos executados e resultados reais.
- Não dizer “validado” se só houve leitura estática.
- Não criar PR/merge sem instrução explícita.
- Não alterar main diretamente.
- Não ativar GitHub Actions ou deploy de produção sem autorização.

## 16. Comando de início para a IA

**Comece pela Etapa 1 e siga sequencialmente até a Etapa 11, sem pedir aprovação a cada pequena tarefa.** Antes de programar, audite o repositório e confirme a branch. Construa primeiro a experiência simbólica completa, com dados sintéticos e adaptadores mock. Não conecte provedores reais, não faça deploy de produção e não use dados pessoais verdadeiros. Preserve todas as regras do escopo e apresente o resultado somente com evidências verificáveis.

# Artear Club — Validação do protótipo simbólico

## 1. Entrega implementada nesta etapa

| Etapa do Guia de Programação | Estado de implementação |
|---|---|
| 1. Fundação visual | Aviso persistente, tokens e componentes reutilizáveis, responsividade, foco visível e respeito a movimento reduzido. |
| 2. Catálogo e detalhes | Catálogo inicial de seis experiências, filtros, disponibilidade, detalhe, checkout e espera. |
| 3. Autenticação e conta demo | Código fictício 246810, seletor de papéis, conta, histórico, sessões locais e preferências. |
| 4. Checkout | Quantidade até cinco, capacidade e maioridade por perfis de teste; sem coleta de PII. |
| 5. Reserva e relógio | Hold demonstrativo de 10 minutos, relógio pausável e velocidade 1×/10×/60×; expiração vai para reconciliação. |
| 6. Pagamento fake | Cinco estados, QR ilustrativo inválido, confirmação somente no cenário aprovado e reconciliação manual simulada. |
| 7. Ingressos e conta | Um ingresso por participante, códigos sem PII, cancelamento parcial, reembolso fictício e substituição com revogação do código anterior. |
| 8. Lista de espera | FIFO privado, bloqueio de inscrição duplicada do mesmo perfil, oferta de uma hora e manutenção da entrada após expiração. |
| 9. Administração e editor | Painel, relatórios sintéticos, criação/duplicação, blocos de conteúdo, prévia desktop/mobile e trava material após venda fictícia. |
| 10. Check-in | Leitor manual de código, cenários válido/desconhecido/cancelado/substituído/utilizado e registro único. |
| 11. Polimento e validação | Animação moderada, foco, layout responsivo, aviso persistente, testes unitários de domínio e documentação das limitações. |

## 2. Como executar os cenários

1. Iniciar com \`pnpm install\` e \`pnpm dev\`.
2. Abrir \`/experiencias\`, escolher uma experiência disponível e seguir para o checkout.
3. No checkout, escolher adulto fictício ou menor fictício para observar a regra 18+.
4. Criar reserva e, na tela de pagamento, selecionar um dos cinco estados.
5. Para testar expiração, abrir \`/demonstracao\`, acelerar o relógio para 60× e voltar à reserva; resolver a reconciliação pelo painel.
6. Após aprovação simulada, consultar os tickets em \`/minha-conta\` e abrir \`/admin/checkin\`.
7. Para a lista, abrir uma experiência esgotada, inscrever o perfil cliente, usar o laboratório para ofertar vagas e avançar o relógio.
8. Para administrar eventos, entrar em \`/login\` como Proprietária usando o código fictício visível e abrir \`/admin/eventos\`.
9. Reiniciar o cenário em \`/demonstracao\` para restaurar os dados sintéticos.

## 3. Testes automatizados

Foi incluído \`src/domain/demonstracao.test.ts\` com casos de:
- aniversário de 18 anos e bloqueio de menor;
- limite máximo e capacidade insuficiente;
- um participante por ingresso;
- valores em centavos e estados de pagamento;
- retenção de capacidade na reconciliação e liberação após falha;
- expiração de hold e oferta de espera;
- ordenação FIFO;
- janela de cancelamento e bloqueio após check-in;
- trava de campos materiais depois da primeira venda.

O repositório também mantém a suíte existente de catálogo e formatação.

## 4. Evidência de execução e limites

O ambiente de execução desta tarefa não conseguiu resolver \`github.com\` para clonar o repositório. Por isso, não foi possível executar localmente \`pnpm lint\`, \`pnpm typecheck\`, \`pnpm test\`, \`pnpm build\`, abrir o navegador ou produzir capturas reais em larguras 360, 768, 1024 e 1440 px.

O workflow \`.github/workflows/validacao.yml\` está configurado para executar lint, TypeScript, Vitest e build em pushes na \`main\`. O resultado do workflow precisa ser consultado após o commit; a existência da configuração não é prova de sucesso.

## 5. Pendências explícitas

- Confirmar o resultado efetivo do GitHub Actions e corrigir erros encontrados.
- Fazer QA visual real em Android/WebView e desktop, teclado, leitor de tela e contraste WCAG AA.
- Expandir testes de concorrência de última vaga e de transições de webhook fora de ordem.
- Fazer upload/seleção real de mídias somente após definir armazenamento privado, autorização e direitos de uso.
- Implementar persistência, API, worker, autenticação real e integrações somente após aprovação dos pré-requisitos, contratos e fornecedores documentados.
- Não habilitar venda, cobrança, mensagens ou check-in operacional nesta fase.

# Instruções para agentes de desenvolvimento

## Antes de alterar
- Leia `documentacao/ESCOPO-PRODUTO.md`, `documentacao/ARQUITETURA-TECNICA.md`, `documentacao/FLUXOGRAMA-FUNCIONAMENTO.md` e `documentacao/GUIA-DE-PROGRAMACAO-IA.md`.
- O escopo aprovado é a fonte de verdade funcional; registre conflitos sem inventar decisões.
- Trabalhe em branch de implementação, nunca diretamente em `main`.

## Padrões
- TypeScript strict; evite `any`, coerções e duplicação de regras.
- Componentes visuais em `src/components`; regras e tipos de domínio em `src/domain`; conteúdo fictício em `src/data`.
- Mantenha componentes pequenos e acessíveis. Não coloque regras de domínio dentro de componentes visuais.
- Nomes, comentários e commits em português do Brasil, exceto APIs e convenções obrigatórias do ecossistema.
- Não adicione dependências sem justificar benefício, custo e alternativa.
- Não introduza backend, banco ou integrações externas na primeira etapa simbólica.

## Segurança da demonstração
- Use exclusivamente dados sintéticos.
- Não solicite nem armazene CPF, telefone, e-mail, endereço ou nomes verdadeiros.
- Não gere Pix real, não envie mensagens e não conecte PSP, Meta, e-mail ou analytics.
- Deixe explícito que pagamentos, reservas, ingressos e check-ins são fictícios.

## Validação
- Execute `pnpm lint`, `pnpm typecheck` e `pnpm build` antes de concluir.
- Teste teclado, foco, contraste, reduced motion e larguras de 360, 768, 1024 e 1440 px.
- Informe com precisão o que foi executado e o que não pôde ser verificado.

# Organização do projeto

Este documento descreve a organização **implementada** no protótipo simbólico do Artear Club e as convenções para sua evolução. A estrutura foi conferida em 02/01/2027 contra os arquivos do repositório.

## Stack atual

- Next.js 16 com App Router, React 19 e TypeScript 5 em modo `strict`.
- pnpm como gerenciador de pacotes; versões do runtime e do gerenciador estão declaradas em `package.json`.
- CSS próprio para estilos globais e tokens, sem biblioteca de componentes ou dependência de backend.
- Vitest para testes unitários de módulos e Playwright para jornadas de navegador.
- ESLint com as configurações de Core Web Vitals e TypeScript do Next.js.

O produto neste estágio é uma demonstração frontend. Estado e operações são locais e fictícios; esta organização não implica persistência, API ou integrações externas.

## Estrutura atual

```text
.
├── documentacao/            # Escopo, arquitetura, fluxos, decisões e guias
├── e2e/                     # Jornadas automatizadas de navegador
├── public/
│   └── images/              # Imagens servidas estaticamente
├── src/
│   ├── app/                 # Rotas, layouts e estados especiais do App Router
│   │   ├── admin/           # Rotas administrativas
│   │   ├── experiencias/    # Catálogo e detalhes
│   │   └── ...              # Checkout, conta, pagamento e demais rotas
│   ├── components/          # Componentes visuais compartilhados e de demonstração
│   │   └── demo/            # Telas e controles específicos do laboratório demo
│   ├── data/                # Conteúdo fictício do catálogo
│   ├── demo/                # Estado, contexto e dados do simulador
│   ├── domain/              # Tipos, regras puras e formatação do domínio
│   └── styles/              # Tokens de design
├── eslint.config.mjs        # Configuração ESLint
├── next.config.ts           # Configuração Next.js
├── package.json             # Scripts, dependências e requisitos de ambiente
├── playwright.config.ts     # Configuração E2E
├── tsconfig.json            # TypeScript strict e alias @/* para src/*
└── vitest.config.ts         # Configuração de testes unitários
```

Arquivos `*.test.ts` ficam próximos ao módulo que verificam. `src/app` contém roteamento e composição de páginas; os componentes e regras reutilizáveis permanecem fora das rotas.

## Responsabilidade por pasta

| Local | Coloque aqui | Evite colocar aqui |
|---|---|---|
| `src/app` | `page.tsx`, layouts, rotas dinâmicas, loading, error e not-found; composição da página | Regras de capacidade, pagamento ou transição de estados |
| `src/components` | Interface acessível e componentes visuais | Acesso direto a dados de catálogo ou decisões de domínio duplicadas |
| `src/components/demo` | Controles e telas acoplados aos cenários fictícios | Recursos que pareçam integrações reais |
| `src/domain` | Tipos e funções determinísticas/puras que representam regras do produto | React, APIs de navegador ou dependências de UI |
| `src/data` | Conteúdo estático e sintético consumido pela aplicação | Dados pessoais reais ou estado mutável de sessão |
| `src/demo` | Contexto e estado efêmero necessário para encenar jornadas | Persistência ou comunicação externa |
| `src/styles` | Tokens compartilhados de cor, tipografia, espaçamento e superfícies | Regras específicas de uma única tela |
| `public` | Arquivos estáticos referenciados pela interface | Código-fonte ou dados transacionais |
| `e2e` | Jornadas observadas via navegador | Testes unitários de funções puras |
| `documentacao` | Requisitos, decisões, arquitetura e evidências | Configurações executáveis da aplicação |

## Convenções de dependência

- Rotas podem compor componentes e chamar funções de domínio; domínio não depende de componentes nem de Next.js.
- Componentes recebem dados e callbacks por props ou pelo contexto demo onde isso já é parte do simulador; regras invariantes ficam em `src/domain`.
- `src/data` é conteúdo inicial. Alterações de cenário durante uma sessão pertencem ao estado de `src/demo`.
- Use o alias `@/` para imports de `src` quando isso tornar o caminho mais legível; mantenha imports relativos curtos quando forem locais.
- Mantenha TypeScript strict, evite `any` e mantenha testes junto ao módulo. Nomes e documentação em português do Brasil, preservando convenções requeridas pelas ferramentas.
- Preserve dados exclusivamente sintéticos e o aviso de demonstração em todas as jornadas.

## Evolução da estrutura

O guia de programação lista `features`, `components/ui`, grupos de rotas e outras pastas como **estrutura sugerida**. Elas não existem hoje e não são necessárias para o tamanho atual do protótipo. A estrutura implementada mantém separação suficiente sem diretórios vazios ou movimentação em massa.

Ao crescer, extraia uma pasta por capacidade quando houver mais de uma rota, estado, componente e regra que evoluam juntos. Uma convenção possível nesse momento é `src/features/<capacidade>/` para orquestração de uma funcionalidade, mantendo regras puras em `src/domain` e rotas Next.js em `src/app`. Só crie subpastas de UI, hooks ou lib quando houver mais de um consumidor ou responsabilidade real. Registre antes qualquer mudança de fronteira que conflite com o escopo.

Grupos de rotas `(publico)`, `(cliente)` e `(administracao)` podem ser considerados quando layouts ou políticas de navegação diferentes justificarem a mudança; os nomes dos grupos não alteram os caminhos públicos. A arquitetura modular com banco, worker e adaptadores descrita em `ARQUITETURA-TECNICA.md` é uma direção futura, não parte deste protótipo.

## Configuração e comandos

Os scripts ficam em `package.json`: `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` e `pnpm build`. Os arquivos `vitest.config.ts`, `playwright.config.ts` e `eslint.config.mjs` definem as ferramentas correspondentes. Não adicione dependências ou camadas arquiteturais sem necessidade concreta e justificativa.

## Referências

- [Escopo do produto](./ESCOPO-PRODUTO.md)
- [Arquitetura técnica](./ARQUITETURA-TECNICA.md)
- [Fluxograma de funcionamento](./FLUXOGRAMA-FUNCIONAMENTO.md)
- [Guia de programação para IA](./GUIA-DE-PROGRAMACAO-IA.md)
- [README](../README.md)

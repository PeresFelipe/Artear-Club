# Artear Club

Aplicação web para descoberta e gestão de experiências criativas.

## Estado atual

Primeira etapa: fundação visual e protótipo simbólico. Todos os dados e operações são fictícios. Não há cobrança, reserva comercial, envio de mensagens ou validação de ingresso real.

## Requisitos

- Node.js 24 ou superior
- pnpm 12 ou superior

## Desenvolvimento local

```bash
corepack enable
pnpm install
pnpm dev
```

Acesse http://localhost:3000.

## Verificações

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Estrutura

- `src/app`: rotas, layout, estados de carregamento/erro e estilos globais.
- `src/components`: componentes de interface.
- `src/data`: conteúdo sintético da demonstração.
- `src/domain`: tipos e regras puras de domínio.
- `documentacao`: requisitos, arquitetura e fluxos do produto.

## Aviso

**AMBIENTE DE DEMONSTRAÇÃO — DADOS E OPERAÇÕES FICTÍCIOS. NENHUMA COMPRA, COBRANÇA OU RESERVA REAL É REALIZADA.**

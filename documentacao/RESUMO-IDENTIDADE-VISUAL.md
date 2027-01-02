# Resumo da Aplicação da Identidade Visual — Artear Club

Data: 01/01/2027  
Branch: `identidade-visual/artear-club`  
Responsável: Felipe Peres

## 1. Objetivo

Aplicar a identidade visual oficial do **Artear Club** (com base nas 103 referências analisadas em `Plano Artear`) na interface do protótipo simbólico, sem alterar regras de negócio, dados sintéticos, avisos de demonstração ou fluxos funcionais.

## 2. O que foi feito

### 2.1 Tokens centrais e tipografia
- Criado [src/styles/tokens.css](../src/styles/tokens.css) como fonte única de verdade para:
  - paleta oficial (rosé suave `#fff0f7`, creme quente `#fff3e6`, pink vivo `#ff2d8e`, laranja energia `#ff6a00`, amarelo solar `#ffd600`, lilás criativo `#8a5cf6`, ciano vibrante `#00b7f5`, verde folha `#22c55e`, menta fresca `#7ee7c1` e tinta espresso `#1f181b`);
  - variantes escurecidas acessíveis para contraste WCAG AA (`#c41266`, `#9c0d52`, `#b54500`, `#6432d4`, `#006a91`, `#166534`);
  - estados semânticos (sucesso, alerta, erro, informativo);
  - escala de espaçamentos, raios, sombras *offset* estilo sticker, movimento e camadas (`z-index`).
- Atualizado [src/app/layout.tsx](../src/app/layout.tsx) carregando **Fraunces** (display) e **Plus Jakarta Sans** (interface/leitura) via `next/font/google`, e `themeColor: "#fff0f7"`.
- Atualizado [src/app/icon.svg](../src/app/icon.svg) com o novo favicon da marca (pink, laranja e amarelo).

### 2.2 Imagens otimizadas em `public/images/`
Todas as imagens foram copiadas e otimizadas sem alterar os arquivos originais em `Plano Artear`:
- **Logos com fundo externo transparente:** `logo-artear-club.png` (`19.jpg`) e `logo-artear.png` (`3.png`).
- **Hero e experiências:** `foto-hero-tela.jpg` (`19.png`), `foto-materiais-tintas.jpg` (`20.png`), `foto-materiais-pinceis.jpg` (`18.png`), `foto-encontro-mesa.jpg` (`5.png`) e `foto-encontro-tacas.jpg` (`60.png`, com moldura laranja recortada).
- **Fundadoras juntas (mural):** `foto-donas-pintando.jpg` (`17.png`), `foto-donas-abraco.jpg` (`21.png`), `foto-donas-pose-1.jpg` (`22.png`, número `22` recortado) e `foto-donas-pose-2.jpg` (`23.png`, número `23` recortado).
- **Fundadoras individuais:** `dona-giulia.jpg` (`45.png`), `dona-bella.jpg` (`46.png`) e `dona-kamila.jpg` (`47.png`), recortadas sem o selo *"Postado"* e sem numeração de página.

### 2.3 Telas e componentes atualizados
- [src/app/globals.css](../src/app/globals.css): reescrito usando apenas tokens de `tokens.css` para páginas públicas, modal, estados de carregamento/erro e todas as telas de demonstração, conta, administração e check-in.
- [src/components/ilustracao-experiencia.tsx](../src/components/ilustracao-experiencia.tsx): exibe fotografias reais mapeadas por experiência, mantendo fallback gráfico nas cores da marca.
- [src/components/pagina-inicial.tsx](../src/components/pagina-inicial.tsx): hero com `logo-artear-club.png` e colagem Polaroid, faixa manifesto em xadrez amarelo, cards com fotos reais e nova seção **"As pessoas por trás do Artear"** (4 fotos juntas + 3 cartões individuais com `object-fit: contain` para preservar todos os textos laterais).
- [src/components/explorar-experiencias.tsx](../src/components/explorar-experiencias.tsx), [src/components/detalhe-experiencia.tsx](../src/components/detalhe-experiencia.tsx) e [src/components/demo/elementos.tsx](../src/components/demo/elementos.tsx): integrados com fotos reais e logo `logo-artear.png`.

### 2.4 Documentação do sistema visual
- Criado [DESIGN.md](../DESIGN.md) refletindo exatamente os tokens, paleta (hex e uso), tipografia, espaçamentos, componentes/estados, regras de uso de imagens/ícones e exemplos do que fazer e do que evitar.

## 3. Validações realizadas

- `eslint .`: passou sem erros nem avisos (`exit 0`).
- `vitest run`: **46/46 testes aprovados** em 3 arquivos (`src/data/experiencias.test.ts`, `src/domain/formatacao.test.ts`, `src/domain/demonstracao.test.ts`).
- `next build`: compilação bem-sucedida (`Compiled successfully in 981ms`) com `Fraunces` e `Plus Jakarta Sans`.
- `tsc --noEmit`: **0 erros em `src/`**. Erro restrito aos pacotes ausentes `@playwright/test` e `@axe-core/playwright` em `playwright.config.ts` e `e2e/jornadas.spec.ts`.
- **Conferência visual (desktop `1280×800` e mobile `390×844`):** validado nas rotas `/`, `/experiencias`, `/experiencias/ceramica-manual` e `/login` (HTTP `200`, `0` imagens quebradas, `0` erros de console e `0` overflow horizontal).

### Ajustes pós-inspeção visual
- Remoção do fundo branco externo de `logo-artear.png` e `logo-artear-club.png` (transparência real).
- Ajuste dos cartões individuais das fundadoras para `object-fit: contain` com fundo na cor de cada cartão, evitando corte nos textos de `dona-giulia.jpg`.
- Recorte de `foto-donas-pose-1.jpg` e `foto-donas-pose-2.jpg` para remover os números de página no canto inferior direito.
- Ajuste do sublinhado de `"Conheça quem faz ↓"` no mobile (`align-self: flex-start`).

## 4. Pendências

- Instalar `@playwright/test` e `@axe-core/playwright` no ambiente local (`pnpm install`) para concluir a etapa de checagem de tipos do `next build` e executar a suíte E2E (`pnpm test:e2e`).
- Revisar e integrar o PR desta branch em `main` quando desejar.

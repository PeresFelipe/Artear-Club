# DESIGN.md — Identidade Visual do Artear Club

Este documento descreve **exatamente** o sistema visual implementado no código do Artear Club (`src/styles/tokens.css`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/` e `public/images/`).

---

## 1. Conceito visual

O **Artear Club** adota uma linguagem de **atelier pop-afetivo e vibrante**: solar, acolhedora, comunitária e autêntica — fugindo de estéticas frias ou genéricas de SaaS.

Principais pilares:
- **Bases claras e quentes:** fundo principal em rosé suave (`#fff0f7`), superfícies alternadas em creme quente (`#fff3e6`) e cartões em branco quente (`#fffcfa`).
- **Energia de cor controlada:** pink vivo, laranja energia, amarelo solar, lilás criativo, azul celeste (ciano vibrante) e verde folha aparecem em destaques, selos, sombras deslocadas (*offset*), faixas em xadrez suave e estados visuais.
- **Estilo sticker / Polaroid:** contornos escuros (`2px solid var(--texto-principal)`), cantos generosos e sombras sólidas deslocadas que remetem a colagens, adesivos e encontros manuais.
- **Acessibilidade em primeiro lugar:** textos sempre em tinta espresso de alto contraste (`#1f181b`) ou tons escurecidos aprovados para WCAG AA quando há texto branco sobre cor de destaque.

---

## 2. Paleta de cores (`src/styles/tokens.css`)

### 2.1 Primitivas da marca

| Token | Hex | Função |
|---|---|---|
| `--cor-pink-vivo` | `#ff2d8e` | Acento principal da marca, sombras *offset*, pontos de etiqueta |
| `--cor-pink-escuro` | `#c41266` | Botões primários, links ativos e destaques com texto branco (AA) |
| `--cor-pink-profundo` | `#9c0d52` | Hover de botão primário e texto de erro/perigo |
| `--cor-laranja-energia` | `#ff6a00` | Fundo da faixa de convite, sombras *offset*, detalhes vibrantes |
| `--cor-laranja-texto` | `#b54500` | Texto acessível quando necessário sobre fundo claro |
| `--cor-amarelo-solar` | `#ffd600` | Faixa manifesto, carimbos, selos e destaque de seleção (sempre com tinta escura) |
| `--cor-amarelo-suave` | `#fff4b8` | Fundo de estados pendentes/alerta |
| `--cor-verde-folha` | `#22c55e` | Borda de sucesso e acento natural |
| `--cor-verde-texto` | `#166534` | Texto de confirmação/vaga disponível (AA) |
| `--cor-verde-suave` | `#e3f9ec` | Fundo de mensagens e badges de sucesso |
| `--cor-menta-fresca` | `#7ee7c1` | Acento suave complementar |
| `--cor-lilas-criativo` | `#8a5cf6` | Sombras *offset*, avatares, detalhes criativos |
| `--cor-lilas-escuro` | `#6432d4` | Texto/botão criativo acessível com branco |
| `--cor-lilas-suave` | `#efe8ff` | Fundo do cabeçalho da página Explorar |
| `--cor-azul-celeste` | `#00b7f5` | Ciano vibrante da marca, sombras *offset*, detalhes gráficos |
| `--cor-azul-escuro` | `#006a91` | Anel de foco (`--foco`) e texto informativo (AA) |
| `--cor-azul-suave` | `#e0f6ff` | Fundo de status informativo (`utilizado`) |
| `--cor-rose-claro` | `#ffd6e7` | Fundo de etiquetas/sobretítulos e hover de filtros |
| `--cor-rose-fundo` | `#fff0f7` | Fundo global das páginas (combina exatamente com o fundo de `logo-artear-club.png`) |
| `--cor-creme-quente` | `#fff3e6` | Seção das fundadoras, resumos, blocos de apoio e campos desabilitados |
| `--cor-papel` | `#fffcfa` | Superfície de cartões, formulários, modais e botões claros |
| `--cor-tinta` | `#1f181b` | Texto principal, contornos, faixa de demonstração e sombras *offset* |
| `--cor-tinta-suave` | `#594750` | Texto secundário e descrições |
| `--cor-tinta-discreta` | `#6b5661` | Metadados e legendas |

### 2.2 Status semânticos

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Sucesso (`confirmada`, `aprovado`, `valido`) | `--status-ok-fundo` (`#e3f9ec`) | `--status-ok-texto` (`#166534`) | `--status-ok-borda` (`#22c55e`) |
| Alerta (`pendente`, `inconclusivo`, `em_reconciliacao`) | `--status-alerta-fundo` (`#fff4b8`) | `--status-alerta-texto` (`#6b4e00`) | `--status-alerta-borda` (`#ffd600`) |
| Erro (`expirada`, `falhou`, `cancelada`, `cancelado`, `bloqueado`) | `--status-erro-fundo` (`#ffe4ee`) | `--status-erro-texto` (`#9c0d52`) | `--status-erro-borda` (`#ff2d8e`) |
| Informativo (`utilizado`) | `--status-info-fundo` (`#e0f6ff`) | `--status-info-texto` (`#006a91`) | `--status-info-borda` (`#00b7f5`) |

---

## 3. Tipografia

Carregada via `next/font/google` em `src/app/layout.tsx`:

- **Display (`--fonte-display`):** `Fraunces` (pesos `500`, `600`, `700`, normal e itálico).
  - Uso: títulos (`h1`, `h2`, `h3`), valores de destaque, preço, KPIs, legendas de Polaroid e selos.
- **Interface e leitura (`--fonte-sans`):** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`, `800`).
  - Uso: corpo de texto, botões, navegação, campos de formulário, etiquetas e badges.

---

## 4. Espaçamentos, raios e elevação

- **Escala de espaçamento:** `--espaco-1` (4px), `--espaco-2` (8px), `--espaco-3` (12px), `--espaco-4` (16px), `--espaco-5` (20px), `--espaco-6` (24px), `--espaco-8` (32px), `--espaco-10` (40px), `--espaco-12` (48px), `--espaco-14` (56px), `--espaco-16` (64px), `--espaco-20` (80px), `--espaco-24` (96px).
- **Margem lateral fluida:** `--margem-pagina: clamp(20px, 6.5vw, 112px)`.
- **Container interno (demo/conta/admin):** `--largura-demo: 1180px`.
- **Raios:** `--raio-xs` (6px), `--raio-sm` (10px), `--raio-md` (14px), `--raio-lg` (20px), `--raio-xl` (28px), `--raio-pill` (999px).
- **Sombras e offsets:**
  - `--sombra-suave`: cartões em repouso.
  - `--sombra-card`: prévia do editor.
  - `--sombra-modal`: modal de detalhes.
  - `--offset-pink`, `--offset-laranja`, `--offset-amarelo`, `--offset-lilas`, `--offset-celeste`, `--offset-tinta`: sombras sólidas deslocadas estilo sticker.
- **Movimento:** `--duracao-rapida` (160ms), `--duracao-media` (240ms), `--duracao-suave` (420ms), `--curva-padrao: cubic-bezier(0.22, 1, 0.36, 1)`. Tudo é desligado sob `prefers-reduced-motion: reduce`.

---

## 5. Componentes e estados

- **Aviso de demonstração (`.aviso-demo`):** faixa fixa em `--texto-principal` com ponto `--marca-solar` e texto claro em alto contraste.
- **Cabeçalho (`.cabecalho`, `.demo-cabecalho`):** logo `logo-artear.png`, navegação horizontal clara e botão principal no desktop; botão de menu acessível (`44x44px`) no mobile.
- **Botões (`.botao`, `.demo-botao`):** formato pílula, borda `2px solid var(--texto-principal)`, altura mínima `44px`–`48px`.
  - Variantes: primário (`--marca-primaria` com hover `--marca-primaria-hover`), escuro/neutro (`--texto-principal`), perigo (`--cor-pink-profundo`), contorno/claro (`--superficie-papel`).
  - Estados: hover com leve elevação e sombra *offset*; foco visível com `outline: 3px solid var(--foco)`; desabilitado com `opacity: 0.45`.
- **Filtros e chips (`.filtro`, `.demo-chip`):** formato pílula, estado ativo em `--marca-primaria` ou `--texto-principal` com `aria-pressed`.
- **Cartões de experiência (`.cartao-experiencia`):** imagem real (`object-cover`) com selo solar e numeração em pílula escura, título em Fraunces, descrição clara, preço e botão circular `↗`. Hover aplica sombras alternadas em pink, ciano e laranja.
- **Seção das fundadoras (`.secao-donas`):**
  - `.mural-donas`: 4 Polaroids com leve inclinação no desktop (alinhadas no mobile) mostrando as três fundadoras juntas.
  - `.grade-donas`: 3 cartões individuais com as cores de cada uma (`--offset-celeste`, `--offset-lilas`, `--offset-pink`).
- **Formulários (`.demo-campo`):** borda `2px`, altura mínima `44px`, foco com anel azul (`--foco-anel`), desabilitado em `--superficie-quente`.
- **KPIs (`.demo-kpis`):** 4 cartões com sombras *offset* alternadas (pink, ciano, lilás, amarelo).
- **Modal (`.modal-experiencia`):** foco preso (`Tab`/`Shift+Tab`), fechamento por `Esc`, botão de fechar circular e fundo escurecido com blur suave.

---

## 6. Regras de uso de imagens e ícones

Todas as imagens do projeto ficam em `public/images/` (cópias otimizadas sem alterar os originais em `Plano Artear`):

| Arquivo | Origem | Uso |
|---|---|---|
| `logo-artear-club.png` | `19.jpg` | Destaque principal no hero (fundo externo removido/transparente) |
| `logo-artear.png` | `3.png` | Cabeçalho, rodapé e painel demo (fundo externo removido/transparente) |
| `foto-hero-tela.jpg` | `19.png` | Hero e experiência *Flores que ficam* |
| `foto-encontro-tacas.jpg` | `60.png` | Hero e experiência *Bordado de lembranças* |
| `foto-encontro-mesa.jpg` | `5.png` | Experiência *Cerâmica de mãos dadas* |
| `foto-materiais-tintas.jpg` | `20.png` | Experiência *Pintura sem pressa* |
| `foto-materiais-pinceis.jpg` | `18.png` | Experiência *Aquarela de domingo* |
| `foto-donas-pintando.jpg` | `17.png` | Mural das fundadoras e *Pausa sensorial* |
| `foto-donas-abraco.jpg` | `21.png` | Mural das fundadoras juntas |
| `foto-donas-pose-1.jpg` | `22.png` | Mural das fundadoras juntas |
| `foto-donas-pose-2.jpg` | `23.png` | Mural das fundadoras juntas |
| `dona-giulia.jpg` | `45.png` | Cartão individual Giulia (Sid) — recortado sem o selo "Postado" e sem o nº 45 |
| `dona-bella.jpg` | `46.png` | Cartão individual Bella — recortado sem o selo "Postado" |
| `dona-kamila.jpg` | `47.png` | Cartão individual Kamila — recortado sem o selo "Postado" |

Regras:
- Nunca usar imagens com marca d'água (Canva/iStock) ou com selos internos de planejamento ("Postado" / "Postar").
- Sempre fornecer `alt` descritivo em português do Brasil.
- Ícones e símbolos (ex.: `✦`, `↗`, doodles SVG) atuam como apoio visual e nunca substituem texto ou fotografias em experiências.

---

## 7. O que fazer vs. o que evitar

### Fazer
- Usar exclusivamente tokens de `src/styles/tokens.css` para cores, fontes, raios, espaçamentos e sombras.
- Colocar texto escuro (`#1f181b`) sobre amarelo solar (`#ffd600`) e fundos claros.
- Usar `--marca-primaria` (`#c41266`) ou variantes escurecidas (`#6432d4`, `#006a91`, `#166534`) quando houver texto branco.
- Combinar cor + texto + ícone/símbolo para comunicar status.
- Manter alvos de toque com pelo menos `44px` e respeito a `prefers-reduced-motion`.

### Evitar
- Escrever códigos hexadecimais soltos diretamente em componentes ou regras isoladas.
- Usar `#ff2d8e`, `#ff6a00`, `#ffd600` ou `#00b7f5` como cor de texto pequeno sobre fundo claro.
- Aplicar texturas ou rotações excessivas dentro do fluxo de checkout, login ou painel administrativo.
- Esconder ações essenciais apenas em `:hover`.
- Alterar ou sobrescrever os arquivos originais da pasta `Plano Artear`.

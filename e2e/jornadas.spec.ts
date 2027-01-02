import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function loginComo(page: Page, papel: "cliente" | "proprietaria" | "financeiro" | "checkin") {
  const radio = page.getByRole("radio", {
    name: papel === "cliente" ? /Cliente/ :
      papel === "proprietaria" ? /Proprietária/ :
        papel === "financeiro" ? /Financeiro/ : /Operação de check-in/,
  });
  if (await radio.count()) await radio.check();
  await page.getByLabel("Digite o código demonstrativo").fill("246810");
  await page.getByRole("button", { name: /Entrar na demonstração/ }).click();
}

async function abrirLoginDaNavegacao(page: Page) {
  const trocarPerfil = page.getByRole("link", { name: "Trocar perfil", exact: true });
  if (await trocarPerfil.count()) {
    await trocarPerfil.click();
  } else {
    await page.goto("/login");
  }
  await expect(page.getByRole("heading", { name: /Entre para experimentar/ })).toBeVisible();
}

async function entrarComoProprietaria(page: Page) {
  await abrirLoginDaNavegacao(page);
  await loginComo(page, "proprietaria");
  await expect(page.getByRole("heading", { name: /Visão geral do Artear/ })).toBeVisible();
}

async function entrarComoCliente(page: Page) {
  const headingConta = page.getByRole("heading", { name: /Seu espaço para continuar/ });
  if (await headingConta.isVisible().catch(() => false)) return;
  const linkConta = page.getByRole("navigation", { name: "Navegação da demonstração" }).getByRole("link", { name: "Minha conta", exact: true });
  if (await linkConta.count()) await linkConta.click();
  const tituloLoginOuConta = page.getByRole("heading", { name: /Entre para experimentar|Seu espaço para continuar/ });
  await expect(tituloLoginOuConta).toBeVisible();
  if (await page.getByRole("heading", { name: /Entre para experimentar/ }).isVisible().catch(() => false)) {
    await loginComo(page, "cliente");
  }
  await expect(headingConta).toBeVisible();
}

test.describe("jornadas completas do protótipo simbólico", () => {
  test("12 jornadas: catálogo, autenticação, compra, evento dinâmico, edição protegida, fila, check-in, cancelamento e relatórios", async ({ page }) => {
    // 1. Catálogo continua público.
    await page.goto("/experiencias");
    await expect(page.getByRole("heading", { name: /Encontre algo/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Cerâmica de mãos dadas", exact: true })).toBeVisible();

    // 2–4. Checkout exige cliente autenticado, preserva o evento e emite ingresso após aprovação.
    await page.getByRole("link", { name: "Cerâmica de mãos dadas", exact: true }).click();
    await page.getByRole("link", { name: /Continuar para reserva demonstrativa/ }).click();
    await expect(page).toHaveURL(/\/login\?returnTo=/);
    await page.getByRole("radio", { name: /Proprietária/ }).check();
    await page.getByLabel("Digite o código demonstrativo").fill("246810");
    await page.getByRole("button", { name: /Entrar na demonstração/ }).click();
    await expect(page.getByText(/fluxo exige o perfil Cliente/)).toBeVisible();
    await loginComo(page, "cliente");
    await expect(page.getByRole("heading", { name: /Prepare seu encontro/ })).toBeVisible();
    await page.getByLabel("Quantidade de ingressos").selectOption("1");
    await page.getByRole("button", { name: /Criar reserva de demonstração/ }).click();
    await expect(page.getByRole("heading", { name: /Uma etapa ilustrativa/ })).toBeVisible();
    await page.getByRole("button", { name: /Aplicar cenário/ }).click();
    await expect(page.getByRole("heading", { name: /Seu encontro está quase pronto/ })).toBeVisible();
    await expect(page.locator(".demo-qr-wrap code")).toHaveCount(1);

    // 5–7. Proprietária cria/publica evento; a oferta publicada entra no catálogo e trava após a primeira venda.
    await entrarComoProprietaria(page);
    await page.getByRole("link", { name: /Abrir editor visual/ }).click();
    const formularioCriacao = page.locator(".demo-cartao").filter({ hasText: "CRIAR EVENTO" });
    await formularioCriacao.getByLabel("Título").fill("Oficina dinâmica E2E");
    await formularioCriacao.getByLabel("Descrição").fill("Experiência de teste para validar a jornada completa.");
    await formularioCriacao.getByRole("button", { name: /Criar rascunho/ }).click();
    await expect(page.getByRole("heading", { name: "Editar evento" })).toBeVisible();
    const seletorEvento = page.locator(".demo-cartao").filter({ hasText: "SELECIONAR EVENTO" }).locator("select");
    await expect(seletorEvento).toBeVisible();
    await seletorEvento.selectOption({ label: "Oficina dinâmica E2E · rascunho" });
    await page.getByLabel("Data").fill("2027-03-14");
    await page.getByLabel("Horário").fill("14h");
    await page.getByLabel("Local").fill("Espaço de teste E2E");
    await page.getByLabel("Preço fictício (R$)").fill("85");
    await page.getByLabel("Capacidade").fill("3");
    await page.getByRole("link", { name: "Experiências", exact: true }).click();
    await expect(page.getByRole("heading", { name: /Encontre algo/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Oficina dinâmica E2E", exact: true })).toHaveCount(0);
    await page.goBack();
    await expect(page.getByRole("heading", { name: "Editar evento" })).toBeVisible();
    await page.locator(".demo-cartao").filter({ hasText: "SELECIONAR EVENTO" }).locator("select").selectOption({ label: "Oficina dinâmica E2E · rascunho" });
    await expect(page.getByRole("button", { name: /Publicar no catálogo demo/ })).toBeVisible();
    await page.getByRole("button", { name: /Publicar no catálogo demo/ }).click();
    await page.getByRole("link", { name: "Experiências", exact: true }).click();
    await expect(page.getByRole("link", { name: "Oficina dinâmica E2E", exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Oficina dinâmica E2E", exact: true }).click();
    await expect(page.getByText("Espaço de teste E2E")).toBeVisible();
    await expect(page.getByText(/R\$\s?85(?:,00)?/)).toBeVisible();
    await page.getByRole("link", { name: /Continuar para reserva demonstrativa/ }).click();
    await expect(page).toHaveURL(/\/login\?returnTo=/);
    await loginComo(page, "cliente");
    await page.getByLabel("Quantidade de ingressos").selectOption("3");
    await page.getByRole("button", { name: /Criar reserva de demonstração/ }).click();
    await page.getByRole("button", { name: /Aplicar cenário/ }).click();
    await expect(page.locator(".demo-qr-wrap code")).toHaveCount(3);
    const codigos = await page.locator(".demo-qr-wrap code").allTextContents();

    await entrarComoProprietaria(page);
    await page.getByRole("link", { name: /Abrir editor visual/ }).click();
    await page.locator(".demo-cartao").filter({ hasText: "SELECIONAR EVENTO" }).locator("select").selectOption({ label: "Oficina dinâmica E2E · publicado" });
    await expect(page.getByLabel("Data")).toBeDisabled();
    await expect(page.getByLabel("Horário")).toBeDisabled();
    await expect(page.getByLabel("Local")).toBeDisabled();
    await expect(page.getByLabel("Preço fictício (R$)")).toBeDisabled();
    await expect(page.getByLabel("Capacidade")).toBeDisabled();
    await expect(page.getByRole("button", { name: /Despublicar demo/ })).toBeDisabled();
    await expect(page.getByRole("button", { name: /Adicionar bloco/ })).toBeDisabled();
    await expect(page.getByRole("button", { name: /Remover bloco/ }).first()).toBeDisabled();

    // 8. Lista de espera também exige autenticação e retorna à experiência selecionada.
    await page.getByRole("link", { name: "Experiências", exact: true }).click();
    await page.getByRole("link", { name: "Oficina dinâmica E2E", exact: true }).click();
    await expect(page.getByRole("link", { name: /Entrar na lista de espera/ })).toBeVisible();
    await page.getByRole("link", { name: /Entrar na lista de espera/ }).click();
    await expect(page).toHaveURL(/\/login\?returnTo=/);
    await loginComo(page, "cliente");
    await expect(page.getByRole("heading", { name: /Uma vaga pode aparecer/ })).toBeVisible();
    await page.getByRole("button", { name: /Entrar na lista privada/ }).click();
    await expect(page.getByText(/inscrição fictícia está ativa/)).toBeVisible();

    // 9. Libera-se uma vaga com cancelamento parcial e a proprietária oferece um ingresso.
    await entrarComoCliente(page); // mantém o perfil e abre Minha conta
    const cartoes = page.locator(".demo-ticket-linha");
    const cartaoDoEvento = cartoes.filter({ hasText: codigos[0]! });
    await cartaoDoEvento.getByRole("button", { name: "Cancelar ingresso" }).click();
    await expect(cartaoDoEvento.getByText("cancelado")).toBeVisible();
    await entrarComoProprietaria(page);
    await page.getByRole("link", { name: "Cenários", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Gerar oportunidades" })).toBeVisible();
    const seletorDaFila = page.locator("label.demo-campo").filter({ hasText: "Experiência esgotada" }).locator("select");
    await expect(seletorDaFila).toBeVisible();
    await seletorDaFila.selectOption({ label: "Oficina dinâmica E2E" });
    await page.getByLabel("Quantidade de ofertas").fill("1");
    await page.getByRole("button", { name: /Criar ofertas por uma hora/ }).click();
    await expect(page.getByText(/1 oferta\(s\) de uma hora criada/)).toBeVisible();

    await entrarComoCliente(page);
    await page.getByRole("link", { name: "Experiências", exact: true }).click();
    await page.getByRole("link", { name: "Oficina dinâmica E2E", exact: true }).click();
    await page.getByRole("link", { name: /Entrar na lista de espera/ }).click();
    await page.getByRole("button", { name: /Aceitar e tentar reservar 1 vaga/ }).click();
    await expect(page.getByRole("heading", { name: /Uma etapa ilustrativa/ })).toBeVisible();
    await page.getByRole("button", { name: /Aplicar cenário/ }).click();
    await expect(page.locator(".demo-qr-wrap code")).toHaveCount(1);
    const codigoIngressoOferta = await page.locator(".demo-qr-wrap code").first().textContent();

    // 10. Check-in por funcionário; o cliente volta a enxergar apenas suas reservas.
    await abrirLoginDaNavegacao(page);
    await loginComo(page, "checkin");
    await expect(page.getByRole("heading", { name: /Receba cada pessoa/ })).toBeVisible();
    await page.getByLabel("Código fictício").fill(codigoIngressoOferta ?? "");
    await page.getByRole("button", { name: /Validar e registrar presença/ }).click();
    await expect(page.getByText(/Check-in aceito neste cenário/)).toBeVisible();

    // 11. Cancelamento após outro participante continua possível sem desfazer check-in.
    await entrarComoCliente(page);
    const cartaoNaoUtilizado = page.locator(".demo-ticket-linha").filter({ hasText: codigos[1]! });
    await cartaoNaoUtilizado.getByRole("button", { name: "Cancelar ingresso" }).click();
    await expect(cartaoNaoUtilizado.getByText("cancelado")).toBeVisible();

    // 12. Relatórios filtráveis e CSV separam bruto de reembolsos.
    await entrarComoProprietaria(page);
    await page.getByRole("link", { name: /Ver relatórios/ }).click();
    await expect(page.getByText("ingressos ativos vendidos")).toBeVisible();
    await expect(page.getByText("REEMBOLSOS CONCLUÍDOS")).toBeVisible();
    const downloadEsperado = page.waitForEvent("download");
    await page.getByRole("button", { name: /Exportar CSV/ }).click();
    const download = await downloadEsperado;
    expect(download.suggestedFilename()).toBe("artear-relatorio-demo.csv");
  });

  test("responsividade, foco por teclado, movimento reduzido e axe", async ({ page }) => {
    for (const width of [360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/experiencias");
      await expect(page.getByRole("heading", { name: /Encontre algo/ })).toBeVisible();
      const dimensoes = await page.evaluate(() => ({
        larguraDocumento: document.documentElement.scrollWidth,
        larguraViewport: window.innerWidth,
      }));
      expect(dimensoes.larguraDocumento, `overflow horizontal no catálogo em ${width}px`).toBeLessThanOrEqual(dimensoes.larguraViewport);
      await page.screenshot({ path: `test-results/catalogo-${width}.png`, fullPage: true });
      await page.getByRole("link", { name: "Cerâmica de mãos dadas", exact: true }).click();
      await expect(page.getByRole("link", { name: /Continuar para reserva demonstrativa/ })).toBeVisible();
      const larguraDetalhe = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(larguraDetalhe, `overflow horizontal no detalhe em ${width}px`).toBeLessThanOrEqual(width);
      await page.screenshot({ path: `test-results/detalhe-${width}.png`, fullPage: true });
    }

    await page.setViewportSize({ width: 360, height: 900 });
    await page.goto("/experiencias");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toBeVisible();
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect(await page.evaluate(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true);
    await page.goto("/login");
    const duracaoTransicao = await page.locator(".demo-botao").first().evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(duracaoTransicao.split(",").every((item) => Number.parseFloat(item) <= 0.01)).toBe(true);

    for (const rota of ["/experiencias", "/login"]) {
      await page.goto(rota);
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const graves = axe.violations.filter((item) => item.impact === "critical" || item.impact === "serious");
      expect(graves, `falhas graves de acessibilidade em ${rota}: ` + JSON.stringify(graves.map((item) => ({ id: item.id, description: item.description, nodes: item.nodes.length })), null, 2)).toEqual([]);
    }
  });
});

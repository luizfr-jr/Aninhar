import { expect, test } from "@playwright/test";

test("the branded welcome gives direct access to the unchanged topic directory", async ({ page }) => {
  await page.goto("/#home");
  await expect(page.getByRole("img", { name: "Aninhar — identidade visual" })).toBeVisible();
  await page.getByRole("link", { name: "Ver todos os temas", exact: true }).click();
  await expect(page.getByRole("region", { name: "Todos os temas" })).toBeFocused();
  await expect(page.getByRole("region", { name: "Todos os temas" }).getByRole("link")).toHaveCount(11);
});

test("the empty search action focuses the real search field", async ({ page }) => {
  await page.goto("/#search");
  await page.getByRole("button", { name: "Digite uma palavra na busca para começar." }).click();
  const input = page.getByRole("searchbox", { name: "Buscar em todos os temas" });
  await expect(input).toBeFocused();
  await input.fill("banho");
  await expect(page.getByRole("status")).toContainText("banho");
});

test("the five neonatal screening tests are presented as distinct items", async ({ page }) => {
  await page.goto("/#topic/primeirosPassos/testes-de-triagem-neonatal");
  const article = page.getByRole("article", { name: "Testes de Triagem Neonatal" });
  const items = article.locator(".guidance-list li");
  await expect(items).toHaveCount(5);
  await expect(items.first()).toContainText("Teste do Pezinho:");
  await expect(items.last()).toContainText("Teste da Linguinha:");
  await expect(items.first()).toContainText("Pelo SUS é gratuito");
});

test("the educational library has honest empty states and working navigation", async ({ page }) => {
  await page.goto("/#materials");
  await expect(page.getByRole("heading", { name: "Materiais educativos", level: 1 })).toBeVisible();
  await expect(page.getByText("Nenhum vídeo foi disponibilizado", { exact: false })).toBeVisible();
  await expect(page.getByText("Nenhuma cartilha ou referência foi disponibilizada", { exact: false })).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Buscar uma orientação" }).click();
  await expect(page.getByRole("heading", { name: "Buscar no Aninhar" })).toBeVisible();
});

test("the library derives real entries from published content and rejects unsafe links", async ({ page }) => {
  await page.route("**/api/content", async (route) => {
    const response = await route.fetch();
    const data = await response.json();
    const section = data.topics[0].sections[0];
    section.video = { title: "Vídeo de teste", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" };
    section.links = [
      { label: "Cartilha de teste", url: "https://example.com/cartilha.pdf" },
      { label: "Link não permitido", url: "http://example.com/inseguro" },
    ];
    await route.fulfill({ response, json: data });
  });
  await page.goto("/#materials");
  await expect(page.getByRole("heading", { name: "Vídeo de teste" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Cartilha de teste" })).toHaveAttribute("href", "https://example.com/cartilha.pdf");
  await expect(page.getByText("Link não permitido")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Ver junto à orientação" })).toHaveAttribute("href", "#topic/primeirosPassos/compromissos-da-primeira-semana");
});

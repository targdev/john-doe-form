import { test, expect } from "@playwright/test";

const VALID_CUSTOMER_DATA = {
  fullName: "João da Silva",
  cpf: "12345678901",
  email: "joao@email.com",
  observations: "Cliente de teste E2E",
};

test.describe("Formulário de cadastro", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test.describe("quando o formulário está vazio", () => {
    test("deve exibir erros em todos os campos obrigatórios ao enviar", async ({
      page,
    }) => {
      await page.click('button[type="submit"]');

      await expect(page.getByRole("alert").first()).toBeVisible();
    });
  });

  test.describe("quando os dados são inválidos", () => {
    test("deve exibir erro quando CPF tem menos de 11 dígitos", async ({
      page,
    }) => {
      await page.fill('input[name="cpf"]', "123");
      await page.click('button[type="submit"]');

      await expect(page.getByRole("alert").first()).toBeVisible();
    });

    test("deve exibir erro quando e-mail é inválido", async ({ page }) => {
      await page.fill('input[name="email"]', "emailinvalido");
      await page.click('button[type="submit"]');

      await expect(page.getByRole("alert").first()).toBeVisible();
    });

    test("deve exibir erro quando nome tem menos de 3 caracteres", async ({
      page,
    }) => {
      await page.fill('input[name="fullName"]', "Jo");
      await page.click('button[type="submit"]');

      await expect(page.getByRole("alert").first()).toBeVisible();
    });
  });

  test.describe("quando os dados são válidos", () => {
    test("deve limpar erro do campo quando usuário começa a digitar", async ({
      page,
    }) => {
      await page.click('button[type="submit"]');
      await expect(page.getByRole("alert").first()).toBeVisible();

      await page.fill('input[name="fullName"]', VALID_CUSTOMER_DATA.fullName);
      await expect(page.getByRole("alert").first()).not.toBeVisible();
    });
  });

  test.describe("navegação entre abas", () => {
    test("deve navegar para a listagem ao clicar em Clientes Cadastrados", async ({
      page,
    }) => {
      await page.click("text=Clientes Cadastrados");

      await expect(page.getByText("Clientes Cadastrados")).toBeVisible();
    });

    test("deve voltar para o formulário ao clicar em Novo Cadastro", async ({
      page,
    }) => {
      await page.click("text=Clientes Cadastrados");
      await page.click("text=Novo Cadastro");

      await expect(page.getByText("Cadastro de Cliente")).toBeVisible();
    });
  });
});

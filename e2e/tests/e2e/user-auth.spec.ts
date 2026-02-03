import { test, expect } from "@playwright/test";

/**
 * E2E тесты для проверки регистрации и авторизации пользователя
 * 
 * Эти тесты проверяют детали интерфейса, редиректы и элементы страниц.
 * Запускаются перед коммитами для проверки корректности работы приложения.
 */

test.describe("E2E: Регистрация и авторизация пользователя", () => {
  test.beforeEach(async ({ page, context }) => {
    // Очищаем хранилище браузера перед каждым тестом
    await context.clearCookies();
    await page.goto("/");
    // Ждем завершения возможных редиректов
    await page.waitForLoadState("networkidle");
  });

  test("должен редиректить незалогиненного пользователя с главной страницы на /auth", async ({
    page,
  }) => {
    // Пользователь открывает главную страницу
    await page.goto("/");

    // Ждем редиректа на страницу авторизации
    await page.waitForURL(/\/auth/, { timeout: 5000 });

    // Проверяем, что URL содержит /auth
    expect(page.url()).toContain("/auth");
  });

  test("должен редиректить незалогиненного пользователя со страницы /diaries на /auth", async ({
    page,
  }) => {
    // Пользователь пытается открыть защищенную страницу
    await page.goto("/diaries");

    // Ждем редиректа на страницу авторизации
    await page.waitForURL(/\/auth/, { timeout: 5000 });

    // Проверяем, что URL содержит /auth
    expect(page.url()).toContain("/auth");
  });

  test("должен редиректить незалогиненного пользователя с защищенных URL на /auth", async ({
    page,
  }) => {
    // Список защищенных URL для проверки
    const protectedUrls = [
      "/diaries/create",
      "/search",
      "/account",
    ];

    for (const url of protectedUrls) {
      await page.goto(url);
      await page.waitForURL(/\/auth/, { timeout: 5000 });
      expect(page.url()).toContain("/auth");
    }
  });

  test("должен отображать форму регистрации на странице /auth/registration", async ({
    page,
  }) => {
    await page.goto("/auth/registration");

    // Проверяем наличие формы регистрации
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('input[name="repeatedPassword"]')).toBeVisible();

    // Проверяем наличие кнопки регистрации
    const submitButton = page.locator('button[type="submit"]').filter({
      hasText: /регистрация/i,
    });
    await expect(submitButton).toBeVisible();
  });

  test("должен переключаться между формами авторизации и регистрации через табы", async ({
    page,
  }) => {
    await page.goto("/auth");

    // Проверяем, что есть табы
    const authTab = page.locator('[role="tab"]').filter({ hasText: /авторизоваться/i });
    const registrationTab = page.locator('[role="tab"]').filter({ hasText: /регистрация/i });

    await expect(authTab).toBeVisible();
    await expect(registrationTab).toBeVisible();

    // Переключаемся на таб регистрации
    await registrationTab.click();

    // Проверяем, что форма регистрации отображается
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();

    // Проверяем, что URL обновился
    await page.waitForURL(/\/auth\/registration/, { timeout: 3000 });
  });

  test("должен заполнять форму регистрации валидными данными", async ({ page }) => {
    const timestamp = Date.now();
    const userData = {
      username: `testuser_${timestamp}`,
      email: `test_${timestamp}@example.com`,
      password: "TestPassword123!",
      repeatedPassword: "TestPassword123!",
    };

    await page.goto("/auth/registration");

    // Заполняем форму
    await page.fill('input[name="username"]', userData.username);
    await page.fill('input[name="email"]', userData.email);
    await page.fill('input[name="password"]', userData.password);
    await page.fill('input[name="repeatedPassword"]', userData.repeatedPassword);

    // Проверяем, что данные введены
    await expect(page.locator('input[name="username"]')).toHaveValue(userData.username);
    await expect(page.locator('input[name="email"]')).toHaveValue(userData.email);
    await expect(page.locator('input[name="password"]')).toHaveValue(userData.password);
    await expect(page.locator('input[name="repeatedPassword"]')).toHaveValue(
      userData.repeatedPassword
    );
  });

  test("должен отображать форму авторизации на странице /auth/authorization", async ({
    page,
  }) => {
    await page.goto("/auth/authorization");

    // Проверяем наличие формы авторизации
    await expect(page.locator('input[name="identifier"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();

    // Проверяем наличие кнопки входа
    const submitButton = page.locator('button[type="submit"]').filter({
      hasText: /войти/i,
    });
    await expect(submitButton).toBeVisible();
  });
});

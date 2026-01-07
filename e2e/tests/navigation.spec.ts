import { test, expect } from "@playwright/test";
import { authenticateUser } from "../helpers/auth";

test.describe("Navigation and Base URLs", () => {
  test.beforeEach(async ({ page }) => {
    // Авторизуем пользователя для доступа к защищенным маршрутам
    await authenticateUser(page);
  });

  test("should redirect from index page to diaries page", async ({ page }) => {
    // Переход на главную страницу
    await page.goto("/");
    // Проверяем, что при переходе на / происходит редирект на /diaries
    await expect(page).toHaveURL(/.*\/diaries/);
  });

  test("should navigate to auth page", async ({ page }) => {
    await page.goto("/auth");
    await expect(page).toHaveURL(/.*\/auth/);
  });

  test("should navigate to diaries page", async ({ page }) => {
    await page.goto("/diaries");
    await expect(page).toHaveURL(/.*\/diaries/);
  });

  test("should navigate to create diary page", async ({ page }) => {
    await page.goto("/diaries/create");
    await expect(page).toHaveURL(/.*\/diaries\/create/);
  });

  test("should navigate to search page", async ({ page }) => {
    await page.goto("/search");
    await expect(page).toHaveURL(/.*\/search/);
  });

  test("should navigate to account page", async ({ page }) => {
    await page.goto("/account");
    await expect(page).toHaveURL(/.*\/account/);
  });

  test("should navigate to diary page with diaryId", async ({ page }) => {
    // Используем тестовый ID дневника
    const testDiaryId = "test-diary-id";
    await page.goto(`/diary/${testDiaryId}`);
    await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));
  });

  test("should navigate to edit diary page", async ({ page }) => {
    const testDiaryId = "test-diary-id";
    await page.goto(`/diary/${testDiaryId}/edit`);
    await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}/edit`));
  });

  test("should navigate to create note page", async ({ page }) => {
    const testDiaryId = "test-diary-id";
    await page.goto(`/diary/${testDiaryId}/note/create`);
    await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}/note/create`));
  });

  test("should navigate to edit note page", async ({ page }) => {
    const testDiaryId = "test-diary-id";
    const testNoteId = "test-note-id";
    await page.goto(`/diary/${testDiaryId}/note/${testNoteId}/edit`);
    await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}/note/${testNoteId}/edit`));
  });

  test.describe("Navigation links in header", () => {
    test("should navigate to home via header button", async ({ page }) => {
      await page.goto("/search");
      // Ищем кнопку "Домой" через Tooltip title
      const homeButton = page
        .locator("button")
        .filter({ has: page.locator('[title="Домой"]') })
        .first();

      await expect(homeButton).toBeVisible();
      await homeButton.click();
      await expect(page).toHaveURL(/.*\/diaries/);
    });

    test("should navigate to search via header button", async ({ page }) => {
      await page.goto("/diaries");
      // Ищем кнопку "Поиск" через Tooltip title
      const searchButton = page
        .locator("button")
        .filter({ has: page.locator('[title="Поиск"]') })
        .first();

      await expect(searchButton).toBeVisible();
      await searchButton.click();
      await expect(page).toHaveURL(/.*\/search/);
    });

    test("should navigate to profile via header button", async ({ page }) => {
      await page.goto("/diaries");
      // Ищем кнопку "Профиль" через Tooltip title
      const profileButton = page
        .locator("button")
        .filter({ has: page.locator('[title="Профиль"]') })
        .first();

      await expect(profileButton).toBeVisible();
      await profileButton.click();
      await expect(page).toHaveURL(/.*\/account/);
    });

    test("should navigate to diaries via logo link", async ({ page }) => {
      await page.goto("/search");
      // Ищем ссылку с текстом "Growing-APP"
      const logoLink = page.locator('a:has-text("Growing-APP")').first();

      await expect(logoLink).toBeVisible();
      await logoLink.click();
      await expect(page).toHaveURL(/.*\/diaries/);
    });

    test("should navigate between pages using header buttons", async ({ page }) => {
      // Начинаем со страницы дневников
      await page.goto("/diaries");
      await expect(page).toHaveURL(/.*\/diaries/);

      // Переходим на поиск
      const searchButton = page
        .locator("button")
        .filter({ has: page.locator('[title="Поиск"]') })
        .first();
      await searchButton.click();
      await expect(page).toHaveURL(/.*\/search/);

      // Переходим на профиль
      const profileButton = page
        .locator("button")
        .filter({ has: page.locator('[title="Профиль"]') })
        .first();
      await profileButton.click();
      await expect(page).toHaveURL(/.*\/account/);

      // Возвращаемся домой
      const homeButton = page
        .locator("button")
        .filter({ has: page.locator('[title="Домой"]') })
        .first();
      await homeButton.click();
      await expect(page).toHaveURL(/.*\/diaries/);
    });
  });
});

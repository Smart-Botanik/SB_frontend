import { test, expect } from "@playwright/test";

import { setupDiariesListMocks, setupNotesListMocks } from "../helpers/api-mocks";
import { authenticateUser } from "../helpers/auth";
import { createTestDiaries, createTestNotes } from "../helpers/test-data";

test.describe("Layout and Pagination", () => {
  test.describe("Diaries List", () => {
    test.beforeEach(async ({ page }) => {
      await authenticateUser(page);
    });

    test("should display diaries list with correct layout", async ({ page }) => {
      const testDiaries = createTestDiaries(3, {
        title: "Тестовый дневник",
        description: "Описание дневника",
      });

      await setupDiariesListMocks(page, testDiaries);
      await page.goto("/diaries");
      await page.waitForLoadState("networkidle");

      // Проверяем наличие кнопки добавления
      const addButton = page.locator('button:has-text("Добавить")');
      await expect(addButton).toBeVisible();

      // Проверяем, что дневники отображаются
      for (const diary of testDiaries) {
        const diaryElement = page.locator(`text="${diary.title}"`).first();
        await expect(diaryElement).toBeVisible();
      }
    });

    test("should display pagination when there are many diaries", async ({ page }) => {
      const testDiaries = createTestDiaries(15); // Больше чем pageSize (5)

      await setupDiariesListMocks(page, testDiaries, 5, 1);
      await page.goto("/diaries");
      await page.waitForLoadState("networkidle");

      // Проверяем наличие пагинации
      const pagination = page.locator(".ant-pagination");
      await expect(pagination).toBeVisible();

      // Проверяем, что отображается правильное количество элементов на первой странице
      const diaryCards = page.locator('[class*="diaryItem"]');
      const count = await diaryCards.count();
      expect(count).toBeGreaterThan(0);
      expect(count).toBeLessThanOrEqual(5); // pageSize
    });

    test("should navigate through pagination pages", async ({ page }) => {
      const testDiaries = createTestDiaries(12);

      await setupDiariesListMocks(page, testDiaries, 5, 1);
      await page.goto("/diaries");
      await page.waitForLoadState("networkidle");

      // Проверяем наличие пагинации
      const pagination = page.locator(".ant-pagination");
      await expect(pagination).toBeVisible();

      // Находим кнопку следующей страницы
      const nextButton = pagination.locator('button[aria-label="Next Page"]');
      if ((await nextButton.count()) > 0) {
        await nextButton.click();
        await page.waitForLoadState("networkidle");

        // Проверяем, что отображаются другие элементы
        const diaryCards = page.locator('[class*="diaryItem"]');
        const count = await diaryCards.count();
        expect(count).toBeGreaterThan(0);
      }
    });

    test("should maintain layout structure", async ({ page }) => {
      const testDiaries = createTestDiaries(5);
      await setupDiariesListMocks(page, testDiaries);
      await page.goto("/diaries");
      await page.waitForLoadState("networkidle");

      // Делаем скриншот для визуальной проверки верстки
      await expect(page).toHaveScreenshot("diaries-list-layout.png", {
        fullPage: false,
        maxDiffPixels: 100,
      });
    });
  });

  test.describe("Notes List", () => {
    const testDiaryId = "test-diary-id";

    test.beforeEach(async ({ page }) => {
      await authenticateUser(page);
    });

    test("should display notes list with correct layout", async ({ page }) => {
      const testNotes = createTestNotes(5, testDiaryId, {
        title: "Тестовая заметка",
      });

      await setupNotesListMocks(page, testNotes, testDiaryId);
      await page.goto(`/diary/${testDiaryId}`);
      await page.waitForLoadState("networkidle");

      // Проверяем наличие кнопки добавления заметки
      const addButton = page.locator('button:has-text("Добавить новую запись")');
      await expect(addButton).toBeVisible();

      // Проверяем, что заметки отображаются в Collapse
      const collapse = page.locator(".ant-collapse");
      await expect(collapse).toBeVisible();
    });

    test("should display pagination for notes when there are many", async ({ page }) => {
      const testNotes = createTestNotes(15, testDiaryId); // Больше чем pageSize (10)

      await setupNotesListMocks(page, testNotes, testDiaryId, 10, 1);
      await page.goto(`/diary/${testDiaryId}`);
      await page.waitForLoadState("networkidle");

      // Проверяем наличие пагинации
      const pagination = page.locator(".ant-pagination");
      await expect(pagination).toBeVisible();
    });

    test("should navigate through notes pagination", async ({ page }) => {
      const testNotes = createTestNotes(25, testDiaryId);

      await setupNotesListMocks(page, testNotes, testDiaryId, 10, 1);
      await page.goto(`/diary/${testDiaryId}`);
      await page.waitForLoadState("networkidle");

      // Находим кнопку следующей страницы
      const pagination = page.locator(".ant-pagination");
      const nextButton = pagination.locator('button[aria-label="Next Page"]');

      if ((await nextButton.count()) > 0) {
        await nextButton.click();
        await page.waitForLoadState("networkidle");

        // Проверяем, что пагинация обновилась
        await expect(pagination).toBeVisible();
      }
    });

    test("should maintain notes list layout structure", async ({ page }) => {
      const testNotes = createTestNotes(3, testDiaryId);
      await setupNotesListMocks(page, testNotes, testDiaryId);
      await page.goto(`/diary/${testDiaryId}`);
      await page.waitForLoadState("networkidle");

      // Делаем скриншот для визуальной проверки верстки
      await expect(page).toHaveScreenshot("notes-list-layout.png", {
        fullPage: false,
        maxDiffPixels: 100,
      });
    });

    test("should display notes with correct information", async ({ page }) => {
      const testNotes = createTestNotes(3, testDiaryId, {
        title: "Заметка с информацией",
        dayOrder: 5,
        weekOrder: 2,
      });

      await setupNotesListMocks(page, testNotes, testDiaryId);
      await page.goto(`/diary/${testDiaryId}`);
      await page.waitForLoadState("networkidle");

      // Проверяем, что заметки отображаются с правильной информацией
      const noteTitle = page.locator('text="Заметка с информацией"').first();
      await expect(noteTitle).toBeVisible();

      // Проверяем отображение дня и недели
      const dayText = page.locator('text="5 День."').first();
      await expect(dayText).toBeVisible();

      const weekText = page.locator('text="2 Неделя."').first();
      await expect(weekText).toBeVisible();
    });
  });
});


























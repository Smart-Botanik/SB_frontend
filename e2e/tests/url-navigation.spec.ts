import { test, expect } from "@playwright/test";

import { authenticateUser } from "../helpers/auth";

test.describe("URL Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await authenticateUser(page);
  });

  test("should navigate to all base URLs correctly", async ({ page }) => {
    const urls = [
      { path: "/", expected: /.*\/diaries/ }, // Редирект на /diaries
      { path: "/auth", expected: /.*\/auth/ },
      { path: "/diaries", expected: /.*\/diaries/ },
      { path: "/diaries/create", expected: /.*\/diaries\/create/ },
      { path: "/search", expected: /.*\/search/ },
      { path: "/account", expected: /.*\/account/ },
    ];

    for (const { path, expected } of urls) {
      await page.goto(path);
      await expect(page).toHaveURL(expected);
    }
  });

  test("should navigate to diary URLs with parameters", async ({ page }) => {
    const testDiaryId = "test-diary-123";
    const testNoteId = "test-note-456";

    const urls = [
      {
        path: `/diary/${testDiaryId}`,
        expected: new RegExp(`.*/diary/${testDiaryId}(/|$)`),
      },
      {
        path: `/diary/${testDiaryId}/edit`,
        expected: new RegExp(`.*/diary/${testDiaryId}/edit`),
      },
      {
        path: `/diary/${testDiaryId}/note/create`,
        expected: new RegExp(`.*/diary/${testDiaryId}/note/create`),
      },
      {
        path: `/diary/${testDiaryId}/note/${testNoteId}/edit`,
        expected: new RegExp(`.*/diary/${testDiaryId}/note/${testNoteId}/edit`),
      },
    ];

    for (const { path, expected } of urls) {
      await page.goto(path);
      await expect(page).toHaveURL(expected);
    }
  });

  test("should maintain URL after page reload", async ({ page }) => {
    const testDiaryId = "test-diary-reload";
    await page.goto(`/diary/${testDiaryId}`);

    // Перезагружаем страницу
    await page.reload();

    // URL должен остаться тем же
    await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));
  });

  test("should handle URL parameters correctly", async ({ page }) => {
    // Проверяем, что параметры в URL корректно обрабатываются
    const testDiaryId = "diary-with-special-chars-123";
    await page.goto(`/diary/${testDiaryId}`);

    // URL должен содержать правильный ID
    const url = page.url();
    expect(url).toContain(testDiaryId);
  });

  test("should redirect from index to diaries", async ({ page }) => {
    await page.goto("/");
    // Должен произойти редирект на /diaries
    await expect(page).toHaveURL(/.*\/diaries/);
  });
});


























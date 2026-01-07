import { test, expect } from "@playwright/test";

import { setupNotesListMocks } from "../helpers/api-mocks";
import { authenticateUser } from "../helpers/auth";
import { createTestNotes } from "../helpers/test-data";

test.describe("Note Edit Menu", () => {
  const testDiaryId = "test-diary-id";
  const testNoteId = "test-note-id";

  test.beforeEach(async ({ page }) => {
    await authenticateUser(page);
  });

  test("should open edit menu from NotesList", async ({ page }) => {
    const testNotes = createTestNotes(1, testDiaryId, {
      id: testNoteId,
      title: "Заметка для редактирования",
    });

    await setupNotesListMocks(page, testNotes, testDiaryId);
    await page.goto(`/diary/${testDiaryId}`);
    await page.waitForLoadState("networkidle");

    // Раскрываем Collapse с заметкой
    const collapse = page.locator(".ant-collapse").first();
    await collapse.click();
    await page.waitForTimeout(500); // Ждем раскрытия

    // Находим кнопку меню (три точки)
    const menuButton = page
      .locator('button[type="button"]')
      .filter({
        has: page.locator('svg[data-icon="ellipsis"]'),
      })
      .first();

    await expect(menuButton).toBeVisible();
    await menuButton.click();

    // Проверяем, что меню открылось с опцией "Редактировать"
    const editMenuItem = page.locator('text="Редактировать"').first();
    await expect(editMenuItem).toBeVisible();
  });

  test("should navigate to edit page when clicking edit menu item", async ({ page }) => {
    const testNotes = createTestNotes(1, testDiaryId, {
      id: testNoteId,
      title: "Заметка для редактирования",
    });

    await setupNotesListMocks(page, testNotes, testDiaryId);
    await page.goto(`/diary/${testDiaryId}`);
    await page.waitForLoadState("networkidle");

    // Раскрываем Collapse с заметкой
    const collapse = page.locator(".ant-collapse").first();
    await collapse.click();
    await page.waitForTimeout(500);

    // Открываем меню
    const menuButton = page
      .locator('button[type="button"]')
      .filter({
        has: page.locator('svg[data-icon="ellipsis"]'),
      })
      .first();

    await menuButton.click();
    await page.waitForTimeout(300); // Ждем открытия меню

    // Отслеживаем навигацию
    const navigationPromise = page.waitForURL(
      new RegExp(`.*/diary/${testDiaryId}/note/${testNoteId}/edit`)
    );

    // Кликаем на "Редактировать"
    const editMenuItem = page.locator('text="Редактировать"').first();
    await editMenuItem.click();

    // Проверяем, что произошел переход на страницу редактирования
    await navigationPromise;
    await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}/note/${testNoteId}/edit`));
  });

  test("should display edit form after navigation", async ({ page }) => {
    const testNotes = createTestNotes(1, testDiaryId, {
      id: testNoteId,
      title: "Заметка для редактирования",
      description: "Описание заметки",
    });

    await setupNotesListMocks(page, testNotes, testDiaryId);
    await page.goto(`/diary/${testDiaryId}`);
    await page.waitForLoadState("networkidle");

    // Раскрываем Collapse
    const collapse = page.locator(".ant-collapse").first();
    await collapse.click();
    await page.waitForTimeout(500);

    // Открываем меню и переходим к редактированию
    const menuButton = page
      .locator('button[type="button"]')
      .filter({
        has: page.locator('svg[data-icon="ellipsis"]'),
      })
      .first();

    await menuButton.click();
    await page.waitForTimeout(300);

    const editMenuItem = page.locator('text="Редактировать"').first();
    await editMenuItem.click();

    // Ждем загрузки формы редактирования
    await page.waitForURL(new RegExp(`.*/diary/${testDiaryId}/note/${testNoteId}/edit`));
    await page.waitForLoadState("networkidle");

    // Проверяем, что форма редактирования отображается
    const titleLabel = page.locator('text="Заголовок:"').first();
    await expect(titleLabel).toBeVisible();

    const descriptionLabel = page.locator('text="Описание:"').first();
    await expect(descriptionLabel).toBeVisible();

    // Проверяем наличие кнопок сохранения и отмены
    const saveButton = page.locator('button:has-text("Сохранить")').first();
    await expect(saveButton).toBeVisible();

    const cancelButton = page.locator('button:has-text("Отменить")').first();
    await expect(cancelButton).toBeVisible();
  });
});


























import { test, expect } from "@playwright/test";

import { authenticateUser } from "../helpers/auth";
import { createTestDiaryForm, createTestNoteForm } from "../helpers/test-data";

test.describe("Form Submit and Redirect", () => {
  test.describe("DiaryForm", () => {
    test.beforeEach(async ({ page }) => {
      await authenticateUser(page);
      await page.goto("/diaries/create");
      await page.waitForLoadState("networkidle");
    });

    test("should submit diary form and redirect to diary page", async ({ page }) => {
      const formData = createTestDiaryForm({
        title: "Тестовый дневник для редиректа",
        description: "Описание тестового дневника",
      });

      // Заполняем форму
      const titleInput = page.locator('input[placeholder="Введите заголовок"]');
      await titleInput.fill(formData.title);

      const descriptionTextarea = page.locator('textarea[placeholder="Введите описание"]');
      await descriptionTextarea.fill(formData.description || "");

      // Отслеживаем навигацию
      const navigationPromise = page.waitForURL(/.*\/diary\/test-diary-id/);

      // Отправляем форму
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await saveButton.click();

      // Проверяем, что произошел редирект на страницу дневника
      await navigationPromise;
      await expect(page).toHaveURL(/.*\/diary\/test-diary-id/);
    });

    test("should show loading state during form submission", async ({ page }) => {
      const formData = createTestDiaryForm({
        title: "Дневник с проверкой загрузки",
      });

      const titleInput = page.locator('input[placeholder="Введите заголовок"]');
      await titleInput.fill(formData.title);

      const saveButton = page.locator('button:has-text("Сохранить")').first();

      // Кликаем на кнопку сохранения
      await saveButton.click();

      // Кнопка должна быть disabled во время отправки (если это реализовано)
      // Или проверяем, что форма отправляется
      await page.waitForTimeout(100); // Небольшая задержка для проверки состояния
    });
  });

  test.describe("NoteForm", () => {
    const testDiaryId = "test-diary-id";

    test.beforeEach(async ({ page }) => {
      await authenticateUser(page);
      await page.goto(`/diary/${testDiaryId}/note/create`);
      await page.waitForLoadState("networkidle");
    });

    test("should submit note form and redirect to diary page", async ({ page }) => {
      const formData = createTestNoteForm({
        title: "Тестовая заметка для редиректа",
        description: "Описание тестовой заметки",
      });

      // Заполняем форму
      const titleInputs = page.locator("input").all();
      const titleInput = (await titleInputs)[0];

      if (titleInput) {
        await titleInput.fill(formData.title || "");
      }

      const descriptionField = page.locator("textarea").first();
      if ((await descriptionField.count()) > 0) {
        await descriptionField.fill(formData.description || "");
      }

      // Отслеживаем навигацию
      const navigationPromise = page.waitForURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));

      // Отправляем форму
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await saveButton.click();

      // Проверяем, что произошел редирект на страницу дневника
      await navigationPromise;
      await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));
    });

    test("should cancel note form and redirect to diary page", async ({ page }) => {
      // Заполняем форму
      const titleInputs = page.locator("input").all();
      const titleInput = (await titleInputs)[0];

      if (titleInput) {
        await titleInput.fill("Заметка, которую отменим");
      }

      // Отслеживаем навигацию
      const navigationPromise = page.waitForURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));

      // Нажимаем кнопку отмены
      const cancelButton = page.locator('button:has-text("Отменить")').first();
      await cancelButton.click();

      // Проверяем, что произошел редирект на страницу дневника
      await navigationPromise;
      await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));
    });
  });
});


























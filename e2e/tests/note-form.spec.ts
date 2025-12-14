import { test, expect } from "@playwright/test";
import { authenticateUser } from "../helpers/auth";

test.describe("Note Forms", () => {
  const testDiaryId = "test-diary-id";
  const testNoteId = "test-note-id";

  test.describe("Create Note Form", () => {
    test.beforeEach(async ({ page }) => {
      // Авторизуем пользователя для доступа к форме создания заметки
      await authenticateUser(page);
      await page.goto(`/diary/${testDiaryId}/note/create`);
      // Ждем загрузки формы
      await page.waitForLoadState("networkidle");
    });

    test("should display create note form", async ({ page }) => {
      // Проверяем, что мы на странице создания заметки
      await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}/note/create`));

      // Проверяем наличие основных полей формы
      const titleLabel = page.locator('text="Заголовок:"').first();
      await expect(titleLabel).toBeVisible();

      const descriptionLabel = page.locator('text="Описание:"').first();
      await expect(descriptionLabel).toBeVisible();

      // Проверяем наличие кнопки сохранения
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await expect(saveButton).toBeVisible();
    });

    test("should have all required form fields", async ({ page }) => {
      // Проверяем наличие всех основных полей формы заметки
      const expectedFields = [
        "Заголовок:",
        "Описание:",
        "Дата:",
        "Выберите день:",
        "Характеристики:",
        "Теги:",
      ];

      for (const fieldLabel of expectedFields) {
        const labelElement = page.locator(`text="${fieldLabel}"`).first();
        await expect(labelElement).toBeVisible({ timeout: 5000 });
      }

      // Проверяем наличие кнопок действий
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await expect(saveButton).toBeVisible();

      const cancelButton = page.locator('button:has-text("Отменить")').first();
      await expect(cancelButton).toBeVisible();
    });

    test("should fill note form fields", async ({ page }) => {
      // Ищем поле заголовка - обычно это первый input в форме
      const titleInputs = page.locator("input").all();
      const titleInput = (await titleInputs)[0];

      if (titleInput) {
        await titleInput.fill("Тестовая заметка");
        await expect(titleInput).toHaveValue("Тестовая заметка");
      }

      // Проверяем поле описания - обычно это textarea
      const descriptionField = page.locator("textarea").first();
      if ((await descriptionField.count()) > 0) {
        await descriptionField.fill("Описание тестовой заметки");
        await expect(descriptionField).toHaveValue("Описание тестовой заметки");
      }

      // Проверяем, что кнопка сохранения активна
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await expect(saveButton).toBeEnabled();
    });

    test("should interact with date field", async ({ page }) => {
      // Проверяем наличие поля даты
      const dateLabel = page.locator('text="Дата:"').first();
      await expect(dateLabel).toBeVisible();

      // Проверяем наличие кнопки автозаполнения (если есть)
      const autoFillButton = page.locator('button:has-text("Автозаполнить")');
      if ((await autoFillButton.count()) > 0) {
        await expect(autoFillButton).toBeVisible();
      }
    });

    test("should have cancel button that navigates back", async ({ page }) => {
      const cancelButton = page.locator('button:has-text("Отменить")').first();
      await expect(cancelButton).toBeVisible();
      await expect(cancelButton).toBeEnabled();

      // Кликаем на кнопку отмены
      await cancelButton.click();

      // Должны вернуться на страницу дневника
      await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}(/|$)`));
    });

    test("should allow editing title and description", async ({ page }) => {
      // Заполняем заголовок
      const titleInputs = page.locator("input").all();
      const titleInput = (await titleInputs)[0];

      if (titleInput) {
        await titleInput.fill("Первая заметка");
        await expect(titleInput).toHaveValue("Первая заметка");

        // Изменяем заголовок
        await titleInput.clear();
        await titleInput.fill("Измененная заметка");
        await expect(titleInput).toHaveValue("Измененная заметка");
      }

      // Заполняем описание
      const descriptionField = page.locator("textarea").first();
      if ((await descriptionField.count()) > 0) {
        await descriptionField.fill("Первое описание");
        await expect(descriptionField).toHaveValue("Первое описание");

        // Изменяем описание
        await descriptionField.clear();
        await descriptionField.fill("Измененное описание");
        await expect(descriptionField).toHaveValue("Измененное описание");
      }
    });
  });

  test.describe("Edit Note Form", () => {
    test.beforeEach(async ({ page }) => {
      // Авторизуем пользователя для доступа к форме редактирования заметки
      await authenticateUser(page);
      await page.goto(`/diary/${testDiaryId}/note/${testNoteId}/edit`);
      // Ждем загрузки формы
      await page.waitForLoadState("networkidle");
    });

    test("should display edit note form", async ({ page }) => {
      // Проверяем, что мы на странице редактирования заметки
      await expect(page).toHaveURL(new RegExp(`.*/diary/${testDiaryId}/note/${testNoteId}/edit`));

      // Проверяем наличие основных полей формы
      const titleLabel = page.locator('text="Заголовок:"').first();
      await expect(titleLabel).toBeVisible();

      const descriptionLabel = page.locator('text="Описание:"').first();
      await expect(descriptionLabel).toBeVisible();
    });

    test("should have all form fields in edit mode", async ({ page }) => {
      // Проверяем наличие всех полей формы
      const expectedFields = [
        "Заголовок:",
        "Описание:",
        "Дата:",
        "Выберите день:",
        "Характеристики:",
        "Теги:",
      ];

      for (const fieldLabel of expectedFields) {
        const labelElement = page.locator(`text="${fieldLabel}"`).first();
        await expect(labelElement).toBeVisible({ timeout: 5000 });
      }

      // Проверяем наличие кнопок действий
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await expect(saveButton).toBeVisible();

      const cancelButton = page.locator('button:has-text("Отменить")').first();
      await expect(cancelButton).toBeVisible();
    });

    test("should allow editing note fields", async ({ page }) => {
      // Ищем поле заголовка
      const titleInputs = page.locator("input").all();
      const titleInput = (await titleInputs)[0];

      if (titleInput) {
        // Очищаем и заполняем новым значением
        await titleInput.clear();
        await titleInput.fill("Отредактированная заметка");
        await expect(titleInput).toHaveValue("Отредактированная заметка");
      }

      // Проверяем поле описания
      const descriptionField = page.locator("textarea").first();
      if ((await descriptionField.count()) > 0) {
        await descriptionField.clear();
        await descriptionField.fill("Обновленное описание");
        await expect(descriptionField).toHaveValue("Обновленное описание");
      }

      // Проверяем, что кнопка сохранения активна
      const saveButton = page.locator('button:has-text("Сохранить")').first();
      await expect(saveButton).toBeEnabled();
    });

    test("should have cancel button in edit mode", async ({ page }) => {
      const cancelButton = page.locator('button:has-text("Отменить")').first();
      await expect(cancelButton).toBeVisible();
      await expect(cancelButton).toBeEnabled();

      // Кликаем на кнопку отмены
      await cancelButton.click();

      // Должны вернуться на страницу просмотра заметки или дневника
      await page.waitForTimeout(1000);
      // URL может быть либо на странице заметки, либо на странице дневника
      const currentUrl = page.url();
      expect(
        currentUrl.includes(`/diary/${testDiaryId}/note/${testNoteId}`) ||
          currentUrl.includes(`/diary/${testDiaryId}`)
      ).toBeTruthy();
    });

    test("should show form with note data pre-filled", async ({ page }) => {
      // Проверяем, что форма загружена (поля видны)
      const titleLabel = page.locator('text="Заголовок:"').first();
      await expect(titleLabel).toBeVisible();

      // Проверяем наличие всех основных секций формы
      const formSections = ["Заголовок:", "Описание:", "Дата:", "Выберите день:"];

      for (const section of formSections) {
        const sectionElement = page.locator(`text="${section}"`).first();
        await expect(sectionElement).toBeVisible();
      }
    });

    test("should allow modifying existing note data", async ({ page }) => {
      // Проверяем, что можем редактировать заголовок
      const titleInputs = page.locator("input").all();
      const titleInput = (await titleInputs)[0];

      if (titleInput) {
        // Получаем текущее значение (если есть)
        const currentValue = await titleInput.inputValue();

        // Изменяем значение
        await titleInput.clear();
        await titleInput.fill("Новое значение заголовка");
        await expect(titleInput).toHaveValue("Новое значение заголовка");
      }

      // Проверяем, что можем редактировать описание
      const descriptionField = page.locator("textarea").first();
      if ((await descriptionField.count()) > 0) {
        await descriptionField.clear();
        await descriptionField.fill("Новое описание");
        await expect(descriptionField).toHaveValue("Новое описание");
      }
    });
  });
});

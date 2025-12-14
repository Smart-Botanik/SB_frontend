import { test, expect } from "@playwright/test";
import { authenticateUser } from "../helpers/auth";

test.describe("Diary Creation Form", () => {
  test.beforeEach(async ({ page }) => {
    // Авторизуем пользователя для доступа к форме создания дневника
    await authenticateUser(page);
    await page.goto("/diaries/create");
    // Ждем загрузки формы
    await page.waitForLoadState("networkidle");
  });

  test("should display diary creation form", async ({ page }) => {
    // Проверяем наличие формы создания дневника
    await expect(page).toHaveURL(/.*\/diaries\/create/);

    // Проверяем наличие поля заголовка
    const titleInput = page.locator('input[placeholder="Введите заголовок"]');
    await expect(titleInput).toBeVisible();

    // Проверяем наличие поля для растений
    const plantsLabel = page.locator('text="Растения:"').first();
    await expect(plantsLabel).toBeVisible();

    // Проверяем наличие кнопки сохранения
    const saveButton = page.locator('button:has-text("Сохранить")').first();
    await expect(saveButton).toBeVisible();
  });

  test("should have all form fields visible", async ({ page }) => {
    // Проверяем наличие всех основных полей формы
    const formLabels = [
      "Заголовок:",
      "Растения:",
      "Лампы для веги:",
      "Лампы для цвета:",
      "Тип помещения:",
      "Способ полива:",
      "Субстрат:",
    ];

    for (const label of formLabels) {
      const labelElement = page.locator(`text="${label}"`).first();
      await expect(labelElement).toBeVisible({ timeout: 5000 });
    }

    // Проверяем поле описания
    const descriptionTextarea = page.locator('textarea[placeholder="Введите описание"]');
    await expect(descriptionTextarea).toBeVisible();

    // Проверяем поле даты начала (если есть)
    const datePicker = page.locator('input[placeholder="Дата начала дневника"]');
    if ((await datePicker.count()) > 0) {
      await expect(datePicker).toBeVisible();
    }
  });

  test("should fill and interact with form fields", async ({ page }) => {
    // Заполняем заголовок
    const titleInput = page.locator('input[placeholder="Введите заголовок"]');
    await titleInput.fill("Тестовый дневник");

    // Проверяем, что заголовок заполнен
    await expect(titleInput).toHaveValue("Тестовый дневник");

    // Проверяем поле описания
    const descriptionTextarea = page.locator('textarea[placeholder="Введите описание"]');
    await descriptionTextarea.fill("Описание тестового дневника");
    await expect(descriptionTextarea).toHaveValue("Описание тестового дневника");

    // Проверяем кнопку сохранения
    const saveButton = page.locator('button:has-text("Сохранить")').first();
    await expect(saveButton).toBeVisible();
    await expect(saveButton).toBeEnabled();
  });

  test("should allow editing title field", async ({ page }) => {
    const titleInput = page.locator('input[placeholder="Введите заголовок"]');

    // Заполняем заголовок
    await titleInput.fill("Первый заголовок");
    await expect(titleInput).toHaveValue("Первый заголовок");

    // Изменяем заголовок
    await titleInput.clear();
    await titleInput.fill("Измененный заголовок");
    await expect(titleInput).toHaveValue("Измененный заголовок");
  });

  test("should allow editing description field", async ({ page }) => {
    const descriptionTextarea = page.locator('textarea[placeholder="Введите описание"]');

    // Заполняем описание
    await descriptionTextarea.fill("Первое описание");
    await expect(descriptionTextarea).toHaveValue("Первое описание");

    // Изменяем описание
    await descriptionTextarea.clear();
    await descriptionTextarea.fill("Измененное описание");
    await expect(descriptionTextarea).toHaveValue("Измененное описание");
  });

  test("should show save button enabled when form is filled", async ({ page }) => {
    // Проверяем, что кнопка сохранения видна
    const saveButton = page.locator('button:has-text("Сохранить")').first();
    await expect(saveButton).toBeVisible();

    // Заполняем обязательные поля
    const titleInput = page.locator('input[placeholder="Введите заголовок"]');
    await titleInput.fill("Тестовый дневник");

    // Кнопка должна быть активна
    await expect(saveButton).toBeEnabled();
  });

  test("should display form structure correctly", async ({ page }) => {
    // Проверяем структуру формы - наличие всех секций
    const requiredSections = [
      { label: "Заголовок:", type: "input" },
      { label: "Растения:", type: "section" },
      { label: "Лампы для веги:", type: "section" },
      { label: "Лампы для цвета:", type: "section" },
      { label: "Тип помещения:", type: "section" },
      { label: "Способ полива:", type: "section" },
      { label: "Субстрат:", type: "section" },
    ];

    for (const section of requiredSections) {
      const sectionElement = page.locator(`text="${section.label}"`).first();
      await expect(sectionElement).toBeVisible();
    }

    // Проверяем наличие кнопки сохранения внизу формы
    const saveButton = page.locator('button[type="submit"]:has-text("Сохранить")').first();
    await expect(saveButton).toBeVisible();
  });
});

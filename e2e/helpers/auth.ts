import { Page } from "@playwright/test";

import { setupApiMocks } from "./api-mocks";

/**
 * Вспомогательная функция для авторизации пользователя в тестах
 * Устанавливает токен в localStorage для обхода PrivateRoute
 * И настраивает моки API
 */
export async function authenticateUser(page: Page, token: string = "test-token") {
  // Настраиваем моки API перед авторизацией
  await setupApiMocks(page);

  await page.addInitScript(token => {
    // Устанавливаем токен в localStorage
    localStorage.setItem(
      "persist:root",
      JSON.stringify({
        user: JSON.stringify({
          userData: {
            id: "test-user-id",
            username: "test-user",
            email: "test@example.com",
          },
          logging: {
            status: "succeeded",
            errorMessage: null,
          },
        }),
      })
    );

    // Также устанавливаем токен для API
    localStorage.setItem("accessToken", token);
  }, token);
}

/**
 * Вспомогательная функция для очистки авторизации
 */
export async function clearAuth(page: Page) {
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
}

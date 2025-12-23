// Setup файл для vitest
// Безопасная версия, которая не вызывает ошибок при обычном dev сервере

// Проверяем, что мы в контексте vitest
const isVitestContext = () => {
  try {
    // Проверяем наличие vitest глобальных переменных
    return (
      typeof globalThis !== "undefined" &&
      ((globalThis as any).vi !== undefined ||
        (globalThis as any).vitest !== undefined ||
        (typeof process !== "undefined" && process.env.VITEST === "true"))
    );
  } catch {
    return false;
  }
};

// Загружаем только если в контексте vitest
if (isVitestContext()) {
  try {
    // Используем require для синхронной загрузки
    const vitest = require("vitest");
    const { cleanup } = require("@testing-library/react");

    // Загружаем jest-dom matchers
    require("@testing-library/jest-dom/vitest");

    // Очистка после каждого теста
    vitest.afterEach(() => {
      cleanup();
    });
  } catch (error) {
    // Молча игнорируем ошибки - это нормально при обычном dev сервере
  }
}

/**
 * Генерирует временный ID для элементов формы
 * Временные ID имеют префикс "temp-" для их последующей идентификации и очистки
 * @returns временный ID вида "temp-{timestamp}-{random}"
 */
export const generateTempId = (): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 9);
  return `temp-${timestamp}-${random}`;
};

/**
 * Проверяет, является ли ID временным
 * @param id - ID для проверки
 * @returns true, если ID является временным (начинается с "temp-")
 */
export const isTempId = (id: string): boolean => {
  return id.startsWith("temp-");
};

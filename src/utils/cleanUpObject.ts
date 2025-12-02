/**
 * Удаляет все поля со значением undefined из объекта
 * @param obj - объект для очистки
 * @returns новый объект без undefined полей
 */
export function cleanUpObject<T extends Record<string, any>>(obj: T): Partial<T> {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    return obj;
  }

  const cleaned: Partial<T> = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];

      if (value !== undefined && typeof value === "string" && !!value.length) {
        // Рекурсивно очищаем вложенные объекты
        if (value && typeof value === "object" && !Array.isArray(value)) {
          const cleanedValue = cleanUpObject(value);
          // Добавляем только если после очистки остались поля
          if (Object.keys(cleanedValue).length > 0) {
            cleaned[key] = cleanedValue as T[Extract<keyof T, string>];
          }
        } else {
          cleaned[key] = value;
        }
      }
    }
  }

  return cleaned;
}

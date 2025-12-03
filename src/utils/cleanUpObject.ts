/**
 * Удаляет все поля со значением undefined и пустые строки из объекта
 * @param obj - объект для очистки
 * @returns новый объект без undefined полей и пустых строк
 */
export function cleanUpObject<T extends Record<string, any>>(obj: T): Partial<T> {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    return obj;
  }

  const cleaned: Partial<T> = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];

      // Пропускаем undefined и пустые строки
      if (value !== undefined && !(typeof value === "string" && value.length === 0)) {
        // Рекурсивно очищаем вложенные объекты
        if (value && typeof value === "object" && !Array.isArray(value)) {
          const cleanedValue = cleanUpObject(value);
          // Добавляем только если после очистки остались поля
          if (Object.keys(cleanedValue).length > 0) {
            cleaned[key] = cleanedValue as T[Extract<keyof T, string>];
          }
        } else if (Array.isArray(value)) {
          // Рекурсивно очищаем элементы массива, если они являются объектами
          const cleanedArray = value.map((item: unknown) => {
            if (item && typeof item === "object" && !Array.isArray(item)) {
              return cleanUpObject(item as Record<string, unknown>);
            }
            return item;
          });
          cleaned[key] = cleanedArray as T[Extract<keyof T, string>];
        } else {
          cleaned[key] = value;
        }
      }
    }
  }

  return cleaned;
}

/**
 * Создает новый объект, исключая указанные ключи
 * @param obj - исходный объект
 * @param keys - ключ или массив ключей для исключения
 * @returns новый объект без указанных ключей
 */
export function omit<T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: K | readonly K[]
): Omit<T, K> {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    return {} as Omit<T, K>;
  }

  const keysToOmit = Array.isArray(keys) ? keys : [keys];
  const result = { ...obj };

  for (const key of keysToOmit) {
    delete result[key];
  }

  return result as Omit<T, K>;
}

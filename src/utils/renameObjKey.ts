export function renameObjKey<T, K1 extends keyof T, K2 extends PropertyKey>(
  obj: T,
  oldKey: K1,
  newKey: K2
): Omit<T, K1> & Record<K2, T[K1]> {
  // Проверяем, что старый ключ существует и не совпадает с новым
  if (oldKey in obj && oldKey !== newKey) {
    // Деструктуризация и оператор spread (...)
    // [oldKey]: value - Извлекает значение старого ключа.
    // ...rest - Собирает все остальные ключи в новый объект.
    const { [oldKey]: value, ...rest } = obj as any; // Приводим к any для обхода временной ошибки деструктуризации

    return {
      ...rest,
      [newKey]: value,
    } as Omit<T, K1> & Record<K2, T[K1]>; // Приводим к ожидаемому типу
  }

  // Возвращаем копию исходного объекта, если ключ не найден или имена совпадают
  return { ...obj } as any;
}

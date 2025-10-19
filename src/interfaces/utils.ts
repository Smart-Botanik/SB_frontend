export type TRenameKeyRecursively<T, OldKey extends string, NewKey extends string> = {
  // 1. Проверяем, является ли T массивом. Если да, рекурсивно обрабатываем его элементы.
  [K in keyof T]: T[K] extends (infer U)[] // Если T[K] - это массив...
    ? TRenameKeyRecursively<U, OldKey, NewKey>[] // ...рекурсивно обрабатываем тип элементов (U)
    : // 2. Проверяем, является ли T[K] объектом (но не массивом и не null).
    T[K] extends object // Если T[K] - это объект (но не массив, который мы обработали выше)
    ? TRenameKeyRecursively<T[K], OldKey, NewKey> // ...рекурсивно обрабатываем вложенный объект
    : // 3. В противном случае, оставляем тип как есть (для примитивных типов)
      T[K];
} & // 4. Mapped Type для переименования ключа на текущем уровне
// K extends OldKey ? NewKey : K — заменяем OldKey на NewKey
{
  [K in keyof T as K extends OldKey ? NewKey : K]: T[K];
};

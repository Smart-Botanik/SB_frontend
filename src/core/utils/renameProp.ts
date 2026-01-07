export const renameProp = <
  T extends Record<string, any>, // Исходный тип объекта
  O extends keyof T, // Тип старого ключа
  N extends string // Тип нового ключа
>(
  obj: T,
  oldProp: O,
  newProp: N
): Omit<T, O> & Record<N, T[O]> => {
  const { [oldProp]: value, ...rest } = obj;
  return {
    ...rest,
    [newProp]: value,
  } as Omit<T, O> & Record<N, T[O]>;
};

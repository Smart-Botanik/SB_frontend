import dayjs from "dayjs";

/**
 * Рассчитывает день и неделю заметки на основе даты создания заметки и даты начала дневника
 * @param noteCreatedAt - Дата создания заметки
 * @param diaryStartedAt - Дата начала дневника
 * @returns Объект с dayOrder и weekOrder
 */
export const calculateNoteDayAndWeek = (
  noteCreatedAt: string,
  diaryStartedAt: string
): { dayOrder: number; weekOrder: number } => {
  const noteDate = dayjs(noteCreatedAt);

  // Парсим дату начала дневника (формат ISO date YYYY-MM-DD)
  const diaryStartDate = dayjs(diaryStartedAt);

  // Рассчитываем разницу в днях (начиная с 1, а не с 0)
  const daysDiff = noteDate.diff(diaryStartDate, "day") + 1;
  const dayOrder = Math.max(1, daysDiff);

  // Рассчитываем неделю (начиная с 1)
  const weekOrder = Math.ceil(dayOrder / 7);

  return {
    dayOrder,
    weekOrder,
  };
};

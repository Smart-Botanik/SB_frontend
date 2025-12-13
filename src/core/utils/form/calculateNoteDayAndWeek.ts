import dayjs from "dayjs";

import { DATE_FORMAT } from "@/core/constants";

/**
 * Рассчитывает день и неделю заметки на основе даты создания заметки и даты начала дневника
 * @param noteCreatedAt - Дата создания заметки (строка в формате DATE_FORMAT)
 * @param diaryStartedAt - Дата начала дневника (строка в формате ISO date или DATE_FORMAT)
 * @returns Объект с dayOrder и weekOrder
 */
export const calculateNoteDayAndWeek = (
  noteCreatedAt: string,
  diaryStartedAt: string
): { dayOrder: number; weekOrder: number } => {
  // Парсим дату заметки (формат DD.MM.YY)
  const noteDate = dayjs(noteCreatedAt, DATE_FORMAT);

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

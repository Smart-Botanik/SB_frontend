import type { ICreateDiaryForm, IDiary } from "@/interfaces";

/**
 * Преобразует данные дневника в значения формы для редактирования
 */
export const mapDiaryToFormValues = ({
  locations,
  title,
  description,
}: Partial<IDiary>): ICreateDiaryForm => ({
  locations,
  title,
  description,
});

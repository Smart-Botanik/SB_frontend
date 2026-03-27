import type { ICreateDiaryForm, IDiary } from "@/interfaces";

/**
 * Преобразует данные дневника в значения формы для редактирования
 */
export const mapDiaryToFormValues = ({
  locations,
  title,
  description,
  id,
}: Partial<IDiary>): ICreateDiaryForm => ({
  locations,
  plantId: id,
  title,
  description,
});

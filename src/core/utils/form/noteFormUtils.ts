import type { INote, INoteForm } from "@/interfaces";

const normalizeNumericField = (value?: string | number | null) => {
  if (value === null || value === undefined) {
    return undefined;
  }

  return typeof value === "number" ? value.toString() : value;
};

const getDefaultValues = (): INoteForm => ({
  watering: [],
  tags: [],
  title: "",
  description: "",
  createdAt: undefined,
  dayOrder: "",
  weekOrder: "",
  dayDate: undefined,
  height: "",
  humidity: "",
  lightSchedule: "",
  // Extended fields defaults
  // smell: "",
  // solutionTemp: undefined,
  // substrateTemp: undefined,
  // co2: undefined,
});

/**
 * Проверяет, является ли объект типом INote
 */
const isINote = (value: INote | INoteForm): value is INote => {
  return "id" in value && "createdAt" in value && "diary" in value;
};

/**
 * Универсальная функция для преобразования INote или INoteForm в нормализованный INoteForm
 * Включает проверки на null и undefined для всех полей
 */
export const mapNoteToFormValues = (noteOrForm?: INote | INoteForm): INoteForm => {
  if (!noteOrForm) {
    return getDefaultValues();
  }

  // Если это INote, преобразуем его в INoteForm
  if (isINote(noteOrForm)) {
    const note = noteOrForm;
    return {
      title: note.title ?? "",
      description: note.description ?? "",
      createdAt: note.createdAt ?? undefined,
      period: note.period ?? undefined,
      dayOrder: normalizeNumericField(note.dayOrder),
      weekOrder: normalizeNumericField(note.weekOrder),
      dayDate: note.dayDate ?? undefined,
      height: normalizeNumericField(note.height),
      humidity: normalizeNumericField(note.humidity),
      lightSchedule: normalizeNumericField(note.lightSchedule),
      temperature: note.temperature
        ? {
            ...note.temperature,
            value: normalizeNumericField(note.temperature.value) as string,
          }
        : undefined,
      watering: note.watering ?? [],
      tags: note.tags ?? [],
    };
  }

  // Иначе это INoteForm - нормализуем значения
  const form = noteOrForm;
  return {
    ...getDefaultValues(),
    ...form,
    title: form.title ?? "",
    description: form.description ?? "",
    createdAt: form.createdAt ?? undefined,
    watering: form.watering ?? [],
    tags: form.tags ?? [],
    period: form.period ?? undefined,
    dayOrder: normalizeNumericField(form.dayOrder),
    weekOrder: normalizeNumericField(form.weekOrder),
    dayDate: form.dayDate ?? undefined,
    height: normalizeNumericField(form.height),
    humidity: normalizeNumericField(form.humidity),
    lightSchedule: normalizeNumericField(form.lightSchedule),
    temperature: form.temperature
      ? {
          ...form.temperature,
          value: normalizeNumericField(form.temperature.value) as string,
        }
      : undefined,
  };
};

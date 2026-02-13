/**
 * Коды фильтров подсветки тегов в списке заметок.
 * В будущем можно расширять.
 */
export const ENotesListTagFilter = {
  /** Блок «Характеристики» (рост, влажность, свет, температура) */
  CHARACTERISTICS: "characteristics",
  /** Влажность + температура (только эти два поля) */
  HUMIDITY_TEMPERATURE: "humidity_temperature",
  /** Блок «Техники выращивания» */
  TECHNIQUES: "techniques",
  /** Группа «Поливы» (карточки компот/дренаж) */
  WATERINGS: "waterings",
  /** Темп: дата и период, рост, свет, удобрения, группа ph/ppm/L */
  TEMP: "temp",
} as const;

export type TNotesListTagFilter =
  (typeof ENotesListTagFilter)[keyof typeof ENotesListTagFilter];

export const notesListTagFilterLabels: Record<TNotesListTagFilter, string> = {
  [ENotesListTagFilter.CHARACTERISTICS]: "Характеристики",
  [ENotesListTagFilter.HUMIDITY_TEMPERATURE]: "Влажность + температура",
  [ENotesListTagFilter.TECHNIQUES]: "Техники выращивания",
  [ENotesListTagFilter.WATERINGS]: "Поливы",
  [ENotesListTagFilter.TEMP]: "Темп",
};

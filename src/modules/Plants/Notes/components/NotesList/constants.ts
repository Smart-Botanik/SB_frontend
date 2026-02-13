/**
 * Режимы отображения списка заметок.
 * См. frontend/docs/notes-list-views.md
 */
export const ENotesListView = {
  /** Таблица с тегами, без collapse */
  TAG_TABLE: "tagTable",
  /** Привычный список с Collapse */
  DEFAULT: "default",
  /** Расширенная таблица antd с сортировкой */
  EXTENDED_TABLE: "extendedTable",
  /** Таблица по поливам */
  WATERINGS_TABLE: "wateringsTable",
} as const;

export type TNotesListView = (typeof ENotesListView)[keyof typeof ENotesListView];

export const notesListViewLabels: Record<TNotesListView, string> = {
  [ENotesListView.TAG_TABLE]: "Теги",
  [ENotesListView.DEFAULT]: "Список",
  [ENotesListView.EXTENDED_TABLE]: "Таблица",
  [ENotesListView.WATERINGS_TABLE]: "Поливы",
};

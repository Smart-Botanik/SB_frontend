import React, { createContext, useContext } from "react";

/**
 * Публичный API модуля Diary для использования другими модулями
 * Содержит только те данные, которые Diary готов предоставить внешним модулям
 */
export interface IDiaryContextValue {
  /**
   * Дата начала дневника для расчета дней и недель
   */
  startedAt?: string;
  /**
   * ID дневника
   */
  id?: string;
}

export const DiaryContext = createContext<IDiaryContextValue | null>(null);

/**
 * Хук для использования контекста Diary в других модулях
 * @throws Error если используется вне DiaryContext.Provider
 */
export const useDiaryContext = (): IDiaryContextValue => {
  const context = useContext(DiaryContext);

  if (context === null) {
    throw new Error(
      "useDiaryContext must be used within DiaryContext.Provider. " +
        "Make sure you are using this hook inside a component that is a child of DiaryPageLayout."
    );
  }

  return context;
};





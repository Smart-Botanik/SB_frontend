import type { IDiary, IDiaryPreview, ICreateDiaryForm } from "@/interfaces/IDiary";
import type { INote, INoteForm } from "@/interfaces/INote";

import { ERoomType, EWateringType, EPeriod } from "@/core/enums";

/**
 * Генерирует тестовые данные для дневника
 */
export function createTestDiary(overrides?: Partial<IDiary>): IDiary {
  const id = overrides?.id || `test-diary-${Date.now()}`;
  const now = new Date().toISOString();

  return {
    id,
    title: overrides?.title || "Тестовый дневник",
    createdAt: overrides?.createdAt || now,
    startedAt: overrides?.startedAt || now,
    description: overrides?.description || "Описание тестового дневника",
    poster: overrides?.poster || {
      url: "https://example.com/poster.jpg",
      alternativeText: "Poster",
    },
    plants: overrides?.plants || [],
    vegetationLamps: overrides?.vegetationLamps || [],
    bloomLamps: overrides?.bloomLamps || [],
    substrates: overrides?.substrates || [],
    wateringType: overrides?.wateringType || EWateringType.MANUAL,
    roomType: overrides?.roomType || ERoomType.INDOOR,
    notes: overrides?.notes || [],
  };
}

/**
 * Генерирует тестовые данные для превью дневника
 */
export function createTestDiaryPreview(overrides?: Partial<IDiaryPreview>): IDiaryPreview {
  const diary = createTestDiary(overrides);
  return {
    id: diary.id,
    title: diary.title,
    createdAt: diary.createdAt,
    description: diary.description,
    poster: diary.poster,
    plants: diary.plants,
  };
}

/**
 * Генерирует тестовые данные для формы создания дневника
 */
export function createTestDiaryForm(overrides?: Partial<ICreateDiaryForm>): ICreateDiaryForm {
  return {
    title: overrides?.title || "Новый дневник",
    description: overrides?.description || "Описание нового дневника",
    roomType: overrides?.roomType || ERoomType.INDOOR,
    wateringType: overrides?.wateringType || EWateringType.MANUAL,
    plants: overrides?.plants || [],
    bloomLamps: overrides?.bloomLamps || [],
    vegetationLamps: overrides?.vegetationLamps || [],
    substrates: overrides?.substrates || [],
  };
}

/**
 * Генерирует тестовые данные для заметки
 */
export function createTestNote(overrides?: Partial<INote>): INote {
  const id = overrides?.id || `test-note-${Date.now()}`;
  const diaryId = overrides?.diary?.id || "test-diary-id";
  const now = new Date().toISOString();

  return {
    id,
    diary: {
      id: diaryId,
    },
    title: overrides?.title || "Тестовая заметка",
    createdAt: overrides?.createdAt || now,
    description: overrides?.description || "Описание тестовой заметки",
    dayOrder: overrides?.dayOrder ?? 1,
    weekOrder: overrides?.weekOrder ?? 1,
    period: overrides?.period || EPeriod.VEGA,
    height: overrides?.height,
    humidity: overrides?.humidity,
    temperature: overrides?.temperature,
    lightSchedule: overrides?.lightSchedule,
    watering: overrides?.watering || [],
    tags: overrides?.tags || [],
  };
}

/**
 * Генерирует тестовые данные для формы заметки
 */
export function createTestNoteForm(overrides?: Partial<INoteForm>): INoteForm {
  const now = new Date().toISOString();

  return {
    title: overrides?.title || "Новая заметка",
    description: overrides?.description || "Описание новой заметки",
    createdAt: overrides?.createdAt || now,
    dayOrder: overrides?.dayOrder || "1",
    weekOrder: overrides?.weekOrder || "1",
    period: overrides?.period || EPeriod.VEGA,
    height: overrides?.height,
    humidity: overrides?.humidity,
    temperature: overrides?.temperature,
    lightSchedule: overrides?.lightSchedule,
    tags: overrides?.tags || [],
  };
}

/**
 * Генерирует массив тестовых дневников
 */
export function createTestDiaries(count: number, overrides?: Partial<IDiary>): IDiaryPreview[] {
  return Array.from({ length: count }, (_, index) =>
    createTestDiaryPreview({
      ...overrides,
      id: `${overrides?.id || "test-diary"}-${index}`,
      title: `${overrides?.title || "Дневник"} ${index + 1}`,
    })
  );
}

/**
 * Генерирует массив тестовых заметок
 */
export function createTestNotes(
  count: number,
  diaryId: string = "test-diary-id",
  overrides?: Partial<INote>
): INote[] {
  return Array.from({ length: count }, (_, index) =>
    createTestNote({
      ...overrides,
      id: `${overrides?.id || "test-note"}-${index}`,
      diary: { id: diaryId },
      title: `${overrides?.title || "Заметка"} ${index + 1}`,
      dayOrder: (overrides?.dayOrder ?? 1) + index,
    })
  );
}

/**
 * Генерирует дневник с полными данными (для тестирования полной верстки)
 */
export function createFullDiary(): IDiary {
  return createTestDiary({
    title: "Полный дневник с данными",
    description: "Это описание содержит много информации о дневнике выращивания растений",
    startedAt: new Date("2024-01-15").toISOString(),
    notes: createTestNotes(5, "test-diary-id"),
  });
}

/**
 * Генерирует дневник с минимальными данными (для тестирования неполной верстки)
 */
export function createMinimalDiary(): IDiary {
  return createTestDiary({
    title: "Минимальный дневник",
    description: "",
    startedAt: "",
    notes: [],
  });
}






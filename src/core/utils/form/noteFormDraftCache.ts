import type { INoteForm } from "@/interfaces";

const STORAGE_PREFIX = "note-form-draft-";

/**
 * Сериализуемые поля фото для кэша (без File и originFileObj).
 * Восстановленные фото будут без файлов — только метаданные/url.
 */
const serializePhotos = (photos?: INoteForm["photos"]) => {
  if (!photos?.length) return undefined;
  return photos.map(p => ({
    uid: p.uid,
    name: p.name,
    url: p.url,
    status: p.status,
  }));
};

const getStorageKey = (plantId: string) => `${STORAGE_PREFIX}${plantId}`;

/**
 * Читает черновик формы заметки из localStorage.
 * Возвращает null, если кэша нет или данные повреждены.
 */
export const getNoteFormDraft = (plantId: string): INoteForm | null => {
  if (!plantId) return null;
  try {
    const raw = localStorage.getItem(getStorageKey(plantId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as INoteForm;
    return parsed ?? null;
  } catch {
    return null;
  }
};

/**
 * Сохраняет черновик формы в localStorage.
 * Фото сохраняются только в виде метаданных (uid, name, url), без File.
 */
export const setNoteFormDraft = (plantId: string, values: INoteForm): void => {
  if (!plantId) return;
  try {
    const toSave = {
      ...values,
      photos: serializePhotos(values.photos) ?? values.photos,
    };
    localStorage.setItem(getStorageKey(plantId), JSON.stringify(toSave));
  } catch {
    // localStorage может быть недоступен (приватный режим и т.д.)
  }
};

/**
 * Удаляет черновик формы заметки (например, после успешной отправки).
 */
export const clearNoteFormDraft = (plantId: string): void => {
  if (!plantId) return;
  try {
    localStorage.removeItem(getStorageKey(plantId));
  } catch {
    // ignore
  }
};

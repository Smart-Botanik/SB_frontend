import { useMemo } from "react";

import { useNotes } from "./useNotes";

export const useLastNote = (diaryId?: string, currentNoteId?: string) => {
  const { notes } = useNotes(diaryId);

  const lastNote = useMemo(() => {
    if (!notes.length) return undefined;
    // Если редактируем запись, исключаем её из поиска
    const filteredNotes = currentNoteId ? notes.filter(n => n.id !== currentNoteId) : notes;
    return filteredNotes[0] || undefined;
  }, [notes, currentNoteId]);

  return lastNote;
};

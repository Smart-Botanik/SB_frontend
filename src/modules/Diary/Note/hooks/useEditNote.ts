import { useCallback, useMemo } from "react";

import { useNotes } from "../../Notes/hooks";

import type { INoteForm } from "@/interfaces";

import { useUpdateNoteMutation } from "@/core/api";
import { mapNoteToFormValues } from "@/core/utils";

export const useEditNote = (plantId = "", noteId = "") => {
  const { notes, isLoading: isNotesLoading } = useNotes(plantId);
  const [updateNote, { isLoading: isSaving, isError: isFailed }] = useUpdateNoteMutation();

  const currentNote = useMemo(
    () => notes.find(candidate => candidate.id === noteId),
    [notes, noteId]
  );

  const formValues = useMemo(
    () => (currentNote ? mapNoteToFormValues(currentNote) : undefined),
    [currentNote]
  );

  const editNote = useCallback(
    (values: INoteForm) => {
      if (!plantId || !noteId) {
        return Promise.resolve();
      }

      return updateNote({
        plantId: plantId,
        noteId: noteId,
        noteForm: values,
      }).then(() => {
        // После редактирования возвращаемся на страницу растения
        // goToDiaryPage будет обновлен позже для работы с plantId
      });
    },
    [plantId, noteId, updateNote]
  );

  return {
    editNote,
    isFailed,
    isLoading: isNotesLoading && !formValues,
    isSaving,
    note: formValues,
  };
};

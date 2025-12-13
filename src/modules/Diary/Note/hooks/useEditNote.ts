import { useCallback, useMemo } from "react";

import { useNotes } from "../../Notes/hooks";

import type { INoteForm } from "@/interfaces";

import { useUpdateNoteMutation } from "@/core/api";
import { useAppRouter } from "@/core/hooks";
import { mapNoteToFormValues } from "@/core/utils";

export const useEditNote = (diaryId = "", noteId = "") => {
  const { goToDiaryPage } = useAppRouter();
  const { notes, isLoading: isNotesLoading } = useNotes(diaryId);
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
      if (!diaryId || !noteId) {
        return Promise.resolve();
      }

      return updateNote({
        diaryId: diaryId,
        noteId: noteId,
        noteForm: values,
      }).then(() => {
        goToDiaryPage(diaryId);
      });
    },
    [goToDiaryPage, diaryId, noteId, updateNote]
  );

  return {
    editNote,
    isFailed,
    isLoading: isNotesLoading && !formValues,
    isSaving,
    note: formValues,
  };
};

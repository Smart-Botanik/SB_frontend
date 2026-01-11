import { useCallback, useMemo } from "react";

import type { INoteForm } from "@/interfaces";

import { useUpdateNoteMutation } from "@/core/api";
import { useAppRouter } from "@/core/hooks";
import { mapNoteToFormValues } from "@/core/utils";
import { useNotes } from "@/modules/Plants/Notes/hooks";

export const useEditNote = (diaryId = "", plantId = "", noteId = "") => {
  const { goToPlantPage } = useAppRouter();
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
        goToPlantPage(diaryId ?? "", plantId);
      });
    },
    [plantId, noteId, updateNote, diaryId, goToPlantPage]
  );

  return {
    editNote,
    isFailed,
    isLoading: isNotesLoading && !formValues,
    isSaving,
    note: formValues,
  };
};

import { useCallback } from "react";

import type { INoteForm } from "../../interfaces";

import { useCreateNoteMutation } from "@/api/notesApi";

export const useCreatingNote = (diaryId: string) => {
  const [createNoteMutation, { isLoading, error }] = useCreateNoteMutation();

  const createNote = useCallback(
    (noteForm: INoteForm) => {
      return createNoteMutation({ diaryId, noteForm });
    },
    [createNoteMutation, diaryId]
  );

  return { createNote, isLoading, error };
};

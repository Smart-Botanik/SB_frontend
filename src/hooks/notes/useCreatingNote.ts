import { useCallback } from "react";

import type { INoteForm } from "../../interfaces";

import { useCreateNoteMutation } from "@/api/notesApi";

export const useCreatingNote = (diaryId: string) => {
  const [createNoteMutation, { isLoading, error }] = useCreateNoteMutation();

  const createNote = useCallback(
    (noteForm: INoteForm) => {
      console.log("noteForm", noteForm);
      // return createNoteMutation({ diaryId, noteForm }).then(console.log);
    },
    [createNoteMutation, diaryId]
  );

  return { createNote, isLoading, error };
};

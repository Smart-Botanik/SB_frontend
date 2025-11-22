import { useCallback } from "react";

import { useAppRouter } from "../ui";

import type { INoteForm } from "../../interfaces";

import { useCreateNoteMutation } from "@/api/notesApi";

export const useCreatingNote = (diaryId: string) => {
  const [createNoteMutation, { isLoading, error }] = useCreateNoteMutation();
  const { goToViewDiaryPage } = useAppRouter();

  const createNote = useCallback(
    (noteForm: INoteForm) => {
      return createNoteMutation({ diaryId, noteForm }).then(() => {
        goToViewDiaryPage(diaryId);
      });
    },
    [createNoteMutation, diaryId, goToViewDiaryPage]
  );

  return { createNote, isLoading, error };
};

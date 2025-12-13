import { useCallback } from "react";

import type { INoteForm } from "@/interfaces";

import { useCreateNoteMutation } from "@/core/api/notesApi";
import { useAppRouter } from "@/core/hooks";

export const useCreatingNote = (diaryId: string) => {
  const [createNoteMutation, { isLoading, isError }] = useCreateNoteMutation();
  const { goToDiaryPage } = useAppRouter();

  const createNote = useCallback(
    (noteForm: INoteForm) => {
      return createNoteMutation({ diaryId, noteForm }).then(() => {
        goToDiaryPage(diaryId);
      });
    },
    [createNoteMutation, diaryId, goToDiaryPage]
  );

  return { createNote, isLoading, isFailed: isError };
};

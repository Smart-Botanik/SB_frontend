import { useCallback } from "react";

import { useAppRouter } from "../ui";

import type { INoteForm } from "@/interfaces";

import { useCreateNoteMutation } from "@/api/notesApi";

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

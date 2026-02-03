import { useCallback } from "react";

import { useParams } from "react-router-dom";

import type { INoteForm } from "@/interfaces";

import { useCreateNoteMutation } from "@/core/api/notesApi";
import { useAppRouter } from "@/core/hooks";

export const useCreateNote = () => {
  const { diaryId, plantId } = useParams();
  const [createNoteMutation, { isLoading, isError }] = useCreateNoteMutation();
  const { goToPlantPage } = useAppRouter();

  const createNote = useCallback(
    (noteForm: INoteForm) => {
      console.log("noteForm", noteForm);
      return createNoteMutation({ plantId: plantId ?? "", noteForm }).then(() =>
        goToPlantPage(diaryId ?? "", plantId ?? "")
      );
    },
    [createNoteMutation, plantId, diaryId, goToPlantPage]
  );

  return { createNote, isLoading, isFailed: isError };
};

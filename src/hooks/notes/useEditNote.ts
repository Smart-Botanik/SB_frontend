import { useCallback, useMemo } from "react";

import { useAppRouter } from "../ui";

import { useNotes } from "./useNotes";

import type { INote, INoteForm } from "@/interfaces";

import { useUpdateNoteMutation } from "@/api";

const mapNoteToFormValues = (note: INote): INoteForm => ({
  title: note.title,
  description: note.description,
  period: note.period,
  dayOrder: typeof note.dayOrder === "number" ? note.dayOrder.toString() : note.dayOrder,
  weekOrder: typeof note.weekOrder === "number" ? note.weekOrder.toString() : note.weekOrder,
  height: note.height !== undefined ? note.height.toString() : undefined,
  humidity: note.humidity !== undefined ? note.humidity.toString() : undefined,
  lightSchedule: note.lightSchedule !== undefined ? note.lightSchedule.toString() : undefined,
  temperature: note.temperature
    ? {
        ...note.temperature,
        value:
          note.temperature.value !== undefined
            ? note.temperature.value.toString()
            : note.temperature.value,
      }
    : undefined,
  watering: note.watering,
  tags: note.tags,
});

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

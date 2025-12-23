import React from "react";

import { useParams } from "react-router-dom";

import { NoteForm } from "../NoteForm";

import { useAppRouter } from "@/core/hooks";
import { useCreatingNote } from "@/modules/Diary/Note";
import { useLastNote } from "@/modules/Diary/Notes/hooks";

export const CreateNoteForm: React.FC = () => {
  const { diaryId } = useParams();
  const normalizedDiaryId = diaryId ?? "";
  const { goToDiaryPage } = useAppRouter();
  const { createNote, isFailed, isLoading } = useCreatingNote(normalizedDiaryId);
  const { lastNote, isLoading: isLoadingLastNote } = useLastNote(normalizedDiaryId);

  console.log("lastNote", lastNote);

  if (!normalizedDiaryId) {
    return null;
  }

  return (
    <NoteForm
      autofillEnabled={!!lastNote}
      isFailed={isFailed}
      isLoading={isLoading || isLoadingLastNote}
      onCancel={() => goToDiaryPage(normalizedDiaryId)}
      onSubmit={createNote}
    />
  );
};

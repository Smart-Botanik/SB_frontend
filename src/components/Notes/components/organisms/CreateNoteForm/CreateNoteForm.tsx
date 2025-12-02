import React from "react";

import { useParams } from "react-router-dom";

import { NoteForm } from "./NoteForm";

import { useAppRouter, useCreatingNote } from "@/hooks";

export const CreateNoteForm: React.FC = () => {
  const { diaryId } = useParams();
  const normalizedDiaryId = diaryId ?? "";
  const { goToDiaryPage } = useAppRouter();
  const { createNote, isFailed, isLoading } = useCreatingNote(normalizedDiaryId);

  if (!normalizedDiaryId) {
    return null;
  }

  return (
    <NoteForm
      isFailed={isFailed}
      isLoading={isLoading}
      onCancel={() => goToDiaryPage(normalizedDiaryId)}
      onSubmit={createNote}
    />
  );
};

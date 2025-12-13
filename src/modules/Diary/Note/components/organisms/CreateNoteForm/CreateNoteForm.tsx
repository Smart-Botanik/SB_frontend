import React from "react";

import { useParams } from "react-router-dom";

import { useCreatingNote } from "../../../hooks";
import { NoteForm } from "../NoteForm";

import { useAppRouter } from "@/core/hooks";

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

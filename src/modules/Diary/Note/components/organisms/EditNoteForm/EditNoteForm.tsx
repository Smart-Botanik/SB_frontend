import React from "react";

import { useParams } from "react-router-dom";

import { useEditNote } from "../../../hooks";
import { NoteForm } from "../NoteForm";

import { useAppRouter } from "@/core/hooks";

export const EditNoteForm: React.FC = () => {
  const { diaryId, noteId } = useParams();
  const { goToViewNotePage } = useAppRouter();
  const { editNote, isFailed, isLoading, isSaving, note } = useEditNote(diaryId, noteId);

  if (!diaryId || !noteId) {
    return null;
  }

  if (!note && isLoading) {
    return null;
  }

  if (!note) {
    return null;
  }

  return (
    <NoteForm
      note={note}
      isFailed={isFailed}
      isLoading={isLoading || isSaving}
      onCancel={() => goToViewNotePage(diaryId, noteId)}
      onSubmit={editNote}
    />
  );
};

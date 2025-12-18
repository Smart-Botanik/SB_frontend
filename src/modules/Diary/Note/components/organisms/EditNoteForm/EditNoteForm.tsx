import React from "react";

import { useParams } from "react-router-dom";

import { NoteForm } from "../NoteForm";

import { useAppRouter } from "@/core/hooks";
import { useDiaryContext } from "@/modules/Diary/context";
import { useEditNote } from "@/modules/Diary/Note/hooks";
import { useLastNote } from "@/modules/Diary/Notes/hooks";

export const EditNoteForm: React.FC = () => {
  const { noteId } = useParams();
  const { id: diaryId } = useDiaryContext();
  const { goToViewNotePage } = useAppRouter();
  const { editNote, isFailed, isLoading, isSaving, note } = useEditNote(diaryId, noteId);
  const lastNote = useLastNote(diaryId, noteId);
  // const { startedAt: diaryStartedAt, id: diaryId } = useDiaryContext();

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
      lastNote={lastNote}
      isFailed={isFailed}
      isLoading={isLoading || isSaving}
      onCancel={() => goToViewNotePage(diaryId, noteId)}
      onSubmit={editNote}
    />
  );
};

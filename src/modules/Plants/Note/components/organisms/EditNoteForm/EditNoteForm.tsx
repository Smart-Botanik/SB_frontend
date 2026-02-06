import React from "react";

import { useParams } from "react-router-dom";

import { NoteForm } from "../NoteForm";

import { useAppRouter, useEditNote, usePlant } from "@/core/hooks";
import { PlantContext } from "@/modules/Plants/context";

export const EditNoteForm: React.FC = () => {
  const { diaryId, plantId, noteId } = useParams();
  const { plant } = usePlant();
  const { goToViewNotePage } = useAppRouter();
  const { editNote, isFailed, isLoading, isSaving, note } = useEditNote(
    diaryId,
    plantId || "",
    noteId
  );

  if (!plantId || !noteId) {
    return null;
  }

  if (!note && isLoading) {
    return null;
  }

  if (!note) {
    return null;
  }

  return (
    <PlantContext.Provider
      value={{
        startedAt: plant?.startedAt,
        id: plant?.id,
      }}
    >
      <NoteForm
        note={note}
        isFailed={isFailed}
        isLoading={isLoading || isSaving}
        onCancel={() => {
          if (diaryId && plantId) {
            goToViewNotePage(diaryId, plantId, noteId);
          }
        }}
        onSubmit={editNote}
      />
    </PlantContext.Provider>
  );
};

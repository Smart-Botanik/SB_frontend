import React from "react";

import { useParams } from "react-router-dom";

import { NoteForm } from "../NoteForm";

import { useAppRouter } from "@/core/hooks";
import { PlantContext } from "@/modules/Plants/context";
import { usePlant } from "@/core/hooks";
import { useCreatingNote } from "@/modules/Plants/Note";
import { useLastNote } from "@/modules/Plants/Notes/hooks";

export const CreateNoteForm: React.FC = () => {
  const { diaryId, plantId } = useParams();
  const normalizedPlantId = plantId ?? "";
  const { plant } = usePlant();
  const { goToPlantPage } = useAppRouter();
  const { createNote, isFailed, isLoading } = useCreatingNote();
  const { lastNote, isLoading: isLoadingLastNote } = useLastNote(normalizedPlantId);

  console.log("lastNote", lastNote);

  if (!normalizedPlantId) {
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
        autofillEnabled={!!lastNote}
        isFailed={isFailed}
        isLoading={isLoading || isLoadingLastNote}
        onCancel={() => {
          if (diaryId && plantId) {
            goToPlantPage(diaryId, plantId);
          }
        }}
        onSubmit={createNote}
      />
    </PlantContext.Provider>
  );
};

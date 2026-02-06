import React from "react";

import { useParams } from "react-router-dom";

import { useAppRouter } from "@/core/hooks";
import { NotesList } from "@/modules/Plants/Notes/components";

export const PlantPage: React.FC = () => {
  const { diaryId, plantId } = useParams();
  const { goToCreateNotePage } = useAppRouter();

  if (!plantId) {
    return null;
  }

  return (
    <NotesList
      plantId={plantId}
      onAdd={() => {
        if (diaryId && plantId) {
          goToCreateNotePage(diaryId, plantId);
        }
      }}
    />
  );
};

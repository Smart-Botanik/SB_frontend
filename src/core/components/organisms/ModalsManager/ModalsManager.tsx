import React, { useCallback } from "react";

import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";

import { useRootMstStore } from "@/core/store-mst/provider";
import { DeleteDiaryModal } from "@/modules/Diary/components/organisms";
import { CreateLocationModal } from "@/modules/Locations/components/CreateLocationModal";
import { DeletePlantModal } from "@/modules/Plants/components/organisms";

export const ModalsManager: React.FC = observer(function ModalsManager() {
  const { diaryId } = useParams();
  const uiModals = useRootMstStore().uiModals;

  const handleCloseDeletePlantModal = useCallback(() => {
    uiModals.resetDeletePlantId();
  }, [uiModals]);

  const handleCloseDeleteDiaryModal = useCallback(() => {
    uiModals.resetDeleteDiaryId();
  }, [uiModals]);

  const handleCloseCreateLocationModal = useCallback(() => {
    uiModals.closeCreateLocation();
  }, [uiModals]);

  return (
    <>
      <CreateLocationModal
        open={uiModals.isCreateLocationOpen}
        onClose={handleCloseCreateLocationModal}
      />
      <DeletePlantModal
        open={uiModals.isDeletePlantOpen}
        onClose={handleCloseDeletePlantModal}
        diaryId={diaryId ?? ""}
        plantId={uiModals.deletePlantId ?? ""}
      />
      <DeleteDiaryModal
        open={uiModals.isDeleteDiaryOpen}
        diaryId={diaryId ?? ""}
        onClose={handleCloseDeleteDiaryModal}
      />
    </>
  );
});

import { types } from "mobx-state-tree";
import type { Instance } from "mobx-state-tree";

export const UiModalsStore = types
  .model("UiModalsStore", {
    deleteDiaryId: types.maybeNull(types.string),
    deletePlantId: types.maybeNull(types.string),
  })
  .views(self => ({
    get isDeleteDiaryOpen() {
      return Boolean(self.deleteDiaryId);
    },
    get isDeletePlantOpen() {
      return Boolean(self.deletePlantId);
    },
  }))
  .actions(self => ({
    setDeleteDiaryId(diaryId: string | null) {
      self.deleteDiaryId = diaryId;
    },
    resetDeleteDiaryId() {
      self.deleteDiaryId = null;
    },
    setDeletePlantId(plantId: string | null) {
      self.deletePlantId = plantId;
    },
    resetDeletePlantId() {
      self.deletePlantId = null;
    },
  }));

export type TUiModalsStore = Instance<typeof UiModalsStore>;

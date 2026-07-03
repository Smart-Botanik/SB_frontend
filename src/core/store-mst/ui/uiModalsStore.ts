import { types } from "mobx-state-tree";
import type { Instance } from "mobx-state-tree";

export const UiModalsStore = types
  .model("UiModalsStore", {
    deleteDiaryId: types.maybeNull(types.string),
    deletePlantId: types.maybeNull(types.string),
    isCreateLocationOpen: types.optional(types.boolean, false),
    isCreateMetricOpen: types.optional(types.boolean, false),
    isCreatePlantOpen: types.optional(types.boolean, false),
    isCreateObservationOpen: types.optional(types.boolean, false),
    observationPresetPlantId: types.maybeNull(types.string),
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
    openCreateLocation() {
      self.isCreateLocationOpen = true;
    },
    closeCreateLocation() {
      self.isCreateLocationOpen = false;
    },
    openCreateMetric() {
      self.isCreateMetricOpen = true;
    },
    closeCreateMetric() {
      self.isCreateMetricOpen = false;
    },
    openCreatePlant() {
      self.isCreatePlantOpen = true;
    },
    closeCreatePlant() {
      self.isCreatePlantOpen = false;
    },
    openCreateObservation(plantId?: string | null) {
      self.observationPresetPlantId = plantId ?? null;
      self.isCreateObservationOpen = true;
    },
    closeCreateObservation() {
      self.isCreateObservationOpen = false;
      self.observationPresetPlantId = null;
    },
  }));

export type TUiModalsStore = Instance<typeof UiModalsStore>;

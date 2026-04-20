import type { SnapshotIn } from "mobx-state-tree";
import { PrimitiveModel } from "./primitivesStore";
import type { TPrimitivesStore } from "./primitivesStore";

export type PrimitiveBridgeApi = {
  getAll: () => Array<SnapshotIn<typeof PrimitiveModel>>;
  setAll: (items: Array<SnapshotIn<typeof PrimitiveModel>>) => void;
  getSelectedId: () => string | null;
  setSelectedId: (id: string | null) => void;
};

export const createPrimitivesBridge = (
  primitivesStore: TPrimitivesStore,
): PrimitiveBridgeApi => ({
  getAll: () =>
    primitivesStore.items.map((item) => ({
      id: item.id,
      key: item.key,
      name: item.name,
      valueType: item.valueType,
      unit: item.unit,
      validation: item.validation ?? null,
      status: item.status,
      version: item.version,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    })),
  setAll: (items) => primitivesStore.setAll(items),
  getSelectedId: () => primitivesStore.selectedId,
  setSelectedId: (id) => primitivesStore.setSelected(id),
});

import { cast, flow, types } from "mobx-state-tree";
import type { Instance, SnapshotIn } from "mobx-state-tree";

const PrimitiveValueType = types.enumeration("PrimitiveValueType", [
  "number",
  "string",
  "boolean",
  "json",
]);

const PrimitiveStatus = types.enumeration("PrimitiveStatus", [
  "active",
  "deprecated",
]);

export const PrimitiveModel = types.model("Primitive", {
  id: types.identifier,
  key: types.string,
  name: types.string,
  valueType: PrimitiveValueType,
  unit: types.maybeNull(types.string),
  validation: types.maybeNull(types.frozen<Record<string, unknown>>()),
  status: PrimitiveStatus,
  version: types.number,
  createdAt: types.string,
  updatedAt: types.string,
});

const PrimitiveApi = types
  .model("PrimitiveApi", {})
  .actions(() => ({
    fetchPrimitives: flow(function* fetchPrimitives() {
      return [] as SnapshotIn<typeof PrimitiveModel>[];
    }),
  }));

export const PrimitivesStore = types
  .model("PrimitivesStore", {
    items: types.array(PrimitiveModel),
    selectedId: types.maybeNull(types.string),
    isLoading: false,
    error: types.maybeNull(types.string),
  })
  .volatile(() => ({
    api: PrimitiveApi.create({}),
  }))
  .views((self) => ({
    get selected() {
      return self.items.find((item) => item.id === self.selectedId) ?? null;
    },
    get byKey() {
      return new Map(self.items.map((item) => [item.key, item]));
    },
  }))
  .actions((self) => {
    const setAll = (items: SnapshotIn<typeof PrimitiveModel>[]) => {
      self.items = cast(items);
    };
    const upsert = (item: SnapshotIn<typeof PrimitiveModel>) => {
      const index = self.items.findIndex((entry) => entry.id === item.id);
      if (index >= 0) {
        self.items[index] = cast(item);
        return;
      }
      self.items.push(cast(item));
    };
    const remove = (id: string) => {
      self.items.replace(self.items.filter((item) => item.id !== id));
      if (self.selectedId === id) {
        self.selectedId = null;
      }
    };
    const setSelected = (id: string | null) => {
      self.selectedId = id;
    };
    const setLoading = (value: boolean) => {
      self.isLoading = value;
    };
    const setError = (value: string | null) => {
      self.error = value;
    };

    return {
      setAll,
      upsert,
      remove,
      setSelected,
      setLoading,
      setError,
      load: flow(function* load() {
        setLoading(true);
        setError(null);
        try {
          const items = (yield self.api.fetchPrimitives()) as SnapshotIn<
            typeof PrimitiveModel
          >[];
          setAll(items);
        } catch (error) {
          setError(error instanceof Error ? error.message : "Load failed");
        } finally {
          setLoading(false);
        }
      }),
    };
  });

export type TPrimitive = Instance<typeof PrimitiveModel>;
export type TPrimitivesStore = Instance<typeof PrimitivesStore>;

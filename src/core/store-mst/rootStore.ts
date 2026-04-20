import { onPatch, types } from "mobx-state-tree";
import type { Instance } from "mobx-state-tree";
import { featureFlags } from "@/core/featureFlags";
import { PrimitivesStore } from "./primitives/primitivesStore";

export const RootMstStore = types.model("RootMstStore", {
  primitives: PrimitivesStore,
});

export function createRootMstStore() {
  const store = RootMstStore.create({
    primitives: {
      items: [],
      selectedId: null,
      isLoading: false,
      error: null,
    },
  });

  if (import.meta.env.DEV) {
    onPatch(store.primitives, (patch) => {
      if (!featureFlags.primitivesMstEnabled) return;
      // Lightweight patch trace for migration debugging.
      console.debug("[mst:primitives]", patch);
    });
  }

  return store;
}

export type TRootMstStore = Instance<typeof RootMstStore>;

import { onPatch, types } from "mobx-state-tree";
import type { IAnyModelType, Instance } from "mobx-state-tree";

import { GrowingRootStore } from "@growing/mst-models";

import { featureFlags } from "@/core/featureFlags";
import { AuthStore } from "./auth";
import { loadPersistedUser } from "./auth/authPersist";
import { CatalogStore } from "./catalog/catalogStore";
import { defaultPreferencesSnapshot, PreferencesStore } from "./preferences/preferencesStore";
import { PrimitivesStore } from "./primitives/primitivesStore";
import { UiModalsStore } from "./ui/uiModalsStore";

const defaultPrimitives = {
  items: [],
  selectedId: null,
  isLoading: false,
  error: null,
};

function buildAuthInitialState() {
  const user = loadPersistedUser();
  if (!user) {
    return {};
  }

  return {
    auth: {
      userData: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar?.url ? { url: user.avatar.url } : null,
      },
    },
  };
}

function buildAppMstInitialState() {
  return {
    ...buildAuthInitialState(),
    preferences: defaultPreferencesSnapshot,
  };
}

/** GrowingRootStore + app slices (auth, primitives). Cast needed for mst-gql compose typings. */
export const RootMstStore = (GrowingRootStore as unknown as IAnyModelType).props({
  auth: types.optional(AuthStore, {}),
  preferences: types.optional(PreferencesStore, defaultPreferencesSnapshot),
  uiModals: types.optional(UiModalsStore, {}),
  catalog: types.optional(CatalogStore, {}),
  primitives: types.optional(PrimitivesStore, defaultPrimitives),
});

export { buildAppMstInitialState, buildAuthInitialState };

export type TRootMstStore = Instance<typeof RootMstStore>;

export function attachMstDebugPatches(store: TRootMstStore): TRootMstStore {
  if (import.meta.env.DEV) {
    onPatch(store.primitives, patch => {
      if (!featureFlags.primitivesMstEnabled) return;
      console.debug("[mst:primitives]", patch);
    });
  }
  return store;
}

import { useEffect } from "react";

import type { RegistryProfile } from "@growing/contracts";

import { useRootMstStore } from "@/core/store-mst/provider";

/** Registry profile by key. Wrap consumer in `observer()`. */
export const useRegistryProfile = (key?: string) => {
  const store = useRootMstStore();
  const profileKey = key?.trim() ?? "";
  const ui = store.registryProfileDetailUi;

  useEffect(() => {
    if (!profileKey) {
      return;
    }

    void store.fetchRegistryProfile(profileKey);
  }, [store, profileKey]);

  const data = profileKey
    ? ((store.registryProfiles.get(profileKey) as RegistryProfile | undefined) ?? null)
    : null;

  const isActiveKey = ui.key === profileKey;

  return {
    data,
    isFetching: isActiveKey && ui.isLoading,
    isError: isActiveKey && Boolean(ui.error),
    error: isActiveKey ? ui.error : null,
  };
};

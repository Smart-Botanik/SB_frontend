import { useCallback } from "react";

import type { ILoggedUser } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useUser = () => {
  const store = useRootMstStore();
  const auth = store.auth;

  const userData: ILoggedUser | null = auth.userData
    ? {
        id: auth.userData.id,
        username: auth.userData.username,
        email: auth.userData.email,
        avatar: auth.userData.avatar?.url ? { url: auth.userData.avatar.url } : undefined,
      }
    : null;

  return {
    userData,
    isLoggedIn: auth.isLoggedIn,
  };
};

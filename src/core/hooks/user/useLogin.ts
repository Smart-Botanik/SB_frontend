import { useCallback } from "react";

import type { ILoginForm } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";

export const useLogin = () => {
  const store = useRootMstStore();
  const auth = store.auth;

  const login = useCallback(
    async (payload: ILoginForm) => {
      await auth.login(payload);
    },
    [auth],
  );

  return {
    loginErrorMessage: auth.logging.errorMessage,
    isLogging: auth.logging.status === "pending",
    isLoggedIn: auth.isLoggedIn,
    login,
  };
};

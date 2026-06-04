import { useCallback } from "react";

import type { IRegistrationForm } from "@/interfaces";

import { ELoadingState } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

export const useRegistration = () => {
  const store = useRootMstStore();
  const auth = store.auth;

  const registration = useCallback(
    async (payload: IRegistrationForm) => {
      await auth.register({
        username: payload.username,
        email: payload.email,
        password: payload.password,
      });
    },
    [auth],
  );

  return {
    isCreating: auth.creating.status === ELoadingState.PENDING,
    registrationErrorMessage: auth.creating.errorMessage,
    registration,
  };
};

import { useCallback } from "react";

import { useAppSelector } from "../store/useAppSelector";
import { useDispatch } from "../store/useDispatch";

import type { IRegistrationForm } from "@/interfaces";

import { ELoadingState } from "@/core/enums";
import { userRegistration } from "@/core/store";

export const useRegistration = () => {
  const dispatch = useDispatch();
  const registrationErrorMessage = useAppSelector(
    (state) => state.user.creating.errorMessage
  );
  const isCreating = useAppSelector(
    (state) => state.user.creating.status === ELoadingState.PENDING
  );
  const registration = useCallback(
    (payload: IRegistrationForm) => {
      return dispatch(userRegistration(payload));
    },
    [dispatch]
  );

  return {
    isCreating,
    registrationErrorMessage,

    registration,
  };
};

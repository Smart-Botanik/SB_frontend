import { useCallback } from "react";

import { userRegistration } from "@/store";
import { useDispatch } from "../store/useDispatch";
import { useAppSelector } from "../store/useAppSelector";

import { ELoadingState } from "@/enums";

import type { IRegistrationForm } from "@/interfaces";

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

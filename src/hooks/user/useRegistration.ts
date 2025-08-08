import { useCallback } from "react";

import { userRegistration } from "@/store";
import { useAuth } from "./useAuth";
import { useDispatch } from "../store/useDispatch";
import { useAppSelector } from "../store/useAppSelector";

import { ELoadingState } from "@/enums";

import type { IRegistrationForm } from "@/interfaces";

export const useRegistration = () => {
  const dispatch = useDispatch();
  const { login } = useAuth();
  const registrationErrorMessage = useAppSelector(
    (state) => state.user.creating.errorMessage
  );
  const isCreating = useAppSelector(
    (state) => state.user.creating.status === ELoadingState.PENDING
  );
  const registration = useCallback(
    (payload: IRegistrationForm) => {
      return dispatch(userRegistration(payload)).then(() => {
        return login({
          username: payload.username,
          password: payload.password,
        });
      });
    },
    [dispatch, login]
  );

  return {
    isCreating,
    registration,
    registrationErrorMessage,
  };
};

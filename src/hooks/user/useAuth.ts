import { useCallback } from "react";

import { userLogin } from "@/store";
import { ELoadingState } from "@/enums";

import { useAppSelector, useDispatch } from "../store";

import type { ILoginForm } from "@/interfaces";

export const useAuth = () => {
  const dispatch = useDispatch();
  const loginErrorMessage = useAppSelector(
    (state) => state.user.logging.errorMessage
  );
  const isLoggedIn = useAppSelector((state) => !!state.user.userData?.id);
  const isLogging = useAppSelector(
    (state) => state.user.logging.status === ELoadingState.PENDING
  );

  const login = useCallback(
    (payload: ILoginForm) => dispatch(userLogin(payload)),
    [dispatch]
  );

  return { loginErrorMessage, isLogging, isLoggedIn, login };
};

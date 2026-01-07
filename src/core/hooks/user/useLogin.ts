import { useCallback } from "react";

import { useAppSelector, useDispatch } from "../store";

import type { ILoginForm } from "@/interfaces";

import { authTransport, useLoginMutation } from "@/core/api";
import { userSlice } from "@/core/store/userSlice";

export const useLogin = () => {
  const dispatch = useDispatch();
  const [userLogin, { isLoading }] = useLoginMutation();
  const loginErrorMessage = useAppSelector(state => state.user.logging.errorMessage);
  const isLoggedIn = useAppSelector(state => !!state.user.userData?.id);
  // const isLogging = useAppSelector(state => state.user.logging.status === ELoadingState.PENDING);

  const login = useCallback(
    (payload: ILoginForm) => {
      userLogin(payload).then(({ data }) => {
        if (data) {
          authTransport.setTokens({ accessToken: data?.jwt || "", refreshToken: "" });
          dispatch(userSlice.actions.setUser(data.user));
        }
      });
    },
    [dispatch, userLogin]
  );

  return { loginErrorMessage, isLogging: isLoading, isLoggedIn, login };
};

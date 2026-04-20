import { useCallback } from "react";

import { useAppSelector } from "../store/useAppSelector";
import { useDispatch } from "../store/useDispatch";

import type { IRegistrationForm } from "@/interfaces";

import { authTransport } from "@/core/api/authTransport";
import { useRegisterMutation } from "@/core/api/userApi";
import { ELoadingState } from "@/core/enums";
import { userSlice } from "@/core/store/userSlice";

export const useRegistration = () => {
  const dispatch = useDispatch();
  const [userRegister, { isLoading }] = useRegisterMutation();
  const registrationErrorMessage = useAppSelector(state => state.user.creating.errorMessage);
  const isCreating = useAppSelector(state => state.user.creating.status === ELoadingState.PENDING);
  const registration = useCallback(
    (payload: IRegistrationForm) => {
      dispatch(
        userSlice.actions.setCreating({
          status: ELoadingState.PENDING,
          errorMessage: null,
        })
      );

      userRegister({
        username: payload.username,
        email: payload.email,
        password: payload.password,
      }).then(({ data, error }) => {
        if (data) {
          authTransport.setTokens({ accessToken: data?.jwt || "", refreshToken: "" });
          dispatch(userSlice.actions.setUser(data.user));
          dispatch(
            userSlice.actions.setCreating({ status: ELoadingState.IDLE, errorMessage: null })
          );
          return;
        }

        const status: number | undefined =
          (error as any)?.status ??
          (error as any)?.originalStatus ??
          (error as any)?.response?.status;

        const message =
          status === 409 ? "Пользователь уже существует в системе" : "Ошибка регистрации";
        dispatch(
          userSlice.actions.setCreating({ status: ELoadingState.IDLE, errorMessage: message })
        );
      });
    },
    [dispatch, userRegister]
  );

  return {
    isCreating,
    registrationErrorMessage,

    registration,
  };
};

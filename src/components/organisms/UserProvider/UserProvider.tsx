import React, { useEffect } from "react";

import { loginByToken, userSlice } from "@/store";
import { useAppSelector, useAuthTokens, useDispatch } from "@/hooks";

import { authTransport } from "@/api";

export const UserProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const dispatch = useDispatch();
  const { tokens } = useAuthTokens();
  const userData = useAppSelector((state) => state.user.userData);

  useEffect(() => {
    // Если есть токены, но нет пользователя -> получить пользователя
    if (tokens && !userData) {
      authTransport.userByToken().then(() => {
        dispatch(loginByToken());
      });
    }

    // Если нет токенов, то очистить пользователя
    if (!tokens) {
      dispatch(userSlice.actions.clearUser());
    }

    // Подписаться на обновление токенов
    // И если нет токенов, очистить пользователя
    return authTransport.onRefreshToken(() => {
      const tokens = authTransport.getToken();

      if (!tokens) {
        dispatch(userSlice.actions.clearUser());
      }
    });
  }, [dispatch, tokens, userData]);

  return <>{children}</>;
};

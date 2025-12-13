import React, { useEffect } from "react";

import { authTransport } from "@/core/api";
import { useAppSelector, useAuthTokens, useDispatch } from "@/core/hooks";
import { userByToken, userSlice } from "@/core/store";


export const UserProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const dispatch = useDispatch();
  const { tokens } = useAuthTokens();
  const userData = useAppSelector((state) => state.user.userData);

  useEffect(() => {
    // Если есть токены, но нет пользователя -> получить пользователя
    if (tokens.accessToken && !userData) {
      dispatch(userByToken());
    }

    // Если нет токенов, то очистить пользователя
    if (!tokens?.accessToken) {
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

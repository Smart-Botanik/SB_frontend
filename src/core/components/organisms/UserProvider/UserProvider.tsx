import React, { useEffect } from "react";

import { useLoginMutation, useGetCurrentUserQuery, useLazyGetCurrentUserQuery } from "@/core/api";
``;
import { useAppSelector, useAuthTokens, useDispatch } from "@/core/hooks";
import { userSlice } from "@/core/store";

export const UserProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const dispatch = useDispatch();
  const { tokens } = useAuthTokens();
  const userData = useAppSelector(state => state.user.userData);
  const [userByToken, { isSuccess, isLoading }] = useLazyGetCurrentUserQuery();
  // rest.isSuccess
  // const data = useGetCurrentUserQuery();

  // console.log("data, ", authTransport.getToken(), userData);
  // const { refetch } = useGetCurrentUserQuery(undefined, { skip: true });
  // const [login, { isLoading }] = useLoginMutation();
  // const userData = useAppSelector(state => state.user.userData);

  useEffect(() => {
    // console.log(authTransport.getToken());
    // dispatch(userSlice.actions.clearUser());
    // authTransport.logout();
    // Если есть токены, но нет пользователя -> получить пользователя
    if (tokens.accessToken && !userData) {
      userByToken().then(({ data: user }) => {
        if (user) {
          dispatch(userSlice.actions.setUser(user));
        }
      });
    }

    // Если нет токенов, то очистить пользователя
    // if (!tokens?.accessToken) {
    //   dispatch(userSlice.actions.clearUser());
    // }

    // Подписаться на обновление токенов
    // И если нет токенов, очистить пользователя
    // return authTransport.onRefreshToken(() => {

    //   const tokens = authTransport.getToken();
    //   if (!tokens.accessToken) {
    //     dispatch(userSlice.actions.clearUser());
    //   }
    // });
  }, [dispatch, tokens, userByToken, userData]);

  return <>{children}</>;
};

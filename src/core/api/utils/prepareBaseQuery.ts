import { fetchBaseQuery } from "@reduxjs/toolkit/query";

import { authTransport } from "../authTransport";

import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

import { backendUrls } from "@/core/routing/routes";

const createBaseQuery = (baseUrl: string) =>
  fetchBaseQuery({
    baseUrl,
    prepareHeaders: headers => {
      const token = authTransport.getToken();

      if (token) {
        headers.set("authorization", `Bearer ${token.accessToken}`);
      }
      headers.set("Content-Type", "application/json");
      return headers;
    },
  });

// Оборачиваем базовый запрос для обработки 401
export const createPrepareBaseQuery = (
  baseUrl: string
): BaseQueryFn<
  string | FetchArgs, // Тип аргументов запроса
  unknown, // Тип данных ответа
  FetchBaseQueryError // Тип ошибки
> => {
  const baseQuery = createBaseQuery(baseUrl);

  return async (args, api, extraOptions) => {
    // 1. Выполняем исходный запрос
    const result = await baseQuery(args, api, extraOptions);

    const resultData = result.data as any;
    const gqlErrors: any[] | undefined = Array.isArray(resultData?.errors)
      ? resultData.errors
      : undefined;
    const hasUnauthenticatedGqlError = !!gqlErrors?.some(
      e =>
        e?.extensions?.code === "UNAUTHENTICATED" ||
        e?.message === "UNAUTHENTICATED" ||
        e?.message === "Unauthorized" ||
        e?.message === "UnauthorizedException"
    );

    const hasForbiddenGqlError = !!gqlErrors?.some(
      e =>
        e?.extensions?.code === "FORBIDDEN" ||
        e?.extensions?.code === "UNAUTHORIZED" ||
        e?.message === "FORBIDDEN" ||
        e?.message === "Access denied" ||
        e?.message === "Access denied. You don't have permission"
    );

    // 2. Проверяем, является ли ошибка 401 или 403
    if (
      (result.error && (result.error.status === 401 || result.error.status === 403)) ||
      hasUnauthenticatedGqlError ||
      hasForbiddenGqlError
    ) {
      console.log("Got authorization error (401/403), logging out...");

      // 3. Если 401 или 403, диспетчеризируем действие выхода из системы
      // Это очистит токен в Redux и может перенаправить пользователя на страницу входа
      // api.dispatch(loggedOut());
      authTransport.logout();

      // В случае, если вы реализуете *автоматическое обновление токена (re-authorization)*:
      /*
      const refreshResult = await rawBaseQuery('/refreshToken', api, extraOptions);
      if (refreshResult.data) {
        api.dispatch(tokenReceived(refreshResult.data));
        // Повторно выполняем исходный запрос
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(loggedOut());
      }
      */
    }

    // 4. Возвращаем результат (оригинальный результат или повторный, если было обновление токена)
    return result;
  };
};

export const prepareBaseQuery = createPrepareBaseQuery(backendUrls.graphql);

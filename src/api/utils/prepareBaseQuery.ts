// import { graphqlRequestBaseQuery } from "@rtk-query/graphql-request-base-query";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";


import { GRAPHQL_URL } from "../../urls";
import { authTransport } from "../authTransport";

import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";


const baseQuery = fetchBaseQuery({
  baseUrl: "/graphql",
  prepareHeaders: (headers) => {
    const token = authTransport.getToken();

    // console.log("token", token);
    if (token) {
      headers.set("authorization", `Bearer ${token.accessToken}`);
    }
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

// Оборачиваем базовый запрос для обработки 401
export const prepareBaseQuery: BaseQueryFn<
  string | FetchArgs, // Тип аргументов запроса
  unknown, // Тип данных ответа
  FetchBaseQueryError // Тип ошибки
> = async (args, api, extraOptions) => {
  // 1. Выполняем исходный запрос
  const result = await baseQuery(args, api, extraOptions);

  // 2. Проверяем, является ли ошибка 401
  if (result.error && result.error.status === 401) {
    console.log("Got 401, logging out...");

    // 3. Если 401, диспетчеризируем действие выхода из системы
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

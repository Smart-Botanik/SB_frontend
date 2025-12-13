import { Navigate } from "react-router-dom";

import { useAppSelector } from "@/core/hooks";
import { AUTH_PAGE, DIARIES_URL } from "@/core/urls";

export const NavigateToDiariesPage = () => {
  // Имеется доступ к diaries page, только когда есть user id
  const userId = useAppSelector(state => {
    return state.user?.userData?.id;
  });

  // Если у пользователя присутствуют только токены
  // он будет редиректнут на страницу авторизации
  // Затем производиться логин по токенам, если они валидны
  // -> логиниться;
  // Редиректиться обратно на страницу diaries page
  return userId ? <Navigate to={DIARIES_URL} /> : <Navigate to={AUTH_PAGE} />;
};

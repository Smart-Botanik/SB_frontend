import { Navigate } from "react-router-dom";

import { AUTH_PAGE, PLANTS_URL } from "@/urls";
import { useAppSelector } from "@/hooks";

export const NavigateToPlantsPage = () => {
  // Имеется доступ к plants page, только когда есть user id
  const userId = useAppSelector((state) => {
    return state.user?.userData?.id;
  });

  // Если у пользователя присутствуют только токены
  // он будет редиректнут на страницу авторизации
  // Затем производиться логин по токенам, если они валидны
  // -> логиниться;
  // Редиректиться обратно на страницу plants page
  return userId ? <Navigate to={PLANTS_URL} /> : <Navigate to={AUTH_PAGE} />;
};

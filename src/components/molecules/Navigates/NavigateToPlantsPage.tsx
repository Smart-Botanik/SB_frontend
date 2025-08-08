import { Navigate } from "react-router-dom";

import { AUTH_PAGE, PLANTS_URL } from "@/urls";
import { useAppSelector } from "@/hooks";

export const NavigateToPlantsPage = () => {
  const userId = useAppSelector((state) => {
    return state.user?.userData?.id;
  });

  return userId ? <Navigate to={PLANTS_URL} /> : <Navigate to={AUTH_PAGE} />;
};

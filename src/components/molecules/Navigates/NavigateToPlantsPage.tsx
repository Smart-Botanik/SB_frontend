import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { PLANTS_URL } from "@/urls";

import type { IStoreState } from "@/interfaces";

export const NavigateToPlantsPage = () => {
  const userId = useSelector((state: IStoreState) => {
    return state.user?.userData?.id;
  });

  return userId ? <Navigate to={PLANTS_URL} /> : null;
};

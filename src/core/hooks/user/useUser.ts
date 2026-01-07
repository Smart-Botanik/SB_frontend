import { useCallback } from "react";

import { useAppSelector } from "../store";

export const useUser = () => {
  const userData = useAppSelector(state => state.user.userData);

  const isLoggedIn = !!userData?.id;

  return { userData, isLoggedIn };
};

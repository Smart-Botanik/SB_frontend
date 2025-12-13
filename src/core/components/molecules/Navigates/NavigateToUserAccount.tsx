import { Navigate } from "react-router-dom";

import { useAuth } from "@/core/hooks";
import { ACCOUNT_URL } from "@/core/urls";

export const NavigateToUserAccount = () => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <Navigate to={ACCOUNT_URL} /> : null;
};

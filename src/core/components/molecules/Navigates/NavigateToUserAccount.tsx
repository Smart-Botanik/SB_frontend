import { Navigate } from "react-router-dom";

import { useLogin } from "@/core/hooks";
import { ACCOUNT_URL } from "@/core/urls";

export const NavigateToUserAccount = () => {
  const { isLoggedIn } = useLogin();

  return isLoggedIn ? <Navigate to={ACCOUNT_URL} /> : null;
};

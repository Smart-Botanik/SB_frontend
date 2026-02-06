import { Navigate } from "react-router-dom";

import { useLogin } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const NavigateToUserAccount = () => {
  const { isLoggedIn } = useLogin();

  return isLoggedIn ? <Navigate to={routes.account()} /> : null;
};

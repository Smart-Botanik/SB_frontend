import { Navigate } from "react-router-dom";

import { ACCOUNT_URL } from "@/urls";

import { useAuth } from "@/hooks";

// import { useUser } from "../../../users/hooks";

export const NavigateToUserAccount = () => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <Navigate to={ACCOUNT_URL} /> : null;
};

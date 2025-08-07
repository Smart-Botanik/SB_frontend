import { Navigate } from "react-router-dom";

import { ACCOUNT_URL } from "../../constants/urls";

import { useUser } from "../../../users/hooks";

export const NavigateToUserAccount = () => {
  const { getUserState } = useUser();
  const { isLoggedIn } = getUserState();

  return isLoggedIn ? <Navigate to={ACCOUNT_URL} /> : null;
};

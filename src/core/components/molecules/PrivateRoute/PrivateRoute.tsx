import React from "react";

import { Navigate, type RouteProps, Outlet } from "react-router-dom";

import { useLogin } from "@/core/hooks";
import { AUTH_PAGE } from "@/core/urls";

export const PrivateRoute: React.FC<RouteProps> = () => {
  const { isLoggedIn } = useLogin();

  if (!isLoggedIn) {
    return <Navigate to={AUTH_PAGE} />;
  }

  return <Outlet />;
};

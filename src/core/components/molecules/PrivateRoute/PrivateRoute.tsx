import React from "react";

import { Navigate, type RouteProps, Outlet } from "react-router-dom";

import { useLogin } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const PrivateRoute: React.FC<RouteProps> = () => {
  const { isLoggedIn } = useLogin();

  if (!isLoggedIn) {
    return <Navigate to={routes.authRoot()} />;
  }

  return <Outlet />;
};

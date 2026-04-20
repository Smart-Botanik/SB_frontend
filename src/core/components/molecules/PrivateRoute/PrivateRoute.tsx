import React from "react";

import { Navigate, type RouteProps, Outlet } from "react-router-dom";

import { useUser } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const PrivateRoute: React.FC<RouteProps> = () => {
  const { isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <Navigate to={routes.authRoot()} />;
  }

  return <Outlet />;
};

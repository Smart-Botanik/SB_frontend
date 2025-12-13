import React from "react";

import { Navigate, type RouteProps, Outlet } from "react-router-dom";

import { useAuth } from "@/core/hooks";
import { AUTH_PAGE } from "@/core/urls";

export const PrivateRoute: React.FC<RouteProps> = () => {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to={AUTH_PAGE} />;
  }

  return <Outlet />;
};

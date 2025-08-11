import React from "react";
import { Navigate, type RouteProps, Outlet } from "react-router-dom";

import { AUTH_PAGE } from "@/urls";
import { useAuth } from "@/hooks";

export const PrivateRoute: React.FC<RouteProps> = () => {
  const { isLoggedIn } = useAuth();
  console.log("PrivateRoute");

  if (!isLoggedIn) {
    return <Navigate to={AUTH_PAGE} />;
  }

  return <Outlet />;
};

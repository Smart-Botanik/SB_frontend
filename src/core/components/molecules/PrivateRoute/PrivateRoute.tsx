import React from "react";

import { observer } from "mobx-react-lite";
import { Navigate, type RouteProps, Outlet } from "react-router-dom";

import { useUser } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const PrivateRoute = observer(() => {
  const { isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <Navigate to={routes.authRoot()} />;
  }

  return <Outlet />;
});

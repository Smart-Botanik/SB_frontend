import React from "react";
import { Navigate, type RouteProps } from "react-router-dom";

// import { AUTH_PAGE } from '@/constants';
// import {}
// import { useUser } from '../../../users/hooks';

import { AUTH_PAGE } from "@/urls";
import { useAuth } from "@/hooks";

export const PrivateRoute: React.FC<RouteProps> = ({ children }) => {
  const { isLoggedIn } = useAuth();

  const isLogging = false;
  const tokens = {
    accessToken: "",
  };

  return isLoggedIn || isLogging || tokens.accessToken ? (
    <>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement<
            typeof child.props & { isLoading: boolean }
          >(child, {
            isLoading: isLogging,
          });
        }
      })}
    </>
  ) : (
    <Navigate to={AUTH_PAGE} />
  );
};

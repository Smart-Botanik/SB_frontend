import React from 'react';
import { Navigate, RouteProps } from 'react-router-dom';

import { AUTH_PAGE } from '../../constants';
import { useUser } from '../../../users/hooks';

export const PrivateRoute: React.FC<RouteProps> = ({ children }) => {
  const { getUserState } = useUser();
  const { isLogging, tokens } = getUserState();

  const isLoggedIn = true;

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

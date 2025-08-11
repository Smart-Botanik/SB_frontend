import { useCallback, useEffect } from "react";
import { useParams } from "react-router-dom";

import { LoginPage } from "@/pages";

import { useAppRouter, useRegistration, useAuth } from "@/hooks";
import { EAuthForm } from "@/enums";

import type { IRegistrationForm } from "@/interfaces";

export const LoginPageContainer = () => {
  const { loginErrorMessage, isLogging, isLoggedIn, login } = useAuth();
  const { isCreating, registration, registrationErrorMessage } =
    useRegistration();
  const { goToIndexPage, goToAuthorizationPage, goToDiariesPage } =
    useAppRouter();
  const { formType } = useParams();
  const authFormVariants = Object.values(EAuthForm);

  const handleRegistration = useCallback(
    (payload: IRegistrationForm) => {
      registration(payload)
        .then(() => {
          return login({
            username: payload.username,
            password: payload.password,
          });
        })
        .then(() => goToDiariesPage());
    },
    [goToDiariesPage, login, registration]
  );

  useEffect(() => {
    if (!authFormVariants.includes(formType as EAuthForm)) {
      goToAuthorizationPage();
    }
  }, [authFormVariants, formType, goToAuthorizationPage]);

  useEffect(() => {
    if (isLoggedIn) {
      goToIndexPage();
    }
  }, [goToIndexPage, isLoggedIn]);

  return (
    <LoginPage
      onRegistration={handleRegistration}
      onLogin={login}
      isLoading={isLogging || isCreating}
      loginErrorMessage={loginErrorMessage || ""}
      registrationErrorMessage={registrationErrorMessage || ""}
    />
  );
};

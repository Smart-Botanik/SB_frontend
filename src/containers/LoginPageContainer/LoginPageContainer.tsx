import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { LoginPage } from "@/pages";

import { useAppRouter, useRegistration, useLogin, useAuth } from "@/hooks";
import { EAuthForm } from "@/enums";

export const LoginPageContainer = () => {
  const { goToIndexPage, goToAuthorizationPage } = useAppRouter();
  const { isLoggedIn } = useAuth();
  const { isCreating, registration, registrationErrorMessage } =
    useRegistration();
  const { login, loginErrorMessage, isLogging } = useLogin();
  const { formType } = useParams();
  const authFormVariants = Object.values(EAuthForm);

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
      onRegistration={registration}
      onLogin={login}
      isLoading={isLogging || isCreating}
      loginErrorMessage={loginErrorMessage || ""}
      registrationErrorMessage={registrationErrorMessage || ""}
    />
  );
};

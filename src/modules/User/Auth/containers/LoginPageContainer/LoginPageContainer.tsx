import { useEffect } from "react";

import { useParams } from "react-router-dom";

import { EAuthForm } from "@/core/enums";
import { useAppRouter, useRegistration, useAuth } from "@/core/hooks";
import { LoginPage } from "@/modules/User/Auth";

export const LoginPageContainer = () => {
  const { loginErrorMessage, isLogging, isLoggedIn, login } = useAuth();
  const { isCreating, registrationErrorMessage, registration } = useRegistration();
  const { goToIndexPage, goToAuthorizationPage } = useAppRouter();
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


import { useCallback, useState } from "react";

export const useLogin = () => {
  const [isLogging, setIsLogging] = useState(false);
  const login = useCallback(() => {}, []);
  const loginErrorMessage = "";

  return {
    isLogging,
    login,
    loginErrorMessage,
  };
};

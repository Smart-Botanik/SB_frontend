import { useCallback, useState } from "react";

export const useRegistration = () => {
  const [isCreating, setIsCreating] = useState(false);
  const registration = useCallback(() => {}, []);
  const registrationErrorMessage = "";

  return {
    isCreating,
    registration,
    registrationErrorMessage,
  };
};

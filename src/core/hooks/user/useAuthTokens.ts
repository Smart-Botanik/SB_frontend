import { useEffect, useState } from "react";

import type { ITokens } from "@/interfaces";

import { authTransport } from "@/core/api";

export const useAuthTokens = () => {
  const [tokens, setTokens] = useState<ITokens>(authTransport.getToken());

  useEffect(() => {
    return authTransport.onRefreshToken(() => {
      const tokens = authTransport.getToken();

      // Always update tokens, even if they are cleared (logout case)
      setTokens(authTransport.getToken());
    });
  }, []);

  return { tokens };
};

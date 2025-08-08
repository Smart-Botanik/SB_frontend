import { useEffect, useState } from "react";

import { authTransport } from "@/api";

import type { ITokens } from "@/interfaces";

export const useAuthTokens = () => {
  const [tokens, setTokens] = useState<ITokens>(authTransport.getToken());

  useEffect(() => {
    return authTransport.onRefreshToken(() => {
      const tokens = authTransport.getToken();

      if (tokens.accessToken || tokens.refreshToken) {
        setTokens(authTransport.getToken());
      }
    });
  }, []);

  return { tokens };
};

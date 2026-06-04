import React, { useEffect } from "react";

import { observer } from "mobx-react-lite";

import { useAuthTokens } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";

export const UserProvider = observer(({ children }: React.PropsWithChildren) => {
  const store = useRootMstStore();
  const { tokens } = useAuthTokens();

  useEffect(() => {
    void store.auth.ensureSession();
  }, [store, tokens.accessToken]);

  return <>{children}</>;
});

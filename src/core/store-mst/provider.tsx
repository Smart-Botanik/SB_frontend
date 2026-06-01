import { createContext, useContext } from "react";

import { createAppMstRootStore } from "./createAppMstRootStore";
import type { TRootMstStore } from "./rootStore";

export const rootMstStore = createAppMstRootStore();

const RootMstContext = createContext<TRootMstStore>(rootMstStore);

export const RootMstProvider = RootMstContext.Provider;

export function useRootMstStore(): TRootMstStore {
  return useContext(RootMstContext);
}

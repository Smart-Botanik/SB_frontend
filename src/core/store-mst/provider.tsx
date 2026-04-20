import { createContext, useContext } from "react";
import { createRootMstStore } from "./rootStore";
import type { TRootMstStore } from "./rootStore";

export const rootMstStore = createRootMstStore();

const RootMstContext = createContext<TRootMstStore>(rootMstStore);

export const RootMstProvider = RootMstContext.Provider;

export function useRootMstStore() {
  return useContext(RootMstContext);
}

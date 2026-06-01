import { useEffect } from "react";

import type { ActionPathRegistry } from "@growing/contracts";

import { useRootMstStore } from "@/core/store-mst/provider";

export type UseActionPathRegistriesArgs = {
  limit?: number;
  offset?: number;
  targetType?: string;
};

/** Paginated ActionPathRegistry list. Wrap consumer in `observer()`. */
export const useActionPathRegistries = (args: UseActionPathRegistriesArgs = {}) => {
  const store = useRootMstStore();
  const ui = store.actionPathRegistriesListUi;
  const limit = args.limit ?? 200;
  const offset = args.offset ?? 0;
  const targetType = args.targetType;

  useEffect(() => {
    void store.fetchActionPathRegistries({ limit, offset, targetType });
  }, [store, limit, offset, targetType]);

  const items = store.actionPathRegistriesForList as ActionPathRegistry[];

  return {
    data: { items, total: ui.total },
    isFetching: ui.isLoading,
    isError: Boolean(ui.error),
    error: ui.error,
  };
};

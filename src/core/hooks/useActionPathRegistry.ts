import { useEffect, useState } from "react";

import type { ActionPathRegistry } from "@growing/contracts";

import { useRootMstStore } from "@/core/store-mst/provider";
import { normalizeActionPath } from "@/core/utils/registryPathUtils";

/** Lazy fetch ActionPathRegistry by path. Wrap consumer in `observer()`. */
export const useActionPathRegistry = (actionPath?: string) => {
  const store = useRootMstStore();
  const path = normalizeActionPath(actionPath ?? "");
  const cached = path ? store.registryEntries.get(path) : undefined;
  const [isFetching, setIsFetching] = useState(Boolean(path && !cached));
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!path) {
      setIsFetching(false);
      setIsError(false);
      return;
    }

    if (store.registryEntries.has(path)) {
      setIsFetching(false);
      return;
    }

    setIsFetching(true);
    setIsError(false);

    void store
      .fetchActionPathRegistry(path)
      .catch(() => setIsError(true))
      .finally(() => setIsFetching(false));
  }, [store, path]);

  const data = path
    ? ((store.registryEntries.get(path) as ActionPathRegistry | undefined) ?? null)
    : null;

  return {
    data,
    isFetching: isFetching && !data,
    isError,
  };
};

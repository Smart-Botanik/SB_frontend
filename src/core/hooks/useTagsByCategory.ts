import { useEffect } from "react";

import type { ITag } from "@/interfaces";
import type { TTagCategory } from "@/core/store-mst/catalog/catalogTypes";
import { useRootMstStore } from "@/core/store-mst/provider";

export type { TTagCategory };

/** Wrap consumer in `observer()` for reactive updates. */
export const useTagsByCategory = (category: TTagCategory | null | undefined) => {
  const catalog = useRootMstStore().catalog;

  useEffect(() => {
    if (!category) {
      return;
    }

    const ui = catalog.tagsCategoryState(category);
    if (!ui?.isLoaded && !ui?.isLoading) {
      void catalog.fetchTagsByCategory(category);
    }
  }, [catalog, category]);

  if (!category) {
    return { data: [] as ITag[], isLoading: false, isSuccess: false };
  }

  const ui = catalog.tagsCategoryState(category);

  return {
    data: catalog.tagsForCategory(category),
    isLoading: ui?.isLoading ?? false,
    isSuccess: ui?.isLoaded ?? false,
  };
};

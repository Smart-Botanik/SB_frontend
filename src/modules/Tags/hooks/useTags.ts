import { useEffect } from "react";

import type { ITag } from "@/interfaces";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive updates. */
export const useTags = () => {
  const catalog = useRootMstStore().catalog;

  useEffect(() => {
    if (!catalog.tagsAllUi.isLoaded && !catalog.tagsAllUi.isLoading) {
      void catalog.fetchTags();
    }
  }, [catalog]);

  return {
    tags: [...catalog.tagsAll] as ITag[],
    isLoading: catalog.tagsAllUi.isLoading,
    isSuccess: catalog.tagsAllUi.isLoaded,
  };
};

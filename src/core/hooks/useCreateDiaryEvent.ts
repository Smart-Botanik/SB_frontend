import { useCallback, useState } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapNestDiaryToIDiary } from "@/core/utils/diaryMappingUtils";
import type { IDiary } from "@/interfaces";

export const useCreateDiaryEvent = () => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const createDiaryEvent = useCallback(
    async (params: { diaryId: string; actionPath: string; payloadJson: string }) => {
      setIsCreating(true);
      setIsFailed(false);

      try {
        const diary = await store.createDiaryEvent(params);
        return mapNestDiaryToIDiary({
          ...diary,
          createdAt: String(diary.createdAt),
          current: (diary.current as Record<string, unknown> | null | undefined) ?? null,
        }) as IDiary;
      } catch (error) {
        setIsFailed(true);
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [store],
  );

  return {
    createDiaryEvent,
    isCreating,
    isFailed,
  };
};

import { useCallback, useState } from "react";

import type { EPlantEventType, IPlantEvent } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import {
  buildNestPlantEventPayload,
  resolveActionPathForEventType,
} from "@/core/utils/plantEventNestPayloadBuilder";

export type CreatePlantNestEventFromLegacyFormParams = {
  plantId: string;
  eventDate: string;
  type: EPlantEventType;
  payload?: IPlantEvent["payload"];
  tagIds?: string[];
};

/** Create Nest runtime event from legacy typed plant event forms. */
export const useCreatePlantNestEventFromLegacyForm = () => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const createPlantNestEventFromLegacyForm = useCallback(
    async (params: CreatePlantNestEventFromLegacyFormParams) => {
      setIsCreating(true);
      setIsFailed(false);

      try {
        const actionPath = resolveActionPathForEventType(params.type);
        const payload = buildNestPlantEventPayload({
          type: params.type,
          eventDate: params.eventDate,
          payload: params.payload,
          tagIds: params.tagIds,
        });

        await store.createNestPlantEvent({
          plantId: params.plantId,
          actionPath,
          payloadJson: JSON.stringify(payload),
        });

        if (store.plantNestTimelineUi.has(params.plantId.trim())) {
          await store.fetchPlantNestTimelinePage({
            plantId: params.plantId,
            networkOnly: true,
          });
        }

        return { documentId: params.plantId };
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
    createPlantNestEventFromLegacyForm,
    isCreating,
    isFailed,
  };
};

import { useCallback, useState } from "react";

import { message } from "antd";

import { useAppRouter } from "./ui";
import { useLocation } from "./useLocation";

import type { ILocationFormValues } from "@/modules/Locations/components/LocationForm";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapLocationFormToMstUpdateInput } from "@/core/utils/locationMappingUtils";

export const useEditLocation = (locationId?: string) => {
  const store = useRootMstStore();
  const { data, isLoading } = useLocation(locationId);
  const [isSaving, setIsSaving] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const { goToLocationPage } = useAppRouter();

  const editLocation = useCallback(
    async (values: ILocationFormValues) => {
      if (!locationId) {
        return;
      }

      setIsSaving(true);
      setIsFailed(false);

      try {
        await store.updateLocation(locationId, mapLocationFormToMstUpdateInput(values));
        message.success("Локация сохранена");
        goToLocationPage(locationId);
      } catch (error) {
        console.error("Failed to update location:", error);
        setIsFailed(true);
        message.error("Не удалось сохранить локацию");
        throw error;
      } finally {
        setIsSaving(false);
      }
    },
    [goToLocationPage, locationId, store],
  );

  return {
    data,
    editLocation,
    isFailed,
    isLoading,
    isSaving,
  };
};

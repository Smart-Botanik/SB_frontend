import { useCallback, useState } from "react";

import { message } from "antd";

import { useAppRouter } from "./ui";

import type { ILocationFormValues } from "@/modules/Locations/components/LocationForm";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapLocationFormToMstCreateInput } from "@/core/utils/locationMappingUtils";

export type UseCreateLocationOptions = {
  /** Redirect to `/locations/:id` after successful create (default: true). */
  navigateToDetail?: boolean;
};

export const useCreateLocation = (options: UseCreateLocationOptions = {}) => {
  const { navigateToDetail = true } = options;
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isCreatingFailed, setIsCreatingFailed] = useState(false);
  const { goToLocationPage } = useAppRouter();

  const createLocation = useCallback(
    async (values: ILocationFormValues) => {
      if (!values.name?.trim()) {
        return null;
      }

      setIsCreating(true);
      setIsCreatingFailed(false);

      try {
        const created = await store.createLocation(mapLocationFormToMstCreateInput(values));
        message.success("Локация создана");
        if (navigateToDetail) {
          goToLocationPage(created.id);
        }
        return created;
      } catch (error) {
        console.error("Failed to create location:", error);
        setIsCreatingFailed(true);
        message.error("Не удалось создать локацию");
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [goToLocationPage, navigateToDetail, store],
  );

  return {
    createLocation,
    isCreating,
    isCreatingFailed,
  };
};

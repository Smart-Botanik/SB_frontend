import { useCallback, useState } from "react";

import { message } from "antd";

import { useAppRouter } from "./ui";

import type { ILocationFormValues } from "@/modules/Locations/components/LocationForm";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapLocationFormToMstCreateInput } from "@/core/utils/locationMappingUtils";

export type UseCreateLocationOptions = {
  /** Redirect to `/locations/:id` after successful create (default: false — список локаций). */
  navigateToDetail?: boolean;
  /** Вызывается после успешного создания; при наличии навигация не выполняется. */
  onSuccess?: (locationId: string) => void;
};

export const useCreateLocation = (options: UseCreateLocationOptions = {}) => {
  const { navigateToDetail = false, onSuccess } = options;
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isCreatingFailed, setIsCreatingFailed] = useState(false);
  const { goToLocationPage, goToLocationsPage } = useAppRouter();

  const createLocation = useCallback(
    async (values: ILocationFormValues) => {
      if (!values.name?.trim()) {
        message.error("Укажите название локации");
        return null;
      }

      setIsCreating(true);
      setIsCreatingFailed(false);

      try {
        const created = await store.createLocation(mapLocationFormToMstCreateInput(values));
        message.success("Локация создана");
        if (onSuccess) {
          onSuccess(created.id);
        } else if (navigateToDetail) {
          goToLocationPage(created.id);
        } else {
          goToLocationsPage();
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
    [goToLocationPage, goToLocationsPage, navigateToDetail, onSuccess, store],
  );

  return {
    createLocation,
    isCreating,
    isCreatingFailed,
  };
};

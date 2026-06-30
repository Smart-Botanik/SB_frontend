import { useCallback, useState } from "react";

import { message } from "antd";

import { useAppRouter } from "./ui";
import { useCultivationUnit } from "./useCultivationUnit";

import type { ICultivationUnitFormValues } from "@/modules/CultivationUnits/components/CultivationUnitForm/CultivationUnitForm";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapCultivationUnitFormToMstUpdateInput } from "@/core/utils/cultivationUnitMappingUtils";
import {
  CULTIVATION_UNIT_READS_FROM_LOCATION,
  mapCultivationUnitFormToLocationUpdateInput,
} from "@/core/utils/locationCultivationUnitAdapter";

export const useEditCultivationUnit = (cultivationUnitId?: string) => {
  const store = useRootMstStore();
  const { data, isLoading, dataSource } = useCultivationUnit(cultivationUnitId);
  const [isSaving, setIsSaving] = useState(false);
  const { goToCultivationUnitPage } = useAppRouter();

  const editCultivationUnit = useCallback(
    async (values: ICultivationUnitFormValues) => {
      if (!cultivationUnitId) return;

      setIsSaving(true);
      try {
        const useLocationApi =
          CULTIVATION_UNIT_READS_FROM_LOCATION && dataSource !== "legacy-cultivation-unit";

        if (useLocationApi) {
          await store.updateLocation(
            cultivationUnitId,
            mapCultivationUnitFormToLocationUpdateInput(values),
          );
        } else {
          await store.updateCultivationUnit(
            cultivationUnitId,
            mapCultivationUnitFormToMstUpdateInput(values),
          );
        }
        message.success("Окружение сохранено");
        goToCultivationUnitPage(cultivationUnitId);
      } catch (error) {
        console.error("Failed to update cultivation unit:", error);
        message.error("Не удалось сохранить окружение");
        throw error;
      } finally {
        setIsSaving(false);
      }
    },
    [cultivationUnitId, dataSource, goToCultivationUnitPage, store],
  );

  return { data, editCultivationUnit, isLoading, isSaving };
};

import { useCallback, useState } from "react";

import { message } from "antd";
import { useSearchParams } from "react-router-dom";

import { useAppRouter } from "./ui";

import type { ICultivationUnitFormValues } from "@/modules/CultivationUnits/components/CultivationUnitForm/CultivationUnitForm";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapCultivationUnitFormToMstCreateInput } from "@/core/utils/cultivationUnitMappingUtils";

export const useCreateCultivationUnit = () => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);
  const { goToCultivationUnitPage } = useAppRouter();
  const [searchParams] = useSearchParams();
  const defaultPrimaryLocationId = searchParams.get("primaryLocationId") ?? undefined;

  const createCultivationUnit = useCallback(
    async (values: ICultivationUnitFormValues) => {
      setIsCreating(true);
      try {
        const created = await store.createCultivationUnit(
          mapCultivationUnitFormToMstCreateInput(values),
        );
        message.success("Окружение создано");
        goToCultivationUnitPage(created.id);
      } catch (error) {
        console.error("Failed to create cultivation unit:", error);
        message.error("Не удалось создать окружение");
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [goToCultivationUnitPage, store],
  );

  return { createCultivationUnit, isCreating, defaultPrimaryLocationId };
};

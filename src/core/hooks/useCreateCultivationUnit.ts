import { useCallback, useState } from "react";



import { message } from "antd";

import { useSearchParams } from "react-router-dom";



import { useAppRouter } from "./ui";



import type { ICultivationUnitFormValues } from "@/modules/CultivationUnits/components/CultivationUnitForm/CultivationUnitForm";



import type { ELocationSubType, ELocationType } from "@/interfaces";



import { useRootMstStore } from "@/core/store-mst/provider";

import {

  LOCATIONS_AREA_TABS,

  type LocationsAreaTab,

} from "@/core/routing/locationsAreaTabs";

import { mapCultivationUnitFormToMstCreateInput } from "@/core/utils/cultivationUnitMappingUtils";

import {

  CULTIVATION_UNIT_READS_FROM_LOCATION,

  mapCultivationUnitFormToLocationCreateInput,

} from "@/core/utils/locationCultivationUnitAdapter";



function parseLocationType(value: string | null): ELocationType | undefined {

  if (value === "indoor" || value === "outdoor" || value === "greenhouse") {

    return value;

  }

  return undefined;

}



function parseEnvironment(value: string | null): ELocationSubType | undefined {

  const allowed: ELocationSubType[] = [

    "indoor_growbox",

    "indoor_cabinet",

    "indoor_pc_case",

    "indoor_shelf",

    "indoor_room",

    "outdoor_bed",

    "outdoor_soil",

    "outdoor_pot",

    "greenhouse_classic",

    "greenhouse_tunnel",

  ];

  if (value && allowed.includes(value as ELocationSubType)) {

    return value as ELocationSubType;

  }

  return undefined;

}



function resolveListTab(values: ICultivationUnitFormValues): LocationsAreaTab {

  const locationType =

    values.locationType ??

    (values.environment?.startsWith("indoor_")

      ? "indoor"

      : values.environment?.startsWith("outdoor_")

        ? "outdoor"

        : values.environment?.startsWith("greenhouse_")

          ? "greenhouse"

          : undefined);



  if (locationType === "outdoor" && values.environment === "outdoor_bed") {

    return LOCATIONS_AREA_TABS.beds;

  }

  if (locationType === "indoor") {

    return LOCATIONS_AREA_TABS.equipment;

  }

  return LOCATIONS_AREA_TABS.placement;

}



export const useCreateCultivationUnit = () => {

  const store = useRootMstStore();

  const [isCreating, setIsCreating] = useState(false);

  const { goToLocationsPage } = useAppRouter();

  const [searchParams] = useSearchParams();

  const defaultPrimaryLocationId = searchParams.get("primaryLocationId") ?? undefined;

  const defaultLocationType = parseLocationType(searchParams.get("locationType"));

  const defaultEnvironment = parseEnvironment(searchParams.get("environment"));



  const createCultivationUnit = useCallback(

    async (values: ICultivationUnitFormValues) => {

      const name = values.name?.trim();



      if (!name) {

        message.error("Укажите название окружения");

        return;

      }



      setIsCreating(true);

      try {

        if (CULTIVATION_UNIT_READS_FROM_LOCATION) {

          await store.createLocation(

            mapCultivationUnitFormToLocationCreateInput({ ...values, name }),

          );

          await store.fetchLocations();

        } else {

          await store.createCultivationUnit(

            mapCultivationUnitFormToMstCreateInput({ ...values, name }),

          );

          await store.fetchCultivationUnits(undefined, undefined, true);

        }

        message.success("Окружение создано");

        goToLocationsPage(resolveListTab(values));

      } catch (error) {

        console.error("Failed to create cultivation unit:", error);

        message.error("Не удалось создать окружение");

        throw error;

      } finally {

        setIsCreating(false);

      }

    },

    [goToLocationsPage, store],

  );



  return {

    createCultivationUnit,

    isCreating,

    defaultPrimaryLocationId,

    defaultLocationType,

    defaultEnvironment,

  };

};


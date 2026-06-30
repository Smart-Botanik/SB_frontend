import React from "react";

import { Navigate, useSearchParams } from "react-router-dom";

import {
  LOCATIONS_AREA_TABS,
  type LocationsAreaTab,
} from "@/core/routing/locationsAreaTabs";
import { routes } from "@/core/routing/routes";

function resolveLegacyCultivationUnitsListTab(searchParams: URLSearchParams): LocationsAreaTab {
  const locationType = searchParams.get("locationType");
  const environment = searchParams.get("environment");

  if (locationType === "indoor") {
    return LOCATIONS_AREA_TABS.equipment;
  }
  if (locationType === "outdoor" && environment === "outdoor_bed") {
    return LOCATIONS_AREA_TABS.beds;
  }
  return LOCATIONS_AREA_TABS.placement;
}

/** @deprecated список перенесён на /locations?tab=… */
export const CultivationUnitsPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  return (
    <Navigate to={routes.locations(resolveLegacyCultivationUnitsListTab(searchParams))} replace />
  );
};

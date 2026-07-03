import { generatePath } from "react-router-dom";

import type { ELocationSubType, ELocationType } from "@/interfaces";

import {
  LOCATIONS_AREA_TABS,
  type LocationsAreaTab,
} from "./locationsAreaTabs";

export const routePatterns = {
  index: "/",

  auth: "/auth/:formType?",
  authRoot: "/auth",

  account: "/account",
  search: "/search",

  metrics: "/metrics",
  metric: "/metrics/:metricId",
  growLocation: "/grow/locations/:locationId",
  growPlant: "/grow/plants/:plantId",

  diaries: "/diaries",
  diaryCreate: "/diaries/create",

  plants: "/plants",
  /** @deprecated groups live on /plants?tab=groups */
  plantGroups: "/plants",
  plantBatches: "/plants",
  plantPublic: "/plants/:plantId",

  locations: "/locations",
  location: "/locations/:locationId",
  locationCreate: "/locations/create",
  locationEdit: "/locations/:locationId/edit",

  cultivationUnits: "/cultivation-units",
  cultivationUnit: "/cultivation-units/:cultivationUnitId",
  cultivationUnitCreate: "/cultivation-units/create",
  cultivationUnitEdit: "/cultivation-units/:cultivationUnitId/edit",

  diary: "/diary/:diaryId",
  diaryEdit: "/diary/:diaryId/edit",

  plantCreate: "/diary/:diaryId/plant/create",
  plant: "/diary/:diaryId/plant/:plantId",
  plantDay: "/diary/:diaryId/plant/:plantId/day/:date",
  plantEdit: "/diary/:diaryId/plant/:plantId/edit",
} as const;

export const routes = {
  index: () => routePatterns.index,

  authRoot: () => routePatterns.authRoot,
  auth: (formType?: string) =>
    formType ? `${routePatterns.authRoot}/${formType}` : routePatterns.authRoot,

  account: () => routePatterns.account,
  search: () => routePatterns.search,

  metrics: () => routePatterns.metrics,
  metric: (metricId: string) => generatePath(routePatterns.metric, { metricId }),
  growLocation: (locationId: string) => generatePath(routePatterns.growLocation, { locationId }),
  growPlant: (plantId: string) => generatePath(routePatterns.growPlant, { plantId }),

  diaries: () => routePatterns.diaries,
  diaryCreate: () => routePatterns.diaryCreate,

  plants: (tab?: "plants" | "groups") =>
    tab === "groups" ? `${routePatterns.plants}?tab=groups` : routePatterns.plants,
  /** @deprecated use plants('groups') */
  plantGroups: () => `${routePatterns.plants}?tab=groups`,
  /** @deprecated alias */
  plantBatches: () => `${routePatterns.plants}?tab=groups`,
  plantPublic: (plantId: string) =>
    generatePath(routePatterns.plantPublic, { plantId }),

  locations: (tab?: LocationsAreaTab) => {
    if (!tab || tab === LOCATIONS_AREA_TABS.general) {
      return routePatterns.locations;
    }
    return `${routePatterns.locations}?tab=${tab}`;
  },
  location: (locationId: string) => generatePath(routePatterns.location, { locationId }),
  locationCreate: () => routePatterns.locationCreate,
  locationEdit: (locationId: string) => generatePath(routePatterns.locationEdit, { locationId }),

  cultivationUnits: () => routePatterns.cultivationUnits,
  cultivationUnit: (cultivationUnitId: string) =>
    generatePath(routePatterns.cultivationUnit, { cultivationUnitId }),
  cultivationUnitCreate: (params?: {
    primaryLocationId?: string;
    locationType?: ELocationType;
    environment?: ELocationSubType;
  }) => {
    const search = new URLSearchParams();
    if (params?.primaryLocationId) {
      search.set("primaryLocationId", params.primaryLocationId);
    }
    if (params?.locationType) {
      search.set("locationType", params.locationType);
    }
    if (params?.environment) {
      search.set("environment", params.environment);
    }
    const qs = search.toString();
    return qs ? `${routePatterns.cultivationUnitCreate}?${qs}` : routePatterns.cultivationUnitCreate;
  },
  cultivationUnitEdit: (cultivationUnitId: string) =>
    generatePath(routePatterns.cultivationUnitEdit, { cultivationUnitId }),

  diary: (diaryId: string) => generatePath(routePatterns.diary, { diaryId }),
  diaryEdit: (diaryId: string) => generatePath(routePatterns.diaryEdit, { diaryId }),

  plantCreate: (diaryId: string) => generatePath(routePatterns.plantCreate, { diaryId }),
  plant: (diaryId: string, plantId: string) =>
    generatePath(routePatterns.plant, { diaryId, plantId }),
  plantDay: (diaryId: string, plantId: string, date: string) =>
    generatePath(routePatterns.plantDay, { diaryId, plantId, date }),
  plantEdit: (diaryId: string, plantId: string) =>
    generatePath(routePatterns.plantEdit, { diaryId, plantId }),
} as const;

export const backendUrls = {
  apiPrefix: "/api",

  graphql: "/graphql",
  /** Nest `MediaController`: multipart поле `file`. */
  upload: "/media/upload",

  auth: {
    signInByLogin: "/api/auth/signInByLogin",
    signInByEmail: "/api/auth/signInByEmail",
    userByToken: "/api/auth/userByToken",
    refreshToken: "/api/auth/refreshToken",
  },
} as const;

/** Absolute URL for clients that require it (e.g. graphql-request GraphQLClient). */
export function resolveBackendUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (typeof window !== "undefined") {
    return new URL(path, window.location.origin).href;
  }
  return path;
}

export const getGraphqlUrl = (): string => resolveBackendUrl(backendUrls.graphql);

export const LOCATIONS_AREA_TABS = {
  general: "general",
  placement: "placement",
  beds: "beds",
  equipment: "equipment",
} as const;

export type LocationsAreaTab =
  (typeof LOCATIONS_AREA_TABS)[keyof typeof LOCATIONS_AREA_TABS];

export const LOCATIONS_AREA_TAB_LABELS: Record<LocationsAreaTab, string> = {
  general: "Локации",
  placement: "Размещение",
  beds: "Грядки",
  equipment: "Гроубоксы",
};

export function parseLocationsAreaTab(value: string | null): LocationsAreaTab {
  if (value === LOCATIONS_AREA_TABS.placement) return LOCATIONS_AREA_TABS.placement;
  if (value === LOCATIONS_AREA_TABS.beds) return LOCATIONS_AREA_TABS.beds;
  if (value === LOCATIONS_AREA_TABS.equipment) return LOCATIONS_AREA_TABS.equipment;
  return LOCATIONS_AREA_TABS.general;
}

export function resolveLocationsMainNavKey(
  pathname: string,
  tab: string | null,
  searchParams?: URLSearchParams,
): string {
  if (pathname.startsWith("/cultivation-units")) {
    const locationType = searchParams?.get("locationType");
    const environment = searchParams?.get("environment");
    if (locationType === "indoor") return "locations-equipment";
    if (locationType === "outdoor" && environment === "outdoor_bed") return "locations-beds";
    return "locations-placement";
  }

  const activeTab = parseLocationsAreaTab(tab);
  switch (activeTab) {
    case LOCATIONS_AREA_TABS.placement:
      return "locations-placement";
    case LOCATIONS_AREA_TABS.beds:
      return "locations-beds";
    case LOCATIONS_AREA_TABS.equipment:
      return "locations-equipment";
    default:
      return "locations-general";
  }
}

export function isOnLocationsAreaRoot(
  pathname: string,
  searchTab: string | null,
  targetTab: LocationsAreaTab,
): boolean {
  if (pathname !== "/locations") {
    return false;
  }
  return parseLocationsAreaTab(searchTab) === targetTab;
}

export function isLocationsSectionPath(pathname: string): boolean {
  return (
    pathname.startsWith("/locations") || pathname.startsWith("/cultivation-units")
  );
}

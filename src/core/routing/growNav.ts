import {
  UX_GROW_NAV_KEYS,
  type UxGrowNavItem,
} from "@growing/ui";

import { routes } from "./routes";

export function resolveGrowNavKey(pathname: string): string {
  if (pathname.startsWith("/metrics")) {
    return UX_GROW_NAV_KEYS.metrics;
  }
  if (pathname.startsWith("/grow/locations") || pathname.startsWith("/locations")) {
    return UX_GROW_NAV_KEYS.locations;
  }
  if (pathname.startsWith("/grow/plants") || pathname.startsWith("/plants")) {
    return UX_GROW_NAV_KEYS.plants;
  }
  if (pathname.startsWith("/account")) {
    return UX_GROW_NAV_KEYS.profile;
  }
  return UX_GROW_NAV_KEYS.home;
}

export function growNavHref(key: string): string | undefined {
  switch (key) {
    case UX_GROW_NAV_KEYS.metrics:
    case UX_GROW_NAV_KEYS.home:
      return routes.metrics();
    case UX_GROW_NAV_KEYS.locations:
      return routes.locations();
    case UX_GROW_NAV_KEYS.plants:
      return routes.plants();
    case UX_GROW_NAV_KEYS.profile:
      return routes.account();
    default:
      return undefined;
  }
}

export function withGrowNavHref(items: UxGrowNavItem[]): UxGrowNavItem[] {
  return items.map(item => ({
    ...item,
    href: growNavHref(item.key) ?? item.href,
  }));
}

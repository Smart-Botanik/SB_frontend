import type { ReactNode } from "react";
import { observer } from "mobx-react-lite";
import { Link, Outlet, useLocation } from "react-router-dom";

import {
  UX_GROW_DEFAULT_BOTTOM_NAV,
  UX_GROW_DEFAULT_BRAND,
  UX_GROW_DEFAULT_FOOTER_NAV,
  UX_GROW_DEFAULT_MAIN_NAV,
  UX_GROW_NAV_KEYS,
  UxGrowAppShell,
  UxGrowThemeProvider,
  type UxGrowNavItem,
} from "@growing/ui";

import { ModalsManager } from "@/core/components/organisms";
import { useAppRouter } from "@/core/hooks";
import { authTransport } from "@/core/api";
import { growNavHref, resolveGrowNavKey, withGrowNavHref } from "@/core/routing/growNav";
import { useRootMstStore } from "@/core/store-mst/provider";

export const GrowAppLayout = observer(() => {
  const location = useLocation();
  const store = useRootMstStore();
  const { goToMetricsHub, goToLocationsPage, goToPlantsPage, goToProfile, goToAuth } =
    useAppRouter();

  const activeKey = resolveGrowNavKey(location.pathname);

  const handleNavigate = (key: string) => {
    switch (key) {
      case UX_GROW_NAV_KEYS.metrics:
      case UX_GROW_NAV_KEYS.home:
        goToMetricsHub();
        break;
      case UX_GROW_NAV_KEYS.locations:
        goToLocationsPage();
        break;
      case UX_GROW_NAV_KEYS.plants:
        goToPlantsPage();
        break;
      case UX_GROW_NAV_KEYS.profile:
        goToProfile();
        break;
      case UX_GROW_NAV_KEYS.add:
        store.uiModals.openCreateObservation();
        break;
      case UX_GROW_NAV_KEYS.settings:
        goToProfile();
        break;
      case UX_GROW_NAV_KEYS.logout:
        authTransport.logout();
        store.auth.clearUser();
        goToAuth();
        break;
      default:
        break;
    }
  };

  const renderNavLink = (item: UxGrowNavItem, children: ReactNode) => {
    const href = item.href ?? growNavHref(item.key);
    if (!href || item.variant === "fab") {
      return children;
    }
    return (
      <Link to={href} style={{ textDecoration: "none", color: "inherit" }}>
        {children}
      </Link>
    );
  };

  return (
    <div style={{ display: "contents" }}>
      <UxGrowAppShell
        activeKey={activeKey}
        brand={UX_GROW_DEFAULT_BRAND}
        mainNav={withGrowNavHref(UX_GROW_DEFAULT_MAIN_NAV)}
        footerNav={withGrowNavHref(UX_GROW_DEFAULT_FOOTER_NAV)}
        bottomNav={withGrowNavHref(UX_GROW_DEFAULT_BOTTOM_NAV)}
        onNavigate={handleNavigate}
        onBrandClick={goToMetricsHub}
        renderNavLink={renderNavLink}
      >
        <Outlet />
      </UxGrowAppShell>
      <UxGrowThemeProvider>
        <ModalsManager />
      </UxGrowThemeProvider>
    </div>
  );
});

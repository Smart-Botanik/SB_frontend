import React, { useEffect, useMemo } from "react";

import { observer } from "mobx-react-lite";
import { Link, Outlet, matchPath, useLocation } from "react-router-dom";

import { HomeOutlined, PlusOutlined, SearchOutlined, UserOutlined } from "@ant-design/icons";
import { Layout, Row, Col, Typography, Tooltip, Dropdown, Avatar, Flex, Button, Tabs } from "antd";

import styles from "./AppLayout.module.scss";

import type { MenuProps } from "antd";

import { authTransport } from "@/core/api";
import { ModalsManager } from "@/core/components/organisms";
import { useAppRouter, useFeatureFlag, useUser } from "@/core/hooks";
import { routePatterns, routes } from "@/core/routing/routes";
import {
  LOCATIONS_AREA_TAB_LABELS,
  LOCATIONS_AREA_TABS,
  isLocationsSectionPath,
  isOnLocationsAreaRoot,
  resolveLocationsMainNavKey,
  type LocationsAreaTab,
} from "@/core/routing/locationsAreaTabs";
import { useRootMstStore } from "@/core/store-mst/provider";
import cn from "classnames";

export const AppLayout = observer(() => {
  const {
    goToIndexPage,
    goToProfile,
    goToSearchPage,
    goToCreateDiaryPage,
    goToDiariesPage,
    goToLocationsPage,
    goToPlantsPage,
    goToAuth,
  } = useAppRouter();
  const { userData, isLoggedIn } = useUser();
  const growUxEnabled = useFeatureFlag("growUxEnabled");
  const store = useRootMstStore();
  const location = useLocation();

  const shouldBlockUnload = useMemo(() => {
    const path = location.pathname;
    const editRoutes = [
      routePatterns.diaryCreate,
      routePatterns.diaryEdit,
      routePatterns.locationCreate,
      routePatterns.locationEdit,
      routePatterns.cultivationUnitCreate,
      routePatterns.cultivationUnitEdit,
    ];

    return editRoutes.some(pattern => !!matchPath({ path: pattern, end: true }, path));
  }, [location.pathname]);

  useEffect(() => {
    if (!shouldBlockUnload) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [shouldBlockUnload]);

  const menuItems: MenuProps["items"] = [
    {
      key: "user",
      label: (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Avatar src={userData?.avatar?.url ?? undefined} alt={userData?.username || ""}>
            {userData?.username?.[0]?.toUpperCase()}
          </Avatar>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontWeight: 600 }}>{userData?.username}</span>
            <span style={{ fontSize: 12, opacity: 0.7 }}>{userData?.email}</span>
          </div>
        </div>
      ),
    },
    { type: "divider" },
    {
      key: "new-diary",
      label: "Начать новый дневник",
    },
    {
      key: "theme",
      label: "Выбрать тему (светлая - темная)",
      disabled: true,
    },
    {
      key: "settings",
      label: "Настройки",
    },
    {
      key: "logout",
      label: "Выход",
    },
  ];

  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    switch (key) {
      case "user":
      case "settings":
        goToProfile();
        break;
      case "new-diary":
        goToCreateDiaryPage();
        break;
      case "logout":
        authTransport.logout();
        store.auth.clearUser();
        goToIndexPage();
        break;
      default:
        break;
    }
  };

  return (
    <Layout className={styles.layout}>
      <Layout.Header color="green" className={styles.header}>
        <Row align="middle" justify="space-between" wrap={false}>
          <Col>
            <Link to={routes.index()}>
              <Typography.Text className={styles.title}>Growing-APP</Typography.Text>
            </Link>
          </Col>
          <Col>
            <Flex gap={8}>
              <Tooltip title="Домой">
                <Button
                  onClick={goToIndexPage}
                  color="green"
                  variant="solid"
                  shape="circle"
                  icon={<HomeOutlined />}
                />
              </Tooltip>
              <Tooltip title="Поиск">
                <Button
                  color="green"
                  variant="solid"
                  shape="circle"
                  onClick={goToSearchPage}
                  icon={<SearchOutlined />}
                />
              </Tooltip>
              {isLoggedIn ? (
                <Dropdown
                  menu={{ items: menuItems, onClick: handleMenuClick }}
                  trigger={["click"]}
                  placement="bottomRight"
                >
                  <Tooltip title="Профиль">
                    <Button color="green" variant="solid" shape="circle" icon={<UserOutlined />} />
                  </Tooltip>
                </Dropdown>
              ) : (
                <Tooltip title="Профиль">
                  <Button
                    onClick={goToAuth}
                    color="green"
                    variant="solid"
                    shape="circle"
                    icon={<UserOutlined />}
                  />
                </Tooltip>
              )}
            </Flex>
          </Col>
        </Row>
      </Layout.Header>
      <Layout>
        <Layout.Content className={styles.content}>
          <Row justify="center">
            <Col className={styles.contentCol} xs={24}>
              <div className={styles.tabsWrapper}>
                {(() => {
                  const searchParams = new URLSearchParams(location.search);
                  const locationsSearchTab = searchParams.get("tab");
                  const activeKey = isLocationsSectionPath(location.pathname)
                    ? resolveLocationsMainNavKey(
                        location.pathname,
                        locationsSearchTab,
                        searchParams
                      )
                    : location.pathname.startsWith(routePatterns.plants)
                      ? "plants"
                      : "diaries";

                  const shouldGoToLocationsArea = (key: string, targetTab: LocationsAreaTab) =>
                    key !== activeKey ||
                    !isOnLocationsAreaRoot(location.pathname, locationsSearchTab, targetTab);

                  const goToLocationsAreaIfNeeded = (key: string, targetTab: LocationsAreaTab) => {
                    if (shouldGoToLocationsArea(key, targetTab)) {
                      goToLocationsPage(targetTab);
                    }
                  };

                  const goToLocationsListFromTabLabel = () => {
                    if (
                      !isOnLocationsAreaRoot(
                        location.pathname,
                        locationsSearchTab,
                        LOCATIONS_AREA_TABS.general
                      )
                    ) {
                      goToLocationsPage(LOCATIONS_AREA_TABS.general);
                    }
                  };

                  return (
                    <Tabs
                      activeKey={activeKey}
                      onChange={key => {
                        switch (key) {
                          case "locations-general":
                            goToLocationsAreaIfNeeded(key, LOCATIONS_AREA_TABS.general);
                            break;
                          case "locations-placement":
                            goToLocationsAreaIfNeeded(key, LOCATIONS_AREA_TABS.placement);
                            break;
                          case "locations-beds":
                            goToLocationsAreaIfNeeded(key, LOCATIONS_AREA_TABS.beds);
                            break;
                          case "locations-equipment":
                            goToLocationsAreaIfNeeded(key, LOCATIONS_AREA_TABS.equipment);
                            break;
                          case "plants":
                            if (key !== activeKey) {
                              goToPlantsPage();
                            }
                            break;
                          default:
                            if (key !== activeKey) {
                              goToDiariesPage();
                            }
                            break;
                        }
                      }}
                      items={[
                        { key: "diaries", label: <span id="diaries-tab">Дневники</span> },
                        { key: "plants", label: <span id="plants-tab">Растения</span> },
                        {
                          key: "locations-general",
                          label: (
                            <Flex id="locations-tab" align="center" gap={4}>
                              <span onClick={goToLocationsListFromTabLabel}>Локации</span>
                              <Tooltip title="Добавить локацию">
                                <Button
                                  id="add-location-btn"
                                  className={cn(styles.addLocationBtn, "add-locaion-btn")}
                                  type="primary"
                                  size="small"
                                  shape="square"
                                  icon={<PlusOutlined />}
                                  aria-label="Добавить локацию"
                                  onClick={event => {
                                    event.stopPropagation();
                                    store.uiModals.openCreateLocation();
                                  }}
                                />
                              </Tooltip>
                            </Flex>
                          ),
                        },
                        ...(growUxEnabled
                          ? []
                          : [
                              {
                                key: "locations-placement",
                                label: (
                                  <span id="locations-main-tab-placement">
                                    {LOCATIONS_AREA_TAB_LABELS.placement}
                                  </span>
                                ),
                              },
                              {
                                key: "locations-beds",
                                label: (
                                  <span id="locations-main-tab-beds">
                                    {LOCATIONS_AREA_TAB_LABELS.beds}
                                  </span>
                                ),
                              },
                              {
                                key: "locations-equipment",
                                label: (
                                  <span id="locations-main-tab-equipment">
                                    {LOCATIONS_AREA_TAB_LABELS.equipment}
                                  </span>
                                ),
                              },
                            ]),
                      ]}
                    />
                  );
                })()}
              </div>
              <div className={styles.tabsContent}>
                <Outlet />
              </div>
              <ModalsManager />
            </Col>
          </Row>
        </Layout.Content>
      </Layout>
    </Layout>
  );
});

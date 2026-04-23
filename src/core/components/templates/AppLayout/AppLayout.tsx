import React, { useEffect, useMemo } from "react";

import { useDispatch } from "react-redux";
import { Link, Outlet, matchPath, useLocation } from "react-router-dom";

import { HomeOutlined, SearchOutlined, UserOutlined } from "@ant-design/icons";
import { Layout, Row, Col, Typography, Tooltip, Dropdown, Avatar, Flex, Button, Tabs } from "antd";

import styles from "./AppLayout.module.scss";

import type { MenuProps } from "antd";

import { api, authTransport } from "@/core/api";
import { ModalsManager } from "@/core/components/organisms";
import { useAppRouter, useUser } from "@/core/hooks";
import { routePatterns, routes } from "@/core/routing/routes";
import { userSlice } from "@/core/store";

export const AppLayout: React.FC = () => {
  const {
    goToIndexPage,
    goToProfile,
    goToSearchPage,
    goToCreateDiaryPage,
    goToDiariesPage,
    goToLocationsPage,
    goToPlantsPage,
    goToPlantBatchesPage,
    goToAuth,
  } = useAppRouter();
  const { userData, isLoggedIn } = useUser();
  const dispatch = useDispatch();
  const location = useLocation();

  const shouldBlockUnload = useMemo(() => {
    const path = location.pathname;
    const editRoutes = [
      routePatterns.diaryCreate,
      routePatterns.diaryEdit,
      routePatterns.noteCreate,
      routePatterns.noteEdit,
      routePatterns.locationCreate,
      routePatterns.locationEdit,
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
        dispatch(api.util.resetApiState());
        dispatch(userSlice.actions.clearUser());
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
                  const activeKey = location.pathname.startsWith(routePatterns.locations)
                    ? "locations"
                    : location.pathname.startsWith(routePatterns.plantBatches)
                      ? "plantBatches"
                      : location.pathname.startsWith(routePatterns.plants)
                        ? "plants"
                        : "diaries";

                  return (
                    <Tabs
                      activeKey={activeKey}
                      onChange={key => {
                        if (key === activeKey) {
                          return;
                        }
                        if (key === "locations") {
                          goToLocationsPage();
                        } else if (key === "plantBatches") {
                          goToPlantBatchesPage();
                        } else if (key === "plants") {
                          goToPlantsPage();
                        } else {
                          goToDiariesPage();
                        }
                      }}
                      items={[
                        { key: "diaries", label: <span id="diaries-tab">Дневники</span> },
                        { key: "plants", label: <span id="plants-tab">Растения</span> },
                        {
                          key: "plantBatches",
                          label: <span id="plant-batches-tab">Партии</span>,
                        },
                        {
                          key: "locations",
                          label: <span id="locations-tab">Места выращивания</span>,
                        },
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
};

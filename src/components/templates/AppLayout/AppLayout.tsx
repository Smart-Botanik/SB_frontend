import React from "react";

import { Link, Outlet } from "react-router-dom";

import { HomeOutlined, SearchOutlined, UserOutlined } from "@ant-design/icons";
import { Layout, Typography, Tooltip, Flex, Button } from "antd";

import { INDEX_PAGE } from "@/urls";

import styles from "./AppLayout.module.scss";

import { useAppRouter } from "@/hooks";

const CONTAINER_WIDTH = 640;

export const AppLayout: React.FC = () => {
  const { goToIndexPage, goToProfile, goToSearchPage } = useAppRouter();

  return (
    <Layout
      className={styles.layout}
      style={{
        width: CONTAINER_WIDTH + "px",
      }}
    >
      <Layout.Header color="green" className={styles.header}>
        <Flex justify="space-between" align="center">
          <Link to={INDEX_PAGE}>
            <Typography.Text className={styles.title}>
              Growing-APP
            </Typography.Text>
          </Link>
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

            <Tooltip title="Профиль">
              <Button
                onClick={goToProfile}
                color="green"
                variant="solid"
                shape="circle"
                icon={<UserOutlined />}
              />
            </Tooltip>
          </Flex>
        </Flex>
      </Layout.Header>
      <Layout>
        <Layout.Content className={styles.content}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

import React, { type PropsWithChildren } from "react";
import { Link, Outlet } from "react-router-dom";
import { Layout, Typography, Tooltip, Flex, Button } from "antd";
import { HomeOutlined, SearchOutlined, UserOutlined } from "@ant-design/icons";

import { INDEX_PAGE } from "@/urls";

import styles from "./AppLayout.module.scss";

const CONTAINER_WIDTH = 640;

export const AppLayout: React.FC<PropsWithChildren> = ({ children }) => {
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
                color="green"
                variant="solid"
                shape="circle"
                icon={<HomeOutlined />}
              />
            </Tooltip>

            <Tooltip title="Профиль">
              <Button
                color="green"
                variant="solid"
                shape="circle"
                icon={<UserOutlined />}
              />
            </Tooltip>

            <Tooltip title="Поиск">
              <Button
                color="green"
                variant="solid"
                shape="circle"
                icon={<SearchOutlined />}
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
      <Layout.Footer>footer</Layout.Footer>
    </Layout>
  );
};

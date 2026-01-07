import React from "react";

import { Flex, Typography } from "antd";

import styles from "./OrderField.module.scss";

interface IOrderFieldProps {
  title: string;
  element: React.ReactNode;
}

export const OrderField: React.FC<IOrderFieldProps> = ({ element, title }) => {
  return (
    <Flex vertical={false} align="center" gap={12}>
      <Typography.Paragraph className={styles.orderField}>{title}</Typography.Paragraph>
      {element}
    </Flex>
  );
};

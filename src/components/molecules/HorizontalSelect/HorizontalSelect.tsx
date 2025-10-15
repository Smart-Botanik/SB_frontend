import React, { type PropsWithChildren } from "react";

import { Button, Flex } from "antd";

import styles from "./HorizontalSelect.module.scss";

interface HorizontalSelectButton extends PropsWithChildren {
  icon: React.ReactNode;
}

export const HorizontalSelect = ({ children }: PropsWithChildren) => {
  return (
    <Flex gap={8} wrap="nowrap">
      {children}
    </Flex>
  );
};

HorizontalSelect.Button = function HorizontalSelectButton({
  icon,
  children,
}: HorizontalSelectButton) {
  return (
    <Button
      color="green"
      className={styles.roomTypeBtn}
      iconPosition="start"
      size="middle"
      block
    >
      <div className={styles.roomTypeIcon}>{icon}</div>
      {children}
    </Button>
  );
};

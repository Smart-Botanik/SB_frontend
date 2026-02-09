import React, { type PropsWithChildren } from "react";

import { Button, Flex } from "antd";

import styles from "./HorizontalSelect.module.scss";

interface HorizontalSelectButton extends PropsWithChildren {
  icon: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const HorizontalSelect = ({ children }: PropsWithChildren) => {
  return (
    <Flex gap={8} wrap="nowrap" className={styles.list}>
      {children}
    </Flex>
  );
};

HorizontalSelect.Button = function HorizontalSelectButton({
  disabled,
  icon,
  children,
  active,
  onClick,
  id,
}: HorizontalSelectButton & { id?: string }) {
  return (
    <Button
      id={id}
      disabled={disabled}
      color="green"
      className={styles.button}
      iconPosition="start"
      size="middle"
      block
      type={active ? "primary" : "default"}
      onClick={onClick}
    >
      <div className={styles.roomTypeIcon}>{icon}</div>
      {children}
    </Button>
  );
};

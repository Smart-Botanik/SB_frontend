import React, { type CSSProperties, type PropsWithChildren } from "react";

import { techOrganicColors } from "@growing/ui";
import { Button, Flex, Typography } from "antd";

import styles from "./AddButtonBar.module.scss";

export type AddButtonBarVariant = "default" | "compact";

interface IAddButtonBarProps extends PropsWithChildren {
  icon: React.ReactNode;
  className?: string;
  block?: boolean;
  disabled?: boolean;
  id?: string;
  variant?: AddButtonBarVariant;
  onClick: () => void;
}

const compactThemeStyle = {
  "--grow-env-border": `${techOrganicColors.outlineVariant}80`,
  "--grow-env-fg": techOrganicColors.secondary,
  "--grow-env-hover-bg": `${techOrganicColors.secondary}0d`,
  "--grow-env-hover-border": `${techOrganicColors.secondary}66`,
} as CSSProperties;

export const AddButtonBar: React.FC<IAddButtonBarProps> = ({
  disabled,
  icon,
  className,
  children,
  block,
  id,
  variant = "default",
  onClick,
}) => {
  if (variant === "compact") {
    return (
      <button
        type="button"
        id={id}
        disabled={disabled}
        className={`${styles.compact}${className ? ` ${className}` : ""}`}
        style={compactThemeStyle}
        onClick={onClick}
      >
        <span className={styles.compactIcon}>{icon}</span>
        <span className={styles.compactLabel}>{children}</span>
      </button>
    );
  }

  return (
    <Button
      id={id}
      disabled={disabled}
      color="green"
      size="middle"
      block={block}
      style={{
        height: "90px",
      }}
      className={className}
      onClick={onClick}
    >
      <Flex vertical align="center" gap={4}>
        <div className={styles.defaultIcon}>{icon}</div>

        <Typography.Text style={{ fontSize: "13px" }}>{children}</Typography.Text>
      </Flex>
    </Button>
  );
};

import React from "react";

import { Button, type ButtonProps } from "antd";

import styles from "./DashedButton.module.scss";

interface IDashedButtonProps extends Omit<ButtonProps, "type"> {
  children?: React.ReactNode;
}

export const DashedButton: React.FC<IDashedButtonProps> = ({
  children,
  icon,
  className,
  ...rest
}) => {
  return (
    <Button
      type="dashed"
      size="small"
      className={`${styles.dashedButton} ${className || ""}`}
      icon={icon}
      {...rest}
    >
      {children}
    </Button>
  );
};

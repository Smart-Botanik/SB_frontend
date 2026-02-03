import React, { type PropsWithChildren } from "react";

import { Button, Flex, Typography } from "antd";

interface IAddButtonBarProps extends PropsWithChildren {
  icon: React.ReactNode;
  className?: string;
  block?: boolean;
  disabled?: boolean;
  id?: string;

  onClick: () => void;
}

export const AddButtonBar: React.FC<IAddButtonBarProps> = ({
  disabled,
  icon,
  className,
  children,
  block,
  id,

  onClick,
}) => {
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
        <div
          style={{
            width: "36px",
            height: "36px",
          }}
        >
          {icon}
        </div>

        <Typography.Text style={{ fontSize: "13px" }}>{children}</Typography.Text>
      </Flex>
    </Button>
  );
};

import React, { type PropsWithChildren } from "react";
import { Button, Flex } from "antd";

interface IAddButtonBarProps extends PropsWithChildren {
  icon: React.ReactNode;
}

export const AddButtonBar: React.FC<IAddButtonBarProps> = ({
  icon,
  children,
}) => {
  return (
    <Button
      color="green"
      size="middle"
      block
      style={{
        height: "86px",
      }}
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

        <span>{children}</span>
      </Flex>
    </Button>
  );
};

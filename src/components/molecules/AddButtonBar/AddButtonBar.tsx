import React, { type PropsWithChildren } from "react";

import { Button, Flex } from "antd";

interface IAddButtonBarProps extends PropsWithChildren {
  icon: React.ReactNode;
  onClick: () => void;
}

export const AddButtonBar: React.FC<IAddButtonBarProps> = ({
  icon,
  children,

  onClick,
}) => {
  return (
    <Button
      color="green"
      size="middle"
      block
      style={{
        height: "86px",
      }}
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

        <span>{children}</span>
      </Flex>
    </Button>
  );
};

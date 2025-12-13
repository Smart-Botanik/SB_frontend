import React from "react";

import SVG from "react-inlinesvg";

import { Button } from "antd";

interface ITagProps {
  checked: boolean;
  icon: string;
  name: string;

  onClick?: () => void;
}

export const Tag: React.FC<ITagProps> = ({ checked, icon, name, onClick }) => {
  return (
    <Button
      style={{
        height: "22px",
      }}
      type={checked ? "primary" : "default"}
      onClick={onClick}
      icon={<SVG src={icon} width={18} />}
    >
      {name}
    </Button>
  );
};

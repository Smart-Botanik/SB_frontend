import React from "react";
import { Button } from "antd";
import SVG from "react-inlinesvg";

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
        height: "26px",
      }}
      type={checked ? "primary" : "default"}
      onClick={onClick}
      icon={<SVG src={icon} width={18} />}
    >
      {name}
    </Button>
  );
};

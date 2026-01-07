import React from "react";

import { red, grey } from "@ant-design/colors";
import { EditFilled, EyeOutlined, DeleteOutlined } from "@ant-design/icons";
import { Button, Divider } from "antd";

interface IToolPanelProps {
  isEditMode: boolean;
  isViewMode: boolean;

  onClickEdit: () => void;
  onClickView: () => void;
  onClickDelete: () => void;
}

export const ToolPanel: React.FC<IToolPanelProps> = ({
  isEditMode,
  isViewMode,

  onClickEdit,
  onClickView,
  onClickDelete,
}) => {
  return (
    <div>
      <Button
        size="middle"
        icon={<EditFilled />}
        style={{
          marginRight: "4px",
        }}
        type={isEditMode ? "primary" : "default"}
        onClick={onClickEdit}
      />
      <Button
        size="middle"
        icon={<EyeOutlined />}
        type={isViewMode ? "primary" : "default"}
        onClick={onClickView}
      />
      <Divider
        type="vertical"
        style={{
          margin: "0 4px",
          borderColor: grey[1],
        }}
      />
      <Button
        size="middle"
        icon={<DeleteOutlined style={{ color: "#fff" }} />}
        style={{
          background: red[4],
          color: "#fff",
        }}
        onClick={onClickDelete}
      />
    </div>
  );
};

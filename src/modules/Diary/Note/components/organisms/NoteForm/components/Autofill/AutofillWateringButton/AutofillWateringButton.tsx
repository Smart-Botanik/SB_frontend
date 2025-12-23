import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";

import { useFillWatering } from "../../../hooks/useFillWatering";

interface IAutofillWateringButtonProps {
  disabled?: boolean;
  size?: "small" | "middle" | "large";
  buttonType?: "default" | "primary" | "dashed" | "link" | "text";
  children?: React.ReactNode;
}

export const AutofillWateringButton: React.FC<IAutofillWateringButtonProps> = ({
  disabled = false,
}) => {
  const { handleFillWatering } = useFillWatering();

  return (
    <Tooltip title="Использовать данные прошлой записи">
      <Button
        type="default"
        size="small"
        icon={<HistoryOutlined />}
        onClick={handleFillWatering}
        disabled={disabled}
        style={{ padding: 0, height: "auto" }}
      />
    </Tooltip>
  );
};

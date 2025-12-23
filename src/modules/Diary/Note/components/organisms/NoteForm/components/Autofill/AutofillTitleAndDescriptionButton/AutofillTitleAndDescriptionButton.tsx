import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";

import { useFillTitleAndDescription } from "../../../hooks/useFillTitleAndDescription";

interface IAutofillTitleAndDescriptionButtonProps {
  disabled?: boolean;
}

export const AutofillTitleAndDescriptionButton: React.FC<
  IAutofillTitleAndDescriptionButtonProps
> = ({ disabled = false }) => {
  const { handleFillTitleAndDescription } = useFillTitleAndDescription();

  return (
    <Tooltip title="Использовать данные прошлой записи">
      <Button
        type="default"
        size="small"
        icon={<HistoryOutlined />}
        onClick={handleFillTitleAndDescription}
        disabled={disabled}
        style={{ padding: 0, height: "auto" }}
      />
    </Tooltip>
  );
};

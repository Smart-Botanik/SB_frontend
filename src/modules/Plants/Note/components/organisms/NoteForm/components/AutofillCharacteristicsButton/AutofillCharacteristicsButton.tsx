import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";

import { useFillCharacteristics } from "../../hooks/useFillCharacteristics";

interface IAutofillCharacteristicsButtonProps {
  disabled?: boolean;
}

export const AutofillCharacteristicsButton: React.FC<IAutofillCharacteristicsButtonProps> = ({
  disabled = false,
}) => {
  const { handleFillCharacteristics } = useFillCharacteristics();

  return (
    <Tooltip title="Использовать данные прошлой записи">
      <Button
        id="autofill-characteristics-button"
        type="text"
        size="small"
        icon={<HistoryOutlined />}
        onClick={handleFillCharacteristics}
        disabled={disabled}
        style={{ padding: 0, height: "auto" }}
      />
    </Tooltip>
  );
};

import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";

import { DashedButton } from "@/core/components/molecules";

import { useFillCharacteristics } from "../../../hooks/useFillCharacteristics";

interface IAutofillCharacteristicsButtonProps {
  disabled?: boolean;
}

export const AutofillCharacteristicsButton: React.FC<IAutofillCharacteristicsButtonProps> = ({
  disabled = false,
}) => {
  const { handleFillCharacteristics } = useFillCharacteristics();

  return (
    <Tooltip title="Использовать данные прошлой записи">
      <DashedButton
        id="autofill-characteristics-button"
        size="small"
        icon={<HistoryOutlined />}
        onClick={handleFillCharacteristics}
        disabled={disabled}
        style={{ padding: 0, height: "auto" }}
      />
    </Tooltip>
  );
};

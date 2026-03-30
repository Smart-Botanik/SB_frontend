import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";

import { useFillCharacteristics } from "../../../hooks/useFillCharacteristics";

import { DashedButton } from "@/core/components/molecules";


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

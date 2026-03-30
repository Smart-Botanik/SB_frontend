import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";

import { useFillTitleAndDescription } from "../../../hooks/useFillTitleAndDescription";

import { DashedButton } from "@/core/components/molecules";


interface IAutofillTitleAndDescriptionButtonProps {
  disabled?: boolean;
}

export const AutofillTitleAndDescriptionButton: React.FC<
  IAutofillTitleAndDescriptionButtonProps
> = ({ disabled = false }) => {
  const { handleFillTitleAndDescription } = useFillTitleAndDescription();

  return (
    <Tooltip title="Использовать данные прошлой записи">
      <DashedButton
        id="autofill-title-and-description-button"
        size="small"
        icon={<HistoryOutlined />}
        onClick={handleFillTitleAndDescription}
        disabled={disabled}
        style={{ padding: 0, height: "auto" }}
      />
    </Tooltip>
  );
};

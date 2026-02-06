import React from "react";

import { HistoryOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";

import { DashedButton } from "@/core/components/molecules";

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

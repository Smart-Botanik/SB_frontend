import React from "react";

import { Tooltip } from "antd";

import { useFillDate } from "../../../hooks/useFillDate";

import { DashedButton } from "@/core/components/molecules";

interface IAutofillDateButtonProps {
  disabled?: boolean;
  size?: "small" | "middle" | "large";
  buttonType?: "default" | "primary" | "dashed" | "link" | "text";
  children?: React.ReactNode;
}

export const AutofillDateButton: React.FC<IAutofillDateButtonProps> = ({ disabled = false }) => {
  const { handleAutoFill, autofillEnabled } = useFillDate();

  if (!autofillEnabled) {
    return null;
  }

  return (
    <Tooltip title="Автоматически заполнить дату">
      <DashedButton
        id="autofill-date-button"
        size="small"
        onClick={handleAutoFill}
        disabled={disabled}
        style={{ padding: 0, height: "auto" }}
      >
        Автозаполнение
      </DashedButton>
    </Tooltip>
  );
};

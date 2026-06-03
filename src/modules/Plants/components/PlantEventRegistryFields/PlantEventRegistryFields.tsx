import React, { useMemo } from "react";

import { UxRegistryProfileValuesForm } from "@growing/ui";
import { Alert } from "antd";

import type { RegistryFieldInputValue } from "@growing/contracts";

import type { UxRegistryProfileFieldRow } from "@growing/ui";

type PlantEventRegistryFieldsProps = {
  profileKey: string;
  formFields: UxRegistryProfileFieldRow[];
  fieldInputs: Record<string, RegistryFieldInputValue>;
  fieldErrors: Record<string, string>;
  disabled?: boolean;
  isLoading?: boolean;
  isReady?: boolean;
  onChange: (fieldId: string, next: RegistryFieldInputValue) => void;
};

export const PlantEventRegistryFields: React.FC<PlantEventRegistryFieldsProps> = ({
  profileKey,
  formFields,
  fieldInputs,
  fieldErrors,
  disabled = false,
  isLoading = false,
  isReady = false,
  onChange,
}) => {
  const profileHint = useMemo(() => {
    if (isLoading) {
      return "Загрузка профиля полей…";
    }
    if (!isReady) {
      return `Профиль ${profileKey} недоступен — форма работает в legacy-режиме. Выполните seed registry.`;
    }
    return null;
  }, [isLoading, isReady, profileKey]);

  if (!formFields.length && !profileHint) {
    return null;
  }

  return (
    <>
      {profileHint ? (
        <Alert
          type={isReady ? "info" : "warning"}
          showIcon
          style={{ marginBottom: 16 }}
          message={profileHint}
        />
      ) : null}

      {isReady ? (
        <UxRegistryProfileValuesForm
          fields={formFields}
          values={fieldInputs}
          fieldErrors={fieldErrors}
          disabled={disabled}
          showFieldMetaTags={false}
          showFieldIds={false}
          onChange={onChange}
        />
      ) : null}
    </>
  );
};

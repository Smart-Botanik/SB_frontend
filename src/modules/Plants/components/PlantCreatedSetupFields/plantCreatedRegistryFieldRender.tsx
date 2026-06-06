import React, { useMemo } from "react";

import {
  getFieldFormatAndConstraints,
  unitPolicyFromPattern,
  type RegistryFieldInputValue,
} from "@growing/contracts";
import {
  UxPeriodSelect,
  UxSemanticFieldController,
  type UxRegistryProfileFieldRow,
  type UxPeriodValue,
} from "@growing/ui";
import { Alert, DatePicker, Form, Input, Select } from "antd";
import dayjs from "dayjs";

import { DATE_FORMAT, ISO_DATE_FORMAT } from "@/core/constants";
import {
  PLANT_CREATED_FALLBACK_FIELD_ROWS,
  PLANT_CREATED_PROFILE_KEY,
  PLANT_POT_TYPE_LABELS,
  type PlantCreatedModalRegistryFieldId,
} from "@/core/constants/plantCreatedRegistry";
import { useRegistryProfileForm } from "@/core/hooks";

import {
  PLANT_CREATED_SECTION_CONTROL_SIZE,
  PLANT_CREATED_SECTION_FORM_ITEM_STYLE,
} from "./PlantCreatedExpandedSection";

const FORM_ITEM_STYLE = PLANT_CREATED_SECTION_FORM_ITEM_STYLE;
const CONTROL_SIZE = PLANT_CREATED_SECTION_CONTROL_SIZE;

const NUMERIC_FIELD_IDS = new Set([
  "plant.created.pot_size",
  "plant.created.pot.width",
  "plant.created.pot.height",
  "plant.created.bed.width",
  "plant.created.bed.height",
]);

export type PlantCreatedRegistryFieldsProps = {
  enabled?: boolean;
  disabled?: boolean;
  sessionScope?: string;
};

export type PlantCreatedRegistrySectionProps = PlantCreatedRegistryFieldsProps;

function readSelectOptions(formatJson?: Record<string, unknown> | null): string[] {
  if (!formatJson || formatJson.mode !== "select" || !Array.isArray(formatJson.options)) {
    return [];
  }
  return formatJson.options.filter((option): option is string => typeof option === "string");
}

function resolveSelectLabel(value: string, labelMap: Record<string, string>): string {
  return labelMap[value] ?? value;
}

export function useRegistryFieldsById(formFields: UxRegistryProfileFieldRow[]) {
  return useMemo(() => {
    const map = new Map<string, UxRegistryProfileFieldRow>();
    for (const field of formFields) {
      map.set(field.fieldId, field);
    }
    return map;
  }, [formFields]);
}

export function resolveRegistryFields(
  fieldsById: Map<string, UxRegistryProfileFieldRow>,
  fieldIds: readonly string[],
  fallbackRows: Record<string, UxRegistryProfileFieldRow> = PLANT_CREATED_FALLBACK_FIELD_ROWS,
): UxRegistryProfileFieldRow[] {
  return fieldIds
    .map(id => fieldsById.get(id) ?? fallbackRows[id as PlantCreatedModalRegistryFieldId])
    .filter((field): field is UxRegistryProfileFieldRow => field != null);
}

export function usePlantCreatedRegistrySection(
  enabled: boolean,
  fieldIds: readonly string[],
  sessionScope?: string,
) {
  const { formFields, fieldInputs, fieldErrors, setFieldValue, isLoading } = useRegistryProfileForm({
    profileKey: PLANT_CREATED_PROFILE_KEY,
    enabled,
    sessionScope,
  });
  const fieldsById = useRegistryFieldsById(formFields);
  const sectionFields = useMemo(
    () => resolveRegistryFields(fieldsById, fieldIds),
    [fieldsById, fieldIds],
  );

  return {
    sectionFields,
    fieldInputs,
    fieldErrors,
    setFieldValue,
    isLoading,
  };
}

export function isRegistryFieldFilled(
  fieldInputs: Record<string, RegistryFieldInputValue>,
  fieldId: string,
): boolean {
  const value = fieldInputs[fieldId]?.value;
  return value !== undefined && value !== null && value !== "";
}

export function createPlantCreatedFieldRenderer({
  fieldInputs,
  fieldErrors,
  disabled = false,
  onChange,
}: {
  fieldInputs: Record<string, RegistryFieldInputValue>;
  fieldErrors?: Record<string, string>;
  disabled?: boolean;
  onChange: (fieldId: string, next: RegistryFieldInputValue) => void;
}) {
  const renderSemanticNumeric = (field: UxRegistryProfileFieldRow) => {
    const input = fieldInputs[field.fieldId] ?? {};
    const errorMessage = fieldErrors?.[field.fieldId];
    const unitPolicy = unitPolicyFromPattern(field.pattern, field.unit);
    const { format, constraints } = getFieldFormatAndConstraints(field);

    return (
      <Form.Item
        key={field.fieldId}
        label={field.label}
        style={FORM_ITEM_STYLE}
        validateStatus={errorMessage ? "error" : undefined}
        help={errorMessage}
        data-testid={`registry-field-${field.fieldId}`}
      >
        <UxSemanticFieldController
          label=""
          semanticKind={field.semanticKind}
          unit={field.unit}
          unitPolicy={unitPolicy}
          format={format}
          constraints={constraints}
          value={typeof input.value === "number" ? input.value : null}
          unitValue={input.unit ?? null}
          disabled={disabled}
          showMetaTags={false}
          showAlerts={false}
          placeholder=""
          size={CONTROL_SIZE}
          onChange={next =>
            onChange(field.fieldId, {
              value: next.value ?? undefined,
              unit: next.unit ?? undefined,
            })
          }
        />
      </Form.Item>
    );
  };

  const renderField = (field: UxRegistryProfileFieldRow) => {
    const input = fieldInputs[field.fieldId] ?? {};
    const errorMessage = fieldErrors?.[field.fieldId];

    if (NUMERIC_FIELD_IDS.has(field.fieldId) || field.valueType === "number") {
      return renderSemanticNumeric(field);
    }

    if (field.fieldId === "plant.created.period") {
      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
          data-testid={`registry-field-${field.fieldId}`}
        >
          <UxPeriodSelect
            size={CONTROL_SIZE}
            disabled={disabled}
            style={{ width: "100%" }}
            value={typeof input.value === "string" ? (input.value as UxPeriodValue) : ""}
            onChange={value =>
              onChange(field.fieldId, {
                ...input,
                value: value ?? "",
              })
            }
          />
        </Form.Item>
      );
    }

    if (field.fieldId === "plant.created.planting.date" || field.valueType === "date") {
      const dateValue =
        typeof input.value === "string" && input.value ? dayjs(input.value) : null;

      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
          data-testid={`registry-field-${field.fieldId}`}
        >
          <DatePicker
            size={CONTROL_SIZE}
            format={DATE_FORMAT}
            disabled={disabled}
            style={{ width: "100%" }}
            placeholder="Не указана"
            value={dateValue?.isValid() ? dateValue : null}
            onChange={date =>
              onChange(field.fieldId, {
                ...input,
                value: date ? date.format(ISO_DATE_FORMAT) : "",
              })
            }
          />
        </Form.Item>
      );
    }

    if (field.fieldId === "plant.created.pot_type" || readSelectOptions(field.formatJson).length > 0) {
      const options = readSelectOptions(field.formatJson).map(value => ({
        value,
        label:
          field.fieldId === "plant.created.pot_type"
            ? resolveSelectLabel(value, PLANT_POT_TYPE_LABELS)
            : value,
      }));

      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
          data-testid={`registry-field-${field.fieldId}`}
        >
          <Select
            size={CONTROL_SIZE}
            allowClear
            placeholder="Не выбран"
            disabled={disabled}
            style={{ width: "100%" }}
            value={typeof input.value === "string" && input.value ? input.value : undefined}
            options={options}
            onChange={value =>
              onChange(field.fieldId, {
                ...input,
                value: value ?? "",
              })
            }
          />
        </Form.Item>
      );
    }

    if (field.valueType === "string") {
      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
          data-testid={`registry-field-${field.fieldId}`}
        >
          <Input
            size={CONTROL_SIZE}
            disabled={disabled}
            value={typeof input.value === "string" ? input.value : ""}
            onChange={event =>
              onChange(field.fieldId, {
                ...input,
                value: event.target.value,
              })
            }
          />
        </Form.Item>
      );
    }

    return errorMessage ? (
      <Alert key={field.fieldId} type="error" showIcon message={errorMessage} />
    ) : null;
  };

  return renderField;
}

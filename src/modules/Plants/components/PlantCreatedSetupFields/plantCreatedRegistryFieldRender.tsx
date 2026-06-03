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
import { Alert, DatePicker, Form, Select } from "antd";
import dayjs from "dayjs";

import { DATE_FORMAT, ISO_DATE_FORMAT } from "@/core/constants";
import { PLANT_POT_TYPE_LABELS } from "@/core/constants/plantCreatedRegistry";

import { PLANT_CREATED_SECTION_FORM_ITEM_STYLE } from "./PlantCreatedExpandedSection";

const FORM_ITEM_STYLE = PLANT_CREATED_SECTION_FORM_ITEM_STYLE;

const LENGTH_FIELD_IDS = new Set([
  "plant.created.pot_size",
  "plant.created.pot.width",
  "plant.created.pot.height",
  "plant.created.bed.width",
  "plant.created.bed.height",
]);

export type PlantCreatedRegistryFieldsProps = {
  formFields: UxRegistryProfileFieldRow[];
  fieldInputs: Record<string, RegistryFieldInputValue>;
  fieldErrors?: Record<string, string>;
  disabled?: boolean;
  onChange: (fieldId: string, next: RegistryFieldInputValue) => void;
};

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
): UxRegistryProfileFieldRow[] {
  return fieldIds.map(id => fieldsById.get(id)).filter((field): field is UxRegistryProfileFieldRow => field != null);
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
}: Pick<PlantCreatedRegistryFieldsProps, "fieldInputs" | "fieldErrors" | "disabled" | "onChange">) {
  const renderSemanticLength = (field: UxRegistryProfileFieldRow) => {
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
          size="small"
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

    if (LENGTH_FIELD_IDS.has(field.fieldId)) {
      return renderSemanticLength(field);
    }

    if (field.fieldId === "plant.created.pot_type") {
      const options = readSelectOptions(field.formatJson).map(value => ({
        value,
        label: resolveSelectLabel(value, PLANT_POT_TYPE_LABELS),
      }));

      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
        >
          <Select
            size="small"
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

    if (field.fieldId === "plant.created.period") {
      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
        >
          <UxPeriodSelect
            size="small"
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

    if (field.fieldId === "plant.created.planting.date") {
      const dateValue =
        typeof input.value === "string" && input.value ? dayjs(input.value) : null;

      return (
        <Form.Item
          key={field.fieldId}
          label={field.label}
          style={FORM_ITEM_STYLE}
          validateStatus={errorMessage ? "error" : undefined}
          help={errorMessage}
        >
          <DatePicker
            size="small"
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

    return errorMessage ? (
      <Alert key={field.fieldId} type="error" showIcon message={errorMessage} />
    ) : null;
  };

  return renderField;
}

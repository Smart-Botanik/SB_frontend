import React, { useEffect, useRef } from "react";

import { ConfigProvider, Button, Form as AntdForm, Input } from "antd";
import { Field, Form, Formik, useFormikContext } from "formik";

import {
  ensureSpecsBlockForEnvironment,
  LocationFormSpecsSection,
} from "./LocationFormSpecsSection";

import styles from "./LocationForm.module.scss";

import type { EWateringType } from "@/core/enums";
import type { ILocation } from "@/interfaces";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  TLocationSpecsBlock,
} from "@/interfaces";

import { GrowCompactEnvironmentPicker } from "@/modules/Grow/components/GrowCompactEnvironmentPicker";
import { GrowLocationTypePicker } from "@/modules/Grow/components/GrowLocationTypePicker";
import { GrowWateringTypePicker } from "@/modules/Grow/components/GrowWateringTypePicker";

export interface ILocationFormValues {
  name: string;
  status: ELocationStatus;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  specs?: TLocationSpecsBlock[];
  wateringType?: EWateringType;
  description?: string;
}

interface LocationFormProps {
  location?: ILocation | null;
  isLoading?: boolean;
  onSubmit: (values: ILocationFormValues) => void | Promise<void>;
}

const compactFormTheme = {
  components: {
    Form: {
      itemMarginBottom: 12,
      labelFontSize: 12,
      labelColor: "#3b4a3f",
      labelFontWeight: 400,
      verticalLabelPadding: "0 0 4px",
    },
    Input: {
      controlHeight: 32,
      paddingBlock: 4,
      paddingInline: 11,
    },
    InputNumber: {
      controlHeight: 32,
    },
    Select: {
      controlHeight: 32,
    },
    Button: {
      controlHeight: 32,
      contentFontSize: 12,
      fontWeight: 600,
      paddingInline: 12,
    },
  },
};

const RoomTypeSubTypeSync: React.FC = () => {
  const { values, setFieldValue } = useFormikContext<ILocationFormValues>();
  const prevRoomTypeRef = useRef<ILocationFormValues["locationType"]>(values.locationType);

  useEffect(() => {
    const prev = prevRoomTypeRef.current;
    const next = values.locationType;

    if (prev === next) return;
    prevRoomTypeRef.current = next;

    if (!next) {
      setFieldValue("environment", undefined);
      setFieldValue("specs", []);
      return;
    }

    if (values.environment && !values.environment.startsWith(`${next}_`)) {
      setFieldValue("environment", undefined);
      setFieldValue("specs", []);
    }
  }, [setFieldValue, values.locationType, values.environment]);

  return null;
};

export const LocationForm: React.FC<LocationFormProps> = ({ location, isLoading, onSubmit }) => {
  const initialValues: ILocationFormValues = {
    name: location?.name ?? "",
    status: location?.status ?? "active",
    locationType: location?.type,
    environment: location?.environment,
    specs: location?.specs ? [...location.specs] : [],
    wateringType: location?.wateringType,
    description: location?.description ?? "",
  };

  const validate = (values: ILocationFormValues) => {
    const errors: Partial<Record<keyof ILocationFormValues, string>> = {};
    if (!values.name?.trim()) {
      errors.name = "Укажите название";
    }
    if (!values.locationType) {
      (errors as Record<string, string>).locationType = "Выберите расположение";
    }
    if (!values.environment) {
      (errors as Record<string, string>).environment = "Выберите тип места";
    }
    return errors;
  };

  return (
    <ConfigProvider theme={compactFormTheme}>
      <Formik<ILocationFormValues>
        initialValues={initialValues}
        validate={validate}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {({ handleSubmit, setFieldValue, values, errors, touched, submitCount }) => (
          <Form
            onSubmit={e => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <RoomTypeSubTypeSync />
            <AntdForm
              layout="vertical"
              size="small"
              component={false}
              className={styles.form}
            >
              <AntdForm.Item
                className={styles.labeledField}
                label="Название"
                required
                validateStatus={
                  errors.name && (touched.name || submitCount > 0) ? "error" : undefined
                }
                help={errors.name && (touched.name || submitCount > 0) ? errors.name : undefined}
              >
                <Field name="name">
                  {({ field }: { field: { value: string } }) => (
                    <Input
                      {...field}
                      value={field.value}
                      onChange={e => setFieldValue("name", e.target.value)}
                      placeholder="Например: Гроубокс 120"
                      disabled={isLoading}
                      autoFocus={!location}
                    />
                  )}
                </Field>
              </AntdForm.Item>

              <AntdForm.Item
                className={styles.labeledField}
                label="Расположение"
                required
                validateStatus={errors.locationType && submitCount > 0 ? "error" : undefined}
                help={errors.locationType && submitCount > 0 ? "Выберите расположение" : undefined}
              >
                <GrowLocationTypePicker
                  variant="extended"
                  value={values.locationType}
                  disabled={isLoading}
                  onChange={value => setFieldValue("locationType", value)}
                />
              </AntdForm.Item>

              {values.locationType ? (
                <AntdForm.Item
                  className={styles.labeledField}
                  label="Тип места"
                  required
                  validateStatus={errors.environment && submitCount > 0 ? "error" : undefined}
                  help={errors.environment && submitCount > 0 ? "Выберите тип места" : undefined}
                >
                  <GrowCompactEnvironmentPicker
                    variant="extended"
                    value={values.environment}
                    locationType={values.locationType}
                    disabled={isLoading}
                    onChange={value => {
                      setFieldValue("environment", value);
                      ensureSpecsBlockForEnvironment(value, [], next =>
                        setFieldValue("specs", next),
                      );
                    }}
                  />
                </AntdForm.Item>
              ) : null}

              {values.environment ? (
                <div className={styles.card}>
                  <p className={styles.sectionTitle}>Характеристики</p>
                  <LocationFormSpecsSection
                    locationType={values.locationType}
                    environment={values.environment}
                    specs={values.specs ?? []}
                    isLoading={isLoading}
                    onSpecsChange={next => setFieldValue("specs", next)}
                  />
                </div>
              ) : null}

              <AntdForm.Item className={styles.labeledField} label="Способ полива">
                <GrowWateringTypePicker
                  value={values.wateringType}
                  disabled={isLoading}
                  onChange={value => setFieldValue("wateringType", value)}
                />
              </AntdForm.Item>

              <AntdForm.Item className={styles.labeledField} label="Описание">
                <Input.TextArea
                  value={values.description}
                  onChange={e => setFieldValue("description", e.target.value)}
                  placeholder="Заметки о месте"
                  rows={3}
                  disabled={isLoading}
                />
              </AntdForm.Item>

              <AntdForm.Item style={{ marginBottom: 0, marginTop: 4 }}>
                <Button
                  type="primary"
                  size="small"
                  htmlType="submit"
                  loading={isLoading}
                  block
                  className={styles.submitButton}
                >
                  {location ? "Сохранить" : "Создать локацию"}
                </Button>
              </AntdForm.Item>
            </AntdForm>
          </Form>
        )}
      </Formik>
    </ConfigProvider>
  );
};

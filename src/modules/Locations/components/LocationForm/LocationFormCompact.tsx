import React, { useEffect, useState } from "react";

import { Button, Form as AntdForm, Input, Divider } from "antd";
import { Field, Form, Formik } from "formik";

import { LocationCompactAirFilterField } from "./LocationCompactAirFilterField";
import {
  LocationCompactDimensionsFields,
  isEnclosureEnvironment,
} from "./LocationCompactDimensionsFields";
import type { LocationCompactDimensions } from "./LocationCompactDimensionsFields";
import { LocationCompactLampsField } from "./LocationCompactLampsField";
import { LocationCompactProductField } from "./LocationCompactProductField";
import { LocationCompactVentilationField } from "./LocationCompactVentilationField";
import { shouldShowLocationClimateEquipment } from "./locationClimateEquipmentUtils";

import styles from "./LocationFormCompact.module.scss";

import type {
  ELocationSubType,
  ELocationType,
  IEquipmentAirFilter,
  IEquipmentLamp,
  IEquipmentVentilationFan,
} from "@/interfaces";
import type { IProduct } from "@/interfaces";

import { GrowCompactEnvironmentPicker } from "@/modules/Grow/components/GrowCompactEnvironmentPicker";
import { GrowLocationTypePicker } from "@/modules/Grow/components/GrowLocationTypePicker";

export interface ILocationFormCompactValues {
  name: string;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  dimensions?: LocationCompactDimensions;
  product?: IProduct | null;
  lamps?: IEquipmentLamp[];
  airFilters?: IEquipmentAirFilter[];
  ventilationFans?: IEquipmentVentilationFan[];
}

interface LocationFormCompactProps {
  isLoading?: boolean;
  onSubmit: (values: ILocationFormCompactValues) => void | Promise<void>;
}

export const LocationFormCompact: React.FC<LocationFormCompactProps> = ({
  isLoading,
  onSubmit,
}) => {
  const initialValues: ILocationFormCompactValues = {
    name: "",
    locationType: "indoor",
    environment: "indoor_growbox",
    dimensions: undefined,
    product: null,
    lamps: [],
    airFilters: [],
    ventilationFans: [],
  };

  const validate = (values: ILocationFormCompactValues) => {
    const errors: Partial<Record<keyof ILocationFormCompactValues, string>> = {};
    if (!values.name?.trim()) {
      errors.name = "Укажите название";
    }
    if (!values.locationType) {
      (errors as Record<string, string>).locationType = "Выберите расположение";
    }
    if (!values.environment) {
      (errors as Record<string, string>).environment = "Выберите тип";
    }
    return errors;
  };

  return (
    <Formik<ILocationFormCompactValues>
      initialValues={initialValues}
      validate={validate}
      onSubmit={onSubmit}
    >
      {({ handleSubmit, setFieldValue, values, errors, touched, submitCount }) => (
        <LocationTypeFieldsSync
          locationType={values.locationType}
          onReset={() => {
            setFieldValue("environment", undefined);
            setFieldValue("dimensions", undefined);
            setFieldValue("product", null);
            setFieldValue("lamps", []);
            setFieldValue("airFilters", []);
            setFieldValue("ventilationFans", []);
          }}
        >
          <EnvironmentFieldsSync
            environment={values.environment}
            onReset={() => {
              setFieldValue("dimensions", undefined);
              setFieldValue("product", null);
              setFieldValue("lamps", []);
              setFieldValue("airFilters", []);
              setFieldValue("ventilationFans", []);
            }}
          >
            <Form
              onSubmit={e => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <AntdForm
                layout="vertical"
                size="small"
                component={false}
                className={styles.form}
                style={{ marginTop: 4 }}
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
                        autoFocus
                      />
                    )}
                  </Field>
                </AntdForm.Item>
                <AntdForm.Item
                  className={styles.labeledField}
                  label="Расположение"
                  required
                  validateStatus={errors.locationType && submitCount > 0 ? "error" : undefined}
                  help={
                    errors.locationType && submitCount > 0 ? "Выберите расположение" : undefined
                  }
                >
                  <GrowLocationTypePicker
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
                    help={errors.environment && submitCount > 0 ? "Выберите тип" : undefined}
                  >
                    <GrowCompactEnvironmentPicker
                      value={values.environment}
                      locationType={values.locationType}
                      disabled={isLoading}
                      onChange={value => setFieldValue("environment", value)}
                    />
                  </AntdForm.Item>
                ) : null}
                {values.environment && isEnclosureEnvironment(values.environment) ? (
                  <AntdForm.Item className={styles.labeledField} label="Продукт">
                    <LocationCompactProductField
                      value={values.product}
                      disabled={isLoading}
                      onChange={next => setFieldValue("product", next)}
                    />
                  </AntdForm.Item>
                ) : null}
                {values.environment ? (
                  <AntdForm.Item className={styles.sectionField}>
                    <LocationCompactDimensionsFields
                      environment={values.environment}
                      value={values.dimensions}
                      disabled={isLoading}
                      onChange={next => setFieldValue("dimensions", next)}
                    />
                  </AntdForm.Item>
                ) : null}
                {values.environment && shouldShowLocationClimateEquipment(values.locationType) ? (
                  <AntdForm.Item className={styles.sectionField}>
                    <LocationCompactLampsField
                      value={values.lamps}
                      disabled={isLoading}
                      onChange={next => setFieldValue("lamps", next)}
                    />
                  </AntdForm.Item>
                ) : null}
                {values.environment && shouldShowLocationClimateEquipment(values.locationType) ? (
                  <AntdForm.Item className={styles.sectionField}>
                    <LocationCompactAirFilterField
                      value={values.airFilters}
                      disabled={isLoading}
                      onChange={next => setFieldValue("airFilters", next)}
                    />
                  </AntdForm.Item>
                ) : null}
                {values.environment && shouldShowLocationClimateEquipment(values.locationType) ? (
                  <AntdForm.Item className={styles.sectionField}>
                    <LocationCompactVentilationField
                      value={values.ventilationFans}
                      disabled={isLoading}
                      onChange={next => setFieldValue("ventilationFans", next)}
                    />
                  </AntdForm.Item>
                ) : null}
                <Divider size="middle" />
                <AntdForm.Item className={styles.submitField}>
                  <Button
                    type="primary"
                    size="small"
                    htmlType="submit"
                    loading={isLoading}
                    block
                    className={styles.submitButton}
                  >
                    Создать
                  </Button>
                </AntdForm.Item>
              </AntdForm>
            </Form>
          </EnvironmentFieldsSync>
        </LocationTypeFieldsSync>
      )}
    </Formik>
  );
};

const LocationTypeFieldsSync: React.FC<{
  locationType?: ELocationType;
  onReset: () => void;
  children: React.ReactNode;
}> = ({ locationType, onReset, children }) => {
  const [prevLocationType, setPrevLocationType] = useState(locationType);

  useEffect(() => {
    if (prevLocationType !== locationType) {
      setPrevLocationType(locationType);
      onReset();
    }
  }, [locationType, onReset, prevLocationType]);

  return <>{children}</>;
};

const EnvironmentFieldsSync: React.FC<{
  environment?: ELocationSubType;
  onReset: () => void;
  children: React.ReactNode;
}> = ({ environment, onReset, children }) => {
  const [prevEnvironment, setPrevEnvironment] = useState(environment);

  useEffect(() => {
    if (prevEnvironment !== environment) {
      setPrevEnvironment(environment);
      onReset();
    }
  }, [environment, onReset, prevEnvironment]);

  return <>{children}</>;
};

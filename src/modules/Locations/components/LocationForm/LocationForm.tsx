import React from "react";

import { Button, Form as AntdForm, Input, InputNumber, Select, Typography } from "antd";
import { Field, Form, Formik } from "formik";

import type { ILocation } from "@/interfaces";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  IEquipmentLamp,
  ILocationSpecsLighting,
  TLocationSpecsBlock,
} from "@/interfaces";

const TYPE_OPTIONS: { value: ELocationType; label: string }[] = [
  { value: "indoor", label: "В помещении" },
  { value: "outdoor", label: "На улице" },
  { value: "greenhouse", label: "Теплица" },
];

const STATUS_OPTIONS: { value: ELocationStatus; label: string }[] = [
  { value: "active", label: "Активна" },
  { value: "archived", label: "В архиве" },
];

const SUB_TYPE_OPTIONS: { value: ELocationSubType; label: string }[] = [
  { value: "indoor_growbox", label: "Гроубокс" },
  { value: "indoor_cabinet", label: "Шкаф" },
  { value: "indoor_pc_case", label: "Корпус ПК" },
  { value: "indoor_shelf", label: "Полка" },
  { value: "indoor_room", label: "Комната" },
  { value: "outdoor_bed", label: "Грядка" },
  { value: "outdoor_soil", label: "Грунт" },
  { value: "outdoor_pot", label: "Горшок" },
  { value: "greenhouse_classic", label: "Теплица (классическая)" },
  { value: "greenhouse_tunnel", label: "Теплица (туннель)" },
];

export interface ILocationFormValues {
  name: string;
  type?: ELocationType;
  sub_type?: ELocationSubType;
  status: ELocationStatus;
  capacity?: number;
  specs?: TLocationSpecsBlock[];
  description?: string;
}

interface LocationFormProps {
  location?: ILocation | null;
  isLoading?: boolean;
  onSubmit: (values: ILocationFormValues) => void | Promise<void>;
}

export const LocationForm: React.FC<LocationFormProps> = ({ location, isLoading, onSubmit }) => {
  const initialValues: ILocationFormValues = {
    name: location?.name ?? "",
    type: location?.type,
    sub_type: location?.sub_type,
    status: location?.status ?? "active",
    capacity: location?.capacity,
    specs: location?.specs ?? [],
    description: location?.description ?? "",
  };

  return (
    <Formik<ILocationFormValues>
      initialValues={initialValues}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          {(() => {
            const subTypeOptions =
              values.type === "indoor"
                ? SUB_TYPE_OPTIONS.filter(o => o.value.startsWith("indoor_"))
                : SUB_TYPE_OPTIONS;

            const specs = values.specs ?? [];
            const lightingBlock = specs.find(
              b => (b as ILocationSpecsLighting)?.__typename === "ComponentLocationSpecsLighting"
            ) as ILocationSpecsLighting | undefined;

            const setLightingBlock = (block: ILocationSpecsLighting | null) => {
              const without = specs.filter(
                b => (b as ILocationSpecsLighting)?.__typename !== "ComponentLocationSpecsLighting"
              );
              const next = block ? [...without, block] : without;
              setFieldValue("specs", next);
            };

            const updateLightingLamps = (
              key: "vegetation_lamps" | "bloom_lamps",
              lamps: IEquipmentLamp[]
            ) => {
              const base: ILocationSpecsLighting = lightingBlock ?? {
                __typename: "ComponentLocationSpecsLighting",
                vegetation_lamps: [],
                bloom_lamps: [],
              };
              setLightingBlock({
                ...base,
                [key]: lamps,
              });
            };

            return (
              <AntdForm layout="vertical" style={{ maxWidth: 400 }} component={false}>
                <AntdForm.Item label="Название" required>
                  <Field name="name">
                    {({
                      field,
                    }: {
                      field: {
                        value: string;
                        onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
                      };
                    }) => (
                      <Input
                        {...field}
                        value={field.value}
                        onChange={e => setFieldValue("name", e.target.value)}
                        placeholder="Например: Гроубокс №1"
                        disabled={isLoading}
                      />
                    )}
                  </Field>
                </AntdForm.Item>
                <AntdForm.Item label="Тип">
                  <Select
                    value={values.type}
                    onChange={v => {
                      setFieldValue("type", v);

                      if (
                        v === "indoor" &&
                        values.sub_type &&
                        !values.sub_type.startsWith("indoor_")
                      ) {
                        setFieldValue("sub_type", undefined);
                      }
                    }}
                    placeholder="Выберите тип"
                    allowClear
                    style={{ width: "100%" }}
                    disabled={isLoading}
                    options={TYPE_OPTIONS}
                  />
                </AntdForm.Item>
                <AntdForm.Item label="Подтип">
                  <Select
                    value={values.sub_type}
                    onChange={v => setFieldValue("sub_type", v)}
                    placeholder="Выберите подтип"
                    allowClear
                    style={{ width: "100%" }}
                    disabled={isLoading}
                    options={subTypeOptions}
                  />
                </AntdForm.Item>

                <AntdForm.Item label="Вместимость">
                  <InputNumber
                    value={values.capacity}
                    onChange={v => setFieldValue("capacity", v == null ? undefined : Number(v))}
                    placeholder="Например: 4"
                    min={0}
                    style={{ width: "100%" }}
                    disabled={isLoading}
                  />
                </AntdForm.Item>

                <AntdForm.Item label="Спецификации">
                  {lightingBlock ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                        <Typography.Text strong>Освещение</Typography.Text>
                        <Button
                          danger
                          type="link"
                          disabled={isLoading}
                          onClick={() => setLightingBlock(null)}
                        >
                          Удалить
                        </Button>
                      </div>

                      {(
                        [
                          { key: "vegetation_lamps" as const, title: "Вега" },
                          { key: "bloom_lamps" as const, title: "Цвет" },
                        ] as const
                      ).map(section => {
                        const lamps = (lightingBlock?.[section.key] ?? []) as IEquipmentLamp[];

                        return (
                          <div
                            key={section.key}
                            style={{ display: "flex", flexDirection: "column", gap: 8 }}
                          >
                            <Typography.Text>{section.title}</Typography.Text>

                            {lamps.map((lamp, idx) => (
                              <div
                                key={idx}
                                style={{
                                  border: "1px solid #f0f0f0",
                                  borderRadius: 8,
                                  padding: 12,
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 8,
                                }}
                              >
                                <Input
                                  value={lamp.product_name}
                                  placeholder="Название"
                                  disabled={isLoading}
                                  onChange={e => {
                                    const next = lamps.slice();
                                    next[idx] = { ...lamp, product_name: e.target.value };
                                    updateLightingLamps(section.key, next);
                                  }}
                                />
                                <InputNumber
                                  value={lamp.wattage}
                                  placeholder="Мощность (Вт)"
                                  style={{ width: "100%" }}
                                  disabled={isLoading}
                                  onChange={v => {
                                    const next = lamps.slice();
                                    next[idx] = {
                                      ...lamp,
                                      wattage: v == null ? undefined : Number(v),
                                    };
                                    updateLightingLamps(section.key, next);
                                  }}
                                />
                                <Input
                                  value={lamp.dimensions}
                                  placeholder="Размеры"
                                  disabled={isLoading}
                                  onChange={e => {
                                    const next = lamps.slice();
                                    next[idx] = { ...lamp, dimensions: e.target.value };
                                    updateLightingLamps(section.key, next);
                                  }}
                                />
                                <InputNumber
                                  value={lamp.count ?? 1}
                                  placeholder="Кол-во"
                                  min={1}
                                  style={{ width: "100%" }}
                                  disabled={isLoading}
                                  onChange={v => {
                                    const next = lamps.slice();
                                    next[idx] = { ...lamp, count: v == null ? 1 : Number(v) };
                                    updateLightingLamps(section.key, next);
                                  }}
                                />
                                <Button
                                  danger
                                  disabled={isLoading}
                                  onClick={() => {
                                    const next = lamps.slice();
                                    next.splice(idx, 1);
                                    updateLightingLamps(section.key, next);
                                  }}
                                >
                                  Удалить лампу
                                </Button>
                              </div>
                            ))}

                            <Button
                              disabled={isLoading}
                              onClick={() => {
                                updateLightingLamps(section.key, [
                                  ...lamps,
                                  {
                                    product_name: "",
                                    wattage: undefined,
                                    dimensions: "",
                                    count: 1,
                                  },
                                ]);
                              }}
                            >
                              Добавить лампу
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <Button
                      disabled={isLoading}
                      onClick={() =>
                        setLightingBlock({
                          __typename: "ComponentLocationSpecsLighting",
                          vegetation_lamps: [],
                          bloom_lamps: [],
                        })
                      }
                    >
                      Добавить освещение
                    </Button>
                  )}
                </AntdForm.Item>

                <AntdForm.Item label="Статус">
                  <Select
                    value={values.status}
                    onChange={v => setFieldValue("status", v)}
                    style={{ width: "100%" }}
                    disabled={isLoading}
                    options={STATUS_OPTIONS}
                  />
                </AntdForm.Item>
                <AntdForm.Item label="Описание">
                  <Input.TextArea
                    value={values.description}
                    onChange={e => setFieldValue("description", e.target.value)}
                    placeholder="Заметки о помещении"
                    rows={3}
                    disabled={isLoading}
                  />
                </AntdForm.Item>
                <AntdForm.Item>
                  <Button type="primary" htmlType="submit" loading={isLoading}>
                    {location ? "Сохранить" : "Создать"}
                  </Button>
                </AntdForm.Item>
              </AntdForm>
            );
          })()}
        </Form>
      )}
    </Formik>
  );
};

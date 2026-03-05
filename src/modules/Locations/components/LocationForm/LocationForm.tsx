import React, { useCallback, useMemo, useState } from "react";

import { ExclamationCircleOutlined } from "@ant-design/icons";
import { Button, Form as AntdForm, Input, InputNumber, Select, Typography } from "antd";
import { Field, Form, Formik } from "formik";

import type { ILocation } from "@/interfaces";
import type { IProduct } from "@/interfaces";
import { findDynamicZoneBlock, getDynamicZoneBlockType } from "@/core/utils";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  IEquipmentLamp,
  ILocationSpecsLighting,
  TLocationSpecsBlock,
} from "@/interfaces";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

import { LampFormModal } from "./LampFormModal";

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

  const [lampEdit, setLampEdit] = useState<{
    key: "vegetation_lamps" | "bloom_lamps";
    idx: number;
  } | null>(null);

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
            const subTypeOptions = values.type
              ? SUB_TYPE_OPTIONS.filter(o => o.value.startsWith(`${values.type}_`))
              : SUB_TYPE_OPTIONS;

            const specs = values.specs ?? [];
            const lightingBlock = findDynamicZoneBlock<ILocationSpecsLighting>(
              specs,
              "ComponentLocationSpecsLighting"
            );

            const getLampProduct = (lamp: IEquipmentLamp): IProduct | null => {
              const id = lamp.product?.documentId;
              const name = lamp.product?.name;
              if (!name) return null;
              return {
                id: id || `custom-${name}`,
                name,
                avatar: { url: "" },
                category: EProductCategory.LAMP,
                brand: {
                  id: "",
                  avatar: { url: "" },
                  name: "",
                  category: EBrandCategory.LAMP,
                },
              };
            };

            const setLightingBlock = (block: ILocationSpecsLighting | null) => {
              const without = specs.filter(
                b => getDynamicZoneBlockType(b) !== "ComponentLocationSpecsLighting"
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

            const openLampEdit = useCallback(
              (key: "vegetation_lamps" | "bloom_lamps", idx: number) => setLampEdit({ key, idx }),
              []
            );

            const closeLampEdit = useCallback(() => setLampEdit(null), []);

            const currentLamp = useMemo(() => {
              if (!lampEdit) return null;
              const lamps = (lightingBlock?.[lampEdit.key] ?? []) as IEquipmentLamp[];
              return lamps[lampEdit.idx] ?? null;
            }, [lampEdit, lightingBlock]);

            const openNewLamp = useCallback(
              (key: "vegetation_lamps" | "bloom_lamps") => {
                const current = (lightingBlock?.[key] ?? []) as IEquipmentLamp[];
                updateLightingLamps(key, [
                  ...current,
                  {
                    product: undefined,
                    type: undefined,
                    wattage: undefined,
                    width: undefined,
                    length: undefined,
                    thickness: undefined,
                    count: 1,
                  },
                ]);
                setLampEdit({ key, idx: current.length });
              },
              [lightingBlock, updateLightingLamps]
            );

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

                      if (!v) {
                        setFieldValue("sub_type", undefined);
                        return;
                      }

                      if (values.sub_type && !values.sub_type.startsWith(`${v}_`)) {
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
                    disabled={isLoading || !values.type}
                    options={subTypeOptions}
                  />
                </AntdForm.Item>

                <AntdForm.Item label="Мест для растений">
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
                          { key: "vegetation_lamps" as const, title: "Лампы для веги" },
                          { key: "bloom_lamps" as const, title: "Лампы для цвета" },
                        ] as const
                      ).map(section => {
                        const lamps = (lightingBlock?.[section.key] ?? []) as IEquipmentLamp[];

                        const items = lamps
                          .map((lamp, idx) => {
                            const product = getLampProduct(lamp);
                            if (!product) return null;

                            const isIncomplete =
                              !lamp.wattage ||
                              !lamp.type ||
                              !lamp.width ||
                              !lamp.length ||
                              !lamp.thickness ||
                              !(lamp.count ?? 0) ||
                              !lamp.product?.name;

                            return (
                              <ProductsBar.Item
                                key={`${product.id}-${idx}`}
                                item={product}
                                statusIcon={
                                  isIncomplete ? <ExclamationCircleOutlined /> : undefined
                                }
                                statusIconTooltip={
                                  isIncomplete ? "Укажите характеристики" : undefined
                                }
                                onRemove={() => {
                                  const next = lamps.slice();
                                  next.splice(idx, 1);
                                  updateLightingLamps(section.key, next);
                                }}
                              />
                            );
                          })
                          .filter(Boolean) as React.ReactElement[];

                        return (
                          <div
                            key={section.key}
                            style={{ display: "flex", flexDirection: "column", gap: 8 }}
                          >
                            <Typography.Text>{section.title}</Typography.Text>

                            <ProductsBar
                              disabled={isLoading}
                              icon={<LampIcon />}
                              addText="Добавить лампу"
                              items={items}
                              onAddClick={() => openNewLamp(section.key)}
                              onSelect={() => void 0}
                              productCategory={EProductCategory.LAMP}
                              brandCategory={EBrandCategory.LAMP}
                              getItemOnClick={(index: number) => () =>
                                openLampEdit(section.key, index)
                              }
                            />
                          </div>
                        );
                      })}

                      <LampFormModal
                        open={!!lampEdit}
                        lamp={currentLamp}
                        isLoading={isLoading}
                        onCancel={closeLampEdit}
                        onSave={nextLamp => {
                          if (!lampEdit) return;
                          const lamps = (lightingBlock?.[lampEdit.key] ?? []) as IEquipmentLamp[];
                          const next = lamps.slice();
                          next[lampEdit.idx] = nextLamp;
                          updateLightingLamps(lampEdit.key, next);
                          closeLampEdit();
                        }}
                      />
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

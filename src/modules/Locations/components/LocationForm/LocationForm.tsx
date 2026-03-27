import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ExclamationCircleOutlined } from "@ant-design/icons";
import {
  AppstoreOutlined,
  BorderOuterOutlined,
  BlockOutlined,
  BoxPlotOutlined,
  ContainerOutlined,
  DesktopOutlined,
  GlobalOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { Button, Col, Form as AntdForm, Input, InputNumber, Row, Select, Typography } from "antd";
import { Field, Form, Formik, useFormikContext } from "formik";

import type { ILocation } from "@/interfaces";
import type { IProduct } from "@/interfaces";
import { findDynamicZoneBlock, getDynamicZoneBlockType } from "@/core/utils";
import { EnvironmentTypeSelect, RoomTypeSelect } from "@/core/components";
import type { EWateringType } from "@/core/enums";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  IEquipmentLamp,
  ILocationSpecsArea,
  ILocationSpecsAirFilter,
  ILocationSpecsEnclosure,
  ILocationSpecsLighting,
  ILocationSpecsSpace,
  TAirFilterType,
  TLocationSpecsBlock,
} from "@/interfaces";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";
import { WateringTypeSelect } from "@/modules/Diary/components/molecules/WateringTypeSelect";

import { LampFormModal } from "./LampFormModal";
import { LocationSpecsEnsureBlocks } from "./LocationSpecsEnsureBlocks";

export interface ILocationFormValues {
  name: string;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  status: ELocationStatus;
  specs?: TLocationSpecsBlock[];
  wateringType?: EWateringType;
  description?: string;
  capacity?: number;
}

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
      return;
    }

    if (values.environment && !values.environment.startsWith(`${next}_`)) {
      setFieldValue("environment", undefined);
    }
  }, [setFieldValue, values.locationType, values.environment]);

  return null;
};

interface LocationFormProps {
  location?: ILocation | null;
  isLoading?: boolean;
  onSubmit: (values: ILocationFormValues) => void | Promise<void>;
}

export const LocationForm: React.FC<LocationFormProps> = ({ location, isLoading, onSubmit }) => {
  const initialValues: ILocationFormValues = {
    name: location?.name ?? "",
    locationType: location?.type,
    environment: location?.environment,
    status: location?.status ?? "active",
    specs: location?.specs ?? [],
    wateringType: location?.wateringType,
    description: location?.description ?? "",
    capacity: location?.capacity,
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
          <RoomTypeSubTypeSync />
          {(() => {
            const specs = values.specs ?? [];
            const lightingBlock =
              findDynamicZoneBlock<ILocationSpecsLighting>(
                specs,
                "ComponentLocationSpecsLighting"
              ) ?? null;

            const enclosureBlock =
              findDynamicZoneBlock<ILocationSpecsEnclosure>(
                specs,
                "ComponentLocationSpecsEnclosure"
              ) ?? null;
            const spaceBlock =
              findDynamicZoneBlock<ILocationSpecsSpace>(specs, "ComponentLocationSpecsSpace") ??
              null;
            const areaBlock =
              findDynamicZoneBlock<ILocationSpecsArea>(specs, "ComponentLocationSpecsArea") ?? null;

            const airFilterBlock =
              findDynamicZoneBlock<ILocationSpecsAirFilter>(
                specs,
                "ComponentLocationSpecsAirFilter"
              ) ?? null;

            const setSpecsBlock = (type: string, block: TLocationSpecsBlock | null) => {
              const without = specs.filter(b => getDynamicZoneBlockType(b) !== type);
              const next = block ? [...without, block] : without;
              setFieldValue("specs", next);
            };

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
              setSpecsBlock("ComponentLocationSpecsLighting", block);
            };

            const setEnclosureBlock = (block: ILocationSpecsEnclosure | null) => {
              setSpecsBlock("ComponentLocationSpecsEnclosure", block);
            };

            const setSpaceBlock = (block: ILocationSpecsSpace | null) => {
              setSpecsBlock("ComponentLocationSpecsSpace", block);
            };

            const setAreaBlock = (block: ILocationSpecsArea | null) => {
              setSpecsBlock("ComponentLocationSpecsArea", block);
            };

            const setAirFilterBlock = (block: ILocationSpecsAirFilter | null) => {
              setSpecsBlock("ComponentLocationSpecsAirFilter", block);
            };

            const ensureEnclosureBlock = () => {
              if (enclosureBlock) return;
              setEnclosureBlock({
                __typename: "ComponentLocationSpecsEnclosure",
                product: "",
                width: undefined,
                height: undefined,
                depth: undefined,
              });
            };

            const ensureSpaceBlock = () => {
              if (spaceBlock) return;
              setSpaceBlock({
                __typename: "ComponentLocationSpecsSpace",
                width: undefined,
                height: undefined,
                depth: undefined,
              });
            };

            const ensureAreaBlock = () => {
              if (areaBlock) return;
              setAreaBlock({
                __typename: "ComponentLocationSpecsArea",
                width: undefined,
                depth: undefined,
              });
            };

            const ensureAirFilterBlock = () => {
              if (airFilterBlock) return;
              setAirFilterBlock({
                __typename: "ComponentLocationSpecsAirFilter",
                product: "",
                airflowCapacity: undefined,
                filterType: "Carbon",
              });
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
                <AntdForm.Item label="Тип локации">
                  <RoomTypeSelect fieldName="locationType" disabled={isLoading} />
                </AntdForm.Item>
                <AntdForm.Item label="Среда">
                  <EnvironmentTypeSelect
                    fieldName="environment"
                    locationType={values.locationType}
                    disabled={isLoading || !values.locationType}
                    onChange={v => {
                      if (!v) return;

                      switch (v) {
                        case "indoor_growbox":
                        case "indoor_cabinet":
                        case "indoor_pc_case":
                          break;
                        case "indoor_room":
                        case "indoor_shelf":
                          ensureSpaceBlock();
                          break;
                        case "outdoor_bed":
                        case "outdoor_soil":
                          ensureAreaBlock();
                          break;
                        default:
                          break;
                      }
                    }}
                  />
                </AntdForm.Item>

                <AntdForm.Item label="Спецификации">
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <LocationSpecsEnsureBlocks
                      subType={values.environment}
                      isLoading={isLoading}
                      enclosureBlock={enclosureBlock}
                      spaceBlock={spaceBlock}
                      areaBlock={areaBlock}
                      setEnclosureBlock={setEnclosureBlock}
                      setSpaceBlock={setSpaceBlock}
                      setAreaBlock={setAreaBlock}
                      ensureEnclosureBlock={ensureEnclosureBlock}
                      ensureSpaceBlock={ensureSpaceBlock}
                      ensureAreaBlock={ensureAreaBlock}
                    />

                    {airFilterBlock ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                          <Typography.Text strong>Воздушный фильтр</Typography.Text>
                          <Button
                            danger
                            type="link"
                            disabled={isLoading}
                            onClick={() => setAirFilterBlock(null)}
                          >
                            Удалить
                          </Button>
                        </div>

                        <AntdForm.Item label="Продукт" style={{ marginBottom: 8 }}>
                          <ProductsBar
                            disabled={isLoading}
                            icon={<InboxOutlined />}
                            addText={
                              airFilterBlock.product &&
                              typeof airFilterBlock.product !== "string" &&
                              airFilterBlock.product.name
                                ? "Заменить продукт"
                                : "Выбрать продукт"
                            }
                            items={(() => {
                              const p = airFilterBlock.product;
                              if (!p) return [];
                              const id = typeof p === "string" ? p : p.documentId;
                              const name = typeof p === "string" ? p : (p.name ?? p.documentId);
                              if (!id || !name) return [];
                              const item: IProduct = {
                                id,
                                name,
                                avatar: { url: "" },
                                category: EProductCategory.FILTER,
                                brand: {
                                  id: "",
                                  avatar: { url: "" },
                                  name: "",
                                  category: EBrandCategory.FILTER,
                                },
                              };
                              return [
                                <ProductsBar.Item
                                  key={item.id}
                                  item={item}
                                  onRemove={() =>
                                    setAirFilterBlock({
                                      ...airFilterBlock,
                                      product: "",
                                    })
                                  }
                                />,
                              ];
                            })()}
                            limit={1}
                            onSelect={(item: IProduct) =>
                              setAirFilterBlock({
                                ...airFilterBlock,
                                product: item.id,
                              })
                            }
                            productCategory={EProductCategory.FILTER}
                            brandCategory={EBrandCategory.FILTER}
                          />
                        </AntdForm.Item>

                        <Row gutter={8}>
                          <Col span={12}>
                            <AntdForm.Item label="Производительность" style={{ marginBottom: 0 }}>
                              <InputNumber
                                value={airFilterBlock.airflowCapacity}
                                disabled={isLoading}
                                style={{ width: "100%" }}
                                min={0}
                                onChange={v =>
                                  setAirFilterBlock({
                                    ...airFilterBlock,
                                    airflowCapacity: v == null ? undefined : Number(v),
                                  })
                                }
                              />
                            </AntdForm.Item>
                          </Col>
                          <Col span={12}>
                            <AntdForm.Item label="Тип фильтра" style={{ marginBottom: 0 }}>
                              <Select<TAirFilterType>
                                value={(airFilterBlock.filterType ?? "Carbon") as TAirFilterType}
                                disabled={isLoading}
                                onChange={v =>
                                  setAirFilterBlock({
                                    ...airFilterBlock,
                                    filterType: v,
                                  })
                                }
                                options={(["Carbon", "HEPA", "Pre-filter"] as const).map(v => ({
                                  value: v,
                                  label: v,
                                }))}
                              />
                            </AntdForm.Item>
                          </Col>
                        </Row>
                      </div>
                    ) : (
                      <Button disabled={isLoading} onClick={ensureAirFilterBlock}>
                        Добавить воздушный фильтр
                      </Button>
                    )}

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
                            { key: "vegetation_lamps" as const, title: "Лампы для вегетации" },
                            { key: "bloom_lamps" as const, title: "Лампы для цветения" },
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
                  </div>
                </AntdForm.Item>
                <AntdForm.Item label="Способ полива">
                  <WateringTypeSelect fieldName="wateringType" disabled={isLoading} />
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

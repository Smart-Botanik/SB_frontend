import React, { useCallback, useMemo, useState } from "react";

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
import { Field, Form, Formik } from "formik";

import type { ILocation } from "@/interfaces";
import type { IProduct } from "@/interfaces";
import { findDynamicZoneBlock, getDynamicZoneBlockType } from "@/core/utils";
import type {
  ELocationStatus,
  ELocationSubType,
  ELocationType,
  IEquipmentLamp,
  ILocationSpecsArea,
  ILocationSpecsEnclosure,
  ILocationSpecsLighting,
  ILocationSpecsSpace,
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

const SUB_TYPE_OPTIONS: { value: ELocationSubType; label: React.ReactNode }[] = [
  {
    value: "indoor_growbox",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <BoxPlotOutlined />
        Гроубокс
      </span>
    ),
  },
  {
    value: "indoor_cabinet",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <ContainerOutlined />
        Шкаф
      </span>
    ),
  },
  {
    value: "indoor_pc_case",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <DesktopOutlined />
        Корпус ПК
      </span>
    ),
  },
  {
    value: "indoor_shelf",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <BlockOutlined />
        Полка
      </span>
    ),
  },
  {
    value: "indoor_room",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <AppstoreOutlined />
        Комната
      </span>
    ),
  },
  {
    value: "outdoor_bed",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <BorderOuterOutlined />
        Грядка
      </span>
    ),
  },
  {
    value: "outdoor_soil",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <GlobalOutlined />
        Грунт
      </span>
    ),
  },
  {
    value: "outdoor_pot",
    label: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <InboxOutlined />
        Горшок
      </span>
    ),
  },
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

            const enclosureBlock = findDynamicZoneBlock<ILocationSpecsEnclosure>(
              specs,
              "ComponentLocationSpecsEnclosure"
            );
            const spaceBlock = findDynamicZoneBlock<ILocationSpecsSpace>(
              specs,
              "ComponentLocationSpecsSpace"
            );
            const areaBlock = findDynamicZoneBlock<ILocationSpecsArea>(
              specs,
              "ComponentLocationSpecsArea"
            );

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
                    onChange={v => {
                      setFieldValue("sub_type", v);

                      switch (v) {
                        case "indoor_growbox":
                        case "indoor_cabinet":
                          ensureEnclosureBlock();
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
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {values.sub_type === "indoor_growbox" ||
                    values.sub_type === "indoor_cabinet" ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                          <Typography.Text strong>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                              <BoxPlotOutlined />
                              Корпус/Шкаф
                            </span>
                          </Typography.Text>
                          <Button
                            danger
                            type="link"
                            disabled={isLoading}
                            onClick={() => setEnclosureBlock(null)}
                          >
                            Удалить
                          </Button>
                        </div>

                        {!enclosureBlock ? (
                          <Button disabled={isLoading} onClick={ensureEnclosureBlock}>
                            Добавить характеристики
                          </Button>
                        ) : (
                          <>
                            <AntdForm.Item label="Продукт" style={{ marginBottom: 8 }}>
                              <Input
                                value={enclosureBlock.product ?? ""}
                                disabled={isLoading}
                                onChange={e =>
                                  setEnclosureBlock({
                                    ...enclosureBlock,
                                    product: e.target.value,
                                  })
                                }
                              />
                            </AntdForm.Item>
                            <Row gutter={8}>
                              <Col span={8}>
                                <AntdForm.Item label="Ширина" style={{ marginBottom: 0 }}>
                                  <InputNumber
                                    value={enclosureBlock.width}
                                    disabled={isLoading}
                                    style={{ width: "100%" }}
                                    min={0}
                                    onChange={v =>
                                      setEnclosureBlock({
                                        ...enclosureBlock,
                                        width: v == null ? undefined : Number(v),
                                      })
                                    }
                                  />
                                </AntdForm.Item>
                              </Col>
                              <Col span={8}>
                                <AntdForm.Item label="Высота" style={{ marginBottom: 0 }}>
                                  <InputNumber
                                    value={enclosureBlock.height}
                                    disabled={isLoading}
                                    style={{ width: "100%" }}
                                    min={0}
                                    onChange={v =>
                                      setEnclosureBlock({
                                        ...enclosureBlock,
                                        height: v == null ? undefined : Number(v),
                                      })
                                    }
                                  />
                                </AntdForm.Item>
                              </Col>
                              <Col span={8}>
                                <AntdForm.Item label="Глубина" style={{ marginBottom: 0 }}>
                                  <InputNumber
                                    value={enclosureBlock.depth}
                                    disabled={isLoading}
                                    style={{ width: "100%" }}
                                    min={0}
                                    onChange={v =>
                                      setEnclosureBlock({
                                        ...enclosureBlock,
                                        depth: v == null ? undefined : Number(v),
                                      })
                                    }
                                  />
                                </AntdForm.Item>
                              </Col>
                            </Row>
                          </>
                        )}
                      </div>
                    ) : values.sub_type === "indoor_room" || values.sub_type === "indoor_shelf" ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                          <Typography.Text strong>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                              <AppstoreOutlined />
                              Пространство
                            </span>
                          </Typography.Text>
                          <Button
                            danger
                            type="link"
                            disabled={isLoading}
                            onClick={() => setSpaceBlock(null)}
                          >
                            Удалить
                          </Button>
                        </div>

                        {!spaceBlock ? (
                          <Button disabled={isLoading} onClick={ensureSpaceBlock}>
                            Добавить характеристики
                          </Button>
                        ) : (
                          <Row gutter={8}>
                            <Col span={8}>
                              <AntdForm.Item label="Ширина" style={{ marginBottom: 0 }}>
                                <InputNumber
                                  value={spaceBlock.width}
                                  disabled={isLoading}
                                  style={{ width: "100%" }}
                                  min={0}
                                  onChange={v =>
                                    setSpaceBlock({
                                      ...spaceBlock,
                                      width: v == null ? undefined : Number(v),
                                    })
                                  }
                                />
                              </AntdForm.Item>
                            </Col>
                            <Col span={8}>
                              <AntdForm.Item label="Высота" style={{ marginBottom: 0 }}>
                                <InputNumber
                                  value={spaceBlock.height}
                                  disabled={isLoading}
                                  style={{ width: "100%" }}
                                  min={0}
                                  onChange={v =>
                                    setSpaceBlock({
                                      ...spaceBlock,
                                      height: v == null ? undefined : Number(v),
                                    })
                                  }
                                />
                              </AntdForm.Item>
                            </Col>
                            <Col span={8}>
                              <AntdForm.Item label="Глубина" style={{ marginBottom: 0 }}>
                                <InputNumber
                                  value={spaceBlock.depth}
                                  disabled={isLoading}
                                  style={{ width: "100%" }}
                                  min={0}
                                  onChange={v =>
                                    setSpaceBlock({
                                      ...spaceBlock,
                                      depth: v == null ? undefined : Number(v),
                                    })
                                  }
                                />
                              </AntdForm.Item>
                            </Col>
                          </Row>
                        )}
                      </div>
                    ) : values.sub_type === "outdoor_bed" || values.sub_type === "outdoor_soil" ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                          <Typography.Text strong>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                              <BorderOuterOutlined />
                              Площадь
                            </span>
                          </Typography.Text>
                          <Button
                            danger
                            type="link"
                            disabled={isLoading}
                            onClick={() => setAreaBlock(null)}
                          >
                            Удалить
                          </Button>
                        </div>

                        {!areaBlock ? (
                          <Button disabled={isLoading} onClick={ensureAreaBlock}>
                            Добавить характеристики
                          </Button>
                        ) : (
                          <Row gutter={8}>
                            <Col span={12}>
                              <AntdForm.Item label="Ширина" style={{ marginBottom: 0 }}>
                                <InputNumber
                                  value={areaBlock.width}
                                  disabled={isLoading}
                                  style={{ width: "100%" }}
                                  min={0}
                                  onChange={v =>
                                    setAreaBlock({
                                      ...areaBlock,
                                      width: v == null ? undefined : Number(v),
                                    })
                                  }
                                />
                              </AntdForm.Item>
                            </Col>
                            <Col span={12}>
                              <AntdForm.Item label="Глубина" style={{ marginBottom: 0 }}>
                                <InputNumber
                                  value={areaBlock.depth}
                                  disabled={isLoading}
                                  style={{ width: "100%" }}
                                  min={0}
                                  onChange={v =>
                                    setAreaBlock({
                                      ...areaBlock,
                                      depth: v == null ? undefined : Number(v),
                                    })
                                  }
                                />
                              </AntdForm.Item>
                            </Col>
                          </Row>
                        )}
                      </div>
                    ) : null}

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
                  </div>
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

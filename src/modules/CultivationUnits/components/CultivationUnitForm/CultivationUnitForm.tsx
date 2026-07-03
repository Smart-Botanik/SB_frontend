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
import { Link } from "react-router-dom";

import { LampFormModal } from "@/modules/Locations/components/LocationForm/LampFormModal";
import { LocationSpecsEnsureBlocks } from "@/modules/Locations/components/LocationForm/LocationSpecsEnsureBlocks";

import type { ICultivationUnit } from "@/interfaces";
import type { IProduct } from "@/interfaces";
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
import { EnvironmentTypeSelect, RoomTypeSelect } from "@/core/components";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { findDynamicZoneBlock, getDynamicZoneBlockType } from "@/core/utils";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";
import { useLocations } from "@/core/hooks";
import { routes } from "@/core/routing/routes";


export interface ICultivationUnitFormValues {
  name: string;
  primaryLocationId?: string;
  locationType?: ELocationType;
  environment?: ELocationSubType;
  status: ELocationStatus;
  specs?: TLocationSpecsBlock[];
  capacity?: number;
  occupiedSlots?: number;
}

const RoomTypeSubTypeSync: React.FC = () => {
  const { values, setFieldValue } = useFormikContext<ICultivationUnitFormValues>();
  const prevRoomTypeRef = useRef<ICultivationUnitFormValues["locationType"]>(values.locationType);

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

function validateCultivationUnitForm(
  values: ICultivationUnitFormValues,
): Partial<Record<keyof ICultivationUnitFormValues, string>> {
  const errors: Partial<Record<keyof ICultivationUnitFormValues, string>> = {};
  if (!values.name?.trim()) {
    errors.name = "Укажите название";
  }
  return errors;
}

interface PrimaryLocationIdSyncProps {
  defaultPrimaryLocationId?: string;
  locations: Array<{ id: string }>;
  isEditMode: boolean;
}

const PrimaryLocationIdSync: React.FC<PrimaryLocationIdSyncProps> = ({
  defaultPrimaryLocationId,
  locations,
  isEditMode,
}) => {
  const { values, setFieldValue } = useFormikContext<ICultivationUnitFormValues>();

  useEffect(() => {
    if (isEditMode || values.primaryLocationId) return;

    if (
      defaultPrimaryLocationId &&
      locations.some(location => location.id === defaultPrimaryLocationId)
    ) {
      setFieldValue("primaryLocationId", defaultPrimaryLocationId);
    }
  }, [
    defaultPrimaryLocationId,
    isEditMode,
    locations,
    setFieldValue,
    values.primaryLocationId,
  ]);

  return null;
};

interface CultivationUnitFormProps {
  unit?: ICultivationUnit | null;
  defaultPrimaryLocationId?: string;
  defaultLocationType?: ELocationType;
  defaultEnvironment?: ELocationSubType;
  isLoading?: boolean;
  onSubmit: (values: ICultivationUnitFormValues) => void | Promise<void>;
}

export const CultivationUnitForm: React.FC<CultivationUnitFormProps> = ({
  unit,
  defaultPrimaryLocationId,
  defaultLocationType,
  defaultEnvironment,
  isLoading,
  onSubmit,
}) => {
  const { locations } = useLocations();

  const initialValues: ICultivationUnitFormValues = {
    name: unit?.name ?? "",
    primaryLocationId: unit?.primaryLocationId ?? defaultPrimaryLocationId ?? "",
    locationType: unit?.type ?? defaultLocationType,
    environment: unit?.environment ?? defaultEnvironment,
    status: unit?.status ?? "active",
    specs: unit?.specs ?? [],
    capacity: unit?.capacity,
    occupiedSlots: unit?.occupied_slots,
  };

  const [lampEdit, setLampEdit] = useState<{
    key: "vegetation_lamps" | "bloom_lamps";
    idx: number;
  } | null>(null);

  return (
    <Formik<ICultivationUnitFormValues>
      initialValues={initialValues}
      validate={validateCultivationUnitForm}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue, errors, touched, submitCount }) => (
        <Form
          onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <RoomTypeSubTypeSync />
          <PrimaryLocationIdSync
            defaultPrimaryLocationId={defaultPrimaryLocationId}
            locations={locations}
            isEditMode={Boolean(unit)}
          />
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

            const showLightingSection = values.locationType !== "outdoor";

            return (
              <AntdForm layout="vertical" style={{ maxWidth: 400 }} component={false}>
                <AntdForm.Item
                  label="Название"
                  required
                  validateStatus={errors.name && (touched.name || submitCount > 0) ? "error" : undefined}
                  help={errors.name && (touched.name || submitCount > 0) ? errors.name : undefined}
                >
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
                <AntdForm.Item label="Локация">
                  {!unit && !locations.length ? (
                    <Typography.Text type="secondary">
                      Локаций пока нет — окружение можно создать без привязки.{" "}
                      <Link to={routes.locationCreate()}>Создать локацию</Link>
                    </Typography.Text>
                  ) : (
                    <Select
                      allowClear
                      showSearch
                      optionFilterProp="label"
                      placeholder="Не выбрано"
                      disabled={isLoading || Boolean(unit)}
                      value={values.primaryLocationId || undefined}
                      onChange={v => setFieldValue("primaryLocationId", v ?? "")}
                      options={locations.map(loc => ({ value: loc.id, label: loc.name }))}
                    />
                  )}
                </AntdForm.Item>
                <AntdForm.Item label="Тип среды">
                  <RoomTypeSelect fieldName="locationType" disabled={isLoading} />
                </AntdForm.Item>
                <AntdForm.Item label="Окружение">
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
                          ensureEnclosureBlock();
                          break;
                        case "indoor_room":
                        case "indoor_shelf":
                        case "indoor_table":
                          ensureSpaceBlock();
                          break;
                        case "outdoor_bed":
                        case "outdoor_soil":
                        case "outdoor_pot":
                        case "greenhouse_classic":
                        case "greenhouse_tunnel":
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

                    {showLightingSection && lightingBlock ? (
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
                    ) : showLightingSection ? (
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
                    ) : null}
                  </div>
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
                {unit ? (
                  <AntdForm.Item label="Занято мест">
                    <InputNumber
                      value={values.occupiedSlots}
                      onChange={v =>
                        setFieldValue("occupiedSlots", v == null ? undefined : Number(v))
                      }
                      placeholder="0"
                      min={0}
                      style={{ width: "100%" }}
                      disabled={isLoading}
                    />
                  </AntdForm.Item>
                ) : null}
                <AntdForm.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isLoading}
                  >
                    {unit ? "Сохранить" : "Создать"}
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

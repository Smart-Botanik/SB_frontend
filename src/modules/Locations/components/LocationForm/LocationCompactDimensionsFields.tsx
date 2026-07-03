import { useState } from "react";

import { InputNumber } from "antd";

import styles from "./LocationCompactDimensionsFields.module.scss";

import {
  buildAirFilterBlockFromFilters,
  buildLightingBlockFromLamps,
  buildVentilationBlockFromFans,
} from "./locationClimateEquipmentUtils";

import type {
  ELocationSubType,
  IEquipmentAirFilter,
  IEquipmentLamp,
  IEquipmentVentilationFan,
  TLocationSpecsBlock,
} from "@/interfaces";

export type LocationCompactDimensions = {
  width?: number;
  height?: number;
  depth?: number;
};

export type LocationCompactDimensionsFieldsProps = {
  environment?: ELocationSubType;
  value?: LocationCompactDimensions;
  onChange?: (value: LocationCompactDimensions) => void;
  disabled?: boolean;
};

function isAreaEnvironment(environment?: ELocationSubType): boolean {
  return (
    environment === "outdoor_bed" ||
    environment === "outdoor_soil" ||
    environment === "outdoor_pot" ||
    environment === "greenhouse_classic" ||
    environment === "greenhouse_tunnel"
  );
}

function hasDimensions(value?: LocationCompactDimensions): boolean {
  return !!(value?.width || value?.height || value?.depth);
}

export function isEnclosureEnvironment(environment?: ELocationSubType): boolean {
  return (
    environment === "indoor_growbox" ||
    environment === "indoor_cabinet" ||
    environment === "indoor_pc_case"
  );
}

export function LocationCompactDimensionsFields({
  environment,
  value,
  onChange,
  disabled,
}: LocationCompactDimensionsFieldsProps) {
  const [expanded, setExpanded] = useState(() => hasDimensions(value));
  const areaMode = isAreaEnvironment(environment);

  if (!environment) {
    return null;
  }

  const update = (patch: Partial<LocationCompactDimensions>) => {
    onChange?.({ ...value, ...patch });
  };

  const dimensionsHint = areaMode ? "Ш × Д" : "Ш × В × Д";

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerLabels}>
          <span className={styles.sectionLabel}>Габариты</span>
          <span className={styles.dimensionsHint}>{dimensionsHint}</span>
        </div>
        {!expanded ? (
          <button
            type="button"
            disabled={disabled}
            className={styles.toggleLink}
            onClick={() => setExpanded(true)}
          >
            Добавить
          </button>
        ) : null}
      </div>

      {expanded ? (
        <div className={styles.panel}>
          <div className={areaMode ? styles.gridArea : styles.gridSpace}>
            <label className={styles.field}>
              <span className={styles.label}>Ш, см</span>
              <InputNumber
                size="small"
                min={0}
                disabled={disabled}
                value={value?.width}
                className={styles.input}
                onChange={v => update({ width: v == null ? undefined : Number(v) })}
              />
            </label>
            {!areaMode ? (
              <label className={styles.field}>
                <span className={styles.label}>В, см</span>
                <InputNumber
                  size="small"
                  min={0}
                  disabled={disabled}
                  value={value?.height}
                  className={styles.input}
                  onChange={v => update({ height: v == null ? undefined : Number(v) })}
                />
              </label>
            ) : null}
            <label className={styles.field}>
              <span className={styles.label}>Г, см</span>
              <InputNumber
                size="small"
                min={0}
                disabled={disabled}
                value={value?.depth}
                className={styles.input}
                onChange={v => update({ depth: v == null ? undefined : Number(v) })}
              />
            </label>
          </div>
          {!hasDimensions(value) ? (
            <div className={styles.panelFooter}>
              <button
                type="button"
                disabled={disabled}
                className={styles.toggleLink}
                onClick={() => setExpanded(false)}
              >
                Скрыть
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function buildCompactLocationSpecs(
  environment: ELocationSubType | undefined,
  dimensions?: LocationCompactDimensions,
  productId?: string,
  lamps?: IEquipmentLamp[],
  airFilters?: IEquipmentAirFilter[],
  ventilationFans?: IEquipmentVentilationFan[],
) {
  if (!environment) {
    return undefined;
  }

  const { width, height, depth } = dimensions ?? {};
  const hasDims = hasDimensions(dimensions);
  const hasProduct = !!productId?.trim();
  const hasLamps = (lamps?.length ?? 0) > 0;
  const hasAirFilters = (airFilters?.length ?? 0) > 0;
  const hasVentilationFans = (ventilationFans?.length ?? 0) > 0;
  const blocks: TLocationSpecsBlock[] = [];

  switch (environment) {
    case "indoor_growbox":
    case "indoor_cabinet":
    case "indoor_pc_case":
      if (hasDims || hasProduct) {
        blocks.push({
          __typename: "ComponentLocationSpecsEnclosure" as const,
          product: productId ?? "",
          width,
          height,
          depth,
        });
      }
      break;
    case "indoor_room":
    case "indoor_shelf":
    case "indoor_table":
      if (hasDims) {
        blocks.push({
          __typename: "ComponentLocationSpecsSpace" as const,
          width,
          height,
          depth,
        });
      }
      break;
    case "outdoor_bed":
    case "outdoor_soil":
    case "outdoor_pot":
    case "greenhouse_classic":
    case "greenhouse_tunnel":
      if (hasDims) {
        blocks.push({
          __typename: "ComponentLocationSpecsArea" as const,
          width,
          depth,
        });
      }
      break;
    default:
      break;
  }

  if (hasLamps) {
    blocks.push(buildLightingBlockFromLamps(lamps!));
  }

  if (hasAirFilters) {
    blocks.push(buildAirFilterBlockFromFilters(airFilters!));
  }

  if (hasVentilationFans) {
    blocks.push(buildVentilationBlockFromFans(ventilationFans!));
  }

  return blocks.length ? blocks : undefined;
}

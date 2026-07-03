import React, { useMemo } from "react";

import { Form as AntdForm, Typography } from "antd";

import { LocationAirFilterField } from "./LocationAirFilterField";
import { LocationLampsField } from "./LocationLampsField";
import { LocationSpecsEnsureBlocks } from "./LocationSpecsEnsureBlocks";
import { LocationVentilationFansField } from "./LocationVentilationFansField";
import {
  buildAirFilterBlockFromFilters,
  buildLightingBlockFromLamps,
  buildVentilationBlockFromFans,
  mergeLocationLamps,
  shouldShowLocationClimateEquipment,
} from "./locationClimateEquipmentUtils";

import type {
  ELocationSubType,
  ELocationType,
  ILocationSpecsAirFilter,
  ILocationSpecsArea,
  ILocationSpecsEnclosure,
  ILocationSpecsLighting,
  ILocationSpecsSpace,
  ILocationSpecsVentilation,
  TLocationSpecsBlock,
} from "@/interfaces";

import { findDynamicZoneBlock, getDynamicZoneBlockType } from "@/core/utils";

interface LocationFormSpecsSectionProps {
  locationType?: ELocationType;
  environment?: ELocationSubType;
  specs: TLocationSpecsBlock[];
  isLoading?: boolean;
  onSpecsChange: (specs: TLocationSpecsBlock[]) => void;
}

export const LocationFormSpecsSection: React.FC<LocationFormSpecsSectionProps> = ({
  locationType,
  environment,
  specs,
  isLoading,
  onSpecsChange,
}) => {
  const lightingBlock =
    findDynamicZoneBlock<ILocationSpecsLighting>(specs, "ComponentLocationSpecsLighting") ?? null;
  const airFilterBlock =
    findDynamicZoneBlock<ILocationSpecsAirFilter>(specs, "ComponentLocationSpecsAirFilter") ??
    null;
  const ventilationBlock =
    findDynamicZoneBlock<ILocationSpecsVentilation>(specs, "ComponentLocationSpecsVentilation") ??
    null;
  const enclosureBlock =
    findDynamicZoneBlock<ILocationSpecsEnclosure>(specs, "ComponentLocationSpecsEnclosure") ??
    null;
  const spaceBlock =
    findDynamicZoneBlock<ILocationSpecsSpace>(specs, "ComponentLocationSpecsSpace") ?? null;
  const areaBlock =
    findDynamicZoneBlock<ILocationSpecsArea>(specs, "ComponentLocationSpecsArea") ?? null;

  const setSpecsBlock = (type: string, block: TLocationSpecsBlock | null) => {
    const without = specs.filter(b => getDynamicZoneBlockType(b) !== type);
    onSpecsChange(block ? [...without, block] : without);
  };

  const setLightingBlock = (block: ILocationSpecsLighting | null) => {
    setSpecsBlock("ComponentLocationSpecsLighting", block);
  };

  const setAirFilterBlock = (block: ILocationSpecsAirFilter | null) => {
    setSpecsBlock("ComponentLocationSpecsAirFilter", block);
  };

  const setVentilationBlock = (block: ILocationSpecsVentilation | null) => {
    setSpecsBlock("ComponentLocationSpecsVentilation", block);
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

  const lamps = useMemo(() => mergeLocationLamps(lightingBlock), [lightingBlock]);
  const airFilters = useMemo(() => airFilterBlock?.filters ?? [], [airFilterBlock]);
  const ventilationFans = useMemo(() => ventilationBlock?.fans ?? [], [ventilationBlock]);

  const showClimateEquipment = shouldShowLocationClimateEquipment(locationType) && !!environment;

  if (!environment && !showClimateEquipment) {
    return null;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {environment ? (
        <LocationSpecsEnsureBlocks
          subType={environment}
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
      ) : null}

      {showClimateEquipment ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Typography.Text strong>Лампы</Typography.Text>
          <AntdForm.Item style={{ marginBottom: 0 }}>
            <LocationLampsField
              value={lamps}
              disabled={isLoading}
              onChange={next => {
                if (!next.length) {
                  setLightingBlock(null);
                  return;
                }
                setLightingBlock(buildLightingBlockFromLamps(next));
              }}
            />
          </AntdForm.Item>
        </div>
      ) : null}

      {showClimateEquipment ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Typography.Text strong>Фильтр воздуха</Typography.Text>
          <AntdForm.Item style={{ marginBottom: 0 }}>
            <LocationAirFilterField
              value={airFilters}
              disabled={isLoading}
              onChange={next => {
                if (!next.length) {
                  setAirFilterBlock(null);
                  return;
                }
                setAirFilterBlock(buildAirFilterBlockFromFilters(next));
              }}
            />
          </AntdForm.Item>
        </div>
      ) : null}

      {showClimateEquipment ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Typography.Text strong>Вентиляция</Typography.Text>
          <AntdForm.Item style={{ marginBottom: 0 }}>
            <LocationVentilationFansField
              value={ventilationFans}
              disabled={isLoading}
              onChange={next => {
                if (!next.length) {
                  setVentilationBlock(null);
                  return;
                }
                setVentilationBlock(buildVentilationBlockFromFans(next));
              }}
            />
          </AntdForm.Item>
        </div>
      ) : null}
    </div>
  );
};

export function ensureSpecsBlockForEnvironment(
  environment: ELocationSubType,
  specs: TLocationSpecsBlock[],
  onSpecsChange: (specs: TLocationSpecsBlock[]) => void,
): void {
  const setSpecsBlock = (type: string, block: TLocationSpecsBlock | null) => {
    const without = specs.filter(b => getDynamicZoneBlockType(b) !== type);
    onSpecsChange(block ? [...without, block] : without);
  };

  switch (environment) {
    case "indoor_growbox":
    case "indoor_cabinet":
    case "indoor_pc_case":
      if (!findDynamicZoneBlock(specs, "ComponentLocationSpecsEnclosure")) {
        setSpecsBlock("ComponentLocationSpecsEnclosure", {
          __typename: "ComponentLocationSpecsEnclosure",
          product: "",
          width: undefined,
          height: undefined,
          depth: undefined,
        });
      }
      break;
    case "indoor_room":
    case "indoor_shelf":
    case "indoor_table":
      if (!findDynamicZoneBlock(specs, "ComponentLocationSpecsSpace")) {
        setSpecsBlock("ComponentLocationSpecsSpace", {
          __typename: "ComponentLocationSpecsSpace",
          width: undefined,
          height: undefined,
          depth: undefined,
        });
      }
      break;
    case "outdoor_bed":
    case "outdoor_soil":
    case "outdoor_pot":
    case "greenhouse_classic":
    case "greenhouse_tunnel":
      if (!findDynamicZoneBlock(specs, "ComponentLocationSpecsArea")) {
        setSpecsBlock("ComponentLocationSpecsArea", {
          __typename: "ComponentLocationSpecsArea",
          width: undefined,
          depth: undefined,
        });
      }
      break;
    default:
      break;
  }
}

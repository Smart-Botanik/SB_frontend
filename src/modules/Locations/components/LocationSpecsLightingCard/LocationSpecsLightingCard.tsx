import React from "react";

import { Card, Flex, Typography } from "antd";

import type { ELampType, IEquipmentLamp, ILocationSpecsLighting, TDynamicZone } from "@/interfaces";
import type { TLocationSpecsBlock } from "@/interfaces/Locations/ILocation";

import { findDynamicZoneBlock } from "@/core/utils";

const LAMP_TYPE_LABELS: Record<ELampType, string> = {
  LED: "LED",
  HPS: "HPS",
  MH: "MH",
  CFL: "CFL",
  Mixed: "Mixed",
};

const calcTotalWattage = (lamps: IEquipmentLamp[] | undefined): number => {
  if (!lamps?.length) return 0;
  return lamps.reduce((sum, l) => {
    const w = l.wattage != null ? Number(l.wattage) : 0;
    const c = l.count != null ? Number(l.count) : 1;
    return sum + w * c;
  }, 0);
};

const calcTotalFootprintArea = (lamps: IEquipmentLamp[] | undefined): number => {
  if (!lamps?.length) return 0;
  return lamps.reduce((sum, l) => {
    const width = l.width != null ? Number(l.width) : 0;
    const length = l.length != null ? Number(l.length) : 0;
    const c = l.count != null ? Number(l.count) : 1;
    return sum + width * length * c;
  }, 0);
};

const groupLampsByType = (
  lamps: IEquipmentLamp[] | undefined,
): Record<string, IEquipmentLamp[]> => {
  const base = lamps ?? [];
  return base.reduce<Record<string, IEquipmentLamp[]>>((acc, l) => {
    const key = l.type ? (LAMP_TYPE_LABELS[l.type as ELampType] ?? String(l.type)) : "Без типа";
    acc[key] = acc[key] ?? [];
    acc[key].push(l);
    return acc;
  }, {});
};

interface LocationSpecsLightingCardProps {
  specs?: TDynamicZone<TLocationSpecsBlock>;
}

export const LocationSpecsLightingCard: React.FC<LocationSpecsLightingCardProps> = ({ specs }) => {
  const lightingBlock = findDynamicZoneBlock<ILocationSpecsLighting>(
    specs,
    "ComponentLocationSpecsLighting",
  );

  if (!lightingBlock) return null;

  const vegetationTotal = calcTotalWattage(lightingBlock.vegetation_lamps);
  const bloomTotal = calcTotalWattage(lightingBlock.bloom_lamps);
  const vegetationArea = calcTotalFootprintArea(lightingBlock.vegetation_lamps);
  const bloomArea = calcTotalFootprintArea(lightingBlock.bloom_lamps);
  const vegetationGrouped = groupLampsByType(lightingBlock.vegetation_lamps);
  const bloomGrouped = groupLampsByType(lightingBlock.bloom_lamps);

  return (
    <Card title="Спецификации" style={{ width: "100%" }}>
      <Flex vertical gap={12}>
        <Typography.Text strong>Освещение</Typography.Text>

        <Flex vertical gap={6}>
          <Typography.Text>Вега: {vegetationTotal} Вт</Typography.Text>
          <Typography.Text type="secondary">Площадь ламп: {vegetationArea} мм²</Typography.Text>
          {(lightingBlock.vegetation_lamps ?? []).length ? (
            <Flex vertical gap={4}>
              {Object.entries(vegetationGrouped).map(([type, lamps]) => (
                <Flex key={`veg_group_${type}`} vertical gap={4}>
                  <Typography.Text strong>{type}</Typography.Text>
                  {lamps.map((l, idx) => (
                    <Typography.Text key={`veg_${type}_${idx}`} type="secondary">
                      {l.product?.name ?? "Лампа"} — {Number(l.wattage ?? 0)} Вт x{" "}
                      {Number(l.count ?? 1)}
                    </Typography.Text>
                  ))}
                </Flex>
              ))}
            </Flex>
          ) : (
            <Typography.Text type="secondary">Ламп не указано</Typography.Text>
          )}
        </Flex>

        <Flex vertical gap={6}>
          <Typography.Text>Цвет: {bloomTotal} Вт</Typography.Text>
          <Typography.Text type="secondary">Площадь ламп: {bloomArea} мм²</Typography.Text>
          {(lightingBlock.bloom_lamps ?? []).length ? (
            <Flex vertical gap={4}>
              {Object.entries(bloomGrouped).map(([type, lamps]) => (
                <Flex key={`bloom_group_${type}`} vertical gap={4}>
                  <Typography.Text strong>{type}</Typography.Text>
                  {lamps.map((l, idx) => (
                    <Typography.Text key={`bloom_${type}_${idx}`} type="secondary">
                      {l.product?.name ?? "Лампа"} — {Number(l.wattage ?? 0)} Вт x{" "}
                      {Number(l.count ?? 1)}
                    </Typography.Text>
                  ))}
                </Flex>
              ))}
            </Flex>
          ) : (
            <Typography.Text type="secondary">Ламп не указано</Typography.Text>
          )}
        </Flex>
      </Flex>
    </Card>
  );
};

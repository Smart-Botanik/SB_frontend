import React from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { EditOutlined, LeftOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Tag, Typography } from "antd";

import type {
  ELocationStatus,
  ELocationType,
  ELampType,
  IEquipmentLamp,
  ILocationSpecsLighting,
} from "@/interfaces";

import { useReadLocationQuery } from "@/core/api";
import { routes } from "@/core/routing/routes";
import { findDynamicZoneBlock } from "@/core/utils";

const TYPE_LABELS: Record<ELocationType, string> = {
  indoor: "В помещении",
  outdoor: "На улице",
  greenhouse: "Теплица",
};

const STATUS_LABELS: Record<ELocationStatus, string> = {
  active: "Активна",
  archived: "В архиве",
};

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
  lamps: IEquipmentLamp[] | undefined
): Record<string, IEquipmentLamp[]> => {
  const base = lamps ?? [];
  return base.reduce<Record<string, IEquipmentLamp[]>>((acc, l) => {
    const key = l.type ? (LAMP_TYPE_LABELS[l.type as ELampType] ?? String(l.type)) : "Без типа";
    acc[key] = acc[key] ?? [];
    acc[key].push(l);
    return acc;
  }, {});
};

export const LocationPage: React.FC = () => {
  const { locationId } = useParams();
  const navigate = useNavigate();
  const { data: location, isLoading } = useReadLocationQuery(
    { id: locationId ?? "" },
    { skip: !locationId }
  );

  if (isLoading) {
    return (
      <div style={{ padding: 24 }}>
        <Typography.Text>Загрузка...</Typography.Text>
      </div>
    );
  }

  if (!locationId || !location) {
    return (
      <div style={{ padding: 24 }}>
        <Flex vertical gap={12}>
          <Typography.Title level={4} style={{ margin: 0 }}>
            Локация не найдена
          </Typography.Title>
          <Button icon={<LeftOutlined />} onClick={() => navigate(routes.locations())}>
            Назад к списку
          </Button>
        </Flex>
      </div>
    );
  }

  const lightingBlock = findDynamicZoneBlock<ILocationSpecsLighting>(
    location.specs,
    "ComponentLocationSpecsLighting"
  );

  const vegetationTotal = calcTotalWattage(lightingBlock?.vegetation_lamps);
  const bloomTotal = calcTotalWattage(lightingBlock?.bloom_lamps);

  const vegetationArea = calcTotalFootprintArea(lightingBlock?.vegetation_lamps);
  const bloomArea = calcTotalFootprintArea(lightingBlock?.bloom_lamps);

  const vegetationGrouped = groupLampsByType(lightingBlock?.vegetation_lamps);
  const bloomGrouped = groupLampsByType(lightingBlock?.bloom_lamps);

  return (
    <div style={{ padding: 24 }}>
      <Flex vertical gap={12} style={{ maxWidth: 800 }}>
        <Flex align="center" justify="space-between" gap={12} wrap>
          <Button icon={<LeftOutlined />} onClick={() => navigate(routes.locations())}>
            Локации
          </Button>

          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => navigate(routes.locationEdit(location.id))}
          >
            Редактировать
          </Button>
        </Flex>

        <Card style={{ width: "100%" }}>
          <Flex vertical gap={8}>
            <Typography.Title level={4} style={{ margin: 0 }}>
              {location.name}
            </Typography.Title>

            <Flex gap={8} wrap>
              {location.type ? <Tag>{TYPE_LABELS[location.type] ?? location.type}</Tag> : null}
              <Tag color={location.status === "active" ? "green" : "default"}>
                {STATUS_LABELS[location.status] ?? location.status}
              </Tag>
            </Flex>

            {location.description ? (
              <Typography.Paragraph style={{ marginBottom: 0 }}>
                {location.description}
              </Typography.Paragraph>
            ) : (
              <Typography.Text type="secondary">Без описания</Typography.Text>
            )}

            <Flex vertical gap={4} style={{ marginTop: 8 }}>
              {location.wateringType ? (
                <Typography.Text type="secondary">Полив: {location.wateringType}</Typography.Text>
              ) : null}
              {location.capacity != null ? (
                <Typography.Text type="secondary">
                  Вместимость: {location.capacity}
                  {location.occupied_slots != null ? ` (занято: ${location.occupied_slots})` : ""}
                </Typography.Text>
              ) : null}
            </Flex>
          </Flex>
        </Card>

        {location.plantsInLocation?.length ? (
          <Card title="Растения" style={{ width: "100%" }}>
            <Flex vertical gap={4}>
              {location.plantsInLocation.map(p => (
                <Typography.Text key={p.id}>{p.name}</Typography.Text>
              ))}
            </Flex>
          </Card>
        ) : null}

        {location.diariesInLocation?.length ? (
          <Card title="Дневники" style={{ width: "100%" }}>
            <Flex vertical gap={4}>
              {location.diariesInLocation.map(d => (
                <Typography.Text key={d.id}>
                  <Link to={routes.diary(d.id)}>{d.title?.trim() || "Без названия"}</Link>
                </Typography.Text>
              ))}
            </Flex>
          </Card>
        ) : null}

        {lightingBlock ? (
          <Card title="Спецификации" style={{ width: "100%" }}>
            <Flex vertical gap={12}>
              <Typography.Text strong>Освещение</Typography.Text>

              <Flex vertical gap={6}>
                <Typography.Text>Вега: {vegetationTotal} Вт</Typography.Text>
                <Typography.Text type="secondary">
                  Площадь ламп: {vegetationArea} мм²
                </Typography.Text>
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
        ) : null}
      </Flex>
    </div>
  );
};

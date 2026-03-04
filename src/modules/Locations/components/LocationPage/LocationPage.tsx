import React, { useMemo } from "react";

import { EditOutlined, LeftOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Tag, Typography } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import { useReadLocationsQuery } from "@/core/api";
import { routes } from "@/core/routing/routes";
import type {
  ELocationStatus,
  ELocationType,
  IEquipmentLamp,
  ILocationSpecsLighting,
} from "@/interfaces";

const TYPE_LABELS: Record<ELocationType, string> = {
  indoor: "В помещении",
  outdoor: "На улице",
  greenhouse: "Теплица",
};

const STATUS_LABELS: Record<ELocationStatus, string> = {
  active: "Активна",
  archived: "В архиве",
};

const calcTotalWattage = (lamps: IEquipmentLamp[] | undefined): number => {
  if (!lamps?.length) return 0;
  return lamps.reduce((sum, l) => {
    const w = l.wattage != null ? Number(l.wattage) : 0;
    const c = l.count != null ? Number(l.count) : 1;
    return sum + w * c;
  }, 0);
};

export const LocationPage: React.FC = () => {
  const { locationId } = useParams();
  const navigate = useNavigate();
  const { data: locations = [], isLoading } = useReadLocationsQuery();

  const location = useMemo(() => {
    if (!locationId) return null;
    return locations.find(l => l.id === locationId) ?? null;
  }, [locations, locationId]);

  if (isLoading) {
    return (
      <div style={{ padding: 24 }}>
        <Typography.Text>Загрузка...</Typography.Text>
      </div>
    );
  }

  if (!location) {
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

  const lightingBlock = (location.specs ?? []).find(
    b => (b as ILocationSpecsLighting)?.__typename === "ComponentLocationSpecsLighting"
  ) as ILocationSpecsLighting | undefined;

  const vegetationTotal = calcTotalWattage(lightingBlock?.vegetation_lamps);
  const bloomTotal = calcTotalWattage(lightingBlock?.bloom_lamps);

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
          </Flex>
        </Card>

        {lightingBlock ? (
          <Card title="Спецификации" style={{ width: "100%" }}>
            <Flex vertical gap={12}>
              <Typography.Text strong>Освещение</Typography.Text>

              <Flex vertical gap={6}>
                <Typography.Text>Вега: {vegetationTotal} Вт</Typography.Text>
                {(lightingBlock.vegetation_lamps ?? []).length ? (
                  <Flex vertical gap={4}>
                    {(lightingBlock.vegetation_lamps ?? []).map((l, idx) => (
                      <Typography.Text key={`veg_${idx}`} type="secondary">
                        {l.product?.name ?? l.product_name ?? "Лампа"} — {Number(l.wattage ?? 0)} Вт
                        x {Number(l.count ?? 1)}
                      </Typography.Text>
                    ))}
                  </Flex>
                ) : (
                  <Typography.Text type="secondary">Ламп не указано</Typography.Text>
                )}
              </Flex>

              <Flex vertical gap={6}>
                <Typography.Text>Цвет: {bloomTotal} Вт</Typography.Text>
                {(lightingBlock.bloom_lamps ?? []).length ? (
                  <Flex vertical gap={4}>
                    {(lightingBlock.bloom_lamps ?? []).map((l, idx) => (
                      <Typography.Text key={`bloom_${idx}`} type="secondary">
                        {l.product?.name ?? l.product_name ?? "Лампа"} — {Number(l.wattage ?? 0)} Вт
                        x {Number(l.count ?? 1)}
                      </Typography.Text>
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

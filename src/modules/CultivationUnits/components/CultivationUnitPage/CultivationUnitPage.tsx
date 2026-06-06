import { observer } from "mobx-react-lite";
import React from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { EditOutlined, LeftOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Tag, Typography } from "antd";

import type { ELocationStatus } from "@/interfaces";

import {
  getEnvironmentLabel,
  LOCATION_STATUS_LABELS,
  LOCATION_TYPE_LABELS,
} from "@/core/constants/locationDisplayLabels";
import { useCultivationUnit } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import { LocationSpecsLightingCard } from "@/modules/Locations/components/LocationSpecsLightingCard";

export const CultivationUnitPage = observer(() => {
  const { cultivationUnitId } = useParams();
  const navigate = useNavigate();
  const { data: unit, isLoading } = useCultivationUnit(cultivationUnitId);

  if (isLoading) {
    return (
      <div style={{ padding: 24 }}>
        <Typography.Text>Загрузка...</Typography.Text>
      </div>
    );
  }

  if (!cultivationUnitId || !unit) {
    return (
      <div style={{ padding: 24 }}>
        <Button icon={<LeftOutlined />} onClick={() => navigate(routes.cultivationUnits())}>
          К списку
        </Button>
        <Typography.Title level={4}>Окружение не найдено</Typography.Title>
      </div>
    );
  }

  const status = unit.status as ELocationStatus;
  const environmentLabel = getEnvironmentLabel(unit.environment);

  return (
    <div style={{ padding: 24 }}>
      <Flex vertical gap={12} style={{ maxWidth: 800 }}>
        <Flex justify="space-between" wrap gap={12}>
          <Button icon={<LeftOutlined />} onClick={() => navigate(routes.cultivationUnits())}>
            Окружения
          </Button>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => navigate(routes.cultivationUnitEdit(unit.id))}
          >
            Редактировать
          </Button>
        </Flex>

        <Card>
          <Flex vertical gap={8}>
            <Typography.Title level={4} style={{ margin: 0 }}>
              {unit.name}
            </Typography.Title>

            <Flex gap={8} wrap>
              {unit.type ? <Tag>{LOCATION_TYPE_LABELS[unit.type] ?? unit.type}</Tag> : null}
              {environmentLabel ? <Tag>{environmentLabel}</Tag> : null}
              <Tag color={status === "active" ? "green" : "default"}>
                {LOCATION_STATUS_LABELS[status] ?? status}
              </Tag>
            </Flex>

            {unit.primaryLocationId && unit.primaryLocationName ? (
              <Typography.Text type="secondary">
                Локация:{" "}
                <Link to={routes.location(unit.primaryLocationId)}>{unit.primaryLocationName}</Link>
              </Typography.Text>
            ) : null}

            {unit.capacity != null ? (
              <Typography.Text type="secondary">
                Мест: {unit.capacity}
                {unit.occupied_slots != null ? ` (занято: ${unit.occupied_slots})` : ""}
              </Typography.Text>
            ) : null}
          </Flex>
        </Card>

        <LocationSpecsLightingCard specs={unit.specs} />

        {unit.placementLocations?.length ? (
          <Card title="Размещения">
            <Flex vertical gap={4}>
              {unit.placementLocations.map(p => (
                <Typography.Text key={p.id}>
                  <Link to={routes.location(p.id)}>{p.name}</Link>
                  {p.role !== "primary" ? ` (${p.role})` : ""}
                </Typography.Text>
              ))}
            </Flex>
          </Card>
        ) : null}

        {unit.plantsInUnit?.length ? (
          <Card title="Растения">
            {unit.plantsInUnit.map(p => (
              <Typography.Text key={p.id} style={{ display: "block" }}>
                {p.name}
              </Typography.Text>
            ))}
          </Card>
        ) : null}
      </Flex>
    </div>
  );
});

import { observer } from "mobx-react-lite";
import React from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { EditOutlined, LeftOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Tag, Typography } from "antd";

import type { ELocationStatus } from "@/interfaces";

import {
  LOCATION_STATUS_LABELS,
  LOCATION_TYPE_LABELS,
} from "@/core/constants/locationDisplayLabels";
import { useLocation } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import { mapLocationDetailPlacementsToSummaries } from "@/core/utils/cultivationUnitMappingUtils";
import { useRootMstStore } from "@/core/store-mst/provider";

export const LocationPage = observer(() => {
  const { locationId } = useParams();
  const navigate = useNavigate();
  const store = useRootMstStore();
  const { data: location, isLoading } = useLocation(locationId);

  const linkedUnits = locationId
    ? mapLocationDetailPlacementsToSummaries(
        store.locations.get(locationId)?.cultivationUnitPlacements as never,
      )
    : [];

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

  const status = location.status as ELocationStatus;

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

            <Tag color={status === "active" ? "green" : "default"}>
              {LOCATION_STATUS_LABELS[status] ?? status}
            </Tag>

            {location.description ? (
              <Typography.Paragraph style={{ marginBottom: 0 }}>
                {location.description}
              </Typography.Paragraph>
            ) : (
              <Typography.Text type="secondary">Без описания</Typography.Text>
            )}

            {location.wateringType ? (
              <Typography.Text type="secondary">Полив: {location.wateringType}</Typography.Text>
            ) : null}
          </Flex>
        </Card>

        <Card
          title="Окружения"
          extra={
            <Button
              size="small"
              type="link"
              onClick={() =>
                navigate(routes.cultivationUnitCreate({ primaryLocationId: location.id }))
              }
            >
              Добавить
            </Button>
          }
        >
          {linkedUnits.length ? (
            <Flex vertical gap={8}>
              {linkedUnits.map(unit => (
                <Flex key={unit.id} vertical gap={2}>
                  <Button
                    type="link"
                    style={{ padding: 0, height: "auto" }}
                    onClick={() => navigate(routes.cultivationUnit(unit.id))}
                  >
                    {unit.name}
                  </Button>
                  {unit.type ? (
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      {LOCATION_TYPE_LABELS[unit.type] ?? unit.type}
                    </Typography.Text>
                  ) : null}
                </Flex>
              ))}
            </Flex>
          ) : (
            <Typography.Text type="secondary">Нет привязанных окружений</Typography.Text>
          )}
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
      </Flex>
    </div>
  );
});

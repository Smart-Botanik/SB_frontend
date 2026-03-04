import React, { useMemo } from "react";

import { EditOutlined, LeftOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Tag, Typography } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import { useReadLocationsQuery } from "@/core/api";
import { routes } from "@/core/routing/routes";
import type { ELocationStatus, ELocationType } from "@/interfaces";

const TYPE_LABELS: Record<ELocationType, string> = {
  indoor: "В помещении",
  outdoor: "На улице",
  greenhouse: "Теплица",
};

const STATUS_LABELS: Record<ELocationStatus, string> = {
  active: "Активна",
  archived: "В архиве",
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
      </Flex>
    </div>
  );
};

import { observer } from "mobx-react-lite";
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { FileAddFilled, MoreOutlined } from "@ant-design/icons";
import { Button, Card, Dropdown, Flex, Tag, Typography, message } from "antd";

import type { ILocation } from "@/interfaces";
import type { ELocationStatus } from "@/interfaces";

import {
  LOCATION_STATUS_LABELS,
} from "@/core/constants/locationDisplayLabels";
import { useLocations } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import { routes } from "@/core/routing/routes";

export const LocationsPage = observer(() => {
  const navigate = useNavigate();
  const store = useRootMstStore();
  const { locations, isLoading } = useLocations();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (record: ILocation) => {
    try {
      setDeletingId(record.id);
      setIsDeleting(true);
      await store.deleteLocation(record.id);
      void store.fetchLocations();
      message.success("Локация удалена");
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "message" in err
          ? String((err as { message?: string }).message ?? "Ошибка удаления")
          : "Нельзя удалить локацию: к ней привязаны растения";
      message.error(msg);
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "start", gap: 12, marginBottom: 16 }}>
        <Button
          color="green"
          variant="solid"
          id="add-location-btn"
          icon={<FileAddFilled />}
          onClick={() => navigate(routes.locationCreate())}
        >
          Локация
        </Button>
        <Button onClick={() => navigate(routes.cultivationUnits())}>Окружения</Button>
      </div>

      {isLoading ? (
        <Typography.Text>Загрузка...</Typography.Text>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {locations.map(loc => (
            <Card
              key={loc.id}
              bodyStyle={{
                padding: "8px",
              }}
              style={{ width: "100%", cursor: "pointer" }}
              onClick={() => navigate(routes.location(loc.id))}
            >
              <Flex
                align="center"
                justify="space-between"
                gap={12}
                wrap
                style={{ marginBottom: 8 }}
              >
                <Flex vertical gap={6} style={{ minWidth: 0, flex: 1 }}>
                  <Typography.Text strong ellipsis>
                    {loc.name}
                  </Typography.Text>
                  <Flex gap={8} wrap>
                    <Tag color={loc.status === "active" ? "green" : "default"}>
                      {LOCATION_STATUS_LABELS[loc.status as ELocationStatus] ?? loc.status}
                    </Tag>
                  </Flex>
                </Flex>

                <Dropdown
                  trigger={["click"]}
                  placement="bottomRight"
                  menu={{
                    items: [
                      {
                        key: "edit",
                        label: "Редактировать",
                      },
                      {
                        key: "delete",
                        danger: true,
                        disabled: isDeleting && deletingId === loc.id,
                        label: isDeleting && deletingId === loc.id ? "Удаление..." : "Удалить",
                      },
                    ],
                    onClick: ({ key }) => {
                      if (key === "edit") {
                        navigate(routes.locationEdit(loc.id));
                        return;
                      }
                      if (key === "delete") {
                        void handleDelete(loc);
                      }
                    },
                  }}
                >
                  <Button
                    type="text"
                    aria-label="Действия"
                    icon={<MoreOutlined />}
                    onClick={e => {
                      e.stopPropagation();
                    }}
                  />
                </Dropdown>
              </Flex>

              {loc.description ? (
                <Typography.Paragraph style={{ marginBottom: 0 }}>
                  {loc.description}
                </Typography.Paragraph>
              ) : (
                <Typography.Text type="secondary">Без описания</Typography.Text>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
});

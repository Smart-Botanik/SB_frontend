import { observer } from "mobx-react-lite";
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { FileAddFilled, MoreOutlined } from "@ant-design/icons";
import { Button, Card, Dropdown, Flex, Tag, Typography, message } from "antd";

import type { ICultivationUnit } from "@/interfaces";

import { LOCATION_TYPE_LABELS } from "@/core/constants/locationDisplayLabels";
import { useCultivationUnits } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import { routes } from "@/core/routing/routes";

export const CultivationUnitsPage = observer(() => {
  const navigate = useNavigate();
  const store = useRootMstStore();
  const { cultivationUnits, isLoading } = useCultivationUnits();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (record: ICultivationUnit) => {
    try {
      setDeletingId(record.id);
      await store.deleteCultivationUnit(record.id);
      void store.fetchCultivationUnits();
      message.success("Окружение удалено");
    } catch {
      message.error("Не удалось удалить окружение");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }} wrap gap={12}>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Окружения
        </Typography.Title>
        <Button
          color="green"
          variant="solid"
          icon={<FileAddFilled />}
          onClick={() => navigate(routes.cultivationUnitCreate())}
        >
          Добавить окружение
        </Button>
      </Flex>

      {isLoading ? (
        <Typography.Text>Загрузка...</Typography.Text>
      ) : (
        <Flex vertical gap={18}>
          {cultivationUnits.map(unit => (
            <Card
              key={unit.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(routes.cultivationUnit(unit.id))}
            >
              <Flex justify="space-between" align="start" gap={12}>
                <Flex vertical gap={6} style={{ minWidth: 0, flex: 1 }}>
                  <Typography.Text strong>{unit.name}</Typography.Text>
                  <Flex gap={8} wrap>
                    {unit.type ? <Tag>{LOCATION_TYPE_LABELS[unit.type] ?? unit.type}</Tag> : null}
                    {unit.primaryLocationName ? (
                      <Tag color="blue">{unit.primaryLocationName}</Tag>
                    ) : null}
                  </Flex>
                </Flex>
                <Dropdown
                  trigger={["click"]}
                  menu={{
                    items: [
                      { key: "edit", label: "Редактировать" },
                      {
                        key: "delete",
                        danger: true,
                        disabled: deletingId === unit.id,
                        label: deletingId === unit.id ? "Удаление..." : "Удалить",
                      },
                    ],
                    onClick: ({ key, domEvent }) => {
                      domEvent.stopPropagation();
                      if (key === "edit") navigate(routes.cultivationUnitEdit(unit.id));
                      if (key === "delete") void handleDelete(unit);
                    },
                  }}
                >
                  <Button
                    type="text"
                    icon={<MoreOutlined />}
                    onClick={e => e.stopPropagation()}
                  />
                </Dropdown>
              </Flex>
            </Card>
          ))}
        </Flex>
      )}
    </div>
  );
});

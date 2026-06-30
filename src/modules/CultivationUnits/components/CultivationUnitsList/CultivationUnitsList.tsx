import { observer } from "mobx-react-lite";
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { MoreOutlined } from "@ant-design/icons";
import { Button, Card, Dropdown, Flex, Tag, Typography, message } from "antd";

import type { ICultivationUnit } from "@/interfaces";
import type { ELocationSubType, ELocationType } from "@/interfaces";

import { LOCATION_TYPE_LABELS } from "@/core/constants/locationDisplayLabels";
import { useCultivationUnits } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import {
  formatCultivationUnitSpecRowsCompact,
  getCultivationUnitSpecRows,
} from "@/core/utils/cultivationUnitSizeUtils";
import { useRootMstStore } from "@/core/store-mst/provider";

export interface CultivationUnitsListFilter {
  locationType?: ELocationType;
  environment?: ELocationSubType;
}

interface CultivationUnitsListProps {
  filter?: CultivationUnitsListFilter;
  emptyText?: string;
}

function matchesFilter(unit: ICultivationUnit, filter?: CultivationUnitsListFilter): boolean {
  if (!filter) return true;
  if (filter.locationType && unit.type !== filter.locationType) return false;
  if (filter.environment && unit.environment !== filter.environment) return false;
  return true;
}

export const CultivationUnitsList: React.FC<CultivationUnitsListProps> = observer(
  ({ filter, emptyText = "Нет окружений" }) => {
    const navigate = useNavigate();
    const store = useRootMstStore();
    const { cultivationUnits, isLoading, error } = useCultivationUnits();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const filteredUnits = cultivationUnits.filter(unit => matchesFilter(unit, filter));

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

    if (isLoading) {
      return <Typography.Text>Загрузка...</Typography.Text>;
    }

    if (error) {
      return <Typography.Text type="danger">Не удалось загрузить список: {error}</Typography.Text>;
    }

    if (!filteredUnits.length) {
      return <Typography.Text type="secondary">{emptyText}</Typography.Text>;
    }

    return (
      <Flex vertical gap={18}>
        {filteredUnits.map(unit => {
          const specSummary = formatCultivationUnitSpecRowsCompact(getCultivationUnitSpecRows(unit));

          return (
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
                {specSummary ? (
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {specSummary}
                  </Typography.Text>
                ) : null}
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
                <Button type="text" icon={<MoreOutlined />} onClick={e => e.stopPropagation()} />
              </Dropdown>
            </Flex>
          </Card>
          );
        })}
      </Flex>
    );
  },
);

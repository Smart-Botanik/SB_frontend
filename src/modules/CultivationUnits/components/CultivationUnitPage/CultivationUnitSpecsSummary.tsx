import React from "react";

import { Card, Descriptions, Typography } from "antd";

import type { ICultivationUnitDetail } from "@/interfaces";

import { getCultivationUnitSpecRows } from "@/core/utils/cultivationUnitSizeUtils";

interface CultivationUnitSpecsSummaryProps {
  unit: ICultivationUnitDetail;
}

export const CultivationUnitSpecsSummary: React.FC<CultivationUnitSpecsSummaryProps> = ({ unit }) => {
  const rows = getCultivationUnitSpecRows(unit);

  if (!rows.length) {
    return (
      <Card title="Характеристики" size="small">
        <Typography.Text type="secondary">
          Характеристики не указаны при создании
        </Typography.Text>
      </Card>
    );
  }

  return (
    <Card title="Характеристики" size="small">
      <Descriptions column={1} size="small">
        {rows.map(row => (
          <Descriptions.Item key={row.key} label={row.label}>
            {row.value}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </Card>
  );
};

import React, { useMemo } from "react";

import { Table } from "antd";

import type { IPlantEvent, IWateringComponent } from "@/interfaces";

interface DailyNutrientsTableProps {
  wateringEvents: IPlantEvent[];
}

interface NutrientRow {
  key: string;
  name: string;
  totalAmount: number;
  unit: string;
}

export const DailyNutrientsTable: React.FC<DailyNutrientsTableProps> = ({
  wateringEvents,
}) => {
  const dataSource = useMemo(() => {
    const byName = new Map<string, { total: number; unit: string }>();

    for (const ev of wateringEvents) {
      const payload = ev.payload as IWateringComponent;
      const nutrients = payload.nutrients ?? [];
      for (const item of nutrients) {
        const name = item.product?.name ?? "—";
        const value =
          typeof item.amount?.value === "string"
            ? parseFloat(item.amount.value)
            : item.amount?.value;
        const num = value != null && !Number.isNaN(value) ? Number(value) : 0;
        const unit = item.amount?.unit ?? "мл";

        const existing = byName.get(name);
        if (existing) {
          existing.total += num;
        } else {
          byName.set(name, { total: num, unit });
        }
      }
    }

    return Array.from(byName.entries()).map(([name, { total, unit }]) => ({
      key: name,
      name,
      totalAmount: total,
      unit,
    }));
  }, [wateringEvents]);

  if (dataSource.length === 0) {
    return null;
  }

  return (
    <Table<NutrientRow>
      size="small"
      pagination={false}
      dataSource={dataSource}
      columns={[
        {
          title: "Удобрение",
          dataIndex: "name",
          key: "name",
        },
        {
          title: "Общее количество",
          key: "total",
          render: (_, row) => `${row.totalAmount} ${row.unit}`,
        },
      ]}
    />
  );
};

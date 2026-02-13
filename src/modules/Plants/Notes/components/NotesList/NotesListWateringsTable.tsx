import React from "react";

import dayjs from "dayjs";

import { Flex, Table } from "antd";
import type { ColumnsType } from "antd/es/table";

import { PeriodTag } from "@/core/components/atoms";
import { DATE_FORMAT, periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";
import type { INote } from "@/interfaces";
import type { IWateringItem } from "@/interfaces/Notes/IWatering";

type TWateringRow = {
  id: string;
  noteId: string;
  dayOrder: number | undefined;
  dayDate: string | undefined;
  createdTime: string;
  period: string | undefined;
  solutionSummary: string;
  solutionNutrientsList: string[];
  drainageSummary: string;
  nutrientsSummary: string;
};

interface INotesListWateringsTableProps {
  notes: INote[];
}

function formatSolutionSummary(watering: IWateringItem): string {
  const parts: string[] = [];
  if (watering.solution?.ph?.value) parts.push(`pH ${watering.solution.ph.value}`);
  if (watering.solution?.tds?.value) parts.push(`PPM ${watering.solution.tds.value}`);
  if (watering.solution?.volume?.value)
    parts.push(`${watering.solution.volume.value} ${watering.solution.volume?.unit ?? ""}`);
  return parts.join(" · ") || "—";
}

function formatDrainageSummary(watering: IWateringItem): string {
  const parts: string[] = [];
  if (watering.drainage?.ph?.value) parts.push(`pH ${watering.drainage.ph.value}`);
  if (watering.drainage?.tds?.value) parts.push(`PPM ${watering.drainage.tds.value}`);
  if (watering.drainage?.volume?.value)
    parts.push(`${watering.drainage.volume.value} ${watering.drainage.volume?.unit ?? ""}`);
  return parts.join(" · ") || "—";
}

/** Список строк для раздела «Раствор»: "Название (удобрение) - Xml / 1l" */
function formatSolutionNutrientsList(watering: IWateringItem): string[] {
  if (!watering.nutrients?.length) return [];
  return watering.nutrients.map(n => {
    const name = n.product?.name ?? "—";
    const amount = n.amount?.value != null ? `${n.amount.value}ml / 1l` : "";
    return amount ? `${name} (удобрение) - ${amount}` : `${name} (удобрение)`;
  });
}

/** Строка для колонки «Удобрения»: названия с дозировкой "Name - Xml / 1l" */
function formatNutrientsSummary(watering: IWateringItem): string {
  if (!watering.nutrients?.length) return "—";
  return watering.nutrients
    .map(n => {
      const name = n.product?.name ?? n.id ?? "—";
      const amount =
        n.amount?.value != null ? ` - ${n.amount.value}ml / 1l` : "";
      return `${name}${amount}`;
    })
    .join(", ");
}

/**
 * Таблица по поливам: дата (note/dayDate), dayOrder, полив, удобрения, дренаж.
 * См. frontend/docs/notes-list-views.md
 */
export const NotesListWateringsTable: React.FC<INotesListWateringsTableProps> = ({ notes }) => {
  const rows: TWateringRow[] = [];
  notes?.forEach(note => {
    if (!note.watering?.length) {
      rows.push({
        id: `${note.id}-no-watering`,
        noteId: note.id,
        dayOrder: note.dayOrder,
        dayDate: note.dayDate,
        createdTime: "—",
        period: note.period,
        solutionSummary: "—",
        solutionNutrientsList: [],
        drainageSummary: "—",
        nutrientsSummary: "—",
      });
      return;
    }
    note.watering.forEach((w, i) => {
      rows.push({
        id: `${note.id}-${w.id}-${i}`,
        noteId: note.id,
        dayOrder: note.dayOrder,
        dayDate: note.dayDate,
        createdTime: w.createdTime ? dayjs(w.createdTime, "HH:mm:ss.SSS").format("HH:mm") : "—",
        period: note.period,
        solutionSummary: formatSolutionSummary(w),
        solutionNutrientsList: formatSolutionNutrientsList(w),
        drainageSummary: formatDrainageSummary(w),
        nutrientsSummary: formatNutrientsSummary(w),
      });
    });
  });

  const columns: ColumnsType<TWateringRow> = [
    {
      title: "Дата",
      key: "dayDate",
      width: 140,
      render: (_: unknown, row: TWateringRow) => (
        <Flex vertical gap={4}>
          <span>{row.dayDate ? dayjs(row.dayDate).format(DATE_FORMAT) : "—"}</span>
          {row.createdTime && row.createdTime !== "—" && (
            <span style={{ fontSize: 12, color: "var(--ant-color-text-secondary)" }}>
              {row.createdTime}
            </span>
          )}
          {row.period && (
            <PeriodTag color={row.period as EPeriod}>
              {periodTranslations[row.period as EPeriod] || row.period}
            </PeriodTag>
          )}
        </Flex>
      ),
    },
    {
      title: "День",
      dataIndex: "dayOrder",
      key: "dayOrder",
      width: 70,
    },
    {
      title: "Удобрения",
      dataIndex: "nutrientsSummary",
      key: "nutrientsSummary",
      ellipsis: true,
    },
    {
      title: "Раствор",
      key: "solutionSummary",
      render: (_: unknown, row: TWateringRow) => <div>{row.solutionSummary}</div>,
    },
    {
      title: "Дренаж",
      dataIndex: "drainageSummary",
      key: "drainageSummary",
      ellipsis: true,
    },
  ];

  return (
    <Table<TWateringRow>
      size="small"
      rowKey="id"
      columns={columns}
      dataSource={rows}
      pagination={false}
      locale={{ emptyText: "Нет записей о поливах" }}
    />
  );
};

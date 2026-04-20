import React from "react";

import { Flex, Table, Typography } from "antd";
import dayjs from "dayjs";

import type { INote } from "@/interfaces";
import type { ColumnsType } from "antd/es/table";

import { PeriodTag } from "@/core/components/atoms";
import { DATE_FORMAT, periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";


interface INotesListExtendedTableProps {
  notes: INote[];
}

/**
 * Расширенная таблица antd с сортировкой по dayDate, dayOrder, weekOrder.
 * См. frontend/docs/notes-list-views.md
 */
export const NotesListExtendedTable: React.FC<INotesListExtendedTableProps> = ({ notes }) => {
  const columns: ColumnsType<INote> = [
    {
      title: "Заголовок",
      dataIndex: "title",
      key: "title",
      render: (title: string) => title || "—",
    },
    {
      title: "День",
      dataIndex: "dayOrder",
      key: "dayOrder",
      sorter: (a, b) => (a.dayOrder ?? 0) - (b.dayOrder ?? 0),
      width: 80,
    },
    {
      title: "Неделя",
      dataIndex: "weekOrder",
      key: "weekOrder",
      sorter: (a, b) => (a.weekOrder ?? 0) - (b.weekOrder ?? 0),
      width: 80,
    },
    {
      title: "Дата",
      dataIndex: "dayDate",
      key: "dayDate",
      sorter: (a, b) => {
        const dA = a.dayDate ? dayjs(a.dayDate).valueOf() : 0;
        const dB = b.dayDate ? dayjs(b.dayDate).valueOf() : 0;
        return dA - dB;
      },
      render: (dayDate: string | undefined) =>
        dayDate ? dayjs(dayDate).format(DATE_FORMAT) : "—",
    },
    {
      title: "Период",
      dataIndex: "period",
      key: "period",
      render: (period: EPeriod) =>
        period ? (
          <PeriodTag color={period}>
            {periodTranslations[period] || period}
          </PeriodTag>
        ) : (
          "—"
        ),
    },
  ];

  return (
    <Table<INote>
      size="small"
      rowKey="id"
      columns={columns}
      dataSource={notes ?? []}
      pagination={false}
      locale={{ emptyText: "Нет записей" }}
    />
  );
};

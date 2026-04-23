import React, { useEffect, useState } from "react";

import { type Event } from "@growing/contracts";
import { skipToken } from "@reduxjs/toolkit/query";
import { Alert, Card, Input, Space, Table, Tag, Typography } from "antd";
import dayjs from "dayjs";

import { CreateNestPlantEventForm } from "./CreateNestPlantEventForm";
import { PlantNestEventTagsCell } from "./PlantNestEventTagsCell";

import type { ColumnsType } from "antd/es/table";

import {
  useGetNestEventsPageQuery,
  useGetRegistryProfileQuery,
} from "@/core/api";

type NestPlantEventsMvpPanelProps = {
  /** UUID растения в Nest (`Plant.id`). В URL дневника может быть устаревший идентификатор — подставьте Nest UUID вручную или синхронизируйте маршрут. */
  nestPlantId: string;
};

export const NestPlantEventsMvpPanel: React.FC<NestPlantEventsMvpPanelProps> = ({
  nestPlantId,
}) => {
  const [effectivePlantId, setEffectivePlantId] = useState(nestPlantId);

  useEffect(() => {
    setEffectivePlantId(nestPlantId);
  }, [nestPlantId]);

  const trimmedId = effectivePlantId.trim();

  const { data, isFetching, isError, error } = useGetNestEventsPageQuery(
    trimmedId
      ? {
          targetType: "Plant",
          targetId: trimmedId,
          limit: 50,
          offset: 0,
        }
      : skipToken
  );
  const { data: wateringProfile } = useGetRegistryProfileQuery({
    key: "watering.event.v1",
  });

  const columns: ColumnsType<Event> = [
    {
      title: "Время",
      dataIndex: "timestamp",
      key: "timestamp",
      width: 180,
      render: (ts: string) => dayjs(ts).format("YYYY-MM-DD HH:mm"),
    },
    {
      title: "actionPath",
      dataIndex: "actionPath",
      key: "actionPath",
      ellipsis: true,
    },
    {
      title: "Теги (auto, клиент)",
      key: "tags",
      width: 220,
      render: (_: unknown, record) => <PlantNestEventTagsCell event={record} />,
    },
    {
      title: "payload",
      dataIndex: "payload",
      key: "payload",
      ellipsis: true,
      render: (p: unknown) => (
        <Typography.Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 0 }}>
          {typeof p === "object" ? JSON.stringify(p) : String(p)}
        </Typography.Paragraph>
      ),
    },
  ];

  return (
    <Card
      title="События Nest (MVP)"
      style={{ marginBottom: 16 }}
      styles={{ body: { paddingTop: 12 } }}
    >
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        message="Нужен Nest Plant.id"
        description="Если список пуст или запрос падает, подставьте UUID из Nest в поле ниже (в URL дневника может быть устаревший идентификатор растения)."
      />

      <Space direction="vertical" size="small" style={{ width: "100%", marginBottom: 16 }}>
        <Typography.Text type="secondary">Plant.id (Nest)</Typography.Text>
        <Input
          value={effectivePlantId}
          onChange={e => setEffectivePlantId(e.target.value)}
          placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
        />
      </Space>

      <Typography.Title level={5}>Новое событие</Typography.Title>
      <Space wrap style={{ marginBottom: 12 }}>
        <Typography.Text type="secondary">Registry profile:</Typography.Text>
        <Tag color={wateringProfile ? "green" : "default"}>
          watering.event.v1 {wateringProfile ? `(${wateringProfile.fields.length} fields)` : "not loaded"}
        </Tag>
      </Space>
      <CreateNestPlantEventForm nestPlantId={trimmedId} />

      <Typography.Title level={5} style={{ marginTop: 24 }}>
        Лента
      </Typography.Title>
      <Table<Event>
        size="small"
        rowKey="id"
        loading={isFetching}
        dataSource={data?.items ?? []}
        columns={columns}
        pagination={false}
        locale={{
          emptyText: isError
            ? `Ошибка загрузки: ${error && "data" in error ? String(error.data) : "сеть"}`
            : "Нет событий",
        }}
      />
    </Card>
  );
};

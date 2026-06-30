import React from "react";

import { CalendarOutlined } from "@ant-design/icons";
import { Empty, Flex, List, Skeleton, Typography } from "antd";
import type { Event } from "@growing/contracts";

function formatEventDate(timestamp: string): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) {
    return timestamp;
  }
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function readEventNote(event: Event): string {
  const payload = event.payload;
  if (!payload || typeof payload !== "object") {
    return event.actionPath;
  }
  const note = (payload as Record<string, unknown>).note;
  if (typeof note === "string" && note.trim()) {
    return note.trim();
  }
  const description = (payload as Record<string, unknown>).description;
  if (typeof description === "string" && description.trim()) {
    return description.trim();
  }
  return event.actionPath;
}

interface CultivationUnitEventsListProps {
  events: Event[];
  isLoading: boolean;
}

export const CultivationUnitEventsList: React.FC<CultivationUnitEventsListProps> = ({
  events,
  isLoading,
}) => {
  if (isLoading) {
    return <Skeleton active paragraph={{ rows: 5 }} />;
  }

  if (!events.length) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="Событий пока нет — добавьте первую заметку"
      />
    );
  }

  return (
    <List
      dataSource={events}
      renderItem={event => (
        <List.Item key={event.id}>
          <Flex vertical gap={4} style={{ width: "100%" }}>
            <Flex align="center" gap={8}>
              <CalendarOutlined style={{ color: "#8c8c8c" }} />
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {formatEventDate(event.timestamp)}
              </Typography.Text>
            </Flex>
            <Typography.Text>{readEventNote(event)}</Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {event.actionPath}
            </Typography.Text>
          </Flex>
        </List.Item>
      )}
    />
  );
};

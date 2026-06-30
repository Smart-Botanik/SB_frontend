import React, { useMemo, useState } from "react";

import { Badge, Calendar, Flex, Skeleton, Typography } from "antd";
import dayjs from "dayjs";
import type { Event } from "@growing/contracts";

import { useCultivationUnitEventsCalendar } from "@/core/hooks";

interface CultivationUnitEventsCalendarProps {
  cultivationUnitId: string;
}

function eventsByDay(events: Event[]): Map<string, Event[]> {
  const map = new Map<string, Event[]>();
  for (const event of events) {
    const key = event.timestamp.slice(0, 10);
    const bucket = map.get(key) ?? [];
    bucket.push(event);
    map.set(key, bucket);
  }
  return map;
}

export const CultivationUnitEventsCalendar: React.FC<CultivationUnitEventsCalendarProps> = ({
  cultivationUnitId,
}) => {
  const [month, setMonth] = useState(() => new Date());
  const { events, isLoading } = useCultivationUnitEventsCalendar(cultivationUnitId, month);
  const dayMap = useMemo(() => eventsByDay(events), [events]);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const selectedEvents = selectedDay ? (dayMap.get(selectedDay) ?? []) : [];

  if (isLoading) {
    return <Skeleton active paragraph={{ rows: 8 }} />;
  }

  return (
    <Flex vertical gap={12}>
      <Calendar
        fullscreen={false}
        value={dayjs(month)}
        onPanelChange={value => setMonth(value.toDate())}
        onSelect={value => setSelectedDay(value.format("YYYY-MM-DD"))}
        cellRender={(current, info) => {
          if (info.type !== "date") {
            return info.originNode;
          }
          const key = current.format("YYYY-MM-DD");
          const count = dayMap.get(key)?.length ?? 0;
          if (!count) {
            return info.originNode;
          }
          return (
            <Flex vertical align="center" gap={2}>
              {info.originNode}
              <Badge count={count} size="small" color="#52c41a" />
            </Flex>
          );
        }}
      />

      {selectedDay ? (
        <Flex vertical gap={6}>
          <Typography.Text strong>
            {dayjs(selectedDay).format("D MMMM YYYY")}
          </Typography.Text>
          {selectedEvents.length ? (
            selectedEvents.map(event => (
              <Typography.Text key={event.id} type="secondary">
                {event.timestamp.slice(11, 16)} —{" "}
                {typeof (event.payload as { note?: string })?.note === "string"
                  ? (event.payload as { note: string }).note
                  : event.actionPath}
              </Typography.Text>
            ))
          ) : (
            <Typography.Text type="secondary">Нет событий в этот день</Typography.Text>
          )}
        </Flex>
      ) : (
        <Typography.Text type="secondary">Выберите день в календаре</Typography.Text>
      )}
    </Flex>
  );
};

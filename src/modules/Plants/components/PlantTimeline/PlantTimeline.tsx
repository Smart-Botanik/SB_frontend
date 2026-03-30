import React, { useCallback, useEffect, useState } from "react";

import { Button, Tag, Timeline, Typography } from "antd";
import dayjs from "dayjs";

import { E_TRAINING_LABELS } from "./constants";
import styles from "./PlantTimeline.module.scss";

import type {
  IPlantEvent,
  IWateringComponent,
  INoteComponent,
  ITrainingComponent,
} from "@/interfaces";

import {
  useReadPlantEventsTimelineQuery,
  useLazyReadPlantEventsTimelineQuery,
} from "@/core/api";
import { ETrainingType } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";


const PAGE_SIZE = 20;

interface PlantTimelineProps {
  diaryId: string;
  plantId: string;
}

const TRAINING_TAG_COLORS: Record<string, string> = {
  [ETrainingType.LST]: "blue",
  [ETrainingType.HST]: "cyan",
  [ETrainingType.SOG]: "green",
  [ETrainingType.SCROG]: "lime",
  [ETrainingType.TOPPING]: "orange",
  [ETrainingType.FIMMING]: "gold",
  [ETrainingType.MAINLAINING]: "purple",
  [ETrainingType.DEFOLIATION]: "volcano",
  [ETrainingType.PERIOD1212]: "magenta",
};

const WateringRenderer: React.FC<{ payload: IWateringComponent }> = ({
  payload,
}) => {
  const solution = payload.solution;
  const volume = solution?.volume;
  const ph = solution?.ph;

  return (
    <div className={styles.wateringContent}>
      {volume?.value != null && (
        <Typography.Text>
          Объём: {volume.value} {volume.unit ?? "л"}
        </Typography.Text>
      )}
      {ph?.value != null && (
        <Typography.Text>
          {volume?.value != null && " · "}pH: {ph.value}
        </Typography.Text>
      )}
      {!volume?.value && !ph?.value && (
        <Typography.Text type="secondary">Полив</Typography.Text>
      )}
    </div>
  );
};

const NoteRenderer: React.FC<{ payload: INoteComponent }> = ({ payload }) => {
  const photos = payload.photos?.filter(p => p?.url) ?? [];

  return (
    <div className={styles.noteContent}>
      {payload.title && (
        <Typography.Title level={5} className={styles.noteTitle}>
          {payload.title}
        </Typography.Title>
      )}
      {payload.description && (
        <Typography.Paragraph
          type="secondary"
          ellipsis={{ rows: 2 }}
          className={styles.noteDescription}
        >
          {payload.description}
        </Typography.Paragraph>
      )}
      {photos.length > 0 && (
        <div className={styles.photosGrid}>
          {photos.map(p => (
            <a
              key={p.documentId ?? p.uid}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.photoItem}
            >
              <img src={p.url} alt={p.name ?? ""} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

const TrainingRenderer: React.FC<{ payload: ITrainingComponent }> = ({
  payload,
}) => {
  const technique = payload.technique ?? ETrainingType.LST;
  const label = E_TRAINING_LABELS[technique];
  const color = TRAINING_TAG_COLORS[technique] ?? "default";

  return (
    <div className={styles.trainingContent}>
      <Tag color={color}>{label}</Tag>
      {payload.description && (
        <Typography.Text type="secondary" className={styles.trainingDesc}>
          {payload.description}
        </Typography.Text>
      )}
    </div>
  );
};

const EnvironmentRenderer: React.FC<{ event: IPlantEvent }> = ({ event }) => {
  const payload = event.payload as { humidity?: number; lightSchedule?: number };
  const parts: string[] = [];
  if (payload.humidity != null) parts.push(`Влажность: ${payload.humidity}%`);
  if (payload.lightSchedule != null)
    parts.push(`Свет: ${payload.lightSchedule}ч`);

  return (
    <Typography.Text type="secondary">
      {parts.length > 0 ? parts.join(" · ") : "Среда"}
    </Typography.Text>
  );
};

const EventContent: React.FC<{ event: IPlantEvent }> = ({ event }) => {
  switch (event.type) {
    case "watering":
      return (
        <WateringRenderer payload={event.payload as IWateringComponent} />
      );
    case "note":
      return <NoteRenderer payload={event.payload as INoteComponent} />;
    case "training":
      return (
        <TrainingRenderer payload={event.payload as ITrainingComponent} />
      );
    case "environment":
      return <EnvironmentRenderer event={event} />;
    default:
      return (
        <Typography.Text type="secondary">
          {event.type}
        </Typography.Text>
      );
  }
};

export const PlantTimeline: React.FC<PlantTimelineProps> = ({
  diaryId,
  plantId,
}) => {
  const [events, setEvents] = useState<IPlantEvent[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const { goToPlantDay } = useAppRouter();

  const { data: initialData, isLoading: isLoadingInitial } =
    useReadPlantEventsTimelineQuery({
      plantId,
      start: 0,
      limit: PAGE_SIZE,
    });

  const [fetchMore, { isLoading: isLoadingMore }] =
    useLazyReadPlantEventsTimelineQuery();

  useEffect(() => {
    if (initialData) {
      setEvents(initialData.events);
      setHasMore(initialData.hasMore);
    }
  }, [initialData]);

  const handleLoadMore = useCallback(async () => {
    const result = await fetchMore({
      plantId,
      start: events.length,
      limit: PAGE_SIZE,
    }).unwrap();
    setEvents(prev => [...prev, ...result.events]);
    setHasMore(result.hasMore);
  }, [fetchMore, plantId, events.length]);

  if (isLoadingInitial && events.length === 0) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  if (events.length === 0) {
    return (
      <div className={styles.empty}>
        <Typography.Text type="secondary">Событий пока нет</Typography.Text>
      </div>
    );
  }

  return (
    <div className={styles.timelineWrapper}>
      <Timeline
        items={events.map(ev => {
          const dateStr = dayjs(ev.eventDate).format("YYYY-MM-DD");
          return {
            key: ev.documentId,
            children: (
              <div className={styles.timelineItem}>
                <Typography.Text
                  type="secondary"
                  className={styles.eventDate}
                  style={{ cursor: "pointer", textDecoration: "underline" }}
                  onClick={() => goToPlantDay(diaryId, plantId, dateStr)}
                >
                  {dayjs(ev.eventDate).format("DD.MM.YYYY HH:mm")}
                </Typography.Text>
                <div className={styles.eventBody}>
                  <EventContent event={ev} />
                </div>
              </div>
            ),
          };
        })}
      />
      {hasMore && (
        <div className={styles.loadMore}>
          <Button
            loading={isLoadingMore}
            onClick={handleLoadMore}
          >
            Загрузить еще
          </Button>
        </div>
      )}
    </div>
  );
};

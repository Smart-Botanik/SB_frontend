import React, { useCallback } from "react";

import { observer } from "mobx-react-lite";
import type { Event } from "@growing/contracts";
import { Button, Timeline, Typography } from "antd";
import dayjs from "dayjs";

import styles from "./PlantTimeline.module.scss";

import { useAppRouter, usePlantEventsTimeline } from "@/core/hooks";
import { PlantRuntimeEventContent } from "@/modules/Plants/components/PlantRuntimeEvent";

const PAGE_SIZE = 20;

interface PlantTimelineProps {
  diaryId: string;
  plantId: string;
}

export const PlantTimeline = observer(function PlantTimeline({
  diaryId,
  plantId,
}: PlantTimelineProps) {
  const { goToPlantDay } = useAppRouter();
  const { events, hasMore, isLoading, isLoadingMore, loadMore } = usePlantEventsTimeline(
    plantId,
    PAGE_SIZE,
  );

  const handleLoadMore = useCallback(async () => {
    await loadMore();
  }, [loadMore]);

  if (isLoading && events.length === 0) {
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
        items={events.map((ev: Event) => {
          const dateStr = dayjs(ev.timestamp).format("YYYY-MM-DD");
          return {
            key: ev.id,
            children: (
              <div className={styles.timelineItem}>
                <Typography.Text
                  type="secondary"
                  className={styles.eventDate}
                  style={{ cursor: "pointer", textDecoration: "underline" }}
                  onClick={() => goToPlantDay(diaryId, plantId, dateStr)}
                >
                  {dayjs(ev.timestamp).format("DD.MM.YYYY HH:mm")}
                </Typography.Text>
                <div className={styles.eventBody}>
                  <PlantRuntimeEventContent event={ev} />
                </div>
              </div>
            ),
          };
        })}
      />
      {hasMore && (
        <div className={styles.loadMore}>
          <Button loading={isLoadingMore} onClick={handleLoadMore}>
            Загрузить еще
          </Button>
        </div>
      )}
    </div>
  );
});

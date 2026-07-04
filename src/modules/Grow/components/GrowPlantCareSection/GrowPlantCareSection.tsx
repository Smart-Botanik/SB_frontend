import { useState } from "react";

import { observer } from "mobx-react-lite";

import { Button } from "antd";

import {
  UxEventTimeline,
  UxMaterialSymbol,
  UxSegmentedControl,
  techOrganicColors,
  techOrganicSpacing,
  techOrganicTypography,
} from "@growing/ui";

import type { EPeriod } from "@/core/enums";
import { usePlantEventsTimeline } from "@/core/hooks";
import { GrowPlantCalendarSection } from "@/modules/Grow/components/GrowPlantCalendarSection";
import { mapGrowEventsToTimelineItems } from "@/modules/Grow/utils/growPresentationUtils";

export type GrowPlantCareTab = "history" | "calendar";

export type GrowPlantCareSectionProps = {
  plantId: string;
  startedAt?: string;
  period?: EPeriod;
};

const CARE_TABS: { value: GrowPlantCareTab; label: string }[] = [
  { value: "history", label: "История" },
  { value: "calendar", label: "Календарь" },
];

export const GrowPlantCareSection = observer(function GrowPlantCareSection({
  plantId,
  startedAt,
  period,
}: GrowPlantCareSectionProps) {
  const [activeTab, setActiveTab] = useState<GrowPlantCareTab>("history");
  const timeline = usePlantEventsTimeline(plantId, 20);

  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        gap: techOrganicSpacing.md,
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.md }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: techOrganicSpacing.sm }}>
          <h2
            style={{
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: techOrganicSpacing.sm,
              ...techOrganicTypography.headlineSm,
              fontFamily: techOrganicTypography.fontSans,
              color: techOrganicColors.onSurface,
            }}
          >
            <UxMaterialSymbol name="event_note" size={24} style={{ color: techOrganicColors.primary }} />
            Уход за растением
          </h2>
          {activeTab === "history" && timeline.hasMore ? (
            <button
              type="button"
              onClick={() => void timeline.loadMore()}
              disabled={timeline.isLoadingMore}
              style={{
                border: "none",
                background: "transparent",
                padding: 0,
                cursor: timeline.isLoadingMore ? "wait" : "pointer",
                color: techOrganicColors.primary,
                ...techOrganicTypography.labelSm,
                fontFamily: techOrganicTypography.fontMono,
                fontWeight: 700,
                textTransform: "uppercase",
                opacity: timeline.isLoadingMore ? 0.6 : 1,
              }}
            >
              {timeline.isLoadingMore ? "Загрузка…" : "Все события"}
            </button>
          ) : null}
        </div>

        <UxSegmentedControl options={CARE_TABS} value={activeTab} onChange={setActiveTab} />
      </div>

      {activeTab === "history" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.sm }}>
          <UxEventTimeline items={mapGrowEventsToTimelineItems(timeline.events)} maxHeight={480} />
          {timeline.hasMore ? (
            <Button
              type="link"
              loading={timeline.isLoadingMore}
              onClick={() => void timeline.loadMore()}
              style={{ alignSelf: "flex-start", padding: 0 }}
            >
              Показать ранние события
            </Button>
          ) : null}
        </div>
      ) : (
        <GrowPlantCalendarSection plantId={plantId} startedAt={startedAt} period={period} />
      )}
    </section>
  );
});

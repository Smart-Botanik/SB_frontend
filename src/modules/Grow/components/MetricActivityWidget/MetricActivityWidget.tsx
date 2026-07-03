import { observer } from "mobx-react-lite";
import { useMemo } from "react";

import { Spin } from "antd";
import type { MstMetricPlantProjection } from "@growing/mst-models";
import { UxEventTimeline, techOrganicColors, techOrganicSpacing } from "@growing/ui";

import { useMetricActivityFeed } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  buildPlantNameById,
  mapMetricActivityToTimelineItems,
} from "@/modules/Grow/utils/growPresentationUtils";

type MetricActivityWidgetProps = {
  metricId: string;
  plantIds: string[];
  projection: MstMetricPlantProjection | null | undefined;
};

export const MetricActivityWidget = observer(function MetricActivityWidget({
  metricId,
  plantIds,
  projection,
}: MetricActivityWidgetProps) {
  const store = useRootMstStore();
  const activity = useMetricActivityFeed(metricId, plantIds, projection);
  const plantNameById = useMemo(
    () => buildPlantNameById(plantIds, projection, store.plants),
    [plantIds, projection, store.plants],
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.sm }}>
      <UxEventTimeline
        title="Активность"
        maxHeight={320}
        items={mapMetricActivityToTimelineItems(activity.events, plantNameById)}
      />
      {activity.isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.md }}>
          <Spin size="small" />
        </div>
      ) : null}
      {!activity.isLoading && activity.events.length === 0 ? (
        <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0, fontSize: 14 }}>
          Пока нет событий по растениям метрики.
        </p>
      ) : null}
    </div>
  );
});

import { useEffect, useState } from "react";

import type { Event } from "@growing/contracts";
import {
  METRIC_ACTIVITY_QUERY,
  type MstMetricActivityQuery,
  type MstMetricPlantProjection,
  type MstNestEventFields,
} from "@growing/mst-models";

import { useRootMstStore } from "@/core/store-mst/provider";

const FEED_LIMIT = 40;

function mapNestEventFieldsToEvent(row: MstNestEventFields): Event {
  return {
    __typename: "Event",
    id: row.id,
    actionPath: row.actionPath,
    targetType: row.targetType,
    targetId: row.targetId,
    payload: row.payload as Event["payload"],
    registryVersion: row.registryVersion ?? null,
    registrySnapshot: row.registrySnapshot as Event["registrySnapshot"],
    payloadSchemaVersion: row.payloadSchemaVersion ?? null,
    handlerVersion: row.handlerVersion ?? null,
    timestamp: String(row.timestamp),
    isSystem: row.isSystem,
  };
}

/** Aggregated plant events for a metric via server-side metricActivity API. Wrap in `observer()`. */
export function useMetricActivityFeed(
  metricId: string | undefined,
  _plantIds: string[],
  _projection: MstMetricPlantProjection | null | undefined,
) {
  const store = useRootMstStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [feedKey, setFeedKey] = useState(0);

  useEffect(() => {
    if (!metricId) {
      setEvents([]);
      return;
    }

    let cancelled = false;

    void (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = (await store.query(METRIC_ACTIVITY_QUERY, {
          metricId,
          limit: FEED_LIMIT,
          offset: 0,
        })) as MstMetricActivityQuery;

        if (cancelled) {
          return;
        }

        const items = result?.metricActivity?.items ?? [];
        for (const row of items) {
          store.events.set(row.id, row as never);
        }
        setEvents(items.map(mapNestEventFieldsToEvent));
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
          setEvents([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [metricId, feedKey, store]);

  const refetch = () => setFeedKey(key => key + 1);

  return {
    events,
    plantIds: [...new Set(events.map(event => event.targetId))],
    isLoading,
    error,
    refetch,
  };
}

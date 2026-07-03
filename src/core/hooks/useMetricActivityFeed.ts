import { useEffect, useMemo, useState } from "react";

import type { Event } from "@growing/contracts";
import {
  NEST_EVENTS_PAGE_QUERY,
  type MstMetricPlantProjection,
  type MstNestEventFields,
  type MstNestEventsPageQuery,
} from "@growing/mst-models";

import { useRootMstStore } from "@/core/store-mst/provider";
import { collectMetricPlantIds } from "@/modules/Grow/utils/growPresentationUtils";

const FEED_LIMIT = 40;
const MIN_PER_PLANT = 5;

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

function sortEventsDesc(events: Event[]): Event[] {
  return [...events].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );
}

/** Aggregated plant events for a metric (client-side merge). Wrap in `observer()`. */
export function useMetricActivityFeed(
  metricId: string | undefined,
  plantIds: string[],
  projection: MstMetricPlantProjection | null | undefined,
) {
  const store = useRootMstStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [feedKey, setFeedKey] = useState(0);

  const scopedPlantIds = useMemo(
    () => collectMetricPlantIds(plantIds, projection),
    [plantIds, projection],
  );

  const plantIdsKey = scopedPlantIds.join(",");

  useEffect(() => {
    if (!metricId || scopedPlantIds.length === 0) {
      setEvents([]);
      return;
    }

    let cancelled = false;
    const limitPerPlant = Math.max(MIN_PER_PLANT, Math.ceil(FEED_LIMIT / scopedPlantIds.length));

    void (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const byId = new Map<string, Event>();
        await Promise.all(
          scopedPlantIds.map(async plantId => {
            const result = (await store.query(NEST_EVENTS_PAGE_QUERY, {
              limit: limitPerPlant,
              offset: 0,
              targetType: "Plant",
              targetId: plantId,
            })) as MstNestEventsPageQuery;
            for (const row of result?.events?.items ?? []) {
              store.events.set(row.id, row as never);
              byId.set(row.id, mapNestEventFieldsToEvent(row));
            }
          }),
        );
        if (!cancelled) {
          setEvents(sortEventsDesc([...byId.values()]).slice(0, FEED_LIMIT));
        }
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
  }, [metricId, plantIdsKey, feedKey, scopedPlantIds, store]);

  const refetch = () => setFeedKey(key => key + 1);

  return {
    events,
    plantIds: scopedPlantIds,
    isLoading,
    error,
    refetch,
  };
}

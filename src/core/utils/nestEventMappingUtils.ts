import type { Event } from "@growing/contracts";

import type { EPlantEventType, IPlantEvent } from "@/interfaces";

import {
  readLegacyEventTypeFromNestPayload,
  readLegacyPayloadFromNestPayload,
} from "@/core/utils/plantEventNestPayloadBuilder";

/** Heuristic map actionPath → legacy calendar/timeline type until FE-PLANT-2 forms. */
export function inferPlantEventTypeFromActionPath(actionPath: string): EPlantEventType {
  const path = actionPath.toLowerCase();

  if (path.includes("water")) {
    return "watering";
  }
  if (path.includes("environment") || path.includes("climate") || path.includes("humidity")) {
    return "environment";
  }
  if (
    path.includes("train") ||
    path.includes("topping") ||
    path.includes("lst") ||
    path.includes("hst") ||
    path.includes("scrog")
  ) {
    return "training";
  }
  if (path.includes("measure") || path.includes("height")) {
    return "measurement";
  }
  if (path.includes("health") || path.includes("pest") || path.includes("disease")) {
    return "health";
  }
  if (path.includes("phase")) {
    return "phase_change";
  }
  if (path.includes("note") || path.includes("journal")) {
    return "note";
  }

  return "note";
}

export function mapNestEventToPlantEvent(event: Event): IPlantEvent {
  const payload = event.payload;
  const legacyType = readLegacyEventTypeFromNestPayload(payload);
  const legacyPayload = readLegacyPayloadFromNestPayload(payload);

  return {
    documentId: event.id,
    eventDate: event.timestamp,
    type: legacyType ?? inferPlantEventTypeFromActionPath(event.actionPath),
    payload: (legacyPayload ?? payload ?? {}) as IPlantEvent["payload"],
  };
}

export function mapNestEventsToPlantEvents(events: Event[]): IPlantEvent[] {
  return events.map(mapNestEventToPlantEvent);
}

export function plantEventsMonthKey(month: Date): string {
  const year = month.getFullYear();
  const monthIndex = month.getMonth() + 1;
  return `${year}-${String(monthIndex).padStart(2, "0")}`;
}

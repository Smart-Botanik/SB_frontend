import type {
  IHealthComponent,
  IMeasurementComponent,
  IPlantEvent,
  IWateringComponent,
} from "@/interfaces";
import type { IDailyReport, IDailyReportNote } from "@/interfaces";

const VOLUME_G_TO_L = 3.78541;

function volumeToLiters(value: number | undefined, unit?: string): number {
  if (value == null || Number.isNaN(value)) {
    return 0;
  }
  if (unit === "G") {
    return value * VOLUME_G_TO_L;
  }
  return value;
}

/** Aggregate legacy-shaped plant events into a daily report (Nest events mapped via nestEventMappingUtils). */
export function buildDailyReport(events: IPlantEvent[]): IDailyReport {
  const wateringEvents = events.filter(e => e.type === "watering");
  const healthEvents = events.filter(
    (e): e is IPlantEvent & { type: "health"; payload: IHealthComponent } =>
      e.type === "health" && e.payload != null && "isResolved" in e.payload,
  );

  let totalVolumeIn = 0;
  let totalVolumeOut = 0;
  for (const ev of wateringEvents) {
    const p = ev.payload as IWateringComponent;
    const sol = p.solution?.volume;
    const drain = p.drainage?.volume;
    if (sol?.value != null) {
      totalVolumeIn += volumeToLiters(Number(sol.value), sol.unit);
    }
    if (drain?.value != null) {
      totalVolumeOut += volumeToLiters(Number(drain.value), drain.unit);
    }
  }

  const dayPhotos: IDailyReport["dayPhotos"] = [];
  for (const ev of events) {
    const p = ev.payload as {
      photos?: { documentId?: string; uid?: string; url?: string; name?: string }[];
    };
    if (p?.photos?.length) {
      for (const photo of p.photos) {
        dayPhotos.push({
          uid: photo.documentId ?? photo.uid ?? "",
          name: photo.name ?? "",
          url: photo.url,
          documentId: photo.documentId,
        });
      }
    }
  }

  const measurements = events.filter(e => e.type === "measurement");
  const lastMeasurement = measurements.length
    ? measurements.reduce((a, b) => (a.eventDate >= b.eventDate ? a : b))
    : null;
  const lastMeasurementHeight =
    lastMeasurement && (lastMeasurement.payload as IMeasurementComponent)?.height != null
      ? Number((lastMeasurement.payload as IMeasurementComponent).height)
      : null;

  const hasUnresolvedHealth = healthEvents.some(h => h.payload.isResolved === false);
  const dayStatus = hasUnresolvedHealth ? "Warning" : "Ok";

  const notes: IDailyReportNote[] = [];
  for (const ev of events) {
    const p = ev.payload as { description?: string; symptoms?: string };
    if (p?.description) {
      notes.push({ eventDate: ev.eventDate, text: p.description, source: "description" });
    }
    if (
      p &&
      "symptoms" in p &&
      typeof (p as { symptoms?: string }).symptoms === "string" &&
      (p as { symptoms: string }).symptoms
    ) {
      notes.push({
        eventDate: ev.eventDate,
        text: (p as { symptoms: string }).symptoms,
        source: "symptoms",
      });
    }
  }
  notes.sort((a, b) => a.eventDate.localeCompare(b.eventDate));

  return {
    totalVolumeIn,
    totalVolumeOut,
    dayPhotos,
    lastMeasurementHeight,
    dayStatus,
    notes,
    events,
    wateringEvents,
    healthEvents,
  };
}

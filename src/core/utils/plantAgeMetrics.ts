import dayjs from "dayjs";

import type {
  IPlantEvent,
  IPhaseDetailsComponent,
  EPlantPhase,
} from "@/interfaces";

function isPhaseChangeEvent(
  ev: IPlantEvent
): ev is IPlantEvent & { type: "phase_change"; payload: IPhaseDetailsComponent } {
  return ev.type === "phase_change" && ev.payload != null && "phase" in ev.payload;
}


export interface IPlantAgeMetrics {
  currentPhase: EPlantPhase | null;
  daysInCurrentPhase: number;
  totalAge: number;
  phaseHistory: Array<{
    phase: EPlantPhase;
    startDate: string;
    endDate: string | null;
    days: number;
  }>;
}

/**
 * Рассчитывает метрики возраста растения на основе событий смены фазы.
 * @param events — все события растения (будут отфильтрованы phase_change)
 * @returns currentPhase, daysInCurrentPhase, totalAge, phaseHistory
 */
export function getPlantAgeMetrics(events: IPlantEvent[]): IPlantAgeMetrics {
  const phaseEvents = events
    .filter(isPhaseChangeEvent)
    .map((ev) => ({
      eventDate: ev.eventDate,
      phase: (ev.payload as IPhaseDetailsComponent).phase,
    }))
    .sort(
      (a, b) =>
        dayjs(a.eventDate).valueOf() - dayjs(b.eventDate).valueOf()
    );

  if (phaseEvents.length === 0) {
    return {
      currentPhase: null,
      daysInCurrentPhase: 0,
      totalAge: 0,
      phaseHistory: [],
    };
  }

  const today = dayjs().startOf("day");
  const lastEvent = phaseEvents[phaseEvents.length - 1];
  const firstEvent = phaseEvents[0];

  const daysInCurrentPhase = Math.max(
    0,
    today.diff(dayjs(lastEvent.eventDate).startOf("day"), "day")
  );

  const totalAge = Math.max(
    0,
    today.diff(dayjs(firstEvent.eventDate).startOf("day"), "day")
  );

  const phaseHistory = phaseEvents.map((ev, idx) => {
    const startDate = ev.eventDate;
    const nextEvent = phaseEvents[idx + 1];
    const endDate = nextEvent ? nextEvent.eventDate : null;
    const end = endDate ? dayjs(endDate).startOf("day") : today;
    const days = Math.max(
      0,
      end.diff(dayjs(startDate).startOf("day"), "day")
    );
    return {
      phase: ev.phase as EPlantPhase,
      startDate,
      endDate,
      days,
    };
  });

  return {
    currentPhase: lastEvent.phase as EPlantPhase,
    daysInCurrentPhase,
    totalAge,
    phaseHistory,
  };
}

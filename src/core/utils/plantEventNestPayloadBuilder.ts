import { PLANT_GROWTH_ACTION_PATH_STRINGS } from "@growing/contracts";

import type {
  EPlantEventType,
  EPlantPhase,
  IEnvironmentComponent,
  IHealthComponent,
  IMeasurementComponent,
  INoteComponent,
  IPhaseDetailsComponent,
  IPlantEvent,
  ITrainingComponent,
  IWateringComponent,
} from "@/interfaces";

import { ETemperatureUnit } from "@/core/enums";

/** Default Nest actionPath per legacy PlantEvent type (full registry seed). */
export const DEFAULT_ACTION_PATH_BY_EVENT_TYPE: Record<EPlantEventType, string> = {
  watering: PLANT_GROWTH_ACTION_PATH_STRINGS.watering,
  phase_change: PLANT_GROWTH_ACTION_PATH_STRINGS.period_change,
  environment: "plant.environment.climate_observation",
  measurement: "plant.environment.size_observation",
  health: "plant.health.treatment",
  /** No dedicated path in GROWING catalog — store as climate note until FE-PLANT-2. */
  note: "plant.environment.climate_observation",
  training: "plant.environment.climate_observation",
};

export function resolveActionPathForEventType(type: EPlantEventType): string {
  return DEFAULT_ACTION_PATH_BY_EVENT_TYPE[type];
}

type LegacyMeta = {
  type: EPlantEventType;
  tagIds?: string[];
};

const PHASE_TO_NEST: Partial<Record<EPlantPhase, string>> = {
  germination: "germination",
  vegetation: "vegetation",
  flowering: "bloom",
  flushing: "flushing",
  drying: "drying",
  dormancy: "dormancy",
};

function mapSolutionToNestBranch(
  branch: "solution" | "drainage",
  solution?: IWateringComponent["solution"],
): Record<string, unknown> {
  if (!solution) {
    return {};
  }

  const branchObj: Record<string, unknown> = {};

  if (solution.ph?.value != null) {
    branchObj.ph = { value: Number(solution.ph.value) };
  }
  if (solution.tds?.value != null) {
    branchObj.tds = {
      value: Number(solution.tds.value),
      ...(solution.tds.unit ? { unit: solution.tds.unit } : {}),
    };
  }
  if (solution.volume?.value != null) {
    branchObj.volume = {
      value: Number(solution.volume.value),
      ...(solution.volume.unit ? { unit: solution.volume.unit } : {}),
    };
  }

  return Object.keys(branchObj).length > 0 ? { [branch]: branchObj } : {};
}

function buildWateringNestPayload(
  payload: IWateringComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const watering: Record<string, unknown> = {};
  const w = payload ?? {};

  Object.assign(watering, mapSolutionToNestBranch("solution", w.solution));
  Object.assign(watering, mapSolutionToNestBranch("drainage", w.drainage));

  if (w.nutrients?.length) {
    watering.nutrients = w.nutrients.map(item => ({
      productId: item.product?.id,
      product: item.product?.name,
      nutrient_amount: item.amount
        ? { value: Number(item.amount.value), unit: item.amount.unit }
        : undefined,
    }));
  }

  return {
    timestamp: eventDate,
    watering,
    _legacy: { ...meta, payload: w },
  };
}

function buildEnvironmentNestPayload(
  payload: IEnvironmentComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const p = payload ?? {};
  const climate: Record<string, unknown> = {};

  if (p.temperature?.value != null) {
    const celsius =
      p.temperature.unit === ETemperatureUnit.F
        ? ((Number(p.temperature.value) - 32) * 5) / 9
        : Number(p.temperature.value);
    climate.temperature = { celsius };
  }
  if (p.humidity != null) {
    climate.humidityPct = Number(p.humidity);
  }
  if (p.lightSchedule != null) {
    climate.lightScheduleHours = Number(p.lightSchedule);
  }
  if (p.description?.trim()) {
    climate.notes = p.description.trim();
  }

  return {
    timestamp: eventDate,
    climate,
    _legacy: { ...meta, payload: p },
  };
}

function buildMeasurementNestPayload(
  payload: IMeasurementComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const p = payload;
  const observation: Record<string, unknown> = {};

  if (p?.height != null) {
    observation.heightMm = Math.round(Number(p.height) * 10);
  }
  if (p?.description?.trim()) {
    observation.notes = p.description.trim();
  }

  return {
    timestamp: eventDate,
    observation,
    _legacy: { ...meta, payload: p },
  };
}

function buildHealthNestPayload(
  payload: IHealthComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const p = payload;
  const treatment: Record<string, unknown> = {};

  if (p?.issueCategory) {
    treatment.product = String(p.issueCategory);
  }
  if (p?.treatment?.trim()) {
    treatment.method = p.treatment.trim();
  }
  const notes = [p?.symptoms?.trim(), p?.affectedParts ? `parts: ${p.affectedParts}` : ""]
    .filter(Boolean)
    .join(" · ");
  if (notes) {
    treatment.notes = notes;
  }

  return {
    timestamp: eventDate,
    treatment,
    _legacy: { ...meta, payload: p },
  };
}

function buildPhaseChangeNestPayload(
  payload: IPhaseDetailsComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const p = payload ?? { phase: "germination" as EPlantPhase };
  const period: Record<string, unknown> = {
    phase: PHASE_TO_NEST[p.phase] ?? p.phase,
  };
  if (p.comment?.trim()) {
    period.comment = p.comment.trim();
  }

  return {
    timestamp: eventDate,
    period,
    _legacy: { ...meta, payload: p },
  };
}

function buildNoteNestPayload(
  payload: INoteComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const p = payload ?? {};
  const title = p.title?.trim();
  const description = p.description?.trim();
  const notes = [title, description].filter(Boolean).join(": ");

  return {
    timestamp: eventDate,
    climate: notes ? { notes } : {},
    _legacy: { ...meta, payload: p },
  };
}

function buildTrainingNestPayload(
  payload: ITrainingComponent | undefined,
  eventDate: string,
  meta: LegacyMeta,
): Record<string, unknown> {
  const p = payload ?? { technique: "lst" as ITrainingComponent["technique"] };
  const label = p.technique ?? "training";
  const notes = [label, p.description?.trim()].filter(Boolean).join(" — ");

  return {
    timestamp: eventDate,
    climate: notes ? { notes: `Training: ${notes}` } : {},
    _legacy: { ...meta, payload: p },
  };
}

export function buildNestPlantEventPayload(params: {
  type: EPlantEventType;
  eventDate: string;
  payload?: IPlantEvent["payload"];
  tagIds?: string[];
}): Record<string, unknown> {
  const meta: LegacyMeta = {
    type: params.type,
    ...(params.tagIds?.length ? { tagIds: params.tagIds } : {}),
  };

  switch (params.type) {
    case "watering":
      return buildWateringNestPayload(params.payload as IWateringComponent | undefined, params.eventDate, meta);
    case "environment":
      return buildEnvironmentNestPayload(
        params.payload as IEnvironmentComponent | undefined,
        params.eventDate,
        meta,
      );
    case "measurement":
      return buildMeasurementNestPayload(
        params.payload as IMeasurementComponent | undefined,
        params.eventDate,
        meta,
      );
    case "health":
      return buildHealthNestPayload(params.payload as IHealthComponent | undefined, params.eventDate, meta);
    case "phase_change":
      return buildPhaseChangeNestPayload(
        params.payload as IPhaseDetailsComponent | undefined,
        params.eventDate,
        meta,
      );
    case "note":
      return buildNoteNestPayload(params.payload as INoteComponent | undefined, params.eventDate, meta);
    case "training":
      return buildTrainingNestPayload(params.payload as ITrainingComponent | undefined, params.eventDate, meta);
    default:
      return {
        timestamp: params.eventDate,
        _legacy: { ...meta, payload: params.payload ?? {} },
      };
  }
}

export function readLegacyEventTypeFromNestPayload(payload: unknown): EPlantEventType | undefined {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }
  const legacy = (payload as { _legacy?: { type?: EPlantEventType } })._legacy;
  return legacy?.type;
}

export function readLegacyPayloadFromNestPayload(
  payload: unknown,
): IPlantEvent["payload"] | undefined {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }
  const legacy = (payload as { _legacy?: { payload?: IPlantEvent["payload"] } })._legacy;
  return legacy?.payload;
}

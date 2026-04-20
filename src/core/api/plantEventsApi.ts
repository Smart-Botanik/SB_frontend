import dayjs from "dayjs";

import { api } from "./api";
import {
  CREATE_PLANT_EVENT_MUTATION,
  READ_PLANT_EVENTS_QUERY,
  UPDATE_PLANT_EVENT_MUTATION,
} from "./queries/plantEvents";

import type {
  IPlantEvent,
  EPlantEventType,
  IEnvironmentComponent,
  ITrainingComponent,
  IWateringComponent,
  INoteComponent,
  INutrientItem,
  IMeasurementComponent,
  IHealthComponent,
  IPhaseDetailsComponent,
} from "@/interfaces";
import type { IDailyReport, IDailyReportNote } from "@/interfaces";

import { ENutrientUnit } from "@/core/enums";

interface IPlantEventNode {
  documentId: string;
  eventDate: string;
  type: string;
  payload?: {
    __typename?: string;
    humidity?: number;
    lightSchedule?: number;
    temperature?: { value: number; unit?: string };
    description?: string;
    photos?: { documentId: string; url?: string; name?: string }[];
    technique?: string;
    solution?: unknown;
    drainage?: unknown;
    nutrients?: unknown[];
    title?: string;
    height?: number;
    issueCategory?: string;
    severity?: string;
    affectedParts?: string;
    symptoms?: string;
    treatment?: string;
    isResolved?: boolean;
    phase?: string;
    comment?: string;
  }[];
}

const mapPayload = (
  payloadZone: IPlantEventNode["payload"]
): IPlantEvent["payload"] | undefined => {
  const payload = payloadZone?.[0];
  if (!payload) return undefined;
  const typename = payload.__typename;

  if (typename === "ComponentEventsEnvironment") {
    return {
      humidity: payload.humidity,
      lightSchedule: payload.lightSchedule,
      temperature: payload.temperature
        ? { value: payload.temperature.value, unit: payload.temperature.unit }
        : undefined,
      description: payload.description,
      photos: payload.photos?.map(p => ({
        uid: p.documentId,
        documentId: p.documentId,
        url: p.url,
        name: p.name ?? "",
      })),
    } as IEnvironmentComponent;
  }
  if (typename === "ComponentEventsTraining") {
    return {
      technique: (payload.technique ?? "lst") as IPlantEvent["payload"] extends ITrainingComponent
        ? ITrainingComponent["technique"]
        : never,
      description: payload.description,
    } as ITrainingComponent;
  }
  if (typename === "ComponentEventsWatering") {
    return {
      solution: payload.solution as IWateringComponent["solution"],
      drainage: payload.drainage as IWateringComponent["drainage"],
      nutrients: (payload.nutrients ?? []) as IWateringComponent["nutrients"],
    } as IWateringComponent;
  }
  if (typename === "ComponentEventsNote") {
    return {
      title: payload.title,
      description: payload.description,
      photos: payload.photos?.map(p => ({
        uid: p.documentId,
        documentId: p.documentId,
        url: p.url,
        name: p.name ?? "",
      })),
    } as INoteComponent;
  }
  if (typename === "ComponentEventsMeasurement") {
    return {
      height: payload.height ?? 0,
      description: payload.description,
    } as IMeasurementComponent;
  }
  if (typename === "ComponentEventsHealth") {
    return {
      issueCategory: (payload.issueCategory ?? "Deficiency_N") as IHealthComponent["issueCategory"],
      severity: (payload.severity ?? "Medium") as IHealthComponent["severity"],
      affectedParts: payload.affectedParts as IHealthComponent["affectedParts"],
      symptoms: payload.symptoms ?? "",
      treatment: payload.treatment,
      isResolved: payload.isResolved,
      photos: payload.photos?.map(p => ({
        uid: p.documentId,
        documentId: p.documentId,
        url: p.url,
        name: p.name ?? "",
      })),
    } as IHealthComponent;
  }
  if (typename === "ComponentEventsPhaseDetails") {
    return {
      phase: (payload.phase ?? "germination") as IPhaseDetailsComponent["phase"],
      comment: payload.comment,
    } as IPhaseDetailsComponent;
  }
  return undefined;
};

const mapNodeToPlantEvent = (node: IPlantEventNode): IPlantEvent => ({
  documentId: node.documentId,
  eventDate: node.eventDate,
  type: node.type as EPlantEventType,
  payload: mapPayload(node.payload) ?? {},
});

const VOLUME_G_TO_L = 3.78541;

function volumeToLiters(value: number | undefined, unit?: string): number {
  if (value == null || Number.isNaN(value)) return 0;
  if (unit === "G") return value * VOLUME_G_TO_L;
  return value;
}

export function buildDailyReport(events: IPlantEvent[]): IDailyReport {
  const wateringEvents = events.filter(e => e.type === "watering");
  const healthEvents = events.filter(
    (e): e is IPlantEvent & { type: "health"; payload: IHealthComponent } =>
      e.type === "health" && e.payload != null && "isResolved" in e.payload
  );

  let totalVolumeIn = 0;
  let totalVolumeOut = 0;
  for (const ev of wateringEvents) {
    const p = ev.payload as IWateringComponent;
    const sol = p.solution?.volume;
    const drain = p.drainage?.volume;
    if (sol?.value != null) totalVolumeIn += volumeToLiters(Number(sol.value), sol.unit);
    if (drain?.value != null) totalVolumeOut += volumeToLiters(Number(drain.value), drain.unit);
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

const COMPONENT_GLOBAL_IDS: Partial<Record<EPlantEventType, string>> = {
  note: "ComponentEventsNote",
  watering: "ComponentEventsWatering",
  environment: "ComponentEventsEnvironment",
  training: "ComponentEventsTraining",
  measurement: "ComponentEventsMeasurement",
  health: "ComponentEventsHealth",
  phase_change: "ComponentEventsPhaseDetails",
};

export interface IGetPlantEventsParams {
  plantId: string;
  month: Date;
}

export interface IGetPlantEventsByDayParams {
  plantId: string;
  date: string;
}

export interface IGetPlantEventsTimelineParams {
  plantId: string;
  start: number;
  limit: number;
}

export interface IPlantEventsTimelineResponse {
  events: IPlantEvent[];
  total: number;
  hasMore: boolean;
}

export interface ICreatePlantEventParams {
  plantId: string;
  eventDate: string;
  type: EPlantEventType;
  payload?: IPlantEvent["payload"];
  tagIds?: string[];
}

export interface IUpdatePlantEventParams {
  documentId: string;
  plantId: string;
  eventDate: string;
  type: EPlantEventType;
  payload: IPlantEvent["payload"];
}

const buildPayloadForCreate = (
  type: EPlantEventType,
  payload?: IPlantEvent["payload"]
): Record<string, unknown> => {
  const base = {
    __typename: COMPONENT_GLOBAL_IDS[type] ?? `ComponentEvents${type}`,
  };
  if (!payload) {
    switch (type) {
      case "note":
        return { ...base, title: "", description: "" };
      case "watering":
        return { ...base, solution: {}, drainage: {}, nutrients: [] };
      case "training":
        return { ...base, technique: "lst", description: "" };
      case "environment":
        return {
          ...base,
          humidity: null,
          lightSchedule: null,
          temperature: null,
          description: null,
          photos: [],
        };
      case "measurement":
        return { ...base, height: null, description: null };
      case "health":
        return {
          ...base,
          issueCategory: null,
          severity: "Medium",
          affectedParts: null,
          symptoms: null,
          treatment: null,
          isResolved: false,
          photos: [],
        };
      case "phase_change":
        return { ...base, phase: "germination", comment: null };
      default:
        return { ...base, title: "", description: "" };
    }
  }
  if (type === "watering") {
    const watering = payload as IWateringComponent;
    const nutrients = (watering.nutrients ?? []).map((item: INutrientItem) => {
      const value =
        typeof item.amount?.value === "string" ? parseFloat(item.amount.value) : item.amount?.value;
      return {
        nutrient_amount:
          value != null && !Number.isNaN(value)
            ? {
                value,
                unit: item.amount?.unit ?? ENutrientUnit.MLL,
              }
            : undefined,
        product: item.product?.id ? item.product.id : undefined,
      };
    });
    return {
      ...base,
      solution: watering.solution ?? {},
      drainage: watering.drainage ?? {},
      nutrients,
    };
  }
  type PayloadWithPhotos = { photos?: { documentId?: string; uid?: string }[] } & Record<
    string,
    unknown
  >;
  const payloadWithPhotoIds = (p: PayloadWithPhotos): Record<string, unknown> => {
    const photoIds = p.photos?.map(x => x.documentId ?? x.uid).filter(Boolean);
    const { photos: _ph, ...rest } = p;
    return photoIds?.length ? { ...rest, photos: photoIds } : rest;
  };
  if (type === "environment") {
    return { ...base, ...payloadWithPhotoIds(payload as PayloadWithPhotos) } as Record<
      string,
      unknown
    >;
  }
  if (type === "note") {
    return { ...base, ...payloadWithPhotoIds(payload as PayloadWithPhotos) } as Record<
      string,
      unknown
    >;
  }
  if (type === "health") {
    return { ...base, ...payloadWithPhotoIds(payload as PayloadWithPhotos) } as Record<
      string,
      unknown
    >;
  }
  if (type === "phase_change") {
    const p = payload as IPhaseDetailsComponent;
    return { ...base, phase: p.phase, comment: p.comment ?? null } as Record<string, unknown>;
  }
  return { ...base, ...payload } as Record<string, unknown>;
};

export const plantEventsApi = api.injectEndpoints({
  endpoints: build => ({
    readPlantEvents: build.query<IPlantEvent[], IGetPlantEventsParams>({
      query: ({ plantId, month }) => {
        const start = dayjs(month).startOf("month").toISOString();
        const end = dayjs(month).endOf("month").toISOString();

        return {
          url: "",
          method: "POST",
          body: {
            query: READ_PLANT_EVENTS_QUERY,
            variables: {
              filters: {
                and: [
                  { plant: { documentId: { eq: plantId } } },
                  { eventDate: { gte: start } },
                  { eventDate: { lte: end } },
                ],
              },
              pagination: { pageSize: 100 },
              sort: ["eventDate:asc"],
            },
          },
        };
      },
      transformResponse: (response: {
        data?: { plantEvents_connection?: { nodes?: IPlantEventNode[] } };
      }): IPlantEvent[] => {
        const nodes = response.data?.plantEvents_connection?.nodes ?? [];
        return nodes.map(mapNodeToPlantEvent);
      },
      providesTags: (_result, _error, { plantId }) => [
        { type: "PlantEvent" as const, id: `LIST_${plantId}` },
      ],
    }),
    readPlantEventsByDay: build.query<IDailyReport, IGetPlantEventsByDayParams>({
      query: ({ plantId, date }) => {
        const start = dayjs(date).startOf("day").toISOString();
        const end = dayjs(date).endOf("day").toISOString();
        return {
          url: "",
          method: "POST",
          body: {
            query: READ_PLANT_EVENTS_QUERY,
            variables: {
              filters: {
                and: [
                  { plant: { documentId: { eq: plantId } } },
                  { eventDate: { gte: start } },
                  { eventDate: { lte: end } },
                ],
              },
              pagination: { pageSize: 100 },
              sort: ["eventDate:asc"],
            },
          },
        };
      },
      transformResponse: (response: {
        data?: { plantEvents_connection?: { nodes?: IPlantEventNode[] } };
      }): IDailyReport => {
        const nodes = response.data?.plantEvents_connection?.nodes ?? [];
        const events = nodes.map(mapNodeToPlantEvent);
        return buildDailyReport(events);
      },
      providesTags: (_result, _error, { plantId, date }) => [
        { type: "PlantEvent" as const, id: `LIST_${plantId}` },
        { type: "PlantEvent" as const, id: `DAY_${plantId}_${date}` },
      ],
    }),
    readPlantEventsTimeline: build.query<
      IPlantEventsTimelineResponse,
      IGetPlantEventsTimelineParams
    >({
      query: ({ plantId, start, limit }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_PLANT_EVENTS_QUERY,
          variables: {
            filters: { plant: { documentId: { eq: plantId } } },
            pagination: { start, limit },
            sort: ["eventDate:desc"],
          },
        },
      }),
      transformResponse: (
        response: {
          data?: {
            plantEvents_connection?: {
              nodes?: IPlantEventNode[];
              pageInfo?: { total?: number };
            };
          };
        },
        _meta,
        arg: IGetPlantEventsTimelineParams
      ): IPlantEventsTimelineResponse => {
        const conn = response.data?.plantEvents_connection;
        const nodes = conn?.nodes ?? [];
        const total = conn?.pageInfo?.total ?? 0;
        const events = nodes.map(mapNodeToPlantEvent);
        const { start, limit } = arg;
        return {
          events,
          total,
          hasMore: start + events.length < total,
        };
      },
      providesTags: (_result, _error, { plantId }) => [
        { type: "PlantEvent" as const, id: `TIMELINE_${plantId}` },
      ],
    }),
    createPlantEvent: build.mutation<{ documentId: string }, ICreatePlantEventParams>({
      query: ({ plantId, eventDate, type, payload, tagIds }) => {
        const data: Record<string, unknown> = {
          plant: plantId,
          eventDate,
          type,
          payload: [buildPayloadForCreate(type, payload)],
        };
        if (tagIds?.length) {
          data.tags = { set: tagIds };
        }
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_PLANT_EVENT_MUTATION,
            variables: { data },
          },
        };
      },
      transformResponse: (response: { data?: { createPlantEvent?: { documentId: string } } }) => ({
        documentId: response.data?.createPlantEvent?.documentId ?? "",
      }),
      invalidatesTags: (_result, _error, { plantId }) => [
        { type: "PlantEvent" as const, id: `LIST_${plantId}` },
        { type: "PlantEvent" as const, id: `TIMELINE_${plantId}` },
        { type: "Plant" as const, id: plantId },
      ],
    }),
    updatePlantEvent: build.mutation<{ documentId: string }, IUpdatePlantEventParams>({
      query: ({ documentId, plantId, eventDate, type, payload }) => ({
        url: "",
        method: "POST",
        body: {
          query: UPDATE_PLANT_EVENT_MUTATION,
          variables: {
            id: documentId,
            data: {
              plant: plantId,
              eventDate,
              type,
              payload: [buildPayloadForCreate(type, payload)],
            },
          },
        },
      }),
      transformResponse: (response: { data?: { updatePlantEvent?: { documentId: string } } }) => ({
        documentId: response.data?.updatePlantEvent?.documentId ?? "",
      }),
      invalidatesTags: (_result, _error, { plantId }) => [
        { type: "PlantEvent" as const, id: `LIST_${plantId}` },
        { type: "PlantEvent" as const, id: `TIMELINE_${plantId}` },
        { type: "Plant" as const, id: plantId },
      ],
    }),
  }),
});

export const {
  useReadPlantEventsQuery,
  useReadPlantEventsByDayQuery,
  useReadPlantEventsTimelineQuery,
  useLazyReadPlantEventsTimelineQuery,
  useCreatePlantEventMutation,
  useUpdatePlantEventMutation,
} = plantEventsApi;

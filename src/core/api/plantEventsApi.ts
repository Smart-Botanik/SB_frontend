import dayjs from "dayjs";

import { api } from "./api";
import { CREATE_PLANT_EVENT_MUTATION, READ_PLANT_EVENTS_QUERY } from "./queries/plantEvents";

import type {
  IPlantEvent,
  EPlantEventType,
  IEnvironmentComponent,
  ITrainingComponent,
  IWateringComponent,
  INoteComponent,
  INutrientItem,
} from "@/interfaces";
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
    technique?: string;
    description?: string;
    solution?: unknown;
    drainage?: unknown;
    nutrients?: unknown[];
    title?: string;
    photos?: { documentId: string; url?: string; name?: string }[];
  };
}

const mapPayload = (payload: IPlantEventNode["payload"]): IPlantEvent["payload"] | undefined => {
  if (!payload) return undefined;
  const typename = payload.__typename;

  if (typename === "ComponentEventsEnvironment") {
    return {
      humidity: payload.humidity,
      lightSchedule: payload.lightSchedule,
      temperature: payload.temperature
        ? { value: payload.temperature.value, unit: payload.temperature.unit }
        : undefined,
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
  return undefined;
};

const mapNodeToPlantEvent = (node: IPlantEventNode): IPlantEvent => ({
  documentId: node.documentId,
  eventDate: node.eventDate,
  type: node.type as EPlantEventType,
  payload: mapPayload(node.payload) ?? {},
});

const COMPONENT_GLOBAL_IDS: Partial<Record<EPlantEventType, string>> = {
  note: "ComponentEventsNote",
  watering: "ComponentEventsWatering",
  environment: "ComponentEventsEnvironment",
  training: "ComponentEventsTraining",
};

export interface IGetPlantEventsParams {
  plantId: string;
  month: Date;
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
        return { ...base, humidity: null, lightSchedule: null, temperature: null };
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
  }),
});

export const {
  useReadPlantEventsQuery,
  useReadPlantEventsTimelineQuery,
  useLazyReadPlantEventsTimelineQuery,
  useCreatePlantEventMutation,
} = plantEventsApi;

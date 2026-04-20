import { api } from "./api";
import {
  CREATE_LOCATION_MUTATION,
  DELETE_LOCATION_MUTATION,
  READ_LOCATIONS_QUERY,
  READ_LOCATION_QUERY,
  UPDATE_LOCATION_MUTATION,
} from "./queries/locations";

import type {
  INestLocationDetailGql,
  INestLocationGql,
  TNestSpecBlockInput,
} from "@/core/utils/locationMappingUtils";
import {
  mapNestGqlLocationDetailToILocationDetail,
  mapNestGqlLocationToILocation,
} from "@/core/utils/locationMappingUtils";
import type { ILocation, ILocationDetail } from "@/interfaces";
import type { TId } from "@/interfaces";

type LocationsListResponse = { data?: { locations?: INestLocationGql[] } };
type LocationOneResponse = { data?: { location?: INestLocationDetailGql | null } };
type CreateLocationResponse = { data?: { createLocation?: { id: string; name: string } } };
type UpdateLocationResponse = { data?: { updateLocation?: { id: string; name: string } } };
type DeleteLocationResponse = { data?: { deleteLocation?: boolean } };

export type TCreateLocationNestInput = {
  name: string;
  status?: "active" | "archived";
  type?: string | null;
  subType?: string | null;
  wateringType?: string | null;
  description?: string | null;
  capacity?: number | null;
  occupiedSlots?: number | null;
  specBlocks?: TNestSpecBlockInput[];
};

export type TUpdateLocationNestInput = {
  name?: string | null;
  status?: "active" | "archived" | null;
  type?: string | null;
  subType?: string | null;
  wateringType?: string | null;
  description?: string | null;
  capacity?: number | null;
  occupiedSlots?: number | null;
  /** Если передан — полная замена блоков specs на бэке. */
  specBlocks?: TNestSpecBlockInput[] | null;
};

const LIST_LIMIT = 100;

export const locationsApi = api.injectEndpoints({
  endpoints: build => ({
    readLocations: build.query<ILocation[], void>({
      query: () => ({
        url: "",
        method: "POST",
        body: {
          query: READ_LOCATIONS_QUERY,
          variables: {
            limit: LIST_LIMIT,
            offset: 0,
          },
        },
      }),
      transformResponse: (response: LocationsListResponse): ILocation[] =>
        (response.data?.locations ?? []).map(mapNestGqlLocationToILocation),
      providesTags: result =>
        result
          ? [
              { type: "Location" as const, id: "LIST" },
              ...result.map(loc => ({ type: "Location" as const, id: loc.id })),
            ]
          : [{ type: "Location" as const, id: "LIST" }],
    }),
    readActiveLocations: build.query<ILocation[], void>({
      query: () => ({
        url: "",
        method: "POST",
        body: {
          query: READ_LOCATIONS_QUERY,
          variables: { limit: LIST_LIMIT, offset: 0 },
        },
      }),
      transformResponse: (response: LocationsListResponse): ILocation[] =>
        (response.data?.locations ?? [])
          .map(mapNestGqlLocationToILocation)
          .filter(loc => loc.status === "active"),
      providesTags: result =>
        result
          ? [
              { type: "Location" as const, id: "ACTIVE" },
              ...result.map(loc => ({ type: "Location" as const, id: loc.id })),
            ]
          : [{ type: "Location" as const, id: "ACTIVE" }],
    }),
    readLocation: build.query<ILocationDetail, { id: string }>({
      query: ({ id }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_LOCATION_QUERY,
          variables: { id },
        },
      }),
      transformResponse: (response: LocationOneResponse): ILocationDetail => {
        const raw = response.data?.location;
        if (!raw) {
          throw new Error("Location not found");
        }
        return mapNestGqlLocationDetailToILocationDetail(raw);
      },
      providesTags: (result, _e, { id }) =>
        result ? [{ type: "Location" as const, id }] : [{ type: "Location" as const, id }],
    }),
    createLocation: build.mutation<TId, TCreateLocationNestInput>({
      query: input => ({
        url: "",
        method: "POST",
        body: {
          query: CREATE_LOCATION_MUTATION,
          variables: { input },
        },
      }),
      transformResponse: (response: CreateLocationResponse): TId => ({
        id: response.data?.createLocation?.id ?? "",
      }),
      invalidatesTags: [
        { type: "Location" as const, id: "LIST" },
        { type: "Location" as const, id: "ACTIVE" },
      ],
    }),
    updateLocation: build.mutation<TId, { id: string; input: TUpdateLocationNestInput }>({
      query: ({ id, input }) => ({
        url: "",
        method: "POST",
        body: {
          query: UPDATE_LOCATION_MUTATION,
          variables: { id, input },
        },
      }),
      transformResponse: (response: UpdateLocationResponse): TId => ({
        id: response.data?.updateLocation?.id ?? "",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Location" as const, id: "LIST" },
        { type: "Location" as const, id: "ACTIVE" },
        { type: "Location" as const, id },
      ],
    }),
    deleteLocation: build.mutation<boolean, { id: string }>({
      query: ({ id }) => ({
        url: "",
        method: "POST",
        body: {
          query: DELETE_LOCATION_MUTATION,
          variables: { id },
        },
      }),
      transformResponse: (response: DeleteLocationResponse): boolean =>
        Boolean(response.data?.deleteLocation),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Location" as const, id: "LIST" },
        { type: "Location" as const, id: "ACTIVE" },
        { type: "Location" as const, id },
      ],
    }),
  }),
});

export const {
  useReadLocationsQuery,
  useReadActiveLocationsQuery,
  useReadLocationQuery,
  useCreateLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
} = locationsApi;

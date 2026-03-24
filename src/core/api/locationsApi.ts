import { omit } from "../utils";

import { api } from "./api";
import {
  READ_LOCATIONS_QUERY,
  READ_LOCATIONS_ACTIVE_QUERY,
  CREATE_LOCATION_MUTATION,
  UPDATE_LOCATION_MUTATION,
  DELETE_LOCATION_MUTATION,
} from "./queries/locations";

import type { ILocation, ILocationDto } from "@/interfaces";
import type { TId } from "@/interfaces";

interface LocationsResponse {
  data: { locations: ILocationDto[] };
}

interface CreateLocationResponse {
  data: { createLocation: { documentId: string } };
}

interface UpdateLocationResponse {
  data: { updateLocation: { documentId: string } };
}

interface DeleteLocationResponse {
  data: { deleteLocation: { documentId: string } };
}

const mapLocationDtoToLocation = (dto: ILocationDto): ILocation => ({
  ...omit(dto, "documentId"),
  id: dto.documentId,
});

export const locationsApi = api.injectEndpoints({
  endpoints: build => ({
    readLocations: build.query<ILocation[], void>({
      query: () => ({
        url: "",
        method: "POST",
        body: {
          query: READ_LOCATIONS_QUERY,
          variables: {},
        },
      }),
      transformResponse: (response: LocationsResponse): ILocation[] =>
        (response.data?.locations ?? []).map(mapLocationDtoToLocation),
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
          query: READ_LOCATIONS_ACTIVE_QUERY,
          variables: {
            filters: { status: { eq: "active" } },
          },
        },
      }),
      transformResponse: (response: LocationsResponse): ILocation[] =>
        (response.data?.locations ?? []).map(mapLocationDtoToLocation),
      providesTags: result =>
        result
          ? [
              { type: "Location" as const, id: "ACTIVE" },
              ...result.map(loc => ({ type: "Location" as const, id: loc.id })),
            ]
          : [{ type: "Location" as const, id: "ACTIVE" }],
    }),
    createLocation: build.mutation<
      TId,
      {
        name: string;
        status?: string;
        type?: string;
        sub_type?: string;
        specs?: unknown[];
        wateringType?: string;
        description?: string;
        capacity?: number;
      }
    >({
      query: data => ({
        url: "",
        method: "POST",
        body: {
          query: CREATE_LOCATION_MUTATION,
          variables: { data },
        },
      }),
      transformResponse: (response: CreateLocationResponse): TId => ({
        id: response.data.createLocation.documentId,
      }),
      invalidatesTags: [
        { type: "Location" as const, id: "LIST" },
        { type: "Location" as const, id: "ACTIVE" },
      ],
    }),
    updateLocation: build.mutation<
      TId,
      {
        documentId: string;
        name?: string;
        status?: string;
        type?: string;
        sub_type?: string;
        specs?: unknown[];
        wateringType?: string;
        description?: string;
        capacity?: number;
      }
    >({
      query: ({ documentId, ...data }) => ({
        url: "",
        method: "POST",
        body: {
          query: UPDATE_LOCATION_MUTATION,
          variables: { documentId, data },
        },
      }),
      transformResponse: (response: UpdateLocationResponse): TId => ({
        id: response.data.updateLocation.documentId,
      }),
      invalidatesTags: (_result, _error, { documentId }) => [
        { type: "Location" as const, id: "LIST" },
        { type: "Location" as const, id: "ACTIVE" },
        { type: "Location" as const, id: documentId },
      ],
    }),
    deleteLocation: build.mutation<TId, { documentId: string }>({
      query: ({ documentId }) => ({
        url: "",
        method: "POST",
        body: {
          query: DELETE_LOCATION_MUTATION,
          variables: { documentId },
        },
      }),
      transformResponse: (response: DeleteLocationResponse): TId => ({
        id: response.data.deleteLocation.documentId,
      }),
      invalidatesTags: [
        { type: "Location" as const, id: "LIST" },
        { type: "Location" as const, id: "ACTIVE" },
      ],
    }),
  }),
});

export const {
  useReadLocationsQuery,
  useReadActiveLocationsQuery,
  useCreateLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
} = locationsApi;


import { api } from "./api";
import { ACTION_PATH_REGISTRY_QUERY } from "./queries/actionPathRegistry";
import { ACTION_PATH_REGISTRIES_QUERY } from "./queries/actionPathRegistry";
import { NEST_EVENTS_PAGE_QUERY } from "./queries/nestEvents";
import { NEST_TAG_QUERY, NEST_TAGS_PAGE_QUERY } from "./queries/nestTags";
import {
  REGISTRY_FIELD_SPECS_QUERY,
  REGISTRY_PROFILE_QUERY,
  REGISTRY_PROFILES_QUERY,
} from "./queries/registryContracts";
import { normalizeActionPath } from "./utils/registryPathUtils";

import type {
  ActionPathRegistry,
  ActionPathRegistryPage,
  Event,
  EventPage,
  Tag,
  TagPage,
} from "@growing/contracts";

export { normalizeActionPath } from "./utils/registryPathUtils";

type ActionPathRegistryResponse = {
  data?: { actionPathRegistry?: ActionPathRegistry | null };
};
type ActionPathRegistriesResponse = { data?: { actionPathRegistries?: ActionPathRegistryPage } };

type NestTagResponse = { data?: { tag?: Tag | null } };

type NestTagsPageResponse = { data?: { tags?: TagPage } };

type NestEventsPageResponse = { data?: { events?: EventPage } };
type RegistryFieldSpec = {
  id: string;
  fieldId: string;
  entity: string;
  label: string;
  valueType: string;
  semanticKind: string;
  unit?: string | null;
  canonicalPath: string;
  required: boolean;
  includeInCurrent: boolean;
  status: string;
  version: number;
};
type RegistryProfileField = {
  id: string;
  fieldId: string;
  required: boolean;
  position: number;
};
type RegistryProfile = {
  id: string;
  key: string;
  entity: string;
  kind: string;
  title: string;
  description?: string | null;
  version: number;
  isActive: boolean;
  fields: RegistryProfileField[];
};
type RegistryFieldSpecsResponse = {
  data?: { registryFieldSpecs?: RegistryFieldSpec[] };
};
type RegistryProfilesResponse = {
  data?: { registryProfiles?: RegistryProfile[] };
};
type RegistryProfileResponse = {
  data?: { registryProfile?: RegistryProfile | null };
};

export type TNestTagsPageArgs = {
  limit?: number;
  offset?: number;
  query?: string;
  category?: string;
  targetType?: string;
};

export type TNestEventsPageArgs = {
  limit?: number;
  offset?: number;
  targetType?: string;
  targetId?: string;
  actionPath?: string;
  isSystem?: boolean;
};

export type TActionPathRegistriesArgs = {
  limit?: number;
  offset?: number;
  targetType?: string;
};
export type TRegistryFieldSpecsArgs = { entity?: string; status?: "active" | "deprecated" };
export type TRegistryProfilesArgs = {
  entity?: string;
  kind?: "event_write" | "timeseries_read" | "snapshot_build";
  isActive?: boolean;
};

const registryApi = api.injectEndpoints({
  endpoints: build => ({
    getActionPathRegistry: build.query<ActionPathRegistry | null, string>({
      query: actionPath => {
        const path = normalizeActionPath(actionPath);
        return {
          url: "",
          method: "POST",
          body: {
            query: ACTION_PATH_REGISTRY_QUERY,
            variables: { actionPath: path },
          },
        };
      },
      transformResponse: (response: ActionPathRegistryResponse): ActionPathRegistry | null =>
        response.data?.actionPathRegistry ?? null,
      providesTags: (_result, _error, actionPath) => [
        { type: "ActionPathRegistry" as const, id: normalizeActionPath(actionPath) },
      ],
    }),
    getActionPathRegistries: build.query<ActionPathRegistryPage, TActionPathRegistriesArgs | void>({
      query: args => ({
        url: "",
        method: "POST",
        body: {
          query: ACTION_PATH_REGISTRIES_QUERY,
          variables: {
            limit: args?.limit ?? 100,
            offset: args?.offset ?? 0,
            targetType: args?.targetType,
          },
        },
      }),
      transformResponse: (response: ActionPathRegistriesResponse): ActionPathRegistryPage =>
        response.data?.actionPathRegistries ?? { items: [], total: 0 },
      providesTags: (_result, _error, args) => [
        {
          type: "ActionPathRegistry" as const,
          id: `PAGE_${args?.offset ?? 0}_${args?.limit ?? 100}_${args?.targetType ?? "all"}`,
        },
      ],
    }),

    getNestTag: build.query<Tag | null, string>({
      query: id => ({
        url: "",
        method: "POST",
        body: {
          query: NEST_TAG_QUERY,
          variables: { id },
        },
      }),
      transformResponse: (response: NestTagResponse): Tag | null => response.data?.tag ?? null,
      providesTags: (_result, _error, id) => [{ type: "NestTag" as const, id }],
    }),

    getNestTagsPage: build.query<TagPage, TNestTagsPageArgs>({
      query: ({ limit = 100, offset = 0, query, category, targetType }) => ({
        url: "",
        method: "POST",
        body: {
          query: NEST_TAGS_PAGE_QUERY,
          variables: { limit, offset, query, category, targetType },
        },
      }),
      transformResponse: (response: NestTagsPageResponse): TagPage =>
        response.data?.tags ?? { items: [], total: 0 },
      providesTags: (_result, _error, args) => [
        { type: "NestTag" as const, id: `PAGE_${args.offset ?? 0}_${args.limit ?? 100}` },
      ],
    }),

    getNestEventsPage: build.query<EventPage, TNestEventsPageArgs>({
      query: ({
        limit = 50,
        offset = 0,
        targetType,
        targetId,
        actionPath,
        isSystem,
      }) => ({
        url: "",
        method: "POST",
        body: {
          query: NEST_EVENTS_PAGE_QUERY,
          variables: { limit, offset, targetType, targetId, actionPath, isSystem },
        },
      }),
      transformResponse: (response: NestEventsPageResponse): EventPage =>
        response.data?.events ?? { items: [] as Event[], total: 0 },
      providesTags: (_result, _error, args) => {
        const id =
          args.targetType && args.targetId
            ? `${args.targetType}_${args.targetId}`
            : "ALL";
        return [{ type: "NestEvent" as const, id }];
      },
    }),
    getRegistryFieldSpecs: build.query<RegistryFieldSpec[], TRegistryFieldSpecsArgs | void>({
      query: args => ({
        url: "",
        method: "POST",
        body: {
          query: REGISTRY_FIELD_SPECS_QUERY,
          variables: { entity: args?.entity, status: args?.status },
        },
      }),
      transformResponse: (response: RegistryFieldSpecsResponse): RegistryFieldSpec[] =>
        response.data?.registryFieldSpecs ?? [],
      providesTags: () => [{ type: "ActionPathRegistry" as const, id: "REGISTRY_FIELDS" }],
    }),
    getRegistryProfiles: build.query<RegistryProfile[], TRegistryProfilesArgs | void>({
      query: args => ({
        url: "",
        method: "POST",
        body: {
          query: REGISTRY_PROFILES_QUERY,
          variables: {
            entity: args?.entity,
            kind: args?.kind,
            isActive: args?.isActive,
          },
        },
      }),
      transformResponse: (response: RegistryProfilesResponse): RegistryProfile[] =>
        response.data?.registryProfiles ?? [],
      providesTags: () => [{ type: "ActionPathRegistry" as const, id: "REGISTRY_PROFILES" }],
    }),
    getRegistryProfile: build.query<RegistryProfile | null, { key: string }>({
      query: ({ key }) => ({
        url: "",
        method: "POST",
        body: {
          query: REGISTRY_PROFILE_QUERY,
          variables: { key },
        },
      }),
      transformResponse: (response: RegistryProfileResponse): RegistryProfile | null =>
        response.data?.registryProfile ?? null,
      providesTags: (_result, _error, { key }) => [
        { type: "ActionPathRegistry" as const, id: `REGISTRY_PROFILE_${key}` },
      ],
    }),
  }),
});

export const {
  useGetActionPathRegistryQuery,
  useLazyGetActionPathRegistryQuery,
  useGetActionPathRegistriesQuery,
  useLazyGetActionPathRegistriesQuery,
  useGetNestTagQuery,
  useLazyGetNestTagQuery,
  useGetNestTagsPageQuery,
  useLazyGetNestTagsPageQuery,
  useGetNestEventsPageQuery,
  useLazyGetNestEventsPageQuery,
  useGetRegistryFieldSpecsQuery,
  useGetRegistryProfilesQuery,
  useGetRegistryProfileQuery,
} = registryApi;

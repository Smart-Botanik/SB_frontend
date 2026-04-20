
import { api } from "./api";
import { ACTION_PATH_REGISTRY_QUERY } from "./queries/actionPathRegistry";
import { NEST_EVENTS_PAGE_QUERY } from "./queries/nestEvents";
import { NEST_TAG_QUERY, NEST_TAGS_PAGE_QUERY } from "./queries/nestTags";
import { normalizeActionPath } from "./utils/registryPathUtils";

import type {
  ActionPathRegistry,
  Event,
  EventPage,
  Tag,
  TagPage,
} from "@growing/contracts";

export { normalizeActionPath } from "./utils/registryPathUtils";

type ActionPathRegistryResponse = {
  data?: { actionPathRegistry?: ActionPathRegistry | null };
};

type NestTagResponse = { data?: { tag?: Tag | null } };

type NestTagsPageResponse = { data?: { tags?: TagPage } };

type NestEventsPageResponse = { data?: { events?: EventPage } };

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
  }),
});

export const {
  useGetActionPathRegistryQuery,
  useLazyGetActionPathRegistryQuery,
  useGetNestTagQuery,
  useLazyGetNestTagQuery,
  useGetNestTagsPageQuery,
  useLazyGetNestTagsPageQuery,
  useGetNestEventsPageQuery,
  useLazyGetNestEventsPageQuery,
} = registryApi;

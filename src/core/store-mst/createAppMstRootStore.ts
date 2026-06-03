import { GraphQLClient } from "graphql-request";

import {
  attachMstDebugPatches,
  buildAppMstInitialState,
  RootMstStore,
  type TRootMstStore,
} from "./rootStore";

import { authTransport } from "@/core/api/authTransport";
import { readStoredAccessToken } from "@/core/api/authTokenStorage";
import { getGraphqlUrl } from "@/core/routing/routes";

function createGraphqlClient(): GraphQLClient {
  return new GraphQLClient(getGraphqlUrl(), {
    credentials: "include",
  });
}

function buildAuthHeaders(): Record<string, string> {
  const accessToken = authTransport.getToken().accessToken.trim() || readStoredAccessToken();
  if (!accessToken) {
    return {};
  }
  return { authorization: `Bearer ${accessToken}` };
}

export function createAppMstRootStore(): TRootMstStore {
  const client = createGraphqlClient();

  const store = RootMstStore.create(
    buildAppMstInitialState(),
    {
      gqlHttpClient: {
        request(query: string, variables?: Record<string, unknown>) {
          return client.request(query, variables, buildAuthHeaders());
        },
      },
    },
  ) as TRootMstStore;

  return attachMstDebugPatches(store);
}

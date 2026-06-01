import { GraphQLClient } from "graphql-request";

import { authTransport } from "@/core/api/authTransport";
import { getGraphqlUrl } from "@/core/routing/routes";

export type RegistryFieldSpecRow = {
  fieldId: string;
  entity: string;
  label: string;
  valueType: string;
  semanticKind?: string | null;
  unit?: string | null;
  canonicalPath: string;
  fieldPatternKey?: string | null;
  formatJson?: Record<string, unknown> | null;
  constraintsJson?: Record<string, unknown> | null;
  required?: boolean | null;
};

export type RegistryBuildPreviewError = {
  fieldId?: string | null;
  code: string;
  message: string;
};

export type RegistryBuildPreviewResult = {
  payload: Record<string, unknown>;
  errors: RegistryBuildPreviewError[];
};

function createClient(): GraphQLClient {
  const token = authTransport.getToken();
  const headers: Record<string, string> = {};
  if (token?.accessToken) {
    headers.authorization = `Bearer ${token.accessToken}`;
  }
  return new GraphQLClient(getGraphqlUrl(), { credentials: "include", headers });
}

export async function fetchRegistryFieldSpecs(entity: string): Promise<RegistryFieldSpecRow[]> {
  const query = `
    query RegistryFieldSpecs($entity: String) {
      registryFieldSpecs(entity: $entity, status: active) {
        fieldId
        entity
        label
        valueType
        semanticKind
        unit
        canonicalPath
        fieldPatternKey
        formatJson
        constraintsJson
        required
      }
    }
  `;

  const client = createClient();
  const resp = await client.request<{ registryFieldSpecs: RegistryFieldSpecRow[] }>(query, {
    entity,
  });
  return resp.registryFieldSpecs ?? [];
}

export async function buildRegistryPreview(params: {
  profileKey: string;
  valuesJson: Record<string, unknown>;
}): Promise<RegistryBuildPreviewResult> {
  const query = `
    query RegistryBuildPreview($input: RegistryBuildPreviewInput!) {
      registryBuildPreview(input: $input) {
        payload
        errors {
          fieldId
          code
          message
        }
      }
    }
  `;

  const client = createClient();
  const resp = await client.request<{ registryBuildPreview: RegistryBuildPreviewResult }>(query, {
    input: params,
  });
  return resp.registryBuildPreview;
}

import { gql } from "graphql-request";

export const REGISTRY_FIELD_SPECS_QUERY = gql`
  query RegistryFieldSpecsQuery($entity: String, $status: RegistryFieldSpecStatus) {
    registryFieldSpecs(entity: $entity, status: $status) {
      id
      fieldId
      entity
      label
      valueType
      semanticKind
      unit
      canonicalPath
      required
      includeInCurrent
      status
      version
    }
  }
`;

export const REGISTRY_PROFILES_QUERY = gql`
  query RegistryProfilesQuery($entity: String, $kind: RegistryProfileKind, $isActive: Boolean) {
    registryProfiles(entity: $entity, kind: $kind, isActive: $isActive) {
      id
      key
      entity
      kind
      title
      description
      version
      isActive
      fields {
        id
        fieldId
        required
        position
      }
    }
  }
`;

export const REGISTRY_PROFILE_QUERY = gql`
  query RegistryProfileQuery($key: String!) {
    registryProfile(key: $key) {
      id
      key
      entity
      kind
      title
      description
      version
      isActive
      fields {
        id
        fieldId
        required
        position
      }
    }
  }
`;


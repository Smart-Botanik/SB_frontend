import { gql } from "graphql-request";

export const ACTION_PATH_REGISTRY_QUERY = gql`
  query ActionPathRegistryQuery($actionPath: String!) {
    actionPathRegistry(actionPath: $actionPath) {
      id
      actionPath
      description
      targetType
      mapping
      conditions
      autoTagRules
      schema
      groupId
      position
      tagId
      createdAt
      updatedAt
      group {
        id
        path
        description
        order
      }
      tag {
        id
        label
        category
        color
        icon
        targetType
      }
    }
  }
`;

export const ACTION_PATH_REGISTRIES_QUERY = gql`
  query ActionPathRegistriesQuery($limit: Int, $offset: Int, $targetType: String) {
    actionPathRegistries(limit: $limit, offset: $offset, targetType: $targetType) {
      items {
        id
        actionPath
        description
        targetType
        mapping
        conditions
        autoTagRules
        schema
        groupId
        position
        tagId
        createdAt
        updatedAt
        group {
          id
          path
          description
          order
        }
        tag {
          id
          label
          category
          color
          icon
          targetType
        }
      }
      total
    }
  }
`;

import { gql } from "graphql-request";

export const NEST_EVENTS_PAGE_QUERY = gql`
  query NestEventsPageQuery(
    $limit: Int
    $offset: Int
    $targetType: String
    $targetId: String
    $actionPath: String
    $isSystem: Boolean
  ) {
    events(
      limit: $limit
      offset: $offset
      targetType: $targetType
      targetId: $targetId
      actionPath: $actionPath
      isSystem: $isSystem
    ) {
      items {
        id
        actionPath
        targetType
        targetId
        payload
        registryVersion
        registrySnapshot
        payloadSchemaVersion
        handlerVersion
        timestamp
        isSystem
      }
      total
    }
  }
`;

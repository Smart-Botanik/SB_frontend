import { gql } from "graphql-request";

export const NEST_TAG_QUERY = gql`
  query NestTagQuery($id: ID!) {
    tag(id: $id) {
      id
      label
      category
      color
      icon
      targetType
      createdAt
      updatedAt
    }
  }
`;

export const NEST_TAGS_PAGE_QUERY = gql`
  query NestTagsPageQuery(
    $limit: Int
    $offset: Int
    $query: String
    $category: String
    $targetType: String
  ) {
    tags(limit: $limit, offset: $offset, query: $query, category: $category, targetType: $targetType) {
      items {
        id
        label
        category
        color
        icon
        targetType
        createdAt
        updatedAt
      }
      total
    }
  }
`;

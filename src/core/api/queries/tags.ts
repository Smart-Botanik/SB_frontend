import { gql } from "graphql-request";

export const READ_TAGS_QUERY = gql`
  query ReadTagsQuery {
    tags {
      documentId
      name
    }
  }
`;

export const READ_TAGS_BY_CATEGORY_QUERY = gql`
  query ReadTagsByCategoryQuery($filters: TagFiltersInput) {
    tags(filters: $filters) {
      documentId
      name
      category
    }
  }
`;

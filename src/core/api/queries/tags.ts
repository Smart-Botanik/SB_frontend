import { gql } from "graphql-request";

export const READ_TAGS_QUERY = gql`
  query ReadTagsQuery {
    tags {
      documentId
      name
      icon {
        url
      }
      type
    }
  }
`;

export const READ_TAGS_BY_CATEGORY_QUERY = gql`
  query ReadTagsByCategoryQuery($filters: TagFiltersInput) {
    tags(filters: $filters) {
      documentId
      name
      icon {
        url
      }
      type
      category
    }
  }
`;

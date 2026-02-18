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

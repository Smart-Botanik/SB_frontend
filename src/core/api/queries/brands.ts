import { gql } from "graphql-request";

export const READ_BRANDS_QUERY = gql`
  query ReadBrandsQuery($limit: Int, $offset: Int, $category: String, $query: String) {
    brands(limit: $limit, offset: $offset, category: $category, query: $query) {
      items {
        id
        name
        category
        avatar {
          url
        }
      }
      total
    }
  }
`;

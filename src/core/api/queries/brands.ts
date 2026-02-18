import { gql } from "graphql-request";

export const READ_BRANDS_QUERY = gql`
  query ReadBrandsQuery($pagination: PaginationArg, $category: String, $query: String) {
    brands_connection(
      pagination: $pagination
      filters: { name: { contains: $query }, category: { eq: $category } }
    ) {
      nodes {
        avatar {
          url
        }
        name
        category
        documentId
      }
      pageInfo {
        total
        page
        pageSize
        pageCount
      }
    }
  }
`;

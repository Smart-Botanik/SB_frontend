import { gql } from "graphql-request";

export const READ_PRODUCTS_QUERY = gql`
  query ReadProductsQuery($pagination: PaginationArg, $filters: ProductFiltersInput) {
    products_connection(pagination: $pagination, filters: $filters) {
      nodes {
        name
        avatar {
          url
        }
        brand {
          name
          documentId
        }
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

export const READ_PRODUCT_QUERY = gql`
  query ReadProductQuery($documentId: ID!) {
    product(documentId: $documentId) {
      documentId
      name
      category
      brand {
        name
        documentId
        category
        avatar {
          url
        }
      }
    }
  }
`;

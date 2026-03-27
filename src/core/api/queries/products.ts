import { gql } from "graphql-request";

export const READ_PRODUCTS_QUERY = gql`
  query ReadProductsQuery(
    $limit: Int
    $offset: Int
    $query: String
    $category: String
    $brandId: ID
  ) {
    products(
      limit: $limit
      offset: $offset
      query: $query
      category: $category
      brandId: $brandId
    ) {
      items {
        id
        name
        category
        avatar {
          url
        }
        brand {
          id
          name
          category
          avatar {
            url
          }
        }
      }
      total
    }
  }
`;

export const READ_PRODUCT_QUERY = gql`
  query ReadProductQuery($id: ID!) {
    product(id: $id) {
      id
      name
      category
      avatar {
        url
      }
      brand {
        id
        name
        category
        avatar {
          url
        }
      }
    }
  }
`;

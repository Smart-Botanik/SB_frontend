import { gql } from "graphql-request";

export const TAGS_LIST_QUERY = gql`
  query MstTagsList($limit: Int, $offset: Int, $category: String) {
    tags(limit: $limit, offset: $offset, category: $category) {
      items {
        id
        label
        category
        icon
      }
      total
    }
  }
`;

export const BRANDS_PAGE_QUERY = gql`
  query MstBrandsPage($limit: Int, $offset: Int, $query: String, $category: String) {
    brands(limit: $limit, offset: $offset, query: $query, category: $category) {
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

export const PRODUCTS_PAGE_QUERY = gql`
  query MstProductsPage(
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
        taxonomyTags {
          id
          key
          namespace
          label
          sortOrder
          parentId
          cropKind
          variantAxis
          status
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

export type TMstTagsListQuery = {
  tags?: {
    items?: Array<{
      id: string;
      label?: string | null;
      category?: string | null;
      icon?: string | null;
    }>;
    total?: number;
  };
};

export type TMstBrandsPageQuery = {
  brands?: {
    items?: Array<{
      id: string;
      name?: string;
      category?: string;
      avatar?: { url?: string | null } | null;
    }>;
    total?: number;
  };
};

export type TMstProductsPageQuery = {
  products?: {
    items?: Array<{
      id: string;
      name?: string;
      category?: string;
      avatar?: { url?: string | null } | null;
      taxonomyTags?: Array<{
        id: string;
        key?: string;
        namespace?: string;
        label?: string;
        sortOrder?: number;
        parentId?: string | null;
        cropKind?: string | null;
        variantAxis?: string | null;
        status?: string | null;
      }>;
      brand?: {
        id: string;
        name?: string;
        category?: string;
        avatar?: { url?: string | null } | null;
      };
    }>;
    total?: number;
  };
};

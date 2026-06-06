import { gql } from "graphql-request";

export const TAXONOMY_TAGS_LIST_QUERY = gql`
  query MstTaxonomyTagsList(
    $limit: Int
    $status: TaxonomyTagStatus
    $scopeKey: String
    $namespace: TaxonomyTagNamespace
    $parentId: ID
  ) {
    taxonomyTags(
      limit: $limit
      status: $status
      scopeKey: $scopeKey
      namespace: $namespace
      parentId: $parentId
    ) {
      items {
        id
        scopeKey
        key
        namespace
        label
        sortOrder
        parentId
        cropKind
        variantAxis
        status
      }
      total
    }
  }
`;

export type TMstTaxonomyTagsListQuery = {
  taxonomyTags?: {
    items?: Array<{
      id: string;
      scopeKey?: string | null;
      key?: string | null;
      namespace?: string | null;
      label?: string | null;
      sortOrder?: number | null;
      parentId?: string | null;
      cropKind?: string | null;
      variantAxis?: string | null;
      status?: string | null;
    }>;
    total?: number;
  };
};

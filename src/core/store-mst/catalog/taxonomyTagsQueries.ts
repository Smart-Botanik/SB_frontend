import { gql } from "graphql-request";

export const TAXONOMY_TAGS_LIST_QUERY = gql`
  query MstTaxonomyTagsList($limit: Int, $status: TaxonomyTagStatus) {
    taxonomyTags(limit: $limit, status: $status) {
      items {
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
      total
    }
  }
`;

export type TMstTaxonomyTagsListQuery = {
  taxonomyTags?: {
    items?: Array<{
      id: string;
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

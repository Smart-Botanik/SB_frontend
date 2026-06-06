import type { EBrandCategory, EProductCategory } from "@/core/enums";
import type {
  IBrand,
  ITaxonomyTag,
  IProduct,
  ITag,
  TTaxonomyTagNamespace,
  TTaxonomyTagStatus,
  TCropKind,
} from "@/interfaces";

import type {
  TMstBrandsPageQuery,
  TMstProductsPageQuery,
  TMstTagsListQuery,
} from "./catalogQueries";
import type { TMstTaxonomyTagsListQuery } from "./taxonomyTagsQueries";

function mapMedia(url?: string | null) {
  return { url: url ?? "" };
}

type TNestTagItem = NonNullable<NonNullable<TMstTagsListQuery["tags"]>["items"]>[number];
type TNestBrandItem = NonNullable<NonNullable<TMstBrandsPageQuery["brands"]>["items"]>[number];
type TNestProductItem = NonNullable<NonNullable<TMstProductsPageQuery["products"]>["items"]>[number];

export function mapNestTag(item: TNestTagItem): ITag {
  return {
    id: item.id,
    name: item.label ?? "",
    category: (item.category as ITag["category"]) ?? undefined,
    icon: item.icon ? { url: item.icon } : undefined,
  };
}

export function mapNestTags(result?: TMstTagsListQuery): ITag[] {
  return (result?.tags?.items ?? []).map(mapNestTag);
}

type TNestTaxonomyTagItem = NonNullable<
  NonNullable<TMstTaxonomyTagsListQuery["taxonomyTags"]>["items"]
>[number];

export function mapNestTaxonomyTag(item: TNestTaxonomyTagItem): ITaxonomyTag {
  return {
    id: item.id,
    scopeKey: item.scopeKey ?? undefined,
    key: item.key ?? "",
    label: item.label ?? "",
    namespace: item.namespace as TTaxonomyTagNamespace | undefined,
    sortOrder: item.sortOrder ?? undefined,
    parentId: item.parentId,
    cropKind: item.cropKind as TCropKind | null | undefined,
    variantAxis: item.variantAxis,
    status: item.status as TTaxonomyTagStatus | undefined,
  };
}

export function mapNestTaxonomyTags(result?: TMstTaxonomyTagsListQuery): ITaxonomyTag[] {
  return (result?.taxonomyTags?.items ?? []).map(mapNestTaxonomyTag);
}

export function mapNestBrand(item: TNestBrandItem): IBrand {
  return {
    id: item.id,
    name: item.name ?? "",
    category: (item.category as EBrandCategory) ?? ("" as EBrandCategory),
    avatar: mapMedia(item.avatar?.url),
  };
}

export function mapNestProduct(item: TNestProductItem): IProduct {
  const brand = item.brand
    ? mapNestBrand(item.brand)
    : {
        id: "",
        name: "",
        category: "" as EBrandCategory,
        avatar: mapMedia(null),
      };

  return {
    id: item.id,
    name: item.name ?? "",
    category: (item.category as EProductCategory) ?? ("" as EProductCategory),
    avatar: mapMedia(item.avatar?.url),
    brand,
    taxonomyTags: (item.taxonomyTags ?? []).map(
      (tag): ITaxonomyTag => ({
        id: tag.id,
        key: tag.key ?? "",
        label: tag.label ?? "",
        namespace: tag.namespace as TTaxonomyTagNamespace | undefined,
        sortOrder: tag.sortOrder,
        parentId: tag.parentId,
        cropKind: tag.cropKind as TCropKind | null | undefined,
        variantAxis: tag.variantAxis,
        status: tag.status as TTaxonomyTagStatus | undefined,
      }),
    ),
  };
}

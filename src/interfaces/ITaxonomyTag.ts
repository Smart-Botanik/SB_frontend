export type TTaxonomyTagNamespace = "CROP" | "CROP_VARIANT" | "TOPIC" | "PRODUCT_USE";

export type TTaxonomyTagStatus = "ACTIVE" | "DEPRECATED";

export type TCropKind = "TOMATO" | "ZUCCHINI" | "EGGPLANT" | "CUCUMBER";

export interface ITaxonomyTag {
  id: string;
  scopeKey?: string;
  key: string;
  label: string;
  namespace?: TTaxonomyTagNamespace;
  sortOrder?: number;
  parentId?: string | null;
  cropKind?: TCropKind | null;
  variantAxis?: string | null;
  status?: TTaxonomyTagStatus;
}

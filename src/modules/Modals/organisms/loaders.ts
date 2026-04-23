import type { IBrand, IProduct } from "@/interfaces";

import type { UxBrandOption, UxProductOption } from "@growing/ui";

/**
 * Fetch functions contract for modal wrappers.
 * Wrappers own API hooks and map domain entities to UI options.
 */
export type LoadBrandsFn = (query: string) => Promise<void> | void;
export type LoadProductsFn = (query: string, brandId: string) => Promise<void> | void;

const CATEGORY_LABELS: Record<string, string> = {
  BREADER: "Breeder",
  FILTER: "Filter",
};

const toReadableLabel = (raw: string): string => {
  const normalized = raw.trim();
  const direct = CATEGORY_LABELS[normalized];
  if (direct) {
    return direct;
  }

  // Fallback for enum-like values: SOME_VALUE -> "Some Value"
  return normalized
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

export const mapBrandToUxOption = (brand: IBrand): UxBrandOption => ({
  id: brand.id,
  name: brand.name,
  subtitle: toReadableLabel(String(brand.category)),
  avatarUrl: brand.avatar?.url,
});

export const mapProductToUxOption = (product: IProduct): UxProductOption => ({
  id: product.id,
  name: product.name,
  subtitle: toReadableLabel(String(product.category)),
  avatarUrl: product.avatar?.url,
});

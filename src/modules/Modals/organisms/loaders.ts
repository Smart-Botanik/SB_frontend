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

export const mapProductToUxOption = (product: IProduct): UxProductOption => {
  const labelLine = formatPlantProductContentLabels(product).join(" · ");
  return {
    id: product.id,
    name: product.name,
    subtitle: labelLine || toReadableLabel(String(product.category)),
    avatarUrl: product.avatar?.url,
  };
};

/** Подзаголовок карточки выбранного сорта: бренд (метки — отдельными чипами). */
export const formatPlantProductSelectionSubtitle = (product: IProduct): string => {
  const brandName = product.brand?.name?.trim();
  if (brandName) {
    return brandName;
  }
  return toReadableLabel(String(product.category));
};

export const formatPlantProductContentLabels = (product: IProduct): string[] =>
  (product.taxonomyTags ?? [])
    .map(tag => tag.label.trim())
    .filter(Boolean);

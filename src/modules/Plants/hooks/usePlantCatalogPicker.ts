import { useEffect, useMemo, useState } from "react";

import {
  CROP_KIND_ROOT_KEYS,
  cropRoots,
  variantsUnderRoot,
  type FlatTaxonomyTag,
} from "@growing/contracts";

import type { UxCreateBatchProductsModalConfig } from "@growing/ui";

import type { IBrand, ITaxonomyTag, IProduct, TCropKind } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { CROP_KIND_TAXONOMY_OPTIONS } from "@/core/constants/contentTaxonomyLabels";
import { useRootMstStore } from "@/core/store-mst/provider";
import { useBrands } from "@/modules/Brands";
import { PLANT_VARIETY_PICKER_LABELS } from "@/core/constants/plantVarietyPickerLabels";
import {
  formatPlantProductSelectionSubtitle,
  mapBrandToUxOption,
  mapProductToUxOption,
} from "@/modules/Modals/organisms/loaders";
import { useProducts } from "@/modules/Products";

function toFlat(tags: ITaxonomyTag[]): FlatTaxonomyTag[] {
  return tags.map(tag => ({
    id: tag.id,
    key: tag.key,
    namespace: tag.namespace ?? "TOPIC",
    label: tag.label,
    sortOrder: tag.sortOrder ?? 0,
    parentId: tag.parentId,
    cropKind: tag.cropKind,
    variantAxis: tag.variantAxis,
    status: tag.status,
  }));
}

function productMatchesTaxonomy(
  product: IProduct,
  cropKind: TCropKind | null,
  variantIds: string[],
): boolean {
  const taxonomyTags = product.taxonomyTags ?? [];
  if (!cropKind && variantIds.length === 0) {
    return true;
  }
  if (cropKind) {
    const rootKey = CROP_KIND_ROOT_KEYS[cropKind];
    const hasCrop = taxonomyTags.some(
      tag => tag.namespace === "CROP" && (tag.key === rootKey || tag.cropKind === cropKind),
    );
    if (!hasCrop) {
      return false;
    }
  }
  if (variantIds.length > 0) {
    const variantSet = new Set(variantIds);
    const hasVariant = taxonomyTags.some(tag => variantSet.has(tag.id));
    if (!hasVariant) {
      return false;
    }
  }
  return true;
}

/** Shared catalog picker state for plant create modals. */
export const usePlantCatalogPicker = (open: boolean) => {
  const catalog = useRootMstStore().catalog;
  const [productPickerQuery, setProductPickerQuery] = useState("");
  const [productPickerBrand, setProductPickerBrand] = useState<IBrand>();
  const [taxonomyCropKind, setTaxonomyCropKind] = useState<TCropKind | null>(null);
  const [taxonomyVariantIds, setTaxonomyVariantIds] = useState<string[]>([]);

  useEffect(() => {
    if (!open) {
      setProductPickerQuery("");
      setProductPickerBrand(undefined);
      setTaxonomyCropKind(null);
      setTaxonomyVariantIds([]);
      return;
    }
    void catalog.fetchTaxonomyTags();
  }, [open, catalog]);

  const {
    brands: catalogBrands = [],
    isLoading: isCatalogBrandsLoading,
    isLastPage: isCatalogBrandsLastPage,
    fetchNextPage: fetchNextCatalogBrandsPage,
  } = useBrands(productPickerQuery, EBrandCategory.BREADER);
  const {
    products: catalogProducts = [],
    isLoading: isCatalogProductsLoading,
    isLastPage: isCatalogProductsLastPage,
    fetchNextPage: fetchMoreCatalogProducts,
  } = useProducts(productPickerQuery, EProductCategory.SEED, productPickerBrand?.id ?? "");

  const taxonomyTagsFlat = useMemo(
    () => toFlat([...catalog.taxonomyTagsItems] as ITaxonomyTag[]),
    [catalog.taxonomyTagsItems],
  );

  const taxonomyCropOptions = useMemo(() => CROP_KIND_TAXONOMY_OPTIONS, []);

  const taxonomyVariantOptions = useMemo(() => {
    if (!taxonomyCropKind) {
      return [];
    }
    const root = cropRoots(taxonomyTagsFlat).find(tag => tag.cropKind === taxonomyCropKind);
    if (!root) {
      return [];
    }
    return variantsUnderRoot(taxonomyTagsFlat, root.id).map(tag => ({
      value: tag.id,
      label: tag.label,
    }));
  }, [taxonomyTagsFlat, taxonomyCropKind]);

  const filteredProducts = useMemo(
    () =>
      catalogProducts.filter(product =>
        productMatchesTaxonomy(product, taxonomyCropKind, taxonomyVariantIds),
      ),
    [catalogProducts, taxonomyCropKind, taxonomyVariantIds],
  );

  const productsModalConfig = useMemo<UxCreateBatchProductsModalConfig>(
    () => ({
      title: PLANT_VARIETY_PICKER_LABELS.modalTitle,
      brands: catalogBrands.map(mapBrandToUxOption),
      products: filteredProducts.map(mapProductToUxOption),
      isBrandsLoading: isCatalogBrandsLoading,
      isProductsLoading: isCatalogProductsLoading || catalog.taxonomyTagsUi.isLoading,
      canLoadMoreBrands: !isCatalogBrandsLastPage,
      canLoadMoreProducts: !isCatalogProductsLastPage,
      onSearchChange: setProductPickerQuery,
      onLoadMoreBrands: fetchNextCatalogBrandsPage,
      onLoadMoreProducts: fetchMoreCatalogProducts,
      onSelectBrand: brandId => {
        const brand = catalogBrands.find(b => b.id === brandId);
        if (brand) {
          setProductPickerBrand(brand);
        }
      },
    }),
    [
      catalogBrands,
      filteredProducts,
      isCatalogBrandsLoading,
      isCatalogProductsLoading,
      catalog.taxonomyTagsUi.isLoading,
      isCatalogBrandsLastPage,
      isCatalogProductsLastPage,
      fetchNextCatalogBrandsPage,
      fetchMoreCatalogProducts,
    ],
  );

  const productCardLabels = {
    emptyTitle: PLANT_VARIETY_PICKER_LABELS.emptyTitle,
    emptyHint: PLANT_VARIETY_PICKER_LABELS.emptyHint,
    choose: PLANT_VARIETY_PICKER_LABELS.choose,
    change: PLANT_VARIETY_PICKER_LABELS.change,
    clearAria: PLANT_VARIETY_PICKER_LABELS.clearAria,
  } as const;

  return {
    productsModalConfig,
    productCardLabels,
    catalogProducts: filteredProducts,
    taxonomyCropKind,
    setTaxonomyCropKind,
    taxonomyVariantIds,
    setTaxonomyVariantIds,
    taxonomyCropOptions,
    taxonomyVariantOptions,
  };
};

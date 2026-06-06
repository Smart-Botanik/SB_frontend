import { useEffect, useMemo, useState } from "react";

import type { UxCreateBatchProductsModalConfig } from "@growing/ui";

import type { IBrand } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { PLANT_VARIETY_PICKER_LABELS } from "@/core/constants/plantVarietyPickerLabels";
import {
  mapBrandToUxOption,
  mapProductToUxOption,
} from "@/modules/Modals/organisms/loaders";
import { useBrands } from "@/modules/Brands";
import { useProducts } from "@/modules/Products";

/** Shared catalog picker state for plant create modals. */
export const usePlantCatalogPicker = (open: boolean) => {
  const [productPickerQuery, setProductPickerQuery] = useState("");
  const [productPickerBrand, setProductPickerBrand] = useState<IBrand>();

  useEffect(() => {
    if (!open) {
      setProductPickerQuery("");
      setProductPickerBrand(undefined);
    }
  }, [open]);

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

  const productsModalConfig = useMemo<UxCreateBatchProductsModalConfig>(
    () => ({
      title: PLANT_VARIETY_PICKER_LABELS.modalTitle,
      brands: catalogBrands.map(mapBrandToUxOption),
      products: catalogProducts.map(mapProductToUxOption),
      isBrandsLoading: isCatalogBrandsLoading,
      isProductsLoading: isCatalogProductsLoading,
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
      catalogProducts,
      isCatalogBrandsLoading,
      isCatalogProductsLoading,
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
    catalogProducts,
  };
};

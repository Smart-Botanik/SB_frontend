import { useEffect, useMemo, useState } from "react";

import type { UxCreateBatchProductsModalConfig } from "@growing/ui";

import type { IBrand } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useBrands } from "@/modules/Brands";
import { mapBrandToUxOption, mapProductToUxOption } from "@/modules/Modals/organisms/loaders";
import { useProducts } from "@/modules/Products";

/** Catalog picker for nutrient rows in watering forms. */
export const useWateringCatalogPicker = (enabled: boolean) => {
  const [productPickerQuery, setProductPickerQuery] = useState("");
  const [productPickerBrand, setProductPickerBrand] = useState<IBrand>();

  useEffect(() => {
    if (!enabled) {
      setProductPickerQuery("");
      setProductPickerBrand(undefined);
    }
  }, [enabled]);

  const {
    brands: catalogBrands = [],
    isLoading: isCatalogBrandsLoading,
    isLastPage: isCatalogBrandsLastPage,
    fetchNextPage: fetchNextCatalogBrandsPage,
  } = useBrands(productPickerQuery, EBrandCategory.NUTRIENT);
  const {
    products: catalogProducts = [],
    isLoading: isCatalogProductsLoading,
    isLastPage: isCatalogProductsLastPage,
    fetchNextPage: fetchMoreCatalogProducts,
  } = useProducts(
    productPickerQuery,
    EProductCategory.NUTRIENT,
    productPickerBrand?.id ?? "",
  );

  const productsModalConfig = useMemo<UxCreateBatchProductsModalConfig>(
    () => ({
      title: "Выбрать удобрение",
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
        const brand = catalogBrands.find(item => item.id === brandId);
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
    emptyTitle: "Удобрение не выбрано",
    emptyHint: "Выберите продукт из каталога",
    choose: "Выбрать",
    change: "Сменить",
    clearAria: "Сбросить удобрение",
  } as const;

  return {
    productsModalConfig,
    productCardLabels,
  };
};

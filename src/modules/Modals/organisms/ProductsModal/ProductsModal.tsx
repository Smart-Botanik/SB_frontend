import React from "react";

import { UxProductsModalPresentation } from "@growing/ui";

import type { IBrand, IProduct } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useBrands } from "@/modules/Brands";
import { useProducts } from "@/modules/Products";

import { mapBrandToUxOption, mapProductToUxOption } from "../loaders";

interface IProductsModalProps {
  brandCategory: EBrandCategory;
  productCategory: EProductCategory;
  title: string;
  open: boolean;

  onSelect?: (item: IProduct) => void;
  onCancel: () => void;
}

export const ProductsModal: React.FC<IProductsModalProps> = ({
  brandCategory,
  productCategory,
  title,
  open,

  onSelect = () => void 0,
  onCancel,
}) => {
  const [query, setQuery] = React.useState("");
  const [selectedBrand, setSelectedBrand] = React.useState<IBrand>();
  const { brands = [], isLoading: isBrandsLoading, isLastPage: isBrandsLastPage, fetchNextPage } = useBrands(
    query,
    brandCategory
  );
  const {
    products = [],
    isLoading: isProductsLoading,
    isLastPage: isProductsLastPage,
    fetchNextPage: fetchMoreProducts,
  } = useProducts(query, productCategory, selectedBrand?.id ?? "");

  const brandOptions = brands.map(mapBrandToUxOption);
  const productOptions = products.map(mapProductToUxOption);

  return (
    <UxProductsModalPresentation
      open={open}
      title={title}
      onClose={onCancel}
      brands={brandOptions}
      products={productOptions}
      isBrandsLoading={isBrandsLoading}
      isProductsLoading={isProductsLoading}
      canLoadMoreBrands={!isBrandsLastPage}
      canLoadMoreProducts={!isProductsLastPage}
      onSearchChange={setQuery}
      onLoadMoreBrands={fetchNextPage}
      onLoadMoreProducts={fetchMoreProducts}
      onSelectBrand={brandId => {
        const brand = brands.find(item => item.id === brandId);
        if (brand) {
          setSelectedBrand(brand);
        }
      }}
      onSelectProduct={productId => {
        const product = products.find(item => item.id === productId);
        if (product) {
          onSelect(product);
        }
      }}
    />
  );
};

import React from "react";

import { UxBrandsModalPresentation } from "@growing/ui";

import type { IBrand } from "@/interfaces";

import { EBrandCategory } from "@/core/enums";
import { useBrands } from "@/modules/Brands";

import { mapBrandToUxOption } from "../loaders";

interface IBrandsModalProps {
  category: EBrandCategory;
  title: string;
  open: boolean;
  onSelect?: (item: IBrand) => void;
  onCancel: () => void;
}

export const BrandsModal: React.FC<IBrandsModalProps> = ({
  category,
  title,
  open,
  onSelect = () => void 0,
  onCancel,
}) => {
  const [query, setQuery] = React.useState("");
  const { brands = [], isLoading, isLastPage, fetchNextPage } = useBrands(query, category);

  const options = brands.map(mapBrandToUxOption);

  return (
    <UxBrandsModalPresentation
      open={open}
      title={title}
      brands={options}
      isLoading={isLoading}
      canLoadMore={!isLastPage}
      onSearchChange={setQuery}
      onLoadMore={fetchNextPage}
      onClose={onCancel}
      onSelectBrand={brandId => {
        const brand = brands.find(item => item.id === brandId);
        if (brand) {
          onSelect(brand);
        }
      }}
    />
  );
};

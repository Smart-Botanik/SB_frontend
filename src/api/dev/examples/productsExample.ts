import type { IProduct, IProductPreview } from "@/interfaces";

import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";

export const generateProduct = (sectionItem: Partial<IProduct> = {}) => ({
  id: "product-section-id-1",
  name: "AK Auto",
  brand_id: "brand_id-1",
  brand_name: "Product Seeds",
  ...sectionItem,
});

export const generateProductPreview = (
  fields: Partial<IProductPreview> = {}
) => {
  return {
    id: "product-preview-id-1",
    name: "Product Name",
    brand: {
      // avatar: seedBankMock,
      title: "Brand Name",
    },
    ...fields,
  };
};

export const generateProducts = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateProduct({
      id: `product-id-${i}`,
    })
  );
};

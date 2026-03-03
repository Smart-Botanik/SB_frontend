import type { IProduct } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";

export const generateProduct = (sectionItem: Partial<IProduct> = {}): IProduct => ({
  id: "product-section-id-1",
  name: "Помидоры F1",
  avatar: { url: "https://example.com/avatar.png" },
  brand: {
    id: "brand-id-1",
    name: "Сельские семена",
    category: EBrandCategory.BREADER,
    avatar: { url: "https://example.com/brand-avatar.png" },
  },
  category: EProductCategory.SEED,
  ...sectionItem,
});

export const generateProductPreview = (fields: Partial<IProduct> = {}) => {
  return generateProduct(fields);
};

export const generateProducts = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateProduct({
      id: `product-id-${i}`,
    })
  );
};

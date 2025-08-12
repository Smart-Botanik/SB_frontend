import type { IProduct } from "@/interfaces";

import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";

export const generateProduct = (sectionItem: Partial<IProduct>) => ({
  id: "product-section-id-1",
  name: "Product Seeds - AK Auto",
  avatar: seedBankMock,
  ...sectionItem,
});

export const generateProducts = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateProduct({
      id: `product-id-${i}`,
    })
  );
};

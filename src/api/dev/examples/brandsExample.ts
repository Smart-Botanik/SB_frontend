import type { IBrand } from "@/interfaces";

import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";

export const generateBrand = (brand: Partial<IBrand> = {}) => ({
  id: "brand-id-1",
  name: "Seeds Brand",
  avatar: seedBankMock,
  ...brand,
});

export const generateBrands = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateBrand({
      id: `diary-id-${i}`,
    })
  );
};


import type { IBrand } from "@/interfaces";

import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";
import { EBrandCategory, EProductCategory } from "@/core/enums";

const avatarMocks: Record<string, string> = {
  [EBrandCategory.BREADER]: seedBankMock,
  [EProductCategory.SEED]: seedBankMock, // Fallback
};

export const generateSeedBrand = (brand: Partial<IBrand> = {}): IBrand => ({
  id: "brand-id-1",
  name: "Seeds Brand",
  avatar: {
    url: avatarMocks[brand.category || ""] || avatarMocks[EBrandCategory.BREADER]
  },
  category: EBrandCategory.BREADER,
  ...brand,
});

export const generateSeedBrands = (length = 1, category?: EBrandCategory) => {
  return Array.from({ length }).map((_, i) =>
    generateSeedBrand({
      category,
      id: `diary-id-${i}`,
    })
  );
};

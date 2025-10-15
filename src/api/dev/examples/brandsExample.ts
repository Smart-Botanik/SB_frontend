
import type { IBrand } from "@/interfaces";

import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";
import { EProductCategory } from "@/enums";

const avatarMocks: Record<string, string> = {
  [EProductCategory.SEED]: seedBankMock,
};

export const generateSeedBrand = (brand: Partial<IBrand> = {}) => ({
  id: "brand-id-1",
  name: "Seeds Brand",
  avatar:
    avatarMocks[brand.category || ""] || avatarMocks[EProductCategory.SEED],
  category: EProductCategory.SEED,
  ...brand,
});

export const generateSeedBrands = (length = 1, category?: EProductCategory) => {
  return Array.from({ length }).map((_, i) =>
    generateSeedBrand({
      category,
      id: `diary-id-${i}`,
    })
  );
};

import { brandsService } from "@/services";

export const useBrandAvatar = () => {
  const getAvatar = (brand_id: string) => {
    return brandsService.getBrandAvatar(brand_id);
  };
};

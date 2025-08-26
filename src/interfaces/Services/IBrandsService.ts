import type { IBrand, IReadBrandsDto } from "../IBrand";

export interface IBrandsService {
  getBrandAvatar: (brand_id: string) => Promise<string>;
  getBrands: (data: IReadBrandsDto) => Promise<IBrand[]>;
}

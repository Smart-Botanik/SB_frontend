import type { IBrand, IReadBrandsDto } from "../IBrand";

export interface IBrandsService {
  getBrands: (data: IReadBrandsDto) => Promise<IBrand[]>;
}

import type { IPagination } from "../IApi";
import type { IProduct, IProductPreview, IReadProductsDto } from "../IProduct";

export interface IProductsService {
  getProductPreview: (productId: string) => Promise<IProductPreview>;
  getProducts: (data: IReadProductsDto, pagination: IPagination) => Promise<IProduct[]>;
}

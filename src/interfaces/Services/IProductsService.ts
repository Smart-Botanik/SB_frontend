import type { IPagination } from "../IApi";
import type { IProduct, IReadProductsRequestDto } from "../IProduct";

export interface IProductsService {
  getProductPreview: (productId: string) => Promise<IProduct>;
  getProducts: (data: IReadProductsRequestDto, pagination: IPagination) => Promise<IProduct[]>;
}

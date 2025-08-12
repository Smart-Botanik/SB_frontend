import type { IPagination } from "./IPagination";
import type { IProduct, IReadProductsDto } from "./IProduct";

export interface IProductsService {
  getProducts: (
    data: IReadProductsDto,
    pagination: IPagination
  ) => Promise<IProduct[]>;
}

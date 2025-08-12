import { PRODUCTS_API_URL } from "@/urls";
import { authTransport } from "../authTransport";

import type { IProductsService, IProduct } from "@/interfaces";

export const productsService: IProductsService = {
  getProducts: (data) => {
    const params = new URLSearchParams(Object.entries(data));

    return authTransport.get<IProduct[]>(`${PRODUCTS_API_URL}?${params}`);
  },
};

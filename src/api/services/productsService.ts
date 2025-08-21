import { PRODUCTS_API_URL } from "@/urls";
import { buildUpProductPreviewApiUrl } from "@/utils";

import { authTransport } from "../authTransport";

import type { IProductsService, IProduct, IProductPreview } from "@/interfaces";

export const productsService: IProductsService = {
  getProductPreview: (productId) => {
    return authTransport.get<IProductPreview>(
      buildUpProductPreviewApiUrl(productId)
    );
  },
  getProducts: (data) => {
    const params = new URLSearchParams(Object.entries(data));

    return authTransport.get<IProduct[]>(`${PRODUCTS_API_URL}?${params}`);
  },
};

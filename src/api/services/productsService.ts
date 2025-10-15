import { gql } from "graphql-request";

import { GRAPHQL_URL, PRODUCTS_API_URL } from "@/urls";


import { authTransport } from "../authTransport";

import type { IProductsService, IProduct, IProductPreview } from "@/interfaces";

import { buildUpProductPreviewApiUrl } from "@/utils";

const PRODUCTS_QUERY = gql`
  query GetProducts($start: Int!, $limit: Int!) {
    products(start: $start, limit: $limit) {
      id
      name
    }
  }
`;

export const productsService: IProductsService = {
  getProductPreview: (productId) => {
    return authTransport.get<IProductPreview>(
      buildUpProductPreviewApiUrl(productId)
    );
  },
  getProducts: (data, pagination) => {
    // pagination.
    const params = new URLSearchParams(Object.entries(data));

    //   const result = await authTransport.post(
    //   GRAPHQL_URL,
    //   PRODUCTS_QUERY,
    //   { start: pagination.start, limit: pagination.limit }
    // );

    return authTransport.get<IProduct[]>(`${PRODUCTS_API_URL}?${params}`);
  },
};

import { BRANDS_API_URL } from "@/urls";

import { authTransport } from "../authTransport";

import type { IBrand, IBrandsService } from "@/interfaces";

import { buildUpBrandApiUrl } from "@/utils";

const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));

export const brandsService: IBrandsService = {
  getBrandAvatar: async (brand_id) => {
    return authTransport.get<string>(buildUpBrandApiUrl(brand_id));
  },
  getBrands: async (data) => {
    const params = new URLSearchParams(Object.entries(data)).toString();

    console.log("data, params", data, params, params.toString());

    await wait();

    return authTransport.get<IBrand[]>(
      `${BRANDS_API_URL}?${params.toString()}`
    );
  },
};

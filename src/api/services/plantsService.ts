import { authTransport } from "@/api";

import { buildUpProductPreviewApiUrl } from "@/utils";

import type { IPlantPreview, IPlantsService } from "@/interfaces";

export const plantsService: IPlantsService = {
  getPlantPreview: (plantId) => {
    return authTransport.get<IPlantPreview>(
      buildUpProductPreviewApiUrl(plantId)
    );
  },
};

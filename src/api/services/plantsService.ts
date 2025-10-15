import type { IPlantPreview, IPlantsService } from "@/interfaces";

import { authTransport } from "@/api";
import { buildUpProductPreviewApiUrl } from "@/utils";

export const plantsService: IPlantsService = {
  getPlantPreview: (plantId) => {
    return authTransport.get<IPlantPreview>(
      buildUpProductPreviewApiUrl(plantId)
    );
  },
};

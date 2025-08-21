import type { IPlantPreview } from "../IPlant";

export interface IPlantsService {
  getPlantPreview: (plantId: string) => Promise<IPlantPreview>;
}

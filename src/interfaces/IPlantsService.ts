import type { IPlant, ICreatePlantDto } from "./IPlant";

export interface IPlantsService {
  createPlant: (data: ICreatePlantDto) => Promise<IPlant>;
  readPlants: () => Promise<IPlant[]>;
  readPlant: (plantId?: string) => Promise<IPlant>;
  updatePlant: (data: IPlant) => Promise<IPlant>;
  deletePlant: (plantId?: string) => Promise<void>;
  exportPlant: (plantId: string) => Promise<void>;
}

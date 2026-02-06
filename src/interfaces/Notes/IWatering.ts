import type { INutrientItem, INutrientItemDto } from "../INutrient";
import type { IVolumeRecord, TPhRecord, TTdsRecord } from "../Records";

export interface ISolution {
  ph?: TPhRecord;
  tds?: TTdsRecord;
  volume?: IVolumeRecord;
}

export interface IWateringItem {
  id: string;
  createdAt: string;
  // ex: 00:00 AM
  createdTime: string;
  nutrients: INutrientItem[];
  solution: ISolution;
  drainage: ISolution;
}

export interface IWateringItemDto extends Omit<IWateringItem, "nutrients"> {
  nutrients: INutrientItemDto[];
}

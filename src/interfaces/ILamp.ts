import { ELampType } from "@/core/enums";

import type { IProduct } from "./IProduct";

export interface ILampData {
  power: number;
  type: ELampType;
}

// export type ILamp = IProduct<ILampData>

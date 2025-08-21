import type { IProduct } from "./IProduct";

import { ELampType } from "../enums";

export interface ILampData {
  power: number;
  type: ELampType;
}

export interface ILamp extends IProduct<ILampData> {}

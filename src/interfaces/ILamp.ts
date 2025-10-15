import { ELampType } from "../enums";

import type { IProduct } from "./IProduct";


export interface ILampData {
  power: number;
  type: ELampType;
}

export interface ILamp extends IProduct<ILampData> {}

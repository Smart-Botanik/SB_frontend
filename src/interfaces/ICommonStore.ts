import { ELengthUnit, ETdsUnit, ETemperatureUnit, EVolumeUnit } from "@/core/enums";

export interface ICommonStore {
  volumeUnit: EVolumeUnit;
  temperatureUnit: ETemperatureUnit;
  lengthUnit: ELengthUnit;
  tdsUnit: ETdsUnit;
  nutrientVolumeUnit: EVolumeUnit;
}

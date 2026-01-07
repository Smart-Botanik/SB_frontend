import { GALLON, INCH, TDS_TO_PPM } from "@/core/constants";
import { ELengthUnit, ETdsUnit, ETemperatureUnit, EVolumeUnit } from "@/core/enums";


export const transformTemperatureUnits = (
  value: number,
  transformTo: ETemperatureUnit
) => {
  if (transformTo === ETemperatureUnit.C) {
    return Math.ceil((value - 32) * (5 / 9));
  }

  if (transformTo === ETemperatureUnit.F) {
    return Math.ceil(value * (9 / 5) + 32);
  }

  return value;
};

export const transformVolume = (value: number, transformTo: EVolumeUnit) => {
  if (transformTo === EVolumeUnit.GAL) {
    return (value * GALLON).toFixed(2);
  }

  if (transformTo === EVolumeUnit.L) {
    return (value / GALLON).toFixed(2);
  }

  return value;
};

export const transformLength = (value: number, transformTo: ELengthUnit) => {
  if (transformTo === ELengthUnit.CM) {
    return (value * INCH).toFixed(2);
  }

  if (transformTo === ELengthUnit.INCH) {
    return (value / INCH).toFixed(2);
  }

  return value;
};

export const transformTds = (value: number, transformTo: ETdsUnit) => {
  if (transformTo === ETdsUnit.PPM) {
    return value * TDS_TO_PPM;
  }

  // EC временно отключен
  // if (transformTo === ETdsUnit.EC) {
  //   return value / TDS_TO_PPM;
  // }

  return value;
};

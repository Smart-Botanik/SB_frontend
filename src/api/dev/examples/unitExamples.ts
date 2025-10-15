import type { IRecord } from "@/interfaces";

import {
  EVolumeUnit,
  ETdsUnit,
  ELengthUnit,
  ENutrientUnit,
  ETemperatureUnit,
} from "@/enums/units";



export const generateRecord = <U = unknown>(
  record: Partial<IRecord<U>> = {}
): IRecord<U> => {
  return {
    value: 0,
    ...record,
  };
};

export const generateVolumeRecord = (
  record: Partial<IRecord<EVolumeUnit>> = {}
): IRecord<EVolumeUnit> =>
  generateRecord({
    value: 10,
    unit: EVolumeUnit.L,
    ...record,
  });

export const generateLengthRecord = (
  record: Partial<IRecord<ELengthUnit>> = {}
): IRecord<ELengthUnit> =>
  generateRecord({
    value: 10,
    unit: ELengthUnit.CM,
    ...record,
  });

export const generateTdsRecord = (
  record: Partial<IRecord<ETdsUnit>> = {}
): IRecord<ETdsUnit> =>
  generateRecord({
    value: 10,
    unit: ETdsUnit.ppm,
    ...record,
  });

// export const generateNutrientUnitRecord = (
//   record: Partial<IRecord<ENutrientUnit>> = {}
// ): IRecord<ENutrientUnit> =>
//   generateRecord({
//     value: 10,
//     unit: ENutrientUnit.ML,
//     ...record,
//   });

export const generateTemperatureRecord = (
  record: Partial<IRecord<ETemperatureUnit>> = {}
): IRecord<ETemperatureUnit> =>
  generateRecord({
    value: 10,
    unit: ETemperatureUnit.C,
    ...record,
  });

import { types } from "mobx-state-tree";
import type { Instance } from "mobx-state-tree";

import { ELengthUnit, ETdsUnit, ETemperatureUnit, EVolumeUnit } from "@/core/enums";

import { buildPreferencesInitialState, persistPreferences } from "./preferencesPersist";

export const PreferencesStore = types
  .model("PreferencesStore", {
    nutrientVolumeUnit: types.optional(
      types.enumeration<EVolumeUnit>("NutrientVolumeUnit", Object.values(EVolumeUnit)),
      EVolumeUnit.L,
    ),
    volumeUnit: types.optional(
      types.enumeration<EVolumeUnit>("VolumeUnit", Object.values(EVolumeUnit)),
      EVolumeUnit.L,
    ),
    temperatureUnit: types.optional(
      types.enumeration<ETemperatureUnit>("TemperatureUnit", Object.values(ETemperatureUnit)),
      ETemperatureUnit.C,
    ),
    lengthUnit: types.optional(
      types.enumeration<ELengthUnit>("LengthUnit", Object.values(ELengthUnit)),
      ELengthUnit.CM,
    ),
    tdsUnit: types.optional(
      types.enumeration<ETdsUnit>("TdsUnit", Object.values(ETdsUnit)),
      ETdsUnit.PPM,
    ),
  })
  .actions(self => {
    const persist = () => {
      persistPreferences({
        nutrientVolumeUnit: self.nutrientVolumeUnit,
        volumeUnit: self.volumeUnit,
        temperatureUnit: self.temperatureUnit,
        lengthUnit: self.lengthUnit,
        tdsUnit: self.tdsUnit,
      });
    };

    return {
      setNutritionVolumeUnit(value: EVolumeUnit) {
        self.nutrientVolumeUnit = value;
        persist();
      },
      setVolumeUnit(value: EVolumeUnit) {
        self.volumeUnit = value;
        persist();
      },
      setTemperatureUnit(value: ETemperatureUnit) {
        self.temperatureUnit = value;
        persist();
      },
      setLengthUnit(value: ELengthUnit) {
        self.lengthUnit = value;
        persist();
      },
      setTdsUnit(value: ETdsUnit) {
        self.tdsUnit = value;
        persist();
      },
    };
  });

export type TPreferencesStore = Instance<typeof PreferencesStore>;

export const defaultPreferencesSnapshot = buildPreferencesInitialState();

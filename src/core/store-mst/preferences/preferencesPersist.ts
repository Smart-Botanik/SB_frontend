import { ELengthUnit, ETdsUnit, ETemperatureUnit, EVolumeUnit } from "@/core/enums";

import type { ICommonStore } from "@/interfaces";

const PREFS_STORAGE_KEY = "growing-app:prefs:units";

const defaultPreferences: ICommonStore = {
  nutrientVolumeUnit: EVolumeUnit.L,
  volumeUnit: EVolumeUnit.L,
  temperatureUnit: ETemperatureUnit.C,
  lengthUnit: ELengthUnit.CM,
  tdsUnit: ETdsUnit.PPM,
};

export function loadPersistedPreferences(): Partial<ICommonStore> {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw) as Partial<ICommonStore>;
    return parsed ?? {};
  } catch {
    return {};
  }
}

export function persistPreferences(preferences: ICommonStore): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // ignore quota / private mode
  }
}

export function buildPreferencesInitialState(): ICommonStore {
  return {
    ...defaultPreferences,
    ...loadPersistedPreferences(),
  };
}

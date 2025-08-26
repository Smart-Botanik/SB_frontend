import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { ELengthUnit, ETdsUnit, ETemperatureUnit, EVolumeUnit } from "../enums";

import type { ICommonStore } from "@/interfaces";

const initialState: ICommonStore = {
  nutrientVolumeUnit: EVolumeUnit.L,
  volumeUnit: EVolumeUnit.L,
  temperatureUnit: ETemperatureUnit.C,
  lengthUnit: ELengthUnit.CM,
  tdsUnit: ETdsUnit.PPM,
};

export const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {
    setNutritionVolumeUnit: (state, action: PayloadAction<EVolumeUnit>) => {
      state.nutrientVolumeUnit = action.payload;
    },
    setVolumeUnit: (state, action: PayloadAction<EVolumeUnit>) => {
      state.volumeUnit = action.payload;
    },
    setTemperatureUnit: (state, action: PayloadAction<ETemperatureUnit>) => {
      state.temperatureUnit = action.payload;
    },
    setLengthUnit: (state, action: PayloadAction<ELengthUnit>) => {
      state.lengthUnit = action.payload;
    },
    setTdsUnit: (state, action: PayloadAction<ETdsUnit>) => {
      state.tdsUnit = action.payload;
    },
  },
});

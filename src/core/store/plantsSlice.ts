import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { IPlantsStoreState } from "@/interfaces/IPlantsStore";

const initialState: IPlantsStoreState = {
  deletePlantId: null,
};

export const plantsSlice = createSlice({
  name: "plants",
  initialState,
  reducers: {
    setDeletePlantId: (state, action: PayloadAction<string | null>) => {
      state.deletePlantId = action.payload;
    },
  },
});

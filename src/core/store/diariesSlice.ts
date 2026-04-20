import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { IDiariesStoreState } from "@/interfaces/IStore";

import { ELoadingState } from "@/core/enums";

const initialState: IDiariesStoreState = {
  deleteDiaryId: null,
  exportingDiary: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
};

export const diariesSlice = createSlice({
  name: "diaries",
  initialState,
  reducers: {
    setDeleteDiaryId: (state, action: PayloadAction<string | null>) => {
      state.deleteDiaryId = action.payload;
    },
  },
});

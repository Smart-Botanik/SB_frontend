import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { ELoadingState } from "@/core/enums";
import type { IDiariesStoreState } from "@/interfaces/IStore";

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

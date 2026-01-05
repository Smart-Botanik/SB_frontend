import { createSlice, createAsyncThunk, createAction } from "@reduxjs/toolkit";

import type { IDeleteNoteDto, IDiariesStoreState } from "@/interfaces";

import { ELoadingState } from "@/enums";

const initialState: IDiariesStoreState = {
  items: [],
  exportingDiary: {
    status: ELoadingState.IDLE,
  },
  deletingDiaryId: null,
};

export const exportPlant = createAsyncThunk("plants/exportPlant", async () => {
  try {
    // await plantsService.exportPlant(plantId);
  } catch (e) {}
});

export const deleteNote = createAsyncThunk("plants/deleteNote", async () => {
  try {
    // return await plantsService.deleteNote(plantId, noteId);
  } catch (e) {}
});

export const resetDeletingDiaryIdAction = createAction("plants/resetDeletingPlantId");
export const setDeletingDiaryIdAction = createAction<string | null>("plants/setDeletingPlantId");

export const diariesSlice = createSlice({
  name: "diaries",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(resetDeletingDiaryIdAction, state => {
        state.deletingDiaryId = null;
      })
      .addCase(setDeletingDiaryIdAction, (state, action) => {
        state.deletingDiaryId = action.payload;
      })
      .addCase(exportPlant.pending, (state, action) => {
        state.exportingDiary.status = ELoadingState.PENDING;
      })
      .addCase(exportPlant.fulfilled, (state, action) => {
        state.exportingDiary.status = ELoadingState.SUCCEEDED;
      });
  },
});

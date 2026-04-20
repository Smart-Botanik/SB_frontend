import { createSlice } from "@reduxjs/toolkit";

import type { IUserStoreState } from "@/interfaces";

import { ELoadingState } from "@/core/enums";

const initialState: IUserStoreState = {
  userData: null,

  editing: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
  creating: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
  logging: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUser: state => {
      state.userData = null;
    },
    setUser: (state, action) => {
      state.userData = action.payload;
    },
    setCreating: (state, action) => {
      state.creating = { ...state.creating, ...action.payload };
    },
    setEditing: (state, action) => {
      state.editing = { ...state.editing, ...action.payload };
    },
  },
  extraReducers: builder => {
    builder;
  },
});

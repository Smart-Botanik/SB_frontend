import { createSlice } from "@reduxjs/toolkit";

import type { ICommonTagsStore } from "@/interfaces/IStore";

const initialState: ICommonTagsStore = {};

export const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {},
  extraReducers: (builder) => {},
});

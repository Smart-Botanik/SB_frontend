import { configureStore } from "@reduxjs/toolkit";

import { commonSlice } from "./commonSlice";
import { plantsSlice } from "./plantsSlice";
import { userSlice } from "./userSlice";
import { plantsApi } from "../api";

export const store = configureStore({
  reducer: {
    [commonSlice.reducerPath]: commonSlice.reducer,
    [plantsSlice.reducerPath]: plantsSlice.reducer,
    [userSlice.reducerPath]: userSlice.reducer,
    // user: persistedUserReducer,
    // переработать теги
    // plantTags: plantTagsSlice.reducer,
    // commonTags: commonTagsSlice.reducer,
    // [plantsApi.reducerPath]: plantsApi.reducer,
    [plantsApi.reducerPath]: plantsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(plantsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

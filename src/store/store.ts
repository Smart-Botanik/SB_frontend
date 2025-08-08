import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { commonSlice } from "./commonSlice";
import { plantsSlice } from "./plantsSlice";
import { userSlice } from "./userSlice";
import { plantsApi } from "@/api";

const persistedUserReducer = persistReducer(
  {
    key: "userReducer",
    whitelist: ["userData"],
    storage,
  },
  userSlice.reducer
);

export const store = configureStore({
  reducer: {
    [commonSlice.reducerPath]: commonSlice.reducer,
    [plantsSlice.reducerPath]: plantsSlice.reducer,
    [userSlice.reducerPath]: persistedUserReducer,
    [plantsApi.reducerPath]: plantsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(plantsApi.middleware),
});
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

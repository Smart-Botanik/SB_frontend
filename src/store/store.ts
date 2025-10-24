import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { commonSlice } from "./commonSlice";
import { diariesSlice } from "./diariesSlice";
import { userSlice } from "./userSlice";

import { api } from "@/api";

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
    [diariesSlice.reducerPath]: diariesSlice.reducer,
    [userSlice.reducerPath]: persistedUserReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(api.middleware),
});
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

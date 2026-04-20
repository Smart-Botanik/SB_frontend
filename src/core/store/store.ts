import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { commonSlice } from "./commonSlice";
import { diariesSlice } from "./diariesSlice";
import { plantsSlice } from "./plantsSlice";
import { userSlice } from "./userSlice";

import { api } from "@/core/api";
import { apiStrapi } from "@/core/api/apiStrapi";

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
    [userSlice.reducerPath]: persistedUserReducer,
    [diariesSlice.reducerPath]: diariesSlice.reducer,
    [plantsSlice.reducerPath]: plantsSlice.reducer,
    [api.reducerPath]: api.reducer,
    [apiStrapi.reducerPath]: apiStrapi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(api.middleware, apiStrapi.middleware),
});
export const persistor = persistStore(store);

export type TRootState = ReturnType<typeof store.getState>;
export type TAppDispatch = typeof store.dispatch;

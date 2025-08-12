import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { commonSlice } from "./commonSlice";
import { diariesSlice } from "./diariesSlice";
import { userSlice } from "./userSlice";
import { diariesApi, brandsApi, productsApi } from "@/api";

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
    [diariesApi.reducerPath]: diariesApi.reducer,
    [brandsApi.reducerPath]: brandsApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .concat(diariesApi.middleware)
      .concat(brandsApi.middleware)
      .concat(productsApi.middleware),
});
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { commonSlice } from "./commonSlice";
import { diariesSlice } from "./diariesSlice";
import { userSlice } from "./userSlice";
import {
  brandsApi,
  brandsApiGrphql,
  diariesApi,
  notesApi,
  plantsApi,
  productsApi,
  productsGrphqlApi,
  tagsApi,
} from "@/api";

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
    [brandsApi.reducerPath]: brandsApi.reducer,
    [diariesApi.reducerPath]: diariesApi.reducer,
    [plantsApi.reducerPath]: plantsApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [notesApi.reducerPath]: notesApi.reducer,
    [tagsApi.reducerPath]: tagsApi.reducer,
    [productsGrphqlApi.reducerPath]: productsGrphqlApi.reducer,
    [brandsApiGrphql.reducerPath]: brandsApiGrphql.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .concat(brandsApi.middleware)
      .concat(diariesApi.middleware)
      .concat(plantsApi.middleware)
      .concat(productsApi.middleware)
      .concat(notesApi.middleware)
      .concat(tagsApi.middleware)
      .concat(productsGrphqlApi.middleware)
      .concat(brandsApiGrphql.middleware),
});
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

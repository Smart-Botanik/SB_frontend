import { createApi } from "@reduxjs/toolkit/query/react";

import { prepareBaseQuery } from "./utils";

export const api = createApi({
  reducerPath: "api",
  baseQuery: prepareBaseQuery,
  tagTypes: [
    "Note",
    "LastNote",
    "Diary",
    "DiaryPreview",
    "PlantGroup",
    "Plant",
    "PlantEvent",
    "Tag",
    "Location",
    "ActionPathRegistry",
    "NestTag",
    "NestEvent",
  ],
  endpoints: () => ({}),
});

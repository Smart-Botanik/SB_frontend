import { createApi } from "@reduxjs/toolkit/query/react";

import { createPrepareBaseQuery } from "./utils";

import { backendUrls } from "@/core/routing/routes";

export const apiStrapi = createApi({
  reducerPath: "apiStrapi",
  baseQuery: createPrepareBaseQuery(backendUrls.graphqlStrapi),
  tagTypes: ["Note", "LastNote", "Diary", "DiaryPreview", "Plant", "PlantEvent", "Tag", "Location"],
  endpoints: () => ({}),
});

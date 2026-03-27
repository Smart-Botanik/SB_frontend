import { createApi } from "@reduxjs/toolkit/query/react";

import { backendUrls } from "@/core/routing/routes";
import { createPrepareBaseQuery } from "./utils";

export const apiStrapi = createApi({
  reducerPath: "apiStrapi",
  baseQuery: createPrepareBaseQuery(backendUrls.graphqlStrapi),
  tagTypes: ["Note", "LastNote", "Diary", "DiaryPreview", "Plant", "PlantEvent", "Tag", "Location"],
  endpoints: () => ({}),
});

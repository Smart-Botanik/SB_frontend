import { createApi } from "@reduxjs/toolkit/query/react";

import { prepareBaseQuery } from "./utils";

export const api = createApi({
  reducerPath: "api",
  baseQuery: prepareBaseQuery,
  endpoints: () => ({}),
});

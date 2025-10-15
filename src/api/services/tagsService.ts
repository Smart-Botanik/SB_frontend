import { TAGS_URL_API_URL } from "@/urls";

import { authTransport } from "../authTransport";


import type { ITagService } from "@/interfaces";

const wait = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

export const tagsService: ITagService = {
  getTags: async () => {
    // await wait(100000);
    return authTransport.get(TAGS_URL_API_URL);
  },
};

import { generateTag, generateTags } from "./tagExamples";
// import { noteExample } from "./noteExamples";

import type { IDiary } from "@/interfaces";

export const generateDiary = (diary: Partial<IDiary> = {}) => ({
  id: "diary-id-1",
  title: "diary-title-1",
  created: "10.10.23",
  tags: [generateTag()],
  description: "diary description",
  // notes: [noteExample],
  ...diary,
});

export const generateDiaries = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateDiary({
      id: `diary-id-${i}`,
      title: `diary-title-${i}`,
      tags: generateTags(10, `tag-id-${i}`),
    })
  );
};

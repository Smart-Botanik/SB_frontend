import { generateTag, generateTags } from "./tagExamples";
// import { noteExample } from "./noteExamples";

import type { IPlant } from "@/interfaces";

export const generatePlant = (plant: Partial<IPlant> = {}) => ({
  id: "plant-id-1",
  title: "plant-title-1",
  created: "10.10.23",
  tags: [generateTag()],
  description: "plant description",
  // notes: [noteExample],
  ...plant,
});

export const generatePlants = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generatePlant({
      id: `plant-id-${i}`,
      title: `plant-title-${i}`,
      tags: generateTags(10, `tag-id-${i}`),
    })
  );
};

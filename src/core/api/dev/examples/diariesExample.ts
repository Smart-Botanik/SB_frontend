import { generateNotes } from "./notesExamples";
import { generateProduct } from "./productsExample";
import { generatePlantPreview } from "./plantsExamples";

import type { IDiary, IDiaryPreview } from "@/interfaces";

export const generateDiaryData = (diaryData: Partial<IDiary>) => ({
  id: "diary-id-1",
  title: "diary-title-1",
  createdAt: "10.10.23",
  description: "diary description",
  ...diaryData,
});

export const generateDiaryPreview = (diary: Partial<IDiaryPreview> = {}) =>
  generateDiaryData({
    id: "diary-id-1",
    plants: [],
    ...diary,
  });

export const generateDiary = (diary: Partial<IDiary> = {}) =>
  generateDiaryData({
    plants: [generatePlantPreview({})],
    // vegetationLamps: [generateProduct({})],
    // bloomLamps: [generateProduct({})],
    // ventilationFans: [generateProduct({})],
    // airConditioners: [generateProduct({})],
    // airFilters: [generateProduct({})],

    ...diary,
  });

export const generateDiariesPreviews = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateDiaryPreview({
      id: `diary-id-${i}`,
      title: `diary-title-${i}`,
    })
  );
};

import { generateNotes } from "./notesExamples";
import { generateProduct } from "./productsExample";

import type { IDiaryData, IDiary, IDiaryPreview } from "@/interfaces";

export const generateDiaryData = (diaryData: Partial<IDiaryData>) => ({
  id: "diary-id-1",
  title: "diary-title-1",
  created: "10.10.23",
  description: "diary description",
  ...diaryData,
});

export const generateDiaryPreview = (diary: Partial<IDiaryPreview> = {}) =>
  generateDiaryData({
    id: "diary-id-1",
    ...diary,
  });

export const generateDiary = (diary: Partial<IDiary> = {}) =>
  generateDiaryData({
    notes: generateNotes(20),
    plants: [generateProduct({})],
    // vegetationLamps: [generateProduct({})],
    // bloomLamps: [generateProduct({})],
    // ventilationFans: [generateProduct({})],
    // airConditioners: [generateProduct({})],
    // airFilters: [generateProduct({})],
    substrates: [generateProduct({})],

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

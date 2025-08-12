import type { IDiary } from "@/interfaces";

export const generateDiary = (diary: Partial<IDiary> = {}) => ({
  id: "diary-id-1",
  title: "diary-title-1",
  created: "10.10.23",
  description: "diary description",
  ...diary,
});

export const generateDiaries = (length = 1) => {
  return Array.from({ length }).map((_, i) =>
    generateDiary({
      id: `diary-id-${i}`,
      title: `diary-title-${i}`,
    })
  );
};

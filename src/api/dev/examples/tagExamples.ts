import type { ITag } from "@/interfaces";

export const generateTag = (fields: Partial<ITag> = {}): ITag => ({
  id: "id-1",
  created: "10.10.23",
  color: "#132",
  title: "Tag title",
  ...fields,
});

export const generateTags = (length = 1, idPrefix = "id-tag") => {
  return Array.from({ length }).map((_, i) =>
    generateTag({
      id: `${idPrefix}-${i}`,
    })
  );
};

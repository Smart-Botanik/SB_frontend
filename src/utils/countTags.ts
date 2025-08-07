import type { IPlant, ITag } from "@/interfaces";

export const countTags = (plant: IPlant) => {
  const tags = plant.notes.reduce((acc, cur) => {
    const uniqueTags = cur.tags.filter(
      (tag) => !acc.find((accTag) => accTag.id === tag.id)
    );

    return [...acc, ...uniqueTags];
  }, [] as ITag[]);

  return [...tags, ...plant.tags];
};

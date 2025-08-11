import type { IDiary, ITag } from "@/interfaces";

export const countTags = (diary: IDiary) => {
  const tags = diary.notes.reduce((acc, cur) => {
    const uniqueTags = cur.tags.filter(
      (tag) => !acc.find((accTag) => accTag.id === tag.id)
    );

    return [...acc, ...uniqueTags];
  }, [] as ITag[]);

  return [...tags, ...diary.tags];
};

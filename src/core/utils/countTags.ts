import type { ITag } from "@/interfaces";
import type { INote } from "@/interfaces/Notes/INote";

export const countTags = (notes: INote[]) => {
  const tags = notes.reduce((acc: ITag[], cur: INote) => {
    const uniqueTags = cur.tags.filter(
      (tag: ITag) => !acc.find((accTag: ITag) => accTag.id === tag.id)
    );

    return [...acc, ...uniqueTags];
  }, [] as ITag[]);

  return [...tags];
};

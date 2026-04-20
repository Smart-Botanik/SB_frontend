import type { INote } from "@/interfaces/Notes";

import type { ITag } from "@/interfaces";

export const countTags = (notes: INote[]) => {
  const tags = notes.reduce((acc: ITag[], cur: INote) => {
    const curTags = (cur as INote & { tags?: ITag[] }).tags ?? [];
    const uniqueTags = curTags.filter(
      (tag: ITag) => !acc.find((accTag: ITag) => accTag.id === tag.id)
    );

    return [...acc, ...uniqueTags];
  }, [] as ITag[]);

  return [...tags];
};

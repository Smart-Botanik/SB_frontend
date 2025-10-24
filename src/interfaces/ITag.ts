import type { IGraphQLResponse } from "./IApi";
import type { IMediaSrc } from "./IStrapiApi";

export interface ITag {
  id: string;
  name: string;
  icon: IMediaSrc;
  type: "training" | "common";
}

export interface ITagDto extends Omit<ITag, "id"> {
  documentId: string;
}

export type TReadTagsResponseDto = IGraphQLResponse<ITagDto[], "tags">;

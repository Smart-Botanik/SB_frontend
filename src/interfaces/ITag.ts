import type { IGraphQLResponse } from "./IApi";

export interface ITag {
  id: string;
  name: string;
  category?: "note" | "watering" | "environment" | "training";
}

export interface ITagDto extends Omit<ITag, "id"> {
  documentId: string;
}

export type TReadTagsResponseDto = IGraphQLResponse<ITagDto[], "tags">;

import type { IGraphQLResponse } from "../IApi";

export interface IBatch {
  id: string;
  title?: string;
  code?: number;
}

export interface IBatchDto extends Omit<IBatch, "id"> {
  documentId: string;
}

export type TReadBatchesResponseDto = IGraphQLResponse<IBatchDto[], "batches">;
export type TCreateBatchResponseDto = IGraphQLResponse<IBatchDto, "createBatch">;

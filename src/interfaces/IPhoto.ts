import type { UploadFileStatus } from "antd/es/upload/interface";

export interface IPhoto {
  uid: string;
  name: string;
  url?: string;
  status?: UploadFileStatus;
}

export interface IPhotoData extends Omit<IPhoto, "uid"> {}

export interface IGetPhotoResponseDto {
  url: string;
}

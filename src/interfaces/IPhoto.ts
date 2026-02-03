import type { UploadFileStatus } from "antd/es/upload/interface";

export interface IPhoto {
  uid: string;
  name: string;
  url?: string;
  status?: UploadFileStatus;
  id?: number;
  documentId?: string;
  width?: number | null;
  height?: number | null;
  previewUrl?: string | null;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  mime?: string;
  size?: number;
  ext?: string;
  hash?: string;
  alternativeText?: string | null;
  caption?: string | null;
  provider?: string;
  provider_metadata?: unknown | null;
  formats?: IPhotoFormats | null;
}

export interface IPhotoData extends Omit<IPhoto, "uid"> {}

/** Минимальные поля фото из GraphQL-ответа (notes.photos) */
export interface IPhotoDto {
  documentId: string;
  name: string;
  url?: string;
  width?: number | null;
  height?: number | null;
  formats?: {
    thumbnail?: { url?: string };
  } | null;
}

export interface IGetPhotoResponseDto {
  url: string;
}

export interface IPhotoFormat {
  name?: string;
  hash?: string;
  ext?: string;
  mime?: string;
  path?: string | null;
  width?: number | null;
  height?: number | null;
  size?: number;
  sizeInBytes?: number;
  url?: string;
}

export interface IPhotoFormats {
  thumbnail?: IPhotoFormat;
  small?: IPhotoFormat;
  medium?: IPhotoFormat;
  large?: IPhotoFormat;
}

import type { IPhoto } from "@/interfaces";
import type { UploadFile } from "antd";
import type { RcFile } from "antd/es/upload";

type UploadResponseItem = {
  id?: string | number;
  documentId?: string;
  name?: string;
  url?: string;
  previewUrl?: string | null;
  width?: number | null;
  height?: number | null;
  createdAt?: string;
  formats?: {
    thumbnail?: { url?: string };
    small?: { url?: string };
    medium?: { url?: string };
    large?: { url?: string };
  } | null;
  [key: string]: unknown;
};

export const getBase64 = (file: RcFile): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

export const normalizeUploadResponse = (response: unknown): UploadResponseItem | undefined => {
  if (Array.isArray(response)) {
    return response[0] as UploadResponseItem | undefined;
  }
  if (response && typeof response === "object") {
    return response as UploadResponseItem;
  }
  return undefined;
};

export const getReadyFile = (file: UploadFile | IPhoto): IPhoto => {
  // Обработка уже загруженной фото, прошедшей первичный мапинг
  if ((file as IPhoto).id) {
    return file;
  }

  const response = normalizeUploadResponse((file as UploadFile).response);
  const previewUrl =
    response?.previewUrl || response?.formats?.thumbnail?.url || response?.url || "";

  // обработка только что загруженного айтема

  if ((file as UploadFile).response) {
    return {
      id: response?.id,
      uid: file.uid,
      name: response?.name || file.name,
      status: file.status,
      url: previewUrl,
      documentId: response?.documentId,
      width: response?.width,
      height: response?.height,
      previewUrl: response?.previewUrl || response?.formats?.thumbnail?.url,
      createdAt: response?.createdAt,
    } as IPhoto;
  }

  return {
    uid: file.uid,
    name: file.name,
    status: file.status,
  };
};

export const mapPhotosToUploadFiles = (photos: IPhoto[]): UploadFile[] =>
  photos.map(photo => {
    const previewUrl = photo.previewUrl || photo.formats?.thumbnail?.url || photo.url;

    return {
      uid: photo.uid,
      name: photo.name,
      status: photo.status || "done",
      url: previewUrl,
      thumbUrl: previewUrl,
      response: photo,
    };
  });

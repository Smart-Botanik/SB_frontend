import { FILES_UPLOAD_URL, GRAPHQL_URL } from "@/core/urls";

import { authTransport } from "./authTransport";

import type { RcFile } from "antd/es/upload";

export interface IUploadedFile {
  id: number;
  documentId?: string;
  name: string;
  url: string;
  mime: string;
  size: number;
  [key: string]: unknown;
}

export interface IUploadFileResponse {
  data: {
    upload: IUploadedFile;
  };
}

/**
 * Загружает файл в Strapi через REST endpoint `/api/files/images`
 * Используется, когда GraphQL недоступен или не требуется
 */
export const uploadFileViaRest = async (file: RcFile | File): Promise<IUploadedFile> => {
  const formData = new FormData();
  formData.append("files", file);

  authTransport
    .post(FILES_UPLOAD_URL, formData)
    .then(response => {
      return response.data;
    })
    .catch(error => {
      throw new Error(error.message || "Ошибка загрузки файла");
    });

  const response = await authTransport.post(FILES_UPLOAD_URL, formData);

  if (response.status !== 200) {
    throw new Error("Ошибка загрузки файла");
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Ошибка загрузки файла");
  }

  const result = (await response.json()) as IUploadedFile;

  if (result?.url) {
    return result;
  }

  throw new Error("Неожиданный формат ответа от сервера");
};

/**
 * Загружает несколько файлов последовательно
 *
 * @param files - Массив файлов для загрузки
 * @returns Promise с массивом загруженных файлов
 */
export const uploadMultipleFiles = async (files: (RcFile | File)[]): Promise<IUploadedFile[]> => {
  const uploadPromises = files.map(file => uploadFileToStrapi(file));
  return Promise.all(uploadPromises);
};

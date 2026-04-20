
import { authTransport } from "./authTransport";

import type { RcFile } from "antd/es/upload";

import { backendUrls } from "@/core/routing/routes";

interface IUploadedFile {
  id: number;
  documentId?: string;
  name: string;
  url: string;
  mime: string;
  size: number;
  [key: string]: unknown;
}

/**
 * Загружает файл в Strapi через REST endpoint `/api/files/images`
 * Используется, когда GraphQL недоступен или не требуется
 */
export const uploadFileViaRest = async (file: RcFile | File): Promise<IUploadedFile> => {
  const formData = new FormData();
  formData.append("files", file);

  authTransport
    .post(backendUrls.upload, formData)
    .then(response => {
      return response.data;
    })
    .catch(error => {
      throw new Error(error.message || "Ошибка загрузки файла");
    });

  const response = await authTransport.post(backendUrls.upload, formData);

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

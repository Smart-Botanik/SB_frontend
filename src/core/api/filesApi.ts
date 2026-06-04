import { authTransport } from "./authTransport";

import type { RcFile } from "antd/es/upload";

import { backendUrls } from "@/core/routing/routes";

export interface IUploadedFile {
  id: string;
  documentId?: string;
  name?: string;
  url: string;
  mime?: string;
  size?: number;
  width?: number | null;
  height?: number | null;
  key?: string;
  createdAt?: string;
  [key: string]: unknown;
}

/**
 * Загрузка файла через Nest (`POST /media/upload`, поле multipart `file`).
 */
export const uploadFileViaRest = async (file: RcFile | File): Promise<IUploadedFile> => {
  const formData = new FormData();
  formData.append("file", file);

  const result = await authTransport.post<IUploadedFile, FormData>(backendUrls.upload, formData);

  if (!result?.url) {
    throw new Error("Неожиданный формат ответа от сервера");
  }

  return result;
};

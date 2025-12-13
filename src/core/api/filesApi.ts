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
 * Загружает файл в Strapi через GraphQL
 * Использует GraphQL multipart request specification
 *
 * @param file - Файл для загрузки
 * @returns Promise с данными загруженного файла
 */
export const uploadFileToStrapi = async (file: RcFile | File): Promise<IUploadedFile> => {
  const token = authTransport.getToken();

  // Создаем FormData для multipart запроса
  const formData = new FormData();

  // GraphQL мутация
  const mutation = `
    mutation UploadFile($file: Upload!) {
      upload(file: $file) {
        id
        documentId
        name
        url
        mime
        size
      }
    }
  `;

  // Создаем operations объект согласно GraphQL multipart request specification
  const operations = JSON.stringify({
    query: mutation,
    variables: {
      file: null, // Файл будет передан отдельно
    },
  });

  // Создаем map для связи файла с переменной
  const map = JSON.stringify({
    "0": ["variables.file"],
  });

  // Добавляем части в FormData
  formData.append("operations", operations);
  formData.append("map", map);
  formData.append("0", file);

  // Выполняем запрос
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: token.accessToken ? `Bearer ${token.accessToken}` : "",
      // Apollo Server требует anti-CSRF заголовок при multipart/form-data
      "apollo-require-preflight": "true",
      "x-apollo-operation-name": "UploadFile",
      // НЕ устанавливаем Content-Type - браузер сделает это автоматически с boundary
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Ошибка загрузки файла");
  }

  const result: IUploadFileResponse = await response.json();

  if (result.data?.upload) {
    return result.data.upload;
  }

  throw new Error("Неожиданный формат ответа от сервера");
};

/**
 * Загружает файл в Strapi через REST endpoint `/api/files/images`
 * Используется, когда GraphQL недоступен или не требуется
 */
export const uploadFileViaRest = async (file: RcFile | File): Promise<IUploadedFile> => {
  const token = authTransport.getToken();
  const formData = new FormData();
  formData.append("files", file);

  const response = await fetch(FILES_UPLOAD_URL, {
    method: "POST",
    headers: {
      ...(token.accessToken ? { Authorization: `Bearer ${token.accessToken}` } : {}),
    },
    body: formData,
  });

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

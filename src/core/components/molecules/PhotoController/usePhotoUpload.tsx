import { useCallback, useState } from "react";

import type { UploadProps } from "antd";
import type { RcFile } from "antd/es/upload";

import { authTransport } from "@/core/api/authTransport";
import { FILES_UPLOAD_URL } from "@/core/urls";
import { normalizeUploadResponse } from "./utils";

export const usePhotoUpload = (file: RcFile) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const upload = useCallback(async (file: RcFile) => {
    try {
      setIsLoading(true);
      setError(null);
    }
  }, []);

}

export const usePhotoUpload = (): NonNullable<UploadProps["customRequest"]> =>
  useCallback(async options => {
    const { file, onSuccess, onError } = options;

    try {
      const formData = new FormData();
      formData.append("files", file as RcFile);

      const uploadResponse = await authTransport.post(FILES_UPLOAD_URL, formData);
      const uploaded = normalizeUploadResponse(uploadResponse);

      console.log("uploadResponse", uploadResponse);

      if (!uploaded) {
        throw new Error("Неожиданный формат ответа от сервера");
      }

      onSuccess?.(uploaded, file as RcFile);
    } catch (error) {
      onError?.(error as Error);
    }
  }, []);

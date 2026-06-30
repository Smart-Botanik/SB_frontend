import { useCallback, useState } from "react";

import { message } from "antd";

import { backendUrls } from "@/core/routing/routes";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  mergeCultivationUnitCurrent,
  type TCultivationUnitMediaRef,
} from "@/core/utils/cultivationUnitCurrentUtils";

type UploadMediaResponse = {
  id?: string;
  url?: string;
};

export const useCultivationUnitCoverPhoto = (cultivationUnitId?: string, currentRaw?: unknown) => {
  const store = useRootMstStore();
  const [isUploading, setIsUploading] = useState(false);

  const uploadCoverPhoto = useCallback(
    async (file: File): Promise<TCultivationUnitMediaRef | null> => {
      if (!cultivationUnitId) {
        return null;
      }

      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(backendUrls.upload, {
          method: "POST",
          body: formData,
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error(`Upload failed (${response.status})`);
        }

        const payload = (await response.json()) as UploadMediaResponse;
        if (!payload.id || !payload.url) {
          throw new Error("Некорректный ответ сервера при загрузке");
        }

        const cover: TCultivationUnitMediaRef = { id: payload.id, url: payload.url };
        const nextCurrent = mergeCultivationUnitCurrent(currentRaw, {
          media: { cover },
        });

        await store.updateCultivationUnit(cultivationUnitId, { current: nextCurrent });
        await store.fetchCultivationUnit(cultivationUnitId);
        message.success("Заглавное фото обновлено");
        return cover;
      } catch (error) {
        console.error("Cover photo upload failed:", error);
        message.error("Не удалось загрузить фото");
        return null;
      } finally {
        setIsUploading(false);
      }
    },
    [cultivationUnitId, currentRaw, store],
  );

  const removeCoverPhoto = useCallback(async () => {
    if (!cultivationUnitId) {
      return;
    }

    setIsUploading(true);
    try {
      const nextCurrent = mergeCultivationUnitCurrent(currentRaw, {
        media: { cover: null },
      });
      await store.updateCultivationUnit(cultivationUnitId, { current: nextCurrent });
      await store.fetchCultivationUnit(cultivationUnitId);
      message.success("Заглавное фото удалено");
    } catch (error) {
      console.error("Cover photo remove failed:", error);
      message.error("Не удалось удалить фото");
    } finally {
      setIsUploading(false);
    }
  }, [cultivationUnitId, currentRaw, store]);

  return {
    uploadCoverPhoto,
    removeCoverPhoto,
    isUploading,
  };
};

import { useCallback, useState } from "react";

import { message } from "antd";

import { useRootMstStore } from "@/core/store-mst/provider";

export const CULTIVATION_UNIT_NOTE_ACTION_PATH = "cultivation_unit.journal.note";

export const useCreateCultivationUnitEvent = () => {
  const store = useRootMstStore();
  const [isCreating, setIsCreating] = useState(false);

  const createCultivationUnitEvent = useCallback(
    async (params: { cultivationUnitId: string; note: string; occurredAt?: string }) => {
      const note = params.note.trim();
      if (!note) {
        throw new Error("Введите текст заметки");
      }

      setIsCreating(true);
      try {
        await store.createCultivationUnitEvent({
          cultivationUnitId: params.cultivationUnitId,
          actionPath: CULTIVATION_UNIT_NOTE_ACTION_PATH,
          payloadJson: JSON.stringify({
            note,
            occurredAt: params.occurredAt ?? new Date().toISOString(),
            mediaIds: [],
          }),
        });
        message.success("Событие добавлено");
      } catch (error) {
        console.error("Failed to create cultivation unit event:", error);
        message.error("Не удалось добавить событие");
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [store],
  );

  return {
    createCultivationUnitEvent,
    isCreating,
  };
};

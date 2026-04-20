import React, { useCallback, useState } from "react";

import { Button, message, Modal } from "antd";
import dayjs from "dayjs";

import { PhaseChangeForm } from "../../forms/PhaseChangeForm/PhaseChangeForm";

import type { IPlant } from "@/interfaces";
import type { Dayjs } from "dayjs";

interface BatchPhaseChangeModalProps {
  /** Растения в Location (Diary) */
  plants: IPlant[];
  /** Выбранные растения (documentId) */
  selectedPlantIds: string[];
  /** Дата события для всех растений */
  eventDate?: Dayjs;
  onSuccess?: () => void;
  onCancel?: () => void;
}

/**
 * Модальное окно для пакетной смены фазы у выбранных растений.
 * Создаёт идентичные события phase_change для всех выбранных растений.
 */
export const BatchPhaseChangeModal: React.FC<BatchPhaseChangeModalProps> = ({
  plants,
  selectedPlantIds,
  eventDate = dayjs(),
  onSuccess,
  onCancel,
}) => {
  const [open, setOpen] = useState(false);

  const canOpen = selectedPlantIds.length > 0;

  const handleOpen = useCallback(() => {
    if (canOpen) setOpen(true);
  }, [canOpen]);

  const handleSuccess = useCallback(() => {
    message.success(
      `Фаза изменена для ${selectedPlantIds.length} растени${selectedPlantIds.length === 1 ? "я" : "й"}`
    );
    setOpen(false);
    onSuccess?.();
  }, [selectedPlantIds.length, onSuccess]);

  const handleCancel = useCallback(() => {
    setOpen(false);
    onCancel?.();
  }, [onCancel]);

  return (
    <>
      <Button
        type="default"
        onClick={handleOpen}
        disabled={!canOpen}
      >
        Сменить фазу
      </Button>
      <Modal
        title={`Сменить фазу (${selectedPlantIds.length} растени${selectedPlantIds.length === 1 ? "е" : "й"})`}
        open={open}
        onCancel={handleCancel}
        footer={null}
        destroyOnClose
      >
        <PhaseChangeForm
          plantId={selectedPlantIds[0] ?? ""}
          plantIds={selectedPlantIds}
          eventDate={eventDate}
          onSuccess={handleSuccess}
        />
      </Modal>
    </>
  );
};

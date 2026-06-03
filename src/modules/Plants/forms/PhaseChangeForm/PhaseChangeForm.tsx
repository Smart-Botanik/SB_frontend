import React, { useCallback, useState } from "react";

import { observer } from "mobx-react-lite";

import { Form as AntdForm, Input, message } from "antd";
import type { Dayjs } from "dayjs";

import { PlantEventRegistryFields } from "../../components/PlantEventRegistryFields";
import { usePlantEventFormSubmit } from "../../hooks/usePlantEventFormSubmit";

import type { EPlantPhase, IPhaseDetailsComponent } from "@/interfaces";

import { PERIOD_CHANGE_PROFILE_KEY } from "@/core/constants/plantEventRegistry";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

interface PhaseChangeFormProps {
  plantId: string;
  plantIds?: string[];
  eventDate: Dayjs;
  onSuccess?: () => void;
}

/** Смена фазы: registry period.change.event.v1 (+ комментарий в _legacy). */
export const PhaseChangeForm: React.FC<PhaseChangeFormProps> = observer(function PhaseChangeForm({
  plantId,
  plantIds: batchPlantIds,
  eventDate,
  onSuccess,
}) {
  const targetIds = batchPlantIds?.length ? batchPlantIds : [plantId];
  const [comment, setComment] = useState("");

  const {
    formFields,
    fieldInputs,
    fieldErrors,
    setFieldValue,
    isRegistryReady,
    isRegistryLoading,
    submitEvent,
    isSubmitting,
  } = usePlantEventFormSubmit({
    eventType: "phase_change",
    plantId,
    eventDate,
  });

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      const phaseValue = fieldInputs["plant.period.phase"]?.value;
      const legacyPayload: IPhaseDetailsComponent = {
        phase: (typeof phaseValue === "string" ? phaseValue : "germination") as EPlantPhase,
        comment: comment.trim() || undefined,
      };

      try {
        for (const targetId of targetIds) {
          const ok = await submitEvent({
            plantId: targetId,
            legacyPayload,
          });
          if (!ok) {
            message.error("Проверьте значения полей");
            return;
          }
        }
        onSuccess?.();
      } catch (error) {
        console.error(error);
        message.error("Не удалось сохранить смену фазы");
      }
    },
    [comment, fieldInputs, onSuccess, submitEvent, targetIds],
  );

  return (
    <form id={PLANT_EVENT_FORM_IDS.phase_change} onSubmit={handleSubmit}>
      <PlantEventRegistryFields
        profileKey={PERIOD_CHANGE_PROFILE_KEY}
        formFields={formFields}
        fieldInputs={fieldInputs}
        fieldErrors={fieldErrors}
        disabled={isSubmitting}
        isLoading={isRegistryLoading}
        isReady={isRegistryReady}
        onChange={setFieldValue}
      />

      <AntdForm.Item label="Комментарий" style={{ marginTop: 16 }}>
        <Input.TextArea
          value={comment}
          disabled={isSubmitting}
          autoSize={{ minRows: 2, maxRows: 3 }}
          placeholder="Необязательно"
          onChange={event => setComment(event.target.value)}
        />
      </AntdForm.Item>
    </form>
  );
});

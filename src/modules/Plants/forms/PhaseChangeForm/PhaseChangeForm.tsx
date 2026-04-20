import React, { useCallback, useMemo } from "react";

import { Form as AntdForm, Input, Select } from "antd";
import { Form, Formik } from "formik";

import type { IPhaseDetailsComponent, EPlantPhase } from "@/interfaces";
import type { Dayjs } from "dayjs";

import { useCreatePlantEventMutation } from "@/core/api";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";

const PHASE_OPTIONS: { value: EPlantPhase; label: string }[] = [
  { value: "germination", label: "Проращивание" },
  { value: "vegetation", label: "Вегетация" },
  { value: "flowering", label: "Цветение" },
  { value: "flushing", label: "Флашинг" },
  { value: "drying", label: "Сушка" },
  { value: "dormancy", label: "Покой" },
];

export interface IPhaseChangeFormValues {
  phase: EPlantPhase;
  comment: string;
}

interface PhaseChangeFormProps {
  plantId: string;
  /** При batch-режиме создаёт события для всех переданных plantIds */
  plantIds?: string[];
  eventDate: Dayjs;
  onSuccess?: () => void;
}

/** Форма добавления события смены фазы (PlantEvent type=phase_change). */
export const PhaseChangeForm: React.FC<PhaseChangeFormProps> = ({
  plantId,
  plantIds: batchPlantIds,
  eventDate,
  onSuccess,
}) => {
  const [createPlantEvent, { isLoading }] = useCreatePlantEventMutation();
  const targetIds = batchPlantIds?.length ? batchPlantIds : [plantId];

  const initialValues = useMemo<IPhaseChangeFormValues>(
    () => ({
      phase: "germination",
      comment: "",
    }),
    []
  );

  const handleSubmit = useCallback(
    async (values: IPhaseChangeFormValues) => {
      const payload: IPhaseDetailsComponent = {
        phase: values.phase,
        comment: values.comment.trim() || undefined,
      };
      await Promise.all(
        targetIds.map((id) =>
          createPlantEvent({
            plantId: id,
            eventDate: eventDate.toISOString(),
            type: "phase_change",
            payload,
          }).unwrap()
        )
      );
      onSuccess?.();
    },
    [targetIds, createPlantEvent, eventDate, onSuccess]
  );

  return (
    <Formik<IPhaseChangeFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form
          id={PLANT_EVENT_FORM_IDS.phase_change}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <AntdForm.Item label="Фаза" required>
            <Select
              value={values.phase}
              onChange={(v) => setFieldValue("phase", v)}
              options={PHASE_OPTIONS}
              disabled={isLoading}
              style={{ width: "100%" }}
            />
          </AntdForm.Item>
          <AntdForm.Item label="Комментарий (причина смены)">
            <Input.TextArea
              value={values.comment}
              onChange={(e) => setFieldValue("comment", e.target.value)}
              placeholder='Например: "появление первых стигм"'
              autoSize={{ minRows: 2, maxRows: 4 }}
              disabled={isLoading}
            />
          </AntdForm.Item>
        </Form>
      )}
    </Formik>
  );
};

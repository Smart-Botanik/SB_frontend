import React, { useCallback, useMemo } from "react";

import { Form as AntdForm } from "antd";
import { Form, Formik } from "formik";

import { EventFormTags } from "../../components/EventFormTags";
import { usePlantEventCreating } from "../../hooks/usePlantEventCreating";
import { WateringField } from "../../Note/components/organisms/NoteForm/components/WateringField";

import type { IWateringComponent, ISolution } from "@/interfaces";
import type { Dayjs } from "dayjs";

import { useGetTagsByCategoryQuery } from "@/core/api";
import { PLANT_EVENT_FORM_IDS } from "@/core/constants";


export interface IWateringEventFormValues {
  watering: Array<{
    solution?: ISolution;
    drainage?: ISolution;
    nutrients?: IWateringComponent["nutrients"];
  }>;
  tagIds: string[];
}

const mapSolution = (s?: ISolution): ISolution | undefined => {
  if (!s) return undefined;
  const result: ISolution = {};
  if (s.ph?.value != null) result.ph = { ...s.ph, value: +s.ph.value };
  if (s.tds?.value != null) result.tds = { ...s.tds, value: +s.tds.value };
  if (s.volume?.value != null) result.volume = { ...s.volume, value: +s.volume.value };
  return Object.keys(result).length > 0 ? result : undefined;
};

interface WateringEventFormProps {
  plantId: string;
  eventDate: Dayjs;
  tagIds?: string[];
  onSuccess?: () => void;
}

/** Форма добавления события полива (PlantEvent type=watering). Адаптирована под модалку. */
export const WateringEventForm: React.FC<WateringEventFormProps> = ({
  plantId,
  eventDate,
  tagIds: initialTagIds,
  onSuccess,
}) => {
  const { createPlantEvent, isLoading } = usePlantEventCreating("watering");
  const { data: tagsByCategory = [] } = useGetTagsByCategoryQuery("watering");
  // const showTags = tagsByCategory.length > 0 || (initialTagIds != null && initialTagIds.length > 0);

  const initialValues = useMemo<IWateringEventFormValues>(
    () => ({
      watering: [{ solution: {}, drainage: {}, nutrients: [] }],
      tagIds: initialTagIds ?? [],
    }),
    [initialTagIds]
  );

  const handleSubmit = useCallback(
    async (values: IWateringEventFormValues) => {
      const w = values.watering?.[0];
      const payload: IWateringComponent = {
        solution: mapSolution(w?.solution) ?? {},
        drainage: mapSolution(w?.drainage) ?? {},
        nutrients: (w?.nutrients ?? []) as IWateringComponent["nutrients"],
      };
      await createPlantEvent({
        plantId,
        eventDate: eventDate.toISOString(),
        payload,
        tagIds: values.tagIds,
      });
      onSuccess?.();
    },
    [plantId, createPlantEvent, eventDate, onSuccess]
  );

  return (
    <Formik<IWateringEventFormValues>
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ values, handleSubmit, setFieldValue }) => {
        const nutrients = values.watering?.[0]?.nutrients ?? [];
        const hasNutrients = nutrients.length > 0;

        return (
          <Form
            id={PLANT_EVENT_FORM_IDS.watering}
            onSubmit={(e: React.FormEvent) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <AntdForm.Item label="Теги" style={{ marginBottom: 24 }}>
              <EventFormTags>
                <EventFormTags.ReactiveTag
                  label="Полив"
                  active={!hasNutrients}
                  activeColor="blue"
                />
                <EventFormTags.ReactiveTag
                  label="Удобрения"
                  active={hasNutrients}
                  activeColor="purple"
                />
                <EventFormTags.Static
                  category="watering"
                  value={values.tagIds}
                  onChange={ids => setFieldValue("tagIds", ids)}
                  disabled={isLoading}
                  showDivider
                />
              </EventFormTags>
            </AntdForm.Item>
            <WateringField name="watering" singleWatering disabled={isLoading} />
          </Form>
        );
      }}
    </Formik>
  );
};

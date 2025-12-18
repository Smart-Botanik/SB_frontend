import { useCallback } from "react";

import { useDiary } from "./useDiary";

import type { ICreateDiaryForm } from "@/interfaces";

import { useUpdateDiaryMutation } from "@/core/api";
import { ERoomType, EWateringType } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";

export const useEditDiary = (diaryId?: string) => {
  const { data, isLoading } = useDiary(diaryId);
  const [updateDiary, { isLoading: isSaving, isError: isFailed }] = useUpdateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    ({
      bloomLamps,
      vegetationLamps,
      description,
      title,
      plants,
      wateringType,
      roomType,
      startedAt,
      substrates,
    }: ICreateDiaryForm) => {
      if (!diaryId) {
        return;
      }

      updateDiary({
        documentId: diaryId,
        bloomLamps: bloomLamps?.map(lamp => lamp.id) ?? [],
        vegetationLamps: vegetationLamps?.map(lamp => lamp.id) ?? [],
        description,
        title,
        plants: plants?.map(plant => plant.id) ?? [],
        wateringType: wateringType as EWateringType,
        roomType: roomType as ERoomType,
        startedAt,
        substrates: substrates?.map(substrate => substrate.id) ?? [],
      }).then(() => {
        goToDiaryPage(diaryId);
      });
    },
    [diaryId, goToDiaryPage, updateDiary]
  );

  return {
    data,
    editDiary,
    isFailed,
    isLoading,
    isSaving,
  };
};

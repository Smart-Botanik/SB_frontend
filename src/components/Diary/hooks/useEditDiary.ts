import { useCallback } from "react";

import { useUpdateDiaryMutation } from "../../../api";

import { useDiary } from "./useDiary";

import type { ICreateDiaryForm } from "@/interfaces";

import { ERoomType, EWateringType } from "@/enums";
import { useAppRouter } from "@/hooks";

export const useEditDiary = (diaryId?: string) => {
  const { data, isLoading } = useDiary(diaryId);
  const [updateDiary, { isLoading: isSaving, isError: isFailed }] = useUpdateDiaryMutation();
  const { goToViewDiaryPage } = useAppRouter();

  const editDiary = useCallback(
    ({
      bloomLamps,
      vegetationLamps,
      description,
      title,
      plants,
      wateringType,
      roomType,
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
        substrates: substrates?.map(substrate => substrate.id) ?? [],
      }).then(() => {
        goToViewDiaryPage(diaryId);
      });
    },
    [diaryId, goToViewDiaryPage, updateDiary]
  );

  return {
    data,
    editDiary,
    isFailed,
    isLoading,
    isSaving,
  };
};

import { useCallback } from "react";

import type { ICreateDiaryForm } from "@/interfaces";

import { useCreateDiaryMutation } from "@/core/api";
import { ERoomType, EWateringType } from "@/core/enums";
import { useAppRouter, useAppSelector } from "@/core/hooks";

export const useCreatingDiary = () => {
  const [createDiary, { isLoading, isError }] = useCreateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();
  const userId = useAppSelector(state => state.user.userData?.id);

  const handleCreateDiary = useCallback(
    ({
      bloomLamps,
      vegetationLamps,
      description,
      title,
      plants,
      wateringType,
      roomType,
      startedAt,
      // posterId,
      substrates,
    }: ICreateDiaryForm) => {
      createDiary({
        startedAt,
        bloomLamps: bloomLamps?.map(lamp => lamp.id) || [],
        vegetationLamps: vegetationLamps?.map(lamp => lamp.id) || [],
        description,
        title,
        plants: plants?.map(plant => plant.id) || [],
        wateringType: wateringType as EWateringType,
        roomType: roomType as ERoomType,
        // posterId: posterId as string,
        substrates: substrates?.map(substrate => substrate.id) || [],
        user: userId,
      }).then(({ data }) => {
        goToDiaryPage(data?.id);
      });
    },
    [createDiary, goToDiaryPage, userId]
  );

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createDiary: handleCreateDiary,
  };
};

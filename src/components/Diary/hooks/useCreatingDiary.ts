import { useCallback } from "react";

import { useAppRouter } from "../../../hooks/ui";

import type { ICreateDiaryForm } from "../../../interfaces";

import { useCreateDiaryMutation } from "@/api";
import { ERoomType, EWateringType } from "@/enums";

export const useCreatingDiary = () => {
  const [createDiary, { isLoading, isError }] = useCreateDiaryMutation();
  const { goToDiaryPage } = useAppRouter();

  const handleCreateDiary = useCallback(
    ({
      bloomLamps,
      vegetationLamps,
      description,
      title,
      plants,
      wateringType,
      roomType,
      // posterId,
      substrates,
    }: ICreateDiaryForm) => {
      createDiary({
        bloomLamps: bloomLamps?.map(lamp => lamp.id) || [],
        vegetationLamps: vegetationLamps?.map(lamp => lamp.id) || [],
        description,
        title,
        plants: plants?.map(plant => plant.id) || [],
        wateringType: wateringType as EWateringType,
        roomType: roomType as ERoomType,
        // posterId: posterId as string,
        substrates: substrates?.map(substrate => substrate.id) || [],
      }).then(({ data }) => {
        goToDiaryPage(data?.id);
      });
    },
    [createDiary, goToDiaryPage]
  );

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createDiary: handleCreateDiary,
  };
};

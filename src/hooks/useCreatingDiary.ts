import { useCallback } from "react";

import { useAppRouter } from "./ui";

import type { ICreateDiaryForm } from "../interfaces";

import { useCreateDiaryMutation } from "@/api";
import { ERoomType, EWateringType } from "@/enums";

export const useCreatingDiary = () => {
  const [createDiary, { isLoading, isError }] = useCreateDiaryMutation();
  const { goToViewDiaryPage } = useAppRouter();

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
      created,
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
        created: created as string,
      }).then(({ data }) => {
        goToViewDiaryPage(data?.data.createDiary.documentId);
      });
    },
    [createDiary, goToViewDiaryPage]
  );

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createDiary: handleCreateDiary,
  };
};

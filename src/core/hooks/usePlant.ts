import { useParams } from "react-router-dom";

import { skipToken } from "@reduxjs/toolkit/query";

import { useReadPlantQuery } from "@/core/api";

export const usePlant = () => {
  const { plantId } = useParams();
  const { data: plant, isLoading } = useReadPlantQuery(plantId ? { plantId } : skipToken);

  return {
    plantId,
    plant,
    isLoading,
  };
};

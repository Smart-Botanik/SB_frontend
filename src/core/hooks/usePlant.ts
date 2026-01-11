import { useParams } from "react-router-dom";

import { useReadPlantQuery } from "@/core/api";

export const usePlant = () => {
  const { plantId } = useParams();
  const { data: plant, isLoading } = useReadPlantQuery({ plantId: plantId ?? "" }, { skip: !plantId });

  return {
    plantId,
    plant,
    isLoading,
  };
};

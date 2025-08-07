import { useCreatePlantMutation } from "../api/plantsApi";

export const useCreatingPlant = () => {
  const [createPlant, { isLoading, isError }] = useCreatePlantMutation();

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createPlant,
  };
};

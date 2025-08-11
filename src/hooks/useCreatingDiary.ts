import { useCreateDiaryMutation } from "@/api";

export const useCreatingDiary = () => {
  const [createDiary, { isLoading, isError }] = useCreateDiaryMutation();

  return {
    isCreating: isLoading,
    isCreatingFailed: isError,
    createDiary,
  };
};

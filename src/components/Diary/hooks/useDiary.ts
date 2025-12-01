import { useReadDiaryQuery } from "../../../api";

export const useDiary = (diaryId?: string) => {
  const { data, isLoading } = useReadDiaryQuery({ diaryId });

  return {
    data,
    isLoading,
  };
};

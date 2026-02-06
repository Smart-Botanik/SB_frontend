import { useParams } from "react-router-dom";

import { useDiary } from "./useDiary";

export const useGetDiaryPage = () => {
  const { diaryId } = useParams();
  const { data: diaryPage, isLoading } = useDiary(diaryId);

  return {
    diaryId,
    diaryPage,
    isLoading,
  };
};

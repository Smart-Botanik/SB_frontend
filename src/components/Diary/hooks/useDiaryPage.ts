import { useParams } from "react-router-dom";

import { useDiary } from "./useDiary";

export const useDiaryPage = () => {
  const { diaryId } = useParams();
  const { data: diaryPage, isLoading } = useDiary(diaryId);

  return {
    diaryId,
    diaryPage,
    isLoading,
  };
};

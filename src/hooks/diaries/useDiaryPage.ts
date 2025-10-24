import { useParams } from "react-router-dom";

import { useReadDiaryQuery } from "../../api/diariesApi";

export const useDiaryPage = () => {
  const { diaryId } = useParams();
  const { data: diaryPage, isLoading } = useReadDiaryQuery({ diaryId });

  return {
    diaryId,
    diaryPage,
    isLoading,
  };
};

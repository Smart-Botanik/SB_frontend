import { useParams } from "react-router-dom";

import { useReadDiaryQuery } from "../api/diariesApi";

import type { IDiaryPage } from "../interfaces";

import { generateProducts } from "@/examples";

export const useDiaryPage = () => {
  // const dispatch = useDispatch();
  const { diaryId, noteId } = useParams();
  const { data, isLoading } = useReadDiaryQuery({ diaryId });

  // TODO: reduce data.data path
  const diaryPage = data?.data.diary;

  // TODO: Реализовать отображение nutrients в хедере DiaryPage

  return {
    diaryId,
    diaryPage,
    isLoading,
  };
};

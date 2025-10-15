import { useParams } from "react-router-dom";

import { useReadDiaryQuery } from "../api/diariesApi";

import type { IDiaryPage } from "../interfaces";

import { generateProducts } from "@/examples";


export const useDiaryPage = () => {
  // const dispatch = useDispatch();
  const { diaryId, noteId } = useParams();
  const { data: diary, isLoading } = useReadDiaryQuery({ diaryId });
  const diaryPage: IDiaryPage | null = diary
    ? { ...diary, nutrients: generateProducts(1) }
    : null;

  return {
    diaryId,
    diaryPage,
    isLoading,
  };
};

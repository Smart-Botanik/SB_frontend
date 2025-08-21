import { useParams } from "react-router-dom";

import { useReadDiaryQuery } from "../api/diariesApi";
import { generateProducts } from "@/examples";

import type { IDiaryPage } from "../interfaces";

export const useDiaryPage = () => {
  // const dispatch = useDispatch();
  const { diaryId, noteId } = useParams();
  console.log("diaryId", diaryId);
  const { data: diary, isLoading } = useReadDiaryQuery({ diaryId });
  const diaryPage: IDiaryPage | null = diary
    ? { ...diary, nutrients: generateProducts(1) }
    : null;

  console.log("diary", diary);

  return {
    diaryId,
    diaryPage,
    isLoading,
  };
};

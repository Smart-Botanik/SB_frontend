import React from "react";

import { useCreatingDiary } from "@/modules/Diary/hooks";
import { DiaryForm } from "../DiaryForm";

export const CreateDiaryForm: React.FC = () => {
  const { isCreating, isCreatingFailed, createDiary } = useCreatingDiary();

  return <DiaryForm isFailed={isCreatingFailed} isLoading={isCreating} onSubmit={createDiary} />;
};

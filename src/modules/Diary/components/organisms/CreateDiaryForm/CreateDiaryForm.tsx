import React from "react";

import { DiaryForm } from "../DiaryForm";

import { useCreatingDiary } from "@/modules/Diary/hooks";

export const CreateDiaryForm: React.FC = () => {
  const { isCreating, isCreatingFailed, createDiary } = useCreatingDiary();

  return <DiaryForm isFailed={isCreatingFailed} isLoading={isCreating} onSubmit={createDiary} />;
};

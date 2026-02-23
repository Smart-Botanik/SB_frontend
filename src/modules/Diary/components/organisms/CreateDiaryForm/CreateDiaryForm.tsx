import React from "react";

import { DiaryForm } from "../DiaryForm";

import { useCreateDiary } from "@/core/hooks";

export const CreateDiaryForm: React.FC = () => {
  const { isCreating, isCreatingFailed, createDiary } = useCreateDiary();

  return <DiaryForm isFailed={isCreatingFailed} isLoading={isCreating} onSubmit={createDiary} />;
};

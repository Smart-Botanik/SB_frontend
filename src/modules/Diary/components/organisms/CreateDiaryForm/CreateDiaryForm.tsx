import React from "react";

import { DiaryForm } from "../DiaryForm";

import { useCreateDiary } from "@/core/hooks";

export type CreateDiaryFormProps = {
  onSuccess?: (diaryId: string) => void;
};

export const CreateDiaryForm: React.FC<CreateDiaryFormProps> = ({ onSuccess }) => {
  const { isCreating, isCreatingFailed, createDiary } = useCreateDiary({ onSuccess });

  return <DiaryForm isFailed={isCreatingFailed} isLoading={isCreating} onSubmit={createDiary} />;
};

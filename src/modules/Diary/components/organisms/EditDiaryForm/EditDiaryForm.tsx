import React from "react";

import { useParams } from "react-router-dom";

import { DiaryForm } from "../DiaryForm";

import { useEditDiary } from "@/core/hooks";

export const EditDiaryForm: React.FC = () => {
  const { diaryId } = useParams();
  const { editDiary, data, isFailed, isLoading, isSaving } = useEditDiary(diaryId);

  return (
    <DiaryForm
      diary={data}
      isFailed={isFailed}
      isLoading={isLoading || isSaving}
      onSubmit={editDiary}
    />
  );
};

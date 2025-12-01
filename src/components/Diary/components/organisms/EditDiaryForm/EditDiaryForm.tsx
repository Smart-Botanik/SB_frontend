import React from "react";

import { useParams } from "react-router-dom";

import { useEditDiary } from "../../../hooks/useEditDiary";
import { DiaryForm } from "../DiaryForm";

export const EditDiaryForm: React.FC = () => {
  const { diaryId } = useParams();
  const { data, editDiary, isFailed, isLoading, isSaving } = useEditDiary(diaryId);

  return (
    <DiaryForm
      diary={data}
      isFailed={isFailed}
      isLoading={isLoading || isSaving}
      onSubmit={editDiary}
    />
  );
};

import React from "react";

import { useParams } from "react-router-dom";

import { useEditDiary } from "../../../hooks";
import { DiaryForm } from "../DiaryForm";

export const EditDiaryForm: React.FC = () => {
  const { diaryId } = useParams();
  const { editDiary, data, isFailed, isLoading, isSaving } = useEditDiary(diaryId);

  console.log(data);

  return (
    <DiaryForm
      diary={data}
      isFailed={isFailed}
      isLoading={isLoading || isSaving}
      onSubmit={editDiary}
    />
  );
};

import { useCallback } from "react";

import { useParams } from "react-router-dom";

import { useFormikContext } from "formik";

import type { INoteForm } from "@/interfaces";

import { mapCharacteristicsToFormValues } from "@/core/utils/form/noteFormUtils";
import { useLastNote } from "@/modules/Diary/Notes/hooks";

export const useFillCharacteristics = () => {
  const { diaryId, noteId } = useParams();
  const { lastNote } = useLastNote(diaryId, noteId);
  const { setValues, values } = useFormikContext<INoteForm>();

  const handleFillCharacteristics = useCallback(() => {
    if (!lastNote) {
      return;
    }

    const characteristics = mapCharacteristicsToFormValues(lastNote);

    setValues({ ...values, ...characteristics });
  }, [lastNote, setValues, values]);

  return {
    handleFillCharacteristics,
  };
};

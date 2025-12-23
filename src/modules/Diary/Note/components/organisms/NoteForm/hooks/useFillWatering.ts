import { useCallback } from "react";

import { useParams } from "react-router-dom";

import { useFormikContext } from "formik";

import type { INoteForm } from "@/interfaces";

import { mapNoteToFormValues } from "@/core/utils";
import { useLastNote } from "@/modules/Diary/Notes/hooks";

export const useFillWatering = () => {
  const { diaryId } = useParams();
  const { lastNote } = useLastNote(diaryId);
  const { setFieldValue } = useFormikContext<INoteForm>();

  const handleFillWatering = useCallback(() => {
    if (!lastNote) {
      return;
    }

    const lastNoteForm = mapNoteToFormValues(lastNote);

    if (lastNoteForm.watering && lastNoteForm.watering.length > 0) {
      setFieldValue("watering", lastNoteForm.watering);
    }
  }, [lastNote, setFieldValue]);

  return {
    handleFillWatering,
  };
};

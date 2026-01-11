import { useCallback } from "react";

import { useParams } from "react-router-dom";

import { useFormikContext } from "formik";

import type { INoteForm } from "@/interfaces";

import { mapCharacteristicsToFormValues } from "@/core/utils/form/noteFormUtils";
import { useLastNote } from "@/modules/Plants/Notes/hooks";

export const useFillCharacteristics = () => {
  const { plantId, noteId } = useParams();
  const { lastNote } = useLastNote(plantId, noteId);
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

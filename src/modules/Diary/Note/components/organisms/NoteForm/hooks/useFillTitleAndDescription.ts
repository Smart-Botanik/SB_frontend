import { useCallback } from "react";

import { useParams } from "react-router-dom";

import { useFormikContext } from "formik";

import type { INoteForm } from "@/interfaces";

import { useLastNote } from "@/modules/Diary/Notes/hooks";

export const useFillTitleAndDescription = () => {
  const { diaryId, noteId } = useParams();
  const { lastNote } = useLastNote(diaryId, noteId);
  const { setFieldValue } = useFormikContext<INoteForm>();

  const handleFillTitleAndDescription = useCallback(() => {
    if (!lastNote) {
      return;
    }

    if (lastNote.title) {
      setFieldValue("title", lastNote.title);
    }

    if (lastNote.description) {
      setFieldValue("description", lastNote.description);
    }
  }, [lastNote, setFieldValue]);

  return {
    handleFillTitleAndDescription,
  };
};

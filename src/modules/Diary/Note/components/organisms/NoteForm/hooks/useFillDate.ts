import { useCallback } from "react";

import dayjs from "dayjs";
import { useFormikContext } from "formik";

import type { INoteForm } from "@/interfaces";

import { ISO_DATE_FORMAT } from "@/core/constants";
import { calculateNoteDayAndWeek } from "@/core/utils";
import { useDiaryContext } from "@/modules/Diary/context";

export const useFillDate = () => {
  const { startedAt: diaryStartedAt } = useDiaryContext();
  const { setFieldValue, values } = useFormikContext<INoteForm>();

  const handleAutoFill = useCallback(() => {
    if (!diaryStartedAt) {
      return;
    }

    if (!values.dayDate) {
      const today = dayjs(new Date()).format(ISO_DATE_FORMAT);
      const { dayOrder, weekOrder } = calculateNoteDayAndWeek(today, diaryStartedAt);

      // console.log()

      setFieldValue("dayDate", today);
      setFieldValue("dayOrder", dayOrder.toString());
      setFieldValue("weekOrder", weekOrder.toString());

      return;
    }

    const { dayOrder, weekOrder } = calculateNoteDayAndWeek(values.dayDate, diaryStartedAt);

    setFieldValue("dayOrder", dayOrder.toString());
    setFieldValue("weekOrder", weekOrder.toString());
  }, [diaryStartedAt, values.dayDate, setFieldValue]);

  return {
    handleAutoFill,
    autofillEnabled: !!diaryStartedAt,
  };
};

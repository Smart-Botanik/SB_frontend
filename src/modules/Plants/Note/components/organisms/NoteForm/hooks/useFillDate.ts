import { useCallback } from "react";

import dayjs from "dayjs";
import { useFormikContext } from "formik";

import type { INoteForm } from "@/interfaces";

import { ISO_DATE_FORMAT } from "@/core/constants";
import { calculateNoteDayAndWeek } from "@/core/utils";
import { usePlantContext } from "@/modules/Plants/context";

export const useFillDate = () => {
  const { startedAt: plantStartedAt } = usePlantContext();
  const { setFieldValue, values } = useFormikContext<INoteForm>();

  const handleAutoFill = useCallback(() => {
    if (!plantStartedAt) {
      return;
    }

    if (!values.dayDate) {
      const today = dayjs(new Date()).format(ISO_DATE_FORMAT);
      const { dayOrder, weekOrder } = calculateNoteDayAndWeek(today, plantStartedAt);

      // console.log()

      setFieldValue("dayDate", today);
      setFieldValue("dayOrder", dayOrder.toString());
      setFieldValue("weekOrder", weekOrder.toString());

      return;
    }

    const { dayOrder, weekOrder } = calculateNoteDayAndWeek(values.dayDate, plantStartedAt);

    setFieldValue("dayOrder", dayOrder.toString());
    setFieldValue("weekOrder", weekOrder.toString());
  }, [plantStartedAt, values.dayDate, setFieldValue]);

  return {
    handleAutoFill,
    autofillEnabled: !!plantStartedAt,
  };
};

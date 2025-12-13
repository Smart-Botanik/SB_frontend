import { useDispatch } from "react-redux";

import { ETdsUnit } from "@/core/enums";
import { useAppSelector } from "@/core/hooks";
import { commonSlice } from "@/core/store";

export const useTdsUnit = () => {
  const dispatch = useDispatch();
  const tdsUnit = useAppSelector((state) => state.common.tdsUnit);
  const setTdsUnit = (tdsUnit: ETdsUnit) => {
    dispatch(commonSlice.actions.setTdsUnit(tdsUnit));
  };

  return {
    tdsUnit,
    setTdsUnit,
  };
};

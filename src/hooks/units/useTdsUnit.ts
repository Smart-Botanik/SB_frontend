import { useDispatch } from "react-redux";

import { useAppSelector } from "@/hooks";
import { commonSlice } from "@/store";
import { ETdsUnit } from "@/enums";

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

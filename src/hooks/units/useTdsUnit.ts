import { useDispatch } from "react-redux";

import { ETdsUnit } from "@/enums";
import { useAppSelector } from "@/hooks";
import { commonSlice } from "@/store";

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

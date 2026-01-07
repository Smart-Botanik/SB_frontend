import { useDispatch } from "react-redux";

import { commonSlice } from "../../store/commonSlice";

import { ELengthUnit } from "@/core/enums";
import { useAppSelector } from "@/core/hooks";

export const useLengthUnit = () => {
  const dispatch = useDispatch();
  const lengthUnit = useAppSelector((state) => state.common.lengthUnit);
  const setLengthUnit = (volume: ELengthUnit) => {
    dispatch(commonSlice.actions.setLengthUnit(volume));
  };

  return {
    lengthUnit,
    setLengthUnit,
  };
};

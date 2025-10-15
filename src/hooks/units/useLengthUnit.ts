import { useDispatch } from "react-redux";

import { commonSlice } from "../../store/commonSlice";

import { ELengthUnit } from "@/enums";
import { useAppSelector } from "@/hooks";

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

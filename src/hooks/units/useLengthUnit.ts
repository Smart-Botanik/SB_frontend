import { useDispatch } from "react-redux";

import { commonSlice } from "../../store/commonSlice";
import { useAppSelector } from "@/hooks";
import { ELengthUnit } from "@/enums";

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

import { useDispatch } from "react-redux";

import { EVolumeUnit } from "@/enums";
import { useAppSelector } from "@/hooks";
import { commonSlice } from "@/store";

export const useVolumeUnit = () => {
  const dispatch = useDispatch();
  const volumeUnit = useAppSelector((state) => state.common.volumeUnit);
  const setVolumeUnit = (volume: EVolumeUnit) => {
    dispatch(commonSlice.actions.setVolumeUnit(volume));
  };

  return {
    volumeUnit,
    setVolumeUnit,
  };
};

import { useDispatch } from "react-redux";

import { EVolumeUnit } from "@/core/enums";
import { useAppSelector } from "@/core/hooks";
import { commonSlice } from "@/core/store";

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

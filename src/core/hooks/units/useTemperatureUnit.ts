import { useDispatch } from "react-redux";

import { ETemperatureUnit } from "@/core/enums";
import { useAppSelector } from "@/core/hooks";
import { commonSlice } from "@/core/store";

export const useTemperatureUnit = () => {
  const dispatch = useDispatch();
  const temperatureUnit = useAppSelector(
    (state) => state.common.temperatureUnit
  );
  const setTemperatureUnit = (volume: ETemperatureUnit) => {
    dispatch(commonSlice.actions.setTemperatureUnit(volume));
  };

  return {
    temperatureUnit,
    setTemperatureUnit,
  };
};

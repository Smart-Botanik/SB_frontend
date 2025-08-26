import { useDispatch } from "react-redux";

import { useAppSelector } from "@/hooks";
import { commonSlice } from "@/store";
import { ETemperatureUnit } from "@/enums";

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

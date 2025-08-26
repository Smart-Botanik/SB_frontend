import { useDispatch } from "react-redux";

import { commonSlice } from "@/store";
import { useAppSelector } from "@/hooks";

import { EVolumeUnit } from "@/enums";

export const useNutritionVolumeUnit = () => {
  const dispatch = useDispatch();
  const nutritionVolumeUnit = useAppSelector(
    (state) => state.common.nutrientVolumeUnit
  );
  const setNutritionVolumeUnit = (volume: EVolumeUnit) => {
    dispatch(commonSlice.actions.setNutritionVolumeUnit(volume));
  };

  return {
    nutritionVolumeUnit,
    setNutritionVolumeUnit,
  };
};

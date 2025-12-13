import { useDispatch } from "react-redux";

import { EVolumeUnit } from "@/core/enums";
import { useAppSelector } from "@/core/hooks";
import { commonSlice } from "@/core/store";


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

import { useDispatch } from "react-redux";

import { EVolumeUnit } from "@/enums";
import { useAppSelector } from "@/hooks";
import { commonSlice } from "@/store";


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

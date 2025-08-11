import { AddButtonBar } from "@/molecules";

import PlantIcon from "@/assets/plant_icon.svg?react";

export const AddPlantBar = () => {
  return <AddButtonBar icon={<PlantIcon />}>+ Добавить растение</AddButtonBar>;
};

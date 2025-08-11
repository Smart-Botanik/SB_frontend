import { AddButtonBar } from "@/molecules";

import LampIcon from "@/assets/led_lamp.svg?react";

export const AddLampsBar = () => {
  return <AddButtonBar icon={<LampIcon />}>+ Добавить лампу</AddButtonBar>;
};

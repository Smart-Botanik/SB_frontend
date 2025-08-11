import { AddButtonBar } from "@/molecules";

import VentilationIcon from "@/assets/ventilation_fan.svg?react";

export const AddVentilationBar = () => {
  return (
    <AddButtonBar icon={<VentilationIcon />}>
      + Добавить вентилятор
    </AddButtonBar>
  );
};

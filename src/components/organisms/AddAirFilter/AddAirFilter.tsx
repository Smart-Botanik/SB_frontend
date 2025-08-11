import { AddButtonBar } from "@/molecules";

import TentIcon from "@/assets/air_filter.svg?react";

export const AddAirFilter = () => {
  return <AddButtonBar icon={<TentIcon />}>+ Добавить фильтр</AddButtonBar>;
};

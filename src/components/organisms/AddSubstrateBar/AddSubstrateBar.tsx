import { AddButtonBar } from "@/molecules";

import SubstrateIcon from "@/assets/substrate.svg?react";

export const AddSubstrateBar = () => {
  return (
    <AddButtonBar icon={<SubstrateIcon />}>+ Добавить субстрат</AddButtonBar>
  );
};

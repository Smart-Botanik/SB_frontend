import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import TentIcon from "@/assets/tent.svg?react";

import { useModalManager } from "@/hooks";
import { EProductCategory } from "@/enums";

export const AddGrowTentBar = () => {
  const { openModal, isOpened, closeModal } = useModalManager();

  return (
    <>
      <AddButtonBar icon={<TentIcon />} onClick={openModal}>
        + Добавить тент
      </AddButtonBar>
      {isOpened && (
        <ProductsModal
          title="Добавить тент"
          category={EProductCategory.VENTILATION}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

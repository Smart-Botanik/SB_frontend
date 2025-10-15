import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import TentIcon from "@/assets/tent.svg?react";
import { EProductCategory } from "@/enums";
import { useModalManager } from "@/hooks";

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

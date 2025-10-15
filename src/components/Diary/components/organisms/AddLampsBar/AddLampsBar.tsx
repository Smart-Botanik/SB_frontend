import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EProductCategory } from "@/enums";
import { useModalManager } from "@/hooks";


export const AddLampsBar = () => {
  const { openModal, isOpened, closeModal } = useModalManager();

  return (
    <>
      <AddButtonBar icon={<LampIcon />} onClick={openModal}>
        + Добавить лампу
      </AddButtonBar>
      {isOpened && (
        <ProductsModal
          title="Добавить лампу"
          category={EProductCategory.VENTILATION}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

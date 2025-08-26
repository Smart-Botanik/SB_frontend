import { AddButtonBar } from "@/molecules";
import { ProductsModal } from "../../../../Modals";

import { useModalManager } from "@/hooks";
import { EProductCategory } from "@/enums";

import LampIcon from "@/assets/led_lamp.svg?react";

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

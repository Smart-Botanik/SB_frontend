import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import VentilationIcon from "@/assets/ventilation_fan.svg?react";

import { useModalManager } from "@/hooks";
import { EProductCategory } from "@/enums";

export const AddVentilationBar = () => {
  const { openModal, isOpened, closeModal } = useModalManager();

  return (
    <>
      <AddButtonBar icon={<VentilationIcon />} onClick={openModal}>
        + Добавить вентилятор
      </AddButtonBar>
      {isOpened && (
        <ProductsModal
          title="Добавить вентилятор"
          category={EProductCategory.VENTILATION}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

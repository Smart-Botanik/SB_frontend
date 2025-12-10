import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import VentilationIcon from "@/assets/ventilation_fan.svg?react";
import { EBrandCategory, EProductCategory } from "@/enums";
import { useModalManager } from "@/hooks";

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
          productCategory={EProductCategory.VENTILATION}
          brandCategory={EBrandCategory.VENTILATION}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

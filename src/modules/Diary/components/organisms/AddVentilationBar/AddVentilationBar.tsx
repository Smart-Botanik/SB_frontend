import { AddButtonBar } from "@/core/components/molecules";

import { ProductsModal } from "@/modules/Modals";

import VentilationIcon from "@/assets/ventilation_fan.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";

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

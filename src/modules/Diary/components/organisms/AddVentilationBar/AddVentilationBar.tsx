

import VentilationIcon from "@/assets/ventilation_fan.svg?react";
import { AddButtonBar } from "@/core/components/molecules";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";
import { ProductsModal } from "@/modules/Modals";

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

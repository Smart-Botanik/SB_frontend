import { AddButtonBar } from "@/core/components/molecules";

import { ProductsModal } from "@/modules/Modals";

import AirFilterIcon from "@/assets/air_filter.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";

export const AddAirFilter = () => {
  const { openModal, isOpened, closeModal } = useModalManager();

  return (
    <>
      <AddButtonBar icon={<AirFilterIcon />} onClick={openModal}>
        + Добавить Фильтр
      </AddButtonBar>
      {isOpened && (
        <ProductsModal
          title="Добавить фильтр воздуха"
          productCategory={EProductCategory.FILTER}
          brandCategory={EBrandCategory.FILTER}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

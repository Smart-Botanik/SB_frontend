import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import AirFilterIcon from "@/assets/air_filter.svg?react";
import { EProductCategory } from "@/enums";
import { useModalManager } from "@/hooks";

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
          category={EProductCategory.SEED}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

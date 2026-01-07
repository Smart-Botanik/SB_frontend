import { AddButtonBar } from "@/core/components/molecules";

import { ProductsModal } from "@/modules/Modals";

import TentIcon from "@/assets/tent.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";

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
          productCategory={EProductCategory.TENT}
          brandCategory={EBrandCategory.TENT}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

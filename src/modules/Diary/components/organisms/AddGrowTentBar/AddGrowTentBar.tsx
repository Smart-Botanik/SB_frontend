

import TentIcon from "@/assets/tent.svg?react";
import { AddButtonBar } from "@/core/components/molecules";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";
import { ProductsModal } from "@/modules/Modals";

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

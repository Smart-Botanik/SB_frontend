import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import SubstrateIcon from "@/assets/substrate.svg?react";

import { useModalManager } from "@/hooks";
import { EProductCategory } from "@/enums";

export const AddSubstrateBar = () => {
  const { openModal, isOpened, closeModal } = useModalManager();

  return (
    <>
      <AddButtonBar icon={<SubstrateIcon />} onClick={openModal}>
        + Добавить субстрат
      </AddButtonBar>
      {isOpened && (
        <ProductsModal
          title="Добавить субстрат"
          category={EProductCategory.SUBSTRATE}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

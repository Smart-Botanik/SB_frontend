import { AddButtonBar } from "@/molecules";

import { ProductsModal } from "../../../../Modals";

import PlantIcon from "@/assets/plant_icon.svg?react";

import { useModalManager } from "@/hooks";
import { EProductCategory } from "@/enums";

export const AddPlantBar = () => {
  const { openModal, isOpened, closeModal } = useModalManager();

  return (
    <>
      <AddButtonBar icon={<PlantIcon />} onClick={openModal}>
        + Добавить растение
      </AddButtonBar>
      {isOpened && (
        <ProductsModal
          title="Добавить растение"
          category={EProductCategory.SEED}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

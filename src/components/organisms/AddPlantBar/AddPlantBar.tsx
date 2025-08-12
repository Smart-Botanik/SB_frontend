import { useState } from "react";

import { AddButtonBar } from "@/molecules";
import { ProductsModal } from "../ProductsModal";

import { EBrandCategory } from "@/enums";

import PlantIcon from "@/assets/plant_icon.svg?react";

export const AddPlantBar = () => {
  const [isModalOpened, setIsModalOpened] = useState(false);

  const handleOpenModal = () => setIsModalOpened(true);
  const handleCloseModal = () => setIsModalOpened(false);

  return (
    <>
      <AddButtonBar icon={<PlantIcon />} onClick={handleOpenModal}>
        + Добавить растение
      </AddButtonBar>
      {isModalOpened && (
        <ProductsModal
          title="Добавить растение"
          category={EBrandCategory.SEED}
          open={isModalOpened}
          onCancel={handleCloseModal}
        />
      )}
    </>
  );
};

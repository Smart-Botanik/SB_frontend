import React, { useCallback } from "react";

import { useFormikContext } from "formik";

import { ProductsBar } from "../ProductsBar";

import type { IPlant } from "@/interfaces/IPlant";

import type { ICreateDiaryForm, IProduct } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";

interface IAddPlantBarProps {
  fieldName: string;
  disabled?: boolean;
}

export const AddPlantBar: React.FC<IAddPlantBarProps> = ({ fieldName, disabled }) => {
  const formik = useFormikContext<ICreateDiaryForm>();
  const field = fieldName as keyof ICreateDiaryForm;
  const plants = formik.values[field] as IPlant[] | undefined;

  const handleRemove = useCallback(
    (item: IPlant) => {
      const currentItems = plants as IPlant[];
      const updatedItems = currentItems.filter(plant => plant.id !== item.id);

      formik.setFieldValue(field, updatedItems);
    },
    [field, formik, plants]
  );

  const items =
    plants?.map((plant: IPlant) => (
      <ProductsBar.Item
        key={plant.id}
        item={plant.product}
        fieldName={fieldName}
        onRemove={() => handleRemove(plant)}
      />
    )) || [];

  return (
    <ProductsBar
      disabled={disabled}
      icon={<PlantIcon />}
      fieldName={fieldName}
      addText="Добавить растение"
      items={items}
      productCategory={EProductCategory.SEED}
      brandCategory={EBrandCategory.BREADER}
    />
  );
};

import React, { useCallback } from "react";

import { useFormikContext } from "formik";

import { ProductsBar } from "../ProductsBar";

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
  const plants = formik.values[field] as IProduct[];

  const handleRemove = useCallback(
    (item: IProduct) => {
      const currentItems = formik.values[field] as IProduct[];
      const updatedItems = currentItems.filter(product => product.id !== item.id);
      formik.setFieldValue(field, updatedItems);
    },
    [field, formik]
  );

  const items =
    plants?.map((plant: IProduct) => (
      <ProductsBar.Item
        key={plant.id}
        item={plant}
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

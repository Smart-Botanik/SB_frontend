import React, { useCallback } from "react";

import { useFormikContext } from "formik";

import { ProductsBar } from "../ProductsBar";

import type { ICreateDiaryForm, IProduct } from "@/interfaces";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";

interface IAddLampsBarProps {
  fieldName: string;
  disabled?: boolean;
}

export const AddLampsBar: React.FC<IAddLampsBarProps> = ({ fieldName, disabled }) => {
  const formik = useFormikContext<ICreateDiaryForm>();
  const field = fieldName as keyof ICreateDiaryForm;
  const lamps = formik.values[field] as IProduct[];

  const handleRemove = useCallback(
    (item: IProduct) => {
      const currentItems = formik.values[field] as IProduct[];
      const updatedItems = currentItems.filter(product => product.id !== item.id);
      formik.setFieldValue(field, updatedItems);
    },
    [field, formik]
  );

  const items =
    lamps?.map((lamp: IProduct) => (
      <ProductsBar.Item
        key={lamp.id}
        item={lamp}
        fieldName={fieldName}
        onRemove={() => handleRemove(lamp)}
      />
    )) || [];

  return (
    <ProductsBar
      disabled={disabled}
      icon={<LampIcon />}
      fieldName={fieldName}
      addText="Добавить лампу"
      items={items}
      productCategory={EProductCategory.LAMP}
      brandCategory={EBrandCategory.LAMP}
    />
  );
};

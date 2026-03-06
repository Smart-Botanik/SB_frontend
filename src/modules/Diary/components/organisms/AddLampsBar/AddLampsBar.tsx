import React, { useCallback } from "react";

import { useFormikContext } from "formik";

import { ProductsBar } from "../ProductsBar";

import type { IProduct } from "@/interfaces";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";

interface IAddLampsBarProps {
  fieldName: string;
  disabled?: boolean;
}

export const AddLampsBar: React.FC<IAddLampsBarProps> = ({ fieldName, disabled }) => {
  const formik = useFormikContext<any>();
  const lamps = (formik.values?.[fieldName] as IProduct[]) ?? [];

  const handleRemove = useCallback(
    (item: IProduct) => {
      const currentItems = ((formik.values?.[fieldName] as IProduct[]) ?? []) as IProduct[];
      const updatedItems = currentItems.filter(product => product.id !== item.id);
      formik.setFieldValue(fieldName, updatedItems);
    },
    [fieldName, formik]
  );
  const handleSelect = useCallback(
    (item: IProduct) => {
      const currentItems = ((formik.values?.[fieldName] as IProduct[]) ?? []) as IProduct[];
      const updatedItems = [...currentItems, item];
      formik.setFieldValue(fieldName, updatedItems);
    },
    [fieldName, formik]
  );

  const items =
    lamps?.map((lamp: IProduct) => (
      <ProductsBar.Item key={lamp.id} item={lamp} onRemove={() => handleRemove(lamp)} />
    )) || [];

  const addButtonId =
    fieldName === "vegetationLamps"
      ? "add-vegetation-lamp-btn"
      : fieldName === "bloomLamps"
        ? "add-bloom-lamp-btn"
        : undefined;

  return (
    <ProductsBar
      disabled={disabled}
      icon={<LampIcon />}
      addText="Добавить лампу"
      items={items}
      onSelect={handleSelect}
      productCategory={EProductCategory.LAMP}
      brandCategory={EBrandCategory.LAMP}
      addButtonId={addButtonId}
    />
  );
};

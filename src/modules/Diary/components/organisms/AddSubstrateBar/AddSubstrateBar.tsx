import React, { useCallback } from "react";

import { useFormikContext } from "formik";

import { ProductsBar } from "../ProductsBar";

import type { ICreateDiaryForm, IProduct } from "@/interfaces";

import SubstrateIcon from "@/assets/substrate.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";

interface IAddSubstrateBarProps {
  fieldName: string;
  disabled?: boolean;
}

export const AddSubstrateBar: React.FC<IAddSubstrateBarProps> = ({ fieldName, disabled }) => {
  const formik = useFormikContext<ICreateDiaryForm>();
  const field = fieldName as "substrates";
  const substrates = (formik.values[field] ?? []) as IProduct[];

  const handleRemove = useCallback(
    (item: IProduct) => {
      const currentItems = ((formik.values[field] ?? []) as IProduct[]) ?? [];
      const updatedItems = currentItems.filter(product => product.id !== item.id);
      formik.setFieldValue(field, updatedItems);
    },
    [field, formik]
  );

  const items =
    substrates?.map((substrate: IProduct) => (
      <ProductsBar.Item
        key={substrate.id}
        item={substrate}
        onRemove={() => handleRemove(substrate)}
      />
    )) || [];

  return (
    <ProductsBar
      disabled={disabled}
      icon={<SubstrateIcon />}
      addText="Добавить субстрат"
      items={items}
      productCategory={EProductCategory.SUBSTRATE}
      brandCategory={EBrandCategory.SUBSTRATE}
      onSelect={() => {
        return;
      }}
    />
  );
};

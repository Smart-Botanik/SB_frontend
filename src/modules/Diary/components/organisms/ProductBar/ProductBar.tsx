import React, { useCallback } from "react";

import { useFormikContext } from "formik";

import { AddButtonBar } from "@/core/components/molecules";

import { ProductsModal } from "@/modules/Modals";

import styles from "./ProductsBar.module.scss";

import type { ICreateDiaryForm, IProduct } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";

interface IProductsBarProps {
  fieldName: string;
  addText: string;
  items: React.ReactElement[];
}

interface IProductsBarItemProps {
  item: IProduct;
}

export const ProductsBar = ({ fieldName, addText, items }: IProductsBarProps) => {
  const { openModal, isOpened, closeModal } = useModalManager();
  const formik = useFormikContext<ICreateDiaryForm>();
  const field = fieldName as keyof ICreateDiaryForm;

  const handleSelect = useCallback(
    (item: IProduct) => {
      formik.setFieldValue(field, [...(formik.values[field] || []), item]);
      closeModal();
    },
    [closeModal, field, formik]
  );

  return (
    <>
      <div className={styles.productsBar}>
        {items.map((item, index) => (
          <div key={index}>{item}</div>
        ))}

        <AddButtonBar className={styles.addButton} icon={<PlantIcon />} onClick={openModal}>
          {addText}
        </AddButtonBar>
      </div>
      {isOpened && (
        <ProductsModal
          title="Добавить растение"
          productCategory={EProductCategory.SEED}
          brandCategory={EBrandCategory.BREADER}
          onSelect={handleSelect}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

const ProductsBarItem: React.FC<IProductsBarItemProps> = ({ item }) => {
  return <div key={item.id}>{item.name}</div>;
};

ProductsBar.Item = ProductsBarItem;

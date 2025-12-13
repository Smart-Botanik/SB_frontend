import React, { useCallback } from "react";

import { CloseOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useFormikContext } from "formik";

import styles from "./ProductsBar.module.scss";

import type { ICreateDiaryForm, IProduct } from "@/interfaces";

import { AddButtonBar } from "@/core/components";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";
import { ProductsModal } from "@/modules/Modals";

interface IProductsBarProps {
  fieldName: string;
  addText: string;
  items: React.ReactElement[];
  icon: React.ReactNode;
  productCategory: EProductCategory;
  brandCategory: EBrandCategory;

  disabled?: boolean;
}

interface IProductsBarItemProps {
  item: IProduct;
  fieldName: string;
  onRemove?: () => void;
}

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map(word => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const ProductsBar = ({
  fieldName,
  addText,
  items,
  icon,
  productCategory,
  brandCategory,
  disabled,
}: IProductsBarProps) => {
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

  const handleRemove = useCallback(
    (item: IProduct) => {
      const field = fieldName as keyof ICreateDiaryForm;
      const currentItems = formik.values[field] as IProduct[];
      const updatedItems = currentItems.filter(product => product.id !== item.id);
      formik.setFieldValue(field, updatedItems);
    },
    [fieldName, formik]
  );

  const hasItems = items.length > 0;

  return (
    <>
      <div className={hasItems ? styles.productsBarWithItems : styles.productsBar}>
        {items.map((item, index) => (
          <div key={index} className={styles.item}>
            {React.isValidElement(item)
              ? React.cloneElement(item, {
                  ...(item.props as IProductsBarItemProps),
                  onRemove: () => handleRemove((item.props as IProductsBarItemProps).item),
                } as Partial<IProductsBarItemProps>)
              : item}
          </div>
        ))}

        <AddButtonBar
          disabled={disabled}
          block={!hasItems}
          className={hasItems ? styles.addButtonInline : styles.addButton}
          icon={icon}
          onClick={openModal}
        >
          + {addText}
        </AddButtonBar>
      </div>
      {isOpened && (
        <ProductsModal
          title={addText}
          productCategory={productCategory}
          brandCategory={brandCategory}
          onSelect={handleSelect}
          open={isOpened}
          onCancel={closeModal}
        />
      )}
    </>
  );
};

const ProductsBarItem: React.FC<IProductsBarItemProps> = ({ item, onRemove }) => {
  return (
    <Button className={styles.item}>
      <Button
        icon={<CloseOutlined />}
        size="small"
        className={styles.removeButton}
        onClick={onRemove}
      ></Button>
      <div className={styles.logo}>{getInitials(item.name)}</div>
      <div className={styles.productName}>{item.name}</div>
      <div className={styles.brandName}>{item.brand?.name || "Бренд"}</div>
    </Button>
  );
};

ProductsBar.Item = ProductsBarItem;

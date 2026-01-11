import React, { useCallback } from "react";

import { CloseOutlined } from "@ant-design/icons";
import { Button, Flex, Tooltip } from "antd";

import styles from "./ProductsBar.module.scss";

import type { IProduct } from "@/interfaces";

import { AddButtonBar } from "@/core/components";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";
import { getInitials } from "@/core/utils";
import { ProductsModal } from "@/modules/Modals";

interface IProductsBarProps {
  addText: string;
  items?: React.ReactElement[];
  icon: React.ReactNode;
  productCategory: EProductCategory;
  brandCategory: EBrandCategory;
  disabled?: boolean;
  onSelect: (item: IProduct) => void;
}

interface IProductsBarItemProps {
  item: IProduct;
  onRemove?: () => void;
  statusIcon?: React.ReactNode;
  statusIconTooltip?: string;
}

export const ProductsBar = ({
  addText,
  items = [],
  icon,
  productCategory,
  brandCategory,
  disabled,
  onSelect,
}: IProductsBarProps) => {
  const { openModal, isOpened, closeModal } = useModalManager();

  // Multiple mode: работает с массивом
  // const formikValues =
  //   mode === "multiple"
  //     ? ((formik.values as Record<string, unknown>)[fieldName] as IProduct[] | undefined)
  //     : undefined;

  // // Single mode: читаем значение из formik, если singleValue не передан
  // const singleFormikValue =
  //   mode === "single"
  //     ? ((formik.values as Record<string, unknown>)[fieldName] as IProduct | undefined)
  //     : undefined;
  // const currentSingleValue = singleValue ?? singleFormikValue;

  const handleSelect = useCallback(
    (item: IProduct) => {
      // if (mode === "single") {
      //   if (onSingleSelect) {
      //     onSingleSelect(item);
      //   } else {
      //     formik.setFieldValue(fieldName, item);
      //   }
      // } else {
      //   // Multiple mode: добавляем в массив
      //   formik.setFieldValue(fieldName, [...(formikValues || []), item]);
      // }
      if (onSelect) {
        onSelect(item);
      }
      closeModal();
    },
    [closeModal, onSelect]
  );

  // Для single mode используем currentSingleValue, для multiple - items
  // const hasItems = mode === "single" ? !!currentSingleValue : items.length > 0;

  return (
    <>
      <Flex gap={16} wrap>
        {/* <div className={hasItems ? styles.productsBarWithItems : styles.productsBar}> */}
        {/* {mode === "single" && currentSingleValue && (
          <div className={styles.item}>
            <Button
              icon={<CloseOutlined />}
              size="small"
              className={styles.removeButton}
              onClick={() => {
                if (onSingleRemove) {
                  onSingleRemove();
                } else {
                  formik.setFieldValue(fieldName, undefined);
                }
              }}
            />
            <div className={styles.logo}>{getInitials(currentSingleValue.name)}</div>
            <div className={styles.productName}>{currentSingleValue.name}</div>
            <div className={styles.brandName}>{currentSingleValue.brand?.name || "Бренд"}</div>
          </div>
        )} */}

        {/* {mode === "multiple" && */}
        {items.map((item, index) => (
          <div key={index} className={styles.item}>
            {item}
          </div>
        ))}
        {/* // ))} */}

        <AddButtonBar
          disabled={disabled}
          // block={!hasItems}
          // className={hasItems ? styles.addButtonInline : styles.addButton}
          icon={icon}
          onClick={openModal}
        >
          + {addText}
        </AddButtonBar>
      </Flex>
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

const ProductsBarItem: React.FC<IProductsBarItemProps> = ({
  item,
  onRemove,
  statusIcon,
  statusIconTooltip,
}) => {
  return (
    <div className={styles.item}>
      <Button
        icon={<CloseOutlined />}
        size="small"
        className={styles.removeButton}
        onClick={onRemove}
      ></Button>
      <div className={styles.logo}>{getInitials(item.name)}</div>
      <div className={styles.productName}>{item.name}</div>
      <div className={styles.brandName}>{item.brand?.name || "Бренд"}</div>
      {statusIcon && (
        <div className={styles.statusIcon}>
          {statusIconTooltip ? (
            <Tooltip title={statusIconTooltip} placement="bottom">
              <span className={styles.statusIconWrapper}>{statusIcon}</span>
            </Tooltip>
          ) : (
            statusIcon
          )}
        </div>
      )}
    </div>
  );
};

ProductsBar.Item = ProductsBarItem;

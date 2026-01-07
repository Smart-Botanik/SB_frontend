import React, { useCallback } from "react";

import { CloseOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useFormikContext } from "formik";

import styles from "../ProductsBar/ProductsBar.module.scss";

import type { ICreatePlantForm, IProduct } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { AddButtonBar } from "@/core/components";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useModalManager } from "@/core/hooks";
import { ProductsModal } from "@/modules/Modals";

interface IAddSinglePlantBarProps {
  fieldName: string;
  disabled?: boolean;
}

const getInitials = (name = "") => {
  return name.length > 0
    ? name
        .split(" ")
        .map(word => word.charAt(0))
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "";
};

export const AddSinglePlantBar: React.FC<IAddSinglePlantBarProps> = ({ fieldName, disabled }) => {
  const formik = useFormikContext<ICreatePlantForm>();
  const { openModal, isOpened, closeModal } = useModalManager();
  const product = formik.values[fieldName as keyof ICreatePlantForm] as IProduct | undefined;

  console.log(formik.values);

  const handleSelect = useCallback(
    (item: IProduct) => {
      formik.setFieldValue(fieldName, item);
      closeModal();
    },
    [closeModal, fieldName, formik]
  );

  const handleRemove = useCallback(() => {
    formik.setFieldValue(fieldName, undefined);
  }, [fieldName, formik]);

  const hasProduct = !!product;

  return (
    <>
      <div className={hasProduct ? styles.productsBarWithItems : styles.productsBar}>
        {product && (
          <div className={styles.item}>
            <Button
              icon={<CloseOutlined />}
              size="small"
              className={styles.removeButton}
              onClick={handleRemove}
            />
            <div className={styles.logo}>{getInitials(product.name)}</div>
            <div className={styles.productName}>{product.name}</div>
            <div className={styles.brandName}>{product.brand?.name || "Бренд"}</div>
          </div>
        )}

        {!product && (
          <AddButtonBar
            disabled={disabled}
            block={!hasProduct}
            className={hasProduct ? styles.addButtonInline : styles.addButton}
            icon={<PlantIcon />}
            onClick={openModal}
          >
            + Добавить растение
          </AddButtonBar>
        )}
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

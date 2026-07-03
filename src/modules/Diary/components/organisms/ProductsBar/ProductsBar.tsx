import React, { useCallback } from "react";

import { CloseOutlined } from "@ant-design/icons";
import { Button, Flex, Tooltip } from "antd";
import cn from "classnames";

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
  limit?: number;
  addButtonId?: string;
  addButtonVariant?: "default" | "compact";
  onAddClick?: () => void;
  onSelect: (item: IProduct) => void;
  getItemId?: (index: number, item: React.ReactElement) => string | undefined;
  getItemOnClick?: (index: number, item: React.ReactElement) => (() => void) | undefined;
}

interface IProductsBarItemProps {
  item: IProduct;
  /** Compact card for dense layouts (e.g. batch modal). Default keeps 160×90. */
  variant?: "default" | "compact";
  statusIcon?: React.ReactNode;
  statusIconTooltip?: string;
  removeButtonId?: string;

  onRemove?: () => void;
}

export const ProductsBar = ({
  addText,
  items = [],
  icon,
  productCategory,
  brandCategory,
  disabled,
  limit = 10,
  addButtonId,
  addButtonVariant = "default",
  onAddClick,
  onSelect,
  getItemId,
  getItemOnClick,
}: IProductsBarProps) => {
  const { closeModal, openModal, isOpened } = useModalManager();

  const handleSelect = useCallback(
    (item: IProduct) => {
      if (onSelect) {
        onSelect(item);
      }
      closeModal();
    },
    [closeModal, onSelect]
  );

  return (
    <>
      <Flex
        gap={addButtonVariant === "compact" ? 8 : 16}
        wrap
        className={addButtonVariant === "compact" ? styles.compactBar : undefined}
      >
        {items.map((item, index) => {
          const itemId = getItemId ? getItemId(index, item) : undefined;
          const onClick = getItemOnClick ? getItemOnClick(index, item) : undefined;
          return (
            <div
              key={index}
              className={
                addButtonVariant === "compact" ? styles.compactItemShell : styles.itemShell
              }
              id={itemId}
              onClick={e => {
                const target = e.target as HTMLElement | null;
                const targetId = target?.id || "";
                if (targetId.startsWith("remove-")) {
                  return;
                }
                if (target?.tagName === "BUTTON") {
                  return;
                }
                onClick?.();
              }}
              style={onClick ? { cursor: "pointer" } : undefined}
            >
              {item}
            </div>
          );
        })}

        {limit && items.length < limit && (
          <AddButtonBar
            id={
              addButtonId ||
              (addText === "Добавить растение"
                ? "add-plant-btn"
                : addText === "Добавить лампу"
                  ? "add-lamp-btn"
                  : undefined)
            }
            disabled={disabled}
            icon={icon}
            variant={addButtonVariant}
            onClick={onAddClick || openModal}
          >
            {addButtonVariant === "compact" ? addText : `+ ${addText}`}
          </AddButtonBar>
        )}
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
  variant = "default",
  onRemove,
  statusIcon,
  statusIconTooltip,
  removeButtonId,
}) => {
  return (
    <div className={cn(styles.item, variant === "compact" && styles.itemCompact)}>
      <Button
        icon={<CloseOutlined />}
        id={removeButtonId || "remove-product-btn"}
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

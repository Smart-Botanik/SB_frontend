import React, { useState } from "react";

import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Flex, Input, Modal } from "antd";

import styles from "./ProductsModa.module.scss";

import type { IBrand, IProduct } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { BrandsList } from "@/modules/Brands";
import { ProductsList } from "@/modules/Products";

interface IProductsModalProps {
  brandCategory: EBrandCategory;
  productCategory: EProductCategory;
  title: string;
  open: boolean;

  onSelect?: (item: IProduct) => void;
  onCancel: () => void;
}

export const ProductsModal: React.FC<IProductsModalProps> = ({
  brandCategory,
  productCategory,
  title,
  open,

  onSelect = () => void 0,
  onCancel,
}) => {
  const [query, setQuery] = useState("");
  const [choosenBrand, setChoosenBrand] = useState<IBrand>();
  console.log("choosenBrand", choosenBrand);

  return (
    <Modal
      open={open}
      title={title}
      onCancel={onCancel}
      footer={
        <div className={styles.footer}>
          <Button type="primary" size="middle" onClick={onCancel}>
            Закрыть
          </Button>
        </div>
      }
    >
      <Flex className={styles.inputWrapper} vertical={false} align="center" gap={14}>
        {choosenBrand && (
          <>
            <Button
              icon={<ArrowLeftOutlined style={{ color: "#000" }} />}
              size="small"
              type="text"
              onClick={() => setChoosenBrand(undefined)}
            />
            <img
              className={styles.chooseBrandImg}
              src={choosenBrand.avatar.url}
              alt="Selected Brand Image"
            />
          </>
        )}

        <Input
          placeholder="Поиск..."
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
        />
      </Flex>

      <div>
        {choosenBrand ? (
          <ProductsList
            category={productCategory}
            query={query}
            brandId={choosenBrand.id}
            onSelect={onSelect}
          />
        ) : (
          <BrandsList category={brandCategory} query={query} onSelect={setChoosenBrand} />
        )}
      </div>
    </Modal>
  );
};

import React, { useState } from "react";
import { Button, Flex, Input, Modal } from "antd";

import { BrandsList } from "../../../Brands/organisms";
import { ProductsList } from "../../../Products/organisms";

import styles from "./ProductsModa.module.scss";

import { EProductCategory } from "@/enums";

import type { IBrand, IProduct } from "@/interfaces";

interface IProductsModalProps {
  category: EProductCategory;
  title: string;
  open: boolean;

  onSelect: (item: IProduct) => void;
  onCancel: () => void;
}

export const ProductsModal: React.FC<IProductsModalProps> = ({
  category,
  title,
  open,

  onSelect,
  onCancel,
}) => {
  const [query, setQuery] = useState("");
  const [choosenBrand, setChoosenBrand] = useState<IBrand>();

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
      <Flex
        className={styles.inputWrapper}
        vertical={false}
        align="center"
        gap={14}
      >
        {choosenBrand && (
          <img
            className={styles.chooseBrandImg}
            src={choosenBrand.avatar}
            alt="Selected Brand Image"
          />
        )}
        <Input
          placeholder="Поиск..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Flex>

      <div>
        {choosenBrand ? (
          <ProductsList
            category={category}
            query={query}
            brandId={choosenBrand.id}
            onSelect={onSelect}
          />
        ) : (
          <BrandsList
            category={category}
            query={query}
            onSelect={setChoosenBrand}
          />
        )}
      </div>
    </Modal>
  );
};

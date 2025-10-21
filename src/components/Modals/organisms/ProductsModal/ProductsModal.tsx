import React, { useState } from "react";

import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Flex, Input, Modal, Image } from "antd";

import { BrandsList } from "../../../Brands/organisms";
import { ProductsList } from "../../../Products/organisms";

import styles from "./ProductsModa.module.scss";

import type { IBrand, IProduct } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/enums";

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
              icon={<ArrowLeftOutlined color="#000" />}
              size="small"
              variant="text"
              color="default"
              onClick={() => setChoosenBrand(undefined)}
            />
            <img
              className={styles.chooseBrandImg}
              src={choosenBrand.avatar.url}
              alt="Selected Brand Image"
            />
          </>
        )}

        <Input placeholder="Поиск..." value={query} onChange={e => setQuery(e.target.value)} />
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

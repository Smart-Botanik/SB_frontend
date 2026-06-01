import React from "react";

import { useIntersectionObserver } from "@siberiacancode/reactuse";
import { observer } from "mobx-react-lite";
import { Avatar, List, Spin } from "antd";

import { useProducts } from "../../../hooks";

import styles from "./ProductsList.module.scss";

import type { IProduct } from "@/interfaces";

import { EProductCategory } from "@/core/enums";

interface IProductsListProps {
  category: EProductCategory;
  query: string;
  brandId: string;

  onSelect: (product: IProduct) => void;
}

export const ProductsList: React.FC<IProductsListProps> = observer(function ProductsList({
  category,
  brandId,
  query,

  onSelect,
}) {
  const { products, isLoading, isLastPage, fetchNextPage } = useProducts(query, category, brandId);
  const { ref } = useIntersectionObserver<HTMLDivElement>({
    threshold: 1,
    onChange: entry => {
      if (entry.isIntersecting && !isLastPage && !isLoading) {
        fetchNextPage();
      }
    },
  });

  return (
    <List
      loading={isLoading}
      className={styles.list}
      dataSource={products}
      size="small"
      footer={
        <div ref={ref} className={styles.spinner}>
          <Spin spinning={!isLastPage} />
        </div>
      }
      renderItem={item => (
        <>
          <List.Item
            key={item.id}
            onClick={() => onSelect(item)}
            style={{
              cursor: "pointer",
            }}
          >
            <List.Item.Meta
              style={{
                display: "flex",
                alignItems: "center",
              }}
              avatar={<Avatar shape="square" src={item.avatar?.url} />}
              title={<span className={styles.listTitle}>{item.name}</span>}
            />
          </List.Item>
        </>
      )}
    />
  );
});

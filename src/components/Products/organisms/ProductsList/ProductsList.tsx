import React from "react";
import { Avatar, List, Spin } from "antd";
import { useIntersectionObserver } from "@siberiacancode/reactuse";

// import { useReadProductsInfiniteQuery } from "@/api";
import { productsGrphqlApi } from "@/api";

import { EProductCategory } from "@/enums";

import styles from "./ProductsList.module.scss";

import type { IProduct } from "@/interfaces";

interface IProductsListProps {
  category: EProductCategory;
  query: string;
  brandId: string;

  onSelect: (product: IProduct) => void;
}

export const ProductsList: React.FC<IProductsListProps> = ({
  category,
  // brandId,
  query,

  onSelect,
}) => {
  const { data, fetchNextPage, isLoading } =
    productsGrphqlApi.useReadProductsByCategoryInfiniteQuery({
      category,
      query,
    });

  const { ref } = useIntersectionObserver<HTMLDivElement>({
    threshold: 1,
    onChange: (entry) => {
      if (entry.isIntersecting) {
        fetchNextPage();
      }
    },
  });
  const products = data?.pages.reduce((acc, cur) => [...acc, ...cur], []);

  return (
    <List
      loading={isLoading}
      className={styles.list}
      dataSource={products}
      size="small"
      footer={
        <div ref={ref} className={styles.spinner}>
          <Spin />
        </div>
      }
      renderItem={(item) => (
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
              avatar={<Avatar shape="square" src={item.avatar} />}
              title={<span className={styles.listTitle}>{item.name}</span>}
            />
          </List.Item>
        </>
      )}
    />
  );
};

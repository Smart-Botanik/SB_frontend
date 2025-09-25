import React from "react";
import { Avatar, List, Spin } from "antd";
import { useIntersectionObserver } from "@siberiacancode/reactuse";

import { useReadBrandsInfiniteQuery, brandsApiGrphql } from "@/api";

import { EBrandCategory } from "@/enums";

import styles from "./BrandsList.module.scss";

import type { IBrand } from "@/interfaces";

interface IBrandsListProps {
  category: EBrandCategory;
  query: string;

  onSelect: (brand: IBrand) => void;
}

export const BrandsList: React.FC<IBrandsListProps> = ({
  category,
  query,
  onSelect,
}) => {
  const { data, isLoading, isSuccess, fetchNextPage } =
    brandsApiGrphql.useReadBrandsInfiniteQuery({
      query,
      category,
    });

  const { ref } = useIntersectionObserver<HTMLDivElement>({
    threshold: 1,
    onChange: (entry) => {
      if (entry.isIntersecting && !isLoading) {
        fetchNextPage();
      }
    },
  });
  const brands = data?.pages.reduce((acc, cur) => [...acc, ...cur], []);

  return (
    <List
      className={styles.list}
      dataSource={brands}
      size="small"
      footer={
        <div ref={ref} className={styles.spinner}>
          {isLoading && <Spin />}
        </div>
      }
      renderItem={(item) => (
        <>
          {console.log("item", item)}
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
              avatar={<Avatar shape="square" src={item.avatar.url} />}
              title={<span className={styles.listTitle}>{item.name}</span>}
              description={item.category}
            />
          </List.Item>
        </>
      )}
    />
  );
};

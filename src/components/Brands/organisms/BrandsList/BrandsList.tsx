import React from "react";

import { useIntersectionObserver } from "@siberiacancode/reactuse";
import { Avatar, List, Spin } from "antd";

import styles from "./BrandsList.module.scss";

import type { IBrand } from "@/interfaces";

import { EBrandCategory } from "@/enums";
import { useBrands } from "@/hooks";

interface IBrandsListProps {
  category: EBrandCategory;
  query: string;

  onSelect: (brand: IBrand) => void;
}

export const BrandsList: React.FC<IBrandsListProps> = ({ category, query, onSelect }) => {
  const { brands, isLoading, isLastPage, fetchNextPage } = useBrands(query, category);

  console.log("brands", brands, isLastPage);

  const { ref } = useIntersectionObserver<HTMLDivElement>({
    threshold: 1,
    onChange: entry => {
      console.log("entry", entry, isLoading, isLastPage);
      if (entry.isIntersecting && !isLoading && !isLastPage) {
        fetchNextPage();
      }
    },
  });

  return (
    <List
      className={styles.list}
      dataSource={brands}
      size="small"
      footer={
        <div ref={ref} className={styles.spinner}>
          <Spin spinning={!isLastPage} />
        </div>
      }
      renderItem={item => (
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

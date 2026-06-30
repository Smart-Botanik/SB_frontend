import React from "react";

import { Avatar, Card, Flex, Tag, Typography } from "antd";

import type { ICultivationUnitProductSummary } from "@/interfaces";

interface CultivationUnitProductCardProps {
  product?: ICultivationUnitProductSummary;
}

export const CultivationUnitProductCard: React.FC<CultivationUnitProductCardProps> = ({
  product,
}) => {
  if (!product) {
    return null;
  }

  const brand = product.brand;

  return (
    <Card title="Оборудование" size="small">
      <Flex gap={14} align="flex-start" wrap>
        <Avatar
          shape="square"
          size={64}
          src={product.avatarUrl}
          style={{ background: "#f0f0f0", flexShrink: 0 }}
        >
          {product.name.slice(0, 1).toUpperCase()}
        </Avatar>

        <Flex vertical gap={8} style={{ minWidth: 0, flex: 1 }}>
          <Flex vertical gap={2}>
            <Typography.Text strong>{product.name}</Typography.Text>
            {product.category ? (
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {product.category}
              </Typography.Text>
            ) : null}
          </Flex>

          {brand ? (
            <Flex align="center" gap={10} wrap>
              <Avatar size={28} src={brand.avatarUrl}>
                {brand.name.slice(0, 1).toUpperCase()}
              </Avatar>
              <Flex vertical gap={0}>
                <Typography.Text style={{ fontSize: 13 }}>{brand.name}</Typography.Text>
                {brand.category ? (
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Бренд · {brand.category}
                  </Typography.Text>
                ) : (
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Бренд
                  </Typography.Text>
                )}
              </Flex>
            </Flex>
          ) : null}

          {product.taxonomyTags?.length ? (
            <Flex gap={6} wrap>
              {product.taxonomyTags.map(tag => (
                <Tag key={tag.id} color="geekblue">
                  {tag.label}
                </Tag>
              ))}
            </Flex>
          ) : null}
        </Flex>
      </Flex>
    </Card>
  );
};

import React from "react";

import { Card } from "antd";

export const PLANT_CREATED_GROUP_CARD_STYLE = {
  boxShadow: "0 4px 14px rgba(15, 23, 42, 0.08)",
  borderColor: "#eef2f7",
};

export type PlantCreatedGroupCardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export const PlantCreatedGroupCard: React.FC<PlantCreatedGroupCardProps> = ({
  title,
  children,
  className,
}) => (
  <Card
    size="small"
    title={title}
    className={className}
    styles={{ body: { padding: 12 } }}
    style={{ ...PLANT_CREATED_GROUP_CARD_STYLE, marginBottom: 12 }}
  >
    {children}
  </Card>
);

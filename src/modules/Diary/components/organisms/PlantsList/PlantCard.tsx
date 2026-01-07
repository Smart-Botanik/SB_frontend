import React from "react";

import { NavLink } from "react-router-dom";

import { Card, Image, Typography, Flex } from "antd";
import dayjs from "dayjs";

import type { IPlant } from "@/interfaces";

import { buildUpPlantPageUrl } from "@/core/utils";

import styles from "./PlantsList.module.scss";

interface IPlantCardProps {
  plant: IPlant;
  diaryId: string;
}

export const PlantCard: React.FC<IPlantCardProps> = ({ plant, diaryId }) => {
  const plantUrl = buildUpPlantPageUrl(diaryId, plant.id);

  return (
    <NavLink to={plantUrl} className={styles.plantCardLink}>
      <Card hoverable className={styles.plantCard}>
        <Flex vertical gap={8}>
          {plant.product?.avatar?.url && (
            <Image
              src={plant.product.avatar.url}
              alt={plant.product.name}
              preview={false}
              className={styles.plantImage}
            />
          )}
          <Typography.Title level={5} style={{ margin: 0 }}>
            {plant.product?.name || "Растение"}
          </Typography.Title>
          {plant.product?.brand?.name && (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {plant.product.brand.name}
            </Typography.Text>
          )}
          {plant.startedAt && (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              Старт: {dayjs(plant.startedAt).format("DD MMM YYYY")}
            </Typography.Text>
          )}
          {plant.potType && (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              Горшок: {plant.potType}
            </Typography.Text>
          )}
        </Flex>
      </Card>
    </NavLink>
  );
};

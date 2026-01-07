import React from "react";

import { useNavigate } from "react-router-dom";

import { PlusOutlined } from "@ant-design/icons";
import { Card, Flex, Typography } from "antd";

import styles from "./PlantsList.module.scss";

import { buildUpCreatePlantPage } from "@/core/utils";

interface ICreatePlantCardProps {
  diaryId: string;
}

export const CreatePlantCard: React.FC<ICreatePlantCardProps> = ({ diaryId }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(buildUpCreatePlantPage(diaryId));
  };

  return (
    <Card
      hoverable
      className={styles.plantCard}
      onClick={handleClick}
      style={{
        borderStyle: "dashed",
        borderColor: "#d9d9d9",
        cursor: "pointer",
      }}
    >
      <Flex vertical gap={8} align="center" justify="center" style={{ minHeight: 200 }}>
        <PlusOutlined style={{ fontSize: 32, color: "#8c8c8c" }} />
        <Typography.Text type="secondary" style={{ fontSize: 14 }}>
          Добавить растение
        </Typography.Text>
      </Flex>
    </Card>
  );
};

import React from "react";

import { PlusOutlined } from "@ant-design/icons";

import { InfoItem } from "@/core/components/molecules";
import { useAppRouter } from "@/core/hooks";

interface IAddPlantItemProps {
  diaryId: string;
}

export const AddPlantItem: React.FC<IAddPlantItemProps> = ({ diaryId }) => {
  const { goToCreatePlantPage } = useAppRouter();

  const handleClick = () => {
    goToCreatePlantPage(diaryId);
  };

  return (
    <InfoItem
      iconSlot={<PlusOutlined style={{ fontSize: 24, color: "#8c8c8c" }} />}
      titleSlot={<span style={{ color: "#8c8c8c" }}>Добавить растение</span>}
      subTitle=""
      onClick={handleClick}
      style={{ cursor: "pointer", border: "1px dashed #d9d9d9", borderRadius: "4px" }}
    />
  );
};

import React from "react";

import { useParams } from "react-router-dom";

import { PlusOutlined } from "@ant-design/icons";
import { Flex, Typography } from "antd";
import dayjs from "dayjs";

import styles from "./PlantStatistics.module.scss";

import type { IPlant } from "@/interfaces";

import { PeriodTag } from "@/core/components/atoms";
import { DashedButton } from "@/core/components/molecules";
import { periodTranslations } from "@/core/constants";
import { EPeriod, EPotType } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";
import { ProductLabel } from "@/core/components/molecules";

interface IPlantStatisticsProps {
  plant: IPlant;
}

const getPotTypeLabel = (potType: EPotType): string => {
  const labels: Record<EPotType, string> = {
    [EPotType.GROW_BAG]: "Гроу-мешок",
    [EPotType.AIR_POT]: "Air Pot",
    [EPotType.STANDART]: "Стандартный",
    [EPotType.PLASTIC]: "Пластиковый",
  };
  return labels[potType] || potType;
};

const getPeriodLabel = (period: string): string => {
  return periodTranslations[period as EPeriod] || period;
};

export const PlantStatistics: React.FC<IPlantStatisticsProps> = ({ plant }) => {
  const { diaryId, plantId } = useParams();
  const { goToEditPlantPage } = useAppRouter();

  const handleAddStatistics = () => {
    if (diaryId && plantId) {
      goToEditPlantPage(diaryId, plantId);
    }
  };

  const hasStatistics =
    plant.period ||
    (plant.periodDays !== undefined && plant.periodDays !== null) ||
    plant.potType ||
    plant.potSize;

  return (
    <Flex vertical gap={16}>
      {plant.title && (
        <Typography.Title level={5} style={{ fontSize: 16, textAlign: "left" }}>
          {plant.title}
        </Typography.Title>
      )}

      <Flex justify="space-between">
        {plant.product && <ProductLabel product={plant.product} />}
      </Flex>

      {hasStatistics ? (
        <div className={styles.statistics}>
          {plant.startedAt && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Старт:</Typography.Text>
              <Typography.Text className={styles.value}>
                {dayjs(plant.startedAt).format("DD MMMM YYYY")}
              </Typography.Text>
            </div>
          )}
          {plant.period && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Период:</Typography.Text>
              <div className={styles.value}>
                <PeriodTag color={plant.period as EPeriod}>
                  {getPeriodLabel(plant.period)}
                </PeriodTag>
              </div>
            </div>
          )}

          {plant.periodDays !== undefined && plant.periodDays !== null && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Дней в периоде:</Typography.Text>
              <Typography.Text className={styles.value}>{plant.periodDays} дней</Typography.Text>
            </div>
          )}

          {plant.potType && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Тип горшка:</Typography.Text>
              <Typography.Text className={styles.value}>
                {getPotTypeLabel(plant.potType)}
              </Typography.Text>
            </div>
          )}

          {plant.potSize && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Размер горшка:</Typography.Text>
              <Typography.Text className={styles.value}>{plant.potSize} л</Typography.Text>
            </div>
          )}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <Typography.Text type="secondary">Статистика не заполнена</Typography.Text>
        </div>
      )}

      <DashedButton icon={<PlusOutlined />} onClick={handleAddStatistics}>
        Добавить статистику
      </DashedButton>
    </Flex>
  );
};

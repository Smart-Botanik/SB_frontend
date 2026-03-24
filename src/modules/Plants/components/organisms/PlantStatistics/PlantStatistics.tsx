import React, { useState } from "react";

import { useParams } from "react-router-dom";

import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Flex, Typography } from "antd";
import dayjs from "dayjs";

import styles from "./PlantStatistics.module.scss";

import type { IPlant } from "@/interfaces";

import { PeriodTag } from "@/core/components/atoms";
import { DashedButton } from "@/core/components/molecules";
import { periodTranslations } from "@/core/constants";
import { EPeriod, EPotType } from "@/core/enums";
import { useAppRouter, useDispatch } from "@/core/hooks";
import { plantsSlice } from "@/core/store";
import { PlantItem } from "@/modules/Diary/components";
import { routes } from "@/core/routing/routes";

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
  const normalizedDiaryId = diaryId || "";
  const normalizedPlantId = plantId || "";
  const { goToEditPlantPage, goToPlantPageViaParams } = useAppRouter();
  const dispatch = useDispatch();
  const [isStatisticsVisible, setIsStatisticsVisible] = useState(false);

  const handleAddStatistics = () => {
    if (normalizedDiaryId && normalizedPlantId) {
      goToEditPlantPage(normalizedDiaryId, normalizedPlantId);
    }
  };

  const handleDeletePlant = () => {
    if (normalizedPlantId) {
      dispatch(plantsSlice.actions.setDeletePlantId(normalizedPlantId));
    }
  };

  const hasStatistics =
    plant.description ||
    plant.startedAt ||
    plant.period ||
    (plant.periodDays !== undefined && plant.periodDays !== null) ||
    plant.potType ||
    plant.potSize;

  const hasDetailsStatistics =
    plant.description ||
    plant.startedAt ||
    (plant.periodDays !== undefined && plant.periodDays !== null) ||
    plant.potType ||
    plant.potSize;

  return (
    <Flex vertical gap={16}>
      <Flex justify="space-between" align="center" className={styles.header}>
        {plant.title ? (
          <Typography.Title level={5} style={{ fontSize: 16, margin: 0, textAlign: "left" }}>
            {plant.title}
          </Typography.Title>
        ) : (
          <Flex align="center" gap={8}>
            <Typography.Title
              type="secondary"
              level={5}
              style={{ fontSize: 16, margin: 0, textAlign: "left" }}
            >
              Нет заголовка
            </Typography.Title>
            <DashedButton icon={<EditOutlined />} size="small" onClick={handleAddStatistics} />
          </Flex>
        )}
        <Flex align="center" gap={8} className={styles.headerActions}>
          <Button
            id="edit-plant-button"
            icon={<EditOutlined />}
            size="small"
            type="dashed"
            onClick={handleAddStatistics}
          />
          <Button
            id="delete-plant-button"
            size="small"
            icon={<DeleteOutlined color="red" />}
            danger
            onClick={handleDeletePlant}
          />
        </Flex>
      </Flex>

      <Flex justify="space-between">
        <PlantItem
          product={plant.product}
          href={routes.plant(normalizedDiaryId, normalizedPlantId)}
          onClick={goToPlantPageViaParams}
        />
      </Flex>

      {(plant.current_location || plant.light_cycle != null) && (
        <div className={styles.statistics}>
          {plant.current_location && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Место:</Typography.Text>
              <Typography.Text className={styles.value}>
                {plant.current_location.name}
              </Typography.Text>
            </div>
          )}
          {plant.light_cycle != null && (
            <div className={styles.statisticsItem}>
              <Typography.Text className={styles.label}>Световой день:</Typography.Text>
              <Typography.Text className={styles.value}>{plant.light_cycle}ч</Typography.Text>
            </div>
          )}
        </div>
      )}

      {plant.period ? (
        <div className={styles.statistics}>
          <div className={styles.statisticsItem}>
            <Typography.Text className={styles.label}>Период:</Typography.Text>
            <div className={styles.value}>
              <PeriodTag color={plant.period as EPeriod}>{getPeriodLabel(plant.period)}</PeriodTag>
            </div>
          </div>
        </div>
      ) : null}

      {isStatisticsVisible ? (
        <>
          {hasDetailsStatistics ? (
            <div className={styles.statistics}>
              {plant.startedAt && (
                <div className={styles.statisticsItem}>
                  <Typography.Text className={styles.label}>Старт:</Typography.Text>
                  <Typography.Text id="plant-started-at-value" className={styles.value}>
                    {dayjs(plant.startedAt).format("DD MMMM YYYY")}
                  </Typography.Text>
                </div>
              )}
              {plant.periodDays !== undefined && plant.periodDays !== null && (
                <div className={styles.statisticsItem}>
                  <Typography.Text className={styles.label}>Дней в периоде:</Typography.Text>
                  <Typography.Text className={styles.value}>
                    {plant.periodDays} дней
                  </Typography.Text>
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

              {plant.description && (
                <div className={styles.statisticsItem}>
                  <Typography.Text className={styles.label}>Описание:</Typography.Text>
                  <Typography.Paragraph className={styles.value} style={{ marginBottom: 0 }}>
                    {plant.description}
                  </Typography.Paragraph>
                </div>
              )}
            </div>
          ) : null}

          {!hasStatistics ? (
            <div className={styles.emptyState}>
              <Typography.Text type="secondary">Статистика не заполнена</Typography.Text>
            </div>
          ) : null}
          {isStatisticsVisible && !hasStatistics ? (
            <DashedButton
              id="add-statistics-button"
              icon={<PlusOutlined />}
              onClick={handleAddStatistics}
            >
              Добавить статистику
            </DashedButton>
          ) : null}
        </>
      ) : null}
      {hasDetailsStatistics ? (
        <Button
          size="small"
          type="text"
          onClick={() => setIsStatisticsVisible(current => !current)}
        >
          {isStatisticsVisible ? "Скрыть статистику" : "Показать статистику"}
        </Button>
      ) : null}
    </Flex>
  );
};

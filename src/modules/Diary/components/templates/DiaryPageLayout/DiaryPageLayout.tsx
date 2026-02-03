import React from "react";

import { Outlet, useParams } from "react-router-dom";

import { DeleteOutlined, EditOutlined, PlusOutlined, SettingOutlined } from "@ant-design/icons";
import { Divider, Dropdown, Flex, Skeleton, Typography } from "antd";
import dayjs from "dayjs";

import styles from "./DiaryPageLayout.module.scss";

import GreenHouseIcon from "@/assets/greenhouse.svg?react";
import IndoorIcon from "@/assets/indoor.svg?react";
import OutdoorIcon from "@/assets/outdoor.svg?react";
import WateringAeroIcon from "@/assets/watering_types/watering_aeroponics.svg?react";
import WateringDripIcon from "@/assets/watering_types/watering_drip.svg?react";
import WateringHydroIcon from "@/assets/watering_types/watering_hydroponics.svg?react";
import WateringManualIcon from "@/assets/watering_types/watering_manual.svg?react";
import { DashedButton, InfoItem } from "@/core/components/molecules";
import { EPeriod, ERoomType, EWateringType } from "@/core/enums";
import { useAppRouter, useDispatch } from "@/core/hooks";
import { diariesSlice } from "@/core/store";
import { DiaryBreadcrumbs, LampItem, PlantItem } from "@/modules/Diary/components";
import { useGetDiaryPage } from "@/modules/Diary/hooks";

const roomTypeIcons = {
  [ERoomType.INDOOR]: <IndoorIcon />,
  [ERoomType.OUTDOOR]: <OutdoorIcon />,
  [ERoomType.GREENHOUSE]: <GreenHouseIcon />,
};

const roomTypeTranslations = {
  [ERoomType.INDOOR]: "В помещении",
  [ERoomType.OUTDOOR]: "Под солнцем",
  [ERoomType.GREENHOUSE]: "Теплица",
};

const wateringTypeIcons = {
  [EWateringType.MANUAL]: <WateringManualIcon />,
  [EWateringType.DRIP]: <WateringDripIcon />,
  [EWateringType.HYDROPONICS]: <WateringHydroIcon />,
  [EWateringType.AEROPONICS]: <WateringAeroIcon />,
};

const wateringTypeTranslations = {
  [EWateringType.MANUAL]: "Ручной полив",
  [EWateringType.DRIP]: "Капельный",
  [EWateringType.HYDROPONICS]: "Гидропоника",
  [EWateringType.AEROPONICS]: "Аэропоника",
};

export const DiaryPageLayout: React.FC = () => {
  const { diaryPage, isLoading } = useGetDiaryPage();
  const { diaryId } = useParams();
  const { goToEditDiaryPage, goToCreatePlantPage, goToPlantPage } = useAppRouter();
  const dispatch = useDispatch();
  const handleEditMode = () => goToEditDiaryPage(diaryPage?.id || "");
  const handleDeleteDiary = () => {
    if (normalizedDiaryId) {
      dispatch(diariesSlice.actions.setDeleteDiaryId(normalizedDiaryId));
    }
  };
  const normalizedDiaryId = diaryPage?.id || diaryId || "";

  return (
    <>
      <DiaryBreadcrumbs />

      <>
        <Flex vertical={false} justify="space-between" gap={14}>
          <Flex justify="start" vertical>
            <Typography.Title
              level={4}
              style={{
                margin: 0,
                textAlign: "left",
              }}
            >
              {diaryPage?.title}
            </Typography.Title>
            {diaryPage?.createdAt && (
              <Typography.Paragraph
                style={{
                  textAlign: "left",
                  marginBottom: 30,
                  color: "rgba(0,0,0,0.45)",
                }}
              >
                Создан: {dayjs(diaryPage?.createdAt).format("DD MMMM YYYY")}
              </Typography.Paragraph>
            )}
          </Flex>
          <div>
            <Dropdown
              className="settings-dropdown"
              menu={{
                items: [
                  {
                    label: "Редактировать",
                    key: "1",
                    icon: <EditOutlined />,
                    onClick: handleEditMode,
                  },
                  {
                    label: "Удалить",
                    key: "2",
                    icon: <DeleteOutlined />,
                    onClick: handleDeleteDiary,
                  },
                ],
              }}
              trigger={["click"]}
            >
              <DashedButton icon={<SettingOutlined />} id="settings-dropdown-button">
                Настройки
              </DashedButton>
            </Dropdown>
          </div>
        </Flex>
        <Flex gap={24} wrap>
          {isLoading &&
            Array.from({ length: 5 }).map((_, i) => (
              <InfoItem
                key={i}
                iconSlot={<Skeleton.Avatar size={34} />}
                titleSlot={
                  <Skeleton.Node
                    style={{
                      width: 60,
                      height: 10,
                    }}
                  />
                }
                subTitleSlot={
                  <Skeleton.Node
                    style={{
                      width: 60,
                      height: 10,
                    }}
                  />
                }
              />
            ))}
          <Flex vertical gap={26}>
            <Flex gap={16} align="center" wrap>
              {diaryPage?.plants?.map(plant => (
                <PlantItem
                  key={plant.id}
                  plantId={plant.id}
                  product={plant.product}
                  onClick={() => goToPlantPage(normalizedDiaryId, plant.id)}
                />
              ))}
              <DashedButton
                id="add-plant-button"
                className={styles.addPlantButton}
                icon={<PlusOutlined />}
                onClick={() => goToCreatePlantPage(normalizedDiaryId)}
              >
                Добавить растение
              </DashedButton>
            </Flex>
            <Flex gap={20} wrap>
              {(diaryPage?.roomType === ERoomType.INDOOR ||
                diaryPage?.roomType === ERoomType.GREENHOUSE) && (
                <>
                  {diaryPage?.vegetationLamps.map(lamp => (
                    <LampItem key={lamp.id} product={lamp} period={EPeriod.VEGA} />
                  ))}
                  {diaryPage?.bloomLamps.map(lamp => (
                    <LampItem key={lamp.id} product={lamp} period={EPeriod.BLOOM} />
                  ))}
                </>
              )}
              {diaryPage?.roomType && (
                <InfoItem
                  iconSlot={roomTypeIcons[diaryPage.roomType]}
                  title={roomTypeTranslations[diaryPage.roomType]}
                  subTitle="Тип помещения"
                />
              )}
              {diaryPage?.wateringType && (
                <InfoItem
                  iconSlot={wateringTypeIcons[diaryPage.wateringType]}
                  title={wateringTypeTranslations[diaryPage.wateringType]}
                  subTitle="Способ полива"
                />
              )}
            </Flex>
          </Flex>

          {/* {diaryPage?.nutrients.map(item => (
            <ProductLabel
              key={item.id}
              productId={item.id}
              productCategory={EProductCategory.NUTRIENT}
            />
          ))} */}
          {/* {extended && (
            <>
              {diaryPage?.vegetationLamps.map(lamp => (
                <LampItem productId={lamp.id} period={EPeriod.VEGA} />
              ))}
              {diaryPage?.bloomLamps.map(lamp => (
                <LampItem productId={lamp.id} period={EPeriod.BLOOM} />
              ))}
              {diaryPage?.ventilationFans.map(fan => (
                <ProductLabel
                  key={fan.id}
                  productId={fan.id}
                  productCategory={EProductCategory.VENTILATION}
                />
              ))}
              {diaryPage?.airConditioners.map(conditioner => (
                <ProductLabel
                  key={conditioner.id}
                  productId={conditioner.id}
                  productCategory={EProductCategory.CONDITIONER}
                />
              ))}
              {diaryPage?.airFilters.map(filter => (
                <ProductLabel
                  key={filter.id}
                  productId={filter.id}
                  productCategory={EProductCategory.FILTER}
                />
              ))}
            </>
          )} */}

          {/* {diaryPage?.substrates.map(substrate => (
            <SubstrateLabel key={substrate.id} product={substrate} />
          ))} */}
        </Flex>
        <Divider style={{ margin: "16px 0" }} />
      </>

      <Outlet />
    </>
  );
};

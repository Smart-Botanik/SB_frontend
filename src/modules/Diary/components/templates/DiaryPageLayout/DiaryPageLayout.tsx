import React from "react";

import { Outlet } from "react-router-dom";

import { DeleteOutlined, EditOutlined, PlusOutlined, SettingOutlined } from "@ant-design/icons";
import { Breadcrumb, Divider, Dropdown, Flex, Skeleton, Typography } from "antd";
import dayjs from "dayjs";

import styles from "./DiaryPageLayout.module.scss";

import { DashedButton, InfoItem } from "@/core/components/molecules";
import { EPeriod } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";
import { LampItem, PlantItem } from "@/modules/Diary/components";
import { useGetDiaryPage } from "@/modules/Diary/hooks";

export const DiaryPageLayout: React.FC = () => {
  const { diaryPage, isLoading } = useGetDiaryPage();
  const { goToDiaryPage, goToDiariesPage, goToEditDiaryPage, goToCreatePlantPage } = useAppRouter();
  const handleEditMode = () => goToEditDiaryPage(diaryPage?.id || "");
  const diaryId = diaryPage?.id || "";

  return (
    <>
      <Breadcrumb
        className={styles.breadCrumps}
        items={[
          {
            title: "Список растений",
            onClick: e => {
              e.preventDefault();
              goToDiariesPage();
            },
            href: "",
          },
          {
            title: (
              <div>
                {isLoading ? (
                  <Skeleton.Node active style={{ width: 160, height: 18 }} />
                ) : (
                  diaryPage?.title
                )}
              </div>
            ),
            onClick: e => {
              e.preventDefault();
              if (diaryPage?.id) {
                goToDiaryPage(diaryPage?.id);
              }
            },
            // href: "",
          },
        ]}
      />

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
                  },
                ],
              }}
              trigger={["click"]}
            >
              <DashedButton icon={<SettingOutlined />}>Настройки</DashedButton>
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
            <Flex gap={16} align="center">
              {diaryPage?.plants?.map(plant => (
                <PlantItem key={plant.id} plant={plant} diaryId={diaryId} />
              ))}
              <DashedButton
                className={styles.addPlantButton}
                icon={<PlusOutlined />}
                onClick={() => goToCreatePlantPage(diaryId)}
              >
                Добавить растение
              </DashedButton>
            </Flex>
            <Flex gap={16}>
              {diaryPage?.vegetationLamps.map(lamp => (
                <LampItem key={lamp.id} product={lamp} period={EPeriod.VEGA} />
              ))}
              {diaryPage?.bloomLamps.map(lamp => (
                <LampItem key={lamp.id} product={lamp} period={EPeriod.BLOOM} />
              ))}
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

import React from "react";

import { Outlet } from "react-router-dom";

import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import {
  Breadcrumb,
  Button,
  Divider,
  Dropdown,
  Flex,
  Space,
  Typography,
} from "antd";
import classNames from "classnames";
import dayjs from "dayjs";


// import { LampItem, ProductLabel, Sub }
import { SubstrateLabel, ProductLabel, LampItem } from "../..";

import styles from "./DiaryPageLayout.module.scss";

import { EPeriod, EProductCategory } from "@/enums";
import { useAppRouter, useDiaryPage, useFeatureFlag } from "@/hooks";


export const DiaryPageLayout: React.FC = () => {
  const { diaryPage } = useDiaryPage();
  const {
    goToViewDiaryPage,
    goToDiariesPage,
    goToEditDiaryPage,
    goToReportPage,
  } = useAppRouter();
  const extended = useFeatureFlag("extendedDiaryFields");

  const handleEditMode = () => goToEditDiaryPage(diaryPage?.id || "");
  const handleReportMode = () => goToReportPage(diaryPage?.id || "");

  return (
    <>
      <Breadcrumb
        className={styles.breadCrumps}
        items={[
          {
            title: "Список растений",
            onClick: (e) => {
              e.preventDefault();
              goToDiariesPage();
            },
            href: "",
          },
          {
            title: diaryPage?.title,
            onClick: (e) => {
              e.preventDefault();
              goToViewDiaryPage(diaryPage?.id);
            },
            href: "",
          },
        ]}
      />

      <>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "14px",
            overflow: "hidden",
          }}
        >
          <div>
            <Typography.Title level={4} className={styles.paragraph}>
              {diaryPage?.title}
            </Typography.Title>
            <Typography.Paragraph
              className={classNames(styles.paragraph, styles.created)}
            >
              {dayjs(diaryPage?.created).format("MMM YYYY")}
            </Typography.Paragraph>
          </div>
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
                  // {
                  //   label: "Экспорт в JSON",
                  //   key: "2",
                  //   icon: <ExportOutlined />,
                  //   // onClick: exportPlant,
                  // },
                  // {
                  //   label: 'Режим "Репорт"',
                  //   key: "3",
                  //   icon: <EyeOutlined />,
                  //   onClick: handleReportMode,
                  // },
                  {
                    label: "Удалить",
                    key: "4",
                    icon: <DeleteOutlined />,
                  },
                ],
              }}
              trigger={["click"]}
            >
              <Button size="small">
                <Space>
                  Настройки
                  <SettingOutlined />
                </Space>
              </Button>
            </Dropdown>
          </div>
        </div>
        <Flex gap={12} wrap>
          {diaryPage?.plants.map((item) => (
            <ProductLabel
              key={item.id}
              productId={item.id}
              productCategory={EProductCategory.SEED}
            />
          ))}
          {diaryPage?.nutrients.map((item) => (
            <ProductLabel
              key={item.id}
              productId={item.id}
              productCategory={EProductCategory.NUTRIENT}
            />
          ))}
          {extended && (
            <>
              {diaryPage?.vegetationLamps.map((lamp) => (
                <LampItem productId={lamp.id} period={EPeriod.VEGA} />
              ))}
              {diaryPage?.bloomLamps.map((lamp) => (
                <LampItem productId={lamp.id} period={EPeriod.BLOOM} />
              ))}
              {diaryPage?.ventilationFans.map((fan) => (
                <ProductLabel
                  key={fan.id}
                  productId={fan.id}
                  productCategory={EProductCategory.VENTILATION}
                />
              ))}
              {diaryPage?.airConditioners.map((conditioner) => (
                <ProductLabel
                  key={conditioner.id}
                  productId={conditioner.id}
                  productCategory={EProductCategory.CONDITIONER}
                />
              ))}
              {diaryPage?.airFilters.map((filter) => (
                <ProductLabel
                  key={filter.id}
                  productId={filter.id}
                  productCategory={EProductCategory.FILTER}
                />
              ))}
            </>
          )}

          {diaryPage?.substrates.map((substrate) => (
            <SubstrateLabel key={substrate.id} productId={substrate.id} />
          ))}
        </Flex>
        <Divider />
      </>

      <Outlet />
    </>
  );
};

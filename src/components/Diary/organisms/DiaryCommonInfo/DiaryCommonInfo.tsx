import React from "react";
import { Typography, Divider, Dropdown, Button, Space, Flex } from "antd";
import { Formik } from "formik";
import dayjs from "dayjs";
import classNames from "classnames";
import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  SettingOutlined,
} from "@ant-design/icons";

import { LampItem, ProductLabel, SubstrateLabel } from "../../molecules";

import { EPeriod, EProductCategory } from "@/enums";

import { useAppRouter, useDiaryPage } from "@/hooks";

import styles from "./DiaryCommonInfo.module.scss";

export const DiaryCommonInfo: React.FC = () => {
  const { diaryPage } = useDiaryPage();
  // const gallery = makeDiaryGallery(diary);
  // const noteTags = [];

  const { goToEditDiaryPage, goToReportPage } = useAppRouter();
  // Пофиксиить случайный id'шник (убрать ?(вопросительный знак) из выражения)
  const handleEditMode = () => goToEditDiaryPage(diaryPage?.id || "");
  const handleReportMode = () => goToReportPage(diaryPage?.id || "");

  console.log("diary", diaryPage);

  return (
    <div>
      <Formik
        onSubmit={() => void 0}
        enableReinitialize
        initialValues={diaryPage || {}}
      >
        <>
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "14px",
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
                      {
                        label: "Экспорт в JSON",
                        key: "2",
                        icon: <ExportOutlined />,
                        // onClick: exportPlant,
                      },
                      {
                        label: 'Режим "Репорт"',
                        key: "3",
                        icon: <EyeOutlined />,
                        onClick: handleReportMode,
                      },
                      {
                        label: "Удалить",
                        key: "4",
                        icon: <DeleteOutlined />,
                      },
                    ],
                  }}
                  trigger={["click"]}
                >
                  <Button>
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
              {diaryPage?.substrates.map((substrate) => (
                <SubstrateLabel key={substrate.id} productId={substrate.id} />
              ))}
            </Flex>
            <Divider />
          </>

          {diaryPage?.description && (
            <>
              <Typography.Paragraph className={styles.description}>
                {diaryPage?.description}
              </Typography.Paragraph>
              <Divider />
            </>
          )}
        </>
      </Formik>
    </div>
  );
};

import React from "react";
import { Typography, Divider, Dropdown, Button, Space } from "antd";
import { Formik } from "formik";
import dayjs from "dayjs";
import { Image } from "antd/lib";
import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  SettingOutlined,
} from "@ant-design/icons";

import { DATE_FORMAT } from "@/constants";
import { makeDiaryGallery } from "@/utils";
import { useAppRouter, useDiary } from "@/hooks";

import styles from "./DiaryCommonInfo.module.scss";

export const DiaryCommonInfo: React.FC = () => {
  const { diary } = useDiary();
  const gallery = makeDiaryGallery(diary);
  const noteTags = [];

  const { goToEditDiaryPage, goToReportPage } = useAppRouter();
  // Пофиксиить случайный id'шник (убрать ?(вопросительный знак) из выражения)
  const handleEditMode = () => goToEditDiaryPage(diary?.id || "");
  const handleReportMode = () => goToReportPage(diary?.id || "");

  return (
    <div>
      <Formik
        onSubmit={() => void 0}
        enableReinitialize
        initialValues={diary || {}}
      >
        <>
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div>
                <Typography.Title
                  level={4}
                  style={{
                    margin: "0",
                  }}
                >
                  {diary?.title}
                </Typography.Title>
                <Typography.Paragraph
                  style={{
                    margin: "0",
                  }}
                >
                  {dayjs(diary?.created).format(DATE_FORMAT)}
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
            <Divider />
          </>

          {!!diary?.photos?.length && (
            <>
              <Image.PreviewGroup>
                <div
                  style={{
                    display: "flex",
                  }}
                >
                  {diary?.photos?.map((photo) => (
                    <div style={{ margin: "4px" }} key={photo.uid}>
                      <Image width={100} src={photo.url} />
                    </div>
                  ))}
                  {gallery.length &&
                    gallery.map((photo) => (
                      <div style={{ margin: "4px" }} key={photo.uid}>
                        <Image width={100} src={photo.url} />
                      </div>
                    ))}
                </div>
              </Image.PreviewGroup>
              <Divider />
            </>
          )}

          {diary?.description && (
            <>
              <Typography.Title level={4}>
                {diary?.description}
              </Typography.Title>
              <Divider />
            </>
          )}

          {!!diary?.tags.length && (
            <>
              <div
                style={{
                  marginBottom: "12px",
                }}
              >
                <Typography.Paragraph className={styles.tagsTitle}>
                  Теги растения:
                </Typography.Paragraph>
                {/* <SelectedTagsView
                  viewMode
                  onClick={() => void 0}
                  tags={plant?.tags || []}
                /> */}
              </div>
            </>
          )}

          {/* {!!noteTags.length && (
            <div>
              <Typography.Paragraph className={styles.tagsTitle}>
                Используемые теги:
              </Typography.Paragraph>
              <SelectedTagsView viewMode onClick={noop} tags={noteTags} />
            </div>
          )} */}
        </>
      </Formik>
    </div>
  );
};

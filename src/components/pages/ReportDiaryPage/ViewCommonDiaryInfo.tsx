import React from "react";

import {
  BookOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import {
  Input,
  Typography,
  Image,
  Divider,
  Dropdown,
  Button,
  Space,
} from "antd";
import dayjs from "dayjs";

// import { DATE_FORMAT } from '../../../common/constants';
import type { IDiary } from "@/interfaces";

import { DATE_FORMAT } from "@/constants";
import { useAppRouter, useDiaryPage } from "@/hooks";
import { calcDayCount, getDayCountLabel } from "@/utils";


interface IViewCommonDiaryInfoProps {
  diary?: IDiary;
}

export const ViewCommonDiaryInfo: React.FC<IViewCommonDiaryInfoProps> = ({
  diary,
}) => {
  const { goToViewDiaryPage, goToReportPage } = useAppRouter();
  const diaryId = diary?.id;
  // const { diaryId } = useDiaryPage();

  return (
    <div
      style={{
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <Typography.Title
          level={2}
          style={{
            fontSize: "24px",
            margin: 0,
          }}
        >
          {diary?.title}
        </Typography.Title>

        <Dropdown
          menu={{
            items: [
              {
                label: "фывфыв",
                key: "1",
                icon: <EditOutlined />,
                onClick: () => goToReportPage(diaryId!),
              },
              {
                label: "Экспорт в JSON",
                key: "2",
                icon: <ExportOutlined />,
                //   onClick: exportPlant,
              },
              {
                label: 'Режим "По дням"',
                key: "3",
                icon: <BookOutlined />,
                onClick: () => goToViewDiaryPage(),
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

      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <Typography.Paragraph
          style={{
            fontSize: "16px",
            margin: 0,
          }}
        >
          {dayjs(diary?.created).format(DATE_FORMAT)}
        </Typography.Paragraph>
      </div>
      {diary?.description && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <Input.TextArea value={diary.description} rows={8} bordered={false} />
        </div>
      )}

      {/* {diary?.photos.length && (
        <Image.PreviewGroup>
          <div
            style={{
              display: "flex",
            }}
          >
            {diary.photos.length &&
              diary.photos.map((photo) => (
                <div style={{ margin: "4px" }} key={photo.uid}>
                  <Image width={100} src={photo.url} />
                </div>
              ))}
          </div>
        </Image.PreviewGroup>
      )} */}

      <Divider />
      {diary?.notes.map((note) => {
        const dayCount = calcDayCount(diary?.created, note?.created);

        return (
          <div
            style={{
              marginBottom: "54px",
            }}
          >
            <Typography.Title
              level={5}
              style={{
                margin: "0px 0",
              }}
            >
              {getDayCountLabel(dayCount)}
              {note.title && "-" + note.title}
            </Typography.Title>

            <Typography
              style={{
                marginBottom: "8px",
              }}
            >
              {dayjs(note.created).format(DATE_FORMAT)}
            </Typography>

            <Typography.Paragraph
              style={{
                marginBottom: "8px",
                whiteSpace: "pre-wrap",
              }}
            >
              {note.description}
            </Typography.Paragraph>
            <div>
              <Image.PreviewGroup>
                <div
                  style={{
                    display: "flex",
                  }}
                >
                  {note.photos &&
                    note.photos.map((photo) => (
                      <div style={{ margin: "4px" }} key={photo.uid}>
                        <Image width={100} src={photo.url} />
                      </div>
                    ))}
                </div>
              </Image.PreviewGroup>
            </div>
          </div>
        );
      })}
    </div>
  );
};

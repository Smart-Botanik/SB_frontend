import React from "react";
import { Typography, Divider, Dropdown, Button, Space } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";

import { useAppRouter } from "@/hooks";
// import { SelectedTagsView } from "@/molecules";
// import { DATE_FORMAT } from "../../../common/constants";
// import {
//   calcDayCount,
//   getDayCountLabel,
// } from "../../../common/utils/calcDayCount";

// import { usePlant } from "../../hooks/usePlant";

export const Note: React.FC = () => {
  const { goToEditNotePage } = useAppRouter();
  const { noteId } = useParams();
  // const { choosenNote: note, plant } = usePlant();
  // const dayCount = calcDayCount(plant?.created, note?.created);

  return (
    <div>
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
            {/* {note?.title && <div>{note.title + "; " + dayCount} - День</div>}
            {!note?.title && <div>{getDayCountLabel(dayCount)}</div>} */}
          </Typography.Title>
          <Typography.Paragraph>
            {/* {dayjs(note?.created).format(DATE_FORMAT)} */}
          </Typography.Paragraph>
        </div>
        <Dropdown
          menu={{
            items: [
              {
                label: "Редактировать",
                key: "1",
                icon: <EditOutlined />,
                onClick: () => goToEditNotePage(noteId),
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
          <Button>
            <Space>
              Настройки
              <SettingOutlined />
            </Space>
          </Button>
        </Dropdown>
      </div>

      <Divider
        style={{
          margin: "8px 0 22px",
        }}
      />

      {/* {note?.description && (
        <>
          <Input.TextArea
            value={note?.description}
            rows={6}
            contentEditable={false}
            bordered={false}
          />

          <Divider />
        </>
      )} */}

      {/* {!!note?.photos?.length && (
        <>
          <Image.PreviewGroup>
            <div
              style={{
                display: "flex",
              }}
            >
              {note?.photos?.map((photo) => (
                <div style={{ margin: '4px' }} key={photo.uid}>
                  <Image width={100} src={photo.url} />
                </div>
              ))}
            </div>
          </Image.PreviewGroup>
          <Divider />
        </>
      )} */}
      {/* {!!note?.tags?.length && (
        <>
          <SelectedTagsView viewMode tags={note?.tags || []} />
        </>
      )} */}
    </div>
  );
};

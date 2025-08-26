import React from "react";
import { Typography, Divider, Dropdown, Button, Space } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";

// import { StatisticItem } from "../../Diary";
import { Statistics } from "../../Notes";
import { useAppRouter, useDiaryPage } from "@/hooks";

export const Note: React.FC = () => {
  const { goToEditNotePage } = useAppRouter();
  const { noteId } = useParams();
  const { diaryPage } = useDiaryPage();
  const activeNote = diaryPage?.notes.find((note) => note.id === noteId);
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

      {activeNote && <Statistics activeNote={activeNote} />}
    </div>
  );
};

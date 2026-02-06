import React from "react";

import { useParams } from "react-router-dom";

import { DeleteOutlined, EditOutlined, EllipsisOutlined } from "@ant-design/icons";
import { Button, Dropdown, Flex, Typography } from "antd";

import type { INote } from "@/interfaces";

import CalendarIcon from "@/assets/calendar.svg?react";
import { PeriodTag } from "@/core/components/atoms";
import { periodTranslations } from "@/core/constants";
import { EPeriod } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";

interface INoteHeaderProps {
  note: INote;
  onDelete: () => void;
}

export const NoteHeader: React.FC<INoteHeaderProps> = ({ note, onDelete }) => {
  const { goToEditNotePage } = useAppRouter();
  const { diaryId, plantId } = useParams();

  return (
    <Flex
      justify="space-between"
      align="start"
      vertical={false}
      style={{
        paddingTop: "0.35rem",
      }}
    >
      <Flex align="center" gap={16} style={{ padding: "0.25rem 0.25rem" }}>
        <div
          style={{
            width: "35px",
            height: "35px",
          }}
        >
          <CalendarIcon />
        </div>
        <Flex vertical align="start" gap={2}>
          <Typography.Title
            level={5}
            style={{
              margin: 0,
              fontSize: 12,
            }}
          >
            <Flex gap={6}>
              {note.dayOrder && <Typography.Text>{note.dayOrder} День.</Typography.Text>}
              {note.weekOrder && <Typography.Text>{note.weekOrder} Неделя.</Typography.Text>}
            </Flex>
          </Typography.Title>
          <PeriodTag color={note.period as EPeriod}>
            {periodTranslations[note.period as EPeriod] || note.period}
          </PeriodTag>
        </Flex>
      </Flex>
      <Dropdown
        menu={{
          items: [
            {
              label: "Редактировать",
              key: "1",
              icon: <EditOutlined />,
              onClick: e => {
                e.domEvent.preventDefault();
                if (diaryId && plantId) {
                  goToEditNotePage(diaryId, plantId, note.id);
                }
              },
            },
            {
              label: "Удалить",
              key: "2",
              icon: <DeleteOutlined />,
              onClick: e => {
                e.domEvent.preventDefault();
                onDelete();
              },
            },
          ],
        }}
        trigger={["click"]}
      >
        <Button
          icon={<EllipsisOutlined />}
          type="text"
          size="small"
          onClick={e => {
            e.stopPropagation();
          }}
        />
      </Dropdown>
    </Flex>
  );
};

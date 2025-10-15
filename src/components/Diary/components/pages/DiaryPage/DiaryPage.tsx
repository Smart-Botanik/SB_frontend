import React, { useEffect } from "react";

import { useLocation, useParams } from "react-router-dom";

import {
  Button,
  List,
  Flex,
  type CollapseProps,
  Collapse,
  Typography,
  Pagination,
} from "antd";
import classNames from "classnames";

import { PeriodTag } from "@/atoms";

import { NotesList } from "../../../../Notes";

import styles from "./DiaryPage.module.scss";

import { useAppRouter, useDiaryPage } from "@/hooks";
import { calcDayCount } from "@/utils";


export const DiaryPage: React.FC = () => {
  const { diaryId, noteId } = useParams();
  const { diaryPage } = useDiaryPage();

  const { goToCreateNotePage, goToDiariesPage } = useAppRouter();
  const activeNoteId = noteId;

  useEffect(() => {
    if (!diaryId) {
      goToDiariesPage();
    }
  }, [diaryId, goToDiariesPage]);

  return (
    <>
      <Flex vertical>
        <Flex justify="space-between">
          {/* {diaryPage?.description && (
              <>
                <Typography.Paragraph className={styles.description}>
                  {diaryPage?.description}
                </Typography.Paragraph>
                <Divider />
              </>
            )} */}
        </Flex>
        <NotesList
          diaryId={diaryId}
          onAdd={() => goToCreateNotePage(diaryId)}
        />
      </Flex>
    </>
  );
};

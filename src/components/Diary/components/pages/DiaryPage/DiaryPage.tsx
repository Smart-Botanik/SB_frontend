import React, { useEffect } from "react";

import { useParams } from "react-router-dom";

import { Flex, Typography, Divider } from "antd";

import { NotesList } from "../../../../Notes";
import { useDiaryPage } from "../../../hooks";

import styles from "./DiaryPage.module.scss";

import { useAppRouter } from "@/hooks";

export const DiaryPage: React.FC = () => {
  const { diaryId } = useParams();
  const { diaryPage } = useDiaryPage();
  const { goToCreateNotePage, goToDiariesPage } = useAppRouter();

  useEffect(() => {
    if (!diaryId) {
      goToDiariesPage();
    }
  }, [diaryId, goToDiariesPage]);

  return (
    <>
      <Flex vertical>
        <Flex justify="space-between">
          {diaryPage?.description && (
            <>
              <Typography.Paragraph className={styles.description}>
                {diaryPage?.description}
              </Typography.Paragraph>
            </>
          )}
        </Flex>
        <Divider />
        <NotesList diaryId={diaryId} onAdd={() => goToCreateNotePage(diaryId)} />
      </Flex>
    </>
  );
};

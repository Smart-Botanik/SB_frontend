import React, { useEffect } from "react";

import { useParams } from "react-router-dom";

import { Flex, Typography, Divider } from "antd";

import styles from "./DiaryPage.module.scss";

import { useAppRouter } from "@/core/hooks";
import { useGetDiaryPage } from "@/modules/Diary/hooks";
import { NotesList } from "@/modules/Diary/Notes/components";

export const DiaryPage: React.FC = () => {
  const { diaryId } = useParams();
  const { diaryPage } = useGetDiaryPage();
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

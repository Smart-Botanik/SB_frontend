import React, { useEffect } from "react";

import { useParams } from "react-router-dom";

import { Flex, Typography } from "antd";

import styles from "./DiaryPage.module.scss";

import { useAppRouter } from "@/core/hooks";
import { useGetDiaryPage } from "@/modules/Diary/hooks";

export const DiaryPage: React.FC = () => {
  const { diaryId } = useParams();
  const { diaryPage } = useGetDiaryPage();
  const { goToDiariesPage } = useAppRouter();

  useEffect(() => {
    if (!diaryId) {
      goToDiariesPage();
    }
  }, [diaryId, goToDiariesPage]);

  return (
    <div className={styles.page}>
      <Flex vertical>
        {diaryPage?.description && (
          <Typography.Paragraph className={styles.description}>
            {diaryPage?.description}
          </Typography.Paragraph>
        )}
      </Flex>
    </div>
  );
};

import { useLocation } from "react-router-dom";

import { Divider, Flex, Modal, Typography } from "antd";

import styles from "./Diary.module.scss";

import { matchEditDiaryPage, matchViewDiaryPage } from "@/core/utils";
import { useDeletingDiary, useGetDiaryPage } from "@/modules/Diary/hooks";

export const Diary: React.FC = () => {
  const location = useLocation();
  const { diaryPage } = useGetDiaryPage();
  const isEditMode = matchEditDiaryPage(location.pathname);
  const isViewMode = matchViewDiaryPage(location.pathname);
  const { deletingDiaryId, resetDeletingDiaryId } = useDeletingDiary();
  // const { diary } = useDiary();
  // const { goToViewDiaryPage } = useAppRouter();

  return (
    <div>
      {diaryPage?.description && (
        <>
          <Typography.Paragraph className={styles.description}>
            {diaryPage?.description}
          </Typography.Paragraph>
          <Divider />
        </>
      )}
    </div>
  );
};

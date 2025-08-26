import { Divider, Flex, Modal, Typography } from "antd";
import { useLocation } from "react-router-dom";

import { matchEditDiaryPage, matchViewDiaryPage } from "@/utils";

import { useDeletingDiary, useDiaryPage } from "@/hooks";

import styles from "./Diary.module.scss";

export const Diary: React.FC = () => {
  const location = useLocation();
  const { diaryPage } = useDiaryPage();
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

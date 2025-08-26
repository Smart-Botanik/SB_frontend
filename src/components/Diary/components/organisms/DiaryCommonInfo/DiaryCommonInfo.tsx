import React from "react";
import { Typography, Divider } from "antd";
import { Formik } from "formik";

import { useDiaryPage } from "@/hooks";

import styles from "./DiaryCommonInfo.module.scss";

export const DiaryCommonInfo: React.FC = () => {
  const { diaryPage } = useDiaryPage();

  console.log("diary", diaryPage);

  return (
    <div>
      <Formik
        onSubmit={() => void 0}
        enableReinitialize
        initialValues={diaryPage || {}}
      >
        <>
          {diaryPage?.description && (
            <>
              <Typography.Paragraph className={styles.description}>
                {diaryPage?.description}
              </Typography.Paragraph>
              <Divider />
            </>
          )}
        </>
      </Formik>
    </div>
  );
};

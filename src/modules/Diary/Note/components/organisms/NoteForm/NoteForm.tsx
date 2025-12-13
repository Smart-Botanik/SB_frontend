import React, { useMemo } from "react";

import { Button, Divider, Flex, Typography, Form as AntdForm } from "antd";
import { Form, Formik } from "formik";

// import { useDia }

import {
  // Co2,
  Height,
  Humidity,
  Schedule,
  // Smell,
  // SolutionTemp,
  // SubstrateTemp,
  Temperature,
} from "./Fields";
import { DateField } from "./Fields/DateField";
import { DayOrderField } from "./Fields/DayOrderField";
import { DescriptionField } from "./Fields/DescriptionField";
import { PeriodField } from "./Fields/PeriodField";
import { TitleField } from "./Fields/TitleField";
import { WeekOrderField } from "./Fields/WeekOrderField";
import styles from "./NoteForm.module.scss";
import { WateringField } from "./WateringField";

import type { INoteForm } from "@/interfaces";

import CalendarIcon from "@/assets/calendar.svg?react";
import { useFeatureFlag } from "@/core/hooks";
import { calculateNoteDayAndWeek } from "@/core/utils";
import { mapNoteToFormValues } from "@/core/utils";
import { useDiaryContext } from "@/modules/Diary/context";
import { TagsRadio } from "@/modules/Tags/components";

interface NoteFormProps {
  note?: INoteForm;
  isFailed?: boolean;
  isLoading?: boolean;
  onCancel?: () => void;
  onSubmit: (values: INoteForm) => void | Promise<void>;
}

export const NoteForm: React.FC<NoteFormProps> = ({
  note,
  isFailed,
  isLoading,
  onCancel,
  onSubmit,
}) => {
  const extended = useFeatureFlag("extendedNoteFields");
  const { startedAt: diaryStartedAt } = useDiaryContext();
  const initialValues = useMemo(() => mapNoteToFormValues(note), [note]);

  return (
    <Formik<INoteForm> enableReinitialize initialValues={initialValues} onSubmit={onSubmit}>
      {({ handleSubmit, setFieldValue, values }) => {
        const handleAutoFill = () => {
          if (!diaryStartedAt || !values.createdAt) {
            return;
          }

          const { dayOrder, weekOrder } = calculateNoteDayAndWeek(values.createdAt, diaryStartedAt);

          setFieldValue("dayOrder", dayOrder.toString());
          setFieldValue("weekOrder", weekOrder.toString());
        };

        return (
          <Form
            onSubmit={e => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={<Typography.Text strong>Заголовок: </Typography.Text>}
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                <TitleField name="title" />
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={<Typography.Text strong>Фото:</Typography.Text>}
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                {/* TODO: restore photos upload field */}
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={<Typography.Text strong>Описание: </Typography.Text>}
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                <DescriptionField name="description" />
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={<Typography.Text strong>Дата: </Typography.Text>}
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                <Flex gap={8} align="center">
                  <div style={{ flex: 1 }}>
                    <DateField name="createdAt" />
                  </div>
                  {diaryStartedAt && (
                    <Button
                      disabled={!values.createdAt}
                      onClick={handleAutoFill}
                      size="small"
                      type="default"
                    >
                      Автозаполнить
                    </Button>
                  )}
                </Flex>
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div>
              <Flex align="start" gap={16} vertical>
                <Flex vertical gap={2} style={{ width: "100%" }}>
                  <AntdForm.Item
                    label={<Typography.Text strong>Выберите день: </Typography.Text>}
                    layout="vertical"
                    style={{ marginBottom: "10px" }}
                  >
                    <Flex align="start" gap={12}>
                      <div
                        style={{
                          width: "35px",
                          height: "35px",
                        }}
                      >
                        <CalendarIcon />
                      </div>
                      <Flex vertical gap={4}>
                        <DayOrderField name="dayOrder" />
                        <WeekOrderField name="weekOrder" />
                        <PeriodField name="period" />
                      </Flex>
                    </Flex>
                  </AntdForm.Item>

                  <Divider className={styles.divider} />

                  <Flex vertical gap={12}>
                    <WateringField name="watering" />

                    <Divider className={styles.divider} />

                    <AntdForm.Item
                      label={<Typography.Text strong>Характеристики: </Typography.Text>}
                      layout="vertical"
                      style={{ marginBottom: "10px" }}
                    >
                      <Flex vertical gap={8}>
                        <Height fieldName="height" />
                        <Temperature fieldName="temperature.value" />
                        <Humidity fieldName="humidity" />
                        <Schedule fieldName="lightSchedule" />

                        {extended && (
                          <>
                            {/* <Smell fieldName="smell" />
                          <SolutionTemp fieldName="solutionTemp" />
                          <SubstrateTemp fieldName="substrateTemp" />
                          <Co2 fieldName="co2" /> */}
                          </>
                        )}
                      </Flex>
                    </AntdForm.Item>

                    <Divider className={styles.divider} />

                    <AntdForm.Item
                      label={<Typography.Text strong>Теги: </Typography.Text>}
                      layout="vertical"
                      style={{ marginBottom: "10px" }}
                    >
                      <TagsRadio fieldName="tags" />
                    </AntdForm.Item>
                  </Flex>
                </Flex>

                <Divider className={styles.divider} />

                <Flex
                  gap={8}
                  style={{
                    alignSelf: "end",
                  }}
                >
                  {isFailed && (
                    <Typography.Text type="danger" style={{ marginRight: "auto" }}>
                      Ошибка при сохранении. Попробуйте еще раз.
                    </Typography.Text>
                  )}

                  <Button disabled={isLoading} htmlType="submit" loading={isLoading} type="primary">
                    Сохранить
                  </Button>

                  {onCancel && (
                    <Button disabled={isLoading} onClick={onCancel}>
                      Отменить
                    </Button>
                  )}
                </Flex>
              </Flex>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

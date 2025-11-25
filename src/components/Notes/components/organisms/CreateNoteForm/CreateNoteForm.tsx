import React from "react";

import { useParams } from "react-router-dom";

import { Divider, Flex, Input, Typography, Select, Button, Form as AntdForm } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";
import { Field, type FieldProps, Form, Formik } from "formik";

import { PhotoController, PhotoControllerGraphQL } from "@/molecules";

import { PeriodTag } from "../../../../atoms";
import { TagsRadio } from "../../../../Tags/components";

import styles from "./CreateNoteForm.module.scss";
import {
  Height,
  Humidity,
  Temperature,
  Smell,
  SolutionTemp,
  SubstrateTemp,
  Co2,
  Schedule,
} from "./Fields";
import { TitleField } from "./Fields";
import { DayOrderField } from "./Fields/DayOrderField";
import { DescriptionField } from "./Fields/DescriptionField";
import { PeriodField } from "./Fields/PeriodField";
import { WeekOrderField } from "./Fields/WeekOrderField";
import { WateringField } from "./WateringField";

import type { INoteForm } from "@/interfaces";

import CalendarIcon from "@/assets/calendar.svg?react";
import { useCreatingNote, useFeatureFlag } from "@/hooks";

interface ICreateNoteFormProps {
  note?: INoteForm;
}

export const CreateNoteForm: React.FC<ICreateNoteFormProps> = () => {
  const { diaryId } = useParams();
  const extended = useFeatureFlag("extendedNoteFields");
  const { createNote } = useCreatingNote(diaryId || "");

  const initialValues = {
    watering: [],
    tags: [],
  } as Partial<INoteForm>;

  return (
    <Formik<Partial<INoteForm>>
      enableReinitialize
      onSubmit={createNote}
      initialValues={initialValues}
    >
      {({ setFieldValue, handleSubmit }) => (
        <Form
          onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }}
          className={styles.form}
        >
          <div className={classNames(styles.formFieldWrapper)}>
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
              {/* @todo починить photos field  */}
              {/* <Field name="photos">
                {({ field }: FieldProps) => (
                  <div>
                    <PhotoControllerGraphQL
                      // onChange={photos => setFieldValue("photos", photos)}
                      photos={field.value}
                      // disabled={isLoading}
                    />
                  </div>
                )}
              </Field> */}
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

          <div>
            <Flex align="start" gap={16} vertical>
              <Flex
                vertical
                gap={2}
                style={{
                  width: "100%",
                }}
              >
                {/* День, Неделя, Период */}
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
                  {/* Раздел с поливами */}
                  <WateringField name="watering" />

                  <Divider className={styles.divider} />
                  {/* Рост, Температура, etc... */}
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
                          <Smell />
                          <SolutionTemp />
                          <SubstrateTemp />
                          <Co2 />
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
                    {/* Теги */}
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
                <Button type="primary" htmlType="submit" size="small">
                  Сохранить
                </Button>

                <Button size="small" onClick={() => void 0}>
                  Отменить
                </Button>
              </Flex>
            </Flex>
          </div>
        </Form>
      )}
    </Formik>
  );
};

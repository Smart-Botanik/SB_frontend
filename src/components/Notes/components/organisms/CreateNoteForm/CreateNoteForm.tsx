import React from "react";
import { Field, type FieldProps, Form, Formik, type FormikProps } from "formik";
import SVG from "react-inlinesvg";
import {
  Divider,
  Flex,
  Input,
  Typography,
  Select,
  Button,
  Badge,
  Tag,
  Skeleton,
  Form as AntdForm,
} from "antd";
import Icon from "@ant-design/icons";
import classNames from "classnames";
import dayjs from "dayjs";
import CalendarIcon from "@/assets/calendar.svg?react";
import ScrogIconSvg from "@/assets/scrog_training.svg?react";
import DropsIconSvg from "@/assets/drops.svg?react";

import { PhotoController } from "@/molecules";

import { Separator } from "../../atoms";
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
import { WateringField } from "./WateringField";
import { TrainingsRadio } from "./TrainingsRadio";

import { generateNote } from "@/api/dev/examples";
import { useFeatureFlag } from "@/hooks";
import { useGetTagsQuery } from "@/api";
import { periodColors, periodTranslations } from "@/constants";
import { EPeriod } from "@/enums";

import styles from "./CreateNoteForm.module.scss";

import type { INote, INoteForm } from "@/interfaces";
import { PeriodTag } from "../../../../atoms";

interface ICreateNoteFormProps {
  note?: INoteForm;
}

export const CreateNoteForm: React.FC<ICreateNoteFormProps> = () => {
  const extended = useFeatureFlag("extendedNoteFields");
  const {
    data: tags,
    isLoading: tagsLoading,
    isSuccess: tagsLoaded,
  } = useGetTagsQuery();
  const note = generateNote();

  const initialValues =
    note ||
    ({
      created: dayjs(new Date()).format(),
      title: "",
      description: "",
      status: {
        watering: [],
      },
    } as unknown as INoteForm);

  return (
    <Formik<INoteForm>
      enableReinitialize
      onSubmit={console.log}
      initialValues={initialValues}
    >
      {({ setFieldValue, handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <div className={classNames(styles.formFieldWrapper)}>
            <AntdForm.Item
              label={<Typography.Text strong>Заголовок: </Typography.Text>}
              layout="vertical"
            >
              <Field name="title">
                {({ field }: FieldProps) => {
                  return (
                    <Input
                      {...field}
                      size="small"
                      placeholder="Введите заголовок"
                      // disabled={isLoading}
                    />
                  );
                }}
              </Field>
            </AntdForm.Item>
            <Divider className={styles.divider} />
          </div>

          <div className={styles.formFieldWrapper}>
            <AntdForm.Item
              label={<Typography.Text strong>Фото: </Typography.Text>}
              layout="vertical"
            >
              {/* @todo починить photos field  */}
              <Field name="photos">
                {({ field }: FieldProps) => (
                  <div>
                    <PhotoController
                      onChange={(photos) => setFieldValue("photos", photos)}
                      photos={field.value}
                      // disabled={isLoading}
                    />
                  </div>
                )}
              </Field>
            </AntdForm.Item>
            <Divider className={styles.divider} />
          </div>

          <div className={styles.formFieldWrapper}>
            <AntdForm.Item
              label={<Typography.Text strong>Описание: </Typography.Text>}
              layout="vertical"
            >
              <Field name="description">
                {({ field }: FieldProps) => {
                  return (
                    <Input.TextArea
                      {...field}
                      className={styles.descriptionInput}
                      rows={2}
                      placeholder="Введите описание"
                      // disabled={isLoading}
                    />
                  );
                }}
              </Field>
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
                  label={
                    <Typography.Text strong>Выберите день: </Typography.Text>
                  }
                  layout="vertical"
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
                      <Field name="dayOrder">
                        {({ field }: FieldProps) => (
                          <Flex vertical={false} align="center" gap={12}>
                            <Typography.Paragraph className={styles.orderField}>
                              День:
                            </Typography.Paragraph>
                            <Input
                              color="green"
                              name={field.name}
                              placeholder="№ День "
                              size="small"
                              // disabled={isLoading}
                              // error={isFailed}
                              value={field.value}
                              onChange={({ target: { value } }) =>
                                setFieldValue(field.name, value)
                              }
                            />
                          </Flex>
                        )}
                      </Field>
                      <Field name="weekOrder">
                        {({ field }: FieldProps) => (
                          <Flex vertical={false} align="center" gap={12}>
                            <Typography.Paragraph className={styles.orderField}>
                              Неделя:
                            </Typography.Paragraph>
                            <Select
                              defaultValue="1"
                              size="small"
                              style={{ width: 180 }}
                              onChange={(value) => {
                                setFieldValue(field.name, value);
                              }}
                              options={Array.from({ length: 30 }).map(
                                (_, i) => ({
                                  value: i + 1 + "",
                                  label: `Неделя: ${i + 1}`,
                                })
                              )}
                            />
                          </Flex>
                        )}
                      </Field>
                      <Field name="period">
                        {({ field, form }: FieldProps) => (
                          <Flex vertical={false} align="center" gap={12}>
                            <Typography.Paragraph className={styles.orderField}>
                              Период:
                            </Typography.Paragraph>
                            <Select
                              size="small"
                              style={{ width: 180 }}
                              onChange={(value) => {
                                form.setFieldValue(field.name, value);
                              }}
                              labelRender={({ value, label }) => {
                                return (
                                  <PeriodTag color={value as EPeriod}>
                                    {label}
                                  </PeriodTag>
                                );
                              }}
                              optionRender={({ label, value }) => {
                                return (
                                  <PeriodTag color={value as EPeriod}>
                                    {label}
                                  </PeriodTag>
                                );
                              }}
                              options={Object.values(EPeriod).map((period) => ({
                                value: period,
                                label: periodTranslations[period],
                              }))}
                            />
                          </Flex>
                        )}
                      </Field>
                    </Flex>
                  </Flex>
                </AntdForm.Item>

                <Divider className={styles.divider} />

                <Flex vertical gap={12}>
                  {/* Раздел с поливами */}
                  <WateringField name="status.watering" />

                  <Divider className={styles.divider} />
                  {/* Рост, Температура, etc... */}
                  <AntdForm.Item
                    label={
                      <Typography.Text strong>Характеристики: </Typography.Text>
                    }
                    layout="vertical"
                  >
                    <Flex vertical gap={8}>
                      <Height fieldName="status.height" />
                      <Temperature fieldName="status.temp.value" />
                      <Humidity fieldName="status.humidity" />
                      <Schedule fieldName="status.lightSchedule" />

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
                  >
                    {/* Теги */}
                    <Flex gap={8} wrap>
                      {tagsLoading && (
                        <>
                          <Skeleton.Button />
                          <Skeleton.Button />
                          <Skeleton.Button />
                          <Skeleton.Button />
                        </>
                      )}
                      {tagsLoaded && (
                        <Field name="status.tags">
                          {({
                            field,
                            form,
                          }: FieldProps<INote["status"]["tags"]>) => {
                            return tags?.map((tag) => {
                              const checked = !!field.value?.find(
                                (item) => item.id === tag.id
                              );
                              const onClick = () => {
                                const checked = !!field.value?.find(
                                  (item) => item.id === tag.id
                                );

                                if (checked) {
                                  const value = field.value.filter(
                                    (item) => item.id !== tag.id
                                  );

                                  form.setFieldValue(field.name, value);
                                }

                                if (!checked) {
                                  form.setFieldValue(field.name, [
                                    ...field.value,
                                    tag,
                                  ]);
                                }
                              };

                              return (
                                <Button
                                  key={tag.id}
                                  style={{
                                    height: "26px",
                                  }}
                                  type={checked ? "primary" : "default"}
                                  onClick={onClick}
                                  icon={<SVG src={tag.icon} width={18} />}
                                >
                                  {tag.name}
                                </Button>
                              );
                            });
                          }}
                        </Field>
                      )}
                    </Flex>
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
                <Button
                  type="primary"
                  htmlType="submit"
                  size="small"
                  onClick={() => handleSubmit()}
                >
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

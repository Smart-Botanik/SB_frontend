import React from "react";
import { Field, type FieldProps, Form, Formik } from "formik";
import {
  DatePicker,
  Divider,
  Flex,
  Input,
  Typography,
  Form as AntdForm,
  Radio,
  Select,
} from "antd";
import classNames from "classnames";
import dayjs from "dayjs";
import CalendarIcon from "@/assets/calendar.svg?react";

import { PhotoController } from "@/molecules";

import { generateNote } from "@/api/dev/examples";
import { DATE_FORMAT } from "@/constants";
import {
  Height,
  Humidity,
  Ph,
  Temperature,
  Smell,
  SolutionTemp,
  SubstrateTemp,
  Tds,
  Co2,
} from "./Fields";

import styles from "./CreateNoteForm.module.scss";

import type { INoteForm } from "@/interfaces";
// import { Tds } from "./Fields/Tds/Tds";
import { LampDistance } from "./Fields/LampDistance";
import { Volume } from "./Fields/Volume";
// import { Co2 } from "./Fields/Co2";

interface ICreateNoteFormProps {
  note?: INoteForm;
}

export const CreateNoteForm: React.FC<ICreateNoteFormProps> = () => {
  // const { createNote,  } = useCreatingPlant();
  const note = generateNote();

  const initialValues =
    note ||
    ({
      created: dayjs(new Date()).format(),
      title: "",
      description: "",
    } as INoteForm);

  return (
    <Formik<INoteForm>
      enableReinitialize
      onSubmit={() => void 0}
      initialValues={initialValues}
    >
      {({ setFieldValue, handleSubmit, values }) => (
        <Form onSubmit={handleSubmit}>
          <div className={classNames(styles.formFieldWrapper)}>
            <Field name="title">
              {({ field }: FieldProps) => {
                return (
                  <Input
                    {...field}
                    placeholder="Введите заголовок"
                    // disabled={isLoading}
                  />
                );
              }}
            </Field>
            <Divider
              style={{
                margin: "12px 0",
              }}
            />
          </div>
          <div>
            <div className={styles.formFieldWrapper}>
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
            </div>
          </div>
          <div className={styles.formFieldWrapper}>
            <Field name="description">
              {({ field }: FieldProps) => {
                return (
                  <Input.TextArea
                    {...field}
                    className={styles.descriptionInput}
                    rows={4}
                    placeholder="Введите описание"
                    // disabled={isLoading}
                  />
                );
              }}
            </Field>
          </div>
          <div>
            <Flex align="start" gap={16}>
              <div
                style={{
                  width: "35px",
                  height: "35px",
                }}
              >
                <CalendarIcon />
              </div>
              <Flex vertical align="start" gap={2}>
                <Field name="dayOrder">
                  {({ field }: FieldProps) => (
                    <Flex vertical={false} align="center" gap={12}>
                      <Typography.Paragraph
                        style={{
                          margin: 0,
                          padding: 0,
                          wordBreak: "normal",
                          minWidth: "60px",
                          textAlign: "left",
                        }}
                      >
                        День:
                      </Typography.Paragraph>
                      <Input
                        color="green"
                        name="dayOrder"
                        placeholder="№ День "
                        size="middle"
                        // disabled={isLoading}
                        // error={isFailed}
                        value={field.value}
                        onChange={({ target: { value } }) =>
                          setFieldValue("dayOrder", value)
                        }
                      />
                    </Flex>
                  )}
                </Field>
                <Field name="weekOrder">
                  {({ field, form }: FieldProps) => (
                    <Flex vertical={false} align="center" gap={12}>
                      <Typography.Paragraph
                        style={{
                          margin: 0,
                          padding: 0,
                          wordBreak: "normal",
                          minWidth: "60px",
                          textAlign: "left",
                        }}
                      >
                        Неделя:
                      </Typography.Paragraph>
                      <Select
                        defaultValue="1"
                        style={{ width: 120 }}
                        onChange={(value) => {
                          form.setFieldValue(field.name, value);
                        }}
                        options={Array.from({ length: 30 }).map((_, i) => ({
                          value: i + 1 + "",
                          label: `Неделя: ${i + 1}`,
                        }))}
                      />
                    </Flex>
                  )}
                </Field>
                {/* {activeNote.status.dayOrder} День.{" "}
                  {activeNote.status.weekOrder} Неделя. */}
                {/* <Flex vertical>{activeNote.status.period.toUpperCase()}</Flex> */}
              </Flex>
            </Flex>
            {/* <Statistics activeNote={values as any} /> */}
            {/* <WeekView activeNote={values as any} /> */}
          </div>
          <div>{/* <PlantTagSelectorContainer isLoading={isLoading} /> */}</div>
          <Divider
            style={{
              margin: "12px 0",
            }}
          />
          <div>
            <Flex vertical gap={12}>
              <Height />
              <Temperature />
              <Ph />
              <Tds />
              <Humidity />
              <Smell />
              <SolutionTemp />
              <SubstrateTemp />
              <LampDistance />
              <Co2 />
              <Volume />
            </Flex>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "end",
            }}
          >
            {/* <Button type="primary" htmlType="submit" disabled={isLoading}>
              Сохранить
            </Button> */}

            {/* {"onClose" && (
              <Button
                disabled={isLoading}
                onClick={() => void 0}
                style={{
                  marginLeft: "8px",
                }}
              >
                Отменить
              </Button>
            )} */}
          </div>
        </Form>
      )}
    </Formik>
  );
};

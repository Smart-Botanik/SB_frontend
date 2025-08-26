import React from "react";
import { Field, type FieldProps, Form, Formik } from "formik";
import { DatePicker, Divider, Input } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import { PhotoController } from "@/molecules";
import { DATE_FORMAT } from "@/constants";

import css from "./CreateNoteForm.module.scss";

import type { INoteForm } from "@/interfaces";
import { generateNote } from "../../../api/dev/examples";

import { Statistics } from "../../Notes";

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
          <div className={classNames(css.formFieldWrapper)}>
            <Field name="title">
              {({ field }: FieldProps) => {
                return (
                  <Input
                    {...field}
                    placeholder="Введите заголовок"
                    size="large"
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
            <div className={css.formFieldWrapper}>
              <Field name="created">
                {({ field }: FieldProps) => {
                  return (
                    <DatePicker
                      value={dayjs(field.value)}
                      // onChange={(date) => {
                      //   date
                      //     ? setFieldValue("created", date)
                      //     : dayjs(new Date()).toISOString();
                      // }}
                      format={DATE_FORMAT}
                      // disabled={isLoading}
                    />
                  );
                }}
              </Field>
            </div>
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
          <div className={css.formFieldWrapper}>
            <Field name="description">
              {({ field }: FieldProps) => {
                return (
                  <Input.TextArea
                    {...field}
                    className={css.descriptionInput}
                    rows={8}
                    placeholder="Введите описание"
                    // disabled={isLoading}
                  />
                );
              }}
            </Field>
          </div>
          <div>
            <Statistics activeNote={values as any} />
            {/* <WeekView activeNote={values as any} /> */}
          </div>
          <div>{/* <PlantTagSelectorContainer isLoading={isLoading} /> */}</div>
          <Divider
            style={{
              margin: "12px 0",
            }}
          />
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

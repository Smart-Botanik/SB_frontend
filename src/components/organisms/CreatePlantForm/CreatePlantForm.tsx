import React from "react";
import { Button, Divider, Input as AntdInput, DatePicker, Alert } from "antd";
import { Form, Formik, Field, type FieldProps } from "formik";
import classNames from "classnames";
// import { noop } from "lodash";
import dayjs from "dayjs";

// import { CommonTagSelectorContainer } from "../../../tags/containers";
import { Input, PhotoController } from "@/molecules";
import { DATE_FORMAT } from "@/constants";
import { useCreatingPlant } from "@/hooks";

import css from "./CreatePlantForm.module.scss";

import type { ICreatePlantForm, IPlant } from "@/interfaces";

interface ICreatePlantFormProps {
  // isLoading: boolean;
  // isFailed?: boolean;
  plant?: IPlant;
  // editMode?: boolean;

  // onSubmit?: (values: ICreatePlantForm | IPlant) => void;
  // onClose?: () => void;
}

export const CreatePlantForm: React.FC<ICreatePlantFormProps> = ({
  plant,
  // editMode,

  // onClose,
}) => {
  const {
    isCreating: isLoading,
    createPlant,
    isCreatingFailed: isFailed,
  } = useCreatingPlant();

  return (
    <Formik
      onSubmit={createPlant}
      enableReinitialize
      initialValues={
        plant ||
        ({
          created: dayjs(new Date()).format(),
        } as IPlant)
      }
    >
      {({ setFieldValue, handleSubmit }) => {
        return (
          <Form onSubmit={handleSubmit}>
            <div className={css.form}>
              <div className={css.formFieldWrapper}>
                <Field name="title">
                  {({ field }: FieldProps) => (
                    <Input
                      placeholder="Введите заголовок"
                      size="large"
                      disabled={isLoading}
                      error={isFailed}
                      value={field.value}
                      onChange={({ target: { value } }) =>
                        setFieldValue("title", value)
                      }
                    />
                  )}
                </Field>
              </div>
              <Field name="description">
                {({ field }: FieldProps) => (
                  <div className={css.formFieldWrapper}>
                    <AntdInput.TextArea
                      rows={5}
                      disabled={isLoading}
                      placeholder="Введите описание"
                      value={field.value}
                      onChange={({ target: { value } }) =>
                        setFieldValue("description", value)
                      }
                    />
                  </div>
                )}
              </Field>
              <Divider />
              <Field name="photos">
                {({ field }: FieldProps) => (
                  <div className={css.formFieldWrapper}>
                    <PhotoController
                      onChange={(photos) => setFieldValue("photos", photos)}
                      photos={field.value}
                      disabled={isLoading}
                    />
                  </div>
                )}
              </Field>

              <div className={css.formFieldWrapper}>
                <Field name="created">
                  {({ field }: FieldProps) => (
                    <DatePicker
                      value={dayjs(field.value)}
                      onChange={(date) => {
                        date
                          ? setFieldValue("created", date)
                          : dayjs(new Date()).format();
                      }}
                      size="small"
                      format={DATE_FORMAT}
                    />
                  )}
                </Field>

                <CommonTagSelectorContainer isLoading={isLoading} />
              </div>
              <Divider
                style={{
                  margin: "12px 0",
                }}
              />
              <div
                className={classNames(css.formFieldWrapper, css.actionWrappers)}
              >
                <Button
                  disabled={isLoading}
                  size="middle"
                  type="primary"
                  htmlType="submit"
                >
                  {/* {editMode ? 'Редактивовать' : 'Создать'} */}
                  СОздать
                </Button>
                {/* {onClose && (
                  <Button
                    disabled={isLoading}
                    size="middle"
                    onClick={onClose}
                    style={{
                      marginLeft: '8px',
                    }}
                  >
                    Отменить
                  </Button>
                )} */}
              </div>
            </div>

            {isFailed && (
              <div>
                <Divider />
                <Alert message="Ошибка, попробуйте снова" type="error" />
              </div>
            )}
          </Form>
        );
      }}
    </Formik>
  );
};

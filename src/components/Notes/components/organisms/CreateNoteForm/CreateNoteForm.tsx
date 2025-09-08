import React from "react";
import { Field, type FieldProps, Form, Formik } from "formik";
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
import { NutrientsField } from "./NutrientsField";
import { TrainingsRadio } from "./TrainingsRadio";

import { generateNote } from "@/api/dev/examples";
import { useFeatureFlag } from "@/hooks";
import { useGetTagsQuery } from "@/api";
import { periodColors, periodTranslations } from "@/constants";
import { EPeriod } from "@/enums";

import styles from "./CreateNoteForm.module.scss";

import type { INoteForm } from "@/interfaces";

interface ICreateNoteFormProps {
  note?: INoteForm;
}

export const CreateNoteForm: React.FC<ICreateNoteFormProps> = () => {
  const extended = useFeatureFlag("extendedNoteFields");
  const { data: tags, isLoading: areTagsLoading } = useGetTagsQuery();
  // const { createNote,  } = useCreatingPlant();
  const note = generateNote();

  console.log("extended", extended);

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
      {({ setFieldValue, handleSubmit }) => (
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
              <Flex
                vertical
                gap={2}
                style={{
                  width: "100%",
                }}
              >
                {/* День, Неделя, Период */}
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
                            size="small"
                            style={{ width: 180 }}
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
                    <Field name="period">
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
                                <Tag color={periodColors[value as EPeriod]}>
                                  {label}
                                </Tag>
                              );
                            }}
                            optionRender={({ label, value }) => {
                              return (
                                <Tag color={periodColors[value as EPeriod]}>
                                  {label}
                                </Tag>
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

                <Divider
                  style={{
                    margin: "12px 0",
                  }}
                />

                <Flex vertical gap={12}>
                  <NutrientsField name="nutrients" />
                </Flex>
              </Flex>
            </Flex>
          </div>
        </Form>
      )}
    </Formik>
  );

  // return (
  //   <Formik<INoteForm>
  //     enableReinitialize
  //     onSubmit={() => void 0}
  //     initialValues={initialValues}
  //   >
  //     {({ setFieldValue, handleSubmit }) => (
  //       <Form onSubmit={handleSubmit}>
  //         <div className={classNames(styles.formFieldWrapper)}>
  //           <Field name="title">
  //             {({ field }: FieldProps) => {
  //               return (
  //                 <Input
  //                   {...field}
  //                   placeholder="Введите заголовок"
  //                   // disabled={isLoading}
  //                 />
  //               );
  //             }}
  //           </Field>
  //           <Divider
  //             style={{
  //               margin: "12px 0",
  //             }}
  //           />
  //         </div>
  //         <div>
  //           <div className={styles.formFieldWrapper}>
  //             <Field name="photos">
  //               {({ field }: FieldProps) => (
  //                 <div>
  //                   <PhotoController
  //                     onChange={(photos) => setFieldValue("photos", photos)}
  //                     photos={field.value}
  //                     // disabled={isLoading}
  //                   />
  //                 </div>
  //               )}
  //             </Field>
  //           </div>
  //         </div>
  //         <div className={styles.formFieldWrapper}>
  //           {console.log("description field - level 1")}
  //           <Field name="description">
  //             {({ field }: FieldProps) => {
  //               console.log("description field - level 2");
  //               return (
  //                 <Input.TextArea
  //                   {...field}
  //                   className={styles.descriptionInput}
  //                   rows={4}
  //                   placeholder="Введите описание"
  //                   // disabled={isLoading}
  //                 />
  //               );
  //             }}
  //           </Field>
  //         </div>
  //         <div>
  //           <Flex align="start" gap={16}>
  //             <div
  //               style={{
  //                 width: "35px",
  //                 height: "35px",
  //               }}
  //             >
  //               <CalendarIcon />
  //             </div>
  //             <Flex vertical align="start" gap={2}>
  //               <Field name="dayOrder">
  //                 {({ field }: FieldProps) => (
  //                   <Flex vertical={false} align="center" gap={12}>
  //                     <Typography.Paragraph
  //                       style={{
  //                         margin: 0,
  //                         padding: 0,
  //                         wordBreak: "normal",
  //                         minWidth: "60px",
  //                         textAlign: "left",
  //                       }}
  //                     >
  //                       День:
  //                     </Typography.Paragraph>
  //                     <Input
  //                       color="green"
  //                       name={field.name}
  //                       placeholder="№ День "
  //                       size="middle"
  //                       // disabled={isLoading}
  //                       // error={isFailed}
  //                       value={field.value}
  //                       onChange={({ target: { value } }) =>
  //                         setFieldValue(field.name, value)
  //                       }
  //                     />
  //                   </Flex>
  //                 )}
  //               </Field>
  //               <Field name="weekOrder">
  //                 {({ field, form }: FieldProps) => (
  //                   <Flex vertical={false} align="center" gap={12}>
  //                     <Typography.Paragraph
  //                       style={{
  //                         margin: 0,
  //                         padding: 0,
  //                         wordBreak: "normal",
  //                         minWidth: "60px",
  //                         textAlign: "left",
  //                       }}
  //                     >
  //                       Неделя:
  //                     </Typography.Paragraph>
  //                     <Select
  //                       defaultValue="1"
  //                       style={{ width: 180 }}
  //                       onChange={(value) => {
  //                         form.setFieldValue(field.name, value);
  //                       }}
  //                       options={Array.from({ length: 30 }).map((_, i) => ({
  //                         value: i + 1 + "",
  //                         label: `Неделя: ${i + 1}`,
  //                       }))}
  //                     />
  //                   </Flex>
  //                 )}
  //               </Field>

  //               <Field name="period">
  //                 {({ field, form }: FieldProps) => (
  //                   <Flex vertical={false} align="center" gap={12}>
  //                     <Typography.Paragraph
  //                       style={{
  //                         margin: 0,
  //                         padding: 0,
  //                         wordBreak: "normal",
  //                         minWidth: "60px",
  //                         textAlign: "left",
  //                       }}
  //                     >
  //                       Период:
  //                     </Typography.Paragraph>
  //                     <Select
  //                       style={{ width: 180 }}
  //                       onChange={(value) => {
  //                         form.setFieldValue(field.name, value);
  //                       }}
  //                       labelRender={({ value, label }) => {
  //                         return (
  //                           <Tag color={periodColors[value as EPeriod]}>
  //                             {label}
  //                           </Tag>
  //                         );
  //                       }}
  //                       optionRender={({ label, value }) => {
  //                         return (
  //                           <Tag color={periodColors[value as EPeriod]}>
  //                             {label}
  //                           </Tag>
  //                         );
  //                       }}
  //                       options={Object.values(EPeriod).map((period) => ({
  //                         value: period,
  //                         label: periodTranslations[period],
  //                       }))}
  //                     />
  //                   </Flex>
  //                 )}
  //               </Field>
  //             </Flex>
  //           </Flex>
  //         </div>
  //         <Divider
  //           style={{
  //             margin: "12px 0",
  //           }}
  //         />
  //         <div>
  //           {console.log("asdasdasdasdasdasd")}
  //           <Flex vertical gap={12}>
  //             <NutrientsField name="nutrients" />
  //             {console.log("nutrients should be rendered")}

  //             <Separator />
  //             {/* <Flex vertical gap={8}>
  //               <Height />
  //               <Temperature />
  //               <Humidity />
  //               <Schedule />
  //             </Flex> */}

  //             {/* {extended && (
  //               <>
  //                 <Smell />
  //                 <SolutionTemp />
  //                 <SubstrateTemp />
  //                 <Co2 />
  //               </>
  //             )} */}

  //             <Separator>Теги</Separator>

  //             {/* <Flex gap={8} wrap>
  //               {areTagsLoading && (
  //                 <>
  //                   <Skeleton.Button />
  //                   <Skeleton.Button />
  //                   <Skeleton.Button />
  //                   <Skeleton.Button />
  //                 </>
  //               )}
  //               {tags?.map((tag) => (
  //                 <Button
  //                   key={tag.id}
  //                   style={{
  //                     height: "26px",
  //                   }}
  //                   icon={<SVG src={tag.icon} width={18} />}
  //                 >
  //                   {tag.name}
  //                 </Button>
  //               ))}
  //             </Flex> */}
  //           </Flex>
  //         </div>
  //         <Divider />
  //         <div
  //           style={{
  //             display: "flex",
  //             justifyContent: "end",
  //           }}
  //         >
  //           <Button type="primary" htmlType="submit">
  //             Сохранить
  //           </Button>
  //           {/*
  //           {"onClose" && (
  //             <Button
  //               disabled={isLoading}
  //               onClick={() => void 0}
  //               style={{
  //                 marginLeft: "8px",
  //               }}
  //             >
  //               Отменить
  //             </Button>
  //           )} */}
  //         </div>
  //       </Form>
  //     )}
  //   </Formik>
  // );
};

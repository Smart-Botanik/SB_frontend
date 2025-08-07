import React, { useState } from "react";
import {
  Breadcrumb,
  Divider,
  Input,
  Row,
  Typography,
  Image,
  Dropdown,
  Button,
  Space,
  Col,
  FloatButton,
  Tooltip,
  DatePicker,
} from "antd";
import dayjs from "dayjs";
import {
  BookOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  SearchOutlined,
  EditFilled,
  SettingOutlined,
  CustomerServiceOutlined,
  CommentOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import classNames from "classnames";
import { Field, type FieldProps, Formik } from "formik";

import { EditCommonPlantInfo } from "./EditCommonPlantInfo";

import { useRouterAssets, useAppRouter, usePlant } from "@/hooks";
// import {
//   calcDayCount,
//   getDayCountLabel,
// } from "../../../common/utils/calcDayCount";
// import { usePlant } from "../../hooks/usePlant";
// import { ResizebleTextarea } from "./ResizebleTextarea";
// import { makePlantGallery } from "@/utils";
// import { DATE_FORMAT } from "@/constants";
import { ViewCommonPlantInfo } from "./ViewCommonPlantInfo";

import type { IPlant } from "@/interfaces";

import st from "./ReportPlantPage.module.scss";

// import {
//   CommonTagSelectorContainer,
//   PlantTagSelectorContainer,
// } from "../../../tags/containers";
// import { IPlant } from "../../../../interfaces/IPlant";

export const ReportPlantPage = () => {
  const { goToViewPlantPage, goToPlantsPage, isEditReportPlantPage } =
    useAppRouter();
  const { plant } = usePlant();

  return (
    <div>
      <Breadcrumb
        style={{
          padding: "0 0px 8px",
        }}
        items={[
          {
            title: "Список растений",
            onClick: (e) => {
              e.preventDefault();
              goToPlantsPage();
            },
            href: "",
          },
          {
            title: plant?.title,
            onClick: (e) => {
              e.preventDefault();
              goToViewPlantPage();
            },
            href: "",
          },
        ]}
      />
      <Row
        gutter={[20, 0]}
        style={{
          margin: 0,
        }}
      >
        <Col span={24}>
          <Formik
            onSubmit={console.log}
            enableReinitialize
            initialValues={
              plant ||
              ({
                created: dayjs(new Date()).format(),
              } as IPlant)
            }
          >
            {({ handleSubmit }) => {
              return (
                <>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "start",
                      }}
                    >
                      {!isEditReportPlantPage && (
                        <ViewCommonPlantInfo plant={plant} />
                      )}
                      {isEditReportPlantPage && (
                        <EditCommonPlantInfo plant={plant} />
                      )}
                    </div>
                  </div>
                  <FloatButton.Group
                    trigger="click"
                    className={classNames(st.settingsFloatButton, {
                      [st.settingsFloatButton_editMode]: isEditReportPlantPage,
                    })}
                    icon={<SettingOutlined />}
                    tooltip="Настройки"
                  >
                    <FloatButton
                      icon={<EditOutlined />}
                      tooltip="Редактировать"
                      // onClick={() => setIsEditingMode(true)}
                    />
                    <FloatButton icon={<ExportOutlined />} tooltip="Экспорт" />
                    <FloatButton
                      icon={<BookOutlined />}
                      tooltip='Режим "По дням"'
                    />
                    <FloatButton icon={<DeleteOutlined />} tooltip="Удалить" />
                  </FloatButton.Group>
                  {isEditReportPlantPage && (
                    <FloatButton
                      onClick={() => handleSubmit()}
                      type="primary"
                      icon={<CheckOutlined />}
                      tooltip="Принять изменения"
                      className={classNames(st.submitFloatButton, {
                        [st.submitFloatButton_editMode]: isEditReportPlantPage,
                      })}
                    />
                  )}
                </>
              );
            }}
          </Formik>
        </Col>
      </Row>
    </div>
  );

  // return` isReportPlantPage ? <div>
  //   <Breadcrumb
  //           style={{
  //             padding: '0 0px 8px',
  //           }}
  //           items={[
  //             {
  //               title: 'Список растений',
  //               onClick: (e) => {
  //                 e.preventDefault();
  //                 goToPlantsPage();
  //               },
  //               href: '',
  //             },
  //             {
  //               title: plant?.title,
  //               onClick: (e) => {
  //                 e.preventDefault();
  //                 goToViewPlantPage(plantId);
  //               },
  //               href: '',
  //             },
  //           ]}
  //         />
  //         <Row
  //           gutter={[20, 0]}
  //           style={{
  //             margin: 0,
  //           }}
  //         >
  //           <Col span={24}>
  //           <div
  //               style={{
  //                 display: 'flex',
  //                 flexDirection: 'column',
  //                 width: '100%',
  //               }}
  //             >
  //               <div
  //                 style={{
  //                   display: 'flex',
  //                   justifyContent: 'space-between',
  //                   alignItems: 'start',
  //                 }}
  //               >
  //                 {!isEditReportPlantPage && <ViewCommonPlantInfo plant={plant} />}
  //               </div>
  //               </div>
  //           </Col>
  //         </Row>
  // </div>`

  // return (
  //   <Formik
  //     initialValues={plant || {}}
  //     enableReinitialize
  //     onSubmit={console.log}
  //   >
  //     {({ setFieldValue, handleSubmit, values }) => (
  //       <div>
  //         <Breadcrumb
  //           style={{
  //             padding: '0 0px 8px',
  //           }}
  //           items={[
  //             {
  //               title: 'Список растений',
  //               onClick: (e) => {
  //                 e.preventDefault();
  //                 goToPlantsPage();
  //               },
  //               href: '',
  //             },
  //             {
  //               title: plant?.title,
  //               onClick: (e) => {
  //                 e.preventDefault();
  //                 goToViewPlantPage(plantId);
  //               },
  //               href: '',
  //             },
  //           ]}
  //         />

  //         <Row
  //           gutter={[20, 0]}
  //           style={{
  //             margin: 0,
  //           }}
  //         >
  //           <Col span={24}>
  //             <div
  //               style={{
  //                 display: 'flex',
  //                 flexDirection: 'column',
  //                 width: '100%',
  //               }}
  //             >
  //               <div
  //                 style={{
  //                   display: 'flex',
  //                   justifyContent: 'space-between',
  //                   alignItems: 'start',
  //                 }}
  //               >
  //                 {!isEditReportPlantPage && (
  //                   <ViewCommonPlantInfo plant={plant} />
  //                 )}
  //                 {isEditReportPlantPage && (
  //                   <div
  //                     style={{
  //                       width: '80%',
  //                     }}
  //                   >
  //                     <Field name="title">
  //                       {({ field }: FieldProps) => {
  //                         return (
  //                           <Input
  //                             className={st.fieldWrapper}
  //                             placeholder="Введите заголовок"
  //                             size="large"
  //                             // disabled={isLoading}
  //                             // error={isFailed}
  //                             value={field.value}
  //                             onChange={({ target: { value } }) =>
  //                               setFieldValue('title', value)
  //                             }
  //                           />
  //                         );
  //                       }}
  //                     </Field>
  //                     <Field name="created">
  //                       {({ field }: FieldProps) => {
  //                         return (
  //                           <DatePicker
  //                             className={st.datePicker}
  //                             value={dayjs(field.value)}
  //                             onChange={(date) => {
  //                               date
  //                                 ? setFieldValue('created', date)
  //                                 : dayjs(new Date()).toISOString();
  //                             }}
  //                             format={DATE_FORMAT}
  //                             // disabled={isLoading}
  //                           />
  //                         );
  //                       }}
  //                     </Field>
  //                     <Field name="description">
  //                       {({ field }: FieldProps) => (
  //                         <div>
  //                           <Input.TextArea
  //                             className={st.fieldWrapper}
  //                             rows={5}
  //                             // disabled={isLoading}
  //                             placeholder="Введите описание"
  //                             value={field.value}
  //                             onChange={({ target: { value } }) =>
  //                               setFieldValue('description', value)
  //                             }
  //                           />
  //                         </div>
  //                       )}
  //                     </Field>

  //                     <CommonTagSelectorContainer isLoading={false} />
  //                   </div>
  //                 )}
  //                 <div>
  //                   <Dropdown
  //                     menu={{
  //                       items: [
  //                         {
  //                           label: 'Редактировать',
  //                           key: '1',
  //                           icon: <EditOutlined />,
  //                           onClick: () => switchReportPage(plantId),
  //                         },
  //                         {
  //                           label: 'Экспорт в JSON',
  //                           key: '2',
  //                           icon: <ExportOutlined />,
  //                           //   onClick: exportPlant,
  //                         },
  //                         {
  //                           label: 'Режим "По дням"',
  //                           key: '3',
  //                           icon: <BookOutlined />,
  //                           onClick: () => goToViewPlantPage(plantId),
  //                         },
  //                         {
  //                           label: 'Удалить',
  //                           key: '4',
  //                           icon: <DeleteOutlined />,
  //                         },
  //                       ],
  //                     }}
  //                     trigger={['click']}
  //                   >
  //                     <Button>
  //                       <Space>
  //                         Настройки
  //                         <SettingOutlined />
  //                       </Space>
  //                     </Button>
  //                   </Dropdown>
  //                 </div>
  //               </div>

  //               <Divider />
  //               {isEditReportPlantPage &&
  //                 plant?.notes.map((note, index) => {
  //                   const dayCount = calcDayCount(
  //                     plant?.created,
  //                     note?.created,
  //                   );

  //                   return (
  //                     <div style={{ marginBottom: '26px' }}>
  //                       <Field name={`notes[${index}]`}>
  //                         {({ field }: FieldProps) => {
  //                           console.log('field', field);

  //                           return (
  //                             <div>
  //                               <Field name={field.name + '.title'}>
  //                                 {({ field }: FieldProps) => {
  //                                   return <Input {...field} />;
  //                                 }}
  //                               </Field>
  //                               <Field name={field.name + '.description'}>
  //                                 {({ field }: FieldProps) => {
  //                                   return <Input {...field} />;
  //                                 }}
  //                               </Field>
  //                               <PlantTagSelectorContainer
  //                                 formPath={field.name}
  //                               />
  //                             </div>
  //                           );
  //                           // return (
  //                           //   <Typography.Title
  //                           //     level={5}
  //                           //     style={{
  //                           //       margin: '0px 0',
  //                           //     }}
  //                           //   >
  //                           //     {getDayCountLabel(dayCount)}
  //                           //     {note.title && '-' + note.title}
  //                           //   </Typography.Title>
  //                           // );
  //                         }}
  //                       </Field>
  //                     </div>
  //                   );
  //                 })}
  //               {!isEditReportPlantPage &&
  //                 plant?.notes.map((note) => {
  //                   const dayCount = calcDayCount(
  //                     plant?.created,
  //                     note?.created,
  //                   );

  //                   return (
  //                     <div
  //                       style={{
  //                         marginBottom: '54px',
  //                       }}
  //                     >
  //                       <Typography.Title
  //                         level={5}
  //                         style={{
  //                           margin: '0px 0',
  //                         }}
  //                       >
  //                         {getDayCountLabel(dayCount)}
  //                         {note.title && '-' + note.title}
  //                       </Typography.Title>

  //                       <Typography
  //                         style={{
  //                           marginBottom: '8px',
  //                         }}
  //                       >
  //                         {dayjs(note.created).format(DATE_FORMAT)}
  //                       </Typography>

  //                       <Typography.Paragraph
  //                         style={{
  //                           marginBottom: '8px',
  //                           whiteSpace: 'pre-wrap',
  //                         }}
  //                       >
  //                         {note.description}
  //                       </Typography.Paragraph>
  //                       <div>
  //                         <Image.PreviewGroup>
  //                           <div
  //                             style={{
  //                               display: 'flex',
  //                             }}
  //                           >
  //                             {note.photos &&
  //                               note.photos.map((photo) => (
  //                                 <div
  //                                   style={{ margin: '4px' }}
  //                                   key={photo.uid}
  //                                 >
  //                                   <Image width={100} src={photo.url} />
  //                                 </div>
  //                               ))}
  //                           </div>
  //                         </Image.PreviewGroup>
  //                       </div>
  //                     </div>
  //                   );
  //                 })}
  //             </div>

  // <FloatButton.Group
  //   trigger="click"
  //   className={classNames(st.settingsFloatButton, {
  //     [st.settingsFloatButton_editMode]: isEditReportPlantPage,
  //   })}
  //   icon={<SettingOutlined />}
  //   tooltip="Настройки"
  // >
  //   <FloatButton
  //     icon={<EditOutlined />}
  //     tooltip="Редактировать"
  //     // onClick={() => setIsEditingMode(true)}
  //   />
  //   <FloatButton icon={<ExportOutlined />} tooltip="Экспорт" />
  //   <FloatButton
  //     icon={<BookOutlined />}
  //     tooltip='Режим "По дням"'
  //   />
  //   <FloatButton icon={<DeleteOutlined />} tooltip="Удалить" />
  // </FloatButton.Group>
  //             {isEditReportPlantPage && (
  //               <FloatButton
  //                 type="primary"
  //                 icon={<CheckOutlined />}
  //                 tooltip="Принять изменения"
  //                 className={classNames(st.submitFloatButton, {
  //                   [st.submitFloatButton_editMode]: isEditReportPlantPage,
  //                 })}
  //               />
  //             )}
  //           </Col>
  //         </Row>
  //       </div>
  //     )}
  //   </Formik>
  // );
};

import React, { useMemo } from "react";

import {
  Button,
  Card,
  Divider,
  Flex,
  Form as AntdForm,
  Image,
  Input,
  Pagination,
  Skeleton,
  Typography,
} from "antd";
import { Upload, Avatar } from "antd";
import ImgCrop from "antd-img-crop";
import dayjs from "dayjs";
import { Form, Formik } from "formik";

import styles from "./ProfilePage.module.scss";

import type { IUserUpdateRequestDto } from "@/interfaces";
import type { UploadFile } from "antd/es/upload/interface";

import { useGetDiariesPreviewsQuery } from "@/core/api";
import { uploadFileToStrapi } from "@/core/api/filesApi";
import posterDefaultUrl from "@/assets/diary_default.png";
import { ELoadingState } from "@/core/enums";
import { useAppSelector, useDispatch, useAppRouter } from "@/core/hooks";
import { editUser } from "@/core/store";

const PAGE_SIZE = 6;

interface IProfileForm {
  username: string;
  email: string;
  password: string;
  oldPassword: string;
  avatarFile?: UploadFile | null;
}

const DiariesLoading: React.FC = () => {
  const items = new Array(3).fill(null);

  return (
    <div className={styles.diariesGrid}>
      {items.map((_, index) => (
        <Skeleton.Node
          key={index}
          className={styles.diaryCardSkeleton}
          style={{ height: "200px", width: "100%" }}
        />
      ))}
    </div>
  );
};

export const ProfilePage: React.FC = () => {
  const dispatch = useDispatch();
  const userData = useAppSelector(state => state.user.userData);
  const editingStatus = useAppSelector(state => state.user.editing.status);
  const editingError = useAppSelector(state => state.user.editing.errorMessage);
  const { goToDiaryPage } = useAppRouter();

  const [page, setPage] = React.useState(1);
  const { data: diariesData, isLoading: isDiariesLoading } = useGetDiariesPreviewsQuery({
    page,
    pageSize: PAGE_SIZE,
  });

  const initialValues = useMemo<IProfileForm>(
    () => ({
      username: userData?.username || "",
      email: userData?.email || "",
      password: "",
      oldPassword: "",
      avatarFile: null,
    }),
    [userData]
  );

  const isEditing = editingStatus === ELoadingState.PENDING;
  const isFailed = editingStatus === ELoadingState.FAILED;

  const handleSubmit = async (values: IProfileForm) => {
    try {
      let avatarUrl: string | undefined;

      // Загружаем аватар, если он был выбран
      if (values.avatarFile?.originFileObj) {
        const uploadedFile = await uploadFileToStrapi(values.avatarFile.originFileObj);
        avatarUrl = uploadedFile.url;
      }

      const updateData: IUserUpdateRequestDto = {
        username: values.username,
        email: values.email,
        oldPassword: values.oldPassword || undefined,
        newPassword: values.password || undefined,
      };

      await dispatch(editUser(updateData)).unwrap();

      // Обновляем аватар в пользовательских данных, если был загружен
      if (avatarUrl && userData) {
        // Здесь можно обновить аватар через отдельный API вызов, если необходимо
        // Для простоты, просто обновляем локально
      }
    } catch (error) {
      console.error("Ошибка при обновлении профиля:", error);
    }
  };

  const handleAvatarChange = async (
    file: UploadFile,
    setFieldValue: (field: string, value: any) => void
  ) => {
    if (!file.originFileObj) {
      return;
    }

    // Создаем preview для файла
    const reader = new FileReader();
    reader.onloadend = () => {
      const fileWithPreview = {
        ...file,
        thumbUrl: reader.result as string,
        preview: reader.result as string,
      };
      setFieldValue("avatarFile", fileWithPreview);
    };
    reader.readAsDataURL(file.originFileObj);
  };

  return (
    <div className={styles.profilePage}>
      <Typography.Title level={2}>Профиль</Typography.Title>

      <Card className={styles.profileCard}>
        <Formik<IProfileForm>
          enableReinitialize
          initialValues={initialValues}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, handleSubmit: formikHandleSubmit }) => (
            <Form
              onSubmit={e => {
                e.preventDefault();
                formikHandleSubmit();
              }}
            >
              <Flex vertical gap={6}>
                {/* Аватарка */}
                <AntdForm.Item
                  className={styles.formItem}
                  label={<Typography.Text strong>Аватарка:</Typography.Text>}
                  layout="vertical"
                >
                  <Flex align="center" gap={16}>
                    <Avatar
                      size={60}
                      src={
                        values.avatarFile?.thumbUrl ||
                        values.avatarFile?.preview ||
                        userData?.avatarSrc
                      }
                      style={{ backgroundColor: "#87d068" }}
                    >
                      {!values.avatarFile?.thumbUrl &&
                        !values.avatarFile?.preview &&
                        !userData?.avatarSrc &&
                        userData?.username?.[0]?.toUpperCase()}
                    </Avatar>
                    <ImgCrop rotationSlider>
                      <Upload
                        listType="picture-card"
                        maxCount={1}
                        beforeUpload={() => false}
                        onChange={({ file }) =>
                          handleAvatarChange(file as UploadFile, setFieldValue)
                        }
                        fileList={values.avatarFile ? [values.avatarFile] : []}
                      >
                        {!values.avatarFile && "+ Загрузить"}
                      </Upload>
                    </ImgCrop>
                  </Flex>
                </AntdForm.Item>

                <Divider className={styles.divider} />

                {/* Имя пользователя */}
                <AntdForm.Item
                  className={styles.formItem}
                  label={<Typography.Text strong>Имя пользователя:</Typography.Text>}
                  layout="vertical"
                >
                  <Input
                    value={values.username}
                    onChange={e => setFieldValue("username", e.target.value)}
                    placeholder="Введите имя пользователя"
                    disabled={isEditing}
                  />
                </AntdForm.Item>

                <Divider className={styles.divider} />

                {/* Email */}
                <AntdForm.Item
                  className={styles.formItem}
                  label={<Typography.Text strong>Email:</Typography.Text>}
                  layout="vertical"
                >
                  <Input
                    type="email"
                    value={values.email}
                    onChange={e => setFieldValue("email", e.target.value)}
                    placeholder="Введите email"
                    disabled={isEditing}
                  />
                </AntdForm.Item>

                <Divider className={styles.divider} />

                {/* Старый пароль */}
                <AntdForm.Item
                  className={styles.formItem}
                  label={<Typography.Text strong>Старый пароль:</Typography.Text>}
                  layout="vertical"
                >
                  <Input.Password
                    value={values.oldPassword}
                    onChange={e => setFieldValue("oldPassword", e.target.value)}
                    placeholder="Введите старый пароль (необязательно)"
                    disabled={isEditing}
                  />
                </AntdForm.Item>

                <Divider className={styles.divider} />

                {/* Новый пароль */}
                <AntdForm.Item
                  className={styles.formItem}
                  label={<Typography.Text strong>Новый пароль:</Typography.Text>}
                  layout="vertical"
                >
                  <Input.Password
                    value={values.password}
                    onChange={e => setFieldValue("password", e.target.value)}
                    placeholder="Введите новый пароль (необязательно)"
                    disabled={isEditing}
                  />
                </AntdForm.Item>

                <Divider className={styles.divider} />

                {/* Кнопки */}
                <Flex justify="flex-end" gap={8}>
                  {isFailed && (
                    <Typography.Text type="danger" style={{ marginRight: "auto" }}>
                      {editingError || "Ошибка при сохранении. Попробуйте еще раз."}
                    </Typography.Text>
                  )}
                  <Button type="primary" htmlType="submit" loading={isEditing} disabled={isEditing}>
                    Сохранить
                  </Button>
                </Flex>
              </Flex>
            </Form>
          )}
        </Formik>
      </Card>

      {/* Дневники */}
      <div className={styles.diariesSection}>
        <Typography.Title level={5}>
          Дневники ({diariesData?.pagination.total || 0})
        </Typography.Title>

        {isDiariesLoading && <DiariesLoading />}

        {!isDiariesLoading && diariesData && (
          <>
            <div className={styles.diariesGrid}>
              {diariesData.diaries.map(diary => (
                <Card
                  key={diary.id}
                  className={styles.diaryCard}
                  hoverable
                  onClick={() => goToDiaryPage(diary.id)}
                >
                  <Image
                    className={styles.diaryPoster}
                    src={diary.poster?.url || posterDefaultUrl}
                    alt={diary.title}
                    preview={false}
                  />
                  <Typography.Title level={5} className={styles.diaryTitle}>
                    {diary.title}
                  </Typography.Title>
                  <Typography.Text type="secondary" className={styles.diaryDate}>
                    {dayjs(diary.createdAt).format("DD.MM.YYYY")}
                  </Typography.Text>
                </Card>
              ))}
            </div>

            {diariesData.pagination.total > PAGE_SIZE && (
              <Flex justify="center" style={{ marginTop: 24 }}>
                <Pagination
                  current={page}
                  pageSize={PAGE_SIZE}
                  total={diariesData.pagination.total}
                  onChange={setPage}
                  showSizeChanger={false}
                />
              </Flex>
            )}
          </>
        )}

        {!isDiariesLoading && diariesData?.diaries.length === 0 && (
          <Typography.Text type="secondary">У вас пока нет дневников</Typography.Text>
        )}
      </div>
    </div>
  );
};


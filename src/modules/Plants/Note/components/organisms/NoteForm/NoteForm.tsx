import React, { useCallback, useEffect, useMemo } from "react";

import { Button, Divider, Flex, Typography, Form as AntdForm } from "antd";
import { Form, Formik } from "formik";
import classNames from "classnames";

import {
  AutofillTitleAndDescriptionButton,
  AutofillCharacteristicsButton,
} from "./components/Autofill";
import { Height, Humidity, Schedule, TechniquesRadio, Temperature } from "./components/Fields";
import { DateField } from "./components/Fields/DateField";
import { DayOrderField } from "./components/Fields/DayOrderField";
import { DescriptionField } from "./components/Fields/DescriptionField";
import orderFieldStyles from "./components/Fields/OrderField/OrderField.module.scss";
import { PeriodField } from "@/core/components";
import { OrderField } from "./components/Fields/OrderField";
import { TitleField } from "./components/Fields/TitleField";
import { WeekOrderField } from "./components/Fields/WeekOrderField";
import { WateringField } from "./components/WateringField";
import styles from "./NoteForm.module.scss";

import type { INoteForm } from "@/interfaces";

import CalendarIcon from "@/assets/calendar.svg?react";
import {
  clearNoteFormDraft,
  getNoteFormDraft,
  mapNoteToFormValues,
  setNoteFormDraft,
} from "@/core/utils";
import { TagsRadio } from "@/modules/Tags/components";
import { PhotoController } from "@/core/components/molecules/PhotoController/PhotoController";

const DRAFT_SAVE_DEBOUNCE_MS = 500;

interface NoteFormProps {
  autofillEnabled?: boolean;
  note?: INoteForm;
  /** Передаётся для кэширования черновика (восстановление при случайном уходе со страницы). */
  plantId?: string;
  isFailed?: boolean;
  isLoading?: boolean;
  onCancel?: () => void;
  onSubmit: (values: INoteForm) => void | Promise<void>;
}

export const NoteForm: React.FC<NoteFormProps> = ({
  note,
  plantId,
  autofillEnabled,
  isFailed,
  isLoading,
  onCancel,
  onSubmit,
}) => {
  const initialValues = useMemo(() => {
    const fromNote = mapNoteToFormValues(note);
    if (!note && plantId) {
      const cached = getNoteFormDraft(plantId);
      if (cached) return mapNoteToFormValues(cached);
    }
    return fromNote;
  }, [note, plantId]);

  const handleSubmit = useCallback(
    async (values: INoteForm) => {
      try {
        await onSubmit(values);
        if (plantId) clearNoteFormDraft(plantId);
      } catch (err) {
        // Submission failed — keep draft so user doesn't lose data
        throw err;
      }
    },
    [onSubmit, plantId]
  );

  return (
    <Formik<INoteForm> enableReinitialize initialValues={initialValues} onSubmit={handleSubmit}>
      {({ handleSubmit, setFieldValue, values }) => (
        <>
          <NoteFormDraftSaver
            plantId={plantId}
            note={note}
            values={values}
          />
          <Form
            onSubmit={e => {
              e.preventDefault();
              handleSubmit();
            }}
            className={styles.form}
          >
            <div className={classNames(styles.formFieldWrapper, styles.headerWrapper)}>
              <Typography.Title
                level={4}
                className={styles.headerTitle}
              >
                Добавить запись
              </Typography.Title>
            </div>
            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={
                  <Flex align="center" gap={8}>
                    <Typography.Text strong>Заголовок: </Typography.Text>
                    {autofillEnabled && <AutofillTitleAndDescriptionButton disabled={isLoading} />}
                  </Flex>
                }
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                <TitleField name="title" disabled={isLoading} />
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={<Typography.Text strong>Фото:</Typography.Text>}
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                <PhotoController
                  photos={values.photos}
                  disabled={isLoading}
                  onChange={photos => setFieldValue("photos", photos)}
                />
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div className={styles.formFieldWrapper}>
              <AntdForm.Item
                label={<Typography.Text strong>Описание: </Typography.Text>}
                layout="vertical"
                style={{ marginBottom: "10px" }}
              >
                <DescriptionField name="description" disabled={isLoading} />
              </AntdForm.Item>
              <Divider className={styles.divider} />
            </div>

            <div>
              <Flex align="start" gap={16} vertical>
                <Flex vertical gap={2} style={{ width: "100%" }}>
                  <AntdForm.Item
                    label={
                      <Flex align="center" gap={8}>
                        <Typography.Text strong>Выберите день: </Typography.Text>
                      </Flex>
                    }
                    layout="vertical"
                    style={{ marginBottom: "10px" }}
                  >
                    <Flex align="start" gap={12} className={styles.dayRow}>
                      <div className={styles.calendarIcon}>
                        <CalendarIcon />
                      </div>
                      <Flex vertical gap={8}>
                        <Flex vertical={false} align="start" gap={12}>
                          <Typography.Paragraph className={orderFieldStyles.orderField}>
                            Дата:
                          </Typography.Paragraph>
                          <Flex gap={4} vertical className={styles.dateFieldWrapper}>
                            <div className={styles.dateField}>
                              <DateField name="dayDate" disabled={isLoading} />
                            </div>
                          </Flex>
                        </Flex>
                        <DayOrderField name="dayOrder" disabled={isLoading} />
                        <WeekOrderField name="weekOrder" disabled={isLoading} />
                        <OrderField
                          title="Период:"
                          element={<PeriodField name="period" disabled={isLoading} />}
                        />
                      </Flex>
                    </Flex>
                  </AntdForm.Item>

                  <Divider className={styles.divider} />

                  <Flex vertical gap={12}>
                    <Flex vertical gap={8}>
                      <WateringField
                        autofillEnabled={autofillEnabled}
                        name="watering"
                        disabled={isLoading}
                      />
                    </Flex>

                    <Divider className={styles.divider} />

                    <AntdForm.Item
                      label={
                        <Flex align="center" gap={8}>
                          <Typography.Text strong>Характеристики: </Typography.Text>
                          {autofillEnabled && (
                            <AutofillCharacteristicsButton disabled={isLoading} />
                          )}
                        </Flex>
                      }
                      layout="vertical"
                      style={{ marginBottom: "10px" }}
                    >
                      <Flex vertical gap={8}>
                        <Height fieldName="height" disabled={isLoading} />
                        <Temperature fieldName="temperature.value" disabled={isLoading} />
                        <Humidity fieldName="humidity" disabled={isLoading} />
                        <Schedule fieldName="lightSchedule" disabled={isLoading} />
                      </Flex>
                    </AntdForm.Item>

                    <Divider className={styles.divider} />

                    <AntdForm.Item
                      label={<Typography.Text strong>Техники: </Typography.Text>}
                      layout="vertical"
                      style={{ marginBottom: "10px" }}
                    >
                      <TechniquesRadio fieldName="techniques" disabled={isLoading} />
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
                <Flex gap={8} className={styles.actions}>
                  {isFailed && (
                    <Typography.Text type="danger" style={{ marginRight: "auto" }}>
                      Ошибка при сохранении. Попробуйте еще раз.
                    </Typography.Text>
                  )}

                  <Button
                    id="note-submit-btn"
                    disabled={isLoading}
                    htmlType="submit"
                    loading={isLoading}
                    type="primary"
                    size="small"
                  >
                    Сохранить
                  </Button>

                  {onCancel && (
                    <Button disabled={isLoading} onClick={onCancel} size="small">
                      Отменить
                    </Button>
                  )}
                </Flex>
              </Flex>
            </div>
          </Form>
        </>
      )}
    </Formik>
  );
};

/** Сохраняет черновик формы в localStorage с задержкой (только для режима создания, когда передан plantId). */
const NoteFormDraftSaver: React.FC<{
  plantId?: string;
  note?: INoteForm;
  values: INoteForm;
}> = ({ plantId, note, values }) => {
  useEffect(() => {
    if (!plantId || note) return;
    const id = setTimeout(() => setNoteFormDraft(plantId, values), DRAFT_SAVE_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [plantId, note, values]);
  return null;
};
